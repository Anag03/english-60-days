window.PHASE_3 = [
  {
    day: 31,
    phase: 3,
    isMilestone: false,
    title: "Plans for Tomorrow & Next Week",
    subtitleEs: "Planes para mañana y la próxima semana",
    quote: {
      en: "The future starts today, not tomorrow.",
      author: "Pope St. John Paul II",
      es: "El futuro empieza hoy, no mañana."
    },
    dialogue: [
      { speaker: "Ana", text: "Hey Fabi, our team is about to launch a new software update tomorrow morning. What are your plans for the week?" },
      { speaker: "Fabi", text: "That is exciting! Tomorrow I am going to interview a local teacher for the parish newsletter." },
      { speaker: "Ana", text: "Nice! We also have two mobile features in the pipeline for next month, so my schedule is packed." },
      { speaker: "Fabi", text: "Are you going to work late on Friday?" },
      { speaker: "Ana", text: "Hopefully not! If we test everything today, the release is bound to go smoothly." },
      { speaker: "Fabi", text: "Great! Then on Saturday we are going to visit the book fair downtown together." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Weekend & Weekly Plans",
      anaVideoUrl: "https://www.freecodecamp.org/learn/b1-english-for-developers/",
      anaVideoLabel: "freeCodeCamp English for Developers: Future Releases & Schedules",
      youglishPhrase: "in the pipeline"
    },
    fabi: {
      grammarTitle: "Future Plans with 'Be Going To'",
      grammarTip: "Use 'am / is / are + going to + verb' for plans you already decided before speaking (e.g., 'I am going to write an article tomorrow', 'She is not going to work tonight').",
      vocab: [
        { term: "schedule", es: "horario / agenda", example: "My schedule for next week is full of interviews." },
        { term: "appointment", es: "cita (médica o profesional)", example: "I am going to make an appointment with the editor." },
        { term: "upcoming", es: "próximo / venidero", example: "We are preparing stories for the upcoming Sunday bulletin." },
        { term: "prepare", es: "preparar", example: "She is going to prepare five questions for her guest." }
      ],
      reading: {
        title: "Fabi's Busy Journalism Week",
        text: "Next week is going to be very special for Fabi. On Monday morning, she is going to meet her journalism mentor at a quiet cafe near the plaza. Together, they are going to plan three community stories for next month. On Wednesday afternoon, Fabi is going to visit a youth center to take photos and interview two volunteers. She is going to write a short draft on Thursday evening. Finally, on Friday, she is going to check her spelling and send the finished article to the newspaper desk before noon. Afterwards, she is going to celebrate with hot chocolate.",
        glossary: [
          { word: "mentor", es: "mentor / guía" },
          { word: "draft", es: "borrador" },
          { word: "celebrate", es: "celebrar" }
        ]
      },
      speakingPrompts: [
        "Tell Ana three things you are going to do tomorrow morning and evening.",
        "Ask Ana two questions using 'Are you going to...?' about her weekend plans."
      ],
      writingPrompt: "Write 5 sentences about your real plans for next week using 'I am going to...' and 'I am not going to...'.",
      quiz: [
        {
          q: "Choose the correct sentence for a planned interview tomorrow:",
          options: [
            "I going to interview the mayor tomorrow.",
            "I am going to interview the mayor tomorrow.",
            "I am go to interview the mayor tomorrow.",
            "I going interview the mayor tomorrow."
          ],
          answer: 1,
          explanation: "With 'be going to', always include 'am / is / are' + 'going to' + base verb."
        },
        {
          q: "Complete the question: '___ she going to attend Mass on Sunday morning?'",
          options: ["Are", "Do", "Is", "Will"],
          answer: 2,
          explanation: "For 'she / he / it', invert the verb 'to be' using 'Is'."
        },
        {
          q: "What does 'upcoming' mean in 'the upcoming conference'?",
          options: ["cancelled", "happening soon", "very old", "forgotten"],
          answer: 1,
          explanation: "'Upcoming' describes an event that is going to happen soon."
        },
        {
          q: "According to 'Fabi's Busy Journalism Week', what is Fabi going to do on Wednesday afternoon?",
          options: [
            "Meet her mentor at a quiet cafe near the plaza",
            "Celebrate with hot chocolate downtown",
            "Send her finished article to the newspaper desk before noon",
            "Visit a youth center to take photos and interview two volunteers"
          ],
          answer: 3,
          explanation: "En la lectura se menciona que el miércoles por la tarde Fabi va a visitar un centro juvenil para tomar fotos y entrevistar a dos voluntarios."
        },
        {
          q: "Complete the sentence with the best vocabulary word: 'I called the senior editor to make an ___ for Tuesday at 10:00 a.m.'",
          options: ["appointment", "umbrella", "celebrate", "glossary"],
          answer: 0,
          explanation: "'Appointment' significa cita profesional o médica ('make an appointment' = agendar una cita)."
        },
        {
          q: "Your editor asks about Friday's plan. Choose the correct negative response with 'be going to':",
          options: [
            "We not going to publish the draft tonight.",
            "We are no going to publishing the draft tonight.",
            "We are not going to publish the draft tonight.",
            "We don't going to publish the draft tonight."
          ],
          answer: 2,
          explanation: "Para formar el negativo con 'be going to', colocamos 'not' después de 'am / is / are' seguido de 'going to + verbo base'."
        }
      ]
    },
    ana: {
      grammarTitle: "Nuanced Future Expressions: 'Be About To', 'Be Bound To' & 'Be Slated To'",
      grammarTip: "At B2+/C1, move beyond basic 'will/going to': use 'be about to' for imminent events, 'be bound to' for inevitable outcomes based on strong evidence, and 'be slated to / be set to' for officially scheduled releases.",
      vocab: [
        { term: "in the pipeline", es: "en camino / en desarrollo", example: "We have three security patches in the pipeline for Q3." },
        { term: "be bound to", es: "estar destinado a / ser inevitable que", example: "Without automated tests, a last-minute deployment is bound to fail." },
        { term: "be about to", es: "estar a punto de", example: "Hold on—I am about to share my screen with the engineering lead." },
        { term: "roll out", es: "desplegar / lanzar gradualmente", example: "Our team is slated to roll out the new dashboard next Tuesday." }
      ],
      reading: {
        title: "Anticipating Bottlenecks Before Launch Day",
        text: "In software engineering, how you articulate future timelines shapes stakeholder trust across every department. Saying a feature 'will ship soon' sounds vague, whereas stating that a module 'is slated to roll out in phases next Wednesday' communicates clear accountability. High-performing tech leads also distinguish carefully between imminent actions and predictable technical risks. When an architecture migration is about to go live, minor configuration glitches are bound to surface if edge cases were overlooked during staging. Keeping transparent documentation—and letting clients know which enhancements are already in the pipeline for upcoming sprints—prevents unnecessary panic when traffic spikes. Viewed through a lens of everyday professional virtue, careful planning is not mere bureaucracy; it is concrete respect for your colleagues' time, health, and peace of mind. By anticipating bottlenecks early, thoughtful developers protect their teams from chaotic weekend emergencies and preserve sacred space for rest and family.",
        glossary: [
          { word: "slated to", es: "programado oficialmente para" },
          { word: "bottlenecks", es: "cuellos de botella" },
          { word: "edge cases", es: "casos límite / escenarios extremos" }
        ]
      },
      speakingChallenge: "Deliver a 60-second sprint update to a project manager using 'in the pipeline', 'about to', and 'bound to' while explaining next week's engineering priorities.",
      writingPrompt: "Write a concise project status email (90–120 words) outlining what your team is about to release, what is slated for next month, and one risk that is bound to arise if testing is rushed.",
      quiz: [
        {
          q: "Which expression best conveys that an outcome is practically inevitable?",
          options: [
            "The server is about to handle more traffic.",
            "The server is bound to crash if we don't scale the database.",
            "The server is slated to crash on Tuesday.",
            "The server is in the pipeline to crash."
          ],
          answer: 1,
          explanation: "'Be bound to + base verb' expresses logical certainty or inevitability."
        },
        {
          q: "What does 'The accessibility redesign is in the pipeline' mean?",
          options: [
            "It has been permanently cancelled.",
            "It is currently being planned or developed for future release.",
            "It failed quality assurance yesterday.",
            "It was outsourced to another company years ago."
          ],
          answer: 1,
          explanation: "'In the pipeline' refers to projects or features actively in preparation or development."
        },
        {
          q: "Select the most natural C1 phrasing for an officially scheduled software launch:",
          options: [
            "Version 4.2 is slated to roll out to enterprise users next Monday.",
            "Version 4.2 is bound to rolling out next Monday.",
            "Version 4.2 is about rolling out next Monday.",
            "Version 4.2 goes to roll out next Monday."
          ],
          answer: 0,
          explanation: "'Is slated to + base verb' is standard professional English for scheduled launches or events."
        },
        {
          q: "In 'Anticipating Bottlenecks Before Launch Day', why is stating that a module 'is slated to roll out in phases next Wednesday' preferable to saying it 'will ship soon'?",
          options: [
            "Because vague promises allow developers to skip staging tests entirely",
            "Because stakeholders prefer technical jargon they cannot verify",
            "Because precise timeline framing communicates clear accountability and builds stakeholder trust",
            "Because phased rollouts guarantee zero edge cases in production"
          ],
          answer: 2,
          explanation: "The passage contrasts vague 'will ship soon' phrasing with 'is slated to roll out in phases...', showing how specificity fosters accountability and trust."
        },
        {
          q: "Complete the stand-up update: 'Hold off on merging that pull request for five minutes—DevOps ___ trigger the production database migration.'",
          options: [
            "is in the pipeline",
            "rolls out to",
            "is bound for",
            "is about to"
          ],
          answer: 3,
          explanation: "'Be about to + base verb' expresses an imminent action happening in the next few moments."
        },
        {
          q: "Which status-email sentence combines nuanced B2+/C1 future expressions with the right register and logic?",
          options: [
            "Our OAuth patch is slated to roll out tomorrow morning, though minor caching edge cases are bound to surface if staging tests are skipped.",
            "Our OAuth patch is bound to roll out tomorrow morning, whereas edge cases are slated to surface by accident.",
            "Our OAuth patch is in the pipeline to crashing tomorrow unless we are about rolling it out.",
            "Our OAuth patch is about to roll out next quarter, so bottlenecks are slated to panic."
          ],
          answer: 0,
          explanation: "'Slated to' fits an officially scheduled release, whereas 'bound to' logically predicts an inevitable risk if testing is skipped."
        }
      ]
    }
  },
  {
    day: 32,
    phase: 3,
    isMilestone: false,
    title: "Dreams, Vocation & Bucket List",
    subtitleEs: "Sueños, vocación y metas de vida",
    quote: {
      en: "Be who God meant you to be and you will set the world on fire.",
      author: "St. Catherine of Siena",
      es: "Sé quien Dios quiso que fueras y prenderás fuego al mundo."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, what is one big dream on your bucket list?" },
      { speaker: "Ana", text: "I've yet to visit Rome, and I aspire to use my tech skills for an educational nonprofit one day. What about you?" },
      { speaker: "Fabi", text: "I would like to write a book of real stories about hope in Latin America." },
      { speaker: "Ana", text: "That sounds like a true calling, Fabi. Journalism needs voices that uplift human dignity." },
      { speaker: "Fabi", text: "Thank you! I also hope to travel to Rome with our family one year." },
      { speaker: "Ana", text: "Let's make a deal—when we reach C1 and B1 in English, we'll start planning that pilgrimage!" }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://elllo.org/english/levels/level3-beginners-high.htm",
      fabiVideoLabel: "ELLLO High-Beginner Audio: Dreams & Future Hopes",
      anaVideoUrl: "https://www.vaticannews.va/en/podcast.html",
      anaVideoLabel: "Vatican News Podcast: Stories of Vocation, Service & Purpose",
      youglishPhrase: "aspire to"
    },
    fabi: {
      grammarTitle: "Expressing Dreams: 'Would Like To' & 'Hope To'",
      grammarTip: "Use 'I would like to (I'd like to) + verb' and 'I hope to + verb' to talk politely and warmly about dreams and life goals (e.g., 'I'd like to become a radio reporter', 'I hope to visit Italy').",
      vocab: [
        { term: "dream", es: "sueño / meta", example: "My dream is to tell honest stories that help families." },
        { term: "bucket list", es: "lista de sueños por cumplir", example: "Seeing the Vatican is at the top of my bucket list." },
        { term: "vocation", es: "vocación", example: "Good journalism is more than a job; it is a vocation." },
        { term: "abroad", es: "en el extranjero", example: "I would like to study a summer course abroad one day." }
      ],
      reading: {
        title: "Voices That Bring Hope",
        text: "Ever since Fabi was a teenager, she loved listening to people and writing their stories in a small notebook. Today, she sees journalism as a vocation to serve truth and kindness. On her personal bucket list, Fabi has three big goals. First, she would like to host a weekly radio program in Spanish and English about community heroes. Second, she hopes to interview missionaries and teachers who work in rural towns. Third, she would like to travel abroad to Rome and Assisi with her sister Ana. Step by step, learning English every day brings her closer to those dreams.",
        glossary: [
          { word: "community heroes", es: "héroes comunitarios" },
          { word: "rural towns", es: "pueblos rurales" },
          { word: "step by step", es: "paso a paso" }
        ]
      },
      speakingPrompts: [
        "Share three things on your bucket list using 'I would like to...' and 'I hope to...'.",
        "Explain why journalism (or communication) is an important vocation for society."
      ],
      writingPrompt: "Write 5–6 sentences about your professional and personal dreams for the next five years using 'I'd like to' and 'I hope to'.",
      quiz: [
        {
          q: "Which sentence correctly uses 'would like to'?",
          options: [
            "I would like visiting Assisi one day.",
            "I would like to visit Assisi one day.",
            "I like would to visit Assisi one day.",
            "I would to like visit Assisi one day."
          ],
          answer: 1,
          explanation: "'Would like' is followed by 'to + base verb' when talking about an action."
        },
        {
          q: "What is the contraction of 'She would like to write a book'?",
          options: [
            "She's like to write a book.",
            "She'll like to write a book.",
            "She'd like to write a book.",
            "She've like to write a book."
          ],
          answer: 2,
          explanation: "'She'd' is the contraction of 'She would' before 'like to'."
        },
        {
          q: "If someone studies 'abroad', where do they study?",
          options: [
            "In their bedroom",
            "In another country",
            "At the local library",
            "Only on weekends"
          ],
          answer: 1,
          explanation: "'Abroad' means in or to a foreign country."
        },
        {
          q: "According to 'Voices That Bring Hope', which of these goals is on Fabi's personal bucket list?",
          options: [
            "Hosting a weekly radio program in Spanish and English about community heroes",
            "Opening an Italian restaurant in downtown Rome",
            "Becoming a software architect for a bank",
            "Moving permanently away from her family"
          ],
          answer: 0,
          explanation: "La lectura explica que su primera gran meta en su 'bucket list' es conducir un programa semanal de radio bilingüe sobre héroes comunitarios."
        },
        {
          q: "Choose the correct vocabulary word: 'For Fabi, honest journalism is more than a job; it is a ___ to serve truth and kindness.'",
          options: ["notebook", "weekend", "pilgrimage", "vocation"],
          answer: 3,
          explanation: "'Vocation' (vocación) expresa un llamado profundo de servicio a través del trabajo."
        },
        {
          q: "In a job interview, how can you politely express a future professional goal using 'hope to'?",
          options: [
            "I hope writing stories about rural teachers next year.",
            "I am hope to write stories about rural teachers next year.",
            "I hope to write stories about rural teachers next year.",
            "I would hope write stories about rural teachers next year."
          ],
          answer: 2,
          explanation: "'Hope to' va seguido directamente del verbo en forma base ('I hope to write...'), sin '-ing' y sin 'am'."
        }
      ]
    },
    ana: {
      grammarTitle: "Unfulfilled Goals & Vocation: 'Have Yet To', 'Aspire To' & Present Perfect",
      grammarTip: "To sound reflective and articulate at B2+/C1, combine Present Perfect ('I've always envisioned...', 'I've never lost sight of...') with 'have yet to + base verb' (formal for 'haven't done yet, but still intend to') and 'aspire to + verb/noun'.",
      vocab: [
        { term: "have yet to", es: "aún no haber hecho (pero esperar lograrlo)", example: "I have yet to contribute to a major open-source accessibility project." },
        { term: "aspire to", es: "aspirar a", example: "She aspires to lead an ethical AI research team that prioritizes human dignity." },
        { term: "calling", es: "vocación / llamado interior", example: "Finding the overlap between your technical talent and the world's needs reveals your calling." },
        { term: "fulfilling", es: "gratificante / enriquecedor", example: "Mentoring junior developers has been the most fulfilling part of my career." }
      ],
      reading: {
        title: "Code as Craft and Calling",
        text: "In the fast-paced tech industry, ambition is frequently measured by job titles, equity packages, or how rapidly an engineer climbs the corporate ladder. Yet many seasoned technologists eventually pause to ask a far deeper question: what makes technical work genuinely fulfilling over a lifetime? In Catholic social thought, human work is understood not merely as economic output, but as faithful participation in stewardship, creativity, and service to the common good. An engineer might have shipped dozens of commercial applications and yet still feel they have yet to build something of enduring human value. When developers aspire to design accessible tools for underserved schools, protect user privacy with rigor, or mentor newcomers with genuine patience, coding transforms from a lucrative career into a true calling. Keeping a 'vocational bucket list'—goals centered on character, generosity, and human impact rather than prestige alone—anchors our daily engineering habits in lasting purpose.",
        glossary: [
          { word: "seasoned", es: "experimentado / veterano" },
          { word: "common good", es: "bien común" },
          { word: "enduring", es: "duradero / perdurable" }
        ]
      },
      speakingChallenge: "Speak for 60–90 seconds on how computer science can be lived as a 'calling', incorporating 'have yet to', 'aspire to', and 'fulfilling'.",
      writingPrompt: "Write a short reflective paragraph (100–130 words) contrasting career ambition with true vocation in technology, mentioning one goal you have already achieved and two you have yet to accomplish.",
      quiz: [
        {
          q: "What nuance does 'I have yet to lead an international engineering team' express?",
          options: [
            "I refuse to ever lead an international team.",
            "I led an international team several years ago.",
            "I haven't led one up to now, though the possibility remains open.",
            "I am currently resigning from my international team."
          ],
          answer: 2,
          explanation: "'Have yet to + verb' means something has not happened so far, often implying future intention or expectation."
        },
        {
          q: "Choose the grammatically accurate sentence:",
          options: [
            "Many engineers aspire to building software that serves vulnerable communities.",
            "Many engineers aspire to build software that serves vulnerable communities.",
            "Many engineers aspire build software that serves vulnerable communities.",
            "Many engineers are aspiring for build software for communities."
          ],
          answer: 1,
          explanation: "'Aspire to' is followed either by a base verb ('aspire to build') or a noun phrase ('aspire to leadership')."
        },
        {
          q: "Which adjective best describes work that brings deep inner satisfaction and meaning?",
          options: ["tedious", "fulfilling", "superficial", "redundant"],
          answer: 1,
          explanation: "'Fulfilling' describes an experience or vocation that makes one feel satisfied and purposeful."
        },
        {
          q: "In 'Code as Craft and Calling', what elevates software engineering from a lucrative career into a genuine calling?",
          options: [
            "Designing accessible, privacy-respecting tools and mentoring newcomers in service to the common good",
            "Maximizing equity packages and climbing the corporate ladder faster than peers",
            "Avoiding commercial applications altogether",
            "Measuring personal worth strictly by job titles"
          ],
          answer: 0,
          explanation: "The reading highlights stewardship, user privacy, accessible tools for underserved communities, and patient mentorship as hallmarks of coding lived as a calling."
        },
        {
          q: "Complete the reflection with the most fitting term: 'Discovering where your technical talent meets the world's real needs helps clarify your ___.'",
          options: ["equity package", "corporate ladder", "output", "calling"],
          answer: 3,
          explanation: "'Calling' refers to an inner vocation where personal gifts align with meaningful service to others."
        },
        {
          q: "Select the sentence that seamlessly pairs Present Perfect with 'have yet to' and 'aspire to' in C1 register:",
          options: [
            "I've shipped several enterprise APIs, yet I have yet to lead an open-source accessibility initiative—a goal I genuinely aspire to pursue.",
            "I shipped several APIs since five years, and I have yet leading an initiative I aspire pursuing.",
            "I've always aspired for lead an accessibility team, so I haven't yet to do it.",
            "I have yet shipped an enterprise API, whereas I aspire to built one yesterday."
          ],
          answer: 0,
          explanation: "Option A combines Present Perfect ('I've shipped'), 'have yet to + base verb' ('have yet to lead'), and 'aspire to + base verb' ('aspire to pursue') accurately."
        }
      ]
    }
  },
  {
    day: 33,
    phase: 3,
    isMilestone: false,
    title: "Comparing Tools, Cities & Lifestyles",
    subtitleEs: "Comparando herramientas, ciudades y estilos de vida",
    quote: {
      en: "Nature is full of genius, full of the divinity; so that not a snowflake escapes its fashioning hand.",
      author: "Pope Francis (quoting Laudato Si' reflection on creation's harmony)",
      es: "Cada criatura y cada lugar tiene su belleza propia en la armonía de la creación."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, do you think working from home is better than working in a big office downtown?" },
      { speaker: "Ana", text: "For deep coding, home is far quieter than an open office—and my commute is nowhere near as exhausting!" },
      { speaker: "Fabi", text: "True! For me, a small neighborhood is friendlier than a crowded city center, though downtown is more exciting for news." },
      { speaker: "Ana", text: "What about your recording tools? Is your new microphone clearer than your phone?" },
      { speaker: "Fabi", text: "Yes, it is much clearer and easier to use than my old recorder." },
      { speaker: "Ana", text: "And at a reasonable price too—that makes it a smarter choice by a wide margin." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Comparing Places & Daily Life",
      anaVideoUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      anaVideoLabel: "BBC 6 Minute English: Remote Work vs. City Office Life",
      youglishPhrase: "nowhere near as"
    },
    fabi: {
      grammarTitle: "Comparatives: '-er than' and 'more ... than'",
      grammarTip: "Short adjectives take '-er + than' (quiet -> quieter than, easy -> easier than, good -> better than). Longer adjectives (2+ syllables) take 'more + adjective + than' (more comfortable than, more reliable than).",
      vocab: [
        { term: "quieter", es: "más tranquilo / silencioso", example: "The parish library is quieter than the coffee shop." },
        { term: "more reliable", es: "más confiable", example: "Print newspapers are often more reliable than random social media posts." },
        { term: "crowded", es: "lleno de gente / concurrido", example: "The subway is more crowded at 8:00 a.m. than at noon." },
        { term: "convenient", es: "práctico / conveniente", example: "A light notebook is more convenient than a heavy laptop for street interviews." }
      ],
      reading: {
        title: "Two Ways to Work and Live",
        text: "Last year, Fabi lived near a busy avenue in the capital, and this year she lives in a calmer neighborhood with trees and a small church plaza. Life in her new neighborhood is quieter and healthier than life near the highway. Of course, downtown is closer to television studios and faster for breaking news, so commuting takes twenty minutes longer now. However, her mornings are more peaceful than before, and local markets are cheaper than big supermarkets. For Fabi's writing, a calm desk by the window is much better than a noisy street corner.",
        glossary: [
          { word: "breaking news", es: "noticias de última hora" },
          { word: "highway", es: "autopista" },
          { word: "peaceful", es: "pacífico / tranquilo" }
        ]
      },
      speakingPrompts: [
        "Compare two cities or neighborhoods you know using 'quieter than', 'more crowded than', and 'better than'.",
        "Compare taking notes in a paper notebook vs. on a phone using two comparative sentences."
      ],
      writingPrompt: "Write 5 comparative sentences comparing morning study vs. night study, or city life vs. small-town life.",
      quiz: [
        {
          q: "Choose the correct comparative sentence:",
          options: [
            "This microphone is more cheap than that one.",
            "This microphone is cheaper than that one.",
            "This microphone is cheapper that that one.",
            "This microphone is more cheaper than that one."
          ],
          answer: 1,
          explanation: "One-syllable adjectives like 'cheap' add '-er + than' (never combine 'more' + '-er')."
        },
        {
          q: "Complete the sentence: 'Verified sources are ___ than anonymous rumors.'",
          options: [
            "reliabler",
            "more reliable",
            "most reliable",
            "reliable than"
          ],
          answer: 1,
          explanation: "'Reliable' has four syllables, so its comparative form is 'more reliable (than)'."
        },
        {
          q: "What is the irregular comparative form of 'good'?",
          options: ["gooder", "more good", "better", "best"],
          answer: 2,
          explanation: "'Good' becomes 'better (than)' in the comparative and 'the best' in the superlative."
        },
        {
          q: "According to 'Two Ways to Work and Live', what takes longer for Fabi in her calmer new neighborhood?",
          options: [
            "Buying fruit at the local market",
            "Finding a quiet desk by the window",
            "Walking to the small church plaza",
            "Commuting downtown to television studios"
          ],
          answer: 3,
          explanation: "El texto señala que el centro está más cerca de los estudios de televisión, por lo que viajar ('commuting') desde su nuevo barrio toma veinte minutos más."
        },
        {
          q: "Complete the sentence: 'A small paper notebook is more ___ than a heavy laptop during a street interview.'",
          options: ["convenient", "crowded", "highway", "noisy"],
          answer: 0,
          explanation: "'Convenient' significa práctico o conveniente; como tiene tres sílabas, forma el comparativo como 'more convenient than'."
        },
        {
          q: "You are comparing two places to record audio at work. Choose the correct sentence:",
          options: [
            "The parish library is more quieter than the subway station.",
            "The parish library is quietter that the subway station.",
            "The parish library is quieter than the subway station.",
            "The parish library is more quiet as the subway station."
          ],
          answer: 2,
          explanation: "El comparativo correcto es 'quieter than' (nunca se mezcla 'more' con '-er', y siempre se usa 'than' para comparar desigualdad)."
        }
      ]
    },
    ana: {
      grammarTitle: "Precision Modifiers in Comparisons: 'Far More', 'Nowhere Near As', 'Marginally'",
      grammarTip: "Elevate technical and lifestyle evaluations with degree modifiers: 'far / significantly / substantially + comparative' for big differences, 'marginally / slightly' for small ones, and 'nowhere near as + adj + as' or 'by a wide margin' for emphatic contrast.",
      vocab: [
        { term: "nowhere near as", es: "ni de cerca tan... como", example: "Our legacy monolith is nowhere near as maintainable as the new modular service." },
        { term: "by a wide margin", es: "por un amplio margen / con creces", example: "PostgreSQL outperformed the alternative database by a wide margin in our benchmarks." },
        { term: "marginally", es: "ligeramente / marginalmente", example: "The paid tier is only marginally faster, so the open-source tool makes more sense." },
        { term: "trade-off", es: "compromiso / equilibrio de pros y contras", example: "Choosing between microservices and a monolith always involves an architectural trade-off." }
      ],
      reading: {
        title: "Evaluating Tech Stacks and Human Pace",
        text: "Senior engineers rarely declare one framework 'better' than another without examining real-world context, team skills, and operational trade-offs. A cutting-edge JavaScript library might appear far sleeker than a battle-tested backend framework, yet its ecosystem could be nowhere near as stable when handling critical financial transactions. When writing architectural decision records, precise comparative language matters immensely: noting that Option A reduces server latency by a wide margin while increasing memory usage only marginally helps leadership make confident, informed choices. Interestingly, the exact same analytical clarity applies to how we intentionally design our personal lifestyles. Major tech hubs offer substantially denser networking opportunities than smaller regional towns, but they frequently come at the steep cost of sky-high rent, long commutes, and fragmented community life. Choosing a slower, family-friendly rhythm is never settling for less—it is recognizing which human and spiritual goods carry far greater long-term weight.",
        glossary: [
          { word: "battle-tested", es: "probado en condiciones reales" },
          { word: "latency", es: "latencia / tiempo de respuesta" },
          { word: "settling for less", es: "conformarse con menos" }
        ]
      },
      speakingChallenge: "Compare two programming languages, cloud tools, or work models (remote vs. hybrid) for 60 seconds using 'nowhere near as', 'marginally', 'trade-off', and 'by a wide margin'.",
      writingPrompt: "Write a brief technical recommendation (100–130 words) comparing two tools or workflows for your team, clearly weighing at least one trade-off using advanced comparative modifiers.",
      quiz: [
        {
          q: "Which sentence uses 'nowhere near as' accurately?",
          options: [
            "This script is nowhere near as faster than the compiled binary.",
            "This script is nowhere near as efficient as the compiled binary.",
            "This script is nowhere near efficient than the compiled binary.",
            "This script is nowhere near as more efficient as the binary."
          ],
          answer: 1,
          explanation: "'Nowhere near as' takes the base adjective + 'as' ('nowhere near as efficient as')."
        },
        {
          q: "If Solution B reduces build time 'marginally', how big is the improvement?",
          options: [
            "Revolutionary and dramatic",
            "Very small or slight",
            "Completely unpredictable",
            "Negative—it actually makes builds slower"
          ],
          answer: 1,
          explanation: "'Marginally' indicates a very slight or minimal difference."
        },
        {
          q: "What is an architectural 'trade-off'?",
          options: [
            "A software license refund",
            "A balance achieved between two desirable but competing qualities",
            "An automated deployment script",
            "A total system outage"
          ],
          answer: 1,
          explanation: "A 'trade-off' means accepting a disadvantage in one dimension (e.g., complexity) to gain an advantage in another (e.g., scalability)."
        },
        {
          q: "In 'Evaluating Tech Stacks and Human Pace', why might a senior engineer hesitate to adopt a sleek, cutting-edge JavaScript library for financial transactions?",
          options: [
            "Because its ecosystem may be nowhere near as stable as a battle-tested backend framework",
            "Because senior engineers refuse to learn modern syntax",
            "Because older frameworks always use zero server memory",
            "Because financial transactions do not care about server latency"
          ],
          answer: 0,
          explanation: "The reading contrasts superficial sleekness with operational stability, noting a new library's ecosystem can be 'nowhere near as stable' for mission-critical workloads."
        },
        {
          q: "Complete the benchmark report: 'In concurrent read queries, the indexed PostgreSQL cluster outperformed our legacy setup ___.'",
          options: [
            "nowhere near as",
            "trade-off",
            "settling for less",
            "by a wide margin"
          ],
          answer: 3,
          explanation: "'By a wide margin' is an idiomatic adverbial phrase meaning by a large, decisive difference."
        },
        {
          q: "Select the sentence that uses C1 comparative degree modifiers with grammatical precision:",
          options: [
            "Option A is substantially more resilient under peak load, while consuming only marginally more RAM than Option B.",
            "Option A is marginally resilient than Option B, and far more faster under peak load.",
            "Option A is nowhere near as costlier than Option B by a wide margin.",
            "Option A is substantially better as Option B, though slightly more cheap."
          ],
          answer: 0,
          explanation: "'Substantially more resilient' (large difference) and 'only marginally more RAM' (tiny trade-off) exemplify precise C1 technical evaluation."
        }
      ]
    }
  },
  {
    day: 34,
    phase: 3,
    isMilestone: false,
    title: "The Best & Most Meaningful Choices",
    subtitleEs: "Las mejores y más significativas decisiones",
    quote: {
      en: "The world offers you comfort. But you were not made for comfort. You were made for greatness.",
      author: "Pope Benedict XVI",
      es: "El mundo les ofrece comodidad. Pero ustedes no fueron hechos para la comodidad. Fueron hechos para la grandeza."
    },
    dialogue: [
      { speaker: "Ana", text: "Fabi, looking back at your journalism studies, what was the most valuable class you took?" },
      { speaker: "Fabi", text: "Ethics in Media was definitely the most important class, and Professor Morales was the kindest teacher." },
      { speaker: "Ana", text: "Hands down, ethics courses leave the deepest mark. In computer science, algorithms were tough, but teamwork projects stood out the most." },
      { speaker: "Fabi", text: "What is the best piece of advice you ever received at work?" },
      { speaker: "Ana", text: "'Write code for the next human who has to read it.' Honestly, clear communication is second to none in engineering." },
      { speaker: "Fabi", text: "That is true in journalism too! The clearest story is always the strongest story." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learningenglish.voanews.com/",
      fabiVideoLabel: "VOA Learning English: Inspiring Education & Life Stories",
      anaVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/b2-listening",
      anaVideoLabel: "British Council B2 Listening: Meaningful Career Decisions",
      youglishPhrase: "second to none"
    },
    fabi: {
      grammarTitle: "Superlatives: 'the -est' and 'the most ...'",
      grammarTip: "Use superlatives to highlight #1 in a group of three or more: 'the + -est' for short adjectives (the kindest, the clearest, the best) and 'the most + adjective' for longer ones (the most meaningful, the most inspiring).",
      vocab: [
        { term: "the most meaningful", es: "el/la más significativo(a)", example: "Interviewing disaster survivors was the most meaningful assignment of my year." },
        { term: "the clearest", es: "el/la más claro(a)", example: "Short sentences often create the clearest news reports." },
        { term: "inspiring", es: "inspirador(a)", example: "St. Maximilian Kolbe is one of the most inspiring saints for communicators." },
        { term: "choice", es: "elección / decisión", example: "Telling the whole truth is always the best choice for a journalist." }
      ],
      reading: {
        title: "The Best Story of the Semester",
        text: "During her final semester at university, Fabi had to write her biggest journalism report. Some classmates chose celebrity gossip or sports rumors because those topics were the easiest to find online. Fabi made a different choice. She visited a free neighborhood kitchen run by parish volunteers and wrote about the oldest cook there, Doña Elena, who served hot soup every morning for thirty years. Fabi's professor said it was the most moving and the best written article in the class. Fabi learned that the quietest people often have the most inspiring stories to share.",
        glossary: [
          { word: "gossip", es: "chismes" },
          { word: "moving", es: "conmovedor(a)" },
          { word: "soup kitchen", es: "comedor solidario" }
        ]
      },
      speakingPrompts: [
        "Tell Ana about the best teacher or mentor you ever had and why they were special.",
        "Describe the most inspiring book, movie, or article you read this year."
      ],
      writingPrompt: "Write 5 sentences using superlatives ('the best', 'the most important', 'the happiest', 'the hardest') about memories from your school or family life.",
      quiz: [
        {
          q: "Choose the correct superlative sentence:",
          options: [
            "Honesty is the most important quality in a reporter.",
            "Honesty is most important quality in a reporter.",
            "Honesty is the more important quality in a reporter.",
            "Honesty is the importantest quality in a reporter."
          ],
          answer: 0,
          explanation: "Superlatives require 'the' + 'most' before long adjectives like 'important'."
        },
        {
          q: "What is the superlative form of 'bad'?",
          options: ["the baddest", "the most bad", "the worse", "the worst"],
          answer: 3,
          explanation: "'Bad' is irregular: bad -> worse (comparative) -> the worst (superlative)."
        },
        {
          q: "Complete: 'Doña Elena is ___ volunteer at the parish kitchen.'",
          options: ["the kindest", "kinder", "most kindest", "the more kind"],
          answer: 0,
          explanation: "'Kind' is a one-syllable adjective, so its superlative is 'the kindest'."
        },
        {
          q: "In 'The Best Story of the Semester', why did some of Fabi's classmates choose celebrity gossip or sports rumors?",
          options: [
            "Because the professor ordered everyone to write about sports",
            "Because those stories were the most inspiring in the neighborhood",
            "Because those topics were the easiest to find online",
            "Because celebrity interviews required visiting a soup kitchen"
          ],
          answer: 2,
          explanation: "La lectura dice que algunos compañeros eligieron chismes de celebridades o rumores deportivos porque eran los temas más fáciles ('the easiest') de encontrar en internet."
        },
        {
          q: "Choose the best vocabulary expression: 'Short, honest sentences create ___ news reports for radio listeners.'",
          options: ["gossip", "the clearest", "rumors", "crowded"],
          answer: 1,
          explanation: "'The clearest' significa 'los más claros', el superlativo del adjetivo corto 'clear'."
        },
        {
          q: "How do you express a superlative opinion correctly during an editorial meeting?",
          options: [
            "This community profile is most inspiring story of the month.",
            "This community profile is the more inspiring story of the month.",
            "This community profile is the inspiringest story of the month.",
            "This community profile is the most inspiring story of the month."
          ],
          answer: 3,
          explanation: "Con adjetivos largos como 'inspiring', el superlativo siempre lleva 'the most + adjetivo' ('the most inspiring')."
        }
      ]
    },
    ana: {
      grammarTitle: "Idiomatic Superlative Emphasis: 'Hands Down', 'Second to None', 'Stand Out'",
      grammarTip: "Native B2+/C1 speakers reinforce superlatives without sounding repetitive by pairing them with 'hands down' (undeniably), 'by far', 'second to none' (unmatched), or 'one of the most + adj + plural noun + I've ever encountered'.",
      vocab: [
        { term: "hands down", es: "sin lugar a dudas / indiscutiblemente", example: "Automated regression testing was, hands down, the smartest process change we made." },
        { term: "second to none", es: "incomparable / insuperable", example: "Her attention to data privacy and security standards is second to none." },
        { term: "stand out", es: "destacar / sobresalir", example: "Candidates who explain their reasoning humbly always stand out in technical interviews." },
        { term: "benchmark", es: "punto de referencia / estándar de excelencia", example: "That open-source documentation remains the gold benchmark for developer clarity." }
      ],
      reading: {
        title: "Choosing Excellence Over Comfort",
        text: "Throughout our professional careers, the choices that stand out most clearly in hindsight are seldom the easiest or most comfortable ones. In software development, taking quiet shortcuts—skipping thorough code reviews, hardcoding credentials, or ignoring web accessibility guidelines—often feels like the quickest path to closing a sprint ticket on Friday afternoon. Yet developers whose technical craftsmanship is second to none consistently choose long-term integrity over short-term convenience. Pope Benedict XVI famously reminded young people that human beings were not made for mere comfort, but for greatness—a moral greatness rooted in love, truth, and generous service to neighbor. Applied to daily engineering life, that timeless principle transforms our benchmark for career success. Hands down, the most respected engineers on any software team are never lone geniuses who hoard tribal knowledge, but humble, generous problem-solvers who document thoroughly, admit mistakes promptly, and elevate everyone working around them.",
        glossary: [
          { word: "in hindsight", es: "en retrospectiva" },
          { word: "craftsmanship", es: "maestría artesanal / excelencia en el oficio" },
          { word: "hoard", es: "acaparar / guardarse para sí" }
        ]
      },
      speakingChallenge: "Talk for 60 seconds about a mentor, tool, or professional decision whose impact has been 'second to none', using 'hands down' and 'stand out'.",
      writingPrompt: "Write a 100-word recommendation or LinkedIn-style endorsement for a colleague or mentor, highlighting why their work ethic stands out and is second to none.",
      quiz: [
        {
          q: "If a colleague's debugging skill is 'second to none', what does that mean?",
          options: [
            "She is the second-best debugger on the team.",
            "Nobody is better than her; her skill is the absolute best.",
            "She prefers not to debug second-party code.",
            "Only two people on the team know how to debug."
          ],
          answer: 1,
          explanation: "'Second to none' means surpassed by nobody—equal to 'the very best'."
        },
        {
          q: "Spot the grammatically correct sentence:",
          options: [
            "That was hands down one of the most insightful tech talks I've ever attended.",
            "That was hands down one of the most insightful tech talk I've ever attended.",
            "That was hands down the most insightful than any tech talk.",
            "That was second to none insightful tech talk."
          ],
          answer: 0,
          explanation: "'One of the most + adjective' must always be followed by a plural noun ('tech talks')."
        },
        {
          q: "Which phrase best replaces 'undeniably / without any competition' in spoken professional English?",
          options: ["marginally", "hands down", "on the fence", "in hindsight"],
          answer: 1,
          explanation: "'Hands down' means easily, decisively, and without doubt."
        },
        {
          q: "According to 'Choosing Excellence Over Comfort', which engineers earn the deepest respect on software teams in hindsight?",
          options: [
            "Lone geniuses who hoard tribal knowledge so nobody can replace them",
            "Developers who skip code reviews and accessibility rules to close Friday tickets faster",
            "Humble, generous problem-solvers who document thoroughly, admit mistakes promptly, and elevate teammates",
            "Engineers who avoid teamwork projects altogether"
          ],
          answer: 2,
          explanation: "The essay contrasts short-term shortcut-takers and lone geniuses with humble, generous engineers whose integrity elevates everyone around them."
        },
        {
          q: "Complete the endorsement: 'Their open-source security guide remains the industry ___ for clarity and thoroughness.'",
          options: ["shortcut", "hindsight", "comfort", "benchmark"],
          answer: 3,
          explanation: "A 'benchmark' is a standard or point of reference against which excellence is measured."
        },
        {
          q: "Choose the C1 peer-review sentence that reinforces a superlative idiomatically without grammatical error:",
          options: [
            "Elena's mentorship stands out as by far the most impactful contribution to our engineering culture this year.",
            "Elena's mentorship stands out as hands down more impactful contribution of all.",
            "Elena's debugging rigor is second to none best than every other developer.",
            "That was by far one of the most clearest post-mortems I've ever read."
          ],
          answer: 0,
          explanation: "'Stands out as by far the most impactful contribution' pairs the phrasal verb 'stand out' with the superlative intensifier 'by far' cleanly."
        }
      ]
    }
  },
  {
    day: 35,
    phase: 3,
    isMilestone: false,
    title: "Work Life: Coding Sprints & News Deadlines",
    subtitleEs: "Vida laboral: sprints de programación y cierres de edición",
    quote: {
      en: "Human work has an ethical value of its own, which clearly and directly remains linked to the fact that the one who carries it out is a person.",
      author: "Pope St. John Paul II (Laborem Exercens)",
      es: "El trabajo humano tiene un valor ético propio, vinculado directa y claramente al hecho de que quien lo lleva a cabo es una persona."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, you look tired this evening! Did you have a difficult day at work?" },
      { speaker: "Ana", text: "A bit! We're at the end of a two-week coding sprint with a really tight deadline, and a new cloud tool had a steep learning curve." },
      { speaker: "Fabi", text: "I understand! In a newsroom, every afternoon before the deadline feels very intense too." },
      { speaker: "Ana", text: "How do journalists stay calm and avoid mistakes when the clock is ticking?" },
      { speaker: "Fabi", text: "We use a simple checklist to fact-check names, dates, and quotes before we publish." },
      { speaker: "Ana", text: "Smart! We use automated checklists to streamline code reviews—and taking a real break helps prevent burnout." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Daily Tasks at Work",
      anaVideoUrl: "https://www.freecodecamp.org/learn/b1-english-for-developers/",
      anaVideoLabel: "freeCodeCamp English for Developers: Agile Sprints & Stand-ups",
      youglishPhrase: "steep learning curve"
    },
    fabi: {
      grammarTitle: "Describing Work Tasks & Pressure (Present Simple + Adverbs / Time Clauses)",
      grammarTip: "Combine Present Simple with time clauses ('Before we publish...', 'When a deadline arrives...') to explain how you handle regular responsibilities professionally.",
      vocab: [
        { term: "deadline", es: "fecha u hora límite", example: "Our deadline for the Sunday edition is Thursday at 5:00 p.m." },
        { term: "fact-check", es: "verificar datos", example: "Good reporters always fact-check numbers and names twice." },
        { term: "headline", es: "titular", example: "She writes a clear, honest headline for every news story." },
        { term: "teamwork", es: "trabajo en equipo", example: "Strong teamwork between writers and editors prevents mistakes." }
      ],
      reading: {
        title: "Inside an Afternoon Newsroom",
        text: "Every weekday at 4:00 p.m., a newsroom becomes full of energy because the evening deadline is at 6:00 p.m. Reporters return from interviews, type their notes quickly, and choose accurate photos. Even when time is short, Fabi remembers her ethics professor's golden rule: speed is good, but truth is better. Before she sends her article to the senior editor, she stops for five minutes to fact-check every name, date, and quotation. Next, she writes a clear headline that informs readers without exaggeration. Thanks to calm focus and good teamwork, the paper goes out on time and earns readers' trust.",
        glossary: [
          { word: "golden rule", es: "regla de oro" },
          { word: "quotation", es: "cita textual" },
          { word: "exaggeration", es: "exageración" }
        ]
      },
      speakingPrompts: [
        "Explain three steps a journalist takes before a news deadline.",
        "Ask Ana what a 'coding sprint' is and how she relaxes after a busy workweek."
      ],
      writingPrompt: "Write 5–6 sentences describing a busy day of study or work using 'Before I finish...', 'When I have a deadline...', and 'fact-check' or 'teamwork'.",
      quiz: [
        {
          q: "What does 'fact-check' mean in journalism?",
          options: [
            "To invent an exciting rumor",
            "To verify that all information, names, and numbers are true",
            "To print newspapers on recycled paper",
            "To pay a photographer"
          ],
          answer: 1,
          explanation: "'To fact-check' means checking facts carefully to confirm accuracy before publishing."
        },
        {
          q: "Choose the correct sentence with a time clause:",
          options: [
            "Before we publish an article, we check every quote.",
            "Before we publishing an article, we checks every quote.",
            "Before publish an article, we are check every quote.",
            "We check every quote before publish."
          ],
          answer: 0,
          explanation: "'Before' as a conjunction is followed by a subject + verb ('Before we publish...')."
        },
        {
          q: "What is the title at the top of a newspaper article called?",
          options: ["deadline", "headline", "schedule", "glossary"],
          answer: 1,
          explanation: "A 'headline' is the title printed at the top of a news story."
        },
        {
          q: "In 'Inside an Afternoon Newsroom', what golden rule does Fabi remember when the 6:00 p.m. deadline is near?",
          options: [
            "Longer headlines always sell more newspapers",
            "Photos are more important than accurate names",
            "Speed is good, but truth is better",
            "Never ask an editor to check your draft"
          ],
          answer: 2,
          explanation: "Incluso con poco tiempo, Fabi recuerda la regla de oro de su profesor de ética: la rapidez es buena, pero la verdad es mejor ('speed is good, but truth is better')."
        },
        {
          q: "Complete the workplace sentence: 'Strong ___ between reporters and editors helps the paper go out on time without mistakes.'",
          options: ["exaggeration", "rumor", "burnout", "teamwork"],
          answer: 3,
          explanation: "'Teamwork' significa trabajo en equipo, clave para cumplir los cierres de edición con calidad."
        },
        {
          q: "Which sentence correctly uses Present Simple with a time clause to describe how you handle work pressure?",
          options: [
            "When a deadline arrives, I take a breath and check every date twice.",
            "When a deadline arriving, I am check every date twice.",
            "When arrives a deadline, I checking every date twice.",
            "I check every date twice when a deadline will arrives."
          ],
          answer: 0,
          explanation: "En cláusulas de tiempo para hábitos profesionales ('When a deadline arrives...'), ambas partes usan Present Simple con sujeto + verbo conjugado."
        }
      ]
    },
    ana: {
      grammarTitle: "Workplace Collocations & Cause-Effect Connectors ('Due to', 'Thereby + -ing')",
      grammarTip: "In B2+/C1 stand-ups and retrospectives, express cause and operational outcomes concisely using 'due to a tight deadline' and participle result clauses like 'We automated deployment checks, thereby streamlining our sprint reviews'.",
      vocab: [
        { term: "tight deadline", es: "plazo muy ajustado", example: "Despite the tight deadline, we refused to skip security testing." },
        { term: "steep learning curve", es: "curva de aprendizaje pronunciada / exigente", example: "Kubernetes has a steep learning curve at first, but it pays off at scale." },
        { term: "streamline", es: "optimizar / agilizar", example: "Reusable templates helped streamline our API documentation workflow." },
        { term: "burnout", es: "agotamiento laboral crónico", example: "Sustainable sprint pacing protects engineers from burnout and turnover." }
      ],
      reading: {
        title: "Sustainable Sprints and Human-Centered Engineering",
        text: "Agile methodologies were originally designed to foster adaptability, clear feedback, and sustainable software delivery, yet in many modern organizations 'sprints' quietly morph into exhausting, endless marathons. When ambitious product roadmaps impose one tight deadline after another—especially while engineers are navigating the steep learning curve of unfamiliar cloud architectures—cognitive fatigue accumulates rapidly. Left unchecked, chronic crunch time erodes code quality, introduces subtle security bugs, and leads straight to team burnout. In *Laborem Exercens*, Pope St. John Paul II emphasized a foundational moral truth: work exists for the human person, not the human person for work. Wise technical leaders put this timeless insight into daily practice by finding smart ways to streamline repetitive tasks, automate tedious deployments, and push back diplomatically against unrealistic scope creep, thereby protecting their team's dignity and mental clarity. After all, well-rested developers write far cleaner, safer software than exhausted ones ever could.",
        glossary: [
          { word: "crunch time", es: "período de presión extrema antes de una entrega" },
          { word: "scope creep", es: "expansión descontrolada de requisitos" },
          { word: "thereby", es: "de ese modo / logrando así" }
        ]
      },
      speakingChallenge: "Give a 60-second sprint retrospective summary explaining one tool with a 'steep learning curve', how you managed a 'tight deadline', and one proposal to 'streamline' next sprint and avoid 'burnout'.",
      writingPrompt: "Write a 100–130 word retrospective note proposing a workflow improvement, using 'tight deadline', 'streamline', and a 'thereby + -ing' clause.",
      quiz: [
        {
          q: "What does 'This framework has a steep learning curve' mean?",
          options: [
            "It is very easy to master in ten minutes.",
            "It requires significant effort and study to learn initially.",
            "Nobody uses this framework anymore.",
            "It only works on curved monitors."
          ],
          answer: 1,
          explanation: "In standard idiom, a 'steep learning curve' means something is challenging and demanding to learn at the beginning."
        },
        {
          q: "Choose the sentence that correctly uses 'thereby':",
          options: [
            "We cached frequent queries, thereby reducing database load by 40%.",
            "We cached frequent queries, thereby reduce database load by 40%.",
            "Thereby we cached queries, reduced database load.",
            "We cached frequent queries thereby to reduced load."
          ],
          answer: 0,
          explanation: "'Thereby' is typically followed by an '-ing' participle clause showing the direct result of the main action."
        },
        {
          q: "To 'streamline' a workflow means to:",
          options: [
            "Add three extra approval committees",
            "Broadcast it live on video",
            "Make it simpler, smoother, and more efficient",
            "Postpone it until next fiscal year"
          ],
          answer: 2,
          explanation: "'Streamline' means removing unnecessary friction or steps to improve efficiency."
        },
        {
          q: "According to 'Sustainable Sprints and Human-Centered Engineering', what happens when chronic 'crunch time' goes unchecked?",
          options: [
            "Code quality automatically improves under constant pressure",
            "Steep learning curves disappear overnight",
            "Developers require zero automated deployment tools",
            "Cognitive fatigue erodes code quality, introduces subtle security bugs, and leads to team burnout"
          ],
          answer: 3,
          explanation: "The reading notes that relentless tight deadlines accumulate cognitive fatigue, degrading software quality/security and causing burnout."
        },
        {
          q: "Fill in the retrospective note: 'Sustainable sprint pacing and realistic scope boundaries protect engineers from chronic ___.'",
          options: ["burnout", "templates", "stand-ups", "checklists"],
          answer: 0,
          explanation: "'Burnout' is physical and mental exhaustion caused by prolonged, unsustainable workplace stress."
        },
        {
          q: "Select the sentence that combines 'due to' and a 'thereby + -ing' result clause accurately in B2+/C1 register:",
          options: [
            "Due to we had a tight deadline, we automated linting, thereby saved three hours.",
            "Due to a tight deadline, we automated schema validation, thereby eliminating manual review bottlenecks.",
            "Due to a tight deadline, thereby automating schema validation eliminated bottlenecks.",
            "We automated schema validation due to tight deadline occurs, thereby to eliminate bottlenecks."
          ],
          answer: 1,
          explanation: "'Due to' must be followed by a noun phrase ('a tight deadline'), and 'thereby' takes a present participle clause ('thereby eliminating...')."
        }
      ]
    }
  },
  {
    day: 36,
    phase: 3,
    isMilestone: false,
    title: "Reading & Culture Day: AI, Journalism & Human Dignity",
    subtitleEs: "Día de lectura y cultura: IA, periodismo y dignidad humana",
    quote: {
      en: "Wisdom of the heart allows us to weave together the whole and its parts, our decisions and their consequences.",
      author: "Pope Francis (2024 Message on Artificial Intelligence & Social Communications)",
      es: "La sabiduría del corazón nos permite entrelazar el todo y las partes, las decisiones y sus consecuencias."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, today I read Pope Francis's message about Artificial Intelligence and journalism. Can a computer really write the news?" },
      { speaker: "Ana", text: "AI can summarize data in seconds, Fabi, so it's useful—but it has no conscience, empathy, or lived accountability." },
      { speaker: "Fabi", text: "Exactly! A machine cannot look into a mother's eyes during an interview or feel compassion for a community." },
      { speaker: "Ana", text: "Right, and generative models can hallucinate false details or amplify bias if humans don't audit the output." },
      { speaker: "Fabi", text: "So technology is a helpful tool, like a fast dictionary, not a replacement for an honest reporter." },
      { speaker: "Ana", text: "Spot on! Whether we write code or news stories, technology must always serve truth and human dignity." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://www.vaticannews.va/en.html",
      fabiVideoLabel: "Vatican News in English: Faith, Media & Modern Society",
      anaVideoUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      anaVideoLabel: "BBC 6 Minute English: Artificial Intelligence, Truth & Ethics",
      youglishPhrase: "human dignity"
    },
    fabi: {
      grammarTitle: "Reading Focus: 'Can / Cannot' for Ability vs. Human Qualities",
      grammarTip: "Notice how 'can' and 'cannot (can't)' contrast what machines do fast ('Computers can translate words quickly') with uniquely human gifts ('A robot cannot feel empathy or pray for a neighbor').",
      vocab: [
        { term: "tool", es: "herramienta", example: "Artificial intelligence is a powerful tool, not a person." },
        { term: "truth", es: "verdad", example: "Readers depend on journalists to protect the truth." },
        { term: "compassion", es: "compasión", example: "Good interviews require patience, respect, and compassion." },
        { term: "replace", es: "reemplazar", example: "Machines cannot replace the human heart in communication." }
      ],
      reading: {
        title: "Can Robots Write the News?",
        text: "Today, many news websites use computer programs to check weather reports, sports scores, and spelling. Artificial intelligence can organize thousands of numbers in one second, and it can help journalists translate interviews faster. However, Pope Francis reminds communicators that a machine cannot have 'wisdom of the heart.' A computer cannot walk through a poor neighborhood, listen with compassion to an elderly worker, or understand human suffering. Sometimes, computer tools also make serious mistakes and invent false facts. For this reason, AI can help reporters as a smart tool, but it can never replace honest journalists who love truth and respect people.",
        glossary: [
          { word: "sports scores", es: "resultados deportivos" },
          { word: "wisdom of the heart", es: "sabiduría del corazón" },
          { word: "invent false facts", es: "inventar datos falsos" }
        ]
      },
      speakingPrompts: [
        "Name two things a computer can do well and two things only a human journalist can do.",
        "In simple English, tell Ana why truth and compassion matter when reporting news."
      ],
      writingPrompt: "Write 5 sentences using 'can' and 'cannot' comparing what AI tools can do and what only human journalists can do.",
      quiz: [
        {
          q: "According to Fabi's reading, how should journalists view AI?",
          options: [
            "As a total replacement for all human writers",
            "As a helpful tool that still needs human wisdom and verification",
            "As something that never makes any mistakes",
            "As a machine that feels deep human compassion"
          ],
          answer: 1,
          explanation: "The reading explains that AI is a fast, helpful tool, but it can invent false facts and cannot replace human conscience or compassion."
        },
        {
          q: "Choose the grammatically correct sentence:",
          options: [
            "A computer cannot feels compassion.",
            "A computer cannot to feel compassion.",
            "A computer cannot feel compassion.",
            "A computer not can feel compassion."
          ],
          answer: 2,
          explanation: "Modal verbs like 'can / cannot' are followed directly by the base verb ('feel') without 'to' or '-s'."
        },
        {
          q: "What phrase did Pope Francis use for uniquely human moral understanding?",
          options: [
            "Speed of the processor",
            "Wisdom of the heart",
            "Breaking news alert",
            "Digital headline"
          ],
          answer: 1,
          explanation: "Pope Francis highlighted 'wisdom of the heart' in his message on AI and social communications."
        },
        {
          q: "According to both today's dialogue and 'Can Robots Write the News?', what serious error can AI tools sometimes make?",
          options: [
            "They walk too slowly through rural neighborhoods",
            "They feel too much human sadness during interviews",
            "They refuse to check spelling or sports scores",
            "They invent false facts and details that never happened"
          ],
          answer: 3,
          explanation: "Tanto Ana en el diálogo ('hallucinate false details') como la lectura ('invent false facts') advierten que la IA puede inventar datos falsos."
        },
        {
          q: "Complete the sentence with the right vocabulary word: 'Smart software is a useful tool, but machines can never ___ honest journalists who care about people.'",
          options: ["replace", "translate", "organize", "print"],
          answer: 0,
          explanation: "'Replace' significa reemplazar o sustituir; una máquina nunca puede reemplazar el corazón y la conciencia humana."
        },
        {
          q: "In an editorial meeting about AI, which response uses 'can' and 'cannot' accurately?",
          options: [
            "AI can translates fast, but it cannot to verify human truth.",
            "AI cans translate fast, although it not can feel empathy.",
            "AI can translate fast, but it cannot verify human truth with compassion.",
            "Can AI translates fast? Yes, but cannot empathy."
          ],
          answer: 2,
          explanation: "Después de 'can' y 'cannot' el verbo principal siempre va en forma base sin 'to' y sin '-s' ('can translate', 'cannot verify')."
        }
      ]
    },
    ana: {
      grammarTitle: "C1 Analytical Reading: Passive Voice & Ethical Modals in Tech Discourse",
      grammarTip: "High-level ethical and technical essays balance impersonal passives ('Algorithms are trained on historical datasets') with strong normative clauses ('Accountability cannot be outsourced to a black box').",
      vocab: [
        { term: "accountability", es: "responsabilidad / rendición de cuentas", example: "Algorithmic tools assist decision-making, yet moral accountability rests solely with humans." },
        { term: "amplify bias", es: "amplificar sesgos", example: "Unchecked training data can inadvertently amplify bias against marginalized groups." },
        { term: "guardrails", es: "salvaguardas / límites éticos y técnicos", example: "Engineers must build robust guardrails to prevent deepfake abuse and misinformation." },
        { term: "human dignity", es: "dignidad humana", example: "Following the Rome Call for AI Ethics, every system should safeguard human dignity." }
      ],
      reading: {
        title: "Algor-Ethics: Where Silicon Valley Meets Catholic Social Teaching",
        text: "Few conversations bridge computer science and journalism as urgently as the rise of generative AI. While large language models accelerate code synthesis and automate newsroom transcription, they simultaneously pose profound epistemological risks: synthetic disinformation, opaque training pipelines, and systems that subtly amplify bias at global scale. Addressing this crossroads, Vatican initiatives such as the *Rome Call for AI Ethics*—championed alongside leading tech engineers and ethicists—propose 'algor-ethics': embedding transparency, inclusion, accountability, and impartiality directly into software design. As Pope Francis argued in his World Communications Day reflection, technical brilliance divorced from 'wisdom of the heart' reduces human beings to data points to be monetized. Neither developers nor journalists can outsource moral judgment to statistical models. Robust engineering guardrails must therefore work hand in hand with editorial verification, ensuring that emerging technologies uplift human dignity rather than eroding public trust in shared truth.",
        glossary: [
          { word: "epistemological", es: "epistemológico (relativo al conocimiento y la verdad)" },
          { word: "algor-ethics", es: "algorética (ética aplicada al diseño de algoritmos)" },
          { word: "monetized", es: "monetizado / reducido a ganancia económica" }
        ]
      },
      speakingChallenge: "Synthesize the core argument of 'algor-ethics' in 60–90 seconds for both a software engineer and a journalist, using 'accountability', 'guardrails', 'amplify bias', and 'human dignity'.",
      writingPrompt: "Write a 120–150 word op-ed paragraph on why software engineers and journalists must collaborate to protect truth in the age of AI.",
      quiz: [
        {
          q: "What is the central principle of 'algor-ethics' described in the article?",
          options: [
            "Replacing all human editors with autonomous neural networks",
            "Embedding transparency, accountability, and respect for human dignity into AI design",
            "Banning computers from universities and newsrooms",
            "Prioritizing engagement metrics over factual accuracy"
          ],
          answer: 1,
          explanation: "Algor-ethics advocates integrating ethical guardrails—transparency, inclusion, accountability, and human dignity—into technical systems."
        },
        {
          q: "What does 'Accountability cannot be outsourced to a statistical model' imply?",
          options: [
            "Statistical models charge too much money for outsourcing.",
            "Humans remain morally and professionally responsible for the outcomes of the tools they deploy.",
            "Only third-party vendors should train AI models.",
            "Software bugs never have real-world consequences."
          ],
          answer: 1,
          explanation: "Outsourcing accountability means trying to blame a tool; moral and legal responsibility always belongs to human actors."
        },
        {
          q: "In tech ethics, 'guardrails' refer to:",
          options: [
            "Metal fences around server buildings",
            "Technical and policy safeguards that keep AI systems within safe, ethical boundaries",
            "Keyboard shortcuts for faster coding",
            "Marketing slogans for mobile apps"
          ],
          answer: 1,
          explanation: "'Guardrails' are protective constraints, audits, and policies designed to prevent harmful or false AI outputs."
        },
        {
          q: "In 'Algor-Ethics: Where Silicon Valley Meets Catholic Social Teaching', what danger arises when technical brilliance is divorced from 'wisdom of the heart'?",
          options: [
            "Human beings are reduced to mere data points to be monetized",
            "Large language models lose their ability to synthesize boilerplate code",
            "Newsrooms spend too much time verifying primary sources",
            "Open-source compilers stop running on cloud servers"
          ],
          answer: 0,
          explanation: "Echoing Pope Francis, the text warns that technical capability detached from moral wisdom reduces people to monetizable data points."
        },
        {
          q: "Complete the ethics audit note: 'When models are trained on uncurated historical datasets, they can inadvertently ___ against underrepresented groups.'",
          options: [
            "outsource judgment",
            "safeguard dignity",
            "amplify bias",
            "weave together"
          ],
          answer: 2,
          explanation: "'Amplify bias' is a standard AI-ethics collocation describing how algorithms magnify existing prejudices present in training data."
        },
        {
          q: "Select the sentence that pairs C1 impersonal passive voice with an ethical modal verb accurately:",
          options: [
            "Training pipelines are often obscured by proprietary vendors, yet moral accountability must never be outsourced to an algorithm.",
            "Training pipelines often obscured proprietary vendors, so accountability must never outsourced to algorithms.",
            "Algorithms are training on historical datasets, whereas accountability cannot outsourcing.",
            "Proprietary datasets are be audited, must safeguarding human dignity."
          ],
          answer: 0,
          explanation: "'Are often obscured' (present passive) paired with 'must never be outsourced' (modal passive) exemplifies formal C1 analytical prose."
        }
      ]
    }
  },
  {
    day: 37,
    phase: 3,
    isMilestone: true,
    title: "Milestone Role-Play 5: Planning a Collaborative Project",
    subtitleEs: "Hito 5 (Role-Play): Planificando un proyecto colaborativo juntas",
    quote: {
      en: "None of us is as smart as all of us when we place our gifts at the service of others.",
      author: "Inspired by 1 Peter 4:10 ('As each has received a gift, use it to serve one another')",
      es: "Cada uno ponga al servicio de los demás el don que ha recibido, como buenos administradores de la gracia de Dios."
    },
    dialogue: [
      { speaker: "Ana", text: "Fabi, let's make it official! What if we launch a bilingual digital magazine together—you lead the journalism, and I build a scalable website?" },
      { speaker: "Fabi", text: "I love that idea! I am going to write two inspiring community stories every month, and I'd like to record short audio interviews too." },
      { speaker: "Ana", text: "Awesome. From a technical standpoint, a clean static site is far cheaper and easier to maintain than a heavy platform." },
      { speaker: "Fabi", text: "How much is the domain name going to cost? Our budget is small right now." },
      { speaker: "Ana", text: "Around twelve dollars a year! If I set up the prototype next weekend, when are you going to have our first story draft ready?" },
      { speaker: "Fabi", text: "I am going to send you the first story and photos by April 15th—deal!" }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Planning a Project Meeting",
      anaVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/b2-listening",
      anaVideoLabel: "British Council B2 Listening: Cross-Functional Project Alignment",
      youglishPhrase: "from a technical standpoint"
    },
    fabi: {
      grammarTitle: "Milestone Review: Combining Future Plans, Comparatives & Hopes",
      grammarTip: "Today you combine everything from Days 31–36 in live conversation: 'I am going to write...' (plan), 'I'd like to include...' (goal), and 'Audio stories are more personal than short posts' (comparative).",
      vocab: [
        { term: "launch", es: "lanzar / inaugurar", example: "We are going to launch our community blog next month." },
        { term: "budget", es: "presupuesto", example: "Our budget is small, so we are going to start with free tools." },
        { term: "timeline", es: "cronograma / calendario", example: "Let's agree on a clear timeline for our first three articles." },
        { term: "target audience", es: "público objetivo", example: "Our target audience is young families and students." }
      ],
      reading: {
        title: "Project Charter: 'Luz & Voz' Digital Magazine",
        text: "Ana and Fabi are planning a real sister project called 'Luz & Voz' (Light & Voice). Their goal is simple: to share hopeful, true stories about faith, community service, and ethical technology. In their project meeting, they divide responsibilities clearly. Ana is going to build a fast, mobile-friendly website because most readers use phones, and mobile pages are more convenient than desktop-only sites. Fabi is going to interview local volunteers, write clear articles, and choose warm photos. Their total budget is under twenty dollars, and they hope to publish their first issue in four weeks. Both sisters bring different talents to one shared mission.",
        glossary: [
          { word: "divide responsibilities", es: "dividir responsabilidades" },
          { word: "mobile-friendly", es: "adaptado a celulares" },
          { word: "issue", es: "edición / número (de revista)" }
        ]
      },
      speakingPrompts: [
        "ROLE-PLAY (5 minutes): Plan 'Luz & Voz' with Ana! State what content you are going to create, who your target audience is, and ask Ana two questions about the website budget and timeline.",
        "Compare two layout ideas for the homepage using 'clearer than', 'more welcoming than', or 'the best'."
      ],
      writingPrompt: "Write a 6-sentence editorial plan for your half of the project: state your section titles, who you are going to interview first, and your deadline.",
      quiz: [
        {
          q: "Which sentence best proposes a concrete project task during a meeting?",
          options: [
            "I am going to prepare three interview questions by Wednesday.",
            "I going prepare three interview questions Wednesday.",
            "I am prepare to going three questions.",
            "I would going to prepare questions."
          ],
          answer: 0,
          explanation: "'I am going to + base verb' states a clear, committed plan."
        },
        {
          q: "What does 'target audience' mean?",
          options: [
            "The software server password",
            "The specific group of readers or listeners you want to reach",
            "The total amount of money in the bank",
            "The final deadline day"
          ],
          answer: 1,
          explanation: "'Target audience' refers to the primary group of people for whom a publication or project is created."
        },
        {
          q: "Complete the comparison: 'A simple website is ___ to read on a phone than a crowded page.'",
          options: ["more easy", "easiest", "easier", "easy than"],
          answer: 2,
          explanation: "Two-syllable adjectives ending in '-y' change '-y' to '-ier' in the comparative ('easier than')."
        },
        {
          q: "According to today's dialogue and 'Project Charter: Luz & Voz', what is the total starting budget for the sisters' digital magazine?",
          options: [
            "Over five thousand dollars a month",
            "Exactly five hundred dollars for television cameras",
            "Zero dollars because domains are illegal",
            "Under twenty dollars total (about twelve dollars a year for the domain)"
          ],
          answer: 3,
          explanation: "En el diálogo Ana explica que el dominio cuesta unos 12 dólares al año, y la lectura confirma que el presupuesto total es menor a 20 dólares."
        },
        {
          q: "Complete the project-planning sentence: 'Let's agree on a clear ___ so we publish our first issue in four weeks.'",
          options: ["timeline", "microphone", "audience", "gossip"],
          answer: 0,
          explanation: "'Timeline' significa cronograma o calendario de fechas clave en un proyecto."
        },
        {
          q: "During your project role-play, which sentence combines a future hope and a comparative correctly?",
          options: [
            "I'd like recording audio stories because mobile pages are convenienter than desktops.",
            "I hope to record short audio interviews because mobile pages are more convenient than desktop-only sites.",
            "I am going record interviews because phones are the most convenient than laptops.",
            "I would like to records audio because mobile is more easy."
          ],
          answer: 1,
          explanation: "'I hope to record' usa la estructura correcta de meta futura y 'more convenient than' forma adecuadamente el comparativo de un adjetivo largo."
        }
      ]
    },
    ana: {
      grammarTitle: "Milestone Integration: Scoping, Technical Trade-offs & Future Commitments",
      grammarTip: "In cross-functional planning with non-technical partners (like an editor or journalist), translate technical decisions into plain value using 'From a technical standpoint...', 'scalable', 'in the pipeline', and 'nowhere near as costly as...'.",
      vocab: [
        { term: "scalable", es: "escalable (capaz de crecer sin perder rendimiento)", example: "Even with a tiny budget, we can design a scalable content architecture." },
        { term: "prototype", es: "prototipo / versión inicial funcional", example: "I am slated to have a clickable prototype ready for your review by Sunday." },
        { term: "from a technical standpoint", es: "desde el punto de vista técnico", example: "From a technical standpoint, hosting static markdown files is second to none for speed." },
        { term: "deliverables", es: "entregables", example: "Let's align on our Phase 1 deliverables so neither of us feels overwhelmed." }
      ],
      reading: {
        title: "Bridging Engineering and Editorial Vision",
        text: "Cross-disciplinary collaboration is hands down one of the most rewarding tests of real-world communication fluency. When a software developer partners closely with a journalist, each partner brings an indispensable professional lens: the journalist guards narrative clarity, human warmth, and factual rigor, while the engineer ensures fast load times, accessible mobile design, and scalable infrastructure. Pitfalls arise only when technologists drown creative partners in obscure jargon instead of explaining architectural trade-offs transparently. Saying 'From a technical standpoint, a static website architecture is nowhere near as expensive to host as a heavy database-driven platform, leaving more of our budget for quality audio microphones' empowers your partner to make smart strategic decisions together. By agreeing early on realistic Phase 1 deliverables, establishing a smooth editorial-to-deployment workflow, and keeping advanced interactive features in the pipeline for Version 2, Ana and Fabi turn two complementary vocations into a sustainable digital apostolate.",
        glossary: [
          { word: "jargon", es: "jerga técnica" },
          { word: "pitfalls", es: "escollos / errores comunes" },
          { word: "apostolate", es: "apostolado / misión de servicio" }
        ]
      },
      speakingChallenge: "ROLE-PLAY (5 minutes with Fabi): Pitch the technical architecture for your joint bilingual digital magazine in clear, jargon-free English, negotiate the budget and launch timeline, and incorporate 'scalable', 'prototype', 'deliverables', and 'in the pipeline'.",
      writingPrompt: "Write a 110–140 word Project Kickoff Summary for Fabi outlining the technical deliverables, budget trade-offs, Version 1 launch date, and two features saved in the pipeline for Version 2.",
      quiz: [
        {
          q: "When speaking with a non-technical co-founder, what makes communication most effective at C1 level?",
          options: [
            "Using as many unexplained acronyms as possible to sound authoritative",
            "Translating technical trade-offs into concrete impacts on cost, speed, and user experience",
            "Avoiding any discussion of timelines or deliverables",
            "Building features secretly without consulting editorial needs"
          ],
          answer: 1,
          explanation: "High-level professional communication bridges domains by framing technical choices in terms of shared project goals."
        },
        {
          q: "What are project 'deliverables'?",
          options: [
            "Postal packages sent by courier",
            "Tangible outputs or features agreed to be completed by a specific milestone",
            "Unplanned server outages",
            "Informal coffee chats"
          ],
          answer: 1,
          explanation: "'Deliverables' are specific, measurable outputs (e.g., homepage prototype, first two articles) promised in a project plan."
        },
        {
          q: "Choose the sentence that combines Phase 3 structures seamlessly:",
          options: [
            "A static prototype is nowhere near as costly to host, and audio embeds are already in the pipeline for May.",
            "A static prototype is nowhere near costly than hosting, and audio embeds bound to pipeline.",
            "From technical standpoint, prototype is hands down more best than CMS.",
            "We have yet to launching prototype because steep learning."
          ],
          answer: 0,
          explanation: "Option A accurately pairs 'nowhere near as + adj' with 'in the pipeline'."
        },
        {
          q: "In 'Bridging Engineering and Editorial Vision', when do pitfalls typically arise between software developers and creative partners?",
          options: [
            "Whenever they agree on Phase 1 deliverables early",
            "Whenever static websites load faster on mobile devices",
            "When technologists drown creative partners in obscure jargon instead of explaining trade-offs transparently",
            "When journalists guard factual rigor and narrative warmth"
          ],
          answer: 2,
          explanation: "The reading points out that collaboration falters when engineers use opaque jargon rather than framing architectural trade-offs around shared goals like budget and speed."
        },
        {
          q: "Complete the architecture pitch: '___, decoupling the Markdown content repository from the frontend makes our magazine far easier to maintain.'",
          options: [
            "In hindsight of",
            "Hands down to",
            "By a wide margin of",
            "From a technical standpoint"
          ],
          answer: 3,
          explanation: "'From a technical standpoint' is a crisp C1 discourse marker used to introduce an engineering perspective in cross-functional meetings."
        },
        {
          q: "Which project-kickoff statement best demonstrates B2+/C1 register for scoping Phase 1 vs. Phase 2?",
          options: [
            "Our clickable prototype is slated for review this Sunday, providing a scalable foundation while keeping interactive search in the pipeline for Version 2.",
            "Our scalable prototype is bound for review last Sunday, and interactive search is about to pipeline in Version 2.",
            "From a technical standpoint, our deliverables is nowhere near expensive than building a custom database.",
            "We aspire launching a prototype this Sunday, thereby scalable deliverables."
          ],
          answer: 0,
          explanation: "Option A integrates 'slated for', 'scalable foundation', and 'in the pipeline' with clean participial subordination."
        }
      ]
    }
  },
  {
    day: 38,
    phase: 3,
    isMilestone: false,
    title: "Stewardship, Money & Smart Habits",
    subtitleEs: "Buena administración, finanzas y hábitos inteligentes",
    quote: {
      en: "It is more blessed to give than to receive.",
      author: "Acts 20:35",
      es: "Hay más dicha en dar que en recibir."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, I want to save money for a good recording microphone, so I am tracking my expenses this month." },
      { speaker: "Ana", text: "Good for you! Honestly, quality work gear is a worthwhile investment, whereas impulse subscriptions quietly drain your account." },
      { speaker: "Fabi", text: "So true! I realized I spend too much on delivery snacks when I can afford healthier groceries at the market." },
      { speaker: "Ana", text: "Same here. Whenever I get paid, I set aside savings and a small donation for parish charity first, before I splurge on anything non-essential." },
      { speaker: "Fabi", text: "Mom always calls that good stewardship—using what God gives us wisely and generously." },
      { speaker: "Ana", text: "Exactly. Financial peace isn't about earning millions; it's about intentional habits." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://elllo.org/english/levels/level3-beginners-high.htm",
      fabiVideoLabel: "ELLLO High-Beginner Audio: Saving Money & Smart Shopping",
      anaVideoUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      anaVideoLabel: "BBC 6 Minute English: Smart Spending, Habits & Financial Well-Being",
      youglishPhrase: "worthwhile investment"
    },
    fabi: {
      grammarTitle: "Money Verbs & Everyday Habits ('Save', 'Spend ... on', 'Afford to')",
      grammarTip: "Pay attention to prepositions and verb patterns with money: 'save money FOR a goal', 'spend money ON books', and 'can / cannot afford TO buy something'.",
      vocab: [
        { term: "save", es: "ahorrar", example: "I save twenty percent of my earnings every month." },
        { term: "spend ... on", es: "gastar ... en", example: "She doesn't spend much money on fast food." },
        { term: "afford", es: "permitirse / alcanzarle el dinero para", example: "Right now I can afford a good USB microphone, not a studio mixer." },
        { term: "generous", es: "generoso(a)", example: "Good stewardship means being careful with waste and generous with others." }
      ],
      reading: {
        title: "The Envelope Notebook Method",
        text: "At the beginning of this year, Fabi started a simple habit to manage her money wisely. Every month, she writes her income and expenses in a small blue notebook. First, she separates ten percent to help her family and support the parish food pantry, because being generous brings joy. Second, she puts money into savings for her journalism equipment and future travel. Third, she plans what she can afford to spend on bus tickets, books, and coffee with friends. Since starting her notebook, Fabi buys fewer things she doesn't need and feels much calmer at the end of every month.",
        glossary: [
          { word: "income and expenses", es: "ingresos y gastos" },
          { word: "food pantry", es: "despensa solidaria de alimentos" },
          { word: "manage wisely", es: "administrar con sabiduría" }
        ]
      },
      speakingPrompts: [
        "Tell Ana one thing you like to save money for and one thing you don't like to spend money on.",
        "Explain in simple English what 'being generous' looks like in everyday family life."
      ],
      writingPrompt: "Write 5 sentences about smart money habits using 'save for', 'spend on', 'can afford to', and 'generous'.",
      quiz: [
        {
          q: "Choose the correct preposition: 'Fabi doesn't spend much money ___ unnecessary subscriptions.'",
          options: ["in", "on", "for", "at"],
          answer: 1,
          explanation: "In English, we always 'spend money ON something' (never 'in')."
        },
        {
          q: "Complete the sentence: 'With my savings, I can finally afford ___ that journalism course.'",
          options: ["taking", "take", "to take", "for take"],
          answer: 2,
          explanation: "'Can afford' is followed by 'to + base verb' (or directly by a noun)."
        },
        {
          q: "What is the opposite of wasting money carelessly?",
          options: [
            "Managing money wisely and saving for clear goals",
            "Forgetting to check prices",
            "Buying everything on credit",
            "Ignoring your budget"
          ],
          answer: 0,
          explanation: "Good financial stewardship means managing resources thoughtfully and avoiding waste."
        },
        {
          q: "In 'The Envelope Notebook Method', what does Fabi separate the first ten percent of her monthly income for?",
          options: [
            "Buying delivery snacks every evening",
            "Paying for three movie-streaming subscriptions",
            "Purchasing an expensive studio mixer on credit",
            "Helping her family and supporting the parish food pantry"
          ],
          answer: 3,
          explanation: "La lectura cuenta que primero separa el diez por ciento para ayudar a su familia y apoyar la despensa solidaria de la parroquia ('parish food pantry')."
        },
        {
          q: "Choose the correct vocabulary word: 'Good stewardship means avoiding waste and being ___ with neighbors in need.'",
          options: ["crowded", "noisy", "generous", "expensive"],
          answer: 2,
          explanation: "'Generous' (generoso/a) describe la actitud de compartir con alegría lo que tenemos."
        },
        {
          q: "Which sentence uses 'save for', 'spend on', and 'afford to' with ZERO grammar mistakes?",
          options: [
            "I save for a microphone, so I don't spend money in snacks I cannot afford buying.",
            "I save for a good microphone, so I don't spend money on things I cannot afford to buy.",
            "I save to a microphone, and I afford buy books.",
            "I am saving on a microphone because I spend for bus tickets."
          ],
          answer: 1,
          explanation: "Las combinaciones correctas en inglés son: 'save FOR + meta', 'spend money ON + algo' y 'afford TO + verbo base'."
        }
      ]
    },
    ana: {
      grammarTitle: "Contrastive Clauses ('Whereas / While') & Idiomatic Financial Fluency",
      grammarTip: "Use 'whereas' or 'while' inside a single sentence to contrast prudent decisions with short-sighted ones: 'Quality education is a worthwhile investment, whereas impulse upgrades rarely pay off.'",
      vocab: [
        { term: "worthwhile investment", es: "inversión que vale la pena", example: "An ergonomic chair is a worthwhile investment when you code eight hours a day." },
        { term: "splurge on", es: "darse un gusto caro en / derrochar en", example: "I rarely splurge on gadgets, though I happily invest in books and family trips." },
        { term: "make ends meet", es: "llegar a fin de mes", example: "Rising housing costs make it harder for young families to make ends meet." },
        { term: "stewardship", es: "mayordomía / administración responsable de los dones", example: "Christian stewardship treats time, talent, and income as gifts entrusted for the common good." }
      ],
      reading: {
        title: "Digital Minimalism and Christian Stewardship",
        text: "Modern consumer software is deliberately engineered to make spending almost completely frictionless: one-click checkouts, recurring micro-subscriptions, and targeted ads constantly nudging professionals to splurge on hardware upgrades they scarcely need. Even relatively well-paid tech workers sometimes experience quiet 'lifestyle creep,' wondering why their monthly savings stagnate while millions of hardworking families struggle daily just to make ends meet. Viewed through the rich Christian tradition of stewardship, money is neither an idol to hoard anxiously nor confetti to squander carelessly; it is a practical gift entrusted to us to sustain our households, cultivate professional excellence, and serve neighbors in need. Practicing financial intentionality requires distinguishing genuine long-term value from manufactured marketing urgency. Paying for an ergonomic desk setup, continuing technical education, or supporting reliable open-source creators is a worthwhile investment, whereas accumulating unused digital subscriptions merely clutters our budgets and minds. Simplicity and planned generosity consistently yield deeper freedom than any impulse purchase.",
        glossary: [
          { word: "lifestyle creep", es: "inflación del estilo de vida (gastar más a medida que ganas más)" },
          { word: "squander", es: "malgastar / despilfarrar" },
          { word: "frictionless", es: "sin fricción / automático" }
        ]
      },
      speakingChallenge: "Speak for 60 seconds distinguishing a 'worthwhile investment' from things people needlessly 'splurge on', weaving in 'whereas', 'stewardship', and 'make ends meet'.",
      writingPrompt: "Write a 100–130 word reflection on 'lifestyle creep' and intentional stewardship for young professionals, using 'whereas', 'worthwhile investment', and 'splurge on'.",
      quiz: [
        {
          q: "What does the idiom 'make ends meet' mean?",
          options: [
            "To connect two network cables together",
            "To have just enough money to pay for basic living expenses",
            "To become a billionaire before age thirty",
            "To close a business merger"
          ],
          answer: 1,
          explanation: "'To make ends meet' means earning or managing enough income to cover essential expenses."
        },
        {
          q: "Which sentence uses 'whereas' and 'splurge on' accurately?",
          options: [
            "Books are a worthwhile investment, whereas people often regret what they splurge on impulsively.",
            "Whereas books are a worthwhile investment. People splurge in gadgets.",
            "She splurged to a laptop, whereas worthwhile investment.",
            "Books are worthwhile whereas to splurging on coffee."
          ],
          answer: 0,
          explanation: "'Whereas' joins two contrasting independent clauses, and the correct collocation is 'splurge on'."
        },
        {
          q: "In financial discussions, 'lifestyle creep' refers to:",
          options: [
            "Saving a higher percentage of every raise",
            "Gradually increasing discretionary spending so expenses rise as fast as income",
            "Living on a strict minimalist budget",
            "Donating anonymously to charity"
          ],
          answer: 1,
          explanation: "'Lifestyle creep' happens when former luxuries quietly become perceived necessities whenever income grows."
        },
        {
          q: "According to 'Digital Minimalism and Christian Stewardship', how is modern consumer software engineered to encourage overspending?",
          options: [
            "By forcing users to mail paper checks for every online purchase",
            "By warning shoppers whenever their monthly savings stagnate",
            "Through frictionless checkouts, recurring micro-subscriptions, and targeted upgrade nudges",
            "By blocking hardware ads during working hours"
          ],
          answer: 2,
          explanation: "The passage explains that one-click checkouts, micro-subscriptions, and targeted ads remove friction so users splurge on unneeded upgrades."
        },
        {
          q: "Complete the reflection: 'Viewed through the lens of Christian ___, our time, technical skills, and income are gifts entrusted to serve the common good.'",
          options: [
            "lifestyle creep",
            "checkout",
            "urgency",
            "stewardship"
          ],
          answer: 3,
          explanation: "'Stewardship' is the responsible, generous management of resources and talents entrusted to one's care."
        },
        {
          q: "Select the sentence that uses a contrastive 'while / whereas' clause with C1 precision and parallel structure:",
          options: [
            "While continuing education is undeniably a worthwhile investment, splurging on annual smartphone upgrades rarely improves day-to-day productivity.",
            "Whereas continuing education is a worthwhile investment; however, splurging in smartphones rarely pays off.",
            "Continuing education is worthwhile, while to splurge on gadgets making ends meet harder.",
            "While splurged on micro-subscriptions, ergonomic gear is whereas a worthwhile investment."
          ],
          answer: 0,
          explanation: "'While [Clause A], [Clause B]' contrasts two parallel clauses cleanly without redundant connectors like 'however' in the same sentence."
        }
      ]
    }
  },
  {
    day: 39,
    phase: 3,
    isMilestone: false,
    title: "Apps & Technology We Use Every Day",
    subtitleEs: "Aplicaciones y tecnología que usamos cada día",
    quote: {
      en: "It is true that the digital world can expose you to the risk of self-absorption, isolation and empty pleasure. But do not forget that there are young people even there who show creativity and even genius.",
      author: "Pope Francis (Christus Vivit, referencing Blessed Carlo Acutis)",
      es: "En el mundo digital también hay jóvenes creativos y brillantes, como el beato Carlo Acutis, que supo usar las nuevas técnicas para transmitir el Evangelio."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, which apps do you open first every morning?" },
      { speaker: "Ana", text: "I open Hallow or Magnificat to pray the daily readings—starting offline from work notifications has been a total game-changer." },
      { speaker: "Fabi", text: "Me too! After prayer, I use a voice-memo app to save story ideas and a news reader to check international headlines." },
      { speaker: "Ana", text: "Smart! Honestly, smartphones are a double-edged sword: seamless cloud sync boosts productivity, yet endless feeds steal our focus." },
      { speaker: "Fabi", text: "That is why I turn off social media notifications at 9:00 p.m. to sleep better." },
      { speaker: "Ana", text: "Just like Carlo Acutis showed—we should master our digital tools rather than letting algorithms master us." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Technology & Daily Apps",
      anaVideoUrl: "https://www.freecodecamp.org/learn/b1-english-for-developers/",
      anaVideoLabel: "freeCodeCamp English for Developers: UX, Apps & Developer Tools",
      youglishPhrase: "double-edged sword"
    },
    fabi: {
      grammarTitle: "Infinitive of Purpose: 'to + verb' (Why We Use Tools)",
      grammarTip: "To explain WHY we use an app or do an action, use 'to + base verb' (NOT 'for + verb'): 'I use this app to pray', 'She opens her laptop to edit interviews', 'We call Mom to say goodnight'.",
      vocab: [
        { term: "notification", es: "notificación", example: "I silence my notifications to concentrate on writing." },
        { term: "voice memo", es: "nota de voz", example: "Reporters record voice memos to remember quick ideas." },
        { term: "focus", es: "concentración / enfocarse", example: "Putting my phone in another room helps me focus." },
        { term: "screen time", es: "tiempo frente a la pantalla", example: "Reducing screen time at night improves our rest." }
      ],
      reading: {
        title: "Carlo Acutis and Intentional Technology",
        text: "Carlo Acutis was a cheerful Italian teenager who loved computers, video editing, and coding websites. Instead of wasting hours scrolling aimlessly, Carlo used his computer skills to serve others and share his faith. He built an international website to document Eucharistic miracles around the world in many languages. Inspired by Carlo's example, Fabi uses her smartphone intentionally every day. In the morning, she opens a Catholic app to read the Gospel. During the day, she uses a recorder to capture honest interviews and a dictionary app to practice English. At night, she turns off notifications to rest in peace.",
        glossary: [
          { word: "scrolling aimlessly", es: "deslizar la pantalla sin rumbo" },
          { word: "intentionally", es: "con intención / propósito" },
          { word: "miracles", es: "milagros" }
        ]
      },
      speakingPrompts: [
        "Name three apps on your phone and explain why you use each one using 'I use [app] to...'.",
        "Tell Ana one healthy rule you follow (or want to follow) to control your screen time."
      ],
      writingPrompt: "Write 5 sentences about tools or apps you use every day using the infinitive of purpose ('to read', 'to pray', 'to organize', 'to practice').",
      quiz: [
        {
          q: "Choose the correct sentence expressing purpose:",
          options: [
            "I use this dictionary app for learn new English words.",
            "I use this dictionary app to learn new English words.",
            "I use this dictionary app for to learn new words.",
            "I use this dictionary app to learning new words."
          ],
          answer: 1,
          explanation: "In English, purpose ('para + verbo') is expressed with 'to + base verb' ('to learn')."
        },
        {
          q: "Why did Fabi turn off her phone notifications at 9:00 p.m.?",
          options: [
            "To buy a new phone",
            "To sleep better and protect her rest",
            "To receive more advertisements",
            "To delete her articles"
          ],
          answer: 1,
          explanation: "She silences evening notifications to sleep better and rest peacefully."
        },
        {
          q: "What does 'screen time' mean?",
          options: [
            "The hour a movie theater opens",
            "The amount of time spent looking at a phone, computer, or TV screen",
            "The battery charger cable",
            "A newspaper printing press"
          ],
          answer: 1,
          explanation: "'Screen time' is the total duration spent using devices with screens."
        },
        {
          q: "According to 'Carlo Acutis and Intentional Technology', how did Carlo use his computer and web skills?",
          options: [
            "He built an international website in many languages to document Eucharistic miracles",
            "He spent twelve hours a day scrolling social media aimlessly",
            "He told young people never to touch a computer or smartphone",
            "He worked as a commercial bank programmer in New York"
          ],
          answer: 0,
          explanation: "La lectura destaca que Carlo Acutis usó sus habilidades de programación para crear un sitio web internacional sobre los milagros eucarísticos."
        },
        {
          q: "Complete the sentence: 'When Fabi gets a story idea on the bus, she records a quick ___ on her phone.'",
          options: ["screen time", "miracle", "voice memo", "charger"],
          answer: 2,
          explanation: "'Voice memo' significa nota de voz, muy útil para periodistas cuando quieren guardar una idea rápida."
        },
        {
          q: "Choose the sentence that correctly explains WHY a journalist uses a tool (Infinitive of Purpose):",
          options: [
            "She puts her phone in another room for focus on her draft.",
            "She puts her phone in another room for focusing on her draft.",
            "She puts her phone in another room to focusing on her draft.",
            "She puts her phone in another room to focus on her draft."
          ],
          answer: 3,
          explanation: "El infinitivo de propósito ('para concentrarse') siempre se construye con 'to + verbo base' ('to focus'), nunca con 'for + verbo'."
        }
      ]
    },
    ana: {
      grammarTitle: "Nuanced Tech Evaluation: 'Double-Edged Sword', 'Seamless', & Participial Modifiers",
      grammarTip: "Evaluate products like a senior engineer or UX architect by pairing balanced idioms ('a double-edged sword', 'a game-changer') with precision adjectives ('seamless integration', 'intrusive', 'friction-free') and concessive clauses.",
      vocab: [
        { term: "double-edged sword", es: "arma de doble filo", example: "Always-on Slack connectivity is a double-edged sword for distributed teams." },
        { term: "game-changer", es: "punto de inflexión / cambio revolucionario", example: "AI-assisted code completion has been a game-changer for boilerplate tasks." },
        { term: "seamless", es: "fluido / sin interrupciones", example: "Users expect seamless synchronization across mobile and desktop devices." },
        { term: "attention economy", es: "economía de la atención", example: "Ethical designers refuse to exploit human vulnerability for the attention economy." }
      ],
      reading: {
        title: "Designing Beyond the Attention Economy",
        text: "Every application on our home screen reflects an underlying philosophy of the human person. Many consumer platforms operate inside the 'attention economy,' where infinite scroll, variable-reward notifications, and autoplay loops are engineered to maximize time-on-device. From a UX perspective, such seamless interfaces feel effortless, yet they act as a classic double-edged sword: connecting distant relatives in seconds while quietly fragmenting our capacity for contemplation and deep work. By contrast, humane software treats user attention with reverence. Tools that help developers ship cleaner code, enable journalists to verify sources offline, or invite believers into ten minutes of quiet morning prayer can be genuine game-changers without turning addictive. As software builders, we are never neutral mechanics. Inspired by figures like Carlo Acutis—who treated web development as an instrument of beauty and truth—engineers can advocate for calm defaults, transparent privacy settings, and technology that hands users back their time.",
        glossary: [
          { word: "variable-reward", es: "recompensa variable (mecanismo adictivo)" },
          { word: "contemplation", es: "contemplación / reflexión profunda" },
          { word: "calm defaults", es: "configuraciones predeterminadas no intrusivas" }
        ]
      },
      speakingChallenge: "Evaluate a piece of everyday technology (e.g., smartphones, Slack, or AI assistants) for 60–90 seconds, explaining why it is both a 'game-changer' and a 'double-edged sword', and how 'seamless' design impacts the 'attention economy'.",
      writingPrompt: "Write a 110–140 word product critique of an app you use daily, praising one seamless feature that is a game-changer while proposing one ethical UX change to protect users' focus.",
      quiz: [
        {
          q: "Calling a technology a 'double-edged sword' means:",
          options: [
            "It is completely obsolete and useless.",
            "It brings significant benefits alongside serious drawbacks or risks.",
            "It costs twice as much as competing products.",
            "It only runs on dual-core processors."
          ],
          answer: 1,
          explanation: "A 'double-edged sword' has both favorable and unfavorable consequences."
        },
        {
          q: "In UX and software engineering, 'seamless integration' describes systems that:",
          options: [
            "Crash whenever two apps run together",
            "Work together smoothly without awkward glitches or manual steps",
            "Require users to restart their device hourly",
            "Lack any visual interface"
          ],
          answer: 1,
          explanation: "'Seamless' means smooth, continuous, and free of noticeable friction between components."
        },
        {
          q: "What is the primary business metric driving the 'attention economy'?",
          options: [
            "Encouraging users to log off quickly and read printed books",
            "Capturing and monetizing as much of the user's time and focus as possible",
            "Reducing server electricity usage",
            "Teaching open-source programming"
          ],
          answer: 1,
          explanation: "The 'attention economy' treats human attention as a scarce commodity to be captured and monetized through ads and engagement loops."
        },
        {
          q: "In 'Designing Beyond the Attention Economy', what concrete UX practices characterize humane software?",
          options: [
            "Calm defaults, transparent privacy settings, and tools that give users back their time",
            "Infinite scroll paired with variable-reward notification loops",
            "Autoplay feeds designed to fragment deep work and contemplation",
            "Removing offline modes so users must stay permanently connected"
          ],
          answer: 0,
          explanation: "The essay contrasts addictive variable-reward interfaces with humane design: calm defaults, transparent privacy, and respect for user focus."
        },
        {
          q: "Complete the product review: 'Starting the morning with offline scripture readings before opening Slack notifications has been a total ___ for my mental clarity.'",
          options: [
            "autoplay loop",
            "boilerplate",
            "variable reward",
            "game-changer"
          ],
          answer: 3,
          explanation: "A 'game-changer' is a habit, tool, or innovation that transforms an experience or outcome dramatically for the better."
        },
        {
          q: "Select the B2+/C1 sentence that evaluates everyday technology using a participial modifier and balanced register:",
          options: [
            "Engineered for seamless cloud synchronization, modern collaboration suites are a game-changer for remote teams, yet they become a double-edged sword without notification boundaries.",
            "Engineering for seamless sync, modern apps is a double-edged sword because game-changer.",
            "Seamless cloud sync is a double-edged sword, thereby game-changing attention economy.",
            "Having seamless synchronized, Slacksteals focus unless attention economy."
          ],
          answer: 0,
          explanation: "'Engineered for seamless cloud synchronization' is a well-anchored past participial modifier modifying 'modern collaboration suites', followed by a balanced concessive contrast."
        }
      ]
    }
  },
  {
    day: 40,
    phase: 3,
    isMilestone: false,
    title: "Giving Advice & Encouragement",
    subtitleEs: "Dar consejos y palabras de ánimo",
    quote: {
      en: "Anxiety is the greatest evil that can befall a soul except sin. God commands you to pray, but He forbids you to worry.",
      author: "St. Francis de Sales (Patron Saint of Journalists & Writers)",
      es: "Dios te manda orar, pero te prohíbe angustiarte. Ten paciencia con todos, pero sobre todo contigo mismo."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, I feel nervous about moderating my first bilingual panel next month. What do you think I should do?" },
      { speaker: "Ana", text: "First, take a breath—you're going to do wonderfully! If I were in your shoes, I'd practice the opening introductions out loud." },
      { speaker: "Fabi", text: "That makes sense. Should I memorize every word on my cards?" },
      { speaker: "Ana", text: "You shouldn't memorize full paragraphs because that can sound stiff. Have you considered using short bullet points instead?" },
      { speaker: "Fabi", text: "Why don't we rehearse the questions together this Sunday afternoon?" },
      { speaker: "Ana", text: "I'd love that! Remember St. Francis de Sales: be patient with yourself—one clear question at a time." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Giving Friendly Advice",
      anaVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/b2-listening",
      anaVideoLabel: "British Council B2 Listening: Mentoring & Constructive Feedback",
      youglishPhrase: "in your shoes"
    },
    fabi: {
      grammarTitle: "Friendly Advice: 'You should / shouldn't' & 'Why don't you...?'",
      grammarTip: "Use 'You should + base verb' (positive advice), 'You shouldn't + base verb' (things to avoid), and 'Why don't you / we + base verb?' for warm, encouraging suggestions.",
      vocab: [
        { term: "encourage", es: "animar / alentar", example: "Good sisters always encourage each other before a big challenge." },
        { term: "rehearse", es: "ensayar / practicar", example: "You should rehearse your interview questions out loud." },
        { term: "bullet points", es: "puntos clave / viñetas", example: "Short bullet points are easier to read than long paragraphs." },
        { term: "take a deep breath", es: "respirar profundo", example: "Before going on air, take a deep breath and smile." }
      ],
      reading: {
        title: "Advice from St. Francis de Sales",
        text: "St. Francis de Sales is the patron saint of journalists and writers because he published clear, gentle leaflets to explain faith with kindness. Whenever his friends felt anxious about difficult tasks, Francis gave practical, loving advice: 'Have patience with all things, but first of all with yourself.' Today, young reporters can follow three simple tips before a big interview. First, you should prepare short bullet points instead of reading a long script. Second, you shouldn't worry if your accent is not perfect—clarity and warmth matter most. Third, why don't you say a short prayer and take a deep breath before you begin?",
        glossary: [
          { word: "patron saint", es: "santo patrono" },
          { word: "leaflets", es: "folletos / hojas impresas" },
          { word: "script", es: "guion" }
        ]
      },
      speakingPrompts: [
        "Ana feels tired from staring at computer code all day. Give her three pieces of friendly advice using 'You should...', 'You shouldn't...', and 'Why don't you...?'.",
        "Share one encouraging sentence you tell yourself when you feel nervous speaking English."
      ],
      writingPrompt: "Imagine a young journalism student asks for your help before their first interview. Write 5–6 encouraging sentences using 'You should', 'You shouldn't', and 'Why don't you...?'.",
      quiz: [
        {
          q: "Choose the grammatically correct advice sentence:",
          options: [
            "You should to practice your questions out loud.",
            "You should practice your questions out loud.",
            "You should practicing your questions out loud.",
            "You are should practice your questions."
          ],
          answer: 1,
          explanation: "'Should' and 'shouldn't' are modal verbs followed directly by the base verb without 'to'."
        },
        {
          q: "Complete the friendly suggestion: 'Why don't ___ rehearse together after dinner?'",
          options: ["us", "we", "our", "to"],
          answer: 1,
          explanation: "'Why don't you / we + base verb?' uses the subject pronoun ('you' or 'we')."
        },
        {
          q: "Who is the Catholic patron saint of journalists and writers?",
          options: [
            "St. Francis de Sales",
            "St. Patrick",
            "St. Thomas More",
            "St. Cecilia"
          ],
          answer: 0,
          explanation: "St. Francis de Sales (1567–1622) was named patron saint of journalists and writers for his clear, charitable writing."
        },
        {
          q: "In today's dialogue, why does Ana advise Fabi NOT to memorize full paragraphs for her bilingual panel?",
          options: [
            "Because reading in English is not allowed at conferences",
            "Because audiences dislike prepared hosts",
            "Because memorized paragraphs can sound stiff, whereas short bullet points sound natural",
            "Because Fabi does not have index cards"
          ],
          answer: 2,
          explanation: "Ana le explica que memorizar párrafos enteros puede sonar rígido ('stiff') y le sugiere usar puntos clave breves ('short bullet points')."
        },
        {
          q: "Complete the encouraging tip: 'Right before your radio microphone goes live, ___ and smile warmly.'",
          options: [
            "memorize paragraphs",
            "worry a lot",
            "shout loudly",
            "take a deep breath"
          ],
          answer: 3,
          explanation: "'Take a deep breath' significa respirar profundo para calmar los nervios antes de hablar en público."
        },
        {
          q: "A junior reporter feels anxious about her accent. Choose the best advice using 'shouldn't':",
          options: [
            "You shouldn't worry if your accent isn't perfect—clarity and kindness matter most.",
            "You shouldn't to worry if your accent isn't perfect.",
            "You don't should worry about your accent.",
            "Why don't you shouldn't worry about your accent?"
          ],
          answer: 0,
          explanation: "Para aconsejar qué evitar, usamos 'You shouldn't + verbo base' ('You shouldn't worry...'), nunca 'shouldn't to' ni 'don't should'."
        }
      ]
    },
    ana: {
      grammarTitle: "Tactful & Empathetic Mentoring: 'If I Were in Your Shoes...', 'Have You Considered + -ing?'",
      grammarTip: "Direct 'You should' can sometimes sound prescriptive in English workplaces. Soften mentoring and peer code reviews with 'If I were in your shoes, I'd...', 'Have you considered + verb-ing?', and 'It might be worth + verb-ing'.",
      vocab: [
        { term: "if I were in your shoes", es: "si yo estuviera en tu lugar", example: "If I were in your shoes, I'd clarify the acceptance criteria before refactoring." },
        { term: "have you considered", es: "has considerado / te has planteado", example: "Have you considered breaking this pull request into two smaller commits?" },
        { term: "it might be worth", es: "podría valer la pena", example: "It might be worth running a load test before Friday's demo." },
        { term: "imposter syndrome", es: "síndrome del impostor", example: "Almost every developer and writer battles imposter syndrome when stepping up." }
      ],
      reading: {
        title: "The Art of Humane Code Reviews and Mentoring",
        text: "Technical excellence and emotional intelligence are frequently treated as separate tracks, yet the best senior engineers demonstrate both every single day—especially in code reviews and one-on-one mentoring. Blunt commands like 'You should rewrite this class' can trigger defensiveness or worsen a junior colleague's imposter syndrome. By contrast, framing suggestions collaboratively invites ownership and curiosity. Asking 'Have you considered extracting this validation logic into a helper function?' or offering 'It might be worth adding an integration test here so edge cases don't bite us later' communicates respect alongside high standards. When a teammate feels overwhelmed by an upcoming presentation or production bug, empathetic counsel—'If I were in your shoes, I'd tackle the smallest reproducible piece first'—lowers anxiety immediately. Echoing St. Francis de Sales, a spoonful of honey attracts far more hearts than a barrel of vinegar, even inside a GitHub pull request.",
        glossary: [
          { word: "blunt", es: "brusco / tajante" },
          { word: "defensiveness", es: "actitud defensiva" },
          { word: "reproducible", es: "reproducible (error que se puede replicar)" }
        ]
      },
      speakingChallenge: "Role-play mentoring a nervous junior developer who broke a staging build: reassure them against 'imposter syndrome' and offer two constructive steps using 'If I were in your shoes...', 'Have you considered + -ing?', and 'It might be worth + -ing'.",
      writingPrompt: "Rewrite three blunt code-review comments (e.g., 'Fix this slow query', 'Don't hardcode URLs', 'Split this giant file') into diplomatic, encouraging B2+/C1 mentoring feedback (90–120 words total).",
      quiz: [
        {
          q: "Which verb form follows 'Have you considered...' and 'It might be worth...'?",
          options: [
            "Base verb (explore)",
            "To-infinitive (to explore)",
            "Gerund / -ing form (exploring)",
            "Past participle (explored)"
          ],
          answer: 2,
          explanation: "Both 'consider' and 'be worth' are always followed by the '-ing' gerund form ('Have you considered caching...?', 'It might be worth testing...')."
        },
        {
          q: "Choose the standard subjunctive form for empathetic advice:",
          options: [
            "If I was in your shoes, I will ask for extra time.",
            "If I were in your shoes, I'd ask the product owner to prioritize the top two features.",
            "If I am in your shoes, I would asked for time.",
            "Were I in your shoes, I will asking."
          ],
          answer: 1,
          explanation: "In hypothetical advice, 'If I were in your shoes, I would (I'd) + base verb' is idiomatic and grammatically precise."
        },
        {
          q: "Why do senior engineers prefer 'Have you considered...?' over 'You must change this' in non-blocking reviews?",
          options: [
            "Because code quality does not matter",
            "Because collaborative phrasing fosters learning and psychological safety without lowering standards",
            "Because it hides security bugs from management",
            "Because English forbids modal verbs in writing"
          ],
          answer: 1,
          explanation: "Tactful phrasing maintains rigorous technical standards while encouraging ownership rather than defensiveness."
        },
        {
          q: "How does 'The Art of Humane Code Reviews and Mentoring' apply St. Francis de Sales's 'spoonful of honey' wisdom to software teams?",
          options: [
            "Engineers should approve buggy pull requests without commenting",
            "Managers should avoid setting acceptance criteria before refactoring",
            "Junior developers never need integration tests",
            "Empathetic, question-based feedback invites curiosity and ownership far better than blunt commands"
          ],
          answer: 3,
          explanation: "Just as honey attracts more hearts than vinegar, respectful mentoring questions ('Have you considered...?') uphold high standards without triggering defensiveness."
        },
        {
          q: "Complete the mentoring reflection: 'Even accomplished developers wrestle with ___ when stepping into a staff-engineer or public-speaking role.'",
          options: [
            "imposter syndrome",
            "helper functions",
            "acceptance criteria",
            "pull requests"
          ],
          answer: 0,
          explanation: "'Imposter syndrome' is the internal doubt that one's competence is undeserved despite clear evidence of skill."
        },
        {
          q: "Which rewrite best transforms the blunt PR comment 'Fix this slow query!' into diplomatic B2+/C1 mentoring register?",
          options: [
            "Have you considered to index this column? If I was in your shoes, I fix it.",
            "It might be worth indexing `user_id` here—have you considered checking the query execution plan for full-table scans?",
            "You should fixing this query because it might be worth to optimize.",
            "If I were in your shoes, I'd refactored this slow query yesterday."
          ],
          answer: 1,
          explanation: "Option B pairs 'It might be worth + -ing' ('indexing') and 'have you considered + -ing' ('checking') tactfully while pointing to concrete technical evidence."
        }
      ]
    }
  },
  {
    day: 41,
    phase: 3,
    isMilestone: false,
    title: "Agreeing & Disagreeing with Grace",
    subtitleEs: "Estar de acuerdo y discrepar con respeto y elegancia",
    quote: {
      en: "In essentials, unity; in doubtful matters, liberty; in all things, charity.",
      author: "Traditional Christian Maxim (quoted by Pope St. John XXIII in Ad Petri Cathedram)",
      es: "En lo esencial, unidad; en lo opinable, libertad; en todo, caridad."
    },
    dialogue: [
      { speaker: "Ana", text: "Fabi, some media analysts argue that printed newspapers will disappear completely within five years. Do you agree?" },
      { speaker: "Fabi", text: "I agree that digital news is growing fast, but I see it differently about print disappearing completely." },
      { speaker: "Ana", text: "Fair point! Why do you think print will survive?" },
      { speaker: "Fabi", text: "Because in my opinion, Sunday print editions help people read slowly without distractions, especially older readers and families." },
      { speaker: "Ana", text: "I see where you're coming from. That said, printing and delivery costs are rising steeply, so print might become a weekend luxury rather than a daily habit." },
      { speaker: "Fabi", text: "Yes, I totally agree with that! Daily digital updates plus thoughtful weekend print could work together." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learningenglish.voanews.com/",
      fabiVideoLabel: "VOA Learning English: Expressing Opinions & Polite Conversation",
      anaVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/b2-listening",
      anaVideoLabel: "British Council B2 Listening: Diplomatic Disagreement in Meetings",
      youglishPhrase: "fair point"
    },
    fabi: {
      grammarTitle: "Polite Opinions: 'I think... because...', 'I agree', 'I see it differently'",
      grammarTip: "In English, saying 'You are wrong!' sounds rude. Instead, validate and explain kindly: 'I agree with you about X', 'In my opinion, ... because ...', or 'That's true, although I see it differently because...'.",
      vocab: [
        { term: "in my opinion", es: "en mi opinión", example: "In my opinion, local radio is still vital for rural communities." },
        { term: "I see it differently", es: "yo lo veo de otra manera", example: "That is interesting, though I see it differently because people value print books." },
        { term: "point of view", es: "punto de vista", example: "A good journalist listens carefully to every point of view." },
        { term: "respectful", es: "respetuoso(a)", example: "We can disagree and still remain warm and respectful." }
      ],
      reading: {
        title: "Dialogue Instead of Shouting",
        text: "On many television debate shows today, guests interrupt each other and shout loudly to win attention. However, loud arguments rarely convince anyone or discover the truth. Good journalists practice a better way: respectful dialogue. When Fabi disagrees with a colleague during an editorial meeting, she listens completely first without interrupting. Next, she mentions one point she understands: 'I agree that short videos attract young viewers.' Then she adds her perspective calmly: 'However, I see it differently about cutting long articles, because deep stories build real understanding.' Speaking with charity earns respect and leads to wiser team decisions.",
        glossary: [
          { word: "interrupt", es: "interrumpir" },
          { word: "convince", es: "convencer" },
          { word: "perspective", es: "perspectiva / mirada" }
        ]
      },
      speakingPrompts: [
        "Respond politely to this opinion using 'I agree that..., but I see it differently because...': 'Paper books are useless now because everyone has a smartphone.'",
        "Share your opinion on studying early in the morning vs. late at night using 'In my opinion, ... because ...'."
      ],
      writingPrompt: "Write a short 5-sentence respectful response to the statement 'Social media is the best place to read news,' including one point you agree with and one reason you see it differently.",
      quiz: [
        {
          q: "Which phrase is the politest way to disagree in an English conversation?",
          options: [
            "No, that is a terrible idea!",
            "You don't understand anything.",
            "That's an interesting point, though I see it differently because...",
            "Stop talking right now."
          ],
          answer: 2,
          explanation: "Acknowledging the other person's point before saying 'I see it differently because...' keeps dialogue respectful and constructive."
        },
        {
          q: "Spot the common Spanish-to-English mistake and choose the CORRECT English sentence:",
          options: [
            "I am agree with you.",
            "I agree with you.",
            "I have agree with you.",
            "I am agreeing to your."
          ],
          answer: 1,
          explanation: "'Agree' is a regular verb in English, NOT an adjective—always say 'I agree' (never 'I am agree')."
        },
        {
          q: "Complete: '___ my opinion, listening carefully is a journalist's greatest strength.'",
          options: ["On", "In", "At", "For"],
          answer: 1,
          explanation: "The standard prepositional phrase is 'In my opinion'."
        },
        {
          q: "In today's dialogue, why does Fabi believe Sunday printed newspapers will survive?",
          options: [
            "Because Sunday print editions help families and older readers read slowly without distractions",
            "Because printing paper and delivery trucks are becoming completely free",
            "Because nobody under forty owns a smartphone anymore",
            "Because digital news websites are closing next month"
          ],
          answer: 0,
          explanation: "Fabi explica en el diálogo que las ediciones impresas dominicales ayudan a leer con calma y sin distracciones, especialmente en familia."
        },
        {
          q: "Complete the journalism sentence: 'When covering a community debate, an honest reporter listens carefully to every ___.'",
          options: ["shouting", "luxury", "delivery", "point of view"],
          answer: 3,
          explanation: "'Point of view' significa punto de vista o perspectiva; escuchar cada postura con respeto es esencial en el periodismo."
        },
        {
          q: "During an editorial meeting, a colleague says long articles are useless. Choose the most respectful A2 response:",
          options: [
            "You are wrong! Short videos are terrible for journalism.",
            "I am agree that videos are fast, but you don't know news.",
            "I agree that short videos attract viewers, although I see it differently about long articles because deep stories build real understanding.",
            "In on my opinion, we never listen to your idea."
          ],
          answer: 2,
          explanation: "Primero validamos un punto verdadero ('I agree that...') y luego discrepamos con amabilidad y una razón clara ('although I see it differently... because...')."
        }
      ]
    },
    ana: {
      grammarTitle: "Diplomatic Pushback & Concession ('I See Where You're Coming From; That Said...')",
      grammarTip: "Master C1 workplace diplomacy with a 3-step cushion: (1) Validate ('I see where you're coming from' / 'Fair point on the timeline'), (2) Pivot ('That said,...' / 'By the same token, though,...'), (3) Evidence-based counterproposal.",
      vocab: [
        { term: "I see where you're coming from", es: "entiendo tu punto / veo por dónde vas", example: "I see where you're coming from on speed; that said, skipping encryption is too risky." },
        { term: "fair point, though", es: "buen punto, aunque...", example: "Fair point, though migrating databases mid-quarter could delay our core release." },
        { term: "that said", es: "dicho esto / sin embargo", example: "Cloud functions scale effortlessly; that said, cold-start latency may affect checkout." },
        { term: "push back", es: "objetar con argumentos / poner límites razonados", example: "Engineers need diplomatic ways to push back against unrealistic deadlines." }
      ],
      reading: {
        title: "Disagreeing Without Being Disagreeable in Tech",
        text: "Healthy engineering teams do not avoid disagreement; in fact, rigorous architectural debate is essential to preventing costly design flaws. The real differentiator between toxic teams and high-trust ones lies in *how* colleagues push back. Dismissing an idea bluntly shuts down collaboration, whereas overly timid silence allows flawed assumptions to reach production unchallenged. Mastering C1 diplomatic language equips you to thread that needle gracefully. Opening with 'I see where you're coming from regarding time-to-market' signals genuine listening rather than ego. Pivoting with 'That said, our current authentication layer wasn't built for multi-tenant traffic' shifts focus from personal clash to shared objective evidence. Guided by the timeless Christian maxim—unity in essentials, liberty in open questions, charity in all things—charity in professional debate never means hiding the truth; it means defending truth and sound engineering while honoring the dignity of the colleague across the table.",
        glossary: [
          { word: "thread that needle", es: "lograr un equilibrio delicado y preciso" },
          { word: "multi-tenant", es: "multiusuario / multiinquilino (arquitectura SaaS)" },
          { word: "unchallenged", es: "sin cuestionar" }
        ]
      },
      speakingChallenge: "Practice a 60-second diplomatic pushback against a stakeholder who wants to launch an AI chatbot without human moderation tomorrow: use 'I see where you're coming from', 'fair point, though', and 'that said'.",
      writingPrompt: "Write a 100–130 word Slack or email reply politely pushing back against a proposal to cancel automated testing to ship two days earlier, proposing a balanced alternative.",
      quiz: [
        {
          q: "What communicative function does 'I see where you're coming from; that said,...' serve?",
          options: [
            "Total, unconditional surrender to the other person's plan",
            "Validating the speaker's perspective before introducing a reasoned caveat or counterargument",
            "Asking someone which city they traveled from",
            "Ending a meeting abruptly"
          ],
          answer: 1,
          explanation: "It acknowledges the logic or motivation behind a colleague's view before pivoting ('that said') to an important concern."
        },
        {
          q: "In workplace English, to 'push back' against an unrealistic scope request means:",
          options: [
            "To physically shove a desk backward",
            "To object constructively with evidence and propose realistic boundaries",
            "To quit your job without notice",
            "To deploy untested code secretly"
          ],
          answer: 1,
          explanation: "'Push back' means offering reasoned resistance or negotiating more realistic terms."
        },
        {
          q: "Choose the most natural C1 response in an architecture review:",
          options: [
            "I am agree with your diagram, however no.",
            "Fair point on keeping costs low; that said, single-region hosting leaves us vulnerable to outages.",
            "You are completely wrong, although fair point.",
            "That said I see where you coming, costs are low."
          ],
          answer: 1,
          explanation: "Option B uses 'Fair point on...; that said,...' idiomatically and persuasively."
        },
        {
          q: "In 'Disagreeing Without Being Disagreeable in Tech', what delicate balance does the idiom 'thread that needle' describe?",
          options: [
            "Writing multi-threaded C++ code without using mutex locks",
            "Avoiding all architectural debates so meetings end in five minutes",
            "Speaking up with objective evidence without either shutting colleagues down bluntly or staying timidly silent",
            "Letting flawed assumptions reach production so teammates learn the hard way"
          ],
          answer: 2,
          explanation: "'Threading that needle' refers to navigating deftly between blunt dismissal (which kills trust) and passive silence (which ships design flaws)."
        },
        {
          q: "Complete the technical trade-off statement: 'Serverless functions eliminate idle compute costs; ___, cold-start latency may degrade our real-time checkout flow.'",
          options: [
            "that said",
            "in essentials",
            "unchallenged",
            "I am agree"
          ],
          answer: 0,
          explanation: "'That said' (or 'that being said') is an idiomatic C1 discourse pivot introducing an important qualification after a true statement."
        },
        {
          q: "Which Slack reply best executes the 3-step diplomatic pushback cushion (Validate -> Pivot -> Evidence-based counterproposal)?",
          options: [
            "Skipping QA tests is reckless, so I refuse to deploy your branch on Friday.",
            "That said, I see where you're coming from, so let's skip all automated tests.",
            "Fair point, though I am agree that shipping two days early is impossible.",
            "I see where you're coming from on hitting Friday's demo; that said, bypassing integration tests risks payment regressions—what if we ship the core flow tomorrow and flag beta features?"
          ],
          answer: 3,
          explanation: "Option D validates the stakeholder's goal ('I see where you're coming from...'), pivots cleanly ('that said,...'), and offers a constructive alternative."
        }
      ]
    }
  },
  {
    day: 42,
    phase: 3,
    isMilestone: false,
    title: "What If...? Possibilities & Hypotheses",
    subtitleEs: "¿Qué pasaría si...? Posibilidades e hipótesis",
    quote: {
      en: "Start by doing what's necessary; then do what's possible; and suddenly you are doing the impossible.",
      author: "Attributed to St. Francis of Assisi",
      es: "Empieza haciendo lo necesario, luego lo que es posible, y de pronto estarás haciendo lo imposible."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, if our bilingual magazine grows this year, we will invite guest writers from other parishes!" },
      { speaker: "Ana", text: "Definitely! Provided that we keep a consistent monthly schedule, our readership will grow organically." },
      { speaker: "Fabi", text: "And what if it rains on Saturday during my outdoor interview at the plaza?" },
      { speaker: "Ana", text: "If it rains, you can record inside the parish hall—the acoustics there are actually cleaner." },
      { speaker: "Fabi", text: "Good backup plan! Sometimes I wonder what would happen if we had twenty-eight hours in every day." },
      { speaker: "Ana", text: "Haha! Honestly, if I had four extra hours a day, I'd probably still fill two of them tinkering with side projects—unless you dragged me out for coffee!" }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Plans & Backup Plans",
      anaVideoUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      anaVideoLabel: "BBC 6 Minute English: Hypothetical Scenarios & Future Tech",
      youglishPhrase: "provided that"
    },
    fabi: {
      grammarTitle: "First Conditional: Real Future Possibilities ('If + Present, ... will / can + Verb')",
      grammarTip: "For real possibilities in the future, use Present Simple after 'if', and 'will / can' in the result clause: 'If I finish my article early, I will help you cook dinner.' (Never put 'will' right after 'if'!).",
      vocab: [
        { term: "backup plan", es: "plan de respaldo / plan B", example: "Good reporters always carry a backup plan for outdoor events." },
        { term: "if it rains", es: "si llueve", example: "If it rains tomorrow, we will move the interview indoors." },
        { term: "on time", es: "a tiempo / puntual", example: "If the guest arrives on time, we will finish recording before noon." },
        { term: "consistent", es: "constante", example: "If we stay consistent every day, our English will improve quickly." }
      ],
      reading: {
        title: "Always Carry a Plan B",
        text: "Outdoor journalism is exciting, but things rarely go 100% according to schedule. Before Fabi leaves home for an interview, she always prepares a calm backup plan using 'if... will' thinking. If traffic is heavy on the main avenue, she will take the metro instead so she arrives on time. If her phone battery gets low, she will plug in a small portable charger from her backpack. And if the plaza becomes noisy with music or rain, she will invite her guest into a quiet library room nearby. Having a backup plan removes stress and lets Fabi focus warmly on her guest's story.",
        glossary: [
          { word: "portable charger", es: "cargador portátil" },
          { word: "indoors", es: "bajo techo / adentro" },
          { word: "removes stress", es: "elimina el estrés" }
        ]
      },
      speakingPrompts: [
        "Complete three real possibilities out loud: 'If I have free time this Saturday, I will...', 'If it rains this weekend, I will...', and 'If I practice English every day, I will...'.",
        "Tell Ana your backup plan if the internet goes down before an online interview."
      ],
      writingPrompt: "Write 5 First Conditional sentences ('If + present, ... will/can ...') about your weekend plans, journalism backup plans, and English learning goals.",
      quiz: [
        {
          q: "Choose the grammatically correct First Conditional sentence:",
          options: [
            "If she will finish early, she calls her sister.",
            "If she finishes early, she will call her sister.",
            "If she finish early, she will calling her sister.",
            "If she finished early, she will calls her sister."
          ],
          answer: 1,
          explanation: "In the First Conditional, the 'if'-clause takes Present Simple ('If she finishes'), and the main clause takes 'will + base verb' ('she will call')."
        },
        {
          q: "What is a 'backup plan'?",
          options: [
            "An alternative plan ready in case the first plan runs into a problem",
            "Driving a car in reverse",
            "Cancelling all your goals forever",
            "Writing a story about the past"
          ],
          answer: 0,
          explanation: "A 'backup plan' (Plan B) prepares you calmly for unexpected obstacles like rain or technical issues."
        },
        {
          q: "Complete: 'If my recorder stops working, I ___ take notes in my paper notebook.'",
          options: ["would had", "will", "am", "going"],
          answer: 1,
          explanation: "'Will + base verb' (or 'can + base verb') completes a real First Conditional result."
        },
        {
          q: "According to 'Always Carry a Plan B', what will Fabi do if traffic is heavy on the main avenue?",
          options: [
            "Cancel the interview and stay home",
            "Wait on the highway for three hours",
            "Ask her guest to walk across the city",
            "Take the metro instead so she arrives on time"
          ],
          answer: 3,
          explanation: "La lectura dice que si hay mucho tráfico en la avenida principal, Fabi tomará el metro para llegar puntual ('arrive on time')."
        },
        {
          q: "Choose the best vocabulary word: 'If we stay ___ with twenty minutes of practice every day, our English will grow steadily.'",
          options: ["noisy", "heavy", "consistent", "indoors"],
          answer: 2,
          explanation: "'Consistent' significa constante o perseverante en un hábito diario."
        },
        {
          q: "Your co-host worries about rain before Saturday's outdoor plaza interview. Choose the best First Conditional response:",
          options: [
            "If it rains on Saturday, we can record inside the quiet parish hall.",
            "If it will rain on Saturday, we record inside the parish hall.",
            "If it rains on Saturday, we would recorded inside the hall.",
            "If it raining on Saturday, we will to move indoors."
          ],
          answer: 0,
          explanation: "En el First Conditional usamos Present Simple después de 'if' ('If it rains') y 'will' o 'can + verbo base' en el resultado ('we can record')."
        }
      ]
    },
    ana: {
      grammarTitle: "Advanced Conditionals: 'Provided That', 'Unless', 2nd, 3rd & Mixed Conditionals",
      grammarTip: "Go beyond basic 'if': use 'provided that / as long as' for strict prerequisites, 'unless' ('if not'), 2nd Conditional ('If we had..., we'd...') for hypothetical present scenarios, and 3rd/Mixed ('If we hadn't automated testing last year, we'd be drowning in bugs today').",
      vocab: [
        { term: "provided that", es: "siempre y cuando / a condición de que", example: "We can hit Friday's release date, provided that the API specs don't change again." },
        { term: "unless", es: "a menos que", example: "Legacy code rarely improves unless teams allocate dedicated refactoring time." },
        { term: "in retrospect", es: "en retrospectiva / mirando atrás", example: "In retrospect, if we had documented the schema earlier, onboarding would have been effortless." },
        { term: "contingency", es: "contingencia / plan ante imprevistos", example: "Every production deployment requires a rollback contingency in case latency spikes." }
      ],
      reading: {
        title: "Risk Modeling, Post-Mortems, and Grace Under Pressure",
        text: "Conditionals are the grammatical backbone of robust engineering architecture and blame-free post-mortems. Before launching a distributed cloud system, architects establish strict operational prerequisites: 'The migration will succeed seamlessly, provided that database replicas stay synchronized and unless unexpected schema locks occur during peak hours.' Hypothetical Second Conditionals allow engineering teams to stress-test disaster recovery calmly without panic: 'If our primary cloud region went offline during a major holiday sale, how fast would automated failover kick in?' Equally vital is how leaders use Third and Mixed Conditionals in retrospect. After a production outage, immature workplace cultures hunt for a convenient scapegoat, whereas healthy engineering cultures examine systemic causes with intellectual humility: 'If our staging environment had mirrored real production data volumes, we would have caught that memory leak early—and our on-call engineer wouldn't be exhausted right now.' Treating past mistakes as learning catalysts rather than personal failures reflects both sound systems engineering and genuine Christian charity.",
        glossary: [
          { word: "blame-free post-mortem", es: "análisis post-incidente centrado en aprender sin buscar culpables" },
          { word: "failover", es: "conmutación por error (paso automático a un servidor de respaldo)" },
          { word: "scapegoat", es: "chivo expiatorio" }
        ]
      },
      speakingChallenge: "Deliver a 60–90 second reflection on a past technical or academic project: include one prerequisite for future projects ('provided that' / 'unless') and one retrospective lesson using a 3rd or Mixed Conditional ('If we had/hadn't..., we would/wouldn't...').",
      writingPrompt: "Write a 110–140 word blame-free post-mortem summary or project risk note containing one 'provided that' sentence, one 'unless' sentence, and one 3rd or Mixed Conditional.",
      quiz: [
        {
          q: "Choose the accurate Mixed Conditional sentence (past action affecting present reality):",
          options: [
            "If we had modularized the codebase last year, adding this feature wouldn't be so painful today.",
            "If we modularized the codebase last year, adding this feature wouldn't have been painful today.",
            "If we would have modularized last year, it isn't painful today.",
            "Provided that we had modularized last year, it won't be painful."
          ],
          answer: 0,
          explanation: "'If + Past Perfect (had modularized)' paired with 'would/wouldn't + base verb (wouldn't be ... today)' connects an unreal past condition to its present consequence."
        },
        {
          q: "Which sentence means the exact same thing as: 'We won't deploy tonight if QA doesn't sign off'?",
          options: [
            "We won't deploy tonight provided that QA signs off.",
            "We won't deploy tonight unless QA signs off.",
            "We will deploy tonight unless QA signs off.",
            "In retrospect, QA signed off."
          ],
          answer: 1,
          explanation: "'Unless' means 'if ... not' ('if QA doesn't sign off' = 'unless QA signs off')."
        },
        {
          q: "What does 'provided that' emphasize compared to a casual 'if'?",
          options: [
            "An impossible fantasy",
            "A firm condition or prerequisite required for the outcome to happen",
            "A regret about the distant past",
            "An unconditional guarantee"
          ],
          answer: 1,
          explanation: "'Provided that' (or 'providing that') introduces a necessary stipulation or condition ('siempre y cuando')."
        },
        {
          q: "In 'Risk Modeling, Post-Mortems, and Grace Under Pressure', how do healthy engineering cultures respond after a production outage?",
          options: [
            "They hunt for a convenient scapegoat to blame publicly",
            "They delete staging environments to save cloud costs",
            "They examine systemic causes with intellectual humility rather than treating mistakes as personal attacks",
            "They forbid developers from writing retrospective conditionals"
          ],
          answer: 2,
          explanation: "The passage contrasts immature scapegoating with blame-free post-mortems that analyze systemic gaps (like staging data parity) constructively."
        },
        {
          q: "Complete the deployment checklist item: 'Every database schema migration must include an automated rollback ___ in case write latency spikes.'",
          options: [
            "scapegoat",
            "retrospect",
            "holiday sale",
            "contingency"
          ],
          answer: 3,
          explanation: "A 'contingency' is a prepared provision or fallback plan for an unforeseen event or technical failure."
        },
        {
          q: "Select the formal C1 inverted Third Conditional suitable for a written engineering post-mortem:",
          options: [
            "Would our staging cluster mirror production traffic, we had caught the memory leak early.",
            "Unless we had mirrored production traffic, we caught the memory leak yesterday.",
            "Had our staging cluster mirrored real production traffic volumes, we would have caught that memory leak prior to launch.",
            "Provided that we had mirrored traffic last month, we will catch the leak yesterday."
          ],
          answer: 2,
          explanation: "In C1 formal prose, 'If our staging cluster had mirrored...' can be inverted to 'Had our staging cluster mirrored..., we would have caught...'."
        }
      ]
    }
  },
  {
    day: 43,
    phase: 3,
    isMilestone: false,
    title: "Reading & Culture Day: Everyday Ethical Dilemmas",
    subtitleEs: "Día de lectura y cultura: Dilemas éticos en la vida profesional",
    quote: {
      en: "Whoever is faithful in a very little is faithful also in much.",
      author: "Luke 16:10",
      es: "El que es fiel en lo muy poco, es fiel también en lo mucho."
    },
    dialogue: [
      { speaker: "Fabi", text: "Ana, today's journalism case study really made me think: an editor asked a young reporter to publish an unverified rumor just to get clicks!" },
      { speaker: "Ana", text: "Oof, that's tough when you're junior. Whoever leaked that rumor must have wanted quick attention, not accuracy." },
      { speaker: "Fabi", text: "Exactly! The reporter refused politely and waited two hours to verify the facts—and the rumor turned out to be completely false!" },
      { speaker: "Ana", text: "Thank goodness she stood her ground! If they had published it, they would have damaged an innocent person's reputation." },
      { speaker: "Fabi", text: "Do software engineers face similar ethical dilemmas at work?" },
      { speaker: "Ana", text: "All the time—like dark patterns that trick users into sharing data, or hiding a known bug before a demo. Integrity in small choices builds character for big ones." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://www.vaticannews.va/en.html",
      fabiVideoLabel: "Vatican News in English: Ethics, Truth & Everyday Integrity",
      anaVideoUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      anaVideoLabel: "BBC 6 Minute English: Workplace Ethics & Tricky Decisions",
      youglishPhrase: "stood her ground"
    },
    fabi: {
      grammarTitle: "Reading Comprehension: Evaluating Right Choices ('Should', 'Because', 'Instead of')",
      grammarTip: "When analyzing a real-life story or ethical dilemma, explain choices clearly using 'Instead of + verb-ing, she...' ('Instead of rushing, she checked the truth') and 'She did the right thing because...'.",
      vocab: [
        { term: "rumor", es: "rumor", example: "An honest newspaper never prints an unverified rumor as fact." },
        { term: "reputation", es: "reputación / buen nombre", example: "False news can hurt a family's reputation deeply." },
        { term: "integrity", es: "integridad / rectitud", example: "Integrity means doing the right thing even when nobody is watching." },
        { term: "verify", es: "verificar / comprobar", example: "She called two official sources to verify the story." }
      ],
      reading: {
        title: "Clicks or Conscience? A Newsroom Dilemma",
        text: "Clara is a young reporter at a local digital newspaper. One Tuesday morning, a sensational rumor about a school principal appeared on social media. Clara's boss said quickly, 'Post it right now! If we wait, other websites will get thousands of clicks!' Clara felt nervous, but she remembered her promise to protect truth. Instead of copying the rumor, she asked calmly for thirty minutes to verify the facts. When she called the school and the police desk, she discovered the rumor was completely false. By choosing integrity over clicks, Clara protected an innocent teacher's reputation and saved her newspaper from shame.",
        glossary: [
          { word: "sensational", es: "sensacionalista / escandaloso" },
          { word: "clicks", es: "clics / visitas en internet" },
          { word: "innocent", es: "inocente" }
        ]
      },
      speakingPrompts: [
        "Retell Clara's story in 4 simple sentences: What did her boss want? What did Clara do instead? What happened at the end?",
        "Why is protecting a person's good name (reputation) important in Catholic values and journalism?"
      ],
      writingPrompt: "Write 5–6 sentences answering: What would you say politely to an editor who wants you to publish a rumor without checking the facts?",
      quiz: [
        {
          q: "Why did Clara ask for thirty minutes before publishing?",
          options: [
            "Because she wanted to go out for lunch",
            "Because she wanted to verify the facts and protect an innocent person's reputation",
            "Because her computer keyboard was broken",
            "Because she forgot the website password"
          ],
          answer: 1,
          explanation: "Clara refused to publish an unverified rumor and called official sources to verify the truth."
        },
        {
          q: "Choose the correct sentence structure with 'instead of':",
          options: [
            "Instead of copy the rumor, she checked the facts.",
            "Instead of copying the rumor, she checked the facts.",
            "Instead copying the rumor, she to check facts.",
            "Instead of to copy the rumor, she checked."
          ],
          answer: 1,
          explanation: "Prepositions like 'of' ('instead of') are always followed by a noun or the '-ing' form of a verb ('copying')."
        },
        {
          q: "What does 'integrity' mean?",
          options: [
            "Doing what is honest and morally right, even under pressure",
            "Getting the highest number of internet clicks at any cost",
            "Agreeing with everything without thinking",
            "Working without a schedule"
          ],
          answer: 0,
          explanation: "'Integrity' is steadfast adherence to honesty, truth, and moral principles."
        },
        {
          q: "In 'Clicks or Conscience? A Newsroom Dilemma', whom did Clara call to check whether the rumor about the principal was true?",
          options: [
            "Two celebrity bloggers on social media",
            "A rival website editor",
            "The school and the police desk",
            "Nobody—she just waited quietly at her desk"
          ],
          answer: 2,
          explanation: "La lectura indica que Clara llamó a la escuela y a la oficina de policía ('the school and the police desk') y comprobó que el rumor era totalmente falso."
        },
        {
          q: "Complete the sentence with the right vocabulary word: 'Publishing a false story online can seriously hurt an innocent family's ___.'",
          options: ["schedule", "clicks", "keyboard", "reputation"],
          answer: 3,
          explanation: "'Reputation' significa reputación o buen nombre, algo que el periodismo ético siempre debe proteger."
        },
        {
          q: "An editor asks you to post an unverified rumor immediately. Choose the best professional response using 'instead of' and 'should':",
          options: [
            "Instead of posting an unverified rumor now, we should call two official sources first because truth protects our readers.",
            "Instead of post a rumor, we should to call two sources.",
            "Instead posting rumors, we are should verify first.",
            "We should posting it fast instead of to verify."
          ],
          answer: 0,
          explanation: "'Instead of + verbo con -ing' ('Instead of posting') seguido de 'we should + verbo base' ('we should call') y 'because' expresa una postura ética clara y profesional."
        }
      ]
    },
    ana: {
      grammarTitle: "Past Modals of Deduction & Ethical Critique ('Must Have', 'Should Have', 'Could Have')",
      grammarTip: "Analyze past incidents with precision: 'must have + past participle' (strong logical deduction about the past), 'might/could have + p.p.' (possibility), and 'should(n't) have + p.p.' (evaluating past moral or technical judgment).",
      vocab: [
        { term: "stand one's ground", es: "mantenerse firme en sus principios", example: "She stood her ground politely when pressured to hide the security vulnerability." },
        { term: "dark patterns", es: "patrones oscuros (interfaces engañosas)", example: "Ethical developers push back against dark patterns that trick users into hidden fees." },
        { term: "cut corners", es: "tomar atajos bajando la calidad o la ética", example: "Whoever wrote this authentication module must have cut corners under deadline pressure." },
        { term: "transparent", es: "transparente / honesto", example: "Management should have been transparent with users as soon as the data breach surfaced." }
      ],
      reading: {
        title: "Fidelity in Small Lines of Code",
        text: "Rarely do major corporate scandals begin with someone waking up determined to commit fraud; almost always, they begin when ordinary professionals quietly cut corners on small decisions. Consider two subtle dilemmas common in software companies: coding 'dark patterns' that make cancelling a subscription deliberately confusing, or concealing a known edge-case bug during a client demo to close a quarterly contract. Looking back at famous tech failures, investigators often note that engineers inside the room *must have noticed* the warning signs early on, and leadership *should have prioritized* user safety over short-term optics. Gospel wisdom captures this reality in a single sentence: 'Whoever is faithful in a very little is faithful also in much.' Standing one's ground does not require theatrical confrontation. Often, quiet moral courage looks like documenting risks transparently in writing, proposing an honest user-flow alternative, and remembering that our conscience is never part of an employer's intellectual property.",
        glossary: [
          { word: "concealing", es: "ocultando" },
          { word: "short-term optics", es: "apariencias a corto plazo" },
          { word: "moral courage", es: "valentía moral" }
        ]
      },
      speakingChallenge: "Analyze an ethical workplace dilemma (such as dark patterns in UX or hiding a bug before launch) for 60–90 seconds using 'must have + p.p.', 'should have + p.p.', 'cut corners', and 'stand one's ground'.",
      writingPrompt: "Write a 110–140 word case-study reflection evaluating a fictional company that delayed disclosing a user-privacy bug for three months: use 'must have', 'should have', and 'transparent'.",
      quiz: [
        {
          q: "What is the exact difference between 'must have known' and 'should have known'?",
          options: [
            "They have the exact same meaning.",
            "'Must have known' expresses strong logical certainty that they knew; 'should have known' criticizes a failure of responsibility to know.",
            "'Must have known' refers to next week; 'should have known' refers to yesterday.",
            "Both are grammatically incorrect."
          ],
          answer: 1,
          explanation: "'Must have + p.p.' makes a logical deduction about what happened; 'should have + p.p.' evaluates what was morally or professionally expected."
        },
        {
          q: "In UX design, what are 'dark patterns'?",
          options: [
            "Dark-mode color themes that save OLED battery life",
            "Deceptive interface designs crafted to trick users into actions they didn't intend (like hidden charges or data sharing)",
            "Encrypted backend databases",
            "Nighttime coding sprints"
          ],
          answer: 1,
          explanation: "'Dark patterns' are manipulative UI/UX tricks—distinct from 'dark mode'!"
        },
        {
          q: "What does the idiom 'cut corners' mean?",
          options: [
            "To crop a rectangular photo into a circle",
            "To skip important steps, rules, or quality standards in order to save time or money",
            "To streamline redundant meetings ethically",
            "To refactor legacy code thoroughly"
          ],
          answer: 1,
          explanation: "'Cut corners' always carries a negative connotation of sacrificing safety, quality, or ethics for speed/cost."
        },
        {
          q: "According to 'Fidelity in Small Lines of Code', what does quiet moral courage usually look like in a software company?",
          options: [
            "Documenting risks transparently in writing and proposing an honest user-flow alternative",
            "Staging a loud theatrical confrontation during a client demo",
            "Concealing edge-case bugs until after the quarterly contract is signed",
            "Treating personal conscience as part of the employer's intellectual property"
          ],
          answer: 0,
          explanation: "The essay emphasizes calm fidelity: documenting risks transparently, offering ethical UX alternatives, and guarding one's conscience."
        },
        {
          q: "Complete the case-study sentence: 'When pressured to hide a billing dark pattern, the UX lead politely ___ and presented a clear opt-in design.'",
          options: [
            "cut corners",
            "concealed optics",
            "stood her ground",
            "leaked rumors"
          ],
          answer: 2,
          explanation: "'Stood her ground' (from 'stand one's ground') means holding firm to ethical or technical principles under pressure."
        },
        {
          q: "Select the sentence that uses C1 past modals ('must have' / 'should have') with exact logical and ethical precision:",
          options: [
            "Whoever hardcoded those API keys must had cut corners, so leadership should disclosed the breach earlier.",
            "Internal logs prove the vendor must have detected the breach in May; ethically, they should have been transparent with affected users immediately.",
            "The vendor should have detect the leak in May, and hackers must to have exploited an unpatched endpoint.",
            "Management could had been transparent, whereas engineers must have standing their ground tomorrow."
          ],
          answer: 1,
          explanation: "'Must have detected' expresses evidence-based deduction about a past event, while 'should have been transparent' evaluates unfulfilled moral obligation."
        }
      ]
    }
  },
  {
    day: 44,
    phase: 3,
    isMilestone: false,
    title: "Role-Play 6: The Live Podcast Interview",
    subtitleEs: "Role-Play 6: La entrevista de pódcast en vivo",
    quote: {
      en: "Speak the truth in love.",
      author: "Ephesians 4:15",
      es: "Vivamos según la verdad en el amor."
    },
    dialogue: [
      { speaker: "Fabi", text: "Welcome to the 'Luz & Voz' podcast! Today our special guest is software engineer Ana. Ana, thanks for joining us!" },
      { speaker: "Ana", text: "Thanks so much for having me, Fabi—it's an absolute pleasure to be on the show." },
      { speaker: "Fabi", text: "First question: why did you choose computer science, and what do you love most about your work?" },
      { speaker: "Ana", text: "At first I loved solving logical puzzles, but over time I realized code is really about building tools that make people's lives easier." },
      { speaker: "Fabi", text: "That's inspiring! Follow-up question: what advice would you give to young Catholic women who want to study technology?" },
      { speaker: "Ana", text: "Don't let imposter syndrome hold you back! Your ethical compass and empathy aren't distractions from tech—they're hands down what the industry needs most." }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learningenglish.voanews.com/",
      fabiVideoLabel: "VOA Learning English: Interviewing Guests & Follow-Up Questions",
      anaVideoUrl: "https://www.vaticannews.va/en/podcast.html",
      anaVideoLabel: "Vatican News Podcast: Engaging Interviews on Faith & Culture",
      youglishPhrase: "thanks for having me"
    },
    fabi: {
      grammarTitle: "Journalist Interview Toolkit: Open Questions & Natural Follow-Ups",
      grammarTip: "Great interviewers avoid yes/no traps! Open with 'What inspired you to...?', 'How do you handle...?', 'What advice would you give to...?', and bridge smoothly with 'That's fascinating! Could you tell our listeners more about...?'",
      vocab: [
        { term: "host", es: "anfitrión(a) / presentador(a)", example: "Fabi is the warm and prepared host of today's podcast episode." },
        { term: "guest", es: "invitado(a)", example: "A good host makes every guest feel comfortable and heard." },
        { term: "follow-up question", es: "pregunta de seguimiento / repregunta", example: "Listening closely helps you ask a natural follow-up question." },
        { term: "listeners", es: "oyentes", example: "Thank you to all our listeners for tuning in today!" }
      ],
      reading: {
        title: "Secrets of a Memorable Radio Interview",
        text: "As a journalism graduate, Fabi knows that a great podcast interview feels like a warm conversation, not a police interrogation! Before recording, a professional host researches her guest and writes six open-ended questions starting with 'How,' 'Why,' or 'What.' During the live recording, listening is even more important than reading the question list. When the guest shares an interesting personal memory, Fabi smiles, reacts naturally—'That is so inspiring!'—and asks a short follow-up question. Finally, she ends by asking for one hopeful message for the listeners and thanking her guest warmly by name.",
        glossary: [
          { word: "interrogation", es: "interrogatorio" },
          { word: "open-ended questions", es: "preguntas abiertas (que invitan a explayarse)" },
          { word: "tuning in", es: "sintonizar / escuchar el programa" }
        ]
      },
      speakingPrompts: [
        "LIVE PODCAST ROUND 1 (Fabi = Host, Ana = Tech Guest): Welcome your listeners, introduce Ana, and ask her 6 open questions (her career start, a tough deadline, AI ethics, work-life balance, faith at work, and advice for students)!",
        "LIVE PODCAST ROUND 2 (Switch roles! Ana interviews Fabi): Answer Ana's interview questions about why you studied journalism, a meaningful story you wrote, and your dream project."
      ],
      writingPrompt: "Write your 6-question podcast script (including a 2-sentence welcome intro, 6 open questions for Ana, and a warm closing thank-you to listeners).",
      quiz: [
        {
          q: "Which question is the strongest OPEN-ENDED interview question?",
          options: [
            "Are you a software engineer?",
            "Do you work on Mondays?",
            "What inspired you to study computer science, and how has your view of tech changed?",
            "Is coding hard?"
          ],
          answer: 2,
          explanation: "Open-ended questions starting with 'What inspired...' or 'How has...' invite rich stories rather than one-word 'yes/no' answers."
        },
        {
          q: "What is a 'follow-up question'?",
          options: [
            "A question connected directly to something interesting the guest just said",
            "Turning off the microphone at the end",
            "Reading the weather forecast",
            "Interrupting before the guest finishes their first sentence"
          ],
          answer: 0,
          explanation: "A 'follow-up question' digs deeper into an answer the guest just gave, proving active listening."
        },
        {
          q: "Choose the natural phrase to welcome a guest to your podcast:",
          options: [
            "Explain yourself right now, Ana!",
            "Welcome to the show, Ana! Thanks so much for joining us today.",
            "Goodbye to our listeners first.",
            "Why you are here today?"
          ],
          answer: 1,
          explanation: "'Welcome to the show! Thanks so much for joining us today' is natural, warm broadcast English."
        },
        {
          q: "According to 'Secrets of a Memorable Radio Interview', what is even more important than reading your prepared question list during a live recording?",
          options: [
            "Speaking louder than the guest at all times",
            "Finishing all six questions in less than thirty seconds",
            "Turning the interview into a strict police interrogation",
            "Listening closely so you can react naturally and ask a short follow-up question"
          ],
          answer: 3,
          explanation: "La lectura destaca que escuchar con atención durante la grabación es aún más importante que leer la lista, porque permite reaccionar con calidez y repreguntar."
        },
        {
          q: "Complete the closing radio line: 'Thank you to all our ___ for tuning in to today's episode of Luz & Voz!'",
          options: ["listeners", "headlines", "interrogations", "chargers"],
          answer: 0,
          explanation: "'Listeners' significa oyentes, la audiencia que escucha un programa de radio o pódcast."
        },
        {
          q: "Your podcast guest just mentioned a tough coding deadline. Choose the smoothest journalist bridge + open follow-up question:",
          options: [
            "Did you finish? Yes or no?",
            "Why you had a deadline?",
            "That's fascinating! How do you and your team stay calm when a deadline feels tight?",
            "Stop talking, next question is number four."
          ],
          answer: 2,
          explanation: "'That's fascinating! How do you and your team stay calm...?' conecta con calidez y hace una pregunta abierta correcta con auxiliar 'do'."
        }
      ]
    },
    ana: {
      grammarTitle: "Broadcast Guest Fluency: Bridging, Framing & Soundbites",
      grammarTip: "When interviewed on podcasts, panels, or leadership Q&As, buy thinking time gracefully ('That's a great question—if I look at the bigger picture...'), structure answers in twos or threes, and land memorable closing soundbites.",
      vocab: [
        { term: "thanks for having me", es: "gracias por invitarme", example: "Thanks for having me, Fabi—I've been looking forward to this conversation." },
        { term: "hold someone back", es: "frenar / limitar a alguien", example: "Don't let fear of making grammar mistakes hold you back from speaking up." },
        { term: "ethical compass", es: "brújula ética / moral", example: "Technical skills evolve every year, whereas a solid ethical compass guides your whole career." },
        { term: "the bigger picture", es: "el panorama general / la visión global", example: "Stepping back to see the bigger picture keeps daily coding bugs in perspective." }
      ],
      reading: {
        title: "Speaking About Tech to a General Audience",
        text: "Appearing as a subject-matter guest on a public podcast or conference panel tests a completely different communication muscle from speaking in an internal morning stand-up. General listeners rarely care about compiler flags or Kubernetes configuration files; they care deeply about human impact, relatable everyday stories, and the bigger picture. Articulate C1 speakers bridge technical depth and public accessibility through vivid analogies and structured verbal framing. For example, when asked a complex question about AI ethics, beginning with 'There are really two sides to that coin...' organizes your thoughts aloud while guiding listeners effortlessly through both benefits and risks. Sharing brief personal vulnerability—such as overcoming imposter syndrome during your first computer science internship—builds far deeper audience trust than reciting an impressive résumé. Above all, bringing faith-rooted wisdom into public conversations works best when we 'speak the truth in love': offering constructive hope, intellectual rigor, and genuine warmth rather than defensive technical jargon.",
        glossary: [
          { word: "subject-matter guest", es: "invitado experto en una materia" },
          { word: "two sides to that coin", es: "dos caras de esa misma moneda" },
          { word: "soundbite", es: "frase memorable y concisa en medios" }
        ]
      },
      speakingChallenge: "LIVE PODCAST: Answer all 6 of Fabi's live podcast questions spontaneously (30–45 seconds per answer) using clear analogies, zero unexplained jargon, and phrases like 'Thanks for having me', 'the bigger picture', and 'ethical compass'—then switch roles and interview Fabi warmly!",
      writingPrompt: "Write a polished 110–140 word 'guest bio & key takeaways' blurb for the episode show notes summarizing who you are and three insights listeners will gain from your interview with Fabi.",
      quiz: [
        {
          q: "What is the most idiomatic reply when a podcast host says, 'Thanks for joining us on the show today!'?",
          options: [
            "You are welcome to my house.",
            "Thanks so much for having me—it's great to be here!",
            "I accept your apology.",
            "Please repeat your curriculum."
          ],
          answer: 1,
          explanation: "'Thanks for having me!' is the universal, natural response from a guest to a host."
        },
        {
          q: "In broadcast or panel speaking, why is a framing phrase like 'There are two key angles to look at here...' valuable?",
          options: [
            "It confuses the host so they stop asking questions.",
            "It gives you a second to organize your thoughts while making your answer easy for listeners to follow.",
            "It replaces factual evidence with empty words.",
            "It is only permitted in written legal contracts."
          ],
          answer: 1,
          explanation: "Signposting ('two key angles...') helps both speaker fluency and audience comprehension in live audio."
        },
        {
          q: "What does 'Don't let perfectionism hold you back' mean?",
          options: [
            "Perfectionism will carry your backpack.",
            "Don't allow perfectionism to stop you from advancing or taking action.",
            "Always wait until you are 100% perfect before speaking.",
            "Hold onto your old habits tightly."
          ],
          answer: 1,
          explanation: "'Hold someone back' means hindering, restraining, or preventing someone from progressing."
        },
        {
          q: "In 'Speaking About Tech to a General Audience', why is sharing brief personal vulnerability (like overcoming imposter syndrome) effective on a podcast?",
          options: [
            "Because general listeners prefer hearing raw Kubernetes YAML files",
            "Because hosts forbid guests from mentioning any technical successes",
            "Because relatable human honesty builds far deeper audience trust than reciting an impressive résumé",
            "Because it allows the guest to avoid answering the host's question"
          ],
          answer: 2,
          explanation: "The reading notes that relatable everyday stories and honest vulnerability connect with general listeners far better than jargon or résumé-reciting."
        },
        {
          q: "Complete the podcast soundbite: 'Frameworks become obsolete every few years, whereas a well-formed ___ guides your decisions across a lifetime.'",
          options: [
            "ethical compass",
            "compiler flag",
            "stand-up ticket",
            "boilerplate"
          ],
          answer: 0,
          explanation: "An 'ethical compass' is an internal moral framework that guides principled choices when technologies and pressures shift."
        },
        {
          q: "A podcast host asks: 'Will AI replace junior developers?' Which opening best demonstrates C1 broadcast bridging and structured framing?",
          options: [
            "No, compilers flags and neural weights don't AST-parse production monoliths.",
            "I am agree that juniors are scared, however maybe yes or no.",
            "Hold me back a second while I recite my résumé.",
            "That's a timely question—if we step back and look at the bigger picture, there are really two sides to that coin."
          ],
          answer: 3,
          explanation: "Bridging warmly ('That's a timely question—if we step back and look at the bigger picture...') and signposting ('two sides to that coin') exemplifies poised C1 live-interview fluency."
        }
      ]
    }
  },
  {
    day: 45,
    phase: 3,
    isMilestone: true,
    title: "Milestone Day 45: Opinion & Debate Checkpoint",
    subtitleEs: "Hito del Día 45: Punto de control de opinión y debate amable",
    quote: {
      en: "Always be prepared to make a defense to anyone who calls you to account for the hope that is in you, yet do it with gentleness and reverence.",
      author: "1 Peter 3:15",
      es: "Estén siempre dispuestos a dar razón de su esperanza a todo el que se la pida, pero háganlo con dulzura y respeto."
    },
    dialogue: [
      { speaker: "Ana", text: "Happy Day 45, Fabi! Three-quarters of our 60-day journey are complete! Ready for our friendly Opinion Checkpoint?" },
      { speaker: "Fabi", text: "I am ready! Let's debate our first topic: Is working from home better than working in an office?" },
      { speaker: "Ana", text: "I'll kick off: in my view, a hybrid schedule stands out as the healthiest balance, provided that teams protect deep-focus days." },
      { speaker: "Fabi", text: "I agree with you! Working from home is quieter than an office, although meeting colleagues in person builds stronger teamwork." },
      { speaker: "Ana", text: "Beautifully put! And on our second topic—technology and family life—we both believe tools should serve human relationships, never replace them." },
      { speaker: "Fabi", text: "Yes! I feel so much more confident sharing my opinions in English now. Bring on Phase 4!" }
    ],
    mediaLinks: {
      fabiVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/a2-listening",
      fabiVideoLabel: "British Council A2 Listening: Sharing Opinions & Reasons",
      anaVideoUrl: "https://learnenglish.britishcouncil.org/skills/listening/b2-listening",
      anaVideoLabel: "British Council B2 Listening: Structured Arguments & Nuanced Debate",
      youglishPhrase: "on balance"
    },
    fabi: {
      grammarTitle: "Phase 3 Mastery Checkpoint: Structured A2 Opinions (Opinion + Reason + Example + Future)",
      grammarTip: "Use the 4-sentence 'OREF' formula to sound confident on ANY topic: (1) Opinion: 'In my opinion, X is better than Y.' (2) Reason: 'I think this because...' (3) Example: 'For example, when I write...' (4) Future/Advice: 'In the future, people should...'",
      vocab: [
        { term: "for example", es: "por ejemplo", example: "In my opinion, family dinners matter. For example, we turn off the TV to talk." },
        { term: "on the other hand", es: "por otro lado", example: "Phones are fast; on the other hand, face-to-face talks are warmer." },
        { term: "confident", es: "seguro(a) de sí mismo(a)", example: "After 45 days of practice, Fabi feels more confident speaking English." },
        { term: "balance", es: "equilibrio", example: "A healthy balance between work, prayer, and rest brings peace." }
      ],
      reading: {
        title: "45 Days of Growing Confidence",
        text: "Forty-five days ago, Fabi could introduce herself and talk about simple daily routines, but expressing opinions in English felt scary. Today, look how far she has come! Throughout Phase 3, she learned to share future plans with 'going to,' compare tools and cities, give warm advice with 'should,' use First Conditionals for backup plans, and host a full six-question podcast interview in English. Most importantly, she learned that she doesn't need complicated words to share deep truth. With a clear opinion, one honest reason, a real example, and a respectful smile, Fabi's journalist voice shines brightly in two languages.",
        glossary: [
          { word: "how far she has come", es: "cuánto ha avanzado / qué lejos ha llegado" },
          { word: "backup plans", es: "planes de respaldo" },
          { word: "shines brightly", es: "brilla con fuerza" }
        ]
      },
      speakingPrompts: [
        "CHECKPOINT TOPIC 1 (Speak for 60 seconds using Opinion + Reason + Example): Is working/studying from home better than going to an office or classroom? Exchange views politely with Ana!",
        "CHECKPOINT TOPIC 2 (Speak for 60 seconds): Should families have 'phone-free' dinners every evening? Give your opinion, one reason, and one piece of advice using 'should'."
      ],
      writingPrompt: "Milestone Essay (6–8 sentences): Choose ONE checkpoint topic (Remote Work vs. Office OR Phone-Free Family Time) and write a complete, structured A2 opinion paragraph using a comparative, 'because', 'for example', and 'should'.",
      quiz: [
        {
          q: "Which 4-part structure builds the clearest A2+ spoken opinion?",
          options: [
            "Shout 'No!' and stop speaking",
            "Opinion ('In my opinion...') + Reason ('because...') + Example ('For example...') + Advice/Future ('We should...')",
            "Only list random vocabulary words without verbs",
            "Repeat the question three times"
          ],
          answer: 1,
          explanation: "Combining Opinion + Reason + Example + Advice gives your listener a complete, persuasive, easy-to-follow thought."
        },
        {
          q: "Choose the sentence with ZERO Phase 3 grammar mistakes:",
          options: [
            "I am agree that phones are more fast, so we should to rest.",
            "In my opinion, family dinners are more meaningful than scrolling online, so we should turn off notifications at the table.",
            "If we will turn off phones, dinner is more better.",
            "We spend too much time in screens for read news."
          ],
          answer: 1,
          explanation: "Option B uses 'In my opinion', comparative 'more meaningful than', and 'should + base verb' accurately."
        },
        {
          q: "Complete the Phase 3 review sentence: 'Next month, Ana and I ___ launch our first bilingual story!'",
          options: [
            "are going to",
            "going to",
            "are go to",
            "would going to"
          ],
          answer: 0,
          explanation: "'Are going to + base verb' expresses a decided future plan for 'Ana and I' ('we')."
        },
        {
          q: "According to '45 Days of Growing Confidence', what important truth did Fabi discover about sharing opinions in English?",
          options: [
            "She must memorize dictionary words of six syllables before speaking",
            "Only native speakers can host a six-question podcast interview",
            "She doesn't need complicated words to share deep truth—clarity, an honest reason, a real example, and respect make her voice shine",
            "Journalists should avoid giving examples when they speak"
          ],
          answer: 2,
          explanation: "La lectura subraya que Fabi descubrió que no necesita palabras complicadas para expresar verdades profundas: una opinión clara, una razón honesta, un ejemplo real y respeto hacen brillar su voz."
        },
        {
          q: "Complete the balanced opinion: 'Smartphones help us read breaking news quickly; ___, turning them off during dinner protects family conversation.'",
          options: [
            "for example of",
            "confident",
            "in opinion",
            "on the other hand"
          ],
          answer: 3,
          explanation: "'On the other hand' ('por otro lado') permite contrastar de forma equilibrada una ventaja con otro aspecto importante."
        },
        {
          q: "Which 2-sentence mini-opinion follows Fabi's 'OREF' checkpoint formula cleanly with zero grammar errors?",
          options: [
            "In my opinion, studying in the morning is better than studying late at night because my mind feels fresher. For example, I remember new English words faster at 7:00 a.m., so students should protect their sleep.",
            "In my opinion, morning study is more better that night because fresher. For example, students should to sleep early.",
            "I am agree morning is best. On the other hand, for example to sleep.",
            "If we will study in the morning, we are more confidentest than night."
          ],
          answer: 0,
          explanation: "Incluye Opinión + comparativo ('better than') + Razón ('because...') + Ejemplo ('For example,...') + Consejo ('should protect') sin errores gramaticales."
        }
      ]
    },
    ana: {
      grammarTitle: "Phase 3 C1 Synthesis: Structured Argumentation (Claim -> Concession -> Counterweight -> Conclusion)",
      grammarTip: "Demonstrate B2+/C1 debate mastery with a 4-move structure: (1) Nuanced Thesis ('On balance, I'd argue that...'), (2) Concession ('Granted, critics have a fair point that...'), (3) Rebuttal/Trade-off ('That said, such concerns pale in comparison to...'), (4) Principled Synthesis ('Provided that we establish clear guardrails...').",
      vocab: [
        { term: "on balance", es: "en conjunto / sopesando todo", example: "On balance, hybrid work offers the most sustainable rhythm for engineering teams." },
        { term: "granted", es: "es cierto que / concedido que", example: "Granted, AI accelerates prototyping; that said, human architectural review remains indispensable." },
        { term: "pale in comparison to", es: "palidecer en comparación con / quedar pequeño frente a", example: "Minor setup costs pale in comparison to the long-term price of technical debt." },
        { term: "nuanced", es: "matizado / con matices bien pensados", example: "Complex ethical questions deserve nuanced dialogue rather than polarized slogans." }
      ],
      reading: {
        title: "The Hallmark of an Articulate Mind: Gentleness and Rigor",
        text: "Reaching C1 communicative maturity is never merely about memorizing rare idioms; it is about holding complexity with clarity, humility, and conviction. Across Days 31 to 45, you have built a versatile rhetorical toolkit: precision comparatives ('nowhere near as', 'by a wide margin'), future risk framing ('slated to', 'bound to'), empathetic mentoring ('If I were in your shoes...'), diplomatic pushback ('I see where you're coming from; that said...'), and multi-layered conditionals ('provided that', 'had we known...'). In polarized digital spaces where nuance is often drowned out by outrage, St. Peter's exhortation feels strikingly modern: always be ready to give an articulate reason for the hope and principles within you, yet do so with gentleness and reverence. Whether debating AI governance in an engineering guild, negotiating sprint deliverables, or co-creating a hopeful media project with Fabi, pairing intellectual rigor with charitable grace is, hands down, a communicator's highest superpower.",
        glossary: [
          { word: "rhetorical toolkit", es: "repertorio retórico / herramientas de expresión" },
          { word: "polarized", es: "polarizado" },
          { word: "exhortation", es: "exhortación / llamado" }
        ]
      },
      speakingChallenge: "MILESTONE DEBATE CHECKPOINT: Deliver two structured 90-second arguments with Fabi—(1) Hybrid vs. Fully Remote Engineering Teams, and (2) Should AI-Generated News & Code Carry Mandatory Disclosure Labels?—using Concession ('Granted,...'), Diplomatic Pivot ('That said,...'), Conditionals ('Provided that...'), and Conclusion ('On balance,...').",
      writingPrompt: "Milestone Op-Ed (150–180 words): Write a persuasive, nuanced mini-essay on ONE of today's two debate topics using the 4-move C1 structure ('Granted...', 'That said...', 'Provided that...', and 'On balance...') plus at least three Phase 3 idioms.",
      quiz: [
        {
          q: "In C1 argumentation, how is 'Granted,...' used at the start of a sentence?",
          options: [
            "To ask for a government scholarship",
            "To concede that an opposing point is partially true before introducing your stronger counterargument",
            "To end an essay abruptly",
            "To express an unreal 3rd conditional"
          ],
          answer: 1,
          explanation: "'Granted, [concession]; that said / however, [counterweight]' shows intellectual honesty and strengthens persuasive credibility."
        },
        {
          q: "What does 'On balance, open-source tooling proved far more resilient' mean?",
          options: [
            "After weighing all the pros, cons, and trade-offs together",
            "While standing on one foot",
            "Because our bank account balance hit zero",
            "Without testing anything first"
          ],
          answer: 0,
          explanation: "'On balance' means after considering and weighing all relevant aspects of an issue."
        },
        {
          q: "Select the sentence that flawlessly integrates Phase 3 B2+/C1 grammar and vocabulary:",
          options: [
            "Granted, shipping fast matters; that said, had we cut corners on security guardrails, rebuilding user trust would be nowhere near as straightforward today.",
            "Granted shipping fast, however if we would cut corners, trust is nowhere near straightforward than today.",
            "On balance, I am agree that dark patterns must had been avoided unless QA.",
            "Provided that we will splurge in servers, latency pales to comparison."
          ],
          answer: 0,
          explanation: "Option A combines 'Granted,...; that said,...', an inverted 3rd/Mixed conditional ('had we cut corners..., rebuilding... would be... today'), 'guardrails', and 'nowhere near as + adj'."
        },
        {
          q: "According to 'The Hallmark of an Articulate Mind: Gentleness and Rigor', what defines true C1 communicative maturity?",
          options: [
            "Memorizing obscure idioms to intimidate colleagues in polarized debates",
            "Avoiding strong convictions whenever ethical governance is discussed",
            "Holding complexity with clarity, humility, and conviction—pairing intellectual rigor with charitable grace",
            "Replacing all human architectural reviews with automated scripts"
          ],
          answer: 2,
          explanation: "Inspired by 1 Peter 3:15, the essay defines C1 mastery as combining nuanced intellectual rigor with gentleness, humility, and reverence."
        },
        {
          q: "Complete the architectural trade-off argument: 'The minor latency overhead of end-to-end encryption ___ the catastrophic reputational cost of a user data breach.'",
          options: [
            "grants to",
            "holds back on",
            "splurges on",
            "pales in comparison to"
          ],
          answer: 3,
          explanation: "'Pale in comparison to' emphasizes that a minor drawback seems trivial when weighed against a much larger risk or priority."
        },
        {
          q: "Which passage best executes the 4-move C1 debate synthesis (Concession -> Pivot/Counterweight -> Conditional Guardrail -> Principled Conclusion)?",
          options: [
            "On balance, fully remote teams fail, whereas granted hybrid is nowhere near good unless offices.",
            "Granted, fully remote setups eliminate commuting; that said, junior mentorship can suffer without intentional touchpoints—so on balance, a flexible hybrid model works best, provided that deep-focus days remain meeting-free.",
            "Granted that commuting is tiring, however hybrid pales to comparison unless we must have met.",
            "Provided that we will work remotely, granted mentorship is second to none better."
          ],
          answer: 1,
          explanation: "Option B moves smoothly through Concession ('Granted,...'), Diplomatic Counterweight ('that said,...'), Conclusion ('on balance,...'), and Prerequisite ('provided that...')."
        }
      ]
    }
  }
];
