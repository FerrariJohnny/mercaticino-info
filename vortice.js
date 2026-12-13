// Il vortice di puntini del logo nella testata, disegnato una volta sola (lo stesso di beta.html)
(() => {
  const c = document.getElementById('vortice').getContext('2d'); c.fillStyle = '#fff';
  for (let g = 0; g < 34; g++) for (let k = 0; k < 46; k++) {
    const r = 46 * Math.pow(1.088, g), a = k / 46 * Math.PI * 2 + g * .1;
    c.beginPath(); c.arc(750 + Math.cos(a) * r, 750 + Math.sin(a) * r, r * .036, 0, 7); c.fill();
  }
})();
