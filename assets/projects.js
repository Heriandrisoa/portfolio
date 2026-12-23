/*
  Projects shown in "Some of my projects", in both languages.

  To add a project, copy one entry and fill it in. Newest first.
    name    the project's name (a string, or { en, fr } if it differs)
    tags    keys from TAGS below; the first ones are shown on the row
    status  optional: "wip" shows "In progress"
    desc    { en, fr }
    tools   one line, shown as is
    links   optional: [{ label: { en, fr }, href }], e.g. code or live demo
    image   optional: { src, alt: { en, fr }, width, height }, src relative
            to assets/; width and height are the file's pixel size (default 1600x1000)
            so the wall can lay out before the picture loads.
            (a 1600 px wide WebP keeps the page light)
    details optional: [{ src, alt, title, text, width, height }], shown one under
            the other when the project is opened; without it, the image is shown
    poster  optional, with details: { src, alt, width, height }, shown above them
            (any src can be { en, fr } when the picture contains text)

  A filter appears for each key in FILTERS once a project uses it.
*/
window.TAGS = {
  ai: { en: "AI", fr: "IA" },
  web: { en: "Web app", fr: "Application web" },
  desktop: { en: "Desktop app", fr: "Application de bureau" },
  mobile: { en: "Mobile app", fr: "Application mobile" },
  systems: { en: "Systems", fr: "Systèmes" },
  automation: { en: "Automation", fr: "Automatisation" },
  biometrics: { en: "Biometrics", fr: "Biométrie" },
  documents: { en: "Document reading", fr: "Lecture de documents" },
  cpp: { en: "C++", fr: "C++" }
};

window.FILTERS = ["ai", "web", "desktop", "systems", "automation"];

window.PROJECTS = [
  {
    name: "Ember",
    tags: ["desktop", "mobile"],
    image: {
      src: "projects/ember-cover.webp",
      width: 1200,
      height: 900,
      alt: {
        en: "Ember: the day's tasks, a running focus timer and habit streaks",
        fr: "Ember : les tâches du jour, un minuteur en marche et des séries d'habitudes"
      }
    },
    poster: {
      src: { en: "projects/ember-en.webp", fr: "projects/ember-fr.webp" },
      width: 2400,
      height: 1500,
      alt: {
        en: "Ember poster, \"Keep the fire going.\": the Today screen with tasks, timer and habits side by side",
        fr: "Affiche d'Ember, « Gardez la flamme. » : l'écran du jour avec les tâches, le minuteur et les habitudes côte à côte"
      }
    },
    details: [
      {
        src: "projects/ember-focus.webp",
        alt: { en: "Focus screen: 18:06 left above a circle of embers", fr: "Écran de concentration : 18:06 restantes au-dessus d'un cercle de braises" },
        title: { en: "A timer with nothing in the way", fr: "Un minuteur, et rien autour" },
        text: {
          en: "Pick a category and press start. Glowing embers mark the round, and nothing else asks for your attention.",
          fr: "Choisissez une catégorie et lancez. Un cercle de braises marque la séance, et rien d'autre ne réclame votre attention."
        }
      },
      {
        src: "projects/ember-habits.webp",
        alt: { en: "Habits screen: a 91-day streak and five habits, three of them done today", fr: "Écran des habitudes : une série de 91 jours et cinq habitudes, dont trois faites aujourd'hui" },
        title: { en: "Streaks you want to keep", fr: "Des séries qu'on a envie de garder" },
        text: {
          en: "Each habit has its own flame. It grows and changes colour as the days add up.",
          fr: "Chaque habitude a sa flamme. Elle grandit et change de couleur au fil des jours."
        }
      },
      {
        src: "projects/ember-widgets.webp",
        alt: { en: "Desktop widgets: today's tasks, the timer, focus time and the next task", fr: "Widgets de bureau : tâches du jour, minuteur, temps de concentration et prochaine tâche" },
        title: { en: "Always in sight", fr: "Toujours sous les yeux" },
        text: {
          en: "Native Windows widgets keep the day on the desktop, and stay in sync with the app.",
          fr: "Des widgets Windows natifs gardent la journée sur le bureau, synchronisés avec l'application."
        }
      }
    ],
    desc: {
      en: "Tasks, a focus timer and habits in one app. Time spent on a task is counted on it, and a focus session can tick a habit by itself. A Windows app with native desktop widgets; the Android version, which works offline and syncs with the PC, is being finalised.",
      fr: "Les tâches, un minuteur de concentration et les habitudes dans une seule app. Le temps passé sur une tâche lui est compté, et une séance peut cocher une habitude toute seule. Une application Windows avec des widgets de bureau natifs ; la version Android, qui fonctionne hors ligne et se synchronise avec le PC, est en cours de finalisation."
    },
    tools: "C# · WPF · React · TypeScript · Node.js · SQLite · Kotlin · Jetpack Compose"
  },
  {
    name: { en: "Voice Signature Authentication", fr: "Authentification par signature vocale" },
    tags: ["ai", "biometrics"],
    desc: {
      en: "Log in with your voice. The system detects when someone is speaking, removes background noise, then checks the voice against the enrolled user. SpeechBrain models run with ONNX Runtime inside a C++ server built on Crow.",
      fr: "Se connecter avec sa voix. Le système détecte quand quelqu'un parle, supprime le bruit de fond, puis compare la voix à celle de l'utilisateur enregistré. Les modèles SpeechBrain tournent avec ONNX Runtime dans un serveur C++ basé sur Crow."
    },
    tools: "C++ · Crow · Python · ONNX Runtime · SpeechBrain"
  },
  {
    name: "Solfa Scanner",
    tags: ["web", "ai", "documents"],
    image: {
      src: "projects/solfa-cover.webp",
      width: 1200,
      height: 900,
      alt: {
        en: "Solfa Scanner on a computer and a phone: a four-part score with the alto line in burgundy",
        fr: "Solfa Scanner sur ordinateur et sur téléphone : une partition à quatre voix, l'alto en bordeaux"
      }
    },
    poster: {
      src: { en: "projects/solfa-en.webp", fr: "projects/solfa-fr.webp" },
      width: 2400,
      height: 1500,
      alt: {
        en: "Solfa Scanner poster, \"Hear every voice.\": the score screen, with the alto line in burgundy and a volume for each voice",
        fr: "Affiche de Solfa Scanner, « Entendez chaque voix. » : l'écran de la partition, avec l'alto en bordeaux et un volume par voix"
      }
    },
    details: [
      {
        src: "projects/solfa-photo.webp",
        alt: { en: "The same page twice: printed sol-fa on the left, the notes the app read on the right", fr: "La même page deux fois : le sol-fa imprimé à gauche, les notes lues par l'application à droite" },
        title: { en: "From the printed page to the notes", fr: "De la page imprimée aux notes" },
        text: {
          en: "Take a photo or import a PDF. The page is straightened, cleaned up, then read voice by voice, up to four voices.",
          fr: "Prenez une photo ou importez un PDF. La page est redressée, nettoyée, puis lue voix par voix, jusqu'à quatre voix."
        }
      },
      {
        src: "projects/solfa-voice.webp",
        alt: { en: "Phone screen: the alto line in burgundy, the three other voices as thin bars below", fr: "Écran de téléphone : la ligne d'alto en bordeaux, les trois autres voix en traits fins dessous" },
        title: { en: "Sing your part, the others play along", fr: "Chantez votre voix, les autres vous accompagnent" },
        text: {
          en: "Choose soprano, alto, tenor or bass. Your line stands out, the app plays the other three, and you can slow down or loop a hard passage.",
          fr: "Choisissez soprano, alto, ténor ou basse. Votre ligne ressort, l'application joue les trois autres, et vous pouvez ralentir ou répéter un passage difficile."
        }
      },
      {
        src: "projects/solfa-doubt.webp",
        alt: { en: "A doubtful note circled in the score, with the choice to keep \"t\" or go back to \"f\"", fr: "Une note douteuse entourée dans la partition, avec le choix de garder « t » ou de remettre « f »" },
        title: { en: "It tells you when it isn't sure", fr: "Quand elle doute, elle le dit" },
        text: {
          en: "Uncertain notes are circled, with the correction the rest of the score suggests. One tap settles it.",
          fr: "Les notes incertaines sont entourées, avec la correction que suggère le reste de la partition. Un clic suffit pour trancher."
        }
      }
    ],
    desc: {
      en: "Turns a photo of printed sheet music (tonic sol-fa) into music you can play. Take a picture, check the few notes the app has doubts about, then listen to each voice or sing yours with the others. The result can be exported as a MIDI file.",
      fr: "Transforme la photo d'une partition imprimée (en notation tonic sol-fa) en musique que l'on peut écouter. On prend une photo, on vérifie les quelques notes douteuses, puis on écoute chaque voix ou on chante la sienne avec les autres. Le résultat s'exporte en fichier MIDI."
    },
    tools: "React · TypeScript · Node.js · Express · Tesseract · Tone.js"
  }
];
