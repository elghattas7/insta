(async () => {
  const DATA = window.STUDIO_DATA;
  const LOCALES = window.STUDIO_LOCALES;
  const STORAGE_KEY = "noorstudio_state_v2";
  const DRAFTS_KEY = "noorstudio_drafts_v1";
  const ROTATION_KEY = "noorstudio_rotation_v1";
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
      caption: { hook: "", body: "", ctaIdx: "", hashIdx: "", final: "", edited: false },
      autoBackup: { enabled: false, intervalMin: 15, fileName: "", lastSavedAt: "", lastSignature: "" },
      uiLang: null,
      logo: null,
      reviews: {},
      priority: null,
      generatedTags: "",
      generator: {
        topicId: TOPICS.topics.length ? TOPICS.topics[0].id : FREE_TOPIC_ID,
        angle: "myth",
        favorites: [],
        free: { topic: "", myth: "", message: "", arabic: "", source: "" },
      },
      reelPrefs: {
        voiceByLang: {},
        musicVolume: 0.35,
        burnSubtitles: false,
        template: "classic",
        format: "vertical",
        transition: "auto",
        bgMode: "auto",
        voiceMode: "single",
        durationMode: "full",
        sfx: false,
      },
    };
  }

  const VALID_ANGLES = ["myth", "qa", "verse", "quiz", "word", "steps", "bridge", "story", "quote"];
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

  // Préférences Reel : voix (femme/homme + vitesse) mémorisée par langue, volume musique, sous-titres,
  // style visuel, format, transition, fond, mode audio et effets sonores.
  function sanitizeReelPrefs(p) {
    const RV = window.ReelVideo || {};
    const out = {
      voiceByLang: {},
      musicVolume: 0.35,
      burnSubtitles: false,
      template: "classic",
      format: "vertical",
      transition: "auto",
      bgMode: "auto",
      voiceMode: "single",
      durationMode: "full",
      sfx: false,
    };
    if (!p || typeof p !== "object") return out;
    const src = p.voiceByLang && typeof p.voiceByLang === "object" ? p.voiceByLang : {};
    Object.keys(src)
      .slice(0, 60)
      .forEach((code) => {
        const e = src[code];
        if (/^[a-z]{2,4}$/.test(code) && e && typeof e === "object") {
          out.voiceByLang[code] = {
            gender: e.gender === "male" ? "male" : "female",
            speed: Math.min(1.3, Math.max(0.7, Number(e.speed) || 1)),
          };
        }
      });
    out.musicVolume = Math.min(1, Math.max(0, Number(p.musicVolume)));
    if (!Number.isFinite(out.musicVolume)) out.musicVolume = 0.35;
    out.burnSubtitles = Boolean(p.burnSubtitles);
    out.template = Object.prototype.hasOwnProperty.call(RV.TEMPLATES || {}, p.template) ? p.template : "classic";
    out.format = Object.prototype.hasOwnProperty.call(RV.FORMATS || {}, p.format) ? p.format : "vertical";
    out.transition = Object.prototype.hasOwnProperty.call(RV.TRANSITIONS || {}, p.transition) ? p.transition : "auto";
    out.bgMode = Object.prototype.hasOwnProperty.call(RV.BG_MODES || {}, p.bgMode) ? p.bgMode : "auto";
    out.voiceMode = ["single", "dialogue", "none"].includes(p.voiceMode) ? p.voiceMode : "single";
    out.durationMode = ["full", "short"].includes(p.durationMode) ? p.durationMode : "full";
    out.sfx = Boolean(p.sfx);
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
          edited: Boolean(parsed.caption && parsed.caption.edited),
        },
        generatedTags: asString(parsed.generatedTags, 600),
        autoBackup: {
          enabled: Boolean(parsed.autoBackup && parsed.autoBackup.enabled),
          intervalMin: [5, 15, 30, 60].includes(Number(parsed.autoBackup && parsed.autoBackup.intervalMin))
            ? Number(parsed.autoBackup.intervalMin)
            : 15,
          fileName: asString(parsed.autoBackup && parsed.autoBackup.fileName, 120),
          lastSavedAt: asString(parsed.autoBackup && parsed.autoBackup.lastSavedAt, 40),
          lastSignature: asString(parsed.autoBackup && parsed.autoBackup.lastSignature, 80),
        },
        uiLang: ["fr", "en", "ar"].includes(parsed.uiLang) ? parsed.uiLang : null,
        logo: sanitizeLogo(parsed.logo),
        reviews: sanitizeReviews(parsed.reviews),
        published: Array.isArray(parsed.published) ? parsed.published.filter((c) => typeof c === "string").slice(0, 500) : [],
        priority: Array.isArray(parsed.priority) ? parsed.priority.filter((c) => typeof c === "string").slice(0, 200) : null,
        generator: {
          topicId: asString(parsed.generator && parsed.generator.topicId, 60) || base.generator.topicId,
          angle: VALID_ANGLES.includes(parsed.generator && parsed.generator.angle)
            ? parsed.generator.angle
            : "myth",
          favorites: Array.isArray(parsed.generator && parsed.generator.favorites)
            ? parsed.generator.favorites.filter((id) => typeof id === "string").slice(0, 200)
            : [],
          free: {
            topic: asString(parsed.generator && parsed.generator.free && parsed.generator.free.topic, 200),
            myth: asString(parsed.generator && parsed.generator.free && parsed.generator.free.myth, 400),
            message: asString(parsed.generator && parsed.generator.free && parsed.generator.free.message, 1200),
            arabic: asString(parsed.generator && parsed.generator.free && parsed.generator.free.arabic, 1200),
            source: asString(parsed.generator && parsed.generator.free && parsed.generator.free.source, 300),
          },
        },
        reelPrefs: sanitizeReelPrefs(parsed.reelPrefs),
      };
    } catch {
      return defaultState();
    }
  }

  const state = loadState();
  // Le français est chargé au démarrage (repli) ; la langue sauvegardée et le texte coranique (si importé) sont chargés avant le premier affichage
  await Promise.all([
    LOCALES.load(state.contentLang),
    window.STUDIO_TOPICS_I18N ? window.STUDIO_TOPICS_I18N.load(state.contentLang) : Promise.resolve(false),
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

  let activeReelCleanup = null;

  function switchTab(tabName, moveFocus = false) {
    if (tabName !== "generator" && activeReelCleanup) activeReelCleanup({ pauseOnly: true });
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

    // Charge les traductions du générateur à la demande (topics-i18n/<code>.js)
    if (window.STUDIO_TOPICS_I18N) await window.STUDIO_TOPICS_I18N.load(code);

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
      btn.title = t("Glissez pour déplacer la slide {n}", { n: idx + 1 });
      btn.addEventListener("click", () => {
        state.activeSlideIndex = idx;
        saveState();
        syncControlsFromState();
        renderCanvas();
      });
      attachSlideDrag(btn, idx);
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

  // ---- Polices : Plus Jakarta Sans, Playfair Display et Amiri sont auto-hébergées (fonts/fonts.css).
  // Les écritures non latines utilisent les polices système de byenah-languages.js : aucune requête vers Google.
  const fontLinkPromises = new Map();

  // Conservé pour compatibilité : les familles sont désormais servies localement.
  function loadGoogleFont(family) {
    return Promise.resolve(family);
  }

  function collectSlidesText() {
    const langData = getLangData(state.contentLang);
    const headers = langData.canvas ? `${langData.canvas.mythHeader} ${langData.canvas.realityHeader}` : "";
    return (
      state.slides.map((sl) => [sl.badge, sl.title, sl.body, sl.source].join(" ")).join(" ") + " " + headers
    ).trim();
  }

  // Les polices auto-hébergées doivent être prêtes avant de dessiner dans le canvas.
  async function ensureCanvasFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const latin = "Aa Éé 123";
    const tasks = [
      document.fonts.load('700 46px "Playfair Display"', latin),
      document.fonts.load('600 46px "Playfair Display"', latin),
      document.fonts.load('400 32px "Plus Jakarta Sans"', latin),
      document.fonts.load('500 32px "Plus Jakarta Sans"', latin),
      document.fonts.load('600 24px "Plus Jakarta Sans"', latin),
      document.fonts.load('700 22px "Plus Jakarta Sans"', latin),
      document.fonts.load('400 46px "Amiri"', "بسم الله"),
      document.fonts.load('700 46px "Amiri"', "بسم الله"),
    ];
    // Les écritures non latines s'appuient sur les polices système (Nirmala UI, Microsoft YaHei, Tahoma…).
    await Promise.allSettled(tasks);
    renderCanvas();
  }

  // Après une saisie : redessiner une fois la police systeme stabilisée (aucun téléchargement réseau).
  let fontRefreshTimer = null;
  function scheduleFontRefresh() {
    clearTimeout(fontRefreshTimer);
    fontRefreshTimer = setTimeout(() => renderCanvas(), 450);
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
    scheduleIgPreview();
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

  // ---- Format & qualité d'export (PNG sans perte, JPG ou WebP)
  const exportFormatSelect = $("export-format");
  const exportQualityInput = $("export-quality");
  const exportQualityValue = $("export-quality-value");
  const exportFormatNote = $("export-format-note");

  function exportFormatInfo() {
    const type = (exportFormatSelect && exportFormatSelect.value) || "image/png";
    const q = exportQualityInput ? Number(exportQualityInput.value) / 100 : 0.9;
    const ext = type === "image/jpeg" ? "jpg" : type === "image/webp" ? "webp" : "png";
    return { type, quality: type === "image/png" ? undefined : q, ext };
  }

  function updateExportFormatNote() {
    const { type, quality, ext } = exportFormatInfo();
    if (exportQualityValue && exportQualityInput) exportQualityValue.textContent = `${exportQualityInput.value} %`;
    if (exportQualityInput) exportQualityInput.disabled = type === "image/png";
    if (!exportFormatNote) return;
    exportFormatNote.textContent =
      type === "image/png"
        ? t("PNG : qualité maximale, fichiers plus lourds.")
        : t("Format {ext} · qualité {q} % : fichiers plus légers, parfaits pour le web.", {
            ext: ext.toUpperCase(),
            q: Math.round((quality || 0) * 100),
          });
  }

  if (exportFormatSelect) exportFormatSelect.addEventListener("change", updateExportFormatNote);
  if (exportQualityInput) exportQualityInput.addEventListener("input", updateExportFormatNote);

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
    const { type, quality, ext } = exportFormatInfo();
    const blob = await canvasToBlob(canvas, type, quality);
    if (!blob) {
      showToast(t("Impossible de générer l'image dans ce format."));
      return;
    }
    downloadBlob(blob, `instagram-${state.contentLang}-slide-${state.activeSlideIndex + 1}.${ext}`);
    showToast(t("Slide {n} exportée en {ext} !", { n: state.activeSlideIndex + 1, ext: ext.toUpperCase() }));
  });

  $("export-all-btn").addEventListener("click", async () => {
    if (!requireExportReady()) return;
    showToast(t("Préparation de l'archive…"));
    try {
      const { type, quality, ext } = exportFormatInfo();
      const pages = await renderAllSlides(type, quality);
      const enc = new TextEncoder();
      const files = [];
      for (let i = 0; i < pages.length; i++) {
        files.push({
          name: `slide-${String(i + 1).padStart(2, "0")}.${ext}`,
          data: new Uint8Array(await pages[i].blob.arrayBuffer()),
        });
      }
      if (capFinal.value.trim()) files.push({ name: "legende.txt", data: enc.encode(capFinal.value + "\n") });
      files.push({ name: "texte-alternatif.txt", data: enc.encode(buildAltTextFile()) });
      files.push({ name: "LISEZ-MOI.txt", data: enc.encode(buildReadme()) });
      downloadBlob(window.ExportTools.makeZip(files), `noorstudio-${exportStamp()}.zip`);
      showToast(t("Archive ZIP exportée ({n} slide(s) en {ext}).", { n: pages.length, ext: ext.toUpperCase() }));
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
    if (!confirmReplaceEditedFinal()) {
      showToast(t("Retouches conservées : l'aperçu final n'a pas été remplacé."));
      return;
    }
    const s = currentSlide();
    $("cap-hook").value = s.title || "";
    const parts = [];
    if (s.body) parts.push(s.body);
    if (s.source) parts.push(`📌 ${s.source}`);
    $("cap-body").value = parts.join("\n\n");
    buildCaption({ force: true });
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
  // true quand l'aperçu final a été retouché à la main depuis le dernier assemblage
  let capFinalEdited = false;

  // ---------- Aperçu de la publication Instagram (fil + grille de profil) ----------
  const igMediaCanvas = $("ig-media-canvas");
  const igCaptionTextEl = $("ig-caption-text");
  const igMoreBtn = $("ig-more-btn");
  const igGrid = $("ig-grid");
  const igHandleEl = $("ig-handle");
  const igProfileHandleEl = $("ig-profile-handle");
  const igCaptionHandleEl = $("ig-caption-handle");
  const igSlideCountEl = $("ig-slide-count");
  const igPostCountEl = $("ig-post-count");
  const igCaptionCountEl = $("ig-caption-count");
  const igCaptionStateEl = $("ig-caption-state");
  const igLatestEl = $("ig-latest");
  const igAspectButtons = [...document.querySelectorAll("[data-ig-aspect]")];
  const IG_CAPTION_LIMIT = 125;
  const IG_CAPTION_MAX = 2200;
  let igExpanded = false;
  let igCaptionEditing = false;
  let igAspect = "4:5";
  var igPreviewTimer = null;

  function igHandleValue() {
    return state.handle || "@decouvrir.lislam";
  }

  function igCaptionValue() {
    const finalText = (capFinal.value || "").trim();
    if (finalText) return finalText;
    return [capHook.value, capBody.value].filter(Boolean).join("\n").trim();
  }

  // Coupe la légende sur un mot, avant le « plus » d'Instagram (≈ 125 caractères)
  function igTruncateCaption(text) {
    const clean = String(text || "").replace(/\r/g, "").trim();
    if (clean.length <= IG_CAPTION_LIMIT) return { text: clean, truncated: false };
    let cut = clean.slice(0, IG_CAPTION_LIMIT);
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > IG_CAPTION_LIMIT * 0.6) cut = cut.slice(0, lastSpace);
    return { text: cut.replace(/[\s,;:.!?…-]+$/, ""), truncated: true };
  }

  function updateIgCaptionCounter() {
    const len = [...igCaptionValue()].length;
    if (igCaptionCountEl) {
      igCaptionCountEl.textContent = t("{n} / {max} caractères", { n: len, max: IG_CAPTION_MAX });
      const tools = igCaptionCountEl.parentElement;
      if (tools) tools.classList.toggle("over-limit", len > IG_CAPTION_MAX);
    }
    if (igCaptionStateEl) {
      igCaptionStateEl.textContent = igCaptionEditing
        ? t("Retouche en cours : le texte est enregistré automatiquement.")
        : t("Cliquez ✏️ pour retoucher la légende ici même.");
    }
  }

  function updateIgCaption() {
    const handle = igHandleValue();
    igHandleEl.textContent = handle;
    igProfileHandleEl.textContent = handle;
    igCaptionHandleEl.textContent = handle;
    const full = igCaptionValue();
    if (igCaptionEditing) {
      igMoreBtn.hidden = false;
      igMoreBtn.textContent = t("terminé");
    } else if (igExpanded) {
      igCaptionTextEl.textContent = full ? full + " " : "";
      igMoreBtn.hidden = !full;
      igMoreBtn.textContent = t("moins");
    } else {
      const cut = igTruncateCaption(full);
      igCaptionTextEl.textContent = cut.text ? cut.text + (cut.truncated ? "…" : "") : t("Votre légende apparaîtra ici.");
      igMoreBtn.hidden = !cut.truncated;
      igMoreBtn.textContent = t("plus");
    }
    updateIgCaptionCounter();
  }

  function onIgCaptionInput() {
    const text = String(igCaptionTextEl.innerText || "")
      .replace(/\u00a0/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/\s+$/, "");
    capFinal.value = text;
    capFinalEdited = Boolean(text.trim());
    saveCaptionState();
    updateCaptionCount();
    updateIgCaptionCounter();
  }

  function startIgCaptionEdit() {
    igCaptionEditing = true;
    igExpanded = true;
    igCaptionTextEl.contentEditable = "true";
    igCaptionTextEl.spellcheck = true;
    igCaptionTextEl.textContent = igCaptionValue();
    igMoreBtn.hidden = false;
    igMoreBtn.textContent = t("terminé");
    igCaptionTextEl.focus();
    try {
      const range = document.createRange();
      range.selectNodeContents(igCaptionTextEl);
      range.collapse(false);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch {
      /* sélection indisponible */
    }
    updateIgCaptionCounter();
  }

  function endIgCaptionEdit() {
    if (!igCaptionEditing) return;
    igCaptionEditing = false;
    igCaptionTextEl.contentEditable = "false";
    igExpanded = false;
    updateIgCaption();
  }

  function setIgAspect(aspect) {
    igAspect = aspect === "1:1" ? "1:1" : "4:5";
    if (igMediaCanvas) {
      const w = igMediaCanvas.width || 540;
      igMediaCanvas.height = igAspect === "1:1" ? w : Math.round((w * 5) / 4);
    }
    igAspectButtons.forEach((btn) => {
      const on = btn.dataset.igAspect === igAspect;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderIgMedia();
  }

  function renderIgMedia() {
    if (!igMediaCanvas) return;
    const off = document.createElement("canvas");
    renderSlideToCanvas(currentSlide(), state.activeSlideIndex, state.slides.length, off);
    const cw = igMediaCanvas.width;
    const ch = igMediaCanvas.height;
    const targetRatio = cw / ch;
    let sw = off.width;
    let sh = off.height;
    if (sw / sh > targetRatio) sw = sh * targetRatio;
    else sh = sw / targetRatio;
    const cx = igMediaCanvas.getContext("2d");
    cx.clearRect(0, 0, cw, ch);
    cx.drawImage(off, (off.width - sw) / 2, (off.height - sh) / 2, sw, sh, 0, 0, cw, ch);
    igSlideCountEl.textContent = `${state.activeSlideIndex + 1}/${state.slides.length}`;
  }

  function moveSlide(from, to) {
    if (!Number.isInteger(from) || !Number.isInteger(to) || from === to) return;
    if (from < 0 || to < 0 || from >= state.slides.length || to >= state.slides.length) return;
    pushHistory();
    const active = currentSlide();
    const [moved] = state.slides.splice(from, 1);
    state.slides.splice(to, 0, moved);
    const activeIdx = state.slides.indexOf(active);
    state.activeSlideIndex = activeIdx >= 0 ? activeIdx : Math.min(to, state.slides.length - 1);
    saveState();
    syncControlsFromState();
    renderCanvas();
  }

  function attachSlideDrag(btn, index) {
    btn.draggable = true;
    btn.addEventListener("dragstart", (e) => {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(index));
      btn.classList.add("dragging");
    });
    btn.addEventListener("dragend", () => btn.classList.remove("dragging"));
    btn.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      btn.classList.add("drop-target");
    });
    btn.addEventListener("dragleave", () => btn.classList.remove("drop-target"));
    btn.addEventListener("drop", (e) => {
      e.preventDefault();
      btn.classList.remove("drop-target");
      const from = Number(e.dataTransfer.getData("text/plain"));
      if (Number.isInteger(from)) moveSlide(from, index);
    });
  }

  function buildIgGrid() {
    if (!igGrid) return;
    const oldMore = igGrid.parentElement && igGrid.parentElement.querySelector(".ig-grid-more");
    if (oldMore) oldMore.remove();
    igGrid.innerHTML = "";
    const total = state.slides.length;
    igPostCountEl.textContent = String(total);
    const limit = Math.min(total, 9);
    for (let i = 0; i < limit; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ig-grid-cell" + (i === state.activeSlideIndex ? " active" : "");
      btn.setAttribute("aria-label", t("Modifier la slide {n}", { n: i + 1 }));
      btn.title = t("Modifier la slide {n} — glissez pour réordonner", { n: i + 1 });
      const cell = document.createElement("canvas");
      cell.width = 160;
      cell.height = 160;
      const off = document.createElement("canvas");
      renderSlideToCanvas(state.slides[i], i, total, off);
      const side = Math.min(off.width, off.height);
      cell
        .getContext("2d")
        .drawImage(off, (off.width - side) / 2, (off.height - side) / 2, side, side, 0, 0, cell.width, cell.height);
      btn.appendChild(cell);
      btn.addEventListener("click", () => {
        state.activeSlideIndex = i;
        saveState();
        syncControlsFromState();
        renderCanvas();
      });
      attachSlideDrag(btn, i);
      igGrid.appendChild(btn);
    }
    if (total > 9) {
      const more = document.createElement("p");
      more.className = "muted ig-grid-more";
      more.textContent = t("+ {n} autres slides dans la publication", { n: total - 9 });
      igGrid.after(more);
    }
  }

  function renderIgLatestPosts() {
    if (!igLatestEl) return;
    igLatestEl.innerHTML = "";
    let drafts = [];
    try {
      drafts = loadDrafts()
        .sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1))
        .slice(0, 3);
    } catch {
      drafts = [];
    }
    if (!drafts.length) {
      igLatestEl.appendChild(
        mk("p", "muted ig-latest-empty", t("Aucun brouillon récent : enregistrez un brouillon pour retrouver ici vos 3 derniers posts."))
      );
      return;
    }
    drafts.forEach((d) => {
      const btn = mk("button", "ig-latest-card");
      btn.type = "button";
      btn.title = t("Ouvrir le brouillon « {name} »", { name: d.name });
      const c = document.createElement("canvas");
      c.width = 150;
      c.height = 188;
      const slide = d.data && Array.isArray(d.data.slides) && d.data.slides.length ? d.data.slides[0] : null;
      if (slide) {
        const off = document.createElement("canvas");
        renderSlideToCanvas(slide, 0, d.data.slides.length, off);
        const cx = c.getContext("2d");
        const scale = Math.max(c.width / off.width, c.height / off.height);
        const dw = off.width * scale;
        const dh = off.height * scale;
        cx.drawImage(off, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
      }
      const label = mk("span", "", d.name);
      label.setAttribute("translate", "no");
      btn.append(c, label);
      btn.addEventListener("click", async () => {
        await openDraftById(d.id);
        scheduleIgPreview();
      });
      igLatestEl.appendChild(btn);
    });
  }

  function updateIgPreview() {
    updateIgCaption();
    renderIgMedia();
    buildIgGrid();
    renderIgLatestPosts();
  }

  function scheduleIgPreview() {
    clearTimeout(igPreviewTimer);
    igPreviewTimer = setTimeout(updateIgPreview, 220);
  }

  if (igMoreBtn) {
    igMoreBtn.addEventListener("click", () => {
      if (igCaptionEditing) {
        endIgCaptionEdit();
        return;
      }
      igExpanded = !igExpanded;
      updateIgCaption();
    });
  }
  const igCaptionEditBtn = $("ig-caption-edit");
  if (igCaptionEditBtn) {
    igCaptionEditBtn.addEventListener("click", () => {
      if (igCaptionEditing) endIgCaptionEdit();
      else startIgCaptionEdit();
    });
  }
  const igCaptionCopyBtn = $("ig-caption-copy");
  if (igCaptionCopyBtn) {
    igCaptionCopyBtn.addEventListener("click", async () => {
      const text = igCaptionValue();
      if (!text) return showToast(t("La légende est vide pour le moment."));
      try {
        await navigator.clipboard.writeText(text);
        showToast(t("Légende complète copiée !"));
      } catch {
        // 1) Repli classique : zone de texte temporaire + execCommand
        let copied = false;
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          copied = document.execCommand("copy");
          ta.remove();
        } catch {}
        if (copied) return showToast(t("Légende complète copiée !"));
        // 2) Dernier repli : sélectionne la légende pour un Ctrl+C manuel
        if (igCaptionTextEl) {
          try {
            const range = document.createRange();
            range.selectNodeContents(igCaptionTextEl.parentElement || igCaptionTextEl);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          } catch {}
        }
        showToast(t("Sélectionnez le texte et copiez avec Ctrl+C."));
      }
    });
  }
  if (igCaptionTextEl) {
    igCaptionTextEl.addEventListener("input", onIgCaptionInput);
    igCaptionTextEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        endIgCaptionEdit();
      }
    });
  }
  igAspectButtons.forEach((btn) => {
    btn.addEventListener("click", () => setIgAspect(btn.dataset.igAspect));
  });
  const igPreviewBtn = $("ig-preview-btn");
  if (igPreviewBtn) {
    igPreviewBtn.addEventListener("click", () => {
      updateIgPreview();
      const el = $("ig-preview");
      // Laisse la mise en page se stabiliser avant de défiler (le rendu de la grille est lourd)
      if (el) {
        setTimeout(() => {
          const header = document.querySelector(".topbar");
          const offset = (header ? header.getBoundingClientRect().height : 0) + 16;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }, 80);
      }
    });
  }
  [capFinal, capHook, capBody].forEach((node) => {
    if (!node) return;
    node.addEventListener("input", () => {
      if (igCaptionEditing) endIgCaptionEdit();
      igExpanded = false;
      updateIgCaption();
    });
  });


  // ---------- Bibliothèque de légendes : accroches, CTA par objectif, mix de hashtags (caption-library.js) ----------
  const CAPLIB = window.STUDIO_CAPTION_LIB || null;
  const GOALS = ["question", "save", "share"];
  const GOAL_CODE = { question: "q", save: "s", share: "p" };
  const ROTATION_MEMORY = { hook: 12, cta: 3, group: 2 };
  let rotationCache = null;

  // Mémoire des derniers choix (accroches, CTA, groupes) pour ne pas se répéter ; stockée à part du reste
  function rotation() {
    if (rotationCache) return rotationCache;
    let raw = {};
    try {
      raw = JSON.parse(localStorage.getItem(ROTATION_KEY) || "{}") || {};
    } catch {
      raw = {};
    }
    const list = (v, n) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, n) : []);
    const cta = raw.cta && typeof raw.cta === "object" ? raw.cta : {};
    const mix = raw.mix && typeof raw.mix === "object" ? raw.mix : {};
    rotationCache = {
      hook: list(raw.hook, ROTATION_MEMORY.hook),
      cta: { question: list(cta.question, 3), save: list(cta.save, 3), share: list(cta.share, 3) },
      group: list(raw.group, ROTATION_MEMORY.group),
      goalCursor: Number.isInteger(raw.goalCursor) ? Math.abs(raw.goalCursor) % GOALS.length : 0,
      auto: raw.auto !== false,
      mix: { sel: asString(mix.sel, 10), topic: asString(mix.topic, 600), lang: asString(mix.lang, 8), tags: asString(mix.tags, 600) },
    };
    return rotationCache;
  }
  function saveRotation() {
    try {
      localStorage.setItem(ROTATION_KEY, JSON.stringify(rotation()));
    } catch {
      /* stockage indisponible : l'alternance repart de zéro */
    }
  }
  const remember = (list, key, n) => [key, ...list.filter((k) => k !== key)].slice(0, n);

  const libAvailable = () => Boolean(CAPLIB && CAPLIB.supports && CAPLIB.supports(state.contentLang));
  const libLang = () => CAPLIB.lang(state.contentLang);

  function libTopicContext(topicId, freeText) {
    const topic = TOPICS.topics.find((tp) => tp.id === topicId) || null;
    const fallback = topic ? topicText(topic).label : freeText;
    return {
      topic,
      subject: CAPLIB.subjectFor(topic ? topic.id : "", libLang(), fallback),
      soft: Boolean(topic && (topic.sensitive || CAPLIB.softTopics.includes(topic.id))),
    };
  }
  function currentTopicContext() {
    const g = state.generator;
    return g.topicId === FREE_TOPIC_ID ? libTopicContext("", g.free.topic) : libTopicContext(g.topicId, "");
  }

  function pickHook(ctx, style) {
    if (!ctx.subject) return null;
    const lang = libLang();
    let items = CAPLIB.hooksFor(lang, { style: style || "all", soft: ctx.soft });
    if (!items.length) items = CAPLIB.hooksFor(lang, { soft: ctx.soft });
    const rot = rotation();
    const key = (h) => lang + ":" + h.id;
    const pick = CAPLIB.pickRotating(items, rot.hook, key);
    if (!pick) return null;
    rot.hook = remember(rot.hook, key(pick), ROTATION_MEMORY.hook);
    saveRotation();
    return CAPLIB.fillHook(pick.text, ctx.subject);
  }

  const ctaValue = (goal, i) => "l" + GOAL_CODE[goal] + i;
  function parseCtaValue(v) {
    const m = /^l([qsp])(\d+)$/.exec(v || "");
    if (!m || !libAvailable()) return null;
    const goal = GOALS.find((g) => GOAL_CODE[g] === m[1]);
    const text = CAPLIB.ctas[libLang()][goal][Number(m[2])];
    return text ? { goal, text } : null;
  }
  function pickCta(goal) {
    const items = (CAPLIB.ctas[libLang()][goal] || []).map((text, i) => ({ i, text }));
    const rot = rotation();
    const key = (it) => goal + it.i;
    const pick = CAPLIB.pickRotating(items, rot.cta[goal], key);
    if (!pick) return null;
    rot.cta[goal] = remember(rot.cta[goal], key(pick), ROTATION_MEMORY.cta);
    saveRotation();
    return { value: ctaValue(goal, pick.i), text: pick.text };
  }
  // Objectif suivant quand aucun n'est imposé : question → enregistrement → partage → …
  function nextGoal() {
    const rot = rotation();
    const goal = GOALS[rot.goalCursor % GOALS.length];
    rot.goalCursor = (rot.goalCursor + 1) % GOALS.length;
    return goal;
  }

  const topicTagsFor = (ctx) => state.generatedTags || (ctx.topic ? topicText(ctx.topic).tags || "" : "");
  // sel : "mix" (groupe alterné) ou "g<n>" (groupe choisi). Le résultat est mémorisé tant que ni le sujet ni le choix ne changent.
  function mixFor(sel, topicTags, reroll) {
    const rot = rotation();
    const lang = libLang();
    if (!reroll && rot.mix.sel === sel && rot.mix.topic === topicTags && rot.mix.lang === lang && rot.mix.tags) return rot.mix.tags;
    const groups = CAPLIB.tagGroups[lang];
    let gi = /^g\d+$/.test(sel) ? Number(sel.slice(1)) : -1;
    if (!groups[gi]) {
      gi = CAPLIB.pickRotating(groups.map((_, i) => i), rot.group, (i) => "g" + i);
      rot.group = remember(rot.group, "g" + gi, ROTATION_MEMORY.group);
    }
    const tags = CAPLIB.mixTags(topicTags, groups[gi].tags, { max: HASHTAG_RECOMMENDED });
    rot.mix = { sel, topic: topicTags, lang, tags };
    saveRotation();
    return tags;
  }
  const isMixSel = (v) => v === "mix" || /^g\d+$/.test(v);

  function populateLibraryControls() {
    const on = libAvailable();
    const ids = ["cap-hook-style", "cap-hook-shuffle", "cap-cta-goal", "cap-cta-shuffle", "cap-hashtag-shuffle"];
    const availableNames = CAPLIB && CAPLIB.languages
      ? CAPLIB.languages().map((code) => getLangMeta(code).name.split(" — ")[0]).join(", ")
      : "français, anglais";
    ids.forEach((id) => {
      $(id).disabled = !on;
      $(id).title = on ? "" : t("Bibliothèque disponible en {list}.", { list: availableNames });
    });
    $("cap-auto-vary").checked = rotation().auto;
    if (!on) return;
    const lang = libLang();
    const fill = (sel, first, entries) => {
      const prev = sel.value;
      sel.innerHTML = "";
      [first, ...entries].forEach(([value, label]) => {
        const o = document.createElement("option");
        o.value = value;
        o.textContent = label;
        sel.appendChild(o);
      });
      sel.value = [...sel.options].some((o) => o.value === prev) ? prev : first[0];
    };
    fill($("cap-hook-style"), ["all", t("Tous les styles")], Object.entries(CAPLIB.hookStyles[lang]));
    fill($("cap-cta-goal"), ["", t("Objectif : au choix")], GOALS.map((g) => [g, CAPLIB.ctaGoals[lang][g]]));

    GOALS.forEach((goal) => {
      const og = document.createElement("optgroup");
      og.label = CAPLIB.ctaGoals[lang][goal];
      CAPLIB.ctas[lang][goal].forEach((text, i) => {
        const o = document.createElement("option");
        o.value = ctaValue(goal, i);
        o.textContent = text.length > 70 ? text.slice(0, 67) + "…" : text;
        og.appendChild(o);
      });
      capCtaSelect.appendChild(og);
    });

    const mix = document.createElement("option");
    mix.value = "mix";
    mix.textContent = t("🔀 Mix : hashtags du sujet + groupe alterné");
    capHashtagSelect.appendChild(mix);
    const gg = document.createElement("optgroup");
    gg.label = t("Groupes de hashtags à alterner");
    CAPLIB.tagGroups[lang].forEach((grp, i) => {
      const o = document.createElement("option");
      o.value = "g" + i;
      o.textContent = grp.label;
      gg.appendChild(o);
    });
    capHashtagSelect.appendChild(gg);
  }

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
    populateLibraryControls();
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
      edited: capFinalEdited,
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
    capFinalEdited = Boolean(c.edited);
    updateCaptionCount();
  }

  // Confirmation avant de remplacer un aperçu final retouché à la main
  function confirmReplaceEditedFinal() {
    if (!capFinalEdited || !capFinal.value.trim()) return true;
    return askConfirm(
      "L'aperçu final contient des retouches manuelles.\n\nLe remplacer par la légende assemblée ?\n\n(Annuler : vos retouches sont conservées.)"
    );
  }

  function buildCaption(opts) {
    const force = Boolean(opts && opts.force === true);
    if (!force && !confirmReplaceEditedFinal()) {
      showToast(t("Retouches conservées : l'aperçu final n'a pas été remplacé."));
      return false;
    }
    const reroll = Boolean(opts && opts.rerollTags === true);
    const langData = getLangData(state.contentLang);
    const blocks = [];
    if (capHook.value.trim()) blocks.push(capHook.value.trim());
    if (capBody.value.trim()) blocks.push(capBody.value.trim());

    const ctaIdx = capCtaSelect.value;
    const libCta = parseCtaValue(ctaIdx);
    if (libCta) {
      blocks.push(libCta.text);
    } else if (ctaIdx !== "" && langData.ctas[ctaIdx]) {
      blocks.push(langData.ctas[ctaIdx].text);
    }

    const hashIdx = capHashtagSelect.value;
    if (isMixSel(hashIdx) && libAvailable()) {
      const mixed = mixFor(hashIdx, topicTagsFor(currentTopicContext()), reroll);
      if (mixed) blocks.push(".\n.\n" + mixed);
    } else if (hashIdx === "custom" && state.generatedTags) {
      blocks.push(".\n.\n" + state.generatedTags);
    } else if (hashIdx !== "" && langData.hashtagPacks[hashIdx]) {
      blocks.push(".\n.\n" + langData.hashtagPacks[hashIdx].tags);
    }

    capFinal.value = blocks.join("\n\n");
    capFinalEdited = false;
    updateCaptionCount();
    saveCaptionState();
    return true;
  }

  $("build-caption-btn").addEventListener("click", () => buildCaption());

  $("cap-hook-shuffle").addEventListener("click", () => {
    const ctx = currentTopicContext();
    if (!ctx.subject) return showToast(t("Choisissez un sujet dans le générateur (ou saisissez un sujet libre) pour varier l'accroche."));
    const hook = pickHook(ctx, $("cap-hook-style").value);
    if (hook) {
      const prev = capHook.value;
      capHook.value = hook;
      if (!buildCaption()) capHook.value = prev;
    }
  });

  // ---- Test A/B de l'accroche : deux variantes côte à côte, puis choix
  const capAbBox = $("cap-ab-box");
  const capAbA = $("cap-ab-a");
  const capAbB = $("cap-ab-b");
  const capAbHooks = { a: "", b: "" };

  function generateAbHooks() {
    const ctx = currentTopicContext();
    if (!ctx.subject) {
      showToast(t("Choisissez un sujet dans le générateur (ou saisissez un sujet libre) pour comparer deux accroches."));
      capAbBox.hidden = true;
      return;
    }
    const style = $("cap-hook-style").value;
    const a = pickHook(ctx, style) || "";
    let b = pickHook(ctx, style) || "";
    for (let i = 0; i < 5 && b && b === a; i++) b = pickHook(ctx, style) || "";
    capAbHooks.a = a;
    capAbHooks.b = b && b !== a ? b : "";
    capAbA.textContent = capAbHooks.a || t("Aucune variante disponible.");
    capAbB.textContent = capAbHooks.b || t("Aucune deuxième variante : relancez ou changez de style.");
    capAbBox.hidden = false;
  }

  function applyAbHook(which) {
    const text = capAbHooks[which];
    if (!text) return;
    const prev = capHook.value;
    capHook.value = text;
    if (!buildCaption()) {
      capHook.value = prev;
      return;
    }
    capAbBox.hidden = true;
    updateIgCaption();
  }

  if ($("cap-ab-btn")) $("cap-ab-btn").addEventListener("click", generateAbHooks);
  if ($("cap-ab-close")) $("cap-ab-close").addEventListener("click", () => (capAbBox.hidden = true));
  if ($("cap-ab-use-a")) $("cap-ab-use-a").addEventListener("click", () => applyAbHook("a"));
  if ($("cap-ab-use-b")) $("cap-ab-use-b").addEventListener("click", () => applyAbHook("b"));
  function applyCtaGoal(goal) {
    const pick = pickCta(goal);
    if (!pick) return;
    const prev = capCtaSelect.value;
    capCtaSelect.value = pick.value;
    if (!buildCaption()) capCtaSelect.value = prev;
  }
  $("cap-cta-goal").addEventListener("change", (e) => {
    if (e.target.value) applyCtaGoal(e.target.value);
  });
  $("cap-cta-shuffle").addEventListener("click", () => {
    const cur = parseCtaValue(capCtaSelect.value);
    const goal = $("cap-cta-goal").value || (cur && cur.goal) || "question";
    $("cap-cta-goal").value = goal;
    applyCtaGoal(goal);
  });
  $("cap-hashtag-shuffle").addEventListener("click", () => {
    const prev = capHashtagSelect.value;
    if (!isMixSel(capHashtagSelect.value)) capHashtagSelect.value = "mix";
    if (!buildCaption({ rerollTags: true })) capHashtagSelect.value = prev;
  });
  $("cap-auto-vary").addEventListener("change", (e) => {
    rotation().auto = e.target.checked;
    saveRotation();
  });
  capCtaSelect.addEventListener("change", () => {
    if (!buildCaption()) capCtaSelect.value = state.caption.ctaIdx;
  });
  capHashtagSelect.addEventListener("change", () => {
    if (!buildCaption()) capHashtagSelect.value = state.caption.hashIdx;
  });
  capHook.addEventListener("input", saveCaptionState);
  capBody.addEventListener("input", saveCaptionState);
  capFinal.addEventListener("input", () => {
    capFinalEdited = true;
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
  const topicSearch = $("topic-search");
  const topicCategory = $("topic-category");
  const topicRandom = $("topic-random");
  const topicCount = $("topic-count");
  // Filtre de la liste de sujets (non sauvegardé : il repart de zéro à chaque ouverture)
  const topicFilter = { q: "", cat: "all", fav: false };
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

  // Liste lisible des langues réellement disponibles pour le générateur
  function topicsI18nLangs() {
    const extra = window.STUDIO_TOPICS_I18N ? window.STUDIO_TOPICS_I18N.available : [];
    return ["fr", "en", ...extra];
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
    const frUi = TOPICS.ui.fr;
    const u = (k) => ui[k] || frUi[k];
    const q = (text) => `${ui.q[0]}${text}${ui.q[1]}`;
    const source = fillTpl(ui.quranSource, { surah: v.surah, ref: v.ref });
    const warnings = [];

    let effAngle = angle;
    if (angle === "myth" && !t.myth) {
      effAngle = "qa";
      warnings.push(uiT(frUi.noMythNote));
    }
    if (topic.sensitive) warnings.push(uiT(frUi.sensitiveNote));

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
    } else if (effAngle === "quote") {
      slides = [{ ...verseSlide, badge: u("quoteBadge") }];
    } else if (effAngle === "myth") {
      slides = [
        cover,
        { layout: "myth", badge: ui.mythBadge, arabic: "", title: q(t.myth), body: t.reality, source: "" },
        point(t.points[0]),
        point(t.points[1]),
        verseSlide,
        closing,
      ];
    } else if (effAngle === "quiz") {
      slides = [
        {
          layout: "cover",
          badge: u("quizBadge"),
          arabic: "",
          title: t.myth ? q(t.myth) : t.question,
          body: u("quizPrompt"),
          source: ui.swipe,
        },
        {
          layout: "question",
          badge: u("quizAnswerBadge"),
          arabic: "",
          title: t.myth ? u("quizFalseTitle") : ui.answerTitle,
          body: t.reality,
          source: "",
        },
        point(t.points[0]),
        point(t.points[1]),
        verseSlide,
        closing,
      ];
    } else if (effAngle === "word") {
      const wordInfo = (TOPICS.words && TOPICS.words[topic.id]) || null;
      slides = [
        {
          layout: "cover",
          badge: u("wordBadge"),
          arabic: wordInfo ? wordInfo.ar : "",
          title: wordInfo ? `${wordInfo.translit} · ${t.label}` : t.label,
          body: t.question,
          source: ui.swipe,
        },
        {
          layout: "question",
          badge: u("wordMeaningLabel"),
          arabic: "",
          title: wordInfo ? wordInfo.translit : t.label,
          body: t.reality,
          source: "",
        },
        point(t.points[0]),
        point(t.points[1]),
        verseSlide,
        closing,
      ];
    } else if (effAngle === "steps") {
      const stepBadge = (n) => fillTpl(u("stepLabel"), { n });
      slides = [
        {
          layout: "cover",
          badge: u("stepsBadge"),
          arabic: "",
          title: fillTpl(u("stepsTitle"), { topic: t.label, n: 4 }),
          body: t.question,
          source: ui.swipe,
        },
        { layout: "question", badge: stepBadge(1), arabic: "", title: ui.answerTitle, body: t.reality, source: "" },
        { layout: "question", badge: stepBadge(2), arabic: "", title: t.points[0].t, body: t.points[0].b, source: "" },
        { layout: "question", badge: stepBadge(3), arabic: "", title: t.points[1].t, body: t.points[1].b, source: "" },
        { ...verseSlide, badge: stepBadge(4) },
        closing,
      ];
    } else if (effAngle === "bridge") {
      slides = [
        {
          layout: "cover",
          badge: u("bridgeBadge"),
          arabic: "",
          title: t.question,
          body: u("bridgeSub"),
          source: ui.swipe,
        },
        {
          layout: "question",
          badge: u("bridgeBadge"),
          arabic: "",
          title: u("bridgeTitle"),
          body: `${t.reflection}\n\n${t.reality}`,
          source: "",
        },
        point(t.points[0]),
        point(t.points[1]),
        verseSlide,
        closing,
      ];
    } else if (effAngle === "story") {
      const stepBadge = (n) => fillTpl(u("stepLabel"), { n });
      slides = [
        {
          layout: "cover",
          badge: u("storyBadge"),
          arabic: "",
          title: t.question,
          body: ui.coverBody,
          source: ui.swipe,
        },
        { layout: "question", badge: stepBadge(1), arabic: "", title: t.label, body: t.reality, source: "" },
        { layout: "question", badge: stepBadge(2), arabic: "", title: t.points[0].t, body: t.points[0].b, source: "" },
        {
          layout: "question",
          badge: u("storyLessonLabel"),
          arabic: "",
          title: t.points[1].t,
          body: `${t.points[1].b}\n\n${t.reflection}`,
          source: "",
        },
        verseSlide,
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

    const isSinglePost = effAngle === "verse" || effAngle === "quote";
    const bullets = t.points.map((pt) => `• ${pt.t} — ${pt.b}`).join("\n");
    const captionBody = isSinglePost
      ? `${t.reflection}\n\n📖 ${q(t.meaning)}\n📌 ${source}`
      : `${t.reality}\n\n${bullets}\n\n📖 ${q(t.meaning)}\n📌 ${source}` + (t.care ? `\n\n💚 ${t.care}` : "");

    const opening = t.care ? `${t.care} ${ui.scriptOpening}` : ui.scriptOpening;
    const steps = [[ui.script.hook, "0-4s", t.question]];
    if (t.myth) steps.push([ui.script.myth, "4-12s", t.myth]);
    steps.push([ui.script.reality, "12-28s", `${t.reality} ${t.points[0].b}`]);
    steps.push([ui.script.verse, "28-38s", `${q(t.meaning)} — ${source}`]);
    steps.push([ui.script.open, "38-45s", opening]);

    const scriptScenes = [
      { id: "hook", kind: "hook", badge: ui.script.hook.toUpperCase(), title: t.question, body: "", spoken: t.question },
    ];
    if (t.myth) {
      scriptScenes.push({ id: "myth", kind: "myth", badge: ui.script.myth.toUpperCase(), title: q(t.myth), body: "", spoken: t.myth });
    }
    if ((t.reality.length + t.points[0].b.length) > 165) {
      scriptScenes.push({
        id: "reality-1",
        kind: "reality",
        badge: ui.script.reality.toUpperCase(),
        title: ui.answerTitle,
        body: t.reality,
        spoken: t.reality,
      });
      scriptScenes.push({
        id: "reality-2",
        kind: "reality",
        badge: ui.explainBadge,
        title: t.points[0].t,
        body: t.points[0].b,
        spoken: t.points[0].b,
      });
    } else {
      scriptScenes.push({
        id: "reality",
        kind: "reality",
        badge: ui.script.reality.toUpperCase(),
        title: t.points[0].t,
        body: `${t.reality}\n\n${t.points[0].b}`,
        spoken: `${t.reality} ${t.points[0].b}`,
      });
    }
    scriptScenes.push({
      id: "verse",
      kind: "verse",
      badge: ui.script.verse.toUpperCase(),
      arabic: v.arabic,
      title: t.reflection,
      body: q(t.meaning),
      source,
      spoken: `${q(t.meaning)} — ${source}`,
    });
    scriptScenes.push({
      id: "closing",
      kind: "closing",
      badge: ui.script.open.toUpperCase(),
      title: t.closingTitle || ui.closingTitle,
      body: opening,
      spoken: opening,
    });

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
      scriptScenes,
      plannerTitle: t.question,
      plannerFormat: isSinglePost ? "Post simple" : "Carrousel",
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
    const frUi = TOPICS.ui.fr;
    const u = (k) => ui[k] || frUi[k];
    const coverBadgeMap = {
      myth: ui.coverBadge,
      quiz: u("quizBadge"),
      word: u("wordBadge"),
      steps: u("stepsBadge"),
      bridge: u("bridgeBadge"),
      story: u("storyBadge"),
    };
    const cover = {
      layout: "cover",
      badge: coverBadgeMap[effAngle] || ui.questionBadge,
      arabic: effAngle === "word" ? arabic : "",
      title: fillTpl(ui.coverTitleFree, { topic }),
      body: effAngle === "quiz" ? u("quizPrompt") : effAngle === "bridge" ? u("bridgeSub") : ui.coverBody,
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
    if (effAngle === "verse" || effAngle === "quote") {
      slides = [
        {
          layout: arabic ? "verse" : "question",
          badge: effAngle === "quote" ? u("quoteBadge") : ui.verseBadge,
          arabic,
          title: topic,
          body,
          source: sourceLine,
        },
      ];
    } else {
      slides = [cover];
      if (effAngle === "myth") {
        slides.push({ layout: "myth", badge: ui.mythBadge, arabic: "", title: q(mythText), body, source: "" });
      } else if (effAngle === "quiz") {
        slides.push({
          layout: "question",
          badge: u("quizAnswerBadge"),
          arabic: "",
          title: mythText ? q(mythText) : topic,
          body,
          source: arabic ? "" : src,
        });
      } else if (effAngle === "steps") {
        slides.push({
          layout: "question",
          badge: fillTpl(u("stepLabel"), { n: 1 }),
          arabic: "",
          title: topic,
          body,
          source: arabic ? "" : src,
        });
      } else if (effAngle === "bridge") {
        slides.push({
          layout: "question",
          badge: u("bridgeBadge"),
          arabic: "",
          title: u("bridgeTitle"),
          body,
          source: arabic ? "" : src,
        });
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

    const scriptScenes = [
      { id: "hook", kind: "hook", badge: ui.script.hook.toUpperCase(), title: hook, body: "", spoken: hook },
    ];
    if (mythText) {
      scriptScenes.push({ id: "myth", kind: "myth", badge: ui.script.myth.toUpperCase(), title: q(mythText), body: "", spoken: mythText });
    }
    scriptScenes.push({
      id: "reality",
      kind: "reality",
      badge: ui.script.reality.toUpperCase(),
      title: topic,
      body,
      spoken: body,
    });
    if (arabic || sourceLine) {
      scriptScenes.push({
        id: "verse",
        kind: "verse",
        badge: ui.script.verse.toUpperCase(),
        arabic,
        title: arabic ? ui.freeVerseTitle : topic,
        body: "",
        source: sourceLine,
        spoken: sourceLine || topic,
      });
    }
    scriptScenes.push({
      id: "closing",
      kind: "closing",
      badge: ui.script.open.toUpperCase(),
      title: ui.closingTitle,
      body: ui.scriptOpening,
      spoken: ui.scriptOpening,
    });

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
      scriptScenes,
      plannerTitle: topic,
      plannerFormat: (effAngle === "verse" || effAngle === "quote") ? "Post simple" : "Carrousel",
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
          list: topicsI18nLangs().join(", "),
        })
      );
    }
    return kit;
  }

  function normSearch(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function topicMatchesFilter(tp) {
    if (topicFilter.fav && !isFavoriteTopic(tp.id)) return false;
    if (topicFilter.cat !== "all" && tp.category !== topicFilter.cat) return false;
    const words = normSearch(topicFilter.q).split(/\s+/).filter(Boolean);
    if (!words.length) return true;
    const tt = topicText(tp);
    const hay = normSearch([tt.label, tt.question, tt.myth, tt.reality, tt.tags, tp.id].join(" "));
    return words.every((w) => hay.includes(w));
  }

  function topicFavorites() {
    if (!Array.isArray(state.generator.favorites)) state.generator.favorites = [];
    return state.generator.favorites;
  }

  function isFavoriteTopic(id) {
    return topicFavorites().includes(id);
  }

  function toggleFavoriteTopic(id) {
    const list = topicFavorites();
    state.generator.favorites = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    saveState();
    renderTopicChips();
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
      if (isContent && id !== FREE_TOPIC_ID) {
        const wrap = mk("div", "topic-chip-wrap");
        const fav = mk("button", "topic-fav-btn" + (isFavoriteTopic(id) ? " on" : ""), "★");
        fav.type = "button";
        fav.setAttribute("aria-pressed", isFavoriteTopic(id) ? "true" : "false");
        fav.title = isFavoriteTopic(id) ? t("Retirer des favoris") : t("Ajouter aux favoris");
        fav.setAttribute("aria-label", fav.title);
        fav.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleFavoriteTopic(id);
        });
        wrap.append(btn, fav);
        genChips.appendChild(wrap);
        return;
      }
      genChips.appendChild(btn);
    };
    const total = TOPICS.topics.length;
    const shown = TOPICS.topics.filter(topicMatchesFilter);
    shown.forEach((tp) => addChip(tp.id, (publishedIds().includes(tp.id) ? "✓ " : "") + topicText(tp).label, true));
    addChip(FREE_TOPIC_ID, "✏️ Sujet libre");
    renderPublished();
    if (topicCount) {
      topicCount.textContent = !shown.length
        ? t("Aucun sujet ne correspond. Essayez un autre mot ou « Sujet libre ».")
        : shown.length === total
          ? t("{total} sujets", { total })
          : t("{n} sujets affichés sur {total}", { n: shown.length, total });
    }
  }

  if (topicSearch) {
    topicSearch.addEventListener("input", () => {
      topicFilter.q = topicSearch.value;
      renderTopicChips();
    });
  }
  if (topicCategory) {
    topicCategory.addEventListener("change", () => {
      topicFilter.cat = topicCategory.value;
      renderTopicChips();
    });
  }
  const topicFavsBtn = $("topic-favs");
  if (topicFavsBtn) {
    topicFavsBtn.addEventListener("click", () => {
      topicFilter.fav = !topicFilter.fav;
      topicFavsBtn.setAttribute("aria-pressed", topicFilter.fav ? "true" : "false");
      topicFavsBtn.classList.toggle("active", topicFilter.fav);
      renderTopicChips();
    });
  }
  if (topicRandom) {
    topicRandom.addEventListener("click", () => {
      const pool = TOPICS.topics.filter(topicMatchesFilter);
      const others = pool.filter((tp) => tp.id !== state.generator.topicId);
      const pick = (others.length ? others : pool)[Math.floor(Math.random() * (others.length ? others.length : pool.length))];
      if (!pick) return;
      state.generator.topicId = pick.id;
      saveState();
      renderGenerator();
    });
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
    if (!confirmReplaceEditedFinal()) {
      showToast(t("Retouches conservées : l'aperçu final n'a pas été remplacé."));
      return;
    }
    state.generatedTags = kit.tags || "";
    populateCaptionDropdowns();
    capHook.value = kit.caption.hook;
    capBody.value = kit.caption.body;
    capCtaSelect.value = getLangData(state.contentLang).ctas.length ? "0" : "";
    capHashtagSelect.value = state.generatedTags ? "custom" : "";
    if (libAvailable() && rotation().auto) {
      // Alternance : accroche, CTA (objectif imposé ou suivant dans la rotation) et mix de hashtags
      const hook = pickHook(currentTopicContext(), $("cap-hook-style").value);
      if (hook) capHook.value = hook;
      const cta = pickCta($("cap-cta-goal").value || nextGoal());
      if (cta) capCtaSelect.value = cta.value;
      capHashtagSelect.value = "mix";
      buildCaption({ rerollTags: true, force: true });
    } else {
      buildCaption({ force: true });
    }
    switchTab("captions");
    showToast("Légende préparée : relisez-la avant de publier.");
  }

  function addKitToPlanner(kit, opt = {}) {
    const day = opt.day || genDay;
    const uid = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    // Le carrousel généré est gardé dans un brouillon lié au post : on le rouvre depuis le planning
    let draftId = "";
    // Légende du brouillon : accroche, CTA et hashtags alternés d'un post à l'autre
    let capHookText = kit.caption.hook;
    let capCtaText = "";
    let capTags = kit.tags;
    if (libAvailable() && rotation().auto) {
      const tid = opt.topicId ?? (state.generator.topicId === FREE_TOPIC_ID ? "" : state.generator.topicId);
      capHookText = pickHook(libTopicContext(tid, kit.label), "all") || capHookText;
      const cta = pickCta(nextGoal());
      capCtaText = cta ? cta.text : "";
      capTags = mixFor("mix", kit.tags, true) || capTags;
    }
    const list = loadDrafts();
    if (list.length < MAX_DRAFTS) {
      const work = sanitizeWork({
        contentLang: state.contentLang,
        format: opt.canvas || state.format,
        theme: state.theme,
        showSlideNumber: state.showSlideNumber,
        showDecor: state.showDecor,
        activeSlideIndex: 0,
        slides: kit.slides,
        caption: {
          hook: capHookText,
          body: kit.caption.body,
          ctaIdx: "",
          hashIdx: "",
          final: [capHookText, kit.caption.body, capCtaText, capTags].filter(Boolean).join("\n\n"),
        },
        generatedTags: capTags,
      });
      if (work) {
        draftId = "d-" + uid;
        list.push({ id: draftId, name: kit.plannerTitle.slice(0, 80), savedAt: new Date().toISOString(), data: work });
        if (!storeDrafts(list)) draftId = "";
      }
    }
    state.planner.push({
      id: "gen-" + uid,
      day,
      topicId: opt.topicId ?? (state.generator.topicId === FREE_TOPIC_ID ? "" : state.generator.topicId),
      format: opt.format || kit.plannerFormat,
      title: kit.plannerTitle,
      status: "Idée",
      notes: opt.notes || "",
      draftId,
      scriptTitle: "",
    });
    saveState();
    renderPlanner();
    if (opt.silent) return Boolean(draftId);
    showToast(draftId ? t("Ajouté au planning ({day}) avec un brouillon lié.", { day: genDay }) : t("Ajouté au planning ({day}).", { day: genDay }));
  }

  // ---------- Génération par lots et suivi des sujets publiés ----------
  const publishedIds = () => (Array.isArray(state.published) ? state.published : []);

  function availableTopics() {
    const used = new Set([...publishedIds(), ...state.planner.map((p) => p.topicId)]);
    return TOPICS.topics.filter((tp) => !used.has(tp.id));
  }

  function batchToast(added, drafts) {
    const missing = added - drafts;
    showToast(`${added} post(s) ajouté(s) au planning.` + (missing ? ` ${missing} sans brouillon (limite de brouillons ou stockage plein).` : ""));
  }

  $("batch-all-btn").addEventListener("click", () => {
    const kit = generateKit();
    if (!kit || kit.empty) return showToast("Choisissez d'abord un sujet.");
    if (state.planner.length + 4 > 200) return showToast("Planning plein : supprimez des posts.");
    const topic = TOPICS.topics.find((tp) => tp.id === state.generator.topicId);
    const make = (angle) =>
      topic ? buildTopicKit(topic, angle, TOPICS.ui[genLang()]) : buildFreeKit(state.generator.free, angle, TOPICS.ui[genLang()]);
    const chosen = state.generator.angle;
    const carousel = make(chosen === "verse" || chosen === "quote" ? "qa" : chosen);
    const results = [
      addKitToPlanner(carousel, { silent: true, format: "Carrousel" }),
      addKitToPlanner(carousel, { silent: true, format: "Reel", canvas: "story", notes: carousel.script.spoken.slice(0, 1000) }),
      addKitToPlanner(make("verse"), { silent: true, format: "Post simple" }),
      addKitToPlanner({ ...carousel, slides: [carousel.slides[0]] }, { silent: true, format: "Story Q&A", canvas: "story" }),
    ];
    batchToast(results.length, results.filter(Boolean).length);
  });

  $("batch-week-btn").addEventListener("click", () => {
    if (state.planner.length + 7 > 200) return showToast("Planning plein : supprimez des posts.");
    // Tirage au hasard ; les sujets délicats restent à choisir à la main
    const pool = availableTopics().filter((tp) => !tp.sensitive);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, 7);
    if (!picked.length) return showToast("Plus aucun sujet disponible.");
    const results = picked.map((tp, i) =>
      addKitToPlanner(buildTopicKit(tp, "qa", TOPICS.ui[genLang()]), { silent: true, day: DAYS_ORDER[i], topicId: tp.id })
    );
    renderGenerator();
    batchToast(results.length, results.filter(Boolean).length);
  });

  $("published-btn").addEventListener("click", () => {
    const id = state.generator.topicId;
    const list = publishedIds();
    state.published = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    saveState();
    renderTopicChips();
  });

  function renderPublished() {
    const total = TOPICS.topics.length;
    const done = TOPICS.topics.filter((tp) => publishedIds().includes(tp.id)).length;
    $("published-gauge").max = total;
    $("published-gauge").value = done;
    $("published-left").textContent = `Il vous reste ${total - done} sujets à publier sur ${total}.`;
    const btn = $("published-btn");
    btn.disabled = state.generator.topicId === FREE_TOPIC_ID;
    btn.textContent = publishedIds().includes(state.generator.topicId) ? "↩ Retirer « déjà publié »" : "✓ Marquer ce sujet comme publié";
  }

  // ---------- Décliner un sujet en stories, et réponses aux commentaires ----------
  const storySlide = (badge, title, body = "") => ({ layout: "question", badge, arabic: "", title, body, source: "" });
  const addStory = (title, slide, notes, topicId) =>
    addKitToPlanner(
      { slides: [slide], caption: { hook: title, body: slide.body }, tags: "", plannerTitle: title, plannerFormat: "Story Q&A" },
      { silent: true, canvas: "story", notes, topicId }
    );

  $("reuse-btn").addEventListener("click", () => {
    const topic = TOPICS.topics.find((tp) => tp.id === state.generator.topicId);
    if (!topic) return showToast("Choisissez un sujet de la liste.");
    if (state.planner.length + 6 > 200) return showToast("Planning plein : supprimez des posts.");
    const tx = topicText(topic);
    const ui = TOPICS.ui[genLang()];
    const results = [];
    const story = (kind, title, body, sticker) =>
      results.push(addStory(`${kind} · ${tx.label}`, storySlide(kind, title, body), sticker, topic.id));
    if (tx.myth) {
      story("Vrai ou faux ?", tx.myth, "", "Ajouter le sticker Sondage : Vrai / Faux. Réponse : Faux.");
      story("Quiz", "Quelle phrase est juste ?", "", `Ajouter le sticker Quiz. A (faux) : ${tx.myth} B (juste) : ${tx.points[0].t}`);
    }
    story("Vos questions", tx.question, "Posez-nous vos questions.", "Ajouter le sticker Questions.");
    story("Votre avis", "Ce sujet vous parle ?", tx.label, "Ajouter le curseur emoji 🤍.");
    const verse = buildTopicKit(topic, "verse", ui);
    results.push(addKitToPlanner(verse, { silent: true, topicId: topic.id }));
    const long = buildTopicKit(topic, "qa", ui);
    results.push(addKitToPlanner({ ...long, slides: [long.slides[0]], plannerTitle: `Légende longue · ${tx.label}` }, { silent: true, format: "Post simple", topicId: topic.id }));
    batchToast(results.length, results.filter(Boolean).length);
  });

  (window.STUDIO_REPLIES || []).forEach((r) => {
    const box = mk("details");
    const copy = mk("button", "topic-chip", "Copier la réponse");
    const toStory = mk("button", "topic-chip", "En faire une Story");
    copy.type = toStory.type = "button";
    copy.addEventListener("click", () => copyText(`${r.a} (${r.ref})`, "Réponse copiée : relisez-la avant de publier."));
    toStory.addEventListener("click", () => {
      if (state.planner.length >= 200) return showToast("Planning plein : supprimez des posts.");
      const slide = { ...storySlide("On nous demande", r.q, r.a), source: r.ref };
      batchToast(1, Number(addStory(r.q, slide, "À relire avant publication.", "")));
    });
    box.append(mk("summary", "", r.q), mk("p", "muted", `${r.a} (${r.ref})`), copy, toStory);
    $("replies-list").appendChild(box);
  });

  function formatTimeSec(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function renderReelVideoStudio(panel, kit) {
    const RV = window.ReelVideo;
    if (!RV) return;

    const section = mk("section", "reel-studio");
    section.id = "gen-reel-studio";

    const ui = TOPICS.ui[genLang()] || TOPICS.ui.fr;
    let pace = "standard";
    let themeKey = state.theme;
    let showSafeZones = true;

    // Préférences de voix et de rendu mémorisées par langue de contenu
    const reelPrefs = state.reelPrefs || (state.reelPrefs = {});
    if (!reelPrefs.voiceByLang || typeof reelPrefs.voiceByLang !== "object") reelPrefs.voiceByLang = {};
    let template = Object.prototype.hasOwnProperty.call(RV.TEMPLATES, reelPrefs.template) ? reelPrefs.template : "classic";
    let formatKey = Object.prototype.hasOwnProperty.call(RV.FORMATS, reelPrefs.format) ? reelPrefs.format : "vertical";
    let transition = Object.prototype.hasOwnProperty.call(RV.TRANSITIONS, reelPrefs.transition) ? reelPrefs.transition : "auto";
    let bgMode = Object.prototype.hasOwnProperty.call(RV.BG_MODES, reelPrefs.bgMode) ? reelPrefs.bgMode : "auto";
    let voiceMode = ["single", "dialogue", "none"].includes(reelPrefs.voiceMode) ? reelPrefs.voiceMode : "single";
    let durationMode = reelPrefs.durationMode === "short" ? "short" : "full";
    let sfx = Boolean(reelPrefs.sfx);

    let scenes = RV.buildScenes(kit, { pace, ui, short: durationMode === "short" });
    let timeline = RV.computeTimeline(scenes);
    let currentTime = 0;
    let isPlaying = false;
    let rafId = null;
    let playAnchor = 0;
    let playStartSec = 0;
    let previewAudioCtx = null;
    let previewSources = [];
    let bgState = { frames: null, urls: [], rawSrc: "", tainted: false, seed: null };
    let hasAiVoice = false;
    let cancelExport = null;
    let bgBusy = false;
    let exporting = false;
    let music = { buffer: null, name: "", volume: 0.35 };

    // Préférences de voix mémorisées par langue de contenu
    function currentVoicePref() {
      const key = state.contentLang;
      if (!reelPrefs.voiceByLang[key]) reelPrefs.voiceByLang[key] = { gender: "female", speed: 1 };
      return reelPrefs.voiceByLang[key];
    }
    const voicePref = currentVoicePref();
    music.volume = typeof reelPrefs.musicVolume === "number" ? reelPrefs.musicVolume : 0.35;

    const head = mk("div", "gen-block-head reel-head");
    const headLeft = mk("div");
    headLeft.append(
      mk("h3", "gen-h3", "🎬 Studio vidéo Instagram"),
      mk(
        "p",
        "muted reel-sub",
        "8 styles visuels animés, 3 formats (9:16, 1:1, 4:5) et export local. La musique n'est jamais ajoutée automatiquement : elle reste un choix manuel."
      )
    );
    const metaBadge = mk("span", "badge-pill", "");
    head.append(headLeft, metaBadge);
    section.appendChild(head);

    const grid = mk("div", "reel-grid");

    // ---- Colonne gauche : aperçu téléphone 9:16 + lecteur
    const stageCol = mk("div", "reel-stage-col");
    const phoneFrame = mk("div", "reel-phone-frame");
    const previewCanvas = document.createElement("canvas");
    previewCanvas.width = 540;
    previewCanvas.height = 960;
    previewCanvas.className = "reel-preview-canvas";
    previewCanvas.setAttribute("role", "img");
    previewCanvas.setAttribute("aria-label", "Aperçu vidéo Reel Instagram 9:16");
    phoneFrame.appendChild(previewCanvas);
    stageCol.appendChild(phoneFrame);

    const playerBar = mk("div", "reel-player-bar");
    const playBtn = mk("button", "btn btn-sm btn-primary", "▶ Lire");
    playBtn.type = "button";
    const restartBtn = mk("button", "btn btn-sm btn-ghost", "↺");
    restartBtn.type = "button";
    restartBtn.title = "Revenir au début";
    const scrub = document.createElement("input");
    scrub.type = "range";
    scrub.min = "0";
    scrub.max = "1000";
    scrub.value = "0";
    scrub.className = "reel-scrub";
    scrub.setAttribute("aria-label", "Position dans la vidéo");
    const timeLabel = mk("span", "reel-time", "00:00 / 00:00");
    playerBar.append(playBtn, restartBtn, scrub, timeLabel);
    stageCol.appendChild(playerBar);

    const scenePills = mk("div", "reel-scene-pills");
    stageCol.appendChild(scenePills);

    // ---- Colonne droite : réglages, IA gratuite et export
    const ctrlCol = mk("div", "reel-ctrl-col");

    const rowStyle = mk("div", "form-grid-2");
    const themeField = mk("div", "field");
    const themeLab = mk("label", "", "Palette visuelle");
    const themeSel = document.createElement("select");
    Object.entries(DATA.themes).forEach(([k, th]) => {
      const opt = mk("option", "", th.name);
      opt.value = k;
      themeSel.appendChild(opt);
    });
    themeSel.value = themeKey;
    themeField.append(themeLab, themeSel);

    const paceField = mk("div", "field");
    const paceLab = mk("label", "", "Rythme du script");
    const paceSel = document.createElement("select");
    [
      ["fast", "Dynamique (≈ 35 s)"],
      ["standard", "Standard (≈ 45 s)"],
      ["calm", "Posé (≈ 55 s)"],
    ].forEach(([val, lbl]) => {
      const opt = mk("option", "", lbl);
      opt.value = val;
      paceSel.appendChild(opt);
    });
    paceSel.value = pace;
    paceField.append(paceLab, paceSel);
    rowStyle.append(themeField, paceField);
    ctrlCol.appendChild(rowStyle);

    // Style, format, transition et fond
    const rowLook = mk("div", "form-grid-2");
    const templateField = mk("div", "field");
    templateField.appendChild(mk("label", "", "Style visuel"));
    const templateSel = document.createElement("select");
    Object.entries(RV.TEMPLATES).forEach(([key, tpl]) => {
      const opt = mk("option", "", tpl.label);
      opt.value = key;
      templateSel.appendChild(opt);
    });
    templateSel.value = template;
    templateField.appendChild(templateSel);

    const formatField = mk("div", "field");
    formatField.appendChild(mk("label", "", "Format de la vidéo"));
    const formatSel = document.createElement("select");
    Object.entries(RV.FORMATS).forEach(([key, fmt]) => {
      const opt = mk("option", "", `${fmt.label} (${fmt.width}×${fmt.height})`);
      opt.value = key;
      formatSel.appendChild(opt);
    });
    formatSel.value = formatKey;
    formatField.appendChild(formatSel);
    rowLook.append(templateField, formatField);
    ctrlCol.appendChild(rowLook);
    window.ReelFormats?.mountTools(rowLook, {
      getImage: () => bgState.frames?.[0],
      getScenes: () => scenes,
      apply: () => rebuildTimeline(true),
      redraw: () => drawNow(),
    });

    const rowLook2 = mk("div", "form-grid-2");
    const transitionField = mk("div", "field");
    transitionField.appendChild(mk("label", "", "Transition entre les scènes"));
    const transitionSel = document.createElement("select");
    Object.entries(RV.TRANSITIONS).forEach(([key, label]) => {
      const opt = mk("option", "", label);
      opt.value = key;
      transitionSel.appendChild(opt);
    });
    transitionSel.value = transition;
    transitionField.appendChild(transitionSel);

    const bgField = mk("div", "field");
    bgField.appendChild(mk("label", "", "Fond animé (sans image)"));
    const bgSel = document.createElement("select");
    Object.entries(RV.BG_MODES).forEach(([key, label]) => {
      const opt = mk("option", "", label);
      opt.value = key;
      bgSel.appendChild(opt);
    });
    bgSel.value = bgMode;
    bgField.appendChild(bgSel);
    rowLook2.append(transitionField, bgField);
    ctrlCol.appendChild(rowLook2);

    const rowLook3 = mk("div", "form-grid-2");
    const durationField = mk("div", "field");
    durationField.appendChild(mk("label", "", "Durée"));
    const durationSel = document.createElement("select");
    [
      ["full", "Script complet"],
      ["short", "Court (7–15 s)"],
    ].forEach(([v, label]) => {
      const opt = mk("option", "", label);
      opt.value = v;
      durationSel.appendChild(opt);
    });
    durationSel.value = durationMode;
    durationField.appendChild(durationSel);
    const durationNote = mk("p", "muted reel-ai-desc", "« Série de 3 épisodes » découpe le script en trois vidéos.");
    rowLook3.append(durationField, durationNote);
    ctrlCol.appendChild(rowLook3);

    const safeLabel = mk("label", "toggle-label reel-safe-toggle");
    const safeCb = document.createElement("input");
    safeCb.type = "checkbox";
    safeCb.checked = showSafeZones;
    safeLabel.append(safeCb, mk("span", "", "Afficher les zones sûres Instagram (aperçu uniquement)"));
    ctrlCol.appendChild(safeLabel);

    const subLabel = mk("label", "toggle-label reel-safe-toggle");
    const subCb = document.createElement("input");
    subCb.type = "checkbox";
    subCb.checked = Boolean(reelPrefs.burnSubtitles);
    subLabel.append(subCb, mk("span", "", "Incruster les sous-titres dans la vidéo"));
    subCb.addEventListener("change", () => {
      reelPrefs.burnSubtitles = subCb.checked;
      saveState();
      drawNow();
    });
    ctrlCol.appendChild(subLabel);

    const sfxLabel = mk("label", "toggle-label reel-safe-toggle");
    const sfxCb = document.createElement("input");
    sfxCb.type = "checkbox";
    sfxCb.checked = sfx;
    sfxLabel.append(sfxCb, mk("span", "", "Effets sonores légers (whoosh, ding de révélation)"));
    sfxCb.addEventListener("change", () => {
      sfx = sfxCb.checked;
      reelPrefs.sfx = sfx;
      saveState();
      if (isPlaying) startPreviewAudioFrom(currentTime);
    });
    ctrlCol.appendChild(sfxLabel);

    // Bloc IA gratuite (voix off + fond généré, sans clé API)
    const aiBox = mk("div", "reel-ai-box");
    aiBox.append(
      mk("div", "reel-ai-title", "✨ Voix off & fond IA 100 % gratuits (sans clé API)"),
      mk(
        "p",
        "muted reel-ai-desc",
        "Ajoutez une voix off qui lit le script et/ou un fond visuel généré pour ce sujet. Aucun compte, aucune clé, aucun paiement."
      )
    );

    // Choix du mode audio, de la voix (femme/homme) et de la vitesse, mémorisés pour cette langue
    const voiceModeField = mk("div", "field");
    voiceModeField.appendChild(mk("label", "", "Mode audio"));
    const voiceModeSel = document.createElement("select");
    [
      ["single", "Une voix off"],
      ["dialogue", "Dialogue A/B (deux voix)"],
      ["none", "Sans voix (textes et sous-titres)"],
    ].forEach(([v, label]) => {
      const opt = mk("option", "", label);
      opt.value = v;
      voiceModeSel.appendChild(opt);
    });
    voiceModeSel.value = voiceMode;
    voiceModeField.appendChild(voiceModeSel);
    const voiceModeNote = mk("p", "muted reel-ai-desc", "");
    aiBox.append(voiceModeField, voiceModeNote);

    const voiceRow = mk("div", "form-grid-2 reel-ai-row");
    const genderField = mk("div", "field");
    genderField.appendChild(mk("label", "", "Timbre de la voix"));
    const genderSel = document.createElement("select");
    [
      ["female", "Voix féminine"],
      ["male", "Voix masculine"],
    ].forEach(([v, lbl]) => {
      const opt = mk("option", "", lbl);
      opt.value = v;
      genderSel.appendChild(opt);
    });
    genderSel.value = voicePref.gender === "male" ? "male" : "female";
    genderField.appendChild(genderSel);

    const speedField = mk("div", "field");
    speedField.appendChild(mk("label", "", "Vitesse de lecture"));
    const speedSel = document.createElement("select");
    [
      ["0.8", "Lente (×0,8)"],
      ["0.9", "Douce (×0,9)"],
      ["1", "Normale (×1)"],
      ["1.1", "Rapide (×1,1)"],
      ["1.2", "Très rapide (×1,2)"],
    ].forEach(([v, lbl]) => {
      const opt = mk("option", "", lbl);
      opt.value = v;
      speedSel.appendChild(opt);
    });
    speedSel.value = String(Number(voicePref.speed) || 1);
    speedField.appendChild(speedSel);
    voiceRow.append(genderField, speedField);
    aiBox.appendChild(voiceRow);

    function persistVoicePref() {
      voicePref.gender = genderSel.value === "male" ? "male" : "female";
      voicePref.speed = Number(speedSel.value) || 1;
      saveState();
    }
    genderSel.addEventListener("change", persistVoicePref);
    speedSel.addEventListener("change", persistVoicePref);

    const aiBtnRow = mk("div", "reel-ai-btns");
    const aiVoiceBtn = mk("button", "btn btn-sm btn-secondary", "🎙️ Voix off gratuite");
    aiVoiceBtn.type = "button";
    const aiBgBtn = mk("button", "btn btn-sm btn-secondary", "🎥 Fond IA gratuit");
    aiBgBtn.type = "button";
    const aiRegenBtn = mk("button", "btn btn-sm btn-ghost", "🔁 Autre fond");
    aiRegenBtn.type = "button";
    aiRegenBtn.hidden = true;
    const aiResetBtn = mk("button", "btn btn-sm btn-ghost", "Réinitialiser");
    aiResetBtn.type = "button";
    aiResetBtn.hidden = true;
    aiBtnRow.append(aiVoiceBtn, aiBgBtn, aiRegenBtn, aiResetBtn);
    const aiStatus = mk("p", "muted reel-ai-status", "");
    aiStatus.setAttribute("role", "status");
    const aiSeedLabel = mk("span", "muted reel-ai-seed", "");
    const aiRawLink = mk("a", "btn btn-sm btn-ghost", "⬇ Télécharger l'image IA");
    aiRawLink.hidden = true;
    aiRawLink.download = `fond-ia-${state.contentLang}.jpg`;
    aiRawLink.target = "_blank";
    aiRawLink.rel = "noopener noreferrer";

    // Image personnelle (remplace le fond IA)
    const customLabel = mk("label", "btn btn-sm btn-ghost reel-custom-bg", "🖼 Utiliser ma propre image");
    const customInput = document.createElement("input");
    customInput.type = "file";
    customInput.accept = "image/png,image/jpeg,image/webp";
    customInput.hidden = true;
    customLabel.appendChild(customInput);

    aiBox.append(aiBtnRow, aiStatus, aiSeedLabel, aiRawLink, customLabel);
    ctrlCol.appendChild(aiBox);

    // Musique de fond optionnelle (fichier local) + atténuation sous la voix
    const musicBox = mk("div", "reel-music-box");
    musicBox.append(
      mk("div", "reel-ai-title", "🎵 Musique de fond (optionnelle)"),
      mk(
        "p",
        "muted reel-ai-desc",
        "Aucune musique n'est ajoutée automatiquement aux vidéos. Choisissez un fichier audio (MP3, WAV…) uniquement si vous en voulez une ; le volume baisse sous la voix off (« ducking »)."
      )
    );
    const musicRow = mk("div", "reel-music-row");
    const musicLabel = mk("label", "btn btn-sm btn-secondary", "🎵 Choisir une musique");
    const musicInput = document.createElement("input");
    musicInput.type = "file";
    musicInput.accept = "audio/*";
    musicInput.hidden = true;
    musicLabel.appendChild(musicInput);
    const musicRemoveBtn = mk("button", "btn btn-sm btn-ghost", "Retirer");
    musicRemoveBtn.type = "button";
    musicRemoveBtn.hidden = true;
    musicRow.append(musicLabel, musicRemoveBtn);
    const musicVolumeField = mk("div", "field");
    const musicVolumeLabel = mk("label", "", "Volume de la musique : ");
    const musicVolumeValue = mk("span", "", `${Math.round(music.volume * 100)} %`);
    musicVolumeLabel.appendChild(musicVolumeValue);
    const musicVolumeRange = document.createElement("input");
    musicVolumeRange.type = "range";
    musicVolumeRange.min = "0";
    musicVolumeRange.max = "100";
    musicVolumeRange.step = "5";
    musicVolumeRange.value = String(Math.round(music.volume * 100));
    musicVolumeField.append(musicVolumeLabel, musicVolumeRange);
    const musicStatus = mk("p", "muted reel-ai-status", "");
    musicStatus.setAttribute("role", "status");
    musicBox.append(musicRow, musicVolumeField, musicStatus);
    ctrlCol.appendChild(musicBox);

    // Contrôle éditorial rapide sur les versets du kit
    const refErrors = [];
    kit.slides.forEach((sl, idx) => {
      const r = slideRefResult(sl);
      r.errors.forEach((err) => refErrors.push(`${slideLabel(idx)} : ${err}`));
    });
    if (refErrors.length) {
      ctrlCol.appendChild(mk("div", "gate-error", `⛔ ${refErrors.join(" · ")}`));
    } else {
      ctrlCol.appendChild(
        mk("p", "muted reel-check-note", "⚠ Relisez les textes à l'écran et vérifiez la référence coranique avant publication sur Instagram.")
      );
    }

    // Export vidéo + SRT
    const exportRow = mk("div", "reel-export-row");
    const extLabel = RV.isMp4Supported() ? ".mp4" : ".webm";
    const exportVidBtn = mk("button", "btn btn-primary", `⬇ Générer & télécharger la vidéo (${extLabel})`);
    exportVidBtn.type = "button";
    exportVidBtn.disabled = refErrors.length > 0;
    const cancelExpBtn = mk("button", "btn btn-danger-ghost", "Annuler");
    cancelExpBtn.type = "button";
    cancelExpBtn.hidden = true;
    const exportSrtBtn = mk("button", "btn btn-secondary", "💬 Sous-titres (.srt)");
    exportSrtBtn.type = "button";
    const exportSeriesBtn = mk("button", "btn btn-secondary", "📚 Série de 3 épisodes");
    exportSeriesBtn.type = "button";
    exportSeriesBtn.disabled = refErrors.length > 0;
    exportRow.append(exportVidBtn, exportSeriesBtn, cancelExpBtn, exportSrtBtn);
    ctrlCol.appendChild(exportRow);

    if (!RV.isMp4Supported()) {
      ctrlCol.appendChild(
        mk(
          "p",
          "muted reel-codec-note",
          t(
            "WebM : ce navigateur ne prend pas en charge l'encodage MP4. La vidéo sera exportée en .webm ; convertissez-la en MP4 (CapCut, HandBrake…) si Instagram la refuse."
          )
        )
      );
    }

    const estimateEl = mk("p", "muted reel-estimate", "");
    ctrlCol.appendChild(estimateEl);

    const exportProgressWrap = mk("div", "reel-export-progress");
    exportProgressWrap.hidden = true;
    const exportBar = mk("div", "progress-bar");
    const exportFill = mk("div", "progress-fill");
    exportBar.appendChild(exportFill);
    const exportText = mk("span", "muted", "");
    exportProgressWrap.append(exportBar, exportText);
    ctrlCol.appendChild(exportProgressWrap);

    function updateReelEstimate() {
      const sec = Math.max(1, timeline.totalDuration);
      const videoMb = (sec * 6_000_000) / 8 / (1024 * 1024);
      const hasVoice = timeline.scenes.some((s) => s.audioBuffer);
      const audioKbps = (hasVoice ? 128 : 0) + (music.buffer ? 128 : 0);
      const totalMb = videoMb + (sec * audioKbps * 1000) / 8 / (1024 * 1024);
      estimateEl.textContent = t(
        "Durée ≈ {sec} s · taille estimée ≈ {mb} Mo · {ext}{audio}",
        {
          sec: Math.round(sec),
          mb: totalMb < 10 ? totalMb.toFixed(1) : String(Math.round(totalMb)),
          ext: extLabel.toUpperCase(),
          audio: hasVoice || music.buffer ? t(" · audio inclus") : "",
        }
      );
    }

    // Prompts IA gratuits pour outils externes (Kling / CapCut / Hailuo / Canva)
    const promptsDetails = mk("details", "ref-box reel-prompts-box");
    promptsDetails.appendChild(mk("summary", "", "🤖 Prompts IA gratuits (Kling, CapCut, Hailuo, Canva)"));
    const promptsPre = mk("pre", "gen-pre reel-prompts-pre", "");
    promptsPre.setAttribute("translate", "no");
    const copyPromptsBtn = mk("button", "btn btn-sm btn-ghost", "📋 Copier les prompts IA");
    copyPromptsBtn.type = "button";
    copyPromptsBtn.addEventListener("click", () => copyText(promptsPre.textContent, "Prompts IA copiés !"));
    promptsDetails.append(promptsPre, copyPromptsBtn);
    ctrlCol.appendChild(promptsDetails);

    grid.append(stageCol, ctrlCol);
    section.appendChild(grid);
    panel.appendChild(section);

    // ---- Helpers internes du lecteur
    function currentOpts(forExport = false) {
      return {
        theme: DATA.themes[themeKey] || DATA.themes.emerald,
        langMeta: getLangMeta(state.contentLang),
        contentDir: getContentDir(state.contentLang),
        handle: state.handle || "@decouvrir.lislam",
        showDecor: state.showDecor,
        logoImage: state.logo && state.logo.show !== false ? logoImage : null,
        showSafeZones: forExport ? false : showSafeZones,
        bgFrames: bgState.frames || null,
        bgTainted: bgState.tainted,
        burnSubtitles: Boolean(reelPrefs.burnSubtitles),
        musicBuffer: music.buffer,
        musicVolume: music.volume,
        template,
        format: formatKey,
        transition,
        bgMode,
        sfx,
        canvasScale: forExport ? 1 : 0.5,
      };
    }

    function stopPreviewAudio() {
      previewSources.forEach((n) => {
        try {
          n.stop();
        } catch {
          /* ignoré */
        }
      });
      previewSources = [];
      if (previewAudioCtx) {
        previewAudioCtx.close().catch(() => {});
        previewAudioCtx = null;
      }
    }

    function startPreviewAudioFrom(offsetSec) {
      stopPreviewAudio();
      const hasVoice = timeline.scenes.some((s) => s.audioBuffer);
      if (!hasVoice && !music.buffer && !sfx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      previewAudioCtx = new AudioCtx();
      const base = previewAudioCtx.currentTime + 0.02;

      // Musique de fond : lecture bouclée avec atténuation sous la voix off
      if (music.buffer) {
        const gain = previewAudioCtx.createGain();
        gain.gain.setValueAtTime(music.volume, base);
        if (hasVoice) {
          timeline.scenes.forEach((sc) => {
            if (!sc.audioBuffer || sc.end <= offsetSec) return;
            const s = base + Math.max(0, sc.start - offsetSec);
            const e = base + Math.max(0, sc.end - offsetSec);
            gain.gain.setValueAtTime(music.volume, Math.max(base, s - 0.25));
            gain.gain.linearRampToValueAtTime(music.volume * 0.26, s + 0.12);
            gain.gain.setValueAtTime(music.volume * 0.26, Math.max(s + 0.12, e - 0.2));
            gain.gain.linearRampToValueAtTime(music.volume, e + 0.35);
          });
        }
        const msrc = previewAudioCtx.createBufferSource();
        msrc.buffer = music.buffer;
        msrc.loop = true;
        msrc.connect(gain);
        gain.connect(previewAudioCtx.destination);
        msrc.start(base, (offsetSec % Math.max(0.1, music.buffer.duration)) || 0);
        previewSources.push(msrc);
      }

      timeline.scenes.forEach((sc) => {
        if (!sc.audioBuffer || sc.end <= offsetSec) return;
        const srcNode = previewAudioCtx.createBufferSource();
        srcNode.buffer = sc.audioBuffer;
        srcNode.connect(previewAudioCtx.destination);
        if (offsetSec > sc.start) {
          const skip = offsetSec - sc.start;
          if (skip < sc.audioBuffer.duration) srcNode.start(base, skip);
        } else {
          srcNode.start(base + (sc.start - offsetSec));
        }
        previewSources.push(srcNode);
      });

      if (sfx) {
        previewSources.push(...RV.scheduleSfx(previewAudioCtx, previewAudioCtx.destination, timeline, { sfx: true, template }, base, offsetSec));
      }
    }

    function updatePlayerUi() {
      const total = timeline.totalDuration;
      timeLabel.textContent = `${formatTimeSec(currentTime)} / ${formatTimeSec(total)}`;
      scrub.value = String(Math.round((currentTime / Math.max(0.1, total)) * 1000));
      const activeIdx = timeline.scenes.findIndex((s) => currentTime >= s.start && currentTime < s.end);
      [...scenePills.children].forEach((btn, i) => {
        btn.classList.toggle("active", i === (activeIdx < 0 ? timeline.scenes.length - 1 : activeIdx));
      });
    }

    function drawNow() {
      const ctx = previewCanvas.getContext("2d");
      RV.renderFrame(ctx, timeline, currentTime, currentOpts(false));
      updatePlayerUi();
    }

    function pausePlayback() {
      isPlaying = false;
      playBtn.textContent = "▶ Lire";
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      stopPreviewAudio();
    }

    function stepPlayback(now) {
      if (!isPlaying) return;
      currentTime = playStartSec + (now - playAnchor) / 1000;
      if (currentTime >= timeline.totalDuration) {
        currentTime = 0;
        pausePlayback();
        drawNow();
        return;
      }
      drawNow();
      rafId = requestAnimationFrame(stepPlayback);
    }

    function startPlayback() {
      if (isPlaying) return;
      if (currentTime >= timeline.totalDuration - 0.05) currentTime = 0;
      isPlaying = true;
      playBtn.textContent = "⏸ Pause";
      playAnchor = performance.now();
      playStartSec = currentTime;
      startPreviewAudioFrom(currentTime);
      rafId = requestAnimationFrame(stepPlayback);
    }

    function rebuildTimeline(preserveAudio = false) {
      pausePlayback();
      const prevBuffers = preserveAudio ? scenes.map((s) => s.audioBuffer || null) : [];
      const fresh = RV.buildScenes(kit, { pace, ui, short: durationMode === "short" });
      scenes = fresh.map((sc, i) => {
        const buf = prevBuffers[i];
        if (buf) return { ...sc, audioBuffer: buf, duration: Math.max(3.0, Math.round((buf.duration + 0.65) * 10) / 10) };
        return sc;
      });
      timeline = RV.computeTimeline(scenes);
      currentTime = 0;
      updateMetaBadge();
      promptsPre.textContent = RV.buildExternalAiPrompts(kit, timeline, formatKey);

      scenePills.innerHTML = "";
      timeline.scenes.forEach((sc, i) => {
        const pill = mk("button", "reel-scene-pill", `${i + 1}. ${sc.badge || sc.kind}`);
        pill.type = "button";
        pill.setAttribute("translate", "no");
        pill.addEventListener("click", () => {
          pausePlayback();
          currentTime = sc.start + 0.45;
          if (currentTime >= sc.end) currentTime = sc.start;
          drawNow();
        });
        scenePills.appendChild(pill);
      });
      updateReelEstimate();
      drawNow();
    }

    // ---- Écouteurs du lecteur & réglages
    playBtn.addEventListener("click", () => (isPlaying ? pausePlayback() : startPlayback()));
    restartBtn.addEventListener("click", () => {
      pausePlayback();
      currentTime = 0;
      drawNow();
    });
    scrub.addEventListener("input", () => {
      pausePlayback();
      currentTime = (Number(scrub.value) / 1000) * timeline.totalDuration;
      drawNow();
    });
    themeSel.addEventListener("change", () => {
      themeKey = themeSel.value;
      drawNow();
    });
    paceSel.addEventListener("change", () => {
      pace = paceSel.value;
      rebuildTimeline(hasAiVoice);
    });
    safeCb.addEventListener("change", () => {
      showSafeZones = safeCb.checked;
      drawNow();
    });

    // ---- Style, format, transition et durée
    function updateMetaBadge() {
      const fmt = RV.FORMATS[formatKey] || RV.FORMATS.vertical;
      metaBadge.textContent = `${fmt.width} × ${fmt.height} px · ${Math.round(timeline.totalDuration)} s · ${extLabel.toUpperCase()}`;
    }

    function applyFormatUi() {
      const fmt = RV.FORMATS[formatKey] || RV.FORMATS.vertical;
      previewCanvas.width = Math.round(fmt.width * 0.5);
      previewCanvas.height = Math.round(fmt.height * 0.5);
      phoneFrame.style.aspectRatio = `${fmt.width} / ${fmt.height}`;
      phoneFrame.style.width = formatKey === "vertical" ? "270px" : formatKey === "portrait" ? "250px" : "288px";
      updateMetaBadge();
      promptsPre.textContent = RV.buildExternalAiPrompts(kit, timeline, formatKey);
      drawNow();
    }

    templateSel.addEventListener("change", () => {
      template = RV.TEMPLATES[templateSel.value] ? templateSel.value : "classic";
      reelPrefs.template = template;
      saveState();
      drawNow();
    });

    formatSel.addEventListener("change", () => {
      formatKey = RV.FORMATS[formatSel.value] ? formatSel.value : "vertical";
      reelPrefs.format = formatKey;
      saveState();
      applyFormatUi();
    });

    transitionSel.addEventListener("change", () => {
      transition = RV.TRANSITIONS[transitionSel.value] ? transitionSel.value : "auto";
      reelPrefs.transition = transition;
      saveState();
      drawNow();
    });

    bgSel.addEventListener("change", () => {
      bgMode = RV.BG_MODES[bgSel.value] ? bgSel.value : "auto";
      reelPrefs.bgMode = bgMode;
      saveState();
      drawNow();
    });

    durationSel.addEventListener("change", () => {
      durationMode = durationSel.value === "short" ? "short" : "full";
      reelPrefs.durationMode = durationMode;
      saveState();
      if (hasAiVoice) {
        hasAiVoice = false;
        aiStatus.className = "muted reel-ai-status warn";
        aiStatus.textContent = t("Durée modifiée : régénérez la voix off pour synchroniser les nouvelles scènes.");
      }
      rebuildTimeline(false);
    });

    // ---- Mode audio (une voix, dialogue A/B ou sans voix)
    function applyVoiceModeUi() {
      const none = voiceMode === "none";
      aiVoiceBtn.disabled = none || bgBusy || exporting;
      aiVoiceBtn.textContent = none ? "🚫 Voix off désactivée" : "🎙️ Voix off gratuite";
      genderSel.disabled = none;
      speedSel.disabled = none;
      voiceModeNote.textContent = none
        ? "Aucune voix ni musique : seuls les textes et les sous-titres sont dans la vidéo."
        : voiceMode === "dialogue"
          ? "Deux voix alternent : le mythe et la réalité s'opposent."
          : "Une seule voix lit toutes les scènes.";
    }

    voiceModeSel.addEventListener("change", () => {
      voiceMode = ["single", "dialogue", "none"].includes(voiceModeSel.value) ? voiceModeSel.value : "single";
      reelPrefs.voiceMode = voiceMode;
      if (voiceMode === "none" && !subCb.checked) {
        subCb.checked = true;
        reelPrefs.burnSubtitles = true;
        drawNow();
      }
      saveState();
      applyVoiceModeUi();
      if (isPlaying) startPreviewAudioFrom(currentTime);
    });

    // ---- Voix off & fond IA gratuits (sans clé API)
    aiVoiceBtn.addEventListener("click", async () => {
      if (voiceMode === "none") {
        showToast("Le mode « sans voix » est actif : choisissez une voix off pour en générer une.");
        return;
      }
      pausePlayback();
      aiVoiceBtn.disabled = true;
      aiBgBtn.disabled = true;
      aiStatus.className = "muted reel-ai-status";
      aiStatus.textContent = t("Génération de la voix off gratuite…");
      try {
        const voiced = await RV.generateAiVoiceover(
          scenes,
          state.contentLang,
          (done, total) => {
            aiStatus.textContent = t("Génération de la voix off ({done}/{total})…", { done, total });
          },
          { gender: voicePref.gender, speed: voicePref.speed, mode: voiceMode }
        );
        scenes = voiced;
        timeline = RV.computeTimeline(scenes);
        hasAiVoice = true;
        aiResetBtn.hidden = false;
        aiStatus.className = "muted reel-ai-status good";
        aiStatus.textContent =
          voiceMode === "dialogue"
            ? t("✓ Dialogue A/B prêt et synchronisé ({sec} s).", { sec: Math.round(timeline.totalDuration) })
            : t("✓ Voix off prête et synchronisée ({sec} s).", { sec: Math.round(timeline.totalDuration) });
        rebuildTimeline(true);
        showToast("Voix off générée !");
      } catch (err) {
        aiStatus.className = "muted reel-ai-status warn";
        aiStatus.textContent = err && err.message ? err.message : t("Impossible de générer la voix off pour le moment.");
      } finally {
        aiVoiceBtn.disabled = false;
        refreshBgBtn();
        applyVoiceModeUi();
      }
    });

    let bgTicker = null;
    function refreshBgBtn() {
      if (!RV || bgBusy || cancelExport || exporting) return;
      const left = RV.aiCooldownRemaining ? RV.aiCooldownRemaining() : 0;
      const s = Math.max(0, Math.ceil(left / 1000));
      aiBgBtn.disabled = left > 0;
      aiBgBtn.textContent = left > 0 ? t("⏳ Fond IA ({s} s)", { s }) : t("🎥 Fond IA gratuit");
      aiRegenBtn.disabled = left > 0 || bgState.frames === null;
      aiRegenBtn.textContent = left > 0 ? t("⏳ Autre fond ({s} s)", { s }) : t("🔁 Autre fond");
    }

    async function runAiBackground(force) {
      if (bgBusy) return;
      const left = RV.aiCooldownRemaining ? RV.aiCooldownRemaining() : 0;
      if (left > 0) {
        showToast(t("Le générateur gratuit attend {s} s entre deux images.", { s: Math.ceil(left / 1000) }));
        return;
      }
      pausePlayback();
      bgBusy = true;
      aiVoiceBtn.disabled = true;
      aiBgBtn.disabled = true;
      aiStatus.className = "muted reel-ai-status";
      aiStatus.textContent = force
        ? t("Nouvelle graine : génération du fond IA (patientez 10–60 s)…")
        : t("Génération du fond IA gratuit (1 image, patientez 10–60 s)…");
      try {
        const seed = force ? Math.floor(Math.random() * 900000) : bgState.seed === null || bgState.seed === undefined ? undefined : bgState.seed;
        const clip = await RV.generateAiBackgroundClip(kit, { seed, force: Boolean(force) });
        bgState = clip;
        aiResetBtn.hidden = false;
        aiRegenBtn.hidden = false;
        aiRawLink.href = clip.rawSrc;
        aiRawLink.hidden = false;
        aiSeedLabel.textContent = t("Graine {seed} · « Autre fond » en tire une nouvelle.", { seed: clip.seed });
        if (clip.tainted) {
          aiStatus.className = "muted reel-ai-status warn";
          aiStatus.textContent = t("Image IA prête (téléchargeable ci-dessous), mais protégée par CORS : le rendu final utilisera le fond animé NoorStudio.");
        } else {
          aiStatus.className = "muted reel-ai-status good";
          aiStatus.textContent = clip.cached
            ? t("✓ Fond IA réutilisé depuis le cache (aucune nouvelle requête).")
            : t("✓ Fond IA appliqué et mis en cache pour la prochaine fois !");
        }
        drawNow();
        showToast("Fond IA généré !");
      } catch (err) {
        aiStatus.className = "muted reel-ai-status warn";
        aiStatus.textContent = err && err.message ? err.message : t("Impossible de générer le fond IA.");
      } finally {
        bgBusy = false;
        aiVoiceBtn.disabled = false;
        refreshBgBtn();
        applyVoiceModeUi();
      }
    }

    aiBgBtn.addEventListener("click", () => runAiBackground(false));
    aiRegenBtn.addEventListener("click", () => runAiBackground(true));
    bgTicker = setInterval(refreshBgBtn, 1000);

    // Image personnelle importée par l'utilisateur
    customInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      try {
        const url = URL.createObjectURL(file);
        const img = await new Promise((resolve, reject) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = reject;
          im.src = url;
        });
        bgState = { frames: [img], urls: [url], rawSrc: url, tainted: false, seed: null, custom: true };
        aiResetBtn.hidden = false;
        aiRegenBtn.hidden = true;
        aiRawLink.hidden = true;
        aiSeedLabel.textContent = t("Image personnelle : {name}", { name: file.name });
        aiStatus.className = "muted reel-ai-status good";
        aiStatus.textContent = t("✓ Image personnelle appliquée au fond du Reel.");
        drawNow();
        showToast("Image de fond appliquée !");
      } catch {
        aiStatus.className = "muted reel-ai-status warn";
        aiStatus.textContent = t("Impossible de lire cette image.");
      }
    });

    // Musique de fond
    musicInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      musicStatus.className = "muted reel-ai-status";
      musicStatus.textContent = t("Décodage de la musique…");
      try {
        const arr = await file.arrayBuffer();
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const buffer = await ctx.decodeAudioData(arr.slice(0));
        ctx.close().catch(() => {});
        music.buffer = buffer;
        music.name = file.name;
        musicRemoveBtn.hidden = false;
        musicStatus.className = "muted reel-ai-status good";
        musicStatus.textContent = t("✓ Musique prête : {name} ({s} s).", { name: file.name, s: Math.round(buffer.duration) });
        updateReelEstimate();
        if (isPlaying) startPreviewAudioFrom(currentTime);
      } catch {
        musicStatus.className = "muted reel-ai-status warn";
        musicStatus.textContent = t("Impossible de lire ce fichier audio.");
      }
    });

    musicVolumeRange.addEventListener("input", () => {
      music.volume = Number(musicVolumeRange.value) / 100;
      musicVolumeValue.textContent = `${musicVolumeRange.value} %`;
      reelPrefs.musicVolume = music.volume;
      saveState();
    });

    musicRemoveBtn.addEventListener("click", () => {
      music.buffer = null;
      music.name = "";
      musicRemoveBtn.hidden = true;
      musicStatus.textContent = "";
      updateReelEstimate();
      if (isPlaying) startPreviewAudioFrom(currentTime);
    });

    aiResetBtn.addEventListener("click", () => {
      pausePlayback();
      hasAiVoice = false;
      bgState = { frames: null, urls: [], rawSrc: "", tainted: false, seed: null };
      aiResetBtn.hidden = true;
      aiRegenBtn.hidden = true;
      aiRawLink.hidden = true;
      aiSeedLabel.textContent = "";
      aiStatus.textContent = "";
      refreshBgBtn();
      rebuildTimeline(false);
    });

    // ---- Export Vidéo (.mp4 / .webm) & Sous-titres (.srt)
    exportSrtBtn.addEventListener("click", () => {
      const srt = RV.buildSrt(timeline);
      const blob = new Blob([srt], { type: "text/plain;charset=utf-8" });
      downloadBlob(blob, `reel-${state.contentLang}-${new Date().toISOString().slice(0, 10)}.srt`);
      showToast("Sous-titres .srt téléchargés !");
    });

    exportVidBtn.addEventListener("click", async () => {
      if (refErrors.length) return;
      pausePlayback();
      await ensureCanvasFonts();
      exporting = true;
      exportVidBtn.disabled = true;
      aiVoiceBtn.disabled = true;
      aiBgBtn.disabled = true;
      cancelExpBtn.hidden = false;
      exportProgressWrap.hidden = false;
      exportFill.style.width = "0%";
      const fmt = RV.FORMATS[formatKey] || RV.FORMATS.vertical;
      exportText.textContent = t("Préparation de l'encodage {w}×{h} ({format})…", { w: fmt.width, h: fmt.height, format: fmt.label });

      try {
        const res = await RV.exportVideo(timeline, currentOpts(true), {
          onCancelToken: (fn) => {
            cancelExport = fn;
          },
          onProgress: (elapsed, total) => {
            const pct = Math.min(100, Math.round((elapsed / Math.max(0.1, total)) * 100));
            exportFill.style.width = `${pct}%`;
            exportText.textContent = t("Rendu vidéo Instagram : {e}s / {t}s ({p}%)", {
              e: Math.round(elapsed),
              t: Math.round(total),
              p: pct,
            });
          },
        });
        downloadBlob(res.blob, `noorstudio-reel-${state.contentLang}-${new Date().toISOString().slice(0, 10)}.${res.ext}`);
        showToast(t("Vidéo Reel ({ext}) exportée !", { ext: res.ext.toUpperCase() }));
      } catch (err) {
        if (err && err.message === "CANCELLED") showToast("Export vidéo annulé.");
        else showToast((err && err.message) || "Impossible d'exporter la vidéo.");
      } finally {
        cancelExport = null;
        exporting = false;
        exportVidBtn.disabled = refErrors.length > 0;
        exportSeriesBtn.disabled = refErrors.length > 0;
        aiVoiceBtn.disabled = false;
        refreshBgBtn();
        applyVoiceModeUi();
        cancelExpBtn.hidden = true;
        exportProgressWrap.hidden = true;
      }
    });

    // ---- Série de 3 épisodes : découpe la chronologie en trois vidéos
    exportSeriesBtn.addEventListener("click", async () => {
      if (refErrors.length) return;
      if (timeline.scenes.length < 3) {
        showToast("Série impossible : le script doit contenir au moins 3 scènes.");
        return;
      }
      pausePlayback();
      await ensureCanvasFonts();
      exporting = true;
      exportVidBtn.disabled = true;
      exportSeriesBtn.disabled = true;
      aiVoiceBtn.disabled = true;
      aiBgBtn.disabled = true;
      cancelExpBtn.hidden = false;
      exportProgressWrap.hidden = false;
      exportFill.style.width = "0%";
      exportText.textContent = "Série de 3 épisodes : préparation…";

      const all = timeline.scenes;
      const base = Math.floor(all.length / 3);
      const rem = all.length % 3;
      const groups = [];
      let cursor = 0;
      for (let i = 0; i < 3; i++) {
        const size = base + (i < rem ? 1 : 0);
        groups.push(all.slice(cursor, cursor + size));
        cursor += size;
      }

      try {
        for (let i = 0; i < groups.length; i++) {
          const epTimeline = RV.computeTimeline(groups[i].map((s) => ({ ...s })));
          exportText.textContent = `Épisode ${i + 1}/3 : rendu (${Math.round(epTimeline.totalDuration)} s)…`;
          const res = await RV.exportVideo(epTimeline, currentOpts(true), {
            onCancelToken: (fn) => {
              cancelExport = fn;
            },
            onProgress: (elapsed, total) => {
              const pct = Math.min(100, Math.round(((i + elapsed / Math.max(0.1, total)) / 3) * 100));
              exportFill.style.width = `${pct}%`;
              exportText.textContent = `Épisode ${i + 1}/3 : ${Math.round(elapsed)}s / ${Math.round(total)}s (${pct}% de la série)`;
            },
          });
          downloadBlob(res.blob, `noorstudio-serie-${state.contentLang}-${new Date().toISOString().slice(0, 10)}-ep${i + 1}.${res.ext}`);
        }
        showToast("Série de 3 épisodes exportée !");
      } catch (err) {
        if (err && err.message === "CANCELLED") showToast("Export de la série annulé.");
        else showToast((err && err.message) || "Impossible d'exporter la série.");
      } finally {
        cancelExport = null;
        exporting = false;
        exportVidBtn.disabled = refErrors.length > 0;
        exportSeriesBtn.disabled = refErrors.length > 0;
        aiVoiceBtn.disabled = false;
        refreshBgBtn();
        applyVoiceModeUi();
        cancelExpBtn.hidden = true;
        exportProgressWrap.hidden = true;
      }
    });

    cancelExpBtn.addEventListener("click", () => {
      if (cancelExport) cancelExport();
    });

    activeReelCleanup = (opts = {}) => {
      pausePlayback();
      if (!opts.pauseOnly && bgTicker) {
        clearInterval(bgTicker);
        bgTicker = null;
      }
      if (!opts.pauseOnly && cancelExport) cancelExport();
    };

    refreshBgBtn();
    applyVoiceModeUi();
    rebuildTimeline(false);
    applyFormatUi();
    ensureCanvasFonts().then(() => {
      if (document.body.contains(previewCanvas)) drawNow();
    });
  }

  function renderGeneratorResults() {
    if (activeReelCleanup) {
      activeReelCleanup();
      activeReelCleanup = null;
    }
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
    titleWrap.append(mk("h2", "", t("3. Résultat : {label}", { label: kit.label })), mk("p", "muted", t("{n} slide(s) · légende · script Reel · vidéo 9:16", { n: kit.slides.length })));
    const actions = mk("div", "gen-actions");

    const studioBtn = mk("button", "btn btn-primary", "🎨 Ouvrir dans le Studio");
    studioBtn.type = "button";
    studioBtn.addEventListener("click", () => sendKitToStudio(kit));
    const videoBtn = mk("button", "btn btn-secondary", "🎬 Vidéo Reel (9:16)");
    videoBtn.type = "button";
    videoBtn.addEventListener("click", () => {
      const target = $("gen-reel-studio");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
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

    actions.append(studioBtn, videoBtn, capBtn, tpBtn, planWrap);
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

    // Studio Vidéo Reel 9:16
    renderReelVideoStudio(panel, kit);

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
          list: topicsI18nLangs().join(", "),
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
      edited: Boolean(o.edited),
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
      scheduleIgPreview();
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
      ? t("Enregistrement local : actif · Protection contre l'effacement par le navigateur : {p} · Mode hors ligne : {o}.", { p: persisted, o: offline })
      : t("⚠ Enregistrement local indisponible (stockage plein ou bloqué) : exportez vos données régulièrement.");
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
    updateAutoBackupStatus();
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
  function buildBackupPayload() {
    return {
      app: "noorstudio",
      version: 3,
      exportedAt: new Date().toISOString(),
      state: {
        ...currentWork(),
        handle: state.handle,
        planner: state.planner,
        published: state.published || [],
        checklistDone: state.checklistDone,
        generator: state.generator,
        reelPrefs: state.reelPrefs,
        logo: state.logo,
        reviews: state.reviews,
        priority: state.priority,
      },
      drafts: loadDrafts(),
    };
  }

  function exportAllData() {
    const payload = buildBackupPayload();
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
        topicId: asString(o.topicId, 60),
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
    state.published = Array.isArray(st.published) ? st.published.filter((c) => typeof c === "string").slice(0, 500) : [];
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
        angle: VALID_ANGLES.includes(st.generator.angle) ? st.generator.angle : "myth",
        favorites: Array.isArray(st.generator.favorites)
          ? st.generator.favorites.filter((id) => typeof id === "string" && id).slice(0, 200)
          : state.generator.favorites,
        free: {
          topic: asString(st.generator.free && st.generator.free.topic, 200),
          myth: asString(st.generator.free && st.generator.free.myth, 400),
          message: asString(st.generator.free && st.generator.free.message, 1200),
          arabic: asString(st.generator.free && st.generator.free.arabic, 1200),
          source: asString(st.generator.free && st.generator.free.source, 300),
        },
      };
    }
    state.reelPrefs = sanitizeReelPrefs(st.reelPrefs);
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

  // ---- Sauvegarde automatique en fichier (File System Access API)
  const AUTO_BACKUP_INTERVALS = [5, 15, 30, 60];
  const AUTO_BACKUP_TICK_MS = 30000;
  const BACKUP_DB_NAME = "noorstudio-backup";
  const BACKUP_DB_STORE = "handles";
  let autoBackupHandle = null;
  let autoBackupPermission = "prompt";
  let autoBackupWriting = false;
  let autoBackupTimer = null;
  let backupDbPromise = null;

  function autoBackupSupported() {
    return typeof window.showSaveFilePicker === "function";
  }

  function autoBackupCfg() {
    if (!state.autoBackup || typeof state.autoBackup !== "object") {
      state.autoBackup = { enabled: false, intervalMin: 15, fileName: "", lastSavedAt: "", lastSignature: "" };
    }
    return state.autoBackup;
  }

  function hashText(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36) + "-" + str.length.toString(36);
  }

  function backupSignature(payload) {
    return hashText(JSON.stringify({ state: payload.state, drafts: payload.drafts }));
  }

  function openBackupDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB indisponible"));
        return;
      }
      const req = indexedDB.open(BACKUP_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(BACKUP_DB_STORE)) db.createObjectStore(BACKUP_DB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB indisponible"));
    });
  }

  function backupDb() {
    if (!backupDbPromise) {
      backupDbPromise = openBackupDb().catch((err) => {
        backupDbPromise = null;
        throw err;
      });
    }
    return backupDbPromise;
  }

  async function getStoredBackupHandle() {
    const db = await backupDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(BACKUP_DB_STORE, "readonly");
      const req = tx.objectStore(BACKUP_DB_STORE).get("autobackup");
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function storeBackupHandle(handle) {
    const db = await backupDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(BACKUP_DB_STORE, "readwrite");
      tx.objectStore(BACKUP_DB_STORE).put(handle, "autobackup");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function forgetBackupHandle() {
    try {
      const db = await backupDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(BACKUP_DB_STORE, "readwrite");
        tx.objectStore(BACKUP_DB_STORE).delete("autobackup");
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      /* ignoré */
    }
  }

  function updateAutoBackupStatus(errorMsg) {
    const el = $("auto-backup-status");
    if (!el) return;
    const cfg = autoBackupCfg();
    const supported = autoBackupSupported();
    const hasFile = Boolean(autoBackupHandle);
    $("auto-backup-now").disabled = !supported;
    $("auto-backup-disable").disabled = !(cfg.enabled || hasFile);
    el.classList.remove("warn");

    if (!supported) {
      el.textContent = t("Ce navigateur ne permet pas d'écrire automatiquement un fichier. Utilisez « Exporter (.json) » régulièrement, ou ouvrez l'application dans Chrome ou Edge.");
      el.classList.add("warn");
      return;
    }
    if (errorMsg) {
      el.textContent = t("Sauvegarde automatique impossible : {err}", { err: errorMsg });
      el.classList.add("warn");
      return;
    }
    if (!cfg.enabled) {
      el.textContent = t("Sauvegarde automatique désactivée.");
      return;
    }
    if (!hasFile) {
      el.textContent = t("Fichier de sauvegarde à rechoisir : cliquez sur « Choisir un fichier… » pour réactiver la sauvegarde automatique.");
      el.classList.add("warn");
      return;
    }
    if (autoBackupPermission !== "granted") {
      el.textContent = t("Autorisation du fichier à renouveler : cliquez sur « Sauvegarder maintenant ».");
      el.classList.add("warn");
      return;
    }
    const when = cfg.lastSavedAt ? formatDate(cfg.lastSavedAt) : t("jamais");
    el.textContent = t("Sauvegarde automatique active toutes les {min} min · Dernière : {date} · Fichier : {name}", {
      min: cfg.intervalMin,
      date: when,
      name: cfg.fileName || autoBackupHandle.name,
    });
  }

  async function queryBackupPermission(handle) {
    if (!handle) return "prompt";
    try {
      if (!handle.queryPermission) return "granted";
      return (await handle.queryPermission({ mode: "readwrite" })) || "prompt";
    } catch {
      return "prompt";
    }
  }

  async function ensureBackupPermission(handle) {
    if (!handle) return false;
    let perm = await queryBackupPermission(handle);
    if (perm !== "granted" && handle.requestPermission) {
      try {
        perm = (await handle.requestPermission({ mode: "readwrite" })) || "prompt";
      } catch {
        perm = "prompt";
      }
    }
    autoBackupPermission = perm;
    return perm === "granted";
  }

  async function runAutoBackup(opts) {
    const force = Boolean(opts && opts.force);
    const silent = Boolean(opts && opts.silent);
    const cfg = autoBackupCfg();
    if (!autoBackupHandle || autoBackupWriting) return false;
    autoBackupWriting = true;
    try {
      const perm = await queryBackupPermission(autoBackupHandle);
      autoBackupPermission = perm;
      if (perm !== "granted") {
        updateAutoBackupStatus();
        if (!silent) showToast(t("Autorisation refusée : la sauvegarde automatique reste en pause."));
        return false;
      }
      const payload = buildBackupPayload();
      const signature = backupSignature(payload);
      if (!force && cfg.lastSignature === signature && cfg.lastSavedAt) {
        if (!silent) showToast(t("Aucune modification depuis la dernière sauvegarde."));
        updateAutoBackupStatus();
        return true;
      }
      const writable = await autoBackupHandle.createWritable();
      await writable.write(JSON.stringify(payload, null, 2));
      await writable.close();
      cfg.lastSavedAt = new Date().toISOString();
      cfg.lastSignature = signature;
      saveState();
      updateAutoBackupStatus();
      if (!silent) showToast(t("Sauvegarde écrite dans le fichier."));
      return true;
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      updateAutoBackupStatus(msg);
      if (!silent) showToast(t("Sauvegarde automatique impossible : {err}", { err: msg }));
      return false;
    } finally {
      autoBackupWriting = false;
    }
  }

  function stopAutoBackupTimer() {
    if (autoBackupTimer) {
      clearInterval(autoBackupTimer);
      autoBackupTimer = null;
    }
  }

  function startAutoBackupTimer() {
    stopAutoBackupTimer();
    autoBackupTimer = setInterval(() => {
      const cfg = autoBackupCfg();
      if (!cfg.enabled || !autoBackupHandle || autoBackupPermission !== "granted") return;
      const last = cfg.lastSavedAt ? Date.parse(cfg.lastSavedAt) : 0;
      const due = !last || Date.now() - last >= cfg.intervalMin * 60000;
      if (due) runAutoBackup({ silent: true });
    }, AUTO_BACKUP_TICK_MS);
  }

  async function chooseBackupFile() {
    if (!autoBackupSupported()) {
      showToast(t("Ce navigateur ne permet pas d'écrire automatiquement un fichier. Utilisez « Exporter (.json) » régulièrement, ou ouvrez l'application dans Chrome ou Edge."));
      return;
    }
    let handle;
    try {
      handle = await window.showSaveFilePicker({
        suggestedName: "noorstudio-sauvegarde-auto.json",
        types: [{ description: t("Sauvegarde NoorStudio"), accept: { "application/json": [".json"] } }],
      });
    } catch (err) {
      if (err && err.name === "AbortError") {
        showToast(t("Sélection du fichier annulée."));
      } else {
        showToast(t("Impossible d'ouvrir le sélecteur de fichier : utilisez Chrome ou Edge, ou exportez manuellement."));
      }
      return;
    }
    const granted = await ensureBackupPermission(handle);
    if (!granted) {
      showToast(t("Autorisation refusée : la sauvegarde automatique reste en pause."));
      return;
    }
    autoBackupHandle = handle;
    const cfg = autoBackupCfg();
    cfg.enabled = true;
    cfg.fileName = handle.name;
    cfg.lastSavedAt = "";
    cfg.lastSignature = "";
    saveState();
    try {
      await storeBackupHandle(handle);
    } catch {
      /* le fichier reste utilisable jusqu'au rechargement */
    }
    startAutoBackupTimer();
    updateAutoBackupStatus();
    const ok = await runAutoBackup({ force: true, silent: true });
    if (ok) {
      showToast(
        t("Sauvegarde automatique activée : le fichier « {name} » sera réécrit toutes les {min} min.", {
          name: handle.name,
          min: cfg.intervalMin,
        })
      );
    }
  }

  $("auto-backup-choose").addEventListener("click", chooseBackupFile);

  $("auto-backup-now").addEventListener("click", async () => {
    if (!autoBackupHandle) {
      chooseBackupFile();
      return;
    }
    const granted = await ensureBackupPermission(autoBackupHandle);
    if (!granted) {
      updateAutoBackupStatus();
      showToast(t("Autorisation refusée : la sauvegarde automatique reste en pause."));
      return;
    }
    const cfg = autoBackupCfg();
    cfg.enabled = true;
    if (!cfg.fileName) cfg.fileName = autoBackupHandle.name;
    saveState();
    startAutoBackupTimer();
    await runAutoBackup();
  });

  $("auto-backup-disable").addEventListener("click", async () => {
    const cfg = autoBackupCfg();
    cfg.enabled = false;
    cfg.fileName = "";
    cfg.lastSavedAt = "";
    cfg.lastSignature = "";
    saveState();
    stopAutoBackupTimer();
    autoBackupHandle = null;
    autoBackupPermission = "prompt";
    await forgetBackupHandle();
    updateAutoBackupStatus();
    showToast(t("Sauvegarde automatique désactivée et fichier oublié."));
  });

  $("auto-backup-interval").addEventListener("change", (e) => {
    const cfg = autoBackupCfg();
    const n = Number(e.target.value);
    cfg.intervalMin = AUTO_BACKUP_INTERVALS.includes(n) ? n : 15;
    saveState();
    updateAutoBackupStatus();
  });

  async function initAutoBackup() {
    const cfg = autoBackupCfg();
    const select = $("auto-backup-interval");
    if (select) select.value = String(cfg.intervalMin);
    autoBackupPermission = "prompt";
    if (autoBackupSupported()) {
      try {
        const handle = await getStoredBackupHandle();
        if (handle) {
          autoBackupHandle = handle;
          autoBackupPermission = await queryBackupPermission(handle);
          if (autoBackupPermission === "granted" && cfg.enabled) startAutoBackupTimer();
        }
      } catch {
        /* IndexedDB indisponible : le fichier sera à rechoisir */
      }
    }
    updateAutoBackupStatus();
  }

  $("reset-all-btn").addEventListener("click", async () => {
    if (!askConfirm("Effacer TOUTES les données (travail en cours, planning, brouillons) ? Cette action est irréversible. Pensez à exporter d'abord.")) return;
    stopAutoBackupTimer();
    autoBackupHandle = null;
    await forgetBackupHandle();
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(DRAFTS_KEY);
      localStorage.removeItem(ROTATION_KEY);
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
      updateAutoBackupStatus();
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
  updateExportFormatNote();
  updateIgCaptionCounter();
  setLogoImage(state.logo && state.logo.dataUrl);
  syncLogoControls();
  updateLangStatus();
  renderExportGate();
  initAutoBackup();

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
