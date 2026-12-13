// Globe plein écran : un point lumineux par destination, clic = zoom + vidéo.
(function () {
  const videos = window.ARTHROPSIDA_VIDEOS || [];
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

  // Étiquettes HTML (les accents s'affichent correctement, contrairement aux étiquettes 3D)
  videos.forEach((v) => {
    const e = document.createElement("div");
    e.className = "geo-label";
    e.style.setProperty("--c", colorOf(v));
    e.append(flagImg(v.cc), document.createTextNode(v.title));
    e.addEventListener("click", () => select(v));
    v._el = e;
  });

  const world = Globe()(container)
    .globeImageUrl(IMG + "earth-blue-marble.jpg")
    .bumpImageUrl(IMG + "earth-topology.png")
    .backgroundImageUrl(IMG + "night-sky.png")
    .atmosphereColor("#7fd8ff")
    .atmosphereAltitude(0.22)
    .pointsData(videos)
    .pointLat("lat")
    .pointLng("lng")
    .pointColor(colorOf)
    .pointAltitude(0.05)
    .pointRadius(0.6)
    .onPointClick(select)
    .ringsData(videos)
    .ringLat("lat")
    .ringLng("lng")
    .ringColor((d) => (t) => {
      const n = parseInt(colorOf(d).slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${1 - t})`;
    })
    .ringMaxRadius(4.5)
    .ringPropagationSpeed(2)
    .ringRepeatPeriod(1400)
    .htmlElementsData(videos)
    .htmlLat("lat")
    .htmlLng("lng")
    .htmlAltitude(0.06)
    .htmlElement((d) => d._el);

  const controls = world.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;
  controls.minDistance = 130;

  function resize() {
    world.width(window.innerWidth).height(window.innerHeight);
  }
  window.addEventListener("resize", resize);
  resize();
  world.pointOfView({ lat: 25, lng: 60, altitude: 2.4 }, 0);

  // Masque les étiquettes situées sur la face cachée du globe.
  function updateLabels() {
    const cam = world.camera().position;
    videos.forEach((v) => {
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

  function embedUrl(v) {
    const base = "https://www.youtube-nocookie.com/embed/";
    const l = v.playlistId ? "list=" + encodeURIComponent(v.playlistId) : "";
    if (v.youtubeId) return base + encodeURIComponent(v.youtubeId) + (l ? "?" + l : "");
    return base + "videoseries" + (l ? "?" + l : "");
  }

  function watchUrl(v) {
    if (v.youtubeId) {
      return "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtubeId) +
        (v.playlistId ? "&list=" + encodeURIComponent(v.playlistId) : "");
    }
    return "https://www.youtube.com/playlist?list=" + encodeURIComponent(v.playlistId);
  }

  function setPanel(open) {
    panel.classList.toggle("hidden", !open);
    panelOpen.classList.toggle("show", !open);
  }
  document.getElementById("panelClose").addEventListener("click", () => setPanel(false));
  panelOpen.addEventListener("click", () => setPanel(true));

  function select(v) {
    controls.autoRotate = false;
    setPanel(true);
    // Décale légèrement la vue pour que le lieu ne soit pas caché par le panneau.
    const shift = window.innerWidth > 860 ? 14 : 0;
    world.pointOfView({ lat: v.lat, lng: v.lng + shift, altitude: 1.4 }, 1500);

    const frame = el("div", null, "video-embed");
    const iframe = document.createElement("iframe");
    iframe.src = embedUrl(v);
    iframe.title = v.title;
    iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    frame.append(iframe);

    const links = el("div", null, "links");
    links.append(link(watchUrl(v), "Voir sur YouTube", "primary"), link(CHANNEL, "La chaîne"));
    if (v.playlistId && v.youtubeId) {
      links.append(link("https://www.youtube.com/playlist?list=" + encodeURIComponent(v.playlistId), "Playlist"));
    }

    const title = el("h3");
    title.append(flagImg(v.cc), document.createTextNode(v.title));
    const where = v.place ? v.country + " · " + v.place : v.country;
    detail.replaceChildren(
      title,
      el("p", "📍 " + where, "meta"),
      v.precision === "pays" ? el("p", "Position approximative (centre du pays).", "meta") : document.createTextNode(""),
      frame,
      links
    );

    list.querySelectorAll("button").forEach((b) =>
      b.classList.toggle("active", b.dataset.id === v.id)
    );
  }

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
})();
