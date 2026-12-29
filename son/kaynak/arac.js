/* Araçlar: karakter 's' karesinde oturur. Dost.arac(tur, id, kare, malzeme) -> SVG; (0,0) = yerde aracın ortası */
(function () { const D = Dost, { pz, el, uzuv, yuzey, cizgi } = D.yardim;
D.yeniMalzeme({ arac_lastik: ['#4B4060', '#241C38', '#7E7198', '#A79BC0'], arac_jant: ['#FFF3DC', '#CDA79A', '#FFFFFF', '#FFFFFF'], arac_cam: ['#CDEBF2', '#7FB9CF', '#FFFFFF', '#FFFFFF'], arac_ahsap: ['#D9975A', '#94512F', '#F6CB94', '#FFE3BC'] });
const teker = (x, y, r) => yuzey(el(x, y, r, r), 'arac_lastik', 'm') + yuzey(el(x, y, r * .55, r * .55), 'arac_jant', 's') + yuzey(el(x, y, r * .2, r * .2), 'arac_lastik', 's');
const M = D.malzeme, serit = (P, w, r) => cizgi(P, w, r);
D.aracOlcek = id => { const k = D.kadro[id]; return Math.min(1, 74 / k.w * .8, 118 / (k.h * .55 + k.L * .35 + 40)); };
const surucu = (id, kare, x, y, s) => { const k = D.kadro[id], p = D.pozAl(k, kare), mx = (p.elAd[0] + p.elOd[0]) / 2, my = (p.elAd[1] + p.elOd[1]) / 2;
  return `<g transform="translate(${x},${y}) scale(${s})">${yuzey(uzuv([mx + 30, my + 62], [mx + 16, my + 30], [mx + 2, my], [7, 6, 5]), 'arac_lastik', 's')}<path d="${el(mx + 2, my, 11, 31, 14)}" fill="none" stroke="#3A3050" stroke-width="9"/>${D.kare(id, kare)}</g>`; };
const A = {
 kart(id, kare, m) { const s = D.aracOlcek(id);
  return { arka: teker(-92, -36, 33) + teker(122, -33, 30) + yuzey(pz([[-150, -132], [-104, -136], [-96, -122], [-104, -112], [-150, -112], [-158, -122]]), m, 's') + yuzey(uzuv([-124, -116], [-122, -90], [-112, -66], [8, 8, 9]), 'arac_lastik', 's') + yuzey(pz([[-78, -120], [-50, -126], [-38, -108], [-34, -56], [-84, -56], [-88, -90]]), 'arac_lastik', 'm'),
   on: yuzey(pz([[-134, -72], [-104, -88], [-66, -84], [-40, -62], [30, -60], [62, -82], [104, -84], [150, -62], [186, -40], [184, -22], [120, -18], [-120, -18], [-142, -34]]), m, 'l') + serit([[-108, -56], [-60, -48], [40, -44], [150, -46]], 9, '#FFF7E8') + yuzey(el(160, -44, 11, 9), 'sari', 's') + teker(-106, -30, 34) + teker(108, -28, 31), x: -30, y: -44, s }; },
 tekne(id, kare, m) { const s = D.aracOlcek(id);
  return { arka: yuzey(pz([[-150, -76], [150, -86], [140, -60], [-140, -56]]), 'arac_ahsap', 'm'),
   on: yuzey(pz([[-162, -80], [-110, -70], [0, -64], [110, -72], [190, -104], [172, -56], [134, -10], [60, 4], [-90, 4], [-140, -20]]), m, 'l') + serit([[-150, -62], [-60, -48], [60, -48], [168, -74]], 9, '#FFF7E8') + [-80, -10, 60].map(x => yuzey(el(x, -22, 12, 12), 'arac_cam', 's')).join('') + `<path d="M-215,6 q27,-20 54,0 t54,0 t54,0 t54,0 t54,0 t54,0 t54,0 V26 H-215Z" fill="#7FCBE6"/><path d="M-215,6 q27,-20 54,0 t54,0 t54,0 t54,0 t54,0 t54,0 t54,0" fill="none" stroke="#E9FAFF" stroke-width="6" stroke-linecap="round"/>`, x: -26, y: -44, s }; },
 ucak(id, kare, m) { const s = D.aracOlcek(id) * .94;
  return { arka: yuzey(pz([[-190, -178], [-160, -186], [-132, -120], [-140, -96], [-184, -100]]), m, 'm') + yuzey(pz([[10, -72], [70, -78], [30, -128], [-24, -130]]), m, 'm'),
   on: yuzey(pz([[-196, -122], [-150, -112], [-80, -98], [-30, -88], [52, -88], [104, -104], [160, -92], [176, -66], [158, -38], [90, -22], [-40, -24], [-130, -62], [-190, -98]]), m, 'l') + serit([[-150, -92], [-70, -66], [60, -58], [150, -62]], 9, '#FFF7E8') + yuzey(pz([[-40, -56], [54, -58], [28, -18], [-10, 2], [-88, 4], [-78, -14]]), 'krem', 'm') + yuzey(el(180, -66, 14, 15), 'sari', 's') + `<ellipse cx="190" cy="-66" rx="9" ry="62" fill="#fff" opacity=".55"/>` + yuzey(uzuv([190, -122], [193, -66], [190, -10], [5, 8, 5]), 'arac_lastik', 's'), x: -26, y: -68, s }; }
};
D.araclar = Object.keys(A); D.aracParca = (tur, m) => { const a = A[tur]('kedi', 's0', m); return [a.arka, a.on]; }; D.aracKisi = (tur, id, kare) => { const a = A[tur](id, kare, 'sari'); return surucu(id, kare, a.x, a.y, a.s); };
D.arac = (tur, id, kare, m) => { const a = A[tur](id, kare, m); return a.arka + surucu(id, kare, a.x, a.y, a.s) + a.on; };
/* minik araçlar (tepeden/uzaktan yarış): yalnız kafa görünür */
D.minik = (id, m) => `<g>${teker(-40, -12, 15)}${teker(42, -12, 15)}${yuzey(pz([[-64, -40], [-34, -46], [34, -46], [66, -36], [72, -18], [-68, -16]]), m, 'm')}<g transform="translate(-6,-74) scale(.5)">${D.portre2(id)}</g>${yuzey(pz([[-66, -38], [-34, -34], [34, -34], [70, -32], [74, -14], [-70, -12]]), m, 'm')}</g>`;
/* tüf tüf borusu: 'u' karesinde ağza oturur */
D.tuftuf = (id, kare) => { const k = D.kadro[id], p = D.pozAl(k, kare), x = p.elAd[0], y = p.elAd[1]; return D.kare(id, kare) + yuzey(uzuv([x - 26, y - 2], [x + 20, y - 10], [x + 74, y - 18], [8, 9, 11]), 'arac_ahsap', 's') + (kare === 'u1' ? yuzey(el(x + 128, y - 28, 14, 13), 'sut', 's') : ''); };
D.kutu = (id, kare) => { const k = D.kadro[id], p = D.pozAl(k, kare), x = p.elAd[0] + 34, y = (p.elAd[1] + p.elOd[1]) / 2; return `<g>${yuzey(pz([[x - 40, y - 42], [x + 40, y - 46], [x + 44, y + 36], [x - 38, y + 40]], true, .06), 'arac_ahsap', 'm')}${cizgi([[x, y - 43], [x + 3, y + 37]], 9, '#F6D9A6')}</g>` + D.kare(id, kare); };
})();
