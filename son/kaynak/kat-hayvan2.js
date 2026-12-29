/* Hayvan kadrosu 2: Papatya, Kıvırcık, Karakaçan, Topaç, Fındık, Çınar. karakter.js ve rig.js'ten sonra yüklenir. */
(function () {
'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, damla, gozler, allik } = D.yardim, R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10;
let say = 0;
const agiz = (x, y, o, yz) => (yz === 'gergin' ? `<path transform="translate(${x},${y}) scale(${o})" d="M-17,-2 C-16,-9 17,-10 18,-3 C19,8 15,12 8,12 C0,13 -8,13 -13,11 C-17,9 -18,4 -17,-2Z" fill="#6B2B48" stroke="#6B2B48" stroke-width="5" stroke-linejoin="round"/>` : '') + D.yardim.agiz(x, y, o, yz);
D.yeniMalzeme({
  hayvan2_inek: ['#FFF4E6', '#D8A7A8', '#FFFFFF', '#FFFFFF'], hayvan2_benek: ['#9C5F4E', '#5A2A38', '#CB917A', '#E8BBA2'], hayvan2_burun: ['#F7A3AC', '#D05F80', '#FFD2CC', '#FFE8E0'], hayvan2_toynak: ['#6B4650', '#38203A', '#9C747A', '#C8A3A2'], hayvan2_boynuz: ['#F5DDB4', '#C08A62', '#FFF6DC', '#FFFFFF'], hayvan2_onluk: ['#E9506A', '#9C2152', '#FF9A9C', '#FFC8C2'], hayvan2_altin: ['#FFC23A', '#CC6A1E', '#FFEDA0', '#FFF8D8'], hayvan2_tac: ['#7DBB57', '#2F7A58', '#C3EB92', '#E6FFC4'], hayvan2_pap: ['#FFFDF5', '#E3B9BE', '#FFFFFF', '#FFFFFF'],
  hayvan2_yun: ['#FFF3E2', '#CDAFC8', '#FFFFFF', '#FFFFFF'], hayvan2_yuz: ['#5E4660', '#2E1D40', '#8E7290', '#B99DB8'], hayvan2_yuzac: ['#7C607C', '#4A3052', '#A98CA6', '#CDB4C8'], hayvan2_orgu: ['#4FB4E4', '#22659F', '#A9E4FB', '#D8F6FF'], hayvan2_orgu2: ['#FF8FA0', '#C7466C', '#FFC8C2', '#FFE4DC'],
  hayvan2_esek: ['#7A7F9E', '#3E3D66', '#ACB2CC', '#D2D8EA'], hayvan2_esekac: ['#F3E6DC', '#BE9BA6', '#FFFFFF', '#FFFFFF'], hayvan2_yele: ['#3D3558', '#1D1736', '#6E6590', '#9B92BC'], hayvan2_hasir: ['#F6CB6A', '#C07C34', '#FFECB0', '#FFF8DA'], hayvan2_kilim: ['#D8472F', '#83203A', '#FF8E68', '#FFBE9C'], hayvan2_kulakic: ['#E8AFB0', '#B46A82', '#FFD8D0', '#FFECE4'],
  hayvan2_diken: ['#8A5A45', '#48263A', '#BC8A66', '#E0B78E'], hayvan2_diken2: ['#B07C56', '#6B3B3C', '#E2B384', '#F8DAB0'], hayvan2_kirpi: ['#FFDDB8', '#D28E6E', '#FFF6E2', '#FFFFFF'], hayvan2_yelek: ['#A4B83C', '#55722F', '#DCE784', '#F3F9BC'], hayvan2_guz: ['#F2792E', '#A8322E', '#FFBE74', '#FFE0B0'], hayvan2_kiraz: ['#E23A4C', '#8A1644', '#FF8C8C', '#FFC4BC'],
  hayvan2_sincap: ['#BF5B3C', '#73283A', '#EB9A6C', '#FFC89C'], hayvan2_sincapac: ['#FFE6CC', '#D69A84', '#FFFAEE', '#FFFFFF'], hayvan2_bandana: ['#17A7A0', '#0B5670', '#74E2CA', '#B8F7E2'], hayvan2_kabuk: ['#8C5A34', '#4C2A2C', '#C08E5A', '#E2BC88'], hayvan2_palamut: ['#E5A545', '#A35A2C', '#FFDA8C', '#FFF0C0'],
  hayvan2_geyik: ['#D49A62', '#8E4E3E', '#F6CD98', '#FFE6C2'], hayvan2_geyikac: ['#FFF0DA', '#D3A088', '#FFFFFF', '#FFFFFF'], hayvan2_dal: ['#9A6B52', '#54303A', '#CDA07C', '#ECCBA6'], hayvan2_gomlek: ['#2F9A62', '#13544E', '#7FD69A', '#BDF2C6'], hayvan2_pant: ['#5B4A6E', '#2B1F44', '#8B7AA2', '#B6A6CA'], hayvan2_kus: ['#FF7E67', '#C03C58', '#FFBFA0', '#FFE0CC'], hayvan2_durbun: ['#4B4560', '#221C38', '#827A9C', '#B2AACA'],
});
/* ---- yardımcılar ---- */
const yk = (P, r = 8) => { const n = P.length; let d = ''; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], q = b[2] === undefined ? r : b[2], u = s => { const l = Math.hypot(s[0] - b[0], s[1] - b[1]) || 1, t = Math.min(q, l * .48) / l; return [n1(b[0] + (s[0] - b[0]) * t), n1(b[1] + (s[1] - b[1]) * t)]; }; d += `${i ? 'L' : 'M'}${u(a)}Q${n1(b[0])},${n1(b[1])} ${u(c)}`; } return d + 'Z'; };
const serit = (P, W, t0 = 0, t1 = 1, ek = 0) => { const n = P.length - 1, g = i => P[Math.max(0, Math.min(n, i))], at = t => { const u = Math.min(t * n, n - 1e-4), i = Math.floor(u), f = u - i, c = j => { const [a, b, q, e] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * b + (q - a) * f + (2 * a - 5 * b + 4 * q - e) * f * f + (3 * b - a - 3 * q + e) * f * f * f); }, s = f * f * (3 - 2 * f); return [c(0), c(1), W[i] + (W[i + 1] - W[i]) * s + ek]; };
  const S = [], A = [], N = 14, tan = t => { const a = at(Math.max(0, t - .01)), b = at(Math.min(1, t + .01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  for (let i = 0; i <= N; i++) { const t = t0 + (t1 - t0) * i / N, p = at(t), v = tan(t); S.push([p[0] + v[1] * p[2], p[1] - v[0] * p[2]]); A.unshift([p[0] - v[1] * p[2], p[1] + v[0] * p[2]]); }
  const uc = (t, y) => { const p = at(t), v = tan(t), k = (t <= 0 || t >= 1) ? 1 : .35; return [p[0] + v[0] * p[2] * k * y, p[1] + v[1] * p[2] * k * y]; };
  return pz([...S, uc(t1, 1), ...A, uc(t0, -1)]); };
const kirp = (d, ic) => { const i = 'hy2' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
const boya = (d, r, o = 1) => `<path d="${d}" fill="${r}" opacity="${o}"/>`;
const yumusak = (d, r, o = 1, f = 'y3') => `<path d="${d}" fill="${r}" opacity="${o}" filter="url(#${f})"/>`;
const dikis = (P, r, w = 2, o = .8) => `<path d="${pz(P, false)}" fill="none" stroke="${r}" stroke-width="${w}" stroke-dasharray="5 4.500" stroke-linecap="round" opacity="${o}"/>`;
const temas = (d, B, k, r, o = .5, y = 0) => { const c = B([k.bas[0] * .6, -k.h + 14 + y]); return kirp(d, `<ellipse cx="${n1(c[0])}" cy="${n1(c[1])}" rx="${k.w}" ry="26" fill="${r}" opacity="${o}" filter="url(#y7)"/>`); };
/* ikincil salınım: bilinmeyen karede 0 */
const sal = (q, g = 1) => { const c = (q || 'x')[0], i = +(q || '')[1] || 0; return g * (c === 'b' || c === 'r' ? Math.sin(i / 6 * Math.PI * 2) : c === 'n' ? Math.sin(i / 4 * Math.PI * 2) * .6 : c === 'k' ? [0, .7, 1, .4][i] || 0 : c === 's' ? [0, .6, -.6][i] || 0 : c === 'j' ? (i ? -.6 : .6) : 0); };
/* oturunca kuyruk koltuğun arkasında yukarı toplanır */
const kuy = (P, q) => (q || '')[0] === 's' ? P.map(p => [p[0] * .92, p[1] > -46 ? p[1] - 16 : p[1] - 6]) : P;
const terle = (yz, a, b) => yz === 'sikis' || yz === 'gergin' ? damla(a[0], a[1], .95, -16) + damla(b[0], b[1], .82, 16) : '';
const yer = (C, B) => { const a = Math.atan2(C[1] - B[1], C[0] - B[0]), c = Math.cos(a), s = Math.sin(a); return (x, y) => [C[0] + x * c - y * s, C[1] + x * s + y * c]; };
/* bulut kenarı: noktalar arasında dışa kabaran yaylar (saat yönü) */
const bulut = (P, k = .56) => { let d = `M${n1(P[0][0])},${n1(P[0][1])}`; for (let i = 1; i <= P.length; i++) { const a = P[i - 1], b = P[i % P.length], r = n1(Math.hypot(b[0] - a[0], b[1] - a[1]) * k); d += `A${r},${r} 0 0 1 ${n1(b[0])},${n1(b[1])}`; } return d + 'Z'; };
const halka = (x, y, a, b, n, f = 0) => Array.from({ length: n }, (_, i) => { const t = (i / n * 360 + f) * R; return [x + Math.cos(t) * a, y + Math.sin(t) * b]; });
const yunlu = (A, E, C, W, t1, n = 3) => { const at = t => { const u = 1 - t; return [u * u * A[0] + 2 * u * t * E[0] + t * t * C[0], u * u * A[1] + 2 * u * t * E[1] + t * t * C[1]]; }, S = [], Z = []; for (let i = 0; i <= n; i++) { const t = t1 * i / n, p = at(t), q = at(t + .02), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, x = (q[0] - p[0]) / l, y = (q[1] - p[1]) / l, g = W[0] + (W[1] - W[0]) * i / n; S.push([p[0] + y * g, p[1] - x * g]); Z.unshift([p[0] - y * g, p[1] + x * g]); } return bulut([...S, ...Z], .6); };
const kivrim = (x, y, s, r, o = .55, w = 3) => cizgi([[x - 8 * s, y + 3 * s], [x - 5 * s, y - 6 * s], [x + 4 * s, y - 7 * s], [x + 7 * s, y + 1 * s], [x + 1 * s, y + 5 * s], [x - 1 * s, y]], w, r, o);
/* toynaklar: çatal ya da tek */
const toyEl = (m, r, C, E, cift = true) => { const q = yer(C, E), F = P => P.map(p => q(p[0] * r, p[1] * r)); return yuzey(pz(F(cift ? [[-.7, -.86], [.2, -1.08], [1.05, -.98], [1.42, -.5], [1, 0], [1.42, .5], [1.05, .98], [.2, 1.08], [-.7, .86]] : [[-.7, -.86], [.3, -1.12], [1.15, -1.02], [1.4, 0], [1.15, 1.02], [.3, 1.12], [-.7, .86]])), m, 's') + (cift ? cizgi(F([[.95, 0], [.3, 0]]), r * .14, D.malzeme[m][1], .7) : ''); };
const toyAyak = (m, p, r, y, s, cift = true) => `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(r)}) scale(${n1(s * y * 100) / 100},${s})">${yuzey(pz([[-19, -14], [4, -17], [21, -10], [35, 2], [40, 13], [31, 17], [-14, 17], [-25, 13], [-24, -2]]), m, 's')}${cift ? cizgi([[37, 12], [25, 3], [13, -1]], 3, D.malzeme[m][1], .75) : cizgi([[-20, 7], [8, 8], [34, 9]], 2.4, D.malzeme[m][2], .5)}</g>`;
/* koyu yüzde okunur göz */
const koyuGoz = (k, yz, P) => { const { sol, sag, a, b } = P, kp = yz === 'kizgin' ? .2 : yz === 'agla' ? .12 : 0, eg = yz === 'kizgin' ? .42 : yz === 'agla' ? -.35 : 0; let s = '';
  if (yz !== 'mutlu' && yz !== 'gergin') for (const [q, e, f] of [[sol, eg, 1.06], [sag, -eg, .98]]) { const t = q[1] - b + 2 * b * kp - 2; s += kirp(`M${q[0] - a * 2},${t - e * a} Q${q[0]},${t - (kp ? b * .12 : b * .6)} ${q[0] + a * 2},${t + e * a} V${q[1] + b * 2} H${q[0] - a * 2}Z`, boya(el(q[0], q[1], a * f + 4, b + 4), '#FFF8EE')); }
  const g = gozler(k, yz, P); return s + (yz === 'mutlu' || yz === 'gergin' ? g.replace(/#33233F/g, '#FFF3E4') : g); };
const papatya = (x, y, s, r = 0, m = 'hayvan2_pap', o = 'hayvan2_altin') => yuzey(bulut(halka(x, y, 10.5 * s, 10.5 * s, 8, r), .62), m, 's') + yuzey(el(x, y, 5.4 * s, 5.4 * s), o, 's');
const yaprak = (a, b, g, m) => { const u = [b[0] - a[0], b[1] - a[1]], N = [-u[1], u[0]], p = (t, k) => [a[0] + u[0] * t + N[0] * k * g, a[1] + u[1] * t + N[1] * k * g]; return yuzey(yk([[...a, 1], [...p(.35, 1), 14], [...b, 2], [...p(.35, -1), 14]], 10), m, 's') + cizgi([p(.12, 0), p(.8, 0)], 2, D.malzeme[m][1], .55); };

/* ================= 1) PAPATYA — inek ================= */
D.kayit({ id: 'inek', ad: 'Papatya', kat: 'hayvan', alt: 'Çiftlik', renk: '#EF6F8B', koyu: '#A22A58', acik: '#FFC4C6', iris: '#A5533F', kas: '#6A3038', w: 76, h: 108, L: 44, bas: [14, -40], kol: [25, 21, 17], kolL: 96, bacak: [33, 24, 19], ayak: 1.2, deri: 'hayvan2_inek',
  arka(G, B, yz, q) { const s = sal(q, 9), P = kuy([[-60, -20], [-102, -20], [-120 + s, -58], [-140 + s, -84]], q).map(B); return `<g data-p="kuyruk">${yuzey(serit(P, [8, 6, 5, 5]), 'hayvan2_inek', 's')}${yuzey(yk(kuy([[-132 + s, -78], [-128 + s, -104], [-136 + s, -130], [-146 + s, -118], [-160 + s, -128], [-164 + s, -100], [-150 + s, -80]], q).map((p, i) => [...B(p), [6, 8, 4, 3, 4, 8, 6][i]])), 'hayvan2_benek', 's')}</g>`; },
  govde(G, B, yz, k) { const d = G([[-32, -116], [34, -116], [62, -92], [80, -52], [82, -14], [56, 14], [-50, 14], [-80, -12], [-80, -50], [-60, -92]]);
    let s = yuzey(d, 'hayvan2_inek', 'l') + kirp(d, yuzey(G([[-96, -84], [-58, -92], [-34, -74], [-40, -50], [-66, -44], [-96, -52]]), 'hayvan2_benek', 's') + yuzey(G([[52, -96], [80, -84], [92, -56], [70, -50], [54, -66]]), 'hayvan2_benek', 's')) + temas(d, B, k, '#B9707C', .5, 8);
    const o = G([[-80, -40], [-40, -28], [10, -24], [54, -28], [81, -40], [90, -12], [92, 10], [74, 23], [40, 31], [0, 33], [-36, 31], [-74, 22], [-91, 8], [-88, -14]]), ek = []; for (let x = -88; x < 96; x += 24) ek.push(boya(G([[x, -50], [x + 11, -50], [x + 12, -10], [x + 12, 40], [x, 40], [x, -10]]), '#FFF1E2', .36)); for (let y = -32; y < 40; y += 22) ek.push(boya(G([[-100, y - 4], [0, y + 5], [100, y - 4], [100, y + 6], [0, y + 15], [-100, y + 6]]), '#FFF1E2', .36));
    s += `<g data-p="onluk">${yuzey(o, 'hayvan2_onluk', 'm')}${kirp(o, ek.join(''))}${dikis([[-82, 9], [-38, 23], [0, 26], [42, 23], [84, 10]].map(B), '#FFF1E2')}`;
    s += yuzey(G([[-80, -46], [-40, -34], [10, -30], [54, -34], [81, -46], [84, -34], [56, -20], [10, -16], [-40, -20], [-83, -34]]), 'hayvan2_pap', 's');
    s += yuzey(G([[20, -8], [58, -12], [60, 8], [50, 20], [30, 21], [20, 12]]), 'hayvan2_onluk', 's') + dikis([[24, -3], [56, -6]].map(B), '#FFF1E2') + papatya(...B([40, 7]), .55) + '</g>';
    return s; },
  kolCiz(A, E, C) { const u = uzuv(A, E, C, this.kol, 0, .95); return toyEl('hayvan2_toynak', 18, C, E) + yuzey(u, 'hayvan2_inek', 'm') + kirp(u, boya(el(E[0] + 8, E[1] - 6, 17, 14, 30), '#9C5F4E', .92)); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak, 0, .9), 'hayvan2_inek', 'm'); },
  ayakCiz: (p, r, y) => toyAyak('hayvan2_toynak', p, r, y, 1.15),
  on(G, B, yz, q) { const s = sal(q, 4), c = [18 + s, -66]; return `<g data-p="can">${yuzey(G([[-58, -108], [-24, -90], [16, -84], [50, -92], [66, -106], [68, -90], [48, -74], [16, -67], [-26, -73], [-60, -91]]), 'hayvan2_bandana', 's')}${dikis([[-52, -94], [-22, -81], [16, -75.5], [48, -82], [62, -93]].map(B), '#D6FFF0')}${yuzey(el(...B([c[0], c[1] - 3]), 8, 7), 'hayvan2_altin', 's')}${yuzey(el(...B([c[0] + s, c[1] + 33]), 6.5, 6.5), 'hayvan2_benek', 's')}${yuzey(G([[c[0] - 9, c[1]], [c[0] + 9, c[1]], [c[0] + 15, c[1] + 16], [c[0] + 22, c[1] + 28], [c[0], c[1] + 33], [c[0] - 22, c[1] + 28], [c[0] - 15, c[1] + 16]]), 'hayvan2_altin', 'm')}${cizgi([[c[0] - 16, c[1] + 22], [c[0], c[1] + 26], [c[0] + 16, c[1] + 22]].map(B), 2.6, '#B8641C', .75)}</g>`; },
  kafa(yz) { const c = yz === 'sikis' ? 7 : 0; let s = '<g data-p="kulaklar">';
    s += yuzey(pz([[-48, -40], [-78, -52], [-110, -40], [-122, -18], [-100, -8], [-70, -12], [-50, -18]]), 'hayvan2_benek', 'm') + yuzey(pz([[-62, -34], [-86, -40], [-108, -24], [-90, -16], [-66, -20]]), 'hayvan2_burun', 's');
    s += yuzey(pz([[56, -42], [84, -56], [112, -46], [124, -26], [104, -14], [76, -16], [58, -22]]), 'hayvan2_inek', 'm') + yuzey(pz([[72, -36], [92, -44], [111, -29], [94, -21], [76, -24]]), 'hayvan2_burun', 's') + '</g>';
    s += yuzey(uzuv([-38, -58], [-62, -76], [-52, -102], [12, 10, 4]), 'hayvan2_boynuz', 's') + yuzey(uzuv([44, -60], [70, -78], [62, -104], [12, 10, 4]), 'hayvan2_boynuz', 's');
    const b = pz([[4, -74], [42, -66], [64, -38], [68, -4], [76, 30], [58, 58], [-14, 58], [-60, 38], [-64, 0], [-62, -36], [-36, -66]]);
    s += yuzey(b, 'hayvan2_inek', 'l') + kirp(b, yuzey(pz([[-80, -70], [-30, -76], [-4, -50], [4, -14], [-8, 16], [-36, 22], [-80, 6]]), 'hayvan2_benek', 's') + allik(-44, 34, 20, 14) + allik(74, 14, 10, 12));
    s += yuzey(pz([[2, 16], [28, 11], [58, 15], [84 + c, 28], [88 + c, 50], [66, 70], [24, 76], [-18, 70], [-38 - c, 50], [-32 - c, 28]]), 'hayvan2_burun', 'm');
    s += gozler(this, yz, { sol: [-20, -9], sag: [48, -11], a: 14, b: 18, kas: this.kas });
    if (yz !== 'mutlu' && yz !== 'gergin') s += cizgi([[-33, -14], [-43, -20]], 3.6, '#33233F') + cizgi([[-34, -7], [-44, -9]], 3.2, '#33233F') + cizgi([[61, -16], [70, -22]], 3.6, '#33233F') + cizgi([[62, -9], [71, -11]], 3.2, '#33233F');
    s += boya(el(4, 28, 5, 7, 18), '#A73E62', .85) + boya(el(50, 27, 5, 7, -18), '#A73E62', .85) + agiz(27, 49, .92, yz);
    s += '<g data-p="tac">' + yuzey(serit([[-56, -48], [-30, -66], [6, -74], [40, -68], [64, -50]], [5, 6, 6, 6, 5]), 'hayvan2_tac', 's') + yaprak([-40, -62], [-60, -74], .5, 'hayvan2_tac') + yaprak([24, -72], [34, -94], .45, 'hayvan2_tac') + yaprak([56, -56], [80, -60], .45, 'hayvan2_tac') + papatya(-48, -52, 1, 8) + papatya(-20, -70, 1.15, 0) + papatya(12, -77, 1.3, 14) + papatya(42, -68, 1.1, 5, 'hayvan2_orgu2') + papatya(64, -50, .9, 20) + '</g>';
    return s + terle(yz, [-86, -62], [98, -66]); } });

/* ================= 2) KIVIRCIK — koyun ================= */
const YUN = '#C9A9C4';
D.kayit({ id: 'koyun', ad: 'Kıvırcık', kat: 'hayvan', alt: 'Çiftlik', renk: '#55B4E6', koyu: '#22609C', acik: '#B8EAFC', iris: '#3F8FC4', kas: '#D9C3DC', w: 70, h: 88, L: 42, bas: [16, -34], kol: [22, 13, 11], kolL: 86, bacak: [14, 11, 10], ayak: 1, deri: 'hayvan2_yuz',
  arka: (G, B, yz, q) => yuzey(bulut(halka(...B([-88 + sal(q, 3), -38]), 17, 16, 7)), 'hayvan2_yun', 's'),
  govde(G, B, yz, k) { const d = bulut(halka(0, -42, 77, 60, 13, 8).map(B)); return yuzey(d, 'hayvan2_yun', 'l') + [[-46, -44, 1.1], [-22, -10, 1], [16, -22, 1.2], [50, -36, 1.1], [44, 0, .9], [-54, -8, .9], [-8, -46, 1]].map(p => kivrim(...B([p[0], p[1]]), p[2], YUN, .75)).join('') + temas(d, B, k, '#8C6A96', .5, 4); },
  kolCiz(A, E, C) { return yuzey(uzuv(A, E, C, [13, 12, 10], .3, 1), 'hayvan2_yuz', 's') + toyEl('hayvan2_yuz', 14, C, E) + yuzey(yunlu(A, E, C, [21, 18], .58), 'hayvan2_yun', 'm'); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak), 'hayvan2_yuz', 's') + yuzey(uzuv(A, E, C, [15, 14, 13.5], .5, .92, 2, true), 'hayvan2_orgu', 's') + yuzey(uzuv(A, E, C, [15, 14, 13.5], .5, .6, 3.5, true), 'hayvan2_orgu2', 's') + yuzey(yunlu(A, E, C, [25, 20], .34, 2), 'hayvan2_yun', 'm'); },
  ayakCiz: (p, r, y) => toyAyak('hayvan2_yuz', p, r, y, .95),
  on(G, B, yz, q) { const s = sal(q, 5), P = [[-34, -72], [-50, -48], [-46 + s, -8]].map(B), W = [11, 14, 15], b = G([[-62, -104], [-28, -86], [14, -80], [52, -88], [72, -104], [76, -82], [54, -64], [14, -56], [-30, -62], [-66, -82]]), u = serit(P, W);
    const vv = []; for (let i = -3; i <= 4; i++) { const x = i * 16 + 6, y = -71 - Math.abs(i - .4) ** 2 * 1.25; vv.push(cizgi([[x - 5, y - 5], [x, y + 3], [x + 5, y - 5]].map(B), 2.4, '#1F6BA4', .5)); }
    return `<g data-p="atki">${[-9, -3, 3, 9].map(x => cizgi([[-46 + s + x, 2], [-46 + s * 1.3 + x * 1.2, 16]].map(B), 4, '#FF8FA0')).join('')}${yuzey(u, 'hayvan2_orgu', 's')}${kirp(u, [[-50, -.7], [-32, -.4], [-14, 0]].map(([y, e]) => cizgi([[-72 + s * (1 + e), y - 1], [-47 + s * (1 + e), y + 2], [-24 + s * (1 + e), y - 1]].map(B), 8, '#FF8FA0')).join(''))}${yuzey(b, 'hayvan2_orgu', 'm')}${kirp(b, [-48, 36].map(x => boya(G([[x, -112], [x + 13, -112], [x + 16, -50], [x + 2, -50]]), '#FF8FA0')).join('') + vv.join(''))}${yuzey(el(...B([-36, -72]), 13, 13), 'hayvan2_orgu', 's')}</g>`; },
  kafa(yz) { const c = yz === 'sikis' ? 6 : 0;
    let s = yuzey(bulut(halka(-2, -30, 70, 44, 11, 10)), 'hayvan2_yun', 'm') + '<g data-p="kulaklar">' + yuzey(pz([[-46, -20], [-76, -26], [-104, -8], [-112, 14], [-94, 20], [-66, 10], [-46, 4]]), 'hayvan2_yuz', 'm') + yuzey(pz([[-62, -12], [-80, -14], [-100, 4], [-90, 10], [-68, 2]]), 'hayvan2_kulakic', 's') + yuzey(pz([[58, -20], [84, -28], [110, -12], [118, 8], [100, 16], [74, 8], [58, 0]]), 'hayvan2_yuz', 'm') + yuzey(pz([[74, -13], [88, -16], [106, 1], [94, 6], [78, 0]]), 'hayvan2_kulakic', 's') + yuzey(yk([[98, 6], [114, 4], [117, 22], [101, 25]], 5), 'hayvan2_altin', 's') + boya(el(107, 9, 2, 2), '#A2501C') + '</g>';
    const b = pz([[6, -50], [42, -46], [62, -20], [67 + c, 10], [58 + c, 38], [36, 60], [10, 64], [-18, 56], [-46 - c, 34], [-54 - c, 6], [-50, -22], [-30, -46]]);
    s += yuzey(b, 'hayvan2_yuz', 'l') + kirp(b, allik(-36, 30, 17, 13) + allik(60, 28, 12, 12));
    s += yuzey(pz([[2, 24], [18, 19], [36, 23], [46, 38], [36, 56], [14, 60], [-6, 52], [-10, 36]]), 'hayvan2_yuzac', 's');
    s += koyuGoz(this, yz, { sol: [-17, 2], sag: [46, 0], a: 13, b: 16.5, kas: this.kas });
    s += yuzey(pz([[8, 23], [18, 20], [28, 23], [25, 30], [18, 34], [11, 30]]), 'hayvan2_burun', 's') + agiz(18, 45, .78, yz).replace(yz === 'sikis' ? /#6B2B48/g : /#7A3350/g, '#FFDCD2');
    const u = bulut([[-60, -34], [-58, -62], [-32, -82], [0, -90], [32, -82], [60, -64], [64, -36], [40, -32], [16, -40], [-10, -34], [-36, -30]], .56);
    s += `<g data-p="percem">${yuzey(u, 'hayvan2_yun', 'm')}${kivrim(-30, -54, 1.1, YUN, .75)}${kivrim(4, -64, 1.3, YUN, .75)}${kivrim(38, -54, 1.1, YUN, .75)}</g>`;
    return s + terle(yz, [-90, -46], [98, -48]); } });

/* ================= 3) KARAKAÇAN — eşek ================= */
D.kayit({ id: 'esek', ad: 'Karakaçan', kat: 'hayvan', alt: 'Çiftlik', renk: '#7B86BE', koyu: '#3D3F78', acik: '#CCD4F4', iris: '#C2702E', kas: '#2C2446', w: 52, h: 94, L: 54, bas: [14, -44], kol: [19, 16, 13], kolL: 92, bacak: [25, 17, 14], ayak: 1.05, deri: 'hayvan2_esek',
  arka(G, B, yz, q) { const s = sal(q, 10), P = kuy([[-38, -14], [-74, -4], [-92 + s, -36], [-108 + s, -58]], q).map(B); return `<g data-p="kuyruk">${yuzey(serit(P, [7, 6, 5, 5]), 'hayvan2_esek', 's')}${yuzey(yk(kuy([[-100 + s, -50], [-94 + s, -78], [-102 + s, -106], [-112 + s, -92], [-126 + s, -100], [-130 + s, -72], [-118 + s, -52]], q).map((p, i) => [...B(p), [6, 8, 4, 3, 4, 8, 6][i]])), 'hayvan2_yele', 's')}</g>`; },
  govde(G, B, yz, k) { const d = G([[-22, -106], [24, -106], [42, -78], [54, -40], [52, -4], [32, 13], [-26, 13], [-50, -4], [-54, -40], [-40, -78]]);
    let s = yuzey(d, 'hayvan2_esek', 'm') + yuzey(G([[8, -88], [30, -74], [40, -42], [34, -10], [8, 2], [-12, -10], [-16, -44], [-6, -76]]), 'hayvan2_esekac', 's') + temas(d, B, k, '#2A2450', .5, 4);
    const m = G([[-58, -32], [-20, -22], [20, -21], [57, -30], [60, -4], [22, 8], [-22, 8], [-58, -4]]);
    s += yuzey(m, 'hayvan2_kilim', 's') + kirp(m, cizgi([[-60, -27], [-20, -17], [20, -16], [60, -25]].map(B), 3.4, '#FFD98A') + cizgi([[-60, -7], [-20, 3], [20, 3], [60, -7]].map(B), 3.4, '#FFD98A') + [-44, -22, 0, 22, 44].map(x => { const y = -8 - x * x * .004; return boya(yk([[x - 9, y], [x, y - 7], [x + 9, y], [x, y + 7]].map(B), 1.5), '#FFF1DA') + boya(yk([[x - 4, y], [x, y - 3.4], [x + 4, y], [x, y + 3.4]].map(B), 1), '#2F8F9C'); }).join(''));
    return s + yuzey(serit([[-34, -88], [0, -58], [40, -26]].map(B), [5.5, 5.5, 5.5]), 'hayvan2_kabuk', 's') + dikis([[-30, -84], [0, -58], [36, -29]].map(B), '#FFE0A8', 1.8)
      + `<g data-p="heybe">${yuzey(G([[26, -28], [44, -32], [62, -28], [66, -8], [60, 12], [44, 16], [28, 12], [23, -8]]), 'hayvan2_hasir', 's')}${yuzey(G([[24, -30], [44, -35], [64, -30], [65, -14], [46, -8], [26, -13]]), 'hayvan2_kilim', 's')}${dikis([[29, -16], [46, -12], [61, -17]].map(B), '#FFE0A8', 1.8)}${yuzey(el(...B([46, -9]), 4, 4), 'hayvan2_bandana', 's')}</g>`; },
  kolCiz(A, E, C) { return toyEl('hayvan2_yele', 14.5, C, E, false) + yuzey(uzuv(A, E, C, this.kol, 0, .95), 'hayvan2_esek', 'm'); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak, 0, .92), 'hayvan2_esek', 'm') + yuzey(uzuv(A, E, C, this.bacak, .7, .93, 1.6, true), 'hayvan2_esekac', 's'); },
  ayakCiz: (p, r, y) => toyAyak('hayvan2_yele', p, r, y, 1.02, false),
  kafa(yz, q) { const s1 = sal(q, 5), c = yz === 'sikis' ? 5 : 0, uz = yz === 'agla' ? 1 : 0;
    let s = yuzey(yk([[-20, -60, 8], [-56, -56, 8], [-74, -40, 4], [-62, -30, 3], [-82, -14, 4], [-64, -6, 3], [-80, 16, 4], [-60, 18, 3], [-68, 42, 4], [-40, 40, 8], [-16, 0, 8]]), 'hayvan2_yele', 's');
    const b = pz([[0, -68], [36, -62], [54, -36], [60, 0], [76, 30], [72 + c, 58], [40, 76], [2, 74], [-30 - c, 56], [-44, 20], [-56, -16], [-42, -54]]);
    s += yuzey(b, 'hayvan2_esek', 'l') + kirp(b, allik(-32, 24, 15, 12));
    s += yuzey(pz([[14, 18], [42, 14], [68, 22], [84 + c, 42], [76 + c, 66], [44, 82], [6, 80], [-24 - c, 64], [-26 - c, 40], [-8, 24]]), 'hayvan2_esekac', 'm');
    s += yumusak(el(-14, -12, 21, 23), '#EDE2E4', .8) + yumusak(el(42, -14, 19, 22), '#EDE2E4', .8);
    s += gozler(this, yz, { sol: [-13, -11], sag: [43, -13], a: 12.5, b: 16, kas: this.kas });
    /* inatçı yarı kapak */
    if (!['mutlu', 'gergin', 'kizgin', 'agla'].includes(yz)) s += kirp(el(-13, -11, 14.5, 18), boya('M-32,-34H6V-16L-32,-20Z', '#8E93B2') + cizgi([[-30, -19.5], [4, -16]], 4, '#33233F')) + kirp(el(43, -13, 13.5, 18), boya('M24,-36H62V-21L24,-18Z', '#8E93B2') + cizgi([[26, -18], [60, -21]], 4, '#33233F'));
    s += boya(el(16, 34, 4.6, 6.6, 22), '#7A5568', .85) + boya(el(52, 32, 4.6, 6.6, -22), '#7A5568', .85) + agiz(32, 55, .95, yz);
    /* perçem, hasır şapka, başak, kulaklar */
    const k1 = pz([[-86, -50], [-50, -66], [0, -74], [54, -70], [92, -56], [96, -46], [56, -48], [4, -50], [-48, -44], [-82, -40]]);
    s += yuzey(yk([[-34, -56, 6], [-30, -34, 5], [-20, -44, 3], [-10, -22, 5], [2, -40, 3], [12, -24, 5], [20, -40, 3], [34, -34, 5], [34, -58, 6]]), 'hayvan2_yele', 's');
    s += `<g data-p="sapka">${yuzey(k1, 'hayvan2_hasir', 'm')}${kirp(k1, cizgi([[-84, -46], [-46, -57], [4, -62], [56, -59], [94, -51]], 2.2, '#B5742E', .6) + cizgi([[-70, -58], [0, -69], [80, -62]], 2, '#B5742E', .4))}`;
    const kp = pz([[-34, -62], [-32, -92], [-20, -112], [6, -117], [32, -110], [42, -90], [42, -64], [4, -70]]);
    s += yuzey(kp, 'hayvan2_hasir', 'm') + kirp(kp, [-102, -92, -82].map(y => cizgi([[-40, y + 4], [4, y - 3], [48, y + 4]], 2.2, '#B5742E', .5)).join('') + [-22, -6, 10, 26].map(x => cizgi([[x, -120], [x * 1.2 - 2, -72]], 1.8, '#B5742E', .28)).join('')) + yuzey(pz([[-35, -78], [4, -86], [43, -79], [43, -64], [4, -70], [-35, -62]]), 'hayvan2_kilim', 's') + '</g>';
    s += cizgi([[34, -72], [44, -96], [48, -118]], 3, '#C98A34') + [[46, -106], [48, -114], [49, -122]].map(p => yuzey(el(p[0] - 5, p[1], 3.4, 6, -30), 'hayvan2_altin', 's') + yuzey(el(p[0] + 5, p[1], 3.4, 6, 30), 'hayvan2_altin', 's')).join('');
    const ku = (A, E, C, w) => yuzey(uzuv(A, E, C, w), 'hayvan2_esek', 'm') + yuzey(uzuv([A[0] * .9 + E[0] * .1, A[1] * .9 + E[1] * .1], E, [C[0] * .8 + E[0] * .2, C[1] * .8 + E[1] * .2], [w[0] * .4, w[1] * .52, w[2] * .5]), 'hayvan2_kulakic', 's');
    s += '<g data-p="kulaklar">' + ku([-52, -58], [-86, -102], [-80 - s1 - uz * 50, -142 + uz * 46], [10, 22, 7]) + ku([66, -60], [96, -108], [126 + s1, -118 + uz * 34], [10, 21, 7]) + '</g>';
    return s + terle(yz, [-84, -34], [96, -24]); } });

/* ================= 4) TOPAÇ — kirpi ================= */
const dikenli = (x, y, a, b, n, f, u = 1.2) => yk(Array.from({ length: n * 2 }, (_, i) => { const t = (f + i * 180 / n) * R, k = i % 2 ? 1 : u; return [x + Math.cos(t) * a * k, y + Math.sin(t) * b * k, i % 2 ? 4 : 5]; }));
D.kayit({ id: 'kirpi', ad: 'Topaç', kat: 'hayvan', alt: 'Orman', renk: '#A3B938', koyu: '#566F2A', acik: '#E6F09C', iris: '#8A6A1E', kas: '#6E3F38', w: 54, h: 74, L: 42, bas: [16, -40], kol: [15, 14, 12], kolL: 74, bacak: [20, 16, 14], ayak: 1.05, deri: 'hayvan2_kirpi', ayakM: 'hayvan2_diken2',
  arka(G, B, yz, q) { const c = B([-26, (q || '')[0] === 's' ? -52 : -44]); return `<g data-p="dikenler">${yuzey(dikenli(c[0], c[1], 68, 62, 15, 0, 1.2), 'hayvan2_diken', 'm')}${[200, 180, 160, 140].map(t => { const p = [c[0] + Math.cos(t * R) * 56, c[1] + Math.sin(t * R) * 52]; return cizgi([p, [c[0] + Math.cos(t * R) * 68, c[1] + Math.sin(t * R) * 63]], 5, '#E2B384', .75); }).join('')}</g>`; },
  govde(G, B, yz, k) { const d = G([[-22, -78], [24, -78], [46, -54], [56, -24], [48, 6], [24, 18], [-22, 18], [-48, 6], [-54, -24], [-42, -54]]);
    let s = yuzey(d, 'hayvan2_kirpi', 'm');
    const sol = G([[-26, -80], [-6, -74], [6, -44], [8, -12], [2, 10], [-26, 14], [-52, 4], [-58, -24], [-46, -56]]), sag = G([[26, -80], [36, -76], [50, -54], [60, -24], [54, 4], [36, 12], [26, 8], [22, -14], [22, -46]]);
    s += yuzey(sol, 'hayvan2_yelek', 'm') + yuzey(sag, 'hayvan2_yelek', 'm') + dikis([[-8, -66], [1, -42], [3, -12], [-2, 5]].map(B), '#F6FAC8') + dikis([[30, -66], [27, -42], [27, -12], [31, 4]].map(B), '#F6FAC8');
    s += [[-2, -36], [2, -16]].map(p => yuzey(el(...B(p), 4.6, 4.6), 'hayvan2_kabuk', 's')).join('');
    /* cepten bakan topaç */
    s += `<g data-p="topac">${cizgi([[-28, -38], [-27, -56]].map(B), 5, '#8A4A2C')}${yuzey(G([[-48, -34], [-28, -44], [-8, -34], [-12, -16], [-28, -4], [-44, -16]]), 'hayvan2_kiraz', 's')}${cizgi([[-46, -31], [-28, -26], [-10, -31]].map(B), 4, '#FFE09A')}</g>` + yuzey(G([[-51, -18], [-28, -14], [-5, -18], [-7, 3], [-26, 9], [-48, 3]]), 'hayvan2_yelek', 's') + dikis([[-47, -12], [-28, -8], [-9, -12]].map(B), '#F6FAC8');
    return s + temas(d, B, k, '#7A4A2C', .45, 2); },
  kafa(yz) { const c = yz === 'sikis' ? 7 : 0, dk = [];
    for (const [r, a0, a1, n] of [[.86, 150, 338, 11], [.64, 165, 322, 8]]) for (let i = 0; i < n; i++) { const t = (a0 + (a1 - a0) * i / (n - 1)) * R, x = -8 + Math.cos(t) * 92 * r, y = -20 + Math.sin(t) * 74 * r; dk.push(cizgi([[x, y], [x + Math.cos(t) * 13, y + Math.sin(t) * 13]], 5.4, '#E2B384', .8)); }
    let s = `<g data-p="dikenler">${yuzey(dikenli(-8, -22, 88, 70, 19, 4, 1.2), 'hayvan2_diken', 'l')}${dk.join('')}</g>`;
    s += yuzey(el(-46, -38, 17, 17), 'hayvan2_diken2', 's') + yuzey(el(-44, -35, 10, 10), 'hayvan2_burun', 's') + yuzey(el(58, -42, 14, 15), 'hayvan2_diken2', 's') + yuzey(el(57, -39, 8, 9), 'hayvan2_burun', 's');
    const b = pz([[10, -26], [24, -40], [46, -38], [64, -16], [74, 8], [84 + c, 26], [64, 48], [30, 62], [-10, 60], [-46 - c, 44], [-62 - c, 16], [-54, -14], [-34, -34], [-8, -40]]);
    s += yuzey(b, 'hayvan2_kirpi', 'l') + kirp(b, allik(-38, 32, 19, 14) + allik(70, 34, 13, 12));
    s += yuzey(pz([[14, 16], [30, 10], [48, 14], [58, 24], [48, 36], [28, 38], [12, 30]]), 'hayvan2_kirpi', 's');
    s += gozler(this, yz, { sol: [-18, 2], sag: [50, -2], a: 13.5, b: 17, kas: this.kas });
    s += yuzey(pz([[26, 13], [37, 8], [48, 13], [47, 23], [37, 28], [27, 23]]), 'burun', 's') + boya(el(33, 14, 4, 2.2, -10), '#fff', .7) + agiz(27, 43, .8, yz);
    s += [[-34, 20], [-27, 25], [-39, 27]].map(p => boya(el(...p, 2, 2), '#C2744E', .7)).join('');
    /* dikene takılan yaprak ve kuşburnu */
    const g = [-44, -78]; s += `<g data-p="yaprak">${yuzey(yk([[14, 16, 3], [20, -4, 5], [10, -8, 2], [12, -28, 5], [-2, -20, 2], [-16, -36, 5], [-18, -16, 2], [-38, -16, 5], [-28, -2, 2], [-34, 14, 5], [-14, 10, 3]].map(p => [g[0] + p[0], g[1] + p[1], p[2]])), 'hayvan2_guz', 's')}${cizgi([[g[0] + 20, g[1] + 24], [g[0] + 4, g[1] + 4], [g[0] - 12, g[1] - 22]], 2.6, '#A8322E', .7)}${cizgi([[g[0] + 4, g[1] + 4], [g[0] - 22, g[1] - 4]], 2.2, '#A8322E', .6)}</g>`;
    s += cizgi([[30, -66], [40, -84], [54, -92]], 3, '#5E7A2E') + cizgi([[38, -80], [34, -96]], 3, '#5E7A2E') + yuzey(el(58, -94, 8.5, 9), 'hayvan2_kiraz', 's') + yuzey(el(33, -101, 8, 8.5), 'hayvan2_kiraz', 's');
    return s + terle(yz, [-116, -22], [104, -34]); } });

/* ================= 5) FINDIK — sincap ================= */
D.kayit({ id: 'sincap', ad: 'Fındık', kat: 'hayvan', alt: 'Orman', renk: '#C9603C', koyu: '#7A2A38', acik: '#FFC79E', iris: '#0F8C8C', kas: '#6E2832', w: 40, h: 76, L: 46, bas: [12, -42], kol: [14, 12, 11], kolL: 78, bacak: [23, 15, 13], ayak: 1.1, deri: 'hayvan2_sincap', ayakM: 'hayvan2_sincapac',
  arka(G, B, yz, q) { const s = sal(q, 9), P = kuy([[-14, -6], [-66, 6], [-110, -34], [-106 + s * .4, -98], [-92 + s * .8, -154], [-122 + s, -196], [-160 + s, -184], [-172 + s, -148]], q).map(B), W = [10, 26, 39, 42, 38, 29, 16, 4], I = [1, 9, 18, 20, 18, 13, 7, 2];
    return `<g data-p="kuyruk">${yuzey(serit(P, W), 'hayvan2_sincap', 'l')}${yuzey(serit(P, I, .1, .95), 'hayvan2_guz', 'm', 'opacity=".75"')}${[[-120, -50, -112, -82], [-86, -46, -84, -76], [-118, -112, -110, -140], [-80, -112, -72, -140]].map(p => cizgi([B([p[0] + s * .4, p[1]]), B([(p[0] + p[2]) / 2 - 4 + s * .4, (p[1] + p[3]) / 2]), B([p[2] + s * .6, p[3]])], 3, '#7A2A38', .3)).join('')}</g>`; },
  govde(G, B, yz, k) { const d = G([[-16, -84], [18, -84], [32, -60], [44, -26], [40, 2], [22, 14], [-18, 14], [-38, 2], [-42, -26], [-30, -60]]);
    let s = yuzey(d, 'hayvan2_sincap', 'm') + yuzey(G([[6, -72], [24, -58], [34, -26], [26, 0], [6, 8], [-12, -2], [-16, -30], [-6, -58]]), 'hayvan2_sincapac', 's') + temas(d, B, k, '#6A2436', .5, 2);
    s += yuzey(serit([[-26, -72], [2, -46], [30, -18]].map(B), [4.6, 4.6, 4.6]), 'hayvan2_kabuk', 's') + dikis([[-24, -70], [2, -46], [28, -20]].map(B), '#FFE2B0', 1.6);
    /* palamut çanta */
    return s + `<g data-p="canta">${yuzey(G([[14, -14], [34, -10], [56, -14], [55, 6], [44, 20], [34, 27], [24, 20], [14, 6]]), 'hayvan2_palamut', 'm')}${yuzey(G([[8, -20], [18, -34], [36, -38], [54, -33], [62, -19], [58, -8], [34, -4], [11, -9]]), 'hayvan2_kabuk', 's')}${[[18, -22], [30, -26], [43, -25], [54, -20], [24, -13], [37, -14], [49, -13]].map(p => cizgi([[p[0] - 5, p[1] - 2], [p[0], p[1] + 3], [p[0] + 5, p[1] - 2]].map(B), 2, '#E2BC88', .6)).join('')}${yuzey(el(...B([35, -3]), 5, 5), 'hayvan2_altin', 's')}</g>`; },
  el: (C, E, y) => D.elCiz('hayvan2_sincapac', 13, C, E, y),
  kafa(yz, q) { const c = yz === 'sikis' ? 8 : 0, s1 = sal(q, 4);
    const kl = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})">${yuzey(yk([[-20, 14, 8], [-19, -22, 10], [-9, -46, 3], [-5, -34, 2], [2, -58, 3], [6, -34, 2], [13, -44, 3], [20, -20, 10], [20, 14, 8]]), 'hayvan2_sincap', 'm')}${yuzey(pz([[-9, 8], [-9, -14], [1, -28], [11, -13], [10, 8]]), 'hayvan2_kulakic', 's')}</g>`;
    let s = `<g data-p="kulaklar">${kl(-44, -56, -20)}${kl(54, -58, 18)}</g>`;
    const b = pz([[4, -62], [42, -54], [66, -28], [73, -4], [86 + c, 16], [86 + c, 42], [64, 60], [26, 67], [-20, 66], [-62, 60], [-84 - c, 42], [-84 - c, 16], [-68, -4], [-60, -30], [-34, -54]]);
    s += yuzey(b, 'hayvan2_sincap', 'l') + kirp(b, yumusak(el(-18, 2, 23, 26), '#FFD9B4', .75) + yumusak(el(52, 0, 21, 25), '#FFD9B4', .75) + yuzey(pz([[8, 20], [21, 12], [34, 20], [54, 22], [64, 38], [56, 56], [34, 63], [21, 76], [8, 63], [-14, 58], [-24, 40], [-14, 24]]), 'hayvan2_sincapac', 's') + allik(-52, 32, 20, 14) + allik(76, 28, 12, 13));
    s += gozler(this, yz, { sol: [-18, 0], sag: [52, -2], a: 14, b: 18, kas: this.kas });
    /* dişler her ifadede görünür */
    if (!['kizgin', 'mutlu', 'agla', 'gergin'].includes(yz)) s += boya(yk([[11, 38], [32, 38], [31, 55], [12, 55]], 4), '#6B2B48') + boya(yk([[12.5, 38], [21, 38], [21, 53], [13, 53]], 3), '#FFFDF6') + boya(yk([[22, 38], [30.5, 38], [30, 53], [22, 53]], 3), '#FFFDF6') + cizgi([[4, 36], [11, 40], [21.5, 36], [32, 40], [39, 35]], 3.4, '#6B2B48');
    else { s += agiz(21, 41, .84, yz); if (yz !== 'gergin') { const y = yz === 'agla' ? 34 : 36; s += boya(yk([[13, y], [21, y], [21, y + 13], [13.5, y + 13]], 3), '#FFFFFF') + boya(yk([[22, y], [30, y], [29.5, y + 13], [22, y + 13]], 3), '#FFFFFF') + cizgi([[21.5, y + 1], [21.5, y + 11]], 1.3, '#D9A9B0'); } }
    s += yuzey(pz([[12, 17], [21, 14], [31, 17], [28, 25], [21.5, 28], [15, 25]]), 'burun', 's') + boya(el(18, 18, 3.4, 1.7), '#fff', .7);
    s += cizgi([[-30, 34], [-56, 30], [-80, 32]], 2.4, '#FFE6CC', .75) + cizgi([[-29, 42], [-54, 43], [-76, 49]], 2.4, '#FFE6CC', .75);
    /* bandana */
    const t = pz([[-64, -30], [-52, -52], [-30, -64], [4, -70], [40, -63], [58, -48], [68, -28], [40, -37], [4, -42], [-34, -38]]);
    s += `<g data-p="bandana">${yuzey(uzuv([-60, -34], [-84, -34 - s1], [-104, -18 - s1 * 2], [6, 10, 9]), 'hayvan2_bandana', 's')}${yuzey(uzuv([-60, -32], [-78, -20], [-88 - s1, 2], [6, 9, 8]), 'hayvan2_bandana', 's')}${yuzey(t, 'hayvan2_bandana', 'm')}${kirp(t, [[-44, -46], [-26, -54], [-8, -50], [8, -60], [24, -49], [42, -54], [54, -41], [-10, -66], [28, -66]].map(p => boya(el(...p, 3.3, 3.3), '#FFF3D0', .95)).join('') + dikis([[-60, -34], [-34, -43], [4, -47], [40, -42], [64, -33]], '#D6FFF0', 1.7, .6))}${yuzey(el(-61, -33, 9, 10), 'hayvan2_bandana', 's')}</g>`;
    return s + terle(yz, [-100, -46], [98, -34]); } });

/* ================= 6) ÇINAR — geyik ================= */
D.kayit({ id: 'geyik', ad: 'Çınar', kat: 'hayvan', alt: 'Orman', renk: '#2F9E68', koyu: '#14564E', acik: '#A9E8B8', iris: '#8A4E22', kas: '#7A4034', w: 42, h: 98, L: 62, bas: [12, -44], kol: [17, 14, 11], kolL: 92, bacak: [19, 14, 11], ayak: .92, deri: 'hayvan2_geyik',
  arka: (G, B, yz, q) => { const s = sal(q, 5); return yuzey(G([[-30, -6], [-52, -14 - s], [-66, -34 - s], [-58, -8], [-40, 8]]), 'hayvan2_geyikac', 's'); },
  govde(G, B, yz, k) { const boyun = G([[-18, -128], [22, -128], [26, -92], [0, -78], [-22, -92]]), d = G([[-20, -102], [22, -102], [40, -84], [44, -46], [46, 2], [26, 10], [-22, 10], [-44, 2], [-43, -46], [-38, -84]]);
    let s = yuzey(boyun, 'hayvan2_geyik', 's') + yuzey(d, 'hayvan2_gomlek', 'm'); const c = [];
    for (const x of [-32, -8, 30]) c.push(boya(G([[x - 5, -110], [x + 5, -110], [x + 6, -40], [x + 6, 16], [x - 5, 16], [x - 6, -40]]), '#0F4C48', .42), cizgi([[x + 10, -110], [x + 11, 16]].map(B), 2, '#FFE28A', .75));
    for (const y of [-76, -46, -16]) c.push(boya(G([[-56, y - 6], [0, y - 2], [56, y - 6], [56, y + 4], [0, y + 8], [-56, y + 4]]), '#0F4C48', .42), cizgi([[-56, y + 9], [0, y + 13], [56, y + 9]].map(B), 2, '#FFE28A', .75));
    s += kirp(d, c.join('') + cizgi([[11, -96], [13, -40], [12, 14]].map(B), 9, '#2F9A62') + cizgi([[6, -96], [8, -40], [7, 14]].map(B), 2, '#0F4C48', .6));
    s += [-26, -6].map(y => yuzey(el(...B([12.5, y]), 3.6, 3.6), 'hayvan2_geyikac', 's')).join('') + yuzey(G([[22, -26], [38, -28], [38, -12], [30, -7], [22, -11]]), 'hayvan2_gomlek', 's');
    return s + temas(d, B, k, '#0E3E40', .5, 4); },
  kolCiz(A, E, C) { const u = uzuv(A, E, C, this.kol, 0, .66, 2, true); return toyEl('hayvan2_toynak', 12.5, C, E) + yuzey(uzuv(A, E, C, this.kol, .4, .96), 'hayvan2_geyik', 's') + yuzey(u, 'hayvan2_gomlek', 'm') + kirp(u, [.16, .4].map(t => boya(uzuv(A, E, C, this.kol, t, t + .09, 3, true), '#0F4C48', .42)).join('')) + yuzey(uzuv(A, E, C, this.kol, .56, .68, 4, true), 'hayvan2_gomlek', 's'); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak, .4, .95), 'hayvan2_geyik', 's') + yuzey(uzuv(A, E, C, this.bacak, 0, .66, 2.5, true), 'hayvan2_pant', 'm') + yuzey(uzuv(A, E, C, this.bacak, .57, .68, 4.5, true), 'hayvan2_pant', 's'); },
  ayakCiz: (p, r, y) => toyAyak('hayvan2_toynak', p, r, y, .88),
  on(G, B, yz, q) { const s = sal(q, 3), y = -58; return `<g data-p="durbun">${yuzey(yk([[-28, -104, 4], [-4, -88, 3], [8, -84, 2], [24, -90, 3], [36, -102, 4], [40, -84, 4], [24, -72, 4], [9, -82, 2], [-12, -70, 4], [-34, -86, 4]].map(p => [...B(p), p[2]])), 'hayvan2_gomlek', 's')}${cizgi([[-24, -88], [-12 + s, y]].map(B), 3.4, '#8C4A34')}${cizgi([[32, -88], [30 + s, y]].map(B), 3.4, '#8C4A34')}${yuzey(G([[-4 + s, y - 6], [22 + s, y - 6], [22 + s, y + 8], [-4 + s, y + 8]]), 'hayvan2_durbun', 's')}${[-6, 24].map(x => yuzey(G([[x - 8 + s, y - 10], [x + 8 + s, y - 10], [x + 12 + s, y + 10], [x + 10 + s, y + 18], [x - 10 + s, y + 18], [x - 12 + s, y + 10]]), 'hayvan2_durbun', 's') + yuzey(el(...B([x + s, y + 14]), 9.5, 7), 'hayvan2_orgu', 's')).join('')}</g>`; },
  kafa(yz, q) { const c = yz === 'sikis' ? 6 : 0, s1 = sal(q, 3), dal = (P, W) => yuzey(serit(P, W), 'hayvan2_dal', 's');
    let s = '<g data-p="boynuz" transform="translate(0.8,-5.8) scale(.88)">' + dal([[-34, -92], [-62, -96], [-84, -116]], [6, 6, 3.6]) + dal([[-46, -114], [-34, -132], [-36, -152]], [6, 5.5, 3.6]) + dal([[-20, -48], [-28, -82], [-50, -112], [-70, -148]], [8, 8, 7, 4])
      + dal([[50, -92], [78, -92], [102, -106]], [6, 7, 4]) + dal([[62, -112], [52, -130], [56, -152]], [6, 5.5, 3.6]) + dal([[34, -48], [42, -82], [64, -112], [86, -144]], [8, 8, 7, 4]) + '</g>';
    s += '<g data-p="kulaklar">' + yuzey(pz([[-40, -30], [-66, -56], [-100, -58], [-112, -44], [-92, -24], [-64, -12], [-44, -12]]), 'hayvan2_geyik', 'm') + yuzey(pz([[-54, -30], [-72, -44], [-98, -46], [-84, -30], [-64, -20]]), 'hayvan2_kulakic', 's') + yuzey(pz([[50, -32], [74, -58], [106, -62], [118, -48], [100, -28], [74, -14], [54, -14]]), 'hayvan2_geyik', 'm') + yuzey(pz([[64, -31], [80, -46], [104, -50], [92, -34], [74, -22]]), 'hayvan2_kulakic', 's') + '</g>';
    const b = pz([[6, -62], [38, -57], [60, -32], [66, -2], [64 + c, 26], [52, 52], [28, 66], [2, 62], [-28, 46], [-52 - c, 22], [-58, -8], [-50, -36], [-26, -57]]);
    s += yuzey(b, 'hayvan2_geyik', 'l') + kirp(b, yuzey(pz([[16, 12], [40, 12], [58, 26], [74, 30], [70, 84], [-20, 84], [-40, 46], [-16, 34], [4, 26]]), 'hayvan2_geyikac', 's') + allik(-36, 26, 17, 12) + allik(64, 20, 10, 12));
    s += yumusak(el(-15, 3, 22, 25), '#FFEFD8', .5) + yumusak(el(49, 1, 20, 24), '#FFEFD8', .5);
    s += [[-4, -42, 4], [12, -34, 4.6], [26, -44, 3.8], [10, -50, 3]].map(p => boya(el(p[0], p[1], p[2], p[2] * .85), '#FFF3DE', .95)).join('');
    s += yuzey(pz([[-18, -54], [-14, -68], [2, -78], [22, -80], [38, -72], [28, -68], [34, -58], [22, -58], [18, -48], [8, -54], [-2, -46], [-8, -53]]), 'hayvan2_dal', 's');
    s += gozler(this, yz, { sol: [-15, 0], sag: [48, -2], a: 13.5, b: 18, kas: this.kas });
    s += yuzey(pz([[13, 20], [27, 15], [42, 20], [41, 31], [28, 38], [15, 31]]), 'burun', 'm') + boya(el(22, 21, 5, 2.4, -8), '#fff', .75) + agiz(28, 49, .76, yz);
    /* minik kuş */
    const kx = 92, ky = -114 - Math.abs(s1), mu = yz === 'mutlu', kork = yz === 'gergin' || yz === 'kizgin' || yz === 'agla';
    s += `<g data-p="kus" transform="translate(${n1(kx)},${n1(ky)}) rotate(${mu ? -8 : 0})">${cizgi([[-4, 14], [-4, 22]], 2.6, '#C4622A')}${cizgi([[4, 14], [4, 22]], 2.6, '#C4622A')}${yuzey(yk([[-12, 2, 3], [-34, -6, 4], [-30, 8, 3], [-10, 14, 3]]), 'hayvan2_kus', 's')}${yuzey(pz([[-4, -20], [10, -18], [18, -4], [14, 12], [0, 17], [-14, 11], [-17, -4]]), 'hayvan2_kus', 's')}${yuzey(yk([[-4, -17, 2], [-10, -30, 3], [-1, -25, 1], [4, -33, 3], [6, -17, 2]]), 'hayvan2_kus', 's')}${yuzey(el(6, 6, 9, 8), 'hayvan2_geyikac', 's')}${yuzey(yk([[16, -9, 2], [29, -3, 2], [16, 1, 2]]), 'hayvan2_altin', 's')}${mu ? cizgi([[4, -5], [7.5, -9], [11, -5]], 2.6, '#33233F') : boya(el(8, -6, kork ? 4.2 : 3.4, kork ? 4.6 : 3.6), '#33233F') + boya(el(7, -7.5, 1.3, 1.3), '#fff')}${yuzey(mu ? pz([[-8, 0], [-14, -18], [-26, -24], [-20, -4], [-10, 8]]) : pz([[-10, -4], [0, 0], [-2, 9], [-14, 9], [-20, 3]]), 'hayvan2_kiraz', 's')}</g>`;
    return s + terle(yz, [-80, 0], [92, 2]); } });
})();
