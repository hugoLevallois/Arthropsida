/*
 * Arbre du vivant — règne animal (sélection).
 * Chaque nœud : [nom scientifique, nom français, rang, [enfants]]
 *
 * Rangs : R règne · E embranchement · SE sous-embranchement · C classe · SC sous-classe
 *         IC infra-classe · CL groupe · SO super-ordre · O ordre · IO infra-ordre
 *         F famille · G genre · S espèce · SS sous-espèce
 *
 * Pour ajouter une espèce, insérez une ligne dans la famille voulue, par exemple :
 *   ["Mantis religiosa", "Mante religieuse", "S"],
 * Les vidéos associées se règlent dans data/tree-links.js (clé = nom scientifique).
 * Un nom français vide ("") affiche simplement le nom scientifique.
 */
window.ARTHROPSIDA_TREE = ["Animalia", "Animaux", "R", [
  ["Porifera", "Éponges", "E", [
    ["Demospongiae", "Démosponges", "C"],
    ["Calcarea", "Éponges calcaires", "C"],
    ["Hexactinellida", "Éponges de verre", "C"]
  ]],
  ["Cnidaria", "Cnidaires", "E", [
    ["Medusozoa", "Médusozoaires", "SE", [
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
      ["Staurozoa", "Méduses à pédoncule", "C"]
    ]],
    ["Anthozoa", "Anthozoaires (coraux et anémones)", "SE", [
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
      ["Arenicola marina", "Arénicole des pêcheurs", "S"],
      ["Sabellidae", "Sabellidés (spirographes)", "F", [
        ["Sabella spallanzanii", "Spirographe", "S"]
      ]],
      ["Amphinomidae", "Amphinomidés (vers de feu)", "F", [
        ["Hermodice carunculata", "Ver de feu", "S"]
      ]]
    ]],
    ["Sipuncula", "Siponcles", "CL"]
  ]],
  ["Mollusca", "Mollusques", "E", [
    ["Gastropoda", "Gastéropodes", "C", [
      ["Stylommatophora", "Escargots et limaces terrestres", "O", [
        ["Helix pomatia", "Escargot de Bourgogne", "S"],
        ["Cepaea nemoralis", "Escargot des haies", "S"],
        ["Arion rufus", "Grande loche", "S"],
        ["Cornu aspersum", "Escargot petit-gris", "S"]
      ]],
      ["Nudibranchia", "Nudibranches", "O"],
      ["Patellogastropoda", "Patelles", "O", [
        ["Patella vulgata", "Patelle commune", "S"]
      ]],
      ["Littorinimorpha", "Littorines, ovules et apparentés", "O", [
        ["Littorina obtusata", "Littorine obtuse", "S"],
        ["Ovula ovum", "Ovule commune", "S"]
      ]],
      ["Neogastropoda", "Néogastéropodes (nasses, buccins)", "O", [
        ["Tritia reticulata", "Nasse réticulée", "S"]
      ]],
      ["Systellommatophora", "Limaces tropicales", "O", [
        ["Laevicaulis alte", "Limace tropicale", "S"]
      ]],
      ["Aplysiida", "Lièvres de mer", "O", [
        ["Dolabella auricularia", "Lièvre de Mer à Oreille", "S"]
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
            ["Salticus scenicus", "Saltique chevronné", "S"],
            ["Marpissa muscosa", "Marpisse des écorces", "S"],
            ["Philaeus chrysops", "Saltique sanguinolente", "S"]
          ]],
          ["Araneidae", "Épeires", "F", [
            ["Araneus diadematus", "Épeire diadème", "S"],
            ["Argiope bruennichi", "Argiope frelon", "S"]
          ]],
          ["Theridiidae", "Théridiides", "F", [
            ["Latrodectus tredecimguttatus", "Malmignatte", "S"]
          ]],
          ["Pisauridae", "Araignées pêcheuses", "F", [
            ["Dolomedes fimbriatus", "Dolomède bordé", "S"],
            ["Dolomedes plantarius", "Dolomède des marais", "S"]
          ]],
          ["Eresidae", "Érésides", "F", [
            ["Eresus", "Érèses (araignées coccinelles)", "G"]
          ]],
          ["Lycosidae", "Araignées-loups", "F"],
          ["Theraphosidae", "Mygales", "F"],
          ["Agelenidae", "Agélénidés (tégénaires)", "F", [
            ["Eratigena atrica", "Tégénaire noire", "S"]
          ]],
          ["Zoropsidae", "Zoropsidés", "F", [
            ["Zoropsis spinimana", "Zoropse à pattes épineuses", "S"]
          ]],
          ["Nephilidae", "Néphiles", "F", [
            ["Trichonephila inaurata", "Néphile dorée", "S"]
          ]]
        ]],
        ["Scorpiones", "Scorpions", "O", [
          ["Buthidae", "Buthidés", "F", [
            ["Buthus occitanus", "Scorpion languedocien", "S"],
            ["Afrolychas burdoi", "", "S"],
            ["Mesobuthus eupeus", "", "S"]
          ]],
          ["Euscorpiidae", "Euscorpiidés", "F", [
            ["Euscorpius flavicaudis", "Scorpion noir à queue jaune", "S"]
          ]],
          ["Hormuridae", "Hormuridés", "F", [
            ["Liocheles australasiae", "", "S"]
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
          ]],
          ["Acarus siro", "Ciron de la farine", "S"]
        ]],
        ["Pseudoscorpiones", "Pseudoscorpions", "O"],
        ["Solifugae", "Solifuges", "O"],
        ["Thelyphonida", "Télyphones (vinaigriers)", "O", [
          ["Typopeltis crucifer", "", "S"]
        ]]
      ]],
      ["Xiphosura", "Limules", "C", [
        ["Limulus polyphemus", "Limule de l'Atlantique", "S"]
      ]],
      ["Pycnogonida", "Pycnogonides", "C"]
    ]],
    ["Mandibulata", "Mandibulates", "CL", [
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
          ]],
          ["Geophilomorpha", "Géophilomorphes", "O", [
            ["Geophilidae", "Géophiles", "F"]
          ]]
        ]],
        ["Diplopoda", "Diplopodes (mille-pattes)", "C", [
          ["Julida", "Iules", "O", [
            ["Ommatoiulus sabulosus", "Iule des sables", "S"]
          ]],
          ["Glomerida", "Gloméris", "O", [
            ["Glomeris marginata", "Gloméris marginé", "S"]
          ]],
          ["Polydesmida", "Polydesmes", "O"],
          ["Spirostreptida", "Spirostreptides", "O", [
            ["Alipes", "", "G"]
          ]]
        ]]
      ]],
      ["Pancrustacea", "Pancrustacés", "CL", [
        ["Allotriocarida", "Allotriocarides", "CL", [
          ["Cephalocarida", "Céphalocarides", "C"],
          ["Remipedia", "Rémipèdes", "C"],
          ["Branchiopoda", "Branchiopodes", "C", [
            ["Daphnia", "Daphnies", "G"],
            ["Triops cancriformis", "Triops", "S"]
          ]],
          ["Hexapoda", "Hexapodes", "SE", [
            ["Collembola", "Collemboles", "C"],
            ["Protura", "Protoures", "C"],
            ["Diplura", "Diploures", "C"],
            ["Insecta", "Insectes", "C", [
              ["Archaeognatha", "Archéognathes", "O"],
              ["Dicondylia", "Dicondyliens", "CL", [
                ["Zygentoma", "Poissons d'argent", "O", [
                  ["Lepisma saccharina", "Lépisme argenté", "S"]
                ]],
                ["Pterygota", "Ptérygotes", "CL", [
                  ["Palaeoptera", "Paléoptères", "CL", [
                    ["Ephemeroptera", "Éphémères", "O"],
                    ["Odonata", "Libellules et demoiselles", "O", [
                      ["Libellulidae", "Libellules", "F", [
                        ["Libellula depressa", "Libellule déprimée", "S"],
                        ["Sympetrum sanguineum", "Sympétrum sanguin", "S"],
                        ["Sympetrum meridionale", "Sympétrum méridional", "S"],
                        ["Libellula flava", "", "S"]
                      ]],
                      ["Aeshnidae", "Aeschnes", "F", [
                        ["Anax imperator", "Anax empereur", "S"]
                      ]],
                      ["Coenagrionidae", "Agrions", "F", [
                        ["Ischnura elegans", "Agrion élégant", "S"],
                        ["Enallagma cyathigerum", "Agrion porte-coupe", "S"]
                      ]],
                      ["Calopterygidae", "Caloptéryx", "F", [
                        ["Calopteryx splendens", "Caloptéryx éclatant", "S"],
                        ["Calopteryx virgo", "Caloptéryx vierge", "S"]
                      ]],
                      ["Gomphidae", "Gomphes", "F", [
                        ["Onychogomphus uncatus", "Gomphe à crochets", "S"]
                      ]],
                      ["Platycnemididae", "Pennipattes", "F", [
                        ["Platycnemis pennipes", "Pennipatte bleuâtre", "S"]
                      ]],
                      ["Corduliidae", "Cordulies", "F", [
                        ["Oxygastra curtisii", "Cordulie à corps fin", "S"]
                      ]]
                    ]]
                  ]],
                  ["Neoptera", "Néoptères", "CL", [
                    ["Polyneoptera", "Polynéoptères", "CL", [
                      ["Orthoptera", "Criquets, sauterelles et grillons", "O", [
                        ["Acrididae", "Criquets", "F", [
                          ["Locusta migratoria", "Criquet migrateur", "S"],
                          ["Oedipoda caerulescens", "Œdipode turquoise", "S"],
                          ["Chorthippus albomarginatus", "Criquet marginé", "S"],
                          ["Anacridium aegyptium", "Criquet égyptien", "S"]
                        ]],
                        ["Tettigoniidae", "Sauterelles", "F", [
                          ["Tettigonia viridissima", "Grande sauterelle verte", "S"],
                          ["Pholidoptera griseoaptera", "Decticelle cendrée", "S"],
                          ["Roeseliana roeselii", "Decticelle bariolée", "S"],
                          ["Tettigonia cantans", "Sauterelle cymbalière", "S"],
                          ["Decticus verrucivorus", "Dectique verrucivore", "S"],
                          ["Decticus albifrons", "Dectique à front blanc", "S"],
                          ["Meconema thalassinum", "Méconème tambourinaire", "S"]
                        ]],
                        ["Gryllidae", "Grillons", "F", [
                          ["Gryllus campestris", "Grillon champêtre", "S"]
                        ]],
                        ["Gryllotalpidae", "Courtilières", "F", [
                          ["Gryllotalpa gryllotalpa", "Courtilière commune", "S"]
                        ]],
                        ["Trigonidiidae", "Grillons des bois et apparentés", "F", [
                          ["Nemobius sylvestris", "Grillon des bois", "S"]
                        ]],
                        ["Phaeophilacris", "", "G"],
                        ["Phyteumas purpurascens", "", "S"],
                        ["Paranothrotes margaritae", "", "S"]
                      ]],
                      ["Phasmatodea", "Phasmes", "O", [
                        ["Clonopsis gallica", "Phasme gaulois", "S"],
                        ["Megacrania tsudai", "", "S"]
                      ]],
                      ["Mantodea", "Mantes", "O", [
                        ["Mantidae", "Mantidés", "F", [
                          ["Mantis religiosa", "Mante religieuse", "S"]
                        ]],
                        ["Empusidae", "Empuses", "F", [
                          ["Empusa pennata", "Empuse commune", "S"]
                        ]]
                      ]],
                      ["Blattodea", "Blattes et termites", "O", [
                        ["Blattidae", "Blattes", "F", [
                          ["Periplaneta americana", "Blatte américaine", "S"]
                        ]],
                        ["Ectobiidae", "Blattes des bois", "F"],
                        ["Isoptera", "Termites", "CL", [
                          ["Termitidae", "Termitidés", "F", [
                            ["Macrotermes", "Termites (Macrotermes)", "G"]
                          ]]
                        ]]
                      ]],
                      ["Plecoptera", "Plécoptères", "O"],
                      ["Dermaptera", "Perce-oreilles", "O", [
                        ["Forficula auricularia", "Perce-oreille commun", "S"],
                        ["Labidura riparia", "Perce-oreille des plages", "S"]
                      ]],
                      ["Embioptera", "Embioptères", "O"],
                      ["Zoraptera", "Zoraptères", "O"],
                      ["Grylloblattodea", "Grylloblattodes", "O"],
                      ["Mantophasmatodea", "Mantophasmatodées", "O"]
                    ]],
                    ["Paraneoptera", "Paranéoptères", "CL", [
                      ["Psocodea", "Psoques et poux", "O"],
                      ["Hemiptera", "Punaises, cigales et pucerons", "O", [
                        ["Pentatomidae", "Punaises des bois", "F", [
                          ["Palomena prasina", "Punaise verte", "S"],
                          ["Graphosoma italicum", "Punaise arlequin", "S"],
                          ["Halyomorpha halys", "Punaise diabolique", "S"],
                          ["Graphosoma semipunctatum", "Graphosome", "S"]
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
                        ]],
                        ["Gerridae", "Gerris (punaises d'eau)", "F"]
                      ]],
                      ["Thysanoptera", "Thysanoptères", "O"]
                    ]],
                    ["Holometabola", "Holométaboles", "CL", [
                      ["Coleoptera", "Coléoptères", "O", [
                        ["Coccinellidae", "Coccinelles", "F", [
                          ["Coccinella septempunctata", "Coccinelle à sept points", "S"],
                          ["Harmonia axyridis", "Coccinelle asiatique", "S"]
                        ]],
                        ["Carabidae", "Carabes", "F", [
                          ["Carabus auratus", "Carabe doré", "S"],
                          ["Calomera littoralis", "Cicindèle des plages", "S"],
                          ["Cicindela hybrida", "Cicindèle hybride", "S"]
                        ]],
                        ["Cerambycidae", "Longicornes", "F", [
                          ["Rosalia alpina", "Rosalie des Alpes", "S"],
                          ["Cerambyx cerdo", "Grand capricorne", "S"],
                          ["Leptura aurulenta", "Lepture couleur d'or", "S"]
                        ]],
                        ["Lucanidae", "Lucanes", "F", [
                          ["Lucanus cervus", "Lucane cerf-volant", "S"],
                          ["Dorcus parallelipipedus", "Petite biche", "S"]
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
                          ["Leptinotarsa decemlineata", "Doryphore", "S"],
                          ["Timarcha goettingensis", "Petit coléoptère à nez sanglant", "S"]
                        ]],
                        ["Tenebrionidae", "Ténébrions", "F", [
                          ["Tenebrio molitor", "Ver de farine", "S"],
                          ["Pimelia", "Pimélies", "G"]
                        ]],
                        ["Gyrinidae", "Gyrins (tourniquets)", "F"],
                        ["Geotrupidae", "Géotrupes", "F", [
                          ["Anoplotrupes stercorosus", "Géotrupe des bois", "S"]
                        ]]
                      ]],
                      ["Diptera", "Mouches et moustiques", "O", [
                        ["Syrphidae", "Syrphes", "F", [
                          ["Episyrphus balteatus", "Syrphe ceinturé", "S"],
                          ["Volucella zonaria", "Volucelle zonée", "S"]
                        ]],
                        ["Culicidae", "Moustiques", "F", [
                          ["Aedes albopictus", "Moustique tigre", "S"]
                        ]],
                        ["Calliphoridae", "Mouches bleues et vertes", "F", [
                          ["Calliphora vomitoria", "Mouche bleue de la viande", "S"],
                          ["Lucilia caesar", "", "S"]
                        ]],
                        ["Drosophilidae", "Drosophiles", "F", [
                          ["Drosophila melanogaster", "Mouche du vinaigre", "S"]
                        ]],
                        ["Tipulidae", "Tipules", "F"],
                        ["Asilidae", "Asiles", "F", [
                          ["Dasypogon diadema", "Dasypogon diadème", "S"]
                        ]],
                        ["Sarcophagidae", "Sarcophagidés (mouches à damier)", "F", [
                          ["Sarcophaga carnaria", "", "S"]
                        ]]
                      ]],
                      ["Hymenoptera", "Abeilles, guêpes et fourmis", "O", [
                        ["Apidae", "Abeilles et bourdons", "F", [
                          ["Apis mellifera", "Abeille domestique", "S"],
                          ["Bombus terrestris", "Bourdon terrestre", "S"],
                          ["Xylocopa violacea", "Xylocope violet", "S"]
                        ]],
                        ["Vespidae", "Guêpes et frelons", "F", [
                          ["Vespa crabro", "Frelon européen", "S"],
                          ["Vespa velutina", "Frelon asiatique", "S"],
                          ["Polistes dominula", "Poliste gaulois", "S"]
                        ]],
                        ["Formicidae", "Fourmis", "F", [
                          ["Lasius niger", "Fourmi noire des jardins", "S"],
                          ["Messor", "Fourmis moissonneuses", "G", [
                            ["Messor barbarus", "Fourmi moissonneuse", "S"]
                          ]],
                          ["Formica", "Fourmis rousses", "G", [
                            ["Formica rufa", "Fourmi rousse des bois", "S"]
                          ]],
                          ["Oecophylla longinoda", "Fourmi tisserande", "S"]
                        ]],
                        ["Ichneumonidae", "Ichneumons", "F"],
                        ["Sphecidae", "Sphécidés", "F", [
                          ["Podalonia", "Podalonies", "G"],
                          ["Ammophila heydeni", "Ammophile de Heyden", "S"],
                          ["Sceliphron spirifex", "Pélopée tourneur", "S"]
                        ]],
                        ["Mutillidae", "Fourmis de velours", "F", [
                          ["Nemka viduata", "Fourmi de velours", "S"]
                        ]]
                      ]],
                      ["Lepidoptera", "Papillons", "O", [
                        ["Papilionidae", "Papilionidés", "F", [
                          ["Papilio machaon", "Machaon", "S"],
                          ["Iphiclides podalirius", "Flambé", "S"],
                          ["Zerynthia rumina", "Proserpine", "S"],
                          ["Graphium sarpedon", "Voilier bleu", "S"]
                        ]],
                        ["Pieridae", "Piérides", "F", [
                          ["Pieris brassicae", "Piéride du chou", "S"],
                          ["Gonepteryx rhamni", "Citron", "S"],
                          ["Colias crocea", "Souci", "S"]
                        ]],
                        ["Nymphalidae", "Nymphalidés", "F", [
                          ["Vanessa atalanta", "Vulcain", "S"],
                          ["Aglais io", "Paon-du-jour", "S"],
                          ["Danaus plexippus", "Monarque", "S"],
                          ["Argynnis paphia", "Tabac d'Espagne", "S"],
                          ["Danaus genutia", "Monarque indien", "S"]
                        ]],
                        ["Lycaenidae", "Lycènes", "F", [
                          ["Polyommatus icarus", "Azuré commun", "S"]
                        ]],
                        ["Saturniidae", "Saturnies", "F", [
                          ["Saturnia pyri", "Grand paon de nuit", "S"]
                        ]],
                        ["Sphingidae", "Sphinx", "F", [
                          ["Macroglossum stellatarum", "Moro-sphinx", "S"],
                          ["Acherontia atropos", "Sphinx tête de mort", "S"],
                          ["Hyles euphorbiae", "Sphinx de l'euphorbe", "S"]
                        ]],
                        ["Erebidae", "Érébidés", "F", [
                          ["Arctia caja", "Écaille martre", "S"],
                          ["Euproctis chrysorrhoea", "Cul-brun", "S"],
                          ["Catocala electa", "Élue", "S"]
                        ]],
                        ["Cossidae", "Cossidés (cossus)", "F", [
                          ["Cossus cossus", "Cossus gâte-bois", "S"]
                        ]]
                      ]],
                      ["Mecoptera", "Mécoptères", "O", [
                        ["Panorpa communis", "Mouche-scorpion commune", "S"]
                      ]],
                      ["Megaloptera", "Mégaloptères", "O"],
                      ["Neuroptera", "Fourmilions et chrysopes", "O", [
                        ["Myrmeleontidae", "Fourmilions", "F", [
                          ["Myrmeleon formicarius", "Fourmilion commun", "S"]
                        ]],
                        ["Chrysopidae", "Chrysopes", "F", [
                          ["Chrysoperla carnea", "Chrysope verte", "S"]
                        ]]
                      ]],
                      ["Raphidioptera", "Raphidioptères", "O"],
                      ["Siphonaptera", "Puces", "O", [
                        ["Pulex irritans", "Puce de l'homme", "S"]
                      ]],
                      ["Strepsiptera", "Strepsiptères", "O"],
                      ["Trichoptera", "Phryganes", "O"]
                    ]]
                  ]]
                ]]
              ]]
            ]]
          ]]
        ]],
        ["Oligostraca", "Oligostracés", "CL", [
          ["Ostracoda", "Ostracodes", "C"],
          ["Branchiura", "Branchioures", "C"],
          ["Pentastomida", "Pentastomides", "C"],
          ["Mystacocarida", "Mystacocarides", "C"]
        ]],
        ["Multicrustacea", "Multicrustacés", "CL", [
          ["Copepoda", "Copépodes", "C"],
          ["Malacostraca", "Malacostracés", "C", [
            ["Decapoda", "Décapodes", "O", [
              ["Brachyura", "Crabes (brachyoures)", "IO", [
                ["Carcinus maenas", "Crabe vert", "S"],
                ["Ocypode", "Ocypodes", "G"],
                ["Pachygrapsus marmoratus", "Grapse marbré", "S"],
                ["Necora puber", "Étrille", "S"],
                ["Pisa tetraodon", "Pise à quatre dents", "S"],
                ["Grapsus adscensionis", "Grapse atlantique", "S"],
                ["Potamon ibericum", "Crabe bleu de Turquie", "S"]
              ]],
              ["Anomura", "Anomoures (bernard-l'ermite, porcellanes…)", "IO", [
                ["Coenobita", "Cénobites", "G"],
                ["Porcellana platycheles", "Porcellane grise", "S"],
                ["Birgus latro", "Crabe de cocotier", "S"]
              ]],
              ["Caridea", "Crevettes (carides)", "IO", [
                ["Palaemon serratus", "Crevette bouquet", "S"],
                ["Neocaridina davidi", "Crevette Red Cherry", "S"]
              ]],
              ["Astacidea", "Homards et écrevisses", "IO", [
                ["Homarus gammarus", "Homard européen", "S"],
                ["Astacus astacus", "Écrevisse à pattes rouges", "S"]
              ]],
              ["Achelata", "Langoustes", "IO", [
                ["Panulirus longipes", "Langouste diablotin", "S"]
              ]]
            ]],
            ["Isopoda", "Isopodes (cloportes)", "O", [
              ["Porcellio scaber", "Cloporte commun", "S"],
              ["Armadillidium vulgare", "Cloporte rugueux (boule)", "S"],
              ["Armadillidium granulatum", "", "S"],
              ["Armadillo officinalis", "", "S"]
            ]],
            ["Amphipoda", "Amphipodes", "O", [
              ["Gammarus pulex", "Gammare d'eau douce", "S"],
              ["Talitrus saltator", "Puce de mer", "S"]
            ]],
            ["Euphausiacea", "Krills", "O", [
              ["Euphausia superba", "Krill antarctique", "S"]
            ]],
            ["Stomatopoda", "Squilles", "O", [
              ["Odontodactylus scyllarus", "Squille multicolore", "S"]
            ]]
          ]],
          ["Thecostraca", "Thécostracés (balanes et anatifes)", "C", [
            ["Semibalanus balanoides", "Balane commune", "S"]
          ]]
        ]]
      ]]
    ]]
  ]],
  ["Echinodermata", "Échinodermes", "E", [
    ["Asteroidea", "Étoiles de mer", "C", [
      ["Asterias rubens", "Étoile de mer commune", "S"],
      ["Asterina gibbosa", "Astérie bossue", "S"]
    ]],
    ["Echinoidea", "Oursins", "C", [
      ["Paracentrotus lividus", "Oursin violet", "S"],
      ["Psammechinus miliaris", "Oursin vert", "S"],
      ["Echinometra mathaei", "Oursin perforant", "S"],
      ["Diadema setosum", "", "S"],
      ["Diadema savignyi", "", "S"]
    ]],
    ["Holothuroidea", "Holothuries", "C", [
      ["Synapta maculata", "Holothurie-serpent collante brune", "S"]
    ]],
    ["Ophiuroidea", "Ophiures", "C", [
      ["Ophiothrix fragilis", "Ophiure fragile", "S"],
      ["Ophiomastix venosa", "Ophiure veineuse", "S"]
    ]],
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
        ]],
        ["Myliobatiformes", "Raies pastenagues, raies aigles et mantas", "O", [
          ["Myliobatis aquila", "Aigle de mer", "S"],
          ["Taeniura lymma", "Raie pastenague à taches bleues", "S"],
          ["Mobula alfredi", "Raie manta de récif", "S"]
        ]]
      ]],
      ["Actinopterygii", "Poissons osseux", "C", [
        ["Perciformes", "Perciformes", "O", [
          ["Perca fluviatilis", "Perche commune", "S"],
          ["Sparidae", "Sparidés (dorades, sars)", "F", [
            ["Diplodus", "Sars (Diplodus)", "G"]
          ]],
          ["Amphiprion allardi", "Poisson-clown d'Allard", "S"],
          ["Zanclus cornutus", "Zancle cornu", "S"],
          ["Similiparma lurida", "Demoiselle à ailes bleues", "S"],
          ["Thalassoma pavo", "Girelle paon", "S"]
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
        ]],
        ["Blenniiformes", "Blennies", "O", [
          ["Lipophrys pholis", "Blennie mordocet", "S"]
        ]],
        ["Gobiiformes", "Gobies", "O", [
          ["Gobius paganellus", "Gobie Paganel", "S"],
          ["Periophthalmus argentilineatus", "Périophtalme rayé d'argent", "S"]
        ]],
        ["Gadiformes", "Gadiformes (morues, motelles)", "O", [
          ["Ciliata mustela", "Motelle à cinq barbillons", "S"]
        ]],
        ["Gobiesociformes", "Porte-écuelles", "O", [
          ["Lepadogaster purpurea", "Porte-écuelle de Cornouailles", "S"]
        ]],
        ["Scorpaeniformes", "Rascasses et poissons-lions", "O", [
          ["Pterois miles", "Rascasse volante de l'Océan Indien", "S"]
        ]],
        ["Tetraodontiformes", "Poissons-globes et balistes", "O", [
          ["Tetraodontidae", "Poissons-globes", "F"]
        ]]
      ]],
      ["Amphibia", "Amphibiens", "C", [
        ["Anura", "Grenouilles et crapauds", "O", [
          ["Rana temporaria", "Grenouille rousse", "S"],
          ["Bufo bufo", "Crapaud commun", "S"],
          ["Hyla arborea", "Rainette verte", "S"],
          ["Alytes obstetricans", "Alyte accoucheur", "S"],
          ["Pelophylax", "Grenouilles vertes", "G", [
            ["Pelophylax perezi", "Grenouille de Pérez", "S"]
          ]],
          ["Rana dalmatina", "Grenouille agile", "S"],
          ["Bufo spinosus", "Crapaud épineux", "S"],
          ["Discoglossus pictus", "Grenouille peinte méditerranéenne", "S"],
          ["Lithobates catesbeianus", "Grenouille-taureau", "S"],
          ["Rhinella marina", "Crapaud buffle", "S"],
          ["Phrynomantis bifasciatus", "", "S"]
        ]],
        ["Caudata", "Salamandres et tritons", "O", [
          ["Salamandra salamandra", "Salamandre tachetée", "S"],
          ["Triturus cristatus", "Triton crêté", "S"],
          ["Lissotriton helveticus", "Triton palmé", "S"],
          ["Ichthyosaura alpestris", "Triton alpestre", "S"]
        ]],
        ["Gymnophiona", "Cécilies", "O"]
      ]],
      ["Reptilia", "Reptiles", "C", [
        ["Squamata", "Lézards et serpents", "O", [
          ["Lacertidae", "Lézards", "F", [
            ["Lacerta bilineata", "Lézard vert occidental", "S"],
            ["Podarcis muralis", "Lézard des murailles", "S"],
            ["Timon lepidus", "Lézard ocellé", "S"],
            ["Teira dugesii", "Lézard de Madère", "S"],
            ["Darevskia raddei", "", "S"]
          ]],
          ["Colubridae", "Couleuvres", "F", [
            ["Natrix helvetica", "Couleuvre helvétique", "S"],
            ["Elaphe taeniura", "", "S", [
              ["Elaphe taeniura schmackeri", "", "SS"]
            ]],
            ["Natrix maura", "Couleuvre vipérine", "S"],
            ["Natrix astreptophora", "Couleuvre à collier méditerranéenne", "S"],
            ["Rhabdophis tigrinus", "Yamakagashi", "S"]
          ]],
          ["Viperidae", "Vipères", "F", [
            ["Vipera aspis", "Vipère aspic", "S"],
            ["Protobothrops elegans", "Habu de Sakishima", "S"]
          ]],
          ["Chamaeleonidae", "Caméléons", "F", [
            ["Chamaeleo chamaeleon", "Caméléon commun", "S"]
          ]],
          ["Agamidae", "Agames", "F", [
            ["Diploderma polygonatum", "", "S", [
              ["Diploderma polygonatum ishigakiense", "Japalure des Ryukyu", "SS"]
            ]],
            ["Pogona vitticeps", "Agame barbu", "S"]
          ]],
          ["Scincidae", "Scinques", "F", [
            ["Plestiodon finitimus", "", "S"]
          ]],
          ["Elapidae", "Élapidés (cobras, tricots rayés)", "F", [
            ["Laticauda semifasciata", "Tricot rayé asiatique", "S"]
          ]],
          ["Gerrhosauridae", "Gerrhosaures", "F", [
            ["Broadleysaurus major", "", "S"]
          ]],
          ["Gekkonidae", "Geckos", "F", [
            ["Hemidactylus mabouia", "Gecko des maisons", "S"],
            ["Lygodactylus picturatus", "Gecko nain", "S"]
          ]],
          ["Varanidae", "Varans", "F", [
            ["Varanus albigularis", "Varan des steppes", "S"],
            ["Varanus niloticus", "Varan du Nil", "S"]
          ]]
        ]],
        ["Testudines", "Tortues", "O", [
          ["Testudo hermanni", "Tortue d'Hermann", "S"],
          ["Emys orbicularis", "Cistude d'Europe", "S"],
          ["Mauremys reevesii", "Chynémide de Reeves", "S"],
          ["Pelodiscus sinensis", "Trionyx de Chine", "S"],
          ["Cuora flavomarginata", "Tortue boîte à bords jaunes", "S"]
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
          ["Gypaetus barbatus", "Gypaète barbu", "S"],
          ["Spilornis cheela", "Serpentaire bacha", "S", [
            ["Spilornis cheela perplexus", "", "SS"]
          ]],
          ["Milvus migrans", "Milan noir", "S"],
          ["Buteo rufinus", "Buse féroce", "S"],
          ["Ichthyophaga vocifer", "Pygargue vocifère", "S"],
          ["Buteo buteo", "Buse variable", "S"],
          ["Circus aeruginosus", "Busard des roseaux", "S"],
          ["Pandion haliaetus", "Balbuzard pêcheur", "S"],
          ["Aquila rapax", "Aigle ravisseur", "S"]
        ]],
        ["Falconiformes", "Faucons", "O", [
          ["Falco peregrinus", "Faucon pèlerin", "S"],
          ["Falco tinnunculus", "Faucon crécerelle", "S"]
        ]],
        ["Strigiformes", "Rapaces nocturnes", "O", [
          ["Bubo bubo", "Grand-duc d'Europe", "S"],
          ["Strix woodfordii", "Chouette africaine", "S"],
          ["Ninox japonica", "Ninoxe boréale", "S"],
          ["Tyto alba", "Effraie des clochers", "S"],
          ["Asio flammeus", "Hibou des marais", "S"]
        ]],
        ["Passeriformes", "Passereaux", "O", [
          ["Corvidae", "Corvidés (corbeaux, pies, craves)", "F", [
            ["Corvus corax", "Grand corbeau", "S"],
            ["Pica pica", "Pie bavarde", "S"],
            ["Corvus cornix", "Corneille mantelée", "S"],
            ["Pyrrhocorax pyrrhocorax", "Crave à bec rouge", "S"],
            ["Cyanopica cyanus", "Pie-bleue à calotte noire", "S"],
            ["Corvus macrorhynchos", "Corbeau à gros bec", "S"],
            ["Corvus albus", "Corbeau pie", "S"]
          ]],
          ["Turdidae", "Turdidés (grives et merles)", "F", [
            ["Turdus merula", "Merle noir", "S"],
            ["Turdus philomelos", "Grive musicienne", "S"],
            ["Turdus pilaris", "Grive litorne", "S"],
            ["Turdus viscivorus", "Grive draine", "S"]
          ]],
          ["Muscicapidae", "Muscicapidés (rougequeues, rossignols, gobemouches)", "F", [
            ["Erithacus rubecula", "Rougegorge familier", "S"],
            ["Phoenicurus ochruros", "Rougequeue noir", "S"],
            ["Saxicola rubicola", "Tarier pâtre", "S"],
            ["Tarsiger cyanurus", "Rossignol à flancs roux", "S"],
            ["Monticola solitarius", "Monticole merle bleu", "S"],
            ["Cichladusa guttata", "Cichladuse tachetée", "S"],
            ["Luscinia svecica", "Gorgebleue à miroir", "S"]
          ]],
          ["Paridae", "Mésanges", "F", [
            ["Parus major", "Mésange charbonnière", "S"]
          ]],
          ["Passeridae", "Moineaux", "F", [
            ["Passer domesticus", "Moineau domestique", "S"]
          ]],
          ["Fringillidae", "Fringillidés (pinsons, chardonnerets, bouvreuils)", "F", [
            ["Carduelis carduelis", "Chardonneret élégant", "S"],
            ["Pyrrhula murina", "Bouvreuil des Açores", "S"],
            ["Fringilla moreletti", "Pinson des Açores", "S"]
          ]],
          ["Motacillidae", "Bergeronnettes et pipits", "F", [
            ["Motacilla alba", "Bergeronnette grise", "S"]
          ]],
          ["Sturnidae", "Étourneaux", "F", [
            ["Sturnus vulgaris", "Étourneau sansonnet", "S"],
            ["Spodiopsar cineraceus", "Étourneau gris", "S"],
            ["Lamprotornis chalybaeus", "Choucador à oreillons bleus", "S"],
            ["Lamprotornis superbus", "Choucador superbe", "S"]
          ]],
          ["Buphagidae", "Piquebœufs", "F", [
            ["Buphagus erythrorhynchus", "Piquebœuf à bec rouge", "S"],
            ["Buphagus africanus", "Piquebœuf à bec jaune", "S"]
          ]],
          ["Ploceidae", "Tisserins", "F", [
            ["Plocepasser mahali", "Mahali à sourcils blancs", "S"],
            ["Ploceus bicolor", "Tisserin à deux couleurs", "S"]
          ]],
          ["Hirundinidae", "Hirondelles", "F", [
            ["Cecropis abyssinica", "Hirondelle striée", "S"]
          ]],
          ["Laniidae", "Pies-grièches", "F", [
            ["Lanius cabanisi", "Pie-grièche à longue queue", "S"]
          ]],
          ["Cinclidae", "Cincles", "F", [
            ["Cinclus pallasii", "Cincle de Pallas", "S"]
          ]],
          ["Tichodromadidae", "Tichodromes", "F", [
            ["Tichodroma muraria", "Tichodrome échelette", "S"]
          ]],
          ["Nectariniidae", "Souimangas", "F"]
        ]],
        ["Coraciiformes", "Martins-pêcheurs et apparentés", "O", [
          ["Alcedo atthis", "Martin-pêcheur d'Europe", "S"],
          ["Halcyon leucocephala", "Martin-chasseur à tête grise", "S"],
          ["Corythornis cristatus", "Martin-pêcheur huppé", "S"],
          ["Merops apiaster", "Guêpier d'Europe", "S"]
        ]],
        ["Anseriformes", "Canards, oies et cygnes", "O", [
          ["Anas platyrhynchos", "Canard colvert", "S"],
          ["Cygnus olor", "Cygne tuberculé", "S"],
          ["Cygnus cygnus", "Cygne chanteur", "S"],
          ["Branta leucopsis", "Bernache nonnette", "S"],
          ["Bucephala clangula", "Garrot à œil d'or", "S"],
          ["Somateria mollissima", "Eider à duvet", "S"],
          ["Branta canadensis", "Bernache du Canada", "S"],
          ["Branta bernicla", "Bernache cravant", "S"],
          ["Anas crecca", "Sarcelle d'hiver", "S"],
          ["Anas zonorhyncha", "Canard de Chine", "S"],
          ["Mergus serrator", "Harle huppé", "S"],
          ["Histrionicus histrionicus", "Arlequin plongeur", "S"],
          ["Branta ruficollis", "Bernache à cou roux", "S"],
          ["Mergus merganser", "Harle bièvre", "S"],
          ["Netta rufina", "Nette rousse", "S"]
        ]],
        ["Gruiformes", "Grues et râles", "O", [
          ["Grus grus", "Grue cendrée", "S"],
          ["Gallinula chloropus", "Gallinule poule d'eau", "S"],
          ["Fulica atra", "Foulque macroule", "S"],
          ["Amaurornis phoenicurus", "Râle à poitrine blanche", "S"]
        ]],
        ["Ciconiiformes", "Cigognes", "O", [
          ["Ciconia ciconia", "Cigogne blanche", "S"],
          ["Ephippiorhynchus senegalensis", "Jabiru d'Afrique", "S"],
          ["Leptoptilos crumenifer", "Marabout d'Afrique", "S"]
        ]],
        ["Phoenicopteriformes", "Flamants", "O", [
          ["Phoenicopterus roseus", "Flamant rose", "S"],
          ["Phoeniconaias minor", "Flamant nain", "S"]
        ]],
        ["Charadriiformes", "Limicoles et mouettes", "O", [
          ["Himantopus himantopus", "Échasse blanche", "S"],
          ["Haematopus ostralegus", "Huîtrier pie", "S"],
          ["Vanellus vanellus", "Vanneau huppé", "S"],
          ["Numenius arquata", "Courlis cendré", "S"],
          ["Larus schistisagus", "Goéland à manteau ardoisé", "S"],
          ["Cerorhinca monocerata", "Macareux rhinocéros", "S"],
          ["Charadrius hiaticula", "Grand gravelot", "S"],
          ["Charadrius pallidus", "Pluvier élégant", "S"],
          ["Larus michahellis", "Goéland leucophée", "S"],
          ["Sterna hirundo", "Sterne pierregarin", "S"],
          ["Larus armenicus", "Goéland d'Arménie", "S"],
          ["Chlidonias hybrida", "Guifette moustac", "S"]
        ]],
        ["Piciformes", "Pics", "O", [
          ["Dendrocopos major", "Pic épeiche", "S"],
          ["Dryocopus martius", "Pic noir", "S"],
          ["Picus viridis", "Pic vert", "S"],
          ["Yungipicus kizuki", "Pic kisuki", "S"],
          ["Pogoniulus bilineatus", "Barbion à croupion jaune", "S"]
        ]],
        ["Struthioniformes", "Autruches", "O", [
          ["Struthio camelus", "Autruche d'Afrique", "S"]
        ]],
        ["Columbiformes", "Pigeons et tourterelles", "O", [
          ["Streptopelia decaocto", "Tourterelle turque", "S"],
          ["Columba palumbus", "Pigeon ramier", "S"],
          ["Streptopelia orientalis", "Tourterelle orientale", "S"],
          ["Treron formosae", "Colombar de Formose", "S"]
        ]],
        ["Pelecaniformes", "Hérons, ibis et ombrettes", "O", [
          ["Ardea alba", "Grande Aigrette", "S"],
          ["Ardea cinerea", "Héron cendré", "S"],
          ["Egretta garzetta", "Aigrette garzette", "S"],
          ["Plegadis falcinellus", "Ibis falcinelle", "S"],
          ["Egretta sacra", "Aigrette sacrée", "S"],
          ["Ardeola bacchus", "Crabier chinois", "S"],
          ["Ardea intermedia", "Héron intermédiaire", "S"],
          ["Scopus umbretta", "Ombrette africaine", "S"]
        ]],
        ["Suliformes", "Cormorans et fous", "O", [
          ["Phalacrocorax carbo", "Grand cormoran", "S"],
          ["Morus bassanus", "Fou de Bassan", "S"],
          ["Phalacrocorax capillatus", "Cormoran de Temminck", "S"]
        ]],
        ["Gaviiformes", "Plongeons", "O", [
          ["Gavia arctica", "Plongeon arctique", "S"]
        ]],
        ["Psittaciformes", "Perroquets et perruches", "O", [
          ["Psittacula krameri", "Perruche à collier", "S"]
        ]],
        ["Podicipediformes", "Grèbes", "O", [
          ["Tachybaptus ruficollis", "Grèbe castagneux", "S"]
        ]],
        ["Bucerotiformes", "Calaos et huppes", "O", [
          ["Bucorvus leadbeateri", "Bucorve du Sud", "S"],
          ["Lophoceros nasutus", "Calao à bec noir", "S"],
          ["Upupa epops", "Huppe fasciée", "S"]
        ]],
        ["Coliiformes", "Colious", "O", [
          ["Urocolius macrourus", "Coliou huppé", "S"]
        ]],
        ["Otidiformes", "Outardes", "O", [
          ["Ardeotis kori", "Outarde kori", "S"]
        ]],
        ["Procellariiformes", "Pétrels, puffins et fulmars", "O", [
          ["Calonectris borealis", "Puffin cendré", "S"],
          ["Fulmarus glacialis", "Fulmar boréal", "S"]
        ]],
        ["Galliformes", "Perdrix, faisans et poules", "O", [
          ["Alectoris rufa", "Perdrix rouge", "S"]
        ]]
      ]],
      ["Mammalia", "Mammifères", "C", [
        ["Prototheria", "Protothériens", "SC", [
          ["Monotremata", "Monotrèmes", "O", [
            ["Ornithorhynchus anatinus", "Ornithorynque", "S"]
          ]]
        ]],
        ["Theria", "Thériens", "SC", [
          ["Placentalia", "Placentaires", "IC", [
            ["Laurasiatheria", "Laurasiathériens", "SO", [
              ["Carnivora", "Carnivores", "O", [
                ["Felidae", "Félins", "F", [
                  ["Panthera leo", "Lion", "S"],
                  ["Panthera pardus", "Léopard", "S", [
                    ["Panthera pardus saxicolor", "Panthère de Perse", "SS"],
                    ["Panthera pardus pardus", "Léopard d'Afrique", "SS"]
                  ]],
                  ["Acinonyx jubatus", "Guépard", "S"],
                  ["Lynx lynx", "Lynx boréal", "S"],
                  ["Felis silvestris", "Chat sauvage", "S", [
                    ["Felis silvestris catus", "Chat domestique", "SS"]
                  ]],
                  ["Prionailurus bengalensis", "Chat-léopard", "S", [
                    ["Prionailurus bengalensis iriomotensis", "Chat d'Iriomote", "SS"]
                  ]]
                ]],
                ["Canidae", "Canidés", "F", [
                  ["Canis lupus", "Loup gris", "S"],
                  ["Vulpes vulpes", "Renard roux", "S", [
                    ["Vulpes vulpes schrencki", "Renard roux d'Hokkaidō", "SS"]
                  ]],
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
                  ["Lutra lutra", "Loutre d'Europe", "S"],
                  ["Meles anakuma", "Blaireau japonais", "S"],
                  ["Mustela itatsi", "Putois du Japon", "S"]
                ]],
                ["Phocidae", "Phoques", "F", [
                  ["Phoca vitulina", "Phoque veau marin", "S"]
                ]]
              ]],
              ["Artiodactyla", "Artiodactyles", "O", [
                ["Giraffidae", "Girafidés", "F", [
                  ["Giraffa camelopardalis", "Girafe", "S"],
                  ["Giraffa tippelskirchi", "Girafe masaï", "S"]
                ]],
                ["Cervidae", "Cervidés", "F", [
                  ["Cervus elaphus", "Cerf élaphe", "S"],
                  ["Alces alces", "Élan", "S"],
                  ["Cervus nippon", "Cerf sika", "S"],
                  ["Capreolus capreolus", "Chevreuil", "S"]
                ]],
                ["Bovidae", "Bovidés", "F", [
                  ["Capra ibex", "Bouquetin des Alpes", "S"],
                  ["Syncerus caffer", "Buffle d'Afrique", "S", [
                    ["Syncerus caffer caffer", "Buffle du Cap", "SS"]
                  ]],
                  ["Connochaetes taurinus", "Gnou bleu", "S", [
                    ["Connochaetes taurinus johnstoni", "", "SS"]
                  ]],
                  ["Rupicapra rupicapra", "Chamois", "S"],
                  ["Neotragus moschatus", "Antilope musquée", "S"],
                  ["Aepyceros melampus", "Impala", "S"],
                  ["Capra aegagrus", "Chèvre sauvage", "S"]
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
                  ["Equus quagga", "Zèbre de plaine", "S", [
                    ["Equus quagga crawshayi", "Zèbre de Crawshay", "SS"]
                  ]],
                  ["Equus caballus", "Cheval Henson", "S"]
                ]],
                ["Rhinocerotidae", "Rhinocéros", "F", [
                  ["Diceros bicornis", "Rhinocéros noir", "S"]
                ]]
              ]],
              ["Chiroptera", "Chauves-souris", "O", [
                ["Rhinolophidae", "Rhinolophes", "F", [
                  ["Rhinolophus ferrumequinum", "Grand rhinolophe", "S"]
                ]],
                ["Vespertilionidae", "Vespertilionidés", "F", [
                  ["Pipistrellus pipistrellus", "Pipistrelle commune", "S"]
                ]],
                ["Pteropodidae", "Roussettes", "F", [
                  ["Pteropus dasymallus", "Roussette des Ryūkyū", "S"]
                ]]
              ]],
              ["Cetacea", "Cétacés", "CL", [
                ["Delphinidae", "Dauphins", "F", [
                  ["Delphinus delphis", "Dauphin commun", "S"],
                  ["Orcinus orca", "Orque", "S"]
                ]],
                ["Balaenopteridae", "Rorquals", "F", [
                  ["Megaptera novaeangliae", "Baleine à bosse", "S"]
                ]],
                ["Physeteridae", "Cachalots", "F", [
                  ["Physeter macrocephalus", "Grand cachalot", "S"]
                ]]
              ]],
              ["Eulipotyphla", "Hérissons, taupes et musaraignes", "O", [
                ["Erinaceus europaeus", "Hérisson d'Europe", "S"],
                ["Suncus murinus", "Pachyure musquée", "S"]
              ]]
            ]],
            ["Euarchontoglires", "", "SO", [
              ["Primates", "Primates", "O", [
                ["Cercopithecidae", "Singes de l'Ancien Monde", "F", [
                  ["Macaca fuscata", "Macaque japonais", "S"],
                  ["Papio cynocephalus", "Babouin cynocéphale (babouin jaune)", "S"],
                  ["Chlorocebus pygerythrus", "Vervet", "S"],
                  ["Cercopithecus mitis", "Singe bleu", "S"],
                  ["Piliocolobus kirkii", "Colobe roux de Zanzibar", "S"]
                ]],
                ["Hominidae", "Grands singes", "F", [
                  ["Pan troglodytes", "Chimpanzé commun", "S"]
                ]],
                ["Cebidae", "Singes d'Amérique (singes-écureuils, capucins)", "F", [
                  ["Saimiri sciureus", "Singe-écureuil commun", "S"]
                ]],
                ["Galagidae", "Galagidés", "F", [
                  ["Galago", "Galagos", "G"]
                ]]
              ]],
              ["Rodentia", "Rongeurs", "O", [
                ["Sciuridae", "Écureuils", "F", [
                  ["Sciurus vulgaris", "Écureuil roux", "S"],
                  ["Sciurus carolinensis", "Écureuil gris", "S"],
                  ["Marmota marmota", "Marmotte des Alpes", "S"]
                ]],
                ["Castoridae", "Castors", "F", [
                  ["Castor fiber", "Castor d'Eurasie", "S"]
                ]],
                ["Muridae", "Souris, rats et mulots", "F", [
                  ["Apodemus sylvaticus", "Mulot sylvestre", "S"]
                ]],
                ["Cricetidae", "Campagnols, rats musqués et hamsters", "F", [
                  ["Ondatra zibethicus", "Rat musqué", "S"],
                  ["Myodes glareolus", "Campagnol roussâtre", "S"]
                ]],
                ["Echimyidae", "Ragondins et rats épineux", "F", [
                  ["Myocastor coypus", "Ragondin", "S"]
                ]]
              ]],
              ["Lagomorpha", "Lagomorphes (lièvres et lapins)", "O", [
                ["Oryctolagus cuniculus", "Lapin de garenne", "S"],
                ["Lepus europaeus", "Lièvre d'Europe", "S"]
              ]]
            ]],
            ["Afrotheria", "Afrothériens", "SO", [
              ["Proboscidea", "Proboscidiens", "O", [
                ["Elephantidae", "Éléphants", "F", [
                  ["Loxodonta africana", "Éléphant de savane d'Afrique", "S"]
                ]]
              ]],
              ["Hyracoidea", "Damans", "O", [
                ["Procavia capensis", "Daman du Cap", "S"]
              ]],
              ["Macroscelidea", "Macroscélides (sengis)", "O", [
                ["Rhynchocyon petersi", "Macroscélide de Peters", "S"]
              ]]
            ]],
            ["Xenarthra", "Xénarthres", "SO"]
          ]],
          ["Marsupialia", "Marsupiaux", "IC"]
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
