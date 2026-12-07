/*
 * NoorStudio — texte coranique de RÉFÉRENCE, importé par l'utilisateur (non fourni avec le site).
 *
 * Pourquoi : un verset recopié à la main peut contenir une faute. Une fois le texte de référence importé,
 * le site peut REMPLIR l'arabe à partir de « sourate:verset » et SIGNALER tout écart.
 *
 * Source attendue : le fichier texte de https://tanzil.net/download (ligne = « sourate|verset|texte »).
 * Le texte de Tanzil est protégé par sa licence (attribution, texte non modifié) : lisez-la sur leur site.
 * Le fichier est gardé dans IndexedDB, uniquement dans ce navigateur.
 *
 * Comparaison : « squelette consonantique » (sans voyelles, signes coraniques ni alifs), pour tolérer les
 * différences d'orthographe entre le texte uthmani et l'orthographe usuelle. Elle détecte lettres manquantes,
 * ajoutées ou changées ; elle ne détecte PAS une voyelle (tashkil) fausse : relisez toujours dans un mushaf.
 */
window.QuranText = (() => {
  const DB_NAME = "noorstudio-quran";
  const STORE = "kv";
  const KEY = "tanzil";
  let verses = null; // { "2:183": "texte" }
  let meta = null; // { source, fileName, importedAt, count, license }
  const skeletonCache = new Map();

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB indisponible"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGet() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const r = db.transaction(STORE).objectStore(STORE).get(KEY);
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
  }

  async function dbPut(value) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      if (value === null) tx.objectStore(STORE).delete(KEY);
      else tx.objectStore(STORE).put(value, KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // Squelette consonantique (voir l'en-tête)
  function skeleton(text) {
    let s = String(text);
    s = s.replace(/[\u06DD\u06DE\u06E9\uFD3E\uFD3F\u0660-\u0669\u06F0-\u06F9]/g, " ");
    s = s.replace(/و\u0670/g, "ا");
    s = s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g, "");
    s = s.replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ئ/g, "ي").replace(/ؤ/g, "و").replace(/ء/g, "");
    s = s.replace(/ا/g, "");
    return s.replace(/\s+/g, "");
  }

  const BASMALA_SKELETON = skeleton("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ");

  // Certaines sources placent la basmala devant le 1er verset de chaque sourate : on la retire (sauf sourate 1)
  function verseText(surah, ayah) {
    if (!verses) return "";
    let text = verses[`${surah}:${ayah}`] || "";
    if (ayah === 1 && surah !== 1 && skeleton(text).startsWith(BASMALA_SKELETON) && skeleton(text).length > BASMALA_SKELETON.length) {
      // on retire les 4 premiers mots (la basmala en compte 4)
      text = text.trim().split(/\s+/).slice(4).join(" ");
    }
    return text;
  }

  function get(surah, from, to = from) {
    const out = [];
    for (let a = from; a <= to; a++) out.push(verseText(surah, a));
    return out.join(" ").trim();
  }

  function rangeSkeleton(surah, from, to) {
    const k = `${surah}:${from}-${to}`;
    if (!skeletonCache.has(k)) skeletonCache.set(k, skeleton(get(surah, from, to)));
    return skeletonCache.get(k);
  }

  // Le texte saisi doit figurer dans le texte de référence (un extrait d'un verset est accepté)
  function matches(arabic, surah, from, to = from) {
    if (!verses) return { checked: false, ok: false };
    const a = skeleton(arabic);
    if (a.length < 3) return { checked: true, ok: false, reason: "short" };
    const ref = rangeSkeleton(surah, from, to);
    if (!ref) return { checked: true, ok: false, reason: "missing" };
    return { checked: true, ok: ref.includes(a), reason: ref.includes(a) ? "" : "differs" };
  }

  // Import d'un fichier « sourate|verset|texte ». strict = vérifie les 6 236 versets et leur répartition.
  async function importTanzil(fileText, fileName = "", options = {}) {
    const strict = options.strict !== false;
    const map = {};
    const licenseLines = [];
    let count = 0;
    String(fileText)
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .forEach((line) => {
        const l = line.trim();
        if (!l) return;
        if (l.startsWith("#")) {
          licenseLines.push(l.replace(/^#\s?/, ""));
          return;
        }
        const m = l.match(/^(\d{1,3})\|(\d{1,3})\|(.+)$/);
        if (!m) return;
        map[`${Number(m[1])}:${Number(m[2])}`] = m[3].trim();
        count++;
      });

    if (strict) {
      const Q = window.QURAN_META;
      if (!Q) throw new Error("quran-data.js manquant");
      if (count !== Q.total) throw new Error(`Fichier incomplet : ${count} versets trouvés au lieu de ${Q.total}.`);
      for (const sr of Q.surahs) {
        for (let a = 1; a <= sr.ayahs; a++) {
          if (!map[`${sr.n}:${a}`]) throw new Error(`Verset manquant : ${sr.n}:${a}.`);
        }
      }
    } else if (!count) {
      throw new Error("Aucun verset reconnu (format attendu : sourate|verset|texte).");
    }

    const info = {
      source: "Tanzil (import manuel)",
      fileName: String(fileName).slice(0, 120),
      importedAt: new Date().toISOString(),
      count,
      license: licenseLines.join("\n").slice(0, 3000),
    };
    // Si IndexedDB est indisponible (navigation privée…), le texte reste utilisable jusqu'à la fermeture de la page
    try {
      await dbPut({ meta: info, verses: map });
      info.persisted = true;
    } catch {
      info.persisted = false;
    }
    verses = map;
    meta = info;
    skeletonCache.clear();
    return info;
  }

  async function load() {
    try {
      const rec = await dbGet();
      if (rec && rec.verses) {
        verses = rec.verses;
        meta = rec.meta;
        skeletonCache.clear();
      }
    } catch {
      /* IndexedDB indisponible : la vérification reste simplement inactive */
    }
    return Boolean(verses);
  }

  async function clear() {
    verses = null;
    meta = null;
    skeletonCache.clear();
    try {
      await dbPut(null);
    } catch {
      /* ignoré */
    }
  }

  return { skeleton, get, matches, importTanzil, load, clear, ready: () => Boolean(verses), info: () => meta };
})();
