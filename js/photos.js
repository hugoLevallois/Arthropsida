// Galerie photos : filtres à facettes (Groupe, Région…) + tri + visionneuse.
// Logique : plusieurs tags dans une même facette = OU ; facettes différentes = ET.
(function () {
  const { facets, photos } = window.PHOTOS_DATA;

  const tagIndex = {};
  facets.forEach((f) => f.tags.forEach((t) => (tagIndex[t.id] = { ...t, facet: f.id })));

  const SORTS = [
    { id: "default", label: "Par défaut" },
    { id: "az", label: "Titre A → Z" },
    { id: "za", label: "Titre Z → A" }
  ];

  const state = { selected: new Set(), sort: "default", open: null, visible: [], lbIndex: -1 };

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // ---------- Filtrage ----------
  function matches(photo, selected, ignoreFacet) {
    return facets.every((f) => {
      if (f.id === ignoreFacet) return true;
      const picked = f.tags.filter((t) => selected.has(t.id));
      return !picked.length || picked.some((t) => photo.tags.includes(t.id));
    });
  }

  // Nombre de photos par tag, compte tenu des filtres des AUTRES facettes.
  function count(tagId) {
    const facet = tagIndex[tagId].facet;
    return photos.filter((p) => matches(p, state.selected, facet) && p.tags.includes(tagId)).length;
  }

  function sortedList(list) {
    const out = list.slice();
    const cmp = (a, b) => a.title.localeCompare(b.title, "fr");
    if (state.sort === "az") out.sort(cmp);
    if (state.sort === "za") out.sort((a, b) => cmp(b, a));
    return out;
  }

  // ---------- Barre de filtres ----------
  function buildFilters() {
    const bar = $("filters");
    bar.innerHTML = "";

    facets.forEach((f) => {
      const n = f.tags.filter((t) => state.selected.has(t.id)).length;
      const wrap = el("div", "pill-wrap");
      const btn = el("button", "pill" + (n ? " on" : ""), f.label + (n ? " (" + n + ")" : ""));
      btn.type = "button";
      btn.setAttribute("aria-haspopup", "true");
      btn.setAttribute("aria-expanded", String(state.open === f.id));
      btn.append(el("span", "chev", "▾"));
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.open = state.open === f.id ? null : f.id;
        buildFilters();
      });
      wrap.append(btn);

      if (state.open === f.id) {
        const panel = el("div", "panel");
        panel.addEventListener("click", (e) => e.stopPropagation());
        f.tags.forEach((t) => {
          const c = count(t.id);
          const checked = state.selected.has(t.id);
          const row = el("label", "opt" + (!c && !checked ? " zero" : ""));
          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = checked;
          cb.disabled = !c && !checked;
          cb.addEventListener("change", () => toggle(t.id));
          row.append(cb, el("span", "opt-label", t.label), el("span", "opt-n", String(c)));
          panel.append(row);
        });
        wrap.append(panel);
      }
      bar.append(wrap);
    });

    // Tri
    const sw = el("div", "pill-wrap");
    const sb = el("button", "pill" + (state.sort !== "default" ? " on" : ""), "Trier");
    sb.type = "button";
    sb.setAttribute("aria-haspopup", "true");
    sb.setAttribute("aria-expanded", String(state.open === "sort"));
    sb.append(el("span", "chev", "▾"));
    sb.addEventListener("click", (e) => {
      e.stopPropagation();
      state.open = state.open === "sort" ? null : "sort";
      buildFilters();
    });
    sw.append(sb);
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

    if (state.selected.size) {
      const clear = el("button", "pill clear", "Tout effacer ✕");
      clear.type = "button";
      clear.addEventListener("click", reset);
      bar.append(clear);
    }
  }

  function buildActive() {
    const box = $("activeTags");
    box.innerHTML = "";
    state.selected.forEach((id) => {
      const chip = el("button", "tag active", tagIndex[id].label + " ✕");
      chip.type = "button";
      chip.setAttribute("aria-label", "Retirer le filtre " + tagIndex[id].label);
      chip.addEventListener("click", () => toggle(id));
      box.append(chip);
    });
  }

  // ---------- Galerie ----------
  function buildGallery() {
    const g = $("gallery");
    g.innerHTML = "";
    state.visible = sortedList(photos.filter((p) => matches(p, state.selected)));

    state.visible.forEach((p, i) => {
      const fig = el("figure", "ph");
      const open = el("button", "ph-img");
      open.type = "button";
      open.setAttribute("aria-label", "Agrandir : " + p.title);
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = p.title + (p.caption ? " — " + p.caption : "");
      img.loading = "lazy";
      open.append(img);
      open.addEventListener("click", () => openLightbox(i));

      const cap = el("figcaption", "ph-cap");
      cap.append(el("strong", null, p.title));
      const tags = el("div", "ph-tags");
      p.tags.forEach((id) => {
        if (!tagIndex[id]) return;
        const t = el("button", "tag" + (state.selected.has(id) ? " active" : ""), tagIndex[id].label);
        t.type = "button";
        t.title = "Filtrer : " + tagIndex[id].label;
        t.addEventListener("click", () => toggle(id));
        tags.append(t);
      });
      cap.append(tags);
      fig.append(open, cap);
      g.append(fig);
    });

    const n = state.visible.length;
    $("count").textContent = n + (n > 1 ? " photos" : " photo") + (state.selected.size ? " sur " + photos.length : "");
    $("empty").hidden = n > 0;
  }

  function update() {
    buildFilters();
    buildActive();
    buildGallery();
  }

  function toggle(id) {
    state.selected.has(id) ? state.selected.delete(id) : state.selected.add(id);
    update();
  }

  function reset() {
    state.selected.clear();
    update();
  }

  // ---------- Visionneuse ----------
  const lb = $("lightbox");

  function showLightbox() {
    const p = state.visible[state.lbIndex];
    $("lbImg").src = p.src;
    $("lbImg").alt = p.title;
    const cap = $("lbCap");
    cap.innerHTML = "";
    cap.append(el("strong", null, p.title));
    if (p.caption) cap.append(el("span", null, p.caption));
    const tags = el("div", "ph-tags");
    p.tags.forEach((id) => tagIndex[id] && tags.append(el("span", "tag static", tagIndex[id].label)));
    cap.append(tags);
    const many = state.visible.length > 1;
    $("lbPrev").hidden = $("lbNext").hidden = !many;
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
    state.lbIndex = (state.lbIndex + d + n) % n;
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
