/*
 * Vidéos associées aux groupes de l'arbre du vivant.
 * Clé = nom scientifique du groupe (règne, embranchement, classe, ordre, famille, espèce…).
 *
 *   "Scyphozoa": { playlistId: "PLxxxxxxxx" },                    // une playlist (ex. toutes les méduses)
 *   "Mantis religiosa": { youtubeId: "xxxxxxxxxxx" },              // une vidéo
 *   "Cnidaria": { youtubeId: "xxxxxxxxxxx", playlistId: "PLxx" },  // une vidéo dans une playlist
 *
 * Un groupe sans entrée propose un bouton « Chercher sur la chaîne » (recherche YouTube
 * restreinte à la chaîne Arthropsida), donc rien n'est cassé en attendant.
 */
window.ARTHROPSIDA_TREE_LINKS = {
  // Vidéo « Chercher la panthère de Perse » (Arménie)
  "Panthera pardus saxicolor": {
    youtubeId: "80EXIaFK6V8",
    playlistId: "PLSM7SM0ijtnilCMdbZ721XrMny4VqFIlv"
  }
};
