"""Rebuilds the season-specific part of the BB27 config (keeps its cast block).
Run: python3 tools/build_bb27.py

Sources: Big Brother Wiki "Big Brother 27 (US)" (Twists, Competition History,
Voting History, Game History, Have/Have-Not History, Progress), the wiki's
twist pages (The Saboteur / Secret Accomplice, Invisible HOH / HOH
Interrogation Power, Double Power of Veto / Mystery Veto Power, Secret Power
Competition), houseguest pages (Zach Cornell, Kaycee Clark, Rachel Reilly and
the Week 1 competition histories) and the competition-format pages linked
from the competition table. See docs/big-brother-27-historical-accuracy-audit.md."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from build_batch1 import build, c
from build_batch3 import hn


def cc(name, kind, desc, kind2=None):
    d = c(name, kind, desc)
    if kind2:
        d["type2"] = kind2
    return d


weeks = {
    "1": {"hoh": cc("Destroy the Lair", "physical", "Balance a set of objects without touching the ground. Only the four houseguests chosen by the Relic winner play.", "endurance"),
          "pov": cc("Campsite Caper", "mental", "Read the clues and match the right houseguest or item to each stand.")},
    "2": {"hoh": cc("BB Break In", "physical", "Search inside a black box for objects and have the most when time runs out. Some players go for a secret power instead of HoH."),
          "pov": cc("Caught Creepin", "luck", "Wait for the word \"go\" and don't be the last one across the finish.", "physical")},
    "3": {"hoh": cc("Twin Witness News", "mental", "Watch a short performance, then answer questions about it."),
          "pov": cc("Basement Break In", "physical", "Get through a maze of lasers while guiding an object to the finish.")},
    "4": {"hoh": cc("Killer Carnival", "mental", "Find the one correct path and reach the buzzer before time runs out, while the rules change from round to round.", "luck"),
          "pov": cc("Flee the Scene", "luck", "In heats, guess the correct path of tiles to reach the end.")},
    "5": {"hoh": cc("Jack the Dipper", "mental", "Look at a picture, buzz in first and answer correctly to knock out the other players."),
          "pov": cc("Elusive Target", "physical", "Shoot at a target for the highest score, then keep or swap the prizes, punishments and the Power of Veto.", "luck")},
    "6": {"hoh": cc("The Party Slasher", "luck", "Work out which of the hiding spots is safe. Pick the wrong one and you're out."),
          "pov": cc("OTEV the Hog Father", "mental", "Listen to OTEV's riddle, find the answer and get back. The last one back each round is out.")},
    "7": {"hoh": cc("Mystere Express", "endurance", "Hang on to a moving wall for as long as you can."),
          "pov": cc("Wine to Die For", "luck", "Guess who drank the \"poisoned\" drink.", "mental")},
    "8": {"hoh": cc("Mystere Moments", "mental", "Watch a set of videos, then answer questions about them."),
          "pov": cc("Charcuterie Protection Agency", "physical", "Stack objects and solve a puzzle while keeping your hourglass timer refilled.", "mental")},
    "9": {"hoh": cc("Mastermind's Maniacal Maze", "physical", "Move an object through a maze to release it."),
          "pov": cc("BB Comics", "mental", "Look through a window at a series of comics and recreate them below.")},
    "10": {"hoh": cc("The Last Zing: The True Story of Zingbot's Demise", "mental", "A Zingbot-themed competition: watch the story of Zingbot's demise, then answer questions about it."),
           "pov": cc("BB CSI", "physical", "Balance on a giant seesaw while moving balls from one end to the other.")},
    "10de": {"hoh": cc("Wretched Reactor", "physical", "Roll balls across a flat platform and knock them off in the fastest time."),
             "pov": cc("Masterfind", "mental", "Watch a short performance, then answer questions about it.")},
    "F5": {"hoh": cc("Torturous Trial", "endurance", "Use a long, flexible pole to hold an object up against a plaque for as long as you can."),
           "pov": cc("Masterpieces", "physical", "Use oversized tweezers to stack tiny objects into a tower.")},
    "F4": {"hoh": cc("ForensiScope", "luck", "Roll a die so it lands on a specific face on the final platform.", "physical"),
           "pov": cc("Organized Crime", "mental", "Work out on which day each event of the season happened.")},
}

spec = dict(
    prize="$750,000",
    americasFavorite={"prize": "$50,000"},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [10, 11], "deMinActive": 4},
    special={
        # Premiere night: The Mastermind, the two group competitions, the Mystery Houseguest and the Secret Accomplice
        "mastermind": {
            "mysterySlot": 16,       # the returning player (Rachel Reilly) enters after the group competitions
            "accompliceSlot": 1,     # the Secret Accomplice (Amy Bingham)
            "powersUntil": 8,        # the BB Buy-Off and the Week 2 powers can be used through Week 8 (the pre-jury)
            "introText": "The Mastermind has kidnapped Julie and stolen the HoH Relic! The houseguests split into two groups of eight: one group must save Julie, and the other must reclaim the Relic.",
            "groups": [
                {"kind": "relic", "name": "Reclaim the Relic",
                 "comp": cc("Reclaim the Relic", "luck", "Search the house for the right item to reclaim the HoH Relic.", "mental"),
                 "text": "{name} reclaims the HoH Relic and will choose the four houseguests who play in the first Head of Household competition."},
                {"kind": "buyOff", "name": "BB Buy-Off",
                 "comp": cc("Save Julie", "physical", "Build a bridge from two planks of different lengths to reach Julie and save her."),
                 "text": "{name} saves Julie and wins $10,000. Secretly, {name} can use the money once before the jury phase to buy their way off the block."}],
            "mysteryText": "A returning player has been hiding in plain sight: {name} joins the game as the Mystery Houseguest!",
            "accompliceText": "One of the 16 new houseguests is The Mastermind's Secret Accomplice. If the house names them with a majority vote, they're evicted on the spot. If not, they join the game as the 17th houseguest and their identity stays secret.",
            "buyOffText": "{name} pays the $10,000 to {hoh} and buys their way off the block. {hoh} must name a replacement on the spot.",
            "expireText": "The jury phase begins, so the unused powers expire: {list}."},
        # Week 2: secret powers inside the HoH competition
        "secretPowers": {
            "week": 2,
            "powers": [
                {"kind": "interrogation", "name": "HOH Interrogation Power",
                 "text": "Once before the jury phase, {name} can try to take over another player's HoH. The HoH then interrogates the house: if they work out who it is, they stay in power; if not, they're dethroned and {name} becomes HoH."},
                {"kind": "competitor", "name": "Mystery Competitor Power",
                 "text": "If {name} is nominated before the jury phase, {name} can summon a former houseguest to take one of the randomly drawn Veto spots. If they win, {name} gets the Power of Veto."},
                {"kind": "mysteryVeto", "name": "Mystery Veto Power",
                 "text": "Once before the jury phase, at the end of a Veto meeting, {name} can play a solo Veto competition for a second Power of Veto."}],
            "guest": {"name": "Kaycee Clark", "desc": "Big Brother 20 winner", "skill": {"physical": 0.85, "mental": 0.7, "endurance": 0.8}},
            "mysteryVetoComp": cc("The Case of the Mystery Veto", "mental", "A solo competition: pass the puzzle pieces through a barrier and finish the puzzle before time runs out."),
            "introText": "Hidden inside this Head of Household competition are three secret powers. Each player goes for HoH or for one of the powers. The outgoing HoH can only go for a power."},
        # Weeks 1-10 (first eviction of Week 10): three nominees and the BB Block Buster
        "aiArena": {"weeks": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "name": "BB Block Buster",
                    "comps": {
                        "1": cc("Ransom Note", "mental", "Unscramble the words to reveal the hidden phrase."),
                        "2": cc("Puzzling Prints", "mental", "Fit a set of shapes into the right outline in the fastest time.", "physical"),
                        "3": cc("Study The Study", "mental", "Race to find what's different in the pictures and mark the right answer."),
                        "4": cc("Safe Crackers", "physical", "Roll balls down a winding track and land them in the holes."),
                        "5": cc("Jumbo Gemstones", "mental", "Rearrange the giant discs so they match and are in order."),
                        "6": cc("Settle the Score", "physical", "Roll a ball down a ramp full of obstacles for the highest score."),
                        "7": cc("Hilltop Heist", "mental", "Move blocks around to guide the ball to the goal.", "physical"),
                        "8": cc("Forensic Frenzy", "physical", "Get the right number of coloured balls into your container the fastest."),
                        "9": cc("Key to Safety", "physical", "Untie a series of knots in the fastest time."),
                        "10": cc("Steal Power Orbs for the Mastermind So He Can Bring His Lair On-Line", "physical", "Aim balls down a tube before time runs out.")},
                    "endText": "That was the final BB Block Buster of the season. From now on the Head of Household nominates two houseguests."},
        # Week 9: the White Locust Resort special elimination
        "whiteLocust": {
            "week": 9,
            "immunity": cc("Survive the White Locust", "physical", "Shoot as close to the target as you can. The winner is safe and starts the call-out chain."),
            "chain": cc("Mastermind's Maniacal Maze", "physical", "Move an object through a maze to release it before time runs out."),
            "introText": "Welcome to the White Locust Resort, hosted by Tyler Crispen. By the end of the stay, one houseguest won't be checking out.",
            "chainText": "The safety winner calls someone out. They must finish the maze in time or be evicted on the spot; if they make it, they call out the next player, who gets less time. The fastest finisher becomes the new Head of Household."},
        "haveNots": hn([1, 2, 3, 7, 8], counts={"1": 4, "2": 3, "3": 2, "7": 3, "8": 3})},
    weeks=weeks,
    finalHoh=[
        cc("Locate the Lair", "endurance", "Hang on to a moving object as it swings back and forth. The last one holding on wins Part 1."),
        cc("Unmask the Mastermind", "physical", "The two players who lost Part 1 knock down giant billboards, then rebuild the puzzle to unmask The Mastermind.", "mental"),
        cc("Perjury Duty", "mental", "Finish the statements the jurors made. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "A Summer of Mystery", "sidebar": "The Twist",
         "text": "The Big Brother house has become a suspense-filled hotel full of secrets and hidden passageways, and The Mastermind is behind it all."},
        {"week": 1, "after": "start", "title": "BB Block Buster", "sidebar": "Block Buster Twist",
         "text": "The Head of Household nominates three houseguests. On eviction night the final nominees play the BB Block Buster, and the winner is safe."},
        {"week": 9, "after": "start", "title": "The Mastermind's Month of Mayhem", "sidebar": "Month of Mayhem",
         "text": "With less than a month to go and nine houseguests left, The Mastermind will take three \"sacrifices\" to make sure only three houseguests are left on finale night."},
        {"week": 10, "after": "start", "title": "Double Eviction", "sidebar": "Mayhem: Part 2",
         "text": "The Mastermind strikes again: after the final Block Buster eviction, a Double Eviction follows straight away."},
        {"week": 11, "after": "start", "title": "The Mastermind's Sanctum", "sidebar": "The Sanctum",
         "text": "The Mastermind takes control of the week. Every competition and ceremony happens in his Sanctum at random times, the nominees are named with voodoo dolls, and the voters publicly stab the doll of the houseguest they want to evict. There are two evictions this week."}
    ],
    social={})

if __name__ == '__main__':
    build(27, spec)
    print('built bb27')
