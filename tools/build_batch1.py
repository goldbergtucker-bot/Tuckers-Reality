"""Rebuilds the season-specific part of the BB2-BB12 configs (keeps each file's cast block).
Run: python3 tools/build_batch1.py"""
import json, re, os

ROOT = os.path.join(os.path.dirname(__file__), '..', 'data', 'big-brother')

def c(name, type_, desc):
    return {"name": name, "type": type_, "desc": desc}

def js(v, ind=2):
    return json.dumps(v, indent=2, ensure_ascii=False).replace('\n', '\n' + ' ' * ind)

S = {}

PBJ = {"weekly": {"compName": "Food Competition", "label": "PB&J", "punishment": "on peanut butter and jelly",
                  "sidebar": "Food Competition", "title": "Food Competition", "count": 3, "untilFinal": 6,
                  "desc": "The houseguests play for their groceries. The losers eat only peanut butter and jelly for the week."}}
SLOP = {"weekly": {"compName": "Food Competition", "label": "Slop", "punishment": "on slop", "sidebar": "Food Competition",
                   "title": "Food Competition", "count": 3, "untilFinal": 6,
                   "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week."}}

# ---------------------------------------------------------------- BB2
S[2] = dict(
    prize="$500,000",
    format={"jurySize": 9, "finalHohParts": 3, "veto": False},
    special={"juryVoid": True,
             "haveNots": {"weekly": {"compName": "Food Competition", "label": "PB&J", "punishment": "on peanut butter and jelly",
                                     "sidebar": "Food Competition", "title": "Food Competition", "count": 3, "untilFinal": 6,
                                     "desc": "The houseguests play for their groceries. The losers eat only peanut butter and jelly for the week."}}},
    weeks={
        "1": {"hoh": c("Wheel of First Impressions", "luck", "A spin of the wheel matches two houseguests to a description, and the rest of the house votes on which one fits it. Each round, the houseguest with the fewest votes is out, until the last one standing wins.")},
        "2": {"hoh": c("To the Mat", "mental", "Blindfolded houseguests answer questions about their housemates by stepping off their mat. Wrong answers are eliminated.")},
        "3": {"hoh": c("By the Numbers", "mental", "Houseguests answer questions with a number by raising paddles. The closest answers survive each round.")},
        "4": {"hoh": c("Higher or Lower", "mental", "Houseguests stand on a staircase and step up or down to guess whether the answer to each question is higher or lower.")},
        "5": {"hoh": c("Face the Facts", "mental", "Houseguests answer questions by turning a cube printed with their housemates' faces.")},
        "6": {"hoh": c("Pushing It to the Limit", "physical", "Houseguests slide keys down a long board, trying to stop them on the markers for each room of the house.")},
        "7": {"hoh": c("Big Brother Road Trip", "mental", "A quiz played with remote-control cars, followed by an obstacle course for the survivors.")},
        "F4": {"hoh": c("Strange Bedfellows", "endurance", "The final four lie on a waterbed holding a key. The last houseguest still holding on becomes Head of Household.")}
    },
    finalHoh=[
        c("Final HoH Round 1", "mental", "The final three hear an adjective and say which housemate it describes. Correct answers score points."),
        c("Final HoH Round 2", "physical", "A timed obstacle course of household chores, scored on how many tasks each player finishes."),
        c("Final HoH Round 3", "mental", "Questions about the experiences of the evicted houseguests. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "A New Format", "sidebar": "The Twist",
         "text": "For the first time, the houseguests run the game. Each week a Head of Household nominates two houseguests, and the rest of the house votes one of them out. The outgoing HoH can't win the next HoH competition, and there is no Power of Veto this season."},
        {"week": 1, "after": "start", "title": "The Jury", "sidebar": "The Jury",
         "text": "Nine evicted houseguests come back to vote for the winner (on the real show, the tenth non-finalist was expelled and never voted). Before the jury votes, each finalist can void the vote of one juror."}
    ])

# ---------------------------------------------------------------- BB3
S[3] = dict(
    prize="$500,000",
    format={"jurySize": 10, "finalHohParts": 3, "vetoSelf": False, "vetoPlayers": 99},
    special={"haveNots": PBJ, "returnTwist": {"week": 6, "first": 4, "method": "compVote", "title": "Return Competition", "compSidebar": "Return Competition",
                             "comp": c("Back in the Game", "physical", "The first four evicted houseguests compete for a chance to re-enter the house."),
                             "text": "The first four evicted houseguests battle in competitions for a chance to re-enter. The last two standing face a house vote to decide who comes back."}},
    weeks={
        "1": {"hoh": c("Wheel of First Impressions", "luck", "Houseguests pick which of two housemates fits a description, then a spin of the wheel knocks players out."),
              "pov": c("Saving Face", "physical", "Houseguests throw balls at cutouts of their housemates' faces.")},
        "2": {"hoh": c("In the House", "mental", "Houseguests match items to the rooms of the house."),
              "pov": c("An Offer You Can't Refuse", "luck", "Houseguests trade sealed boxes, hoping to end up holding the Veto.")},
        "3": {"hoh": c("One Step Beyond", "mental", "A blindfolded true-or-false quiz. Wrong answers are eliminated."),
              "pov": c("Pool Sharks", "physical", "Houseguests knock balls printed with their housemates' faces into a pool.")},
        "4": {"hoh": c("Face Off", "mental", "An elimination quiz about the house. A wrong answer knocks you out."),
              "pov": c("Turnover", "mental", "Houseguests step from square to square until they have no legal move left.")},
        "5": {"hoh": c("Gutter Ball", "physical", "Houseguests roll a ball down a long runway, trying to stop it as close to the end as possible."),
              "pov": c("Clockwork", "mental", "Houseguests put snapshots of the season's events in the right order.")},
        "6": {"pov": c("Slippery Proposition", "physical", "Houseguests slide on their stomachs down a slick track, trying to stop closest to the line.")},
        "7": {"hoh": c("Who Said It?", "mental", "Houseguests match quotes to the evicted houseguests who said them."),
              "pov": c("Gnome Drop", "mental", "Correct answers let houseguests cut the ropes holding their rivals' gnomes.")},
        "8": {"hoh": c("Evicted Statements", "mental", "A true-or-false quiz about what the evicted houseguests said on their way out."),
              "pov": c("Big Brother Charm School", "physical", "Houseguests race through an obstacle course while balancing the Veto.")},
        "9": {"hoh": c("Freeze Frame", "mental", "Houseguests watch clips from the season and predict what happens next."),
              "pov": c("Laser Labyrinth", "physical", "The first Golden Power of Veto. Houseguests cross a maze of lasers while stepping on the faces of evicted houseguests. This Veto can be used on its holder.", ) | {"golden": True}},
        "10": {"hoh": c("...And Then There Were Four", "mental", "The final four guess numbers about each other. The closest answer wins."),
               "pov": False}
    },
    finalHoh=[
        c("HoH Lifeboat", "endurance", "The final three hold on to a key while sitting in a lifeboat in the pool. The last one holding on wins Part 1."),
        c("Household Chores", "physical", "The two players who lost Part 1 race through a set of household chores."),
        c("Jury Statements", "mental", "The finalists predict how the evicted houseguests answered questions about them. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "The Power of Veto", "sidebar": "The Twist",
         "text": "New this season: the Power of Veto. Its winner can remove one nominee from the block, and the HoH must name a replacement. For now, a nominee who wins the Veto can't use it on themselves."},
        {"week": 9, "after": "start", "title": "The Golden Power of Veto", "sidebar": "The Twist",
         "text": "From now on, the Veto is the Golden Power of Veto, and its holder can use it on themselves."},
        {"week": 10, "after": "start", "title": "No Veto", "sidebar": "The Twist",
         "text": "There is no Power of Veto at the final four. The Head of Household's nominations are final."}
    ])

# ---------------------------------------------------------------- BB4
S[4] = dict(
    prize="$500,000",
    format={"jurySize": 7, "finalHohParts": 3, "vetoPlayers": 99, "vetoFirst": [7, 8], "diamondVeto": ["F4"]},
    special={"haveNots": PBJ},
    weeks={
        "1": {"hoh": c("Who's Ya Chum?", "endurance", "Houseguests compete in pairs in an endurance challenge."),
              "pov": c("Feeling Knotty", "physical", "Houseguests race to untie a tangle of knots.")},
        "2": {"hoh": c("Majority Rules", "mental", "Houseguests predict how the majority of the house will answer. Anyone in the minority is out."),
              "pov": c("Duck Ball", "physical", "Houseguests try to land balls in a target of rubber ducks.")},
        "3": {"hoh": c("Everything in Threes", "mental", "Houseguests answer questions three at a time."),
              "pov": c("Niagara Balls", "physical", "Houseguests collect balls from a stream of falling water.")},
        "4": {"hoh": c("Around the Water Cooler", "physical", "Houseguests stack cans into a tube against a one-minute clock."),
              "pov": c("Snake in the Grass", "luck", "Houseguests search the backyard for hidden snakes.")},
        "5": {"hoh": c("Who Said It?", "mental", "Houseguests guess which evicted houseguest made each statement."),
              "pov": c("Quoridor", "mental", "A strategy board game: race your pawn across the board while blocking your opponents with walls.")},
        "6": {"hoh": c("Steel Cage Match", "endurance", "Houseguests stay inside a cage. Leaving it means elimination."),
              "pov": c("Video Veto", "mental", "Houseguests answer questions about video clips.")},
        "7": {"hoh": c("Black HoHle", "mental", "A quiz played in the dark."),
              "pov": c("An Offer You Must Refuse", "luck", "Houseguests turn down prizes for a shot at the Veto. Choices along the way can put the whole house on peanut butter and jelly.")},
        "8": {"hoh": c("Disappearing Act", "mental", "One houseguest leaves the house, and the rest must work out where they went."),
              "pov": c("Where's Jun?", "mental", "Houseguests answer questions about a housemate's trip out of the house.")},
        "F4": {"hoh": c("Dearly Departed", "mental", "Questions about the evicted houseguests."),
               "pov": c("Diamond Power of Veto", "mental", "The final Power of Veto of the season.")}
    },
    finalHoh=[
        c("On the House", "endurance", "The final three hold on to their keys on the roof of the house. The last one holding on wins Part 1."),
        c("Unexpected Relations", "mental", "The two players who lost Part 1 place the right faces on the X's that mark events in the house."),
        c("Exact Match", "mental", "The finalists predict how the exes answered yes-or-no questions. The most correct answers wins the Final Head of Household.")
    ],
    social={"relationships": {"Jun Song|Jee Choe": -1, "Alison Irwin|Justin Giovinco": -1, "Erika Landin|Robert Roman": -1,
                              "David Lane|Michelle Maradie": -1, "Amanda Craig|Scott Weintraub": -1}},
    twists=[
        {"week": 1, "after": "start", "title": "The X-Factor", "sidebar": "The Twist",
         "text": "The X-Factor: five of the houseguests are about to come face to face with an ex. Jun and Jee, Alison and Justin, Erika and Robert, David and Michelle, and Amanda and Scott all have history."},
        {"week": 7, "after": "start", "title": "Veto Before Nominations", "sidebar": "The Twist",
         "text": "For the first time, the Power of Veto competition is held before the nomination ceremony. This happens again in Week 8, so the Head of Household knows who holds the Veto before naming nominees."}
    ])

# ---------------------------------------------------------------- BB5
S[5] = dict(
    prize="$500,000",
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [9], "vetoDraw": "choose"},
    special={"haveNots": PBJ, "lateEntry": {"name": "Natalie Carroll", "partner": "Adria Klein", "week": 5, "title": "Project DNA: The Twins", "sidebar": "The Twin Twist",
                           "text": "The twin twist is revealed! Adria and Natalie have been secretly switching places as one houseguest. They made it to the reveal, so from now on both twins play as individuals.",
                           "failText": "Because Adria was evicted before the twins could be revealed, her twin {name} is out of the game too.", "failNote": "Twin Twist"}},
    weeks={
        "1": {"hoh": c("Treadmills of Terror", "endurance", "Houseguests answer questions while walking on treadmills. A wrong answer knocks you out."),
              "pov": c("Flaringo Toss", "physical", "A head-to-head ring-toss duel on plastic flamingos.")},
        "2": {"hoh": c("Majority Rules", "mental", "Answer with the majority of the house or be eliminated."),
              "pov": c("Snag the Veto", "physical", "Houseguests untangle a long rope to pull out the Veto.")},
        "3": {"hoh": c("High/Low", "mental", "Houseguests step up or down a staircase depending on whether the answer is higher or lower."),
              "pov": c("Bluff Me a Veto", "mental", "Houseguests bet on whether their opponents are telling the truth about questionnaire answers.")},
        "4": {"hoh": c("I Have a Secret", "endurance", "Houseguests hold a finger on a button for as long as they can. This one lasted nearly nine hours."),
              "pov": c("This Little Piggy", "luck", "Houseguests drop chips into piggy banks, trying to get closest to 20 without going over.")},
        "5": {"hoh": c("Home Is Where the Answer Is", "mental", "True-or-false questions about the house. The last houseguest standing wins."),
              "pov": c("Pop Goes the Veto", "physical", "Houseguests throw darts at balloons with their opponents' faces. Lose all your balloons and you're out.")},
        "6": {"hoh": c("The Puck Stops Here", "physical", "Shuffleboard: slide your puck closest to the blue spot."),
              "pov": c("A Very Veto Christmas", "luck", "Houseguests trade wrapped gifts worth Veto points. The highest total wins.")},
        "7": {"hoh": c("Who Said It?", "mental", "Houseguests identify which evicted houseguest made each statement. The last one standing wins."),
              "pov": c("Mug Shot", "mental", "Houseguests identify the three faces blended into each of six pictures.")},
        "8": {"hoh": c("Putting for Power", "physical", "A round of mini golf, then the most putts sunk in 60 seconds."),
              "pov": c("Ice Ice Veto", "physical", "Houseguests free a medallion from a block of ice.")},
        "9": {"hoh": c("Chemical Reaction", "mental", "Houseguests answer questions by pouring chemicals. A correct answer turns blue."),
              "pov": c("Bounced", "physical", "The fastest to bounce balls into a hoop wins.")},
        "9de": {"hoh": c("Ready, Set, Gone", "mental", "Houseguests answer questions about items that have gone missing from the house."),
                "pov": c("Caged", "mental", "Houseguests build a device to unlock their cage.")},
        "10": {"hoh": c("Before or After", "mental", "Did one event happen before or after another? Wrong answers are eliminated."),
               "pov": c("Socket to Me", "mental", "Houseguests link the season's Power of Veto winners in order. The fastest time wins.")}
    },
    finalHoh=[
        c("Earthquake", "endurance", "The final three hold on to their keys on a shaking platform. The last one holding on wins Part 1."),
        c("Twisted Twosomes", "mental", "The two players who lost Part 1 face off in a puzzle about pairs of houseguests."),
        c("Encore Presentation", "mental", "The finalists answer questions about the jury members. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Project DNA", "sidebar": "The Twist",
         "text": "Project DNA: some of the houseguests are connected by blood. Cowboy and Nakomis are half-siblings who don't know it yet, and \"Adria\" is really twin sisters secretly taking turns in the house. If the twins last until Week 5, both can play as individuals."},
        {"week": 9, "after": "eviction", "title": "Double Eviction", "sidebar": "Fast Forward",
         "text": "Fast Forward! A whole week of competitions and a second eviction happen tonight."}
    ])

# ---------------------------------------------------------------- BB6
S[6] = dict(
    prize="$500,000",
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [7, 9], "vetoDraw": "choose"},
    special={"haveNots": PBJ, "returnTwist": {"week": 6, "first": 4, "exclude": ["Ashlea Evans"], "method": "america", "sidebar": "Returning Houseguest",
                             "text": "America has voted to bring one of the early evictees back into the game."}},
    weeks={
        "1": {"hoh": c("Surfboard Endurance", "endurance", "Houseguests balance on surfboards. The last one standing becomes the first Head of Household."),
              "pov": c("Rec-Tangled", "physical", "Houseguests work through a tangled course to reach the Veto.")},
        "2": {"hoh": c("Fast & Easy", "mental", "A fast-paced quiz."), "pov": c("High and Dry", "physical", "Houseguests try to stay high and dry.")},
        "3": {"hoh": c("Majority Rules", "mental", "Answer with the majority of the house or be eliminated."),
              "pov": c("Knight Moves", "mental", "Houseguests move across a giant board like chess knights.")},
        "4": {"hoh": c("Power Roller", "physical", "Houseguests roll a ball toward a target."), "pov": c("Couch Potato", "endurance", "Houseguests stay on the couch as long as they can.")},
        "5": {"hoh": c("Eliminator", "mental", "A quiz where correct answers let you eliminate your rivals."),
              "pov": c("A Lotta Pinata", "physical", "Houseguests bash pinatas to find what's inside.")},
        "6": {"hoh": c("Pressure Cooker", "endurance", "Houseguests keep their hand on a button. The last one holding on wins."),
              "pov": c("Coast for the Most", "physical", "Houseguests push a cart up a ramp and let it coast as far as they can.")},
        "7": {"hoh": c("Face the Facts", "mental", "A quiz about the faces of the season."), "pov": c("Goal For It", "physical", "A hockey-themed shootout.")},
        "7de": {"hoh": c("On the House", "mental", "A fast quiz about the house."), "pov": c("Get Your Pairings Straight", "mental", "Houseguests match pairs as fast as they can.")},
        "8": {"hoh": c("High/Low", "mental", "Houseguests guess whether each answer is higher or lower."),
              "pov": c("Playing Dirty", "physical", "Houseguests dig through mud for keys that open the safes.")},
        "9": {"hoh": c("Playing It Straight", "mental", "Houseguests answer questions about the season."), "pov": c("Roll Me a Veto", "luck", "A game of rolling dice.")},
        "9de": {"hoh": c("Magnetic Attraction", "mental", "A quiz played on a magnetic board."),
                "pov": c("Morph-O-Matic", "mental", "Houseguests work out which two houseguests' faces are blended into each picture.")},
        "10": {"hoh": c("Before or After", "mental", "Did one event happen before or after another?"),
               "pov": c("Missing Link", "mental", "The final four's Veto: link the missing pieces of the season.")}
    },
    finalHoh=[
        c("The Key to Being Safe", "endurance", "The final three balance on a giant combination dial while holding a key over their heads. Let go or step off and you're out."),
        c("Pad-Locked", "mental", "The two players who lost Part 1 work out a combination from past events and open an oversized lock."),
        c("Jury Statements", "mental", "The finalists guess how the evicted houseguests finished sentences about them. The winner becomes the Final Head of Household.")
    ],
    social={"relationships": {"April Lewis|Jennifer Vasquez": 4, "Ashlea Evans|Janelle Pierzina": 4, "Beau Beasley|Ivette Corredero": 4,
                              "Eric Littmann|Maggie Ausburn": 4, "Howie Gordon|Rachel Plencner": 4, "Kaysar Ridha|Michael Donnellan": 4,
                              "James Rhine|Sarah Hrejsa": 4}},
    twists=[
        {"week": 1, "after": "start", "title": "Summer of Secrets", "sidebar": "The Twist",
         "text": "Summer of Secrets: every houseguest has a secret partner they knew before the game. Partners play as individuals, but if both reach the final two, the winner takes home $1,000,000 and the runner-up $250,000. The pairs are April and Jennifer, Ashlea and Janelle, Beau and Ivette, Eric and Maggie, Howie and Rachel, Kaysar and Michael, and James and Sarah."}
    ])

# ---------------------------------------------------------------- BB7
S[7] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000", "title": "America's Favorite Juror", "jurorsOnly": True},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [6, 8]},
    special={"coup": {"week": 6, "method": "puzzle", "evictions": 3, "includeDE": True, "overthrow": True,
                      "howText": "{name} is the first to solve the secret phrase and wins the Coup d'État.",
                      "text": "At any of the next three evictions, the Coup d'État lets its holder overthrow the Head of Household and name two new nominees. The HoH and the Veto holder can't be nominated."},
             "haveNots": {"weekly": {"compName": "Food Competition", "label": "Slop", "punishment": "on slop", "sidebar": "Food Competition",
                                     "title": "Food Competition", "count": 3, "untilFinal": 6,
                                     "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week."}}},
    weeks={
        "1": {"hoh": c("Falling Stars", "endurance", "Houseguests try to stay on their platforms while giant boulders knock them off."),
              "pov": c("One Man's Trash", "physical", "Houseguests dig through trash for symbols.")},
        "2": {"hoh": c("Alison Rules", "mental", "Houseguests try to answer the way Alison would."), "pov": c("Big Brother Golf Classic", "physical", "A round of backyard golf.")},
        "3": {"hoh": c("Pay Attention", "mental", "A quiz about a set of photos."), "pov": c("How Bad Do You Want It?", "endurance", "Houseguests take on unpleasant tasks to stay in the game.")},
        "4": {"hoh": c("Define & Dismiss", "mental", "Pick the right definition or be dismissed."), "pov": c("Torture Test", "endurance", "Houseguests endure one unpleasant test after another.")},
        "5": {"hoh": c("Caught in a Web", "endurance", "Houseguests hold on inside a giant web. The last one hanging on wins."),
              "pov": c("Grave Mistakes", "mental", "Houseguests spot the mistakes on a set of tombstones.")},
        "6": {"hoh": c("Ghosts of Big Brother Past", "mental", "Trivia about past seasons of Big Brother."), "pov": c("Anything You Can Do", "physical", "Houseguests take turns trying to top each other's results.")},
        "6de": {"hoh": c("Prom Night", "mental", "A fast quiz on prom night."), "pov": c("Gnome Is Where the Veto Is", "luck", "Houseguests search for the gnome hiding the Veto.")},
        "7": {"hoh": c("Revenge of the Gnomes", "mental", "The gnomes are back in a quiz about the season."), "pov": c("Voo Voo Dolls", "mental", "Houseguests match voodoo dolls to their housemates.")},
        "8": {"hoh": c("But First", "mental", "Houseguests judge whether host Julie's claims about the order of events are right."), "pov": c("Two Faced", "mental", "Houseguests work out which two faces were combined.")},
        "8de": {"hoh": c("Battle of the Sexes", "mental", "A quick quiz, men against women."), "pov": c("I'm Knots About You", "physical", "Houseguests race to untie knots.")},
        "9": {"hoh": c("Big Brother Bowl", "physical", "Houseguests roll for the most points."), "pov": c("When the Stars Align", "mental", "Houseguests line up the stars of the season in order.")}
    },
    finalHoh=[
        c("Mount HoH", "endurance", "The final three hold on to their keys while hanging on to a giant boulder. The last one holding on wins Part 1."),
        c("Fly By Night", "physical", "The two players who lost Part 1 face off in a night-time challenge."),
        c("Jury Statements", "mental", "The finalists guess how the jury members finished sentences about them. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "All-Stars", "sidebar": "The Twist",
         "text": "Fourteen All-Stars from the first six seasons return for a second chance. America voted for eight of them, and producers chose the other six."},
        {"week": 6, "after": "eviction", "title": "Double Eviction", "sidebar": "Double Eviction", "text": "It's a Double Eviction! A whole week happens tonight."},
        {"week": 8, "after": "eviction", "title": "Fast Forward", "sidebar": "Fast Forward", "text": "Fast Forward! A whole week of competitions and a second eviction happen tonight."}
    ])

# ---------------------------------------------------------------- BB8
S[8] = dict(
    prize="$500,000",
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [9]},
    special={"haveNots": SLOP, "americasPlayer": {"name": "Eric Stein",
                                "text": "{name} is secretly America's Player. All season, America gives him tasks, including who he must vote to evict, and he earns money for each one he completes."}},
    weeks={
        "1": {"hoh": c("Mushroom Madness", "endurance", "Houseguests compete in pairs. One partner answers questions while the other spins on a giant mushroom, and wrong answers make it spin faster."),
              "pov": c("Hide and Seek Veto", "mental", "Houseguests hide a box, then hunt for everyone else's. The last box left unfound wins.")},
        "2": {"hoh": c("Majority Rules", "mental", "Pick which of two houseguests the majority will choose. The minority is out each round."),
              "pov": c("Cutthroat Christmas", "physical", "A curling-style game with a giant stone.")},
        "3": {"hoh": c("Getting Schooled", "mental", "A school-themed true-or-false quiz. A wrong answer means elimination."),
              "pov": c("Mad Hatter", "physical", "Houseguests balance a martini glass on their head while standing on a pedestal.")},
        "4": {"hoh": c("Eliminator", "mental", "A quiz about the evicted houseguests. Correct answers let you eliminate others."),
              "pov": c("Vincent Van Veto", "mental", "Houseguests solve picture puzzles.")},
        "5": {"hoh": c("Times Up", "endurance", "Houseguests hang upside down on pendulums. Falling or lifting your torso knocks you out."),
              "pov": c("The Numbers Don't Lie", "mental", "Houseguests bid hours of their time for the Veto.")},
        "6": {"hoh": c("Let's Make a Duel", "mental", "Two at a time, houseguests guess which evicted houseguest said something."),
              "pov": c("Shot For Shot", "physical", "Houseguests down drinks, then play croquet.")},
        "7": {"hoh": c("Strange Visitors", "mental", "True-or-false questions about the strangers who visited the house."),
              "pov": c("Big Brother Speedway", "mental", "Houseguests guess percentages to race their cars forward.")},
        "8": {"hoh": c("Tanks For the Memories", "mental", "A memory quiz. A wrong answer drops you into a tank of water."),
              "pov": c("Catscratch Veto", "physical", "Houseguests claw through a cat-themed challenge.")},
        "9": {"hoh": c("Big Brother Tea Party", "physical", "Houseguests carry cups of tea across the yard to fill their jar."),
              "pov": c("Janelle-O-Vision", "mental", "Houseguests identify the faces swirled into each picture.")},
        "9de": {"hoh": c("Before or After", "mental", "Did one event happen before or after another?"),
                "pov": c("Niagara Balls", "physical", "Houseguests collect five green balls from a waterfall of balls.")},
        "10": {"hoh": c("Picture This", "mental", "Questions about photos from past competitions."),
               "pov": c("Big Brother Decoder", "mental", "The final four decode a series of clues.")}
    },
    finalHoh=[
        c("The Bunny Hop", "endurance", "The final three stand on pedestals holding the house key and jump a spinning turnstile. The last one standing wins Part 1."),
        c("Chain of Commands", "physical", "The two players who lost Part 1 dive into a water tank for puzzle pieces and lay a path from the season's first HoH to its last."),
        c("Jury Statements", "mental", "The finalists guess how the jury members felt about past evictions. The winner becomes the Final Head of Household.")
    ],
    social={"relationships": {"Daniele Donato|Dick Donato": -2, "Dustin Erikstrup|Joe Barber": -3, "Carol Journey|Jessica Hughbanks": -3}},
    twists=[
        {"week": 1, "after": "start", "title": "Enemies", "sidebar": "The Twist",
         "text": "Three of the houseguests are walking into the house with an enemy. Dick and Daniele are an estranged father and daughter, Dustin and Joe are exes, and Jessica and Carol are former friends turned rivals."}
    ])

# ---------------------------------------------------------------- BB9
S[9] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000", "title": "America's Favorite Juror", "jurorsOnly": True},
    format={"jurySize": 7, "finalHohParts": 3},
    special={"haveNots": SLOP, "couples": {"weeks": 3, "endRevote": True,
                         "pairs": [["Adam Jasinski", "Sheila Kennedy"], ["Alex Coladonato", "Amanda Hansen"], ["Allison Nichols", "Ryan Quicksall"],
                                   ["Chelsia Hart", "James Zinkand"], ["Jacob Heald", "Sharon Obermueller"], ["Jen Diturno", "Parker Somerville"],
                                   ["Joshuah Welch", "Neil Garcia"], ["Matt McDonald", "Natalie Cunial"]],
                         "title": "Soulmates", "sidebar": "Soulmates",
                         "text": "Till death do us part: the houseguests have been paired with a soulmate. Couples compete together, are nominated together and are evicted together.",
                         "endText": "The couples twist is over! From now on everyone plays as an individual, and the house votes again to decide which half of the evicted couple goes home.",
                         "powerCouple": c("Falling For You", "endurance", "The couples' first competition. The winners become the Power Couple and immediately evict another couple.")},
             "returnTwist": {"week": 5, "method": "houseVote", "sidebar": "Returning Houseguest",
                             "text": "One evicted houseguest will re-enter the game. America picked a mystery houseguest to face the most recent evictee, and the house decides who comes back."}},
    weeks={
        "1": {"hoh": c("Do You Know Your Partner?", "mental", "Couples answer questions about each other's likes and dislikes."),
              "pov": c("In Sickness and in Health", "physical", "Couples work together on a spinning heart.")},
        "2": {"hoh": c("Big Brother Democracy", "mental", "Couples answer questions about how the house voted."),
              "pov": c("Communication Breakdown", "mental", "Couples connect cables and generators to power up.")},
        "3": {"hoh": c("Words of Love", "mental", "Trivia about love quotes."), "pov": c("Cupid is as Cupid Does", "physical", "Couples shoot for the target like Cupid.")},
        "4": {"hoh": c("Time After Time", "mental", "True-or-false questions about the timeline of the season."),
              "pov": c("Color of Veto", "physical", "A game played on a pool table.")},
        "5": {"hoh": c("Big Brother Disco", "endurance", "Houseguests hang on through a disco-themed endurance challenge."),
              "pov": c("Trapped in the Cage", "physical", "Houseguests transfer blocks while trapped in a cage.")},
        "6": {"hoh": c("En Garde", "physical", "A fencing-themed competition."), "pov": c("Club Evel", "physical", "Drinks, then croquet.")},
        "7": {"hoh": c("Big Brother Election", "mental", "Houseguests predict the results of the house's vote."),
              "pov": c("Big Brother Boardwalk", "physical", "Boardwalk games for the Veto.")},
        "8": {"hoh": c("More... or Less", "mental", "Houseguests guess whether the answer is more or less."),
              "pov": c("The Rainmaker", "physical", "Houseguests collect water to fill their container.")},
        "9": {"hoh": c("Glass Houses", "endurance", "Houseguests stay inside a glass house. The last one inside wins."),
              "pov": c("PoTV", "mental", "A Veto played on the TV screen.")},
        "10": {"hoh": c("Fact or Fiction", "mental", "True-or-false questions about the season."),
               "pov": c("Big Brother Derby", "mental", "The final four's Veto, played as a horse race.")}
    },
    finalHoh=[
        c("Up a Creek", "endurance", "The final three hang on to boogie boards against a stream of water. The last one holding on wins Part 1."),
        c("Who's the Guinea Pig Now?", "physical", "The two players who lost Part 1 spin a hamster wheel strapped around their neck to roll a ball through a maze."),
        c("Jury Statements", "mental", "The finalists finish sentences said by the jury members. The winner becomes the Final Head of Household.")
    ],
    social={"relationships": {"Jen Diturno|Ryan Quicksall": 5, "Jacob Heald|Sharon Obermueller": -1}},
    twists=[
        {"week": 1, "after": "start", "title": "Secret Relationships", "sidebar": "Secrets",
         "text": "Not everything is as it seems: Jacob and Sharon, paired as soulmates, used to date, and Jen and Ryan are secretly dating but were not paired together."}
    ])

# ---------------------------------------------------------------- BB10
S[10] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000", "title": "America's Favorite Juror", "jurorsOnly": True},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [7]},
    special={"haveNots": {"weekly": {"compName": "Food Competition", "label": "Slop", "punishment": "on the slop diet", "sidebar": "Food Competition",
                                     "title": "Food Competition", "count": 3, "untilFinal": 6,
                                     "desc": "The houseguests play for their food. The losers eat slop for the week."}}},
    weeks={
        "1": {"pov": c("Sweet Dreams, Honey", "physical", "Houseguests dig through honey and pillows for five stuffed bears.")},
        "2": {"hoh": c("Majority Rules", "mental", "Guess what the majority will answer. The minority is out each round."),
              "pov": c("License to Veto", "mental", "Houseguests spot the three license plates that spell out a phrase. Wrong answers are out.")},
        "3": {"hoh": c("Alien Abduction", "mental", "Head-to-head questions about the objects abducted by aliens."),
              "pov": c("The Garden of Veto", "endurance", "Houseguests stand in soil while water is poured over them, trying to last closest to one hour without going over.")},
        "4": {"hoh": c("Livin' On the Edge", "endurance", "Houseguests hold a bar on a slanted wall. The last one hanging on wins."),
              "pov": c("Slap Shot", "physical", "Houseguests shoot pucks toward a goal. The farthest shot is out each round.")},
        "5": {"hoh": c("Rude Awakening", "mental", "True-or-false questions about fan messages. A wrong answer means elimination."),
              "pov": c("Cry Me a Veto", "physical", "Houseguests chop onions into a Veto box or a prize box. The heaviest Veto box wins.")},
        "6": {"hoh": c("Diary Room Confessionals", "mental", "Guess which evicted houseguest said each quote. A wrong guess knocks you out."),
              "pov": c("Haunted Yard", "mental", "Houseguests estimate quantities. The farthest guess is out each round.")},
        "7": {"hoh": c("King of the Jungle", "endurance", "Houseguests hang on to rope swings. The last one holding on wins."),
              "pov": c("One Giant Leap", "physical", "Houseguests zip-line to collect puzzle pieces. The first to finish wins.")},
        "7de": {"hoh": c("Big Brother Headlines", "mental", "Pick which houseguest fits each headline. The most points after seven questions wins."),
                "pov": c("Veto in a Haystack", "luck", "Houseguests search barrels of hay for two medallions.")},
        "8": {"hoh": c("Days Go By", "physical", "Houseguests guess the dates of events by rolling skee-balls. The fewest penalty days wins."),
              "pov": c("Rock A Bye Veto", "mental", "Houseguests match faces. The fastest time wins.")},
        "9": {"hoh": c("Freeze Frame", "mental", "Questions about images from earlier competitions."),
              "pov": c("Stairway to Veto", "mental", "Houseguests match facts to their housemates on a staircase.")}
    },
    finalHoh=[
        c("On a Wing and a Prayer", "endurance", "The final three stand on model airplanes. The last one still standing wins Part 1."),
        c("Final HoH Round 2", "physical", "The two players who lost Part 1 race to knock over cardboard cutouts of the houseguests, leaving only the HoH and the final nominees standing."),
        c("Jury Statements", "mental", "The finalists finish sentences said by the jury members. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Back to Basics", "sidebar": "The Twist",
         "text": "Big Brother is going back to basics. No couples, no secret pairs, no twists: just thirteen strangers playing the game."}
    ])

# ---------------------------------------------------------------- BB11
S[11] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 7, "finalHohParts": 3},
    special={"teams": {"weeks": 3, "title": "High School Cliques", "sidebar": "The Cliques",
                       "fixed": [{"name": "Athletes", "members": ["Jeff Schroeder", "Natalie Martinez", "Russell Kairouz", "Jessie Godderz"]},
                                 {"name": "Brains", "members": ["Chima Simone", "Michele Noonan", "Ronnie Talbott"]},
                                 {"name": "Offbeats", "members": ["Casey Turner", "Kevin Campbell", "Lydia Tavera"]},
                                 {"name": "Populars", "members": ["Braden Bacha", "Jordan Lloyd", "Laura Crosby"]}],
                       "text": "The houseguests are split into high school cliques: Athletes, Brains, Offbeats and Populars. When someone from your clique is Head of Household, you can't be nominated.",
                       "endSidebar": "Cliques Disbanded", "endTitle": "The Cliques Are Over",
                       "endText": "The cliques have been disbanded. From now on, every houseguest is on their own."},
             "coup": {"week": 4, "method": "america", "evictions": 2, "overthrow": True,
                      "text": "At either of the next two evictions, the Coup d'État lets its holder overthrow the Head of Household and name two new nominees. The current HoH and the Veto holder can't be nominated, and the overthrown HoH can't vote."},
             "pandora": {"8": {"text": "{hoh} opens Pandora's Box and is locked inside with a TV to watch the house while money falls from the sky. {hoh} stays locked in until the houseguests let them out.", "houseCost": 0.03},
                         "9": {"kind": "forfeitPov", "text": "{hoh} opens Pandora's Box and spends time with someone special from home, but must give up a spot in this week's Power of Veto competition. The house is tormented by costumed guests.", "houseCost": 0.04}},
             "haveNots": {"weekly": {"compName": "Have-Not Competition", "label": "Have-Not", "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on metal beds,",
                                     "sidebar": "Have-Nots", "title": "Have-Nots", "count": 3, "untilFinal": 6,
                                     "desc": "The houseguests play for their food. The losers become Have-Nots for the week."}}},
    weeks={
        "1": {"hoh": c("The Wedgie", "endurance", "Houseguests hang on in oversized underwear hooked to a giant toilet seat. The last one holding on wins."),
              "pov": c("Pop Goes the Veto!", "physical", "Houseguests pop giant pimples for letter tiles. The longest word wins.")},
        "2": {"hoh": c("Most Likely To...", "mental", "Guess which clique fits each scenario."),
              "pov": c("Big Brother Mint", "mental", "Houseguests make exact change. The farthest off is out each round.")},
        "3": {"hoh": c("Buzzworthy", "physical", "Land a ball closest to the center of a honeycomb."),
              "pov": c("When Pigs Fly", "physical", "Houseguests dig through mud for truffles. The highest total wins.")},
        "4": {"hoh": c("Big Brother Graduation", "endurance", "Houseguests stay on a giant graduation cap while foam diplomas fly at them."),
              "pov": c("Vini Vidi Veto", "mental", "Estimate quantities, then decide whether to stay in or fold.")},
        "5": {"hoh": c("Say What?", "mental", "True-or-false questions about fan messages."),
              "pov": c("BB Farm", "physical", "The first to get twelve eggs through a fence wins.")},
        "6": {"hoh": c("BB Invitational Golf Tournament", "physical", "Houseguests putt for the cup. A miss means a spin of the wheel, and the highest number is out."),
              "pov": c("Before or After", "mental", "Did one event happen before or after another? A wrong answer means elimination.")},
        "7": {"hoh": c("Can Do", "physical", "Houseguests race to drop 24 cans into tubes."),
              "pov": c("Otev the Ape", "mental", "Solve Otev's riddle and find the banana.")},
        "8": {"hoh": c("The S'more, the Merrier", "physical", "Houseguests carry hot chocolate across the yard to fill their jar."),
              "pov": c("Morphomatic", "mental", "Spot the two houseguests whose faces make up each alien face.")},
        "9": {"hoh": c("Hit the Road", "mental", "Head-to-head trivia.")},
        "F4": {"hoh": c("Fact or Fiction", "mental", "True-or-false questions about the season."),
               "pov": c("There Ain't No Party Like a Veto Block Party", "mental", "The final four's Veto: match names to blocks. The fastest time wins.")}
    },
    finalHoh=[
        c("Log Jam", "endurance", "The final three hold a key while balancing on a moving log. The last one standing wins Part 1."),
        c("Heads Will Roll", "mental", "The two players who lost Part 1 put the season's HoH winners in order of their reigns in under two minutes."),
        c("Jury Statements", "mental", "The finalists guess how the jury members finished their statements. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "A Returning Houseguest", "sidebar": "The Twist",
         "text": "Jessie from Big Brother 10 is back for a second shot, and he's joining the Athletes."}
    ])

# ---------------------------------------------------------------- BB12
S[12] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [7]},
    special={"saboteur": {"name": "Annie Whittington", "weeks": 4, "prize": "$50,000",
                          "text": "{name} is secretly the Saboteur. Each week, the Saboteur stirs up chaos in the house without being caught.",
                          "acts": ["The Saboteur sends the house a message claiming {a} and {b} are working together.",
                                   "A Saboteur video plays on the TV, telling everyone that {a} can't be trusted. {b} isn't so sure.",
                                   "The Saboteur leaves a note with a fake secret about {a}, and {b} starts to believe it.",
                                   "The Saboteur gives the house a task. {a} blames {b} when it goes wrong."]},
             "pandora": {
                 "5": {"kind": "diamondVeto", "text": "{hoh} opens Pandora's Box and wins the Diamond Power of Veto. At a live eviction, its holder can save a nominee and name the replacement.",
                       "newSaboteur": {"weeks": 2, "prize": "$20,000"}},
                 "6": {"text": "{hoh} opens Pandora's Box and spends 24 hours at a spa, while {evictee} moves back into the house for a day.", "houseCost": 0.04},
                 "7": {"text": "{hoh} opens Pandora's Box and is locked in a room with a former houseguest while the rest of the house throws a party.", "houseCost": 0.02},
                 "8": {"text": "{hoh} opens Pandora's Box and takes three cash prizes, and each one comes with a punishment for the whole house.", "houseCost": 0.06}},
             "haveNots": {"weekly": {"compName": "Have-Not Competition", "label": "Have-Not", "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on lawn chairs,",
                                     "sidebar": "Have-Nots", "title": "Have-Nots", "count": 3, "untilFinal": 6,
                                     "desc": "The houseguests play for their food. The losers become Have-Nots for the week."}}},
    weeks={
        "1": {"hoh": c("Hot Dog, We Have a Wiener", "physical", "Houseguests ride a giant hot dog across the yard."),
              "pov": c("Cinco de Mayonnaise", "mental", "Houseguests dig letter tiles out of mayonnaise-filled pinatas. The longest word wins.")},
        "2": {"hoh": c("Majority Rules", "mental", "Answer with the majority of the house or be eliminated."),
              "pov": c("Stockades", "endurance", "Houseguests in stockades drop a briefcase when they think an hour has passed. The closest wins.")},
        "3": {"hoh": c("Hang Ten", "endurance", "Houseguests stay on a surfboard. The last one standing wins."),
              "pov": c("Veto of Fortune", "luck", "A game-show wheel decides who stays in.")},
        "4": {"hoh": c("BB Knockout", "mental", "Head-to-head trivia. Lose and you're knocked out."),
              "pov": c("Wizards of Pinball", "physical", "A giant game of pinball.")},
        "5": {"hoh": c("True Colors", "endurance", "Houseguests stand on paint cans. The last one standing wins."),
              "pov": c("Lovers Lane", "physical", "A bowling competition.")},
        "6": {"hoh": c("Oh What a Tangled Web", "physical", "Houseguests race to untangle a web of rope."),
              "pov": c("Zingbot 3000", "mental", "Houseguests solve a puzzle while Zingbot roasts them.")},
        "7": {"hoh": c("Big Brother Says", "mental", "A true-or-false game of Simon Says."),
              "pov": c("Big Brother Zoo", "endurance", "Houseguests take punishments to earn points.")},
        "7de": {"hoh": c("Delivering the Goods", "physical", "Houseguests dig through packing peanuts for names."),
                "pov": c("Before or After", "mental", "Did one event happen before or after another? Played on a staircase.")},
        "8": {"hoh": c("Big Brother Blackjack", "luck", "Roll balls to land closest to 21."),
              "pov": c("Otev the Broadway Clam", "mental", "Solve Otev's riddle and find the right CD.")},
        "9": {"hoh": c("Big Brother Christmas", "physical", "Houseguests get ornaments through a fence."),
              "pov": c("Big Brother Marquee", "mental", "The final four's Veto: match the movie posters.")}
    },
    finalHoh=[
        c("Rumble in the Big Brother Jungle", "endurance", "The final three hang on to swings. The last one holding on wins Part 1."),
        c("It's Alive", "mental", "The two players who lost Part 1 identify the faces blended into each alien."),
        c("Jury Statements", "mental", "The finalists finish sentences said by the jury members. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 5, "after": "start", "title": "Pandora's Box", "sidebar": "Pandora's Box",
         "text": "Pandora's Box is back. Each Head of Household may be tempted to open it, and every reward comes with a price."}
    ])


def build(n, spec):
    import comp_audit
    comp_audit.apply(n, spec)
    path = os.path.join(ROOT, 'bb%d-config.js' % n)
    src = open(path).read()
    m = re.search(r'  cast: \[.*?\n  \],\n', src, re.S)
    assert m, n
    cast = m.group(0)
    head = re.search(r'RealitySim\.registerSeason\("big-brother", "bb%d", \{\n  castSize: \d+,\n' % n, src).group(0)
    out = ['/* ==========================================================================',
           '   Big Brother %d — season configuration.' % n,
           '   Structure, competitions and twists follow the real season (sources: the',
           '   Big Brother Wiki and Wikipedia season pages). Descriptions are written',
           '   for this simulator. Only this file holds Big Brother %d data.' % n,
           '   ========================================================================== */',
           head.rstrip('\n'), '', '  prize: %s,' % json.dumps(spec['prize'])]
    if spec.get('americasFavorite'):
        out.append('  americasFavorite: %s,' % js(spec['americasFavorite']))
    out.append('')
    out.append(cast.rstrip('\n'))
    out.append('')
    out.append('  format: %s,' % js(spec['format']))
    out.append('')
    out.append('  /* ---------------- Season twists ---------------- */')
    out.append('  special: %s,' % js(spec.get('special', {})))
    out.append('')
    out.append('  /* ---------------- Week-by-week competitions ----------------')
    out.append('     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,')
    out.append('     and "F4" (etc.) for the week when that many houseguests remain. */')
    out.append('  weeks: %s,' % js(spec.get('weeks', {})))
    out.append('')
    out.append('  competitions: %s,' % js({"finalHoh": spec['finalHoh']}))
    out.append('')
    out.append('  /* Twist announcements shown in the weekly sidebar */')
    out.append('  twists: %s,' % js(spec.get('twists', [])))
    out.append('')
    out.append('  social: %s' % js(spec.get('social', {})))
    out.append('});')
    open(path, 'w').write('\n'.join(out) + '\n')


if __name__ == '__main__':
    for n, spec in S.items():
        build(n, spec)
    print('built', sorted(S))
