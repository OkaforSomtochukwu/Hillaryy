/* Shared by every page: header, footer, film data, video popup */
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "");
const img = (src, alt) => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : "");

function renderChrome(active) {
  $("header").innerHTML = `<a class="brand" href="index.html">${esc(SITE.name)} <span class="mono">${esc(SITE.role)}</span></a>
    <nav class="pill mono" aria-label="Primary">${SITE.nav.map((n) => `<a href="${n.href}"${n.href === active ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`).join("")}</nav>
    <a class="btn-w mono" href="${SITE.talkHref}">${esc(SITE.talkLabel)} ↗</a>
    <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav-menu"><span></span><span></span><span></span></button>`;
  const hd = $("header"), bg = hd.querySelector(".burger");
  hd.querySelector(".pill").id = "nav-menu";
  bg.onclick = () => { const o = hd.classList.toggle("open"); bg.setAttribute("aria-expanded", o); };
  hd.querySelectorAll(".pill a").forEach((a) => (a.onclick = () => hd.classList.remove("open")));
  const f = SITE.footer;
  $("foot").innerHTML = `<span>${esc(f.left)}</span><span>${esc(f.middle)}</span><span>${esc(f.right)}</span>`;
}

/* Films = uploaded via admin.html (Supabase) first, then FILMS from config.js */
function normFilm(r) {
  return { title: r.title, place: r.place, category: r.category, year: r.year, duration: r.duration, camera: r.camera, stock: r.stock, text: r.description, image: r.image_url, video: r.video_url };
}
async function loadFilms() {
  const c = SITE.supabase;
  if (c && c.url && c.anonKey) {
    try {
      const r = await fetch(`${c.url}/rest/v1/films?select=*&order=created_at.desc`, { headers: { apikey: c.anonKey, Authorization: "Bearer " + c.anonKey } });
      if (r.ok) return [...(await r.json()).map(normFilm), ...FILMS];
    } catch (e) {}
  }
  return FILMS;
}

/* Turns a YouTube/Vimeo page link into an embeddable player URL */
function embedUrl(u = "") {
  let m;
  if ((m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/))) return `https://www.youtube.com/embed/${m[1]}?autoplay=1`;
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
  return "";
}
function openFilm(f) {
  let d = $("filmDlg");
  if (!d) {
    d = document.createElement("dialog"); d.id = "filmDlg"; document.body.append(d);
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => (d.innerHTML = ""));
  }
  const v = f.video || "", e = embedUrl(v);
  const media = e ? `<iframe src="${esc(e)}" title="${esc(f.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`
    : /\.(mp4|webm|mov|m4v)(\?|$)/i.test(v) ? `<video src="${esc(v)}" controls autoplay playsinline${f.image ? ` poster="${esc(f.image)}"` : ""}></video>`
    : v ? `<a class="nov mono" href="${esc(v)}" target="_blank" rel="noopener">Watch on source ↗</a>` : `<div class="nov mono">No video attached yet</div>`;
  d.innerHTML = `<button class="x mono" onclick="this.closest('dialog').close()">Close ✕</button><div class="vid">${media}</div><h3>${esc(f.title)}</h3><p class="mono mute">${esc(f.place)} ${f.year ? "/ " + esc(f.year) : ""}</p><p>${esc(f.text)}</p>`;
  d.showModal();
}

/* Shows script errors on the page itself so a blank screen explains itself */
function showError(msg) {
  document.body.insertAdjacentHTML("afterbegin", `<pre style="color:#ff8a7a;background:#200;padding:16px;white-space:pre-wrap;font:12px monospace;position:relative;z-index:99">Something failed to load:\n${esc(msg)}\n\nOpen DevTools (F12) > Console for details.</pre>`);
}
window.addEventListener("error", (e) => showError(e.target && e.target.src ? "Missing file: " + e.target.src : e.message), true);
