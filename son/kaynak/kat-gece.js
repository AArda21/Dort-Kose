/* Yıldız: Gece — 16-17 yaşında, uzun dalgalı saçlı, yanaklı tatlı kız; bordo sever. Kazanınca kurabiye pişirip yer, üzülünce saçını düzeltir. */
(function () {
'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, damla, gozler, agiz, allik, ara } = D.yardim;
const R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10; let say = 0;
D.yeniMalzeme({
  gece_ten: ['#FFD9BE', '#E59A84', '#FFF0E0', '#FFFAF4'], gece_sac: ['#6B3E2C', '#331A20', '#A86E4C', '#D9A27A'], gece_sacArka: ['#54302A', '#28141C', '#7C4C3A', '#A8745A'],
  gece_hirka: ['#9A2444', '#4E0F2C', '#CF5470', '#F09AA6'], gece_tisort: ['#FFF6E8', '#D6BCBC', '#FFFFFF', '#FFFFFF'], gece_kot: ['#46588E', '#222B58', '#7E93CC', '#B4C4EE'],
  gece_altin: ['#FFD25A', '#D08A24', '#FFF0AA', '#FFFBE0'], gece_pabuc: ['#FFFFFF', '#C6C4D6', '#FFFFFF', '#FFFFFF'], gece_taban: ['#FFF2E0', '#CDB0A8', '#FFFFFF', '#FFFFFF'], gece_yildiz: ['#FFE08A', '#E0A23C', '#FFF6C8', '#FFFFFF'],
});
const Y = (d, m, b = 's') => yuzey(d, 'gece_' + m, b), ko = m => D.malzeme['gece_' + m][1], ac = m => D.malzeme['gece_' + m][2];
const kirp = (d, ic) => { const i = 'gece' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
const yer = (x, y, r, s, ic) => `<g transform="translate(${n1(x)},${n1(y)}) rotate(${n1(r)}) scale(${s})">${ic}</g>`;
const yildizD = (x, y, r, a = 0) => pz(Array.from({ length: 10 }, (_, q) => { const t = (q * 36 - 90 + a) * R, z = q % 2 ? r * .5 : r; return [x + Math.cos(t) * z, y + Math.sin(t) * z]; }), true, .08);
/* lüle: iri, gevşek kıvırcık tutam. n dönüş sayısı, g0 salınım */
const lule = (A, E, C, w, o = {}) => { const { m = 'sac', n = 2.6, f = 0, g0 = w * .5, duz = 0 } = o, kv = t => duz <= 0 ? 1 : duz >= 1 ? 0 : Math.max(0, Math.min(1, (t - duz) / .14)), Q = t => ara(ara(A, E, t), ara(E, C, t), t), N = t => { const a = Q(Math.max(0, t - .04)), b = Q(Math.min(1, t + .04)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const fz = t => (t * n + f) * Math.PI * 2, v = t => kv(t) * Math.sin(fz(t)) * g0 * Math.min(1, .35 + t * 1.6), G = t => w * (t < .2 ? .6 + t * 2 : t > .72 ? 1 - (t - .72) * 2.5 : 1) * (1 + .1 * Math.cos(fz(t) * 2)), P = (t, q) => { const p = Q(t), z = N(t), h = v(t) + q * G(t); return [p[0] + z[0] * h, p[1] + z[1] * h]; }, K = Math.round(n * 6), T = Array.from({ length: K + 1 }, (_, i) => i / K);
  const d = pz([...T.map(t => P(t, 1)), ...T.slice().reverse().map(t => P(t, -1))], true, .16); let ic = '';
  for (let i = 0; i < n * 2 - .4; i++) { const t = (i * .5 + .25 - f % .5) / n; if (t < .06 || t > .93 || kv(t) < .5) continue; const y = Math.sin(fz(t)) > 0 ? 1 : -1, h = .2 / n; ic += cizgi([P(t - h * 1.5, y * 1.05), P(t - h * .4, y * .1), P(t + h * .5, -y * .5)], 2.8, ko(m), .3) + cizgi([P(t - h * .7, y * .66), P(t + h * .1, y * .36), P(t + h * .9, y * .42)], 4.6, D.malzeme['gece_' + m][3], .27); }
  if (duz > 0) { const u = Math.min(.96, duz), hat = (q, W, c, op) => cizgi([0, .25, .5, .75, 1].map(j => P(.05 + (u - .05) * j, q)), W, c, op); ic += hat(.42, 2.4, ko(m), .3) + hat(-.45, 2.4, ko(m), .28) + hat(-.05, 4.6, D.malzeme['gece_' + m][3], .34); }
  return Y(d, m, 'm') + kirp(d, ic); };
const kirpik = (yz, P) => 'gergin mutlu cigne uyku'.includes(yz) ? '' : [[P.sol, -1, 1], [P.sag, 1, .92]].map(([p, s, f]) => [[.8, .6, 7, .88], [1, .22, 7.5, .42]].map(q => cizgi([[p[0] + s * P.a * f * q[0], p[1] - P.b * q[1]], [p[0] + s * (P.a * f * q[0] + q[2]), p[1] - P.b * q[3] - 2]], 3.2, '#33233F')).join('')).join('');
const kivrim = (A, E, C, L) => L.map(t => { const p = ara(ara(A, E, t), ara(E, C, t), t); return cizgi([[p[0] - 7, p[1] - 3], [p[0], p[1] + 2], [p[0] + 7, p[1] - 2]], 2.4, ko('hirka'), .5); }).join('');
const oturan = q => q && q[0] === 's';
const topla = (q, G, B) => oturan(q) ? [P => G(P.map(p => [p[0], p[1] > 0 ? p[1] * .4 : p[1]])), p => B([p[0], p[1] > 0 ? p[1] * .4 : p[1]])] : [G, B];
/* kurabiye: isir 0..2 */
D.kurabiye = (x, y, r, s = 1, isir = 0) => { const id = 'gkr' + (++say), K = `<path d="${el(0, 0, 24, 23)}" fill="url(#d-sv_karton)" filter="url(#v-sv_karton-m)"/>` + [[-10, -9, 4.4], [6, -12, 3.8], [12, 2, 4.6], [-3, 3, 4.2], [-13, 7, 3.6], [4, 14, 4]].map(p => `<path d="${el(p[0], p[1], p[2], p[2] * .86, p[0] * 9)}" fill="#5A2E24"/><circle cx="${p[0] - 1.3}" cy="${p[1] - 1.4}" r="1.200" fill="#C98A6A"/>`).join('');
  return yer(x, y, r, s, isir ? `<mask id="${id}"><rect x="-40" y="-40" width="80" height="80" fill="#fff"/>${(isir > 1 ? [[-22, -14, 11], [-14, -26, 11], [-24, 2, 10], [-10, -12, 11]] : [[-20, -16, 9], [-10, -24, 9]]).map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#000"/>`).join('')}</mask><g mask="url(#${id})">${K}</g>` : K); };
D.kayit({ id: 'gece', ad: 'Gece', kat: 'insan', alt: 'Yıldızlar', renk: '#A62C4E', koyu: '#5A1230', acik: '#FFD0D8', iris: '#A8843A', kas: '#4E2A24',
  w: 38, h: 82, L: 68, bas: [5, -46], kol: [16, 15.5, 13], kolL: 98, bacak: [19, 16, 13.5], ayak: 1, deri: 'gece_ten',
  ozelKare: ['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'n0', 'l6', 'l7', 'l8', 'l9'],
  ayakCiz: (p, r, y) => D.ayakkabi('gece_pabuc', 'gece_taban', 'gece_hirka', p, r, y, .94),
  bacakCiz(A, E, C) { const w = this.bacak, u = uzuv(A, E, C, w, 0, .93, 0, true); return Y(uzuv(A, E, C, [10, 10, 9.5]), 'ten') + Y(u, 'kot', 'm') + kirp(u, [.3, .52, .74].map(t => { const p = ara(ara(A, E, t), ara(E, C, t), t); return cizgi([[p[0] - 9, p[1] - 3], [p[0] - 1, p[1] + 1], [p[0] + 6, p[1] - 2]], 2.4, ko('kot'), .4); }).join('')) + Y(uzuv(A, E, C, w, .87, .95, .8, true), 'kot') ; },
  kolCiz(A, E, C, y) { const w = this.kol, u = uzuv(A, E, C, w, 0, .9, 0, true); return D.elCiz('gece_ten', 14.5, C, E, y) + Y(uzuv(A, E, C, w), 'hirka', 'm') + kirp(u, kivrim(A, E, C, [.34, .5, .64])) + Y(uzuv(A, E, C, w, .83, .93, 1.2, true), 'hirka'); },
  govde(G, B, yz, k, q) { [G, B] = topla(q, G, B);
    const ts = G([[-22, -90], [24, -90], [32, -60], [32, -20], [30, 6], [2, 11], [-26, 6], [-30, -20], [-30, -60]]), sol = G([[-22, -91], [-10, -88], [-8, -54], [-12, -20], [-10, 20], [-24, 27], [-44, 20], [-48, -8], [-43, -44], [-38, -76]]), sag = G([[26, -91], [18, -88], [22, -54], [27, -20], [27, 20], [38, 26], [50, 18], [50, -8], [45, -44], [40, -76]]), bel = G([[-28, -4], [2, 2], [32, -4], [36, 12], [22, 19], [-20, 19], [-32, 12]]);
    const c = B([6, -34]), kn = (P, x0, x1) => kirp(P, [x0, (x0 + x1) / 2, x1].map(x => cizgi([B([x * .9, -84]), B([x, -30]), B([x * 1.04, 24])], 2.6, ko('hirka'), .4)).join(''));
    return Y(bel, 'kot') + Y(ts, 'tisort', 'm') + kirp(ts, `<ellipse cx="${n1(B([6, -84])[0])}" cy="${n1(B([6, -84])[1])}" rx="42" ry="22" fill="${ko('tisort')}" opacity=".55" filter="url(#y7)"/>`) + yer(c[0], c[1], 0, 1.05, Y('M3,-13 A13.500,13.500 0 1 0 13,7 A11,11 0 0 1 3,-13Z', 'hirka') + Y(yildizD(8, -4, 5.6, 8), 'altin'))
      + Y(sol, 'hirka', 'm') + Y(sag, 'hirka', 'm') + kn(sol, -38, -20) + kn(sag, 34, 45)
      + cizgi([B([-9, -86]), B([-7, -54]), B([-11, -20]), B([-9, 20])], 5.4, D.malzeme.gece_hirka[2], .75) + cizgi([B([19, -86]), B([22, -54]), B([27, -20]), B([27, 20])], 5.4, D.malzeme.gece_hirka[2], .75)
      + [[-13, -34], [-16, -8]].map(p => Y(el(...B(p), 3.6, 3.6), 'altin')).join('') + Y(G([[-41, -14], [-22, -11], [-22, 8], [-40, 7]]), 'hirka') + Y(G([[34, -12], [48, -14], [48, 6], [35, 8]]), 'hirka')
      + cizgi([B([-44, 17]), B([-26, 23]), B([-12, 18])], 3, ko('hirka'), .5) + cizgi([B([29, 18]), B([38, 22]), B([48, 15])], 3, ko('hirka'), .5); },
  on: (G, B) => cizgi([B([-10, -86]), B([6, -68]), B([22, -86])], 2.4, '#E0A23C', .95) + (c => yer(c[0], c[1], 0, .5, Y('M4,-15 A15,15 0 1 0 14,8 A12,12 0 0 1 4,-15Z', 'altin')))(B([6, -64])),
  /* uzun dalgalı saç: arkada dolgun kütle, yanlarda omza inen tutamlar, ortadan hafif yana ayrık; üzgünken (l0-l1) dağınık */
  kafa(yz, q = '') { const dag = { l0: 1, l1: .7, l2: .45, l3: .3 }[q] || 0, DZ = { l1: [0, .42], l2: [0, 1], l3: [.42, 1], l4: [1, 1], l5: [1, 1] }[q] || [0, 0], dz = x => DZ[x > 0 ? 1 : 0], cg = yz === 'cigne', c = yz === 'sikis' ? 6 : cg ? 9 : yz === 'mutlu' ? 2 : 0, P = { sol: [-15, 8], sag: [46, 7], a: 13.4, b: 17, kas: this.kas }, sv = Math.sin((q.charCodeAt(1) || 0) * 1.7) * 3;
    const b = pz([[0, -78], [40, -72], [66, -40], [75, 0], [77 + c, 26], [61 + c * .6, 51], [32, 66], [-6, 67], [-44 - c * .3, 58], [-69 - c, 39], [-77 - c, 14], [-73, -16], [-62, -44], [-36, -70]]), e = dag * 9;
    const ds = [[99, 90], [98, 97], [112, 100], [102, 102], [114, 102], [100, 101], [98, 99]], yk = [-48, -20, 4, 28, 50, 74, 96];
    const kn = y => ds.map((p, i) => { const t = (yk[i] + 48) / 150, u = Math.max(0, Math.min(1, (dz(y) * 1.15 - t) / .12)), E2 = e * (1 - u); return [y * (p[0] + (p[1] - p[0]) * u + E2), yk[i]]; }), uz = y => dz(y) >= 1 ? 16 : 0;
    const ark = pz([[2, -110], [44, -103], [76, -80], ...kn(1), [80, 104 + uz(1)], [56, 88 + uz(1)], [46, 64], [0, 56], [-46, 66], [-56, 90 + uz(-1)], [-80, 106 + uz(-1)], ...kn(-1).reverse(), [-78, -82], [-42, -104]]);
    const L = [[-74, -44, -122, -8, -106, 50, 16, 2.2, 0], [-78, -6, -122, 44, -92, 100, 16.5, 2.4, .3], [-64, 4, -90, 52, -62, 108, 14, 2.4, .8], [76, -44, 120, -8, 106, 48, 15.5, 2.2, .5], [80, -6, 120, 44, 92, 97, 16, 2.4, .8], [68, 4, 90, 52, 64, 104, 13.5, 2.4, .3]];
    const D2 = [[-104, 0, -98, 84], [-98, 50, -88, 122], [-84, 56, -66, 124], [102, 0, 97, 80], [96, 50, 86, 118], [82, 56, 66, 120]];
    const yan = L.map((l, i) => { const y = Math.sign(l[0]), z = dz(y), u = z >= 1 ? 1 : z * .5, k = (a, b) => a + (b - a) * u, m = D2[i], ee = e * (1 - u); return lule([l[0], l[1]], [k(l[2], m[0]) + y * ee, k(l[3], m[1])], [k(l[4], m[2]) + y * ee * 1.4 + sv * (1 - u), k(l[5], m[3])], l[6], { n: l[7], f: l[8], duz: z }); }).join('');
    const tac = pz([[12, -110], [-26, -110], [-60, -95], [-86, -62], [-97, -22], [-88, -6], [-76, -26], [-62, -38], [-40, -46], [-14, -57], [10, -74], [30, -57], [52, -45], [70, -38], [82, -24], [92, -8], [98, -24], [88, -64], [64, -94], [38, -108]], true, .15);
    const teller = [[[10, -98], [-20, -96], [-40, -74], [-66, -66], [-80, -34]], [[6, -104], [-32, -103], [-58, -82], [-82, -58], [-92, -16]], [[16, -98], [40, -91], [54, -66], [74, -52], [86, -20]], [[20, -104], [52, -98], [72, -70], [90, -46], [94, -14]]].map(p => cizgi(p, 2.6, ko('sac'), .28)).join('') + cizgi([[-82, -48], [-66, -72], [-38, -86]], 7, D.malzeme.gece_sac[3], .36) + cizgi([[46, -84], [68, -70], [82, -48]], 6, D.malzeme.gece_sac[3], .3);
    const tepe = lule([-14, -98], [-66, -96], [-95, -28], 13, { n: 2, f: .1, g0: 5, duz: dz(-1) >= .4 ? 1 : 0 }) + lule([30, -98], [74, -94], [96, -28], 12.5, { n: 2, f: .6, g0: 5, duz: dz(1) >= .4 ? 1 : 0 });
    const perde = lule([4, -86], [-50, -70], [-76 - e * .4, 26], 12, { n: 2.1, g0: 6, duz: dz(-1) }) + lule([14, -86], [60, -70], [79 + e * .4, 22], 11.5, { n: 2.1, g0: 6, f: .5, duz: dz(1) }) + lule([8, -88], [-26, -72], [-40, -34], 9, { n: 1.3, g0: 4, f: .2 }) + lule([14, -88], [40, -74], [50, -38], 8.5, { n: 1.3, g0: 4, f: .7 });
    const tel = dag ? [[-56, -92, 1, 1], [-14, -100, -1, 1.1], [34, -98, 1, 1], [76, -80, 1, .9], [-104, -36, -1, 1], [106, -34, 1, 1]].filter(t => dz(t[0]) < 1 && (dag > .5 || t[0] < 0)).map(t => `<path d="M${t[0]},${t[1]}c${n1(4 * t[2] * t[3])},-12 ${n1(-10 * t[2])},-16 ${n1(-4 * t[2])},-24c${n1(4 * t[2])},-7 ${n1(13 * t[2])},-3 ${n1(9 * t[2])},4" transform="rotate(${n1(t[0] * .7)} ${t[0]} ${t[1]})" fill="none" stroke="#6B3E2C" stroke-width="3.400" stroke-linecap="round"/>`).join('') : '';
    return tel + Y(ark, 'sacArka', 'l') + yan + Y(b, 'ten', 'l') + kirp(b, allik(-45, 32, 22, 16) + allik(-45, 33, 14, 10, .55) + allik(66, 30, 15, 14) + allik(66, 31, 10, 9, .55) + `<ellipse cx="4" cy="-46" rx="72" ry="22" fill="#C9705E" opacity=".34" filter="url(#y7)"/>`)
      + `<ellipse cx="-51" cy="25" rx="7" ry="3.800" fill="#fff" opacity=".45" transform="rotate(-22 -51 25)"/><ellipse cx="67" cy="23" rx="4.800" ry="3" fill="#fff" opacity=".4"/>`
      + gozler(this, cg ? 'mutlu' : yz, P) + kirpik(yz, P) + Y(pz([[16, 20], [22, 17], [28, 20], [27, 26], [21, 28], [16, 26]]), 'ten')
      + (cg ? cizgi([[12, 37], [17, 42.5], [22, 39.5], [27, 42.5], [33, 36]], 3.6, '#7A3350') + `<circle cx="38" cy="46" r="2" fill="#A8683C"/><circle cx="8" cy="47" r="1.700" fill="#A8683C"/>` : agiz(22, yz === 'sakin' ? 40 : 41, yz === 'mutlu' ? .88 : .8, yz))
      + perde + tepe + Y(tac, 'sac', 'm') + kirp(tac, teller) + yer(-60, -62, -22, 1, Y('M4,-17 A17,17 0 1 0 16,9 A14,14 0 0 1 4,-17Z', 'altin') + Y(yildizD(11, -6, 7, 10), 'yildiz'))
      + (yz === 'sikis' || yz === 'gergin' ? damla(-120, -44, .95, -16) + damla(120, -46, .8, 16) : ''); } });
})();
