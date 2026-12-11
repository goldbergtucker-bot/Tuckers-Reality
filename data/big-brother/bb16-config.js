/* ==========================================================================
   Big Brother 16 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 16 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb16", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Derrick", last: "Levasseur", photo: "assets/big-brother/seasons/bb16/derrick-levasseur.jpg" },
    { gender: "m", first: "Cody", last: "Calafiore", photo: "assets/big-brother/seasons/bb16/cody-calafiore.jpg" },
    { gender: "f", first: "Victoria", last: "Rafaeli", photo: "assets/big-brother/seasons/bb16/victoria-rafaeli.jpg" },
    { gender: "m", first: "Caleb", last: "Reynolds", photo: "assets/big-brother/seasons/bb16/caleb-reynolds.jpg" },
    { gender: "m", first: "Frankie", last: "Grande", photo: "assets/big-brother/seasons/bb16/frankie-grande.jpg" },
    { gender: "f", first: "Christine", last: "Brecht", photo: "assets/big-brother/seasons/bb16/christine-brecht.jpg" },
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb16/nicole-franzel.jpg" },
    { gender: "m", first: "Donny", last: "Thompson", photo: "assets/big-brother/seasons/bb16/donny-thompson.jpg" },
    { gender: "m", first: "Zach", last: "Rance", photo: "assets/big-brother/seasons/bb16/zach-rance.jpg" },
    { gender: "m", first: "Hayden", last: "Voss", photo: "assets/big-brother/seasons/bb16/hayden-voss.jpg" },
    { gender: "f", first: "Jocasta", last: "Odom", photo: "assets/big-brother/seasons/bb16/jocasta-odom.jpg" },
    { gender: "f", first: "Amber", last: "Borzotra", photo: "assets/big-brother/seasons/bb16/amber-borzotra.jpg" },
    { gender: "f", first: "Brittany", last: "Martinez", photo: "assets/big-brother/seasons/bb16/brittany-martinez.jpg" },
    { gender: "m", first: "Devin", last: "Shepherd", photo: "assets/big-brother/seasons/bb16/devin-shepherd.jpg" },
    { gender: "f", first: "Paola", last: "Shea", photo: "assets/big-brother/seasons/bb16/paola-shea.jpg" },
    { gender: "f", first: "Joey", last: "Van Pelt", photo: "assets/big-brother/seasons/bb16/joey-van-pelt.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      6,
      10
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "botb": {
      "weeks": 8
    },
    "teamAmerica": {
      "names": [
        "Donny Thompson",
        "Derrick Levasseur",
        "Frankie Grande"
      ],
      "weeks": 8,
      "prize": "$5,000",
      "text": "America has chosen a secret team: Team America. Each week they work together on a task from America, and every completed task pays each member $5,000."
    },
    "returnTwist": {
      "week": 9,
      "method": "comp",
      "pool": "jurors",
      "first": 4,
      "title": "Battle Back",
      "compSidebar": "Battle Back",
      "sidebar": "Returning Juror",
      "comp": {
        "name": "Comeback Fight",
        "type": "physical",
        "desc": "The four houseguests evicted most recently battle for one spot back in the house. The winner re-enters the game."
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
        "name": "Go Fly a Kite",
        "type": "endurance",
        "desc": "Houseguests balance on a rotating log while keeping a kite from crushing a sand castle. The last one left wins."
      },
      "pov": {
        "name": "Miami Lice",
        "type": "mental",
        "desc": "Houseguests spell words. The longest valid word wins."
      },
      "botb": {
        "name": "The Pouring 20s",
        "type": "physical",
        "desc": "One partner swings to catch water in a glass and throws it to the other, who swings back to pour it into a vase of berries. The first duo to fill the vase and spill a berry wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      },
      "hohGroups": [
        {
          "name": "Go Fly a Kite",
          "type": "endurance",
          "desc": "Houseguests balance on a rotating log while keeping a kite from crushing a sand castle. The last one left wins."
        },
        {
          "name": "Over the Coals",
          "type": "endurance",
          "desc": "Houseguests hold on to a large rotating pole. The last one holding on wins."
        }
      ]
    },
    "2": {
      "hoh": {
        "name": "BB Rager",
        "type": "physical",
        "desc": "Houseguests walk a balance beam carrying six kegs to the other side. The two fastest become Heads of Household."
      },
      "pov": {
        "name": "Big Brother Galaxy",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "botb": {
        "name": "We Did What?!",
        "type": "mental",
        "desc": "Duos find answers to questions hidden in slideshows. The first team to four points wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "3": {
      "hoh": {
        "name": "Underwater Polo",
        "type": "physical",
        "desc": "Houseguests knock a ball down a field into slots numbered 1 to 29. The two highest scores become Heads of Household."
      },
      "pov": {
        "name": "Tumblin' Dice",
        "type": "luck",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "botb": {
        "name": "Abraca-BOB-ra",
        "type": "physical",
        "desc": "One partner runs across the yard to a bin of puzzle pieces while the other is raised beside a puzzle board. The first duo to finish the puzzle and hit the button wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned.",
        "type2": "mental"
      }
    },
    "4": {
      "hoh": {
        "name": "Deviled Eggs",
        "type": "physical",
        "desc": "Partners pass an egg back and forth through chicken wire. The first two pairs to collect 12 eggs win."
      },
      "pov": {
        "name": "BB Cup",
        "type": "physical",
        "desc": "Houseguests kick soccer balls with robotic legs into a numbered net. The lowest score each round is eliminated."
      },
      "botb": {
        "name": "Knight Moves",
        "type": "mental",
        "desc": "Each player moves like a chess knight on a giant board and may not land on a used square. The last duo still able to move wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "5": {
      "hoh": {
        "name": "Country Hits",
        "type": "mental",
        "desc": "Houseguests face off in pairs over country music questions. Each winner picks the next pair; the last two become Heads of Household."
      },
      "botb": {
        "name": "Wedding Cake Take",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      },
      "pov": {
        "name": "Sheriff Deputy",
        "type": "physical",
        "desc": "Houseguests rock their hips to make a mechanical horse gallop 60 times, then have 30 seconds to stack gold bars on a giant horseshoe."
      }
    },
    "6": {
      "hoh": {
        "name": "Getting Loopy",
        "type": "mental",
        "desc": "True-or-false questions about looping clips of house events. Wrong answers are eliminated, with a tiebreaker at the end."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Houseguests zip-line past a wall of comic covers about the houseguests, then recreate it from a pile of possible covers. The fastest correct wall wins.",
        "type2": "physical"
      },
      "botb": {
        "name": "Domino Effect",
        "type": "physical",
        "desc": "Duos build a domino trail, including three punishment dominoes, that must knock down a red buzzer. The first trail to hit the buzzer wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "6de": {
      "hoh": {
        "name": "Mathcathalon",
        "type": "mental",
        "desc": "Math questions about house events, answered \"more\", \"less\" or \"exactly\". Wrong answers are eliminated."
      },
      "pov": {
        "name": "Best of Duck",
        "type": "physical",
        "desc": "Houseguests race down their lane to a ball pit and bring back rubber ducks one at a time. The first to three ducks who hits the buzzer wins."
      }
    },
    "7": {
      "hoh": {
        "name": "BB Tourn-eye-ment",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "OTEV the Pissed-Off Penguin",
        "type": "mental",
        "desc": "A musical-chairs game around a giant penguin: when the penguin names a houseguest, players race to bring back the right drink card. The last one left wins.",
        "type2": "physical"
      },
      "botb": {
        "name": "Thursday Night Football",
        "type": "physical",
        "desc": "Duos move chains to roll a ball into holes ten times. The first duo to finish wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "8": {
      "hoh": {
        "name": "Dead of Household",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Fix Zingbot",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "botb": {
        "name": "The Black Box",
        "type": "physical",
        "desc": "Houseguests search a large dark box for five bones and place them on a scoreboard. The first duo to finish wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "9": {
      "hoh": {
        "name": "Punching for Days",
        "type": "mental",
        "desc": "Houseguests identify the dates of past Big Brother events over six rounds. The best score wins."
      },
      "pov": {
        "name": "BBB Sting Operation",
        "type": "mental",
        "desc": "Houseguests guess quantities of items, staying in or folding each round, to collect movie tickets. The first to three tickets wins."
      }
    },
    "10": {
      "hoh": {
        "name": "Sloppy the Snowman",
        "type": "endurance",
        "desc": "An ice-themed endurance competition. The last one standing wins; players could drop out for a $5,000 prize."
      },
      "pov": {
        "name": "BB Blast, Inc.",
        "type": "mental",
        "desc": "A memory competition. The full format is not documented in the sources reviewed."
      }
    },
    "11": {
      "hoh": {
        "name": "Seed-Saw",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "BB Freakshow",
        "type": "mental",
        "desc": "A face-morph veto: houseguests work out which houseguests were blended into each face. The fastest correct answers win."
      }
    },
    "F4": {
      "hoh": {
        "name": "Foggy Memory",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Stalking the Veto",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "10de": {
      "hoh": {
        "name": "What The Bleep?",
        "type": "mental",
        "desc": "A true-or-false competition. The full format is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Mazed And Confused",
        "type": "physical",
        "type2": "mental",
        "desc": "Houseguests work their way through a triple maze. The fastest wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Fly High or Bye Bye",
        "type": "endurance",
        "desc": "The final three hold on to hang gliders hanging from a ledge. The last one holding on wins Part 1."
      },
      {
        "name": "Ancient BBgypt",
        "type": "physical",
        "desc": "The two players who lost Part 1 scale a pyramid wall to find the evicted houseguests' names and place the nominees by week."
      },
      {
        "name": "Scales Of Just Us",
        "type": "mental",
        "desc": "The finalists answer questions about how the jurors completed statements. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Two Heads of Household",
      "sidebar": "The Twist",
      "text": "Two Heads of Household each nominate two houseguests. The four nominees compete in pairs in the Battle of the Block, and the winning pair is safe and dethrones the HoH who nominated them."
    },
    {
      "week": 9,
      "after": "start",
      "title": "Battle of the Block Is Over",
      "sidebar": "The Twist",
      "text": "There is now only one Head of Household each week, and no more Battle of the Block."
    }
  ],

  social: {}
});
