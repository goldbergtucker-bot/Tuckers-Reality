"""Rebuilds the season-specific part of the BB13-BB17 configs (keeps each file's cast block).
Run: python3 tools/build_batch2.py"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from build_batch1 import build, c

HAVE_NOTS = {"weekly": {"compName": "Have-Not Competition", "label": "Have-Not",
                        "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on uncomfortable beds,",
                        "sidebar": "Have-Nots", "title": "Have-Nots", "count": 3, "untilFinal": 6,
                        "desc": "The houseguests compete for food. The losers become Have-Nots for the week."}}
HOH_PICKS = {"weekly": {"method": "hohPicks", "count": 4, "label": "Have-Not", "sidebar": "Have-Nots", "title": "Have-Nots", "untilFinal": 6,
                        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week."}}
S = {}

# ---------------------------------------------------------------- BB13
S[13] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [7]},
    special={
        "duos": {"weeks": 3, "keyUntil": 10, "title": "Dynamic Duos", "sidebar": "Dynamic Duos",
                 "pairs": [["Dick Donato", "Daniele Donato"], ["Jeff Schroeder", "Jordan Lloyd"], ["Brendon Villegas", "Rachel Reilly"],
                           ["Keith Henderson", "Porsche Briggs"], ["Cassi Colvin", "Shelly Moore"], ["Adam Poch", "Dominic Briones"],
                           ["Kalia Booker", "Lawon Exum"]],
                 "text": "Three duos from past seasons are back, and every new houseguest has been paired with a partner. If your partner wins HoH, you're safe, and the HoH nominates a whole duo. When one half of a duo is evicted, the other gets the Golden Key: safe until the final ten, but unable to play for HoH or the Veto."},
        "returnTwist": {"week": 6, "method": "americaComp", "title": "Return Competition", "compSidebar": "Return Competition", "sidebar": "Returning Houseguest",
                        "comp": c("That's How We Roll", "physical", "Two evicted houseguests race to collect a full set of 14 colored balls. The first to finish returns to the house."),
                        "text": "America voted for one evicted houseguest to battle the most recent evictee for a spot back in the house."},
        "pandora": {"8": {"kind": "duoWeek", "text": "{hoh} opens Pandora's Box and wins $5,000 for themselves and a houseguest of their choice, who becomes their partner. The box also brings back the duos for one week.", "houseCost": 0.04}},
        "haveNots": HAVE_NOTS},
    weeks={
        "1": {"hoh": c("Going Bananas", "endurance", "Houseguests hold on to a giant banana while being sprayed with chocolate and whipped cream. The last one holding on wins."),
              "pov": c("Faster Than a Speeding Veto", "physical", "One partner is lifted on a zipline while the other solves a puzzle.")},
        "2": {"hoh": c("The Big Brother Open", "physical", "Houseguests putt for a hole-in-one. The closest shot wins."),
              "pov": c("Big Brother Candystore", "physical", "Houseguests chew gum and shape a Veto symbol on a balance beam.")},
        "3": {"hoh": c("Big Brother Online", "mental", "Answer questions about how viewers responded online. A wrong answer knocks you out."),
              "pov": c("Hot Legs", "mental", "Houseguests pull letters out of a giant leg to spell the longest word.")},
        "4": {"hoh": c("Big Brother Slalom", "endurance", "Houseguests stand on skis that slide from side to side. The last one standing wins."),
              "pov": c("Time's Up", "mental", "Houseguests guess how long a task will take, then try to finish it in that time.")},
        "5": {"hoh": c("Check Mate", "mental", "Head-to-head questions about the evicted houseguests."),
              "pov": c("Big Brother Odyssey", "physical", "Houseguests roll a ball back and forth along a track. The first to 300 points wins.")},
        "6": {"hoh": c("Count on America", "mental", ""),
              "pov": c("Big Brother Cornhole", "physical", "")},
        "7": {"hoh": c("All Washed Up", "physical", "Houseguests carry liquid detergent across a slippery yard to free a ping-pong ball.")},
        "7de": {"hoh": c("Before or After", "mental", "Did one event happen before or after another?"),
                "pov": c("Clowning Around", "mental", "")},
        "8": {"hoh": c("Snake-Eyes", "luck", "")},
        "9": {"hoh": c("Rollin' in the Dough", "physical", "")},
        "F4": {"hoh": c("Big Brother Fortune Teller", "mental", ""),
               "pov": c("Big Brother Jukebox", "mental", "")}
    },
    finalHoh=[
        c("Big Brother Mixer", "endurance", "The final three hang on inside a giant mixer. The last one holding on wins Part 1."),
        c("Final HoH Part 2", "physical", "The two players who lost Part 1 face off in an underwater challenge."),
        c("Jury Statements", "mental", "The finalists guess how the jury members finished statements about them. The winner becomes the Final Head of Household.")
    ])

# ---------------------------------------------------------------- BB14
S[14] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [6, 8]},
    special={
        "coaches": {"resetWeek": 4, "title": "The Coaches", "sidebar": "The Coaches",
                    "list": [{"coach": "Britney Haynes", "players": ["Shane Meaney", "Willie Hantz", "JoJo Spatafora"]},
                             {"coach": "Mike Malin", "players": ["Frank Eudy", "Ian Terry", "Jenn Arroyo"]},
                             {"coach": "Janelle Pierzina", "players": ["Wil Heuser", "Ashley Iocco", "Joe Arvin"]},
                             {"coach": "Dan Gheesling", "players": ["Kara Monaco", "Danielle Murphree", "Jodi Rollins"]}],
                    "text": "Four former houseguests are back as coaches, each mentoring a team of three new players. Coaches can't win the game, but a coach whose player wins takes home $100,000. Each week the coaches compete, and the winner can give one of their players immunity.",
                    "comp": c("Coaches' Competition", "mental", "The coaches compete each week. The winner can give immunity to one of their players."),
                    "resetSidebar": "The Reset", "resetTitle": "The Reset",
                    "resetText": "Game reset! America has voted to let the coaches play. The coaches join the game as regular houseguests, and the teams are no more."},
        "pandora": {"F8": {"kind": "goldenBall", "text": "{hoh} opens Pandora's Box and wins cubes of cash, but is locked in the box for an hour. Quarters rain on the house for a crane game hiding the Golden Ball of Veto.", "houseCost": 0.03},
                    "F7": {"text": "{hoh} opens Pandora's Box and gets presents, a hammock and $1,000.", "houseCost": 0.03},
                    "F5": {"text": "{hoh} opens Pandora's Box and gets video messages from home.", "houseCost": 0.02}},
        "haveNots": HAVE_NOTS},
    weeks={
        "1": {"hoh": c("First HoH", "physical", "Houseguests jump across moving mattresses to grab life-sized teddy bears."),
              "pov": c("Loose Change", "mental", "")},
        "2": {"hoh": c("Big Brother Break-In", "mental", "A burglar-themed quiz. A wrong answer knocks you out."),
              "pov": c("Memory Chip", "mental", "")},
        "3": {"hoh": c("On Thin Ice", "physical", "Houseguests shoot balls into scoring slots on an ice rink."),
              "pov": c("The Juggler", "physical", "")},
        "4": {"hoh": c("Walk the Plank", "endurance", "Houseguests hold on to a bar while standing on a plank. The last one holding on wins."),
              "pov": c("Field of Veto", "physical", "")},
        "5": {"hoh": c("Battle of the Bands", "mental", ""),
              "pov": c("Birth of Zingbot", "mental", "")},
        "6": {"hoh": c("Swamped", "physical", "Houseguests race to fill a jug."),
              "pov": c("The Candy Counter", "mental", "")},
        "6de": {"hoh": c("Before or After", "mental", "Did one event happen before or after another?"),
                "pov": c("Somewhere Over the Veto", "mental", "")},
        "7": {"pov": c("Draw Something", "mental", "")},
        "8": {"hoh": c("Soak Up the Sun", "endurance", "Houseguests hold on to a rope in an endurance challenge."),
              "pov": c("OTEV", "mental", "")},
        "8de": {"hoh": c("Make Your Case", "mental", ""),
                "pov": c("Swimming with Sharks", "physical", "")},
        "9": {"hoh": c("Memory Lane", "mental", "")},
        "F4": {"hoh": c("Photographic Memory", "mental", ""),
               "pov": c("Atomic Veto", "mental", "")}
    },
    finalHoh=[
        c("Hook, Line, and Sinker", "endurance", ""),
        c("Climb Time", "physical", ""),
        c("Jury Statements", "mental", "The finalists guess how the jury members finished statements about them. The winner becomes the Final Head of Household.")
    ])

# ---------------------------------------------------------------- BB15
S[15] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [6, 10]},
    special={
        "mvp": {"weeks": {"1": "houseguest", "2": "houseguest", "3": "houseguest", "4": "america", "5": "america", "6": "america"}},
        "returnTwist": {"week": 9, "method": "comp", "pool": "jurors", "first": 4, "title": "Jury Re-Entry", "compSidebar": "Jury Re-Entry", "sidebar": "Returning Juror",
                        "comp": c("Jury Re-Entry Competition", "endurance", "The first four jurors face off in an endurance competition. The winner re-enters the game."),
                        "text": "For the first time, evicted jurors get a chance to return. The first four members of the jury face off in an endurance competition."},
        "haveNots": HAVE_NOTS},
    weeks={
        "1": {"hoh": c("Popsicle Factory", "endurance", "Houseguests hold on to a giant popsicle while being sprayed with colored water."),
              "pov": c("Honey Pool Spelling", "mental", "Houseguests fish blueberries out of a honey pool to spell words.")},
        "2": {"hoh": c("BBQ Relay", "physical", "Partners race to move barbecue sauce across the yard."),
              "pov": c("In the Balance", "physical", "")},
        "3": {"hoh": c("Overnight Delivery", "mental", "A true-or-false quiz about packages delivered overnight."),
              "pov": c("Keeping Up with the Joneses", "physical", "Houseguests bounce on trampolines to recreate an art gallery.")},
        "4": {"hoh": c("Big Brother Royalty", "mental", "Guess how an online poll described each houseguest."),
              "pov": c("Big Brother Election", "physical", "Houseguests dig through mud for votes, with punishments along the way.")},
        "5": {"hoh": c("Roulette Me Win", "luck", "Houseguests roll a ball onto a roulette wheel."),
              "pov": c("Back In Time", "mental", "Houseguests solve a dinosaur egg puzzle.")},
        "6": {"hoh": c("Bull in a China Shop", "endurance", "Houseguests walk a rolling tube while holding a china bull."),
              "pov": c("Frog Darts", "physical", "")},
        "6de": {"hoh": c("Summer School", "mental", "Is the answer more or less than the number Julie gives?"),
                "pov": c("Nailed It", "physical", "Houseguests fit nails into slots as fast as they can.")},
        "7": {"hoh": c("Cherry on Top", "physical", "A bracket: roll a ball down a banana split onto a sundae."),
              "pov": c("BBB Movie", "mental", "Questions about movie tickets.")},
        "8": {"hoh": c("Way Off Broadway", "mental", ""),
              "pov": c("Black Box", "mental", "Houseguests search a pitch-black box for a key.")},
        "9": {"hoh": c("Off the Wall", "physical", "The first houseguest to catch ten balls becomes Head of Household.")},
        "10": {"hoh": c("Big Hopportunity", "physical", "Houseguests carry eggs through a maze.")},
        "F4": {"hoh": c("Before or After", "mental", "Did one event happen before or after another?"),
               "pov": c("Web of (F)Lies", "mental", "")}
    },
    finalHoh=[
        c("The Great E-skate", "endurance", ""),
        c("Crab Grab", "physical", ""),
        c("Jury Statements", "mental", "The finalists guess how the jury members finished statements about them. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "The MVP", "sidebar": "The Twist",
         "text": "This season, America chooses an MVP each week, who secretly names a third nominee. From Week 4, America nominates the third houseguest directly."},
        {"week": 7, "after": "start", "title": "MVP Is Over", "sidebar": "The Twist",
         "text": "The MVP twist is over. From now on, only the Head of Household nominates."}
    ])

# ---------------------------------------------------------------- BB16
BOTB16 = {
    "1": ("The Pouring 20s", "physical"), "2": ("We Did What?!", "mental"), "3": ("Abraca-BOB-ra", "mental"),
    "4": ("Knight Moves", "mental"), "5": ("Wedding Cake Take", "physical"), "6": ("Domino Effect", "physical"),
    "7": ("Moving the Chain", "physical"), "8": ("Big Black Box", "mental")}
W16 = {
    "1": {"hoh": c("Go Fly a Kite", "endurance", ""),
          "pov": c("Miami Lice", "mental", "A spelling Veto.")},
    "2": {"hoh": c("BB Rager", "physical", ""), "pov": c("Big Brother Galaxy", "physical", "")},
    "3": {"hoh": c("Underwater Polo", "physical", ""), "pov": c("Tumblin' Dice", "luck", "")},
    "4": {"hoh": c("Deviled Eggs", "physical", ""), "pov": c("BB Cup", "physical", "")},
    "5": {"hoh": c("Country Hits", "mental", "")},
    "6": {"hoh": c("Getting Loopy", "physical", ""), "pov": c("BB Comics", "mental", "")},
    "6de": {"hoh": c("Mathcathlon", "mental", ""), "pov": c("Best of Duck", "physical", "")},
    "7": {"hoh": c("BB Tourn-eye-ment", "physical", ""), "pov": c("OTEV the Pissed-Off Penguin", "mental", "")},
    "8": {"hoh": c("Dead of Household", "mental", ""), "pov": c("Zingbot Reboot", "mental", "")},
    "9": {"hoh": c("Punching for Days", "mental", ""), "pov": c("BBB Scorpion", "mental", "")},
    "10": {"hoh": c("Sloppy the Snowman", "physical", ""), "pov": c("BB Blast Inc", "mental", "")},
    "11": {"hoh": c("Seed Saw", "physical", ""), "pov": c("BB Freakshow", "mental", "")},
    "F4": {"hoh": c("Foggy Memory", "mental", ""), "pov": c("Stalking the Veto", "mental", "")}
}
for k, (name, t) in BOTB16.items():
    W16.setdefault(k, {})["botb"] = c(name, t, "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them.")
S[16] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [6, 10]},
    special={
        "botb": {"weeks": 8},
        "teamAmerica": {"names": ["Donny Thompson", "Derrick Levasseur", "Frankie Grande"], "weeks": 8, "prize": "$5,000",
                        "text": "America has chosen a secret team: Team America. Each week they work together on a task from America, and every completed task pays each member $5,000."},
        "returnTwist": {"week": 9, "method": "comp", "pool": "jurors", "first": 4, "title": "Battle Back", "compSidebar": "Battle Back", "sidebar": "Returning Juror",
                        "comp": c("Comeback Fight", "physical", "The first four jurors battle for one spot back in the house."),
                        "text": "The first four jurors fight for a chance to get back into the game."},
        "haveNots": HOH_PICKS},
    weeks=W16,
    finalHoh=[
        c("Fly High or Bye-Bye", "endurance", "The final three hold on to hang gliders hanging from a ledge. The last one holding on wins Part 1."),
        c("BBgypt", "physical", "The two players who lost Part 1 scale a pyramid wall to find the evicted houseguests' names and place the nominees by week."),
        c("The Scales of Just-Us", "mental", "The finalists answer questions about how the jurors completed statements. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Two Heads of Household", "sidebar": "The Twist",
         "text": "Two Heads of Household each nominate two houseguests. The four nominees compete in pairs in the Battle of the Block, and the winning pair is safe and dethrones the HoH who nominated them."},
        {"week": 9, "after": "start", "title": "Battle of the Block Is Over", "sidebar": "The Twist",
         "text": "There is now only one Head of Household each week, and no more Battle of the Block."}
    ])

# ---------------------------------------------------------------- BB17
BOTB17 = {"1": ("Battle of the Block", "physical"), "2": ("Battle of the Block", "physical"), "3": ("Foam Maze", "physical"),
          "4": ("Grunge BoB", "physical"), "5": ("Splashy Headlines", "mental")}
W17 = {
    "1": {"hoh": c("Flying Tomatoes", "physical", "")},
    "2": {"hoh": c("Ginger Fever", "physical", ""), "pov": c("High Maintenance", "physical", "")},
    "3": {"hoh": c("Gronk Pong", "physical", ""), "pov": c("Gronk and Roll", "physical", "")},
    "4": {"hoh": c("Bustin' Moves", "physical", ""), "pov": c("Saved by the Smell", "mental", "")},
    "5": {"hoh": c("Pop Till You Drop", "endurance", ""), "pov": c("Get Nutty", "physical", "")},
    "6": {"hoh": c("On the Edge", "endurance", ""), "pov": c("Game of Throws", "physical", "")},
    "7": {"hoh": c("Midway Mayhem", "physical", ""), "pov": c("BB Comics", "mental", "")},
    "7de": {"hoh": c("Getting Loopy", "physical", ""), "pov": c("Slippery Slope", "physical", "")},
    "8": {"hoh": c("Mixed Emojis", "mental", ""), "pov": c("OTEV the Rockin' Roll", "mental", "")},
    "9": {"hoh": c("Ready, Set, Whoa", "physical", ""), "pov": c("Newly Zingle", "mental", "")},
    "10": {"hoh": c("Dizzyland", "physical", ""), "pov": c("Hide and Go Veto", "luck", "")},
    "10de": {"hoh": c("BB Road Trip", "mental", ""), "pov": c("Boomerang", "physical", "")},
    "11": {"hoh": c("Starting Lineup", "mental", ""), "pov": c("Bowlerina", "physical", "")},
    "12": {"hoh": c("Under the Rainbow", "physical", ""), "pov": c("Life in Pieces", "mental", "")},
    "F4": {"hoh": c("What the Bleep?!", "mental", ""), "pov": c("Martial Smarts", "mental", "")}
}
for k, (name, t) in BOTB17.items():
    W17.setdefault(k, {})["botb"] = c(name, t, "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them.")
S[17] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [7, 10]},
    special={
        "botb": {"weeks": 5},
        "lateEntry": {"name": "Julia Nolan", "partner": "Liz Nolan", "week": 6, "title": "The Twin Twist", "sidebar": "The Twin Twist",
                      "text": "The twin twist is revealed! Liz and Julia have been secretly switching places as one houseguest. They lasted five evictions, so from now on both twins play as individuals.",
                      "failText": "Because Liz was evicted before the twins could be revealed, her twin {name} is out of the game too.", "failNote": "Twin Twist"},
        "returnTwist": {"week": 10, "method": "comp", "pool": "jurors", "title": "Battle to Return", "compSidebar": "Battle to Return", "sidebar": "Returning Juror",
                        "comp": c("Battle to Return", "physical", "The jurors battle for one spot back in the house."),
                        "text": "The jurors battle for a chance to get back into the game."},
        "haveNots": HOH_PICKS},
    weeks=W17,
    finalHoh=[
        c("How 'Bout Them Apples?", "endurance", "The final three hold on through a chocolate-dunked apple endurance challenge. The last one holding on wins Part 1."),
        c("Colossal Crossword", "physical", "The two players who lost Part 1 climb a wall, collect letters and complete the crossword."),
        c("Scales of Just-Us", "mental", "The finalists answer questions about how the jurors completed statements. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Battle of the Block", "sidebar": "The Twist",
         "text": "Two Heads of Household each nominate two houseguests. The four nominees compete in pairs, and the winning pair is safe and dethrones the HoH who nominated them."},
        {"week": 1, "after": "start", "title": "BB Takeover", "sidebar": "BB Takeover",
         "text": "BB Takeover: for the first few weeks, a special guest takes over the house each week and adds a new twist."},
        {"week": 6, "after": "start", "title": "One Head of Household", "sidebar": "The Twist",
         "text": "The Battle of the Block is over. From now on there is one Head of Household each week."}
    ])

if __name__ == '__main__':
    for n, spec in S.items():
        build(n, spec)
    print('built', sorted(S))
