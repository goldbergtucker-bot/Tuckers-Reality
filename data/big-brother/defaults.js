/* ==========================================================================
   Default Big Brother format. Every season config starts from these values
   and only needs to list what is different for that season.
   ========================================================================== */
RealitySim.BB_DEFAULTS = {
  format: {
    jurySize: null,            // null = automatic (9 for 16+ houseguests, otherwise 7, capped to fit the cast)
    vetoPlayers: 6,            // HoH + 2 nominees + random draws, until this many (everyone plays when fewer remain)
    doubleEvictions: [],       // week numbers AFTER which a Double Eviction happens, e.g. [7]
    luxuryCompWeeks: [],       // weeks that include a Luxury Competition, e.g. [3, 9]
    finalHohParts: 3,          // 3 = classic three-part Final HoH, 1 = single final competition
    outgoingHohCanPlay: false, // can last week's HoH compete for HoH?
    jurySequester: true        // informational: jurors are shown as "Juror" instead of "Evicted"
  },
  // Used when a season config doesn't list its own competitions.
  // type: physical | mental | endurance | luck  (affects who tends to win)
  competitions: {
    hoh: [
      { name: "Hang Tight", type: "endurance" }, { name: "Spin Cycle", type: "luck" },
      { name: "Memory Lane", type: "mental" }, { name: "Slip 'n' Stack", type: "physical" },
      { name: "True or False", type: "mental" }, { name: "Roll the Dice", type: "luck" },
      { name: "Balancing Act", type: "endurance" }, { name: "Bullseye", type: "physical" },
      { name: "Before or After", type: "mental" }, { name: "Countdown", type: "mental" }
    ],
    pov: [
      { name: "Puzzle Rush", type: "mental" }, { name: "Obstacle Dash", type: "physical" },
      { name: "Sequence Scramble", type: "mental" }, { name: "Hold the Line", type: "endurance" },
      { name: "Lucky Draw", type: "luck" }, { name: "Spelling Bee", type: "mental" },
      { name: "Ball Drop", type: "physical" }, { name: "Time Keeper", type: "mental" }
    ],
    luxury: [
      { name: "Movie Night", type: "luck" }, { name: "Trivia Treat", type: "mental" }
    ],
    finalHoh: [
      { name: "Final HoH Part 1", type: "endurance" },
      { name: "Final HoH Part 2", type: "physical" },
      { name: "Final HoH Part 3", type: "mental" }
    ]
  }
};
