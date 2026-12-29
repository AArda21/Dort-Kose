/* Yıldızlar: AKO — Kangal. karakter.js ve rig.js'ten sonra yüklenir. */
(function () {
'use strict';
const D = Dost, { uzuv, pz, el, yuzey, cizgi, damla, goz, gozler, allik, kas } = D.yardim, R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10;
let say = 0;
D.yeniMalzeme({
  ako_post: ['#D8B988', '#86664A', '#EED8AE', '#FFF0D2'], ako_krem: ['#FBF0DC', '#C4A283', '#FFFFFF', '#FFFFFF'],
  ako_maske: ['#30262D', '#120A12', '#6B5A5F', '#94838A'], ako_cene: ['#3A2F36', '#170E18', '#6E5E63', '#94848A'], ako_kulak: ['#30262E', '#120B14', '#64555B', '#8C7C82'], ako_burun: ['#1A131E', '#08040C', '#5C4F60', '#94869A'],
  ako_deri: ['#7E4426', '#3A1A1C', '#B97646', '#DDA670'], ako_pirinc: ['#EDB341', '#96551A', '#FFEBA0', '#FFF8D6'],
});
const KREM = '#FBF0DC', KARA = '#231A21', BOZ = '#9A8266', KIL = '#9C7B58';
/* ---- yardımcılar ---- */
const kirp = (d, ic) => { const i = 'ako' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
const boya = (d, r, o = 1) => `<path d="${d}" fill="${r}" opacity="${o}"/>`;
const yumusak = (d, r, o = 1, f = 'y3') => `<path d="${d}" fill="${r}" opacity="${o}" filter="url(#${f})"/>`;
/* tüylü siluet: P saat yönünde kapalı kontur; T = [başNokta, sonNokta, adet, boy, yön] aralıklarında yatık, farklı boyda tutam */
const BOYLAR = [1, .62, .88, .5, 1.12, .7];
const kurk = (P, T = []) => { const n = P.length, g = i => P[((i % n) + n) % n], at = u => { const i = Math.floor(u), f = u - i, [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)], q = j => .5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * f * f * f); return [q(0), q(1)]; };
  const dis = (u, h) => { const p = at(u), a = at(u - .02), b = at(u + .02), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] + (b[1] - a[1]) / l * h, p[1] - (b[0] - a[0]) / l * h]; };
  const S = []; let u = 0; T = [...T].sort((a, b) => a[0] - b[0]);
  for (const [a, b, m, boy, yon = 1] of T) { while (u < a - .2) { S.push(at(u)); u = Math.floor(u) + 1; } const w = (b - a) / m;
    for (let i = 0; i < m; i++) { const s = a + i * w, h = boy * BOYLAR[(i + m) % 6]; if (yon > 0) S.push(dis(s + w * .1, h * .1), dis(s + w * .5, h * .62), dis(s + w * .86, h * .98), dis(s + w * 1.02, h * .86), dis(s + w * .98, h * .34)); else S.push(dis(s + w * .02, h * .34), dis(s - w * .02, h * .86), dis(s + w * .14, h * .98), dis(s + w * .5, h * .62), dis(s + w * .9, h * .1)); }
    u = b; S.push(at(b)); u = Math.floor(b + .3) + 1; }
  while (u < n) { S.push(at(u)); u++; }
  return S; };
/* iç tüy: ucu sivrilen hafif kavisli fırça izi */
const kil = (x, y, a, l, w, r, o = .5) => { const c = Math.cos(a * R), s = Math.sin(a * R), f = (u, v) => `${n1(x + u * c - v * s)},${n1(y + u * s + v * c)}`; return `<path d="M${f(0, 0)}Q${f(l * .45, -w)} ${f(l, w * .5)}Q${f(l * .45, w * .9)} ${f(0, 0)}Z" fill="${r}" opacity="${o}"/>`; };
const killer = (L, r, o) => L.map(k => kil(...k, r, o)).join('');
const sal = (q, g = 1, f = 0) => { const c = q[0], i = +q[1] || 0, d = n => Math.sin(i / n * Math.PI * 2 + f) * g; return c === 'b' || c === 'r' ? d(6) : c === 'k' || c === 'n' ? d(4) : c === 't' ? [-.2, .4, 1, 1.1][i] * g : c === 's' ? [0, -.6, .6][i] * g : 'cjdu'.includes(c) ? (i ? -.6 : .6) * g : 0; };
/* kuyruk omurgası */
const omurga = (P, W) => { const n = P.length - 1, g = i => P[Math.max(0, Math.min(n, i))], at = t => { const u = Math.min(Math.max(t, 0) * n, n - 1e-4), i = Math.floor(u), f = u - i, c = j => { const [a, b, q, e] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * b + (q - a) * f + (2 * a - 5 * b + 4 * q - e) * f * f + (3 * b - a - 3 * q + e) * f * f * f); }, s = f * f * (3 - 2 * f); return [c(0), c(1), W[i] + (W[i + 1] - W[i]) * s]; };
  return t => { const p = at(t), a = at(t - .01), b = at(Math.min(1, t + .01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [...p, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; }; };
/* dilim: sol kenar (dış) + uç + sağ kenar (iç) */
const dilim = (y, t0, t1, N = 7, uc = 1) => { const S = [], A = []; for (let i = 0; i <= N; i++) { const [x, z, w, a, b] = y(t0 + (t1 - t0) * i / N); S.push([x + b * w, z - a * w]); A.unshift([x - b * w, z + a * w]); } const [x, z, w, a, b] = y(t1); return [...S, [x + a * w * uc, z + b * w * uc], ...A]; };

/* ---- yüz ---- */
const kirpik = (x, y, a, b, q, e = 0) => cizgi([[x + a * .86 * q, y - b * .55 + e], [x + a * 1.22 * q, y - b * .78 + e]], 2.6, '#2B1B28');
/* yarı inik, kavisli üst göz kapağı + ince alt kapak ışığı */
const kapak = (x, y, a, b, t, w = 4.2) => { const l = x - a * 1.1, r = x + a * 1.1, m = y - b * (1 - t); return (t ? kirp(el(x, y, a + .6, b + .6), boya(`M${n1(l - 1)},${n1(y - b * .42)}Q${x},${n1(2 * m - y + b * .42)} ${n1(r + 1)},${n1(y - b * .42)}L${n1(r)},${n1(y - b * 1.02)}Q${x},${n1(y - b * 1.42)} ${n1(l)},${n1(y - b * 1.02)}Z`, '#B99A70')) : '') + `<path d="M${n1(l)},${n1(y - b * .42)}Q${x},${n1(2 * m - y + b * .42)} ${n1(r)},${n1(y - b * .42)}" fill="none" stroke="#2B1B28" stroke-width="${w}" stroke-linecap="round"/>`; };
const altK = (x, y, a, b) => cizgi([[x - a * .8, y + b * .86], [x, y + b * 1.2], [x + a * .8, y + b * .86]], 1.8, '#C49A7C', .7);
function yuz(k, yz) { const S = [-20, -8], G = [42, -11], a = 12, b = 14.6, u = a * .9, kr = k.kas; let s = altK(...S, a, b) + altK(...G, u, b);
  if (yz === 'sakin') return s + goz(...S, a, b, k.iris, { bak: [1.8, 1.8] }) + goz(...G, u, b, k.iris, { bak: [1.8, 1.8] }) + kapak(...S, a, b, .34, 4.8) + kapak(...G, u, b, .34, 4.8) + kas(S[0], S[1] - 25, 12.5, 1.5, 2.6, kr, 6.2) + kas(G[0], G[1] - 25, 11, -1.5, 2.6, kr, 6.2);
  if (yz === 'uyku' || yz === 'esne') { const g = (x, y, q, h) => cizgi([[x - a * q, y + 2], [x - a * .5 * q, y + 2 + h * .8], [x, y + 2 + h], [x + a * .5 * q, y + 2 + h * .8], [x + a * q, y + 2]], 4.8, '#2B1B28'), h = yz === 'uyku' ? 6 : 4, z = yz === 'uyku' ? 0 : -5; return g(...S, 1.08, h) + g(...G, .98, h) + kas(S[0], S[1] - 21 + z, 12, yz === 'uyku' ? 1 : -4, 2, kr, 5.8) + kas(G[0], G[1] - 21 + z, 10.5, yz === 'uyku' ? -1 : 4, 2, kr, 5.8); }
  if (yz === 'gozcu') return s + goz(...S, a, b, k.iris, { bak: [3, 0] }) + kapak(...S, a, b, .3, 4.8) + cizgi([[G[0] - a, G[1] + 2], [G[0], G[1] + 8], [G[0] + a, G[1] + 2]], 4.8, '#2B1B28') + kas(S[0], S[1] - 29, 12.5, 2, 4, kr, 6.2) + kas(G[0], G[1] - 20, 10.5, -1, 2, kr, 5.8);
  if (yz === 'agla') return s + kirpik(...S, a, b, -1, 5) + kirpik(...G, u, b, 1, 5) + goz(...S, a * 1.06, b, k.iris, { bak: [0, 2], kapak: .1, egim: -.32 }) + goz(...G, u * 1.06, b, k.iris, { bak: [0, 2], kapak: .1, egim: .32 }) + kas(S[0] - 1, S[1] - 27, 12, -7, 1, kr, 5.4) + kas(G[0] + 1, G[1] - 27, 10.5, 7, 1, kr, 5.4) + damla(S[0] - 9, S[1] + 27, 1.05, 6) + damla(G[0] + 13, G[1] + 25, .92, -6);
  s = (yz === 'mutlu' || yz === 'gergin' ? '' : s) + gozler(k, yz, { sol: S, sag: G, a, b, uzak: .9, kas: kr });
  if (yz === 'mutlu' || yz === 'gergin') return s;
  const e = yz === 'kizgin' ? 3 : 0;
  return kirpik(...S, a, b, -1, e) + kirpik(...G, u, b, 1, e) + s + (yz === 'sikis' ? kapak(...S, a, b, 0, 3.4) + kapak(...G, u, b, 0, 3.4) : ''); }
/* 3/4 burunluğa oturan ağızlar */
const AGIZ = {
  esne: ['M12,40 C28,45 60,47 84,40 C95,54 92,92 74,106 C58,114 34,112 22,100 C8,86 6,56 12,40Z', '<ellipse cx="52" cy="100" rx="25" ry="20" fill="#F9808A"/><path d="M52,86 Q54,96 53,106" stroke="#D2536A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M6,34 H92 V46 L84,47 L79,59 L72,49 Q52,53 34,50 L28,61 L21,48 L6,45Z" fill="#fff"/>'],
  mutlu: ['M2,36 C22,47 54,50 78,41 C86,45 93,42 98,34 C101,52 88,72 62,74 C32,76 6,60 2,36Z', '<ellipse cx="60" cy="73" rx="27" ry="13" fill="#F9808A"/><path d="M61,63 Q63,69 62,75" stroke="#D2536A" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-2,30 H104 V40 Q92,51 78,48 Q46,57 6,45Z" fill="#fff"/>'],
  kizgin: ['M16,45 C30,40 56,48 77,42 C85,45 91,40 96,41 C101,50 92,68 64,70 C36,72 8,60 16,45Z', '<ellipse cx="60" cy="70" rx="24" ry="9" fill="#F9808A"/><path d="M8,34 H104 V48 L95,48 L90,57 L84,49 Q66,53 46,52 L40,61 L32,51 L10,49Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'],
  gergin: ['M12,43 C28,40 56,48 78,42 C86,45 92,41 97,41 C103,46 99,60 88,63 C66,67 38,67 20,62 C6,58 3,47 12,43Z', '<path d="M-2,32 H108 V72 H-2Z" fill="#FFFDF6"/><path d="M2,53 Q56,61 106,51" stroke="#CDA3AC" stroke-width="2" fill="none"/><path d="M24,36V70M39,36V70M55,36V70M70,36V70M83,36V70M93,36V70" stroke="#DDBBBF" stroke-width="1.700"/>'],
  agla: ['M20,66 C14,51 36,45 64,47 C82,43 98,49 95,62 C89,66 78,61 62,62 C44,62 27,71 20,66Z', '<ellipse cx="62" cy="65" rx="20" ry="6" fill="#F9808A"/>'],
};
function agizCiz(yz) { const m = AGIZ[yz];
  if (m) { const i = 'ako' + (++say); return `<path d="${m[0]}" fill="#1E1220" stroke="#0E0710" stroke-width="4" stroke-linejoin="round"/><clipPath id="${i}"><path d="${m[0]}"/></clipPath><path d="${m[0]}" fill="url(#agiz)"/><g clip-path="url(#${i})">${m[1]}</g>`; }
  const P = yz === 'sikis' ? [[22, 50], [31, 45], [41, 51], [52, 45], [63, 51], [74, 45], [84, 50], [92, 46]] : [[3, 40], [14, 49], [38, 53], [62, 50], [78, 43], [88, 48], [98, 40]];
  return cizgi(P.map(p => [p[0], p[1] + 2.6]), 2.6, '#A8949A', .85) + cizgi(P, 3.8, '#0C060E'); }

function kulak(yz, q, uz) { // küçük, yanağa yapışık sarkan üçgen; uz: uzak kulak
  const c = q[0], a = ({ mutlu: 6, kizgin: 4, gergin: 6, sikis: 2, agla: -3 }[yz] || 0) + (c === 'p' ? 0 : c === 'r' ? 4 + sal(q, 3) : c === 'k' ? 2 + sal(q, 3, 1) : c === 'j' ? 7 : sal(q, 1.5));
  const d = pz(uz ? [[52, -56], [67, -60], [81, -46], [87, -20], [84, 2], [77, 13], [68, 0], [58, -28]] : [[-44, -58], [-62, -65], [-81, -54], [-92, -28], [-93, 0], [-85, 21], [-76, 14], [-60, -10], [-48, -34]]), x = uz ? 60 : -60, r = uz ? -a * .7 : a;
  const ic = uz ? yumusak(pz([[66, -52], [78, -40], [83, -18], [76, -20]]), '#7E6E74', .5)
    : yumusak(pz([[-56, -58], [-76, -48], [-87, -24], [-80, -22], [-66, -40]]), '#83737A', .6) + yumusak(pz([[-46, -44], [-58, -20], [-74, 8], [-84, 18], [-62, 2], [-44, -28]]), '#0B060E', .6) + killer([[-84, -20, 94, 17, 2.2], [-76, -26, 98, 20, 2.2], [-68, -34, 104, 18, 2]], '#7A6A70', .45);
  return `<g transform="rotate(${n1(r)} ${x} -54)">${yuzey(d, 'ako_kulak', 'm')}${kirp(d, ic)}</g>`; }

function kafa(yz, q = 'p0') { const c = yz === 'sikis' ? 5 : 0;
  const b = pz([[-48, -69], [-8, -76], [34, -73], [63, -55], [75, -22], [73 + c, 12], [58, 38], [16, 57], [-34, 59], [-69 - c, 42], [-86 - c, 8], [-81, -36]]);
  let s = `<g data-p="kulaklar">${kulak(yz, q, true)}</g>` + yuzey(b, 'ako_post', 'l');
  s += kirp(b, yumusak(pz([[-84, -40], [-50, -72], [10, -74], [-20, -58], [-52, -44], [-66, 0], [-84, 20]]), BOZ, .55, 'y7')
    + yumusak(pz([[-30, -44], [4, -52], [10, -34], [-6, -26], [-28, -26]]), '#F3E0B8', .75, 'y7') + yumusak(pz([[24, -52], [50, -46], [58, -32], [40, -32], [26, -34]]), '#F3E0B8', .7, 'y7')
    + yumusak(pz([[-60, 28], [-36, 34], [-14, 40], [-6, 64], [-50, 64], [-70, 44]]), KREM, .6, 'y7')
    + yumusak(pz([[-40, -6], [-20, 0], [4, -12], [14, -24], [28, -24], [36, -8], [58, -4], [80, 10], [80, 60], [0, 62], [-26, 44], [-38, 20]]), KARA, .85, 'y7')
    + yumusak(pz([[-30, 8], [-8, 6], [8, -12], [16, -22], [27, -22], [34, -6], [60, 4], [70, 40], [10, 58], [-20, 36]]), KARA, .85)
    + yumusak(pz([[13, -56], [17, -56], [21, -34], [23, -18], [15, -18], [14, -34]]), KARA, .34)
    + `<path d="M14,-58 Q15,-44 18,-30" fill="none" stroke="#4A3830" stroke-width="3" stroke-linecap="round" opacity=".55" filter="url(#y3)"/>`
    + killer([[-2, -58, 96, 9, 1.8], [-14, -54, 104, 9, 1.8], [30, -58, 82, 9, 1.8], [42, -52, 74, 9, 1.8], [-62, 14, 104, 11, 2], [-54, 26, 98, 12, 2], [-64, -4, 100, 10, 2], [-44, 40, 84, 12, 2], [-32, 46, 70, 11, 2]], KIL, .45)
    + allik(-50, 26, 17, 12, .6));
  s += '<g transform="translate(2.5,.5) scale(.95)">'; /* alt çene + uzun, köşeli burunluk */
  const ac = { esne: 46, mutlu: 13, kizgin: 9, agla: 5, gergin: 4 }[yz] || 0;
  s += yuzey(pz([[8, 42], [50, 50], [93, 44], [93, 54 + ac * .6], [80, 63 + ac], [54, 67 + ac], [26, 63 + ac], [7, 52 + ac * .6]]), 'ako_cene', 's');
  const bd = pz([[8, -2], [22, -14], [37, -7], [58, 3], [82, 5], [98, 12], [104, 26], [100, 43], [84, 51], [66, 53], [42, 59], [12, 56], [-10, 42], [-14, 22], [-4, 8]]);
  s += yuzey(bd, 'ako_maske', 'm') + kirp(bd, yumusak(pz([[14, -6], [28, -10], [60, 6], [72, 8], [66, 15], [38, 9], [22, 4]]), '#8C7B80', .75) + yumusak(el(14, 30, 17, 9, 12), '#5E4F55', .7)) + yumusak(pz([[0, 2], [12, -12], [22, -18], [32, -12], [36, -6], [22, -6], [10, 2]]), KARA, .9);
  s += [[14, 36], [23, 41], [32, 37], [92, 36], [96, 31]].map(p => boya(el(p[0], p[1], 1.6, 1.6), '#0A050C', .9)).join('');
  s += agizCiz(yz) + (AGIZ[yz] ? '' : cizgi([[81, 27], [80, 35], [78, 43]], 3, '#0C060E') + cizgi([[83.5, 29], [82.500, 36], [80.500, 42]], 1.4, '#7E6E74', .6));
  s += yuzey(pz([[64, 6], [80, 0], [96, 4], [101, 13], [94, 23], [82, 28], [69, 23], [61, 14]]), 'ako_burun', 's') + boya(el(78, 6, 8, 2.8, -5), '#fff', .75) + boya(el(72, 16, 3.4, 2.4, 30), '#000', .9) + boya(el(92, 16, 3, 2.4, -30), '#000', .9);
  s += '</g>' + yuz(this, yz) + `<g data-p="kulak2">${kulak(yz, q, false)}</g>`;
  if (yz === 'sikis' || yz === 'gergin') s += damla(-52, -88, 1, -14) + damla(88, -56, .9, 18);
  return s; }

/* ---- kuyruk: sırtın üstüne kıvrılır ---- */
function kuyruk(k, B, yz, q) { const p = D.pozAl(k, q), o = B([-40, -18]), c = q[0], uzgun = yz === 'agla', r = (yz === 'mutlu' ? 4 : yz === 'kizgin' ? 8 : yz === 'gergin' ? -6 : 0) + sal(q, yz === 'mutlu' ? 9 : 4) + p.rot * .25 + (c === 's' ? 14 : 0);
  const P = uzgun ? [[10, -4], [-30, 8], [-62, 16], [-92, 12], [-114, -4], [-122, -26]] : [[16, 8], [-40, 8], [-88, -12], [-113, -56], [-97, -102], [-60, -110], [-42, -78], [-71, -58]];
  const W = uzgun ? [17, 20, 20, 18, 14, 8] : [20, 22, 23, 23, 22, 19, 14, 9], y = omurga(P, W);
  const d = pz(kurk(dilim(y, 0, 1, 12), uzgun ? [] : [])), dl = (a, b, u, w) => { const S = [], T = []; for (let i = 0; i <= 8; i++) { const [x, z, g, e, f] = y(a + (b - a) * i / 8), k1 = w * Math.sin(Math.PI * (i + .4) / 8.8); S.push([x + f * g * (u + k1), z - e * g * (u + k1)]); T.unshift([x + f * g * (u - k1), z - e * g * (u - k1)]); } return pz([...S, ...T]); };
  const uc = uzgun ? pz(dilim(y, .82, 1, 5, 1.6).map(v => v)) : pz(dilim(y, .85, 1, 5, 1.6));
  const tel = [.22, .36, .5, .64, .76].flatMap((t, i) => [.35, -.2].map((u, j) => { const [x, z, g, e, f] = y(t + j * .06); return [x + f * g * u, z - e * g * u, Math.atan2(f, e) / R - 8, 11 + (i % 3) * 2, 2]; }));
  return `<g data-p="kuyruk" transform="translate(${n1(o[0])},${n1(o[1])}) rotate(${n1(uzgun ? p.rot * .1 : r)})">${yuzey(d, 'ako_post', 'l')}${kirp(d, yumusak(dl(.05, .95, uzgun ? .7 : .75, .34), BOZ, .7) + yumusak(dl(.1, .85, -.7, .34), KREM, .75) + killer(tel, KIL, .4) + yumusak(uc, KARA, .95))}</g>`; }

const dikis = P => `<path d="${pz(P, false)}" fill="none" stroke="#EDBB84" stroke-width="1.700" stroke-dasharray="4.500 4" stroke-linecap="round" opacity=".7"/>`;
/* ---- pati ---- */
const ayakCiz = (p, rot, yon) => `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(rot)}) scale(${1.3 * yon},1.3)">${yuzey(pz([[-20, -10], [-2, -18], [16, -14], [31, -10], [40, 0], [39, 10], [30, 15], [0, 16], [-19, 14], [-24, 2]]), 'ako_krem', 's')}${cizgi([[20, -4], [24, 2], [23, 10]], 2.2, '#B98E74', .7)}${cizgi([[30, -3], [33, 3], [32, 10]], 2.2, '#B98E74', .7)}</g>`;

D.kayit({ ozelKare: ['n0', 'n1', 'n2', 'n3'], id: 'ako', ad: 'Ako', kat: 'hayvan', alt: 'Yıldızlar', renk: '#D9A24E', koyu: '#6B3A22', acik: '#FFE9BC', iris: '#B4641A', kas: '#6A4A3C',
  w: 70, h: 110, L: 68, bas: [4, -47], omuzY: .77, kol: [31, 24, 20.5], kolL: 106, bacak: [35, 25, 20.5], ayak: 1.3, deri: 'ako_post', ayakM: 'ako_krem', ayakCiz,
  arka(G, B, yz, q) { return kuyruk(this, B, yz, q); },
  govde(G, B, yz, k) { const d = G([[-52, -136], [54, -136], [70, -112], [84, -84], [79, -54], [57, -22], [40, 2], [-32, 2], [-51, -20], [-75, -56], [-84, -86], [-70, -114]]);
    const g = G([[4, -124], [44, -112], [66, -84], [62, -50], [44, -24], [18, -10], [-8, -20], [-28, -46], [-36, -80], [-20, -110]]), h = B([6, -110]), a = Math.atan2(B([0, 0])[1] - B([0, -10])[1], B([0, 0])[0] - B([0, -10])[0]) / R;
    return yuzey(d, 'ako_post', 'l') + kirp(d, yumusak(G([[-94, -140], [-50, -140], [-56, -96], [-54, -50], [-40, 4], [-70, 14], [-100, -50]]), BOZ, .75, 'y7') + yumusak(g, KREM, .95, 'y7') + yumusak(G([[10, -100], [38, -92], [50, -66], [36, -42], [12, -36], [-10, -52], [-14, -80]]), '#FFFDF6', .7, 'y7')
      + cizgi([[12, -62], [14, -46], [12, -30]].map(B), 3, '#C9A98A', .45)
      + killer([[-2, -52, 8, 11, 2], [26, -50, -6, 11, 2], [42, -58, -12, 10, 2], [-14, -62, 12, 10, 2], [2, -28, 4, 10, 2], [28, -30, -8, 10, 2]].map(z => [...B([z[0], z[1]]), a + z[2], z[3], z[4]]), '#CFAE8A', .7)
      + killer([[-58, -60, 8, 12, 2], [-64, -44, 4, 11, 2], [-48, -36, 0, 12, 2], [-42, -14, -10, 11, 2], [54, -18, 22, 10, 2], [70, -50, 14, 10, 2]].map(z => [...B([z[0], z[1]]), a + z[2], z[3], z[4]]), KIL, .45)
      + `<ellipse cx="${n1(h[0])}" cy="${n1(h[1])}" rx="70" ry="24" fill="#8A6244" opacity=".45" filter="url(#y7)"/>`); },
  on(G, B) { // iri kangal tasması: enli deri + dışa bakan yuvarlak uçlu koniler
    const U = [[-62, -126], [-40, -101], [4, -88], [48, -98], [68, -124]], A = [[-68, -103], [-42, -75], [6, -62], [52, -73], [74, -103]], d = G([...U, ...[...A].reverse()]), koni = (x, y, aci, l = 19, w = 10.5) => { const c = Math.cos(aci * R), z = Math.sin(aci * R), f = (u, v) => B([x + u * c - v * z, y + u * z + v * c]); return yuzey(pz([f(-3, -w), f(l * .45, -w * .72), f(l * .86, -w * .5), f(l, -w * .2), f(l, w * .2), f(l * .86, w * .5), f(l * .45, w * .72), f(-3, w), f(-6, 0)]), 'ako_pirinc', 's') + cizgi([f(1, -w * .35), f(l * .7, -w * .12)], 2, '#FFF8D6', .8); };
    const c = B([11, -48]);
    return `<g data-p="tasma">${yuzey(d, 'ako_deri', 'm')}${dikis(U.map(([x, y]) => B([x * .985, y + 5])))}${dikis(A.map(([x, y]) => B([x * .97, y - 5])))}${koni(-64, -114, 192, 24)}${koni(-51, -96, 142)}${koni(-29, -83, 118)}${koni(39, -81, 62)}${koni(59, -95, 38)}${koni(70, -114, -10, 22)}<path d="${el(...B([10, -61]), 5.5, 6.5)}" fill="none" stroke="#C98A2C" stroke-width="3.200"/>${yuzey(el(c[0], c[1], 13.5, 13.5), 'ako_pirinc', 's')}<path d="${el(c[0], c[1], 9, 9)}" fill="none" stroke="#A8661C" stroke-width="1.600" opacity=".6"/>${boya(el(c[0] - 4, c[1] - 5, 3.4, 2.2, -35), '#fff', .85)}</g>`; },
  kolCiz(A, E, C, y) { const d = uzuv(A, E, C, this.kol); return yuzey(d, 'ako_post', 'm') + kirp(d, yumusak(uzuv(A, E, C, this.kol, .78, 1, 4), KREM, .95, 'y7')) + D.elCiz('ako_krem', 20, C, E, y) + (() => { const l = Math.hypot(C[0] - E[0], C[1] - E[1]) || 1, u = [(C[0] - E[0]) / l, (C[1] - E[1]) / l], f = (a, b) => [C[0] + u[0] * a - u[1] * b, C[1] + u[1] * a + u[0] * b]; const a = Math.atan2(u[1], u[0]) / R; return yumusak(pz([f(-26, -13), f(2, -13), f(6, 0), f(2, 13), f(-26, 13), f(-30, 0)]), '#FFF5E2', .95) + killer([[...f(-34, -9), a + 6, 15, 2.2], [...f(-38, 2), a, 16, 2.2], [...f(-31, 11), a - 6, 14, 2.2]], '#C9A67C', .6); })(); },
  bacakCiz(A, E, C) { const d = uzuv(A, E, C, this.bacak); return yuzey(d, 'ako_post', 'm') + kirp(d, yumusak(uzuv(A, E, C, this.bacak, .93, 1, 5), KREM, .95, 'y7') + killer([.3, .42, .54].flatMap((t, i) => [-9, 8].map(e => { const f = j => (1 - t) * (1 - t) * A[j] + 2 * t * (1 - t) * E[j] + t * t * C[j], g = j => 2 * (1 - t) * (E[j] - A[j]) + 2 * t * (C[j] - E[j]), l = Math.hypot(g(0), g(1)) || 1; return [f(0) - g(1) / l * (e + i * 2 - 2), f(1) + g(0) / l * (e + i * 2 - 2), Math.atan2(g(1), g(0)) / R, 13, 2.2]; })), KIL, .4)); },
  kafa });
})();
