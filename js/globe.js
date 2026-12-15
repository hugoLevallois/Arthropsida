// Globe plein écran : un point lumineux par destination, clic = zoom + vidéo.
// Une destination peut avoir des subdivisions ("spots") : au clic, elles apparaissent sur le globe.
// Deux cartes (vignettes en haut à gauche) : "Expédition" (lieux de tournage) et "Ascension" (sommets gravis).
(function () {
  const expeditions = window.ARTHROPSIDA_VIDEOS || [];
  const ascents = window.ARTHROPSIDA_ASCENTS || [];
  const sorties = window.ARTHROPSIDA_SORTIES || [];
  // Fond de carte OpenStreetMap (tuiles chargées uniquement dans l'onglet "Sortie Nature").
  const OSM_TILES = (x, y, l) => "https://tile.openstreetmap.org/" + l + "/" + x + "/" + y + ".png";
  const MODES = {
    expedition: {
      data: expeditions,
      title: "Où a-t-on filmé ?",
      hint: "Choisissez une destination dans la liste ou sur le globe.",
      view: { lat: 25, lng: 60, altitude: 2.4 },
      texture: "earth-blue-marble.jpg", // vue satellite
      bump: "earth-topology.png",
      bumpScale: 10
    },
    ascension: {
      data: ascents,
      title: "Où a-t-on grimpé ?",
      hint: "Choisissez un sommet dans la liste ou sur le globe.",
      view: { lat: 30, lng: 10, altitude: 2.6 },
      texture: "earth-topo.jpg", // carte topographique (relief coloré)
      bump: "earth-topology.png",
      bumpScale: 22 // relief plus marqué pour faire ressortir les montagnes
    },
    sorties: {
      data: sorties,
      title: "Quelles sorties nature ?",
      hint: "Choisissez une sortie dans la liste ou sur le globe. Zoomez : la carte OpenStreetMap se précise.",
      view: { lat: 47, lng: 2, altitude: 0.9 },
      texture: "earth-blue-marble.jpg", // visible le temps que les tuiles se chargent
      bump: null, // carte plate : pas de relief
      bumpScale: 0,
      tiles: OSM_TILES,
      tileMaxLevel: 15, // ~ vue de quartier : inutile d'aller jusqu'à la rue
      minDistance: 101.5, // permet de zoomer jusqu'à un département / une côte
      scalePoints: true, // points et anneaux rétrécissent quand on zoome
      declutter: true // masque les étiquettes qui se chevauchent
    }
  };
  let mode = "expedition";
  let videos = expeditions; // jeu de données de la carte active
  const panelTitle = document.getElementById("panelTitle");
  const panelHint = document.getElementById("panelHint");
  const modeSwitch = document.getElementById("modeSwitch");
  const mapAttrib = document.getElementById("mapAttrib");
  let altitude = 2.4; // altitude actuelle de la caméra (mise à jour au zoom)
  // Facteur d'échelle des points / anneaux / étiquettes : 1 au loin, petit quand on zoome (onglets "scalePoints").
  let current = null; // élément sélectionné : son étiquette est toujours prioritaire
  const k = () => (MODES[mode].scalePoints ? Math.min(1, Math.max(0.02, altitude / 2.4)) : 1);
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
    e.append(flagImg(v.cc), document.createTextNode(v.short || v.title));
    e.addEventListener("click", () => select(v));
    v._el = e;
    return e;
  }
  expeditions.concat(ascents, sorties).forEach((v) => {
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
    .pointAltitude((d) => (d.parent ? 0.02 : 0.05) * k())
    .pointRadius((d) => (d.parent ? 0.12 : 0.6) * k())
    .onPointClick((d) => select(d))
    .ringsData(shown)
    .ringLat("lat")
    .ringLng("lng")
    .ringColor((d) => (t) => {
      const n = parseInt(colorOf(d).slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${1 - t})`;
    })
    .ringMaxRadius((d) => (d.parent ? 0.7 : 4.5) * k())
    .ringPropagationSpeed((d) => (d.parent ? 0.35 : 2) * k())
    .ringRepeatPeriod(1400)
    .htmlElementsData(shown)
    .htmlLat("lat")
    .htmlLng("lng")
    .htmlAltitude(() => 0.06 * k())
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

  // Réapplique les accesseurs dépendant du zoom (de nouvelles fonctions forcent le rafraîchissement).
  let lastK = 1;
  function refreshScale() {
    lastK = k();
    world
      .pointAltitude((d) => (d.parent ? 0.02 : 0.05) * k())
      .pointRadius((d) => (d.parent ? 0.12 : 0.6) * k())
      .ringMaxRadius((d) => (d.parent ? 0.7 : 4.5) * k())
      .ringPropagationSpeed((d) => (d.parent ? 0.35 : 2) * k())
      .htmlAltitude(() => 0.06 * k());
  }
  world.onZoom((pov) => {
    altitude = pov.altitude;
    if (MODES[mode].scalePoints && Math.abs(Math.log(k() / lastK)) > 0.12) refreshScale();
  });

  function resize() {
    world.width(window.innerWidth).height(window.innerHeight);
  }
  window.addEventListener("resize", resize);
  resize();
  world.pointOfView(MODES.expedition.view, 0);

  // Masque les étiquettes situées sur la face cachée du globe (et, si demandé, celles qui se chevauchent).
  function updateLabels() {
    const cam = world.camera().position;
    const declutter = MODES[mode].declutter;
    const placed = [];
    let order = shown;
    if (declutter) {
      // Les points les plus proches du centre de l'écran sont servis en premier.
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      order = shown
        .map((v) => {
          const c = world.getScreenCoords(v.lat, v.lng, 0.06 * k());
          v._sc = c;
          return { v, d: v === current ? -1 : c ? (c.x - cx) ** 2 + (c.y - cy) ** 2 : Infinity };
        })
        .sort((a, b) => a.d - b.d)
        .map((o) => o.v);
    }
    order.forEach((v) => {
      const p = world.getCoords(v.lat, v.lng, 0.06 * k());
      const dot = p.x * cam.x + p.y * cam.y + p.z * cam.z;
      let visible = dot > p.x * p.x + p.y * p.y + p.z * p.z;
      if (visible && declutter && v._sc) {
        const w = (v._w = v._el.offsetWidth || v._w || 150) + 8;
        const box = { x: v._sc.x + (v.labelDx || 0) - w / 2, y: v._sc.y - 44, w, h: 30 };
        if (placed.some((b) => box.x < b.x + b.w && b.x < box.x + box.w && box.y < b.y + b.h && b.y < box.y + box.h)) {
          visible = false;
        } else {
          placed.push(box);
        }
      }
      v._el.style.opacity = visible ? "1" : "0";
      v._el.style.pointerEvents = visible ? "auto" : "none";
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
    current = v;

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
      // Sur les cartes très zoomées (OpenStreetMap), le décalage est plus fort : la vue est plus étroite.
      const shift = window.innerWidth > 860 ? (MODES[mode].scalePoints ? 24 : 10) * altitude : 0;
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
    } else if (v.precision === "approx") {
      nodes.push(el("p", "Position GPS approximative.", "meta"));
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
    world.bumpImageUrl(m.bump ? IMG + m.bump : null);
    try { world.globeMaterial().bumpScale = m.bumpScale; } catch (e) {}
    // Tuiles OpenStreetMap seulement dans l'onglet qui les demande ; sinon on retire le moteur de tuiles.
    world.globeTileEngineUrl(m.tiles || null);
    if (m.tileMaxLevel) world.globeTileEngineMaxLevel(m.tileMaxLevel);
    controls.minDistance = m.minDistance || 110;
    mapAttrib.classList.toggle("show", !!m.tiles);
    document.body.classList.toggle("map-light", !!m.tiles); // fond de carte clair : interface plus opaque
    refreshScale();
    current = null;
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
