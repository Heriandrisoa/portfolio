/*
  Projects shown in "Some of my projects", in both languages.

  To add a project, copy one entry and fill it in. Newest first.
    name    the project's name (a string, or { en, fr } if it differs)
    tags    keys from TAGS below; the first ones are shown on the row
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

window.FILTERS = ["web", "desktop", "mobile", "ai"];

window.PROJECTS = [
  {
    name: "Bokiko",
    tags: ["desktop", "mobile"],
    image: {
      src: "projects/bokiko-cover.webp",
      width: 1200,
      height: 900,
      alt: {
        en: "Bokiko on a PC and on a phone: both show the book in progress, with a button to go back to its page",
        fr: "Bokiko sur PC et sur téléphone : les deux montrent le livre en cours, avec un bouton pour reprendre sa page"
      }
    },
    poster: {
      src: { en: "projects/bokiko-en.webp", fr: "projects/bokiko-fr.webp" },
      width: 2400,
      height: 1500,
      alt: {
        en: "Bokiko poster, \"Pick up your page.\": the home screen on a PC and on a phone, both open on The Count of Monte Cristo",
        fr: "Affiche de Bokiko, « Reprenez votre page. » : l'écran d'accueil sur PC et sur téléphone, ouvert sur Le Comte de Monte-Cristo"
      }
    },
    details: [
      {
        src: "projects/bokiko-phone.webp",
        alt: { en: "Three phone screens: a page of The Count of Monte Cristo with a highlighted passage, the list of highlighted passages, and the library", fr: "Trois écrans de téléphone : une page du Comte de Monte-Cristo avec un passage surligné, la liste des passages surlignés et la bibliothèque" },
        title: { en: "The same book, in your pocket", fr: "Le même livre, dans la poche" },
        text: {
          en: "The Android app is native, made for a thumb: pages scroll without a break, a long press highlights, and every passage you kept waits in one list. On the same network, phone and PC pass each other your page, books and highlights directly, with no account.",
          fr: "L'application Android est native et pensée pour le pouce : le texte défile sans coupure, un appui long surligne, et tous vos passages se retrouvent dans une liste. Sur le même réseau, téléphone et PC se passent directement la page, les livres et les surlignages, sans compte."
        }
      },
      {
        src: "projects/bokiko-page.webp",
        alt: { en: "A page of The Count of Monte Cristo with a highlighted passage, the reading controls above it and the settings panel beside it", fr: "Une page du Comte de Monte-Cristo avec un passage surligné, les commandes de lecture au-dessus et le panneau Réglages à côté" },
        title: { en: "A page set for your eyes", fr: "Une page réglée pour vos yeux" },
        text: {
          en: "Text size, spacing, margins, font and paper are set right beside the page, and you keep your place. The controls fade while you read and come back when you move the mouse.",
          fr: "Taille, interligne, marges, police et papier se règlent à côté de la page, sans perdre le passage. Les commandes s'effacent pendant la lecture et reviennent quand la souris bouge."
        }
      },
      {
        src: "projects/bokiko-pdf.webp",
        alt: { en: "The same PDF twice, under the reading controls: the original page with its wide margins, then its text in larger type", fr: "Le même PDF deux fois, sous les commandes de lecture : la page d'origine avec ses grandes marges, puis son texte en plus gros" },
        title: { en: "PDFs you can actually read", fr: "Des PDF enfin lisibles" },
        text: {
          en: "Bokiko trims the empty margins of a PDF, or takes its text and lays it out again like a book, in the size you like.",
          fr: "Bokiko retire les marges vides d'un PDF, ou reprend son texte et le remet en page comme un livre, à la taille voulue."
        }
      },
      {
        src: "projects/bokiko-calendar.webp",
        alt: { en: "Bokiko's menu beside the December calendar, darker on the days with more reading, with the time spent on each book", fr: "Le menu de Bokiko à côté du calendrier de décembre, plus foncé les jours où l'on a plus lu, avec le temps passé sur chaque livre" },
        title: { en: "See how far you've sailed", fr: "Le sillage de vos lectures" },
        text: {
          en: "Your days, the time spent on each book and the ones you finished have a page of their own. Have a look when you feel like it: none of it shows while you read.",
          fr: "Les jours, le temps par livre et les livres terminés ont leur propre page. On y passe quand l'envie vient : rien de tout cela ne s'affiche pendant la lecture."
        }
      }
    ],
    desc: {
      en: "Your book is waiting, right where you left it, on your PC and on your phone. Bokiko opens your EPUBs and PDFs on Windows and Android, and one tap drops you back into the story. Start a chapter at your desk, finish it on the sofa. Nothing comes between you and the page, except a highlighter when a line deserves it. No scores, no guilt over a day you missed. And your books stay on your own devices.",
      fr: "Votre livre vous attend à la bonne page, sur votre PC comme sur votre téléphone. Bokiko ouvre vos EPUB et vos PDF sous Windows et Android : un geste, et l'histoire reprend où vous l'aviez laissée. Un chapitre commencé au bureau se termine sur le canapé. Rien entre vous et le texte, sauf un surligneur quand une phrase vous plaît. Pas de score, pas de reproche pour un jour manqué. Et vos livres restent sur vos appareils."
    },
    tools: "C# · .NET · WinUI 3 · Kotlin · Jetpack Compose · WebView · PDFium · SQLite"
  },
  {
    name: "Ember",
    tags: ["desktop", "mobile"],
    image: {
      src: "projects/ember-cover.webp",
      width: 1200,
      height: 900,
      alt: {
        en: "Ember: the day's tasks, a campfire burning in the focus timer, and habit streaks",
        fr: "Ember : les tâches du jour, un feu de camp dans le minuteur et des séries d'habitudes"
      }
    },
    poster: {
      src: { en: "projects/ember-en.webp", fr: "projects/ember-fr.webp" },
      width: 2400,
      height: 1500,
      alt: {
        en: "Ember poster, \"Keep the fire going.\": the focus screen and its campfire, between the day's tasks and the habits",
        fr: "Affiche d'Ember, « Gardez la flamme. » : l'écran de concentration et son feu de camp, entre les tâches du jour et les habitudes"
      }
    },
    details: [
      {
        src: "projects/ember-focus.webp",
        alt: { en: "Focus screen: a campfire inside the timer's ring, with 05:39 left", fr: "Écran de concentration : un feu de camp dans le cercle du minuteur, 05:39 restantes" },
        title: { en: "A timer with nothing in the way", fr: "Un minuteur, et rien autour" },
        text: {
          en: "Pick a category and press start. A campfire grows as the round goes on, and nothing else asks for your attention.",
          fr: "Choisissez une catégorie et lancez. Un feu de camp grandit au fil de la séance, et rien d'autre ne réclame votre attention."
        }
      },
      {
        src: "projects/ember-break.webp",
        alt: { en: "Break screen: a waterfall, a cherry tree in bloom and a koi swimming up the falls, with 02:56 left", fr: "Écran de pause : une cascade, un cerisier en fleur et une carpe koï qui remonte la chute, 02:56 restantes" },
        title: { en: "Breaks worth taking", fr: "Des pauses qui reposent vraiment" },
        text: {
          en: "When the round ends, a waterfall comes to life and goes from night to daylight. All you have to do is watch.",
          fr: "À la fin de la séance, une cascade s'anime et passe de la nuit au plein jour. Il n'y a plus qu'à regarder."
        }
      },
      {
        src: "projects/ember-habits.webp",
        alt: { en: "Habits screen in the light theme: a 91-day streak, and habits grouped by category with their own streak and duration", fr: "Écran des habitudes en thème clair : une série de 91 jours, et des habitudes par catégorie, avec leur série et leur durée" },
        title: { en: "Streaks you want to keep", fr: "Des séries qu'on a envie de garder" },
        text: {
          en: "Each habit has its own flame. It grows and changes colour as the days add up.",
          fr: "Chaque habitude a sa flamme. Elle grandit et change de couleur au fil des jours."
        }
      },
      {
        src: "projects/ember-widgets.webp",
        alt: { en: "Desktop widgets: today's tasks, the campfire timer in two sizes and today's focus time", fr: "Widgets de bureau : tâches du jour, minuteur au feu de camp en deux tailles et temps de concentration" },
        title: { en: "Always in sight", fr: "Toujours sous les yeux" },
        text: {
          en: "Native Windows widgets keep the day on the desktop, and stay in sync with the app.",
          fr: "Des widgets Windows natifs gardent la journée sur le bureau, synchronisés avec l'application."
        }
      }
    ],
    desc: {
      en: "Tasks, a focus timer and habits in one app. Time spent on a task is counted on it, and a habit can have a focus session of its own. A Windows app with native desktop widgets, and an Android version that works offline and syncs with the PC.",
      fr: "Les tâches, un minuteur de concentration et les habitudes dans une seule app. Le temps passé sur une tâche lui est compté, et une habitude peut avoir sa propre séance. Une application Windows avec des widgets de bureau natifs, et une version Android qui fonctionne hors ligne et se synchronise avec le PC."
    },
    tools: "C# · WPF · React · TypeScript · Node.js · SQLite · Kotlin · Jetpack Compose"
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
