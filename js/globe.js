// Globe interactif : un point lumineux par destination, clic = vidéo + zoom sur le lieu.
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

  const colorOf = (d) => d.color || "#ffb703";

  const world = Globe()(container)
    .globeImageUrl(IMG + "earth-blue-marble.jpg")
    .bumpImageUrl(IMG + "earth-topology.png")
    .backgroundImageUrl(IMG + "night-sky.png")
    .atmosphereColor("#9be7ff")
    .atmosphereAltitude(0.2)
    .pointsData(videos)
    .pointLat("lat")
    .pointLng("lng")
    .pointColor(colorOf)
    .pointAltitude(0.04)
    .pointRadius(0.55)
    .pointLabel((d) => {
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.textContent = d.flag + " " + d.title;
      return tip;
    })
    .onPointClick(select)
    .ringsData(videos)
    .ringLat("lat")
    .ringLng("lng")
    .ringColor((d) => (t) => {
      const c = colorOf(d);
      const n = parseInt(c.slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${1 - t})`;
    })
    .ringMaxRadius(4)
    .ringPropagationSpeed(2)
    .ringRepeatPeriod(1500)
    .labelsData(videos)
    .labelLat("lat")
    .labelLng("lng")
    .labelText((d) => d.country)
    .labelSize(1.3)
    .labelDotRadius(0)
    .labelColor(() => "rgba(255,255,255,0.95)")
    .labelAltitude(0.05)
    .labelResolution(2);

  const controls = world.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;

  function resize() {
    world.width(container.clientWidth).height(container.clientHeight);
  }
  window.addEventListener("resize", resize);
  resize();

  // Vue de départ : on voit l'Afrique de l'Est, l'Europe et l'Asie.
  world.pointOfView({ lat: 25, lng: 60, altitude: 2.6 }, 0);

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

  function embedUrl(v) {
    const base = "https://www.youtube-nocookie.com/embed/";
    const list = v.playlistId ? "list=" + encodeURIComponent(v.playlistId) : "";
    if (v.youtubeId) {
      return base + encodeURIComponent(v.youtubeId) + (list ? "?" + list : "");
    }
    return base + "videoseries" + (list ? "?" + list : "");
  }

  function watchUrl(v) {
    if (v.youtubeId) {
      return (
        "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtubeId) +
        (v.playlistId ? "&list=" + encodeURIComponent(v.playlistId) : "")
      );
    }
    return "https://www.youtube.com/playlist?list=" + encodeURIComponent(v.playlistId);
  }

  function select(v) {
    controls.autoRotate = false;
    world.pointOfView({ lat: v.lat, lng: v.lng, altitude: 1.4 }, 1500);

    const frame = el("div", null, "video-embed");
    const iframe = document.createElement("iframe");
    iframe.src = embedUrl(v);
    iframe.title = v.title;
    iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    frame.append(iframe);

    const links = el("div", null, "links");
    links.append(link(watchUrl(v), "Voir sur YouTube"), link(CHANNEL, "La chaîne"));
    if (v.playlistId && v.youtubeId) {
      links.append(link("https://www.youtube.com/playlist?list=" + encodeURIComponent(v.playlistId), "Playlist"));
    }

    const where = v.place ? v.country + " · " + v.place : v.country;
    detail.replaceChildren(
      el("h3", v.flag + " " + v.title),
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
    btn.append(el("span", v.flag, "flag"), text);
    btn.addEventListener("click", () => select(v));
    li.append(btn);
    list.append(li);
  });
})();
