const allCards = [
  { ID: 1, name: "Hanusa, Radiance Elemental", civilization: "Light", cost: 7, type: "Creature", race: "Angel Command", power: 9500.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-01]", image: "images/0001.webp" },
  { ID: 2, name: "Urth, Purifying Elemental", civilization: "Light", cost: 6, type: "Creature", race: "Angel Command", power: 6000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-01]", image: "images/0002.webp" },
  { ID: 3, name: "Aqua Sniper", civilization: "Water", cost: 8, type: "Creature", race: "Liquid People", power: 5000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-01]", image: "images/0003.webp" },
  { ID: 4, name: "King Depthcon", civilization: "Water", cost: 7, type: "Creature", race: "Leviathan", power: 6000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-01]", image: "images/0004.webp" },
  { ID: 5, name: "Deathliger, Lion of Chaos", civilization: "Darkness", cost: 7, type: "Creature", race: "Demon Command", power: 9000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-01]", image: "images/0005.webp" },
  { ID: 6, name: "Zagaan, Knight of Darkness", civilization: "Darkness", cost: 6, type: "Creature", race: "Demon Command", power: 7000.0, rarity: "[Super Rare]", number: "S6", Set: "[DM-01]", image: "images/0006.webp" },
  { ID: 7, name: "Astrocomet Dragon", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Dragon", power: 6000.0, rarity: "[Super Rare]", number: "S7", Set: "[DM-01]", image: "images/0007.webp" },
  { ID: 8, name: "Scarlet Skyterror", civilization: "Fire", cost: 8, type: "Creature", race: "Armored Wyvern", power: 3000.0, rarity: "[Super Rare]", number: "S8", Set: "[DM-01]", image: "images/0008.webp" },
  { ID: 9, name: "Deathblade Beetle", civilization: "Nature", cost: 5, type: "Creature", race: "Giant Insect", power: 3000.0, rarity: "[Super Rare]", number: "S9", Set: "[DM-01]", image: "images/0009.webp" },
  { ID: 10, name: "Roaring Great-Horn", civilization: "Nature", cost: 7, type: "Creature", race: "Horned Beast", power: 8000.0, rarity: "[Super Rare]", number: "S10", Set: "[DM-01]", image: "images/0010.webp" },
  { ID: 11, name: "Chilias, the Oracle", civilization: "Light", cost: 4, type: "Creature", race: "Light Bringer", power: 2500.0, rarity: "[Rare]", number: "1", Set: "[DM-01]", image: "images/0011.webp" },
  { ID: 12, name: "Dia Nork, Moonlight Guardian", civilization: "Light", cost: 4, type: "Creature", race: "Guardian", power: 5000.0, rarity: "[Rare]", number: "2", Set: "[DM-01]", image: "images/0012.webp" },
  { ID: 13, name: "Emerald Grass", civilization: "Light", cost: 2, type: "Creature", race: "Starlight Tree", power: 3000.0, rarity: "[Common]", number: "3", Set: "[DM-01]", image: "images/0013.webp" },
  { ID: 14, name: "Frei, Vizier of Air", civilization: "Light", cost: 4, type: "Creature", race: "Initiate", power: 3000.0, rarity: "[Uncommon]", number: "4", Set: "[DM-01]", image: "images/0014.webp" },
  { ID: 15, name: "Gran Gure, Space Guardian", civilization: "Light", cost: 6, type: "Creature", race: "Guardian", power: 9000.0, rarity: "[Very Rare]", number: "5", Set: "[DM-01]", image: "images/0015.webp" },
  { ID: 16, name: "Holy Awe", civilization: "Light", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "6", Set: "[DM-01]", image: "images/0016.webp" },	
  { ID: 17, name: "Iere, Vizier of Bullets", civilization: "Light", cost: 3, type: "Creature", race: "Initiate", power: 3000.0, rarity: "[Common]", number: "7", Set: "[DM-01]", image: "images/0017.webp" },
  { ID: 18, name: "Iocant, the Oracle", civilization: "Light", cost: 2, type: "Creature", race: "Light Bringer", power: 2000.0, rarity: "[Uncommon]", number: "8", Set: "[DM-01]", image: "images/0018.webp" },
  { ID: 19, name: "La Ura Giga, Sky Guardian", civilization: "Light", cost: 1, type: "Creature", race: "Guardian", power: 2000.0, rarity: "[Common]", number: "9", Set: "[DM-01]", image: "images/0019.webp" },
  { ID: 20, name: "Lah, Purification Enforcer", civilization: "Light", cost: 5, type: "Creature", race: "Berserker", power: 5500.0, rarity: "[Rare]", number: "10", Set: "[DM-01]", image: "images/0020.webp" },
  { ID: 21, name: "Laser Wing", civilization: "Light", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "11", Set: "[DM-01]", image: "images/0021.webp" },
  { ID: 22, name: "Lok, Vizier of Hunting", civilization: "Light", cost: 4, type: "Creature", race: "Initiate", power: 4000.0, rarity: "[Uncommon]", number: "12", Set: "[DM-01]", image: "images/0022.webp" },
  { ID: 23, name: "Miele, Vizier of Lightning", civilization: "Light", cost: 3, type: "Creature", race: "Initiate", power: 1000.0, rarity: "[Common]", number: "13", Set: "[DM-01]", image: "images/0023.webp" },
  { ID: 24, name: "Moonlight Flash", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "14", Set: "[DM-01]", image: "images/0024.webp" },
  { ID: 25, name: "Rayla, Truth Enforcer", civilization: "Light", cost: 6, type: "Creature", race: "Berserker", power: 3000.0, rarity: "[Very Rare]", number: "15", Set: "[DM-01]", image: "images/0025.webp" },
  { ID: 26, name: "Reusol, the Oracle", civilization: "Light", cost: 2, type: "Creature", race: "Light Bringer", power: 2000.0, rarity: "[Common]", number: "16", Set: "[DM-01]", image: "images/0026.webp" },
  { ID: 27, name: "Ruby Grass", civilization: "Light", cost: 3, type: "Creature", race: "Starlight Tree", power: 3000.0, rarity: "[Uncommon]", number: "17", Set: "[DM-01]", image: "images/0027.webp" },
  { ID: 28, name: "Senatine Jade Tree", civilization: "Light", cost: 3, type: "Creature", race: "Starlight Tree", power: 4000.0, rarity: "[Common]", number: "18", Set: "[DM-01]", image: "images/0028.webp" },
  { ID: 29, name: "Solar Ray", civilization: "Light", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "19", Set: "[DM-01]", image: "images/0029.webp" },
  { ID: 30, name: "Sonic Wing", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "20", Set: "[DM-01]", image: "images/0030.webp" },
  { ID: 31, name: "Szubs Kin, Twilight Guardian", civilization: "Light", cost: 5, type: "Creature", race: "Guardian", power: 6000.0, rarity: "[Rare]", number: "21", Set: "[DM-01]", image: "images/0031.webp" },
  { ID: 32, name: "Toel, Vizier of Hope", civilization: "Light", cost: 5, type: "Creature", race: "Initiate", power: 2000.0, rarity: "[Uncommon]", number: "22", Set: "[DM-01]", image: "images/0032.webp" },
  { ID: 33, name: "Aqua Hulcus", civilization: "Water", cost: 3, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Common]", number: "23", Set: "[DM-01]", image: "images/0033.webp" },
  { ID: 34, name: "Aqua Knight", civilization: "Water", cost: 5, type: "Creature", race: "Liquid People", power: 4000.0, rarity: "[Rare]", number: "24", Set: "[DM-01]", image: "images/0034.webp" },
  { ID: 35, name: "Aqua Soldier", civilization: "Water", cost: 3, type: "Creature", race: "Liquid People", power: 1000.0, rarity: "[Uncommon]", number: "25", Set: "[DM-01]", image: "images/0035.webp" },
  { ID: 36, name: "Aqua Vehicle", civilization: "Water", cost: 2, type: "Creature", race: "Liquid People", power: 1000.0, rarity: "[Common]", number: "26", Set: "[DM-01]", image: "images/0036.webp" },
  { ID: 37, name: "Brain Serum", civilization: "Water", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "27", Set: "[DM-01]", image: "images/0037.webp" },
  { ID: 38, name: "Candy Drop", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Virus", power: 1000.0, rarity: "[Common]", number: "28", Set: "[DM-01]", image: "images/0038.webp" },
  { ID: 39, name: "Crystal Memory", civilization: "Water", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "29", Set: "[DM-01]", image: "images/0039.webp" },
  { ID: 40, name: "Faerie Child", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Virus", power: 2000.0, rarity: "[Uncommon]", number: "30", Set: "[DM-01]", image: "images/0040.webp" },
  { ID: 41, name: "Hunter Fish", civilization: "Water", cost: 2, type: "Creature", race: "Fish", power: 3000.0, rarity: "[Common]", number: "31", Set: "[DM-01]", image: "images/0041.webp" },
  { ID: 42, name: "Illusionary Merfolk", civilization: "Water", cost: 5, type: "Creature", race: "Gel Fish", power: 4000.0, rarity: "[Uncommon]", number: "32", Set: "[DM-01]", image: "images/0042.webp" },
  { ID: 43, name: "King Coral", civilization: "Water", cost: 3, type: "Creature", race: "Leviathan", power: 1000.0, rarity: "[Uncommon]", number: "33", Set: "[DM-01]", image: "images/0043.webp" },
  { ID: 44, name: "King Ripped-Hide", civilization: "Water", cost: 7, type: "Creature", race: "Leviathan", power: 5000.0, rarity: "[Very Rare]", number: "34", Set: "[DM-01]", image: "images/0044.webp" },
  { ID: 45, name: "Marine Flower", civilization: "Water", cost: 1, type: "Creature", race: "Cyber Virus", power: 2000.0, rarity: "[Common]", number: "35", Set: "[DM-01]", image: "images/0045.webp" },
  { ID: 46, name: "Phantom Fish", civilization: "Water", cost: 3, type: "Creature", race: "Gel Fish", power: 4000.0, rarity: "[Common]", number: "36", Set: "[DM-01]", image: "images/0046.webp" },
  { ID: 47, name: "Revolver Fish", civilization: "Water", cost: 4, type: "Creature", race: "Gel Fish", power: 5000.0, rarity: "[Uncommon]", number: "37", Set: "[DM-01]", image: "images/0047.webp" },
  { ID: 48, name: "Saucer-Head Shark", civilization: "Water", cost: 5, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Rare]", number: "38", Set: "[DM-01]", image: "images/0048.webp" },
  { ID: 49, name: "Seamine", civilization: "Water", cost: 6, type: "Creature", race: "Fish", power: 4000.0, rarity: "[Very Rare]", number: "39", Set: "[DM-01]", image: "images/0049.webp" },
  { ID: 50, name: "Spiral Gate", civilization: "Water", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "40", Set: "[DM-01]", image: "images/0050.webp" },
  { ID: 51, name: "Teleportation", civilization: "Water", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "41", Set: "[DM-01]", image: "images/0051.webp" },
  { ID: 52, name: "Tropico", civilization: "Water", cost: 5, type: "Creature", race: "Cyber Lord", power: 3000.0, rarity: "[Rare]", number: "42", Set: "[DM-01]", image: "images/0052.webp" },
  { ID: 53, name: "Unicorn Fish", civilization: "Water", cost: 4, type: "Creature", race: "Fish", power: 1000.0, rarity: "[Rare]", number: "43", Set: "[DM-01]", image: "images/0053.webp" },
  { ID: 54, name: "Virtual Tripwire", civilization: "Water", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "44", Set: "[DM-01]", image: "images/0054.webp" },
  { ID: 55, name: "Black Feather, Shadow of Rage", civilization: "Darkness", cost: 1, type: "Creature", race: "Ghost", power: 3000.0, rarity: "[Common]", number: "45", Set: "[DM-01]", image: "images/0055.webp" },
  { ID: 56, name: "Bloody Squito", civilization: "Darkness", cost: 2, type: "Creature", race: "Brain Jacker", power: 4000.0, rarity: "[Common]", number: "46", Set: "[DM-01]", image: "images/0056.webp" },
  { ID: 57, name: "Bone Assassin, the Ripper", civilization: "Darkness", cost: 4, type: "Creature", race: "Living Dead", power: 2000.0, rarity: "[Common]", number: "47", Set: "[DM-01]", image: "images/0057.webp" },
  { ID: 58, name: "Bone Spider", civilization: "Darkness", cost: 3, type: "Creature", race: "Living Dead", power: 5000.0, rarity: "[Uncommon]", number: "48", Set: "[DM-01]", image: "images/0058.webp" },
  { ID: 59, name: "Creeping Plague", civilization: "Darkness", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "49", Set: "[DM-01]", image: "images/0059.webp" },
  { ID: 60, name: "Dark Clown", civilization: "Darkness", cost: 4, type: "Creature", race: "Brain Jacker", power: 6000.0, rarity: "[Rare]", number: "50", Set: "[DM-01]", image: "images/0060.webp" },
  { ID: 61, name: "Dark Raven, Shadow of Grief", civilization: "Darkness", cost: 4, type: "Creature", race: "Ghost", power: 1000.0, rarity: "[Uncommon]", number: "51", Set: "[DM-01]", image: "images/0061.webp" },
  { ID: 62, name: "Dark Reversal", civilization: "Darkness", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "52", Set: "[DM-01]", image: "images/0062.webp" },
  { ID: 63, name: "Death Smoke", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "53", Set: "[DM-01]", image: "images/0063.webp" },
  { ID: 64, name: "Ghost Touch", civilization: "Darkness", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "54", Set: "[DM-01]", image: "images/0064.webp" },
  { ID: 65, name: "Gigaberos", civilization: "Darkness", cost: 5, type: "Creature", race: "Chimera", power: 8000.0, rarity: "[Rare]", number: "55", Set: "[DM-01]", image: "images/0065.webp" },
  { ID: 66, name: "Gigagiele", civilization: "Darkness", cost: 5, type: "Creature", race: "Chimera", power: 3000.0, rarity: "[Rare]", number: "56", Set: "[DM-01]", image: "images/0066.webp" },
  { ID: 67, name: "Gigargon", civilization: "Darkness", cost: 8, type: "Creature", race: "Chimera", power: 3000.0, rarity: "[Very Rare]", number: "57", Set: "[DM-01]", image: "images/0067.webp" },
  { ID: 68, name: "Masked Horror, Shadow of Scorn", civilization: "Darkness", cost: 5, type: "Creature", race: "Ghost", power: 1000.0, rarity: "[Uncommon]", number: "58", Set: "[DM-01]", image: "images/0068.webp" },
  { ID: 69, name: "Night Master, Shadow of Decay", civilization: "Darkness", cost: 6, type: "Creature", race: "Ghost", power: 3000.0, rarity: "[Rare]", number: "59", Set: "[DM-01]", image: "images/0069.webp" },
  { ID: 70, name: "Skeleton Soldier, the Defiled", civilization: "Darkness", cost: 4, type: "Creature", race: "Living Dead", power: 3000.0, rarity: "[Common]", number: "60", Set: "[DM-01]", image: "images/0070.webp" },
  { ID: 71, name: "Stinger Worm", civilization: "Darkness", cost: 3, type: "Creature", race: "Parasite Worm", power: 5000.0, rarity: "[Uncommon]", number: "61", Set: "[DM-01]", image: "images/0071.webp" },
  { ID: 72, name: "Swamp Worm", civilization: "Darkness", cost: 7, type: "Creature", race: "Parasite Worm", power: 2000.0, rarity: "[Uncommon]", number: "62", Set: "[DM-01]", image: "images/0072.webp" },
  { ID: 73, name: "Terror Pit", civilization: "Darkness", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "63", Set: "[DM-01]", image: "images/0073.webp" },
  { ID: 74, name: "Vampire Silphy", civilization: "Darkness", cost: 8, type: "Creature", race: "Dark Lord", power: 4000.0, rarity: "[Very Rare]", number: "64", Set: "[DM-01]", image: "images/0074.webp" },
  { ID: 75, name: "Wandering Braineater", civilization: "Darkness", cost: 2, type: "Creature", race: "Living Dead", power: 2000.0, rarity: "[Common]", number: "65", Set: "[DM-01]", image: "images/0075.webp" },
  { ID: 76, name: "Writhing Bone Ghoul", civilization: "Darkness", cost: 2, type: "Creature", race: "Living Dead", power: 2000.0, rarity: "[Common]", number: "66", Set: "[DM-01]", image: "images/0076.webp" },
  { ID: 77, name: "Armored Walker Urherion", civilization: "Fire", cost: 4, type: "Creature", race: "Armorloid", power: 3000.0, rarity: "[Uncommon]", number: "67", Set: "[DM-01]", image: "images/0077.webp" },
  { ID: 78, name: "Artisan Picora", civilization: "Fire", cost: 1, type: "Creature", race: "Machine Eater", power: 2000.0, rarity: "[Common]", number: "68", Set: "[DM-01]", image: "images/0078.webp" },
  { ID: 79, name: "Bolshack Dragon", civilization: "Fire", cost: 6, type: "Creature", race: "Armored Dragon", power: 6000.0, rarity: "[Very Rare]", number: "69", Set: "[DM-01]", image: "images/0079.webp" },
  { ID: 80, name: "Brawler Zyler", civilization: "Fire", cost: 2, type: "Creature", race: "Human", power: 1000.0, rarity: "[Common]", number: "70", Set: "[DM-01]", image: "images/0080.webp" },
  { ID: 81, name: "Burning Power", civilization: "Fire", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "71", Set: "[DM-01]", image: "images/0081.webp" },
  { ID: 82, name: "Chaos Strike", civilization: "Fire", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "72", Set: "[DM-01]", image: "images/0082.webp" },
  { ID: 83, name: "Crimson Hammer", civilization: "Fire", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "73", Set: "[DM-01]", image: "images/0083.webp" },
  { ID: 84, name: "Deadly Fighter Braid Claw", civilization: "Fire", cost: 1, type: "Creature", race: "Dragonoid", power: 1000.0, rarity: "[Common]", number: "74", Set: "[DM-01]", image: "images/0084.webp" },
  { ID: 85, name: "Draglide", civilization: "Fire", cost: 5, type: "Creature", race: "Dragonoid", power: 5000.0, rarity: "[Rare]", number: "75", Set: "[DM-01]", image: "images/0085.webp" },
  { ID: 86, name: "Explosive Fighter Ucarn", civilization: "Fire", cost: 5, type: "Creature", race: "Dragonoid", power: 9000.0, rarity: "[Rare]", number: "76", Set: "[DM-01]", image: "images/0086.webp" },
  { ID: 87, name: "Fatal Attacker Horvath", civilization: "Fire", cost: 3, type: "Creature", race: "Human", power: 2000.0, rarity: "[Common]", number: "77", Set: "[DM-01]", image: "images/0087.webp" },
  { ID: 88, name: "Fire Sweeper Burning Hellion", civilization: "Fire", cost: 4, type: "Creature", race: "Dragonoid", power: 3000.0, rarity: "[Common]", number: "78", Set: "[DM-01]", image: "images/0088.webp" },
  { ID: 89, name: "Gatling Skyterror", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Wyvern", power: 7000.0, rarity: "[Very Rare]", number: "79", Set: "[DM-01]", image: "images/0089.webp" },
  { ID: 90, name: "Immortal Baron, Vorg", civilization: "Fire", cost: 2, type: "Creature", race: "Human", power: 2000.0, rarity: "[Common]", number: "80", Set: "[DM-01]", image: "images/0090.webp" },
  { ID: 91, name: "Magma Gazer", civilization: "Fire", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "81", Set: "[DM-01]", image: "images/0091.webp" },
  { ID: 92, name: "Meteosaur", civilization: "Fire", cost: 5, type: "Creature", race: "Rock Beast", power: 2000.0, rarity: "[Uncommon]", number: "82", Set: "[DM-01]", image: "images/0092.webp" },
  { ID: 93, name: "Nomad Hero Gigio", civilization: "Fire", cost: 5, type: "Creature", race: "Machine Eater", power: 3000.0, rarity: "[Rare]", number: "83", Set: "[DM-01]", image: "images/0093.webp" },
  { ID: 94, name: "Onslaughter Triceps", civilization: "Fire", cost: 3, type: "Creature", race: "Dragonoid", power: 5000.0, rarity: "[Uncommon]", number: "84", Set: "[DM-01]", image: "images/0094.webp" },
  { ID: 95, name: "Rothus, the Traveler", civilization: "Fire", cost: 4, type: "Creature", race: "Armorloid", power: 4000.0, rarity: "[Rare]", number: "85", Set: "[DM-01]", image: "images/0095.webp" },
  { ID: 96, name: "Stonesaur", civilization: "Fire", cost: 5, type: "Creature", race: "Rock Beast", power: 4000.0, rarity: "[Uncommon]", number: "86", Set: "[DM-01]", image: "images/0096.webp" },
  { ID: 97, name: "Super Explosive Volcanodon", civilization: "Fire", cost: 4, type: "Creature", race: "Dragonoid", power: 2000.0, rarity: "[Uncommon]", number: "87", Set: "[DM-01]", image: "images/0097.webp" },
  { ID: 98, name: "Tornado Flame", civilization: "Fire", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "88", Set: "[DM-01]", image: "images/0098.webp" },
  { ID: 99, name: "Aura Blast", civilization: "Nature", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "89", Set: "[DM-01]", image: "images/0099.webp" },
  { ID: 100, name: "Bronze-Arm Tribe", civilization: "Nature", cost: 3, type: "Creature", race: "Beast Folk", power: 1000.0, rarity: "[Common]", number: "90", Set: "[DM-01]", image: "images/0100.webp" },
  { ID: 101, name: "Burning Mane", civilization: "Nature", cost: 2, type: "Creature", race: "Beast Folk", power: 2000.0, rarity: "[Common]", number: "91", Set: "[DM-01]", image: "images/0101.webp" },
  { ID: 102, name: "Coiling Vines", civilization: "Nature", cost: 4, type: "Creature", race: "Tree Folk", power: 3000.0, rarity: "[Uncommon]", number: "92", Set: "[DM-01]", image: "images/0102.webp" },
  { ID: 103, name: "Dimension Gate", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "93", Set: "[DM-01]", image: "images/0103.webp" },
  { ID: 104, name: "Dome Shell", civilization: "Nature", cost: 4, type: "Creature", race: "Colony Beetle", power: 3000.0, rarity: "[Uncommon]", number: "94", Set: "[DM-01]", image: "images/0104.webp" },
  { ID: 105, name: "Fear Fang", civilization: "Nature", cost: 3, type: "Creature", race: "Beast Folk", power: 3000.0, rarity: "[Common]", number: "95", Set: "[DM-01]", image: "images/0105.webp" },
  { ID: 106, name: "Forest Hornet", civilization: "Nature", cost: 4, type: "Creature", race: "Giant Insect", power: 4000.0, rarity: "[Uncommon]", number: "96", Set: "[DM-01]", image: "images/0106.webp" },
  { ID: 107, name: "Golden Wing Striker", civilization: "Nature", cost: 3, type: "Creature", race: "Beast Folk", power: 2000.0, rarity: "[Common]", number: "97", Set: "[DM-01]", image: "images/0107.webp" },
  { ID: 108, name: "Mighty Shouter", civilization: "Nature", cost: 3, type: "Creature", race: "Beast Folk", power: 2000.0, rarity: "[Common]", number: "98", Set: "[DM-01]", image: "images/0108.webp" },
  { ID: 109, name: "Natural Snare", civilization: "Nature", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "99", Set: "[DM-01]", image: "images/0109.webp" },
  { ID: 110, name: "Pangaea's Song", civilization: "Nature", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "100", Set: "[DM-01]", image: "images/0110.webp" },
  { ID: 111, name: "Poisonous Dahlia", civilization: "Nature", cost: 4, type: "Creature", race: "Tree Folk", power: 5000.0, rarity: "[Uncommon]", number: "101", Set: "[DM-01]", image: "images/0111.webp" },
  { ID: 112, name: "Poisonous Mushroom", civilization: "Nature", cost: 2, type: "Creature", race: "Balloon Mushroom", power: 1000.0, rarity: "[Uncommon]", number: "102", Set: "[DM-01]", image: "images/0112.webp" },
  { ID: 113, name: "Red-Eye Scorpion", civilization: "Nature", cost: 5, type: "Creature", race: "Giant Insect", power: 4000.0, rarity: "[Rare]", number: "103", Set: "[DM-01]", image: "images/0113.webp" },
  { ID: 114, name: "Stampeding Longhorn", civilization: "Nature", cost: 5, type: "Creature", race: "Horned Beast", power: 4000.0, rarity: "[Rare]", number: "104", Set: "[DM-01]", image: "images/0114.webp" },
  { ID: 115, name: "Steel Smasher", civilization: "Nature", cost: 2, type: "Creature", race: "Beast Folk", power: 3000.0, rarity: "[Common]", number: "105", Set: "[DM-01]", image: "images/0115.webp" },
  { ID: 116, name: "Storm Shell", civilization: "Nature", cost: 7, type: "Creature", race: "Colony Beetle", power: 2000.0, rarity: "[Rare]", number: "106", Set: "[DM-01]", image: "images/0116.webp" },
  { ID: 117, name: "Thorny Mandra", civilization: "Nature", cost: 5, type: "Creature", race: "Tree Folk", power: 4000.0, rarity: "[Very Rare]", number: "107", Set: "[DM-01]", image: "images/0117.webp" },
  { ID: 118, name: "Tower Shell", civilization: "Nature", cost: 6, type: "Creature", race: "Colony Beetle", power: 5000.0, rarity: "[Very Rare]", number: "108", Set: "[DM-01]", image: "images/0118.webp" },
  { ID: 119, name: "Tri-horn Shepherd", civilization: "Nature", cost: 5, type: "Creature", race: "Horned Beast", power: 5000.0, rarity: "[Rare]", number: "109", Set: "[DM-01]", image: "images/0119.webp" },
  { ID: 120, name: "Ultimate Force", civilization: "Nature", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "110", Set: "[DM-01]", image: "images/0120.webp" },
  { ID: 121, name: "Ladia Bale, the Inspirational", civilization: "Light", cost: 6, type: "Evolution Creature", race: "Guardian", power: 9500.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-02]", image: "images/0121.webp" },
  { ID: 122, name: "Crystal Paladin", civilization: "Water", cost: 4, type: "Evolution Creature", race: "Liquid People", power: 5000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-02]", image: "images/0122.webp" },
  { ID: 123, name: "Ultracide Worm", civilization: "Darkness", cost: 6, type: "Evolution Creature", race: "Parasite Worm", power: 11000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-02]", image: "images/0123.webp" },
  { ID: 124, name: "Armored Blaster Valdios", civilization: "Fire", cost: 4, type: "Evolution Creature", race: "Human", power: 6000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-02]", image: "images/0124.webp" },
  { ID: 125, name: "Fighter Dual Fang", civilization: "Nature", cost: 6, type: "Evolution Creature", race: "Beast Folk", power: 8000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-02]", image: "images/0125.webp" },
  { ID: 126, name: "Diamond Cutter", civilization: "Light", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "1", Set: "[DM-02]", image: "images/0126.webp" },
  { ID: 127, name: "Ethel, Star Sea Elemental", civilization: "Light", cost: 6, type: "Creature", race: "Angel Command", power: 5500.0, rarity: "[Very Rare]", number: "2", Set: "[DM-02]", image: "images/0127.webp" },
  { ID: 128, name: "Fonch, the Oracle", civilization: "Light", cost: 4, type: "Creature", race: "Light Bringer", power: 2000.0, rarity: "[Common]", number: "3", Set: "[DM-02]", image: "images/0128.webp" },
  { ID: 129, name: "Laguna, Lightning Enforcer", civilization: "Light", cost: 5, type: "Creature", race: "Berserker", power: 2500.0, rarity: "[Rare]", number: "4", Set: "[DM-02]", image: "images/0129.webp" },
  { ID: 130, name: "Larba Geer, the Immaculate", civilization: "Light", cost: 3, type: "Evolution Creature", race: "Guardian", power: 5000.0, rarity: "[Uncommon]", number: "5", Set: "[DM-02]", image: "images/0130.webp" },
  { ID: 131, name: "Logic Cube", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "6", Set: "[DM-02]", image: "images/0131.webp" },
  { ID: 132, name: "Magris, Vizier of Magnetism", civilization: "Light", cost: 4, type: "Creature", race: "Initiate", power: 3000.0, rarity: "[Common]", number: "7", Set: "[DM-02]", image: "images/0132.webp" },
  { ID: 133, name: "Phal Eega, Dawn Guardian", civilization: "Light", cost: 5, type: "Creature", race: "Guardian", power: 4000.0, rarity: "[Rare]", number: "8", Set: "[DM-02]", image: "images/0133.webp" },
  { ID: 134, name: "Reso Pacos, Clear Sky Guardian", civilization: "Light", cost: 3, type: "Creature", race: "Guardian", power: 3000.0, rarity: "[Common]", number: "9", Set: "[DM-02]", image: "images/0134.webp" },
  { ID: 135, name: "Spiral Grass", civilization: "Light", cost: 4, type: "Creature", race: "Starlight Tree", power: 2500.0, rarity: "[Rare]", number: "10", Set: "[DM-02]", image: "images/0135.webp" },
  { ID: 136, name: "Wyn, the Oracle", civilization: "Light", cost: 2, type: "Creature", race: "Light Bringer", power: 1500.0, rarity: "[Uncommon]", number: "11", Set: "[DM-02]", image: "images/0136.webp" },
  { ID: 137, name: "Aqua Bouncer", civilization: "Water", cost: 6, type: "Creature", race: "Liquid People", power: 1000.0, rarity: "[Rare]", number: "12", Set: "[DM-02]", image: "images/0137.webp" },
  { ID: 138, name: "Aqua Shooter", civilization: "Water", cost: 4, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Common]", number: "13", Set: "[DM-02]", image: "images/0138.webp" },
  { ID: 139, name: "Corile", civilization: "Water", cost: 5, type: "Creature", race: "Cyber Lord", power: 2000.0, rarity: "[Common]", number: "14", Set: "[DM-02]", image: "images/0139.webp" },
  { ID: 140, name: "Crystal Lancer", civilization: "Water", cost: 6, type: "Evolution Creature", race: "Liquid People", power: 8000.0, rarity: "[Uncommon]", number: "15", Set: "[DM-02]", image: "images/0140.webp" },
  { ID: 141, name: "Hypersquid Walter", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Lord", power: 1000.0, rarity: "[Rare]", number: "16", Set: "[DM-02]", image: "images/0141.webp" },
  { ID: 142, name: "King Nautilus", civilization: "Water", cost: 8, type: "Creature", race: "Leviathan", power: 6000.0, rarity: "[Rare]", number: "17", Set: "[DM-02]", image: "images/0142.webp" },
  { ID: 143, name: "Plasma Chaser", civilization: "Water", cost: 6, type: "Creature", race: "Gel Fish", power: 4000.0, rarity: "[Very Rare]", number: "18", Set: "[DM-02]", image: "images/0143.webp" },
  { ID: 144, name: "Recon Operation", civilization: "Water", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "19", Set: "[DM-02]", image: "images/0144.webp" },
  { ID: 145, name: "Scissor Eye", civilization: "Water", cost: 4, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Common]", number: "20", Set: "[DM-02]", image: "images/0145.webp" },
  { ID: 146, name: "Stained Glass", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Virus", power: 1000.0, rarity: "[Uncommon]", number: "21", Set: "[DM-02]", image: "images/0146.webp" },
  { ID: 147, name: "Thought Probe", civilization: "Water", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "22", Set: "[DM-02]", image: "images/0147.webp" },
  { ID: 148, name: "Amber Piercer", civilization: "Darkness", cost: 4, type: "Creature", race: "Brain Jacker", power: 2000.0, rarity: "[Rare]", number: "23", Set: "[DM-02]", image: "images/0148.webp" },
  { ID: 149, name: "Chaos Worm", civilization: "Darkness", cost: 5, type: "Evolution Creature", race: "Parasite Worm", power: 5000.0, rarity: "[Uncommon]", number: "24", Set: "[DM-02]", image: "images/0149.webp" },
  { ID: 150, name: "Critical Blade", civilization: "Darkness", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "25", Set: "[DM-02]", image: "images/0150.webp" },
  { ID: 151, name: "Dark Titan Maginn", civilization: "Darkness", cost: 6, type: "Creature", race: "Demon Command", power: 4000.0, rarity: "[Very Rare]", number: "26", Set: "[DM-02]", image: "images/0151.webp" },
  { ID: 152, name: "General Dark Fiend", civilization: "Darkness", cost: 5, type: "Creature", race: "Dark Lord", power: 6000.0, rarity: "[Rare]", number: "27", Set: "[DM-02]", image: "images/0152.webp" },
  { ID: 153, name: "Gigastand", civilization: "Darkness", cost: 4, type: "Creature", race: "Chimera", power: 3000.0, rarity: "[Common]", number: "28", Set: "[DM-02]", image: "images/0153.webp" },
  { ID: 154, name: "Gray Balloon, Shadow of Greed", civilization: "Darkness", cost: 3, type: "Creature", race: "Ghost", power: 3000.0, rarity: "[Uncommon]", number: "29", Set: "[DM-02]", image: "images/0154.webp" },
  { ID: 155, name: "Horrid Worm", civilization: "Darkness", cost: 3, type: "Creature", race: "Parasite Worm", power: 2000.0, rarity: "[Common]", number: "30", Set: "[DM-02]", image: "images/0155.webp" },
  { ID: 156, name: "Lost Soul", civilization: "Darkness", cost: 7, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "31", Set: "[DM-02]", image: "images/0156.webp" },
  { ID: 157, name: "Marrow Ooze, the Twister", civilization: "Darkness", cost: 1, type: "Creature", race: "Living Dead", power: 1000.0, rarity: "[Common]", number: "32", Set: "[DM-02]", image: "images/0157.webp" },
  { ID: 158, name: "Poison Worm", civilization: "Darkness", cost: 4, type: "Creature", race: "Parasite Worm", power: 3000.0, rarity: "[Rare]", number: "33", Set: "[DM-02]", image: "images/0158.webp" },
  { ID: 159, name: "Armored Cannon Balbaro", civilization: "Fire", cost: 3, type: "Evolution Creature", race: "Human", power: 3000.0, rarity: "[Uncommon]", number: "34", Set: "[DM-02]", image: "images/0159.webp" },
  { ID: 160, name: "Bolzard Dragon", civilization: "Fire", cost: 6, type: "Creature", race: "Armored Dragon", power: 5000.0, rarity: "[Very Rare]", number: "35", Set: "[DM-02]", image: "images/0160.webp" },
  { ID: 161, name: "Bombersaur", civilization: "Fire", cost: 5, type: "Creature", race: "Rock Beast", power: 5000.0, rarity: "[Rare]", number: "36", Set: "[DM-02]", image: "images/0161.webp" },
  { ID: 162, name: "Burst Shot", civilization: "Fire", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "37", Set: "[DM-02]", image: "images/0162.webp" },
  { ID: 163, name: "Cavalry General Curatops", civilization: "Fire", cost: 3, type: "Creature", race: "Dragonoid", power: 2000.0, rarity: "[Uncommon]", number: "38", Set: "[DM-02]", image: "images/0163.webp" },
  { ID: 164, name: "Dogarn, the Marauder", civilization: "Fire", cost: 3, type: "Creature", race: "Armorloid", power: 2000.0, rarity: "[Rare]", number: "39", Set: "[DM-02]", image: "images/0164.webp" },
  { ID: 165, name: "Engineer Kipo", civilization: "Fire", cost: 2, type: "Creature", race: "Machine Eater", power: 2000.0, rarity: "[Common]", number: "40", Set: "[DM-02]", image: "images/0165.webp" },
  { ID: 166, name: "Galsaur", civilization: "Fire", cost: 5, type: "Creature", race: "Rock Beast", power: 4000.0, rarity: "[Common]", number: "41", Set: "[DM-02]", image: "images/0166.webp" },
  { ID: 167, name: "Metalwing Skyterror", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Wyvern", power: 6000.0, rarity: "[Rare]", number: "42", Set: "[DM-02]", image: "images/0167.webp" },
  { ID: 168, name: "Mini Titan Gett", civilization: "Fire", cost: 2, type: "Creature", race: "Human", power: 2000.0, rarity: "[Common]", number: "43", Set: "[DM-02]", image: "images/0168.webp" },
  { ID: 169, name: "Rumble Gate", civilization: "Fire", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "44", Set: "[DM-02]", image: "images/0169.webp" },
  { ID: 170, name: "Barkwhip, the Smasher", civilization: "Nature", cost: 2, type: "Evolution Creature", race: "Beast Folk", power: 5000.0, rarity: "[Uncommon]", number: "45", Set: "[DM-02]", image: "images/0170.webp" },
  { ID: 171, name: "Elf-X", civilization: "Nature", cost: 4, type: "Creature", race: "Tree Folk", power: 2000.0, rarity: "[Rare]", number: "46", Set: "[DM-02]", image: "images/0171.webp" },
  { ID: 172, name: "Essence Elf", civilization: "Nature", cost: 2, type: "Creature", race: "Tree Folk", power: 1000.0, rarity: "[Common]", number: "47", Set: "[DM-02]", image: "images/0172.webp" },
  { ID: 173, name: "Fortress Shell", civilization: "Nature", cost: 9, type: "Creature", race: "Colony Beetle", power: 5000.0, rarity: "[Rare]", number: "48", Set: "[DM-02]", image: "images/0173.webp" },
  { ID: 174, name: "Leaping Tornado Horn", civilization: "Nature", cost: 3, type: "Creature", race: "Horned Beast", power: 2000.0, rarity: "[Common]", number: "49", Set: "[DM-02]", image: "images/0174.webp" },
  { ID: 175, name: "Mana Crisis", civilization: "Nature", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "50", Set: "[DM-02]", image: "images/0175.webp" },
  { ID: 176, name: "Rainbow Stone", civilization: "Nature", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "51", Set: "[DM-02]", image: "images/0176.webp" },
  { ID: 177, name: "Rumbling Terahorn", civilization: "Nature", cost: 5, type: "Creature", race: "Horned Beast", power: 3000.0, rarity: "[Rare]", number: "52", Set: "[DM-02]", image: "images/0177.webp" },
  { ID: 178, name: "Silver Axe", civilization: "Nature", cost: 3, type: "Creature", race: "Beast Folk", power: 1000.0, rarity: "[Common]", number: "53", Set: "[DM-02]", image: "images/0178.webp" },
  { ID: 179, name: "Silver Fist", civilization: "Nature", cost: 4, type: "Creature", race: "Beast Folk", power: 2000.0, rarity: "[Uncommon]", number: "54", Set: "[DM-02]", image: "images/0179.webp" },
  { ID: 180, name: "Xeno Mantis", civilization: "Nature", cost: 7, type: "Creature", race: "Giant Insect", power: 6000.0, rarity: "[Very Rare]", number: "55", Set: "[DM-02]", image: "images/0180.webp" },
  { ID: 181, name: "Miar, Comet Elemental", civilization: "Light", cost: 8, type: "Creature", race: "Angel Command", power: 11500.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-03]", image: "images/0181.webp" },
  { ID: 182, name: "Chaos Fish", civilization: "Water", cost: 7, type: "Creature", race: "Gel Fish", power: 1000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-03]", image: "images/0182.webp" },
  { ID: 183, name: "Giriel, Ghastly Warrior", civilization: "Darkness", cost: 8, type: "Creature", race: "Demon Command", power: 11000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-03]", image: "images/0183.webp" },
  { ID: 184, name: "Garkago Dragon", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Dragon", power: 6000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-03]", image: "images/0184.webp" },
  { ID: 185, name: "Earthstomp Giant", civilization: "Nature", cost: 5, type: "Creature", race: "Giant", power: 8000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-03]", image: "images/0185.webp" },
  { ID: 186, name: "Alek, Solidity Enforcer", civilization: "Light", cost: 7, type: "Creature", race: "Berserker", power: 4000.0, rarity: "[Rare]", number: "1", Set: "[DM-03]", image: "images/0186.webp" },
  { ID: 187, name: "Aless, the Oracle", civilization: "Light", cost: 6, type: "Creature", race: "Light Bringer", power: 1000.0, rarity: "[Common]", number: "2", Set: "[DM-03]", image: "images/0187.webp" },
  { ID: 188, name: "Boomerang Comet", civilization: "Light", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "3", Set: "[DM-03]", image: "images/0188.webp" },
  { ID: 189, name: "Lena, Vizier of Brilliance", civilization: "Light", cost: 4, type: "Creature", race: "Initiate", power: 2000.0, rarity: "[Common]", number: "4", Set: "[DM-03]", image: "images/0189.webp" },
  { ID: 190, name: "Logic Sphere", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "5", Set: "[DM-03]", image: "images/0190.webp" },
  { ID: 191, name: "Ra Vu, Seeker of Lightning", civilization: "Light", cost: 6, type: "Creature", race: "Mecha Thunder", power: 4000.0, rarity: "[Uncommon]", number: "6", Set: "[DM-03]", image: "images/0191.webp" },
  { ID: 192, name: "Raza Vega, Thunder Guardian", civilization: "Light", cost: 10, type: "Creature", race: "Guardian", power: 3000.0, rarity: "[Rare]", number: "7", Set: "[DM-03]", image: "images/0192.webp" },
  { ID: 193, name: "Sieg Balicula, the Intense", civilization: "Light", cost: 3, type: "Evolution Creature", race: "Initiate", power: 5000.0, rarity: "[Very Rare]", number: "8", Set: "[DM-03]", image: "images/0193.webp" },
  { ID: 194, name: "Sparkle Flower", civilization: "Light", cost: 4, type: "Creature", race: "Starlight Tree", power: 3000.0, rarity: "[Uncommon]", number: "9", Set: "[DM-03]", image: "images/0194.webp" },
  { ID: 195, name: "Sundrop Armor", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "10", Set: "[DM-03]", image: "images/0195.webp" },
  { ID: 196, name: "Ur Pale, Seeker of Sunlight", civilization: "Light", cost: 4, type: "Creature", race: "Mecha Thunder", power: 2500.0, rarity: "[Common]", number: "11", Set: "[DM-03]", image: "images/0196.webp" },
  { ID: 197, name: "Angler Cluster", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Cluster", power: 3000.0, rarity: "[Common]", number: "12", Set: "[DM-03]", image: "images/0197.webp" },
  { ID: 198, name: "Aqua Deformer", civilization: "Water", cost: 8, type: "Creature", race: "Liquid People", power: 3000.0, rarity: "[Rare]", number: "13", Set: "[DM-03]", image: "images/0198.webp" },
  { ID: 199, name: "Emeral", civilization: "Water", cost: 2, type: "Creature", race: "Cyber Lord", power: 1000.0, rarity: "[Common]", number: "14", Set: "[DM-03]", image: "images/0199.webp" },
  { ID: 200, name: "Flood Valve", civilization: "Water", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "15", Set: "[DM-03]", image: "images/0200.webp" },
  { ID: 201, name: "King Neptas", civilization: "Water", cost: 6, type: "Creature", race: "Leviathan", power: 5000.0, rarity: "[Rare]", number: "16", Set: "[DM-03]", image: "images/0201.webp" },
  { ID: 202, name: "King Ponitas", civilization: "Water", cost: 8, type: "Creature", race: "Leviathan", power: 4000.0, rarity: "[Uncommon]", number: "17", Set: "[DM-03]", image: "images/0202.webp" },
  { ID: 203, name: "Legendary Bynor", civilization: "Water", cost: 6, type: "Evolution Creature", race: "Leviathan", power: 8000.0, rarity: "[Very Rare]", number: "18", Set: "[DM-03]", image: "images/0203.webp" },
  { ID: 204, name: "Liquid Scope", civilization: "Water", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "19", Set: "[DM-03]", image: "images/0204.webp" },
  { ID: 205, name: "Psychic Shaper", civilization: "Water", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "20", Set: "[DM-03]", image: "images/0205.webp" },
  { ID: 206, name: "Shtra", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Lord", power: 2000.0, rarity: "[Common]", number: "21", Set: "[DM-03]", image: "images/0206.webp" },
  { ID: 207, name: "Stinger Ball", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Virus", power: 1000.0, rarity: "[Uncommon]", number: "22", Set: "[DM-03]", image: "images/0207.webp" },
  { ID: 208, name: "Baraga, Blade of Gloom", civilization: "Darkness", cost: 4, type: "Creature", race: "Dark Lord", power: 4000.0, rarity: "[Uncommon]", number: "23", Set: "[DM-03]", image: "images/0208.webp" },
  { ID: 209, name: "Bone Piercer", civilization: "Darkness", cost: 2, type: "Creature", race: "Brain Jacker", power: 1000.0, rarity: "[Common]", number: "24", Set: "[DM-03]", image: "images/0209.webp" },
  { ID: 210, name: "Eldritch Poison", civilization: "Darkness", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "25", Set: "[DM-03]", image: "images/0210.webp" },
  { ID: 211, name: "Gamil, Knight of Hatred", civilization: "Darkness", cost: 6, type: "Creature", race: "Demon Command", power: 4000.0, rarity: "[Rare]", number: "26", Set: "[DM-03]", image: "images/0211.webp" },
  { ID: 212, name: "Ghastly Drain", civilization: "Darkness", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "27", Set: "[DM-03]", image: "images/0212.webp" },
  { ID: 213, name: "Hang Worm, Fetid Larva", civilization: "Darkness", cost: 5, type: "Creature", race: "Parasite Worm", power: 4000.0, rarity: "[Uncommon]", number: "28", Set: "[DM-03]", image: "images/0213.webp" },
  { ID: 214, name: "Jack Viper, Shadow of Doom", civilization: "Darkness", cost: 3, type: "Evolution Creature", race: "Ghost", power: 4000.0, rarity: "[Very Rare]", number: "29", Set: "[DM-03]", image: "images/0214.webp" },
  { ID: 215, name: "Mudman", civilization: "Darkness", cost: 4, type: "Creature", race: "Hedrian", power: 2000.0, rarity: "[Common]", number: "30", Set: "[DM-03]", image: "images/0215.webp" },
  { ID: 216, name: "Scratchclaw", civilization: "Darkness", cost: 4, type: "Creature", race: "Hedrian", power: 1000.0, rarity: "[Rare]", number: "31", Set: "[DM-03]", image: "images/0216.webp" },
  { ID: 217, name: "Snake Attack", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "32", Set: "[DM-03]", image: "images/0217.webp" },
  { ID: 218, name: "Wailing Shadow Belbetphlo", civilization: "Darkness", cost: 3, type: "Creature", race: "Ghost", power: 1000.0, rarity: "[Common]", number: "33", Set: "[DM-03]", image: "images/0218.webp" },
  { ID: 219, name: "Armored Warrior Quelos", civilization: "Fire", cost: 5, type: "Creature", race: "Armorloid", power: 2000.0, rarity: "[Uncommon]", number: "34", Set: "[DM-03]", image: "images/0219.webp" },
  { ID: 220, name: "Baby Zoppe", civilization: "Fire", cost: 3, type: "Creature", race: "Fire Bird", power: 2000.0, rarity: "[Common]", number: "35", Set: "[DM-03]", image: "images/0220.webp" },
  { ID: 221, name: "Blaze Cannon", civilization: "Fire", cost: 7, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "36", Set: "[DM-03]", image: "images/0221.webp" },
  { ID: 222, name: "Boltail Dragon", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Dragon", power: 9000.0, rarity: "[Rare]", number: "37", Set: "[DM-03]", image: "images/0222.webp" },
  { ID: 223, name: "Explosive Dude Joe", civilization: "Fire", cost: 3, type: "Creature", race: "Human", power: 3000.0, rarity: "[Common]", number: "38", Set: "[DM-03]", image: "images/0223.webp" },
  { ID: 224, name: "Flametropus", civilization: "Fire", cost: 4, type: "Creature", race: "Rock Beast", power: 3000.0, rarity: "[Rare]", number: "39", Set: "[DM-03]", image: "images/0224.webp" },
  { ID: 225, name: "Muramasa, Duke of Blades", civilization: "Fire", cost: 6, type: "Creature", race: "Human", power: 3000.0, rarity: "[Uncommon]", number: "40", Set: "[DM-03]", image: "images/0225.webp" },
  { ID: 226, name: "Searing Wave", civilization: "Fire", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "41", Set: "[DM-03]", image: "images/0226.webp" },
  { ID: 227, name: "Snip Striker Bullraizer", civilization: "Fire", cost: 2, type: "Creature", race: "Dragonoid", power: 3000.0, rarity: "[Common]", number: "42", Set: "[DM-03]", image: "images/0227.webp" },
  { ID: 228, name: "Überdragon Jabaha", civilization: "Fire", cost: 7, type: "Evolution Creature", race: "Armored Dragon", power: 11000.0, rarity: "[Very Rare]", number: "43", Set: "[DM-03]", image: "images/0228.webp" },
  { ID: 229, name: "Volcanic Arrows", civilization: "Fire", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "44", Set: "[DM-03]", image: "images/0229.webp" },
  { ID: 230, name: "Aurora of Reversal", civilization: "Nature", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "45", Set: "[DM-03]", image: "images/0230.webp" },
  { ID: 231, name: "Dawn Giant", civilization: "Nature", cost: 7, type: "Creature", race: "Giant", power: 11000.0, rarity: "[Rare]", number: "46", Set: "[DM-03]", image: "images/0231.webp" },
  { ID: 232, name: "Gigamantis", civilization: "Nature", cost: 4, type: "Evolution Creature", race: "Giant Insect", power: 5000.0, rarity: "[Very Rare]", number: "47", Set: "[DM-03]", image: "images/0232.webp" },
  { ID: 233, name: "Mana Nexus", civilization: "Nature", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "48", Set: "[DM-03]", image: "images/0233.webp" },
  { ID: 234, name: "Masked Pomegranate", civilization: "Nature", cost: 5, type: "Creature", race: "Tree Folk", power: 1000.0, rarity: "[Uncommon]", number: "49", Set: "[DM-03]", image: "images/0234.webp" },
  { ID: 235, name: "Pouch Shell", civilization: "Nature", cost: 4, type: "Creature", race: "Colony Beetle", power: 1000.0, rarity: "[Uncommon]", number: "50", Set: "[DM-03]", image: "images/0235.webp" },
  { ID: 236, name: "Psyshroom", civilization: "Nature", cost: 4, type: "Creature", race: "Balloon Mushroom", power: 2000.0, rarity: "[Rare]", number: "51", Set: "[DM-03]", image: "images/0236.webp" },
  { ID: 237, name: "Raging Dash-Horn", civilization: "Nature", cost: 5, type: "Creature", race: "Horned Beast", power: 4000.0, rarity: "[Common]", number: "52", Set: "[DM-03]", image: "images/0237.webp" },
  { ID: 238, name: "Roar of the Earth", civilization: "Nature", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "53", Set: "[DM-03]", image: "images/0238.webp" },
  { ID: 239, name: "Sniper Mosquito", civilization: "Nature", cost: 1, type: "Creature", race: "Giant Insect", power: 2000.0, rarity: "[Common]", number: "54", Set: "[DM-03]", image: "images/0239.webp" },
  { ID: 240, name: "Sword Butterfly", civilization: "Nature", cost: 3, type: "Creature", race: "Giant Insect", power: 2000.0, rarity: "[Common]", number: "55", Set: "[DM-03]", image: "images/0240.webp" },
  { ID: 241, name: "Rimuel, Cloudbreak Elemental", civilization: "Light", cost: 8, type: "Creature", race: "Angel Command", power: 6000.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-04]", image: "images/0241.webp" },
  { ID: 242, name: "King Aquakamui", civilization: "Water", cost: 7, type: "Creature", race: "Leviathan", power: 5000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-04]", image: "images/0242.webp" },
  { ID: 243, name: "Ballom, Master of Death", civilization: "Darkness", cost: 8, type: "Evolution Creature", race: "Demon Command", power: 12000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-04]", image: "images/0243.webp" },
  { ID: 244, name: "Galklife Dragon", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Dragon", power: 6000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-04]", image: "images/0244.webp" },
  { ID: 245, name: "Niofa, Horned Protector", civilization: "Nature", cost: 6, type: "Evolution Creature", race: "Horned Beast", power: 9000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-04]", image: "images/0245.webp" },
  { ID: 246, name: "Alcadeias, Lord of Spirits", civilization: "Light", cost: 6, type: "Evolution Creature", race: "Angel Command", power: 12500.0, rarity: "[Very Rare]", number: "1", Set: "[DM-04]", image: "images/0246.webp" },
  { ID: 247, name: "Astral Warper", civilization: "Water", cost: 6, type: "Evolution Creature", race: "Cyber Virus", power: 5000.0, rarity: "[Very Rare]", number: "2", Set: "[DM-04]", image: "images/0247.webp" },
  { ID: 248, name: "Trox, General of Destruction", civilization: "Darkness", cost: 7, type: "Creature", race: "Demon Command", power: 6000.0, rarity: "[Very Rare]", number: "3", Set: "[DM-04]", image: "images/0248.webp" },
  { ID: 249, name: "Doboulgyser, Giant Rock Beast", civilization: "Fire", cost: 6, type: "Evolution Creature", race: "Rock Beast", power: 8000.0, rarity: "[Very Rare]", number: "4", Set: "[DM-04]", image: "images/0249.webp" },
  { ID: 250, name: "Supporting Tulip", civilization: "Nature", cost: 5, type: "Creature", race: "Tree Folk", power: 4000.0, rarity: "[Very Rare]", number: "5", Set: "[DM-04]", image: "images/0250.webp" },
  { ID: 251, name: "Aeris, Flight Elemental", civilization: "Light", cost: 5, type: "Creature", race: "Angel Command", power: 9000.0, rarity: "[Rare]", number: "6", Set: "[DM-04]", image: "images/0251.webp" },
  { ID: 252, name: "Amber Grass", civilization: "Light", cost: 4, type: "Creature", race: "Starlight Tree", power: 3000.0, rarity: "[Common]", number: "7", Set: "[DM-04]", image: "images/0252.webp" },
  { ID: 253, name: "Fu Reil, Seeker of Storms", civilization: "Light", cost: 6, type: "Creature", race: "Mecha Thunder", power: 5000.0, rarity: "[Uncommon]", number: "8", Set: "[DM-04]", image: "images/0253.webp" },
  { ID: 254, name: "Full Defensor", civilization: "Light", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "9", Set: "[DM-04]", image: "images/0254.webp" },
  { ID: 255, name: "Gulan Rias, Speed Guardian", civilization: "Light", cost: 3, type: "Creature", race: "Guardian", power: 2000.0, rarity: "[Common]", number: "10", Set: "[DM-04]", image: "images/0255.webp" },
  { ID: 256, name: "Kolon, the Oracle", civilization: "Light", cost: 4, type: "Creature", race: "Light Bringer", power: 1000.0, rarity: "[Common]", number: "11", Set: "[DM-04]", image: "images/0256.webp" },
  { ID: 257, name: "Milieus, the Daystretcher", civilization: "Light", cost: 5, type: "Creature", race: "Berserker", power: 2500.0, rarity: "[Uncommon]", number: "12", Set: "[DM-04]", image: "images/0257.webp" },
  { ID: 258, name: "Mist Rias, Sonic Guardian", civilization: "Light", cost: 5, type: "Creature", race: "Guardian", power: 2000.0, rarity: "[Uncommon]", number: "13", Set: "[DM-04]", image: "images/0258.webp" },
  { ID: 259, name: "Ouks, Vizier of Restoration", civilization: "Light", cost: 5, type: "Creature", race: "Initiate", power: 1000.0, rarity: "[Rare]", number: "14", Set: "[DM-04]", image: "images/0259.webp" },
  { ID: 260, name: "Re Bil, Seeker of Archery", civilization: "Light", cost: 7, type: "Creature", race: "Mecha Thunder", power: 6000.0, rarity: "[Uncommon]", number: "15", Set: "[DM-04]", image: "images/0260.webp" },
  { ID: 261, name: "Sarius, Vizier of Suppression", civilization: "Light", cost: 2, type: "Creature", race: "Initiate", power: 3000.0, rarity: "[Common]", number: "16", Set: "[DM-04]", image: "images/0261.webp" },
  { ID: 262, name: "Screaming Sunburst", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "17", Set: "[DM-04]", image: "images/0262.webp" },
  { ID: 263, name: "Whisking Whirlwind", civilization: "Light", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "18", Set: "[DM-04]", image: "images/0263.webp" },
  { ID: 264, name: "Aqua Guard", civilization: "Water", cost: 1, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Common]", number: "19", Set: "[DM-04]", image: "images/0264.webp" },
  { ID: 265, name: "Aqua Jolter", civilization: "Water", cost: 3, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Common]", number: "20", Set: "[DM-04]", image: "images/0265.webp" },
  { ID: 266, name: "Clone Factory", civilization: "Water", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "21", Set: "[DM-04]", image: "images/0266.webp" },
  { ID: 267, name: "Hunter Cluster", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Cluster", power: 1000.0, rarity: "[Uncommon]", number: "22", Set: "[DM-04]", image: "images/0267.webp" },
  { ID: 268, name: "Hydro Hurricane", civilization: "Water", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "23", Set: "[DM-04]", image: "images/0268.webp" },
  { ID: 269, name: "Keeper of the Sunlit Abyss", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Virus", power: 2000.0, rarity: "[Common]", number: "24", Set: "[DM-04]", image: "images/0269.webp" },
  { ID: 270, name: "Marinomancer", civilization: "Water", cost: 5, type: "Creature", race: "Cyber Lord", power: 2000.0, rarity: "[Rare]", number: "25", Set: "[DM-04]", image: "images/0270.webp" },
  { ID: 271, name: "Smile Angler", civilization: "Water", cost: 6, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Rare]", number: "26", Set: "[DM-04]", image: "images/0271.webp" },
  { ID: 272, name: "Chains of Sacrifice", civilization: "Darkness", cost: 8, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "27", Set: "[DM-04]", image: "images/0272.webp" },
  { ID: 273, name: "Darkpact", civilization: "Darkness", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "28", Set: "[DM-04]", image: "images/0273.webp" },
  { ID: 274, name: "Gigabolver", civilization: "Darkness", cost: 4, type: "Creature", race: "Chimera", power: 3000.0, rarity: "[Uncommon]", number: "29", Set: "[DM-04]", image: "images/0274.webp" },
  { ID: 275, name: "Gregoria, Princess of War", civilization: "Darkness", cost: 6, type: "Creature", race: "Dark Lord", power: 5000.0, rarity: "[Rare]", number: "30", Set: "[DM-04]", image: "images/0275.webp" },
  { ID: 276, name: "Gregorian Worm", civilization: "Darkness", cost: 4, type: "Creature", race: "Parasite Worm", power: 3000.0, rarity: "[Common]", number: "31", Set: "[DM-04]", image: "images/0276.webp" },
  { ID: 277, name: "Locomotiver", civilization: "Darkness", cost: 4, type: "Creature", race: "Hedrian", power: 1000.0, rarity: "[Uncommon]", number: "32", Set: "[DM-04]", image: "images/0277.webp" },
  { ID: 278, name: "Mongrel Man", civilization: "Darkness", cost: 5, type: "Creature", race: "Hedrian", power: 2000.0, rarity: "[Uncommon]", number: "33", Set: "[DM-04]", image: "images/0278.webp" },
  { ID: 279, name: "Photocide, Lord of the Wastes", civilization: "Darkness", cost: 5, type: "Creature", race: "Demon Command", power: 9000.0, rarity: "[Rare]", number: "34", Set: "[DM-04]", image: "images/0279.webp" },
  { ID: 280, name: "Purple Piercer", civilization: "Darkness", cost: 3, type: "Creature", race: "Brain Jacker", power: 2000.0, rarity: "[Common]", number: "35", Set: "[DM-04]", image: "images/0280.webp" },
  { ID: 281, name: "Shadow Moon, Cursed Shade", civilization: "Darkness", cost: 4, type: "Creature", race: "Ghost", power: 3000.0, rarity: "[Common]", number: "36", Set: "[DM-04]", image: "images/0281.webp" },
  { ID: 282, name: "Skeleton Thief, the Revealer", civilization: "Darkness", cost: 4, type: "Creature", race: "Living Dead", power: 2000.0, rarity: "[Common]", number: "37", Set: "[DM-04]", image: "images/0282.webp" },
  { ID: 283, name: "Soul Gulp", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "38", Set: "[DM-04]", image: "images/0283.webp" },
  { ID: 284, name: "Volcano Smog, Deceptive Shade", civilization: "Darkness", cost: 6, type: "Creature", race: "Ghost", power: 5000.0, rarity: "[Uncommon]", number: "39", Set: "[DM-04]", image: "images/0284.webp" },
  { ID: 285, name: "Blasto, Explosive Soldier", civilization: "Fire", cost: 3, type: "Creature", race: "Dragonoid", power: 2000.0, rarity: "[Common]", number: "40", Set: "[DM-04]", image: "images/0285.webp" },
  { ID: 286, name: "Chaotic Skyterror", civilization: "Fire", cost: 5, type: "Creature", race: "Armored Wyvern", power: 4000.0, rarity: "[Rare]", number: "41", Set: "[DM-04]", image: "images/0286.webp" },
  { ID: 287, name: "Kamikaze, Chainsaw Warrior", civilization: "Fire", cost: 2, type: "Creature", race: "Armorloid", power: 1000.0, rarity: "[Common]", number: "42", Set: "[DM-04]", image: "images/0287.webp" },
  { ID: 288, name: "Magmarex", civilization: "Fire", cost: 5, type: "Creature", race: "Rock Beast", power: 3000.0, rarity: "[Rare]", number: "43", Set: "[DM-04]", image: "images/0288.webp" },
  { ID: 289, name: "Mega Detonator", civilization: "Fire", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "44", Set: "[DM-04]", image: "images/0289.webp" },
  { ID: 290, name: "Missile Boy", civilization: "Fire", cost: 3, type: "Creature", race: "Human", power: 1000.0, rarity: "[Uncommon]", number: "45", Set: "[DM-04]", image: "images/0290.webp" },
  { ID: 291, name: "Pippie Kuppie", civilization: "Fire", cost: 2, type: "Creature", race: "Fire Bird", power: 1000.0, rarity: "[Common]", number: "46", Set: "[DM-04]", image: "images/0291.webp" },
  { ID: 292, name: "Sword of Malevolent Death", civilization: "Fire", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "47", Set: "[DM-04]", image: "images/0292.webp" },
  { ID: 293, name: "Ancient Giant", civilization: "Nature", cost: 8, type: "Creature", race: "Giant", power: 9000.0, rarity: "[Rare]", number: "48", Set: "[DM-04]", image: "images/0293.webp" },
  { ID: 294, name: "Cannon Shell", civilization: "Nature", cost: 4, type: "Creature", race: "Colony Beetle", power: 1000.0, rarity: "[Common]", number: "49", Set: "[DM-04]", image: "images/0294.webp" },
  { ID: 295, name: "Dew Mushroom", civilization: "Nature", cost: 3, type: "Creature", race: "Balloon Mushroom", power: 1000.0, rarity: "[Uncommon]", number: "50", Set: "[DM-04]", image: "images/0295.webp" },
  { ID: 296, name: "Exploding Cactus", civilization: "Nature", cost: 3, type: "Creature", race: "Tree Folk", power: 2000.0, rarity: "[Common]", number: "51", Set: "[DM-04]", image: "images/0296.webp" },
  { ID: 297, name: "Mystic Inscription", civilization: "Nature", cost: 6, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "52", Set: "[DM-04]", image: "images/0297.webp" },
  { ID: 298, name: "Sword of Benevolent Life", civilization: "Nature", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "53", Set: "[DM-04]", image: "images/0298.webp" },
  { ID: 299, name: "Three-Eyed Dragonfly", civilization: "Nature", cost: 5, type: "Creature", race: "Giant Insect", power: 4000.0, rarity: "[Uncommon]", number: "54", Set: "[DM-04]", image: "images/0299.webp" },
  { ID: 300, name: "Torcon", civilization: "Nature", cost: 2, type: "Creature", race: "Beast Folk", power: 1000.0, rarity: "[Common]", number: "55", Set: "[DM-04]", image: "images/0300.webp" },
  { ID: 301, name: "Syrius, Firmament Elemental", civilization: "Light", cost: 11, type: "Creature", race: "Angel Command", power: 12000.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-05]", image: "images/0301.webp" },
  { ID: 302, name: "King Tsunami", civilization: "Water", cost: 12, type: "Creature", race: "Leviathan", power: 12000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-05]", image: "images/0302.webp" },
  { ID: 303, name: "Death Cruzer, the Annihilator", civilization: "Darkness", cost: 7, type: "Creature", race: "Demon Command", power: 13000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-05]", image: "images/0303.webp" },
  { ID: 304, name: "Billion-Degree Dragon", civilization: "Fire", cost: 10, type: "Creature", race: "Armored Dragon", power: 15000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-05]", image: "images/0304.webp" },
  { ID: 305, name: "Avalanche Giant", civilization: "Nature", cost: 6, type: "Creature", race: "Giant", power: 8000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-05]", image: "images/0305.webp" },
  { ID: 306, name: "La Byle, Seeker of the Winds", civilization: "Light", cost: 7, type: "Creature", race: "Mecha Thunder", power: 5000.0, rarity: "[Very Rare]", number: "1", Set: "[DM-05]", image: "images/0306.webp" },
  { ID: 307, name: "King Mazelan", civilization: "Water", cost: 8, type: "Creature", race: "Leviathan", power: 7000.0, rarity: "[Very Rare]", number: "2", Set: "[DM-05]", image: "images/0307.webp" },
  { ID: 308, name: "Sinister General Damudo", civilization: "Darkness", cost: 6, type: "Creature", race: "Dark Lord", power: 5000.0, rarity: "[Very Rare]", number: "3", Set: "[DM-05]", image: "images/0308.webp" },
  { ID: 309, name: "Bladerush Skyterror Q", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Wyvern", power: 5000.0, rarity: "[Very Rare]", number: "4", Set: "[DM-05]", image: "images/0309.webp" },
  { ID: 310, name: "Obsidian Scarab", civilization: "Nature", cost: 6, type: "Creature", race: "Giant Insect", power: 5000.0, rarity: "[Very Rare]", number: "5", Set: "[DM-05]", image: "images/0310.webp" },
  { ID: 311, name: "Ballus, Dogfight Enforcer Q", civilization: "Light", cost: 5, type: "Creature", race: "Survivor/Berserker", power: 3000.0, rarity: "[Uncommon]", number: "6", Set: "[DM-05]", image: "images/0311.webp" },
  { ID: 312, name: "Calgo, Vizier of Rainclouds", civilization: "Light", cost: 3, type: "Creature", race: "Initiate", power: 2000.0, rarity: "[Common]", number: "7", Set: "[DM-05]", image: "images/0312.webp" },
  { ID: 313, name: "Gallia Zohl, Iron Guardian Q", civilization: "Light", cost: 5, type: "Creature", race: "Survivor/Guardian", power: 2000.0, rarity: "[Common]", number: "8", Set: "[DM-05]", image: "images/0313.webp" },
  { ID: 314, name: "Glory Snow", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "9", Set: "[DM-05]", image: "images/0314.webp" },
  { ID: 315, name: "Kulus, Soulshine Enforcer", civilization: "Light", cost: 4, type: "Creature", race: "Berserker", power: 3500.0, rarity: "[Common]", number: "10", Set: "[DM-05]", image: "images/0315.webp" },
  { ID: 316, name: "La Guile, Seeker of Skyfire", civilization: "Light", cost: 6, type: "Creature", race: "Mecha Thunder", power: 7500.0, rarity: "[Uncommon]", number: "11", Set: "[DM-05]", image: "images/0316.webp" },
  { ID: 317, name: "Le Quist, the Oracle", civilization: "Light", cost: 2, type: "Creature", race: "Light Bringer", power: 1500.0, rarity: "[Common]", number: "12", Set: "[DM-05]", image: "images/0317.webp" },
  { ID: 318, name: "Snork La, Shrine Guardian", civilization: "Light", cost: 3, type: "Creature", race: "Guardian", power: 3000.0, rarity: "[Rare]", number: "13", Set: "[DM-05]", image: "images/0318.webp" },
  { ID: 319, name: "Syforce, Aurora Elemental", civilization: "Light", cost: 7, type: "Creature", race: "Angel Command", power: 7000.0, rarity: "[Rare]", number: "14", Set: "[DM-05]", image: "images/0319.webp" },
  { ID: 320, name: "Thunder Net", civilization: "Light", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "15", Set: "[DM-05]", image: "images/0320.webp" },
  { ID: 321, name: "Aqua Surfer", civilization: "Water", cost: 6, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Uncommon]", number: "16", Set: "[DM-05]", image: "images/0321.webp" },
  { ID: 322, name: "Divine Riptide", civilization: "Water", cost: 9, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "17", Set: "[DM-05]", image: "images/0322.webp" },
  { ID: 323, name: "Lurking Eel", civilization: "Water", cost: 6, type: "Creature", race: "Gel Fish", power: 4000.0, rarity: "[Common]", number: "18", Set: "[DM-05]", image: "images/0323.webp" },
  { ID: 324, name: "Miracle Quest", civilization: "Water", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "19", Set: "[DM-05]", image: "images/0324.webp" },
  { ID: 325, name: "Pokolul", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Lord", power: 2000.0, rarity: "[Rare]", number: "20", Set: "[DM-05]", image: "images/0325.webp" },
  { ID: 326, name: "Sea Slug", civilization: "Water", cost: 8, type: "Creature", race: "Gel Fish", power: 6000.0, rarity: "[Rare]", number: "21", Set: "[DM-05]", image: "images/0326.webp" },
  { ID: 327, name: "Solidskin Fish", civilization: "Water", cost: 3, type: "Creature", race: "Fish", power: 3000.0, rarity: "[Common]", number: "22", Set: "[DM-05]", image: "images/0327.webp" },
  { ID: 328, name: "Spikestrike Ichthys Q", civilization: "Water", cost: 6, type: "Creature", race: "Survivor/Fish", power: 3000.0, rarity: "[Common]", number: "23", Set: "[DM-05]", image: "images/0328.webp" },
  { ID: 329, name: "Split-Head Hydroturtle Q", civilization: "Water", cost: 5, type: "Creature", race: "Survivor/Gel Fish", power: 2000.0, rarity: "[Uncommon]", number: "24", Set: "[DM-05]", image: "images/0329.webp" },
  { ID: 330, name: "Steel-Turret Cluster", civilization: "Water", cost: 5, type: "Creature", race: "Cyber Cluster", power: 3000.0, rarity: "[Common]", number: "25", Set: "[DM-05]", image: "images/0330.webp" },
  { ID: 331, name: "Gigakail", civilization: "Darkness", cost: 5, type: "Creature", race: "Chimera", power: 4000.0, rarity: "[Uncommon]", number: "26", Set: "[DM-05]", image: "images/0331.webp" },
  { ID: 332, name: "Gigaling Q", civilization: "Darkness", cost: 5, type: "Creature", race: "Survivor/Chimera", power: 2000.0, rarity: "[Common]", number: "27", Set: "[DM-05]", image: "images/0332.webp" },
  { ID: 333, name: "Gigazoul", civilization: "Darkness", cost: 3, type: "Creature", race: "Chimera", power: 3000.0, rarity: "[Common]", number: "28", Set: "[DM-05]", image: "images/0333.webp" },
  { ID: 334, name: "Horned Mutant", civilization: "Darkness", cost: 5, type: "Creature", race: "Hedrian", power: 3000.0, rarity: "[Uncommon]", number: "29", Set: "[DM-05]", image: "images/0334.webp" },
  { ID: 335, name: "Jewel Spider", civilization: "Darkness", cost: 2, type: "Creature", race: "Brain Jacker", power: 1000.0, rarity: "[Common]", number: "30", Set: "[DM-05]", image: "images/0335.webp" },
  { ID: 336, name: "Scheming Hands", civilization: "Darkness", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "31", Set: "[DM-05]", image: "images/0336.webp" },
  { ID: 337, name: "Skullsweeper Q", civilization: "Darkness", cost: 4, type: "Creature", race: "Survivor/Brain Jacker", power: 1000.0, rarity: "[Rare]", number: "32", Set: "[DM-05]", image: "images/0337.webp" },
  { ID: 338, name: "Slime Veil", civilization: "Darkness", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "33", Set: "[DM-05]", image: "images/0338.webp" },
  { ID: 339, name: "Vashuna, Sword Dancer", civilization: "Darkness", cost: 5, type: "Creature", race: "Demon Command", power: 7000.0, rarity: "[Rare]", number: "34", Set: "[DM-05]", image: "images/0339.webp" },
  { ID: 340, name: "Wisp Howler, Shadow of Tears", civilization: "Darkness", cost: 3, type: "Creature", race: "Ghost", power: 2000.0, rarity: "[Common]", number: "35", Set: "[DM-05]", image: "images/0340.webp" },
  { ID: 341, name: "Blazosaur Q", civilization: "Fire", cost: 2, type: "Creature", race: "Survivor/Rock Beast", power: 1000.0, rarity: "[Common]", number: "36", Set: "[DM-05]", image: "images/0341.webp" },
  { ID: 342, name: "Bolgash Dragon", civilization: "Fire", cost: 8, type: "Creature", race: "Armored Dragon", power: 4000.0, rarity: "[Uncommon]", number: "37", Set: "[DM-05]", image: "images/0342.webp" },
  { ID: 343, name: "Bombat, General of Speed", civilization: "Fire", cost: 5, type: "Creature", race: "Dragonoid", power: 3000.0, rarity: "[Uncommon]", number: "38", Set: "[DM-05]", image: "images/0343.webp" },
  { ID: 344, name: "Cannoneer Bargon", civilization: "Fire", cost: 4, type: "Creature", race: "Armorloid", power: 4000.0, rarity: "[Rare]", number: "39", Set: "[DM-05]", image: "images/0344.webp" },
  { ID: 345, name: "Cataclysmic Eruption", civilization: "Fire", cost: 8, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "40", Set: "[DM-05]", image: "images/0345.webp" },
  { ID: 346, name: "Cyclone Panic", civilization: "Fire", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "41", Set: "[DM-05]", image: "images/0346.webp" },
  { ID: 347, name: "Kip Chippotto", civilization: "Fire", cost: 3, type: "Creature", race: "Fire Bird", power: 1000.0, rarity: "[Common]", number: "42", Set: "[DM-05]", image: "images/0347.webp" },
  { ID: 348, name: "Rikabu, the Dismantler", civilization: "Fire", cost: 3, type: "Creature", race: "Machine Eater", power: 1000.0, rarity: "[Common]", number: "43", Set: "[DM-05]", image: "images/0348.webp" },
  { ID: 349, name: "Ruthless Skyterror", civilization: "Fire", cost: 4, type: "Creature", race: "Armored Wyvern", power: 6000.0, rarity: "[Common]", number: "44", Set: "[DM-05]", image: "images/0349.webp" },
  { ID: 350, name: "Twin-Cannon Skyterror", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Wyvern", power: 7000.0, rarity: "[Rare]", number: "45", Set: "[DM-05]", image: "images/0350.webp" },
  { ID: 351, name: "Ambush Scorpion", civilization: "Nature", cost: 5, type: "Creature", race: "Giant Insect", power: 3000.0, rarity: "[Common]", number: "46", Set: "[DM-05]", image: "images/0351.webp" },
  { ID: 352, name: "Balloonshroom Q", civilization: "Nature", cost: 4, type: "Creature", race: "Survivor/Balloon Mushroom", power: 2000.0, rarity: "[Uncommon]", number: "47", Set: "[DM-05]", image: "images/0352.webp" },
  { ID: 353, name: "Bloodwing Mantis", civilization: "Nature", cost: 5, type: "Creature", race: "Giant Insect", power: 6000.0, rarity: "[Rare]", number: "48", Set: "[DM-05]", image: "images/0353.webp" },
  { ID: 354, name: "Brutal Charge", civilization: "Nature", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "49", Set: "[DM-05]", image: "images/0354.webp" },
  { ID: 355, name: "Crow Winger", civilization: "Nature", cost: 2, type: "Creature", race: "Beast Folk", power: 1000.0, rarity: "[Common]", number: "50", Set: "[DM-05]", image: "images/0355.webp" },
  { ID: 356, name: "Enchanted Soil", civilization: "Nature", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "51", Set: "[DM-05]", image: "images/0356.webp" },
  { ID: 357, name: "Moon Horn", civilization: "Nature", cost: 6, type: "Creature", race: "Horned Beast", power: 6000.0, rarity: "[Uncommon]", number: "52", Set: "[DM-05]", image: "images/0357.webp" },
  { ID: 358, name: "Nocturnal Giant", civilization: "Nature", cost: 7, type: "Creature", race: "Giant", power: 7000.0, rarity: "[Rare]", number: "53", Set: "[DM-05]", image: "images/0358.webp" },
  { ID: 359, name: "Scissor Scarab", civilization: "Nature", cost: 7, type: "Creature", race: "Giant Insect", power: 5000.0, rarity: "[Common]", number: "54", Set: "[DM-05]", image: "images/0359.webp" },
  { ID: 360, name: "Smash Horn Q", civilization: "Nature", cost: 3, type: "Creature", race: "Survivor/Horned Beast", power: 2000.0, rarity: "[Common]", number: "55", Set: "[DM-05]", image: "images/0360.webp" },
  { ID: 361, name: "Craze Valkyrie, the Drastic", civilization: "Light", cost: 6, type: "Evolution Creature", race: "Initiate", power: 7500.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-06]", image: "images/0361.webp" },
  { ID: 362, name: "Laveil, Seeker of Catastrophe", civilization: "Light", cost: 8, type: "Creature", race: "Mecha Thunder", power: 8500.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-06]", image: "images/0362.webp" },
  { ID: 363, name: "Crystal Jouster", civilization: "Water", cost: 7, type: "Evolution Creature", race: "Liquid People", power: 7000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-06]", image: "images/0363.webp" },
  { ID: 364, name: "Q-tronic Hypermind", civilization: "Water", cost: 8, type: "Evolution Creature", race: "Survivor", power: 8000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-06]", image: "images/0364.webp" },
  { ID: 365, name: "Daidalos, General of Fury", civilization: "Darkness", cost: 4, type: "Creature", race: "Demon Command", power: 11000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-06]", image: "images/0365.webp" },
  { ID: 366, name: "Phantasmal Horror Gigazald", civilization: "Darkness", cost: 5, type: "Evolution Creature", race: "Chimera", power: 5000.0, rarity: "[Super Rare]", number: "S6", Set: "[DM-06]", image: "images/0366.webp" },
  { ID: 367, name: "Bolmeteus Steel Dragon", civilization: "Fire", cost: 7, type: "Creature", race: "Armored Dragon", power: 7000.0, rarity: "[Super Rare]", number: "S7", Set: "[DM-06]", image: "images/0367.webp" },
  { ID: 368, name: "Lava Walker Executo", civilization: "Fire", cost: 4, type: "Evolution Creature", race: "Dragonoid", power: 5000.0, rarity: "[Super Rare]", number: "S8", Set: "[DM-06]", image: "images/0368.webp" },
  { ID: 369, name: "Cliffcrush Giant", civilization: "Nature", cost: 5, type: "Creature", race: "Giant", power: 7000.0, rarity: "[Super Rare]", number: "S9", Set: "[DM-06]", image: "images/0369.webp" },
  { ID: 370, name: "Ultra Mantis, Scourge of Fate", civilization: "Nature", cost: 6, type: "Evolution Creature", race: "Giant Insect", power: 9000.0, rarity: "[Super Rare]", number: "S10", Set: "[DM-06]", image: "images/0370.webp" },
  { ID: 371, name: "Invincible Aura", civilization: "Light", cost: 13, type: "Spell", race: "0", power: 0, rarity: "[Very Rare]", number: "1", Set: "[DM-06]", image: "images/0371.webp" },
  { ID: 372, name: "Lu Gila, Silver Rift Guardian", civilization: "Light", cost: 5, type: "Creature", race: "Guardian", power: 4000.0, rarity: "[Very Rare]", number: "2", Set: "[DM-06]", image: "images/0372.webp" },
  { ID: 373, name: "Aeropica", civilization: "Water", cost: 7, type: "Creature", race: "Sea Hacker", power: 4000.0, rarity: "[Very Rare]", number: "3", Set: "[DM-06]", image: "images/0373.webp" },
  { ID: 374, name: "Invincible Technology", civilization: "Water", cost: 13, type: "Spell", race: "0", power: 0, rarity: "[Very Rare]", number: "4", Set: "[DM-06]", image: "images/0374.webp" },
  { ID: 375, name: "Invincible Abyss", civilization: "Darkness", cost: 13, type: "Spell", race: "0", power: 0, rarity: "[Very Rare]", number: "5", Set: "[DM-06]", image: "images/0375.webp" },
  { ID: 376, name: "Tank Mutant", civilization: "Darkness", cost: 9, type: "Creature", race: "Hedrian", power: 6000.0, rarity: "[Very Rare]", number: "6", Set: "[DM-06]", image: "images/0376.webp" },
  { ID: 377, name: "Invincible Cataclysm", civilization: "Fire", cost: 13, type: "Spell", race: "0", power: 0, rarity: "[Very Rare]", number: "7", Set: "[DM-06]", image: "images/0377.webp" },
  { ID: 378, name: "Valiant Warrior Exorious", civilization: "Fire", cost: 6, type: "Creature", race: "Armorloid", power: 4000.0, rarity: "[Very Rare]", number: "8", Set: "[DM-06]", image: "images/0378.webp" },
  { ID: 379, name: "Invincible Unity", civilization: "Nature", cost: 13, type: "Spell", race: "0", power: 0, rarity: "[Very Rare]", number: "9", Set: "[DM-06]", image: "images/0379.webp" },
  { ID: 380, name: "Splinterclaw Wasp", civilization: "Nature", cost: 7, type: "Creature", race: "Giant Insect", power: 4000.0, rarity: "[Very Rare]", number: "10", Set: "[DM-06]", image: "images/0380.webp" },
  { ID: 381, name: "Adomis, the Oracle", civilization: "Light", cost: 3, type: "Creature", race: "Light Bringer", power: 2000.0, rarity: "[Uncommon]", number: "11", Set: "[DM-06]", image: "images/0381.webp" },
  { ID: 382, name: "Arc Bine, the Astounding", civilization: "Light", cost: 5, type: "Evolution Creature", race: "Guardian", power: 5000.0, rarity: "[Rare]", number: "12", Set: "[DM-06]", image: "images/0382.webp" },
  { ID: 383, name: "Ballas, Vizier of Electrons", civilization: "Light", cost: 2, type: "Creature", race: "Initiate", power: 2000.0, rarity: "[Common]", number: "13", Set: "[DM-06]", image: "images/0383.webp" },
  { ID: 384, name: "Bonds of Justice", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "14", Set: "[DM-06]", image: "images/0384.webp" },
  { ID: 385, name: "Chekicul, Vizier of Endurance", civilization: "Light", cost: 5, type: "Creature", race: "Initiate", power: 1000.0, rarity: "[Common]", number: "15", Set: "[DM-06]", image: "images/0385.webp" },
  { ID: 386, name: "Chen Treg, Vizier of Blades", civilization: "Light", cost: 5, type: "Creature", race: "Initiate", power: 2000.0, rarity: "[Common]", number: "16", Set: "[DM-06]", image: "images/0386.webp" },
  { ID: 387, name: "Cosmogold, Spectral Knight", civilization: "Light", cost: 4, type: "Creature", race: "Rainbow Phantom", power: 3000.0, rarity: "[Rare]", number: "17", Set: "[DM-06]", image: "images/0387.webp" },
  { ID: 388, name: "Dava Torey, Seeker of Clouds", civilization: "Light", cost: 6, type: "Creature", race: "Mecha Thunder", power: 5500.0, rarity: "[Uncommon]", number: "18", Set: "[DM-06]", image: "images/0388.webp" },
  { ID: 389, name: "Forbos, Sanctum Guardian Q", civilization: "Light", cost: 6, type: "Creature", race: "Survivor/Guardian", power: 4000.0, rarity: "[Rare]", number: "19", Set: "[DM-06]", image: "images/0389.webp" },
  { ID: 390, name: "Gariel, Elemental of Sunbeams", civilization: "Light", cost: 5, type: "Creature", race: "Angel Command", power: 7500.0, rarity: "[Rare]", number: "20", Set: "[DM-06]", image: "images/0390.webp" },
  { ID: 391, name: "Kanesill, the Explorer", civilization: "Light", cost: 3, type: "Creature", race: "Gladiator", power: 4000.0, rarity: "[Common]", number: "21", Set: "[DM-06]", image: "images/0391.webp" },
  { ID: 392, name: "Lightning Grass", civilization: "Light", cost: 3, type: "Creature", race: "Starlight Tree", power: 3000.0, rarity: "[Common]", number: "22", Set: "[DM-06]", image: "images/0392.webp" },
  { ID: 393, name: "Moontear, Spectral Knight", civilization: "Light", cost: 2, type: "Creature", race: "Rainbow Phantom", power: 3500.0, rarity: "[Uncommon]", number: "23", Set: "[DM-06]", image: "images/0393.webp" },
  { ID: 394, name: "Protective Force", civilization: "Light", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "24", Set: "[DM-06]", image: "images/0394.webp" },
  { ID: 395, name: "Rain of Arrows", civilization: "Light", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "25", Set: "[DM-06]", image: "images/0395.webp" },
  { ID: 396, name: "Razorpine Tree", civilization: "Light", cost: 5, type: "Creature", race: "Starlight Tree", power: 1000.0, rarity: "[Uncommon]", number: "26", Set: "[DM-06]", image: "images/0396.webp" },
  { ID: 397, name: "Sphere of Wonder", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "27", Set: "[DM-06]", image: "images/0397.webp" },
  { ID: 398, name: "Telitol, the Explorer", civilization: "Light", cost: 4, type: "Creature", race: "Gladiator", power: 3000.0, rarity: "[Rare]", number: "28", Set: "[DM-06]", image: "images/0398.webp" },
  { ID: 399, name: "Vess, the Oracle", civilization: "Light", cost: 1, type: "Creature", race: "Light Bringer", power: 2000.0, rarity: "[Common]", number: "29", Set: "[DM-06]", image: "images/0399.webp" },
  { ID: 400, name: "Yuluk, the Oracle", civilization: "Light", cost: 1, type: "Creature", race: "Light Bringer", power: 2500.0, rarity: "[Common]", number: "30", Set: "[DM-06]", image: "images/0400.webp" },
  { ID: 401, name: "Aqua Rider", civilization: "Water", cost: 4, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Common]", number: "31", Set: "[DM-06]", image: "images/0401.webp" },
  { ID: 402, name: "Energy Stream", civilization: "Water", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "32", Set: "[DM-06]", image: "images/0402.webp" },
  { ID: 403, name: "Fort Megacluster", civilization: "Water", cost: 5, type: "Evolution Creature", race: "Cyber Cluster", power: 5000.0, rarity: "[Rare]", number: "33", Set: "[DM-06]", image: "images/0403.webp" },
  { ID: 404, name: "Hazard Crawler", civilization: "Water", cost: 5, type: "Creature", race: "Earth Eater", power: 6000.0, rarity: "[Uncommon]", number: "34", Set: "[DM-06]", image: "images/0404.webp" },
  { ID: 405, name: "King Triumphant", civilization: "Water", cost: 8, type: "Creature", race: "Leviathan", power: 7000.0, rarity: "[Rare]", number: "35", Set: "[DM-06]", image: "images/0405.webp" },
  { ID: 406, name: "Kyuroro", civilization: "Water", cost: 6, type: "Creature", race: "Cyber Lord", power: 2000.0, rarity: "[Rare]", number: "36", Set: "[DM-06]", image: "images/0406.webp" },
  { ID: 407, name: "Madrillon Fish", civilization: "Water", cost: 2, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Common]", number: "37", Set: "[DM-06]", image: "images/0407.webp" },
  { ID: 408, name: "Midnight Crawler", civilization: "Water", cost: 8, type: "Creature", race: "Earth Eater", power: 6000.0, rarity: "[Rare]", number: "38", Set: "[DM-06]", image: "images/0408.webp" },
  { ID: 409, name: "Mystic Dreamscape", civilization: "Water", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "39", Set: "[DM-06]", image: "images/0409.webp" },
  { ID: 410, name: "Neon Cluster", civilization: "Water", cost: 7, type: "Creature", race: "Cyber Cluster", power: 4000.0, rarity: "[Uncommon]", number: "40", Set: "[DM-06]", image: "images/0410.webp" },
  { ID: 411, name: "Overload Cluster", civilization: "Water", cost: 5, type: "Creature", race: "Cyber Cluster", power: 4000.0, rarity: "[Uncommon]", number: "41", Set: "[DM-06]", image: "images/0411.webp" },
  { ID: 412, name: "Promephius Q", civilization: "Water", cost: 3, type: "Creature", race: "Survivor/Sea Hacker", power: 2000.0, rarity: "[Common]", number: "42", Set: "[DM-06]", image: "images/0412.webp" },
  { ID: 413, name: "Raptor Fish", civilization: "Water", cost: 6, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Rare]", number: "43", Set: "[DM-06]", image: "images/0413.webp" },
  { ID: 414, name: "Ripple Lotus Q", civilization: "Water", cost: 6, type: "Creature", race: "Survivor/Cyber Virus", power: 2000.0, rarity: "[Rare]", number: "44", Set: "[DM-06]", image: "images/0414.webp" },
  { ID: 415, name: "Shock Hurricane", civilization: "Water", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "45", Set: "[DM-06]", image: "images/0415.webp" },
  { ID: 416, name: "Sopian", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Lord", power: 2000.0, rarity: "[Common]", number: "46", Set: "[DM-06]", image: "images/0416.webp" },
  { ID: 417, name: "Spiral Gate", civilization: "Water", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "47", Set: "[DM-06]", image: "images/0417.webp" },
  { ID: 418, name: "Steam Star", civilization: "Water", cost: 2, type: "Creature", race: "Cyber Virus", power: 1000.0, rarity: "[Common]", number: "48", Set: "[DM-06]", image: "images/0418.webp" },
  { ID: 419, name: "Thrash Crawler", civilization: "Water", cost: 4, type: "Creature", race: "Earth Eater", power: 5000.0, rarity: "[Uncommon]", number: "49", Set: "[DM-06]", image: "images/0419.webp" },
  { ID: 420, name: "Zepimeteus", civilization: "Water", cost: 1, type: "Creature", race: "Sea Hacker", power: 2000.0, rarity: "[Common]", number: "50", Set: "[DM-06]", image: "images/0420.webp" },
  { ID: 421, name: "Bazooka Mutant", civilization: "Darkness", cost: 4, type: "Creature", race: "Hedrian", power: 8000.0, rarity: "[Uncommon]", number: "51", Set: "[DM-06]", image: "images/0421.webp" },
  { ID: 422, name: "Cursed Pincher", civilization: "Darkness", cost: 4, type: "Creature", race: "Brain Jacker", power: 2000.0, rarity: "[Common]", number: "52", Set: "[DM-06]", image: "images/0422.webp" },
  { ID: 423, name: "Death Smoke", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "53", Set: "[DM-06]", image: "images/0423.webp" },
  { ID: 424, name: "Frost Specter, Shadow of Age", civilization: "Darkness", cost: 3, type: "Evolution Creature", race: "Ghost", power: 5000.0, rarity: "[Rare]", number: "54", Set: "[DM-06]", image: "images/0424.webp" },
  { ID: 425, name: "Future Slash", civilization: "Darkness", cost: 7, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "55", Set: "[DM-06]", image: "images/0425.webp" },
  { ID: 426, name: "Gigagriff", civilization: "Darkness", cost: 6, type: "Creature", race: "Chimera", power: 4000.0, rarity: "[Uncommon]", number: "56", Set: "[DM-06]", image: "images/0426.webp" },
  { ID: 427, name: "Gnarvash, Merchant of Blood", civilization: "Darkness", cost: 6, type: "Creature", race: "Demon Command", power: 8000.0, rarity: "[Rare]", number: "57", Set: "[DM-06]", image: "images/0427.webp" },
  { ID: 428, name: "Grave Worm Q", civilization: "Darkness", cost: 5, type: "Creature", race: "Survivor/Parasite Worm", power: 3000.0, rarity: "[Rare]", number: "58", Set: "[DM-06]", image: "images/0428.webp" },
  { ID: 429, name: "Grim Soul, Shadow of Reversal", civilization: "Darkness", cost: 5, type: "Creature", race: "Ghost", power: 3000.0, rarity: "[Common]", number: "59", Set: "[DM-06]", image: "images/0429.webp" },
  { ID: 430, name: "Grinning Axe, the Monstrosity", civilization: "Darkness", cost: 3, type: "Creature", race: "Devil Mask", power: 1000.0, rarity: "[Common]", number: "60", Set: "[DM-06]", image: "images/0430.webp" },
  { ID: 431, name: "Intense Evil", civilization: "Darkness", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "61", Set: "[DM-06]", image: "images/0431.webp" },
  { ID: 432, name: "Junkatz, Rabid Doll", civilization: "Darkness", cost: 2, type: "Creature", race: "Death Puppet", power: 2000.0, rarity: "[Common]", number: "62", Set: "[DM-06]", image: "images/0432.webp" },
  { ID: 433, name: "Lone Tear, Shadow of Solitude", civilization: "Darkness", cost: 1, type: "Creature", race: "Ghost", power: 2000.0, rarity: "[Common]", number: "63", Set: "[DM-06]", image: "images/0433.webp" },
  { ID: 434, name: "Lupa, Poison-Tipped Doll", civilization: "Darkness", cost: 2, type: "Creature", race: "Death Puppet", power: 1000.0, rarity: "[Uncommon]", number: "64", Set: "[DM-06]", image: "images/0434.webp" },
  { ID: 435, name: "Proclamation of Death", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "65", Set: "[DM-06]", image: "images/0435.webp" },
  { ID: 436, name: "Schuka, Duke of Amnesia", civilization: "Darkness", cost: 6, type: "Creature", race: "Dark Lord", power: 5000.0, rarity: "[Rare]", number: "66", Set: "[DM-06]", image: "images/0436.webp" },
  { ID: 437, name: "Skullcutter, Swarm Leader", civilization: "Darkness", cost: 4, type: "Creature", race: "Devil Mask", power: 4000.0, rarity: "[Uncommon]", number: "67", Set: "[DM-06]", image: "images/0437.webp" },
  { ID: 438, name: "Tentacle Worm", civilization: "Darkness", cost: 4, type: "Creature", race: "Parasite Worm", power: 3000.0, rarity: "[Common]", number: "68", Set: "[DM-06]", image: "images/0438.webp" },
  { ID: 439, name: "Vile Mulder, Wing of the Void", civilization: "Darkness", cost: 4, type: "Creature", race: "Demon Command", power: 7000.0, rarity: "[Rare]", number: "69", Set: "[DM-06]", image: "images/0439.webp" },
  { ID: 440, name: "Zorvaz, the Bonecrusher", civilization: "Darkness", cost: 5, type: "Creature", race: "Demon Command", power: 8000.0, rarity: "[Common]", number: "70", Set: "[DM-06]", image: "images/0440.webp" },
  { ID: 441, name: "Armored Decimator Valkaizer", civilization: "Fire", cost: 5, type: "Evolution Creature", race: "Human", power: 5000.0, rarity: "[Rare]", number: "71", Set: "[DM-06]", image: "images/0441.webp" },
  { ID: 442, name: "Armored Scout Gestuchar", civilization: "Fire", cost: 5, type: "Creature", race: "Armorloid", power: 4000.0, rarity: "[Common]", number: "72", Set: "[DM-06]", image: "images/0442.webp" },
  { ID: 443, name: "Automated Weaponmaster Machai", civilization: "Fire", cost: 4, type: "Creature", race: "Armorloid", power: 4000.0, rarity: "[Common]", number: "73", Set: "[DM-06]", image: "images/0443.webp" },
  { ID: 444, name: "Badlands Lizard", civilization: "Fire", cost: 5, type: "Creature", race: "Dune Gecko", power: 3000.0, rarity: "[Rare]", number: "74", Set: "[DM-06]", image: "images/0444.webp" },
  { ID: 445, name: "Bazagazeal Dragon", civilization: "Fire", cost: 8, type: "Creature", race: "Armored Dragon", power: 8000.0, rarity: "[Rare]", number: "75", Set: "[DM-06]", image: "images/0445.webp" },
  { ID: 446, name: "Choya, the Unheeding", civilization: "Fire", cost: 2, type: "Creature", race: "Human", power: 1000.0, rarity: "[Common]", number: "76", Set: "[DM-06]", image: "images/0446.webp" },
  { ID: 447, name: "Cocco Lupia", civilization: "Fire", cost: 3, type: "Creature", race: "Fire Bird", power: 1000.0, rarity: "[Uncommon]", number: "77", Set: "[DM-06]", image: "images/0447.webp" },
  { ID: 448, name: "Comet Missile", civilization: "Fire", cost: 1, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "78", Set: "[DM-06]", image: "images/0448.webp" },
  { ID: 449, name: "Crisis Boulder", civilization: "Fire", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "79", Set: "[DM-06]", image: "images/0449.webp" },
  { ID: 450, name: "Cutthroat Skyterror", civilization: "Fire", cost: 3, type: "Creature", race: "Armored Wyvern", power: 5000.0, rarity: "[Uncommon]", number: "80", Set: "[DM-06]", image: "images/0450.webp" },
  { ID: 451, name: "Legionnaire Lizard", civilization: "Fire", cost: 6, type: "Creature", race: "Dune Gecko", power: 4000.0, rarity: "[Common]", number: "81", Set: "[DM-06]", image: "images/0451.webp" },
  { ID: 452, name: "Migasa, Adept of Chaos", civilization: "Fire", cost: 3, type: "Creature", race: "Human", power: 2000.0, rarity: "[Uncommon]", number: "82", Set: "[DM-06]", image: "images/0452.webp" },
  { ID: 453, name: "Phantom Dragon's Flame", civilization: "Fire", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "83", Set: "[DM-06]", image: "images/0453.webp" },
  { ID: 454, name: "Picora's Wrench", civilization: "Fire", cost: 2, type: "Creature", race: "Xenoparts", power: 2000.0, rarity: "[Common]", number: "84", Set: "[DM-06]", image: "images/0454.webp" },
  { ID: 455, name: "Pyrofighter Magnus", civilization: "Fire", cost: 3, type: "Creature", race: "Dragonoid", power: 3000.0, rarity: "[Common]", number: "85", Set: "[DM-06]", image: "images/0455.webp" },
  { ID: 456, name: "Q-tronic Gargantua", civilization: "Fire", cost: 6, type: "Evolution Creature", race: "Survivor", power: 9000.0, rarity: "[Rare]", number: "86", Set: "[DM-06]", image: "images/0456.webp" },
  { ID: 457, name: "Rikabu's Screwdriver", civilization: "Fire", cost: 2, type: "Creature", race: "Xenoparts", power: 1000.0, rarity: "[Rare]", number: "87", Set: "[DM-06]", image: "images/0457.webp" },
  { ID: 458, name: "Rumblesaur Q", civilization: "Fire", cost: 6, type: "Creature", race: "Rock Beast", power: 3000.0, rarity: "[Uncommon]", number: "88", Set: "[DM-06]", image: "images/0458.webp" },
  { ID: 459, name: "Spastic Missile", civilization: "Fire", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "89", Set: "[DM-06]", image: "images/0459.webp" },
  { ID: 460, name: "Torchclencher", civilization: "Fire", cost: 3, type: "Creature", race: "Dragonoid", power: 2000.0, rarity: "[Common]", number: "90", Set: "[DM-06]", image: "images/0460.webp" },
  { ID: 461, name: "Bliss Totem, Avatar of Luck", civilization: "Nature", cost: 6, type: "Creature", race: "Mystery Totem", power: 5000.0, rarity: "[Uncommon]", number: "91", Set: "[DM-06]", image: "images/0461.webp" },
  { ID: 462, name: "Cantankerous Giant", civilization: "Nature", cost: 7, type: "Creature", race: "Giant", power: 8000.0, rarity: "[Uncommon]", number: "92", Set: "[DM-06]", image: "images/0462.webp" },
  { ID: 463, name: "Carrier Shell", civilization: "Nature", cost: 3, type: "Creature", race: "Colony Beetle", power: 2000.0, rarity: "[Common]", number: "93", Set: "[DM-06]", image: "images/0463.webp" },
  { ID: 464, name: "Charmilia, the Enticer", civilization: "Nature", cost: 4, type: "Creature", race: "Snow Faerie", power: 3000.0, rarity: "[Rare]", number: "94", Set: "[DM-06]", image: "images/0464.webp" },
  { ID: 465, name: "Clobber Totem", civilization: "Nature", cost: 6, type: "Creature", race: "Mystery Totem", power: 4000.0, rarity: "[Rare]", number: "95", Set: "[DM-06]", image: "images/0465.webp" },
  { ID: 466, name: "Dimension Gate", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "96", Set: "[DM-06]", image: "images/0466.webp" },
  { ID: 467, name: "Factory Shell Q", civilization: "Nature", cost: 6, type: "Creature", race: "Survivor/Colony Beetle", power: 2000.0, rarity: "[Rare]", number: "97", Set: "[DM-06]", image: "images/0467.webp" },
  { ID: 468, name: "Faerie Life", civilization: "Nature", cost: 2, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "98", Set: "[DM-06]", image: "images/0468.webp" },
  { ID: 469, name: "Feather Horn, the Tracker", civilization: "Nature", cost: 4, type: "Creature", race: "Horned Beast", power: 4000.0, rarity: "[Uncommon]", number: "99", Set: "[DM-06]", image: "images/0469.webp" },
  { ID: 470, name: "Forbidding Totem", civilization: "Nature", cost: 5, type: "Creature", race: "Mystery Totem", power: 4000.0, rarity: "[Rare]", number: "100", Set: "[DM-06]", image: "images/0470.webp" },
  { ID: 471, name: "Garabon, the Glider", civilization: "Nature", cost: 2, type: "Creature", race: "Snow Faerie", power: 1000.0, rarity: "[Common]", number: "101", Set: "[DM-06]", image: "images/0471.webp" },
  { ID: 472, name: "Illusory Berry", civilization: "Nature", cost: 3, type: "Creature", race: "Tree Folk", power: 3000.0, rarity: "[Common]", number: "102", Set: "[DM-06]", image: "images/0472.webp" },
  { ID: 473, name: "Innocent Hunter, Blade of All", civilization: "Nature", cost: 4, type: "Creature", race: "Beast Folk", power: 1000.0, rarity: "[Uncommon]", number: "103", Set: "[DM-06]", image: "images/0473.webp" },
  { ID: 474, name: "Living Citadel Vosh", civilization: "Nature", cost: 5, type: "Evolution Creature", race: "Colony Beetle", power: 5000.0, rarity: "[Rare]", number: "104", Set: "[DM-06]", image: "images/0474.webp" },
  { ID: 475, name: "Mighty Bandit, Ace of Thieves", civilization: "Nature", cost: 3, type: "Creature", race: "Beast Folk", power: 2000.0, rarity: "[Common]", number: "105", Set: "[DM-06]", image: "images/0475.webp" },
  { ID: 476, name: "Mystic Treasure Chest", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "106", Set: "[DM-06]", image: "images/0476.webp" },
  { ID: 477, name: "Pangaea's Will", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "107", Set: "[DM-06]", image: "images/0477.webp" },
  { ID: 478, name: "Paradise Horn", civilization: "Nature", cost: 4, type: "Creature", race: "Horned Beast", power: 3000.0, rarity: "[Uncommon]", number: "108", Set: "[DM-06]", image: "images/0478.webp" },
  { ID: 479, name: "Slumber Shell", civilization: "Nature", cost: 2, type: "Creature", race: "Colony Beetle", power: 2000.0, rarity: "[Common]", number: "109", Set: "[DM-06]", image: "images/0479.webp" },
  { ID: 480, name: "Trench Scarab", civilization: "Nature", cost: 3, type: "Creature", race: "Giant Insect", power: 4000.0, rarity: "[Common]", number: "110", Set: "[DM-06]", image: "images/0480.webp" },
  { ID: 481, name: "Siri, Glory Elemental", civilization: "Light", cost: 6, type: "Creature", race: "Angel Command", power: 7000.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-07]", image: "images/0481.webp" },
  { ID: 482, name: "Cosmic Nebula", civilization: "Water", cost: 5, type: "Evolution Creature", race: "Cyber Virus", power: 3000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-07]", image: "images/0482.webp" },
  { ID: 483, name: "Crath Lade, Merciless King", civilization: "Darkness", cost: 8, type: "Creature", race: "Dark Lord", power: 4000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-07]", image: "images/0483.webp" },
  { ID: 484, name: "Sky Crusher, the Agitator", civilization: "Fire", cost: 7, type: "Creature", race: "Dragonoid", power: 4000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-07]", image: "images/0484.webp" },
  { ID: 485, name: "Headlong Giant", civilization: "Nature", cost: 9, type: "Creature", race: "Giant", power: 14000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-07]", image: "images/0485.webp" },
  { ID: 486, name: "Gandar, Seeker of Explosions", civilization: "Light", cost: 7, type: "Creature", race: "Mecha Thunder", power: 6500.0, rarity: "[Very Rare]", number: "1", Set: "[DM-07]", image: "images/0486.webp" },
  { ID: 487, name: "King Benthos", civilization: "Water", cost: 8, type: "Creature", race: "Leviathan", power: 6000.0, rarity: "[Very Rare]", number: "2", Set: "[DM-07]", image: "images/0487.webp" },
  { ID: 488, name: "Battleship Mutant", civilization: "Darkness", cost: 6, type: "Creature", race: "Hedrian", power: 5000.0, rarity: "[Very Rare]", number: "3", Set: "[DM-07]", image: "images/0488.webp" },
  { ID: 489, name: "Armored Transport Galiacruse", civilization: "Fire", cost: 6, type: "Creature", race: "Armorloid", power: 5000.0, rarity: "[Very Rare]", number: "4", Set: "[DM-07]", image: "images/0489.webp" },
  { ID: 490, name: "Spinning Totem", civilization: "Nature", cost: 5, type: "Creature", race: "Mystery Totem", power: 4000.0, rarity: "[Very Rare]", number: "5", Set: "[DM-07]", image: "images/0490.webp" },
  { ID: 491, name: "Bex, the Oracle", civilization: "Light", cost: 3, type: "Creature", race: "Light Bringer", power: 2500.0, rarity: "[Common]", number: "6", Set: "[DM-07]", image: "images/0491.webp" },
  { ID: 492, name: "Geoshine, Spectral Knight", civilization: "Light", cost: 5, type: "Creature", race: "Rainbow Phantom", power: 4000.0, rarity: "[Uncommon]", number: "7", Set: "[DM-07]", image: "images/0492.webp" },
  { ID: 493, name: "Justice Jamming", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "8", Set: "[DM-07]", image: "images/0493.webp" },
  { ID: 494, name: "Kizar Basiku, the Outrageous", civilization: "Light", cost: 5, type: "Evolution Creature", race: "Initiate", power: 8500.0, rarity: "[Rare]", number: "9", Set: "[DM-07]", image: "images/0494.webp" },
  { ID: 495, name: "Lightning Charger", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "10", Set: "[DM-07]", image: "images/0495.webp" },
  { ID: 496, name: "Miracle Portal", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "11", Set: "[DM-07]", image: "images/0496.webp" },
  { ID: 497, name: "Pulsar Tree", civilization: "Light", cost: 5, type: "Creature", race: "Starlight Tree", power: 1000.0, rarity: "[Rare]", number: "12", Set: "[DM-07]", image: "images/0497.webp" },
  { ID: 498, name: "Rodi Gale, Night Guardian", civilization: "Light", cost: 4, type: "Creature", race: "Guardian", power: 3500.0, rarity: "[Common]", number: "13", Set: "[DM-07]", image: "images/0498.webp" },
  { ID: 499, name: "Rom, Vizier of Tendrils", civilization: "Light", cost: 4, type: "Creature", race: "Initiate", power: 2000.0, rarity: "[Common]", number: "14", Set: "[DM-07]", image: "images/0499.webp" },
  { ID: 500, name: "Rondobil, the Explorer", civilization: "Light", cost: 6, type: "Creature", race: "Gladiator", power: 5000.0, rarity: "[Uncommon]", number: "15", Set: "[DM-07]", image: "images/0500.webp" },
  { ID: 501, name: "Aqua Agent", civilization: "Water", cost: 6, type: "Creature", race: "Liquid People", power: 2000.0, rarity: "[Common]", number: "16", Set: "[DM-07]", image: "images/0501.webp" },
  { ID: 502, name: "Aqua Fencer", civilization: "Water", cost: 7, type: "Creature", race: "Liquid People", power: 3000.0, rarity: "[Rare]", number: "17", Set: "[DM-07]", image: "images/0502.webp" },
  { ID: 503, name: "Biancus", civilization: "Water", cost: 6, type: "Creature", race: "Sea Hacker", power: 3000.0, rarity: "[Rare]", number: "18", Set: "[DM-07]", image: "images/0503.webp" },
  { ID: 504, name: "Cetibols", civilization: "Water", cost: 3, type: "Creature", race: "Sea Hacker", power: 2000.0, rarity: "[Common]", number: "19", Set: "[DM-07]", image: "images/0504.webp" },
  { ID: 505, name: "Curious Eye", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Virus", power: 1000.0, rarity: "[Uncommon]", number: "20", Set: "[DM-07]", image: "images/0505.webp" },
  { ID: 506, name: "Garatyano", civilization: "Water", cost: 4, type: "Creature", race: "Sea Hacker", power: 2000.0, rarity: "[Common]", number: "21", Set: "[DM-07]", image: "images/0506.webp" },
  { ID: 507, name: "Riptide Charger", civilization: "Water", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "22", Set: "[DM-07]", image: "images/0507.webp" },
  { ID: 508, name: "Splash Zebrafish", civilization: "Water", cost: 4, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Uncommon]", number: "23", Set: "[DM-07]", image: "images/0508.webp" },
  { ID: 509, name: "Titanium Cluster", civilization: "Water", cost: 4, type: "Creature", race: "Cyber Cluster", power: 4000.0, rarity: "[Common]", number: "24", Set: "[DM-07]", image: "images/0509.webp" },
  { ID: 510, name: "Trenchdive Shark", civilization: "Water", cost: 7, type: "Creature", race: "Gel Fish", power: 5000.0, rarity: "[Rare]", number: "25", Set: "[DM-07]", image: "images/0510.webp" },
  { ID: 511, name: "Dream Pirate, Shadow of Theft", civilization: "Darkness", cost: 4, type: "Creature", race: "Ghost", power: 3000.0, rarity: "[Common]", number: "26", Set: "[DM-07]", image: "images/0511.webp" },
  { ID: 512, name: "Gezary, Undercover Doll", civilization: "Darkness", cost: 3, type: "Creature", race: "Death Puppet", power: 2000.0, rarity: "[Common]", number: "27", Set: "[DM-07]", image: "images/0512.webp" },
  { ID: 513, name: "Gigabuster", civilization: "Darkness", cost: 5, type: "Creature", race: "Chimera", power: 5000.0, rarity: "[Rare]", number: "28", Set: "[DM-07]", image: "images/0513.webp" },
  { ID: 514, name: "Hopeless Vortex", civilization: "Darkness", cost: 5, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "29", Set: "[DM-07]", image: "images/0514.webp" },
  { ID: 515, name: "Phantasmal Horror Gigazabal", civilization: "Darkness", cost: 5, type: "Evolution Creature", race: "Chimera", power: 9000.0, rarity: "[Rare]", number: "30", Set: "[DM-07]", image: "images/0515.webp" },
  { ID: 516, name: "Propeller Mutant", civilization: "Darkness", cost: 2, type: "Creature", race: "Hedrian", power: 1000.0, rarity: "[Common]", number: "31", Set: "[DM-07]", image: "images/0516.webp" },
  { ID: 517, name: "Scalpel Spider", civilization: "Darkness", cost: 3, type: "Creature", race: "Brain Jacker", power: 2000.0, rarity: "[Uncommon]", number: "32", Set: "[DM-07]", image: "images/0517.webp" },
  { ID: 518, name: "Three-Faced Ashura Fang", civilization: "Darkness", cost: 4, type: "Creature", race: "Devil Mask", power: 4000.0, rarity: "[Uncommon]", number: "33", Set: "[DM-07]", image: "images/0518.webp" },
  { ID: 519, name: "Vacuum Gel", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "34", Set: "[DM-07]", image: "images/0519.webp" },
  { ID: 520, name: "Venom Charger", civilization: "Darkness", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "35", Set: "[DM-07]", image: "images/0520.webp" },
  { ID: 521, name: "Apocalypse Vise", civilization: "Fire", cost: 7, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "36", Set: "[DM-07]", image: "images/0521.webp" },
  { ID: 522, name: "Astronaut Skyterror", civilization: "Fire", cost: 5, type: "Creature", race: "Armored Wyvern", power: 4000.0, rarity: "[Common]", number: "37", Set: "[DM-07]", image: "images/0522.webp" },
  { ID: 523, name: "Cratersaur", civilization: "Fire", cost: 3, type: "Creature", race: "Rock Beast", power: 2000.0, rarity: "[Uncommon]", number: "38", Set: "[DM-07]", image: "images/0523.webp" },
  { ID: 524, name: "Energy Charger", civilization: "Fire", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "39", Set: "[DM-07]", image: "images/0524.webp" },
  { ID: 525, name: "Gazarias Dragon", civilization: "Fire", cost: 5, type: "Creature", race: "Armored Dragon", power: 4000.0, rarity: "[Common]", number: "40", Set: "[DM-07]", image: "images/0525.webp" },
  { ID: 526, name: "Kipo's Contraption", civilization: "Fire", cost: 6, type: "Creature", race: "Xenoparts", power: 3000.0, rarity: "[Rare]", number: "41", Set: "[DM-07]", image: "images/0526.webp" },
  { ID: 527, name: "Kooc Pollon", civilization: "Fire", cost: 2, type: "Creature", race: "Fire Bird", power: 1000.0, rarity: "[Common]", number: "42", Set: "[DM-07]", image: "images/0527.webp" },
  { ID: 528, name: "Otherworldly Warrior Naglu", civilization: "Fire", cost: 6, type: "Creature", race: "Armorloid", power: 4000.0, rarity: "[Uncommon]", number: "43", Set: "[DM-07]", image: "images/0528.webp" },
  { ID: 529, name: "Valkrowzer, Ultra Rock Beast", civilization: "Fire", cost: 6, type: "Evolution Creature", race: "Rock Beast", power: 9000.0, rarity: "[Rare]", number: "44", Set: "[DM-07]", image: "images/0529.webp" },
  { ID: 530, name: "Wild Racer Chief Garan", civilization: "Fire", cost: 3, type: "Creature", race: "Human", power: 2000.0, rarity: "[Common]", number: "45", Set: "[DM-07]", image: "images/0530.webp" },
  { ID: 531, name: "Brood Shell", civilization: "Nature", cost: 4, type: "Creature", race: "Colony Beetle", power: 3000.0, rarity: "[Uncommon]", number: "46", Set: "[DM-07]", image: "images/0531.webp" },
  { ID: 532, name: "Cryptic Totem", civilization: "Nature", cost: 6, type: "Creature", race: "Mystery Totem", power: 6000.0, rarity: "[Rare]", number: "47", Set: "[DM-07]", image: "images/0532.webp" },
  { ID: 533, name: "Freezing Icehammer", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "48", Set: "[DM-07]", image: "images/0533.webp" },
  { ID: 534, name: "Fruit of Eternity", civilization: "Nature", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "49", Set: "[DM-07]", image: "images/0534.webp" },
  { ID: 535, name: "Launch Locust", civilization: "Nature", cost: 3, type: "Creature", race: "Giant Insect", power: 2000.0, rarity: "[Common]", number: "50", Set: "[DM-07]", image: "images/0535.webp" },
  { ID: 536, name: "Mulch Charger", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "51", Set: "[DM-07]", image: "images/0536.webp" },
  { ID: 537, name: "Popple, Flowerpetal Dancer", civilization: "Nature", cost: 4, type: "Creature", race: "Snow Faerie", power: 2000.0, rarity: "[Common]", number: "52", Set: "[DM-07]", image: "images/0537.webp" },
  { ID: 538, name: "Stinger Horn, the Delver", civilization: "Nature", cost: 4, type: "Creature", race: "Horned Beast", power: 3000.0, rarity: "[Common]", number: "53", Set: "[DM-07]", image: "images/0538.webp" },
  { ID: 539, name: "Tangle Fist, the Weaver", civilization: "Nature", cost: 4, type: "Creature", race: "Beast Folk", power: 2000.0, rarity: "[Rare]", number: "54", Set: "[DM-07]", image: "images/0539.webp" },
  { ID: 540, name: "World Tree, Root of Life", civilization: "Nature", cost: 6, type: "Evolution Creature", race: "Tree Folk", power: 7000.0, rarity: "[Rare]", number: "55", Set: "[DM-07]", image: "images/0540.webp" },
  { ID: 541, name: "Nastasha, Channeler of Suns", civilization: "Light", cost: 7, type: "Creature", race: "Mecha Del Sol", power: 6000.0, rarity: "[Super Rare]", number: "S1", Set: "[DM-08]", image: "images/0541.webp" },
  { ID: 542, name: "Emperor Quazla", civilization: "Water", cost: 6, type: "Evolution Creature", race: "Cyber Lord", power: 5000.0, rarity: "[Super Rare]", number: "S2", Set: "[DM-08]", image: "images/0542.webp" },
  { ID: 543, name: "Super Necrodragon Abzo Dolba", civilization: "Darkness", cost: 6, type: "Evolution Creature", race: "Zombie Dragon", power: 11000.0, rarity: "[Super Rare]", number: "S3", Set: "[DM-08]", image: "images/0543.webp" },
  { ID: 544, name: "Überdragon Bajula", civilization: "Fire", cost: 7, type: "Evolution Creature", race: "Armored Dragon", power: 13000.0, rarity: "[Super Rare]", number: "S4", Set: "[DM-08]", image: "images/0544.webp" },
  { ID: 545, name: "Super Terradragon Bailas Gale", civilization: "Nature", cost: 5, type: "Evolution Creature", race: "Earth Dragon", power: 9000.0, rarity: "[Super Rare]", number: "S5", Set: "[DM-08]", image: "images/0545.webp" },
  { ID: 546, name: "Kuukai, Finder of Karma", civilization: "Light", cost: 5, type: "Evolution Creature", race: "Mecha Thunder", power: 10500.0, rarity: "[Very Rare]", number: "1", Set: "[DM-08]", image: "images/0546.webp" },
  { ID: 547, name: "Aqua Ranger", civilization: "Water", cost: 6, type: "Creature", race: "Liquid People", power: 3000.0, rarity: "[Very Rare]", number: "2", Set: "[DM-08]", image: "images/0547.webp" },
  { ID: 548, name: "Megaria, Empress of Dread", civilization: "Darkness", cost: 5, type: "Creature", race: "Dark Lord", power: 5000.0, rarity: "[Very Rare]", number: "3", Set: "[DM-08]", image: "images/0548.webp" },
  { ID: 549, name: "Magmadragon Jagalzor", civilization: "Fire", cost: 6, type: "Creature", race: "Volcano Dragon", power: 6000.0, rarity: "[Very Rare]", number: "4", Set: "[DM-08]", image: "images/0549.webp" },
  { ID: 550, name: "Kachua, Keeper of the Icegate", civilization: "Nature", cost: 7, type: "Creature", race: "Snow Faerie", power: 3000.0, rarity: "[Very Rare]", number: "5", Set: "[DM-08]", image: "images/0550.webp" },
  { ID: 551, name: "Dracobarrier", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "6", Set: "[DM-08]", image: "images/0551.webp" },
  { ID: 552, name: "Laser Whip", civilization: "Light", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "7", Set: "[DM-08]", image: "images/0552.webp" },
  { ID: 553, name: "Lunar Charger", civilization: "Light", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "8", Set: "[DM-08]", image: "images/0553.webp" },
  { ID: 554, name: "Migalo, Vizier of Spycraft", civilization: "Light", cost: 2, type: "Creature", race: "Initiate", power: 1500.0, rarity: "[Common]", number: "9", Set: "[DM-08]", image: "images/0554.webp" },
  { ID: 555, name: "Misha, Channeler of Suns", civilization: "Light", cost: 5, type: "Creature", race: "Mecha Del Sol", power: 5000.0, rarity: "[Common]", number: "10", Set: "[DM-08]", image: "images/0555.webp" },
  { ID: 556, name: "Nariel, the Oracle", civilization: "Light", cost: 4, type: "Creature", race: "Light Bringer", power: 1000.0, rarity: "[Rare]", number: "11", Set: "[DM-08]", image: "images/0556.webp" },
  { ID: 557, name: "Sasha, Channeler of Suns", civilization: "Light", cost: 8, type: "Creature", race: "Mecha Del Sol", power: 9500.0, rarity: "[Rare]", number: "12", Set: "[DM-08]", image: "images/0557.webp" },
  { ID: 558, name: "Sol Galla, Halo Guardian", civilization: "Light", cost: 2, type: "Creature", race: "Guardian", power: 1000.0, rarity: "[Common]", number: "13", Set: "[DM-08]", image: "images/0558.webp" },
  { ID: 559, name: "Solar Grass", civilization: "Light", cost: 5, type: "Creature", race: "Starlight Tree", power: 3000.0, rarity: "[Uncommon]", number: "14", Set: "[DM-08]", image: "images/0559.webp" },
  { ID: 560, name: "Thrumiss, Zephyr Guardian", civilization: "Light", cost: 6, type: "Creature", race: "Guardian", power: 3000.0, rarity: "[Rare]", number: "15", Set: "[DM-08]", image: "images/0560.webp" },
  { ID: 561, name: "Aqua Grappler", civilization: "Water", cost: 5, type: "Creature", race: "Liquid People", power: 3000.0, rarity: "[Rare]", number: "16", Set: "[DM-08]", image: "images/0561.webp" },
  { ID: 562, name: "Candy Cluster", civilization: "Water", cost: 3, type: "Creature", race: "Cyber Cluster", power: 1000.0, rarity: "[Common]", number: "17", Set: "[DM-08]", image: "images/0562.webp" },
  { ID: 563, name: "Eureka Charger", civilization: "Water", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "18", Set: "[DM-08]", image: "images/0563.webp" },
  { ID: 564, name: "Grape Globbo", civilization: "Water", cost: 2, type: "Creature", race: "Cyber Virus", power: 1000.0, rarity: "[Common]", number: "19", Set: "[DM-08]", image: "images/0564.webp" },
  { ID: 565, name: "Illusion Fish", civilization: "Water", cost: 4, type: "Creature", race: "Gel Fish", power: 3000.0, rarity: "[Common]", number: "20", Set: "[DM-08]", image: "images/0565.webp" },
  { ID: 566, name: "Lalicious", civilization: "Water", cost: 6, type: "Creature", race: "Sea Hacker", power: 4000.0, rarity: "[Uncommon]", number: "21", Set: "[DM-08]", image: "images/0566.webp" },
  { ID: 567, name: "Marine Scramble", civilization: "Water", cost: 7, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "22", Set: "[DM-08]", image: "images/0567.webp" },
  { ID: 568, name: "Prowling Elephish", civilization: "Water", cost: 4, type: "Creature", race: "Gel Fish", power: 2000.0, rarity: "[Uncommon]", number: "23", Set: "[DM-08]", image: "images/0568.webp" },
  { ID: 569, name: "Vikorakys", civilization: "Water", cost: 3, type: "Creature", race: "Sea Hacker", power: 1000.0, rarity: "[Rare]", number: "24", Set: "[DM-08]", image: "images/0569.webp" },
  { ID: 570, name: "Wave Lance", civilization: "Water", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "25", Set: "[DM-08]", image: "images/0570.webp" },
  { ID: 571, name: "Corpse Charger", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Common]", number: "26", Set: "[DM-08]", image: "images/0571.webp" },
  { ID: 572, name: "Cranium Clamp", civilization: "Darkness", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "27", Set: "[DM-08]", image: "images/0572.webp" },
  { ID: 573, name: "Dimension Splitter", civilization: "Darkness", cost: 3, type: "Creature", race: "Brain Jacker", power: 1000.0, rarity: "[Uncommon]", number: "28", Set: "[DM-08]", image: "images/0573.webp" },
  { ID: 574, name: "Gachack, Mechanical Doll", civilization: "Darkness", cost: 3, type: "Creature", race: "Death Puppet", power: 2000.0, rarity: "[Uncommon]", number: "29", Set: "[DM-08]", image: "images/0574.webp" },
  { ID: 575, name: "Gigaclaws", civilization: "Darkness", cost: 5, type: "Creature", race: "Chimera", power: 2000.0, rarity: "[Common]", number: "30", Set: "[DM-08]", image: "images/0575.webp" },
  { ID: 576, name: "Motorcycle Mutant", civilization: "Darkness", cost: 4, type: "Creature", race: "Hedrian", power: 6000.0, rarity: "[Uncommon]", number: "31", Set: "[DM-08]", image: "images/0576.webp" },
  { ID: 577, name: "Necrodragon Galbazeek", civilization: "Darkness", cost: 6, type: "Creature", race: "Zombie Dragon", power: 9000.0, rarity: "[Rare]", number: "32", Set: "[DM-08]", image: "images/0577.webp" },
  { ID: 578, name: "Necrodragon Giland", civilization: "Darkness", cost: 4, type: "Creature", race: "Zombie Dragon", power: 6000.0, rarity: "[Common]", number: "33", Set: "[DM-08]", image: "images/0578.webp" },
  { ID: 579, name: "Scream Slicer, Shadow of Fear", civilization: "Darkness", cost: 6, type: "Creature", race: "Ghost", power: 4000.0, rarity: "[Rare]", number: "34", Set: "[DM-08]", image: "images/0579.webp" },
  { ID: 580, name: "Tyrant Worm", civilization: "Darkness", cost: 1, type: "Creature", race: "Parasite Worm", power: 2000.0, rarity: "[Common]", number: "35", Set: "[DM-08]", image: "images/0580.webp" },
  { ID: 581, name: "Bruiser Dragon", civilization: "Fire", cost: 5, type: "Creature", race: "Armored Dragon", power: 5000.0, rarity: "[Uncommon]", number: "36", Set: "[DM-08]", image: "images/0581.webp" },
  { ID: 582, name: "Furious Onslaught", civilization: "Fire", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "37", Set: "[DM-08]", image: "images/0582.webp" },
  { ID: 583, name: "Kyrstron, Lair Delver", civilization: "Fire", cost: 5, type: "Creature", race: "Dragonoid", power: 1000.0, rarity: "[Rare]", number: "38", Set: "[DM-08]", image: "images/0583.webp" },
  { ID: 584, name: "Magmadragon Melgars", civilization: "Fire", cost: 4, type: "Creature", race: "Volcano Dragon", power: 4000.0, rarity: "[Common]", number: "39", Set: "[DM-08]", image: "images/0584.webp" },
  { ID: 585, name: "Missile Soldier Ultimo", civilization: "Fire", cost: 3, type: "Creature", race: "Dragonoid", power: 2000.0, rarity: "[Common]", number: "40", Set: "[DM-08]", image: "images/0585.webp" },
  { ID: 586, name: "Rocketdive Skyterror", civilization: "Fire", cost: 4, type: "Creature", race: "Armored Wyvern", power: 5000.0, rarity: "[Uncommon]", number: "41", Set: "[DM-08]", image: "images/0586.webp" },
  { ID: 587, name: "Slaphappy Soldier Galback", civilization: "Fire", cost: 4, type: "Creature", race: "Dragonoid", power: 3000.0, rarity: "[Rare]", number: "42", Set: "[DM-08]", image: "images/0587.webp" },
  { ID: 588, name: "Torpedo Skyterror", civilization: "Fire", cost: 5, type: "Creature", race: "Armored Wyvern", power: 4000.0, rarity: "[Common]", number: "43", Set: "[DM-08]", image: "images/0588.webp" },
  { ID: 589, name: "Totto Pipicchi", civilization: "Fire", cost: 3, type: "Creature", race: "Fire Bird", power: 1000.0, rarity: "[Common]", number: "44", Set: "[DM-08]", image: "images/0589.webp" },
  { ID: 590, name: "Volcano Charger", civilization: "Fire", cost: 4, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "45", Set: "[DM-08]", image: "images/0590.webp" },
  { ID: 591, name: "Bakkra Horn, the Silent", civilization: "Nature", cost: 4, type: "Creature", race: "Horned Beast", power: 2000.0, rarity: "[Common]", number: "46", Set: "[DM-08]", image: "images/0591.webp" },
  { ID: 592, name: "Carbonite Scarab", civilization: "Nature", cost: 4, type: "Creature", race: "Giant Insect", power: 3000.0, rarity: "[Rare]", number: "47", Set: "[DM-08]", image: "images/0592.webp" },
  { ID: 593, name: "Coliseum Shell", civilization: "Nature", cost: 4, type: "Creature", race: "Colony Beetle", power: 3000.0, rarity: "[Uncommon]", number: "48", Set: "[DM-08]", image: "images/0593.webp" },
  { ID: 594, name: "Dracodance Totem", civilization: "Nature", cost: 2, type: "Creature", race: "Mystery Totem", power: 1000.0, rarity: "[Uncommon]", number: "49", Set: "[DM-08]", image: "images/0594.webp" },
  { ID: 595, name: "Muscle Charger", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Uncommon]", number: "50", Set: "[DM-08]", image: "images/0595.webp" },
  { ID: 596, name: "Quixotic Hero Swine Snout", civilization: "Nature", cost: 2, type: "Creature", race: "Beast Folk", power: 1000.0, rarity: "[Common]", number: "51", Set: "[DM-08]", image: "images/0596.webp" },
  { ID: 597, name: "Root Charger", civilization: "Nature", cost: 3, type: "Spell", race: "0", power: 0, rarity: "[Rare]", number: "52", Set: "[DM-08]", image: "images/0597.webp" },
  { ID: 598, name: "Senia, Orchard Avenger", civilization: "Nature", cost: 4, type: "Creature", race: "Tree Folk", power: 3000.0, rarity: "[Common]", number: "53", Set: "[DM-08]", image: "images/0598.webp" },
  { ID: 599, name: "Terradragon Gamiratar", civilization: "Nature", cost: 4, type: "Creature", race: "Earth Dragon", power: 6000.0, rarity: "[Rare]", number: "54", Set: "[DM-08]", image: "images/0599.webp" },
  { ID: 600, name: "Terradragon Regarion", civilization: "Nature", cost: 5, type: "Creature", race: "Earth Dragon", power: 4000.0, rarity: "[Common]", number: "55", Set: "[DM-08]", image: "images/0600.webp" }
];


// ================== VARIABILE ==================
let currentUser = null;
let currentUserCollection = [];
let currentFilterCivilization = "All";
let currentFilterType = "All";
let currentFilterMana = "All";
let currentFilterPower = "All";
let currentFilterRarity = "All";
let currentFilterSet = "All";
let currentSort = "none";
let currentCardsSold = [];


// ================== ELEMENTE ==================
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const registerBtn = document.getElementById('registerBtn');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const cardList = document.getElementById('card-list');
const authControl = document.getElementById('auth');
const regDate = document.getElementById('acc-reg-date');
const mainMenu = document.getElementById('mainMenu');
const deleteBtn = document.getElementById("deleteAccountBtn");
const deleteModal = document.getElementById("deleteModal");
const confirmDelete = document.getElementById("confirmDelete");
const cancelDelete = document.getElementById("cancelDelete");
const modal = document.getElementById("deck-modal");
const deckNameInput = document.getElementById("deck-name");
const deckTableBody = document.querySelector("#deck-collection tbody");

window.addEventListener("load", async () => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const res = await fetch("/account-info", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (res.ok) {
        const data = await res.json();
        currentUser = data.username;

        // Arăți meniul și pagina Home
        logoutBtn.style.display = "block";
        authControl.style.display = "none";
        document.body.classList.add("main-page");
        document.body.classList.remove("login-page");

        mainMenu.classList.remove("hidden");
        mainMenu.classList.add("non-hidden");
        showPage("home");

        await loadCollection();
      } else {
        // token expirat sau invalid → ștergem și revenim la login
        localStorage.removeItem("token");
      }
    } catch (err) {
      console.error("Eroare la validarea tokenului:", err);
      localStorage.removeItem("token");
    }
  }
});


// ================== PAGINI ==================
function showPage(pageId) {
  
  document.getElementById("filter_menu").classList.add("filters-row-hidden");
  document.getElementById("filter_menu").classList.remove("filters-row");
  document.getElementById("card-list").classList.add("cards-hidden");
  document.getElementById("card-list").classList.remove("cards");
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");

  // dacă intră pe colecție, actualizăm
  if (pageId === "collection") 
  {  
   document.getElementById("filter_menu").classList.remove("filters-row-hidden");
  document.getElementById("filter_menu").classList.add("filters-row");
  updateCards();
    document.getElementById("card-list").classList.remove("cards-hidden");
  document.getElementById("card-list").classList.add("cards");

}
if (pageId === "booster-shop") 
  {  

displayBoosters();

}

  if (pageId === "account" && currentUser) loadAccountInfo();
  if (pageId === "sell-shop")
  renderSellTable();
  if (pageId === "deckbuilder")
loadDecks();
}

// ================== AUTH ==================
async function register() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) return alert("Completează toate câmpurile!");

  // stocăm temporar user/pass
  window.pendingRegister = { username, password };

  // afișăm dialogul
  document.getElementById("civ-dialog").style.display = "block";
}


// ================== LOGIN ==================
async function login() {
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  if (!username || !password) return alert("Completează username și password!");

  const res = await fetch('/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  if (!res.ok) return alert(data.message);
  
  if (data.dailyReward) {
  alert("Ai primit 1 gold pentru loginul zilnic!");
}

  localStorage.setItem('token', data.token);
  currentUser = username;

  logoutBtn.style.display = 'block';
  deleteBtn.style.display = 'block';
  // ascundem login box
  authControl.style.display = 'none';

  document.body.classList.add("main-page");
  document.body.classList.remove("login-page");

  // afișăm meniul și pagina Home
  mainMenu.classList.remove("hidden");
  mainMenu.classList.add("non-hidden");
  showPage("home");

  await loadCollection();
}

// ================== LOGOUT ==================
logoutBtn.addEventListener('click', async () => {
  const token = localStorage.getItem("token");

  await fetch("/audit-logout", {
    method: "POST",
    headers: { "Authorization": "Bearer " + token }
  });

  localStorage.removeItem("token");
  currentUser = null;
  currentUserCollection = [];
  // ... restul codului de logout
  
  currentUser = null;
  currentUserCollection = [];
  logoutBtn.style.display = 'none';
  filter_menu.style.display = 'none';
  cardList.innerHTML = '';

  // ascundem meniul și paginile
  mainMenu.classList.add("hidden");
  mainMenu.classList.remove("non-hidden");
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));

  document.body.classList.add("login-page");
  document.body.classList.remove("main-page");

  // reafișăm login box
  authControl.style.display = 'flex';
});


// ================== COLECȚIE ==================
async function loadCollection() {
  const token = localStorage.getItem('token');
  const res = await fetch('/collection', {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const data = await res.json();

  // aici păstrăm obiectele întregi, inclusiv copies
  currentUserCollection = data;

  //updateCards();
}

async function saveCollection(collection) {
  await fetch(`/collection/${currentUser}`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ collection })
  });
}

// ================== DISPLAY CARDS ==================
const sleeveToggle = document.getElementById('sleeveToggle');

function displayCards(cards) {
  const showSleeve = sleeveToggle.checked; // verificăm checkbox-ul
  cardList.innerHTML = '';

  if (cards.length === 0) {
    cardList.innerHTML = '<p>No cards in your collection.</p>';
    return;
  }

  cards.forEach(card => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <div class="card-image-container">
        <img src="${card.image}" alt="${card.name}" class="card-img main-card"/>
        ${showSleeve ? '<img src="images/sleeve.webp" alt="Frame" class="card-img frame"/>' : ''}
      </div>
	        <p><strong>Copies:</strong> ${card.copies}</p>
    `;
    cardList.appendChild(div);
  });
}

// ================== FILTRE + SORT ==================
function updateCards() {
  if (!allCards || !currentUserCollection) return;

  // Map currentUserCollection la obiectele complete din allCards
  const enriched = currentUserCollection.map(userCard => {
    const fullCard = allCards.find(c => c.ID === userCard.id);
    return { ...fullCard, copies: userCard.nbCopies }; 
  });

  let filtered = enriched.filter(card => 
    (currentFilterCivilization === "All" || card.civilization === currentFilterCivilization) &&
    (currentFilterType === "All" || card.type === currentFilterType) &&
    (currentFilterMana === "All" || card.cost == currentFilterMana) &&
    (currentFilterPower === "All" || card.power == currentFilterPower) &&
    (currentFilterRarity === "All" || card.rarity == currentFilterRarity) &&
    (currentFilterSet === "All" || card.Set == currentFilterSet)
  );

  if (currentSort === "cost") filtered.sort((a,b) => a.cost - b.cost)

else
{
  if (currentSort === "power") filtered.sort((a,b) => a.power - b.power);
  else
  {
	  filtered.sort((a,b) => a.ID - b.ID);
  }
}

  displayCards(filtered);
}


// ================== ACCOUNT INFO ==================
async function loadAccountInfo() {
  const token = localStorage.getItem('token');
  const res = await fetch('/account', {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const data = await res.json();
  regDate.textContent = data.register_date || "N/A";
}


// ================== EVENIMENTE ==================
registerBtn.addEventListener('click', register);
loginBtn.addEventListener('click', login);
sleeveToggle.addEventListener('change', () => {
  updateCards(); // reafișăm cărțile
});
document.addEventListener("DOMContentLoaded", () => {
  updateCards();

 document.querySelectorAll(".custom-select").forEach(dropdown => {
  const btn = dropdown.querySelector(".selected-btn");
  const ul = dropdown.querySelector(".options");

  btn.addEventListener("hover", () => {
    document.querySelectorAll(".options").forEach(list => {
      if (list !== ul) list.classList.add("hidden");
    });
    ul.classList.toggle("hidden");
  });

  ul.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", () => {
      btn.textContent = li.textContent;
      ul.classList.add("hidden");

      const selectType = btn.dataset.select;
      const value = li.dataset.value;

      // Filtre și sort
      switch(selectType) {
		case "civilization": currentFilterCivilization = value; break;
        case "type": currentFilterType = value; break;
        case "mana": currentFilterMana = value; break;
        case "power": currentFilterPower = value; break;
        case "rarity": currentFilterRarity = value; break;
		case "set": currentFilterSet = value; break;
        case "sort": currentSort = value; break;
      }

      updateCards();
    });
  });
});



});

const boosters = [
  { id: 1, name: "DM-01 Booster", image: "images/booster_dm01.webp" },
  { id: 2, name: "DM-02 Booster", image: "images/booster_dm02.webp" }
];

function displayBoosters() {
  const grid = document.getElementById("booster-grid");
  grid.innerHTML = "";

  boosters.forEach(b => {
    const div = document.createElement("div");
    div.className = "booster";
    div.innerHTML = `
      <img src="${b.image}" alt="${b.name}">
      <h3>${b.name}</h3>
      <button onclick="buyBooster(${b.id})">Buy</button>
    `;
    grid.appendChild(div);
  });
}

async function buyBooster(boosterId) {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch(`/buy-booster/${boosterId}`, {
      method: "POST",
      headers: { "Authorization": "Bearer " + token }
    });

    const data = await res.json(); // aici va fi JSON valid
    if (!res.ok) return alert(data.message);

    // în loc de alert() folosim modalul
showBoosterModal(data.cards);
    // actualizează colecția curentă
    addCardsToCollection(data.cards);
	


	
    updateCards();

  } catch (e) {
    console.error(e);
    alert("Eroare la server");
  }
}

function showBoosterModal(cards) {
  const container = document.getElementById("boosterCards");
    console.log("Număr cărți în booster:", cards.length);
  container.innerHTML = "";

  cards.forEach(id => {
    const card = allCards.find(c => c.ID === id);
    if (card) {
      const img = document.createElement("img");
      img.src = card.image;
      img.alt = card.name;
      container.appendChild(img);
    }
  });

  document.getElementById("boosterModal").style.display = "block";
}


// Închidere normală
function closeBoosterModal() {
  document.getElementById("boosterModal").style.display = "none";
}

// Închidere dacă dai click pe fundal
window.addEventListener("click", function(e) {
  const modal = document.getElementById("boosterModal");
  if (e.target === modal) {
    closeBoosterModal();
  }
});

// Închidere dacă apeși ESC
window.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeBoosterModal();
  }
});


function addCardsToCollection(newCards) {
  newCards.forEach(cardId => {
    // Creăm obiectul cu nbCopies = 1
    const newCard = { id: cardId, nbCopies: 1 };
    
    // Căutăm dacă există deja în colecție
    const existing = currentUserCollection.find(c => c.id === cardId);

    if (existing) {
      existing.nbCopies += 1; // adăugăm o copie
    } else {
      currentUserCollection.push(newCard); // adăugăm carte nouă cu 1 copie
    }
  });
}


function renderSellTable() {
  const tbody = document.querySelector("#sell-table tbody");
  tbody.innerHTML = ""; // resetăm tabelul

  currentCardsSold = currentUserCollection.map(userCard => {
    const fullCard = allCards.find(c => c.ID === userCard.id);
    return { ...fullCard, nbCopies: userCard.nbCopies, copiesToSell: 0 }; 
  });

  currentCardsSold.forEach((card) => {
    const row = document.createElement("tr");

    // Poza
    const imgTd = document.createElement("td");
    imgTd.innerHTML = `<img src="${card.image}" alt="${card.name}" width="80"/>`;

    // Nume
    const nameTd = document.createElement("td");
    nameTd.textContent = card.name;

    // Sold Copies
    const soldTd = document.createElement("td");
    soldTd.textContent = card.copiesToSell;

    // Butoane Sell / Redeem
    const actionTd = document.createElement("td");
    actionTd.innerHTML = `
      <button class="sell">Sell</button>
      <button class="redeem">Redeem</button>
    `;

    // Remaining Copies
    const remainingTd = document.createElement("td");
    remainingTd.textContent = card.nbCopies - card.copiesToSell;

    // logica pentru sell
    actionTd.querySelector(".sell").addEventListener("click", () => {
      if (card.copiesToSell < card.nbCopies) {
        card.copiesToSell++;
        soldTd.textContent = card.copiesToSell;
        remainingTd.textContent = card.nbCopies - card.copiesToSell;

        if (parseInt(remainingTd.textContent) === 0) {
          remainingTd.style.color = "red";
          remainingTd.style.fontWeight = "bold";
        } else {
          remainingTd.style.color = "";
          remainingTd.style.fontWeight = "";
        }

        updateTotalGold(currentCardsSold);
      }
    });

    // logica pentru redeem
    actionTd.querySelector(".redeem").addEventListener("click", () => {
      if (card.copiesToSell > 0) {
        card.copiesToSell--;
        soldTd.textContent = card.copiesToSell;
        remainingTd.textContent = card.nbCopies - card.copiesToSell;

        if (parseInt(remainingTd.textContent) === 0) {
          remainingTd.style.color = "red";
          remainingTd.style.fontWeight = "bold";
        } else {
          remainingTd.style.color = "";
          remainingTd.style.fontWeight = "";
        }

        updateTotalGold(currentCardsSold);
      }
    });

    row.append(imgTd, nameTd, soldTd, actionTd, remainingTd);
    tbody.appendChild(row);
  });

  updateTotalGold(currentCardsSold);
}

function updateTotalGold(collection) {
  const total = collection.reduce((sum, c) => sum + (c.copiesToSell || 0), 0);
  document.getElementById("total-gold").textContent = total;
}




// buton de confirmare
document.getElementById("confirm-sell").addEventListener("click", async () => {
  const token = localStorage.getItem("token");

  // Construim lista de vânzare
  const toSell = currentCardsSold
    .filter(c => c.copiesToSell > 0)
    .map(c => ({ card_id: c.ID, quantity: c.copiesToSell }));

  if (toSell.length === 0) {
    alert("Nu ai selectat nicio carte pentru vânzare!");
    return;
  }

  try {
    const res = await fetch("/sell-cards", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ cards: toSell })
    });

    const data = await res.json();
    if (!res.ok) return alert(data.message);

    alert(`Ai vândut cărțile! Gold nou: ${data.gold_balance}`);

    // actualizăm colecția locală
  toSell.forEach(sold => {
  const card = currentUserCollection.find(c => c.id === sold.card_id);
  if (card) {
    card.nbCopies -= sold.quantity;
  }
});

// eliminăm cărțile cu 0 copii
currentUserCollection = currentUserCollection.filter(c => c.nbCopies > 0);

    renderSellTable(); // reafișăm tabelul
    document.getElementById("total-gold").textContent = 0;

  } catch (err) {
    console.error(err);
    alert("Eroare server la vânzare!");
  }
});

async function loadAccountInfo() {
  try {
    const res = await fetch("/account-info", {
      headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    });


    if (!res.ok) throw new Error("Nu s-au putut încărca datele contului!");

    const data = await res.json();

    document.getElementById("acc-username").textContent = data.username;
    document.getElementById("acc-registered").textContent = data.registered_at;
    document.getElementById("acc-gold").textContent = data.gold_balance;
    document.getElementById("acc-total").textContent = data.total_cards;
    document.getElementById("acc-unique").textContent = data.unique_cards;

  } catch (e) {
    console.error(e);
  }
}



deleteBtn.addEventListener("click", () => {
  deleteModal.classList.remove("hidden");
});

// închidere pe Cancel
cancelDelete.addEventListener("click", () => {
  deleteModal.classList.add("hidden");
});

// închidere pe ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") deleteModal.classList.add("hidden");
});

// confirmare ștergere cont
confirmDelete.addEventListener("click", async () => {
  const token = localStorage.getItem("token");
  const res = await fetch("/delete-account", {
    method: "DELETE",
    headers: { "Authorization": "Bearer " + token }
  });

  if (res.ok) {
    localStorage.removeItem("token");
    currentUser = null;
    alert("Contul a fost șters.");
    location.reload(); // revine la pagina de login
  } else {
    const data = await res.json();
    alert("Eroare: " + data.message);
  }
});


// Funcție pentru a popula tabelul cu pachete
async function loadDecks() {
  const res = await fetch("/my-decks", {
    headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
  });

  const data = await res.json();
  if (!res.ok) {
    alert(data.message || "Eroare la încărcarea pachetelor!");
    return;
  }

  const tbody = document.querySelector("#decks-table tbody");
  tbody.innerHTML = "";

  data.forEach(deck => {
    const row = document.createElement("tr");

    // nume
    const nameTd = document.createElement("td");
    nameTd.textContent = deck.name;

    // created_at
    const createdTd = document.createElement("td");
    createdTd.textContent = deck.created_at;

    // updated_at
    const updatedTd = document.createElement("td");
    updatedTd.textContent = deck.updated_at;

    // acțiuni
    const actionsTd = document.createElement("td");
    actionsTd.innerHTML = `
      <button class="edit-deck" data-id="${deck.id}">Edit</button>
      <button class="delete-deck" data-id="${deck.id}">Delete</button>
    `;

    row.appendChild(nameTd);
    row.appendChild(createdTd);
    row.appendChild(updatedTd);
    row.appendChild(actionsTd);

    tbody.appendChild(row);
  });

  // Adaugă event listener pentru edit/delete
  document.querySelectorAll(".edit-deck").forEach(btn =>
    btn.addEventListener("click", () => editDeck(btn.dataset.id))
  );

  document.querySelectorAll(".delete-deck").forEach(btn =>
    btn.addEventListener("click", () => deleteDeck(btn.dataset.id))
  );
}

async function deleteDeck(deckId) {
  if (!confirm("Sigur doriți să ștergeți acest pachet?")) return;

  const res = await fetch(`/delete-deck/${deckId}`, {
    method: "DELETE",
    headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
  });

  const data = await res.json();
  if (!res.ok) {
    alert(data.message || "Eroare la ștergerea pachetului!");
    return;
  }

  alert("Pachet șters!");
  loadDecks();
}

async function editDeck(deckId) {
  try {
    const res = await fetch(`/deck/${deckId}`, {
      headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    });
    const deck = await res.json();

    if (!res.ok) {
      alert(deck.message || "Nu am putut încărca pachetul!");
      return;
    }

    // deschidem dialogul de editare
    openDeckDialog(deck, deck.id); // refolosești dialogul de creare, dar îl pre-populezi
  } catch (err) {
    console.error(err);
    alert("Eroare la conectare!");
  }
}

function openDeckDialog(deck, deckId = null) {
  const dialog = document.getElementById("deck-modal");
  const title = document.getElementById("deckDialogTitle");
  const nameInput = document.getElementById("deck-name");
  const tbody = document.querySelector("#deck-collection tbody");

  title.textContent = deckId ? "Edit Deck" : "Create Deck";
  nameInput.value = deck?.name || "";

  // golim tabelul
  tbody.innerHTML = "";

  // map pentru cărțile din deck (pt. pre-umplere)
  const deckCardsMap = {};
  if (deck && deck.cards) {
    deck.cards.forEach(c => {
      deckCardsMap[c.card_id] = c.quantity;
    });
  }




  // parcurgem colecția user-ului
  currentUserCollection.forEach(card => {
    const tr = document.createElement("tr");

    const deckQuantity = deckCardsMap[card.id] || 0;

const fullCard = allCards.find(c => c.ID === card.card_id || c.ID === card.id);
   
tr.dataset.cardId = card.id; // salvează id-ul cărții în atributul <tr>
tr.innerHTML = `
      <td><img src="${fullCard.image}" alt="${fullCard.name}" width="40"> ${fullCard.name}</td>
      <td>${card.nbCopies}</td>
      <td class="deck-qty">${deckQuantity}</td>
      <td>
        <button class="addBtn">Add</button>
        <button class="removeBtn">Remove</button>
      </td>
    `;




    const qtyCell = tr.querySelector(".deck-qty");
    const addBtn = tr.querySelector(".addBtn");
    const removeBtn = tr.querySelector(".removeBtn");

    function updateButtons() {
      const q = parseInt(qtyCell.textContent, 10);
      addBtn.disabled = q >= 4 || q >= card.nbCopies;
      removeBtn.disabled = q <= 0;
    }

    addBtn.addEventListener("click", () => {
      let q = parseInt(qtyCell.textContent, 10);
      if (q < 4 && q < card.nbCopies) {
        qtyCell.textContent = q + 1;
        updateButtons();
      }
    });

    removeBtn.addEventListener("click", () => {
      let q = parseInt(qtyCell.textContent, 10);
      if (q > 0) {
        qtyCell.textContent = q - 1;
        updateButtons();
      }
    });

    updateButtons();
    tbody.appendChild(tr);
  });

  // afișăm dialogul
  dialog.classList.remove("hidden");

  // Cancel / ESC
  document.getElementById("cancel-deck").onclick = () => {
    dialog.classList.add("hidden");
  };
  document.addEventListener("keydown", function escHandler(e) {
    if (e.key === "Escape") {
      dialog.classList.add("hidden");
      document.removeEventListener("keydown", escHandler);
    }
  });

  // Save
  document.getElementById("save-deck").onclick = async () => {
    const deckName = nameInput.value.trim();
    if (!deckName) {
      alert("Trebuie să dai un nume deck-ului!");
      return;
    }

const cards = [];
tbody.querySelectorAll("tr").forEach(tr => {
  const qty = parseInt(tr.querySelector(".deck-qty").textContent, 10);
  if (qty > 0) {
    const cardId = parseInt(tr.dataset.cardId, 10);
    cards.push({ card_id: cardId, quantity: qty });
  }
});

	
	

    const total = cards.reduce((s, c) => s + c.quantity, 0);
    if (total !== 40) {
      alert("Deck-ul trebuie să aibă exact 40 de cărți!");
      return;
    }

    try {
      const res = await fetch(deckId ? `/deck/${deckId}` : "/deck", {
        method: deckId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({ name: deckName, cards })
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Eroare la salvare!");
        return;
      }

      alert(deckId ? "Deck actualizat!" : "Deck creat!");
      dialog.classList.add("hidden");
      loadDecks(); // reîncărcăm lista de deck-uri
    } catch (err) {
      console.error(err);
      alert("Eroare la conectare!");
    }
  };
}



// Buton pentru deschiderea dialogului
document.getElementById("create-deck-btn").addEventListener("click", () => {
  deckNameInput.value = "";
  populateDeckTable();
  modal.classList.remove("hidden");
});

// Buton cancel
document.getElementById("cancel-deck").addEventListener("click", closeModal);

// Escape închide dialogul
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

function closeModal() {
  modal.classList.add("hidden");
}

function populateDeckTable() {
  deckTableBody.innerHTML = "";

  currentUserCollection.forEach(card => {
    card.inDeck = card.inDeck || 0; // asigurăm default 0

    const row = document.createElement("tr");

    // nume carte
    const nameTd = document.createElement("td");
    const fullCard = allCards.find(c => c.ID === card.card_id || c.ID === card.id);
    nameTd.textContent = fullCard ? fullCard.name : `Card #${card.card_id}`;

    // câte copii în colecție
    const collectionTd = document.createElement("td");
    collectionTd.textContent = card.nbCopies;

    // câte copii în pachet
    const deckCountTd = document.createElement("td");
    deckCountTd.textContent = card.inDeck;

    // acțiuni
    const actionsTd = document.createElement("td");
    const addBtn = document.createElement("button");
    addBtn.textContent = "Add";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    const updateButtons = () => {
      addBtn.disabled = (card.inDeck >= 4 || card.inDeck >= card.nbCopies);
      removeBtn.disabled = (card.inDeck <= 0);
    };

    addBtn.addEventListener("click", () => {
      if (card.inDeck < 4 && card.inDeck < card.nbCopies) {
        card.inDeck++;
        deckCountTd.textContent = card.inDeck;
        updateButtons();
      }
    });

    removeBtn.addEventListener("click", () => {
      if (card.inDeck > 0) {
        card.inDeck--;
        deckCountTd.textContent = card.inDeck;
        updateButtons();
      }
    });

    actionsTd.appendChild(addBtn);
    actionsTd.appendChild(removeBtn);

    row.appendChild(nameTd);
    row.appendChild(collectionTd);
    row.appendChild(deckCountTd);
    row.appendChild(actionsTd);

    deckTableBody.appendChild(row);
    updateButtons();
  });
}

// Salvarea pachetului
document.getElementById("save-deck").addEventListener("click", async () => {
  const deckName = deckNameInput.value.trim();
  if (!deckName) {
    alert("Introdu un nume pentru pachet!");
    return;
  }

  const cardsInDeck = currentUserCollection
    .filter(c => c.inDeck && c.inDeck > 0)
    .map(c => ({ card_id: c.card_id || c.id, quantity: c.inDeck }));

  // verificăm număr total
  const totalCards = cardsInDeck.reduce((sum, c) => sum + c.quantity, 0);
  if (totalCards !== 40) {
    alert("Un pachet trebuie să conțină exact 40 de cărți!");
    return;
  }

  const res = await fetch("/create-deck", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({ name: deckName, cards: cardsInDeck })
  });

  const data = await res.json();
  if (!res.ok) {
    alert(data.message || "Eroare la salvarea pachetului!");
    return;
  }

  alert("Pachet salvat cu succes!");
  closeModal();
  loadDecks();
});
document.getElementById("civ-ok").addEventListener("click", async () => {
  const civ = document.querySelector("input[name='civilization']:checked").value;

  const { username, password } = window.pendingRegister;

  const res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, civilization: parseInt(civ) })
  });

  const data = await res.json();
  if (!res.ok) return alert(data.message);
  document.getElementById("civ-dialog").style.display = "none";
  alert("Cont creat cu succes! Acum te poți loga.");

});

document.getElementById("civ-cancel").addEventListener("click", () => {
  document.getElementById("civ-dialog").classList.add("hidden");
});

