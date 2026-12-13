/*
 * NoorStudio — service worker : l'application fonctionne hors ligne après la première visite.
 *  - fichiers du site : réseau d'abord (toujours à jour), cache en secours hors connexion
 *  - polices auto-hébergées et packs de langues : précachés, aucune requête externe
 * Pensez à changer VERSION quand vous publiez une nouvelle version du site.
 */
const VERSION = 'noorstudio-static-v19';
const CORE = ["./","index.html","styles.css","app.js","replies.js","caption-library.js","caption-library-i18n.js","reel-video.js","reel-formats.js","data.js","topics.js","topics-i18n.js","quran-data.js","quran-text.js","export-tools.js","i18n.js","locales.js","byenah-languages.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","icons/icon.svg"];
const LOCALES = ["ar","bn","de","en","es","fa","fr","ha","hi","id","it","ja","ko","ms","nl","pl","pt","ru","sw","th","tl","tr","uk","ur","vi","zh"].map((c) => 'locales/' + c + '.js');
const TOPIC_I18N = ["ar","bn","de","es","fa","ha","hi","id","it","ja","ko","ms","nl","pl","pt","ru","sw","th","tl","tr","uk","ur","vi","zh"].map((c) => 'topics-i18n/' + c + '.js');
const FONTS = ["amiri-400-italic-arabic","amiri-400-italic-latin-ext","amiri-400-italic-latin","amiri-400-normal-arabic","amiri-400-normal-latin-ext","amiri-400-normal-latin","amiri-700-normal-arabic","amiri-700-normal-latin-ext","amiri-700-normal-latin","playfair-display-600-normal-cyrillic","playfair-display-600-normal-vietnamese","playfair-display-600-normal-latin-ext","playfair-display-600-normal-latin","playfair-display-700-normal-cyrillic","playfair-display-700-normal-vietnamese","playfair-display-700-normal-latin-ext","playfair-display-700-normal-latin","plus-jakarta-sans-400-normal-cyrillic-ext","plus-jakarta-sans-400-normal-vietnamese","plus-jakarta-sans-400-normal-latin-ext","plus-jakarta-sans-400-normal-latin","plus-jakarta-sans-500-normal-cyrillic-ext","plus-jakarta-sans-500-normal-vietnamese","plus-jakarta-sans-500-normal-latin-ext","plus-jakarta-sans-500-normal-latin","plus-jakarta-sans-600-normal-cyrillic-ext","plus-jakarta-sans-600-normal-vietnamese","plus-jakarta-sans-600-normal-latin-ext","plus-jakarta-sans-600-normal-latin","plus-jakarta-sans-700-normal-cyrillic-ext","plus-jakarta-sans-700-normal-vietnamese","plus-jakarta-sans-700-normal-latin-ext","plus-jakarta-sans-700-normal-latin"].map((f) => 'fonts/' + f + '.woff2');
const ASSETS = [...CORE, 'fonts/fonts.css', ...FONTS, ...LOCALES, ...TOPIC_I18N];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => Promise.allSettled(ASSETS.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('noorstudio-static-') && k !== VERSION).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Tout est servi depuis l'origine (polices et traductions incluses) : réseau d'abord, cache en secours.
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
        )
    );
  }
});
