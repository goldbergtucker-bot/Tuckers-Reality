"""Rebuilds the season-specific part of the BB26 config (keeps its cast block).
Run: python3 tools/build_bb26.py

Sources: Big Brother Wiki "Big Brother 26 (US)" (Twists, Competition History,
Voting History, Game History, Have/Have-Not History), the wiki's twist pages
(AINSLEY, Invisible HOH / Deepfake HOH, Diamond Power of Veto / America's
Power of Veto, Double Power of Veto / JANKIE Power of Veto, The Saboteur /
AI Instigator) and the competition-format pages linked from the competition
table (Repeat After Me, HouseguestsOnly.com, AI Chip Install, Facial
Recognition, New Rule, Spelling Search, Living Art, What Did They Just Do?,
Stacking, Fitting In, Only One Path, Laser Maze, Niagara Balls, Knockout,
Binary Bridge, Carnival Quick Shot, The Wall, Hide and Go Veto, Slingshot Aim,
Yankee Swap, Kaitlyn's Puzzle, Caged Eggs, The Black Box, Feeling Knotty,
Before or After, OTEV, What's The Hold Up, Hourglass, Roll It Down,
Microbrews, BB Comics, Cover Your Days, Jetpack Attack, Item Maze,
Jury Statements). Wikipedia's season page was used for the competition
details the wiki leaves out.
See docs/big-brother-26-historical-accuracy-audit.md."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from build_batch1 import build, c
from build_batch3 import hn


def cc(name, kind, desc, kind2=None):
    d = c(name, kind, desc)
    if kind2:
        d["type2"] = kind2
    return d


UNDOC = "The format of this competition isn't documented on the Big Brother Wiki, so the simulator treats it as anyone's game."

weeks = {
    "1": {"hoh": cc("New Rule", "physical", "AINSLEY hosts, and the rules change every round. Players shoot as close to the target as they can; the last one standing becomes the first Head of Household."),
          "pov": cc("BB AI Spelling Bee", "mental", "Search for letters and spell the longest word you can. Watch out for the hidden delete tiles.")},
    "2": {"hoh": cc("Animal Obsession", "mental", "Watch a short performance, then answer questions about it."),
          "pov": cc("Code Tower", "physical", "Balance and stack pieces on a small podium, then race back to stack more without the tower falling.")},
    "3": {"hoh": cc("Ainsley Land", "mental", "Find the one correct path across the board and reach the buzzer before time runs out."),
          "pov": cc("Recharge My Core", "physical", "Get through a maze of lasers while guiding an object to the finish.")},
    "4": {"hoh": cc("Bad AI", "mental", "Look at a picture, buzz in first and answer correctly to knock out the other players."),
          "pov": cc("Binary Bridge", "luck", "In heats, guess the correct path of tiles to reach the end of the bridge.")},
    "5": {"hoh": cc("Firewall", "endurance", "Hang on to a moving wall for as long as you can."),
          "pov": cc("Hide-N-Go Veto", "luck", "Each player hides an item, then has to find someone else's.", "mental")},
    "6": {"hoh": cc("Sound Bites", "mental", "Watch a short performance, then answer questions about it."),
          "pov": cc("A.I. Apocalypse", "physical", "Shoot balls at a target to knock down panels, then keep or swap the prizes, punishments and the Power of Veto.", "luck")},
    "7": {"hoh": cc("What Came First?", "physical", "Get eggs through a wire cage to their destination."),
          "pov": cc("Bot Builders", "physical", "Search inside a black box for robot parts. The player with the most when time runs out wins.")},
    "8": {"hoh": cc("Ding Cam", "mental", "Decide whether an event happened before or after another one."),
          "pov": cc("OTEV the Trash-Talking Trash Panda", "mental", "Listen to OTEV's riddle, find the answer in the yard and get back. The last one back each round is out.")},
    "9": {"hoh": cc("Getting Toasted", "endurance", "Use a long, flexible pole to hold an object up against a plaque for as long as you can."),
          "pov": cc("Too Much of a Good Thing", "mental", "Fit a set of shapes into the right outline in the fastest time. The runner-up wins the JANKIE Power of Veto.", "physical")},
    "10": {"hoh": cc("Eye Candy", "physical", "Stack objects and solve a puzzle while keeping your hourglass timer refilled.", "mental"),
           "pov": cc("The Wild Robot", "luck", UNDOC)},
    "10de": {"hoh": cc("Warning Messages", "luck", UNDOC),
             "pov": cc("Eye in the Sky", "physical", "Roll balls down a winding track and try to land them in the holes.")},
    "F5": {"hoh": cc("Killer Keycard", "physical", "Use oversized tweezers to stack tiny objects into a tower."),
           "pov": cc("BB Comics", "mental", "Look through a window at a series of comics and recreate them below.")},
    "F4": {"hoh": cc("Hidden Agenda", "luck", UNDOC),
           "pov": cc("Passcode Protectors", "mental", "Work out on which day each event of the season happened.")},
}

spec = dict(
    prize="$750,000",
    americasFavorite={"prize": "$50,000"},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [10]},
    special={
        # Premiere: the vote on AINSLEY, then an Upgrade and a Downgrade competition in each move-in group
        "ainsley": {
            "week": 1, "powerWeeks": 4, "yesChance": 0.4,
            "voteText": "Each houseguest votes on whether AINSLEY should become the 17th houseguest.",
            "revealText": "It was a test. AINSLEY is the Big Brother Artificial Intelligence Network Self Learning Entity, and there is no 17th houseguest. The houseguests who voted yes play for an Upgrade; the ones who voted no play to avoid a Downgrade.",
            # the first half of the cast moved in for the first night, the second half for the second night
            "upgrades": [
                {"kind": "americasVeto", "name": "America's Power of Veto",
                 "comp": cc("Color Calibration", "mental", "Upgrade Competition. Reproduce the order of the colours shown to you."),
                 "text": "{name} is upgraded and wins America's Power of Veto. At one of the first four Veto meetings, {name} can take a nominee off the block, and America votes for the replacement."},
                {"kind": "deepfake", "name": "Deepfake HOH",
                 "comp": cc("AI Chip Install", "physical", "Upgrade Competition. Install foam blocks into the walls while the room rotates around you."),
                 "text": "{name} is upgraded and wins the Deepfake HOH. During the first four weeks, {name} can secretly take over the nominations for a week, with a deepfake of the HoH announcing them."}],
            "downgrades": [
                cc("Fear Facer", "mental", "Downgrade Competition. Read the clues and match the right emotion to each face. The player with the fewest correct is downgraded."),
                cc("Facial Recognition", "physical", "Downgrade Competition. Move discs into pockets using only your face. The player who does worst is downgraded.")],
            "mascotText": "{names} {verb} downgraded to BB Mascots for Week 1. Mascots wear costumes and cheer on the others, and can't play in the HoH or Veto competitions or vote at the eviction, but they can still be nominated."},
        # Weeks 1-7: three nominees; the AI Arena on eviction night saves one of the final three
        "aiArena": {"weeks": [1, 2, 3, 4, 5, 6, 7], "name": "AI Arena",
                    "comps": {
                        "1": cc("Glitch in the System", "mental", "Watch 16 glitching videos of the houseguests at once and work out who appears the most."),
                        "2": cc("Security Race", "mental", "Fit a set of shapes into the right outline in the fastest time.", "physical"),
                        "3": cc("Data Dump", "physical", "Catch the balls an air machine blows around and collect them in your tube."),
                        "4": cc("Upload, Download", "physical", "Roll five balls down a ramp into a sticky area, then roll five more to knock them the rest of the way."),
                        "5": cc("Digital Decryption", "luck", UNDOC),
                        "6": cc("Puzzling Password", "mental", "Build a 10-digit passcode, then find the encryption key with the right code."),
                        "7": cc("Bandwidth Boosters", "physical", "Untie a series of knots in the fastest time.")},
                    "endText": "That was the last AI Arena. From now on the Head of Household nominates two houseguests."},
        # Week 5 America votes; the AI Instigator works in Week 6 and America decides the payout
        "instigator": {"week": 6, "name": "AI Instigator", "prizes": ["$0", "$5,000", "$10,000", "$20,000"],
                       "text": "America has voted {name} the AI Instigator. All week, {name} must secretly spread chaos and misinformation, framing the other houseguests with Deepfake Clones from the Proto Box.",
                       "acts": ["A Deepfake Clone of {a} appears in the Proto Box and tells the house that {b} is the one to blame.",
                                "The Proto Box plays a deepfake of {a} plotting against {b}."]},
        # Week 9: JANKIE World and the JANKIE Power of Veto
        "jankie": {"week": 9, "name": "JANKIE Power of Veto",
                   "task": cc("JANKIE's Knock-Em Down", "luck", "A JANKIE carnival game played at the Veto meeting. Complete it to unlock the JANKIE Power of Veto.")},
        "haveNots": hn([1, 2, 5, 7], counts={"1": 4, "2": 4, "5": 3, "7": 2})},
    weeks=weeks,
    finalHoh=[
        cc("Sever the Source", "endurance", "Hang on to a moving object as it swings back and forth to shut down AINSLEY's power source. The last one holding on wins Part 1."),
        cc("Cerebral Shutdown", "physical", "The two players who lost Part 1 race to move an object through a maze and power up a neuro-magnetic impulse device to wipe out AINSLEY.", "mental"),
        cc("Data Destruction", "mental", "Finish the statements the jurors made. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "BB AI", "sidebar": "The Twist",
         "text": "Big Brother Artificial Intelligence is taking over the house. AINSLEY, the Artificial Intelligence Network Self Learning Entity, will change the rules of the game as she sees fit."},
        {"week": 1, "after": "start", "title": "The AI Arena", "sidebar": "AI Arena Twist",
         "text": "Each week the Head of Household nominates three houseguests instead of two. On eviction night the final three nominees compete in the AI Arena, and the winner is safe."},
        {"week": 7, "after": "eviction", "title": "Classic Jury", "sidebar": "Jury of Seven",
         "text": "The jury will have seven members instead of nine."},
        {"week": 9, "after": "start", "title": "JANKIE World", "sidebar": "JANKIE World",
         "text": "AINSLEY goes off to see the world and leaves the house with her protégé JANKIE. The houseguests live in the backyard all week, eat only pizza and ice cream, and attend JANKIE's dance parties. The HoH names the nominees in a nomination game, and the runner-up in the Veto competition wins the JANKIE Power of Veto."},
        {"week": 10, "after": "start", "title": "Evil AINSLEY", "sidebar": "Evil AINSLEY",
         "text": "AINSLEY is back with an evil upgrade. She shuts down JANKIE World, sets Zingbot loose on the houseguests, and before the week is out she will spring a Double Eviction on them."}
    ],
    social={})

if __name__ == '__main__':
    build(26, spec)
    print('built bb26')
