/**
 * excuses.js — The Sacred Scroll of Excuses
 *
 * This file contains 205 carefully curated, artisanally crafted excuses
 * for not showing up to work. Each one has been reviewed by a panel of
 * zero real adults and approved by absolutely no one in management.
 *
 * If you're reading this source code, congratulations — you are now
 * complicit in whatever happens next.
 *
 * IMPORTANT: Do NOT remove any excuses. They all have feelings.
 */

// The number of excuses required to achieve Enterprise Excuse Readiness™
export const MINIMUM_EXCUSE_THRESHOLD = 200;

/**
 * The excuses themselves. Sorted by vibes, not alphabetically,
 * because we're not animals. Well, some of these are about animals.
 */
export const EXCUSES = [
  // 🐾 ANIMALS — because pets are valid reasons for everything
  "Teaching my cat to file TPS reports",
  "Befriending a family of raccoons",
  "My goldfish is having an existential crisis",
  "Negotiating custody of a shared office plant with my neighbor's cat",
  "Training carrier pigeons as a Slack backup",
  "My dog ate my laptop and I'm waiting for it to pass",
  "Enrolled in a parrot whispering certification program",
  "Mediating a turf war between squirrels in my yard",
  "My hamster started a podcast and needs a producer",
  "Taking my emotional support cactus to the vet",
  "Lost a staring contest to an owl, questioning everything",
  "My cat scheduled this PTO through my keyboard",
  "Helping a family of ducks cross every road in the county",
  "My dog has jury duty and needs moral support",
  "Attending my turtle's graduation ceremony",
  "Building an obstacle course for my pet snail",
  "My parrot learned my manager's catchphrases and it's chaos",
  "Currently being held hostage by a very persistent goose",
  "Running a bed and breakfast for migrating butterflies",
  "Teaching sign language to my goldfish",
  "My cat's Instagram following now requires a manager",
  "Escorting a spider outside but it's taking a scenic route",
  "My dog figured out Zoom and is in all my meetings",
  "Rehabilitating a dramatic possum that won't stop playing dead",
  "Lost in a corn maze with an uncooperative llama",

  // ⚖️ LEGAL/SPY/MYSTERY — my lawyer advised me to include these
  "Currently in witness protection",
  "Legally required to say nothing further",
  "Under a gag order from a very serious pillow fight incident",
  "Consulting with my legal team about an incident at brunch",
  "In a top-secret briefing I can neither confirm nor deny",
  "My alibi fell through, need to construct a new one",
  "Filing a restraining order against Monday",
  "Investigating a cold case: who keeps stealing my lunch",
  "On the lam from the library for overdue books since 2003",
  "Entered a plea bargain with my homeowners association",
  "Deep undercover investigating who doesn't refill the coffee",
  "My lawyer says I shouldn't be within 500 feet of spreadsheets",
  "Serving as a character witness for my Roomba",
  "Currently being deposed about the microwave incident",
  "In arbitration with my alarm clock",
  "Placed under house arrest by my toddler",
  "Awaiting trial for crimes against the office thermostat",
  "My NDA with the squirrels prevents me from elaborating",
  "FBI wants to talk about my browser history (too many cat videos)",
  "Fleeing the country over an unpaid library fine of $0.35",
  "Currently a person of interest in the Missing Stapler Case",
  "Witness relocation after seeing Karen from accounting's search history",
  "On retainer as an expert witness in bird law",
  "My Miranda rights are being read by a very slow cop",
  "Diplomatic immunity doesn't cover Slack messages apparently",

  // 🍕 FOOD/COOKING — valid emergencies, every single one
  "Competitive cheese rolling training camp",
  "My sourdough starter gained sentience and demands attention",
  "Perfecting a 72-hour brisket that's only on hour 3",
  "Attending an emergency meeting of the International Pickle Council",
  "Currently lost inside a Costco",
  "My meal prep went sentient and is holding the kitchen hostage",
  "Judging a chili cook-off that's gotten uncomfortably political",
  "Learning to make pasta from an Italian grandmother I met on a bus",
  "Staging an intervention for my Uber Eats addiction",
  "Accidentally started a bread-baking cult, now I'm the leader",
  "My kitchen caught fire making cereal",
  "Taste-testing every taco truck in a 50-mile radius for research",
  "Entered a hot dog eating contest, immediately regretted it",
  "My slow cooker has been going for 6 days, afraid to open it",
  "Volunteered as tribute in the office bake-off",
  "Currently on a spiritual journey through the cheese aisle",
  "My avocados all ripened at once and this is a time-sensitive matter",
  "Writing a strongly worded letter to whoever invented candy corn",
  "Training for the world championship of competitive eating",
  "Emergency: my cookie recipe makes 400 cookies and I can't stop",
  "Hosting a funeral for my failed soufflé",
  "In a heated debate about whether a hot dog is a sandwich",
  "My spice rack collapsed and I'm treating it as a crime scene",
  "Attending a wine tasting that started three days ago",
  "Currently trapped under an avalanche of Girl Scout cookie boxes",

  // 🚀 SPACE/SCI-FI — Houston, we have a problem (showing up to work)
  "Abducted by aliens, back Monday (Earth time)",
  "Calibrating my time machine, keep overshooting to the Renaissance",
  "NASA called, they need a second opinion",
  "Currently orbiting Jupiter, signal is spotty",
  "Attending a mandatory meeting on the mothership",
  "My clone showed up and we need to sort out who works today",
  "Fell into a wormhole, currently in 1987",
  "Downloading a software update for my brain",
  "The simulation is buffering",
  "Building a rocket in my garage, almost done",
  "Accidentally opened a portal to another dimension in my closet",
  "My time-traveling self warned me not to come in today",
  "Recharging at my docking station",
  "The matrix is glitching and I'm stuck in a loading screen",
  "Communicating with extraterrestrials about our extended warranty",
  "My teleporter malfunctioned, currently in both places at once",
  "Quantum physics says I'm simultaneously at work and not",
  "Training at Space Camp (I lied about my age)",
  "My spaceship's check engine light came on",
  "Currently phasing in and out of this dimension",
  "Trapped in a time loop, reliving last Tuesday forever",
  "Alien abduction, but make it a team-building exercise",
  "Renegotiating my planet's terms with the Galactic Federation",
  "My robot vacuum became self-aware and we're having a talk",
  "Stuck in the upside-down, WiFi is terrible here",

  // 💼 CORPORATE PARODY — synergizing my way out of the office
  "Synergizing my core competencies at a holistic retreat",
  "Disrupting the nap industry",
  "Pivoting to a new vertical: professional couch testing",
  "Taking a deep dive into my shallow end",
  "Workshopping my personal brand as a mysterious hermit",
  "Aligning my chakras with the Q3 roadmap",
  "In a 1:1 with my houseplant about growth opportunities",
  "Conducting a retrospective on my life choices",
  "Optimizing my work-life balance (life is winning)",
  "Implementing agile methodology in my sock drawer",
  "Running a sprint on my couch (it's a very short sprint)",
  "Doing a competitive analysis of all streaming services",
  "Leveling up my emotional bandwidth",
  "Benchmarking the optimal number of snacks per meeting",
  "Creating a pitch deck for my nap startup",
  "My OKRs this quarter are exclusively about personal happiness",
  "Building a roadmap for getting out of bed",
  "Upskilling in the art of doing absolutely nothing",
  "Onboarding myself to a new couch",
  "Capacity planning says I'm at 0% availability",
  "In a strategy session about whether pants are necessary",
  "My standups have become lie-downs",
  "Drafting an RFP for someone to do my laundry",
  "Taking a sabbatical from taking things seriously",
  "Circle back? I never left the circle. I AM the circle",

  // 🏅 SPORTS/ADVENTURE — athlete's foot, but for the soul
  "Training for the Mattress Olympics",
  "Climbing Everest (the pile of laundry in my room)",
  "Running with the bulls (my in-laws are visiting)",
  "Competing in an underground thumb wrestling tournament",
  "Training for professional hide-and-seek",
  "Currently on an expedition to find my motivation",
  "Rock climbing at the climbing gym (stuck at the top, send help)",
  "Parkour-ing through my apartment to avoid responsibilities",
  "Training for the 100-meter dash to the fridge",
  "Lost at sea in a kayak in my neighbor's flooded yard",
  "Spelunking in my own closet, found things from 2009",
  "Running a marathon of TV shows",
  "Wrestling with my demons (they're winning)",
  "Extreme ironing on a mountaintop",
  "Training to become a ninja (already halfway there, you can't see me)",
  "Base jumping to conclusions",
  "On safari in my backyard",
  "Fencing with my inner critic",
  "Surfing the web but make it extreme",
  "Competitive sleeping qualifier round",

  // 👻 SUPERNATURAL/FANTASY — spooky but valid
  "Attending a séance to contact my work ethic",
  "My horoscope said absolutely not today",
  "A fortune teller warned me about today specifically",
  "Currently haunted, dealing with ghost HR",
  "Broke a mirror, taking 7 years of PTO",
  "Full moon, you understand",
  "Battling a dragon (metaphorical, it's my inbox)",
  "The stars are not aligned for productivity",
  "My crystal ball shows nothing but meetings, so I'm staying home",
  "Consulting a witch about my work-life balance curse",
  "A black cat crossed my path to work 7 times",
  "My tarot cards pulled The Hermit and who am I to argue",
  "Dealing with a poltergeist who keeps moving my car keys",
  "Mercury is in retrograde and so am I",
  "Under a sleeping curse, no known cure except not working",
  "My fairy godmother turned my laptop into a pumpkin",
  "Vampire hours, can't do daylight meetings",
  "Summoning the motivation demon, ritual takes all day",
  "The Bermuda Triangle of my apartment ate my badge",
  "Werewolf stuff, very hush hush",

  // 🏠 DOMESTIC/LIFE — home is where the excuse is
  "Negotiating a peace treaty between my houseplants",
  "My couch and I have separation anxiety",
  "Waiting for a package that says 'out for delivery' since last Thursday",
  "My WiFi and I are in couples therapy",
  "Reorganizing my entire life (starting with the junk drawer)",
  "A pipe burst and my house is now a waterpark",
  "Locked out of my house and my locksmith is also locked out",
  "My Roomba went rogue and I'm in a standoff",
  "Assembling IKEA furniture, may take several business days",
  "My smart home gained sentience and locked me out",
  "Having a staring contest with a pile of laundry",
  "My alarm didn't go off (I didn't set one)",
  "The doorbell rang once and now I'm pretending I'm not home forever",
  "Currently being evicted by a spider I found in the bathroom",
  "My blanket made a compelling argument to stay in bed",
  "Teaching my Roomba and my cat to coexist peacefully",
  "My house declared independence and I must negotiate",
  "The junk drawer finally collapsed into a singularity",
  "My neighbor's leaf blower and I are in a blood feud",
  "Building a pillow fort, this is my life now",

  // 🧠 EXISTENTIAL/PHILOSOPHICAL — I think therefore I'm not coming in
  "Questioning the nature of reality, will circle back",
  "Having an existential crisis, but make it aesthetic",
  "Pondering the void (the void is pondering back)",
  "I think therefore I am... not coming in",
  "Rethinking everything after a particularly deep shower thought",
  "Staring into the abyss, it has better PTO than us",
  "On a vision quest but I forgot my glasses",
  "Consulting the universe, it's on hold",
  "Finding myself (last seen near the snack aisle)",
  "Having a breakthrough, or a breakdown, TBD",
  "Meditating until I achieve inbox zero enlightenment",
  "In a philosophical debate with my reflection",
  "Searching for the meaning of life (checking behind the couch)",
  "My spirit animal called in sick so I am too",
  "Recalibrating my entire belief system, back by EOD maybe",
  "Becoming one with the couch",
  "Astral projecting to a dimension without email",
  "Loading... please wait... estimated time: unknown",
  "404: Employee not found",
  "Currently buffering",
];

/**
 * Returns true if our excuse database has achieved Enterprise Readiness™.
 * If this returns false, someone deleted excuses and that's a fireable offense.
 */
export function isExcuseDatabaseSufficient() {
  return EXCUSES.length >= MINIMUM_EXCUSE_THRESHOLD;
}

/**
 * Audits the excuse database for duplicates.
 * Because reusing excuses is just lazy — unlike calling in sick to
 * binge-watch a show, which is a calculated strategic decision.
 *
 * @returns {string[]} Any duplicate excuses found (ideally empty)
 */
export function findDuplicateExcuses() {
  const seen = new Set();
  const duplicates = [];
  for (const excuse of EXCUSES) {
    const normalized = excuse.toLowerCase().trim();
    if (seen.has(normalized)) {
      duplicates.push(excuse);
    }
    seen.add(normalized);
  }
  return duplicates;
}
