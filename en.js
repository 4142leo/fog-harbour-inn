window.EN = window.EN || {};
EN.ui = {
  room: {n: "Ordinary room", s: "Sea-facing room", x: "Turn away"}, ask: {bag: "Check the bag", hand: "Check the hands", where: "Where from", why: "What for"},
  reply: {n: "You hand over the key to an ordinary room.", s: "You hand over the key to a sea-facing room.", x: "You close the register."},
  night: n => `Night ${n}`, nightWord: n => `Night ${["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven"][n]}`, sep: ". ", title: "Fog Harbour Inn",
  rules: "House rules", rulesFoot: m => `When rules conflict, later rules override earlier ones.<br>Take in at least ${m} ${m === 1 ? "guest" : "guests"} each night.`, back: "Back to the desk",
  tide: "Tide table: high tide each night", tideSub: "The cover says Noah Crane. Every page has small numbers in pencil along the edge.", tonight: "(tonight)", tideBtn: "Tide table",
  book: "Old pages of the register", bookEmpty: "Nobody has signed in yet today. The pages before these were torn out.", bookBtn: "Turn back the pages",
  introAlt: "A rainy night, someone standing at the inn door", introTop: "It's your first night on the desk. The clerk before you never came to hand over. They only left a sheet of paper on the counter.",
  introHow: (o, d) => `Six guests a night. The register and a guest's looks are free to read. <b>Checking the bag, checking the hands, and asking a question each burn one measure of lamp oil.</b> When ${d} ${d === 1 ? "measure is" : "measures are"} left, the lamp dims and you can't make out faces.`,
  introSmall: (m, f) => `A dim lamp only keeps you from seeing. It won't lie to you. A wrong room costs 2 reputation and turning away the wrong guest costs 1. If it reaches zero, don't come back. Housing fewer than ${m} costs 1 more. A night with no mistakes earns 1.${f ? ` When a new night starts, your reputation is brought back up to at least ${f}.` : ""}`,
  start: "Begin Night One", eveAlt: "The inn door on a rainy night", lift: r => `Reputation restored to ${r}.`, open: "Open the door",
  oilAria: o => `Lamp oil: ${o} ${o === 1 ? "measure" : "measures"} left`, oil: o => `Oil ${o}`, mute: "Mute", unmute: "Sound on", soundAria: "Sound toggle",
  guestAlt: "A guest at the desk", dark: "The lamp is too dim. You can't make it out.", name: "Name", from: "From", note: "Note",
  match: k => `${k} ${k === 1 ? "match" : "matches"} left: the next look won't burn oil.`, left: k => `${k} ${k === 1 ? "room" : "rooms"} left`, bossRoom: "The room at the very back",
  mornAlt: "The inn the next morning", morning: n => `The morning after Night ${n}`, rep: (a, b) => `Reputation ${a} → <b>${b}</b>`,
  bonus: ". No mistakes all night, plus 1.", short: h => `. Only ${h} housed, minus 1.`, lose: p => `Minus ${p}.`,
  kind: "The rule was clear. You gave him the key anyway.", full: "House Rule 9: the sea-facing rooms are full. Ask the one from the sea to come back tomorrow.",
  why: (r, t, c) => `House Rule ${r}. You should ${t === "x" ? "have turned them away" : "have given them " + (t === "n" ? "an ordinary room" : "a sea-facing room")}. ${c}.`,
  dead: "You never met the owner, not once. This morning your coat is folded on the counter with a one-way ticket pressed under it.", retry: "Try this night again",
  next: n => `Get ready for ${EN.ui.nightWord(n)}`, handover: "Hand over the desk",
  sideKind: "You broke the rules for a bunch of dried flowers. In the register, next to your name, someone has drawn a small wavy line.",
  sideAll: k => `All ${["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][k] || k} of the guests from the sea got a sea-facing room. There's a bucket of fish at the door. No one says who left it.`,
  sideNone: "None of the guests from the sea got a sea-facing room. The tide is especially high today. It reaches the second step at the door.",
  sideSome: "Some of the guests from the sea got a sea-facing room and some didn't. The man who brings fish says he won't be bringing any to this place.",
  endTitle: n => n === 2 ? "End of two nights" : `End of ${EN.ui.nightWord(n)}`, ending: e => `Ending: ${e}`,
  score: (a, b, r, m) => `Correct: <b>${a} of ${b}</b>. Reputation <b>${r}</b>. About ${m} minute${m == 1 ? "" : "s"}.`,
  demo: "The demo ends here. The note for Night Three is already pinned up: <b>“More shadows than people. Don't turn them away yet. Check the register: if the number written matches, they're one family.”</b> You read it twice. It's your own handwriting.",
  again: "Do you want to play Night Three?", yes: "Yes", no: "No", wip: "Work in progress: the later nights are still being made.",
  postcard: "That autumn, Thomas Lowe sent a postcard with one line on it: “She arrived.” The postmark was from the seaside. The date was blank.",
  endHint: "The room you gave the owner decided this ending. The other two answers lead to the other two endings.",
  together: "That autumn, the house at the end of the street was empty. The neighbors said Thomas Lowe had moved to the seaside, and put two chairs by the window.",
  copy: "Copy playtest result", local: "The result is stored only on this device. It is not sent anywhere.", copied: "Copied. You can paste it to whoever made the game.", replay: "Play again from the start",
  copyText: (e, a, b, r, f, m, o, again, w) => `Fog Harbour Inn ${e ? "(ending: " + e + ")" : "demo"}: correct ${a}/${b}, reputation ${r}, retries ${f}, about ${m} min, oil left ${o}, ${again === null ? "" : `wants Night Three: ${again || "no answer"}, `}wrong: ${w || "none"}`,
  lang: "中文"
};
EN.rules = [
  "The living get an ordinary room.",
  "Those from the sea get a sea-facing room. First check the hands for webbing, then the body and the bags for sea water or salt. Rain water doesn't count.",
  "Anyone whose shadow doesn't match their body: turn them away. That is not a guest.",
  "A name that was registered last night and shows up again tonight: turn them away. It can't be the same person.",
  "Anyone who comes looking for a guest, whether they are human or not: turn them away. You can't say which room the guest is in.",
  "If there are more shadows than people, don't turn them away yet. Check the register: if the number written matches the number of shadows, it's one family, so give them an ordinary room. If it doesn't match, follow Rule 3.",
  "If someone keeps their hands hidden or wrapped and won't let you see them, check the tide table in the drawer: if they can tell you the time of tonight's high tide, they are from the sea. If they get it wrong or can't say, treat them as living. If their gloves come off, this rule doesn't apply. This rule only sorts the living from those of the sea. All the other house rules still apply.",
  "A guest who has stayed here before has come again (last night's guests don't count). Handle them now the way they should have been handled then, no matter what you actually gave them, and no matter what they look like now.",
  "Only two sea-facing rooms are left. Once they are full, turn away anyone from the sea and ask them to come back tomorrow."
];
EN.eve = {
  2: "Two more notes on the wall. The handwriting is different from yesterday's. The paste is still wet.",
  3: "One more note on the wall. You read it twice. It's your own handwriting, but you don't remember writing it.",
  4: "The power is out in town. The corridor lamps are dark. Only the oil lamp at the desk is lit, and it has just eight measures of oil. There's a box of matches in the drawer now, and a tide table with Noah Crane's name on the cover. The new note is tucked inside the tide table.",
  5: "There's a new note at the foot of the stairs. The writing is neat and different from all the others. It is signed “The Owner.” You've worked here five days and haven't met him.",
  6: "The water has risen to the second step at the door. Upstairs, the floors in some of the sea-facing rooms are soaked through and can't be used. The note is pinned to the wall just above the water mark.",
  7: "No new note on the wall tonight. A key lies on the counter. The tag on it says “Owner.” All nine rules so far are still in force."
};
EN.tide = {
  4: "2:40 a.m.",
  5: "3:25 a.m.",
  6: "4:10 a.m.",
  7: "4:55 a.m."
};
EN.special = {
  doctor2: "He picked up his medical bag and left. At noon Dr. Moss from upstairs came down and asked if anyone had called his name at the door last night. Three times.",
  doctor2n: "This morning Dr. Moss came down for breakfast and said he had to get back to the hospital to hand over. At noon the Harbour Board Hospital phoned. Dr. Moss had been on duty the past two days and hadn't left once.",
  tobyFull: "You tell him the sea-facing rooms are full and to come back tomorrow. He grips his hands tight in his pockets and nods. At ten past four, a row of heads comes up out of the water and looks toward the pier for a long time.",
  barefootS: "She went back out through the window before dawn. On the windowsill, shells had been laid out to spell “thank you,” in a neat row.",
  barefootN: "She curled up beside the wash basin all night. In the morning you carried her back to the shore. A line of small crab tracks followed you all the way.",
  gloves5: "This morning there are two chairs side by side at the window of the sea-facing room again. The cup on the table is full of sea water, with the dried sea lavender in it, as if it had never been taken away.",
  ruth: "Ruth Watts got up very early and stood at the door until the sun came up. She left the coat at the desk and said he forgets it every time. You turned to pour tea. When you came back the coat was gone, and there was a ring of water under the coat rack.",
  repeatCall: "This morning Stonebridge phoned. It was Arthur Peel's wife, asking why he still wasn't home.",
  repeatScrub: "You hold the receiver and hear someone scrubbing the floor upstairs.",
  husbandN: "Thomas Lowe sat by the window until dawn. You took the long gloves you'd found up to him. They had split. He asked whether she'd said anything when she left.",
  husbandX: "Thomas Lowe sat by the window until dawn. The chair beside him stayed empty. When he checked out he said maybe he'd got the date wrong."
};
EN.ending = {
  n: {
    name: "Shore",
    t: "After that winter, the sea-facing rooms became storage and the windows were boarded up. The guests all came by road. They complained the beds were hard and breakfast was late. Breakfast moved to half past six. The owner fried the eggs himself, and they were bad. You worked the desk three more years and never saw webbing again.",
    all: "Only on nights of high tide, someone still knocks softly on the boarded window. Three knocks and it stops. It doesn't sound like they want to come in. More like saying hello.",
    none: "The people at the fishing port say the sea has been calm ever since. A little too calm. The man who brings fish doesn't come anymore.",
    some: "Sometimes you wake in the middle of the night and hear wet footsteps in the corridor. They stop at the storage room door."
  },
  s: {
    name: "Sea",
    t: "The owner never came downstairs again. You open the register at the desk. Every page ends with a name and a wavy line beside it: Harold Vance, and a few from before him. The last page has your name. The wavy line is already drawn.",
    all: "That evening the man who brings fish came. This time he called you boss.",
    none: "You look at your hands. The skin between your fingers is still dry. But tonight's tide, you no longer need the table for.",
    some: "The tide at the door comes and goes, and you notice you're counting it. Counting it exactly."
  },
  x: {
    name: "Desk",
    t: "When winter was over, you quit. Before leaving, you wrote a note with the pen the owner left behind and pressed it down on the counter. The next winter, the new night clerk started work. The clerk before them never came to hand over. They only left a sheet of paper on the counter.",
    all: "It was your handwriting. Rule Two was written with special care.",
    none: "It was your handwriting. Rule Three was underlined twice.",
    some: "It was your handwriting. After Rule Nine there was one more line, the ink newer: “The night the owner comes, you decide for yourself.”"
  }
};

EN.guests = {
 "salesman": {
  "name": "Arthur Peel",
  "from": "Stonebridge",
  "note": "One. One night.",
  "hello": "“Got a room? Any room. Nine hours on the coach, and I can't feel my backside.”",
  "look": "His shoes are caked with dry mud. His shadow lies flat against the wall, as it should.",
  "bag": "“Look, look, twelve of them, every one for a different job.” The case holds brushes and a catalog, nothing else. All dry. It smells of wood.",
  "hand": "He spreads his hands out for you. Ink on the knuckles. Nothing between the fingers.",
  "where": "“Stonebridge. The one with the bridge. Say, why's the air so salty round here?”",
  "why": "“Selling brushes. What do you wipe this desk with, anyway? Never mind, tomorrow. I've a coach to catch in the morning.”",
  "clues": [
   "The shadow is normal",
   "No webbing between the fingers"
  ],
  "out": {
   "n": "Arthur Peel checked out at seven and nearly missed his coach. He pushed a catalog on you, the corner of page six folded down. It is the brush for wiping desks.",
   "s": "You go up to wake Arthur Peel. The door is unlocked and the bed is wet. All twelve brushes are lined up on the table, none missing. The coach he wanted left at ten past seven.",
   "x": "Arthur Peel sat on the bench on the porch until morning, the case in his lap. The milk cart came by and took him to the station."
  }
 },
 "sailor": {
  "name": "Eli Watts",
  "from": "(smudged)",
  "note": "One. One night.",
  "hello": "“Got a room. I got your floor wet.”",
  "look": "His coat keeps dripping. A ring of water has gathered on the floor. He looks down at it. He does not offer to wipe it.",
  "bag": "A burlap sack. Untied, it is coarse salt, maybe five pounds. “For the road.”",
  "hand": "He thinks about it before he puts a hand on the counter. A thin web of skin joins the fingers.",
  "where": "“Over there.” He points out the window. You look a long while. There is only the sea.",
  "why": "“Came up to walk. You forget the road if you don't use it for years. Last time I ended up in somebody's henhouse.”",
  "clues": [
   "There is webbing on his hand",
   "All he carries is a sack of salt"
  ],
  "out": {
   "s": "Eli Watts left on the ebb tide. He paid for the room with three shells, washed very clean. You open the drawer to put them away and find that the night clerks before you had taken the same kind.",
   "n": "Eli Watts never came downstairs. On the sheets lies a man shaped in salt, the pillow still dented. The washbasin has dried until it cracked.",
   "x": "A line of water runs from the door to the sea, stopping many times along the way. It was still wet when you swept in the morning."
  }
 },
 "courier": {
  "name": "Clara Finn",
  "from": "(smudged)",
  "note": "One. Until the rain stops.",
  "hello": "“Just one room, any kind. I'm sorry, I've wet your floor.”",
  "look": "She is soaked from head to foot, the umbrella missing several ribs. Her shadow shivers along with her.",
  "bag": "Half a bag of letters, all pulped. “That's it, that's my pay docked.” Ink has run everywhere. There is no salt on the paper.",
  "hand": "Her hands are white with cold. Between the fingers it is clean. She rubs them twice and grabs the umbrella again.",
  "where": "“The post office up the hill. The road's out, so I came round through the woods. Fell twice.”",
  "why": "“Delivering letters. I'll go when the rain stops, I will, I won't hang about.”",
  "clues": [
   "It is rain water, no salt",
   "No webbing between the fingers"
  ],
  "out": {
   "n": "Clara Finn spread the letters out one by one beside the stove and dried them until eight before she left. One got scorched. She begged you not to tell.",
   "s": "Clara Finn is not in her room. The mailbag is. The letters have dried, and the addresses have been rewritten, with street names and house numbers from the bottom of the sea.",
   "x": "Clara Finn walked off into the rain again. For the rest of that week no post came."
  }
 },
 "lady": {
  "name": "Vera Hope",
  "from": "The city",
  "note": "One. One night.",
  "hello": "“Good evening, we'd like a room... I, I mean me. Just me.”",
  "look": "She sits very straight. The shadow on the wall behind her cannot sit still.",
  "bag": "Three pairs of gloves, all the same size. “Better to bring extra. When things get busy, there are never enough hands.”",
  "hand": "Both hands rest neatly on the counter, very clean. While you look down, the bell beside her rings once.",
  "where": "“The city.” You ask which one. “Any will do. Which would you prefer?”",
  "why": "“When everyone is asleep, then... no, I mean, I'd like an early night too.”",
  "clues": [
   "The shadow has several hands",
   "One person carrying three pairs of gloves"
  ],
  "out": {
   "x": "Vera Hope said that was quite all right, thank you. After she left, the shadow stayed on the wall another hour, and you never dared go up to top off the lamp oil.",
   "n": "At breakfast every guest said someone had tried their door handle at two in the morning. You went up. There was a handprint on every handle.",
   "s": "Vera Hope's bed was never slept in. The window of the sea-facing room is open, and on the outside of the frame are six handprints."
  }
 },
 "gloves": {
  "name": "Margaret Lowe",
  "from": "East of the reef",
  "note": "One. One night.",
  "hello": "“The desk is still the same one. You're new, aren't you, young man?”",
  "look": "Long gloves, a pearl necklace. Every couple of sentences she stops and takes a deep breath.",
  "bag": "A change of clothes, and a large bottle of sea water. “Don't touch that one. I need it tonight.”",
  "hand": "She draws her hands back. “The gloves stay on. I crack when I dry out, and it's not pretty.”",
  "where": "“A little past the reef.” You look at the map on the wall. Past the reef there is no land.",
  "why": "“He always got here first, and sat at the sea window waiting for me. I'm a bit early this time.”",
  "clues": [
   "East of the reef there is only sea",
   "She carries a bottle of sea water"
  ],
  "out": {
   "s": "Margaret Lowe sat at the window until morning. The bed was not touched. She left a pearl for the room and asked whether you could keep this one from other guests for now.",
   "n": "The kettle and washbasin in the ordinary room were both empty. Margaret Lowe left before dawn, a glove forgotten beside the bed, dried until it cracked.",
   "x": "Margaret Lowe asked if she could at least borrow a basin. You said no. She pulled her gloves up and let herself out."
  }
 },
 "hat": {
  "name": "J. J. Gray",
  "from": "The north",
  "note": "One. A long stay.",
  "hello": "“Good evening. One guest for lodging. A quiet room, if you would be so kind. Thank you.”",
  "look": "He holds a bowler hat in his hand. The shadow on the wall wears a tall one.",
  "bag": "The case is empty. He says one does not own much. The shadow inside the case is packed full, the lid barely closes.",
  "hand": "His hand is very cold, otherwise ordinary. When you look at his hand, the shadow puts its own hand behind its back.",
  "where": "“One comes from the north.” The shadow's mouth moves half a beat late.",
  "why": "“One wishes to settle somewhere for a long stay. One takes up no room whatsoever, you may rest assured.”",
  "clues": [
   "The shadow's hat is not the one in his hand",
   "The shadow speaks half a beat late"
  ],
  "out": {
   "x": "J. J. Gray put on his hat and left. Passing under the streetlamp, the shadow walked in front, and he followed behind.",
   "n": "J. J. Gray checked out in the morning and returned the key. The cleaner came down to say someone was still stuck to the wall in the room, and would not leave.",
   "s": "J. J. Gray never came downstairs. On the wall of the sea-facing room there is now a shadow of a tall hat. You scrubbed it with soap for half an hour. It will not come off."
  }
 },
 "scholar": {
  "name": "Noah Crane",
  "from": "The university",
  "note": "One. Two nights.",
  "hello": "“Excuse me... your walls... are the walls thick?”",
  "look": "He clutches a paper tube and his hands shake. The shadow on the wall clutches one too, shaking the same way.",
  "bag": "Inside the tube are tide tables, forty-odd sheets, every one with the same date. “You can see it too, can't you?”",
  "hand": "Pencil graphite all over, clean between the fingers, palms sweating.",
  "where": "“The university. Used to be. They told me to go home and rest, rest until... they didn't say until when.”",
  "why": "“Measuring the tide. Four centimeters short. Eleven times I measured it, four centimeters short every time. Where did those four centimeters go?”",
  "clues": [
   "The shadow shakes just as he does",
   "No webbing between the fingers"
  ],
  "out": {
   "n": "Noah Crane came down and ate three eggs, and said he had actually slept last night. When he finished he borrowed a ruler from you and went out to measure again.",
   "s": "Noah Crane is not in his room. The wall is covered in numbers, from the headboard all the way to the window. The last few are written on the outside of the glass.",
   "x": "Noah Crane walked toward the sea with the paper tube in his arms, counting his steps as he went. After that nobody saw him."
  }
 },
 "painter": {
  "name": "Dora Quinn",
  "from": "The next town",
  "note": "One. Sea-facing room requested.",
  "hello": "“I want the room that sees the sea! I came to paint the sunrise. What am I supposed to paint if I can't see the sea?”",
  "look": "Her smock is covered in paint. The shadow wears a beret too, tilted the same way.",
  "bag": "An easel, canvases, and half a loaf of bread. “That's for rubbing out charcoal. Fine, you can eat it too.” The paints are all dry.",
  "hand": "Freshly washed, with a little oil paint still between the fingers. “Blue is the hardest to wash off, see?”",
  "where": "“The next town, came on foot. Painted three cows on the way, one wouldn't keep still. Drove me mad.”",
  "why": "“My cousin told me not to come, said the sea's strange here. She can't even swim. What does she know about the sea?”",
  "clues": [
   "The shadow is normal",
   "No webbing between the fingers"
  ],
  "out": {
   "n": "Dora Quinn complained through the whole breakfast that her room had no view of the sea. Then she finished her painting at the door, said the light was passable, and paid for the room with it.",
   "s": "Dora Quinn is not in her room. The painting is still wet. It shows this window as seen from the sea, with herself sitting beside it.",
   "x": "Dora Quinn said this inn has no eye for anything, dragged her easel off and took a room elsewhere."
  }
 },
 "repeat": {
  "name": "Arthur Peel",
  "from": "Stonebridge",
  "note": "One. One night.",
  "hello": "“Got a room? Any room. Nine hours on the coach, and I can't feel my backside.”",
  "look": "His shoes are caked with dry mud. His shadow lies flat against the wall, as it should.",
  "bag": "“Look, look, twelve of them, every one for a different job.” The bristles are all wet, and a layer of water has collected under the case.",
  "hand": "He spreads his hands out for you. The ink is on the same knuckles as last night. He rubs at it a few times. It will not come off.",
  "where": "“Stonebridge. The one with the bridge. Say, why's the air so salty round here?”",
  "why": "“Selling brushes. What do you wipe this desk with, anyway? Never mind, tomorrow. I've a coach to catch in the morning.” He blinks, the left eye first, the right one catching up.",
  "clues": [
   "The same name is in last night's register",
   "Every word is the same as last night"
  ],
  "out": {
   "x": "In the morning Stonebridge telephoned. It was Arthur Peel. He said he got home yesterday, and asked whether anyone had found his brushes. One was missing.",
   "n": "In the morning Stonebridge telephoned. It was Arthur Peel. He said he got home yesterday, and asked whether anyone had found his brushes. You hold the receiver and hear someone upstairs scrubbing the floor.",
   "s": "There is no one in the sea-facing room. Twelve wet brushes are laid out on the bed in the shape of a man, with the blanket pulled over them."
  }
 },
 "barefoot": {
  "name": "(a wavy line, drawn)",
  "from": "(a bigger wavy line)",
  "note": "One.",
  "hello": "She opens her mouth and what comes out is the sound of the tide going out. She seems to think you understand.",
  "look": "A row of wet bare footprints from the door to the counter. A small puddle has formed where she stands.",
  "bag": "She has no luggage. You ask twice. She pulls a small crab out of her sleeve and sets it on the counter for you.",
  "hand": "There is webbing between her fingers, half transparent. When she notices you looking, she spreads them so you can see.",
  "where": "She presses her palm to your ear. Inside is the sound of waves.",
  "why": "She mimes sleeping, then something very large, too big for both arms. Then she crouches down behind the counter to hide.",
  "clues": [
   "There is webbing on her hand",
   "Her palm holds the sound of waves"
  ],
  "out": {
   "s": "She went back out the window before dawn. On the sill, in shells, she spelled out “thank you”. The second “thank” is only half done, probably because the shells ran out.",
   "n": "She curled up beside the washbasin all night. There was not enough water, and by morning she hardly moved. You carried her back to the shore and waited a good while before she swam away.",
   "x": "She stood at the door until past midnight. Then something very large came up from the sea. When you looked again, only a small crab was left at the door."
  }
 },
 "hunter": {
  "name": "Martin Thorne",
  "from": "The whaling station",
  "note": "One. No breakfast needed.",
  "hello": "“Who dripped water on the floor?”",
  "look": "He carries a very long case on his back. He does not look at you. He follows the trail of water on the floor all the way to the foot of the stairs.",
  "bag": "A harpoon, well kept. A scale is caught on the barb, bigger than your hand. “Don't touch.”",
  "hand": "All calluses. A man's hands. He pulls them back, annoyed that you looked so long.",
  "where": "“The whaling station. Closed.” You ask how long ago. He does not answer.",
  "why": "“They come ashore and stay here. Everyone on the pier knows it. Which room?”",
  "clues": [
   "The first thing he asks, coming in, is who dripped the water",
   "He wants you to tell him the guests' room numbers",
   "He carries a harpoon"
  ],
  "out": {
   "x": "Martin Thorne kicked at the door twice and cursed all the way to the end of the street. By dawn his case was floating on the sea, lid open.",
   "n": "In the night someone knocked on every door, one by one. In the morning there is a harpoon driven into the door of the sea-facing room, and water all down the corridor.",
   "s": "You gave him the sea-facing room, and the one next to it is a sea-facing room too. In the morning there is a harpoon driven into the next door, and water all down the corridor."
  }
 },
 "husband": {
  "name": "Thomas Lowe",
  "from": "The end of the street",
  "note": "One. Maybe two.",
  "hello": "“Sorry, it's so late. My wife should be here already. She walks faster than I do.”",
  "look": "An old suit, a little creased, the tie knotted neatly. He holds a bunch of dried sea lavender. His shadow is like him, shoulders drooping.",
  "bag": "A photograph. On the back is written “By the sea window, the fortieth year.” “She doesn't like this one. Says her face looks too dry.”",
  "hand": "Very thin, dry between the fingers. The ring is too loose, so he keeps it in his pocket. He takes it out to show you.",
  "where": "“The last house on the street. We used to live up the hill, but it was too far for her to come back, so I moved down.”",
  "why": "“We meet one day a year. She dries out easily, always wears long gloves, you'd remember if you saw them. I'm sorry, I talk too much.”",
  "clues": [
   "He says his wife should be here already",
   "He has come to find his wife"
  ],
  "out": {
   "x": "Thomas Lowe said that was all right, rules are rules. He left the flowers on the counter and asked you to find a cup for them, one filled with sea water.",
   "n": "Thomas Lowe sat up all night in the ordinary room, without sleeping. He asked whether the sea was just on the other side of the wall. You said it was.",
   "s": "At the sea window there are two chairs side by side, the flowers in a cup of sea water, a pair of long gloves hanging on a chair back, still dripping. They ordered two breakfasts. One had to be very salty."
  }
 },
 "carter": {
  "name": "Martha Carter",
  "from": "The orchard behind the hill",
  "note": "Three. One night.",
  "hello": "“Three of us, one room is fine. Our old man doesn't take up a bed. He likes to sit in a chair.”",
  "look": "An old woman, her son behind her. Three shadows on the wall. The extra one wears a fisherman's cap and stands beside her.",
  "bag": "A basket of apples and three thermos flasks. “One each. His you can just leave be.” Everything is dry.",
  "hand": "Rough hands, clean between the fingers. Three hands sway on the wall behind her. She slips you an apple. Her son says, “Mother, he wants to look at your hands.”",
  "where": "“We grow apples, back of the hill. Since he passed we come down to see the sea every year on this day. He used to work the boats.”",
  "why": "“To see the sea. Not a sea-facing room, though. He says if he looks too long he'll want to go back.”",
  "clues": [
   "The register says three, and there are three shadows on the wall",
   "The number matches. A family"
  ],
  "out": {
   "n": "The Carters ordered three breakfasts and one went untouched. The old woman wrapped up the egg and took it with her. He was like that on the boats, she said. Never ate breakfast.",
   "s": "In the night the window of a sea-facing room opened by itself. Mrs. Carter said in the morning that he went out last night and did not come back. Her son kept apologizing to you, as if they had done something wrong.",
   "x": "The Carters walked to the station in the rain. The shadow in the fisherman's cap stopped at the door for a moment, as if taking down the house number."
  }
 },
 "fisher": {
  "name": "Oona Blake",
  "from": "North Bay",
  "note": "One. One night.",
  "hello": "“One room, and the window has to open. I'm not taking my gloves off, mind. It's freezing out there.”",
  "look": "Thick wool gloves, darned many times at the fingertips. Her shadow rubs its hands along with her.",
  "bag": "An iron pail under a cloth. Lift it and there is kelp in half a pail of sea water, a layer of coarse salt settled on the bottom. “For tomorrow's market. It stays fresh soaking. Don't you go poking at it.”",
  "hand": "She pulls her hands up into her sleeves. “I said I'm not taking them off. You want to look at hands, look at your own.”",
  "where": "“North Bay. Came by boat. Whose boat? My own.”",
  "why": "“For tomorrow's market. Stall's paid for. I sell up and go back to North Bay.”",
  "clues": [
   "Sea water and salt in the bag",
   "She keeps her gloves on, so the hands tell you nothing. Look at the bag"
  ],
  "out": {
   "s": "Before it was light, Oona Blake took her pail off to the market. The window in the room stood open and smelled of the sea. She had left a handful of kelp on the desk. “Put it in a soup.”",
   "n": "The window in the ordinary room would not open, and she banged on it all night. In the morning the wool gloves were soaking in the washbasin. She was gone, and the window frame had been pried open from the inside.",
   "x": "Oona Blake walked back to the pier with her pail, cursing the whole way. That evening no boat from North Bay came in."
  }
 },
 "binder": {
  "name": "Roland Heath",
  "from": "The Rivermouth",
  "note": "One. One night.",
  "hello": "“A single room, please.”",
  "look": "Three shadows on the wall behind him. One looks at the register, one looks at you, one looks at the door.",
  "bag": "Three leather cases, all empty. “For books. They'll be full on the way back.”",
  "hand": "Long fingers, nails cut neat and even, dry. When he reaches out, three hands reach out on the wall.",
  "where": "“The Rivermouth. I'm a bookbinder. Lately all they send me is ledgers. Nothing worth binding.”",
  "why": "“Collecting books. I heard you keep a register at the desk, in use for many years. I'd like to see it.”",
  "clues": [
   "The register says one, and there are three shadows on the wall",
   "The number does not match. Not a family"
  ],
  "out": {
   "x": "Roland Heath put on his hat and left. The three shadows lingered at the door a moment. One of them reached out and touched the register on the desk.",
   "n": "In the morning you opened the register. The last few pages had been pressed so flat the writing could no longer be seen. Roland Heath's room was empty. One of the three cases was full.",
   "s": "The window of a sea-facing room was open and Roland Heath was gone. On the table lay a freshly bound book with your name on the cover."
  }
 },
 "doctor": {
  "name": "Edwin Moss",
  "from": "The Harbour Board Hospital",
  "note": "One. Two nights.",
  "hello": "“Good evening. Do you have a quiet room? I've been on shift thirty hours straight.”",
  "look": "Leather gloves, a black doctor's bag. His shadow leans on the wall, not standing quite straight either.",
  "bag": "A stethoscope, gauze, a bottle of disinfectant alcohol, all dry. “If something's wrong with you, tell me tomorrow. I'm off duty.”",
  "hand": "He takes off one glove. The back of the hand is scarred from a burn, patch by patch. Between the fingers it is clean and dry. “Knocked something over in the lab. Stopped hurting long ago.”",
  "where": "“The Harbour Board Hospital. Three people pulled out at the pier this week, and I had to sign for all three.”",
  "why": "“Sleep. The walls in the dormitory are too thin. The man next door counted all night, from one to ten thousand. I can't stand it.”",
  "clues": [
   "The shadow is normal",
   "Glove off, and it is dry between the fingers"
  ],
  "out": {
   "n": "Edwin Moss slept until noon and said it was the best sleep he'd had in three years. He paid for another day and said he'd be back next week.",
   "s": "Edwin Moss did not come down for breakfast. In a sea-facing room only his bag was left on the bed. Inside, the gauze was soaked through and crusted with salt.",
   "x": "Edwin Moss yawned, picked up his bag and left. Later you heard he slept that night in the hospital morgue. He said it was the quietest place."
  }
 },
 "clerk": {
  "name": "Oscar Winter",
  "from": "White Gull Shipping",
  "note": "One. Not staying the night.",
  "hello": "“I'm not staying. One question and I'll go. Has a man come through here lately, soaked through? He owes our company a ship.”",
  "look": "A suit pressed flat, a ledger under his arm. His shadow stands as straight as he does.",
  "bag": "A ledger and a stack of receipts, each one stamped and sorted by date.",
  "hand": "Dry hands, ink from a fountain pen along the edge of the nails.",
  "where": "“White Gull Shipping, head office in the city. I've been to seven harbors this month.”",
  "why": "“Collecting a debt. The note was signed by Eli Watts, eleven years ago. The ship sank long since, yet last week someone saw him in person on the pier.”",
  "clues": [
   "He is asking after a past guest",
   "He has come looking for someone to collect a debt"
  ],
  "out": {
   "x": "Oscar Winter made a note in his ledger and said he would be back. After he left you found an extra receipt on the desk. It was made out to this inn.",
   "n": "In the night someone knocked on the doors along the corridor, one by one, asking for a man named Eli. In the morning Oscar Winter checked out. The ledger had several new lines, copied from the names of the guests.",
   "s": "In the morning a sea-facing room was empty. The ledger lay open on the bed, the last line reading “Collected.” The windowsill was wet."
  }
 },
 "clerk0": {
  "name": "Harold Vance",
  "from": "Here",
  "note": "One. Sea room.",
  "hello": "“Is that chair too high for you? I adjusted it. Did you see the note?”",
  "look": "He wears a night-clerk vest like yours, the name tag taken off. His cuff keeps dripping.",
  "bag": "No luggage, only a ring of keys. He counts them out for you, one by one. One is missing. The sea room.",
  "hand": "He lays his hand flat on the desk as if he knew you would ask. Between the fingers a web has grown. Still thin, the edges red.",
  "where": "“Here. Four years behind this desk.”",
  "why": "“To stay one night. Four years at the desk and never once slept in a sea-facing room. I'm sorry I wasn't there for the handover that day. I couldn't really come ashore by then.”",
  "clues": [
   "Webbing has grown on his hand",
   "He says he can hardly come ashore"
  ],
  "out": {
   "s": "Harold Vance left before dawn. The key to a sea-facing room was back on the desk, and the ring is no longer short. Before he went he stared at the note on the wall for a long time. “You wrote this? I always thought I did.”",
   "n": "Harold Vance dried out all night in the ordinary room. In the morning he sat on the porch looking at the sea. You called him and he did not turn around.",
   "x": "Harold Vance nodded and said that was only right. He had done the same once. He walked toward the pier, and halfway there took off the vest, folded it, and left it on a bench."
  }
 },
 "electric": {
  "name": "Jack Morrow",
  "from": "The power plant in town",
  "note": "One. Waiting for the power.",
  "hello": "“Got a room? The plant says it won't be fixed tonight, told us to find somewhere to sleep. Is this lamp bright enough for you? If not, I've got a flashlight in the truck, though the batteries are nearly dead too.”",
  "look": "Work clothes black with soot, a coil of wire at his belt. His shadow scratches its head on the wall along with him.",
  "bag": "A toolbox: pliers, fuses, a roll of insulating tape, all dry. “Don't touch that little box. Burnt fuses in there. I'm taking them back to show the foreman.”",
  "hand": "He wipes his hand on his trousers first, then holds it out. The palm is black, and between the fingers there is only coal dust.",
  "where": "“The power plant. The big chimney in town. You've hardly got any wire strung out here. No wonder it all goes dark.”",
  "why": "“Waiting for the power. The line along the shore is under water, trips the second you touch it. What time's the tide? How would I know. I only do electricity.”",
  "clues": [
   "The shadow is normal",
   "Only coal dust between the fingers, no webbing"
  ],
  "out": {
   "n": "At three in the morning the corridor light came on for a second, then went out. In the morning Jack Morrow said that was his repair, and insisted you sign the work order.",
   "s": "In the morning a sea-facing room was empty. The toolbox was still there, and every fuse in it had been replaced with a seashell. The power plant phoned to ask if they were missing a man.",
   "x": "Jack Morrow slept the night in his truck with the headlights on until morning. By morning the battery was dead, and you helped push the truck down the slope."
  }
 },
 "shawl": {
  "name": "Annie Rose",
  "from": "Out by the lighthouse",
  "note": "One. Until the tide goes out.",
  "hello": "“Thank you for keeping the light on, so dark as it is. High tide is at 2:40. I'd like to be asleep before then.”",
  "look": "A shawl wraps her up until only her face shows, both hands drawn into a fur muff. The shadow on the wall is quiet and bows its head slightly with hers.",
  "bag": "A small cloth bundle with a comb and a handkerchief. The handkerchief is wet. You can't tell whether it is rain or sea.",
  "hand": "She hugs the muff closer. “My hands are cold. I'd hate for you to touch them.” The hands never come out.",
  "where": "“Out by the lighthouse. The lighthouse didn't light tonight either. Did you notice?”",
  "why": "“Waiting for the tide to go out. When it goes out, someone will come for me.”",
  "clues": [
   "She gives the high tide as 2:40, the same as the tide table",
   "Her hands are hidden in the muff and cannot be seen"
  ],
  "out": {
   "s": "The tide went out before dawn. Annie Rose's room was empty. The muff lay on the pillow with a layer of fine sand inside. That night the lighthouse was lit again.",
   "n": "Annie Rose sat in the ordinary room until morning, looking at the wall as if she could see the sea behind it. She said the one who comes for her came at 2:40 and did not find her. A ring of salt was left on the sheet where she sat.",
   "x": "Annie Rose was not angry. She nodded and went off into the dark. At 2:40 you heard the waves outside strike especially hard."
  }
 },
 "doctor2": {
  "name": "Edwin Moss",
  "from": "The Harbour Board Hospital",
  "note": "One. Two nights.",
  "hello": "“Good evening. Do you have a quiet room? I've been on shift thirty hours straight.”",
  "look": "Leather gloves, a black doctor's bag, even the way he leans on the wall is the same as last night's. Only his leather gloves are new, without a single crease.",
  "bag": "A stethoscope and gauze. The gauze is folded square and has never been used.",
  "hand": "He takes off one glove. The back of the hand is smooth, with no burn scars.",
  "where": "“The Harbour Board Hospital. Three people pulled out at the pier this week, and I had to sign for all three.”",
  "why": "“Sleep. The walls in the dormitory are too thin. The man next door counts all night.” He stops there. “Counted up to where? I forget.”",
  "clues": [
   "The same name was registered last night",
   "The back of his hand has none of last night's burn scars"
  ],
  "out": {
   "x": "He went out with his bag, walking away from the hospital. In the morning the Harbour Board Hospital phoned to ask whether Dr. Moss had been staying with you these two days.",
   "n": "In the morning Dr. Moss came down to breakfast and found another of himself at the table, gloves laid out just the same. Each said he did not know the other.",
   "s": "The sea room was empty in the morning, a doctor's bag on the bed. Opened, it held layer upon layer of kelp, folded as square as the gauze. Against the wall by the bed leaned a shadow that did not stand quite straight."
  }
 },
 "bandage": {
  "name": "Will Hart",
  "from": "Pier Three",
  "note": "One. One night.",
  "hello": "“One room, the cheapest. No need to look at the hands. Wrapped like this you won't see anything.”",
  "look": "Big and solid, both hands bandaged to the wrist. On the wall the shadow's hands are two thick lumps too.",
  "bag": "A canvas bag with a change of clothes and a tin of ointment. The ointment is from the chemist's, label still on.",
  "hand": "He raises his hands. The bandages are wound tight and you can see nothing. “Rope burns, both of them. Don't touch, it hurts.”",
  "where": "“Pier Three, unloading cargo. No work tonight. The line along the shore is under water and the crane won't move.”",
  "why": "“Sleep. High tide? Three, or half past three. We watch the crane, not the tide.”",
  "clues": [
   "The hands are bandaged and cannot be seen",
   "He gets the high tide time wrong. Treat him as living"
  ],
  "out": {
   "n": "Will Hart's snoring could be heard all down the corridor. In the morning he put on fresh bandages and threw the old ones in the bin. They had only blood and ointment on them.",
   "s": "In the night the window of a sea-facing room was opened. In the morning Will Hart was gone, the bandage unwound from the windowsill and hanging outside, coil after coil. The foreman from Pier Three came looking for him.",
   "x": "Will Hart swore, pushed the door open with his elbow and left. Later you heard he slept in the warehouse on the pier, and the bandages were torn up again."
  }
 },
 "photo": {
  "name": "Leo Drake",
  "from": "A photo studio in the city",
  "note": "One. One night.",
  "hello": "“Such good light. Don't make it any brighter, this is just right. May I stand here a moment?”",
  "look": "The lamp is on your right. His shadow also falls on the right, up against the lamp, as if the light came from the left.",
  "bag": "An old camera with the lens cap off. The film in the cartridge has been exposed, every frame black.",
  "hand": "Hands white and clean, no webbing between the fingers. When he reaches out, the shadow on the wall does not move with him.",
  "where": "“The city. The studio is next to the clock tower. We only take pictures at night.”",
  "why": "“One picture of this desk. You needn't come round. I already have your shadow.”",
  "clues": [
   "The lamp is on the right, and so is the shadow",
   "When he reaches out, the shadow does not move with him"
  ],
  "out": {
   "x": "Leo Drake packed up his camera and left. After he went, for a while your own shadow on the wall lagged half a beat behind you.",
   "n": "In the morning Leo Drake's room was empty. On the table lay a photograph of you sitting behind the desk. The wall behind you was bare.",
   "s": "In the morning a sea-facing room was empty. On the pillow lay a photograph of the front of the inn. Behind every window stood a person."
  }
 },
 "harbor": {
  "name": "Glen Cole",
  "from": "The Harbour Board",
  "note": "One. Sea room requested.",
  "hello": "“Harbour Board. Cole. High tide tonight is 2:40, swell four feet. Give me a room where I can hear the sea. I mean to be up and watching.”",
  "look": "Uniform coat buttoned to the top, cap under his arm, heavy gloves on. His shadow on the wall stands as straight as he does.",
  "bag": "A tide table, the same edition as the one in your drawer, and a dead flashlight, its casing without a trace of damp.",
  "hand": "He pulls the glove off. Thick fingers, knuckles all callus, nothing between them. “Seen enough? Thirty years on this harbour and I never grew one of those.”",
  "where": "“The Harbour Board, the building at the very end of the pier. Power's out, the signals can't go out either, so I came to watch the sea myself.”",
  "why": "“Watching the tide. The 2:40 one is the biggest. Every time the power's gone, that one has brought something ashore.”",
  "clues": [
   "The glove comes off, no webbing between the fingers. Rule 7 does not apply",
   "The shadow is normal"
  ],
  "out": {
   "n": "Glen Cole got up at 2:30 and stood at the window until three. When he came back he wrote in the register, “2:40, nothing unusual,” pressing hard on the pen.",
   "s": "In the morning Glen Cole did not come down. The window of a sea-facing room stood wide open. On the table the tide table lay open at today's page, the 2:40 box circled, and beside it in pencil the words “It came.”",
   "x": "Glen Cole said no more. He went to the pier and kept watch alone through the night. In the morning he came back and showed you the tide table. Next time the power goes out, he said, remember to shut the window in a sea-facing room."
  }
 },
 "painter5": {
  "name": "Dora Quinn",
  "from": "The next town",
  "note": "One. Asks for a sea-facing room again.",
  "hello": "“It's me again! That painting I left for the room, where did you hang it? I didn't see it. Give me a sea-facing room this time!”",
  "helloBy": {
   "s": "“It's me again! That room last time, the window... I don't remember it well. I think someone was outside watching me paint. Give me that one again!”",
   "x": "“It's me again! Last time you sent me off, so I stayed somewhere else, and their sea was uglier. You'll let me stay this time, won't you?”"
  },
  "look": "More paint on her smock, and her beret tilted the other way. The beret on her shadow tilts that way too.",
  "bag": "An easel, and a painting tied up with string. “For you. Hang it behind the counter, and don't hang it crooked.” It is a picture of this counter. The paint is dry.",
  "hand": "“You want to see my hands?” She holds them out. Blue in every gap between the fingers, no webbing. “Blue's the hardest to wash off.”",
  "where": "“The next town over! Walked here. Only painted one cow this time, and it held still for me.”",
  "why": "“To paint the sunrise. I missed it last time. I have to get it today, or my cousin will laugh at me.”",
  "clues": [
   "Stayed on Night 2. She should have been given an ordinary room then",
   "Only paint between the fingers, no webbing"
  ],
  "out": {
   "n": "Dora Quinn complained again that she couldn't see the sea. At first light she ran to the door and painted. She got it this time, and pushed the whole canvas at you, saying you had no taste if you wouldn't take it.",
   "s": "Nobody in a sea-facing room in the morning. Her beret sits on the windowsill, the easel faces the sea, and the canvas is one flat stretch of blue. Not a single line on it.",
   "x": "Dora Quinn said you turn away even old guests, and she would write to the newspaper. The letter did come. It had a painting folded inside, of you, with a very sour face."
  }
 },
 "sailor5": {
  "name": "Eli Watts",
  "from": "(smudged, worse than last time)",
  "note": "One. One night.",
  "hello": "“Back again. The shells last time. Did you keep them.”",
  "helloBy": {
   "n": "“Back again. That room last time was too dry.” He coughs, and a little salt comes up.",
   "x": "“Back again. That road last time. Took me a long while.”"
  },
  "look": "The coat still drips, but more slowly now. The puddle on the floor is smaller than last time.",
  "bag": "A burlap sack. The coarse salt inside is down to half. “Ate it on the way.”",
  "hand": "He doesn't hesitate this time. He lays his hand flat on the counter. The webbing is thicker, the color of tea left to steep.",
  "where": "He points out the window, then at the register on the counter, as if they were the same place.",
  "why": "“Someone is looking for me. Says I owe them a ship.” He stops for a long time. “The boat is down there. It's fine.”",
  "clues": [
   "Stayed on Night 1. He should have been given a sea-facing room then",
   "Webbing on his hand"
  ],
  "out": {
   "s": "Eli Watts paid three shells again. This time there was an IOU from White Gull Shipping in the drawer, stamped: paid.",
   "n": "The basin in the ordinary room had cracked dry again. Eli Watts was gone. A man made of salt lay on the sheet, and this one was curled up, as if afraid of the cold.",
   "x": "Eli Watts walked back to the sea, and this time he did not stop on the way. The wet trail at the door in the morning was straight, from the door all the way into the waves."
  }
 },
 "hat5": {
  "name": "J. J. Gray",
  "from": "The north",
  "note": "One. A long stay.",
  "hello": "“Good evening. One was turned out last time, presumably for want of rooms. This time one has come early.”",
  "helloBy": {
   "n": "“Good evening. One stayed very comfortably last time. Part of one is still upstairs, and one has come tonight to collect him.”",
   "s": "“Good evening. One left a hat on the wall of a sea-facing room last time, and has come tonight to fetch it.”"
  },
  "look": "He still carries the bowler in his hand. The shadow on the wall wears the tall hat, taller than last time, nearly touching the ceiling.",
  "bag": "An empty case. The shadow of the case on the wall is so full it will not close, and a corner pokes out, like another hat.",
  "hand": "His hand is very cold. The moment you look at it, the shadow on the wall tucks its whole arm behind its back.",
  "where": "“One comes from the north.” The shadow's mouth is a full sentence behind this time.",
  "why": "“A long stay. One said last time that one takes up no room.” Behind him, the shadow nods several times.",
  "clues": [
   "The hat on the shadow is still not the same as his",
   "Stayed on Night 1. He should have been turned away then"
  ],
  "out": {
   "x": "J. J. Gray put on his hat and left. The shadow walked very slowly this time. At the street lamp it stopped and waited for him.",
   "n": "The woman who cleans said there is someone in a tall hat on the wall of the upstairs room, and he will not leave. She won't go in.",
   "s": "A shadow in a tall hat has appeared on the wall of a sea-facing room. Soap won't scrub it off, so you hang a picture over it."
  }
 },
 "gloves5": {
  "name": "Margaret Lowe",
  "from": "A little way past the reef",
  "note": "One. One night.",
  "hello": "“Young man, it's me again. That room last time was lovely. Is the paint by the window still the same?”",
  "helloBy": {
   "n": "“Young man, that room last time was so dry I didn't sleep all night, and my hands cracked. Give me the right one this time.”",
   "x": "“Young man, last time you sent me away and I sat on the rocks all night. Not this time, surely?”"
  },
  "look": "A new pair of long gloves, and several pearls missing from her necklace. She still stops to catch her breath when she talks, and the stops are longer than last time.",
  "bag": "A change of clothes, and two big bottles of sea water. “One more bottle this time. In case he wants to soak his hands too.”",
  "hand": "“Gloves stay on, young man. I told you.” She draws her hands under the counter. The cuff is a little wet.",
  "where": "“A little way past the reef. That map of yours on the wall still hasn't got it drawn in.”",
  "why": "“We meet one day a year. It isn't today this year, but I wanted to come early and warm up that chair by the window.”",
  "clues": [
   "Stayed on Night 1. She should have been given a sea-facing room then",
   "Carrying two bottles of sea water"
  ],
  "out": {
   "s": "Margaret Lowe sat by the window until dawn. Before she left she put a note down: “He's at the end of the street. Tell him it's my turn to get there first next year.”",
   "n": "Both water jugs in the ordinary room were empty. Margaret Lowe left before daylight. The new gloves lay by the bed, cracked before they were ever worn.",
   "x": "Margaret Lowe pulled her gloves up and opened the door herself. She walked to the end of the street, stood a moment in front of one door, and did not knock."
  }
 },
 "ruth": {
  "name": "Ruth Watts",
  "from": "South of the harbour",
  "note": "One. One night. No wake-up call.",
  "hello": "“Good evening. I'd like a room. Any room will do... Actually, if I may, the one nearest the sea.”",
  "look": "Her hair has gone all white, and is combed neatly. Her clothes are dry. She holds an old sailor's cap, the brim mended. The shadow holds the cap against its chest the same way.",
  "bag": "A small leather case. Inside, a man's overcoat, folded very well. It is dry, and smells of mothballs.",
  "hand": "She rests her hand on the counter. It is thin, with a wedding ring on it. The gaps between the fingers are dry.",
  "where": "“South of the harbour. Forty years I've lived there. Every evening I used to go to the pier and wait for the boat.”",
  "why": "“I'm not looking for anyone. He's been gone eleven years. Everything was seen to at the pier. I'll sleep one night and go home. He mentioned this inn in a letter once.”",
  "clues": [
   "Her shadow is normal",
   "The gaps between her fingers are dry",
   "She says she isn't looking for anyone, only staying one night"
  ],
  "out": {
   "n": "Ruth Watts was up very early and stood at the door until the sun came out. She left the overcoat on the counter and said, “If he comes, give it to him. He always forgets to bring one.”",
   "s": "The window of a sea-facing room was open in the morning and Ruth Watts was not there. The overcoat lay spread on the bed, soaked through, with three shells in the pocket.",
   "x": "Ruth Watts picked up her case and said then she would go and sit on the pier. At high tide that night, someone saw two people sitting on the pier."
  }
 },
 "lady5": {
  "name": "Vera Hope",
  "from": "The city",
  "note": "One. One night.",
  "hello": "“Good evening. I'm so sorry about last time. We... I mean, I. I've come to trouble you again.”",
  "helloBy": {
   "n": "“Good evening. Did you wipe those doorknobs clean, after last time? We... I've felt terrible about it.”",
   "s": "“Good evening. The handprints on the window frame of a sea-facing room, a few of them were mine. The others weren't. This time an ordinary room will do.”"
  },
  "look": "She sits very straight, both hands pressed on her knees. The shadow on the wall has already stood up and is counting the keys on the counter.",
  "bag": "Five pairs of gloves this time, all the same size. “With so many of us, there aren't enough hands. I mean... it's cold.”",
  "hand": "Both hands lie clean on the counter, perfectly still. On the wall, several hands reach out at once to touch the bell.",
  "where": "“The city.” You ask which one. “I told you last time. The one you like.”",
  "why": "“To sleep. Everyone... I'd like a proper night's sleep too.”",
  "clues": [
   "The shadow stands up and counts the keys. It doesn't match her",
   "Stayed on Night 1. She should have been turned away then"
  ],
  "out": {
   "x": "Vera Hope said thank you, and apologized once more. After she left, one key was missing from the counter. At noon you looked again and it was back in its place, warm to the touch.",
   "n": "In the morning every doorknob had a glove on it, all the same size. You count them: exactly five pairs.",
   "s": "Outside the window frame of a sea-facing room there are twelve handprints this time, running from the sill all the way down, toward the sea."
  }
 },
 "ferry": {
  "name": "Sarah Bligh",
  "from": "The ferry landing",
  "note": "One. Until the tide goes out.",
  "hello": "“One room, a sea-facing one, and quickly please. The last ferry has stopped running and my ticket booth is flooded to the knees.”",
  "look": "Her uniform coat is wet to the shoulders, and a ferry company badge is pinned to her cap. She keeps shaking water off her hands, and the shadow on the wall shakes along with her.",
  "bag": "A cash box. The ticket stubs inside are soaked and stuck together in one lump, and they smell of sea water. “The accounts have to balance. They're due tomorrow.”",
  "hand": "She opens her hand. There is webbing between the fingers, folded away neatly. “I can't let people see it when I'm selling tickets. I wear gloves. The gloves went under today.”",
  "where": "“The ferry landing. I suppose it's the ferry sea floor now.”",
  "why": "“Waiting for the tide to go out. The accounts are due tomorrow, and I have to be back to open the window before the first boat.”",
  "clues": [
   "Webbing on her hands",
   "The ticket stubs in the cash box were soaked in sea water"
  ],
  "out": {
   "s": "Sarah Bligh checked out before dawn and left a ferry ticket to cover the room. The date on it was eleven years ago. It had never been punched.",
   "n": "The window in the ordinary room would not open, and Sarah Bligh hammered at it with the cash box all night. By morning the glass was broken and the room was empty. A thin layer of salt lay on the bed, and a trail of wet ticket stubs ran across the floor.",
   "x": "Sarah Bligh swore once and went off toward higher ground, hugging the cash box. In the morning a man from the ferry company came to post the suspension notice. You asked him about the ticket seller, and he said the booth had not had anyone in it for eleven years."
  }
 },
 "teacher": {
  "name": "Henry Gow",
  "from": "The school by the sea",
  "note": "One. Until the water goes down.",
  "hello": "“Good evening. Do you have a room? The school flooded. I only saved half of the homework.”",
  "look": "He carries a stack of exercise books, and his glasses are fogged. He pushes them up with his elbow, and the shadow pushes up its glasses too.",
  "bag": "Forty exercise books, the corners wet with rain and the ink run. They don't smell of the sea.",
  "hand": "His fingers are covered in red ink, and the skin between them is dry. “From marking. The children this year love writing about ‘the uncle in the sea.’”",
  "where": "“The school by the sea. I teach third grade. It's on the lowest street, and it floods every year. This year it came fast.”",
  "why": "“Waiting for the water to go down, and finishing the marking. One child wrote that his father's fingers are stuck together. Tell me, what mark do I give that?”",
  "clues": [
   "His shadow is normal",
   "The skin between his fingers is dry"
  ],
  "out": {
   "n": "Henry Gow marked until dawn and wore out a red pen. He left one exercise book at the desk and said the child lives nearby, and would you please pass it on.",
   "s": "The sea-facing room was empty in the morning, and the exercise books lay open on the bed. On the last page of every one there was a new line, not in a child's hand: “Teacher, we're going back first.”",
   "x": "Henry Gow carried his exercise books off to knock on the church door. Later you heard he marked on a pew all night, and by the thirtieth book the church was flooded too."
  }
 },
 "toby": {
  "name": "Toby Lindsay",
  "from": "A trawler out at sea",
  "note": "One. One night.",
  "hello": "“Um... do you have a room? I'm only staying until ten past four. Once the tide has peaked, I'm gone.”",
  "look": "A very big oilskin coat, and both hands kept in the pockets. Water drips from the bottom of the pockets. The shadow has its hands in its pockets too, and hunches its neck along with him.",
  "bag": "A net bag with a few fish still moving in it. The bag is wet, and you don't want to lean in and smell it.",
  "hand": "“My hands... I can't take them out.” He grips the pockets tighter. “You'd be frightened if I did.”",
  "where": "“Out at sea, on a trawler. The boat went down and I swam back. It took a long time. A really long time.”",
  "why": "“Waiting for high tide. It peaks at 4:10, and then I go down from the window. They're waiting for me down there.”",
  "clues": [
   "He names the high tide as 4:10, the same as the tide table",
   "His hands are hidden in his pockets and can't be seen"
  ],
  "out": {
   "s": "At 4:10 you heard someone open a window upstairs, then one soft splash. In the morning the net bag was sitting on the floor of the sea-facing room. The fish were still alive. It was left for you.",
   "n": "The ordinary room has no window facing the sea. Toby Lindsay knocked on the wall all night, hardest around 4:10, and then he stopped. In the morning there was only a puddle on the bed, and when it dried it left a ring of salt.",
   "x": "Toby Lindsay didn't argue. He lowered his head and walked out into the rain. At 4:10 you saw a row of heads come up on the water, looking toward the pier for a long time."
  }
 },
 "singer": {
  "name": "Eva Stone",
  "from": "The Quay Hotel ballroom",
  "note": "One. One night.",
  "hello": "“Darling, give me a dry room. The water in the ballroom has come up to the keys, and my voice can't take the damp.”",
  "look": "She stands very straight in a sequined shawl. The shadow on the wall, though, is sitting, at a piano that isn't there, playing.",
  "bag": "A pair of dance shoes, a box of powder, and a stack of sheet music. You looked at the music a second longer than you meant to, and the notes seemed to move.",
  "hand": "She takes off one white glove to show you. The hand is pale, the nails neatly trimmed, and there is nothing between the fingers. On the wall, the shadow's two hands are still playing.",
  "where": "“The Quay Hotel. I sang there for... many years. Darling, how many doesn't matter.”",
  "why": "“A night's rest. The hotel reopens tomorrow, and they want me to sing the last song. I have never known which one the last song is.”",
  "clues": [
   "She stands, but her shadow sits playing the piano",
   "When she reached out her hand, the shadow did not move with it"
  ],
  "out": {
   "x": "Eva Stone pulled her shawl straight and walked off toward the Quay Hotel. After she left, the sitting shadow on the wall played on for a while. You couldn't hear anything, only see the fingers moving.",
   "n": "In the middle of the night the whole inn heard a piano, but you don't have one. In the morning Eva Stone's room was empty. A sitting shadow was left on the wall, both hands stopped in the air.",
   "s": "In the morning the sea-facing room was empty. A sitting shadow was left on the wall, facing the window. The sea outside was calm, as flat as a ballroom floor."
  }
 },
 "barefoot6": {
  "name": "(a wavy line, drawn)",
  "from": "(a bigger wavy line)",
  "note": "One.",
  "hello": "She smiles at you as soon as she comes in and takes two small crabs out of her sleeve and set them on the desk. One more than last time.",
  "helloBy": {
   "n": "She goes straight under the desk as soon as she comes in and peeks out at you, as if checking whether you'd give her that dry room again this time.",
   "x": "She stands in the doorway and keeps looking at you. She points at the sea outside, then at you."
  },
  "look": "Wet bare footprints from the door all the way to the desk. This time a row of very small sideways footprints follows behind her.",
  "bag": "No luggage. She takes a very large conch out of her sleeve, holds it to her ear for a moment, and puts it away again.",
  "hand": "Webbing between the fingers, half see-through. She spreads her hand flat on the desk and leaves a wet handprint.",
  "where": "She presses her palm to your ear. The sound of waves is closer than last time, as if it were right at the door.",
  "why": "She mimes sleeping, then something very big, twice, and finally points to the water rising at the door.",
  "clues": [
   "Stayed on Night 2, and should have been given a sea-facing room then",
   "Webbing on her hands"
  ],
  "out": {
   "s": "She went back through the window before dawn. On the sill she had laid out two words in shells. This time there were enough shells, and the words were complete: thank you.",
   "n": "Once again she curled up by the washbasin all night. In the morning you carried her back to the shore, and the row of small crab tracks followed you the whole way.",
   "x": "You signed “tomorrow” to her. She looked at you for a long time and nodded. By morning the tide had gone out, and on the stone step at the door sat a small crab with a wavy line drawn on its back in mud. Probably a booking."
  }
 },
 "salesman6": {
  "name": "Arthur Peel",
  "from": "Stonebridge",
  "note": "One. One night.",
  "hello": "“It's me again! Remember? Brushes! I hear someone used my name to stay here after I left? Is my face that easy to copy?”",
  "helloBy": {
   "s": "“I... have I been here before?” His clothes are dry, but he keeps shivering. “The 7:10 coach. Did I catch it in the end?”",
   "x": "“It's me again! I slept on that bench last time and my back is killing me. Give me a room this time, will you? Maybe a bit cheaper?”"
  },
  "look": "His shoes are covered in mud, and this time the mud is wet. He blinks, both eyes together. His shadow lies flat against the wall, as it should, and waves its hands about as he does.",
  "bag": "A case with twelve brushes, one of them new, made for scrubbing seaweed off stone steps. “Those steps of yours, one pass with this and it's gone.” The brushes are all dry.",
  "hand": "He spreads out his hands. His knuckles are stained with ink, and there is nothing between the fingers. “See? Just as clean as last time.”",
  "where": "“Stonebridge! The one with the bridge. The bridge is flooded today, so I came a long way around.”",
  "why": "“Selling brushes! And, did I settle up for the room last time? I can't remember. I'm an honest man, you know.”",
  "clues": [
   "Stayed on Night 1, so should get an ordinary room. The one on Night 2 was an impostor and doesn't count",
   "No webbing between his fingers"
  ],
  "out": {
   "n": "Arthur Peel was at the door first thing, showing off the new brush and scrubbing the seaweed off the steps until they were spotless. Only after he finished did he learn the coach wasn't running, and he'd have to stay another day.",
   "s": "In the morning the door of the sea-facing room was unlocked and the bed was wet. The brushes were lined up on the table, minus the new one. The steps at the front door, though, were scrubbed clean.",
   "x": "Arthur Peel spent another night on the bench on the porch. This time he took out the brushes and scrubbed the whole bench."
  }
 },
 "scholar7": {
  "name": "Noah Crane",
  "from": "The university (crossed out)",
  "note": "One. Two nights.",
  "hello": "“Have you... have you seen my tide table? I put it in one of your drawers. I'm sure of it.”",
  "helloBy": {
   "s": "“The numbers on the wall, I kept writing them from outside the window, all the way out into the sea. Would you like to see?”",
   "x": "“I measured it. That four centimeters. I walked out into the sea to measure it, and I got it.”"
  },
  "look": "He is still holding the paper tube, but his hands have stopped shaking. The shadow on the wall holds a paper tube too, and is very quiet.",
  "bag": "Only one tide table is left in the tube. All the times on it are crossed out except one: 4:55 a.m.",
  "hand": "He puts his hand on the desk. A very thin layer of webbing has grown between his fingers. “Four centimeters. I measured it. Exactly four centimeters.”",
  "where": "“The university. No, wait, the university doesn't want me now. I'm still... still working out how to put it.”",
  "why": "“Two more nights. Last time we agreed on two, and I only stayed one. I'm making it up this time.”",
  "clues": [
   "Stayed on Night 2, and should have been given an ordinary room then. Rule 8 outranks Rule 2",
   "He has webbing on his hands now, but go by what he should have been given back then"
  ],
  "out": {
   "n": "Noah Crane slept this time, but got up in the middle of the night and drank two jugs of water. In the morning he handed you his last tide table and said, “You won't need to look it up anymore.”",
   "s": "The sea-facing room was empty in the morning and the window stood open. On the sill, in pencil, a very small line: 4:55. The box for the margin of error beside it was blank.",
   "x": "Noah Crane walked toward the sea with his paper tube, and this time he wasn't counting steps. When he reached the water he turned back and waved to you."
  }
 },
 "wife": {
  "name": "Eliza Court",
  "from": "The captain's house",
  "note": "One. One night.",
  "hello": "“Good evening! Is there a sea-facing room left? My husband's ship comes in at 4:55, right at high tide, and I'd like to wait for him at the window.”",
  "look": "A very large wool cloak, her hands hidden inside it and never brought out. The shadow wears a cloak too, and rises on tiptoe with her to look outside.",
  "bag": "A small basket with two loaves of bread and a bottle of wine, for her husband. The bread is dry. A faded ribbon is tied to the handle, embroidered with a white gull.",
  "hand": "“My hands? They're freezing. I'm not taking them out.” She pulls the cloak tighter and laughs. “You are a strange one, wanting to look at my hands just to give me a room.”",
  "where": "“The captain's house, the blue one on the hillside. You can't see the harbor from my windows, so I always come here to wait.”",
  "why": "“Waiting for the ship, of course. He always says 4:55 and he's never once been on time. But I have a feeling today he will be.”",
  "clues": [
   "She names the high tide as 4:55, the same as the tide table",
   "Her hands are hidden in her cloak and can't be seen"
  ],
  "out": {
   "s": "At 4:55 you heard the window of the sea-facing room open, and someone laughing. In the morning the room was empty. One of the loaves was gone from the basket, and the other was left for you.",
   "n": "From the window of the ordinary room Eliza Court could see nothing, and she paced the corridor all night. By morning she was gone, and a line of wet footprints led to the front door.",
   "x": "Eliza Court hooked the basket over her arm. “Then I'll wait at the pier, it's closer.” At 4:55 something lit up over by the pier, as if a ship had come in."
  }
 },
 "harold7": {
  "name": "Harold Vance",
  "from": "Here",
  "note": "One. The sea room.",
  "hello": "“Me again. That room last time was a good one. First good night's sleep in four years.”",
  "helloBy": {
   "n": "“Me again. That room last time was too dry. I spent the whole day on the porch watching the sea. You remember.”",
   "x": "“Me again. I left my vest on the bench. Did you put it away for me?”"
  },
  "look": "He isn't wearing the vest anymore, just a soaked shirt. The cuffs are still dripping, though more slowly than last time.",
  "bag": "The ring of keys. He counts them out for you one at a time, stops at a sea-facing room key, and puts it back in his pocket. “Wait for the owner.”",
  "hand": "He lays his hand on the desk. The webbing is thicker than last time, and the edges are no longer red.",
  "where": "“Here. Though these days I mostly stay down below.” He points at the floor.",
  "why": "“The owner comes tonight. I want to be there and see which room you give him.”",
  "clues": [
   "Stayed on Night 3, and should have been given a sea-facing room then",
   "Webbing on his hands"
  ],
  "out": {
   "s": "Harold Vance left before dawn. He left a note on the desk, on the same kind of paper as the one you found on your first day. It read: handover complete.",
   "n": "Harold Vance dried out in the ordinary room all night. In the morning you found him on the porch, barely able to move. You helped him to the water's edge, and he went down on his own.",
   "x": "Harold Vance said nothing. He sat on the bench on the porch and watched the lights upstairs go out one by one. When day came, there was only a puddle left on the bench."
  }
 },
 "binder7": {
  "name": "Roland Heath",
  "from": "The Rivermouth",
  "note": "One. One night.",
  "hello": "“A single room, please. That register from last time, I still very much want to see it.”",
  "helloBy": {
   "n": "“A single room. I've brought back the pages I bound for you last time.”",
   "s": "“A single room. That book from last time, did you read it? The name on the cover is yours, isn't it.”"
  },
  "look": "The register says one, but this time there are five shadows on the wall. One is looking at the register, one at you, one at the door, and the other two at the stairs.",
  "bag": "Three leather cases, two of them empty. The third is very heavy, and you can hear pages turning inside.",
  "hand": "Long, clean fingers. When he reaches out, five hands on the wall reach for the register together.",
  "where": "“Down at the Rivermouth. I'm a binder. I've just taken on a big order, a very thick book to bind.”",
  "why": "“To collect a book. I hear the owner comes tonight, and the register is to be passed to a new keeper. When it changes hands, a few pages always go missing.”",
  "clues": [
   "The register says one, but there are five shadows on the wall",
   "Stayed on Night 3, and should have been turned away then"
  ],
  "out": {
   "x": "Roland Heath put on his hat and left. The five shadows stood at the door for a long time, and the last one out pulled the door shut behind it.",
   "n": "In the morning a page was missing from the register, the one for the first night. Roland Heath's room was empty, and the very heavy case was gone.",
   "s": "The window of the sea-facing room was open and Roland Heath was gone. On the table lay a freshly bound book. You opened it, and it was the register of these seven nights, without a single word missing."
  }
 },
 "sailor7": {
  "name": "Eli Watts",
  "from": "(left blank)",
  "note": "One. The sea room.",
  "hello": "“Back again. This is the last time.”",
  "helloBy": {
   "n": "“Back again. This time... give me the right one.”",
   "x": "“Back again. That water stain at your door, I followed it back.”"
  },
  "look": "His coat drips very slowly, one drop and a long wait. He is wet all over, yet not a drop of water gathers on the floor.",
  "bag": "The sack is empty. “The salt is used up.”",
  "hand": "He puts his hand on the desk. The webbing reaches the fingertips now, and you can barely count his fingers.",
  "where": "He points out the window. The water outside has risen to the sill.",
  "why": "“I want to stay once in a sea-facing room, and look out of that window. Someone said you can see my ship from there.”",
  "clues": [
   "Stayed on Night 5, and should have been given a sea-facing room then",
   "Webbing on his hands"
  ],
  "out": {
   "s": "Eli Watts stayed in the sea-facing room until dawn. In the morning there were three shells in the drawer, with a ship's ticket from eleven years ago pressed under them. This time it had been punched.",
   "n": "Eli Watts stayed one night in the ordinary room. In the morning the salt on the sheet was so faint you could hardly tell it had been a person.",
   "x": "You told him to come back tomorrow. He thought about it. “Tomorrow. All right.” He walked back to the sea, and this time he didn't look back. In the morning the tide had gone out very far, farther than the tide table said."
  }
 },
 "boss": {
  "name": "(signed with the inn's name)",
  "from": "Here, before you",
  "note": "One. For a long time.",
  "hello": "“I'm the owner here. You've read all nine house rules. Tonight it's your decision which room I should have.”",
  "look": "Not a drop of water on him. His shadow is very large, covering the whole wall, its edges always moving, like the tide going out and coming back.",
  "bag": "No luggage, only a register as old as the one on your desk. When you open it, every page is in your handwriting, from these seven nights.",
  "hand": "There is webbing between the fingers of his left hand, none on his right. “Half and half. I suppose whoever opens a place like this ends up that way.”",
  "where": "“I've always been here. You can't see me because every time you're looking at the register. I grew up inland, up the hill. The first time I saw the sea was when I came here to work nights.”",
  "why": "“To stay one night. It's my inn, and I have never stayed in it myself. It doesn't matter if the sea rooms are full. The one at the very back isn't written in the register, and its key is the one on your desk.”",
  "clues": [
   "The house rules don't mention him, so any room counts",
   "The room you give him decides how it ends"
  ],
  "out": {
   "n": "The owner slept one night in the ordinary room. In the morning he came down and ate two slices of toast, and said he hadn't had anything hot in a long time. When he finished he said, “Have someone nail up the sea rooms tomorrow.”",
   "s": "The owner took the sea-facing room at the very back, and the window stood open all night. In the morning the room was empty. A full ring of keys lay on the pillow, every key to the inn.",
   "x": "The owner closed the register and said, “By the rules. Good.” After he left, you found a stack of blank paper and a fountain pen under the desk. The pen was still warm."
  }
 }
};
