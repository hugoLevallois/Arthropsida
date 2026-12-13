/*
 * Lieux de tournage des vidéos d'Arthropsida.
 * Pour ajouter une destination, copiez un bloc { ... } et modifiez-le.
 *
 *  - youtubeId  : (optionnel) l'identifiant après "v=" ; sans lui, c'est toute la playlist qui est lue
 *  - playlistId : (optionnel) l'identifiant après "list="
 *  - lat / lng  : coordonnées (clic droit sur Google Maps > copier les coordonnées)
 *  - precision  : "pays" tant que le lieu exact n'est pas renseigné, sinon "site"
 *  - cc         : code pays (2 lettres) pour le drapeau
 *  - color      : couleur du point sur le globe
 */
window.ARTHROPSIDA_VIDEOS = [
  {
    id: "tanzanie",
    title: "Tanzanie",
    cc: "tz",
    country: "Tanzanie",
    place: "Lieu exact à préciser",
    lat: -6.37,
    lng: 34.89,
    precision: "pays",
    color: "#ffb703",
    playlistId: "PLSM7SM0ijtnj-k3eOuIqJg4TWt25jWIPX"
  },
  {
    id: "japon",
    title: "Japon",
    cc: "jp",
    country: "Japon",
    place: "Lieu exact à préciser",
    lat: 36.2,
    lng: 138.25,
    precision: "pays",
    color: "#ff6b9a",
    playlistId: "PLSM7SM0ijtni_nz0cLS1cQHKN8LxcE56c"
  },
  {
    id: "armenie",
    title: "Arménie",
    cc: "am",
    country: "Arménie",
    place: "Lieu exact à préciser",
    lat: 40.07,
    lng: 45.04,
    precision: "pays",
    color: "#4cc9f0",
    youtubeId: "80EXIaFK6V8",
    playlistId: "PLSM7SM0ijtnilCMdbZ721XrMny4VqFIlv"
  },
  {
    id: "suede",
    title: "Suède",
    cc: "se",
    country: "Suède",
    place: "Lieu exact à préciser",
    lat: 62.0,
    lng: 15.0,
    precision: "pays",
    color: "#8cc63f",
    youtubeId: "voxgRohZUew",
    playlistId: "PLSM7SM0ijtnilCMdbZ721XrMny4VqFIlv"
  }
];
