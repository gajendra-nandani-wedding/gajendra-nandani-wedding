(() => {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const STORAGE_UNLOCK_KEY = "wedding_blog_unlocked_v1";
  const STORAGE_WISHES_KEY = "wedding_blog_wishes_v1";

  let activeChannelIndex = 0;

  // Extract a valid 11-character YouTube Video ID from any YouTube URL or raw ID
  function extractYouTubeId(input) {
    if (!input || typeof input !== "string") return "";
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

    try {
      const url = new URL(trimmed);
      if (url.hostname.includes("youtu.be")) {
        return url.pathname.replace("/", "").slice(0, 11);
      }
      if (url.searchParams.get("v")) {
        return url.searchParams.get("v").slice(0, 11);
      }
      const match = url.pathname.match(/\/(?:live|embed|shorts)\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[1];
    } catch {
      // Not a valid URL
    }
    return "";
  }

  function initGate() {
    document.title = `${cfg.coupleNames} — Wedding Live Stream`;
    document.getElementById("gate-couple-names").textContent = cfg.coupleNames;
    document.getElementById("gate-hint").textContent =
      cfg.accessGate?.hint || "Enter your invite code to watch live.";

    const gateEnabled = Boolean(cfg.accessGate?.enabled);
    const alreadyUnlocked = sessionStorage.getItem(STORAGE_UNLOCK_KEY) === "1";

    if (!gateEnabled || alreadyUnlocked) {
      unlockApp();
      return;
    }

    const gateEl = document.getElementById("access-gate");
    gateEl.classList.remove("hidden");

    const form = document.getElementById("gate-form");
    const input = document.getElementById("gate-input");
    const errorEl = document.getElementById("gate-error");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = input.value.trim().toLowerCase();
      const expected = String(cfg.accessGate.passcode || "").trim().toLowerCase();

      if (entered && entered === expected) {
        sessionStorage.setItem(STORAGE_UNLOCK_KEY, "1");
        gateEl.classList.add("hidden");
        unlockApp();
      } else {
        errorEl.textContent = "Incorrect invite code. Please check your invitation and try again.";
        input.focus();
      }
    });
  }

  function unlockApp() {
    document.getElementById("app-root").classList.remove("hidden");
    renderHero();
    startCountdown();
    renderStreamStage();
    renderGuestbook();
  }

  function renderHero() {
    document.getElementById("nav-brand").textContent = cfg.coupleNames;
    document.getElementById("hero-names").textContent = cfg.coupleNames;
    document.getElementById("hero-tagline").textContent = cfg.tagline;
    document.getElementById("hero-meta").textContent = cfg.locationText;
    document.getElementById("footer-text").textContent =
      `With love, ${cfg.coupleNames} • Thank you for celebrating with us from around the world.`;
  }

  function startCountdown() {
    const container = document.getElementById("countdown");
    const target = new Date(cfg.weddingDateISO).getTime();

    function tick() {
      const diff = target - Date.now();
      container.replaceChildren();

      if (Number.isNaN(target) || diff <= 0) {
        const msg = document.createElement("span");
        msg.className = "tz-badge";
        msg.textContent =
          cfg.stream.status === "replay"
            ? "Celebration Complete — Watch the Replay Below"
            : "The Celebration Has Begun — Tune In Below!";
        container.appendChild(msg);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      [
        ["Days", days],
        ["Hours", hours],
        ["Minutes", mins],
        ["Seconds", secs],
      ].forEach(([label, value]) => {
        const box = document.createElement("div");
        box.className = "count-box";

        const num = document.createElement("span");
        num.className = "count-num";
        num.textContent = String(value).padStart(2, "0");

        const lbl = document.createElement("span");
        lbl.className = "count-label";
        lbl.textContent = label;

        box.append(num, lbl);
        container.appendChild(box);
      });
    }

    tick();
    setInterval(tick, 1000);
  }

  function renderStreamStage() {
    const statusPill = document.getElementById("status-pill");
    const statusLabel = document.getElementById("status-label");
    const streamNote = document.getElementById("stream-note");
    const tabsEl = document.getElementById("channel-tabs");

    const status = cfg.stream.status || "upcoming";
    statusPill.classList.toggle("is-live", status === "live");
    statusLabel.textContent =
      status === "live"
        ? "LIVE NOW"
        : status === "replay"
          ? "WATCH REPLAY"
          : "UPCOMING TELECAST";
    streamNote.textContent = cfg.stream.statusMessage || "";

    const channels = (cfg.stream.channels || []).filter(
      (ch, idx) => idx === 0 || Boolean(extractYouTubeId(ch.youtubeUrlOrId))
    );

    tabsEl.replaceChildren();
    if (channels.length > 1) {
      channels.forEach((channel, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `channel-btn${idx === activeChannelIndex ? " active" : ""}`;
        btn.textContent = channel.label;
        btn.addEventListener("click", () => {
          activeChannelIndex = idx;
          renderStreamStage();
        });
        tabsEl.appendChild(btn);
      });
    }

    mountPlayer(channels[activeChannelIndex]);

    const reloadBtn = document.getElementById("reload-stream-btn");
    reloadBtn.onclick = () => mountPlayer(channels[activeChannelIndex]);
  }

  function mountPlayer(channel) {
    const shell = document.getElementById("player-shell");
    const layout = document.getElementById("stream-layout");
    const chatShell = document.getElementById("chat-shell");

    shell.replaceChildren();
    chatShell.replaceChildren();

    const videoId = channel ? extractYouTubeId(channel.youtubeUrlOrId) : "";

    if (!videoId) {
      layout.classList.remove("with-chat");
      chatShell.classList.add("hidden");

      const placeholder = document.createElement("div");
      placeholder.className = "player-placeholder";
      const inner = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = "Live Telecast Will Begin Shortly";
      const p = document.createElement("p");
      p.textContent =
        "Please stay on this page — the video stream will appear here once the ceremony goes live.";
      inner.append(h3, p);
      placeholder.appendChild(inner);
      shell.appendChild(placeholder);
      return;
    }

    // Privacy-enhanced YouTube embed (no visible YouTube link printed on the blog)
    const embedParams = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
      iv_load_policy: "3",
      playsinline: "1",
    });

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${embedParams.toString()}`;
    iframe.title = `${cfg.coupleNames} Live Wedding Stream`;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    // Transparent overlay over top title/share bar to minimize accidental clicks out to YouTube
    const topShield = document.createElement("div");
    topShield.className = "player-top-shield";
    topShield.setAttribute("aria-hidden", "true");

    shell.append(iframe, topShield);

    // Optional YouTube Live Chat (only works when hosted on http(s) domain)
    const canEmbedChat =
      Boolean(cfg.stream.showLiveChat) &&
      window.location.hostname &&
      window.location.protocol.startsWith("http");

    if (canEmbedChat) {
      layout.classList.add("with-chat");
      chatShell.classList.remove("hidden");

      const chatFrame = document.createElement("iframe");
      chatFrame.src = `https://www.youtube.com/live_chat?v=${encodeURIComponent(videoId)}&embed_domain=${encodeURIComponent(window.location.hostname)}`;
      chatFrame.title = "Wedding Live Chat";
      chatShell.appendChild(chatFrame);
    } else {
      layout.classList.remove("with-chat");
      chatShell.classList.add("hidden");
    }
  }

  function renderGuestbook() {
    const listEl = document.getElementById("wishes-list");
    const form = document.getElementById("wish-form");
    const nameInput = document.getElementById("wish-name");
    const msgInput = document.getElementById("wish-message");

    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || "[]");
    } catch {
      saved = [];
    }

    const wishes = [...saved, ...(cfg.initialWishes || [])];

    function draw() {
      listEl.replaceChildren();
      if (wishes.length === 0) {
        const empty = document.createElement("article");
        empty.className = "wish-item";
        const p = document.createElement("p");
        p.textContent = `Be the first to send your blessings to ${cfg.coupleNames}!`;
        empty.appendChild(p);
        listEl.appendChild(empty);
        return;
      }
      wishes.forEach((w) => {
        const item = document.createElement("article");
        item.className = "wish-item";

        const head = document.createElement("div");
        head.className = "wish-head";

        const strong = document.createElement("strong");
        strong.textContent = w.name;

        const time = document.createElement("span");
        time.textContent = w.time || "Just now";

        head.append(strong, time);

        const msg = document.createElement("p");
        msg.textContent = w.message;

        item.append(head, msg);
        listEl.appendChild(item);
      });
    }

    draw();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const message = msgInput.value.trim();
      if (!name || !message) return;

      const entry = {
        name,
        message,
        time: new Intl.DateTimeFormat(undefined, {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()),
      };

      wishes.unshift(entry);
      saved.unshift(entry);
      try {
        localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(saved.slice(0, 50)));
      } catch {
        // Ignore storage quota errors
      }

      form.reset();
      draw();
    });
  }

  initGate();
})();
