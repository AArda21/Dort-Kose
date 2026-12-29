# yazı tipleri: Lalezar (başlık) + Sofia Sans Semi Condensed (okuma). Alt küme + düzgün satır ölçüsü -> ../v
import glob,subprocess,sys
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.merge import Merger
S='/tmp/f/node_modules/@fontsource/'
U=list(range(0x20,0x7f))+[0xA0,0xAB,0xBB,0xB7,0xD7]+[ord(c) for c in 'ÇĞİÖŞÜçğıöşüÂÎÛâîû’‘“”…–−']
def yap(ad,w,cik):
    tek=[]
    for i,k in enumerate(['latin','latin-ext']):
        f=TTFont(f'{S}{ad}/files/{ad}-{k}-{w}-normal.woff2');f.flavor=None
        o=subset.Options();o.layout_features=['kern','tnum','mark','ccmp'] if 0 else [];o.hinting=False;o.notdef_outline=True
        s=subset.Subsetter(o);s.populate(unicodes=U);s.subset(f);p=f'/tmp/f/_{i}.ttf';f.save(p);tek.append(p)
    m=Merger().merge(tek)
    cap=getattr(m['OS/2'],'sCapHeight',0) or 0
    u=m['head'].unitsPerEm
    gs=m.getGlyphSet();from fontTools.pens.boundsPen import BoundsPen
    b=BoundsPen(gs);gs[m.getBestCmap()[ord('H')]].draw(b);cap=b.bounds[3]
    # büyük harf dikeyde tam ortada kalsın: (asc-cap)=(desc) 
    yan=(u-cap)/2;asc=round(cap+yan);desc=round(yan)
    h=m['hhea'];h.ascent=asc;h.descent=-desc;h.lineGap=0;o2=m['OS/2'];o2.sTypoAscender=asc;o2.sTypoDescender=-desc;o2.sTypoLineGap=0;o2.usWinAscent=asc;o2.usWinDescent=desc
    if ad=='lalezar': # Ş: logodaki gibi köşeli, tek parça kuyruk (kalın çizgide temiz dursun); genişlik aynı
        from fontTools.pens.ttGlyphPen import TTGlyphPen
        c=m.getBestCmap();S_=c[ord('S')];p=TTGlyphPen(gs);gs[S_].draw(p);x=gs[S_].width/2;q=[(x-26,6),(x+62,6),(x+30,-122),(x-78,-122),(x-60,-62)]
        p.moveTo(q[0]);[p.lineTo(k) for k in q[1:]];p.closePath();m['glyf'][c[ord('Ş')]]=p.glyph()
    m.flavor='woff2';m.save('../v/'+cik)
    c=m.getBestCmap();print(cik,'eksik:',[chr(x) for x in U if x not in c],'cap',cap/u)
yap('lalezar',400,'baslik.woff2');yap('sofia-sans-semi-condensed',800,'metin.woff2')
