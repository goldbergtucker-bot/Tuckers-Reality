"""Rebuilds the season-specific part of the BB18-BB22 configs (keeps each file's cast block).
Run: python3 tools/build_batch3.py"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from build_batch1 import build, c


def hn(weeks=None, **extra):
    # Modern Big Brother: the HoH names the Have-Nots (the HoH is never one)
    w = {"method": "hohPicks", "count": 4, "label": "Have-Not", "sidebar": "Have-Nots", "title": "Have-Nots", "untilFinal": 6,
         "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week."}
    w.update(extra)
    if weeks:
        w["weeks"] = weeks
    return {"weekly": w}


def W(table):
    """table: {key: (hohName, hohType, povName, povType)} -> weeks spec with blank descriptions unless given."""
    out = {}
    for k, v in table.items():
        e = {}
        if v[0]:
            e["hoh"] = c(v[0], v[1], v[4] if len(v) > 4 else "")
        if v[2]:
            e["pov"] = c(v[2], v[3], v[5] if len(v) > 5 else "")
        out[k] = e
    return out


S = {}

# ---------------------------------------------------------------- BB18
w18 = W({
    "1": ("Hit the Road", "physical", None, None, "A team competition played in three parts. The winner of the last part becomes the first Head of Household."),
    "2": ("Berry Balanced", "physical", "Toe-zarks", "physical"),
    "3": ("Kiss My Ace", "mental", "Vetolicious", "mental"),
    "4": ("Euro Trippin", "mental", None, None),
    "5": ("Head of Household Endurance", "endurance", None, None, "An endurance competition. The last houseguest holding on wins."),
    "6": ("Perfect Shot", "physical", None, None),
    "7": ("Harsh Hashtags", "mental", "Hide and Go Veto", "luck"),
    "7de": ("Statcathlon", "mental", "Veto Time", "mental"),
    "8": ("Hollywood Squirrels", "mental", None, None),
    "9": ("Black Box", "mental", None, None),
    "11": ("Poached Eggs", "physical", None, None),
    "12": ("BB Slide in Theatre", "mental", "BB Comics", "mental"),
    "F4": ("What the Bleep?", "mental", "Cover Your Bases", "mental"),
})
for k in ("1", "2", "3", "4"):
    w18.setdefault(k, {})["roadkill"] = c("BB Roadkill", "physical", "An RV competition. The winner secretly names a third nominee, and must name a replacement if that nominee is saved by the Veto.")
S[18] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [7, 12]},
    special={
        "teams": {"weeks": 4, "title": "The Teams", "sidebar": "The Teams",
                  "fixed": [{"name": "Category 4", "members": ["Bridgette Dunning", "Frank Eudy", "Michelle Meyer", "Paulie Calafiore"]},
                            {"name": "Big Sister", "members": ["Da'Vonne Rogers", "Jozea Flores", "Paul Abrahamian", "Zakiyah Everette"]},
                            {"name": "Team Unicorn", "members": ["Bronte D'Acquisto", "James Huling", "Natalie Negrotti", "Victor Arroyo"]},
                            {"name": "Freakazoids", "members": ["Corey Brooks", "Glenn Garcia", "Nicole Franzel", "Tiffany Rousso"]}],
                  "text": "The houseguests are split into four teams. When someone from your team is Head of Household, your whole team is safe."},
        # Premiere night (Wikipedia/Big Brother Wiki): Ride the Rocket, then Hit The Road evicts one houseguest before any HoH exists
        "teamPremiere": {
            "immunity": c("Ride the Rocket", "endurance", "Each team climbs onto a rocket and holds on. Where each team lands depends on when it falls: Notburg, Mystery Land, Cash City or Safeville."),
            "immunitySidebar": "Ride the Rocket", "immunityTitle": "Team Immunity Competition", "immunityLabel": "Safeville",
            "outcomes": [{"kind": "haveNots", "label": "Notburg", "text": "First to fall: {team} land in Notburg and are this week's Have-Nots."},
                         {"kind": "punishment", "label": "Mystery Land", "text": "{team} land in Mystery Land and take a punishment."},
                         {"kind": "cash", "label": "Cash City", "text": "{team} land in Cash City and split $10,000."},
                         {"kind": "immunity", "label": "Safeville", "text": "{team} hold on the longest and land in Safeville: safe from the next two evictions."}],
            "hitTheRoad": [c("Welcome to the Beach", "physical", "Hit The Road, Part 1: the teams race to stack blocks. The winning team is safe from the Night 1 eviction."),
                           c("Welcome Back to the Beach", "mental", "Hit The Road, Part 2: the remaining teams race to finish a sandcastle puzzle. The winning team is safe."),
                           c("Hit The Road Part 3", "physical", "The last team's members race one at a time to fill holes with coconuts and spell SOS, then grab their flag. The slowest is evicted on the spot.")],
            "hohChosenByTeam": True, "placeNote": "Lost Hit The Road"},
        "mvp": {"weeks": {"1": "roadkill", "2": "roadkill", "3": "roadkill", "4": "roadkill"}},
        "returnTwist": [
            {"week": 6, "method": "ladder", "first": 5, "title": "Battle Back", "compSidebar": "Battle Back", "sidebar": "Battle Back", "resultSidebar": "Battle Back Winner",
             "comp": c("Battle Back", "physical", "The first five evicted houseguests face off in a series of duels. The last one standing re-enters the house."),
             "text": "Each week, the newest evictee duels the reigning Battle Back winner (in the format of that week's HoH competition). The winner of the final duel re-enters the house."},
            {"week": 11, "method": "comp", "pool": "jurors", "title": "Jury Re-Entry", "compSidebar": "Jury Re-Entry", "sidebar": "Jury Re-Entry",
             "comp": c("Welcome to Loch Mess", "endurance", "An endurance competition among the jurors. The winner re-enters the house."),
             "text": "The jurors compete for one spot back in the game."}],
        "roundTrip": {"week": 5, "lastWeek": 8,
                      "text": "{name} solves the clues to the secret room and finds the Round Trip Ticket. If evicted while it's valid, {name} goes straight back into the house."},
        "gifts": {
            "6": {"name": "Never Not Pass", "kind": "neverNot", "sidebar": "America's Care Package", "title": "America's Care Package", "text": "America sends {name} the Never Not Pass: {name} can't be a Have-Not for the rest of the season."},
            "7": {"name": "Eliminate Two Eviction Votes", "kind": "blockVotes", "count": 2, "untilWeek": 7, "sidebar": "America's Care Package", "title": "America's Care Package", "text": "America sends {name} the power to eliminate two eviction votes at this week's eviction."},
            "8": {"name": "Super Safety", "kind": "safety", "sidebar": "America's Care Package", "title": "America's Care Package", "text": "America sends {name} Super Safety: {name} is immune this week but has to wear a costume."},
            "9": {"name": "Co-HoH", "kind": "coHoh", "sidebar": "America's Care Package", "title": "America's Care Package", "text": "America makes {name} Co-Head of Household. {name} will name one of this week's nominees."},
            "10": {"name": "BB Bribe", "kind": "flavor", "sidebar": "America's Care Package", "title": "America's Care Package", "text": "America sends {name} a $5,000 BB Bribe."}},
        "haveNots": hn(teamLast=True)},
    weeks=w18,
    finalHoh=[
        c("Hang In There Kitty", "endurance", "The final three follow a laser to one of three endurance stations and have 15 seconds to climb on. Falling off, or failing to get on in time, knocks you out."),
        c("Snap Shot", "mental", "The two players who lost Part 1 read a clue, put three houseguests in a roller-coaster car, push it down the track and snap a photo with them in frame."),
        c("Scales of Just-Us", "mental", "The finalists guess how the jurors completed statements. The most points after eight questions wins the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Big Brother 18", "sidebar": "The Twist",
         "text": "Twelve new houseguests and four returning players are split into four teams, each with one returnee. On Night 1, before any Head of Household is crowned, the teams compete for immunity and one houseguest is evicted in Hit The Road. This summer, evicted houseguests will also get a chance to battle their way back into the game."}
    ])

# ---------------------------------------------------------------- BB19
w19 = W({
    "1": ("Hangs in the Balance", "physical", "Fin to Win", "physical", "A team competition: retrieve apples while keeping your balance."),
    "2": ("Sugar Shot", "physical", "Path of Least Resistance", "physical", "Toss a ball for tickets.", "A timed maze."),
    "3": ("Space Cadets", "endurance", "Temple of Temptation", "physical", "Keep your balance on a foothold.", "A race for points, with temptations along the way."),
    "4": ("What's the Hold Up?", "endurance", "BB Juicy Blast", "mental", "Keep a disk balanced.", "A sequence-memory challenge."),
    "5": ("Inked and Evicted", "mental", "Under the Weather", "mental", "A quiz about the evicted houseguests.", "Read a teleprompter through a storm."),
    "6": ("Gravestone Golf", "physical", "OTEV the Possessed Piglet", "mental", "Putt for the highest-scoring slot."),
    "7": ("Hocus Focus", "mental", "BB Adventure Tour", "physical", "A magic-themed quiz.", "An arrow game."),
    "7de": ("Let It Slide", "physical", "Kenya-Solve It", "mental", "A game of shuffleboard.", "A set of puzzles."),
    "8": ("Tales from Decrypt", "mental", "Home Zing Home", "physical", "A decryption bracket.", "A pouring race."),
    "9": ("Everyone's a Wiener", "physical", "Hide and Go Veto", "luck", "Climb a stack of hot dog buns."),
    "10": ("Ready, Set, Whoa", "physical", "Punch Slap Kick", "physical", "A race to the button."),
    "10de": ("Fake News", "mental", "Lime Drop", "physical", "True or false: are the headlines real?"),
    "11": ("The Revengers", "mental", "BB Comics", "mental", "A quiz about movie trailers."),
    "F4": ("What the Bleep?", "mental", "Back to the Veto", "mental", "Guess the censored words in each clip.", "Guess the day of each event on a time machine."),
})
for k, nm in (("5", "Bowlerina"), ("6", "Strangest Things"), ("7", "Where Were You?")):
    w19[k]["temptation"] = c(nm, "physical", "The optional Temptation Competition. The winner is safe for the week, and whoever finishes last becomes a third nominee.")
S[19] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [7, 10]},
    special={
        "garden": {"prize": "$25,000", "text": "In the Garden of Temptation, {name} is the first to press the button and takes {prize}. The catch: {name} has to throw the first Head of Household competition."},
        "night1": {"giver": "Paul Abrahamian", "bracelets": 8, "goldenApple": True,
                   "comp": c("Tempted by the Fruit", "luck", "A Hit The Road competition for the houseguests without a friendship bracelet. The winner is safe, everyone else picks an apple, and three of the apples are poisonous: whoever picks one is nominated."),
                   "elimComp": c("Night 1 Elimination", "physical", "The three nominees face off. The loser is evicted.")},
        "den": {
            "1": {"kind": "pendant", "evictions": 3, "curseBy": 3, "text": "America sends {name} into the Den of Temptation. {name} accepts the Pendant of Protection and is safe from the next three evictions."},
            "2": {"kind": "ring", "text": "America sends {name} into the Den of Temptation. {name} accepts the Ring of Replacement: once this season, {name} can take a randomly drawn player's spot in a Veto competition."},
            "3": {"kind": "hex", "evictions": 4, "text": "America sends {name} into the Den of Temptation. {name} accepts the Halting Hex and can cancel any one of the next four evictions."}},
        "mvp": {"weeks": {"5": "temptation", "6": "temptation", "7": "temptation"}},
        "returnTwist": {"week": 4, "method": "showdown", "first": 4, "title": "Battle Back", "sidebar": "Battle Back", "pageTitle": "Battle Back Result",
                        "rounds": [
                            dict(c("Maze Race", "physical", "The first four evictees race to steer a ball through a maze with a rope-and-pulley rig. The top two advance, and the bottom two are out of the game for good."), advance=2),
                            dict(c("Billboard Bashers", "physical", "The two remaining evictees use slingshots to knock down the paddles on a billboard. The winner advances to the final round and the loser is out for good."), advance=1)],
                        "finalChoices": [
                            c("Maze Race (New Maze)", "physical", "The final round on a different maze. If the evictee wins, they re-enter the house; if the houseguest challenger wins, nobody returns."),
                            c("Billboard Bashers (Spinning Billboards)", "physical", "The final round with the billboards spinning. If the evictee wins, they re-enter the house; if the houseguest challenger wins, nobody returns.")],
                        "text": "The first four evicted houseguests battle for one spot back in the house."},
        "tree": {"weeks": [8, 9, 10], "apples": ["saveFriend", "elimVotes", "secondVeto", "bounty", "noHoh"], "bounty": "$5,000"},
        "haveNots": hn()},
    weeks=w19,
    finalHoh=[
        c("Tail of the Unicorn", "endurance", "The final three stay on a cloud while holding a unicorn's tail. The last one standing wins Part 1."),
        c("Knock 'Em Down", "mental", "The two players who lost Part 1 read scrolls and knock down the houseguests who don't fit each clue. The fastest time wins."),
        c("Scales of Just-Us", "mental", "The finalists guess how the jurors completed statements. The most points after eight questions wins the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Summer of Temptation", "sidebar": "The Twist",
         "text": "This summer is all about temptation. Every offer comes with a reward and a price. When one houseguest takes the money, Paul from Big Brother 18 comes back as a 17th houseguest and takes someone's spot on Night 1. For the first three weeks, America sends one houseguest at a time into the Den of Temptation."}
    ])

# ---------------------------------------------------------------- BB20
w20 = W({
    "1": ("Microchip Mayhem", "physical", "Going Viral", "physical", "Collect the deletion dots."),
    "2": ("Land a Job", "physical", "HouseGuestsOnly.com", "mental", "Land a ball on the highest salary."),
    "3": ("Product Launch", "mental", "Mamma Mia! Madness", "mental", "A true-or-false elimination quiz."),
    "4": ("Out On A Limb", "endurance", "Chop, Bonk, Spank", "physical", "Hang on to the tree. The last one on wins."),
    "5": ("Perfect Timing", "mental", "Goober Driver", "physical", "Stop the clock closest to eight seconds."),
    "6": ("GIF That Keeps on Giving", "mental", "Boom Power Trip", "physical", "A true-or-false quiz about GIFs."),
    "7": ("#HashtagTooLong", "mental", "OTEV the Sneezy Skunk", "mental", "A knockout quiz."),
    "8": ("Glow & Flow", "physical", "Zing Force", "mental", "The first to fill their bucket wins."),
    "9": ("Sweet Shot", "physical", "Mission to Planet Veto", "mental", "Score exactly 39 points."),
    "10": ("High in the Sky", "endurance", "Control Your Emojis", "mental", "Stay on the disk. The last one standing wins."),
    "11": ("Shell or Highwater", "physical", "BB Comics", "mental", "Collect the pearls."),
    "11de": ("Buffering", "mental", "Block and Roll", "physical", "A fast quiz."),
    "12": ("BBFlix & Chill", "mental", "Your Mazes are Numbered", "mental"),
    "F4": ("What the Bleep", "mental", "Down to the Wires", "mental", "Guess the censored words in each clip."),
})
w20["6"]["hacker"] = c("Crack The Code", "mental", "Everyone competes at once in separate rooms, unscrambling Big Brother words over seven rounds. The winner is the anonymous H@cker, who can replace one of the HoH's nominees, pick one of the Veto players and nullify one vote at the live eviction.")
w20["7"]["hacker"] = c("Hack the House", "mental", "Everyone competes at once in separate rooms, naming rooms of the house from camera fragments over seven rounds. The winner is the anonymous H@cker, who can replace one of the HoH's nominees, pick one of the Veto players and nullify one vote at the live eviction.")
S[20] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [11]},
    special={
        "gifts": {
            "1": [{"name": "Bonus Life", "kind": "bonusLife", "evictions": 3, "sidebar": "Power App", "title": "BB App Store",
                   "reentry": c("Outside The House", "mental", "The evictee has two and a half minutes to take apart a life-sized puzzle of themselves and rebuild it on the other side of the house."),
                   "text": "{name} is the top-trending houseguest and gets a Power App: Bonus Life. Right after any of the first three evictions, {name} can give the evictee a chance to re-enter. If it goes unused, the fourth evictee gets that chance automatically."},
                  {"name": "Hamazon", "kind": "flavor", "pick": "least", "sidebar": "Crap App", "title": "BB App Store", "text": "{name} is the least-trending houseguest and gets a Crap App: Hamazon, with ham deliveries all week that have to be eaten."}],
            "2": [{"name": "The Cloud", "kind": "cloud", "untilWeek": 9, "sidebar": "Power App", "title": "BB App Store", "text": "{name} is the top-trending houseguest and gets a Power App: The Cloud. Once in the next eight weeks, {name} can be immune from a nomination or veto ceremony of their choice."},
                  {"name": "Yell!", "kind": "flavor", "pick": "least", "sidebar": "Crap App", "title": "BB App Store", "text": "{name} is the least-trending houseguest and gets a Crap App: Yell!, with an angry reviewer barging in to critique {name} for 24 hours."}],
            "3": [{"name": "Identity Theft", "kind": "identityTheft", "minActive": 4, "sidebar": "Power App", "title": "BB App Store", "text": "{name} is the top-trending houseguest and gets a Power App: Identity Theft. Once, {name} can secretly replace the HoH's nominations with two of their own."},
                  {"name": "Read It!", "kind": "flavor", "pick": "least", "sidebar": "Crap App", "title": "BB App Store", "text": "{name} is the least-trending houseguest and gets a Crap App: Read It!, which means reading all of Hamlet aloud in costume."}]},
        "premiere": {
            "safeGroups": 2,
            "groups": [{"name": "Group 1", "members": ["Winston Hines", "Bayleigh Dayton", "Tyler Crispen", "Sam Bledsoe"]},
                       {"name": "Group 2", "members": ["Steve Arienta", "Angela Rummans", "JC Mounduix", "Kaitlyn Herman"]},
                       {"name": "Group 3", "members": ["Haleigh Broucher", "Scottie Salton", "Fessy Shafaat", "Kaycee Clark"]},
                       {"name": "Group 4", "members": ["Rachel Swindler", "Swaggy C Williams", "Brett Robinson", "Rockstar Lantry"]}],
            "comps": [c("The Trash Folder", "physical", "Half the house races to grab one of the hidden folders. The player who finds the one labeled \"escape and play\" moves on to the final, and the last player without a folder is punished."),
                      c("HouseGuest CAPTCHA", "mental", "The other half of the house collects block letters from a rising and falling pit to spell \"HouseGuest\". The first to finish moves on to the final, and the last is punished."),
                      c("Surfing the BB Web", "physical", "The two winners face off. The winner must give immunity to two of the four move-in groups for the first week.")],
            "punishments": ["{name} gets the Pinwheel of Doom: wearing a pinwheel unitard and staying put in the same room whenever the pinwheel spins, until the first live eviction.",
                            "{name} becomes a robot: whenever \"Robot online\" is announced, {name} has to act like a robot, until the first live eviction."]},
        "hacker": {"weeks": [6, 7], "comp": c("H@cker Competition", "mental", "Everyone competes at once in separate rooms, so the winner stays anonymous. The H@cker can replace one of the HoH's nominees, pick one of the Veto players and nullify one vote at the live eviction.")},
        "returnTwist": {"week": 10, "method": "comp", "pool": "jurors", "first": 4, "title": "Jury Battle Back", "compSidebar": "Jury Battle Back", "sidebar": "Jury Battle Back",
                        "comp": c("Jury Battle Back", "physical", "The first four jurors compete for one spot back in the house."),
                        "text": "The first four jurors fight for a chance to get back into the game."},
        "haveNots": hn()},
    weeks=w20,
    finalHoh=[
        c("Jetpack Attack", "endurance", "The final three hold on to jetpacks as they fly. The last one holding on wins Part 1."),
        c("Mount Evictus", "mental", "The two players who lost Part 1 solve four rounds of clues about the evicted houseguests and place the right names. The fastest time wins."),
        c("Jury Oddcasts", "mental", "The finalists judge whether the jurors' facts are right or wrong over eight rounds. The most points wins the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Tech Start-Up", "sidebar": "The Twist",
         "text": "The house is a tech start-up. On premiere night, the house is split into four move-in groups, and the winner of the premiere competitions gives immunity to two of them. For the first weeks, America's top-trending houseguest gets a Power App and the least-trending gets a Crap App. Later, the anonymous H@cker can change the nominations."}
    ])

# ---------------------------------------------------------------- BB21
w21 = W({
    "1": ("Color Wars", "endurance", "Food Fight", "physical", "Partners balance on logs.", "Catch the falling food."),
    "2": ("BB Fireworks Quiztacular", "mental", "Froggy Style", "physical", "A red, white and blue quiz. The last one standing wins.", "Stack plastic frogs against a water clock."),
    "3": ("Power Shot", "physical", "The Haunting of Kaitlyn Herman", "mental", "An arrow toss.", "A puzzle."),
    "4": ("Patch Perfect", "mental", "Take It Off", "endurance", "Trivia about Big Brother merit patches.", "Hold a button on a jet ski."),
    "5": ("Pose in Ivy", "endurance", "Counting Sheep on BB Farm", "mental", "Hold the ropes. The last one standing wins.", "Herd sheep that add up to a target number."),
    "6": ("Camp Expo", "mental", "Tossed in Space", "physical", "True or false about pictures.", "A catapult game for the Golden Power of Veto."),
    "7": ("Time Me a River", "mental", "OTEV the Paranoid Pigeon", "mental", "Paddle a canoe and stop closest to nine seconds.", "Slide-and-climb trivia."),
    "8": ("Aug-toberfest", "physical", "Coral Grief", "physical", "Get the ball out of the stein.", "Balance the sea creatures."),
    "9": ("Prank Shot", "physical", "Free the Zing", "physical", "Roll a ball onto a numbered plank.", "Work the levers and pulleys."),
    "10": ("Hold on Fright", "endurance", "Hide and Go Veto", "luck", "Hang on to the wall."),
    "11": ("On Thin Ice", "mental", "What the Bleep?", "mental", "Finish a puzzle rink and score a goal.", "Guess the bleeped words."),
    "11de": ("BBFlix & Chill", "mental", "BB Comics", "mental"),
    "F4": ("Crash and Turn", "physical", "Win and You're In", "mental"),
})
w21["7"]["temptation"] = c("America's Field Trip", "physical", "America picks three houseguests to compete. The winner is safe, the runner-up takes a punishment, and the loser becomes a third nominee with no replacement if vetoed.")
w21["1"]["whack"] = c("This Stinks", "mental", "Five houseguests smell three cans and label them. The first to identify all three wins the Nightmare power.")
w21["2"]["whack"] = c("For Goodness Snakes", "mental", "Five houseguests match the snakes. The fastest time wins the Chaos power.")
w21["3"]["whack"] = c("Madagascar Mayhem", "mental", "Five houseguests solve rebus puzzles hidden among hissing cockroaches to spell out a message. The fastest time wins the Panic power.")
S[21] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "doubleEvictions": [11]},
    special={
        "campDirector": {"banish": 4, "noFirstHoh": True, "compTitle": "Banished Houseguests", "compSidebar": "Banished",
                         "comp": c("Banished Battle", "physical", "The four banished houseguests compete head-to-head. The loser is the first one out."), "placeNote": "Banished"},
        "returnTwist": {"week": 4, "method": "comp", "first": 4, "title": "Camp Comeback", "compSidebar": "Camp Comeback", "sidebar": "Camp Comeback",
                        "comp": c("Camp Comeback", "physical", "The houseguests in Camp Comeback compete for one spot back in the game."),
                        "text": "The first four houseguests out have been living upstairs in Camp Comeback. Now one of them can win their way back in."},
        "gifts": {
            "1": {"name": "Nightmare", "kind": "nightmare", "untilWeek": 6, "pick": "comp", "players": 5, "sidebar": "Whacktivities", "title": "Whacktivities: Nightmare",
                  "text": "{name} wins the Nightmare power. During the first six nomination ceremonies, {name} can secretly wake the house at night for a new nomination ceremony. The HoH names two new nominees, and the original nominees are immune for the week."},
            "2": {"name": "Chaos", "kind": "chaos", "minActive": 6, "pick": "comp", "players": 5, "sidebar": "Whacktivities", "title": "Whacktivities: Chaos",
                  "text": "{name} wins the Chaos power. Once, right after the Veto players are drawn, {name} can force a redraw. It can be used until six houseguests remain."},
            "3": {"name": "Panic", "kind": "panic", "left": 4, "pick": "comp", "players": 5, "sidebar": "Whacktivities", "title": "Whacktivities: Panic",
                  "text": "{name} wins the Panic power. At one of the next four Veto ceremonies, {name} can turn the Golden Veto into a Diamond Veto, so the Veto holder names the replacement."}},
        "mvp": {"weeks": {"7": "fieldTrip", "9": "prankster"}},
        "haveNots": hn([4, 5])},
    weeks=w21,
    finalHoh=[
        c("Raiders of the BB Relics", "endurance", "An obstacle course, a 3D puzzle, then 25 coins moved one at a time back to the start. The winner goes straight to Part 3."),
        c("Foggy Memory", "mental", "The two players who lost Part 1 match pictures to Day numbers on a climbing wall. The fastest wall wins."),
        c("The Jury is Out", "mental", "The finalists watch jury videos with three statements each and spot the false one. The most correct answers wins the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "Camp Comeback", "sidebar": "The Twist",
         "text": "Welcome to Camp Big Brother! The first houseguests out won't leave right away. They stay in Camp Comeback, waiting for a chance to get back in. For the first three weeks, five houseguests play a Whacktivity for a secret power."}
    ])

# ---------------------------------------------------------------- BB22
w22 = W({
    "1": ("Star Steppin'", "physical", "It's Bananas", "physical", "A race across unsteady pedestals.", "Stack the bananas."),
    "2": ("Big Brother Watch Party", "mental", "All-Starry Night", "physical", "True-or-false questions in a watch-party skit.", "Balance a ball on a slanted surface."),
    "3": ("Mug Shots", "physical", "Cupcake Clash", "mental", "Push mugs onto the targets.", "A Tower of Hanoi made of cupcakes."),
    "4": ("Carnival Quick Shot", "physical", "Face the Puppetmaster", "physical", "Sink three balls, then win the final round.", "Pull the ropes."),
    "5": ("Filter Face-Off", "mental", "Mathcathalon", "mental", "Questions about photo categories."),
    "6": ("Power Trip", "endurance", "Microbrews", "physical", "Hang on to the billboard. The first three to fall become Have-Nots.", "Stack micro beer cans."),
    "7": ("Hydrant Hustle", "mental", "Tiger Zing", "physical", "A puzzle race.", "A maze with cages."),
    "8": ("Going for the Green", "physical", "OTEV the Psychedelic Salamander", "mental", "A putting competition."),
    "8de": ("It's All About Will", "mental", "Ice in Your Veins", "physical"),
    "8te": ("It's All About You", "mental", "Feet to the Fire", "physical"),
    "9": ("Namaste Off the Block", "endurance", "Snapshot Shuffle", "mental", "Yoga poses while holding buttons."),
    "10": ("Stashing Pumpkins", "physical", "BB Comics", "mental", "A teeter-totter race."),
    "F4": ("Knight Moves", "mental", "The Fast and the Furriest", "physical", "A chess-style strategy game.", "A hamster wheel race."),
})
for k, nm in (("1", "Don't Miss A Beat"), ("2", "Gettin' Tipsy"), ("3", "Stealing Safety")):
    w22[k]["safety"] = c(nm, "physical", "Houseguests who scan their VIP Pass compete for the Safety Suite. The winner is safe and picks a +1 who is also safe, but takes a punishment.")
S[22] = dict(
    prize="$500,000",
    americasFavorite={"prize": "$25,000"},
    format={"jurySize": 9, "finalHohParts": 3, "tripleEvictions": [8]},
    special={
        "safetySuite": {"weeks": [1, 2, 3]},
        "gifts": {"5": [{"name": "Disruptor", "kind": "selfSave", "anyNominee": True, "weeks": 3, "pick": "comp", "sidebar": "BB Basement", "title": "BB Basement: Disruptor",
                         "comp": c("The Basement of Power", "physical", "Houseguests compete in the BB Basement for one of three powers."),
                         "text": "{name} wins the Disruptor in the BB Basement. After any of the next three nomination ceremonies, {name} can secretly save a nominee, and the HoH names a replacement. Unless {name} saves themselves, {name} stays vulnerable."},
                        {"name": "Replay", "kind": "replay", "untilWeek": 8, "pick": "nextPlace", "sidebar": "Replay", "title": "BB Basement: Replay",
                         "text": "{name} also wins in the BB Basement and takes the Replay: in one of the next three HoH competitions, {name} can let the outgoing Head of Household play."},
                        {"name": "Blocker", "kind": "blocker", "untilWeek": 7, "pick": "nextPlace", "sidebar": "Blocker", "title": "BB Basement: Blocker",
                         "text": "{name} also wins in the BB Basement and takes the Blocker: at one of the next three Veto meetings, after the Veto is used, {name} can block themselves or someone else from being named the replacement nominee."}]},
        "haveNots": hn([1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12], method="outgoingPick", compWeeks=[6], compName="Have-Not Competition",
                       desc="The houseguests compete, and the losers become the Have-Nots for the week.")},
    weeks=w22,
    finalHoh=[
        c("BB Scary Go Round", "endurance", "The final three balance on swinging disks under slime and rain. The winner goes straight to Part 3."),
        c("Camera Hogs", "mental", "The two players who lost Part 1 recreate photos with the evicted houseguests while avoiding the pigs. The fastest time wins."),
        c("Vinyl Exam", "mental", "The finalists spot the false statement in jury videos. The first to eight points wins the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "All-Stars", "sidebar": "The Twist",
         "text": "Sixteen All-Stars are back to play again. For the first three weeks, the Safety Suite gives one houseguest, and a +1 of their choosing, safety for the week."},
        {"week": 8, "after": "eviction", "title": "Triple Eviction", "sidebar": "Triple Eviction", "text": "It's a Triple Eviction! Two more houseguests will leave tonight."}
    ])

if __name__ == '__main__':
    for n, spec in S.items():
        build(n, spec)
    print('built', sorted(S))
