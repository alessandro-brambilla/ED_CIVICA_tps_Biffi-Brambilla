# Chi sei online?

**Renderesti obbligatoria la verifica dell’identità sui social?**

Apriamo il sito con questa domanda e la riproponiamo dopo il quiz. Per capire se il percorso è servito, ci interessa soprattutto che ciascuno sappia spiegare quale esempio ha cambiato o rafforzato la sua opinione.

**Per aprire il sito** estrai la cartella e fai doppio clic su [Progetto/index.html](Progetto/index.html). Basta un browser con JavaScript attivo. Solo le fonti esterne richiedono Internet.

## Da dove siamo partiti

Abbiamo sintetizzato così la nostra idea per il sito.

> Vogliamo creare un sito sull’identità digitale. Partiamo da un dubbio vicino a chi usa i social ogni giorno. Sarebbe giusto chiedere a tutti di verificare la propria identità? Prima di costruire il sito, raccogli argomenti a favore e contro. Lascia GitHub invariato.

**Target.** Ci rivolgiamo agli studenti tra 14 e 19 anni. Nella stessa giornata possiamo usare un nickname per condividere un disegno e un’identità verificata per leggere la pagella. Ci siamo chiesti in quale delle due situazioni rientri un social.

**Messaggio chiave.** Dimostrare chi sei può proteggerti, ma devi sapere quali dati condividi, con chi e perché.

## Come abbiamo trasformato la ricerca in un sito

Il caso di Marco ci ha aiutato a spiegare la minimizzazione dei dati. Su Loop, un social inventato, Marco vuole vedere una diretta riservata ai maggiorenni. Digitare una data è facile anche per chi mente. Inviare l’identità completa rivela anche nome e compleanno. Con una prova verificata 18+ il servizio ottiene la risposta che gli serve. Abbiamo scelto di mostrare al visitatore cosa riceve Loop dopo ogni clic, così può confrontare le conseguenze delle proprie scelte.

La stessa logica guida i tre casi di phishing. Prima si decide se fidarsi, poi si legge la spiegazione. Il quiz finale contiene dieci domande e permette di rivedere gli errori. Il sondaggio resta separato dal punteggio perché un’opinione motivata può essere diversa dalla nostra.

Abbiamo confrontato tre proposte grafiche. Da **Measuring Carbon** abbiamo ripreso il gradiente e la tipografia, da **Apple Privacy** l’apertura con il ritratto e da **Your Plan, Your Planet** la mappa illustrata. La mappa permette di scegliere fra identità, social, sicurezza e regole. Il pulsante Continua offre un ordine a chi preferisce una visita guidata.

## Strumenti di IA e prompt principali

Abbiamo scelto i riferimenti visivi, chiesto di provare le varianti separatamente e deciso di combinarle. **ChatGPT in Codex** ha aiutato a organizzare la ricerca, confrontare le fonti, scrivere i testi, sviluppare HTML, CSS e JavaScript, preparare la documentazione e svolgere prove locali. **OpenAI ImageGen** ha generato il ritratto e le quattro illustrazioni. L’impronta animata è disegnata in JavaScript e non raccoglie dati biometrici.

Nel [registro dei prompt](Documentazione/02_Prompt.md) abbiamo affiancato a ogni richiesta riformulata il risultato ottenuto.

| Fase | Prompt in sintesi |
|---|---|
| 01 · Ricerca e verifica | Raccogli informazioni sull’identità digitale, su SPID e CIE e sul possibile uso per accedere ai social. Metti a confronto benefici e rischi, proponi un pubblico e un messaggio chiave e prepara domande per il quiz. Per dati e norme cita fonti ufficiali e distingui le proposte dalle regole in vigore. |
| 02 · Progettazione del percorso | Cerca da 10 a 15 riferimenti e confrontali per stile, interazioni e difficoltà. Fermati alla scelta. In seguito sviluppa un sito originale, responsive e compatibile con Pages. Includi sondaggio, simulazioni senza dati reali, quiz di dieci domande, fonti e documentazione. Provalo nel browser e prepara lo ZIP. Aspetta la mia approvazione prima di lavorare sul repository. |
| 03 · Prima versione · Measuring Carbon | Usa Measuring Carbon come riferimento per la prima versione. Completa il progetto e lasciami provare il risultato prima di passare a un’altra variante. |
| 04 · Seconda versione · Apple Privacy | Rifai il sito ispirandoti ad Apple Privacy. Prepara lo ZIP completo. Vorrei provare anche Your Plan, Your Planet, ma procedi una versione alla volta e aspetta il mio via. |
| 05 · Terza versione · Your Plan, Your Planet | Passa alla versione ispirata a Your Plan, Your Planet di Google. Mantieni i contenuti e consegnami lo ZIP completo come prima. |
| 06 · Versione finale | Crea un’ultima versione combinando gli elementi che funzionano meglio nelle tre proposte precedenti. |
| 07 · Pubblicazione e controlli | Dal mio PC sostituisci i vecchi index e CSS del repository con il sito condiviso. Mantieni la pipeline di base e scegli dal Markdown due aggiunte facili e due medie. Controlla il link pubblico e prepara un PDF che spieghi ogni passaggio, con esempi di errori e correzioni. |
| 08 · Esposizione a due voci | Parti dalla domanda principale del sito e amplia leggermente gli esempi. Prepara un PDF con due discorsi equilibrati. Riunisci i tre Markdown in due documenti, uno per l’idea e il lavoro svolto e uno per i prompt riscritti con chiarezza. |
| 09 · Guida alla pipeline | Riorganizza il PDF partendo dalla pipeline originale. Per ciascuna delle quattro aggiunte spiega il codice riga per riga e mostra cosa modificare per provocare un errore e come correggerlo. |
| 10 · Documentazione su GitHub | Carica i due Markdown nella cartella Documentazione e aggiungi in fondo al README i collegamenti ai documenti e tutte le 20 fonti. Controlla che i link e il sito funzionino. |

## Pubblicazione e controlli

[Visita il sito](https://alessandro-brambilla.github.io/ED_CIVICA_tps_Biffi-Brambilla/) · [Esecuzioni](https://github.com/alessandro-brambilla/ED_CIVICA_tps_Biffi-Brambilla/actions)

Codex ha assistito anche nella configurazione e nelle prove della pipeline.
A ogni push su main, oppure con avvio manuale, [GitHub Actions](.github/workflows/pages-publish.yaml) copia Progetto in _site. Solo questa cartella diventa pubblica su Pages.

| Livello | Controllo | Perché blocca il deploy |
|---|---|---|
| Facile 1 | grep | Evita bozze visibili agli studenti. Cerca le parole intere TODO e Lorem ipsum nei file HTML, ignorando maiuscole e minuscole. Anche un errore di lettura ferma il job. |
| Facile 3 | html-validate | Individua markup errato, ad esempio un attributo duplicato che può cambiare il comportamento dei pulsanti. |
| Media 7 | Pa11y CI con HTML CodeSniffer | Controlla la home, la selezione dei dati e la prima risposta del quiz secondo WCAG 2 AA. Blocca errori rilevati o interazioni di prova impossibili. Restano necessari controlli manuali per tastiera, contrasto e lettori di schermo. |
| Media 8 | Lighthouse CI | Per chi naviga da smartphone, richiede tre misure della home e una mediana delle prestazioni di almeno 80/100. |

Il server temporaneo risponde solo sul runner. Le configurazioni sono in [.pa11yci.json](.pa11yci.json) e [lighthouserc.json](lighthouserc.json). Se uno step fallisce, il server viene comunque arrestato se avviato. Upload e deploy vengono saltati e resta online la versione precedente. Correggere il file segnalato e ripetere il push.

## Documentazione

- [Idea e progetto](Documentazione/01_Idea_e_progetto.md) — la domanda di partenza, il pubblico e le scelte che hanno guidato la realizzazione del sito.
- [Prompt e uso dell’IA](Documentazione/02_Prompt.md) — 10 richieste riformulate e i relativi risultati, dalla ricerca alla pubblicazione della documentazione.

## Fonti

Le 20 fonti seguono lo stesso ordine della [sezione Fonti del sito](https://alessandro-brambilla.github.io/ED_CIVICA_tps_Biffi-Brambilla/#fonti).

1. [AgID · SPID e minorenni](https://www.agid.gov.it/it/domande-frequenti/spid)
2. [SPID · Attivazione e livelli](https://www.spid.gov.it/cos-e-spid/come-attivare-spid/)
3. [Ministero dell’Interno · CIE](https://www.cartaidentita.interno.gov.it/assistenza/)
4. [EDPB · Verifica dell’età](https://www.edpb.europa.eu/system/files/documents/2025-04/edpb_statement_20250211ageassurance_v1-2_en.pdf)
5. [ISTAT · Cittadini e ICT 2025](https://www.istat.it/comunicato-stampa/cittadini-e-ict-anno-2025/)
6. [Commissione UE · Metodi di verifica](https://digital-strategy.ec.europa.eu/en/library/research-report-mapping-age-assurance-typologies-and-requirements)
7. [CNIL · Età e riservatezza](https://www.cnil.fr/en/online-age-verification-balancing-privacy-and-protection-minors)
8. [AGCOM · Doppio anonimato](https://www.agcom.it/competenze/consumatori/interventi-regolamentari-tutela-degli-utenti-finali-attuazione-del-nuovo/tutela-minori-age-verification)
9. [Commissione UE · Prova dell’età](https://digital-strategy.ec.europa.eu/en/faqs/eu-age-verification-solution)
10. [GDPR · Articoli 5 e 8](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A32016R0679)
11. [Carta dei diritti UE · Artt. 7, 8 e 11](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A12012P%2FTXT)
12. [AgID · Phishing a tema SPID](https://www.agid.gov.it/it/notizie/corso-una-nuova-campagna-di-phishing-tema-spid)
13. [SPID · Assistenza](https://www.spid.gov.it/ottieni-assistenza-dagli-identity-provider/)
14. [Garante Privacy · Minori](https://www.garanteprivacy.it/it/temi/minori)
15. [Digital Services Act · Art. 28](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A32022R2065)
16. [Camera · Proposta C. 3016](https://www.camera.it/leg19/126?idDocumento=3016&leg=19)
17. [Commissione UE · Proposta KIDS Act](https://digital-strategy.ec.europa.eu/en/faqs/kids-act-explained)
18. [Consiglio UE · Identità europea](https://www.consilium.europa.eu/en/policies/eudi-wallet/)
19. [Regolamento UE 2024/1183](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A32024R1183)
20. [Eurostat · Giovani e social 2025](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260409-1)
