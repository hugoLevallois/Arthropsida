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

/*
 * Ascensions (vignette "Ascension" du globe) : un point par sommet / massif.
 * Même format qu'une destination sans "spots" : youtubeId + playlistId, lat / lng, zoom, color, cc.
 *  - precision : "site" (sommet précis) ou "zone" (massif / itinéraire, position approximative)
 *  - labelDx   : décalage horizontal de l'étiquette (px) pour séparer deux points proches
 */
const ASCENT_PLAYLIST = "PLSM7SM0ijtnhd7n2Qtm66mHs0v3VObPis";
window.ARTHROPSIDA_ASCENTS = [
  {
    id: "asc-aragats",
    title: "Mont Aragats",
    cc: "am",
    country: "Arménie",
    place: "Mont Aragats · 4 090 m",
    lat: 40.53,
    lng: 44.2,
    precision: "site",
    color: "#4cc9f0",
    zoom: 0.35,
    youtubeId: "AXUsbf3RAS8",
    playlistId: ASCENT_PLAYLIST
  },
  {
    id: "asc-lengai",
    title: "Ol Doinyo Lengaï",
    cc: "tz",
    country: "Tanzanie",
    place: "Ol Doinyo Lengaï · 2 962 m",
    lat: -2.76,
    lng: 35.91,
    precision: "site",
    color: "#ffb703",
    zoom: 0.35,
    youtubeId: "Gc2u-mmstSI",
    playlistId: ASCENT_PLAYLIST
  },
  {
    id: "asc-pico",
    title: "Pico",
    cc: "pt",
    country: "Portugal",
    place: "Île de Pico, Açores · 2 351 m",
    lat: 38.47,
    lng: -28.4,
    precision: "site",
    color: "#2ec4b6",
    zoom: 0.25,
    youtubeId: "3BeIaQ_ukmU",
    playlistId: ASCENT_PLAYLIST
  },
  {
    id: "asc-jura",
    title: "Haute Chaîne du Jura",
    cc: "fr",
    country: "France",
    place: "Réserve naturelle nationale de la Haute Chaîne du Jura",
    lat: 46.3,
    lng: 5.95,
    precision: "zone",
    color: "#8cc63f",
    zoom: 0.3,
    labelDx: -70,
    youtubeId: "wqOBzaQBDAs",
    playlistId: ASCENT_PLAYLIST
  },
  {
    id: "asc-gr54",
    title: "GR54",
    cc: "fr",
    country: "France",
    place: "GR54 · Tour de l'Oisans et des Écrins",
    lat: 44.95,
    lng: 6.2,
    precision: "zone",
    color: "#ff6b9a",
    zoom: 0.35,
    labelDx: 55,
    youtubeId: "M-9nu5Bh-WM",
    playlistId: ASCENT_PLAYLIST
  }
];

/*
 * Sortie Nature - Saison 1 (vignette "Sortie Nature" du globe, fond de carte local IGN).
 * Positions GPS approximatives (fichier CSV). Même format qu'une destination :
 *  - title    : nom complet (panneau) ; short : nom court (étiquette sur le globe)
 *  - videos   : une ou plusieurs vidéos { youtubeId, label } (plusieurs = deux vidéos au même endroit)
 *  - color    : une couleur par région
 */
const SN_Z = 0.06; // altitude de la caméra au clic (petit = plus près ; minimum ~0.006 ; le détail n'existe qu'autour des sorties)
const SN_NORMANDIE = "#4cc9f0", SN_HDF = "#ffb703", SN_OCC = "#ff6b9a", SN_NA = "#2ec4b6", SN_CVL = "#8cc63f", SN_KR = "#9b5de5";
window.ARTHROPSIDA_SORTIES = [
  { id: "sn-brehal", title: "L'Estran de Saint-Martin de Bréhal", short: "Bréhal", place: "Normandie · Manche", lat: 48.91, lng: -1.568, color: SN_NORMANDIE, videos: [{ youtubeId: "z8KOjLxXygk" }] },
  { id: "sn-vanlee", title: "Le Havre de la Vanlée (Pilote Sorties Nature)", short: "Havre de la Vanlée", place: "Normandie · Manche", lat: 48.915, lng: -1.575, color: SN_NORMANDIE, videos: [{ youtubeId: "4tF0EBDPuY0" }] },
  { id: "sn-chausey", title: "L'Archipel de Chausey", short: "Chausey", place: "Normandie · Manche", lat: 48.87, lng: -1.82, color: SN_NORMANDIE, videos: [{ youtubeId: "c9ohavBvob0" }] },
  { id: "sn-saint-germain", title: "Le Havre de Saint-Germain-sur-Ay", short: "Saint-Germain-sur-Ay", place: "Normandie · Manche", lat: 49.235, lng: -1.62, color: SN_NORMANDIE, videos: [{ youtubeId: "ACCG6JniKBU" }] },
  { id: "sn-cotentin", title: "Parc naturel régional des Marais du Cotentin et du Bessin", short: "Marais du Cotentin", place: "Normandie · Manche", lat: 49.3, lng: -1.35, color: SN_NORMANDIE, videos: [{ youtubeId: "w4-DsYLSY14" }] },
  { id: "sn-saint-vaast", title: "Inventaire Faunistique sur L'Estran de Saint-Vaast-la-Hougue", short: "Saint-Vaast-la-Hougue", place: "Normandie · Manche", lat: 49.588, lng: -1.268, color: SN_NORMANDIE, videos: [{ youtubeId: "7WFddoKenpU" }] },
  { id: "sn-caen", title: "La Prairie de Caen au fil des saisons", short: "Prairie de Caen", place: "Normandie · Calvados", lat: 49.18, lng: -0.37, color: SN_NORMANDIE, videos: [{ youtubeId: "AAbC8VYQxS4" }] },
  { id: "sn-grimbosq", title: "La Forêt de Grimbosq", short: "Forêt de Grimbosq", place: "Normandie · Calvados", lat: 49.055, lng: -0.405, color: SN_NORMANDIE, videos: [{ youtubeId: "Hy6EazKyx2A" }] },
  { id: "sn-dragons", title: "Chasse aux Dragons", short: "Chasse aux Dragons", place: "Normandie · Calvados", lat: 49.334, lng: -0.415, color: SN_NORMANDIE, videos: [{ youtubeId: "_4dpZF-e7qs" }] },
  { id: "sn-luc", title: "Balade à Luc-sur-Mer", short: "Luc-sur-Mer", place: "Normandie · Calvados", lat: 49.315, lng: -0.355, color: SN_NORMANDIE, videos: [{ youtubeId: "RORVTrGBI6c" }] },
  { id: "sn-marais", title: "Le parc naturel Du Marais", short: "Parc du Marais", place: "Normandie", lat: 49.326, lng: 0.014, color: SN_NORMANDIE, videos: [{ youtubeId: "zn_uTL2FQeg" }] },
  { id: "sn-marquenterre", title: "Le Parc du Marquenterre", short: "Marquenterre", place: "Hauts-de-France · Somme", lat: 50.273, lng: 1.593, color: SN_HDF, videos: [{ youtubeId: "ZhYMD15D9BE" }] },
  { id: "sn-somme", title: "Les Phoques de la Baie Somme", short: "Baie de Somme", place: "Hauts-de-France · Somme", lat: 50.19, lng: 1.63, color: SN_HDF, videos: [{ youtubeId: "rTw67mswOpM" }] },
  { id: "sn-vignes", title: "Dans les vignes chez mon pote Mimou", short: "Chez Mimou", place: "Centre-Val de Loire", lat: 47.284, lng: 0.125, color: SN_CVL, videos: [{ youtubeId: "F7o2keflT_w" }] },
  { id: "sn-poitou", title: "Le Poitou un Art de Vivre", short: "Poitou", place: "Nouvelle-Aquitaine", lat: 46.567, lng: 0.05, color: SN_NA, videos: [{ youtubeId: "zwKKs_frfcM" }] },
  { id: "sn-marais-poitevin", title: "Le Marais Poitevin", short: "Marais Poitevin", place: "Nouvelle-Aquitaine · 2 vidéos", lat: 46.35, lng: -0.7, color: SN_NA,
    videos: [{ youtubeId: "6QEVsEFVn48", label: "Le Marais Poitevin" }, { youtubeId: "VlPt6Fw1tZ4", label: "Herping nocturne dans le Poitou" }] },
  { id: "sn-adour", title: "Les Berges de l'Adour", short: "Berges de l'Adour", place: "Sud-Ouest", lat: 43.65, lng: -1.43, color: SN_NA, videos: [{ youtubeId: "RfpwWd0jSk0" }] },
  { id: "sn-massane", title: "Les Gorges de la Massane", short: "Gorges de la Massane", place: "Occitanie · Pyrénées-Orientales", lat: 42.5, lng: 2.95, color: SN_OCC, videos: [{ youtubeId: "Fp9xpaLufj0" }] },
  { id: "sn-argeles", title: "Argelès-sur-Mer", short: "Argelès-sur-Mer", place: "Occitanie · 2 vidéos", lat: 42.547, lng: 3.047, color: SN_OCC,
    videos: [{ youtubeId: "xEUFdQURdao", label: "Le littoral d'Argelès-sur-Mer" }, { youtubeId: "uJvi6h0NKwE", label: "Chasse aux Orthoptères" }] },
  { id: "sn-coree", title: "Faune de la Corée du Sud", short: "Corée du Sud", country: "Corée du Sud", cc: "kr", place: "Région de Daegu", lat: 35.871, lng: 128.601, color: SN_KR, videos: [{ youtubeId: "3KlacTRJ_QQ" }] }
].map((d) => Object.assign({ cc: "fr", country: "France", precision: "approx", zoom: SN_Z }, d));

/*
 * Sortie Nature - Saison 2 (même fond de carte local IGN). Positions GPS approximatives (CSV).
 * Deux paires de vidéos ont exactement les mêmes coordonnées : elles forment un seul point avec deux vidéos au choix.
 * Une vidéo sans lat / lng n'a pas de point sur le globe : elle est listée sous "Lieu non renseigné" dans le panneau.
 */
const SN_BRE = "#6a8dff", SN_PDL = "#f4a261", SN_ARA = "#e76f51";
const SN2_Z = 0.06;
window.ARTHROPSIDA_SORTIES2 = [
  { id: "sn2-amphibiens-dragons", title: "Amphibiens & Dragons", short: "Amphibiens & Dragons", place: "Normandie · Calvados · 2 vidéos", lat: 49.056, lng: -0.385, color: SN_NORMANDIE, videos: [{ youtubeId: "T0ug-E-cJhk", label: "Les Amphibiens de nos contrées" }, { youtubeId: "m7u5xgpV-ms", label: "Des Dragons dans nos Régions !" }] },
  { id: "sn2-brame-papillons", title: "Brame du Cerf & Papillons de nuit", short: "Brame du Cerf & Papillons", place: "Normandie · Calvados · 2 vidéos", lat: 49.182, lng: -0.9, color: SN_NORMANDIE, videos: [{ youtubeId: "C0BYPWiD54s", label: "La Quête du Brame du Cerf" }, { youtubeId: "Q83P6B4xBg4", label: "Les Papillons de Nuit" }] },
  { id: "sn2-h-risson", title: "Un Hérisson dans mon jardin", short: "Hérisson", place: "Normandie · Calvados", lat: 49.19, lng: -0.368, color: SN_NORMANDIE, videos: [{ youtubeId: "UVGcfvr1OQc" }] },
  { id: "sn2-cigogne-blanche", title: "La Cigogne Blanche", short: "Cigogne blanche", place: "Normandie", lat: 49.245, lng: -1.115, color: SN_NORMANDIE, videos: [{ youtubeId: "0REYKtV964Q" }] },
  { id: "sn2-sept-les", title: "Archipel des 7 îles", short: "Sept-Îles", place: "Bretagne · Côtes-d'Armor", lat: 48.885, lng: -3.485, color: SN_BRE, videos: [{ youtubeId: "YdXzW2OQQ7s" }] },
  { id: "sn2-expert-des-papillons", title: "L'Expert des Papillons", short: "Expert des Papillons", place: "Normandie · Manche", lat: 49.638, lng: -1.385, color: SN_NORMANDIE, videos: [{ youtubeId: "YdLt_VrsNNA" }] },
  { id: "sn2-bocage-normand", title: "24 heures dans le Bocage Normand", short: "Bocage Normand", place: "Normandie · Calvados", lat: 49.034, lng: -0.677, color: SN_NORMANDIE, videos: [{ youtubeId: "gs-OS0X34kc" }] },
  { id: "sn2-hibou-des-marais", title: "La Quête du Hibou des Marais", short: "Hibou des Marais", place: "Normandie · Manche", lat: 48.621, lng: -1.493, color: SN_NORMANDIE, videos: [{ youtubeId: "4l7O7ntL-vM" }] },
  { id: "sn2-arbres-remarquables", title: "Les Arbres Remarquables de Normandie", short: "Arbres remarquables", place: "Normandie · Calvados", lat: 49.18, lng: -0.37, color: SN_NORMANDIE, videos: [{ youtubeId: "-8Jlz2FSWvo" }] },
  { id: "sn2-bri-re", title: "Les Oiseaux en Brière 🐦‍⬛", short: "Brière", place: "Pays de la Loire · Loire-Atlantique", lat: 47.375, lng: -2.25, color: SN_PDL, videos: [{ youtubeId: "ze30mlgXmMw" }] },
  { id: "sn2-mare-de-vauville", title: "Réserve naturelle de la Mare de Vauville", short: "Mare de Vauville", place: "Normandie · Manche", lat: 49.628, lng: -1.845, color: SN_NORMANDIE, videos: [{ youtubeId: "G9j1TJm34jg" }] },
  { id: "sn2-alyte-accoucheur", title: "Macrophotographie à la recherche de l’Alyte accoucheur", short: "Alyte accoucheur", place: "Normandie · Manche", lat: 48.925, lng: -1.552, color: SN_NORMANDIE, videos: [{ youtubeId: "gkaZ4xwMUS8" }] },
  { id: "sn2-brigade-phoque", title: "La Brigade Phoque", short: "Brigade Phoque", place: "Normandie · Calvados", lat: 49.276, lng: -0.224, color: SN_NORMANDIE, videos: [{ youtubeId: "2cK7Grbm1Ug" }] },
  { id: "sn2-crozon", title: "Presqu'île de Crozon", short: "Crozon", place: "Bretagne · Finistère", lat: 48.245, lng: -4.49, color: SN_BRE, videos: [{ youtubeId: "E7e8HCfffvY" }] },
  { id: "sn2-macro-arthropodes", title: "Macrophotographie du monde des Arthropodes", short: "Macro Arthropodes", place: "Normandie · Calvados", lat: 49.129, lng: -0.505, color: SN_NORMANDIE, videos: [{ youtubeId: "ePHY1Al9NLM" }] },
  { id: "sn2-is-re", title: "Une semaine chez Serge en Isère", short: "Isère", place: "Auvergne-Rhône-Alpes · Isère", lat: 45.265, lng: 5.565, color: SN_ARA, videos: [{ youtubeId: "QyVgIEtmvwQ" }] },
  { id: "sn2-very-bad-th-se", title: "Zapping de l’été : Very Bad Thèse", short: "Very Bad Thèse", place: "Normandie · Manche", lat: 49.095, lng: -1.097, color: SN_NORMANDIE, videos: [{ youtubeId: "jYGyqy4CVyc" }] },
  { id: "sn2-baie-du-mont-saint-michel", title: "SOS Gravelots en Danger dans la Baie du Mont Saint-Michel", short: "Baie du Mont-Saint-Michel", place: "Normandie · Manche", lat: 48.636, lng: -1.511, color: SN_NORMANDIE, videos: [{ youtubeId: "TjqVJ0O0Kq0" }] },
  { id: "sn2-ludofni", title: "LUDOFNI", short: "LUDOFNI", place: "Normandie · Manche", lat: 48.897, lng: -1.57, color: SN_NORMANDIE, videos: [{ youtubeId: "wMRl7Dhm6hU" }] }
].map((d) => Object.assign({ cc: "fr", country: "France", precision: "approx", zoom: SN2_Z, color: "#8cc63f" }, d));

// ---- Onglet "Musée" : muséums d'histoire naturelle et zoos visités ----
const MU_Z = 0.3; // altitude de la caméra au clic
window.ARTHROPSIDA_MUSEES = [
  { id: "mu-milan", title: "Muséum de Milan", short: "Milan", place: "Italie · Lombardie", cc: "it", country: "Italie", lat: 45.4731, lng: 9.2005, color: "#ff6b9a", videos: [{ youtubeId: "kQYuL_nRDYo", label: "Vlog au MUSÉUM de Milan : DIORAMAS, ÉLÉPHANTS NAINS, et REPTILES MARINS !" }] },
  { id: "mu-marseille", title: "Le plus beau zoo du monde", short: "Marseille", place: "Provence-Alpes-Côte d'Azur · Marseille", cc: "fr", country: "France", lat: 43.2965, lng: 5.3698, color: "#f4a261", videos: [{ youtubeId: "_xEv5KfwyVI", label: "Le plus Beau Zoo du Monde (Marseille)" }] },
  { id: "mu-paris", title: "Perruches au Supersonic", short: "Paris", place: "Île-de-France · Paris", cc: "fr", country: "France", lat: 48.8531, lng: 2.3699, color: "#8cc63f", videos: [{ youtubeId: "qJMlWBMV1pQ", label: "Perruches au Supersonic (Paris)" }] },
  { id: "mu-bruxelles", title: "Muséum de Bruxelles", short: "Bruxelles", place: "Belgique · Bruxelles", cc: "be", country: "Belgique", lat: 50.8393, lng: 4.3787, color: "#ffb703", videos: [{ youtubeId: "Y3LZzvSBoBc", label: "Vlog au MUSÉUM de Bruxelles : Les IGUANODONS de Bernissart" }] },
  { id: "mu-berlin", title: "Muséum de Berlin", short: "Berlin", place: "Allemagne · Berlin", cc: "de", country: "Allemagne", lat: 52.53, lng: 13.3796, color: "#4cc9f0", videos: [{ youtubeId: "V5hzOqsc2NA", label: "Vlog au MUSÉUM de Berlin : ARCHAEOPTERYX, T. REX et Huguette !" }] },
  { id: "mu-londres", title: "Londres", short: "Londres", place: "Royaume-Uni · Londres · 4 vidéos", cc: "gb", country: "Royaume-Uni", lat: 51.4967, lng: -0.1764, color: "#9b5de5", videos: [{ youtubeId: "_H1qqdYhgww", label: "Natural History Museum of London" }, { youtubeId: "1K4N-tDEmn0", label: "London #Darwin" }, { youtubeId: "wpDLheIsC64", label: "Squirrel Kingdom" }, { youtubeId: "cGjObe7GH34", label: "Du Piaf en plein Londres" }] },
  { id: "mu-chambery", title: "Muséum caché à Chambéry", short: "Chambéry", place: "Auvergne-Rhône-Alpes · Savoie", cc: "fr", country: "France", lat: 45.5646, lng: 5.9178, color: "#e76f51", videos: [{ youtubeId: "BvHEsO44C7Y" }] },
  { id: "mu-lyon", title: "Le Muséum de Lyon raconte l'histoire du vivant", short: "Lyon", place: "Auvergne-Rhône-Alpes · Rhône", cc: "fr", country: "France", lat: 45.7332, lng: 4.8183, color: "#e76f51", videos: [{ youtubeId: "5chZPY2LC5A" }] },
  { id: "mu-lausanne", title: "Lausanne cache un superbe muséum", short: "Lausanne", place: "Suisse · Vaud", cc: "ch", country: "Suisse", lat: 46.5217, lng: 6.634, color: "#ff4d4d", videos: [{ youtubeId: "dxeNGUnNZa8" }] },
  { id: "mu-toulouse", title: "Le Muséum de Toulouse met la barre très haut", short: "Toulouse", place: "Occitanie · Haute-Garonne", cc: "fr", country: "France", lat: 43.5936, lng: 1.4524, color: "#ff6b9a", videos: [{ youtubeId: "4YbZzpW7VHc" }] },
  { id: "mu-tier-list", title: "Tier List Muséum d'Histoire Naturelle", short: "Tier List", place: "Plusieurs muséums", cc: "eu", country: "Europe", color: "#8cc63f", videos: [{ youtubeId: "Mv0b6UZtqqA" }] }
].map((d) => Object.assign({ precision: "site", zoom: MU_Z }, d));
