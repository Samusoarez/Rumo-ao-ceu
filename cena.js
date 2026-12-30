// Paisagem do dia: pintada no canvas a partir da data, sem marca nem logotipo
const CENA = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const rgba = (c, a) => `rgba(${hex(c).join()},${a})`;
  // [topo do céu, meio, horizonte, luz, terra perto, terra longe]
  const PAL = {
    montanhas: [['#1d3a78', '#6a6fb8', '#ffb98a', '#fff0c4', '#101c3d', '#c98fa6'], ['#0f4a7a', '#4f9cc4', '#ffe0a8', '#fffbe0', '#0b2a3a', '#8fbcc9'], ['#3a1f5e', '#b0507e', '#ffb070', '#ffe9b0', '#1c0f30', '#c9707e']],
    mar: [['#1b2c66', '#a14f86', '#ff9d62', '#ffeab0', '#0e1838', '#54408a'], ['#0b3b66', '#3f8fb5', '#ffd9a0', '#fff6d8', '#062238', '#2f7da0'], ['#2b1a4f', '#c04e63', '#ffb655', '#fff0b8', '#150b2a', '#7a3a6a']],
    noite: [['#050b24', '#13306b', '#3f6fa8', '#eaf3ff', '#030714', '#1b3763'], ['#0a0826', '#33246e', '#8f5aa0', '#fff0fa', '#05040f', '#3b2a6b'], ['#03161f', '#0c4a55', '#4fa08f', '#e8fff4', '#020b10', '#145058']],
    trigo: [['#27508f', '#7fa3c9', '#ffd68a', '#fff5cf', '#7a4a12', '#c9a45a'], ['#5a2b52', '#d0705c', '#ffc765', '#fff0b5', '#5a2c12', '#b8713f']],
    deserto: [['#1f3570', '#a5689a', '#ffbd84', '#ffedc2', '#5c2a24', '#d98a5e'], ['#0c1840', '#4a3f86', '#e88f7a', '#ffe3c0', '#2a1430', '#9a5570']],
    floresta: [['#0f3a40', '#4f8f86', '#e8f0b8', '#fffde0', '#041a1c', '#86b5a0'], ['#24315e', '#7a86b0', '#ffd9b5', '#fff4dd', '#0d1530', '#a5a3bd']],
  };
  function pintar(cv, semente) {
    const W = cv.width = 1080, H = cv.height = 1920, x = cv.getContext('2d'), r = rng(semente * 7919 + 13);
    const tipos = Object.keys(PAL), tipo = tipos[((semente % 6) + 6) % 6], ps = PAL[tipo], [topo, meio, hor, luz, perto, longe] = ps[Math.floor(r() * ps.length)];
    const yh = H * (tipo === 'mar' ? .64 : tipo === 'trigo' ? .66 : .62), sx = W * (.25 + r() * .5), sy = tipo === 'noite' ? H * .13 : yh - H * (.02 + r() * .05);
    const g = (x0, y0, x1, y1, st) => { const q = x.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, c]) => q.addColorStop(p, c)); return q; };
    const halo = (a, b, R, c, al) => { const q = x.createRadialGradient(a, b, 0, a, b, R); q.addColorStop(0, rgba(c, al)); q.addColorStop(.35, rgba(c, al * .42)); q.addColorStop(1, rgba(c, 0)); x.fillStyle = q; x.fillRect(a - R, b - R, R * 2, R * 2); };
    x.fillStyle = g(0, 0, 0, yh * 1.04, [[0, topo], [.55, meio], [1, hor]]); x.fillRect(0, 0, W, H);

    if (tipo === 'noite') {
      for (let i = 0; i < 420; i++) { const t = r(), a = t * W * 1.3 - 120, b = H * .62 - t * H * .5 + (r() + r() + r() - 1.5) * 210; halo(a, b, 40 + r() * 130, r() < .5 ? hor : luz, .022); }
      for (let i = 0; i < 1500; i++) { const a = r() * W, b = r() * yh, k = r() ** 6; x.fillStyle = `rgba(255,255,255,${.25 + r() * .7})`; x.beginPath(); x.arc(a, b, .7 + k * 3, 0, 7); x.fill(); if (k > .5) halo(a, b, 20, luz, .35); }
      halo(sx, sy, 380, luz, .3); x.fillStyle = luz; x.beginPath(); x.arc(sx, sy, 58, 0, 7); x.fill();
      x.fillStyle = rgba(hor, .16); for (const [a, b, q] of [[-18, -12, 14], [16, 14, 19], [10, -24, 9], [-22, 22, 8]]) { x.beginPath(); x.arc(sx + a, sy + b, q, 0, 7); x.fill(); }
    } else {
      halo(sx, sy, 1000, luz, .55); halo(sx, sy, 380, luz, .75);
      x.fillStyle = rgba(luz, .97); x.beginPath(); x.arc(sx, sy, 62, 0, 7); x.fill();
      // nuvens em camadas, acesas por baixo
      for (let n = 0; n < 9; n++) { const cy = yh * (.12 + .8 * r()), cx = r() * W, L = 220 + r() * 420, p = cy / yh; for (let i = 0; i < 46; i++) { const u = r() * 2 - 1, R = (28 + r() * 62) * (1 - Math.abs(u) * .55); x.save(); x.translate(cx + u * L, cy + (r() - .5) * 26); x.scale(2.2, .42); halo(0, 10, R, luz, .1 + p * .09); halo(0, -14, R, mix(meio, topo, .35), .13); x.restore(); } }
    }
    const serra = (y, amp, rug, semi) => { const f = [], q = rng(semi); for (let i = 0; i < 9; i++) f.push([(.7 + q() * .7) * 2 ** i * .0016, q() * 7, .56 ** i]); return a => { let v = 0; f.forEach(([w, p, k], i) => { const s = Math.sin(a * w + p); v += (i < 4 ? 1 - Math.abs(s) * 1.7 : s * rug) * k; }); return y - v * amp; }; };
    const encher = (fn, c1, c2, h) => { x.beginPath(); x.moveTo(0, H); let m = H; for (let a = 0; a <= W; a += 3) { const y = fn(a); m = Math.min(m, y); x.lineTo(a, y); } x.lineTo(W, H); x.closePath(); x.fillStyle = g(0, m, 0, m + h, [[0, c1], [1, c2]]); x.fill(); };
    const pinheiro = (a, b, h, c) => { x.fillStyle = c; x.fillRect(a - h * .012, b - h * .2, h * .024, h * .24); const n = 11; x.beginPath(); x.moveTo(a, b - h); for (let i = 1; i <= n; i++) { const t = i / n, w = h * .2 * t ** .85 * (.82 + r() * .3); x.lineTo(a + w, b - h + h * .9 * t + h * .015); x.lineTo(a + w * .42, b - h + h * .9 * t - h * .012); } for (let i = n; i >= 1; i--) { const t = i / n, w = h * .2 * t ** .85 * (.82 + r() * .3); x.lineTo(a - w * .42, b - h + h * .9 * t - h * .012); x.lineTo(a - w, b - h + h * .9 * t + h * .015); } x.closePath(); x.fill(); };
    const nevoa = (y, h, c, a) => { x.fillStyle = g(0, y - h, 0, y + h, [[0, rgba(c, 0)], [.5, rgba(c, a)], [1, rgba(c, 0)]]); x.fillRect(0, y - h, W, h * 2); };
    const aves = () => { x.strokeStyle = rgba(perto, .75); x.lineCap = 'round'; const a = W * (.2 + r() * .5), b = yh - 210 - r() * 90; for (let i = 0; i < 7; i++) { const s = 9 + r() * 13, u = a + (i - 3) * 44 + r() * 26, v = b + Math.abs(i - 3) * 20 + r() * 16; x.lineWidth = s * .16; x.beginPath(); x.moveTo(u - s, v - s * .35); x.quadraticCurveTo(u - s * .4, v - s * .5, u, v); x.quadraticCurveTo(u + s * .4, v - s * .5, u + s, v - s * .3); x.stroke(); } };

    if (tipo === 'montanhas' || tipo === 'noite') {
      const N = 6; for (let i = 0; i < N; i++) { const t = i / (N - 1), y = yh - 20 + t * t * 620, c = mix(mix(longe, hor, .35), perto, t ** .75); encher(serra(y, 150 - t * 60, .5, semente * 31 + i), c, mix(c, i < N - 1 ? hor : perto, i < N - 1 ? .38 : .6), 420); if (i < N - 1) nevoa(y + 190, 130, tipo === 'noite' ? longe : hor, .24); }
      const f = serra(yh + 640, 40, .3, semente + 5); for (let i = 0; i < 46; i++) { const a = r() * W; pinheiro(a, f(a) + 40, 130 + r() * 190, mix(perto, longe, r() * .12)); }
      if (tipo === 'montanhas') aves();
    } else if (tipo === 'mar') {
      encher(serra(yh - 4, 34, .3, semente), mix(longe, hor, .35), mix(longe, hor, .5), 80);
      x.fillStyle = g(0, yh, 0, H, [[0, mix(hor, meio, .35)], [.25, mix(meio, longe, .6)], [1, perto]]); x.fillRect(0, yh, W, H - yh);
      for (let i = 0; i < 1500; i++) { const t = r() ** 1.5, y = yh + t * (H - yh), w = 12 + t * 170 * r(), a = r() * W; x.fillStyle = rgba(r() < .55 ? perto : mix(hor, luz, .3), .05 + r() * .1); x.beginPath(); x.ellipse(a, y, w, 1 + t * 5, 0, 0, 7); x.fill(); }
      for (let i = 0; i < 620; i++) { const t = r() ** 1.25, y = yh + t * (H - yh) * .92, a = sx + (r() + r() - 1) * (50 + t * 250); x.fillStyle = rgba(luz, (.6 - t * .45) * r()); x.beginPath(); x.ellipse(a, y, 8 + r() * (22 + t * 50), 1 + t * 3.6, 0, 0, 7); x.fill(); }
      halo(sx, yh, 420, luz, .4);
      const bx = sx < W / 2 ? W * .72 : W * .26, by = yh + 150; x.fillStyle = perto; x.beginPath(); x.moveTo(bx - 74, by - 16); x.quadraticCurveTo(bx, by + 34, bx + 82, by - 22); x.quadraticCurveTo(bx, by - 6, bx - 74, by - 16); x.fill(); x.fillRect(bx - 3, by - 190, 6, 185); x.fillStyle = mix(perto, longe, .35); x.beginPath(); x.moveTo(bx + 6, by - 186); x.quadraticCurveTo(bx + 96, by - 95, bx + 74, by - 28); x.lineTo(bx + 6, by - 26); x.fill(); x.fillStyle = rgba(perto, .3); x.beginPath(); x.ellipse(bx, by + 34, 88, 12, 0, 0, 7); x.fill(); aves();
    } else if (tipo === 'deserto') {
      for (let i = 0; i < 6; i++) { const t = i / 5, q = rng(semente * 17 + i), y = yh + 10 + t * t * 700, A = 40 + t * 120, w = .0052 - t * .0026, p = q() * 7, c = mix(mix(longe, hor, .4), perto, t * .85), fn = a => y - Math.sin(a * w + p) * A - Math.sin(a * w * 2.3 + p * 2) * A * .22; encher(fn, mix(c, luz, .22), c, 420);
        const k = Math.PI * 2 / w; for (let n = -1; n < 5; n++) { const cx = (Math.PI / 2 - p) / w + n * k; if (cx < -k || cx > W + k) continue; const cy = fn(cx), d = sx < cx ? 1 : -1; x.fillStyle = g(cx, cy, cx + d * k * .5, cy + A * 2, [[0, rgba(perto, .5)], [1, rgba(perto, 0)]]); x.beginPath(); x.moveTo(cx, cy); for (let s = 0; s <= 50; s++) { const a = cx + d * k * .5 * s / 50; x.lineTo(a, fn(a)); } x.quadraticCurveTo(cx + d * k * .12, cy + A * 1.7, cx - d * k * .03, cy + A * 2.6); x.quadraticCurveTo(cx + d * k * .05, cy + A, cx, cy); x.fill(); }
        nevoa(y + 120, 90, hor, .14 * (1 - t)); } aves();
    } else if (tipo === 'trigo') {
      for (let i = 0; i < 4; i++) { const t = i / 3; encher(serra(yh + t * 90, 46 - t * 24, .12, semente * 3 + i), mix(mix(longe, hor, .5), longe, t), mix(longe, hor, .3), 200); nevoa(yh + 40 + t * 90, 50, hor, .3); }
      const ax = sx < W / 2 ? W * .78 : W * .2, ay = yh + 70; x.fillStyle = mix(perto, '#1a1a14', .45); x.fillRect(ax - 8, ay - 90, 16, 110); for (let i = 0; i < 170; i++) { const a = r() * 7, q = Math.sqrt(r()); x.beginPath(); x.arc(ax + Math.cos(a) * q * 98, ay - 160 + Math.sin(a) * q * 76, 10 + r() * 16, 0, 7); x.fill(); }
      x.fillStyle = g(0, yh + 70, 0, H, [[0, mix(hor, longe, .4)], [.4, longe], [1, perto]]); x.fillRect(0, yh + 78, W, H);
      const L = []; for (let i = 0; i < 2600; i++) L.push(r() ** .8); L.sort((a, b) => a - b);
      for (const t of L) { const b = yh + 100 + t * (H - yh), h = 26 + t * 210, a = r() * W * 1.1 - 50, v = (r() * .3 + .12) * h * .5, c = mix(mix(hor, longe, r()), perto, t * .55 * r() + t * .18); x.strokeStyle = c; x.lineWidth = .8 + t * 2.6; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a, b - h * .7, a + v, b - h); x.stroke(); x.fillStyle = mix(c, luz, .35 * (1 - t * .5)); for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(a + v * (1 + k * .06) + (k % 2 ? 1 : -1) * t * 3, b - h - k * h * .035, 1 + t * 3.6, 2 + t * 8, .4, 0, 7); x.fill(); } }
      aves();
    } else {
      for (let i = 0; i < 6; i++) { const t = i / 5, c = mix(mix(longe, hor, .55 - t * .4), perto, t ** .9), b = yh + 60 + t * 560, n = 34 - i * 4; for (let k = 0; k < n; k++) { const lado = Math.abs((k + r()) / n - .5) * 2, a = (k + r()) / n * W; const h = (190 + t * 620) * (.55 + r() * .3 + (t > .6 ? lado * .3 : .1)) * (t > .75 && lado < .55 ? .3 : 1); pinheiro(a, b + 60 + h * .16, h, c); } encher(serra(b + 40, 26, .3, semente * 5 + i), c, mix(c, i < 5 ? hor : perto, .16), 300); if (i < 5) nevoa(b + 20, 170, hor, .34 - t * .16); }
      x.save(); x.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const a = -.55 + i * .14 + r() * .06; x.save(); x.translate(sx, sy - 40); x.rotate(a); x.fillStyle = g(0, 0, 0, 1250, [[0, rgba(luz, .2)], [1, rgba(luz, 0)]]); x.beginPath(); x.moveTo(-8, 0); x.lineTo(8, 0); x.lineTo(60 + r() * 60, 1250); x.lineTo(-50, 1250); x.fill(); x.restore(); } x.restore();
    }
    return { W, H, x, topo };
  }
  async function versiculo(cv, texto, ref, semente) {
    const { W, H, x, topo } = pintar(cv, semente);
    try { await Promise.all([document.fonts.load('600 60px Lora'), document.fonts.load('500 40px Figtree')]); } catch { }
    const yc = H * .37, q = x.createRadialGradient(W / 2, yc - 60, 40, W / 2, yc - 60, 620); q.addColorStop(0, rgba(topo, .5)); q.addColorStop(1, rgba(topo, 0)); x.fillStyle = q; x.fillRect(0, 0, W, H);
    let f = 84, ls; do { x.font = `600 ${f}px Lora, Georgia, serif`; ls = []; let l = ''; for (const p of texto.split(' ')) { const n = l ? l + ' ' + p : p; if (x.measureText(n).width > W - 210 && l) { ls.push(l); l = p; } else l = n; } ls.push(l); f -= 3; } while (ls.length * f * 1.36 > 690 && f > 40);
    const a = (f + 3) * 1.34, y0 = yc - (ls.length - 1) * a / 2 - 40; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = rgba(topo, .75); x.shadowBlur = 26; x.shadowOffsetY = 3;
    ls.forEach((l, i) => x.fillText(l, W / 2, y0 + i * a));
    x.font = '500 40px Figtree, sans-serif'; x.fillText(ref, W / 2, y0 + ls.length * a + 34); x.shadowColor = 'transparent';
  }
  return { versiculo };
})();
