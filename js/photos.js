// Galerie photos : filtres en cascade (Classification, Lieu, Année) + tri + visionneuse.
//
// Chaque filtre est un arbre construit à partir des chemins déclarés dans data/photos-data.js.
// Cocher "Vertébrés" sélectionne tous les vertébrés ; ses sous-groupes (Mammifères, Oiseaux…)
// apparaissent alors et permettent d'affiner. Plusieurs branches peuvent être cochées ensemble
// (OU) ; deux filtres différents se combinent (ET).
(function () {
  const { facets, photos } = window.PHOTOS_DATA;
  const SEP = " > ";
  const MONTHS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

  // Pour chaque filtre : comment lire ses chemins dans une photo.
  const PATHS = {
    taxon: (p) => p.taxa || [],
    place: (p) => (p.place ? [p.place] : []),
    year: (p) => (p.date ? [[p.date.slice(0, 4)]] : [])
  };

  const SORTS = [
    { id: "recent", label: "Plus récentes" },
    { id: "old", label: "Plus anciennes" },
    { id: "az", label: "Nom A → Z" },
    { id: "za", label: "Nom Z → A" }
  ];

  const state = { sel: {}, sort: "recent", open: null, visible: [], lbIndex: -1 };
  facets.forEach((f) => (state.sel[f.id] = new Set()));

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // ---------- Arbres ----------
  function buildTree(f) {
    const root = { children: new Map() };
    photos.forEach((p) =>
      PATHS[f.id](p).forEach((path) => {
        let node = root;
        path.forEach((label, i) => {
          if (!node.children.has(label)) {
            const sub = path.slice(0, i + 1);
            node.children.set(label, { label, path: sub, key: sub.join(SEP), children: new Map() });
          }
          node = node.children.get(label);
        });
      })
    );
    return root;
  }
  const trees = {};
  facets.forEach((f) => (trees[f.id] = buildTree(f)));

  function kids(node, f) {
    const list = [...node.children.values()];
    list.sort((a, b) => (f.order === "desc" ? b.label.localeCompare(a.label) : a.label.localeCompare(b.label, "fr")));
    return list;
  }

  // ---------- Filtrage ----------
  const isUnder = (path, key) => {
    const s = path.join(SEP);
    return s === key || s.startsWith(key + SEP);
  };

  // Nœuds cochés qui n'ont pas de sous-nœud coché : ce sont eux qui filtrent vraiment.
  function effective(fid) {
    const keys = [...state.sel[fid]];
    return keys.filter((k) => !keys.some((o) => o !== k && o.startsWith(k + SEP)));
  }

  function matchFacet(p, f) {
    const eff = effective(f.id);
    if (!eff.length) return true;
    const paths = PATHS[f.id](p);
    return eff.some((k) => paths.some((pa) => isUnder(pa, k)));
  }

  const matches = (p, ignore) => facets.every((f) => f.id === ignore || matchFacet(p, f));

  // Nombre de photos sous un nœud, compte tenu des AUTRES filtres.
  const count = (f, node) =>
    photos.filter((p) => matches(p, f.id) && PATHS[f.id](p).some((pa) => isUnder(pa, node.key))).length;

  function toggleNode(fid, path) {
    const set = state.sel[fid];
    const key = path.join(SEP);
    if (set.has(key)) {
      [...set].forEach((k) => { if (k === key || k.startsWith(key + SEP)) set.delete(k); });
    } else {
      path.forEach((_, i) => set.add(path.slice(0, i + 1).join(SEP)));
    }
    update();
  }

  function reset() {
    facets.forEach((f) => state.sel[f.id].clear());
    update();
  }

  const totalActive = () => facets.reduce((n, f) => n + effective(f.id).length, 0);

  // ---------- Barre de filtres ----------
  function renderTree(f, node, depth, into) {
    kids(node, f).forEach((child) => {
      const checked = state.sel[f.id].has(child.key);
      const c = count(f, child);
      const row = el("label", "opt" + (!c && !checked ? " zero" : ""));
      row.style.paddingLeft = 0.7 + depth * 1.2 + "rem";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = checked;
      cb.disabled = !c && !checked;
      cb.dataset.focus = f.id + ":" + child.key;
      cb.addEventListener("change", () => toggleNode(f.id, child.path));
      row.append(cb, el("span", "opt-label", child.label), el("span", "opt-n", String(c)));
      into.append(row);
      if (checked && child.children.size) renderTree(f, child, depth + 1, into);
    });
  }

  function pill(label, on, id) {
    const btn = el("button", "pill" + (on ? " on" : ""), label);
    btn.type = "button";
    btn.dataset.focus = "pill:" + id;
    btn.setAttribute("aria-haspopup", "true");
    btn.setAttribute("aria-expanded", String(state.open === id));
    btn.append(el("span", "chev", "▾"));
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.open = state.open === id ? null : id;
      buildFilters();
    });
    return btn;
  }

  function buildFilters() {
    const bar = $("filters");
    const prevPanel = bar.querySelector(".panel");
    const scroll = prevPanel ? prevPanel.scrollTop : 0;
    const ae = document.activeElement;
    const focusKey = ae && ae.dataset ? ae.dataset.focus : null;
    bar.innerHTML = "";

    facets.forEach((f) => {
      const n = effective(f.id).length;
      const wrap = el("div", "pill-wrap");
      wrap.append(pill(f.label + (n ? " (" + n + ")" : ""), n > 0, f.id));
      if (state.open === f.id) {
        const panel = el("div", "panel");
        panel.addEventListener("click", (e) => e.stopPropagation());
        renderTree(f, trees[f.id], 0, panel);
        wrap.append(panel);
      }
      bar.append(wrap);
    });

    const sw = el("div", "pill-wrap");
    sw.append(pill("Trier", state.sort !== "recent", "sort"));
    if (state.open === "sort") {
      const panel = el("div", "panel");
      panel.addEventListener("click", (e) => e.stopPropagation());
      SORTS.forEach((s) => {
        const row = el("label", "opt");
        const r = document.createElement("input");
        r.type = "radio";
        r.name = "sort";
        r.checked = state.sort === s.id;
        r.addEventListener("change", () => {
          state.sort = s.id;
          state.open = null;
          update();
        });
        row.append(r, el("span", "opt-label", s.label));
        panel.append(row);
      });
      sw.append(panel);
    }
    bar.append(sw);

    if (totalActive()) {
      const clear = el("button", "pill clear", "Tout effacer ✕");
      clear.type = "button";
      clear.addEventListener("click", reset);
      bar.append(clear);
    }

    const panel = bar.querySelector(".panel");
    if (panel) panel.scrollTop = scroll;
    if (focusKey) {
      const target = [...bar.querySelectorAll("[data-focus]")].find((n) => n.dataset.focus === focusKey);
      if (target) target.focus();
    }
  }

  function buildActive() {
    const box = $("activeTags");
    box.innerHTML = "";
    facets.forEach((f) =>
      effective(f.id).forEach((key) => {
        const path = key.split(SEP);
        const chip = el("button", "tag active", path[path.length - 1] + " ✕");
        chip.type = "button";
        chip.title = f.label + " : " + path.join(" › ");
        chip.setAttribute("aria-label", "Retirer le filtre " + path[path.length - 1]);
        chip.addEventListener("click", () => toggleNode(f.id, path));
        box.append(chip);
      })
    );
  }

  // ---------- Textes d'une photo ----------
  const titleOf = (p) => p.title || p.latin || "";
  const formatDate = (d) => (d ? MONTHS[Number(d.slice(5, 7)) - 1] + " " + d.slice(0, 4) : "");
  const placeText = (p) => (p.place ? p.place.slice(1).slice().reverse().join(", ") : "");
  const metaText = (p) => [placeText(p), formatDate(p.date)].filter(Boolean).join(" · ");

  // Pastilles cliquables : classe (ex. Mammifères) et pays, qui appliquent le filtre correspondant.
  function chipsOf(p) {
    const out = [];
    const seen = new Set();
    const add = (fid, path) => {
      const key = fid + ":" + path.join(SEP);
      if (!seen.has(key)) { seen.add(key); out.push({ fid, path }); }
    };
    (p.taxa || []).forEach((pa) => add("taxon", pa.slice(0, 2)));
    if (p.place) add("place", p.place.slice(0, 2));
    return out;
  }

  function sorted(list) {
    const out = list.slice();
    const name = (a, b) => titleOf(a).localeCompare(titleOf(b), "fr");
    if (state.sort === "recent") out.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    if (state.sort === "old") out.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
    if (state.sort === "az") out.sort(name);
    if (state.sort === "za") out.sort((a, b) => name(b, a));
    return out;
  }

  // ---------- Galerie ----------
  function buildGallery() {
    const g = $("gallery");
    g.innerHTML = "";
    state.visible = sorted(photos.filter((p) => matches(p)));

    state.visible.forEach((p, i) => {
      const fig = el("figure", "ph");
      const open = el("button", "ph-img");
      open.type = "button";
      if (p.pending) {
        // Photo listée mais dont l'image n'est pas encore ajoutée.
        open.classList.add("missing");
        open.disabled = true;
        open.style.aspectRatio = (p.w || 720) + " / " + (p.h || 480);
        open.append(el("span", null, "📷 Photo à venir"));
      } else {
        open.setAttribute("aria-label", "Agrandir : " + titleOf(p));
        const img = document.createElement("img");
        img.src = p.thumb || p.src;
        img.alt = titleOf(p) + (p.title && p.latin ? " (" + p.latin + ")" : "");
        if (p.w && p.h) { img.width = p.w; img.height = p.h; }
        img.loading = "lazy";
        open.append(img);
        open.addEventListener("click", () => openLightbox(i));
      }

      const cap = el("figcaption", "ph-cap");
      cap.append(el("strong", p.title ? null : "latin", titleOf(p)));
      if (p.title && p.latin) cap.append(el("em", "ph-sub", p.latin));
      const meta = metaText(p);
      if (meta) cap.append(el("span", "ph-meta", meta));
      const tags = el("div", "ph-tags");
      chipsOf(p).forEach(({ fid, path }) => {
        const on = state.sel[fid].has(path.join(SEP));
        const t = el("button", "tag" + (on ? " active" : ""), path[path.length - 1]);
        t.type = "button";
        t.title = "Filtrer : " + path.join(" › ");
        t.addEventListener("click", () => toggleNode(fid, path));
        tags.append(t);
      });
      cap.append(tags);
      fig.append(open, cap);
      g.append(fig);
    });

    const n = state.visible.length;
    $("count").textContent = n + (n > 1 ? " photos" : " photo") + (totalActive() ? " sur " + photos.length : "");
    $("empty").hidden = n > 0;
  }

  function update() {
    buildFilters();
    buildActive();
    buildGallery();
  }

  // ---------- Visionneuse ----------
  const lb = $("lightbox");

  function showLightbox() {
    const p = state.visible[state.lbIndex];
    $("lbImg").src = p.src;
    $("lbImg").alt = titleOf(p);
    const cap = $("lbCap");
    cap.innerHTML = "";
    cap.append(el("strong", p.title ? null : "latin", titleOf(p)));
    if (p.title && p.latin) cap.append(el("em", null, p.latin));
    const meta = metaText(p);
    if (meta) cap.append(el("span", null, meta));
    const tags = el("div", "ph-tags");
    chipsOf(p).forEach(({ path }) => tags.append(el("span", "tag static", path[path.length - 1])));
    cap.append(tags);
    $("lbPrev").hidden = $("lbNext").hidden = state.visible.filter((x) => !x.pending).length < 2;
  }

  function openLightbox(i) {
    state.lbIndex = i;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    showLightbox();
    $("lbClose").focus();
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function step(d) {
    const n = state.visible.length;
    let i = state.lbIndex;
    for (let k = 0; k < n; k++) {
      i = (i + d + n) % n;
      if (!state.visible[i].pending) { state.lbIndex = i; break; }
    }
    showLightbox();
  }

  $("lbClose").addEventListener("click", closeLightbox);
  $("lbPrev").addEventListener("click", () => step(-1));
  $("lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  $("emptyReset").addEventListener("click", reset);

  document.addEventListener("click", () => {
    if (state.open) { state.open = null; buildFilters(); }
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    } else if (e.key === "Escape" && state.open) {
      state.open = null;
      buildFilters();
    }
  });

  update();
})();
