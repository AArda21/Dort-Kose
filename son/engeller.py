# üstten bakışlı alanların engelleri: tek kaynak -> engeller.json (oyun da çizim de bunu okur). [x,y,g,y] kutu, [x,y,r] daire
import json
def ay(L):
    s=[]
    for q in L:
        if len(q)==4:
            x,y,w,h=q;K=[(x,y),(1600-x-w,y),(x,740-y-h),(1600-x-w,740-y-h)]
            for a,b in K:
                if [a,b,w,h] not in s: s.append([a,b,w,h])
        else:
            x,y,r=q
            for a,b in((x,y),(1600-x,y),(x,740-y),(1600-x,740-y)):
                if [a,b,r] not in s: s.append([a,b,r])
    return s
E={'alan':[290,50,1020,640],
'tank':ay([[440,170,150,38],[440,170,38,110],[781,210,38,90],[620,351,110,38]]),
'kutu':[[700,150],[900,150],[700,590],[900,590],[470,370],[1130,370]],
'tuf':ay([[500,160,120,58],[740,190,120,58],[400,341,116,58],[600,341,100,58]]),
'bomba':[[800,370,84]]+ay([[520,190,44],[640,540,30],[420,350,110,36]]),
'zula':ay([[620,250,34]])+[[800,370,46]],
'pist':[[290,380],[350,200],[560,120],[790,196],[1030,120],[1250,200],[1320,380],[1240,560],[1020,630],[800,540],[580,630],[350,560]],'pistG':136}
json.dump(E,open('engeller.json','w'),separators=(',',':'));print({k:len(v) if isinstance(v,list) else v for k,v in E.items()})
