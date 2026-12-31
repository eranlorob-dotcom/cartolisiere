const lis = document.getElementById('lis'), x = document.getElementById('x');
const bouger = () => lis.style.setProperty('--x', x.value + '%');
x.addEventListener('input', bouger);
bouger();
