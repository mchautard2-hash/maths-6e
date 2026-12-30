// =====================================================================
//  CONFIGURATION DES CHAPITRES DE 5e — c'est le seul fichier à modifier
//  pour ajouter un chapitre. Un chapitre sans « cours » affiche
//  « Pas encore disponible ». Chapitres 1 à 8 : noms des dossiers du Drive ; 9 à 17 : progression.
//  Liens Drive : https://drive.google.com/file/d/IDENTIFIANT/view
// =====================================================================
const drive = id => `https://drive.google.com/file/d/${id}/view`;
const CHAPITRES = [
  { n: 1, titre: 'Nombres relatifs', theme: 'nombres', cours: drive('12RjKkPzkl-rgh6JbduHrQa-SdQv0BzRI'), corrige: 'pdf/ch1_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('15RHMVSFq1l3OoMlPB3DVX4KSZalBYWvj')], ['Exercices : nombres relatifs', drive('1oWCqKpFIegmq9170JJ-4DTOgYaqkWl-X')]] },
  { n: 2, titre: 'Triangles : rappels et tracés', theme: 'geo', cours: drive('1ZJnxbE3nGv5f-VtpiGqZDnR1rthiz8ND'), corrige: 'pdf/ch2_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1r-1XUNge-9RZJfZcu-LyJj0vo9GigaG1')]] },
  { n: 3, titre: 'Priorités', theme: 'nombres', cours: drive('1MsLjxrhclicWSQvSbXGF_VtuPeoUyxZU'),
    fiches: [['Fiche d’exercices', drive('1He51XaZ630sMS-8lFF_cJVRyi6_juz0w')]] },
  { n: 4, titre: 'Symétrie centrale', theme: 'geo', cours: drive('1_bIQnZNKl1naPUMkz_0vXC6oRx_zYT8u'),
    fiches: [['Fiche d’exercices', drive('1AlyBg4SK8yBspApMGggCYooGTvXyCthw')], ['Rappel : la symétrie axiale', drive('1OejSYzpJKHOzWgHW6BSeh9Tl7gl3UKbF')], ['Révision : symétrie axiale', drive('1Msk1m-RE6GEJcKTEGaVQXsvXy8ZkFsR4')], ['Approfondissement : symétries', drive('1EXnGmJwegN8Pn_6IeSWc4uVqdO6CKFxg')]] },
  { n: 5, titre: 'Arithmétique', theme: 'nombres', cours: drive('1oQFMzP4EMavnr5gwt3zItC_SefXGpy_m'), corrige: 'pdf/ch5_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1Qqrc_2AtOZMMZKFrNSo19brEUpZkgy4u')], ['Jeu « J’ai… Qui a… ? » : divisibilité', drive('1yA1vPg0itweQ8qAdbvgnpFPAmNs2P0OI')]] },
  { n: 6, titre: 'Inégalité triangulaire et angles d’un triangle', theme: 'geo', cours: drive('1OTi18n_Th-nZaBUQDpb2fTjC9Ojzztzy'), corrige: 'pdf/ch6_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1PVWo3xSGYR_JTcgSPGCdRHgdiMoYAd-q')]] },
  { n: 7, titre: 'Les fractions', theme: 'nombres', cours: drive('1MY3emoH2vtXcxmvA5TnXD6-Ddf2h-4XC'), corrige: 'pdf/ch7_cours_corrige.pdf',
    fiches: [['Fiche d’exercices', drive('1N1-AKHIPSsUcnQb1Ba_cyxCP2EGzTWKb')]] },
  { n: 8, titre: 'Parallélogrammes', theme: 'geo' },
  { n: 9, titre: 'Sommes de nombres relatifs', theme: 'nombres' },
  { n: 10, titre: 'Droites remarquables du triangle', theme: 'geo' },
  { n: 11, titre: 'Calcul littéral', theme: 'nombres' },
  { n: 12, titre: 'Les fractions (suite)', theme: 'nombres' },
  { n: 13, titre: 'Aires', theme: 'geo' },
  { n: 14, titre: 'Proportionnalité', theme: 'fonctions' },
  { n: 15, titre: 'Solides et volumes', theme: 'geo' },
  { n: 16, titre: 'Statistiques', theme: 'donnees' },
  { n: 17, titre: 'Probabilités', theme: 'donnees' },
];
