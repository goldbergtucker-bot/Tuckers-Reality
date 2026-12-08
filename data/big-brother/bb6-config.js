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
    { gender: "f", first: "Maggie", last: "Ausburn", photo: "assets/big-brother/seasons/bb6/maggie-ausburn.jpg" },
    { gender: "f", first: "Ivette", last: "Corredero", photo: "assets/big-brother/seasons/bb6/ivette-corredero.jpg" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb6/janelle-pierzina.jpg" },
    { gender: "f", first: "April", last: "Lewis", photo: "assets/big-brother/seasons/bb6/april-lewis.jpg" },
    { gender: "m", first: "Howie", last: "Gordon", photo: "assets/big-brother/seasons/bb6/howie-gordon.jpg" },
    { gender: "m", first: "Beau", last: "Beasley", photo: "assets/big-brother/seasons/bb6/beau-beasley.jpg" },
    { gender: "m", first: "James", last: "Rhine", photo: "assets/big-brother/seasons/bb6/james-rhine.jpg" },
    { gender: "f", first: "Rachel", last: "Plencner", photo: "assets/big-brother/seasons/bb6/rachel-plencner.jpg" },
    { gender: "f", first: "Jennifer", last: "Vasquez", photo: "assets/big-brother/seasons/bb6/jennifer-vasquez.jpg" },
    { gender: "m", first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb6/kaysar-ridha.jpg" },
    { gender: "f", first: "Sarah", last: "Hrejsa", photo: "assets/big-brother/seasons/bb6/sarah-hrejsa.jpg" },
    { gender: "m", first: "Eric", last: "Littmann", photo: "assets/big-brother/seasons/bb6/eric-littmann.jpg" },
    { gender: "m", first: "Michael", last: "Donnellan", photo: "assets/big-brother/seasons/bb6/michael-donnellan.jpg" },
    { gender: "f", first: "Ashlea", last: "Evans", photo: "assets/big-brother/seasons/bb6/ashlea-evans.jpg" }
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
