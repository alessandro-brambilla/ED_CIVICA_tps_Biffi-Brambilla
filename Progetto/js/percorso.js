const trova = selettore => document.querySelector(selettore);
const menu = trova('#menu');
const nav = trova('nav');
function apriMenu(aperto) {
  nav.classList.toggle('open', aperto);
  menu.setAttribute('aria-expanded', aperto);
  menu.textContent = aperto ? 'Chiudi' : 'Menu';
}
menu.onclick = () => apriMenu(!nav.classList.contains('open'));
document.addEventListener('click', evento => {
  if (evento.target !== menu) apriMenu(false);
});
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && nav.classList.contains('open')) {
    apriMenu(false);
    menu.focus();
  }
});

// Gruppi di pulsanti a scelta singola, con stato leggibile anche dagli screen reader.
function gruppo(id, aggiorna, iniziale) {
  const pulsanti = Array.from(trova(id).querySelectorAll('button'));
  function scegli(indice) {
    pulsanti.forEach((b, i) => b.setAttribute('aria-pressed', i === indice));
    aggiorna(indice);
  }
  pulsanti.forEach((b, i) => { b.onclick = () => scegli(i); });
  if (iniziale !== undefined) scegli(iniziale);
}

const opinioni = ['Sì', 'No', 'Dipende', 'Non lo so'];
const voti = {};
for (const fase of ['prima', 'dopo']) {
  for (const testo of opinioni) {
    const pulsante = document.createElement('button');
    pulsante.textContent = testo;
    pulsante.setAttribute('aria-pressed', false);
    trova('#' + fase).append(pulsante);
  }
  gruppo('#' + fase, i => {
    voti[fase] = opinioni[i];
    if (fase === 'prima') trova('#voto').textContent = 'Hai scelto «' + voti.prima + '». Alla fine potrai confrontare le risposte.';
    if (!voti.dopo) return;
    let confronto = 'Hai scelto «' + voti.dopo + '». Per confrontare le opinioni completa anche il sondaggio iniziale.';
    if (voti.prima) {
      confronto = 'Prima «' + voti.prima + '», ora «' + voti.dopo + '». ';
      confronto += voti.prima === voti.dopo ? 'Quale esempio ha rafforzato la tua opinione?' : 'Cosa ti ha fatto cambiare idea?';
    }
    trova('#risultato').textContent = confronto;
  });
}
const livelli = [
  ['Nome utente e password.', 'Credenziali associate alla carta.'],
  ['Password e conferma con app o codice temporaneo.', 'Credenziali e secondo fattore, ad esempio un codice via SMS.'],
  ['Strumenti crittografici previsti dal gestore.', 'Carta fisica, PIN e smartphone NFC o lettore compatibile.']
];
gruppo('#livelli', i => {
  trova('#spid').textContent = livelli[i][0];
  trova('#cie').textContent = livelli[i][1];
}, 1);

const metodi = [
  ['«Ho 19 anni»', 'È una dichiarazione facile da falsificare. Loop non ha una conferma indipendente.'],
  ['Marco Rossi · 10 aprile 2007', 'Loop può calcolare l’età, ma ora conosce anche il nome e il compleanno. In questo scenario riceve più dati del necessario.'],
  ['18+ confermato', 'Una prova attendibile conferma il requisito. Nome e data di nascita restano riservati. È un esempio di minimizzazione dei dati.'],
  [],
  ['Nessun dato del modulo', 'Marco rinuncia alla diretta. Non trasmette le informazioni richieste per la registrazione.']
];
const dati = trova('#dati');
function verificaDati() {
  const campi = Array.from(dati.querySelectorAll('input'));
  const scelti = campi.filter(campo => campo.checked);
  trova('#riceve').textContent = scelti.map(campo => campo.parentElement.textContent.trim()).join(' · ') || 'Nessun dato selezionato';
  let testo = 'Serve ancora la prova verificata dei 18 anni. Una data inserita a mano non basta.';
  if (campi[3].checked) {
    testo = scelti.length === 1 ? 'Requisito dimostrato con il minimo dei dati.' : 'Accesso possibile. Togli le informazioni extra e mantieni solo la prova 18+.';
  }
  trova('#esito').textContent = testo;
}
dati.onchange = verificaDati;
gruppo('#metodi', i => {
  dati.hidden = i !== 3;
  if (i === 3) return verificaDati();
  trova('#riceve').textContent = metodi[i][0];
  trova('#esito').textContent = metodi[i][1];
}, 0);

const effetti = [
  ['Verificare il titolare può ostacolare chi si spaccia per un’altra persona o crea molti account falsi.', 'Un archivio di documenti può essere violato. Anche un account verificato può truffare o insultare.'],
  ['Una prova dell’età può attivare protezioni adatte e limitare l’accesso a contenuti riservati.', 'Un errore può escludere chi ha diritto di entrare. Qualcuno potrebbe anche usare un account altrui.'],
  ['Una maggiore responsabilità personale può frenare alcune molestie e favorire la partecipazione di chi le subisce.', 'Chi teme discriminazioni potrebbe rinunciare a chiedere aiuto se dovesse rendere pubblico il nome.']
];
gruppo('#temi', i => {
  trova('#pro').textContent = effetti[i][0];
  trova('#contro').textContent = effetti[i][1];
}, 0);

const casi = [
  ['SMS', '«Ultimo avviso! Il tuo SPID scade tra 10 minuti. Rispondi con il codice che hai ricevuto.»', true, 'Urgenza e richiesta di un codice segreto sono indizi di truffa. Controlla dal portale ufficiale.'],
  ['App ufficiale', 'Hai appena iniziato un accesso. L’app che hai aperto mostra il servizio giusto e l’ora esatta della richiesta.', false, 'Il contesto coincide con la tua azione. Conferma solo dopo aver verificato servizio e richiesta.'],
  ['Telefonata', '«Sono del supporto. Per bloccare un intruso devi approvare subito la notifica che ti è arrivata.»', true, 'Non hai iniziato tu l’accesso. Rifiuta, chiudi la chiamata e contatta il gestore usando un recapito ufficiale.']
];
let caso = 0;
const altro = trova('#altro');
const giudizi = [trova('#sospetto'), trova('#coerente')];
function mostraCaso() {
  trova('#canale').textContent = (caso + 1) + ' / 3 · ' + casi[caso][0];
  trova('#messaggio').textContent = casi[caso][1];
  trova('#spiega').textContent = '';
  altro.hidden = true;
  giudizi.forEach(b => { b.disabled = false; });
}
giudizi.forEach((b, i) => {
  b.onclick = () => {
    const giusto = (i === 0) === casi[caso][2];
    trova('#spiega').textContent = (giusto ? 'Esatto. ' : 'Attenzione. ') + casi[caso][3];
    giudizi.forEach(p => { p.disabled = true; });
    altro.hidden = false;
    altro.textContent = caso === 2 ? 'Ricomincia' : 'Prossimo caso →';
    altro.focus({preventScroll:true});
  };
});
altro.onclick = () => {
  caso = (caso + 1) % casi.length;
  mostraCaso();
  giudizi[0].focus({preventScroll:true});
};
mostraCaso();

const ingresso = new IntersectionObserver(voci => {
  for (const voce of voci) {
    if (!voce.isIntersecting) continue;
    const elemento = voce.target;
    ingresso.unobserve(elemento);
    if (elemento.matches('h2')) elemento.classList.add('show');
    if (elemento.dataset.val && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const inizio = performance.now();
      function conta(ora) {
        const quota = Math.max(0, Math.min(1, (ora - inizio) / 850));
        elemento.textContent = (quota * elemento.dataset.val).toFixed(1).replace('.', ',') + '%';
        if (quota < 1) requestAnimationFrame(conta);
      }
      requestAnimationFrame(conta);
    }
  }
});
document.querySelectorAll('h2,[data-val]').forEach(el => ingresso.observe(el));
