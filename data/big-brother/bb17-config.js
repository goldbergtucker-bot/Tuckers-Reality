/* ==========================================================================
   Big Brother 17 — season configuration.
   Only this file holds Big Brother 17 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb17", {
  castSize: 17,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb17/first-last.jpg" },
  cast: [
    { gender: "m", first: "Steve", last: "Moses", photo: "assets/big-brother/seasons/bb17/steve-moses.jpg" },
    { gender: "f", first: "Liz", last: "Nolan", photo: "assets/big-brother/seasons/bb17/liz-nolan.jpg" },
    { gender: "f", first: "Vanessa", last: "Rousso", photo: "assets/big-brother/seasons/bb17/vanessa-rousso.jpg" },
    { gender: "m", first: "John", last: "McGuire", photo: "assets/big-brother/seasons/bb17/john-mcguire.jpg" },
    { gender: "m", first: "Austin", last: "Matelson", photo: "assets/big-brother/seasons/bb17/austin-matelson.jpg" },
    { gender: "f", first: "Julia", last: "Nolan", photo: "assets/big-brother/seasons/bb17/julia-nolan.jpg" },
    { gender: "m", first: "James", last: "Huling", photo: "assets/big-brother/seasons/bb17/james-huling.jpg" },
    { gender: "f", first: "Meg", last: "Maley", photo: "assets/big-brother/seasons/bb17/meg-maley.jpg" },
    { gender: "f", first: "Becky", last: "Burgess", photo: "assets/big-brother/seasons/bb17/becky-burgess.jpg" },
    { gender: "f", first: "Jackie", last: "Ibarra", photo: "assets/big-brother/seasons/bb17/jackie-ibarra.jpg" },
    { gender: "f", first: "Shelli", last: "Poole", photo: "assets/big-brother/seasons/bb17/shelli-poole.jpg" },
    { gender: "m", first: "Clay", last: "Honeycutt", photo: "assets/big-brother/seasons/bb17/clay-honeycutt.jpg" },
    { gender: "m", first: "Jason", last: "Roy", photo: "assets/big-brother/seasons/bb17/jason-roy.jpg" },
    { gender: "f", first: "Audrey", last: "Middleton", photo: "assets/big-brother/seasons/bb17/audrey-middleton.jpg" },
    { gender: "m", first: "Jeff", last: "Weldon", photo: "assets/big-brother/seasons/bb17/jeff-weldon.jpg" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb17/davonne-rogers.jpg" },
    { gender: "m", first: "Jace", last: "Agolli", photo: "assets/big-brother/seasons/bb17/jace-agolli.jpg" }
  ],

  // Season rules. Remove the // in front of a line to override the default.
  format: {
    // jurySize: 7,
    // vetoPlayers: 6,
    // doubleEvictions: [],      // e.g. [7] = Double Eviction after Week 7
    // luxuryCompWeeks: [],
    // finalHohParts: 3,
    // outgoingHohCanPlay: false
  },

  // Competition names in the order they happened (optional).
  // Strings or { name: "...", type: "physical|mental|endurance|luck" }.
  competitions: {
    hoh: [],
    pov: [],
    luxury: []
  },

  // Season-specific twists (optional). Each entry adds an event to the week:
  //   { week: 1, after: "hoh", title: "The Twist", text: "Describe what happened." }
  // `after` can be: start, hoh, noms, vetoSelect, pov, vetoCeremony, eviction.
  // For twists that change the game, add `run: function (api) { ... }` — see README.md.
  twists: []
});
