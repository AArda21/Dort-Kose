/* Yıldız: KURTA — Sibirya kurdu (husky). karakter.js ve rig.js'ten sonra yüklenir. */
(function () {
'use strict';
const D = Dost, { pz, el, uzuv, yuzey, cizgi, damla, allik } = D.yardim, R = Math.PI / 180, n1 = v => Math.round(v * 10) / 10, KOYU = '#2B2340';
let say = 0;
D.yeniMalzeme({
  kurta_sirt: ['#565E74', '#262B3E', '#929CB4', '#C4CDDF'], kurta_koyu: ['#3A4054', '#191C2B', '#6F7890', '#9FA9BF'], kurta_gumus: ['#B9C3D6', '#717D9A', '#E9EFF8', '#FFFFFF'],
  kurta_krem: ['#FBFCFF', '#B4BFDA', '#FFFFFF', '#FFFFFF'], kurta_kulak: ['#F6C9CA', '#BC7F96', '#FFEDE8', '#FFFFFF'], kurta_kosum: ['#E5404B', '#8C1B40', '#FF9088', '#FFC6BA'], kurta_deri: ['#A5643C', '#56291F', '#DDA16A', '#F6CF9E'],
  kurta_ay: ['#BDE6F4', '#5A8AC6', '#F4FEFF', '#FFFFFF'], kurta_bant: ['#F6DDB2', '#B98563', '#FFF3D8', '#FFFFFF'], kurta_burun: ['#2B2B38', '#0F0F1A', '#7F8298', '#B6BACB'],
});
/* ---- tüy konturu: saat yönünde [x,y,tutam?]; tutam>0 akış yönünde, <0 ters yönde savrulan yumuşak uçlu bukle ---- */
function tuy(P, B) { if (B) P = P.map(p => [...B(p), p[2]]); const n = P.length, g = i => P[(i + n) % n], s = v => `${n1(v[0])},${n1(v[1])}`, k = 1 / 6; let d = `M${s(P[0])}`;
  for (let i = 0; i < n; i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2), m = b[2] || 0;
    if (!m) { const c1 = a[2] ? [b[0] + (c[0] - b[0]) * .3, b[1] + (c[1] - b[1]) * .3] : [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k], c2 = c[2] ? [c[0] - (c[0] - b[0]) * .3, c[1] - (c[1] - b[1]) * .3] : [c[0] - (e[0] - b[0]) * k, c[1] - (e[1] - b[1]) * k]; d += `C${s(c1)} ${s(c2)} ${s(c)}`; continue; }
    const L = Math.abs(m), l = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, u0 = [(c[0] - b[0]) / l, (c[1] - b[1]) / l], N = [u0[1], -u0[0]], ters = m < 0, u = ters ? [-u0[0], -u0[1]] : u0, S = ters ? c : b, E = ters ? b : c;
    const q = (o, x, y) => [o[0] + u[0] * x + N[0] * y, o[1] + u[1] * x + N[1] * y], T = q(E, L * .55, L * .5), c1 = q(S, l * .3, L * .42), c2 = q(T, -l * .42 - L * .2, L * .1), t1 = [T[0] + (c2[0] - T[0]) * .24, T[1] + (c2[1] - T[1]) * .24], dn = q(E, L * .16, L * .2), t2 = [T[0] + (dn[0] - T[0]) * .36, T[1] + (dn[1] - T[1]) * .36];
    d += ters ? `Q${s(dn)} ${s(t2)}Q${s(T)} ${s(t1)}C${s(c2)} ${s(c1)} ${s(c)}` : `C${s(c1)} ${s(c2)} ${s(t1)}Q${s(T)} ${s(t2)}Q${s(dn)} ${s(c)}`; }
  return d + 'Z'; }
const kirp = (d, ic) => { const i = 'krt' + (++say); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${ic}</g>`; };
const boya = (d, r, o = 1) => `<path d="${d}" fill="${r}" opacity="${o}"/>`;
const yumusak = (d, r, o = 1, f = 'y3') => `<path d="${d}" fill="${r}" opacity="${o}" filter="url(#${f})"/>`;
const tel = (L, r, w = 2.6, o = .4) => L.map(P => cizgi(P, w, r, o)).join('');
const sal = (q, g = 1, f = 0) => { const c = q[0], i = +q[1] || 0, d = n => Math.sin(i / n * Math.PI * 2 + f) * g; return c === 'b' || c === 'r' ? d(6) : c === 'k' || c === 'n' ? d(4) : c === 't' ? [-.2, .4, 1, 1.1][i] * g : c === 's' ? [0, -.6, .6][i] * g : 'cjdu'.includes(c) ? (i ? -.6 : .6) * g : c === 'a' || c === 'o' ? [0, .5, 1][i] * g : 0; };
const yol = (P, W) => { const n = P.length - 1, g = i => P[Math.max(0, Math.min(n, i))], at = t => { const u = Math.min(Math.max(t, 0) * n, n - 1e-4), i = Math.floor(u), f = u - i, c = j => { const [a, b, q, e] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * b + (q - a) * f + (2 * a - 5 * b + 4 * q - e) * f * f + (3 * b - a - 3 * q + e) * f * f * f); }, s = f * f * (3 - 2 * f); return [c(0), c(1), W[i] + (W[i + 1] - W[i]) * s]; };
  return t => { const p = at(t), a = at(t - .01), b = at(Math.min(1, t + .01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [...p, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; }; };
const kenar = (y, t, s) => { const [x, z, w, a, b] = y(t); return [x + b * w * s, z - a * w * s]; };   // s: -1..1 enine konum
/* dolgun kuyruk konturu */
const tuyKuyruk = (y, dis, ic, m) => tuy([...dis.map((t, i) => [...kenar(y, t, 1), i > 0 ? m[Math.min(i, m.length - 1)] : 0]), [...kenar(y, .985, .25), 0], [...kenar(y, .985, -.25), 0], ...ic.map((t, i) => [...kenar(y, t, -1), i < ic.length - 1 ? -m[Math.min(ic.length - 1 - i, m.length - 1)] * 1.05 : 0])]);

/* ---- göz: buz mavisi iris, badem kapak, göz sürmesi ---- */
function goz(x, y, a, b, yon, o = {}) { const kp = o.kapak || 0, eg = (o.egim || 0) * yon, [dx, dy] = o.bak || [1.6, 0], ust = y - b + 2 * b * kp, i = 'krg' + (++say), sol = ust - eg * a, sag = ust + eg * a;
  return `<g><clipPath id="${i}"><path d="M${n1(x - a * 2)},${n1(ust - eg * a * 2)} Q${x},${n1(ust - (kp ? b * .3 : b * .6))} ${n1(x + a * 2)},${n1(ust + eg * a * 2)} V${y + b * 2} H${x - a * 2}Z"/></clipPath><g clip-path="url(#${i})"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${KOYU}"/><ellipse cx="${x + dx * .6}" cy="${n1(y + b * .1 + dy)}" rx="${n1(a * .87)}" ry="${n1(b * .88)}" fill="#3A8FD8"/><ellipse cx="${x + dx * .6}" cy="${n1(y + b * .3 + dy)}" rx="${n1(a * .76)}" ry="${n1(b * .62)}" fill="#82DAFC"/><ellipse cx="${x + dx * .6}" cy="${n1(y + b * .62 + dy)}" rx="${n1(a * .5)}" ry="${n1(b * .25)}" fill="#EDFCFF" opacity=".85"/><ellipse cx="${x + dx}" cy="${n1(y + dy)}" rx="${n1(a * .42)}" ry="${n1(b * .46)}" fill="${KOYU}"/></g>
  <ellipse cx="${n1(x - a * .3 + dx)}" cy="${n1(y - b * .32 + dy + kp * b * .75)}" rx="${n1(a * .31)}" ry="${n1(b * .26 * (1 - kp * .4))}" fill="#fff"/><circle cx="${n1(x + a * .42 + dx)}" cy="${n1(y + b * .36)}" r="${n1(a * .15)}" fill="#fff" opacity=".9"/>
  ${cizgi([[x - a * 1.02, sol + (kp ? 1 : b * .72)], [x - a * .55, (sol + ust) / 2 - b * (kp ? .06 : -.12)], [x, ust - b * .06], [x + a * .55, (sag + ust) / 2 - b * (kp ? .06 : -.12)], [x + a * 1.02, sag + (kp ? 1 : b * .72)]], a * .26, KOYU)}
  ${kp ? '' : cizgi(yon > 0 ? [[x - a * .92, sol + b * .5], [x - a * 1.18, sol + b * .42], [x - a * 1.36, sol + b * .24]] : [[x + a * .9, sag + b * .5], [x + a * 1.14, sag + b * .42], [x + a * 1.3, sag + b * .24]], a * .22, KOYU)}</g>`; }
const G1 = [-17, -5], G2 = [55, -8], GA = 13.5, GB = 16.5;
const kas = (x, y, u, eg, kav, w) => `<path d="${pz([[x - u, y - eg - w * .2], [x - u * .3, y - kav - eg * .35 - w * .55], [x + u * .4, y - kav * .9 + eg * .4 - w * .5], [x + u, y + eg], [x + u * .35, y - kav * .5 + eg * .35 + w * .5], [x - u * .4, y - kav * .5 - eg * .35 + w * .5]])}" fill="#2F3447"/>`;
function gozler(yz) { const [x1, y1] = G1, [x2, y2] = G2, a = GA, b = GB, f = .88, ky = b + 11;
  const cift = (o, k1, bu = 1) => goz(x1, y1, a * bu, b * bu, 1, o) + goz(x2, y2, a * f * bu, b * bu, -1, o) + kas(x1 + 1, y1 - ky + k1[0], 13, k1[1], k1[2], 6.5) + kas(x2 - 1, y2 - ky + k1[0], 11.5, -k1[1], k1[2], 6.5);
  if (yz === 'sikis') return cift({ bak: [2.4, -2] }, [-1, -6, 2], 1.06);
  if (yz === 'uzgun') return cift({ kapak: .34, egim: -.32, bak: [-1, 3.4] }, [2, -6.5, 1]);
  if (yz === 'uyku') { const g = (x, y, q) => cizgi([[x - a * q, y + 1], [x - a * .5 * q, y + 7], [x, y + 9], [x + a * .5 * q, y + 7], [x + a * q, y + 1]], 5.2, KOYU); return g(x1, y1, 1) + g(x2, y2, f) + kas(x1 + 1, y1 - ky + 4, 12.5, -6, 1, 6.5) + kas(x2 - 1, y2 - ky + 4, 11, 6, 1, 6.5); }
  if (yz === 'agla') return cift({ kapak: .13, egim: -.34, bak: [0, 2.4] }, [0, -7.5, 1], 1.05);
  if (yz === 'kizgin') return cift({ kapak: .22, egim: .42, bak: [2.6, 0] }, [7, 6, -1], 1.04);
  if (yz === 'gergin') { const s = 12, g = (x, y, q) => cizgi([[x - s * q, y - s * .8], [x + s * .65 * q, y + 1], [x - s * q, y + s * .75]], 5.6, KOYU); return g(x1, y1, 1) + g(x2, y2, -.92) + kas(x1 + 1, y1 - ky + 8, 13, 5.5, -1, 6.5) + kas(x2 - 1, y2 - ky + 8, 11.5, -5.5, -1, 6.5); }
  if (yz === 'mutlu') { const g = (x, y, q, d) => cizgi([[x - a * 1.05 * q, y + 5], [x - a * .55 * q, y - 4], [x, y - 7], [x + a * .55 * q, y - 4], [x + a * 1.05 * q, y + 5]], 5.6, KOYU) + cizgi([[x - a * 1.05 * q * d, y + 5], [x - a * 1.45 * q * d, y + 3]], 3.4, KOYU); return g(x1, y1, 1, 1) + g(x2, y2, f, -1) + kas(x1, y1 - ky - 1, 12, 1, 4, 6.5) + kas(x2, y2 - ky - 1, 10.5, -1, 4, 6.5); }
  return cift({ kapak: .13, egim: .2, bak: [2, 0] }, [3, 2.5, 2]); }

/* ---- kulaklar: dik, birbirine yakın, ifadeye göre döner; solun dışında küçük çentik ---- */
function kulaklar(yz) { const [a1, a2, u] = { mutlu: [-7, 8, 1], kizgin: [-17, 13, .96], gergin: [-30, 26, .9], agla: [-46, 42, .9], uzgun: [-50, 44, .9], uyku: [-40, 36, .9], sikis: [-13, 20, .96] }[yz] || [0, 0, 1];
  const sol = tuy([[-64, -20], [-70, -46], [-71, -60], [-63, -64], [-69, -70], [-65, -90], [-57, -105], [-47, -105], [-29, -88], [-10, -66, 5], [4, -44], [-26, -24]]), sag = tuy([[16, -48], [27, -72], [47, -95], [62, -106], [71, -103], [77, -84], [78, -56, 5], [74, -20], [44, -24]]);
  const k = (d, ic, tutam, a, c, x) => `<g transform="translate(${c[0]},${c[1]}) rotate(${a}) scale(1,${u}) translate(${-c[0]},${-c[1]})">${yuzey(d, 'kurta_koyu', 'm')}${yuzey(ic, 'kurta_kulak', 's')}${kirp(ic, yumusak(x, '#8C5A78', .35, 'y7'))}${yuzey(tutam, 'kurta_krem', 's')}</g>`;
  return `<g data-p="kulaklar">${k(sol, pz([[-54, -34], [-59, -62], [-55, -88], [-50, -91], [-33, -76], [-13, -52], [-28, -30]]), pz([[-62, -22], [-59, -50], [-55, -70], [-49, -56], [-45, -67], [-39, -53], [-31, -62], [-26, -48], [-14, -54], [-10, -28]], true, .13), a1, [-34, -40], el(-38, -38, 24, 18))}${k(sag, pz([[28, -46], [40, -70], [60, -92], [66, -88], [68, -60], [62, -30], [40, -30]]), pz([[22, -32], [30, -58], [38, -52], [44, -68], [50, -54], [57, -68], [60, -48], [69, -56], [69, -24], [42, -24]], true, .13), a2, [48, -40], el(52, -42, 20, 16))}</g>`; }

/* ---- ağız: burun ucunun altında, köpek dişli ---- */
function agiz(yz, ulu) { const x = 47, y = 44, id = 'kra' + (++say), ac = (d, ic) => `<clipPath id="${id}"><path d="${d}"/></clipPath>${boya(d, 'url(#agiz)')}<g clip-path="url(#${id})">${ic}</g>`, dis = L => L.map(([a, b, h]) => boya(`M${a - 4},${b - 3} Q${a - 2.5},${b + h * .6} ${a},${b + h} Q${a + 2.5},${b + h * .6} ${a + 4},${b - 3}Z`, '#fff')).join(''), dil = (a, b, r, s) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${s}" fill="#FF8A92"/>`;
  if (ulu) return `<g>${yuzey(pz([[34, 38], [62, 36], [70, 52], [62, 74], [48, 80], [34, 72], [28, 54]]), 'kurta_krem', 's')}${ac(pz([[41, 43], [50, 39], [59, 42], [63, 54], [58, 67], [49, 71], [40, 66], [36, 54]]), dil(49, 68, 11, 8))}</g>`;
  if (yz === 'mutlu') return ac(pz([[18, 40], [32, 46], [47, 42], [62, 46], [74, 37], [70, 56], [54, 68], [36, 66], [23, 54]]), dil(48, 66, 14, 10) + dis([[31, 45, 8], [63, 45, 8]]));
  if (yz === 'kizgin') return ac(pz([[22, 50], [32, 44], [47, 42], [62, 43], [71, 47], [70, 58], [58, 66], [38, 67], [24, 60]]), dil(48, 67, 13, 7) + boya('M18,38H76V47Q48,51 18,49Z', '#fff') + dis([[31, 48, 10], [63, 47, 10]]));
  if (yz === 'gergin') { const d = pz([[22, 46], [47, 43], [71, 44], [72, 56], [60, 62], [34, 63], [22, 57]]); return `<path d="${d}" fill="#5A2440" stroke="#5A2440" stroke-width="3.500"/>` + kirp(d, boya('M10,34H84V74H10Z', '#FFFDF6') + cizgi([[18, 54], [47, 53], [76, 52]], 2.2, '#B98C9C') + tel([[[31, 40], [31, 66]], [[40, 40], [40, 66]], [[49, 40], [49, 66]], [[58, 40], [58, 66]], [[66, 40], [66, 66]]], '#D9BCC4', 1.8, 1)); }
  if (yz === 'agla') return yuzey(pz([[24, 44], [70, 42], [76, 60], [66, 78], [48, 84], [30, 78], [20, 60]]), 'kurta_krem', 's') + ac(pz([[26, 58], [32, 46], [47, 41], [62, 45], [70, 58], [66, 71], [48, 77], [31, 72]]), dil(48, 74, 13, 9) + dis([[36, 45, 7], [59, 44, 7]]));
  if (yz === 'uzgun' || yz === 'uyku') return cizgi([[34, 52], [41, 46.5], [47, 45], [53, 46.5], [60, 52]], 3.6, KOYU);
  if (yz === 'sikis') return cizgi([[28, 51], [35, 46], [42, 51], [49, 46], [56, 51], [64, 46]], 3.8, '#5A2C4A');
  return cizgi([[49, 36], [48, 45]], 3, '#5A2C4A', .85) + cizgi([[20, 44], [30, 50], [42, 50], [48, 45], [55, 49], [65, 47], [73, 38]], 3.8, '#5A2C4A') + boya('M27,49 Q28.500,55 31,57 Q33.500,55 34,50Z', '#fff'); }

function kafa(yz, q) { q = q || 'p0'; const c = yz === 'sikis' ? 5 : 0, ulu = q === 'k1' || q === 'k2' || q === 'k3' || q[0] === 'w' || q === 'l1';
  let s = kulaklar(yz);
  const b = tuy([[6, -70], [40, -62], [64, -42], [78, -16, 8], [89 + c, 4, 14], [87 + c, 27, 14], [73 + c, 47, 9], [54, 62], [30, 66], [4, 67, -9], [-16, 66, -11], [-38, 63, -14], [-64, 54, -17], [-86 - c, 32, -17], [-95 - c, 6, -11], [-84, -18], [-66, -44], [-32, -64]]);
  s += yuzey(b, 'kurta_sirt', 'l');
  s += kirp(b, yumusak(pz([[-90, -30], [-40, -80], [50, -80], [90, -30], [84, 0], [60, -52], [22, -20], [-26, -52], [-50, -14], [-80, 0]]), '#2C3144', .55, 'y7'));
  /* geçiş (gri) ve bembeyaz yüz: göz üstü lekeler maskeye girer, ortada burna inen ince koyu çizgi */
  const MASKE = [[-78, 12], [-64, 4], [-50, 1], [-39, -7], [-41, -19], [-41, -36], [-28, -48], [-9, -46], [5, -33], [14, -12], [22, 6], [28, -12], [36, -34], [46, -47], [59, -48], [69, -38], [71, -20], [71, -8], [78, -2]];
  s += kirp(b, yumusak(pz([...MASKE.map(p => [p[0], p[1] - 3]), [100, 20], [80, 70], [-80, 74], [-100, 26]]), '#A9B4CA', 1));
  s += yuzey(tuy([...MASKE, [86 + c, 6, 10], [82 + c, 27, 10], [67 + c, 44, 8], [50, 60], [28, 63], [0, 63, -8], [-20, 62, -9], [-40, 59, -11], [-60, 51, -12], [-80 - c, 29, -12], [-86 - c, 10]]), 'kurta_krem', 'm');
  s += kirp(b, allik(-46, 28, 18, 12, .75) + allik(78, 22, 11, 11, .7));
  s += kirp(b, yumusak(pz([[-66, -40], [-40, -60], [-22, -65], [-36, -54], [-60, -30]]), '#98A3BB', .6));
  s += tel([[[2, -62], [5, -54], [10, -46]], [[20, -64], [20, -55], [21, -46]], [[38, -61], [36, -54], [32, -47]], [[-72, -22], [-64, -16], [-60, -6]], [[-58, -34], [-52, -28], [-49, -18]]], '#A3AEC6', 2.4, .45);
  /* burun kutusu */
  const m = pz([[6, 6], [18, -12], [34, -16], [52, -8], [72, 8], [87, 21], [92, 35], [83, 51], [58, 60], [28, 60], [8, 51], [-2, 36], [0, 20]]);
  s += kirp(b, yumusak(pz([[0, 10], [-2, 40], [18, 60], [60, 64], [80, 48], [70, 74], [14, 74], [-14, 48], [-10, 20]]), '#A3B0D0', .55));
  if (!ulu && (yz === 'mutlu' || yz === 'kizgin' || yz === 'gergin' || yz === 'agla')) s += yuzey(pz([[26, 46], [74, 44], [74, 60], [62, 72], [42, 73], [28, 63]]), 'kurta_krem', 's');
  s += yuzey(m, 'kurta_krem', 'm');
  const cz = pz([[10, -38], [21, -42], [33, -38], [30, -24], [32, -12], [40, 2], [52, 14], [44, 18], [30, 6], [20, -10], [15, -24]]);
  s += yumusak(pz([[15, -14], [31, -14], [42, 0], [54, 14], [44, 20], [28, 8]]), '#8E99B2', .6) + boya(cz, '#4A5166') + yumusak(pz([[4, -52], [40, -52], [32, -30], [22, -26], [12, -30]]), '#4A5166', 1) + kirp(cz, yumusak(pz([[24, -44], [30, -40], [29, -18], [42, 4], [50, 12], [44, 12], [30, 0], [24, -18]]), '#7F8AA3', .75) + yumusak(pz([[6, -30], [16, -28], [22, -10], [34, 8], [46, 20], [26, 14]]), '#23283A', .6));
  s += gozler(yz);
  s += `<g transform="translate(4,0)">${yuzey(pz([[36, 18], [46, 11], [62, 11], [74, 17], [74, 27], [62, 36], [54, 38], [42, 33], [35, 26]]), 'kurta_burun', 's')}<ellipse cx="50" cy="17" rx="7.500" ry="3" fill="#fff" opacity=".8" transform="rotate(-10 50 17)"/>${boya(el(43, 27, 2.6, 2, 30), '#120E24', .7)}${boya(el(66, 27, 2.6, 2, -30), '#120E24', .7)}</g>`;
  s += `<g transform="translate(4,0)">${agiz(yz, ulu)}</g>` + [[14, 36], [19, 42], [11, 43]].map(p => boya(el(...p, 1.5, 1.5), '#8A93AD', .7)).join('');
  if (yz === 'agla') s += [pz([[-26, 9], [-10, 11], [-12, 26], [-22, 42], [-34, 58], [-46, 60], [-44, 48], [-32, 32]]), pz([[58, 4], [68, 1], [82, 10], [94, 28], [99, 46], [90, 49], [84, 34], [74, 18]])].map(d => `<path d="${d}" fill="url(#damla)" opacity=".92"/>`).join('') + tel([[[-20, 14], [-25, 30], [-38, 50]], [[68, 8], [82, 20], [91, 38]]], '#fff', 2.6, .8) + damla(-58, 66, .8, 30) + damla(108, 58, .7, -30) + (q[0] === 'a' ? tel([[[84, 74], [90, 69], [96, 75], [102, 70]], [[80, 88], [87, 83], [94, 90], [101, 85], [107, 90]]], '#FFFFFF', 3.6, .95) : '');
  if (yz === 'sikis' || yz === 'gergin') s += damla(-92, -34, .95, -16) + damla(102, -36, .82, 16);
  const don = q[0] === 'l' ? [0, -17, 0, 0][+q[1]] : q[0] === 'w' ? [-6, -28, -34, -30][+q[1]] : ulu ? (q === 'k2' ? -19 : -13) : q[0] === 'a' ? [-20, -27, -23][+q[1]] : 0;
  return don ? `<g transform="rotate(${don} 0 30)">${s}</g>` : s; }

/* bandaj sargı çizgileri: uzuv boyunca çapraz */
const sargi = (A, E, C, w) => { const f = (t, k) => { const p = [0, 1].map(i => (1 - t) * (1 - t) * A[i] + 2 * t * (1 - t) * E[i] + t * t * C[i]), d = [0, 1].map(i => 2 * (1 - t) * (E[i] - A[i]) + 2 * t * (C[i] - E[i])), l = Math.hypot(...d) || 1; return [p[0] + d[1] / l * k, p[1] - d[0] / l * k]; }, g = w[2] + 1.5; return tel([[f(.67, g), f(.74, 0), f(.79, -g)], [f(.79, g), f(.76, 0), f(.7, -g)]], '#A8714F', 2.2, .55); };
const gecis = (A, E, C, w, u, t0) => kirp(u, yumusak(uzuv(A, E, C, w, t0, 1, 3), '#C6CFE0', 1, 'y7') + yumusak(uzuv(A, E, C, w, t0 + .16, 1, 3), '#FFFFFF', .95, 'y7') + yumusak(uzuv([A[0] - 9, A[1] - 9], [E[0] - w[1] * .1, E[1] + w[1] * 1.05], [C[0], C[1] + w[2] * 1.2], [3, 4, 4], .35, 1), '#B4BFDA', .55));
/* ---- kuyruk pozları: kökten dünya yönünde uzaklıklar ---- */
const KUY = { sakin: [[-46, 8], [-92, -10], [-114, -52], [-98, -94], [-62, -98], [-50, -74]], sikis: [[-44, 10], [-88, -4], [-108, -42], [-94, -80], [-62, -84], [-52, -64]], kizgin: [[-44, 0], [-90, -18], [-118, -58], [-114, -104], [-84, -124], [-62, -112]], gergin: [[-42, 6], [-84, 0], [-116, -28], [-118, -66], [-94, -84], [-76, -72]], mutlu: [[-46, 6], [-94, -16], [-116, -62], [-98, -106], [-60, -110], [-48, -84]], agla: [[-32, 10], [-64, 18], [-98, 16], [-126, 10], [-146, 4], [-158, -8]], otur: [[-44, 0], [-88, -16], [-110, -56], [-96, -98], [-62, -104], [-50, -82]], kos: [[-44, -6], [-92, -18], [-128, -48], [-132, -88], [-106, -106], [-86, -92]] };
const PATI = pz([[-17, -13], [-3, -17], [14, -14], [29, -11], [41, -4], [45, 5], [38, 14], [22, 16], [0, 16], [-17, 14], [-21, 2]]);
D.kayit({ id: 'kurta', ad: 'Batı', kat: 'hayvan', alt: 'Yıldızlar', renk: '#4AA9E0', koyu: '#1E5589', acik: '#BFE8FC', iris: '#82DAFC', kas: '#2F3447', w: 58, h: 90, L: 55, bas: [8, -40], kol: [21, 17, 14], kolL: 100, bacak: [27, 20, 15], ayak: 1.1, omuzY: .8, kalcaX: .34, deri: 'kurta_sirt', ayakM: 'kurta_krem',
  arka(G, B, yz, q) { const c = q[0], kk = c === 's' ? 'otur' : c === 'r' ? 'kos' : c === 'l' ? 'agla' : KUY[yz] ? yz : 'sakin', o = B([-20, -10]), s = sal(q, kk === 'agla' ? 3 : 9), P = [o, ...KUY[kk].map((p, i) => [o[0] + p[0] + (kk === 'kos' ? 0 : s * i * .16), o[1] + p[1] + (kk === 'kos' ? s * i * .2 : 0)])], y = yol(P, kk === 'agla' ? [11, 17, 22, 23, 20, 15, 5] : [13, 21, 27, 29, 25, 16, 4]);
    const d = tuyKuyruk(y, [0, .15, .3, .45, .6, .74, .86, .95], [.94, .8, .62, .44, .26, 0], [0, 7, 12, 14, 14, 13, 10, 7]);
    const ust = tuy([kenar(y, 0, .3), kenar(y, .14, .1), kenar(y, .3, .12), kenar(y, .46, .1), kenar(y, .62, 0), kenar(y, .78, -.35), kenar(y, .74, -2.2), kenar(y, .5, -1.7), kenar(y, .25, -1.7), kenar(y, 0, -1.6)].map((p, i) => [...p, i > 0 && i < 5 ? 8 : 0]));
    return `<g data-p="kuyruk">${yuzey(d, 'kurta_krem', 'l')}${kirp(d, yumusak(ust, '#A9B4CA', .9, 'y7') + yuzey(ust, 'kurta_sirt', 'm') + tel([[.2, .62], [.4, .66], [.6, .55]].map(([t, z]) => [kenar(y, t, z), kenar(y, t + .06, z + .06), kenar(y, t + .12, z - .06)]), '#A9B4CA', 2.6, .6))}</g>`
      + yuzey(tuy([[-10, -112], [30, -108], [58, -92, 8], [66, -70, 9], [54, -52], [-40, -50, -9], [-64, -58, -11], [-72, -82, -8], [-50, -104]], B), 'kurta_koyu', 'm'); },
  govde(G, B, yz, k) { const d = tuy([[-26, -96], [26, -96], [54, -82], [63, -62, 5], [54, -36], [42, -14], [45, 4], [28, 15], [-20, 15], [-42, 6], [-42, -14, -5], [-54, -36, -6], [-64, -62], [-54, -82]], B);
    const kr = tuy([[14, -84], [44, -66], [44, -42, 6], [38, -20, 6], [38, 2], [30, 18], [4, 20], [-22, 18], [-27, 0], [-24, -18, -6], [-24, -38, -7], [-22, -64]], B);
    const kos = kirp(d, yuzey(G([[-72, -30], [-30, -23], [8, -20], [46, -23], [74, -30], [74, -15], [46, -7], [8, -4], [-30, -7], [-72, -15]]), 'kurta_kosum', 's') + `<path d="${pz([[-58, -20], [-28, -15], [8, -12], [42, -15], [60, -20]].map(B), false)}" fill="none" stroke="#FFD9CC" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round" opacity=".9"/>`);
    return yuzey(d, 'kurta_sirt', 'l') + kirp(d, yumusak(G([[-58, -60], [-44, -58], [-34, -26], [-34, 4], [-52, 6]]), '#262B3E', .4)) + yuzey(kr, 'kurta_krem', 'm') + tel([[[2, -22], [6, -14], [13, -10]], [[24, -26], [22, -16], [17, -10]]].map(P => P.map(B)), '#B4BFDA', 2.4, .6) + kirp(d, `<ellipse cx="${n1(B([4, -62])[0])}" cy="${n1(B([4, -62])[1])}" rx="58" ry="26" fill="#262B3E" opacity=".4" filter="url(#y7)"/>`) + kos; },
  on(G, B, yz, q) { const s = sal(q, 2.5), y1 = tuy([[-30, -112], [40, -112], [72, -96, 14], [80, -70, 18], [66, -46, 16], [44, -30, 11], [14, -19, -13], [-20, -26, -18], [-53, -40, -20], [-80, -62, -17], [-76, -94]], B), y2 = tuy([[-20, -100], [42, -100], [54, -78, 10], [50, -58, 11], [36, -38, 9], [14, -20, -11], [-12, -36, -13], [-32, -56, -11], [-36, -80]], B);
    const y3 = tuy([[-28, -104], [44, -104], [62, -78, 10], [57, -54, 12], [41, -36, 9], [14, -20, -11], [-17, -32, -14], [-42, -50, -14], [-54, -78]], B);
    const K = t => { const u = 1 - t; return [0, 1].map(i => u * u * [-46, -78][i] + 2 * u * t * [12, -26 + s][i] + t * t * [56, -80][i]); }, ip = [], N = 11; for (let i = 0; i < N; i++) { const a = B(K((i + .1) / N)), c = B(K((i + 1.1) / N)), an = Math.atan2(c[1] - a[1], c[0] - a[0]) / R; ip.push(yuzey(el((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 7, 4.2, an + (i % 2 ? 24 : -24)), 'kurta_deri', 's')); }
    const m = B([10, -40 + s]), g = Math.atan2(B([1, 0])[1] - B([0, 0])[1], B([1, 0])[0] - B([0, 0])[0]) / R * .5;
    return `<g data-p="yele">${yuzey(y1, 'kurta_sirt', 'm')}${tel([[[-66, -78], [-62, -66], [-54, -57]], [[70, -80], [69, -70], [63, -60]]].map(P => P.map(B)), '#B9C3D6', 3, .45)}${yuzey(y3, 'kurta_gumus', 's')}${yuzey(y2, 'kurta_krem', 'm')}${tel([[[-6, -58], [-1, -48], [6, -43]], [[32, -64], [30, -54], [24, -47]]].map(P => P.map(B)), '#B4BFDA', 2.4, .6)}${kirp(y1, `<ellipse cx="${n1(B([8, -94])[0])}" cy="${n1(B([8, -94])[1])}" rx="62" ry="20" fill="#262B3E" opacity=".55" filter="url(#y7)"/>`)}</g>
<g data-p="kolye">${ip.join('')}<g transform="translate(${n1(m[0])},${n1(m[1])}) rotate(${n1(g)})">${yuzey(pz([[-6, -12], [6, -12], [7, 0], [0, 4], [-7, 0]]), 'kurta_deri', 's')}<ellipse cx="0" cy="13" rx="19" ry="19" fill="#9FE2FF" opacity=".45" filter="url(#y3)"/>${yuzey(pz([[5, -5], [-7, -3], [-16, 6], [-17, 18], [-9, 29], [4, 32], [16, 26], [20, 16], [16, 13], [9, 18], [1, 16], [-2, 9], [2, 2], [8, -1]]), 'kurta_ay', 's')}${cizgi([[-9, 5], [-12, 13], [-9, 21]], 2.6, '#fff', .9)}${boya(el(-3, 23, 2.2, 1.8), '#5A8AC6', .5)}${boya(el(6, 26, 1.6, 1.4), '#5A8AC6', .5)}</g></g>`; },
  kolCiz(A, E, C, y, yz, q) { const p = D.pozAl(this, q), r = p.rot * R, c = Math.cos(r), z = Math.sin(r), ox = this.w * .56, oy = -this.h * this.omuzY, arkaKol = q[0] !== 'o' ? Math.hypot(p.kalca[0] + ox * c - oy * z - A[0], p.kalca[1] + ox * z + oy * c - A[1]) < 1.5 : A[0] < p.kalca[0] + (-oy) * z * .8 + 8;
    if (q[0] === 'o' && !arkaKol) { A = [A[0] - 4, A[1] + 20]; E = [E[0] - 2, E[1] + 12]; }
    const w = this.kol, u = uzuv(A, E, C, w), dy = Math.atan2(C[1] - A[1], C[0] - A[0]);
    let s = yuzey(u, 'kurta_sirt', 'm') + kirp(u, yumusak(uzuv(A, E, C, [w[0] * .5, w[1] * .4, w[2] * .4]), '#9AA5BC', .45)) + gecis(A, E, C, w, u, .42) + D.elCiz('kurta_krem', 17, C, E, y);
    if (!arkaKol) s += [0, 1, 2].map(i => yuzey(uzuv(A, E, C, w, .66 + i * .075, .75 + i * .075, 2 + (i % 2) * .8, true), 'kurta_bant', 's')).join('') + sargi(A, E, C, w);
    return s; },
  bacakCiz(A, E, C, a) { const w = this.bacak, u = uzuv(A, E, C, w); return yuzey(u, 'kurta_sirt', 'm') + kirp(u, yumusak(uzuv(A, E, C, [w[0] * .4, w[1] * .4, w[2] * .4]), '#9AA5BC', .4)) + gecis(A, E, C, w, u, .16) + this.pati(a, a[2], a[3]); },
  ayakCiz: () => '',   // ayak, bacakCiz içinde bacağın üstüne çizilir
  pati: (p, r, y) => `<g transform="translate(${n1(p[0])},${n1(p[1])}) rotate(${n1(r)}) scale(${1.1 * y},1.1)">${[[42, 8], [35, 12], [24, 14]].map(q => yuzey(pz([[q[0] - 4, q[1] - 5], [q[0] + 4, q[1] - 2], [q[0] + 6, q[1] + 2], [q[0] - 3, q[1] + 2]]), 'kurta_koyu', 's')).join('')}${yuzey(PATI, 'kurta_krem', 's')}${kirp(PATI, `<ellipse cx="-6" cy="-17" rx="20" ry="10" fill="#B4BFDA" opacity=".55" filter="url(#y3)"/>`)}${cizgi([[30, -3], [34, 3], [33, 10]], 2.4, '#98A4C4', .75)}${cizgi([[19, -4], [23, 3], [23, 11]], 2.4, '#98A4C4', .75)}</g>`,
  kafa });
})();
