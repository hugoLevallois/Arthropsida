// Globe interactif : un point lumineux par vidéo, clic = vidéo + zoom sur le lieu.
(function () {
  const videos = window.ARTHROPSIDA_VIDEOS || [];
  const container = document.getElementById("globe");
  const detail = document.getElementById("detail");
  const list = document.getElementById("list");
  const CHANNEL = "https://www.youtube.com/@arthropsida1997";
  const IMG = "https://unpkg.com/three-globe/example/img/";

  if (typeof Globe !== "function") {
    container.textContent = "Impossible de charger le globe (connexion requise).";
    return;
  }

  const world = Globe()(container)
    .globeImageUrl(IMG + "earth-blue-marble.jpg")
    .bumpImageUrl(IMG + "earth-topology.png")
    .backgroundImageUrl(IMG + "night-sky.png")
    .atmosphereColor("#7fd6a0")
    .atmosphereAltitude(0.18)
    .pointsData(videos)
    .pointLat("lat")
    .pointLng("lng")
    .pointColor(() => "#ffb84d")
    .pointAltitude(0.03)
    .pointRadius(0.45)
    .pointLabel((d) => {
      const tip = document.createElement("div");
      tip.className = "tip";
      const b = document.createElement("b");
      b.textContent = d.title;
      tip.append(b, document.createElement("br"), document.createTextNode(d.country));
      return tip;
    })
    .onPointClick(select)
    .ringsData(videos)
    .ringLat("lat")
    .ringLng("lng")
    .ringColor(() => (t) => `rgba(255,184,77,${1 - t})`)
    .ringMaxRadius(3.5)
    .ringPropagationSpeed(2)
    .ringRepeatPeriod(1500);

  const controls = world.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.5;

  function resize() {
    world.width(container.clientWidth).height(container.clientHeight);
  }
  window.addEventListener("resize", resize);
  resize();

  // Vue de départ : Afrique de l'Est, pour mettre la Tanzanie en avant.
  world.pointOfView({ lat: -5, lng: 25, altitude: 2.4 }, 0);

  function el(tag, text, cls) {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }

  function link(href, text) {
    const a = el("a", text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function select(v) {
    controls.autoRotate = false;
    world.pointOfView({ lat: v.lat, lng: v.lng, altitude: 1.3 }, 1500);

    let src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtubeId);
    if (v.playlistId) src += "?list=" + encodeURIComponent(v.playlistId);

    const frame = el("div", null, "video-embed");
    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = v.title;
    iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    frame.append(iframe);

    const links = el("div", null, "links");
    links.append(
      link("https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtubeId), "Voir sur YouTube"),
      link(CHANNEL, "La chaîne")
    );
    if (v.playlistId) {
      links.append(link("https://www.youtube.com/playlist?list=" + encodeURIComponent(v.playlistId), "Playlist"));
    }

    const where = v.place ? v.country + " · " + v.place : v.country;
    detail.replaceChildren(
      el("h2", v.title),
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
    btn.append(document.createTextNode(v.title), el("small", v.country));
    btn.addEventListener("click", () => select(v));
    li.append(btn);
    list.append(li);
  });
})();
