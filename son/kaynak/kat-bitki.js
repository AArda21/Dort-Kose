/* Bitki kategorisi: Diken, Börk, Güneş, Meşe, Acı, Püf */
(function () { 'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, gozler, goz, agiz, allik, damla, kas } = D.yardim, M = D.malzeme, R = Math.PI / 180;
let say = 0;
D.yeniMalzeme({
  bitki_kaktus: ['#6FBF5B', '#1F7A62', '#C2EE9C', '#E4FBC4'], bitki_saksi: ['#EE8A5E', '#B0413F', '#FFC49A', '#FFE0C2'], bitki_cicek: ['#FF7FA6', '#C93A7C', '#FFC2CF', '#FFE2E4'],
  bitki_sap: ['#F8E6EE', '#B78CC4', '#FFFBF6', '#FFFFFF'], bitki_sapka: ['#8A5BD0', '#43297F', '#C3A0F4', '#E4D0FF'], bitki_turkuaz: ['#3CC2BE', '#17697F', '#9CF0DC', '#D2FFF0'], bitki_lamel: ['#B793DA', '#6A459F', '#DCC4F2', '#EBDCFA'], bitki_tulum: ['#6A48AE', '#362268', '#A585DE', '#CBB4F4'],
  bitki_tac: ['#FFC62E', '#EE8420', '#FFE98A', '#FFF7CE'], bitki_tac2: ['#F79A2B', '#C9552A', '#FFCB6A', '#FFE4A8'], bitki_yuz: ['#FFD595', '#D9824A', '#FFF0C8', '#FFFAE4'], bitki_cekirdek: ['#94532F', '#4E2430', '#C98850', '#E6B47C'], bitki_govde: ['#63B556', '#22705A', '#B4E68C', '#DAF8B4'], bitki_kot: ['#4C86CE', '#27448F', '#94C4F4', '#C8E4FF'],
  bitki_palamut: ['#E3A864', '#A8562F', '#FFDCA0', '#FFEFC8'], bitki_kabuk: ['#9A5E38', '#54283A', '#CC935C', '#EBBF88'], bitki_kazak: ['#FFE9CC', '#D09A80', '#FFFCF0', '#FFFFFF'], bitki_atki: ['#2FAEA8', '#17607A', '#8FE8D0', '#C8FBE8'], bitki_mese: ['#E9812F', '#A83A34', '#FFC070', '#FFDFA0'], bitki_pantol: ['#7A8F45', '#3C5A3E', '#BCCB7C', '#DDE8A8'],
  bitki_biber: ['#EE3F36', '#98183F', '#FF9270', '#FFC2A4'], bitki_biberSap: ['#4FAE4C', '#1A6650', '#A8E47C', '#D4F8A8'], bitki_bant: ['#FFD043', '#DE8226', '#FFEFA4', '#FFF9DA'],
  bitki_puf: ['#FFFDFB', '#B3B4E8', '#FFFFFF', '#FFFFFF'], bitki_pufsap: ['#A5CC5C', '#4B8A58', '#DDF2A0', '#F0FCC8'], bitki_lavanta: ['#7C92F0', '#4549B0', '#BCCBFF', '#E0E8FF'],
});
/* rig ile aynı kafa açısı: kafa ve gövdeyi TEK yüzey çizebilmek için */
const LL = (a, b, t) => a + (b - a) * t;
const basAci = q => { const c = q[0], i = +q[1]; return 'wl'.includes(q[0]) ? Dost.sonPoz.bas : 'nrjscdu'.includes(q[0]) ? Dost.pozAl({ w: 1, h: 1, L: 1, kolL: 1, ayak: 1 }, q).bas : c === 'b' ? -5 - 4.5 * Math.sin(i / 6 * Math.PI * 2 + .7) : c === 't' ? LL(6, 13, [-.02, .52, 1, 1.07][i]) : c === 'o' ? [0, -6, -9][i] : c === 'k' ? [7, 3, -5, -2][i] : [4, 8, 11][i]; };
const kafaT = (k, B, kare) => { const o = B([0, 0]), u = B([1, 0]), rot = Math.atan2(u[1] - o[1], u[0] - o[0]) / R, om = kare[0] === 'o', N = B([0, -k.h]), x = N[0] + k.bas[0] + (om ? -k.w * .16 : 0), y = N[1] + k.bas[1] + (om ? 4 : 0), a = (rot * .35 + basAci(kare)) * R, c = Math.cos(a), s = Math.sin(a); return p => [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c]; };
const kirp = (d, ic, o = 1) => { const i = 'bitki' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})" opacity="${o}">${ic}</g>`; };
const golge = (p, a, b, m, o = .5) => `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${a}" ry="${b}" fill="${M[m][1]}" opacity="${o}" filter="url(#y7)"/>`;
const kol = (k, A, E, C, y, m, r = 1.12) => yuzey(uzuv(A, E, C, k.kol), m, 'm') + D.elCiz(k.deri, k.kol[2] * r, C, E, y);
const koncl = (A, E, C, b, m, t0, ek) => yuzey(uzuv(A, E, C, b, t0, 1, ek), m, 'm');
const ter = yz => yz === 'sikis' || yz === 'gergin';
/* yaprak: dipten uca sivrilen form */
const yap = (x, y, r, boy, en, kiv = 0) => { const c = Math.cos(r * R), s = Math.sin(r * R); return [[0, -en * .35], [boy * .3, -en * .95 + kiv * .3], [boy * .7, -en * .72 + kiv * .8], [boy, kiv], [boy * .72, en * .72 + kiv * .7], [boy * .3, en * .95 + kiv * .2], [0, en * .35]].map(p => [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c]); };

/* ---------- 1. DİKEN (kaktüs) ---------- */
const dkBas = [[-61, 30], [-64, 0], [-56, -34], [-34, -60], [-2, -70], [32, -62], [56, -36], [65, 0], [62, 30]];
const diken = (x, y, r = 0, s = 1) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r}) scale(${s})">${cizgi([[0, 0], [-5, -7]], 2.6, '#FFF6D2')}${cizgi([[0, 0], [5, -7]], 2.6, '#FFF6D2')}</g>`;
const saksi = G => yuzey(G([[-50, -34], [0, -30], [50, -34], [45, 2], [38, 22], [22, 28], [-22, 28], [-38, 22], [-45, 2]]), 'bitki_saksi', 'm')
  + kirp(G([[-50, -34], [50, -34], [40, 24], [0, 29], [-40, 24]]), `<path d="${G([[-54, -24], [0, -16], [54, -24], [52, -14], [0, -6], [-52, -14]])}" fill="#A93C42" opacity=".45" filter="url(#y3)"/>` + cizgiG(G, [[-46, 4], [-34, -4], [-22, 8], [-10, -2], [2, 9], [14, -2], [26, 8], [36, -4], [48, 4]], 5, '#FFE9C9', .95))
  + yuzey(G([[-58, -44], [-30, -38], [0, -36], [30, -38], [58, -44], [61, -32], [56, -20], [28, -14], [0, -12], [-28, -14], [-56, -20], [-61, -32]]), 'bitki_saksi', 's');
function cizgiG(G, P, w, renk, o = 1) { const d = G(P); return `<path d="${d.replace(/C[^C]*Z$/, '')}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`; }
D.kayit({ id: 'kaktus', ad: 'Diken', kat: 'bitki', renk: '#62B548', koyu: '#1F6E50', acik: '#C6EFA0', iris: '#C93A7C', kas: '#1C6152', w: 50, h: 86, L: 38, omuzY: .71, bas: [4, -50], kol: [18, 18, 15], kolL: 68, bacak: [18, 17, 15], ayak: 1.02, deri: 'bitki_kaktus',
  ayakCiz: (p, r, y) => D.ayakkabi('bitki_cicek', 'sut', 'sut', p, r, y, .95),
  kolCiz(A, E, C, y) { const m = [(E[0] * 2 + A[0] + C[0]) / 4, (E[1] * 2 + A[1] + C[1]) / 4]; return kol(this, A, E, C, y, 'bitki_kaktus') + diken(m[0], m[1] + 3, Math.atan2(C[1] - A[1], C[0] - A[0]) / R - 90, .85); },
  bacakCiz(A, E, C, a, yz, kare) { if (kare[0] === 't' && a[2] !== 0) { A = [A[0] - 4, A[1] + 16]; E = [E[0] - 12, E[1] + 22]; } return yuzey(uzuv(A, E, C, this.bacak), 'bitki_kaktus', 'm'); },
  govde(G, B, yz, k, kare) { const H = kafaT(this, B, kare), s = yz === 'sikis' ? 6 : 0, b = dkBas.map((p, i) => H([p[0] + (i < 2 ? -s : i > 6 ? s : 0), p[1]]));
    const d = pz([...b, B([54, -52]), B([48, -22]), B([40, 4]), B([-40, 4]), B([-48, -22]), B([-54, -52])]);
    const cz = (P, o) => cizgi(P, 5, M.bitki_kaktus[1], o) + cizgi(P.map(p => [p[0] + 4, p[1] + 1]), 3, M.bitki_kaktus[2], o * 1.3);
    let t = yuzey(d, 'bitki_kaktus', 'l') + kirp(d, cz([H([-30, -64]), H([-46, -34]), H([-51, 4]), H([-46, 40]), B([-34, -30])], .3) + cz([H([-4, -72]), H([-6, -56]), H([-4, -42])], .3) + cz([H([24, -68]), H([44, -40]), H([53, -4])], .3) + cz([B([0, -64]), B([0, -20])], .28) + cz([B([32, -66]), B([30, -20])], .28));
    t += [[-56, -20], [-56, 26], [-20, -52], [20, -50], [58, -18]].map(p => { const q = H(p); return diken(q[0], q[1], p[0] * .5, .95); }).join('') + [[-16, -52], [16, -54]].map(p => { const q = B(p); return diken(q[0], q[1], 0, .85); }).join('');
    return t + (kare[0] === 't' ? '' : saksi(G)); },
  on(G, B, yz, kare) { return kare[0] === 't' ? saksi(G) : ''; },
  kafa(yz, kare) { const port = kare[0] === 'p'; let s = '';
    if (port) s += yuzey(pz([...dkBas, [50, 56], [0, 66], [-50, 56]]), 'bitki_kaktus', 'l') + diken(-54, -14, -26) + diken(-54, 28, -20) + diken(-20, -50, -8) + diken(56, -14, 26);
    const f = []; for (let i = 0; i < 6; i++) f.push(yuzey(pz(yap(6 + 7 * Math.cos((i * 60 - 90) * R), -76 + 5 * Math.sin((i * 60 - 90) * R), i * 60 - 90, i % 3 ? 27 : 24, 13)), 'bitki_cicek', 's'));
    s += f[3] + f[2] + f[4] + f[1] + f[5] + f[0] + yuzey(el(6, -76, 9, 8), 'sari', 's');
    s += `<ellipse cx="-33" cy="32" rx="14" ry="9" fill="#FF8FA8" opacity=".6" filter="url(#y3)"/><ellipse cx="56" cy="31" rx="7" ry="8" fill="#FF8FA8" opacity=".6" filter="url(#y3)"/>` + gozler(this, yz, { sol: [-14, 6], sag: [46, 5], a: 14, b: 18, kas: this.kas }) + agiz(18, 36, .9, yz);
    if (ter(yz)) s += damla(-74, -40, .95, -16) + damla(74, -44, .8, 16);
    return s; } });

/* ---------- 2. BÖRK (mantar) ---------- */
D.kayit({ id: 'mantar', ad: 'Börk', kat: 'bitki', renk: '#8A5BD0', koyu: '#43297F', acik: '#D6BEFA', iris: '#1F9C9E', kas: '#5B3A96', w: 50, h: 68, L: 36, bas: [4, -42], kol: [16, 17, 14], kolL: 62, bacak: [23, 20, 16], ayak: 1.08, deri: 'bitki_sap', bacakM: 'bitki_tulum', ayakM: 'bitki_turkuaz',
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak), 'bitki_tulum', 'm') + koncl(A, E, C, this.bacak, 'bitki_turkuaz', .72, 2); },
  arka(G) { return yuzey(G([[-30, -14], [-60, -10], [-80, -22], [-88, -44], [-74, -48], [-62, -34], [-30, -34]]), 'bitki_sap', 's') + yuzey(G([[-120, -40], [-110, -62], [-98, -74], [-74, -74], [-60, -60], [-50, -40], [-66, -38], [-84, -43], [-104, -37]]), 'bitki_turkuaz', 's') + yuzey(G([[-112, -57], [-86, -62], [-57, -56], [-54, -48], [-85, -54], [-116, -48]]), 'bitki_sapka', 's'); },
  govde(G, B, yz, k, kare) { const H = kafaT(this, B, kare), d = G([[-26, -74], [26, -74], [46, -54], [56, -24], [52, 6], [28, 18], [-26, 18], [-52, 6], [-57, -24], [-46, -54]]), t = G([[-58, -34], [-30, -28], [0, -26], [30, -28], [58, -34], [62, -10], [54, 10], [28, 21], [-26, 21], [-54, 10], [-62, -10]]);
    return yuzey(d, 'bitki_sap', 'm') + yuzey(t, 'bitki_tulum', 'm') + yuzey(G([[-10, -20], [10, -18], [30, -20], [28, -2], [10, 6], [-8, -2]]), 'bitki_sapka', 's') + kirp(d, golge(H([0, 44]), 60, 26, 'bitki_sap', .55)); },
  on(G) { const P = []; for (let i = 0; i <= 8; i++) { const x = -58 + i * 14.5; P.push([x, -44 + (i % 2 ? 9 : 0) + (1 - (x / 58) ** 2) * 9]); } return yuzey(G([[38, -74], [0, -70], [-38, -74], ...P]), 'bitki_sap', 's'); },
  kafa(yz) { const c = yz === 'sikis' ? 7 : 0, b = pz([[-46, -50], [46, -50], [58, -20], [63 + c, 12], [58 + c, 40], [32, 57], [-28, 58], [-58 - c, 42], [-64 - c, 14], [-58, -20]]), e = yz === 'agla' ? 9 : yz === 'mutlu' ? -7 : 0;
    const lam = pz([[-108, -20 + e], [-70, -38], [0, -48], [70, -38], [110, -22 + e], [84, -14 + e * .6], [48, -21], [6, -25], [-44, -20], [-82, -12 + e * .6]]);
    const sp = pz([[-122, -20 + e], [-104, -48 + e * .6], [-78, -82], [-60, -108], [-34, -116], [6, -119], [42, -117], [64, -106], [82, -80], [108, -48 + e * .6], [124, -22 + e], [112, -14 + e], [70, -29], [4, -35], [-66, -28], [-110, -12 + e]]);
    const hal = (y, k, w, m, o = 1) => `<path d="M-140,${y + 26} Q2,${y - k} 142,${y + 22}" fill="none" stroke="${m}" stroke-width="${w}" opacity="${o}"/>`;
    let s = yuzey(b, 'bitki_sap', 'l') + kirp(b, `<path d="${pz([[-80, -40], [0, -44], [80, -40], [74, -4], [4, -16], [-72, -2]])}" fill="${M.bitki_sap[1]}" opacity=".5" filter="url(#y3)"/>`) + yuzey(lam, 'bitki_lamel', 's');
    for (let i = -5; i <= 5; i++) s += cizgi([[i * 12.500, -36 + Math.abs(i) * .8], [i * 14.600, -27 + i * i * .22]], 2, '#6A459F', .5);
    s += yuzey(sp, 'bitki_sapka', 'l') + kirp(sp, hal(-60, 62, 17, '#3CC2BE') + hal(-61, 62, 4, '#B8F8E6', .9) + hal(-88, 50, 9, '#3CC2BE') + hal(-110, 38, 5, '#8FEBDB', .95) + `<path d="${sp}" transform="translate(-9,-13)" fill="none" stroke="#2E1A66" stroke-width="16" opacity=".22" filter="url(#y7)"/>`);
    s += allik(-32, 36, 20, 14) + allik(52, 35, 12, 12) + gozler(this, yz, { sol: [-14, 14], sag: [42, 13], a: 13.5, b: 17, kas: this.kas }) + agiz(15, 41, .82, yz);
    if (ter(yz)) s += damla(-82, 10, .9, -14) + damla(82, 6, .8, 14);
    return s; } });

/* ---------- 3. GÜNEŞ (ayçiçeği) ---------- */
const yaprakEl = (C, E, y, m, s) => { const a = Math.atan2(C[1] - E[1], C[0] - E[0]) / R, c = Math.cos(a * R), q = Math.sin(a * R), t = p => [C[0] + (p[0] * c - p[1] * y * q) * s, C[1] + (p[0] * q + p[1] * y * c) * s];
  return yuzey(pz([[-8, -8], [4, -17], [20, -17], [38, -4], [24, 9], [13, 13], [8, 25], [-3, 19], [-8, 8]].map(t)), m, 's') + cizgi([[-2, 0], [12, -4], [26, -4]].map(t), 2.4, M[m][1], .5); };
D.kayit({ id: 'aycicegi', ad: 'Güneş', kat: 'bitki', renk: '#FFB81F', koyu: '#C2661A', acik: '#FFEBA0', iris: '#A65A22', kas: '#8A4526', w: 34, h: 86, L: 48, bas: [3, -54], kol: [12, 11, 10], kolL: 106, bacak: [15, 13, 12], ayak: .98, omuzY: .72, deri: 'bitki_govde',
  el: (C, E, y) => yaprakEl(C, E, y, 'bitki_govde', 1), ayakM: 'bitki_cekirdek',
  bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak), 'bitki_govde', 'm') + yuzey(uzuv(A, E, C, this.bacak, 0, .5, 5, true), 'bitki_kot', 'm') + koncl(A, E, C, this.bacak, 'bitki_cekirdek', .8, 3); },
  govde(G, B, yz, k, kare) { const H = kafaT(this, B, kare), d = G([[-14, -96], [14, -96], [24, -70], [32, -34], [32, 0], [18, 12], [-18, 12], [-32, 0], [-32, -34], [-24, -70]]), t = G([[-35, -36], [-14, -34], [-12, -58], [6, -56], [24, -58], [26, -34], [36, -36], [39, -8], [34, 8], [18, 16], [-18, 16], [-35, 8], [-38, -8]]);
    return yuzey(d, 'bitki_govde', 'm') + yuzey(uzuv(B([-22, -76]), B([-14, -64]), B([-8, -50]), [4, 4, 4]), 'bitki_kot', 's') + yuzey(uzuv(B([24, -76]), B([24, -64]), B([21, -50]), [4, 4, 4]), 'bitki_kot', 's') + yuzey(t, 'bitki_kot', 'm') + yuzey(G([[-6, -34], [6, -32], [20, -34], [18, -20], [7, -14], [-4, -20]]), 'bitki_kot', 's') + [[-7, -51], [20, -51]].map(p => { const c = B(p); return yuzey(el(c[0], c[1], 4.500, 4.500), 'sari', 's'); }).join('') + kirp(d, golge(H([0, 58]), 44, 22, 'bitki_govde', .6)); },
  kafa(yz, kare) { const u = { mutlu: 1.07, agla: .92, gergin: .97 }[yz] || 1, sark = yz === 'agla' ? 16 : 0, don = +kare[1] * 1.5;
    const tac = (n, bas, boy, en, m, tek) => { let d = ''; for (let i = 0; i < n; i++) if (tek === undefined || i % 2 === tek) { const a = bas + i * 360 / n, eg = Math.cos(a * R) * sark; d += pz(yap(3 + 50 * Math.cos(a * R), -4 + 48 * Math.sin(a * R), a + eg, (boy + (i % 3) * 3) * u, en, i % 2 ? 4 : -4)); } return yuzey(d, m, 's'); };
    let s = '<g transform="scale(.89)">' + tac(14, 12 + don, 58, 13, 'bitki_tac2') + tac(14, -1 + don, 52, 14.5, 'bitki_tac', 0) + tac(14, -1 + don, 50, 14.5, 'bitki_tac', 1);
    s += yuzey(el(3, -2, 69, 66), 'bitki_cekirdek', 'm');
    for (let i = 0; i < 34; i++) { const a = i * 360 / 34 * R, r = i % 2 ? 63 : 58.500; s += `<circle cx="${(3 + r * Math.cos(a)).toFixed(1)}" cy="${(-2 + r * .955 * Math.sin(a)).toFixed(1)}" r="2.200" fill="#E9B476" opacity=".8"/>`; }
    const c = yz === 'sikis' ? 4 : 0; s += yuzey(pz([[4, -52], [36, -44], [54, -16], [56 + c, 14], [42, 40], [6, 51], [-30, 42], [-49 - c, 16], [-49, -16], [-30, -43]]), 'bitki_yuz', 'm');
    s += allik(-26, 26, 18, 14) + allik(46, 25, 11, 12) + gozler(this, yz, { sol: [-13, 3], sag: [38, 2], a: 12.5, b: 16.5, kas: this.kas }) + agiz(14, 29, .8, yz);
    // uğur böceği
    s += `<g transform="translate(-62,-66) rotate(-38)">${cizgi([[9, -3], [16, -8]], 2, '#33233F')}${cizgi([[10, 2], [17, 3]], 2, '#33233F')}<circle cx="9" cy="0" r="6" fill="#33233F"/>${yuzey(el(-2, 0, 12, 10), 'bitki_biber', 's')}${cizgi([[-13, 0], [8, 0]], 1.8, '#33233F', .8)}<circle cx="-4" cy="-5" r="2.300" fill="#33233F"/><circle cx="-5" cy="5" r="2.300" fill="#33233F"/></g>`;
    if (ter(yz)) s += damla(-96, -14, .95, -16) + damla(98, -44, .9, 16);
    return s + '</g>'; } });

/* ---------- 4. MEŞE (palamut) ---------- */
D.kayit({ id: 'palamut', ad: 'Meşe', kat: 'bitki', renk: '#C9742F', koyu: '#74351F', acik: '#FFD79A', iris: '#1F8E90', kas: '#6E3A2C', w: 48, h: 72, L: 38, bas: [4, -52], kol: [18, 18, 14], kolL: 64, bacak: [22, 19, 16], ayak: 1.05, deri: 'bitki_palamut', bacakM: 'bitki_pantol',
  ayakM: 'bitki_kabuk', bacakCiz(A, E, C) { return yuzey(uzuv(A, E, C, this.bacak), 'bitki_pantol', 'm') + koncl(A, E, C, this.bacak, 'bitki_kabuk', .84, 1.5); },
  kolCiz(A, E, C, y) { return D.elCiz('bitki_palamut', 16, C, E, y) + yuzey(uzuv(A, E, C, this.kol, 0, .86, 1.5, true), 'bitki_kazak', 'm') + yuzey(uzuv(A, E, C, this.kol, .76, .88, 4, true), 'bitki_kazak', 's'); },
  arka(G, B, yz, kare) { const c = kare[0], i = +kare[1], e0 = B([-26, -68]), uc = { b: [[-62, -40 + 3 * Math.sin(i)], [-62, 6]], a: [[-58, -34], [-60, 10]] }[c], e1 = uc ? B(uc[0]) : [e0[0] - 44, e0[1] + (c === 'k' ? 8 : -12)], e2 = uc ? B(uc[1]) : [e0[0] - 88, e0[1] + (c === 'k' ? -30 : 10) + i * 5];
    return yuzey(G([[-10, -76], [-38, -84], [-52, -66], [-70, -64], [-66, -46], [-84, -36], [-72, -20], [-80, -2], [-60, 4], [-52, 22], [-34, 12], [-10, 10]]), 'bitki_mese', 'm') + cizgiAc(G, [[-22, -66], [-46, -34], [-56, 8]], 3, M.bitki_mese[1], .5) + yuzey(uzuv(e0, e1, e2, [11, 15, 17], 0, 1, 0, true), 'bitki_atki', 'm') + yuzey(uzuv(e0, e1, e2, [11, 15, 17], .64, .76, .6, true), 'bitki_kazak', 's'); },
  govde(G, B, yz, k, kare) { const d = G([[-24, -80], [24, -80], [44, -58], [54, -26], [50, 4], [28, 16], [-26, 16], [-50, 4], [-54, -26], [-44, -58]]); let t = yuzey(d, 'bitki_kazak', 'm'), ic = '';
    for (let r = 0; r < 3; r++) ic += cizgiAc(G, Array.from({ length: 9 }, (_, i) => [-56 + i * 14, -34 + r * 13 + (i % 2 ? 7 : 0)]), r === 1 ? 5 : 3.4, r === 1 ? '#E9812F' : '#2FAEA8', .8);
    return t + kirp(d, ic + golge(kafaT(this, B, kare)([0, 52]), 54, 24, 'bitki_kazak', .55)) + yuzey(G([[-52, -8], [-24, 0], [0, 2], [24, 0], [52, -8], [53, 8], [32, 24], [0, 20], [-30, 24], [-53, 8]]), 'bitki_pantol', 's'); },
  on(G, B) { return yuzey(G([[-46, -78], [-24, -70], [4, -67], [32, -71], [50, -80], [54, -64], [40, -50], [6, -43], [-30, -48], [-52, -62]]), 'bitki_atki', 'm') + cizgiAc(G, [[8, -65], [10, -56], [8, -45]], 8, '#FFE9CC', .95) + yuzey(el(...B([-30, -60]), 13, 14), 'bitki_atki', 's'); },
  kafa(yz) { const c = yz === 'sikis' ? 8 : 0, b = pz([[-58, -40], [58, -40], [70, -8], [68 + c, 20], [50, 46], [24, 60], [8, 71], [-2, 71], [-16, 60], [-46, 47], [-68 - c, 20], [-68, -8]]);
    const sp = pz([[-80, -20], [-76, -46], [-56, -74], [-24, -90], [6, -93], [38, -88], [64, -72], [80, -46], [84, -22], [72, -14], [40, -24], [2, -29], [-38, -24], [-70, -12]]);
    let s = yuzey(b, 'bitki_palamut', 'l') + kirp(b, `<path d="${pz([[-90, -40], [0, -44], [90, -40], [84, 0], [40, -12], [2, -16], [-38, -12], [-80, 2]])}" fill="${M.bitki_palamut[1]}" opacity=".55" filter="url(#y3)"/>`);
    s += yuzey(uzuv([4, -86], [2, -106], [20, -118], [9, 7, 9]), 'bitki_kabuk', 's') + yuzey(sp, 'bitki_kabuk', 'm'); let ic = '';
    for (let r = 0; r < 5; r++) { let d = ''; const y0 = -33 - r * 14.500, hw = 86 - r * r * 2.600, n = 9 - (r >> 1); for (let i = 0; i <= n; i++) { const q = -1 + 2 * (i + (r % 2 ? .5 : 0)) / n; d += el(2 + q * hw, y0 + q * q * 14, hw / n * 1.12, 12.500); } ic += yuzey(d, 'bitki_kabuk', 's'); }
    s += kirp(sp, ic) + allik(-34, 30, 21, 15) + allik(56, 29, 13, 13) + gozler(this, yz, { sol: [-15, 10], sag: [45, 9], a: 13.5, b: 17.5, kas: this.kas }) + agiz(16, 39, .88, yz);
    if (ter(yz)) s += damla(-84, 4, .9, -14) + damla(84, 0, .8, 14);
    return s; } });
function cizgiAc(G, P, w, renk, o) { return cizgiG(G, P, w, renk, o); }

/* ---------- 5. ACI (biber) ---------- */
const bbBas = [[-58, 28], [-68, -4], [-62, -36], [-40, -56], [-14, -56], [6, -50], [26, -57], [52, -52], [68, -30], [70, 2], [60, 30]];
D.kayit({ id: 'biber', ad: 'Acı', kat: 'bitki', renk: '#EE3F36', koyu: '#981A34', acik: '#FFB49A', iris: '#D9641C', kas: '#7A1230', w: 42, h: 82, L: 42, omuzY: .71, bas: [6, -48], kol: [15, 15, 13], kolL: 68, bacak: [19, 17, 14], ayak: 1, deri: 'bitki_biber',
  ayakCiz: (p, r, y) => D.ayakkabi('bitki_biberSap', 'sut', 'bitki_bant', p, r, y, .98),
  kolCiz(A, E, C, y) { return kol(this, A, E, C, y, 'bitki_biber', 1.2) + yuzey(uzuv(A, E, C, this.kol, .66, .86, 3, true), 'bitki_bant', 's'); },
  govde(G, B, yz, k, kare) { const H = kafaT(this, B, kare), s = yz === 'sikis' ? 5 : 0, sl = 2 * Math.sin(+kare[1]);
    const d = pz([...bbBas.map((p, i) => H([p[0] + (i < 1 ? -s : i > 9 ? s : 0), p[1]])), B([47, -54]), B([42, -24]), B([32, 4]), B([8, 20]), B([-26, 26]), B([-60, 20]), B([-86, -2 + sl]), B([-96, -30 + sl]), B([-88, -32 + sl]), B([-72, -14]), B([-52, -14]), B([-43, -32]), B([-46, -56])]);
    return yuzey(d, 'bitki_biber', 'l') + kirp(d, `<path d="${pz([B([14, -56]), B([30, -40]), B([28, -10]), B([12, 6]), B([18, -20])])}" fill="#FFB08C" opacity=".38" filter="url(#y3)"/>` + cizgi([H([-46, -30]), H([-55, -8]), H([-50, 16])], 9, '#FFD0B8', .5)); },
  kafa(yz, kare) { let s = '';
    if (kare[0] === 'p') s += yuzey(pz([...bbBas, [42, 56], [0, 66], [-42, 56]]), 'bitki_biber', 'l');
    if (yz === 'kizgin' || yz === 'gergin') s = [[-84, -62, 13], [-100, -80, 9], [86, -64, 12], [102, -82, 8]].map(q => yuzey(el(q[0], q[1], q[2], q[2] * .85) + el(q[0] + q[2] * .8, q[1] + 4, q[2] * .7, q[2] * .6), 'sut', 's', 'opacity=".9"')).join('') + s;
    s += yuzey(pz([[-66, -41], [-34, -36], [4, -33], [42, -36], [70, -41], [72, -26], [44, -20], [4, -17], [-36, -20], [-69, -26]]), 'bitki_bant', 's');
    const d = kare[0] === 'k' ? -8 : kare[0] === 't' || kare[0] === 'o' ? -14 : 0;
    s += yuzey(uzuv([2, -58], [0 + d * .4, -86], [26 + d * 2.2, -104], [13, 9, 12]), 'bitki_biberSap', 'm');
    s += yuzey(pz([[-8, -76], [16, -76], [38, -80], [66, -66 + d * .3], [80, -44 + d * .5], [58, -50], [46, -34], [34, -48], [20, -26], [6, -46], [-10, -28], [-22, -46], [-40, -30], [-48, -50], [-76, -42 + d], [-64, -66 + d * .6], [-36, -80]]), 'bitki_biberSap', 'm');
    const P = { sol: [-15, 14], sag: [45, 13], a: 13.5, b: 17, kas: this.kas };
    s += allik(-36, 34, 20, 14, 1.2) + allik(58, 33, 12, 12, 1.2);
    s += yz === 'sikis' ? goz(-15, 14, 14, 17.500, this.iris, { kapak: .16, egim: .36, bak: [2, 0] }) + goz(45, 13, 13, 17.500, this.iris, { kapak: .16, egim: -.36, bak: [2, 0] }) + kas(-13, -7, 15, 5, -1, this.kas, 6.500) + kas(44, -8, 13.500, -5, -1, this.kas, 6.500) : gozler(this, yz, P);
    s += agiz(17, 40, yz === 'sikis' ? 1 : .9, yz);
    if (ter(yz)) s += damla(-80, -8, .95, -16) + damla(82, -12, .8, 16);
    return s; } });

/* ---------- 6. PÜF (karahindiba / pamuk) ---------- */
const tohum = (x, y, r, s) => { let t = `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${cizgi([[0, 0], [1, 16]], 2, '#9FB070')}${yuzey(el(1, 19, 2.600, 5), 'bitki_cekirdek', 's')}`; for (let i = -3; i <= 3; i++) t += cizgi([[0, 0], [i * 5, -13 + Math.abs(i) * 2.200]], 2.200, '#FFFFFF'); for (let i = -3; i <= 3; i++) t += `<circle cx="${i * 5}" cy="${-14 + Math.abs(i) * 2.200}" r="3" fill="#fff"/>`; return t + '</g>'; };
D.kayit({ id: 'pamuk', ad: 'Püf', kat: 'bitki', renk: '#7C92F0', koyu: '#4549B0', acik: '#D4DEFF', iris: '#5563D6', kas: '#7A7CC4', w: 27, h: 76, L: 50, bas: [3, -54], kol: [10, 10, 9], kolL: 98, bacak: [12, 11, 10], ayak: .92, omuzY: .74, deri: 'bitki_pufsap',
  ayakCiz: (p, r, y) => D.ayakkabi('bitki_lavanta', 'sut', 'sut', p, r, y, .86),
  kolCiz(A, E, C, y) { return kol(this, A, E, C, y, 'bitki_pufsap', 1.4); },
  govde(G, B, yz, k, kare) { const H = kafaT(this, B, kare), d = G([[-12, -86], [12, -86], [19, -60], [24, -28], [24, 2], [12, 11], [-12, 11], [-24, 2], [-24, -28], [-19, -60]]);
    const tn = G([[-17, -68], [0, -72], [17, -68], [24, -44], [33, -14], [37, 8], [24, 16], [0, 19], [-24, 16], [-37, 8], [-33, -14], [-24, -44]]);
    return yuzey(d, 'bitki_pufsap', 'm') + yuzey(tn, 'bitki_lavanta', 'm') + kirp(tn, cizgiG(G, [[-44, -12], [0, -5], [44, -12]], 7, '#F4F6FF', .92) + cizgiG(G, [[-44, -24], [0, -17], [44, -24]], 3, '#C9D4FF', .9) + golge(H([0, 66]), 34, 18, 'bitki_lavanta', .6)); },
  on(G, B) { return [[-1, 160], [1, 20], [-.6, 128], [.6, 52], [0, 90]].map(([x, a]) => { const o = B([x * 9, -76]), u = B([x * 9 + Math.cos(a * R), -76 + Math.sin(a * R)]); return yuzey(pz(yap(o[0], o[1], Math.atan2(u[1] - o[1], u[0] - o[0]) / R, 27, 9)), 'bitki_pufsap', 's'); }).join(''); },
  kafa(yz, kare) { const c = kare[0], i = +kare[1], sis = yz === 'sikis' ? 4 : yz === 'agla' ? -3 : 0; let d = el(2, 0, 68, 64), s = '';
    for (let j = 0; j < 15; j++) { const a = (j * 24 + 6) * R, r = 63 + (j % 3) * 3 + sis + (Math.sin(a) < -.3 ? 9 : 0); d += el(2 + r * Math.cos(a), -2 + r * .95 * Math.sin(a), 19 + (j * 7 % 4) * 1.500, 18 + (j * 5 % 3) * 1.500); }
    const tb = c === 'p' ? [] : c === 'b' ? [[-88, -76 - i * 2, -28, .85]] : c === 'a' ? [[-78, -70 + i * 14, -40, .8], [-100, -20 + i * 14, -60, .7]] : [[-106 - i * 6, -44 - i * 4, -50, .95], [-88, -88 - i * 5, -28, 1], [-134 - i * 6, -8, -66, .8], ...(c === 'k' ? [[84, -92 - i * 5, 28, .95], [112, -50 - i * 4, 48, .8]] : [])];
    s += tb.map(q => tohum(...q)).join('');
    s += yuzey(d, 'bitki_puf', 'l');
    for (const [x, y, r, q] of [[-48, -26, -40, .9], [-22, -42, -14, 1], [20, -48, 12, .9], [-30, -78, -22, 1.1], [12, -86, 6, 1.1], [50, -68, 36, 1], [-60, 4, -74, 1], [-46, 44, -118, 1], [58, -32, 46, .9], [-8, 60, 175, .9], [34, 56, 150, .9]]) s += `<g transform="translate(${x},${y}) rotate(${r}) scale(${q})">${cizgi([[-11, 3], [-6, -6], [2, -7], [8, 0]], 3, '#A9ACE4', .55)}</g>`;
    s += `<path d="${el(18, 16, 48, 36)}" fill="#FFEFE6" opacity=".8" filter="url(#y7)"/>`;
    const bnt = [[-72, 2], [-68, -34], [-42, -62], [2, -72], [46, -62], [72, -34], [78, 0]];
    s += cizgi(bnt.map(p => [p[0] + 1, p[1] + 4]), 9, '#8E92DC', .45) + cizgi(bnt, 9, '#5A6BD8') + cizgi(bnt.map(p => [p[0], p[1] - 1.500]), 5, '#93A7F8');
    s += yuzey(el(-76, 10, 17, 24, -6), 'bitki_lavanta', 'm') + yuzey(el(-80, 9, 9, 14, -6), 'bitki_lavanta', 's') + yuzey(el(82, 6, 12, 22, 6), 'bitki_lavanta', 'm');
    s += allik(-30, 32, 21, 15) + allik(58, 30, 13, 13) + gozler(this, yz, { sol: [-13, 6], sag: [44, 5], a: 13.500, b: 17.500, kas: this.kas }) + agiz(16, 36, .86, yz);
    if (ter(yz)) s += damla(-98, -34, .95, -16) + damla(100, -36, .85, 16);
    return s; } });
})();
