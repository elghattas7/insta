/*
 * NoorStudio — bibliothèque de sujets pour le générateur.
 *
 * Structure :
 *   ui[lang]            → textes-gabarits (badges, accroches, légendes…) pour la langue
 *   topics[].verse      → verset en arabe + sourate + référence (identique dans toutes les langues)
 *   topics[].i18n[lang] → texte du sujet dans la langue (label, question, idée reçue, réalité, points, sens du verset…)
 *
 * Pour ajouter une langue : copier le bloc "en" dans ui, puis dans chaque sujet, et traduire.
 * Une langue absente retombe automatiquement sur le français.
 *
 * ⚠ Avant toute publication : vérifier chaque verset (texte arabe, numéro, traduction du sens)
 *   dans un mushaf / une traduction de référence. C'est le point « Fiabilité » de la checklist.
 */
window.STUDIO_TOPICS = {
  ui: {
    fr: {
      q: ["«\u00A0", "\u00A0»"],
      colon: " : ",
      quranSource: "Coran · Sourate {surah} ({ref})",
      coverBadge: "DÉCOUVRIR L'ISLAM",
      questionBadge: "QUESTION FRÉQUENTE",
      mythBadge: "IDÉE REÇUE VS RÉALITÉ",
      answerBadge: "LA RÉPONSE EN BREF",
      answerTitle: "En quelques mots",
      explainBadge: "EN DES MOTS SIMPLES",
      verseBadge: "UN VERSET POUR Y RÉFLÉCHIR",
      closingBadge: "ET TOI ?",
      closingTitle: "Une question ? Parlons-en.",
      closingBody:
        "Ce contenu est une invitation à découvrir, jamais à convaincre. Écris-moi en message privé : toute question sincère est la bienvenue.",
      coverBody: "Oublions les clichés un instant : voici l'essentiel, simplement.",
      swipe: "Glissez vers la gauche →",
      coverTitleFree: "{topic} : l'essentiel en quelques slides",
      freeHook: "{topic} : parlons-en simplement.",
      freeVerseTitle: "Un verset pour y réfléchir",
      placeholderMessage: "[À compléter : expliquez simplement, sans jargon, en 2-3 phrases.]",
      placeholderSource: "[Ajoutez une source vérifiée]",
      script: {
        hook: "Accroche",
        myth: "Ce qu'on entend souvent",
        reality: "En réalité",
        verse: "Le verset",
        open: "Ouverture",
      },
      scriptOpening: "Tu as une question sur ce sujet ? Écris-la en commentaire.",
      scriptRef: "Thème : {label} · Approche bienveillante",
      scriptTitle: "Reel : {label}",
      noMythNote: "Ce sujet n'a pas d'idée reçue associée : le format Question & réponse a été utilisé.",
      needMythNote:
        "Ajoutez l'idée reçue (champ ci-contre) pour obtenir le format Idée reçue vs Réalité : la version Question & réponse a été utilisée.",
      sensitiveNote:
        "Sujet sensible : gardez un ton serein, donnez le contexte complet et évitez toute polémique dans les commentaires.",
      freeCheckNote: "Sujet libre : vérifiez chaque citation et chaque source avant de publier.",
      todoNote: "Texte à compléter dans {n} slide(s) : repérez les crochets [ ].",
      quizBadge: "QUIZ · VRAI OU FAUX ?",
      quizPrompt: "Prends 3 secondes pour réfléchir avant de glisser →",
      quizAnswerBadge: "LA RÉPONSE",
      quizFalseTitle: "Faux — voici la réalité",
      wordBadge: "UN MOT ARABE EXPLIQUÉ",
      wordMeaningLabel: "Ce que ce mot signifie vraiment",
      stepsBadge: "ÉTAPE PAR ÉTAPE",
      stepsTitle: "{topic} : en {n} étapes simples",
      stepLabel: "ÉTAPE {n}",
      bridgeBadge: "VALEUR PARTAGÉE",
      bridgeTitle: "Ce que nous partageons",
      bridgeSub: "Un pont de respect et de valeurs communes",
      storyBadge: "MINI-HISTOIRE",
      storyLessonLabel: "LA LEÇON POUR AUJOURD'HUI",
      quoteBadge: "CITATION DU JOUR",
    },
    en: {
      q: ["\u201C", "\u201D"],
      colon: ": ",
      quranSource: "Quran · Surah {surah} ({ref})",
      coverBadge: "DISCOVER ISLAM",
      questionBadge: "COMMON QUESTION",
      mythBadge: "MYTH VS REALITY",
      answerBadge: "THE SHORT ANSWER",
      answerTitle: "In a few words",
      explainBadge: "IN SIMPLE WORDS",
      verseBadge: "A VERSE TO REFLECT ON",
      closingBadge: "WHAT ABOUT YOU?",
      closingTitle: "Any questions? Let's talk.",
      closingBody:
        "This post is an invitation to discover, never to convince. Message me privately: every sincere question is welcome.",
      coverBody: "Let's set the clichés aside for a moment: here are the essentials, simply.",
      swipe: "Swipe left →",
      coverTitleFree: "{topic}: the essentials in a few slides",
      freeHook: "{topic}: let's talk about it simply.",
      freeVerseTitle: "A verse to reflect on",
      placeholderMessage: "[To complete: explain simply, without jargon, in 2–3 sentences.]",
      placeholderSource: "[Add a verified source]",
      script: {
        hook: "Hook",
        myth: "What people often say",
        reality: "In reality",
        verse: "The verse",
        open: "Closing",
      },
      scriptOpening: "Do you have a question about this? Ask it in the comments.",
      scriptRef: "Topic: {label} · Kind and respectful approach",
      scriptTitle: "Reel: {label}",
      refTranslationNote: "Translation of the meaning — verify before publishing",
      noMythNote: "This topic has no associated misconception: the Question & answer format was used.",
      needMythNote:
        "Add the misconception (field on the left) to get the Myth vs Reality format: the Question & answer version was used.",
      sensitiveNote:
        "Sensitive topic: keep a calm tone, give the full context and avoid any controversy in the comments.",
      freeCheckNote: "Free topic: check every quotation and every source before publishing.",
      todoNote: "Text to complete in {n} slide(s): look for the square brackets [ ].",
      quizBadge: "QUIZ · TRUE OR FALSE?",
      quizPrompt: "Take 3 seconds to think before swiping →",
      quizAnswerBadge: "THE ANSWER",
      quizFalseTitle: "False — here is the reality",
      wordBadge: "AN ARABIC WORD EXPLAINED",
      wordMeaningLabel: "What this word really means",
      stepsBadge: "STEP BY STEP",
      stepsTitle: "{topic}: in {n} simple steps",
      stepLabel: "STEP {n}",
      bridgeBadge: "SHARED VALUE",
      bridgeTitle: "What we share",
      bridgeSub: "A bridge of respect and shared values",
      storyBadge: "MINI-STORY",
      storyLessonLabel: "TODAY'S LESSON",
      quoteBadge: "QUOTE OF THE DAY",
    },
  },

  words: {
    "what-is-islam": { ar: "إِسْلَام", translit: "Islâm" },
    "one-god": { ar: "تَوْحِيد", translit: "Tawhîd" },
    "prayer": { ar: "صَلَاة", translit: "Salât" },
    "charity": { ar: "زَكَاة", translit: "Zakât" },
    "fasting": { ar: "صَوْم", translit: "Sawm" },
    "mercy": { ar: "رَحْمَة", translit: "Rahma" },
    "parents": { ar: "بِرُّ الْوَالِدَيْن", translit: "Birr al-Wâlidayn" },
    "neighbors": { ar: "جَار", translit: "Jâr" },
    "justice": { ar: "عَدْل", translit: "'Adl" },
    "honesty": { ar: "صِدْق", translit: "Sidq" },
    "purpose": { ar: "غَايَة", translit: "Ghâya" },
    "quran": { ar: "قُرْآن", translit: "Qur'ân" },
    "fatiha": { ar: "الْفَاتِحَة", translit: "Al-Fâtiha" },
    "hajj": { ar: "حَجّ", translit: "Hajj" },
    "laylat-al-qadr": { ar: "لَيْلَةُ الْقَدْر", translit: "Laylat al-Qadr" },
    "halal": { ar: "حَلَال", translit: "Halâl" },
    "shahada": { ar: "شَهَادَة", translit: "Shahâda" },
    "knowledge": { ar: "عِلْم", translit: "'Ilm" },
    "jihad": { ar: "جِهَاد", translit: "Jihâd" },
    "salam": { ar: "سَلَام", translit: "Salâm" },
    "reconcile": { ar: "إِصْلَاح", translit: "Islâh" },
    "friday": { ar: "جُمُعَة", translit: "Jumu'a" },
    "patience": { ar: "صَبْر", translit: "Sabr" },
    "gratitude": { ar: "شُكْر", translit: "Shukr" },
    "forgiveness": { ar: "مَغْفِرَة", translit: "Maghfira" },
    "peace-of-heart": { ar: "سَكِينَة", translit: "Sakîna" },
    "humility": { ar: "تَوَاضُع", translit: "Tawâdu'" },
    "good-for-bad": { ar: "إِحْسَان", translit: "Ihsân" },
    "orphans": { ar: "يَتِيم", translit: "Yatîm" },
    "creation": { ar: "آيَة", translit: "Âya" },
    "accountability": { ar: "تَقْوَى", translit: "Taqwâ" },
    "dua": { ar: "دُعَاء", translit: "Du'â" },
  },

  topics: [
    {
      id: "what-is-islam",
      category: "bases",
      verse: {
        arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
        surah: "Al-Baqara",
        ref: "2:186",
      },
      i18n: {
        fr: {
          label: "C'est quoi l'Islam ?",
          question: "C'est quoi l'Islam, en des mots simples ?",
          myth: "L'Islam est une religion de peur et d'interdits",
          reality:
            "L'Islam est la foi en un Dieu unique, proche et miséricordieux. Pour les musulmans, c'est avant tout une relation de confiance avec Lui.",
          points: [
            {
              t: "Un mot, une racine",
              b: "« Islam » vient de la racine arabe s-l-m, qui évoque la paix et le fait de s'en remettre à Dieu.",
            },
            {
              t: "Cinq piliers",
              b: "Témoigner de sa foi, prier, faire l'aumône, jeûner pendant Ramadan et, si possible, faire le pèlerinage à La Mecque.",
            },
          ],
          meaning:
            "Quand Mes serviteurs t'interrogent sur Moi, Je suis tout proche : Je réponds à l'appel de celui qui M'invoque.",
          reflection: "Une relation directe, sans intermédiaire.",
          tags: "#decouvrirlislam #islam #coran #foi #spiritualite #dialogue",
        },
        en: {
          label: "What is Islam?",
          question: "What is Islam, in simple words?",
          myth: "Islam is a religion of fear and restrictions",
          reality:
            "Islam is faith in one God who is close and merciful. For Muslims, it is above all a relationship of trust with Him.",
          points: [
            {
              t: "A word, a root",
              b: "“Islam” comes from the Arabic root s-l-m, which evokes peace and entrusting oneself to God.",
            },
            {
              t: "Five pillars",
              b: "Declaring one's faith, praying, giving charity, fasting in Ramadan and, if able, making pilgrimage to Mecca.",
            },
          ],
          meaning:
            "When My servants ask you about Me, I am near: I respond to the call of the one who calls upon Me.",
          reflection: "A direct relationship, with no intermediary.",
          tags: "#discoverislam #islam #quran #faith #spirituality #dialogue",
        },
      },
    },

    {
      id: "one-god",
      category: "bases",
      verse: {
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        surah: "Al-Ikhlas",
        ref: "112:1-4",
      },
      i18n: {
        fr: {
          label: "Un Dieu unique",
          question: "Les musulmans adorent-ils un « autre » Dieu ?",
          myth: "Les musulmans adorent un dieu différent",
          reality:
            "« Allah » est simplement le mot arabe pour dire « Dieu ». Les chrétiens arabophones l'utilisent aussi dans leurs prières.",
          points: [
            {
              t: "L'unicité au centre",
              b: "Le cœur de la foi musulmane est la croyance en un Dieu unique, sans associé ni intermédiaire.",
            },
            {
              t: "Un Dieu proche",
              b: "Le Coran présente un Créateur miséricordieux, à qui chacun peut s'adresser directement.",
            },
          ],
          meaning:
            "Dis : « Il est Dieu, Unique. Dieu, le Seul à être imploré. Il n'a jamais engendré et n'a pas été engendré, et nul ne Lui est égal. »",
          reflection: "Un seul Dieu, une relation directe.",
          tags: "#decouvrirlislam #allah #unicite #coran #foi #questionsurlislam",
        },
        en: {
          label: "One God",
          question: "Do Muslims worship a “different” God?",
          myth: "Muslims worship a different god",
          reality:
            "“Allah” is simply the Arabic word for “God”. Arabic-speaking Christians use it too in their prayers.",
          points: [
            {
              t: "Oneness at the center",
              b: "The heart of Muslim faith is belief in one God, with no partner and no intermediary.",
            },
            {
              t: "A God who is near",
              b: "The Quran presents a merciful Creator to whom anyone can speak directly.",
            },
          ],
          meaning:
            "Say: “He is God, the One. God, the Absolute. He has never begotten and was not begotten, and none is comparable to Him.”",
          reflection: "One God, a direct relationship.",
          tags: "#discoverislam #allah #oneness #quran #faith #questionsaboutislam",
        },
      },
    },

    {
      id: "prayer",
      category: "bases",
      verse: {
        arabic: "إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي",
        surah: "Ta-Ha",
        ref: "20:14",
      },
      i18n: {
        fr: {
          label: "La prière",
          question: "Pourquoi les musulmans prient-ils 5 fois par jour ?",
          myth: "La prière est une contrainte pesante",
          reality:
            "Pour ceux qui la pratiquent, ce sont cinq courtes pauses dans la journée pour se recentrer, remercier et parler à Dieu.",
          points: [
            {
              t: "Des pauses régulières",
              b: "Chaque prière dure quelques minutes : le temps de se poser, loin du bruit et des écrans.",
            },
            {
              t: "Un lien direct",
              b: "Aucun intermédiaire n'est nécessaire : chacun s'adresse directement à Dieu, et peut aussi L'invoquer avec ses propres mots (le du'â).",
            },
          ],
          meaning:
            "Moi, Je suis Dieu : il n'y a de divinité que Moi. Adore-Moi donc et accomplis la prière pour te souvenir de Moi.",
          reflection: "La prière est avant tout un moyen de se souvenir de Dieu.",
          tags: "#decouvrirlislam #priere #salat #spiritualite #paixinterieure #coran",
        },
        en: {
          label: "Prayer",
          question: "Why do Muslims pray 5 times a day?",
          myth: "Prayer is a heavy burden",
          reality:
            "For those who practice it, it is five short pauses in the day to refocus, give thanks and speak to God.",
          points: [
            {
              t: "Regular pauses",
              b: "Each prayer lasts a few minutes: time to settle down, away from noise and screens.",
            },
            {
              t: "A direct link",
              b: "No intermediary is needed: everyone addresses God directly, and can also call upon Him in their own words (du'a).",
            },
          ],
          meaning:
            "Indeed, I am God: there is no deity except Me. So worship Me and establish prayer for My remembrance.",
          reflection: "Prayer is above all a way of remembering God.",
          tags: "#discoverislam #prayer #salah #spirituality #innerpeace #quran",
        },
      },
    },

    {
      id: "fasting",
      category: "bases",
      verse: {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
        surah: "Al-Baqara",
        ref: "2:183",
      },
      i18n: {
        fr: {
          label: "Le jeûne de Ramadan",
          question: "Pourquoi les musulmans jeûnent-ils pendant le Ramadan ?",
          myth: "Jeûner, c'est juste se priver de nourriture",
          reality:
            "Le jeûne est aussi un entraînement à la maîtrise de soi, à la gratitude et à l'empathie envers ceux qui manquent de l'essentiel.",
          points: [
            {
              t: "Du lever au coucher du soleil",
              b: "Pendant un mois, les musulmans s'abstiennent de manger et de boire de l'aube au coucher du soleil. Les personnes malades, âgées, enceintes ou en voyage en sont dispensées.",
            },
            {
              t: "Un mois de partage",
              b: "Ramadan est aussi un temps de prière, de générosité et de retrouvailles en famille autour du repas du soir.",
            },
          ],
          meaning:
            "Ô vous qui croyez ! Le jeûne vous est prescrit comme il l'a été à ceux qui vous ont précédés, afin que vous atteigniez la piété.",
          reflection: "Le jeûne, un chemin vers la maîtrise de soi et la gratitude.",
          tags: "#decouvrirlislam #ramadan #jeune #spiritualite #gratitude #partage",
        },
        en: {
          label: "Fasting in Ramadan",
          question: "Why do Muslims fast during Ramadan?",
          myth: "Fasting is just going without food",
          reality:
            "Fasting is also training in self-control, gratitude and empathy for those who lack the essentials.",
          points: [
            {
              t: "From dawn to sunset",
              b: "For one month, Muslims abstain from eating and drinking from dawn until sunset. People who are ill, elderly, pregnant or travelling are exempt.",
            },
            {
              t: "A month of sharing",
              b: "Ramadan is also a time of prayer, generosity and family gatherings around the evening meal.",
            },
          ],
          meaning:
            "O you who believe! Fasting has been prescribed for you as it was prescribed for those before you, so that you may attain God-consciousness.",
          reflection: "Fasting, a path to self-control and gratitude.",
          tags: "#discoverislam #ramadan #fasting #spirituality #gratitude #sharing",
        },
      },
    },

    {
      id: "charity",
      category: "spiritualite",
      verse: {
        arabic: "مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ",
        surah: "Al-Baqara",
        ref: "2:261",
      },
      i18n: {
        fr: {
          label: "La générosité",
          question: "Pourquoi la générosité est-elle si importante en Islam ?",
          myth: "L'aumône n'est qu'une simple taxe",
          reality:
            "La zakat (l'aumône purificatrice) est l'un des cinq piliers de l'Islam : une part de ses biens est redistribuée aux personnes dans le besoin.",
          points: [
            {
              t: "Un pilier de la foi",
              b: "La zakat est obligatoire pour qui en a les moyens : en général 2,5 % de l'épargne éligible chaque année.",
            },
            {
              t: "Bien plus qu'un don",
              b: "La sadaqa, la charité volontaire, peut prendre bien des formes : un don, du temps donné, une parole bienveillante.",
            },
          ],
          meaning:
            "Ceux qui dépensent leurs biens dans la voie de Dieu sont comparables à un grain qui produit sept épis, chaque épi portant cent grains.",
          reflection: "Ce qu'on donne grandit, parfois bien au-delà de ce qu'on imagine.",
          tags: "#decouvrirlislam #zakat #charite #generosite #solidarite #coran",
        },
        en: {
          label: "Generosity",
          question: "Why is generosity so important in Islam?",
          myth: "Charity is just a tax",
          reality:
            "Zakat (purifying charity) is one of the five pillars of Islam: a share of one's wealth is redistributed to people in need.",
          points: [
            {
              t: "A pillar of faith",
              b: "Zakat is obligatory for those who can afford it: generally 2.5% of eligible savings each year.",
            },
            {
              t: "Much more than a gift",
              b: "Sadaqa, voluntary charity, can take many forms: a donation, time given, a kind word.",
            },
          ],
          meaning:
            "Those who spend their wealth in God's cause are like a grain that grows seven ears, each ear bearing a hundred grains.",
          reflection: "What we give grows, sometimes far beyond what we imagine.",
          tags: "#discoverislam #zakat #charity #generosity #solidarity #quran",
        },
      },
    },

    {
      id: "jesus",
      category: "prophetes",
      verse: {
        arabic: "إِذْ قَالَتِ الْمَلَائِكَةُ يَا مَرْيَمُ إِنَّ اللَّهَ يُبَشِّرُكِ بِكَلِمَةٍ مِّنْهُ اسْمُهُ الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ وَجِيهًا فِي الدُّنْيَا وَالْآخِرَةِ وَمِنَ الْمُقَرَّبِينَ",
        surah: "Al-Imran",
        ref: "3:45",
      },
      i18n: {
        fr: {
          label: "Jésus en Islam",
          question: "Quelle place Jésus occupe-t-il en Islam ?",
          myth: "Les musulmans ne respectent pas Jésus",
          reality:
            "Jésus (ʿĪsā) est l'un des plus grands messagers de l'Islam. Les musulmans croient en sa naissance miraculeuse et honorent sa mère, Marie (Maryam).",
          points: [
            {
              t: "Un messager aimé",
              b: "Il est cité de nombreuses fois dans le Coran, et les musulmans disent « paix sur lui » à chaque mention de son nom.",
            },
            {
              t: "Une différence respectueuse",
              b: "Pour les musulmans, Jésus est un prophète et non le fils de Dieu : une différence de croyance qui n'empêche pas le respect.",
            },
          ],
          meaning:
            "Les anges dirent : « Ô Marie ! Dieu t'annonce une parole venant de Lui : son nom sera le Messie, Jésus, fils de Marie, honoré ici-bas et dans l'au-delà, et l'un des proches de Dieu. »",
          reflection: "Jésus et Marie sont honorés dans le Coran.",
          tags: "#decouvrirlislam #jesus #maryam #prophetes #coran #dialogue",
        },
        en: {
          label: "Jesus in Islam",
          question: "What place does Jesus have in Islam?",
          myth: "Muslims do not respect Jesus",
          reality:
            "Jesus (ʿĪsā) is one of the greatest messengers in Islam. Muslims believe in his miraculous birth and honor his mother, Mary (Maryam).",
          points: [
            {
              t: "A beloved messenger",
              b: "He is mentioned many times in the Quran, and Muslims say “peace be upon him” whenever his name is mentioned.",
            },
            {
              t: "A respectful difference",
              b: "For Muslims, Jesus is a prophet and not the son of God: a difference of belief that does not prevent respect.",
            },
          ],
          meaning:
            "The angels said: “O Mary! God gives you good news of a word from Him: his name will be the Messiah, Jesus, son of Mary, honored in this world and the next, and one of those brought near to God.”",
          reflection: "Jesus and Mary are honored in the Quran.",
          tags: "#discoverislam #jesus #maryam #prophets #quran #dialogue",
        },
      },
    },

    {
      id: "no-compulsion",
      category: "mythes",
      verse: {
        arabic: "لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ",
        surah: "Al-Baqara",
        ref: "2:256",
      },
      i18n: {
        fr: {
          label: "Liberté de croire",
          question: "Peut-on forcer quelqu'un à croire ?",
          myth: "L'Islam s'impose par la contrainte",
          reality:
            "Le Coran affirme : « Nulle contrainte en religion ». Une foi imposée n'aurait aucune valeur : elle naît d'une conviction libre.",
          points: [
            {
              t: "Le libre choix",
              b: "La foi se situe dans le cœur : personne ne peut croire à la place d'un autre.",
            },
            {
              t: "Respecter la conscience",
              b: "Beaucoup de musulmans voient dans ce verset un appel à respecter la liberté de conscience d'autrui.",
            },
          ],
          meaning: "Nulle contrainte en religion : la voie droite se distingue désormais de l'égarement.",
          reflection: "La foi ne se force pas, elle se choisit.",
          tags: "#decouvrirlislam #ideesrecues #liberte #coran #dialogue #comprendre",
        },
        en: {
          label: "Freedom of belief",
          question: "Can anyone be forced to believe?",
          myth: "Islam is imposed by force",
          reality:
            "The Quran states: “There is no compulsion in religion.” An imposed faith would have no value: it comes from free conviction.",
          points: [
            {
              t: "Free choice",
              b: "Faith lives in the heart: nobody can believe in someone else's place.",
            },
            {
              t: "Respecting conscience",
              b: "Many Muslims see in this verse a call to respect other people's freedom of conscience.",
            },
          ],
          meaning: "There is no compulsion in religion: the right path has become distinct from error.",
          reflection: "Faith cannot be forced, it is chosen.",
          tags: "#discoverislam #misconceptions #freedom #quran #dialogue #understand",
        },
      },
    },

    {
      id: "justice",
      category: "spiritualite",
      verse: {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ ۖ وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ",
        surah: "Al-Ma'ida",
        ref: "5:8",
      },
      i18n: {
        fr: {
          label: "La justice",
          question: "Que dit l'Islam de la justice ?",
          myth: "L'Islam ne se préoccupe que des rites",
          reality:
            "Le Coran appelle à la justice même envers ceux que l'on n'aime pas : elle est au cœur de l'éthique musulmane.",
          points: [
            {
              t: "Même envers ses adversaires",
              b: "Le verset demande de rester équitable même en cas de désaccord ou de tension avec quelqu'un.",
            },
            {
              t: "Une éthique du quotidien",
              b: "Honnêteté, parole tenue, équité : la foi se vérifie dans les comportements.",
            },
          ],
          meaning:
            "Ô vous qui croyez ! Soyez fermes pour Dieu, témoins de l'équité. Que la haine d'un peuple ne vous pousse pas à être injustes : soyez justes, cela est plus proche de la piété.",
          reflection: "Être juste, même quand c'est difficile.",
          tags: "#decouvrirlislam #justice #ethique #equite #coran #reflexion",
        },
        en: {
          label: "Justice",
          question: "What does Islam say about justice?",
          myth: "Islam only cares about rituals",
          reality:
            "The Quran calls for justice even toward those we dislike: it lies at the heart of Muslim ethics.",
          points: [
            {
              t: "Even toward opponents",
              b: "The verse asks us to stay fair even when we disagree or are in tension with someone.",
            },
            {
              t: "An everyday ethic",
              b: "Honesty, keeping one's word, fairness: faith is proven in behavior.",
            },
          ],
          meaning:
            "O you who believe! Stand firm for God, as witnesses to justice. Do not let hatred of a people lead you to injustice: be just, that is closer to piety.",
          reflection: "Being just, even when it is hard.",
          tags: "#discoverislam #justice #ethics #fairness #quran #reflection",
        },
      },
    },

    {
      id: "life-sacred",
      category: "mythes",
      sensitive: true,
      verse: {
        arabic: "مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا",
        surah: "Al-Ma'ida",
        ref: "5:32",
      },
      i18n: {
        fr: {
          label: "La vie est sacrée",
          question: "L'Islam encourage-t-il la violence ?",
          myth: "L'Islam pousse à la violence",
          reality:
            "Le Coran affirme que tuer une personne innocente, c'est comme tuer l'humanité entière. La violence contre des innocents est rejetée par la très grande majorité des savants musulmans.",
          points: [
            {
              t: "Une vie, c'est l'humanité",
              b: "Dans ce verset, sauver une vie est comparé au fait de sauver toute l'humanité.",
            },
            {
              t: "Distinguer la foi des actes",
              b: "Les actes de quelques individus ou groupes ne représentent pas, à eux seuls, une religion pratiquée par près de 2 milliards de personnes.",
            },
          ],
          meaning:
            "Quiconque tue une personne — sans que ce soit pour un meurtre ou pour une corruption sur terre — c'est comme s'il avait tué l'humanité entière ; et quiconque sauve une vie, c'est comme s'il avait sauvé l'humanité entière.",
          reflection: "Chaque vie a une valeur immense.",
          tags: "#decouvrirlislam #ideesrecues #paix #coran #dialogue #comprendre",
        },
        en: {
          label: "Life is sacred",
          question: "Does Islam encourage violence?",
          myth: "Islam pushes people to violence",
          reality:
            "The Quran states that killing an innocent person is like killing all of humanity. Violence against innocents is rejected by the vast majority of Muslim scholars.",
          points: [
            {
              t: "One life is humanity",
              b: "In this verse, saving one life is compared to saving all of humanity.",
            },
            {
              t: "Separating faith from actions",
              b: "The actions of a few individuals or groups do not, on their own, represent a religion practiced by nearly 2 billion people.",
            },
          ],
          meaning:
            "Whoever kills a person — unless for murder or for spreading corruption on earth — it is as if he had killed all of humanity; and whoever saves a life, it is as if he had saved all of humanity.",
          reflection: "Every life has immense value.",
          tags: "#discoverislam #misconceptions #peace #quran #dialogue #understand",
        },
      },
    },

    {
      id: "humanity",
      category: "bases",
      verse: {
        arabic: "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ",
        surah: "Al-Hujurat",
        ref: "49:13",
      },
      i18n: {
        fr: {
          label: "Diversité humaine",
          question: "Que dit l'Islam de la diversité humaine ?",
          myth: "L'Islam ne s'adresse qu'à un seul peuple",
          reality:
            "Le Coran s'adresse à l'humanité entière et présente la diversité des peuples comme une occasion de se connaître.",
          points: [
            {
              t: "Se connaître",
              b: "La diversité n'est pas une menace : elle invite à la rencontre.",
            },
            {
              t: "Nul n'est supérieur par sa naissance",
              b: "Selon ce verset, ce qui distingue les gens aux yeux de Dieu n'est ni la couleur, ni l'origine, mais la piété.",
            },
          ],
          meaning:
            "Ô humains ! Nous vous avons créés d'un homme et d'une femme, et Nous avons fait de vous des peuples et des tribus pour que vous vous connaissiez. Le plus noble d'entre vous auprès de Dieu est le plus pieux.",
          reflection: "La diversité est une invitation à se rencontrer.",
          tags: "#decouvrirlislam #diversite #humanite #coran #respect #dialogue",
        },
        en: {
          label: "Human diversity",
          question: "What does Islam say about human diversity?",
          myth: "Islam is only meant for one people",
          reality:
            "The Quran addresses all of humanity and presents the diversity of peoples as an opportunity to know one another.",
          points: [
            {
              t: "Getting to know each other",
              b: "Diversity is not a threat: it invites encounter.",
            },
            {
              t: "No one is superior by birth",
              b: "According to this verse, what sets people apart in God's eyes is not color or origin, but piety.",
            },
          ],
          meaning:
            "O mankind! We created you from a male and a female, and made you into peoples and tribes so that you may know one another. The most honored of you in God's sight is the most pious.",
          reflection: "Diversity is an invitation to meet.",
          tags: "#discoverislam #diversity #humanity #quran #respect #dialogue",
        },
      },
    },

    {
      id: "hardship",
      category: "spiritualite",
      verse: {
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        surah: "Ash-Sharh",
        ref: "94:5-6",
      },
      i18n: {
        fr: {
          label: "Face à l'épreuve",
          question: "Que dit l'Islam quand la vie devient difficile ?",
          myth: "La foi, c'est faire comme si la souffrance n'existait pas",
          reality:
            "La foi n'efface pas les épreuves, mais elle offre un appui : la patience, la prière et l'espoir d'un soulagement.",
          points: [
            {
              t: "Une promesse répétée",
              b: "Dans la sourate 94, la phrase « avec la difficulté vient la facilité » est répétée deux fois.",
            },
            {
              t: "Jamais au-delà de ses forces",
              b: "Un autre verset affirme que Dieu n'impose à personne plus que ce qu'il peut porter (2:286).",
            },
          ],
          meaning: "Avec la difficulté vient certes la facilité. Avec la difficulté vient certes la facilité.",
          reflection: "Le soulagement chemine déjà avec l'épreuve.",
          closingTitle: "Tu n'es pas seul(e).",
          care: "Si tu traverses une période très difficile, parles-en à un proche ou à un professionnel : demander de l'aide est aussi une force.",
          tags: "#decouvrirlislam #espoir #patience #spiritualite #coran #bienveillance",
        },
        en: {
          label: "Facing hardship",
          question: "What does Islam say when life gets hard?",
          myth: "Faith means pretending suffering does not exist",
          reality:
            "Faith does not erase hardship, but it offers support: patience, prayer and the hope of relief.",
          points: [
            {
              t: "A repeated promise",
              b: "In Surah 94, the phrase “with hardship comes ease” is repeated twice.",
            },
            {
              t: "Never beyond one's strength",
              b: "Another verse states that God does not burden anyone beyond what they can bear (2:286).",
            },
          ],
          meaning: "Indeed, with hardship comes ease. Indeed, with hardship comes ease.",
          reflection: "Relief is already on its way alongside the trial.",
          closingTitle: "You are not alone.",
          care: "If you are going through a very difficult time, talk to someone close to you or to a professional: asking for help is also a strength.",
          tags: "#discoverislam #hope #patience #spirituality #quran #kindness",
        },
      },
    },

    {
      id: "parents",
      category: "spiritualite",
      verse: {
        arabic: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
        surah: "Al-Isra",
        ref: "17:23",
      },
      i18n: {
        fr: {
          label: "Les parents",
          question: "Quelle place les parents ont-ils en Islam ?",
          reality:
            "Le bon traitement des parents est l'un des devoirs les plus soulignés du Coran, juste après l'adoration de Dieu.",
          points: [
            {
              t: "La bonté d'abord",
              b: "Le Coran associe le bon traitement des parents à l'adoration de Dieu, dans la même phrase.",
            },
            {
              t: "Même dans la vieillesse",
              b: "Le verset suivant demande de ne pas leur dire même « ouf » et de leur parler avec bienveillance.",
            },
          ],
          meaning: "Ton Seigneur a décrété que vous n'adoriez que Lui, et de bien traiter vos parents.",
          reflection: "La bienveillance commence à la maison.",
          tags: "#decouvrirlislam #famille #parents #respect #coran #valeurs",
        },
        en: {
          label: "Parents",
          question: "What place do parents have in Islam?",
          reality:
            "Treating parents well is one of the most emphasized duties in the Quran, right after worshipping God.",
          points: [
            {
              t: "Kindness first",
              b: "The Quran links kindness to parents with the worship of God, in the same sentence.",
            },
            {
              t: "Even in old age",
              b: "The following verse asks us not to say even “uff” to them and to speak to them kindly.",
            },
          ],
          meaning: "Your Lord has decreed that you worship none but Him, and that you be kind to your parents.",
          reflection: "Kindness starts at home.",
          tags: "#discoverislam #family #parents #respect #quran #values",
        },
      },
    },

    {
      id: "muhammad",
      category: "prophetes",
      verse: {
        arabic: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
        surah: "Al-Anbiya",
        ref: "21:107",
      },
      i18n: {
        fr: {
          label: "Le prophète Muhammad",
          question: "Qui est le prophète Muhammad pour les musulmans ?",
          myth: "Les musulmans vénèrent Muhammad comme un dieu",
          reality:
            "Pour les musulmans, Muhammad est un homme, le dernier messager de Dieu. Ils l'aiment et le respectent, mais n'adorent que Dieu seul.",
          points: [
            {
              t: "Un homme, pas un dieu",
              b: "Né à La Mecque vers 570, il a vécu comme un homme parmi les hommes : orphelin, commerçant, époux, père. Le Coran insiste sur sa condition humaine.",
            },
            {
              t: "Un modèle de bonté",
              b: "Les musulmans cherchent à imiter son caractère : douceur, honnêteté, pardon. Le Coran le décrit comme envoyé en miséricorde pour l'humanité.",
            },
          ],
          meaning: "Nous ne t'avons envoyé que par miséricorde pour l'univers.",
          reflection: "Un messager, pas un dieu : un exemple de douceur.",
          tags: "#decouvrirlislam #prophete #muhammad #misericorde #coran #foi",
        },
        en: {
          label: "The Prophet Muhammad",
          question: "Who is the Prophet Muhammad for Muslims?",
          myth: "Muslims worship Muhammad as a god",
          reality:
            "For Muslims, Muhammad is a man, the last messenger of God. They love and respect him, but worship God alone.",
          points: [
            {
              t: "A man, not a god",
              b: "Born in Mecca around 570, he lived as a man among men: an orphan, a merchant, a husband, a father. The Quran insists on his human condition.",
            },
            {
              t: "A model of kindness",
              b: "Muslims try to follow his character: gentleness, honesty, forgiveness. The Quran describes him as sent as a mercy to humanity.",
            },
          ],
          meaning: "We have sent you only as a mercy to the whole world.",
          reflection: "A messenger, not a god: an example of gentleness.",
          tags: "#discoverislam #prophet #muhammad #mercy #quran #faith",
        },
      },
    },

    {
      id: "mary",
      category: "prophetes",
      verse: {
        arabic: "وَإِذْ قَالَتِ الْمَلَائِكَةُ يَا مَرْيَمُ إِنَّ اللَّهَ اصْطَفَاكِ وَطَهَّرَكِ وَاصْطَفَاكِ عَلَىٰ نِسَاءِ الْعَالَمِينَ",
        surah: "Al-Imran",
        ref: "3:42",
      },
      i18n: {
        fr: {
          label: "Marie (Maryam)",
          question: "Quelle place Marie a-t-elle dans l'Islam ?",
          myth: "Marie n'a aucune place dans l'Islam",
          reality:
            "Marie (Maryam) est la seule femme nommée dans le Coran, et une sourate entière porte son nom. Elle y est présentée comme un modèle de pureté et de foi.",
          points: [
            {
              t: "Une sourate à son nom",
              b: "La sourate 19 porte le nom de Maryam et raconte la naissance miraculeuse de Jésus, né sans père.",
            },
            {
              t: "Choisie et purifiée",
              b: "Le Coran dit que Dieu l'a choisie et purifiée, et la donne en exemple aux croyants, hommes et femmes.",
            },
          ],
          meaning: "Et lorsque les anges dirent : « Ô Marie, Dieu t'a élue, purifiée et choisie parmi les femmes de l'univers. »",
          reflection: "Une femme honorée, un modèle pour tous.",
          tags: "#decouvrirlislam #maryam #marie #jesus #coran #femmes",
        },
        en: {
          label: "Mary (Maryam)",
          question: "What place does Mary have in Islam?",
          myth: "Mary has no place in Islam",
          reality:
            "Mary (Maryam) is the only woman named in the Quran, and an entire chapter bears her name. She is presented as a model of purity and faith.",
          points: [
            {
              t: "A chapter in her name",
              b: "Chapter 19 is named Maryam and tells the miraculous birth of Jesus, born without a father.",
            },
            {
              t: "Chosen and purified",
              b: "The Quran says God chose and purified her, and holds her up as an example for believers, men and women.",
            },
          ],
          meaning: "And when the angels said: “O Mary, God has chosen you, purified you, and chosen you above the women of the world.”",
          reflection: "A woman honored, a model for everyone.",
          tags: "#discoverislam #maryam #mary #jesus #quran #women",
        },
      },
    },

    {
      id: "abraham",
      category: "prophetes",
      verse: {
        arabic: "وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
        surah: "Al-Baqara",
        ref: "2:127",
      },
      i18n: {
        fr: {
          label: "Abraham (Ibrahim)",
          question: "Pourquoi Abraham compte-t-il autant pour les musulmans ?",
          myth: "L'Islam n'a aucun lien avec le judaïsme et le christianisme",
          reality:
            "Le Coran présente l'Islam dans la continuité des prophètes précédents. Abraham (Ibrahim), vénéré par les juifs, les chrétiens et les musulmans, y est un modèle de foi et de confiance en Dieu.",
          points: [
            {
              t: "Un ami de Dieu",
              b: "Le Coran l'appelle « l'ami intime de Dieu » (4:125) et rappelle son attachement à un Dieu unique.",
            },
            {
              t: "Un bâtisseur avec son fils",
              b: "Avec son fils Ismaël, il a élevé les fondations de la Kaaba à La Mecque, vers laquelle les musulmans se tournent pour prier.",
            },
          ],
          meaning:
            "Et lorsqu'Abraham élevait les assises de la Maison, avec Ismaël : « Notre Seigneur, accepte ceci de notre part. Tu es Celui qui entend tout, Celui qui sait tout. »",
          reflection: "Un père de la foi qui rassemble plus qu'il ne divise.",
          tags: "#decouvrirlislam #ibrahim #abraham #prophetes #coran #foi",
        },
        en: {
          label: "Abraham (Ibrahim)",
          question: "Why does Abraham matter so much to Muslims?",
          myth: "Islam has no link with Judaism and Christianity",
          reality:
            "The Quran presents Islam as continuing the earlier prophets. Abraham (Ibrahim), honored by Jews, Christians and Muslims, is a model of faith and trust in God.",
          points: [
            {
              t: "A friend of God",
              b: "The Quran calls him “the close friend of God” (4:125) and recalls his devotion to one God.",
            },
            {
              t: "A builder with his son",
              b: "With his son Ishmael, he raised the foundations of the Kaaba in Mecca, toward which Muslims turn when they pray.",
            },
          ],
          meaning:
            "And when Abraham raised the foundations of the House, with Ishmael: “Our Lord, accept this from us. You are the All-Hearing, the All-Knowing.”",
          reflection: "A father of faith who brings people together more than he divides.",
          tags: "#discoverislam #ibrahim #abraham #prophets #quran #faith",
        },
      },
    },

    {
      id: "moses",
      category: "prophetes",
      verse: {
        arabic: "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
        surah: "Ta-Ha",
        ref: "20:25-28",
      },
      i18n: {
        fr: {
          label: "Moïse (Moussa)",
          question: "Moïse est-il aussi un prophète pour les musulmans ?",
          myth: "Le Coran ne parle que de Muhammad",
          reality:
            "Le Coran parle de nombreux prophètes. Moïse (Moussa) est le plus souvent cité, bien plus que Muhammad lui-même, dont le nom n'apparaît que quelques fois.",
          points: [
            {
              t: "Un messager auprès de Pharaon",
              b: "Le Coran raconte en détail la sortie d'Égypte, la traversée de la mer et la libération d'un peuple opprimé.",
            },
            {
              t: "Une prière d'humilité",
              b: "Avant sa mission, Moïse demande à Dieu d'apaiser son cœur et de lui faciliter la tâche : un modèle de confiance.",
            },
          ],
          meaning:
            "Il dit : « Seigneur, ouvre-moi la poitrine, facilite-moi ma mission, dénoue un nœud de ma langue, afin qu'ils comprennent mes paroles. »",
          reflection: "Même un prophète demande de l'aide.",
          tags: "#decouvrirlislam #moussa #moise #prophetes #coran #humilite",
        },
        en: {
          label: "Moses (Musa)",
          question: "Is Moses also a prophet for Muslims?",
          myth: "The Quran only talks about Muhammad",
          reality:
            "The Quran speaks of many prophets. Moses (Musa) is the most frequently mentioned, far more than Muhammad himself, whose name appears only a few times.",
          points: [
            {
              t: "A messenger to Pharaoh",
              b: "The Quran tells in detail the exodus from Egypt, the crossing of the sea and the freeing of an oppressed people.",
            },
            {
              t: "A prayer of humility",
              b: "Before his mission, Moses asks God to ease his heart and make the task easy for him: a model of trust.",
            },
          ],
          meaning:
            "He said: “My Lord, open my chest for me, make my task easy for me, and untie the knot in my tongue so that they may understand my words.”",
          reflection: "Even a prophet asks for help.",
          tags: "#discoverislam #musa #moses #prophets #quran #humility",
        },
      },
    },

    {
      id: "joseph",
      category: "prophetes",
      verse: {
        arabic: "قَالَ لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ يَغْفِرُ اللَّهُ لَكُمْ وَهُوَ أَرْحَمُ الرَّاحِمِينَ",
        surah: "Yusuf",
        ref: "12:92",
      },
      i18n: {
        fr: {
          label: "Joseph (Youssouf)",
          question: "Que raconte la sourate de Joseph ?",
          myth: "Le Coran n'est qu'une liste de règles",
          reality:
            "Le Coran contient aussi des récits. La sourate Joseph raconte, du début à la fin, une histoire de jalousie, d'épreuve et de pardon, qu'il appelle « le plus beau des récits ».",
          points: [
            {
              t: "Un récit complet",
              b: "Trahi par ses frères, vendu, emprisonné injustement puis élevé en dignité : toute l'histoire tient dans une seule sourate, la 12e.",
            },
            {
              t: "La force du pardon",
              b: "Devenu puissant, Joseph pardonne à ses frères sans rancune : une leçon de grandeur d'âme.",
            },
          ],
          meaning: "Il dit : « Pas de reproche contre vous aujourd'hui. Que Dieu vous pardonne, Il est le plus miséricordieux des miséricordieux. »",
          reflection: "Pardonner quand on en a le pouvoir.",
          tags: "#decouvrirlislam #youssouf #joseph #pardon #coran #recit",
        },
        en: {
          label: "Joseph (Yusuf)",
          question: "What is the chapter of Joseph about?",
          myth: "The Quran is just a list of rules",
          reality:
            "The Quran also contains stories. The chapter of Joseph tells, from start to finish, a story of jealousy, trial and forgiveness, which it calls “the best of stories”.",
          points: [
            {
              t: "A complete story",
              b: "Betrayed by his brothers, sold, wrongly imprisoned, then raised to dignity: the whole story fits in one chapter, the 12th.",
            },
            {
              t: "The strength of forgiveness",
              b: "Now powerful, Joseph forgives his brothers without resentment: a lesson in greatness of heart.",
            },
          ],
          meaning: "He said: “There is no blame on you today. May God forgive you; He is the Most Merciful of the merciful.”",
          reflection: "Forgiving when you have the power not to.",
          tags: "#discoverislam #yusuf #joseph #forgiveness #quran #story",
        },
      },
    },

    {
      id: "quran",
      category: "prophetes",
      verse: {
        arabic: "إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ",
        surah: "Yusuf",
        ref: "12:2",
      },
      i18n: {
        fr: {
          label: "Le Coran",
          question: "Qu'est-ce que le Coran, en quelques mots ?",
          myth: "Le Coran est l'œuvre de Muhammad",
          reality:
            "Pour les musulmans, le Coran n'est pas l'œuvre de Muhammad mais la parole de Dieu qui lui a été révélée. Il invite sans cesse à réfléchir et à comprendre.",
          points: [
            {
              t: "Révélé en 23 ans",
              b: "Selon la tradition musulmane, il a été transmis au prophète Muhammad par étapes, pendant environ 23 ans, puis mis par écrit et mémorisé.",
            },
            {
              t: "114 sourates",
              b: "Le mot « Coran » vient d'un verbe qui signifie « réciter ». Il compte 114 chapitres, récités et appris par cœur par des millions de personnes.",
            },
          ],
          meaning: "Nous l'avons fait descendre, un Coran en arabe, afin que vous compreniez.",
          reflection: "Un message fait pour être compris, pas seulement récité.",
          tags: "#decouvrirlislam #coran #revelation #lire #comprendre #foi",
        },
        en: {
          label: "The Quran",
          question: "What is the Quran, in a few words?",
          myth: "The Quran was written by Muhammad",
          reality:
            "For Muslims, the Quran is not Muhammad's own work but the word of God revealed to him. It constantly invites people to think and understand.",
          points: [
            {
              t: "Revealed over 23 years",
              b: "According to Islamic tradition, it was conveyed to the Prophet Muhammad in stages over about 23 years, then written down and memorized.",
            },
            {
              t: "114 chapters",
              b: "The word “Quran” comes from a verb meaning “to recite”. It has 114 chapters, recited and learned by heart by millions of people.",
            },
          ],
          meaning: "We have sent it down as an Arabic Quran, so that you may understand.",
          reflection: "A message meant to be understood, not only recited.",
          tags: "#discoverislam #quran #revelation #read #understand #faith",
        },
      },
    },

    {
      id: "fatiha",
      category: "bases",
      verse: {
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ الرَّحْمَٰنِ الرَّحِيمِ مَالِكِ يَوْمِ الدِّينِ",
        surah: "Al-Fatiha",
        ref: "1:1-4",
      },
      i18n: {
        fr: {
          label: "Al-Fatiha, l'Ouverture",
          question: "Quelle est la première sourate du Coran ?",
          reality:
            "Al-Fatiha, « l'Ouverture », est une courte sourate centrale : les musulmans la récitent à chaque prière. Elle commence par rappeler la miséricorde de Dieu.",
          points: [
            {
              t: "Une formule d'ouverture",
              b: "Elle s'ouvre par « Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux », formule placée au début de presque toutes les sourates.",
            },
            {
              t: "Dite chaque jour",
              b: "Un musulman qui accomplit les cinq prières quotidiennes la récite de nombreuses fois par jour.",
            },
          ],
          meaning:
            "Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux. Louange à Dieu, Seigneur de l'univers, le Tout Miséricordieux, le Très Miséricordieux, Maître du Jour de la rétribution.",
          reflection: "Tout commence par la miséricorde.",
          tags: "#decouvrirlislam #fatiha #coran #priere #misericorde #foi",
        },
        en: {
          label: "Al-Fatiha, the Opening",
          question: "What is the first chapter of the Quran?",
          reality:
            "Al-Fatiha, “the Opening”, is a short and central chapter: Muslims recite it in every prayer. It begins by recalling God's mercy.",
          points: [
            {
              t: "An opening formula",
              b: "It begins with “In the name of God, the Most Gracious, the Most Merciful”, a formula placed at the start of almost every chapter.",
            },
            {
              t: "Said every day",
              b: "A Muslim who performs the five daily prayers recites it many times a day.",
            },
          ],
          meaning:
            "In the name of God, the Most Gracious, the Most Merciful. Praise be to God, Lord of the worlds, the Most Gracious, the Most Merciful, Master of the Day of Judgment.",
          reflection: "Everything begins with mercy.",
          tags: "#discoverislam #fatiha #quran #prayer #mercy #faith",
        },
      },
    },

    {
      id: "hajj",
      category: "bases",
      verse: {
        arabic: "وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ",
        surah: "Al-Hajj",
        ref: "22:27",
      },
      i18n: {
        fr: {
          label: "Le pèlerinage (Hajj)",
          question: "Qu'est-ce que le pèlerinage à La Mecque ?",
          myth: "Le pèlerinage est réservé à une élite",
          reality:
            "Le Hajj est un devoir une fois dans la vie, pour ceux qui en ont les moyens et la santé. Plus d'un million de personnes de toutes origines s'y retrouvent chaque année.",
          points: [
            {
              t: "Tous égaux",
              b: "Les hommes portent le même vêtement blanc simple, l'ihram : plus de différence visible entre riches et pauvres.",
            },
            {
              t: "Sur les pas d'Abraham",
              b: "Les rites rappellent l'histoire d'Abraham, de sa famille et de leur confiance totale en Dieu.",
            },
          ],
          meaning:
            "Et proclame parmi les gens le pèlerinage : ils viendront à toi à pied et sur toute monture amaigrie, par tout chemin éloigné.",
          reflection: "Un rassemblement qui efface les différences.",
          tags: "#decouvrirlislam #hajj #pelerinage #lamecque #piliers #egalite",
        },
        en: {
          label: "The pilgrimage (Hajj)",
          question: "What is the pilgrimage to Mecca?",
          myth: "The pilgrimage is only for an elite",
          reality:
            "Hajj is a duty once in a lifetime, for those who have the means and the health. More than a million people from every background gather there each year.",
          points: [
            {
              t: "All equal",
              b: "Men wear the same simple white garment, the ihram: no visible difference remains between rich and poor.",
            },
            {
              t: "In the steps of Abraham",
              b: "The rites recall the story of Abraham, his family and their complete trust in God.",
            },
          ],
          meaning:
            "And proclaim the pilgrimage to the people: they will come to you on foot and on every lean camel, from every distant path.",
          reflection: "A gathering that erases differences.",
          tags: "#discoverislam #hajj #pilgrimage #mecca #pillars #equality",
        },
      },
    },

    {
      id: "laylat-al-qadr",
      category: "bases",
      verse: {
        arabic: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ",
        surah: "Al-Qadr",
        ref: "97:1-5",
      },
      i18n: {
        fr: {
          label: "La nuit du Destin",
          question: "Qu'est-ce que la « nuit du Destin » pendant Ramadan ?",
          reality:
            "La nuit du Destin (Laylat al-Qadr) est, selon la tradition musulmane, la nuit où la révélation du Coran a commencé. Elle est considérée comme la plus précieuse de l'année.",
          points: [
            {
              t: "Mieux que mille mois",
              b: "Le Coran dit qu'elle « vaut mieux que mille mois » : une nuit de prière, de pardon et de paix.",
            },
            {
              t: "Cherchée sans date fixe",
              b: "Elle est souvent recherchée durant les dix dernières nuits de Ramadan : beaucoup veillent, prient et lisent le Coran.",
            },
          ],
          meaning:
            "Nous l'avons fait descendre pendant la nuit du Destin. Et qui te dira ce qu'est la nuit du Destin ? La nuit du Destin vaut mieux que mille mois. Les anges et l'Esprit y descendent, avec la permission de leur Seigneur, pour tout ordre. Paix, elle l'est jusqu'à l'apparition de l'aube.",
          reflection: "Une nuit de paix, ouverte à tous.",
          tags: "#decouvrirlislam #ramadan #nuitdudestin #laylatalqadr #coran #paix",
        },
        en: {
          label: "The Night of Power",
          question: "What is the “Night of Power” during Ramadan?",
          reality:
            "The Night of Power (Laylat al-Qadr) is, according to Islamic tradition, the night when the revelation of the Quran began. It is regarded as the most precious night of the year.",
          points: [
            {
              t: "Better than a thousand months",
              b: "The Quran says it is “better than a thousand months”: a night of prayer, forgiveness and peace.",
            },
            {
              t: "Sought, with no fixed date",
              b: "It is often sought during the last ten nights of Ramadan: many stay awake, pray and read the Quran.",
            },
          ],
          meaning:
            "We sent it down on the Night of Power. And what will make you know what the Night of Power is? The Night of Power is better than a thousand months. The angels and the Spirit descend in it, by the permission of their Lord, with every decree. Peace it is, until the rise of dawn.",
          reflection: "A night of peace, open to everyone.",
          tags: "#discoverislam #ramadan #nightofpower #laylatalqadr #quran #peace",
        },
      },
    },

    {
      id: "halal",
      category: "bases",
      verse: {
        arabic: "وَكُلُوا مِمَّا رَزَقَكُمُ اللَّهُ حَلَالًا طَيِّبًا وَاتَّقُوا اللَّهَ الَّذِي أَنتُم بِهِ مُؤْمِنُونَ",
        surah: "Al-Ma'ida",
        ref: "5:88",
      },
      i18n: {
        fr: {
          label: "Halal : que veut dire ce mot ?",
          question: "Que signifie « halal », au-delà de la viande ?",
          myth: "Halal, c'est juste une façon d'abattre la viande",
          reality:
            "« Halal » veut dire « permis » en arabe et concerne toute la vie : nourriture, travail, gains. Le Coran l'associe à « tayyib », ce qui est bon et sain.",
          points: [
            {
              t: "Permis et bon",
              b: "Le Coran demande de manger de ce qui est licite et bon. Le mot touche aussi l'honnêteté des revenus et des échanges.",
            },
            {
              t: "L'opposé : haram",
              b: "« Haram » désigne ce qui est interdit, par exemple le porc, l'alcool et le vol. La plupart des choses sont permises par défaut.",
            },
          ],
          meaning: "Mangez de ce que Dieu vous a attribué de licite et de bon, et craignez Dieu en qui vous croyez.",
          reflection: "Manger, gagner, vivre : avec conscience.",
          tags: "#decouvrirlislam #halal #haram #alimentation #foi #quotidien",
        },
        en: {
          label: "Halal: what does it mean?",
          question: "What does “halal” mean, beyond meat?",
          myth: "Halal is just a way of slaughtering meat",
          reality:
            "“Halal” means “permitted” in Arabic and covers all of life: food, work, earnings. The Quran pairs it with “tayyib”, what is good and wholesome.",
          points: [
            {
              t: "Permitted and good",
              b: "The Quran asks us to eat what is lawful and good. The word also touches the honesty of income and dealings.",
            },
            {
              t: "The opposite: haram",
              b: "“Haram” means what is forbidden, such as pork, alcohol and theft. Most things are permitted by default.",
            },
          ],
          meaning: "Eat of what God has provided for you, lawful and good, and fear God in whom you believe.",
          reflection: "Eating, earning, living: with awareness.",
          tags: "#discoverislam #halal #haram #food #faith #dailylife",
        },
      },
    },

    {
      id: "shahada",
      category: "bases",
      verse: {
        arabic: "شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ",
        surah: "Al-Imran",
        ref: "3:18",
      },
      i18n: {
        fr: {
          label: "La shahada",
          question: "Comment devient-on musulman ?",
          myth: "Il faut un rituel long et compliqué pour devenir musulman",
          reality:
            "Il suffit de prononcer sincèrement la shahada, le témoignage de foi : « Il n'y a de divinité que Dieu, et Muhammad est le messager de Dieu ». Aucune cérémonie n'est obligatoire.",
          points: [
            {
              t: "Le premier pilier",
              b: "C'est le premier des cinq piliers : une conviction du cœur, exprimée par des mots simples.",
            },
            {
              t: "Sans intermédiaire",
              b: "Aucune autorité religieuse n'est requise : la relation se construit directement entre la personne et Dieu.",
            },
          ],
          meaning:
            "Dieu atteste qu'il n'y a de divinité que Lui, de même que les anges et les doués de savoir, Lui qui maintient la justice. Pas de divinité que Lui, le Puissant, le Sage.",
          reflection: "Une phrase simple, un engagement du cœur.",
          tags: "#decouvrirlislam #shahada #piliers #foi #unicite #islam",
        },
        en: {
          label: "The shahada",
          question: "How does someone become a Muslim?",
          myth: "Becoming a Muslim requires a long, complicated ritual",
          reality:
            "It is enough to sincerely say the shahada, the declaration of faith: “There is no deity but God, and Muhammad is the messenger of God”. No ceremony is required.",
          points: [
            {
              t: "The first pillar",
              b: "It is the first of the five pillars: a conviction of the heart, expressed in simple words.",
            },
            {
              t: "No intermediary",
              b: "No religious authority is required: the relationship is built directly between the person and God.",
            },
          ],
          meaning:
            "God bears witness that there is no deity but Him, and so do the angels and those endowed with knowledge, upholding justice. There is no deity but Him, the Almighty, the Wise.",
          reflection: "A simple sentence, a commitment of the heart.",
          tags: "#discoverislam #shahada #pillars #faith #oneness #islam",
        },
      },
    },

    {
      id: "women",
      category: "mythes",
      sensitive: true,
      verse: {
        arabic: "مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ",
        surah: "An-Nahl",
        ref: "16:97",
      },
      i18n: {
        fr: {
          label: "La femme en Islam",
          question: "Quelle est la place de la femme en Islam ?",
          myth: "L'Islam considère la femme comme inférieure à l'homme",
          reality:
            "Sur le plan spirituel, le Coran s'adresse aux hommes et aux femmes à égalité : même récompense pour les mêmes bonnes actions. Dans la réalité, les pratiques varient selon les pays, et toutes ne reflètent pas l'Islam.",
          points: [
            {
              t: "Même valeur devant Dieu",
              b: "Le Coran promet la même récompense aux femmes et aux hommes qui croient et font le bien (voir aussi 33:35).",
            },
            {
              t: "Droits et savoir",
              b: "Dès le VIIe siècle, le Coran reconnaît à la femme des droits de propriété et d'héritage. En 859, Fatima al-Fihri a fondé à Fès l'université al-Qarawiyyin.",
            },
          ],
          meaning:
            "Quiconque, homme ou femme, fait une bonne œuvre tout en étant croyant, Nous lui ferons vivre une bonne vie, et Nous les récompenserons selon la meilleure de leurs actions.",
          reflection: "Même chemin, même récompense.",
          tags: "#decouvrirlislam #femmes #egalite #coran #spiritualite #savoir",
        },
        en: {
          label: "Women in Islam",
          question: "What is the place of women in Islam?",
          myth: "Islam considers women inferior to men",
          reality:
            "Spiritually, the Quran addresses men and women as equals: the same reward for the same good deeds. In reality, practices vary from country to country, and not all of them reflect Islam.",
          points: [
            {
              t: "Same worth before God",
              b: "The Quran promises the same reward to women and men who believe and do good (see also 33:35).",
            },
            {
              t: "Rights and knowledge",
              b: "From the 7th century, the Quran recognizes women's rights to own property and to inherit. In 859, Fatima al-Fihri founded the al-Qarawiyyin university in Fez.",
            },
          ],
          meaning:
            "Whoever does good, male or female, while being a believer, We will give them a good life, and We will reward them according to the best of what they used to do.",
          reflection: "The same path, the same reward.",
          tags: "#discoverislam #women #equality #quran #spirituality #knowledge",
        },
      },
    },

    {
      id: "not-all-arabs",
      category: "mythes",
      verse: {
        arabic: "وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّلْعَالِمِينَ",
        surah: "Ar-Rum",
        ref: "30:22",
      },
      i18n: {
        fr: {
          label: "Tous les musulmans sont arabes ?",
          question: "D'où viennent les musulmans dans le monde ?",
          myth: "Tous les musulmans sont arabes",
          reality:
            "Environ un musulman sur cinq seulement est arabe. L'Islam compte près de 2 milliards de personnes, sur tous les continents, de toutes langues et de toutes couleurs.",
          points: [
            {
              t: "Un monde très divers",
              b: "Le pays qui compte le plus de musulmans est l'Indonésie. On en trouve aussi en Afrique, en Asie du Sud, en Europe et en Amérique.",
            },
            {
              t: "La diversité comme signe",
              b: "Le Coran présente la variété des langues et des couleurs comme un signe de Dieu, et non comme un problème.",
            },
          ],
          meaning:
            "Et parmi Ses signes : la création des cieux et de la terre, et la diversité de vos langues et de vos couleurs. Il y a en cela des signes pour ceux qui savent.",
          reflection: "La diversité fait partie du message.",
          tags: "#decouvrirlislam #diversite #musulmans #monde #coran #humanite",
        },
        en: {
          label: "Are all Muslims Arabs?",
          question: "Where do Muslims come from around the world?",
          myth: "All Muslims are Arabs",
          reality:
            "Only about one Muslim in five is Arab. Islam has close to 2 billion followers, on every continent, of every language and color.",
          points: [
            {
              t: "A very diverse world",
              b: "The country with the most Muslims is Indonesia. They are also found in Africa, South Asia, Europe and the Americas.",
            },
            {
              t: "Diversity as a sign",
              b: "The Quran presents the variety of languages and colors as a sign of God, not as a problem.",
            },
          ],
          meaning:
            "And among His signs are the creation of the heavens and the earth, and the diversity of your languages and colors. In that are signs for those who know.",
          reflection: "Diversity is part of the message.",
          tags: "#discoverislam #diversity #muslims #world #quran #humanity",
        },
      },
    },

    {
      id: "other-faiths",
      category: "mythes",
      verse: {
        arabic: "لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ",
        surah: "Al-Mumtahana",
        ref: "60:8",
      },
      i18n: {
        fr: {
          label: "Relations avec les non-musulmans",
          question: "Que dit le Coran sur les relations avec les non-musulmans ?",
          myth: "L'Islam interdit d'être bon avec ceux qui ne sont pas musulmans",
          reality:
            "Le Coran dit que Dieu n'interdit pas d'être bon et équitable envers ceux qui ne combattent pas les croyants à cause de leur religion et ne les chassent pas de chez eux.",
          points: [
            {
              t: "Bonté et équité",
              b: "Le verset emploie deux mots forts : « birr » (la bonté, le bien) et « qist » (l'équité).",
            },
            {
              t: "Voisins, collègues, amis",
              b: "De nombreux musulmans y voient la base de relations respectueuses avec leurs voisins, collègues et amis de toute croyance.",
            },
          ],
          meaning:
            "Dieu ne vous interdit pas d'être bons et équitables envers ceux qui ne vous ont pas combattus pour la religion et ne vous ont pas chassés de vos demeures. Dieu aime les équitables.",
          reflection: "Être bon et juste avec tous ceux qui vivent en paix.",
          tags: "#decouvrirlislam #vivreensemble #respect #justice #coran #paix",
        },
        en: {
          label: "Relations with non-Muslims",
          question: "What does the Quran say about relations with non-Muslims?",
          myth: "Islam forbids being kind to people who are not Muslim",
          reality:
            "The Quran says God does not forbid being kind and fair to those who do not fight believers over religion and do not drive them out of their homes.",
          points: [
            {
              t: "Kindness and fairness",
              b: "The verse uses two strong words: “birr” (kindness, goodness) and “qist” (fairness).",
            },
            {
              t: "Neighbors, colleagues, friends",
              b: "Many Muslims see it as the basis for respectful relations with neighbors, colleagues and friends of every belief.",
            },
          ],
          meaning:
            "God does not forbid you from being kind and fair to those who have not fought you over religion and have not driven you out of your homes. God loves those who are fair.",
          reflection: "Being kind and just to all who live in peace.",
          tags: "#discoverislam #livingtogether #respect #justice #quran #peace",
        },
      },
    },

    {
      id: "knowledge",
      category: "mythes",
      verse: {
        arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ الَّذِي عَلَّمَ بِالْقَلَمِ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ",
        surah: "Al-Alaq",
        ref: "96:1-5",
      },
      i18n: {
        fr: {
          label: "Islam et savoir",
          question: "L'Islam encourage-t-il la science et le savoir ?",
          myth: "L'Islam s'oppose à la science et au savoir",
          reality:
            "Le premier mot révélé du Coran est « Lis ! ». Apprendre est présenté comme un devoir, et la civilisation musulmane a fortement contribué aux sciences.",
          points: [
            {
              t: "« Lis ! », premier mot",
              b: "La première révélation parle de lecture, de plume et de connaissance : le savoir est au cœur du message.",
            },
            {
              t: "Un héritage scientifique",
              b: "Du IXe au XIIIe siècle : l'algèbre avec al-Khwarizmi, l'optique avec Ibn al-Haytham, la médecine avec Ibn Sina (Avicenne).",
            },
          ],
          meaning:
            "Lis, au nom de ton Seigneur qui a créé, qui a créé l'homme d'une adhérence. Lis ! Ton Seigneur est le Très Généreux, qui a enseigné par la plume, a enseigné à l'homme ce qu'il ne savait pas.",
          reflection: "Tout commence par un mot : « Lis ! ».",
          tags: "#decouvrirlislam #savoir #science #lire #coran #education",
        },
        en: {
          label: "Islam and knowledge",
          question: "Does Islam encourage science and learning?",
          myth: "Islam opposes science and learning",
          reality:
            "The first word revealed in the Quran is “Read!”. Learning is presented as a duty, and Muslim civilization contributed greatly to the sciences.",
          points: [
            {
              t: "“Read!”, the first word",
              b: "The first revelation speaks of reading, the pen and knowledge: learning is at the heart of the message.",
            },
            {
              t: "A scientific heritage",
              b: "From the 9th to the 13th century: algebra with al-Khwarizmi, optics with Ibn al-Haytham, medicine with Ibn Sina (Avicenna).",
            },
          ],
          meaning:
            "Read, in the name of your Lord who created; created man from a clinging substance. Read! Your Lord is the Most Generous, who taught by the pen, taught man what he did not know.",
          reflection: "It all begins with one word: “Read!”.",
          tags: "#discoverislam #knowledge #science #read #quran #education",
        },
      },
    },

    {
      id: "jihad",
      category: "mythes",
      sensitive: true,
      verse: {
        arabic: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ",
        surah: "Al-Ankabut",
        ref: "29:69",
      },
      i18n: {
        fr: {
          label: "Que veut dire « jihad » ?",
          question: "Que signifie vraiment le mot « jihad » ?",
          myth: "Jihad veut dire « guerre sainte »",
          reality:
            "Le mot arabe « jihad » signifie « effort, lutte ». Pour beaucoup de musulmans, il désigne d'abord l'effort pour devenir meilleur. « Guerre sainte » n'en est pas la traduction.",
          points: [
            {
              t: "Un mot, plusieurs sens",
              b: "Il vient d'une racine qui signifie « faire un effort » : lutter contre ses défauts, être patient, bien faire son travail.",
            },
            {
              t: "Un sens juridique encadré",
              b: "Le droit classique connaît aussi le combat armé défensif, soumis à des règles strictes qui protègent les civils. Les groupes extrémistes détournent ce mot, ce que la grande majorité des savants musulmans condamne.",
            },
          ],
          meaning: "Ceux qui luttent pour Nous, Nous les guiderons certes vers Nos chemins. Dieu est avec ceux qui font le bien.",
          reflection: "Le premier effort à fournir : sur soi-même.",
          tags: "#decouvrirlislam #jihad #effort #vocabulaire #coran #ideesrecues",
        },
        en: {
          label: "What does “jihad” mean?",
          question: "What does the word “jihad” really mean?",
          myth: "Jihad means “holy war”",
          reality:
            "The Arabic word “jihad” means “effort, struggle”. For many Muslims, it first refers to the effort to become a better person. “Holy war” is not its translation.",
          points: [
            {
              t: "One word, several meanings",
              b: "It comes from a root meaning “to strive”: struggling against one's flaws, being patient, doing one's work well.",
            },
            {
              t: "A framed legal meaning",
              b: "Classical law also knows defensive armed struggle, bound by strict rules that protect civilians. Extremist groups misuse the word, which the vast majority of Muslim scholars condemn.",
            },
          ],
          meaning: "Those who strive for Us, We will surely guide them to Our ways. God is with those who do good.",
          reflection: "The first effort to make: on oneself.",
          tags: "#discoverislam #jihad #effort #vocabulary #quran #myths",
        },
      },
    },

    {
      id: "wise-dialogue",
      category: "mythes",
      verse: {
        arabic: "ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ إِنَّ رَبَّكَ هُوَ أَعْلَمُ بِمَن ضَلَّ عَن سَبِيلِهِ وَهُوَ أَعْلَمُ بِالْمُهْتَدِينَ",
        surah: "An-Nahl",
        ref: "16:125",
      },
      i18n: {
        fr: {
          label: "Dialoguer avec sagesse",
          question: "Comment le Coran demande-t-il de parler de sa foi ?",
          myth: "Les musulmans veulent imposer leur religion aux autres",
          reality:
            "Le Coran demande de parler avec sagesse et douceur, et de discuter de la meilleure manière. Le jugement sur la foi de chacun appartient à Dieu seul.",
          points: [
            {
              t: "Sagesse et douceur",
              b: "Le verset parle de « sagesse » et de « bonne exhortation » : écouter, expliquer calmement, sans forcer.",
            },
            {
              t: "Discuter, pas disputer",
              b: "La meilleure manière de discuter est respectueuse. Dieu seul sait qui est bien guidé.",
            },
          ],
          meaning:
            "Appelle au chemin de ton Seigneur par la sagesse et la bonne exhortation, et discute avec eux de la meilleure manière. Ton Seigneur connaît mieux ceux qui s'écartent de Son chemin, et Il connaît mieux ceux qui sont bien guidés.",
          reflection: "Parler avec douceur : la meilleure des méthodes.",
          tags: "#decouvrirlislam #dialogue #sagesse #respect #coran #douceur",
        },
        en: {
          label: "Speaking with wisdom",
          question: "How does the Quran ask people to talk about their faith?",
          myth: "Muslims want to impose their religion on others",
          reality:
            "The Quran asks us to speak with wisdom and gentleness, and to discuss in the best way. Judgment on each person's faith belongs to God alone.",
          points: [
            {
              t: "Wisdom and gentleness",
              b: "The verse speaks of “wisdom” and “good counsel”: listening, explaining calmly, never forcing.",
            },
            {
              t: "Discussing, not quarreling",
              b: "The best way to discuss is a respectful one. God alone knows who is rightly guided.",
            },
          ],
          meaning:
            "Invite to the way of your Lord with wisdom and good counsel, and discuss with them in the best manner. Your Lord knows best who has strayed from His way, and He knows best those who are guided.",
          reflection: "Speaking gently: the best method.",
          tags: "#discoverislam #dialogue #wisdom #respect #quran #gentleness",
        },
      },
    },

    {
      id: "salam",
      category: "bases",
      verse: {
        arabic: "وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا إِنَّ اللَّهَ كَانَ عَلَىٰ كُلِّ شَيْءٍ حَسِيبًا",
        surah: "An-Nisa",
        ref: "4:86",
      },
      i18n: {
        fr: {
          label: "Salam : le salut de paix",
          question: "Pourquoi les musulmans se disent-ils « salam » ?",
          reality:
            "« As-salamu alaykum » signifie « que la paix soit sur vous ». On répond « wa alaykum as-salam » : et sur vous la paix.",
          points: [
            {
              t: "Un souhait de paix",
              b: "« Salam » a la même racine que « Islam » (s-l-m). Ce salut est un souhait de paix, échangé à chaque rencontre.",
            },
            {
              t: "Rendre en mieux",
              b: "Le Coran invite à répondre à un salut par un salut meilleur ou au moins égal : la politesse est une pratique de foi.",
            },
          ],
          meaning: "Quand on vous salue d'une salutation, répondez par une meilleure ou rendez-la. Dieu tient compte de toute chose.",
          reflection: "Un simple mot pour semer la paix.",
          tags: "#decouvrirlislam #salam #paix #salutation #politesse #coran",
        },
        en: {
          label: "Salam: the greeting of peace",
          question: "Why do Muslims say “salam” to each other?",
          reality:
            "“As-salamu alaykum” means “peace be upon you”. The reply is “wa alaykum as-salam”: and upon you, peace.",
          points: [
            {
              t: "A wish for peace",
              b: "“Salam” shares its root with “Islam” (s-l-m). The greeting is a wish for peace, exchanged at every meeting.",
            },
            {
              t: "Returning it better",
              b: "The Quran asks us to answer a greeting with a better one, or at least the same: courtesy is a practice of faith.",
            },
          ],
          meaning: "When you are greeted with a greeting, respond with a better one, or return it. God takes account of all things.",
          reflection: "One simple word to sow peace.",
          tags: "#discoverislam #salam #peace #greeting #courtesy #quran",
        },
      },
    },

    {
      id: "reconcile",
      category: "spiritualite",
      verse: {
        arabic: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ",
        surah: "Al-Hujurat",
        ref: "49:10",
      },
      i18n: {
        fr: {
          label: "Réconcilier",
          question: "Que dit le Coran sur les conflits entre les gens ?",
          reality:
            "Le Coran valorise celui qui rétablit la paix entre les gens. Réconcilier deux personnes en désaccord est vu comme un acte de foi.",
          points: [
            {
              t: "Le rôle de médiateur",
              b: "Le verset appelle à réconcilier deux personnes en désaccord avant que la rupture ne s'installe.",
            },
            {
              t: "Une fraternité",
              b: "Elle repose sur le respect et la miséricorde, pas sur l'uniformité : chacun garde sa personnalité.",
            },
          ],
          meaning: "Les croyants ne sont que des frères. Réconciliez donc vos deux frères, et craignez Dieu afin qu'il vous soit fait miséricorde.",
          reflection: "Réparer un lien vaut mieux que gagner une dispute.",
          tags: "#decouvrirlislam #reconciliation #paix #fraternite #coran #valeurs",
        },
        en: {
          label: "Making peace",
          question: "What does the Quran say about conflicts between people?",
          reality:
            "The Quran values those who restore peace between people. Reconciling two people who disagree is seen as an act of faith.",
          points: [
            {
              t: "The role of mediator",
              b: "The verse calls for reconciling two people who disagree before the break becomes permanent.",
            },
            {
              t: "A brotherhood",
              b: "It rests on respect and mercy, not on sameness: everyone keeps their own personality.",
            },
          ],
          meaning: "The believers are but brothers, so make peace between your two brothers, and fear God so that you may be shown mercy.",
          reflection: "Mending a bond is worth more than winning an argument.",
          tags: "#discoverislam #reconciliation #peace #brotherhood #quran #values",
        },
      },
    },

    {
      id: "friday",
      category: "bases",
      verse: {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ ذَٰلِكُمْ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَّعَلَّكُمْ تُفْلِحُونَ",
        surah: "Al-Jumu'a",
        ref: "62:9-10",
      },
      i18n: {
        fr: {
          label: "Le vendredi (Jumu'a)",
          question: "Que se passe-t-il le vendredi pour les musulmans ?",
          myth: "Le vendredi est un jour de repos obligatoire, comme le sabbat",
          reality:
            "Le vendredi, les musulmans se retrouvent à la mosquée pour la prière collective et un sermon. Ce n'est pas un jour de repos obligatoire : le Coran invite à reprendre ensuite ses activités.",
          points: [
            {
              t: "Prière et sermon",
              b: "À la mi-journée, la prière collective est précédée d'un sermon (khutba), souvent sur un thème de la vie quotidienne.",
            },
            {
              t: "Puis retour à la vie",
              b: "Le verset invite à « se disperser sur terre » après la prière : la foi et le travail vont ensemble.",
            },
          ],
          meaning:
            "Ô vous qui croyez ! Quand on appelle à la prière du jour du vendredi, hâtez-vous vers le rappel de Dieu et laissez le commerce : c'est mieux pour vous, si vous saviez. Puis, la prière terminée, dispersez-vous sur terre, recherchez la grâce de Dieu et invoquez Dieu souvent, afin que vous réussissiez.",
          reflection: "Se rassembler, puis repartir avec une âme plus légère.",
          tags: "#decouvrirlislam #vendredi #jumua #priere #mosquee #communaute",
        },
        en: {
          label: "Friday (Jumu'a)",
          question: "What happens on Fridays for Muslims?",
          myth: "Friday is a mandatory day of rest, like the Sabbath",
          reality:
            "On Fridays, Muslims gather at the mosque for the congregational prayer and a sermon. It is not a mandatory day of rest: the Quran invites people to resume their activities afterward.",
          points: [
            {
              t: "Prayer and sermon",
              b: "At midday, the congregational prayer is preceded by a sermon (khutba), often on an everyday theme.",
            },
            {
              t: "Then back to life",
              b: "The verse invites people to “disperse through the land” after prayer: faith and work go together.",
            },
          ],
          meaning:
            "O you who believe! When the call to prayer is made on the day of Friday, hasten to the remembrance of God and leave trade: that is better for you, if you only knew. Then, when the prayer has ended, disperse through the land, seek God's bounty, and remember God often, so that you may succeed.",
          reflection: "Gathering together, then leaving with a lighter soul.",
          tags: "#discoverislam #friday #jumua #prayer #mosque #community",
        },
      },
    },

    {
      id: "patience",
      category: "spiritualite",
      verse: {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        surah: "Al-Baqara",
        ref: "2:153",
      },
      i18n: {
        fr: {
          label: "La patience (sabr)",
          question: "Que veut dire « sabr », la patience en Islam ?",
          myth: "La patience, c'est subir sans rien faire",
          reality:
            "Le « sabr » n'est pas une résignation passive : c'est tenir bon, garder son calme et continuer à agir malgré l'épreuve.",
          points: [
            {
              t: "Tenir bon",
              b: "Le mot évoque la constance : ne pas s'effondrer, ne pas se laisser emporter, et avancer pas à pas.",
            },
            {
              t: "Avec la prière",
              b: "Le verset associe patience et prière comme deux appuis : un temps pour se poser et se recentrer.",
            },
          ],
          meaning: "Ô vous qui croyez ! Cherchez secours dans la patience et la prière. Dieu est avec ceux qui patientent.",
          reflection: "Patienter, c'est avancer sans se perdre.",
          tags: "#decouvrirlislam #patience #sabr #epreuve #priere #spiritualite",
        },
        en: {
          label: "Patience (sabr)",
          question: "What does “sabr”, patience, mean in Islam?",
          myth: "Patience means putting up with things and doing nothing",
          reality:
            "“Sabr” is not passive resignation: it means holding firm, staying calm and continuing to act despite hardship.",
          points: [
            {
              t: "Holding firm",
              b: "The word evokes steadiness: not collapsing, not being swept away, and moving forward step by step.",
            },
            {
              t: "With prayer",
              b: "The verse pairs patience and prayer as two supports: a time to pause and re-center.",
            },
          ],
          meaning: "O you who believe! Seek help through patience and prayer. God is with the patient.",
          reflection: "To be patient is to move forward without losing yourself.",
          tags: "#discoverislam #patience #sabr #hardship #prayer #spirituality",
        },
      },
    },

    {
      id: "gratitude",
      category: "spiritualite",
      verse: {
        arabic: "وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ لَعَلَّكُمْ تَشْكُرُونَ",
        surah: "An-Nahl",
        ref: "16:78",
      },
      i18n: {
        fr: {
          label: "La gratitude (shukr)",
          question: "Quelle place a la gratitude en Islam ?",
          reality:
            "« Alhamdulillah » (« louange à Dieu ») revient sans cesse dans la vie d'un musulman. C'est une manière de remarquer ce qu'on a reçu, même au quotidien.",
          points: [
            {
              t: "Un mot du quotidien",
              b: "On le dit après un repas, une bonne nouvelle, et même dans les moments difficiles, en gardant confiance.",
            },
            {
              t: "Voir ses dons",
              b: "Ouïe, vue, cœur : le verset invite à remarquer ce que l'on tient pour acquis.",
            },
          ],
          meaning:
            "Dieu vous a fait sortir du ventre de vos mères, ne sachant rien, et Il vous a donné l'ouïe, la vue et le cœur, afin que vous soyez reconnaissants.",
          reflection: "Remercier, c'est apprendre à voir ce qu'on a.",
          tags: "#decouvrirlislam #gratitude #shukr #alhamdulillah #coran #spiritualite",
        },
        en: {
          label: "Gratitude (shukr)",
          question: "What place does gratitude have in Islam?",
          reality:
            "“Alhamdulillah” (“praise be to God”) comes up constantly in a Muslim's life. It is a way of noticing what has been received, even in everyday moments.",
          points: [
            {
              t: "A word for daily life",
              b: "It is said after a meal, after good news, and even in hard times, while keeping trust.",
            },
            {
              t: "Seeing your gifts",
              b: "Hearing, sight, heart: the verse invites us to notice what we take for granted.",
            },
          ],
          meaning:
            "God brought you out of your mothers' wombs knowing nothing, and gave you hearing, sight and hearts, so that you may be grateful.",
          reflection: "Giving thanks means learning to see what you have.",
          tags: "#discoverislam #gratitude #shukr #alhamdulillah #quran #spirituality",
        },
      },
    },

    {
      id: "forgiveness",
      category: "spiritualite",
      verse: {
        arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ",
        surah: "Az-Zumar",
        ref: "39:53",
      },
      i18n: {
        fr: {
          label: "Le pardon de Dieu",
          question: "Dieu pardonne-t-il toujours ?",
          myth: "Dans l'Islam, Dieu est un juge sévère qui ne pardonne pas",
          reality:
            "Le Coran répète que la porte du repentir reste ouverte. Il invite à ne pas désespérer de la miséricorde de Dieu, quelles que soient les erreurs.",
          points: [
            {
              t: "Ne pas désespérer",
              b: "Le verset s'adresse à ceux qui se sont fait du tort à eux-mêmes : il leur demande de ne pas perdre espoir.",
            },
            {
              t: "Revenir sans intermédiaire",
              b: "Le repentir (tawba) se fait directement avec Dieu, sans passer par un prêtre ni par un rituel particulier.",
            },
          ],
          meaning:
            "Dis : « Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde de Dieu. Dieu pardonne tous les péchés. C'est Lui le Pardonneur, le Miséricordieux. »",
          reflection: "Il est toujours possible de revenir.",
          tags: "#decouvrirlislam #pardon #misericorde #repentir #tawba #coran",
        },
        en: {
          label: "God's forgiveness",
          question: "Does God always forgive?",
          myth: "In Islam, God is a harsh judge who does not forgive",
          reality:
            "The Quran repeats that the door of repentance stays open. It urges us not to despair of God's mercy, whatever our mistakes.",
          points: [
            {
              t: "Do not despair",
              b: "The verse speaks to those who have wronged themselves: it asks them not to lose hope.",
            },
            {
              t: "Returning, with no intermediary",
              b: "Repentance (tawba) is made directly to God, with no priest and no special ritual.",
            },
          ],
          meaning:
            "Say: “O My servants who have transgressed against themselves, do not despair of God's mercy. God forgives all sins. He is the Forgiving, the Merciful.”",
          reflection: "It is always possible to come back.",
          tags: "#discoverislam #forgiveness #mercy #repentance #tawba #quran",
        },
      },
    },

    {
      id: "peace-of-heart",
      category: "spiritualite",
      verse: {
        arabic: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        surah: "Ar-Ra'd",
        ref: "13:28",
      },
      i18n: {
        fr: {
          label: "Apaiser son cœur",
          question: "Comment les musulmans cherchent-ils la paix intérieure ?",
          reality:
            "Beaucoup de musulmans parlent du « dhikr », le souvenir de Dieu : prier, réciter, répéter des paroles de louange pour apaiser le cœur et l'esprit.",
          points: [
            {
              t: "Le dhikr",
              b: "Des formules simples comme « Subhan Allah » (gloire à Dieu) ou « Alhamdulillah » (louange à Dieu), répétées au fil de la journée.",
            },
            {
              t: "Une paix qui vient du cœur",
              b: "Le verset relie la tranquillité du cœur au souvenir de Dieu, plutôt qu'à la réussite extérieure.",
            },
          ],
          meaning:
            "Ceux qui ont cru et dont les cœurs se tranquillisent à l'évocation de Dieu. N'est-ce point par l'évocation de Dieu que les cœurs se tranquillisent ?",
          reflection: "Une respiration pour l'âme.",
          tags: "#decouvrirlislam #paix #dhikr #apaisement #coran #spiritualite",
        },
        en: {
          label: "Calming the heart",
          question: "How do Muslims look for inner peace?",
          reality:
            "Many Muslims speak of “dhikr”, the remembrance of God: praying, reciting, repeating words of praise to calm the heart and mind.",
          points: [
            {
              t: "Dhikr",
              b: "Simple phrases such as “Subhan Allah” (glory to God) or “Alhamdulillah” (praise be to God), repeated through the day.",
            },
            {
              t: "A peace that comes from the heart",
              b: "The verse links the heart's calm to remembering God, rather than to outward success.",
            },
          ],
          meaning:
            "Those who believe, and whose hearts find peace in the remembrance of God. Is it not in the remembrance of God that hearts find peace?",
          reflection: "A breath for the soul.",
          tags: "#discoverislam #peace #dhikr #calm #quran #spirituality",
        },
      },
    },

    {
      id: "humility",
      category: "spiritualite",
      verse: {
        arabic: "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا",
        surah: "Al-Furqan",
        ref: "25:63",
      },
      i18n: {
        fr: {
          label: "Humilité et calme",
          question: "Quel caractère le Coran propose-t-il aux croyants ?",
          reality:
            "Le Coran décrit les serviteurs de Dieu comme des gens qui marchent avec humilité et répondent à l'agressivité par un mot de paix.",
          points: [
            {
              t: "Une démarche humble",
              b: "« Marcher sur terre avec humilité » : sans arrogance, sans chercher à écraser les autres.",
            },
            {
              t: "Répondre par la paix",
              b: "Face à une provocation, la réponse proposée est « paix » : ne pas entrer dans la dispute.",
            },
          ],
          meaning:
            "Les serviteurs du Tout Miséricordieux sont ceux qui marchent humblement sur terre et qui, lorsque les ignorants s'adressent à eux, disent : « Paix ! »",
          reflection: "La vraie force est tranquille.",
          tags: "#decouvrirlislam #humilite #paix #caractere #coran #valeurs",
        },
        en: {
          label: "Humility and calm",
          question: "What kind of character does the Quran describe for believers?",
          reality:
            "The Quran describes God's servants as people who walk humbly and answer aggression with a word of peace.",
          points: [
            {
              t: "A humble walk",
              b: "“Walking on the earth humbly”: without arrogance, without trying to put others down.",
            },
            {
              t: "Answering with peace",
              b: "Faced with provocation, the reply suggested is “peace”: not getting drawn into the quarrel.",
            },
          ],
          meaning:
            "The servants of the Most Merciful are those who walk humbly on the earth, and when the ignorant address them, they say: “Peace!”",
          reflection: "True strength is quiet.",
          tags: "#discoverislam #humility #peace #character #quran #values",
        },
      },
    },

    {
      id: "anger",
      category: "spiritualite",
      verse: {
        arabic: "الَّذِينَ يُنفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
        surah: "Al-Imran",
        ref: "3:134",
      },
      i18n: {
        fr: {
          label: "Maîtriser sa colère",
          question: "Que dit l'Islam de la colère ?",
          reality:
            "Ressentir de la colère est humain. Le Coran loue ceux qui savent la retenir et pardonner : la vraie force est la maîtrise de soi.",
          points: [
            {
              t: "Retenir sa colère",
              b: "Le verset salue celui qui contient sa colère au lieu de la laisser déborder sur les autres.",
            },
            {
              t: "Pardonner ensuite",
              b: "Il associe la maîtrise de soi au pardon et à la générosité : trois qualités qui vont ensemble.",
            },
          ],
          meaning:
            "Ceux qui dépensent dans l'aisance comme dans la difficulté, qui dominent leur colère et pardonnent aux gens. Dieu aime ceux qui font le bien.",
          reflection: "Se maîtriser, c'est déjà gagner.",
          tags: "#decouvrirlislam #colere #maitrise #pardon #coran #valeurs",
        },
        en: {
          label: "Controlling anger",
          question: "What does Islam say about anger?",
          reality:
            "Feeling anger is human. The Quran praises those who can hold it back and forgive: real strength is self-control.",
          points: [
            {
              t: "Holding back anger",
              b: "The verse honors those who contain their anger instead of letting it spill onto others.",
            },
            {
              t: "Forgiving afterwards",
              b: "It links self-control with forgiveness and generosity: three qualities that go together.",
            },
          ],
          meaning:
            "Those who spend in ease and in hardship, who restrain their anger and pardon people. God loves those who do good.",
          reflection: "Mastering yourself is already a victory.",
          tags: "#discoverislam #anger #selfcontrol #forgiveness #quran #values",
        },
      },
    },

    {
      id: "good-for-bad",
      category: "spiritualite",
      verse: {
        arabic: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ",
        surah: "Fussilat",
        ref: "41:34",
      },
      i18n: {
        fr: {
          label: "Répondre au mal par le bien",
          question: "Comment réagir quand quelqu'un nous blesse ?",
          reality:
            "Le Coran propose une voie plus exigeante que la riposte : répondre au mal par le bien, et laisser la bonté désarmer l'hostilité.",
          points: [
            {
              t: "Désarmer par la bonté",
              b: "Le verset promet que cette attitude peut transformer une hostilité en véritable amitié.",
            },
            {
              t: "Un chemin exigeant",
              b: "Le verset suivant précise que cette qualité n'est donnée qu'à ceux qui patientent.",
            },
          ],
          meaning:
            "La bonne action et la mauvaise ne sont pas égales. Repousse le mal par ce qui est meilleur : et voilà que celui avec qui tu avais une inimitié devient comme un ami chaleureux.",
          reflection: "La bonté peut désarmer ce que la colère ne résout pas.",
          tags: "#decouvrirlislam #bonte #pardon #paix #coran #valeurs",
        },
        en: {
          label: "Answering bad with good",
          question: "How should we react when someone hurts us?",
          reality:
            "The Quran proposes a path more demanding than retaliation: answering wrong with good, and letting kindness disarm hostility.",
          points: [
            {
              t: "Disarming through kindness",
              b: "The verse promises that this attitude can turn hostility into real friendship.",
            },
            {
              t: "A demanding path",
              b: "The next verse adds that this quality is only given to those who are patient.",
            },
          ],
          meaning:
            "Good and evil are not equal. Repel evil with what is better: then the one between whom and you there was enmity will become like a close friend.",
          reflection: "Kindness can disarm what anger cannot solve.",
          tags: "#discoverislam #kindness #forgiveness #peace #quran #values",
        },
      },
    },

    {
      id: "environment",
      category: "spiritualite",
      verse: {
        arabic: "وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا وَادْعُوهُ خَوْفًا وَطَمَعًا إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ",
        surah: "Al-A'raf",
        ref: "7:56",
      },
      i18n: {
        fr: {
          label: "Prendre soin de la Terre",
          question: "Que dit l'Islam de l'environnement ?",
          reality:
            "Le Coran présente l'être humain comme un gardien (« khalifa ») de la Terre et demande de ne pas y semer la corruption ni de gaspiller.",
          points: [
            {
              t: "Gardien de la Terre",
              b: "L'être humain est placé sur terre comme « khalifa », un responsable qui doit en prendre soin (2:30).",
            },
            {
              t: "Ni excès ni gaspillage",
              b: "« Mangez et buvez, mais ne gaspillez pas » (7:31) : la sobriété est une valeur.",
            },
          ],
          meaning:
            "Ne semez pas la corruption sur terre après qu'elle a été remise en ordre. Invoquez-Le avec crainte et espoir : la miséricorde de Dieu est proche de ceux qui font le bien.",
          reflection: "La Terre est une confiance, pas une propriété.",
          tags: "#decouvrirlislam #environnement #nature #ecologie #coran #responsabilite",
        },
        en: {
          label: "Caring for the Earth",
          question: "What does Islam say about the environment?",
          reality:
            "The Quran presents human beings as stewards (“khalifa”) of the Earth and asks us not to spread corruption on it or to waste.",
          points: [
            {
              t: "Stewards of the Earth",
              b: "Humans are placed on earth as “khalifa”, a responsible caretaker who must look after it (2:30).",
            },
            {
              t: "Neither excess nor waste",
              b: "“Eat and drink, but do not waste” (7:31): moderation is a value.",
            },
          ],
          meaning:
            "Do not spread corruption on earth after it has been set in order. Call upon Him with fear and hope: God's mercy is close to those who do good.",
          reflection: "The Earth is a trust, not a possession.",
          tags: "#discoverislam #environment #nature #ecology #quran #responsibility",
        },
      },
    },

    {
      id: "marriage",
      category: "spiritualite",
      verse: {
        arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
        surah: "Ar-Rum",
        ref: "30:21",
      },
      i18n: {
        fr: {
          label: "Amour et mariage",
          question: "Comment le Coran parle-t-il du couple ?",
          myth: "Le mariage en Islam n'est qu'un contrat froid",
          reality:
            "Le mariage est bien un contrat, mais le Coran lui donne une dimension d'affection (« mawadda ») et de miséricorde (« rahma ») : un lieu où l'on trouve le repos.",
          points: [
            {
              t: "Affection et miséricorde",
              b: "Le verset parle d'affection et de miséricorde « mises » entre les époux, comme un signe de Dieu.",
            },
            {
              t: "Un foyer apaisant",
              b: "Le mot traduit par « trouver le repos » vient de la même famille que « sakina », la tranquillité.",
            },
          ],
          meaning:
            "Et parmi Ses signes : Il a créé pour vous, de vous-mêmes, des épouses pour que vous trouviez le repos auprès d'elles, et Il a mis entre vous de l'affection et de la miséricorde. Il y a en cela des signes pour des gens qui réfléchissent.",
          reflection: "Un foyer, c'est d'abord de la douceur.",
          tags: "#decouvrirlislam #mariage #amour #famille #misericorde #coran",
        },
        en: {
          label: "Love and marriage",
          question: "How does the Quran speak about couples?",
          myth: "Marriage in Islam is just a cold contract",
          reality:
            "Marriage is indeed a contract, but the Quran gives it a dimension of affection (“mawadda”) and mercy (“rahma”): a place where one finds rest.",
          points: [
            {
              t: "Affection and mercy",
              b: "The verse speaks of affection and mercy “placed” between spouses, as a sign of God.",
            },
            {
              t: "A calming home",
              b: "The word translated as “find rest” belongs to the same family as “sakina”, tranquility.",
            },
          ],
          meaning:
            "And among His signs is that He created for you spouses from among yourselves, that you may find rest in them, and He placed between you affection and mercy. In that are signs for people who reflect.",
          reflection: "A home begins with gentleness.",
          tags: "#discoverislam #marriage #love #family #mercy #quran",
        },
      },
    },

    {
      id: "orphans",
      category: "spiritualite",
      verse: {
        arabic: "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ",
        surah: "Ad-Duha",
        ref: "93:9-10",
      },
      i18n: {
        fr: {
          label: "Prendre soin des plus fragiles",
          question: "Que dit le Coran des orphelins et des personnes en difficulté ?",
          reality:
            "Le Coran revient souvent sur la protection des orphelins et des personnes dans le besoin. Le prophète Muhammad avait lui-même perdu ses parents enfant.",
          points: [
            {
              t: "Ne pas maltraiter l'orphelin",
              b: "Ces versets s'adressent d'abord au Prophète, lui-même orphelin : il lui est demandé de ne pas rudoyer l'orphelin.",
            },
            {
              t: "Ne pas repousser celui qui demande",
              b: "Qui sollicite une aide mérite d'être traité avec respect, pas avec mépris.",
            },
          ],
          meaning: "Quant à l'orphelin, ne le maltraite pas. Quant au demandeur, ne le repousse pas.",
          reflection: "La dignité de chacun se mesure à la manière dont on traite les plus fragiles.",
          tags: "#decouvrirlislam #orphelins #solidarite #dignite #coran #compassion",
        },
        en: {
          label: "Caring for the most vulnerable",
          question: "What does the Quran say about orphans and people in need?",
          reality:
            "The Quran often returns to the protection of orphans and people in need. The Prophet Muhammad himself lost his parents as a child.",
          points: [
            {
              t: "Do not mistreat the orphan",
              b: "These verses first address the Prophet, himself an orphan: he is asked not to be harsh with the orphan.",
            },
            {
              t: "Do not turn away the one who asks",
              b: "Someone who asks for help deserves to be treated with respect, not scorn.",
            },
          ],
          meaning: "As for the orphan, do not oppress him. As for the one who asks, do not turn him away.",
          reflection: "A society is measured by how it treats its most vulnerable.",
          tags: "#discoverislam #orphans #solidarity #dignity #quran #compassion",
        },
      },
    },

    {
      id: "time",
      category: "spiritualite",
      verse: {
        arabic: "وَالْعَصْرِ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
        surah: "Al-Asr",
        ref: "103:1-3",
      },
      i18n: {
        fr: {
          label: "Le temps",
          question: "Que dit le Coran du temps qui passe ?",
          reality:
            "Al-Asr, l'une des plus courtes sourates, résume en trois versets comment ne pas « perdre » son temps : foi, bonnes actions, vérité et patience partagées.",
          points: [
            {
              t: "Un serment par le temps",
              b: "Le Coran jure « par le temps » (al-asr) pour souligner combien il est précieux.",
            },
            {
              t: "Quatre qualités",
              b: "Croire, bien agir, se conseiller la vérité, se soutenir dans la patience : des valeurs vécues à plusieurs.",
            },
          ],
          meaning:
            "Par le temps ! L'homme est certes en perte, sauf ceux qui croient, font de bonnes œuvres, s'exhortent mutuellement à la vérité et s'exhortent mutuellement à la patience.",
          reflection: "Le temps est un trésor qu'on ne rattrape pas.",
          tags: "#decouvrirlislam #temps #sens #valeurs #coran #reflexion",
        },
        en: {
          label: "Time",
          question: "What does the Quran say about the passing of time?",
          reality:
            "Al-Asr, one of the shortest chapters, sums up in three verses how not to “lose” your time: faith, good deeds, and truth and patience shared with others.",
          points: [
            {
              t: "An oath by time",
              b: "The Quran swears “by time” (al-asr) to underline how precious it is.",
            },
            {
              t: "Four qualities",
              b: "Believing, doing good, advising each other toward truth, supporting each other in patience: values lived together.",
            },
          ],
          meaning:
            "By time! Mankind is truly in loss, except those who believe, do good deeds, and urge one another to truth and urge one another to patience.",
          reflection: "Time is a treasure that cannot be recovered.",
          tags: "#discoverislam #time #meaning #values #quran #reflection",
        },
      },
    },

    {
      id: "grief",
      category: "spiritualite",
      sensitive: true,
      verse: {
        arabic: "الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
        surah: "Al-Baqara",
        ref: "2:156",
      },
      i18n: {
        fr: {
          label: "Face au deuil",
          question: "Comment les musulmans vivent-ils la perte d'un proche ?",
          reality:
            "Face au deuil, les musulmans disent « Inna lillahi wa inna ilayhi raji'un ». La phrase exprime la confiance en Dieu ; elle n'interdit ni la tristesse ni les larmes.",
          points: [
            {
              t: "Une phrase de réconfort",
              b: "On la dit à l'annonce d'un décès, mais aussi dans d'autres épreuves : elle rappelle que tout est confié à Dieu.",
            },
            {
              t: "Pleurer est humain",
              b: "Pleurer un proche n'est pas un manque de foi : la tristesse fait partie de l'expérience humaine, et la communauté soutient la famille endeuillée.",
            },
          ],
          meaning: "Ceux qui, lorsqu'un malheur les atteint, disent : « Nous appartenons à Dieu, et c'est vers Lui que nous retournons. »",
          reflection: "La foi n'empêche pas de pleurer ; elle aide à traverser.",
          tags: "#decouvrirlislam #deuil #consolation #foi #coran #esperance",
        },
        en: {
          label: "Facing grief",
          question: "How do Muslims go through the loss of a loved one?",
          reality:
            "Facing loss, Muslims say “Inna lillahi wa inna ilayhi raji'un”. The phrase expresses trust in God; it does not forbid sadness or tears.",
          points: [
            {
              t: "A phrase of comfort",
              b: "It is said at the news of a death, and in other trials too: it recalls that everything is entrusted to God.",
            },
            {
              t: "Crying is human",
              b: "Mourning a loved one is not a lack of faith: sadness is part of human experience, and the community supports the bereaved family.",
            },
          ],
          meaning: "Those who, when a misfortune strikes them, say: “We belong to God, and to Him we shall return.”",
          reflection: "Faith does not stop tears; it helps carry us through.",
          tags: "#discoverislam #grief #comfort #faith #quran #hope",
        },
      },
    },

    {
      id: "creation",
      category: "spiritualite",
      verse: {
        arabic: "أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ",
        surah: "Al-Ghashiya",
        ref: "88:17-20",
      },
      i18n: {
        fr: {
          label: "Regarder la création",
          question: "Pourquoi le Coran invite-t-il à observer la nature ?",
          reality:
            "Le Coran invite souvent à regarder le ciel, la terre et les êtres vivants. Observer est une façon de réfléchir et de se rapprocher de Dieu.",
          points: [
            {
              t: "Observer pour comprendre",
              b: "Les questions du verset invitent à ouvrir les yeux et à s'émerveiller de ce qui nous entoure.",
            },
            {
              t: "Du proche au lointain",
              b: "Le regard va d'un animal familier jusqu'au ciel, aux montagnes puis à toute la terre.",
            },
          ],
          meaning:
            "Ne regardent-ils donc pas les chameaux, comment ils ont été créés ? Et le ciel, comment il a été élevé ? Et les montagnes, comment elles ont été dressées ? Et la terre, comment elle a été étendue ?",
          reflection: "S'émerveiller est déjà une forme de prière.",
          tags: "#decouvrirlislam #nature #creation #contemplation #coran #emerveillement",
        },
        en: {
          label: "Looking at creation",
          question: "Why does the Quran invite us to observe nature?",
          reality:
            "The Quran often invites us to look at the sky, the earth and living beings. Observing is a way to reflect and to draw closer to God.",
          points: [
            {
              t: "Observing to understand",
              b: "The verse's questions invite us to open our eyes and marvel at what surrounds us.",
            },
            {
              t: "From near to far",
              b: "The gaze moves from a familiar animal to the sky, the mountains and then the whole earth.",
            },
          ],
          meaning:
            "Do they not look at the camels, how they were created? And at the sky, how it was raised? And at the mountains, how they were set up? And at the earth, how it was spread out?",
          reflection: "Wonder is already a form of prayer.",
          tags: "#discoverislam #nature #creation #contemplation #quran #wonder",
        },
      },
    },

    {
      id: "accountability",
      category: "bases",
      sensitive: true,
      verse: {
        arabic: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ",
        surah: "Az-Zalzala",
        ref: "99:7-8",
      },
      i18n: {
        fr: {
          label: "La vie après la mort",
          question: "Que croient les musulmans sur la vie après la mort ?",
          reality:
            "Les musulmans croient à une vie après la mort et à un jugement juste : chaque action est prise en compte, même la plus petite. La miséricorde de Dieu reste immense.",
          points: [
            {
              t: "Une justice sans oubli",
              b: "Aucun bien, même minuscule, n'est perdu : c'est un encouragement à faire de petits gestes de bonté.",
            },
            {
              t: "Une miséricorde plus vaste",
              b: "Le Coran dit aussi que la miséricorde de Dieu « embrasse toute chose » (7:156).",
            },
          ],
          meaning:
            "Quiconque aura fait un bien, fût-ce du poids d'un atome, le verra. Et quiconque aura fait un mal, fût-ce du poids d'un atome, le verra.",
          reflection: "Aucun geste de bonté n'est trop petit.",
          tags: "#decouvrirlislam #audela #justice #misericorde #coran #espoir",
        },
        en: {
          label: "Life after death",
          question: "What do Muslims believe about life after death?",
          reality:
            "Muslims believe in life after death and a just judgment: every action counts, even the smallest. God's mercy remains immense.",
          points: [
            {
              t: "Justice with nothing forgotten",
              b: "No good, however tiny, is lost: it is an encouragement to small gestures of kindness.",
            },
            {
              t: "A wider mercy",
              b: "The Quran also says that God's mercy “encompasses all things” (7:156).",
            },
          ],
          meaning:
            "Whoever does an atom's weight of good will see it. And whoever does an atom's weight of evil will see it.",
          reflection: "No act of kindness is too small.",
          tags: "#discoverislam #afterlife #justice #mercy #quran #hope",
        },
      },
    },

    {
      id: "dua",
      category: "spiritualite",
      verse: {
        arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ",
        surah: "Al-Imran",
        ref: "3:8",
      },
      i18n: {
        fr: {
          label: "La prière personnelle (dou'a)",
          question: "Les musulmans peuvent-ils parler à Dieu avec leurs propres mots ?",
          reality:
            "Oui. En plus de la prière rituelle, la « dou'a » est une invocation libre, dans n'importe quelle langue et à n'importe quel moment.",
          points: [
            {
              t: "Dans sa propre langue",
              b: "Pas besoin de formule : on peut demander, remercier ou se confier avec ses propres mots.",
            },
            {
              t: "Des demandes du Coran",
              b: "Le Coran contient aussi des invocations, comme celle-ci, qui demande la guidance et la miséricorde.",
            },
          ],
          meaning:
            "Notre Seigneur, ne laisse pas dévier nos cœurs après que Tu nous as guidés, et accorde-nous de Ta part une miséricorde. C'est Toi le Grand Donateur.",
          reflection: "Parler à Dieu comme on parle à quelqu'un de proche.",
          tags: "#decouvrirlislam #doua #invocation #priere #coran #spiritualite",
        },
        en: {
          label: "Personal prayer (du'a)",
          question: "Can Muslims talk to God in their own words?",
          reality:
            "Yes. Besides the ritual prayer, “du'a” is a free invocation, in any language and at any moment.",
          points: [
            {
              t: "In your own language",
              b: "No formula is needed: you can ask, give thanks or confide in your own words.",
            },
            {
              t: "Requests from the Quran",
              b: "The Quran also contains invocations, like this one, asking for guidance and mercy.",
            },
          ],
          meaning:
            "Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself. You are the Ever-Giving.",
          reflection: "Speaking to God as one speaks to someone close.",
          tags: "#discoverislam #dua #invocation #prayer #quran #spirituality",
        },
      },
    },

    {
      id: "all-prophets",
      category: "prophetes",
      verse: {
        arabic: "قُولُوا آمَنَّا بِاللَّهِ وَمَا أُنزِلَ إِلَيْنَا وَمَا أُنزِلَ إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطِ وَمَا أُوتِيَ مُوسَىٰ وَعِيسَىٰ وَمَا أُوتِيَ النَّبِيُّونَ مِن رَّبِّهِمْ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّنْهُمْ وَنَحْنُ لَهُ مُسْلِمُونَ",
        surah: "Al-Baqara",
        ref: "2:136",
      },
      i18n: {
        fr: {
          label: "Tous les prophètes",
          question: "Les musulmans croient-ils aux prophètes des autres religions ?",
          myth: "Les musulmans rejettent les prophètes des autres religions",
          reality:
            "Le Coran demande de croire en tous les prophètes sans les séparer : Abraham, Moïse, Jésus et d'autres. Pour les musulmans, tous ont apporté un même message essentiel : un Dieu unique.",
          points: [
            {
              t: "25 prophètes nommés",
              b: "Le Coran en cite 25 par leur nom, dont Adam, Noé, Abraham, Moïse et Jésus.",
            },
            {
              t: "Sans distinction",
              b: "Un musulman ne fait pas de différence entre les prophètes : il les respecte tous.",
            },
          ],
          meaning:
            "Dites : « Nous croyons en Dieu, à ce qui nous a été révélé, à ce qui a été révélé à Abraham, Ismaël, Isaac, Jacob et aux tribus, à ce qui a été donné à Moïse et à Jésus, et à ce qui a été donné aux prophètes de la part de leur Seigneur : nous ne faisons de différence entre aucun d'eux, et c'est à Lui que nous nous soumettons. »",
          reflection: "Un même message, porté par de nombreux messagers.",
          tags: "#decouvrirlislam #prophetes #unicite #respect #coran #dialogue",
        },
        en: {
          label: "All the prophets",
          question: "Do Muslims believe in the prophets of other religions?",
          myth: "Muslims reject the prophets of other religions",
          reality:
            "The Quran asks believers to believe in all the prophets without separating them: Abraham, Moses, Jesus and others. For Muslims, all of them brought one essential message: one God.",
          points: [
            {
              t: "25 prophets named",
              b: "The Quran names 25 of them, including Adam, Noah, Abraham, Moses and Jesus.",
            },
            {
              t: "No distinction",
              b: "A Muslim makes no difference between the prophets: he or she respects them all.",
            },
          ],
          meaning:
            "Say: “We believe in God, and in what was revealed to us, and what was revealed to Abraham, Ishmael, Isaac, Jacob and the tribes, and what was given to Moses and Jesus, and what was given to the prophets from their Lord. We make no distinction between any of them, and to Him we submit.”",
          reflection: "One message, carried by many messengers.",
          tags: "#discoverislam #prophets #oneness #respect #quran #dialogue",
        },
      },
    },
  ],
};
