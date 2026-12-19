/* © Dott. Salvatore Emanuele Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Configurazione del test: 30 domande estratte a caso dal paniere (10 base, 10 intermedie, 10 avanzate). */
window.QUIZ = {
  titolo: "Modulo Zero — Test sui rischi degli operatori volontari",
  sottotitolo: "Servizio Civile Universale · Formazione sui rischi connessi all'impiego degli operatori volontari",
  area: "sicurezza",
  etichettaArea: "Sicurezza · Servizio Civile",
  autore: "Dott. Salvatore Emanuele Trono",
  numeroDomande: 30,
  minuti: 45,
  soglia: 70,
  teoria: "teoria.html",
  livelli: {
    base: { n: 10, etichetta: "Base" },
    intermedio: { n: 10, etichetta: "Intermedio" },
    avanzato: { n: 10, etichetta: "Avanzato" }
  },
  nota: "Ogni volta le 30 domande vengono estratte a caso da un paniere di " + PANIERE.length + " domande su tre livelli: 10 base, 10 intermedie e 10 avanzate.",
  domande: PANIERE
};
