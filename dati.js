// Autore e programmatore: Johnny Ferrari
// Dati della home: gruppo, piani e uscita dell'app
window.DATI = {
  /* true solo quando l'app si scarica davvero da Google Play */
  play: false,
  gruppo: 'https://www.facebook.com/groups/ilmercatinodelcantonticino',
  piani: [
    { k: 'free', n: 'Free', p: '0.– CHF', q: 'per sempre', v: { 'annunci in 24 ore': 5, 'annunci attivi': 20, 'foto per annuncio': 3, 'mesi online': 1, 'avvisi di ricerca': 3 }, l: ['Chat, offerte e coda per gli oggetti riservati', 'Feedback e avvisi anti-truffa', '«Pubblica nel Mercatino»'] },
    { k: 'premium', n: 'Premium', p: '9.– CHF', q: 'all\'anno', v: { 'annunci in 24 ore': 10, 'annunci attivi': 50, 'foto per annuncio': 5, 'mesi online': 2, 'avvisi di ricerca': 10 }, l: ['1 annuncio in evidenza al mese nella Home', 'Statistiche, pausa e rinnovo automatico', 'Avvisi istantanei, offerta minima e risposta automatica'] },
    { k: 'business', n: 'Business', p: '10.– CHF', q: 'al mese', v: { 'annunci in 24 ore': 10, 'annunci attivi': 50, 'foto per annuncio': 5, 'mesi online': 2, 'avvisi di ricerca': 10 }, l: ['Tutti i vantaggi di Premium', 'La pagina della tua attività, con offerte, servizi e lavoro', 'Cartello con il codice QR da appendere in negozio'] }
  ]
};
