/* ==========================================================================
   Big Brother 22: All-Stars — season configuration.
   Only this file holds Big Brother 22: All-Stars data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb22", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb22/first-last.jpg" },
  cast: [
    { gender: "m", first: "Cody", last: "Calafiore", photo: "assets/big-brother/seasons/bb22/cody-calafiore.jpg" },
    { gender: "m", first: "Enzo", last: "Palumbo", photo: "assets/big-brother/seasons/bb22/enzo-palumbo.jpg" },
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb22/nicole-franzel.jpg" },
    { gender: "f", first: "Christmas", last: "Abbott", photo: "assets/big-brother/seasons/bb22/christmas-abbott.jpg" },
    { gender: "m", first: "Memphis", last: "Garrett", photo: "assets/big-brother/seasons/bb22/memphis-garrett.jpg" },
    { gender: "m", first: "Tyler", last: "Crispen", photo: "assets/big-brother/seasons/bb22/tyler-crispen.jpg" },
    { gender: "f", first: "Dani", last: "Briones", photo: "assets/big-brother/seasons/bb22/dani-briones.jpg" },
    { gender: "m", first: "David", last: "Alexander", photo: "assets/big-brother/seasons/bb22/david-alexander.jpg" },
    { gender: "m", first: "Kevin", last: "Campbell", photo: "assets/big-brother/seasons/bb22/kevin-campbell.jpg" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb22/davonne-rogers.jpg" },
    { gender: "m", first: "Ian", last: "Terry", photo: "assets/big-brother/seasons/bb22/ian-terry.jpg" },
    { gender: "f", first: "Bayleigh", last: "Dayton", photo: "assets/big-brother/seasons/bb22/bayleigh-dayton.jpg" },
    { gender: "m", first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb22/kaysar-ridha.jpg" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb22/janelle-pierzina.jpg" },
    { gender: "f", first: "Nicole", last: "Anthony", photo: "assets/big-brother/seasons/bb22/nicole-anthony.jpg" },
    { gender: "f", first: "Keesha", last: "Smith", photo: "assets/big-brother/seasons/bb22/keesha-smith.jpg" }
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
