/* ==========================================================================
   Big Brother 20 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 20 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb20", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "f", first: "Kaycee", last: "Clark", photo: "assets/big-brother/seasons/bb20/kaycee-clark.jpg" },
    { gender: "m", first: "Tyler", last: "Crispen", photo: "assets/big-brother/seasons/bb20/tyler-crispen.jpg" },
    { gender: "m", first: "JC", last: "Mounduix", photo: "assets/big-brother/seasons/bb20/jc-mounduix.jpg" },
    { gender: "f", first: "Angela", last: "Rummans", photo: "assets/big-brother/seasons/bb20/angela-rummans.jpg" },
    { gender: "f", first: "Sam", last: "Bledsoe", photo: "assets/big-brother/seasons/bb20/sam-bledsoe.jpg" },
    { gender: "m", first: "Brett", last: "Robinson", photo: "assets/big-brother/seasons/bb20/brett-robinson.jpg" },
    { gender: "f", first: "Haleigh", last: "Broucher", photo: "assets/big-brother/seasons/bb20/haleigh-broucher.jpg" },
    { gender: "m", first: "Scottie", last: "Salton", photo: "assets/big-brother/seasons/bb20/scottie-salton.jpg" },
    { gender: "m", first: "Fessy", last: "Shafaat", photo: "assets/big-brother/seasons/bb20/fessy-shafaat.jpg" },
    { gender: "f", first: "Rockstar", last: "Lantry", photo: "assets/big-brother/seasons/bb20/rockstar-lantry.jpg" },
    { gender: "f", first: "Bayleigh", last: "Dayton", photo: "assets/big-brother/seasons/bb20/bayleigh-dayton.jpg" },
    { gender: "f", first: "Rachel", last: "Swindler", photo: "assets/big-brother/seasons/bb20/rachel-swindler.jpg" },
    { gender: "f", first: "Kaitlyn", last: "Herman", photo: "assets/big-brother/seasons/bb20/kaitlyn-herman.jpg" },
    { gender: "m", first: "Winston", last: "Hines", photo: "assets/big-brother/seasons/bb20/winston-hines.jpg" },
    { gender: "m", first: "Swaggy C", last: "Williams", photo: "assets/big-brother/seasons/bb20/swaggy-c-williams.jpg" },
    { gender: "m", first: "Steve", last: "Arienta", photo: "assets/big-brother/seasons/bb20/steve-arienta.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      11
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "gifts": {
      "1": [
        {
          "name": "Bonus Life",
          "kind": "bonusLife",
          "evictions": 3,
          "sidebar": "Power App",
          "title": "BB App Store",
          "reentry": {
            "name": "Outside The House",
            "type": "mental",
            "desc": "The evictee has two and a half minutes to take apart a life-sized puzzle of themselves and rebuild it on the other side of the house."
          },
          "text": "{name} is the top-trending houseguest and gets a Power App: Bonus Life. Right after any of the first three evictions, {name} can give the evictee a chance to re-enter. If it goes unused, the fourth evictee gets that chance automatically."
        },
        {
          "name": "Hamazon",
          "kind": "flavor",
          "pick": "least",
          "sidebar": "Crap App",
          "title": "BB App Store",
          "text": "{name} is the least-trending houseguest and gets a Crap App: Hamazon, with ham deliveries all week that have to be eaten."
        }
      ],
      "2": [
        {
          "name": "The Cloud",
          "kind": "cloud",
          "untilWeek": 9,
          "sidebar": "Power App",
          "title": "BB App Store",
          "text": "{name} is the top-trending houseguest and gets a Power App: The Cloud. Once in the next eight weeks, {name} can be immune from a nomination or veto ceremony of their choice."
        },
        {
          "name": "Yell!",
          "kind": "flavor",
          "pick": "least",
          "sidebar": "Crap App",
          "title": "BB App Store",
          "text": "{name} is the least-trending houseguest and gets a Crap App: Yell!, with an angry reviewer barging in to critique {name} for 24 hours."
        }
      ],
      "3": [
        {
          "name": "Identity Theft",
          "kind": "identityTheft",
          "minActive": 4,
          "sidebar": "Power App",
          "title": "BB App Store",
          "text": "{name} is the top-trending houseguest and gets a Power App: Identity Theft. Once, {name} can secretly replace the HoH's nominations with two of their own."
        },
        {
          "name": "Read It!",
          "kind": "flavor",
          "pick": "least",
          "sidebar": "Crap App",
          "title": "BB App Store",
          "text": "{name} is the least-trending houseguest and gets a Crap App: Read It!, which means reading all of Hamlet aloud in costume."
        }
      ]
    },
    "premiere": {
      "safeGroups": 2,
      "groups": [
        {
          "name": "Group 1",
          "members": [
            "Winston Hines",
            "Bayleigh Dayton",
            "Tyler Crispen",
            "Sam Bledsoe"
          ]
        },
        {
          "name": "Group 2",
          "members": [
            "Steve Arienta",
            "Angela Rummans",
            "JC Mounduix",
            "Kaitlyn Herman"
          ]
        },
        {
          "name": "Group 3",
          "members": [
            "Haleigh Broucher",
            "Scottie Salton",
            "Fessy Shafaat",
            "Kaycee Clark"
          ]
        },
        {
          "name": "Group 4",
          "members": [
            "Rachel Swindler",
            "Swaggy C Williams",
            "Brett Robinson",
            "Rockstar Lantry"
          ]
        }
      ],
      "comps": [
        {
          "name": "The Trash Folder",
          "type": "physical",
          "desc": "One group races to grab one of seven hidden folders. Whoever finds the \"escape and play\" folder advances to the final round."
        },
        {
          "name": "HouseGuest CAPTCHA",
          "type": "physical",
          "desc": "The other group collects falling block letters. The first to spell \"HouseGuest\" advances to the final round.",
          "type2": "mental"
        },
        {
          "name": "Surfing the BB Web",
          "type": "physical",
          "desc": "The two round winners face off in a web-surfing challenge. The winner decides who stays safe from the first eviction."
        }
      ],
      "punishments": [
        "{name} gets the Pinwheel of Doom: wearing a pinwheel unitard and staying put in the same room whenever the pinwheel spins, until the first live eviction.",
        "{name} becomes a robot: whenever \"Robot online\" is announced, {name} has to act like a robot, until the first live eviction."
      ]
    },
    "hacker": {
      "weeks": [
        6,
        7
      ],
      "comp": {
        "name": "H@cker Competition",
        "type": "mental",
        "desc": "Everyone competes at once in separate rooms, so the winner stays anonymous. The H@cker can replace one of the HoH's nominees, pick one of the Veto players and nullify one vote at the live eviction."
      }
    },
    "returnTwist": {
      "week": 10,
      "method": "comp",
      "pool": "jurors",
      "first": 4,
      "title": "Jury Battle Back",
      "compSidebar": "Jury Battle Back",
      "sidebar": "Jury Battle Back",
      "comp": {
        "name": "Big Top Drop",
        "type": "physical",
        "desc": "The evicted jurors race to fill tubes with colored balls. The first to finish returns to the game."
      },
      "text": "The first four jurors fight for a chance to get back into the game."
    },
    "haveNots": {
      "weekly": {
        "method": "hohPicks",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week."
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Microchip Mayhem",
        "type": "mental",
        "desc": "Players move \"deletion dots\" into rivals' tubes. Anyone whose tube reaches 10 dots is eliminated.",
        "type2": "physical"
      },
      "pov": {
        "name": "Going Viral",
        "type": "physical",
        "desc": "Six players go through five elimination stages, ending in a race to put the \"Sloda\" flavors in the right order."
      }
    },
    "2": {
      "hoh": {
        "name": "Land a Job",
        "type": "physical",
        "desc": "Players launch balls into the town of San Brosé to \"land a job\". The highest salary wins."
      },
      "pov": {
        "name": "HouseguestsOnly.com",
        "type": "mental",
        "desc": "Players place former houseguests' dating profiles at their ideal date locations. The fastest correct time wins.",
        "type2": "physical"
      }
    },
    "3": {
      "hoh": {
        "name": "Product Launch",
        "type": "mental",
        "desc": "True-or-false questions eliminate players, and a number tiebreaker decides the last two."
      },
      "pov": {
        "name": "Mamma Mia Mayhem",
        "type": "physical",
        "desc": "Players spin a disco ball to earn time, then race to build a tower of champagne glasses. The first to finish wins.",
        "type2": "endurance"
      }
    },
    "4": {
      "hoh": {
        "name": "Out On A Limb",
        "type": "endurance",
        "desc": "Players hold on to pegs on swaying trees while being sprayed. The last one holding on wins."
      },
      "pov": {
        "name": "Chop, Bonk, Spank",
        "type": "mental",
        "desc": "Players answer questions about the sequences of things that hit them. The most points after seven rounds wins.",
        "type2": "endurance"
      }
    },
    "5": {
      "hoh": {
        "name": "Information Highway",
        "type": "mental",
        "desc": "Players slide from one inbox to another, aiming to take exactly eight seconds. The closest time wins.",
        "type2": "physical"
      },
      "pov": {
        "name": "Goober Driver",
        "type": "physical",
        "desc": "Players pave a road to give the evicted houseguests a ride. The fastest finish wins.",
        "type2": "mental"
      }
    },
    "6": {
      "hoh": {
        "name": "GIF That Keeps On Giving",
        "type": "mental",
        "desc": "True-or-false questions about GIFs of house events. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Boom Power Trip",
        "type": "physical",
        "desc": "Players roll a ball back and forth; eliminated players take swappable prizes or punishments until one is left."
      },
      "hacker": {
        "name": "Crack The Code",
        "type": "mental",
        "desc": "Players unscramble Big Brother words over seven rounds. The most points wins the Hacker power."
      }
    },
    "7": {
      "hoh": {
        "name": "#HashtagTooLong!",
        "type": "mental",
        "desc": "Head-to-head knockout rounds of multiple-choice questions. The last player left wins."
      },
      "pov": {
        "name": "OTEV the Sneezy Skunk",
        "type": "mental",
        "desc": "Players search medicine bottles for the names of evicted houseguests. The last to find one each round is eliminated.",
        "type2": "physical"
      },
      "hacker": {
        "name": "Hack the House",
        "type": "mental",
        "desc": "Players identify rooms of the house from camera fragments over seven rounds. The most points wins the Hacker power."
      }
    },
    "8": {
      "hoh": {
        "name": "Glow & Flow",
        "type": "physical",
        "desc": "Players slide along a glowing path to fill buckets. The first to fill the first bucket wins."
      },
      "pov": {
        "name": "Zing Force",
        "type": "mental",
        "desc": "Players hide Veto cards around the house, then search for each other's. The last card left unfound wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Sweet Shot",
        "type": "physical",
        "desc": "Players dig through candy pits for tickets, then roll balls for a perfect shot. The highest score after an hour wins."
      },
      "pov": {
        "name": "Mission to Planet Veto",
        "type": "physical",
        "desc": "Players catch \"vetonium\", worth more points in later rounds. The most points wins."
      }
    },
    "10": {
      "hoh": {
        "name": "Pie in the Sky",
        "type": "endurance",
        "desc": "Players balance on spinning discs while being hit with pies and condiments. The last one on wins."
      },
      "pov": {
        "name": "Control Your Emoji",
        "type": "physical",
        "desc": "Players carry emojis across a seesaw into a message bubble. The first to finish without dropping any wins."
      }
    },
    "11": {
      "hoh": {
        "name": "Shell or Highwater",
        "type": "physical",
        "desc": "Players move pearls through seaweed into oysters within three minutes. The first to sink all three, or the most pearls, wins."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Players zip-line past comic covers, then recreate them while avoiding fakes. The first correct copy wins.",
        "type2": "physical"
      }
    },
    "11de": {
      "hoh": {
        "name": "Buffering",
        "type": "mental",
        "desc": "Clips of past competitions pause, and players answer multiple-choice questions. The most points after seven rounds wins."
      },
      "pov": {
        "name": "Block and Roll",
        "type": "mental",
        "desc": "Players place blocks so a ball rolls down a tube into a hole. The first to succeed wins.",
        "type2": "physical"
      }
    },
    "12": {
      "hoh": {
        "name": "BB Flix & Chill",
        "type": "mental",
        "desc": "Players work out a movie from clues and posters. The first to five points wins."
      },
      "pov": {
        "name": "Your Maze are Numbered",
        "type": "physical",
        "desc": "Players search a labyrinth for a wizard, two wolves and three witches in order. The fastest time wins.",
        "type2": "mental"
      }
    },
    "F4": {
      "hoh": {
        "name": "What The Bleep?",
        "type": "mental",
        "desc": "Players choose the right word for bleeped clips of past speeches. The most points wins."
      },
      "pov": {
        "name": "Down to the Wires",
        "type": "mental",
        "desc": "Players use wires to raise balls that answer questions about the summer. Two strikes eliminate you.",
        "type2": "physical"
      }
    },
    "13": {
      "hoh": {
        "name": "Extra Round Head of Household",
        "type": "mental",
        "desc": "This round only exists in the simulation, so there is no matching real competition. The label is internal, not a real competition name."
      },
      "pov": {
        "name": "Extra Round Power of Veto",
        "type": "mental",
        "desc": "This round only exists in the simulation, so there is no matching real competition. The label is internal, not a real competition name."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Jetpack Attack",
        "type": "endurance",
        "desc": "The final three hold on to jetpacks as they fly. The last one holding on wins Part 1."
      },
      {
        "name": "Mount Evictus",
        "type": "mental",
        "desc": "The two players who lost Part 1 place evicted houseguests' names on their board by category. The fastest correct finish wins."
      },
      {
        "name": "Jury Oddcasts",
        "type": "mental",
        "desc": "The finalists judge whether the jurors' facts are right or wrong over eight rounds. The most points wins the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Tech Start-Up",
      "sidebar": "The Twist",
      "text": "The house is a tech start-up. On premiere night, the house is split into four move-in groups, and the winner of the premiere competitions gives immunity to two of them. For the first weeks, America's top-trending houseguest gets a Power App and the least-trending gets a Crap App. Later, the anonymous H@cker can change the nominations."
    }
  ],

  social: {}
});
