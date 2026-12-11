/* ==========================================================================
   Big Brother 23 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 23 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb23", {
  castSize: 16,
  prize: "$750,000",
  americasFavorite: { prize: "$50,000" },

  // gender is used by the team draft (two men and two women per team)
  cast: [
    { gender: "m", first: "Xavier", last: "Prather", photo: "assets/big-brother/seasons/bb23/xavier-prather.jpg" },
    { gender: "m", first: "Derek", last: "Frazier", photo: "assets/big-brother/seasons/bb23/derek-frazier.jpg" },
    { gender: "f", first: "Azah", last: "Awasum", photo: "assets/big-brother/seasons/bb23/azah-awasum.jpg" },
    { gender: "m", first: "Kyland", last: "Young", photo: "assets/big-brother/seasons/bb23/kyland-young.jpg" },
    { gender: "f", first: "Hannah", last: "Chaddha", photo: "assets/big-brother/seasons/bb23/hannah-chaddha.jpg" },
    { gender: "f", first: "Tiffany", last: "Mitchell", photo: "assets/big-brother/seasons/bb23/tiffany-mitchell.jpg" },
    { gender: "f", first: "Alyssa", last: "Lopez", photo: "assets/big-brother/seasons/bb23/alyssa-lopez.jpg" },
    { gender: "f", first: "Claire", last: "Rehfuss", photo: "assets/big-brother/seasons/bb23/claire-rehfuss.jpg" },
    { gender: "f", first: "Sarah Beth", last: "Steagall", photo: "assets/big-brother/seasons/bb23/sarah-beth-steagall.jpg" },
    { gender: "m", first: "Derek", last: "Xiao", photo: "assets/big-brother/seasons/bb23/derek-xiao.jpg" },
    { gender: "f", first: "Britini", last: "D'Angelo", photo: "assets/big-brother/seasons/bb23/britini-dangelo.jpg" },
    { gender: "m", first: "Christian", last: "Birkenberger", photo: "assets/big-brother/seasons/bb23/christian-birkenberger.jpg" },
    { gender: "f", first: "Whitney", last: "Williams", photo: "assets/big-brother/seasons/bb23/whitney-williams.jpg" },
    { gender: "m", first: "Brent", last: "Champagne", photo: "assets/big-brother/seasons/bb23/brent-champagne.jpg" },
    { gender: "m", first: "Frenchie", last: "French", photo: "assets/big-brother/seasons/bb23/frenchie-french.jpg" },
    { gender: "m", first: "Travis", last: "Long", photo: "assets/big-brother/seasons/bb23/travis-long.jpg" }
  ],

  format: {
    jurySize: 9,
    vetoPlayers: 6,
    doubleEvictions: [9, 10],   // Double Evictions after Weeks 9 and 10
    finalHohParts: 3
  },

  /* ---------------- Season twists ---------------- */
  special: {
    teams: {
      weeks: 4, count: 4,
      names: ["Jokers", "Aces", "Kings", "Queens"],
      captainsHoh: true,   // only the captains compete in the first HoH
      captainsComp: { name: "Move-In Competition", type: "mental", type2: "physical",
        desc: "In move-in groups of four, players arrange a plexiglass display to match an example and buzz in when they think it is exact. The winner of each group becomes a Team Captain and drafts three teammates, building four teams of four. The Head of Household's whole team is safe every week until the teams end after Week 4." }
    },
    doubleOrNothing: { week: 1 },
    // Week 1: the last team to finish; Week 9: the first three out of the HoH comp; every other week the HoH names them
    haveNots: { 1: "losingTeam", 9: "firstThreeOut",
      weekly: { method: "hohPicks", count: 4, label: "Have-Not", sidebar: "Have-Nots", title: "Have-Nots", untilFinal: 6,
        punishmentText: "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week." } },
    wildcard: {
      weeks: [1, 2, 3, 4],
      // the risk/reward offer the Wildcard winner faces each week
      offers: { 1: "wheel", 2: "swap", 3: "chance", 4: "juryOrTeam" }
    },
    highRollers: {
      amounts: [100, 75, 50],
      games: { 6: "vetoDerby", 7: "choppingBlock", 8: "coinOfDestiny" },
      costs: { vetoDerby: 50, choppingBlock: 125, coinOfDestiny: 250 },
      gameNames: { vetoDerby: "Veto Derby", choppingBlock: "Chopping Block Roulette", coinOfDestiny: "Coin of Destiny" },
      compInfo: {
        vetoDerby: { name: "Veto Derby", type: "physical", type2: "luck",
          desc: "BB$50 to play. Players slide drinks down a table for points. Everyone who scores above 0 and finishes in the top six bets on one of the six Veto players; if their pick wins the Power of Veto, they earn a second Veto of their own and decide before the regular Veto holder." },
        choppingBlock: { name: "Chopping Block Roulette", type: "physical", type2: "luck",
          desc: "BB$125 to play. Players balance a ball and rotate it around a roulette wheel for two minutes. The top scorer is safe for the week and takes one nominee off the block; a roulette wheel then picks the replacement nominee at random." },
        coinOfDestiny: { name: "Coin of Destiny", type: "physical", type2: "luck",
          desc: "BB$250 to play. Players roll coins into slots. The top scorer calls a coin toss against the Head of Household; a correct call dethrones the HoH, and the winner secretly becomes Head of Household and renominates. The dethroned HoH stays immune and can play in the next HoH competition." }
      }
    }
  },

  /* ---------------- Week-by-week competitions ---------------- */
  weeks: {
    "1": {
      hoh: { name: "House of Cards", type: "physical", desc: "The four Team Captains build pyramids of giant playing cards on platforms that their teammates must keep balanced." },
      wildcard: { name: "Do Not Disturb", type: "physical", type2: "mental", desc: "Players search a hotel room for a set of keys, a wallet and a phone while making as little noise as possible. The fastest to find all three wins." },
      pov: { name: "Massive Cocktails", type: "physical", type2: "mental", desc: "Players arrange fruit on a ramp to guide a ball into a giant glass. The first to land it wins." }
    },
    "2": {
      hoh: { name: "Pool Sharks", type: "physical", desc: "Houseguests take shots from numbered spots around a giant pool table. Harder spots carry higher numbers, and whoever sinks a shot from the highest-numbered spot wins." },
      wildcard: { name: "BB Flying Colors", type: "mental", desc: "Players study a series of colorful images, then answer color-based questions about them. The first to three points wins." },
      pov: { name: "Fun Tan Lotion", type: "physical", desc: "Players fill containers with suntan oil until they can reach a whistle. The fastest time wins." }
    },
    "3": {
      hoh: { name: "Tom Talks BB", type: "mental", desc: "A true-or-false quiz about videos featuring Tom Green. A wrong answer means elimination, and the last houseguest standing wins." },
      wildcard: { name: "Unlucky 13", type: "luck", type2: "physical", desc: "Players carry cards one at a time across a balance beam and add them to their total. Hitting exactly 13 eliminates you." },
      pov: { name: "Room Key Rumble", type: "physical", desc: "Six head-to-head rounds: players knock down pins to match a room number. The last one standing wins." }
    },
    "4": {
      hoh: { name: "Pier Pressure", type: "physical", type2: "mental", desc: "A team relay: one player at a time runs surfboard puzzle pieces down a pier, and the team assembles the surfboard. The first team to finish and buzz in wins." },
      wildcard: { name: "Olive Shook-Up", type: "physical", desc: "Players roll olives down a ramp shaped like a martini glass, trying to land them in a straw." },
      pov: { name: "Bump, Set, Veto", type: "physical", desc: "Players roll a volleyball down a curved ramp and catch it, aiming for 100 catches. A dropped ball resets the count." }
    },
    "5": {
      hoh: { name: "Whale of a Time", type: "endurance", desc: "An endurance competition on a wall. The last houseguest still hanging on wins." },
      pov: { name: "Kingdom of Curl-A-Lot", type: "physical", type2: "endurance", desc: "A head-to-head rep contest: players do curls with weights, trying to beat their opponent's count. The last one standing wins." }
    },
    "6": {
      hoh: { name: "Name That Croon", type: "mental", desc: "An elimination quiz. Players decide whether each past competition described was an HoH, Veto or Wildcard competition. A wrong answer means elimination." },
      pov: { name: "OTEV the Jacked Jellyfish", type: "mental", desc: "OTEV returns as a jellyfish. Players search the yard for the jelly plaque showing the names of the two houseguests who answered OTEV's questions." }
    },
    "7": {
      hoh: { name: "Dash to Dinner", type: "physical", desc: "Players race through a balance-beam maze to the dinner table. The fastest time wins." },
      pov: { name: "Domino Effect", type: "physical", punishments: ["thirdNominee", "bankrupt", "shutdown"],
        desc: "Players build a chain of dominoes and knock it down. Three punishment dominoes are on the course, and each one a player triggers hands that player a punishment, with no more than one per player. Players can opt out to take a prize instead, but then they can't win the Veto. The punishments: Third Nominee (automatically nominated next week unless they win HoH), BB Bankrupt (lose all BB Bucks) and Strategy Shutdown (24 hours in solitary)." }
    },
    "8": {
      hoh: { name: "BB NFT's", type: "mental", desc: "A true-or-false memory quiz about a gallery of digital artwork. The last houseguest standing wins." },
      pov: { name: "BB High School Hijinks", type: "mental", desc: "Players put a series of high school photos in the correct order." }
    },
    "9": {
      hoh: { name: "The Flying BB-inos", type: "endurance", desc: "An endurance competition on swinging trapeze platforms. The first three to drop become Have-Nots, and the last houseguest hanging on wins." },
      pov: { name: "Micro-Cocktails", type: "physical", desc: "Players use tweezers to stack miniature cocktail glasses as high as they can." }
    },
    "9de": {
      hoh: { name: "Crash, Boom, Pow", type: "mental", desc: "Players race to arrange comic-book tiles into the correct phrases." },
      pov: { name: "Logo, Let's Go", type: "mental", type2: "physical", desc: "Players race to complete a BB Comics puzzle and hit their buzzer." }
    },
    "10": {
      hoh: { name: "The Cluckster", type: "physical", desc: "Players guide eggs through chicken wire, then roll them to knock down three levers. The first to finish wins." },
      pov: { name: "BB Comics", type: "mental", type2: "physical", desc: "Players ride a zipline to view comic panels, then spot the differences." }
    },
    "10de": {
      hoh: { name: "BB Ballers", type: "physical", desc: "Players roll small balls up a ramp to knock twelve larger balls off the grass, then hit a buzzer. In the final round, whoever has the most balls left on the grass after ten throws wins." },
      pov: { name: "What The Bleep?", type: "mental", desc: "Players watch clips with bleeped-out phrases and answer true-or-false questions about the missing words." }
    },
    "11": {
      hoh: { name: "BB: Crime Lab", type: "mental", desc: "Players use blacklights to examine the evidence and solve the crime." },
      pov: { name: "BB Winning Days", type: "mental", type2: "physical", desc: "Players balance on a seesaw while putting events in date order." }
    }
  },

  competitions: {
    finalHoh: [
      { name: "Bouncy Boat Bash", type: "endurance", desc: "The final three hang on to a suspended boat as it rocks. The last one holding on wins Part 1." },
      { name: "Four of a Kind", type: "mental", desc: "The two players who lost Part 1 spin slot dials to match the faces of the jurors who answered each question. The fastest time wins Part 2." },
      { name: "Houseguest Headliners", type: "mental", desc: "The winners of Parts 1 and 2 watch the jury members' videos and pick out which statements are false. The winner becomes the Final Head of Household." }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    { week: 1, after: "start", title: "Biggest Cash Prize Ever", sidebar: "The Twist",
      text: "For the first time since Big Brother 6, the grand prize is bigger: the winner of Big Brother 23 will take home $750,000." },
    { week: 6, after: "start", title: "The High Roller's Room", sidebar: "The Twist",
      text: "The High Roller's Room is open to the final eleven! Each week, America's votes hand out BB Bucks. Houseguests can pay to play games of luck and skill for powers, and the stronger the power, the higher the price. BB Bucks can be saved, but each power only works in the week it's bought." }
  ],

  social: {}
});
