# NoorStudio — atelier de contenu Instagram

Site statique (aucun serveur applicatif, aucune dépendance à installer).

## Mettre le site en ligne
Déposez **tout le dossier** (fichiers + `locales/` + `icons/`) sur un hébergement statique
(GitHub Pages, Netlify, votre hébergeur…). Le site fonctionne aussi en ouvrant `index.html` directement,
mais **l'installation comme application et le mode hors ligne exigent http(s)** (service worker).

Après chaque mise à jour du site, changez `VERSION` en haut de `sw.js` (ex. `noorstudio-static-v4`)
pour que les visiteurs récupèrent la nouvelle version.

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html`, `styles.css`, `app.js` | l'application |
| `byenah-languages.js` | les 133 langues (noms, écriture, police Noto à charger) |
| `locales.js` + `locales/<code>.js` | contenu prêt à l'emploi par langue, chargé à la demande |
| `topics.js` + `topics-i18n.js` | sujets du générateur (26 langues) |
| `data.js` | thèmes visuels et checklist de publication |
| `quran-data.js` | vérifie qu'une référence « sourate:verset » existe (pas le texte du verset) |
| `quran-text.js` | texte coranique de référence (import Tanzil optionnel) : remplit et contrôle l'arabe |
| `export-tools.js` | export ZIP et PDF sans dépendance |
| `i18n.js` | interface en français, anglais, arabe |
| `sw.js`, `manifest.webmanifest`, `icons/` | application installable et hors ligne |

## Ajouter du contenu
- **Une langue de contenu** : copier `locales/en.js` en `locales/<code>.js`, traduire, puis ajouter le code à `available` dans `locales.js` (et dans `LOCALES` de `sw.js`).
- **Un sujet du générateur** : ajouter un bloc dans `topics.js` (verset en arabe + `i18n.fr` / `i18n.en`). Relire chaque verset dans un mushaf.
- **Une langue d'interface** : ajouter un bloc dans `DICT` de `i18n.js` (clés = textes français) et le code dans `SUPPORTED`.

## Garde-fous éditoriaux
- L'export (PNG, ZIP, PDF) est **verrouillé** tant que les points « Fiabilité » et « Ton » de la checklist ne sont pas cochés,
  ou si une référence de verset est impossible (ex. 2:300). La checklist repart de zéro quand un nouveau contenu est chargé.
- Une langue peut être marquée **relue par un locuteur natif** (fenêtre « Langues »). Sinon, un avertissement s'affiche à l'export.
- Ce contrôle est déclaratif et côté navigateur : il aide à ne rien oublier, il ne remplace pas la relecture humaine.

## Sauvegarde
Les données sont dans le navigateur. Utilisez « 💾 Brouillons & données » : brouillons nommés, export/import `.json`.
