const D={
  "people": [
    {
      "id": "char04",
      "name": "Riefe",
      "full_name": "Riefe Elm Verdier",
      "height_cm": 85,
      "ear_height_cm": 117,
      "pronoun": "boku",
      "quotes": [
        "That sounds interesting!",
        "I’d like to try it too!"
      ],
      "art": [
        "char04-normal",
        "char04-comic",
        "char04-mini",
        "char04-turnaround"
      ]
    },
    {
      "id": "char01",
      "name": "Nina",
      "full_name": "Nina Albert",
      "height_cm": 157,
      "ear_height_cm": null,
      "pronoun": "watashi",
      "quotes": [
        "Yes!",
        "Oh, I’m sorry!",
        "I’ll deliver it!"
      ],
      "art": [
        "char01-normal",
        "char01-comic",
        "char01-mini",
        "char01-turnaround"
      ]
    },
    {
      "id": "char02",
      "name": "Klaus",
      "full_name": "Klaus Louvel",
      "height_cm": 182,
      "ear_height_cm": null,
      "pronoun": "watashi",
      "quotes": [
        "Indeed.",
        "Riefe, just a moment, please."
      ],
      "art": [
        "char02-normal",
        "char02-comic",
        "char02-mini",
        "char02-turnaround"
      ]
    },
    {
      "id": "char03",
      "name": "Seraphina",
      "full_name": "Seraphina Eleanor Valmont",
      "height_cm": 167,
      "ear_height_cm": null,
      "pronoun": "ware",
      "quotes": [
        "Leave it to me!",
        "Naturally.",
        "Wh-what are you saying?"
      ],
      "art": [
        "char03-normal",
        "char03-comic",
        "char03-mini",
        "char03-turnaround"
      ]
    },
    {
      "id": "char06",
      "name": "Eric",
      "full_name": "Eric Miller",
      "height_cm": 175,
      "ear_height_cm": null,
      "pronoun": "ore",
      "quotes": [
        "I don’t think so.",
        "Not again…",
        "Stop calling me Ellie."
      ],
      "art": [
        "char06-normal",
        "char06-comic",
        "char06-mini",
        "char06-turnaround"
      ]
    },
    {
      "id": "char11",
      "name": "Noah",
      "full_name": "Noah Ernest Herschel",
      "height_cm": 165,
      "ear_height_cm": null,
      "pronoun": "boku",
      "quotes": [
        "Hmm… probably.",
        "I think it’s this one."
      ],
      "art": [
        "char11-normal",
        "char11-comic",
        "char11-mini",
        "char11-turnaround"
      ]
    },
    {
      "id": "char07",
      "name": "Sanae",
      "full_name": "Sanae Hiiragi",
      "height_cm": 162,
      "ear_height_cm": null,
      "pronoun": "watashi",
      "quotes": [
        "That’s what I was taught.",
        "Please, come in."
      ],
      "art": [
        "char07-normal",
        "char07-comic",
        "char07-mini",
        "char07-turnaround"
      ]
    },
    {
      "id": "char15",
      "name": "Allen",
      "full_name": "Allen Edgar Glenville",
      "height_cm": 177,
      "ear_height_cm": null,
      "pronoun": "ore",
      "quotes": [
        "Fine by me.",
        "Well, these things happen."
      ],
      "art": [
        "char15-normal",
        "char15-comic",
        "char15-mini",
        "char15-turnaround"
      ]
    },
    {
      "id": "char16",
      "name": "Rei",
      "full_name": "Rei Rosette",
      "height_cm": 163,
      "ear_height_cm": null,
      "pronoun": "boku",
      "quotes": [
        "I like it, though.",
        "Maybe I’ll try making one."
      ],
      "art": [
        "char16-normal",
        "char16-comic",
        "char16-mini",
        "char16-turnaround"
      ]
    }
  ],
  "districts": [
    {
      "id": "central",
      "direction": "Center",
      "name": "Central District",
      "places": "Central Market Square, fountain, stalls, permanent shops, post office",
      "people": [
        "char01"
      ],
      "art": [
        "central0",
        "central1",
        "central2"
      ],
      "pin": [
        50,
        34
      ],
      "scene": "life0"
    },
    {
      "id": "university",
      "direction": "North",
      "name": "University District",
      "places": "University on the hill, Clock Tower Building, library, research offices and lecture halls",
      "people": [
        "char06",
        "char11"
      ],
      "art": [
        "university0",
        "university1",
        "university2"
      ],
      "pin": [
        50,
        20
      ],
      "scene": "life1"
    },
    {
      "id": "valmont",
      "direction": "West",
      "name": "Valmont District",
      "places": "Seraphina’s residence, district council, old streets",
      "people": [
        "char03"
      ],
      "art": [
        "valmont0",
        "valmont1",
        "valmont2"
      ],
      "pin": [
        15,
        13
      ],
      "scene": "life2"
    },
    {
      "id": "rivulet",
      "direction": "Southwest",
      "name": "Rivulet District",
      "places": "Canal, stone bridge, Great Tree, café, Riefe’s home, West Road",
      "people": [
        "char04",
        "char02"
      ],
      "art": [
        "rivulet0",
        "rivulet1",
        "rivulet2"
      ],
      "pin": [
        16,
        90
      ],
      "scene": "life3"
    },
    {
      "id": "aurora",
      "direction": "East",
      "name": "Aurora District",
      "places": "East Road, the main approach to Folio, forest, shrine north of the road",
      "people": [
        "char07",
        "char15"
      ],
      "art": [
        "aurora0",
        "aurora1",
        "aurora2"
      ],
      "pin": [
        83,
        18
      ],
      "scene": "life4"
    },
    {
      "id": "forge",
      "direction": "Southeast",
      "name": "Forge District",
      "places": "Workshops, warehouses, waterwheels, Rei’s private studio",
      "people": [
        "char16"
      ],
      "art": [
        "forge0",
        "forge1",
        "forge2"
      ],
      "pin": [
        83,
        91
      ],
      "scene": "life5"
    }
  ],
  "styles": {
    "normal": "Full length",
    "comic": "Comics",
    "mini": "Chibi",
    "turnaround": "Three views"
  },
  "labels": {
    "char04-normal": "Full-length portrait of Riefe",
    "char04-comic": "Comics portrait of Riefe",
    "char04-mini": "Chibi portrait of Riefe",
    "char04-turnaround": "Front, side and back views of Riefe",
    "char01-normal": "Full-length portrait of Nina",
    "char01-comic": "Comics portrait of Nina",
    "char01-mini": "Chibi portrait of Nina",
    "char01-turnaround": "Front, side and back views of Nina",
    "char02-normal": "Full-length portrait of Klaus",
    "char02-comic": "Comics portrait of Klaus",
    "char02-mini": "Chibi portrait of Klaus",
    "char02-turnaround": "Front, side and back views of Klaus",
    "char03-normal": "Full-length portrait of Seraphina",
    "char03-comic": "Comics portrait of Seraphina",
    "char03-mini": "Chibi portrait of Seraphina",
    "char03-turnaround": "Front, side and back views of Seraphina",
    "char06-normal": "Full-length portrait of Eric",
    "char06-comic": "Comics portrait of Eric",
    "char06-mini": "Chibi portrait of Eric",
    "char06-turnaround": "Front, side and back views of Eric",
    "char11-normal": "Full-length portrait of Noah",
    "char11-comic": "Comics portrait of Noah",
    "char11-mini": "Chibi portrait of Noah",
    "char11-turnaround": "Front, side and back views of Noah",
    "char07-normal": "Full-length portrait of Sanae",
    "char07-comic": "Comics portrait of Sanae",
    "char07-mini": "Chibi portrait of Sanae",
    "char07-turnaround": "Front, side and back views of Sanae",
    "char15-normal": "Full-length portrait of Allen",
    "char15-comic": "Comics portrait of Allen",
    "char15-mini": "Chibi portrait of Allen",
    "char15-turnaround": "Front, side and back views of Allen",
    "char16-normal": "Full-length portrait of Rei",
    "char16-comic": "Comics portrait of Rei",
    "char16-mini": "Chibi portrait of Rei",
    "char16-turnaround": "Front, side and back views of Rei",
    "central0": "Central Market Square",
    "central1": "The street outside the post office",
    "central2": "Nina on her rounds",
    "university0": "University Hill and the Clock Tower Building",
    "university1": "The clock tower cloister",
    "university2": "Eric and Noah in the library",
    "valmont0": "A street in the former domain",
    "valmont1": "The residence and front garden in the old castle",
    "valmont2": "Seraphina and the people of the former domain",
    "rivulet0": "Canals and stone bridges",
    "rivulet1": "Riefe’s home in the Great Tree",
    "rivulet2": "Riefe and Klaus at the café",
    "aurora0": "The East Road into Folio",
    "aurora1": "The forest shrine",
    "aurora2": "Allen and Sanae on the East Road",
    "forge0": "Workshops along the canal",
    "forge1": "Outside Rei’s studio",
    "forge2": "Rei at work",
    "map": "Illustrated map of Folio",
    "life0": "Nina and Allen outside the post office",
    "life1": "Eric and Sanae in the cloister",
    "life2": "Seraphina and Klaus in the front garden",
    "life3": "Riefe and Noah at the café at night",
    "life4": "Sanae and Riefe at the shrine",
    "life5": "Rei and Nina in the studio",
    "life6": "Along the canal",
    "life7": "A cutaway of the Great Tree House",
    "life8": "Riefe repairs a lantern in the library",
    "life9": "Scones and tea",
    "life10": "The terrace after the rain",
    "life11": "Morning by the canal",
    "life12": "Inside the Great Tree House",
    "life13": "Following the veins of a leaf",
    "life14": "Freshly baked scones",
    "life15": "The best seat by the water"
  },
  "calls": [
    [
      "Riefe",
      "Nina",
      "Nina"
    ],
    [
      "Riefe",
      "Klaus",
      "Klu"
    ],
    [
      "Riefe",
      "Seraphina",
      "Sera"
    ],
    [
      "Riefe",
      "Eric",
      "Ellie"
    ],
    [
      "Riefe",
      "Noah",
      "Noah-chan"
    ],
    [
      "Riefe",
      "Sanae",
      "Sanae-chan"
    ],
    [
      "Riefe",
      "Allen",
      "Aa-chan"
    ],
    [
      "Riefe",
      "Rei",
      "Rei"
    ],
    [
      "Klaus",
      "Seraphina",
      "Lady Seraphina"
    ],
    [
      "Seraphina",
      "Klaus",
      "Klaus"
    ],
    [
      "Eric",
      "Noah",
      "Noah"
    ],
    [
      "Noah",
      "Eric",
      "Eric"
    ],
    [
      "Eric",
      "Riefe",
      "Riefe"
    ],
    [
      "Noah",
      "Riefe",
      "Riefe"
    ],
    [
      "Seraphina",
      "Riefe",
      "Riefe"
    ],
    [
      "Sanae",
      "Riefe",
      "Riefe"
    ],
    [
      "Allen",
      "Riefe",
      "Riefe"
    ]
  ],
  "timeline": [
    [
      "The age of the shrine",
      "The forest shrine predates the city. In those days, people placed great trust in the oracles of its shrine maidens."
    ],
    [
      "The age of the Demon King",
      "A mighty Demon King expanded the realm, seeking to bring the entire world under one crown."
    ],
    [
      "The war between the Demon King and the Hero",
      "The Hero and their companions thwarted the Demon King’s ambitions. In the course of the war, people gathered a wealth of knowledge about magic, alchemy and technology."
    ],
    [
      "After the war",
      "The Demon King’s family retained part of its former domain under the supervision of the Hero’s side."
    ],
    [
      "The Great Library",
      "The people built the Great Library to preserve the knowledge gathered during the war and put it to work for everyone."
    ],
    [
      "The founding of the university",
      "The Great Library grew into a center for teaching and research and became Folio University."
    ],
    [
      "The growth of Folio",
      "Scholars, students, merchants and craftspeople settled here. Together they built the city of learning we know today."
    ],
    [
      "Folio today",
      "The university now plays a central role in society. The oracles of the shrine maidens and the direct rule of the Demon King carry less weight than they once did."
    ]
  ],
  "life": [
    "central2",
    "university2",
    "valmont2",
    "rivulet2",
    "aurora2",
    "forge2",
    "life0",
    "life1",
    "life2",
    "life3",
    "life4",
    "life5",
    "life6",
    "life7",
    "life8",
    "life9",
    "life10",
    "life11",
    "life12",
    "life13",
    "life14",
    "life15"
  ],
  "covers": [
    "life6",
    "central0",
    "university0",
    "valmont1",
    "rivulet2",
    "aurora1",
    "forge0"
  ],
  "history": "university0",
  "scenes": {
    "life0": {
      "series": "People of the City",
      "note": "Nina and Allen each take one end of the map to fold it. Just as the corners line up, a gust sweeps across the square and opens it again.",
      "area": "central",
      "cast": [
        "Nina",
        "Allen"
      ]
    },
    "life1": {
      "series": "People of the City",
      "note": "While they shelter from the rain, Eric opens an old book. A yellow leaf slips from between the pages into Sanae’s palm.",
      "area": "university",
      "cast": [
        "Eric",
        "Sanae"
      ]
    },
    "life2": {
      "series": "People of the City",
      "note": "Seraphina stands on tiptoe on the stone steps. Klaus lets out a little string, and at last her fingertips reach the lantern.",
      "area": "valmont",
      "cast": [
        "Klaus",
        "Seraphina"
      ]
    },
    "life3": {
      "series": "People of the City",
      "note": "Noah has fallen asleep with one cheek on the table. Riefe gently slips a green bookmark into the open book.",
      "area": "rivulet",
      "cast": [
        "Riefe",
        "Noah"
      ]
    },
    "life4": {
      "series": "People of the City",
      "note": "Riefe has just finished sweeping the steps. A single red maple leaf clings to one ear. Laughing, Sanae reaches for it.",
      "area": "aurora",
      "cast": [
        "Riefe",
        "Sanae"
      ]
    },
    "life5": {
      "series": "People of the City",
      "note": "Rei opens the box of paints Nina has brought and takes out a color chart. Nina holds a lock of hair next to the pink swatch.",
      "area": "forge",
      "cast": [
        "Nina",
        "Rei"
      ]
    },
    "life6": {
      "series": "The Great Tree House and the Waterfront",
      "note": "Across from the bookshop, the little old waterwheel turns as it always has. Beyond the stone bridge rises the university clock tower.",
      "area": "rivulet",
      "cast": []
    },
    "life7": {
      "series": "The Great Tree House and the Waterfront",
      "note": "A wooden door with a flower-shaped window opens onto the library and workshop. Upstairs is Riefe’s bedroom.",
      "area": "rivulet",
      "cast": []
    },
    "life8": {
      "series": "The Great Tree House and the Waterfront",
      "note": "By the light from the round window, Riefe checks each piece of brasswork in turn.",
      "area": "rivulet",
      "cast": [
        "Riefe"
      ]
    },
    "life9": {
      "series": "The Great Tree House and the Waterfront",
      "note": "Honey and walnut scones and a pot of hot tea await guests at the round table by the door.",
      "area": "rivulet",
      "cast": [
        "Riefe"
      ]
    },
    "life10": {
      "series": "The Great Tree House and the Waterfront",
      "note": "The rain has stopped. Time for one more cup on the terrace while the cobblestones still reflect the sky.",
      "area": "rivulet",
      "cast": [
        "Riefe"
      ]
    },
    "life11": {
      "series": "A Day with Riefe",
      "note": "Awnings unfurl along the street. Little by little, blue sky returns to the wet cobblestones.",
      "area": "rivulet",
      "cast": []
    },
    "life12": {
      "series": "A Day with Riefe",
      "note": "As the sky outside the round windows turns indigo, lights come on in the library and the bedroom upstairs.",
      "area": "rivulet",
      "cast": []
    },
    "life13": {
      "series": "A Day with Riefe",
      "note": "A fern in a field guide and a real fern beside it. A slight tilt of the magnifying glass casts a rainbow across the frond.",
      "area": "rivulet",
      "cast": [
        "Riefe"
      ]
    },
    "life14": {
      "series": "A Day with Riefe",
      "note": "Just one bite while the tea cools to the perfect temperature.",
      "area": "rivulet",
      "cast": [
        "Riefe"
      ]
    },
    "life15": {
      "series": "A Day with Riefe",
      "note": "Over a cup of tea, Riefe looks across the bridge. From this seat, the university clock tower is in view.",
      "area": "rivulet",
      "cast": [
        "Riefe"
      ]
    },
    "central2": {
      "series": "People of the City",
      "note": "A letter in one hand, a parcel in the other. As Nina dashes out of the post office, flower petals swirl up from the square.",
      "area": "central",
      "cast": [
        "Nina"
      ]
    },
    "university2": {
      "series": "People of the City",
      "note": "Eric’s finger stops at a line in an old book. Chin still in hand, Noah leans closer.",
      "area": "university",
      "cast": [
        "Eric",
        "Noah"
      ]
    },
    "valmont2": {
      "series": "People of the City",
      "note": "At dusk, neighbors arrive on the stone steps with baskets of flowers and freshly picked vegetables. Seraphina opens her arms to welcome them.",
      "area": "valmont",
      "cast": [
        "Seraphina"
      ]
    },
    "rivulet2": {
      "series": "People of the City",
      "note": "Klaus listens to Riefe on the terrace. Beside the tea, a scone sits untouched.",
      "area": "rivulet",
      "cast": [
        "Riefe",
        "Klaus"
      ]
    },
    "aurora2": {
      "series": "People of the City",
      "note": "Allen holds out a hand, and Sanae mirrors the gesture. Behind them, the path to the shrine branches off the road.",
      "area": "aurora",
      "cast": [
        "Allen",
        "Sanae"
      ]
    },
    "forge2": {
      "series": "People of the City",
      "note": "Sunlight flickers across the floor through the leaves in the garden. At the tip of Rei’s brush, light falls on the painted trees, too.",
      "area": "forge",
      "cast": [
        "Rei"
      ]
    }
  }
};
const bios={
  "char04": [
    "Scholar of magic and alchemist",
    "Great Tree House",
    "Riefe is the sixth generation of the Verdier family to inherit the library and workshop inside the trunk of the Great Tree. From deciphering grimoires to repairing tools, Riefe takes on so many jobs that people in town fondly speak of “the Verdier who can help with anything.”",
    "When it’s time for tea, Riefe remembers just how each guest likes it. Honey and walnut scones are an everyday favorite. For a celebration, it has to be pear tart.",
    0
  ],
  "char01": [
    "Mail carrier",
    "Central Market Post Office",
    "Pink hair bouncing, mailbag on her left hip, Nina delivers letters and parcels all over Folio. Her rounds take her up to the university and deep into the woods to the shrine.",
    "Nina is often in a bit of a rush, yet she works ancient magic with remarkable finesse. To her, the steps she learned at home as a child seem perfectly ordinary.",
    2
  ],
  "char02": [
    "Riefe’s assistant",
    "Great Tree House",
    "Klaus lives nearby and walks over to the workshop in the Great Tree to get things ready for investigations and put the records in order. Calm and courteous, he has a way with clients, too.",
    "He was once a trusted aide to the Demon King’s family. There was a time when he and Riefe were rivals in the hunt for the family treasure, and neither would give an inch.",
    1
  ],
  "char03": [
    "Descendant of the Demon King",
    "The western residence",
    "Seraphina carries the pride of the Demon King’s family in the west of town, where traces of the old walls remain. With her long, silvery violet hair and her black and red attire, she values dignity above all when she appears in public.",
    "She can be a little too eager to impress, but her wish to protect the people of Valmont is genuine. In turn, they cherish her as a symbol of their district.",
    0
  ],
  "char06": [
    "Librarian at Folio University",
    "University Library",
    "Look for gray hair and a pair of thin, round glasses. Eric can find the one book a student or researcher needs among the vast holdings of the library. He takes his work seriously and can be a little blunt.",
    "As a student, he longed to become a researcher. He attended lectures and went over the material again and again. Now he’s found his place helping others track down the sources they need.",
    2
  ],
  "char11": [
    "Lecturer and researcher at Folio University",
    "University research office",
    "Noah always looks a little sleepy. A reply takes a while and rarely runs to more than a word or two. Bring up an intriguing research question, though, and Noah will astonish you with the detail that follows.",
    "At university, Noah hardly ever seemed to study, yet always came top of the class. Noah has great respect for two former classmates, Eric with his knack for digging up information and Riefe with that wonderfully free imagination.",
    0
  ],
  "char07": [
    "Shrine maiden",
    "Forest shrine",
    "Just north of the East Road, Sanae tends an ancient shrine in the woods on her own. In the oracles she receives, she glimpses signs of several possible futures.",
    "A long line of shrine maidens has handed down these traditions. Without her, the line would end. She still looks after the shrine today, with a keen appreciation for university research and new technology.",
    1
  ],
  "char15": [
    "Traveler",
    "East Road",
    "In traveling clothes, pack in hand, Allen turns up in Folio without warning and slips away again. When he walks with someone, he falls naturally into step beside them.",
    "Allen knows he’s descended from the Hero who once defeated the Great Demon King. He keeps traveling because he wants to see the world for himself.",
    1
  ],
  "char16": [
    "Artist",
    "Canalside studio",
    "In a quiet corner of the Forge District stands a studio with great wide windows. It’s where Rei lives and where each new work takes shape.",
    "Something intriguing, something beautiful, something a little odd. When a sight like that stirs Rei’s heart, the urge to make something by hand soon follows. Soft-spoken Rei takes everything at an unhurried, steady pace.",
    1
  ]
};
const walks={
  "central": [
    "Market stalls around the fountain",
    "Stalls selling vegetables, bread, flowers and secondhand books ring the fountain. Whether there’s a festival on or it’s just a day for shopping and meeting friends, this is where the people of Folio gather.",
    "The post office",
    "At the southeast corner of the square, a golden envelope gleams under a blue awning. This is the post office where Nina works.",
    "Roads lead from the square to the five other districts. It takes about 30 to 45 minutes to walk to the outskirts."
  ],
  "university": [
    "The clock tower and the hilltop library",
    "Climb the hill from Central Market and a stone clock tower comes into view. As the Great Library grew into a university, the people of Folio built the tower in the hope that knowledge would usher in a new age.",
    "Folio University",
    "Look up at the clock tower from the south gate. Stone cloisters stretch out to either side. The west wing on your left houses the University Library. Research offices and lecture halls occupy the east wing on your right.",
    "Head north from Central Market and climb University Hill. The main gate is 5 to 10 minutes away on foot."
  ],
  "valmont": [
    "The Demon King’s former domain",
    "Walk west from the market and the shops grow farther apart. Among the old houses and trees you’ll see stone bridges and traces of the city walls. This land once belonged to the Demon King.",
    "Seraphina’s residence",
    "Seraphina lives in a corner of the old castle beneath a row of pointed blue roofs. Turn around in the front garden and you’ll see houses following the curve of the old walls.",
    "Head west from Central Market, cross the stone bridge and pass through the old gate. From the square in front of the district council, take the slope on the right up to the residence."
  ],
  "rivulet": [
    "The waterside café and the Great Tree House",
    "The blue awning and teapot sign mark a café that’s been here for generations. Look north-northeast from the shady terrace and you’ll catch a glimpse of the university clock tower beyond a footbridge and red rooftops.",
    "The Great Tree House",
    "From the café, head southwest across the stone bridge. Go around the bend in the canal and turn onto a path a few houses farther along. The tree shading the terrace is behind you now. Ahead, round windows appear in the trunk of another great tree, Riefe’s home. The wooden door opens into a library and magical workshop, with a tea table for guests. Upstairs are bookshelves and a bed.",
    "Walk southwest from Central Market. The café is 2 to 3 minutes away, and the Great Tree House about 3 minutes farther on. The path leads to the West Road."
  ],
  "aurora": [
    "The forest road into Folio",
    "The East Road winds through the woods and the outskirts of Folio. Travelers, merchants and students come this way in great numbers. The houses draw closer together until at last the road opens onto Central Market.",
    "The forest shrine",
    "As you approach Folio from the east, a narrow path leads into the woods on your right. Follow it north to a torii gate and stone steps. The quiet shrine among the trees has stood here since long before the city took shape.",
    "Follow the East Road east from Central Market, then turn north into the woods to reach the shrine Sanae tends."
  ],
  "forge": [
    "Waterwheels and workshops",
    "Follow the eastern canal downstream to a large waterwheel turning beside a workshop with heavy timber beams. Farther out, near the edge of town, you’ll find workshops with furnaces and warehouses full of supplies.",
    "Rei’s studio",
    "Take a side street just before you reach the workshops. Here you’ll find Rei’s home and studio, where large windows look out onto a small garden.",
    "Head southeast from Central Market. Follow the eastern canal downstream to the workshops."
  ]
};
const ties=[
  [
    [
      "char04",
      "char06",
      "char11"
    ],
    "University classmates",
    "Riefe went back to the workshop, Eric became a librarian and Noah stayed on at the university to do research. All three studied together at Folio University."
  ],
  [
    [
      "char04",
      "char02"
    ],
    "It began with a treasure hunt",
    "Riefe and Klaus started out as rivals in the hunt for the treasure of the Demon King’s family. As their investigation took them further, they joined forces. Today they’re partners who trust each other’s judgment."
  ],
  [
    [
      "char02",
      "char03"
    ],
    "Still “Lady Seraphina”",
    "Klaus left his post of his own accord, but he still calls the woman he once served “Lady Seraphina.”"
  ],
  [
    [
      "char01"
    ],
    "A mailbag full of connections",
    "From the post office at Central Market, Nina makes her way to the university, the forest shrine, the western residence and the studio. Her rounds bring her into contact with people in every district."
  ],
  [
    [
      "char06",
      "char11"
    ],
    "Between office and library",
    "As a student, Eric worried that he could never match Noah’s talent. Now Noah depends on Eric’s skill at tracking down and organizing research materials."
  ],
  [
    [
      "char03",
      "char15"
    ],
    "Heirs to an old conflict",
    "Seraphina is descended from the Great Demon King. Allen is descended from the Hero who stood in that king’s way."
  ],
  [
    [
      "char04",
      "char03"
    ],
    "A name for a friend",
    "The treasure of the Demon King’s family brought these two together. For all the importance Seraphina places on formality, Riefe simply calls her “Sera.”"
  ],
  [
    [
      "char07"
    ],
    "The shrine and the university",
    "University research has changed daily life throughout Folio. Sanae keeps the ancient tradition of the oracles alive while following the latest discoveries at the university."
  ],
  [
    [
      "char16"
    ],
    "An artist among the workshops",
    "Rei runs a studio in a quiet corner of the district where the artisans work. What takes shape in the studio each day depends on what catches Rei’s imagination."
  ]
];
