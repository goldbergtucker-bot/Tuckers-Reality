/* ==========================================================================
   Site-wide settings. Edit this file to rename the site, add your community
   links and post news items. Links left as "" are shown greyed out (not
   clickable) until you fill them in.
   ========================================================================== */
window.SITE_CONFIG = {
  name: "Tuckers Reality",              // shown in the top nav and the right-hand logo box
  logoImage: "",                   // optional: path to your own site logo image (e.g. "assets/logos/site.png")
  links: {
    blog: "",                      // e.g. "https://yourblog.example.com"
    discord: "",                   // e.g. "https://discord.gg/yourcode"
    subreddit: "",                 // e.g. "https://www.reddit.com/r/yoursubreddit"
    reportBug: ""                  // e.g. "https://github.com/you/your-repo/issues"
  },
  // How many news stories the News tab shows. Only the newest ones are shown; older ones drop off the bottom.
  newsLimit: 6,
  // Newest first: add new stories at the top. `href` may be a page on this site or a full URL.
  news: [
    { date: "12/17/26", text: "Big Brother 27 Added", href: "simulator.html?show=big-brother&season=bb27" },
    { date: "12/12/26", text: "Big Brother 26 Added", href: "simulator.html?show=big-brother&season=bb26" },
    { date: "12/11/26", text: "Big Brother 25 Added", href: "simulator.html?show=big-brother&season=bb25" },
    { date: "12/9/26", text: "Big Brother 24 Added",  href: "simulator.html?show=big-brother&season=bb24" },
    { date: "12/8/26", text: "Big Brother Simulator", href: "show.html?show=big-brother" },
    { date: "12/8/26", text: "Seasons 1-23 Added",    href: "show.html?show=big-brother" }
  ]
};
