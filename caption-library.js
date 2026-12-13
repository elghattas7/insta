/*
 * NoorStudio — bibliothèque de légendes : accroches, CTA par objectif, groupes de hashtags.
 *
 * Base française et anglaise ici ; les autres langues sont dans caption-library-i18n.js.
 * Une langue sans pack complet retombe sur le français (boutons désactivés dans l'application).
 *
 *  - hooks[lang]      → 41 accroches. {topic} = le sujet en minuscule (« la prière »), {Topic} = avec majuscule initiale.
 *                        style : curiosity | list | myth | question | personal
 *                        soft:true = ton doux, utilisable aussi pour les sujets délicats (deuil, épreuve, orphelins…)
 *  - subjects[id]     → le sujet tel qu'il se glisse dans une phrase (« sur la prière »), par langue
 *  - ctas[lang][goal] → appels à l'action : question | save | share
 *  - tagGroups[lang]  → groupes de hashtags thématiques, à alterner avec les hashtags propres au sujet
 *
 * Pour ajouter une accroche : ajouter une ligne dans hooks.fr / hooks.en, ou dans le pack de la langue
 * concernée dans caption-library-i18n.js (id unique par langue).
 * Règle d'écriture : le sujet n'est jamais le sujet grammatical de la phrase (pas « Ce que {topic} change… »),
 * car les accords et les contractions (de + le = du) ne suivraient pas. Préférer « sur {topic} » ou « {Topic} : … ».
 * ⚠ Les accroches à la première personne (« j'ai appris… ») doivent être vraies pour la personne qui publie : à relire.
 */
(function () {
  const lib = {
    recommendedMax: 5,

    hookStyles: {
      fr: { curiosity: "Curiosité", list: "Liste", myth: "Idée reçue", question: "Question", personal: "Témoignage" },
      en: { curiosity: "Curiosity", list: "List", myth: "Myth", question: "Question", personal: "Personal" },
    },

    ctaGoals: {
      fr: { question: "💬 Poser une question", save: "🔖 Enregistrer", share: "📤 Partager" },
      en: { question: "💬 Ask a question", save: "🔖 Save", share: "📤 Share" },
    },

    hooks: {
      fr: [
        // Curiosité
        { id: "c1", style: "curiosity", soft: true, text: "Ce qu'on ne vous a jamais expliqué sur {topic}…" },
        { id: "c2", style: "curiosity", soft: true, text: "Ce qu'on oublie souvent de dire sur {topic}." },
        { id: "c3", style: "curiosity", text: "{Topic} : la partie dont on parle rarement." },
        { id: "c4", style: "curiosity", soft: true, text: "Un détail sur {topic} qui change le regard." },
        { id: "c5", style: "curiosity", soft: true, text: "Ce que j'aurais aimé savoir plus tôt sur {topic}." },
        { id: "c6", style: "curiosity", text: "{Topic} : et si on le regardait autrement ?" },
        { id: "c7", style: "curiosity", text: "Le point sur {topic} qu'on survole trop vite." },
        { id: "c8", style: "curiosity", text: "Un fait simple sur {topic}, rarement raconté." },
        { id: "c9", style: "curiosity", soft: true, text: "{Topic} : l'essentiel, sans jargon." },
        { id: "c10", style: "curiosity", soft: true, text: "Ce que beaucoup découvrent en s'intéressant à {topic}." },
        // Liste
        { id: "l1", style: "list", soft: true, text: "3 choses que j'ai apprises sur {topic}" },
        { id: "l2", style: "list", soft: true, text: "3 choses à savoir sur {topic}" },
        { id: "l3", style: "list", text: "{Topic} en 30 secondes : l'essentiel." },
        { id: "l4", style: "list", text: "5 questions qu'on se pose sur {topic}" },
        { id: "l5", style: "list", text: "{Topic} en un coup d'œil : 2 idées, 1 verset." },
        { id: "l6", style: "list", text: "4 repères pour mieux comprendre {topic}" },
        { id: "l7", style: "list", soft: true, text: "Si tu ne devais retenir qu'une chose sur {topic}…" },
        { id: "l8", style: "list", text: "3 questions sincères sur {topic}, et leurs réponses." },
        { id: "l9", style: "list", text: "Mini-guide : {topic} en quelques slides." },
        // Idée reçue
        { id: "m1", style: "myth", text: "« On m'a toujours dit ça sur {topic}… » La réalité est plus nuancée." },
        { id: "m2", style: "myth", text: "Idée reçue sur {topic} : vrai ou faux ?" },
        { id: "m3", style: "myth", text: "Ce qu'on entend souvent sur {topic}, et ce que disent les textes." },
        { id: "m4", style: "myth", text: "{Topic} : ce n'est peut-être pas ce que vous pensez." },
        { id: "m5", style: "myth", text: "Les clichés sur {topic}, un par un." },
        { id: "m6", style: "myth", text: "Et si l'idée la plus répandue sur {topic} était incomplète ?" },
        { id: "m7", style: "myth", text: "Mythe ou réalité : {topic}." },
        { id: "m8", style: "myth", text: "Avant de juger : ce que disent vraiment les textes sur {topic}." },
        // Question
        { id: "q1", style: "question", soft: true, text: "Une question honnête sur {topic}." },
        { id: "q2", style: "question", soft: true, text: "Vous vous êtes déjà posé des questions sur {topic} ?" },
        { id: "q3", style: "question", soft: true, text: "Une question qu'on me pose souvent sur {topic}." },
        { id: "q4", style: "question", text: "Que savez-vous vraiment sur {topic} ?" },
        { id: "q5", style: "question", soft: true, text: "Curieux sur {topic} ? Voici par où commencer." },
        { id: "q6", style: "question", soft: true, text: "Et vous, qu'est-ce qui vous intrigue sur {topic} ?" },
        { id: "q7", style: "question", soft: true, text: "Vous aimeriez qu'on vous explique {topic} simplement ?" },
        { id: "q8", style: "question", text: "Une seule question sur {topic}, une réponse claire." },
        // Témoignage
        { id: "p1", style: "personal", soft: true, text: "Le jour où j'ai compris quelque chose de nouveau sur {topic}." },
        { id: "p2", style: "personal", soft: true, text: "Ce que j'ai découvert en cherchant à comprendre {topic}." },
        { id: "p3", style: "personal", soft: true, text: "Ma réponse, simplement, sur {topic}." },
        { id: "p4", style: "personal", soft: true, text: "Je me suis longtemps posé des questions sur {topic}." },
        { id: "p5", style: "personal", soft: true, text: "Une question d'un ami sur {topic}, qui m'a fait réfléchir." },
        { id: "p6", style: "personal", soft: true, text: "Ce que j'ai envie de partager avec vous sur {topic}." },
      ],
      en: [
        // Curiosity
        { id: "c1", style: "curiosity", soft: true, text: "What nobody ever explained to you about {topic}…" },
        { id: "c2", style: "curiosity", soft: true, text: "What often gets left out when we talk about {topic}." },
        { id: "c3", style: "curiosity", text: "{Topic}: the part people rarely talk about." },
        { id: "c4", style: "curiosity", soft: true, text: "One detail about {topic} that changes the picture." },
        { id: "c5", style: "curiosity", soft: true, text: "What I wish I had known earlier about {topic}." },
        { id: "c6", style: "curiosity", text: "{Topic}: what if we looked at it differently?" },
        { id: "c7", style: "curiosity", text: "The point about {topic} we tend to rush past." },
        { id: "c8", style: "curiosity", text: "A simple fact about {topic}, rarely told." },
        { id: "c9", style: "curiosity", soft: true, text: "{Topic}: the essentials, without the jargon." },
        { id: "c10", style: "curiosity", soft: true, text: "What many people discover when they look into {topic}." },
        // List
        { id: "l1", style: "list", soft: true, text: "3 things I learned about {topic}" },
        { id: "l2", style: "list", soft: true, text: "3 things worth knowing about {topic}" },
        { id: "l3", style: "list", text: "{Topic} in 30 seconds: the essentials." },
        { id: "l4", style: "list", text: "5 questions people ask about {topic}" },
        { id: "l5", style: "list", text: "{Topic} at a glance: 2 ideas, 1 verse." },
        { id: "l6", style: "list", text: "4 landmarks to understand {topic} better" },
        { id: "l7", style: "list", soft: true, text: "If you only remember one thing about {topic}…" },
        { id: "l8", style: "list", text: "3 sincere questions about {topic}, and their answers." },
        { id: "l9", style: "list", text: "Mini-guide: {topic} in a few slides." },
        // Myth
        { id: "m1", style: "myth", text: "“I was always told this about {topic}…” The reality is more nuanced." },
        { id: "m2", style: "myth", text: "A common idea about {topic}: true or false?" },
        { id: "m3", style: "myth", text: "What we often hear about {topic}, and what the texts actually say." },
        { id: "m4", style: "myth", text: "{Topic}: it may not be what you think." },
        { id: "m5", style: "myth", text: "The clichés about {topic}, one by one." },
        { id: "m6", style: "myth", text: "What if the most common idea about {topic} is incomplete?" },
        { id: "m7", style: "myth", text: "Myth or fact: {topic}." },
        { id: "m8", style: "myth", text: "Before judging: what the texts really say about {topic}." },
        // Question
        { id: "q1", style: "question", soft: true, text: "An honest question about {topic}." },
        { id: "q2", style: "question", soft: true, text: "Have you ever wondered about {topic}?" },
        { id: "q3", style: "question", soft: true, text: "A question I'm often asked about {topic}." },
        { id: "q4", style: "question", text: "What do you really know about {topic}?" },
        { id: "q5", style: "question", soft: true, text: "Curious about {topic}? Here is where to start." },
        { id: "q6", style: "question", soft: true, text: "What intrigues you most about {topic}?" },
        { id: "q7", style: "question", soft: true, text: "Would you like {topic} explained simply?" },
        { id: "q8", style: "question", text: "One question about {topic}, one clear answer." },
        // Personal
        { id: "p1", style: "personal", soft: true, text: "The day I understood something new about {topic}." },
        { id: "p2", style: "personal", soft: true, text: "What I found when I tried to understand {topic}." },
        { id: "p3", style: "personal", soft: true, text: "My answer, simply, about {topic}." },
        { id: "p4", style: "personal", soft: true, text: "I wondered about {topic} for a long time." },
        { id: "p5", style: "personal", soft: true, text: "A friend's question about {topic} that made me think." },
        { id: "p6", style: "personal", soft: true, text: "What I'd like to share with you about {topic}." },
      ],
    },

    // Sujets qui n'acceptent que les accroches « soft » (en plus des sujets marqués sensitive dans topics.js)
    softTopics: ["grief", "hardship", "orphans", "accountability", "life-sacred"],

    subjects: {
      "what-is-islam": { fr: "l'Islam", en: "Islam" },
      "one-god": { fr: "l'unicité de Dieu", en: "the oneness of God" },
      prayer: { fr: "la prière", en: "prayer" },
      fasting: { fr: "le jeûne de Ramadan", en: "fasting in Ramadan" },
      charity: { fr: "la générosité", en: "generosity" },
      jesus: { fr: "Jésus en Islam", en: "Jesus in Islam" },
      "no-compulsion": { fr: "la liberté de croire", en: "freedom of belief" },
      justice: { fr: "la justice", en: "justice" },
      "life-sacred": { fr: "le caractère sacré de la vie", en: "the sanctity of life" },
      humanity: { fr: "la diversité humaine", en: "human diversity" },
      hardship: { fr: "l'épreuve", en: "hardship" },
      parents: { fr: "les parents", en: "parents" },
      muhammad: { fr: "le prophète Muhammad", en: "the Prophet Muhammad" },
      mary: { fr: "Marie (Maryam)", en: "Mary (Maryam)" },
      abraham: { fr: "Abraham (Ibrahim)", en: "Abraham (Ibrahim)" },
      moses: { fr: "Moïse (Moussa)", en: "Moses (Musa)" },
      joseph: { fr: "Joseph (Youssouf)", en: "Joseph (Yusuf)" },
      quran: { fr: "le Coran", en: "the Quran" },
      fatiha: { fr: "Al-Fatiha, l'Ouverture", en: "Al-Fatiha, the Opening" },
      hajj: { fr: "le pèlerinage (Hajj)", en: "the pilgrimage (Hajj)" },
      "laylat-al-qadr": { fr: "la nuit du Destin", en: "the Night of Power" },
      halal: { fr: "le mot « halal »", en: "the word “halal”" },
      shahada: { fr: "la shahada", en: "the shahada" },
      women: { fr: "la femme en Islam", en: "women in Islam" },
      "not-all-arabs": { fr: "la diversité du monde musulman", en: "the diversity of the Muslim world" },
      "other-faiths": { fr: "les relations avec les non-musulmans", en: "relations with non-Muslims" },
      knowledge: { fr: "l'Islam et le savoir", en: "Islam and knowledge" },
      jihad: { fr: "le mot « jihad »", en: "the word “jihad”" },
      "wise-dialogue": { fr: "le dialogue sage", en: "speaking with wisdom" },
      salam: { fr: "le salut de paix (salam)", en: "the greeting of peace (salam)" },
      reconcile: { fr: "la réconciliation", en: "making peace" },
      friday: { fr: "le vendredi (Jumu'a)", en: "Friday (Jumu'a)" },
      patience: { fr: "la patience (sabr)", en: "patience (sabr)" },
      gratitude: { fr: "la gratitude (shukr)", en: "gratitude (shukr)" },
      forgiveness: { fr: "le pardon de Dieu", en: "God's forgiveness" },
      "peace-of-heart": { fr: "l'apaisement du cœur", en: "calming the heart" },
      humility: { fr: "l'humilité", en: "humility" },
      anger: { fr: "la maîtrise de la colère", en: "controlling anger" },
      "good-for-bad": { fr: "répondre au mal par le bien", en: "answering bad with good" },
      environment: { fr: "le soin de la Terre", en: "caring for the Earth" },
      marriage: { fr: "l'amour et le mariage", en: "love and marriage" },
      orphans: { fr: "le soin des plus fragiles", en: "caring for the most vulnerable" },
      time: { fr: "le temps", en: "time" },
      grief: { fr: "le deuil", en: "grief" },
      creation: { fr: "la contemplation de la création", en: "looking at creation" },
      accountability: { fr: "la vie après la mort", en: "life after death" },
      dua: { fr: "la prière personnelle (dou'a)", en: "personal prayer (du'a)" },
      "all-prophets": { fr: "les prophètes", en: "the prophets" },
    },

    ctas: {
      fr: {
        question: [
          "💬 Une question sincère ? Écris-la en commentaire, je réponds avec plaisir et sans jugement.",
          "🤔 Qu'est-ce qui t'a le plus surpris ici ? Dis-le-moi en commentaire.",
          "❓ Quelle question aimerais-tu qu'on traite dans un prochain post ? Je lis tout.",
          "📩 Tu préfères en parler en privé ? Mes messages sont ouverts, avec respect.",
          "🗣 Et toi, comment vois-tu les choses ? Échangeons calmement en commentaire.",
        ],
        save: [
          "🔖 Enregistre ce post pour le relire au calme.",
          "📌 Garde-le dans tes enregistrements : tu en auras peut-être besoin plus tard.",
          "🔖 Un post à relire un jour de doute ou de fatigue ? Enregistre-le.",
          "💾 Enregistre ce rappel et reviens-y quand tu veux.",
          "✨ Si ce post t'a apporté un peu de paix, enregistre-le pour le retrouver.",
        ],
        share: [
          "🤝 Envoie ce post à quelqu'un qui se pose cette question.",
          "📤 Partage-le en story si cela peut aider quelqu'un de ton entourage.",
          "💌 Pense à une personne à qui cela ferait du bien : envoie-lui ce post.",
          "🌍 Partage pour faire circuler une image plus juste, sans polémique.",
          "👥 Tu connais quelqu'un de curieux sur le sujet ? Transmets-lui ce post, doucement.",
        ],
      },
      en: {
        question: [
          "💬 Have a sincere question? Drop it in the comments. I'll answer kindly and without judgment.",
          "🤔 What surprised you most here? Tell me in the comments.",
          "❓ Which question would you like me to cover in a future post? I read everything.",
          "📩 Prefer to talk privately? My DMs are open, with respect.",
          "🗣 And you, how do you see it? Let's talk calmly in the comments.",
        ],
        save: [
          "🔖 Save this post to read again in a quiet moment.",
          "📌 Keep it in your saved posts: you may need it later.",
          "🔖 A post to come back to on a day of doubt or tiredness? Save it.",
          "💾 Save this reminder and come back whenever you like.",
          "✨ If this post brought you a little peace, save it so you can find it again.",
        ],
        share: [
          "🤝 Send this post to someone who is asking themselves this question.",
          "📤 Share it to your story if it could help someone around you.",
          "💌 Think of one person it would do good to: send them this post.",
          "🌍 Share it to spread a fairer picture, without controversy.",
          "👥 Know someone curious about this? Pass it on, gently.",
        ],
      },
    },

    tagGroups: {
      fr: [
        { label: "Découverte & apprentissage", tags: "#apprendre #mieuxcomprendre #curiosite #connaissance #decouverte #questionsreponses #savoir" },
        { label: "Paix intérieure", tags: "#paixinterieure #apaisement #serenite #bienetre #gratitude #espoir #ressourcement" },
        { label: "Idées reçues & nuance", tags: "#ideesrecues #cliches #nuance #verite #pointdevue #sansjugement #desinformation" },
        { label: "Dialogue & vivre-ensemble", tags: "#dialogue #vivreensemble #respect #ecoute #fraternite #echange #ouverture" },
        { label: "Valeurs & caractère", tags: "#valeurs #bonte #patience #humilite #sagesse #caractere #bienveillance" },
        { label: "Coran & réflexion", tags: "#coran #versetdujour #reflexion #meditation #lirelecoran #revelation #sagesse" },
        { label: "Famille & quotidien", tags: "#famille #quotidien #education #transmission #communaute #entraide #generosite" },
        { label: "Contemplation & sens", tags: "#sensdelavie #contemplation #nature #creation #emerveillement #spiritualite #introspection" },
        { label: "Culture & histoire", tags: "#culturegenerale #histoire #connaissances #education #lecture #apprendreensemble #patrimoine" },
      ],
      en: [
        { label: "Discovery & learning", tags: "#learning #understanding #curiosity #knowledge #discovery #qanda #learneveryday" },
        { label: "Inner peace", tags: "#innerpeace #calm #serenity #wellbeing #gratitude #hope #reset" },
        { label: "Myths & nuance", tags: "#mythsvsfacts #misconceptions #nuance #truth #perspective #nojudgment #factcheck" },
        { label: "Dialogue & coexistence", tags: "#dialogue #livingtogether #respect #listening #brotherhood #conversation #openmind" },
        { label: "Values & character", tags: "#values #kindness #patience #humility #wisdom #character #compassion" },
        { label: "Quran & reflection", tags: "#quran #verseoftheday #reflection #meditation #readthequran #revelation #wisdom" },
        { label: "Family & daily life", tags: "#family #dailylife #education #community #generosity #supportoneanother #parenting" },
        { label: "Contemplation & meaning", tags: "#meaningoflife #contemplation #nature #creation #wonder #spirituality #selfreflection" },
        { label: "Culture & history", tags: "#generalknowledge #history #knowledge #education #reading #learntogether #heritage" },
      ],
    },
  };

  // ---------- Fonctions (pures : testables sans navigateur) ----------
  // Une langue est disponible dès qu'elle possède tous les blocs nécessaires.
  // Les packs de langues supplémentaires sont fusionnés par caption-library-i18n.js.
  const isComplete = (code) =>
    Boolean(
      code &&
        lib.hookStyles[code] &&
        lib.ctaGoals[code] &&
        lib.hooks[code] &&
        lib.ctas[code] &&
        lib.tagGroups[code]
    );
  lib.supports = isComplete;
  lib.languages = () => Object.keys(lib.hooks).filter(isComplete);
  lib.lang = (code) => (isComplete(code) ? code : "fr");

  const capFirst = (s) => (s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s);
  lib.capFirst = capFirst;

  // Sujet utilisable dans une phrase : celui de la bibliothèque, sinon le texte saisi tel quel
  lib.subjectFor = (topicId, lang, fallback) => {
    const s = lib.subjects[topicId];
    return (s && s[lib.lang(lang)]) || String(fallback || "").trim();
  };

  lib.fillHook = (text, subject) => {
    const s = String(subject || "").trim();
    return text.replace(/\{Topic\}/g, capFirst(s)).replace(/\{topic\}/g, s);
  };

  // Accroches possibles pour un sujet : style (ou "all") et ton doux imposé pour les sujets délicats
  lib.hooksFor = (lang, { style = "all", soft = false } = {}) =>
    lib.hooks[lib.lang(lang)].filter((h) => (style === "all" || h.style === style) && (!soft || h.soft));

  // Tire un élément au hasard en évitant les `recent` derniers choix (clé = key(item)) ; si tout est récent, prend le plus ancien
  lib.pickRotating = (items, recent, key = (x) => x, rng = Math.random) => {
    if (!items.length) return null;
    const used = Array.isArray(recent) ? recent : [];
    const fresh = items.filter((it) => !used.includes(key(it)));
    if (fresh.length) return fresh[Math.floor(rng() * fresh.length)];
    let oldest = items[0];
    let oldestPos = Infinity;
    items.forEach((it) => {
      const pos = used.indexOf(key(it));
      if (pos < oldestPos) {
        oldest = it;
        oldestPos = pos;
      }
    });
    return oldest;
  };

  const tagList = (s) => String(s || "").split(/\s+/).filter((x) => /^#[\p{L}\p{N}_]+$/u.test(x));

  // Mix = hashtags du sujet (jusqu'à topicCount) + hashtags d'un groupe tiré au hasard, sans doublon, jusqu'à `max`
  lib.mixTags = (topicTags, groupTags, { max = lib.recommendedMax, topicCount = 3, rng = Math.random } = {}) => {
    const seen = new Set();
    const out = [];
    const add = (tag) => {
      const k = tag.toLowerCase();
      if (!seen.has(k) && out.length < max) {
        seen.add(k);
        out.push(tag);
      }
    };
    tagList(topicTags).slice(0, topicCount).forEach(add);
    const pool = tagList(groupTags);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    pool.forEach(add);
    return out.join(" ");
  };

  window.STUDIO_CAPTION_LIB = lib;
})();
