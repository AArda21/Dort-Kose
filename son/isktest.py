import sys,json
from playwright.sync_api import sync_playwright as P
ids=sys.argv[1].split(',');fr=sys.argv[2].split(',');out=sys.argv[3] if len(sys.argv)>3 else '/tmp/isk.jpg';eski=len(sys.argv)<=4
src=open('iskelet.js').read().replace('export ','')
J={d:json.load(open(f'ham/p/{d}.json')) for d in ids};K=json.load(open('varlik/kadro.json'));O=json.load(open('varlik/oykadro.json'))
R=2 if eski else 1
html='<body style="margin:0"><canvas id=c width=%d height=%d></canvas><script>%s;const J=%s,K=%s,OY=%s,ids=%s,fr=%s</script>'%(len(fr)*190,len(ids)*200*R,src,json.dumps(J),json.dumps({d:K[d] for d in ids}),json.dumps({d:O[d] for d in ids}),json.dumps(ids),json.dumps(fr))
open('_isk.html','w').write(html)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=b.new_page(viewport={'width':1900,'height':900});g.on('pageerror',lambda e:print('HATA',e));g.goto('file:///home/claude/oyun/son/_isk.html')
    print(g.evaluate('''async R=>{const x=c.getContext('2d');x.fillStyle='#8fc3cf';x.fillRect(0,0,c.width,c.height);const im=u=>new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>r(null);m.src=u});let n=0;
     for(const[ri,d]of ids.entries()){const m=await im('varlik/p-'+d+'.webp'),a=await im('varlik/hd-'+d+'.webp'),b=await im('varlik/oy-'+d+'.webp');for(const[ci,f]of fr.entries()){const X=ci*190+88,Y=ri*200*R+178,s=.56,G=yap(m,J[d],K[d].o);if(!G.k[f])continue;const HZ={b:6,r:6,n:4,k:4,a:4}[f[0]];ciz(x,G,f,X,Y,s,1,1,0,0,0,1,1);if(HZ){x.clearRect(X-88,Y-178,190,200);x.fillStyle='#8fc3cf';x.fillRect(X-88,Y-178,190,200);G.sk.ph=(+f[1]+(f[0]=='r'?.5:0))/HZ;G.sk.son=1;ciz(x,G,f,X,Y,s,1,1,0,0,0,1,1)}
      if(R==2){let q=OY[d][f],mm=b,sc=.98;if(!q){q=K[d].hd[f];mm=a;sc=1.3}if(q)x.drawImage(mm,q[0],q[1],q[2],q[3],X+q[4]*s,Y+200+q[5]*s,q[2]/sc*s,q[3]/sc*s)}n++}}return n}''',R))
    g.locator('#c').screenshot(path=out,type='jpeg',quality=90);b.close()
