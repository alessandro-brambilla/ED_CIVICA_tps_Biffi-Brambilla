// Impronta illustrativa costruita con curve. Nessun dato biometrico.
const tela = document.querySelector('#print');
const penna = tela.getContext('2d');
const riduci = matchMedia('(prefers-reduced-motion: reduce)');
const scala = tela.width / 800;
penna.scale(scala, scala);
penna.translate(400, 400);

function esagono(x, y, raggio) {
  penna.beginPath();
  for (let i = 0; i < 6; i++) {
    const angolo = i * Math.PI / 3;
    penna.lineTo(x + raggio * Math.cos(angolo), y + raggio * Math.sin(angolo));
  }
  penna.closePath();
}

function spettro() {
  const colore = penna.createLinearGradient(-90, -250, 40, 254);
  ['#69dbed','#8cf0dc','#b5f6b6','#ffe391','#ff805f'].forEach((tono, i) => {
    colore.addColorStop(i / 4, tono);
  });
  return colore;
}

// Il disegno è trasparente per sovrapporlo al telefono.
penna.save();
penna.rotate(.31);
penna.beginPath();
penna.ellipse(0, 0, 202, 265, 0, 0, 2 * Math.PI);
penna.clip();
penna.strokeStyle = spettro();
penna.lineWidth = 9;
penna.lineCap = 'round';
for (let i = 0; i < 25; i++) {
  const r = 9 + i * 11.6;
  penna.beginPath();
  penna.moveTo(-r - 107, 267);
  penna.bezierCurveTo(-r + 9, 190, -r, 110, -r, -38);
  penna.bezierCurveTo(-r, -58 - 1.53 * r, r, -58 - 1.53 * r, r, -30);
  const fondo = 172 - r * .8;
  penna.bezierCurveTo(r, fondo * .68, 95 + r * .5, fondo, 215, fondo);
  penna.setLineDash([95 + (i * 43) % 234, 16, 292, 12, 145, 22]);
  penna.lineDashOffset = i * 67;
  penna.stroke();
}
// Archi inferiori nella zona di biforcazione.
for (let i = 0; i < 17; i++) {
  penna.beginPath();
  penna.moveTo(5 - i * 5, 65 + i * 13);
  penna.bezierCurveTo(16 - i * 4, 161 + i * 12, 88 - i * 6, 197 + i * 10, 206, 164 + i * 12);
  penna.stroke();
}
penna.restore();
const base = document.createElement('canvas');
base.width = base.height = tela.width;
base.getContext('2d').drawImage(tela, 0, 0);
const punti = [];
for (let col = -28; col <= 28; col++) {
  for (let row = -24; row <= 24; row++) {
    const x = col * 13.5;
    const y = (row + (col % 2) / 2) * 15.58;
    const bordo = Math.hypot((x * .95 + y * .305) / 202, (y * .95 - x * .305) / 265);
    if (bordo > 1.02 && bordo < 1.7 && Math.random() < .44 * (1.7 - bordo)) {
      punti.push({x, y, r: 1 + 7 * Math.random(), fase: Math.random() * 6});
    }
  }
}

const colorePunti = spettro();
let puntatore;
let fotogramma;
let ultimo = -100;
function anima(tempo) {
  if (tempo - ultimo >= 50 || riduci.matches) {
    ultimo = tempo;
    penna.clearRect(-400,-400,800,800);
    penna.drawImage(base,-400,-400,800,800);
    penna.fillStyle = colorePunti;
    for (const punto of punti) {
      const vicino = puntatore && Math.hypot(puntatore.x - punto.x, puntatore.y - punto.y) < 70;
      penna.globalAlpha = vicino ? 1 : .55 + .38 * Math.sin(tempo / 950 + punto.fase);
      esagono(punto.x, punto.y, punto.r * (vicino ? 1.4 : 1));
      penna.fill();
    }
    penna.globalAlpha = 1;
  }
  if (!riduci.matches) fotogramma = requestAnimationFrame(anima);
}
tela.onpointermove = evento => {
  const fattore = 800 / tela.clientWidth;
  puntatore = {x:evento.offsetX * fattore - 400, y:evento.offsetY * fattore - 400};
};
tela.onpointerleave = () => { puntatore = null; };
function aggiorna() {
  cancelAnimationFrame(fotogramma);
  const area = tela.getBoundingClientRect();
  if (area.top < innerHeight && area.bottom > 0) anima(performance.now());
}
new IntersectionObserver(aggiorna).observe(tela);
riduci.addEventListener('change', aggiorna);
