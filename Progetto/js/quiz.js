// Ogni riga contiene domanda, alternative, indice corretto e spiegazione.
const domande = [
  ["Cosa significa SPID?",["Servizio Privato di Identificazione Digitale","Sistema Pubblico di Identità Digitale","Sistema Personale di Informazioni Digitali"],1,"Il sistema permette di autenticarti sui servizi aderenti con le credenziali di un gestore accreditato."],
  ["Cosa serve per usare la CIE al livello 3?",["Carta, PIN e dispositivo compatibile","Solo la foto della carta","Soltanto la password"],0,"Il dispositivo legge il chip della carta. Puoi usare uno smartphone NFC o un lettore compatibile."],
  ["Serve SPID per entrare su tutti i social in Italia?",["Sì, per chiunque","Sì, ma solo sotto i 18 anni","Non risulta un obbligo generale"],2,"Al 13 dicembre 2026 gli obblighi specifici di verifica dell’età non equivalgono a un accesso universale tramite SPID."],
  ["Un servizio può verificare i 18 anni senza conoscere il nome?",["Sì, con una prova della soglia","No, serve sempre il documento completo","Sì, basta un nickname"],0,"Un soggetto affidabile può attestare il superamento della soglia senza rivelare altri dati al servizio."],
  ["Un account verificato può fare cyberbullismo?",["Mai","Sì","Solo con un nome inventato"],1,"La verifica riguarda l’identità. Un titolare riconosciuto può comunque molestare o offendere."],
  ["Al telefono ti chiedono il codice SPID. Che fai?",["Lo detto se conoscono il mio nome","Comunico solo le ultime cifre","Riaggancio e contatto il gestore"],2,"Non condividere codici temporanei. Cerca l’assistenza sul sito ufficiale del gestore."],
  ["Cosa significa minimizzare i dati?",["Chiedere solo i dati necessari allo scopo","Usare una password più corta","Cancellare tutti gli account"],0,"L’articolo 5 del GDPR limita la raccolta a dati adeguati, pertinenti e necessari."],
  ["Chi può incontrare il divario digitale?",["Solo chi vive in campagna","Anche chi ha una connessione ma poche competenze","Solo chi non usa i social"],1,"Competenze, accessibilità, costi e disponibilità di dispositivi influiscono sull’accesso."],
  ["Un nickname rende sempre anonimi?",["Sì, se non hai una foto","Sì, se il profilo è privato","No, altri dati possono identificarti"],2,"Uno pseudonimo può essere collegato alla persona attraverso informazioni aggiuntive."],
  ["Cosa indica la soglia italiana dei 14 anni?",["L’obbligo di ottenere SPID","Il consenso autonomo nei casi previsti per i servizi digitali","L’accesso libero a qualsiasi piattaforma"],1,"La norma riguarda servizi offerti direttamente al minore quando il trattamento si basa sul consenso. I requisiti di iscrizione sono distinti."]
];
const avanzamento = document.querySelector('progress');
const domanda = document.querySelector('#domanda');
const risposte = document.querySelector('#risposte');
const feedback = document.querySelector('#feedback');
const avanti = document.querySelector('#avanti');
const stato = document.querySelector('#stato');
let corrente = 0;
const errori = [];
avanzamento.max = domande.length;

function mostraDomanda() {
  const [testo, alternative, corretta, motivo] = domande[corrente];
  stato.textContent = 'Domanda ' + (corrente + 1) + ' di ' + domande.length;
  domanda.textContent = testo;
  avanzamento.value = corrente;
  avanti.hidden = true;
  feedback.replaceChildren();
  risposte.replaceChildren();
  alternative.forEach((opzione, i) => {
    const scelta = document.createElement('button');
    scelta.textContent = opzione;
    scelta.onclick = () => {
      for (const b of risposte.children) b.disabled = true;
      risposte.children[corretta].classList.add('corretta');
      if (i !== corretta) {
        errori.push({testo, scelta:opzione, giusta:alternative[corretta], motivo});
        scelta.classList.add('errata');
      }
      avanzamento.value = corrente + 1;
      feedback.textContent = (i === corretta ? 'Esatto! ' : 'Risposta errata. ') + motivo;
      avanti.textContent = corrente === domande.length - 1 ? 'Vedi risultato →' : 'Avanti →';
      avanti.hidden = false;
      avanti.focus({preventScroll:true});
      if (avanti.getBoundingClientRect().bottom > innerHeight) avanti.scrollIntoView({block:'end'});
    };
    risposte.append(scelta);
  });
}

function riepilogo() {
  const punti = domande.length - errori.length;
  const percentuale = Math.round(punti * 100 / domande.length);
  stato.textContent = punti + ' su ' + domande.length + ' · ' + percentuale + '%';
  if (punti === 10) domanda.textContent = 'Cittadino digitale';
  else if (punti >= 7) domanda.textContent = 'Esperto digitale';
  else if (punti >= 4) domanda.textContent = 'Utente consapevole';
  else domanda.textContent = 'Esploratore digitale';
  risposte.replaceChildren();
  feedback.textContent = errori.length ? 'Ripassa le risposte da correggere.' : 'Tutte corrette! Ora confronta la tua opinione con quella iniziale.';
  for (const errore of errori) {
    const dettaglio = document.createElement('details');
    const titolo = document.createElement('summary');
    const testo = document.createElement('p');
    titolo.textContent = errore.testo;
    testo.textContent = 'Hai scelto «' + errore.scelta + '». Soluzione: «' + errore.giusta + '». ' + errore.motivo;
    dettaglio.append(titolo, testo);
    feedback.append(dettaglio);
  }
  avanti.textContent = 'Ripeti il quiz';
}
avanti.onclick = () => {
  if (corrente === domande.length) {
    corrente = 0;
    errori.length = 0;
  } else {
    corrente++;
  }
  if (corrente === domande.length) riepilogo();
  else mostraDomanda();
  domanda.focus({preventScroll:true});
  document.querySelector('#test').scrollIntoView({block:'start'});
};
mostraDomanda();
