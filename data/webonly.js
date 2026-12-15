// Articles that can't open in Reader View (the publisher blocks the helper, or the page has no article text).
// JoeyFlip keeps them, but moves them to the back of every list so Joey mostly stays inside the app.
// Tested through the helper on 2026-12-15. The weekly update should re-test and keep this list current.
window.WEB_ONLY = new Set([
  // Merriam-Webster blocks the helper
  "ety-wonderful", "ety-beeline", "ety-false", "ety-oclock", "ety-dogs", "ety-z", "ety-christmas", "ety-dord", "ety-apricity", "jew-yiddish-words",
  // Artnet, Artsy, NPR, MoMA, Science News, MIT Press Reader, Britannica, Chabad, The Met, Gizmodo block it
  "art-david", "art-pearl", "art-jo", "art-bourgeois", "art-duchamp", "art-rothko", "art-banksy", "rep-kintsugi", "rep-notre-dame",
  "sf-dune-plausible", "sf-robot-word", "sf-verne-submarine", "jew-mezuzah", "mus-cristofori", "rep-typewriter-wired",
  // no readable article text (video page, interactive story, or teaser only)
  "tech-cellphone", "inv-bones", "phil-now", "phil-infinity-sizes", "phil-infinity-experiments", "rep-irish-cafes", "rep-big-ben"
]);
