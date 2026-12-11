// Supabase Edge Function: writing-coach
// Tutor de escritura en inglés (Ana B2->C1 / Fabiana A1->A2) usando Google Gemini API (Free Tier).
// La llave GEMINI_API_KEY vive oculta en Supabase Secrets (nunca en GitHub).
// Verifica que roomId exista en public.study_rooms para que solo quienes tengan el PIN válido puedan usarla.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }

  try {
    const geminiKey = Deno.env.get("GEMINI_API_KEY");
    if (!geminiKey) {
      return new Response(
        JSON.stringify({
          error: "Falta configurar el secreto GEMINI_API_KEY en Supabase (Edge Functions -> Secrets)."
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const roomId = String(body.roomId || "").trim();
    const profile = body.profile === "fabi" ? "fabi" : "ana";
    const text = String(body.text || "").trim();
    const context = String(body.context || "Free daily journal about my day").trim().slice(0, 240);

    // 1. Validar formato del hash SHA-256 del PIN y verificar que la sala exista en study_rooms
    if (!/^room_[0-9a-f]{64}$/.test(roomId)) {
      return new Response(
        JSON.stringify({
          error: "Primero conecta tu clave secreta (PIN) arriba a la derecha para usar el Tutor IA."
        }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (supabaseUrl && serviceRoleKey) {
      const checkUrl = `${supabaseUrl}/rest/v1/study_rooms?room_id=eq.${encodeURIComponent(roomId)}&select=room_id`;
      const checkRes = await fetch(checkUrl, {
        headers: {
          "apikey": serviceRoleKey,
          "Authorization": `Bearer ${serviceRoleKey}`
        }
      });
      if (checkRes.ok) {
        const rows = await checkRes.json();
        if (!Array.isArray(rows) || rows.length === 0) {
          return new Response(
            JSON.stringify({
              error: "Sala no encontrada. Asegúrate de pulsar 'Guardar y Sincronizar' en Conectar PIN."
            }),
            { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
      }
    }

    // 2. Validar longitud razonable del texto
    if (text.length < 8) {
      return new Response(
        JSON.stringify({ error: "Escribe al menos una oración en inglés para poder darte feedback." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (text.length > 2500) {
      return new Response(
        JSON.stringify({ error: "El texto es muy largo (máximo 2500 caracteres por revisión)." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 3. Construir prompt pedagógico personalizado para Ana (B2->C1, Informática) o Fabiana (A1->A2, Periodismo)
    const studentInstruction = profile === "ana"
      ? `Student: Ana. Native language: Spanish. Current CEFR level: B2 aiming for B2+/C1 conversational & natural fluency. Background: Computer Science / IT, Catholic values.
         Evaluate with B2+/C1 standards: catch subtle false friends (e.g. assist/attend, actually/currently, pretend/intend), preposition slips, unnatural Spanish calques, and overly basic words (very good, things, get) where a richer collocation, phrasal verb, or idiom would sound truly native. Rewrite her text into warm, natural, idiomatic B2+/C1 English preserving her exact personal voice and meaning.`
      : `Student: Fabiana (Fabi). Native language: Spanish. Current CEFR level: A1 aiming for solid A2 conversational confidence. Background: Journalism, Catholic values.
         Evaluate with warm, encouraging A1->A2 pedagogy: celebrate what she communicated well so she never feels intimidated! Gently fix basic verb tenses (present/past), word order, pronouns, or prepositions with very simple Spanish explanations. Rewrite her text into clear, natural, friendly A2 English (do NOT use overly complex C1 words that would overwhelm an A1 learner).`;

    const prompt = `You are a warm, expert English writing coach.
${studentInstruction}

Writing context: ${context}
Student's text:
"""
${text}
"""

Return ONLY a valid JSON object matching this exact schema (all explanations in Spanish, rewrites and follow-up question in English):
{
  "score": "e.g. 8.5/10 or Muy bien ⭐",
  "cefrObserved": "e.g. A1+ con buen ritmo / B2+ natural",
  "encouragementEs": "1-2 warm personalized sentences in Spanish acknowledging what she shared about her day",
  "strengthsEs": ["1-2 concrete things she did well in English (in Spanish)"],
  "corrections": [
    {
      "original": "exact snippet from her text with an error or awkward phrasing",
      "fixed": "natural corrected snippet",
      "explanationEs": "clear, friendly explanation in Spanish of why"
    }
  ],
  "nativeRewriteEn": "Full rewrite of her text in natural English appropriate to her target level (A2 for Fabi, B2+/C1 for Ana)",
  "upgradeVocabulary": [
    {
      "term": "useful English expression or collocation related to her story",
      "meaningEs": "meaning in Spanish + brief note"
    }
  ],
  "followUpQuestionEn": "1 short conversational follow-up question in English about what she wrote, to inspire her to keep thinking in English"
}
Note: If there are zero grammar mistakes, return an empty array [] for "corrections". Provide 2 items in "upgradeVocabulary".`;

    // 4. Llamar a Gemini API priorizando respuesta rápida (~2-3s) sin bloqueo de thinking largo
    const preferredModel = Deno.env.get("GEMINI_MODEL");
    const candidateModels = [
      ...(preferredModel ? [preferredModel] : []),
      "gemini-2.0-flash",
      "gemini-2.5-flash",
      "gemini-flash-latest"
    ];

    let geminiPayload = null;
    let lastApiErr = "";

    const callModel = async (modelName: string) => {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;
      const genConfig: Record<string, unknown> = {
        temperature: 0.35,
        responseMimeType: "application/json"
      };
      // Desactivar thinking tokens en modelos 2.5+ para responder en ~2 segundos en vez de 25s
      if (modelName.includes("2.5")) {
        genConfig.thinkingConfig = { thinkingBudget: 0 };
      }
      return await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: genConfig
        })
      });
    };

    for (const m of candidateModels) {
      const res = await callModel(m);
      if (res.ok) {
        geminiPayload = await res.json();
        break;
      }
      lastApiErr = `Model ${m} HTTP ${res.status}`;
      if (res.status !== 404) {
        const errTxt = await res.text();
        lastApiErr += `: ${errTxt.slice(0, 200)}`;
        break;
      }
    }

    // Si todos los alias candidatos devolvieran 404 en el futuro, descubrir dinámicamente el modelo flash activo
    if (!geminiPayload && lastApiErr.includes("404")) {
      const listRes = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
        headers: { "x-goog-api-key": geminiKey }
      });
      if (listRes.ok) {
        const listData = await listRes.json();
        const dynamicFlash = (listData.models || []).find((m: { name?: string; supportedGenerationMethods?: string[] }) =>
          m.name &&
          m.name.includes("flash") &&
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes("generateContent")
        );
        if (dynamicFlash) {
          const cleanName = String(dynamicFlash.name).replace(/^models\//, "");
          const retryRes = await callModel(cleanName);
          if (retryRes.ok) {
            geminiPayload = await retryRes.json();
          }
        }
      }
    }

    if (!geminiPayload) {
      return new Response(
        JSON.stringify({ error: `No se pudo obtener respuesta de Gemini (${lastApiErr}). Verifica tu GEMINI_API_KEY.` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const rawText = geminiPayload?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const cleanedJson = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsedFeedback = JSON.parse(cleanedJson);

    return new Response(JSON.stringify({ feedback: parsedFeedback }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: `Error interno en el Tutor IA: ${err instanceof Error ? err.message : String(err)}` }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
