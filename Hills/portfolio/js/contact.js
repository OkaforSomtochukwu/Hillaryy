(() => {
  renderChrome("contact.html");
  const C = CONTACT, S = SITE, st = C.studio;
  const chip = (name, v, type = "radio") => `<label class="chip mono"><input type="${type}" name="${name}" value="${esc(v)}"><span>${esc(v)}</span></label>`;
  const fld = (n, l, ph, t = "text") => `<label class="fld"><span class="mono mute">${l}</span><input name="${n}" type="${t}" placeholder="${esc(ph)}"${n === "name" || n === "email" ? " required" : ""}></label>`;
  $("page").innerHTML = `
    <div class="page-h"><span class="mono acc">● ${esc(C.tag)}</span><h1 class="big">${esc(C.heading)} <mark>${esc(C.highlight)}</mark></h1><p class="lead">${esc(C.text)}</p></div>
    <div class="cgrid">
      <form id="form"><span class="mono mute">Project direction</span><div class="chips">${C.directions.map((d) => chip("direction", d)).join("")}</div>
        <div class="two">${fld("name", "Your name / organization", "Mia & Julian or Creative Agency")}${fld("email", "Email address", "name@domain.com", "email")}</div>
        <div class="two">${fld("location", "Target location / country", "e.g. Kyoto, Paris, Amalfi")}${fld("date", "Estimated date or season", "Autumn 2026 / Specific date")}</div>
        <span class="mono mute">Estimated production budget (USD)</span><div class="chips">${C.budgets.map((b) => chip("budget", b)).join("")}</div>
        <label class="fld"><span class="mono mute">Tell me about your vision & story</span><textarea name="story" rows="4" placeholder="Share the atmosphere, preferred aesthetic and any essential details."></textarea></label>
        <span class="mono mute">Format inclusions</span><div class="chips">${C.formats.map((f) => chip("format", f, "checkbox")).join("")}</div>
        <div class="cta-btns left"><button class="btn-y mono" type="submit">Submit inquiry →</button><span class="mono mute">${esc(C.response)}</span></div><p class="mono" id="msg" role="status"></p></form>
      <aside><span class="mono mute">Direct inquiries</span><p class="mail">${esc(S.email)} <button class="mono mute" id="copy">Copy</button></p>
        <span class="mono mute">Visual portals & social</span>
        <div class="soc">${S.socials.map((s, i) => `<a href="${esc(s.href)}"${ext(s.href)}><b>${esc(s.label)}</b><span class="mono mute">${esc(C.handles[i] || "")} ↗</span></a>`).join("")}</div>
        <span class="mono mute">${esc(st.label)}</span><figure class="studio"><div class="ph">${img(st.image, st.place)}<figcaption class="mono"><b>${esc(st.place)}</b><span>${esc(st.coords)}</span></figcaption></div></figure><p class="note">${esc(st.text)}</p></aside></div>
    <div class="gap"><span class="mono mute">FAQ / Production protocols</span><div class="grid3 faq">${C.faq.map((f, i) => `<div><span class="mono mute">${String(i + 1).padStart(2, "0")}</span><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></div>`).join("")}</div></div>`;
  $("copy").onclick = async () => { try { await navigator.clipboard.writeText(S.email); $("copy").textContent = "Copied"; } catch (e) {} };
  $("form").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f));
    d.format = [...f.querySelectorAll("[name=format]:checked")].map((x) => x.value).join(", ");
    if (S.formEndpoint) {
      try { const r = await fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) }); if (!r.ok) throw 0; f.innerHTML = `<p class="lead">Thank you. Expect a reply within 24 hours.</p>`; }
      catch (x) { $("msg").textContent = "Could not send. Please email " + S.email + " directly."; }
    } else location.href = `mailto:${S.email}?subject=${encodeURIComponent("Inquiry: " + (d.direction || "Project"))}&body=${encodeURIComponent(Object.entries(d).map(([k, v]) => k + ": " + v).join("\n"))}`;
  };
})();
