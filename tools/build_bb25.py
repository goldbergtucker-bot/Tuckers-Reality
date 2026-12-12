"""Rebuilds the season-specific part of the BB25 config (keeps its cast block).
Run: python3 tools/build_bb25.py

Sources: Big Brother Wiki "Big Brother 25 (US)" (Twists, Have/Have-Not History,
Competition History, Voting History), the wiki's competition-format pages
(Kaitlyn's Puzzle, Feel The Burn, Sequence Explosion, The Wall, Only One Path,
Giddy Up, Hide and Seek, Shootout, Rollin' in the Dough, Pressure Cooker,
Roll It Down, Knockout, Microbrews, What Did They Just Do?, Yankee Swap,
Slippery Slope, Somewhere Over The Veto, Seesaw, Pull Some Strings,
The Black Box, The Haunting, Getting Loopy, OTEV, BB Comics, Dizzy Discs,
HouseguestsOnly.com, Snapshot Shuffle, BB Flix & Chill, Big Top Drop,
Carnival Quick Shot, Stacking, Cover Your Days, Swing Slam Dunk,
What Competition Was That?, Jury Statements) and its twist pages
(Previously Evicted Contestant, The Walking Dead, Invisible HOH,
Double Power of Veto, Nomination Competition).
See docs/big-brother-25-historical-accuracy-audit.md."""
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
    "1": {"hoh": cc("Crash Course in Comics", "mental", "Comic-verse. Find the one correct path across the board and reach the buzzer before time runs out."),
          "pov": cc("Atomic Wedgie", "physical", "Humili-verse. Ride a bucking podium to earn time, then race to stack objects on a pedestal before the clock runs out.")},
    "2": {"hoh": cc("Escape The Nether Region", "luck", "Scary-verse. A game of hide and seek: each hiding zone only holds so many houseguests, and anyone caught is out.", "mental"),
          "pov": cc("Twisted Tasks", "mental", "Scramble-verse Power of Veto competition.")},
    "3": {"hoh": cc("Snot-a-Winner", "physical", "Humili-verse. Shoot for the highest point value."),
          "pov": cc("Cock-a-Doodle Zoom", "physical", "Comic-verse. Crawl through goo to collect items. The winner has to wear a superhero chicken costume for a week.")},
    "4": {"hoh": cc("Revenge of the Pressure Cooker", "endurance", "Scary-verse. Houseguests hold a button inside a box. The last one still holding on wins."),
          "pov": cc("Artifact Stack", "physical", "Comic-verse Power of Veto competition.")},
    "5": {"hoh": cc("BB Odd Couples", "mental", "Scramble-verse. Look at a picture, buzz in first and answer correctly to knock out the other players."),
          "pov": cc("Sludge Stackers", "physical", "Comic-verse. Use oversized tweezers to stack tiny objects into a tower.")},
    "6": {"hoh": cc("Name That Toot", "mental", "Humili-verse. Watch a performance, then answer questions about it."),
          "pov": cc("Buddy Ball", "luck", "Pick, keep or swap prizes, punishments and the Power of Veto.", "mental")},
    "7": {"hoh": cc("Attack of the 50 Foot Meatball", "endurance", "Comic-verse. Hang on to a moving wall for as long as possible."),
          "pov": cc("Sweaty Scrimmage", "physical", "Scramble-verse. Collect a product from a bucket, slide down your lane and fill a container to free a ball.")},
    "7de": {"hoh": cc("Soul Mates", "mental", "Scary-verse. Look at a dating-profile picture, buzz in first and answer correctly."),
            "pov": cc("Monster Kill", "physical", "Race over obstacles to grab objects and bring them back to your station.")},
    "9": {"hoh": cc("We Come in Pieces", "mental", "Comic-verse. Pass puzzle pieces through a barrier and complete the puzzle on the other side in the fastest time."),
          "pov": cc("BB Exorcism", "mental", "Scary-verse. Search the dark house for the objects that complete the mission.", "physical")},
    "10": {"hoh": cc("Humili-Gram", "mental", "Humili-verse. Watch a set of video clips, then answer questions about them."),
           "pov": cc("OTEV the Zinging Robot", "mental", "Scramble-verse. Listen to OTEV's riddle, find the answer in the yard and get back. The last one back each round is out.")},
    "11": {"hoh": cc("BB Comics", "mental", "Comic-verse. Look through a window at a series of comics and recreate them below."),
           "pov": cc("Superhero Training Academy", "endurance", "Hold on to a rope while your disc spins and an arm tries to knock you off. The last one standing wins the first Power of Veto.")},
    "12": {"hoh": cc("Johnny Mac: Demented Dentist", "mental", "Scary-verse. Read the clues and match each houseguest to the right stand."),
           "pov": cc("Embarrassing Expedition", "mental", "Humili-verse. Put the photos in the order they happened in the fastest time.")},
    "12de": {"hoh": cc("Triple Feature", "mental", "Scramble-verse. Look at a set of movie posters and pick the right one from the clues."),
             "pov": cc("Drive-In Drop", "physical", "Aim balls down a tube before time runs out.")},
    "F5": {"hoh": cc("Superhero Smackdown", "physical", "Comic-verse. Roll balls across a platform and knock them into place in the fastest time."),
           "pov": cc("Swamp Slasher", "physical", "Scary-verse. Stack items on a small podium, then race back to stack more without the tower falling.")},
    "F4": {"hoh": cc("Chenbot Volume #1", "mental", "Comic-verse. Watch a performance by the Chenbot, then answer questions about it."),
           "pov": cc("Scrambled Timeline", "mental", "Scramble-verse. Work out on which day each event of the season happened.")},
}

spec = dict(
    prize="$750,000",
    americasFavorite={"prize": "$50,000"},
    format={"jurySize": 7, "finalHohParts": 3, "doubleEvictions": [7, 12]},
    special={
        # Premiere: four Nomination Competitions (one per universe) before any HoH is crowned
        "nomComps": {"week": 1, "exclude": ["Cirie Fields"],
                     # Groups by gender, as on premiere night: the women played Kicking Butt and Goo-Pocalypse, the men Puzzling Headlines and Hold On Fright
                     "genders": ["f", "m", "f", "m"],
                     "comps": [cc("Kicking Butt", "physical", "Humili-verse. Do a set of reps against the clock. The last finisher is nominated.") | {"verse": "Humili-verse"},
                               cc("Puzzling Headlines", "mental", "Scramble-verse. Pass puzzle pieces through a barrier and solve the puzzle. The last finisher is nominated.") | {"verse": "Scramble-verse"},
                               cc("Goo-Pocalypse", "mental", "Comic-verse. Watch a sequence of patterns and repeat it. The last finisher is nominated.") | {"verse": "Comic-verse"},
                               cc("Hold On Fright", "endurance", "Scary-verse. Hang on to a sideways moving wall. The first to fall is nominated.") | {"verse": "Scary-verse",
                                   "loserText": "{name} is also dragged into the Nether Region for a few hours."}],
                     "lateTitle": "The 17th Houseguest", "lateSidebar": "17th Houseguest",
                     "lateText": "After the Nomination Competitions, a surprise 17th houseguest joins the game: Survivor legend Cirie Fields. Her son, Jared Fields, is already in the house."},
        "nether": {"week": 2, "title": "The Nether Region", "sidebar": "Nether Region", "sidebar2": "Nether Region 2"},
        # Week 4: America votes four houseguests into a secret competition for the Power of Invincibility
        "gifts": {"4": {"name": "Power of Invincibility", "kind": "invincibility", "evictions": 2, "pick": "americaTop", "players": 4,
                        "sidebar": "Power of Invincibility", "title": "BB Power of Invincibility",
                        "comp": cc("Power Path", "physical", "Roll balls down a winding track and try to land them in the holes. America voted for the four players."),
                        "text": "{name} wins the Power of Invincibility! At either of the next two evictions, {name} can secretly save the evicted houseguest (or themselves) and bring them straight back into the game, or let the power expire."}},
        # Week 7 Double Eviction: both evictees become Big Brother Zombies; Week 8 has no competitions or eviction
        "zombies": {"week": 7, "title": "Big Brother Zombies", "sidebar": "BB Zombies",
                    "rumble": cc("Resurrection Rumble", "physical", "Three rounds on a giant seesaw, moving balls from one end to the other. The winner decides which zombie plays Do or Die."),
                    "doOrDie": cc("Do or Die", "physical", "A solo, timed competition: pull two ropes to roll a ball up the board into the zombie's hand. Finish in time and your game is resurrected; fail and the other zombie comes back instead.")},
        # Week 11 Comic-Week: an Invisible HoH and two Vetoes
        "comicWeek": {"week": 11, "invisible": True, "multiplicity": True, "invisibleName": "Power of Invisibility",
                      "pov2": cc("Time to Take Flight", "luck", "The first Veto winner hangs in the air for as long as possible. Everyone else guesses how long they'll last, and the closest guess wins the second Power of Veto.")},
        "haveNots": hn([1, 3, 4, 6], counts={"1": 4, "3": 3, "4": 3}, allWeeks=[6],
                       allText="It's Humili-week! Every houseguest except the Head of Household is a Have-Not, taking turns sleeping in the Have-Not room.",
                       punishmentText="Before leaving the Humili-verse Have-Not room, a Have-Not spins a wheel to see how many times the butt-kicking machine gets them.")},
    weeks=weeks,
    finalHoh=[
        cc("When Universes Collide", "endurance", "All multiverses. Swing back and forth on a disc and hang on to your rope. The last one hanging on wins Part 1."),
        cc("Multiverse Mix-Up", "mental", "The two players who lost Part 1 put the season's competitions in the order they happened."),
        cc("Jury Verse", "mental", "Finish the statements the jurors made. The winner becomes the Final Head of Household.")
    ],
    twists=[
        {"week": 1, "after": "start", "title": "The BB Multiverse", "sidebar": "The Twist",
         "text": "Danielle Reyes, Britney Haynes and Frankie Grande broke into the Big Brother house with a time laser and accidentally cracked open the BB Multiverse. Four universes (the Scramble-verse, the Humili-verse, the Comic-verse and the Scary-verse) can twist the game at any time. On premiere night the houseguests compete to avoid being nominated before any HoH is crowned."},
        {"week": 2, "after": "start", "title": "The Nether Region", "sidebar": "Nether Region Twist",
         "text": "The houseguests will send each other into the Nether Region this week. The runner-up in the HoH competition sends someone in, and that houseguest is safe. Later, they have to send someone else in, who can't be picked to play for the Veto."},
        {"week": 3, "after": "hoh", "title": "Snot-a-Winner", "sidebar": "Snotted", "feature": "hoh",
         "text": "Humili-verse punishment: for 24 hours, {hoh} gets snotted at random times and has to pick another houseguest to take it with them every time."},
        {"week": 3, "after": "pov", "title": "Cock-a-Doodle Zoom", "sidebar": "Chicken Costume", "feature": "pov",
         "text": "Comic-verse punishment: {pov} has to wear a superhero chicken costume for a week."},
        {"week": 4, "after": "start", "title": "BB Power of Invincibility", "sidebar": "Invincibility Vote",
         "text": "America votes for a Comic-verse superpower. The four houseguests with the most votes will play a secret competition for the Power of Invincibility."},
        {"week": 6, "after": "start", "title": "Humili-week", "sidebar": "Humili-week",
         "text": "Week 6 is Humili-week. Everyone except the new HoH is a Have-Not, the houseguests have to announce every trip to the bathroom, and at the nomination ceremony the HoH names who is safe by hitting them in the face with a pie."},
        {"week": 7, "after": "start", "title": "Scary Week", "sidebar": "Scary Week",
         "text": "The jury is going old school: it will have seven members instead of nine. Scary Week ends with a Double Eviction, and the two houseguests evicted that night are in for a scare."},
        {"week": 11, "after": "start", "title": "BB Comic-Week", "sidebar": "Comic-Week",
         "text": "BB Comic-Week unleashes superpowers all week long: the Power of Invisibility (the HoH is secret) and the Power of Multiplicity (two Powers of Veto)."}
    ],
    social={"relationships": {"Cirie Fields|Jared Fields": 6}})

if __name__ == '__main__':
    build(25, spec)
    print('built bb25')
