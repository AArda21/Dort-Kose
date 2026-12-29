set -e
cd /home/claude/oyun/son; mkdir -p cikti3/v
cp varlik/hd-bg.webp varlik/sd-bg.webp varlik/hd-o.webp varlik/sd-o.webp varlik/yuzler.webp varlik/hd-oyn.webp varlik/sd-oyn.webp varlik/hd-bg-*.webp varlik/sd-bg-*.webp varlik/k-*.webp varlik/p-*.webp cikti3/
cp yv/* cikti3/v/; cp ui-a/v/metin.woff2 cikti3/v/; cp ui-a/v/baslik.woff2 cikti3/v/
cp sablon.html cikti3/index.html
python3 -c "
s=open('ui-a/ui.css').read().replace('../varlik/','')
s=s.replace('@font-face{font-family:Baslik;src:url(v/baslik.woff2) format(\"woff2\")}','')
open('cikti3/ui.css','w').write(s+open('ek.css').read()+open('tema.css').read())"
../uc/node_modules/.bin/esbuild oyun.js --bundle --minify --format=iife --target=chrome51 --supported:for-of=true --charset=utf8 --outfile=cikti3/oyun.js --log-level=warning
rm -f cikti3/v/baslik.woff2; du -sh cikti3
