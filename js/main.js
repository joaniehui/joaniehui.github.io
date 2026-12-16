/* Builds the page from js/config.js. You don't need to edit this file. */
(() => {
  const C = window.PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normImg = (i) => (typeof i === "string" ? { src: i, caption: "" } : i);
  const pad = (n) => String(n).padStart(2, "0");
  // Optional per-photo settings in config.js: fit: "contain" shows the whole photo (no cropping),
  // position: "top" / "bottom" / "left" / "right" chooses which part stays in view when it's cropped.
  const imgStyle = (g) => {
    const st = [];
    if (g && g.fit === "contain") st.push("object-fit:contain", "background:var(--surface)");
    if (g && g.position) st.push(`object-position:${esc(g.position)}`);
    return st.length ? ` style="${st.join(";")}"` : "";
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (C.accent) document.documentElement.style.setProperty("--accent", C.accent);

  /* ---------- Line-sketch drawings ---------- */
  // A vinyl record, drawn in lines
  const DISC = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round">
    <circle cx="50" cy="50" r="48" stroke-width="1.3" class="disc-body"/>
    <circle cx="50" cy="50" r="42" stroke-width=".45" opacity=".6"/>
    <circle cx="50" cy="50" r="37" stroke-width=".45" opacity=".6"/>
    <circle cx="50" cy="50" r="32" stroke-width=".45" opacity=".6"/>
    <circle cx="50" cy="50" r="27" stroke-width=".45" opacity=".6"/>
    <path d="M50 9 A41 41 0 0 1 85 29" stroke-width=".9" opacity=".5"/>
    <path d="M15 71 A41 41 0 0 0 29 85" stroke-width=".9" opacity=".5"/>
    <circle cx="50" cy="50" r="16" class="lbl" stroke-width="1"/>
    <path d="M41 46 h18" class="a" stroke-width="1"/>
    <path d="M44 54 h12" class="a" stroke-width=".8"/>
    <circle cx="50" cy="50" r="1.8" class="fill-ink"/>
  </svg>`;

  // A CD, drawn in lines: thin rings, a shine, a clear hub and a big centre hole
  const CD = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round">
    <circle cx="50" cy="50" r="48" stroke-width="1.2" class="disc-body"/>
    <circle cx="50" cy="50" r="45.5" stroke-width=".4" opacity=".5"/>
    <path d="M50 6 A44 44 0 0 1 91 36" class="a" stroke-width="5" opacity=".16"/>
    <path d="M9 64 A44 44 0 0 0 36 91" class="a" stroke-width="5" opacity=".16"/>
    <path d="M62 10 A41 41 0 0 1 86 28" stroke-width=".6" opacity=".45"/>
    <circle cx="50" cy="50" r="19" stroke-width=".6" opacity=".6"/>
    <circle cx="50" cy="50" r="14" stroke-width=".9"/>
    <circle cx="50" cy="50" r="7.5" stroke-width="1" class="cd-hole"/>
  </svg>`;
  // Which format a record uses: set format: "cd" or "vinyl" on a project, or let it alternate
  const formatOf = (p, idx) => p.format || (idx % 3 === 1 ? "cd" : "vinyl");
  const discFor = (fmt) => (fmt === "cd" ? CD : DISC);

  // Minimal line-art "album cover" for each project, used until you add a photo.
  // Six patterns, picked by the project's position in the list.
  function sleeveArt(i) {
    const k = i % 6;
    let s = "";
    if (k === 0) {
      for (let r = 6; r <= 54; r += 8) s += `<circle cx="38" cy="62" r="${r}"/>`;
      s += `<circle cx="38" cy="62" r="3.5" class="af"/>`;
    } else if (k === 1) {
      for (let y = 18; y <= 82; y += 8) s += `<line x1="14" y1="${y}" x2="${14 + 18 + ((y * 37 + i * 13) % 56)}" y2="${y}"/>`;
      s += `<line x1="14" y1="50" x2="86" y2="50" class="a" stroke-width="2"/>`;
    } else if (k === 2) {
      s += `<polygon points="50,14 88,84 12,84" class="a" stroke-width="1.6"/>`;
      for (let y = 24; y <= 84; y += 6) { const h = ((y - 14) / 70) * 38; s += `<line x1="${50 - h}" y1="${y}" x2="${50 + h}" y2="${y}" opacity=".7"/>`; }
    } else if (k === 3) {
      for (let j = 0; j < 7; j++) { const y = 24 + j * 9; s += `<path d="M10 ${y} Q 30 ${y - 8} 50 ${y} T 90 ${y}"${j === 3 ? ' class="a" stroke-width="1.8"' : ""}/>`; }
    } else if (k === 4) {
      let lit = false;
      for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) {
        const on = !lit && (x * 7 + y * 3 + i) % 11 === 0;
        if (on) lit = true;
        s += `<circle cx="${22 + x * 14}" cy="${22 + y * 14}" r="4.5"${on ? ' class="af"' : ""}/>`;
      }
    } else {
      for (let j = 0; j < 6; j++) { const h = 8 + j * 7; s += `<rect x="${50 - h}" y="${50 - h}" width="${2 * h}" height="${2 * h}" transform="rotate(${j * 9} 50 50)"${j === 2 ? ' class="a"' : ""}/>`; }
    }
    return `<svg class="sketch" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round">${s}</svg>`;
  }

  /* ---------- Hero ---------- */
  document.title = `${C.name} | ${C.role}`;
  $("#logo").textContent = C.initials || C.name.split(" ").map((w) => w[0]).join("");
  $("#heroName").textContent = C.name;
  $("#heroRole").textContent = C.role;
  $("#heroTagline").textContent = C.tagline;
  /* ---------- Embedded resume & PDF portfolio ---------- */
  // Google Drive "view" links are turned into embeddable "preview" links automatically
  const embedUrl = (u) => u.replace(/(drive\.google\.com\/file\/d\/[^/]+)\/(view|edit)[^#]*/, "$1/preview");
  const docs = [
    C.resume && { id: "resume", label: "Résumé", side: "CD single", fmt: "cd", url: C.resume },
    C.portfolioPdf && { id: "portfolio", label: "PDF Portfolio", side: "LP", fmt: "vinyl", url: C.portfolioPdf },
  ].filter(Boolean);
  const showDoc = (id) => {
    const d = docs.find((x) => x.id === id) || docs[0];
    const frame = $("#docFrame");
    if (frame.dataset.doc !== d.id) { frame.src = embedUrl(d.url); frame.dataset.doc = d.id; }
    frame.title = d.label;
    $("#docOpen").href = d.url;
    $("#docTitle").textContent = `${d.label} · ${d.side}`;
    $("#docLabel").textContent = `${d.side} — ${d.label}`;
    document.querySelectorAll(".doc-record").forEach((r) => {
      const on = r.dataset.doc === d.id;
      r.classList.toggle("playing", on);
      r.setAttribute("aria-selected", on);
    });
  };
  if (docs.length) {
    $("#docTabs").innerHTML = docs
      .map((d) => `<button class="record doc-record ${d.fmt}" type="button" role="tab" data-doc="${d.id}" aria-label="Play ${esc(d.label)}">
          <div class="record-stage">
            <div class="disc">${discFor(d.fmt)}</div>
            <div class="sleeve">
              <div class="doc-cover">
                <span class="doc-side">${esc(d.side)}</span>
                <strong>${esc(d.label)}</strong>
                <span class="doc-artist">${esc(C.name)}</span>
              </div>
            </div>
          </div>
          <div class="plank"></div>
        </button>`).join("");
    $("#docTabs").addEventListener("click", (e) => { const r = e.target.closest(".doc-record"); if (r) showDoc(r.dataset.doc); });
    showDoc(docs[0].id);
  } else {
    $("#documents").remove();
    document.querySelector('.nav a[href="#documents"]')?.remove();
  }
  // Hero buttons jump to the viewer and open the right document
  [["#resumeBtn", "resume"], ["#portfolioBtn", "portfolio"]].forEach(([sel, id]) => {
    const btn = $(sel);
    if (!docs.some((d) => d.id === id)) { btn.remove(); return; }
    btn.href = "#documents";
    btn.removeAttribute("target");
    btn.textContent = id === "resume" ? "Résumé" : "PDF portfolio";
    btn.addEventListener("click", () => showDoc(id));
  });
  $("#heroFacts").innerHTML = [
    C.location && `<li>📍 ${esc(C.location)}</li>`,
    C.status && `<li class="status">${esc(C.status)}</li>`,
    `<li>💿 ${C.projects.length} records in the collection</li>`,
  ].filter(Boolean).join("");

  // Your photo in the centre of the turntable record
  const tt = $("#turntable");
  const photoHolder = $(C.photoSpins ? "#ttPhotoSpin" : "#ttPhotoStill");   // these spots are in the new index.html
  const labelArt = tt.querySelector(".label-art");
  if (C.photo && photoHolder) {
    const NS = "http://www.w3.org/2000/svg";
    const g = document.createElementNS(NS, "g");
    g.innerHTML = `<defs><clipPath id="ttPhotoClip"><circle cx="160" cy="150" r="46"/></clipPath></defs>
      <circle cx="160" cy="150" r="49" class="fill-surface" stroke-width="1.2"/>
      <image href="${esc(C.photo)}" x="114" y="104" width="92" height="92" clip-path="url(#ttPhotoClip)" preserveAspectRatio="xMidYMid slice"/>
      <circle cx="160" cy="150" r="46" class="a" stroke-width="1.4"/>`;
    photoHolder.appendChild(g);
    if (labelArt) labelArt.style.display = "none";
    // if the photo file is missing, go back to the plain label
    g.querySelector("image").addEventListener("error", () => { g.remove(); if (labelArt) labelArt.style.display = ""; });
  }

  /* ---------- Turntable: drop the needle to play music ---------- */
  // Spotify link → "spotify:track:ID" (works for tracks, albums and playlists)
  const spotifyUri = (link) => {
    const m = String(link || "").match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
    return m ? `spotify:${m[1]}:${m[2]}` : (/^spotify:/.test(link || "") ? link : "");
  };
  const note = $("#ttNote");
  const music = spotifyUri(C.turntableSpotify);
  let player = null;        // { start, stop } once music is set up
  let syncing = false;      // true while we change state because Spotify told us to

  if (C.turntableAudio) {
    // Your own audio file (e.g. assets/track.mp3)
    const audio = new Audio(C.turntableAudio);
    audio.loop = true;
    player = { start: () => audio.play().catch(() => {}), stop: () => audio.pause() };
  } else if (music) {
    // A small Spotify player appears under the turntable; the needle starts and stops it
    const box = document.createElement("div");
    box.className = "tt-spotify";
    box.style.cssText = "max-width:460px;margin:14px auto 0;border-radius:12px;overflow:hidden;";
    box.innerHTML = `<div id="ttSpotifyEmbed"></div>`;
    note.after(box);
    let ctrl = null, started = false;
    window.onSpotifyIframeApiReady = (API) => {
      API.createController($("#ttSpotifyEmbed"), { uri: music, width: "100%", height: 80 }, (c) => {
        ctrl = c;
        // If someone presses play/pause on the Spotify player itself, move the needle to match
        c.addListener("playback_update", (e) => {
          const paused = e.data && e.data.isPaused;
          if (paused === undefined) return;
          const spinning = tt.classList.contains("playing");
          if (paused === spinning) { syncing = true; setTurntable(!paused); syncing = false; }
        });
      });
    };
    const api = document.createElement("script");
    api.src = "https://open.spotify.com/embed/iframe-api/v1";
    api.async = true;
    document.body.appendChild(api);
    player = {
      start: () => { if (!ctrl) return; started ? ctrl.resume() : ctrl.play(); started = true; },
      stop: () => { if (ctrl) ctrl.pause(); },
    };
  }

  let needleTimer = null;
  function setTurntable(on) {
    tt.classList.toggle("playing", on);
    if (player) note.textContent = on ? "♪ now playing, lift the needle to stop" : "↑ drop the needle to play a song";
    else note.textContent = on ? "♪ now spinning, click to stop" : "↑ click to drop the needle";
    if (!player || syncing) return;
    clearTimeout(needleTimer);
    if (on) needleTimer = setTimeout(player.start, 850);   // wait for the needle to land
    else player.stop();
  }
  const toggleTT = () => setTurntable(!tt.classList.contains("playing"));
  tt.addEventListener("click", toggleTT);
  tt.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTT(); } });
  if (player) note.textContent = "↑ drop the needle to play a song";
  // With no music set, the record spins on its own when the page opens
  else if (!reduceMotion) setTimeout(() => { if (!tt.classList.contains("playing")) setTurntable(true); }, 900);

  /* ---------- About ---------- */
  $("#aboutText").innerHTML = (C.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#specList").innerHTML = (C.specs || []).map((s) => `<dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd>`).join("");
  $("#interests").innerHTML = (C.interests || [])
    .map((it) => `<li class="interest"><span class="icon">${esc(it.icon)}</span><strong>${esc(it.label)}</strong><small>${esc(it.note)}</small></li>`)
    .join("");
  $("#currently").innerHTML = (C.currently || []).map((c) => `<li>${esc(c)}</li>`).join("");

  /* ---------- Discography (experience) ---------- */
  const exp = C.experience || [];
  if (exp.length) {
    $("#experienceList").innerHTML = exp
      .map((e, i) => `<li><span class="trk">${pad(i + 1)}</span>
        <span class="exp-main"><strong>${esc(e.title)}</strong><span>${esc([e.org, e.where].filter(Boolean).join(" · "))}</span></span>
        <span class="exp-when">${esc(e.when)}</span></li>`)
      .join("");
  } else {
    $("#experience").remove();
    document.querySelector('.nav a[href="#experience"]')?.remove();
  }

  /* ---------- Record shelf ---------- */
  const projects = C.projects || [];
  const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const count = (c) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);
  let activeFilter = "All";

  $("#filters").innerHTML = categories
    .map((c) => `<button class="filter${c === "All" ? " active" : ""}" data-cat="${esc(c)}" type="button">${esc(c)}<small>${count(c)}</small></button>`)
    .join("");
  $("#filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeFilter = btn.dataset.cat;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    renderShelf(true);
  });

  function renderShelf(instant = false) {
    const list = projects.map((p, idx) => ({ p, idx })).filter(({ p }) => activeFilter === "All" || p.category === activeFilter);
    const grid = $("#projectGrid");
    if (!list.length) { grid.innerHTML = `<p class="empty">This crate is empty for now.</p>`; return; }
    grid.innerHTML = list
      .map(({ p, idx }) => {
        const cover = p.cover ? normImg(p.cover) : (p.images && p.images.length ? normImg(p.images[0]) : null);
        const fmt = formatOf(p, idx);
        return `<article class="record ${fmt}${instant ? " in" : ""} reveal" tabindex="0" data-idx="${idx}" aria-label="Play ${esc(p.title)}">
          <span class="play-hint">play ▸</span>
          <div class="record-stage">
            <div class="disc">${discFor(fmt)}</div>
            <div class="sleeve">
              <div class="sleeve-art">${sleeveArt(idx)}</div>
              ${cover ? `<img src="${esc(cover.src)}" alt="${esc(cover.caption || p.title)}" loading="lazy"${imgStyle(cover)} onerror="this.remove()">` : ""}
              <span class="cat">P-${pad(idx + 1)}</span>
              ${p.upcoming ? `<span class="sticker">coming soon</span>` : ""}
            </div>
          </div>
          <div class="plank"></div>
          <div class="record-info">
            <span class="rec-meta">${esc([p.category, p.year].filter(Boolean).join(" · "))}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
          </div>
        </article>`;
      })
      .join("");
    if (!instant) observeReveals();
  }

  $("#projectGrid").addEventListener("click", (e) => {
    const rec = e.target.closest(".record");
    if (rec) openProject(+rec.dataset.idx);
  });
  $("#projectGrid").addEventListener("keydown", (e) => {
    const rec = e.target.closest(".record");
    if (rec && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(+rec.dataset.idx); }
  });

  /* ---------- Record player (project viewer) ---------- */
  // Each project opens as a short case study: header, then Context / Process / Results,
  // each with its own photos. The whole viewer is built here, so index.html doesn't need to change.
  const modal = $("#projectModal");
  const body = modal.querySelector(".modal-body");
  let lastFocus = null;
  const list = (arr) => (Array.isArray(arr) ? arr : arr ? [arr] : []).filter(Boolean);

  // A photo, or a dashed "photo goes here" box if the file isn't there yet
  const CAMERA = `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="14" width="36" height="26" rx="4"/><path d="M17 14l3-5h8l3 5"/><circle cx="24" cy="27" r="7"/></svg>`;
  const figure = (raw) => {
    const g = normImg(raw);
    return `<figure class="cs-fig">
      <div class="cs-frame">
        <div class="cs-ph">${CAMERA}<span>Photo coming soon</span></div>
        <img src="${esc(g.src)}" alt="${esc(g.caption || "")}" loading="lazy"${imgStyle(g)} onerror="this.remove()">
      </div>
      ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}
    </figure>`;
  };
  const media = (imgs) => (list(imgs).length ? `<div class="cs-media${list(imgs).length > 1 ? " multi" : ""}">${list(imgs).map(figure).join("")}</div>` : "");
  const caseSection = (num, title, textHtml, imgs) =>
    textHtml || list(imgs).length
      ? `<section class="cs-sec${list(imgs).length ? "" : " no-media"}">
          <div class="cs-text"><p class="cs-head"><span>${num}</span>${title}</p>${textHtml || ""}</div>
          ${media(imgs)}
        </section>`
      : "";

  function openProject(idx) {
    const p = projects[idx];
    lastFocus = document.activeElement;
    const fmt = formatOf(p, idx);
    const cover = p.cover ? normImg(p.cover) : (p.images && p.images.length ? normImg(p.images[0]) : null);
    modal.classList.toggle("is-cd", fmt === "cd");

    const credits = [["Role", p.role], ["Team", p.team], ["Timeline", p.timeline]].filter((c) => c[1]);
    const paras = (arr, cls = "") => list(arr).map((t) => `<p class="liner-p ${cls}">${esc(t)}</p>`).join("");
    const steps = list(p.process).length ? list(p.process) : list(p.description);
    const results = list(p.results);

    body.innerHTML = `
      <header class="cs-top">
        <div class="m-stage">
          <div class="m-disc">${discFor(fmt)}</div>
          <div class="m-sleeve">
            <div class="sleeve-art">${sleeveArt(idx)}</div>
            ${cover ? `<img src="${esc(cover.src)}" alt="${esc(cover.caption || p.title)}"${imgStyle(cover)} onerror="this.remove()">` : ""}
          </div>
        </div>
        <div class="liner">
          <p class="modal-meta">${esc([`P-${pad(idx + 1)}`, p.category, p.year].filter(Boolean).join(" · "))}</p>
          <h3 id="modalTitle">${esc(p.title)}</h3>
          ${p.summary ? `<p class="modal-lead">${esc(p.summary)}</p>` : ""}
          ${credits.length ? `<dl class="modal-credits">${credits.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
          ${(p.stats || []).length ? `<div class="modal-stats">${p.stats.map((s) => `<div><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("")}</div>` : ""}
        </div>
      </header>
      ${caseSection("01", "Context", paras(p.challenge || p.context), p.contextImages)}
      ${caseSection("02", "Process", steps.length ? `<ol class="tracklist">${steps.map((d) => `<li>${esc(d)}</li>`).join("")}</ol>` : "", p.processImages)}
      ${caseSection("03", "Results", results.length ? `<ul class="results">${results.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : "", p.resultsImages)}
      ${list(p.learned).length ? `<section class="cs-sec no-media"><div class="cs-text"><p class="cs-head"><span>✎</span>What I learned</p>${paras(p.learned, "learned")}</div></section>` : ""}
      <footer class="cs-foot">
        ${(p.tags || []).length ? `<p class="mini-head">Tools</p><ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        ${(p.links || []).length ? `<div class="modal-links">${p.links.map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
      </footer>`;
    modal.scrollTop = 0;
    modal.showModal();
    document.body.style.overflow = "hidden";
  }

  // Click a photo to see it larger; click again (or press Esc) to close
  const zoom = document.createElement("div");
  zoom.className = "cs-zoom";
  zoom.hidden = true;
  zoom.innerHTML = `<img alt=""><p></p>`;
  modal.appendChild(zoom);
  body.addEventListener("click", (e) => {
    const img = e.target.closest(".cs-frame img");
    if (!img) return;
    zoom.querySelector("img").src = img.src;
    zoom.querySelector("p").textContent = img.alt;
    zoom.hidden = false;
  });
  zoom.addEventListener("click", () => (zoom.hidden = true));
  modal.addEventListener("cancel", (e) => { if (!zoom.hidden) { e.preventDefault(); zoom.hidden = true; } });

  modal.addEventListener("close", () => { document.body.style.overflow = ""; zoom.hidden = true; if (lastFocus) lastFocus.focus(); });
  $("#modalClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- Skills ---------- */
  $("#skillsGrid").innerHTML = (C.skills || [])
    .map((g) => `<div class="skill-group reveal"><h3>${esc(g.group)}</h3><ul>${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`)
    .join("");

  /* ---------- Contact ---------- */
  $("#contactHeadline").textContent = C.contactHeadline;
  $("#contactText").textContent = C.contactText;
  $("#emailBtn").href = `mailto:${C.email}`;
  $("#emailBtn").textContent = C.email;
  const contactLinks = [
    ...(C.socials || []),
    C.resume && { label: "Résumé", url: C.resume },
    C.portfolioPdf && { label: "PDF portfolio", url: C.portfolioPdf },
  ].filter(Boolean);
  $("#socials").innerHTML = contactLinks
    .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join("");

  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2000);
  };
  $("#copyEmail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(C.email); toast("Email copied ♪"); }
    catch { toast(C.email); }
  });

  $("#footerText").textContent = `© ${new Date().getFullYear()} ${C.name}`;

  /* ---------- Fade sections in on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }), { threshold: 0.1 })
    : null;
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  }

  renderShelf();
  observeReveals();

  if (C.consoleMessage) console.log(`${C.name}: ${C.consoleMessage}\n→ ${C.email}`);
})();
