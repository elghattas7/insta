(async () => {
  const DATA = window.STUDIO_DATA;
  const LOCALES = window.STUDIO_LOCALES;
  const STORAGE_KEY = "noorstudio_state_v2";
  const DRAFTS_KEY = "noorstudio_drafts_v1";
  const TOPICS = window.STUDIO_TOPICS || { ui: {}, topics: [] };
  const FREE_TOPIC_ID = "__free__";

  // t(clé française, variables) : traduction de l'interface (voir i18n.js) ; sans i18n.js, on garde le français
  const t = (key, vars) =>
    window.NoorI18n ? window.NoorI18n.t(key, vars) : String(key).replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] !== undefined ? vars[k] : ""));

  const uiT = t;

  // Hashtags : Instagram a annoncé une limite de 5 (déc. 2025) ; sa documentation officielle indique encore 30
  const HASHTAG_RECOMMENDED = 5;
  const HASHTAG_DOC_MAX = 30;
  const DEFAULT_PRIORITY_LANGS = ["fr", "en", "ar", "es", "pt", "id", "tr", "ur", "ru", "de"];

  const FORMATS = {
    portrait: { width: 1080, height: 1350, label: "1080 × 1350 px · Portrait 4:5" },
    square: { width: 1080, height: 1080, label: "1080 × 1080 px · Carré 1:1" },
    story: { width: 1080, height: 1920, label: "1080 × 1920 px · Story / Cover Reel 9:16" },
  };

  const FALLBACK_META = {
    code: "fr",
    name: "Français",
    dir: "ltr",
    fontFamily: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  };
  const LATIN_FONT = FALLBACK_META.fontFamily;
  const PLAYFAIR = '"Playfair Display", Georgia, serif';
  const ARABIC_FONT = '"Amiri", "Traditional Arabic", serif';

  // Toutes les langues de byenah-languages.js (repli : les langues qui ont du contenu)
  const LANGUAGES =
    LOCALES.languages && LOCALES.languages.length
      ? LOCALES.languages
      : Object.keys(LOCALES.byLang).map((code) => ({ ...FALLBACK_META, code, name: code }));

  const DAYS_ORDER = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  // Les semaines types contiennent 4 posts max, placés Lun / Mer / Ven / Dim
  const SAMPLE_WEEK_DAY_SLOTS = [0, 2, 4, 6];

  function getLangMeta(code) {
    return LANGUAGES.find((l) => l.code === code) || LANGUAGES.find((l) => l.code === "fr") || FALLBACK_META;
  }

  // true si des modèles/scripts traduits existent pour cette langue
  function hasLocale(code) {
    return LOCALES.available.includes(code);
  }

  function getLangData(code) {
    return LOCALES.byLang[code] || LOCALES.byLang.fr;
  }

  // Sens d'écriture du contenu *prêt à l'emploi* : sans traduction, les modèles sont en français
  function getContentDir(code) {
    return hasLocale(code) ? getLangMeta(code).dir || "ltr" : "ltr";
  }

  // Semaine type : jours normalisés (noms identiques à ceux du sélecteur) pour que le tri fonctionne
  function buildSampleWeek(code, idPrefix) {
    return JSON.parse(JSON.stringify(getLangData(code).sampleWeek)).map((item, idx) => ({
      ...item,
      day: DAYS_ORDER[SAMPLE_WEEK_DAY_SLOTS[idx]] || item.day,
      id: `${idPrefix}-${idx}`,
    }));
  }

  function defaultState() {
    const frData = getLangData("fr");
    return {
      contentLang: "fr",
      handle: "@decouvrir.lislam",
      format: "portrait",
      theme: "emerald",
      showSlideNumber: true,
      showDecor: true,
      activeSlideIndex: 0,
      slides: JSON.parse(JSON.stringify(frData.presets[0].slides)),
      checklistDone: {},
      planner: buildSampleWeek("fr", "init"),
      caption: { hook: "", body: "", ctaIdx: "", hashIdx: "", final: "" },
      uiLang: null,
      logo: null,
      reviews: {},
      priority: null,
      generatedTags: "",
      generator: {
        topicId: TOPICS.topics.length ? TOPICS.topics[0].id : FREE_TOPIC_ID,
        angle: "myth",
        free: { topic: "", myth: "", message: "", arabic: "", source: "" },
      },
    };
  }

  const asString = (v, max = 4000) => (typeof v === "string" ? v.slice(0, max) : "");

  function sanitizeLogo(l) {
    if (!l || typeof l !== "object" || typeof l.dataUrl !== "string") return null;
    if (!/^data:image\/(png|jpeg|webp);base64,/.test(l.dataUrl) || l.dataUrl.length > 450000) return null;
    return {
      dataUrl: l.dataUrl,
      show: l.show !== false,
      pos: ["tl", "tr", "bc"].includes(l.pos) ? l.pos : "tl",
      size: Math.min(140, Math.max(24, Number(l.size) || 56)),
      opacity: Math.min(1, Math.max(0.2, Number(l.opacity) || 0.9)),
    };
  }

  // reviews[codeLangue] = { by: "relecteur", date: "AAAA-MM-JJ" } : traduction relue par un locuteur natif
  function sanitizeReviews(r) {
    const out = {};
    if (!r || typeof r !== "object") return out;
    Object.keys(r)
      .slice(0, 300)
      .forEach((code) => {
        const e = r[code];
        if (/^[a-z]{2,4}$/.test(code) && e && typeof e === "object") {
          out[code] = { by: asString(e.by, 80), date: asString(e.date, 20) };
        }
      });
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        contentLang: LANGUAGES.some((l) => l.code === parsed.contentLang) ? parsed.contentLang : "fr",
        slides: Array.isArray(parsed.slides) && parsed.slides.length ? parsed.slides : base.slides,
        planner: Array.isArray(parsed.planner) ? parsed.planner : base.planner,
        checklistDone: parsed.checklistDone || {},
        caption: {
          hook: asString(parsed.caption && parsed.caption.hook),
          body: asString(parsed.caption && parsed.caption.body),
          ctaIdx: asString(parsed.caption && parsed.caption.ctaIdx, 10),
          hashIdx: asString(parsed.caption && parsed.caption.hashIdx, 10),
          final: asString(parsed.caption && parsed.caption.final, 10000),
        },
        generatedTags: asString(parsed.generatedTags, 600),
        uiLang: ["fr", "en", "ar"].includes(parsed.uiLang) ? parsed.uiLang : null,
        logo: sanitizeLogo(parsed.logo),
        reviews: sanitizeReviews(parsed.reviews),
        priority: Array.isArray(parsed.priority) ? parsed.priority.filter((c) => typeof c === "string").slice(0, 200) : null,
        generator: {
          topicId: asString(parsed.generator && parsed.generator.topicId, 60) || base.generator.topicId,
          angle: ["myth", "qa", "verse"].includes(parsed.generator && parsed.generator.angle)
            ? parsed.generator.angle
            : "myth",
          free: {
            topic: asString(parsed.generator && parsed.generator.free && parsed.generator.free.topic, 200),
            myth: asString(parsed.generator && parsed.generator.free && parsed.generator.free.myth, 400),
            message: asString(parsed.generator && parsed.generator.free && parsed.generator.free.message, 1200),
            arabic: asString(parsed.generator && parsed.generator.free && parsed.generator.free.arabic, 1200),
            source: asString(parsed.generator && parsed.generator.free && parsed.generator.free.source, 300),
          },
        },
      };
    } catch {
      return defaultState();
    }
  }

  const state = loadState();
  // Le français est chargé au démarrage (repli) ; la langue sauvegardée et le texte coranique (si importé) sont chargés avant le premier affichage
  await Promise.all([
    LOCALES.load(state.contentLang),
    window.QuranText ? window.QuranText.load() : Promise.resolve(false),
  ]);
  if (LOCALES.available.includes(state.contentLang) && !LOCALES.byLang[state.contentLang]) state.contentLang = "fr";

  // Langue de l'interface (français par défaut ; anglais / arabe si le navigateur le demande ou si l'utilisateur le choisit)
  function detectUiLang() {
    const l = String(navigator.language || "fr").slice(0, 2).toLowerCase();
    return ["fr", "en", "ar"].includes(l) ? l : "fr";
  }
  if (window.NoorI18n) window.NoorI18n.setLang(state.uiLang || detectUiLang());

  let storageOk = true;
  let storageWarned = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageOk = true;
    } catch {
      storageOk = false;
      if (!storageWarned) {
        storageWarned = true;
        showToast("⚠ Sauvegarde automatique impossible (stockage plein ou bloqué). Pensez à exporter vos données.");
      }
    }
  }

  // ==================== DOM ELEMENTS ====================
  const $ = (id) => document.getElementById(id);

  const toastEl = $("toast");
  let toastTimer = null;
  function askConfirm(msg) {
    return window.confirm(t(msg));
  }

  function showToast(msg) {
    toastEl.textContent = t(msg);
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
  }

  // ==================== NAVIGATION TABS ====================
  const navTabs = [...document.querySelectorAll(".nav-tab")];
  const tabPanels = [...document.querySelectorAll(".tab-panel")];
  const navEl = document.querySelector(".main-nav");
  navEl.setAttribute("role", "tablist");

  navTabs.forEach((btn) => {
    btn.setAttribute("role", "tab");
    btn.id = `tabbtn-${btn.dataset.tab}`;
    btn.setAttribute("aria-controls", `tab-${btn.dataset.tab}`);
  });
  tabPanels.forEach((panel) => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", `tabbtn-${panel.id.replace("tab-", "")}`);
  });

  function switchTab(tabName, moveFocus = false) {
    navTabs.forEach((btn) => {
      const on = btn.dataset.tab === tabName;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
      if (on && moveFocus) btn.focus();
    });
    tabPanels.forEach((panel) => panel.classList.toggle("active", panel.id === `tab-${tabName}`));
  }

  navTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    // Flèches / Début / Fin : navigation clavier entre onglets (inversée en lecture droite-à-gauche)
    btn.addEventListener("keydown", (e) => {
      const rtl = document.documentElement.dir === "rtl";
      const idx = navTabs.indexOf(btn);
      let next = null;
      if (e.key === "ArrowRight") next = rtl ? idx - 1 : idx + 1;
      else if (e.key === "ArrowLeft") next = rtl ? idx + 1 : idx - 1;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = navTabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      next = (next + navTabs.length) % navTabs.length;
      switchTab(navTabs[next].dataset.tab, true);
    });
  });
  switchTab(document.querySelector(".nav-tab.active").dataset.tab);

  // ---- Fenêtres modales : focus piégé, arrière-plan inerte, Échap, retour du focus
  function setBackgroundInert(on) {
    document.querySelectorAll(".topbar, .workspace").forEach((node) => {
      node.inert = on;
    });
  }

  function openModalEl(modal, focusTarget) {
    modal._returnFocus = document.activeElement;
    modal.classList.remove("hidden");
    setBackgroundInert(true);
    const target = focusTarget || modal.querySelector("input, select, textarea, button");
    if (target) target.focus();
  }

  function closeModalEl(modal) {
    modal.classList.add("hidden");
    if (!document.querySelector(".modal:not(.hidden)")) setBackgroundInert(false);
    const back = modal._returnFocus;
    if (back && back.isConnected && back.focus) back.focus();
  }

  document.addEventListener("keydown", (e) => {
    const modal = document.querySelector(".modal:not(.hidden)");
    if (!modal) return;
    if (e.key === "Escape") {
      const closer = modal.querySelector("[data-modal-close]");
      if (closer) closer.click();
      return;
    }
    if (e.key !== "Tab") return;
    const focusable = [
      ...modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary'
      ),
    ].filter((node) => node.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // ==================== SÉLECTEUR DE LANGUE (133 LANGUES BYENAH) ====================
  const langSelect = $("content-lang-select");

  function priorityLangs() {
    return state.priority || DEFAULT_PRIORITY_LANGS;
  }

  function isPriority(code) {
    return priorityLangs().includes(code);
  }

  function addLangGroup(label, langs) {
    if (!langs.length) return;
    const group = document.createElement("optgroup");
    group.label = label;
    langs.forEach((lang) => {
      const opt = document.createElement("option");
      opt.value = lang.code;
      opt.textContent = lang.name + (isReviewed(lang.code) ? " ✓" : "");
      group.appendChild(opt);
    });
    langSelect.appendChild(group);
  }

  function rebuildLangSelect() {
    langSelect.innerHTML = "";
    const prio = priorityLangs()
      .map((code) => LANGUAGES.find((l) => l.code === code))
      .filter(Boolean);
    const prioCodes = new Set(prio.map((l) => l.code));
    const rest = LANGUAGES.filter((l) => !prioCodes.has(l.code));
    const withContent = rest.filter((l) => hasLocale(l.code));
    const withoutContent = rest.filter((l) => !hasLocale(l.code));
    addLangGroup(t("★ Prioritaires ({n})", { n: prio.length }), prio);
    addLangGroup(t("Contenu prêt à l'emploi ({n})", { n: withContent.length }), withContent);
    addLangGroup(t("Saisie libre · modèles en français ({n})", { n: withoutContent.length }), withoutContent);
    langSelect.value = state.contentLang;
  }

  // Pastille de statut (relue / à relire / modèles en français) + lien Byenah de la langue
  function updateLangStatus() {
    const meta = getLangMeta(state.contentLang);
    const chip = $("lang-status-chip");
    chip.className = "lang-chip";
    if (!hasLocale(state.contentLang)) {
      chip.textContent = t("ℹ Modèles en français");
      chip.title = t("Pas de contenu traduit pour cette langue : les modèles s'affichent en français.");
    } else if (isReviewed(state.contentLang)) {
      chip.classList.add("reviewed");
      chip.textContent = t("✓ Relue");
      chip.title = t("Traduction relue par un locuteur natif.");
    } else {
      chip.classList.add("unreviewed");
      chip.textContent = t("⚠ À relire");
      chip.title = t("Traduction pas encore relue par un locuteur natif.");
    }
    const link = $("byenah-link");
    link.href = meta.byenahUrl || `https://byenah.com/${meta.code}`;
    link.textContent = `↗ byenah.com/${meta.code}`;
  }

  rebuildLangSelect();

  // true si les slides actuelles ne correspondent à aucun modèle/script fourni (donc modifiées par l'utilisateur)
  function slidesAreCustomized(slides) {
    const current = JSON.stringify(slides);
    return !Object.values(LOCALES.byLang).some(
      (d) =>
        d.presets.some((p) => JSON.stringify(p.slides) === current) ||
        d.scripts.some((sc) => JSON.stringify(sc.carouselSlides) === current)
    );
  }

  langSelect.addEventListener("change", async () => {
    const code = langSelect.value;
    const meta = getLangMeta(code);

    // Charge le fichier de la langue à la demande (locales/<code>.js)
    if (hasLocale(code) && !LOCALES.byLang[code]) {
      const loaded = await LOCALES.load(code);
      if (!loaded) {
        langSelect.value = state.contentLang;
        showToast(t("Impossible de charger cette langue (connexion ?). Réessayez."));
        return;
      }
    }

    let replaceSlides = true;
    if (slidesAreCustomized(state.slides)) {
      replaceSlides = askConfirm(
        t("Vos slides ont été modifiées.\n\nLes remplacer par le modèle « {name} » ?\n\n(Annuler : vos slides sont conservées, seule la langue d'écriture change.)", { name: meta.name })
      );
    }

    pushHistory();
    state.contentLang = code;
    if (replaceSlides) {
      resetChecklist();
      state.slides = JSON.parse(JSON.stringify(getLangData(code).presets[0].slides));
      state.activeSlideIndex = 0;
    }
    saveState();

    populateLocalizedDropdowns();
    saveCaptionState();
    syncControlsFromState();
    renderCanvas();
    renderScripts();
    applyContentFonts();
    renderGenerator();
    updateLangStatus();
    renderExportGate();
    ensureCanvasFonts();

    showToast(
      hasLocale(code)
        ? t("Contenu basculé en : {name}", { name: meta.name })
        : t("{name} : modèles affichés en français. Saisissez votre texte, il sera rendu avec la bonne écriture.", { name: meta.name })
    );
  });

  // ==================== GLOBAL HANDLE ====================
  const handleInput = $("global-handle");
  handleInput.value = state.handle;
  handleInput.addEventListener("input", () => {
    state.handle = handleInput.value.trim() || "@decouvrir.lislam";
    saveState();
    renderCanvas();
  });

  // ==================== 1. STUDIO VISUEL (CANVAS) ====================
  const canvas = $("studio-canvas");
  const ctx = canvas.getContext("2d");

  const versePresetSelect = $("verse-preset-select");
  const formatSelect = $("canvas-format");
  const themeSelect = $("canvas-theme");
  const layoutSelect = $("slide-layout");
  const showNumberCheckbox = $("show-slide-number");
  const showDecorCheckbox = $("show-decor");

  const badgeInput = $("slide-badge");
  const arabicInput = $("slide-arabic");
  const titleInput = $("slide-title");
  const bodyInput = $("slide-body");
  const sourceInput = $("slide-source");

  const slidePillsEl = $("slide-pills");
  const dimLabel = $("canvas-dimensions-label");
  const slideCounterText = $("slide-counter-text");

  function populatePresetsDropdown() {
    const langData = getLangData(state.contentLang);
    versePresetSelect.innerHTML = `<option value="">✨ Charger un contenu prêt…</option>`;
    langData.presets.forEach((preset) => {
      const opt = document.createElement("option");
      opt.value = preset.id;
      opt.textContent = preset.label;
      versePresetSelect.appendChild(opt);
    });
  }

  function currentSlide() {
    if (state.activeSlideIndex >= state.slides.length) {
      state.activeSlideIndex = Math.max(0, state.slides.length - 1);
    }
    return state.slides[state.activeSlideIndex];
  }

  function syncControlsFromState() {
    const slide = currentSlide();
    formatSelect.value = state.format;
    themeSelect.value = state.theme;
    showNumberCheckbox.checked = state.showSlideNumber;
    showDecorCheckbox.checked = state.showDecor;

    layoutSelect.value = slide.layout || "verse";
    badgeInput.value = slide.badge || "";
    arabicInput.value = slide.arabic || "";
    titleInput.value = slide.title || "";
    bodyInput.value = slide.body || "";
    sourceInput.value = slide.source || "";

    const fmt = FORMATS[state.format] || FORMATS.portrait;
    dimLabel.textContent = t("{label} · PNG sans perte", { label: t(fmt.label) });
    slideCounterText.textContent = t("Slide {n} sur {total}", { n: state.activeSlideIndex + 1, total: state.slides.length });

    syncExtendedControls(slide);
    renderSlidePills();
  }

  function renderSlidePills() {
    slidePillsEl.innerHTML = "";
    state.slides.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slide-pill" + (idx === state.activeSlideIndex ? " active" : "");
      btn.textContent = t("Slide {n}", { n: idx + 1 });
      btn.addEventListener("click", () => {
        state.activeSlideIndex = idx;
        saveState();
        syncControlsFromState();
        renderCanvas();
      });
      slidePillsEl.appendChild(btn);
    });
  }

  function drawEightPointStar(c, cx, cy, rOuter, rInner, color, alpha) {
    c.save();
    c.translate(cx, cy);
    c.strokeStyle = color;
    c.globalAlpha = alpha;
    c.lineWidth = 2;
    c.beginPath();
    const spikes = 8;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const angle = (i * Math.PI) / spikes;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.closePath();
    c.stroke();
    c.restore();
  }

  function drawRoundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  // Retour à la ligne multilingue (gère espaces insécables FR et textes sans espaces comme le chinois)
  function wrapLines(c, text, maxWidth) {
    if (!text) return [];
    const paragraphs = text.split("\n");
    const lines = [];

    paragraphs.forEach((para) => {
      const trimmed = para
        .trim()
        .replace(/«\s+/g, "«\u00A0")
        .replace(/\s+([»!?:;])/g, "\u00A0$1");
      if (!trimmed) {
        lines.push("");
        return;
      }

      const words = trimmed.split(/ +/);
      let line = "";

      words.forEach((word) => {
        // Si un mot unique (ex. phrase chinoise sans espace) dépasse maxWidth, découper caractère par caractère
        if (c.measureText(word).width > maxWidth) {
          if (line) {
            lines.push(line);
            line = "";
          }
          let chunk = "";
          for (const ch of word) {
            const testChunk = chunk + ch;
            if (c.measureText(testChunk).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk = testChunk;
            }
          }
          line = chunk;
          return;
        }

        const test = line ? `${line} ${word}` : word;
        if (c.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      });

      if (line) lines.push(line);
    });
    return lines;
  }

  const RTL_CHAR = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;

  // Sens d'écriture d'un texte d'après sa première lettre (équivalent de dir="auto")
  function detectDir(text, fallback = "ltr") {
    for (const ch of text) {
      if (RTL_CHAR.test(ch)) return "rtl";
      if (/\p{L}/u.test(ch)) return "ltr";
    }
    return fallback;
  }

  // Écritures qui demandent plus d'interligne (nastaliq, birman, khmer, thaï, scripts indiens du sud…)
  const TALL_SCRIPT_LANGS = new Set(["ur", "brh", "my", "km", "lo", "th", "si", "ml", "kn", "te", "ta", "or"]);

  // Logo / filigrane (image chargée une fois puis réutilisée à chaque rendu)
  let logoImage = null;
  function setLogoImage(dataUrl) {
    if (!dataUrl) {
      logoImage = null;
      return;
    }
    const img = new Image();
    img.onload = () => renderCanvas();
    img.src = dataUrl;
    logoImage = img;
  }

  const clampNum = (v, min, max, fallback) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  };

  // Dessine une slide sur le canvas `target` (le canvas d'aperçu par défaut, ou un canvas hors écran pour les exports)
  function renderSlideToCanvas(slide, slideIndex, totalSlides, target = canvas) {
    const ctx = target.getContext("2d");
    const fmt = FORMATS[state.format] || FORMATS.portrait;
    const theme = DATA.themes[state.theme] || DATA.themes.emerald;
    const langMeta = getLangMeta(state.contentLang);
    const langData = getLangData(state.contentLang);

    // Police : Plus Jakarta Sans pour le latin, la police de la langue pour le reste
    const isLatinLang = langMeta.fontFamily === LATIN_FONT;
    const uiFont = isLatinLang ? LATIN_FONT : `"Plus Jakarta Sans", ${langMeta.fontFamily}`;
    const titleFont = isLatinLang ? PLAYFAIR : uiFont;
    const fallbackDir = getContentDir(state.contentLang);

    if (target.width !== fmt.width || target.height !== fmt.height) {
      target.width = fmt.width;
      target.height = fmt.height;
    }

    const W = fmt.width;
    const H = fmt.height;
    const pad = 88;
    const contentWidth = W - pad * 2 - 60;
    const centerX = W / 2;
    const leftEdge = pad + 30;
    const rightEdge = W - pad - 30;

    // 1. Fond dégradé
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 2. Décor géométrique subtil
    if (state.showDecor) {
      drawEightPointStar(ctx, W - 90, 110, 140, 82, theme.border, 0.14);
      drawEightPointStar(ctx, 90, H - 110, 155, 90, theme.border, 0.12);

      ctx.save();
      ctx.strokeStyle = theme.border;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 28);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Mesure des blocs de texte (avec réduction automatique si le contenu déborde)
    const isStory = state.format === "story";
    const isCover = slide.layout === "cover";
    const isMyth = slide.layout === "myth";
    const isQuote = slide.layout === "quote";
    const isList = slide.layout === "list";
    const align = slide.align === "start" || slide.align === "center" ? slide.align : isList ? "start" : "center";
    const userScale = clampNum(slide.fontScale, 0.6, 1.4, 1);

    const base = {
      title: (isCover ? (isStory ? 62 : 54) : isStory ? 52 : 46) * (isQuote ? 1.12 : 1) * userScale,
      body: (isStory ? 36 : 32) * (isQuote ? 0.88 : 1) * userScale,
      arabic: (isStory ? 52 : 46) * userScale,
      label: 22,
      source: 23,
    };
    const bodyLineRatio =
      state.contentLang === "ur" || state.contentLang === "brh" ? 1.9 : TALL_SCRIPT_LANGS.has(state.contentLang) ? 1.7 : 1.5;

    const badgeText = (slide.badge || "").trim();
    const arabicText = (slide.arabic || "").trim();
    const titleText = (slide.title || "").trim();
    let bodyText = (slide.body || "").trim();
    if (isList) {
      bodyText = bodyText
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => `•\u00A0${l}`)
        .join("\n");
    }
    const sourceText = (slide.source || "").trim();

    const measure = (scale) => {
      const sz = {
        title: Math.round(base.title * scale),
        body: Math.round(base.body * scale),
        arabic: Math.round(base.arabic * scale),
        label: Math.max(16, Math.round(base.label * scale)),
        source: Math.max(16, Math.round(base.source * scale)),
      };
      const lh = {
        arabic: sz.arabic * 1.65,
        title: sz.title * 1.32,
        body: sz.body * bodyLineRatio,
        source: sz.source * 1.4,
      };

      ctx.font = `700 ${sz.arabic}px ${ARABIC_FONT}`;
      const arabicLines = arabicText ? wrapLines(ctx, arabicText, contentWidth) : [];
      ctx.font = `700 ${sz.title}px ${titleFont}`;
      const titleLines = titleText ? wrapLines(ctx, titleText, contentWidth) : [];
      ctx.font = `400 ${sz.body}px ${uiFont}`;
      const bodyLines = bodyText ? wrapLines(ctx, bodyText, contentWidth) : [];
      ctx.font = `600 ${sz.source}px ${uiFont}`;
      const sourceLines = sourceText ? wrapLines(ctx, sourceText, contentWidth) : [];

      let height = 0;
      if (badgeText) height += 50 + 38;
      if (isQuote) height += 120;
      if (arabicLines.length) height += arabicLines.length * lh.arabic + 26;
      if (isMyth) height += 38;
      if (titleLines.length) height += titleLines.length * lh.title + 26;
      if (isMyth && bodyLines.length) height += 42;
      else if (titleLines.length && bodyLines.length) height += 14;
      if (bodyLines.length) {
        height += bodyLines.reduce((acc, l) => acc + (l === "" ? lh.body * 0.55 : lh.body), 0) + 24;
      }
      if (sourceLines.length) height += sourceLines.length * lh.source;

      return { sz, lh, arabicLines, titleLines, bodyLines, sourceLines, height };
    };

    const topSafe = isStory ? 180 : 110;
    const bottomSafe = isStory ? 180 : 120;
    const availableH = H - topSafe - bottomSafe;
    const maxContentH = availableH - 60;

    let scale = 1;
    let layout = measure(scale);
    while (layout.height > maxContentH && scale > 0.55) {
      scale = Math.round((scale - 0.05) * 100) / 100;
      layout = measure(scale);
    }

    const { sz, lh, arabicLines, titleLines, bodyLines, sourceLines } = layout;
    let y = topSafe + Math.max(0, (availableH - layout.height) / 2);

    // Carte d'arrière-plan douce
    const cardTop = Math.max(84, y - 46);
    const cardBottom = Math.min(H - 100, y + layout.height + 46);
    ctx.save();
    ctx.fillStyle = theme.cardBg;
    drawRoundedRect(ctx, pad - 24, cardTop, W - (pad - 24) * 2, Math.max(0, cardBottom - cardTop), 28);
    ctx.fill();
    ctx.restore();

    // Texte aligné au centre ou au début de ligne (gauche en LTR, droite en RTL)
    const drawAt = (text, yy, font, color, dir, forceCenter = false) => {
      ctx.save();
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textBaseline = "top";
      ctx.direction = dir;
      if (align === "start" && !forceCenter) {
        ctx.textAlign = "start";
        ctx.fillText(text, dir === "rtl" ? rightEdge : leftEdge, yy);
      } else {
        ctx.textAlign = "center";
        ctx.fillText(text, centerX, yy);
      }
      ctx.restore();
    };

    // Badge haut (la police se réduit si l'étiquette est trop longue)
    if (badgeText) {
      let badgeSize = sz.label;
      ctx.font = `700 ${badgeSize}px ${uiFont}`;
      while (badgeSize > 14 && ctx.measureText(badgeText).width > contentWidth - 56) {
        badgeSize -= 1;
        ctx.font = `700 ${badgeSize}px ${uiFont}`;
      }
      const bw = Math.min(contentWidth, ctx.measureText(badgeText).width + 56);
      const bh = 50;
      ctx.save();
      ctx.direction = detectDir(badgeText, fallbackDir);
      ctx.fillStyle = theme.badgeBg;
      drawRoundedRect(ctx, centerX - bw / 2, y, bw, bh, 25);
      ctx.fill();
      ctx.font = `700 ${badgeSize}px ${uiFont}`;
      ctx.fillStyle = theme.badgeText;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeText, centerX, y + bh / 2 + 1);
      ctx.restore();
      y += bh + 38;
    }

    // Guillemet décoratif (modèle Citation)
    if (isQuote) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      drawAt("\u201C", y - 30, `700 170px ${PLAYFAIR}`, theme.accent, "ltr");
      ctx.restore();
      y += 120;
    }

    // Texte arabe (toujours centré)
    if (arabicLines.length) {
      const arabicDir = detectDir(arabicText, "rtl");
      arabicLines.forEach((line) => {
        drawAt(line, y, `700 ${sz.arabic}px ${ARABIC_FONT}`, theme.arabic, arabicDir, true);
        y += lh.arabic;
      });
      y += 26;
    }

    // Étiquette Mythe
    if (isMyth) {
      const header = langData.canvas.mythHeader;
      drawAt(header, y, `700 ${sz.label}px ${uiFont}`, theme.accent, detectDir(header, fallbackDir));
      y += 38;
    }

    // Titre principal
    if (titleLines.length) {
      const titleDir = detectDir(titleText, fallbackDir);
      titleLines.forEach((line) => {
        drawAt(line, y, `700 ${sz.title}px ${titleFont}`, theme.title, titleDir);
        y += lh.title;
      });
      y += 26;
    }

    // Séparateur / Étiquette Réalité
    if (isMyth && bodyLines.length) {
      const header = langData.canvas.realityHeader;
      drawAt(header, y, `700 ${sz.label}px ${uiFont}`, theme.badgeText, detectDir(header, fallbackDir));
      y += 42;
    } else if (titleLines.length && bodyLines.length) {
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (align === "start") {
        const rtl = detectDir(titleText, fallbackDir) === "rtl";
        const x0 = rtl ? rightEdge : leftEdge;
        ctx.moveTo(x0, y - 10);
        ctx.lineTo(rtl ? x0 - 110 : x0 + 110, y - 10);
      } else {
        ctx.moveTo(centerX - 55, y - 10);
        ctx.lineTo(centerX + 55, y - 10);
      }
      ctx.stroke();
      ctx.restore();
      y += 14;
    }

    // Corps du texte
    if (bodyLines.length) {
      const bodyDir = detectDir(bodyText, fallbackDir);
      const bodyColor = isQuote ? theme.muted : theme.body;
      bodyLines.forEach((line) => {
        if (line === "") {
          y += lh.body * 0.55;
        } else {
          drawAt(line, y, `400 ${sz.body}px ${uiFont}`, bodyColor, bodyDir);
          y += lh.body;
        }
      });
      y += 24;
    }

    // Source / Référence (peut tenir sur plusieurs lignes)
    if (sourceLines.length) {
      const sourceDir = detectDir(sourceText, fallbackDir);
      sourceLines.forEach((line) => {
        drawAt(line, y, `600 ${sz.source}px ${uiFont}`, theme.accent, sourceDir);
        y += lh.source;
      });
    }

    // Logo / filigrane
    const logoCfg = state.logo;
    const logoReady = Boolean(logoCfg && logoCfg.show !== false && logoImage && logoImage.complete && logoImage.naturalWidth);
    const footerY = H - (isStory ? 95 : 74);
    if (logoReady) {
      const lhgt = clampNum(logoCfg.size, 24, 140, 56);
      const lw = lhgt * (logoImage.naturalWidth / logoImage.naturalHeight);
      let lx = 82;
      let ly = 62;
      if (logoCfg.pos === "tr") lx = W - 82 - lw;
      else if (logoCfg.pos === "bc") {
        lx = centerX - lw / 2;
        ly = footerY - lhgt / 2;
      }
      ctx.save();
      ctx.globalAlpha = clampNum(logoCfg.opacity, 0.2, 1, 0.9);
      ctx.drawImage(logoImage, lx, ly, lw, lhgt);
      ctx.restore();
    }

    // Pied de slide (@compte + pagination)
    const logoAtBottom = logoReady && logoCfg.pos === "bc";
    ctx.save();
    ctx.font = `600 24px ${LATIN_FONT}`;
    ctx.fillStyle = theme.muted;
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";

    if ((state.showSlideNumber && totalSlides > 1) || logoAtBottom) {
      ctx.textAlign = "left";
      ctx.fillText(state.handle || "@decouvrir.lislam", 82, footerY);
      if (state.showSlideNumber && totalSlides > 1) {
        ctx.textAlign = "right";
        ctx.fillText(`${slideIndex + 1} / ${totalSlides}`, W - 82, footerY);
      }
    } else {
      ctx.textAlign = "center";
      ctx.fillText(state.handle || "@decouvrir.lislam", centerX, footerY);
    }
    ctx.restore();
  }

  // ---- Polices : les polices Noto des écritures non latines sont chargées à la demande depuis Google Fonts
  const fontLinkPromises = new Map();

  function loadGoogleFont(family) {
    if (!family) return Promise.resolve();
    if (fontLinkPromises.has(family)) return fontLinkPromises.get(family);
    const promise = new Promise((resolve) => {
      const href = (weights) =>
        `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}${
          weights ? `:wght@${weights}` : ""
        }&display=swap`;
      const add = (url, onFail) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = url;
        link.onload = () => resolve();
        link.onerror = () => {
          link.remove();
          if (onFail) onFail();
          else resolve(); // hors ligne : on garde les polices système de la pile
        };
        document.head.appendChild(link);
      };
      add(href("400;700"), () => add(href(""), null));
    });
    fontLinkPromises.set(family, promise);
    return promise;
  }

  function collectSlidesText() {
    const langData = getLangData(state.contentLang);
    const headers = langData.canvas ? `${langData.canvas.mythHeader} ${langData.canvas.realityHeader}` : "";
    return (
      state.slides.map((sl) => [sl.badge, sl.title, sl.body, sl.source].join(" ")).join(" ") + " " + headers
    ).trim();
  }

  // Les polices Google ne se chargent que si le DOM les utilise : on force leur chargement pour le canvas
  async function ensureCanvasFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const meta = getLangMeta(state.contentLang);
    const latin = "Aa Éé 123";
    const tasks = [
      document.fonts.load('700 46px "Playfair Display"', latin),
      document.fonts.load('400 32px "Plus Jakarta Sans"', latin),
      document.fonts.load('600 24px "Plus Jakarta Sans"', latin),
      document.fonts.load('700 22px "Plus Jakarta Sans"', latin),
      document.fonts.load('700 46px "Amiri"', "بسم الله"),
    ];
    if (meta.googleFont) {
      await Promise.race([loadGoogleFont(meta.googleFont), new Promise((r) => setTimeout(r, 4000))]);
      // Le texte exact sert à télécharger les bons sous-ensembles (important pour le chinois / japonais / coréen)
      const sample = collectSlidesText() || meta.nativeName || "Aa";
      tasks.push(
        document.fonts.load(`400 32px "${meta.googleFont}"`, sample),
        document.fonts.load(`700 46px "${meta.googleFont}"`, sample)
      );
    }
    await Promise.allSettled(tasks);
    renderCanvas();
  }

  // Après une saisie : recharger les sous-ensembles de police si la langue utilise une police Google
  let fontRefreshTimer = null;
  function scheduleFontRefresh() {
    if (!getLangMeta(state.contentLang).googleFont) return;
    clearTimeout(fontRefreshTimer);
    fontRefreshTimer = setTimeout(ensureCanvasFonts, 450);
  }

  function contentFontStack(code) {
    const meta = getLangMeta(code);
    return meta.fontFamily === LATIN_FONT ? "" : `"Plus Jakarta Sans", ${meta.fontFamily}`;
  }

  // Applique la police de la langue aux champs de saisie du contenu (pour voir le vrai rendu en tapant)
  function applyContentFonts() {
    const stack = contentFontStack(state.contentLang);
    [badgeInput, titleInput, bodyInput, sourceInput, capHook, capBody, capFinal].forEach((node) => {
      node.style.fontFamily = stack;
    });
    scriptsGrid.style.fontFamily = hasLocale(state.contentLang) ? stack : "";
    loadGoogleFont(getLangMeta(state.contentLang).googleFont);
  }

  function renderCanvas() {
    renderSlideToCanvas(currentSlide(), state.activeSlideIndex, state.slides.length);
    const sl = currentSlide();
    canvas.lang = state.contentLang;
    canvas.setAttribute(
      "aria-label",
      t("Aperçu de la slide {n} sur {total} : {title}", {
        n: state.activeSlideIndex + 1,
        total: state.slides.length,
        title: (sl.title || sl.body || "").replace(/\s+/g, " ").slice(0, 140),
      })
    );
    scheduleGridPreview();
  }

  // ==================== STUDIO : OUTILS ÉTENDUS ====================
  const alignSelect = $("slide-align");
  const scaleInput = $("slide-scale");
  const scaleValue = $("slide-scale-value");
  const altInput = $("slide-alt");
  const altCount = $("alt-count");
  const refDetails = $("ref-details");
  const refSurahInput = $("ref-surah");
  const refAyahInput = $("ref-ayah");
  const refTranslationInput = $("ref-translation");
  const refStatusEl = $("ref-status");
  const exportGate = $("export-gate");
  const exportButtons = ["export-current-btn", "export-pdf-btn", "export-all-btn"].map($);

  function slideLabel(i) {
    return t("Slide {n}", { n: i + 1 });
  }

  function quranErrorText(v) {
    const p = v.params || {};
    switch (v.code) {
      case "surah-range":
        return t("la sourate {surah} n'existe pas (1 à 114)", p);
      case "ayah-format":
        return t("verset « {ayah} » illisible (ex. 183 ou 1-4)", p);
      case "ayah-range":
        return t("plage de versets {ayah} incohérente", p);
      case "ayah-max":
        return t("la sourate {n} ({name}) ne compte que {max} versets, pas {to}", p);
      default:
        return v.message || "";
    }
  }

  // Contrôle des références d'une slide : errors = bloquant, warnings = à corriger si possible
  function slideRefResult(slide) {
    const res = { errors: [], warnings: [], ok: "" };
    const meta = window.QURAN_META;
    if (!meta) return res;
    const qText = window.QuranText && window.QuranText.ready() ? window.QuranText : null;
    const hasArabic = Boolean((slide.arabic || "").trim());
    const surah = String(slide.refSurah || "").trim();
    const ayah = String(slide.refAyah || "").trim();

    if (surah || ayah) {
      if (!surah || !ayah) {
        res.errors.push(t("Référence incomplète : renseignez la sourate ET le verset."));
      } else {
        const v = meta.validate(surah, ayah);
        if (v.ok) {
          res.ok = t("✓ Sourate {name}, verset(s) {ayah}", { name: v.surah.name, ayah });
          if (hasArabic && qText) {
            const m = qText.matches(slide.arabic, v.surah.n, v.from, v.to);
            if (m.checked && m.ok) {
              res.ok = t("✓ Sourate {name}, verset(s) {ayah} · texte arabe conforme (consonnes)", { name: v.surah.name, ayah });
            } else if (m.checked && !m.ok) {
              const refLabel = `${v.surah.n}:${ayah}`;
              if (m.reason === "short") {
                res.warnings.push(t("texte arabe trop court pour vérifier la correspondance avec {ref}", { ref: refLabel }));
              } else {
                res.warnings.push(t("écart détecté avec le texte Tanzil pour {ref} (lettre manquante, ajoutée ou changée) : relisez dans un mushaf", { ref: refLabel }));
              }
            }
          }
        } else {
          res.errors.push(t("Référence invalide : {msg}.", { msg: quranErrorText(v) }));
        }
      }
    } else {
      const found = meta.findRefs(slide.source);
      found.forEach((f) => {
        const v = meta.validate(f.surah, f.ayah);
        if (!v.ok) {
          res.errors.push(t("Référence « {ref} » invalide : {msg}.", { ref: f.raw, msg: quranErrorText(v) }));
        } else if (hasArabic && qText) {
          const m = qText.matches(slide.arabic, v.surah.n, v.from, v.to);
          if (m.checked && !m.ok && m.reason !== "short") {
            res.warnings.push(t("écart détecté avec le texte Tanzil pour {ref} (lettre manquante, ajoutée ou changée) : relisez dans un mushaf", { ref: f.raw }));
          }
        }
      });
      if (hasArabic && !found.length) res.warnings.push(t("verset sans référence structurée (sourate et verset)"));
    }
    if (hasArabic && !String(slide.refTranslation || "").trim()) res.warnings.push(t("traduction utilisée non indiquée"));
    return res;
  }

  function isReviewed(code) {
    return Boolean(state.reviews && state.reviews[code]);
  }

  function exportReadiness() {
    const blocking = [];
    const warnings = [];
    ["c3", "c2"].forEach((id) => {
      if (!state.checklistDone[id]) blocking.push({ type: "check", id });
    });
    let missingAlt = 0;
    state.slides.forEach((sl, i) => {
      const r = slideRefResult(sl);
      r.errors.forEach((m) => blocking.push({ type: "ref", text: `${slideLabel(i)} : ${m}` }));
      r.warnings.forEach((m) => warnings.push(`${slideLabel(i)} : ${m}`));
      if (!String(sl.alt || "").trim()) missingAlt++;
    });
    if (missingAlt) warnings.push(t("{n} slide(s) sans texte alternatif.", { n: missingAlt }));
    if (state.slides.length > 20) warnings.push(t("Instagram limite un carrousel à 20 slides."));
    if (!isReviewed(state.contentLang)) {
      warnings.push(t("Traduction « {lang} » non marquée comme relue par un locuteur natif.", { lang: getLangMeta(state.contentLang).name }));
    }
    return { blocking, warnings, ready: blocking.length === 0 };
  }

  function renderExportGate() {
    const focusedId = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.checkId : null;
    const r = exportReadiness();
    exportGate.innerHTML = "";
    exportGate.className = "export-gate " + (r.ready ? "ready" : "locked");
    exportGate.appendChild(
      mk("div", "gate-head", r.ready ? t("✓ Prêt à exporter") : t("🔒 Export verrouillé : validez ces points avant d'exporter"))
    );

    r.blocking.forEach((item) => {
      if (item.type === "check") {
        const c = DATA.checklist.find((x) => x.id === item.id);
        if (!c) return;
        const label = mk("label", "gate-check");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.dataset.checkId = item.id;
        cb.checked = Boolean(state.checklistDone[item.id]);
        cb.addEventListener("change", () => {
          state.checklistDone[item.id] = cb.checked;
          saveState();
          renderChecklist();
          renderExportGate();
        });
        label.append(cb, mk("span", "", c.text));
        exportGate.appendChild(label);
      } else {
        exportGate.appendChild(mk("div", "gate-error", `⛔ ${item.text}`));
      }
    });

    if (!r.ready) {
      const link = mk("button", "btn btn-sm btn-ghost gate-link", t("Voir la checklist complète"));
      link.type = "button";
      link.addEventListener("click", () => switchTab("captions"));
      exportGate.appendChild(link);
    }

    if (r.warnings.length) {
      const list = mk("ul", "gate-warnings");
      r.warnings.forEach((w) => list.appendChild(mk("li", "", `⚠ ${w}`)));
      exportGate.appendChild(list);
    }

    exportButtons.forEach((btn) => {
      btn.disabled = !r.ready;
      btn.title = r.ready ? "" : t("Validez d'abord les points de contrôle au-dessus de l'aperçu.");
    });

    if (focusedId) {
      const again = exportGate.querySelector(`[data-check-id="${focusedId}"]`);
      if (again) again.focus();
    }
    return r;
  }

  // La checklist est liée au contenu : elle repart de zéro quand un NOUVEAU contenu est chargé
  function resetChecklist() {
    state.checklistDone = {};
    saveState();
    renderChecklist();
    renderExportGate();
  }

  function updateAltCount() {
    const n = [...altInput.value].length;
    altCount.textContent = `${n} / 100`;
    altCount.classList.toggle("over", n > 100);
    altCount.title = t("Instagram recommande environ 100 caractères (maximum 1 000).");
  }

  const refFillArabicBtn = $("ref-fill-arabic-btn");
  const refImportQuranBtn = $("ref-import-quran-btn");

  function updateRefStatus() {
    const r = slideRefResult(currentSlide());
    refStatusEl.className = "muted ref-status";
    if (r.errors.length) {
      refStatusEl.classList.add("danger");
      refStatusEl.textContent = r.errors.join(" ");
    } else if (r.ok && r.warnings.length) {
      refStatusEl.classList.add("warn");
      refStatusEl.textContent = `${r.ok} · ⚠ ${r.warnings.join(" · ")}`;
    } else if (r.ok) {
      refStatusEl.classList.add("good");
      refStatusEl.textContent = r.ok;
    } else {
      refStatusEl.textContent = r.warnings.length ? `⚠ ${r.warnings.join(" · ")}` : "";
    }
    const qReady = Boolean(window.QuranText && window.QuranText.ready());
    if (refFillArabicBtn) refFillArabicBtn.hidden = !qReady;
    if (refImportQuranBtn) refImportQuranBtn.hidden = qReady;
  }

  function refreshStudioMeta() {
    updateAltCount();
    updateRefStatus();
    renderExportGate();
  }

  function syncExtendedControls(slide) {
    alignSelect.value = slide.align || "";
    const pct = Math.round(clampNum(slide.fontScale, 0.6, 1.4, 1) * 100);
    scaleInput.value = pct;
    scaleValue.textContent = `${pct} %`;
    altInput.value = slide.alt || "";
    refSurahInput.value = slide.refSurah || "";
    refAyahInput.value = slide.refAyah || "";
    refTranslationInput.value = slide.refTranslation || "";
    if (slide.refSurah || slide.refAyah) refDetails.open = true;
    refreshStudioMeta();
  }

  alignSelect.addEventListener("change", () => {
    pushHistory();
    currentSlide().align = alignSelect.value;
    saveState();
    renderCanvas();
  });

  scaleInput.addEventListener("input", () => {
    pushHistory(`scale:${state.activeSlideIndex}`);
    currentSlide().fontScale = Number(scaleInput.value) / 100;
    scaleValue.textContent = `${scaleInput.value} %`;
    saveState();
    renderCanvas();
  });

  bindSlideInput(altInput, "alt");
  bindSlideInput(refSurahInput, "refSurah");
  bindSlideInput(refAyahInput, "refAyah");
  bindSlideInput(refTranslationInput, "refTranslation");

  $("alt-suggest-btn").addEventListener("click", () => {
    const sl = currentSlide();
    const parts = [sl.title, sl.body].map((x) => String(x || "").replace(/\s+/g, " ").trim()).filter(Boolean);
    // on ne double pas la ponctuation quand une phrase se termine déjà par . ! ? … : ;
    let text = parts.reduce((acc, part) => (acc ? `${acc}${/[.!?…:;»”]$/.test(acc) ? " " : ". "}${part}` : part), "");
    if (text.length > 100) text = text.slice(0, 99).replace(/\s+\S*$/, "") + "…";
    if (!text) {
      showToast(t("Ajoutez d'abord un titre ou un texte à la slide."));
      return;
    }
    pushHistory();
    sl.alt = text;
    altInput.value = text;
    saveState();
    refreshStudioMeta();
  });

  $("ref-insert-btn").addEventListener("click", () => {
    const sl = currentSlide();
    const v = window.QURAN_META ? window.QURAN_META.validate(sl.refSurah, sl.refAyah) : { ok: false };
    if (!v.ok) {
      showToast(t("Renseignez une référence valide (sourate et verset) avant de l'insérer."));
      return;
    }
    const ui = TOPICS.ui[genLang()] || TOPICS.ui.fr;
    pushHistory();
    sl.source = fillTpl(ui.quranSource, { surah: v.surah.name, ref: `${sl.refSurah}:${String(sl.refAyah).trim()}` });
    sourceInput.value = sl.source;
    saveState();
    renderCanvas();
    refreshStudioMeta();
  });

  if (refFillArabicBtn) {
    refFillArabicBtn.addEventListener("click", () => {
      const sl = currentSlide();
      const v = window.QURAN_META ? window.QURAN_META.validate(sl.refSurah, sl.refAyah) : { ok: false };
      if (!v.ok) {
        showToast(t("Renseignez une référence valide (sourate et verset) avant de remplir le texte."));
        return;
      }
      if (!window.QuranText || !window.QuranText.ready()) {
        showToast(t("Importez d'abord le fichier Tanzil dans « Brouillons & données »."));
        return;
      }
      const text = window.QuranText.get(v.surah.n, v.from, v.to);
      if (!text) {
        showToast(t("Verset introuvable dans le texte importé."));
        return;
      }
      pushHistory();
      sl.arabic = text;
      arabicInput.value = text;
      saveState();
      renderCanvas();
      refreshStudioMeta();
      showToast(t("Texte arabe rempli depuis Tanzil (relisez dans un mushaf)."));
    });
  }

  if (refImportQuranBtn) {
    refImportQuranBtn.addEventListener("click", () => {
      openDataModal(false);
      const lbl = document.querySelector('label[for="import-quran-input"]');
      if (lbl) lbl.scrollIntoView({ block: "center" });
    });
  }

  // ---- Logo / filigrane
  const logoControls = {
    pos: $("logo-pos"),
    size: $("logo-size"),
    opacity: $("logo-opacity"),
    show: $("logo-show"),
    remove: $("logo-remove-btn"),
  };

  function syncLogoControls() {
    const l = state.logo;
    Object.values(logoControls).forEach((node) => {
      node.disabled = !l;
    });
    if (!l) return;
    logoControls.pos.value = l.pos;
    logoControls.size.value = l.size;
    $("logo-size-value").textContent = `${l.size} px`;
    logoControls.opacity.value = Math.round(l.opacity * 100);
    $("logo-opacity-value").textContent = `${Math.round(l.opacity * 100)} %`;
    logoControls.show.checked = l.show !== false;
  }

  async function handleLogoFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast(t("Image trop volumineuse (5 Mo maximum)."));
      return;
    }
    try {
      const url = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = url;
      });
      // Réduction à 320 px max : le logo reste léger dans la sauvegarde du navigateur
      const iw = img.naturalWidth || 256;
      const ih = img.naturalHeight || 256;
      const ratio = Math.min(1, 320 / Math.max(iw, ih));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(iw * ratio));
      c.height = Math.max(1, Math.round(ih * ratio));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const dataUrl = c.toDataURL("image/png");
      state.logo = {
        dataUrl,
        show: true,
        pos: state.logo ? state.logo.pos : "tl",
        size: state.logo ? state.logo.size : 56,
        opacity: state.logo ? state.logo.opacity : 0.9,
      };
      saveState();
      setLogoImage(dataUrl);
      syncLogoControls();
      showToast(t("Logo ajouté."));
    } catch {
      showToast(t("Impossible de lire cette image."));
    }
  }

  $("logo-file").addEventListener("change", (e) => {
    handleLogoFile(e.target.files[0]);
    e.target.value = "";
  });
  logoControls.pos.addEventListener("change", () => {
    if (!state.logo) return;
    state.logo.pos = logoControls.pos.value;
    saveState();
    renderCanvas();
  });
  logoControls.size.addEventListener("input", () => {
    if (!state.logo) return;
    state.logo.size = Number(logoControls.size.value);
    $("logo-size-value").textContent = `${state.logo.size} px`;
    saveState();
    renderCanvas();
  });
  logoControls.opacity.addEventListener("input", () => {
    if (!state.logo) return;
    state.logo.opacity = Number(logoControls.opacity.value) / 100;
    $("logo-opacity-value").textContent = `${logoControls.opacity.value} %`;
    saveState();
    renderCanvas();
  });
  logoControls.show.addEventListener("change", () => {
    if (!state.logo) return;
    state.logo.show = logoControls.show.checked;
    saveState();
    renderCanvas();
  });
  logoControls.remove.addEventListener("click", () => {
    state.logo = null;
    setLogoImage(null);
    saveState();
    syncLogoControls();
    renderCanvas();
  });

  // ---- Aperçu de la grille du profil (recadrage centré de la 1ʳᵉ slide)
  const GRID_THUMBS = [
    ["thumb-34", 3 / 4],
    ["thumb-45", 4 / 5],
    ["thumb-11", 1],
  ];
  let gridTimer = null;

  function scheduleGridPreview() {
    clearTimeout(gridTimer);
    gridTimer = setTimeout(updateGridPreview, 250);
  }

  function updateGridPreview() {
    if (!state.slides.length) return;
    const off = document.createElement("canvas");
    renderSlideToCanvas(state.slides[0], 0, state.slides.length, off);
    GRID_THUMBS.forEach(([id, ratio]) => {
      const c = $(id);
      const cx = c.getContext("2d");
      let sw = off.width;
      let sh = off.height;
      if (off.width / off.height > ratio) sw = off.height * ratio;
      else sh = off.width / ratio;
      cx.clearRect(0, 0, c.width, c.height);
      cx.drawImage(off, (off.width - sw) / 2, (off.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
    });
  }

  // ---- Exports : PNG, ZIP, PDF
  function canvasToBlob(c, type, quality) {
    return new Promise((resolve) => c.toBlob(resolve, type, quality));
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function exportStamp() {
    return `${state.contentLang}-${new Date().toISOString().slice(0, 10)}`;
  }

  // Dessine toutes les slides sur des canvas hors écran (l'aperçu ne clignote pas)
  async function renderAllSlides(type, quality) {
    await ensureCanvasFonts();
    const out = [];
    for (let i = 0; i < state.slides.length; i++) {
      const off = document.createElement("canvas");
      renderSlideToCanvas(state.slides[i], i, state.slides.length, off);
      const blob = await canvasToBlob(off, type, quality);
      out.push({ blob, width: off.width, height: off.height });
    }
    return out;
  }

  function requireExportReady() {
    const r = renderExportGate();
    if (!r.ready) {
      showToast(t("Export verrouillé : validez d'abord les points de contrôle."));
      return false;
    }
    return true;
  }

  function buildAltTextFile() {
    return state.slides.map((sl, i) => `${slideLabel(i)}\n${String(sl.alt || "").trim() || "—"}`).join("\n\n") + "\n";
  }

  function buildReadme() {
    const lines = [];
    const review = state.reviews[state.contentLang];
    lines.push(`NoorStudio — ${t("export du {date}", { date: new Date().toLocaleString() })}`);
    lines.push(`${t("Langue du contenu")} : ${getLangMeta(state.contentLang).name}`);
    lines.push(
      `${t("Traduction relue par un locuteur natif")} : ${
        review ? `${t("oui")} (${review.by || "?"}${review.date ? `, ${review.date}` : ""})` : t("non")
      }`
    );
    lines.push(`${t("Points de contrôle « Fiabilité » et « Ton » validés")} : ${t("oui")}`);
    lines.push(`${t("Nombre de slides")} : ${state.slides.length}`);
    const refs = [];
    state.slides.forEach((sl, i) => {
      if (!sl.refSurah && !sl.refAyah && !sl.refTranslation) return;
      const v = window.QURAN_META && window.QURAN_META.validate(sl.refSurah, sl.refAyah);
      const name = v && v.ok ? v.surah.name : "?";
      refs.push(`- ${slideLabel(i)} : ${name} ${sl.refSurah}:${sl.refAyah} · ${t("Traduction")} : ${sl.refTranslation || "—"}`);
    });
    if (refs.length) lines.push("", `${t("Références citées")} :`, ...refs);
    const warnings = exportReadiness().warnings;
    if (warnings.length) lines.push("", `${t("Points d'attention")} :`, ...warnings.map((w) => `- ${w}`));
    lines.push("", t("Relisez chaque verset (texte arabe, numéro, traduction) dans un mushaf avant de publier."));
    return lines.join("\n") + "\n";
  }

  $("export-current-btn").addEventListener("click", async () => {
    if (!requireExportReady()) return;
    renderCanvas();
    await downloadCanvasPng(`instagram-${state.contentLang}-slide-${state.activeSlideIndex + 1}.png`);
    showToast(t("Slide {n} exportée en PNG !", { n: state.activeSlideIndex + 1 }));
  });

  $("export-all-btn").addEventListener("click", async () => {
    if (!requireExportReady()) return;
    showToast(t("Préparation de l'archive…"));
    try {
      const pages = await renderAllSlides("image/png");
      const enc = new TextEncoder();
      const files = [];
      for (let i = 0; i < pages.length; i++) {
        files.push({
          name: `slide-${String(i + 1).padStart(2, "0")}.png`,
          data: new Uint8Array(await pages[i].blob.arrayBuffer()),
        });
      }
      if (capFinal.value.trim()) files.push({ name: "legende.txt", data: enc.encode(capFinal.value + "\n") });
      files.push({ name: "texte-alternatif.txt", data: enc.encode(buildAltTextFile()) });
      files.push({ name: "LISEZ-MOI.txt", data: enc.encode(buildReadme()) });
      downloadBlob(window.ExportTools.makeZip(files), `noorstudio-${exportStamp()}.zip`);
      showToast(t("Archive ZIP exportée ({n} slide(s)).", { n: pages.length }));
    } finally {
      renderCanvas();
    }
  });

  $("export-pdf-btn").addEventListener("click", async () => {
    if (!requireExportReady()) return;
    showToast(t("Préparation du PDF…"));
    try {
      const pages = await renderAllSlides("image/jpeg", 0.92);
      const pdfPages = [];
      for (const pg of pages) {
        pdfPages.push({ jpeg: new Uint8Array(await pg.blob.arrayBuffer()), width: pg.width, height: pg.height });
      }
      downloadBlob(window.ExportTools.makePdf(pdfPages), `noorstudio-${exportStamp()}.pdf`);
      showToast(t("PDF exporté ({n} page(s)).", { n: pdfPages.length }));
    } finally {
      renderCanvas();
    }
  });

  // ==================== HISTORIQUE (ANNULER / RÉTABLIR) ====================
  const history = { past: [], future: [] };
  const HISTORY_LIMIT = 100;
  let lastHistoryKey = "";
  let lastHistoryTime = 0;

  function snapshotWork() {
    return JSON.stringify({
      contentLang: state.contentLang,
      format: state.format,
      theme: state.theme,
      showSlideNumber: state.showSlideNumber,
      showDecor: state.showDecor,
      activeSlideIndex: state.activeSlideIndex,
      slides: state.slides,
    });
  }

  function updateHistoryButtons() {
    $("undo-btn").disabled = history.past.length === 0;
    $("redo-btn").disabled = history.future.length === 0;
  }

  // À appeler AVANT de modifier le travail en cours. Une même clé (ex. frappe dans un champ) est regroupée sur 0,9 s.
  function pushHistory(key = "") {
    const now = Date.now();
    if (key && key === lastHistoryKey && now - lastHistoryTime < 900) {
      lastHistoryTime = now;
      return;
    }
    history.past.push(snapshotWork());
    if (history.past.length > HISTORY_LIMIT) history.past.shift();
    history.future = [];
    lastHistoryKey = key;
    lastHistoryTime = now;
    updateHistoryButtons();
  }

  function applySnapshot(json) {
    const snap = JSON.parse(json);
    const langChanged = snap.contentLang !== state.contentLang;
    state.contentLang = snap.contentLang;
    state.format = snap.format;
    state.theme = snap.theme;
    state.showSlideNumber = snap.showSlideNumber;
    state.showDecor = snap.showDecor;
    state.slides = snap.slides;
    state.activeSlideIndex = Math.min(snap.activeSlideIndex, snap.slides.length - 1);

    if (langChanged) {
      langSelect.value = state.contentLang;
      populateLocalizedDropdowns();
      saveCaptionState();
      renderScripts();
      applyContentFonts();
      renderGenerator();
      updateLangStatus();
    }
    saveState();
    syncControlsFromState();
    renderCanvas();
    if (langChanged) ensureCanvasFonts();
  }

  function undo() {
    if (!history.past.length) {
      showToast("Rien à annuler.");
      return;
    }
    history.future.push(snapshotWork());
    applySnapshot(history.past.pop());
    lastHistoryKey = "";
    updateHistoryButtons();
    showToast("Action annulée");
  }

  function redo() {
    if (!history.future.length) {
      showToast("Rien à rétablir.");
      return;
    }
    history.past.push(snapshotWork());
    applySnapshot(history.future.pop());
    lastHistoryKey = "";
    updateHistoryButtons();
    showToast("Action rétablie");
  }

  $("undo-btn").addEventListener("click", undo);
  $("redo-btn").addEventListener("click", redo);

  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    if (!$("tab-visual").classList.contains("active")) return;
    if (document.querySelector(".modal:not(.hidden)")) return;
    const key = e.key.toLowerCase();
    if (key === "z" && !e.shiftKey) {
      e.preventDefault();
      undo();
    } else if (key === "y" || (key === "z" && e.shiftKey)) {
      e.preventDefault();
      redo();
    }
  });

  function bindSlideInput(el, prop) {
    el.addEventListener("input", () => {
      pushHistory(`slide:${state.activeSlideIndex}:${prop}`);
      currentSlide()[prop] = el.value;
      saveState();
      renderCanvas();
      scheduleFontRefresh();
      refreshStudioMeta();
    });
  }

  bindSlideInput(badgeInput, "badge");
  bindSlideInput(arabicInput, "arabic");
  bindSlideInput(titleInput, "title");
  bindSlideInput(bodyInput, "body");
  bindSlideInput(sourceInput, "source");

  layoutSelect.addEventListener("change", () => {
    pushHistory();
    currentSlide().layout = layoutSelect.value;
    saveState();
    renderCanvas();
  });

  formatSelect.addEventListener("change", () => {
    pushHistory();
    state.format = formatSelect.value;
    saveState();
    syncControlsFromState();
    renderCanvas();
  });

  themeSelect.addEventListener("change", () => {
    pushHistory();
    state.theme = themeSelect.value;
    saveState();
    renderCanvas();
  });

  showNumberCheckbox.addEventListener("change", () => {
    pushHistory();
    state.showSlideNumber = showNumberCheckbox.checked;
    saveState();
    renderCanvas();
  });

  showDecorCheckbox.addEventListener("change", () => {
    pushHistory();
    state.showDecor = showDecorCheckbox.checked;
    saveState();
    renderCanvas();
  });

  versePresetSelect.addEventListener("change", () => {
    const langData = getLangData(state.contentLang);
    const preset = langData.presets.find((p) => p.id === versePresetSelect.value);
    if (!preset) return;
    pushHistory();
    resetChecklist();
    state.slides = JSON.parse(JSON.stringify(preset.slides));
    state.activeSlideIndex = 0;
    saveState();
    syncControlsFromState();
    renderCanvas();
    versePresetSelect.value = "";
    showToast("Modèle chargé dans le studio !");
  });

  $("add-slide-btn").addEventListener("click", () => {
    pushHistory();
    state.slides.push({
      layout: "question",
      badge: "SUITE",
      arabic: "",
      title: "Titre",
      body: "Texte explicatif.",
      source: "",
    });
    state.activeSlideIndex = state.slides.length - 1;
    saveState();
    syncControlsFromState();
    renderCanvas();
  });

  $("dup-slide-btn").addEventListener("click", () => {
    pushHistory();
    const copy = JSON.parse(JSON.stringify(currentSlide()));
    state.slides.splice(state.activeSlideIndex + 1, 0, copy);
    state.activeSlideIndex += 1;
    saveState();
    syncControlsFromState();
    renderCanvas();
  });

  $("del-slide-btn").addEventListener("click", () => {
    if (state.slides.length <= 1) {
      showToast("Un carrousel doit garder au moins 1 slide.");
      return;
    }
    pushHistory();
    state.slides.splice(state.activeSlideIndex, 1);
    state.activeSlideIndex = Math.max(0, state.activeSlideIndex - 1);
    saveState();
    syncControlsFromState();
    renderCanvas();
  });

  $("prev-slide-btn").addEventListener("click", () => {
    if (state.activeSlideIndex > 0) {
      state.activeSlideIndex -= 1;
      saveState();
      syncControlsFromState();
      renderCanvas();
    }
  });

  $("next-slide-btn").addEventListener("click", () => {
    if (state.activeSlideIndex < state.slides.length - 1) {
      state.activeSlideIndex += 1;
      saveState();
      syncControlsFromState();
      renderCanvas();
    }
  });

  function downloadCanvasPng(filename) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve();
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        resolve();
      }, "image/png");
    });
  }

  // Les exports (PNG, PDF, ZIP) sont définis dans la section « STUDIO : OUTILS ÉTENDUS » plus bas

  $("send-to-caption-btn").addEventListener("click", () => {
    const s = currentSlide();
    $("cap-hook").value = s.title || "";
    const parts = [];
    if (s.body) parts.push(s.body);
    if (s.source) parts.push(`📌 ${s.source}`);
    $("cap-body").value = parts.join("\n\n");
    buildCaption();
    switchTab("captions");
    showToast("Contenu envoyé vers le générateur de légende !");
  });

  // ==================== 2. IDÉES, SCRIPTS & TÉLÉPROMPTEUR ====================
  const scriptsGrid = $("scripts-grid");
  const scriptSearch = $("script-search");
  const scriptCategory = $("script-category");

  function renderScripts() {
    const langData = getLangData(state.contentLang);
    const contentDir = getContentDir(state.contentLang);
    const q = scriptSearch.value.trim().toLowerCase();
    const cat = scriptCategory.value;

    const filtered = langData.scripts.filter((item) => {
      const matchCat = cat === "all" || item.category === cat;
      const haystack = `${item.title} ${item.hook} ${item.script} ${item.reference}`.toLowerCase();
      const matchQ = !q || haystack.includes(q);
      return matchCat && matchQ;
    });

    scriptsGrid.innerHTML = "";

    if (!hasLocale(state.contentLang)) {
      const notice = document.createElement("div");
      notice.className = "lang-notice";
      const lm = getLangMeta(state.contentLang);
      notice.textContent =
        t("Les scripts ne sont pas encore traduits en {name} : ils s'affichent en français. Vous pouvez les traduire et saisir votre texte dans le Studio Visuel, qui gère l'écriture de cette langue.", { name: lm.name }) + " ";
      const ref = document.createElement("a");
      ref.href = lm.byenahUrl || `https://byenah.com/${lm.code}`;
      ref.target = "_blank";
      ref.rel = "noopener noreferrer";
      ref.textContent = t("Ressource de référence : {url}", { url: `byenah.com/${lm.code}` });
      notice.appendChild(ref);
      scriptsGrid.appendChild(notice);
    }

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Aucun script trouvé pour cette recherche.";
      scriptsGrid.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "script-card";
      if (contentDir === "rtl") card.dir = "rtl";

      const top = document.createElement("div");
      top.className = "script-card-top";
      const badge = document.createElement("span");
      badge.className = "badge-pill";
      badge.textContent = langData.categories[item.category] || item.category;
      badge.setAttribute("translate", "no");
      const tag = document.createElement("span");
      tag.className = "muted";
      tag.textContent = "Reel / Carrousel";
      top.append(badge, tag);

      const h3 = document.createElement("h3");
      h3.textContent = item.title;
      h3.setAttribute("translate", "no");

      const hookBox = document.createElement("div");
      hookBox.className = "hook-box";
      const hookStrong = document.createElement("strong");
      hookStrong.textContent = "Hook / Accroche";
      const hookText = document.createElement("span");
      hookText.textContent = item.hook;
      hookText.setAttribute("translate", "no");
      hookBox.append(hookStrong, hookText);

      const bodyP = document.createElement("p");
      bodyP.className = "script-body";
      bodyP.textContent = item.script;
      bodyP.setAttribute("translate", "no");

      const refDiv = document.createElement("div");
      refDiv.className = "script-ref";
      refDiv.textContent = item.reference;
      refDiv.setAttribute("translate", "no");

      const actions = document.createElement("div");
      actions.className = "script-actions";
      actions.dir = "ltr";
      actions.innerHTML = `
        <button class="btn btn-sm btn-primary tp-open-btn" type="button">🎥 Téléprompteur</button>
        <button class="btn btn-sm btn-secondary load-visual-btn" type="button">🎨 Mettre en carrousel</button>
        <button class="btn btn-sm btn-ghost copy-script-btn" type="button">📋 Copier</button>
      `;

      actions.querySelector(".tp-open-btn").addEventListener("click", () => {
        openTeleprompter(item.title, `${item.hook}\n\n${item.script}`, contentDir);
      });

      actions.querySelector(".load-visual-btn").addEventListener("click", () => {
        if (item.carouselSlides && item.carouselSlides.length) {
          pushHistory();
          resetChecklist();
          state.slides = JSON.parse(JSON.stringify(item.carouselSlides));
          state.activeSlideIndex = 0;
          saveState();
          syncControlsFromState();
          renderCanvas();
          switchTab("visual");
          showToast("Slides pré-remplies depuis ce script !");
        }
      });

      actions.querySelector(".copy-script-btn").addEventListener("click", async () => {
        const text = `${item.title}\n\n${item.hook}\n\n${item.script}\n\n${item.reference}`;
        try {
          await navigator.clipboard.writeText(text);
          showToast("Script copié dans le presse-papiers !");
        } catch {
          showToast("Impossible de copier automatiquement.");
        }
      });

      card.append(top, h3, hookBox, bodyP, refDiv, actions);
      scriptsGrid.appendChild(card);
    });
  }

  scriptSearch.addEventListener("input", renderScripts);
  scriptCategory.addEventListener("change", renderScripts);

  // Téléprompteur
  const tpModal = $("teleprompter-modal");
  const tpTitle = $("tp-title");
  const tpContent = $("tp-content");
  const tpViewport = $("tp-viewport");
  const tpPlayBtn = $("tp-play-btn");
  const tpSpeed = $("tp-speed");
  const tpSpeedVal = $("tp-speed-val");
  const tpSize = $("tp-size");
  const tpSizeVal = $("tp-size-val");

  let tpPlaying = false;
  let tpRaf = null;
  let tpLastTime = 0;
  let tpPos = 0; // position flottante : scrollTop arrondit les petits pas et bloquerait les faibles vitesses

  function openTeleprompter(title, text, dir = "ltr") {
    tpTitle.textContent = title;
    tpContent.textContent = text;
    tpContent.dir = dir;
    tpContent.style.fontFamily = contentFontStack(state.contentLang);
    tpContent.style.fontSize = `${tpSize.value}px`;
    tpPos = 0;
    tpViewport.scrollTop = 0;
    stopTeleprompter();
    openModalEl(tpModal, tpPlayBtn);
  }

  function closeTeleprompter() {
    stopTeleprompter();
    closeModalEl(tpModal);
  }

  function stopTeleprompter() {
    tpPlaying = false;
    tpPlayBtn.textContent = "▶ Lancer";
    if (tpRaf) cancelAnimationFrame(tpRaf);
    tpRaf = null;
  }

  function stepTeleprompter(ts) {
    if (!tpPlaying) return;
    if (!tpLastTime) tpLastTime = ts;
    const dt = (ts - tpLastTime) / 1000;
    tpLastTime = ts;

    const pxPerSec = parseFloat(tpSpeed.value) * 26;
    tpPos += pxPerSec * dt;
    tpViewport.scrollTop = tpPos;

    if (tpPos + tpViewport.clientHeight >= tpViewport.scrollHeight - 2) {
      stopTeleprompter();
      return;
    }
    tpRaf = requestAnimationFrame(stepTeleprompter);
  }

  tpPlayBtn.addEventListener("click", () => {
    if (tpPlaying) {
      stopTeleprompter();
    } else {
      tpPlaying = true;
      tpLastTime = 0;
      tpPos = tpViewport.scrollTop;
      tpPlayBtn.textContent = "⏸ Pause";
      tpRaf = requestAnimationFrame(stepTeleprompter);
    }
  });

  $("tp-reset-btn").addEventListener("click", () => {
    stopTeleprompter();
    tpPos = 0;
    tpViewport.scrollTop = 0;
  });

  $("tp-close-btn").addEventListener("click", closeTeleprompter);
  tpModal.addEventListener("click", (e) => {
    if (e.target === tpModal) closeTeleprompter();
  });

  tpSpeed.addEventListener("input", () => {
    tpSpeedVal.textContent = tpSpeed.value;
  });

  tpSize.addEventListener("input", () => {
    tpSizeVal.textContent = tpSize.value;
    tpContent.style.fontSize = `${tpSize.value}px`;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !tpModal.classList.contains("hidden")) {
      closeTeleprompter();
    }
  });

  // ==================== 3. LÉGENDES & CHECKLIST ====================
  const capHook = $("cap-hook");
  const capBody = $("cap-body");
  const capCtaSelect = $("cap-cta-select");
  const capHashtagSelect = $("cap-hashtag-select");
  const capFinal = $("cap-final");
  const capCharCount = $("caption-char-count");

  function populateCaptionDropdowns() {
    const langData = getLangData(state.contentLang);

    capCtaSelect.innerHTML = `<option value="">Choisir un modèle d'invitation…</option>`;
    langData.ctas.forEach((cta, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = cta.label;
      capCtaSelect.appendChild(opt);
    });

    capHashtagSelect.innerHTML = `<option value="">Ajouter un pack de hashtags…</option>`;
    if (state.generatedTags) {
      const custom = document.createElement("option");
      custom.value = "custom";
      custom.textContent = "✨ Hashtags du sujet généré";
      capHashtagSelect.appendChild(custom);
    }
    langData.hashtagPacks.forEach((pack, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = pack.label;
      capHashtagSelect.appendChild(opt);
    });
  }

  function populateLocalizedDropdowns() {
    populatePresetsDropdown();
    populateCaptionDropdowns();
  }

  function updateCaptionCount() {
    const len = [...capFinal.value].length;
    capCharCount.textContent = t("{n} / 2200 caractères", { n: len });
    capCharCount.style.background = len > 2200 ? "#fbeaea" : "";
    capCharCount.style.color = len > 2200 ? "#b43b3b" : "";

    const tagCount = (capFinal.value.match(/#[\p{L}\p{N}_]+/gu) || []).length;
    const noteEl = $("caption-hashtag-note");
    noteEl.className = "hashtag-note";
    if (tagCount > HASHTAG_DOC_MAX) {
      noteEl.classList.add("danger");
      noteEl.textContent = t("⚠ {n} hashtags : au-delà de {max}, Instagram refuse la publication.", { n: tagCount, max: HASHTAG_DOC_MAX });
    } else if (tagCount > HASHTAG_RECOMMENDED) {
      noteEl.classList.add("warn");
      noteEl.textContent = t(
        "ℹ {n} hashtags : Instagram a annoncé en décembre 2025 une limite de {rec} par publication (déploiement progressif), mais sa documentation officielle indique encore {max}. Par prudence, gardez-en {rec} au maximum.",
        { n: tagCount, rec: HASHTAG_RECOMMENDED, max: HASHTAG_DOC_MAX }
      );
    } else {
      noteEl.textContent = tagCount ? t("{n} hashtag(s)", { n: tagCount }) : "";
    }
  }

  // La légende est sauvegardée avec le reste (elle survit à un rechargement)
  function saveCaptionState() {
    state.caption = {
      hook: capHook.value,
      body: capBody.value,
      ctaIdx: capCtaSelect.value,
      hashIdx: capHashtagSelect.value,
      final: capFinal.value,
    };
    saveState();
  }

  function restoreCaptionFromState() {
    const c = state.caption;
    capHook.value = c.hook;
    capBody.value = c.body;
    capFinal.value = c.final;
    capCtaSelect.value = c.ctaIdx;
    capHashtagSelect.value = c.hashIdx;
    updateCaptionCount();
  }

  function buildCaption() {
    const langData = getLangData(state.contentLang);
    const blocks = [];
    if (capHook.value.trim()) blocks.push(capHook.value.trim());
    if (capBody.value.trim()) blocks.push(capBody.value.trim());

    const ctaIdx = capCtaSelect.value;
    if (ctaIdx !== "" && langData.ctas[ctaIdx]) {
      blocks.push(langData.ctas[ctaIdx].text);
    }

    const hashIdx = capHashtagSelect.value;
    if (hashIdx === "custom" && state.generatedTags) {
      blocks.push(".\n.\n" + state.generatedTags);
    } else if (hashIdx !== "" && langData.hashtagPacks[hashIdx]) {
      blocks.push(".\n.\n" + langData.hashtagPacks[hashIdx].tags);
    }

    capFinal.value = blocks.join("\n\n");
    updateCaptionCount();
    saveCaptionState();
  }

  $("build-caption-btn").addEventListener("click", buildCaption);
  capCtaSelect.addEventListener("change", buildCaption);
  capHashtagSelect.addEventListener("change", buildCaption);
  capHook.addEventListener("input", saveCaptionState);
  capBody.addEventListener("input", saveCaptionState);
  capFinal.addEventListener("input", () => {
    updateCaptionCount();
    saveCaptionState();
  });

  $("copy-caption-btn").addEventListener("click", async () => {
    if (!capFinal.value.trim()) {
      showToast("La légende est vide pour le moment.");
      return;
    }
    try {
      await navigator.clipboard.writeText(capFinal.value);
      showToast("Légende copiée ! Prête à coller sur Instagram.");
    } catch {
      capFinal.select();
      showToast("Sélectionnez le texte et copiez avec Ctrl+C.");
    }
  });

  // Checklist qualité
  const checklistEl = $("quality-checklist");
  const progressFill = $("checklist-progress-fill");
  const progressText = $("checklist-progress-text");

  function updateChecklistProgress() {
    const total = DATA.checklist.length;
    const doneCount = DATA.checklist.filter((item) => state.checklistDone[item.id]).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    progressFill.style.width = `${pct}%`;
    progressText.textContent = t("{done} / {total} vérifiés", { done: doneCount, total });
  }

  function renderChecklist() {
    checklistEl.innerHTML = "";

    DATA.checklist.forEach((item) => {
      const isDone = Boolean(state.checklistDone[item.id]);

      const li = document.createElement("li");
      if (isDone) li.className = "checked";

      const label = document.createElement("label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isDone;
      cb.addEventListener("change", () => {
        state.checklistDone[item.id] = cb.checked;
        li.classList.toggle("checked", cb.checked);
        saveState();
        updateChecklistProgress();
        renderExportGate();
      });

      const span = document.createElement("span");
      span.textContent = item.text;

      label.appendChild(cb);
      label.appendChild(span);
      li.appendChild(label);
      checklistEl.appendChild(li);
    });

    updateChecklistProgress();
  }

  $("reset-checklist-btn").addEventListener("click", () => resetChecklist());

  // ==================== 4. PLANNING ÉDITORIAL ====================
  const plannerForm = $("planner-form");
  const plannerList = $("planner-list");

  let editingPlanId = null;

  function openScriptByTitle(title) {
    const pools = [getLangData(state.contentLang).scripts, ...Object.values(LOCALES.byLang).map((d) => d.scripts)];
    let found = null;
    for (const pool of pools) {
      found = pool.find((x) => x.title === title);
      if (found) break;
    }
    if (!found) {
      showToast(t("Script introuvable dans la langue actuelle."));
      return;
    }
    const text = `${found.hook}\n\n${found.script}`;
    openTeleprompter(found.title, text, detectDir(text, "ltr"));
  }

  async function openDraftById(id) {
    const d = loadDrafts().find((x) => x.id === id);
    if (!d) {
      showToast(t("Brouillon lié introuvable (supprimé ?)."));
      return;
    }
    pushHistory();
    await applyWork(d.data);
    switchTab("visual");
    showToast(t("Brouillon « {name} » ouvert (Ctrl+Z pour revenir en arrière).", { name: d.name }));
  }

  function planOption(value, label) {
    const opt = mk("option", "", label !== undefined ? label : value);
    opt.value = value;
    return opt;
  }

  function buildPlanEditCard(item) {
    const card = mk("article", "plan-card plan-edit");
    const form = mk("form", "plan-edit-form");
    const field = (labelText, control, id) => {
      const wrap = mk("div", "field");
      const label = mk("label", "", labelText);
      control.id = id;
      label.htmlFor = id;
      wrap.append(label, control);
      return wrap;
    };
    const uid = `pe-${item.id}`;

    const title = document.createElement("input");
    title.type = "text";
    title.maxLength = 300;
    title.required = true;
    title.dir = "auto";
    title.value = item.title;

    const day = document.createElement("select");
    DAYS_ORDER.forEach((d) => day.appendChild(planOption(d)));
    day.value = DAYS_ORDER.includes(item.day) ? item.day : DAYS_ORDER[0];

    const format = document.createElement("select");
    PLAN_FORMATS.forEach((f) => format.appendChild(planOption(f)));
    format.value = item.format;

    const notes = document.createElement("textarea");
    notes.rows = 3;
    notes.maxLength = 1000;
    notes.dir = "auto";
    notes.value = item.notes || "";

    const draft = document.createElement("select");
    draft.appendChild(planOption("", t("— Aucun brouillon lié —")));
    loadDrafts().forEach((d) => draft.appendChild(planOption(d.id, d.name)));
    draft.value = item.draftId || "";

    const script = document.createElement("select");
    script.appendChild(planOption("", t("— Aucun script lié —")));
    getLangData(state.contentLang).scripts.forEach((sc) => script.appendChild(planOption(sc.title, sc.title)));
    script.value = item.scriptTitle || "";

    const row = mk("div", "form-grid-2");
    row.append(field(t("Jour"), day, `${uid}-day`), field(t("Format"), format, `${uid}-fmt`));
    const actions = mk("div", "plan-edit-actions");
    const save = mk("button", "btn btn-sm btn-primary", t("Enregistrer"));
    save.type = "submit";
    const cancel = mk("button", "btn btn-sm btn-ghost", t("Annuler"));
    cancel.type = "button";
    cancel.addEventListener("click", () => {
      editingPlanId = null;
      renderPlanner();
    });
    actions.append(save, cancel);

    form.append(
      field(t("Sujet / Titre du post"), title, `${uid}-title`),
      row,
      field(t("Notes"), notes, `${uid}-notes`),
      field(t("Brouillon lié"), draft, `${uid}-draft`),
      field(t("Script lié"), script, `${uid}-script`),
      actions
    );
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const target = state.planner.find((p) => p.id === item.id);
      if (!target || !title.value.trim()) return;
      target.title = title.value.trim();
      target.day = day.value;
      target.format = format.value;
      target.notes = notes.value.trim();
      target.draftId = draft.value;
      target.scriptTitle = script.value;
      editingPlanId = null;
      saveState();
      renderPlanner();
      showToast(t("Post modifié."));
    });
    card.appendChild(form);
    return card;
  }

  function renderPlanner() {
    plannerList.innerHTML = "";
    if (!state.planner.length) {
      plannerList.appendChild(mk("div", "empty-state", t("Aucun post planifié pour l'instant. Ajoutez une idée ci-dessus ou chargez la semaine type.")));
      return;
    }

    // Tri stable par jour de la semaine ; les jours inconnus (anciennes sauvegardes) passent en dernier
    const rank = (item) => {
      const i = DAYS_ORDER.indexOf(item.day);
      return i === -1 ? DAYS_ORDER.length : i;
    };
    const sorted = [...state.planner].sort((a, b) => rank(a) - rank(b));
    const drafts = loadDrafts();

    sorted.forEach((item) => {
      if (item.id === editingPlanId) {
        plannerList.appendChild(buildPlanEditCard(item));
        return;
      }

      const card = mk("article", "plan-card");
      const top = mk("div", "plan-card-top");
      top.append(mk("span", "plan-day", item.day), mk("span", "badge-pill", item.format));

      const titleEl = mk("h3", "plan-title", item.title);
      titleEl.dir = "auto";
      titleEl.setAttribute("translate", "no");
      card.append(top, titleEl);

      if (item.notes) {
        const notes = mk("p", "plan-notes", item.notes);
        notes.dir = "auto";
        notes.setAttribute("translate", "no");
        card.appendChild(notes);
      }

      // Liens vers un brouillon (carrousel) et un script (téléprompteur)
      const links = mk("div", "plan-links");
      if (item.draftId) {
        const d = drafts.find((x) => x.id === item.draftId);
        if (d) {
          const b = mk("button", "btn btn-sm btn-secondary", t("📎 Ouvrir le brouillon"));
          b.type = "button";
          b.title = d.name;
          b.addEventListener("click", () => openDraftById(item.draftId));
          links.appendChild(b);
        } else {
          links.appendChild(mk("span", "muted", t("Brouillon lié introuvable")));
        }
      }
      if (item.scriptTitle) {
        const b = mk("button", "btn btn-sm btn-secondary", t("🎬 Ouvrir le script"));
        b.type = "button";
        b.title = item.scriptTitle;
        b.addEventListener("click", () => openScriptByTitle(item.scriptTitle));
        links.appendChild(b);
      }
      if (links.childNodes.length) card.appendChild(links);

      const footer = mk("div", "plan-footer");
      const statusSel = document.createElement("select");
      statusSel.className = "plan-status-select";
      statusSel.setAttribute("aria-label", t("Statut du post"));
      PLAN_STATUSES.forEach((st) => statusSel.appendChild(planOption(st)));
      statusSel.value = item.status;
      if (!statusSel.value) statusSel.value = "Idée";
      statusSel.addEventListener("change", () => {
        const target = state.planner.find((p) => p.id === item.id);
        if (target) {
          target.status = statusSel.value;
          saveState();
          showToast(t("Statut mis à jour !"));
        }
      });

      const btns = mk("div", "plan-footer-actions");
      const edit = mk("button", "btn btn-sm btn-ghost", t("Modifier"));
      edit.type = "button";
      edit.addEventListener("click", () => {
        editingPlanId = item.id;
        renderPlanner();
        const first = plannerList.querySelector(".plan-edit input");
        if (first) first.focus();
      });
      const del = mk("button", "btn btn-sm btn-danger-ghost", t("Supprimer"));
      del.type = "button";
      del.addEventListener("click", () => {
        state.planner = state.planner.filter((p) => p.id !== item.id);
        saveState();
        renderPlanner();
      });
      btns.append(edit, del);
      footer.append(statusSel, btns);
      card.appendChild(footer);

      plannerList.appendChild(card);
    });
  }

  plannerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("plan-title").value.trim();
    if (!title) return;

    state.planner.push({
      id: "p-" + Date.now(),
      day: $("plan-day").value,
      format: $("plan-format").value,
      title,
      status: $("plan-status").value,
      notes: "",
      draftId: "",
      scriptTitle: "",
    });
    $("plan-title").value = "";
    saveState();
    renderPlanner();
    showToast("Post ajouté au planning !");
  });

  $("load-sample-week-btn").addEventListener("click", () => {
    if (state.planner.length && !askConfirm("Remplacer le planning actuel par la semaine type ?")) return;
    state.planner = buildSampleWeek(state.contentLang, "sample-" + Date.now());
    saveState();
    renderPlanner();
    showToast("Semaine type chargée dans la langue sélectionnée !");
  });

  $("clear-planner-btn").addEventListener("click", () => {
    if (state.planner.length && !askConfirm("Vider tout le planning ?")) return;
    state.planner = [];
    saveState();
    renderPlanner();
  });

  // ==================== 0. GÉNÉRATEUR PAR SUJET ====================
  const genChips = $("topic-chips");
  const genAngle = $("gen-angle");
  const genFreeBox = $("gen-free-box");
  const genFreeFields = {
    topic: $("gen-free-topic"),
    myth: $("gen-free-myth"),
    message: $("gen-free-message"),
    arabic: $("gen-free-arabic"),
    source: $("gen-free-source"),
  };
  const genResults = $("gen-results");
  const genLangNote = $("gen-lang-note");
  let lastKit = null;
  let genDay = "Lundi";
  let genTimer = null;

  // Crée un élément DOM (le texte passe par textContent : pas d'injection HTML)
  function mk(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  async function copyText(text, okMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMessage);
    } catch {
      showToast("Impossible de copier automatiquement.");
    }
  }

  // Langue utilisée par le générateur : la langue choisie si elle est disponible, sinon le français
  function genLang() {
    return TOPICS.ui[state.contentLang] ? state.contentLang : "fr";
  }

  function topicText(topic) {
    return topic.i18n[genLang()] || topic.i18n.fr;
  }

  function fillTpl(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
  }

  const LAYOUT_LABELS = { cover: "Couverture", verse: "Verset", question: "Explication", myth: "Idée reçue" };

  function buildTopicKit(topic, angle, ui) {
    const t = topicText(topic);
    const v = topic.verse;
    const q = (text) => `${ui.q[0]}${text}${ui.q[1]}`;
    const source = fillTpl(ui.quranSource, { surah: v.surah, ref: v.ref });
    const warnings = [];

    let effAngle = angle;
    if (angle === "myth" && !t.myth) {
      effAngle = "qa";
      warnings.push(uiT(TOPICS.ui.fr.noMythNote));
    }
    if (topic.sensitive) warnings.push(uiT(TOPICS.ui.fr.sensitiveNote));

    const cover = {
      layout: "cover",
      badge: effAngle === "myth" ? ui.coverBadge : ui.questionBadge,
      arabic: "",
      title: t.question,
      body: ui.coverBody,
      source: ui.swipe,
    };
    const point = (pt) => ({ layout: "question", badge: ui.explainBadge, arabic: "", title: pt.t, body: pt.b, source: "" });
    const [refSurahNum, refAyahText] = v.ref.split(":");
    const verseSlide = {
      layout: "verse",
      badge: ui.verseBadge,
      arabic: v.arabic,
      title: t.reflection,
      body: q(t.meaning),
      source,
      refSurah: refSurahNum,
      refAyah: refAyahText,
      refTranslation: ui.refTranslationNote || "Traduction du sens, à vérifier avant publication",
    };
    const closing = {
      layout: "question",
      badge: ui.closingBadge,
      arabic: "",
      title: t.closingTitle || ui.closingTitle,
      body: t.care || ui.closingBody,
      source: "",
    };

    let slides;
    if (effAngle === "verse") {
      slides = [verseSlide];
    } else if (effAngle === "myth") {
      slides = [
        cover,
        { layout: "myth", badge: ui.mythBadge, arabic: "", title: q(t.myth), body: t.reality, source: "" },
        point(t.points[0]),
        point(t.points[1]),
        verseSlide,
        closing,
      ];
    } else {
      slides = [
        cover,
        { layout: "question", badge: ui.answerBadge, arabic: "", title: ui.answerTitle, body: t.reality, source: "" },
        point(t.points[0]),
        point(t.points[1]),
        verseSlide,
        closing,
      ];
    }

    const bullets = t.points.map((pt) => `• ${pt.t} — ${pt.b}`).join("\n");
    const captionBody =
      effAngle === "verse"
        ? `${t.reflection}\n\n📖 ${q(t.meaning)}\n📌 ${source}`
        : `${t.reality}\n\n${bullets}\n\n📖 ${q(t.meaning)}\n📌 ${source}` + (t.care ? `\n\n💚 ${t.care}` : "");

    const opening = t.care ? `${t.care} ${ui.scriptOpening}` : ui.scriptOpening;
    const steps = [[ui.script.hook, "0-4s", t.question]];
    if (t.myth) steps.push([ui.script.myth, "4-12s", t.myth]);
    steps.push([ui.script.reality, "12-28s", `${t.reality} ${t.points[0].b}`]);
    steps.push([ui.script.verse, "28-38s", `${q(t.meaning)} — ${source}`]);
    steps.push([ui.script.open, "38-45s", opening]);

    return {
      label: t.label,
      slides,
      caption: { hook: t.question, body: captionBody },
      tags: (t.tags || "").split(/\s+/).filter(Boolean).slice(0, HASHTAG_RECOMMENDED).join(" "),
      script: {
        title: fillTpl(ui.scriptTitle, { label: t.label }),
        text: steps.map(([label, time, text], i) => `${i + 1}. ${label} (${time})${ui.colon}${text}`).join("\n\n"),
        spoken: steps.map((st) => st[2]).join("\n\n"),
        reference: fillTpl(ui.scriptRef, { label: t.label }),
      },
      plannerTitle: t.question,
      plannerFormat: effAngle === "verse" ? "Post simple" : "Carrousel",
      warnings,
    };
  }

  function buildFreeKit(free, angle, ui) {
    const topic = free.topic.trim();
    if (!topic) return { empty: true };

    const message = free.message.trim();
    const mythText = free.myth.trim();
    const arabic = free.arabic.trim();
    const src = free.source.trim();
    const q = (text) => `${ui.q[0]}${text}${ui.q[1]}`;
    const warnings = [t(TOPICS.ui.fr.freeCheckNote)];

    let effAngle = angle;
    if (angle === "myth" && !mythText) {
      effAngle = "qa";
      warnings.push(t(TOPICS.ui.fr.needMythNote));
    }

    const body = message || ui.placeholderMessage;
    const sourceLine = src || (arabic ? ui.placeholderSource : "");
    const cover = {
      layout: "cover",
      badge: effAngle === "myth" ? ui.coverBadge : ui.questionBadge,
      arabic: "",
      title: fillTpl(ui.coverTitleFree, { topic }),
      body: ui.coverBody,
      source: ui.swipe,
    };
    const closing = {
      layout: "question",
      badge: ui.closingBadge,
      arabic: "",
      title: ui.closingTitle,
      body: ui.closingBody,
      source: "",
    };

    let slides;
    if (effAngle === "verse") {
      slides = [
        { layout: arabic ? "verse" : "question", badge: ui.verseBadge, arabic, title: topic, body, source: sourceLine },
      ];
    } else {
      slides = [cover];
      if (effAngle === "myth") {
        slides.push({ layout: "myth", badge: ui.mythBadge, arabic: "", title: q(mythText), body, source: "" });
      } else {
        slides.push({ layout: "question", badge: ui.explainBadge, arabic: "", title: topic, body, source: arabic ? "" : src });
      }
      if (arabic) {
        slides.push({ layout: "verse", badge: ui.verseBadge, arabic, title: ui.freeVerseTitle, body: "", source: sourceLine });
      }
      slides.push(closing);
    }

    const hook = fillTpl(ui.freeHook, { topic });
    const captionBody = body + (arabic ? `\n\n📖 ${arabic}` : "") + (sourceLine ? `\n📌 ${sourceLine}` : "");
    const steps = [[ui.script.hook, "0-4s", hook]];
    if (mythText) steps.push([ui.script.myth, "4-12s", mythText]);
    steps.push([ui.script.reality, "12-30s", body]);
    if (sourceLine) steps.push([ui.script.verse, "30-38s", sourceLine]);
    steps.push([ui.script.open, "38-45s", ui.scriptOpening]);

    const todo = slides.filter((sl) =>
      [sl.title, sl.body, sl.source].some((txt) => txt === ui.placeholderMessage || txt === ui.placeholderSource)
    ).length;
    if (todo) warnings.push(t(TOPICS.ui.fr.todoNote, { n: todo }));

    return {
      label: topic,
      slides,
      caption: { hook, body: captionBody },
      tags: "",
      script: {
        title: fillTpl(ui.scriptTitle, { label: topic }),
        text: steps.map(([label, time, text], i) => `${i + 1}. ${label} (${time})${ui.colon}${text}`).join("\n\n"),
        spoken: steps.map((st) => st[2]).join("\n\n"),
        reference: fillTpl(ui.scriptRef, { label: topic }),
      },
      plannerTitle: topic,
      plannerFormat: effAngle === "verse" ? "Post simple" : "Carrousel",
      warnings,
    };
  }

  function generateKit() {
    const ui = TOPICS.ui[genLang()];
    if (!ui || !TOPICS.topics.length) return null;
    const g = state.generator;
    let kit;
    if (g.topicId === FREE_TOPIC_ID) {
      kit = buildFreeKit(g.free, g.angle, ui);
    } else {
      const topic = TOPICS.topics.find((tp) => tp.id === g.topicId) || TOPICS.topics[0];
      kit = buildTopicKit(topic, g.angle, ui);
    }
    if (kit && !kit.empty && !TOPICS.ui[state.contentLang]) {
      kit.warnings.unshift(
        t("Le générateur n'est pas encore traduit en {name} : le contenu est généré en français (langues disponibles : {list}).", {
          name: getLangMeta(state.contentLang).name,
          list: Object.keys(TOPICS.ui).join(", "),
        })
      );
    }
    return kit;
  }

  function renderTopicChips() {
    genChips.innerHTML = "";
    const addChip = (id, label, isContent = false) => {
      const btn = mk("button", "topic-chip" + (state.generator.topicId === id ? " active" : ""), label);
      if (isContent) btn.setAttribute("translate", "no");
      btn.type = "button";
      btn.setAttribute("aria-pressed", state.generator.topicId === id ? "true" : "false");
      btn.addEventListener("click", () => {
        state.generator.topicId = id;
        saveState();
        renderGenerator();
      });
      genChips.appendChild(btn);
    };
    TOPICS.topics.forEach((tp) => addChip(tp.id, topicText(tp).label, true));
    addChip(FREE_TOPIC_ID, "✏️ Sujet libre");
  }

  function sendKitToStudio(kit) {
    pushHistory();
    resetChecklist();
    state.slides = JSON.parse(JSON.stringify(kit.slides));
    state.activeSlideIndex = 0;
    saveState();
    syncControlsFromState();
    renderCanvas();
    scheduleFontRefresh();
    switchTab("visual");
    showToast(t("{n} slide(s) chargée(s) dans le Studio. Ctrl+Z pour annuler.", { n: kit.slides.length }));
  }

  function sendKitToCaption(kit) {
    state.generatedTags = kit.tags || "";
    populateCaptionDropdowns();
    capHook.value = kit.caption.hook;
    capBody.value = kit.caption.body;
    capCtaSelect.value = getLangData(state.contentLang).ctas.length ? "0" : "";
    capHashtagSelect.value = state.generatedTags ? "custom" : "";
    buildCaption();
    switchTab("captions");
    showToast("Légende préparée : relisez-la avant de publier.");
  }

  function addKitToPlanner(kit) {
    // Le carrousel généré est gardé dans un brouillon lié au post : on le rouvre depuis le planning
    let draftId = "";
    const list = loadDrafts();
    if (list.length < MAX_DRAFTS) {
      const work = sanitizeWork({
        contentLang: state.contentLang,
        format: state.format,
        theme: state.theme,
        showSlideNumber: state.showSlideNumber,
        showDecor: state.showDecor,
        activeSlideIndex: 0,
        slides: kit.slides,
        caption: {
          hook: kit.caption.hook,
          body: kit.caption.body,
          ctaIdx: "",
          hashIdx: "",
          final: [kit.caption.hook, kit.caption.body, kit.tags].filter(Boolean).join("\n\n"),
        },
        generatedTags: kit.tags,
      });
      if (work) {
        draftId = "d-" + Date.now().toString(36);
        list.push({ id: draftId, name: kit.plannerTitle.slice(0, 80), savedAt: new Date().toISOString(), data: work });
        if (!storeDrafts(list)) draftId = "";
      }
    }
    state.planner.push({
      id: "gen-" + Date.now(),
      day: genDay,
      format: kit.plannerFormat,
      title: kit.plannerTitle,
      status: "Idée",
      notes: "",
      draftId,
      scriptTitle: "",
    });
    saveState();
    renderPlanner();
    showToast(draftId ? t("Ajouté au planning ({day}) avec un brouillon lié.", { day: genDay }) : t("Ajouté au planning ({day}).", { day: genDay }));
  }

  function renderGeneratorResults() {
    const kit = generateKit();
    lastKit = kit;
    genResults.innerHTML = "";

    if (!kit) {
      genResults.appendChild(mk("div", "empty-state", "Aucun sujet disponible (fichier topics.js manquant ?)."));
      return;
    }
    if (kit.empty) {
      genResults.appendChild(mk("div", "empty-state", "Saisissez un sujet à gauche : le carrousel, la légende et le script apparaissent ici."));
      return;
    }

    const panel = mk("div", "panel gen-panel");

    const header = mk("div", "panel-header");
    const titleWrap = mk("div");
    titleWrap.append(mk("h2", "", t("3. Résultat : {label}", { label: kit.label })), mk("p", "muted", t("{n} slide(s) · légende · script Reel", { n: kit.slides.length })));
    const actions = mk("div", "gen-actions");

    const studioBtn = mk("button", "btn btn-primary", "🎨 Ouvrir dans le Studio");
    studioBtn.type = "button";
    studioBtn.addEventListener("click", () => sendKitToStudio(kit));
    const capBtn = mk("button", "btn btn-secondary", "✍️ Préparer la légende");
    capBtn.type = "button";
    capBtn.addEventListener("click", () => sendKitToCaption(kit));
    const tpBtn = mk("button", "btn btn-ghost", "🎥 Téléprompteur");
    tpBtn.type = "button";
    tpBtn.addEventListener("click", () => openTeleprompter(kit.script.title, kit.script.spoken, detectDir(kit.script.spoken, "ltr")));

    const planWrap = mk("div", "gen-plan");
    const daySel = document.createElement("select");
    daySel.setAttribute("aria-label", "Jour de publication");
    DAYS_ORDER.forEach((d) => {
      const opt = mk("option", "", d);
      opt.value = d;
      daySel.appendChild(opt);
    });
    daySel.value = genDay;
    daySel.addEventListener("change", () => {
      genDay = daySel.value;
    });
    const planBtn = mk("button", "btn btn-ghost", "📅 Au planning");
    planBtn.type = "button";
    planBtn.addEventListener("click", () => addKitToPlanner(kit));
    planWrap.append(daySel, planBtn);

    actions.append(studioBtn, capBtn, tpBtn, planWrap);
    header.append(titleWrap, actions);
    panel.appendChild(header);

    kit.warnings.forEach((w) => panel.appendChild(mk("div", "lang-notice", w)));

    // Aperçu des slides
    panel.appendChild(mk("h3", "gen-h3", "Carrousel"));
    const slidesWrap = mk("div", "gen-slides");
    kit.slides.forEach((sl, i) => {
      const card = mk("div", "gen-slide");
      card.setAttribute("translate", "no");
      card.append(mk("div", "gen-slide-head", `${slideLabel(i)} · ${t(LAYOUT_LABELS[sl.layout] || sl.layout)}`));
      if (sl.badge) card.appendChild(mk("div", "gen-slide-badge", sl.badge));
      if (sl.arabic) {
        const ar = mk("div", "gen-slide-arabic", sl.arabic);
        ar.dir = "rtl";
        card.appendChild(ar);
      }
      if (sl.title) {
        const ti = mk("div", "gen-slide-title", sl.title);
        ti.dir = "auto";
        card.appendChild(ti);
      }
      if (sl.body) {
        const bo = mk("div", "gen-slide-body", sl.body);
        bo.dir = "auto";
        card.appendChild(bo);
      }
      if (sl.source) {
        const so = mk("div", "gen-slide-source", sl.source);
        so.dir = "auto";
        card.appendChild(so);
      }
      slidesWrap.appendChild(card);
    });
    panel.appendChild(slidesWrap);

    // Légende
    const capHead = mk("div", "gen-block-head");
    capHead.appendChild(mk("h3", "gen-h3", "Légende"));
    const capCopy = mk("button", "btn btn-sm btn-ghost", "📋 Copier");
    capCopy.type = "button";
    const captionText = [kit.caption.hook, kit.caption.body, kit.tags].filter(Boolean).join("\n\n");
    capCopy.addEventListener("click", () => copyText(captionText, "Légende copiée !"));
    capHead.appendChild(capCopy);
    panel.appendChild(capHead);
    const capPre = mk("pre", "gen-pre", captionText);
    capPre.setAttribute("translate", "no");
    capPre.dir = "auto";
    panel.appendChild(capPre);

    // Script
    const scHead = mk("div", "gen-block-head");
    scHead.appendChild(mk("h3", "gen-h3", "Script Reel (≈ 45 s)"));
    const scCopy = mk("button", "btn btn-sm btn-ghost", "📋 Copier");
    scCopy.type = "button";
    scCopy.addEventListener("click", () => copyText(kit.script.text, "Script copié !"));
    scHead.appendChild(scCopy);
    panel.appendChild(scHead);
    const scPre = mk("pre", "gen-pre", kit.script.text);
    scPre.setAttribute("translate", "no");
    scPre.dir = "auto";
    panel.appendChild(scPre);

    genResults.appendChild(panel);
  }

  function renderGenerator() {
    if (!TOPICS.topics.some((tp) => tp.id === state.generator.topicId) && state.generator.topicId !== FREE_TOPIC_ID) {
      state.generator.topicId = TOPICS.topics.length ? TOPICS.topics[0].id : FREE_TOPIC_ID;
    }
    renderTopicChips();
    genFreeBox.hidden = state.generator.topicId !== FREE_TOPIC_ID;
    genAngle.value = state.generator.angle;
    Object.entries(genFreeFields).forEach(([key, node]) => {
      if (node.value !== state.generator.free[key]) node.value = state.generator.free[key];
    });
    const meta = getLangMeta(state.contentLang);
    genLangNote.textContent = TOPICS.ui[state.contentLang]
      ? t("Langue du contenu : {name}", { name: meta.name })
      : t("Langue du contenu : {name} — générateur disponible en {list} seulement : le texte sera généré en français.", {
          name: meta.name,
          list: Object.keys(TOPICS.ui).join(", "),
        });
    renderGeneratorResults();
  }

  genAngle.addEventListener("change", () => {
    state.generator.angle = genAngle.value;
    saveState();
    renderGeneratorResults();
  });

  Object.entries(genFreeFields).forEach(([key, node]) => {
    node.addEventListener("input", () => {
      state.generator.free[key] = node.value;
      saveState();
      clearTimeout(genTimer);
      genTimer = setTimeout(renderGeneratorResults, 250);
    });
  });

  // ==================== LANGUES : COUVERTURE, PRIORITÉS & RELECTURE ====================
  const langModal = $("lang-modal");
  const langTableBody = $("lang-table-body");
  const langSearch = $("lang-search");
  const langFilter = $("lang-filter");

  function langRowMatches(lang, q, filter) {
    if (q) {
      const hay = `${lang.name} ${lang.nativeName} ${lang.frName} ${lang.code}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    switch (filter) {
      case "priority":
        return isPriority(lang.code);
      case "content":
        return hasLocale(lang.code);
      case "todo":
        return !hasLocale(lang.code);
      case "unreviewed":
        return !isReviewed(lang.code);
      case "reviewed":
        return isReviewed(lang.code);
      default:
        return true;
    }
  }

  function togglePriority(code) {
    const list = [...priorityLangs()];
    const i = list.indexOf(code);
    if (i >= 0) list.splice(i, 1);
    else list.push(code);
    state.priority = list;
    saveState();
    rebuildLangSelect();
    renderLangTable();
  }

  function setReview(code, reviewer) {
    const by = reviewer.trim();
    if (!by) {
      showToast(t("Indiquez d'abord le nom du relecteur ou de la relectrice."));
      return false;
    }
    state.reviews[code] = { by: by.slice(0, 80), date: new Date().toISOString().slice(0, 10) };
    saveState();
    return true;
  }

  function clearReview(code) {
    delete state.reviews[code];
    saveState();
  }

  function renderLangTable() {
    const q = langSearch.value.trim().toLowerCase();
    const filter = langFilter.value;
    const rows = LANGUAGES.filter((l) => langRowMatches(l, q, filter));
    langTableBody.innerHTML = "";

    // Résumé de couverture
    const withContent = LANGUAGES.filter((l) => hasLocale(l.code)).length;
    const withGen = LANGUAGES.filter((l) => TOPICS.ui[l.code]).length;
    const reviewedCount = LANGUAGES.filter((l) => isReviewed(l.code)).length;
    $("lang-summary").textContent = t("{content} langues avec modèles · {gen} avec générateur · {rev} relue(s) sur {total}", {
      content: withContent,
      gen: withGen,
      rev: reviewedCount,
      total: LANGUAGES.length,
    });

    rows.forEach((lang) => {
      const tr = document.createElement("tr");

      const tdStar = document.createElement("td");
      const star = mk("button", "star-btn", "★");
      star.type = "button";
      star.setAttribute("aria-pressed", isPriority(lang.code) ? "true" : "false");
      star.setAttribute("aria-label", t("Langue prioritaire : {name}", { name: lang.name }));
      star.addEventListener("click", () => togglePriority(lang.code));
      tdStar.appendChild(star);

      const tdName = document.createElement("td");
      tdName.append(mk("strong", "", lang.name), mk("span", "code", lang.code));
      tdName.setAttribute("translate", "no");

      const tdTpl = mk("td", hasLocale(lang.code) ? "yes" : "no", hasLocale(lang.code) ? "✓" : "—");
      const tdGen = mk("td", TOPICS.ui[lang.code] ? "yes" : "no", TOPICS.ui[lang.code] ? "✓" : "—");

      const tdRev = document.createElement("td");
      const cell = mk("div", "review-cell");
      const rev = state.reviews[lang.code];
      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.maxLength = 80;
      nameInput.placeholder = t("Relu·e par…");
      nameInput.setAttribute("aria-label", t("Relecteur ou relectrice pour {name}", { name: lang.name }));
      nameInput.value = rev ? rev.by : "";
      const revBtn = mk("button", "btn btn-sm " + (rev ? "btn-secondary" : "btn-ghost"), rev ? t("✓ Relue le {date}", { date: rev.date }) : t("Marquer relue"));
      revBtn.type = "button";
      revBtn.addEventListener("click", () => {
        if (isReviewed(lang.code)) clearReview(lang.code);
        else if (!setReview(lang.code, nameInput.value)) return;
        rebuildLangSelect();
        updateLangStatus();
        renderExportGate();
        renderLangTable();
      });
      cell.append(nameInput, revBtn);
      tdRev.appendChild(cell);

      const tdAct = document.createElement("td");
      const act = mk("div", "row-actions");
      const choose = mk("button", "btn btn-sm btn-secondary", t("Choisir"));
      choose.type = "button";
      choose.addEventListener("click", () => {
        langSelect.value = lang.code;
        langSelect.dispatchEvent(new Event("change"));
        closeLangModal();
      });
      const link = mk("a", "byenah-link", "↗ Byenah");
      link.href = lang.byenahUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      act.append(choose, link);
      tdAct.appendChild(act);

      tr.append(tdStar, tdName, tdTpl, tdGen, tdRev, tdAct);
      langTableBody.appendChild(tr);
    });
    if (!rows.length) {
      const tr = document.createElement("tr");
      const td = mk("td", "muted", t("Aucune langue ne correspond."));
      td.colSpan = 6;
      tr.appendChild(td);
      langTableBody.appendChild(tr);
    }
  }

  function openLangModal() {
    renderLangTable();
    openModalEl(langModal, langSearch);
  }

  function closeLangModal() {
    closeModalEl(langModal);
  }

  $("lang-status-chip").addEventListener("click", openLangModal);
  $("lang-close-btn").addEventListener("click", closeLangModal);
  langModal.addEventListener("click", (e) => {
    if (e.target === langModal) closeLangModal();
  });
  langSearch.addEventListener("input", renderLangTable);
  langFilter.addEventListener("change", renderLangTable);

  // ==================== BROUILLONS & DONNÉES ====================
  const dataModal = $("data-modal");
  const draftNameInput = $("draft-name");
  const draftsList = $("drafts-list");
  const storageStatusEl = $("storage-status");
  const MAX_DRAFTS = 50;
  const LAYOUTS = ["verse", "question", "myth", "cover", "list", "quote"];
  const PLAN_FORMATS = ["Carrousel", "Reel", "Post simple", "Story Q&A"];
  const PLAN_STATUSES = ["Idée", "Script prêt", "Visuel exporté", "Publié"];
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  function sanitizeSlide(raw) {
    const o = raw && typeof raw === "object" ? raw : {};
    return {
      layout: LAYOUTS.includes(o.layout) ? o.layout : "question",
      badge: asString(o.badge, 200),
      arabic: asString(o.arabic, 2000),
      title: asString(o.title, 600),
      body: asString(o.body, 4000),
      source: asString(o.source, 600),
      align: ["", "center", "start"].includes(o.align) ? o.align : "",
      fontScale: clampNum(o.fontScale, 0.6, 1.4, 1),
      alt: asString(o.alt, 1000),
      refSurah: asString(o.refSurah === undefined || o.refSurah === null ? "" : String(o.refSurah), 3),
      refAyah: asString(o.refAyah, 12),
      refTranslation: asString(o.refTranslation, 200),
    };
  }

  function sanitizeCaption(c) {
    const o = c && typeof c === "object" ? c : {};
    return {
      hook: asString(o.hook),
      body: asString(o.body),
      ctaIdx: asString(o.ctaIdx, 10),
      hashIdx: asString(o.hashIdx, 10),
      final: asString(o.final, 10000),
    };
  }

  // Travail en cours = ce qu'un brouillon contient
  function currentWork() {
    return {
      contentLang: state.contentLang,
      format: state.format,
      theme: state.theme,
      showSlideNumber: state.showSlideNumber,
      showDecor: state.showDecor,
      activeSlideIndex: state.activeSlideIndex,
      slides: clone(state.slides),
      caption: { ...state.caption },
      generatedTags: state.generatedTags,
    };
  }

  function sanitizeWork(raw) {
    const w = raw && typeof raw === "object" ? raw : {};
    const slides = Array.isArray(w.slides) ? w.slides.slice(0, 30).map(sanitizeSlide) : [];
    if (!slides.length) return null;
    const idx = Number.isInteger(w.activeSlideIndex) ? w.activeSlideIndex : 0;
    return {
      contentLang: LANGUAGES.some((l) => l.code === w.contentLang) ? w.contentLang : "fr",
      format: typeof w.format === "string" && own(FORMATS, w.format) ? w.format : "portrait",
      theme: typeof w.theme === "string" && own(DATA.themes, w.theme) ? w.theme : "emerald",
      showSlideNumber: w.showSlideNumber !== false,
      showDecor: w.showDecor !== false,
      activeSlideIndex: Math.max(0, Math.min(idx, slides.length - 1)),
      slides,
      caption: sanitizeCaption(w.caption),
      generatedTags: asString(w.generatedTags, 600),
    };
  }

  async function applyWork(work) {
    await LOCALES.load(work.contentLang);
    resetChecklist();
    state.contentLang = work.contentLang;
    state.format = work.format;
    state.theme = work.theme;
    state.showSlideNumber = work.showSlideNumber;
    state.showDecor = work.showDecor;
    state.slides = clone(work.slides);
    state.activeSlideIndex = work.activeSlideIndex;
    state.caption = { ...work.caption };
    state.generatedTags = work.generatedTags;

    langSelect.value = state.contentLang;
    populateLocalizedDropdowns();
    restoreCaptionFromState();
    renderScripts();
    applyContentFonts();
    renderGenerator();
    updateLangStatus();
    saveState();
    syncControlsFromState();
    renderCanvas();
    ensureCanvasFonts();
  }

  // ---- Brouillons
  function sanitizeDraft(d) {
    if (!d || typeof d !== "object") return null;
    const data = sanitizeWork(d.data);
    if (!data) return null;
    return {
      id: asString(d.id, 60) || "d-" + Math.random().toString(36).slice(2),
      name: asString(d.name, 80) || "Brouillon",
      savedAt: asString(d.savedAt, 40) || new Date().toISOString(),
      data,
    };
  }

  function loadDrafts() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.map(sanitizeDraft).filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  function storeDrafts(list) {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(list));
      return true;
    } catch {
      showToast("⚠ Enregistrement impossible : stockage du navigateur plein ou bloqué. Exportez vos données.");
      return false;
    }
  }

  function formatDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const ui = window.NoorI18n ? window.NoorI18n.getLang() : "fr";
    const loc = ui === "en" ? "en-US" : ui === "ar" ? "ar" : "fr-FR";
    return d.toLocaleString(loc, { dateStyle: "medium", timeStyle: "short" });
  }

  async function updateStorageStatus() {
    let persisted = t("inconnue");
    try {
      if (navigator.storage && navigator.storage.persisted) {
        persisted = (await navigator.storage.persisted()) ? t("active") : t("non demandée");
      }
    } catch {
      /* ignoré */
    }
    const offline = navigator.serviceWorker && navigator.serviceWorker.controller ? t("prêt") : t("pas encore actif");
    storageStatusEl.textContent = storageOk
      ? t("Sauvegarde automatique : active · Protection contre l'effacement par le navigateur : {p} · Mode hors ligne : {o}.", { p: persisted, o: offline })
      : t("⚠ Sauvegarde automatique indisponible (stockage plein ou bloqué) : exportez vos données régulièrement.");
    storageStatusEl.classList.toggle("warn", !storageOk);
  }

  async function requestPersistence() {
    try {
      if (navigator.storage && navigator.storage.persist) await navigator.storage.persist();
    } catch {
      /* ignoré */
    }
    updateStorageStatus();
  }

  function renderDraftsList() {
    const drafts = loadDrafts().sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1));
    draftsList.innerHTML = "";
    if (!drafts.length) {
      draftsList.appendChild(mk("li", "muted draft-empty", "Aucun brouillon pour l'instant."));
      return;
    }
    drafts.forEach((d) => {
      const li = mk("li", "draft-item");
      const info = mk("div", "draft-info");
      const nameEl = mk("strong", "", d.name);
      nameEl.setAttribute("translate", "no");
      info.appendChild(nameEl);
      const lang = getLangMeta(d.data.contentLang);
      info.appendChild(
        mk("span", "muted", t("{code} · {n} slide(s) · {date}", { code: lang.code.toUpperCase(), n: d.data.slides.length, date: formatDate(d.savedAt) }))
      );

      const btns = mk("div", "draft-actions");
      const openBtn = mk("button", "btn btn-sm btn-secondary", "Ouvrir");
      openBtn.type = "button";
      openBtn.addEventListener("click", async () => {
        closeDataModal();
        await openDraftById(d.id);
      });
      const updBtn = mk("button", "btn btn-sm btn-ghost", "Mettre à jour");
      updBtn.type = "button";
      updBtn.title = "Remplacer le contenu de ce brouillon par le travail en cours";
      updBtn.addEventListener("click", () => {
        if (!askConfirm(t("Remplacer le contenu du brouillon « {name} » par votre travail en cours ?", { name: d.name }))) return;
        const list = loadDrafts().map((x) => (x.id === d.id ? { ...x, savedAt: new Date().toISOString(), data: currentWork() } : x));
        if (storeDrafts(list)) {
          renderDraftsList();
          showToast("Brouillon mis à jour.");
        }
      });
      const delBtn = mk("button", "btn btn-sm btn-danger-ghost", "Supprimer");
      delBtn.type = "button";
      delBtn.addEventListener("click", () => {
        if (!askConfirm(t("Supprimer définitivement le brouillon « {name} » ?", { name: d.name }))) return;
        if (storeDrafts(loadDrafts().filter((x) => x.id !== d.id))) renderDraftsList();
      });
      btns.append(openBtn, updBtn, delBtn);
      li.append(info, btns);
      draftsList.appendChild(li);
    });
  }

  function saveDraftFromInput() {
    const list = loadDrafts();
    if (list.length >= MAX_DRAFTS) {
      showToast(t("Limite de {max} brouillons atteinte : supprimez-en avant d'en créer un nouveau.", { max: MAX_DRAFTS }));
      return;
    }
    const name = draftNameInput.value.trim() || `Brouillon ${list.length + 1}`;
    list.push({ id: "d-" + Date.now().toString(36), name: name.slice(0, 80), savedAt: new Date().toISOString(), data: currentWork() });
    if (storeDrafts(list)) {
      draftNameInput.value = "";
      renderDraftsList();
      showToast(t("Brouillon « {name} » enregistré.", { name }));
      requestPersistence();
    }
  }

  const quranStatusEl = $("quran-text-status");
  const quranLicenseDetails = $("quran-license-details");
  const quranLicenseText = $("quran-license-text");
  const clearQuranBtn = $("clear-quran-btn");

  function updateQuranTextStatus() {
    if (!quranStatusEl) return;
    const Q = window.QuranText;
    if (Q && Q.ready()) {
      const info = Q.info() || {};
      const dateStr = formatDate(info.importedAt);
      quranStatusEl.className = "muted good";
      quranStatusEl.textContent = t("✓ Texte importé : {file} ({count} versets{date}){mem}", {
        file: info.fileName || "Tanzil",
        count: info.count || 0,
        date: dateStr ? ` · ${dateStr}` : "",
        mem: info.persisted === false ? ` · ${t("session uniquement (IndexedDB indisponible)")}` : "",
      });
      if (info.license) {
        quranLicenseText.textContent = info.license;
        quranLicenseDetails.hidden = false;
      } else {
        quranLicenseDetails.hidden = true;
      }
      clearQuranBtn.disabled = false;
    } else {
      quranStatusEl.className = "muted";
      quranStatusEl.textContent = t("Aucun texte coranique importé (la vérification de l'arabe reste inactive).");
      quranLicenseDetails.hidden = true;
      clearQuranBtn.disabled = true;
    }
  }

  function openDataModal(focusName) {
    renderDraftsList();
    updateStorageStatus();
    updateQuranTextStatus();
    openModalEl(dataModal, focusName ? draftNameInput : $("data-close-btn"));
  }

  function closeDataModal() {
    closeModalEl(dataModal);
  }

  $("data-btn").addEventListener("click", () => openDataModal(false));
  $("quick-draft-btn").addEventListener("click", () => openDataModal(true));
  $("data-close-btn").addEventListener("click", closeDataModal);
  dataModal.addEventListener("click", (e) => {
    if (e.target === dataModal) closeDataModal();
  });
  $("save-draft-btn").addEventListener("click", saveDraftFromInput);
  draftNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveDraftFromInput();
  });

  // ---- Export / import fichier JSON
  function exportAllData() {
    const payload = {
      app: "noorstudio",
      version: 3,
      exportedAt: new Date().toISOString(),
      state: {
        ...currentWork(),
        handle: state.handle,
        planner: state.planner,
        checklistDone: state.checklistDone,
        generator: state.generator,
        logo: state.logo,
        reviews: state.reviews,
        priority: state.priority,
      },
      drafts: loadDrafts(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `noorstudio-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast("Sauvegarde exportée : gardez ce fichier en lieu sûr.");
  }

  function sanitizePlanner(list) {
    if (!Array.isArray(list)) return [];
    return list.slice(0, 200).map((item, i) => {
      const o = item && typeof item === "object" ? item : {};
      return {
        id: `imp-${Date.now()}-${i}`,
        day: DAYS_ORDER.includes(o.day) ? o.day : DAYS_ORDER[0],
        format: PLAN_FORMATS.includes(o.format) ? o.format : PLAN_FORMATS[0],
        title: asString(o.title, 300),
        status: PLAN_STATUSES.includes(o.status) ? o.status : PLAN_STATUSES[0],
        notes: asString(o.notes, 1000),
        draftId: asString(o.draftId, 60),
        scriptTitle: asString(o.scriptTitle, 300),
      };
    });
  }

  async function importDataFile(file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast("Fichier trop volumineux (max 10 Mo).");
      return;
    }
    let payload;
    try {
      payload = JSON.parse(await file.text());
    } catch {
      showToast("Fichier illisible : ce n'est pas un JSON valide.");
      return;
    }
    if (!payload || payload.app !== "noorstudio" || !payload.state) {
      showToast("Ce fichier n'est pas une sauvegarde NoorStudio.");
      return;
    }
    const work = sanitizeWork(payload.state);
    if (!work) {
      showToast("La sauvegarde ne contient aucune slide exploitable.");
      return;
    }
    const importedDrafts = Array.isArray(payload.drafts) ? payload.drafts.map(sanitizeDraft).filter(Boolean) : [];
    if (
      !askConfirm(
        t("Importer cette sauvegarde ({date}) ?\n\n• Votre travail en cours, le planning et la checklist seront remplacés (votre travail actuel est d'abord gardé dans un brouillon).\n• {n} brouillon(s) seront ajoutés.", {
          date: formatDate(payload.exportedAt) || t("date inconnue"),
          n: importedDrafts.length,
        })
      )
    ) {
      return;
    }

    // Filet de sécurité : le travail actuel devient un brouillon avant d'être remplacé
    const existing = loadDrafts();
    const backup = {
      id: "d-" + Date.now().toString(36),
      name: `Avant import — ${formatDate(new Date().toISOString())}`,
      savedAt: new Date().toISOString(),
      data: currentWork(),
    };
    const merged = [backup, ...existing];
    // On n'ajoute pas deux fois un brouillon déjà présent (même nom et même date)
    const known = new Set(existing.map((d) => `${d.name}|${d.savedAt}`));
    const usedIds = new Set(merged.map((d) => d.id));
    const idMap = {}; // ancien identifiant → identifiant conservé (pour garder les liens du planning)
    importedDrafts.forEach((d, i) => {
      if (known.has(`${d.name}|${d.savedAt}`)) {
        const twin = existing.find((x) => x.name === d.name && x.savedAt === d.savedAt);
        if (twin) idMap[d.id] = twin.id;
        return;
      }
      let id = d.id;
      if (usedIds.has(id)) id = `d-${Date.now().toString(36)}-${i}`;
      usedIds.add(id);
      idMap[d.id] = id;
      merged.push({ ...d, id });
    });
    storeDrafts(merged.slice(0, MAX_DRAFTS));

    pushHistory();
    const st = payload.state;
    state.handle = asString(st.handle, 40).trim() || state.handle;
    handleInput.value = state.handle;
    state.planner = sanitizePlanner(st.planner).map((item) => ({ ...item, draftId: idMap[item.draftId] || item.draftId }));
    state.logo = sanitizeLogo(st.logo);
    setLogoImage(state.logo && state.logo.dataUrl);
    state.reviews = sanitizeReviews(st.reviews);
    state.priority = Array.isArray(st.priority) ? st.priority.filter((c) => typeof c === "string").slice(0, 200) : null;
    const done = {};
    DATA.checklist.forEach((c) => {
      done[c.id] = Boolean(st.checklistDone && st.checklistDone[c.id]);
    });
    state.checklistDone = done;
    if (st.generator && typeof st.generator === "object") {
      state.generator = {
        topicId: asString(st.generator.topicId, 60) || state.generator.topicId,
        angle: ["myth", "qa", "verse"].includes(st.generator.angle) ? st.generator.angle : "myth",
        free: {
          topic: asString(st.generator.free && st.generator.free.topic, 200),
          myth: asString(st.generator.free && st.generator.free.myth, 400),
          message: asString(st.generator.free && st.generator.free.message, 1200),
          arabic: asString(st.generator.free && st.generator.free.arabic, 1200),
          source: asString(st.generator.free && st.generator.free.source, 300),
        },
      };
    }
    await applyWork(work);
    rebuildLangSelect();
    updateLangStatus();
    renderChecklist();
    renderPlanner();
    renderDraftsList();
    closeDataModal();
    showToast("Sauvegarde importée.");
  }

  $("export-json-btn").addEventListener("click", exportAllData);
  $("import-json-input").addEventListener("change", (e) => {
    importDataFile(e.target.files[0]);
    e.target.value = "";
  });

  $("reset-all-btn").addEventListener("click", () => {
    if (!askConfirm("Effacer TOUTES les données (travail en cours, planning, brouillons) ? Cette action est irréversible. Pensez à exporter d'abord.")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(DRAFTS_KEY);
    } catch {
      /* ignoré */
    }
    window.location.reload();
  });

  $("import-quran-input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file || !window.QuranText) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast(t("Fichier trop volumineux (max 5 Mo)."));
      return;
    }
    try {
      const info = await window.QuranText.importTanzil(await file.text(), file.name);
      updateQuranTextStatus();
      refreshStudioMeta();
      showToast(t("Texte coranique importé ({count} versets).", { count: info.count }));
    } catch (err) {
      showToast(err && err.message ? err.message : t("Impossible de lire ce fichier Tanzil."));
    }
  });

  if (clearQuranBtn) {
    clearQuranBtn.addEventListener("click", async () => {
      if (!window.QuranText || !window.QuranText.ready()) return;
      if (!askConfirm("Retirer le texte coranique de référence de ce navigateur ?")) return;
      await window.QuranText.clear();
      updateQuranTextStatus();
      refreshStudioMeta();
      showToast("Texte coranique retiré.");
    });
  }

  // ==================== LANGUE DE L'INTERFACE ====================
  const uiLangSelect = $("ui-lang-select");

  // Ré-affiche les éléments construits en JavaScript pour qu'ils prennent la nouvelle langue d'interface
  function refreshDynamicUi() {
    rebuildLangSelect();
    updateLangStatus();
    renderChecklist();
    renderPlanner();
    renderGenerator();
    renderScripts();
    syncControlsFromState();
    updateCaptionCount();
    renderCanvas();
    if (!dataModal.classList.contains("hidden")) {
      renderDraftsList();
      updateStorageStatus();
      updateQuranTextStatus();
    }
    if (!langModal.classList.contains("hidden")) renderLangTable();
  }

  uiLangSelect.value = window.NoorI18n ? window.NoorI18n.getLang() : "fr";
  uiLangSelect.addEventListener("change", () => {
    if (!window.NoorI18n) return;
    window.NoorI18n.setLang(uiLangSelect.value);
    state.uiLang = uiLangSelect.value;
    saveState();
    refreshDynamicUi();
  });

  // ==================== INITIALISATION ====================
  populateLocalizedDropdowns();
  restoreCaptionFromState();
  syncControlsFromState();
  applyContentFonts();
  renderScripts();
  renderChecklist();
  renderPlanner();
  renderGenerator();
  updateHistoryButtons();
  setLogoImage(state.logo && state.logo.dataUrl);
  syncLogoControls();
  updateLangStatus();
  renderExportGate();

  renderCanvas();
  ensureCanvasFonts();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderCanvas());
  }

  // Application installable et utilisable hors ligne (nécessite http(s) : inactif en ouvrant le fichier directement)
  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
