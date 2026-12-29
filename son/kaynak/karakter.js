/* Minik Dostlar — kontursuz, kadife yüzeyli yavru hayvanlar.
   Dost.ciz(ad, poz) -> SVG <g> metni; başlangıç noktası ayakların ortası (zemin y=0), yön sağ.
   Dost.portre(ad) -> yalnız baş; Dost.tanimlar() -> bir kez <defs> içine. Uzuvlar ayrı <g data-p="...">. */
(function (kok) {
'use strict';
const n1 = v => Math.round(v * 10) / 10, R = Math.PI / 180; let sayac = 0;

/* ---- malzeme: [ana, gölge, ışık, kenar] ---- */
const M = {
  lokum:  ['#FADACB', '#D97F8C', '#FFF8EE', '#FFFFFF'], pembe:  ['#F4A0A2', '#CF5C7C', '#FFCFC6', '#FFE3DA'],
  bal:    ['#EBA950', '#B2552F', '#FFDF9C', '#FFF0C8'], tahin:  ['#FFE8C2', '#DB9A68', '#FFFBEF', '#FFFFFF'],
  mavi:   ['#4F8BDB', '#28429A', '#A3D3FB', '#D3EEFF'], sut:    ['#FFF7EA', '#D3B4C4', '#FFFFFF', '#FFFFFF'],
  yosun:  ['#AEBFA8', '#567C86', '#E6EFD8', '#F8FCEB'], toz:    ['#F7E3D6', '#C99A9C', '#FFFCF2', '#FFFFFF'],
  ahududu:['#E5587A', '#97275F', '#FF9FA8', '#FFC9C6'], erik:   ['#7A59AE', '#402A78', '#B79BE4', '#DCC8F8'],
  krem:   ['#FFEFD6', '#CF9F98', '#FFFFFF', '#FFFFFF'], sari:   ['#FFC53D', '#DE7B25', '#FFEB9C', '#FFF7D2'],
  turuncu:['#FF9A42', '#D2522F', '#FFCB84', '#FFE6BC'], yaprak: ['#3E9E78', '#17586A', '#8BDDA6', '#C4F5CF'],
  kirmizi:['#F0504A', '#9E1F30', '#FF9C8A', '#FFC9BD'], gok: ['#3D8BF0', '#1C4699', '#9ACBFF', '#CFE7FF'], kehribar:['#F7A928', '#C4601A', '#FFDB85', '#FFEDBE'], zumrut:['#2BB97C', '#0D6A55', '#8BE8B4', '#C8F8DA'],
  lacivert:['#2C3F66', '#141D36', '#6C84B5', '#9FB4DC'], celik:['#A9B8C9', '#5C6E86', '#E8EFF6', '#FFFFFF'], ahsap:['#C98A4B', '#7E4524', '#F0C08A', '#FBDDB4'],
  burun:  ['#4A3A52', '#231A36', '#8E7A9A', '#B9A6C4'],
};
const BOY = { s: 3.2, m: 7, l: 15 };
function tanimlar() {
  let s = '';
  for (const k in M) { const [a, g, i, r] = M[k];
    s += `<linearGradient id="d-${k}" x1=".2" y1="0" x2=".72" y2="1"><stop offset="0" stop-color="${i}"/><stop offset=".34" stop-color="${a}"/><stop offset=".72" stop-color="${a}"/><stop offset="1" stop-color="${g}" stop-opacity="1"/></linearGradient>`;
    for (const b in BOY) { const q = BOY[b];
      s += `<filter id="v-${k}-${b}" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
<feFlood flood-color="${a}" result="A"/><feComposite in="A" in2="SourceAlpha" operator="in" result="duz"/>
<feComponentTransfer in="SourceGraphic" result="deg"><feFuncA type="linear" slope=".55"/></feComponentTransfer>
<feGaussianBlur in="SourceAlpha" stdDeviation="${q}" result="b"/>
<feOffset in="b" dx="${-q * .75}" dy="${-q * 1.05}" result="b1"/><feComposite in="SourceAlpha" in2="b1" operator="out" result="g0"/><feFlood flood-color="${g}" flood-opacity=".82"/><feComposite in2="g0" operator="in" result="golge"/>
<feOffset in="b" dx="${q * .6}" dy="${q * .8}" result="b2"/><feComposite in="SourceAlpha" in2="b2" operator="out" result="i0"/><feFlood flood-color="${i}" flood-opacity=".85"/><feComposite in2="i0" operator="in" result="isik"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="c"/><feOffset in="c" dx="1.2" dy="1.7" result="c1"/><feComposite in="SourceAlpha" in2="c1" operator="out" result="k0"/><feFlood flood-color="${r}" flood-opacity=".8"/><feComposite in2="k0" operator="in" result="kenar"/>
<feMerge><feMergeNode in="duz"/><feMergeNode in="deg"/><feMergeNode in="golge"/><feMergeNode in="isik"/><feMergeNode in="kenar"/></feMerge></filter>`; } }
  s += `<filter id="y3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter><filter id="y7" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
<radialGradient id="allik"><stop offset="0" stop-color="#F2607A" stop-opacity=".62"/><stop offset=".5" stop-color="#F2607A" stop-opacity=".34"/><stop offset="1" stop-color="#F2607A" stop-opacity="0"/></radialGradient>
<linearGradient id="agiz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A1D3C"/><stop offset="1" stop-color="#9C3350"/></linearGradient>
<linearGradient id="damla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAFBFF"/><stop offset="1" stop-color="#62B8EE"/></linearGradient>`;
  return s;
}
/* ---- geometri ---- */
function pz(P, kapali = true, k = 1 / 6) {
  const n = P.length, g = i => kapali ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))];
  let d = `M${n1(P[0][0])},${n1(P[0][1])}`;
  for (let i = 0; i < (kapali ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += `C${n1(b[0] + (c[0] - a[0]) * k)},${n1(b[1] + (c[1] - a[1]) * k)} ${n1(c[0] - (e[0] - b[0]) * k)},${n1(c[1] - (e[1] - b[1]) * k)} ${n1(c[0])},${n1(c[1])}`; }
  return d + (kapali ? 'Z' : '');
}
const ara = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function egri(A, B, C) { return t => { const p = ara(ara(A, B, t), ara(B, C, t), t), q = [ara(B, C, t)[0] - ara(A, B, t)[0], ara(B, C, t)[1] - ara(A, B, t)[1]], L = Math.hypot(...q) || 1; return { p, t: [q[0] / L, q[1] / L] }; }; }
function uzuv(A, B, C, w, t0 = 0, t1 = 1, ek = 0, duzSon = false) { // tek akıcı, incelip kalınlaşan form
  const e = egri(A, B, C), G = t => { const s = v => v * v * (3 - 2 * v); return ek + (t < .5 ? w[0] + (w[1] - w[0]) * s(t * 2) : w[1] + (w[2] - w[1]) * s(t * 2 - 1)); };
  const S = [], D = [], n = 7;
  for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, q = e(t), g = G(t); S.push([q.p[0] + q.t[1] * g, q.p[1] - q.t[0] * g]); D.unshift([q.p[0] - q.t[1] * g, q.p[1] + q.t[0] * g]); }
  const a = e(t0), b = e(t1), ga = G(t0), gb = G(t1), kap = (q, g, y, u) => [[.72, .74], [0, 1], [-.72, .74]].map(([h, v]) => [q.p[0] + q.t[1] * g * h * y + q.t[0] * g * v * y * u, q.p[1] - q.t[0] * g * h * y + q.t[1] * g * v * y * u]);
  return pz([...S, ...kap(b, gb, 1, duzSon ? .22 : 1), ...D, ...kap(a, ga, -1, 1)]);
}
const yuzey = (d, m, b = 'm', ek = '') => `<path d="${d}" fill="url(#d-${m})" filter="url(#v-${m}-${b})" ${ek}/>`;
const el = (x, y, a, b, r = 0) => { const P = []; for (let i = 0; i < 12; i++) { const t = i * 30 * R, c = Math.cos(t) * a, s = Math.sin(t) * b; P.push([x + c * Math.cos(r * R) - s * Math.sin(r * R), y + c * Math.sin(r * R) + s * Math.cos(r * R)]); } return pz(P); };
const cizgi = (P, w, renk, o = 1) => `<path d="${pz(P, false)}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const T = (x, y, r) => { const c = Math.cos(r * R), s = Math.sin(r * R); return p => [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c]; };

/* ---- karakterler ---- */
const K = {
  lokum: { ad: 'Lokum', renk: '#EC6484', koyu: '#A93368', acik: '#FFB4B4', post: 'lokum', w: 46, h: 88, L: 66, bas: [5, -46], kol: [15, 13, 15], kolL: 66, bacak: [23, 19, 16], ayak: 1.02, iris: '#C2496E',
    govde: [[-18, -94], [16, -94], [35, -68], [47, -34], [43, -4], [24, 13], [-16, 13], [-38, 0], [-46, -30], [-36, -66]] },
  somun: { ad: 'Somun', renk: '#F2A33A', koyu: '#B85F24', acik: '#FFDF94', post: 'bal', w: 96, h: 138, L: 62, bas: [16, -36], kol: [32, 31, 26], kolL: 118, bacak: [46, 38, 30], ayak: 1.5, iris: '#9A5426',
    govde: [[-46, -148], [40, -148], [78, -112], [100, -62], [94, -12], [58, 20], [-44, 20], [-86, -8], [-96, -60], [-80, -112]] },
  boncuk: { ad: 'Boncuk', renk: '#4C8FE2', koyu: '#28499F', acik: '#A6D6FC', post: 'mavi', w: 60, h: 90, L: 36, bas: [5, -46], kol: [15, 19, 9], kolL: 72, bacak: [20, 15, 12], ayak: 1.14, iris: '#3E62C4',
    govde: [[-26, -98], [28, -98], [50, -68], [63, -34], [58, 2], [32, 20], [-24, 20], [-60, 8], [-64, -30], [-48, -70]] },
  yosun: { ad: 'Yosun', renk: '#4FAE84', koyu: '#1F6A6C', acik: '#A5E8B8', post: 'yosun', w: 58, h: 84, L: 52, bas: [6, -46], kol: [19, 18, 18], kolL: 78, bacak: [29, 24, 19], ayak: 1.12, iris: '#5E7A35',
    govde: [[-24, -90], [24, -90], [48, -64], [60, -32], [54, 0], [30, 16], [-22, 16], [-50, 2], [-60, -32], [-46, -66]] },
};

/* ---- yüz ---- */
const KOYU = '#33233F';
function goz(x, y, a, b, iris, o = {}) {
  const id = 'g' + (++sayac), eg = o.egim || 0, kp = o.kapak || 0, [dx, dy] = o.bak || [1.2, 0];
  const top = y - b + 2 * b * kp;
  return `<g><clipPath id="${id}"><path d="M${x - a * 2},${top - eg * a} Q${x},${top - (kp ? b * .12 : b * .6)} ${x + a * 2},${top + eg * a} V${y + b * 2} H${x - a * 2}Z"/></clipPath><g clip-path="url(#${id})">
  <ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${KOYU}"/><ellipse cx="${x + dx * .6}" cy="${y + b * .34 + dy}" rx="${a * .78}" ry="${b * .58}" fill="${iris}"/><ellipse cx="${x + dx * .6}" cy="${y + b * .62 + dy}" rx="${a * .52}" ry="${b * .26}" fill="#fff" opacity=".34"/>
  <ellipse cx="${x + dx}" cy="${y - b * .06 + dy}" rx="${a * .56}" ry="${b * .56}" fill="${KOYU}"/></g>
  <ellipse cx="${x - a * .3 + dx}" cy="${y - b * .36 + dy + kp * b * .7}" rx="${a * .36}" ry="${b * .3 * (1 - kp * .4)}" fill="#fff"/><circle cx="${x + a * .4 + dx}" cy="${y + b * .36}" r="${a * .17}" fill="#fff" opacity=".9"/>
  ${kp ? cizgi([[x - a * 1.12, top - eg * a * .56], [x, top - b * .06], [x + a * 1.12, top + eg * a * .56]], a * .3, KOYU) : ''}</g>`;
}
const kas = (x, y, u, eg, kav, renk, w = 5) => cizgi([[x - u, y - eg], [x, y - kav], [x + u, y + eg]], w, renk);
function gozler(k, y, P) { // P: {sol:[x,y], sag:[x,y], a, b, kas}
  const [x1, y1] = P.sol, [x2, y2] = P.sag, { a, b } = P, f = P.uzak || .92, kr = P.kas, u = a * .95, ky = b + a * .75;
  if (y === 'sikis') return goz(x1, y1, a * 1.06, b * 1.04, k.iris, { bak: [2, -1.5] }) + goz(x2, y2, a * f * 1.06, b * 1.04, k.iris, { bak: [2, -1.5] }) + kas(x1 - 1, y1 - ky, u, -5.5, 2, kr) + kas(x2 + 1, y2 - ky, u * .9, 5.5, 2, kr);
  if (y === 'agla') return goz(x1, y1, a * 1.08, b * .96, k.iris, { bak: [0, 2], kapak: .12, egim: -.35 }) + goz(x2, y2, a * f * 1.08, b * .96, k.iris, { bak: [0, 2], kapak: .12, egim: .35 }) + kas(x1 - 1, y1 - ky, u, -7, 1, kr) + kas(x2 + 1, y2 - ky, u * .9, 7, 1, kr) + [[x1 - a * .3, y1 + b, 1], [x2 + a * .3, y2 + b, .9]].map(q => damla(q[0], q[1] + 9, q[2] * 1.05)).join('');
  if (y === 'kizgin') return goz(x1, y1, a * 1.04, b, k.iris, { kapak: .2, egim: .42, bak: [2.4, 0] }) + goz(x2, y2, a * f, b, k.iris, { kapak: .2, egim: -.42, bak: [2.4, 0] }) + kas(x1 + 2, y1 - ky + 5, u * 1.1, 5, -1, kr, 6) + kas(x2 - 1, y2 - ky + 5, u, -5, -1, kr, 6);
  if (y === 'gergin') { const s = a * .9, g = (x, yy, q) => cizgi([[x - s * q, yy - s * .75], [x + s * .62 * q, yy + 1]], a * .42, KOYU) + cizgi([[x + s * .62 * q, yy + 1], [x - s * q, yy + s * .7]], a * .42, KOYU); return g(x1, y1, 1) + g(x2, y2, -1) + kas(x1 + 1, y1 - ky + 7, u, 5, -1, kr, 6) + kas(x2, y2 - ky + 7, u * .95, -5, -1, kr, 6); }
  if (y === 'uzgun') return goz(x1, y1, a, b, k.iris, { bak: [-1, 3.5], kapak: .24, egim: -.3 }) + goz(x2, y2, a * f, b, k.iris, { bak: [-1, 3.5], kapak: .24, egim: .3 }) + kas(x1 - 1, y1 - ky + 3, u * .95, -5.5, 1, kr) + kas(x2 + 1, y2 - ky + 3, u * .86, 5.5, 1, kr);
  if (y === 'uyku') { const g = (x, yy, q) => cizgi([[x - a * q, yy + 1], [x - a * .5 * q, yy + b * .36], [x, yy + b * .46], [x + a * .5 * q, yy + b * .36], [x + a * q, yy + 1]], a * .36, KOYU); return g(x1, y1, 1.05) + g(x2, y2, f) + kas(x1, y1 - ky + 4, u * .85, 1, 2, kr) + kas(x2, y2 - ky + 4, u * .8, -1, 2, kr); }
  if (y === 'mutlu') { const g = (x, yy, q) => cizgi([[x - a * q, yy + b * .28], [x - a * .55 * q, yy - b * .22], [x, yy - b * .4], [x + a * .55 * q, yy - b * .22], [x + a * q, yy + b * .28]], a * .4, KOYU); return g(x1, y1, 1.08) + g(x2, y2, f) + kas(x1, y1 - ky - 2, u, 1, 4, kr) + kas(x2, y2 - ky - 2, u * .9, -1, 4, kr); }
  return goz(x1, y1, a, b, k.iris) + goz(x2, y2, a * f, b, k.iris) + kas(x1, y1 - ky, u * .85, 1.5, 3, kr) + kas(x2, y2 - ky, u * .8, -1.5, 3, kr);
}
function agiz(x, y, s, t) {
  const id = 'a' + (++sayac), g = (d, ic) => `<g transform="translate(${x},${y}) scale(${s})"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#agiz)"/><g clip-path="url(#${id})">${ic}</g></g>`;
  if (t === 'sikis') return `<g transform="translate(${x},${y}) scale(${s})">${cizgi([[-9, 3], [-5, -1.5], [0, 2.5], [5, -1.5], [9, 3]], 3.6, '#6B2B48')}</g>`;
  if (t === 'uzgun') return `<g transform="translate(${x},${y}) scale(${s})">${cizgi([[-9, 5], [-5, .5], [0, -1.5], [5, .5], [9, 5]], 3.6, '#6B2B48')}</g>`;
  if (t === 'kizgin') return g('M-15,-3 C-8,-8 9,-9 16,-5 C20,6 14,20 2,21 C-10,21 -18,8 -15,-3Z', '<ellipse cx="2" cy="19" rx="11" ry="8" fill="#FF8A92"/><path d="M-20,-14 H22 V-2 Q2,1 -20,0Z" fill="#fff"/>');
  if (t === 'agla') return g('M-15,15 C-17,0 -8,-9 2,-9 C13,-9 20,1 18,15 C9,10 -5,10 -15,15Z', '<ellipse cx="2" cy="17" rx="11" ry="7" fill="#FF8A92"/>');
  if (t === 'gergin') return g('M-17,-2 C-16,-9 17,-10 18,-3 C19,8 15,12 8,12 C0,13 -8,13 -13,11 C-17,9 -18,4 -17,-2Z', '<rect x="-22" y="-14" width="46" height="30" fill="#FFFDF6"/><path d="M-22,2 Q1,4 24,1" stroke="#D9A9B0" stroke-width="2" fill="none"/><path d="M-9,-12V16M0,-12V16M9,-12V16" stroke="#E3C2C4" stroke-width="1.600"/>');
  if (t === 'mutlu') return g('M-19,-5 C-8,-2 9,-3 20,-7 C22,10 12,24 1,24 C-11,24 -19,10 -19,-5Z', '<ellipse cx="2" cy="22" rx="13" ry="10" fill="#FF8A92"/><path d="M-22,-12 H24 V-1 Q2,5 -22,1Z" fill="#fff"/>');
  return `<g transform="translate(${x},${y}) scale(${s})">${cizgi([[-9, -2], [-5, 3], [0, 0], [5, 3], [10, -3]], 3.4, '#7A3350')}</g>`;
}
const allik = (x, y, a, b, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#allik)" opacity="${o}"/>`;
const damla = (x, y, s, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M0,-12 C3,-5 8,0 8,6 A8,8 0 0 1 -8,6 C-8,0 -3,-5 0,-12Z" fill="url(#damla)"/><ellipse cx="-3" cy="5" rx="2" ry="3.500" fill="#fff" opacity=".9"/></g>`;

function kafa(ad, y, poz) {
  const k = K[ad]; let s = '', on = '', bd = ''; const ALL = ic => { const i = 'y' + (++sayac); return `<clipPath id="${i}"><path d="${bd}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
  const sis = y === 'sikis';                       // yanak şişirme
  if (ad === 'lokum') {
    const E = { bekle: [[-26, -46, -48, -130, -112, -132], [22, -50, 54, -140, -6, -178]], tekme: [[-30, -44, -80, -112, -150, -108], [8, -52, -30, -146, -96, -172]], omuz: [[-34, -42, -92, -92, -160, -70], [4, -54, -46, -138, -122, -138]], kazan: [[-28, -46, -62, -128, -46, -196], [24, -50, 66, -122, 92, -182]], portre: [[-26, -46, -50, -120, -34, -176], [22, -50, 52, -118, 60, -172]] }[poz];
    s += '<g data-p="kulaklar">' + E.map((e, i) => { const A = [e[0], e[1]], B = [e[2], e[3]], C = [e[4], e[5]]; return yuzey(uzuv(A, B, C, [15, 25, 14]), 'lokum', 'm') + yuzey(uzuv(ara(A, B, .22), ara(B, C, .04), ara(B, C, .84), [6, 13.5, 6]), 'pembe', 's', 'opacity=".9"'); }).join('') + '</g>';
    const c = sis ? 9 : 0;
    bd = pz([[-6, -66], [32, -58], [58, -30], [72 + c, 10], [66 + c, 42], [30, 62], [-20, 63], [-58 - c, 48], [-75 - c, 24], [-70, -6], [-58, -34], [-36, -58]]); s += yuzey(bd, 'lokum', 'l');
    s += yuzey(pz([[-22, -60], [-14, -74], [4, -80], [24, -74], [38, -56], [40, -38], [28, -46], [22, -32], [10, -46], [0, -36], [-6, -50]]), 'sut', 's');
    s += ALL(allik(-34, 34, 23, 17) + allik(61, 32, 16, 15));
    s += `<path d="${el(20, 34, 25, 17)}" fill="#FFFaf2" opacity=".75" filter="url(#y3)"/>`;
    s += gozler(k, y, { sol: [-14, 8], sag: [50, 7], a: 14.5, b: 19, kas: '#C98088' });
    s += yuzey(pz([[13, 22], [21, 19.5], [30, 22], [27, 29], [21.500, 32], [16, 29]]), 'pembe', 's');
    s += agiz(21, y === 'sakin' ? 38 : 42, y === 'sikis' ? .85 : .8, y);
    if (sis) on += damla(-30, 24, .62) + damla(70, -34, .8, 14) + damla(-76, -26, .95, -16);
  }
  if (ad === 'somun') {
    s += '<g data-p="kulaklar">' + yuzey(el(-64, -56, 31, 30), 'bal') + yuzey(el(-62, -52, 18, 17), 'tahin', 's') + yuzey(el(66, -58, 27, 28), 'bal') + yuzey(el(65, -54, 15, 16), 'tahin', 's') + '</g>';
    const c = sis ? 9 : 0;
    bd = pz([[-2, -78], [46, -70], [80, -40], [95 + c, 6], [88 + c, 46], [48, 74], [-18, 78], [-72 - c, 60], [-96 - c, 22], [-90, -22], [-66, -58], [-34, -74]]); s += yuzey(bd, 'bal', 'l');
    s += yuzey(pz([[-20, -70], [-14, -90], [6, -104], [30, -100], [16, -92], [14, -82], [30, -84], [24, -68], [4, -62]]), 'bal', 's');
    s += ALL(allik(-52, 34, 28, 20, .9) + allik(83, 34, 16, 18, .9));
    s += yuzey(pz([[2, 12], [28, 4], [56, 12], [68, 34], [56, 56], [26, 64], [-4, 56], [-14, 34]]), 'tahin', 'm');
    s += gozler(k, y, { sol: [-24, 4], sag: [66, 1], a: 13.5, b: 17.5, kas: '#9A4B2C' });
    s += yuzey(pz([[14, 9], [30, 5], [46, 9], [44, 20], [31, 27], [17, 20]]), 'burun', 's') + `<ellipse cx="25" cy="11.500" rx="6" ry="2.600" fill="#fff" opacity=".65"/>`;
    s += agiz(30, y === 'sakin' ? 37 : 42, .95, y);
    if (sis || y === 'gergin') on += damla(-78, -46, 1.1, -18) + damla(98, -40, .9, 18);
  }
  if (ad === 'boncuk') {
    const c = sis ? 8 : 0;
    s += yuzey(pz([[-14, -58], [-30, -72], [-46, -78], [-28, -84], [-14, -78], [-20, -94], [-32, -106], [-8, -100], [4, -82], [18, -92], [20, -74], [14, -56]]), 'mavi', 's');
    bd = pz([[0, -68], [42, -58], [68, -28], [76 + c, 12], [66 + c, 46], [26, 64], [-24, 64], [-64 - c, 46], [-76 - c, 12], [-68, -28], [-42, -58]]); s += yuzey(bd, 'mavi', 'l');
    s += yuzey(pz([[20, -20], [36, -38], [58, -32], [70, -4], [70 + c, 26], [54, 50], [18, 58], [-20, 54], [-42 - c, 32], [-42, 0], [-26, -30], [0, -38]]), 'sut', 'm');
    s += ALL(allik(-22, 32, 20, 15) + allik(63, 31, 13, 14));
    s += gozler(k, y, { sol: [-8, 4], sag: [50, 3], a: 14, b: 18, kas: '#2C4796' });
    if (y === 'kizgin' || y === 'mutlu' || y === 'agla') s += `<path d="${pz([[8, 24], [24, 20], [40, 24], [38, 44], [25, 53], [12, 44]])}" fill="url(#agiz)"/><ellipse cx="25" cy="43" rx="9" ry="7" fill="#FF8A92"/>` + yuzey(pz([[10, 40], [16, 47], [25, 50], [34, 47], [39, 40], [38, 50], [26, 58], [13, 51]]), 'turuncu', 's') + yuzey(pz([[3, 25], [13, 15], [25, 12], [37, 15], [46, 25], [36, 28], [26, 32], [14, 28]]), 'turuncu', 's');
    else s += yuzey(pz([[8, 30], [24, 27], [42, 30], [34, 39], [25, 42], [15, 39]]), 'turuncu', 's') + yuzey(pz([[4, 24], [14, 16], [25, 13], [37, 16], [46, 24], [38, 31], [26, 35], [12, 31]]), 'turuncu', 's') + cizgi([[7, 27], [16, 32], [26, sis ? 29 : 34], [36, 32], [43, 27]], 2.2, '#B8452F', .8);
    if (sis) on += damla(-28, 20, .6) + damla(74, -40, .85, 16) + damla(-74, -36, 1, -16);
  }
  if (ad === 'yosun') {
    const kul = (x, yy, r, q) => { const P = []; for (let i = 0; i < 16; i++) { const t = i / 16 * 2 * Math.PI, dis = Math.cos(t) * q > .25 && Math.sin(t) > -.5; P.push([x + Math.cos(t) * r * (dis && i % 2 ? 1.16 : 1), yy + Math.sin(t) * r * .95 * (dis && i % 2 ? 1.12 : 1)]); } return yuzey(pz(P), 'yosun') + yuzey(pz(P.map(p => [x + (p[0] - x) * .62 - q * 2, yy + (p[1] - yy) * .6 + 4])), 'toz', 's'); };
    const e = { omuz: 6, kazan: -10, bekle: 10 }[poz] || 0;
    s += '<g data-p="kulaklar">' + kul(-88, -34 + e, 46, -1) + kul(92, -38 + e, 40, 1) + '</g>';
    const c = sis ? 9 : 0;
    bd = pz([[-2, -72], [48, -62], [80, -32], [92 + c, 8], [80 + c, 44], [40, 68], [-22, 70], [-72 - c, 52], [-93 - c, 18], [-86, -22], [-56, -58]]); s += yuzey(bd, 'yosun', 'l');
    s += yuzey(pz([[-22, -64], [-26, -80], [-10, -76], [-4, -90], [8, -78], [22, -86], [24, -72], [38, -72], [30, -56], [4, -52]]), 'yosun', 's');
    s += `<path d="${el(20, 46, 44, 20)}" fill="#FFF8E6" opacity=".85" filter="url(#y7)"/>`;
    s += ALL(allik(-46, 34, 25, 17, .95) + allik(78, 32, 14, 16, .95));
    s += gozler(k, y, { sol: [-22, 5], sag: [62, 3], a: 13.5, b: 17.5, kas: '#4C6B74' });
    s += yuzey(pz([[20, -16], [33, -10], [39, 6], [36, 22], [21, 28], [6, 22], [2, 6], [8, -10]]), 'burun', 'm') + `<ellipse cx="14" cy="-3" rx="5" ry="8" fill="#fff" opacity=".42" transform="rotate(18 14 -3)"/>`;
    s += agiz(21, y === 'sakin' ? 38 : 42, .84, y);
    if (sis || y === 'gergin') on += damla(-70, -56, 1, -18) + damla(82, -58, .85, 18);
  }
  return s + on;
}

/* ---- uçlar ---- */
function ayak(ad, p, rot, yon = 1) { // bilek p'de, burun sağa
  const s = K[ad].ayak, P = { boncuk: 1 }[ad], D = P ? [[-16, -8], [0, -15], [22, -17], [43, -21], [52, -14], [44, -6], [58, -2], [58, 7], [45, 9], [46, 18], [28, 20], [-6, 17], [-20, 8]] : ad === 'lokum' ? [[-19, -10], [0, -16], [22, -9], [42, -5], [49, 6], [38, 15], [0, 16], [-19, 13], [-24, 2]] : [[-20, -10], [0, -17], [20, -12], [35, -5], [39, 7], [28, 15], [0, 16], [-19, 14], [-24, 2]];
  const post = P ? 'turuncu' : K[ad].post, tr = `translate(${n1(p[0])},${n1(p[1])}) rotate(${rot}) scale(${s * yon},${s})`, ko = M[post][1], u = ad === 'lokum' ? 8 : P ? 6 : 0;
  return `<g transform="${tr}">${yuzey(pz(D), post, 's')}${cizgi([[26 + u, -2], [29 + u, 2], [29 + u, 7]], 2.2, ko, .55)}${cizgi([[17 + u, -3], [20 + u, 2], [20 + u, 7]], 2.2, ko, .55)}</g>`;
}
function pati(ad, C, B, y = 1) { // el: başparmak + iki yumuşak parmak çizgisi
  if (ad === 'boncuk') return '';
  const k = K[ad], r = k.kol[2] * 1.12, a = Math.atan2(C[1] - B[1], C[0] - B[0]) / R, q = T(C[0], C[1], a), F = (P) => P.map(p => q([p[0] * r, p[1] * r * y]));
  return yuzey(pz(F([[-.7, -.86], [.1, -1.06], [.95, -.86], [1.32, -.1], [1.05, .72], [.5, .98], [.2, 1.36], [-.3, 1.36], [-.5, .95], [-.85, .7]])), k.post, ad === 'somun' ? 'm' : 's')
    + cizgi(F([[.72, -.36], [1.02, -.36], [1.2, -.32]]), r * .11, M[k.post][1], .5) + cizgi(F([[.72, .14], [1.02, .16], [1.2, .18]]), r * .11, M[k.post][1], .5);
}
/* ---- pozlar ---- */
function pozVer(k, ad) { const { w, h, L, kolL: q } = k; return {
  bekle: { kalca: [-4, -L - 4], rot: 9, bas: -5, yuz: 'sikis', ayakA: [w * .30, -16 * k.ayak, 0, 1], ayakO: [w * .34 + 6, -14 * k.ayak, 2, -1], dizA: [w * .55, -L * .62], dizO: [w * .02, -L * .5], elA: [w * .62, -h * .24], elO: [w * .34, -h * .16], dA: 14, dO: 24 },
  tekme: { kalca: [-6, -L - 8], rot: -20, bas: 12, yuz: 'kizgin', ayakA: [-w * .18, -16 * k.ayak, 0, 1], ayakO: [w * .82 + L * 1.12 + 8, -L * 1.35 - h * .3, -70, 1], dizA: [w * .12, -L * .5], dizO: [w * .92, -L * 1.0 - h * .04], elAw: [q * .86, -q * .52], elOw: [-q * .72, q * .5], dA: 16, dO: -14 },
  omuz:  { kalca: [-w * .22, -L - 2], rot: 24, bas: -6, yuz: 'gergin', ayakA: [w * .62, -16 * k.ayak, 0, 1], ayakO: [-w * .72 - L * .75, -17 * k.ayak - 6, 24, 1], dizA: [w * .62, -L * .75], dizO: [-w * .5, -L * .55], elA: [-w * .9, -h * .3], elO: [w * .98, -h * .22], dA: -20, dO: -30, kolOn: true },
  kazan: { kalca: [0, -L - 40], rot: -7, bas: 7, yuz: 'mutlu', ayakA: [w * .72 + 10, -46, -22, 1], ayakO: [-w * .6 - 14, -32, 38, 1], dizA: [w * .62, -L * .9 - 30], dizO: [-w * .66, -L * .75 - 34], elAw: ad === 'yosun' ? [q * 1.12, -q * .34] : [q * .82, -q * .8], elOw: ad === 'yosun' ? [-q * 1.2, -q * .22] : [-q * .84, -q * .78], dA: 20, dO: -20 },
}; }

function ciz(ad, poz = 'bekle', degis) {
  const k = K[ad], tp = pozVer(k, ad)[poz], p = Object.assign({}, tp, degis ? degis(tp, k) : {}), { w, h } = k, B = T(p.kalca[0], p.kalca[1], p.rot), post = k.post, id = 'k' + (++sayac);
  const omA = B([w * .56, -h * .80]), omO = B([-w * .56, -h * (poz === 'bekle' ? .66 : .76)]);
  if (poz === 'omuz') { const o = B([w * .5, -h * .66]); omO[0] = o[0]; omO[1] = o[1]; }
  const eA = p.elAd || (p.elA ? B(p.elA) : [omA[0] + p.elAw[0], omA[1] + p.elAw[1]]), eO = p.elOd || (p.elO ? B(p.elO) : [omO[0] + p.elOw[0], omO[1] + p.elOw[1]]);
  const dirsek = (a, b, d) => { const m = ara(a, b, .5), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, f = d * k.kolL / 66; return [m[0] - (b[1] - a[1]) / L * f, m[1] + (b[0] - a[0]) / L * f]; };
  const dA = dirsek(omA, eA, p.dA), dO = dirsek(omO, eO, p.dO);
  const kalA = B([w * .4, -4]), kalO = B(poz === 'tekme' ? (ad === 'boncuk' ? [-w * .2, 3] : [w * .16, -h * .06]) : [-w * .38, -4]);
  const kolCiz = (A, D, C, y, ad2) => { let s;
    if (ad === 'somun') s = pati(ad, C, D, y) + yuzey(uzuv(A, D, C, [k.kol[0], k.kol[1], k.kol[2]], 0, .86, 3, true), 'erik', 'm') + yuzey(uzuv(A, D, C, k.kol, .74, .87, 6, true), 'krem', 's');
    else { s = yuzey(uzuv(A, D, C, k.kol), post, 'm') + pati(ad, C, D, y); }
    return `<g data-p="${ad2}">${s}</g>`; };
  const bacakCiz = (A, D, a, ad2) => { const C = [a[0], a[1]]; let s = (poz === 'tekme' && ad2 === 'bacakOn' ? '' : ayak(ad, C, a[2], a[3])) + yuzey(uzuv(A, D, C, k.bacak), ad === 'boncuk' ? 'mavi' : post, 'm') + (poz === 'tekme' && ad2 === 'bacakOn' ? ayak(ad, C, a[2], a[3]) : '');
    if (ad === 'lokum') s += yuzey(uzuv(A, D, C, k.bacak, 0, .56, 5, true), 'ahududu', 'm');
    return `<g data-p="${ad2}">${s}</g>`; };
  const G = P => pz(P.map(B)), gd = G(k.govde);
  /* gövde + giysi */
  let gov = '';
  if (ad === 'lokum') {
    gov = yuzey(el(...B([-w * 1.02, -10]), 17, 16), 'sut', 's') + yuzey(gd, post, 'm')
      + yuzey(G([[-24, -62], [0, -58], [26, -62], [41, -56], [52, -32], [48, -2], [28, 17], [-18, 17], [-43, 2], [-51, -30], [-42, -56]]), 'ahududu', 'm')
      + yuzey(G([[-14, -78], [10, -76], [32, -78], [38, -56], [32, -40], [8, -36], [-14, -40], [-18, -56]]), 'ahududu', 's')
      + yuzey(G([[-3, -56], [10, -54], [22, -56], [22, -42], [10, -36], [-3, -42]]), 'pembe', 's')
      + [[-12, -72], [31, -72]].map(q => { const c = B(q); return yuzey(el(c[0], c[1], 5.5, 5.5), 'sari', 's'); }).join('');
  } else if (ad === 'somun') {
    const cz = [], ser = (y0, y1, m) => { const P = []; for (let i = 0; i <= 6; i++) { const t = -1.1 + 2.2 * i / 6; P.push([t * 100, y0 + (1 - t * t) * 13]); } for (let i = 6; i >= 0; i--) { const t = -1.1 + 2.2 * i / 6; P.push([t * 100, y1 + (1 - t * t) * 13]); } return `<path d="${G(P)}" fill="${m}"/>`; };
    gov = yuzey(gd, 'bal', 'm') + `<clipPath id="${id}s"><path d="${gd}"/></clipPath>`;
    const kaz = G([[-50, -152], [44, -152], [82, -114], [104, -62], [100, -22], [70, 2], [0, 12], [-68, 2], [-96, -20], [-100, -60], [-84, -114]]);
    gov += yuzey(kaz, 'erik', 'l') + `<clipPath id="${id}k"><path d="${kaz}"/></clipPath><g clip-path="url(#${id}k)" opacity=".92">${ser(-86, -66, '#FFE6C0')}${ser(-60, -52, '#F2A33A')}<path d="${kaz}" fill="url(#ortu)"/></g>`;
    gov += yuzey(G([[-93, -24], [-60, -8], [0, 1], [62, -8], [97, -24], [99, -8], [68, 12], [0, 22], [-66, 12], [-96, -6]]), 'krem', 's');
    for (let i = -5; i <= 5; i++) gov += cizgi([B([i * 16, -1 - Math.abs(i) ** 1.7 * .9]), B([i * 15.6, 14 - Math.abs(i) ** 1.7 * .9])], 2, '#CF9F98', .55);
  } else if (ad === 'boncuk') {
    gov = yuzey(G([[-50, -8], [-74, 4], [-84, 0], [-70, 18], [-40, 18]]), 'mavi', 's') + yuzey(gd, 'mavi', 'm') + yuzey(G([[0, -88], [36, -78], [52, -44], [50, -6], [30, 14], [-4, 16], [-26, -4], [-28, -44], [-18, -76]]), 'sut', 'm');
  } else {
    gov = yuzey(gd, post, 'm') + `<path d="${G([[2, -74], [34, -66], [46, -34], [40, -4], [18, 6], [-8, 2], [-20, -30], [-14, -62]])}" fill="#EDF1DF" opacity=".85" filter="url(#y3)"/>`
      + yuzey(uzuv(B([-30, -84]), B([-6, -52]), B([-44, -18]), [7, 7, 6]), 'yaprak', 's') + yuzey(uzuv(B([34, -84]), B([54, -56]), B([50, -20]), [6, 6, 5]), 'yaprak', 's');
  }
  const canta = ad === 'yosun' ? `<g data-p="canta">${yuzey(G([[-44, -92], [-72, -100], [-102, -88], [-112, -48], [-106, -8], [-80, 6], [-44, 2], [-30, -40]]), 'yaprak', 'm')}${yuzey(G([[-60, -46], [-88, -50], [-117, -42], [-120, -18], [-110, 0], [-84, 4], [-60, -4]]), 'turuncu', 's')}${yuzey(G([[-40, -94], [-74, -104], [-106, -90], [-116, -62], [-92, -54], [-50, -58]]), 'krem', 's')}${yuzey(el(...B([-94, -56]), 6, 7), 'sari', 's')}</g>` : '';
  /* baş */
  const N = B([0, -h]), hr = p.rot * .35 + p.bas, H = [N[0] + k.bas[0] + (poz === 'omuz' ? -w * .16 : 0), N[1] + k.bas[1] + (poz === 'omuz' ? 4 : 0)];
  const bas = `<g data-p="kafa" transform="translate(${n1(H[0])},${n1(H[1])}) rotate(${n1(hr)})">${kafa(ad, p.yuz, poz)}</g>`;
  const atki = ad === 'boncuk' ? (() => { const g = poz === 'bekle', u = poz === 'kazan'; const e0 = B([-40, -92]), e1 = g ? [e0[0] - 18, e0[1] + 26] : [e0[0] - 40, e0[1] + (u ? 6 : -10)], e2 = g ? [e0[0] - 14, e0[1] + 62] : [e0[0] - 84, e0[1] + (u ? -34 : 12)];
    return { arka: `<g data-p="atki-uc">${yuzey(uzuv(e0, e1, e2, [11, 16, 18], 0, 1, 0, true), 'sari', 'm')}${yuzey(uzuv(e0, e1, e2, [11, 16, 18], .7, .8, .5, true), 'turuncu', 's')}</g>`, on: `<g data-p="atki">${yuzey(G([[-56, -96], [-30, -84], [6, -80], [40, -86], [60, -100], [62, -82], [44, -66], [6, -58], [-34, -62], [-60, -78]]), 'sari', 'm')}${yuzey(el(...B([-38, -78]), 15, 16), 'sari', 's')}</g>` }; })() : { arka: '', on: '' };
  /* temas gölgeleri */
  const ko = M[ad === 'somun' ? 'erik' : ad === 'lokum' ? 'ahududu' : post][1];
  const temas = `<clipPath id="${id}"><path d="${gd}"/></clipPath><g clip-path="url(#${id})"><ellipse cx="${n1(H[0])}" cy="${n1(H[1] + 34)}" rx="${w * .98}" ry="${ad === 'somun' ? 56 : 40}" fill="${ko}" opacity=".5" filter="url(#y7)"/><path d="${uzuv(omO, dO, eO, k.kol)}" transform="translate(5,8)" fill="${ko}" opacity=".45" filter="url(#y3)"/></g>`;
  const kolA = kolCiz(omA, dA, eA, poz === 'kazan' ? 1 : -1, 'kolArka'), kolO = kolCiz(omO, dO, eO, poz === 'kazan' ? -1 : poz === 'tekme' ? 1 : -1, 'kolOn');
  const bA = bacakCiz(kalA, p.dizA, p.ayakA, 'bacakArka'), bO = bacakCiz(kalO, p.dizO, p.ayakO, 'bacakOn');
  const arka = poz === 'bekle' ? '' : kolA;
  return `<g data-karakter="${ad}" data-poz="${poz}">${canta}${atki.arka}${arka}${bA}${poz === 'tekme' ? '' : bO}<g data-p="govde">${gov}${temas}</g>${poz === 'tekme' ? bO : ''}${poz === 'bekle' ? kolA : ''}${p.kolOn ? '' : kolO}${atki.on}${bas}${p.kolOn ? kolO : ''}</g>`;
}
kok.Dost = { ciz, portre: ad => `<g>${kafa(ad, 'sakin', 'portre')}</g>`, tanimlar, bilgi: K, malzeme: M, yardim: { pz, el, uzuv, yuzey, cizgi, damla, goz, gozler, agiz, allik, kas, ara } };
})(typeof window !== 'undefined' ? window : globalThis);
