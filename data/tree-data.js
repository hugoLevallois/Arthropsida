/*
 * Arbre du vivant — règne animal (sélection).
 * Chaque nœud : [nom scientifique, nom français, rang, [enfants]]
 *
 * Rangs : R règne · E embranchement · SE sous-embranchement · C classe · CL groupe
 *         O ordre · F famille · G genre · S espèce · SS sous-espèce
 *
 * Pour ajouter une espèce, insérez une ligne dans la famille voulue, par exemple :
 *   ["Mantis religiosa", "Mante religieuse", "S"],
 * Les vidéos associées se règlent dans data/tree-links.js (clé = nom scientifique).
 */
window.ARTHROPSIDA_TREE = ["Animalia", "Animaux", "R", [

  ["Porifera", "Éponges", "E", [
    ["Demospongiae", "Démosponges", "C"],
    ["Calcarea", "Éponges calcaires", "C"],
    ["Hexactinellida", "Éponges de verre", "C"]
  ]],

  ["Cnidaria", "Cnidaires", "E", [
    ["Scyphozoa", "Méduses vraies", "C", [
      ["Semaeostomeae", "Sémaéostomes", "O", [
        ["Aurelia aurita", "Aurélie (méduse lune)", "S"],
        ["Pelagia noctiluca", "Pélagie lumineuse", "S"],
        ["Cyanea capillata", "Cyanée à crinière de lion", "S"]
      ]],
      ["Rhizostomeae", "Rhizostomes", "O", [
        ["Rhizostoma pulmo", "Méduse chou-fleur", "S"],
        ["Cotylorhiza tuberculata", "Méduse œuf au plat", "S"]
      ]],
      ["Coronatae", "Méduses couronnées", "O"]
    ]],
    ["Cubozoa", "Cuboméduses", "C", [
      ["Chirodropida", "Chirodropides", "O", [
        ["Chironex fleckeri", "Guêpe de mer", "S"]
      ]],
      ["Carybdeida", "Carybdéides", "O"]
    ]],
    ["Hydrozoa", "Hydrozoaires", "C", [
      ["Anthoathecata", "Anthoathécates", "O", [
        ["Velella velella", "Vélelle", "S"],
        ["Hydra", "Hydres d'eau douce", "G"]
      ]],
      ["Siphonophorae", "Siphonophores", "O", [
        ["Physalia physalis", "Galère portugaise", "S"]
      ]],
      ["Leptothecata", "Leptothécates", "O"]
    ]],
    ["Staurozoa", "Méduses à pédoncule", "C"],
    ["Anthozoa", "Anthozoaires (coraux et anémones)", "C", [
      ["Actiniaria", "Anémones de mer", "O"],
      ["Scleractinia", "Coraux durs", "O"],
      ["Alcyonacea", "Coraux mous", "O"]
    ]]
  ]],

  ["Ctenophora", "Cténophores", "E", [
    ["Tentaculata", "Cténophores à tentacules", "C", [
      ["Pleurobrachia pileus", "Groseille de mer", "S"]
    ]],
    ["Nuda", "Cténophores sans tentacules", "C", [
      ["Beroe ovata", "Béroé ovale", "S"]
    ]]
  ]],

  ["Platyhelminthes", "Vers plats", "E", [
    ["Rhabditophora", "Planaires", "C"],
    ["Trematoda", "Douves", "C"],
    ["Cestoda", "Ténias", "C"]
  ]],

  ["Nematoda", "Nématodes", "E", [
    ["Chromadorea", "Chromadoréens", "C"],
    ["Enoplea", "Énoplés", "C"]
  ]],

  ["Annelida", "Annélides", "E", [
    ["Clitellata", "Clitellates", "C", [
      ["Lumbricidae", "Vers de terre", "F", [
        ["Lumbricus terrestris", "Lombric commun", "S"]
      ]],
      ["Hirudinea", "Sangsues", "O", [
        ["Hirudo medicinalis", "Sangsue médicinale", "S"]
      ]]
    ]],
    ["Polychaeta", "Polychètes", "C", [
      ["Arenicola marina", "Arénicole des pêcheurs", "S"]
    ]]
  ]],

  ["Mollusca", "Mollusques", "E", [
    ["Gastropoda", "Gastéropodes", "C", [
      ["Stylommatophora", "Escargots et limaces terrestres", "O", [
        ["Helix pomatia", "Escargot de Bourgogne", "S"],
        ["Cepaea nemoralis", "Escargot des haies", "S"],
        ["Arion rufus", "Grande loche", "S"]
      ]],
      ["Nudibranchia", "Nudibranches", "O"],
      ["Patellogastropoda", "Patelles", "O", [
        ["Patella vulgata", "Patelle commune", "S"]
      ]]
    ]],
    ["Bivalvia", "Bivalves", "C", [
      ["Mytilida", "Moules", "O", [
        ["Mytilus edulis", "Moule commune", "S"]
      ]],
      ["Ostreida", "Huîtres", "O", [
        ["Ostrea edulis", "Huître plate", "S"]
      ]],
      ["Unionida", "Mulettes", "O", [
        ["Anodonta cygnea", "Anodonte des cygnes", "S"]
      ]]
    ]],
    ["Cephalopoda", "Céphalopodes", "C", [
      ["Octopoda", "Poulpes", "O", [
        ["Octopus vulgaris", "Poulpe commun", "S"]
      ]],
      ["Sepiida", "Seiches", "O", [
        ["Sepia officinalis", "Seiche commune", "S"]
      ]],
      ["Teuthida", "Calmars", "O", [
        ["Loligo vulgaris", "Encornet commun", "S"]
      ]],
      ["Nautilida", "Nautiles", "O", [
        ["Nautilus pompilius", "Nautile flammé", "S"]
      ]]
    ]],
    ["Polyplacophora", "Chitons", "C"]
  ]],

  ["Arthropoda", "Arthropodes", "E", [

    ["Chelicerata", "Chélicérates", "SE", [
      ["Arachnida", "Arachnides", "C", [
        ["Araneae", "Araignées", "O", [
          ["Salticidae", "Araignées sauteuses", "F", [
            ["Salticus scenicus", "Saltique chevronné", "S"]
          ]],
          ["Araneidae", "Épeires", "F", [
            ["Araneus diadematus", "Épeire diadème", "S"],
            ["Argiope bruennichi", "Argiope frelon", "S"]
          ]],
          ["Theridiidae", "Théridiides", "F", [
            ["Latrodectus tredecimguttatus", "Malmignatte", "S"]
          ]],
          ["Pisauridae", "Araignées pêcheuses", "F", [
            ["Dolomedes fimbriatus", "Dolomède des marais", "S"]
          ]],
          ["Eresidae", "Érésides", "F", [
            ["Eresus", "Érèses (araignées coccinelles)", "G"]
          ]],
          ["Lycosidae", "Araignées-loups", "F"],
          ["Theraphosidae", "Mygales", "F"]
        ]],
        ["Scorpiones", "Scorpions", "O", [
          ["Buthidae", "Buthidés", "F", [
            ["Buthus occitanus", "Scorpion languedocien", "S"]
          ]],
          ["Euscorpiidae", "Euscorpiidés", "F", [
            ["Euscorpius flavicaudis", "Scorpion noir à queue jaune", "S"]
          ]]
        ]],
        ["Opiliones", "Opilions", "O", [
          ["Phalangiidae", "Phalangiidés", "F", [
            ["Phalangium opilio", "Opilion commun", "S"]
          ]]
        ]],
        ["Acari", "Acariens et tiques", "CL", [
          ["Ixodidae", "Tiques dures", "F", [
            ["Ixodes ricinus", "Tique des bois", "S"]
          ]]
        ]],
        ["Pseudoscorpiones", "Pseudoscorpions", "O"],
        ["Solifugae", "Solifuges", "O"]
      ]],
      ["Xiphosura", "Limules", "C", [
        ["Limulus polyphemus", "Limule de l'Atlantique", "S"]
      ]],
      ["Pycnogonida", "Pycnogonides", "C"]
    ]],

    ["Myriapoda", "Myriapodes", "SE", [
      ["Chilopoda", "Chilopodes (mille-pattes carnivores)", "C", [
        ["Scolopendromorpha", "Scolopendres", "O", [
          ["Scolopendra cingulata", "Scolopendre ceinturée", "S"]
        ]],
        ["Lithobiomorpha", "Lithobies", "O", [
          ["Lithobius forficatus", "Lithobie à pinces", "S"]
        ]],
        ["Scutigeromorpha", "Scutigères", "O", [
          ["Scutigera coleoptrata", "Scutigère véloce", "S"]
        ]]
      ]],
      ["Diplopoda", "Diplopodes (mille-pattes)", "C", [
        ["Julida", "Iules", "O", [
          ["Ommatoiulus sabulosus", "Iule des sables", "S"]
        ]],
        ["Glomerida", "Gloméris", "O", [
          ["Glomeris marginata", "Gloméris marginé", "S"]
        ]],
        ["Polydesmida", "Polydesmes", "O"]
      ]]
    ]],

    ["Crustacea", "Crustacés", "SE", [
      ["Malacostraca", "Malacostracés", "C", [
        ["Decapoda", "Décapodes", "O", [
          ["Carcinus maenas", "Crabe vert", "S"],
          ["Homarus gammarus", "Homard européen", "S"],
          ["Palaemon serratus", "Crevette bouquet", "S"],
          ["Astacus astacus", "Écrevisse à pattes rouges", "S"]
        ]],
        ["Isopoda", "Isopodes (cloportes)", "O", [
          ["Porcellio scaber", "Cloporte commun", "S"],
          ["Armadillidium vulgare", "Cloporte rugueux (boule)", "S"]
        ]],
        ["Amphipoda", "Amphipodes", "O", [
          ["Gammarus pulex", "Gammare d'eau douce", "S"]
        ]],
        ["Euphausiacea", "Krills", "O", [
          ["Euphausia superba", "Krill antarctique", "S"]
        ]],
        ["Stomatopoda", "Squilles", "O"]
      ]],
      ["Branchiopoda", "Branchiopodes", "C", [
        ["Daphnia", "Daphnies", "G"],
        ["Triops cancriformis", "Triops", "S"]
      ]],
      ["Copepoda", "Copépodes", "C"],
      ["Cirripedia", "Balanes et anatifes", "C", [
        ["Semibalanus balanoides", "Balane commune", "S"]
      ]],
      ["Ostracoda", "Ostracodes", "C"]
    ]],

    ["Hexapoda", "Hexapodes", "SE", [
      ["Collembola", "Collemboles", "C"],
      ["Insecta", "Insectes", "C", [

        ["Odonata", "Libellules et demoiselles", "O", [
          ["Libellulidae", "Libellules", "F", [
            ["Libellula depressa", "Libellule déprimée", "S"],
            ["Sympetrum sanguineum", "Sympétrum sanguin", "S"]
          ]],
          ["Aeshnidae", "Aeschnes", "F", [
            ["Anax imperator", "Anax empereur", "S"]
          ]],
          ["Coenagrionidae", "Agrions", "F", [
            ["Ischnura elegans", "Agrion élégant", "S"]
          ]],
          ["Calopterygidae", "Caloptéryx", "F", [
            ["Calopteryx splendens", "Caloptéryx éclatant", "S"]
          ]]
        ]],

        ["Orthoptera", "Criquets, sauterelles et grillons", "O", [
          ["Acrididae", "Criquets", "F", [
            ["Locusta migratoria", "Criquet migrateur", "S"],
            ["Oedipoda caerulescens", "Œdipode turquoise", "S"]
          ]],
          ["Tettigoniidae", "Sauterelles", "F", [
            ["Tettigonia viridissima", "Grande sauterelle verte", "S"]
          ]],
          ["Gryllidae", "Grillons", "F", [
            ["Gryllus campestris", "Grillon champêtre", "S"]
          ]],
          ["Gryllotalpidae", "Courtilières", "F", [
            ["Gryllotalpa gryllotalpa", "Courtilière commune", "S"]
          ]]
        ]],

        ["Mantodea", "Mantes", "O", [
          ["Mantidae", "Mantidés", "F", [
            ["Mantis religiosa", "Mante religieuse", "S"]
          ]],
          ["Empusidae", "Empuses", "F", [
            ["Empusa pennata", "Empuse commune", "S"]
          ]]
        ]],

        ["Phasmatodea", "Phasmes", "O", [
          ["Clonopsis gallica", "Phasme gaulois", "S"]
        ]],

        ["Blattodea", "Blattes et termites", "O", [
          ["Blattidae", "Blattes", "F", [
            ["Periplaneta americana", "Blatte américaine", "S"]
          ]],
          ["Ectobiidae", "Blattes des bois", "F"],
          ["Isoptera", "Termites", "CL"]
        ]],

        ["Dermaptera", "Perce-oreilles", "O", [
          ["Forficula auricularia", "Perce-oreille commun", "S"]
        ]],

        ["Hemiptera", "Punaises, cigales et pucerons", "O", [
          ["Pentatomidae", "Punaises des bois", "F", [
            ["Palomena prasina", "Punaise verte", "S"],
            ["Graphosoma italicum", "Punaise arlequin", "S"],
            ["Halyomorpha halys", "Punaise diabolique", "S"]
          ]],
          ["Cicadidae", "Cigales", "F", [
            ["Cicada orni", "Cigale grise", "S"]
          ]],
          ["Aphididae", "Pucerons", "F", [
            ["Aphis fabae", "Puceron noir de la fève", "S"]
          ]],
          ["Reduviidae", "Réduves", "F", [
            ["Reduvius personatus", "Réduve masqué", "S"]
          ]],
          ["Notonectidae", "Notonectes", "F", [
            ["Notonecta glauca", "Notonecte glauque", "S"]
          ]]
        ]],

        ["Coleoptera", "Coléoptères", "O", [
          ["Coccinellidae", "Coccinelles", "F", [
            ["Coccinella septempunctata", "Coccinelle à sept points", "S"],
            ["Harmonia axyridis", "Coccinelle asiatique", "S"]
          ]],
          ["Carabidae", "Carabes", "F", [
            ["Carabus auratus", "Carabe doré", "S"]
          ]],
          ["Cerambycidae", "Longicornes", "F", [
            ["Rosalia alpina", "Rosalie des Alpes", "S"],
            ["Cerambyx cerdo", "Grand capricorne", "S"]
          ]],
          ["Lucanidae", "Lucanes", "F", [
            ["Lucanus cervus", "Lucane cerf-volant", "S"]
          ]],
          ["Scarabaeidae", "Scarabées", "F", [
            ["Scarabaeus sacer", "Scarabée sacré", "S"],
            ["Oryctes nasicornis", "Orycte rhinocéros", "S"],
            ["Cetonia aurata", "Cétoine dorée", "S"]
          ]],
          ["Lampyridae", "Lucioles et vers luisants", "F", [
            ["Lampyris noctiluca", "Ver luisant", "S"]
          ]],
          ["Meloidae", "Méloés", "F", [
            ["Meloe proscarabaeus", "Méloé printanier", "S"]
          ]],
          ["Dytiscidae", "Dytiques", "F", [
            ["Dytiscus marginalis", "Dytique bordé", "S"]
          ]],
          ["Chrysomelidae", "Chrysomèles", "F", [
            ["Leptinotarsa decemlineata", "Doryphore", "S"]
          ]],
          ["Tenebrionidae", "Ténébrions", "F", [
            ["Tenebrio molitor", "Ver de farine", "S"]
          ]]
        ]],

        ["Lepidoptera", "Papillons", "O", [
          ["Papilionidae", "Papilionidés", "F", [
            ["Papilio machaon", "Machaon", "S"],
            ["Iphiclides podalirius", "Flambé", "S"],
            ["Zerynthia rumina", "Proserpine", "S"]
          ]],
          ["Pieridae", "Piérides", "F", [
            ["Pieris brassicae", "Piéride du chou", "S"],
            ["Gonepteryx rhamni", "Citron", "S"]
          ]],
          ["Nymphalidae", "Nymphalidés", "F", [
            ["Vanessa atalanta", "Vulcain", "S"],
            ["Aglais io", "Paon-du-jour", "S"],
            ["Danaus plexippus", "Monarque", "S"]
          ]],
          ["Lycaenidae", "Lycènes", "F", [
            ["Polyommatus icarus", "Azuré commun", "S"]
          ]],
          ["Saturniidae", "Saturnies", "F", [
            ["Saturnia pyri", "Grand paon de nuit", "S"]
          ]],
          ["Sphingidae", "Sphinx", "F", [
            ["Macroglossum stellatarum", "Moro-sphinx", "S"],
            ["Acherontia atropos", "Sphinx tête de mort", "S"]
          ]],
          ["Erebidae", "Érébidés", "F", [
            ["Arctia caja", "Écaille martre", "S"]
          ]]
        ]],

        ["Diptera", "Mouches et moustiques", "O", [
          ["Syrphidae", "Syrphes", "F", [
            ["Episyrphus balteatus", "Syrphe ceinturé", "S"]
          ]],
          ["Culicidae", "Moustiques", "F", [
            ["Aedes albopictus", "Moustique tigre", "S"]
          ]],
          ["Calliphoridae", "Mouches bleues et vertes", "F", [
            ["Calliphora vomitoria", "Mouche bleue de la viande", "S"]
          ]],
          ["Drosophilidae", "Drosophiles", "F", [
            ["Drosophila melanogaster", "Mouche du vinaigre", "S"]
          ]],
          ["Tipulidae", "Tipules", "F"],
          ["Asilidae", "Asiles", "F"]
        ]],

        ["Hymenoptera", "Abeilles, guêpes et fourmis", "O", [
          ["Apidae", "Abeilles et bourdons", "F", [
            ["Apis mellifera", "Abeille domestique", "S"],
            ["Bombus terrestris", "Bourdon terrestre", "S"],
            ["Xylocopa violacea", "Xylocope violet", "S"]
          ]],
          ["Vespidae", "Guêpes et frelons", "F", [
            ["Vespa crabro", "Frelon européen", "S"],
            ["Vespa velutina", "Frelon asiatique", "S"]
          ]],
          ["Formicidae", "Fourmis", "F", [
            ["Lasius niger", "Fourmi noire des jardins", "S"],
            ["Formica rufa", "Fourmi rousse des bois", "S"],
            ["Messor barbarus", "Fourmi moissonneuse", "S"]
          ]],
          ["Ichneumonidae", "Ichneumons", "F"]
        ]],

        ["Neuroptera", "Fourmilions et chrysopes", "O", [
          ["Myrmeleontidae", "Fourmilions", "F", [
            ["Myrmeleon formicarius", "Fourmilion commun", "S"]
          ]],
          ["Chrysopidae", "Chrysopes", "F", [
            ["Chrysoperla carnea", "Chrysope verte", "S"]
          ]]
        ]],

        ["Mecoptera", "Mécoptères", "O", [
          ["Panorpa communis", "Mouche-scorpion commune", "S"]
        ]],
        ["Siphonaptera", "Puces", "O", [
          ["Pulex irritans", "Puce de l'homme", "S"]
        ]],
        ["Zygentoma", "Poissons d'argent", "O", [
          ["Lepisma saccharina", "Lépisme argenté", "S"]
        ]],
        ["Ephemeroptera", "Éphémères", "O"],
        ["Plecoptera", "Perles", "O"],
        ["Trichoptera", "Phryganes", "O"]
      ]]
    ]]
  ]],

  ["Echinodermata", "Échinodermes", "E", [
    ["Asteroidea", "Étoiles de mer", "C", [
      ["Asterias rubens", "Étoile de mer commune", "S"]
    ]],
    ["Echinoidea", "Oursins", "C", [
      ["Paracentrotus lividus", "Oursin violet", "S"]
    ]],
    ["Holothuroidea", "Holothuries", "C"],
    ["Ophiuroidea", "Ophiures", "C"],
    ["Crinoidea", "Crinoïdes", "C"]
  ]],

  ["Tardigrada", "Tardigrades", "E", [
    ["Milnesium tardigradum", "Tardigrade carnivore", "S"]
  ]],
  ["Onychophora", "Onychophores", "E"],

  ["Chordata", "Cordés", "E", [
    ["Tunicata", "Tuniciers", "SE", [
      ["Ascidiacea", "Ascidies", "C"]
    ]],
    ["Vertebrata", "Vertébrés", "SE", [

      ["Chondrichthyes", "Poissons cartilagineux", "C", [
        ["Lamniformes", "Requins lamniformes", "O", [
          ["Carcharodon carcharias", "Grand requin blanc", "S"]
        ]],
        ["Carcharhiniformes", "Requins carcharhiniformes", "O", [
          ["Scyliorhinus canicula", "Petite roussette", "S"]
        ]],
        ["Rajiformes", "Raies", "O", [
          ["Raja clavata", "Raie bouclée", "S"]
        ]]
      ]],

      ["Actinopterygii", "Poissons osseux", "C", [
        ["Perciformes", "Perciformes", "O", [
          ["Perca fluviatilis", "Perche commune", "S"]
        ]],
        ["Salmoniformes", "Saumons et truites", "O", [
          ["Salmo salar", "Saumon atlantique", "S"]
        ]],
        ["Cypriniformes", "Carpes et apparentés", "O", [
          ["Cyprinus carpio", "Carpe commune", "S"]
        ]],
        ["Anguilliformes", "Anguilles", "O", [
          ["Anguilla anguilla", "Anguille européenne", "S"]
        ]],
        ["Esociformes", "Brochets", "O", [
          ["Esox lucius", "Brochet", "S"]
        ]],
        ["Siluriformes", "Silures", "O", [
          ["Silurus glanis", "Silure glane", "S"]
        ]],
        ["Syngnathiformes", "Hippocampes et syngnathes", "O", [
          ["Hippocampus guttulatus", "Hippocampe moucheté", "S"]
        ]]
      ]],

      ["Amphibia", "Amphibiens", "C", [
        ["Anura", "Grenouilles et crapauds", "O", [
          ["Rana temporaria", "Grenouille rousse", "S"],
          ["Bufo bufo", "Crapaud commun", "S"],
          ["Hyla arborea", "Rainette verte", "S"],
          ["Alytes obstetricans", "Alyte accoucheur", "S"]
        ]],
        ["Caudata", "Salamandres et tritons", "O", [
          ["Salamandra salamandra", "Salamandre tachetée", "S"],
          ["Triturus cristatus", "Triton crêté", "S"],
          ["Lissotriton helveticus", "Triton palmé", "S"]
        ]],
        ["Gymnophiona", "Cécilies", "O"]
      ]],

      ["Reptilia", "Reptiles", "C", [
        ["Squamata", "Lézards et serpents", "O", [
          ["Lacertidae", "Lézards", "F", [
            ["Lacerta bilineata", "Lézard vert occidental", "S"],
            ["Podarcis muralis", "Lézard des murailles", "S"]
          ]],
          ["Colubridae", "Couleuvres", "F", [
            ["Natrix helvetica", "Couleuvre helvétique", "S"]
          ]],
          ["Viperidae", "Vipères", "F", [
            ["Vipera aspis", "Vipère aspic", "S"]
          ]],
          ["Chamaeleonidae", "Caméléons", "F", [
            ["Chamaeleo chamaeleon", "Caméléon commun", "S"]
          ]]
        ]],
        ["Testudines", "Tortues", "O", [
          ["Testudo hermanni", "Tortue d'Hermann", "S"],
          ["Emys orbicularis", "Cistude d'Europe", "S"]
        ]],
        ["Crocodylia", "Crocodiliens", "O", [
          ["Crocodylus niloticus", "Crocodile du Nil", "S"]
        ]],
        ["Rhynchocephalia", "Sphénodons", "O"]
      ]],

      ["Aves", "Oiseaux", "C", [
        ["Accipitriformes", "Rapaces diurnes", "O", [
          ["Aquila chrysaetos", "Aigle royal", "S"],
          ["Circus cyaneus", "Busard Saint-Martin", "S"],
          ["Gypaetus barbatus", "Gypaète barbu", "S"]
        ]],
        ["Falconiformes", "Faucons", "O", [
          ["Falco peregrinus", "Faucon pèlerin", "S"]
        ]],
        ["Strigiformes", "Rapaces nocturnes", "O", [
          ["Bubo bubo", "Grand-duc d'Europe", "S"]
        ]],
        ["Passeriformes", "Passereaux", "O", [
          ["Parus major", "Mésange charbonnière", "S"],
          ["Erithacus rubecula", "Rougegorge familier", "S"],
          ["Corvus corax", "Grand corbeau", "S"]
        ]],
        ["Coraciiformes", "Martins-pêcheurs et apparentés", "O", [
          ["Alcedo atthis", "Martin-pêcheur d'Europe", "S"]
        ]],
        ["Anseriformes", "Canards, oies et cygnes", "O", [
          ["Anas platyrhynchos", "Canard colvert", "S"]
        ]],
        ["Gruiformes", "Grues et râles", "O", [
          ["Grus grus", "Grue cendrée", "S"]
        ]],
        ["Ciconiiformes", "Cigognes", "O", [
          ["Ciconia ciconia", "Cigogne blanche", "S"]
        ]],
        ["Phoenicopteriformes", "Flamants", "O", [
          ["Phoenicopterus roseus", "Flamant rose", "S"]
        ]],
        ["Charadriiformes", "Limicoles et mouettes", "O", [
          ["Himantopus himantopus", "Échasse blanche", "S"]
        ]],
        ["Piciformes", "Pics", "O", [
          ["Dendrocopos major", "Pic épeiche", "S"]
        ]],
        ["Struthioniformes", "Autruches", "O", [
          ["Struthio camelus", "Autruche d'Afrique", "S"]
        ]]
      ]],

      ["Mammalia", "Mammifères", "C", [
        ["Carnivora", "Carnivores", "O", [
          ["Felidae", "Félins", "F", [
            ["Panthera leo", "Lion", "S"],
            ["Panthera pardus", "Léopard", "S", [
              ["Panthera pardus saxicolor", "Panthère de Perse", "SS"]
            ]],
            ["Acinonyx jubatus", "Guépard", "S"],
            ["Lynx lynx", "Lynx boréal", "S"]
          ]],
          ["Canidae", "Canidés", "F", [
            ["Canis lupus", "Loup gris", "S"],
            ["Vulpes vulpes", "Renard roux", "S"],
            ["Nyctereutes procyonoides", "Chien viverrin (tanuki)", "S"]
          ]],
          ["Ursidae", "Ours", "F", [
            ["Ursus arctos", "Ours brun", "S"]
          ]],
          ["Hyaenidae", "Hyènes", "F", [
            ["Crocuta crocuta", "Hyène tachetée", "S"]
          ]],
          ["Mustelidae", "Mustélidés", "F", [
            ["Meles meles", "Blaireau européen", "S"],
            ["Lutra lutra", "Loutre d'Europe", "S"]
          ]]
        ]],
        ["Primates", "Primates", "O", [
          ["Cercopithecidae", "Singes de l'Ancien Monde", "F", [
            ["Macaca fuscata", "Macaque japonais", "S"],
            ["Papio cynocephalus", "Babouin cynocéphale (babouin jaune)", "S"]
          ]],
          ["Hominidae", "Grands singes", "F", [
            ["Pan troglodytes", "Chimpanzé commun", "S"]
          ]]
        ]],
        ["Artiodactyla", "Artiodactyles", "O", [
          ["Giraffidae", "Girafidés", "F", [
            ["Giraffa camelopardalis", "Girafe", "S"]
          ]],
          ["Cervidae", "Cervidés", "F", [
            ["Cervus elaphus", "Cerf élaphe", "S"],
            ["Alces alces", "Élan", "S"],
            ["Cervus nippon", "Cerf sika", "S"]
          ]],
          ["Bovidae", "Bovidés", "F", [
            ["Capra ibex", "Bouquetin des Alpes", "S"],
            ["Syncerus caffer", "Buffle d'Afrique", "S"]
          ]],
          ["Hippopotamidae", "Hippopotames", "F", [
            ["Hippopotamus amphibius", "Hippopotame", "S"]
          ]],
          ["Suidae", "Suidés", "F", [
            ["Sus scrofa", "Sanglier", "S"],
            ["Phacochoerus africanus", "Phacochère commun", "S"]
          ]]
        ]],
        ["Perissodactyla", "Périssodactyles", "O", [
          ["Equidae", "Équidés", "F", [
            ["Equus quagga", "Zèbre de plaine", "S"]
          ]],
          ["Rhinocerotidae", "Rhinocéros", "F", [
            ["Diceros bicornis", "Rhinocéros noir", "S"]
          ]]
        ]],
        ["Proboscidea", "Proboscidiens", "O", [
          ["Elephantidae", "Éléphants", "F", [
            ["Loxodonta africana", "Éléphant de savane d'Afrique", "S"]
          ]]
        ]],
        ["Chiroptera", "Chauves-souris", "O", [
          ["Rhinolophidae", "Rhinolophes", "F", [
            ["Rhinolophus ferrumequinum", "Grand rhinolophe", "S"]
          ]],
          ["Vespertilionidae", "Vespertilionidés", "F", [
            ["Pipistrellus pipistrellus", "Pipistrelle commune", "S"]
          ]]
        ]],
        ["Rodentia", "Rongeurs", "O", [
          ["Sciuridae", "Écureuils", "F", [
            ["Sciurus vulgaris", "Écureuil roux", "S"]
          ]],
          ["Castoridae", "Castors", "F", [
            ["Castor fiber", "Castor d'Eurasie", "S"]
          ]],
          ["Muridae", "Souris, rats et mulots", "F", [
            ["Apodemus sylvaticus", "Mulot sylvestre", "S"]
          ]]
        ]],
        ["Cetacea", "Cétacés", "CL", [
          ["Delphinidae", "Dauphins", "F", [
            ["Delphinus delphis", "Dauphin commun", "S"]
          ]],
          ["Balaenopteridae", "Rorquals", "F", [
            ["Megaptera novaeangliae", "Baleine à bosse", "S"]
          ]]
        ]],
        ["Eulipotyphla", "Hérissons, taupes et musaraignes", "O", [
          ["Erinaceus europaeus", "Hérisson d'Europe", "S"]
        ]],
        ["Monotremata", "Monotrèmes", "O", [
          ["Ornithorhynchus anatinus", "Ornithorynque", "S"]
        ]]
      ]]
    ]]
  ]],

  ["Rotifera", "Rotifères", "E"],
  ["Bryozoa", "Bryozoaires", "E"],
  ["Brachiopoda", "Brachiopodes", "E"],
  ["Nemertea", "Némertes", "E"],
  ["Nematomorpha", "Gordiens (vers-crins)", "E"],
  ["Chaetognatha", "Chétognathes (sagittes)", "E"],
  ["Hemichordata", "Hémichordés", "E"],
  ["Placozoa", "Placozoaires", "E"]
]];
