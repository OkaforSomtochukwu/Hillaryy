/* Upload page logic. Talks to Supabase (auth + database + file storage). */
(async () => {
  renderChrome("");
  const root = $("page"), c = SITE.supabase;
  if (!c.url || !c.anonKey) { root.innerHTML = `<div class="page-h"><h1>Not connected yet</h1><p class="lead">Add your Supabase URL and anon key to <b>js/config.js</b> (SITE.supabase). Steps are in README.md.</p></div>`; return; }
  const sb = supabase.createClient(c.url, c.anonKey);
  const show = async () => ((await sb.auth.getSession()).data.session ? panel() : login());

  function login() {
    root.innerHTML = `<div class="page-h"><h1>Admin login</h1><form id="lf" class="narrow"><label class="fld"><span class="mono mute">Email</span><input name="e" type="email" required></label><label class="fld"><span class="mono mute">Password</span><input name="p" type="password" required></label><button class="btn-y mono">Sign in</button><p class="mono" id="msg"></p></form></div>`;
    $("lf").onsubmit = async (ev) => { ev.preventDefault(); const f = ev.target; const { error } = await sb.auth.signInWithPassword({ email: f.e.value, password: f.p.value }); error ? ($("msg").textContent = error.message) : show(); };
  }
  const upload = async (file, folder) => {
    const path = `${folder}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
    const { error } = await sb.storage.from("media").upload(path, file, { cacheControl: "31536000" });
    if (error) throw error;
    return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
  };
  async function panel() {
    const t = (n, l, req) => `<label class="fld"><span class="mono mute">${l}</span><input name="${n}"${req ? " required" : ""}></label>`;
    root.innerHTML = `<div class="page-h hd"><h1>Upload a film</h1><button class="box mono" id="out">Sign out</button></div>
      <form id="uf" class="cgrid"><div>${t("title", "Title", 1)}<div class="two">${t("place", "Location")}${t("year", "Year")}</div><div class="two">${t("duration", "Duration (e.g. 08m 42s)")}${t("camera", "Camera / lens")}</div>${t("stock", "Film stock")}
        <label class="fld"><span class="mono mute">Category</span><select name="category">${ARCHIVE.filters.slice(1).map((x) => `<option>${esc(x)}</option>`).join("")}</select></label>
        <label class="fld"><span class="mono mute">Description</span><textarea name="description" rows="3"></textarea></label></div>
        <div><label class="fld"><span class="mono mute">Thumbnail image</span><input name="image" type="file" accept="image/*"></label>
        <label class="fld"><span class="mono mute">Video file (max 50 MB on the free plan)</span><input name="video" type="file" accept="video/*"></label>
        <label class="fld"><span class="mono mute">OR paste a YouTube / Vimeo link (best for big films)</span><input name="url" placeholder="https://vimeo.com/123456789"></label>
        <button class="btn-y mono">Publish film</button><p class="mono" id="msg" role="status"></p></div></form>
      <h2 class="gap">Published films</h2><div id="list"></div>`;
    $("out").onclick = async () => { await sb.auth.signOut(); show(); };
    $("uf").onsubmit = async (ev) => {
      ev.preventDefault(); const f = ev.target, m = $("msg"), btn = f.querySelector("button"); btn.disabled = true; m.textContent = "Uploading… keep this tab open.";
      try {
        const im = f.image.files[0], vd = f.video.files[0];
        const row = { title: f.title.value, place: f.place.value, year: f.year.value, duration: f.duration.value, camera: f.camera.value, stock: f.stock.value, category: f.category.value, description: f.description.value,
          image_url: im ? await upload(im, "images") : null, video_url: vd ? await upload(vd, "videos") : f.url.value || null };
        const { error } = await sb.from("films").insert(row); if (error) throw error;
        m.textContent = "Published. It is now live on the Archive and Home pages."; f.reset(); list();
      } catch (x) { m.textContent = "Failed: " + (x.message || x); }
      btn.disabled = false;
    };
    list();
  }
  async function list() {
    const { data = [] } = await sb.from("films").select("*").order("created_at", { ascending: false });
    $("list").innerHTML = data.map((r) => `<div class="prow"><span class="mono acc">${esc(r.year)}</span><div><b>${esc(r.title)}</b><p>${esc(r.place)} / ${esc(r.category)}</p></div><button class="mono mute" data-id="${r.id}">Delete</button></div>`).join("") || `<p class="mute">Nothing uploaded yet.</p>`;
    $("list").onclick = async (e) => { const id = e.target.dataset.id; if (id && confirm("Delete this film from the website?")) { await sb.from("films").delete().eq("id", id); list(); } };
  }
  show();
})();
