/* seçim ekranı alt grupları ve kadro düzeni */
(function () { const D = Dost, G = { Orman: 'lokum somun tilki', 'Vahşi': 'yosun panda', Deniz: 'boncuk kurbaga', 'Çiftlik': 'kedi horoz' };
for (const g in G) G[g].split(' ').forEach(i => { if (D.kadro[i]) D.kadro[i].alt = g; });
D.gizli = D.kadro.ako ? ['kangal'] : [];
const S = ['Yıldızlar', 'Orman', 'Çiftlik', 'Vahşi', 'Deniz', 'Okul', 'Mahalle', 'Havalı Tayfa'];
D.sira = D.sira.filter(i => !D.gizli.includes(i)).map((i, n) => [S.indexOf(D.kadro[i].alt || ''), n, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); })();
