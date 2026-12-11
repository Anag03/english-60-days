window.LISTENING_LAB_P1 = {
  1: {
    fabi: {
      title: "Voice Note: First Day Microphone Test",
      audioText: "Hi Ana! This is my first English voice note on my phone. Let me introduce myself again for practice. I am Fabiana, a local radio reporter, and I live near a quiet church in the city. I love talking to neighbors and sharing honest stories on the air. Numbers and computer code are hard for me, so thank you for being my patient study partner today!",
      clozeWords: ["practice", "reporter", "honest", "patient"],
      distractors: ["nervous", "engineer"],
      questions: [
        {
          q: "Where does Fabiana live?",
          options: [
            "Next to a busy university",
            "Near a quiet church in the city",
            "Above a large computer store",
            "Outside the town near a farm"
          ],
          answer: 1
        },
        {
          q: "Why does Fabiana thank Ana at the end of the voice note?",
          options: [
            "For buying her a new microphone",
            "For fixing her broken radio",
            "For being a patient study partner",
            "For writing her news article"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Mini-Podcast: Beyond the Resume",
      audioText: "Welcome to episode one of our audio journal. To be honest, whenever software engineers introduce themselves at tech conferences, we tend to hide behind job titles, frameworks, and cloud certifications. Funny enough, writing clean architecture is only half of who I am. Outside the terminal, my Catholic faith shapes how I listen to teammates, handle pressure, and build tools that actually respect human dignity. At the end of the day, code is just a bridge between people. Pairing up with a curious journalist like Fabi reminds me that behind every database row, there is a living story waiting to be heard with empathy.",
      clozeWords: ["conferences", "architecture", "dignity", "empathy"],
      distractors: ["algorithms", "ambition"],
      questions: [
        {
          q: "According to Ana, what do software engineers often hide behind at conferences?",
          options: [
            "Job titles, frameworks, and certifications",
            "Long academic papers and textbooks",
            "Marketing slides and sales targets",
            "Strict company confidentiality rules"
          ],
          answer: 0
        },
        {
          q: "What does partnering with Fabi remind Ana about technology?",
          options: [
            "That journalists need faster computers",
            "That databases are harder to write than news",
            "That podcasts are replacing traditional software",
            "That behind every database row is a living human story"
          ],
          answer: 3
        }
      ]
    }
  },
  2: {
    fabi: {
      title: "Morning Radio Diary: Six O'Clock Bell",
      audioText: "Good morning! My alarm rings at six every weekday. Before I check messages on my phone, I sit by the window for five quiet minutes of morning prayer. That little pause gives me peace. After that, I make toast with cheese, brew dark coffee, and walk to the bus stop at seven. By evening, I am tired, so I read one short psalm before sleeping.",
      clozeWords: ["weekday", "window", "peace", "evening"],
      distractors: ["traffic", "midnight"],
      questions: [
        {
          q: "What does Fabi do before checking messages on her phone?",
          options: [
            "She runs around the park",
            "She spends five quiet minutes in morning prayer",
            "She walks to the neighborhood bakery",
            "She listens to the morning traffic report"
          ],
          answer: 1
        },
        {
          q: "What time does she walk to the bus stop?",
          options: [
            "At five o'clock",
            "At six o'clock",
            "At seven o'clock",
            "At eight o'clock"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Tech & Soul: Guarding the First Hour",
      audioText: "To be honest, my daily routine used to start in the worst possible way: reaching for my smartphone in the dark and scrolling through overnight server alerts before my feet even touched the floor. By nine in the morning, my mind already felt fragmented. A few months ago, I decided to reclaim that first hour. Now I brew pour-over coffee in silence, pray the morning offering, and review my priorities on paper before opening my laptop. Funny enough, debugging distributed systems feels much calmer when your inner life is anchored first. At the end of the day, discipline creates genuine freedom.",
      clozeWords: ["scrolling", "fragmented", "silence", "anchored"],
      distractors: ["automated", "exhausted"],
      questions: [
        {
          q: "How did Ana's mornings use to begin?",
          options: [
            "Scrolling through overnight server alerts in the dark",
            "Attending early international video calls",
            "Commuting an hour on a crowded train",
            "Writing code before eating breakfast"
          ],
          answer: 0
        },
        {
          q: "What change helped Ana feel calmer while debugging systems?",
          options: [
            "Switching to a different programming language",
            "Turning off all notifications for the entire workday",
            "Hiring an assistant to read her morning emails",
            "Praying in silence and reviewing priorities on paper first"
          ],
          answer: 3
        }
      ]
    }
  },
  3: {
    fabi: {
      title: "Voice Note: My Uncle Mateo",
      audioText: "Hey Ana, I want to tell you about my favorite mentor. His name is Uncle Mateo, and he worked at a small town newspaper for forty years. Every Tuesday afternoon, we drink tea at my mother's house. He teaches me how to ask gentle questions and listen without interrupting people. My younger brother always jokes too much, while Uncle Mateo stays calm, wise, and encouraging.",
      clozeWords: ["newspaper", "gentle", "brother", "encouraging"],
      distractors: ["strict", "cousin"],
      questions: [
        {
          q: "What was Uncle Mateo's job for forty years?",
          options: [
            "He taught history at a high school",
            "He worked at a small town newspaper",
            "He owned a tea shop downtown",
            "He managed a local radio station"
          ],
          answer: 1
        },
        {
          q: "What skill does Uncle Mateo teach Fabi?",
          options: [
            "How to edit audio faster on a computer",
            "How to write headlines about politics",
            "How to ask gentle questions and listen without interrupting",
            "How to take photographs in low light"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Audio Reflection: Mentors Who Shape Our Code",
      audioText: "Looking back at my first software internship, I had plenty of textbook theory, yet zero confidence during code reviews. Thankfully, a senior architect named Elena took me under her wing. Instead of tearing my pull requests apart, she asked thoughtful questions that guided me toward cleaner solutions on my own. Truth be told, true mentorship looks a lot like Christian accompaniment: walking beside someone patiently rather than showing off how much you know. Even today, whenever I mentor junior developers on my team, I still hear Elena's steady voice reminding me that humility builds stronger engineering teams than brilliance ever could.",
      clozeWords: ["internship", "thoughtful", "patiently", "humility"],
      distractors: ["criticism", "ambitious"],
      questions: [
        {
          q: "How did Elena handle Ana's early code reviews?",
          options: [
            "She rewrote all of Ana's code herself overnight",
            "She asked thoughtful questions that guided Ana to cleaner solutions",
            "She gave Ana textbooks to memorize on weekends",
            "She avoided reviewing junior developers' pull requests"
          ],
          answer: 1
        },
        {
          q: "What quality does Ana say builds stronger engineering teams than brilliance?",
          options: [
            "Humility",
            "Speed",
            "Competition",
            "Automation"
          ],
          answer: 0
        }
      ]
    }
  },
  4: {
    fabi: {
      title: "Audio Tour: My Sunny Corner Desk",
      audioText: "Come listen to a quick tour of my workspace at home! My wooden desk sits right beside the balcony door, so there is warm sunlight all morning. On the left side, I keep three colorful notebooks and a blue cup full of pens. Above my lamp, there is a small wooden cross from my grandmother. My cat sleeps under the chair whenever I type articles.",
      clozeWords: ["wooden", "balcony", "notebooks", "chair"],
      distractors: ["curtain", "carpet"],
      questions: [
        {
          q: "Where is Fabi's desk located?",
          options: [
            "In the middle of the kitchen",
            "Next to the front entrance",
            "Beside the balcony door",
            "Inside a dark hallway"
          ],
          answer: 2
        },
        {
          q: "What hangs above Fabi's lamp?",
          options: [
            "A map of the city",
            "A calendar with radio schedules",
            "A family photograph",
            "A small wooden cross from her grandmother"
          ],
          answer: 3
        }
      ]
    },
    ana: {
      title: "Workspace Notes: Designing Calm Focus",
      audioText: "Funny enough, people often assume a backend developer's desk must look like a spaceship cockpit packed with glowing cables and five monitors. To be honest, visual clutter drains my concentration within minutes. Over the past year, I stripped my home office down to essentials: one ultrawide display, a mechanical keyboard, a thriving green plant, and a framed postcard from Assisi leaning beside my webcam. Keeping physical surfaces intentional makes remote work feel grounded rather than chaotic. At the end of the day, our environment quietly shapes our thoughts, and a peaceful desk invites clear thinking as well as grateful work.",
      clozeWords: ["clutter", "essentials", "postcard", "peaceful"],
      distractors: ["speakers", "crowded"],
      questions: [
        {
          q: "Why did Ana simplify her home office setup?",
          options: [
            "Visual clutter drains her concentration quickly",
            "Her apartment did not have enough electricity outlets",
            "Her company required everyone to use laptops only",
            "She was preparing to move to another country"
          ],
          answer: 0
        },
        {
          q: "Which personal item leans beside Ana's webcam?",
          options: [
            "A trophy from a coding contest",
            "A silver pocket watch",
            "A framed postcard from Assisi",
            "A miniature model of a server rack"
          ],
          answer: 2
        }
      ]
    }
  },
  5: {
    fabi: {
      title: "Voice Note: Friday Soup With Friends",
      audioText: "Hi Ana! Tonight it is cool outside, so I am cooking chicken vegetable soup for three friends from the parish choir. Right now, fresh carrots, potatoes, and onions are boiling in a big pot on the stove. My friend Clara is bringing warm bread from the corner bakery, and we always say grace together before eating. Simple homemade food tastes better around a noisy table!",
      clozeWords: ["cooking", "carrots", "bakery", "table"],
      distractors: ["butter", "market"],
      questions: [
        {
          q: "Who is coming to Fabi's home for dinner?",
          options: [
            "Three friends from the parish choir",
            "Her coworkers from the television studio",
            "Her neighbors from upstairs",
            "Two cousins visiting from abroad"
          ],
          answer: 0
        },
        {
          q: "What is Clara bringing to share?",
          options: [
            "Apple pie and tea",
            "Warm bread from the corner bakery",
            "Fresh cheese from the market",
            "Roasted coffee beans"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "Mini-Podcast: The Sacrament of the Shared Table",
      audioText: "To be honest, working remotely in tech makes it dangerously easy to treat lunch like a pit stop, wolfing down a cold sandwich in front of a spreadsheet. Yet whenever I visit family on Sundays or host friends for homemade pasta and espresso, time slows down in the best way. Funny enough, some of the deepest conversations of my life have happened while passing a wooden salad bowl or washing dishes together afterward. In Catholic culture, hospitality around a table reflects genuine communion. At the end of the day, sharing a meal nourishes friendships in ways no group chat ever could.",
      clozeWords: ["remotely", "sandwich", "hospitality", "communion"],
      distractors: ["nutrition", "delivery"],
      questions: [
        {
          q: "What bad habit does Ana say remote tech workers easily fall into?",
          options: [
            "Skipping breakfast every single morning",
            "Ordering expensive takeout every night",
            "Drinking too many energy drinks during meetings",
            "Eating a quick cold sandwich in front of a screen"
          ],
          answer: 3
        },
        {
          q: "When does Ana say some of her deepest conversations have taken place?",
          options: [
            "During annual company retreats",
            "While passing food at the table or washing dishes afterward",
            "On long morning commutes by train",
            "Inside quiet university libraries"
          ],
          answer: 1
        }
      ]
    }
  },
  6: {
    fabi: {
      title: "Radio Snippet: Two Saints for Communicators",
      audioText: "Welcome back to Parish Radio! Today we remember two inspiring friends in heaven. Saint Francis de Sales is the patron saint of journalists because he wrote with kindness, clarity, and patience. And young Carlo Acutis used his computer skills to build websites about faith and help poor neighbors in Milan. Both teach us a simple rule: share truth gently, whether on paper or online.",
      clozeWords: ["patron", "kindness", "websites", "online"],
      distractors: ["printed", "famous"],
      questions: [
        {
          q: "Why is Saint Francis de Sales admired by journalists?",
          options: [
            "He invented the first printing press in Europe",
            "He traveled across four continents reporting news",
            "He wrote with kindness, clarity, and patience",
            "He founded the oldest radio station in Rome"
          ],
          answer: 2
        },
        {
          q: "How did Carlo Acutis use his computer skills?",
          options: [
            "To build websites about faith",
            "To sell banking software",
            "To repair broken television antennas",
            "To design racing video games"
          ],
          answer: 0
        }
      ]
    },
    ana: {
      title: "Tech Ethics: Code That Serves Truth",
      audioText: "Come to think of it, modern media platforms reward outrage because anger keeps eyeballs glued to screens a few seconds longer. As an engineer, I often think about Carlo Acutis, a teenager who loved programming yet refused to let digital tools become idols of ego or distraction. Pair his witness with Saint Francis de Sales, who insisted that truth must always wear the cloak of charity, and you get a powerful ethical framework for technology. To be honest, every algorithm or headline we ship nudges human hearts somewhere. Building ethical software means valuing real people far above engagement metrics.",
      clozeWords: ["outrage", "charity", "ethical", "metrics"],
      distractors: ["profits", "privacy"],
      questions: [
        {
          q: "Why do modern media platforms often reward outrage, according to Ana?",
          options: [
            "Because angry users buy more hardware",
            "Because anger keeps people looking at screens longer",
            "Because outrage is easier to translate into other languages",
            "Because government laws require sensational headlines"
          ],
          answer: 1
        },
        {
          q: "What does building ethical software mean to Ana?",
          options: [
            "Writing open-source code without any licenses",
            "Avoiding social networks completely",
            "Automating journalism with artificial intelligence",
            "Valuing real people far above engagement metrics"
          ],
          answer: 3
        }
      ]
    }
  },
  7: {
    fabi: {
      title: "Voice Note: Ready for My Café Interview",
      audioText: "Ana, wish me luck! I am sitting at Oak Street Café ten minutes early for an interview with Dona Rosa. She opened a free neighborhood library for children thirty years ago. I tested my small digital recorder twice, ordered sparkling water, and wrote five open questions in my notebook. Wait, she is walking through the glass door right now with a bright yellow umbrella!",
      clozeWords: ["library", "recorder", "notebook", "umbrella"],
      distractors: ["magazine", "camera"],
      questions: [
        {
          q: "Who is Fabi waiting to interview at Oak Street Café?",
          options: [
            "A local musician from the symphony",
            "Dona Rosa, who opened a free neighborhood library for children",
            "The mayor of the city",
            "A chef who wrote a famous cookbook"
          ],
          answer: 1
        },
        {
          q: "How did Fabi prepare before Dona Rosa arrived?",
          options: [
            "She memorized a long speech in English",
            "She called the radio producer three times",
            "She tested her digital recorder twice and wrote five open questions",
            "She moved tables near the kitchen"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Behind the Scenes: Coffee Shop Technical Interviews",
      audioText: "Funny enough, one of the best hiring conversations I ever had did not take place inside a sterile glass boardroom. Years ago, a team lead invited me to a quiet neighborhood roastery to talk through system design over cappuccinos. Without a whiteboard wall intimidating me, I sketched architecture diagrams on a paper napkin and spoke candidly about a deployment mistake that taught me resilience. To be honest, you learn far more about how a teammate thinks and collaborates when the atmosphere feels human. At the end of the day, curiosity and honesty outshine rehearsed corporate answers every single time.",
      clozeWords: ["boardroom", "napkin", "resilience", "curiosity"],
      distractors: ["salary", "projector"],
      questions: [
        {
          q: "Where did Ana sketch her system architecture diagrams during that memorable interview?",
          options: [
            "On a paper napkin at a neighborhood roastery",
            "On a tablet provided by the recruiter",
            "On a large glass wall in a boardroom",
            "Inside a shared online document"
          ],
          answer: 0
        },
        {
          q: "What did Ana speak candidly about during the conversation?",
          options: [
            "Why she disliked her previous manager",
            "How many programming certifications she held",
            "A deployment mistake that taught her resilience",
            "Her plan to start a competing company"
          ],
          answer: 2
        }
      ]
    }
  },
  8: {
    fabi: {
      title: "At the Counter: Two Coffees and Pie",
      audioText: "Excuse me, good afternoon! Could I order two drinks to stay, please? I would like a medium oat latte without sugar, and my friend would like a hot peppermint tea. Also, do you still have a slice of warm cinnamon apple pie? Wonderful, we will share one slice with two small forks. Can I pay by card at the register, or at our table?",
      clozeWords: ["medium", "sugar", "cinnamon", "register"],
      distractors: ["lemon", "receipt"],
      questions: [
        {
          q: "What drink does Fabi order for her friend?",
          options: [
            "An iced black coffee",
            "A large chocolate shake",
            "A glass of orange juice",
            "A hot peppermint tea"
          ],
          answer: 3
        },
        {
          q: "How will Fabi and her friend eat the cinnamon apple pie?",
          options: [
            "They will take two whole pies home",
            "They will share one slice with two small forks",
            "They will save it in a box for tomorrow",
            "They will eat it outside while walking"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "Travel & Dining: Grace Under Dinner Rush Pressure",
      audioText: "Whenever I travel abroad for engineering summits, ordering at a bustling bistro in a second language used to make me weirdly self-conscious. Truth be told, once you stop obsessing over textbook perfection and simply greet the server warmly, everything flows smoothly. Last month in Dublin, our waiter accidentally brought sparkling water instead of still, and my colleague got snappy because the kitchen was running behind. Mind you, hospitality staff juggle thirty requests at once during the dinner rush. Offering patience, a polite smile, and clear requests turns an ordinary restaurant order into a quiet moment of everyday kindness.",
      clozeWords: ["bustling", "perfection", "colleague", "ordinary"],
      distractors: ["reservation", "impatient"],
      questions: [
        {
          q: "What helps ordering in a second language flow smoothly, according to Ana?",
          options: [
            "Letting go of textbook perfection and greeting the server warmly",
            "Writing the entire meal order down on a card beforehand",
            "Pointing silently at photographs on the menu",
            "Only visiting empty restaurants late at night"
          ],
          answer: 0
        },
        {
          q: "What minor mix-up happened at the restaurant in Dublin?",
          options: [
            "The kitchen forgot their main course completely",
            "The waiter brought sparkling water instead of still",
            "They were charged twice on the credit card",
            "Their reserved table was given to another group"
          ],
          answer: 1
        }
      ]
    }
  },
  9: {
    fabi: {
      title: "Shopping Trip: Finding a Good Microphone",
      audioText: "Hi Ana! I am inside the electronics store near Central Square right now. There are twenty microphones on the wall, and the prices are very confusing. One shiny silver model costs two hundred dollars, which is way above my budget. Thankfully, a helpful clerk showed me a compact lapel microphone on sale for thirty-five dollars. It plugs straight into my phone and sounds clear!",
      clozeWords: ["prices", "budget", "helpful", "compact"],
      distractors: ["broken", "wireless"],
      questions: [
        {
          q: "Why did Fabi decide not to buy the shiny silver microphone?",
          options: [
            "It only worked with desktop computers",
            "The box was missing a cable",
            "At two hundred dollars, it was way above her budget",
            "The store clerk said the sound quality was poor"
          ],
          answer: 2
        },
        {
          q: "How much does the compact lapel microphone cost on sale?",
          options: [
            "Twenty dollars",
            "Thirty-five dollars",
            "Fifty dollars",
            "Two hundred dollars"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "Smart Gear: Buying Tools, Not Status Symbols",
      audioText: "To be honest, working in the tech industry surrounds you with relentless pressure to upgrade every gadget every twelve months. Colleagues show off titanium phones and noise-canceling headphones before the previous model even has a scratch on it. Funny enough, practicing stewardship has completely changed how I shop for hardware. Before buying anything, I wait seventy-two hours and ask myself whether the tool solves a genuine daily bottleneck or merely feeds novelty. Last week I replaced a worn laptop battery for forty dollars instead of buying a brand-new machine. Intentional simplicity saves money, cuts waste, and keeps gratitude alive.",
      clozeWords: ["upgrade", "titanium", "stewardship", "simplicity"],
      distractors: ["warranty", "luxury"],
      questions: [
        {
          q: "What rule does Ana follow before buying new hardware?",
          options: [
            "She waits until black-friday discounts arrive",
            "She polls three colleagues on social media",
            "She only buys the lightest model on the shelf",
            "She waits seventy-two hours and checks if it solves a real bottleneck"
          ],
          answer: 3
        },
        {
          q: "How did Ana recently extend the life of her laptop?",
          options: [
            "She replaced its worn battery for forty dollars",
            "She traded it in for a tablet",
            "She sent it back to the factory under warranty",
            "She installed an external cooling fan"
          ],
          answer: 0
        }
      ]
    }
  },
  10: {
    fabi: {
      title: "Weekend Hobby: Watercolor Postcards",
      audioText: "Did you know I paint tiny watercolor postcards on Saturday afternoons? I am definitely not a professional artist, and sometimes my trees look like green clouds! Still, painting helps my busy brain rest after a week of news deadlines. I play acoustic guitar music softly, mix blue and yellow paint, and write a short blessing on the back before mailing cards to old friends.",
      clozeWords: ["paint", "artist", "deadlines", "blessing"],
      distractors: ["museum", "concert"],
      questions: [
        {
          q: "Why does Fabi enjoy painting watercolor postcards on Saturdays?",
          options: [
            "She sells them online to pay her rent",
            "It helps her busy brain rest after a week of news deadlines",
            "She is preparing for an art school entrance exam",
            "Her editor asked her to illustrate the newspaper"
          ],
          answer: 1
        },
        {
          q: "What does Fabi do with the finished postcards?",
          options: [
            "She frames them on her office wall",
            "She keeps them locked inside a drawer",
            "She writes a short blessing on the back and mails them to friends",
            "She donates them to a local bookshop"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Off the Clock: Why Engineers Need Analog Hobbies",
      audioText: "All things considered, spending forty hours a week staring at abstract code can make you forget the joy of using your hands. A couple of years ago, I signed up for evening pottery classes at a community studio, and it humbled me immediately. Unlike software, there is no undo shortcut when clay collapses on a spinning wheel; you simply laugh, rinse your hands, and center a fresh lump. Funny enough, tactile hobbies without screens or productivity scores restore our creativity faster than passive entertainment ever does. Using the small talents God planted in us purely for delight feels wonderfully liberating.",
      clozeWords: ["abstract", "pottery", "shortcut", "creativity"],
      distractors: ["schedule", "sculpture"],
      questions: [
        {
          q: "What hobby did Ana start at a community studio?",
          options: [
            "Evening pottery classes",
            "Oil portrait painting",
            "Classical violin lessons",
            "Traditional woodworking"
          ],
          answer: 0
        },
        {
          q: "How does Ana contrast working with clay against writing software?",
          options: [
            "Clay requires expensive protective equipment",
            "Pottery takes much less patience than programming",
            "There is no undo shortcut when clay collapses on the wheel",
            "Pottery can only be practiced alone in silence"
          ],
          answer: 2
        }
      ]
    }
  },
  11: {
    fabi: {
      title: "Rainy Afternoon Window Report",
      audioText: "Listen to that heavy rain tapping on my studio roof! This morning the sky was bright and warm, so nobody brought coats to work. Suddenly, dark gray clouds rolled over the hills around noon, and a cold wind blew leaves across the street. Honestly, I love rainy autumn days. Everything feels cozy indoors with a wool sweater, hot cocoa, and quiet jazz on the radio.",
      clozeWords: ["heavy", "clouds", "autumn", "sweater"],
      distractors: ["summer", "thunder"],
      questions: [
        {
          q: "Why did nobody bring coats to work today?",
          options: [
            "The weather forecast promised snow tomorrow instead",
            "The sky was bright and warm in the morning",
            "Everyone drove cars straight to an underground garage",
            "It was the middle of a hot summer week"
          ],
          answer: 1
        },
        {
          q: "How does Fabi feel about rainy autumn days?",
          options: [
            "They make her feel lonely and sleepy",
            "She dislikes them because buses arrive late",
            "They ruin her outdoor radio interviews",
            "She loves them because everything feels cozy indoors"
          ],
          answer: 3
        }
      ]
    },
    ana: {
      title: "Seasonal Rhythms: Weathering Gray Weeks",
      audioText: "To be honest, three consecutive days of slate-gray drizzle can quietly pull anyone's energy down, especially when you work from home and barely step outside before dusk. Early in my career, I tried to power through gloomy November afternoons as if human beings were servers running at constant uptime regardless of season. Spoiler alert: we are not machines. Nowadays, when a cold front settles in, I switch on warm desk lamps, step outside at midday whenever clouds break, and check in on friends who live alone. Accepting natural seasons with gentleness keeps our mood steady even when skies stay overcast.",
      clozeWords: ["drizzle", "gloomy", "machines", "gentleness"],
      distractors: ["sunshine", "forecast"],
      questions: [
        {
          q: "What mistake did Ana make early in her career during gloomy November weeks?",
          options: [
            "Trying to operate like a server at constant uptime regardless of season",
            "Taking too many naps during business hours",
            "Moving all her meetings to late midnight hours",
            "Working outdoors on cold café patios"
          ],
          answer: 0
        },
        {
          q: "Which habit helps Ana cope well when a cold, gray front settles in?",
          options: [
            "Booking immediate flights to tropical beaches",
            "Closing all curtains until springtime",
            "Turning on warm lamps, stepping outside at midday, and checking on friends",
            "Drinking five cups of espresso every afternoon"
          ],
          answer: 2
        }
      ]
    }
  },
  12: {
    fabi: {
      title: "Live Report: Community Garden Opening!",
      audioText: "Good morning listeners! I am standing live outside Saint Joseph Elementary School right now, and the energy here is amazing. Thirty students and parents are planting tomato seedlings in wooden boxes while the school band is playing cheerful music behind me. Look, the principal is cutting the green ribbon at the gate! Neighbors are clapping, laughing, and carrying watering cans across the sunny courtyard.",
      clozeWords: ["standing", "planting", "ribbon", "courtyard"],
      distractors: ["stadium", "painting"],
      questions: [
        {
          q: "What is happening right now at Saint Joseph Elementary School?",
          options: [
            "Students are competing in a soccer final",
            "Firefighters are giving a safety demonstration",
            "Teachers are holding an indoor book sale",
            "Students and parents are opening a new community garden"
          ],
          answer: 3
        },
        {
          q: "What is the school principal doing during Fabi's live broadcast?",
          options: [
            "Giving a speech inside the gymnasium",
            "Cutting the green ribbon at the gate",
            "Playing trumpet with the school band",
            "Handing out sandwiches to the neighbors"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "Live Status: Debugging Production in Real Time",
      audioText: "Right this second, three of us are sitting on an emergency engineering bridge watching live traffic spike to triple our normal load after a televised charity concert shared our donation link. Logs are streaming across my second monitor, our database specialist is spinning up two extra read replicas, and amazingly, nobody is panicking or pointing fingers. To be honest, live incidents reveal a team's real character faster than any mission statement ever could. Funny enough, staying calm and communicating clearly under pressure feels almost like conducting an orchestra. Hold on, latency is dropping back to normal right now!",
      clozeWords: ["traffic", "monitor", "character", "orchestra"],
      distractors: ["outage", "hardware"],
      questions: [
        {
          q: "Why is live web traffic spiking on Ana's system right now?",
          options: [
            "A televised charity concert just shared their donation link",
            "Hackers launched an automated attack on their login page",
            "A software bug started duplicating every user request",
            "It is the final hour of holiday shopping discounts"
          ],
          answer: 0
        },
        {
          q: "What is the database specialist doing to handle the load?",
          options: [
            "Shutting down the website for maintenance",
            "Deleting older customer accounts",
            "Spinning up two extra read replicas",
            "Rewriting the front-end interface from scratch"
          ],
          answer: 2
        }
      ]
    }
  },
  13: {
    fabi: {
      title: "Voice Note: My Basket Mode Sunday",
      audioText: "Happy Sunday, Ana! Every Saturday night at nine, I put my phone inside a woven basket in the hallway and turn off notifications until Monday morning. At first I felt strange, like I was missing urgent news. Now Sunday feels like a gift! Today I went to Mass, walked slowly under the park trees, ate lunch with my parents, and listened with zero distractions.",
      clozeWords: ["basket", "urgent", "slowly", "parents"],
      distractors: ["pocket", "cousins"],
      questions: [
        {
          q: "Where does Fabi put her phone on Saturday nights?",
          options: [
            "Inside her desk drawer at the radio studio",
            "Inside a woven basket in the hallway",
            "Under her pillow in the bedroom",
            "Inside her mother's kitchen cabinet"
          ],
          answer: 1
        },
        {
          q: "How did Fabi spend her Sunday without phone distractions?",
          options: [
            "Working overtime on a magazine article",
            "Cleaning her apartment from morning till night",
            "Going to Mass, walking in the park, and eating lunch with her parents",
            "Shopping for shoes at a crowded mall"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Sabbath in a Hyperconnected World",
      audioText: "Truth be told, tech culture quietly praises people who answer work messages at midnight on weekends, wearing constant availability like a badge of honor. Yet human souls were never designed for perpetual connectivity. Practicing genuine Sunday rest has become an anchor for my mental clarity and spiritual health. After morning Mass, I leave my work laptop zipped inside its sleeve, silence group notifications, and linger over afternoon coffee, good books, or unhurried walks with loved ones. Funny enough, stepping away reminds me that God runs the universe, not me, and Monday morning code always benefits from a rested mind.",
      clozeWords: ["availability", "perpetual", "clarity", "universe"],
      distractors: ["exhaustion", "calendar"],
      questions: [
        {
          q: "What unhealthy habit does tech culture often praise, according to Ana?",
          options: [
            "Answering work messages late on weekends as a badge of honor",
            "Changing jobs every six months for higher pay",
            "Refusing to document team projects",
            "Holding four-hour status meetings on Fridays"
          ],
          answer: 0
        },
        {
          q: "What deeper truth does stepping away on Sundays remind Ana of?",
          options: [
            "That most emails delete themselves automatically",
            "That hardware wears out faster on weekends",
            "That remote work is harder than office work",
            "That God runs the universe, not her"
          ],
          answer: 3
        }
      ]
    }
  },
  14: {
    fabi: {
      title: "Funny Voice Note: The Two Brown Bags",
      audioText: "Ana, you are going to laugh at my lunch break mix-up today! At noon, I grabbed my brown paper bag from the studio refrigerator and walked to the river bench. When I opened it, instead of my tuna salad, I found spicy beef tacos and a sticky note saying 'Eat well, darling!' My coworker Pedro had my tuna salad upstairs, so we swapped back laughing!",
      clozeWords: ["refrigerator", "bench", "spicy", "coworker"],
      distractors: ["sweet", "manager"],
      questions: [
        {
          q: "What did Fabi expect to find inside her brown paper bag?",
          options: [
            "Cheese sandwiches and grapes",
            "Her tuna salad",
            "Chicken noodle soup",
            "Leftover vegetable pizza"
          ],
          answer: 1
        },
        {
          q: "Whose lunch had Fabi taken by mistake?",
          options: [
            "Her studio boss's lunch",
            "Ana's lunch",
            "A delivery driver's lunch",
            "Her coworker Pedro's lunch"
          ],
          answer: 3
        }
      ]
    },
    ana: {
      title: "Midday Laughs: The Identical Takeout Mix-Up",
      audioText: "Funny enough, yesterday's lunch break turned into an unexpected icebreaker with the graphic design agency sharing our office floor. A courier dropped off two identical white paper bags at the reception desk, both labeled simply 'Ana.' Naturally, I walked back to our breakroom and unpacked steamed dumplings and jasmine tea instead of my Mediterranean falafel bowl. Five minutes later, another Ana from down the hall knocked on our glass door holding my hummus with an amused grin. Instead of rushing back to our desks, we ended up sharing lunch together and trading stories. Sometimes small mix-ups spark wonderful friendships.",
      clozeWords: ["identical", "reception", "dumplings", "friendships"],
      distractors: ["cafeteria", "complaints"],
      questions: [
        {
          q: "Why did the lunch mix-up happen at Ana's office building?",
          options: [
            "Two identical bags were both labeled 'Ana' at reception",
            "The restaurant forgot to write any names on the boxes",
            "The building elevator stopped on the wrong floor",
            "Ana ordered from the wrong restaurant app"
          ],
          answer: 0
        },
        {
          q: "What happened after the other Ana knocked on the breakroom door?",
          options: [
            "They called the courier to complain immediately",
            "They threw both lunches away out of caution",
            "They shared lunch together and traded stories",
            "They hurried back to separate meetings without talking"
          ],
          answer: 2
        }
      ]
    }
  },
  15: {
    fabi: {
      title: "Milestone Voice Note: Two Weeks of Courage!",
      audioText: "Ana, celebrate with me! Today marks fifteen days of English practice, and I just had a real everyday win at the train station. A tourist from Canada looked lost near the ticket machine, and instead of walking away shyly, I spoke to her! I helped her buy two city passes and showed her Platform Four. My grammar was simple, yet she understood every single word!",
      clozeWords: ["fifteen", "station", "tourist", "simple"],
      distractors: ["airport", "perfect"],
      questions: [
        {
          q: "Who did Fabi help at the train station?",
          options: [
            "A schoolteacher looking for a bus",
            "A tourist from Canada near the ticket machine",
            "An elderly neighbor carrying groceries",
            "A musician carrying a heavy cello"
          ],
          answer: 1
        },
        {
          q: "Why is Fabi proud of this moment?",
          options: [
            "She spoke with zero accent like an actor",
            "She won a free train pass from the station guard",
            "Instead of walking away shyly, she spoke up and was understood",
            "She recorded the conversation for evening news"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Day 15 Reflection: Small Wins Compound",
      audioText: "To be honest, fifteen days into any communication habit is right where the magic starts showing up in real life. Earlier this week, during a cross-functional architecture review with colleagues in London and Chicago, I noticed I was no longer translating complex ideas in my head before unmuting my microphone; the idioms and transitions just flowed naturally. Funny enough, language growth works a lot like iterative software releases: tiny daily commits outperform dramatic weekend marathons every time. Looking at Fabi helping travelers already, I am reminded that courage and consistency open doors long before our skills feel flawless.",
      clozeWords: ["habit", "translating", "commits", "consistency"],
      distractors: ["fluency", "seminars"],
      questions: [
        {
          q: "What change did Ana notice during her international architecture review?",
          options: [
            "She no longer translated ideas in her head before speaking",
            "The meeting ended thirty minutes early without questions",
            "Everyone switched to speaking Spanish instead",
            "She used written slides without speaking out loud"
          ],
          answer: 0
        },
        {
          q: "What does Ana compare steady language learning to?",
          options: [
            "Memorizing an entire dictionary overnight",
            "Buying faster computer processors",
            "Running a single sprint without training",
            "Iterative software releases made of tiny daily commits"
          ],
          answer: 3
        }
      ]
    }
  },
  16: {
    fabi: {
      title: "Yesterday's Mystery: Where Was Fabi?",
      audioText: "Hi Ana! Sorry I missed your call yesterday afternoon. I was not at the radio station because our town library had its fiftieth birthday celebration! All afternoon, I was in the main reading hall taking photos and talking to retired teachers. My phone was on silent mode inside my backpack, and the stone walls blocked the signal anyway. Everything went great, and cake was delicious!",
      clozeWords: ["missed", "celebration", "backpack", "signal"],
      distractors: ["pocket", "battery"],
      questions: [
        {
          q: "Where was Fabi yesterday afternoon?",
          options: [
            "At the radio studio recording commercials",
            "At the town library's fiftieth birthday celebration",
            "At the dentist's office across town",
            "At home waiting for a repair technician"
          ],
          answer: 1
        },
        {
          q: "Why didn't Fabi hear Ana's phone call?",
          options: [
            "She left her phone on the kitchen table",
            "Her phone battery died on the bus",
            "Her phone was on silent in her backpack and stone walls blocked the signal",
            "She lent her phone to a retired teacher"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Yesterday Offline: Inside the Server Room",
      audioText: "By the way, if anyone wondered why my chat status stayed offline all yesterday morning, I was actually across town inside a hospital clinic helping a nonprofit upgrade their legacy patient scheduling server. Security policy required locking personal phones inside metal lockers at the entrance, so for four straight hours I was completely unreachable. Funny enough, working side by side with nurses and volunteer technicians reminded me why reliable software matters in the real world. When we finally migrated their records without losing a single appointment, the clinic director hugged us all. Yesterday was exhausting, yet deeply rewarding.",
      clozeWords: ["offline", "hospital", "lockers", "migrated"],
      distractors: ["warehouse", "deleted"],
      questions: [
        {
          q: "Where was Ana working all yesterday morning?",
          options: [
            "Inside a hospital clinic upgrading a nonprofit's scheduling server",
            "At an airport waiting for a delayed flight",
            "In a university classroom teaching beginners",
            "At a downtown data center fixing fiber cables"
          ],
          answer: 0
        },
        {
          q: "Why was Ana unreachable on chat for four hours?",
          options: [
            "The city experienced a widespread internet blackout",
            "She forgot her charger at home",
            "Security rules required locking personal phones in metal lockers",
            "Her chat account password had expired"
          ],
          answer: 2
        }
      ]
    }
  },
  17: {
    fabi: {
      title: "Story Time: My Very First Radio Article",
      audioText: "Let me tell you about my first journalism project six years ago. I was twenty-one, and my hands shook while holding the microphone! My professor sent me to interview an old shoemaker near the cathedral. I dropped my pen twice, and my first question came out backwards. Thankfully, the shoemaker smiled kindly, offered me sweet coffee, and told an unforgettable story about his father's workshop.",
      clozeWords: ["project", "shoemaker", "dropped", "workshop"],
      distractors: ["carpenter", "forgot"],
      questions: [
        {
          q: "Who did Fabi interview for her very first journalism project?",
          options: [
            "A famous football coach",
            "The bishop of the cathedral",
            "An old shoemaker near the cathedral",
            "Her university professor"
          ],
          answer: 2
        },
        {
          q: "How did the interviewee react when nervous Fabi dropped her pen?",
          options: [
            "He canceled the interview immediately",
            "He smiled kindly, offered sweet coffee, and shared a great story",
            "He asked her professor to send someone else",
            "He refused to speak while the microphone was on"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "First Shipped Code: The Parish Inventory App",
      audioText: "Looking back, the project that truly made me fall in love with software engineering was not a corporate dashboard; it was a scrappy web app I built during college for our parish food pantry. Volunteers were tracking hundreds of donated canned goods on wrinkled clipboards, staying late every Wednesday night counting boxes by hand. Truth be told, my early PHP code was clumsy and the buttons looked straight out of the nineties, yet the first evening those volunteers finished inventory forty minutes early and clapped around an old desktop computer, something clicked inside me. Software exists to lighten human burdens.",
      clozeWords: ["pantry", "clipboards", "clumsy", "burdens"],
      distractors: ["polished", "receipts"],
      questions: [
        {
          q: "Who did Ana build her memorable college web app for?",
          options: [
            "A campus bookstore selling textbooks",
            "A local delivery startup",
            "Her computer science department office",
            "Her parish food pantry volunteers"
          ],
          answer: 3
        },
        {
          q: "What happened on the first evening volunteers used Ana's app?",
          options: [
            "They finished counting inventory forty minutes early and clapped",
            "The old desktop computer crashed and lost the list",
            "They asked to return to paper clipboards immediately",
            "A software company offered to buy the program"
          ],
          answer: 0
        }
      ]
    }
  },
  18: {
    fabi: {
      title: "Monday Recap: Our Rainy Mountain Picnic",
      audioText: "Hi Ana, what a funny weekend chronicle! On Saturday morning, my cousins and I drove up to Pine Lake for a sunny picnic. Thirty minutes after we spread our blanket, dark clouds appeared and rain poured down! We ran laughing to a wooden shelter, shared homemade empanadas, and sang ninety-decade pop songs while watching ducks swim happily in the lake. Nobody cared about the rain!",
      clozeWords: ["cousins", "blanket", "shelter", "ducks"],
      distractors: ["rabbits", "umbrella"],
      questions: [
        {
          q: "What happened thirty minutes after Fabi and her cousins spread their picnic blanket?",
          options: [
            "Strong wind blew their basket into the water",
            "Dark clouds appeared and rain poured down",
            "A park ranger closed the lake trail",
            "They realized they forgot the food at home"
          ],
          answer: 1
        },
        {
          q: "How did the group spend the rest of the afternoon?",
          options: [
            "They drove straight home in silence",
            "They rented rooms at a mountain hotel",
            "They shared empanadas and sang songs under a wooden shelter",
            "They waited inside the car listening to sports radio"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Weekend Chronicles: Trading Screens for Trail Dust",
      audioText: "To be honest, after staring at pull requests all week, the last thing I wanted this past weekend was another indoors agenda. Early Saturday, two college friends and I packed thermoses of coffee, laced up hiking boots, and climbed the ridge trail overlooking St. Andrew's Valley. At the summit chapel, we caught our breath in crisp mountain air before roasting sandwiches over a camp stove. Funny enough, my legs felt sore all Sunday afternoon, yet after evening Mass and a quiet dinner at home, my mind felt sharper and lighter than any luxury spa weekend could ever have delivered.",
      clozeWords: ["thermoses", "summit", "crisp", "sharper"],
      distractors: ["muddy", "heavier"],
      questions: [
        {
          q: "Where did Ana and her college friends go early Saturday morning?",
          options: [
            "They hiked the ridge trail overlooking St. Andrew's Valley",
            "They attended a weekend software hackathon downtown",
            "They visited an indoor art museum in the capital",
            "They booked a luxury spa resort by the coast"
          ],
          answer: 0
        },
        {
          q: "How did Ana feel by Sunday evening despite having sore legs?",
          options: [
            "Regretful that she did not rest in bed all weekend",
            "Worried about unfinished office tasks",
            "Too tired to attend evening Mass",
            "Her mind felt sharper and lighter"
          ],
          answer: 3
        }
      ]
    }
  },
  19: {
    fabi: {
      title: "Memory Lane: Grandfather's Transistor Radio",
      audioText: "Talking about childhood memories makes me smile! When I was eight years old, I spent summers at my grandparents' small farm in the countryside. Every evening on the porch, my grandfather turned the silver knob on his old transistor radio. We listened to folk music, weather reports, and local stories under bright stars. Back then, I used a wooden spoon as my pretend microphone!",
      clozeWords: ["summers", "porch", "silver", "pretend"],
      distractors: ["golden", "garden"],
      questions: [
        {
          q: "Where did eight-year-old Fabi spend her summers?",
          options: [
            "At a beach house with her aunts",
            "At her grandparents' small farm in the countryside",
            "At a summer camp near the capital",
            "Inside her father's newspaper office"
          ],
          answer: 1
        },
        {
          q: "What object did young Fabi use as a pretend microphone?",
          options: [
            "A flashlight",
            "A hairbrush",
            "A wooden spoon",
            "A rolled-up magazine"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Roots & Curiosity: Taking Apart the Family Clock",
      audioText: "Funny enough, long before I knew what an algorithm was, my childhood curiosity drove my poor parents slightly crazy. When I was nine, I borrowed my dad's tiny screwdriver set and dismantled a broken alarm clock on our dining table just to see how the brass gears interlocked. Instead of scolding me, my mother sat beside me after rosary prayers and helped organize every spring inside an egg carton until we reassembled it together. Looking back, those warm roots gave me two lifelong gifts: fearless curiosity about how hidden systems work and deep gratitude for patient, loving family support.",
      clozeWords: ["dismantled", "gears", "scolding", "gratitude"],
      distractors: ["punishing", "batteries"],
      questions: [
        {
          q: "What did nine-year-old Ana take apart on the dining table?",
          options: [
            "A broken alarm clock",
            "A desktop computer keyboard",
            "Her brother's remote-controlled car",
            "An old sewing machine"
          ],
          answer: 0
        },
        {
          q: "How did Ana's mother respond when she saw the pieces?",
          options: [
            "She threw the broken parts into the trash",
            "She forbade Ana from touching tools again",
            "She sat beside Ana and helped organize the springs in an egg carton",
            "She took the clock to a professional watchmaker"
          ],
          answer: 2
        }
      ]
    }
  },
  20: {
    fabi: {
      title: "Asking Directions: Finding the Book Fair",
      audioText: "Pardon me, ma'am! It is my first morning visiting this city, and I am looking for the International Book Fair at River Hall. Am I walking the right way? Oh, thank you so much! So I walk straight past two traffic lights, turn left at the stone fountain, and cross the pedestrian bridge. Could I also take the green tram if my bag feels heavy?",
      clozeWords: ["visiting", "straight", "fountain", "bridge"],
      distractors: ["tunnel", "corner"],
      questions: [
        {
          q: "Where is Fabi trying to go?",
          options: [
            "The central railway station",
            "The International Book Fair at River Hall",
            "The city science museum",
            "A neighborhood botanical garden"
          ],
          answer: 1
        },
        {
          q: "Where should Fabi turn left according to the directions she repeats?",
          options: [
            "At the first bakery",
            "At the green tram depot",
            "At the post office tower",
            "At the stone fountain"
          ],
          answer: 3
        }
      ]
    },
    ana: {
      title: "City Transit: Learning a City on Foot and Rail",
      audioText: "To be honest, whenever I land in a new city for a developer conference, I avoid ride-share cars on day one if public transit is safe and accessible. Buying a reloadable metro card and figuring out tram transfers forces you to actually observe the city's rhythm rather than gliding past behind tinted windows. In Vienna last spring, getting off one tram stop early led me past a stunning baroque church where a string quartet was rehearsing with the wooden doors wide open. At the end of the day, smart navigation leaves a tiny margin for wonder along the route.",
      clozeWords: ["accessible", "transfers", "rhythm", "margin"],
      distractors: ["highways", "schedule"],
      questions: [
        {
          q: "Why does Ana prefer public transit over ride-share cars on her first day in a new city?",
          options: [
            "It helps her observe the city's real rhythm instead of gliding past",
            "Her company refuses to reimburse taxi receipts",
            "She gets motion sickness inside small cars",
            "Ride-share apps never work on her phone abroad"
          ],
          answer: 0
        },
        {
          q: "What unexpected discovery did Ana make in Vienna after getting off one tram stop early?",
          options: [
            "A famous outdoor Christmas market",
            "A baroque church where a string quartet was rehearsing",
            "An antique bookstore selling rare computer manuals",
            "A riverside café serving homemade strudel"
          ],
          answer: 1
        }
      ]
    }
  },
  21: {
    fabi: {
      title: "Pilgrim Diary: Early Walk to the Sanctuary",
      audioText: "Good morning from the hillside trail! Today my parish youth group walked eight kilometers before sunrise to visit the Sanctuary of Our Lady. My shoes are dusty, and my legs feel tired, yet my heart is very peaceful. Along the stone path, strangers shared water, oranges, and kind smiles. There is a big difference between rushing like a tourist and walking slowly like a pilgrim.",
      clozeWords: ["sunrise", "dusty", "strangers", "pilgrim"],
      distractors: ["crowded", "traveler"],
      questions: [
        {
          q: "How far did Fabi and her parish group walk before sunrise?",
          options: [
            "Three kilometers",
            "Five kilometers",
            "Eight kilometers",
            "Twenty kilometers"
          ],
          answer: 2
        },
        {
          q: "What did people share along the stone path?",
          options: [
            "Maps and train tickets",
            "Water, oranges, and kind smiles",
            "Umbrellas and heavy coats",
            "Songbooks and candles"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "Pilgrim Mindset: Traveling Light on Purpose",
      audioText: "Walking a stretch of the Camino in northern Spain two autumns ago completely rewired how I think about travel—and honestly, about life in general. Tourism often treats places like checklist items to photograph and consume, whereas pilgrimage asks what you are willing to leave behind. Carrying everything on your back for twenty kilometers a day teaches ruthless clarity about weight, pride, and pace. Funny enough, sharing evening soup at a simple hostel with nurses, students, and retirees from six countries dissolved every social barrier within minutes. Meaningful travel transforms the traveler long before you reach the cathedral steps.",
      clozeWords: ["checklist", "pilgrimage", "hostel", "barrier"],
      distractors: ["souvenir", "luggage"],
      questions: [
        {
          q: "How does Ana contrast tourism with pilgrimage?",
          options: [
            "Tourism is always cheaper than walking a pilgrimage",
            "Pilgrimage requires booking luxury hotels months ahead",
            "Tourism treats places like a checklist to consume, while pilgrimage asks what to leave behind",
            "Tourism happens only in cities, while pilgrimage avoids towns completely"
          ],
          answer: 2
        },
        {
          q: "What happened over evening soup at the simple Camino hostel?",
          options: [
            "Everyone stayed silent reading their own phones",
            "Social barriers dissolved among travelers from six countries",
            "Ana had to fix the hostel's broken wireless router",
            "A storm trapped the hikers indoors for three days"
          ],
          answer: 1
        }
      ]
    }
  },
  22: {
    fabi: {
      title: "Lost in Lisbon: Offline Map Rescue",
      audioText: "Ana, thank goodness for your travel tip! While walking through narrow cobblestone streets in an old historic district today, my phone lost mobile data between tall buildings. Three winding alleys looked identical, with blue tiles and laundry hanging overhead! Instead of panicking, I opened my offline map, spotted a yellow tram climbing the hill, and asked a friendly baker which square led back downtown.",
      clozeWords: ["narrow", "alleys", "tiles", "friendly"],
      distractors: ["avenues", "nervous"],
      questions: [
        {
          q: "Why did Fabi lose mobile data while exploring the historic district?",
          options: [
            "She forgot to pay her monthly phone bill",
            "Tall buildings along narrow cobblestone streets blocked her connection",
            "She accidentally switched her phone into airplane mode",
            "Her SIM card fell out of the tray"
          ],
          answer: 1
        },
        {
          q: "How did Fabi find her way back downtown?",
          options: [
            "She hired a tour guide on a bicycle",
            "She waited two hours for her internet signal to return",
            "She followed a group of loud tourists into a museum",
            "She checked her offline map, spotted a yellow tram, and asked a baker"
          ],
          answer: 3
        }
      ]
    },
    ana: {
      title: "Foreign Streets: When GPS Fails Abroad",
      audioText: "Come to think of it, relying blindly on blue GPS dots has eroded our natural sense of orientation in unfamiliar cities. Last autumn in Prague, winding medieval lanes confused my phone's compass so badly that the arrow spun in circles while drizzle started falling. Rather than staring harder at glass, I tucked my phone away, oriented myself using the river bend and cathedral spires on the skyline, and politely asked a bookshop owner for directions in slow English. Truth be told, looking up from your screen not only gets you un-lost faster; it reconnects you with real human kindness.",
      clozeWords: ["orientation", "compass", "spires", "kindness"],
      distractors: ["satellites", "shortcuts"],
      questions: [
        {
          q: "What happened to Ana's phone navigation in Prague's medieval lanes?",
          options: [
            "The compass got confused and the arrow spun in circles",
            "The screen cracked after slipping on wet cobblestones",
            "The map app displayed street names in the wrong city",
            "The battery shut down instantly in the cold wind"
          ],
          answer: 0
        },
        {
          q: "Which landmarks helped Ana orient herself once she put her phone away?",
          options: [
            "Highway billboards and subway entrances",
            "A tall television tower and a stadium",
            "The river bend and cathedral spires on the skyline",
            "Numbered street grids running north to south"
          ],
          answer: 2
        }
      ]
    }
  },
  23: {
    fabi: {
      title: "Hotel Desk: Early Arrival Check-In",
      audioText: "Good afternoon! I have a reservation for two nights under the name Fabiana Morales. Here are my passport and booking confirmation number. I know official check-in starts at three o'clock, and it is only one thirty right now. If my room is not ready yet, could I leave my blue suitcase in the storage room? Also, what time do you serve breakfast downstairs tomorrow?",
      clozeWords: ["reservation", "passport", "suitcase", "breakfast"],
      distractors: ["blanket", "elevator"],
      questions: [
        {
          q: "Why does Fabi ask about the hotel storage room?",
          options: [
            "Her suitcase wheel broke at the airport",
            "She arrived at one thirty, before the three o'clock check-in time",
            "She is checking out today and catching a midnight flight",
            "Her room closet is too small for winter coats"
          ],
          answer: 1
        },
        {
          q: "What extra question does Fabi ask the receptionist at the end?",
          options: [
            "What password unlocks the hotel wireless network",
            "Where the nearest pharmacy is located",
            "What time breakfast is served downstairs tomorrow",
            "Whether the hotel offers an airport shuttle bus"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Travel Smoothly: Airport Gates and Late Check-Ins",
      audioText: "To be honest, nothing tests a traveler's composure quite like a two-hour gate delay followed by a midnight hotel arrival after cross-border flights. Years of conference travel taught me three golden rules: keep medications and chargers in your carry-on, message the hotel front desk ahead whenever a flight gets pushed back so they hold your room, and treat tired gate agents with genuine warmth. Last winter in Munich, while frustrated passengers shouted over a weather delay, thanking the desk clerk calmly earned me wise rebooking advice and a quiet corner room upon arrival. Courtesy travels remarkably well everywhere.",
      clozeWords: ["composure", "medications", "frustrated", "warmth"],
      distractors: ["impatience", "souvenirs"],
      questions: [
        {
          q: "Why does Ana recommend messaging the hotel front desk when a flight is delayed?",
          options: [
            "So they hold your room for a late arrival",
            "So they send a free limousine to the terminal",
            "So they refund the entire stay automatically",
            "So they keep the hotel restaurant kitchen open all night"
          ],
          answer: 0
        },
        {
          q: "What happened in Munich when Ana thanked the desk clerk calmly during a weather delay?",
          options: [
            "Her flight took off early without waiting for others",
            "She received free first-class tickets for a whole year",
            "The airline paid for a five-star mountain resort",
            "She received wise rebooking advice and later got a quiet corner room"
          ],
          answer: 3
        }
      ]
    }
  },
  24: {
    fabi: {
      title: "At the Pharmacy: Soothing a Sore Throat",
      audioText: "Good morning, pharmacist! I am a radio reporter, and I woke up today with a scratchy sore throat and a mild headache, though I have no fever. Tomorrow afternoon I have an important interview to record, so I really need my voice back! Could you recommend gentle honey lozenges and something safe that does not cause drowsiness? I will also drink warm ginger tea.",
      clozeWords: ["throat", "fever", "voice", "drowsiness"],
      distractors: ["allergy", "stomach"],
      questions: [
        {
          q: "Which symptoms does Fabi describe to the pharmacist?",
          options: [
            "A high fever and a twisted ankle",
            "A scratchy sore throat and a mild headache without fever",
            "An earache and dizziness after flying",
            "A stomach ache from spicy restaurant food"
          ],
          answer: 1
        },
        {
          q: "What side effect does Fabi want to avoid in her medicine?",
          options: [
            "Dry skin",
            "Hunger",
            "Drowsiness",
            "Hiccups"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Listening to Your Body Before Burnout Speaks",
      audioText: "Truth be told, high-achieving professionals often treat minor symptoms—tension headaches, scratchy throats, or shallow sleep—as annoying interruptions to medicate away so they can squeeze in one more sprint meeting. Two winters ago, ignoring early exhaustion landed me in a foreign pharmacy trying to explain sinus congestion in broken phrases before a keynote talk. The kind pharmacist handed me saline spray and herbal lozenges, then looked over her glasses and said gently, 'Medicine helps, yet sleep heals.' She was completely right. Honoring our physical limits is part of wise stewardship, not weakness, and real rest restores clarity fastest.",
      clozeWords: ["symptoms", "exhaustion", "congestion", "weakness"],
      distractors: ["infection", "ambition"],
      questions: [
        {
          q: "What wise advice did the pharmacist give Ana along with the saline spray and lozenges?",
          options: [
            "'Medicine helps, yet sleep heals.'",
            "'Drink double espresso before your speech.'",
            "'Never travel during winter months.'",
            "'Take antibiotics for every minor headache.'"
          ],
          answer: 0
        },
        {
          q: "How does Ana view honoring our physical limits?",
          options: [
            "As a sign of poor career commitment",
            "As an excuse to miss difficult project deadlines",
            "As something only older workers need to worry about",
            "As wise stewardship rather than weakness"
          ],
          answer: 3
        }
      ]
    }
  },
  25: {
    fabi: {
      title: "Lost & Found Desk: My Green Canvas Bag",
      audioText: "Excuse me, sir! Ten minutes ago I got off the Blue Line bus at Cathedral Plaza, and I realized I left my small green canvas bag on the seat behind the driver. Inside there is a black press notebook with my phone number on page one, plus a silver rosary case. There is no cash inside, yet those interview notes mean everything to me!",
      clozeWords: ["canvas", "driver", "rosary", "notes"],
      distractors: ["wallet", "camera"],
      questions: [
        {
          q: "Where did Fabi leave her green canvas bag?",
          options: [
            "At a table outside a coffee shop",
            "On the seat behind the driver on the Blue Line bus",
            "Inside a taxi near the airport",
            "On a bench inside the cathedral"
          ],
          answer: 1
        },
        {
          q: "What items are inside Fabi's missing bag?",
          options: [
            "Her laptop and passport",
            "Two hundred dollars in cash and house keys",
            "A black press notebook with her phone number and a silver rosary case",
            "A new microphone and winter gloves"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Staying Calm When Travel Plans Go Sideways",
      audioText: "Funny enough, you never truly test your emergency backups until something vanishes mid-trip. Last year at a crowded train station in Milan, I reached into my coat pocket and realized my leather cardholder had slipped out somewhere near the ticket kiosk. For ten seconds my pulse raced. Then systematic habits kicked in: I froze both cards through my banking app, walked calmly to the station security booth with a clear description, and prayed a quick prayer to Saint Anthony. Believe it or not, an elderly commuter had turned it in untouched three minutes earlier. Preparation plus honesty saves the day.",
      clozeWords: ["vanishes", "kiosk", "systematic", "commuter"],
      distractors: ["panicked", "conductor"],
      questions: [
        {
          q: "What was Ana's first practical step after realizing her cardholder was missing?",
          options: [
            "She froze both cards through her banking app",
            "She ran back onto the moving train",
            "She canceled her entire trip home",
            "She borrowed cash from strangers on the platform"
          ],
          answer: 0
        },
        {
          q: "How did Ana get her leather cardholder back?",
          options: [
            "It had been inside her suitcase the whole time",
            "The airline mailed it to her office two weeks later",
            "She found it lying under a café chair",
            "An elderly commuter had turned it in untouched to station security"
          ],
          answer: 3
        }
      ]
    }
  },
  26: {
    fabi: {
      title: "Recommendation: A Documentary That Moved Me",
      audioText: "Ana, last night I watched a wonderful short documentary called Voices of the Harbor. It follows three elderly fishermen and a young marine biologist working together to clean plastic from their coastal village. The cinematography was simple and honest, with beautiful guitar music at sunset. Nobody acted like a superhero; they just cared for their neighbors and creation. You must watch it this weekend!",
      clozeWords: ["fishermen", "plastic", "coastal", "creation"],
      distractors: ["desert", "fiction"],
      questions: [
        {
          q: "What is the documentary Voices of the Harbor about?",
          options: [
            "Famous sailors racing yachts across the ocean",
            "Three elderly fishermen and a young marine biologist cleaning their coast",
            "Engineers building a giant cargo port",
            "Musicians recording an album on an island"
          ],
          answer: 1
        },
        {
          q: "What impressed Fabi most about the people in the film?",
          options: [
            "They became wealthy celebrities after filming",
            "They used expensive underwater robots",
            "Nobody acted like a superhero; they simply cared for neighbors and creation",
            "They wrote dramatic speeches for television"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Books & Film: Stories That Leave Us Better",
      audioText: "To be honest, streaming platforms make it effortless to binge glossy thrillers that spike our adrenaline at midnight yet leave us strangely hollow afterward. Lately, I have been much more selective about the books and documentaries I invite into my evenings. Last week I finished reading an extraordinary memoir about community radio journalists keeping isolated mountain towns connected during winter floods, and it lingered in my thoughts for days. At the end of the day, great storytelling does more than distract us from reality; it sharpens our conscience, widens our compassion, and reminds us what quiet courage looks like.",
      clozeWords: ["glossy", "selective", "memoir", "conscience"],
      distractors: ["comedy", "passive"],
      questions: [
        {
          q: "What was the memoir Ana finished reading last week about?",
          options: [
            "Community radio journalists connecting mountain towns during winter floods",
            "Silicon Valley founders launching a smartphone company",
            "Astronauts training for a lunar mission",
            "Medieval architects designing stone bridges"
          ],
          answer: 0
        },
        {
          q: "According to Ana, what does great storytelling do beyond entertaining us?",
          options: [
            "It teaches us how to write faster computer programs",
            "It helps us fall asleep within five minutes",
            "It replaces real conversations with friends",
            "It sharpens our conscience, widens compassion, and shows quiet courage"
          ],
          answer: 3
        }
      ]
    }
  },
  27: {
    fabi: {
      title: "Feast Day Joy: Lanterns in the Square",
      audioText: "Happy patron saint feast day! Every autumn on October fourth, our neighborhood celebrates Saint Francis with music, flowers, and warm sweet bread after evening Mass. Families hang paper lanterns along their balconies, and children bring their pets to the church steps for a joyful blessing—even turtles and sleepy cats! Afterward, neighbors share hot chocolate in the plaza. Traditions like this unite every generation.",
      clozeWords: ["celebrates", "lanterns", "turtles", "generation"],
      distractors: ["fireworks", "parades"],
      questions: [
        {
          q: "What special tradition happens on the church steps for Saint Francis's feast day?",
          options: [
            "Children bring their pets, including turtles and cats, for a blessing",
            "Local painters auction landscapes for charity",
            "Runners start a midnight marathon",
            "Students perform a Shakespeare play"
          ],
          answer: 0
        },
        {
          q: "What do neighbors share in the plaza after the evening celebration?",
          options: [
            "Cold lemonade and fruit",
            "Hot chocolate",
            "Roasted chestnuts and cider",
            "Ice cream cones"
          ],
          answer: 1
        }
      ]
    },
    ana: {
      title: "Living Traditions: Why Feast Days Anchor Modern Life",
      audioText: "Come to think of it, modern digital life can feel oddly timeless in a flat, exhausting way—every week looks like the same grid of calendar blocks and sprint deadlines. That is why liturgical seasons and family feast days feel like fresh oxygen to me. Whether we are blessing Advent wreaths, baking my grandmother's cinnamon bread for a patron saint's feast, or gathering godparents and cousins around a noisy courtyard table, traditions root us in a story much larger than ourselves. Funny enough, celebrating together reminds us that joy is meant to be shared aloud, across generations, with grateful hearts.",
      clozeWords: ["liturgical", "wreaths", "godparents", "grateful"],
      distractors: ["fireworks", "ceremony"],
      questions: [
        {
          q: "Why does Ana say modern digital weeks can feel exhausting?",
          options: [
            "Because computer screens flicker too brightly at night",
            "Because every week can blur into the same flat grid of calendar blocks and deadlines",
            "Because software companies ban all national holidays",
            "Because video calls use too much internet bandwidth"
          ],
          answer: 1
        },
        {
          q: "How do family and liturgical traditions help us, according to Ana?",
          options: [
            "They eliminate the need to plan work schedules",
            "They guarantee everyone cooks professional meals",
            "They root us in a larger story and remind us joy is shared across generations",
            "They replace daily personal prayer completely"
          ],
          answer: 2
        }
      ]
    }
  },
  28: {
    fabi: {
      title: "Human Story: The Mechanic Who Builds Wheelchairs",
      audioText: "Today I interviewed Don Samuel, a retired bicycle mechanic with grease on his hands and the brightest smile in town. Five years ago, he noticed poor families could not afford pediatric wheelchairs. Since then, inside his small garage, he has repaired and adapted seventy wheelchairs for free using donated parts! He told me, 'God gave me two healthy hands to serve my neighbors.'",
      clozeWords: ["mechanic", "brightest", "garage", "healthy"],
      distractors: ["factory", "wealthy"],
      questions: [
        {
          q: "What has Don Samuel been doing inside his small garage for five years?",
          options: [
            "Selling luxury racing bicycles to tourists",
            "Repairing and adapting seventy wheelchairs for free using donated parts",
            "Teaching teenagers how to drive motorcycles",
            "Restoring antique wooden carriages for museums"
          ],
          answer: 1
        },
        {
          q: "Why did Don Samuel say he does this work?",
          options: [
            "To appear on national television news",
            "To win a city engineering prize",
            "Because God gave him two healthy hands to serve his neighbors",
            "Because his grandchildren asked him to open a shop"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "Quiet Heroes: Open-Source Code for Blind Readers",
      audioText: "To be honest, tech headlines obsess over billionaire founders, yet the most inspiring story I encountered this year came from a quiet open-source maintainer in Poland. After his younger sister began losing her eyesight, he spent three years of evenings writing free screen-reader plugins so blind students could navigate math formulas and programming tutorials independently. He never sought venture capital or flashy press releases; soon dozens of volunteer developers worldwide began contributing translations and voice improvements. At the end of the day, love expressed through patient craft moves mountains quietly, proving technology shines brightest when serving overlooked neighbors.",
      clozeWords: ["maintainer", "eyesight", "formulas", "overlooked"],
      distractors: ["investors", "celebrity"],
      questions: [
        {
          q: "What inspired the developer in Poland to build free screen-reader plugins?",
          options: [
            "His younger sister began losing her eyesight",
            "A university offered him a large research grant",
            "He wanted to pitch a startup to venture capitalists",
            "His employer assigned him to an accessibility department"
          ],
          answer: 0
        },
        {
          q: "What do the plugins help blind students navigate independently?",
          options: [
            "Subway ticket machines in European capitals",
            "Online grocery shopping catalogs",
            "Digital music recording studios",
            "Math formulas and programming tutorials"
          ],
          answer: 3
        }
      ]
    }
  },
  29: {
    fabi: {
      title: "Studio Intro: Welcome to Bridges & Voices!",
      audioText: "Good evening everyone, and welcome to Bridges and Voices, our special Friday travel and technology segment! I am your host Fabiana Morales, bringing you human stories from local streets and distant cities. Joining me at the second microphone is software engineer Ana, who translates big digital trends into clear everyday wisdom. Tonight we explore smart travel tips, offline maps, and friendly conversations abroad!",
      clozeWords: ["segment", "distant", "wisdom", "explore"],
      distractors: ["weather", "predict"],
      questions: [
        {
          q: "What is the name of Fabi and Ana's special Friday radio segment?",
          options: [
            "Code and Coffee Morning",
            "Bridges and Voices",
            "City Traffic Live",
            "Sunday Parish Hour"
          ],
          answer: 1
        },
        {
          q: "How does Fabi introduce Ana's role on the show?",
          options: [
            "As a travel agent booking listener vacations",
            "As the station's sound hardware technician",
            "As a software engineer who translates digital trends into everyday wisdom",
            "As a foreign news correspondent calling from London"
          ],
          answer: 2
        }
      ]
    },
    ana: {
      title: "On Air Together: Co-Hosting Tech & Travel",
      audioText: "Thank you for that warm welcome, Fabi, and good evening to everyone tuning in on their drive home! Funny enough, putting a journalist and a backend engineer behind two studio microphones turns out to be the ideal pairing for modern travel news. While airlines roll out biometric boarding gates and instant translation earbuds, travelers still crave authentic human connection once they step outside the terminal. Over the next twenty minutes, Fabi and I will unpack which travel apps genuinely protect your peace of mind, how to guard personal data on public networks, and why curiosity remains your best passport.",
      clozeWords: ["pairing", "biometric", "authentic", "networks"],
      distractors: ["satellites", "corporate"],
      questions: [
        {
          q: "Which modern airport and travel technologies does Ana mention?",
          options: [
            "Biometric boarding gates and instant translation earbuds",
            "Self-driving hotel buses and robot luggage carriers",
            "Virtual reality headsets replacing real flights",
            "Solar-powered supersonic passenger planes"
          ],
          answer: 0
        },
        {
          q: "According to Ana, what remains a traveler's best passport?",
          options: [
            "An expensive international data plan",
            "A luxury credit card lounge pass",
            "Curiosity",
            "Five suitcases of equipment"
          ],
          answer: 2
        }
      ]
    }
  },
  30: {
    fabi: {
      title: "Day 30 Celebration: Look How Far We Came!",
      audioText: "Ana, we reached Day Thirty! One month ago, I felt shy saying simple sentences into my microphone. Now I can introduce myself, order coffee, ask travel directions, tell childhood memories, and interview guests in English! My mistakes do not scare me anymore because every conversation is practice. Thank God for your friendship and encouragement. Let's celebrate tonight with cinnamon pie and keep going!",
      clozeWords: ["reached", "sentences", "mistakes", "friendship"],
      distractors: ["lessons", "grammar"],
      questions: [
        {
          q: "How has Fabi's attitude toward making mistakes changed after thirty days?",
          options: [
            "She avoids speaking until every sentence is memorized",
            "Mistakes do not scare her anymore because every conversation is practice",
            "She lets software correct her voice recordings automatically",
            "She only speaks English when nobody else is listening"
          ],
          answer: 1
        },
        {
          q: "How does Fabi suggest celebrating tonight?",
          options: [
            "Going to a late movie downtown",
            "Buying new laptops at the mall",
            "Taking a week off from speaking English",
            "Sharing cinnamon pie and keeping their momentum going"
          ],
          answer: 3
        }
      ]
    },
    ana: {
      title: "Milestone Reflection: Gratitude at Day Thirty",
      audioText: "All things considered, reaching Day Thirty together feels like standing at a scenic mountain overlook where you can finally see how far the winding trail has brought you. A month ago, Fabi worried about basic verb tenses, and I wanted my spoken English in high-stakes engineering discussions to sound warmer, more nuanced, and less stiff. Funny enough, showing up faithfully for thirty days transformed both of us—not through magic shortcuts, but through steady grace, honest laughter, and shared encouragement. At the end of the day, communication is an act of love, and our richest chapters are just beginning.",
      clozeWords: ["overlook", "nuanced", "faithfully", "chapters"],
      distractors: ["fluent", "effortless"],
      questions: [
        {
          q: "What personal speaking goal did Ana have thirty days ago?",
          options: [
            "To sound warmer, more nuanced, and less stiff in high-stakes engineering discussions",
            "To memorize legal contracts word for word",
            "To eliminate every pause while reading news scripts",
            "To pass an academic grammar exam for university admission"
          ],
          answer: 0
        },
        {
          q: "What does Ana credit for transforming both her and Fabi over the first thirty days?",
          options: [
            "Expensive private tutors and weekend cramming",
            "Magic memorization shortcuts",
            "Steady grace, honest laughter, and shared encouragement",
            "Automated translation tools during conversations"
          ],
          answer: 2
        }
      ]
    }
  }
};
