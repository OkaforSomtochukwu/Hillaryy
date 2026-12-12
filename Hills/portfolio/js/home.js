(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ext = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "");
  // Image that disappears if the file is missing, leaving the dark placeholder behind it
  const img = (src, alt) => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : "");
  const S = SITE;
  renderChrome("index.html");

  // Hero
  const h = S.hero, p = h.portrait;
  $("hero").innerHTML = `
    <div class="hero-meta mono"><span>${esc(h.meta)}</span><span>${esc(h.location)}</span><span>${esc(h.years)}</span></div>
    <div class="hero-grid">
      <div>
        <h1>${esc(h.title)}</h1>
        <span class="sticker">${esc(h.sticker)}</span><span class="rec mono">● ${esc(h.badge)}</span>
        <p class="intro">${esc(h.intro)}</p>
        <a class="box mono" href="${esc(h.exploreHref)}">${esc(h.exploreLabel)} ↓</a>
      </div>
      <figure class="portrait">
        <div class="ph">${img(p.image, p.name)}</div>
        <figcaption><b>${esc(p.name)}</b><span class="mono">${esc(p.role)}</span>
          <em class="mono"><i>${esc(p.foot[0])}</i><i>${esc(p.foot[1])}</i></em></figcaption>
      </figure>
    </div>`;

  // Stills
  $("stills").innerHTML = `
    <div class="row-head mono"><span>${esc(S.stills.heading)}</span><span class="mute">${esc(S.stills.hint)}</span></div>
    <div class="stills">${S.stills.items.map((s, i) => `
      <a class="still" href="${esc(s.href)}"${ext(s.href)}>
        <div class="ph">${img(s.image, s.title)}</div>
        <b>${esc(s.title)}</b><span class="mono">${esc(s.meta)}</span>
      </a>`).join("")}</div>`;

  // Ticker (duplicated so the loop is seamless)
  const t = S.ticker.map((x) => `<span>${esc(x)}</span>`).join("");
  $("ticker").innerHTML = t + t;

  // Socials
  $("socials").innerHTML = `<span class="mute">Direct dispatch & channels</span><div>${S.socials.map((s) => `<a href="${esc(s.href)}"${ext(s.href)}>${esc(s.label)}</a>`).join("")}</div>`;

  // Works: latest films (uploaded from admin + FILMS in config.js)
  const w = S.works;
  loadFilms().then((films) => {
    const L = films.slice(0, 4);
    $("works").innerHTML = `
      <div class="works-head"><div><span class="mono mute">${esc(w.label)}</span><h2>${esc(w.heading)}</h2></div><p>${esc(w.blurb)}</p></div>
      <ol class="works">${L.map((x, i) => `<li><a href="archive.html" data-i="${i}"><span class="mono mute">${String(i + 1).padStart(2, "0")}</span><span><b>${esc(x.title)}</b><small class="mono">${esc(x.place)}</small></span><span class="mono spec">${esc(x.camera)}</span><span class="mono go">↗</span></a></li>`).join("")}</ol>`;
    $("works").onclick = (e) => { const a = e.target.closest("[data-i]"); if (a && L[a.dataset.i].video) { e.preventDefault(); openFilm(L[a.dataset.i]); } };
  });

  // Dossier (tabs)
  const d = S.dossier;
  $("dossier").innerHTML = `
    <div class="dos-head"><div><span class="mono mute">${esc(d.label)}</span><h2>${esc(d.heading)}</h2></div>
      <div class="tabs mono" role="tablist">${d.items.map((x, i) => `<button role="tab" data-i="${i}" aria-selected="${i === 0}">${esc(x.tab)}</button>`).join("")}</div></div>
    <div class="dos-card" id="dosCard"></div>`;

  function showDossier(i) {
    const x = d.items[i];
    $("dosCard").innerHTML = `
      <div class="player ph" id="player">${img(x.image, x.title)}
        <span class="mono tl">${esc(x.lens)}</span><span class="mono tc">${esc(x.timecode)}</span><span class="mono tr">${esc(x.fps)}</span>
        <button class="play" aria-label="Play ${esc(x.title)}">▶</button></div>
      <div class="info">
        <h3>${esc(x.title)}</h3><span class="mono acc">${esc(x.sub)}</span>
        <p>${esc(x.text)}</p>
        <div class="specs"><div><span class="mono mute">Color profile</span><b class="mono">${esc(x.colorProfile)}</b></div>
          <div><span class="mono mute">Sound recorded</span><b class="mono">${esc(x.sound)}</b></div></div>
        <div class="actions"><a class="btn-w mono" href="${esc(x.watchHref)}"${ext(x.watchHref)}>${esc(x.watchLabel)} ▶</a>
          <button class="share mono" id="share">Share</button></div>
      </div>`;
    document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.i == i));
    $("dosCard").querySelector(".play").onclick = () => {
      if (x.video) $("player").innerHTML = `<iframe src="${esc(x.video)}?autoplay=1" title="${esc(x.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
      else window.open(x.watchHref, "_blank", "noopener");
    };
    $("share").onclick = async () => {
      const url = x.watchHref;
      try { navigator.share ? await navigator.share({ title: x.title, url }) : await navigator.clipboard.writeText(url); $("share").textContent = navigator.share ? "Share" : "Copied"; } catch (e) {}
    };
  }
  document.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => showDossier(+b.dataset.i)));
  showDossier(0);

  // Philosophy
  const ph = S.philosophy;
  const quote = esc(ph.quote).replace(esc(ph.highlight), `<mark>${esc(ph.highlight)}</mark>`);
  $("about").innerHTML = `
    <span class="mono mute">${esc(ph.label)}</span>
    <blockquote>“${quote}”</blockquote>
    <div class="cols">${ph.columns.map((c) => `<p>${esc(c)}</p>`).join("")}</div>
    <div class="stats">${ph.stats.map((s) => `<div><b>${esc(s.value)}</b><span class="mono mute">${esc(s.label)}</span></div>`).join("")}</div>`;

  // CTA
  const c = S.cta;
  $("contact").innerHTML = `
    <h2>${esc(c.heading)}<br><mark>${esc(c.highlight)}</mark> ${esc(c.heading2)}</h2>
    <p>${esc(c.text)}</p>
    <div class="cta-btns"><a class="btn-y mono" href="${esc(c.buttonHref)}">${esc(c.buttonLabel)} →</a>
      <button class="box mono" id="copy">${esc(c.copyLabel)} <span>${esc(S.email)}</span></button></div>
    <div class="socials-c mono">${S.socials.map((s) => `<a href="${esc(s.href)}"${ext(s.href)}>${esc(s.label)}</a>`).join("")}</div>`;
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(S.email); $("copy").firstChild.textContent = "Copied "; } catch (e) { location.href = "mailto:" + S.email; }
  };

})();
