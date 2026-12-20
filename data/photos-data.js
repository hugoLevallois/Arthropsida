// Données de la galerie photos.
//
// Pour ajouter une photo : déposez l'image dans assets/photos/ puis ajoutez un bloc dans
// "photos" avec les identifiants de tags voulus (ils doivent exister dans "facets").
// Pour ajouter un tag : ajoutez-le dans la facette concernée (ou créez une nouvelle facette,
// le filtre s'affichera automatiquement).
window.PHOTOS_DATA = {
  facets: [
    {
      id: "groupe",
      label: "Groupe",
      tags: [
        { id: "oiseaux", label: "Oiseaux" },
        { id: "arthropode", label: "Arthropodes" },
        { id: "mammiferes", label: "Mammifères" }
      ]
    },
    {
      id: "region",
      label: "Région",
      tags: [
        { id: "reunion", label: "La Réunion" },
        { id: "europe", label: "Europe" },
        { id: "afrique", label: "Afrique" }
      ]
    }
  ],
  photos: [
    {
      id: "phaeton-reunion",
      src: "assets/photos/phaeton-reunion.webp",
      title: "Phaéton à bec jaune",
      caption: "En vol au-dessus de La Réunion, ses longues rectrices en ruban.",
      tags: ["oiseaux", "reunion"]
    },
    {
      id: "guepier-europe",
      src: "assets/photos/guepier-europe.webp",
      title: "Guêpier d'Europe",
      caption: "Perché sur un fil, à l'affût des insectes en vol.",
      tags: ["oiseaux", "europe"]
    },
    {
      id: "impala-piqueboeuf",
      src: "assets/photos/impala-piqueboeuf.webp",
      title: "Impala et piqueboeuf",
      caption: "Un piqueboeuf à bec rouge inspecte la face d'un impala.",
      tags: ["mammiferes", "oiseaux", "afrique"]
    },
    {
      id: "cloporte-boule",
      src: "assets/photos/cloporte-boule.webp",
      title: "Cloporte en boule",
      caption: "Roulé en boule pour se protéger, plaques dorsales bien visibles.",
      tags: ["arthropode", "europe"]
    }
  ]
};
