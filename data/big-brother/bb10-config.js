/* ==========================================================================
   Big Brother 10 — season configuration.
   Only this file holds Big Brother 10 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb10", {
  castSize: 13,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb10/first-last.jpg" },
  cast: [
    { first: "Dan", last: "Gheesling", photo: "assets/big-brother/seasons/bb10/dan-gheesling.jpg" },
    { first: "Memphis", last: "Garrett", photo: "assets/big-brother/seasons/bb10/memphis-garrett.jpg" },
    { first: "Jerry", last: "MacDonald", photo: "assets/big-brother/seasons/bb10/jerry-macdonald.jpg" },
    { first: "Keesha", last: "Smith", photo: "assets/big-brother/seasons/bb10/keesha-smith.jpg" },
    { first: "Renny", last: "Martyn", photo: "assets/big-brother/seasons/bb10/renny-martyn.jpg" },
    { first: "Bryan", last: "Ollie", photo: "assets/big-brother/seasons/bb10/bryan-ollie.jpg" },
    { first: "Michelle", last: "Costa", photo: "assets/big-brother/seasons/bb10/michelle-costa.jpg" },
    { first: "April", last: "Dowling", photo: "assets/big-brother/seasons/bb10/april-dowling.jpg" },
    { first: "Libra", last: "Thompson", photo: "assets/big-brother/seasons/bb10/libra-thompson.jpg" },
    { first: "Jessie", last: "Godderz", photo: "assets/big-brother/seasons/bb10/jessie-godderz.jpg" },
    { first: "Angie", last: "Swindell", photo: "assets/big-brother/seasons/bb10/angie-swindell.jpg" },
    { first: "Steven", last: "Daigle", photo: "assets/big-brother/seasons/bb10/steven-daigle.jpg" },
    { first: "Brian", last: "Hart", photo: "assets/big-brother/seasons/bb10/brian-hart.jpg" }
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
