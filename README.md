# TetrAa Formation — Site Web V1 (GitHub Pages + OVH)

## Mise en route rapide
1. Créez un dépôt GitHub (ex. `tetraa-site`) et uploadez tout le contenu de ce dossier à la racine.
2. Activez **GitHub Pages** : `Settings > Pages > Deploy from a branch > main / (root)`.
3. Avant la mise en ligne officielle :
   - Recherchez `[À COMPLÉTER]` et `placeholder-note` dans les fichiers HTML et remplacez toutes les valeurs.
   - Ajoutez votre endpoint d'envoi de formulaire (`FORM_ENDPOINT`) dans `assets/js/main.js` (Formspree, Web3Forms ou Google Apps Script).
   - Passez `SHOW_DRAFT_BANNER = false;` dans `assets/js/main.js`.
   - Vérifiez que `CNAME` correspond au sous-domaine choisi (`www.tetraa.fr` ou `tetraa.fr`).
   - Remplacez les fichiers SVG dans `assets/img/` par vos visuels définitifs / photos terrain si souhaité.
