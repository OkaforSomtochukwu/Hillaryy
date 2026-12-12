(() => {
  renderChrome("about.html");
  const A = ABOUT, a = A.arsenal, p = A.press, c = A.cta;
  $("page").innerHTML = `
    <div class="page-h mono mute hd"><span><b class="acc">●</b> ${esc(A.tag)}</span><span>${esc(A.place)}</span></div>
    <div class="bio"><figure><div class="ph">${img(A.image, "Portrait of the director")}</div><figcaption class="mono mute">${esc(A.caption)}</figcaption></figure>
      <div><span class="mono acc">${esc(A.label)}</span><h1>${esc(A.heading)}</h1>${A.paras.map((t) => `<p>${esc(t)}</p>`).join("")}
        <div class="kpis">${A.stats.map((s) => `<div><b>${esc(s.v)}</b><span class="mono mute">${esc(s.l)}</span></div>`).join("")}</div></div></div>
    <div class="creed"><span class="mono acc">${esc(A.creed.label)}</span><blockquote>“${esc(A.creed.quote)}”</blockquote><span class="mono mute">${esc(A.creed.by)}</span></div>
    <div class="split"><div><span class="mono acc">${esc(a.label)}</span><h2>${esc(a.heading)}</h2><p class="note">${esc(a.text)}</p></div>
      <div>${a.items.map((x) => `<div class="item"><span class="mono acc">${esc(x.n)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><div class="tags mono">${x.tags.map((t) => `<i>${esc(t)}</i>`).join("")}</div></div>`).join("")}</div></div>
    <div class="gap"><div class="hd"><div><span class="mono acc">${esc(p.label)}</span><h2>${esc(p.heading)}</h2></div><span class="mono mute">${esc(p.range)}</span></div>
      ${p.items.map((x) => `<div class="prow"><span class="mono acc">${esc(x.y)}</span><div><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div><span class="mono mute">${esc(x.tag)}</span></div>`).join("")}</div>
    <div class="reqbox"><div><h2>${esc(c.heading)}</h2><p>${esc(c.text)}</p></div>
      <div class="cta-btns"><a class="btn-w mono" href="${esc(c.href)}">${esc(c.label)} ↗</a><a class="box mono" href="${esc(c.href2)}">${esc(c.label2)}</a></div></div>`;
})();
