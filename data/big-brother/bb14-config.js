/* ==========================================================================
   Big Brother 14 — season configuration.
   Only this file holds Big Brother 14 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb14", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb14/first-last.jpg" },
  cast: [
    { gender: "m", first: "Ian", last: "Terry", photo: "assets/big-brother/seasons/bb14/ian-terry.jpg" },
    { gender: "m", first: "Dan", last: "Gheesling", photo: "assets/big-brother/seasons/bb14/dan-gheesling.jpg" },
    { gender: "f", first: "Danielle", last: "Murphree", photo: "assets/big-brother/seasons/bb14/danielle-murphree.jpg" },
    { gender: "m", first: "Shane", last: "Meaney", photo: "assets/big-brother/seasons/bb14/shane-meaney.jpg" },
    { gender: "f", first: "Jenn", last: "Arroyo", photo: "assets/big-brother/seasons/bb14/jenn-arroyo.jpg" },
    { gender: "m", first: "Joe", last: "Arvin", photo: "assets/big-brother/seasons/bb14/joe-arvin.jpg" },
    { gender: "m", first: "Frank", last: "Eudy", photo: "assets/big-brother/seasons/bb14/frank-eudy.jpg" },
    { gender: "f", first: "Britney", last: "Haynes", photo: "assets/big-brother/seasons/bb14/britney-haynes.jpg" },
    { gender: "f", first: "Ashley", last: "Iocco", photo: "assets/big-brother/seasons/bb14/ashley-iocco.jpg" },
    { gender: "m", first: "Mike", last: "Malin", photo: "assets/big-brother/seasons/bb14/mike-malin.jpg" },
    { gender: "m", first: "Wil", last: "Heuser", photo: "assets/big-brother/seasons/bb14/wil-heuser.jpg" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb14/janelle-pierzina.jpg" },
    { gender: "f", first: "JoJo", last: "Spatafora", photo: "assets/big-brother/seasons/bb14/jojo-spatafora.jpg" },
    { gender: "m", first: "Willie", last: "Hantz", photo: "assets/big-brother/seasons/bb14/willie-hantz.jpg" },
    { gender: "f", first: "Kara", last: "Monaco", photo: "assets/big-brother/seasons/bb14/kara-monaco.jpg" },
    { gender: "f", first: "Jodi", last: "Rollins", photo: "assets/big-brother/seasons/bb14/jodi-rollins.jpg" }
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
