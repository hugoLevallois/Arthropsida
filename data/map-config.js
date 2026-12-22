// Fond de carte MapTiler (onglets "Sortie Nature 1 et 2").
// 1) Créez un compte gratuit sur https://cloud.maptiler.com puis copiez votre clé dans "API keys".
// 2) Dans MapTiler, restreignez la clé à votre domaine (Allowed HTTP origins) : elle est visible dans le code du site.
window.ARTHROPSIDA_MAP = {
  key: "hkvxEgj2Rj11QzoXBJhl",
  // un style par onglet : pour comparer, changez simplement ces noms
  styles: { sorties: "base-v4", sorties2: "aquarelle-v4" },
  maxLevel: 15 // niveau de zoom max des tuiles (plus haut = plus de détail, plus de requêtes)
};
