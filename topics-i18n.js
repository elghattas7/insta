/*
 * NoorStudio — traductions du générateur de sujets, chargées à la demande.
 *
 * Chaque langue (sauf fr/en, fournis par topics.js) vit dans topics-i18n/<code>.js.
 * Le fichier n'est téléchargé que lorsque la langue est choisie : le démarrage ne
 * charge plus ~1,5 Mo de traductions.
 *
 * Pour ajouter une langue : générer topics-i18n/<code>.js puis ajouter le code à "available".
 */
(() => {
  const T = window.STUDIO_TOPICS;
  const LANGS = [
    "ar", "bn", "de", "es", "fa", "ha", "hi", "id", "it", "ja", "ko",
    "ms", "nl", "pl", "pt", "ru", "sw", "th", "tl", "tr", "uk", "ur", "vi", "zh",
  ];
  const PACKS = (window.STUDIO_TOPICS_I18N_PACKS = window.STUDIO_TOPICS_I18N_PACKS || {});
  const loading = {};

  function applyPack(lang) {
    const pack = PACKS[lang];
    if (!pack || !T) return false;
    if (pack.ui) T.ui[lang] = Object.assign({}, T.ui[lang] || {}, pack.ui);
    if (pack.topics) {
      T.topics.forEach((topic) => {
        const extra = pack.topics[topic.id];
        if (extra) topic.i18n[lang] = Object.assign({}, topic.i18n[lang] || {}, extra);
      });
    }
    return true;
  }

  /**
   * Charge (si nécessaire) le pack d'une langue. Promise<boolean>.
   * fr/en sont toujours disponibles via topics.js.
   */
  function load(lang) {
    if (!lang) return Promise.resolve(false);
    if (!LANGS.includes(lang)) return Promise.resolve(Boolean(T && T.ui[lang]));
    if (PACKS[lang]) return Promise.resolve(applyPack(lang));
    if (loading[lang]) return loading[lang];
    loading[lang] = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = `topics-i18n/${lang}.js`;
      s.async = true;
      s.onload = () => resolve(applyPack(lang));
      s.onerror = () => {
        delete loading[lang];
        resolve(false);
      };
      document.head.appendChild(s);
    });
    return loading[lang];
  }

  window.STUDIO_TOPICS_I18N = {
    available: LANGS.slice(),
    load,
    applyPack,
    has: (lang) => LANGS.includes(lang) || Boolean(T && T.ui[lang]),
    isLoaded: (lang) => Boolean(T && T.ui[lang]),
  };
})();
