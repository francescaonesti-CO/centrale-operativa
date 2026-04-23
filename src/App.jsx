import React, { useMemo, useState } from "react";
import {
  Shield,
  CarFront,
  Wrench,
  CloudRain,
  Users,
  Camera,
  Search,
  Phone,
  Mail,
  ExternalLink,
  TriangleAlert,
  ArrowLeft,
} from "lucide-react";

const procedures = {
  "Rimozione Veicoli": {
    area: "Interventi e segnalazioni",
    urgency: "alta",
    when: "Rimozione forzata ex art. 159 CdS, spostamento/rimozione per sicurezza, urgenze o veicoli incidentati non recuperati.",
    immediate: [
      "Verificare che il caso rientri nelle condizioni di attivazione.",
      "Identificare posizione, targa e tipologia veicolo.",
      "Valutare urgenza e sicurezza della circolazione.",
      "Contattare la ditta Agliata e registrare l’intervento."
    ],
    contacts: [
      { label: "Ditta Agliata", value: "338 90 98 999", href: "tel:3389098999", kind: "phone" },
      { label: "Depositeria", value: "039 478890", href: "tel:039478890", kind: "phone" }
    ],
    steps: [
      "Chiamare Agliata.",
      "Annotare la chiamata su Verbatel.",
      "Inserire il veicolo in Verbatel → Gestione Veicoli.",
      "Gestire rimozione, depositeria e riconsegna secondo procedura."
    ],
    warnings: [
      "Verificare sempre il presupposto della rimozione.",
      "Registrare ogni passaggio in Verbatel."
    ]
  },
  "Sequestro Veicoli": {
    area: "Interventi e segnalazioni",
    urgency: "alta",
    when: "Sequestro amministrativo o penale, con distinzione immediata della casistica e verifica eventuale provenienza furtiva.",
    immediate: [
      "Distinguere tra sequestro amministrativo e penale.",
      "Se veicolo in sosta e conducente assente, verificare prima la provenienza furtiva.",
      "Usare Questura, Carabinieri o VVR Ancitel per la verifica.",
      "Se furto positivo, non attivare SIVES."
    ],
    contacts: [
      { label: "SIVES", value: "800 59 54 77", href: "tel:800595477", kind: "phone" },
      { label: "Ditta Agliata", value: "338 90 98 999", href: "tel:3389098999", kind: "phone" },
      { label: "VVR Ancitel", value: "Visura veicoli rubati", href: "https://vvr.polizialocale.ancitel.it/", kind: "link" }
    ],
    steps: [
      "Se amministrativo e non furtivo: attivare SIVES e compilare REGISTRO SIVES.",
      "Se penale da provenienza furtiva: annotare dati del denunciante e contattarlo per affidamento.",
      "Se denunciante non reperibile o altra casistica: attivare Agliata e usare il registro corretto."
    ],
    warnings: [
      "Non attivare SIVES senza verifica furto nei casi previsti.",
      "Non confondere REGISTRO SIVES con altri registri carro attrezzi."
    ]
  },
  "Rifiuti Abbandonati": {
    area: "Interventi e segnalazioni",
    urgency: "media",
    when: "Segnalazione di rifiuti abbandonati su suolo pubblico o area da verificare.",
    immediate: [
      "Inviare pattuglia per verificare l’abbandono.",
      "Ricercare elementi utili all’individuazione del responsabile.",
      "Effettuare fotografie."
    ],
    contacts: [
      { label: "Ufficio Rifiuti", value: "rifiuti@comune.monza.it", href: "mailto:rifiuti@comune.monza.it", kind: "mail" },
      { label: "PL Tutela Ambiente e Paesaggio", value: "pltutelapaesaggio@comune.monza.it", href: "mailto:pltutelapaesaggio@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Trasmettere segnalazione e fotografie ai due uffici via email.",
      "Se i rifiuti creano pericolo o gravi problemi di igiene, contattare anche Sangalli per rimozione immediata."
    ],
    warnings: ["Non limitarsi alla sola email se c’è pericolo o criticità igienica."]
  },
  "Veicoli Abbandonati": {
    area: "Interventi e segnalazioni",
    urgency: "media",
    when: "Segnalazione di veicolo in stato di possibile abbandono o monopattino sharing abbandonato.",
    immediate: [
      "Inviare pattuglia per verificare condizioni e presupposti dello stato di abbandono.",
      "Se sussistono gli estremi, redigere verbale e fotografie."
    ],
    contacts: [],
    steps: [
      "Per veicoli classici: pattuglia, verifica, verbale e foto.",
      "Per monopattini sharing Dott o Wind: usare la chat WhatsApp dal tablet CO."
    ],
    warnings: ["Distinguere il reale abbandono dalla semplice sosta protratta."]
  },
  "Ordini di Allontanamento": {
    area: "Interventi e segnalazioni",
    urgency: "media",
    when: "Richiesta numero progressivo O.D.A. e verifica soggetti destinatari.",
    immediate: [
      "Recuperare il registro dall’apposito cassetto.",
      "Annotare tutti i dati richiesti, compresi numero verbale e violazione.",
      "Effettuare lo S.D.I. dei destinatari."
    ],
    contacts: [],
    steps: ["Annotazione completa su registro e controllo S.D.I."],
    warnings: ["Non omettere numero verbale, violazione e note di rintraccio."]
  },
  "Guasti Semaforici": {
    area: "Infrastrutture e territorio",
    urgency: "alta",
    when: "Impianto spento, a lampeggio, palina abbattuta o lampada spenta.",
    immediate: [
      "Verificare sempre la segnalazione mediante invio pattuglia.",
      "Non agire direttamente sul semaforo.",
      "Classificare il problema: spento/lampeggio, abbattimento, lampada spenta."
    ],
    contacts: [
      { label: "Geom. Sara Zanotta", value: "333 35 67 270", href: "tel:3333567270", kind: "phone" },
      { label: "Mail Geom. Zanotta", value: "szanotta@comune.monza.it", href: "mailto:szanotta@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Impianto spento o a lampeggio: verifica pattuglia e chiamata a Geom. Zanotta.",
      "Abbattimento palina: contatto immediato a Geom. Zanotta, anche notturno.",
      "Lampada spenta: invio mail a szanotta@comune.monza.it."
    ],
    warnings: ["Non intervenire direttamente sull’impianto."]
  },
  "Buche": {
    area: "Infrastrutture e territorio",
    urgency: "media",
    when: "Buca lieve, buca pericolosa, danno a veicolo o tratto provinciale.",
    immediate: [
      "Valutare pericolosità e posizione.",
      "Distinguere tra buca lieve, pericolosa o con danno a veicolo.",
      "Valutare la competenza: Comune o Provincia."
    ],
    contacts: [
      { label: "Mobilità Strade", value: "segreteria.mobilitastrade@comune.monza.it", href: "mailto:segreteria.mobilitastrade@comune.monza.it", kind: "mail" },
      { label: "Ufficio Assicurazioni", value: "039.2372339", href: "tel:0392372339", kind: "phone" },
      { label: "Provincia MB", value: "provincia-mb@pec.provincia.mb.it", href: "mailto:provincia-mb@pec.provincia.mb.it", kind: "mail" }
    ],
    steps: [
      "Buca lieve: inviare mail a Mobilità Strade.",
      "Buca pericolosa: contattare Ufficio Strade, mettere in sicurezza e nei casi gravi presidiare.",
      "Se danno a veicolo e pattuglia non inviabile: annotare su Verbatel dati chiamante, veicolo e località."
    ],
    warnings: ["Non esiste reperibilità dell’Ufficio Strade."]
  },
  "Abbattimento Segnaletica": {
    area: "Infrastrutture e territorio",
    urgency: "media",
    when: "Segnaletica abbattuta con o senza pericolo per la circolazione.",
    immediate: [
      "Verificare se crea pericolo o intralcio.",
      "Se interessa la carreggiata, mettere subito in sicurezza l’area."
    ],
    contacts: [
      { label: "Sicurezza Ambiente", value: "800 89 89 89", href: "tel:800898989", kind: "phone" },
      { label: "Viabilità", value: "viabilita@comune.monza.it", href: "mailto:viabilita@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Se pericoloso o da sinistro: mettere in sicurezza, chiamare Sicurezza Ambiente e inviare comunque mail a Viabilità.",
      "Se non pericoloso e differibile: inviare mail a Viabilità."
    ],
    warnings: ["Pericolo o ingombro carreggiata = azione immediata."]
  },
  "Fognatura / Acquedotto": {
    area: "Infrastrutture e territorio",
    urgency: "media",
    when: "Perdite d’acqua, guasti rete idrica o fognaria, tombini, caditoie e chiusini.",
    immediate: [
      "Distinguere, quando possibile, tra acque chiare e acque scure.",
      "Acqua in carreggiata: generalmente acquedotto.",
      "Depressione carreggiata o buca improvvisa: generalmente fognatura."
    ],
    contacts: [
      { label: "Brianzacque", value: "800 10 41 91", href: "tel:800104191", kind: "phone" },
      { label: "Ufficio Strade", value: "manutenzione.strade@comune.monza.it", href: "mailto:manutenzione.strade@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Contattare Brianzacque unicamente tramite call center pronto intervento.",
      "Se necessario, notiziare anche Ufficio Strade via email."
    ],
    warnings: ["Tombini, caditoie e chiusini riconducibili ad acquedotto/fognatura sono gestiti da Brianzacque."]
  },
  "Guasto Parcometro": {
    area: "Infrastrutture e territorio",
    urgency: "bassa",
    when: "Parchimetro guasto o malfunzionante segnalato dal cittadino.",
    immediate: [
      "Invitare il cittadino a usare il numero riportato sul parchimetro.",
      "Se non riesce, annotare il parchimetro guasto."
    ],
    contacts: [
      { label: "Caiozzo Antonio", value: "333 56 28 831", href: "tel:3335628831", kind: "phone" }
    ],
    steps: ["Se il cittadino non riesce a segnalare, contattare il responsabile Monza Mobilità."],
    warnings: ["Prima soluzione: segnalazione diretta del cittadino tramite numero sul parchimetro."]
  },
  "Illuminazione Pubblica": {
    area: "Infrastrutture e territorio",
    urgency: "media",
    when: "Guasto a illuminazione pubblica, pali spenti o situazioni particolari.",
    immediate: [
      "Segnalare telefonicamente ad ACINQUE.",
      "Indicare località e numero palo ove presente.",
      "Per situazioni particolari inviare anche email al servizio comunale."
    ],
    contacts: [
      { label: "ACINQUE", value: "800 688 713", href: "tel:800688713", kind: "phone" },
      { label: "Illuminazione Pubblica", value: "illuminazionepubblica@comune.monza.it", href: "mailto:illuminazionepubblica@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Guasto ordinario: chiamare ACINQUE.",
      "Giardini pubblici o aree gestite dal Comune: usare email al servizio comunale."
    ],
    warnings: ["In alcune zone la gestione è diretta del Comune e non di ACINQUE."]
  },
  "Segnalazione Animali": {
    area: "Ambiente e protezione",
    urgency: "alta",
    when: "Avvistamento/ritrovamento animali, carcasse, imenotteri, fauna selvatica, colonie feline, esche avvelenate.",
    immediate: [
      "Annotare nome e numero del richiedente.",
      "Richiedere località precisa.",
      "Valutare immediatamente la tipologia di animale o situazione."
    ],
    contacts: [
      { label: "FUSI", value: "339-8170874", href: "tel:3398170874", kind: "phone" },
      { label: "ENPA Monza", value: "347-7451325", href: "tel:3477451325", kind: "phone" },
      { label: "CRAS WWF", value: "02-93549076", href: "tel:0293549076", kind: "phone" },
      { label: "Ufficio Giardini", value: "giardini@comune.monza.it", href: "mailto:giardini@comune.monza.it", kind: "mail" },
      { label: "Sangalli", value: "coordinatorimonza@impresasangalli.it", href: "mailto:coordinatorimonza@impresasangalli.it", kind: "mail" },
      { label: "Diritti Animali", value: "diritti.animali@comune.monza.it", href: "mailto:diritti.animali@comune.monza.it", kind: "mail" },
      { label: "Giorgi Marina", value: "338-7791948", href: "tel:3387791948", kind: "phone" },
      { label: "Polizia Provinciale Cesano Maderno", value: "0362641725", href: "tel:0362641725", kind: "phone" },
      { label: "Dott. Cristini", value: "366-6594752", href: "tel:3666594752", kind: "phone" }
    ],
    steps: [
      "Cane/Gatto vagante: contattare FUSI; se possibile far trattenere l’animale, altrimenti inviare pattuglia.",
      "Gatti e colonie feline: non raccogliere il gatto se non realmente in difficoltà; colonia felina protetta da non allontanare.",
      "Gatto ferito/malato, cucciolo o gatta gravida: FUSI 339-8170874.",
      "Gatto adulto affettuoso e presumibilmente domestico smarrito: ENPA 347-7451325.",
      "Fauna selvatica autoctona ferita: far riporre l’animale in scatola di cartone al buio, con fori, carta assorbente, senza cibo né acqua; contattare ENPA o CRAS WWF.",
      "Carcasse: contattare Sangalli via email e, se necessario, telefonicamente; inoltrare per conoscenza a Diritti Animali.",
      "Api in luogo pubblico: contattare apicoltore da rubrica; api in privato: mettere in contatto apicoltore e richiedente.",
      "Api non catturabili, vespe e calabroni in luogo pubblico: se pericolo immediato e non differibile contattare i Vigili del Fuoco, altrimenti segnalare a Ufficio Giardini.",
      "Esche avvelenate: inviare pattuglia urgente, raccogliere materiale, valutare chiusura area, avvisare Giardini se area verde comunale e apporre cartelli.",
      "Conigli morti o agonizzanti con sospetta mixomatosi: chiamare FUSI avvisando del rischio; vivi: Polizia Provinciale Cesano Maderno."
    ],
    warnings: [
      "FUSI recupera solo cani e gatti; per i gatti solo se feriti o in difficoltà.",
      "Le colonie feline sono protette ed è vietato allontanarle dal loro habitat.",
      "Per fauna selvatica non somministrare mai cibo o acqua.",
      "Insetti, serpenti, topi e casi senza interesse pubblico possono essere indirizzati a ditte private."
    ]
  },
  "Allarmi Edifici Pubblici": {
    area: "Sicurezza e tecnologia",
    urgency: "media",
    when: "Allarmi segnalati o avvisi automatici da edifici pubblici.",
    immediate: [
      "Identificare l’edificio interessato.",
      "Contattare l’istituto di vigilanza competente.",
      "Verificare che siano a conoscenza del problema."
    ],
    contacts: [
      { label: "IVND", value: "039-2840712", href: "tel:0392840712", kind: "phone" },
      { label: "CIVIS", value: "02/47719434", href: "tel:0247719434", kind: "phone" },
      { label: "CIVIS email", value: "c.operativa.mi@civisspa.com", href: "mailto:c.operativa.mi@civisspa.com", kind: "mail" },
      { label: "All System", value: "02/4567331", href: "tel:024567331", kind: "phone" },
      { label: "Puma Security", value: "06/60210430 / 389-6359264", href: "tel:0660210430", kind: "phone" }
    ],
    steps: [
      "Scuole comunali: IVND.",
      "Villa Reale: CIVIS.",
      "Vecchio San Gerardo: All System.",
      "Provincia: Puma Security."
    ],
    warnings: ["Verificare sempre quale edificio ha generato l’allarme prima di contattare la vigilanza."]
  },
  "Utilizzo Camera di Sicurezza": {
    area: "Sicurezza e tecnologia",
    urgency: "media",
    when: "Immissione soggetto in camera di sicurezza, pulizia camera o gestione coperte.",
    immediate: [
      "Accendere il monitor del sistema di videosorveglianza.",
      "Mettere a disposizione il registro cartaceo della cassettiera 'ODA e Camera di Sicurezza'."
    ],
    contacts: [
      { label: "Pulizia camera", value: "cleansociale@gmail.com", href: "mailto:cleansociale@gmail.com", kind: "mail" },
      { label: "Servizi stabili", value: "servizi.stabili@comune.monza.it", href: "mailto:servizi.stabili@comune.monza.it", kind: "mail" },
      { label: "Economato", value: "economato@comune.monza.it", href: "mailto:economato@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Immissione: monitor + registro cartaceo.",
      "Pulizia camera: email a cleansociale e in cc a servizi.stabili, con annotazione sul registro.",
      "Coperte: imbustare usate e richiedere lavaggio/fornitura pulite a Economato."
    ],
    warnings: ["Usare sempre il registro cartaceo dedicato."]
  },
  "Alloggi Comunali": {
    area: "Sanitaria e sociale",
    urgency: "media",
    when: "Problemi amministrativi, manutentivi, occupazioni abusive o emergenze relative a stabili comunali.",
    immediate: [
      "Distinguere tra problema amministrativo, manutentivo o urgente.",
      "Verificare se lo stabile è comunale, condominiale o ALER."
    ],
    contacts: [
      { label: "Stefano Cosola", value: "338-5354102", href: "tel:3385354102", kind: "phone" },
      { label: "Segnalazioni irregolarità", value: "scosola@comune.monza.it", href: "mailto:scosola@comune.monza.it", kind: "mail" },
      { label: "Vicentin Paolo Attilio", value: "3484499274", href: "tel:3484499274", kind: "phone" },
      { label: "Numero emergenze", value: "348-0808551", href: "tel:3480808551", kind: "phone" },
      { label: "Emergenze ALER", value: "393-9294649", href: "tel:3939294649", kind: "phone" }
    ],
    steps: [
      "Amministrativo: Ufficio Alloggi in orario d’ufficio.",
      "Occupazioni abusive o irregolarità: inviare segnalazione a scosola@comune.monza.it.",
      "Manutenzione: referenti di via Buonarroti in orario d’ufficio.",
      "Urgenze: valutare invio personale, VVF, Protezione Civile o altro.",
      "ALER: fornire numero emergenze ALER."
    ],
    warnings: ["I referenti comunali non sono reperibili in orario notturno."]
  },
  "A.S.O. e T.S.O.": {
    area: "Sanitaria e sociale",
    urgency: "alta",
    when: "Ricezione richieste ASO/TSO, verifica certificati, emissione ordinanza, esecuzione, gestione plichi e archiviazione.",
    immediate: [
      "Controllare subito la casella pltso@comune.monza.it dopo anticipazione telefonica.",
      "Verificare che i certificati siano completi e corretti.",
      "Per TSO, la convalida deve essere firmata da un medico del SSN.",
      "Redigere l’ordinanza tramite applicativo TSO Verbatel."
    ],
    contacts: [
      { label: "PLTSO", value: "pltso@comune.monza.it", href: "mailto:pltso@comune.monza.it", kind: "mail" },
      { label: "Polizia Amministrativa", value: "poliziaamministrativa@comune.monza.it", href: "mailto:poliziaamministrativa@comune.monza.it", kind: "mail" },
      { label: "R. Volpe", value: "rvolpe@comune.monza.it", href: "mailto:rvolpe@comune.monza.it", kind: "mail" }
    ],
    steps: [
      "Controllare la documentazione e far correggere subito eventuali anomalie.",
      "Stampare 4 copie dell’ordinanza e consegnarle alla pattuglia.",
      "Far rientrare in CO i certificati originali e le ordinanze necessarie.",
      "Gestire i plichi entro 48 ore.",
      "Scansionare allegati e inserirli nel gestionale TSO Verbatel e nell’archivio cartaceo."
    ],
    warnings: [
      "La scadenza di 48 ore è inderogabile.",
      "Massima attenzione ai TSO/ASO eseguiti di venerdì o prima di festivi."
    ]
  }
};

const areas = [
  { title: "Interventi e segnalazioni", icon: CarFront, items: ["Rimozione Veicoli", "Sequestro Veicoli", "Rifiuti Abbandonati", "Veicoli Abbandonati", "Ordini di Allontanamento"] },
  { title: "Infrastrutture e territorio", icon: Wrench, items: ["Guasti Semaforici", "Buche", "Abbattimento Segnaletica", "Fognatura / Acquedotto", "Guasto Parcometro", "Illuminazione Pubblica"] },
  { title: "Ambiente e protezione", icon: CloudRain, items: ["Segnalazione Animali"] },
  { title: "Sanitaria e sociale", icon: Users, items: ["Alloggi Comunali", "A.S.O. e T.S.O."] },
  { title: "Sicurezza e tecnologia", icon: Camera, items: ["Allarmi Edifici Pubblici", "Utilizzo Camera di Sicurezza"] }
];

const flows = {
  "Rimozione Veicoli": {
    start: { question: "Qual è la prima verifica da fare?", options: [
      { label: "Provenienza furtiva", next: "furto" },
      { label: "Stato di abbandono", next: "abbandono" },
      { label: "Rimozione ex art. 159 CdS", next: "art159" }
    ]},
    furto: { result: "Se il veicolo risulta di provenienza furtiva, il caso esce dalla rimozione ordinaria e va raccordato con la procedura di sequestro / polizia giudiziaria." },
    abbandono: { result: "Aprire fascicolo Verbatel-Veicoli, descrivere lo stato del veicolo e segnalare all’Ufficio Polizia Stradale per il prosieguo." },
    art159: { result: "Contattare Agliata, annotare su Verbatel e gestire rimozione, depositeria e riconsegna secondo la scheda procedura." }
  },
  "Sequestro Veicoli": {
    start: { question: "Che tipo di sequestro devi gestire?", options: [
      { label: "Sequestro amministrativo", next: "amm" },
      { label: "Sequestro penale", next: "pen" }
    ]},
    amm: { result: "Se il veicolo è in sosta e il conducente è assente, verifica prima la provenienza furtiva tramite Questura, CC o VVR Ancitel. Se non furtivo, attiva SIVES e compila il REGISTRO SIVES." },
    pen: { result: "Se provenienza furtiva, annota i dati del denunciante e contattalo per l’affidamento. Se non reperibile o altra casistica, attiva Agliata e usa il registro corretto diverso da Rimozioni/SIVES." }
  },
  "Guasti Semaforici": {
    start: { question: "Che tipo di guasto hai?", options: [
      { label: "Impianto spento o a lampeggio", next: "spento" },
      { label: "Abbattimento palina", next: "palina" },
      { label: "Lampada spenta", next: "lampada" }
    ]},
    spento: { result: "Invia pattuglia per verifica, non agire sul semaforo e contatta Geom. Zanotta al 333 35 67 270." },
    palina: { result: "Contattare immediatamente Geom. Zanotta, anche in orario notturno, per l’invio della ditta di manutenzione e la messa in sicurezza." },
    lampada: { result: "Inviare mail di segnalazione a szanotta@comune.monza.it." }
  },
  "Fognatura / Acquedotto": {
    start: { question: "Che tipo di segnale hai sul posto?", options: [
      { label: "Acqua in carreggiata", next: "acquedotto" },
      { label: "Depressione carreggiata / buca improvvisa", next: "fognatura" },
      { label: "Non chiaro", next: "generico" }
    ]},
    acquedotto: { result: "Generalmente indica problema acquedotto. Contattare Brianzacque al numero 800 10 41 91 e, se necessario, notiziare l’Ufficio Strade via email." },
    fognatura: { result: "Generalmente indica problema rete fognaria. Contattare Brianzacque al numero 800 10 41 91 e, se necessario, notiziare l’Ufficio Strade via email." },
    generico: { result: "Se non è possibile distinguere chiaramente, segnalare comunque a Brianzacque tramite call center pronto intervento per verifica tecnica." }
  },
  "Guasto Parcometro": {
    start: { question: "Il cittadino riesce a fare direttamente la segnalazione?", options: [
      { label: "Sì", next: "diretta" },
      { label: "No", next: "co" }
    ]},
    diretta: { result: "Invitare il cittadino a usare il numero riportato sul parchimetro per segnalare il guasto." },
    co: { result: "Annotare il parchimetro guasto e successivamente contattare Caiozzo Antonio al 333 56 28 831." }
  },
  "Illuminazione Pubblica": {
    start: { question: "Dove si trova il guasto?", options: [
      { label: "Area urbana / palo luce", next: "acinque" },
      { label: "Giardino pubblico o area gestita dal Comune", next: "comune" },
      { label: "Situazione particolare", next: "misto" }
    ]},
    acinque: { result: "Contattare ACINQUE al numero 800 688 713 indicando località del palo spento e numero palo ove presente." },
    comune: { result: "Inviare comunicazione via email a illuminazionepubblica@comune.monza.it." },
    misto: { result: "Segnalare telefonicamente ad ACINQUE e, per situazioni particolari, inviare anche email a illuminazionepubblica@comune.monza.it." }
  },
  "Rifiuti Abbandonati": {
    start: { question: "I rifiuti creano pericolo o gravi problemi di igiene?", options: [
      { label: "Sì", next: "urgente" },
      { label: "No", next: "standard" }
    ]},
    urgente: { result: "Inviare pattuglia per accertamento e foto, trasmettere segnalazione agli uffici competenti e contattare anche Sangalli per rimozione immediata." },
    standard: { result: "Inviare pattuglia, verificare abbandono e possibili responsabili, fare fotografie e trasmettere segnalazione e foto agli uffici competenti." }
  },
  "Veicoli Abbandonati": {
    start: { question: "Che tipo di mezzo è stato segnalato?", options: [
      { label: "Veicolo classico", next: "classico" },
      { label: "Monopattino sharing", next: "sharing" }
    ]},
    classico: { result: "Inviare pattuglia per verificare condizioni e presupposti dello stato di abbandono. Se sussistono gli estremi, redigere verbale con fotografie." },
    sharing: { result: "Se si tratta di monopattino Dott o Wind, comunicare alle rispettive società tramite chat WhatsApp usando il tablet della CO." }
  },
  "Allarmi Edifici Pubblici": {
    start: { question: "Da quale edificio proviene l’allarme?", options: [
      { label: "Scuola comunale", next: "scuola" },
      { label: "Villa Reale", next: "villa" },
      { label: "Vecchio San Gerardo", next: "gerardo" },
      { label: "Palazzo Provincia", next: "provincia" }
    ]},
    scuola: { result: "Contattare IVND al numero 039-2840712 e verificare che siano già a conoscenza del problema." },
    villa: { result: "Contattare CIVIS S.p.A. al numero 02/47719434 oppure via email a c.operativa.mi@civisspa.com." },
    gerardo: { result: "Contattare All System al numero 02/4567331." },
    provincia: { result: "Contattare Puma Security ai numeri 06/60210430 oppure 389-6359264." }
  },
  "Utilizzo Camera di Sicurezza": {
    start: { question: "Che attività devi gestire?", options: [
      { label: "Immissione soggetto", next: "immissione" },
      { label: "Pulizia camera", next: "pulizia" },
      { label: "Lavaggio / fornitura coperte", next: "coperte" }
    ]},
    immissione: { result: "Accendere il monitor del sistema di videosorveglianza e mettere a disposizione il registro cartaceo della cassettiera dedicata." },
    pulizia: { result: "Quando la camera viene liberata, inviare email a cleansociale@gmail.com e per conoscenza a servizi.stabili@comune.monza.it, annotando la richiesta sul registro." },
    coperte: { result: "Le coperte usate vanno imbustate e inviate per il lavaggio all’Economato; la richiesta di lavaggio e fornitura pulite va inviata a economato@comune.monza.it." }
  },
  "Ordini di Allontanamento": {
    start: { question: "Cosa richiede il personale esterno?", options: [
      { label: "Numero progressivo O.D.A.", next: "registro" },
      { label: "Verifica soggetto destinatario", next: "sdi" }
    ]},
    registro: { result: "Prendere il registro dall’apposito cassetto e annotare tutti i dati richiesti, compresi numero di verbale e violazione." },
    sdi: { result: "Effettuare lo S.D.I. di tutti i soggetti destinatari con particolare attenzione a eventuali note di rintraccio." }
  },
  "Alloggi Comunali": {
    start: { question: "Che tipo di problema riguarda l’alloggio?", options: [
      { label: "Problema amministrativo", next: "amm" },
      { label: "Problema manutentivo", next: "man" },
      { label: "Urgenza / occupazione / allagamento", next: "urg" },
      { label: "Stabile ALER", next: "aler" }
    ]},
    amm: { result: "Per questioni amministrative contattare Ufficio Alloggi in orario d’ufficio. Per irregolarità o occupazioni abusive inviare segnalazione scritta a scosola@comune.monza.it." },
    man: { result: "Per manutenzione contattare l’Ufficio Manutenzione Alloggi Comunali di via Buonarroti in orario d’ufficio." },
    urg: { result: "In caso di urgenze come occupazione in corso, cedimenti strutturali o allagamenti, valutare caso per caso invio personale, VVF, Protezione Civile o altri interventi necessari." },
    aler: { result: "Gli stabili ALER non sono gestiti dal Comune. Fornire il numero emergenze ALER: 393-9294649." }
  },
  "A.S.O. e T.S.O.": {
    start: { question: "Che passaggio devi gestire?", options: [
      { label: "Verifica documentazione", next: "documenti" },
      { label: "Gestione plichi", next: "plichi" },
      { label: "Archiviazione finale", next: "archivio" }
    ]},
    documenti: { result: "Controllare subito la casella pltso@comune.monza.it, verificare correttezza e completezza dei certificati e redigere l’ordinanza tramite TSO Verbatel." },
    plichi: { result: "Le notifiche di ASO, TSO e cessazione TSO devono avvenire entro 48 ore, anche nei festivi. Gestire i plichi secondo il canale corretto." },
    archivio: { result: "Dopo aver completato i plichi effettuare scansione degli allegati e inserirli nel gestionale TSO di Verbatel e nell’archivio cartaceo." }
  },
  "Segnalazione Animali": {
    start: { question: "Che tipo di segnalazione animale hai?", options: [
      { label: "Cane/Gatto vagante", next: "domestico" },
      { label: "Gatto colonia felina", next: "colonia" },
      { label: "Animale selvatico", next: "selvatico" },
      { label: "Api / vespe / calabroni", next: "imenotteri" },
      { label: "Carcassa animale", next: "carcassa" },
      { label: "Esche avvelenate", next: "esche" },
      { label: "Coniglio / lepre / mixomatosi", next: "mixo" }
    ]},
    domestico: { result: "Contattare FUSI. Se possibile far trattenere l’animale al segnalante; in alternativa inviare pattuglia." },
    colonia: { result: "I gatti di colonia sono protetti e non vanno allontanati dal loro habitat. Intervenire solo se il gatto è ferito, malato, cucciolo o gatta gravida: in tal caso contattare FUSI. Se il gatto è adulto, molto affettuoso e sembra domestico smarrito, contattare ENPA." },
    selvatico: { result: "Per animali selvatici autoctoni feriti o in difficoltà: farli riporre in una scatola di cartone chiusa con fori e carta assorbente, senza cibo né acqua, e contattare ENPA o CRAS WWF. In caso di esito negativo, sentire Giorgi Marina." },
    imenotteri: { result: "Sciami di api in luogo pubblico: competenza del Sindaco, contattare apicoltore da rubrica. In luogo privato: proprietario o amministratore. Api non catturabili, vespe e calabroni in luogo pubblico: se pericolo immediato e non differibile contattare i Vigili del Fuoco, altrimenti segnalare a giardini@comune.monza.it. In privato: proprietario/conduttore può contattare VVF o ditta specializzata." },
    carcassa: { result: "Per carcasse contattare Sangalli via email a coordinatorimonza@impresasangalli.it e inoltrare per conoscenza a diritti.animali@comune.monza.it; telefonicamente negli orari di apertura piattaforma ecologica." },
    esche: { result: "Annotare dati del richiedente e località precisa. Inviare con urgenza una pattuglia, raccogliere il materiale sospetto in sacchetti o contenitori chiusi per consegna ad ATS, valutare se circoscrivere e chiudere l’area. Se area verde comunale e Ufficio Giardini in servizio, avvisare subito il dott. Cristini e valutare anche Sangalli. Far apporre i cartelli di avviso fino a bonifica completa." },
    mixo: { result: "Coniglio morto o agonizzante con sospetta mixomatosi: contattare FUSI avvisando del rischio infettivo. Per il recupero di animali vivi la competenza è della Polizia Provinciale di Cesano Maderno: 0362641725." }
  }
};

const urgencyClasses = {
  alta: "badge badge-red",
  media: "badge badge-amber",
  bassa: "badge badge-gray"
};

function AreaCard({ title, icon: Icon, items, onSelect }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="icon-box"><Icon size={20} /></div>
        <h3>{title}</h3>
      </div>
      <div className="stack">
        {items.map((item) => (
          <button key={item} className="btn btn-outline full" onClick={() => onSelect(item)}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function ContactItem({ contact }) {
  const icon = contact.kind === "phone" ? <Phone size={16} /> : contact.kind === "mail" ? <Mail size={16} /> : <ExternalLink size={16} />;
  const content = (
    <div className="contact-item">
      <div className="contact-icon">{icon}</div>
      <div>
        <div className="contact-title">{contact.label}</div>
        <div className="contact-value">{contact.value}</div>
      </div>
    </div>
  );
  if (!contact.href) return content;
  return (
    <a href={contact.href} target={contact.kind === "link" ? "_blank" : undefined} rel={contact.kind === "link" ? "noreferrer" : undefined}>
      {content}
    </a>
  );
}

function ProcedureView({ name, onBack }) {
  const data = procedures[name];
  if (!data) {
    return (
      <div className="card">
        <div className="card-header simple"><h3>Procedura non trovata</h3></div>
        <p className="muted">La procedura selezionata non è disponibile.</p>
        <div style={{ marginTop: 12 }}>
          <button className="btn btn-outline" onClick={onBack}><ArrowLeft size={16} />Torna alla home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <div className="topbar">
        <div>
          <h1>{name}</h1>
          <p className="muted">Area: {data.area}</p>
        </div>
        <div className="topbar-actions">
          <span className={urgencyClasses[data.urgency]}>Priorità {data.urgency}</span>
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} />
            Torna alla home
          </button>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header simple"><h3>Quando si applica</h3></div>
          <p className="body-text">{data.when}</p>
        </div>
        <div className="card">
          <div className="card-header simple"><h3>Chi contattare</h3></div>
          <div className="stack">
            {data.contacts.length ? data.contacts.map((c) => <ContactItem key={`${c.label}-${c.value}`} contact={c} />) : <p className="muted">Nessun contatto rapido specifico.</p>}
          </div>
        </div>
      </div>

      <div className="grid-3">
        <div className="card">
          <div className="card-header simple"><h3>Cosa fare subito</h3></div>
          <ol className="steps">
            {data.immediate.map((item, i) => (
              <li key={i}><span className="step-num">{i + 1}</span><span>{item}</span></li>
            ))}
          </ol>
        </div>
        <div className="card">
          <div className="card-header simple"><h3>Passaggi operativi</h3></div>
          <ol className="steps">
            {data.steps.map((item, i) => (
              <li key={i}><span className="step-num blue">{i + 1}</span><span>{item}</span></li>
            ))}
          </ol>
        </div>
        <div className="card">
          <div className="card-header simple"><h3>Attenzioni</h3></div>
          <div className="stack">
            {data.warnings.map((item, i) => (
              <div key={i} className="warning-item">
                <TriangleAlert size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowChart({ procedure }) {
  const flow = flows[procedure];
  const [node, setNode] = useState("start");

  if (!flow) return null;
  const current = flow[node] || flow.start;
  if (!current) return null;

  return (
    <div className="card card-sky">
      <div className="card-header simple">
        <h3>Flow chart operativo</h3>
      </div>
      <p className="muted">Guida rapida decisionale per {procedure}</p>
      <div className="spacer" />
      {current.question ? (
        <>
          <p className="body-text strong">{current.question}</p>
          <div className="grid-2">
            {current.options.map((opt) => (
              <button key={opt.label} className="btn btn-white full" onClick={() => setNode(opt.next)}>
                {opt.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="result-box">{current.result}</div>
          <button className="btn btn-outline" onClick={() => setNode("start")}>Ricomincia flow</button>
        </>
      )}
    </div>
  );
}

function HomeOperativa({ onSelect }) {
  return (
    <div className="stack-lg">
      <div className="card">
        <div className="card-header">
          <div className="icon-box dark"><Shield size={24} /></div>
          <div>
            <h1>Centrale Operativa · Home operativa</h1>
            <p className="muted">Seleziona l’area di intervento per accedere subito alla procedura corretta</p>
          </div>
        </div>

        <div className="grid-3">
          {areas.map((area) => <AreaCard key={area.title} {...area} onSelect={onSelect} />)}

          <div className="card card-sky">
            <div className="card-header simple">
              <h3>Accesso rapido strumenti</h3>
            </div>
            <p className="muted">Collegamenti operativi immediati</p>
            <div className="stack">
              <a href="https://monza.verbatel.cloud" target="_blank" rel="noreferrer" className="quick-link">🌐 Apri Suite Verbatel</a>
              <a href="https://vvr.polizialocale.ancitel.it/" target="_blank" rel="noreferrer" className="quick-link">🌐 Apri VVR Ancitel</a>
              <a href="tel:800595477" className="quick-link quick-link-gray">📞 SIVES</a>
              <a href="tel:3389098999" className="quick-link quick-link-gray">📞 Agliata</a>
            </div>
          </div>
        </div>

        <div className="alert-banner">
          ⚠️ NON attivare SIVES senza verifica furto · NON intervenire direttamente sui semafori · In caso di pericolo su strada, la prima azione è la messa in sicurezza dell’area.
        </div>
      </div>
    </div>
  );
}

function SearchProcedure({ onSelect }) {
  const [query, setQuery] = useState("");
  const names = Object.keys(procedures);
  const filtered = useMemo(() => names.filter((name) => name.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="card">
      <div className="card-header simple">
        <h3>Ricerca procedure</h3>
      </div>
      <p className="muted">Trova rapidamente una scheda operativa</p>
      <div className="search-wrap">
        <Search size={16} className="search-icon" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca procedura..."
          className="search-input"
        />
      </div>
      <div className="chips">
        {filtered.map((name) => (
          <button key={name} className="chip" onClick={() => onSelect(name)}>{name}</button>
        ))}
      </div>
    </div>
  );
}

function FAQBlock() {
  const faqs = [
    {
      q: "Posso attivare SIVES senza verifica furto?",
      a: "No, nei casi previsti la provenienza furtiva va verificata prima. Se il veicolo risulta rubato, non va attivato SIVES."
    },
    {
      q: "Posso intervenire direttamente su un semaforo spento?",
      a: "No. Va inviata pattuglia per verifica e contattata la Geom. Zanotta. Non si agisce direttamente sull’impianto."
    },
    {
      q: "Cosa faccio con una colonia felina?",
      a: "Le colonie feline sono protette e non vanno allontanate dal loro habitat. Si interviene solo nei casi previsti, ad esempio se un gatto è realmente in difficoltà."
    }
  ];
  const [open, setOpen] = useState(null);

  return (
    <div className="card">
      <div className="card-header simple">
        <h3>FAQ operative</h3>
      </div>
      <p className="muted">Risposte rapide ai dubbi più frequenti</p>
      <div className="stack">
        {faqs.map((faq, idx) => (
          <div key={idx} className="faq-item">
            <button className="faq-q" onClick={() => setOpen(open === idx ? null : idx)}>
              {faq.q}
            </button>
            {open === idx && <div className="faq-a">{faq.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="app-shell">
      <div className="container">
        {selected ? (
          <div className="stack-lg">
            <ProcedureView name={selected} onBack={() => setSelected(null)} />
            <FlowChart procedure={selected} />
          </div>
        ) : (
          <div className="stack-lg">
            <HomeOperativa onSelect={setSelected} />
            <SearchProcedure onSelect={setSelected} />
            <FAQBlock />
          </div>
        )}
      </div>
    </div>
  );
}
