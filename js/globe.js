// Globe plein écran : un point lumineux par destination, clic = zoom + vidéo.
// Une destination peut avoir des subdivisions ("spots") : au clic, elles apparaissent sur le globe.
// Quatre cartes (vignettes en haut à gauche) : Expédition, Ascension, Sortie Nature saisons 1 et 2 (fond de carte local).
(function () {
  const expeditions = window.ARTHROPSIDA_VIDEOS || [];
  const ascents = window.ARTHROPSIDA_ASCENTS || [];
  const sorties = window.ARTHROPSIDA_SORTIES || [];
  const sorties2 = window.ARTHROPSIDA_SORTIES2 || [];
  const hasGeo = (d) => typeof d.lat === "number"; // les vidéos sans GPS n'ont pas de point sur le globe

  // ---- Fond de carte MapTiler "Aquarelle" (onglets "Sortie Nature") ---------------------------------------
  // Tuiles raster chargées à la demande depuis l'API MapTiler (clé et style dans data/map-config.js).
  // La carte aquarelle remplace le globe satellite dès l'ouverture de l'onglet, à toutes les altitudes.
  const MC = window.ARTHROPSIDA_MAP || {};
  const hasTiles = !!(MC.key && MC.key.indexOf("COLLEZ") < 0);
  const mapTiles = (x, y, l) =>
    "https://api.maptiler.com/maps/" + (MC.style || "aquarelle-v4") + "/256/" + l + "/" + x + "/" + y + ".webp?key=" + MC.key;
  function applyTileCap() {
    if (hasTiles && tileCap !== MC.maxLevel) {
      tileCap = MC.maxLevel || 13;
      world.globeTileEngineMaxLevel(tileCap);
    }
  }
  let tileCap = -1;
  // Réglages communs des onglets "Sortie Nature" : carte aquarelle MapTiler, zoom poussé, pas de rotation automatique.
  const SORTIE_MODE = {
    texture: "earth-blue-marble.jpg", // globe satellite quand on est loin (aucune tuile chargée)
    bump: null,
    bumpScale: 0,
    cities: true, // noms de villes par-dessus la carte aquarelle
    minDistance: 100.6, // zoom très poussé (~ une commune)
    scalePoints: true, // points et anneaux rétrécissent quand on zoome
    declutter: true, // masque les étiquettes qui se chevauchent
    autoRotate: false, // pas de rotation : on explore la carte
    stopSpinOnTouch: true
  };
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
    sorties: Object.assign({}, SORTIE_MODE, {
      data: sorties,
      title: "Quelles sorties nature ?",
      hint: "Saison 1 : choisissez une sortie dans la liste ou sur la carte.",
      view: { lat: 46.8, lng: 6.5, altitude: 0.27 },
      tiles: mapTiles
    }),
    sorties2: Object.assign({}, SORTIE_MODE, {
      data: sorties2,
      title: "Quelles sorties nature ?",
      hint: "Saison 2 : choisissez une sortie dans la liste ou sur la carte.",
      view: { lat: 46.8, lng: 6.5, altitude: 0.27 },
      tiles: mapTiles
    })
  };
  let mode = "expedition";
  let videos = expeditions; // jeu de données de la carte active
  const panelTitle = document.getElementById("panelTitle");
  const panelHint = document.getElementById("panelHint");
  const modeSwitch = document.getElementById("modeSwitch");
  const mapAttrib = document.getElementById("mapAttrib");
  const mapWarn = document.getElementById("mapWarn");
  let camLat = 46.8, camLng = 6.5; // centre de la vue (mis à jour au zoom)
  let tilesOn = false; // le moteur de tuiles est-il actif ? (selon l'onglet et l'altitude de la caméra)
  let altitude = 2.4; // altitude actuelle de la caméra (mise à jour au zoom)
  // Facteur d'échelle des points / anneaux / étiquettes : 1 au loin, petit quand on zoome (onglets "scalePoints").
  let current = null; // élément sélectionné : son étiquette est toujours prioritaire
  const k = () => (MODES[mode].scalePoints ? Math.min(1, Math.max(0.003, altitude / 2.4)) : 1);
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
  expeditions.concat(ascents, sorties, sorties2).forEach((v) => {
    if (hasGeo(v)) makeLabel(v);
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
  // Onglets "explorer" : dès qu'on touche au globe (zoom à la molette / pincement, glisser), la rotation s'arrête.
  const stopSpin = () => {
    if (MODES[mode].stopSpinOnTouch) controls.autoRotate = false;
  };
  controls.addEventListener("start", stopSpin);
  container.addEventListener("wheel", stopSpin, { passive: true });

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
  // Active / coupe les tuiles : seulement dans les onglets concernés ET quand on est assez près
  // (au loin, on garde le globe satellite, sans aucune tuile).
  function applyTiles() {
    const m = MODES[mode];
    const want = hasTiles && !!m.tiles && altitude < (m.tilesBelow || Infinity);
    mapWarn.classList.toggle("show", !!m.tiles && !hasTiles);
    mapAttrib.classList.toggle("show", want);
    mapAttrib.classList.toggle("on", want);
    if (want === tilesOn) return;
    tilesOn = want;
    world.globeTileEngineUrl(want ? m.tiles : null);
  }

  world.onZoom((pov) => {
    altitude = pov.altitude;
    camLat = pov.lat;
    camLng = pov.lng;
    applyTileCap();
    applyTiles();
    if (MODES[mode].scalePoints && Math.abs(Math.log(k() / lastK)) > 0.12) refreshScale();
  });

  function resize() {
    world.width(window.innerWidth).height(window.innerHeight);
  }
  window.addEventListener("resize", resize);
  resize();
  world.pointOfView(MODES.expedition.view, 0);

  // Masque les étiquettes situées sur la face cachée du globe (et, si demandé, celles qui se chevauchent).
  // Noms de villes (data/villes.js), posés par-dessus la carte ; priorité aux grandes villes, sans chevauchement.
  const cityLayer = document.createElement("div");
  cityLayer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:3;overflow:hidden;display:none";
  document.body.appendChild(cityLayer);
  const cityStyle = document.createElement("style");
  cityStyle.textContent =
    ".city{position:absolute;left:0;top:0;white-space:nowrap;font:italic 600 13px Georgia,'Times New Roman',serif;color:#3b2f2a;" +
    "text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 5px #fff;transform:translate(-50%,-50%);opacity:0}" +
    ".city.r1{font-size:16px;font-weight:700}.city.r2{font-size:14px}.city.r4{font-size:12px}";
  document.head.appendChild(cityStyle);
  const CITY_ALT = { 1: 2, 2: 0.4, 3: 0.09, 4: 0.035 }; // altitude de caméra sous laquelle chaque rang apparaît
  const cities = (window.ARTHROPSIDA_VILLES || [])
    .map((s) => {
      const a = s.split("|");
      const e = document.createElement("div");
      e.className = "city r" + a[3];
      e.textContent = a[0];
      cityLayer.appendChild(e);
      return { el: e, lat: +a[1], lng: +a[2], rank: +a[3] };
    })
    .sort((a, b) => a.rank - b.rank);
  function updateCities(cam, placed) {
    const on = !!MODES[mode].cities && tilesOn;
    cityLayer.style.display = on ? "block" : "none";
    if (!on) return;
    cities.forEach((c) => {
      let visible = altitude < CITY_ALT[c.rank];
      let sc = null;
      if (visible) {
        const p = world.getCoords(c.lat, c.lng, 0);
        visible = p.x * cam.x + p.y * cam.y + p.z * cam.z > p.x * p.x + p.y * p.y + p.z * p.z;
        sc = visible && world.getScreenCoords(c.lat, c.lng, 0);
        visible = !!sc && sc.x > 0 && sc.y > 0 && sc.x < window.innerWidth && sc.y < window.innerHeight;
      }
      if (visible) {
        const w = (c._w = c._w || c.el.offsetWidth || 60) + 10;
        const box = { x: sc.x - w / 2, y: sc.y - 10, w, h: 20 };
        if (placed.some((b) => box.x < b.x + b.w && b.x < box.x + box.w && box.y < b.y + b.h && b.y < box.y + box.h)) visible = false;
        else placed.push(box);
      }
      if (visible) c.el.style.transform = "translate(" + (sc.x | 0) + "px," + (sc.y | 0) + "px) translate(-50%,-50%)";
      c.el.style.opacity = visible ? "1" : "0";
    });
  }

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
    updateCities(cam, placed);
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
      setShown(videos.filter((x) => x !== parent && hasGeo(x)).concat(parent.spots));
    } else {
      setShown(videos.filter(hasGeo));
    }

    // Ne relance le vol de caméra que si on change de lieu (pas quand on change seulement de vidéo).
    if (mediaIndex === undefined && hasGeo(v)) {
      const altitude = v.zoom || 1.4;
      // Décale légèrement la vue pour que le lieu ne soit pas caché par le panneau.
      // Sur les onglets très zoomés (Sortie Nature), le décalage est plus fort : la vue est plus étroite.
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
    if (!hasGeo(v)) {
      nodes.push(el("p", "Lieu non renseigné pour le moment.", "meta"));
    } else if (v.precision === "pays") {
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
    let sepDone = false;
    videos.forEach((v) => {
      if (!hasGeo(v) && !sepDone && videos.some(hasGeo)) {
        sepDone = true;
        list.append(el("li", "Lieu non renseigné", "list-sep"));
      }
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
    controls.minDistance = hasTiles || !m.tiles ? m.minDistance || 110 : 103; // sans carte : zoom limité
    tileCap = -1;
    applyTileCap();
    tilesOn = null;
    refreshScale();
    applyTiles();
    current = null;
    detail.replaceChildren();
    buildList();
    setShown(videos.filter(hasGeo));
    controls.autoRotate = m.autoRotate !== false;
    world.pointOfView(m.view, 1500);
  }
  modeSwitch.querySelectorAll(".mode-card").forEach((b) =>
    b.addEventListener("click", () => setMode(b.dataset.mode))
  );

  buildList();
})();
