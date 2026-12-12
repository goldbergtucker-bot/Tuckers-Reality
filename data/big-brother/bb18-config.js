/* ==========================================================================
   Big Brother 18 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 18 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb18", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb18/nicole-franzel.jpg", special: "Returning Houseguest (Big Brother 16)" },
    { gender: "m", first: "James", last: "Huling", photo: "assets/big-brother/seasons/bb18/james-huling.jpg", special: "Returning Houseguest (Big Brother 17)" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb18/davonne-rogers.jpg", special: "Returning Houseguest (Big Brother 17)" },
    { gender: "m", first: "Frank", last: "Eudy", photo: "assets/big-brother/seasons/bb18/frank-eudy.jpg", special: "Returning Houseguest (Big Brother 14)" },
    { gender: "m", first: "Paul", last: "Abrahamian", photo: "assets/big-brother/seasons/bb18/paul-abrahamian.jpg" },
    { gender: "m", first: "Corey", last: "Brooks", photo: "assets/big-brother/seasons/bb18/corey-brooks.jpg" },
    { gender: "m", first: "Victor", last: "Arroyo", photo: "assets/big-brother/seasons/bb18/victor-arroyo.jpg" },
    { gender: "f", first: "Natalie", last: "Negrotti", photo: "assets/big-brother/seasons/bb18/natalie-negrotti.jpg" },
    { gender: "f", first: "Michelle", last: "Meyer", photo: "assets/big-brother/seasons/bb18/michelle-meyer.jpg" },
    { gender: "m", first: "Paulie", last: "Calafiore", photo: "assets/big-brother/seasons/bb18/paulie-calafiore.jpg" },
    { gender: "f", first: "Bridgette", last: "Dunning", photo: "assets/big-brother/seasons/bb18/bridgette-dunning.jpg" },
    { gender: "f", first: "Zakiyah", last: "Everette", photo: "assets/big-brother/seasons/bb18/zakiyah-everette.jpg" },
    { gender: "f", first: "Tiffany", last: "Rousso", photo: "assets/big-brother/seasons/bb18/tiffany-rousso.jpg" },
    { gender: "f", first: "Bronte", last: "D'Acquisto", photo: "assets/big-brother/seasons/bb18/bronte-dacquisto.jpg" },
    { gender: "m", first: "Jozea", last: "Flores", photo: "assets/big-brother/seasons/bb18/jozea-flores.jpg" },
    { gender: "m", first: "Glenn", last: "Garcia", photo: "assets/big-brother/seasons/bb18/glenn-garcia.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      7,
      12
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "teams": {
      "weeks": 4,
      "title": "The Teams",
      "sidebar": "The Teams",
      "fixed": [
        {
          "name": "Category 4",
          "members": [
            "Bridgette Dunning",
            "Frank Eudy",
            "Michelle Meyer",
            "Paulie Calafiore"
          ]
        },
        {
          "name": "Big Sister",
          "members": [
            "Da'Vonne Rogers",
            "Jozea Flores",
            "Paul Abrahamian",
            "Zakiyah Everette"
          ]
        },
        {
          "name": "Team Unicorn",
          "members": [
            "Bronte D'Acquisto",
            "James Huling",
            "Natalie Negrotti",
            "Victor Arroyo"
          ]
        },
        {
          "name": "Freakazoids",
          "members": [
            "Corey Brooks",
            "Glenn Garcia",
            "Nicole Franzel",
            "Tiffany Rousso"
          ]
        }
      ],
      "text": "The houseguests are split into four teams. When someone from your team is Head of Household, your whole team is safe."
    },
    "teamPremiere": {
      "immunity": {
        "name": "Ride the Rocket",
        "type": "endurance",
        "desc": "Each team climbs onto a rocket and holds on. Where each team lands depends on when it falls: Notburg, Mystery Land, Cash City or Safeville."
      },
      "immunitySidebar": "Ride the Rocket",
      "immunityTitle": "Team Immunity Competition",
      "immunityLabel": "Safeville",
      "outcomes": [
        {
          "kind": "haveNots",
          "label": "Notburg",
          "text": "First to fall: {team} land in Notburg and are this week's Have-Nots."
        },
        {
          "kind": "punishment",
          "label": "Mystery Land",
          "text": "{team} land in Mystery Land and take a punishment."
        },
        {
          "kind": "cash",
          "label": "Cash City",
          "text": "{team} land in Cash City and split $10,000."
        },
        {
          "kind": "immunity",
          "label": "Safeville",
          "text": "{team} hold on the longest and land in Safeville: safe from the next two evictions."
        }
      ],
      "hitTheRoad": [
        {
          "name": "Welcome to the Beach",
          "type": "physical",
          "desc": "Hit The Road, Part 1: the teams race to stack blocks. The winning team is safe from the Night 1 eviction."
        },
        {
          "name": "Welcome Back to the Beach",
          "type": "mental",
          "desc": "Hit The Road, Part 2: the remaining teams race to finish a sandcastle puzzle. The winning team is safe."
        },
        {
          "name": "Hit The Road Part 3",
          "type": "physical",
          "desc": "The last team's members race one at a time to fill holes with coconuts and spell SOS, then grab their flag. The slowest is evicted on the spot."
        }
      ],
      "hohChosenByTeam": true,
      "placeNote": "Lost Hit The Road"
    },
    "mvp": {
      "weeks": {
        "1": "roadkill",
        "2": "roadkill",
        "3": "roadkill",
        "4": "roadkill"
      }
    },
    "returnTwist": [
      {
        "week": 5,
        "method": "ladder",
        "first": 5,
        "title": "Battle Back",
        "compSidebar": "Battle Back",
        "sidebar": "Battle Back",
        "resultSidebar": "Battle Back Winner",
        "comp": {
          "name": "Electric BB Festival",
          "type": "physical",
          "desc": "The evictees who survived the weekly Battle Back duels face off in a final round. The winner re-enters the house."
        },
        "text": "Each week, the newest evictee duels the reigning Battle Back winner (in the format of that week's HoH competition). The winner of the final duel re-enters the house."
      },
      {
        "week": 10,
        "method": "comp",
        "pool": "jurors",
        "title": "Jury Re-Entry",
        "compSidebar": "Jury Re-Entry",
        "sidebar": "Jury Re-Entry",
        "comp": {
          "name": "Welcome to Loch Mess",
          "type": "endurance",
          "desc": "The jurors balance on a platform against a wall. The last juror standing re-enters the game."
        },
        "text": "The jurors compete for one spot back in the game."
      }
    ],
    "roundTrip": {
      "week": 5,
      "lastWeek": 8,
      "text": "{name} solves the clues to the secret room and finds the Round Trip Ticket. If evicted while it's valid, {name} goes straight back into the house."
    },
    "gifts": {
      "6": {
        "name": "Never Not Pass",
        "kind": "neverNot",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} the Never Not Pass: {name} can't be a Have-Not for the rest of the season."
      },
      "7": {
        "name": "Eliminate Two Eviction Votes",
        "kind": "blockVotes",
        "count": 2,
        "untilWeek": 7,
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} the power to eliminate two eviction votes at this week's eviction."
      },
      "8": {
        "name": "Super Safety",
        "kind": "safety",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} Super Safety: {name} is immune this week but has to wear a costume."
      },
      "9": {
        "name": "Co-HoH",
        "kind": "coHoh",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America makes {name} Co-Head of Household. {name} will name one of this week's nominees."
      },
      "10": {
        "name": "BB Bribe",
        "kind": "flavor",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} a $5,000 BB Bribe."
      }
    },
    "haveNots": {
      "weekly": {
        "method": "hohPicks",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week.",
        "teamLast": true
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Hit The Road Part 3",
        "type": "physical",
        "desc": "The third part of Night 1's Hit The Road: players race to fill holes with coconuts, and the last to finish is evicted. The winning team then picks its Head of Household."
      },
      "roadkill": {
        "name": "Take It Off",
        "type": "physical",
        "desc": "Players strip off a track suit while holding down RV buttons; letting go speeds up the clock. The fastest time wins Roadkill and secretly nominates a third houseguest."
      },
      "pov": {
        "name": "Dizzy Dog",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "2": {
      "hoh": {
        "name": "Berry Balanced",
        "type": "physical",
        "desc": "Teams send members across log courses to fetch berries. The first team to bring back the blue berry wins."
      },
      "pov": {
        "name": "Toe-Zarks",
        "type": "physical",
        "desc": "Players collect lettered tiles from spots on a toe-shaped pond and spell the highest-scoring word within 12 minutes.",
        "type2": "mental"
      },
      "roadkill": {
        "name": "18 Dollas",
        "type": "mental",
        "desc": "Players tag six items that add up to exactly $18 and hit the buzzer. The fastest correct total wins. The winner secretly names a third nominee.",
        "type2": "physical"
      }
    },
    "3": {
      "hoh": {
        "name": "Kiss My Ace",
        "type": "physical",
        "desc": "Players bounce a ball on a racket to land it in high-scoring slots. The lowest score each round is eliminated."
      },
      "pov": {
        "name": "Veto-licious",
        "type": "mental",
        "desc": "Players pour the ingredient that matches their answer. A wrong pour eliminates you."
      },
      "roadkill": {
        "name": "Hornstar",
        "type": "mental",
        "desc": "Players repeat an eight-honk sequence on five horns. The fastest correct repeat wins. The winner secretly names a third nominee."
      }
    },
    "4": {
      "hoh": {
        "name": "Euro Trippin'",
        "type": "mental",
        "desc": "True-or-false statements about caricature photos of the houseguests. A wrong answer eliminates you."
      },
      "roadkill": {
        "name": "Gasping for Air",
        "type": "physical",
        "desc": "Players hang air fresheners on colored lines. The most hung in the shortest time wins. The winner secretly names a third nominee."
      },
      "pov": {
        "name": "Scooper Star",
        "type": "physical",
        "type2": "mental",
        "desc": "Head to head, players copy an ice cream cone with the right scoops. The first correct buzz-in eliminates the opponent."
      }
    },
    "5": {
      "hoh": {
        "name": "Watch Your Dubstep",
        "type": "endurance",
        "desc": "Players keep one hand raised while stepping over moving light bars. Dropping the hand eliminates you; the last one left wins."
      },
      "pov": {
        "name": "OTEV the Dopest DJ",
        "type": "mental",
        "type2": "physical",
        "desc": "OTEV gives a riddle about a past competition, and players race back with the matching record. The last to return each round is eliminated."
      }
    },
    "6": {
      "hoh": {
        "name": "Perfect Shot",
        "type": "physical",
        "desc": "Players roll a red ball for a score. The highest score wins."
      },
      "pov": {
        "name": "Ready, Set, Woah!",
        "type": "physical",
        "desc": "Players hold down buttons until \"go\" appears, then race to hit one of the remaining buttons. The last to hit one is eliminated."
      }
    },
    "7": {
      "hoh": {
        "name": "Harsh Hashtags",
        "type": "endurance",
        "desc": "Players balance on spinning discs. Falling off eliminates you; it lasted nearly two hours."
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "mental",
        "desc": "Players hide Veto cards, then search for each other's. The best hider, whose card is found last, wins."
      }
    },
    "7de": {
      "hoh": {
        "name": "Statcathlon",
        "type": "mental",
        "desc": "Players decide whether real numbers are more or less than the numbers given. A wrong answer eliminates you."
      },
      "pov": {
        "name": "Veto Time",
        "type": "physical",
        "desc": "Players find three clocks in a ball pit, bring them back and hit the button. The fastest wins."
      }
    },
    "8": {
      "hoh": {
        "name": "Hollywood Squirrels",
        "type": "mental",
        "desc": "Players face off one on one in buzz-in matches played on a squirrel-themed grid."
      },
      "pov": {
        "name": "Zingbot For President",
        "type": "physical",
        "desc": "Players toss bean bags at a map to win \"votes\". The fewest votes each round is eliminated."
      }
    },
    "9": {
      "hoh": {
        "name": "Black Box",
        "type": "endurance",
        "desc": "Players search a black box for discs while holding down a button. The most discs after two hours wins.",
        "type2": "physical"
      },
      "pov": {
        "name": "BB Storm Watch",
        "type": "mental",
        "type2": "endurance",
        "desc": "Standing in a simulated storm, players fill in blanks with the names of evicted houseguests. The most blanks filled wins."
      }
    },
    "11": {
      "hoh": {
        "name": "Poached Eggs",
        "type": "physical",
        "desc": "Players roll eggs down a ramp to knock down the letters H-O-H. The first to knock them all down wins."
      },
      "pov": {
        "name": "Take A Crack At Being Mac",
        "type": "mental",
        "type2": "physical",
        "desc": "Each player escapes three rooms on their own. The fastest escape wins."
      }
    },
    "12": {
      "hoh": {
        "name": "BB Slide in Theatre",
        "type": "physical",
        "desc": "Players push butter down slippery lanes into bowls. The first to fill the big bowl and grab the ball wins."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Players look over a wall of sixteen comic covers, then recreate it. The fastest accurate copy wins.",
        "type2": "physical"
      }
    },
    "F4": {
      "hoh": {
        "name": "What The Bleep?",
        "type": "mental",
        "desc": "Players judge whether Julie's guesses for the bleeped-out words are true or false. The most correct after seven questions wins."
      },
      "pov": {
        "name": "Cover Your Bases",
        "type": "mental",
        "desc": "Players show the right day for each event on their bases. Three strikes eliminate you."
      }
    },
    "10": {
      "hoh": {
        "name": "Welcome to Loch Mess",
        "type": "endurance",
        "desc": "Played alongside the jury re-entry: players balance on a platform against a wall, and the last houseguest standing becomes Head of Household."
      },
      "pov": {
        "name": "Santa's Little Counters",
        "type": "mental",
        "desc": "Players count items on display and choose each round to stay in or fold. The first to collect three candy canes wins."
      }
    },
    "12de": {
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
        "name": "Hang In There Kitty",
        "type": "endurance",
        "desc": "The final three follow a laser to one of three endurance stations and have 15 seconds to climb on. Falling off, or failing to get on in time, knocks you out."
      },
      {
        "name": "Snapshot",
        "type": "mental",
        "desc": "The two players who lost Part 1 read a clue, put three houseguests in a roller-coaster car, push it down the track and snap a photo with them in frame.",
        "type2": "physical"
      },
      {
        "name": "The Scales Of Just Us",
        "type": "mental",
        "desc": "The finalists guess how the jurors completed statements. The most points after eight questions wins the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Big Brother 18",
      "sidebar": "The Twist",
      "text": "Twelve new houseguests and four returning players are split into four teams, each with one returnee. On Night 1, before any Head of Household is crowned, the teams compete for immunity and one houseguest is evicted in Hit The Road. This summer, evicted houseguests will also get a chance to battle their way back into the game."
    }
  ],

  social: {}
});
