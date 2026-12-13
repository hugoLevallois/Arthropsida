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
  // Insectes (ordres)
  "Lepidoptera": {
    youtubeId: "9C76xlrMh1w",
    playlistId: "PLSM7SM0ijtngNTfzTe0AMduypbc2Fpx-6"
  },
  "Coleoptera": { youtubeId: "qcHbNGHZk1c" },
  "Diptera": { youtubeId: "BVYoDwBVDss" },

  // Oiseaux
  "Circus cyaneus": { youtubeId: "Py60Em9S3QM" },

  // Mammifères
  "Phacochoerus africanus": { youtubeId: "ahEh7Kd_QVE" },
  "Macaca fuscata": { youtubeId: "MQkJ-VsQef8" },
  "Papio cynocephalus": { youtubeId: "9iJHm-GO4j8" },
  "Apodemus sylvaticus": { youtubeId: "Y6k12gV_qd8" },

  // Vidéo « Chercher la panthère de Perse » (Arménie)
  "Panthera pardus saxicolor": {
    youtubeId: "80EXIaFK6V8",
    playlistId: "PLSM7SM0ijtnilCMdbZ721XrMny4VqFIlv"
  }
};
