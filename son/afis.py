# oyun kartlarının resimleri: python3 afis.py [id ...] -> varlik/k-<id>.webp (480x300), film/afis.jpg
import sys,io,re,json,os
from playwright.sync_api import sync_playwright as P
from PIL import Image
B='/home/claude/oyun/son/'
h=open(B+'kaynak/oyunlar.html').read();kd=open(B+'kaynak/_kadro.html').read()
kod=h[h.index('</script><script>\nconst { pz')+len('</script><script>'):h.rindex('</script>')]
bas=h[:h.index('<script src="karakter.js">')]
open(B+'kaynak/_afis.html','w').write(bas+''.join(re.findall(r'<script src="[^"]+"></script>',kd))+'<script>'+kod+r'''
const bg = (n, x, y, w) => `<g transform="scale(${960 / w}) translate(${-x},${-y})">${SAHNE[n]()}</g>`;
const y = (x, yy, s, ic, r = 0, f = 1) => `<g transform="translate(${x},${yy}) rotate(${r}) scale(${s * f},${s})">${ic}</g>`;
const go = (x, yy, a, b = a * .22, o = .45) => E(x, yy, a, b, '#0B1226', `opacity="${o}" filter="url(#b8)"`);
const k = (id, f, x, yy, s, r = 0, fl = 1, g = 1) => (g ? go(x, yy + 4, 100 * s) : '') + y(x, yy, s, f[0] === 'u' ? Dost.tuftuf(id, f) : Dost.kare(id, f), r, fl);
const p = (n, x, yy, s, r = 0, f = 1) => y(x, yy, s, PARCA[n]()[4], r, f);
const kf = (id, x, yy, s) => y(x, yy, s, Dost.portre2(id));
const ar = (tur, i, id, x, yy, s, r = 0) => { const q = Dost.aracParca(tur, MZ[i]); return y(x, yy, s, q[0] + Dost.aracKisi(tur, id, 's0') + q[1], r); };
const hiz = (x, yy, w, n = 5, c = '#fff') => { let s = ''; _t = 77; for (let i = 0; i < n; i++) s += C(`M${x - rr(0, 60)},${yy + i * 34} h${-w * rr(.5, 1)}`, c, rr(5, 11), 'opacity=".6"'); return s; };
const alt = `<linearGradient id="kar" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#0B1226" stop-opacity="0"/><stop offset="1" stop-color="#0B1226" stop-opacity=".45"/></linearGradient>`;
const AF = {
yaris: () => bg('pist', 180, 60, 560) + hiz(180, 330, 130) + go(420, 440, 200, 60) + p('araba0', 430, 400, 4.6, -16) + kf('taksici', 405, 378, 1.35) + go(760, 210, 140, 44) + p('araba1', 760, 180, 3.3, -16) + kf('kedi', 742, 160, 1),
tank: () => bg('tank', 330, 130, 620) + p('sandik', 800, 170, 2.4) + p('tankG3', 380, 370, 4, -14) + p('tankK3', 380, 370, 4, -14) + kf('delikanli', 372, 330, 1.35) + p('mermi', 770, 268, 4) + y(690, 285, 3.4, PARCA.kivilcim()[4]),
carp: () => bg('rink', 480, 130, 640) + [0, 1, 2].map(i => C(`M250,330 L${150 + i * 90},150`, '#fff', 5, 'opacity=".8"') + p('balon0', 150 + i * 90, 105 - (i % 2) * 30, .62)).join('') + p('carp0', 320, 400, 3.3, 12) + kf('gamer', 292, 340, 1.4) + p('carp2', 730, 330, 3.3, 192) + kf('panda', 752, 280, 1.4) + y(535, 350, 5, PARCA.kivilcim()[4]),
boya: () => bg('atolye', 420, 150, 600) + P('M-20,420 C160,300 260,460 420,380 C560,320 620,420 660,520 L640,640 H-20Z', '#F0605A') + E(730, 180, 190, 130, '#4A92F2') + E(880, 260, 90, 70, '#4A92F2') + [[600, 90, 26], [560, 210, 18], [930, 90, 22]].map(q => E(q[0], q[1], q[2], q[2] * .9, '#4A92F2')).join('') + [[240, 270, 24], [540, 330, 20], [120, 330, 16]].map(q => E(q[0], q[1], q[2], q[2] * .9, '#F0605A')).join('') + k('ressam', 'r1', 330, 560, 1.55) + k('ahtapot', 'r4', 740, 400, 1.1, 0, -1),
bomba: () => bg('bahce', 330, 60, 620) + k('uykucu', 'd0', 720, 540, 1.4, 0, -1) + k('haylaz', 'r1', 300, 570, 1.45) + p('bomba', 360, 130, 2.6, 8) + y(412, 22, 2.6, PARCA.kivilcim()[4]),
zula: () => bg('zula', 290, 330, 620) + p('simit', 760, 470, .9) + p('simit', 850, 510, .8) + p('simit', 700, 540, .8) + k('sincap', 'c0', 340, 560, 1.6) + p('simit', 500, 370, 1.35) + k('horoz', 'r1', 800, 380, .95, 0, -1),
isik: () => bg('izgara', 400, 100, 700) + ['M-20,470 C200,470 260,440 420,400', 'M980,120 C820,140 720,90 640,200 C580,290 640,420 980,470'].map((d, i) => C(d, ['#FFC04A', '#36DB91'][i], 44, 'opacity=".3" filter="url(#b8)"') + C(d, ['#FFC04A', '#36DB91'][i], 24) + C(d, '#fff', 8, 'opacity=".8"')).join('') + p('araba2', 510, 370, 4.4, -16) + kf('astronot', 486, 340, 1.25),
yakar: () => bg('yakar', 500, 150, 640) + k('zeynep', 'd0', 760, 540, 1.35, 0, -1) + k('golcu', 'f1', 260, 560, 1.55) + hiz(520, 210, 110, 3) + p('top1', 590, 250, 2.1),
coken: () => bg('ucurum', 300, 60, 900) + [[90, 470, 0], [330, 470, 1], [570, 500, 1], [810, 440, 0], [90, 640, 0], [330, 650, 1], [810, 610, 0]].map(q => ucDer(q[0] - 110, q[1] - 80, 220, 150, 20, q[2] ? '#F0A25C' : '#E9EEF5', q[2] ? '#8A4B2A' : '#4C6488', 34) + (q[2] ? C(`M${q[0] - 60},${q[1] - 40} L${q[0]},${q[1]} L${q[0] - 14},${q[1] + 48} M${q[0]},${q[1]} L${q[0] + 66},${q[1] - 16}`, '#7A3A1C', 9) : '')).join('') + k('koyun', 'j0', 440, 430, 1.45, 0, 1, 0) + k('kaykay', 'd1', 820, 440, 1.05),
kale: () => bg('kale', 760, 300, 560) + k('kurbaga', 'j1', 790, 470, 1.2, 0, -1) + k('golcu', 't2', 300, 560, 1.55) + p('top0', 610, 330, 2) + hiz(540, 300, 80, 3),
minder: () => bg('minder', 480, 120, 640) + E(480, 500, 620, 260, '#1F4F91') + E(480, 480, 610, 250, '#2F74C4') + E(480, 480, 330, 130, '#F5A524') + k('panda', 'd0', 690, 530, 1.4, 0, -1) + k('karateci', 'f1', 330, 550, 1.55) + y(520, 300, 5, PARCA.kivilcim()[4]),
tuf: () => bg('sinif', 420, 120, 560) + k('caliskan', 'd0', 790, 420, 1.05, 0, -1) + k('mucit', 'u1', 280, 570, 1.6) + p('kagit', 690, 250, 3) + hiz(640, 235, 70, 2),
kapi: () => `<image href="../varlik/hd-bg.webp" x="-650" y="-420" width="2200" height="1364"/>` + `<g transform="translate(560,-70) scale(1.55)"><rect width="206" height="420" rx="40" fill="#3A8B8F"/><rect x="24" y="24" width="158" height="150" rx="34" fill="#4AA3A3"/><rect x="24" y="200" width="158" height="190" rx="20" fill="#4AA3A3"/></g>` + C('M640,330 l-50,-60 M640,330 l-70,20 M640,330 l60,-70 M640,330 l70,30 M640,330 l10,90', '#0F2F3A', 12) + k('aslan', 't2', 330, 570, 1.55) + y(640, 330, 6, PARCA.kivilcim()[4]),
mudur: () => bg('mudur', 900, 40, 620) + k('mudur', 't0', 690, 470, 1.45, 0, -1) + k('tilki', 'r1', 250, 580, 1.25) + `<path d="M620,150 L-20,330 V600 H300Z" fill="#F0504A" opacity=".22"/>`,
ip: () => bg('ip', 420, 200, 700) + k('lokum', 'j0', 330, 500, 1.2) + k('kaykay', 'j0', 660, 490, 1.35) + C('M-20,300 C200,620 760,620 980,300', '#8F4A0E', 30) + C('M-20,300 C200,620 760,620 980,300', '#F5A524', 20),
simit: () => bg('simit', 420, 170, 760) + k('sincap', 'o1', 210, 560, 1.4) + k('kedi', 'o1', 770, 560, 1.4, 0, -1) + p('simit', 490, 260, 2.3, -10),
balon: () => bg('balon', 420, 200, 760) + p('pompa', 620, 580, 2.2) + p('balon0', 625, 170, 1.9) + k('fil', 'o1', 320, 570, 1.45),
vites: () => bg('vites', 420, 150, 760) + hiz(180, 330, 150, 5) + go(520, 540, 330, 40) + ar('kart', 1, 'rapci', 510, 540, 1.75, -3),
pervane: () => bg('pervane', 700, 0, 800) + p('kalem', 120, 330, 1.5) + p('kalem', 880, 150, 1.5, 180) + ar('ucak', 0, 'astronot', 470, 470, 1.6, -10),
kor: () => bg('podyum', 420, 60, 760) + go(330, 500, 170, 36) + p('saatk', 330, 330, 3.2, -8) + k('robot', 'n1', 710, 560, 1.4),
halat: () => bg('ip', 420, 240, 640) + C('M-20,400 L980,372', '#7E4524', 34) + C('M-20,400 L980,372', '#D9A566', 22) + k('somun', 'o0', 260, 570, 1.45, -14) + k('ejder', 'o0', 730, 570, 1.35, 14, -1) + R(478, 340, 26, 96, 8, '#F0504A'),
};
window.afisler = Object.keys(AF); window.afis = n => document.body.innerHTML = `<svg id="s" width="960" height="600" viewBox="0 0 960 600"><defs>${defs}${alt}</defs>${AF[n]()}<rect width="960" height="600" fill="url(#kar)"/></svg>`;
</script></body></html>''')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=b.new_page(viewport={'width':1000,'height':640});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/_afis.html');g.evaluate('j=>{window.ENG=j}',json.load(open(B+'engeller.json')));print(er)
    L=g.evaluate('afisler')
    for n in L:
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        g.evaluate('n=>{afis(n)}',n);im=Image.open(io.BytesIO(g.locator('#s').screenshot(timeout=90000))).convert('RGB');im.resize((480,300),Image.LANCZOS).save(B+f'varlik/k-{n}.webp',quality=82,method=6)
    b.close()
a=Image.new('RGB',(5*324,5*206))
for i,n in enumerate(L): a.paste(Image.open(B+f'varlik/k-{n}.webp').resize((320,200)),(i%5*324,i//5*206))
a.save(B+'film/afis.jpg',quality=88)
