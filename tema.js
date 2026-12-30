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
  let levetta;
  const applica = () => {
    radice.dataset.tema = notte() ? 'notte' : 'giorno';
    document.querySelector('meta[name=theme-color]').content = notte() ? '#060A16' : '#E7EAEE';
    if (levetta) levetta.setAttribute('aria-checked', notte());
  };
  applica();
  scuro.addEventListener('change', applica);
  document.addEventListener('DOMContentLoaded', () => {
    // la home ha la sua cabina e la sua levetta (nave.js)
    const testa = document.querySelector('.testa');
    if (!testa || document.getElementById('nave')) return;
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
    const sala = document.createElement('div');
    sala.className = 'sala'; sala.setAttribute('aria-hidden', 'true');
    sala.innerHTML = '<div class="fondo"></div><div class="cielo"></div><div class="terra"></div><div class="sin"></div><div class="des"></div>';
    document.body.prepend(sala);
    applica();
    ologramma(testa.nextElementSibling, testa.parentElement.dataset.forma);
  });
})();

// L'ologramma a puntini dell'oblò: ogni pagina ha il suo disegno, i puntini sono sparsi e si spostano al passaggio del mouse.
function ologramma(oblo, nome) {
  const R = '#E0203F', B = '#4B8CE6', W = '#FFFFFF', calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pieno = (g, c, d) => { g.fillStyle = c; g.fill(new Path2D(d)); }, linea = (g, c, w, d) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(d)); };
  const scudo = 'M100 12C130 34 156 40 176 42C178 120 150 166 100 188C50 166 22 120 24 42C44 40 70 34 100 12Z';
  const FORME = {
    play: (g) => { linea(g, W, 15, 'M42 20H158A24 24 0 0 1 182 44V156A24 24 0 0 1 158 180H42A24 24 0 0 1 18 156V44A24 24 0 0 1 42 20Z'); pieno(g, R, 'M76 58L146 100L76 142Z'); },
    foglio: (g) => { linea(g, W, 13, 'M42 14H124L162 52V186H42Z'); linea(g, B, 11, 'M66 78H138M66 104H138M66 130H104'); linea(g, R, 15, 'M112 152L128 168L172 118'); },
    scudo: (g) => { pieno(g, B, scudo); g.globalCompositeOperation = 'destination-out'; pieno(g, W, 'M62 84H138V152H62Z'); linea(g, W, 24, 'M78 90V74A22 22 0 0 1 122 74V90'); g.globalCompositeOperation = 'source-over'; pieno(g, W, 'M68 90H132V146H68Z'); linea(g, W, 11, 'M80 90V74A20 20 0 0 1 120 74V90'); pieno(g, R, 'M100 104A10 10 0 0 1 106 122V134H94V122A10 10 0 0 1 100 104Z'); },
    cestino: (g) => { linea(g, R, 15, 'M28 48H172M76 44V22H124V44'); linea(g, W, 13, 'M44 66L56 182H144L156 66'); linea(g, B, 12, 'M84 86L88 158M116 86L112 158'); },
    cerca: (g) => { linea(g, W, 17, 'M140 84A56 56 0 1 1 28 84A56 56 0 1 1 140 84'); linea(g, R, 25, 'M134 134L172 172'); g.fillStyle = B; g.font = '700 74px Helvetica,Arial,sans-serif'; g.textAlign = 'center'; g.fillText('?', 84, 111); }
  };
  if (!FORME[nome]) return;
  const foglio = document.createElement('canvas'), f = foglio.getContext('2d', { willReadFrequently: true });
  foglio.width = foglio.height = 400; f.scale(2, 2); FORME[nome](f);
  const d = f.getImageData(0, 0, 400, 400).data, posti = [];
  for (let i = 3; i < d.length; i += 4) if (d[i] > 140) posti.push(i >> 2);
  // a caso, ma mai uno sull'altro: cosi' si vedono uno per uno
  const passo = .8 * Math.sqrt(posti.length / 950), punti = [];
  for (let n = 0; n < 24000 && punti.length < 1500; n++) {
    const q = posti[Math.random() * posti.length | 0], x = q % 400, y = q / 400 | 0;
    if (punti.some((p) => (p.x - x) ** 2 + (p.y - y) ** 2 < passo * passo)) continue;
    punti.push({ x, y, r: passo * (.36 + Math.random() * .11), c: 'rgb(' + d[q * 4] + ',' + d[q * 4 + 1] + ',' + d[q * 4 + 2] + ')', a: 0, b: 0, u: 0, v: 0, m: .04 + Math.random() * .05 });
  }
  const tela = document.createElement('canvas'), c = tela.getContext('2d');
  tela.className = 'ologramma'; tela.setAttribute('aria-hidden', 'true'); oblo.append(tela);
  let l = 0, h = 0, k = 1, topo = null, visto = true;
  const misura = () => { const z = Math.min(devicePixelRatio || 1, 2); l = tela.clientWidth; h = tela.clientHeight; tela.width = l * z; tela.height = h * z; c.setTransform(z, 0, 0, z, 0, 0); k = Math.min(l * .8, h * .84) / 400; };
  misura(); for (const p of punti) { p.a = l / 2 + (Math.random() - .5) * 90; p.b = h; }
  const giro = (t) => {
    if (!calma) requestAnimationFrame(giro);
    if (!visto || document.hidden) return;
    c.clearRect(0, 0, l, h);
    const luce = c.createLinearGradient(0, h, 0, 0); luce.addColorStop(0, 'rgba(120,175,255,.3)'); luce.addColorStop(.85, 'rgba(120,175,255,0)');
    c.fillStyle = luce; c.beginPath(); c.moveTo(l * .42, h); c.lineTo(l * .12, 0); c.lineTo(l * .88, 0); c.lineTo(l * .58, h); c.fill();
    const volta = calma ? 1 : Math.cos(Math.sin(t / 2600) * .42), su = calma ? 0 : Math.sin(t / 1500) * 3;
    for (const p of punti) {
      const x = l / 2 + (p.x - 200) * k * volta, y = h / 2 + (p.y - 200) * k + su;
      if (calma) { p.a = x; p.b = y; } else {
        p.u = (p.u + (x - p.a) * p.m) * .8; p.v = (p.v + (y - p.b) * p.m) * .8;
        if (topo) { const e = p.a - topo[0], i = p.b - topo[1], q = e * e + i * i; if (q < 2500) { const s = (1 - q / 2500) * 2.2 / (Math.sqrt(q) + 1); p.u += e * s; p.v += i * s; } }
        p.a += p.u; p.b += p.v;
      }
      c.fillStyle = p.c; c.beginPath(); c.arc(p.a, p.b, Math.max(.8, p.r * k), 0, 7); c.fill();
    }
  };
  new IntersectionObserver((o) => { visto = o[0].isIntersecting; }).observe(tela);
  addEventListener('resize', () => { misura(); if (calma) giro(0); });
  oblo.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const z = tela.getBoundingClientRect(); topo = [e.clientX - z.left, e.clientY - z.top]; });
  oblo.addEventListener('pointerleave', () => { topo = null; });
  calma ? giro(0) : requestAnimationFrame(giro);
}
