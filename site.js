// Inscrire ici l'adresse à publier : elle remplace « Coordonnées à venir ».
const COURRIEL = '';

const lis = document.getElementById('lis'), x = document.getElementById('x');
const bouger = () => lis.style.setProperty('--x', x.value + '%');
x.addEventListener('input', bouger);
bouger();

if (COURRIEL) {
  const a = Object.assign(document.createElement('a'), {className: 'btn', href: 'mailto:' + COURRIEL, textContent: COURRIEL});
  const p = Object.assign(document.createElement('p'), {textContent: 'Décrivez votre projet en quelques lignes.'});
  const d = Object.assign(document.createElement('div'), {className: 'cta'});
  d.append(a);
  document.getElementById('joindre').replaceChildren(p, d);
}
