/*
 * NoorStudio — traductions du générateur pour les 24 autres langues disponibles (avec topics.js fr/en = 26 langues au total).
 */
(() => {
  const T = window.STUDIO_TOPICS;
  if (!T) return;
  const UI = {
  "es": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "Corán · Sura {surah} ({ref})",
    "coverBadge": "DESCUBRIR EL ISLAM",
    "questionBadge": "PREGUNTA FRECUENTE",
    "mythBadge": "MITO VS REALIDAD",
    "answerBadge": "LA RESPUESTA BREVE",
    "answerTitle": "En pocas palabras",
    "explainBadge": "EN PALABRAS SENCILLAS",
    "verseBadge": "UN VERSÍCULO PARA REFLEXIONAR",
    "closingBadge": "¿Y TÚ?",
    "closingTitle": "¿Alguna duda? Hablemos.",
    "closingBody": "Esta publicación es una invitación a descubrir, nunca a imponer. Escríbeme por mensaje privado: toda pregunta sincera es bienvenida.",
    "coverBody": "Dejemos los clichés a un lado un momento: aquí tienes lo esencial, explicado con sencillez.",
    "swipe": "Desliza hacia la izquierda →",
    "coverTitleFree": "{topic}: lo esencial en unas diapositivas",
    "freeHook": "{topic}: hablemos de ello con sencillez.",
    "freeVerseTitle": "Un versículo para reflexionar",
    "placeholderMessage": "[Por completar: explica con sencillez, sin tecnicismos, en 2 o 3 frases.]",
    "placeholderSource": "[Añade una fuente verificada]",
    "script": {
      "hook": "Gancho",
      "myth": "Lo que se suele decir",
      "reality": "En realidad",
      "verse": "El versículo",
      "open": "Cierre"
    },
    "scriptOpening": "¿Tienes alguna pregunta sobre este tema? Escríbela en los comentarios.",
    "scriptRef": "Tema: {label} · Enfoque respetuoso",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Verifica cada versículo y su traducción en un Mushaf o fuente de referencia antes de publicar."
  },
  "pt": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "Alcorão · Surata {surah} ({ref})",
    "coverBadge": "DESCOBRIR O ISLÃ",
    "questionBadge": "PERGUNTA FREQUENTE",
    "mythBadge": "MITO VS REALIDADE",
    "answerBadge": "A RESPOSTA EM RESUMO",
    "answerTitle": "Em poucas palavras",
    "explainBadge": "EM PALAVRAS SIMPLES",
    "verseBadge": "UM VERSÍCULO PARA REFLETIR",
    "closingBadge": "E VOCÊ?",
    "closingTitle": "Alguma dúvida? Vamos conversar.",
    "closingBody": "Este conteúdo é um convite para conhecer, nunca para impor. Mande uma mensagem privada: toda pergunta sincera é bem-vinda.",
    "coverBody": "Vamos deixar os clichês de lado por um instante: aqui está o essencial, de forma simples.",
    "swipe": "Deslize para a esquerda →",
    "coverTitleFree": "{topic}: o essencial em alguns slides",
    "freeHook": "{topic}: vamos falar sobre isso com simplicidade.",
    "freeVerseTitle": "Um versículo para refletir",
    "placeholderMessage": "[Para completar: explique de forma simples, sem jargões, em 2 ou 3 frases.]",
    "placeholderSource": "[Adicione uma fonte verificada]",
    "script": {
      "hook": "Gancho",
      "myth": "O que costumam dizer",
      "reality": "Na realidade",
      "verse": "O versículo",
      "open": "Fechamento"
    },
    "scriptOpening": "Tem alguma pergunta sobre este tema? Escreva nos comentários.",
    "scriptRef": "Tema: {label} · Abordagem acolhedora e respeitosa",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Confira o texto e a tradução do sentido em um Alcorão de referência antes de publicar."
  },
  "zh": {
    "q": [
      "“",
      "”"
    ],
    "colon": "：",
    "quranSource": "《古兰经》· {surah} ({ref})",
    "coverBadge": "认识伊斯兰",
    "questionBadge": "常见疑问",
    "mythBadge": "误解 vs 真相",
    "answerBadge": "简短回答",
    "answerTitle": "几句话看懂",
    "explainBadge": "用简单的话说",
    "verseBadge": "值得思考的经文",
    "closingBadge": "你呢？",
    "closingTitle": "有疑问吗？欢迎聊聊。",
    "closingBody": "这篇内容是一份了解与交流的邀请，而不是为了说服谁。欢迎私信我：任何真诚的问题都很受欢迎。",
    "coverBody": "先放下刻板印象：这里用简单的方式，为你介绍最核心的内容。",
    "swipe": "向左滑动 →",
    "coverTitleFree": "{topic}：几张卡片看懂核心",
    "freeHook": "{topic}：我们简单聊聊。",
    "freeVerseTitle": "值得思考的经文",
    "placeholderMessage": "[待补充：请用2-3句通俗易懂的话简单说明，避免专业术语。]",
    "placeholderSource": "[请添加已核实的出处]",
    "script": {
      "hook": "开场",
      "myth": "人们常听到的说法",
      "reality": "实际情况",
      "verse": "经文",
      "open": "结尾"
    },
    "scriptOpening": "你对这个话题有什么疑问吗？欢迎写在评论区。",
    "scriptRef": "主题：{label} · 友善与尊重的视角",
    "scriptTitle": "短视频：{label}",
    "refTranslationNote": "经文意译，发布前请核对"
  },
  "hi": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "क़ुरआन · सूरह {surah} ({ref})",
    "coverBadge": "इस्लाम को जानें",
    "questionBadge": "आम सवाल",
    "mythBadge": "भ्रम बनाम सच्चाई",
    "answerBadge": "संक्षिप्त उत्तर",
    "answerTitle": "कुछ शब्दों में",
    "explainBadge": "सरल शब्दों में",
    "verseBadge": "चिंतन के लिए एक आयत",
    "closingBadge": "और आप?",
    "closingTitle": "कोई सवाल है? आइए बात करें।",
    "closingBody": "यह सामग्री समझने का एक निमंत्रण है, किसी पर कुछ थोपने के लिए नहीं। मुझे निजी संदेश भेजें: हर सच्चे सवाल का स्वागत है।",
    "coverBody": "कुछ पल के लिए पुरानी धारणाओं को अलग रखें: यहाँ सरल शब्दों में मुख्य बात है।",
    "swipe": "बाईं ओर स्वाइप करें →",
    "coverTitleFree": "{topic}: कुछ स्लाइड्स में मुख्य बातें",
    "freeHook": "{topic}: आइए इसे सरलता से समझें।",
    "freeVerseTitle": "चिंतन के लिए एक आयत",
    "placeholderMessage": "[पूरा करें: बिना कठिन शब्दों के 2–3 वाक्यों में सरलता से समझाएँ।]",
    "placeholderSource": "[कोई प्रमाणित स्रोत जोड़ें]",
    "script": {
      "hook": "शुरुआत",
      "myth": "अक्सर क्या सुना जाता है",
      "reality": "असल में",
      "verse": "आयत",
      "open": "समापन"
    },
    "scriptOpening": "क्या इस विषय पर आपका कोई सवाल है? टिप्पणी में लिखें।",
    "scriptRef": "विषय: {label} · विनम्र और सम्मानजनक दृष्टिकोण",
    "scriptTitle": "रील: {label}",
    "refTranslationNote": "अर्थ का अनुवाद — प्रकाशित करने से पहले जाँच लें"
  },
  "bn": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "কুরআন · সূরা {surah} ({ref})",
    "coverBadge": "ইসলামকে জানুন",
    "questionBadge": "সাধারণ প্রশ্ন",
    "mythBadge": "ভুল ধারণা বনাম বাস্তবতা",
    "answerBadge": "সংক্ষিপ্ত উত্তর",
    "answerTitle": "কয়েকটি কথায়",
    "explainBadge": "সহজ ভাষায়",
    "verseBadge": "চিন্তার জন্য একটি আয়াত",
    "closingBadge": "আর আপনি?",
    "closingTitle": "কোনো প্রশ্ন আছে? চলুন কথা বলি।",
    "closingBody": "এই পোস্টটি জানার একটি আমন্ত্রণ, কাউকে জোর করার জন্য নয়। আমাকে ব্যক্তিগতভাবে মেসেজ করতে পারেন: যেকোনো সৎ প্রশ্নই স্বাগতম।",
    "coverBody": "কিছুক্ষণের জন্য প্রচলিত ধারণাগুলো পাশে রাখুন: এখানে মূল কথাগুলো সহজভাবে তুলে ধরা হলো।",
    "swipe": "বামে সোয়াইপ করুন →",
    "coverTitleFree": "{topic}: কয়েকটি স্লাইডে মূল কথা",
    "freeHook": "{topic}: চলুন সহজভাবে কথা বলি।",
    "freeVerseTitle": "চিন্তার জন্য একটি আয়াত",
    "placeholderMessage": "[সম্পূর্ণ করুন: জটিল শব্দ ছাড়া, ২–৩টি সহজ বাক্যে বুঝিয়ে লিখুন।]",
    "placeholderSource": "[একটি যাচাইকৃত সূত্র যোগ করুন]",
    "script": {
      "hook": "শুরু",
      "myth": "মানুষ যা প্রায়ই বলে",
      "reality": "প্রকৃত বাস্তবতা",
      "verse": "আয়াত",
      "open": "সমাপ্তি"
    },
    "scriptOpening": "এ বিষয়ে আপনার কোনো প্রশ্ন আছে? কমেন্টে লিখে জানান।",
    "scriptRef": "বিষয়: {label} · সহানুভূতিশীল ও সম্মানজনক দৃষ্টিভঙ্গি",
    "scriptTitle": "রিল: {label}",
    "refTranslationNote": "অর্থের অনুবাদ, প্রকাশের আগে যাচাই করে নিন"
  },
  "ru": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "Коран · Сура {surah} ({ref})",
    "coverBadge": "ОТКРЫТЬ ИСЛАМ",
    "questionBadge": "ЧАСТЫЙ ВОПРОС",
    "mythBadge": "МИФ И РЕАЛЬНОСТЬ",
    "answerBadge": "КОРОТКИЙ ОТВЕТ",
    "answerTitle": "В нескольких словах",
    "explainBadge": "ПРОСТЫМИ СЛОВАМИ",
    "verseBadge": "АЯТ ДЛЯ РАЗМЫШЛЕНИЯ",
    "closingBadge": "А ВЫ?",
    "closingTitle": "Есть вопрос? Поговорим.",
    "closingBody": "Этот пост — приглашение узнать больше, а не навязать мнение. Напишите в личные сообщения: любой искренний вопрос приветствуется.",
    "coverBody": "Отложим стереотипы на минуту: вот главное простыми словами.",
    "swipe": "Листайте влево →",
    "coverTitleFree": "{topic}: главное в нескольких слайдах",
    "freeHook": "{topic}: поговорим об этом просто.",
    "freeVerseTitle": "Аят для размышления",
    "placeholderMessage": "[Заполнить: объясните просто, без сложных терминов, в 2–3 предложениях.]",
    "placeholderSource": "[Добавьте проверенный источник]",
    "script": {
      "hook": "Зацепка",
      "myth": "Что часто говорят",
      "reality": "На самом деле",
      "verse": "Аят",
      "open": "Открытый финал"
    },
    "scriptOpening": "Есть вопрос по этой теме? Напишите в комментариях.",
    "scriptRef": "Тема: {label} · Доброжелательный подход",
    "scriptTitle": "Reels: {label}",
    "refTranslationNote": "Смысловой перевод — сверить перед публикацией"
  },
  "ur": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "قرآن · سورۃ {surah} ({ref})",
    "coverBadge": "اسلام کو جانیں",
    "questionBadge": "عام سوال",
    "mythBadge": "غلط فہمی بمقابلہ حقیقت",
    "answerBadge": "مختصر جواب",
    "answerTitle": "چند الفاظ میں",
    "explainBadge": "آسان زبان میں",
    "verseBadge": "غور و فکر کے لیے ایک آیت",
    "closingBadge": "اور آپ؟",
    "closingTitle": "کوئی سوال ہے؟ آئیے بات کریں۔",
    "closingBody": "یہ پیغام جاننے کی دعوت ہے، زبردستی قائل کرنے کی نہیں۔ نجی پیغام بھیجیں: ہر سچا سوال خوش آمدید ہے۔",
    "coverBody": "چند لمحوں کے لیے سنی سنائی باتیں ایک طرف رکھیں: یہ ہے اصل بات، سادہ انداز میں۔",
    "swipe": "← بائیں طرف سوائپ کریں",
    "coverTitleFree": "{topic}: چند سلائیڈز میں اصل خلاصہ",
    "freeHook": "{topic}: آئیے اس پر سادگی سے بات کریں۔",
    "freeVerseTitle": "غور و فکر کے لیے ایک آیت",
    "placeholderMessage": "[مکمل کریں: بغیر مشکل اصطلاحات کے 2 سے 3 جملوں میں سادہ وضاحت لکھیں۔]",
    "placeholderSource": "[کوئی مصدقہ حوالہ شامل کریں]",
    "script": {
      "hook": "آغاز",
      "myth": "اکثر کیا سنا جاتا ہے",
      "reality": "حقیقت میں",
      "verse": "آیت",
      "open": "اختتامی دعوت"
    },
    "scriptOpening": "اس موضوع پر کوئی سوال ہے؟ کمنٹس میں لکھیں۔",
    "scriptRef": "موضوع: {label} · نرم اور باوقار انداز",
    "scriptTitle": "ریل: {label}",
    "refTranslationNote": "مفہوم کا ترجمہ — اشاعت سے پہلے مصحف سے تصدیق کریں"
  },
  "id": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Al-Qur'an · Surah {surah} ({ref})",
    "coverBadge": "MENGENAL ISLAM",
    "questionBadge": "PERTANYAAN UMUM",
    "mythBadge": "MITOS VS FAKTA",
    "answerBadge": "JAWABAN SINGKAT",
    "answerTitle": "Secara singkat",
    "explainBadge": "DENGAN BAHASA SEDERHANA",
    "verseBadge": "AYAT UNTUK DIRENUNGKAN",
    "closingBadge": "BAGAIMANA MENURUTMU?",
    "closingTitle": "Ada pertanyaan? Mari berdiskusi.",
    "closingBody": "Konten ini adalah ajakan untuk mengenal, bukan memaksa. Kirim pesan langsung: setiap pertanyaan tulus selalu disambut baik.",
    "coverBody": "Singkirkan sejenak prasangka yang ada: inilah intinya dengan bahasa yang sederhana.",
    "swipe": "Geser ke kiri →",
    "coverTitleFree": "{topic}: intinya dalam beberapa slide",
    "freeHook": "{topic}: mari kita bahas secara sederhana.",
    "freeVerseTitle": "Ayat untuk direnungkan",
    "placeholderMessage": "[Lengkapi: jelaskan secara sederhana tanpa istilah rumit dalam 2–3 kalimat.]",
    "placeholderSource": "[Tambahkan sumber yang terverifikasi]",
    "script": {
      "hook": "Pembuka",
      "myth": "Yang sering terdengar",
      "reality": "Kenyataannya",
      "verse": "Ayat",
      "open": "Penutup"
    },
    "scriptOpening": "Punya pertanyaan tentang topik ini? Tulis di kolom komentar.",
    "scriptRef": "Topik: {label} · Pendekatan yang ramah",
    "scriptTitle": "Reels: {label}",
    "refTranslationNote": "Terjemahan makna — periksa kembali sebelum dipublikasikan"
  },
  "de": {
    "q": [
      "„",
      "“"
    ],
    "colon": ": ",
    "quranSource": "Koran · Sure {surah} ({ref})",
    "coverBadge": "ISLAM ENTDECKEN",
    "questionBadge": "HÄUFIGE FRAGE",
    "mythBadge": "MYTHOS VS FAKTEN",
    "answerBadge": "KURZE ANTWORT",
    "answerTitle": "In wenigen Worten",
    "explainBadge": "EINFACH ERKLÄRT",
    "verseBadge": "EIN VERS ZUM NACHDENKEN",
    "closingBadge": "UND DU?",
    "closingTitle": "Eine Frage? Lass uns sprechen.",
    "closingBody": "Dieser Beitrag ist eine Einladung zum Entdecken, niemals zum Überreden. Schreib mir gerne per Direktnachricht: Jede ehrliche Frage ist willkommen.",
    "coverBody": "Legen wir Klischees kurz beiseite: Hier ist das Wesentliche, einfach erklärt.",
    "swipe": "Nach links wischen →",
    "coverTitleFree": "{topic}: das Wesentliche in wenigen Slides",
    "freeHook": "{topic}: sprechen wir einfach darüber.",
    "freeVerseTitle": "Ein Vers zum Nachdenken",
    "placeholderMessage": "[Noch ausfüllen: einfach und ohne Fachbegriffe in 2–3 Sätzen erklären.]",
    "placeholderSource": "[Geprüfte Quelle hinzufügen]",
    "script": {
      "hook": "Hook",
      "myth": "Was man oft hört",
      "reality": "In Wirklichkeit",
      "verse": "Der Vers",
      "open": "Abschluss"
    },
    "scriptOpening": "Hast du eine Frage zu diesem Thema? Schreib sie gerne in die Kommentare.",
    "scriptRef": "Thema: {label} · Respektvoller Ansatz",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Vor dem Veröffentlichen jeden Vers und seine Übersetzung anhand eines verlässlichen Mushafs bzw. einer Referenzübersetzung prüfen."
  },
  "tr": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Kur'an · {surah} Sûresi ({ref})",
    "coverBadge": "İSLAM'I KEŞFET",
    "questionBadge": "SIK SORULAN SORU",
    "mythBadge": "YANLIŞ BİLİNENLER VE GERÇEK",
    "answerBadge": "KISA CEVAP",
    "answerTitle": "Birkaç cümlede",
    "explainBadge": "SADE BİR DİLLE",
    "verseBadge": "TEFEKKÜR İÇİN BİR AYET",
    "closingBadge": "PEKİ YA SEN?",
    "closingTitle": "Sorun var mı? Konuşalım.",
    "closingBody": "Bu içerik ikna etmek için değil, tanımaya davet etmek için hazırlandı. Özel mesaj gönderebilirsin: her samimi soru değerlidir.",
    "coverBody": "Önyargıları bir anlığına bir kenara bırakalım: işte sade bir dille özü.",
    "swipe": "Sola kaydır →",
    "coverTitleFree": "{topic}: birkaç slaytta özü",
    "freeHook": "{topic}: gelin bunu sade bir dille konuşalım.",
    "freeVerseTitle": "Tefekkür için bir ayet",
    "placeholderMessage": "[Tamamlanacak: karmaşık terimler olmadan 2–3 cümleyle sade şekilde açıklayın.]",
    "placeholderSource": "[Doğrulanmış bir kaynak ekleyin]",
    "script": {
      "hook": "Giriş",
      "myth": "Sıkça duyulanlar",
      "reality": "Gerçekte ise",
      "verse": "Ayet",
      "open": "Kapanış"
    },
    "scriptOpening": "Bu konuda bir sorun var mı? Yorumlarda paylaş.",
    "scriptRef": "Konu: {label} · Nazik ve saygılı yaklaşım",
    "scriptTitle": "Reels: {label}",
    "refTranslationNote": "Meal — yayınlamadan önce mushaftan kontrol edin"
  },
  "it": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "Corano · Sura {surah} ({ref})",
    "coverBadge": "SCOPRIRE L'ISLAM",
    "questionBadge": "DOMANDA FREQUENTE",
    "mythBadge": "MITO VS REALTÀ",
    "answerBadge": "LA RISPOSTA IN BREVE",
    "answerTitle": "In poche parole",
    "explainBadge": "IN PAROLE SEMPLICI",
    "verseBadge": "UN VERSETTO SU CUI RIFLETTERE",
    "closingBadge": "E TU?",
    "closingTitle": "Hai domande? Parliamone.",
    "closingBody": "Questo contenuto è un invito a conoscere, mai a convincere. Scrivimi in privato: ogni domanda sincera è benvenuta.",
    "coverBody": "Mettiamo da parte i cliché per un attimo: ecco l'essenziale, con semplicità.",
    "swipe": "Scorri a sinistra →",
    "coverTitleFree": "{topic}: l'essenziale in poche slide",
    "freeHook": "{topic}: parliamone in modo semplice.",
    "freeVerseTitle": "Un versetto su cui riflettere",
    "placeholderMessage": "[Da completare: spiega in modo semplice, senza gergo, in 2-3 frasi.]",
    "placeholderSource": "[Aggiungi una fonte verificata]",
    "script": {
      "hook": "Gancio",
      "myth": "Quello che si sente spesso",
      "reality": "In realtà",
      "verse": "Il versetto",
      "open": "Chiusura"
    },
    "scriptOpening": "Hai una domanda su questo tema? Scrivila nei commenti.",
    "scriptRef": "Tema: {label} · Approccio rispettoso e cordiale",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Verifica ogni versetto e la sua traduzione su un Mushaf o una fonte di riferimento prima di pubblicare."
  },
  "ja": {
    "q": [
      "「",
      "」"
    ],
    "colon": "：",
    "quranSource": "クルアーン · {surah} ({ref})",
    "coverBadge": "イスラームを知る",
    "questionBadge": "よくある質問",
    "mythBadge": "誤解と現実",
    "answerBadge": "簡潔な答え",
    "answerTitle": "ひとことで言うと",
    "explainBadge": "やさしい言葉で",
    "verseBadge": "心にとめたい一節",
    "closingBadge": "あなたは？",
    "closingTitle": "疑問があれば、お話ししましょう。",
    "closingBody": "この投稿は誰かを説得するためではなく、知っていただくための招待です。DMでお気軽にどうぞ：誠実な質問はいつでも歓迎します。",
    "coverBody": "先入観を少し置いて、いちばん大切なエッセンスをシンプルにお伝えします。",
    "swipe": "左へスワイプ →",
    "coverTitleFree": "{topic}：数枚でわかるエッセンス",
    "freeHook": "{topic}：シンプルにお話ししましょう。",
    "freeVerseTitle": "心にとめたい一節",
    "placeholderMessage": "[要入力：専門用語を使わず、2〜3文でわかりやすく説明してください。]",
    "placeholderSource": "[確認済みの出典を追加してください]",
    "script": {
      "hook": "つかみ",
      "myth": "よく聞かれるイメージ",
      "reality": "実際のところ",
      "verse": "クルアーンの一節",
      "open": "結び"
    },
    "scriptOpening": "このテーマについて気になることはありますか？コメントで教えてください。",
    "scriptRef": "テーマ：{label} · 思いやりと敬意あるアプローチ",
    "scriptTitle": "リール：{label}",
    "refTranslationNote": "意味の翻訳です。公開前に内容をご確認ください"
  },
  "ko": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "꾸란 · {surah} ({ref})",
    "coverBadge": "이슬람 알아보기",
    "questionBadge": "자주 묻는 질문",
    "mythBadge": "오해 vs 실제",
    "answerBadge": "짧은 답변",
    "answerTitle": "몇 마디로 요약하면",
    "explainBadge": "쉬운 말로",
    "verseBadge": "함께 성찰할 구절",
    "closingBadge": "당신은요?",
    "closingTitle": "질문이 있나요? 함께 이야기해요.",
    "closingBody": "이 글은 누군가를 설득하기 위함이 아니라, 서로를 알아가기 위한 초대입니다. 편하게 메시지를 보내주세요: 진심 어린 모든 질문을 환영합니다.",
    "coverBody": "잠시 고정관념을 내려놓고, 가장 핵심적인 이야기를 쉽고 간단히 전해드립니다.",
    "swipe": "왼쪽으로 넘기기 →",
    "coverTitleFree": "{topic}: 몇 장으로 보는 핵심",
    "freeHook": "{topic}: 쉽고 편하게 이야기해 봐요.",
    "freeVerseTitle": "함께 성찰할 구절",
    "placeholderMessage": "[작성 필요: 전문 용어 없이 2~3문장으로 쉽게 설명해 주세요.]",
    "placeholderSource": "[검증된 출처를 추가하세요]",
    "script": {
      "hook": "도입",
      "myth": "흔히 듣는 말",
      "reality": "실제의 모습",
      "verse": "꾸란 구절",
      "open": "마무리"
    },
    "scriptOpening": "이 주제에 대해 궁금한 점이 있으신가요? 댓글로 남겨주세요.",
    "scriptRef": "주제: {label} · 따뜻하고 존중하는 시선",
    "scriptTitle": "릴스: {label}",
    "refTranslationNote": "의미 번역입니다. 게시 전 원문을 확인하세요"
  },
  "fa": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "قرآن · سوره {surah} ({ref})",
    "coverBadge": "آشنایی با اسلام",
    "questionBadge": "پرسش رایج",
    "mythBadge": "باور نادرست در برابر واقعیت",
    "answerBadge": "پاسخ کوتاه",
    "answerTitle": "در چند جمله",
    "explainBadge": "به زبان ساده",
    "verseBadge": "آیه‌ای برای تأمل",
    "closingBadge": "و شما؟",
    "closingTitle": "سؤالی دارید؟ گفتگو کنیم.",
    "closingBody": "این محتوا دعوتی برای شناخت است، نه تحمیل عقیده. پیام خصوصی بفرستید: هر پرسش صادقانه‌ای با خوش‌رویی پاسخ داده می‌شود.",
    "coverBody": "برای لحظه‌ای کلیشه‌ها را کنار بگذاریم: این چکیده مطلب به زبانی ساده است.",
    "swipe": "ورق بزنید ←",
    "coverTitleFree": "{topic}: چکیده مطلب در چند اسلاید",
    "freeHook": "{topic}: بیایید ساده درباره آن گفتگو کنیم.",
    "freeVerseTitle": "آیه‌ای برای تأمل",
    "placeholderMessage": "[تکمیل شود: به زبان ساده و بدون اصطلاحات پیچیده در ۲ تا ۳ جمله توضیح دهید.]",
    "placeholderSource": "[یک منبع معتبر اضافه کنید]",
    "script": {
      "hook": "شروع جذاب",
      "myth": "آنچه زیاد شنیده می‌شود",
      "reality": "در واقعیت",
      "verse": "آیه",
      "open": "جمع‌بندی"
    },
    "scriptOpening": "سؤالی درباره این موضوع دارید؟ در دیدگاه‌ها بنویسید.",
    "scriptRef": "موضوع: {label} · رویکرد محترمانه",
    "scriptTitle": "ریلز: {label}",
    "refTranslationNote": "ترجمه معنا — پیش از انتشار با مصحف تطبیق دهید"
  },
  "ar": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "القرآن الكريم · سورة {surah} ({ref})",
    "coverBadge": "التعريف بالإسلام",
    "questionBadge": "سؤال شائع",
    "mythBadge": "شبهة وحقيقة",
    "answerBadge": "الإجابة باختصار",
    "answerTitle": "في كلمات موجزة",
    "explainBadge": "بأسلوب بسيط",
    "verseBadge": "آية للتأمل",
    "closingBadge": "وماذا عنك؟",
    "closingTitle": "لديك سؤال؟ فلنتحاور.",
    "closingBody": "هذا المحتوى دعوة للتعارف والفهم، لا للجدال. راسلني على الخاص: كل سؤال صادق مرحّب به.",
    "coverBody": "دعنا نضع الصور النمطية جانباً للحظة: إليك الأساسيات ببساطة ووضوح.",
    "swipe": "اسحب لليسار ←",
    "coverTitleFree": "{topic}: الأساسيات في بطاقات موجزة",
    "freeHook": "{topic}: لنتحدث عن ذلك ببساطة.",
    "freeVerseTitle": "آية للتأمل",
    "placeholderMessage": "[للاستكمال: اشرح الفكرة ببساطة ومن دون مصطلحات معقدة في جملتين أو ثلاث.]",
    "placeholderSource": "[أضف مصدراً موثوقاً]",
    "script": {
      "hook": "المدخل",
      "myth": "ما يُقال غالباً",
      "reality": "في الحقيقة",
      "verse": "الآية الكريمة",
      "open": "الخاتمة"
    },
    "scriptOpening": "هل لديك سؤال حول هذا الموضوع؟ اكتبه في التعليقات.",
    "scriptRef": "الموضوع: {label} · بأسلوب هادئ ومحترم",
    "scriptTitle": "ريلز: {label}",
    "refTranslationNote": "مراجعة النص والتفسير في المصحف قبل النشر"
  },
  "nl": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "Koran · Soera {surah} ({ref})",
    "coverBadge": "ONTDEK DE ISLAM",
    "questionBadge": "VEELGESTELDE VRAAG",
    "mythBadge": "MYTHE VS REALITEIT",
    "answerBadge": "HET KORTE ANTWOORD",
    "answerTitle": "In het kort",
    "explainBadge": "IN EENVOUDIGE WOORDEN",
    "verseBadge": "EEN VERS OM BIJ STIL TE STAAN",
    "closingBadge": "EN JIJ?",
    "closingTitle": "Een vraag? Laten we praten.",
    "closingBody": "Dit bericht is een uitnodiging om te ontdekken, nooit om te overtuigen. Stuur me gerust een privébericht: elke oprechte vraag is welkom.",
    "coverBody": "Laten we clichés even opzijzetten: hier is de kern, helder en eenvoudig.",
    "swipe": "Veeg naar links →",
    "coverTitleFree": "{topic}: de kern in een paar slides",
    "freeHook": "{topic}: laten we er eenvoudig over praten.",
    "freeVerseTitle": "Een vers om bij stil te staan",
    "placeholderMessage": "[Nog aan te vullen: leg eenvoudig, zonder jargon, uit in 2 à 3 zinnen.]",
    "placeholderSource": "[Voeg een geverifieerde bron toe]",
    "script": {
      "hook": "Haakje",
      "myth": "Wat mensen vaak zeggen",
      "reality": "In werkelijkheid",
      "verse": "Het vers",
      "open": "Afsluiting"
    },
    "scriptOpening": "Heb je een vraag over dit onderwerp? Zet hem gerust in de reacties.",
    "scriptRef": "Onderwerp: {label} · Vriendelijke en respectvolle toon",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Controleer elk vers en de vertaling ervan vóór publicatie aan de hand van een betrouwbare Mushaf of referentievertaling."
  },
  "sw": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Qur'ani · Sura {surah} ({ref})",
    "coverBadge": "UJUE UISLAMU",
    "questionBadge": "SWALI LA MARA KWA MARA",
    "mythBadge": "DHANA POTOFU VS UKWELI",
    "answerBadge": "JIBU KWA UFUPI",
    "answerTitle": "Kwa maneno machache",
    "explainBadge": "KWA LUGHA RAHISI",
    "verseBadge": "AYA YA KUTAFAKARI",
    "closingBadge": "JE, WEWE?",
    "closingTitle": "Una swali? Tuzungumze.",
    "closingBody": "Maudhui haya ni mwaliko wa kufahamu, si kulazimisha. Tuma ujumbe binafsi: kila swali la dhati linakaribishwa.",
    "coverBody": "Tuweke kando dhana potofu kwa muda: haya hapa ni mambo ya msingi kwa urahisi.",
    "swipe": "Telezesha kushoto →",
    "coverTitleFree": "{topic}: mambo muhimu katika slaidi chache",
    "freeHook": "{topic}: tuzungumzie kwa urahisi.",
    "freeVerseTitle": "Aya ya kutafakari",
    "placeholderMessage": "[Kamilisha: eleza kwa urahisi, bila istilahi ngumu, kwa sentensi 2–3.]",
    "placeholderSource": "[Ongeza chanzo kilichothibitishwa]",
    "script": {
      "hook": "Kivutio",
      "myth": "Kinachosemwa mara nyingi",
      "reality": "Kwa uhalisia",
      "verse": "Aya",
      "open": "Hitimisho"
    },
    "scriptOpening": "Una swali kuhusu mada hii? Liandike kwenye maoni.",
    "scriptRef": "Mada: {label} · Njia ya upole na heshima",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Tafsiri ya maana — hakikisha kabla ya kuchapisha"
  },
  "ha": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Alƙur'ani · Suratul {surah} ({ref})",
    "coverBadge": "FAHIMTAR MUSULUNCI",
    "questionBadge": "TAMBAYA DA AKE YAWAN YI",
    "mythBadge": "KUSKURE DA GASKIYA",
    "answerBadge": "AMSA A TAKAICE",
    "answerTitle": "A taƙaice",
    "explainBadge": "A CIKI SAUƘIN MAGANA",
    "verseBadge": "AYAR TUNANI",
    "closingBadge": "KAI FA?",
    "closingTitle": "Kana da tambaya? Mu tattauna.",
    "closingBody": "Wannan saƙo gayyata ce ta fahimta, ba tilastawa ba. Turo saƙo kai tsaye: ana maraba da kowace tambaya ta gaskiya.",
    "coverBody": "Mu ajiye jita-jita gefe na ɗan lokaci: ga muhimman abubuwa a sauƙaƙe.",
    "swipe": "Shafa zuwa hagu →",
    "coverTitleFree": "{topic}: muhimman bayanai a cikin shafuka kaɗan",
    "freeHook": "{topic}: mu tattauna a sauƙaƙe.",
    "freeVerseTitle": "Ayar tunani",
    "placeholderMessage": "[Cike: bayyana a sauƙaƙe ba tare da wahalar kalmomi ba, cikin jimloli 2–3.]",
    "placeholderSource": "[Ƙara sahihin tushe]",
    "script": {
      "hook": "Farko",
      "myth": "Abin da ake yawan faɗa",
      "reality": "A gaskiya",
      "verse": "Ayar",
      "open": "Kammalawa"
    },
    "scriptOpening": "Kana da tambaya game da wannan? Rubuta a sharhi.",
    "scriptRef": "Maudu'i: {label} · Hanyar mutunci da taushi",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Fassarar ma'ana — a duba kafin wallafawa"
  },
  "pl": {
    "q": [
      "„",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Koran · Sura {surah} ({ref})",
    "coverBadge": "POZNAJ ISLAM",
    "questionBadge": "CZĘSTE PYTANIE",
    "mythBadge": "MIT VS RZECZYWISTOŚĆ",
    "answerBadge": "KRÓTKA ODPOWIEDŹ",
    "answerTitle": "W kilku słowach",
    "explainBadge": "PROSTYM JĘZYKIEM",
    "verseBadge": "WERSET DO REFLEKSJI",
    "closingBadge": "A TY?",
    "closingTitle": "Masz pytanie? Porozmawiajmy.",
    "closingBody": "Ten materiał to zaproszenie do poznania, a nie do narzucania czegokolwiek. Napisz wiadomość prywatną: każde szczere pytanie jest mile widziane.",
    "coverBody": "Odłóżmy na chwilę stereotypy: oto najważniejsze informacje w prostych słowach.",
    "swipe": "Przesuń w lewo →",
    "coverTitleFree": "{topic}: najważniejsze w kilku slajdach",
    "freeHook": "{topic}: porozmawiajmy o tym po prostu.",
    "freeVerseTitle": "Werset do refleksji",
    "placeholderMessage": "[Do uzupełnienia: wyjaśnij prosto, bez żargonu, w 2–3 zdaniach.]",
    "placeholderSource": "[Dodaj sprawdzone źródło]",
    "script": {
      "hook": "Wstęp",
      "myth": "Co się często słyszy",
      "reality": "W rzeczywistości",
      "verse": "Werset",
      "open": "Zakończenie"
    },
    "scriptOpening": "Masz pytanie na ten temat? Napisz w komentarzu.",
    "scriptRef": "Temat: {label} · Życzliwe podejście",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Tłumaczenie znaczenia — do sprawdzenia przed publikacją"
  },
  "uk": {
    "q": [
      "«",
      "»"
    ],
    "colon": ": ",
    "quranSource": "Коран · Сура {surah} ({ref})",
    "coverBadge": "ВІДКРИТИ ІСЛАМ",
    "questionBadge": "ЧАСТЕ ПИТАННЯ",
    "mythBadge": "МІФ І РЕАЛЬНІСТЬ",
    "answerBadge": "КОРОТКА ВІДПОВІДЬ",
    "answerTitle": "Кількома словами",
    "explainBadge": "ПРОСТИМИ СЛОВАМИ",
    "verseBadge": "АЯТ ДЛЯ РОЗДУМІВ",
    "closingBadge": "А ВИ?",
    "closingTitle": "Є запитання? Поговорімо.",
    "closingBody": "Цей допис — запрошення пізнати, а не нав'язати думку. Напишіть у приватні повідомлення: кожне щире запитання вітається.",
    "coverBody": "Відкладімо стереотипи на мить: ось головне простими словами.",
    "swipe": "Гортайте ліворуч →",
    "coverTitleFree": "{topic}: головне в кількох слайдах",
    "freeHook": "{topic}: поговорімо про це просто.",
    "freeVerseTitle": "Аят для роздумів",
    "placeholderMessage": "[Доповнити: поясніть просто, без складних термінів, у 2–3 реченнях.]",
    "placeholderSource": "[Додайте перевірене джерело]",
    "script": {
      "hook": "Гачок",
      "myth": "Що часто кажуть",
      "reality": "Насправді",
      "verse": "Аят",
      "open": "Завершення"
    },
    "scriptOpening": "Маєте запитання щодо цієї теми? Напишіть у коментарях.",
    "scriptRef": "Тема: {label} · Доброзичливий підхід",
    "scriptTitle": "Reels: {label}",
    "refTranslationNote": "Смисловий переклад — перевірити перед публікацією"
  },
  "vi": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Kinh Qur'an · Chương {surah} ({ref})",
    "coverBadge": "TÌM HIỂU HỒI GIÁO",
    "questionBadge": "CÂU HỎI THƯỜNG GẶP",
    "mythBadge": "HIỂU LẦM VS THỰC TẾ",
    "answerBadge": "CÂU TRẢ LỜI NGẮN GỌN",
    "answerTitle": "Tóm tắt trong vài lời",
    "explainBadge": "BẰNG LỜI ĐƠN GIẢN",
    "verseBadge": "MỘT CÂU KINH ĐỂ SUY NGẪM",
    "closingBadge": "CÒN BẠN THÌ SAO?",
    "closingTitle": "Bạn có thắc mắc? Hãy cùng trò chuyện.",
    "closingBody": "Bài viết này là một lời mời cùng tìm hiểu, không phải để thuyết phục ai. Hãy nhắn tin riêng cho tôi: mọi câu hỏi chân thành đều được chào đón.",
    "coverBody": "Hãy tạm gác những định kiến sang một bên: đây là những điều cốt lõi, thật đơn giản.",
    "swipe": "Vuốt sang trái →",
    "coverTitleFree": "{topic}: những điều cốt lõi qua vài trang",
    "freeHook": "{topic}: hãy cùng trò chuyện một cách giản dị.",
    "freeVerseTitle": "Một câu kinh để suy ngẫm",
    "placeholderMessage": "[Cần hoàn thiện: giải thích đơn giản, không dùng thuật ngữ chuyên môn, trong 2–3 câu.]",
    "placeholderSource": "[Thêm một nguồn đã xác minh]",
    "script": {
      "hook": "Mở đầu",
      "myth": "Điều người ta thường nói",
      "reality": "Thực tế là",
      "verse": "Câu kinh",
      "open": "Kết mở"
    },
    "scriptOpening": "Bạn có câu hỏi nào về chủ đề này không? Hãy viết ở phần bình luận nhé.",
    "scriptRef": "Chủ đề: {label} · Cách tiếp cận tử tế và tôn trọng",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Bản dịch ý nghĩa, vui lòng kiểm tra lại trước khi đăng"
  },
  "th": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "อัลกุรอาน · ซูเราะฮ์ {surah} ({ref})",
    "coverBadge": "ทำความรู้จักอิสลาม",
    "questionBadge": "คำถามที่พบบ่อย",
    "mythBadge": "ความเข้าใจผิด vs ความจริง",
    "answerBadge": "คำตอบสั้นๆ",
    "answerTitle": "สรุปในไม่กี่คำ",
    "explainBadge": "อธิบายแบบเข้าใจง่าย",
    "verseBadge": "โองการชวนคิด",
    "closingBadge": "แล้วคุณล่ะ?",
    "closingTitle": "มีคำถามไหม? มาคุยกันได้นะ",
    "closingBody": "โพสต์นี้เป็นคำเชิญชวนให้มาเรียนรู้ ไม่ใช่การโน้มน้าวหรือบังคับ ทักแชทส่วนตัวมาคุยกันได้เลย ทุกคำถามที่ถามด้วยความจริงใจยินดีต้อนรับเสมอ",
    "coverBody": "ลองวางภาพจำเดิมๆ ลงสักครู่ นี่คือแก่นสำคัญในแบบที่เข้าใจง่าย",
    "swipe": "เลื่อนไปทางซ้าย →",
    "coverTitleFree": "{topic}: สรุปแก่นสำคัญในไม่กี่สไลด์",
    "freeHook": "{topic}: มาคุยกันแบบเข้าใจง่ายๆ",
    "freeVerseTitle": "โองการชวนคิด",
    "placeholderMessage": "[กรอกข้อความ: อธิบายให้เข้าใจง่าย ไม่ใช้ศัพท์ยาก ใน 2–3 ประโยค]",
    "placeholderSource": "[เพิ่มแหล่งอ้างอิงที่ตรวจสอบแล้ว]",
    "script": {
      "hook": "เปิดเรื่อง",
      "myth": "สิ่งที่คนมักพูดกัน",
      "reality": "ความจริงคือ",
      "verse": "โองการอัลกุรอาน",
      "open": "ปิดท้าย"
    },
    "scriptOpening": "คุณมีคำถามเกี่ยวกับเรื่องนี้ไหม? คอมเมนต์ถามไว้ได้เลยนะ",
    "scriptRef": "หัวข้อ: {label} · พูดคุยด้วยความเมตตาและให้เกียรติ",
    "scriptTitle": "รีล: {label}",
    "refTranslationNote": "คำแปลความหมาย โปรดตรวจสอบก่อนเผยแพร่"
  },
  "ms": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Al-Quran · Surah {surah} ({ref})",
    "coverBadge": "MENGENALI ISLAM",
    "questionBadge": "SOALAN LAZIM",
    "mythBadge": "MITOS VS REALITI",
    "answerBadge": "JAWAPAN RINGKAS",
    "answerTitle": "Secara ringkas",
    "explainBadge": "DENGAN BAHASA MUDAH",
    "verseBadge": "AYAT UNTUK DIRENUNGKAN",
    "closingBadge": "BAGAIMANA PULA ANDA?",
    "closingTitle": "Ada soalan? Mari berbincang.",
    "closingBody": "Kandungan ini adalah jemputan untuk mengenali, bukan untuk memaksa. Hantar mesej peribadi: setiap soalan yang ikhlas amat dialu-alukan.",
    "coverBody": "Ketepikan prasangka sejenak: inilah intipatinya secara ringkas dan jelas.",
    "swipe": "Leret ke kiri →",
    "coverTitleFree": "{topic}: intipati dalam beberapa slaid",
    "freeHook": "{topic}: mari kita bincangkannya secara mudah.",
    "freeVerseTitle": "Ayat untuk direnungkan",
    "placeholderMessage": "[Lengkapkan: terangkan secara mudah tanpa istilah rumit dalam 2–3 ayat.]",
    "placeholderSource": "[Tambah sumber yang disahkan]",
    "script": {
      "hook": "Pembuka",
      "myth": "Apa yang sering didengar",
      "reality": "Sebenarnya",
      "verse": "Ayat",
      "open": "Penutup"
    },
    "scriptOpening": "Ada soalan tentang topik ini? Tulis di ruangan komen.",
    "scriptRef": "Topik: {label} · Pendekatan mesra",
    "scriptTitle": "Reels: {label}",
    "refTranslationNote": "Terjemahan makna — semak semula sebelum diterbitkan"
  },
  "tl": {
    "q": [
      "“",
      "”"
    ],
    "colon": ": ",
    "quranSource": "Quran · Surah {surah} ({ref})",
    "coverBadge": "TUKLASIN ANG ISLAM",
    "questionBadge": "KARANIWANG TANONG",
    "mythBadge": "MALING AKALA VS KATOTOHANAN",
    "answerBadge": "MAIKLING SAGOT",
    "answerTitle": "Sa ilang salita",
    "explainBadge": "SA SIMPLENG SALITA",
    "verseBadge": "TALATANG PAGNINILAYAN",
    "closingBadge": "IKAW NAMAN?",
    "closingTitle": "May tanong ka ba? Pag-usapan natin.",
    "closingBody": "Ang post na ito ay isang paanyaya upang makaunawa, hindi upang mamilit. Magpadala ng pribadong mensahe: bawat tapat na tanong ay malugod na tinatanggap.",
    "coverBody": "Isantabi muna natin ang mga maling akala: narito ang mga pangunahing kaalaman sa simpleng paraan.",
    "swipe": "Mag-swipe pakaliwa →",
    "coverTitleFree": "{topic}: ang mahahalaga sa ilang slide",
    "freeHook": "{topic}: pag-usapan natin nang simple.",
    "freeVerseTitle": "Isang talatang pagninilayan",
    "placeholderMessage": "[Kumpletuhin: ipaliwanag nang simple, walang mabibigat na salita, sa 2–3 pangungusap.]",
    "placeholderSource": "[Magdagdag ng beripikadong sanggunian]",
    "script": {
      "hook": "Pambungad",
      "myth": "Madalas marinig",
      "reality": "Sa katotohanan",
      "verse": "Ang talata",
      "open": "Pagtatapos"
    },
    "scriptOpening": "May tanong ka ba tungkol dito? Isulat sa comments.",
    "scriptRef": "Paksa: {label} · Magalang at magiliw na lapit",
    "scriptTitle": "Reel: {label}",
    "refTranslationNote": "Salin ng kahulugan — suriin bago i-post"
  }
};
  const TOPICS_I18N = {
  "what-is-islam": {
    "es": {
      "label": "¿Qué es el Islam?",
      "question": "¿Qué es el Islam, en palabras sencillas?",
      "myth": "El Islam es una religión de miedo y prohibiciones",
      "reality": "El Islam es la fe en un Dios único, cercano y misericordioso. Para los musulmanes, es ante todo una relación de confianza con Él.",
      "points": [
        {
          "t": "Una palabra, una raíz",
          "b": "«Islam» proviene de la raíz árabe s-l-m, ligada a la paz y al hecho de encomendarse a Dios."
        },
        {
          "t": "Cinco pilares",
          "b": "Dar testimonio de fe, orar, dar caridad, ayunar en Ramadán y, si se puede, peregrinar a La Meca."
        }
      ],
      "meaning": "Cuando Mis siervos te pregunten por Mí, Yo estoy muy cerca: respondo a la súplica de quien Me invoca.",
      "reflection": "Una relación directa, sin intermediarios.",
      "tags": "#descubrirelislam #islam #coran #fe #espiritualidad #dialogo"
    },
    "pt": {
      "label": "O que é o Islã?",
      "question": "O que é o Islã, em palavras simples?",
      "myth": "O Islã é uma religião de medo e proibições",
      "reality": "O Islã é a fé em um Deus único, próximo e misericordioso. Para os muçulmanos, é acima de tudo uma relação de confiança com Ele.",
      "points": [
        {
          "t": "Uma palavra, uma raiz",
          "b": "«Islã» vem da raiz árabe s-l-m, ligada à paz e ao ato de confiar-se a Deus."
        },
        {
          "t": "Cinco pilares",
          "b": "Testemunhar a fé, orar, praticar a caridade, jejuar no Ramadã e, se possível, fazer a peregrinação a Meca."
        }
      ],
      "meaning": "Quando Meus servos perguntarem por Mim, estou bem próximo: atendo ao chamado de quem Me invoca.",
      "reflection": "Uma relação direta, sem intermediários.",
      "tags": "#descobriroisla #isla #alcorao #fe #espiritualidade #dialogo"
    },
    "zh": {
      "label": "什么是伊斯兰？",
      "question": "用简单的话说，什么是伊斯兰？",
      "myth": "伊斯兰是一个充满恐惧和束缚的宗教",
      "reality": "伊斯兰是对独一、亲近且仁慈的造物主的信仰。对穆斯林来说，它首先是一份与造物主之间彼此信任的关系。",
      "points": [
        {
          "t": "一个词，一个词根",
          "b": "“伊斯兰”（Islam）源自阿拉伯语词根 s-l-m，蕴含“和平”以及“将自己托付给造物主”的意义。"
        },
        {
          "t": "五大支柱",
          "b": "见证信仰、每日礼拜、施舍周济、斋月斋戒，以及在条件允许时前往麦加朝觐。"
        }
      ],
      "meaning": "当我的仆人向你询问我时，我确是临近的；祈祷者祈祷我时，我应答他的祈祷。",
      "reflection": "无需任何中间人，直接的心灵连接。",
      "tags": "#认识伊斯兰 #伊斯兰 #古兰经 #信仰 #心灵成长 #对话交流"
    },
    "hi": {
      "label": "इस्लाम क्या है?",
      "question": "सरल शब्दों में इस्लाम क्या है?",
      "myth": "इस्लाम डर और पाबंदियों का धर्म है",
      "reality": "इस्लाम एक ऐसे ईश्वर में आस्था है जो एक है, करीब है और दयालु है। मुसलमानों के लिए यह सबसे पहले ईश्वर के साथ भरोसे का रिश्ता है।",
      "points": [
        {
          "t": "एक शब्द, एक मूल",
          "b": "“इस्लाम” अरबी मूल स-ल-म से जुड़ा है, जिसका अर्थ शांति और ईश्वर के प्रति सच्चा समर्पण है।"
        },
        {
          "t": "पाँच स्तंभ",
          "b": "आस्था की गवाही, नमाज़, दान (ज़कात), रमज़ान के रोज़े और सामर्थ्य होने पर मक्का की हज यात्रा।"
        }
      ],
      "meaning": "जब मेरे बंदे तुमसे मेरे बारे में पूछें, तो निश्चय ही मैं बहुत करीब हूँ: जब कोई मुझे पुकारता है तो मैं उसकी पुकार सुनता हूँ।",
      "reflection": "ईश्वर से सीधा संबंध, बिना किसी मध्यस्थ के।",
      "tags": "#इस्लामकोजानें #इस्लाम #क़ुरआन #आस्था #आध्यात्मिकता #संवाद"
    },
    "bn": {
      "label": "ইসলাম কী?",
      "question": "সহজ ভাষায় ইসলাম কী?",
      "myth": "ইসলাম ভয় ও বিধিনিষেধের ধর্ম",
      "reality": "ইসলাম হলো এক স্রষ্টার প্রতি বিশ্বাস, যিনি খুব কাছে এবং পরম দয়ালু। মুসলিমদের কাছে এটি মূলত তাঁর সাথে আস্থার একটি সম্পর্ক।",
      "points": [
        {
          "t": "একটি শব্দ, একটি মূল",
          "b": "“ইসলাম” শব্দটি আরবি মূল স-ল-ম (s-l-m) থেকে এসেছে, যা শান্তি এবং স্রষ্টার ওপর নিজেকে সঁপে দেওয়ার অর্থ বহন করে।"
        },
        {
          "t": "পাঁচটি স্তম্ভ",
          "b": "বিশ্বাসের সাক্ষ্য দেওয়া, নামাজ পড়া, দান করা, রমজান মাসে রোজা রাখা এবং সামর্থ্য থাকলে মক্কায় হজ পালন করা।"
        }
      ],
      "meaning": "যখন আমার বান্দারা আমার সম্পর্কে আপনাকে জিজ্ঞাসা করে, আমি তো কাছেই আছি: যে আমাকে ডাকে আমি তার ডাকে সাড়া দিই।",
      "reflection": "কোনো মাধ্যম ছাড়াই সরাসরি সম্পর্ক।",
      "tags": "#ইসলামজানুন #ইসলাম #কুরআন #বিশ্বাস #আধ্যাত্মিকতা #সংলাপ"
    },
    "ru": {
      "label": "Что такое Ислам?",
      "question": "Что такое Ислам простыми словами?",
      "myth": "Ислам — это религия страха и запретов",
      "reality": "Ислам — это вера в Единого Бога, Близкого и Милосердного. Для мусульман это прежде всего отношения доверия со Творцом.",
      "points": [
        {
          "t": "Слово и его корень",
          "b": "Слово «Ислам» связано с арабским корнем с-л-м, означающим мир и искреннее доверие Богу."
        },
        {
          "t": "Пять столпов",
          "b": "Свидетельство веры, молитва, благотворительность, пост в Рамадан и паломничество в Мекку при наличии возможности."
        }
      ],
      "meaning": "Когда Мои рабы спрашивают тебя обо Мне, то ведь Я близок и отвечаю на зов молящегося, когда он взывает ко Мне.",
      "reflection": "Прямая связь с Богом без посредников.",
      "tags": "#открытьислам #ислам #коран #вера #духовность #диалог"
    },
    "ur": {
      "label": "اسلام کیا ہے؟",
      "question": "سادہ الفاظ میں اسلام کیا ہے؟",
      "myth": "اسلام خوف اور پابندیوں کا مذہب ہے",
      "reality": "اسلام ایک قریب اور مہربان خدا پر ایمان کا نام ہے۔ مسلمانوں کے نزدیک یہ سب سے پہلے خالق کے ساتھ بھروسے کا ایک تعلق ہے۔",
      "points": [
        {
          "t": "ایک لفظ، ایک مادہ",
          "b": "لفظ «اسلام» عربی مادے س-ل-م سے ہے، جس کا مطلب امن اور دل سے خود کو خدا کے سپرد کرنا ہے۔"
        },
        {
          "t": "پانچ ارکان",
          "b": "ایمان کی گواہی، نماز، زکوٰۃ، رمضان کے روزے اور استطاعت ہونے پر مکہ مکرمہ کا حج۔"
        }
      ],
      "meaning": "جب میرے بندے تم سے میرے بارے میں پوچھیں تو بے شک میں قریب ہوں: میں پکارنے والے کی دعا قبول کرتا ہوں جب وہ مجھے پکارتا ہے۔",
      "reflection": "بغیر کسی واسطے کے براہِ راست تعلق۔",
      "tags": "#اسلام_کو_جانیں #اسلام #قرآن #ایمان #روحانیت #مکالمہ"
    },
    "id": {
      "label": "Apa itu Islam?",
      "question": "Apa itu Islam, dengan kata-kata sederhana?",
      "myth": "Islam adalah agama ketakutan dan larangan",
      "reality": "Islam adalah keyakinan kepada Tuhan Yang Esa, Maha Dekat, dan Maha Penyayang. Bagi Muslim, inti utamanya adalah hubungan penuh kepercayaan dengan-Nya.",
      "points": [
        {
          "t": "Satu kata, satu akar makna",
          "b": "“Islam” berasal dari akar kata Arab s-l-m yang berarti damai dan berserah diri dengan tulus kepada Tuhan."
        },
        {
          "t": "Lima rukun",
          "b": "Bersaksi atas keimanan, shalat, berzakat, berpuasa di bulan Ramadan, dan menunaikan haji ke Mekkah bila mampu."
        }
      ],
      "meaning": "Dan apabila hamba-hamba-Ku bertanya kepadamu tentang Aku, maka sesungguhnya Aku dekat: Aku mengabulkan permohonan orang yang berdoa apabila ia memohon kepada-Ku.",
      "reflection": "Hubungan langsung dengan Tuhan, tanpa perantara.",
      "tags": "#mengenalislam #islam #alquran #iman #spiritualitas #dialog"
    },
    "de": {
      "label": "Was ist der Islam?",
      "question": "Was ist der Islam, einfach erklärt?",
      "myth": "Der Islam ist eine Religion der Angst und Verbote",
      "reality": "Der Islam ist der Glaube an einen einzigen, nahen und barmherzigen Gott. Für Muslime ist er vor allem eine Beziehung des Vertrauens zu Ihm.",
      "points": [
        {
          "t": "Ein Wort, eine Wurzel",
          "b": "„Islam“ stammt von der arabischen Wurzel s-l-m, die mit Frieden verbunden ist und bedeutet, sich vertrauensvoll Gott anzuvertrauen."
        },
        {
          "t": "Fünf Säulen",
          "b": "Das Glaubensbekenntnis, das Gebet, das Teilen durch Almosen, das Fasten im Ramadan und – wenn möglich – die Pilgerfahrt nach Mekka."
        }
      ],
      "meaning": "Wenn Meine Diener dich nach Mir fragen, so bin Ich nahe: Ich erhöre den Ruf des Bittenden, wenn er zu Mir ruft.",
      "reflection": "Eine direkte Beziehung, ohne Vermittler.",
      "tags": "#islamentdecken #islam #koran #glaube #spiritualität #dialog"
    },
    "tr": {
      "label": "İslam nedir?",
      "question": "En sade haliyle İslam nedir?",
      "myth": "İslam bir korku ve yasaklar dinidir",
      "reality": "İslam, yakın ve merhametli Tek Allah'a iman etmektir. Müslümanlar için bu her şeyden önce Allah ile kurulan bir güven bağıdır.",
      "points": [
        {
          "t": "Bir kelime, bir kök",
          "b": "“İslam” kelimesi, barış ve Allah'a gönülden teslimiyet anlamlarını taşıyan Arapça s-l-m kökünden gelir."
        },
        {
          "t": "Beş temel şart",
          "b": "İmana şahitlik etmek, namaz kılmak, zekât vermek, Ramazan'da oruç tutmak ve imkânı olanlar için hacca gitmek."
        }
      ],
      "meaning": "Kullarım sana Beni sorduğunda, şüphesiz Ben çok yakınım; Bana dua ettiğinde dua edenin duasına karşılık veririm.",
      "reflection": "Aracısız, doğrudan kurulan bir bağ.",
      "tags": "#islamikessfet #islam #kuran #iman #maneviyat #diyalog"
    },
    "it": {
      "label": "Cos'è l'Islam?",
      "question": "Cos'è l'Islam, in parole semplici?",
      "myth": "L'Islam è una religione di paura e divieti",
      "reality": "L'Islam è la fede in un Dio unico, vicino e misericordioso. Per i musulmani è prima di tutto una relazione di fiducia con Lui.",
      "points": [
        {
          "t": "Una parola, una radice",
          "b": "«Islam» deriva dalla radice araba s-l-m, legata alla pace e all'affidarsi serenamente a Dio."
        },
        {
          "t": "Cinque pilastri",
          "b": "Testimoniare la fede, pregare, fare la carità, digiunare durante il Ramadan e, se possibile, compiere il pellegrinaggio alla Mecca."
        }
      ],
      "meaning": "Quando i Miei servi ti chiedono di Me, Io sono vicino: rispondo all'invocazione di chi Mi chiama.",
      "reflection": "Un rapporto diretto, senza intermediari.",
      "tags": "#scoprirelislam #islam #corano #fede #spiritualita #dialogo"
    },
    "ja": {
      "label": "イスラームとは？",
      "question": "やさしい言葉で、イスラームとは何ですか？",
      "myth": "イスラームは恐怖と禁止ばかりの宗教",
      "reality": "イスラームは、身近で慈悲深い唯一の神への信仰です。ムスリムにとってそれは、何よりも神との信頼関係です。",
      "points": [
        {
          "t": "ひとつの言葉、ひとつの語根",
          "b": "「イスラーム」はアラビア語の語根 s-l-m に由来し、「平和」と「神に心を委ねること」を表します。"
        },
        {
          "t": "五行（5つの柱）",
          "b": "信仰の告白、日々の礼拝、喜捨（寄付）、ラマダーンの断食、そして可能であればメッカへの巡礼を行います。"
        }
      ],
      "meaning": "わたしのしもべたちがあなたにわたしについて尋ねたなら、わたしはすぐ近くにいる。呼びかける者の祈りに応える。",
      "reflection": "仲介者のいらない、神との直接のつながり。",
      "tags": "#イスラームを知る #イスラーム #クルアーン #信仰 #心の平和 #対話"
    },
    "ko": {
      "label": "이슬람이란?",
      "question": "쉬운 말로, 이슬람이란 무엇인가요?",
      "myth": "이슬람은 두려움과 금지로 가득한 종교다",
      "reality": "이슬람은 가까이 계시고 자비로우신 유일한 하나님을 믿는 신앙입니다. 무슬림에게 그것은 무엇보다 창조주와의 신뢰 관계입니다.",
      "points": [
        {
          "t": "하나의 단어, 하나의 어근",
          "b": "‘이슬람(Islam)’은 아랍어 어근 s-l-m에서 유래했으며, 평화와 하나님께 자신을 맡기는 태도를 뜻합니다."
        },
        {
          "t": "다섯 기둥",
          "b": "신앙을 고백하고, 기도하며, 나눔을 실천하고, 라마단에 금식하며, 여건이 될 때 메카로 순례를 떠납니다."
        }
      ],
      "meaning": "나의 종들이 너에게 나에 대해 묻는다면, 나는 가까이 있노라. 나를 부르는 이의 부름에 응답하노라.",
      "reflection": "중개자 없는, 창조주와의 직접적인 관계.",
      "tags": "#이슬람알아보기 #이슬람 #꾸란 #신앙 #영성 #대화"
    },
    "fa": {
      "label": "اسلام چیست؟",
      "question": "اسلام به زبان ساده چیست؟",
      "myth": "اسلام دین ترس و ممنوعیت‌هاست",
      "reality": "اسلام ایمان به خدای یگانه، نزدیک و مهربان است. برای مسلمانان، پیش از هر چیز رابطه‌ای بر پایه اعتماد با آفریدگار است.",
      "points": [
        {
          "t": "یک واژه، یک ریشه",
          "b": "واژه «اسلام» از ریشه عربی س-ل-م است که به صلح و سپردن دل به خدا اشاره دارد."
        },
        {
          "t": "پنج ستون",
          "b": "گواهی به ایمان، نماز، زکات، روزه رمضان و حج خانه خدا در صورت توانایی."
        }
      ],
      "meaning": "و هنگامی که بندگانم از تو درباره من بپرسند، من بسیار نزدیکم: دعای دعاکننده را هنگامی که مرا بخواند اجابت می‌کنم.",
      "reflection": "ارتباط مستقیم با خدا، بدون هیچ واسطه‌ای.",
      "tags": "#آشنایی_با_اسلام #اسلام #قرآن #ایمان #معنویت #گفتگو"
    },
    "ar": {
      "label": "ما هو الإسلام؟",
      "question": "ما هو الإسلام بكلمات بسيطة؟",
      "myth": "الإسلام دين خوف ومنع وقيود",
      "reality": "الإسلام هو الإيمان بإله واحد قريب ورحيم. وبالنسبة للمسلمين، هو قبل كل شيء علاقة ثقة وطمأنينة مع الله.",
      "points": [
        {
          "t": "كلمة وجذرها",
          "b": "كلمة «الإسلام» ترتبط بجذر «س ل م» الذي يدل على السلام، وتعني تسليم القلب والانقياد الطوعي لله."
        },
        {
          "t": "خمسة أركان",
          "b": "الشهادتان، إقامة الصلاة، إيتاء الزكاة، صوم رمضان، وحج بيت الله لمن استطاع إليه سبيلاً."
        }
      ],
      "meaning": "إذا سألك عبادي عني فإني قريب منهم، أستجيب دعاء من دعاني بإخلاص دون وسيط.",
      "reflection": "علاقة مباشرة مع الله بلا وساطة.",
      "tags": "#التعريف_بالإسلام #الإسلام #القرآن #إيمان #طمأنينة #حوار"
    },
    "nl": {
      "label": "Wat is de Islam?",
      "question": "Wat is de Islam, in eenvoudige woorden?",
      "myth": "De Islam is een religie van angst en verboden",
      "reality": "De Islam is het geloof in één God die nabij en barmhartig is. Voor moslims is het bovenal een vertrouwensband met Hem.",
      "points": [
        {
          "t": "Een woord, een stam",
          "b": "«Islam» komt van de Arabische stam s-l-m, die verwijst naar vrede en je vol vertrouwen overgeven aan God."
        },
        {
          "t": "Vijf zuilen",
          "b": "Getuigen van het geloof, bidden, liefdadigheid geven, vasten in de Ramadan en – indien mogelijk – op bedevaart naar Mekka gaan."
        }
      ],
      "meaning": "Wanneer Mijn dienaren jou naar Mij vragen: Ik ben nabij. Ik verhoor het gebed van degene die Mij aanroept.",
      "reflection": "Een directe band, zonder tussenpersoon.",
      "tags": "#ontdekdeislam #islam #koran #geloof #spiritualiteit #dialoog"
    },
    "sw": {
      "label": "Uislamu ni nini?",
      "question": "Uislamu ni nini kwa maneno rahisi?",
      "myth": "Uislamu ni dini ya hofu na makatazo",
      "reality": "Uislamu ni imani kwa Mungu Mmoja aliye karibu na mwenye huruma. Kwa Waislamu, ni uhusiano wa uaminifu na Muumba kabla ya yote.",
      "points": [
        {
          "t": "Neno na mzizi wake",
          "b": "“Uislamu” unatokana na mzizi wa Kiarabu s-l-m, unaomaanisha amani na kujikabidhi kwa Mungu kwa hiari."
        },
        {
          "t": "Nguzo tano",
          "b": "Kushuhudia imani, kuswali, kutoa zaka, kufunga Ramadhani, na kuhiji Makka kwa mwenye uwezo."
        }
      ],
      "meaning": "Na waja Wangu watakapokuuliza kuhusu Mimi, basi hakika Mimi niko karibu: ninaitikia wito wa mwenye kuomba anaponiomba.",
      "reflection": "Uhusiano wa moja kwa moja na Mungu, bila mpatanishi.",
      "tags": "#ujueuislamu #uislamu #qurani #imani #kiroho #mazungumzo"
    },
    "ha": {
      "label": "Menene Musulunci?",
      "question": "Menene Musulunci, a cikin sauƙin magana?",
      "myth": "Musulunci addinin tsoro da hani ne kawai",
      "reality": "Musulunci imani ne da Allah Maɗaukaki guda ɗaya, Makusanci kuma Mai jinƙai. Ga Musulmi, abu na farko shi ne alaƙar amincewa da Mahalicci.",
      "points": [
        {
          "t": "Kalma ɗaya, asali ɗaya",
          "b": "“Musulunci” (Islam) ya samo asali daga kalmar Larabci s-l-m, wadda ke nufin salama da miƙa wuya ga Allah da zuciya ɗaya."
        },
        {
          "t": "Ginshiƙai biyar",
          "b": "Shaidar imani, sallah, zakka, azumin Ramadan, da aikin Hajji a Makka ga wanda ya sami iko."
        }
      ],
      "meaning": "Idan bayina suka tambaye ka game da Ni, lalle Ni ina kusa: ina amsa addu'ar mai roƙo idan ya roƙe Ni.",
      "reflection": "Alaƙa kai tsaye da Allah, ba tare da matsakaici ba.",
      "tags": "#fahimtarmusulunci #musulunci #alqurani #imani #ruhaniyya #tattaunawa"
    },
    "pl": {
      "label": "Czym jest islam?",
      "question": "Czym jest islam, mówiąc najprościej?",
      "myth": "Islam to religia strachu i zakazów",
      "reality": "Islam to wiara w jednego Boga, który jest bliski i miłosierny. Dla muzułmanów to przede wszystkim relacja zaufania ze Stwórcą.",
      "points": [
        {
          "t": "Słowo i jego rdzeń",
          "b": "Słowo „islam” pochodzi od arabskiego rdzenia s-l-m, który oznacza pokój oraz powierzenie siebie Bogu."
        },
        {
          "t": "Pięć filarów",
          "b": "Wyznanie wiary, modlitwa, jałmużna, post w ramadanie oraz pielgrzymka do Mekki, jeśli pozwalają na to siły i środki."
        }
      ],
      "meaning": "A kiedy moi słudzy zapytają cię o Mnie, to Ja jestem blisko: odpowiadam na wezwanie każdego, kto Mnie wzywa.",
      "reflection": "Bezpośrednia relacja z Bogiem, bez pośredników.",
      "tags": "#poznajislam #islam #koran #wiara #duchowosc #dialog"
    },
    "uk": {
      "label": "Що таке Іслам?",
      "question": "Що таке Іслам простими словами?",
      "myth": "Іслам — це релігія страху та заборон",
      "reality": "Іслам — це віра в Єдиного Бога, Близького і Милосердного. Для мусульман це передусім стосунки довіри з Творцем.",
      "points": [
        {
          "t": "Слово та його корінь",
          "b": "Слово «Іслам» походить від арабського кореня с-л-м, що означає мир і довіру Богові."
        },
        {
          "t": "П'ять стовпів",
          "b": "Свідчення віри, молитва, милостиня, піст у Рамадан і паломництво до Мекки за можливості."
        }
      ],
      "meaning": "Коли Мої слуги питають тебе про Мене, то Я близько: Я відповідаю на поклик того, хто кличе Мене.",
      "reflection": "Прямий зв'язок із Богом без посередників.",
      "tags": "#пізнатиіслам #іслам #коран #віра #духовність #діалог"
    },
    "vi": {
      "label": "Hồi giáo là gì?",
      "question": "Bằng những lời đơn giản, Hồi giáo là gì?",
      "myth": "Hồi giáo là một tôn giáo của sự sợ hãi và cấm đoán",
      "reality": "Hồi giáo là đức tin vào một Thượng đế duy nhất, gần gũi và giàu lòng thương xót. Với người Hồi giáo, đó trước hết là mối quan hệ tin cậy với Ngài.",
      "points": [
        {
          "t": "Một từ, một gốc nghĩa",
          "b": "“Islam” bắt nguồn từ gốc từ tiếng Ả Rập s-l-m, gợi lên sự bình an và việc phó thác bản thân nơi Thượng đế."
        },
        {
          "t": "Năm trụ cột",
          "b": "Tuyên xưng đức tin, cầu nguyện, làm từ thiện, nhịn ăn trong tháng Ramadan và nếu có điều kiện thì hành hương đến Mecca."
        }
      ],
      "meaning": "Khi các tôi tớ của Ta hỏi ngươi về Ta, quả thật Ta rất gần: Ta đáp lại lời khẩn cầu của người gọi đến Ta.",
      "reflection": "Một mối liên kết trực tiếp, không cần người trung gian.",
      "tags": "#timhieuhoigiao #hoigiao #quran #ductin #tamlinh #doithoai"
    },
    "th": {
      "label": "อิสลามคืออะไร?",
      "question": "พูดแบบเข้าใจง่าย อิสลามคืออะไร?",
      "myth": "อิสลามเป็นศาสนาแห่งความกลัวและข้อห้าม",
      "reality": "อิสลามคือศรัทธาในพระเจ้าองค์เดียวที่ทรงใกล้ชิดและเปี่ยมด้วยความเมตตา สำหรับมุสลิมแล้ว สิ่งนี้คือความสัมพันธ์แห่งความไว้วางใจที่มีต่อพระองค์เหนือสิ่งอื่นใด",
      "points": [
        {
          "t": "หนึ่งคำ หนึ่งรากศัพท์",
          "b": "คำว่า “อิสลาม” มาจากรากศัพท์ภาษาอาหรับ s-l-m ซึ่งสื่อถึงความสันติ และการมอบหมายตนต่อพระเจ้า"
        },
        {
          "t": "หลักปฏิบัติ 5 ประการ",
          "b": "การปฏิญาณตนในศรัทธา การละหมาด การบริจาคทาน การถือศีลอดในเดือนรอมฎอน และการทำฮัจญ์ที่นครมักกะฮ์หากมีความสามารถ"
        }
      ],
      "meaning": "และเมื่อบ่าวของข้าถามเจ้าเกี่ยวกับข้า แท้จริงข้านั้นอยู่ใกล้ ข้าตอบรับคำวิงวอนของผู้วิงวอนเมื่อเขาวิงวอนต่อข้า",
      "reflection": "ความสัมพันธ์โดยตรงกับพระเจ้า โดยไม่ต้องมีสื่อกลาง",
      "tags": "#รู้จักอิสลาม #อิสลาม #อัลกุรอาน #ศรัทธา #ความสงบใจ #พูดคุยแลกเปลี่ยน"
    },
    "ms": {
      "label": "Apakah itu Islam?",
      "question": "Apakah itu Islam dengan kata-kata yang mudah?",
      "myth": "Islam ialah agama ketakutan dan larangan",
      "reality": "Islam ialah keimanan kepada Tuhan Yang Esa, Maha Dekat lagi Maha Penyayang. Bagi umat Islam, ia adalah hubungan kepercayaan secara langsung dengan Pencipta.",
      "points": [
        {
          "t": "Satu perkataan, satu akar",
          "b": "“Islam” berasal daripada kata akar Arab s-l-m yang membawa maksud keamanan dan penyerahan diri dengan tenang kepada Tuhan."
        },
        {
          "t": "Lima rukun",
          "b": "Mengucap syahadah, menunaikan solat, berzakat, berpuasa pada bulan Ramadan dan menunaikan haji ke Mekah jika berkemampuan."
        }
      ],
      "meaning": "Dan apabila hamba-hamba-Ku bertanya kepadamu tentang Aku, maka sesungguhnya Aku dekat: Aku memperkenankan doa orang yang berdoa apabila dia berdoa kepada-Ku.",
      "reflection": "Hubungan langsung dengan Tuhan, tanpa perantara.",
      "tags": "#mengenaliislam #islam #alquran #iman #kerohanian #dialog"
    },
    "tl": {
      "label": "Ano ang Islam?",
      "question": "Ano ang Islam, sa simpleng pananalita?",
      "myth": "Ang Islam ay relihiyon ng takot at puro bawal",
      "reality": "Ang Islam ay pananampalataya sa Nag-iisang Diyos na malapit at maawain. Para sa mga Muslim, ito ay higit sa lahat isang ugnayan ng tiwala sa Maylikha.",
      "points": [
        {
          "t": "Isang salita, isang ugat",
          "b": "Ang “Islam” ay mula sa ugat na Arabeng s-l-m, na nagpapahiwatig ng kapayapaan at taos-pusong pagpapasakop sa Diyos."
        },
        {
          "t": "Limang haligi",
          "b": "Pagpapahayag ng pananampalataya, pagdarasal, pagbibigay ng kawanggawa, pag-aayuno sa Ramadan, at paglalakbay sa Mecca kung may kakayahan."
        }
      ],
      "meaning": "Kapag nagtanong sa iyo ang Aking mga lingkod tungkol sa Akin, tunay na Ako ay malapit: sinasagot Ko ang panalangin ng sinumang tumatawag sa Akin.",
      "reflection": "Direktang ugnayan sa Diyos, walang tagapamagitan.",
      "tags": "#tuklasinangislam #islam #quran #pananampalataya #espirituwalidad #diyalogo"
    }
  },
  "one-god": {
    "es": {
      "label": "Un Dios único",
      "question": "¿Adoran los musulmanes a un Dios «diferente»?",
      "myth": "Los musulmanes adoran a un dios distinto",
      "reality": "«Alá» es simplemente la palabra árabe para decir «Dios». Los cristianos de habla árabe también la usan en sus oraciones.",
      "points": [
        {
          "t": "La unicidad en el centro",
          "b": "El corazón de la fe musulmana es creer en un Dios único, sin asociados ni intermediarios."
        },
        {
          "t": "Un Dios cercano",
          "b": "El Corán presenta a un Creador misericordioso al que cualquiera puede dirigirse directamente."
        }
      ],
      "meaning": "Di: «Él es Dios, Uno. Dios, el Absoluto. No ha engendrado ni ha sido engendrado, y no hay nadie igual a Él.»",
      "reflection": "Un solo Dios, una relación directa.",
      "tags": "#descubrirelislam #ala #unicidad #coran #fe #preguntassobreelislam"
    },
    "pt": {
      "label": "Um Deus único",
      "question": "Os muçulmanos adoram um Deus «diferente»?",
      "myth": "Os muçulmanos adoram um deus diferente",
      "reality": "«Allah» é simplesmente a palavra árabe para «Deus». Cristãos de língua árabe também a utilizam em suas orações.",
      "points": [
        {
          "t": "A unicidade no centro",
          "b": "O coração da fé muçulmana é a crença em um Deus único, sem associados nem intermediários."
        },
        {
          "t": "Um Deus próximo",
          "b": "O Alcorão apresenta um Criador misericordioso, com quem qualquer pessoa pode falar diretamente."
        }
      ],
      "meaning": "Dize: «Ele é Deus, Único. Deus, o Absoluto. Não gerou nem foi gerado, e ninguém é comparável a Ele.»",
      "reflection": "Um só Deus, uma relação direta.",
      "tags": "#descobriroisla #allah #unicidade #alcorao #fe #duvidassobreoisla"
    },
    "zh": {
      "label": "独一的主宰",
      "question": "穆斯林崇拜的是“另一位”神吗？",
      "myth": "穆斯林崇拜一位不同的神",
      "reality": "“安拉”（Allah）只是阿拉伯语中“神 / 上帝”的意思。说阿拉伯语的基督徒在祈祷时也同样使用这个词。",
      "points": [
        {
          "t": "核心是独一性",
          "b": "穆斯林信仰的核心是相信独一的造物主，祂没有任何伙伴，也不需要任何中间人。"
        },
        {
          "t": "亲近人的造物主",
          "b": "《古兰经》所呈现的是一位仁慈的造物主，每个人都可以直接向祂倾诉。"
        }
      ],
      "meaning": "你说：“祂是真主，是独一的主；真主是万物所仰赖的；祂没有生产，也没有被生产；没有任何物可以做祂的匹敌。”",
      "reflection": "独一的造物主，直接的关系。",
      "tags": "#认识伊斯兰 #安拉 #独一真主 #古兰经 #信仰 #了解伊斯兰"
    },
    "hi": {
      "label": "एक ईश्वर",
      "question": "क्या मुसलमान किसी “अलग” ईश्वर को पूजते हैं?",
      "myth": "मुसलमान किसी अलग भगवान की पूजा करते हैं",
      "reality": "“अल्लाह” केवल अरबी भाषा में “ईश्वर” के लिए शब्द है। अरबी बोलने वाले ईसाई भी अपनी प्रार्थनाओं में यही शब्द उपयोग करते हैं।",
      "points": [
        {
          "t": "केंद्र में एकेश्वरवाद",
          "b": "इस्लामी आस्था का सार एक ईश्वर में विश्वास है, जिसका कोई साझीदार या मध्यस्थ नहीं है।"
        },
        {
          "t": "करीब रहने वाला रचयिता",
          "b": "क़ुरआन एक दयालु सृष्टिकर्ता को दर्शाता है, जिससे कोई भी व्यक्ति सीधे संवाद कर सकता है।"
        }
      ],
      "meaning": "कहो: “वह ईश्वर एक है। ईश्वर सबसे बेनियाज़ और सबका आधार है। न उसने किसी को जन्म दिया और न वह किसी से जन्मा, और कोई उसके बराबर नहीं है।”",
      "reflection": "एक ईश्वर, एक सीधा रिश्ता।",
      "tags": "#इस्लामकोजानें #अल्लाह #एकेश्वरवाद #क़ुरआन #आस्था #इस्लामकेसवाल"
    },
    "bn": {
      "label": "এক স্রষ্টা",
      "question": "মুসলিমরা কি কোনো “ভিন্ন” ঈশ্বরের উপাসনা করেন?",
      "myth": "মুসলিমরা ভিন্ন এক দেবতার পূজা করেন",
      "reality": "“আল্লাহ” হলো আরবি ভাষায় “স্রষ্টা” বা “ঈশ্বর” বোঝানোর শব্দ। আরবিভাষী খ্রিস্টানরাও তাঁদের প্রার্থনায় এই শব্দটি ব্যবহার করেন।",
      "points": [
        {
          "t": "কেন্দ্রে একত্ববাদ",
          "b": "মুসলিম বিশ্বাসের মূল ভিত্তি হলো এক স্রষ্টায় বিশ্বাস, যাঁর কোনো অংশীদার বা মধ্যস্থতাকারী নেই।"
        },
        {
          "t": "একজন নিকটবর্তী স্রষ্টা",
          "b": "কুরআন এমন এক করুণাময় স্রষ্টার কথা বলে, যাঁর সাথে যে কেউ সরাসরি কথা বলতে পারেন।"
        }
      ],
      "meaning": "বলুন: “তিনি আল্লাহ, একক। আল্লাহ, স্বয়ংসম্পূর্ণ। তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি, আর তাঁর সমতুল্য কেউ নেই।”",
      "reflection": "একই স্রষ্টা, সরাসরি সম্পর্ক।",
      "tags": "#ইসলামজানুন #আল্লাহ #একত্ববাদ #কুরআন #বিশ্বাস #ইসলামসম্পর্কেপ্রশ্ন"
    },
    "ru": {
      "label": "Единый Бог",
      "question": "Поклоняются ли мусульмане «другому» Богу?",
      "myth": "Мусульмане поклоняются другому богу",
      "reality": "«Аллах» — это арабское слово, означающее «Бог». Арабоязычные христиане тоже используют его в своих молитвах.",
      "points": [
        {
          "t": "Единобожие в центре",
          "b": "Сердцевина мусульманской веры — вера в Единого Бога без сотоварищей и посредников."
        },
        {
          "t": "Близкий Творец",
          "b": "Коран говорит о Милосердном Творце, к Которому каждый человек может обратиться напрямую."
        }
      ],
      "meaning": "Скажи: «Он — Бог Единый. Бог Самодостаточный. Он не родил и не был рождён, и нет никого, равного Ему».",
      "reflection": "Единый Бог, прямая связь.",
      "tags": "#открытьислам #аллах #единобожие #коран #вера #вопросыобисламе"
    },
    "ur": {
      "label": "ایک خدا",
      "question": "کیا مسلمان کسی «الگ» خدا کی عبادت کرتے ہیں؟",
      "myth": "مسلمان کسی مختلف معبود کو مانتے ہیں",
      "reality": "«اللہ» عربی زبان میں «خدا» کا لفظ ہے۔ عربی بولنے والے عیسائی بھی اپنی دعاؤں میں یہی لفظ استعمال کرتے ہیں۔",
      "points": [
        {
          "t": "مرکز میں توحید",
          "b": "مسلم عقیدے کا دل ایک خدا پر ایمان ہے، جس کا کوئی شریک یا واسطہ نہیں۔"
        },
        {
          "t": "قریب رہنے والا رب",
          "b": "قرآن ایک رحیم خالق کا تعارف کراتا ہے جس سے ہر انسان براہِ راست بات کر سکتا ہے۔"
        }
      ],
      "meaning": "کہہ دیجیے: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس نے کسی کو جنا اور نہ وہ جنا گیا، اور کوئی اس کے برابر نہیں۔",
      "reflection": "ایک خدا، براہِ راست تعلق۔",
      "tags": "#اسلام_کو_جانیں #اللہ #توحید #قرآن #ایمان #اسلامی_سوالات"
    },
    "id": {
      "label": "Tuhan Yang Esa",
      "question": "Apakah umat Islam menyembah Tuhan yang “berbeda”?",
      "myth": "Umat Islam menyembah tuhan yang berbeda",
      "reality": "“Allah” hanyalah kata dalam bahasa Arab untuk “Tuhan”. Umat Kristen berbahasa Arab juga menggunakan kata yang sama dalam doa mereka.",
      "points": [
        {
          "t": "Keesaan sebagai inti",
          "b": "Inti keimanan Islam adalah percaya kepada Tuhan Yang Maha Esa, tanpa sekutu dan tanpa perantara."
        },
        {
          "t": "Tuhan yang dekat",
          "b": "Al-Qur'an memperkenalkan Sang Pencipta yang Maha Penyayang, yang dapat disapa secara langsung oleh siapa pun."
        }
      ],
      "meaning": "Katakanlah: “Dialah Allah, Yang Maha Esa. Allah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan, dan tidak ada sesuatu pun yang setara dengan Dia.”",
      "reflection": "Satu Tuhan, hubungan yang langsung.",
      "tags": "#mengenalislam #allah #tauhid #alquran #iman #tanyatentangislam"
    },
    "de": {
      "label": "Ein einziger Gott",
      "question": "Beten Muslime einen „anderen“ Gott an?",
      "myth": "Muslime beten einen anderen Gott an",
      "reality": "„Allah“ ist schlicht das arabische Wort für „Gott“. Auch arabischsprachige Christen verwenden es in ihren Gebeten.",
      "points": [
        {
          "t": "Die Einheit im Zentrum",
          "b": "Der Kern des muslimischen Glaubens ist der Glaube an einen einzigen Gott, ohne Teilhaber und ohne Vermittler."
        },
        {
          "t": "Ein naher Gott",
          "b": "Der Koran beschreibt einen barmherzigen Schöpfer, an den sich jeder Mensch direkt wenden kann."
        }
      ],
      "meaning": "Sprich: „Er ist Gott, ein Einziger. Gott, der Absolute. Er hat weder gezeugt noch wurde Er gezeugt, und niemand ist Ihm gleich.“",
      "reflection": "Ein Gott, eine direkte Verbindung.",
      "tags": "#islamentdecken #allah #gottesbild #koran #glaube #fragenzumislam"
    },
    "tr": {
      "label": "Tek İlah",
      "question": "Müslümanlar “başka” bir Tanrı'ya mı inanıyor?",
      "myth": "Müslümanlar farklı bir tanrıya tapıyor",
      "reality": "“Allah” kelimesi Arapçada doğrudan “Tanrı” demektir. Arapça konuşan Hristiyanlar da dualarında aynı kelimeyi kullanır.",
      "points": [
        {
          "t": "Merkezde tevhid",
          "b": "İslam inancının özü, ortağı ve aracısı olmayan Tek Allah'a imandır."
        },
        {
          "t": "Yakın olan Yaratıcı",
          "b": "Kur'an, herkesin doğrudan yönelip konuşabileceği merhametli bir Yaratıcı'yı anlatır."
        }
      ],
      "meaning": "De ki: O Allah birdir. Allah Samed'dir (her şey O'na muhtaçtır). Doğurmamış ve doğrulmamıştır. Hiçbir şey O'na denk değildir.",
      "reflection": "Tek Yaratıcı, doğrudan bir ilişki.",
      "tags": "#islamikessfet #allah #tevhid #kuran #iman #islamsorulari"
    },
    "it": {
      "label": "Un Dio unico",
      "question": "I musulmani adorano un Dio «diverso»?",
      "myth": "I musulmani adorano un dio diverso",
      "reality": "«Allah» è semplicemente la parola araba per dire «Dio». Anche i cristiani di lingua araba la usano nelle loro preghiere.",
      "points": [
        {
          "t": "L'unicità al centro",
          "b": "Il cuore della fede musulmana è credere in un Dio unico, senza associati né intermediari."
        },
        {
          "t": "Un Dio vicino",
          "b": "Il Corano presenta un Creatore misericordioso, al quale ciascuno può rivolgersi direttamente."
        }
      ],
      "meaning": "Di': «Egli è Dio, l'Unico. Dio, l'Assoluto. Non ha generato e non è stato generato, e nessuno è uguale a Lui.»",
      "reflection": "Un solo Dio, un legame diretto.",
      "tags": "#scoprirelislam #allah #unicita #corano #fede #domandesullislam"
    },
    "ja": {
      "label": "唯一の神",
      "question": "ムスリムは「別の神」を礼拝しているのですか？",
      "myth": "ムスリムは異なる神を拝んでいる",
      "reality": "「アッラー」は単にアラビア語で「神」を意味する言葉です。アラビア語を話すキリスト教徒も祈りの中で同じ言葉を使います。",
      "points": [
        {
          "t": "中心にある唯一性",
          "b": "イスラームの信仰の核は、並ぶものも仲介者もいない唯一の神を信じることです。"
        },
        {
          "t": "すぐ近くにおられる神",
          "b": "クルアーンは、誰でも直接語りかけることのできる慈悲深い創造主の姿を描いています。"
        }
      ],
      "meaning": "言え。「かれは神、唯一のお方。神は万物の頼りどころ。産むこともなく、産まれたこともなく、かれに並ぶものは何ひとつない。」",
      "reflection": "唯一の神と、直接結ばれる関係。",
      "tags": "#イスラームを知る #アッラー #唯一性 #クルアーン #信仰 #イスラームの疑問"
    },
    "ko": {
      "label": "유일하신 하나님",
      "question": "무슬림은 ‘다른’ 신을 믿나요?",
      "myth": "무슬림은 다른 신을 숭배한다",
      "reality": "‘알라(Allah)’는 단지 아랍어로 ‘하나님(신)’을 뜻하는 단어입니다. 아랍어를 사용하는 기독교인들도 기도할 때 같은 단어를 사용합니다.",
      "points": [
        {
          "t": "중심에 있는 유일성",
          "b": "무슬림 신앙의 핵심은 동반자도, 중개자도 없는 유일하신 하나님에 대한 믿음입니다."
        },
        {
          "t": "가까이 계신 하나님",
          "b": "꾸란은 누구나 직접 마음을 담아 대화할 수 있는 자비로운 창조주를 보여줍니다."
        }
      ],
      "meaning": "말하라. “그분은 하나님, 오직 한 분이시다. 하나님은 모든 것의 의지처이시며, 낳지도 않으셨고 태어나지도 않으셨으며, 그분과 견줄 자 아무도 없노라.”",
      "reflection": "한 분의 하나님, 직접적인 관계.",
      "tags": "#이슬람알아보기 #알라 #유일성 #꾸란 #신앙 #이슬람질문"
    },
    "fa": {
      "label": "خدای یگانه",
      "question": "آیا مسلمانان خدای «دیگری» را می‌پرستند؟",
      "myth": "مسلمانان خدای متفاوتی را می‌پرستند",
      "reality": "«الله» واژه عربی برای «خدا» است. مسیحیان عرب‌زبان نیز در نیایش‌های خود از همین واژه استفاده می‌کنند.",
      "points": [
        {
          "t": "یکتاپرستی در مرکز",
          "b": "قلب ایمان اسلامی باور به خدای یگانه است، بی‌هیچ شریک و واسطه‌ای."
        },
        {
          "t": "خدایی نزدیک",
          "b": "قرآن آفریدگاری مهربان را معرفی می‌کند که هر کس می‌تواند بی‌واسطه با او سخن بگوید."
        }
      ],
      "meaning": "بگو: او خدای یکتاست. خدایی که همه به او نیازمندند. نزاده و زاده نشده است، و هیچ‌کس همتای او نیست.",
      "reflection": "یک خدا، یک رابطه مستقیم.",
      "tags": "#آشنایی_با_اسلام #الله #توحید #قرآن #ایمان #پرسش_درباره_اسلام"
    },
    "ar": {
      "label": "إله واحد أحد",
      "question": "هل يعبد المسلمون إلهاً «مختلفاً»؟",
      "myth": "المسلمون يعبدون إلهاً آخر مختلفاً",
      "reality": "«الله» هو الاسم العربي للخالق الواحد. والمسيحيون واليهود الناطقون بالعربية يستخدمون لفظ «الله» أيضاً في صلواتهم.",
      "points": [
        {
          "t": "التوحيد في جوهر العقيدة",
          "b": "أساس الإيمان في الإسلام هو الاعتقاد بإله واحد أحد، لا شريك له ولا وسيط بينه وبين عباده."
        },
        {
          "t": "رب قريب رحيم",
          "b": "يقدّم القرآن صورة خالقٍ رحيمٍ يسمع مناجاة كل إنسان متى دعاه."
        }
      ],
      "meaning": "قل يا محمد للناس: هو الله الواحد الأحد، المقصود في كل الحاجات، لم يلد ولم يولد، وليس له مثيل ولا شبيه.",
      "reflection": "إله واحد، وصلة مباشرة.",
      "tags": "#التعريف_بالإسلام #الله #التوحيد #القرآن #إيمان #أسئلة_عن_الإسلام"
    },
    "nl": {
      "label": "Eén God",
      "question": "Aanbidden moslims een «andere» God?",
      "myth": "Moslims aanbidden een andere god",
      "reality": "«Allah» is simpelweg het Arabische woord voor «God». Arabischsprekende christenen gebruiken het ook in hun gebeden.",
      "points": [
        {
          "t": "Eenheid als kern",
          "b": "Het hart van het islamitisch geloof is het geloof in één God, zonder deelgenoten en zonder tussenpersoon."
        },
        {
          "t": "Een nabije God",
          "b": "De Koran toont een barmhartige Schepper tot wie iedereen zich rechtstreeks kan richten."
        }
      ],
      "meaning": "Zeg: «Hij is God, de Enige. God, de Onafhankelijke. Hij heeft niet verwekt en is niet verwekt, en niets is aan Hem gelijk.»",
      "reflection": "Eén God, een directe relatie.",
      "tags": "#ontdekdeislam #allah #eenheid #koran #geloof #vragenoverislam"
    },
    "sw": {
      "label": "Mungu Mmoja",
      "question": "Je, Waislamu wanaabudu Mungu “mwingine”?",
      "myth": "Waislamu wanaabudu mungu tofauti",
      "reality": "“Allah” ni neno la Kiarabu lenye maana ya “Mungu”. Wakristo wanaozungumza Kiarabu pia hutumia neno hilo katika sala zao.",
      "points": [
        {
          "t": "Umoja kiini cha imani",
          "b": "Kiini cha imani ya Kiislamu ni kumwamini Mungu Mmoja, bila mshirika wala mpatanishi."
        },
        {
          "t": "Mungu aliye karibu",
          "b": "Qur'ani inamwelezea Muumba mwenye huruma ambaye kila mtu anaweza kuzungumza naye moja kwa moja."
        }
      ],
      "meaning": "Sema: “Yeye ni Mwenyezi Mungu Mmoja. Mungu anayetegemewa kwa kila jambo. Hakuzaa wala hakuzaliwa, na hakuna yeyote anayefanana Naye.”",
      "reflection": "Mungu mmoja, uhusiano wa moja kwa moja.",
      "tags": "#ujueuislamu #allah #upwekewamungu #qurani #imani #maswaliyauislamu"
    },
    "ha": {
      "label": "Allah Guda Ɗaya",
      "question": "Shin Musulmi suna bauta wa wani “daban” Allah ne?",
      "myth": "Musulmi suna bauta wa wani abin bauta na daban",
      "reality": "“Allah” kalma ce ta Larabci da ke nufin “Ubangiji”. Kiristocin da ke magana da Larabci ma suna amfani da ita a addu'o'insu.",
      "points": [
        {
          "t": "Kaɗaita Allah a tsakiya",
          "b": "Tushen imanin Musulunci shi ne gaskata Allah Guda Ɗaya, ba shi da abokin tarayya ko matsakaici."
        },
        {
          "t": "Ubangiji Makusanci",
          "b": "Alƙur'ani yana gabatar da Mahalicci Mai jinƙai wanda kowa zai iya tattaunawa da Shi kai tsaye."
        }
      ],
      "meaning": "Ka ce: “Shi ne Allah Makaɗaici. Allah abin nufi da dukkan buƙatu. Bai haifa ba kuma ba a haife Shi ba, kuma babu wani da ya yi daidai da Shi.”",
      "reflection": "Allah guda ɗaya, alaƙa ta kai tsaye.",
      "tags": "#fahimtarmusulunci #allah #tauhidi #alqurani #imani #tambayoyi"
    },
    "pl": {
      "label": "Jeden Bóg",
      "question": "Czy muzułmanie czczą „innego” Boga?",
      "myth": "Muzułmanie czczą innego boga",
      "reality": "„Allah” to po prostu arabskie słowo oznaczające „Boga”. Arabskojęzyczni chrześcijanie również używają go w swoich modlitwach.",
      "points": [
        {
          "t": "Jedność w centrum",
          "b": "Sercem wiary muzułmańskiej jest wiara w jednego Boga, bez współtowarzyszy i pośredników."
        },
        {
          "t": "Bóg, który jest blisko",
          "b": "Koran ukazuje miłosiernego Stwórcę, do którego każdy człowiek może zwrócić się bezpośrednio."
        }
      ],
      "meaning": "Powiedz: „On jest Bogiem Jedynym. Bóg, do którego wszyscy się zwracają. Nie zrodził i nie został zrodzony, i nikt nie jest Mu równy.”",
      "reflection": "Jeden Bóg, bezpośrednia więź.",
      "tags": "#poznajislam #allah #jedynosc #koran #wiara #pytaniaoislam"
    },
    "uk": {
      "label": "Єдиний Бог",
      "question": "Чи поклоняються мусульмани «іншому» Богові?",
      "myth": "Мусульмани поклоняються іншому богу",
      "reality": "«Аллах» — це просто арабське слово для «Бог». Арабомовні християни також уживають його у своїх молитвах.",
      "points": [
        {
          "t": "Єдність у центрі",
          "b": "Основа мусульманської віри — віра в Єдиного Бога без співтоваришів і посередників."
        },
        {
          "t": "Близький Творець",
          "b": "Коран описує Милосердного Творця, до Якого кожна людина може звернутися безпосередньо."
        }
      ],
      "meaning": "Скажи: «Він — Бог Єдиний. Бог Самодостатній. Він не народив і не був народжений, і немає нікого, рівного Йому».",
      "reflection": "Єдиний Бог, прямий зв'язок.",
      "tags": "#пізнатиіслам #аллах #єдинобожжя #коран #віра #питанняпроіслам"
    },
    "vi": {
      "label": "Một Thượng đế duy nhất",
      "question": "Người Hồi giáo có thờ phụng một vị thần “khác” không?",
      "myth": "Người Hồi giáo thờ một vị thần khác",
      "reality": "“Allah” đơn giản là từ tiếng Ả Rập chỉ “Thượng đế”. Người Cơ Đốc giáo nói tiếng Ả Rập cũng dùng từ này trong lời cầu nguyện của họ.",
      "points": [
        {
          "t": "Tính duy nhất ở trung tâm",
          "b": "Trọng tâm của đức tin Hồi giáo là niềm tin vào một Thượng đế duy nhất, không có đối tác và không cần trung gian."
        },
        {
          "t": "Một Thượng đế gần gũi",
          "b": "Kinh Qur'an khắc họa một Đấng Tạo Hóa nhân từ mà bất kỳ ai cũng có thể trò chuyện trực tiếp."
        }
      ],
      "meaning": "Hãy nói: “Ngài là Thượng đế, Đấng Duy Nhất. Thượng đế là Đấng Tuyệt Đối mà muôn loài nương tựa. Ngài không sinh ra ai và cũng không được sinh ra, và chẳng có gì sánh ngang được với Ngài.”",
      "reflection": "Một Thượng đế duy nhất, một mối liên kết trực tiếp.",
      "tags": "#timhieuhoigiao #allah #duynhat #quran #ductin #cauhoivehoigiao"
    },
    "th": {
      "label": "พระเจ้าองค์เดียว",
      "question": "มุสลิมเคารพภักดีพระเจ้า “คนละองค์” หรือเปล่า?",
      "myth": "มุสลิมนับถือพระเจ้าอีกองค์หนึ่ง",
      "reality": "“อัลลอฮ์” เป็นเพียงคำในภาษาอาหรับที่แปลว่า “พระเจ้า” ชาวคริสต์ที่พูดภาษาอาหรับก็ใช้คำนี้ในบทสวดภาวนาเช่นเดียวกัน",
      "points": [
        {
          "t": "ความเป็นหนึ่งเดียวคือหัวใจสำคัญ",
          "b": "แก่นแท้ของศรัทธาอิสลามคือความเชื่อในพระเจ้าองค์เดียว โดยไม่มีภาคีและไม่มีสื่อกลางใดๆ"
        },
        {
          "t": "พระเจ้าที่ทรงใกล้ชิด",
          "b": "อัลกุรอานกล่าวถึงพระผู้สร้างผู้ทรงเมตตา ซึ่งทุกคนสามารถสื่อสารกับพระองค์ได้โดยตรง"
        }
      ],
      "meaning": "จงกล่าวเถิด: “พระองค์คืออัลลอฮ์ผู้ทรงเอกะ อัลลอฮ์ผู้ทรงเป็นที่พึ่ง พระองค์ไม่ประสูติและไม่ทรงถูกประสูติ และไม่มีผู้ใดเสมอเหมือนพระองค์เลย”",
      "reflection": "พระเจ้าองค์เดียว ความสัมพันธ์โดยตรง",
      "tags": "#รู้จักอิสลาม #อัลลอฮ์ #ความเป็นเอกะ #อัลกุรอาน #ศรัทธา #คำถามอิสลาม"
    },
    "ms": {
      "label": "Tuhan Yang Esa",
      "question": "Adakah umat Islam menyembah Tuhan yang “berbeza”?",
      "myth": "Umat Islam menyembah tuhan yang berbeza",
      "reality": "“Allah” ialah perkataan bahasa Arab bagi “Tuhan”. Penganut Kristian berbahasa Arab juga menggunakan perkataan yang sama dalam doa mereka.",
      "points": [
        {
          "t": "Keesaan di terasnya",
          "b": "Teras akidah Islam ialah keimanan kepada Tuhan Yang Satu, tanpa sekutu dan tanpa perantara."
        },
        {
          "t": "Tuhan yang dekat",
          "b": "Al-Quran memperkenalkan Pencipta yang Maha Penyayang, yang boleh diseru secara langsung oleh sesiapa sahaja."
        }
      ],
      "meaning": "Katakanlah: “Dialah Allah Yang Maha Esa. Allah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan, dan tiada sesuatu pun yang setara dengan-Nya.”",
      "reflection": "Satu Tuhan, hubungan yang langsung.",
      "tags": "#mengenaliislam #allah #tauhid #alquran #iman #soalanislam"
    },
    "tl": {
      "label": "Nag-iisang Diyos",
      "question": "Sumasamba ba ang mga Muslim sa “ibang” Diyos?",
      "myth": "Ibang diyos ang sinasamba ng mga Muslim",
      "reality": "Ang “Allah” ay simpleng salitang Arabe para sa “Diyos”. Ginagamit din ito ng mga Kristiyanong nagsasalita ng Arabe sa kanilang mga dasal.",
      "points": [
        {
          "t": "Kaisahan sa sentro",
          "b": "Ang ubod ng pananampalatayang Islam ay ang paniniwala sa Nag-iisang Diyos, walang katambal at walang tagapamagitan."
        },
        {
          "t": "Diyos na malapit",
          "b": "Ipinakikilala ng Quran ang isang Maawaing Maylikha na maaaring kausapin nang direkta ng sinuman."
        }
      ],
      "meaning": "Sabihin mo: “Siya ang Diyos, ang Nag-iisa. Ang Diyos na Takbuhan ng lahat. Hindi Siya nagkaanak at hindi Siya ipinanganak, at walang sinumang katulad Niya.”",
      "reflection": "Isang Diyos, direktang ugnayan.",
      "tags": "#tuklasinangislam #allah #kaisahan #quran #pananampalataya #tanongtungkolsaislam"
    }
  },
  "prayer": {
    "es": {
      "label": "La oración",
      "question": "¿Por qué rezan los musulmanes 5 veces al día?",
      "myth": "La oración es una carga pesada",
      "reality": "Para quienes la practican, son cinco pausas breves al día para centrarse, agradecer y hablar con Dios.",
      "points": [
        {
          "t": "Pausas regulares",
          "b": "Cada oración dura unos minutos: un momento para detenerse, lejos del ruido y las pantallas."
        },
        {
          "t": "Un vínculo directo",
          "b": "No hace falta ningún intermediario: cada persona se dirige directamente a Dios y también puede invocarlo con sus propias palabras (du'a)."
        }
      ],
      "meaning": "Ciertamente Yo soy Dios; no hay más divinidad que Yo. Adórame y cumple la oración para recordarme.",
      "reflection": "La oración es ante todo una forma de recordar a Dios.",
      "tags": "#descubrirelislam #oracion #salat #espiritualidad #pazinterior #coran"
    },
    "pt": {
      "label": "A oração",
      "question": "Por que os muçulmanos oram 5 vezes por dia?",
      "myth": "A oração é um fardo pesado",
      "reality": "Para quem a pratica, são cinco pausas curtas ao longo do dia para se recentrar, agradecer e falar com Deus.",
      "points": [
        {
          "t": "Pausas regulares",
          "b": "Cada oração dura poucos minutos: um momento para desacelerar, longe do barulho e das telas."
        },
        {
          "t": "Um vínculo direto",
          "b": "Não é preciso nenhum intermediário: cada pessoa se dirige diretamente a Deus e também pode invocá-Lo com suas próprias palavras (du'a)."
        }
      ],
      "meaning": "Em verdade, Eu sou Deus: não há divindade além de Mim. Adora-Me, pois, e estabelece a oração para Minha lembrança.",
      "reflection": "A oração é antes de tudo um meio de lembrar-se de Deus.",
      "tags": "#descobriroisla #oracao #salat #espiritualidade #pazinterior #alcorao"
    },
    "zh": {
      "label": "礼拜",
      "question": "为什么穆斯林每天要礼拜5次？",
      "myth": "礼拜是一种沉重的负担",
      "reality": "对践行礼拜的人来说，这是每天五次短暂的暂停，用来静心、感恩，并与造物主对话。",
      "points": [
        {
          "t": "规律的暂停",
          "b": "每次礼拜只需几分钟：让人暂时远离喧嚣和手机屏幕，安静片刻。"
        },
        {
          "t": "直接的连接",
          "b": "不需要任何中间人：每个人都可以直接面向造物主，也可以用自己的语言向祂祈祷（杜阿）。"
        }
      ],
      "meaning": "我确是真主，除我外绝无应受崇拜的。你应当崇拜我，应当为记念我而谨守礼拜。",
      "reflection": "礼拜首先是一种记念造物主的方式。",
      "tags": "#认识伊斯兰 #礼拜 #心灵成长 #内心平静 #古兰经 #感恩"
    },
    "hi": {
      "label": "नमाज़",
      "question": "मुसलमान दिन में 5 बार नमाज़ क्यों पढ़ते हैं?",
      "myth": "नमाज़ एक भारी बोझ है",
      "reality": "इसे निभाने वालों के लिए यह दिन भर में पाँच छोटे विराम हैं ताकि मन शांत हो, आभार व्यक्त किया जाए और ईश्वर से बात की जा सके।",
      "points": [
        {
          "t": "नियमित विराम",
          "b": "हर नमाज़ में केवल कुछ मिनट लगते हैं: शोर और स्क्रीन से दूर खुद को संभालने का समय।"
        },
        {
          "t": "सीधा जुड़ाव",
          "b": "किसी मध्यस्थ की ज़रूरत नहीं: हर व्यक्ति सीधे ईश्वर से बात करता है और अपने शब्दों में भी प्रार्थना कर सकता है।"
        }
      ],
      "meaning": "निश्चय ही मैं ही ईश्वर हूँ: मेरे सिवा कोई पूज्य नहीं। इसलिए मेरी इबादत करो और मेरी याद के लिए नमाज़ कायम करो।",
      "reflection": "नमाज़ सबसे पहले ईश्वर को याद करने का एक माध्यम है।",
      "tags": "#इस्लामकोजानें #नमाज़ #प्रार्थना #आध्यात्मिकता #शांति #क़ुरआन"
    },
    "bn": {
      "label": "নামাজ (প্রার্থনা)",
      "question": "মুসলিমরা কেন দিনে ৫ বার নামাজ পড়েন?",
      "myth": "নামাজ একটি ভারী বোঝা বা বাধ্যবাধকতা",
      "reality": "যাঁরা এটি পালন করেন, তাঁদের কাছে এটি দিনে পাঁচটি ছোট বিরতি—মনকে স্থির করার, কৃতজ্ঞতা জানানোর এবং স্রষ্টার সাথে কথা বলার সময়।",
      "points": [
        {
          "t": "নিয়মিত বিরতি",
          "b": "প্রতিটি নামাজে কয়েক মিনিট সময় লাগে: কোলাহল ও স্ক্রিন থেকে দূরে একটু শান্ত হয়ে দাঁড়ানোর সুযোগ।"
        },
        {
          "t": "সরাসরি সংযোগ",
          "b": "কোনো মাধ্যমের প্রয়োজন নেই: সবাই সরাসরি স্রষ্টাকে ডাকতে পারেন এবং নিজের ভাষাতেও তাঁর কাছে দোয়া করতে পারেন।"
        }
      ],
      "meaning": "নিশ্চয়ই আমিই আল্লাহ: আমি ছাড়া কোনো উপাস্য নেই। অতএব আমার ইবাদত করুন এবং আমার স্মরণে নামাজ কায়েম করুন।",
      "reflection": "নামাজ মূলত স্রষ্টাকে স্মরণ করার একটি উপায়।",
      "tags": "#ইসলামজানুন #নামাজ #সালাত #আধ্যাত্মিকতা #মনেরশান্তি #কুরআন"
    },
    "ru": {
      "label": "Молитва",
      "question": "Зачем мусульмане молятся 5 раз в день?",
      "myth": "Молитва — это тяжёлая обязанность",
      "reality": "Для верующих это пять коротких пауз в течение дня, чтобы сосредоточиться, поблагодарить и обратиться к Богу.",
      "points": [
        {
          "t": "Регулярные паузы",
          "b": "Каждая молитва занимает несколько минут — время тишины вдали от суеты и экранов."
        },
        {
          "t": "Прямая связь",
          "b": "Посредники не нужны: человек обращается к Богу напрямую и может просить Его своими словами (дуа)."
        }
      ],
      "meaning": "Воистину, Я — Бог, нет божества, кроме Меня. Поклоняйся же Мне и совершай молитву для поминания Меня.",
      "reflection": "Молитва — прежде всего способ помнить о Боге.",
      "tags": "#открытьислам #молитва #намаз #духовность #покой #коран"
    },
    "ur": {
      "label": "نماز",
      "question": "مسلمان دن میں 5 بار نماز کیوں پڑھتے ہیں؟",
      "myth": "نماز ایک بھاری بوجھ ہے",
      "reality": "نماز پڑھنے والوں کے لیے یہ دن بھر میں پانچ مختصر وقفے ہیں تاکہ توجہ سمیٹیں، شکر ادا کریں اور خدا سے بات کریں۔",
      "points": [
        {
          "t": "باقاعدہ وقفے",
          "b": "ہر نماز صرف چند منٹ کی ہوتی ہے: شور اور اسکرینوں سے دور دل کو پرسکون کرنے کا وقت۔"
        },
        {
          "t": "براہِ راست رابطہ",
          "b": "کسی واسطے کی ضرورت نہیں: ہر شخص براہِ راست خدا سے مخاطب ہوتا ہے اور اپنے الفاظ میں دعا بھی کر سکتا ہے۔"
        }
      ],
      "meaning": "بے شک میں ہی اللہ ہوں، میرے سوا کوئی معبود نہیں؛ پس میری عبادت کرو اور میری یاد کے لیے نماز قائم کرو۔",
      "reflection": "نماز سب سے بڑھ کر خدا کو یاد رکھنے کا ذریعہ ہے۔",
      "tags": "#اسلام_کو_جانیں #نماز #دعا #روحانیت #اندرونی_سکون #قرآن"
    },
    "id": {
      "label": "Shalat",
      "question": "Mengapa umat Islam shalat 5 kali sehari?",
      "myth": "Shalat adalah beban yang berat",
      "reality": "Bagi yang menjalankannya, shalat adalah lima jeda singkat sepanjang hari untuk menenangkan diri, bersyukur, dan berbicara kepada Tuhan.",
      "points": [
        {
          "t": "Jeda yang teratur",
          "b": "Setiap shalat hanya berlangsung beberapa menit: waktu untuk hening sejenak, jauh dari kebisingan dan layar."
        },
        {
          "t": "Hubungan langsung",
          "b": "Tidak diperlukan perantara: setiap orang berbicara langsung kepada Tuhan dan juga dapat berdoa dengan kata-katanya sendiri."
        }
      ],
      "meaning": "Sesungguhnya Aku ini adalah Allah, tidak ada Tuhan selain Aku, maka sembahlah Aku dan dirikanlah shalat untuk mengingat-Ku.",
      "reflection": "Shalat terutama adalah cara untuk mengingat Tuhan.",
      "tags": "#mengenalislam #shalat #doa #spiritualitas #kedamaian #alquran"
    },
    "de": {
      "label": "Das Gebet",
      "question": "Warum beten Muslime 5-mal am Tag?",
      "myth": "Das Gebet ist eine schwere Belastung",
      "reality": "Für die Praktizierenden sind es fünf kurze Pausen am Tag, um innezuhalten, zu danken und mit Gott zu sprechen.",
      "points": [
        {
          "t": "Regelmäßige Pausen",
          "b": "Jedes Gebet dauert nur wenige Minuten: Zeit, um zur Ruhe zu kommen, fernab von Lärm und Bildschirmen."
        },
        {
          "t": "Eine direkte Verbindung",
          "b": "Es braucht keinen Vermittler: Jeder spricht direkt mit Gott und kann Ihn auch mit eigenen Worten bitten (Du'a)."
        }
      ],
      "meaning": "Wahrlich, Ich bin Gott; es gibt keine Gottheit außer Mir. So diene Mir und verrichte das Gebet zu Meinem Gedenken.",
      "reflection": "Das Gebet ist vor allem ein Weg, sich an Gott zu erinnern.",
      "tags": "#islamentdecken #gebet #salat #spiritualität #innererfrieden #koran"
    },
    "tr": {
      "label": "Namaz",
      "question": "Müslümanlar neden günde 5 vakit namaz kılar?",
      "myth": "Namaz ağır bir yüktür",
      "reality": "Kılanlar için namaz, gün içinde durup nefes almak, şükretmek ve Allah'la konuşmak için beş kısa moladır.",
      "points": [
        {
          "t": "Düzenli molalar",
          "b": "Her namaz yalnızca birkaç dakika sürer: gürültüden ve ekranlardan uzaklaşıp kalbi toparlama zamanıdır."
        },
        {
          "t": "Doğrudan bağ",
          "b": "Hiçbir aracı gerekmez: herkes doğrudan Allah'a yönelir ve kendi kelimeleriyle de dua edebilir."
        }
      ],
      "meaning": "Şüphesiz Ben Allah'ım; Benden başka ilah yoktur. Öyleyse Bana kulluk et ve Beni anmak için namazı dosdoğru kıl.",
      "reflection": "Namaz her şeyden önce Allah'ı hatırlamanın bir yoludur.",
      "tags": "#islamikessfet #namaz #dua #maneviyat #ichuzuru #kuran"
    },
    "it": {
      "label": "La preghiera",
      "question": "Perché i musulmani pregano 5 volte al giorno?",
      "myth": "La preghiera è un peso opprimente",
      "reality": "Per chi la pratica, sono cinque brevi pause nella giornata per ritrovare il centro, ringraziare e parlare con Dio.",
      "points": [
        {
          "t": "Pause regolari",
          "b": "Ogni preghiera dura pochi minuti: il tempo di fermarsi, lontano dal rumore e dagli schermi."
        },
        {
          "t": "Un legame diretto",
          "b": "Non serve alcun intermediario: ciascuno si rivolge direttamente a Dio e può anche invocarLo con parole proprie (du'a)."
        }
      ],
      "meaning": "In verità, Io sono Dio: non c'è altra divinità all'infuori di Me. Adorami dunque ed esegui la preghiera per ricordarti di Me.",
      "reflection": "La preghiera è prima di tutto un modo per ricordarsi di Dio.",
      "tags": "#scoprirelislam #preghiera #salat #spiritualita #paceinteriore #corano"
    },
    "ja": {
      "label": "礼拝",
      "question": "なぜムスリムは1日5回礼拝するのですか？",
      "myth": "礼拝は重苦しい義務である",
      "reality": "実践する人々にとって、それは1日の中で立ち止まり、感謝し、神と語り合う5回の短い静かな時間です。",
      "points": [
        {
          "t": "規則正しい休息",
          "b": "1回の礼拝はわずか数分。騒音や画面から離れ、心を落ち着ける時間です。"
        },
        {
          "t": "直接のつながり",
          "b": "仲介者は不要です。誰もが直接神に向き合い、自分の言葉で祈り（ドゥアー）を捧げることもできます。"
        }
      ],
      "meaning": "まことにわたしこそは神、わたしのほかに神はない。それゆえわたしに仕え、わたしを思い起こすために礼拝を捧げよ。",
      "reflection": "礼拝は、何よりも神を思い起こすための時間です。",
      "tags": "#イスラームを知る #礼拝 #サラー #心の平穏 #内なる平和 #クルアーン"
    },
    "ko": {
      "label": "기도(예배)",
      "question": "무슬림은 왜 하루에 5번 기도하나요?",
      "myth": "기도는 무거운 짐이자 강요다",
      "reality": "기도를 실천하는 사람들에게 그것은 하루 중 마음을 가다듬고, 감사하며, 하나님과 대화하는 다섯 번의 짧은 쉼표입니다.",
      "points": [
        {
          "t": "규칙적인 쉼표",
          "b": "각 기도는 몇 분이면 충분합니다. 소음과 스마트폰 화면에서 벗어나 잠시 멈추는 시간입니다."
        },
        {
          "t": "직접적인 연결",
          "b": "어떠한 중개자도 필요 없습니다. 누구나 직접 하나님께 나아가며, 자신의 언어로도 간구(두아)할 수 있습니다."
        }
      ],
      "meaning": "실로 나는 하나님이라. 나 외에는 경배받을 신이 없으니, 나를 경배하고 나를 기억하기 위해 예배를 드리라.",
      "reflection": "기도는 무엇보다 하나님을 기억하는 방법입니다.",
      "tags": "#이슬람알아보기 #기도 #살라트 #영성 #마음의평화 #꾸란"
    },
    "fa": {
      "label": "نماز",
      "question": "چرا مسلمانان روزی ۵ بار نماز می‌خوانند؟",
      "myth": "نماز تکلیفی سنگین و طاقت‌فرساست",
      "reality": "برای کسانی که آن را می‌خوانند، پنج مکث کوتاه در طول روز است برای تمرکز، سپاسگزاری و گفتگو با خدا.",
      "points": [
        {
          "t": "وقفه‌های منظم",
          "b": "هر نماز تنها چند دقیقه طول می‌کشد: فرصتی برای آرامش، دور از هیاهو و صفحه‌نمایش‌ها."
        },
        {
          "t": "پیوند مستقیم",
          "b": "نیازی به واسطه نیست: هر کس مستقیم با خدا سخن می‌گوید و می‌تواند با کلمات خودش نیز دعا کند."
        }
      ],
      "meaning": "بی‌تردید من همان خدا هستم، معبودی جز من نیست؛ پس مرا بپرست و نماز را برای یاد من برپا دار.",
      "reflection": "نماز پیش از هر چیز راهی برای یاد خداست.",
      "tags": "#آشنایی_با_اسلام #نماز #دعا #معنویت #آرامش_درونی #قرآن"
    },
    "ar": {
      "label": "الصلاة",
      "question": "لماذا يصلي المسلمون 5 مرات في اليوم؟",
      "myth": "الصلاة عبء ثقيل وتقييد لليوم",
      "reality": "بالنسبة لمن يؤديها، هي خمس وقفات قصيرة خلال اليوم لاستعادة التركيز، وشكر الله، ومناجاته.",
      "points": [
        {
          "t": "محطات يومية منتظمة",
          "b": "كل صلاة لا تستغرق سوى دقائق معدودة: وقت للسكينة بعيداً عن الضجيج والشاشات."
        },
        {
          "t": "صلة مباشرة",
          "b": "لا حاجة لوسيط: كل إنسان يخاطب الله مباشرة، ويمكنه أيضاً الدعاء بكلماته الخاصة في أي وقت."
        }
      ],
      "meaning": "إنني أنا الله المنفرد بالألوهية، فاعبدني وحدي، وأقم الصلاة لتتذكرني وتبقى على صلة دائمة بي.",
      "reflection": "الصلاة قبل كل شيء وسيلة لذكر الله وسكينة القلب.",
      "tags": "#التعريف_بالإسلام #الصلاة #طمأنينة #روحانيات #سلام_داخلي #القرآن"
    },
    "nl": {
      "label": "Het gebed",
      "question": "Waarom bidden moslims 5 keer per dag?",
      "myth": "Het gebed is een zware last",
      "reality": "Voor wie het beoefent zijn het vijf korte pauzes op de dag om tot jezelf te komen, dankbaar te zijn en met God te spreken.",
      "points": [
        {
          "t": "Regelmatige pauzes",
          "b": "Elk gebed duurt slechts enkele minuten: even stilstaan, weg van lawaai en schermen."
        },
        {
          "t": "Een directe verbinding",
          "b": "Er is geen tussenpersoon nodig: iedereen richt zich rechtstreeks tot God en kan Hem ook in eigen woorden aanroepen (du'a)."
        }
      ],
      "meaning": "Voorwaar, Ik ben God: er is geen godheid dan Ik. Aanbid Mij dus en verricht het gebed om Mij te gedenken.",
      "reflection": "Het gebed is bovenal een manier om God te gedenken.",
      "tags": "#ontdekdeislam #gebed #salat #spiritualiteit #innerlijkerust #koran"
    },
    "sw": {
      "label": "Swala",
      "question": "Kwa nini Waislamu huswali mara 5 kwa siku?",
      "myth": "Swala ni mzigo mzito",
      "reality": "Kwa wanaoitekeleza, ni mapumziko matano mafupi mchana kutwa ya kutulia, kushukuru, na kuzungumza na Mungu.",
      "points": [
        {
          "t": "Mapumziko ya kawaida",
          "b": "Kila swala huchukua dakika chache tu: muda wa kutulia mbali na kelele na skrini."
        },
        {
          "t": "Kiungo cha moja kwa moja",
          "b": "Hakuna mpatanishi anayehitajika: kila mtu humwomba Mungu moja kwa moja, na anaweza pia kuomba kwa maneno yake mwenyewe."
        }
      ],
      "meaning": "Hakika Mimi ndiye Mwenyezi Mungu: hapana mungu ila Mimi. Basi niabudu Mimi na usimamishe swala kwa ajili ya kunikumbuka.",
      "reflection": "Swala kwanza kabisa ni njia ya kumkumbuka Mungu.",
      "tags": "#ujueuislamu #swala #dua #kiroho #utulivu #qurani"
    },
    "ha": {
      "label": "Sallah",
      "question": "Me ya sa Musulmi ke sallah sau 5 a rana?",
      "myth": "Sallah nauyi ce mai wahala",
      "reality": "Ga masu yin ta, hutu biyar ne gajeru a cikin yini don nutsuwa, godiya, da magana da Allah.",
      "points": [
        {
          "t": "Hutawa a kai a kai",
          "b": "Kowace sallah tana ɗaukar 'yan mintuna kaɗan: lokaci na nutsuwa nesa da hayaniya da wayoyi."
        },
        {
          "t": "Alaƙa ta kai tsaye",
          "b": "Ba a buƙatar matsakaici: kowa yana magana da Allah kai tsaye, kuma yana iya roƙon Sa da kalamansa na kansa."
        }
      ],
      "meaning": "Lalle Ni ne Allah: babu abin bautawa da gaskiya sai Ni. Saboda haka ka bauta Mini, ka tsayar da sallah don ambato Na.",
      "reflection": "Sallah hanya ce ta musamman ta tunawa da Allah.",
      "tags": "#fahimtarmusulunci #sallah #addua #ruhaniyya #kwanciyarhankali #alqurani"
    },
    "pl": {
      "label": "Modlitwa",
      "question": "Dlaczego muzułmanie modlą się 5 razy dziennie?",
      "myth": "Modlitwa to ciężki przymus",
      "reality": "Dla praktykujących to pięć krótkich chwil zatrzymania w ciągu dnia, aby się wyciszyć, podziękować i porozmawiać z Bogiem.",
      "points": [
        {
          "t": "Regularne przystanki",
          "b": "Każda modlitwa trwa kilka minut: czas na skupienie z dala od zgiełku i ekranów."
        },
        {
          "t": "Bezpośredni kontakt",
          "b": "Nie potrzeba pośrednika: każdy zwraca się do Boga osobiście i może także modlić się własnymi słowami (dua)."
        }
      ],
      "meaning": "Zaprawdę, Ja jestem Bogiem: nie ma bóstwa poza Mną. Oddawaj Mi cześć i odprawiaj modlitwę, aby o Mnie pamiętać.",
      "reflection": "Modlitwa jest przede wszystkim sposobem pamiętania o Bogu.",
      "tags": "#poznajislam #modlitwa #salat #duchowosc #spokoj #koran"
    },
    "uk": {
      "label": "Молитва",
      "question": "Чому мусульмани моляться 5 разів на день?",
      "myth": "Молитва — це важкий обов'язок",
      "reality": "Для практикуючих це п'ять коротких пауз протягом дня, щоб зосередитися, подякувати та звернутися до Бога.",
      "points": [
        {
          "t": "Регулярні паузи",
          "b": "Кожна молитва триває кілька хвилин — час спокою подалі від шуму й екранів."
        },
        {
          "t": "Прямий зв'язок",
          "b": "Посередники не потрібні: кожен звертається до Бога особисто і може молитися власними словами (дуа)."
        }
      ],
      "meaning": "Воістину, Я — Бог: немає божества, крім Мене. Поклоняйся Мені та звершуй молитву для згадування Мене.",
      "reflection": "Молитва — передусім спосіб пам'ятати про Бога.",
      "tags": "#пізнатиіслам #молитва #намаз #духовність #спокій #коран"
    },
    "vi": {
      "label": "Cầu nguyện",
      "question": "Vì sao người Hồi giáo cầu nguyện 5 lần mỗi ngày?",
      "myth": "Cầu nguyện là một gánh nặng mệt mỏi",
      "reality": "Với những người thực hành, đó là năm khoảng lặng ngắn trong ngày để tĩnh tâm, biết ơn và trò chuyện với Thượng đế.",
      "points": [
        {
          "t": "Những khoảng nghỉ đều đặn",
          "b": "Mỗi lần cầu nguyện chỉ kéo dài vài phút: khoảng thời gian để lắng lại, rời xa ồn ào và màn hình điện thoại."
        },
        {
          "t": "Kết nối trực tiếp",
          "b": "Không cần bất kỳ người trung gian nào: ai cũng hướng thẳng đến Thượng đế và có thể cầu xin Ngài bằng chính lời lẽ của mình (du'a)."
        }
      ],
      "meaning": "Quả thật, Ta là Thượng đế: không có đấng nào đáng được thờ phụng ngoài Ta. Vì vậy hãy thờ phụng Ta và dâng lễ cầu nguyện để tưởng nhớ Ta.",
      "reflection": "Cầu nguyện trước hết là một cách để tưởng nhớ Thượng đế.",
      "tags": "#timhieuhoigiao #caunguyen #salah #tamlinh #binhan #quran"
    },
    "th": {
      "label": "การละหมาด",
      "question": "ทำไมมุสลิมถึงละหมาดวันละ 5 เวลา?",
      "myth": "การละหมาดเป็นภาระที่หนักหน่วง",
      "reality": "สำหรับผู้ที่ปฏิบัติ นี่คือช่วงพักสั้นๆ วันละ 5 ครั้ง เพื่อกลับมาตั้งสติ ขอบคุณ และพูดคุยกับพระเจ้าท่ามกลางวันอันเร่งรีบ",
      "points": [
        {
          "t": "ช่วงพักที่สม่ำเสมอ",
          "b": "การละหมาดแต่ละครั้งใช้เวลาเพียงไม่กี่นาที เป็นเวลาที่ได้วางความวุ่นวายและหน้าจอลงแล้วพักใจ"
        },
        {
          "t": "สายสัมพันธ์โดยตรง",
          "b": "ไม่จำเป็นต้องมีตัวกลาง ทุกคนสามารถเข้าหาพระเจ้าได้โดยตรง และขอพรด้วยถ้อยคำของตนเอง (ดุอาอ์) ได้ด้วย"
        }
      ],
      "meaning": "แท้จริงข้าคืออัลลอฮ์ ไม่มีพระเจ้าอื่นใดนอกจากข้า ดังนั้นจงเคารพภักดีต่อข้า และจงดำรงการละหมาดเพื่อรำลึกถึงข้า",
      "reflection": "การละหมาดคือหนทางแห่งการรำลึกถึงพระเจ้าเป็นสำคัญ",
      "tags": "#รู้จักอิสลาม #ละหมาด #ความสงบใจ #ศรัทธา #สันติภายใน #อัลกุรอาน"
    },
    "ms": {
      "label": "Solat",
      "question": "Mengapa umat Islam solat 5 kali sehari?",
      "myth": "Solat ialah beban yang berat",
      "reality": "Bagi pengamalnya, ia merupakan lima hentian singkat sepanjang hari untuk menenangkan diri, bersyukur dan berbicara dengan Tuhan.",
      "points": [
        {
          "t": "Hentian berkala",
          "b": "Setiap solat hanya mengambil beberapa minit: masa untuk bertenang, jauh daripada kebisingan dan skrin."
        },
        {
          "t": "Hubungan terus",
          "b": "Tiada perantara diperlukan: setiap orang menghadap Tuhan secara langsung dan boleh berdoa dengan kata-kata sendiri."
        }
      ],
      "meaning": "Sesungguhnya Akulah Allah, tiada Tuhan selain Aku; maka sembahlah Aku dan dirikanlah solat untuk mengingati-Ku.",
      "reflection": "Solat ialah cara utama untuk mengingati Tuhan.",
      "tags": "#mengenaliislam #solat #doa #kerohanian #ketenangan #alquran"
    },
    "tl": {
      "label": "Pagdarasal",
      "question": "Bakit nagdarasal ang mga Muslim nang 5 beses sa isang araw?",
      "myth": "Ang pagdarasal ay mabigat na pasanin",
      "reality": "Para sa mga nagsasagawa nito, ito ay limang maikling paghinto sa maghapon upang magpokus muli, magpasalamat, at makipag-usap sa Diyos.",
      "points": [
        {
          "t": "Regular na paghinto",
          "b": "Bawat dasal ay tumatagal lamang ng ilang minuto: oras upang kumalma, malayo sa ingay at mga screen."
        },
        {
          "t": "Direktang ugnayan",
          "b": "Walang kailangang tagapamagitan: bawat isa ay direktang nakikipag-usap sa Diyos at maaari ring manalangin gamit ang sariling mga salita."
        }
      ],
      "meaning": "Katotohanan, Ako ang Diyos: walang ibang diyos maliban sa Akin. Kaya sambahin Mo Ako at isagawa ang pagdarasal bilang pag-alaala sa Akin.",
      "reflection": "Ang pagdarasal ay higit sa lahat paraan upang alalahanin ang Diyos.",
      "tags": "#tuklasinangislam #pagdarasal #salah #espirituwalidad #kapayapaan #quran"
    }
  },
  "fasting": {
    "es": {
      "label": "El ayuno de Ramadán",
      "question": "¿Por qué ayunan los musulmanes en Ramadán?",
      "myth": "Ayunar es solo pasar hambre",
      "reality": "El ayuno es también un entrenamiento en autocontrol, gratitud y empatía hacia quienes carecen de lo esencial.",
      "points": [
        {
          "t": "Del alba al anochecer",
          "b": "Durante un mes, los musulmanes se abstienen de comer y beber desde el alba hasta la puesta del sol. Quienes están enfermos, ancianos, embarazadas o de viaje quedan exentos."
        },
        {
          "t": "Un mes para compartir",
          "b": "Ramadán es también un tiempo de oración, generosidad y encuentro familiar en torno a la comida de la tarde."
        }
      ],
      "meaning": "¡Oh creyentes! Se os ha prescrito el ayuno tal como se prescribió a quienes os precedieron, para que alcancéis la piedad.",
      "reflection": "El ayuno, un camino hacia el dominio propio y la gratitud.",
      "tags": "#descubrirelislam #ramadan #ayuno #espiritualidad #gratitud #compartir"
    },
    "pt": {
      "label": "O jejum do Ramadã",
      "question": "Por que os muçulmanos jejuam durante o Ramadã?",
      "myth": "Jejuar é apenas passar fome",
      "reality": "O jejum é também um treino de autocontrole, gratidão e empatia por quem não tem acesso ao básico.",
      "points": [
        {
          "t": "Da alvorada ao pôr do sol",
          "b": "Por um mês, os muçulmanos abstêm-se de comer e beber do amanhecer ao pôr do sol. Pessoas doentes, idosas, grávidas ou em viagem são dispensadas."
        },
        {
          "t": "Um mês de partilha",
          "b": "O Ramadã é também um tempo de oração, generosidade e reencontro em família ao redor da refeição da noite."
        }
      ],
      "meaning": "Ó fiéis! Foi-vos prescrito o jejum, assim como foi prescrito aos que vieram antes de vós, para que alcanceis a piedade.",
      "reflection": "O jejum, um caminho para o domínio próprio e a gratidão.",
      "tags": "#descobriroisla #ramada #jejum #espiritualidade #gratidao #partilha"
    },
    "zh": {
      "label": "莱麦丹月斋戒",
      "question": "为什么穆斯林要在莱麦丹月斋戒？",
      "myth": "斋戒只是不吃东西而已",
      "reality": "斋戒也是对自律、感恩之心以及对匮乏者同理心的培养。",
      "points": [
        {
          "t": "从黎明到日落",
          "b": "在一个月里，穆斯林每天从黎明到日落戒绝饮食。生病的人、老人、孕妇和旅行者可以免除。"
        },
        {
          "t": "分享与团聚的月份",
          "b": "莱麦丹月也是祈祷、慷慨行善以及晚上全家人围坐共享晚餐的美好时光。"
        }
      ],
      "meaning": "信道的人们啊！斋戒已成为你们的定制，犹如它曾为你们的前人定制一样，以便你们敬畏。",
      "reflection": "斋戒，是通往自律与感恩的道路。",
      "tags": "#认识伊斯兰 #斋月 #斋戒 #心灵成长 #感恩 #分享"
    },
    "hi": {
      "label": "रमज़ान का रोज़ा",
      "question": "मुसलमान रमज़ान में रोज़ा क्यों रखते हैं?",
      "myth": "रोज़ा केवल भूखे रहने का नाम है",
      "reality": "रोज़ा आत्म-संयम, कृतज्ञता और उन लोगों के प्रति संवेदना का अभ्यास भी है जिनके पास बुनियादी चीज़ों की कमी है।",
      "points": [
        {
          "t": "भोर से सूर्यास्त तक",
          "b": "एक महीने तक मुसलमान भोर से सूर्यास्त तक खाने-पीने से दूर रहते हैं। बीमार, बुज़ुर्ग, गर्भवती महिलाएँ और यात्री इससे मुक्त होते हैं।"
        },
        {
          "t": "साझा करने का महीना",
          "b": "रमज़ान प्रार्थना, उदारता और शाम के भोजन पर परिवार के साथ मिलने का समय भी है।"
        }
      ],
      "meaning": "ऐ आस्था रखने वालो! तुम पर रोज़ा अनिवार्य किया गया है, जैसे तुमसे पहले के लोगों पर किया गया था, ताकि तुममें ईश्वर के प्रति सचेतता आए।",
      "reflection": "रोज़ा आत्म-संयम और कृतज्ञता का रास्ता है।",
      "tags": "#इस्लामकोजानें #रमज़ान #रोज़ा #आध्यात्मिकता #कृतज्ञता #साझा"
    },
    "bn": {
      "label": "রমজানের রোজা",
      "question": "মুসলিমরা কেন রমজান মাসে রোজা রাখেন?",
      "myth": "রোজা মানে শুধু না খেয়ে থাকা",
      "reality": "রোজা হলো আত্মসংযম, কৃতজ্ঞতা এবং যাঁরা মৌলিক প্রয়োজন থেকে বঞ্চিত তাঁদের প্রতি সহমর্মিতার একটি অনুশীলন।",
      "points": [
        {
          "t": "ভোর থেকে সূর্যাস্ত",
          "b": "এক মাস ধরে মুসলিমরা ভোর থেকে সূর্যাস্ত পর্যন্ত পানাহার থেকে বিরত থাকেন। অসুস্থ, বয়স্ক, গর্ভবতী ও ভ্রমণকারীরা এর থেকে অব্যাহতি পান।"
        },
        {
          "t": "ভাগাভাগির মাস",
          "b": "রমজান হলো প্রার্থনা, উদারতা এবং সন্ধ্যার খাবারকে ঘিরে পরিবারের সাথে মিলনেরও এক বিশেষ সময়।"
        }
      ],
      "meaning": "হে বিশ্বাসীগণ! তোমাদের ওপর রোজা ফরজ করা হয়েছে যেমন তোমাদের পূর্ববর্তীদের ওপর করা হয়েছিল, যাতে তোমরা আত্মসচেতনতা অর্জন করতে পারো।",
      "reflection": "রোজা, আত্মনিয়ন্ত্রণ ও কৃতজ্ঞতার একটি পথ।",
      "tags": "#ইসলামজানুন #রমজান #রোজা #আধ্যাত্মিকতা #কৃতজ্ঞতা #সহমর্মিতা"
    },
    "ru": {
      "label": "Пост в Рамадан",
      "question": "Почему мусульмане постятся в Рамадан?",
      "myth": "Пост — это просто отказ от еды",
      "reality": "Пост — это воспитание самообладания, благодарности и сочувствия к тем, кто лишён самого необходимого.",
      "points": [
        {
          "t": "От рассвета до заката",
          "b": "В течение месяца мусульмане воздерживаются от еды и питья от рассвета до заката. Больные, пожилые, беременные и путники освобождаются от поста."
        },
        {
          "t": "Месяц щедрости",
          "b": "Рамадан — это также время молитвы, благотворительности и семейных встреч за вечерней трапезой."
        }
      ],
      "meaning": "О вы, которые уверовали! Вам предписан пост, как он был предписан жившим до вас, чтобы вы обрели богобоязненность.",
      "reflection": "Пост — путь к самообладанию и благодарности.",
      "tags": "#открытьислам #рамадан #пост #духовность #благодарность #щедрость"
    },
    "ur": {
      "label": "رمضان کا روزہ",
      "question": "مسلمان رمضان میں روزہ کیوں رکھتے ہیں؟",
      "myth": "روزہ صرف کھانے پینے سے رک جانے کا نام ہے",
      "reality": "روزہ نفس پر قابو پانے، شکر گزاری اور بنیادی ضرورتوں سے محروم لوگوں سے ہمدردی کی تربیت بھی ہے۔",
      "points": [
        {
          "t": "فجر سے غروبِ آفتاب تک",
          "b": "ایک ماہ تک مسلمان صبح صادق سے سورج غروب ہونے تک کھانے پینے سے رکے رہتے ہیں۔ بیمار، بزرگ، حاملہ خواتین اور مسافر اس سے مستثنیٰ ہیں۔"
        },
        {
          "t": "بانٹنے کا مہینہ",
          "b": "رمضان عبادت، سخاوت اور شام کے وقت خاندان کے ساتھ مل بیٹھنے کا مہینہ بھی ہے۔"
        }
      ],
      "meaning": "اے ایمان والو! تم پر روزے فرض کیے گئے ہیں جیسے تم سے پہلے لوگوں پر فرض کیے گئے تھے، تاکہ تم تقویٰ اختیار کرو۔",
      "reflection": "روزہ ضبطِ نفس اور شکر گزاری کا راستہ ہے۔",
      "tags": "#اسلام_کو_جانیں #رمضان #روزہ #روحانیت #شکرگزاری #بانٹنا"
    },
    "id": {
      "label": "Puasa Ramadan",
      "question": "Mengapa umat Islam berpuasa di bulan Ramadan?",
      "myth": "Puasa hanyalah menahan lapar dan haus",
      "reality": "Puasa juga merupakan latihan pengendalian diri, rasa syukur, dan empati kepada mereka yang kekurangan kebutuhan pokok.",
      "points": [
        {
          "t": "Dari fajar hingga matahari terbenam",
          "b": "Selama satu bulan, umat Islam menahan diri dari makan dan minum sejak fajar hingga terbenam matahari. Orang sakit, lanjut usia, ibu hamil, dan musafir diberi keringanan."
        },
        {
          "t": "Bulan berbagi",
          "b": "Ramadan juga menjadi waktu ibadah, kedermawanan, dan kebersamaan keluarga saat berbuka."
        }
      ],
      "meaning": "Wahai orang-orang yang beriman! Diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa.",
      "reflection": "Puasa adalah jalan menuju pengendalian diri dan rasa syukur.",
      "tags": "#mengenalislam #ramadan #puasa #spiritualitas #syukur #berbagi"
    },
    "de": {
      "label": "Das Fasten im Ramadan",
      "question": "Warum fasten Muslime im Ramadan?",
      "myth": "Fasten heißt nur, auf Essen zu verzichten",
      "reality": "Fasten ist auch eine Übung in Selbstbeherrschung, Dankbarkeit und Mitgefühl für Menschen, denen das Nötigste fehlt.",
      "points": [
        {
          "t": "Von der Morgendämmerung bis Sonnenuntergang",
          "b": "Einen Monat lang verzichten Muslime von der Morgendämmerung bis zum Sonnenuntergang auf Essen und Trinken. Kranke, Ältere, Schwangere und Reisende sind ausgenommen."
        },
        {
          "t": "Ein Monat des Teilens",
          "b": "Ramadan ist auch eine Zeit des Gebets, der Großzügigkeit und des gemeinsamen Abendessens mit der Familie."
        }
      ],
      "meaning": "O die ihr glaubt! Das Fasten ist euch vorgeschrieben, wie es denen vor euch vorgeschrieben war, auf dass ihr Gottesbewusstsein erlangt.",
      "reflection": "Das Fasten, ein Weg zu Selbstbeherrschung und Dankbarkeit.",
      "tags": "#islamentdecken #ramadan #fasten #spiritualität #dankbarkeit #teilen"
    },
    "tr": {
      "label": "Ramazan orucu",
      "question": "Müslümanlar Ramazan'da neden oruç tutar?",
      "myth": "Oruç sadece aç kalmaktan ibarettir",
      "reality": "Oruç aynı zamanda iradeyi güçlendirme, şükür ve temel ihtiyaçlardan yoksun olanlarla empati kurma eğitimidir.",
      "points": [
        {
          "t": "Tan yerinden gün batımına",
          "b": "Bir ay boyunca şafaktan gün batımına kadar yeme içmeden uzak durulur. Hastalar, yaşlılar, hamileler ve yolcular muaftır."
        },
        {
          "t": "Paylaşma ayı",
          "b": "Ramazan aynı zamanda dua, cömertlik ve akşam sofrasında aileyle buluşma zamanıdır."
        }
      ],
      "meaning": "Ey iman edenler! Sizden öncekilere farz kılındığı gibi, sakınıp bilinçlenesiniz diye oruç size de farz kılındı.",
      "reflection": "Oruç, öz denetime ve şükre açılan bir yoldur.",
      "tags": "#islamikessfet #ramazan #oruc #maneviyat #sukur #paylasma"
    },
    "it": {
      "label": "Il digiuno del Ramadan",
      "question": "Perché i musulmani digiunano durante il Ramadan?",
      "myth": "Digiunare significa solo privarsi del cibo",
      "reality": "Il digiuno è anche un allenamento all'autocontrollo, alla gratitudine e all'empatia verso chi manca dell'essenziale.",
      "points": [
        {
          "t": "Dall'alba al tramonto",
          "b": "Per un mese i musulmani si astengono dal mangiare e dal bere dall'alba al tramonto. Chi è malato, anziano, in gravidanza o in viaggio è esentato."
        },
        {
          "t": "Un mese di condivisione",
          "b": "Il Ramadan è anche un periodo di preghiera, generosità e riunioni di famiglia attorno al pasto serale."
        }
      ],
      "meaning": "O voi che credete! Il digiuno vi è stato prescritto come lo fu per coloro che vissero prima di voi, affinché possiate raggiungere la pietà.",
      "reflection": "Il digiuno, un cammino verso l'autocontrollo e la gratitudine.",
      "tags": "#scoprirelislam #ramadan #digiuno #spiritualita #gratitudine #condivisione"
    },
    "ja": {
      "label": "ラマダーンの断食",
      "question": "なぜムスリムはラマダーンに断食をするのですか？",
      "myth": "断食はただ食べ物を我慢するだけ",
      "reality": "断食は、自制心や感謝の気持ち、そして生活に必要なものが足りない人々への共感を育む大切な訓練でもあります。",
      "points": [
        {
          "t": "夜明けから日没まで",
          "b": "1か月間、ムスリムは夜明けから日没まで飲食を控えます。病気の人、高齢者、妊婦、旅行者は免除されます。"
        },
        {
          "t": "分かち合いの月",
          "b": "ラマダーンはまた、祈りと寛大さ、そして夜の食事を囲んで家族が集う温かい季節でもあります。"
        }
      ],
      "meaning": "信仰する者たちよ、あなたがた以前の者たちに定められたように、あなたがたにも断食が定められた。あなたがたが神への畏敬を身につけるために。",
      "reflection": "断食は、自制心と感謝へと向かう道。",
      "tags": "#イスラームを知る #ラマダーン #断食 #精神性 #感謝 #分かち合い"
    },
    "ko": {
      "label": "라마단 금식",
      "question": "무슬림은 왜 라마단 기간에 금식하나요?",
      "myth": "금식은 그저 음식을 참는 것뿐이다",
      "reality": "금식은 절제력과 감사하는 마음, 그리고 기본적인 것조차 부족한 이웃을 향한 공감을 기르는 훈련이기도 합니다.",
      "points": [
        {
          "t": "동틀 녘부터 해 질 녘까지",
          "b": "한 달 동안 무슬림은 새벽부터 일몰까지 음식과 물을 삼갑니다. 환자, 노약자, 임산부, 여행자는 면제됩니다."
        },
        {
          "t": "나눔의 달",
          "b": "라마단은 기도와 너그러움, 그리고 저녁 식사를 함께하며 가족이 모이는 따뜻한 시간이기도 합니다."
        }
      ],
      "meaning": "믿는 이들이여, 너희 이전의 이들에게 정해진 것처럼 너희에게도 금식이 정해졌으니, 이는 너희가 하나님을 경외하는 마음을 기르도록 함이라.",
      "reflection": "금식, 절제와 감사로 나아가는 길.",
      "tags": "#이슬람알아보기 #라마단 #금식 #영성 #감사 #나눔"
    },
    "fa": {
      "label": "روزه رمضان",
      "question": "چرا مسلمانان در ماه رمضان روزه می‌گیرند؟",
      "myth": "روزه فقط گرسنگی کشیدن است",
      "reality": "روزه تمرینی برای خویشتن‌داری، قدردانی و همدلی با کسانی است که از نیازهای اولیه محروم‌اند.",
      "points": [
        {
          "t": "از سپیده‌دم تا غروب",
          "b": "به مدت یک ماه، مسلمانان از اذان صبح تا غروب از خوردن و آشامیدن پرهیز می‌کنند. بیماران، سالمندان، زنان باردار و مسافران معاف هستند."
        },
        {
          "t": "ماه بخشش و همدلی",
          "b": "رمضان همچنین زمان نیایش، بخشندگی و گردهمایی خانواده بر سر سفره افطار است."
        }
      ],
      "meaning": "ای کسانی که ایمان آورده‌اید! روزه بر شما مقرر شده است همان‌گونه که بر پیشینیان شما مقرر شد، باشد که پرهیزگار شوید.",
      "reflection": "روزه راهی به سوی خویشتن‌داری و شکرگزاری است.",
      "tags": "#آشنایی_با_اسلام #رمضان #روزه #معنویت #سپاسگزاری #همدلی"
    },
    "ar": {
      "label": "صيام رمضان",
      "question": "لماذا يصوم المسلمون شهر رمضان؟",
      "myth": "الصيام مجرد حرمان من الطعام والشراب",
      "reality": "الصيام تدريب على ضبط النفس، واستشعار الامتنان، والتعاطف مع من يفتقدون أساسيات الحياة.",
      "points": [
        {
          "t": "من الفجر إلى غروب الشمس",
          "b": "يمتنع المسلمون شهراً كاملاً عن الأكل والشرب من الفجر حتى الغروب، ويُعفى المرضى وكبار السن والحوامل والمسافرون."
        },
        {
          "t": "شهر عطاء واجتماع",
          "b": "رمضان أيضاً موسم عبادة وكرم ولمّ شمل الأسرة حول مائدة الإفطار."
        }
      ],
      "meaning": "يا أيها المؤمنون، فُرض عليكم الصيام كما فُرض على الأمم قبلكم، لكي تتربوا على التقوى ومراقبة الله.",
      "reflection": "الصيام طريق نحو ضبط النفس والامتنان.",
      "tags": "#التعريف_بالإسلام #رمضان #الصيام #تقوى #امتنان #مشاركة"
    },
    "nl": {
      "label": "Het vasten in de Ramadan",
      "question": "Waarom vasten moslims tijdens de Ramadan?",
      "myth": "Vasten is alleen maar geen eten nemen",
      "reality": "Vasten is ook een oefening in zelfbeheersing, dankbaarheid en empathie voor wie het noodzakelijke mist.",
      "points": [
        {
          "t": "Van dageraad tot zonsondergang",
          "b": "Een maand lang onthouden moslims zich van eten en drinken van zonsopgang tot zonsondergang. Wie ziek, oud, zwanger of op reis is, is vrijgesteld."
        },
        {
          "t": "Een maand van delen",
          "b": "Ramadan is ook een tijd van gebed, vrijgevigheid en samenzijn met familie rond de avondmaaltijd."
        }
      ],
      "meaning": "O jullie die geloven! Het vasten is jullie voorgeschreven zoals het aan hen vóór jullie was voorgeschreven, opdat jullie Godsbewustzijn mogen bereiken.",
      "reflection": "Vasten, een weg naar zelfbeheersing en dankbaarheid.",
      "tags": "#ontdekdeislam #ramadan #vasten #spiritualiteit #dankbaarheid #delen"
    },
    "sw": {
      "label": "Funga ya Ramadhani",
      "question": "Kwa nini Waislamu hufunga katika mwezi wa Ramadhani?",
      "myth": "Kufunga ni kukaa na njaa tu",
      "reality": "Funga pia ni mazoezi ya kujidhibiti, kushukuru, na kuhurumiana na wale wanaokosa mahitaji ya msingi.",
      "points": [
        {
          "t": "Kuanzia alfajiri hadi machweo",
          "b": "Kwa mwezi mmoja, Waislamu hujizuia kula na kunywa tangu alfajiri hadi jua linapozama. Wagonjwa, wazee, wajawazito, na wasafiri husamehewa."
        },
        {
          "t": "Mwezi wa kushirikiana",
          "b": "Ramadhani pia ni wakati wa ibada, ukarimu, na kukutana kwa familia wakati wa mlo wa jioni."
        }
      ],
      "meaning": "Enyi mlioamini! Mmefaradhishiwa kufunga kama walivyofaradhishiwa waliokuwa kabla yenu, ili mpate uchamungu.",
      "reflection": "Funga ni njia ya kujidhibiti na kushukuru.",
      "tags": "#ujueuislamu #ramadhani #funga #kiroho #shukrani #kushirikiana"
    },
    "ha": {
      "label": "Azumin Ramadan",
      "question": "Me ya sa Musulmi ke azumi a watan Ramadan?",
      "myth": "Azumi kawai hana kai abinci ne",
      "reality": "Azumi horo ne na kame kai, godiya ga Allah, da jin tausayin waɗanda ke rasa muhimman abubuwan rayuwa.",
      "points": [
        {
          "t": "Daga fitowar alfijir zuwa faɗuwar rana",
          "b": "Tsawon wata guda, Musulmi suna kamewa daga ci da sha tun daga alfijir har zuwa faɗuwar rana. Marasa lafiya, tsofaffi, masu juna biyu, da matafiya suna da rangwame."
        },
        {
          "t": "Watan taimakekeniya",
          "b": "Ramadan lokaci ne kuma na ibada, kyauta, da haɗuwar iyali wajen buɗa-baki."
        }
      ],
      "meaning": "Ya ku waɗanda suka yi imani! An wajabta muku azumi kamar yadda aka wajabta wa waɗanda suka gabace ku, ko kun zama masu tsoron Allah.",
      "reflection": "Azumi hanya ce ta kame kai da godiya.",
      "tags": "#fahimtarmusulunci #ramadan #azumi #ruhaniyya #godiya #raba"
    },
    "pl": {
      "label": "Post w ramadanie",
      "question": "Dlaczego muzułmanie poszczą w ramadanie?",
      "myth": "Post to tylko odmawianie sobie jedzenia",
      "reality": "Post to także ćwiczenie panowania nad sobą, wdzięczności i empatii wobec osób, którym brakuje podstawowych rzeczy.",
      "points": [
        {
          "t": "Od świtu do zachodu słońca",
          "b": "Przez miesiąc muzułmanie powstrzymują się od jedzenia i picia od świtu do zmierzchu. Osoby chore, starsze, kobiety w ciąży oraz podróżni są z niego zwolnieni."
        },
        {
          "t": "Miesiąc dzielenia się",
          "b": "Ramadan to także czas modlitwy, hojności i rodzinnych spotkań przy wieczornym posiłku."
        }
      ],
      "meaning": "O wy, którzy wierzycie! Post został wam przepisany, tak jak został przepisany tym przed wami, abyście osiągnęli bogobojność.",
      "reflection": "Post to droga do opanowania i wdzięczności.",
      "tags": "#poznajislam #ramadan #post #duchowosc #wdziecznosc #dzielenie"
    },
    "uk": {
      "label": "Піст у Рамадан",
      "question": "Чому мусульмани постять у Рамадан?",
      "myth": "Піст — це лише відмова від їжі",
      "reality": "Піст — це також тренування самовладання, вдячності й співчуття до тих, кому бракує найнеобхіднішого.",
      "points": [
        {
          "t": "Від світанку до заходу сонця",
          "b": "Протягом місяця мусульмани утримуються від їжі та пиття від світанку до заходу сонця. Хворі, літні, вагітні та подорожні звільнені від посту."
        },
        {
          "t": "Місяць щедрості",
          "b": "Рамадан — це також час молитви, доброчинності та родинних зустрічей за вечірньою трапезою."
        }
      ],
      "meaning": "О ті, хто увірував! Вам приписано піст, як його було приписано тим, хто був до вас, щоб ви досягли богобоязливості.",
      "reflection": "Піст — шлях до самовладання та вдячності.",
      "tags": "#пізнатиіслам #рамадан #піст #духовність #вдячність #щедрість"
    },
    "vi": {
      "label": "Nhịn ăn tháng Ramadan",
      "question": "Vì sao người Hồi giáo nhịn ăn trong tháng Ramadan?",
      "myth": "Nhịn ăn chỉ là chịu đói khát mà thôi",
      "reality": "Nhịn ăn còn là sự rèn luyện khả năng tự chủ, lòng biết ơn và sự đồng cảm với những người thiếu thốn nhu yếu phẩm.",
      "points": [
        {
          "t": "Từ bình minh đến hoàng hôn",
          "b": "Trong một tháng, người Hồi giáo kiêng ăn uống từ lúc hừng đông đến khi mặt trời lặn. Người bệnh, người cao tuổi, phụ nữ mang thai hoặc người đi xa được miễn."
        },
        {
          "t": "Tháng của sự sẻ chia",
          "b": "Ramadan cũng là thời gian của cầu nguyện, lòng rộng lượng và những bữa cơm sum họp gia đình vào buổi tối."
        }
      ],
      "meaning": "Hỡi những người có đức tin! Việc nhịn ăn đã được quy định cho các ngươi cũng như đã được quy định cho những người đi trước các ngươi, để các ngươi đạt được lòng kính sợ Thượng đế.",
      "reflection": "Nhịn ăn, con đường hướng tới sự tự chủ và lòng biết ơn.",
      "tags": "#timhieuhoigiao #ramadan #nhinan #tamlinh #bieton #sechia"
    },
    "th": {
      "label": "การถือศีลอดในเดือนรอมฎอน",
      "question": "ทำไมมุสลิมถึงถือศีลอดในเดือนรอมฎอน?",
      "myth": "การถือศีลอดก็แค่การอดอาหารเฉยๆ",
      "reality": "การถือศีลอดยังเป็นการฝึกควบคุมตนเอง ฝึกความกตัญญูรู้คุณ และเรียนรู้ที่จะเห็นอกเห็นใจผู้ที่ขาดแคลนสิ่งจำเป็นในชีวิต",
      "points": [
        {
          "t": "ตั้งแต่รุ่งอรุณจนตะวันตกดิน",
          "b": "ตลอดหนึ่งเดือน มุสลิมจะงดเว้นอาหารและเครื่องดื่มตั้งแต่แสงแรกจนพระอาทิตย์ตกดิน ส่วนผู้ป่วย ผู้สูงอายุ หญิงมีครรภ์ และผู้เดินทางได้รับการยกเว้น"
        },
        {
          "t": "เดือนแห่งการแบ่งปัน",
          "b": "รอมฎอนยังเป็นช่วงเวลาแห่งการภาวนา ความเอื้อเฟื้อเผื่อแผ่ และการรวมตัวของครอบครัวในมื้ออาหารยามเย็น"
        }
      ],
      "meaning": "โอ้บรรดาผู้ศรัทธา การถือศีลอดได้ถูกกำหนดแก่พวกเจ้า เช่นเดียวกับที่ได้ถูกกำหนดแก่บรรดาผู้ก่อนหน้าพวกเจ้า เพื่อว่าพวกเจ้าจะมีความยำเกรงต่อพระเจ้า",
      "reflection": "การถือศีลอด เส้นทางสู่การควบคุมตนเองและความกตัญญู",
      "tags": "#รู้จักอิสลาม #รอมฎอน #ถือศีลอด #ความสงบใจ #กตัญญู #แบ่งปัน"
    },
    "ms": {
      "label": "Puasa Ramadan",
      "question": "Mengapa umat Islam berpuasa pada bulan Ramadan?",
      "myth": "Puasa hanyalah menahan makan dan minum",
      "reality": "Puasa juga merupakan latihan mengawal diri, memupuk rasa syukur dan membina empati terhadap mereka yang serba kekurangan.",
      "points": [
        {
          "t": "Dari fajar hingga matahari terbenam",
          "b": "Selama sebulan, umat Islam menahan diri daripada makan dan minum dari terbit fajar hingga terbenam matahari. Mereka yang sakit, uzur, hamil atau bermusafir dikecualikan."
        },
        {
          "t": "Bulan berkongsi",
          "b": "Ramadan juga menjadi bulan ibadah, kemurahan hati dan pertemuan keluarga ketika berbuka puasa."
        }
      ],
      "meaning": "Wahai orang-orang yang beriman! Diwajibkan ke atas kamu berpuasa sebagaimana diwajibkan ke atas orang-orang sebelum kamu agar kamu bertakwa.",
      "reflection": "Puasa ialah jalan menuju pengawalan diri dan kesyukuran.",
      "tags": "#mengenaliislam #ramadan #puasa #kerohanian #syukur #berkongsi"
    },
    "tl": {
      "label": "Pag-aayuno sa Ramadan",
      "question": "Bakit nag-aayuno ang mga Muslim tuwing Ramadan?",
      "myth": "Ang pag-aayuno ay pagtiis lamang sa gutom",
      "reality": "Ang pag-aayuno ay pagsasanay din sa pagpipigil sa sarili, pasasalamat, at malasakit sa mga kapos sa pangunahing pangangailangan.",
      "points": [
        {
          "t": "Mula bukang-liwayway hanggang paglubog ng araw",
          "b": "Sa loob ng isang buwan, umiiwas ang mga Muslim sa pagkain at pag-inom mula madaling-araw hanggang dapithapon. Ang may sakit, matatanda, buntis, at naglalakbay ay hindi obligado."
        },
        {
          "t": "Buwan ng pagbibigayan",
          "b": "Ang Ramadan ay panahon din ng panalangin, pagkabukas-palad, at pagsasama-sama ng pamilya sa hapag sa gabi."
        }
      ],
      "meaning": "O kayong mga nananampalataya! Ipinag-utos sa inyo ang pag-aayuno gaya ng ipinag-utos sa mga nauna sa inyo, upang kayo ay magkaroon ng kamalayan at takot sa Diyos.",
      "reflection": "Ang pag-aayuno ay landas tungo sa disiplina sa sarili at pasasalamat.",
      "tags": "#tuklasinangislam #ramadan #pagaayuno #espirituwalidad #pasasalamat #pagbibigayan"
    }
  },
  "charity": {
    "es": {
      "label": "La generosidad",
      "question": "¿Por qué es tan importante la generosidad en el Islam?",
      "myth": "La caridad es solo un simple impuesto",
      "reality": "El zakat (caridad purificadora) es uno de los cinco pilares del Islam: una parte de los bienes se redistribuye entre quienes lo necesitan.",
      "points": [
        {
          "t": "Un pilar de la fe",
          "b": "El zakat es obligatorio para quien tiene medios: generalmente el 2,5 % de los ahorros elegibles cada año."
        },
        {
          "t": "Mucho más que dinero",
          "b": "La sadaqa, o caridad voluntaria, adopta muchas formas: un donativo, tiempo regalado o una palabra amable."
        }
      ],
      "meaning": "Quienes gastan sus bienes por la causa de Dios son como un grano que produce siete espigas, y cada espiga tiene cien granos.",
      "reflection": "Lo que damos crece, a veces mucho más allá de lo que imaginamos.",
      "tags": "#descubrirelislam #zakat #caridad #generosidad #solidaridad #coran"
    },
    "pt": {
      "label": "A generosidade",
      "question": "Por que a generosidade é tão importante no Islã?",
      "myth": "A caridade é apenas um imposto",
      "reality": "O zakat (caridade purificadora) é um dos cinco pilares do Islã: parte dos bens é redistribuída a quem precisa.",
      "points": [
        {
          "t": "Um pilar da fé",
          "b": "O zakat é obrigatório para quem tem condições: em geral, 2,5% das economias elegíveis a cada ano."
        },
        {
          "t": "Muito além de dinheiro",
          "b": "A sadaqa, a caridade voluntária, pode assumir muitas formas: uma doação, tempo dedicado ou uma palavra gentil."
        }
      ],
      "meaning": "Aqueles que gastam seus bens na senda de Deus são como um grão que produz sete espigas, cada espiga contendo cem grãos.",
      "reflection": "O que doamos cresce, às vezes muito além do que imaginamos.",
      "tags": "#descobriroisla #zakat #caridade #generosidade #solidariedade #alcorao"
    },
    "zh": {
      "label": "慷慨与施舍",
      "question": "为什么慷慨在伊斯兰中如此重要？",
      "myth": "施舍只是一种宗教税",
      "reality": "天课（净化财富的施舍）是伊斯兰五大支柱之一：将个人财富的一部分重新分配给有需要的人。",
      "points": [
        {
          "t": "信仰的支柱",
          "b": "有经济能力的人必须缴纳天课：通常为每年符合条件储蓄的 2.5%。"
        },
        {
          "t": "远不止于捐款",
          "b": "自愿的慈善（Sadaqa）可以有多种形式：一次捐赠、付出陪伴的时间，或是一句温暖善意的话语。"
        }
      ],
      "meaning": "为主道而施舍财产的人，好比一粒谷种，生出七穗，每穗结一百粒。",
      "reflection": "我们所付出的善意会不断生长，有时甚至远超想象。",
      "tags": "#认识伊斯兰 #天课 #慈善 #慷慨 #互助 #古兰经"
    },
    "hi": {
      "label": "उदारता और ज़कात",
      "question": "इस्लाम में दान और उदारता इतनी महत्वपूर्ण क्यों है?",
      "myth": "ज़कात केवल एक कर (टैक्स) है",
      "reality": "ज़कात (संपत्ति को पवित्र करने वाला दान) इस्लाम के पाँच स्तंभों में से एक है: अपनी संपत्ति का एक हिस्सा ज़रूरतमंदों को दिया जाता है।",
      "points": [
        {
          "t": "आस्था का एक स्तंभ",
          "b": "ज़कात सामर्थ्य रखने वालों के लिए अनिवार्य है: आमतौर पर सालाना पात्र बचत का 2.5%।"
        },
        {
          "t": "केवल धन से बढ़कर",
          "b": "स्वैच्छिक दान (सदक़ा) कई रूप ले सकता है: मदद, किसी को दिया समय, या एक मीठा शब्द।"
        }
      ],
      "meaning": "जो लोग ईश्वर के मार्ग में अपना धन खर्च करते हैं, उनकी मिसाल उस दाने जैसी है जिससे सात बालियाँ उगती हैं और हर बाली में सौ दाने होते हैं।",
      "reflection": "जो हम देते हैं वह हमारी कल्पना से कहीं अधिक बढ़ता है।",
      "tags": "#इस्लामकोजानें #ज़कात #दान #उदारता #एकता #क़ुरआन"
    },
    "bn": {
      "label": "উদারতা ও দান",
      "question": "ইসলামে উদারতা এত গুরুত্বপূর্ণ কেন?",
      "myth": "দান-সদকা কেবল একটি করের মতো",
      "reality": "যাকাত (পরিশুদ্ধকারী দান) ইসলামের পাঁচটি স্তম্ভের একটি: নিজের সম্পদের একটি অংশ অভাবী মানুষদের মাঝে বণ্টন করা হয়।",
      "points": [
        {
          "t": "বিশ্বাসের একটি স্তম্ভ",
          "b": "সামর্থ্যবানদের জন্য যাকাত বাধ্যতামূলক: সাধারণত প্রতি বছর যোগ্য সঞ্চয়ের ২.৫%।"
        },
        {
          "t": "উপহারের চেয়েও বেশি কিছু",
          "b": "সাদাকা বা স্বেচ্ছায় দান নানা রূপে হতে পারে: অর্থ দান, অন্যকে সময় দেওয়া কিংবা একটি সুন্দর ও সদয় কথা বলা।"
        }
      ],
      "meaning": "যাঁরা আল্লাহর পথে নিজেদের সম্পদ ব্যয় করেন, তাঁদের উপমা একটি শস্যবীজের মতো, যা সাতটি শিষ উৎপন্ন করে—প্রতিটি শিষে থাকে একশটি দানা।",
      "reflection": "আমরা যা দান করি তা বেড়ে ওঠে, কখনো কখনো আমাদের কল্পনার চেয়েও বেশি।",
      "tags": "#ইসলামজানুন #যাকাত #দান #উদারতা #সহমর্মিতা #কুরআন"
    },
    "ru": {
      "label": "Щедрость и закят",
      "question": "Почему в Исламе так важна щедрость?",
      "myth": "Закят — это просто налог",
      "reality": "Закят (очистительная милостыня) — один из пяти столпов Ислама: часть достатка распределяется среди нуждающихся.",
      "points": [
        {
          "t": "Столп веры",
          "b": "Закят обязателен для тех, кто имеет возможность: обычно это 2,5% от накоплений за год."
        },
        {
          "t": "Больше, чем деньги",
          "b": "Садака — добровольное добро — принимает множество форм: помощь, уделённое время, доброе слово."
        }
      ],
      "meaning": "Те, кто расходует своё имущество на пути Бога, подобны зерну, из которого вырастает семь колосьев, и в каждом колосе — по сто зёрен.",
      "reflection": "Отданное добро приумножается больше, чем мы ожидаем.",
      "tags": "#открытьислам #закят #благотворительность #щедрость #помощь #коран"
    },
    "ur": {
      "label": "سخاوت اور زکوٰۃ",
      "question": "اسلام میں سخاوت کو اتنی اہمیت کیوں دی جاتی ہے؟",
      "myth": "زکوٰۃ محض ایک ٹیکس ہے",
      "reality": "زکوٰۃ (مال کو پاک کرنے والا صدقہ) اسلام کے پانچ ارکان میں سے ایک ہے: مال کا ایک حصہ ضرورت مندوں تک پہنچایا جاتا ہے۔",
      "points": [
        {
          "t": "ایمان کا ایک رکن",
          "b": "صاحبِ استطاعت پر زکوٰۃ فرض ہے: عموماً سالانہ بچت کا 2.5 فیصد۔"
        },
        {
          "t": "صرف پیسے سے بڑھ کر",
          "b": "نفلی صدقہ کئی شکلوں میں ہو سکتا ہے: مالی مدد، کسی کو وقت دینا، یا اچھی بات کہنا۔"
        }
      ],
      "meaning": "جو لوگ اپنا مال اللہ کی راہ میں خرچ کرتے ہیں ان کی مثال اس دانے جیسی ہے جس سے سات بالیاں نکلیں اور ہر بالی میں سو دانے ہوں۔",
      "reflection": "جو ہم بانٹتے ہیں وہ ہماری سوچ سے کہیں زیادہ بڑھتا ہے۔",
      "tags": "#اسلام_کو_جانیں #زکوٰۃ #صدقہ #سخاوت #ہمدردی #قرآن"
    },
    "id": {
      "label": "Kedermawanan & Zakat",
      "question": "Mengapa kedermawanan begitu penting dalam Islam?",
      "myth": "Zakat hanyalah pajak biasa",
      "reality": "Zakat (sedekah penyuci harta) adalah salah satu dari lima rukun Islam: sebagian harta disalurkan kepada mereka yang membutuhkan.",
      "points": [
        {
          "t": "Rukun keimanan",
          "b": "Zakat wajib bagi yang mampu: umumnya sebesar 2,5% dari tabungan yang memenuhi syarat setiap tahun."
        },
        {
          "t": "Lebih dari sekadar uang",
          "b": "Sedekah sukarela dapat berupa banyak hal: donasi, waktu yang diluangkan, atau kata-kata yang lembut."
        }
      ],
      "meaning": "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh tangkai, pada setiap tangkai ada seratus biji.",
      "reflection": "Apa yang kita beri akan bertumbuh jauh melampaui bayangan kita.",
      "tags": "#mengenalislam #zakat #sedekah #dermawan #solidaritas #alquran"
    },
    "de": {
      "label": "Großzügigkeit",
      "question": "Warum ist Großzügigkeit im Islam so wichtig?",
      "myth": "Almosen sind nur eine Art Steuer",
      "reality": "Zakat (die läuternde Abgabe) ist eine der fünf Säulen des Islam: Ein Teil des Vermögens wird an Bedürftige weitergegeben.",
      "points": [
        {
          "t": "Eine Säule des Glaubens",
          "b": "Zakat ist für diejenigen verpflichtend, die es sich leisten können: in der Regel 2,5 % der anrechenbaren Ersparnisse pro Jahr."
        },
        {
          "t": "Viel mehr als Geld",
          "b": "Sadaqa, die freiwillige Wohltätigkeit, hat viele Formen: eine Spende, geschenkte Zeit oder ein freundliches Wort."
        }
      ],
      "meaning": "Diejenigen, die ihren Besitz auf dem Weg Gottes ausgeben, gleichen einem Samenkorn, das sieben Ähren hervorbringt, an jeder Ähre hundert Körner.",
      "reflection": "Was wir geben, wächst – oft weit über das hinaus, was wir uns vorstellen.",
      "tags": "#islamentdecken #zakat #wohltätigkeit #großzügigkeit #solidarität #koran"
    },
    "tr": {
      "label": "Cömertlik ve zekât",
      "question": "İslam'da paylaşmak neden bu kadar önemlidir?",
      "myth": "Zekât yalnızca sıradan bir vergidir",
      "reality": "Zekât (malî arınma) İslam'ın beş şartından biridir: imkânı olanların malından belirli bir pay ihtiyaç sahiplerine aktarılır.",
      "points": [
        {
          "t": "İmanın bir şartı",
          "b": "Zekât, gücü yetenler için zorunludur: genellikle yıllık birikimin %2,5'idir."
        },
        {
          "t": "Maddi bağıştan fazlası",
          "b": "Sadaka yani gönüllü iyilik pek çok şekil alabilir: maddi destek, ayrılan zaman, güzel bir söz."
        }
      ],
      "meaning": "Mallarını Allah yolunda harcayanların durumu, yedi başak bitiren ve her başakta yüz tane bulunan bir tohum gibidir.",
      "reflection": "Paylaştığımız iyilik, hayal ettiğimizden de fazla büyür.",
      "tags": "#islamikessfet #zekat #sadaka #comertlik #dayanisma #kuran"
    },
    "it": {
      "label": "La generosità",
      "question": "Perché la generosità è così importante nell'Islam?",
      "myth": "L'elemosina è solo una semplice tassa",
      "reality": "La zakat (elemosina purificatrice) è uno dei cinque pilastri dell'Islam: una parte dei propri beni viene ridistribuita a chi è nel bisogno.",
      "points": [
        {
          "t": "Un pilastro della fede",
          "b": "La zakat è obbligatoria per chi ne ha i mezzi: in genere il 2,5% dei risparmi idonei ogni anno."
        },
        {
          "t": "Molto più di un'offerta",
          "b": "La sadaqa, la carità volontaria, può assumere molte forme: una donazione, del tempo donato, una parola gentile."
        }
      ],
      "meaning": "Coloro che spendono i propri beni sulla via di Dio sono simili a un chicco che produce sette spighe, ciascuna spiga con cento chicchi.",
      "reflection": "Ciò che doniamo cresce, spesso ben oltre ciò che immaginiamo.",
      "tags": "#scoprirelislam #zakat #carita #generosita #solidarieta #corano"
    },
    "ja": {
      "label": "寛大さと喜捨",
      "question": "なぜイスラームでは寛大さがそれほど大切なのですか？",
      "myth": "喜捨は単なる税金にすぎない",
      "reality": "ザカート（清めの喜捨）はイスラームの五行のひとつであり、自分の財産の一部を必要とする人々へ分かち合う仕組みです。",
      "points": [
        {
          "t": "信仰の柱",
          "b": "経済的余裕のある人にはザカートが義務づけられており、一般的には対象となる蓄えの年2.5％を分かち合います。"
        },
        {
          "t": "金銭以上の贈り物",
          "b": "サダカ（自発的な善行・施し）には多くの形があります。寄付だけでなく、誰かのために時間を割くこと、優しい一言をかけることも含まれます。"
        }
      ],
      "meaning": "神の道のために財を施す人々のたとえは、一粒の種が七つの穂を出し、それぞれの穂に百の粒が実るようなものである。",
      "reflection": "差し出したものは育ち、ときに想像をはるかに超えて実を結びます。",
      "tags": "#イスラームを知る #ザカート #喜捨 #寛大さ #連帯 #クルアーン"
    },
    "ko": {
      "label": "너그러움과 나눔",
      "question": "이슬람에서 나눔과 자선이 왜 그렇게 중요한가요?",
      "myth": "자선은 단순한 세금일 뿐이다",
      "reality": "자카트(정화의 자선)는 이슬람의 다섯 기둥 중 하나입니다. 자신의 재산 일부를 도움이 필요한 사람들에게 나누는 제도입니다.",
      "points": [
        {
          "t": "신앙의 기둥",
          "b": "경제적 여유가 있는 이들에게 자카트는 의무입니다. 일반적으로 매년 기준에 해당하는 저축의 2.5%를 나눕니다."
        },
        {
          "t": "단순한 기부 그 이상",
          "b": "자발적인 선행(사다까)은 다양한 모습을 띱니다. 기부금뿐만 아니라 시간을 내어주는 것, 따뜻한 말 한마디도 모두 나눔입니다."
        }
      ],
      "meaning": "하나님의 길에서 재물을 나누는 이들은 일곱 이삭을 맺는 한 알의 씨앗과 같으니, 각 이삭마다 백 개의 낟알이 달리느니라.",
      "reflection": "우리가 나눈 것은 자라납니다. 때로는 상상하는 것보다 훨씬 크게요.",
      "tags": "#이슬람알아보기 #자카트 #자선 #나눔 #연대 #꾸란"
    },
    "fa": {
      "label": "بخشندگی و زکات",
      "question": "چرا بخشش در اسلام این‌قدر مهم است؟",
      "myth": "زکات فقط یک مالیات ساده است",
      "reality": "زکات (صدقه پاک‌کننده مال) یکی از پنج رکن اسلام است: بخشی از دارایی به نیازمندان اختصاص می‌یابد.",
      "points": [
        {
          "t": "یکی از ارکان ایمان",
          "b": "زکات برای کسانی که توانایی دارند واجب است: معمولاً ۲٫۵ درصد از پس‌انداز واجد شرایط در سال."
        },
        {
          "t": "فراتر از کمک مالی",
          "b": "صدقه داوطلبانه شکل‌های گوناگونی دارد: کمک مالی، وقت گذاشتن، یا یک سخن مهربانانه."
        }
      ],
      "meaning": "مَثَل کسانی که دارایی خود را در راه خدا انفاق می‌کنند همچون دانه‌ای است که هفت خوشه برویاند و در هر خوشه صد دانه باشد.",
      "reflection": "آنچه می‌بخشیم، فراتر از تصور ما رشد می‌کند.",
      "tags": "#آشنایی_با_اسلام #زکات #صدقه #بخشش #همبستگی #قرآن"
    },
    "ar": {
      "label": "الكرم والزكاة",
      "question": "لماذا يحتل العطاء هذه المكانة الكبيرة في الإسلام؟",
      "myth": "الزكاة مجرد ضريبة مالية",
      "reality": "الزكاة ركن من أركان الإسلام الخمسة: نصيب محدد من المال يُطهر الثروة ويُردّ إلى المحتاجين.",
      "points": [
        {
          "t": "ركن من أركان الإيمان",
          "b": "تجب الزكاة على القادرين فقط، وغالباً ما تبلغ 2.5% من المدخرات التي حال عليها الحول."
        },
        {
          "t": "أوسع من المال",
          "b": "أما الصدقة التطوعية فتشمل كل خير: تبرعاً، أو وقتاً تبذله لغيرك، أو كلمة طيبة."
        }
      ],
      "meaning": "مثل الذين ينفقون أموالهم ابتغاء مرضاة الله كمثل حبة زرعت فأنبتت سبع سنابل، في كل سنبلة مئة حبة؛ والله يضاعف الأجر والبركة.",
      "reflection": "ما ننفقه ينمو ويبارك الله فيه أضعافاً مضاعفة.",
      "tags": "#التعريف_بالإسلام #الزكاة #الصدقة #الكرم #التكافل #القرآن"
    },
    "nl": {
      "label": "Vrijgevigheid",
      "question": "Waarom is vrijgevigheid zo belangrijk in de Islam?",
      "myth": "Liefdadigheid is slechts een belasting",
      "reality": "Zakaat (zuiverende liefdadigheid) is een van de vijf zuilen van de Islam: een deel van iemands bezit wordt herverdeeld aan mensen in nood.",
      "points": [
        {
          "t": "Een zuil van het geloof",
          "b": "Zakaat is verplicht voor wie het zich kan veroorloven: doorgaans 2,5% van het in aanmerking komende spaargeld per jaar."
        },
        {
          "t": "Veel meer dan een gift",
          "b": "Sadaqa, vrijwillige liefdadigheid, kent vele vormen: een donatie, tijd die je geeft of een vriendelijk woord."
        }
      ],
      "meaning": "Degenen die hun bezit uitgeven op de weg van God lijken op een graankorrel die zeven aren voortbrengt, met aan elke aar honderd korrels.",
      "reflection": "Wat we geven groeit, soms ver voorbij wat we ons kunnen voorstellen.",
      "tags": "#ontdekdeislam #zakaat #liefdadigheid #vrijgevigheid #solidariteit #koran"
    },
    "sw": {
      "label": "Ukarimu na Zaka",
      "question": "Kwa nini ukarimu ni muhimu sana katika Uislamu?",
      "myth": "Zaka ni kodi ya kawaida tu",
      "reality": "Zaka (sadaka inayotakasa mali) ni mojawapo ya nguzo tano za Uislamu: sehemu ya mali hugawiwa kwa wahitaji.",
      "points": [
        {
          "t": "Nguzo ya imani",
          "b": "Zaka ni wajibu kwa wenye uwezo: kwa kawaida ni 2.5% ya akiba inayostahiki kila mwaka."
        },
        {
          "t": "Zaidi ya kutoa pesa",
          "b": "Sadaka ya hiari inaweza kuwa katika namna nyingi: mchango, muda unaotoa, au neno zuri."
        }
      ],
      "meaning": "Mfano wa wale wanaotumia mali zao katika njia ya Mwenyezi Mungu ni kama punje moja iliyoota mashuke saba, katika kila shuke kuna punje mia.",
      "reflection": "Tunachotoa hukua zaidi kuliko tunavyoweza kufikiria.",
      "tags": "#ujueuislamu #zaka #sadaka #ukarimu #mshikamano #qurani"
    },
    "ha": {
      "label": "Kyauta da Zakka",
      "question": "Me ya sa kyauta take da muhimmanci sosai a Musulunci?",
      "myth": "Zakka haraji ne kawai",
      "reality": "Zakka (sadaka mai tsarkake dukiya) na cikin ginshiƙai biyar na Musulunci: ana raba wani kason dukiya ga mabukata.",
      "points": [
        {
          "t": "Ginshiƙin imani",
          "b": "Zakka wajiba ce ga masu iko: galibi kashi 2.5% na ajiyar da ta cika shekara."
        },
        {
          "t": "Fiye da kuɗi kawai",
          "b": "Sadaka ta sa-kai tana da siffofi da dama: taimako, ba da lokaci, ko kyakkyawar magana."
        }
      ],
      "meaning": "Misalin waɗanda ke ciyar da dukiyarsu a tafarkin Allah kamar ƙwayar hatsi ce da ta fitar da zangarniya bakwai, a kowace zangarniya akwai ƙwaya ɗari.",
      "reflection": "Abin da muka bayar yana ƙaruwa fiye da yadda muke tsammani.",
      "tags": "#fahimtarmusulunci #zakka #sadaka #kyauta #taimako #alqurani"
    },
    "pl": {
      "label": "Hojność i jałmużna",
      "question": "Dlaczego hojność jest tak ważna w islamie?",
      "myth": "Jałmużna to tylko zwykły podatek",
      "reality": "Zakat (oczyszczająca jałmużna) to jeden z pięciu filarów islamu: część majątku jest przekazywana osobom w potrzebie.",
      "points": [
        {
          "t": "Filar wiary",
          "b": "Zakat jest obowiązkowy dla osób, które mają ku temu środki: zazwyczaj 2,5% kwalifikujących się oszczędności rocznie."
        },
        {
          "t": "Więcej niż dar materialny",
          "b": "Sadaka, czyli dobrowolna dobroczynność, może mieć wiele form: wsparcie finansowe, poświęcony czas, życzliwe słowo."
        }
      ],
      "meaning": "Ci, którzy wydają swoje dobra na drodze Boga, są podobni do ziarna, które rodzi siedem kłosów, a w każdym kłosie jest sto ziaren.",
      "reflection": "To, co dajemy, rośnie — często ponad to, co sobie wyobrażamy.",
      "tags": "#poznajislam #zakat #dobroczynnosc #hojnosc #solidarnosc #koran"
    },
    "uk": {
      "label": "Щедрість і закят",
      "question": "Чому щедрість така важлива в Ісламі?",
      "myth": "Закят — це просто податок",
      "reality": "Закят (очищувальна милостиня) — один із п'яти стовпів Ісламу: частина достатку передається нужденним.",
      "points": [
        {
          "t": "Стовп віри",
          "b": "Закят обов'язковий для тих, хто має змогу: зазвичай це 2,5% від заощаджень щороку."
        },
        {
          "t": "Більше ніж гроші",
          "b": "Садака — добровільне добро — може мати багато форм: підтримка, приділений час, добре слово."
        }
      ],
      "meaning": "Ті, хто витрачає своє майно на шляху Бога, подібні до зерна, що дає сім колосків, і в кожному колоску — по сто зерен.",
      "reflection": "Те, що ми віддаємо, зростає понад наші очікування.",
      "tags": "#пізнатиіслам #закят #доброчинність #щедрість #солідарність #коран"
    },
    "vi": {
      "label": "Lòng rộng lượng",
      "question": "Vì sao lòng rộng lượng lại quan trọng đến vậy trong Hồi giáo?",
      "myth": "Từ thiện chỉ giống như một loại thuế",
      "reality": "Zakat (khoản bố thí thanh lọc) là một trong năm trụ cột của Hồi giáo: một phần tài sản được san sẻ lại cho những người đang gặp khó khăn.",
      "points": [
        {
          "t": "Một trụ cột của đức tin",
          "b": "Zakat là nghĩa vụ đối với những ai có khả năng: thông thường là 2,5% số tiền tiết kiệm đủ điều kiện mỗi năm."
        },
        {
          "t": "Hơn cả một món quà vật chất",
          "b": "Sadaqa, việc thiện tự nguyện, có thể mang nhiều hình thức: một khoản quyên góp, thời gian dành cho người khác, hay một lời nói tử tế."
        }
      ],
      "meaning": "Hình ảnh những người chi tiêu tài sản của mình trên con đường của Thượng đế giống như một hạt giống mọc lên bảy bông, mỗi bông mang một trăm hạt.",
      "reflection": "Những gì ta cho đi sẽ lớn lên, đôi khi vượt xa cả điều ta tưởng tượng.",
      "tags": "#timhieuhoigiao #zakat #tuthien #rongluong #doanket #quran"
    },
    "th": {
      "label": "ความเอื้อเฟื้อเผื่อแผ่",
      "question": "ทำไมความเอื้อเฟื้อจึงสำคัญมากในอิสลาม?",
      "myth": "การบริจาคทานเป็นเพียงภาษีอย่างหนึ่ง",
      "reality": "ซะกาต (ทานเพื่อความบริสุทธิ์) เป็นหนึ่งในห้าหลักปฏิบัติของอิสลาม คือการแบ่งปันทรัพย์สินส่วนหนึ่งคืนสู่ผู้ที่ขัดสน",
      "points": [
        {
          "t": "เสาหลักแห่งศรัทธา",
          "b": "ซะกาตเป็นหน้าที่สำหรับผู้ที่มีความสามารถ โดยทั่วไปคือ 2.5% ของเงินออมที่เข้าเกณฑ์ในแต่ละปี"
        },
        {
          "t": "มากกว่าแค่การให้เงิน",
          "b": "ซอดาเกาะฮ์ หรือการให้ทานด้วยความสมัครใจ มีหลายรูปแบบ ไม่ว่าจะเป็นการบริจาค การสละเวลาให้ผู้อื่น หรือคำพูดที่อ่อนโยน"
        }
      ],
      "meaning": "อุปมาบรรดาผู้บริจาคทรัพย์สินของตนในหนทางของอัลลอฮ์ เปรียบเสมือนเมล็ดพืชหนึ่งเมล็ดที่งอกเงยเป็นเจ็ดรวง ในแต่ละรวงมีหนึ่งร้อยเมล็ด",
      "reflection": "สิ่งที่เราให้ไปจะเติบโตขึ้น บางครั้งงอกงามเกินกว่าที่เราคาดคิด",
      "tags": "#รู้จักอิสลาม #ซะกาต #การให้ #เอื้อเฟื้อ #ช่วยเหลือกัน #อัลกุรอาน"
    },
    "ms": {
      "label": "Kemurahan hati & Zakat",
      "question": "Mengapa kemurahan hati begitu penting dalam Islam?",
      "myth": "Zakat hanyalah cukai biasa",
      "reality": "Zakat (sedekah penyucian harta) ialah salah satu daripada lima rukun Islam: sebahagian harta diagihkan kepada golongan yang memerlukan.",
      "points": [
        {
          "t": "Rukun keimanan",
          "b": "Zakat wajib bagi mereka yang berkemampuan: lazimnya 2.5% daripada simpanan yang layak setiap tahun."
        },
        {
          "t": "Lebih daripada pemberian wang",
          "b": "Sedekah sukarela boleh datang dalam pelbagai bentuk: sumbangan, masa yang diluangkan atau ucapan yang baik."
        }
      ],
      "meaning": "Bandingan orang yang membelanjakan hartanya pada jalan Allah adalah seperti sebutir benih yang menumbuhkan tujuh tangkai, pada tiap-tiap tangkai pula terdapat seratus biji.",
      "reflection": "Apa yang kita beri akan berkembang melampaui jangkaan kita.",
      "tags": "#mengenaliislam #zakat #sedekah #dermawan #prihatin #alquran"
    },
    "tl": {
      "label": "Pagkabukas-palad",
      "question": "Bakit napakahalaga ng pagbibigay sa Islam?",
      "myth": "Ang kawanggawa ay isang buwis lamang",
      "reality": "Ang Zakat (nagdadalisay na kawanggawa) ay isa sa limang haligi ng Islam: bahagi ng yaman ang ibinabahagi sa mga nangangailangan.",
      "points": [
        {
          "t": "Haligi ng pananampalataya",
          "b": "Obligado ang Zakat para sa may kakayahan: karaniwang 2.5% ng kwalipikadong ipon bawat taon."
        },
        {
          "t": "Higit pa sa donasyon",
          "b": "Ang Sadaqa o kusang-loob na kabutihan ay may maraming anyo: tulong pinansyal, inilaang oras, o magandang salita."
        }
      ],
      "meaning": "Ang mga gumugugol ng kanilang yaman sa landas ng Diyos ay tulad ng isang butil na nagpapasibol ng pitong uhay, at sa bawat uhay ay may sandaang butil.",
      "reflection": "Ang ibinibigay natin ay lumalago nang higit pa sa ating inaakala.",
      "tags": "#tuklasinangislam #zakat #kawanggawa #pagkabukaspalad #pagtutulungan #quran"
    }
  },
  "jesus": {
    "es": {
      "label": "Jesús en el Islam",
      "question": "¿Qué lugar ocupa Jesús en el Islam?",
      "myth": "Los musulmanes no respetan a Jesús",
      "reality": "Jesús (ʿĪsā) es uno de los mayores mensajeros del Islam. Los musulmanes creen en su nacimiento milagroso y honran a su madre, María (Maryam).",
      "points": [
        {
          "t": "Un mensajero amado",
          "b": "Es mencionado muchas veces en el Corán, y los musulmanes dicen «la paz sea con él» cada vez que pronuncian su nombre."
        },
        {
          "t": "Una diferencia respetuosa",
          "b": "Para los musulmanes, Jesús es un profeta y no el hijo de Dios: una diferencia de creencia que no impide el respeto."
        }
      ],
      "meaning": "Los ángeles dijeron: «¡Oh María! Dios te anuncia una palabra Suya: su nombre será el Mesías, Jesús, hijo de María, honrado en este mundo y en el otro, y uno de los más cercanos a Dios.»",
      "reflection": "Jesús y María son honrados en el Corán.",
      "tags": "#descubrirelislam #jesus #maryam #profetas #coran #dialogo"
    },
    "pt": {
      "label": "Jesus no Islã",
      "question": "Qual é o lugar de Jesus no Islã?",
      "myth": "Os muçulmanos não respeitam Jesus",
      "reality": "Jesus (ʿĪsā) é um dos maiores mensageiros do Islã. Os muçulmanos creem em seu nascimento milagroso e honram sua mãe, Maria (Maryam).",
      "points": [
        {
          "t": "Um mensageiro amado",
          "b": "Ele é citado muitas vezes no Alcorão, e os muçulmanos dizem «que a paz esteja com ele» sempre que seu nome é mencionado."
        },
        {
          "t": "Uma diferença respeitosa",
          "b": "Para os muçulmanos, Jesus é um profeta e não o filho de Deus: uma diferença de crença que não impede o respeito."
        }
      ],
      "meaning": "Os anjos disseram: «Ó Maria! Deus te anuncia uma palavra vinda d'Ele: seu nome será o Messias, Jesus, filho de Maria, honrado neste mundo e no próximo, e um dos mais próximos de Deus.»",
      "reflection": "Jesus e Maria são honrados no Alcorão.",
      "tags": "#descobriroisla #jesus #maryam #profetas #alcorao #dialogo"
    },
    "zh": {
      "label": "伊斯兰中的耶稣",
      "question": "耶稣在伊斯兰中处于什么地位？",
      "myth": "穆斯林不尊重耶稣",
      "reality": "耶稣（尔撒）是伊斯兰中最伟大的使者之一。穆斯林相信他奇迹般的诞生，并非常敬重他的母亲玛利亚（麦尔彦）。",
      "points": [
        {
          "t": "受人敬爱的使者",
          "b": "《古兰经》中多次提到他，穆斯林每当提及他的名字时都会虔诚地说“愿他平安”。"
        },
        {
          "t": "带着尊重的差异",
          "b": "在穆斯林看来，耶稣是先知而非上帝之子：这是信仰理解上的差异，但并不妨碍深切的尊重。"
        }
      ],
      "meaning": "当时众天使说：“麦尔彦啊！真主确已把从祂发出的一句话向你报喜，他的名字是麦西哈·麦尔彦之子尔撒，他在今世和后世都是有尊荣的，也是真主所亲近的。”",
      "reflection": "耶稣与玛利亚在《古兰经》中都备受尊崇。",
      "tags": "#认识伊斯兰 #耶稣 #玛利亚 #先知 #古兰经 #跨文化对话"
    },
    "hi": {
      "label": "इस्लाम में ईसा (यीशु)",
      "question": "इस्लाम में ईसा (यीशु) का क्या स्थान है?",
      "myth": "मुसलमान यीशु का सम्मान नहीं करते",
      "reality": "ईसा (यीशु) इस्लाम के सबसे महान संदेशवाहकों में से एक हैं। मुसलमान उनके चमत्कारी जन्म में विश्वास रखते हैं और उनकी माँ मरियम का सम्मान करते हैं।",
      "points": [
        {
          "t": "प्रिय संदेशवाहक",
          "b": "क़ुरआन में उनका कई बार उल्लेख है, और मुसलमान हर बार उनका नाम लेने पर “उन पर शांति हो” कहते हैं।"
        },
        {
          "t": "सम्मानजनक अंतर",
          "b": "मुसलमानों के लिए ईसा एक पैगंबर हैं, ईश्वर के पुत्र नहीं: आस्था का यह अंतर सम्मान में बाधा नहीं बनता।"
        }
      ],
      "meaning": "फ़रिश्तों ने कहा: “ऐ मरियम! ईश्वर तुम्हें अपनी ओर से एक वचन की शुभ सूचना देता है: उनका नाम मसीह ईसा, मरियम का पुत्र होगा, इस दुनिया और परलोक में सम्मानित, और ईश्वर के करीबी लोगों में से एक।”",
      "reflection": "क़ुरआन में ईसा और मरियम का बहुत सम्मान किया गया है।",
      "tags": "#इस्लामकोजानें #ईसा #मरियम #पैगंबर #क़ुरआन #संवाद"
    },
    "bn": {
      "label": "ইসলামে যিশু (ঈসা)",
      "question": "ইসলামে যিশুর অবস্থান কী?",
      "myth": "মুসলিমরা যিশুকে সম্মান করেন না",
      "reality": "যিশু (ঈসা) ইসলামের অন্যতম শ্রেষ্ঠ রাসূল। মুসলিমরা তাঁর অলৌকিক জন্মে বিশ্বাস করেন এবং তাঁর মা মেরিকে (মারিয়াম) গভীরভাবে সম্মান করেন।",
      "points": [
        {
          "t": "একজন প্রিয় বার্তাবাহক",
          "b": "কুরআনে তাঁর কথা বহুবার উল্লেখ আছে, এবং তাঁর নাম নিলে মুসলিমরা সম্মানের সাথে “তাঁর ওপর শান্তি বর্ষিত হোক” বলে থাকেন।"
        },
        {
          "t": "সম্মানজনক পার্থক্য",
          "b": "মুসলিমদের দৃষ্টিতে যিশু একজন নবী, ঈশ্বরের পুত্র নন: বিশ্বাসের এই পার্থক্য পারস্পরিক সম্মানের পথে কোনো বাধা নয়।"
        }
      ],
      "meaning": "ফেরেশতারা বলেছিল: “হে মারিয়াম! আল্লাহ আপনাকে তাঁর পক্ষ থেকে এক বাণীর সুসংবাদ দিচ্ছেন: তাঁর নাম হবে মসীহ, মারিয়ামের পুত্র ঈসা, তিনি দুনিয়া ও আখিরাতে সম্মানিত এবং আল্লাহর নৈকট্যপ্রাপ্তদের একজন হবেন।”",
      "reflection": "কুরআনে যিশু এবং মেরি উভয়েই অত্যন্ত সম্মানিত।",
      "tags": "#ইসলামজানুন #যিশু #মারিয়াম #নবী #কুরআন #সংলাপ"
    },
    "ru": {
      "label": "Иисус в Исламе",
      "question": "Какое место Иисус занимает в Исламе?",
      "myth": "Мусульмане не уважают Иисуса",
      "reality": "Иисус (Иса) — один из величайших посланников в Исламе. Мусульмане верят в его чудесное рождение и почитают его мать Марию (Марьям).",
      "points": [
        {
          "t": "Почитаемый посланник",
          "b": "Он многократно упомянут в Коране, и мусульмане произносят «мир ему» при каждом упоминании его имени."
        },
        {
          "t": "Уважительное различие",
          "b": "Для мусульман Иисус — пророк, а не сын Бога: различие убеждений не мешает глубокому уважению."
        }
      ],
      "meaning": "Ангелы сказали: «О Мария! Бог радует тебя вестью о Слове от Него: имя ему — Мессия Иисус, сын Марии, почитаемый в этом мире и в мире вечном, и один из приближённых к Богу».",
      "reflection": "Иисус и Мария глубоко почитаются в Коране.",
      "tags": "#открытьислам #иисус #мария #пророки #коран #диалог"
    },
    "ur": {
      "label": "اسلام میں عیسیٰؑ",
      "question": "اسلام میں حضرت عیسیٰؑ کا کیا مقام ہے؟",
      "myth": "مسلمان عیسیٰؑ کا احترام نہیں کرتے",
      "reality": "حضرت عیسیٰؑ اسلام کے عظیم ترین رسولوں میں سے ہیں۔ مسلمان ان کی معجزانہ پیدائش پر ایمان رکھتے ہیں اور ان کی والدہ حضرت مریمؑ کی تعظیم کرتے ہیں۔",
      "points": [
        {
          "t": "محبوب پیغمبر",
          "b": "قرآن میں ان کا ذکر بار بار آیا ہے، اور مسلمان ان کے نام کے ساتھ «ان پر سلامتی ہو» کہتے ہیں۔"
        },
        {
          "t": "باوقار اختلاف",
          "b": "مسلمانوں کے نزدیک عیسیٰؑ نبی ہیں، خدا کے بیٹے نہیں: عقیدے کا یہ فرق احترام کی راہ میں رکاوٹ نہیں۔"
        }
      ],
      "meaning": "فرشتوں نے کہا: «اے مریم! بے شک اللہ تمہیں اپنی طرف سے ایک کلمے کی خوشخبری دیتا ہے، اس کا نام مسیح عیسیٰ ابنِ مریم ہوگا، وہ دنیا اور آخرت میں معزز اور اللہ کے مقربین میں سے ہوں گے۔»",
      "reflection": "قرآن میں حضرت عیسیٰؑ اور حضرت مریمؑ کو عزت و تکریم دی گئی ہے۔",
      "tags": "#اسلام_کو_جانیں #عیسیٰ #مریم #انبیاء #قرآن #مکالمہ"
    },
    "id": {
      "label": "Yesus dalam Islam",
      "question": "Bagaimana kedudukan Yesus (Nabi Isa) dalam Islam?",
      "myth": "Umat Islam tidak menghormati Yesus",
      "reality": "Nabi Isa (Yesus) adalah salah satu utusan paling mulia dalam Islam. Umat Islam meyakini kelahirannya yang mukjizat dan memuliakan ibunya, Maryam.",
      "points": [
        {
          "t": "Utusan yang dicintai",
          "b": "Beliau disebut berkali-kali dalam Al-Qur'an, dan umat Islam mengucapkan “semoga damai tercurah atasnya” setiap kali menyebut namanya."
        },
        {
          "t": "Perbedaan yang penuh hormat",
          "b": "Bagi umat Islam, Nabi Isa adalah nabi dan bukan anak Tuhan: perbedaan keyakinan yang tidak mengurangi rasa hormat."
        }
      ],
      "meaning": "Para malaikat berkata: “Wahai Maryam! Sesungguhnya Allah menyampaikan kabar gembira kepadamu dengan kalimat dari-Nya, namanya Al-Masih Isa putra Maryam, seorang yang terkemuka di dunia dan di akhirat serta termasuk orang-orang yang didekatkan kepada Allah.”",
      "reflection": "Nabi Isa dan Maryam dimuliakan dalam Al-Qur'an.",
      "tags": "#mengenalislam #isa #maryam #nabi #alquran #dialog"
    },
    "de": {
      "label": "Jesus im Islam",
      "question": "Welchen Stellenwert hat Jesus im Islam?",
      "myth": "Muslime respektieren Jesus nicht",
      "reality": "Jesus (ʿĪsā) gehört zu den größten Gesandten im Islam. Muslime glauben an seine wundersame Geburt und ehren seine Mutter Maria (Maryam).",
      "points": [
        {
          "t": "Ein geliebter Gesandter",
          "b": "Er wird im Koran vielfach erwähnt, und Muslime sagen „Friede sei mit ihm“, wann immer sein Name genannt wird."
        },
        {
          "t": "Ein respektvoller Unterschied",
          "b": "Für Muslime ist Jesus ein Prophet und nicht der Sohn Gottes: ein Unterschied im Glauben, der Respekt nicht ausschließt."
        }
      ],
      "meaning": "Die Engel sprachen: „O Maria! Gott verkündet dir ein Wort von Ihm: Sein Name ist der Messias, Jesus, Sohn der Maria, hochgeachtet im Diesseits und im Jenseits, und einer der Gott Nahestehenden.“",
      "reflection": "Jesus und Maria werden im Koran hoch geehrt.",
      "tags": "#islamentdecken #jesus #maryam #propheten #koran #dialog"
    },
    "tr": {
      "label": "İslam'da İsa",
      "question": "Hz. İsa'nın İslam'daki yeri nedir?",
      "myth": "Müslümanlar İsa'ya saygı duymaz",
      "reality": "Hz. İsa İslam'ın en büyük elçilerinden biridir. Müslümanlar onun mucizevi doğumuna inanır ve annesi Hz. Meryem'e büyük saygı gösterir.",
      "points": [
        {
          "t": "Sevilen bir elçi",
          "b": "Kur'an'da pek çok kez anılır ve Müslümanlar adı her geçtiğinde “selam üzerine olsun” der."
        },
        {
          "t": "Saygılı bir inanç farkı",
          "b": "Müslümanlara göre Hz. İsa Allah'ın oğlu değil, seçkin bir peygamberdir; bu inanç farkı saygıya engel değildir."
        }
      ],
      "meaning": "Melekler şöyle demişti: “Ey Meryem! Allah seni kendisinden bir kelime ile müjdeliyor; adı Meryem oğlu Mesih İsa'dır; dünyada da ahirette de şerefli ve Allah'a yakın kılınanlardandır.”",
      "reflection": "Hz. İsa ve Hz. Meryem Kur'an'da yüceltilir.",
      "tags": "#islamikessfet #isa #meryem #peygamberler #kuran #diyalog"
    },
    "it": {
      "label": "Gesù nell'Islam",
      "question": "Che posto occupa Gesù nell'Islam?",
      "myth": "I musulmani non rispettano Gesù",
      "reality": "Gesù (ʿĪsā) è uno dei più grandi messaggeri dell'Islam. I musulmani credono nella sua nascita miracolosa e onorano sua madre, Maria (Maryam).",
      "points": [
        {
          "t": "Un messaggero amato",
          "b": "È citato molte volte nel Corano e i musulmani dicono «la pace sia su di lui» ogni volta che viene pronunciato il suo nome."
        },
        {
          "t": "Una differenza rispettosa",
          "b": "Per i musulmani Gesù è un profeta e non il figlio di Dio: una differenza di fede che non impedisce il rispetto."
        }
      ],
      "meaning": "Dissero gli angeli: «O Maria! Dio ti annuncia una parola da parte Sua: il suo nome sarà il Messia, Gesù figlio di Maria, onorato in questo mondo e nell'altro, e uno dei vicini a Dio.»",
      "reflection": "Gesù e Maria sono onorati nel Corano.",
      "tags": "#scoprirelislam #gesu #maryam #profeti #corano #dialogo"
    },
    "ja": {
      "label": "イスラームにおけるイエス",
      "question": "イスラームではイエスはどのように位置づけられていますか？",
      "myth": "ムスリムはイエスを敬っていない",
      "reality": "イエス（イーサー）はイスラームで最も偉大な使徒のひとりです。ムスリムは彼の奇跡的な誕生を信じ、母マリア（マルヤム）を深く敬っています。",
      "points": [
        {
          "t": "愛され敬われる使徒",
          "b": "クルアーンの中で何度も言及され、ムスリムは彼の名を口にするたびに「彼に平安あれ」と敬意を添えます。"
        },
        {
          "t": "敬意ある違い",
          "b": "ムスリムにとってイエスは神の子ではなく預言者です。信仰上の違いはありますが、深い尊敬を妨げるものではありません。"
        }
      ],
      "meaning": "天使たちは言った。「おおマリアよ、神は御身のもとからの御言葉について吉報を授けたもう。その名はメシア、マリアの子イエス。現世でも来世でも誉れ高く、神の御そば近くに置かれる者である。」",
      "reflection": "イエスとマリアはクルアーンの中で敬われています。",
      "tags": "#イスラームを知る #イエス #マリア #預言者 #クルアーン #対話"
    },
    "ko": {
      "label": "이슬람의 예수",
      "question": "이슬람에서 예수는 어떤 위치에 있나요?",
      "myth": "무슬림은 예수를 존중하지 않는다",
      "reality": "예수(이사)는 이슬람에서 가장 위대한 사도 중 한 분입니다. 무슬림은 그의 기적적인 탄생을 믿으며 어머니 마리아(마르얌)를 깊이 존경합니다.",
      "points": [
        {
          "t": "사랑받는 사도",
          "b": "꾸란에서 그의 이름은 여러 번 언급되며, 무슬림은 그의 이름을 부를 때마다 ‘그에게 평화가 있기를’이라고 말합니다."
        },
        {
          "t": "존중 속의 차이",
          "b": "무슬림에게 예수는 하나님의 아들이 아니라 선지자입니다. 믿음의 차이는 있지만, 깊은 존경심을 막지는 못합니다."
        }
      ],
      "meaning": "천사들이 말하길, “오 마리아여, 하나님께서 그분으로부터 온 말씀의 기쁜 소식을 전하시나니, 그의 이름은 메시아, 마리아의 아들 예수이며, 이 세상과 내세에서 존귀하고 하나님께 가까이 있는 자 중 하나가 되리라.”",
      "reflection": "예수와 마리아는 꾸란에서 깊이 존중받습니다.",
      "tags": "#이슬람알아보기 #예수 #마리아 #선지자 #꾸란 #대화"
    },
    "fa": {
      "label": "عیسی در اسلام",
      "question": "جایگاه عیسی مسیح در اسلام چیست؟",
      "myth": "مسلمانان به عیسی احترام نمی‌گذارند",
      "reality": "عیسی (ع) یکی از بزرگ‌ترین پیامبران در اسلام است. مسلمانان به تولد معجزه‌آسای او باور دارند و مادرش مریم (س) را گرامی می‌دارند.",
      "points": [
        {
          "t": "پیامبری محبوب",
          "b": "نام او بارها در قرآن آمده و مسلمانان هنگام بردن نامش می‌گویند «سلام بر او»."
        },
        {
          "t": "تفاوت محترمانه",
          "b": "از دید مسلمانان، عیسی پیامبر خداست نه فرزند خدا: تفاوتی اعتقادی که مانع احترام نمی‌شود."
        }
      ],
      "meaning": "فرشتگان گفتند: «ای مریم! خدا تو را به کلمه‌ای از جانب خود مژده می‌دهد که نامش مسیح عیسی پسر مریم است، آبرومند در دنیا و آخرت و از مقربان درگاه خدا.»",
      "reflection": "عیسی و مریم در قرآن بسیار گرامی داشته شده‌اند.",
      "tags": "#آشنایی_با_اسلام #عیسی #مریم #پیامبران #قرآن #گفتگو"
    },
    "ar": {
      "label": "عيسى عليه السلام في الإسلام",
      "question": "ما مكانة عيسى (يسوع) في الإسلام؟",
      "myth": "المسلمون لا يحترمون عيسى",
      "reality": "عيسى عليه السلام من أعظم رسل الله في الإسلام. يؤمن المسلمون بولادته المعجزة ويجلّون أمه مريم عليها السلام.",
      "points": [
        {
          "t": "نبي كريم ومحبوب",
          "b": "ذُكر اسمه مرات عديدة في القرآن، ويقول المسلمون «عليه السلام» كلما ذُكر اسمه."
        },
        {
          "t": "اختلاف باحترام",
          "b": "يؤمن المسلمون أنه نبيّ مرسل وليس ابناً لله: اختلاف في الاعتقاد لا يمنع المحبة والتقدير."
        }
      ],
      "meaning": "بشّرت الملائكة مريم أن الله يهبها ولداً بكلمة منه، اسمه المسيح عيسى ابن مريم، عظيم القدر في الدنيا والآخرة ومن المقربين عند الله.",
      "reflection": "عيسى ومريم عليهما السلام محل تكريم عظيم في القرآن.",
      "tags": "#التعريف_بالإسلام #عيسى_عليه_السلام #مريم #الأنبياء #القرآن #حوار"
    },
    "nl": {
      "label": "Jezus in de Islam",
      "question": "Welke plaats heeft Jezus in de Islam?",
      "myth": "Moslims hebben geen respect voor Jezus",
      "reality": "Jezus (ʿĪsā) is een van de grootste boodschappers in de Islam. Moslims geloven in zijn wonderbaarlijke geboorte en eren zijn moeder Maria (Maryam).",
      "points": [
        {
          "t": "Een geliefde boodschapper",
          "b": "Hij wordt vaak genoemd in de Koran, en moslims zeggen «vrede zij met hem» telkens wanneer zijn naam valt."
        },
        {
          "t": "Een respectvol verschil",
          "b": "Voor moslims is Jezus een profeet en niet de zoon van God: een geloofsverschil dat respect niet in de weg staat."
        }
      ],
      "meaning": "De engelen zeiden: «O Maria! God brengt jou het goede nieuws van een woord van Hem: zijn naam is de Messias, Jezus, zoon van Maria, geëerd in deze wereld en het hiernamaals, en een van hen die dicht bij God staan.»",
      "reflection": "Jezus en Maria worden geëerd in de Koran.",
      "tags": "#ontdekdeislam #jezus #maryam #profeten #koran #dialoog"
    },
    "sw": {
      "label": "Yesu katika Uislamu",
      "question": "Yesu ana nafasi gani katika Uislamu?",
      "myth": "Waislamu hawamheshimu Yesu",
      "reality": "Yesu (Nabii Isa) ni mmoja wa mitume wakuu katika Uislamu. Waislamu wanaamini kuzaliwa kwake kwa muujiza na wanamheshimu mama yake, Mariamu (Maryam).",
      "points": [
        {
          "t": "Mtume anayependwa",
          "b": "Ametajwa mara nyingi katika Qur'ani, na Waislamu husema “amani iwe juu yake” kila jina lake linapotajwa."
        },
        {
          "t": "Tofauti yenye heshima",
          "b": "Kwa Waislamu, Yesu ni nabii na si mwana wa Mungu: tofauti ya imani isiyozuia heshima."
        }
      ],
      "meaning": "Malaika walisema: “Ewe Maryam! Hakika Mwenyezi Mungu anakupa habari njema za Neno litokalo Kwake: jina lake ni Masihi Isa mwana wa Maryam, mwenye heshima duniani na akhera, na miongoni mwa waliowekwa karibu na Mungu.”",
      "reflection": "Yesu na Maryam wanaheshimiwa sana katika Qur'ani.",
      "tags": "#ujueuislamu #yesu #maryam #mitume #qurani #mazungumzo"
    },
    "ha": {
      "label": "Annabi Isa a Musulunci",
      "question": "Wane matsayi Annabi Isa (Yesu) yake da shi a Musulunci?",
      "myth": "Musulmi ba sa girmama Annabi Isa",
      "reality": "Annabi Isa (Yesu) yana ɗaya daga cikin manyan manzanni a Musulunci. Musulmi suna gaskata haihuwarsa ta mu'ujiza kuma suna girmama mahaifiyarsa, Maryam.",
      "points": [
        {
          "t": "Manzo abin ƙauna",
          "b": "An ambace shi sau da yawa a Alƙur'ani, kuma Musulmi suna cewa “amincin Allah ya tabbata a gare shi” duk lokacin da suka ambaci sunansa."
        },
        {
          "t": "Bambanci cikin girmamawa",
          "b": "A wajen Musulmi, Annabi Isa annabi ne ba ɗan Allah ba: bambancin imani da ba ya hana girmamawa."
        }
      ],
      "meaning": "Mala'iku suka ce: “Ya Maryam! Lalle Allah yana yi miki bushara da wata kalma daga gare Shi: sunansa Almasihu Isa ɗan Maryam, mai girma a duniya da lahira, kuma yana daga makusantan Allah.”",
      "reflection": "Ana girmama Annabi Isa da Maryam a cikin Alƙur'ani.",
      "tags": "#fahimtarmusulunci #isa #maryam #annabawa #alqurani #tattaunawa"
    },
    "pl": {
      "label": "Jezus w islamie",
      "question": "Jakie miejsce zajmuje Jezus w islamie?",
      "myth": "Muzułmanie nie szanują Jezusa",
      "reality": "Jezus (Isa) jest jednym z największych posłańców w islamie. Muzułmanie wierzą w jego cudowne narodziny i czczą jego matkę, Marię (Marjam).",
      "points": [
        {
          "t": "Umiłowany posłaniec",
          "b": "Jest wielokrotnie wspominany w Koranie, a muzułmanie dodają „pokój z nim” przy każdej wzmiance o jego imieniu."
        },
        {
          "t": "Różnica pełna szacunku",
          "b": "Dla muzułmanów Jezus jest prorokiem, a nie synem Bożym — to różnica wiary, która nie wyklucza szacunku."
        }
      ],
      "meaning": "Aniołowie powiedzieli: „O Mario! Bóg zwiastuje ci radosną wieść o Słowie pochodzącym od Niego: imię jego będzie Mesjasz, Jezus, syn Marii, szanowany na tym świecie i w przyszłym, i jeden z bliskich Bogu.”",
      "reflection": "Jezus i Maria są w Koranie otoczeni wielkim szacunkiem.",
      "tags": "#poznajislam #jezus #maria #prorocy #koran #dialog"
    },
    "uk": {
      "label": "Ісус в Ісламі",
      "question": "Яке місце Ісус посідає в Ісламі?",
      "myth": "Мусульмани не поважають Ісуса",
      "reality": "Ісус (Іса) — один із найбільших посланців в Ісламі. Мусульмани вірять у його чудесне народження та шанують його матір Марію (Мар'ям).",
      "points": [
        {
          "t": "Шанований посланець",
          "b": "Він багато разів згаданий у Корані, і мусульмани кажуть «мир йому» щоразу, коли називають його ім'я."
        },
        {
          "t": "Шаноблива відмінність",
          "b": "Для мусульман Ісус — пророк, а не син Бога: відмінність у вірі не заважає повазі."
        }
      ],
      "meaning": "Ангели сказали: «О Маріє! Бог звіщає тобі радісну вість про Слово від Нього: ім'я йому — Месія Ісус, син Марії, шанований у цьому світі й у майбутньому та один із наближених до Бога».",
      "reflection": "Ісус і Марія глибоко шануються в Корані.",
      "tags": "#пізнатиіслам #ісус #марія #пророки #коран #діалог"
    },
    "vi": {
      "label": "Giê-su trong Hồi giáo",
      "question": "Giê-su có vị trí như thế nào trong Hồi giáo?",
      "myth": "Người Hồi giáo không tôn trọng Chúa Giê-su",
      "reality": "Giê-su (Isa) là một trong những vị sứ giả vĩ đại nhất của Hồi giáo. Người Hồi giáo tin vào sự ra đời kỳ diệu của ngài và tôn kính thân mẫu của ngài là bà Maria (Maryam).",
      "points": [
        {
          "t": "Một vị sứ giả được yêu mến",
          "b": "Ngài được nhắc đến nhiều lần trong Kinh Qur'an, và người Hồi giáo luôn nói “cầu bình an đến với ngài” mỗi khi nhắc đến tên ngài."
        },
        {
          "t": "Sự khác biệt đầy tôn trọng",
          "b": "Với người Hồi giáo, Giê-su là một vị tiên tri chứ không phải con của Thượng đế: đó là sự khác biệt về đức tin nhưng không ngăn cản lòng tôn kính."
        }
      ],
      "meaning": "Các thiên thần nói: “Hỡi Maryam! Thượng đế báo tin mừng cho bà về một Lời từ Ngài: tên ngài sẽ là Đấng Cứu Thế, Isa, con trai của Maryam, được tôn vinh ở đời này lẫn đời sau, và là một trong những người thân cận của Thượng đế.”",
      "reflection": "Giê-su và Maria đều được tôn kính trong Kinh Qur'an.",
      "tags": "#timhieuhoigiao #giesu #maria #tientri #quran #doithoai"
    },
    "th": {
      "label": "พระเยซูในอิสลาม",
      "question": "พระเยซูมีฐานะอย่างไรในศาสนาอิสลาม?",
      "myth": "มุสลิมไม่ให้เกียรติพระเยซู",
      "reality": "พระเยซู (อีซา) เป็นหนึ่งในศาสนทูตที่ยิ่งใหญ่ที่สุดของอิสลาม มุสลิมศรัทธาในการประสูติอันมหัศจรรย์ของท่าน และยกย่องมารดาของท่านคือมารีย์ (มัรยัม)",
      "points": [
        {
          "t": "ศาสนทูตผู้เป็นที่รัก",
          "b": "ชื่อของท่านถูกกล่าวถึงหลายครั้งในอัลกุรอาน และทุกครั้งที่เอ่ยถึง มุสลิมจะกล่าวว่า “ขอความสันติจงมีแด่ท่าน”"
        },
        {
          "t": "ความแตกต่างด้วยความเคารพ",
          "b": "สำหรับมุสลิม พระเยซูทรงเป็นศาสดาไม่ใช่พระบุตรของพระเจ้า ซึ่งเป็นความต่างทางความเชื่อที่ไม่เคยขวางกั้นความเคารพ"
        }
      ],
      "meaning": "เมื่อมลาอิกะฮ์กล่าวว่า “โอ้มัรยัม แท้จริงอัลลอฮ์ทรงแจ้งข่าวดีแก่เธอด้วยพระดำรัสจากพระองค์ นามของเขาคืออัลมะซีฮ์ อีซา บุตรของมัรยัม ผู้ทรงเกียรติทั้งในโลกนี้และโลกหน้า และเป็นหนึ่งในบรรดาผู้ใกล้ชิดพระเจ้า”",
      "reflection": "ทั้งพระเยซูและมารีย์ต่างได้รับการยกย่องในอัลกุรอาน",
      "tags": "#รู้จักอิสลาม #พระเยซู #มัรยัม #ศาสดา #อัลกุรอาน #เสวนา"
    },
    "ms": {
      "label": "Nabi Isa dalam Islam",
      "question": "Apakah kedudukan Nabi Isa (Jesus) dalam Islam?",
      "myth": "Umat Islam tidak menghormati Jesus",
      "reality": "Nabi Isa ialah salah seorang rasul yang paling agung dalam Islam. Umat Islam mempercayai kelahirannya yang penuh mukjizat dan memuliakan ibunya, Maryam.",
      "points": [
        {
          "t": "Utusan yang dikasihi",
          "b": "Baginda disebut berkali-kali dalam Al-Quran, dan umat Islam mengucapkan “sejahtera ke atasnya” setiap kali menyebut namanya."
        },
        {
          "t": "Perbezaan yang penuh hormat",
          "b": "Bagi umat Islam, Nabi Isa ialah seorang nabi dan bukan anak Tuhan: perbezaan akidah yang tidak menghalang rasa hormat."
        }
      ],
      "meaning": "Para malaikat berkata: “Wahai Maryam! Sesungguhnya Allah menyampaikan khabar gembira kepadamu dengan kalimah daripada-Nya; namanya Al-Masih Isa putera Maryam, seorang yang terkemuka di dunia dan di akhirat serta termasuk dalam kalangan yang didekatkan kepada Allah.”",
      "reflection": "Nabi Isa dan Maryam dimuliakan dalam Al-Quran.",
      "tags": "#mengenaliislam #isa #maryam #nabi #alquran #dialog"
    },
    "tl": {
      "label": "Si Hesus sa Islam",
      "question": "Ano ang katayuan ni Hesus sa Islam?",
      "myth": "Hindi iginagalang ng mga Muslim si Hesus",
      "reality": "Si Hesus (Isa) ay isa sa mga pinakadakilang sugo sa Islam. Naniniwala ang mga Muslim sa kanyang mahimalang pagsilang at pinararangalan ang kanyang inang si Maria (Maryam).",
      "points": [
        {
          "t": "Minamahal na sugo",
          "b": "Maraming beses siyang binanggit sa Quran, at sinasabi ng mga Muslim ang “sumakanya nawa ang kapayapaan” tuwing binabanggit ang kanyang pangalan."
        },
        {
          "t": "Magalang na pagkakaiba",
          "b": "Para sa mga Muslim, si Hesus ay propeta at hindi anak ng Diyos: pagkakaiba ng paniniwala na hindi pumipigil sa paggalang."
        }
      ],
      "meaning": "Sinabi ng mga anghel: “O Maria! Nagbibigay ang Diyos sa iyo ng magandang balita ng isang Salita mula sa Kanya: ang pangalan niya ay ang Mesiyas, Hesus, anak ni Maria, pinarangalan sa mundong ito at sa kabilang buhay, at isa sa mga malalapit sa Diyos.”",
      "reflection": "Pinararangalan sina Hesus at Maria sa Quran.",
      "tags": "#tuklasinangislam #hesus #maria #mgapropeta #quran #diyalogo"
    }
  },
  "no-compulsion": {
    "es": {
      "label": "Libertad de creencia",
      "question": "¿Se puede obligar a alguien a creer?",
      "myth": "El Islam se impone por la fuerza",
      "reality": "El Corán afirma: «No hay coacción en la religión». Una fe impuesta no tendría valor: nace de una convicción libre.",
      "points": [
        {
          "t": "Libre elección",
          "b": "La fe reside en el corazón: nadie puede creer en lugar de otra persona."
        },
        {
          "t": "Respetar la conciencia",
          "b": "Muchos musulmanes ven en este versículo un llamado a respetar la libertad de conciencia de los demás."
        }
      ],
      "meaning": "No hay coacción en la religión: el camino recto se ha distinguido claramente del extravío.",
      "reflection": "La fe no se impone, se elige.",
      "tags": "#descubrirelislam #mitosvsrealidad #libertad #coran #dialogo #comprender"
    },
    "pt": {
      "label": "Liberdade de crer",
      "question": "Pode-se forçar alguém a acreditar?",
      "myth": "O Islã se impõe pela força",
      "reality": "O Alcorão afirma: «Não há imposição na religião». Uma fé forçada não teria valor: ela nasce de uma convicção livre.",
      "points": [
        {
          "t": "Livre escolha",
          "b": "A fé mora no coração: ninguém pode acreditar no lugar de outra pessoa."
        },
        {
          "t": "Respeitar a consciência",
          "b": "Muitos muçulmanos veem neste versículo um chamado para respeitar a liberdade de consciência do próximo."
        }
      ],
      "meaning": "Não há imposição na religião: o caminho reto já se distinguiu claramente do erro.",
      "reflection": "A fé não se impõe, ela se escolhe.",
      "tags": "#descobriroisla #mitosvsrealidade #liberdade #alcorao #dialogo #compreender"
    },
    "zh": {
      "label": "信仰自由",
      "question": "可以强迫别人去信仰吗？",
      "myth": "伊斯兰是靠强迫传播的",
      "reality": "《古兰经》明确指出：“对于宗教，绝无强迫。”被强迫的信仰毫无意义，真正的信仰源自内心的自由认同。",
      "points": [
        {
          "t": "自由的选择",
          "b": "信仰存在于人的内心：没有人能代替另一个人去相信。"
        },
        {
          "t": "尊重良知",
          "b": "许多穆斯林将这节经文视为呼吁大家尊重他人良知与信仰自由的准则。"
        }
      ],
      "meaning": "对于宗教，绝无强迫；因为正道确已分明于迷误。",
      "reflection": "信仰不能被强迫，只能由内心去选择。",
      "tags": "#认识伊斯兰 #消除误解 #信仰自由 #古兰经 #对话 #理解"
    },
    "hi": {
      "label": "आस्था की स्वतंत्रता",
      "question": "क्या किसी को विश्वास करने के लिए मजबूर किया जा सकता है?",
      "myth": "इस्लाम ज़ोर-ज़बरदस्ती से थोपा जाता है",
      "reality": "क़ुरआन कहता है: “धर्म में कोई ज़बरदस्ती नहीं है।” थोपी गई आस्था का कोई मूल्य नहीं होता: यह स्वतंत्र विश्वास से जन्म लेती है।",
      "points": [
        {
          "t": "स्वतंत्र चुनाव",
          "b": "आस्था दिल में बसती है: कोई भी किसी दूसरे की जगह विश्वास नहीं कर सकता।"
        },
        {
          "t": "अंतरात्मा का सम्मान",
          "b": "कई मुसलमान इस आयत को दूसरों की अंतरात्मा और आस्था की आज़ादी का सम्मान करने के आह्वान के रूप में देखते हैं।"
        }
      ],
      "meaning": "धर्म में कोई ज़बरदस्ती नहीं है: सही मार्ग भटकाव से स्पष्ट रूप से अलग हो चुका है।",
      "reflection": "आस्था थोपी नहीं जा सकती, इसे दिल से चुना जाता है।",
      "tags": "#इस्लामकोजानें #भ्रम #स्वतंत्रता #क़ुरआन #संवाद #समझ"
    },
    "bn": {
      "label": "বিশ্বাসের স্বাধীনতা",
      "question": "কাউকে কি বিশ্বাস করতে বাধ্য করা যায়?",
      "myth": "ইসলাম জোরপূর্বক চাপিয়ে দেওয়া হয়",
      "reality": "কুরআন বলে: “ধর্মে কোনো জবরদস্তি নেই।” জোর করে চাপানো বিশ্বাসের কোনো মূল্য নেই; প্রকৃত বিশ্বাস জন্ম নেয় স্বাধীন উপলব্ধি থেকে।",
      "points": [
        {
          "t": "স্বাধীন পছন্দ",
          "b": "বিশ্বাস থাকে হৃদয়ের ভেতরে: অন্য কারো হয়ে কেউ বিশ্বাস করতে পারে না।"
        },
        {
          "t": "বিবেকের প্রতি সম্মান",
          "b": "অনেক মুসলিম এই আয়াতকে অন্যের বিবেক ও বিশ্বাসের স্বাধীনতাকে সম্মান করার আহ্বান হিসেবে দেখেন।"
        }
      ],
      "meaning": "ধর্মে কোনো জবরদস্তি নেই: সঠিক পথ ভ্রান্ত পথ থেকে সুস্পষ্টভাবে আলাদা হয়ে গেছে।",
      "reflection": "বিশ্বাস জোর করে হয় না, এটি বেছে নিতে হয়।",
      "tags": "#ইসলামজানুন #ভুলধারণা #স্বাধীনতা #কুরআন #সংলাপ #উপলব্ধি"
    },
    "ru": {
      "label": "Свобода веры",
      "question": "Можно ли заставить человека верить?",
      "myth": "Ислам навязывается силой",
      "reality": "Коран утверждает: «Нет принуждения в религии». Навязанная вера не имеет цены — она рождается из свободного убеждения.",
      "points": [
        {
          "t": "Свободный выбор",
          "b": "Вера живёт в сердце: никто не может уверовать за другого человека."
        },
        {
          "t": "Уважение совести",
          "b": "Многие мусульмане видят в этом аяте призыв уважать свободу совести каждого человека."
        }
      ],
      "meaning": "Нет принуждения в религии: прямой путь уже ясно отличился от заблуждения.",
      "reflection": "Веру нельзя навязать — её выбирают сердцем.",
      "tags": "#открытьислам #мифы #свобода #коран #диалог #понимание"
    },
    "ur": {
      "label": "عقیدے کی آزادی",
      "question": "کیا کسی کو ایمان لانے پر مجبور کیا جا سکتا ہے؟",
      "myth": "اسلام کو زبردستی مسلط کیا جاتا ہے",
      "reality": "قرآن کہتا ہے: «دین میں کوئی زبردستی نہیں۔» مسلط کیا ہوا عقیدہ بے قیمت ہے: ایمان آزادانہ یقین سے جنم لیتا ہے۔",
      "points": [
        {
          "t": "آزاد انتخاب",
          "b": "ایمان دل میں ہوتا ہے: کوئی شخص دوسرے کی جگہ ایمان نہیں لا سکتا۔"
        },
        {
          "t": "ضمیر کا احترام",
          "b": "بہت سے مسلمان اس آیت کو دوسروں کے ضمیر اور عقیدے کی آزادی کے احترام کی دعوت سمجھتے ہیں۔"
        }
      ],
      "meaning": "دین میں کوئی زبردستی نہیں: بے شک ہدایت گمراہی سے واضح طور پر الگ ہو چکی ہے۔",
      "reflection": "ایمان زبردستی نہیں ہوتا، دل سے چنا جاتا ہے۔",
      "tags": "#اسلام_کو_جانیں #غلط_فہمیاں #آزادی #قرآن #مکالمہ #سمجھنا"
    },
    "id": {
      "label": "Kebebasan beragama",
      "question": "Bolehkah memaksa seseorang untuk beriman?",
      "myth": "Islam disebarkan dengan paksaan",
      "reality": "Al-Qur'an menegaskan: “Tidak ada paksaan dalam agama.” Iman yang dipaksakan tidak bernilai karena iman tumbuh dari keyakinan hati yang bebas.",
      "points": [
        {
          "t": "Pilihan yang bebas",
          "b": "Iman bersemayam di hati: tidak ada seorang pun yang bisa beriman menggantikan orang lain."
        },
        {
          "t": "Menghormati hati nurani",
          "b": "Banyak Muslim memandang ayat ini sebagai seruan untuk menghormati kebebasan berkeyakinan setiap orang."
        }
      ],
      "meaning": "Tidak ada paksaan dalam agama; sesungguhnya telah jelas jalan yang benar dari jalan yang sesat.",
      "reflection": "Iman tidak dapat dipaksakan, melainkan dipilih dengan sadar.",
      "tags": "#mengenalislam #mitos #kebebasan #alquran #dialog #memahami"
    },
    "de": {
      "label": "Glaubensfreiheit",
      "question": "Darf man jemanden zum Glauben zwingen?",
      "myth": "Der Islam wird mit Zwang verbreitet",
      "reality": "Der Koran stellt klar: „Es gibt keinen Zwang im Glauben.“ Ein erzwungener Glaube hätte keinen Wert – er entsteht aus freier Überzeugung.",
      "points": [
        {
          "t": "Freie Entscheidung",
          "b": "Der Glaube wohnt im Herzen: Niemand kann anstelle eines anderen glauben."
        },
        {
          "t": "Gewissensfreiheit achten",
          "b": "Viele Muslime sehen in diesem Vers einen Auftrag, die Gewissensfreiheit anderer Menschen zu respektieren."
        }
      ],
      "meaning": "Es gibt keinen Zwang im Glauben: Der rechte Weg ist nun deutlich vom Irrweg unterschieden.",
      "reflection": "Glaube lässt sich nicht erzwingen, man wählt ihn.",
      "tags": "#islamentdecken #mythen #freiheit #koran #dialog #verstehen"
    },
    "tr": {
      "label": "İnanç özgürlüğü",
      "question": "Bir kimse inanmaya zorlanabilir mi?",
      "myth": "İslam zorla dayatılır",
      "reality": "Kur'an açıkça “Dinde zorlama yoktur” der. Zorla kabul ettirilen bir inancın değeri yoktur; iman özgür bir kanaatten doğar.",
      "points": [
        {
          "t": "Özgür irade",
          "b": "İman kalptedir: hiç kimse bir başkasının yerine inanamaz."
        },
        {
          "t": "Vicdana saygı",
          "b": "Birçok Müslüman bu ayeti başkalarının inanç ve vicdan özgürlüğüne saygı çağrısı olarak görür."
        }
      ],
      "meaning": "Dinde zorlama yoktur; doğru yol, eğrilikten apaçık ayrılmıştır.",
      "reflection": "İman zorla olmaz, gönülle seçilir.",
      "tags": "#islamikessfet #yanlisbilinenler #ozgurluk #kuran #diyalog #anlamak"
    },
    "it": {
      "label": "Libertà di credo",
      "question": "Si può costringere qualcuno a credere?",
      "myth": "L'Islam si impone con la forza",
      "reality": "Il Corano afferma: «Nessuna costrizione nella religione». Una fede imposta non avrebbe valore: nasce da una libera convinzione.",
      "points": [
        {
          "t": "Libera scelta",
          "b": "La fede vive nel cuore: nessuno può credere al posto di un altro."
        },
        {
          "t": "Rispettare la coscienza",
          "b": "Molti musulmani vedono in questo versetto un invito a rispettare la libertà di coscienza altrui."
        }
      ],
      "meaning": "Nessuna costrizione nella religione: la retta via si è ormai distinta chiaramente dall'errore.",
      "reflection": "La fede non si impone, si sceglie.",
      "tags": "#scoprirelislam #mitierealta #liberta #corano #dialogo #capire"
    },
    "ja": {
      "label": "信教の自由",
      "question": "誰かに信仰を強制することはできますか？",
      "myth": "イスラームは強制によって広められる",
      "reality": "クルアーンは「宗教において強制があってはならない」と明言しています。強いられた信仰に価値はなく、自由な納得から生まれるものです。",
      "points": [
        {
          "t": "自由な選択",
          "b": "信仰は心の中にあるものです。他の誰かの代わりに信じることは誰にもできません。"
        },
        {
          "t": "良心への敬意",
          "b": "多くのムスリムは、この一節を他者の良心と思想・信仰の自由を尊重する呼びかけとして受け止めています。"
        }
      ],
      "meaning": "宗教において強制があってはならない。正しい道はすでに迷いから明らかになっている。",
      "reflection": "信仰は強制されるものではなく、自ら選ぶものです。",
      "tags": "#イスラームを知る #誤解を解く #自由 #クルアーン #対話 #理解"
    },
    "ko": {
      "label": "신앙의 자유",
      "question": "누군가에게 믿음을 강요할 수 있나요?",
      "myth": "이슬람은 강압으로 전파된다",
      "reality": "꾸란은 “종교에는 강요가 없다”고 선언합니다. 강요된 믿음은 가치가 없으며, 진정한 신앙은 자유로운 확신에서 비롯됩니다.",
      "points": [
        {
          "t": "자유로운 선택",
          "b": "신앙은 마음속에 있습니다. 누구도 다른 사람을 대신해서 믿어줄 수 없습니다."
        },
        {
          "t": "양심에 대한 존중",
          "b": "많은 무슬림은 이 구절을 타인의 양심과 신앙의 자유를 존중하라는 부름으로 받아들입니다."
        }
      ],
      "meaning": "종교에는 강요가 없나니, 바른 길이 그릇된 길과 분명히 구별되었느니라.",
      "reflection": "신앙은 강요할 수 없으며, 스스로 선택하는 것입니다.",
      "tags": "#이슬람알아보기 #오해해소 #자유 #꾸란 #대화 #이해"
    },
    "fa": {
      "label": "آزادی باور",
      "question": "آیا می‌توان کسی را به ایمان آوردن مجبور کرد؟",
      "myth": "اسلام با اجبار تحمیل می‌شود",
      "reality": "قرآن می‌فرماید: «در دین هیچ اجباری نیست.» ایمانی که از روی اجبار باشد ارزشی ندارد؛ ایمان از باور آزادانه برمی‌خیزد.",
      "points": [
        {
          "t": "انتخاب آزاد",
          "b": "ایمان جایگاهش در دل است: هیچ‌کس نمی‌تواند به جای دیگری ایمان بیاورد."
        },
        {
          "t": "احترام به وجدان",
          "b": "بسیاری از مسلمانان این آیه را فراخوانی برای احترام به آزادی وجدان و عقیده دیگران می‌دانند."
        }
      ],
      "meaning": "در دین هیچ اجباری نیست: راه درست از گمراهی آشکارا جدا شده است.",
      "reflection": "ایمان تحمیلی نیست، انتخاب قلبی است.",
      "tags": "#آشنایی_با_اسلام #باورهای_نادرست #آزادی #قرآن #گفتگو #درک_متقابل"
    },
    "ar": {
      "label": "حرية المعتقد",
      "question": "هل يجوز إجبار أحد على الإيمان؟",
      "myth": "الإسلام يُفرض بالإكراه والقوة",
      "reality": "يقرر القرآن بوضوح: «لا إكراه في الدين». الإيمان المكره لا قيمة له، فالإيمان الصادق ينبع من قناعة حرة.",
      "points": [
        {
          "t": "الاختيار الحر",
          "b": "الإيمان محله القلب: لا يستطيع أحد أن يؤمن نيابةً عن غيره."
        },
        {
          "t": "احترام الضمير الإنساني",
          "b": "يرى المسلمون في هذه الآية مبدأً أساسياً لاحترام حرية الاختيار والقناعة لدى الآخرين."
        }
      ],
      "meaning": "لا يُكره أحد على الدخول في الدين، فقد اتضحت طريق الهدى والحق وتميّزت عن طريق الضلال.",
      "reflection": "الإيمان لا يُفرض، بل يُختار عن قناعة.",
      "tags": "#التعريف_بالإسلام #مفاهيم_مغلوطة #حرية_المعتقد #القرآن #حوار #توضيح"
    },
    "nl": {
      "label": "Vrijheid van geloof",
      "question": "Mag je iemand dwingen om te geloven?",
      "myth": "De Islam wordt met dwang opgelegd",
      "reality": "De Koran stelt: «Er is geen dwang in de godsdienst.» Een opgelegd geloof heeft geen waarde: het ontstaat uit vrije overtuiging.",
      "points": [
        {
          "t": "Vrije keuze",
          "b": "Geloof zit in het hart: niemand kan geloven in de plaats van een ander."
        },
        {
          "t": "Het geweten respecteren",
          "b": "Veel moslims zien in dit vers een oproep om de gewetensvrijheid van anderen te respecteren."
        }
      ],
      "meaning": "Er is geen dwang in de godsdienst: het rechte pad is nu duidelijk onderscheiden van de dwaling.",
      "reflection": "Geloof laat zich niet afdwingen, je kiest ervoor.",
      "tags": "#ontdekdeislam #misverstanden #vrijheid #koran #dialoog #begrijpen"
    },
    "sw": {
      "label": "Uhuru wa kuamini",
      "question": "Je, mtu anaweza kulazimishwa kuamini?",
      "myth": "Uislamu unalazimishwa kwa nguvu",
      "reality": "Qur'ani inasema: “Hakuna kulazimishwa katika dini.” Imani inayolazimishwa haina thamani: huzaliwa kutokana na ushawishi wa hiari.",
      "points": [
        {
          "t": "Chaguo huru",
          "b": "Imani hukaa moyoni: hakuna mtu anayeweza kuamini kwa niaba ya mwingine."
        },
        {
          "t": "Kuheshimu dhamiri",
          "b": "Waislamu wengi huona katika aya hii wito wa kuheshimu uhuru wa dhamiri ya kila mtu."
        }
      ],
      "meaning": "Hakuna kulazimishwa katika dini: kwani uongofu umekwisha pambanuka na upotofu.",
      "reflection": "Imani hailazimishwi, bali huchaguliwa.",
      "tags": "#ujueuislamu #dhanapotofu #uhuru #qurani #mazungumzo #uelewa"
    },
    "ha": {
      "label": "'Yancin yin imani",
      "question": "Za a iya tilasta wa wani ya yi imani?",
      "myth": "Ana yaɗa Musulunci da ƙarfin tuwo",
      "reality": "Alƙur'ani ya ce: “Babu tilastawa a cikin addini.” Imani na tilas ba shi da daraja: yana tasowa ne daga gamsuwa ta 'yanci.",
      "points": [
        {
          "t": "Zaɓi na 'yanci",
          "b": "Imani yana cikin zuciya: babu wanda zai iya yin imani a madadin wani."
        },
        {
          "t": "Girmama lamiri",
          "b": "Musulmi da yawa suna ganin wannan ayar kira ce ta mutunta 'yancin tunani da addini na wasu."
        }
      ],
      "meaning": "Babu tilastawa a cikin addini: shiriya ta riga ta bayyana karara daga ɓata.",
      "reflection": "Ba a tilasta imani, ana zaɓansa ne da zuciya.",
      "tags": "#fahimtarmusulunci #kuskure #yanci #alqurani #tattaunawa #fahimta"
    },
    "pl": {
      "label": "Wolność wiary",
      "question": "Czy można kogoś zmusić do wiary?",
      "myth": "Islam narzuca się siłą",
      "reality": "Koran stwierdza: „Nie ma przymusu w religii”. Narzucona wiara nie miałaby wartości — rodzi się z wolnego przekonania.",
      "points": [
        {
          "t": "Wolny wybór",
          "b": "Wiara mieszka w sercu: nikt nie może uwierzyć za drugiego człowieka."
        },
        {
          "t": "Szacunek dla sumienia",
          "b": "Wielu muzułmanów widzi w tym wersecie wezwanie do poszanowania wolności sumienia innych ludzi."
        }
      ],
      "meaning": "Nie ma przymusu w religii: prosta droga odróżniła się już wyraźnie od błędu.",
      "reflection": "Wiary nie da się wymusić — ją się wybiera.",
      "tags": "#poznajislam #mity #wolnosc #koran #dialog #zrozumienie"
    },
    "uk": {
      "label": "Свобода віри",
      "question": "Чи можна змусити когось вірити?",
      "myth": "Іслам нав'язують силою",
      "reality": "Коран стверджує: «Немає примусу в релігії». Нав'язана віра не мала б цінності — вона народжується з вільного переконання.",
      "points": [
        {
          "t": "Вільний вибір",
          "b": "Віра живе в серці: ніхто не може повірити замість іншої людини."
        },
        {
          "t": "Повага до сумління",
          "b": "Багато мусульман бачать у цьому аяті заклик поважати свободу совісті інших людей."
        }
      ],
      "meaning": "Немає примусу в релігії: прямий шлях уже чітко відрізнився від омани.",
      "reflection": "Віру неможливо нав'язати — її обирають серцем.",
      "tags": "#пізнатиіслам #міфи #свобода #коран #діалог #розуміння"
    },
    "vi": {
      "label": "Tự do tín ngưỡng",
      "question": "Có thể ép buộc ai đó tin theo một tôn giáo không?",
      "myth": "Hồi giáo được áp đặt bằng sự cưỡng ép",
      "reality": "Kinh Qur'an khẳng định: “Không có sự cưỡng ép trong tôn giáo.” Một đức tin bị áp đặt sẽ không có giá trị; đức tin chân thật nảy sinh từ sự xác tín tự do.",
      "points": [
        {
          "t": "Sự lựa chọn tự do",
          "b": "Đức tin nằm ở trong tâm hồn: không ai có thể tin thay cho người khác."
        },
        {
          "t": "Tôn trọng lương tâm",
          "b": "Nhiều người Hồi giáo nhìn nhận câu kinh này như lời kêu gọi tôn trọng tự do lương tâm và tín ngưỡng của người khác."
        }
      ],
      "meaning": "Không có sự cưỡng ép trong tôn giáo: con đường ngay thẳng đã phân biệt rõ ràng với sự lầm lạc.",
      "reflection": "Đức tin không thể bị ép buộc, mà do chính mình lựa chọn.",
      "tags": "#timhieuhoigiao #hieulam #tudo #quran #doithoai #thauhieu"
    },
    "th": {
      "label": "เสรีภาพในการนับถือ",
      "question": "สามารถบังคับให้ใครสักคนศรัทธาได้หรือไม่?",
      "myth": "อิสลามเผยแผ่ด้วยการบังคับ",
      "reality": "อัลกุรอานระบุชัดเจนว่า “ไม่มีการบังคับในเรื่องศาสนา” ศรัทธาที่ถูกบังคับไม่มีคุณค่าใดๆ เพราะศรัทธาที่แท้จริงเกิดจากความเชื่อมั่นอย่างอิสระ",
      "points": [
        {
          "t": "การเลือกอย่างอิสระ",
          "b": "ศรัทธาอยู่ในหัวใจ ไม่มีใครสามารถศรัทธาแทนคนอื่นได้"
        },
        {
          "t": "เคารพในมโนธรรม",
          "b": "มุสลิมจำนวนมากมองโองการนี้ว่าเป็นคำเรียกร้องให้เคารพเสรีภาพทางความคิดและความเชื่อของผู้อื่น"
        }
      ],
      "meaning": "ไม่มีการบังคับในเรื่องศาสนา แท้จริงความถูกต้องได้ประจักษ์ชัดแยกออกจากความหลงผิดแล้ว",
      "reflection": "ศรัทธาไม่อาจบังคับได้ แต่เกิดจากการเลือกด้วยใจ",
      "tags": "#รู้จักอิสลาม #ความเข้าใจผิด #เสรีภาพ #อัลกุรอาน #พูดคุย #ความเข้าใจ"
    },
    "ms": {
      "label": "Kebebasan beragama",
      "question": "Bolehkah seseorang dipaksa untuk beriman?",
      "myth": "Islam disebarkan melalui paksaan",
      "reality": "Al-Quran menegaskan: “Tiada paksaan dalam agama.” Iman yang dipaksa tidak bernilai kerana ia lahir daripada keyakinan yang bebas.",
      "points": [
        {
          "t": "Pilihan yang bebas",
          "b": "Iman bertempat di dalam hati: tiada sesiapa pun boleh beriman bagi pihak orang lain."
        },
        {
          "t": "Menghormati hati nurani",
          "b": "Ramai umat Islam melihat ayat ini sebagai seruan menghormati kebebasan beragama dan nurani orang lain."
        }
      ],
      "meaning": "Tiada paksaan dalam agama; sesungguhnya telah nyata jalan yang benar daripada jalan yang sesat.",
      "reflection": "Iman tidak boleh dipaksa, ia dipilih dengan rela.",
      "tags": "#mengenaliislam #mitos #kebebasan #alquran #dialog #memahami"
    },
    "tl": {
      "label": "Kalayaan sa paniniwala",
      "question": "Maaari bang pilitin ang sinuman na maniwala?",
      "myth": "Ipinipilit ang Islam sa pamamagitan ng dahas",
      "reality": "Malinaw na sinasabi ng Quran: “Walang pamimilit sa relihiyon.” Walang halaga ang pananampalatayang ipinilit; ito ay nagmumula sa malayang pananalig.",
      "points": [
        {
          "t": "Malayang pagpili",
          "b": "Ang pananampalataya ay nasa puso: walang sinuman ang makapaniniwala para sa iba."
        },
        {
          "t": "Paggalang sa konsensya",
          "b": "Nakikita ng maraming Muslim sa talatang ito ang panawagan na igalang ang kalayaan ng konsensya ng bawat isa."
        }
      ],
      "meaning": "Walang pamimilit sa relihiyon: ang matuwid na landas ay naging malinaw na mula sa pagkaligaw.",
      "reflection": "Hindi mapipilit ang pananampalataya; pinipili ito nang kusa.",
      "tags": "#tuklasinangislam #malingakala #kalayaan #quran #diyalogo #pagunawa"
    }
  },
  "justice": {
    "es": {
      "label": "La justicia",
      "question": "¿Qué dice el Islam sobre la justicia?",
      "myth": "Al Islam solo le importan los ritos",
      "reality": "El Corán llama a ser justos incluso con quienes no nos agradan: la justicia está en el centro de la ética musulmana.",
      "points": [
        {
          "t": "Incluso ante adversarios",
          "b": "El versículo pide mantener la equidad incluso cuando hay desacuerdo o tensión con alguien."
        },
        {
          "t": "Una ética cotidiana",
          "b": "Honestidad, cumplir la palabra, equidad: la fe se demuestra en la conducta diaria."
        }
      ],
      "meaning": "¡Oh creyentes! Manteneos firmes por Dios como testigos de la equidad. Que el odio hacia un pueblo no os lleve a ser injustos: sed justos, pues eso está más cerca de la piedad.",
      "reflection": "Ser justos, incluso cuando cuesta.",
      "tags": "#descubrirelislam #justicia #etica #equidad #coran #reflexion"
    },
    "pt": {
      "label": "A justiça",
      "question": "O que o Islã diz sobre a justiça?",
      "myth": "O Islã só se preocupa com rituais",
      "reality": "O Alcorão convida à justiça até mesmo com quem não gostamos: ela está no centro da ética muçulmana.",
      "points": [
        {
          "t": "Mesmo diante de opositores",
          "b": "O versículo pede que mantenhamos a equidade mesmo quando há discordância ou tensão com alguém."
        },
        {
          "t": "Uma ética do dia a dia",
          "b": "Honestidade, palavra cumprida, justiça: a fé se confirma nas atitudes."
        }
      ],
      "meaning": "Ó fiéis! Sede firmes por Deus como testemunhas da justiça. Que o ódio a um povo não vos leve à injustiça: sede justos, pois isso está mais próximo da piedade.",
      "reflection": "Ser justo, mesmo quando é difícil.",
      "tags": "#descobriroisla #justica #etica #equidade #alcorao #reflexao"
    },
    "zh": {
      "label": "公义",
      "question": "伊斯兰如何看待公义？",
      "myth": "伊斯兰只关心宗教仪式",
      "reality": "《古兰经》要求人们对哪怕自己不喜欢的人也要保持公正：公义是穆斯林伦理的核心。",
      "points": [
        {
          "t": "即使面对对手",
          "b": "这节经文提醒我们，即使与他人存在分歧或矛盾，也依然要保持公平正直。"
        },
        {
          "t": "日常的品格",
          "b": "诚实、守信、公道：信仰的真实性体现在日常的待人接物之中。"
        }
      ],
      "meaning": "信道的人们啊！你们当维护公道，当为真主而作证，即使不利于你们自己，也不要因为怨恨一伙人而不公道；你们当公道，公道是更近于敬畏的。",
      "reflection": "在最难的时候，依然选择公正。",
      "tags": "#认识伊斯兰 #公义 #伦理 #公平 #古兰经 #思考"
    },
    "hi": {
      "label": "न्याय",
      "question": "इस्लाम न्याय के बारे में क्या कहता है?",
      "myth": "इस्लाम केवल कर्मकांडों की परवाह करता है",
      "reality": "क़ुरआन उन लोगों के साथ भी न्याय करने का आह्वान करता है जिन्हें हम पसंद नहीं करते: न्याय मुस्लिम नैतिकता के केंद्र में है।",
      "points": [
        {
          "t": "विरोधियों के प्रति भी",
          "b": "यह आयत किसी से असहमति या तनाव होने पर भी निष्पक्ष रहने को कहती है।"
        },
        {
          "t": "दैनिक जीवन की नैतिकता",
          "b": "ईमानदारी, वादा निभाना, निष्पक्षता: आस्था की पहचान व्यवहार से होती है।"
        }
      ],
      "meaning": "ऐ आस्था रखने वालो! ईश्वर के लिए न्याय पर दृढ़ रहने वाले और निष्पक्ष गवाह बनो। किसी समुदाय से घृणा तुम्हें अन्याय की ओर न ले जाए: न्याय करो, यही सद्गुण के अधिक करीब है।",
      "reflection": "कठिन परिस्थिति में भी न्यायप्रिय रहना।",
      "tags": "#इस्लामकोजानें #न्याय #नैतिकता #ईमानदारी #क़ुरआन #चिंतन"
    },
    "bn": {
      "label": "ন্যায়বিচার",
      "question": "ন্যায়বিচার সম্পর্কে ইসলাম কী বলে?",
      "myth": "ইসলাম কেবল আচার-অনুষ্ঠান নিয়েই চিন্তিত",
      "reality": "কুরআন এমনকি যাঁদের আমরা পছন্দ করি না তাঁদের প্রতিও ন্যায়বিচার করার আহ্বান জানায়: এটি মুসলিম নৈতিকতার কেন্দ্রবিন্দু।",
      "points": [
        {
          "t": "বিরোধীদের প্রতিও",
          "b": "এই আয়াতটি আমাদের বলে যে কারো সাথে মতবিরোধ বা টানাপোড়েন থাকলেও যেন আমরা ন্যায্য ও নিরপেক্ষ থাকি।"
        },
        {
          "t": "দৈনন্দিন জীবনের নৈতিকতা",
          "b": "সততা, দেওয়া কথা রাখা, ন্যায্যতা: বিশ্বাস মানুষের আচরণেই প্রমাণিত হয়।"
        }
      ],
      "meaning": "হে বিশ্বাসীগণ! আল্লাহর জন্য ন্যায়ের সাক্ষী হয়ে দৃঢ়ভাবে দাঁড়াও। কোনো সম্প্রদায়ের প্রতি বিদ্বেষ যেন তোমাদের অন্যায় করতে প্ররোচিত না করে: ন্যায়বিচার করো, এটি আল্লাহভীতির অধিক নিকটবর্তী।",
      "reflection": "ন্যায়পরায়ণ থাকা, এমনকি যখন তা কঠিন হয়।",
      "tags": "#ইসলামজানুন #ন্যায়বিচার #নৈতিকতা #ন্যায্যতা #কুরআন #ভাবনা"
    },
    "ru": {
      "label": "Справедливость",
      "question": "Что Ислам говорит о справедливости?",
      "myth": "Исламу важны только обряды",
      "reality": "Коран призывает быть справедливыми даже к тем, кто нам неприятен: справедливость — основа мусульманской этики.",
      "points": [
        {
          "t": "Даже к оппонентам",
          "b": "Аят призывает сохранять честность и справедливость даже при разногласиях и напряжённости."
        },
        {
          "t": "Этика каждого дня",
          "b": "Честность, верность слову, справедливость — вера проверяется поступками."
        }
      ],
      "meaning": "О вы, которые уверовали! Будьте стойки ради Бога, свидетельствуя беспристрастно. И пусть неприязнь к людям не подтолкнёт вас к несправедливости: будьте справедливы, ибо это ближе к богобоязненности.",
      "reflection": "Быть справедливым даже тогда, когда это трудно.",
      "tags": "#открытьислам #справедливость #этика #честность #коран #размышление"
    },
    "ur": {
      "label": "انصاف",
      "question": "اسلام انصاف کے بارے میں کیا کہتا ہے؟",
      "myth": "اسلام صرف عبادات کی رسموں کی فکر کرتا ہے",
      "reality": "قرآن ان لوگوں کے ساتھ بھی انصاف کرنے کا حکم دیتا ہے جنہیں ہم ناپسند کرتے ہیں: عدل اسلامی اخلاقیات کا مرکز ہے۔",
      "points": [
        {
          "t": "مخالفین کے ساتھ بھی",
          "b": "یہ آیت کہتی ہے کہ اختلاف یا کشیدگی کی حالت میں بھی انصاف پر قائم رہا جائے۔"
        },
        {
          "t": "روزمرہ اخلاقیات",
          "b": "سچائی، وعدے کی پابندی، مساوات: ایمان کی پہچان کردار سے ہوتی ہے۔"
        }
      ],
      "meaning": "اے ایمان والو! اللہ کے لیے انصاف پر مضبوطی سے قائم رہنے والے اور حق کے گواہ بنو۔ کسی قوم کی دشمنی تمہیں ناانصافی پر نہ ابھارے: انصاف کرو، یہی تقویٰ کے زیادہ قریب ہے۔",
      "reflection": "مشکل وقت میں بھی منصف رہنا۔",
      "tags": "#اسلام_کو_جانیں #انصاف #اخلاقیات #عدل #قرآن #تفکر"
    },
    "id": {
      "label": "Keadilan",
      "question": "Apa yang diajarkan Islam tentang keadilan?",
      "myth": "Islam hanya peduli pada ritual",
      "reality": "Al-Qur'an memerintahkan keadilan bahkan terhadap orang yang tidak kita sukai: keadilan adalah inti etika Islam.",
      "points": [
        {
          "t": "Bahkan terhadap lawan",
          "b": "Ayat ini meminta kita tetap adil meskipun sedang berselisih atau merasa tidak suka kepada seseorang."
        },
        {
          "t": "Etika keseharian",
          "b": "Kejujuran, menepati janji, bersikap adil: keimanan dibuktikan melalui perilaku nyata."
        }
      ],
      "meaning": "Wahai orang-orang yang beriman! Jadilah kamu penegak keadilan karena Allah, menjadi saksi dengan adil. Dan janganlah kebencianmu terhadap suatu kaum mendorongmu berlaku tidak adil. Berlaku adillah, karena adil itu lebih dekat kepada takwa.",
      "reflection": "Tetap adil, bahkan ketika itu terasa sulit.",
      "tags": "#mengenalislam #keadilan #etika #kejujuran #alquran #renungan"
    },
    "de": {
      "label": "Gerechtigkeit",
      "question": "Was sagt der Islam über Gerechtigkeit?",
      "myth": "Im Islam geht es nur um Rituale",
      "reality": "Der Koran fordert Gerechtigkeit sogar gegenüber denen, die man nicht mag: Sie steht im Zentrum muslimischer Ethik.",
      "points": [
        {
          "t": "Auch gegenüber Gegnern",
          "b": "Der Vers fordert dazu auf, fair zu bleiben, selbst bei Meinungsverschiedenheiten oder Spannungen."
        },
        {
          "t": "Eine Ethik für den Alltag",
          "b": "Ehrlichkeit, Verlässlichkeit, Fairness: Der Glaube zeigt sich im täglichen Verhalten."
        }
      ],
      "meaning": "O die ihr glaubt! Steht fest für Gott als Zeugen der Gerechtigkeit. Und lasst euch durch die Abneigung gegen ein Volk nicht zur Ungerechtigkeit verleiten: Seid gerecht, das kommt der Frömmigkeit näher.",
      "reflection": "Gerecht sein, auch wenn es schwerfällt.",
      "tags": "#islamentdecken #gerechtigkeit #ethik #fairness #koran #nachdenken"
    },
    "tr": {
      "label": "Adalet",
      "question": "İslam adalet hakkında ne söyler?",
      "myth": "İslam sadece ibadet şekilleriyle ilgilenir",
      "reality": "Kur'an sevmediğimiz kimselere karşı bile adil olmayı emreder; adalet İslam ahlakının kalbidir.",
      "points": [
        {
          "t": "Karşıt görüşlülere bile",
          "b": "Ayet, biriyle anlaşmazlık veya gerginlik yaşarken bile adaletten sapmamayı ister."
        },
        {
          "t": "Günlük hayat ahlakı",
          "b": "Dürüstlük, sözünde durmak, hakkaniyet: iman davranışlarda görünür olur."
        }
      ],
      "meaning": "Ey iman edenler! Allah için adaleti ayakta tutan şahitler olun. Bir topluluğa duyduğunuz öfke sizi adaletsizliğe sürüklemesin; adil olun, bu takvaya daha yakındır.",
      "reflection": "Zor olduğunda bile adil kalabilmek.",
      "tags": "#islamikessfet #adalet #ahlak #durustluk #kuran #tefekkur"
    },
    "it": {
      "label": "La giustizia",
      "question": "Cosa dice l'Islam sulla giustizia?",
      "myth": "L'Islam si preoccupa solo dei riti",
      "reality": "Il Corano invita alla giustizia persino verso chi non ci sta simpatico: è al centro dell'etica musulmana.",
      "points": [
        {
          "t": "Anche verso gli avversari",
          "b": "Il versetto chiede di restare equi anche quando c'è disaccordo o tensione con qualcuno."
        },
        {
          "t": "Un'etica quotidiana",
          "b": "Onestà, parola mantenuta, equità: la fede si dimostra nei comportamenti."
        }
      ],
      "meaning": "O voi che credete! Siate saldi per Dio, testimoni di equità. E l'odio per un popolo non vi spinga a essere ingiusti: siate giusti, ciò è più vicino alla pietà.",
      "reflection": "Essere giusti, anche quando è difficile.",
      "tags": "#scoprirelislam #giustizia #etica #equita #corano #riflessione"
    },
    "ja": {
      "label": "公正さ",
      "question": "イスラームは公正さについて何と言っていますか？",
      "myth": "イスラームは儀式ばかりを気にしている",
      "reality": "クルアーンは、好きになれない相手に対しても公正であることを求めています。それはイスラーム倫理の中心にあります。",
      "points": [
        {
          "t": "対立する相手に対しても",
          "b": "この一節は、意見の対立や緊張関係にあるときでさえ公平さを保つよう求めています。"
        },
        {
          "t": "日常の倫理",
          "b": "誠実さ、約束を守ること、公平であること——信仰の真価は日々の振る舞いに表れます。"
        }
      ],
      "meaning": "信仰する者たちよ、神のために毅然と立ち、公正の証人となれ。ある人々への憎しみのあまり、公正を欠くことがあってはならない。公正であれ。それこそ神への畏敬に最も近い。",
      "reflection": "難しいときこそ、公正であること。",
      "tags": "#イスラームを知る #公正 #倫理 #公平さ #クルアーン #思索"
    },
    "ko": {
      "label": "정의",
      "question": "이슬람은 정의에 대해 무엇이라 말하나요?",
      "myth": "이슬람은 의식과 형식만 중시한다",
      "reality": "꾸란은 심지어 우리가 좋아하지 않는 사람에게도 공정할 것을 요구합니다. 정의는 무슬림 윤리의 중심에 있습니다.",
      "points": [
        {
          "t": "반대하는 이에게도",
          "b": "이 구절은 누군가와 의견이 다르거나 갈등 상황에 있을 때조차 공정함을 유지하라고 요청합니다."
        },
        {
          "t": "일상의 윤리",
          "b": "정직함, 약속을 지키는 것, 공정함: 신앙은 일상 속 행동으로 증명됩니다."
        }
      ],
      "meaning": "믿는 이들이여, 하나님을 위해 정의의 증인으로 굳건히 서라. 어느 무리에 대한 미움이 너희를 불의로 이끌지 않게 하라. 정의로우라, 그것이 경건함에 더 가까우니라.",
      "reflection": "어려울 때조차 정의를 선택하는 것.",
      "tags": "#이슬람알아보기 #정의 #윤리 #공정 #꾸란 #성찰"
    },
    "fa": {
      "label": "عدالت",
      "question": "اسلام درباره عدالت چه می‌گوید؟",
      "myth": "اسلام فقط به آیین‌های ظاهری اهمیت می‌دهد",
      "reality": "قرآن حتی در برابر کسانی که دوستشان نداریم به عدالت فرمان می‌دهد: عدالت در قلب اخلاق اسلامی قرار دارد.",
      "points": [
        {
          "t": "حتی در برابر مخالفان",
          "b": "این آیه می‌خواهد حتی هنگام اختلاف یا تنش با دیگران منصف بمانیم."
        },
        {
          "t": "اخلاق روزمره",
          "b": "راستگویی، وفای به عهد، انصاف: ایمان در رفتار آشکار می‌شود."
        }
      ],
      "meaning": "ای کسانی که ایمان آورده‌اید! برای خدا استوار و گواهان عدالت باشید. دشمنی با گروهی شما را به بی‌عدالتی نکشاند: عادل باشید که به تقوا نزدیک‌تر است.",
      "reflection": "عادل بودن، حتی وقتی دشوار است.",
      "tags": "#آشنایی_با_اسلام #عدالت #اخلاق #انصاف #قرآن #تأمل"
    },
    "ar": {
      "label": "العدل",
      "question": "ماذا يقول الإسلام عن العدل؟",
      "myth": "الإسلام يهتم بالعبادات الظاهرة فقط",
      "reality": "يدعو القرآن إلى العدل حتى مع من تختلف معهم أو لا تحبهم: فالعدل في صميم الأخلاق الإسلامية.",
      "points": [
        {
          "t": "حتى مع الخصوم",
          "b": "تأمر الآية بالتزام الإنصاف حتى عند الخلاف أو التوتر مع الآخرين."
        },
        {
          "t": "أخلاق الحياة اليومية",
          "b": "الصدق، والوفاء بالعهد، والإنصاف: الإيمان يظهر أثره في السلوك والمعاملة."
        }
      ],
      "meaning": "يا أيها المؤمنون، كونوا قائمين بالحق والعدل لأجل الله، ولا يحملنّكم بغض قوم على ظلمهم، بل اعدلوا دائماً لأن العدل أقرب للتقوى.",
      "reflection": "أن تعدل، حتى حين يكون العدل صعباً.",
      "tags": "#التعريف_بالإسلام #العدل #الأخلاق #الإنصاف #القرآن #تأمل"
    },
    "nl": {
      "label": "Rechtvaardigheid",
      "question": "Wat zegt de Islam over rechtvaardigheid?",
      "myth": "De Islam geeft alleen om rituelen",
      "reality": "De Koran roept op tot rechtvaardigheid, zelfs tegenover mensen die we niet mogen: het vormt de kern van de islamitische ethiek.",
      "points": [
        {
          "t": "Zelfs tegenover tegenstanders",
          "b": "Het vers vraagt om eerlijk te blijven, ook bij onenigheid of spanning met iemand."
        },
        {
          "t": "Een ethiek voor elke dag",
          "b": "Eerlijkheid, je woord houden, billijkheid: geloof blijkt uit gedrag."
        }
      ],
      "meaning": "O jullie die geloven! Wees standvastig voor God als getuigen van rechtvaardigheid. Laat de haat jegens een volk jullie er niet toe brengen onrechtvaardig te zijn: wees rechtvaardig, dat ligt dichter bij Godsvrucht.",
      "reflection": "Rechtvaardig zijn, ook als het moeilijk is.",
      "tags": "#ontdekdeislam #rechtvaardigheid #ethiek #eerlijkheid #koran #reflectie"
    },
    "sw": {
      "label": "Haki",
      "question": "Uislamu unasema nini kuhusu haki?",
      "myth": "Uislamu hujali ibada za nje pekee",
      "reality": "Qur'ani inahimiza haki hata kwa wale tusiowapenda: haki ipo katikati ya maadili ya Kiislamu.",
      "points": [
        {
          "t": "Hata kwa wapinzani",
          "b": "Aya inataka tubaki waadilifu hata kunapokuwa na kutokubaliana au mvutano."
        },
        {
          "t": "Maadili ya kila siku",
          "b": "Uaminifu, kutimiza ahadi, usawa: imani huthibitishwa kwa matendo."
        }
      ],
      "meaning": "Enyi mlioamini! Kuweni wasimamizi wa haki kwa ajili ya Mwenyezi Mungu, mashahidi kwa uadilifu. Wala chuki juu ya watu isiwaingize katika kutokutenda haki: tendeni haki, kwani hilo liko karibu zaidi na uchamungu.",
      "reflection": "Kutenda haki hata kunapokuwa kugumu.",
      "tags": "#ujueuislamu #haki #maadili #uaminifu #qurani #tafakari"
    },
    "ha": {
      "label": "Adalci",
      "question": "Me Musulunci ya ce game da adalci?",
      "myth": "Musulunci yana damuwa da ibada kaɗai",
      "reality": "Alƙur'ani yana kiran mutane zuwa ga adalci har ga waɗanda ba ma so: yana tsakiyar kyawawan ɗabi'un Musulmi.",
      "points": [
        {
          "t": "Ko ga abokan hamayya",
          "b": "Ayar tana buƙatar mu kasance masu adalci ko da akwai saɓani ko rashin jituwa."
        },
        {
          "t": "Ɗabi'a ta yau da kullum",
          "b": "Gaskiya, cika alƙawari, adalci: ana tabbatar da imani ne ta hanyar halaye."
        }
      ],
      "meaning": "Ya ku waɗanda suka yi imani! Ku tsaya tsayin daka don Allah, kuna shaidu bisa adalci. Kada ƙiyayyar wasu mutane ta ja ku ga rashin adalci: ku yi adalci, shi ne ya fi kusa da tsoron Allah.",
      "reflection": "Yin adalci ko da a lokacin da yake da wahala.",
      "tags": "#fahimtarmusulunci #adalci #dabi'a #gaskiya #alqurani #tunani"
    },
    "pl": {
      "label": "Sprawiedliwość",
      "question": "Co islam mówi o sprawiedliwości?",
      "myth": "Islam interesuje się tylko obrzędami",
      "reality": "Koran wzywa do sprawiedliwości nawet wobec osób, których nie lubimy — leży ona w samym sercu muzułmańskiej etyki.",
      "points": [
        {
          "t": "Nawet wobec przeciwników",
          "b": "Werset nakazuje pozostać sprawiedliwym nawet w sytuacji sporu lub napięcia z kimś."
        },
        {
          "t": "Etyka codzienności",
          "b": "Uczciwość, dotrzymywanie słowa, rzetelność: wiara sprawdza się w codziennych czynach."
        }
      ],
      "meaning": "O wy, którzy wierzycie! Bądźcie wytrwali dla Boga, świadkami sprawiedliwości. Niech niechęć do jakichś ludzi nie skłania was do niesprawiedliwości: bądźcie sprawiedliwi, to jest bliższe bogobojności.",
      "reflection": "Być sprawiedliwym nawet wtedy, gdy to trudne.",
      "tags": "#poznajislam #sprawiedliwosc #etyka #uczciwosc #koran #refleksja"
    },
    "uk": {
      "label": "Справедливість",
      "question": "Що Іслам каже про справедливість?",
      "myth": "Ісламу важливі лише обряди",
      "reality": "Коран закликає до справедливості навіть щодо тих, хто нам не подобається: вона лежить в основі мусульманської етики.",
      "points": [
        {
          "t": "Навіть до опонентів",
          "b": "Аят закликає залишатися справедливими навіть під час суперечок чи напруження."
        },
        {
          "t": "Етика щодня",
          "b": "Чесність, вірність слову, справедливість — віра перевіряється вчинками."
        }
      ],
      "meaning": "О ті, хто увірував! Будьте стійкими заради Бога, свідками справедливості. І нехай неприязнь до людей не штовхає вас до несправедливості: будьте справедливими, це ближче до богобоязливості.",
      "reflection": "Бути справедливим навіть тоді, коли це важко.",
      "tags": "#пізнатиіслам #справедливість #етика #чесність #коран #роздуми"
    },
    "vi": {
      "label": "Công lý",
      "question": "Hồi giáo nói gì về công lý?",
      "myth": "Hồi giáo chỉ quan tâm đến các nghi lễ",
      "reality": "Kinh Qur'an kêu gọi đối xử công bằng ngay cả với những người ta không ưa thích: công lý nằm ở trọng tâm đạo đức của người Hồi giáo.",
      "points": [
        {
          "t": "Ngay cả với người đối lập",
          "b": "Câu kinh nhắc nhở hãy giữ sự công tâm ngay cả khi bất đồng quan điểm hay có căng thẳng với ai đó."
        },
        {
          "t": "Đạo đức trong đời sống hằng ngày",
          "b": "Trung thực, giữ lời hứa, công bằng: đức tin được chứng minh qua cách ứng xử mỗi ngày."
        }
      ],
      "meaning": "Hỡi những người có đức tin! Hãy đứng vững vì Thượng đế, làm chứng nhân cho sự công bằng. Đừng để lòng căm ghét một nhóm người khiến các ngươi hành xử bất công: hãy công bằng, điều đó gần với lòng kính sợ hơn.",
      "reflection": "Giữ sự công bằng, ngay cả khi điều đó thật khó.",
      "tags": "#timhieuhoigiao #congly #daoduc #congban #quran #suyngam"
    },
    "th": {
      "label": "ความยุติธรรม",
      "question": "อิสลามกล่าวถึงความยุติธรรมไว้อย่างไร?",
      "myth": "อิสลามสนใจแต่พิธีกรรมเท่านั้น",
      "reality": "อัลกุรอานเรียกร้องให้มีความยุติธรรมแม้กระทั่งต่อคนที่เราไม่ชอบ ความยุติธรรมคือหัวใจของจริยธรรมมุสลิม",
      "points": [
        {
          "t": "แม้แต่กับฝ่ายตรงข้าม",
          "b": "โองการนี้เตือนให้เราคงไว้ซึ่งความเป็นธรรม แม้ในยามที่มีความเห็นต่างหรือความตึงเครียดกับใครบางคน"
        },
        {
          "t": "จริยธรรมในชีวิตประจำวัน",
          "b": "ความซื่อสัตย์ การรักษาคำพูด ความเป็นธรรม ศรัทธาพิสูจน์ได้จากการกระทำในชีวิตจริง"
        }
      ],
      "meaning": "โอ้บรรดาผู้ศรัทธา จงดำรงมั่นเพื่ออัลลอฮ์ในฐานะพยานแห่งความเที่ยงธรรม และอย่าให้ความเกลียดชังกลุ่มชนหนึ่งทำให้พวกเจ้าไม่ยุติธรรม จงยุติธรรมเถิด นั่นใกล้เคียงกับความยำเกรงยิ่งกว่า",
      "reflection": "การยืนหยัดอย่างยุติธรรม แม้ในวันที่ทำได้ยาก",
      "tags": "#รู้จักอิสลาม #ความยุติธรรม #จริยธรรม #ความเป็นธรรม #อัลกุรอาน #ข้อคิด"
    },
    "ms": {
      "label": "Keadilan",
      "question": "Apakah ajaran Islam tentang keadilan?",
      "myth": "Islam hanya mementingkan upacara ibadat",
      "reality": "Al-Quran menyeru agar berlaku adil walaupun terhadap pihak yang tidak disukai: keadilan ialah teras etika Islam.",
      "points": [
        {
          "t": "Walaupun terhadap pihak lawan",
          "b": "Ayat ini menuntut agar kita kekal saksama walaupun ketika berbeza pendapat atau berdepan ketegangan."
        },
        {
          "t": "Etika harian",
          "b": "Kejujuran, menepati janji dan kesaksamaan: keimanan dibuktikan melalui tingkah laku."
        }
      ],
      "meaning": "Wahai orang-orang yang beriman! Hendaklah kamu menjadi penegak keadilan kerana Allah, menjadi saksi yang adil. Janganlah kebencian terhadap sesuatu kaum mendorong kamu berlaku tidak adil. Berlaku adillah, kerana adil itu lebih hampir kepada takwa.",
      "reflection": "Berlaku adil walaupun ketika ia sukar.",
      "tags": "#mengenaliislam #keadilan #etika #kejujuran #alquran #renungan"
    },
    "tl": {
      "label": "Katarungan",
      "question": "Ano ang sinasabi ng Islam tungkol sa katarungan?",
      "myth": "Mga ritwal lamang ang mahalaga sa Islam",
      "reality": "Ipinag-uutos ng Quran ang katarungan maging sa mga taong hindi natin gusto: nasa ubod ito ng etikang Muslim.",
      "points": [
        {
          "t": "Maging sa mga katunggali",
          "b": "Hinihingi ng talata na manatiling makatarungan kahit may hindi pagkakaunawaan o tensyon sa iba."
        },
        {
          "t": "Etika sa araw-araw",
          "b": "Katapatan, pagtupad sa pangako, pagiging patas: ang pananampalataya ay nakikita sa gawa."
        }
      ],
      "meaning": "O kayong mga nananampalataya! Maging matatag kayo para sa Diyos bilang mga saksi sa katarungan. Huwag hayaang ang galit sa isang pangkat ay magtulak sa inyo sa kawalang-katarungan: maging makatarungan, ito ay mas malapit sa kabanalan.",
      "reflection": "Pagiging makatarungan kahit mahirap gawin.",
      "tags": "#tuklasinangislam #katarungan #etika #katapatan #quran #pagninilay"
    }
  },
  "life-sacred": {
    "es": {
      "label": "La vida es sagrada",
      "question": "¿Fomenta el Islam la violencia?",
      "myth": "El Islam empuja a la violencia",
      "reality": "El Corán afirma que matar a una persona inocente es como matar a toda la humanidad. La violencia contra inocentes es rechazada por la gran mayoría de los sabios musulmanes.",
      "points": [
        {
          "t": "Una vida es la humanidad",
          "b": "En este versículo, salvar una vida equivale a salvar a toda la humanidad."
        },
        {
          "t": "Distinguir la fe de los actos",
          "b": "Las acciones de unos pocos individuos o grupos no representan por sí solas una religión practicada por casi 2.000 millones de personas."
        }
      ],
      "meaning": "Quien mate a una persona —salvo por homicidio o por sembrar corrupción en la tierra— es como si hubiera matado a toda la humanidad; y quien salve una vida, es como si hubiera salvado a toda la humanidad.",
      "reflection": "Cada vida tiene un valor inmenso.",
      "tags": "#descubrirelislam #mitosvsrealidad #paz #coran #dialogo #comprender"
    },
    "pt": {
      "label": "A vida é sagrada",
      "question": "O Islã incentiva a violência?",
      "myth": "O Islã incentiva a violência",
      "reality": "O Alcorão afirma que matar uma pessoa inocente é como matar toda a humanidade. A violência contra inocentes é rejeitada pela grande maioria dos estudiosos muçulmanos.",
      "points": [
        {
          "t": "Uma vida é a humanidade",
          "b": "Neste versículo, salvar uma vida é comparado a salvar toda a humanidade."
        },
        {
          "t": "Separar a fé dos atos",
          "b": "Os atos de poucos indivíduos ou grupos não representam, por si sós, uma religião praticada por quase 2 bilhões de pessoas."
        }
      ],
      "meaning": "Quem matar uma pessoa — salvo por homicídio ou por espalhar corrupção na terra — será como se tivesse matado toda a humanidade; e quem salvar uma vida será como se tivesse salvado toda a humanidade.",
      "reflection": "Cada vida tem um valor imenso.",
      "tags": "#descobriroisla #mitosvsrealidade #paz #alcorao #dialogo #compreender"
    },
    "zh": {
      "label": "生命是神圣的",
      "question": "伊斯兰是否鼓励暴力？",
      "myth": "伊斯兰唆使人使用暴力",
      "reality": "《古兰经》指出，杀害一个无辜的人就如同杀害全人类。针对无辜者的暴力受到绝大多数穆斯林学者的坚决谴责。",
      "points": [
        {
          "t": "一条生命，代表全人类",
          "b": "在这节经文中，拯救一条生命被比作拯救了全人类。"
        },
        {
          "t": "区分信仰与个人行为",
          "b": "少数个人或群体的行为，绝不能代表全球近二十亿人所践行的信仰。"
        }
      ],
      "meaning": "凡杀害一人——除非是为了抵偿人命或在地上作恶——就如同杀害了全人类；凡救活一人，就如同救活了全人类。",
      "reflection": "每一个生命都拥有无比珍贵的价值。",
      "tags": "#认识伊斯兰 #消除误解 #和平 #古兰经 #对话 #理解"
    },
    "hi": {
      "label": "जीवन पवित्र है",
      "question": "क्या इस्लाम हिंसा को बढ़ावा देता है?",
      "myth": "इस्लाम लोगों को हिंसा की ओर धकेलता है",
      "reality": "क़ुरआन कहता है कि किसी निर्दोष व्यक्ति की हत्या पूरी मानवता की हत्या के समान है। निर्दोषों के विरुद्ध हिंसा को मुस्लिम विद्वानों का बहुत बड़ा वर्ग अस्वीकार करता है।",
      "points": [
        {
          "t": "एक जीवन पूरी मानवता के बराबर",
          "b": "इस आयत में एक जान बचाने की तुलना पूरी मानवता को बचाने से की गई है।"
        },
        {
          "t": "आस्था को कुछ लोगों के कृत्यों से अलग देखना",
          "b": "कुछ व्यक्तियों या समूहों के कार्य लगभग 2 अरब लोगों द्वारा माने जाने वाले धर्म का प्रतिनिधित्व नहीं करते।"
        }
      ],
      "meaning": "जो कोई किसी व्यक्ति की हत्या करे — बिना किसी हत्या के बदले या धरती पर उपद्रव फैलाने के — तो मानो उसने पूरी मानवता की हत्या कर दी; और जो एक जीवन बचाए, तो मानो उसने पूरी मानवता को बचा लिया।",
      "reflection": "हर जीवन का मूल्य अत्यंत महान है।",
      "tags": "#इस्लामकोजानें #भ्रम #शांति #क़ुरआन #संवाद #समझ"
    },
    "bn": {
      "label": "জীবন পবিত্র",
      "question": "ইসলাম কি সহিংসতাকে উৎসাহিত করে?",
      "myth": "ইসলাম মানুষকে সহিংসতার দিকে ঠেলে দেয়",
      "reality": "কুরআন বলে যে একজন নিরপরাধ মানুষকে হত্যা করা সমগ্র মানবজাতিকে হত্যা করার মতো। নিরপরাধদের বিরুদ্ধে সহিংসতা মুসলিম পণ্ডিতদের বিশাল সংখ্যাগরিষ্ঠ অংশ দ্বারা প্রত্যাখ্যাত।",
      "points": [
        {
          "t": "একটি জীবন মানেই মানবতা",
          "b": "এই আয়াতে একটি জীবন বাঁচানোকে সমগ্র মানবজাতিকে বাঁচানোর সাথে তুলনা করা হয়েছে।"
        },
        {
          "t": "বিশ্বাস ও ব্যক্তির কাজের পার্থক্য",
          "b": "কয়েকজন ব্যক্তি বা গোষ্ঠীর কাজ কোনোভাবেই প্রায় ২০০ কোটি মানুষের পালিত একটি ধর্মের প্রতিনিধিত্ব করে না।"
        }
      ],
      "meaning": "যে ব্যক্তি কোনো নিরপরাধ মানুষকে হত্যা করে—হত্যার বদলা বা পৃথিবীতে বিপর্যয় সৃষ্টি ছাড়া—সে যেন সমগ্র মানবজাতিকেই হত্যা করল; আর যে একজন মানুষের জীবন রক্ষা করে, সে যেন সমগ্র মানবজাতিকেই রক্ষা করল।",
      "reflection": "প্রতিটি জীবনেরই অপরিসীম মূল্য রয়েছে।",
      "tags": "#ইসলামজানুন #ভুলধারণা #শান্তি #কুরআন #সংলাপ #সহমর্মিতা"
    },
    "ru": {
      "label": "Святость жизни",
      "question": "Поощряет ли Ислам насилие?",
      "myth": "Ислам толкает людей к насилию",
      "reality": "Коран гласит, что убийство невинного человека подобно убийству всего человечества. Насилие против невинных отвергается подавляющим большинством мусульманских учёных.",
      "points": [
        {
          "t": "Одна жизнь — как всё человечество",
          "b": "В этом аяте спасение одной жизни сравнивается со спасением всего человечества."
        },
        {
          "t": "Отличать веру от поступков",
          "b": "Поступки отдельных людей или групп не отражают религию, которую исповедуют почти 2 миллиарда человек."
        }
      ],
      "meaning": "Кто убьёт человека не за убийство и не за распространение нечестия на земле, тот словно убил всех людей; а кто сохранит жизнь человеку, тот словно сохранил жизнь всем людям.",
      "reflection": "Каждая человеческая жизнь бесценна.",
      "tags": "#открытьислам #мифы #мир #коран #диалог #понимание"
    },
    "ur": {
      "label": "زندگی مقدس ہے",
      "question": "کیا اسلام تشدد کی حوصلہ افزائی کرتا ہے؟",
      "myth": "اسلام لوگوں کو تشدد پر اکساتا ہے",
      "reality": "قرآن کہتا ہے کہ ایک بے گناہ انسان کو قتل کرنا پوری انسانیت کو قتل کرنے کے مترادف ہے۔ بے گناہوں کے خلاف تشدد کو مسلم علماء کی عظیم اکثریت رد کرتی ہے۔",
      "points": [
        {
          "t": "ایک جان پوری انسانیت ہے",
          "b": "اس آیت میں ایک جان بچانے کو پوری انسانیت بچانے کے برابر قرار دیا گیا ہے۔"
        },
        {
          "t": "مذہب کو افراد کے اعمال سے الگ رکھنا",
          "b": "چند افراد یا گروہوں کے افعال تقریباً 2 ارب لوگوں کے مذہب کی نمائندگی نہیں کرتے۔"
        }
      ],
      "meaning": "جس نے کسی انسان کو — بغیر کسی جان کے بدلے یا زمین میں فساد پھیلانے کے — قتل کیا، گویا اس نے تمام انسانوں کو قتل کیا؛ اور جس نے ایک جان بچائی، گویا اس نے تمام انسانوں کو بچا لیا۔",
      "reflection": "ہر زندگی کی قدر بے حد عظیم ہے۔",
      "tags": "#اسلام_کو_جانیں #غلط_فہمیاں #امن #قرآن #مکالمہ #سمجھنا"
    },
    "id": {
      "label": "Hidup itu suci",
      "question": "Apakah Islam mendorong kekerasan?",
      "myth": "Islam mendorong orang melakukan kekerasan",
      "reality": "Al-Qur'an menyatakan bahwa membunuh satu nyawa tak bersalah sama seperti membunuh seluruh umat manusia. Kekerasan terhadap orang tak bersalah ditolak oleh mayoritas besar ulama Islam.",
      "points": [
        {
          "t": "Satu nyawa bagaikan seluruh manusia",
          "b": "Dalam ayat ini, menyelamatkan satu kehidupan disamakan dengan menyelamatkan seluruh umat manusia."
        },
        {
          "t": "Memisahkan agama dari perbuatan oknum",
          "b": "Tindakan segelintir individu atau kelompok tidak mewakili agama yang dipeluk hampir 2 miliar manusia."
        }
      ],
      "meaning": "Barang siapa membunuh seorang manusia bukan karena orang itu membunuh orang lain atau membuat kerusakan di bumi, seakan-akan ia telah membunuh seluruh manusia; dan barang siapa memelihara kehidupan seorang manusia, seakan-akan ia telah memelihara kehidupan seluruh manusia.",
      "reflection": "Setiap kehidupan memiliki nilai yang sangat agung.",
      "tags": "#mengenalislam #mitos #perdamaian #alquran #dialog #memahami"
    },
    "de": {
      "label": "Das Leben ist heilig",
      "question": "Fördert der Islam Gewalt?",
      "myth": "Der Islam treibt Menschen zu Gewalt an",
      "reality": "Der Koran erklärt, dass die Tötung eines unschuldigen Menschen so schwer wiegt wie die Tötung der ganzen Menschheit. Gewalt gegen Unschuldige wird von der überwältigenden Mehrheit muslimischer Gelehrter verurteilt.",
      "points": [
        {
          "t": "Ein Leben steht für die Menschheit",
          "b": "In diesem Vers wird das Retten eines einzelnen Lebens mit dem Retten der gesamten Menschheit verglichen."
        },
        {
          "t": "Glaube und Taten trennen",
          "b": "Die Taten einzelner Personen oder Gruppen stehen nicht stellvertretend für eine Religion, die von fast 2 Milliarden Menschen gelebt wird."
        }
      ],
      "meaning": "Wer einen Menschen tötet – ohne dass es wegen eines Mordes oder wegen Unheilstiftens auf der Erde geschieht –, der ist, als hätte er die gesamte Menschheit getötet; und wer ein Leben rettet, ist, als hätte er die gesamte Menschheit gerettet.",
      "reflection": "Jedes Leben hat einen unermesslichen Wert.",
      "tags": "#islamentdecken #mythen #frieden #koran #dialog #verstehen"
    },
    "tr": {
      "label": "Hayat kutsaldır",
      "question": "İslam şiddeti teşvik eder mi?",
      "myth": "İslam insanları şiddete iter",
      "reality": "Kur'an, masum bir insanı öldürmenin tüm insanlığı öldürmek gibi olduğunu bildirir. Masumlara yönelik şiddet İslam âlimlerinin büyük çoğunluğu tarafından reddedilir.",
      "points": [
        {
          "t": "Bir hayat, tüm insanlık gibidir",
          "b": "Bu ayette bir hayatı kurtarmak, bütün insanlığı kurtarmakla bir tutulur."
        },
        {
          "t": "İnancı eylemlerden ayırmak",
          "b": "Birkaç kişinin veya grubun yaptıkları, yaklaşık 2 milyar insanın yaşadığı bir dini tek başına temsil etmez."
        }
      ],
      "meaning": "Kim bir cana kıymamış veya yeryüzünde bozgunculuk yapmamış bir kimseyi öldürürse, bütün insanları öldürmüş gibi olur; kim de bir canı kurtarırsa, bütün insanları kurtarmış gibi olur.",
      "reflection": "Her insan hayatı paha biçilmezdir.",
      "tags": "#islamikessfet #yanlisbilinenler #baris #kuran #diyalog #anlamak"
    },
    "it": {
      "label": "La vita è sacra",
      "question": "L'Islam incoraggia la violenza?",
      "myth": "L'Islam spinge alla violenza",
      "reality": "Il Corano afferma che uccidere una persona innocente è come uccidere l'umanità intera. La violenza contro gli innocenti è respinta dalla stragrande maggioranza degli studiosi musulmani.",
      "points": [
        {
          "t": "Una vita è l'umanità",
          "b": "In questo versetto, salvare una vita viene paragonato al salvare tutta l'umanità."
        },
        {
          "t": "Separare la fede dalle azioni",
          "b": "Le azioni di pochi individui o gruppi non rappresentano, da sole, una religione praticata da quasi 2 miliardi di persone."
        }
      ],
      "meaning": "Chiunque uccida una persona — se non per omicidio o per corruzione sulla terra — è come se avesse ucciso l'umanità intera; e chi salva una vita è come se avesse salvato l'umanità intera.",
      "reflection": "Ogni vita ha un valore immenso.",
      "tags": "#scoprirelislam #mitierealta #pace #corano #dialogo #capire"
    },
    "ja": {
      "label": "命の尊厳",
      "question": "イスラームは暴力を奨励していますか？",
      "myth": "イスラームは人を暴力へと駆り立てる",
      "reality": "クルアーンは、罪のない人を一人殺めることは人類全体を殺めることと同じだと述べています。無辜の人々への暴力は、圧倒的多数のイスラーム学者によって否定されています。",
      "points": [
        {
          "t": "ひとつの命は、人類そのもの",
          "b": "この一節では、ひとりの命を救うことが人類全体を救うことにたとえられています。"
        },
        {
          "t": "信仰と個人の行動を分ける",
          "b": "一部の個人や集団の行いだけを見て、およそ20億人が実践する宗教全体を代表させることはできません。"
        }
      ],
      "meaning": "殺人や地上での腐敗への正当な罰による場合を除き、人をひとり殺める者は全人類を殺めたも同然であり、ひとりの命を救う者は全人類の命を救ったも同然である。",
      "reflection": "すべての命に、計り知れない価値があります。",
      "tags": "#イスラームを知る #誤解を解く #平和 #クルアーン #対話 #理解"
    },
    "ko": {
      "label": "생명의 존엄성",
      "question": "이슬람은 폭력을 조장하나요?",
      "myth": "이슬람은 사람들을 폭력으로 이끈다",
      "reality": "꾸란은 죄 없는 한 사람을 죽이는 것이 온 인류를 죽이는 것과 같다고 말합니다. 무고한 이들을 향한 폭력은 대다수 이슬람 학자들에 의해 단호히 배격됩니다.",
      "points": [
        {
          "t": "한 생명은 곧 온 인류",
          "b": "이 구절에서 한 생명을 살리는 것은 온 인류를 살리는 것에 비유됩니다."
        },
        {
          "t": "신앙과 개인의 행위를 구분하기",
          "b": "소수 개인이나 집단의 행위가 약 20억 명의 사람들이 실천하는 종교 전체를 대변할 수는 없습니다."
        }
      ],
      "meaning": "살인이나 세상에 해악을 끼친 죄에 대한 정당한 이유가 아닌 한, 누구든 한 사람을 죽이는 자는 온 인류를 죽인 것과 같고, 한 생명을 살리는 자는 온 인류를 살린 것과 같으니라.",
      "reflection": "모든 생명은 헤아릴 수 없이 소중한 가치를 지닙니다.",
      "tags": "#이슬람알아보기 #오해해소 #평화 #꾸란 #대화 #이해"
    },
    "fa": {
      "label": "جان انسان محترم است",
      "question": "آیا اسلام خشونت را تشویق می‌کند؟",
      "myth": "اسلام مردم را به خشونت می‌کشاند",
      "reality": "قرآن تأکید می‌کند که کشتن یک انسان بی‌گناه همچون کشتن همه بشریت است. خشونت علیه بی‌گناهان از سوی اکثریت قاطع اندیشمندان اسلامی محکوم می‌شود.",
      "points": [
        {
          "t": "یک جان برابر همه بشریت",
          "b": "در این آیه، نجات یک زندگی با نجات همه انسان‌ها برابر دانسته شده است."
        },
        {
          "t": "جداسازی دین از رفتار افراد",
          "b": "رفتار چند فرد یا گروه کوچک نماینده دینی نیست که نزدیک به ۲ میلیارد انسان پیرو آن هستند."
        }
      ],
      "meaning": "هر کس انسانی را — جز در برابر قتل یا فساد در زمین — بکشد، چنان است که همه مردم را کشته باشد؛ و هر کس جانی را نجات دهد، چنان است که همه مردم را زنده کرده باشد.",
      "reflection": "هر جان انسانی ارزشی بی‌نهایت دارد.",
      "tags": "#آشنایی_با_اسلام #باورهای_نادرست #صلح #قرآن #گفتگو #شناخت"
    },
    "ar": {
      "label": "قدسية الحياة",
      "question": "هل يشجّع الإسلام على العنف؟",
      "myth": "الإسلام يدفع إلى العنف",
      "reality": "يؤكد القرآن أن قتل نفس بريئة كقتل الناس جميعاً. والاعتداء على الأبرياء مرفوض تماماً في الشريعة الإسلامية وعند علماء المسلمين.",
      "points": [
        {
          "t": "النفس الواحدة كالبشرية جمعاء",
          "b": "في هذه الآية يُشبَّه إنقاذ حياة إنسان واحد بإنقاذ البشرية كلها."
        },
        {
          "t": "التمييز بين الدين وأفعال الأفراد",
          "b": "أفعال قلة من الأفراد أو الجماعات لا تمثل ديناً يدين به نحو ملياري إنسان حول العالم."
        }
      ],
      "meaning": "من قتل نفساً بريئة بغير حق فكأنما اعتدى على البشرية جمعاء، ومن تسبّب في إنقاذ حياة إنسان فكأنما أحيا البشرية كلها.",
      "reflection": "لكل حياة إنسانية قيمة لا تُقدّر بثمن.",
      "tags": "#التعريف_بالإسلام #مفاهيم_مغلوطة #السلام #القرآن #حوار #فهم"
    },
    "nl": {
      "label": "Het leven is heilig",
      "question": "Moedigt de Islam geweld aan?",
      "myth": "De Islam zet aan tot geweld",
      "reality": "De Koran stelt dat het doden van een onschuldig mens gelijkstaat aan het doden van de hele mensheid. Geweld tegen onschuldigen wordt afgewezen door de overgrote meerderheid van islamitische geleerden.",
      "points": [
        {
          "t": "Eén leven is de mensheid",
          "b": "In dit vers wordt het redden van één leven vergeleken met het redden van de hele mensheid."
        },
        {
          "t": "Geloof en daden scheiden",
          "b": "De daden van enkele individuen of groepen vertegenwoordigen niet een religie die door bijna 2 miljard mensen wordt beleden."
        }
      ],
      "meaning": "Wie een mens doodt — behalve wegens moord of het zaaien van verderf op aarde — het is alsof hij de hele mensheid heeft gedood; en wie een leven redt, het is alsof hij de hele mensheid heeft gered.",
      "reflection": "Elk leven heeft een onmetelijke waarde.",
      "tags": "#ontdekdeislam #misverstanden #vrede #koran #dialoog #begrijpen"
    },
    "sw": {
      "label": "Uhai ni mtakatifu",
      "question": "Je, Uislamu unahimiza ukatili?",
      "myth": "Uislamu unachochea vurugu",
      "reality": "Qur'ani inasema kuwa kuua mtu asiye na hatia ni kama kuua wanadamu wote. Vurugu dhidi ya wasio na hatia zinapingwa na idadi kubwa sana ya wanazuoni wa Kiislamu.",
      "points": [
        {
          "t": "Uhai mmoja ni kama ubinadamu wote",
          "b": "Katika aya hii, kuokoa uhai mmoja kunalinganishwa na kuokoa wanadamu wote."
        },
        {
          "t": "Kutenganisha imani na matendo ya wachache",
          "b": "Matendo ya watu au makundi machache hayawakilishi dini inayofuatwa na karibu watu bilioni 2."
        }
      ],
      "meaning": "Yeyote atakayemuua mtu — bila ya kuwa ni kwa sababu ya kuua au kufanya ufisadi katika ardhi — ni kama amewaua watu wote; na atakayeokoa uhai mmoja ni kama amewaokoa watu wote.",
      "reflection": "Kila uhai una thamani kubwa mno.",
      "tags": "#ujueuislamu #dhanapotofu #amani #qurani #mazungumzo #uelewa"
    },
    "ha": {
      "label": "Rayuwa mai tsarki ce",
      "question": "Shin Musulunci yana ƙarfafa tashin hankali?",
      "myth": "Musulunci yana tura mutane zuwa ga tashin hankali",
      "reality": "Alƙur'ani ya bayyana cewa kashe mutum guda ba tare da hakki ba kamar kashe dukkan bil'adama ne. Mafi yawan malaman Musulunci suna Allah-wadai da tashin hankali kan waɗanda ba su ji ba ba su gani ba.",
      "points": [
        {
          "t": "Rai guda ɗaya tamkar dukkan mutane",
          "b": "A cikin wannan ayar, ceton rai ɗaya yana daidai da ceton dukkan bil'adama."
        },
        {
          "t": "Raba addini da ayyukan 'yan tsiraru",
          "b": "Ayyukan wasu mutane ko ƙungiyoyi ƙalilan ba sa wakiltar addinin da kusan mutane biliyan 2 ke bi."
        }
      ],
      "meaning": "Wanda ya kashe rai guda — ba don ramuwar kisa ko ɓarna a bayan ƙasa ba — kamar ya kashe dukkan mutane ne; wanda kuma ya raya rai guda kamar ya raya dukkan mutane ne.",
      "reflection": "Kowace rayuwa tana da daraja mai girma.",
      "tags": "#fahimtarmusulunci #kuskure #zamanlafiya #alqurani #tattaunawa #fahimta"
    },
    "pl": {
      "label": "Życie jest święte",
      "question": "Czy islam zachęca do przemocy?",
      "myth": "Islam popycha ludzi do przemocy",
      "reality": "Koran stwierdza, że zabicie niewinnej osoby jest jak zabicie całej ludzkości. Przemoc wobec niewinnych jest odrzucana przez zdecydowaną większość uczonych muzułmańskich.",
      "points": [
        {
          "t": "Jedno życie jak cała ludzkość",
          "b": "W tym wersecie uratowanie jednego życia porównano do uratowania całej ludzkości."
        },
        {
          "t": "Oddzielić wiarę od czynów jednostek",
          "b": "Czyny pojedynczych osób lub grup nie reprezentują religii wyznawanej przez prawie 2 miliardy ludzi."
        }
      ],
      "meaning": "Ktokolwiek zabije człowieka — nie za morderstwo ani za sianie zepsucia na ziemi — to tak, jakby zabił całą ludzkość; a kto ocali jedno życie, ten jakby ocalił całą ludzkość.",
      "reflection": "Każde życie ma ogromną wartość.",
      "tags": "#poznajislam #mity #pokoj #koran #dialog #zrozumienie"
    },
    "uk": {
      "label": "Життя священне",
      "question": "Чи заохочує Іслам насильство?",
      "myth": "Іслам штовхає до насильства",
      "reality": "Коран стверджує, що вбивство невинної людини подібне до вбивства всього людства. Насильство проти невинних відкидає переважна більшість мусульманських учених.",
      "points": [
        {
          "t": "Одне життя — як усе людство",
          "b": "У цьому аяті порятунок одного життя порівняно з порятунком усього людства."
        },
        {
          "t": "Відрізняти віру від вчинків",
          "b": "Дії окремих осіб або груп не представляють релігію, яку сповідують майже 2 мільярди людей."
        }
      ],
      "meaning": "Хто вб'є людину не за вбивство і не за сіяння безладу на землі, той немов убив усе людство; а хто врятує життя, той немов урятував усе людство.",
      "reflection": "Кожне життя має безцінну вартість.",
      "tags": "#пізнатиіслам #міфи #мир #коран #діалог #розуміння"
    },
    "vi": {
      "label": "Sự sống là thiêng liêng",
      "question": "Hồi giáo có cổ xúy bạo lực không?",
      "myth": "Hồi giáo đẩy con người đến bạo lực",
      "reality": "Kinh Qur'an khẳng định rằng giết hại một người vô tội cũng giống như giết hại toàn thể nhân loại. Bạo lực nhắm vào người vô tội bị đại đa số học giả Hồi giáo bác bỏ.",
      "points": [
        {
          "t": "Một mạng sống là cả nhân loại",
          "b": "Trong câu kinh này, cứu một mạng người được ví như cứu sống toàn thể nhân loại."
        },
        {
          "t": "Tách biệt đức tin với hành vi cá nhân",
          "b": "Hành động của một vài cá nhân hay nhóm người không thể đại diện cho một tôn giáo được thực hành bởi gần 2 tỷ người."
        }
      ],
      "meaning": "Bất kỳ ai giết chết một con người — trừ trường hợp đền tội giết người hoặc gây rối loạn trên mặt đất — thì như thể đã giết toàn thể nhân loại; và bất kỳ ai cứu sống một con người, thì như thể đã cứu sống toàn thể nhân loại.",
      "reflection": "Mỗi sự sống đều mang giá trị vô cùng to lớn.",
      "tags": "#timhieuhoigiao #hieulam #hoabinh #quran #doithoai #thauhieu"
    },
    "th": {
      "label": "ชีวิตเป็นสิ่งศักดิ์สิทธิ์",
      "question": "อิสลามสนับสนุนความรุนแรงหรือไม่?",
      "myth": "อิสลามผลักดันให้ผู้คนใช้ความรุนแรง",
      "reality": "อัลกุรอานกล่าวว่า การสังหารผู้บริสุทธิ์หนึ่งคนเปรียบเสมือนการสังหารมนุษยชาติทั้งมวล ความรุนแรงต่อผู้บริสุทธิ์ถูกปฏิเสธโดยนักวิชาการมุสลิมส่วนใหญ่",
      "points": [
        {
          "t": "หนึ่งชีวิต คือมนุษยชาติ",
          "b": "ในโองการนี้ การช่วยชีวิตคนหนึ่งคนถูกเปรียบเทียบว่าเท่ากับการช่วยชีวิตมนุษยชาติทั้งมวล"
        },
        {
          "t": "แยกศรัทธาออกจากการกระทำของคนบางกลุ่ม",
          "b": "การกระทำของคนเพียงไม่กี่คนหรือบางกลุ่ม ไม่สามารถเป็นตัวแทนของศาสนาที่มีผู้ปฏิบัติตามเกือบ 2 พันล้านคนได้"
        }
      ],
      "meaning": "ผู้ใดสังหารชีวิตหนึ่ง โดยมิใช่เป็นการชดใช้ชีวิตหรือการก่อความเสียหายบนแผ่นดิน ก็เสมือนว่าเขาได้สังหารมนุษย์ทั้งมวล และผู้ใดไว้ชีวิตหนึ่งชีวิต ก็เสมือนว่าเขาได้ช่วยชีวิตมนุษย์ทั้งมวล",
      "reflection": "ทุกชีวิตล้วนมีคุณค่าอันยิ่งใหญ่",
      "tags": "#รู้จักอิสลาม #ความเข้าใจผิด #สันติภาพ #อัลกุรอาน #พูดคุย #ความเข้าใจ"
    },
    "ms": {
      "label": "Nyawa itu suci",
      "question": "Adakah Islam menggalakkan keganasan?",
      "myth": "Islam mendorong keganasan",
      "reality": "Al-Quran menyatakan bahawa membunuh seorang insan yang tidak bersalah adalah seperti membunuh seluruh umat manusia. Keganasan terhadap orang awam ditolak oleh majoriti besar sarjana Islam.",
      "points": [
        {
          "t": "Satu nyawa umpama seluruh manusia",
          "b": "Dalam ayat ini, menyelamatkan satu nyawa disamakan dengan menyelamatkan seluruh umat manusia."
        },
        {
          "t": "Membezakan agama daripada perbuatan individu",
          "b": "Perbuatan segelintir individu atau kumpulan tidak mewakili agama yang dianuti hampir 2 bilion manusia."
        }
      ],
      "meaning": "Sesiapa yang membunuh seorang manusia bukan kerana kesalahan membunuh atau membuat kerosakan di muka bumi, maka seolah-olah dia telah membunuh seluruh manusia; dan sesiapa yang memelihara nyawa seorang manusia, maka seolah-olah dia telah memelihara seluruh manusia.",
      "reflection": "Setiap nyawa mempunyai nilai yang sangat tinggi.",
      "tags": "#mengenaliislam #mitos #keamanan #alquran #dialog #memahami"
    },
    "tl": {
      "label": "Banal ang buhay",
      "question": "Hinihikayat ba ng Islam ang karahasan?",
      "myth": "Itinutulak ng Islam ang mga tao sa karahasan",
      "reality": "Sinasabi ng Quran na ang pagpatay sa isang inosenteng tao ay katulad ng pagpatay sa buong sangkatauhan. Tinututulan ng nakararaming iskolar na Muslim ang karahasan laban sa mga inosente.",
      "points": [
        {
          "t": "Isang buhay ay katumbas ng sangkatauhan",
          "b": "Sa talatang ito, ang pagligtas ng isang buhay ay inihahambing sa pagligtas ng buong sangkatauhan."
        },
        {
          "t": "Paghihiwalay ng pananampalataya sa gawa ng iilan",
          "b": "Ang gawain ng iilang indibidwal o grupo ay hindi kumakatawan sa relihiyong isinasabuhay ng halos 2 bilyong tao."
        }
      ],
      "meaning": "Sinumang pumatay ng isang tao — maliban kung bilang ganti sa pagpatay o pagpapalaganap ng kasamaan sa lupa — ay parang pumatay na rin sa lahat ng tao; at sinumang magligtas ng isang buhay ay parang nagligtas na rin sa lahat ng tao.",
      "reflection": "Bawat buhay ay may napakalaking halaga.",
      "tags": "#tuklasinangislam #malingakala #kapayapaan #quran #diyalogo #pagunawa"
    }
  },
  "humanity": {
    "es": {
      "label": "Diversidad humana",
      "question": "¿Qué dice el Islam sobre la diversidad humana?",
      "myth": "El Islam está dirigido a un solo pueblo",
      "reality": "El Corán se dirige a toda la humanidad y presenta la diversidad de pueblos como una oportunidad para conocerse.",
      "points": [
        {
          "t": "Conocerse mutuamente",
          "b": "La diversidad no es una amenaza: es una invitación al encuentro."
        },
        {
          "t": "Nadie es superior por nacimiento",
          "b": "Según este versículo, lo que distingue a las personas ante Dios no es el color ni el origen, sino la rectitud y la piedad."
        }
      ],
      "meaning": "¡Oh humanidad! Os hemos creado a partir de un hombre y una mujer, y os hemos hecho pueblos y tribus para que os conozcáis. El más noble de vosotros ante Dios es el más piadoso.",
      "reflection": "La diversidad es una invitación a encontrarse.",
      "tags": "#descubrirelislam #diversidad #humanidad #coran #respeto #dialogo"
    },
    "pt": {
      "label": "Diversidade humana",
      "question": "O que o Islã diz sobre a diversidade humana?",
      "myth": "O Islã é voltado apenas para um povo",
      "reality": "O Alcorão dirige-se a toda a humanidade e apresenta a diversidade dos povos como uma oportunidade para se conhecerem.",
      "points": [
        {
          "t": "Conhecer uns aos outros",
          "b": "A diversidade não é uma ameaça: ela convida ao encontro."
        },
        {
          "t": "Ninguém é superior pelo nascimento",
          "b": "Segundo este versículo, o que distingue as pessoas aos olhos de Deus não é a cor nem a origem, mas a retidão e a piedade."
        }
      ],
      "meaning": "Ó humanidade! Criamos-vos de um homem e de uma mulher, e fizemos de vós povos e tribos para que vos conheçais. O mais nobre de vós perante Deus é o mais piedoso.",
      "reflection": "A diversidade é um convite ao encontro.",
      "tags": "#descobriroisla #diversidade #humanidade #alcorao #respeito #dialogo"
    },
    "zh": {
      "label": "人类的多样性",
      "question": "伊斯兰如何看待人类的多样性？",
      "myth": "伊斯兰只属于某一个民族",
      "reality": "《古兰经》面向全人类发言，并将各民族与文化的差异视为彼此认识与交流的契机。",
      "points": [
        {
          "t": "彼此认识",
          "b": "多样性不是威胁，而是邀请人们相遇和了解。"
        },
        {
          "t": "无人因出身而高人一等",
          "b": "根据这节经文，在造物主眼中衡量人的标准不是肤色或出身，而是品德与敬畏。"
        }
      ],
      "meaning": "众人啊！我确已从一男一女创造你们，我使你们成为许多民族和宗族，以便你们互相认识。在真主看来，你们中最尊贵者，正是你们中最敬畏者。",
      "reflection": "差异，是一场相遇的邀请。",
      "tags": "#认识伊斯兰 #多样性 #全人类 #古兰经 #尊重 #交流"
    },
    "hi": {
      "label": "मानवीय विविधता",
      "question": "इस्लाम मानवीय विविधता के बारे में क्या कहता है?",
      "myth": "इस्लाम केवल एक ही जाति या समुदाय के लिए है",
      "reality": "क़ुरआन पूरी मानवता को संबोधित करता है और लोगों की विविधता को एक-दूसरे को जानने का अवसर बताता है।",
      "points": [
        {
          "t": "एक-दूसरे को जानना",
          "b": "विविधता कोई खतरा नहीं है: यह मिलने और समझने का निमंत्रण है।"
        },
        {
          "t": "जन्म से कोई श्रेष्ठ नहीं",
          "b": "इस आयत के अनुसार ईश्वर की दृष्टि में लोगों को रंग या वंश नहीं, बल्कि नेकी और सदाचार अलग बनाते हैं।"
        }
      ],
      "meaning": "ऐ मनुष्यो! हमने तुम्हें एक पुरुष और एक स्त्री से बनाया और तुम्हें राष्ट्रों तथा कबीलों में बाँटा ताकि तुम एक-दूसरे को पहचानो। निश्चय ही ईश्वर की दृष्टि में तुममें सबसे सम्मानित वह है जो सबसे अधिक नेक है।",
      "reflection": "विविधता एक-दूसरे से मिलने का निमंत्रण है।",
      "tags": "#इस्लामकोजानें #विविधता #मानवता #क़ुरआन #सम्मान #संवाद"
    },
    "bn": {
      "label": "মানবিক বৈচিত্র্য",
      "question": "মানবিক বৈচিত্র্য সম্পর্কে ইসলাম কী বলে?",
      "myth": "ইসলাম কেবল একটি নির্দিষ্ট জাতির জন্য",
      "reality": "কুরআন সমগ্র মানবজাতিকে সম্বোধন করে এবং বিভিন্ন জাতি ও মানুষের বৈচিত্র্যকে একে অপরকে জানার একটি সুযোগ হিসেবে তুলে ধরে।",
      "points": [
        {
          "t": "একে অপরকে জানা",
          "b": "বৈচিত্র্য কোনো হুমকি নয়: এটি পারস্পরিক পরিচয় ও মিলনের আমন্ত্রণ।"
        },
        {
          "t": "জন্মসূত্রে কেউ শ্রেষ্ঠ নয়",
          "b": "এই আয়াত অনুযায়ী, স্রষ্টার দৃষ্টিতে মানুষকে যা আলাদা করে তা গায়ের রং বা বংশ নয়, বরং নৈতিকতা ও আল্লাহভীতি।"
        }
      ],
      "meaning": "হে মানবজাতি! আমি তোমাদের সৃষ্টি করেছি এক পুরুষ ও এক নারী থেকে, এবং তোমাদের বিভক্ত করেছি বিভিন্ন জাতি ও গোত্রে যাতে তোমরা একে অপরকে জানতে পারো। আল্লাহর কাছে তোমাদের মধ্যে সবচেয়ে সম্মানিত সে-ই, যে সবচেয়ে বেশি পরহেজগার।",
      "reflection": "বৈচিত্র্য হলো একে অপরের সাথে পরিচিত হওয়ার আমন্ত্রণ।",
      "tags": "#ইসলামজানুন #বৈচিত্র্য #মানবতা #কুরআন #সম্মান #সংলাপ"
    },
    "ru": {
      "label": "Многообразие людей",
      "question": "Что Ислам говорит о многообразии народов?",
      "myth": "Ислам предназначен только для одного народа",
      "reality": "Коран обращается ко всему человечеству и представляет различие народов как возможность узнать друг друга.",
      "points": [
        {
          "t": "Познавать друг друга",
          "b": "Многообразие — не угроза, а приглашение ко встрече и взаимному уважению."
        },
        {
          "t": "Нет превосходства по рождению",
          "b": "Согласно этому аяту, перед Богом людей отличает не цвет кожи и не происхождение, а искренность и праведность."
        }
      ],
      "meaning": "О люди! Мы создали вас из мужчины и женщины и сделали вас народами и племенами, чтобы вы узнавали друг друга. Самый уважаемый среди вас перед Богом — самый праведный.",
      "reflection": "Различие народов — приглашение к знакомству.",
      "tags": "#открытьислам #разнообразие #человечество #коран #уважение #диалог"
    },
    "ur": {
      "label": "انسانی تنوع",
      "question": "اسلام انسانی تنوع کے بارے میں کیا کہتا ہے؟",
      "myth": "اسلام صرف ایک قوم کے لیے ہے",
      "reality": "قرآن پوری انسانیت کو مخاطب کرتا ہے اور قوموں کے اختلاف کو ایک دوسرے کو جاننے کا ذریعہ قرار دیتا ہے۔",
      "points": [
        {
          "t": "ایک دوسرے کو پہچاننا",
          "b": "تنوع کوئی خطرہ نہیں بلکہ ملاقات اور باہمی احترام کی دعوت ہے۔"
        },
        {
          "t": "پیدائش کی بنیاد پر کوئی برتری نہیں",
          "b": "اس آیت کے مطابق خدا کی نظر میں انسانوں کو رنگ یا نسل نہیں بلکہ تقویٰ ممتاز بناتا ہے۔"
        }
      ],
      "meaning": "اے لوگو! ہم نے تمہیں ایک مرد اور ایک عورت سے پیدا کیا اور تمہیں قوموں اور قبیلوں میں بانٹا تاکہ تم ایک دوسرے کو پہچانو۔ بے شک اللہ کے نزدیک تم میں سب سے معزز وہ ہے جو سب سے زیادہ پرہیزگار ہے۔",
      "reflection": "تنوع آپس میں ملنے اور جاننے کی دعوت ہے۔",
      "tags": "#اسلام_کو_جانیں #تنوع #انسانیت #قرآن #احترام #مکالمہ"
    },
    "id": {
      "label": "Keberagaman manusia",
      "question": "Apa kata Islam tentang keberagaman manusia?",
      "myth": "Islam hanya ditujukan untuk satu bangsa saja",
      "reality": "Al-Qur'an menyapa seluruh umat manusia dan memandang keragaman bangsa sebagai kesempatan untuk saling mengenal.",
      "points": [
        {
          "t": "Saling mengenal",
          "b": "Keberagaman bukanlah ancaman, melainkan ajakan untuk saling berjumpa dan memahami."
        },
        {
          "t": "Tidak ada yang unggul karena keturunan",
          "b": "Menurut ayat ini, yang membedakan manusia di sisi Tuhan bukanlah warna kulit atau asal usul, melainkan ketakwaan."
        }
      ],
      "meaning": "Wahai manusia! Sungguh Kami menciptakan kamu dari seorang laki-laki dan seorang perempuan, lalu Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal. Sesungguhnya yang paling mulia di antara kamu di sisi Allah ialah yang paling bertakwa.",
      "reflection": "Keberagaman adalah undangan untuk saling mengenal.",
      "tags": "#mengenalislam #keberagaman #kemanusiaan #alquran #hormat #dialog"
    },
    "de": {
      "label": "Menschliche Vielfalt",
      "question": "Was sagt der Islam über menschliche Vielfalt?",
      "myth": "Der Islam richtet sich nur an ein einziges Volk",
      "reality": "Der Koran richtet sich an die gesamte Menschheit und beschreibt die Vielfalt der Völker als Einladung, einander kennenzulernen.",
      "points": [
        {
          "t": "Einander kennenlernen",
          "b": "Vielfalt ist keine Bedrohung, sondern lädt zur Begegnung ein."
        },
        {
          "t": "Niemand ist durch Herkunft überlegen",
          "b": "Nach diesem Vers zählt vor Gott nicht Hautfarbe oder Herkunft, sondern Aufrichtigkeit und Frömmigkeit."
        }
      ],
      "meaning": "O ihr Menschen! Wir haben euch aus Mann und Frau erschaffen und euch zu Völkern und Stämmen gemacht, damit ihr einander kennenlernt. Der Angesehenste von euch bei Gott ist der Gottesfürchtigste.",
      "reflection": "Vielfalt ist eine Einladung zur Begegnung.",
      "tags": "#islamentdecken #vielfalt #menschheit #koran #respekt #dialog"
    },
    "tr": {
      "label": "İnsanlığın çeşitliliği",
      "question": "İslam insanların farklılıkları hakkında ne der?",
      "myth": "İslam sadece tek bir millete hitap eder",
      "reality": "Kur'an bütün insanlığa seslenir ve toplumların çeşitliliğini birbirini tanımak için bir fırsat olarak sunar.",
      "points": [
        {
          "t": "Birbirini tanımak",
          "b": "Çeşitlilik bir tehdit değil, karşılaşmaya ve kaynaşmaya bir davettir."
        },
        {
          "t": "Doğuşla gelen üstünlük yoktur",
          "b": "Bu ayete göre Allah katında insanları ayıran şey ten rengi ya da soy değil, sorumluluk bilinci ve erdemdir."
        }
      ],
      "meaning": "Ey insanlar! Sizi bir erkek ve bir dişiden yarattık; birbirinizi tanıyasınız diye sizi milletlere ve kabilelere ayırdık. Allah katında en değerli olanınız, O'na karşı en duyarlı olanınızdır.",
      "reflection": "Çeşitlilik, tanışmaya bir davettir.",
      "tags": "#islamikessfet #cesitlilik #insanlik #kuran #saygi #diyalog"
    },
    "it": {
      "label": "Diversità umana",
      "question": "Cosa dice l'Islam sulla diversità umana?",
      "myth": "L'Islam si rivolge a un solo popolo",
      "reality": "Il Corano si rivolge all'umanità intera e presenta la diversità dei popoli come un'occasione per conoscersi.",
      "points": [
        {
          "t": "Conoscersi",
          "b": "La diversità non è una minaccia: invita all'incontro."
        },
        {
          "t": "Nessuno è superiore per nascita",
          "b": "Secondo questo versetto, ciò che distingue le persone agli occhi di Dio non è il colore né l'origine, ma la rettitudine e la pietà."
        }
      ],
      "meaning": "O uomini! Vi abbiamo creati da un uomo e da una donna e abbiamo fatto di voi popoli e tribù affinché vi conosceste. Il più nobile di voi presso Dio è il più pio.",
      "reflection": "La diversità è un invito a incontrarsi.",
      "tags": "#scoprirelislam #diversita #umanita #corano #rispetto #dialogo"
    },
    "ja": {
      "label": "人間の多様性",
      "question": "イスラームは人間の多様性について何と言っていますか？",
      "myth": "イスラームはひとつの民族だけのためのもの",
      "reality": "クルアーンは全人類に向けて語りかけ、さまざまな民族や文化の多様性を互いを知るための機会として示しています。",
      "points": [
        {
          "t": "互いを知ること",
          "b": "多様性は脅威ではありません。人と人とが出会うための招待です。"
        },
        {
          "t": "生まれによって優劣は決まらない",
          "b": "この一節によれば、神の御前で人を分かつのは肌の色や出自ではなく、心の清らかさと敬虔さです。"
        }
      ],
      "meaning": "人々よ、われはあなたがたをひとりの男とひとりの女から創り、互いを知り合えるように諸民族・諸部族とした。神の御前で最も貴いのは、最も神を畏れ敬う者である。",
      "reflection": "多様性は、出会いへの招待状です。",
      "tags": "#イスラームを知る #多様性 #人類 #クルアーン #敬意 #対話"
    },
    "ko": {
      "label": "인류의 다양성",
      "question": "이슬람은 인류의 다양성에 대해 무엇이라 말하나요?",
      "myth": "이슬람은 특정 민족만을 위한 종교다",
      "reality": "꾸란은 온 인류를 향해 말하며, 다양한 민족과 문화의 차이를 서로를 알아가는 기회로 바라봅니다.",
      "points": [
        {
          "t": "서로를 알아가기",
          "b": "다양성은 위협이 아닙니다. 서로 만나고 이해하도록 이끄는 초대입니다."
        },
        {
          "t": "태생으로 우월한 사람은 없다",
          "b": "이 구절에 따르면 하나님 앞에서 사람을 구별 짓는 것은 피부색이나 출신이 아니라 내면의 경건함입니다."
        }
      ],
      "meaning": "사람들이여, 우리가 너희를 한 남자와 한 여자로부터 창조하였고, 너희가 서로 알 수 있도록 여러 민족과 부족으로 만들었노라. 하나님 앞에서 너희 중 가장 존귀한 자는 가장 경건한 자이니라.",
      "reflection": "다양성은 서로를 만나는 초대장입니다.",
      "tags": "#이슬람알아보기 #다양성 #인류 #꾸란 #존중 #대화"
    },
    "fa": {
      "label": "گوناگونی انسان‌ها",
      "question": "اسلام درباره گوناگونی انسان‌ها چه می‌گوید؟",
      "myth": "اسلام فقط برای یک قوم خاص است",
      "reality": "قرآن همه بشریت را خطاب قرار می‌دهد و گوناگونی ملت‌ها را فرصتی برای شناخت یکدیگر می‌داند.",
      "points": [
        {
          "t": "شناخت یکدیگر",
          "b": "تفاوت‌ها تهدید نیستند: دعوتی برای آشنایی و گفتگو هستند."
        },
        {
          "t": "برتری با تولد نیست",
          "b": "بر پایه این آیه، آنچه انسان‌ها را نزد خدا متمایز می‌کند رنگ پوست یا تبار نیست، بلکه تقوا و پاکی است."
        }
      ],
      "meaning": "ای مردم! ما شما را از یک مرد و زن آفریدیم و شما را ملت‌ها و قبیله‌ها قرار دادیم تا یکدیگر را بشناسید. گرامی‌ترین شما نزد خدا با تقواترین شماست.",
      "reflection": "گوناگونی دعوتی برای آشنایی و دوستی است.",
      "tags": "#آشنایی_با_اسلام #گوناگونی #انسانیت #قرآن #احترام #گفتگو"
    },
    "ar": {
      "label": "التنوع البشري",
      "question": "ماذا يقول الإسلام عن اختلاف البشر وتنوعهم؟",
      "myth": "الإسلام موجّه لشعب واحد فقط",
      "reality": "يخاطب القرآن البشرية جمعاء، ويجعل تنوع الشعوب والثقافات دعوةً للتعارف والتعاون.",
      "points": [
        {
          "t": "للتعارف",
          "b": "الاختلاف ليس تهديداً: إنه فرصة للتلاقي والتفاهم بين الناس."
        },
        {
          "t": "لا فضل باللون أو النسب",
          "b": "وفقاً لهذه الآية، لا يتفاضل الناس عند الله باللون أو الأصل، بل بالتقوى وصلاح العمل."
        }
      ],
      "meaning": "يا أيها الناس، خلقناكم جميعاً من أصل واحد: ذكر وأنثى، وجعلناكم شعوباً وقبائل لتتعارفوا وتتكاملوا، وإن أكرمكم عند الله أشدكم تقوى.",
      "reflection": "التنوع دعوة مفتوحة للتعارف والاحترام.",
      "tags": "#التعريف_بالإسلام #التنوع #الإنسانية #القرآن #احترام #حوار"
    },
    "nl": {
      "label": "Menselijke diversiteit",
      "question": "Wat zegt de Islam over menselijke diversiteit?",
      "myth": "De Islam is slechts voor één volk bedoeld",
      "reality": "De Koran richt zich tot de hele mensheid en presenteert de verscheidenheid van volkeren als een kans om elkaar te leren kennen.",
      "points": [
        {
          "t": "Elkaar leren kennen",
          "b": "Diversiteit is geen bedreiging: het nodigt uit tot ontmoeting."
        },
        {
          "t": "Niemand is beter door geboorte",
          "b": "Volgens dit vers onderscheiden mensen zich in Gods ogen niet door kleur of afkomst, maar door oprechtheid en godsvrucht."
        }
      ],
      "meaning": "O mensen! Wij hebben jullie geschapen uit een man en een vrouw en jullie tot volkeren en stammen gemaakt, opdat jullie elkaar mogen leren kennen. De edelste van jullie bij God is de meest godvruchtige.",
      "reflection": "Diversiteit is een uitnodiging om elkaar te ontmoeten.",
      "tags": "#ontdekdeislam #diversiteit #mensheid #koran #respect #dialoog"
    },
    "sw": {
      "label": "Utofauti wa binadamu",
      "question": "Uislamu unasema nini kuhusu utofauti wa wanadamu?",
      "myth": "Uislamu ni kwa kabila au taifa moja tu",
      "reality": "Qur'ani inawahutubia wanadamu wote na inaona utofauti wa mataifa kama nafasi ya kufahamiana.",
      "points": [
        {
          "t": "Kufahamiana",
          "b": "Utofauti si tishio: ni mwaliko wa kukutana na kuelewana."
        },
        {
          "t": "Hakuna aliye bora kwa kuzaliwa",
          "b": "Kwa mujibu wa aya hii, kinachowatofautisha watu mbele ya Mungu si rangi wala asili, bali uchamungu."
        }
      ],
      "meaning": "Enyi watu! Hakika Sisi tumekuumbeni kutokana na mwanamume na mwanamke, na tukakufanyeni mataifa na makabila ili mfahamiane. Hakika mbora wenu mbele ya Mwenyezi Mungu ni mcha Mungu zaidi kati yenu.",
      "reflection": "Utofauti ni mwaliko wa kukutana.",
      "tags": "#ujueuislamu #utofauti #ubinadamu #qurani #heshima #mazungumzo"
    },
    "ha": {
      "label": "Bambancin ɗan Adam",
      "question": "Me Musulunci ya ce game da bambancin mutane?",
      "myth": "Musulunci na al'umma guda ɗaya ne kawai",
      "reality": "Alƙur'ani yana magana da dukkan bil'adama kuma yana ɗaukar bambancin al'ummomi a matsayin dama ta sanin juna.",
      "points": [
        {
          "t": "Sanin juna",
          "b": "Bambanci ba barazana ba ne: gayyata ce ta haɗuwa da fahimtar juna."
        },
        {
          "t": "Babu fifiko saboda haihuwa",
          "b": "A cewar wannan ayar, abin da ke banbanta mutane a wajen Allah ba launin fata ko asali ba ne, sai dai tsoron Allah."
        }
      ],
      "meaning": "Ya ku mutane! Mun halicce ku daga namiji da mace, kuma Muka sanya ku al'ummomi da ƙabilu domin ku san juna. Mafi girman daraja a cikinku a wajen Allah shi ne wanda ya fi tsoron Allah.",
      "reflection": "Bambanci gayyata ce ta sanin juna.",
      "tags": "#fahimtarmusulunci #bambanci #biladama #alqurani #girmamawa #tattaunawa"
    },
    "pl": {
      "label": "Różnorodność ludzi",
      "question": "Co islam mówi o różnorodności ludzkości?",
      "myth": "Islam jest przeznaczony tylko dla jednego narodu",
      "reality": "Koran zwraca się do całej ludzkości i przedstawia różnorodność narodów jako okazję do wzajemnego poznania.",
      "points": [
        {
          "t": "Poznać się nawzajem",
          "b": "Różnorodność nie jest zagrożeniem: jest zaproszeniem do spotkania."
        },
        {
          "t": "Nikt nie jest lepszy z urodzenia",
          "b": "Według tego wersetu w oczach Boga ludzi nie wyróżnia kolor skóry ani pochodzenie, lecz prawość."
        }
      ],
      "meaning": "O ludzie! Stworzyliśmy was z mężczyzny i kobiety i uczyniliśmy was narodami i plemionami, abyście się poznali. Najbardziej szanowany spośród was u Boga to ten, kto jest najbardziej bogobojny.",
      "reflection": "Różnorodność jest zaproszeniem do spotkania.",
      "tags": "#poznajislam #roznorodnosc #ludzkosc #koran #szacunek #dialog"
    },
    "uk": {
      "label": "Людське різноманіття",
      "question": "Що Іслам каже про різноманіття людей?",
      "myth": "Іслам призначений лише для одного народу",
      "reality": "Коран звертається до всього людства і представляє різноманіття народів як нагоду пізнати одне одного.",
      "points": [
        {
          "t": "Пізнавати одне одного",
          "b": "Різноманіття — не загроза, а запрошення до зустрічі та взаєморозуміння."
        },
        {
          "t": "Ніхто не вищий за походженням",
          "b": "Згідно з цим аятом, перед Богом людей вирізняє не колір шкіри й не походження, а щирість і праведність."
        }
      ],
      "meaning": "О люди! Ми створили вас із чоловіка і жінки та зробили вас народами й племенами, щоб ви пізнавали одне одного. Найшанованіший серед вас перед Богом — найправедніший.",
      "reflection": "Різноманіття — запрошення до знайомства.",
      "tags": "#пізнатиіслам #різноманіття #людство #коран #повага #діалог"
    },
    "vi": {
      "label": "Sự đa dạng của nhân loại",
      "question": "Hồi giáo nói gì về sự đa dạng của con người?",
      "myth": "Hồi giáo chỉ dành riêng cho một dân tộc",
      "reality": "Kinh Qur'an hướng đến toàn thể nhân loại và xem sự đa dạng giữa các dân tộc là cơ hội để tìm hiểu và gắn kết với nhau.",
      "points": [
        {
          "t": "Để hiểu biết lẫn nhau",
          "b": "Sự đa dạng không phải là mối đe dọa: đó là lời mời gọi gặp gỡ."
        },
        {
          "t": "Không ai cao quý hơn nhờ xuất thân",
          "b": "Theo câu kinh này, điều phân biệt con người trước Thượng đế không phải màu da hay nguồn gốc, mà là lòng thiện lương và kính sợ."
        }
      ],
      "meaning": "Hỡi nhân loại! Quả thật Ta đã tạo dựng các ngươi từ một người nam và một người nữ, và chia các ngươi thành các dân tộc và bộ lạc để các ngươi nhận biết lẫn nhau. Người cao quý nhất trong các ngươi trước Thượng đế là người kính sợ nhất.",
      "reflection": "Sự đa dạng là một lời mời cùng gặp gỡ.",
      "tags": "#timhieuhoigiao #dadang #nhanloai #quran #tontrong #doithoai"
    },
    "th": {
      "label": "ความหลากหลายของมนุษย์",
      "question": "อิสลามมองความหลากหลายของมนุษย์อย่างไร?",
      "myth": "อิสลามมีไว้เพื่อชนชาติเดียวเท่านั้น",
      "reality": "อัลกุรอานสื่อสารกับมนุษยชาติทั้งปวง และมองว่าความหลากหลายของเชื้อชาติและผู้คนคือโอกาสในการเรียนรู้ซึ่งกันและกัน",
      "points": [
        {
          "t": "เพื่อทำความรู้จักกัน",
          "b": "ความหลากหลายไม่ใช่ภัยคุกคาม แต่เป็นคำเชิญให้ผู้คนได้มาพบปะและเข้าใจกัน"
        },
        {
          "t": "ไม่มีใครสูงส่งกว่ากันด้วยชาติกำเนิด",
          "b": "ตามโองการนี้ สิ่งที่ทำให้มนุษย์แตกต่างกันในสายตาของพระเจ้าไม่ใช่สีผิวหรือถิ่นกำเนิด แต่คือคุณธรรมและความยำเกรง"
        }
      ],
      "meaning": "โอ้มนุษยชาติ แท้จริงเราได้สร้างพวกเจ้าจากชายคนหนึ่งและหญิงคนหนึ่ง และได้ทำให้พวกเจ้าเป็นหลายประชาชาติและหลายเผ่าพันธุ์เพื่อพวกเจ้าจะได้ทำความรู้จักกัน แท้จริงผู้ที่มีเกียรติยิ่งในหมู่พวกเจ้า ณ อัลลอฮ์ คือผู้ที่มีความยำเกรงมากที่สุด",
      "reflection": "ความหลากหลายคือคำเชิญให้เราได้มาพบกัน",
      "tags": "#รู้จักอิสลาม #ความหลากหลาย #มนุษยชาติ #อัลกุรอาน #การให้เกียรติ #พูดคุย"
    },
    "ms": {
      "label": "Kepelbagaian manusia",
      "question": "Apakah pandangan Islam tentang kepelbagaian manusia?",
      "myth": "Islam hanya untuk satu bangsa sahaja",
      "reality": "Al-Quran berbicara kepada seluruh umat manusia dan melihat kepelbagaian bangsa sebagai peluang untuk saling mengenali.",
      "points": [
        {
          "t": "Saling mengenali",
          "b": "Kepelbagaian bukan ancaman, malah jemputan untuk bertemu dan saling memahami."
        },
        {
          "t": "Tiada keistimewaan berdasarkan keturunan",
          "b": "Menurut ayat ini, yang membezakan manusia di sisi Tuhan bukanlah warna kulit atau asal usul, tetapi ketakwaan."
        }
      ],
      "meaning": "Wahai umat manusia! Sesungguhnya Kami menciptakan kamu daripada lelaki dan perempuan, dan Kami menjadikan kamu berbangsa-bangsa dan bersuku-suku supaya kamu saling berkenalan. Sesungguhnya yang paling mulia di sisi Allah ialah yang paling bertakwa.",
      "reflection": "Kepelbagaian ialah undangan untuk saling mengenali.",
      "tags": "#mengenaliislam #kepelbagaian #kemanusiaan #alquran #hormat #dialog"
    },
    "tl": {
      "label": "Pagkakaiba-iba ng tao",
      "question": "Ano ang sinasabi ng Islam tungkol sa pagkakaiba-iba ng mga tao?",
      "myth": "Para sa iisang lahi lamang ang Islam",
      "reality": "Ang Quran ay nakikipag-usap sa buong sangkatauhan at itinuturing ang pagkakaiba-iba ng mga bansa bilang pagkakataong magkakilala.",
      "points": [
        {
          "t": "Pagkilala sa isa't isa",
          "b": "Ang pagkakaiba-iba ay hindi banta: ito ay paanyaya upang magtagpo at magkaunawaan."
        },
        {
          "t": "Walang nakahihigit dahil sa pinagmulan",
          "b": "Ayon sa talatang ito, ang nagpapahalaga sa tao sa paningin ng Diyos ay hindi kulay ng balat o pinagmulan, kundi kabutihan at kabanalan."
        }
      ],
      "meaning": "O sangkatauhan! Nilikha Namin kayo mula sa isang lalaki at isang babae, at ginawa Namin kayong mga bansa at tribo upang kayo ay magkakilala. Ang pinakamarangal sa inyo sa paningin ng Diyos ay ang pinakamatuwid.",
      "reflection": "Ang pagkakaiba-iba ay paanyaya upang magkakilala.",
      "tags": "#tuklasinangislam #pagkakaibaiba #sangkatauhan #quran #paggalang #diyalogo"
    }
  },
  "hardship": {
    "es": {
      "label": "Ante la adversidad",
      "question": "¿Qué dice el Islam cuando la vida se vuelve difícil?",
      "myth": "Tener fe es fingir que el sufrimiento no existe",
      "reality": "La fe no borra las pruebas, pero ofrece un sostén: la paciencia, la oración y la esperanza de un alivio.",
      "points": [
        {
          "t": "Una promesa repetida",
          "b": "En la sura 94, la frase «con la dificultad viene la facilidad» se repite dos veces."
        },
        {
          "t": "Nunca más allá de tus fuerzas",
          "b": "Otro versículo afirma que Dios no impone a nadie una carga mayor de la que puede soportar (2:286)."
        }
      ],
      "meaning": "Ciertamente, con la dificultad viene la facilidad. Ciertamente, con la dificultad viene la facilidad.",
      "reflection": "El alivio ya camina junto a la prueba.",
      "closingTitle": "No estás solo.",
      "care": "Si atraviesas un momento muy difícil, habla con alguien cercano o con un profesional: pedir ayuda también es una fortaleza.",
      "tags": "#descubrirelislam #esperanza #paciencia #espiritualidad #coran #empatia"
    },
    "pt": {
      "label": "Diante da provação",
      "question": "O que o Islã diz quando a vida fica difícil?",
      "myth": "Ter fé é fingir que o sofrimento não existe",
      "reality": "A fé não apaga as provações, mas oferece um apoio: a paciência, a oração e a esperança de alívio.",
      "points": [
        {
          "t": "Uma promessa repetida",
          "b": "Na surata 94, a frase «com a dificuldade vem a facilidade» é repetida duas vezes."
        },
        {
          "t": "Nunca além das forças",
          "b": "Outro versículo afirma que Deus não impõe a ninguém um fardo maior do que pode suportar (2:286)."
        }
      ],
      "meaning": "Por certo, com a dificuldade vem a facilidade. Por certo, com a dificuldade vem a facilidade.",
      "reflection": "O alívio já caminha ao lado da provação.",
      "closingTitle": "Você não está só.",
      "care": "Se você está passando por um momento muito difícil, converse com alguém próximo ou com um profissional: pedir ajuda também é uma força.",
      "tags": "#descobriroisla #esperanca #paciencia #espiritualidade #alcorao #acolhimento"
    },
    "zh": {
      "label": "面对人生的磨难",
      "question": "当生活变得艰难时，伊斯兰怎么说？",
      "myth": "有信仰就是假装痛苦不存在",
      "reality": "信仰不会让苦难消失，但它提供支撑：耐心、祈祷，以及迎难而上的希望。",
      "points": [
        {
          "t": "重复两次的承诺",
          "b": "在《古兰经》第94章中，“与艰难同在的，必有容易”这句话接连出现了两次。"
        },
        {
          "t": "从不超出承受极限",
          "b": "另一节经文说，造物主绝不把人无法承受的担子加在任何人身上（2:286）。"
        }
      ],
      "meaning": "与艰难同在的，必有容易；与艰难同在的，确实必有容易。",
      "reflection": "宽慰与转机，早已与考验同行。",
      "closingTitle": "你并不孤单。",
      "care": "如果你正在经历非常艰难的时期，请试着向亲友或专业人士倾诉：寻求帮助同样是一种力量。",
      "tags": "#认识伊斯兰 #希望 #耐心 #心灵成长 #古兰经 #善意"
    },
    "hi": {
      "label": "कठिनाई के समय",
      "question": "जब जीवन कठिन हो जाए तो इस्लाम क्या कहता है?",
      "myth": "आस्था का मतलब यह दिखावा करना है कि दुख है ही नहीं",
      "reality": "आस्था परीक्षाओं को मिटाती नहीं, पर सहारा देती है: धैर्य, प्रार्थना और राहत की आशा।",
      "points": [
        {
          "t": "दोहराया गया वचन",
          "b": "सूरह 94 में “कठिनाई के साथ ही आसानी है” यह वाक्य दो बार दोहराया गया है।"
        },
        {
          "t": "सामर्थ्य से अधिक बोझ नहीं",
          "b": "एक अन्य आयत कहती है कि ईश्वर किसी पर उसकी क्षमता से अधिक बोझ नहीं डालता (2:286)।"
        }
      ],
      "meaning": "निश्चय ही कठिनाई के साथ आसानी है। निश्चय ही कठिनाई के साथ आसानी है।",
      "reflection": "कठिनाई के साथ ही राहत का सफ़र शुरू हो चुका है।",
      "closingTitle": "आप अकेले नहीं हैं।",
      "care": "यदि आप बहुत कठिन दौर से गुज़र रहे हैं, तो किसी करीबी या विशेषज्ञ से बात करें: मदद माँगना भी एक ताकत है।",
      "tags": "#इस्लामकोजानें #आशा #धैर्य #आध्यात्मिकता #क़ुरआन #दयालुता"
    },
    "bn": {
      "label": "কঠিন সময়ের মুখোমুখি",
      "question": "জীবন কঠিন হয়ে উঠলে ইসলাম কী বলে?",
      "myth": "বিশ্বাস মানে কষ্ট নেই এমন ভান করা",
      "reality": "বিশ্বাস কষ্টকে মুছে ফেলে না, তবে এটি সাহস জোগায়: ধৈর্য, প্রার্থনা এবং স্বস্তি ফিরে আসার আশা দেয়।",
      "points": [
        {
          "t": "পুনরাবৃত্ত এক প্রতিশ্রুতি",
          "b": "সূরা ৯৪-এ “কষ্টের সাথেই স্বস্তি রয়েছে” কথাটি পরপর দুইবার বলা হয়েছে।"
        },
        {
          "t": "কখনোই সাধ্যের বাইরে নয়",
          "b": "অন্য একটি আয়াতে বলা হয়েছে যে স্রষ্টা কাউকে তার সহ্যক্ষমতার বাইরে কোনো বোঝা দেন না (২:২৮৬)।"
        }
      ],
      "meaning": "নিশ্চয়ই কষ্টের সাথে স্বস্তি রয়েছে। নিশ্চয়ই কষ্টের সাথে স্বস্তি রয়েছে।",
      "reflection": "কঠিন পরীক্ষার সাথে সাথেই স্বস্তি এগিয়ে আসছে।",
      "closingTitle": "আপনি একা নন।",
      "care": "আপনি যদি খুব কঠিন সময়ের মধ্য দিয়ে যান, তবে কাছের কারো সাথে বা কোনো পেশাদারের সাথে কথা বলুন: সাহায্য চাওয়াটাও একটি শক্তি।",
      "tags": "#ইসলামজানুন #আশা #ধৈর্য #আধ্যাত্মিকতা #কুরআন #সহানুভূতি"
    },
    "ru": {
      "label": "В трудные времена",
      "question": "Что говорит Ислам, когда в жизни наступают трудности?",
      "myth": "Вера — это делать вид, что страдания нет",
      "reality": "Вера не отменяет испытаний, но даёт опору: терпение, молитву и надежду на облегчение.",
      "points": [
        {
          "t": "Повторённое обещание",
          "b": "В 94-й суре слова «поистине, за тягостью приходит облегчение» повторяются дважды."
        },
        {
          "t": "Не сверх сил",
          "b": "Другой аят напоминает, что Бог не возлагает на душу больше, чем она может вынести (2:286)."
        }
      ],
      "meaning": "Воистину, за тягостью приходит облегчение. Воистину, за тягостью приходит облегчение.",
      "reflection": "Облегчение уже идёт рядом с испытанием.",
      "closingTitle": "Вы не одни.",
      "care": "Если вы переживаете очень тяжёлый период, поговорите с близким человеком или специалистом: просить о помощи — это тоже сила.",
      "tags": "#открытьислам #надежда #терпение #духовность #коран #доброта"
    },
    "ur": {
      "label": "آزمائش کے وقت",
      "question": "جب زندگی مشکل ہو جائے تو اسلام کیا کہتا ہے؟",
      "myth": "ایمان کا مطلب تکلیف سے انکار کرنا ہے",
      "reality": "ایمان آزمائشوں کو مٹاتا نہیں بلکہ سہارا دیتا ہے: صبر، دعا اور آسانی کی امید۔",
      "points": [
        {
          "t": "دوہرایا گیا وعدہ",
          "b": "سورۃ 94 میں «مشکل کے ساتھ آسانی ہے» کا جملہ دو مرتبہ فرمایا گیا ہے۔"
        },
        {
          "t": "طاقت سے بڑھ کر بوجھ نہیں",
          "b": "ایک اور آیت کہتی ہے کہ خدا کسی پر اس کی طاقت سے زیادہ بوجھ نہیں ڈالتا (2:286)۔"
        }
      ],
      "meaning": "بے شک مشکل کے ساتھ آسانی ہے۔ بے شک مشکل کے ساتھ آسانی ہے۔",
      "reflection": "آزمائش کے ساتھ ہی راحت کا سفر شروع ہو چکا ہے۔",
      "closingTitle": "آپ اکیلے نہیں ہیں۔",
      "care": "اگر آپ بہت مشکل دور سے گزر رہے ہیں تو کسی قریبی شخص یا ماہر سے بات کریں: مدد مانگنا بھی ایک طاقت ہے۔",
      "tags": "#اسلام_کو_جانیں #امید #صبر #روحانیت #قرآن #مہربانی"
    },
    "id": {
      "label": "Menghadapi ujian",
      "question": "Apa pesan Islam ketika hidup terasa berat?",
      "myth": "Beriman berarti berpura-pura penderitaan tidak ada",
      "reality": "Iman tidak menghapus ujian, tetapi memberi pegangan: kesabaran, doa, dan harapan akan datangnya kemudahan.",
      "points": [
        {
          "t": "Janji yang diulang",
          "b": "Dalam Surah 94, kalimat “bersama kesulitan ada kemudahan” diulang dua kali berturut-turut."
        },
        {
          "t": "Tidak melampaui batas kemampuan",
          "b": "Ayat lain menegaskan bahwa Tuhan tidak membebani seseorang melainkan sesuai kesanggupannya (2:286)."
        }
      ],
      "meaning": "Maka sesungguhnya bersama kesulitan ada kemudahan. Sesungguhnya bersama kesulitan ada kemudahan.",
      "reflection": "Kemudahan sudah berjalan beriringan dengan ujian.",
      "closingTitle": "Kamu tidak sendirian.",
      "care": "Jika kamu sedang melewati masa yang sangat berat, bicaralah kepada orang terdekat atau tenaga profesional: meminta bantuan juga merupakan kekuatan.",
      "tags": "#mengenalislam #harapan #sabar #spiritualitas #alquran #kebaikan"
    },
    "de": {
      "label": "In schweren Zeiten",
      "question": "Was sagt der Islam, wenn das Leben schwer wird?",
      "myth": "Glaube heißt so zu tun, als gäbe es kein Leid",
      "reality": "Glaube löscht Prüfungen nicht aus, schenkt aber Halt: Geduld, Gebet und die Hoffnung auf Erleichterung.",
      "points": [
        {
          "t": "Ein wiederholtes Versprechen",
          "b": "In Sure 94 wird der Satz „mit der Erschwernis kommt die Erleichterung“ zweimal wiederholt."
        },
        {
          "t": "Nie über die eigene Kraft hinaus",
          "b": "Ein anderer Vers sagt, dass Gott niemandem mehr auferlegt, als er tragen kann (2:286)."
        }
      ],
      "meaning": "Wahrlich, mit der Erschwernis kommt die Erleichterung. Wahrlich, mit der Erschwernis kommt die Erleichterung.",
      "reflection": "Die Erleichterung ist mitten in der Prüfung schon unterwegs.",
      "closingTitle": "Du bist nicht allein.",
      "care": "Wenn du eine sehr schwere Zeit durchmachst, sprich mit jemandem, dem du vertraust, oder mit professioneller Hilfe: Um Unterstützung zu bitten ist auch eine Stärke.",
      "tags": "#islamentdecken #hoffnung #geduld #spiritualität #koran #achtsamkeit"
    },
    "tr": {
      "label": "Zorluklar karşısında",
      "question": "Hayat zorlaştığında İslam ne söyler?",
      "myth": "İnanç, acı yokmuş gibi davranmaktır",
      "reality": "İnanç imtihanları ortadan kaldırmaz ama dayanak verir: sabır, dua ve ferahlık umudu.",
      "points": [
        {
          "t": "Tekrarlanan bir vaat",
          "b": "94. sûrede “zorlukla beraber kolaylık vardır” ifadesi peş peşe iki kez vurgulanır."
        },
        {
          "t": "Gücün ötesinde yük yok",
          "b": "Başka bir ayette Allah'ın kimseye taşıyabileceğinden fazlasını yüklemediği bildirilir (2:286)."
        }
      ],
      "meaning": "Şüphesiz zorlukla beraber bir kolaylık vardır. Gerçekten zorlukla beraber bir kolaylık vardır.",
      "reflection": "Ferahlık, daha zorluğun içindeyken yola çıkmıştır.",
      "closingTitle": "Yalnız değilsin.",
      "care": "Çok zor bir dönemden geçiyorsan bir yakınınla ya da bir uzmanla konuş: yardım istemek de bir güçtür.",
      "tags": "#islamikessfet #umut #sabir #maneviyat #kuran #nezaket"
    },
    "it": {
      "label": "Davanti alla prova",
      "question": "Cosa dice l'Islam quando la vita diventa difficile?",
      "myth": "Avere fede significa fingere che la sofferenza non esista",
      "reality": "La fede non cancella le prove, ma offre un sostegno: la pazienza, la preghiera e la speranza di un sollievo.",
      "points": [
        {
          "t": "Una promessa ripetuta",
          "b": "Nella sura 94, la frase «con la difficoltà viene la facilità» è ripetuta due volte."
        },
        {
          "t": "Mai oltre le proprie forze",
          "b": "Un altro versetto afferma che Dio non impone a nessuno più di quanto possa sopportare (2:286)."
        }
      ],
      "meaning": "Invero, insieme alla difficoltà c'è la facilità. Invero, insieme alla difficoltà c'è la facilità.",
      "reflection": "Il sollievo cammina già accanto alla prova.",
      "closingTitle": "Non sei solo.",
      "care": "Se stai attraversando un momento molto difficile, parlane con una persona vicina o con un professionista: chiedere aiuto è anche una forza.",
      "tags": "#scoprirelislam #speranza #pazienza #spiritualita #corano #gentilezza"
    },
    "ja": {
      "label": "試練に向き合う",
      "question": "人生が苦しいとき、イスラームは何と語りかけますか？",
      "myth": "信仰とは苦しみが存在しないふりをすること",
      "reality": "信仰は苦難そのものを消し去るわけではありませんが、耐え抜く力、祈り、そして安らぎが訪れる希望を与えてくれます。",
      "points": [
        {
          "t": "二度繰り返される約束",
          "b": "第94章では、「困難とともに、必ず安らぎがある」という言葉が二度繰り返されています。"
        },
        {
          "t": "背負える力を超えることはない",
          "b": "別の一節では、神は誰にもその人が耐えられる以上の重荷は負わせないと述べられています（2:286）。"
        }
      ],
      "meaning": "まことに、困難とともに安らぎがある。まことに、困難とともに安らぎがある。",
      "reflection": "試練のすぐそばで、すでに安らぎが歩み始めています。",
      "closingTitle": "あなたはひとりではありません。",
      "care": "もし今とてもつらい時期を過ごしているなら、身近な人や専門家に話してみてください。助けを求めることもまた、ひとつの強さです。",
      "tags": "#イスラームを知る #希望 #忍耐 #心の支え #クルアーン #思いやり"
    },
    "ko": {
      "label": "시련 앞에서",
      "question": "삶이 힘들어질 때 이슬람은 무엇이라 말하나요?",
      "myth": "신앙이란 고통이 없는 척하는 것이다",
      "reality": "신앙이 시련을 지워주지는 않지만, 버틸 수 있는 힘을 줍니다. 인내와 기도, 그리고 곧 나아질 것이라는 희망을 선물합니다.",
      "points": [
        {
          "t": "두 번 반복된 약속",
          "b": "꾸란 94장에서는 “고난과 함께 평안이 있다”는 문장이 두 번 거듭 강조됩니다."
        },
        {
          "t": "감당할 힘을 넘지 않는다",
          "b": "또 다른 구절에서는 하나님께서 어느 누구에게도 그가 감당할 수 있는 것 이상을 지우지 않으신다고 말합니다(2:286)."
        }
      ],
      "meaning": "실로 고난과 함께 평안이 있나니, 실로 고난과 함께 평안이 있느니라.",
      "reflection": "시련의 곁에서 이미 평안이 함께 걸어오고 있습니다.",
      "closingTitle": "당신은 혼자가 아닙니다.",
      "care": "지금 너무 힘든 시기를 지나고 있다면, 가까운 사람이나 전문가에게 이야기를 나누어 보세요. 도움을 요청하는 것도 하나의 용기입니다.",
      "tags": "#이슬람알아보기 #희망 #인내 #마음의위로 #꾸란 #따뜻함"
    },
    "fa": {
      "label": "در برابر دشواری‌ها",
      "question": "وقتی زندگی سخت می‌شود اسلام چه می‌گوید؟",
      "myth": "ایمان یعنی وانمود کردن به اینکه رنجی وجود ندارد",
      "reality": "ایمان سختی‌ها را پاک نمی‌کند، اما تکیه‌گاهی می‌بخشد: شکیبایی، دعا و امید به گشایش.",
      "points": [
        {
          "t": "وعده‌ای تکرارشده",
          "b": "در سوره ۹۴، عبارت «با دشواری آسانی هست» دو بار پیاپی تکرار شده است."
        },
        {
          "t": "نه بیش از توان",
          "b": "آیه‌ای دیگر یادآور می‌شود که خدا بر هیچ کس بیش از توانش تکلیف نمی‌نهد (۲:۲۸۶)."
        }
      ],
      "meaning": "بی‌گمان با دشواری آسانی هست. به راستی که با دشواری آسانی هست.",
      "reflection": "گشایش همین حالا هم در کنار دشواری در راه است.",
      "closingTitle": "شما تنها نیستید.",
      "care": "اگر دوران بسیار دشواری را می‌گذرانید، با یک عزیز یا یک متخصص گفتگو کنید: کمک خواستن نیز نشانه‌ای از قدرت است.",
      "tags": "#آشنایی_با_اسلام #امید #شکیبایی #معنویت #قرآن #مهربانی"
    },
    "ar": {
      "label": "في أوقات الشدة",
      "question": "ماذا يقول الإسلام عندما تصبح الحياة صعبة؟",
      "myth": "الإيمان يعني التظاهر بأن الألم غير موجود",
      "reality": "الإيمان لا يلغي الابتلاءات، لكنه يمنح سنداً حقيقياً: الصبر، والدعاء، والأمل في الفرج القريب.",
      "points": [
        {
          "t": "وعد يتكرر مرتين",
          "b": "في سورة الشرح تتكرر عبارة «إن مع العسر يسراً» مرتين لتأكيد أن الفرج يصاحب الشدة."
        },
        {
          "t": "لا يُكلَّف فوق طاقته",
          "b": "تؤكد آية أخرى أن الله لا يكلّف نفساً إلا وسعها وطاقتها (البقرة ٢:٢٨٦)."
        }
      ],
      "meaning": "تأكيد متكرر من الله أن مع كل ضيق وشدة فرجاً وتيسيراً قريباً.",
      "reflection": "الفرج يسير بالفعل جنباً إلى جنب مع الابتلاء.",
      "closingTitle": "أنت لست وحدك.",
      "care": "إذا كنت تمر بفترة شديدة الصعوبة، تحدّث إلى شخص تثق به أو إلى مختص: طلب المساعدة قوة أيضاً.",
      "tags": "#التعريف_بالإسلام #الأمل #الصبر #السكينة #القرآن #رحمة"
    },
    "nl": {
      "label": "In moeilijke tijden",
      "question": "Wat zegt de Islam als het leven zwaar wordt?",
      "myth": "Geloven betekent doen alsof lijden niet bestaat",
      "reality": "Geloof wist beproevingen niet uit, maar biedt houvast: geduld, gebed en de hoop op verlichting.",
      "points": [
        {
          "t": "Een herhaalde belofte",
          "b": "In soera 94 wordt de zin «met de moeilijkheid komt de verlichting» twee keer herhaald."
        },
        {
          "t": "Nooit boven je kracht",
          "b": "Een ander vers zegt dat God niemand meer oplegt dan hij of zij kan dragen (2:286)."
        }
      ],
      "meaning": "Voorwaar, met de moeilijkheid komt de verlichting. Voorwaar, met de moeilijkheid komt de verlichting.",
      "reflection": "Verlichting is midden in de beproeving al onderweg.",
      "closingTitle": "Je bent niet alleen.",
      "care": "Als je door een heel moeilijke periode gaat, praat erover met iemand dichtbij of met een professional: om hulp vragen is ook een kracht.",
      "tags": "#ontdekdeislam #hoop #geduld #spiritualiteit #koran #vriendelijkheid"
    },
    "sw": {
      "label": "Wakati wa magumu",
      "question": "Uislamu unasema nini maisha yanapokuwa magumu?",
      "myth": "Imani ni kujifanya hakuna mateso",
      "reality": "Imani haiondoi mitihani, bali hutoa tegemeo: subira, dua, na matumaini ya faraja.",
      "points": [
        {
          "t": "Ahadi iliyorudiwa",
          "b": "Katika Sura ya 94, maneno “pamoja na uzito upo wepesi” yamerudiwa mara mbili."
        },
        {
          "t": "Kamwe si zaidi ya uwezo",
          "b": "Aya nyingine inathibitisha kuwa Mungu hambebeshi yeyote mzigo usio wa uwezo wake (2:286)."
        }
      ],
      "meaning": "Hakika pamoja na uzito upo wepesi. Hakika pamoja na uzito upo wepesi.",
      "reflection": "Faraja tayari inatembea pamoja na mtihani.",
      "closingTitle": "Hauko peke yako.",
      "care": "Ikiwa unapitia kipindi kigumu sana, zungumza na mtu wa karibu au mtaalamu: kuomba msaada pia ni nguvu.",
      "tags": "#ujueuislamu #matumaini #subira #kiroho #qurani #wema"
    },
    "ha": {
      "label": "A lokacin tsanani",
      "question": "Me Musulunci ya ce idan rayuwa ta yi tsanani?",
      "myth": "Imani yana nufin nuna kamar babu wahala",
      "reality": "Imani ba ya kawar da jarabawa, amma yana ba da jingina: haƙuri, addu'a, da fatan samun sauƙi.",
      "points": [
        {
          "t": "Alƙawarin da aka maimaita",
          "b": "A cikin Sura ta 94, jimlar “tare da tsanani akwai sauƙi” an maimaita ta sau biyu."
        },
        {
          "t": "Ba fiye da ƙarfi ba",
          "b": "Wata ayar ta tabbatar cewa Allah ba Ya ɗora wa kowa abin da ya fi ƙarfinsa (2:286)."
        }
      ],
      "meaning": "Lalle tare da tsanani akwai sauƙi. Hakika tare da tsanani akwai sauƙi.",
      "reflection": "Sauƙi yana tafe tare da tsananin tuni.",
      "closingTitle": "Ba kai kaɗai ba ne.",
      "care": "Idan kana cikin wani mawuyacin hali, tattauna da wani na kusa ko ƙwararre: neman taimako ma jarumta ce.",
      "tags": "#fahimtarmusulunci #fata #haƙuri #ruhaniyya #alqurani #kyautatawa"
    },
    "pl": {
      "label": "W obliczu próby",
      "question": "Co mówi islam, gdy życie staje się trudne?",
      "myth": "Wiara to udawanie, że cierpienie nie istnieje",
      "reality": "Wiara nie usuwa trudności, ale daje oparcie: cierpliwość, modlitwę i nadzieję na ulgę.",
      "points": [
        {
          "t": "Powtórzona obietnica",
          "b": "W surze 94 zdanie „z trudnością przychodzi łatwość” zostało powtórzone dwukrotnie."
        },
        {
          "t": "Nigdy ponad siły",
          "b": "Inny werset mówi, że Bóg nie nakłada na nikogo ciężaru ponad to, co jest w stanie unieść (2:286)."
        }
      ],
      "meaning": "Zaprawdę, z trudnością przychodzi łatwość. Zaprawdę, z trudnością przychodzi łatwość.",
      "reflection": "Ulga idzie już w parze z doświadczeniem próby.",
      "closingTitle": "Nie jesteś sam(a).",
      "care": "Jeśli przechodzisz przez bardzo trudny czas, porozmawiaj z kimś bliskim lub ze specjalistą: proszenie o pomoc także jest oznaką siły.",
      "tags": "#poznajislam #nadzieja #cierpliwosc #duchowosc #koran #zyczliwosc"
    },
    "uk": {
      "label": "У час випробувань",
      "question": "Що каже Іслам, коли життя стає важким?",
      "myth": "Віра — це вдавати, ніби страждань не існує",
      "reality": "Віра не скасовує труднощів, але дає опору: терпіння, молитву та надію на полегшення.",
      "points": [
        {
          "t": "Повторена обіцянка",
          "b": "У 94-й сурі слова «за труднощами приходить полегшення» повторюються двічі."
        },
        {
          "t": "Ніколи понад сили",
          "b": "Інший аят запевняє, що Бог не покладає на людину більше, ніж вона може витримати (2:286)."
        }
      ],
      "meaning": "Воістину, за труднощами приходить полегшення. Воістину, за труднощами приходить полегшення.",
      "reflection": "Полегшення вже йде поруч із випробуванням.",
      "closingTitle": "Ви не самі.",
      "care": "Якщо ви переживаєте дуже складний час, поговоріть із близькою людиною або фахівцем: просити про допомогу — це також сила.",
      "tags": "#пізнатиіслам #надія #терпіння #духовність #коран #доброта"
    },
    "vi": {
      "label": "Đối diện với thử thách",
      "question": "Hồi giáo nói gì khi cuộc sống trở nên khó khăn?",
      "myth": "Có đức tin nghĩa là giả vờ như nỗi đau không tồn tại",
      "reality": "Đức tin không xóa bỏ thử thách, nhưng mang lại điểm tựa: sự kiên nhẫn, lời cầu nguyện và niềm hy vọng về sự nhẹ nhõm phía trước.",
      "points": [
        {
          "t": "Lời hứa được nhắc lại",
          "b": "Trong chương 94, câu “cùng với gian nan luôn có sự dễ dàng” được lặp lại hai lần."
        },
        {
          "t": "Không bao giờ vượt quá sức chịu đựng",
          "b": "Một câu kinh khác khẳng định rằng Thượng đế không đặt lên ai gánh nặng vượt quá khả năng chịu đựng của họ (2:286)."
        }
      ],
      "meaning": "Quả thật, cùng với gian nan luôn có sự dễ dàng. Quả thật, cùng với gian nan luôn có sự dễ dàng.",
      "reflection": "Sự nhẹ nhõm đã đang song hành cùng thử thách.",
      "closingTitle": "Bạn không đơn độc.",
      "care": "Nếu bạn đang trải qua một giai đoạn rất khó khăn, hãy chia sẻ với người thân hoặc một chuyên gia: tìm kiếm sự giúp đỡ cũng là một sức mạnh.",
      "tags": "#timhieuhoigiao #hyvong #kiennhan #tamlinh #quran #tute"
    },
    "th": {
      "label": "เมื่อเผชิญความยากลำบาก",
      "question": "อิสลามกล่าวไว้อย่างไรเมื่อชีวิตเจอเรื่องยาก?",
      "myth": "การมีศรัทธาคือการแสร้งทำเป็นว่าความทุกข์ไม่มีอยู่จริง",
      "reality": "ศรัทธาไม่ได้ลบความยากลำบากให้หายไป แต่มอบที่พึ่งทางใจ ทั้งความอดทน การภาวนา และความหวังว่าความผ่อนคลายจะมาถึง",
      "points": [
        {
          "t": "คำสัญญาที่ย้ำซ้ำสองครั้ง",
          "b": "ในซูเราะฮ์ที่ 94 ประโยคที่ว่า “พร้อมกับความยากลำบาก ย่อมมีความง่ายดาย” ถูกกล่าวซ้ำถึงสองครั้ง"
        },
        {
          "t": "ไม่เกินกว่ากำลังที่จะแบกรับไหว",
          "b": "อีกโองการหนึ่งกล่าวว่า พระเจ้าจะไม่ทรงมอบภาระแก่ผู้ใดเกินกว่าความสามารถที่เขาจะแบกรับได้ (2:286)"
        }
      ],
      "meaning": "แท้จริงพร้อมกับความยากลำบากนั้น ย่อมมีความง่ายดาย แท้จริงพร้อมกับความยากลำบากนั้น ย่อมมีความง่ายดาย",
      "reflection": "ความผ่อนคลายกำลังเดินทางมาเคียงข้างบททดสอบแล้ว",
      "closingTitle": "คุณไม่ได้อยู่คนเดียว",
      "care": "หากคุณกำลังผ่านช่วงเวลาที่ยากลำบากมาก ลองพูดคุยกับคนใกล้ชิดหรือผู้เชี่ยวชาญดูนะ การขอความช่วยเหลือก็เป็นความเข้มแข็งอย่างหนึ่ง",
      "tags": "#รู้จักอิสลาม #ความหวัง #ความอดทน #กำลังใจ #อัลกุรอาน #ความเมตตา"
    },
    "ms": {
      "label": "Menghadapi ujian",
      "question": "Apakah pesanan Islam apabila hidup terasa sukar?",
      "myth": "Beriman bermaksud berpura-pura kesusahan itu tiada",
      "reality": "Iman tidak menghapuskan ujian, namun memberi sandaran: kesabaran, doa dan harapan terhadap kelapangan.",
      "points": [
        {
          "t": "Janji yang diulang",
          "b": "Dalam Surah 94, ungkapan “bersama kesusahan itu ada kesenangan” diulang sebanyak dua kali."
        },
        {
          "t": "Tidak melampaui kemampuan",
          "b": "Ayat lain menegaskan bahawa Tuhan tidak membebani seseorang melainkan sesuai dengan kesanggupannya (2:286)."
        }
      ],
      "meaning": "Sesungguhnya bersama kesusahan itu ada kesenangan. Sesungguhnya bersama kesusahan itu ada kesenangan.",
      "reflection": "Kelapangan sudah pun berjalan seiring dengan ujian.",
      "closingTitle": "Anda tidak bersendirian.",
      "care": "Jika anda sedang melalui tempoh yang sangat sukar, berbicaralah dengan orang terdekat atau pakar: meminta bantuan juga merupakan satu kekuatan.",
      "tags": "#mengenaliislam #harapan #kesabaran #kerohanian #alquran #kebaikan"
    },
    "tl": {
      "label": "Sa harap ng pagsubok",
      "question": "Ano ang sinasabi ng Islam kapag bumibigat ang buhay?",
      "myth": "Ang pananampalataya ay pagkukunwaring walang pagdurusa",
      "reality": "Hindi binubura ng pananampalataya ang mga pagsubok, ngunit nagbibigay ito ng sandigan: pagtitiyaga, panalangin, at pag-asa sa ginhawa.",
      "points": [
        {
          "t": "Inulit na pangako",
          "b": "Sa Surah 94, dalawang beses na inulit ang pangungusap na “kasama ng kahirapan ang ginhawa”."
        },
        {
          "t": "Hindi lagpas sa makakaya",
          "b": "Sinasabi sa isa pang talata na hindi nagpapataw ang Diyos sa kaninuman ng higit sa kaya niyang dalhin (2:286)."
        }
      ],
      "meaning": "Katotohanan, kasama ng kahirapan ay may ginhawa. Tunay ngang kasama ng kahirapan ay may ginhawa.",
      "reflection": "Kasabay na ng pagsubok ang pagdating ng ginhawa.",
      "closingTitle": "Hindi ka nag-iisa.",
      "care": "Kung dumadaan ka sa napakabigat na panahon, makipag-usap sa malapit sa iyo o sa isang propesyonal: lakas din ang paghingi ng tulong.",
      "tags": "#tuklasinangislam #pagasa #pagtitiyaga #espirituwalidad #quran #kabutihan"
    }
  },
  "parents": {
    "es": {
      "label": "Los padres",
      "question": "¿Qué lugar ocupan los padres en el Islam?",
      "reality": "El buen trato hacia los padres es uno de los deberes más destacados del Corán, justo después de adorar a Dios.",
      "points": [
        {
          "t": "La bondad primero",
          "b": "El Corán une el buen trato a los padres con la adoración a Dios en la misma frase."
        },
        {
          "t": "Incluso en la vejez",
          "b": "El versículo siguiente pide no decirles ni siquiera «uf» y hablarles siempre con respeto y cariño."
        }
      ],
      "meaning": "Tu Señor ha decretado que no adoréis sino a Él, y que tratéis con bondad a vuestros padres.",
      "reflection": "La bondad empieza en casa.",
      "tags": "#descubrirelislam #familia #padres #respeto #coran #valores"
    },
    "pt": {
      "label": "Os pais",
      "question": "Qual é o lugar dos pais no Islã?",
      "reality": "Tratar bem os pais é um dos deveres mais enfatizados no Alcorão, logo após a adoração a Deus.",
      "points": [
        {
          "t": "A bondade em primeiro lugar",
          "b": "O Alcorão associa o bom trato aos pais à adoração a Deus, na mesma frase."
        },
        {
          "t": "Mesmo na velhice",
          "b": "O versículo seguinte pede que não se diga a eles nem mesmo «uf» e que se fale com eles com carinho e respeito."
        }
      ],
      "meaning": "Teu Senhor decretou que não adoreis senão a Ele, e que trateis os pais com bondade.",
      "reflection": "A bondade começa em casa.",
      "tags": "#descobriroisla #familia #pais #respeito #alcorao #valores"
    },
    "zh": {
      "label": "父母",
      "question": "父母在伊斯兰中占有什么样的地位？",
      "reality": "善待父母是《古兰经》中最受强调的责任之一，仅次于崇拜造物主。",
      "points": [
        {
          "t": "善待居于首位",
          "b": "《古兰经》在同一句话中，将孝敬父母与崇拜造物主紧紧相连。"
        },
        {
          "t": "即使在年迈之时",
          "b": "紧接着的经文嘱咐我们，连一句轻慢的叹气也不要对父母说，而要始终温和恭敬地对他们说话。"
        }
      ],
      "meaning": "你的主曾下令说：你们应当只崇拜祂，应当孝敬父母。",
      "reflection": "善良与温情，从家庭开始。",
      "tags": "#认识伊斯兰 #家庭 #父母 #尊重 #古兰经 #价值观"
    },
    "hi": {
      "label": "माता-पिता",
      "question": "इस्लाम में माता-पिता का क्या स्थान है?",
      "reality": "माता-पिता के साथ अच्छा व्यवहार क़ुरआन में ईश्वर की उपासना के ठीक बाद सबसे अधिक जोर दिए गए कर्तव्यों में से है।",
      "points": [
        {
          "t": "पहले अच्छाई",
          "b": "क़ुरआन एक ही वाक्य में ईश्वर की उपासना के साथ माता-पिता के प्रति भलाई को जोड़ता है।"
        },
        {
          "t": "बुढ़ापे में भी",
          "b": "अगली आयत कहती है कि उनसे झुंझलाकर “उफ़” तक न कहें और हमेशा सम्मान से बात करें।"
        }
      ],
      "meaning": "तुम्हारे रब ने आदेश दिया है कि उसके सिवा किसी की उपासना न करो, और माता-पिता के साथ अच्छा व्यवहार करो।",
      "reflection": "दयालुता घर से शुरू होती है।",
      "tags": "#इस्लामकोजानें #परिवार #मातापिता #सम्मान #क़ुरआन #मूल्य"
    },
    "bn": {
      "label": "মা-বাবা",
      "question": "ইসলামে মা-বাবার অবস্থান কী?",
      "reality": "মা-বাবার প্রতি সদ্ব্যবহার কুরআনে সবচেয়ে বেশি গুরুত্ব দেওয়া দায়িত্বগুলোর একটি, স্রষ্টার ইবাদতের ঠিক পরেই এর স্থান।",
      "points": [
        {
          "t": "দয়া ও সদ্ব্যবহার সবার আগে",
          "b": "কুরআন একই বাক্যে স্রষ্টার ইবাদতের সাথে মা-বাবার প্রতি সদ্ব্যবহারের নির্দেশকে যুক্ত করেছে।"
        },
        {
          "t": "বার্ধক্যেও",
          "b": "পরবর্তী আয়াতেই বলা হয়েছে, তাঁদের প্রতি বিরক্ত হয়ে “উফ” শব্দটিও না বলতে এবং তাঁদের সাথে সম্মান ও মমতার সাথে কথা বলতে।"
        }
      ],
      "meaning": "আপনার প্রতিপালক নির্দেশ দিয়েছেন যে তোমরা তাঁকে ছাড়া আর কারো ইবাদত করবে না এবং মা-বাবার প্রতি সদ্ব্যবহার করবে।",
      "reflection": "দয়া ও মমতার শুরু হয় ঘর থেকেই।",
      "tags": "#ইসলামজানুন #পরিবার #মাবাবা #সম্মান #কুরআন #মূল্যবোধ"
    },
    "ru": {
      "label": "Родители",
      "question": "Какое место занимают родители в Исламе?",
      "reality": "Доброе отношение к родителям — одна из самых важных обязанностей в Коране, сразу после поклонения Богу.",
      "points": [
        {
          "t": "Доброта прежде всего",
          "b": "Коран связывает доброе отношение к родителям с верой в Бога в одном предложении."
        },
        {
          "t": "Даже в старости",
          "b": "Следующий аят просит не проявлять к ним нетерпения даже словом и говорить с ними с уважением."
        }
      ],
      "meaning": "Твой Господь предписал вам не поклоняться никому, кроме Него, и делать добро родителям.",
      "reflection": "Доброта начинается дома.",
      "tags": "#открытьислам #семья #родители #уважение #коран #ценности"
    },
    "ur": {
      "label": "والدین",
      "question": "اسلام میں والدین کا کیا مقام ہے؟",
      "reality": "والدین کے ساتھ اچھا سلوک قرآن میں خدا کی عبادت کے فوراً بعد سب سے زیادہ تاکید کیے جانے والے فرائض میں سے ہے۔",
      "points": [
        {
          "t": "پہلے احسان",
          "b": "قرآن نے ایک ہی جملے میں خدا کی عبادت کے ساتھ والدین سے حسنِ سلوک کو جوڑا ہے۔"
        },
        {
          "t": "بڑھاپے میں بھی",
          "b": "اگلی آیت میں حکم ہے کہ انہیں «اف» تک نہ کہا جائے اور ان سے نرمی و احترام سے بات کی جائے۔"
        }
      ],
      "meaning": "اور تمہارے رب نے فیصلہ کر دیا ہے کہ اس کے سوا کسی کی عبادت نہ کرو اور والدین کے ساتھ اچھا سلوک کرو۔",
      "reflection": "نرمی اور بھلائی گھر سے شروع ہوتی ہے۔",
      "tags": "#اسلام_کو_جانیں #خاندان #والدین #احترام #قرآن #اقدار"
    },
    "id": {
      "label": "Orang tua",
      "question": "Bagaimana kedudukan orang tua dalam Islam?",
      "reality": "Berbuat baik kepada orang tua adalah salah satu kewajiban yang paling ditekankan dalam Al-Qur'an, tepat setelah beribadah kepada Tuhan.",
      "points": [
        {
          "t": "Kebaikan yang utama",
          "b": "Al-Qur'an menggandengkan perintah berbakti kepada orang tua dengan menyembah Tuhan dalam satu kalimat yang sama."
        },
        {
          "t": "Bahkan di usia senja",
          "b": "Ayat berikutnya berpesan agar tidak mengucapkan kata kasar sekecil apa pun dan berbicara kepada mereka dengan penuh hormat."
        }
      ],
      "meaning": "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia dan hendaklah berbuat baik kepada ibu bapak.",
      "reflection": "Kebaikan dimulai dari rumah.",
      "tags": "#mengenalislam #keluarga #orangtua #hormat #alquran #nilai"
    },
    "de": {
      "label": "Die Eltern",
      "question": "Welchen Stellenwert haben Eltern im Islam?",
      "reality": "Der respektvolle und gütige Umgang mit den Eltern gehört zu den wichtigsten Pflichten im Koran – direkt nach der Anbetung Gottes.",
      "points": [
        {
          "t": "Güte zuerst",
          "b": "Der Koran verbindet den guten Umgang mit den Eltern im selben Satz mit der Anbetung Gottes."
        },
        {
          "t": "Besonders im Alter",
          "b": "Der darauffolgende Vers bittet darum, ihnen nicht einmal ein ungeduldiges „Uff“ zu sagen, sondern freundlich mit ihnen zu sprechen."
        }
      ],
      "meaning": "Und dein Herr hat bestimmt, dass ihr nur Ihn anbetet und zu den Eltern gütig seid.",
      "reflection": "Güte beginnt zu Hause.",
      "tags": "#islamentdecken #familie #eltern #respekt #koran #werte"
    },
    "tr": {
      "label": "Anne ve baba",
      "question": "İslam'da anne ve babanın yeri nedir?",
      "reality": "Anne babaya iyi davranmak, Kur'an'da Allah'a kulluktan hemen sonra en çok vurgulanan sorumluluklardan biridir.",
      "points": [
        {
          "t": "Önce iyilik",
          "b": "Kur'an, anne babaya iyilik etmeyi aynı cümle içinde Allah'a kullukla yan yana zikreder."
        },
        {
          "t": "Yaşlılıklarında bile",
          "b": "Sonraki ayet onlara “öf” bile dememeyi ve onlarla nazik, güzel bir dille konuşmayı öğütler."
        }
      ],
      "meaning": "Rabbin, yalnızca Kendisine kulluk etmenizi ve anne babanıza iyi davranmanızı hükmetti.",
      "reflection": "İyilik ve nezaket evde başlar.",
      "tags": "#islamikessfet #aile #annebaba #saygi #kuran #degerler"
    },
    "it": {
      "label": "I genitori",
      "question": "Che posto hanno i genitori nell'Islam?",
      "reality": "Il buon trattamento dei genitori è uno dei doveri più sottolineati dal Corano, subito dopo l'adorazione di Dio.",
      "points": [
        {
          "t": "La bontà prima di tutto",
          "b": "Il Corano associa il buon trattamento dei genitori all'adorazione di Dio, nella stessa frase."
        },
        {
          "t": "Anche nella vecchiaia",
          "b": "Il versetto successivo chiede di non dire loro nemmeno «uff» e di parlare loro con gentilezza."
        }
      ],
      "meaning": "Il tuo Signore ha decretato che non adoriate altri che Lui e che trattiate con bontà i vostri genitori.",
      "reflection": "La gentilezza comincia in casa.",
      "tags": "#scoprirelislam #famiglia #genitori #rispetto #corano #valori"
    },
    "ja": {
      "label": "両親",
      "question": "イスラームにおいて両親はどのような存在ですか？",
      "reality": "両親に親切に尽くすことは、神への礼拝のすぐ次に位置づけられる、クルアーンで最も強調された務めのひとつです。",
      "points": [
        {
          "t": "何よりも思いやりを",
          "b": "クルアーンは同じ一文の中で、神を崇めることと両親に優しく接することを結びつけています。"
        },
        {
          "t": "年を重ねても",
          "b": "続く節では、両親に対して「うっ」とため息をつくことさえせず、優しい言葉で語りかけるよう求めています。"
        }
      ],
      "meaning": "あなたの主は、かれ以外の何ものにも仕えてはならないこと、そして両親に善く尽くすことを命じられた。",
      "reflection": "思いやりは、家庭から始まります。",
      "tags": "#イスラームを知る #家族 #両親 #敬意 #クルアーン #価値관"
    },
    "ko": {
      "label": "부모님",
      "question": "이슬람에서 부모님은 어떤 의미를 갖나요?",
      "reality": "부모님께 효도하고 잘 대접하는 것은 꾸란에서 하나님을 경배하는 것 바로 다음으로 강조되는 가장 중요한 의무 중 하나입니다.",
      "points": [
        {
          "t": "무엇보다 공경과 친절",
          "b": "꾸란은 같은 문장 안에서 하나님을 경배하는 일과 부모님께 선을 베푸는 일을 나란히 연결합니다."
        },
        {
          "t": "연세가 드셨을 때도",
          "b": "이어지는 구절은 부모님께 ‘휴’ 하고 작은 탄식조차 내뱉지 말고 언제나 다정하고 공손하게 말씀드리라고 당부합니다."
        }
      ],
      "meaning": "네 주님께서 명하셨나니, 오직 그분만을 경배하고 부모님께 선을 베풀라.",
      "reflection": "따뜻한 선함은 가정에서 시작됩니다.",
      "tags": "#이슬람알아보기 #가족 #부모님 #존경 #꾸란 #가치관"
    },
    "fa": {
      "label": "پدر و مادر",
      "question": "جایگاه پدر و مادر در اسلام چیست؟",
      "reality": "نیکی به پدر و مادر یکی از مهم‌ترین سفارش‌های قرآن است، درست پس از پرستش خدا.",
      "points": [
        {
          "t": "نیکی در اولویت",
          "b": "قرآن نیکی به والدین را در یک جمله در کنار پرستش خداوند قرار داده است."
        },
        {
          "t": "حتی در سالمندی",
          "b": "آیه بعدی سفارش می‌کند حتی با یک آه و کلام تند رنجش نشان ندهیم و با احترام با آنان سخن بگوییم."
        }
      ],
      "meaning": "پروردگارت مقرر فرموده است که جز او را نپرستید و به پدر و مادر نیکی کنید.",
      "reflection": "مهربانی از خانه آغاز می‌شود.",
      "tags": "#آشنایی_با_اسلام #خانواده #والدین #احترام #قرآن #ارزشها"
    },
    "ar": {
      "label": "بر الوالدين",
      "question": "ما مكانة الوالدين في الإسلام؟",
      "reality": "الإحسان إلى الوالدين من أعظم الواجبات التي شدّد عليها القرآن، وقد جاء مقروناً بعبادة الله مباشرة.",
      "points": [
        {
          "t": "الإحسان أولاً",
          "b": "قرن القرآن طاعة الله وعبادته بالإحسان إلى الوالدين في جملة واحدة."
        },
        {
          "t": "وخاصة عند الكِبر",
          "b": "توصي الآية التالية بألا نقول لهما حتى كلمة «أف» عند الضجر، وأن نخاطبهما بقول كريم ولطيف."
        }
      ],
      "meaning": "أمر ربك وحكم ألا تعبدوا إلا إياه وحده، وأن تحسنوا إلى الوالدين غاية الإحسان والبر.",
      "reflection": "الخير والبركة يبدآن من داخل البيت.",
      "tags": "#التعريف_بالإسلام #الأسرة #بر_الوالدين #احترام #القرآن #قيم"
    },
    "nl": {
      "label": "Ouders",
      "question": "Welke plaats hebben ouders in de Islam?",
      "reality": "Goed zijn voor je ouders is een van de meest benadrukte plichten in de Koran, direct na het aanbidden van God.",
      "points": [
        {
          "t": "Vriendelijkheid eerst",
          "b": "De Koran verbindt het goed behandelen van ouders in één en dezelfde zin met het aanbidden van God."
        },
        {
          "t": "Ook op hoge leeftijd",
          "b": "Het volgende vers vraagt om zelfs geen ongeduldig «oef» tegen hen te zeggen en vriendelijk met hen te spreken."
        }
      ],
      "meaning": "Jouw Heer heeft bepaald dat jullie niemand anders dan Hem aanbidden en dat jullie goed zijn voor jullie ouders.",
      "reflection": "Goedheid begint thuis.",
      "tags": "#ontdekdeislam #familie #ouders #respect #koran #waarden"
    },
    "sw": {
      "label": "Wazazi",
      "question": "Wazazi wana nafasi gani katika Uislamu?",
      "reality": "Kuwatendea wema wazazi ni mojawapo ya wajibu unaosisitizwa zaidi katika Qur'ani, mara tu baada ya kumwabudu Mungu.",
      "points": [
        {
          "t": "Wema kwanza",
          "b": "Qur'ani inaunganisha kuwafanyia wema wazazi na kumwabudu Mungu katika sentensi moja."
        },
        {
          "t": "Hata uzeeni",
          "b": "Aya inayofuata inaomba tusiwaonyeshe hata dharau ndogo na tuzungumze nao kwa maneno ya heshima."
        }
      ],
      "meaning": "Na Mola wako ameamuru kuwa msimwabudu yeyote ila Yeye, na kuwafanyia wema wazazi wawili.",
      "reflection": "Wema huanzia nyumbani.",
      "tags": "#ujueuislamu #familia #wazazi #heshima #qurani #maadili"
    },
    "ha": {
      "label": "Iyaye",
      "question": "Wane matsayi iyaye suke da shi a Musulunci?",
      "reality": "Kyautata wa iyaye yana ɗaya daga cikin ayyukan da Alƙur'ani ya fi jaddadawa, nan da nan bayan bauta wa Allah.",
      "points": [
        {
          "t": "Kyautatawa da farko",
          "b": "Alƙur'ani yana haɗa kyautata wa iyaye da bauta wa Allah a cikin jimla ɗaya."
        },
        {
          "t": "Har a lokacin tsufa",
          "b": "Aya ta gaba tana roƙon kada a nuna musu ƙosawa ko da kalma ƙarama, a yi magana da su cikin girmamawa."
        }
      ],
      "meaning": "Ubangijinka ya hukunta cewa kada ku bauta wa kowa sai Shi, kuma ku kyautata wa iyaye.",
      "reflection": "Kyautatawa tana farawa ne daga gida.",
      "tags": "#fahimtarmusulunci #iyali #iyaye #girmamawa #alqurani #darajoji"
    },
    "pl": {
      "label": "Rodzice",
      "question": "Jakie miejsce zajmują rodzice w islamie?",
      "reality": "Dobre traktowanie rodziców to jeden z najbardziej podkreślanych obowiązków w Koranie, tuż po oddawaniu czci Bogu.",
      "points": [
        {
          "t": "Dobroć na pierwszym miejscu",
          "b": "Koran łączy okazywanie dobroci rodzicom z oddawaniem czci Bogu w tym samym zdaniu."
        },
        {
          "t": "Nawet w starości",
          "b": "Kolejny werset prosi, by nie okazywać im zniecierpliwienia nawet westchnieniem i mówić do nich z szacunkiem."
        }
      ],
      "meaning": "Twój Pan nakazał, abyście nie czcili nikogo oprócz Niego i okazywali dobroć rodzicom.",
      "reflection": "Życzliwość zaczyna się w domu.",
      "tags": "#poznajislam #rodzina #rodzice #szacunek #koran #wartosci"
    },
    "uk": {
      "label": "Батьки",
      "question": "Яке місце посідають батьки в Ісламі?",
      "reality": "Добре ставлення до батьків — один із найважливіших обов'язків у Корані, одразу після поклоніння Богові.",
      "points": [
        {
          "t": "Доброта передусім",
          "b": "Коран поєднує добре ставлення до батьків із поклонінням Богові в одному реченні."
        },
        {
          "t": "Навіть у старості",
          "b": "Наступний аят просить не виявляти до них нетерпіння навіть зітханням і говорити з ними з повагою."
        }
      ],
      "meaning": "Твій Господь наказав вам поклонятися лише Йому та виявляти доброту до батьків.",
      "reflection": "Доброта починається вдома.",
      "tags": "#пізнатиіслам #родина #батьки #повага #коран #цінності"
    },
    "vi": {
      "label": "Cha mẹ",
      "question": "Cha mẹ có vị trí như thế nào trong Hồi giáo?",
      "reality": "Hiếu thảo và đối xử tốt với cha mẹ là một trong những bổn phận được nhấn mạnh nhất trong Kinh Qur'an, chỉ đứng ngay sau việc thờ phụng Thượng đế.",
      "points": [
        {
          "t": "Lòng hiếu thảo đặt lên hàng đầu",
          "b": "Kinh Qur'an gắn liền việc đối xử tốt với cha mẹ với việc thờ phụng Thượng đế trong cùng một câu văn."
        },
        {
          "t": "Ngay cả khi cha mẹ tuổi cao",
          "b": "Câu kinh tiếp theo căn dặn đừng thốt ra với cha mẹ dù chỉ một tiếng thở dài bực bội, và hãy luôn thưa gửi với cha mẹ bằng lời lẽ dịu dàng, kính trọng."
        }
      ],
      "meaning": "Chúa của ngươi đã truyền dạy rằng các ngươi chỉ thờ phụng một mình Ngài, và phải hiếu thảo, đối xử tốt với cha mẹ.",
      "reflection": "Lòng nhân ái bắt đầu từ chính mái ấm gia đình.",
      "tags": "#timhieuhoigiao #giadinh #chame #tontrong #quran #giatri"
    },
    "th": {
      "label": "พ่อแม่",
      "question": "พ่อแม่มีสถานะอย่างไรในศาสนาอิสลาม?",
      "reality": "การทำความดีและดูแลพ่อแม่เป็นหนึ่งในหน้าที่ที่ถูกเน้นย้ำมากที่สุดในอัลกุรอาน โดยอยู่ในลำดับถัดจากการเคารพภักดีต่อพระเจ้าทันที",
      "points": [
        {
          "t": "ความเมตตากตัญญูมาเป็นอันดับแรก",
          "b": "อัลกุรอานเชื่อมโยงการปฏิบัติต่อพ่อแม่อย่างดีเข้ากับการเคารพภักดีต่อพระเจ้าไว้ในประโยคเดียวกัน"
        },
        {
          "t": "แม้ในยามที่ท่านชราภาพ",
          "b": "โองการถัดไปสอนไม่ให้พูดกับท่านแม้แต่คำแสดงความรำคาญ และให้พูดคุยกับท่านด้วยถ้อยคำที่สุภาพอ่อนโยน"
        }
      ],
      "meaning": "พระเจ้าของเจ้าได้ทรงบัญชาว่า พวกเจ้าอย่าเคารพภักดีผู้ใดนอกจากพระองค์ และจงทำความดีต่อบิดามารดาทั้งสอง",
      "reflection": "ความเมตตาและความอ่อนโยนเริ่มต้นที่บ้าน",
      "tags": "#รู้จักอิสลาม #ครอบครัว #พ่อแม่ #ความกตัญญู #อัลกุรอาน #คุณค่า"
    },
    "ms": {
      "label": "Ibu bapa",
      "question": "Apakah kedudukan ibu bapa dalam Islam?",
      "reality": "Berbuat baik kepada ibu bapa ialah antara kewajipan paling utama dalam Al-Quran, sejurus selepas menyembah Tuhan.",
      "points": [
        {
          "t": "Kebaikan diutamakan",
          "b": "Al-Quran menggandingkan berbuat baik kepada ibu bapa dengan beribadah kepada Tuhan dalam satu ayat yang sama."
        },
        {
          "t": "Walaupun pada usia tua",
          "b": "Ayat seterusnya berpesan agar tidak mengeluh dengan perkataan “ah” sekalipun dan bertutur dengan penuh kelembutan."
        }
      ],
      "meaning": "Dan Tuhanmu telah memerintahkan supaya kamu tidak menyembah selain-Nya dan hendaklah kamu berbuat baik kepada ibu bapa.",
      "reflection": "Budi pekerti bermula dari rumah.",
      "tags": "#mengenaliislam #keluarga #ibubapa #hormat #alquran #nilai"
    },
    "tl": {
      "label": "Mga magulang",
      "question": "Ano ang katayuan ng mga magulang sa Islam?",
      "reality": "Ang mabuting pakikitungo sa mga magulang ay isa sa mga pinakadiinang tungkulin sa Quran, kasunod agad ng pagsamba sa Diyos.",
      "points": [
        {
          "t": "Kabutihan muna",
          "b": "Pinagdugtong ng Quran ang kabutihan sa magulang at pagsamba sa Diyos sa iisang pangungusap."
        },
        {
          "t": "Maging sa pagtanda",
          "b": "Hinihiling ng kasunod na talata na huwag magpakita ng pagkayamot kahit sa salita at kausapin sila nang may paggalang."
        }
      ],
      "meaning": "Ipinag-utos ng iyong Panginoon na huwag kayong sumamba maliban sa Kanya, at maging mabuti sa inyong mga magulang.",
      "reflection": "Nagsisimula sa tahanan ang kabutihan.",
      "tags": "#tuklasinangislam #pamilya #magulang #paggalang #quran #pagpapahalaga"
    }
  }
};
  Object.assign(T.ui, UI);
  T.topics.forEach((topic) => {
    const extra = TOPICS_I18N[topic.id];
    if (extra) Object.assign(topic.i18n, extra);
  });
})();
