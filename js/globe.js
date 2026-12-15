// Globe plein écran : un point lumineux par destination, clic = zoom + vidéo.
// Une destination peut avoir des subdivisions ("spots") : au clic, elles apparaissent sur le globe.
// Deux cartes (vignettes en haut à gauche) : "Expédition" (lieux de tournage) et "Ascension" (sommets gravis).
(function () {
  const expeditions = window.ARTHROPSIDA_VIDEOS || [];
  const ascents = window.ARTHROPSIDA_ASCENTS || [];
  const MODES = {
    expedition: {
      data: expeditions,
      title: "Où a-t-on filmé ?",
      hint: "Choisissez une destination dans la liste ou sur le globe.",
      view: { lat: 25, lng: 60, altitude: 2.4 },
      texture: "earth-blue-marble.jpg", // vue satellite
      bumpScale: 10
    },
    ascension: {
      data: ascents,
      title: "Où a-t-on grimpé ?",
      hint: "Choisissez un sommet dans la liste ou sur le globe.",
      view: { lat: 30, lng: 10, altitude: 2.6 },
      texture: "earth-topo.jpg", // carte topographique (relief coloré)
      bumpScale: 22 // relief plus marqué pour faire ressortir les montagnes
    }
  };
  let mode = "expedition";
  let videos = expeditions; // jeu de données de la carte active
  const panelTitle = document.getElementById("panelTitle");
  const panelHint = document.getElementById("panelHint");
  const modeSwitch = document.getElementById("modeSwitch");
  const container = document.getElementById("globe");
  const detail = document.getElementById("detail");
  const list = document.getElementById("list");
  const panel = document.getElementById("panel");
  const panelOpen = document.getElementById("panelOpen");
  const CHANNEL = "https://www.youtube.com/@arthropsida1997";
  const IMG = "assets/globe/";

  if (typeof Globe !== "function") {
    container.textContent = "Impossible de charger le globe.";
    return;
  }

  const colorOf = (d) => d.color || "#ffb703";
  const flagImg = (cc) => {
    const i = document.createElement("img");
    i.className = "flag-img";
    i.src = "https://flagcdn.com/w40/" + cc + ".png";
    i.alt = "";
    i.onerror = () => i.remove();
    return i;
  };

  // Les spots héritent du pays, du drapeau et de la couleur de leur destination.
  expeditions.forEach((v) => {
    (v.spots || []).forEach((s) => {
      s.parent = v;
      s.cc = v.cc;
      s.country = v.country;
      s.color = s.color || v.color;
    });
  });

  // Étiquettes HTML (les accents s'affichent correctement, contrairement aux étiquettes 3D)
  function makeLabel(v) {
    if (v._el) return v._el;
    const e = document.createElement("div");
    e.className = "geo-label" + (v.parent ? " sub" : "");
    e.style.setProperty("--c", colorOf(v));
    e.style.setProperty("--dx", (v.labelDx || 0) + "px");
    e.append(flagImg(v.cc), document.createTextNode(v.title));
    e.addEventListener("click", () => select(v));
    v._el = e;
    return e;
  }
  expeditions.concat(ascents).forEach((v) => {
    makeLabel(v);
    (v.spots || []).forEach(makeLabel);
  });

  // Éléments actuellement affichés sur le globe (destinations, ou spots de la destination ouverte).
  let shown = videos.slice();

  const world = Globe()(container)
    .globeImageUrl(IMG + "earth-blue-marble.jpg")
    .bumpImageUrl(IMG + "earth-topology.png")
    .backgroundImageUrl(IMG + "night-sky.png")
    .atmosphereColor("#7fd8ff")
    .atmosphereAltitude(0.22)
    .pointsData(shown)
    .pointLat("lat")
    .pointLng("lng")
    .pointColor(colorOf)
    .pointAltitude((d) => (d.parent ? 0.02 : 0.05))
    .pointRadius((d) => (d.parent ? 0.12 : 0.6))
    .onPointClick((d) => select(d))
    .ringsData(shown)
    .ringLat("lat")
    .ringLng("lng")
    .ringColor((d) => (t) => {
      const n = parseInt(colorOf(d).slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${1 - t})`;
    })
    .ringMaxRadius((d) => (d.parent ? 0.7 : 4.5))
    .ringPropagationSpeed((d) => (d.parent ? 0.35 : 2))
    .ringRepeatPeriod(1400)
    .htmlElementsData(shown)
    .htmlLat("lat")
    .htmlLng("lng")
    .htmlAltitude(0.06)
    .htmlElement((d) => d._el);

  function setShown(items) {
    if (items.length === shown.length && items.every((x, i) => x === shown[i])) return;
    shown = items;
    world.pointsData(shown).ringsData(shown).htmlElementsData(shown);
  }

  const controls = world.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;
  controls.minDistance = 110; // permet de zoomer au niveau d'une île

  function resize() {
    world.width(window.innerWidth).height(window.innerHeight);
  }
  window.addEventListener("resize", resize);
  resize();
  world.pointOfView(MODES.expedition.view, 0);

  // Masque les étiquettes situées sur la face cachée du globe.
  function updateLabels() {
    const cam = world.camera().position;
    shown.forEach((v) => {
      const p = world.getCoords(v.lat, v.lng, 0.06);
      const dot = p.x * cam.x + p.y * cam.y + p.z * cam.z;
      const front = dot > p.x * p.x + p.y * p.y + p.z * p.z;
      v._el.style.opacity = front ? "1" : "0";
      v._el.style.pointerEvents = front ? "auto" : "none";
    });
    requestAnimationFrame(updateLabels);
  }
  updateLabels();

  function el(tag, text, cls) {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }

  function link(href, text, cls) {
    const a = el("a", text, cls);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  // Une "vidéo" = { youtubeId?, playlistId? }
  function embedUrl(m) {
    const base = "https://www.youtube-nocookie.com/embed/";
    const l = m.playlistId ? "list=" + encodeURIComponent(m.playlistId) : "";
    if (m.youtubeId) return base + encodeURIComponent(m.youtubeId) + (l ? "?" + l : "");
    return base + "videoseries" + (l ? "?" + l : "");
  }

  function watchUrl(m) {
    if (m.youtubeId) {
      return "https://www.youtube.com/watch?v=" + encodeURIComponent(m.youtubeId) +
        (m.playlistId ? "&list=" + encodeURIComponent(m.playlistId) : "");
    }
    return "https://www.youtube.com/playlist?list=" + encodeURIComponent(m.playlistId);
  }

  // Liste des vidéos d'un élément : celles du spot, sinon la sienne (si elle existe).
  function mediaOf(v) {
    if (v.videos) return v.videos;
    return v.youtubeId || v.playlistId ? [v] : [];
  }

  function setPanel(open) {
    panel.classList.toggle("hidden", !open);
    panelOpen.classList.toggle("show", !open);
  }
  document.getElementById("panelClose").addEventListener("click", () => setPanel(false));
  panelOpen.addEventListener("click", () => setPanel(true));

  function chip(text, color, active, onClick) {
    const b = el("button", text);
    b.type = "button";
    b.style.setProperty("--c", color);
    if (active) b.classList.add("sel");
    b.addEventListener("click", onClick);
    return b;
  }

  function select(v, mediaIndex) {
    const parent = v.parent || v;
    const idx = mediaIndex || 0;

    controls.autoRotate = false;
    setPanel(true);

    // Sur le globe : les spots de la destination ouverte remplacent le point de la destination.
    if (parent.spots) {
      setShown(videos.filter((x) => x !== parent).concat(parent.spots));
    } else {
      setShown(videos);
    }

    // Ne relance le vol de caméra que si on change de lieu (pas quand on change seulement de vidéo).
    if (mediaIndex === undefined) {
      const altitude = v.zoom || 1.4;
      // Décale légèrement la vue pour que le lieu ne soit pas caché par le panneau.
      const shift = window.innerWidth > 860 ? 14 * (altitude / 1.4) : 0;
      world.pointOfView({ lat: v.lat, lng: v.lng + shift, altitude }, 1500);
    }

    const medias = mediaOf(v);
    const m = medias[idx];

    const title = el("h3");
    title.append(flagImg(v.cc), document.createTextNode(v.title));
    const where = v.place ? v.country + " · " + v.place : v.country;

    const nodes = [];

    // Fil d'Ariane : Destination › Spot
    if (v.parent) {
      const crumbs = el("div", null, "crumbs");
      const back = el("button", "← " + parent.title);
      back.type = "button";
      back.addEventListener("click", () => select(parent));
      crumbs.append(back, el("span", "›"), el("span", v.title));
      nodes.push(crumbs);
    }

    nodes.push(title, el("p", "📍 " + where, "meta"));
    if (v.precision === "pays") {
      nodes.push(el("p", "Position approximative (centre du pays).", "meta"));
    } else if (v.precision === "zone") {
      nodes.push(el("p", "Position approximative (centre du massif / de l'itinéraire).", "meta"));
    }

    // Sélecteur de vidéo quand un spot en compte plusieurs
    if (medias.length > 1) {
      const chips = el("div", null, "chips");
      medias.forEach((x, i) =>
        chips.append(chip(x.label || "Vidéo " + (i + 1), colorOf(v), i === idx, () => select(v, i)))
      );
      nodes.push(chips);
    }

    if (m) {
      const frame = el("div", null, "video-embed");
      const iframe = document.createElement("iframe");
      iframe.src = embedUrl(m);
      iframe.title = v.title + (medias.length > 1 ? " — " + (m.label || "Vidéo " + (idx + 1)) : "");
      iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      frame.append(iframe);

      const links = el("div", null, "links");
      links.append(link(watchUrl(m), "Voir sur YouTube", "primary"), link(CHANNEL, "La chaîne"));
      if (m.playlistId && m.youtubeId) {
        links.append(link("https://www.youtube.com/playlist?list=" + encodeURIComponent(m.playlistId), "Playlist"));
      }
      nodes.push(frame, links);
    }

    // Subdivisions : celles de la destination (ou les "sœurs" du spot ouvert)
    if (parent.spots) {
      nodes.push(el("h4", v.parent ? "Autres lieux : " + parent.title : "Choisissez un lieu"));
      const chips = el("div", null, "chips");
      parent.spots.forEach((s) =>
        chips.append(chip(s.title, colorOf(s), s === v, () => select(s)))
      );
      nodes.push(chips);
    }

    detail.replaceChildren(...nodes);

    list.querySelectorAll("button").forEach((b) =>
      b.classList.toggle("active", b.dataset.id === parent.id)
    );
  }

  function buildList() {
    list.replaceChildren();
    videos.forEach((v) => {
      const li = document.createElement("li");
      const btn = el("button");
      btn.dataset.id = v.id;
      btn.style.borderLeftColor = colorOf(v);
      const text = document.createElement("span");
      text.append(document.createTextNode(v.title), el("small", v.place || v.country));
      btn.append(flagImg(v.cc), text);
      btn.addEventListener("click", () => select(v));
      li.append(btn);
      list.append(li);
    });
  }

  // Bascule entre les cartes "Expédition" et "Ascension".
  function setMode(name) {
    if (!MODES[name] || (name === mode && list.children.length)) return;
    mode = name;
    const m = MODES[name];
    videos = m.data;
    panelTitle.textContent = m.title;
    panelHint.textContent = m.hint;
    modeSwitch.querySelectorAll(".mode-card").forEach((b) => {
      const on = b.dataset.mode === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    world.globeImageUrl(IMG + m.texture);
    try { world.globeMaterial().bumpScale = m.bumpScale; } catch (e) {}
    detail.replaceChildren();
    buildList();
    setShown(videos.slice());
    controls.autoRotate = true;
    world.pointOfView(m.view, 1500);
  }
  modeSwitch.querySelectorAll(".mode-card").forEach((b) =>
    b.addEventListener("click", () => setMode(b.dataset.mode))
  );

  buildList();
})();
