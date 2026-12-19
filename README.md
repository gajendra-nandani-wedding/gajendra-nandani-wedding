# Wedding Live Stream Blog

A simple, mobile-friendly wedding blog where friends and family around the world can watch your wedding live telecast without seeing a raw YouTube link on the page.

## Quick Setup (3 Steps)

### 1. Set Up Your YouTube Live Stream
1. Open **YouTube Studio → Go Live → Schedule stream**.
2. Set **Visibility** to **Unlisted** (so it never appears in YouTube search or recommendations).
3. Under stream settings, make sure **Allow embedding** is turned **ON**.
4. Copy the stream URL (or 11-character video ID).

### 2. Edit `config.js`
Open `config.js` in any text editor and update:
- `coupleNames`, `tagline`, `weddingDateISO`, and `locationText`
- `accessGate.passcode` — set a private code to share only on your invitation (or set `enabled: false` to disable the lock screen)
- `stream.channels[0].youtubeUrlOrId` — paste your Unlisted YouTube Live link or ID
- `events`, `blogPosts`, and `photos`

> **Tip:** You can also add a second backup YouTube link under `channels[1]` so guests can switch feeds with one click if the primary stream restarts.

### 3. Publish Worldwide (Free Hosting)
Because this is a pure HTML/CSS/JS site with no build step, you can publish it in under 2 minutes:
- **Netlify Drop:** Drag and drop this entire folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Cloudflare Pages / Vercel / GitHub Pages:** Upload this folder or push it to a GitHub repo and connect it.
- Connect a custom domain (e.g. `yourwedding.com`) if desired, then share your blog link + invite code with guests.

---

## Important Note About Hiding the YouTube Link

What this blog does to keep your YouTube link private for everyday guests:
- Never displays or prints the YouTube URL anywhere on the page.
- Uses `youtube-nocookie.com` privacy-enhanced embeds with reduced branding and related videos disabled (`rel=0`).
- Places a top overlay over the player's title/share bar to prevent casual clicks out to YouTube.
- Keeps the video player unmounted until the guest enters your invite passcode.
- Blocks Google and search engines from indexing your blog (`noindex, nofollow`).

**Honest technical limit of YouTube:**
Because YouTube streams directly in the viewer's browser, a tech-savvy person who opens browser Developer Tools (Inspect Element) or clicks the YouTube logo inside the player can still discover the underlying YouTube URL. YouTube does not allow domain-locking embeds.

If you need **100% strict domain-locked streaming** where the video cannot be opened outside your blog even via Inspect Element, consider upgrading the video backend to **Vimeo Live** (supports domain-level embed restriction) or **Cloudflare Stream / Mux** (signed playback URLs).
