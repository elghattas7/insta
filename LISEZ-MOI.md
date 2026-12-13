# NoorStudio — atelier de contenu Instagram

Site statique (aucun serveur applicatif, aucune dépendance à installer).

## Mettre le site en ligne
Déposez **tout le dossier** (fichiers + `locales/` + `topics-i18n/` + `fonts/` + `icons/`) sur un hébergement statique
(GitHub Pages, Netlify, votre hébergeur…). Le site fonctionne aussi en ouvrant `index.html` directement,
mais **l'installation comme application et le mode hors ligne exigent http(s)** (service worker).

Après chaque mise à jour du site, changez `VERSION` en haut de `sw.js` (ex. `noorstudio-static-v20`)
pour que les visiteurs récupèrent la nouvelle version.

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html`, `styles.css`, `app.js` | l'application |
| `byenah-languages.js` | les 133 langues (noms, écriture, pile de polices système pour le canvas) |
| `locales.js` + `locales/<code>.js` | contenu prêt à l'emploi par langue, chargé à la demande |
| `topics.js` + `topics-i18n.js` + `topics-i18n/<code>.js` | 48 sujets du générateur : fr + en dans `topics.js`, les 24 autres langues dans un pack chargé à la demande |
| `fonts/fonts.css` + `fonts/*.woff2` | polices auto-hébergées (Plus Jakarta Sans, Playfair Display, Amiri) : aucune requête vers Google |
| `reel-video.js` | studio Reel 9:16, voix off gratuite, fond IA animé et export vidéo |
| `caption-library.js` + `caption-library-i18n.js` | 41 accroches, CTA par objectif (question / enregistrer / partager) et 9 groupes de hashtags, avec les sujets en tournure de phrase ; langues disponibles : fr, en, ar, es, id, pt, tr, ur, ru, de |
| `reel-formats.js` | formats Reel supplémentaires, vidéos libres, parallaxe 2,5D et récitation |
| `data.js` | thèmes visuels et checklist de publication |
| `quran-data.js` | vérifie qu'une référence « sourate:verset » existe (pas le texte du verset) |
| `quran-text.js` | texte coranique de référence (import Tanzil optionnel) : remplit et contrôle l'arabe |
| `export-tools.js` | export ZIP et PDF sans dépendance |
| `i18n.js` | interface en français, anglais, arabe |
| `sw.js`, `manifest.webmanifest`, `icons/` | application installable et hors ligne |

## Ajouter du contenu
- **Une langue de contenu** : copier `locales/en.js` en `locales/<code>.js`, traduire, puis ajouter le code à `available` dans `locales.js` (et dans `LOCALES` de `sw.js`).
- **Une langue du générateur** : régénérer `topics-i18n/<code>.js` à partir des traductions (ou copier un pack existant et le traduire), puis ajouter le code à `available` dans `topics-i18n.js` (et à `TOPIC_I18N` de `sw.js`). Le pack n'est téléchargé que lorsque la langue est choisie.
- **Un sujet du générateur** : ajouter un bloc dans `topics.js` (verset en arabe + `i18n.fr` / `i18n.en`). Relire chaque verset dans un mushaf. Catégories possibles : `bases`, `mythes`, `spiritualite`, `prophetes` ; ajouter `sensitive: true` pour les sujets délicats. La liste se filtre par recherche et par catégorie, et le bouton « Au hasard » choisit un sujet.
- **Une langue d'interface** : ajouter un bloc dans `DICT` de `i18n.js` (clés = textes français) et le code dans `SUPPORTED`.

## Requêtes externes
L'interface, les polices et les packs de langues sont servis par le site lui-même. Certaines fonctions facultatives contactent toutefois des services tiers quand vous les lancez :

| Fonction | Service contacté | Ce qui est envoyé |
|---|---|---|
| Voix off | FreeAPI.pro, ou StreamElements en repli | le texte à lire |
| Fond IA | Pollinations.ai | la description de l'image |
| Vidéo libre en fond | Wikimedia Commons | le thème choisi |
| Parallaxe 2,5D | jsDelivr et Hugging Face (téléchargement de la bibliothèque et du modèle) | aucune image : le calcul se fait dans le navigateur |
| Récitation du verset | cdn.islamic.network | le numéro du verset |

Comme pour toute requête web, ces services voient aussi votre adresse IP. Ces fonctions ont besoin d'une connexion lors du premier chargement.

## Polices auto-hébergées
Les trois familles de l'interface et des visuels (Plus Jakarta Sans, Playfair Display, Amiri) sont servies depuis `fonts/` : plus aucune requête vers Google Fonts, donc un démarrage plus privé et un rendu identique hors ligne. Les autres écritures (chinois, japonais, hindi, tamoul…) utilisent les polices système prévues dans la pile de `byenah-languages.js` (Microsoft YaHei, Nirmala UI, Tahoma…), ce qui évite de télécharger plusieurs mégaoctets de Noto.

## Voix off gratuite et fond IA animé (sans clé API)
Dans le Studio Reel :
- **🎙️ Voix off gratuite** : lit chaque scène du script avec une synthèse vocale publique (FreeAPI.pro, sans compte ni clé ; repli sur une voix Amazon Polly publique). Le MP3 est décodé dans le navigateur et synchronisé avec les scènes ; l'audio est inclus dans l'export vidéo.
- **Voix et vitesse par langue** : choisissez une voix féminine ou masculine et une vitesse (×0,8 à ×1,2). Ce réglage est mémorisé pour chaque langue de contenu. La vitesse est obtenue en rééchantillonnant l'audio, d'où un léger décalage de hauteur accepté.
- **🎥 Fond IA gratuit** : génère une image du sujet avec Pollinations.ai (sans clé) puis l'anime dans le canvas (zoom et panoramique lents) pour servir de fond vidéo. Chaque image a une **graine** affichée ; « 🔁 Autre fond » en tire une nouvelle, tandis que relancer sans changer de graine réutilise l'image. Les images sont stockées dans le cache IndexedDB du navigateur (`noorstudio-ai-bg`), donc aucune nouvelle requête pour un même fond. Le service gratuit limite à **1 image toutes les 45 secondes par IP** : un compte à rebours s'affiche sur le bouton, puis l'application attend et réessaie.
- **🖼 Utiliser ma propre image** : remplace le fond IA par une photo locale (JPG, PNG, WebP), sans aucun envoi réseau.
- **🎵 Musique de fond** : importez un fichier audio local (MP3, WAV…), réglez son volume, retirez-le à tout moment. Le volume baisse automatiquement sous la voix off (« ducking »), à l'aperçu comme à l'export.
- **Sous-titres incrustés** (optionnel) : cochez « Incruster les sous-titres dans la vidéo » pour graver le texte parlé dans l'image. Le fichier `.srt` reste téléchargeable séparément.
- L'export affiche une **estimation de durée et de taille** avant lancement, une barre de progression avec le temps restant, et un bouton **Annuler**. Si le navigateur ne sait pas encoder en MP4, l'export bascule en **WebM** avec une note explicative (conversion possible avec CapCut ou HandBrake).
- L'export reste un MP4/WebM rendu localement (MediaRecorder) : aucune donnée n'est envoyée à un service de montage.

## Aperçu Instagram avant export
Dans **Studio Visuel**, le bouton « 👁 Aperçu Instagram » affiche :
- un aperçu du post (avatar, légende coupée avant « plus » à environ 125 caractères, bouton pour déplier) ;
- la **légende modifiable sur place** : ✏️ rend le texte éditable, un compteur affiche `n / 2200` caractères, et le bouton copier reprend toute la légende (repli par sélection si le presse-papiers est bloqué) ;
- un sélecteur **4:5 / 1:1** pour vérifier le cadrage dans le fil ;
- la grille du profil (vignettes carrées des 9 premières slides, cliquables pour éditer) et une rangée **« 3 derniers posts »** alimentée par les brouillons les plus récents ;
- le **glisser-déposer** des pastilles de slides (dans l'aperçu ou dans la grille) pour réordonner le carrousel.
La légende utilisée est celle de « Aperçu final prêt à coller sur Instagram » (onglet Légendes), sinon l'accroche + le texte ; les retouches faites dans l'aperçu sont enregistrées automatiquement et restent synchronisées avec le champ final.

## Formats d'image à l'export
Le Studio Visuel propose **PNG** (sans perte), **JPG** (léger) et **WebP** (moderne). Pour JPG et WebP, un curseur de **qualité** (50–100 %) s'active ; le choix s'applique à la slide courante, à l'export complet (ZIP) et aux lots. Une note rappelle le compromis poids/qualité.

## Générateur : favoris et test A/B
- Le bouton **★ Favoris** filtre les sujets marqués d'une étoile ; le réglage est conservé dans le navigateur.
- **Comparer 2 accroches** propose deux variantes ; « Choisir A/B » remplace la ligne d'accroche et reconstruit la légende (confirmation si l'aperçu final a été retouché à la main).

## Garde-fous éditoriaux
- L'export (PNG, ZIP, PDF) est **verrouillé** tant que les points « Fiabilité » et « Ton » de la checklist ne sont pas cochés,
  ou si une référence de verset est impossible (ex. 2:300). La checklist repart de zéro quand un nouveau contenu est chargé.
- Une langue peut être marquée **relue par un locuteur natif** (fenêtre « Langues »). Sinon, un avertissement s'affiche à l'export.
- Ce contrôle est déclaratif et côté navigateur : il aide à ne rien oublier, il ne remplace pas la relecture humaine.

## Sauvegarde
Les données sont dans le navigateur. Utilisez « 💾 Brouillons & données » : brouillons nommés, export/import `.json`.
- **Sauvegarde automatique en fichier** (Chrome/Edge) : choisissez un fichier `.json`, puis une fréquence (5, 15, 30 ou 60 min). L'application réécrit ce fichier à chaque échéance si les données ont changé. Le bouton « Sauvegarder maintenant » force l'écriture.
- Le fichier peut être placé dans un dossier synchronisé (OneDrive, Google Drive, Dropbox…) : il sert alors de sauvegarde externe et de synchronisation optionnelle entre appareils, sans compte ni serveur NoorStudio.
- Si le navigateur ne permet pas l'écriture automatique (Firefox, Safari) ou si l'autorisation du fichier a expiré, utilisez « Exporter (.json) » ou rechoisissez le fichier. Le navigateur peut demander de confirmer l'accès après un rechargement.
- La sauvegarde automatique ne remplace pas l'export manuel : gardez au moins une copie du fichier ailleurs.

## Légendes : accroches, CTA et hashtags alternés
- Onglet **Légendes** : « 🎲 Varier l'accroche » (filtre par style), « 🎲 Autre CTA » (objectif au choix) et « 🔀 Autre mix de hashtags » (3 hashtags du sujet + hashtags d'un groupe, 5 au total).
- La case « Alterner automatiquement » s'applique à « Préparer la légende » et aux brouillons créés par les lots (7 posts, 4 formats) : accroche, CTA et groupe changent d'un post à l'autre. Les derniers choix sont mémorisés pour éviter les répétitions.
- Pour ajouter une accroche, un CTA ou un groupe en français ou en anglais, modifiez `caption-library.js` (règle d'écriture en tête de fichier).
- Si l'aperçu final a été retouché à la main, « Assembler la légende » demande confirmation avant de le remplacer ; « Annuler » conserve les retouches. Les autres actions de génération (accroche, CTA, hashtags, « Préparer la légende ») posent la même question.
- Pour ajouter une langue, copiez un pack de `caption-library-i18n.js` (styles, objectifs, 41 accroches, sujets, CTA, 9 groupes de hashtags), traduisez-le et rechargez : la langue est activée automatiquement dès que le pack est complet. Les autres langues gardent les modèles de `locales/` et les boutons restent désactivés.
- Les packs fournis (ar, es, id, pt, tr, ur, ru, de) sont des bases de travail : faites-les relire par un locuteur natif avant de publier, en particulier les tournures et les hashtags.
- Les accroches à la première personne (« j'ai appris… ») doivent rester vraies pour la personne qui publie.
