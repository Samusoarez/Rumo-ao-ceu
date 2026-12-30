// Miniaturas 3D: cada personagem é montado com formas simples do three.js
const FIG = (() => {
  const T = THREE, PI = Math.PI; T.ColorManagement.legacyMode = false;
  const mat = (c, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .35, clearcoatRoughness: .4, side: T.DoubleSide, ...o });
  const ouro = () => mat('#f2b632', { metalness: .75, roughness: .28 });
  const add = (g, geo, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
    const o = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m);
    o.position.set(...p); o.rotation.set(...r); o.scale.set(...(typeof s === 'number' ? [s, s, s] : s));
    o.castShadow = o.receiveShadow = true; g.add(o); return o;
  };
  const S = (r, tl = PI) => new T.SphereGeometry(r, 40, 28, 0, PI * 2, 0, tl);
  const C = (a, b, h, n = 32) => new T.CylinderGeometry(a, b, h, n);
  const V = a => new T.Vector3(...a);
  const tubo = (g, a, b, r1, r2, m) => {
    const A = V(a), B = V(b), d = B.clone().sub(A), o = add(g, C(r2, r1, d.length(), 20), m);
    o.position.copy(A).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return o;
  };
  const fio = (g, pts, r, m) => add(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V)), 40, r, 10), m);
  const perfil = (k = 1, y0 = .2) => [[.66, y0], [.67, y0 + .06], [.6, .5], [.5, .85], [.45, 1.1], [.4, 1.3], [.28, 1.45], [.12, 1.5]].map(([r, y]) => new T.Vector2(r * k, y));
  const forma = (pts, d) => new T.ExtrudeGeometry(new T.Shape(pts.map(p => new T.Vector2(...p))), { depth: d, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 3 });

  // corpo comum: túnica, manto, faixa, braços, cabeça
  function pessoa(g, o) {
    const pele = o.pele || '#c98a5b';
    add(g, new T.LatheGeometry(perfil(), 48), o.tunica);
    add(g, new T.TorusGeometry(.665, .03, 10, 48), o.barra || o.manto || o.faixa, [0, .26, 0], [PI / 2, 0, 0]);
    if (o.manto) add(g, new T.LatheGeometry(perfil(1.09, .24), 48, .62, PI * 2 - 1.24), o.manto);
    add(g, new T.TorusGeometry(.475, .05, 12, 48), o.faixa, [0, 1, 0], [PI / 2, 0, 0], [1, 1, 1.3]);
    for (const s of [-1, 1]) {
      const m = s < 0 ? o.maoE || [-.5, .95, .42] : o.maoD || [.5, .95, .42], om = [s * .34, 1.33, 0];
      add(g, S(.17), o.manto || o.tunica, om);
      tubo(g, om, m, .165, .15, o.manto || o.tunica); add(g, S(.115), pele, m);
      add(g, S(.13), '#6b4226', [s * .22, .22, .52], [0, 0, 0], [1, .6, 1.4]);
    }
    const h = new T.Group(); h.position.y = 1.98; g.add(h);
    add(h, S(.56), pele, [0, 0, 0], [0, 0, 0], [1, .94, .95]);
    for (const s of [-1, 1]) {
      add(h, S(.075), mat('#24150f', { roughness: .15, clearcoat: 1 }), [s * .2, -.01, .49], [0, 0, 0], [.85, 1.25, .6]);
      add(h, S(.022), mat('#fff', { emissive: '#fff', emissiveIntensity: .6 }), [s * .2 + .025, .035, .535]);
      add(h, S(.075), mat(o.bochecha || '#dd8a68'), [s * .33, -.16, .4], [0, s * .6, 0], [1, .65, .3]);
      if (!o.pano) add(h, S(.1), pele, [s * .55, -.03, 0], [0, 0, 0], [.6, 1, .8]);
      add(h, new T.TorusGeometry(.085, .02, 8, 16, PI * .7), o.pelo, [s * .2, .11, .495], [-.15, s * .25, PI * .15], [1, .7, 1]);
    }
    add(h, S(.06), pele, [0, -.09, .54]);
    if (!o.barba) add(h, new T.TorusGeometry(.1, .018, 8, 20, PI * .8), '#8a3f2f', [0, -.17, .49], [.2, 0, PI * 1.1]);
    if (o.barba) {
      const L = o.barba;
      add(h, S(.36), o.pelo, [0, -.3 - L * .22, .2], [.12, 0, 0], [1.15, .6 + L, .82]);
      for (const s of [-1, 1]) {
        add(h, S(.12), o.pelo, [s * .1, -.17, .49], [0, 0, s * -.35], [1.25, .5, .6]);
        add(h, S(.15), o.pelo, [s * .43, -.16, .14], [0, 0, 0], [.75, 1.5, 1]);
      }
      add(h, S(.05), '#b0604a', [0, -.235, .515], [0, 0, 0], [1.3, .5, .7]);
    }
    if (o.cabelo !== false) add(h, S(.6, 1.5), o.pelo, [0, .02, -.03], [-.5, 0, 0]);
    if (o.longo) { add(h, S(.5), o.pelo, [0, -.42, -.22], [0, 0, 0], [1.08, 1.35, .7]); }
    if (o.cachos) for (let i = 0; i < 26; i++) { const a = i * 2.4, k = i / 26, r = .56 * Math.sqrt(1 - (1 - k * .8) ** 2) + .02, y = .56 * (1 - k * .8); const z = Math.cos(a) * r; if (z > .34 && y < .34) continue; add(h, S(.15), o.pelo, [Math.sin(a) * r, y + .04, z - .04]); }
    if (o.pano) {
      add(h, S(.645, 1.55), o.pano, [0, .01, -.03], [-.42, 0, 0]);
      add(h, new T.CylinderGeometry(.6, .62, .95, 40, 1, true, 1.15, PI * 2 - 2.3), o.pano, [0, -.4, -.05]);
      if (o.fita) add(h, new T.TorusGeometry(.625, .04, 10, 48), o.fita, [0, .22, -.04], [PI / 2 - .25, 0, 0]);
    }
    return h;
  }
  const cajado = (g, x, z, h = 2.5) => fio(g, [[x, .2, z], [x, h * .5, z], [x, h - .25, z], [x + .06, h, z], [x + .22, h + .02, z], [x + .26, h - .16, z]], .045, '#7a4a25');
  const coroa = (g, y, r, m = ouro()) => {
    add(g, new T.CylinderGeometry(r * 1.06, r, .16, 40, 1, true), m, [0, y, 0]);
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; add(g, new T.ConeGeometry(.075, .2, 12), m, [Math.sin(a) * r * 1.05, y + .16, Math.cos(a) * r * 1.05]); add(g, S(.035), i % 2 ? '#d8345f' : '#2f8fe0', [Math.sin(a) * r * 1.06, y, Math.cos(a) * r * 1.06]); }
  };
  const ovelha = (g, x, z, k) => {
    const o = new T.Group(); o.position.set(x, .2, z); o.scale.setScalar(k); o.rotation.y = .5; g.add(o);
    for (let i = 0; i < 22; i++) { const a = i * 2.4, t = 1 - 2 * (i + .5) / 22, r = Math.sqrt(1 - t * t); add(o, S(.17), '#fff7ea', [Math.sin(a) * r * .24, .48 + t * .2, Math.cos(a) * r * .33]); }
    add(o, S(.27), '#fff7ea', [0, .48, 0], [0, 0, 0], [1, .85, 1.3]);
    add(o, S(.17), '#4b382f', [0, .58, .48], [0, 0, 0], [.85, 1, 1]);
    for (const s of [-1, 1]) { add(o, S(.08), '#4b382f', [s * .18, .62, .44], [0, 0, s * -.4], [1.3, .55, .6]); add(o, S(.03), '#fff', [s * .07, .62, .63]); for (const q of [-1, 1]) add(o, C(.05, .05, .26, 12), '#4b382f', [s * .13, .13, q * .2]); }
  };

  const rolo = (g, p, r, w = .5, h = .34) => { // pergaminho aberto
    const o = new T.Group(); o.position.set(...p); o.rotation.set(...r); g.add(o); add(o, new T.BoxGeometry(w, h, .02), '#f7e8c4');
    for (const s of [-1, 1]) { add(o, C(.045, .045, h + .04, 18), '#efd9a6', [s * w / 2, 0, 0]); add(o, C(.02, .02, h + .2, 12), '#8c5328', [s * w / 2, 0, 0]); }
    for (let i = 0; i < 5; i++) add(o, new T.BoxGeometry(w * (i % 2 ? .5 : .66), .014, .01), '#8a6b45', [0, h * .32 - i * h * .16, .014]);
  };
  const estrela = (g, p, k) => add(g, forma(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? .07 : .16, a = i / 10 * PI * 2; return [Math.sin(a) * r, Math.cos(a) * r]; }), .04), ouro(), p, [0, 0, 0], k);
  const chama = (g, p, k = 1) => { add(g, S(.1), '#f0672a', [p[0], p[1], p[2]], [0, 0, 0], [k, 1.75 * k, k]); add(g, S(.07), mat('#ffc53a', { emissive: '#ffb020', emissiveIntensity: .5 }), [p[0], p[1] - .02 * k, p[2] + .045 * k], [0, 0, 0], [k, 1.5 * k, k]); };

  const P = {
    gideao(g) {
      pessoa(g, { tunica: '#e9d3a2', manto: '#4a7a4f', faixa: '#6b3d1f', pelo: '#2a1810', maoE: [-.52, 1.02, .52], maoD: [.64, 1.3, .44] });
      tubo(g, [.66, 1.05, .52], [.68, 1.72, .5], .035, .055, '#7a4a25'); add(g, C(.085, .06, .14, 18), '#4a2c16', [.68, 1.74, .5]); chama(g, [.68, 1.93, .5], 1.15);
      const v = new T.LatheGeometry([[0, 0], [.13, 0], [.23, .12], [.25, .26], [.19, .4], [.11, .47], [.11, .52], [.16, .57]].map(a => new T.Vector2(...a)), 36);
      add(g, v, '#c4703c', [-.6, .72, .66]); add(g, new T.TorusGeometry(.245, .016, 8, 36), '#f0c890', [-.6, .97, .66], [PI / 2, 0, 0]); for (const s of [-1, 1]) add(g, new T.TorusGeometry(.075, .022, 8, 18), '#a8562a', [-.6 + s * .2, 1.13, .66]);
    },
    lidia(g) {
      const h = pessoa(g, { tunica: '#f6e6f2', manto: '#7a2f9e', faixa: '#f2b632', barra: '#f2b632', pelo: '#3a2018', pano: '#b98ad0', fita: '#f2b632', longo: 1, bochecha: '#e58a84', maoE: [-.4, .84, .56], maoD: [.4, .84, .56] });
      for (const s of [-1, 1]) add(h, S(.045), ouro(), [s * .5, -.26, .2]);
      for (const [x, y, z, c] of [[0, .82, .78, '#8e2fb0'], [0, 1.03, .74, '#c2478f'], [0, .84, .99, '#5b3fb5']]) { add(g, C(.115, .115, .84, 28), c, [x, y, z], [0, 0, PI / 2]); for (const s of [-1, 1]) { add(g, new T.TorusGeometry(.07, .014, 8, 24), '#f7e3f5', [x + s * .421, y, z], [0, PI / 2, 0]); add(g, S(.025), '#f7e3f5', [x + s * .42, y, z]); } add(g, new T.TorusGeometry(.118, .016, 8, 28), ouro(), [x + .2, y, z], [0, PI / 2, 0]); }
    },
    salomao(g) {
      const h = pessoa(g, { tunica: '#27468f', manto: '#8c1f3f', faixa: '#f2b632', barra: '#f2b632', pelo: '#2e1c14', barba: .3, maoE: [-.36, .98, .58], maoD: [.66, 1.12, .44] });
      coroa(h, .45, .45); rolo(g, [-.2, 1.0, .74], [-.25, -.1, .05], .46, .34);
      const o = ouro(); tubo(g, [.7, .4, .5], [.68, 1.85, .52], .032, .032, o); add(g, S(.1), o, [.68, 1.93, .52]); add(g, new T.OctahedronGeometry(.085), '#2fb0a0', [.68, 2.09, .52]);
      add(g, new T.TorusGeometry(.3, .035, 10, 36), o, [0, 1.36, .1], [PI / 2 + .4, 0, 0]);
    },
    jo(g) {
      const q = new T.Group(); q.position.set(-.22, 0, -.08); g.add(q);
      pessoa(q, { tunica: '#a89a86', manto: '#6f6456', faixa: '#51443a', pelo: '#b9b2a8', barba: .6, longo: 1, maoE: [-.3, 1.12, .56], maoD: [.52, 1.02, .46] });
      add(q, new T.BoxGeometry(.2, .2, .03), '#8f6f52', [.12, .62, .56], [-.2, .1, .1]);
      const a = new T.Group(); a.position.set(.62, .2, .5); g.add(a);
      add(a, C(.21, .29, .42, 28), '#7a5230', [0, .2, 0]); add(a, C(.2, .2, .02, 28), '#d9ad74', [0, .42, 0]); for (const r of [.06, .12]) add(a, new T.TorusGeometry(r, .008, 6, 28), '#a87b48', [0, .432, 0], [PI / 2, 0, 0]);
      for (const t of [0, 2, 4]) add(a, S(.1), '#7a5230', [Math.sin(t) * .28, .03, Math.cos(t) * .28], [0, 0, 0], [1.2, .6, 1.2]);
      fio(a, [[.03, .42, .02], [.05, .62, .04], [0, .82, .05], [.03, .98, .05]], .022, '#5f9a3c');
      for (const [x, y, r] of [[.13, .66, -.6], [-.1, .76, .7], [.12, .88, -.7], [-.05, 1.0, .5], [.08, 1.06, -.3]]) add(a, S(.1), '#74b843', [x, y, .06], [0, 0, r], [1.25, .55, .35]);
    },
    sansao(g) {
      pessoa(g, { tunica: '#e8c68a', manto: '#b5542b', faixa: '#5a2f18', pelo: '#3a2014', barba: .18, longo: 1, maoE: [-.76, 1.3, .3], maoD: [.76, 1.3, .3] });
      for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) for (let k = 0; k < 6; k++) add(g, S(.085 - k * .005), k % 2 ? '#4a2a1a' : '#3a2014', [s * (.4 + i * .06), 1.68 - k * .115, .16 - i * .15]);
        const c = new T.Group(); c.position.set(s * .86, .2, .1); g.add(c); const m = '#e9e2d2';
        add(c, C(.21, .24, .12, 28), m, [0, .06, 0]); add(c, C(.155, .165, .95, 14), m, [0, .58, 0]); for (let i = 0; i < 10; i++) add(c, C(.02, .02, .93, 8), '#d3c9b4', [Math.sin(i * .628) * .158, .58, Math.cos(i * .628) * .158]);
        add(c, C(.155, .155, .5, 14), m, [s * .08, 1.32, 0], [0, 0, s * -.24]); add(c, new T.BoxGeometry(.44, .11, .4), m, [s * .15, 1.6, 0], [0, 0, s * -.24]); add(c, new T.DodecahedronGeometry(.09), m, [s * -.2, .06, .3]); add(c, new T.DodecahedronGeometry(.06), m, [s * .08, .04, .34]); }
    },
    elias(g) {
      pessoa(g, { tunica: '#cbb08a', manto: '#7a5a3c', faixa: '#3f2b1c', pelo: '#5a5048', barba: .5, longo: 1, maoE: [-.7, 1.32, .36], maoD: [.5, 1.0, .46] });
      const c = new T.Group(); c.position.set(-.76, 1.56, .38); c.rotation.y = .4; g.add(c); const pr = '#2b2f3d';
      add(c, S(.15), pr, [0, 0, 0], [0, 0, .3], [1.4, .9, .85]); add(c, S(.1), pr, [.17, .14, 0]); add(c, new T.ConeGeometry(.04, .13, 14), '#e0a030', [.3, .13, 0], [0, 0, -PI / 2]); add(c, S(.02), '#fff', [.21, .17, .08]); add(c, S(.14), '#3d4356', [-.05, .03, .1], [.2, 0, .3], [1.2, .5, .4]); add(c, new T.ConeGeometry(.1, .26, 14), pr, [-.26, -.06, 0], [0, 0, PI / 2 + .3], [1, 1, .4]); add(c, S(.055), '#d98f3e', [.37, .1, .02], [0, 0, 0], [1.3, .7, 1]);
      const a = new T.Group(); a.position.set(.58, .2, .56); g.add(a);
      for (let y = 0; y < 2; y++) for (let i = 0; i < 7; i++) { const t = i / 7 * PI * 2 + y * .45; add(a, new T.DodecahedronGeometry(.115), i % 2 ? '#a9a59c' : '#8f8b84', [Math.sin(t) * .22, .1 + y * .17, Math.cos(t) * .22], [i, y, i], [1.15, .85, 1]); }
      add(a, C(.24, .24, .32, 20), '#77736c', [0, .17, 0]); for (const r of [0, 1.05, 2.1]) add(a, C(.03, .03, .42, 10), '#6b3d1b', [0, .37, 0], [PI / 2, 0, r]); chama(a, [0, .58, 0], 1.7); chama(a, [-.13, .5, .05], 1); chama(a, [.13, .5, .04], 1.1);
    },
    paulo(g) {
      const h = pessoa(g, { tunica: '#f1e6cf', manto: '#36599a', faixa: '#a5402f', pelo: '#4a3426', barba: .42, cabelo: false, maoE: [-.34, .98, .58], maoD: [.6, 1.22, .5] });
      for (let i = 0; i < 13; i++) { const a = 1.25 + i / 12 * (PI * 2 - 2.5); add(h, S(.12), '#4a3426', [Math.sin(a) * .5, .1, Math.cos(a) * .48]); add(h, S(.11), '#4a3426', [Math.sin(a) * .5, -.06, Math.cos(a) * .48]); }
      rolo(g, [-.2, 1.0, .76], [-.3, -.05, .04], .58, .4);
      const p = new T.Group(); p.position.set(.6, 1.36, .58); p.rotation.set(0, 0, -.35); g.add(p); tubo(p, [0, -.26, 0], [0, .42, 0], .008, .014, '#f6f1e4'); add(p, S(.13), '#ffffff', [.02, .26, 0], [0, 0, 0], [.55, 1.9, .16]); add(p, S(.1), '#a9c4ea', [-.03, .3, .012], [0, 0, 0], [.4, 1.7, .16]); add(p, new T.ConeGeometry(.013, .06, 8), '#2b2f3d', [0, -.29, 0], [PI, 0, 0]);
    },
    joaobatista(g) {
      const h = pessoa(g, { tunica: '#a8743f', manto: '#7c4f2a', faixa: '#3d2616', pelo: '#33201a', barba: .4, longo: 1, maoE: [-.6, 1.1, .5], maoD: [.7, 1.1, .4] });
      for (let i = 0; i < 60; i++) { const a = i * 2.4, y = .3 + (i / 60) * .62, r = .69 - (y - .24) * .24; if (Math.cos(a) > .45) add(g, new T.ConeGeometry(.045, .13, 7), i % 2 ? '#c08a50' : '#8f5f33', [Math.sin(a) * (r - .06), y, Math.cos(a) * (r - .06)], [PI, 0, 0]); }
      tubo(g, [.72, .2, .46], [.72, 2.5, .44], .042, .036, '#7a4a25'); tubo(g, [.5, 2.12, .45], [.94, 2.12, .45], .032, .032, '#7a4a25'); add(g, new T.TorusGeometry(.05, .02, 8, 18), '#e9d9b6', [.72, 2.12, .45]);
      const c = new T.Group(); c.position.set(-.64, 1.16, .64); c.rotation.set(-.5, 0, .25); g.add(c);
      for (let i = 0; i < 7; i++) { const a = (i - 3) * .3; add(c, S(.1), i % 2 ? '#ffe7d2' : '#f5c9ab', [Math.sin(a) * .13, .06 + Math.cos(a) * .13, 0], [0, 0, -a], [.5, 1.7, .4]); }
      for (let i = 0; i < 4; i++) add(g, S(.055), mat('#58b4ec', { roughness: .1, clearcoat: 1 }), [-.66 + (i % 2) * .05, .98 - i * .16, .78], [0, 0, 0], [.75, 1.35 - i * .1, .75]);
    },
    maria(g) {
      pessoa(g, { tunica: '#fbf4ec', manto: '#3d78c2', faixa: '#e6b8c4', barra: '#cfe0f5', pelo: '#4a2a1a', pano: '#5b95d8', fita: '#fff', longo: 1, bochecha: '#e88f86', maoE: [-.17, 1.06, .6], maoD: [.17, 1.06, .6] });
      estrela(g, [0, 1.3, .72], 1.25); estrela(g, [-.78, 1.75, .3], .75); estrela(g, [.8, 1.95, .25], .6); estrela(g, [.72, 1.3, .4], .45);
      for (const [x, z, k] of [[-.62, .62, 1], [.66, .58, .9]]) { for (const [a, b, h] of [[0, 0, .5], [.09, .05, .38], [-.1, .03, .34]]) { tubo(g, [x, .2, z], [x + a * k, .2 + h * k, z + b], .014, .012, '#5f9a3c'); for (let i = 0; i < 5; i++) add(g, S(.055), '#fffdf6', [x + a * k + Math.sin(i * 1.257) * .05, .22 + h * k, z + b + Math.cos(i * 1.257) * .05], [0, 0, 0], [.8, 1.1, .8]); add(g, S(.03), '#ffc53a', [x + a * k, .27 + h * k, z + b]); } }
    },
    madalena(g) {
      pessoa(g, { tunica: '#f6d9c8', manto: '#c2473f', faixa: '#8c5a2c', barra: '#f2b632', pelo: '#8a3d1e', longo: 1, bochecha: '#e87f70', maoE: [-.24, .9, .58], maoD: [.24, .9, .58] });
      for (const s of [-1, 1]) for (let k = 0; k < 6; k++) add(g, S(.12 - k * .008), '#8a3d1e', [s * (.47 - k * .012), 1.78 - k * .13, .12]);
      const v = new T.LatheGeometry([[0, 0], [.13, 0], [.15, .03], [.23, .16], [.23, .27], [.14, .38], [.09, .43], [.09, .5], [.13, .54]].map(a => new T.Vector2(...a)), 40); add(g, v, mat('#fbf1e2', { roughness: .25, clearcoat: .9 }), [0, .72, .74]);
      const o = ouro(); add(g, new T.TorusGeometry(.232, .016, 8, 40), o, [0, .93, .74], [PI / 2, 0, 0]); add(g, new T.TorusGeometry(.095, .018, 8, 30), o, [0, 1.17, .74], [PI / 2, 0, 0]); add(g, S(.1), o, [0, 1.27, .74], [0, 0, 0], [1, .55, 1]); add(g, S(.035), o, [0, 1.35, .74]);
    },
    rute(g) {
      pessoa(g, { tunica: '#f6dfb8', manto: '#d9583f', faixa: '#2a8c82', pelo: '#3a2116', pano: '#e8734f', fita: '#ffd98a', longo: 1, maoE: [-.2, .92, .56], maoD: [.24, 1.06, .56] });
      const w = new T.Group(); w.position.set(.06, .92, .66); w.rotation.z = -.5; g.add(w);
      for (let i = 0; i < 15; i++) { const a = i * 2.4, r = .1 * Math.sqrt(i / 15), e = r * 2.6, x = Math.sin(a), z = Math.cos(a) * .7; tubo(w, [x * r * 1.6, -.5, z * r], [x * e, .42, z * e], .013, .013, '#d9a53a'); add(w, S(.05), '#f4c04c', [x * e * 1.12, .55, z * e * 1.12], [z * .3, 0, -x * .3], [.9, 2.7, .9]); }
      add(w, new T.TorusGeometry(.12, .035, 10, 24), '#2a8c82', [0, -.02, 0], [PI / 2, 0, 0]);
    },
    abraao(g) {
      pessoa(g, { tunica: '#efe3cc', manto: '#2f5f9e', faixa: '#c98a2c', pelo: '#f4f1ea', barba: .75, pano: '#fbf3e2', fita: '#2f5f9e', maoD: [.68, 1.05, .4], maoE: [-.52, 1.3, .5] });
      cajado(g, .7, .46, 2.35);
      const e = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const r = i % 2 ? .07 : .16, a = i / 10 * PI * 2; return [Math.sin(a) * r, Math.cos(a) * r]; });
      add(g, forma(e, .04), ouro(), [-.56, 1.62, .5], [0, .1, .1]);
      add(g, forma(e, .04), ouro(), [-.86, 1.38, .4], [0, .1, .4], .55); add(g, forma(e, .04), ouro(), [-.8, 1.9, .4], [0, .1, .2], .6);
    },
    josue(g) {
      const h = pessoa(g, { tunica: '#ead9b5', manto: '#7d2436', faixa: '#6b4226', barra: '#c98a2c', pelo: '#33201a', barba: .2, maoE: [-.6, 1.0, .5], maoD: [.6, 1.3, .46] });
      const o = ouro(), br = mat('#b8763a', { metalness: .6, roughness: .35 });
      add(h, new T.TorusGeometry(.57, .045, 10, 48), o, [0, .24, -.03], [PI / 2 - .2, 0, 0]);
      const e = new T.Group(); e.position.set(-.64, .86, .62); e.rotation.set(0, -.25, 0); g.add(e);
      add(e, S(.4, 1.15), br, [0, 0, -.17], [PI / 2, 0, 0]); add(e, new T.TorusGeometry(.365, .04, 12, 48), o, [0, 0, 0]); add(e, S(.09), o, [0, 0, .22]);
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; add(e, S(.03), o, [Math.sin(a) * .27, Math.cos(a) * .27, .115]); }
      const c = [[.42, 1.5, .62], [.52, 1.4, .64], [.66, 1.36, .62], [.8, 1.43, .58], [.9, 1.58, .54], [.94, 1.78, .5], [.92, 1.98, .48]];
      for (let i = 0; i < 6; i++) { tubo(g, c[i], c[i + 1], .035 + i * .016, .051 + i * .016, i % 2 ? '#e8d3a4' : '#d9bd86'); add(g, S(.05 + i * .0165), '#e0c896', c[i + 1], [0, 0, 0], i === 5 ? .1 : 1); }
      add(g, new T.TorusGeometry(.13, .025, 10, 28), o, c[6], [PI / 2, 0, 0]);
    },
    abigail(g) {
      const h = pessoa(g, { tunica: '#f4e4ee', manto: '#2c7f79', faixa: '#e0a030', barra: '#e0a030', pelo: '#4a2a1a', pano: '#3fa59b', fita: '#ffe0a0', longo: 1, bochecha: '#e58a7a', maoE: [-.33, .84, .6], maoD: [.33, .84, .6] });
      for (const s of [-1, 1]) add(h, S(.045), ouro(), [s * .5, -.26, .2]);
      const c = new T.Group(); c.position.set(0, .66, .74); g.add(c);
      add(c, new T.CylinderGeometry(.36, .27, .26, 40, 1, true), '#b9793f', [0, .1, 0]); add(c, C(.27, .27, .03), '#8c5328', [0, -.02, 0]);
      for (const y of [.02, .1, .18]) add(c, new T.TorusGeometry(.29 + y * .32, .022, 8, 40), '#d39a58', [0, y, 0], [PI / 2, 0, 0]); add(c, new T.TorusGeometry(.36, .035, 10, 40), '#8c5328', [0, .23, 0], [PI / 2, 0, 0]);
      for (const [x, z, k] of [[-.16, -.04, 1], [.08, -.12, 1.05], [-.04, .13, .95]]) { add(c, S(.16), '#d98f3e', [x, .26, z], [0, x * 4, 0], [k * 1.15, .72, k]); add(c, S(.05), '#f6d79a', [x, .365, z], [0, 0, 0], [1.6, .4, .7]); }
      for (let i = 0; i < 13; i++) { const a = i * 2.4, r = .1 * Math.sqrt(i / 13); add(c, S(.052), i % 3 ? '#7a3f9e' : '#9455b8', [.22 + Math.sin(a) * r, .3 - i * .008, .13 + Math.cos(a) * r]); } add(c, S(.06), '#5f9a3c', [.2, .37, .08], [0, .4, .3], [1.4, .3, 1]);
    },
    jose(g) {
      const q = new T.Group(); q.position.y = .02; q.scale.setScalar(.92); g.add(q);
      pessoa(q, { tunica: '#fbeccb', manto: '#e8483f', faixa: '#7b3fa8', barra: '#f2b632', pelo: '#4a2a18', maoE: [-.7, 1.2, .42], maoD: [.7, 1.2, .42], bochecha: '#e88a70' });
      const cs = ['#e8483f', '#f59a2f', '#ffd23f', '#4fb356', '#2f8fe0', '#7b4fc0'], N = 12, tot = PI * 2 - 1.24;
      for (let i = 0; i < N; i++) add(q, new T.LatheGeometry(perfil(1.125, .24), 6, .62 + tot * i / N, tot / N), cs[i % 6]);
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const t = .22 + i * .2, A = [s * .34, 1.33, 0], B = [s * .7, 1.2, .42], P1 = k => A.map((v, j) => v + (B[j] - v) * k); tubo(q, P1(t), P1(t + .11), .178, .174, cs[(i + 1) % 6]); }
      const o = ouro(), sol = new T.Group(); sol.position.set(-.82, 1.52, .44); q.add(sol);
      add(sol, S(.13), o); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; add(sol, new T.ConeGeometry(.035, .1, 10), o, [Math.sin(a) * .2, Math.cos(a) * .2, 0], [0, 0, -a]); }
      const l = []; for (let i = 0; i <= 16; i++) { const a = -PI * .62 + i / 16 * PI * 1.24 + PI; l.push([Math.cos(a) * .18, Math.sin(a) * .18]); } for (let i = 16; i >= 0; i--) { const a = -PI * .5 + i / 16 * PI + PI; l.push([.055 + Math.cos(a) * .125, Math.sin(a) * .165]); }
      add(q, forma(l, .05), mat('#dfe8f7', { metalness: .5, roughness: .3 }), [.84, 1.52, .42], [0, 0, -.3]);
    },
    daniel(g) {
      const q = new T.Group(); q.position.set(-.3, 0, -.1); g.add(q);
      pessoa(q, { tunica: '#3f63c9', manto: '#7b3fa8', faixa: '#f2b632', barra: '#f2b632', pelo: '#2a1a12', cachos: 1, maoE: [-.42, 1.02, .45], maoD: [.62, .98, .42] });
      const l = new T.Group(); l.position.set(.56, .2, .3); l.rotation.y = -.15; l.scale.setScalar(.92); g.add(l);
      add(l, S(.36), '#eeb04e', [0, .38, -.12], [-.35, 0, 0], [.9, 1.12, .95]);
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; add(l, S(.15), i % 2 ? '#a8551f' : '#bd6526', [Math.sin(a) * .33, .84 + Math.cos(a) * .32, .02], [0, 0, 0], [1, 1, .9]); }
      add(l, S(.34), '#f4bd5e', [0, .84, .12]); add(l, S(.15), '#ffe3ae', [0, .74, .4], [0, 0, 0], [1.25, .85, .8]); add(l, S(.05), '#4a2415', [0, .82, .52], [0, 0, 0], [1.4, .9, .7]);
      for (const s of [-1, 1]) { add(l, S(.045), '#24150f', [s * .13, .91, .42]); add(l, S(.1), '#f4bd5e', [s * .25, 1.13, .1]); add(l, C(.09, .1, .42, 20), '#f4bd5e', [s * .16, .22, .2]); add(l, S(.12), '#ffd48a', [s * .16, .07, .28], [0, 0, 0], [1, .65, 1.3]); }
      fio(l, [[.2, .15, -.4], [.5, .2, -.4], [.6, .5, -.3]], .04, '#eeb04e'); add(l, S(.09), '#a8551f', [.6, .55, -.3]);
    },
    jonas(g) {
      const w = new T.Group(); w.position.set(0, .2, 0); g.add(w);
      add(w, S(.8), '#2f78b8', [0, .5, .05], [0, 0, 0], [1.05, .72, 1.2]);
      add(w, S(.78), '#e4f3f8', [0, .36, .16], [0, 0, 0], [1, .55, 1.17]);
      for (const s of [-1, 1]) { add(w, S(.09), '#12202e', [s * .52, .56, .76]); add(w, S(.028), '#fff', [s * .53, .6, .84]); add(w, S(.3), '#26669f', [s * .92, .3, .1], [0, s * .3, s * -.5], [1.2, .28, .7]); add(w, S(.26), '#2f78b8', [s * .24, 1.0, -1.0], [.5, s * -.5, s * .4], [1.3, .3, .75]); }
      tubo(w, [0, .55, -.6], [0, .98, -.98], .34, .1, '#2f78b8');
      fio(w, [[-.4, .36, .98], [0, .3, 1.09], [.4, .36, .98]], .018, '#1f4f7c');
      const q = new T.Group(); q.position.set(0, .87, -.05); q.scale.setScalar(.72); g.add(q);
      pessoa(q, { tunica: '#e9d9b6', manto: '#e2883b', faixa: '#8c4a24', pelo: '#5a3320', barba: .12, maoE: [-.72, 1.75, .15], maoD: [.72, 1.75, .15] });
    },
    davi(g) {
      const h = pessoa(g, { tunica: '#f3e6c8', manto: '#b8324a', faixa: '#f2b632', barra: '#f2b632', pelo: '#a0522a', cachos: 1, maoE: [-.12, .9, .58], maoD: [.6, 1.1, .5] });
      coroa(h, .47, .4);
      const k = new T.Group(); k.position.set(.26, .72, .66); k.rotation.y = -.2; g.add(k); const o = ouro();
      fio(k, [[-.3, 0, 0], [-.32, .5, 0], [-.22, .84, 0], [0, .8, 0], [.18, .7, 0], [.34, .8, 0]], .045, o); fio(k, [[-.3, 0, 0], [-.05, .08, 0], [.2, .38, 0], [.34, .8, 0]], .06, o);
      for (let i = 0; i < 6; i++) { const t = i / 6, x = -.22 + t * .46; tubo(k, [x, .02 + t * t * .55, 0], [x, .8 - Math.sin(t * PI) * .06, 0], .008, .008, '#fff6dc'); }
      ovelha(g, -.68, .42, .78);
    },
    pedro(g) {
      pessoa(g, { tunica: '#2e8a8a', manto: '#e6c98f', faixa: '#7a4a25', pelo: '#6e6259', barba: .3, maoE: [-.6, 1.12, .48], maoD: [.6, 1.15, .48] });
      const f = new T.Group(); f.position.set(-.64, .86, .62); f.rotation.z = -PI / 2 + .15; f.scale.setScalar(1.15); g.add(f);
      add(f, S(.2), '#7fb7cf', [0, 0, 0], [0, 0, 0], [1.5, .85, .5]); add(f, new T.ConeGeometry(.16, .24, 20), '#5b9ab8', [-.36, 0, 0], [0, 0, -PI / 2], [1, 1, .4]); add(f, S(.035), '#12202e', [.17, .04, .08]); add(f, new T.ConeGeometry(.08, .16, 16), '#5b9ab8', [0, .18, 0], [0, 0, .3], [1, 1, .3]);
      const c = new T.Group(); c.position.set(.62, 1.3, .6); c.rotation.z = -.2; g.add(c); const o = ouro();
      add(c, new T.TorusGeometry(.14, .04, 12, 28), o, [0, .5, 0]); add(c, C(.04, .04, .68, 16), o, [0, .06, 0]); add(c, new T.BoxGeometry(.18, .07, .06), o, [.1, -.22, 0]); add(c, new T.BoxGeometry(.14, .07, .06), o, [.08, -.08, 0]);
    },
    moises(g) {
      pessoa(g, { tunica: '#f0dfc0', manto: '#a63a2b', faixa: '#5a3a22', pelo: '#d9d4ca', barba: .55, longo: 1, maoE: [-.36, .92, .6], maoD: [.7, 1.1, .4] });
      cajado(g, .72, .46, 2.45);
      const t = new T.Group(); t.position.set(-.3, .74, .68); t.rotation.set(-.12, -.1, .06); g.add(t);
      const p = [[-.19, 0], [.19, 0], [.19, .5]]; for (let i = 1; i < 12; i++) p.push([Math.cos(i / 12 * PI) * .19, .5 + Math.sin(i / 12 * PI) * .16]); p.push([-.19, .5]);
      for (const s of [-1, 1]) { add(t, forma(p, .07), '#b9b4a8', [s * .215, 0, 0]); for (let i = 0; i < 5; i++) add(t, new T.BoxGeometry(i % 2 ? .2 : .26, .022, .02), '#6d685e', [s * .215, .1 + i * .1, .1]); }
    },
    ester(g) {
      const h = pessoa(g, { tunica: '#8a3fa0', manto: '#f3c1d4', faixa: '#f2b632', barra: '#f2b632', pelo: '#2b1712', longo: 1, bochecha: '#e58a84', maoE: [-.3, .95, .56], maoD: [.62, 1.12, .46] });
      coroa(h, .46, .42);
      const o = ouro(); tubo(g, [.66, .5, .5], [.62, 1.95, .56], .035, .035, o); add(g, S(.11), '#d8345f', [.62, 2.05, .56]); add(g, new T.TorusGeometry(.1, .03, 10, 24), o, [.62, 1.94, .56], [PI / 2, 0, 0]);
      add(g, new T.TorusGeometry(.23, .035, 10, 32), o, [0, 1.42, .1], [PI / 2 + .35, 0, 0]); add(g, S(.06), '#2f8fe0', [0, 1.33, .34]);
      for (const s of [-1, 1]) add(h, S(.05), o, [s * .56, -.17, .05]);
    },
    noe(g) {
      const q = new T.Group(); q.position.set(-.28, 0, -.18); g.add(q);
      pessoa(q, { tunica: '#d8b98a', manto: '#5f8a3c', faixa: '#7a4a25', pelo: '#eee8dc', barba: .6, pano: '#b5713a', fita: '#f3dfb5', maoE: [-.66, 1.45, .42], maoD: [.5, 1, .45] });
      const d = new T.Group(); d.position.set(-.96, 1.68, .28); d.rotation.y = .5; g.add(d);
      add(d, S(.15), '#fff', [0, 0, 0], [0, 0, .2], [1.35, .9, .9]); add(d, S(.095), '#fff', [.17, .13, 0]); add(d, new T.ConeGeometry(.03, .08, 12), '#f0a030', [.28, .12, 0], [0, 0, -PI / 2]); add(d, S(.017), '#222', [.2, .16, .08]); add(d, S(.14), '#e9eef5', [-.04, .05, .1], [.3, 0, .3], [1.2, .4, .5]); add(d, new T.ConeGeometry(.1, .2, 14), '#e9eef5', [-.24, 0, 0], [0, 0, PI / 2], [1, 1, .4]); fio(d, [[.28, .1, 0], [.36, .06, .02], [.42, .08, .02]], .01, '#5f8a3c'); add(d, S(.035), '#6fae3f', [.42, .1, .02], [0, 0, .5], [1.6, .6, .6]);
      const a = new T.Group(); a.position.set(.5, .24, .48); a.rotation.y = -.25; g.add(a);
      add(a, forma([[-.5, .34], [-.36, .02], [.36, .02], [.5, .34]], .34), '#8c5328', [0, 0, -.17]); add(a, new T.BoxGeometry(1.0, .045, .46), '#b9793f', [0, .35, 0]);
      add(a, new T.BoxGeometry(.56, .22, .28), '#cf935a', [0, .47, 0]); add(a, forma([[-.36, 0], [.36, 0], [.27, .17], [-.27, .17]], .3), '#a63a2b', [0, .59, -.15]);
      for (const x of [-.16, 0, .16]) add(a, new T.BoxGeometry(.08, .1, .02), '#4a2c16', [x, .48, .15]);
      for (const y of [.13, .23]) add(a, new T.BoxGeometry(.8, .015, .02), '#6b3d1b', [0, y, .2]);
      for (const [x, k] of [[-.4, .3], [-.47, .24]]) { tubo(a, [x, .34, .05], [x - .02, .34 + k, .08], .032, .026, '#f0bb4a'); add(a, S(.05), '#f0bb4a', [x - .03, .36 + k, .1], [0, 0, 0], [.8, .8, 1.4]); }
    },
  };
  const BASE = { gideao: '#6f9a5a', lidia: '#9a5fc0', salomao: '#27468f', jo: '#8f9a78', sansao: '#c9803f', elias: '#d9693a', paulo: '#4f78b8', joaobatista: '#4aa3c9', maria: '#7fb0e6', madalena: '#d98a6a', josue: '#a5533f', abigail: '#3fa59b', jose: '#f59a2f', rute: '#d99a2b', abraao: '#2f5f9e', daniel: '#7b3fa8', jonas: '#4fb3d6', davi: '#6fa34a', pedro: '#2e8a8a', moises: '#c98a4a', ester: '#d8547f', noe: '#5f8a3c' };
  const TOPO = 2.85, pedra = '#c3ccd8';

  // pct 0..1: a cor sobe da base até a cabeça conforme os capítulos são lidos
  function montar(id, pct = 1) {
    const raiz = new T.Group(), ate = { constant: 0 };
    const base = new T.Group(); raiz.add(base);
    add(base, C(1.12, 1.2, .2, 64), BASE[id], [0, .1, 0]); add(base, new T.TorusGeometry(1.13, .035, 10, 72), ouro(), [0, .2, 0], [PI / 2, 0, 0]);
    const cor = new T.Group(); P[id](cor); raiz.add(cor);
    const baixo = new T.Plane(new T.Vector3(0, -1, 0), 0), cima = new T.Plane(new T.Vector3(0, 1, 0), 0);
    let cinza = null;
    if (pct < 1) { cinza = new T.Group(); P[id](cinza); const m = mat(pedra, { roughness: .85, clearcoat: 0 }); m.clippingPlanes = [cima]; cinza.traverse(o => { if (o.isMesh) o.material = m; }); raiz.add(cinza); }
    cor.traverse(o => { if (o.isMesh) o.material.clippingPlanes = pct < 1 ? [baixo] : null; });
    const pinta = p => { const y = .2 + p * (TOPO - .2); baixo.constant = p >= 1 ? 99 : y; cima.constant = p >= 1 ? -99 : -y; };
    pinta(pct); return { raiz, pinta };
  }
  function palco(canvas, w, h, dpr) {
    const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    r.setPixelRatio(dpr); r.setSize(w, h, false); r.localClippingEnabled = true; r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const c = new T.Scene(), cam = new T.PerspectiveCamera(26, w / h, .1, 50);
    const env = new T.Scene(); env.add(new T.Mesh(new T.SphereGeometry(10, 24, 16), new T.MeshBasicMaterial({ color: '#8397b5', side: T.BackSide })));
    for (const [x, y, z, k] of [[4, 6, 5, 2.6], [-6, 3, 3, 2], [0, 5, -7, 2]]) { const b = new T.Mesh(new T.SphereGeometry(k, 16, 12), new T.MeshBasicMaterial({ color: '#ffffff' })); b.position.set(x, y, z); env.add(b); }
    const pm = new T.PMREMGenerator(r); c.environment = pm.fromScene(env, .04).texture; pm.dispose();
    const s = new T.DirectionalLight('#fff1d6', 1.9); s.position.set(3, 6, 5); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.camera.left = s.shadow.camera.bottom = -2.5; s.shadow.camera.right = s.shadow.camera.top = 3; s.shadow.bias = -.0006; s.shadow.normalBias = .02; c.add(s);
    const k = new T.DirectionalLight('#a9d0ff', .8); k.position.set(-4, 3, -4); c.add(k);
    const mira = () => { const d = 7.6 / Math.min(1, cam.aspect * 1.05); cam.position.set(0, 2.2 + (d - 7.6) * .1, d); cam.lookAt(0, 1.38, 0); }; mira();
    return { r, c, cam, tam(w, h) { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); mira(); } };
  }
  const solta = g => g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });

  let est = null; const cache = {};
  function foto(id, pct = 1, w = 300, h = 340) {
    const k = [id, Math.round(pct * 20), w, h].join(); if (cache[k]) return cache[k];
    est = est || palco(document.createElement('canvas'), w, h, 1); est.tam(w, h);
    const f = montar(id, pct); f.raiz.rotation.y = -.22; est.c.add(f.raiz); est.r.render(est.c, est.cam);
    const u = est.r.domElement.toDataURL('image/png'); est.c.remove(f.raiz); solta(f.raiz); return cache[k] = u;
  }
  // visor giratório: arraste para rodar
  let vis = null;
  function visor(caixa, id, de, para = de) {
    para_(); const cv = document.createElement('canvas'); cv.className = 'visor'; cv.setAttribute('aria-label', 'Miniatura 3D, arraste para girar'); caixa.replaceChildren(cv);
    const w = caixa.clientWidth || 320, h = caixa.clientHeight || 360, p = palco(cv, w, h, Math.min(devicePixelRatio || 1, 2)), f = montar(id, Math.min(de, .999) < de && de >= 1 ? 1 : Math.min(de, .999)); p.c.add(f.raiz);
    let giro = -.3, vel = 0, pega = null, t0 = performance.now(), raf; const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
    cv.onpointerdown = e => { pega = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (pega === null) return; vel = (e.clientX - pega) * .012; giro += vel; pega = e.clientX; }; cv.onpointerup = cv.onpointercancel = () => pega = null;
    const passo = t => { raf = requestAnimationFrame(passo); const s = (t - t0) / 1000; if (pega === null) { giro += vel; vel *= .93; if (!calmo) giro += .004; }
      if (para > de) { const k = calmo ? 1 : Math.min(1, Math.max(0, (s - .5) / 1.6)), e = 1 - (1 - k) ** 3; f.pinta(de + (para - de) * e); }
      f.raiz.rotation.y = giro; p.r.render(p.c, p.cam); };
    raf = requestAnimationFrame(passo); vis = { fim() { cancelAnimationFrame(raf); solta(f.raiz); p.r.dispose(); p.r.forceContextLoss(); cv.remove(); } };
  }
  const para_ = () => { vis?.fim(); vis = null; };
  return { temFoto: (id, pct = 1, w = 300, h = 340) => cache[[id, Math.round(pct * 20), w, h].join()], foto, visor, parar: para_, ids: Object.keys(P), BASE };
})();
