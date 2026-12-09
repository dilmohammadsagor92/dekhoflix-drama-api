# Drama API — Verified YouTube Sources

Verified: 2026-11-28 (all feeds fetched and read on this date; dates below are UTC as published in the feeds).
Method: each channel/playlist ID was extracted from a real page or feed, then the RSS feed itself was fetched and its latest entries read. A source is listed as VERIFIED only if its feed returned recent dubbed-drama uploads.

## Verified sources

### 1. Urdu 1 Official — channel
- Handle: @urdu1officialchannel
- channel_id: `UC_LdgZiGPqhvkOlSQR1H1cA`
- RSS: https://www.youtube.com/feeds/videos.xml?channel_id=UC_LdgZiGPqhvkOlSQR1H1cA
- Feed title returned: "Urdu 1 Official" (channel link in feed matches the ID above)
- Scale: ~5.7M subscribers, ~56K videos
- Latest activity (from the feed, 2026-11-28): "Gharwalo Ko Batadena Warna Woh Der Se Anay Par Baatein Banayenge | Best Scenes | Kuzey Guney | EP 74" — 2026-11-28 11:35 UTC. The channel posts many times per day (episodes, best-scene clips, promos, Shorts).
- Full episodes confirmed on the channel the same day: "Golden Boy | Episode 407 | Yali Capkini" (uploaded ~2026-11-27), "Kuzey Guney | Episode 152", "Jaan Say Bhi Ziyada Ep 72" (Maraşlı), "Hamari Family Ep 136" (Sahipsizler), "Adhoori Adhoori Mohabbat Ep 196" (Güllerin Savaşı), "Alaja Ep 57", "Do Dil Do Rahain Ep 52" (Broken Lives).
- Dramas carried (Urdu/Hindi dub, official Urdu1 broadcast dub): Golden Boy (Yalı Çapkını), Kuzey Güney, Maraşlı, Sahipsizler, Ömer (Umer), Aşk-ı Memnu (Ishq-e-Mamnu), Fatmagül'ün Suçu Ne?, Güllerin Savaşı, Sakla Beni (Parday May Rehnay Do), Çarpıntı (Yeh Dil), Küçük Ağa (Chotay Mian Barday Ustaad), Tears of Istanbul (Dil Ke Ansoo), and more.
- NOTE: this single feed covers Golden Boy — no separate Golden Boy source is needed.

### 2. Pyaar Lafzon Mein Kahan — channel
- Handle: @pyaarlafzonmeinkahan
- channel_id: `UCSZCTqWb3uP7ozMaZnYOA-A`
- RSS: https://www.youtube.com/feeds/videos.xml?channel_id=UCSZCTqWb3uP7ozMaZnYOA-A
- Feed title returned: "Pyaar Lafzon Mein Kahan" (channel link in feed matches the ID above)
- Scale: ~6.36M subscribers, ~4,136 videos, created 2017-11-24
- Latest activity (from the feed): Urdu-titled scene clip "| Pyaar Lafzon Mein Kahan" (video 1LzX4IyXHok) — 2026-11-27 16:00 UTC; more uploads 2026-11-27 and 2026-11-26, including a "#HayMur … Episode 3 (Complete Version)" full-episode post on 2026-11-26. Active daily.
- Dramas carried: Aşk Laftan Anlamaz ONLY — this is the official channel for its Urdu/Hindi dub "Pyaar Lafzon Mein Kahan" (Hayat & Murat; the Filmazia HD dub). Also posts 4K episode re-uploads.
- This is the DekhoFlix drama-queue title "Love Doesn't Understand Words".

### 3. Kuzey Guney Episodes — playlist (on Urdu 1 Official)
- Type: playlist
- playlist_id: `PLVO01xOlkg9g` (short legacy ID — confirmed working: the playlist feed resolves and returns this exact title)
- RSS: https://www.youtube.com/feeds/videos.xml?playlist_id=PLVO01xOlkg9g
- Feed title returned: "Kuzey Guney Episodes", author "Urdu 1 Official"
- Latest activity (from the feed): "Kuzey Guney | Episode 152 | Turkish Drama Dubbed In Urdu" — 2026-11-28 10:00 UTC; Episode 151 on 2026-11-27, Episode 150 on 2026-11-26. Full episodes only, one per day — cleaner episode signal than the channel feed (no clips/shorts/promos mixed in).
- Dramas carried: Kuzey Güney (Urdu dub) only.

## Not verified / dropped (do NOT use as sources)

- **"Golden Boy Episodes" playlist (Urdu1)** — the playlist exists (Urdu1 video descriptions link "Watch All Episodes: Golden Boy Episodes"), but its playlist ID could not be extracted from any fetched page (YouTube renders it as an internal card link), and the channel's Playlists tab returned no extractable data. ID intentionally NOT guessed. Golden Boy is covered by source #1.
- **Geo Kahani** — aired dubbed Turkish dramas historically; current dubbed-drama upload activity was not verified, so it is not listed as a source.
- Tooling notes: the raw feeds/videos.xml URL errors in this environment's page fetcher (harness quirk, not a feed problem) — feeds were verified by reading the same feed URLs through a feed-to-JSON conversion, which returned the feeds' real titles, channel links and dated entries. yt.lemnoslife.com (DNS) and rsshub.app (403) were unreachable and were not used.
