{
const TX = {
  pt: { app: 'Rumo ao Céu', trocar: 'Trocar plano', escolha: 'Escolha seu plano', varios: 'Pode fazer mais de um. O progresso de cada um fica guardado.', status: 'Baixar', paisagem: 'Trocar paisagem', pinta: 'Leia a história de cada um na Bíblia e a figurinha é sua. Cada capítulo pinta um pedaço.', demo: 'Modo demonstração: mostra tudo conquistado, sem mexer no seu progresso', credito: 'Texto bíblico: Bíblia Livre (BLIVRE), licença Creative Commons Atribuição 3.0 Brasil, com pequenas correções de digitação.', compMini: 'Compartilhar figurinha', continuar: 'Continuar', irTrilha: 'Ir pra trilha', baixar: 'Baixar imagem', fechar: 'Fechar',
    versao: 'BLIVRE', faltaP: k => `${k === 1 ? 'Falta 1 capítulo' : `Faltam ${k} capítulos`} pra concluir o plano`, planoFeito: 'Plano concluído', historiaDe: f => `A história de ${f}`, nDe: (a, b) => `${a} de ${b}`, tipo: { h: 'História completa', c: 'Onde aparece', x: 'Onde aparece' }, rar: { comum: 'Comum', raro: 'Raro', epico: 'Épico', unico: 'Único' }, eras: { comeco: 'O começo', deserto: 'Do Egito à terra prometida', reis: 'Juízes e reis', profetas: 'Profetas e exílio', evangelhos: 'Evangelhos', igreja: 'Primeira igreja', extras: 'Figurinhas extras' }, jesusF: k => k === 1 ? 'O mais raro de todos. Falta só 1 personagem.' : `O mais raro de todos. Complete os outros ${k} personagens pra receber.`, jesusOk: 'Você completou todos. O mais valioso é seu.', avanca: (f, k) => `${f}: ${k}%`, historia: 'Ler a história', verPlanos: 'Ver personagens', lidosC: (a, b) => `${a} de ${b} capítulos lidos`, semP: 'Este capítulo não faz parte da história de nenhum personagem, mas vale estrelas.', cartaoL: (r, k) => `${r}, ${k} ${k === 1 ? 'capítulo lido' : 'capítulos lidos'}`, contLer: 'Continuar lendo', novo: 'Escolher outro plano', biblia: 'Bíblia', livrosT: 'Livros', lerB: 'Ler a Bíblia', continuaB: 'Bíblia, continuar em', escolheL: 'Escolher livro', busca: 'Buscar livro ou capítulo, ex: João 3', at: 'Antigo Testamento', nt: 'Novo Testamento', totB: k => `66 livros, 1.189 capítulos. ${k === 1 ? 'Você leu 1.' : k ? `Você leu ${k.toLocaleString('pt-BR')}.` : 'Leia na ordem que quiser.'}`, abrir: r => `Abrir ${r}`, nada: 'Nenhum livro com esse nome.', cap: k => `Capítulo ${k}`, ant: 'Anterior', prox: 'Próximo', mais10: '+10 estrelas', lidoB: 'Lido', generos: ['Lei', 'História', 'Poesia e sabedoria', 'Profetas', 'Evangelhos', 'Igreja primitiva', 'Cartas', 'Profecia'], grupos: { familia: 'Família', vida: 'Momento de vida', dor: 'Tempos difíceis', fe: 'Crescer na fé' }, abas: ['Hoje', 'Bíblia', 'Trilha', 'Planos', 'Coleção'], segure: 'Se o botão não baixar, segure o dedo na imagem e escolha salvar.', ok: 'Pronto. É só abrir o WhatsApp e postar.', falhou: 'O download não abriu aqui. Segure o dedo na imagem e escolha salvar.', segureZap: 'Ou segure o dedo na imagem pra salvar e mandar no WhatsApp.',
    seu: f => `${f} já está na sua coleção. Toque pra ver`, falta: (k, f) => `${k === 1 ? 'Falta 1 capítulo' : `Faltam ${k} capítulos`} pra ganhar ${f}`, est: ['concluído', 'próximo', 'bloqueado'], tranca: 'Leia o anterior pra abrir', conq: f => `${f} conquistado`, conta: (a, b) => `${a} de ${b} capítulos`, hojeT: 'Versículo de hoje', deT: d => `Versículo de ${d}`, hoje: 'hoje', minis: (a, b) => `${a} de ${b} figurinhas`, conq1: 'Conquistado', de: (a, b) => `${a} de ${b}`, lidos: (p, a, b) => `${p}: ${a} de ${b} capítulos lidos`, planoOk: p => `Plano concluído: ${p}`,
    carrega: 'Carregando...', erro: 'Não consegui carregar o capítulo. Verifique a internet, feche e abra de novo.', ja: 'Já concluído. Voltar', concluir: 'Concluir capítulo', ateFim: 'Leia até o fim pra concluir', ganhou: f => `Você ganhou ${f}!`, capOk: c => `${c} concluído`, naCol: t => `${t}. Já está na sua coleção.`, pintado: (f, k) => `Figurinha de ${f}: ${k}% pintada.`, estrelas: k => `+${k} estrelas`, dias: q => `${q} ${q === 1 ? 'dia' : 'dias seguidos'}`, sem: 'DSTQQSS', loc: 'pt-BR',
    aria: { nav: 'Principal', tFig: 'Ver figurinha', vDias: 'Dias anteriores', leitor: 'Leitura', lx: 'Fechar leitura', lme: 'Diminuir letra', lma: 'Aumentar letra', fest: 'Recompensa', mini: 'Figurinha', mx: 'Fechar', comp: 'Compartilhar' }, dica: ['Dias seguidos lendo', 'Estrelas'] },
  es: { app: 'Rumbo al Cielo', trocar: 'Cambiar plan', escolha: 'Elegí tu plan', varios: 'Podés hacer más de uno. El progreso de cada uno queda guardado.', status: 'Descargar', paisagem: 'Cambiar paisaje', pinta: 'Leé la historia de cada uno en la Biblia y la figurita es tuya. Cada capítulo pinta una parte.', demo: 'Modo demostración: muestra todo ganado, sin tocar tu progreso', credito: 'Texto bíblico: Reina-Valera 1909, dominio público, con ortografía actualizada.', compMini: 'Compartir figurita', continuar: 'Continuar', irTrilha: 'Ir al camino', baixar: 'Descargar imagen', fechar: 'Cerrar',
    versao: 'RV1909', faltaP: k => `${k === 1 ? 'Falta 1 capítulo' : `Faltan ${k} capítulos`} para terminar el plan`, planoFeito: 'Plan terminado', historiaDe: f => `La historia de ${f}`, nDe: (a, b) => `${a} de ${b}`, tipo: { h: 'Historia completa', c: 'Donde aparece', x: 'Donde aparece' }, rar: { comum: 'Común', raro: 'Raro', epico: 'Épico', unico: 'Único' }, eras: { comeco: 'El comienzo', deserto: 'De Egipto a la tierra prometida', reis: 'Jueces y reyes', profetas: 'Profetas y exilio', evangelhos: 'Evangelios', igreja: 'Primera iglesia', extras: 'Figuritas extra' }, jesusF: k => k === 1 ? 'El más raro de todos. Falta solo 1 personaje.' : `El más raro de todos. Completá los otros ${k} personajes para recibirlo.`, jesusOk: 'Los completaste a todos. El más valioso es tuyo.', avanca: (f, k) => `${f}: ${k}%`, historia: 'Leer la historia', verPlanos: 'Ver personajes', lidosC: (a, b) => `${a} de ${b} capítulos leídos`, semP: 'Este capítulo no es parte de la historia de ningún personaje, pero suma estrellas.', cartaoL: (r, k) => `${r}, ${k} ${k === 1 ? 'capítulo leído' : 'capítulos leídos'}`, contLer: 'Seguir leyendo', novo: 'Elegir otro plan', biblia: 'Biblia', livrosT: 'Libros', lerB: 'Leer la Biblia', continuaB: 'Biblia, seguir en', escolheL: 'Elegir libro', busca: 'Buscar libro o capítulo, ej: Juan 3', at: 'Antiguo Testamento', nt: 'Nuevo Testamento', totB: k => `66 libros, 1.189 capítulos. ${k === 1 ? 'Leíste 1.' : k ? `Leíste ${k.toLocaleString('es-AR')}.` : 'Leé en el orden que quieras.'}`, abrir: r => `Abrir ${r}`, nada: 'Ningún libro con ese nombre.', cap: k => `Capítulo ${k}`, ant: 'Anterior', prox: 'Siguiente', mais10: '+10 estrellas', lidoB: 'Leído', generos: ['Ley', 'Historia', 'Poesía y sabiduría', 'Profetas', 'Evangelios', 'Iglesia primitiva', 'Cartas', 'Profecía'], grupos: { familia: 'Familia', vida: 'Momento de la vida', dor: 'Tiempos difíciles', fe: 'Crecer en la fe' }, abas: ['Hoy', 'Biblia', 'Camino', 'Planes', 'Colección'], segure: 'Si el botón no descarga, mantené apretada la imagen y elegí guardar.', ok: 'Listo. Abrí WhatsApp y subilo.', falhou: 'La descarga no se abrió acá. Mantené apretada la imagen y elegí guardar.', segureZap: 'O mantené apretada la imagen para guardarla y mandarla por WhatsApp.',
    seu: f => `${f} ya está en tu colección. Tocá para ver`, falta: (k, f) => `${k === 1 ? 'Falta 1 capítulo' : `Faltan ${k} capítulos`} para ganar a ${f}`, est: ['terminado', 'siguiente', 'bloqueado'], tranca: 'Leé el anterior para abrirlo', conq: f => `Ganaste a ${f}`, conta: (a, b) => `${a} de ${b} capítulos`, hojeT: 'Versículo de hoy', deT: d => `Versículo del ${d}`, hoje: 'hoy', minis: (a, b) => `${a} de ${b} figuritas`, conq1: 'Ganado', de: (a, b) => `${a} de ${b}`, lidos: (p, a, b) => `${p}: ${a} de ${b} capítulos leídos`, planoOk: p => `Plan terminado: ${p}`,
    carrega: 'Cargando...', erro: 'No pude cargar el capítulo. Fijate si tenés internet, cerrá y volvé a abrir.', ja: 'Ya lo terminaste. Volver', concluir: 'Terminar capítulo', ateFim: 'Leé hasta el final para terminar', ganhou: f => `¡Ganaste a ${f}!`, capOk: c => `${c} terminado`, naCol: t => `${t}. Ya está en tu colección.`, pintado: (f, k) => `Figurita de ${f}: ${k}% pintada.`, estrelas: k => `+${k} estrellas`, dias: q => `${q} ${q === 1 ? 'día' : 'días seguidos'}`, sem: 'DLMMJVS', loc: 'es-AR',
    aria: { nav: 'Principal', tFig: 'Ver figurita', vDias: 'Días anteriores', leitor: 'Lectura', lx: 'Cerrar lectura', lme: 'Achicar letra', lma: 'Agrandar letra', fest: 'Recompensa', mini: 'Figurita', mx: 'Cerrar', comp: 'Compartir' }, dica: ['Días seguidos leyendo', 'Estrellas'] },
};
let L = /^es/i.test(navigator.language || '') ? 'es' : 'pt'; try { L = TX[localStorage.rac_lang] ? localStorage.rac_lang : L; } catch { }
let X = TX[L];
const $ = i => document.getElementById(i), ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const antes = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return d; };
// figurinha: a cor sobe da base até a cabeça conforme a leitura
const mini = (id, k, abre) => `<span class="mf ${id === 'jesus' && k < 1 && !abre ? 'sombra' : ''}" style="--c:${k >= 1 ? 0 : (97 - k * 94).toFixed(1)}%">${k < 1 ? `<img class="g" alt="" loading="lazy" src="m/${id}.webp">` : ''}${k > 0 && (abre || !(id === 'jesus' && k < 1)) ? `<img class="c" alt="" loading="lazy" src="m/${id}.webp">` : ''}</span>`;
// mostra a figurinha e, se houve avanço, anima a pintura subindo
const visor = (caixa, id, de, para = de) => { caixa.innerHTML = mini(id, para > de ? Math.min(de || .001, .999) : para, para >= 1); if (para > de) setTimeout(() => { const m = caixa.querySelector('.mf'); if (m) { m.classList.add('sobe'); m.style.setProperty('--c', para >= 1 ? '0%' : (97 - para * 94).toFixed(1) + '%'); } }, 450); };

// ---- progresso: só guarda "plano:capítulo" -> data; estrelas, sequência e figurinhas saem daí
let lido = {}, ativo = PLANOS[0].id, demo = false, fs = 19, ult = null; const B = {};
try { lido = JSON.parse(localStorage.rac_lido || '{}'); ativo = localStorage.rac_ativo || ativo; fs = +localStorage.rac_fs || fs; ult = JSON.parse(localStorage.rac_ult || 'null'); } catch { }
const plano = id => (id.startsWith('h-') && historia(gente(id.slice(2)))) || PLANOS.find(p => p.id === id) || PLANOS[0];
// textos do plano no idioma atual
PLANOS.forEach(p => ['nome', 'desc', 'figNome', 'figTxt', 'caps'].forEach(k => Object.defineProperty(p, k, { get: () => p[L][k] })));
PERSONAGENS.forEach(c => ['nome', 'txt'].forEach(k => Object.defineProperty(c, k, { get: () => c[L][k] })));
// capítulos lidos em qualquer lugar do app: planos, histórias ou leitura livre
let memoB = null, memoN = -1;
const lidosB = () => { const ks = Object.keys(lido); if (memoN === ks.length) return memoB; const s = new Set(); for (const k of ks) { const [a, b, c] = k.split(':'); if (a === 'biblia') s.add(b + ':' + c); else { const l = PLANOS.find(p => p.id === a)?.loc[b]; if (l) s.add(l.join(':')); } } memoN = ks.length; return memoB = s; };
// personagens: contam os capítulos da história; Jesus conta os outros personagens completos
const gente = id => PERSONAGENS.find(c => c.id === id), OUTROS = PERSONAGENS.filter(c => 'hc'.includes(c.tipo)), GANHAVEIS = PERSONAGENS.filter(c => c.tipo !== 'r');
const lidosC = c => { const s = lidosB(); return c.loc.filter(l => s.has(l.join(':'))).length; };
const pctC = c => demo ? 1 : c.tipo === 'r' ? OUTROS.filter(o => lidosC(o) === o.loc.length).length / OUTROS.length : lidosC(c) / c.loc.length;
const raridade = c => c.tipo === 'r' ? 'unico' : c.loc.length > 14 ? 'epico' : c.loc.length > 4 ? 'raro' : 'comum', BONUS = { comum: 50, raro: 100, epico: 200, unico: 1000 };
const historia = c => c && c.tipo !== 'r' ? { id: 'h-' + c.id, hist: c, fig: c.id, loc: c.loc, nome: X.historiaDe(c.nome), caps: c.loc.map(([b, k], i) => [nomeCap(b, k), X.nDe(i + 1, c.loc.length)]) } : null;
const chave = (p, i) => p.hist ? `biblia:${p.loc[i].join(':')}` : p.id + ':' + i, temCap = (p, i) => p.hist ? lidosB().has(p.loc[i].join(':')) : !!lido[p.id + ':' + i];
const n = p => p.caps.filter((_, i) => temCap(p, i)).length, pct = p => demo ? 1 : n(p) / p.caps.length;
const feito = (p, i) => demo || temCap(p, i), pronto = p => pct(p) === 1;
const estrelas = () => Object.keys(lido).length * 10 + PLANOS.filter(p => n(p) === p.caps.length).length * 100 + (d => { demo = false; const t = PERSONAGENS.reduce((a, c) => a + (pctC(c) === 1 ? BONUS[raridade(c)] : 0), 0); demo = d; return t; })(demo);
const sequencia = () => { const s = new Set(Object.values(lido)); let i = s.has(dia()) ? 0 : 1, q = 0; while (s.has(dia(antes(i++)))) q++; return q; };
function salvar() {
  try { localStorage.rac_lido = JSON.stringify(lido); localStorage.rac_ativo = ativo; localStorage.rac_fs = fs; if (ult) localStorage.rac_ult = JSON.stringify(ult); } catch { }
}
// celular: abre o menu de compartilhar (WhatsApp, salvar imagem); computador: baixa direto
async function baixar(url, nome, msg) {
  const blob = new Blob([Uint8Array.from(atob(url.split(',')[1]), c => c.charCodeAt(0))], { type: 'image/jpeg' }), arq = new File([blob], nome, { type: 'image/jpeg' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [arq] })) { try { await navigator.share({ files: [arq] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = nome; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 9000); msg.textContent = X.ok;
}

// ---- navegação
const ABAS = [['versiculo'], ['biblia'], ['trilha'], ['planos'], ['colecao']];
function idioma(l) {
  L = l; X = TX[l]; document.documentElement.lang = X.loc; document.title = X.app;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = X[e.dataset.t]); Object.entries(X.aria).forEach(([i, t]) => $(i).setAttribute('aria-label', t));
  document.querySelectorAll('#topo span').forEach((e, i) => e.title = X.dica[i]); $('lg').textContent = l === 'pt' ? 'ES' : 'PT'; $('lg').setAttribute('aria-label', l === 'pt' ? 'Cambiar a español' : 'Mudar para português'); $('vMsg').textContent = X.segure; $('busca').placeholder = X.busca; $('busca').setAttribute('aria-label', X.busca); $('sAT').textContent = X.at; $('sNT').textContent = X.nt;
  $('nav').onclick = e => { if (e.target.closest('#n-biblia')) { livro = null; if (aba() === 'biblia') pintar(true); } };
  $('nav').innerHTML = ABAS.map(([i], k) => `<a href="#${i}" id="n-${i}">${ico(i)}${X.abas[k]}</a>`).join('');
}
$('lg').onclick = () => { idioma(L === 'pt' ? 'es' : 'pt'); try { localStorage.rac_lang = L; } catch { } salvar(); const m = $('main'), y = m.scrollTop; pintar(); m.scrollTop = y; };
idioma(L);
const aba = () => ABAS.some(a => '#' + a[0] === location.hash) ? location.hash.slice(1) : 'versiculo';
function ir(a) { if (location.hash === '#' + a) pintar(true); else location.hash = a; }
addEventListener('hashchange', () => pintar(true));
function pintar(rolar) {
  const a = aba(); ABAS.forEach(([i]) => { $(i).hidden = i !== a; const l = $('n-' + i); i === a ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'); });
  $('nDias').textContent = sequencia(); $('nEst').textContent = estrelas();
  if (rolar) $('main').scrollTop = 0; ({ biblia, trilha, planos, versiculo, colecao })[a](rolar);
}

// ---- trilha: o primeiro capítulo embaixo, a figurinha no alto
const XS = Array.from({ length: 60 }, (_, i) => [50, 36, 30, 36, 50, 64, 70, 64][i % 8]);
function trilha(rolar) {
  const p = plano(ativo), t = n(p), N = p.caps.length, passo = 104, H = N * passo + 60, y = i => H - 70 - i * passo, vez = p.caps.findIndex((_, i) => !feito(p, i));
  $('tNome').textContent = p.nome; $('tBar').style.width = pct(p) * 100 + '%';
  const c = gente(p.fig); $('tFig').innerHTML = mini(c.id, p.hist ? pctC(c) : 1); $('tFig').onclick = () => abrirMini(c);
  $('tMsg').textContent = p.hist ? (pronto(p) ? X.seu(c.nome) : X.falta(N - t, c.nome)) : pronto(p) ? X.planoFeito : X.faltaP(N - t);
  const s = $('sub'); s.style.height = H + 'px';
  let d = `M${XS[0]} ${y(0)}`; for (let i = 1; i < N; i++) d += `C${XS[i - 1]} ${y(i - 1) - passo / 2} ${XS[i]} ${y(i) + passo / 2} ${XS[i]} ${y(i)}`; d += `C${XS[N - 1]} ${y(N - 1) - 50} 50 40 50 -10`;
  s.innerHTML = `<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--line)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>` +
    p.caps.map(([r, tx], i) => { const f = feito(p, i), v = i === vez, x = XS[i], dir = x > 49; return `<button class="no ${f ? 'ok' : v ? 'vez' : ''}" data-i="${i}" style="left:${x}%;top:${y(i)}px" aria-label="${r}, ${tx}, ${X.est[f ? 0 : v ? 1 : 2]}">${f ? ico('ok') : i + 1}</button><div class="rot" style="top:${y(i)}px;${dir ? `right:${100 - x}%;margin-right:44px;text-align:right` : `left:${x}%;margin-left:44px`}"><b>${r}</b>${tx}</div>`; }).join('');
  s.querySelectorAll('.no').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (feito(p, i) || i === vez) ler(p, i); else { const r = b.nextElementSibling; r.lastChild.textContent = X.tranca; setTimeout(() => r.isConnected && (r.lastChild.textContent = p.caps[i][1]), 1800); } });
  if (rolar) requestAnimationFrame(() => { const m = $('main'); m.scrollTop = vez < 0 ? 0 : s.offsetTop + y(vez) - m.clientHeight * .6; });
}
$('trocar').onclick = () => ir('planos');

function planos() {
  const cartao = p => `<button class="pl ${p.id === ativo ? 'on' : ''}" data-p="${p.id}">${mini(p.fig, 1)}<span><h3>${p.nome}</h3><p>${p.desc}</p><span class="barra" style="display:block"><i style="width:${pct(p) * 100}%"></i></span><small>${pronto(p) ? X.planoFeito : X.conta(n(p), p.caps.length)}</small></span></button>`;
  $('lista').innerHTML = Object.entries(X.grupos).map(([g, t]) => `<h3 class="gr">${t}</h3>` + PLANOS.filter(p => p.grupo === g).map(cartao).join('')).join('');
  $('lista').querySelectorAll('button').forEach(b => b.onclick = () => { ativo = b.dataset.p; salvar(); ir('trilha'); });
}

// ---- Bíblia livre: 66 livros
const nomeCap = (b, c) => `${b === 18 ? 'Salmo' : LIVROS[b][L]} ${c}`, GEN = [[0, 5], [5, 17], [17, 22], [22, 39], [39, 43], [43, 44], [44, 65], [65, 66]];
const limpa = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
let livro = null, nt = false, topoB = 0;
function biblia() {
  const s = lidosB(), q = limpa($('busca').value), m = q.match(/^(.*?)\s*(\d+)?$/), porCap = /[a-z]/.test(m[1]) ? m : [q, q, undefined];
  $('bLista').hidden = livro !== null; $('bCaps').hidden = livro === null; $('bTot').textContent = X.totB(s.size); $('seg').hidden = !!q; $('sAT').setAttribute('aria-pressed', !nt); $('sNT').setAttribute('aria-pressed', nt);
  if (livro !== null) {
    const l = LIVROS[livro], k = Array.from({ length: l.n }, (_, i) => s.has(livro + ':' + (i + 1))); $('bNome').textContent = l[L]; $('bLidos').textContent = X.conta(k.filter(Boolean).length, l.n);
    $('nums').innerHTML = k.map((f, i) => `<button class="${f ? 'ok' : ''}" data-c="${i + 1}" aria-label="${X.cap(i + 1)}${f ? ', ' + X.lidoB : ''}">${i + 1}</button>`).join(''); $('nums').querySelectorAll('button').forEach(b => b.onclick = () => lerLivre(livro, +b.dataset.c)); return;
  }
  const linha = i => { const k = [...s].filter(x => x.startsWith(i + ':')).length; return `<button data-l="${i}"><b>${LIVROS[i][L]}</b><small>${k ? X.de(k, LIVROS[i].n) : LIVROS[i].n}</small>${ico('vai')}</button>`; };
  if (q) {
    const nome = porCap[1], c = +porCap[2] || 0, bate = i => limpa(LIVROS[i][L]), todos = LIVROS.map((_, i) => i).filter(i => bate(i).includes(nome)).sort((a, b) => bate(b).startsWith(nome) - bate(a).startsWith(nome) || a - b), pode = c ? todos.filter(i => c <= LIVROS[i].n) : [];
    $('livros').innerHTML = todos.length ? '<div class="g" style="margin-top:4px">' + pode.slice(0, 4).map(i => `<button data-l="${i}" data-c="${c}"><b>${X.abrir(nomeCap(i, c))}</b>${ico('vai')}</button>`).join('') + todos.map(linha).join('') + '</div>' : `<p class="lead">${X.nada}</p>`;
  } else $('livros').innerHTML = GEN.map(([a, b], g) => (g > 3) === nt ? `<h3>${X.generos[g]}</h3><div class="g">${LIVROS.slice(a, b).map((_, i) => linha(a + i)).join('')}</div>` : '').join('');
  $('livros').querySelectorAll('button').forEach(b => b.onclick = () => b.dataset.c ? lerLivre(+b.dataset.l, +b.dataset.c) : abreLivro(+b.dataset.l));
}
const abreLivro = i => { topoB = $('main').scrollTop; if (LIVROS[i].n === 1) return lerLivre(i, 1); livro = i; biblia(); $('main').scrollTop = 0; };
$('volta').onclick = () => { livro = null; biblia(); $('main').scrollTop = topoB; };
$('busca').oninput = biblia; $('busca').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('busca').blur(); $('livros').querySelector('button')?.click(); } };
$('sAT').onclick = () => { nt = false; biblia(); }; $('sNT').onclick = () => { nt = true; biblia(); };

// ---- versículo do dia
let vq = 0, troca = 0, vez = 0; const feitos = {};
const numDia = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
async function versiculo() {
  const d = antes(vq), k = numDia(d), [t, r] = VERSOS[k % VERSOS.length][L], id = L + k + '_' + troca, eu = ++vez;
  $('vTit').textContent = vq ? X.deT(d.toLocaleDateString(X.loc, { day: 'numeric', month: 'long' })) : X.hojeT;
  $('vDias').innerHTML = Array.from({ length: 7 }, (_, i) => { const x = antes(i); return `<button data-d="${i}" aria-pressed="${i === vq}">${i ? x.toLocaleDateString(X.loc, { weekday: 'short' }).replace('.', '') : X.hoje}<b>${x.getDate()}</b></button>`; }).join('');
  $('vDias').querySelectorAll('button').forEach(b => b.onclick = () => { vq = +b.dataset.d; troca = 0; versiculo(); });
  const p = plano(ativo), v = p.caps.findIndex((_, i) => !feito(p, i));
  $('cont').innerHTML = `${mini(p.fig, p.hist ? pctC(p.hist) : 1)}<span><small>${v < 0 ? p.hist ? X.conq(p.hist.nome) : X.planoFeito : p.nome}</small><b>${v < 0 ? X.novo : p.caps[v][0]}</b></span>`; $('cont').onclick = () => v < 0 ? ir('planos') : ler(p, v);
  $('livre').innerHTML = `${ico('biblia')}<span><small>${ult ? X.continuaB : X.lerB}</small><b>${ult ? nomeCap(...ult) : X.escolheL}</b></span>`; $('livre').onclick = () => { if (ult) lerLivre(...ult); else { livro = null; ir('biblia'); } };
  if (!feitos[id]) { const c = document.createElement('canvas'); await new Promise(q => setTimeout(q, 20)); await CENA.versiculo(c, t, r, k + troca * 1001); feitos[id] = c.toDataURL('image/jpeg', .93); }
  if (eu !== vez) return; $('quadro').src = feitos[id]; $('quadro').alt = `${t} ${r}`;
}
$('vOutra').onclick = () => { troca++; versiculo(); };
$('vSalvar').onclick = () => $('quadro').src && baixar($('quadro').src, `versiculo-${dia(antes(vq))}.jpg`, $('vMsg'));

// ---- coleção
const selo = c => `<i class="ra ${raridade(c)}">${X.rar[raridade(c)]}</i>`;
function colecao() {
  const feitas = PERSONAGENS.filter(c => pctC(c) === 1).length, J = gente('jesus'), jk = pctC(J), falta = OUTROS.length - Math.round(jk * OUTROS.length); $('cTit').textContent = X.minis(feitas, PERSONAGENS.length); $('chkDemo').checked = demo;
  $('est').innerHTML = `<button class="rei ${jk === 1 ? 'g' : ''}" data-c="jesus">${mini('jesus', jk)}<span>${selo(J)}<b>${J.nome}</b><small>${jk === 1 ? X.jesusOk : X.jesusF(falta)}</small><span class="barra"><i style="width:${jk * 100}%"></i></span></span></button>` +
    Object.entries(X.eras).map(([e, t]) => `<h3>${t}</h3>` + PERSONAGENS.filter(c => c.era === e).map(c => { const k = pctC(c); return `<button data-c="${c.id}"><span class="n ${k === 1 ? raridade(c) : ''}">${mini(c.id, k)}</span><b>${c.nome}</b><small>${k === 1 ? X.conq1 : X.de(lidosC(c), c.loc.length)}</small>${selo(c)}</button>`; }).join('')).join('');
  $('est').querySelectorAll('button').forEach(b => b.onclick = () => abrirMini(gente(b.dataset.c)));
}
$('chkDemo').onchange = e => { demo = e.target.checked; pintar(); };

// ---- telas
let volta = null; const abre = i => { if ($(i).hidden) volta = document.activeElement; $(i).hidden = false; $(i).querySelector('button:not([disabled])')?.focus({ preventScroll: true }); }, fecha = i => { $(i).hidden = true; if (volta?.isConnected) volta.focus({ preventScroll: true }); };
addEventListener('keydown', e => { if (e.key !== 'Escape') return; for (const [i, b] of [['comp', 'cx'], ['fest', 'fc'], ['mini', 'mx'], ['leitor', 'lx']]) if (!$(i).hidden) { $(b).click(); break; } });
// "Gênesis 37, 39-50; Êxodo 2"
const resumo = loc => { const m = new Map(); for (const [b, c] of loc) m.has(b) ? m.get(b).push(c) : m.set(b, [c]); return [...m].map(([b, cs]) => { const r = []; for (const c of cs) { const u = r[r.length - 1]; if (u && u[1] === c - 1) u[1] = c; else r.push([c, c]); } return `${LIVROS[b][L]} ${r.map(([x, y]) => x === y ? x : x + '-' + y).join(', ')}`; }).join('; '); };
function abrirMini(c) {
  const k = pctC(c), J = c.tipo === 'r'; abre('mini'); visor($('m3'), c.id, k); $('mh').textContent = c.nome; $('mr').innerHTML = selo(c); $('mb').style.width = k * 100 + '%';
  $('mp').textContent = k === 1 ? c.txt : J ? X.jesusF(OUTROS.length - Math.round(k * OUTROS.length)) : X.lidosC(lidosC(c), c.loc.length); $('mq').textContent = J ? '' : `${X.tipo[c.tipo]}: ${resumo(c.loc)}`;
  $('ms').hidden = k < 1; $('ms').onclick = () => compartilhar(c); $('mi').textContent = J ? X.verPlanos : X.historia; $('mi').onclick = () => { fecha('mini'); if (J) return ir('colecao'); ativo = 'h-' + c.id; salvar(); ir('trilha'); };
}
$('mx').onclick = () => { fecha('mini'); };
async function compartilhar(c) {
  const cv = document.createElement('canvas'), W = cv.width = 1080, H = cv.height = 1350, x = cv.getContext('2d'), ra = raridade(c); x.fillStyle = { unico: '#fdf0c4', epico: '#ece4fb' }[ra] || '#f4f4f3'; x.fillRect(0, 0, W, H);
  const im = new Image(); im.src = `m/${c.id}.webp`; await im.decode().catch(() => { }); if (im.naturalWidth) x.drawImage(im, 90, 30, 900, 1020);
  try { await document.fonts.load('700 90px Figtree'); } catch { } x.textAlign = 'center'; x.fillStyle = '#141414'; x.font = '700 92px Figtree, sans-serif'; x.fillText(c.nome, W / 2, 1130, 980); x.font = '500 42px Figtree, sans-serif'; x.fillText(c.txt, W / 2, 1200, 980); x.fillStyle = '#666'; x.fillText(c.tipo === 'r' ? X.rar.unico : X.cartaoL(X.rar[ra], c.loc.length), W / 2, 1270, 980);
  $('cartao').src = cv.toDataURL('image/jpeg', .93); $('cm').textContent = X.segureZap; $('comp').hidden = false; $('cs').focus(); $('cs').onclick = () => baixar($('cartao').src, `${c.id}.jpg`, $('cm'));
}
$('cx').onclick = () => $('comp').hidden = true;

// ---- leitura
let lendo = null;
const ler = (p, i) => mostrar({ p, i, ok: feito(p, i), b: p.loc[i][0], c: p.loc[i][1] }, p.caps[i][0], p.caps[i][1]);
function lerLivre(b, c) {
  ult = [b, c]; salvar(); mostrar({ livre: true, b, c, ok: lidosB().has(b + ':' + c) }, nomeCap(b, c), '');
  const liga = (id, t, d) => { let nb = b, nc = c + d; if (nc < 1) { nb--; nc = LIVROS[nb]?.n; } else if (nc > LIVROS[b].n) { nb++; nc = 1; } $(id).textContent = t; $(id).disabled = !LIVROS[nb]; $(id).onclick = () => lerLivre(nb, nc); }; liga('la', X.ant, -1); liga('lp2', X.prox, 1);
}
async function mostrar(o, titulo, sub) {
  lendo = o; o.t0 = Date.now(); abre('leitor'); $('lok').hidden = !!o.livre; $('lnav').hidden = !o.livre; $('lmsg').textContent = o.livre && o.ok ? X.lidoB : ''; $('lr').disabled = !o.livre;
  $('lh').textContent = $('lr').textContent = titulo; $('lver').textContent = X.versao; $('ls').textContent = sub; $('lv').textContent = X.carrega; $('lc').scrollTop = 0; $('lb').style.width = 0; botao(false);
  const k = `${L}/${o.b + 1}`; try { if (!B[k]) { const r = await fetch(`b/${k}.json`); if (!r.ok) throw r.status; B[k] = await r.json(); } } catch { if (lendo === o) $('lv').textContent = X.erro; return; }
  if (lendo !== o) return;
  $('lv').replaceChildren(...B[k][o.c - 1].flatMap((v, k) => { if (!v) return []; const e = document.createElement('p'), s = document.createElement('sup'); s.textContent = k + 1; e.append(s, v + ' '); return e; })); o.pronto = true; medir();
}
$('lr').onclick = () => { if (!lendo?.livre) return; livro = lendo.b; lendo = null; fecha('leitor'); ir('biblia'); };
function marcarLivre(o) { // leitura livre também vale estrelas; espera uns segundos nos capítulos curtinhos
  if (o.ok || lendo !== o) return; const f = 5000 - (Date.now() - o.t0); if (f > 0) { if (!o.esp) { o.esp = 1; setTimeout(() => { o.esp = 0; if (o.max > .97) marcarLivre(o); }, f); } return; }
  o.ok = true; const r = registrar(`biblia:${o.b}:${o.c}`, o.b, o.c); $('lmsg').textContent = X.mais10; if (r.ganhos.length) festa(r, nomeCap(o.b, o.c), 10);
}
const botao = fim => { if (lendo.livre) { if (fim) marcarLivre(lendo); return; } const b = $('lok'); if (lendo.ok) { b.disabled = false; b.textContent = X.ja; } else { b.disabled = !fim; b.textContent = fim ? X.concluir : X.ateFim; } };
function medir() { if (!lendo?.pronto) return; const c = $('lc'), m = c.scrollHeight - c.clientHeight, k = m < 8 ? 1 : c.scrollTop / m; lendo.max = Math.max(lendo.max || 0, k); $('lb').style.width = lendo.max * 100 + '%'; botao(lendo.max > .97); }
$('lc').onscroll = medir; const letra = d => { fs = Math.min(30, Math.max(15, fs + d)); $('lv').style.setProperty('--fs', fs + 'px'); salvar(); }; $('lv').style.setProperty('--fs', fs + 'px');
$('lma').onclick = () => letra(2); $('lme').onclick = () => letra(-2); $('lx').onclick = () => { lendo = null; fecha('leitor'); const m = $('main'), y = m.scrollTop; pintar(); m.scrollTop = y; };
// marca o capítulo e diz quais personagens avançaram
function registrar(k, b, c) {
  const d = demo; demo = false; const alvo = GANHAVEIS.filter(o => o.loc.some(l => l[0] === b && l[1] === c)), J = gente('jesus'), antesJ = pctC(J), de = alvo.map(pctC); lido[k] = dia(); salvar();
  const muda = alvo.map((o, i) => ({ c: o, de: de[i], para: pctC(o) })).filter(m => m.para > m.de).sort((x, y) => (y.para === 1) - (x.para === 1) || y.para - x.para), ganhos = muda.filter(m => m.para === 1); if (antesJ < 1 && pctC(J) === 1) ganhos.push({ c: J, de: 0, para: 1 }); demo = d; return { muda, ganhos };
}
let espera = [];
function festa(r, titulo, pontos, fig) {
  const g = r.ganhos[0], m = g || r.muda.find(x => x.c.id === fig) || r.muda[0], resto = r.muda.filter(x => x !== m); espera = r.ganhos.slice(1); if (g) pontos += BONUS[raridade(g.c)];
  abre('fest'); if (m) visor($('f3'), m.c.id, m.de, m.para); else { $('f3').innerHTML = fig ? mini(fig, 1) : ''; }
  $('fh').textContent = g ? X.ganhou(g.c.nome) : titulo; $('fp').textContent = g ? (g.c.tipo === 'r' ? X.jesusOk : X.naCol(g.c.txt.replace(/\.$/, ''))) : m ? X.pintado(m.c.nome, Math.round(m.para * 100)) : X.semP;
  $('fo').innerHTML = resto.slice(0, 8).map(x => `<span>${mini(x.c.id, x.para)}<small>${X.avanca(x.c.nome, Math.round(x.para * 100))}</small></span>`).join(''); $('fo').hidden = !resto.length;
  const q = sequencia(); $('fg').innerHTML = `<span>${X.estrelas(pontos)}</span><span>${X.dias(q)}</span>`;
  const s = new Set(Object.values(lido)); $('sem').innerHTML = Array.from({ length: 7 }, (_, k) => antes(6 - k)).map(d => `<i class="${s.has(dia(d)) ? 's' : ''}">${X.sem[d.getDay()]}</i>`).join('');
  $('fs').hidden = !g; $('fs').onclick = () => compartilhar(g.c);
}
$('lok').onclick = () => {
  const { p, i, ok, b, c } = lendo; lendo = null; if (ok) return fecha('leitor');
  const r = registrar(chave(p, i), b, c); $('leitor').hidden = true; festa(r, X.capOk(p.caps[i][0]), !p.hist && n(p) === p.caps.length ? 110 : 10, p.fig);
};
$('fc').onclick = () => { if (espera.length) return festa({ muda: [], ganhos: espera }, '', 0); fecha('fest'); if ($('leitor').hidden) pintar(true); };
pintar(true);
if ('serviceWorker' in navigator) { // guarda a Bíblia do idioma atual aos poucos, pra ler sem internet
  navigator.serviceWorker.register('sw.js').catch(() => { }); navigator.storage?.persist?.().catch(() => { });
  navigator.serviceWorker.ready.then(() => setTimeout(async () => { if (navigator.connection?.saveData) return; for (const c of PERSONAGENS) await fetch(`m/${c.id}.webp`).catch(() => { }); for (let i = 1; i <= 66; i++) { const u = `b/${L}/${i}.json`; try { if (!await caches.match(u)) { await fetch(u); await new Promise(r => setTimeout(r, 150)); } } catch { return; } } }, 4000));
}
}
