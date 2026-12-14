// Arbre du vivant : carte radiale zoomable du règne animal (canvas, sans bibliothèque).
(function () {
  "use strict";

  const DATA = window.ARTHROPSIDA_TREE;
  const LINKS = window.ARTHROPSIDA_TREE_LINKS || {};
  const CHANNEL = "https://www.youtube.com/@arthropsida1997";
  const RANKS = {
    R: "Règne", E: "Embranchement", SE: "Sous-embranchement", C: "Classe", SC: "Sous-classe",
    IC: "Infra-classe", CL: "Groupe", SO: "Super-ordre", O: "Ordre", IO: "Infra-ordre",
    F: "Famille", G: "Genre", S: "Espèce", SS: "Sous-espèce"
  };
  const FONT = 'Nunito, system-ui, -apple-system, "Segoe UI", sans-serif';

  const canvas = document.getElementById("tree");
  const ctx = canvas.getContext("2d");
  const panel = document.getElementById("panel");
  const panelOpenBtn = document.getElementById("panelOpen");
  const tip = document.getElementById("tip");

  // ---------- Regroupement par genre ----------
  // Quand 2 espèces (ou plus) d'un même niveau partagent le même genre (1er mot du nom scientifique),
  // on crée un nœud « genre » qui les rassemble : Capra → Capra ibex + Capra aegagrus.
  // Si un nœud de ce genre existe déjà au même niveau, les espèces y sont rangées.
  function groupGenera(a) {
    const kids = a[3];
    if (!kids || !kids.length) return a;
    const items = kids.map(groupGenera);
    const genusOf = (k) => k[0].split(" ")[0];

    const species = new Map();
    items.forEach((k) => {
      if (k[2] !== "S") return;
      const g = genusOf(k);
      if (!species.has(g)) species.set(g, []);
      species.get(g).push(k);
    });
    const existing = new Map();
    items.forEach((k) => { if (k[2] === "G") existing.set(k[0], k); });

    const out = [];
    const created = new Set();
    items.forEach((k) => {
      if (k[2] === "S") {
        const g = genusOf(k);
        const group = species.get(g);
        if (existing.has(g)) return; // rangée plus bas, dans le genre existant
        if (group.length > 1) {
          if (!created.has(g)) {
            created.add(g);
            out.push([g, "", "G", group]);
          }
          return;
        }
      } else if (k[2] === "G" && species.has(k[0])) {
        out.push([k[0], k[1], "G", (k[3] || []).concat(species.get(k[0]))]);
        return;
      }
      out.push(k);
    });
    return [a[0], a[1], a[2], out];
  }

  // ---------- Construction de l'arbre ----------
  const all = [];
  function build(a, parent, depth) {
    const n = {
      id: all.length, l: a[0], fr: a[1], r: a[2], parent, depth, kids: [],
      collapsed: true, x: 0, y: 0, tx: 0, ty: 0, a: 0, r0: 0, shown: false, stamp: 0,
      hue: 0, desc: 0, lv: 1, sx: 0, sy: 0, rad: 0
    };
    all.push(n);
    (a[3] || []).forEach((k) => n.kids.push(build(k, n, depth + 1)));
    n.desc = n.kids.reduce((s, k) => s + 1 + k.desc, 0);
    return n;
  }
  const root = build(groupGenera(DATA), null, 0);
  root.collapsed = false;
  root.hue = 45;
  root.kids.forEach((k, i) => (k.hue = (i * 47 + 15) % 360));
  (function spread(n) {
    n.kids.forEach((k, i) => {
      if (n.depth >= 1) k.hue = (n.hue + (i - (n.kids.length - 1) / 2) * 9 + 360) % 360;
      spread(k);
    });
  })(root);

  const label = (n) => n.fr || n.l;
  const color = (n, a) => `hsla(${Math.round(n.hue)},88%,${Math.min(74, 56 + n.depth * 3)}%,${a})`;

  // ---------- Mise en page radiale ----------
  const vis = [];
  let labelOrder = [];
  let layoutId = 0;
  const STEP = 150, R1 = 210;

  function layout() {
    layoutId++;
    vis.length = 0;
    (function count(n) {
      n.lv = n.collapsed || !n.kids.length ? 1 : n.kids.reduce((s, k) => s + count(k), 0);
      return n.lv;
    })(root);

    (function place(n, a0, a1) {
      n.a = (a0 + a1) / 2;
      n.r0 = n.depth === 0 ? 0 : R1 + (n.depth - 1) * STEP;
      n.tx = Math.cos(n.a) * n.r0;
      n.ty = Math.sin(n.a) * n.r0;
      if (!n.shown) {
        const p = n.parent && n.parent.shown ? n.parent : null;
        n.x = p ? p.x : n.tx;
        n.y = p ? p.y : n.ty;
        n.shown = true;
      }
      n.stamp = layoutId;
      vis.push(n);
      if (!n.collapsed && n.kids.length) {
        let a = a0;
        for (const k of n.kids) {
          const span = ((a1 - a0) * k.lv) / n.lv;
          place(k, a, a + span);
          a += span;
        }
      }
    })(root, -Math.PI / 2, (3 * Math.PI) / 2);

    all.forEach((n) => { if (n.stamp !== layoutId) n.shown = false; });
    labelOrder = vis.slice().sort((p, q) => p.depth - q.depth || q.desc - p.desc);
  }

  // ---------- Caméra ----------
  let W = 0, H = 0, dpr = 1;
  const cam = { x: 0, y: 0, s: 0.5 };
  const camT = { x: 0, y: 0, s: 0.5 };
  const clampS = (s) => Math.min(12, Math.max(0.03, s));
  const panelVisible = () => !panel.classList.contains("hidden") && W > 860;

  function fit(nodes, opt) {
    opt = opt || {};
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    nodes.forEach((n) => {
      x0 = Math.min(x0, n.tx); x1 = Math.max(x1, n.tx);
      y0 = Math.min(y0, n.ty); y1 = Math.max(y1, n.ty);
    });
    const bw = Math.max(x1 - x0, 220), bh = Math.max(y1 - y0, 220);
    const availW = W - (panelVisible() ? 400 : 0);
    let s = Math.min(availW / (bw * 1.3), H / (bh * 1.3));
    s = Math.min(opt.maxS || 3, Math.max(opt.minS || 0.04, s));
    const shift = panelVisible() ? 200 : 0;
    camT.s = s;
    camT.x = (x0 + x1) / 2 + shift / s;
    const vshift = !panel.classList.contains("hidden") && W <= 860 ? H * 0.24 : 0;
    camT.y = (y0 + y1) / 2 + vshift / s;
    if (opt.snap) Object.assign(cam, camT);
  }

  function zoomAt(mx, my, factor) {
    const s2 = clampS(cam.s * factor);
    const wx = (mx - W / 2) / cam.s + cam.x;
    const wy = (my - H / 2) / cam.s + cam.y;
    cam.s = s2;
    cam.x = wx - (mx - W / 2) / s2;
    cam.y = wy - (my - H / 2) / s2;
    Object.assign(camT, cam);
  }

  const toX = (x) => (x - cam.x) * cam.s + W / 2;
  const toY = (y) => (y - cam.y) * cam.s + H / 2;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  window.addEventListener("resize", () => { resize(); fit(vis, { snap: true }); });

  // ---------- Particules d'ambiance ----------
  const dust = Array.from({ length: 110 }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
    y: (Math.sin(i * 78.233) * 12345.678) % 1,
    r: 0.6 + ((i * 37) % 10) / 6,
    p: i * 0.7,
    h: (i * 53) % 360
  }));

  // ---------- Dessin ----------
  let selected = null, hover = null;
  const nodeRadius = (n) => {
    if (n.depth === 0) return 17;
    const base = n.depth === 1 ? 11 : Math.max(4, 9 - n.depth);
    return n.kids.length && n.collapsed ? Math.max(base, 10) : base;
  };

  function drawBackdrop(t) {
    ctx.clearRect(0, 0, W, H);
    for (const d of dust) {
      const px = ((((d.x % 1) + 1) % 1) * W + Math.sin(t * 0.0002 + d.p) * 24 - cam.x * cam.s * 0.04 + W * 10) % W;
      const py = ((((d.y % 1) + 1) % 1) * H + Math.cos(t * 0.00017 + d.p) * 24 - cam.y * cam.s * 0.04 + H * 10) % H;
      ctx.fillStyle = `hsla(${d.h},80%,80%,${0.1 + 0.12 * Math.sin(t * 0.001 + d.p) ** 2})`;
      ctx.beginPath();
      ctx.arc(px, py, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawBranches() {
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (const n of vis) {
      const p = n.parent;
      if (!p) continue;
      const x1 = toX(p.x), y1 = toY(p.y), x2 = toX(n.x), y2 = toY(n.y);
      if ((x1 < -250 && x2 < -250) || (x1 > W + 250 && x2 > W + 250) ||
          (y1 < -250 && y2 < -250) || (y1 > H + 250 && y2 > H + 250)) continue;
      const rp = Math.hypot(p.x, p.y), rc = Math.hypot(n.x, n.y);
      const ac = Math.atan2(n.y, n.x);
      const ap = rp < 1 ? ac : Math.atan2(p.y, p.x);
      const rm = (rp + rc) / 2;
      const lw = Math.min(20, Math.max(0.9, Math.max(1.4, 11 - n.depth * 1.6) * Math.pow(cam.s, 0.75)));
      ctx.strokeStyle = color(n, 0.62);
      ctx.shadowColor = color(n, 0.9);
      ctx.shadowBlur = 10;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(toX(Math.cos(ap) * rm), toY(Math.sin(ap) * rm),
                        toX(Math.cos(ac) * rm), toY(Math.sin(ac) * rm), x2, y2);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    ctx.globalCompositeOperation = "source-over";
  }

  function drawNodes(t) {
    for (const n of vis) {
      n.sx = toX(n.x);
      n.sy = toY(n.y);
      n.rad = nodeRadius(n) * (n === hover ? 1.25 : 1);
      if (n.sx < -40 || n.sx > W + 40 || n.sy < -40 || n.sy > H + 40) continue;
      const branch = n.kids.length > 0;
      ctx.shadowColor = color(n, 1);
      ctx.shadowBlur = n === hover || n === selected ? 24 : 14;
      ctx.fillStyle = color(n, branch && n.collapsed ? 0.95 : 0.9);
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, n.rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (branch && n.collapsed) {
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#06122a";
        ctx.font = `800 ${n.rad > 12 ? 11 : 10}px ${FONT}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(n.desc), n.sx, n.sy + 0.5);
      } else if (!branch) {
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, Math.max(1.2, n.rad * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }
      if (n === selected) {
        ctx.strokeStyle = "rgba(255,255,255,0.95)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, n.rad + 5 + Math.sin(t * 0.005) * 2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function drawLabels() {
    const placed = [];
    const order = [];
    if (selected && selected.shown) order.push(selected);
    if (hover && hover !== selected) order.push(hover);
    for (const n of labelOrder) if (n !== selected && n !== hover) order.push(n);
    ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round";

    for (const n of order) {
      const forced = n === selected || n === hover;
      if (!forced && n.depth > 2 && cam.s < 0.35 + (n.depth - 3) * 0.12) continue;
      if (n.sx < -120 || n.sx > W + 120 || n.sy < -30 || n.sy > H + 30) continue;
      const fs = n.depth <= 1 ? 15 : n.depth <= 3 ? 13 : 12;
      ctx.font = `${n.depth <= 2 ? 800 : 700} ${fs}px ${FONT}`;
      const text = label(n);
      const w = ctx.measureText(text).width;
      const sub = n.fr && n.fr !== n.l && cam.s >= 1.4 && n.depth >= 3 ? n.l : null;

      const off = n.rad + 6;
      let lx, ly, align;
      if (n.depth === 0) { lx = n.sx; ly = n.sy + off + fs; align = "center"; }
      else if (Math.cos(n.a) >= 0) { lx = n.sx + off; ly = n.sy + fs * 0.35; align = "left"; }
      else { lx = n.sx - off; ly = n.sy + fs * 0.35; align = "right"; }

      const x0 = align === "left" ? lx : align === "right" ? lx - w : lx - w / 2;
      const rect = [x0 - 2, ly - fs, x0 + w + 2, ly + (sub ? fs + 2 : 4)];
      if (!forced && placed.some((r) => rect[0] < r[2] && rect[2] > r[0] && rect[1] < r[3] && rect[3] > r[1])) continue;
      placed.push(rect);

      ctx.textAlign = align;
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(4,10,25,0.92)";
      ctx.strokeText(text, lx, ly);
      ctx.fillStyle = n.depth <= 1 ? `hsl(${Math.round(n.hue)},95%,84%)` : "#f3f9ff";
      ctx.fillText(text, lx, ly);
      if (sub) {
        ctx.font = `italic 600 11px ${FONT}`;
        ctx.lineWidth = 3;
        ctx.strokeText(sub, lx, ly + fs);
        ctx.fillStyle = "#b9cde4";
        ctx.fillText(sub, lx, ly + fs);
      }
    }
  }

  function frame(t) {
    // animations (positions et caméra)
    for (const n of vis) {
      n.x += (n.tx - n.x) * 0.16;
      n.y += (n.ty - n.y) * 0.16;
      if (Math.abs(n.tx - n.x) < 0.05) n.x = n.tx;
      if (Math.abs(n.ty - n.y) < 0.05) n.y = n.ty;
    }
    cam.x += (camT.x - cam.x) * 0.12;
    cam.y += (camT.y - cam.y) * 0.12;
    cam.s = Math.exp(Math.log(cam.s) + (Math.log(camT.s) - Math.log(cam.s)) * 0.12);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackdrop(t);
    drawBranches();
    drawNodes(t);
    drawLabels();
    requestAnimationFrame(frame);
  }

  // ---------- Interaction ----------
  function hitTest(mx, my) {
    for (let i = vis.length - 1; i >= 0; i--) {
      const n = vis[i];
      const r = n.rad + 5;
      if ((n.sx - mx) ** 2 + (n.sy - my) ** 2 <= r * r) return n;
    }
    return null;
  }

  const pointers = new Map();
  let down = null, pinch = null;

  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) down = { x: e.clientX, y: e.clientY, moved: 0 };
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
      down = null;
    }
    Object.assign(camT, cam);
  });

  canvas.addEventListener("pointermove", (e) => {
    const prev = pointers.get(e.pointerId);
    if (prev) {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2 && pinch) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch);
        pinch = d;
      } else if (pointers.size === 1 && down) {
        const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
        down.moved += Math.abs(dx) + Math.abs(dy);
        if (down.moved > 5) {
          canvas.classList.add("dragging");
          cam.x -= dx / cam.s;
          cam.y -= dy / cam.s;
          Object.assign(camT, cam);
        }
      }
    }
    if (e.pointerType === "mouse" && (pointers.size === 0 || (down && down.moved <= 5))) {
      const h = hitTest(e.clientX, e.clientY);
      if (h !== hover) {
        hover = h;
        canvas.classList.toggle("pointer", !!h);
      }
      if (h) {
        tip.replaceChildren(document.createTextNode(label(h)));
        const s = document.createElement("small");
        s.textContent = (h.fr ? h.l + " · " : "") + RANKS[h.r];
        tip.append(s);
        tip.style.display = "block";
        tip.style.left = Math.min(W - 270, e.clientX + 16) + "px";
        tip.style.top = e.clientY + 16 + "px";
      } else tip.style.display = "none";
    }
  });

  function endPointer(e) {
    const wasClick = down && down.moved <= 5 && pointers.size === 1;
    pointers.delete(e.pointerId);
    canvas.classList.remove("dragging");
    if (pointers.size < 2) pinch = null;
    if (e.pointerType !== "mouse") { hover = null; tip.style.display = "none"; }
    if (wasClick) {
      const n = hitTest(e.clientX, e.clientY);
      if (n) {
        // Reclic sur le groupe déjà sélectionné et ouvert : on replie sa branche.
        if (n === selected && n !== root && n.kids.length && !n.collapsed) foldBranch(n);
        else selectNode(n);
      }
    }
    if (pointers.size === 0) down = null;
  }
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("pointerleave", () => { hover = null; tip.style.display = "none"; });

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });

  // ---------- Sélection et panneau ----------
  function focusNode(n) {
    const pts = [n];
    if (n.parent) pts.push(n.parent);
    (function walk(m) {
      if (!m.collapsed) m.kids.forEach((k) => { pts.push(k); walk(k); });
    })(n);
    fit(pts, { minS: n.kids.length ? 0.1 : 1.1, maxS: 2.6 });
  }

  function selectNode(n, opt) {
    opt = opt || {};
    selected = n;
    hover = null;
    tip.style.display = "none";
    if (opt.expand !== false && n.kids.length && n.collapsed) {
      n.collapsed = false;
      layout();
    }
    setPanel(true);
    focusNode(n);
    renderPanel(n);
  }

  // Replie un groupe et tous ses sous-groupes : il redevient un simple nœud (le parent reste ouvert).
  function foldBranch(n) {
    (function fold(m) {
      m.collapsed = true;
      m.kids.forEach(fold);
    })(n);
    layout();
    focusNode(n);
    renderPanel(n);
  }

  function setPanel(open) {
    panel.classList.toggle("hidden", !open);
    panelOpenBtn.classList.toggle("show", !open && !!selected);
  }
  panelOpenBtn.addEventListener("click", () => { setPanel(true); if (selected) focusNode(selected); });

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
  const searchUrl = (q) => CHANNEL + "/search?query=" + encodeURIComponent(q);

  function renderPanel(n) {
    const close = el("button", "✕", "panel-close");
    close.type = "button";
    close.setAttribute("aria-label", "Fermer la fiche");
    close.addEventListener("click", () => setPanel(false));

    // fil d'Ariane
    const chain = [];
    for (let p = n.parent; p; p = p.parent) chain.unshift(p);
    const crumbs = el("div", null, "crumbs");
    chain.forEach((p, i) => {
      const b = el("button", label(p));
      b.type = "button";
      b.addEventListener("click", () => selectNode(p, { expand: false }));
      crumbs.append(b);
      if (i < chain.length - 1) crumbs.append(el("span", "›"));
    });

    const badge = el("span", RANKS[n.r], "rank-badge");
    badge.style.background = `hsl(${Math.round(n.hue)},90%,70%)`;
    const title = el("h3", label(n));
    const nodes = [close, crumbs, badge, title];
    if (n.fr && n.fr !== n.l) nodes.push(el("p", n.l, "sci"));
    if (n.desc) nodes.push(el("p", n.desc + " groupe" + (n.desc > 1 ? "s" : "") + " ou espèce" + (n.desc > 1 ? "s" : "") + " dans cette branche", "meta"));

    // vidéo
    // une entrée = une vidéo ; un tableau = plusieurs vidéos
    const vids = [].concat(LINKS[n.l] || []).filter((v) => v && (v.youtubeId || v.playlistId));
    const embedOf = (lk) => {
      const base = "https://www.youtube-nocookie.com/embed/";
      const list = lk.playlistId ? "list=" + encodeURIComponent(lk.playlistId) : "";
      return lk.youtubeId
        ? base + encodeURIComponent(lk.youtubeId) + (list ? "?" + list : "")
        : base + "videoseries?" + list;
    };
    const watchOf = (lk) => lk.youtubeId
      ? "https://www.youtube.com/watch?v=" + encodeURIComponent(lk.youtubeId) + (lk.playlistId ? "&list=" + encodeURIComponent(lk.playlistId) : "")
      : "https://www.youtube.com/playlist?list=" + encodeURIComponent(lk.playlistId);
    const links = el("div", null, "links");
    if (vids.length) {
      const frame = el("div", null, "video-embed");
      const iframe = document.createElement("iframe");
      iframe.src = embedOf(vids[0]);
      iframe.title = label(n);
      iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      frame.append(iframe);
      nodes.push(frame);
      const watchLink = link(watchOf(vids[0]), "▶ Voir sur YouTube", "primary");
      if (vids.length > 1) {
        const tabs = el("div", null, "chips");
        vids.forEach((v, i) => {
          const b = el("button", v.title || "Vidéo " + (i + 1));
          b.type = "button";
          b.style.setProperty("--c", "#8fe3ff");
          b.classList.toggle("sel", i === 0);
          b.addEventListener("click", () => {
            iframe.src = embedOf(v);
            watchLink.href = watchOf(v);
            tabs.querySelectorAll("button").forEach((x, j) => x.classList.toggle("sel", j === i));
          });
          tabs.append(b);
        });
        nodes.push(tabs);
      }
      links.append(watchLink);
    } else {
      nodes.push(el("div", "Pas encore de vidéo rattachée à ce groupe. Vous pouvez chercher sur la chaîne :", "no-video"));
    }
    links.append(link(searchUrl(label(n)), "🔎 Chercher « " + label(n) + " » sur la chaîne", vids.length ? "" : "primary"));
    if (n.fr && n.fr !== n.l) links.append(link(searchUrl(n.l), "🔎 " + n.l));
    links.append(link(CHANNEL, "La chaîne"));
    nodes.push(links);

    // sous-groupes
    if (n.kids.length) {
      nodes.push(el("h4", n.collapsed ? "Contient" : "Contient (branche ouverte)"));
      const chips = el("div", null, "chips");
      n.kids.forEach((k) => {
        const b = el("button", label(k));
        b.type = "button";
        b.style.setProperty("--c", `hsl(${Math.round(k.hue)},90%,68%)`);
        b.addEventListener("click", () => selectNode(k));
        chips.append(b);
      });
      nodes.push(chips);
      const toggle = el("button", n.collapsed ? "Déplier cette branche" : "Replier cette branche", "btn-glass");
      toggle.type = "button";
      toggle.style.marginTop = "0.9rem";
      toggle.addEventListener("click", () => {
        if (!n.collapsed) {
          foldBranch(n);
          return;
        }
        n.collapsed = false;
        layout();
        focusNode(n);
        renderPanel(n);
      });
      nodes.push(toggle);
    }
    panel.replaceChildren(...nodes);
    panel.scrollTop = 0;
  }

  // ---------- Recherche ----------
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  all.forEach((n) => (n.key = norm((n.fr || "") + " " + n.l)));
  const input = document.getElementById("q");
  const results = document.getElementById("results");
  let sel = -1, found = [];

  function reveal(n) {
    for (let p = n.parent; p; p = p.parent) p.collapsed = false;
    layout();
    selectNode(n, { expand: false });
    input.value = "";
    results.classList.remove("show");
    input.blur();
  }

  function runSearch() {
    const q = norm(input.value.trim());
    results.replaceChildren();
    sel = -1;
    found = [];
    if (q.length < 2) { results.classList.remove("show"); return; }
    found = all
      .filter((n) => n !== root && n.key.includes(q))
      .sort((a, b) => {
        const sa = norm(label(a)).startsWith(q) ? 0 : 1;
        const sb = norm(label(b)).startsWith(q) ? 0 : 1;
        return sa - sb || a.depth - b.depth;
      })
      .slice(0, 8);
    if (!found.length) {
      const li = el("li");
      li.append(el("small", "Aucun résultat"));
      results.append(li);
    }
    found.forEach((n, i) => {
      const li = el("li");
      const b = el("button");
      b.type = "button";
      b.append(document.createTextNode(label(n)));
      b.append(el("small", (n.fr ? n.l + " · " : "") + RANKS[n.r]));
      b.addEventListener("click", () => reveal(n));
      li.append(b);
      results.append(li);
    });
    results.classList.add("show");
  }
  input.addEventListener("input", runSearch);
  input.addEventListener("keydown", (e) => {
    const btns = results.querySelectorAll("button");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!btns.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + btns.length) % btns.length;
      btns.forEach((b, i) => b.classList.toggle("sel", i === sel));
    } else if (e.key === "Enter" && found.length) {
      reveal(found[Math.max(sel, 0)]);
    } else if (e.key === "Escape") {
      results.classList.remove("show");
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) results.classList.remove("show");
  });

  // ---------- Boutons ----------
  document.getElementById("fit").addEventListener("click", () => fit(vis));
  document.getElementById("collapse").addEventListener("click", () => {
    all.forEach((n) => (n.collapsed = true));
    root.collapsed = false;
    selected = null;
    setPanel(false);
    layout();
    fit(vis);
  });

  // ---------- Démarrage ----------
  resize();
  layout();
  fit(vis, { snap: true });
  requestAnimationFrame(frame);
})();
