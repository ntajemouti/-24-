# Intégration directe dans WordPress + Divi Builder (`social.gov.ma`)

Cette intégration conserve automatiquement l'en-tête, le menu, ReadSpeaker et le pied de page officiels déjà présents sur `social.gov.ma` — **aucune extension supplémentaire à installer**.

## Étapes (3 minutes)

1. **Téléverser les médias officiels :**  
   Dans `wp-admin` → **Médias → Ajouter**, importer les 7 fichiers depuis `assets/images/` et `assets/docs/` :
   - `banner-24-hero.jpg`
   - `charte-graphique-24-preview.jpg`
   - `poster-24-ar.png`
   - `poster-24-fr.png`
   - `Depliant-Violence-Numerique-Campagne-24.pdf`
   - `Affiches-Campagne-Nationale-24-AR-FR.pdf`
   - `Identite-Visuelle-Campagne-24.zip`

2. **Créer la page `/cnlcvef24/` :**  
   - **Pages → Ajouter**
   - Titre : `الحملة الوطنية 24 لوقف العنف ضد النساء والفتيات`
   - Permalien : `cnlcvef24`
   - Cliquer sur **Utiliser le générateur Divi**.

3. **Importer le contenu dans Divi Builder :**
   - **Option A (Import 1 clic) :** Icône **Portabilité (`⇅`) → Importer** → choisir `divi-layout-cnlcvef24.json`.
   - **Option B (Module Code) :** Ajouter un module **Code** dans une ligne `100%` (padding `0`) et coller `divi-code-module-cnlcvef24.html`.

4. **Publier :**  
   Vérifier les chemins dans `window.C24_MEDIA` en haut du module si les médias ont été téléversés dans un autre mois que `2026/12`, puis cliquer sur **Publier**.
