// =====================================================================
//  CONFIGURATION DES CHAPITRES — c'est le seul fichier à modifier pour
//  ajouter un chapitre. Un chapitre sans « cours » affiche
//  « Pas encore disponible ».
//  Liens Drive : https://drive.google.com/file/d/IDENTIFIANT/view
// =====================================================================
const DRIVE_RACINE = 'https://drive.google.com/drive/folders/1WK80lztge6tLh9h1Tw2Sjov0fXwOJ2ZD';
const drive = id => `https://drive.google.com/file/d/${id}/view`;
const CHAPITRES = [
  { n: 1, titre: 'Nombres entiers', theme: 'nombres',
    cours: drive('1VCyB56jU_npbpgsWoqb1Tn22PDqah0nw'), coursNom: 'Carte mentale (cours)',
    fiches: [['Fiche d’exercices (2 pages)', drive('1b1zTBQPPmxt9_5l6-di34Z886YmB_woY')]], supp: 'pdf/ch1_exercices_supp.pdf', evaluation: 'pdf/ch1_controle_blanc.pdf' },
  { n: 2, titre: 'Opérations sur les nombres entiers', theme: 'nombres',
    cours: drive('1KbJ8EwaakJ-zwFUiBL1eEQmyK151VGmA'), corrige: 'pdf/ch2_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1G5283J8PThvSCcWs-ln8lvQ4eFVzfWNm')]], supp: 'pdf/ch2_exercices_supp.pdf', evaluation: 'pdf/ch2_controle_blanc.pdf' },
  { n: 3, titre: 'Éléments de géométrie', theme: 'geo',
    cours: drive('1DppOTg6J1IYDXXhcg_fHPUGC9iz72erN'), corrige: 'pdf/ch3_cours_corrige.pdf',
    fiches: [['Programme de construction 1 : le bateau', drive('18pP6T3jXnEVkf8Ti0i5ZVwLrlweAm48Z')], ['Programme de construction 2 : Superman', drive('1qBaYERHQ8MhrLDmyaP267q3Xf4847Vwl')], ['Programme de construction 3 : Spiderman', drive('1-sLx5oxWqr7miGBBPzRUkBVOYOnvIXzB')]], supp: 'pdf/ch3_exercices_supp.pdf', evaluation: 'pdf/ch3_controle_blanc.pdf' },
  { n: 4, titre: 'Division euclidienne', theme: 'nombres',
    cours: drive('15CAqz6trprNSAinuewa0-vGMXZwCzUcZ'), corrige: 'pdf/ch4_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1OyIpJuQiukXH6vm6aUoZEaQVJexm3J6M')]], supp: 'pdf/ch4_exercices_supp.pdf', evaluation: 'pdf/ch4_controle_blanc.pdf' },
  { n: 5, titre: 'Droites perpendiculaires et droites parallèles', theme: 'geo',
    cours: drive('1zdBpTfzGLIWSX4sLkeZrSujqRKiSX8VP'), corrige: 'pdf/ch5_cours_corrige.pdf',
    fiches: [['Fiche de remédiation', drive('1uD5fb7FRflJgOWxE0NMvmWQhHYoTThAX')]], supp: 'pdf/ch5_exercices_supp.pdf', evaluation: 'pdf/ch5_controle_blanc.pdf' },
  { n: 6, titre: 'Fractions décimales et nombres décimaux', theme: 'nombres',
    cours: drive('1H3HuJOlb2eeE0lr35folHZJUzUeZ3JaZ'), corrige: 'pdf/ch6_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1Log_LAZtwBV3JN1E3CGIChwTmHh6-NRH')]], supp: 'pdf/ch6_exercices_supp.pdf', evaluation: 'pdf/ch6_controle_blanc.pdf' },
  { n: 7, titre: 'Cercle, polygones et triangles', theme: 'geo',
    cours: drive('1o72iSQfKn482YWhPsksuy95D52OH68d5'), corrige: 'pdf/ch7_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1UFEdoAezmUVki3tuwbFDIv0Fcg8u4BZc')]], supp: 'pdf/ch7_exercices_supp.pdf', evaluation: 'pdf/ch7_controle_blanc.pdf' },
  { n: 8, titre: 'Opérations sur les nombres décimaux', theme: 'nombres',
    cours: drive('1p6TwI2qE6yE36pHPm6UY1oikGStUZ5mM'), corrige: 'pdf/ch8_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('167yzr85kdRSmDWm9Id23L4CenCyb72ld')]], supp: 'pdf/ch8_exercices_supp.pdf', evaluation: 'pdf/ch8_controle_blanc.pdf' },
  { n: 9, titre: 'Propriétés des droites, médiatrice, distance', theme: 'geo',
    cours: drive('1eRm0m7WFez9NYpvDZaHVqaFTiw-iweyj'), corrige: 'pdf/ch9_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1h6sGLDridmJrFoAslZkJ4rB-qn5zoFG_')]], supp: 'pdf/ch9_exercices_supp.pdf', evaluation: 'pdf/ch9_controle_blanc.pdf' },
  { n: 10, titre: 'Fractions', theme: 'nombres' },
  { n: 11, titre: 'Angles', theme: 'geo' },
  { n: 12, titre: 'Organisation et gestion de données', theme: 'donnees' },
  { n: 13, titre: 'Symétrie axiale', theme: 'geo' },
  { n: 14, titre: 'Proportionnalité', theme: 'nombres' },
  { n: 15, titre: 'Longueurs et périmètres', theme: 'grandeurs' },
  { n: 16, titre: 'Pourcentages', theme: 'nombres' },
  { n: 17, titre: 'Quadrilatères', theme: 'geo' },
  { n: 18, titre: 'Aires', theme: 'grandeurs' },
  { n: 19, titre: 'Probabilités', theme: 'donnees' },
  { n: 20, titre: 'Les solides', theme: 'geo' },
];
