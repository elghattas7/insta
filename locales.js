/*
 * NoorStudio — index des contenus par langue.
 *
 * Chaque langue qui a du contenu prêt à l'emploi vit dans son propre fichier locales/<code>.js,
 * chargé uniquement quand on choisit la langue (le français est chargé au démarrage car il sert de repli).
 *
 * Pour ajouter une langue : créer locales/<code>.js (copier locales/en.js et traduire) puis ajouter le code à "available".
 */
window.STUDIO_LOCALES = {
  languages: window.BYENAH_LANGUAGES || [],

  // Langues disposant d'un fichier locales/<code>.js
  available: ["fr","en","es","pt","zh","hi","bn","ru","ur","id","de","tr","it","ja","ko","fa","ar","nl","sw","ha","pl","uk","vi","th","ms","tl"],

  // Rempli au fur et à mesure du chargement des fichiers
  byLang: {},

  _loading: {},

  // Charge le contenu d'une langue (Promise<boolean> : true si le contenu est disponible)
  load(code) {
    if (this.byLang[code]) return Promise.resolve(true);
    if (!this.available.includes(code)) return Promise.resolve(false);
    if (this._loading[code]) return this._loading[code];
    this._loading[code] = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "locales/" + code + ".js";
      script.onload = () => resolve(Boolean(this.byLang[code]));
      script.onerror = () => {
        delete this._loading[code];
        resolve(false);
      };
      document.head.appendChild(script);
    });
    return this._loading[code];
  },
};
