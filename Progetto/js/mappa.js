// Ogni hash indica una vista. Il pulsante Indietro del browser rimane utilizzabile.
const viste = Array.from(document.querySelectorAll('section'));
const temi = Array.from(document.querySelectorAll('.tema'));
const visitati = new Set();
const finestra = trova('dialog');
const pagina = nome => nome === 'confronto' ? 'identita' : nome;

function aggiornaProgressi() {
  trova('#conta').textContent = visitati.size + '/4';
  trova('#anello').style.setProperty('--quota', visitati.size * 90 + 'deg');
  trova('#progressi').setAttribute('aria-label', 'Progressi ' + trova('#conta').textContent);
  trova('#elenco').replaceChildren();
  for (const tema of temi) {
    const visto = visitati.has(tema.hash.slice(1));
    tema.classList.toggle('visto', visto);
    const link = document.createElement('a');
    link.href = tema.hash;
    link.textContent = tema.querySelector('b').textContent + (visto ? ' · Visitato ✓' : ' · Da esplorare');
    link.onclick = () => finestra.close();
    trova('#elenco').append(link);
  }
}
trova('#progressi').onclick = () => finestra.showModal();
finestra.querySelector('.cta').onclick = () => finestra.close();

for (const [i, vista] of viste.entries()) {
  const tema = temi.find(t => t.hash === '#' + pagina(vista.id));
  const titolo = vista.querySelector('h2');
  titolo.tabIndex = -1;
  if (tema) {
    vista.classList.add(tema.classList[1]);
    const simbolo = document.createElement('i');
    simbolo.setAttribute('aria-hidden', 'true');
    titolo.prepend(simbolo);
  }
  const dopo = viste[i + 1];
  const fondo = document.createElement('div');
  fondo.className = 'continua';
  const link = document.createElement('a');
  link.href = dopo ? '#' + dopo.id : '#percorsi';
  link.textContent = dopo ? 'Continua · ' + dopo.querySelector('h2').textContent + ' →' : 'Torna alla mappa';
  link.className = 'cta';
  fondo.append(link);
  vista.querySelector('.wrap').append(fondo);
}

function mostraVista() {
  const scelta = viste.find(v => '#' + v.id === location.hash);
  for (const v of viste) v.hidden = v !== scelta;
  trova('.intro').hidden = Boolean(scelta);
  trova('footer').hidden = !scelta;
  trova('.mappa').hidden = !scelta;
  if (scelta) {
    const nome = pagina(scelta.id);
    if (temi.some(t => t.hash === '#' + nome)) visitati.add(nome);
    scelta.querySelector('h2').focus({preventScroll:true});
  } else if (location.hash) {
    trova('.brand').focus({preventScroll:true});
  }
  aggiornaProgressi();
  if (location.hash === '#percorsi') {
    trova('#percorsi').focus({preventScroll:true});
    trova('#percorsi').scrollIntoView();
  } else {
    window.scrollTo(0,0);
  }
}
window.addEventListener('hashchange', mostraVista);
mostraVista();
