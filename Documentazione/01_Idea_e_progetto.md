# Chi sei online? | Dall’idea al sito

> Renderesti obbligatoria la verifica dell’identità sui social?

Abbiamo scelto di partire da una situazione che potrebbe capitare domani. Apriamo il nostro social preferito e, prima ancora di vedere i messaggi, compare la richiesta di confermare l’identità. Accettiamo? La risposta cambia se dobbiamo solo guardare una diretta riservata ai maggiorenni?

[Visita il sito](https://alessandro-brambilla.github.io/ED_CIVICA_tps_Biffi-Brambilla/) · [Codice e README](https://github.com/alessandro-brambilla/ED_CIVICA_tps_Biffi-Brambilla) · [Esecuzione della pipeline](https://github.com/alessandro-brambilla/ED_CIVICA_tps_Biffi-Brambilla/actions/runs/49849709354)

## A chi parliamo e perché

Ci rivolgiamo ai ragazzi tra i 14 e i 19 anni. Chi ha già un account conosce la differenza tra un profilo pubblico e una chat privata. Partiamo da quell’esperienza per spiegare un aspetto meno visibile, cioè quali informazioni può ricevere la piattaforma anche quando gli altri utenti vedono soltanto un nickname.

**Messaggio chiave.** Dimostrare chi sei può proteggerti, ma devi sapere quali dati condividi, con chi e perché.

## Una domanda, due voti

1. Chiediamo alla classe di scegliere fra sì, no, dipende e non lo so. Lasciamo qualche secondo per pensare al motivo.
2. Confrontiamo il disegno pubblicato da @Luna con la sua pagella. Nel primo caso conta la firma che riconosciamo, nel secondo serve sapere chi ha diritto di leggere quel documento.
3. Sul social immaginario Loop proviamo a far entrare Marco, 19 anni, in una diretta 18+. Confrontiamo la semplice dichiarazione, l’identità completa e una conferma verificata della soglia. Mostriamo anche la scelta manuale dei dati e la possibilità di rinunciare.
4. Mettiamo alla prova la soluzione. Se il controllo sbaglia, come può fare ricorso Marco? Se qualcuno usa il profilo di un adulto, che cosa ha davvero verificato la piattaforma?
5. Dopo il quiz ripetiamo la domanda. Anche chi vota come prima può spiegare quale esempio ha rafforzato la sua opinione.

La distinzione decisiva è fra **identità verificata**, **età dimostrata** e **nome visibile al pubblico**. Un controllo mirato può ostacolare alcune impersonificazioni e proteggere i minori. Raccogliere documenti per ogni account aumenta i rischi in caso di furto dei dati e può scoraggiare chi vuole chiedere aiuto in riservatezza.

## Come abbiamo costruito il sito

Abbiamo confrontato tre versioni prima di scegliere quella finale. Da Measuring Carbon abbiamo ripreso l’idea dei titoli grandi, da Apple Privacy la centralità del ritratto e da Your Plan, Your Planet la mappa illustrata. Il pulsante Continua accompagna chi segue la presentazione. La mappa permette di tornare a un tema quando qualcuno fa una domanda.

HTML definisce i contenuti, CSS adatta la grafica allo schermo e JavaScript gestisce le viste, le scelte e il punteggio. Il quiz spiega ogni risposta e permette di rivedere gli errori. Loop usa dati inventati. L’impronta sul telefono è un disegno animato. Non chiediamo credenziali o documenti.

## Dalla ricerca alle schermate

| Domanda | Informazione raccolta | Come entra nel sito | Fonti |
|---|---|---|---|
| Un nickname basta? | Un alias può essere riconoscibile senza provare l’identità civile. Per i documenti scolastici occorre un accesso verificato. | Confronto tra @Luna e la pagella, poi tre livelli SPID e CIE. | 1–3, 11 |
| Chi rischia di restare fuori? | Nel 2025 l’89,3% dei giovani di 16–29 anni nell’UE ha usato i social. In Italia il 54,3% delle persone di 16–74 anni aveva competenze digitali almeno di base. Cambiano sia i gruppi sia ciò che si misura. | Due contatori e un approfondimento su costi, connessione e accessibilità. | 5, 20 |
| Serve il nome per provare l’età? | Una prova affidabile può confermare una soglia senza rivelare la data di nascita. | Su Loop proviamo dichiarazione, identità completa, prova 18+, scelta manuale e rinuncia. | 4, 6–10 |
| Quando approvare una notifica? | Una richiesta inattesa può autorizzare l’accesso di qualcun altro. | Confrontiamo un SMS urgente, una conferma avviata da noi e una telefonata sospetta. | 12–13 |
| A 14 anni si entra ovunque? | Il consenso autonomo nei casi previsti è distinto dalle condizioni di iscrizione. Le proposte sono riportate nel contesto della ricerca originaria. | Le schede separano norme vigenti, proposte e sviluppo del portafoglio europeo. | 10, 14–19 |


## Dalla cartella locale a Pages

Abbiamo sostituito la pagina di esempio con la cartella Progetto e mantenuto il workflow di base. Prima del deploy, grep cerca segnaposto, html-validate verifica il codice, Pa11y CI prova tre viste e Lighthouse CI richiede una mediana di almeno 80/100 su tre misure delle prestazioni. Se un controllo fallisce, la nuova versione rimane fuori da Pages.

Il sito pubblicato è stato provato a tre larghezze. Scegliendo sempre la prima risposta abbiamo ottenuto 3 su 10 e verificato il riavvio. I quattro errori di prova sono stati introdotti in copie locali. Per il contrasto resta utile una verifica manuale perché due motori di accessibilità hanno dato esiti diversi.

## Come abbiamo usato l’IA

ChatGPT in Codex ha aiutato nella ricerca, nella scrittura, nelle varianti del sito, nella pipeline e nei test. Come indicato nel README, OpenAI ImageGen è stato usato per il ritratto e le illustrazioni. Le scelte dei riferimenti, il confronto fra versioni e la richiesta di combinarle sono documentati nel [registro dei prompt](02_Prompt.md).

## Fonti della ricerca originale



Elenco del 13 dicembre 2026. I numeri seguono l’ordine della sezione Fonti.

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
