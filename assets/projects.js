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
    status: "wip",
    image: {
      src: "projects/ember-habits.webp",
      width: 1200,
      height: 900,
      alt: {
        en: "Ember habits screen: a 91-day streak and five habits, three of them done today",
        fr: "Écran des habitudes d'Ember : une série de 91 jours et cinq habitudes, dont trois faites aujourd'hui"
      }
    },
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
      src: "projects/solfa-scanner.webp",
      width: 1600,
      height: 1000,
      alt: {
        en: "Solfa Scanner home page: \"Scan. Listen. Play.\" next to a sol-fa score and the player",
        fr: "Page d'accueil de Solfa Scanner : « Scannez. Écoutez. Jouez. » à côté d'une partition sol-fa et du lecteur"
      }
    },
    desc: {
      en: "Turns a photo of printed sheet music (tonic sol-fa) into music you can play. Users take a picture, correct any misread notes, and listen. A Python parser builds a structured song model that the React app uses.",
      fr: "Transforme la photo d'une partition imprimée (en solfège tonic sol-fa) en musique que l'on peut écouter. On prend une photo, on corrige les notes mal lues, puis on écoute. Un analyseur Python construit un modèle structuré du chant, utilisé par l'application React."
    },
    tools: "React · TypeScript · Python · FastAPI · Pydantic"
  }
];
