# Arthropsida — site de la chaîne YouTube

Site statique pour mettre en avant la chaîne [Arthropsida](https://www.youtube.com/@arthropsida1997) : photos, articles, globe des lieux de tournage et arbre du vivant.

## Rubriques

| Rubrique | Statut |
|---|---|
| Accueil | Fait |
| Globe 3D (lieux de tournage) | Fait, 1 vidéo (Tanzanie) |
| Arbre du vivant | À venir |
| Articles | À venir |
| Photos | À venir |

## Lancer le site en local

Aucune installation : ouvrez `index.html`, ou lancez un petit serveur :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

Une connexion internet est nécessaire (bibliothèque du globe, textures, vidéos YouTube).

## Ajouter une vidéo sur le globe

Éditez `data/videos.js` et ajoutez un bloc :

```js
{
  id: "nom-unique",
  title: "Titre de la vidéo",
  country: "Pays",
  place: "Lieu précis",
  lat: -6.37,
  lng: 34.89,
  precision: "site",
  group: "Méduses",
  youtubeId: "ID_APRES_v=",
  playlistId: "ID_APRES_list="   // optionnel
}
```

Les coordonnées s'obtiennent par clic droit sur Google Maps.

## Mettre en ligne (GitHub Pages)

Dans le dépôt GitHub : Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Technologies

HTML, CSS et JavaScript simples, [globe.gl](https://globe.gl) pour le globe. Pas d'étape de build.
