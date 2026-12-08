/* ==========================================================================
   Big Brother 6 — season configuration.
   Only this file holds Big Brother 6 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb6", {
  castSize: 14,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb6/first-last.jpg" },
  cast: [
    { first: "Maggie", last: "Ausburn", photo: "assets/big-brother/seasons/bb6/maggie-ausburn.jpg" },
    { first: "Ivette", last: "Corredero", photo: "assets/big-brother/seasons/bb6/ivette-corredero.jpg" },
    { first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb6/janelle-pierzina.jpg" },
    { first: "April", last: "Lewis", photo: "assets/big-brother/seasons/bb6/april-lewis.jpg" },
    { first: "Howie", last: "Gordon", photo: "assets/big-brother/seasons/bb6/howie-gordon.jpg" },
    { first: "Beau", last: "Beasley", photo: "assets/big-brother/seasons/bb6/beau-beasley.jpg" },
    { first: "James", last: "Rhine", photo: "assets/big-brother/seasons/bb6/james-rhine.jpg" },
    { first: "Rachel", last: "Plencner", photo: "assets/big-brother/seasons/bb6/rachel-plencner.jpg" },
    { first: "Jennifer", last: "Vasquez", photo: "assets/big-brother/seasons/bb6/jennifer-vasquez.jpg" },
    { first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb6/kaysar-ridha.jpg" },
    { first: "Sarah", last: "Hrejsa", photo: "assets/big-brother/seasons/bb6/sarah-hrejsa.jpg" },
    { first: "Eric", last: "Littmann", photo: "assets/big-brother/seasons/bb6/eric-littmann.jpg" },
    { first: "Michael", last: "Donnellan", photo: "assets/big-brother/seasons/bb6/michael-donnellan.jpg" },
    { first: "Ashlea", last: "Evans", photo: "assets/big-brother/seasons/bb6/ashlea-evans.jpg" }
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
