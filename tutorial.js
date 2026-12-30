// Autore e programmatore: Johnny Ferrari
// Pagina dei tutorial: un tasto grande sulla copertina e un solo video alla volta.
// Senza JavaScript restano i comandi normali del browser.
const video = [...document.querySelectorAll('.tutorial video')];
for (const v of video) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'avvia';
  b.setAttribute('aria-label', 'Guarda: ' + v.closest('li').querySelector('h2').textContent);
  b.innerHTML = '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg></span>';
  v.controls = false;
  v.after(b);
  b.addEventListener('click', () => {
    v.controls = true;
    v.focus();
    v.play().catch(() => { /* il video si avvia dai comandi */ });
    b.hidden = true;
  });
  v.addEventListener('play', () => {
    b.hidden = true;
    v.controls = true;
    video.forEach((x) => { if (x !== v) x.pause(); });
  });
  // alla fine tornano la copertina e il tasto
  v.addEventListener('ended', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    v.load();
    v.controls = false;
    b.hidden = false;
  });
}
