// DekhoFlix Drama API — latest Hindi/Urdu dubbed drama episodes from YouTube RSS.
// Routes (all /api/* need ?key=<API_KEY> or x-api-key header; /ping is open):
//   GET /ping
//   GET /api/sources            → configured drama sources
//   GET /api/latest?limit=30    → newest episodes across all sources, newest first
//   GET /api/episodes?source=<id> → episodes of one source, newest first
const SOURCES = require("../sources");

const CACHE = new Map(); // feed url -> { at, episodes }
const TTL_MS = 10 * 60 * 1000;

function xmlUnescape(s) {
  return String(s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function parseFeed(xml, source) {
  const out = [];
  const entries = String(xml).split("<entry>").slice(1);
  for (const e of entries) {
    const vid = (e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
    if (!vid) continue;
    const title = xmlUnescape((e.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
    if (/#shorts\b/i.test(title)) continue; // episodes feed — skip Shorts
    const published = (e.match(/<published>([^<]+)<\/published>/) || [])[1] || null;
    const thumb =
      (e.match(/<media:thumbnail[^>]+url="([^"]+)"/) || [])[1] ||
      `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    out.push({
      videoId: vid,
      title,
      url: `https://www.youtube.com/watch?v=${vid}`,
      embed: `https://www.youtube-nocookie.com/embed/${vid}`,
      thumbnail: thumb,
      published,
      source: source.id,
      sourceName: source.name,
      drama: source.drama || null,
    });
  }
  out.sort((a, b) => new Date(b.published || 0) - new Date(a.published || 0));
  return out;
}

async function getEpisodes(source) {
  const hit = CACHE.get(source.feed);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.episodes;
  const r = await fetch(source.feed, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; DekhoFlixDramaAPI/1.0)" },
  });
  if (!r.ok) throw new Error(`feed HTTP ${r.status}`);
  const xml = await r.text();
  const episodes = parseFeed(xml, source);
  CACHE.set(source.feed, { at: Date.now(), episodes });
  return episodes;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "https://dekhoflix.web.app");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "x-api-key, content-type");
  if (req.method === "OPTIONS") return res.status(204).end();

  const url = new URL(req.url, "http://localhost");
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (path === "/ping" || path === "/") {
    return res.status(200).json({ ok: true, service: "dekhoflix-drama-api", sources: SOURCES.length });
  }

  const key = url.searchParams.get("key") || req.headers["x-api-key"];
  if (!process.env.API_KEY || key !== process.env.API_KEY) {
    return res.status(401).json({ success: false, error: "unauthorized" });
  }

  try {
    if (path === "/api/sources") {
      return res.status(200).json({
        success: true,
        sources: SOURCES.map((s) => ({ id: s.id, name: s.name, drama: s.drama || null, type: s.type || "channel" })),
      });
    }
    if (path === "/api/episodes") {
      const src = SOURCES.find((s) => s.id === url.searchParams.get("source"));
      if (!src) return res.status(404).json({ success: false, error: "unknown source" });
      const episodes = await getEpisodes(src);
      res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=1800");
      return res.status(200).json({ success: true, source: src.id, count: episodes.length, episodes });
    }
    if (path === "/api/latest") {
      const limit = Math.min(60, Math.max(1, parseInt(url.searchParams.get("limit") || "30", 10) || 30));
      const settled = await Promise.allSettled(SOURCES.map((s) => getEpisodes(s)));
      const all = [];
      const failed = [];
      settled.forEach((r, i) => {
        if (r.status === "fulfilled") all.push(...r.value);
        else failed.push(SOURCES[i].id);
      });
      const seen = new Set();
      const merged = all
        .sort((a, b) => new Date(b.published || 0) - new Date(a.published || 0))
        .filter((e) => (seen.has(e.videoId) ? false : (seen.add(e.videoId), true)))
        .slice(0, limit);
      res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=1800");
      return res.status(200).json({ success: true, count: merged.length, failedSources: failed, episodes: merged });
    }
    return res.status(404).json({ success: false, error: "not found" });
  } catch (err) {
    return res.status(502).json({ success: false, error: String(err && err.message || err) });
  }
};
