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
          "sidebar": "BB App Store",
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
          "sidebar": "BB App Store",
          "title": "BB App Store",
          "text": "{name} is the least-trending houseguest and gets a Crap App: Hamazon, with ham deliveries all week that have to be eaten."
        }
      ],
      "2": [
        {
          "name": "The Cloud",
          "kind": "cloud",
          "untilWeek": 9,
          "sidebar": "BB App Store",
          "title": "BB App Store",
          "text": "{name} is the top-trending houseguest and gets a Power App: The Cloud. Once in the next eight weeks, {name} can be immune from a nomination or veto ceremony of their choice."
        },
        {
          "name": "Yell!",
          "kind": "flavor",
          "pick": "least",
          "sidebar": "BB App Store",
          "title": "BB App Store",
          "text": "{name} is the least-trending houseguest and gets a Crap App: Yell!, with an angry reviewer barging in to critique {name} for 24 hours."
        }
      ],
      "3": [
        {
          "name": "Identity Theft",
          "kind": "identityTheft",
          "minActive": 4,
          "sidebar": "BB App Store",
          "title": "BB App Store",
          "text": "{name} is the top-trending houseguest and gets a Power App: Identity Theft. Once, {name} can secretly replace the HoH's nominations with two of their own."
        },
        {
          "name": "Read It!",
          "kind": "flavor",
          "pick": "least",
          "sidebar": "BB App Store",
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
          "desc": "Half the house races to grab one of the hidden folders. The player who finds the one labeled \"escape and play\" moves on to the final, and the last player without a folder is punished."
        },
        {
          "name": "HouseGuest CAPTCHA",
          "type": "mental",
          "desc": "The other half of the house collects block letters from a rising and falling pit to spell \"HouseGuest\". The first to finish moves on to the final, and the last is punished."
        },
        {
          "name": "Surfing the BB Web",
          "type": "physical",
          "desc": "The two winners face off. The winner must give immunity to two of the four move-in groups for the first week."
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
        "name": "Jury Battle Back",
        "type": "physical",
        "desc": "The first four jurors compete for one spot back in the house."
      },
      "text": "The first four jurors fight for a chance to get back into the game."
    },
    "haveNots": {
      "weekly": {
        "compName": "Have-Not Competition",
        "label": "Have-Not",
        "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on uncomfortable beds,",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests compete for food. The losers become Have-Nots for the week."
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
        "type": "physical",
        "desc": "Collect the deletion dots."
      },
      "pov": {
        "name": "Going Viral",
        "type": "physical",
        "desc": ""
      }
    },
    "2": {
      "hoh": {
        "name": "Land a Job",
        "type": "physical",
        "desc": "Land a ball on the highest salary."
      },
      "pov": {
        "name": "HouseGuestsOnly.com",
        "type": "mental",
        "desc": ""
      }
    },
    "3": {
      "hoh": {
        "name": "Product Launch",
        "type": "mental",
        "desc": "A true-or-false elimination quiz."
      },
      "pov": {
        "name": "Mamma Mia! Madness",
        "type": "mental",
        "desc": ""
      }
    },
    "4": {
      "hoh": {
        "name": "Out On A Limb",
        "type": "endurance",
        "desc": "Hang on to the tree. The last one on wins."
      },
      "pov": {
        "name": "Chop, Bonk, Spank",
        "type": "physical",
        "desc": ""
      }
    },
    "5": {
      "hoh": {
        "name": "Perfect Timing",
        "type": "mental",
        "desc": "Stop the clock closest to eight seconds."
      },
      "pov": {
        "name": "Goober Driver",
        "type": "physical",
        "desc": ""
      }
    },
    "6": {
      "hoh": {
        "name": "GIF That Keeps on Giving",
        "type": "mental",
        "desc": "A true-or-false quiz about GIFs."
      },
      "pov": {
        "name": "Boom Power Trip",
        "type": "physical",
        "desc": ""
      },
      "hacker": {
        "name": "Crack The Code",
        "type": "mental",
        "desc": "Everyone competes at once in separate rooms, unscrambling Big Brother words over seven rounds. The winner is the anonymous H@cker, who can replace one of the HoH's nominees, pick one of the Veto players and nullify one vote at the live eviction."
      }
    },
    "7": {
      "hoh": {
        "name": "#HashtagTooLong",
        "type": "mental",
        "desc": "A knockout quiz."
      },
      "pov": {
        "name": "OTEV the Sneezy Skunk",
        "type": "mental",
        "desc": ""
      },
      "hacker": {
        "name": "Hack the House",
        "type": "mental",
        "desc": "Everyone competes at once in separate rooms, naming rooms of the house from camera fragments over seven rounds. The winner is the anonymous H@cker, who can replace one of the HoH's nominees, pick one of the Veto players and nullify one vote at the live eviction."
      }
    },
    "8": {
      "hoh": {
        "name": "Glow & Flow",
        "type": "physical",
        "desc": "The first to fill their bucket wins."
      },
      "pov": {
        "name": "Zing Force",
        "type": "mental",
        "desc": ""
      }
    },
    "9": {
      "hoh": {
        "name": "Sweet Shot",
        "type": "physical",
        "desc": "Score exactly 39 points."
      },
      "pov": {
        "name": "Mission to Planet Veto",
        "type": "mental",
        "desc": ""
      }
    },
    "10": {
      "hoh": {
        "name": "High in the Sky",
        "type": "endurance",
        "desc": "Stay on the disk. The last one standing wins."
      },
      "pov": {
        "name": "Control Your Emojis",
        "type": "mental",
        "desc": ""
      }
    },
    "11": {
      "hoh": {
        "name": "Shell or Highwater",
        "type": "physical",
        "desc": "Collect the pearls."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": ""
      }
    },
    "11de": {
      "hoh": {
        "name": "Buffering",
        "type": "mental",
        "desc": "A fast quiz."
      },
      "pov": {
        "name": "Block and Roll",
        "type": "physical",
        "desc": ""
      }
    },
    "12": {
      "hoh": {
        "name": "BBFlix & Chill",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Your Mazes are Numbered",
        "type": "mental",
        "desc": ""
      }
    },
    "F4": {
      "hoh": {
        "name": "What the Bleep",
        "type": "mental",
        "desc": "Guess the censored words in each clip."
      },
      "pov": {
        "name": "Down to the Wires",
        "type": "mental",
        "desc": ""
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
        "desc": "The two players who lost Part 1 solve four rounds of clues about the evicted houseguests and place the right names. The fastest time wins."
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
