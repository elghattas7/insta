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
    },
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
  ],
};
