const EXTRA=[
 {
  "id": 6,
  "title": "Le sceau du château",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   "..luy.",
   "...h.y",
   ".c..yy",
   ".ccu.h",
   "......",
   "t..ho."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    1.5,
    3.92,
    "GALERIE"
   ],
   [
    4.5,
    3.92,
    "JARDIN"
   ],
   [
    1.5,
    5.92,
    "RÉSERVE"
   ],
   [
    4.5,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "k",
    "rules": {
     "col": 3
    },
    "clue": "Colonne 3."
   },
   {
    "id": "B",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Au nord de Oriane. À cheval."
   },
   {
    "id": "C",
    "name": "Pierre",
    "status": "k",
    "rules": {},
    "clue": "Au nord de Gaspard."
   },
   {
    "id": "D",
    "name": "Éloi",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Oriane",
    "status": "k",
    "rules": {
     "on": "h",
     "zone": "B"
    },
    "clue": "À cheval. Lieu : Jardin."
   },
   {
    "id": "V",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "col": 1
    },
    "clue": "Victime, seule avec le meurtrier. Colonne 1."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "B",
    "type": "north"
   },
   {
    "a": "B",
    "b": "E",
    "type": "north"
   }
  ]
 },
 {
  "id": 7,
  "title": "La lettre du château",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCCDDD",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   "....yh",
   "lhccu.",
   "..l..u",
   ".t....",
   "rrhr..",
   "cr.o.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "SALON"
   ],
   [
    5,
    2.92,
    "PARC"
   ],
   [
    1.5,
    5.92,
    "CUISINE"
   ],
   [
    4.5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Gaspard",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Simon",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Tristan",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "zone": "A"
    },
    "clue": "Victime, seule avec le meurtrier. Lieu : Salon. Au sud de Gaspard."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "C",
    "type": "south"
   }
  ]
 },
 {
  "id": 8,
  "title": "Le masque du château",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "...cy.",
   "c..c..",
   "r.r.r.",
   "....ch",
   ".r....",
   "...chr"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    1.92,
    "GALERIE"
   ],
   [
    5,
    1.92,
    "COUR"
   ],
   [
    2,
    5.92,
    "CUISINE"
   ],
   [
    5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "on": "c",
     "zone": "A"
    },
    "clue": "Dans un fauteuil. Lieu : Galerie."
   },
   {
    "id": "B",
    "name": "Yseult",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Basile",
    "status": "p",
    "rules": {
     "on": "c",
     "zone": "C"
    },
    "clue": "Dans un fauteuil. Lieu : Cuisine."
   },
   {
    "id": "D",
    "name": "Lison",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Basile."
   },
   {
    "id": "E",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Isabeau",
    "status": "k",
    "rules": {
     "row": 5
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 5."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "C",
    "type": "east"
   }
  ]
 },
 {
  "id": 9,
  "title": "Le fantôme du château",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "lclcyy",
   ".cl...",
   "clc.y.",
   ".cc.y.",
   "rror..",
   ".r.hr."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Grange",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2,
    3.92,
    "CHAMBRE"
   ],
   [
    5,
    3.92,
    "PARC"
   ],
   [
    1,
    5.92,
    "RÉSERVE"
   ],
   [
    4,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Simon",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "À l’ouest de Éloi. Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Éloi",
    "status": "k",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4."
   },
   {
    "id": "C",
    "name": "Noé",
    "status": "n",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2. À l’ouest de Ursule."
   },
   {
    "id": "D",
    "name": "Jonas",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Éloi."
   },
   {
    "id": "E",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil. Au sud de Simon."
   },
   {
    "id": "V",
    "name": "Basile",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Au nord de Jonas."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "B",
    "type": "west"
   },
   {
    "a": "D",
    "b": "B",
    "type": "east"
   },
   {
    "a": "V",
    "b": "D",
    "type": "north"
   },
   {
    "a": "C",
    "b": "E",
    "type": "west"
   },
   {
    "a": "E",
    "b": "A",
    "type": "south"
   }
  ]
 },
 {
  "id": 10,
  "title": "Le secret du château",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   ".c..c.",
   ".h.cyy",
   "......",
   "c.r.h.",
   ".....h",
   ".r..r."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cellier",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "CHAMBRE"
   ],
   [
    5,
    2.92,
    "JARDIN"
   ],
   [
    2,
    5.92,
    "CELLIER"
   ],
   [
    5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Flore",
    "status": "n",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "C",
    "name": "Basile",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Jonas",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Domitille",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Adèle",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. À l’ouest de Domitille."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "E",
    "type": "west"
   }
  ]
 },
 {
  "id": 11,
  "title": "La bague du château",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   "..y..y",
   ".l.h.y",
   ".cu.y.",
   ".ly..y",
   "trc..h",
   ".trhh."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1,
    3.92,
    "CHAMBRE"
   ],
   [
    4,
    3.92,
    "COUR"
   ],
   [
    1.5,
    5.92,
    "CELLIER"
   ],
   [
    4.5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Lison",
    "status": "n",
    "rules": {},
    "clue": "Au nord de Victoire."
   },
   {
    "id": "B",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "zone": "B"
    },
    "clue": "Lieu : Cour."
   },
   {
    "id": "C",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "Au nord de Quentin."
   },
   {
    "id": "D",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cellier."
   },
   {
    "id": "E",
    "name": "Victoire",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "B",
    "type": "north"
   },
   {
    "a": "A",
    "b": "E",
    "type": "north"
   }
  ]
 },
 {
  "id": 12,
  "title": "Le serment du château",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   "..c...",
   "....c.",
   "..ly..",
   "..c..u",
   "rt..h.",
   ".....r"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cuisine",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1.5,
    3.92,
    "CHAMBRE"
   ],
   [
    4.5,
    3.92,
    "COUR"
   ],
   [
    1.5,
    5.92,
    "CUISINE"
   ],
   [
    4.5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "row": 6,
     "zone": "C"
    },
    "clue": "Ligne 6. Lieu : Cuisine."
   },
   {
    "id": "C",
    "name": "Rose",
    "status": "k",
    "rules": {
     "col": 1,
     "row": 3
    },
    "clue": "Colonne 1. Ligne 3."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Victoire."
   },
   {
    "id": "E",
    "name": "Basile",
    "status": "n",
    "rules": {
     "col": 2
    },
    "clue": "Colonne 2."
   },
   {
    "id": "V",
    "name": "Victoire",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "V",
    "type": "west"
   }
  ]
 },
 {
  "id": 13,
  "title": "La disparition du château",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   ".ch...",
   ".lc..y",
   ".rtc..",
   "rtrt..",
   "rr..rc",
   ".h.r.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "SALON"
   ],
   [
    4.5,
    1.92,
    "JARDIN"
   ],
   [
    2,
    5.92,
    "RÉSERVE"
   ],
   [
    5,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Flore",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Grange. À l’ouest de Adèle."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Adèle",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Gaspard",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "D",
    "type": "west"
   }
  ]
 },
 {
  "id": 14,
  "title": "Le témoin du château",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "l.hy.u",
   "c.yy..",
   "...u..",
   ".c..yy",
   "t.....",
   "h..ror"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Remise",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1,
    3.92,
    "SALON"
   ],
   [
    4,
    3.92,
    "COUR"
   ],
   [
    1,
    5.92,
    "CUISINE"
   ],
   [
    4,
    5.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Flore",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5."
   },
   {
    "id": "C",
    "name": "Noé",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Flore."
   },
   {
    "id": "V",
    "name": "Éloi",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "A",
    "type": "north"
   }
  ]
 },
 {
  "id": 15,
  "title": "La dernière nuit du château",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "c...yy",
   "cc....",
   "cl.huy",
   ".r....",
   "r..rr.",
   "hrrt.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    1,
    2.92,
    "CHAMBRE"
   ],
   [
    4,
    2.92,
    "COUR"
   ],
   [
    2,
    5.92,
    "RÉSERVE"
   ],
   [
    5,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Martin",
    "status": "p",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5."
   },
   {
    "id": "B",
    "name": "Domitille",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au sud de Gaspard."
   },
   {
    "id": "D",
    "name": "Noé",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Gaspard",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "zone": "C",
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. Lieu : Réserve. À cheval."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "E",
    "type": "south"
   }
  ]
 },
 {
  "id": 16,
  "title": "Le messager du château",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "..y.yu",
   ".c.y..",
   "lcu...",
   "..ho.r",
   "r..hhr",
   "h....."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1,
    2.92,
    "SALON"
   ],
   [
    4,
    2.92,
    "PARC"
   ],
   [
    1,
    5.92,
    "CUISINE"
   ],
   [
    4,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Basile",
    "status": "p",
    "rules": {
     "zone": "D",
     "on": "h"
    },
    "clue": "Lieu : Écurie. À l’ouest de Simon. À cheval."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "k",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4. Au nord de Éloi."
   },
   {
    "id": "C",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "zone": "A"
    },
    "clue": "Lieu : Salon."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "k",
    "rules": {},
    "clue": "Au nord de Simon."
   },
   {
    "id": "E",
    "name": "Oriane",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Éloi",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "B",
    "type": "west"
   },
   {
    "a": "D",
    "b": "B",
    "type": "north"
   },
   {
    "a": "B",
    "b": "V",
    "type": "north"
   }
  ]
 },
 {
  "id": 17,
  "title": "La clef du château",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   ".cl..u",
   "..c.y.",
   "..lcyc",
   "r.hhho",
   ".rhh.h",
   "..h..."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "GALERIE"
   ],
   [
    5,
    2.92,
    "PARC"
   ],
   [
    1,
    5.92,
    "RÉSERVE"
   ],
   [
    4,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Éloi",
    "status": "n",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "row": 5,
     "on": "h"
    },
    "clue": "Ligne 5. À cheval."
   },
   {
    "id": "C",
    "name": "Pierre",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Clovis",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Jonas",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Gaspard",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": []
 },
 {
  "id": 18,
  "title": "La malédiction du château",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "c.l...",
   "c.c...",
   "..hr.o",
   "rrr.cr",
   "rcrro.",
   "..rrr."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#eacda9"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "SALON"
   ],
   [
    4.5,
    1.92,
    "JARDIN"
   ],
   [
    2,
    5.92,
    "RÉSERVE"
   ],
   [
    5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Isabeau",
    "status": "k",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "D",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "zone": "C",
     "on": "c"
    },
    "clue": "Lieu : Réserve. Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Ursule",
    "status": "k",
    "rules": {},
    "clue": "Au sud de Simon."
   },
   {
    "id": "V",
    "name": "Martin",
    "status": "k",
    "rules": {
     "row": 1
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 1. À l’est de Ursule."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "B",
    "type": "south"
   },
   {
    "a": "V",
    "b": "E",
    "type": "east"
   }
  ]
 },
 {
  "id": 19,
  "title": "Le silence du château",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "cclu..",
   "..chy.",
   "clh..u",
   "....y.",
   "t...r.",
   ".c..r."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cuisine",
    "color": "#eacda9"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1.5,
    3.92,
    "SALON"
   ],
   [
    4.5,
    3.92,
    "COUR"
   ],
   [
    2,
    5.92,
    "CUISINE"
   ],
   [
    5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Isabeau",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Basile",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Clovis",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Héloïse",
    "status": "k",
    "rules": {
     "zone": "B",
     "on": "h"
    },
    "clue": "Lieu : Cour. À cheval."
   },
   {
    "id": "V",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval. Au nord de Clovis."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "D",
    "type": "north"
   }
  ]
 },
 {
  "id": 20,
  "title": "Le trésor du château",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "l.c...",
   "c.y...",
   "lc....",
   "r.o..r",
   "......",
   ".t...c"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Grange",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1,
    2.92,
    "GALERIE"
   ],
   [
    4,
    2.92,
    "JARDIN"
   ],
   [
    1,
    5.92,
    "CUISINE"
   ],
   [
    4,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Adèle",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5. À l’ouest de Adèle."
   },
   {
    "id": "C",
    "name": "Victoire",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Yseult",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "À l’ouest de Simon. Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Gaspard",
    "status": "p",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5."
   },
   {
    "id": "V",
    "name": "Basile",
    "status": "k",
    "rules": {
     "row": 3
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 3."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "A",
    "type": "west"
   },
   {
    "a": "D",
    "b": "B",
    "type": "west"
   }
  ]
 },
 {
  "id": 21,
  "title": "Le sceau de la commanderie",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "CCCDDD",
   "CCCDDD",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   "..c.uc",
   "cc.yy.",
   "r.t..r",
   "trh.o.",
   ".r...r",
   "h..or."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cellier",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "CHAMBRE"
   ],
   [
    4.5,
    1.92,
    "COUR"
   ],
   [
    1.5,
    5.92,
    "CELLIER"
   ],
   [
    4.5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Éloi",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cellier. Au nord de Domitille."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Rose",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "col": 5
    },
    "clue": "Victime, seule avec le meurtrier. Colonne 5. Au nord de Domitille."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "D",
    "type": "north"
   },
   {
    "a": "V",
    "b": "D",
    "type": "north"
   }
  ]
 },
 {
  "id": 22,
  "title": "La lettre de la commanderie",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCCCDD",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "c.c...",
   ".....y",
   "..c...",
   ".trt..",
   "r.....",
   ".c...."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cuisine",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "CHAMBRE"
   ],
   [
    5,
    2.92,
    "COUR"
   ],
   [
    2,
    5.92,
    "CUISINE"
   ],
   [
    5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Lison",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Jonas",
    "status": "n",
    "rules": {
     "row": 2,
     "col": 3
    },
    "clue": "Ligne 2. Colonne 3."
   },
   {
    "id": "C",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "Au sud de Rose."
   },
   {
    "id": "D",
    "name": "Rose",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Victoire",
    "status": "n",
    "rules": {},
    "clue": "À l’est de Basile."
   },
   {
    "id": "V",
    "name": "Flore",
    "status": "k",
    "rules": {
     "col": 5
    },
    "clue": "Victime, seule avec le meurtrier. Colonne 5. Au nord de Rose."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "D",
    "type": "north"
   },
   {
    "a": "E",
    "b": "C",
    "type": "east"
   },
   {
    "a": "C",
    "b": "D",
    "type": "south"
   }
  ]
 },
 {
  "id": 23,
  "title": "Le masque de la commanderie",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "......",
   "l..h.y",
   "cc..yh",
   "..uy..",
   "rr.r.o",
   ".rrt.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#eacda9"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1,
    3.92,
    "CHAMBRE"
   ],
   [
    4,
    3.92,
    "COUR"
   ],
   [
    2,
    5.92,
    "RÉSERVE"
   ],
   [
    5,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Quentin",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Noé",
    "status": "k",
    "rules": {
     "zone": "B"
    },
    "clue": "Lieu : Cour."
   },
   {
    "id": "C",
    "name": "Isabeau",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Lison",
    "status": "n",
    "rules": {},
    "clue": "Au nord de Noé."
   },
   {
    "id": "E",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. À l’est de Isabeau."
   },
   {
    "id": "V",
    "name": "Tristan",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. À l’ouest de Quentin."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "A",
    "type": "west"
   },
   {
    "a": "E",
    "b": "C",
    "type": "east"
   },
   {
    "a": "D",
    "b": "B",
    "type": "north"
   }
  ]
 },
 {
  "id": 24,
  "title": "Le fantôme de la commanderie",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCCCDD",
   "CCCCDD"
  ],
  "objects": [
   "c.lchu",
   "lc.c..",
   "h..cy.",
   "c.....",
   ".r....",
   "..t..."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    2,
    3.92,
    "GALERIE"
   ],
   [
    5,
    3.92,
    "JARDIN"
   ],
   [
    2,
    5.92,
    "CUISINE"
   ],
   [
    5,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4."
   },
   {
    "id": "B",
    "name": "Victoire",
    "status": "p",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "C",
    "name": "Noé",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Isabeau",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Yseult",
    "status": "p",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5."
   },
   {
    "id": "V",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": []
 },
 {
  "id": 25,
  "title": "Le secret de la commanderie",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "chc..y",
   "clc..c",
   "..lcu.",
   "......",
   "c....o",
   "t..rhr"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "CHAMBRE"
   ],
   [
    4.5,
    2.92,
    "COUR"
   ],
   [
    1,
    5.92,
    "CELLIER"
   ],
   [
    4,
    5.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Adèle",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "row": 3,
     "on": "c"
    },
    "clue": "Ligne 3. À l’est de Quentin. Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "row": 6
    },
    "clue": "Ligne 6."
   },
   {
    "id": "V",
    "name": "Éloi",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "E",
    "type": "east"
   }
  ]
 },
 {
  "id": 26,
  "title": "La bague de la commanderie",
  "rooms": [
   "AABBBB",
   "AABBBB",
   "CCCDDD",
   "CCCDDD",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   ".l...y",
   "...uy.",
   ".r.oh.",
   "..rh.h",
   "tt.h..",
   "..h.h."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1,
    1.92,
    "SALON"
   ],
   [
    4,
    1.92,
    "COUR"
   ],
   [
    1.5,
    5.92,
    "RÉSERVE"
   ],
   [
    4.5,
    5.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Éloi",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. À l’est de Quentin."
   },
   {
    "id": "B",
    "name": "Martin",
    "status": "k",
    "rules": {
     "col": 1
    },
    "clue": "Colonne 1."
   },
   {
    "id": "C",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "Au nord de Isabeau. À cheval."
   },
   {
    "id": "D",
    "name": "Basile",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Isabeau",
    "status": "p",
    "rules": {
     "zone": "D",
     "on": "h"
    },
    "clue": "Lieu : Remise. À cheval."
   },
   {
    "id": "V",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Au sud de Martin."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "B",
    "type": "south"
   },
   {
    "a": "C",
    "b": "E",
    "type": "north"
   },
   {
    "a": "A",
    "b": "C",
    "type": "east"
   }
  ]
 },
 {
  "id": 27,
  "title": "Le serment de la commanderie",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "hl.c.y",
   "c.lc..",
   "c...yu",
   "tr....",
   "...r.o",
   ".h.h.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "SALON"
   ],
   [
    5,
    2.92,
    "JARDIN"
   ],
   [
    1,
    5.92,
    "RÉSERVE"
   ],
   [
    4,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Flore",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Réserve."
   },
   {
    "id": "C",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5."
   },
   {
    "id": "D",
    "name": "Martin",
    "status": "k",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5."
   },
   {
    "id": "E",
    "name": "Isabeau",
    "status": "p",
    "rules": {},
    "clue": "Au nord de Quentin."
   },
   {
    "id": "V",
    "name": "Gaspard",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "C",
    "type": "north"
   }
  ]
 },
 {
  "id": 28,
  "title": "La disparition de la commanderie",
  "rooms": [
   "AAAABB",
   "AAAABB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "...c.y",
   ".cc.uh",
   "..h..h",
   "...roo",
   ".t....",
   "r.horh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#b6d6c1"
   },
   "C": {
    "name": "Cuisine",
    "color": "#eacda9"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    1.92,
    "GALERIE"
   ],
   [
    5,
    1.92,
    "JARDIN"
   ],
   [
    1,
    5.92,
    "CUISINE"
   ],
   [
    4,
    5.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "k",
    "rules": {
     "col": 2
    },
    "clue": "Colonne 2."
   },
   {
    "id": "B",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4. Au nord de Simon."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "k",
    "rules": {},
    "clue": "Au sud de Rose."
   },
   {
    "id": "D",
    "name": "Flore",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "p",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4. À l’ouest de Yseult."
   },
   {
    "id": "V",
    "name": "Rose",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "E",
    "type": "north"
   },
   {
    "a": "C",
    "b": "V",
    "type": "south"
   },
   {
    "a": "E",
    "b": "C",
    "type": "west"
   }
  ]
 },
 {
  "id": 29,
  "title": "Le témoin de la commanderie",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "CCDDDD",
   "CCDDDD",
   "CCDDDD"
  ],
  "objects": [
   "cc..h.",
   "..c..c",
   "l..cyy",
   ".t..h.",
   "rth.or",
   "thh..."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "GALERIE"
   ],
   [
    4.5,
    2.92,
    "JARDIN"
   ],
   [
    1,
    5.92,
    "CUISINE"
   ],
   [
    4,
    5.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Écurie."
   },
   {
    "id": "C",
    "name": "Flore",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "À l’ouest de Rose. Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Tristan",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Victoire."
   },
   {
    "id": "E",
    "name": "Victoire",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Martin",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "A",
    "type": "west"
   },
   {
    "a": "D",
    "b": "E",
    "type": "east"
   }
  ]
 },
 {
  "id": 30,
  "title": "La dernière nuit de la commanderie",
  "rooms": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "CCCDDD",
   "CCCDDD"
  ],
  "objects": [
   "c....y",
   "cllc..",
   ".l..h.",
   ".l.y..",
   "h.r...",
   "...ho."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Remise",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1.5,
    3.92,
    "CHAMBRE"
   ],
   [
    4.5,
    3.92,
    "COUR"
   ],
   [
    1.5,
    5.92,
    "RÉSERVE"
   ],
   [
    4.5,
    5.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Héloïse",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Victoire",
    "status": "k",
    "rules": {
     "zone": "C",
     "on": "h"
    },
    "clue": "Lieu : Réserve. À cheval."
   },
   {
    "id": "C",
    "name": "Pierre",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Tristan",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "col": 2,
     "zone": "C"
    },
    "clue": "Victime, seule avec le meurtrier. Colonne 2. Lieu : Réserve."
   }
  ],
  "relations": []
 },
 {
  "id": 31,
  "title": "Le messager de la commanderie",
  "rooms": [
   "AABBBBB",
   "AABBBBB",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD"
  ],
  "objects": [
   ".l.yc.u",
   "...u.cy",
   ".tr.r..",
   "..h.rrh",
   "...h..r",
   "..rrr..",
   "r.c.rr."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1,
    1.92,
    "CHAMBRE"
   ],
   [
    4.5,
    1.92,
    "JARDIN"
   ],
   [
    1,
    6.92,
    "CELLIER"
   ],
   [
    4.5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "k",
    "rules": {
     "col": 6,
     "on": "c"
    },
    "clue": "Colonne 6. Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Lison",
    "status": "p",
    "rules": {
     "col": 2,
     "row": 4
    },
    "clue": "Colonne 2. Ligne 4."
   },
   {
    "id": "C",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "row": 3,
     "zone": "D"
    },
    "clue": "Ligne 3. Lieu : Grange. Au sud de Victoire."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "F",
    "name": "Adèle",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Victoire",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "V",
    "type": "south"
   }
  ]
 },
 {
  "id": 32,
  "title": "La clef de la commanderie",
  "rooms": [
   "AAABBBB",
   "AAABBBB",
   "CCCCDDD",
   "CCCCDDD",
   "CCCCDDD",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   ".c....y",
   "..c.yu.",
   ".r.trc.",
   "t..rhr.",
   ".ctrh.r",
   "rt.....",
   "t.r...c"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "GALERIE"
   ],
   [
    5,
    1.92,
    "PARC"
   ],
   [
    2,
    6.92,
    "CUISINE"
   ],
   [
    5.5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Noé",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1."
   },
   {
    "id": "D",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Flore",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "F",
    "name": "Victoire",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Au nord de Oriane. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "D",
    "type": "north"
   }
  ]
 },
 {
  "id": 33,
  "title": "La malédiction de la commanderie",
  "rooms": [
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   "....yyu",
   "...u..c",
   "ll.hy.u",
   ".cyuhu.",
   "t..h..r",
   ".rtor.o",
   ".tt...h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1,
    3.92,
    "GALERIE"
   ],
   [
    4.5,
    3.92,
    "JARDIN"
   ],
   [
    1.5,
    6.92,
    "RÉSERVE"
   ],
   [
    5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Yseult",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À l’est de Isabeau. À cheval."
   },
   {
    "id": "B",
    "name": "Noé",
    "status": "k",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Écurie."
   },
   {
    "id": "C",
    "name": "Isabeau",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "row": 6
    },
    "clue": "Ligne 6."
   },
   {
    "id": "F",
    "name": "Lison",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Tristan",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "C",
    "type": "east"
   }
  ]
 },
 {
  "id": 34,
  "title": "Le silence de la commanderie",
  "rooms": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD"
  ],
  "objects": [
   ".hlcc..",
   "..l.l..",
   "c.c.ch.",
   "c......",
   "r....h.",
   "tr...rc",
   "...t.ho"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2.5,
    3.92,
    "GALERIE"
   ],
   [
    6,
    3.92,
    "COUR"
   ],
   [
    2.5,
    6.92,
    "RÉSERVE"
   ],
   [
    6,
    6.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil. Au sud de Simon."
   },
   {
    "id": "C",
    "name": "Isabeau",
    "status": "k",
    "rules": {
     "row": 7
    },
    "clue": "Ligne 7."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Tristan",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "col": 5
    },
    "clue": "Victime, seule avec le meurtrier. Colonne 5."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "E",
    "type": "south"
   }
  ]
 },
 {
  "id": 35,
  "title": "Le trésor de la commanderie",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   ".clcy..",
   ".c...uh",
   ".cc...u",
   "l..c.h.",
   ".trhh..",
   "r....oo",
   "tr.r.r."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cuisine",
    "color": "#eacda9"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    3.92,
    "GALERIE"
   ],
   [
    5.5,
    3.92,
    "COUR"
   ],
   [
    1.5,
    6.92,
    "CUISINE"
   ],
   [
    5,
    6.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "B",
    "name": "Quentin",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "n",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3."
   },
   {
    "id": "D",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2."
   },
   {
    "id": "E",
    "name": "Victoire",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Ursule",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Héloïse",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval. Au sud de Ursule."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "F",
    "type": "south"
   }
  ]
 },
 {
  "id": 36,
  "title": "Le sceau du prieuré",
  "rooms": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   ".c....y",
   "..cy..y",
   "..lc.y.",
   ".r.....",
   "rt.or.r",
   "tr..hr.",
   "rt.h.o."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cellier",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Remise",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "CHAMBRE"
   ],
   [
    5,
    2.92,
    "JARDIN"
   ],
   [
    1.5,
    6.92,
    "CELLIER"
   ],
   [
    5,
    6.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Noé",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Remise."
   },
   {
    "id": "E",
    "name": "Domitille",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Jonas",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "row": 6
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 6. À l’est de Jonas."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "F",
    "type": "east"
   }
  ]
 },
 {
  "id": 37,
  "title": "La lettre du prieuré",
  "rooms": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   "l......",
   ".lcc..c",
   ".ll.lyu",
   "llc...u",
   "......u",
   "rr..h.r",
   "....hr."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2.5,
    4.92,
    "CHAMBRE"
   ],
   [
    6,
    4.92,
    "COUR"
   ],
   [
    2,
    6.92,
    "CUISINE"
   ],
   [
    5.5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Yseult",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Rose",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cuisine."
   },
   {
    "id": "D",
    "name": "Gaspard",
    "status": "p",
    "rules": {
     "col": 4,
     "row": 7
    },
    "clue": "Colonne 4. Ligne 7. À l’est de Martin."
   },
   {
    "id": "E",
    "name": "Martin",
    "status": "k",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1."
   },
   {
    "id": "F",
    "name": "Clovis",
    "status": "n",
    "rules": {
     "col": 1,
     "row": 3
    },
    "clue": "Colonne 1. Ligne 3."
   },
   {
    "id": "V",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "row": 5
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 5."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "E",
    "type": "east"
   }
  ]
 },
 {
  "id": 38,
  "title": "Le masque du prieuré",
  "rooms": [
   "AABBBBB",
   "AABBBBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   ".....yy",
   "c...y..",
   ".tt.rr.",
   "r...h..",
   "..t.r.o",
   "..r.hh.",
   ".....hh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1,
    1.92,
    "SALON"
   ],
   [
    4.5,
    1.92,
    "JARDIN"
   ],
   [
    1.5,
    6.92,
    "CUISINE"
   ],
   [
    5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "k",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4. À l’est de Lison."
   },
   {
    "id": "B",
    "name": "Lison",
    "status": "k",
    "rules": {},
    "clue": "Au sud de Adèle."
   },
   {
    "id": "C",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "D",
    "name": "Simon",
    "status": "p",
    "rules": {
     "row": 6
    },
    "clue": "Ligne 6."
   },
   {
    "id": "E",
    "name": "Martin",
    "status": "p",
    "rules": {
     "col": 1
    },
    "clue": "Colonne 1."
   },
   {
    "id": "F",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2."
   },
   {
    "id": "V",
    "name": "Flore",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Au sud de Martin."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "E",
    "type": "south"
   },
   {
    "a": "B",
    "b": "F",
    "type": "south"
   },
   {
    "a": "A",
    "b": "B",
    "type": "east"
   }
  ]
 },
 {
  "id": 39,
  "title": "Le fantôme du prieuré",
  "rooms": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   "c.chy..",
   ".....y.",
   "..hyyy.",
   "cc.uu.u",
   "c.cuy..",
   "t.tr.hr",
   "ctrr.h."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#b6d6c1"
   },
   "C": {
    "name": "Cellier",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1.5,
    4.92,
    "CHAMBRE"
   ],
   [
    5,
    4.92,
    "COUR"
   ],
   [
    2,
    6.92,
    "CELLIER"
   ],
   [
    5.5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Ursule",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Flore",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5."
   },
   {
    "id": "E",
    "name": "Héloïse",
    "status": "p",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4."
   },
   {
    "id": "F",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Rose",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Au sud de Héloïse."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "E",
    "type": "south"
   }
  ]
 },
 {
  "id": 40,
  "title": "Le secret du prieuré",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   ".chc.y.",
   "..ll...",
   "hl...yu",
   ".r.o..c",
   "..toh..",
   "..r.rh.",
   "...ch.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "GALERIE"
   ],
   [
    5.5,
    2.92,
    "COUR"
   ],
   [
    1.5,
    6.92,
    "RÉSERVE"
   ],
   [
    5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Oriane",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Martin",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Rose",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Basile",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À l’ouest de Rose. À cheval."
   },
   {
    "id": "E",
    "name": "Lison",
    "status": "p",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5. Au sud de Noé."
   },
   {
    "id": "F",
    "name": "Flore",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Martin."
   },
   {
    "id": "V",
    "name": "Noé",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "V",
    "type": "south"
   },
   {
    "a": "D",
    "b": "C",
    "type": "west"
   },
   {
    "a": "F",
    "b": "B",
    "type": "north"
   }
  ]
 },
 {
  "id": 41,
  "title": "La bague du prieuré",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD"
  ],
  "objects": [
   "c.c.hy.",
   "......u",
   ".cl.y..",
   "rtcrt..",
   "..r.r.r",
   "trr.r..",
   "r.....r"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cellier",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "GALERIE"
   ],
   [
    5.5,
    2.92,
    "JARDIN"
   ],
   [
    2.5,
    6.92,
    "CELLIER"
   ],
   [
    6,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Victoire",
    "status": "k",
    "rules": {
     "col": 2
    },
    "clue": "Colonne 2."
   },
   {
    "id": "C",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Au sud de Simon."
   },
   {
    "id": "D",
    "name": "Martin",
    "status": "k",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cellier."
   },
   {
    "id": "F",
    "name": "Isabeau",
    "status": "p",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3."
   },
   {
    "id": "V",
    "name": "Lison",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "E",
    "type": "south"
   }
  ]
 },
 {
  "id": 42,
  "title": "Le serment du prieuré",
  "rooms": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "CCCCDDD",
   "CCCCDDD",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   "...yy..",
   "...y.y.",
   "c.c...y",
   "r.rhh..",
   "r.....h",
   "...rrro",
   "rtc..hh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "CHAMBRE"
   ],
   [
    5,
    2.92,
    "PARC"
   ],
   [
    2,
    6.92,
    "CUISINE"
   ],
   [
    5.5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Lison",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1."
   },
   {
    "id": "C",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "col": 2
    },
    "clue": "Colonne 2."
   },
   {
    "id": "D",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Écurie."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "F",
    "name": "Martin",
    "status": "k",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "V",
    "name": "Noé",
    "status": "k",
    "rules": {
     "col": 6
    },
    "clue": "Victime, seule avec le meurtrier. Colonne 6."
   }
  ],
  "relations": []
 },
 {
  "id": 43,
  "title": "La disparition du prieuré",
  "rooms": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD"
  ],
  "objects": [
   "...c..h",
   ".ll.h..",
   ".c..l..",
   "..ro.oo",
   ".r...rr",
   ".ch.ohh",
   "r.hhh.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cellier",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Grange",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    2.5,
    2.92,
    "SALON"
   ],
   [
    6,
    2.92,
    "JARDIN"
   ],
   [
    1,
    6.92,
    "CELLIER"
   ],
   [
    4.5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Adèle",
    "status": "n",
    "rules": {},
    "clue": "À l’est de Rose."
   },
   {
    "id": "C",
    "name": "Flore",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Rose",
    "status": "k",
    "rules": {},
    "clue": "À l’est de Flore."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "on": "h",
     "zone": "A"
    },
    "clue": "À cheval. Lieu : Salon."
   },
   {
    "id": "F",
    "name": "Yseult",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "D",
    "type": "east"
   },
   {
    "a": "D",
    "b": "C",
    "type": "east"
   }
  ]
 },
 {
  "id": 44,
  "title": "Le témoin du prieuré",
  "rooms": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   "c....uy",
   "..c....",
   ".lh..yy",
   "hr....o",
   ".r..oco",
   ".r..ho.",
   "..tr.oc"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "SALON"
   ],
   [
    5,
    2.92,
    "COUR"
   ],
   [
    1.5,
    6.92,
    "CUISINE"
   ],
   [
    5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Éloi",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Oriane",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Grange."
   },
   {
    "id": "E",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil. Au nord de Éloi."
   },
   {
    "id": "F",
    "name": "Rose",
    "status": "p",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1."
   },
   {
    "id": "V",
    "name": "Pierre",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "A",
    "type": "north"
   }
  ]
 },
 {
  "id": 45,
  "title": "La dernière nuit du prieuré",
  "rooms": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD"
  ],
  "objects": [
   "cc.l...",
   "lcc..h.",
   "....cy.",
   "cl.....",
   "crt....",
   "rrc..ho",
   ".h..rhr"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2.5,
    3.92,
    "GALERIE"
   ],
   [
    6,
    3.92,
    "COUR"
   ],
   [
    2.5,
    6.92,
    "RÉSERVE"
   ],
   [
    6,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "À l’est de Ursule. Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Tristan",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "row": 3,
     "col": 4
    },
    "clue": "Ligne 3. Colonne 4."
   },
   {
    "id": "V",
    "name": "Basile",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Au sud de Éloi."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "B",
    "type": "east"
   },
   {
    "a": "V",
    "b": "D",
    "type": "south"
   }
  ]
 },
 {
  "id": 46,
  "title": "Le messager du prieuré",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   "c..lu.h",
   ".c.cy..",
   ".c....u",
   ".c.c...",
   "ccccy..",
   "r..rhr.",
   ".ctr..r"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2,
    4.92,
    "GALERIE"
   ],
   [
    5.5,
    4.92,
    "JARDIN"
   ],
   [
    2,
    6.92,
    "CUISINE"
   ],
   [
    5.5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Basile",
    "status": "n",
    "rules": {
     "col": 4,
     "row": 3
    },
    "clue": "Colonne 4. Ligne 3."
   },
   {
    "id": "B",
    "name": "Oriane",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4. À l’est de Rose."
   },
   {
    "id": "E",
    "name": "Rose",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Pierre",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Victoire",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "E",
    "type": "east"
   }
  ]
 },
 {
  "id": 47,
  "title": "La clef du prieuré",
  "rooms": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   "cl.y..y",
   ".....yy",
   "..c..y.",
   ".ccuy.u",
   "cc.cuuy",
   ".rt.h.o",
   "rcr...o"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Remise",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1.5,
    4.92,
    "GALERIE"
   ],
   [
    5,
    4.92,
    "COUR"
   ],
   [
    2,
    6.92,
    "CUISINE"
   ],
   [
    5.5,
    6.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Isabeau",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Noé",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "k",
    "rules": {},
    "clue": "À l’ouest de Flore."
   },
   {
    "id": "E",
    "name": "Flore",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Isabeau."
   },
   {
    "id": "V",
    "name": "Lison",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. À l’est de Isabeau."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "A",
    "type": "east"
   },
   {
    "a": "F",
    "b": "A",
    "type": "north"
   },
   {
    "a": "D",
    "b": "E",
    "type": "west"
   }
  ]
 },
 {
  "id": 48,
  "title": "La malédiction du prieuré",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   "cc.c...",
   "c...y..",
   "c...yy.",
   "...l.yu",
   "c.c.y..",
   "...t...",
   "crt..h."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#eacda9"
   },
   "C": {
    "name": "Réserve",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2,
    4.92,
    "CHAMBRE"
   ],
   [
    5.5,
    4.92,
    "PARC"
   ],
   [
    2,
    6.92,
    "RÉSERVE"
   ],
   [
    5.5,
    6.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "p",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5."
   },
   {
    "id": "B",
    "name": "Oriane",
    "status": "k",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "C",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Clovis."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "n",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4."
   },
   {
    "id": "E",
    "name": "Martin",
    "status": "k",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3."
   },
   {
    "id": "F",
    "name": "Rose",
    "status": "p",
    "rules": {
     "col": 2
    },
    "clue": "Colonne 2."
   },
   {
    "id": "V",
    "name": "Clovis",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Au sud de Oriane."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "B",
    "type": "south"
   },
   {
    "a": "C",
    "b": "V",
    "type": "east"
   }
  ]
 },
 {
  "id": 49,
  "title": "Le silence du prieuré",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD"
  ],
  "objects": [
   "c.....y",
   "c..cyyu",
   "cllcu.u",
   ".......",
   "rh..o.o",
   "rr..r.h",
   "tt.hoc."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cellier",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    2,
    3.92,
    "CHAMBRE"
   ],
   [
    5.5,
    3.92,
    "PARC"
   ],
   [
    1,
    6.92,
    "CELLIER"
   ],
   [
    4.5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Victoire",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Victoire."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Pierre",
    "status": "n",
    "rules": {},
    "clue": "Au sud de Victoire."
   },
   {
    "id": "E",
    "name": "Jonas",
    "status": "n",
    "rules": {
     "row": 3,
     "on": "c"
    },
    "clue": "Ligne 3. Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Flore",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "A",
    "type": "west"
   },
   {
    "a": "D",
    "b": "A",
    "type": "south"
   }
  ]
 },
 {
  "id": 50,
  "title": "Le trésor du prieuré",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD",
   "CCDDDDD"
  ],
  "objects": [
   "ccc....",
   ".cccy..",
   "..hcy..",
   "..hh.oo",
   "r.o.ho.",
   ".h..or.",
   "..ooorh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#eacda9"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "CHAMBRE"
   ],
   [
    5.5,
    2.92,
    "COUR"
   ],
   [
    1,
    6.92,
    "RÉSERVE"
   ],
   [
    4.5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Isabeau",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Basile",
    "status": "k",
    "rules": {},
    "clue": "À l’ouest de Quentin."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "E",
    "name": "Lison",
    "status": "k",
    "rules": {
     "col": 7,
     "row": 1
    },
    "clue": "Colonne 7. Ligne 1."
   },
   {
    "id": "F",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "on": "h",
     "zone": "C"
    },
    "clue": "À cheval. Lieu : Réserve."
   },
   {
    "id": "V",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "V",
    "type": "west"
   }
  ]
 },
 {
  "id": 51,
  "title": "Le sceau du relais",
  "rooms": [
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "CCCDDDD",
   "CCCDDDD",
   "CCCDDDD"
  ],
  "objects": [
   "c.yuy..",
   "..yy..u",
   "...hy..",
   "l.u.c.y",
   "..t....",
   "r.thor.",
   "..h...."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Grange",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1,
    3.92,
    "CHAMBRE"
   ],
   [
    4.5,
    3.92,
    "PARC"
   ],
   [
    1.5,
    6.92,
    "RÉSERVE"
   ],
   [
    5,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2."
   },
   {
    "id": "B",
    "name": "Lison",
    "status": "n",
    "rules": {
     "col": 2
    },
    "clue": "Colonne 2."
   },
   {
    "id": "C",
    "name": "Martin",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Victoire",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "zone": "B",
     "on": "h"
    },
    "clue": "Lieu : Parc. À cheval. Au sud de Lison."
   },
   {
    "id": "V",
    "name": "Quentin",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "B",
    "type": "south"
   }
  ]
 },
 {
  "id": 52,
  "title": "La lettre du relais",
  "rooms": [
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "AABBBBB",
   "CCCCCDD",
   "CCCCCDD"
  ],
  "objects": [
   ".c...hy",
   ".ch....",
   ".c.yy.h",
   "c...hyy",
   "cc..uy.",
   ".t.ct.h",
   "......."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1,
    4.92,
    "GALERIE"
   ],
   [
    4.5,
    4.92,
    "COUR"
   ],
   [
    2.5,
    6.92,
    "RÉSERVE"
   ],
   [
    6,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Yseult",
    "status": "k",
    "rules": {
     "col": 6
    },
    "clue": "Colonne 6. Au nord de Ursule."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À l’ouest de Noé. À cheval."
   },
   {
    "id": "C",
    "name": "Adèle",
    "status": "n",
    "rules": {
     "col": 1
    },
    "clue": "Colonne 1."
   },
   {
    "id": "D",
    "name": "Rose",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Lison",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Ursule."
   },
   {
    "id": "F",
    "name": "Noé",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Éloi",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "B",
    "type": "north"
   },
   {
    "a": "B",
    "b": "F",
    "type": "west"
   },
   {
    "a": "E",
    "b": "B",
    "type": "north"
   }
  ]
 },
 {
  "id": 53,
  "title": "Le masque du relais",
  "rooms": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD"
  ],
  "objects": [
   "clc.l..",
   "clcc.y.",
   ".c....c",
   "....rh.",
   "..r.r..",
   "t.rh.h.",
   "htt.toh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#eacda9"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2.5,
    2.92,
    "SALON"
   ],
   [
    6,
    2.92,
    "COUR"
   ],
   [
    2.5,
    6.92,
    "RÉSERVE"
   ],
   [
    6,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Au sud de Domitille."
   },
   {
    "id": "C",
    "name": "Martin",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Grange."
   },
   {
    "id": "E",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4."
   },
   {
    "id": "F",
    "name": "Basile",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Martin."
   },
   {
    "id": "V",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "C",
    "type": "north"
   },
   {
    "a": "B",
    "b": "V",
    "type": "south"
   }
  ]
 },
 {
  "id": 54,
  "title": "Le fantôme du relais",
  "rooms": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD",
   "CCCCCDD"
  ],
  "objects": [
   "cc.....",
   ".l...u.",
   ".cl.cu.",
   ".crrro.",
   "....r..",
   ".....r.",
   "t.rtrh."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "GALERIE"
   ],
   [
    5.5,
    2.92,
    "PARC"
   ],
   [
    2.5,
    6.92,
    "CELLIER"
   ],
   [
    6,
    6.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "row": 6,
     "zone": "C"
    },
    "clue": "Ligne 6. Lieu : Cellier."
   },
   {
    "id": "B",
    "name": "Basile",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Oriane",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Héloïse",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Clovis",
    "status": "n",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "F",
    "name": "Noé",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Éloi",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": []
 },
 {
  "id": 55,
  "title": "Le secret du relais",
  "rooms": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "CCCCDDD",
   "CCCCDDD",
   "CCCCDDD"
  ],
  "objects": [
   ".c...yy",
   "..clc.u",
   "....c..",
   "l.c.c.u",
   ".tc...r",
   "c.rr..r",
   "....o.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    2.5,
    3.92,
    "CHAMBRE"
   ],
   [
    6,
    3.92,
    "COUR"
   ],
   [
    2,
    6.92,
    "CUISINE"
   ],
   [
    5.5,
    6.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Victoire",
    "status": "k",
    "rules": {
     "row": 4,
     "on": "c"
    },
    "clue": "Ligne 4. Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "k",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1. À l’est de Basile."
   },
   {
    "id": "D",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2."
   },
   {
    "id": "E",
    "name": "Isabeau",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Basile",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "À l’est de Noé. Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Noé",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "V",
    "type": "east"
   },
   {
    "a": "C",
    "b": "F",
    "type": "east"
   }
  ]
 },
 {
  "id": 56,
  "title": "La bague du relais",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD"
  ],
  "objects": [
   "ch.c.y..",
   "c..lh.y.",
   ".c...y.y",
   ".c..c...",
   "c..ccuy.",
   ".r....h.",
   "r...hcr.",
   "rt.rrrh."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    2.5,
    4.92,
    "GALERIE"
   ],
   [
    6.5,
    4.92,
    "JARDIN"
   ],
   [
    2,
    7.92,
    "CUISINE"
   ],
   [
    6,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "row": 8
    },
    "clue": "Ligne 8."
   },
   {
    "id": "B",
    "name": "Basile",
    "status": "k",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "C",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3. À l’ouest de Simon."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "n",
    "rules": {},
    "clue": "À l’ouest de Ursule."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "F",
    "name": "Pierre",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "G",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Victoire",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "C",
    "type": "west"
   },
   {
    "a": "C",
    "b": "E",
    "type": "west"
   }
  ]
 },
 {
  "id": 57,
  "title": "Le serment du relais",
  "rooms": [
   "AAABBBBB",
   "AAABBBBB",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD"
  ],
  "objects": [
   "l...u...",
   ".c..y..u",
   "...ororh",
   ".cr....r",
   "rt.hh..o",
   "t.o.....",
   "...o....",
   "...o..ch"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "GALERIE"
   ],
   [
    5.5,
    1.92,
    "JARDIN"
   ],
   [
    1,
    7.92,
    "CUISINE"
   ],
   [
    5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "col": 8
    },
    "clue": "Colonne 8."
   },
   {
    "id": "B",
    "name": "Oriane",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Gaspard",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Flore",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5. Au sud de Isabeau."
   },
   {
    "id": "F",
    "name": "Tristan",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "G",
    "name": "Isabeau",
    "status": "k",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Écurie."
   },
   {
    "id": "V",
    "name": "Héloïse",
    "status": "k",
    "rules": {
     "zone": "C",
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Lieu : Cuisine. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "G",
    "type": "south"
   }
  ]
 },
 {
  "id": 58,
  "title": "La disparition du relais",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD"
  ],
  "objects": [
   "lh..lu..",
   "l.c..uuy",
   ".cl..h..",
   "l.chcy.y",
   "c..lc...",
   "...t..oo",
   "....h.rr",
   "r......."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cellier",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2.5,
    4.92,
    "SALON"
   ],
   [
    6.5,
    4.92,
    "PARC"
   ],
   [
    2,
    7.92,
    "CELLIER"
   ],
   [
    6,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Basile",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "on": "h",
     "zone": "B"
    },
    "clue": "À cheval. Lieu : Parc."
   },
   {
    "id": "C",
    "name": "Simon",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Lison",
    "status": "k",
    "rules": {
     "col": 8,
     "zone": "B"
    },
    "clue": "Colonne 8. Lieu : Parc."
   },
   {
    "id": "F",
    "name": "Tristan",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "Au nord de Ursule. À cheval."
   },
   {
    "id": "G",
    "name": "Quentin",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Pierre",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "B",
    "type": "north"
   }
  ]
 },
 {
  "id": 59,
  "title": "Le témoin du relais",
  "rooms": [
   "AABBBBBB",
   "AABBBBBB",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD"
  ],
  "objects": [
   ".ly.yc..",
   ".lcyy..y",
   ".r.o..hh",
   "..r....h",
   "t.to....",
   "thtooh..",
   "...h....",
   "..r.or.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Grange",
    "color": "#eacda9"
   }
  },
  "labels": [
   [
    1,
    1.92,
    "SALON"
   ],
   [
    5,
    1.92,
    "JARDIN"
   ],
   [
    1.5,
    7.92,
    "CUISINE"
   ],
   [
    5.5,
    7.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Yseult",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "C",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "zone": "B"
    },
    "clue": "À l’ouest de Rose. Lieu : Jardin."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3."
   },
   {
    "id": "E",
    "name": "Noé",
    "status": "p",
    "rules": {
     "row": 8,
     "col": 8
    },
    "clue": "Ligne 8. Colonne 8."
   },
   {
    "id": "F",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "G",
    "name": "Victoire",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Domitille."
   },
   {
    "id": "V",
    "name": "Clovis",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "A",
    "type": "west"
   },
   {
    "a": "G",
    "b": "D",
    "type": "east"
   }
  ]
 },
 {
  "id": 60,
  "title": "La dernière nuit du relais",
  "rooms": [
   "AAABBBBB",
   "AAABBBBB",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   ".l.ycyy.",
   "l......y",
   "cr.rrto.",
   "...r.cr.",
   "r..r..h.",
   "....r.h.",
   "..h..t..",
   "t...t..h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "CHAMBRE"
   ],
   [
    5.5,
    1.92,
    "COUR"
   ],
   [
    3,
    7.92,
    "RÉSERVE"
   ],
   [
    7,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "À l’est de Rose. Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Oriane."
   },
   {
    "id": "C",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "on": "h",
     "zone": "C"
    },
    "clue": "À cheval. Lieu : Réserve."
   },
   {
    "id": "D",
    "name": "Rose",
    "status": "k",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5."
   },
   {
    "id": "E",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "F",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "G",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Réserve."
   },
   {
    "id": "V",
    "name": "Lison",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "D",
    "type": "east"
   },
   {
    "a": "B",
    "b": "E",
    "type": "east"
   }
  ]
 },
 {
  "id": 61,
  "title": "Le messager du relais",
  "rooms": [
   "AAABBBBB",
   "AAABBBBB",
   "AAABBBBB",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD"
  ],
  "objects": [
   "l.....c.",
   "..cy..y.",
   "c...hu..",
   "..thh.h.",
   "h.t..r..",
   "r.c.....",
   "..t.or..",
   "r.to.cr."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#eacda9"
   },
   "C": {
    "name": "Réserve",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Écurie",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "SALON"
   ],
   [
    5.5,
    2.92,
    "COUR"
   ],
   [
    1.5,
    7.92,
    "RÉSERVE"
   ],
   [
    5.5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Pierre",
    "status": "k",
    "rules": {},
    "clue": "Au nord de Flore."
   },
   {
    "id": "B",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Simon",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Réserve."
   },
   {
    "id": "D",
    "name": "Flore",
    "status": "p",
    "rules": {
     "on": "h",
     "zone": "B"
    },
    "clue": "À cheval. Lieu : Cour. À l’ouest de Rose."
   },
   {
    "id": "E",
    "name": "Isabeau",
    "status": "p",
    "rules": {},
    "clue": "Au nord de Clovis."
   },
   {
    "id": "F",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "G",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Lison",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "D",
    "type": "north"
   },
   {
    "a": "E",
    "b": "F",
    "type": "north"
   },
   {
    "a": "D",
    "b": "G",
    "type": "west"
   }
  ]
 },
 {
  "id": 62,
  "title": "La clef du relais",
  "rooms": [
   "AAABBBBB",
   "AAABBBBB",
   "CCCCCDDD",
   "CCCCCDDD",
   "CCCCCDDD",
   "CCCCCDDD",
   "CCCCCDDD",
   "CCCCCDDD"
  ],
  "objects": [
   "..l...yu",
   ".c...y..",
   "r..r.hh.",
   "t...h..r",
   "....rr..",
   "....rh..",
   ".r.r.r.h",
   "..h...o."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1.5,
    1.92,
    "CHAMBRE"
   ],
   [
    5.5,
    1.92,
    "COUR"
   ],
   [
    2.5,
    7.92,
    "CELLIER"
   ],
   [
    6.5,
    7.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Adèle."
   },
   {
    "id": "B",
    "name": "Simon",
    "status": "p",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cellier. Au nord de Rose."
   },
   {
    "id": "C",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "row": 5,
     "zone": "D"
    },
    "clue": "Ligne 5. Lieu : Grange."
   },
   {
    "id": "D",
    "name": "Héloïse",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Isabeau",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Pierre",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "G",
    "name": "Adèle",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": [
   {
    "a": "B",
    "b": "A",
    "type": "north"
   },
   {
    "a": "A",
    "b": "G",
    "type": "north"
   }
  ]
 },
 {
  "id": 63,
  "title": "La malédiction du relais",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   "l..ll...",
   ".....yu.",
   ".hc..y.y",
   "..l...h.",
   "..c..yy.",
   ".rt..rhr",
   "t.t.c...",
   "...rrc.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cellier",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2.5,
    4.92,
    "SALON"
   ],
   [
    6.5,
    4.92,
    "JARDIN"
   ],
   [
    3,
    7.92,
    "CELLIER"
   ],
   [
    7,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Noé",
    "status": "n",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2. À l’ouest de Victoire."
   },
   {
    "id": "B",
    "name": "Lison",
    "status": "k",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1."
   },
   {
    "id": "C",
    "name": "Éloi",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "E",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "row": 8,
     "on": "c"
    },
    "clue": "Ligne 8. Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "G",
    "name": "Victoire",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Oriane",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "A",
    "b": "G",
    "type": "west"
   }
  ]
 },
 {
  "id": 64,
  "title": "Le silence du relais",
  "rooms": [
   "AAAAAABB",
   "AAAAAABB",
   "AAAAAABB",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   "hlc...yu",
   "....c.h.",
   "lc.lccy.",
   "...hrt..",
   "r..r..o.",
   "tr...ho.",
   "tc.r.roh",
   "rrtr.r.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    3,
    2.92,
    "SALON"
   ],
   [
    7,
    2.92,
    "JARDIN"
   ],
   [
    3,
    7.92,
    "CUISINE"
   ],
   [
    7,
    7.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Héloïse",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Basile",
    "status": "p",
    "rules": {
     "col": 3
    },
    "clue": "Colonne 3."
   },
   {
    "id": "C",
    "name": "Gaspard",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "Au nord de Basile. À cheval."
   },
   {
    "id": "E",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Lison",
    "status": "k",
    "rules": {
     "on": "h",
     "zone": "B"
    },
    "clue": "À cheval. Lieu : Jardin."
   },
   {
    "id": "G",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "zone": "B"
    },
    "clue": "Victime, seule avec le meurtrier. Lieu : Jardin."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "B",
    "type": "north"
   }
  ]
 },
 {
  "id": 65,
  "title": "Le trésor du relais",
  "rooms": [
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "CCCCCDDD",
   "CCCCCDDD"
  ],
  "objects": [
   "...hy...",
   "l..u.y.y",
   "cc.u....",
   "ccyy.y..",
   "...yyh..",
   ".l..huu.",
   ".t..t.h.",
   "rr.rr..."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    1,
    5.92,
    "CHAMBRE"
   ],
   [
    5,
    5.92,
    "JARDIN"
   ],
   [
    2.5,
    7.92,
    "CELLIER"
   ],
   [
    6.5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Gaspard",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Domitille."
   },
   {
    "id": "B",
    "name": "Martin",
    "status": "p",
    "rules": {
     "zone": "B"
    },
    "clue": "Lieu : Jardin."
   },
   {
    "id": "C",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "col": 5,
     "on": "h"
    },
    "clue": "Colonne 5. À cheval. À l’est de Tristan."
   },
   {
    "id": "D",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "on": "h",
     "zone": "B"
    },
    "clue": "À cheval. Lieu : Jardin."
   },
   {
    "id": "E",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2. À l’est de Adèle."
   },
   {
    "id": "F",
    "name": "Lison",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "G",
    "name": "Tristan",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Adèle",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "V",
    "type": "east"
   },
   {
    "a": "A",
    "b": "C",
    "type": "east"
   },
   {
    "a": "C",
    "b": "G",
    "type": "east"
   }
  ]
 },
 {
  "id": 66,
  "title": "Le sceau de la citadelle",
  "rooms": [
   "AAAAAABB",
   "AAAAAABB",
   "AAAAAABB",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD"
  ],
  "objects": [
   "..lc.h..",
   "..c.....",
   ".c..c.yh",
   "..c.h.ho",
   "rr.r..ch",
   "hrr.o...",
   "rr......",
   "r......h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#b6d6c1"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    3,
    2.92,
    "CHAMBRE"
   ],
   [
    7,
    2.92,
    "PARC"
   ],
   [
    1,
    7.92,
    "CELLIER"
   ],
   [
    5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Basile",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Pierre",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "C",
    "name": "Héloïse",
    "status": "p",
    "rules": {
     "row": 4,
     "on": "c"
    },
    "clue": "Ligne 4. Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Clovis",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Héloïse."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Écurie."
   },
   {
    "id": "F",
    "name": "Gaspard",
    "status": "p",
    "rules": {
     "col": 4,
     "row": 7
    },
    "clue": "Colonne 4. Ligne 7."
   },
   {
    "id": "G",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Quentin",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "C",
    "type": "west"
   }
  ]
 },
 {
  "id": 67,
  "title": "La lettre de la citadelle",
  "rooms": [
   "AAAABBBB",
   "AAAABBBB",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   ".cc..h.y",
   "c.chy..u",
   ".t.trth.",
   ".tt...h.",
   "..r...h.",
   "..rr.roo",
   ".c..rtrh",
   "c..rt..o"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#b6d6c1"
   },
   "C": {
    "name": "Réserve",
    "color": "#edd39d"
   },
   "D": {
    "name": "Remise",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2,
    1.92,
    "CHAMBRE"
   ],
   [
    6,
    1.92,
    "COUR"
   ],
   [
    3,
    7.92,
    "RÉSERVE"
   ],
   [
    7,
    7.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Pierre",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "B",
    "name": "Noé",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "C",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "col": 2,
     "on": "c"
    },
    "clue": "Colonne 2. Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "E",
    "name": "Tristan",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "Au sud de Héloïse. À cheval."
   },
   {
    "id": "F",
    "name": "Quentin",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Noé."
   },
   {
    "id": "G",
    "name": "Victoire",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "B",
    "type": "east"
   },
   {
    "a": "E",
    "b": "V",
    "type": "south"
   }
  ]
 },
 {
  "id": 68,
  "title": "Le masque de la citadelle",
  "rooms": [
   "AAABBBBB",
   "AAABBBBB",
   "AAABBBBB",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   ".cc.yu.y",
   "h.ly..y.",
   "c.c.u.u.",
   "...t.rcr",
   "rh......",
   "t.r.....",
   "tr...r..",
   "...rrc.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Remise",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1.5,
    2.92,
    "CHAMBRE"
   ],
   [
    5.5,
    2.92,
    "JARDIN"
   ],
   [
    3,
    7.92,
    "CUISINE"
   ],
   [
    7,
    7.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Simon",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Rose",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Tristan",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "p",
    "rules": {
     "row": 6
    },
    "clue": "Ligne 6."
   },
   {
    "id": "E",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4. Au sud de Basile."
   },
   {
    "id": "F",
    "name": "Basile",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Héloïse."
   },
   {
    "id": "G",
    "name": "Lison",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil. Au sud de Basile."
   },
   {
    "id": "V",
    "name": "Héloïse",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "V",
    "type": "west"
   },
   {
    "a": "E",
    "b": "F",
    "type": "south"
   },
   {
    "a": "G",
    "b": "F",
    "type": "south"
   }
  ]
 },
 {
  "id": 69,
  "title": "Le fantôme de la citadelle",
  "rooms": [
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD"
  ],
  "objects": [
   "..cc.uyy",
   ".l.lh...",
   "cc......",
   "..c..yc.",
   "...ly.yy",
   "..rhr.o.",
   "....rh..",
   "...h.r.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Remise",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2,
    4.92,
    "GALERIE"
   ],
   [
    6,
    4.92,
    "COUR"
   ],
   [
    1,
    7.92,
    "RÉSERVE"
   ],
   [
    5,
    7.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "row": 6,
     "on": "h"
    },
    "clue": "Ligne 6. À cheval."
   },
   {
    "id": "B",
    "name": "Martin",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Pierre",
    "status": "p",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Réserve. À l’est de Noé."
   },
   {
    "id": "E",
    "name": "Gaspard",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Au sud de Martin. Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Noé",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "G",
    "name": "Yseult",
    "status": "k",
    "rules": {},
    "clue": "Au sud de Pierre."
   },
   {
    "id": "V",
    "name": "Isabeau",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "B",
    "type": "south"
   },
   {
    "a": "G",
    "b": "D",
    "type": "south"
   },
   {
    "a": "D",
    "b": "F",
    "type": "east"
   }
  ]
 },
 {
  "id": 70,
  "title": "Le secret de la citadelle",
  "rooms": [
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "AABBBBBB",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   "..u....u",
   "c.y....y",
   "c......u",
   "h.y.y...",
   "cl...uyy",
   "...u....",
   "..t....r",
   "..r.tro."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Jardin",
    "color": "#eacda9"
   },
   "C": {
    "name": "Cuisine",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    1,
    5.92,
    "SALON"
   ],
   [
    5,
    5.92,
    "JARDIN"
   ],
   [
    3,
    7.92,
    "CUISINE"
   ],
   [
    7,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cuisine."
   },
   {
    "id": "B",
    "name": "Flore",
    "status": "p",
    "rules": {
     "row": 1
    },
    "clue": "Ligne 1."
   },
   {
    "id": "C",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "col": 5,
     "row": 2
    },
    "clue": "Colonne 5. Ligne 2."
   },
   {
    "id": "D",
    "name": "Héloïse",
    "status": "k",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "E",
    "name": "Martin",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "row": 5
    },
    "clue": "Ligne 5."
   },
   {
    "id": "G",
    "name": "Yseult",
    "status": "k",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Écurie."
   },
   {
    "id": "V",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": []
 },
 {
  "id": 71,
  "title": "La bague de la citadelle",
  "rooms": [
   "AABBBBBB",
   "AABBBBBB",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD"
  ],
  "objects": [
   ".c....y.",
   "c.y.y.h.",
   "rr.th.oh",
   "t..rco..",
   "h.r.h.o.",
   "..rtrr..",
   "....orrh",
   ".r..oh.r"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#eacda9"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    1,
    1.92,
    "SALON"
   ],
   [
    5,
    1.92,
    "PARC"
   ],
   [
    2,
    7.92,
    "RÉSERVE"
   ],
   [
    6,
    7.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Isabeau",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Noé",
    "status": "p",
    "rules": {},
    "clue": "À l’est de Victoire."
   },
   {
    "id": "C",
    "name": "Domitille",
    "status": "p",
    "rules": {},
    "clue": "Au nord de Oriane."
   },
   {
    "id": "D",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Victoire",
    "status": "p",
    "rules": {
     "row": 8
    },
    "clue": "Ligne 8."
   },
   {
    "id": "F",
    "name": "Tristan",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. À l’ouest de Noé."
   },
   {
    "id": "G",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "zone": "B"
    },
    "clue": "Lieu : Parc."
   },
   {
    "id": "V",
    "name": "Martin",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "G",
    "type": "north"
   },
   {
    "a": "B",
    "b": "E",
    "type": "east"
   },
   {
    "a": "F",
    "b": "B",
    "type": "west"
   }
  ]
 },
 {
  "id": 72,
  "title": "Le serment de la citadelle",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD"
  ],
  "objects": [
   "cl.c...y",
   "cccc.y..",
   "..r.r.o.",
   ".....o..",
   "...t.h.c",
   "r.r.hh..",
   ".r...r..",
   "..rt.ohr"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cellier",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Remise",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2.5,
    1.92,
    "SALON"
   ],
   [
    6.5,
    1.92,
    "COUR"
   ],
   [
    2,
    7.92,
    "CELLIER"
   ],
   [
    6,
    7.92,
    "REMISE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "p",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "B",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cellier. Au nord de Oriane."
   },
   {
    "id": "C",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Flore",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "col": 4
    },
    "clue": "Colonne 4."
   },
   {
    "id": "F",
    "name": "Martin",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Clovis."
   },
   {
    "id": "G",
    "name": "Héloïse",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Simon",
    "status": "k",
    "rules": {
     "row": 2
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 2."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "B",
    "type": "west"
   },
   {
    "a": "B",
    "b": "E",
    "type": "north"
   }
  ]
 },
 {
  "id": 73,
  "title": "La disparition de la citadelle",
  "rooms": [
   "AAAAAABB",
   "AAAAAABB",
   "AAAAAABB",
   "AAAAAABB",
   "AAAAAABB",
   "AAAAAABB",
   "CCDDDDDD",
   "CCDDDDDD"
  ],
  "objects": [
   "hl...cyy",
   "........",
   "l.ccc..y",
   ".c......",
   ".c.chc..",
   "c..lc.cy",
   ".ro.r..o",
   "t....r.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#eacda9"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    3,
    5.92,
    "CHAMBRE"
   ],
   [
    7,
    5.92,
    "PARC"
   ],
   [
    1,
    7.92,
    "CUISINE"
   ],
   [
    5,
    7.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Basile",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au sud de Éloi."
   },
   {
    "id": "B",
    "name": "Clovis",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Rose",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Domitille",
    "status": "k",
    "rules": {
     "col": 6
    },
    "clue": "Colonne 6."
   },
   {
    "id": "E",
    "name": "Lison",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Clovis."
   },
   {
    "id": "F",
    "name": "Éloi",
    "status": "n",
    "rules": {
     "row": 4
    },
    "clue": "Ligne 4."
   },
   {
    "id": "G",
    "name": "Quentin",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cuisine."
   },
   {
    "id": "V",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "B",
    "type": "west"
   },
   {
    "a": "A",
    "b": "F",
    "type": "south"
   }
  ]
 },
 {
  "id": 74,
  "title": "Le témoin de la citadelle",
  "rooms": [
   "AAABBBBB",
   "AAABBBBB",
   "AAABBBBB",
   "AAABBBBB",
   "AAABBBBB",
   "AAABBBBB",
   "CCCCCCDD",
   "CCCCCCDD"
  ],
  "objects": [
   "...yy.y.",
   "hll.....",
   "..l.....",
   "l..y..h.",
   "...hyy..",
   ".l.....h",
   "rc.rr.o.",
   ".r..r..."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Réserve",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    1.5,
    5.92,
    "CHAMBRE"
   ],
   [
    5.5,
    5.92,
    "PARC"
   ],
   [
    3,
    7.92,
    "RÉSERVE"
   ],
   [
    7,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Victoire",
    "status": "p",
    "rules": {
     "row": 4,
     "on": "h"
    },
    "clue": "Ligne 4. À cheval."
   },
   {
    "id": "B",
    "name": "Gaspard",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "C",
    "name": "Quentin",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "D",
    "name": "Flore",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Héloïse."
   },
   {
    "id": "E",
    "name": "Héloïse",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Pierre",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À l’ouest de Flore. À cheval."
   },
   {
    "id": "G",
    "name": "Isabeau",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Basile",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Victime, seule avec le meurtrier. Dans un fauteuil."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "D",
    "type": "west"
   },
   {
    "a": "D",
    "b": "E",
    "type": "north"
   }
  ]
 },
 {
  "id": 75,
  "title": "La dernière nuit de la citadelle",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD"
  ],
  "objects": [
   "c.....cu",
   "..llcy.y",
   "lc...yy.",
   "...h...y",
   ".l..cyu.",
   "..ch.oo.",
   "htto...h",
   ".trrh.rh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#e9dfaf"
   },
   "C": {
    "name": "Cellier",
    "color": "#bbd1e6"
   },
   "D": {
    "name": "Grange",
    "color": "#b0cddd"
   }
  },
  "labels": [
   [
    2.5,
    4.92,
    "SALON"
   ],
   [
    6.5,
    4.92,
    "COUR"
   ],
   [
    1.5,
    7.92,
    "CELLIER"
   ],
   [
    5.5,
    7.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Tristan",
    "status": "n",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Noé",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Yseult",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "D",
    "name": "Adèle",
    "status": "p",
    "rules": {
     "zone": "B",
     "on": "c"
    },
    "clue": "Lieu : Cour. Dans un fauteuil."
   },
   {
    "id": "E",
    "name": "Jonas",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Au sud de Ursule. Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "zone": "D"
    },
    "clue": "Lieu : Grange."
   },
   {
    "id": "G",
    "name": "Ursule",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "V",
    "name": "Clovis",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "Victime, seule avec le meurtrier. À cheval. À l’ouest de Yseult."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "G",
    "type": "south"
   },
   {
    "a": "V",
    "b": "C",
    "type": "west"
   }
  ]
 },
 {
  "id": 76,
  "title": "Le messager de la citadelle",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD"
  ],
  "objects": [
   "ccc.l...",
   "c.l.ly..",
   "lh.llu..",
   "r.r.....",
   "r.r..oc.",
   "r..ro.oh",
   "r..ro..h",
   "..r.oh.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Salon",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#b6d6c1"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2.5,
    2.92,
    "SALON"
   ],
   [
    6.5,
    2.92,
    "PARC"
   ],
   [
    2,
    7.92,
    "CUISINE"
   ],
   [
    6,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "row": 2
    },
    "clue": "Ligne 2."
   },
   {
    "id": "B",
    "name": "Adèle",
    "status": "n",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "C",
    "name": "Martin",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "Au sud de Clovis. Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Rose",
    "status": "p",
    "rules": {
     "row": 7,
     "zone": "C"
    },
    "clue": "Ligne 7. Lieu : Cuisine."
   },
   {
    "id": "E",
    "name": "Oriane",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Clovis",
    "status": "k",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "G",
    "name": "Yseult",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Isabeau",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "C",
    "b": "F",
    "type": "south"
   }
  ]
 },
 {
  "id": 77,
  "title": "La clef de la citadelle",
  "rooms": [
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "CCCCCDDD",
   "CCCCCDDD",
   "CCCCCDDD"
  ],
  "objects": [
   ".c..y.h.",
   "...l.yy.",
   "..l.ycyy",
   "...l...h",
   "hc...yyu",
   "..tr...h",
   "..r.t...",
   "tc...rhr"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#eacda9"
   },
   "C": {
    "name": "Réserve",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2,
    4.92,
    "GALERIE"
   ],
   [
    6,
    4.92,
    "PARC"
   ],
   [
    2.5,
    7.92,
    "RÉSERVE"
   ],
   [
    6.5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Flore",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Quentin",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "C",
    "name": "Simon",
    "status": "p",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "D",
    "name": "Basile",
    "status": "p",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval. Au nord de Flore."
   },
   {
    "id": "E",
    "name": "Rose",
    "status": "k",
    "rules": {
     "on": "c"
    },
    "clue": "À l’ouest de Pierre. Dans un fauteuil."
   },
   {
    "id": "F",
    "name": "Oriane",
    "status": "p",
    "rules": {
     "row": 7
    },
    "clue": "Ligne 7."
   },
   {
    "id": "G",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "V",
    "name": "Pierre",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "D",
    "b": "A",
    "type": "north"
   },
   {
    "a": "E",
    "b": "V",
    "type": "west"
   }
  ]
 },
 {
  "id": 78,
  "title": "La malédiction de la citadelle",
  "rooms": [
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "AAAAABBB",
   "CCCCCDDD",
   "CCCCCDDD"
  ],
  "objects": [
   "c.hc.yuy",
   "c.cc.uyy",
   ".cclc..y",
   "..cclc.y",
   "..lh...y",
   "...c.y.y",
   ".r..troc",
   ".trtro.h"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cuisine",
    "color": "#edd39d"
   },
   "D": {
    "name": "Grange",
    "color": "#b6d6c1"
   }
  },
  "labels": [
   [
    2.5,
    5.92,
    "GALERIE"
   ],
   [
    6.5,
    5.92,
    "COUR"
   ],
   [
    2.5,
    7.92,
    "CUISINE"
   ],
   [
    6.5,
    7.92,
    "GRANGE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Rose",
    "status": "n",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "B",
    "name": "Pierre",
    "status": "p",
    "rules": {},
    "clue": "À l’ouest de Martin."
   },
   {
    "id": "C",
    "name": "Quentin",
    "status": "n",
    "rules": {
     "col": 1,
     "row": 3
    },
    "clue": "Colonne 1. Ligne 3. Au nord de Rose."
   },
   {
    "id": "D",
    "name": "Ursule",
    "status": "k",
    "rules": {
     "col": 5
    },
    "clue": "Colonne 5."
   },
   {
    "id": "E",
    "name": "Clovis",
    "status": "p",
    "rules": {
     "zone": "B"
    },
    "clue": "Lieu : Cour."
   },
   {
    "id": "F",
    "name": "Yseult",
    "status": "n",
    "rules": {},
    "clue": "Au sud de Quentin."
   },
   {
    "id": "G",
    "name": "Basile",
    "status": "k",
    "rules": {
     "on": "h"
    },
    "clue": "À cheval."
   },
   {
    "id": "V",
    "name": "Martin",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. Position à déduire."
   }
  ],
  "relations": [
   {
    "a": "F",
    "b": "C",
    "type": "south"
   },
   {
    "a": "C",
    "b": "A",
    "type": "north"
   },
   {
    "a": "B",
    "b": "V",
    "type": "west"
   }
  ]
 },
 {
  "id": 79,
  "title": "Le silence de la citadelle",
  "rooms": [
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD",
   "CCDDDDDD"
  ],
  "objects": [
   "....c.uy",
   "cc.cu.uu",
   "l.....yu",
   "r..h...r",
   ".tr....h",
   ".t.roh..",
   "..h..h..",
   "r.....rh"
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Chambre",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Cour",
    "color": "#bbd1e6"
   },
   "C": {
    "name": "Cellier",
    "color": "#edd39d"
   },
   "D": {
    "name": "Écurie",
    "color": "#e9dfaf"
   }
  },
  "labels": [
   [
    2,
    2.92,
    "CHAMBRE"
   ],
   [
    6,
    2.92,
    "COUR"
   ],
   [
    1,
    7.92,
    "CELLIER"
   ],
   [
    5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Lison",
    "status": "k",
    "rules": {
     "row": 3
    },
    "clue": "Ligne 3."
   },
   {
    "id": "B",
    "name": "Jonas",
    "status": "p",
    "rules": {
     "row": 5,
     "col": 7
    },
    "clue": "Ligne 5. Colonne 7."
   },
   {
    "id": "C",
    "name": "Rose",
    "status": "p",
    "rules": {
     "col": 3
    },
    "clue": "Colonne 3."
   },
   {
    "id": "D",
    "name": "Éloi",
    "status": "p",
    "rules": {
     "row": 6
    },
    "clue": "Ligne 6."
   },
   {
    "id": "E",
    "name": "Domitille",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "F",
    "name": "Tristan",
    "status": "k",
    "rules": {
     "row": 8,
     "zone": "C"
    },
    "clue": "Ligne 8. Lieu : Cellier."
   },
   {
    "id": "G",
    "name": "Quentin",
    "status": "p",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cellier."
   },
   {
    "id": "V",
    "name": "Oriane",
    "status": "k",
    "rules": {},
    "clue": "Victime, seule avec le meurtrier. À l’ouest de Domitille."
   }
  ],
  "relations": [
   {
    "a": "V",
    "b": "E",
    "type": "west"
   }
  ]
 },
 {
  "id": 80,
  "title": "Le trésor de la citadelle",
  "rooms": [
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "CCCDDDDD",
   "CCCDDDDD",
   "CCCDDDDD"
  ],
  "objects": [
   ".c...y..",
   "ccl...y.",
   ".cc.....",
   "c..cc.y.",
   ".l....yu",
   ".r..r...",
   "tt.r....",
   "trthrh.."
  ],
  "royal": "A",
  "zones": {
   "A": {
    "name": "Galerie",
    "color": "#ccb3e5"
   },
   "B": {
    "name": "Parc",
    "color": "#badbb2"
   },
   "C": {
    "name": "Cuisine",
    "color": "#e9dfaf"
   },
   "D": {
    "name": "Écurie",
    "color": "#bbd1e6"
   }
  },
  "labels": [
   [
    2,
    4.92,
    "GALERIE"
   ],
   [
    6,
    4.92,
    "PARC"
   ],
   [
    1.5,
    7.92,
    "CUISINE"
   ],
   [
    5.5,
    7.92,
    "ÉCURIE"
   ]
  ],
  "doors": [],
  "people": [
   {
    "id": "A",
    "name": "Victoire",
    "status": "p",
    "rules": {},
    "clue": "Position à déduire."
   },
   {
    "id": "B",
    "name": "Adèle",
    "status": "k",
    "rules": {
     "col": 7
    },
    "clue": "Colonne 7."
   },
   {
    "id": "C",
    "name": "Oriane",
    "status": "n",
    "rules": {
     "row": 3,
     "on": "c"
    },
    "clue": "Ligne 3. Dans un fauteuil."
   },
   {
    "id": "D",
    "name": "Martin",
    "status": "n",
    "rules": {
     "col": 1,
     "row": 1
    },
    "clue": "Colonne 1. Ligne 1."
   },
   {
    "id": "E",
    "name": "Simon",
    "status": "k",
    "rules": {
     "zone": "A"
    },
    "clue": "Lieu : Galerie. Au nord de Domitille."
   },
   {
    "id": "F",
    "name": "Domitille",
    "status": "p",
    "rules": {
     "on": "c"
    },
    "clue": "Dans un fauteuil."
   },
   {
    "id": "G",
    "name": "Jonas",
    "status": "k",
    "rules": {
     "zone": "C"
    },
    "clue": "Lieu : Cuisine."
   },
   {
    "id": "V",
    "name": "Gaspard",
    "status": "k",
    "rules": {
     "row": 6
    },
    "clue": "Victime, seule avec le meurtrier. Ligne 6."
   }
  ],
  "relations": [
   {
    "a": "E",
    "b": "F",
    "type": "north"
   }
  ]
 }
];
