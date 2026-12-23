// Autore e programmatore: Johnny Ferrari
// Tema Giorno / Notte: all'inizio segue il telefono o il computer, poi vale la scelta fatta con la levetta.
// La scelta resta solo in questa scheda del browser (sessionStorage) e non viene mandata a nessuno.
(() => {
  const radice = document.documentElement, scuro = matchMedia('(prefers-color-scheme: dark)');
  let scelta = null;
  try { scelta = sessionStorage.getItem('tema'); } catch (e) { /* memoria del browser spenta */ }
  const notte = () => scelta ? scelta === 'notte' : scuro.matches;
  let levetta;
  const applica = () => {
    radice.dataset.tema = notte() ? 'notte' : 'giorno';
    document.querySelector('meta[name=theme-color]').content = notte() ? '#2A1838' : '#E7EAEE';
    if (levetta) levetta.setAttribute('aria-checked', notte());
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
    applica();
  });
})();
