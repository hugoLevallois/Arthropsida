// Navigation commune à toutes les pages.
// <body data-page="..."> indique l'onglet actif ; data-layout="immersive" affiche une
// navigation flottante (pages plein écran) au lieu de la bannière.
(function () {
  const page = document.body.dataset.page || "";
  const immersive = document.body.dataset.layout === "immersive";

  const TABS = [
    { id: "home", label: "Accueil", href: "index.html" },
    { id: "globe", label: "Globe", href: "globe.html" },
    { id: "tree", label: "Arbre du vivant", href: "tree.html" },
    { id: "articles", label: "Articles", soon: true },
    { id: "photos", label: "Photos", href: "photos.html" },
    {
      id: "mare", label: "🐸 La mare aux animaux", cls: "mare", external: true,
      href: "https://www.instagram.com/la_mare_aux_animaux/?hl=fr"
    },
    {
      id: "tipeee", label: "💚 Tipeee", cls: "tipeee", external: true,
      href: "https://fr.tipeee.com/arthropsida"
    }
  ];

  function flag(cc) {
    return '<img class="flag-img" src="https://flagcdn.com/w40/' + cc + '.png" alt="" loading="lazy" onerror="this.remove()">';
  }

  function buildNav() {
    const nav = document.createElement("nav");
    nav.className = "nav";
    nav.setAttribute("aria-label", "Navigation principale");
    TABS.forEach((t) => {
      let node;
      if (t.soon) {
        node = document.createElement("span");
        node.className = "soon";
        node.title = "Bientôt";
        node.textContent = t.label;
        const s = document.createElement("small");
        s.textContent = "bientôt";
        node.append(s);
      } else {
        node = document.createElement("a");
        node.href = t.href;
        node.textContent = t.label;
        node.className = t.cls || "";
        if (t.external) {
          node.target = "_blank";
          node.rel = "noopener";
        }
        if (t.id === page) node.classList.add("active");
      }
      nav.append(node);
    });
    return nav;
  }

  if (immersive) {
    const wrap = document.createElement("div");
    wrap.className = "float-nav";
    wrap.innerHTML =
      '<a class="logo-link" href="index.html" title="Accueil"><img src="assets/logo.png" alt="Arthropsida"></a>';
    wrap.append(buildNav());
    document.body.prepend(wrap);
    return;
  }

  const header = document.createElement("header");
  header.innerHTML = `
    <div class="banner" role="img" aria-label="Bannière Arthropsida">
      <div class="bpanel p1"><span class="tag">${flag("tz")}Tanzanie</span></div>
      <div class="bpanel p2"><span class="tag">${flag("jp")}Japon</span></div>
      <div class="bpanel p3"><span class="tag">${flag("am")}Arménie</span></div>
      <div class="bpanel p4"><span class="tag">${flag("se")}Suède</span></div>
      <div class="banner-title">
        <img src="assets/logo.png" alt="Logo Arthropsida">
        <div>
          <h1>Arthropsida</h1>
          <p>Voyages naturalistes &amp; vidéos nature</p>
        </div>
      </div>
    </div>`;

  const bar = document.createElement("div");
  bar.className = "nav-bar";
  bar.append(buildNav());

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap">
    © Arthropsida · site en construction ·
    <a href="https://www.youtube.com/@arthropsida1997" target="_blank" rel="noopener">YouTube</a> ·
    <a href="https://www.instagram.com/la_mare_aux_animaux/?hl=fr" target="_blank" rel="noopener">La mare aux animaux</a> ·
    <a href="https://fr.tipeee.com/arthropsida" target="_blank" rel="noopener">Tipeee</a></div>`;

  document.body.prepend(bar);
  document.body.prepend(header);
  document.body.append(footer);
})();
