// Exámenes Autocalificables por Hitos (Días 7, 15, 30, 45 y 60)
// Cada examen tiene una pista específica para Fabiana (A1 -> A2) y otra para Ana (B2 -> C1).

window.MILESTONE_EXAMS = [
  {
    id: "exam-day-7",
    unlockDay: 7,
    title: "Checkpoint 1: Primeros 7 Días (Presentaciones, Rutinas y Comida)",
    badge: "Semana 1",
    description: "Evalúa lo aprendido en la primera semana: presentaciones, rutinas diarias, familia, espacio de trabajo y vocabulario esencial.",
    oralPrompt: "Reto Oral Juntas (5 min): Simulen que se conocen por primera vez en la cafetería después de Misa del domingo. Fabi hace al menos 4 preguntas de periodista y Ana responde usando 3 phrasal verbs de la semana.",
    fabi: [
      {
        skill: "Conversación",
        q: "Conoces a una colega periodista de otro país. ¿Cómo le preguntas a qué se dedica?",
        options: ["Where do you work job?", "What do you do?", "How are you work?", "Who do you make?"],
        answer: 1,
        explanation: "'What do you do?' es la forma natural y estándar de preguntar la profesión."
      },
      {
        skill: "Gramática (To Be)",
        q: "Completa: 'Ana ___ a computer scientist and we ___ good friends.'",
        options: ["are / is", "is / am", "is / are", "be / are"],
        answer: 2,
        explanation: "Usamos 'is' para tercera persona singular (Ana/she) y 'are' para 'we'."
      },
      {
        skill: "Vocabulario",
        q: "¿Qué significa la expresión 'I'm into podcasts and good stories'?",
        options: ["Estoy dentro de un estudio", "Me gustan mucho los podcasts y las buenas historias", "No escucho podcasts", "Trabajo grabando música"],
        answer: 1,
        explanation: "'I'm into...' expresa entusiasmo o interés por un tema o pasatiempo."
      },
      {
        skill: "Gramática (Present Simple)",
        q: "Elige la oración correcta sobre la rutina de la mañana:",
        options: ["She wake up at 6:30 and pray.", "She wakes up at 6:30 and prays.", "She waking up at 6:30.", "She is wake up at 6:30."],
        answer: 1,
        explanation: "En Present Simple con 'he/she/it' agregamos '-s' al verbo (wakes, prays)."
      },
      {
        skill: "Espacio y Preposiciones",
        q: "En el escritorio de una periodista: '___ a notebook and two pens ___ the desk.'",
        options: ["There are / in", "There is / on", "It has / at", "Have / over"],
        answer: 1,
        explanation: "Como el primer sustantivo ('a notebook') es singular, usamos 'There is', y 'on the desk' (sobre el escritorio)."
      },
      {
        skill: "Comida (Some / Any)",
        q: "Quieres saber si hay café en la cocina. ¿Cómo preguntas?",
        options: ["Is there any coffee?", "Are there some coffees?", "Have any coffee?", "There is some coffee?"],
        answer: 0,
        explanation: "'Coffee' es incontable general, así que en preguntas usamos 'Is there any coffee?'."
      },
      {
        skill: "Comprensión de Lectura",
        q: "Lee: 'Every Sunday morning, Fabi goes to Mass with her family. After that, they have breakfast together and talk about their week.' ¿Qué hacen después de Misa?",
        options: ["Trabajan en la oficina", "Desayunan juntos y conversan sobre su semana", "Van al cine por la tarde", "Estudian programación"],
        answer: 1,
        explanation: "'After that, they have breakfast together and talk about their week.'"
      },
      {
        skill: "Preguntas Wh-",
        q: "Como periodista, quieres preguntar la hora a la que empieza un evento: '___ time does the interview start?'",
        options: ["Which", "When", "What", "How"],
        answer: 2,
        explanation: "Para preguntar la hora exacta usamos 'What time...?'."
      }
    ],
    ana: [
      {
        skill: "Idiomatic Fluency",
        q: "Which sentence sounds most natural for a B2+ tech professional introducing herself?",
        options: [
          "I studied the informatics and I enjoy to resolve problems.",
          "My background is in computer science, and I really thrive on solving complex problems.",
          "I have a career in computing and I am liking hard logic.",
          "My formation is IT and I grow up with challenges."
        ],
        answer: 1,
        explanation: "'My background is in...' and 'thrive on + -ing' are crisp, idiomatic B2+/C1 collocations."
      },
      {
        skill: "Phrasal Verbs (Routines)",
        q: "After a demanding coding sprint, Ana says: 'I need a quiet evening to ___ before bedtime.'",
        options: ["wind down", "kick off", "drop out", "turn up"],
        answer: 0,
        explanation: "'Wind down' means to relax gradually after stress or intense focus."
      },
      {
        skill: "Phrasal Verbs (Relationships)",
        q: "'My sister and I both love logic puzzles—we definitely ___ our dad.'",
        options: ["look after", "take after", "get over", "bring up"],
        answer: 1,
        explanation: "'Take after someone' means to resemble an older family member in character, talent, or appearance."
      },
      {
        skill: "Vocabulary in Context",
        q: "If you cook a Sunday meal 'from scratch', what does that mean?",
        options: [
          "You ordered takeout very quickly.",
          "You made it using basic fresh ingredients rather than pre-made mixes.",
          "You improvised without a recipe and burned it.",
          "You warmed up leftovers from Friday."
        ],
        answer: 1,
        explanation: "'From scratch' means starting from basic ingredients (or in coding, building without templates!)."
      },
      {
        skill: "Grammar & Register",
        q: "Choose the correct structure: 'Lately, I ___ on cutting down on late-night screen time.'",
        options: [
          "focus",
          "have been focusing",
          "am focused since two weeks",
          "had focused"
        ],
        answer: 1,
        explanation: "With 'Lately / Recently' for ongoing habits or efforts, Present Perfect Continuous ('have been focusing') is the most natural choice."
      },
      {
        skill: "Food & Lifestyle Collocations",
        q: "'Between meetings, I only had fifteen minutes to ___ at the corner café.'",
        options: ["take a food", "grab a bite", "eat a Plate", "catch a meal"],
        answer: 1,
        explanation: "'Grab a bite (to eat)' is the go-to natural idiom for eating something quickly."
      },
      {
        skill: "Reading & Synthesis",
        q: "Read: 'True digital literacy isn't merely technical proficiency; it demands discernment—knowing when connectivity serves human communion and when it quietly erodes our capacity for contemplation.' What does 'erodes' mean here?",
        options: ["Strengthens rapidly", "Gradually wears away or weakens", "Measures objectively", "Broadcasts publicly"],
        answer: 1,
        explanation: "'Erode' literally refers to soil wearing away, and figuratively means to gradually weaken or diminish."
      },
      {
        skill: "Conversational Recasting",
        q: "Fabi says: 'Yesterday I have much work in the newspaper.' What is the best warm recasting response?",
        options: [
          "Wrong! Don't say 'have', use 'had' and 'a lot of'.",
          "Oh, you had a lot of work at the newspaper yesterday! Was there breaking news?",
          "In Spanish we say mucho, in English much is negative.",
          "Repeat after me: I had a lot of work."
        ],
        answer: 1,
        explanation: "Recasting models the natural phrasing ('you had a lot of work') warmly while keeping the real conversation moving."
      }
    ]
  },
  {
    id: "exam-day-15",
    unlockDay: 15,
    title: "Examen Fase 1 (Día 15): Dominio de la Vida Cotidiana",
    badge: "Fin Fase 1",
    description: "Examen integral de los Días 1 al 15: cafeterías, compras, clima, emociones, habilidades y presente continuo vs. presente simple.",
    oralPrompt: "Examen Oral Fase 1 (8 min): Simulen salir a comprar un micrófono para Fabi y un teclado para Ana, y luego sentarse a pedir café. Resuelvan un error en el pedido sin usar ni una palabra en español.",
    fabi: [
      {
        skill: "En la Cafetería",
        q: "¿Cuál es la forma más educada y natural de pedir un capuchino?",
        options: ["Give me one cappuccino now.", "Can I have a cappuccino, please?", "I want taking cappuccino.", "Put me a cappuccino."],
        answer: 1,
        explanation: "'Can I have..., please?' o 'I'd like..., please' son las fórmulas más naturales para pedir en cafés y restaurantes."
      },
      {
        skill: "Compras (This / These)",
        q: "Tienes unos auriculares en la mano y preguntas el precio: 'Excuse me, how much ___ ___ headphones?'",
        options: ["is this", "are these", "cost that", "is these"],
        answer: 1,
        explanation: "'Headphones' es plural, por lo que usamos 'are these'."
      },
      {
        skill: "Habilidades (Can / Can't)",
        q: "Elige la frase gramaticalmente correcta:",
        options: ["Fabi can writes great articles.", "Fabi can to write great articles.", "Fabi can write great articles.", "Fabi cans write great articles."],
        answer: 2,
        explanation: "Después de 'can / can't' el verbo va siempre en su forma base sin 'to' ni '-s' ('can write')."
      },
      {
        skill: "Present Simple vs. Continuous",
        q: "'Listen! Ana ___ English on a video call right now.'",
        options: ["speaks", "speaking", "is speaking", "speak"],
        answer: 2,
        explanation: "'Listen!' y 'right now' indican algo que ocurre en este preciso instante: Present Continuous ('is speaking')."
      },
      {
        skill: "Clima y Emociones",
        q: "'It's raining heavily today, ___ we are staying home drinking hot chocolate.'",
        options: ["because", "so", "but", "or"],
        answer: 1,
        explanation: "'So' (así que / por lo tanto) introduce el resultado o consecuencia."
      },
      {
        skill: "Comprensión de Diálogo",
        q: "Mesero: 'Anything else?' — Cliente: 'No, thanks. Could we have the bill, please?' ¿Qué pidió el cliente al final?",
        options: ["Un postre extra", "La carta de bebidas", "La cuenta", "Una mesa junto a la ventana"],
        answer: 2,
        explanation: "'The bill' (o 'the check' en EE.UU.) significa la cuenta."
      },
      {
        skill: "Contraste de Rutina vs. Hoy",
        q: "'I usually ___ tea in the morning, but today I ___ coffee.'",
        options: ["drink / am drinking", "am drinking / drink", "drinks / drinking", "drinking / am drink"],
        answer: 0,
        explanation: "'Usually' usa Present Simple ('drink'); 'today' (excepción temporal) usa Present Continuous ('am drinking')."
      },
      {
        skill: "Lectura (Descanso Dominical)",
        q: "Lee: 'On Sundays, Fabi turns off notifications for three hours. She prays, reads a book, and enjoys lunch with her mother.' ¿Por qué apaga las notificaciones?",
        options: ["Porque su teléfono está roto", "Para descansar, orar, leer y compartir con su mamá", "Porque no tiene internet los domingos", "Porque trabaja todo el domingo"],
        answer: 1,
        explanation: "El texto describe su rutina consciente de descanso dominical."
      }
    ],
    ana: [
      {
        skill: "Polite Requests (B2+)",
        q: "You ordered a salad and want the dressing separately. Which phrasing sounds most natural?",
        options: [
          "Put the sauce outside the plate, please.",
          "Would you mind bringing the dressing on the side?",
          "I pretend the dressing apart from salad.",
          "Could you mind to bring the dressing separated?"
        ],
        answer: 1,
        explanation: "'Would you mind + -ing' and 'on the side' are completely idiomatic in restaurants."
      },
      {
        skill: "Money & Shopping Idioms",
        q: "'This mechanical keyboard wasn't cheap, but since I code eight hours a day, it's ___.'",
        options: ["a total rip-off", "worth every penny", "on the house", "out of pocket"],
        answer: 1,
        explanation: "'Worth every penny' means well worth the money spent because of the value it provides."
      },
      {
        skill: "Weather & Social Idioms",
        q: "Your coworker invites you for coffee, but you have a production deployment right now. You want to reschedule:",
        options: [
          "Can I take a rain check and grab coffee tomorrow?",
          "Can I make a storm check for tomorrow?",
          "I am under the weather of the server.",
          "Let's pass the umbrella to tomorrow."
        ],
        answer: 0,
        explanation: "'Take a rain check' means politely declining an invitation now with the intention of accepting it later."
      },
      {
        skill: "Hobbies & Skill Nuance",
        q: "What does 'I dabble in photography on weekends' convey?",
        options: [
          "I'm an award-winning professional photographer.",
          "I practice photography casually/lightly as a hobby, not seriously or professionally.",
          "I strongly dislike taking photos.",
          "I teach intensive photography courses."
        ],
        answer: 1,
        explanation: "'To dabble in something' means to take a slight, casual interest in an activity."
      },
      {
        skill: "Hospitality Idioms",
        q: "At the café with Fabi, you want to pay for both coffees. What do you say?",
        options: ["Put it on my billness!", "It's my treat!", "I invite the table!", "Today is my pay!"],
        answer: 1,
        explanation: "'It's my treat!' or 'This one's on me!' is the natural English equivalent of '¡Yo invito!'."
      },
      {
        skill: "Advanced Aspect",
        q: "'You look exhausted!' — 'Yeah, I ___ a tricky memory leak all afternoon, and I still haven't tracked it down.'",
        options: ["debugged", "have been debugging", "am debug", "had debugged"],
        answer: 1,
        explanation: "Present Perfect Continuous links an ongoing exhausting activity directly to a visible present result ('You look exhausted!')."
      },
      {
        skill: "Reading Comprehension (Digital Minimalism)",
        q: "Read: 'Reclaiming Sunday rest is countercultural in an always-on economy; yet stepping back from the relentless ping of Slack and breaking news actually restores creative sharpness.' What does 'relentless' mean?",
        options: ["Rare and quiet", "Unceasing, constant, never letting up", "Carefully scheduled", "Melodic and soothing"],
        answer: 1,
        explanation: "'Relentless' describes something constant and persistent that never stops."
      },
      {
        skill: "Error Correction (False Friends)",
        q: "Which sentence avoids common Spanish-to-English false friends?",
        options: [
          "Actually, I am working on a microservices migration, whereas last year I maintained legacy apps.",
          "Actually, I work here, but before I assisted a Catholic school.",
          "I pretend to finish the deployment before Friday.",
          "Let's discuss gently without fighting."
        ],
        answer: 0,
        explanation: "Option 1 correctly uses 'Actually' (in fact) and 'whereas'. ('Attended' not 'assisted' school; 'intend' not 'pretend'!)."
      }
    ]
  },
  {
    id: "exam-day-30",
    unlockDay: 30,
    title: "Examen Mitad del Reto (Día 30): Historias en Pasado y Viajes",
    badge: "Mitad del Reto · Día 30",
    description: "Evalúa la Fase 2 completa: narración en pasado, verbos irregulares, direcciones, aeropuertos, hoteles, salud y reseñas culturales.",
    oralPrompt: "Examen Oral Día 30 (10 min): Cuenten la historia de un viaje inolvidable (real o soñado, por ejemplo a Roma o Asís). Fabi narra 5 eventos en pasado y pide indicaciones; Ana ambienta la historia con Past Continuous y Past Perfect.",
    fabi: [
      {
        skill: "Pasado (Was / Were)",
        q: "'Where ___ you yesterday evening?' — 'I ___ at the parish meeting with Ana.'",
        options: ["was / were", "were / was", "did / was", "are / were"],
        answer: 1,
        explanation: "Con 'you' siempre usamos 'were', y con 'I' usamos 'was'."
      },
      {
        skill: "Verbos Irregulares",
        q: "Elige el pasado correcto de 'go', 'see' y 'write':",
        options: ["goed, seed, writed", "went, saw, wrote", "went, seen, written", "gone, saw, writed"],
        answer: 1,
        explanation: "Los pasados simples son: go -> went, see -> saw, write -> wrote."
      },
      {
        skill: "Preguntas en Pasado (Did)",
        q: "Quieres preguntarle a Ana si vio el documental anoche. ¿Cuál es correcta?",
        options: ["Did you watched the documentary?", "Did you watch the documentary?", "Watched you the documentary?", "Were you watch the documentary?"],
        answer: 1,
        explanation: "Cuando usamos el auxiliar 'Did', el verbo principal vuelve a su forma base ('Did you watch...?')."
      },
      {
        skill: "Direcciones en la Ciudad",
        q: "'Excuse me, how do I get to St. Peter's Square?' — 'Go straight ahead and ___ left at the pharmacy.'",
        options: ["cross", "turn", "put", "walk to"],
        answer: 1,
        explanation: "'Turn left / turn right' es la instrucción estándar para girar en una calle."
      },
      {
        skill: "Aeropuerto y Hotel",
        q: "Estás en el hotel y el internet no funciona. ¿Qué dices en recepción?",
        options: [
          "Excuse me, the Wi-Fi in my room isn't working.",
          "Sorry, the Wi-Fi no have internet.",
          "Please, my room doesn't Wi-Fi.",
          "The Wi-Fi broke me."
        ],
        answer: 0,
        explanation: "'The Wi-Fi / air conditioning isn't working' es la frase clave para reportar fallas en un hotel."
      },
      {
        skill: "Salud y Farmacia",
        q: "Entras a una farmacia porque te duele la garganta:",
        options: ["I am a throat pain.", "I have a sore throat. Do you have something for it?", "My throat is pain.", "Give me throat pills."],
        answer: 1,
        explanation: "'I have a sore throat / a headache / a cold' es la estructura correcta para síntomas básicos."
      },
      {
        skill: "Comprensión de Crónica de Viaje",
        q: "Lee: 'Last October, Fabi traveled to Rome. She visited historic churches, interviewed two pilgrims from Ireland, and ate delicious pasta near a small piazza.' ¿A quién entrevistó?",
        options: ["A dos chefs italianos", "A dos peregrinos de Irlanda", "Al guía del museo", "A un piloto en el aeropuerto"],
        answer: 1,
        explanation: "'...interviewed two pilgrims from Ireland'."
      },
      {
        skill: "Negaciones en Pasado",
        q: "'We ___ take a taxi because the cathedral was very close.'",
        options: ["weren't", "don't", "didn't", "not"],
        answer: 2,
        explanation: "Para negar cualquier verbo de acción en pasado usamos 'didn't + verbo base' ('didn't take')."
      }
    ],
    ana: [
      {
        skill: "Narrative Tenses (B2/C1)",
        q: "'By the time our train finally pulled into Florence, the museum ___ for the evening.'",
        options: ["already closed", "was already closing", "had already closed", "has already closed"],
        answer: 2,
        explanation: "'By the time + Past Simple' pairs with Past Perfect ('had already closed') to show an action completed prior to that past moment."
      },
      {
        skill: "Used to vs. Would",
        q: "In which sentence can ONLY 'used to' be used (and NOT 'would')?",
        options: [
          "When we were kids, my family ___ pray the Rosary together on road trips.",
          "My grandparents ___ own a small bookstore near the main square.",
          "Every summer, we ___ spend hours riding bikes.",
          "On Sunday afternoons, my dad ___ tell funny stories."
        ],
        answer: 1,
        explanation: "'Would' for past nostalgia only works with repeated ACTIONS, never with stative verbs like 'own', 'be', 'live', or 'know'."
      },
      {
        skill: "Travel & Orientation Idioms",
        q: "'Instead of crowded tourist traps, we found a peaceful 12th-century chapel completely ___.'",
        options: ["out of the road", "off the beaten track", "behind the map", "away from the rails"],
        answer: 1,
        explanation: "'Off the beaten track' (or 'path') refers to quiet, authentic places far from crowds of tourists."
      },
      {
        skill: "Diplomatic Problem-Solving",
        q: "At the airport desk after a canceled flight, which B2+ phrasing gets results politely?",
        options: [
          "You must solve my flight immediately, it's unacceptable!",
          "I understand delays happen with this weather—could you help me sort out rebooking on the next available flight?",
          "What are you going to make with my lost connection?",
          "I demand you accommodate me in business now."
        ],
        answer: 1,
        explanation: "Empathy + 'sort out' + polite modal request is assertive, natural, and effective."
      },
      {
        skill: "Health Phrasal Verbs",
        q: "'I feel a bit feverish and achy—I think I might be ___ the flu.'",
        options: ["coming down with", "going through with", "falling out with", "putting up with"],
        answer: 0,
        explanation: "'Come down with (an illness)' means starting to show symptoms of a cold, flu, etc."
      },
      {
        skill: "Media & Review Adjectives",
        q: "Fabi asks about a documentary you watched. You found the story fascinating and deeply reflective:",
        options: [
          "It was gripping and genuinely thought-provoking from start to finish.",
          "It was very thinking and catching.",
          "It had a lot of lecture and suspenseful.",
          "It was overrated, I couldn't take my eyes off it."
        ],
        answer: 0,
        explanation: "'Gripping' (holds your attention tightly) and 'thought-provoking' (makes you reflect deeply) are top B2+/C1 review adjectives."
      },
      {
        skill: "Storytelling Connectors",
        q: "'We thought we had missed the last bus back to Assisi; ___, a local family offered us a ride right to the station.'",
        options: ["despite", "as it turned out", "whereas", "in spite"],
        answer: 1,
        explanation: "'As it turned out' introduces an unexpected eventual outcome in a story."
      },
      {
        skill: "Reading Nuance",
        q: "Read: 'Unlike frantic sightseeing—which treats cities as checklists to be consumed—pilgrimage invites an unhurried attentiveness to place, history, and grace.' What contrast does the author draw?",
        options: [
          "Budget hostels versus luxury resorts",
          "Superficial, rushed tourism versus mindful, purposeful travel",
          "Traveling alone versus traveling in tour groups",
          "Domestic trips versus international flights"
        ],
        answer: 1,
        explanation: "'Frantic sightseeing / checklists to be consumed' contrasts directly with 'unhurried attentiveness'."
      }
    ]
  },
  {
    id: "exam-day-45",
    unlockDay: 45,
    title: "Examen Fase 3 (Día 45): Planes, Trabajo, Ética y Opiniones",
    badge: "Fin Fase 3 · Día 45",
    description: "Evalúa futuro, comparaciones, vocabulario laboral (tech y periodismo), condicionales, dar consejos y desacuerdo diplomático.",
    oralPrompt: "Examen Oral Día 45 (10 min): Mini-podcast sobre 'Inteligencia Artificial y Periodismo Humano'. Fabi entrevista a Ana sobre el futuro de la tecnología, ambas comparan herramientas y expresan 1 acuerdo y 1 desacuerdo educado.",
    fabi: [
      {
        skill: "Planes Futuros (Going to)",
        q: "'Next month, I ___ interview a Catholic writer for our digital magazine.'",
        options: ["going to", "am going to", "will to", "go to"],
        answer: 1,
        explanation: "La estructura de planes decididos es 'am / is / are + going to + verbo base'."
      },
      {
        skill: "Comparativos",
        q: "Compara dos opciones: 'Writing an honest investigation is ___ than copying quick clickbait.'",
        options: ["more important", "importanter", "most important", "as important"],
        answer: 0,
        explanation: "Con adjetivos largos ('important', 3 sílabas) usamos 'more ... than'."
      },
      {
        skill: "Superlativos",
        q: "'Patience was ___ lesson I learned this month!'",
        options: ["the better", "the best", "most good", "the goodest"],
        answer: 1,
        explanation: "El superlativo irregular de 'good' es 'the best'."
      },
      {
        skill: "Dar Consejos (Should)",
        q: "Tu amiga está muy cansada frente a la computadora. ¿Qué le aconsejas?",
        options: [
          "You should take a short break and stretch.",
          "You should to take a break.",
          "You must taking a break.",
          "Why you not rest?"
        ],
        answer: 0,
        explanation: "'You should + verbo base' es la forma clara y amable de dar un consejo."
      },
      {
        skill: "Infinitivo de Propósito",
        q: "'We use this web app ___ our daily English progress together.'",
        options: ["for track", "to track", "for to track", "tracking to"],
        answer: 1,
        explanation: "En inglés expresamos el propósito ('para...') con 'to + verbo base' ('to track'), nunca 'for track'."
      },
      {
        skill: "Primer Condicional",
        q: "'If we ___ thirty minutes every day, we ___ speak with much more confidence.'",
        options: ["will practice / will", "practice / will", "practiced / will", "practicing / going to"],
        answer: 1,
        explanation: "En el 1st Conditional, la cláusula con 'If' va en Present Simple ('If we practice') y el resultado con 'will'."
      },
      {
        skill: "Expresar Opiniones",
        q: "¿Cómo expresas un desacuerdo amable en nivel A2?",
        options: [
          "You are totally bad!",
          "I see your point, but I think face-to-face interviews are warmer.",
          "No, never is true.",
          "I am not agree with you."
        ],
        answer: 1,
        explanation: "'I see your point, but I think...' suena respetuoso y natural. (¡Ojo: nunca se dice 'I am agree', sino 'I agree'!)."
      },
      {
        skill: "Comprensión de Lectura (Trabajo y Vocación)",
        q: "Lee: 'Good journalism and good software have one thing in common: both serve people. When we work with honesty, even small daily tasks have real value.' ¿Qué tienen en común ambas profesiones según el texto?",
        options: ["Que pagan el mismo salario", "Que ambas sirven a las personas", "Que no necesitan inglés", "Que solo se hacen de noche"],
        answer: 1,
        explanation: "'...both serve people.'"
      }
    ],
    ana: [
      {
        skill: "Workplace & Tech Collocations",
        q: "'Migrating our legacy API had a ___, but it streamlined deployments tremendously once the team got used to it.'",
        options: [
          "tall study hill",
          "steep learning curve",
          "hard brain road",
          "high curve of study"
        ],
        answer: 1,
        explanation: "'A steep learning curve' is the standard B2+/C1 idiom for something initially tough to master."
      },
      {
        skill: "Advanced Comparisons",
        q: "'Automated summaries are fast, yet they are ___ nuanced as an investigative journalist's on-the-ground reporting.'",
        options: ["nowhere near as", "far less than", "not nearly more", "nothing close than"],
        answer: 0,
        explanation: "'Nowhere near as [adjective] as' expresses a strong, natural B2+/C1 contrast."
      },
      {
        skill: "Diplomatic Disagreement",
        q: "In an architecture review, a colleague proposes rushing a release without testing. What is the most diplomatic pushback?",
        options: [
          "That makes zero sense and will crash production.",
          "I see where you're coming from on the timeline; however, skipping QA could backfire if we hit edge cases.",
          "I am not agreeing because bugs are bad.",
          "With respect, your idea is a rip-off."
        ],
        answer: 1,
        explanation: "'I see where you're coming from; however...' + 'backfire' + 'edge cases' is textbook C1 professional diplomacy."
      },
      {
        skill: "3rd & Mixed Conditionals",
        q: "'Had we documented the database schema properly last year, onboarding new developers ___ half the time.'",
        options: [
          "will take",
          "would have taken",
          "took",
          "had taken"
        ],
        answer: 1,
        explanation: "Inverted 3rd Conditional ('Had we documented...' = 'If we had documented...') pairs with 'would have + past participle'."
      },
      {
        skill: "Future Nuances",
        q: "What does 'We have two exciting features in the pipeline for Q2' mean?",
        options: [
          "The features failed and were deleted.",
          "The features are currently being planned, developed, or prepared for release.",
          "The features are stuck in a network cable.",
          "We haven't thought about Q2 at all."
        ],
        answer: 1,
        explanation: "'In the pipeline' means already underway or in preparation."
      },
      {
        skill: "Past Modals of Deduction & Regret",
        q: "'The newsroom server crashed right at noon—there ___ a sudden traffic spike when the Papal interview went live.'",
        options: [
          "must have been",
          "should be",
          "can have been",
          "must was"
        ],
        answer: 0,
        explanation: "'Must have + past participle' expresses strong logical deduction about a past event."
      },
      {
        skill: "Balanced Argumentation",
        q: "Which idiom best captures technology that brings both major benefits and serious risks?",
        options: [
          "a silver lining",
          "a double-edged sword",
          "a blessing in disguise",
          "a piece of cake"
        ],
        answer: 1,
        explanation: "'A double-edged sword' refers to something having both favorable and unfavorable consequences."
      },
      {
        skill: "Reading & Ethical Synthesis",
        q: "Read: 'Algorithmic efficiency must remain subordinate to human dignity; tools ought to amplify human creativity and truth-telling rather than supplant moral accountability.' What does 'supplant' mean?",
        options: ["Support generously", "Replace or take the place of", "Celebrate publicly", "Encrypt securely"],
        answer: 1,
        explanation: "'Supplant' (C1 verb) means to supersede and replace."
      }
    ]
  },
  {
    id: "exam-day-60",
    unlockDay: 60,
    title: "Examen Final de Graduación (Día 60): Fluidez Conversacional Completa",
    badge: "Graduación · Día 60",
    description: "Evaluación final de los 60 días: integración de tiempos verbales, circunlocución, entrevistas, matices culturales y fluidez espontánea.",
    oralPrompt: "Podcast Final de Graduación (12-15 min): Graben su episodio especial '60 Days of Friendship, Faith & English'. Comparen cómo hablaban el Día 1 con hoy, cuenten su momento favorito del reto y anuncien su próximo objetivo juntas.",
    fabi: [
      {
        skill: "Experiencias (Present Perfect)",
        q: "'___ you ever ___ an interview in English?' — 'Yes! I interviewed Ana last week!'",
        options: ["Did / did", "Have / done", "Are / doing", "Have / did"],
        answer: 1,
        explanation: "Para experiencias en la vida usamos 'Have you ever + participio' ('done'), y al dar el detalle con 'last week' pasamos a Past Simple ('interviewed')."
      },
      {
        skill: "Estrategia sin Español (Circunlocución)",
        q: "Olvidas cómo se dice 'tripod' (trípode) en medio de una charla. ¿Qué dices para no pasar al español?",
        options: [
          "Wait, cómo se dice trípode...",
          "It's a stand with three legs that holds a camera steady.",
          "I don't know English, sorry.",
          "The three-foot thing of photo."
        ],
        answer: 1,
        explanation: "Explicar para qué sirve ('It's a thing/tool that...') es la habilidad #1 de fluidez real."
      },
      {
        skill: "Pedir Aclaración por Teléfono",
        q: "En una videollamada no escuchaste bien la última frase. ¿Cómo pides que repitan con cortesía?",
        options: [
          "What?! Speak loud!",
          "Sorry, I didn't catch that. Could you say it again, please?",
          "Repeat me the phrase.",
          "My ear didn't listen."
        ],
        answer: 1,
        explanation: "'Sorry, I didn't catch that. Could you say it again, please?' suena 100% natural y educado."
      },
      {
        skill: "Integración de Tiempos (Pasado-Presente-Futuro)",
        q: "'Two months ago I ___ afraid to speak, now I ___ every day, and next month I ___ join an English conversation club!'",
        options: [
          "am / practiced / going to",
          "was / practice / am going to",
          "were / am practice / will to",
          "was / practicing / go to"
        ],
        answer: 1,
        explanation: "'Two months ago' -> was (pasado); 'now / every day' -> practice (presente); 'next month' -> am going to (futuro)."
      },
      {
        skill: "Small Talk & Cierre de Conversación",
        q: "Terminas una charla muy agradable con alguien nuevo y debes irte a una reunión:",
        options: [
          "Bye, I go now.",
          "It was really nice talking to you! I have to run to a meeting, let's keep in touch.",
          "I finish the talk, goodbye.",
          "Stop talking, I have work."
        ],
        answer: 1,
        explanation: "'It was nice talking to you!' + 'let's keep in touch' cierra cualquier conversación con calidez."
      },
      {
        skill: "Conectores Narrativos (A2)",
        q: "'At first speaking English felt difficult, ___ thanks to daily practice with Ana, now I enjoy it!'",
        options: ["because", "but", "or", "for"],
        answer: 1,
        explanation: "'At first..., but now...' contrasta perfectamente cómo empezaste con tu logro actual."
      },
      {
        skill: "Lectura Final",
        q: "Lee: 'Sixty days ago, Fabiana started with simple greetings. Today, she can ask thoughtful questions, share stories about her life and faith, and keep a ten-minute conversation flowing without fear.' ¿Cuál es su mayor logro?",
        options: [
          "Memorizar un diccionario entero sin hablar",
          "Mantener una conversación de 10 minutos con confianza y sin miedo",
          "Traducir libros técnicos de programación",
          "No cometer jamás ningún error humano"
        ],
        answer: 1,
        explanation: "La fluidez real no es perfección robótica, sino comunicar ideas reales con confianza y sin miedo."
      },
      {
        skill: "Vocabulario de Crecimiento",
        q: "¿Qué significa 'Thank God, we made it to Day 60!'?",
        options: [
          "¡Gracias a Dios llegamos / lo logramos hasta el Día 60!",
          "Fabricamos sesenta días en el calendario.",
          "Faltan sesenta días más para empezar.",
          "Hicimos sesenta tareas hoy."
        ],
        answer: 0,
        explanation: "'We made it!' es una expresión preciosa y muy frecuente para celebrar que alcanzaste una meta."
      }
    ],
    ana: [
      {
        skill: "Fluency & Mastery Idioms",
        q: "'At first, paraphrasing spontaneous questions on the fly took effort, but after sixty days it feels like ___.'",
        options: ["first habit", "second nature", "third sense", "double mind"],
        answer: 1,
        explanation: "'Second nature' describes a skill practiced so consistently that it feels effortless and automatic."
      },
      {
        skill: "Friendship & Loyalty Idioms",
        q: "'True friends encourage each other ___—celebrating breakthroughs and laughing off awkward mistakes alike.'",
        options: [
          "in fat and thin",
          "through thick and thin",
          "by rain and sun",
          "over ups and lows"
        ],
        answer: 1,
        explanation: "'Through thick and thin' means supporting someone faithfully under all circumstances, good or difficult."
      },
      {
        skill: "C1 Hedging & Nuance",
        q: "In an international tech interview, you're asked a complex question about AI regulation. Which opening shows C1 poise?",
        options: [
          "Obviously everybody knows AI needs rules.",
          "That's a multifaceted question; while I'm inclined to favor open innovation, clear ethical guardrails are indispensable.",
          "In my humble opinion I think yes and no.",
          "From my point, regulation is good but bad too."
        ],
        answer: 1,
        explanation: "'Multifaceted', 'while I'm inclined to favor...', and 'ethical guardrails are indispensable' demonstrate C1 precision and balance."
      },
      {
        skill: "Humor & Resilience Idioms",
        q: "Missing that train turned out to be ___—we ended up meeting a Vatican journalist in the station café!",
        options: [
          "a storm in a teacup",
          "a blessing in disguise",
          "the last straw",
          "a wild goose chase"
        ],
        answer: 1,
        explanation: "'A blessing in disguise' is an apparent misfortune that unexpectedly leads to something wonderful."
      },
      {
        skill: "Cultural Nuance",
        q: "What does 'Our town's Holy Week processions are steeped in centuries-old tradition' mean?",
        options: [
          "They were invented very recently.",
          "They are deeply filled with and surrounded by rich historical tradition.",
          "They are hidden from visitors.",
          "They take place on steep mountains."
        ],
        answer: 1,
        explanation: "'Steeped in history/tradition' (like tea steeping in hot water) means rich and deeply imbued with heritage."
      },
      {
        skill: "Overcoming Learning Plateaus",
        q: "At B2, learners often feel stuck before advancing to C1. Which phrase describes breaking past that stall?",
        options: [
          "pushing past a learning plateau and hitting a real breakthrough",
          "falling down a learning cliff",
          "breaking the grammar ceiling wall",
          "jumping the dictionary hurdle"
        ],
        answer: 0,
        explanation: "'Hitting/pushing past a plateau' and achieving a 'breakthrough' are the exact idiomatic terms for advanced skill growth."
      },
      {
        skill: "Advanced Discourse Markers",
        q: "'Remote engineering teams offer tremendous flexibility. ___, intentional face-to-face connection remains irreplaceable for building trust.'",
        options: ["Therefore", "That being said", "Consequently", "For instance"],
        answer: 1,
        explanation: "'That being said' (or 'Having said that') smoothly introduces a qualifying contrast without dismissing the previous point."
      },
      {
        skill: "Final Reflection Synthesis",
        q: "Read: 'Fluency ultimately blossoms when language ceases to be a self-conscious performance and becomes an instrument of hospitality—making room for another person to be heard, understood, and encouraged.' How does this passage define true fluency?",
        options: [
          "Using obscure vocabulary so listeners feel impressed",
          "Never pausing for even half a second",
          "Moving beyond ego/self-consciousness to use language generously for genuine human connection",
          "Eliminating every trace of your native accent"
        ],
        answer: 2,
        explanation: "Hospitality in communication—clarity, warmth, and connection—is the pinnacle of both human and linguistic maturity."
      }
    ]
  }
];
