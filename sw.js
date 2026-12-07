/*
 * NoorStudio — service worker : l'application fonctionne hors ligne après la première visite.
 *  - fichiers du site : réseau d'abord (toujours à jour), cache en secours hors connexion
 *  - polices Google : cache d'abord, mis à jour en arrière-plan
 * Pensez à changer VERSION quand vous publiez une nouvelle version du site.
 */
const VERSION = 'noorstudio-static-v5';
const FONT_CACHE = 'noorstudio-fonts-v1';
const CORE = ["./","index.html","styles.css","app.js","data.js","topics.js","topics-i18n.js","quran-data.js","quran-text.js","export-tools.js","i18n.js","locales.js","byenah-languages.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","icons/icon.svg"];
const LOCALES = ["ar","bn","de","en","es","fa","fr","ha","hi","id","it","ja","ko","ms","nl","pl","pt","ru","sw","th","tl","tr","uk","ur","vi","zh"].map((c) => 'locales/' + c + '.js');

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => Promise.allSettled([...CORE, ...LOCALES].map((url) => cache.add(url))))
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
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        const network = fetch(req)
          .then((res) => {
            if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
            return res;
          })
          .catch(() => hit);
        return hit || network;
      })
    );
  }
});
