# Ana & Fabi · 60-Day Conversational English Web App

Aplicación web interactiva **todo-en-uno** diseñada a medida para **Ana** (Informática · Nivel B2 -> C1) y **Fabiana** (Periodismo · Nivel A1 -> A2), pensada para aprovechar **30 minutos diarios** sin perder ni un segundo buscando material afuera.

## ✨ ¿Qué incluye cada uno de los 60 días?
1. **Frase católica inspiradora del día** (en inglés con audio integrado + traducción al español).
2. **Diálogo completo con reproductor de voz integrado**:
   - **Modo Fabi (0.78x lento y claro)** para comprensión auditiva A1.
   - **Modo Ana (1.0x ritmo natural)** para *shadowing* y *connected speech* B2.
   - Enlaces directos verificados a **British Council**, **freeCodeCamp English for Developers**, **BBC 6 Minute English**, **VOA Learning English**, **Vatican News** y **YouGlish** (videos reales en YouTube pronunciando la expresión clave del día).
3. **Lecturas completas dentro de la página** (versión A1 para Fabi y versión B2+/C1 para Ana) con audio y glosario.
4. **Tarjetas de vocabulario con pronunciación en 1 clic** + píldora de gramática en contexto.
5. **Guion exacto de conversación + Cronómetro guiado de 30 minutos** (`5m -> 7m -> 13m -> 5m`) + cronómetro de 90s para el monólogo B2 de Ana.
6. **Mini-Test diario autocalificable (A1 y B2)** + **5 Exámenes de Hito autocalificables** (Días 7, 15, 30, 45 y 60).
7. **Micro-Writing y Diario Compartido** + **Mapa de progreso dúo de 60 días**.

---

## 🚀 Cómo publicarla gratis en tu cuenta `anag03` (GitHub Pages)

No necesita compilación (`npm build`) porque es 100% estática y ultra rápida:

1. Crea un repositorio nuevo en tu cuenta **https://github.com/anag03** (por ejemplo: `english-60-days`).
2. Desde esta carpeta (`d:\Ana G\English-learning`), ejecuta:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Ana & Fabi 60-Day English App"
   git branch -M main
   git remote add origin https://github.com/anag03/english-60-days.git
   git push -u origin main
   ```
3. En GitHub entra a **Settings -> Pages -> Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `(root)` -> **Save**.
4. ¡En 1 minuto tu web estará viva gratis en **`https://anag03.github.io/english-60-days/`**!

---

## 🔐 Cómo activar la Sincronización Real con PIN (100% Gratis en 60 segundos)

Para que cuando Fabi marque su día o escriba sus frases en su celular te aparezca al instante a ti (y viceversa):

1. Entra con tu cuenta de Google a **[console.firebase.google.com](https://console.firebase.google.com/)** -> **Create a project** (plan gratuito Spark, sin tarjeta).
2. En el menú lateral ve a **Build -> Realtime Database** -> **Create Database**.
3. En la pestaña **Rules**, pega estas reglas (protegen la base para que nadie pueda listar salas si no conoce el hash SHA-256 de su PIN secreto):
   ```json
   {
     "rules": {
       "rooms": {
         "$roomHash": {
           ".read": true,
           ".write": true
         }
       }
     }
   }
   ```
   y pulsa **Publish**.
4. Copia la URL de tu Realtime Database (ej. `https://ana-fabi-english-default-rtdb.firebaseio.com`):
   - **Opción A:** Pégala en `js/config.js` en `firebaseDatabaseUrl` antes de hacer `git push` para que ya venga lista siempre.
   - **Opción B:** Pégala directo dentro de la web haciendo clic arriba a la derecha en **"Conectar PIN"**, escribe el **PIN secreto** que acuerdes con Fabi, y haz clic en **"📲 Copiar Enlace Mágico para Fabi"**. Envíale ese enlace por WhatsApp: Fabi solo tendrá que escribir el mismo PIN y ¡listas para estudiar!
