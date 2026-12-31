# Cartolisière

https://cartolisiere.xyz

Site web de l'entreprise : cartes web interactives et analyses spatiales en aménagement du territoire.

Site statique, sans étape de compilation : ouvrir `index.html` suffit.

- `index.html`, `style.css`, `site.js` : page d'accueil
- `cartes/` : démonstrations Leaflet autonomes
- `img/`, `fonts/` : images et polices hébergées avec le site

## Publier avec GitHub Pages

1. **Settings > Pages**
2. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`

## Changer l'adresse courriel

Modifier le lien `mailto:` dans la section Contact de `index.html`.

## Données et licences

- Cartes : Ville de Rimouski, [Données Québec](https://www.donneesquebec.ca/recherche/organization/ville-de-rimouski), CC BY 4.0, données transformées. Démonstrations non officielles.
- [Leaflet](https://leafletjs.com) : BSD-2-Clause
- Polices Familjen Grotesk, Instrument Sans et Overpass : SIL Open Font License (textes dans `fonts/`)
