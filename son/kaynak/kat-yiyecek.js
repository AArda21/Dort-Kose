/* Yiyecek kategorisi: simit, karpuz, dürüm, baklava, çay, dondurma */
(function () {
'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, damla, gozler, agiz, allik, ara } = D.yardim, R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10;
let say = 0;
D.yeniMalzeme({
  yiyecek_simit: ['#D98A3E', '#8E3F1E', '#FFCB7C', '#FFE6B4'], yiyecek_hamur: ['#F0B267', '#B8632F', '#FFE0A6', '#FFF1CE'],
  yiyecek_deniz: ['#36A9B5', '#1B5C82', '#92E4DE', '#CFF8EE'], yiyecek_kirmizi: ['#E8473F', '#98203F', '#FF9A78', '#FFCDB0'],
  yiyecek_karpuz: ['#FB5A69', '#C4244F', '#FF9F98', '#FFD0C4'], yiyecek_kabuk: ['#2F9455', '#12524E', '#7FD67E', '#C0F3AE'],
  yiyecek_kabukac: ['#C3E58C', '#72AE5C', '#F0FCCB', '#FFFFFF'], yiyecek_sari: ['#FFCB3E', '#E0832A', '#FFEE9E', '#FFF8D4'],
  yiyecek_beyaz: ['#FFF6E6', '#D6B3B4', '#FFFFFF', '#FFFFFF'], yiyecek_lavas: ['#F8DCAE', '#CB8A58', '#FFF4D8', '#FFFFFF'],
  yiyecek_marul: ['#7CC84A', '#2F8048', '#C6F08A', '#E8FFC0'], yiyecek_kagit: ['#F6EBDD', '#C49A94', '#FFFFFF', '#FFFFFF'],
  yiyecek_onluk: ['#2C8F9B', '#1A4A74', '#7FD6D2', '#BFF3EA'], yiyecek_domates: ['#F2543C', '#A8233A', '#FF9C78', '#FFD0B8'],
  yiyecek_ahsap: ['#C98850', '#7E4530', '#F3C48A', '#FFE4BC'], yiyecek_baklava: ['#F0A93A', '#B25A1E', '#FFDE85', '#FFF2BE'],
  yiyecek_yufka: ['#FFD98A', '#C67A30', '#FFF3C4', '#FFFFFF'], yiyecek_fistik: ['#8DBE3F', '#44772F', '#CBEB7E', '#EBFFB4'],
  yiyecek_visne: ['#9C2F50', '#56163F', '#DB6C80', '#F7A9AC'], yiyecek_cay: ['#E2642B', '#96281F', '#FFB155', '#FFDC92'],
  yiyecek_cayuz: ['#F7A454', '#C2542B', '#FFD79A', '#FFF0CC'], yiyecek_cam: ['#DDF1F2', '#8DB9C9', '#FFFFFF', '#FFFFFF'], yiyecek_metal: ['#C9D3E2', '#7480A6', '#FFFFFF', '#FFFFFF'],
  yiyecek_lila: ['#B596EA', '#6C4AAE', '#E3CEFF', '#F6ECFF'], yiyecek_cilek: ['#FF9DB4', '#D2547F', '#FFD6DA', '#FFF0EC'],
  yiyecek_kulah: ['#EDB060', '#AC602E', '#FFDD9E', '#FFF0CB'],
});
/* ---- yardımcılar ---- */
const ic = (d, s, kural = '') => { const i = 'yiy' + (++say); return `<clipPath id="${i}"><path d="${d}" ${kural ? 'clip-rule="evenodd"' : ''}/></clipPath><g clip-path="url(#${i})">${s}</g>`; };
const leke = (d, renk, o = .5, f = 'y3') => `<path d="${d}" fill="${renk}" opacity="${o}" filter="url(#${f})"/>`;
const tane = (x, y, r, s, renk, isik) => `<g transform="translate(${n1(x)},${n1(y)}) rotate(${n1(r)}) scale(${s})"><path d="M0,-5.500 C3,-3 3.800,1 2.600,3.600 C1.500,5.800 -1.500,5.800 -2.600,3.600 C-3.800,1 -3,-3 0,-5.500Z" fill="${renk}"/><ellipse cx="-.8" cy="1" rx=".9" ry="2.200" fill="${isik}"/></g>`;
const ter = (yz, P) => yz === 'sikis' || yz === 'gergin' ? P.map(p => damla(...p)).join('') : '';
const aci = B => { const a = B([0, 0]), b = B([1, 0]); return Math.atan2(b[1] - a[1], b[0] - a[0]) / R; };
/* tek parça bedenler: üst yarı, başın bakışına doğru yumuşakça bükülür */
function bukum(B, kare, pivot) {
  const c = kare[0], i = +kare[1], bas = 'wl'.includes(kare[0]) ? Dost.sonPoz.bas : 'nrjscdu'.includes(kare[0]) ? Dost.pozAl({ w: 1, h: 1, L: 1, kolL: 1, ayak: 1 }, kare).bas : c === 'b' ? -5 - 4.5 * Math.sin(i / 6 * Math.PI * 2 + .7) : c === 't' ? [6, 10, 13, 13.5][i] : c === 'o' ? [0, -6, -9][i] : c === 'k' ? [7, 3, -5, -2][i] : c === 'a' ? [4, 8, 11][i] : 0;
  const r = aci(B), a = c === 'p' ? 0 : Math.max(-20, Math.min(20, (bas - .65 * r) * .75));
  const g = y => { const t = Math.max(0, Math.min(1, (-y + pivot + 40) / 90)); return a * t * t * (3 - 2 * t); };
  const f = p => { const q = g(p[1]) * R, x = p[0], y = p[1] - pivot; return B([x * Math.cos(q) - y * Math.sin(q), pivot + x * Math.sin(q) + y * Math.cos(q)]); };
  return { f, G: P => pz(P.map(f)), yer: (p, s) => { const q = f(p); return `<g transform="translate(${n1(q[0])},${n1(q[1])}) rotate(${n1(r + g(p[1]))})">${s}</g>`; } };
}
const portreB = dy => p => [p[0], p[1] + dy];
const elle = (m, r) => (C, E, y) => D.elCiz(m, r, C, E, y);

/* ================= 1. ÇITIR — simit ================= */
D.kayit({ id: 'simit', ad: 'Çıtır', kat: 'yiyecek', renk: '#D9813A', koyu: '#8E3F1E', acik: '#FFD08A', iris: '#A24E1C', w: 40, h: 74, L: 54, bas: [5, -50], kol: [14, 13, 12], kolL: 94, bacak: [18, 14, 12], ayak: 1, deri: 'yiyecek_hamur',
  ayakCiz: (p, r, y) => D.ayakkabi('yiyecek_kirmizi', 'yiyecek_beyaz', 'yiyecek_beyaz', p, r, y, .9),
  bacakCiz: (A, E, C) => yuzey(uzuv(A, E, C, [18, 14, 12]), 'yiyecek_hamur', 'm') + yuzey(uzuv(A, E, C, [18, 15, 12], 0, .46, 4, true), 'yiyecek_deniz', 'm'),
  govde(G) { const d = G([[-18, -84], [18, -84], [36, -64], [43, -30], [40, 2], [22, 13], [-20, 13], [-40, 2], [-43, -30], [-36, -64]]);
    const s = [-62, -40, -18].map(y => `<path d="${G([[-60, y - 5], [0, y + 3], [60, y - 5], [60, y + 5], [0, y + 13], [-60, y + 5]])}" fill="#36A9B5" opacity=".9"/>`).join('');
    return yuzey(d, 'yiyecek_beyaz', 'm') + ic(d, s + leke(G([[-50, -90], [50, -90], [40, -54], [0, -46], [-40, -54]]), '#7A2A4A', .4, 'y7')) + yuzey(G([[-42, -8], [0, -1], [42, -8], [43, 4], [24, 16], [-22, 16], [-43, 4]]), 'yiyecek_deniz', 's'); },
  arka(G, B, yz, kare) { const u = kare[0] === 'b' || kare[0] === 'a' ? 0 : 1, i = +kare[1], a = B([-26, -76]), s = Math.sin(i * 1.3) * 5;
    const k = (dx, dy) => yuzey(uzuv(a, [a[0] - 20, a[1] + (u ? -6 : 16) + dy * .3], [a[0] - (u ? 58 : 26) + dx, a[1] + (u ? 4 : 46) + dy + s], [7, 11, 13], 0, 1, 0, true), 'yiyecek_kirmizi', 's'); return k(0, u ? 18 : 0) + k(u ? 8 : 14, u ? -8 : 6); },
  on: G => yuzey(G([[-42, -84], [-20, -70], [4, -65], [28, -71], [46, -86], [47, -66], [30, -50], [6, -43], [-22, -49], [-45, -65]]), 'yiyecek_kirmizi', 's'),
  kafa(yz) { const sk = yz === 'sikis' ? 5 : 0, dis = pz([[4, -108], [44, -100], [76, -70], [90, -26], [88 + sk, 18], [62 + sk, 52], [20, 68], [-24, 68], [-64 - sk, 50], [-88 - sk, 14], [-88, -30], [-72, -74], [-38, -101]]), dl = el(6, -56, 29, 20), d = dis + dl;
    let s = yuzey(d, 'yiyecek_simit', 'l', 'fill-rule="evenodd"');
    // burgu izleri
    let b = ''; for (let i = 0; i < 8; i++) { const t = (172 + i * 23) * R, c = Math.cos(t), q = Math.sin(t), t2 = t + .34; const P = [[6 + c * 32, -56 + q * 23], [4 + Math.cos(t + .22) * 62, -46 + Math.sin(t + .22) * 46], [2 + Math.cos(t2) * 100, -28 + Math.sin(t2) * 88]]; b += cizgi(P, 6, '#8E3F1E', .3) + cizgi(P.map(p => [p[0] + 4, p[1] + 3]), 3.5, '#FFD894', .5); }
    s += ic(d, b + leke(el(14, 24, 62, 36), '#FFC070', .6, 'y7') + allik(-46, 34, 24, 17) + allik(70, 32, 17, 15), 1);
    const T = [[-70, -40, 20], [-60, -64, 50], [-40, -84, 60], [-14, -94, 95], [16, -92, 80], [42, -82, 120], [62, -62, 140], [74, -36, 160], [-44, -56, 10], [50, -44, 30], [-78, -12, 0], [80, -8, 10], [-54, -22, 70], [32, -92, 20], [-28, -72, 120], [-72, 14, 30], [82, 14, 160], [-36, 56, 80], [-10, 60, 100], [48, 54, 70], [66, 44, 40], [-62, 40, 130], [56, -76, 60], [-56, -44, 100], [66, -46, 80], [22, 62, 85]];
    s += T.map(t => tane(t[0] + 1, t[1] + 2, t[2], 1.12, '#8E3F1E', 'none') + tane(t[0], t[1], t[2], 1.05, '#FFE9B8', '#FFFFFF')).join('');
    return s + gozler(this, yz, { sol: [-18, 11], sag: [47, 10], a: 14, b: 17.5, kas: '#74301A' }) + agiz(18, yz === 'sikis' ? 42 : 40, .84, yz) + ter(yz, [[-82, -62, 1, -16], [88, -52, .85, 16]]); } });

/* ================= 2. KARPİ — karpuz dilimi ================= */
D.kayit({ id: 'karpuz', ad: 'Karpi', kat: 'yiyecek', renk: '#F4505F', koyu: '#A81F48', acik: '#FFB0A8', iris: '#2F8A50', w: 44, h: 68, L: 42, bas: [5, -58], kol: [14, 14, 13], kolL: 100, bacak: [20, 17, 14], ayak: 1.08, deri: 'yiyecek_kabukac',
  ayakCiz: (p, r, y) => D.ayakCiz('yiyecek_kabukac', p, r, y, 1) + `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(r)}) scale(${y},1)">${yuzey(pz([[-24, 10], [8, 12], [40, 9], [43, 15], [34, 19], [-18, 19], [-27, 16]]), 'yiyecek_sari', 's')}${yuzey(uzuv([4, 12], [10, -10], [26, -8], [5, 6, 5]), 'yiyecek_sari', 's')}</g>`,
  govde(G, B) { const d = G([[-20, -80], [20, -80], [38, -62], [47, -30], [42, 2], [24, 14], [-22, 14], [-42, 2], [-47, -30], [-38, -62]]);
    const s = [-34, -12, 11, 33].map(x => cizgi([-84, -50, -16, 18].map((y, j) => B([x + [-2, 4, -3, 2][j], y])), 9, '#12524E', .55)).join('');
    return yuzey(d, 'yiyecek_kabuk', 'm') + ic(d, s + leke(G([[-50, -90], [50, -90], [40, -52], [0, -44], [-40, -52]]), '#0C3B42', .5, 'y7')) + (() => { const c = G([[-68, -26], [-56, -32], [-40, -24], [0, -17], [42, -24], [60, -32], [72, -26], [73, -8], [56, 7], [2, 14], [-52, 7], [-70, -8]]);
      return yuzey(c, 'yiyecek_beyaz', 'm') + ic(c, [-58, -20, 22, 60].map(x => `<path d="${G([[x - 10, -40], [x + 9, -40], [x + 10, 20], [x - 11, 20]])}" fill="#FFB52E" opacity=".95"/>`).join('') + leke(G([[-74, 0], [0, 8], [76, 0], [70, 16], [0, 24], [-70, 16]]), '#B2553A', .45)); })(); },
  arka: G => yuzey(G([[-64, -26], [-40, -38], [0, -42], [42, -38], [68, -26], [40, -14], [0, -10], [-40, -14]]), 'yiyecek_sari', 's'),
  kafa(yz) { const c = yz === 'sikis' ? 6 : 0;
    const semsiye = `<g transform="translate(-44,-62) rotate(-34)">${cizgi([[0, 22], [0, -46]], 4.5, '#E7B777')}${yuzey(pz([[0, -62], [22, -52], [38, -30], [24, -33], [12, -28], [0, -33], [-12, -28], [-24, -33], [-38, -30], [-22, -52]]), 'yiyecek_sari', 's')}${cizgi([[0, -58], [-8, -44], [-12, -30]], 2.4, '#E0832A', .7)}${cizgi([[0, -58], [8, -44], [12, -30]], 2.4, '#E0832A', .7)}</g>`;
    const kb = pz([[-103 - c, 22], [-92, 10], [0, 30], [96, 8], [108 + c, 20], [94, 48], [54, 70], [4, 78], [-48, 70], [-90, 48]]), ac = pz([[-99 - c, 24], [-88, 6], [0, 20], [94, 4], [104 + c, 21], [86, 40], [48, 58], [4, 64], [-42, 58], [-82, 40]]);
    const et = pz([[4, -118], [16, -112], [34, -80], [58, -38], [82, 2], [97 + c, 24], [82, 36], [46, 48], [4, 53], [-40, 48], [-78, 36], [-92 - c, 24], [-78, 2], [-50, -40], [-26, -82], [-8, -112]]);
    let s = semsiye + yuzey(kb, 'yiyecek_kabuk', 'm') + ic(kb, [-74, -42, -8, 26, 60, 88].map(x => cizgi([[x, 30], [x * .96 + 3, 58], [x * .9, 84]], 8, '#12524E', .6)).join(''));
    s += yuzey(ac, 'yiyecek_kabukac', 's') + yuzey(et, 'yiyecek_karpuz', 'l') + ic(et, leke(pz([[-100, 36], [0, 56], [100, 36], [100, 60], [0, 74], [-100, 60]]), '#FFE9D8', .75, 'y3') + allik(-44, 28, 22, 15) + allik(74, 26, 15, 13));
    s += [[3, -88, 0], [-14, -62, 14], [22, -60, -14], [4, -44, 0], [-62, 14, 24], [-28, 40, 10], [48, 40, -14]].map(t => tane(t[0], t[1], t[2], 1.35, '#4A1F33', '#B8707F')).join('');
    return s + gozler(this, yz, { sol: [-24, 4], sag: [38, 3], a: 13.5, b: 17, kas: '#8E1F42' }) + agiz(9, yz === 'sikis' ? 33 : 31, .8, yz) + ter(yz, [[-68, -28, .95, -18], [66, -48, .85, 18]]); } });

/* ================= 3. DÜRÜM USTA ================= */
const durumCiz = (k, B, yz, kare) => { const e = bukum(B, kare, -70), G = e.G, f = e.f; let s = '';
  const c = yz === 'sikis' ? 4 : 0;
  // dolgu
  s += yuzey(G([[-44, -164], [-62, -184], [-52, -192], [-54, -210], [-38, -206], [-30, -222], [-18, -208], [-6, -212], [0, -190], [-6, -160]]), 'yiyecek_marul', 's');
  s += yuzey(G([[14, -160], [12, -194], [24, -196], [30, -212], [40, -200], [54, -204], [54, -188], [66, -178], [50, -160]]), 'yiyecek_marul', 's');
  { const q = f([10, -186]); s += yuzey(el(q[0], q[1], 25, 24), 'yiyecek_domates', 's') + `<path d="${el(q[0] + 1, q[1] - 1, 16, 15)}" fill="#FFA58A" opacity=".8"/>` + [[-7, -5, -40], [7, -6, 40], [0, -11, 0]].map(t => tane(q[0] + t[0], q[1] + t[1], t[2], .8, '#FFE3A0', '#fff')).join(''); }
  s += yuzey(G([[-38, -160], [-40, -180], [-28, -186], [-14, -180], [-10, -160]]), 'yiyecek_ahsap', 's') + yuzey(G([[28, -160], [28, -178], [40, -182], [48, -172], [48, -160]]), 'yiyecek_ahsap', 's');
  const lv = G([[-46, -170], [-20, -166], [4, -162], [30, -166], [52, -172], [60 + c, -150], [60 + c, -110], [54, -60], [44, 0], [20, 14], [-20, 14], [-44, 0], [-52, -60], [-57 - c, -110], [-56 - c, -150]]);
  s += yuzey(lv, 'yiyecek_lavas', 'l') + ic(lv, [[-40, -146, 9, 5], [44, -156, 8, 4], [-46, -84, 7, 5], [52, -92, 6, 6], [-10, -156, 6, 3], [22, -155, 5, 2.5]].map(t => { const q = f([t[0], t[1]]); return leke(el(q[0], q[1], t[2], t[3]), '#C27A44', .6); }).join('') + e.yer([4, -119], allik(-36, 22, 19, 14) + allik(45, 20, 14, 13)));
  // kâğıt
  const Z = []; for (let i = 0; i <= 10; i++) Z.push(f([-58 + i * 11.6, -72 + (i % 2 ? -10 : 1) + 6 * (1 - ((i - 5) / 5) ** 2)]));
  const kd = 'M' + Z.map(p => n1(p[0]) + ',' + n1(p[1])).join('L') + pz([[55, -40], [50, -8], [30, 18], [0, 22], [-30, 18], [-49, -8], [-55, -40]].map(f), false).replace('M', 'L') + 'Z';
  s += yuzey(kd, 'yiyecek_kagit', 'm') + ic(kd, [-70, -44, -18, 8, 34, 60].map(x => cizgi([f([x, 26]), f([x + 18, -30]), f([x + 40, -86])], 5, '#F2543C', .45)).join(''));
  // önlük
  s += cizgi([f([-52, -36]), f([0, -28]), f([52, -36])], 6, '#1A4A74') + yuzey(G([[-24, -56], [2, -53], [27, -56], [31, -38], [44, -28], [42, 6], [26, 21], [-22, 21], [-38, 6], [-41, -28], [-28, -38]]), 'yiyecek_onluk', 'm');
  s += yuzey(G([[-20, -20], [2, -17], [24, -20], [23, 0], [2, 7], [-19, 0]]), 'yiyecek_onluk', 's');
  return s + e.yer([4, -119], gozler(k, yz, { sol: [-22, -2], sag: [32, -3], a: 13, b: 16.5, kas: '#7A3E28' }) + agiz(6, yz === 'sikis' ? 25 : 24, .76, yz) + ter(yz, [[-62, -34, .95, -16], [68, -30, .85, 16]])); };
D.kayit({ id: 'durum', ad: 'Dürüm Usta', kat: 'yiyecek', renk: '#2C98A3', koyu: '#1A4A74', acik: '#A5E8E0', iris: '#2C7F8C', w: 50, h: 92, L: 44, bas: [0, -20], omuzY: .74, kol: [14, 14, 13], kolL: 74, bacak: [18, 16, 14], ayak: 1, deri: 'yiyecek_lavas',
  ayakCiz: (p, r, y) => D.ayakkabi('yiyecek_domates', 'yiyecek_beyaz', 'yiyecek_beyaz', p, r, y, .92),
  govde: (G, B, yz, k, kare) => durumCiz(k, B, yz, kare),
  kafa(yz, kare) { return kare[0] === 'p' ? durumCiz(this, portreB(122), yz, 'p0') : ''; } });

/* ================= 4. FISTIK — baklava ================= */
D.kayit({ id: 'baklava', ad: 'Fıstık', kat: 'yiyecek', renk: '#86B83C', koyu: '#44772F', acik: '#DDF29A', iris: '#5F8F2C', w: 42, h: 72, L: 50, bas: [5, -76], kol: [14, 13, 11], kolL: 104, bacak: [18, 14, 11], ayak: .95, deri: 'yiyecek_yufka', bacakM: 'yiyecek_visne',
  ayakCiz: (p, r, y) => D.ayakkabi('yiyecek_ahsap', 'yiyecek_beyaz', 'yiyecek_beyaz', p, r, y, .86),
  kolCiz: (A, E, C, y) => D.elCiz('yiyecek_yufka', 13, C, E, y) + yuzey(uzuv(A, E, C, [14, 13, 11], 0, .86, 2, true), 'yiyecek_beyaz', 'm'),
  govde(G, B) { const d = G([[-18, -88], [18, -88], [36, -68], [41, -34], [36, 2], [20, 13], [-18, 13], [-36, 2], [-41, -34], [-36, -68]]);
    return yuzey(d, 'yiyecek_beyaz', 'm') + yuzey(G([[-20, -86], [-12, -60], [4, -38], [6, 10], [-18, 17], [-38, 4], [-43, -34], [-37, -68]]), 'yiyecek_visne', 'm') + yuzey(G([[24, -84], [20, -60], [6, -38], [6, 10], [22, 17], [38, 4], [43, -34], [37, -68]]), 'yiyecek_visne', 'm')
      + [-24, -8].map(y => { const q = B([0, y]); return yuzey(el(q[0], q[1], 3.8, 3.8), 'yiyecek_sari', 's'); }).join('') + ic(d, leke(G([[-50, -100], [50, -100], [40, -70], [0, -60], [-40, -70]]), '#5A1838', .45, 'y7')); },
  kafa(yz) { const c = yz === 'sikis' ? 5 : 0;
    const alt = pz([[-112 - c, -8], [-107 - c, 22], [-60, 57], [-16, 86], [4, 92], [24, 86], [70, 55], [114 + c, 20], [118 + c, -10], [60, -30], [0, -34], [-60, -30]], true, .1);
    const ust = pz([[4, -88], [18, -82], [66, -48], [110 + c, -18], [116 + c, -8], [108 + c, 2], [66, 28], [20, 55], [4, 60], [-12, 55], [-58, 28], [-102 - c, 2], [-111 - c, -8], [-104 - c, -18], [-58, -50], [-10, -82]], true, .13);
    const kat = [8, 16, 24].map((o, i) => cizgi([[-112, 0 + o], [-58, 29 + o], [-12, 57 + o], [4, 62 + o], [20, 57 + o], [66, 29 + o], [116, 0 + o]], 3, i === 1 ? '#7FA43A' : '#B0602A', .85)).join('');
    let s = yuzey(alt, 'yiyecek_yufka', 's') + ic(alt, kat) + yuzey(ust, 'yiyecek_baklava', 'l');
    // şerbet parlaması
    s += ic(ust, leke(el(14, 14, 60, 30), '#FFD878', .55, 'y7') + cizgi([[-92, -14], [-56, -40], [-34, -55]], 7, '#FFFBE4', .85) + cizgi([[-24, -62], [-20, -65]], 7, '#FFFBE4', .85) + allik(-54, 20, 22, 14) + allik(74, 16, 17, 13));
    s += yuzey(pz([[72, 22], [86, 14], [98, 8], [98, 26], [94, 38], [87, 40], [82, 32], [76, 32]]), 'yiyecek_baklava', 's');
    // fıstık yığını
    s += yuzey(pz([[-34, -58], [-24, -74], [-14, -76], [-8, -92], [4, -96], [14, -90], [22, -78], [36, -72], [42, -58], [28, -50], [14, -44], [2, -48], [-12, -44], [-24, -50]]), 'yiyecek_fistik', 's');
    s += [[-18, -62, 30], [-4, -78, -30], [10, -66, 60], [24, -62, -20], [4, -56, 10], [10, -84, 20], [-58, -30, 40], [68, -34, -40], [50, -46, 20], [90, -14, 70]].map(t => tane(t[0], t[1], t[2], 1.25, '#5F9632', '#D6F08C')).join('');
    const pap = `<g transform="translate(5,95)">${yuzey(pz([[2, 0], [-14, -12], [-32, -17], [-37, 0], [-32, 17], [-14, 12]]), 'yiyecek_fistik', 's')}${yuzey(pz([[-2, 0], [14, -12], [32, -17], [37, 0], [32, 17], [14, 12]]), 'yiyecek_fistik', 's')}${yuzey(pz([[-8, -8], [0, -10], [8, -8], [10, 0], [8, 8], [0, 10], [-8, 8], [-10, 0]]), 'yiyecek_fistik', 's')}</g>`;
    return `<g transform="scale(.92,.97)">${s}</g>${pap}` + gozler(this, yz, { sol: [-26, 0], sag: [40, -1], a: 13.5, b: 17, kas: '#8A3F1C' }) + agiz(9, yz === 'sikis' ? 31 : 29, .82, yz) + ter(yz, [[-82, -46, 1, -18], [92, -48, .85, 18]]); } });

/* ================= 5. DEMLİ — çay ================= */
const cayCiz = (k, B, yz, kare) => { const e = bukum(B, kare, -74), G = e.G, f = e.f, i = +kare[1]; let s = '';
  // buhar
  const g = yz === 'kizgin' || yz === 'gergin' ? 1.35 : 1, sl = Math.sin(i * 1.05) * 7;
  s += '<g data-p="buhar">' + [[-22, 30, 1], [8, 48, -1], [34, 32, 1]].map(t => { const A = f([t[0], -168]), y = t[1] * g; return `<path d="${uzuv(A, [A[0] + (14 + sl) * t[2], A[1] - y * .5], [A[0] - (4 + sl) * t[2], A[1] - y], [5 * g, 8 * g, 3])}" fill="#fff" opacity=".8"/>`; }).join('') + '</g>';
  // kaşık
  s += yuzey(uzuv(f([34, -130]), f([48, -170]), f([62, -200]), [4, 3.5, 5]), 'yiyecek_metal', 's') + (() => { const q = f([64, -206]); return yuzey(el(q[0], q[1], 8, 11, 24), 'yiyecek_metal', 's'); })();
  // tabak
  s += yuzey(G([[-86, -4], [-60, -16], [0, -21], [60, -16], [88, -4], [70, 12], [34, 22], [0, 24], [-34, 22], [-68, 12]]), 'yiyecek_beyaz', 'm') + `<path d="${G([[-58, -5], [0, -14], [60, -5], [40, 7], [0, 11], [-40, 7]])}" fill="#D9A9A8" opacity=".55"/>`;
  for (let j = -4; j <= 4; j++) { const q = f([j * 17, 17 - Math.abs(j) ** 1.75 * 1.5]); s += `<path d="${el(q[0], q[1], 5, 3.4, aci(B) - j * 6)}" fill="#E8473F"/>`; }
  // bardak
  const c = yz === 'sikis' ? 3 : 0, cam = G([[-60, -174], [-30, -168], [2, -166], [34, -168], [64, -174], [66 + c, -160], [61 + c, -128], [48, -96], [42, -76], [50, -54], [56, -34], [48, -10], [30, 2], [0, 5], [-30, 2], [-48, -10], [-55, -34], [-48, -54], [-40, -76], [-46, -96], [-58 - c, -128], [-62 - c, -160]]);
  s += yuzey(cam, 'yiyecek_cam', 'm', 'opacity=".9"');
  const cay = G([[-56, -158], [-26, -153], [2, -152], [32, -153], [60, -158], [56 + c, -128], [43, -96], [37, -76], [44, -54], [50, -34], [42, -14], [26, -7], [0, -5], [-26, -7], [-42, -14], [-49, -34], [-43, -54], [-35, -76], [-41, -96], [-53 - c, -128]]);
  s += yuzey(cay, 'yiyecek_cay', 'l') + ic(cay, leke(G([[-58, -162], [0, -154], [62, -162], [60, -148], [0, -143], [-58, -148]]), '#FFC873', .8) + e.yer([4, -114], leke(el(5, 14, 34, 24), '#FFA552', .6, 'y7') + allik(-34, 18, 17, 12) + allik(41, 16, 13, 11)));
  s += ic(cam, cizgi([f([-50, -158]), f([-46, -126]), f([-34, -96]), f([-29, -80])], 6, '#fff', .75) + cizgi([f([-38, -56]), f([-43, -36]), f([-38, -20])], 6, '#fff', .7) + cizgi([f([-64, -172]), f([-30, -165]), f([2, -163]), f([34, -165]), f([68, -172])], 4, '#E9B44C', .95));
  return s + e.yer([4, -114], gozler(k, yz, { sol: [-20, -4], sag: [31, -5], a: 12.5, b: 16, kas: '#6E1C1C' }) + agiz(6, yz === 'sikis' ? 20 : 19, .7, yz) + ter(yz, [[-70, -20, .95, -16], [74, -14, .85, 16]])); };
D.kayit({ id: 'cay', ad: 'Demli', kat: 'yiyecek', renk: '#D9502B', koyu: '#8A2220', acik: '#FFBE7A', iris: '#B2401C', w: 48, h: 92, L: 50, bas: [0, -24], omuzY: .8, kalcaX: .42, kol: [11, 11, 11], kolL: 72, bacak: [14, 13, 12], ayak: 1, deri: 'yiyecek_cayuz',
  ayakCiz: (p, r, y) => D.ayakkabi('yiyecek_beyaz', 'yiyecek_kirmizi', 'yiyecek_kirmizi', p, r, y, .9),
  govde: (G, B, yz, k, kare) => cayCiz(k, B, yz, kare),
  kafa(yz, kare) { return kare[0] === 'p' ? cayCiz(this, portreB(124), yz, 'p0') : ''; } });

/* ================= 6. KÜLAH — dondurma ================= */
D.kayit({ id: 'dondurma', ad: 'Külah', kat: 'yiyecek', renk: '#A07FE0', koyu: '#5E3FA3', acik: '#E3CEFF', iris: '#7A4FC4', w: 44, h: 76, L: 38, bas: [4, -32], omuzY: .7, kalcaX: .3, kol: [12, 12, 12], kolL: 92, bacak: [14, 13, 12], ayak: 1, deri: 'yiyecek_lila',
  ayakCiz: (p, r, y) => D.ayakkabi('yiyecek_cilek', 'yiyecek_beyaz', 'yiyecek_beyaz', p, r, y, .92),
  govde(G, B) { const d = G([[-54, -94], [0, -98], [54, -94], [55, -80], [44, -48], [30, -10], [18, 14], [0, 21], [-18, 14], [-30, -10], [-44, -48], [-55, -80]]); let s = '';
    for (let i = -5; i <= 5; i++) { const a = [[i * 22 - 34, -118], [i * 22 + 26, 30]], b = [[i * 22 + 34, -118], [i * 22 - 26, 30]]; for (const q of [a, b]) { s += cizgi(q.map(B), 3.6, '#A65A2A', .5) + cizgi(q.map(p => B([p[0] + 2.6, p[1] + 1])), 2, '#FFE9B6', .6); } }
    return yuzey(d, 'yiyecek_kulah', 'l') + ic(d, s + leke(G([[-70, -104], [70, -104], [56, -56], [0, -44], [-56, -56]]), '#7A3560', .45, 'y7')); },
  kafa(yz, kare) { return `<g transform="scale(.85)">${this.top(yz, kare)}</g>`; },
  top(yz, kare) { const c = yz === 'sikis' ? 6 : 0, y = kare[0] === 'o' ? 5 : 0;
    let s = yuzey(uzuv([34, -96], [48, -130], [60, -160], [8, 8, 8]), 'yiyecek_kulah', 's') + cizgi([[36, -110], [50, -104]], 2.6, '#A65A2A', .6) + cizgi([[42, -126], [56, -120]], 2.6, '#A65A2A', .6) + cizgi([[48, -142], [62, -136]], 2.6, '#A65A2A', .6);
    const u = pz([[-8 - y, -146], [26 - y, -136], [48, -110], [52, -80], [44, -58], [-52, -54], [-62, -80], [-54, -114], [-36 - y, -138]]);
    s += yuzey(u, 'yiyecek_cilek', 'l');
    s += yuzey(pz([[-6, -66], [40, -62], [70, -38], [82, -4], [80 + c, 30], [84 + c, 48], [66, 58], [50, 50], [38, 66], [20, 72], [6, 58], [-10, 60], [-24, 74], [-42, 66], [-50, 52], [-70, 58], [-86 - c, 46], [-82 - c, 26], [-82, -6], [-68, -40], [-40, -60]]), 'yiyecek_lila', 'l');
    s += yuzey(pz([[-66, -66], [-44, -74], [0, -72], [44, -74], [60, -62], [54, -48], [40, -50], [28, -40], [14, -50], [-4, -50], [-18, -38], [-32, -48], [-50, -46], [-64, -52]]), 'yiyecek_cilek', 's');
    s += [[-38, -104, 30, '#FFCB3E'], [-14, -122, -40, '#36A9B5'], [14, -112, 60, '#FFF6E6'], [-22, -90, 80, '#FFF6E6'], [26, -90, -20, '#FFCB3E'], [2, -98, 10, '#8D62D6'], [-44, -80, -30, '#36A9B5']].map(t => `<rect x="-6" y="-2.200" width="12" height="4.400" rx="2.200" fill="${t[3]}" transform="translate(${t[0]},${t[1]}) rotate(${t[2]})"/>`).join('');
    s += cizgi([[-14 - y, -158], [-8 - y, -172], [6 - y, -180]], 3.6, '#4B8A3C') + yuzey(el(-14 - y, -150, 14, 13), 'yiyecek_kirmizi', 's') + `<ellipse cx="${-19 - y}" cy="-155" rx="3.500" ry="2.600" fill="#fff" opacity=".85"/>`;
    s += allik(-46, 28, 22, 15) + allik(66, 26, 15, 13);
    return s + gozler(this, yz, { sol: [-20, 2], sag: [44, 1], a: 14, b: 18, kas: '#59389C' }) + agiz(14, 35, .84, yz) + ter(yz, [[-82, -52, 1, -16], [84, -48, .85, 16]]); } });
})();
