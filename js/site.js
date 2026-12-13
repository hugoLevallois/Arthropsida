// En-tête (bannière + onglets) et pied de page communs à toutes les pages.
// Chaque page indique son onglet actif avec <body data-page="...">.
(function () {
  const page = document.body.dataset.page || "";

  const TABS = [
    { id: "home", label: "Accueil", href: "index.html" },
    { id: "globe", label: "Globe", href: "globe.html" },
    { id: "tree", label: "Arbre du vivant", soon: true },
    { id: "articles", label: "Articles", soon: true },
    { id: "photos", label: "Photos", soon: true },
    {
      id: "mare", label: "🐸 La mare aux animaux", cls: "mare", external: true,
      href: "https://www.instagram.com/la_mare_aux_animaux/?hl=fr"
    },
    {
      id: "tipeee", label: "💚 Tipeee", cls: "tipeee", external: true,
      href: "https://fr.tipeee.com/arthropsida"
    }
  ];

  const banner = `
    <div class="banner" role="img" aria-label="Bannière Arthropsida">
      <div class="bpanel p1"><span class="tag">🇹🇿 Tanzanie</span></div>
      <div class="bpanel p2"><span class="tag">🇯🇵 Japon</span></div>
      <div class="bpanel p3"><span class="tag">🇦🇲 Arménie</span></div>
      <div class="bpanel p4"><span class="tag">🇸🇪 Suède</span></div>
      <div class="banner-title">
        <img src="assets/logo.png" alt="Logo Arthropsida">
        <div>
          <h1>Arthropsida</h1>
          <p>Voyages naturalistes &amp; vidéos nature</p>
        </div>
      </div>
    </div>`;

  const header = document.createElement("header");
  header.innerHTML = banner;

  const bar = document.createElement("div");
  bar.className = "nav-bar";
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
  bar.append(nav);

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
