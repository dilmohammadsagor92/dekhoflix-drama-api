// DekhoFlix Drama API — source registry.
// Each source is a YouTube channel or playlist RSS feed carrying Hindi/Urdu
// dubbed drama episodes. All entries verified 2026-11-28 (see SOURCES.md):
// IDs extracted from real pages and proven by reading the live RSS feeds.
module.exports = [
  {
    id: "urdu1",
    name: "Urdu 1 Official",
    drama: "Turkish dramas dubbed in Urdu/Hindi (Golden Boy, Kuzey Guney, Marasli, Fatmagul and more)",
    type: "channel",
    feed: "https://www.youtube.com/feeds/videos.xml?channel_id=UC_LdgZiGPqhvkOlSQR1H1cA",
  },
  {
    id: "pyaar-lafzon",
    name: "Pyaar Lafzon Mein Kahan",
    drama: "Pyaar Lafzon Mein Kahan (Ask Laftan Anlamaz) — Urdu/Hindi dub",
    type: "channel",
    feed: "https://www.youtube.com/feeds/videos.xml?channel_id=UCSZCTqWb3uP7ozMaZnYOA-A",
  },
  {
    id: "kuzey-guney",
    name: "Kuzey Guney Episodes",
    drama: "Kuzey Guney — Urdu dub, full episodes",
    type: "playlist",
    feed: "https://www.youtube.com/feeds/videos.xml?playlist_id=PLVO01xOlkg9g",
  },
];
