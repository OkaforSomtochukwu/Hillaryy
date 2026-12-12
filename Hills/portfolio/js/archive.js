(async () => {
  renderChrome("archive.html");
  const A = ARCHIVE, B = A.benchmarks, C = A.cta;
  const films = await loadFilms();
  $("page").innerHTML = `
    <div class="page-h hd"><div><span class="mono acc">${esc(A.label)}</span><h1>${esc(A.heading)}</h1><p class="lead">${esc(A.blurb)}</p></div>
      <div class="kpis">${A.stats.map((s) => `<div><span class="mono mute">${esc(s.l)}</span><b>${esc(s.v)}</b></div>`).join("")}</div></div>
    <div class="chips mono" id="chips">${A.filters.map((f, i) => `<button aria-pressed="${i === 0}" data-f="${i ? esc(f) : ""}">${esc(f)}${i ? "" : ` (${films.length})`}</button>`).join("")}</div>
    <div class="grid3" id="grid"></div>
    <div class="hd gap"><div><span class="mono acc">${esc(B.label)}</span><h2>${esc(B.heading)}</h2></div><p class="note">${esc(B.blurb)}</p></div>
    <div class="grid3">${B.items.map((b) => `<figure class="bench"><div class="ph">${img(b.image, b.title)}</div><figcaption><span class="mono">${esc(b.title)}</span><span class="mono acc">${esc(b.tag)}</span><p>${esc(b.text)}</p></figcaption></figure>`).join("")}</div>
    <div class="reqbox"><div><span class="mono acc">${esc(C.label)}</span><h2>${esc(C.heading)}</h2><p>${esc(C.text)}</p></div>
      <div class="cta-btns"><a class="box mono" href="${esc(C.secondaryHref)}">${esc(C.secondary)}</a><a class="btn-y mono" href="${esc(C.href)}">${esc(C.primary)} →</a></div></div>`;
  let list = films;
  const draw = (cat) => {
    list = cat ? films.filter((f) => f.category === cat) : films;
    $("grid").innerHTML = list.map((f, i) => `<article class="card">
      <button class="thumb ph" data-i="${i}" aria-label="Play ${esc(f.title)}">${img(f.image, f.title)}<span class="tag mono">${esc(f.category)} // ${esc(f.year)}</span><span class="dur mono">${esc(f.duration)}</span></button>
      <div class="cb"><div class="row mono mute"><span>${esc(f.place)}</span><span>Reel ${String(films.indexOf(f) + 1).padStart(2, "0")}</span></div>
        <h3>${esc(f.title)}</h3><p>${esc(f.text)}</p>
        <div class="tags mono">${f.camera ? `<i>${esc(f.camera)}</i>` : ""}${f.stock ? `<i>${esc(f.stock)}</i>` : ""}</div>
        <button class="inspect mono" data-i="${i}">Inspect →</button></div></article>`).join("") || `<p class="mute">No reels in this category yet.</p>`;
  };
  $("grid").onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) openFilm(list[b.dataset.i]); };
  $("chips").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; document.querySelectorAll("#chips button").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.f); };
  draw("");
})();
