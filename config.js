/* ============================================================
   CONFIG — le SEUL fichier à modifier pour personnaliser l'app
   ============================================================ */
window.CONFIG = {
  // ---------- Identité ----------
  name: "Susudji",                          // Prénom affiché
  fullName: "BEHANZIN Susudji Sègnisu",
  nickname: "Ma petite sirène",
  age: 18,
  from: "Ton prénom",                       // <-- À REMPLACER : ta signature
  subtitle: "Il était une fois une petite sirène…",
  theme: { accent: "#7a2a3c", soft: "#f8e1e4", gold: "#c9a24b" },

  // ---------- Verrouillage du cadeau ----------
  secretCode: "1313",
  codeHint: "Indice : ton jour de naissance, deux fois.",

  // ---------- Date d'ouverture ----------
  // L'app reste fermée jusqu'à cette date/heure (heure du téléphone).
  // Ouvre l'app avec ?preview pour tester sans attendre.
  unlockDate: "2026-11-30T00:00:00",
  eventDate: "13 décembre 2026",
  birthday: "2008-12-13",                   // utilisé pour l'agenda (rappel annuel)

  // ---------- Jours ensemble (optionnel) ----------
  since: "",                                // ex: "2025-12-01" ("" = masqué)

  // ---------- Musique du cadeau (optionnel) ----------
  music: "",                                // ex: "music/chanson.mp3"

  // ---------- Playlist offerte (onglet Musique, optionnel) ----------
  // Mets les mp3 dans music/ . Ils sont téléchargés puis gardés sur son téléphone à la 1re écoute.
  songs: [
    // { title: "Titre", artist: "Artiste", file: "music/titre.mp3" }
  ],

  // ---------- Lettre ----------
  letter: [
    "Ce 13 décembre 2026.",
    "Il y a 18 ans, une petite sirène est arrivée sur terre pour apporter de la lumière à tous ceux qui l'entourent. Je crois qu'elle n'a jamais arrêté depuis.",
    "Ça fait environ un an qu'on se connaît, et pourtant j'ai l'impression que ton sourire fait partie de mes journées depuis toujours. Tu as changé ma façon de voir les choses, sans même t'en rendre compte.",
    "Personne n'est parfait, tu le sais mieux que quiconque. Mais chez toi, la douceur, la force et la sincérité prennent largement le dessus sur le reste.",
    "Aujourd'hui tu deviens majeure. Mais pour moi, tu resteras toujours ma petite sirène.",
    "Susudji, tu mérites tout le bonheur du monde. Et je ne le dis pas pour dire."
  ],

  // ---------- Vœux (cartes à retourner) ----------
  wishes: [
    { icon: "❤️", title: "Amour",   text: "sincère, doux et durable" },
    { icon: "☀️", title: "Joie",    text: "pour illuminer tes jours" },
    { icon: "🌿", title: "Santé",   text: "car sans elle, rien ne compte" },
    { icon: "🏆", title: "Succès",  text: "pour concrétiser tes rêves" },
    { icon: "🕊️", title: "Paix",    text: "pour apaiser ton esprit" },
    { icon: "💪", title: "Courage", text: "pour tout ce que tu entreprends" },
    { icon: "🌈", title: "Bonheur", text: "plein et entier" },
    { icon: "💞", title: "Nous",    text: "et que ça dure longtemps" }
  ],

  // ---------- Souvenirs (cadeau) ----------
  // photo: "photos/1.jpg" (mets l'image dans photos/) ou "" pour un emoji
  memories: [
    { date: "Il y a un an", emoji: "👋", title: "Notre rencontre",   text: "Le début de tout.",                      photo: "" },
    { date: "Depuis",       emoji: "💬", title: "Nos conversations", text: "Ces heures qui passent trop vite.",      photo: "" },
    { date: "13 décembre",  emoji: "🎂", title: "Tes 18 ans",        text: "Une nouvelle page s'ouvre.",             photo: "" },
    { date: "Demain",       emoji: "🌅", title: "La suite",          text: "Tout ce qu'on construira ensemble.",     photo: "" }
  ],

  // ---------- Quiz ----------
  quiz: [
    { q: "Depuis combien de temps se connaît-on ?", options: ["Quelques jours", "Environ 1 an", "10 ans", "Depuis toujours"], answer: 1, ok: "Exact !", ko: "Presque… environ 1 an." },
    { q: "Quel surnom je te donne ?",               options: ["Ma petite sirène", "Ma reine des neiges", "Mon étoile filante", "Ma princesse"], answer: 0, ok: "Bien sûr 🧜‍♀️", ko: "Raté… c'est ma petite sirène !" },
    { q: "Qui est la plus belle du monde ?",        options: ["Toi", "Toi", "Toi aussi", "Encore toi"], answer: 0, ok: "Aucune erreur possible 😄", ko: "Impossible de se tromper pourtant 😄" }
  ],

  // ---------- Cartes à gratter ----------
  scratch: [
    { label: "Carte 1", reveal: "🍫 Bon pour un chocolat de ton choix" },
    { label: "Carte 2", reveal: "🎬 Bon pour une soirée film (tu choisis)" },
    { label: "Carte 3", reveal: "🍽️ Bon pour un resto où tu veux" }
  ],

  // ---------- Coffre ----------
  chest: "💝 Ton cadeau continue : cette application est à toi pour toujours. Ouvre ton espace !",

  // ---------- Message final ----------
  finalMessage: "Joyeux anniversaire mon cœur. Que cette 18e année soit la plus belle. Avec tout mon amour.",

  // ---------- Petit mot du jour (Accueil, change chaque jour) ----------
  dailyMessages: [
    "Tu es plus forte que tu ne le crois.",
    "Respire. Tu fais déjà de ton mieux, et c'est largement assez.",
    "Ton sourire est la meilleure chose qui soit arrivée à ma journée.",
    "N'oublie pas de boire de l'eau et de sourire un peu 💧",
    "Tout ce que tu rêves est possible, un pas après l'autre.",
    "Tu comptes énormément pour moi.",
    "Prends le temps de te féliciter pour tout ce que tu as accompli.",
    "Une belle journée commence par une belle pensée : toi.",
    "Tu n'as pas besoin d'être parfaite pour être incroyable.",
    "Même les jours difficiles finissent par passer. Je suis là.",
    "Fais quelque chose rien que pour toi aujourd'hui.",
    "Tu es courageuse, même quand tu n'en as pas l'impression.",
    "Le monde est plus beau avec toi dedans.",
    "Je suis fier de la personne que tu deviens."
  ]
};
