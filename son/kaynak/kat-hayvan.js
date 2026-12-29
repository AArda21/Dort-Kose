/* Hayvan kadrosu: Tarçın, Paşa, Vırak, Mantı, Kurnaz, Ürü. karakter.js ve rig.js'ten sonra yüklenir. */
(function () {
'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, damla, gozler, allik } = D.yardim, R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10;
let say = 0;
/* sıkılı dişler açık renkli çenede kaybolmasın diye koyu ağız payı */
const agiz = (x, y, o, yz) => (yz === 'gergin' ? `<path transform="translate(${x},${y}) scale(${o * 1.0})" d="M-17,-2 C-16,-9 17,-10 18,-3 C19,8 15,12 8,12 C0,13 -8,13 -13,11 C-17,9 -18,4 -17,-2Z" fill="#6B2B48" stroke="#6B2B48" stroke-width="5" stroke-linejoin="round"/>` : '') + D.yardim.agiz(x, y, o, yz);
D.yeniMalzeme({
  hayvan_kedi: ['#F79A45', '#C2502F', '#FFCF8C', '#FFE9C0'], hayvan_kediak: ['#FFF3E0', '#DDA08A', '#FFFFFF', '#FFFFFF'], hayvan_fular: ['#E8433F', '#8E1F48', '#FF9384', '#FFC4B4'],
  hayvan_kangal: ['#EBC48E', '#A8663F', '#FFE8C0', '#FFF5DE'], hayvan_maske: ['#6A4C50', '#33203A', '#A07C78', '#CBA89C'], hayvan_kangalak: ['#FFF1DA', '#D09A78', '#FFFFFF', '#FFFFFF'], hayvan_tasma: ['#D23B45', '#7A1840', '#FF8A80', '#FFBDB0'], hayvan_altin: ['#FFC23A', '#CC6A1E', '#FFEDA0', '#FFF8D8'],
  hayvan_kurbaga: ['#7CC653', '#2B7F5C', '#C9F08C', '#E8FFC0'], hayvan_kurbagaac: ['#E4F3AE', '#8DBE6A', '#FBFFE0', '#FFFFFF'], hayvan_yagmur: ['#FFCB2E', '#DE7A1F', '#FFEE95', '#FFF9D2'], hayvan_astar: ['#EE9A28', '#B25522', '#FFC968', '#FFE3A0'],
  hayvan_panda: ['#FFF8EE', '#C9AFC6', '#FFFFFF', '#FFFFFF'], hayvan_pandako: ['#544A70', '#262044', '#8C80AE', '#B9AED6'], hayvan_bere: ['#23A79C', '#0E5C70', '#7FE3C6', '#BDF7E0'], hayvan_ponpon: ['#FF8A5C', '#C8433F', '#FFC29A', '#FFE0C6'],
  hayvan_tilki: ['#EE6A2F', '#A62B34', '#FFAA68', '#FFD3A0'], hayvan_tilkiak: ['#FFF4E6', '#D9A5A0', '#FFFFFF', '#FFFFFF'], hayvan_corap: ['#5B3346', '#2B1530', '#916070', '#BD8C98'], hayvan_kapus: ['#8D5BD6', '#46288C', '#C6A2F6', '#E4D0FF'], hayvan_kapusic: ['#5F3AA6', '#2F1A68', '#8D66D0', '#B493EA'],
  hayvan_horoz: ['#FFD06A', '#DB7A34', '#FFF0B4', '#FFF9DC'], hayvan_gogus: ['#B5364E', '#641541', '#EC7C7C', '#FFB4A6'], hayvan_ibik: ['#EE3A46', '#9A1546', '#FF8C86', '#FFC2B6'], hayvan_tuy1: ['#1E9C94', '#0D4C68', '#6FE0C0', '#B4F7DC'], hayvan_tuy2: ['#35589F', '#1D2A66', '#7FA6EA', '#B4D0FF'], hayvan_gaga: ['#FF8A2B', '#C4422A', '#FFC27A', '#FFE3B4'],
});
/* köşesi yuvarlatılmış çokgen: P [x,y,r?] */
const yk = (P, r = 8) => { const n = P.length; let d = ''; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], q = b[2] === undefined ? r : b[2], u = (s) => { const l = Math.hypot(s[0] - b[0], s[1] - b[1]) || 1, t = Math.min(q, l * .48) / l; return [n1(b[0] + (s[0] - b[0]) * t), n1(b[1] + (s[1] - b[1]) * t)]; }, p = u(a), s = u(c); d += `${i ? 'L' : 'M'}${p}Q${n1(b[0])},${n1(b[1])} ${s}`; } return d + 'Z'; };
/* çok noktalı şerit (kuyruk): P noktaları, W yarı kalınlıklar, t0-t1 dilimi */
const serit = (P, W, t0 = 0, t1 = 1, ek = 0) => { const n = P.length - 1, g = i => P[Math.max(0, Math.min(n, i))], at = t => { const u = Math.min(t * n, n - 1e-4), i = Math.floor(u), f = u - i, c = j => { const [a, b, q, e] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * b + (q - a) * f + (2 * a - 5 * b + 4 * q - e) * f * f + (3 * b - a - 3 * q + e) * f * f * f); }, s = f * f * (3 - 2 * f); return [c(0), c(1), W[i] + (W[i + 1] - W[i]) * s + ek]; };
  const S = [], A = [], N = 14, tan = t => { const a = at(Math.max(0, t - .01)), b = at(Math.min(1, t + .01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  for (let i = 0; i <= N; i++) { const t = t0 + (t1 - t0) * i / N, p = at(t), v = tan(t); S.push([p[0] + v[1] * p[2], p[1] - v[0] * p[2]]); A.unshift([p[0] - v[1] * p[2], p[1] + v[0] * p[2]]); }
  const uc = (t, y) => { const p = at(t), v = tan(t), k = (t <= 0 || t >= 1) ? 1 : .35; return [p[0] + v[0] * p[2] * k * y, p[1] + v[1] * p[2] * k * y]; };
  return pz([...S, uc(t1, 1), ...A, uc(t0, -1)]); };
const kirp = (d, ic) => { const i = 'hyv' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
const boya = (d, r, o = 1) => `<path d="${d}" fill="${r}" opacity="${o}"/>`;
const yumusak = (d, r, o = 1, f = 'y3') => `<path d="${d}" fill="${r}" opacity="${o}" filter="url(#${f})"/>`;
/* kafanın gövdeye düşen gölgesi */
const temas = (d, B, k, r, o = .5, y = 0) => { const c = B([k.bas[0] * .6, -k.h + 14 + y]); return kirp(d, `<ellipse cx="${n1(c[0])}" cy="${n1(c[1])}" rx="${k.w}" ry="26" fill="${r}" opacity="${o}" filter="url(#y7)"/>`); };
const sal = (q, g = 1) => q[0] === 'b' ? Math.sin((+q[1]) / 6 * Math.PI * 2) * g : q[0] === 'k' ? [0, .7, 1, .4][+q[1]] * g : 0;
const terle = (yz, a, b) => yz === 'sikis' || yz === 'gergin' ? damla(a[0], a[1], .95, -16) + damla(b[0], b[1], .82, 16) : '';
const yer = (C, B) => { const a = Math.atan2(C[1] - B[1], C[0] - B[0]), c = Math.cos(a), s = Math.sin(a); return (x, y) => [C[0] + x * c - y * s, C[1] + x * s + y * c]; };

/* ================= 1) TARÇIN — sokak kedisi ================= */
const KC = '#C9552C';
D.kayit({ id: 'kedi', ad: 'Tarçın', kat: 'hayvan', renk: '#FF7F32', koyu: '#B23F26', acik: '#FFCB94', iris: '#B8641A', kas: '#A8431F', w: 43, h: 86, L: 57, bas: [8, -44], kol: [15, 13, 13], kolL: 90, bacak: [21, 17, 14], ayak: .98, deri: 'hayvan_kedi', ayakM: 'hayvan_kediak',
  arka(G, B, yz, q) { const s = sal(q, 8), P = [[-22, -8], [-62, 8], [-98, -18], [-92 + s * .4, -66], [-112 + s, -104], [-146 + s, -96], [-140 + s, -74]].map(B), W = [10, 11.5, 12.5, 12.5, 12, 11, 8];
    return `<g data-p="kuyruk">${yuzey(serit(P, W), 'hayvan_kedi', 'm')}${[.22, .38, .53, .67].map(t => boya(serit(P, W, t, t + .06, -.4), KC, .85)).join('')}${yuzey(serit(P, W, .84, 1, .8), 'hayvan_kediak', 's')}</g>`; },
  govde(G, B, yz, k) { const d = G([[-18, -94], [18, -94], [34, -68], [43, -34], [39, -3], [22, 12], [-16, 12], [-37, 0], [-43, -30], [-34, -66]]);
    return yuzey(d, 'hayvan_kedi', 'm') + kirp(d, [-44, -26, -8].map((y, i) => boya(G([[-50, y - 6], [-26 + i * 3, y - 1], [-14 + i * 2, y + 3], [-28, y + 6], [-50, y + 5]]), KC, .85)).join('')) + yuzey(G([[8, -74], [28, -60], [34, -30], [26, -4], [8, 4], [-8, -8], [-10, -36], [-4, -62]]), 'hayvan_kediak', 's') + temas(d, B, k, '#A83A2C', .45); },
  on(G, B, yz, q) { const s = sal(q, 3), f = G([[-38, -92], [-10, -80], [16, -78], [42, -88], [48, -74], [36, -56], [20, -36], [12, -30], [2, -38], [-18, -56], [-42, -74]]);
    return `<g data-p="fular">${yuzey(uzuv(B([-36, -80]), B([-54, -78 + s]), B([-72, -62 + s * 2]), [6, 9, 11]), 'hayvan_fular', 's')}${yuzey(uzuv(B([-36, -78]), B([-46, -62]), B([-58 + s, -42]), [6, 8, 10]), 'hayvan_fular', 's')}${yuzey(f, 'hayvan_fular', 'm')}${[[-16, -66], [2, -60], [20, -62], [12, -46]].map(p => { const c = B(p); return boya(el(c[0], c[1], 3.4, 3.4), '#FFE3CF', .95); }).join('')}${yuzey(el(...B([-37, -79]), 9, 9), 'hayvan_fular', 's')}</g>`; },
  kolCiz(A, E, C, y) { return yuzey(uzuv(A, E, C, this.kol), 'hayvan_kedi', 'm') + [.34, .54].map(t => boya(uzuv(A, E, C, this.kol, t, t + .09, -.5, true), KC, .8)).join('') + D.elCiz('hayvan_kediak', 15, C, E, y); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak), 'hayvan_kedi', 'm') + [.36, .54].map(t => boya(uzuv(A, E, C, this.bacak, t, t + .08, -.6, true), KC, .8)).join('') + yuzey(uzuv(A, E, C, this.bacak, .78, 1, 1), 'hayvan_kediak', 's'); },
  kafa(yz) { const c = yz === 'sikis' ? 6 : 0;
    const b = pz([[0, -62], [42, -56], [70, -32], [80, -2], [96 + c, 10], [82 + c, 22], [90 + c, 36], [64, 46], [30, 60], [-16, 60], [-52, 50], [-82 - c, 42], [-74 - c, 26], [-92 - c, 14], [-76, 0], [-66, -32], [-38, -56]]);
    let s = '<g data-p="kulaklar">' + yuzey(yk([[-74, -14, 12], [-90, -106, 13], [-66, -93, 4], [-63, -76, 3], [-44, -83, 5], [-6, -48, 12]]), 'hayvan_kedi', 'm') + yuzey(yk([[-64, -30, 8], [-78, -87, 7], [-63, -78, 4], [-57, -66, 3], [-46, -68, 5], [-22, -46, 8]]), 'pembe', 's') + yuzey(yk([[24, -46, 12], [88, -108, 13], [82, -14, 12]]), 'hayvan_kedi', 'm') + yuzey(yk([[42, -48, 8], [79, -88, 7], [75, -28, 8]]), 'pembe', 's') + '</g>';
    s += yuzey(b, 'hayvan_kedi', 'l') + kirp(b, [boya(pz([[10, -72], [26, -72], [25, -46], [19, -30], [13, -46]]), KC), boya(pz([[-20, -72], [-6, -72], [0, -50], [2, -36], [-9, -46]]), KC), boya(pz([[42, -70], [56, -62], [42, -46], [36, -36], [36, -50]]), KC), boya(pz([[-96, -8], [-66, -4], [-52, 2], [-68, 6], [-96, 6]]), KC), boya(pz([[-98, 20], [-70, 20], [-54, 21], [-68, 29], [-98, 34]]), KC), boya(pz([[100, -6], [84, -4], [76, 2], [86, 7], [100, 6]]), KC)].join('') + allik(-36, 34, 20, 14) + allik(74, 32, 14, 13));
    s += yuzey(pz([[22, 20], [38, 20], [52, 32], [48, 48], [28, 57], [8, 55], [-9, 46], [-9, 30], [6, 20]]), 'hayvan_kediak', 's');
    s += gozler(this, yz, { sol: [-14, 2], sag: [56, 0], a: 14.5, b: 18, kas: this.kas });
    s += yuzey(pz([[13, 20], [22, 17], [31, 20], [28, 26], [22, 30], [16, 26]]), 'pembe', 's') + agiz(22, 40, .82, yz);
    s += `<g transform="translate(-46,30) rotate(-24)">${yuzey(yk([[-15, -6.5, 6], [15, -6.5, 6], [15, 6.5, 6], [-15, 6.5, 6]]), 'tahin', 's')}${boya('M-5,-5.500H5V5.500H-5Z', '#E8A878', .7)}</g>`;
    s += cizgi([[60, 34], [84, 30], [106, 30]], 2.4, '#FFF6E6', .95) + cizgi([[60, 41], [82, 42], [102, 48]], 2.4, '#FFF6E6', .95);
    return s + terle(yz, [-86, -18], [100, -26]); } });

/* ================= 2) PAŞA — kangal ================= */
D.kayit({ id: 'kangal', ad: 'Paşa', kat: 'hayvan', renk: '#D08A45', koyu: '#87482C', acik: '#FFE0AC', iris: '#A8622C', kas: '#7C4632', w: 84, h: 122, L: 50, bas: [20, -30], kol: [30, 26, 22], kolL: 108, bacak: [38, 30, 24], ayak: 1.3, deri: 'hayvan_kangal', ayakM: 'hayvan_kangalak',
  arka(G, B, yz, q) { const s = sal(q, 7), P = [[-58, -18], [-104, -26], [-134 + s, -66], [-122 + s, -110], [-88 + s, -112], [-84 + s, -86], [-100 + s, -78]].map(B), W = [18, 20, 21, 19, 16, 12, 6]; return `<g data-p="kuyruk">${yuzey(serit(P, W), 'hayvan_kangal', 'm')}${yuzey(serit(P, W, .68, 1, .8), 'hayvan_maske', 's')}</g>`; },
  govde(G, B, yz, k) { const d = G([[-44, -136], [44, -136], [84, -106], [97, -64], [82, -16], [52, 14], [-42, 14], [-72, -12], [-86, -58], [-78, -106]]);
    return yuzey(d, 'hayvan_kangal', 'l') + yuzey(G([[18, -104], [58, -92], [76, -58], [62, -22], [30, -8], [2, -26], [-8, -60], [0, -92]]), 'hayvan_kangalak', 'm') + yuzey(yk([[6, -84, 4], [14, -62, 5], [22, -72, 4], [32, -52, 5], [42, -70, 4], [52, -60, 5], [60, -88, 8]].map(p => [...B(p), p[2]])), 'hayvan_kangalak', 's') + temas(d, B, k, '#8E4E34', .5, 26); },
  el: (C, E, y) => D.elCiz('hayvan_kangalak', 24, C, E, y),
  on(G, B) { const c = B([26, -58]), b = G([[-76, -108], [-40, -92], [6, -86], [50, -90], [82, -104], [86, -84], [54, -68], [8, -63], [-44, -69], [-82, -86]]);
    return `<g data-p="tasma">${yuzey(b, 'hayvan_tasma', 'm')}${[[-60, -86], [-34, -79], [-8, -75], [54, -78], [72, -86]].map(p => yuzey(el(...B(p), 5.5, 5.5), 'hayvan_altin', 's')).join('')}${yuzey(el(c[0], c[1], 17, 17), 'hayvan_altin', 's')}${cizgi([B([14, -56]), B([26, -53]), B([38, -56])], 2.6, '#A2501C')}${boya(el(...B([26, -49]), 3.4, 3.4), '#7A3418')}</g>`; },
  kafa(yz) { const c = yz === 'sikis' ? 6 : 0, acik = yz === 'mutlu' || yz === 'kizgin' || yz === 'gergin' || yz === 'agla';
    let s = '<g data-p="kulaklar">' + yuzey(yk([[-30, -76, 16], [-92, -66, 20], [-108, 6, 14], [-86, 12, 12], [-52, -30, 16]]), 'hayvan_maske', 'm') + yuzey(yk([[50, -76, 14], [96, -66, 18], [108, -4, 12], [90, 4, 10], [68, -30, 14]]), 'hayvan_maske', 'm') + '</g>';
    const b = pz([[4, -88], [44, -82], [70, -58], [80, -24], [82 + c, 8], [78, 38], [58, 62], [20, 72], [-26, 70], [-62 - c, 56], [-82 - c, 28], [-84, 0], [-72, -44], [-40, -78]]);
    s += yuzey(b, 'hayvan_kangal', 'l');
    s += kirp(b, yumusak(pz([[14, -92], [26, -92], [25, -62], [21, -40], [15, -62]]), '#B77A50', .55) + yumusak(pz([[-44, -26], [-10, -24], [4, 0], [-8, 26], [-34, 26], [-52, 6]]), '#7A4A4A', .38, 'y7') + yumusak(pz([[52, -28], [80, -26], [90, 0], [80, 22], [58, 20], [46, 0]]), '#7A4A4A', .38, 'y7') + allik(-54, 34, 23, 16, .9));
    s += kirp(b, yumusak(pz([[-66, 60], [-40, 44], [-10, 44], [60, 40], [90, 40], [80, 90], [-60, 90]]), '#FFF1DA', .9, 'y7'));
    s += yuzey(pz([[18, -4], [38, -10], [58, -5], [76, 10], [90, 30], [90, 54], [74, 72], [42, 80], [12, 75], [-10, 60], [-15, 38], [-4, 16]]), 'hayvan_maske', 'm');
    s += yumusak(pz([[18, -40], [32, -42], [42, -24], [52, -2], [36, 6], [20, 0], [12, -20]]), '#FFE9C6', .8) + cizgi([[8, -14], [6, 0], [-4, 12]], 3, '#A8663F', .45) + cizgi([[50, -16], [56, -4], [66, 4]], 3, '#A8663F', .45);
    s += gozler(this, yz, { sol: [-23, -12], sag: [66, -15], a: 12, b: 15, kas: this.kas });
    s += yuzey(pz([[17, 6], [38, 0], [60, 6], [59, 19], [44, 29], [33, 29], [19, 19]]), 'burun', 's') + `<ellipse cx="32" cy="8" rx="8" ry="3.200" fill="#fff" opacity=".75"/>`;
    s += yz === 'sikis' ? cizgi([[21, 50], [30, 44], [38, 49], [47, 44], [56, 50]], 4, '#FFD9BE') : acik ? agiz(37, 47, 1.05, yz) : cizgi([[38, 30], [38, 42]], 3.4, '#FFD9BE') + cizgi([[16, 41], [25, 49], [38, 42], [51, 49], [62, 40]], 3.8, '#FFD9BE');
    if (yz === 'mutlu') s += yuzey(pz([[30, 61], [48, 60], [52, 78], [45, 90], [34, 88], [29, 75]]), 'pembe', 's') + cizgi([[40, 63], [41, 77]], 2, '#C24F70', .6);
    return s + terle(yz, [-98, -72], [108, -72]); } });

/* ================= 3) VIRAK — kurbağa ================= */
D.kayit({ id: 'kurbaga', ad: 'Vırak', kat: 'hayvan', renk: '#6CC04A', koyu: '#24755A', acik: '#CDF29A', iris: '#C98A1C', kas: '#2F7A4C', w: 60, h: 88, L: 50, bas: [6, -34], kol: [17, 17, 12], kolL: 98, bacak: [19, 14, 11], ayak: 1.05, deri: 'hayvan_kurbaga',
  arka: G => yuzey(G([[-34, -100], [-74, -96], [-98, -74], [-92, -46], [-60, -38], [-20, -50], [20, -70]]), 'hayvan_astar', 'm') + yuzey(G([[-40, -104], [-80, -102], [-104, -80], [-98, -56], [-82, -72], [-56, -82], [-24, -86]]), 'hayvan_yagmur', 's'),
  govde(G, B, yz, k) { const d = G([[-26, -86], [28, -86], [50, -62], [62, -28], [76, 6], [44, 20], [0, 24], [-40, 20], [-74, 6], [-60, -28], [-48, -62]]);
    return yuzey(d, 'hayvan_yagmur', 'm') + cizgi([B([18, -70]), B([24, -30]), B([24, 20])], 3, '#D97A1E', .7) + yuzey(G([[-44, -16], [-12, -12], [-10, 6], [-28, 12], [-46, 6]]), 'hayvan_yagmur', 's') + yuzey(G([[-48, -22], [-10, -18], [-9, -8], [-28, -6], [-50, -11]]), 'hayvan_astar', 's') + [[31, -48], [35, -24], [36, 1]].map(p => yuzey(el(...B(p), 5.6, 5.6), 'hayvan_fular', 's')).join('') + temas(d, B, k, '#C4601C', .5, 6); },
  kolCiz(A, E, C, y) { const q = yer(C, E); return [[-32, 24], [0, 29], [34, 23], [92 * y, 17]].map(([a, l]) => { const c = Math.cos(a * R), s = Math.sin(a * R); return yuzey(uzuv(C, q(c * l * .55, s * l * .55), q(c * l, s * l), [7, 4.5, 7.5]), 'hayvan_kurbaga', 's'); }).join('') + yuzey(uzuv(A, E, C, [11, 10, 10], .5, 1), 'hayvan_kurbaga', 's') + yuzey(uzuv(A, E, C, this.kol, 0, .78, 3, true), 'hayvan_yagmur', 'm') + yuzey(uzuv(A, E, C, this.kol, .68, .79, 5.5, true), 'hayvan_astar', 's'); },
  ayakCiz: (p, r, y) => `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(r)}) scale(${1.05 * y},1.05)">${yuzey(pz([[-16, -10], [2, -15], [24, -14], [48, -18], [58, -10], [50, -3], [62, 0], [64, 9], [52, 10], [50, 18], [34, 19], [-4, 16], [-19, 9]]), 'hayvan_kurbaga', 's')}${cizgi([[20, -4], [36, -7]], 2.4, '#2F8A56', .5)}${cizgi([[20, 6], [38, 7]], 2.4, '#2F8A56', .5)}</g>`,
  kafa(yz) { const c = yz === 'sikis' ? 9 : 0, x1 = -38, x2 = 58, y1 = -44;
    const b = pz([[8, -40], [50, -44], [84, -26], [104 + c, 4], [100 + c, 32], [72, 50], [22, 57], [-34, 54], [-80, 40], [-98 - c, 12], [-86 - c, -18], [-46, -42]]);
    let s = yuzey(el(x1 - 2, -48, 34, 36), 'hayvan_kurbaga', 'm') + yuzey(el(x2, -50, 32, 35), 'hayvan_kurbaga', 'm') + yuzey(b, 'hayvan_kurbaga', 'l');
    s += kirp(b, yumusak(pz([[-90, 26], [-40, 30], [16, 34], [70, 30], [106, 22], [104, 70], [-90, 70]]), '#EFF8BE', .9, 'y3') + allik(-66, 18, 22, 14) + allik(88, 14, 15, 13) + [[-74, -14, 7, 5], [-60, -24, 4.5, 3.6], [92, -10, 5, 4]].map(p => boya(el(...p), '#4E9E48', .7)).join(''));
    s += yumusak(el(x1 - 2, -40, 25, 24), '#EAF7B0', .75) + yumusak(el(x2, -42, 23, 23), '#EAF7B0', .75);
    s += gozler(this, yz, { sol: [x1, y1], sag: [x2, y1 - 2], a: 15.5, b: 18.5, kas: this.kas });
    s += boya(el(4, -8, 2.6, 3.4), '#2F7A4C') + boya(el(20, -8, 2.6, 3.4), '#2F7A4C');
    const m = { sikis: [3.3, 1.35, 20], sakin: [4.2, 1.7, 18], undefined: [4.2, 1.7, 18], kizgin: [2.5, 1.25, 17], gergin: [2.8, 1.15, 18], mutlu: [2.7, 1.3, 16], agla: [2.2, 1.15, 20] }[yz] || [2.4, 1.2, 18];
    if (yz === 'sikis') s += cizgi([[-34, 20], [-20, 13], [-6, 22], [10, 14], [26, 22], [42, 13], [58, 19]], 4.4, '#2A6A48'); else if (yz === 'sakin') s += cizgi([[-46, 8], [-30, 20], [12, 27], [54, 19], [70, 6]], 4.4, '#2A6A48'); else s += `<g transform="translate(11,${m[2]}) scale(${m[0]},${m[1]})">${agiz(0, 0, 1, yz)}</g>`;
    return s + terle(yz, [-92, -46], [106, -50]); } });

/* ================= 4) MANTI — panda ================= */
const pandaGoz = (k, yz, P) => { const { sol, sag, a, b } = P, kp = yz === 'kizgin' ? .2 : yz === 'agla' ? .12 : 0, eg = yz === 'kizgin' ? .42 : yz === 'agla' ? -.35 : 0; let s = '';
  if (yz !== 'mutlu' && yz !== 'gergin') for (const [q, e, f] of [[sol, eg, 1.06], [sag, -eg, .98]]) { const A = a * f + 3, Bb = b + 3, t = q[1] - b + 2 * b * kp - 2; s += kirp(`M${q[0] - a * 2},${t - e * a} Q${q[0]},${t - (kp ? b * .12 : b * .6)} ${q[0] + a * 2},${t + e * a} V${q[1] + b * 2} H${q[0] - a * 2}Z`, boya(el(q[0], q[1], A, Bb), '#FFF8EE')); }
  const g = gozler(k, yz, P); return s + (yz === 'mutlu' || yz === 'gergin' ? g.replace(/#33233F/g, '#FFF6E6') : g); };
D.kayit({ id: 'panda', ad: 'Mantı', kat: 'hayvan', renk: '#20A89C', koyu: '#0E5F70', acik: '#A4EDD6', iris: '#1E9C94', kas: '#544A70', w: 86, h: 90, L: 34, bas: [10, -37], kol: [28, 25, 21], kolL: 92, bacak: [36, 32, 27], ayak: 1.3, deri: 'hayvan_pandako',
  arka: (G, B) => yuzey(el(...B([-90, -12]), 18, 17), 'hayvan_panda', 's'),
  govde(G, B, yz, k) { const d = G([[-40, -104], [42, -104], [82, -80], [100, -42], [92, -4], [58, 20], [-50, 20], [-88, -2], [-98, -40], [-82, -80]]);
    let s = yuzey(d, 'hayvan_panda', 'l') + kirp(d, yuzey(G([[-120, -124], [120, -124], [112, -62], [70, -56], [10, -50], [-60, -56], [-112, -62]]), 'hayvan_pandako', 'm')) + temas(d, B, k, '#262044', .5, 6);
    s += kirp(d, yuzey(G([[-110, -34], [-60, -22], [10, -16], [70, -22], [112, -36], [112, -22], [70, -8], [10, -2], [-60, -8], [-110, -20]]), 'hayvan_bere', 's'));
    return s + `<g data-p="canta">${yuzey(uzuv(B([14, -24]), B([12, -44]), B([4, -58]), [5, 5, 4]), 'yaprak', 's')}${yuzey(uzuv(B([30, -24]), B([32, -40]), B([38, -52]), [5, 5, 4]), 'yaprak', 's')}${yuzey(G([[4, -56], [-14, -62], [-22, -54], [-6, -50]]), 'yaprak', 's')}${yuzey(G([[38, -50], [54, -60], [62, -50], [48, -44]]), 'yaprak', 's')}${yuzey(G([[-14, -30], [22, -26], [58, -30], [64, -8], [50, 10], [22, 13], [-8, 10], [-20, -8]]), 'hayvan_ponpon', 'm')}${cizgi([B([-10, -15]), B([22, -10]), B([54, -15])], 3, '#B63C3C', .7)}${yuzey(el(...B([44, -8]), 4, 6), 'hayvan_altin', 's')}</g>`; },
  kafa(yz) { const c = yz === 'sikis' ? 9 : 0;
    let s = '<g data-p="kulaklar">' + yuzey(el(-80, -50, 27, 26), 'hayvan_pandako', 'm') + yuzey(el(86, -52, 24, 24), 'hayvan_pandako', 'm') + '</g>';
    const b = pz([[0, -68], [48, -62], [84, -32], [98 + c, 10], [88 + c, 46], [44, 70], [-20, 72], [-74 - c, 56], [-98 - c, 20], [-86, -26], [-50, -60]]); s += yuzey(b, 'hayvan_panda', 'l') + kirp(b, allik(-54, 42, 25, 17) + allik(86, 38, 15, 16));
    s += yuzey(pz([[-34, -18], [-10, -16], [2, 2], [-4, 24], [-24, 36], [-48, 34], [-56, 16], [-50, -4]]), 'hayvan_pandako', 's') + yuzey(pz([[54, -18], [76, -18], [88, -2], [92, 18], [84, 34], [66, 32], [48, 20], [44, 0]]), 'hayvan_pandako', 's');
    s += pandaGoz(this, yz, { sol: [-24, 6], sag: [66, 4], a: 13, b: 17, kas: this.kas });
    s += yuzey(pz([[10, 20], [22, 17], [34, 20], [31, 29], [22, 34], [13, 29]]), 'burun', 's') + boya(el(18, 22, 4, 2), '#fff', .7) + agiz(22, 46, .9, yz);
    const u = pz([[-74, -44], [-72, -74], [-44, -98], [4, -108], [50, -100], [76, -76], [80, -46], [40, -60], [-34, -60]]);
    s += yuzey(u, 'hayvan_bere', 'm') + kirp(u, [-46, -18, 10, 38, 64].map(x => cizgi([[x * 1.1, -50], [x, -80], [4 + x * .3, -108]], 3, '#0E6A74', .45)).join(''));
    s += yuzey(pz(Array.from({ length: 18 }, (_, i) => { const t = i * 20 * R, q = i % 2 ? 23 : 19.5; return [5 + Math.cos(t) * q, -113 + Math.sin(t) * q]; })), 'hayvan_ponpon', 'm') + cizgi([[-4, -120], [2, -112]], 2.4, '#C8433F', .5) + cizgi([[14, -121], [10, -112]], 2.4, '#C8433F', .5);
    const t = pz([[-84, -34], [-46, -49], [4, -55], [52, -51], [90, -37], [90, -58], [56, -74], [4, -80], [-46, -73], [-86, -56]]); s += yuzey(t, 'hayvan_bere', 'm') + kirp(t, [-68, -50, -32, -14, 4, 22, 40, 58, 76].map(x => cizgi([[x * .97, -84], [x, -30]], 2.4, '#0E6A74', .4)).join(''));
    return s + terle(yz, [-104, -22], [112, -20]); } });

/* ================= 5) KURNAZ — tilki ================= */
D.kayit({ id: 'tilki', ad: 'Kurnaz', kat: 'hayvan', renk: '#8F5CDB', koyu: '#46288C', acik: '#DCC4FF', iris: '#D8862A', kas: '#8A2A2C', w: 42, h: 88, L: 57, bas: [8, -38], kol: [17, 17, 12], kolL: 94, bacak: [19, 15, 12], ayak: .98, deri: 'hayvan_corap',
  arka(G, B, yz, q) { const s = sal(q, 9), P = [[-14, -8], [-58, 14], [-108, -8], [-132 + s * .6, -62], [-116 + s, -116], [-132 + s * 1.4, -160]].map(B), W = [9, 20, 35, 41, 27, 3], at = serit(P, W), z = [[-172, -92], [-150, -84, 6], [-140, -100, 4], [-124, -78, 6], [-114, -98, 4], [-98, -80, 6], [-70, -100], [-70, -200], [-190, -200]].map(p => [...B([p[0] + s, p[1]]), p[2] === undefined ? 4 : p[2]]);
    return `<g data-p="kuyruk">${yuzey(at, 'hayvan_tilki', 'l')}${kirp(at, yuzey(yk(z), 'hayvan_tilkiak', 'm'))}${cizgi([B([-70, 6]), B([-104, -22]), B([-114 + s * .5, -56])], 3, '#A62B34', .28)}</g>${yuzey(G([[-20, -96], [-52, -100], [-72, -82], [-66, -58], [-38, -48], [0, -60]]), 'hayvan_kapus', 'm')}`; },
  govde(G, B, yz, k) { const d = G([[-20, -96], [20, -96], [38, -70], [46, -36], [46, 0], [28, 12], [-22, 12], [-42, 0], [-46, -32], [-38, -70]]), c = G([[-20, -28], [8, -32], [36, -28], [42, -6], [30, 2], [-14, 2], [-26, -6]]);
    return yuzey(d, 'hayvan_kapus', 'm') + yuzey(c, 'hayvan_kapus', 's') + yuzey(G([[-44, 0], [-20, 6], [26, 6], [47, 0], [46, 14], [26, 20], [-22, 20], [-44, 13]]), 'hayvan_kapusic', 's') + temas(d, B, k, '#2F1A68', .55, 4); },
  on(G, B, yz, q) { const s = sal(q, 3); return `<g data-p="kapuson">${yuzey(G([[-44, -88], [-18, -76], [12, -72], [38, -82], [50, -90], [50, -72], [34, -58], [12, -54], [-20, -58], [-48, -70]]), 'hayvan_kapus', 's')}${cizgi([B([2, -60]), B([0 + s, -48]), B([1 + s, -36])], 3.6, '#FFD98A')}${cizgi([B([24, -60]), B([26 + s, -48]), B([25 + s, -40])], 3.6, '#FFD98A')}${boya(el(...B([1 + s, -35]), 3.6, 4.4), '#F2A33A')}${boya(el(...B([25 + s, -39]), 3.6, 4.4), '#F2A33A')}</g>`; },
  kolCiz(A, E, C, y) { return D.elCiz('hayvan_corap', 14, C, E, y) + yuzey(uzuv(A, E, C, this.kol, 0, .9, 1, true), 'hayvan_kapus', 'm') + yuzey(uzuv(A, E, C, this.kol, .8, .92, 2.5, true), 'hayvan_kapusic', 's'); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak), 'hayvan_tilki', 'm') + yuzey(uzuv(A, E, C, this.bacak, .56, 1, 1.4), 'hayvan_corap', 's'); },
  kafa(yz) { const c = yz === 'sikis' ? 6 : 0;
    const b = pz([[4, -58], [42, -53], [68, -32], [80, -8], [106 + c, 8], [86 + c, 18], [92 + c, 32], [64, 40], [44, 56], [30, 68], [18, 68], [-2, 57], [-44, 44], [-82 - c, 40], [-72 - c, 24], [-100 - c, 12], [-74, -6], [-62, -32], [-34, -54]]);
    let s = '<g data-p="kulaklar">' + yuzey(yk([[-72, -10, 14], [-90, -112, 12], [-2, -50, 14]]), 'hayvan_tilki', 'm') + kirp(yk([[-72, -10, 14], [-90, -112, 12], [-2, -50, 14]]), yuzey(yk([[-110, -130, 2], [-20, -130, 2], [-44, -84, 4], [-58, -94, 3], [-66, -80, 4], [-76, -92, 3], [-100, -76, 2]]), 'hayvan_corap', 's')) + yuzey(yk([[-62, -34, 8], [-70, -82, 7], [-26, -50, 8]]), 'hayvan_tilkiak', 's')
      + yuzey(yk([[26, -46, 14], [94, -113, 12], [84, -12, 14]]), 'hayvan_tilki', 'm') + kirp(yk([[26, -46, 14], [94, -113, 12], [84, -12, 14]]), yuzey(yk([[30, -130, 2], [120, -130, 2], [110, -78, 2], [86, -92, 3], [78, -80, 4], [70, -92, 3], [50, -82, 3]]), 'hayvan_corap', 's')) + yuzey(yk([[46, -50, 8], [78, -84, 7], [78, -28, 8]]), 'hayvan_tilkiak', 's') + '</g>';
    s += yuzey(b, 'hayvan_tilki', 'l') + kirp(b, yuzey(pz([[-110, 8], [-74, 10], [-44, 18], [-18, 26], [6, 22], [18, 14], [27, 11], [36, 14], [46, 21], [64, 22], [84, 10], [116, 0], [116, 90], [-110, 90]]), 'hayvan_tilkiak', 's') + allik(-40, 32, 20, 12) + allik(74, 29, 13, 11));
    s += gozler(this, yz, { sol: [-17, 1], sag: [59, -1], a: 13, b: 17, kas: this.kas, uzak: .9 });
    if (yz !== 'mutlu' && yz !== 'gergin') s += cizgi([[-28, -4], [-39, -11]], 4, '#33233F') + cizgi([[69, -5], [79, -12]], 4, '#33233F');
    s += yuzey(pz([[16, 21], [27, 17], [38, 21], [35, 30], [27, 35], [19, 30]]), 'burun', 's') + boya(el(23, 22.5, 4, 1.8), '#fff', .7);
    s += yz === 'sakin' ? cizgi([[14, 45], [27, 48], [42, 41], [48, 34]], 3.4, '#7A3350') : agiz(27, 45, .72, yz);
    return s + terle(yz, [-88, -30], [106, -34]); } });

/* ================= 6) ÜRÜ — horoz ================= */
const tuy = (B, a, b, c, w, m, s = 0) => yuzey(serit([a, b, c].map(p => B([p[0] + (p === a ? 0 : s), p[1]])), w), m, 'm');
D.kayit({ id: 'horoz', ad: 'Ürü', kat: 'hayvan', renk: '#E63946', koyu: '#8E1744', acik: '#FFB3A4', iris: '#B5364E', kas: '#9C3A22', w: 54, h: 86, L: 44, bas: [18, -45], kol: [19, 20, 13], kolL: 80, bacak: [26, 9, 7.5], ayak: 1.05, deri: 'hayvan_gogus',
  arka(G, B, yz, q) { const s = sal(q, 6); return `<g data-p="kuyruk">${tuy(B, [-34, -30], [-104, -40], [-150, 6], [13, 19, 5], 'hayvan_tuy2', s)}${tuy(B, [-32, -34], [-118, -84], [-176, -44], [13, 21, 5], 'hayvan_tuy1', s)}${tuy(B, [-20, -36], [-72, -146], [-134, -172], [13, 21, 6], 'hayvan_gogus', s)}${tuy(B, [-26, -34], [-104, -124], [-172, -110], [13, 22, 6], 'hayvan_tuy2', s)}${tuy(B, [-24, -24], [-86, -72], [-128, -42], [15, 20, 6], 'hayvan_horoz', s)}</g>`; },
  govde(G, B, yz, k) { const d = G([[-22, -92], [22, -94], [54, -76], [72, -44], [62, -8], [34, 14], [-14, 16], [-46, 0], [-58, -26], [-46, -62]]);
    let s = yuzey(d, 'hayvan_gogus', 'm'); const t = []; for (const [x, y] of [[8, -34], [30, -36], [50, -38], [-2, -18], [20, -18], [42, -20], [10, -2], [31, -4]]) t.push(cizgi([B([x - 8, y - 4]), B([x, y + 4]), B([x + 8, y - 4])], 3, '#FFB08C', .55)); return s + kirp(d, t.join('')) + temas(d, B, k, '#5A1240', .4, 10); },
  on(G, B) { return `<g data-p="yele">${yuzey(yk([[-22, -112, 8], [34, -112, 8], [52, -84, 8], [66, -56, 7], [48, -62, 4], [42, -42, 7], [28, -56, 4], [16, -36, 7], [4, -54, 4], [-12, -38, 7], [-20, -58, 4], [-40, -48, 7], [-40, -80, 8]].map(p => [...B(p), p[2]])), 'hayvan_horoz', 'm')}</g>`; },
  kolCiz(A, E, C, y) { const q = yer(C, E), f = (a, l, m) => { const c = Math.cos(a * R), s = Math.sin(a * R) * y; return yuzey(uzuv(C, q(c * l * .5, s * l * .5), q(c * l, s * l), [10, 9.5, 5]), m, 's'); }; return f(58, 25, 'hayvan_tuy2') + f(28, 32, 'hayvan_tuy1') + f(-4, 34, 'hayvan_horoz') + yuzey(uzuv(A, E, C, this.kol), 'hayvan_gogus', 'm'); },
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, [9, 8, 7.5], .3, 1), 'hayvan_gaga', 's') + [.68, .8].map(t => cizgi([uc(A, E, C, t, -5), uc(A, E, C, t, 5)], 2.2, '#C75A26', .55)).join('') + yuzey(uzuv(A, E, C, [25, 17, 12], 0, .52, 0, true), 'hayvan_gogus', 'm'); },
  ayakCiz: (p, r, y) => `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(r)}) scale(${1.05 * y},1.05)">${yuzey(uzuv([0, 4], [-14, 6], [-24, 11], [7, 6, 4]), 'hayvan_gaga', 's')}${yuzey(uzuv([0, 2], [24, -6], [46, -3], [8, 7, 5]), 'hayvan_gaga', 's')}${yuzey(uzuv([0, 4], [26, 4], [52, 9], [9, 7.5, 5.5]), 'hayvan_gaga', 's')}${yuzey(uzuv([0, 6], [18, 12], [34, 14], [8, 7, 5]), 'hayvan_gaga', 's')}</g>`,
  kafa(yz, q) { const c = yz === 'sikis' ? 7 : 0, s1 = sal(q || 'x0', 4), a = yz === 'kizgin' || yz === 'mutlu' || yz === 'agla';
    let s = `<g data-p="ibik">${yuzey(pz([[46, -40], [58, -62], [54, -84], [40, -88], [30, -70], [32 + s1, -100], [18 + s1, -118], [0 + s1, -112], [-2, -86], [-14 + s1, -112], [-34 + s1, -118], [-46 + s1, -102], [-34, -80], [-54 + s1, -96], [-74 + s1, -90], [-74 + s1, -70], [-54, -52], [-30, -34], [6, -40]]), 'hayvan_ibik', 'm')}</g>`;
    const b = pz([[2, -62], [38, -54], [60, -26], [68 + c, 10], [60 + c, 42], [30, 58], [-14, 60], [-34, 68], [-44, 54], [-66 - c, 56], [-62 - c, 38], [-82 - c, 30], [-67 - c, 14], [-60, -26], [-36, -54]]); s += yuzey(b, 'hayvan_horoz', 'l') + kirp(b, allik(-34, 30, 20, 15) + allik(62, 26, 12, 13));
    s += yuzey(el(-54, 22, 9, 14, 8), 'hayvan_kediak', 's');
    const yb = a ? 12 : 0; s += `<g data-p="sakal">${yuzey(pz([[14, 34 + yb], [23, 36 + yb], [25, 56 + yb], [17, 74 + yb], [6, 70 + yb], [5, 52 + yb]]), 'hayvan_ibik', 's')}${yuzey(pz([[28, 34 + yb], [36, 34 + yb], [44, 52 + yb], [42, 69 + yb], [31, 73 + yb], [25, 56 + yb]]), 'hayvan_ibik', 's')}</g>`;
    s += gozler(this, yz, { sol: [-16, -2], sag: [47, -4], a: 14, b: 18, kas: this.kas });
    if (a) s += boya(pz([[8, 22], [26, 18], [44, 22], [42, 42], [27, 52], [12, 42]]), 'url(#agiz)') + boya(el(26, 42, 9, 7), '#FF8A92') + yuzey(pz([[9, 38], [17, 46], [27, 49], [37, 46], [43, 38], [41, 50], [28, 59], [13, 51]]), 'hayvan_gaga', 's') + yuzey(pz([[2, 24], [12, 11], [26, 5], [40, 11], [50, 24], [40, 27], [28, 35], [14, 27]]), 'hayvan_gaga', 's');
    else s += yuzey(pz([[8, 29], [26, 27], [44, 29], [37, 40], [27, 44], [16, 40]]), 'hayvan_gaga', 's') + yuzey(pz([[2, 23], [12, 11], [26, 5], [40, 11], [50, 23], [40, 31], [27, 37], [13, 31]]), 'hayvan_gaga', 's') + (yz === 'sikis' ? cizgi([[6, 27], [14, 31], [21, 27], [28, 32], [35, 27], [42, 31], [47, 26]], 2.6, '#A8421F', .9) : cizgi([[6, 26], [15, 32], [27, 35], [39, 32], [47, 25]], 2.4, '#A8421F', .85));
    s += boya(el(20, 14, 1.8, 2.6), '#A8421F', .7) + boya(el(32, 14, 1.8, 2.6), '#A8421F', .7);
    return s + terle(yz, [-80, -26], [84, -40]); } });
/* uzuv üstünde t noktasından dik kayma */
function uc(A, E, C, t, g) { const f = i => (1 - t) * (1 - t) * A[i] + 2 * t * (1 - t) * E[i] + t * t * C[i], d = i => 2 * (1 - t) * (E[i] - A[i]) + 2 * t * (C[i] - E[i]), l = Math.hypot(d(0), d(1)) || 1; return [f(0) + d(1) / l * g, f(1) - d(0) / l * g]; }
})();
