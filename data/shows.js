/* ==========================================================================
   Show registry. Each show has its own season index file and its own
   simulator type, so shows can be developed independently.
   status: "active"      -> season page is live, seasons link to a simulator
           "placeholder" -> season page shows "coming soon" tiles
   ========================================================================== */
window.SHOWS = [
  {
    id: "big-brother",
    name: "Big Brother",
    label: "Big Brother Simulator",
    logo: "assets/logos/big-brother.svg",
    status: "active",
    seasonIndex: "data/big-brother/index.js",
    simulator: "big-brother"        // which engine/UI runs this show's seasons
  },
  {
    id: "the-challenge",
    name: "The Challenge",
    label: "The Challenge Simulator",
    logo: "assets/logos/the-challenge.svg",
    status: "placeholder",
    seasonIndex: "data/the-challenge/index.js",
    simulator: null
  },
  {
    id: "love-island",
    name: "Love Island",
    label: "Love Island Simulator",
    logo: "assets/logos/love-island.svg",
    status: "placeholder",
    seasonIndex: "data/love-island/index.js",
    simulator: null
  },
  {
    id: "the-circle",
    name: "The Circle",
    label: "Circle Simulator",
    logo: "assets/logos/the-circle.svg",
    status: "placeholder",
    seasonIndex: "data/the-circle/index.js",
    simulator: null
  }
  // Survivor can be added later, e.g.:
  // { id: "survivor", name: "Survivor", label: "Survivor Simulator", logo: "assets/logos/survivor.png",
  //   status: "placeholder", seasonIndex: "data/survivor/index.js", simulator: null }
];
