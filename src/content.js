import { collectionCards } from './collectionCards';

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.nrstrength.app';
export const PRIVACY_POLICY_URL = 'https://sites.google.com/view/nrstrength-privacy/pagina-de-pornire';

export const content = {
  en: {
    nav: {
      features: "Features",
      pricing: "Free vs Pro",
      download: "Get the App",
      cards: "Gallery"
    },
    hero: {
      eyebrow: "Offline-first gym log",
      title: "Log the set. Level up.",
      subtitle: "A fast, modern workout tracker and strength log with built-in RPG progression. Open the app and start lifting — no account wall.",
      cta: "Get it on Google Play",
      secondary: "See Free vs Pro",
      trailer: "Watch Trailer",
      developer: "Vanra Systems"
    },
    features: {
      title: "Built for the gym floor",
      subtitle: "Clean logging first. Progression, analytics, and tools when you want them.",
      items: [
        {
          icon: "🏋️",
          title: "Fast Workout Logging",
          desc: "Hevy-style set table: SET | PREVIOUS | KG/LB | REPS | ✓. Automatic rest timer, instant PR badges, and a post-workout summary with volume, PRs, and XP."
        },
        {
          icon: "📊",
          title: "Smart Progress & Analytics",
          desc: "Workout History, 1RM tracking, Muscle Balance, Readiness & Recovery, and a Plate Calculator for the next working set."
        },
        {
          icon: "⚔️",
          title: "RPG Progression Loop",
          desc: "Level up from real workouts. Daily Quests, Medals, Hall of Fame, and unlockable Themes keep consistency visible."
        },
        {
          icon: "🧭",
          title: "3-Step Plan Wizard",
          desc: "Instant starter routines tailored to goal, days per week, and equipment. Offline, with zero login wall."
        },
        {
          icon: "🥗",
          title: "Nutrition & Fasting Tools",
          desc: "Calorie and macro targets, an intermittent fasting timer, and a barcode scanner — tucked neatly in Tools."
        },
        {
          icon: "🔒",
          title: "Offline & Private",
          desc: "Works in gyms with bad signal. Your training log stays on device unless you choose features that need the network."
        }
      ],
      suggest_cta: "Have an idea? Suggest a feature"
    },
    pricing: {
      title: "Free vs NRStrength Pro",
      subtitle: "Log every session for free. Upgrade in the app when you want unlimited plans, deeper analytics, and no ads.",
      note: "Monthly and yearly Pro subscriptions are available in-app via Google Play. Prices are shown at checkout.",
      free: {
        name: "Free",
        price: "Start lifting",
        cta: "Download free",
        items: [
          "Unlimited workout logging",
          "Up to 4 saved routines",
          "Up to 7 custom exercises",
          "Rest timer and Plate Calculator",
          "Basic RPG quests and history",
          "Basic macros and fasting"
        ]
      },
      pro: {
        name: "NRStrength Pro",
        price: "Monthly / Yearly",
        cta: "See Pro in the app",
        items: [
          "Unlimited routines and custom exercises",
          "Super Coach and progression suggestions",
          "Advanced analytics: Muscle Balance, 1RM insights, Prediction, Readiness",
          "All Theme Shop themes",
          "CSV / PDF export",
          "Nutrition Coach and Barcode Scanner",
          "100% ad-free"
        ]
      }
    },
    faq: {
      title: "Questions lifters ask",
      list: [
        { q: "Do I need an account to start?", a: "No. NRStrength is built to log workouts immediately. There is no mandatory login wall before your first session." },
        { q: "Does it work offline?", a: "Yes. Core logging is offline-first, so a dead gym signal does not block the set table, rest timer, or history." },
        { q: "Is logging free?", a: "Yes. Unlimited workout logging is on the Free tier. Pro is optional and unlocks unlimited routines, advanced analytics, Super Coach, themes, export, Nutrition Coach, barcode scanning, and an ad-free experience." },
        { q: "Where do I subscribe to Pro?", a: "Pro monthly and yearly plans are sold in the Android app through Google Play. This site does not list a fixed price." }
      ]
    },
    roadmap: {
      title: "From notebook to a serious gym log",
      subtitle: "NRStrength started as a faster way to record sets. It is now a strength log with RPG progression.",
      items: [
        { title: "The notebook problem", desc: "Workouts lived on paper. The first goal was a faster log that remembered previous sets." },
        { title: "A real training log", desc: "Routines, history, rest timing, and strength numbers moved into the app." },
        { title: "Google Play launch", desc: "NRStrength shipped on Android so lifters could track sessions without a spreadsheet." },
        { title: "Hevy-style logging", desc: "The set table, previous performance, rest timer, PR badges, and post-workout summary became the core loop." },
        { title: "RPG progression", desc: "Daily Quests, Medals, Hall of Fame, and Themes turned consistency into a visible climb." },
        { title: "Free and Pro", desc: "Unlimited logging stays free. Pro adds unlimited plans, Super Coach, advanced analytics, export, nutrition tools, and no ads." }
      ]
    },
    footer: {
      rights: "All rights reserved.",
      slogan: "A Vanra Systems app. Built for lifters who want a fast log and a reason to come back.",
      privacy: "Privacy Policy",
      terms: "Terms & Medical"
    },
    coach: {
      title: "Super Coach",
      subtitle: "Progression suggestions for the next session",
      intro: "Super Coach is a Pro tool inside NRStrength. It looks at the work you already logged and suggests how to progress — more load, more reps, or a smarter next target. It is an in-app training aid for your own sessions.",
      strategist: {
        title: "Next-set guidance",
        role: "Progression",
        desc: "Uses your recent sets and history to suggest the next working numbers instead of guessing from memory.",
        phases: ["Load", "Reps", "Volume"]
      },
      architect: {
        title: "Plan fit",
        role: "Routines",
        desc: "Helps you stay on the routine you built or generated with the 3-step wizard."
      },
      guardian: {
        title: "Honest limits",
        role: "Free vs Pro",
        desc: "Free still logs every workout. Super Coach and deeper progression suggestions are part of NRStrength Pro."
      },
      spotter: {
        title: "On the gym floor",
        role: "During the session",
        desc: "Keep the set table fast. Suggestions stay secondary to logging the work in front of you."
      },
      gamification: {
        title: "Tied to real work",
        role: "XP from sessions",
        desc: "Progression still starts with completed sets. RPG rewards follow the log, not the other way around."
      }
    },
    pages: {
      training: "Log",
      nutrition: "Tools",
      profile: "RPG",
      coach_btn: "See Super Coach",
      future: "Updates"
    },
    futurePage: {
      title: "Product updates",
      subtitle: "What shipped, and what we are tightening next.",
      categories: {
        planned: "Next",
        in_progress: "In progress",
        done: "Shipped"
      },
      items: [
        { id: 1, title: "Faster set logging", category: "done", votes: 0, desc: "Hevy-style set table with previous performance, rest timer, and PR badges." },
        { id: 2, title: "RPG progression loop", category: "done", votes: 0, desc: "Levels, Daily Quests, Medals, Hall of Fame, and unlockable Themes." },
        { id: 3, title: "3-step Plan Wizard", category: "done", votes: 0, desc: "Starter routines from goal, days per week, and equipment — offline." },
        { id: 4, title: "Nutrition and fasting in Tools", category: "done", votes: 0, desc: "Macro targets, intermittent fasting timer, and barcode scanner." },
        { id: 5, title: "Pro analytics polish", category: "in_progress", votes: 0, desc: "Clearer Muscle Balance, 1RM insights, Prediction, and Readiness views." },
        { id: 6, title: "Export and Theme Shop", category: "in_progress", votes: 0, desc: "CSV/PDF export and the full Theme Shop for Pro." },
        { id: 7, title: "Faster first session", category: "planned", votes: 0, desc: "A shorter path from install to the first logged set." }
      ]
    },
    trainingPage: {
      title: "Fast workout logging",
      subtitle: "A clean set table for real sessions. Previous numbers stay visible so you can beat last week without hunting through notes.",
      zones: [
        {
          id: 1,
          name: "Set table",
          icon: "1️⃣",
          desc: "SET | PREVIOUS | KG/LB | REPS | ✓",
          details: [
            "Log working sets in a compact table built for between-set speed.",
            "Previous performance sits next to the current set.",
            "Switch KG/LB without rebuilding the workout."
          ]
        },
        {
          id: 2,
          name: "Rest timer",
          icon: "⏱️",
          desc: "Starts when the set is done.",
          details: [
            "Automatic rest timer after you check off a set.",
            "Stay on the clock without leaving the log.",
            "Jump back in when the rest window ends."
          ]
        },
        {
          id: 3,
          name: "PRs and summary",
          icon: "🏆",
          desc: "Know when you beat the book.",
          details: [
            "Instant PR badges when a set is a new best.",
            "Post-workout summary with volume, PRs, and XP.",
            "History keeps the session available for the next visit."
          ]
        },
        {
          id: 4,
          name: "Plan Wizard",
          icon: "🧭",
          desc: "Three steps to a starter routine.",
          details: [
            "Pick a goal, days per week, and equipment.",
            "Get a starter routine without creating an account.",
            "Save up to 4 routines on Free; unlimited on Pro."
          ]
        },
        {
          id: 5,
          name: "Plate Calculator",
          icon: "🧮",
          desc: "Load the bar without mental math.",
          details: [
            "See which plates to put on each side.",
            "Useful on Free and Pro.",
            "Keep the calculator next to the working weight."
          ]
        }
      ],
      tech_title: "Progress you can check",
      tech_subtitle: "History, strength numbers, and recovery tools around the log.",
      tech_stack: [
        { title: "Workout History", desc: "Open past sessions and reuse what actually happened." },
        { title: "1RM tracking", desc: "Follow estimated one-rep max as your working sets climb." },
        { title: "Muscle Balance", desc: "See whether push, pull, and legs are drifting apart. Advanced view is Pro." },
        { title: "Readiness & Recovery", desc: "A simple check-in before you decide how hard to push. Advanced readiness is Pro." }
      ]
    },
    profilePage: {
      title: "RPG progression",
      subtitle: "The game layer sits on top of real workouts. Finish the session, earn the climb.",
      zones: [
        {
          id: 1,
          name: "Levels from training",
          icon: "⬆️",
          desc: "XP comes from completed work.",
          details: [
            "Level up from real workouts, not empty taps.",
            "Post-workout summary includes the XP you just earned.",
            "The log stays the source of truth."
          ]
        },
        {
          id: 2,
          name: "Daily Quests",
          icon: "📜",
          desc: "Small targets that pull you back in.",
          details: [
            "Basic RPG quests are available on Free.",
            "Quests sit beside the training log, not in a separate social feed.",
            "Finish the work, then collect the progress."
          ]
        },
        {
          id: 3,
          name: "Medals & Hall of Fame",
          icon: "🏅",
          desc: "A record of the lifts that mattered.",
          details: [
            "Medals mark milestones from training.",
            "Hall of Fame keeps standout sessions and records visible.",
            "Built for personal progress you can review after each session."
          ]
        },
        {
          id: 4,
          name: "Themes",
          icon: "🎨",
          desc: "Unlock a look that matches the grind.",
          details: [
            "Themes change the app chrome without changing the log.",
            "Pro unlocks every Theme Shop theme.",
            "Dark, high-contrast UI stays the default training look."
          ]
        }
      ],
      tech_title: "What the RPG loop is for",
      tech_subtitle: "Motivation on top of a serious strength log.",
      tech_stack: [
        { title: "Workout first", desc: "Logging speed matters more than decoration. RPG rewards follow completed sessions." },
        { title: "No login wall", desc: "You can start the loop without creating an account first." },
        { title: "Free quests", desc: "Basic RPG quests and history stay on the Free tier." },
        { title: "Pro cosmetics", desc: "All Theme Shop themes are included with NRStrength Pro." }
      ]
    },
    nutritionPage: {
      title: "Nutrition & fasting tools",
      subtitle: "Fuel tools live in Tools, next to the log — not in the way of the workout.",
      zones: [
        {
          id: 1,
          name: "Calorie & macro targets",
          icon: "🎯",
          desc: "Basic macros on Free.",
          details: [
            "Set calorie and macro targets for the day.",
            "Track protein, carbs, and fats against the plan.",
            "Keep nutrition available without opening a second app."
          ]
        },
        {
          id: 2,
          name: "Intermittent fasting",
          icon: "⏳",
          desc: "A simple timer for the eating window.",
          details: [
            "Start and stop a fasting timer.",
            "Basic fasting tools are on Free.",
            "Use it alongside training days, not instead of them."
          ]
        },
        {
          id: 3,
          name: "Barcode scanner",
          icon: "📷",
          desc: "Pro: scan packaged food faster.",
          details: [
            "Barcode Scanner is part of NRStrength Pro.",
            "Nutrition Coach is also a Pro tool.",
            "Free still covers basic macros and fasting."
          ]
        },
        {
          id: 4,
          name: "Stays in Tools",
          icon: "🧰",
          desc: "Out of the way until you need it.",
          details: [
            "The workout log remains the home screen habit.",
            "Nutrition, fasting, and scanning sit in Tools.",
            "Open them after the session or between meals."
          ]
        }
      ],
      tech_title: "Free vs Pro in Tools",
      tech_subtitle: "Basic tracking stays free. Coaching and scanning are Pro.",
      tech_stack: [
        { title: "Free", desc: "Basic macros and fasting timer." },
        { title: "Pro", desc: "Nutrition Coach and Barcode Scanner, plus an ad-free app." },
        { title: "Offline habit", desc: "Log food and training even when the gym Wi-Fi is useless." },
        { title: "No extra account", desc: "Start using the tools without a mandatory login wall." }
      ]
    },
    collectionPage: {
      title: "Gallery",
      subtitle: "A look at NRStrength collectibles and gym flavor. The product itself is a workout log with RPG progression.",
      filters: {
        all: "All",
        common: "Common",
        rare: "Rare",
        epic: "Epic",
        legendary: "Legendary"
      },
      cards: collectionCards
    },
    legal: {
      privacy_title: "Privacy Policy",
      terms_title: "Terms & Medical Disclaimer",
      privacy_updated: "Official privacy policy is hosted separately and linked in the footer.",
      terms_updated: "Please read this before training with NRStrength.",
      privacy_content: [
        { h: "Official policy", p: "The current NRStrength Privacy Policy is published at https://sites.google.com/view/nrstrength-privacy/pagina-de-pornire. That page is the policy used for the Android app on Google Play." },
        { h: "Local training data", p: "Workout, nutrition, and related fitness logs are designed to live on your device for offline use. Contact details for privacy questions are listed on the official policy page." },
        { h: "This website", p: "The marketing site may collect an email and suggestion if you submit the feature-idea form. We do not sell that information." }
      ],
      terms_content: [
        { h: "1. Medical Disclaimer", p: "NRStrength is not a medical app. Exercises, plans, analytics, and Super Coach suggestions are for informational purposes only. Consult a physician before starting any workout program. You train at your own risk." },
        { h: "2. Subscriptions", p: "NRStrength Pro monthly and yearly subscriptions are billed through Google Play. Pricing, renewal, and cancellation follow Google Play terms shown in the app." },
        { h: "3. Intellectual Property", p: "The NRStrength name, design, and app experience are owned by Vanra Systems / NRStrength." }
      ]
    }
  },

  ro: {
    nav: {
      features: "Funcții",
      pricing: "Free vs Pro",
      download: "Descarcă",
      cards: "Galerie"
    },
    hero: {
      eyebrow: "Jurnal de sală offline-first",
      title: "Notează setul. Crește nivelul.",
      subtitle: "Un tracker de antrenament și jurnal de forță, rapid și modern, cu progresie RPG. Deschizi aplicația și începi — fără zid de cont.",
      cta: "Descarcă din Google Play",
      secondary: "Vezi Free vs Pro",
      trailer: "Vezi trailerul",
      developer: "Vanra Systems"
    },
    features: {
      title: "Făcut pentru podeaua sălii",
      subtitle: "Întâi logarea curată. Progresia, analizele și uneltele vin când ai nevoie de ele.",
      items: [
        {
          icon: "🏋️",
          title: "Logare rapidă",
          desc: "Tabel de seturi în stil Hevy: SET | PREVIOUS | KG/LB | REPS | ✓. Timer de pauză automat, badge-uri de PR și sumar după antrenament cu volum, PR-uri și XP."
        },
        {
          icon: "📊",
          title: "Progres și analize",
          desc: "Istoric, tracking 1RM, Muscle Balance, Readiness & Recovery și calculator de discuri."
        },
        {
          icon: "⚔️",
          title: "Progresie RPG",
          desc: "Crești nivelul din antrenamente reale. Daily Quests, medalii, Hall of Fame și teme deblocabile."
        },
        {
          icon: "🧭",
          title: "Plan Wizard în 3 pași",
          desc: "Rutine de start după obiectiv, zile pe săptămână și echipament. Offline, fără login obligatoriu."
        },
        {
          icon: "🥗",
          title: "Nutriție și fasting",
          desc: "Ținte de calorii și macro, timer de intermittent fasting și scanner de coduri de bare — în Tools."
        },
        {
          icon: "🔒",
          title: "Offline și privat",
          desc: "Funcționează și când semnalul din sală e slab. Jurnalul rămâne pe telefon."
        }
      ],
      suggest_cta: "Ai o idee? Propune o funcție"
    },
    pricing: {
      title: "Free vs NRStrength Pro",
      subtitle: "Loghezi fiecare sesiune gratuit. Faci upgrade în aplicație când vrei planuri nelimitate, analize avansate și zero reclame.",
      note: "Abonamentele Pro lunar și anual sunt disponibile în aplicație prin Google Play. Prețul apare la checkout.",
      free: {
        name: "Free",
        price: "Începe antrenamentul",
        cta: "Descarcă gratis",
        items: [
          "Logare nelimitată de antrenamente",
          "Până la 4 rutine salvate",
          "Până la 7 exerciții custom",
          "Timer de pauză și calculator de discuri",
          "Quest-uri RPG de bază și istoric",
          "Macro-uri și fasting de bază"
        ]
      },
      pro: {
        name: "NRStrength Pro",
        price: "Lunar / Anual",
        cta: "Vezi Pro în aplicație",
        items: [
          "Rutine și exerciții custom nelimitate",
          "Super Coach și sugestii de progresie",
          "Analize avansate: Muscle Balance, 1RM, Prediction, Readiness",
          "Toate temele din Theme Shop",
          "Export CSV / PDF",
          "Nutrition Coach și Barcode Scanner",
          "100% fără reclame"
        ]
      }
    },
    faq: {
      title: "Întrebări frecvente",
      list: [
        { q: "Am nevoie de cont ca să încep?", a: "Nu. Poți loga antrenamente imediat. Nu există un zid de login obligatoriu înainte de prima sesiune." },
        { q: "Merge offline?", a: "Da. Logarea de bază este offline-first: tabelul de seturi, timerul și istoricul nu depind de semnalul din sală." },
        { q: "Logarea e gratuită?", a: "Da. Logarea nelimitată e pe Free. Pro este opțional și deblochează rutine nelimitate, analize avansate, Super Coach, teme, export, Nutrition Coach, barcode și experiență fără reclame." },
        { q: "Unde iau Pro?", a: "Planurile Pro lunar și anual se cumpără în aplicația Android prin Google Play. Site-ul nu afișează un preț fix." }
      ]
    },
    roadmap: {
      title: "De la caiet la un jurnal serios",
      subtitle: "NRStrength a pornit ca un mod mai rapid de a nota seturile. Acum este un jurnal de forță cu progresie RPG.",
      items: [
        { title: "Problema caietului", desc: "Antrenamentele stăteau pe hârtie. Primul obiectiv a fost un log mai rapid, care ține minte seturile anterioare." },
        { title: "Un jurnal real", desc: "Rutinele, istoricul, pauzele și cifrele de forță au intrat în aplicație." },
        { title: "Lansarea pe Google Play", desc: "NRStrength a ajuns pe Android ca să poți urmări sesiunile fără spreadsheet." },
        { title: "Logare în stil Hevy", desc: "Tabelul de seturi, performanța anterioară, timerul, badge-urile de PR și sumarul au devenit bucla principală." },
        { title: "Progresie RPG", desc: "Daily Quests, medalii, Hall of Fame și teme au făcut consistența vizibilă." },
        { title: "Free și Pro", desc: "Logarea nelimitată rămâne gratuită. Pro adaugă planuri nelimitate, Super Coach, analize, export, unelte de nutriție și zero reclame." }
      ]
    },
    footer: {
      rights: "Toate drepturile rezervate.",
      slogan: "O aplicație Vanra Systems. Pentru cei care vor un log rapid și un motiv să revină.",
      privacy: "Politica de confidențialitate",
      terms: "Termeni și disclaimer medical"
    },
    coach: {
      title: "Super Coach",
      subtitle: "Sugestii de progresie pentru sesiunea următoare",
      intro: "Super Coach este o unealtă Pro în NRStrength. Se uită la munca deja logată și sugerează cum să progresezi. Este un ajutor de antrenament în aplicație, pentru propriile tale sesiuni.",
      strategist: {
        title: "Ghidaj pentru setul următor",
        role: "Progresie",
        desc: "Folosește seturile recente și istoricul ca să sugereze următoarele cifre de lucru.",
        phases: ["Greutate", "Repetări", "Volum"]
      },
      architect: {
        title: "Potrivire cu planul",
        role: "Rutine",
        desc: "Te ajută să rămâi pe rutina construită sau generată cu wizard-ul în 3 pași."
      },
      guardian: {
        title: "Limite clare",
        role: "Free vs Pro",
        desc: "Free loghează în continuare fiecare antrenament. Super Coach face parte din NRStrength Pro."
      },
      spotter: {
        title: "Pe podeaua sălii",
        role: "În timpul sesiunii",
        desc: "Tabelul de seturi rămâne rapid. Sugestiile sunt secundare față de logarea muncii."
      },
      gamification: {
        title: "Legat de munca reală",
        role: "XP din sesiuni",
        desc: "Progresia pornește tot de la seturile terminate. Recompensele RPG urmează jurnalul."
      }
    },
    pages: {
      training: "Log",
      nutrition: "Tools",
      profile: "RPG",
      coach_btn: "Vezi Super Coach",
      future: "Update-uri"
    },
    futurePage: {
      title: "Update-uri produs",
      subtitle: "Ce a ieșit deja și ce șlefuim mai departe.",
      categories: {
        planned: "Urmează",
        in_progress: "În lucru",
        done: "Lansat"
      },
      items: [
        { id: 1, title: "Logare mai rapidă", category: "done", votes: 0, desc: "Tabel de seturi cu performanță anterioară, timer și badge-uri de PR." },
        { id: 2, title: "Progresie RPG", category: "done", votes: 0, desc: "Niveluri, Daily Quests, medalii, Hall of Fame și teme." },
        { id: 3, title: "Plan Wizard în 3 pași", category: "done", votes: 0, desc: "Rutine de start după obiectiv, zile și echipament — offline." },
        { id: 4, title: "Nutriție și fasting în Tools", category: "done", votes: 0, desc: "Ținte macro, timer de fasting și scanner de coduri." },
        { id: 5, title: "Șlefuire analize Pro", category: "in_progress", votes: 0, desc: "Muscle Balance, 1RM, Prediction și Readiness mai clare." },
        { id: 6, title: "Export și Theme Shop", category: "in_progress", votes: 0, desc: "Export CSV/PDF și Theme Shop complet pentru Pro." },
        { id: 7, title: "Prima sesiune mai rapidă", category: "planned", votes: 0, desc: "Un drum mai scurt de la instalare la primul set logat." }
      ]
    },
    trainingPage: {
      title: "Logare rapidă de antrenament",
      subtitle: "Un tabel de seturi curat pentru sesiuni reale. Cifrele anterioare rămân vizibile ca să bați săptămâna trecută.",
      zones: [
        {
          id: 1,
          name: "Tabel de seturi",
          icon: "1️⃣",
          desc: "SET | PREVIOUS | KG/LB | REPS | ✓",
          details: [
            "Loghezi seturile de lucru într-un tabel compact.",
            "Performanța anterioară stă lângă setul curent.",
            "Schimbi KG/LB fără să reconstruiești antrenamentul."
          ]
        },
        {
          id: 2,
          name: "Timer de pauză",
          icon: "⏱️",
          desc: "Pornește când setul e gata.",
          details: [
            "Timer automat după ce bifezi setul.",
            "Rămâi pe ceas fără să ieși din log.",
            "Revii când se termină pauza."
          ]
        },
        {
          id: 3,
          name: "PR-uri și sumar",
          icon: "🏆",
          desc: "Vezi imediat când ai bătut recordul.",
          details: [
            "Badge-uri de PR instant.",
            "Sumar după antrenament cu volum, PR-uri și XP.",
            "Istoricul păstrează sesiunea pentru data viitoare."
          ]
        },
        {
          id: 4,
          name: "Plan Wizard",
          icon: "🧭",
          desc: "Trei pași până la o rutină de start.",
          details: [
            "Alegi obiectivul, zilele pe săptămână și echipamentul.",
            "Primești o rutină fără să creezi cont.",
            "Până la 4 rutine pe Free; nelimitat pe Pro."
          ]
        },
        {
          id: 5,
          name: "Calculator de discuri",
          icon: "🧮",
          desc: "Încarci bara fără calcule mentale.",
          details: [
            "Vezi ce discuri pui pe fiecare parte.",
            "Disponibil pe Free și Pro.",
            "Rămâne lângă greutatea de lucru."
          ]
        }
      ],
      tech_title: "Progres pe care îl poți verifica",
      tech_subtitle: "Istoric, cifre de forță și unelte de recuperare în jurul logului.",
      tech_stack: [
        { title: "Istoric", desc: "Deschizi sesiunile trecute și refolosești ce s-a întâmplat." },
        { title: "Tracking 1RM", desc: "Urmărești 1RM-ul estimat pe măsură ce cresc seturile de lucru." },
        { title: "Muscle Balance", desc: "Vezi dacă împinsul, trasul și picioarele se dezechilibrează. Vederea avansată e Pro." },
        { title: "Readiness & Recovery", desc: "Un check-in simplu înainte să decizi cât de tare împingi. Readiness avansat e Pro." }
      ]
    },
    profilePage: {
      title: "Progresie RPG",
      subtitle: "Stratul de joc stă peste antrenamente reale. Termini sesiunea, urci nivelul.",
      zones: [
        {
          id: 1,
          name: "Niveluri din antrenament",
          icon: "⬆️",
          desc: "XP-ul vine din munca terminată.",
          details: [
            "Crești nivelul din antrenamente reale.",
            "Sumarul de după sesiune include XP-ul câștigat.",
            "Jurnalul rămâne sursa de adevăr."
          ]
        },
        {
          id: 2,
          name: "Daily Quests",
          icon: "📜",
          desc: "Ținte mici care te aduc înapoi.",
          details: [
            "Quest-urile RPG de bază sunt pe Free.",
            "Stau lângă jurnal, nu într-un feed social.",
            "Termini munca, apoi colectezi progresul."
          ]
        },
        {
          id: 3,
          name: "Medalii și Hall of Fame",
          icon: "🏅",
          desc: "Un record al ridicărilor care au contat.",
          details: [
            "Medaliile marchează praguri din antrenament.",
            "Hall of Fame ține vizibile sesiunile și recordurile importante.",
            "Făcut pentru progresul personal pe care îl revezi după fiecare sesiune."
          ]
        },
        {
          id: 4,
          name: "Teme",
          icon: "🎨",
          desc: "Deblochezi un look potrivit efortului.",
          details: [
            "Temele schimbă aspectul, nu logul.",
            "Pro deblochează toate temele din Theme Shop.",
            "UI-ul dark, cu contrast mare, rămâne look-ul de antrenament."
          ]
        }
      ],
      tech_title: "La ce folosește bucla RPG",
      tech_subtitle: "Motivație peste un jurnal de forță serios.",
      tech_stack: [
        { title: "Antrenamentul primul", desc: "Viteza de logare contează mai mult decât decorul. Recompensele RPG urmează sesiunile terminate." },
        { title: "Fără zid de login", desc: "Poți începe bucla fără să creezi un cont." },
        { title: "Quest-uri Free", desc: "Quest-urile RPG de bază și istoricul rămân pe Free." },
        { title: "Cosmetice Pro", desc: "Toate temele din Theme Shop sunt incluse în NRStrength Pro." }
      ]
    },
    nutritionPage: {
      title: "Unelte de nutriție și fasting",
      subtitle: "Uneltele de fuel stau în Tools, lângă log — nu în calea antrenamentului.",
      zones: [
        {
          id: 1,
          name: "Ținte de calorii și macro",
          icon: "🎯",
          desc: "Macro-uri de bază pe Free.",
          details: [
            "Setezi țintele de calorii și macro pentru zi.",
            "Urmărești proteine, carbohidrați și grăsimi.",
            "Ai nutriția la îndemână fără o a doua aplicație."
          ]
        },
        {
          id: 2,
          name: "Intermittent fasting",
          icon: "⏳",
          desc: "Un timer simplu pentru fereastra de masă.",
          details: [
            "Pornești și oprești timerul de fasting.",
            "Uneltele de fasting de bază sunt pe Free.",
            "Le folosești lângă zilele de antrenament."
          ]
        },
        {
          id: 3,
          name: "Scanner de coduri",
          icon: "📷",
          desc: "Pro: scanezi mai rapid alimentele ambalate.",
          details: [
            "Barcode Scanner face parte din NRStrength Pro.",
            "Nutrition Coach este tot o unealtă Pro.",
            "Free acoperă macro-urile și fasting-ul de bază."
          ]
        },
        {
          id: 4,
          name: "Rămân în Tools",
          icon: "🧰",
          desc: "Stau deoparte până ai nevoie de ele.",
          details: [
            "Jurnalul de antrenament rămâne obiceiul principal.",
            "Nutriția, fasting-ul și scanarea stau în Tools.",
            "Le deschizi după sesiune sau între mese."
          ]
        }
      ],
      tech_title: "Free vs Pro în Tools",
      tech_subtitle: "Tracking-ul de bază rămâne gratuit. Coaching-ul și scanarea sunt Pro.",
      tech_stack: [
        { title: "Free", desc: "Macro-uri de bază și timer de fasting." },
        { title: "Pro", desc: "Nutrition Coach și Barcode Scanner, plus aplicație fără reclame." },
        { title: "Obicei offline", desc: "Loghezi mâncarea și antrenamentul și când Wi-Fi-ul din sală e inutil." },
        { title: "Fără cont extra", desc: "Folosești uneltele fără un zid de login obligatoriu." }
      ]
    },
    collectionPage: {
      title: "Galerie",
      subtitle: "O privire asupra colecționabilelor NRStrength. Produsul în sine este un jurnal de antrenament cu progresie RPG.",
      filters: {
        all: "Toate",
        common: "Comun",
        rare: "Rar",
        epic: "Epic",
        legendary: "Legendar"
      },
      cards: collectionCards
    },
    legal: {
      privacy_title: "Politica de Confidențialitate",
      terms_title: "Termeni & Disclaimer Medical",
      privacy_updated: "Politica oficială este găzduită separat și este linkuită în footer.",
      terms_updated: "Citește asta înainte să te antrenezi cu NRStrength.",
      privacy_content: [
        { h: "Politica oficială", p: "Politica de confidențialitate NRStrength este publicată la https://sites.google.com/view/nrstrength-privacy/pagina-de-pornire. Aceasta este politica folosită pentru aplicația Android din Google Play." },
        { h: "Date locale de antrenament", p: "Jurnalele de antrenament, nutriție și fitness sunt gândite să rămână pe dispozitiv pentru folosire offline. Datele de contact pentru întrebări de confidențialitate sunt pe pagina oficială." },
        { h: "Acest site", p: "Site-ul de marketing poate colecta un email și o sugestie dacă trimiți formularul de idei. Nu vindem aceste informații." }
      ],
      terms_content: [
        { h: "1. Disclaimer Medical", p: "NRStrength nu este o aplicație medicală. Exercițiile, planurile, analizele și sugestiile Super Coach sunt doar informative. Consultă un medic înainte de orice program. Te antrenezi pe propriul risc." },
        { h: "2. Abonamente", p: "Abonamentele NRStrength Pro lunar și anual sunt facturate prin Google Play. Prețul, reînnoirea și anularea urmează termenii Google Play afișați în aplicație." },
        { h: "3. Proprietate intelectuală", p: "Numele, designul și experiența NRStrength aparțin Vanra Systems / NRStrength." }
      ]
    }
  }
};
