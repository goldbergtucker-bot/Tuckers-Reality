/* ==========================================================================
   Big Brother 8 — season configuration.
   Only this file holds Big Brother 8 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb8", {
  castSize: 14,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb8/first-last.jpg" },
  cast: [
    { first: "Dick", last: "Donato", photo: "assets/big-brother/seasons/bb8/dick-donato.jpg" },
    { first: "Daniele", last: "Donato", photo: "assets/big-brother/seasons/bb8/daniele-donato.jpg" },
    { first: "Zach", last: "Swerdzewski", photo: "assets/big-brother/seasons/bb8/zach-swerdzewski.jpg" },
    { first: "Jameka", last: "Cameron", photo: "assets/big-brother/seasons/bb8/jameka-cameron.jpg" },
    { first: "Eric", last: "Stein", photo: "assets/big-brother/seasons/bb8/eric-stein.jpg" },
    { first: "Jessica", last: "Hughbanks", photo: "assets/big-brother/seasons/bb8/jessica-hughbanks.jpg" },
    { first: "Amber", last: "Siyavus", photo: "assets/big-brother/seasons/bb8/amber-siyavus.jpg" },
    { first: "Jen", last: "Johnson", photo: "assets/big-brother/seasons/bb8/jen-johnson.jpg" },
    { first: "Dustin", last: "Erikstrup", photo: "assets/big-brother/seasons/bb8/dustin-erikstrup.jpg" },
    { first: "Kail", last: "Harbick", photo: "assets/big-brother/seasons/bb8/kail-harbick.jpg" },
    { first: "Nick", last: "Starcevic", photo: "assets/big-brother/seasons/bb8/nick-starcevic.jpg" },
    { first: "Mike", last: "Dutz", photo: "assets/big-brother/seasons/bb8/mike-dutz.jpg" },
    { first: "Joe", last: "Barber", photo: "assets/big-brother/seasons/bb8/joe-barber.jpg" },
    { first: "Carol", last: "Journey", photo: "assets/big-brother/seasons/bb8/carol-journey.jpg" }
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
