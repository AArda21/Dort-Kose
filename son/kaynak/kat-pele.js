/* Yıldız: Pele — kar beyazı ERKEK pomeranian, topa bayılır. karakter.js ve rig.js'ten sonra yüklenir. */
(function () {
'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, damla, gozler, allik, agiz } = D.yardim, R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10;
let say = 0;
D.yeniMalzeme({
  pele_tuy: ['#FDFEFF', '#C3CFEA', '#FFFFFF', '#FFFFFF'], pele_koyu: ['#E6EDF9', '#97A8D2', '#E3EBF8', '#C3D0EA'], pele_govde: ['#FBFDFF', '#AEBCDF', '#FFFFFF', '#CFDAF0'],
  pele_krem: ['#FFFDF8', '#CDC6D6', '#FFFFFF', '#E4E0EA'], pele_yuz: ['#FFFFFF', '#D2DBF0', '#FFFFFF', '#FFFFFF'], pele_kulak: ['#F2B3A8', '#C97F80', '#FFD6D8', '#FFE9E6'],
  pele_burun: ['#241A28', '#0C0712', '#5E5064', '#8A7A90'], pele_dil: ['#FF8594', '#D24468', '#FFB9BC', '#FFD9D6'], pele_tasma: ['#2F6FE0', '#173A94', '#86B4FF', '#C6DCFF'], pele_kas: ['#7282AC', '#4A5884', '#93A3CB', '#B4C2E2'], pele_altin: ['#FFC636', '#C8691C', '#FFF0A2', '#FFFADC'],
});
/* ---- tüy araçları ---- */
const kirp = (d, ic) => { const i = 'pele' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
const yumusak = (d, r, o = 1, f = 'y3') => `<path d="${d}" fill="${r}" opacity="${o}" filter="url(#${f})"/>`;
const boya = (d, r, o = 1) => `<path d="${d}" fill="${r}" opacity="${o}"/>`;
/* saat yönünde vadiler [x,y,boy,yön]: her parça dışa kabaran, ucu yöne yatan yumuşak tutam (boy 0: düz kenar) */
const tuyYol = V => { const f = p => `${n1(p[0])},${n1(p[1])}`; let d = 'M' + f(V[0]);
  V.forEach((A, i) => { const C = V[(i + 1) % V.length], l = A[2], y = A[3] === undefined ? 1 : A[3]; if (!l) { d += 'L' + f(C); return; }
    const c = Math.hypot(C[0] - A[0], C[1] - A[1]) || 1, t = [(C[0] - A[0]) / c, (C[1] - A[1]) / c], n = [t[1], -t[0]], q = (u, h) => { const s = y > 0 ? u : 1 - u; return [A[0] + t[0] * c * s + n[0] * l * h, A[1] + t[1] * c * s + n[1] * l * h]; };
    const T0 = q(.88, 1), T1 = q(1.02, .74), a = [q(.0, .56), q(.42, .98)], b = [q(.985, .46), q(.97, .2)];
    d += y > 0 ? `C${f(a[0])} ${f(a[1])} ${f(T0)}Q${f(q(1.0, .98))} ${f(T1)}C${f(b[0])} ${f(b[1])} ${f(C)}` : `C${f(b[1])} ${f(b[0])} ${f(T1)}Q${f(q(1.0, .98))} ${f(T0)}C${f(a[1])} ${f(a[0])} ${f(C)}`; });
  return d + 'Z'; };
/* tepeden iki yana aşağı taranmış kabarık halka */
const halka = (cx, cy, rx, ry, alt, n, boy, faz = 0) => { const V = []; for (let i = 0; i < n; i++) { const j = Math.sin(i * 2.4 + faz) * .24, a = (i + j) / n * 360 - 90, c = Math.cos(a * R), s = Math.sin(a * R), m = ((i + .5) / n) < .5 ? 1 : -1, u = .78 + .34 * Math.abs(Math.sin(i * 1.7 + faz + 1)); V.push([cx + c * rx, cy + s * (s > 0 ? alt : ry), boy * u * (i === 0 || i === n - 1 ? .7 : 1), m]); } return tuyYol(V); };
/* incelen iç tüy telleri: [x,y,açı,boy,en,kıvrım] — tek yolda toplanır */
const teller = (L, r, o) => `<path d="${L.map(([x, y, a, l, w = 5, k = .18]) => { const c = Math.cos(a * R), s = Math.sin(a * R), p = (u, v) => `${n1(x + c * u - s * v)},${n1(y + s * u + c * v)}`; return `M${p(0, 0)}Q${p(l * .5, l * k + w * .6)} ${p(l, l * k * .2)}Q${p(l * .5, l * k - w * .6)} ${p(0, 0)}Z`; }).join('')}" fill="${r}" opacity="${o}"/>`;
const yer = (x, y, r, ic, o = 1) => `<g transform="translate(${n1(x)},${n1(y)}) rotate(${n1(r)}) scale(${o})">${ic}</g>`;
const sal = (q, g = 1, f = 0) => { const c = q[0], i = +q[1] || 0, d = n => Math.sin(i / n * Math.PI * 2 + f) * g; return c === 'b' || c === 'r' ? d(6) : c === 'k' || c === 'n' ? d(4) : c === 't' ? [-.2, .4, 1, 1.1][i] * g : c === 's' ? [0, -.6, .6][i] * g : 'gmi'.includes(c) ? (i % 2 ? 1 : -1) * g : 'cjduhz'.includes(c) ? (i ? -.6 : .6) * g : 0; };
const geri = q => !q ? [0, 0] : q[0] === 'u' ? [18, 5] : 'sc'.includes(q[0]) ? [-12, -8] : [0, 0];
const basta = (k, B, q, ic) => { const p = D.pozAl(k, q), N = B([0, -k.h]), om = p.tur === 'omuz'; const g = geri(q); return yer(N[0] + k.bas[0] + (om ? -k.w * .16 : 0) + g[0], N[1] + k.bas[1] + (om ? 4 : 0) + g[1], p.rot * .35 + p.bas, ic); };

const LAV = '#A6B6DC', arkaYele = () => { const d = halka(5, -2, 86, 90, 68, 17, 13, .4); return yuzey(d, 'pele_koyu', 'l') + kirp(d, teller([[-66, -28, 196, 18], [-70, 10, 168, 16], [-60, 42, 140, 20], [74, -30, -20, 18, 5, -.18], [78, 6, 10, 16, 5, -.18], [68, 40, 38, 20, 5, -.18]], '#8FA1CE', .3)); };
/* ponpon yelpaze kuyruk: kök (0,0), yukarı açılır */
const kuyruk = () => { const dis = tuyYol([[-10, 4, 11, -1], [-32, -10, 13, 1], [-52, -28, 15, 1], [-66, -52, 15, 1], [-70, -80, 16, 1], [-58, -106, 16, 1], [-36, -122, 15, 1], [-10, -128, 15, 1], [16, -120, 14, 1], [36, -102, 13, 1], [46, -78, 12, 1], [44, -50, 9, 1], [30, -22, 0], [12, 4, 0]]);
  const orta = tuyYol([[-8, -2, 9, -1], [-30, -18, 12, 1], [-48, -42, 13, 1], [-54, -68, 14, 1], [-42, -92, 14, 1], [-18, -106, 13, 1], [8, -104, 12, 1], [26, -88, 11, 1], [34, -62, 9, 1], [24, -30, 0]]);
  const ic = tuyYol([[-4, -12, 8, -1], [-20, -28, 10, 1], [-34, -50, 11, 1], [-34, -70, 11, 1], [-16, -84, 11, 1], [6, -80, 10, 1], [18, -62, 8, 1], [14, -34, 0]]);
  return yuzey(dis, 'pele_koyu', 'l') + kirp(dis, teller([[-44, -76, 214, 22, 5], [-40, -100, 236, 20, 5], [-14, -114, 258, 18, 5], [14, -108, -68, 18, 5]], '#8FA1CE', .3)) + yuzey(orta, 'pele_tuy', 'l') + kirp(orta, teller([[-24, -34, 204, 20, 5], [-32, -58, 206, 20, 5], [-28, -84, 232, 18, 5], [-4, -92, 262, 16, 5], [16, -80, -64, 16, 5]], LAV, .4)) + yuzey(ic, 'pele_tuy', 'm') + kirp(ic, teller([[-12, -30, 222, 16, 5], [-14, -54, 230, 18, 5], [2, -60, 270, 18, 5]], LAV, .35)); };

const PELE = { id: 'pele', ad: 'Pele', kat: 'hayvan', alt: 'Yıldızlar', renk: '#27B8CC', koyu: '#0F6688', acik: '#A9EFF0', iris: '#4A2A1E', kas: '#66759F',
  w: 42, h: 62, L: 32, bas: [6, -40], kol: [14, 11, 9], kolL: 80, bacak: [17, 11, 9], ayak: .84, deri: 'pele_govde', ayakM: 'pele_krem',
  ayakCiz: (p, r, y) => `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(r)}) scale(${.86 * y},.86)">${yuzey(pz([[-16, -10], [0, -15], [17, -11], [30, -3], [32, 8], [23, 15], [-13, 15], [-19, 4]]), 'pele_krem', 's')}${cizgi([[17, 2], [19, 7], [18, 12]], 2.2, '#B79AC2', .8)}${cizgi([[25, 2], [27, 6], [26, 11]], 2.2, '#B79AC2', .8)}</g>`,
  bacakCiz(A, E, C) { const a = Math.atan2(E[1] - A[1], E[0] - A[0]) / R - 90; return yuzey(uzuv(A, E, C, this.bacak), 'pele_govde', 'm') + yuzey(uzuv(A, E, C, this.bacak, .74, 1, .6, true), 'pele_krem', 's')
    + yer(A[0], A[1], a, yuzey(tuyYol([[-14, -14, 0], [14, -14, 5, 1], [21, 6, 7, 1], [15, 20, 7, 1], [3, 26, 7, -1], [-10, 22, 8, -1], [-20, 8, 6, -1]]), 'pele_govde', 'm')); },
  kolCiz(A, E, C, y, yz, q) { const f = { n: .74, r: .78, t: .86, k: 1.14, j: 1.1 }[q[0]] || 1, uz = P => [A[0] + (P[0] - A[0]) * f, A[1] + (P[1] - A[1]) * f]; E = uz(E); C = uz(C); if (q[0] === 'u') { E = [E[0] + 16, E[1] + 16]; C = [C[0] + 38, C[1] + 2]; } const a = Math.atan2(E[1] - A[1], E[0] - A[0]) / R - 90;
    return D.elCiz('pele_krem', 11.5, C, E, y) + yuzey(uzuv(A, E, C, this.kol, 0, .9), 'pele_govde', 'm') + (q[0] === 'o' ? '' : yer(A[0], A[1], a, yuzey(tuyYol([[-13, -12, 0], [12, -12, 4, 1], [17, 6, 6, 1], [12, 20, 7, 1], [1, 26, 7, -1], [-10, 20, 7, -1], [-17, 5, 5, -1]]), 'pele_govde', 's'))); },
  ozelKare: ['g0', 'g1', 'g2', 'g3', 'v0', 'v1', 'h0', 'h1', 'z0', 'z1', 'm0', 'm1', 'm2', 'm3', 'i4', 'i5', 'i6', 'i7', 'top0', 'top1', 'top2', 'top3', 'r0', 'r1', 'r2', 'r3', 'r4', 'r5'],
  /* top sevinci: g topu görüp tepinme, v sevinçli vuruş, h kafada sektirme, z sıçrama/takla, m topa sarılma */
  ozelPoz(kare) { const c = kare[0], i = +kare[1], w = this.w, h = this.h, L = this.L, q = this.kolL, ay = 16 * this.ayak, s = [0, 1, 0, -1][i] || 0;
    if (c === 'g') return { tur: 'kazan', yuz: 'coskun', kalca: [-6 + 3 * s, -L - 4 - 5 * Math.abs(s)], rot: 13 + 4 * s, bas: 3 - 7 * s, ayA: [w * .7, -ay - (s > 0 ? 13 : 0), s > 0 ? -14 : 0, 1], ayO: [-w * .55, -ay * .9 - (s < 0 ? 13 : 0), s < 0 ? 14 : 0, 1], dzA: [w * .74, -L * .6], dzO: [-w * .5, -L * .55], elAw: [q * .95, -q * (.12 + .5 * s)], elOw: [-q * .95, -q * (.1 - .5 * s)], dA: 16, dO: -16 };
    if (c === 'v') return Object.assign({}, D.pozAl(this, i ? 't2' : 't0'), { yuz: 'coskun' });
    if (c === 'h') return { tur: 'kazan', yuz: i ? 'mutlu' : 'coskun', kalca: [0, i ? -L - 12 : -L + 1], rot: i ? 3 : -5, bas: i ? 3 : -7, ayA: [w * .72, -ay - (i ? 5 : 0), i ? 16 : 0, 1], ayO: [-w * .66, -ay * .92 - (i ? 5 : 0), i ? 16 : 0, 1], dzA: [w * .92, -L * .55], dzO: [-w * .82, -L * .5], elAw: [q * .98, i ? q * .2 : -q * .34], elOw: [-q * .98, i ? q * .22 : -q * .3], dA: -10, dO: 10 };
    if (c === 'z') return i ? { tur: 'kazan', yuz: 'mutlu', kalca: [0, -L - 16], rot: 8, bas: 8, ayA: [w * .92, -L - 4, -40, 1], ayO: [w * .3, -L * .7, -30, 1], dzA: [w * .95, -L - 34], dzO: [w * .5, -L - 26], elAw: [q * .9, q * .1], elOw: [-q * .8, q * .3], dA: 18, dO: 18 }
      : { tur: 'kazan', yuz: 'coskun', kalca: [0, -L - 12], rot: -6, bas: -4, ayA: [w * .62, -ay - 2, 24, 1], ayO: [-w * .6, -ay - 2, 30, 1], dzA: [w * .7, -L * .7], dzO: [-w * .6, -L * .6], elAw: [q * .98, -q * .62], elOw: [-q * .98, -q * .55], dA: 14, dO: -14 };
    /* i2 üzgün, i3 gözü kapalı kucakta; i4-i7 başı önde üzgün yürüyüş */
    if (c === 'i' && i > 3) { const f = (i - 4) / 4 * Math.PI * 2, a = Math.sin(f), b = Math.cos(f); return { tur: 'kazan', yuz: 'uzgun', kalca: [0, -L - 3 - 2 * Math.abs(b)], rot: 12, bas: 17 + 3 * a, ayA: [w * .2 + a * L * .7, -ay - Math.max(0, b) * 9, 0, 1], ayO: [w * .05 - a * L * .7, -ay - Math.max(0, -b) * 9, 0, 1], dzA: [w * .35 + a * 12, -L * .6], dzO: [w * .1 - a * 12, -L * .6], elAw: [q * (.2 - .2 * a), q * .7], elOw: [q * (.05 + .2 * a), q * .72], dA: 10, dO: 12 }; }
    if (c === 'i') return { tur: 'kazan', yuz: ['mutlu', 'mutlu', 'uzgun', 'uyku'][i], kalca: [0, -26], rot: 0, bas: [-4, 6, 13, 16][i], ayA: [w * .8, -ay, -20, 1], ayO: [-w * .5, -ay, 0, 1], dzA: [w * .8, -30], dzO: [-w * .6, -30], elAw: [q * .3, q * .42], elOw: [-q * .2, q * .42], dA: 10, dO: -10 };
    if (c === 'm') return { tur: 'kazan', yuz: 'mutlu', kalca: [4 * s, -L - 4 - 3 * Math.abs(s)], rot: 5 * s, bas: 6 + 5 * s, ayA: [w * .66, -ay - (s < 0 ? 9 : 0), s < 0 ? -10 : 0, 1], ayO: [-w * .58, -ay * .92 - (s > 0 ? 9 : 0), s > 0 ? 10 : 0, 1], dzA: [w * .7, -L * .55], dzO: [-w * .52, -L * .5], elAw: [q * .3, q * .4], elOw: [-q * .1, q * .4], dA: -20, dO: 20 }; },
  kafaOnu(G, B, yz, q) { if (q[0] !== 'm') return ''; const F = p => B(p), t = F([18, -14]), kol = (a, b, c, y) => D.elCiz('pele_krem', 12, F(c), F(b), y) + yuzey(uzuv(F(a), F(b), F(c), [13, 12, 10]), 'pele_govde', 'm');
    return `<g data-p="top"><ellipse cx="${n1(t[0] - 3)}" cy="${n1(t[1] - 3)}" rx="42" ry="40" fill="#5E70A8" opacity=".35" filter="url(#y3)"/><g transform="translate(${n1(t[0])},${n1(t[1])})">${D.top(36, 18 + (+q[1] % 2) * 8)}</g>${kol([-40, -36], [-36, -8], [-8, 4], -1)}${kol([72, -34], [68, -6], [42, 4], 1)}</g>`; },
  arka(G, B, yz, q) { const p = D.pozAl(this, q), s = q[0] === 's', w = sal(q, yz === 'coskun' ? 17 : yz === 'mutlu' ? 13 : 6), aci = ({ coskun: -12, mutlu: -20, kizgin: -18, sikis: -44, gergin: -56, agla: -76, uzgun: -70 }[yz] || -24) + w, b = B([-28, -14]);
    return `<g data-p="kuyruk">${yer(b[0], b[1], s ? -34 + w * .5 : q[0] === 'd' ? aci * .72 : aci + p.rot * .4, kuyruk(), yz === 'agla' ? .84 : yz === 'gergin' ? .96 : 1.12)}</g><g data-p="yele">${basta(this, B, q, arkaYele())}</g>`; },
  govde(G, B, yz, k, kare) { const V = [[-20, -72, 0], [22, -72, 5, 1], [40, -50, 7, 1], [47, -28, 8, 1], [46, -6, 8, 1], [34, 10, 8, 1], [14, 17, 7, -1], [-8, 18, 8, -1], [-30, 12, 9, -1], [-46, -4, 9, -1], [-49, -26, 8, -1], [-40, -50, 6, -1]], tb = v => v.map(p => [...B(p), p[2], p[3]]), d = tuyYol(tb(V));
    const g = tuyYol(tb([[-14, -72, 0], [30, -72, 4, 1], [38, -46, 6, 1], [38, -22, 7, 1], [28, -4, 8, 1], [12, 6, 8, -1], [-6, 0, 7, -1], [-18, -18, 6, -1], [-22, -44, 5, -1]])), c = B([k.bas[0], -k.h + 22]);
    const tel = L => L.map(p => [...B(p), p[2] + D.pozAl(k, kare).rot, p[3], p[4], p[5]]);
    return yuzey(d, 'pele_govde', 'm') + kirp(d, teller(tel([[-38, -34, 108, 20, 5], [-40, -14, 100, 18, 5], [-26, -6, 84, 18, 5], [40, -34, 72, 18, 5, -.18], [38, -12, 82, 18, 5, -.18]]), LAV, .55) + teller(tel([[-31, -40, 106, 22, 4], [-33, -18, 96, 20, 4]]), '#FFFFFF', .9)) + yuzey(g, 'pele_krem', 'm') + kirp(g, teller(tel([[-8, -26, 102, 18, 5], [6, -20, 92, 20, 5], [20, -26, 80, 18, 5, -.18]]), '#E2C4C8', .6)) + kirp(d, `<ellipse cx="${n1(c[0])}" cy="${n1(c[1])}" rx="58" ry="24" fill="#93A5D4" opacity=".62" filter="url(#y7)"/>`); },
  kafa(yz, q) { const sk = yz === 'sikis' ? 6 : 0; let s = q && q[0] === 'p' ? arkaYele() : '';
    const orta = halka(6, -4, 78, 81, 62, 15, 11, 2.1);
    s += yuzey(orta, 'pele_tuy', 'l') + kirp(orta, teller([[-52, -40, 214, 20, 5, -.16], [-58, -16, 188, 16, 5, -.16], [70, -16, -8, 14, 5, .16]], LAV, .32));
    /* kulaklar: ponpona gömülü, minik, yuvarlak uçlu */
    const kr = { coskun: [8, -6], mutlu: [-6, 6], kizgin: [12, -10], sikis: [-24, 22], gergin: [-38, 34], agla: [-50, 46], uzgun: [-46, 42] }[yz] || [0, 0], kul = (x, y, r, o) => yer(x, y, r, yuzey(pz([[-17, 12], [-16, -6], [-9, -20], [0, -25], [9, -20], [16, -6], [17, 12]]), 'pele_koyu', 's') + yuzey(pz([[-9, 10], [-8, -5], [0, -16], [8, -5], [9, 10]]), 'pele_kulak', 's'), o);
    s += `<g data-p="kulaklar">${kul(-39, -79, -26 + kr[0], .82)}${kul(53, -80, 27 + kr[1], .77)}</g>`
      + yuzey(tuyYol([[-54, -22, 8, -1], [-64, -42, 9, -1], [-57, -60, 9, -1], [-42, -72, 9, -1], [-22, -81, 9, -1], [0, -87, 11, 1], [22, -85, 9, 1], [42, -77, 10, 1], [60, -64, 9, 1], [72, -44, 9, 1], [68, -24, 0], [10, -10, 0]]), 'pele_tuy', 'l') + teller([[-34, -52, 226, 17, 5, .16], [-16, -62, 244, 16, 5, .12], [6, -67, 264, 16, 5, .08], [27, -65, -74, 16, 5, -.1], [46, -54, -50, 17, 5, -.14]], LAV, .26);
    /* yanak ponponu + göğüs yelesi */
    const yele = tuyYol([[-50, -36, 0], [60, -38, 8, 1], [76, -14, 11, 1], [80, 14, 13, 1], [70, 42, 13, 1], [46, 62, 12, 1], [16, 72, 12, -1], [-14, 64, 13, -1], [-42, 48, 14, -1], [-64, 24, 13, -1], [-68, -8, 11, -1]]);
    s += yuzey(yele, 'pele_tuy', 'l') + kirp(yele, `<ellipse cx="12" cy="6" rx="62" ry="50" fill="#A6B6DE" opacity=".42" filter="url(#y7)"/>` + teller([[-54, 2, 172, 18, 5], [-52, 22, 150, 22, 5], [-36, 42, 128, 22, 5], [-12, 54, 108, 18, 5], [66, 6, 12, 16, 5, -.18], [62, 28, 34, 20, 5, -.18], [46, 46, 56, 20, 5, -.18]], LAV, .36) + teller([[-54, 12, 160, 22, 5], [-44, 34, 138, 24, 5], [-26, 50, 116, 20, 5], [66, 17, 22, 18, 5, -.18], [55, 38, 46, 20, 5, -.18]], '#FFFFFF', 1));
    s += yuz(this, yz, sk); const g = geri(q); return g[0] ? yer(g[0], g[1], 0, s) : s; } };
function yuz(k, yz, sk) { let s = '';
  /* tasma + futbol topu künyesi */
  s += `<g data-p="tasma">${yuzey(uzuv([-36, 50], [16, 80], [66, 44], [6, 8, 6]), 'pele_tasma', 's')}${cizgi([[-20, 60], [-4, 66], [16, 69], [36, 65], [50, 57]], 1.8, '#BFD6FF', .7)}${yuzey(tuyYol([[-46, 28, 0], [-26, 34, 5, 1], [-14, 48, 9, 1], [-19, 62, 8, -1], [-34, 62, 8, -1], [-48, 48, 7, -1]]), 'pele_tuy', 'm')}${yuzey(tuyYol([[56, 28, 0], [74, 26, 6, 1], [78, 42, 8, 1], [66, 57, 8, 1], [51, 60, 9, -1], [44, 46, 5, -1]]), 'pele_tuy', 'm')}${teller([[-32, 42, 100, 14, 4], [60, 40, 78, 13, 4, -.18]], LAV, .4)}${yuzey(el(16, 78, 5, 5), 'pele_altin', 's')}<g transform="translate(16,92)">${D.top(14, 0)}</g></g>`;
  /* yüz */
  const y = tuyYol([[-24, -44, 6, -1], [0, -54, 7, -1], [24, -58, 7, 1], [48, -50, 6, 1], [66, -30, 6, 1], [74 + sk, -4, 7, 1], [70 + sk, 20, 7, 1], [56, 40, 8, 1], [26, 49, 5, -1], [-6, 45, 9, -1], [-34, 34, 9, -1], [-51 - sk, 12, 8, -1], [-50 - sk, -12, 6, -1], [-42, -32, 6, -1]]);
  const ac = yz === 'coskun' || yz === 'mutlu' || yz === 'gergin' ? .14 : .4;
  s += yuzey(y, 'pele_yuz', 'l') + yumusak(pz([[-44, -34], [-20, -50], [24, -62], [50, -54], [68, -32], [60, -30], [44, -42], [22, -48], [-14, -38], [-36, -24]]), '#FFFFFF', 1);
  s += kirp(y, yumusak(el(-3, -3, 20, 22), '#A5AFD0', ac) + yumusak(el(50, -4, 18, 22), '#A5AFD0', ac) + yumusak(el(24, -30, 12, 20), '#FFFFFF', 1) + yumusak(el(24, 40, 40, 10), '#F3D9D2', .55, 'y7') + allik(-28, 23, 15, 10, .5) + allik(68, 20, 10, 9, .5));
  s += yz === 'coskun' ? parlakGoz(k) : gozler(k, yz, { sol: [-3, -2], sag: [50, -3], a: 14.2, b: 16.2, kas: k.kas }) + kalinKas(k, yz);
  /* burun kemiği + burun */
  s += yumusak(el(26, 31, 27, 18), '#B0B8D6', .6) + yuzey(pz([[12, 13], [25, 8], [39, 13], [49, 25], [44, 37], [26, 41], [7, 37], [1, 25]]), 'pele_krem', 's');
  s += agizCiz(25, 30, yz);
  s += yuzey(pz([[15.5, 15], [25, 11], [34.5, 14.5], [33, 21], [25, 25.5], [17.5, 21.5]]), 'pele_burun', 's') + boya(el(22, 15.500, 3.8, 1.8, -8), '#fff', .8);
  if (yz === 'sikis' || yz === 'gergin') s += damla(-72, -42, .9, -16) + damla(92, -40, .8, 16);
  return s; }
/* kalın tüy kaş ve topu görünce yıldızlanan göz */
const kalinKas = (k, yz, dy = 0) => ['kizgin', 'gergin', 'agla', 'sikis', 'uzgun', 'uyku'].includes(yz) ? '' : [[-4, 0, 1], [50, -1, .9]].map(([x, d, f]) => { const y = (yz === 'mutlu' ? -34 : -31) + dy; return yuzey(uzuv([x - 13 * f, y + 2.5 + d], [x, y - 3], [x + 13 * f, y + 2.5 - d], [2.4, 4.4, 2.4]), 'pele_kas', 's'); }).join('');
const yildiz = (x, y, r) => `<path d="M${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const u = i % 2 ? r * .36 : r, t = (i * 45 - 90) * R; return n1(x + Math.cos(t) * u) + ',' + n1(y + Math.sin(t) * u); }).join('L')}Z" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>`;
const parlakGoz = k => { const g = (x, y, a, b) => D.yardim.goz(x, y, a, b, '#6A3B22', { bak: [2.5, 0] }) + yildiz(x - a * .1, y - b * .28, a * .62) + yildiz(x + a * .42, y + b * .4, a * .26); return g(-4, -4, 17.4, 20.5) + g(51, -5, 16, 20.5) + kalinKas(k, 'mutlu', -4); };
const dil = (x, y, r, l) => yer(x, y, r, yuzey(pz([[-7, -4], [7, -4], [8.5, l * .5], [6, l], [0, l + 3], [-6, l], [-8.5, l * .5]]), 'pele_dil', 's') + cizgi([[0, 0], [0, l * .72]], 1.8, '#C93F62', .6));
function agizCiz(x, y, yz) {
  if (yz === 'gergin' || yz === 'agla') return agiz(x, y + (yz === 'agla' ? 4 : 5), yz === 'agla' ? .6 : .72, yz);
  if (yz === 'sikis' || yz === 'uzgun' || yz === 'uyku') return agiz(x, y + 1, .85, yz === 'uyku' ? 'uzgun' : yz);
  const b = yz === 'coskun' ? 1.24 : yz === 'mutlu' ? 1.12 : yz === 'kizgin' ? 1.08 : .86, d = 'M-17,-5 C-12,0 -5,0 0,-4 C5,0 12,0 18,-6 C19,7 11,18 0,18 C-11,18 -18,7 -17,-5Z', id = 'pele' + (++say);
  return `<g transform="translate(${x},${y}) scale(${b})">${boya(d, 'url(#agiz)')}<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${yz === 'kizgin' ? '<ellipse cx="1" cy="17" rx="10" ry="7" fill="#FF8A92"/>' : ''}<path d="${yz === 'kizgin' ? 'M-13,-6 L-9,5 L-5,-4Z M6,-4 L10,5 L14,-6Z' : 'M-13,-6 L-10.500,1 L-8,-4Z M9,-4 L11.500,1 L14,-6Z'}" fill="#fff"/></g>${yz === 'kizgin' ? '' : dil(4, 9, -8, yz === 'coskun' ? 19 : yz === 'mutlu' ? 17 : 14)}</g>`; }
D.kayit(PELE);
})();
