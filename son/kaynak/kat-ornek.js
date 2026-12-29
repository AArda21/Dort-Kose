/* ÖRNEK: iskeletin nasıl kullanıldığını gösterir (kadroya girmez) */
(function () { const D = Dost, { pz, el, yuzey, gozler, agiz, allik, damla } = D.yardim;
D.yeniMalzeme({ ten1: ['#F6C6A0', '#C9745A', '#FFE9D0', '#FFF4E4'], gece: ['#5B4A8A', '#2C2358', '#9A8AD0', '#C9BDF0'], sac1: ['#5A3528', '#2E1620', '#A06A48', '#D9A878'] });
D.kayit({ id: 'ornek', ad: 'Örnek', kat: 'insan', renk: '#7A59AE', koyu: '#402A78', acik: '#DCC8F8', iris: '#7A4A2A', w: 46, h: 84, L: 50, bas: [6, -48], kol: [17, 16, 13], kolL: 66, bacak: [22, 18, 15], ayak: 1, deri: 'ten1', kolM: 'erik', bacakM: 'gece',
 ayakCiz: (p, r, y) => D.ayakkabi('ahududu', 'sut', 'sut', p, r, y, .95),
 govde: (G) => yuzey(G([[-20, -90], [20, -90], [44, -66], [50, -26], [46, 4], [24, 12], [-24, 12], [-46, 2], [-50, -28], [-42, -66]]), 'erik', 'm'),
 kafa(yz) { const b = pz([[0, -62], [44, -52], [68, -20], [70, 18], [54, 48], [18, 62], [-22, 60], [-56, 42], [-70, 10], [-62, -30], [-38, -54]]);
  return yuzey(b, 'ten1', 'l') + allik(-34, 30, 20, 14) + allik(58, 28, 14, 13) + gozler(this, yz, { sol: [-12, 4], sag: [46, 3], a: 13, b: 17, kas: '#5A3528' }) + yuzey(el(20, 20, 6, 5), 'ten1', 's') + agiz(20, 38, .85, yz) + yuzey(pz([[-70, 4], [-78, -40], [-40, -78], [20, -84], [66, -60], [74, -18], [56, -34], [30, -40], [0, -30], [-30, -38], [-52, -14]]), 'sac1', 'm'); } });
})();
