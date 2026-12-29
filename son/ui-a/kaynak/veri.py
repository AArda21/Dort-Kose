# kadro.json + oykadro.json -> ../v/veri.js  (atlas yeniden üretilince bunu da çalıştır)
import json
V='/home/claude/oyun/son/varlik/'
k=json.load(open(V+'kadro.json'));o=json.load(open(V+'oykadro.json'));out={}
for i,v in k.items():
    out[i]=dict(ad=v['ad'],kat=v['kat'],alt=v['alt'] if isinstance(v['alt'],str) else '',r=v['r'],p=v['p'],hd={f:v['hd'][f] for f in('k0','k1','k2','k3','a0')},oy={'n0':o[i]['n0']})
open('../v/veri.js','w').write('var KADRO='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';')
