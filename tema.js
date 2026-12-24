// Autore e programmatore: Johnny Ferrari
// Tema Giorno / Notte: all'inizio segue il telefono o il computer, poi vale la scelta fatta con la levetta.
// La scelta resta solo in questa scheda del browser (sessionStorage) e non viene mandata a nessuno.
// sempre la connessione cifrata, anche se qualcuno apre un vecchio indirizzo http
if (location.protocol === 'http:' && location.hostname.endsWith('mercaticino.ch')) location.replace('https:' + location.href.slice(5));

(() => {
  const radice = document.documentElement, scuro = matchMedia('(prefers-color-scheme: dark)');
  let scelta = null;
  try { scelta = sessionStorage.getItem('tema'); } catch (e) { /* memoria del browser spenta */ }
  const notte = () => scelta ? scelta === 'notte' : scuro.matches;
  let levetta, tela;
  // il vortice di puntini del logo: si ridisegna solo quando cambia il tema, poi gira da solo (stile.css)
  const vortice = () => {
    const c = tela.getContext('2d');
    c.clearRect(0, 0, 1500, 1500);
    c.fillStyle = getComputedStyle(radice).getPropertyValue('--puntini').trim() || '#C8102E';
    for (let g = 0; g < 34; g++) for (let k = 0; k < 46; k++) {
      const r = 46 * Math.pow(1.088, g), a = k / 46 * Math.PI * 2 + g * .1;
      c.beginPath(); c.arc(750 + Math.cos(a) * r, 750 + Math.sin(a) * r, r * .036, 0, 7); c.fill();
    }
  };
  const applica = () => {
    radice.dataset.tema = notte() ? 'notte' : 'giorno';
    document.querySelector('meta[name=theme-color]').content = notte() ? '#2A1838' : '#E7EAEE';
    if (levetta) levetta.setAttribute('aria-checked', notte());
    if (tela) vortice();
  };
  applica();
  scuro.addEventListener('change', applica);
  document.addEventListener('DOMContentLoaded', () => {
    const testa = document.querySelector('.testa');
    if (!testa) return;
    levetta = document.createElement('button');
    levetta.type = 'button'; levetta.className = 'levetta';
    levetta.setAttribute('role', 'switch'); levetta.setAttribute('aria-label', 'Tema scuro');
    levetta.innerHTML = '<i><svg class="ld" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg><svg class="ln" viewBox="0 0 24 24"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/></svg></i>';
    levetta.addEventListener('click', () => {
      scelta = notte() ? 'giorno' : 'notte';
      try { sessionStorage.setItem('tema', scelta); } catch (e) { /* vale solo per questa pagina */ }
      applica();
    });
    testa.append(levetta);
    const dietro = document.createElement('div');
    dietro.className = 'vortice'; dietro.setAttribute('aria-hidden', 'true');
    tela = document.createElement('canvas'); tela.width = tela.height = 1500;
    dietro.append(tela); testa.parentElement.prepend(dietro);
    applica();
  });
})();
