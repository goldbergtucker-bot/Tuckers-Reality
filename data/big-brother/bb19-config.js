/* ==========================================================================
   Big Brother 19 — season configuration.
   Only this file holds Big Brother 19 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb19", {
  castSize: 17,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb19/first-last.jpg" },
  cast: [
    { first: "Josh", last: "Martinez", photo: "assets/big-brother/seasons/bb19/josh-martinez.jpg" },
    { first: "Paul", last: "Abrahamian", photo: "assets/big-brother/seasons/bb19/paul-abrahamian.jpg" },
    { first: "Christmas", last: "Abbott", photo: "assets/big-brother/seasons/bb19/christmas-abbott.jpg" },
    { first: "Kevin", last: "Schlehuber", photo: "assets/big-brother/seasons/bb19/kevin-schlehuber.jpg" },
    { first: "Alex", last: "Ow", photo: "assets/big-brother/seasons/bb19/alex-ow.jpg" },
    { first: "Raven", last: "Walton", photo: "assets/big-brother/seasons/bb19/raven-walton.jpg" },
    { first: "Jason", last: "Dent", photo: "assets/big-brother/seasons/bb19/jason-dent.jpg" },
    { first: "Matt", last: "Clines", photo: "assets/big-brother/seasons/bb19/matt-clines.jpg" },
    { first: "Mark", last: "Jansen", photo: "assets/big-brother/seasons/bb19/mark-jansen.jpg" },
    { first: "Elena", last: "Davies", photo: "assets/big-brother/seasons/bb19/elena-davies.jpg" },
    { first: "Cody", last: "Nickson", photo: "assets/big-brother/seasons/bb19/cody-nickson.jpg" },
    { first: "Jessica", last: "Graf", photo: "assets/big-brother/seasons/bb19/jessica-graf.jpg" },
    { first: "Ramses", last: "Soto", photo: "assets/big-brother/seasons/bb19/ramses-soto.jpg" },
    { first: "Dominique", last: "Cooper", photo: "assets/big-brother/seasons/bb19/dominique-cooper.jpg" },
    { first: "Jillian", last: "Parker", photo: "assets/big-brother/seasons/bb19/jillian-parker.jpg" },
    { first: "Megan", last: "Lowder", photo: "assets/big-brother/seasons/bb19/megan-lowder.jpg" },
    { first: "Cameron", last: "Heard", photo: "assets/big-brother/seasons/bb19/cameron-heard.jpg" }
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
