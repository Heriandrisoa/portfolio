/*
  Projects shown in "Selected work", in both languages.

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
  systems: { en: "Systems", fr: "Systèmes" },
  automation: { en: "Automation", fr: "Automatisation" },
  biometrics: { en: "Biometrics", fr: "Biométrie" },
  documents: { en: "Document reading", fr: "Lecture de documents" },
  cpp: { en: "C++", fr: "C++" }
};

window.FILTERS = ["ai", "web", "systems", "automation"];

window.PROJECTS = [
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
    name: "numcpp",
    tags: ["systems", "cpp"],
    desc: {
      en: "The core of NumPy, rewritten from scratch in C++: n-dimensional arrays, broadcasting, indexing and slicing, element-wise operations and linear algebra. The kind of low-level code that numerical and AI software is built on.",
      fr: "Le cœur de NumPy, réécrit de zéro en C++ : tableaux à n dimensions, broadcasting, indexation et découpage, opérations élément par élément et algèbre linéaire. Le genre de code bas niveau sur lequel reposent les logiciels de calcul et d'IA."
    },
    tools: "C++"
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
