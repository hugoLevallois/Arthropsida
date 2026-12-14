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
 *  - zoom       : (optionnel) altitude de la caméra au clic (petit = plus près, minimum conseillé 0.15)
 *
 * Subdivisions (optionnel) : ajoutez un tableau "spots" à une destination. Au clic sur la destination,
 * ses spots apparaissent sur le globe et dans le panneau. Chaque spot contient :
 *  - id, title, place, lat, lng, zoom (comme ci-dessus)
 *  - videos   : liste de vidéos { youtubeId, playlistId (optionnel), label (optionnel) }
 *  - labelDx  : (optionnel) décalage horizontal de l'étiquette en pixels, pour séparer des îles très proches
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
    place: "Honshū · Hokkaido · Okinawa",
    lat: 36.2,
    lng: 138.25,
    precision: "pays",
    color: "#ff6b9a",
    zoom: 0.85,
    playlistId: "PLSM7SM0ijtni_nz0cLS1cQHKN8LxcE56c",
    spots: [
      {
        id: "japon-tokyo",
        title: "Honshū",
        place: "Honshū",
        lat: 35.68,
        lng: 139.69,
        zoom: 0.3,
        videos: [
          { youtubeId: "ILKoBREAx58", playlistId: "PLSM7SM0ijtni_nz0cLS1cQHKN8LxcE56c" }
        ]
      },
      {
        id: "japon-hokkaido",
        title: "Hokkaido",
        place: "Hokkaido",
        lat: 43.2,
        lng: 142.8,
        zoom: 0.4,
        videos: [
          { youtubeId: "L0BZryuZloY" }
        ]
      },
      {
        id: "japon-okinawa",
        title: "Okinawa",
        place: "Okinawa · Iriomote-Ishigaki",
        lat: 24.34,
        lng: 124.0,
        zoom: 0.3,
        videos: [
          { youtubeId: "u8Iwm0FaXNw" }
        ]
      }
    ]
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
  },
  {
    id: "acores",
    title: "Açores",
    cc: "pt",
    country: "Portugal",
    place: "Archipel des Açores",
    lat: 38.2,
    lng: -27.1,
    precision: "site",
    color: "#2ec4b6",
    zoom: 0.3,
    spots: [
      {
        id: "acores-faial",
        title: "Faial",
        place: "Île de Faial",
        lat: 38.58,
        lng: -28.71,
        zoom: 0.2,
        labelDx: -42,
        videos: [
          { youtubeId: "A9lKdGVmSvA" }
        ]
      },
      {
        id: "acores-pico",
        title: "Pico",
        place: "Île de Pico",
        lat: 38.47,
        lng: -28.32,
        zoom: 0.2,
        labelDx: 42,
        videos: [
          { youtubeId: "3BeIaQ_ukmU" }
        ]
      },
      {
        id: "acores-terceira",
        title: "Terceira",
        place: "Île de Terceira",
        lat: 38.72,
        lng: -27.22,
        zoom: 0.2,
        videos: [
          { youtubeId: "YBl5uI1xQH0", label: "Vidéo 1" },
          { youtubeId: "hgGQErV6fz4", label: "Vidéo 2" }
        ]
      },
      {
        id: "acores-sao-miguel",
        title: "São Miguel",
        place: "Île de São Miguel",
        lat: 37.78,
        lng: -25.5,
        zoom: 0.2,
        videos: [
          { youtubeId: "EyrowZLY1jQ" }
        ]
      }
    ]
  },
  {
    id: "france-sud",
    title: "Sud de la France",
    cc: "fr",
    country: "France",
    place: "Camargue · Banyuls-sur-Mer",
    lat: 43.0,
    lng: 3.85,
    precision: "site",
    color: "#9b5de5",
    zoom: 0.3,
    spots: [
      {
        id: "france-camargue",
        title: "Camargue",
        place: "Camargue",
        lat: 43.55,
        lng: 4.55,
        zoom: 0.2,
        videos: [
          { youtubeId: "8O6xxyXS81A", label: "Vidéo 1" },
          { youtubeId: "O40gr4bUm_E", label: "Vidéo 2" },
          { youtubeId: "MoSH5MboYuY", label: "Vidéo 3" }
        ]
      },
      {
        id: "france-banyuls",
        title: "Banyuls-sur-Mer",
        place: "Banyuls-sur-Mer",
        lat: 42.48,
        lng: 3.13,
        zoom: 0.2,
        videos: [
          { youtubeId: "1cvkXFAOR1Q" }
        ]
      }
    ]
  }
];
