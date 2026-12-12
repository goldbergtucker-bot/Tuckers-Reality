"""Verified competition corrections for BB20-BB22. Run: python3 tools/comp-audit/data_bb20_22.py"""
from _lib import Season

EXTRA = ("This round only exists in the simulation, so there is no matching real competition. "
         "The label is internal, not a real competition name.")
WD = 'Wikipedia writes "%s"; the Big Brother Wiki competition table is used.'


def C(name, type, desc, type2=None):
    d = {'name': name, 'type': type, 'desc': desc}
    if type2: d['type2'] = type2
    return d


# ---------------- BB20 ----------------
s = Season(20)
s.fix('special.premiere.comps.0', 'Premiere safety (part 1)', 'Description matched to the sources.',
      desc='One group races to grab one of seven hidden folders. Whoever finds the "escape and play" folder advances to the final round.', type='physical')
s.fix('special.premiere.comps.1', 'Premiere safety (part 2)', 'Name kept from Wikipedia.', status='sources disagree', type='physical', type2='mental',
      desc='The other group collects falling block letters. The first to spell "HouseGuest" advances to the final round.',
      note='The Big Brother Wiki lists this round as "Title Unknown"; Wikipedia names it "HouseGuest CAPTCHA".')
s.fix('special.premiere.comps.2', 'Premiere safety (final)', 'Description matched to the sources.',
      desc='The two round winners face off in a web-surfing challenge. The winner decides who stays safe from the first eviction.', status='partially verified')
s.fix('special.hacker.comp', 'H@cker Competition', 'Generic fallback label kept internal; the real weeks use their own names.', status='internal label', nameOk=False)
s.fix('special.returnTwist.comp', 'Jury Battle Back', 'Generic label replaced with the real name.', name='Big Top Drop', nameOk=False,
      desc='The evicted jurors race to fill tubes with colored balls. The first to finish returns to the game.')
s.fix('special.gifts.1.0.reentry', 'Bonus Life', 'Description checked.', status='verified')
s.fix('weeks.1.hoh', 'HoH', 'Description matched to the sources.', type='mental', type2='physical',
      desc='Players move "deletion dots" into rivals\' tubes. Anyone whose tube reaches 10 dots is eliminated.')
s.fix('weeks.1.pov', 'PoV', 'Description added.', desc='Six players go through five elimination stages, ending in a race to put the "Sloda" flavors in the right order.')
s.fix('weeks.2.hoh', 'HoH', 'Description matched to the sources.', desc='Players launch balls into the town of San Brosé to "land a job". The highest salary wins.')
s.fix('weeks.2.pov', 'PoV', 'Name styled as in the Big Brother Wiki.', name='HouseguestsOnly.com', type='mental', type2='physical',
      desc='Players place former houseguests\' dating profiles at their ideal date locations. The fastest correct time wins.', note=WD % 'HouseGuestsOnly.com')
s.fix('weeks.3.hoh', 'HoH', 'Description matched to the sources.', desc='True-or-false questions eliminate players, and a number tiebreaker decides the last two.')
s.fix('weeks.3.pov', 'PoV', 'Name changed to the competition-history listing; category corrected to physical.', name='Mamma Mia Mayhem', type='physical', type2='endurance',
      desc='Players spin a disco ball to earn time, then race to build a tower of champagne glasses. The first to finish wins.',
      note='Wikipedia writes "Mamma Mia! Madness". The Big Brother Wiki competition history lists "Mamma Mia Mayhem".', status='sources disagree')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Players hold on to pegs on swaying trees while being sprayed. The last one holding on wins.')
s.fix('weeks.4.pov', 'PoV', 'Category corrected from physical to mental.', type='mental', type2='endurance',
      desc='Players answer questions about the sequences of things that hit them. The most points after seven rounds wins.')
s.fix('weeks.5.hoh', 'HoH', 'Name changed to the Big Brother Wiki form.', name='Information Highway', type='mental', type2='physical',
      desc='Players slide from one inbox to another, aiming to take exactly eight seconds. The closest time wins.',
      note=WD % 'Perfect Timing', status='sources disagree')
s.fix('weeks.5.pov', 'PoV', 'Description added.', desc='Players pave a road to give the evicted houseguests a ride. The fastest finish wins.', type='physical', type2='mental')
s.fix('weeks.6.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='GIF That Keeps On Giving', desc='True-or-false questions about GIFs of house events. Wrong answers are eliminated.', status='partially verified')
s.fix('weeks.6.hacker', 'H@cker Competition', 'Description matched to the sources.', desc='Players unscramble Big Brother words over seven rounds. The most points wins the Hacker power.')
s.fix('weeks.6.pov', 'PoV', 'Description added.', desc='Players roll a ball back and forth; eliminated players take swappable prizes or punishments until one is left.')
s.fix('weeks.7.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='#HashtagTooLong!', desc='Head-to-head knockout rounds of multiple-choice questions. The last player left wins.',
      note=WD % '#HashtagTooLong')
s.fix('weeks.7.hacker', 'H@cker Competition', 'Description matched to the sources.', desc='Players identify rooms of the house from camera fragments over seven rounds. The most points wins the Hacker power.')
s.fix('weeks.7.pov', 'PoV', 'Description added.', type='mental', type2='physical', desc='Players search medicine bottles for the names of evicted houseguests. The last to find one each round is eliminated.')
s.fix('weeks.8.hoh', 'HoH', 'Description matched to the sources.', desc='Players slide along a glowing path to fill buckets. The first to fill the first bucket wins.')
s.fix('weeks.8.pov', 'PoV', 'Description added.', desc='Players hide Veto cards around the house, then search for each other\'s. The last card left unfound wins.')
s.fix('weeks.9.hoh', 'HoH', 'Description matched to the sources.', desc='Players dig through candy pits for tickets, then roll balls for a perfect shot. The highest score after an hour wins.')
s.fix('weeks.9.pov', 'PoV', 'Category corrected to physical.', type='physical', desc='Players catch "vetonium", worth more points in later rounds. The most points wins.')
s.fix('weeks.10.hoh', 'HoH', 'Name changed to the Big Brother Wiki form.', name='Pie in the Sky',
      desc='Players balance on spinning discs while being hit with pies and condiments. The last one on wins.', note=WD % 'High in the Sky', status='sources disagree')
s.fix('weeks.10.pov', 'PoV', 'Name styled as in the Big Brother Wiki; category corrected.', name='Control Your Emoji', type='physical',
      desc='Players carry emojis across a seesaw into a message bubble. The first to finish without dropping any wins.', note=WD % 'Control Your Emojis')
s.fix('weeks.11.hoh', 'HoH', 'Description matched to the sources.', desc='Players move pearls through seaweed into oysters within three minutes. The first to sink all three, or the most pearls, wins.')
s.fix('weeks.11.pov', 'PoV', 'Description added.', type='mental', type2='physical', desc='Players zip-line past comic covers, then recreate them while avoiding fakes. The first correct copy wins.')
s.fix('weeks.11de.hoh', 'HoH', 'Description matched to the sources.', desc='Clips of past competitions pause, and players answer multiple-choice questions. The most points after seven rounds wins.')
s.fix('weeks.11de.pov', 'PoV', 'Category corrected to mental/physical.', type='mental', type2='physical', desc='Players place blocks so a ball rolls down a tube into a hole. The first to succeed wins.')
s.fix('weeks.12.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='BB Flix & Chill', desc='Players work out a movie from clues and posters. The first to five points wins.', status='partially verified',
      note='Wikipedia does not describe this competition for BB20; the description follows the BB21 version of the same competition.')
s.fix('weeks.12.pov', 'PoV', 'Name styled as in the Big Brother Wiki; category corrected.', name='Your Maze are Numbered', type='physical', type2='mental',
      desc='Players search a labyrinth for a wizard, two wolves and three witches in order. The fastest time wins.', note=WD % 'Your Mazes are Numbered')
s.fix('weeks.13.hoh', 'HoH', 'Generic default name replaced with an internal label.', add=True, name='Extra Round Head of Household', type='mental', desc=EXTRA, status='internal label', nameOk=False,
      note='Only used when a return twist leaves the simulation one week longer than the real season.')
s.fix('weeks.13.pov', 'PoV', 'Generic default name replaced with an internal label.', add=True, name='Extra Round Power of Veto', type='mental', desc=EXTRA, status='internal label', nameOk=False)
s.fix('weeks.F4.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='What The Bleep?', desc='Players choose the right word for bleeped clips of past speeches. The most points wins.')
s.fix('weeks.F4.pov', 'PoV', 'Category corrected to mental/physical.', type='mental', type2='physical',
      desc='Players use wires to raise balls that answer questions about the summer. Two strikes eliminate you.')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Description checked.', status='verified')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Description matched to the sources.', desc='The two players who lost Part 1 place evicted houseguests\' names on their board by category. The fastest correct finish wins.')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Description checked.', status='verified')
s.save()

# ---------------- BB21 ----------------
s = Season(21)
s.fix('special.campDirector.comp', 'Hit The Road (banishment)', 'Invented label replaced with the real name.', name='The Search for Camp BB', type='physical', nameOk=False,
      desc='The banished houseguests race through a dark forest back to camp. The first three back re-enter the game; the last is evicted.',
      note='Wikipedia writes "The Search for Camp B.B."')
s.fix('special.returnTwist.comp', 'Camp Comeback', 'Generic label replaced with the real name.', name='Path to Redemption', nameOk=False,
      desc='The Camp Comeback houseguests roll balls into a receptacle. The first to sink six within three minutes returns to the game.')
s.fix('weeks.1.hoh', 'HoH', 'Description matched to the sources.', desc='Pairs hang on to logs suspended in the air. Falling off eliminates you; the last one on wins.')
s.fix('weeks.1.whack', 'Whacktivity (Nightmare)', 'Description checked.', status='verified')
s.fix('weeks.1.pov', 'PoV', 'Description matched to the sources.', desc='Players catch falling food. The most points wins.')
s.fix('weeks.2.hoh', 'HoH', 'Description checked.', status='verified')
s.fix('weeks.2.whack', 'Whacktivity (Chaos)', 'Description checked.', status='verified')
s.fix('weeks.2.pov', 'PoV', 'Category corrected to physical/endurance.', type='physical', type2='endurance', desc='Players stack plastic frogs while keeping a water clock running. The most frogs wins.')
s.fix('weeks.3.hoh', 'HoH', 'Description matched to the sources.', desc='Players throw arrows at a target. The highest-scoring ring wins.')
s.fix('weeks.3.whack', 'Whacktivity (Panic)', 'Description checked.', status='verified')
s.fix('weeks.3.pov', 'PoV', 'Description matched to the sources.', type='mental', type2='physical', desc='In Kaitlyn\'s "Nightmare World", players assemble the pieces of her body. The first to finish wins.')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Questions about Big Brother merit patches. The first correct answer wins.', status='partially verified')
s.fix('weeks.4.pov', 'PoV', 'Description matched to the sources.', type='physical', type2='endurance',
      desc='On a jet ski, players strip off layers while holding down buttons; letting go speeds up the clock. The fastest time wins.')
s.fix('weeks.5.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='Pose In Ivy', desc='Players hold ropes in the air. Those who fall draw chips; the last one standing wins.', note=WD % 'Pose in Ivy')
s.fix('weeks.5.pov', 'PoV', 'Name changed to the Big Brother Wiki form.', name='Counting Sheep', desc='Head to head, players herd numbered sheep that add up to a target number.', note=WD % 'Counting Sheep on BB Farm')
s.fix('weeks.6.hoh', 'HoH', 'Description matched to the sources.', desc='Players study photos, then answer true-or-false questions. Wrong answers are eliminated.')
s.fix('weeks.6.pov', 'PoV', 'Name styled as in the Big Brother Wiki.', name='Tossed In Space', desc='Players catapult objects into scoring zones; the lowest score each round takes a prize or punishment. The winner earns a Golden Power of Veto.',
      note=WD % 'Tossed in Space')
s.fix('weeks.7.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='Time Me A River', desc='Players paddle a canoe across the yard, aiming to take exactly nine seconds. The closest time wins.',
      note=WD % 'Time Me a River')
s.fix('weeks.7.temptation', 'America\'s Field Trip', 'Generic label replaced with the real name.', name='Egg-scape the Coop', nameOk=False, type='physical',
      desc='The three houseguests America picked move eggs through chicken wire and knock down boards spelling SAFE. The first to finish wins immunity.',
      note='Wikipedia writes "Eggscape the Coop".')
s.fix('weeks.7.pov', 'PoV', 'Description matched to the sources.', type='mental', type2='physical',
      desc='Players slide down, find items that match past competitions and climb back up. The last to reach the top each round is eliminated.')
s.fix('weeks.8.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='Aug-Toberfest', desc='Players slide across a slippery path to fill a stein and get the ball out. The first to do it wins.')
s.fix('weeks.8.pov', 'PoV', 'Description matched to the sources.', desc='Players balance sea creatures on a moving structure. The first to hang all ten and ring in wins.')
s.fix('weeks.9.hoh', 'HoH', 'Description matched to the sources.', desc='Players roll a ball along a narrowing plank over the numbers 1 to 50. The highest number wins, and the lowest scorers are punished.')
s.fix('weeks.9.pov', 'PoV', 'Name styled as in the Big Brother Wiki.', name='Free The Zing!', desc='Players use a lever and pulley to knock out cameras and free Zingbot. The fastest wins.', note=WD % 'Free the Zing')
s.fix('weeks.10.hoh', 'HoH', 'Name styled as in the Big Brother Wiki.', name='Hold On Fright', desc='Players hang on to a wall. The last one hanging on wins.', note=WD % 'Hold on Fright')
s.fix('weeks.10.pov', 'PoV', 'Category corrected from luck to mental.', type='mental', desc='Players hide life preservers, then search for each other\'s. The one whose preserver is never found wins.')
s.setval('format.doubleEvictions', 'Double Eviction', [10], 'The Double Eviction now happens in Week 10, as on the real show, instead of Week 11.')
s.setval('weeks.10de', 'Double Eviction (Week 10)', {'hoh': C('On Thin Ice', 'mental', 'Players build a puzzle of an ice rink, then score a goal with a hockey stick. The first to finish wins.', 'physical'),
                                                     'pov': C('What The Bleep?', 'mental', 'Players choose the right word for bleeped clips of the evicted houseguests. The most points wins.')},
         'On Thin Ice and What The Bleep? moved to the Week 10 Double Eviction, where they were played.')
s.setval('weeks.11', 'Week 11', {'hoh': C('BB Flix & Chill', 'mental', 'Players work out a movie from clues and posters. The first to five points wins.'),
                                 'pov': C('BB Comics', 'mental', 'Players memorize comic covers from a zip line, then identify them. The fastest time wins.', 'physical')},
         'BB Flix & Chill and BB Comics moved to Week 11, where they were played (names styled as in the Big Brother Wiki).')
s.setval('weeks.11de', 'Unused', {}, 'Removed the old Week 11 Double Eviction competitions, which no longer run after the Double Eviction moved to Week 10.')
s.fix('weeks.F4.hoh', 'HoH', 'Category corrected to endurance.', type='endurance',
      desc='Players stand on a pedestal on a moving wire while a foam truck hits them. The last one standing wins.')
s.fix('weeks.F4.pov', 'PoV', 'Description matched to the sources.', desc='Players match houseguests to statements over three rounds. The fastest total time wins.')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Description checked.', status='verified')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Description checked.', status='verified')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Name styled as in the Big Brother Wiki.', name='The Jury Is Out', note=WD % 'The Jury is Out')
s.info('Luxury', 'Change of $cenery', 'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.save()

# ---------------- BB22 ----------------
s = Season(22)
s.fix('weeks.1.hoh', 'HoH', 'Description matched to the sources.', desc='Move-in groups race a ball through a maze to find items, then the fastest runners cross unsteady pedestals in a timed final.',
      note='Wikipedia leaves this HoH unnamed; the name is from the Big Brother Wiki.')
s.fix('weeks.1.safety', 'Safety Suite', 'Description matched to the sources.', type='mental', type2='physical',
      desc='Players rebuild a song remix by pressing seven buttons in the right order. The fastest wins safety and gives a +1 safety.')
s.fix('weeks.1.pov', 'PoV', 'Description matched to the sources.', desc='Players rock on a giant banana to earn time, then stack fruit cutouts. The best stack wins.',
      note=WD % 'Going Bananas')
s.fix('weeks.2.hoh', 'HoH', 'Description checked.', status='verified', note=WD % 'A Big Brother Watch Party')
s.fix('weeks.2.safety', 'Safety Suite', 'Description matched to the sources.', desc='Players set drinks on colored tables so the tables balance. The fastest wins safety and gives a +1 safety.')
s.fix('weeks.2.pov', 'PoV', 'Category corrected to endurance.', type='endurance', desc='Players hold a ball steady on a slanted surface. The last to let it fall wins.')
s.fix('weeks.3.hoh', 'HoH', 'Description matched to the sources.', desc='Players push mugs toward targets. The most points in the fastest time wins.', note=WD % 'Mug Shot')
s.fix('weeks.3.safety', 'Safety Suite', 'Description matched to the sources.', desc='Players move a large ball past lasers and back to the start without setting off the alarm. The fastest wins safety and gives a +1 safety.')
s.fix('weeks.3.pov', 'PoV', 'Description matched to the sources.', type='mental', type2='physical', desc='A head-to-head bracket: players sort cupcakes in a Tower of Hanoi pattern.')
s.fix('weeks.4.hoh', 'HoH', 'Description matched to the sources.', desc='Players race to sink three balls into holes. The top finishers in each group play a final round, and the first to finish wins.')
s.fix('weeks.4.pov', 'PoV', 'Category corrected to endurance.', type='endurance', desc='Players hold on to ropes tied to their limbs while the ropes are pulled. The last one holding on wins.')
s.fix('weeks.5.hoh', 'HoH', 'Description matched to the sources.', desc='Head to head, players compare how many photos are in categories on the Memory Wall. A wrong answer eliminates you.')
s.fix('special.gifts.5.0.comp', 'BB Basement', 'Category corrected to mental/physical.', type='physical', type2='mental',
      desc='Players search a dark basement for power icons and match them to podiums. Each match wins a hidden power.')
s.fix('weeks.5.pov', 'PoV', 'Description added.', type='mental', type2='endurance',
      desc='Players hold two buttons and let go depending on whether each equation equals 13. The last one left wins.', note=WD % 'Mathcathlon')
s.fix('weeks.6.hoh', 'HoH', 'Description matched to the sources.', desc='Players hold on to a billboard. The last one standing wins.')
s.fix('weeks.6.pov', 'PoV', 'Description matched to the sources.', desc='Players use tweezers to stack 15 tiny beer cans into a five-level pyramid. The first to finish wins.', note=WD % 'Micro Brew')
s.fix('weeks.7.hoh', 'HoH', 'Category corrected to physical/mental.', type='physical', type2='mental', desc='Players collect puzzle pieces and build a fire hydrant. The first to finish wins.')
s.fix('weeks.7.pov', 'PoV', 'Description matched to the sources.', desc='Players navigate a maze to find alien tigers and put them in cages. The fastest wins.')
s.fix('weeks.8.hoh', 'HoH', 'Description matched to the sources.', desc='Players putt for points. The lowest score on one side splits $10,000, and the lowest on the other side wins HoH.', status='partially verified')
s.fix('weeks.8.pov', 'PoV', 'Description added.', type='mental', type2='physical',
      desc='Players dig through a pile of clothes for the shirt with the right evicted houseguests\' names. The last to find it each round is eliminated.',
      note=WD % 'OTEV the Psychic Salamander')
s.fix('weeks.8de.hoh', 'HoH', 'Description added.', desc='True-or-false questions narrated by Will Kirby. A wrong answer eliminates you.')
s.fix('weeks.8de.pov', 'PoV', 'Category corrected to physical/mental.', type='physical', type2='mental',
      desc='Players cross a balance beam turning an ice puzzle into a fire picture. Falling off eliminates you.')
s.fix('weeks.8te.hoh', 'HoH', 'Description added.', desc='True-or-false questions about the previous competition. A wrong answer eliminates you.')
s.fix('weeks.8te.pov', 'PoV', 'Category corrected to physical/mental.', type='physical', type2='mental',
      desc='Players carry puzzle pieces one at a time across a balance beam to build a fire picture. Falling off eliminates you.')
s.fix('weeks.9.hoh', 'HoH', 'Description matched to the sources.', desc='Players hold three buttons while doing yoga poses; letting go speeds up the clock. The lowest time wins.')
s.fix('weeks.9.pov', 'PoV', 'Description added.', type='mental', type2='physical',
      desc='Players collect six photos of evicted houseguests at a baseball game and put them in order. The fastest wins.')
s.fix('weeks.10.hoh', 'HoH', 'Description matched to the sources.', desc='Players carry pumpkins across a teeter-totter in a basket; dropping one means starting over.')
s.fix('weeks.10.pov', 'PoV', 'Description added.', type='mental', type2='physical', desc='Players zip-line past comic covers, then recreate them while ignoring decoys. The fastest wins.')
s.fix('weeks.F4.hoh', 'HoH', 'Description matched to the sources.', desc='A chess-style game: players move in knight patterns, and anyone without a legal move is eliminated.')
s.fix('weeks.F4.pov', 'PoV', 'Category corrected to mental/endurance.', type='mental', type2='endurance',
      desc='Players run in a hamster wheel while answering questions. Three strikes eliminate you.', note=WD % 'The Fast and the Furrious')
s.fix('finalHoh.0', 'Final HoH Part 1', 'Description checked.', status='verified', note=WD % 'Big Brother Scary-Go-Round')
s.fix('finalHoh.1', 'Final HoH Part 2', 'Category corrected to physical/mental.', type='physical', type2='mental',
      desc='The two players who lost Part 1 take three clean photos with cutouts of evicted houseguests while avoiding pigs.')
s.fix('finalHoh.2', 'Final HoH Part 3', 'Description checked.', status='verified')
s.info('Luxury', 'Clash of the Comics', 'Listed on the Big Brother Wiki. The simulator does not stage luxury competitions.')
s.save()
print('saved bb20-bb22')
