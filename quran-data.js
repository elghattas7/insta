/*
 * NoorStudio — repères du Coran pour contrôler les références (pas le texte des versets).
 * Source des nombres de versets : décompte standard (riwaya Hafs), total 6 236.
 *
 * ⚠ Ce fichier vérifie qu'une référence « sourate:verset » EXISTE (ex. 2:300 n'existe pas).
 *   Il ne vérifie pas que le texte arabe correspond au verset : cette relecture reste humaine.
 */
window.QURAN_META = (() => {
  const raw = [
    ["Al-Fatiha", 7], ["Al-Baqara", 286], ["Al-Imran", 200], ["An-Nisa", 176], ["Al-Ma'ida", 120],
    ["Al-An'am", 165], ["Al-A'raf", 206], ["Al-Anfal", 75], ["At-Tawba", 129], ["Yunus", 109],
    ["Hud", 123], ["Yusuf", 111], ["Ar-Ra'd", 43], ["Ibrahim", 52], ["Al-Hijr", 99],
    ["An-Nahl", 128], ["Al-Isra", 111], ["Al-Kahf", 110], ["Maryam", 98], ["Ta-Ha", 135],
    ["Al-Anbiya", 112], ["Al-Hajj", 78], ["Al-Mu'minun", 118], ["An-Nur", 64], ["Al-Furqan", 77],
    ["Ash-Shu'ara", 227], ["An-Naml", 93], ["Al-Qasas", 88], ["Al-Ankabut", 69], ["Ar-Rum", 60],
    ["Luqman", 34], ["As-Sajda", 30], ["Al-Ahzab", 73], ["Saba", 54], ["Fatir", 45],
    ["Ya-Sin", 83], ["As-Saffat", 182], ["Sad", 88], ["Az-Zumar", 75], ["Ghafir", 85],
    ["Fussilat", 54], ["Ash-Shura", 53], ["Az-Zukhruf", 89], ["Ad-Dukhan", 59], ["Al-Jathiya", 37],
    ["Al-Ahqaf", 35], ["Muhammad", 38], ["Al-Fath", 29], ["Al-Hujurat", 18], ["Qaf", 45],
    ["Adh-Dhariyat", 60], ["At-Tur", 49], ["An-Najm", 62], ["Al-Qamar", 55], ["Ar-Rahman", 78],
    ["Al-Waqi'a", 96], ["Al-Hadid", 29], ["Al-Mujadila", 22], ["Al-Hashr", 24], ["Al-Mumtahana", 13],
    ["As-Saff", 14], ["Al-Jumu'a", 11], ["Al-Munafiqun", 11], ["At-Taghabun", 18], ["At-Talaq", 12],
    ["At-Tahrim", 12], ["Al-Mulk", 30], ["Al-Qalam", 52], ["Al-Haqqa", 52], ["Al-Ma'arij", 44],
    ["Nuh", 28], ["Al-Jinn", 28], ["Al-Muzzammil", 20], ["Al-Muddaththir", 56], ["Al-Qiyama", 40],
    ["Al-Insan", 31], ["Al-Mursalat", 50], ["An-Naba", 40], ["An-Nazi'at", 46], ["Abasa", 42],
    ["At-Takwir", 29], ["Al-Infitar", 19], ["Al-Mutaffifin", 36], ["Al-Inshiqaq", 25], ["Al-Buruj", 22],
    ["At-Tariq", 17], ["Al-A'la", 19], ["Al-Ghashiya", 26], ["Al-Fajr", 30], ["Al-Balad", 20],
    ["Ash-Shams", 15], ["Al-Layl", 21], ["Ad-Duha", 11], ["Ash-Sharh", 8], ["At-Tin", 8],
    ["Al-Alaq", 19], ["Al-Qadr", 5], ["Al-Bayyina", 8], ["Az-Zalzala", 8], ["Al-Adiyat", 11],
    ["Al-Qari'a", 11], ["At-Takathur", 8], ["Al-Asr", 3], ["Al-Humaza", 9], ["Al-Fil", 5],
    ["Quraysh", 4], ["Al-Ma'un", 7], ["Al-Kawthar", 3], ["Al-Kafirun", 6], ["An-Nasr", 3],
    ["Al-Masad", 5], ["Al-Ikhlas", 4], ["Al-Falaq", 5], ["An-Nas", 6],
  ];

  const surahs = raw.map(([name, ayahs], i) => ({ n: i + 1, name, ayahs }));
  const total = surahs.reduce((sum, sr) => sum + sr.ayahs, 0);
  if (surahs.length !== 114 || total !== 6236) {
    console.warn("QURAN_META : table incohérente", surahs.length, total);
  }

  // Valide « sourate » + « verset ou plage » (ex. "183", "1-4").
  // Retourne { ok:true, surah, from, to } ou { ok:false, code, params, message } (message = français par défaut).
  function validate(surahNumber, ayahText) {
    const n = Number(surahNumber);
    if (!Number.isInteger(n) || n < 1 || n > 114) {
      return { ok: false, code: "surah-range", params: { surah: surahNumber }, message: `la sourate ${surahNumber} n'existe pas (1 à 114)` };
    }
    const sr = surahs[n - 1];
    const m = String(ayahText).trim().match(/^(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?$/);
    if (!m) {
      return { ok: false, code: "ayah-format", params: { ayah: ayahText }, message: `verset « ${ayahText} » illisible (ex. 183 ou 1-4)` };
    }
    const from = Number(m[1]);
    const to = m[2] ? Number(m[2]) : from;
    if (from < 1 || to < from) {
      return { ok: false, code: "ayah-range", params: { ayah: ayahText }, message: `plage de versets ${ayahText} incohérente` };
    }
    if (to > sr.ayahs) {
      return {
        ok: false,
        code: "ayah-max",
        params: { n, name: sr.name, max: sr.ayahs, to },
        message: `la sourate ${n} (${sr.name}) ne compte que ${sr.ayahs} versets, pas ${to}`,
      };
    }
    return { ok: true, surah: sr, from, to };
  }

  // Trouve les références « 2:183 » ou « 112:1-4 » dans un texte libre
  function findRefs(text) {
    const out = [];
    const re = /(?<![\d:])(\d{1,3}):(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?(?![\d:])/g;
    let m;
    while ((m = re.exec(text || ""))) {
      out.push({ raw: m[0], surah: Number(m[1]), ayah: m[3] ? `${m[2]}-${m[3]}` : m[2] });
    }
    return out;
  }

  return { surahs, total, validate, findRefs };
})();
