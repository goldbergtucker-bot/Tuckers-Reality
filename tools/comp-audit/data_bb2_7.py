"""Verified competition corrections for BB2-BB7. Run: python3 tools/comp-audit/data_bb2_7.py"""
from _lib import Season

EXTRA = ("This week only exists in the simulation. On the real show one houseguest left without a normal "
         "eviction, so there was no matching competition. The label is internal, not a real competition name.")

# ---------------- BB2 ----------------
s = Season(2)
s.fix('weeks.1.hoh', 'HoH', 'Name styled as on the Big Brother Wiki; description rewritten from the sources.',
      name='Wheel Of First Impressions', type='luck',
      desc='A wheel picks two adjectives, and the spinner names the two housemates who fit them best. The rest of the house votes on which of the two stays in. Players are voted out one by one until the last houseguest left becomes Head of Household.',
      note='Wikipedia writes "Wheel of First Impressions". Category: luck, because the outcome rests on the house vote rather than a skill.')
s.fix('weeks.2.hoh', 'HoH', 'Description clarified.', desc='Blindfolded houseguests answer questions about their housemates by stepping off their mat or staying on it. A wrong answer eliminates you; the last houseguest left wins.')
s.ok('weeks.3.hoh', 'HoH')
s.fix('weeks.4.hoh', 'HoH', 'Name changed to the Big Brother Wiki spelling.', name='Higher/Lower',
      desc='Houseguests stand on a three-step staircase. For each question they step up or down to show whether the real answer is higher or lower than the number given. Wrong answers are eliminated.',
      note='Wikipedia calls it "Higher or Lower".')
s.fix('weeks.5.hoh', 'HoH', 'Description clarified.', desc='Houseguests turn a cube printed with their housemates\' faces to answer questions about the evicted houseguests and the outgoing Head of Household. Wrong answers are eliminated.')
s.fix('weeks.6.hoh', 'HoH', 'Description clarified.', desc='A shuffleboard-style game: houseguests slide a key down a long two-lane board toward markers for each room. The key that stops closest to the Head of Household room wins.')
s.fix('weeks.7.hoh', 'HoH', 'Description matched to the sources.',
      desc='Played in two rounds. First, houseguests answer questions with state names by steering remote-control cars into poles. The survivors then drive the cars through an obstacle course with one obstacle for each evicted houseguest\'s home state.',
      type='mental', type2='physical', note='On the real show this was the Week 8 HoH (Week 7 had no HoH after Justin\'s expulsion). The simulator has no expulsion, so it runs one week earlier here.')
s.fix('weeks.8.hoh', 'HoH', 'Generic default name replaced with an internal label.', add=True, name='Extra Week Head of Household', type='mental',
      desc=EXTRA, status='internal label', nameOk=False, note='The simulator showed a generic made-up name ("Hang Tight") here before.')
s.fix('weeks.F4.hoh', 'HoH', 'Description clarified.', desc='The final four lie on a water bed holding their key. The last houseguest still holding on becomes Head of Household.')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Renamed to match the unnamed listing on the Big Brother Wiki.', name='Final HoH Part 1', status='verified (unnamed)',
      desc='The final three hear an adjective a former houseguest used and pick which housemate it describes. Each right answer scores a point.')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Renamed to match the unnamed listing on the Big Brother Wiki.', name='Final HoH Part 2', status='verified (unnamed)',
      desc='A six-minute obstacle course of household chores. Each finished task scores a point, and the two highest combined scores after Parts 1 and 2 go to the final round.')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Renamed to match the unnamed listing on the Big Brother Wiki.', name='Final HoH Part 3', status='verified (unnamed)',
      desc='The two finalists answer seven questions about the evicted houseguests\' experiences in the house. The winner becomes the Final Head of Household.')
s.info('Luxury', 'Dirty Dozen, Birds Eye View, Ride the Bull, Cross Dressing, Spinning Discs, Rescue 911, All the News That Fits, Blockbuster, The Great Escape, Fire and Ice, Crack the Code',
       'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.food({'1':'All Stuffed Up','2':'Pound of Flesh','3':'Catch of the Day','4':'Food Pyramid','5':'The Perfect Meal','6':'A Is For Apple','7':'An Offer Almost Too Good to Refuse','8':'Big Brother Jenga','9':"Shop 'til You Drop"})
s.save()

# ---------------- BB3 ----------------
s = Season(3)
s.fix('special.returnTwist.comp', 'Re-entry competition', 'Description matched to the sources; label kept as internal.',
      status='internal label', nameOk=False, type='endurance',
      desc='The first four evictees each say how much they would give up to get back in the house. The two who agree to give up the most go to a house vote, and the winner re-enters the game.',
      note='The real challenge has no documented name. On the real show the house voted 5-2 for Amy over Eric; the simulator decides it with a competition.')
s.fix('weeks.1.hoh', 'HoH', 'Description matched to the sources.', name='Wheel Of First Impressions',
      desc='Houseguests pick which of their housemates best fit descriptions, and a spin of the wheel decides who must eliminate one of their picks. The last houseguest standing wins.',
      note='Wikipedia writes "Wheel of First Impressions".')
s.fix('weeks.1.pov', 'Silver PoV', 'Description matched to the sources.',
      desc='Houseguests shoot balls at cardboard cutouts of their housemates. Three hits eliminate that houseguest\'s cutout, and the last houseguest standing wins the Silver Power of Veto.')
s.fix('weeks.2.hoh', 'HoH', 'Description matched to the sources.', desc='For each item, houseguests pick up the symbol of the room it came from. Wrong answers are eliminated.')
s.fix('weeks.2.pov', 'Silver PoV', 'Description matched to the sources.', desc='Houseguests trade sealed boxes back and forth. Whoever is holding the box with the Veto at the end wins it.')
s.fix('weeks.3.hoh', 'HoH', 'Description matched to the sources.', desc='Blindfolded houseguests answer true-or-false questions by raising a paddle. Wrong answers are eliminated, and a tiebreaker decides the winner.')
s.fix('weeks.3.pov', 'Silver PoV', 'Description matched to the sources.', desc='Houseguests knock balls printed with their housemates\' faces into the pockets of an oversized pool table. Knocking in a ball eliminates that houseguest; the last one left wins.')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests use paddles to answer questions about the evicted houseguests. A wrong answer eliminates you, and a tiebreaker decides the winner.')
s.fix('weeks.4.pov', 'Silver PoV', 'Description matched to the sources.', desc='Houseguests take turns stepping onto squares, which flip over behind them. A player with no legal move left is eliminated, and the last one standing wins.')
s.fix('weeks.5.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests roll balls down a long runway. Any ball that rolls off the runway eliminates its owner, and the ball that stops closest to the end wins.')
s.fix('weeks.5.pov', 'Silver PoV', 'Description matched to the sources.', desc='Houseguests put snapshots of past house events in the right order. Only a perfect order lets you advance, and the fastest perfect order wins.')
s.fix('weeks.6.hoh', 'HoH', 'Added the real competition (the simulator showed a generic name).', add=True, name='HouseGuest Soup', type='endurance',
      desc='Houseguests sit in a tub of dirty water. Standing up, leaving the tub or falling asleep eliminates you, and the last houseguest left wins.', nameOk=False)
s.fix('weeks.6.pov', 'Silver PoV', 'Name changed to the Big Brother Wiki form; description matched to the sources.', name='A Slippery Proposition',
      desc='Houseguests slide on their stomachs down a slick track toward a line. Crossing the line eliminates you, and the closest to the line without crossing wins.',
      note='Wikipedia calls it "Slippery Proposition".')
s.fix('weeks.7.hoh', 'HoH', 'Description clarified.', desc='Houseguests match quotes to the evicted houseguests who said them. Wrong answers are eliminated.')
s.fix('weeks.7.pov', 'Silver PoV', 'Description matched to the sources.', desc='Each houseguest has a painted gnome hanging by a rope. Answering a multiple-choice question correctly lets you cut a rope; the last houseguest whose gnome is still hanging wins.',
      note='The sources disagree on whose gnome drops on a correct answer; the description keeps to what both agree on.', status='partially verified')
s.ok('weeks.8.hoh', 'HoH')
s.fix('weeks.8.pov', 'Silver PoV', 'Description clarified.', desc='Houseguests race through an obstacle course while balancing the Veto on their heads. The fastest time wins.')
s.fix('weeks.9.hoh', 'HoH', 'Name changed to the sources\' spelling.', name='Freezeframe',
      desc='Houseguests watch clips of past house events, frozen before the end, and choose what happened next. Wrong answers are eliminated.')
s.fix('weeks.9.pov', 'Golden PoV', 'Description matched to the sources.', desc='The first Golden Power of Veto. Houseguests cross a floor criss-crossed by lasers; touching a beam costs you. The best run wins.', status='partially verified',
      note='The scoring detail is not documented; the sources only say players had to avoid the lasers.')
s.fix('weeks.10.hoh', 'HoH', 'Description matched to the sources.', desc='The final four answer number-based questions about each other. The closest answers score, and the most points wins.')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Description kept; endurance format confirmed.', status='partially verified',
      note='The sources confirm HoH Lifeboat was Part 1 but give few details.')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Description kept.', status='partially verified', note='Sources confirm the name and that it was Part 2.')
s.ok('finalHoh.2', 'Final HoH Part 3')
s.info('Luxury', 'Luau Luxury, Surf\'s Up and unnamed luxury competitions',
       'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.food({'2':'Architectural Digestion','3':'Gastronomic Batik','4':'I Can Eat Anything Better Than You','5':'Ballast','6':'Whirlwind Booth','7':'Making the Donuts','8':'Sweet Surprise','9':'Dinner Party From Hell','10':'Squeeze Play'})
s.save()

# ---------------- BB4 ----------------
s = Season(4)
s.fix('weeks.1.hoh', 'HoH', 'Description matched to the sources.', type='endurance',
      desc='Houseguests compete with a partner in an endurance challenge. The last pair standing wins, and the Head of Household is chosen from that pair.',
      status='partially verified', note='On the real show Alison and Nathan tied and Scott picked Nathan.')
s.ok('weeks.1.pov', 'PoV', status='name verified', note='Mechanics not documented in the sources.')
s.fix('weeks.2.hoh', 'HoH', 'Description clarified.', desc='Houseguests predict how the majority of the house will answer each question. Anyone in the minority is eliminated.')
s.ok('weeks.2.pov', 'PoV', status='name verified', note='Mechanics not documented in the sources.')
s.fix('weeks.3.hoh', 'HoH', 'Name changed to the Big Brother Wiki spelling.', name='Everything In 3\'s',
      desc='Houseguests face off three at a time in rounds of questions. The player who answers best in each group moves on.', status='partially verified',
      note='Wikipedia writes "Everything In Three\'s".')
s.fix('weeks.3.pov', 'PoV', 'Name kept from the Big Brother Wiki.', status='partially verified',
      note='Wikipedia leaves this veto unnamed. The Big Brother Wiki lists "Niagara Balls".')
s.fix('weeks.4.hoh', 'HoH', 'Capitalization matched to the Big Brother Wiki.', name='Around The Water Cooler',
      desc='Houseguests have one minute to stack as many cans as they can by dropping them into a tube. The tallest stack wins.')
s.fix('weeks.4.pov', 'PoV', 'Capitalization matched to the Big Brother Wiki.', name='Snake In The Grass', status='name verified', note='Mechanics not documented in the sources.')
s.ok('weeks.5.hoh', 'HoH')
s.ok('weeks.5.pov', 'PoV', status='name verified', note='Mechanics not documented in the sources; the description explains how Quoridor is played.')
s.ok('weeks.6.hoh', 'HoH')
s.ok('weeks.6.pov', 'PoV', status='name verified', note='Mechanics not documented in the sources.')
s.ok('weeks.7.hoh', 'HoH', status='name verified', note='Mechanics not documented in the sources.')
s.fix('weeks.7.pov', 'PoV', 'Name changed to the Big Brother Wiki form.', name='An Offer You Can\'t Refuse', status='partially verified',
      note='Wikipedia does not name this veto. The old name "An Offer You Must Refuse" is not in any source.')
s.ok('weeks.8.hoh', 'HoH', status='name verified', note='Mechanics not documented in the sources.')
s.fix('weeks.8.pov', 'PoV', 'Name changed to the Big Brother Wiki form.', name='Where in the World is Jun?',
      desc='Houseguests have to work out where Jun went during her trip out of the house.', status='partially verified')
s.fix('weeks.9.hoh', 'HoH', 'Generic default name replaced with an internal label.', add=True, name='Extra Week Head of Household', type='mental', desc=EXTRA, status='internal label', nameOk=False)
s.fix('weeks.9.pov', 'PoV', 'Generic default name replaced with an internal label.', add=True, name='Extra Week Power of Veto', type='mental', desc=EXTRA, status='internal label', nameOk=False)
s.ok('weeks.F4.hoh', 'HoH', status='name verified', note='Mechanics not documented in the sources.')
s.fix('weeks.F4.pov', 'Diamond PoV', 'Name changed to the Big Brother Wiki listing.', name='Final Veto',
      desc='The season\'s last veto competition. The winner holds the Diamond Power of Veto, which lets them save a nominee and name the replacement themselves.', status='partially verified')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Capitalization matched to the Big Brother Wiki.', name='On The House', status='partially verified')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Description matched to the sources.', desc='The two players who lost Part 1 face off in a challenge about events that happened in the house.', status='partially verified')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Description matched to the sources.', desc='The finalists answer questions about the exes in the house. The most correct answers wins, with a tiebreaker if needed. The winner becomes the Final Head of Household.')
s.info('Luxury', 'Spin-O-Matic, Foam Party, Attack Of The Gnomes, Escape From Big Brother, Runaway Jury',
       'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.food({'1':'X Marks The Spot','2':'Clash Of The Casseroles','3':'Paratroopers','4':'Laying Pipe','5':'50 Ways To Cook A Houseguest','6':'Clambake From Hell','8':'Big Brother Ball Room','9':'Mexotic Dinner'})
s.save()

# ---------------- BB5 ----------------
s = Season(5)
s.fix('weeks.1.hoh', 'HoH', 'Description and category matched to the sources.', type='mental', type2='endurance',
      desc='Houseguests answer questions while their partners walk on treadmills that speed up with every miss. Pairs drop out until one is left, and a tiebreaker question decides the Head of Household.')
s.fix('weeks.1.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests toss hula hoops at a flamingo, scoring points by where they land. A player who can\'t match a challenger\'s score is eliminated.')
s.ok('weeks.2.hoh', 'HoH')
s.ok('weeks.2.pov', 'PoV')
s.fix('weeks.3.hoh', 'HoH', 'Name changed to the Big Brother Wiki form.', name='High, Low',
      desc='Houseguests step up or down a staircase to show whether a stated number is higher or lower than the true answer. Wrong answers are eliminated.', note='Wikipedia writes "High/Low".')
s.fix('weeks.3.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests read questionnaire answers that may be true or bluffed, and the others bet chips on whether each is true. The most chips after two rounds wins.')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests hold a finger on a button over the mouth of a life-size cutout while new rules are added. The last one holding on, after nearly nine hours, wins.')
s.fix('weeks.4.pov', 'PoV', 'Name changed to the full name in the sources.', name='This Little Piggy Won the Veto',
      desc='Houseguests drop ten chips among six ceramic pigs. The pig closest to 20 chips without going over decides the winner.')
s.ok('weeks.5.hoh', 'HoH')
s.ok('weeks.5.pov', 'PoV')
s.fix('weeks.6.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests launch a shuffleboard puck with rubber bands toward a blue target. The closest puck wins.')
s.ok('weeks.6.pov', 'PoV')
s.ok('weeks.7.hoh', 'HoH')
s.fix('weeks.7.pov', 'PoV', 'Name changed to the Big Brother Wiki listing.', name='Morph \'O\' Matic',
      desc='Houseguests work out which three houseguests\' faces were blended into each of six pictures. The fastest correct answers win.',
      note='Wikipedia calls this veto "Mug Shot". The Big Brother Wiki lists "Morph \'O\' Matic". The sources disagree; the Big Brother Wiki name is used.', status='sources disagree')
s.fix('weeks.8.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests putt in groups on an uphill course. The finalists then have 60 seconds to sink as many balls as they can, and the most wins.')
s.fix('weeks.8.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests use a water gun and a toolbox to free the Veto medallion from a block of ice. The first to free it wins.')
s.ok('weeks.9.hoh', 'HoH')
s.ok('weeks.9.pov', 'PoV')
s.ok('weeks.9de.hoh', 'HoH')
s.fix('weeks.9de.pov', 'PoV', 'Description and category matched to the sources.', type='physical', type2='mental',
      desc='Houseguests build a device to reach the keys that unlock a cage holding the Veto. The first one out wins.')
s.ok('weeks.10.hoh', 'HoH')
s.fix('weeks.10.pov', 'PoV', 'Description matched to the sources.', type='mental', type2='physical',
      desc='Houseguests wire together boxes showing the season\'s Heads of Household, nominees and Veto winners in the right order. The fastest correct chain wins.')
s.ok('finalHoh.0', 'Final HoH Part 1')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Description trimmed to what the sources confirm.', desc='The two players who lost Part 1 face off head to head.', status='partially verified', note='The mechanics are not documented.')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Description trimmed to what the sources confirm.', desc='The two finalists face off head to head. The winner becomes the Final Head of Household.', status='partially verified', note='The mechanics are not documented.')
s.info('Luxury', 'Margarita Madness, Admit One, The Web, Trashin\' the Fashion',
       'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.food({'1':'Hungry Hungry Helix','2':'Catapoultry','3':'Alphabet Soup','5':'Fast Times and Custard Pie','6':'Backyard Burger Bonanza','7':'Smoothies from Hell'})
s.save()

# ---------------- BB6 ----------------
s = Season(6)
s.fix('weeks.1.hoh', 'HoH', 'Internal label replaced with the Big Brother Wiki name.', name='Wipe Out',
      desc='Teammates stand on a surfboard, and anyone who steps off is out. The last team still on the board wins, and its last member standing becomes Head of Household.',
      note='Wikipedia leaves this competition unnamed. The old label "Surfboard Endurance" was not a real name.')
s.fix('weeks.1.pov', 'PoV', 'Description matched to the sources.', desc='Teams of two untangle a Veto symbol from knotted string and hang it on a pole. The first to finish wins.')
s.fix('weeks.2.hoh', 'HoH', 'Description matched to the sources.', desc='A fast quiz: answering wrong, or answering last, eliminates you.')
s.fix('weeks.2.pov', 'PoV', 'Description matched to the sources.', desc='Head to head, houseguests ride a zip line carrying cups of water to fill a box. The first to float the ball out of the box wins.')
s.fix('weeks.3.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests try to answer with the majority of the house. Anyone in the minority is eliminated, with a tiebreaker round at the end.')
s.fix('weeks.3.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests move in L-shaped steps like chess knights across a life-size chessboard. A player with no move left is out; the last one standing wins.')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests roll balls down a strip, aiming for the last hole. Dropping into a side hole eliminates you.')
s.fix('weeks.4.pov', 'PoV', 'Category corrected: it was a throwing game, not an endurance test.', type='physical',
      desc='Houseguests throw tennis balls at a television to change its channel and land on the right show.', status='partially verified',
      note='The scoring details are not documented.')
s.fix('weeks.5.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests buzz in to answer questions about house events. A correct answer lets you eliminate a rival.')
s.fix('weeks.5.pov', 'PoV', 'Name spelled as in the Big Brother Wiki; category corrected from physical to luck.', name='A Lotta Piñata', type='luck',
      desc='Houseguests drop candy into piñatas bearing each player\'s name. The piñata with the most candy without going over twenty wins.')
s.fix('weeks.6.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests keep a hand on a button inside a glass box. It lasts over 14 hours; eliminated players pick a reward or punishment box.')
s.fix('weeks.6.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests throw coasters printed with evicted houseguests\' faces onto a layered platform, scoring points for the right landings. The most points wins.')
s.ok('weeks.7.hoh', 'HoH')
s.fix('weeks.7.pov', 'PoV', 'Description matched to the sources.', desc='A hockey-themed veto: houseguests shoot pucks into a set of goals, and the fastest time wins.')
s.fix('weeks.7de.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests answer questions about items in the house. Wrong answers are eliminated.')
s.fix('weeks.7de.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests match pictures of houseguests to their secret partners. The fastest correct matches win.',
      note='The Big Brother Wiki table lists it as "Get Your Pairings"; its own text and Wikipedia use "Get Your Pairings Straight".')
s.fix('weeks.8.hoh', 'HoH', 'Name changed to the Big Brother Wiki form.', name='High, Low',
      desc='Houseguests step up or down a staircase to show whether a number is higher or lower than the true answer. Wrong answers are eliminated.', note='Wikipedia writes "High/Low".')
s.fix('weeks.8.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests dig through mud for keys that unlock Veto symbols. The first to unlock three wins; a fourth symbol opens a safe in the house.')
s.fix('weeks.9.hoh', 'HoH', 'Category corrected: it was a bowling-style rolling contest, not a quiz.', type='physical',
      desc='Houseguests roll a bowling ball down a long lane. The ball that rolls farthest without falling off wins.')
s.fix('weeks.9.pov', 'PoV', 'Category corrected: it was a wagering quiz, not dice.', type='mental', type2='luck',
      desc='Hosted by Holly King: houseguests wager on whether they can answer questions about past events. The highest total wins.')
s.fix('weeks.9de.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests answer questions about past comments by sliding magnets to one side of a board. Wrong answers are eliminated.')
s.fix('weeks.9de.pov', 'PoV', 'Name styled as in the Big Brother Wiki table.', name='Morph \'O\' Matic',
      desc='Houseguests work out which three houseguests were blended into each picture. The fastest correct answers win.', note='Elsewhere written "Morph-O-Matic".')
s.ok('weeks.10.hoh', 'HoH')
s.fix('weeks.10.pov', 'PoV', 'Name changed to the Big Brother Wiki form.', name='The Missing Link',
      desc='Houseguests build a chain of evicted houseguests\' faces from clues that each have more than one possible answer. The fastest correct chain wins.', note='Wikipedia writes "Missing Link".')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Description matched to the sources.', desc='The final three balance on a giant dial while holding a key overhead. Dropping the key or stepping off eliminates you.')
s.ok('finalHoh.1', 'Final HoH Part 2')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Description matched to the sources.', desc='The finalists guess how the evicted houseguests finished sentences about them, with a tiebreaker if needed. The winner becomes the Final Head of Household.')
s.info('Luxury', 'Big Brother Movie Marquee',
       'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.food({'2':'Snack Shack from Hell','3':'Will Spell for Food','4':{'name':'Matching the Munchies','type':'mental','desc':'Houseguests match the names of food items to fill in the blanks of a situation. Each right match wins food for one day of the week.'},'5':'Conveyer Belch'})
s.save()

# ---------------- BB7 ----------------
s = Season(7)
s.fix('weeks.1.hoh', 'Co-HoH', 'Description matched to the sources.', type='endurance', type2='physical',
      desc='Houseguests stand on a spinning platform while the other group throws a giant boulder to knock them off. The groups switch, and the last player standing from each group becomes Co-Head of Household.')
s.fix('weeks.1.pov', 'PoV', 'Name changed to the full name in the sources.', name='One Man\'s Trash Is Another Man\'s Veto',
      desc='Houseguests dig through trash from the first six seasons for hidden Veto symbols. The first to find six wins.')
s.fix('weeks.2.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests try to answer questions the way Alison answered them in her interview with Julie. Anyone whose answer differs is eliminated.')
s.fix('weeks.2.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests hit oversized golf balls around the backyard, earning or giving away balls depending on where they land. The last player with fewer than seven balls wins.')
s.fix('weeks.3.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests study still photos from earlier competitions, then answer questions about them. Wrong answers are eliminated.')
s.fix('weeks.3.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests accept punishments to stay in the competition. The last one still willing wins.')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Questions about quotes and definitions posted around the house. A right answer lets you eliminate a rival; a wrong answer eliminates you.')
s.fix('weeks.4.pov', 'PoV', 'Category corrected from endurance to mental.', type='mental',
      desc='Houseguests guess Big Brother phrases read backwards. A right answer lets you hand out punishments, and the first to three correct answers wins.')
s.fix('weeks.5.hoh', 'HoH', 'Capitalization matched to the Big Brother Wiki.', name='Caught In a Web',
      desc='Houseguests lie on a web suspended above the ground. The last one still on wins; the first five to fall each open an egg.')
s.fix('weeks.5.pov', 'PoV', 'Description and category corrected: houseguests earned points by taking punishments.', type='endurance',
      desc='Each houseguest stands in a personal grave. Accepting punishments earns points and accepting luxuries costs points. The most points wins.')
s.fix('weeks.6.hoh', 'HoH', 'Name changed to the Big Brother Wiki form.', name='The Ghosts of Big Brother Past',
      desc='Houseguests answer true-or-false questions about a séance. The last to buzz in each round is eliminated.',
      note='Wikipedia writes "The Ghost of Big Brother Past".')
s.fix('weeks.6.pov', 'PoV', 'Name changed to the full name in the sources.', name='Anything You Can Do, I Can Do Veto', type='physical', type2='mental',
      desc='Houseguests bid on how quickly they can complete tasks from past seasons. Failing a task you bid on eliminates you.')
s.fix('weeks.6de.hoh', 'HoH', 'Description matched to the sources.', desc='Questions based on a fan poll. Each correct answer lets you step forward, and the most steps wins.')
s.fix('weeks.6de.pov', 'PoV', 'Category corrected from luck to physical/mental.', type='physical', type2='mental',
      desc='Houseguests build a device to retrieve the keys from a gnome in the backyard. The first to finish wins.')
s.fix('weeks.7.hoh', 'HoH', 'Description matched to the sources.', desc='Multiple-choice questions. A wrong answer gets you hit in the face with a pie by the gnomes and knocks you out.')
s.fix('weeks.7.pov', 'PoV', 'Name changed to the Big Brother Wiki form.', name='Voo Doo Dolls', type='mental', type2='physical',
      desc='Houseguests hunt for voodoo dolls that match riddle descriptions of their housemates. The last to bring back a doll each round is eliminated.',
      note='Wikipedia writes "Voo Voo Dolls".')
s.ok('weeks.8.hoh', 'HoH')
s.ok('weeks.8.pov', 'PoV')
s.fix('weeks.8de.hoh', 'HoH', 'Description matched to the sources.', desc='Houseguests decide whether each quote was said by a male or a female houseguest. Wrong answers are eliminated.')
s.fix('weeks.8de.pov', 'PoV', 'Name changed to the Big Brother Wiki form.', name='I\'m Knots About Veto',
      desc='Houseguests untangle a long rope to free their Veto symbol. The first to free it wins.', note='Wikipedia writes "I\'m Knots About You".')
s.fix('weeks.9.hoh', 'HoH', 'Category corrected from physical to mental.', type='mental',
      desc='Houseguests guess the day each major event happened. Each day off moves them back a step, and the one closest to the end zone wins.')
s.fix('weeks.9.pov', 'PoV', 'Description matched to the sources.', desc='Houseguests solve a pattern of houseguests using clues from a puzzle. The fastest correct answer wins.')
s.ok('finalHoh.0', 'Final HoH Part 1')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Description trimmed to what the sources confirm.', desc='The two players who lost Part 1 face off head to head.', status='partially verified', note='The mechanics are not documented.')
s.ok('finalHoh.2', 'Final HoH Part 3', status='partially verified', note='The name is confirmed; the format follows the usual "Jury Statements" final round.')
s.info('Coup d\'État', 'Coup d\'État (secret phrase)', 'Won by guessing a secret phrase from three clues in the Diary Room. The simulator hands out the Coup itself rather than staging this contest.')
s.info('Luxury', 'Pit Stop',
       'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.food({'2':"Slop 'Til You Drop",'3':'Balanced Diet','4':'Food Fight','6':'Big Brother Bakery','8':'Birds and the Bees'})
s.save()
print('saved bb2-bb7')
