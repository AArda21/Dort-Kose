def duz(f,L):
    s=open(f).read()
    for a,b in L:
        if b in s: continue
        assert s.count(a)==1,(f,a[:80],s.count(a)); s=s.replace(a,b)
    open(f,'w').write(s)
duz('kaynak/rig.js',[
 ("if (oz) return oz; const w = k.w,","if (oz) return oz; if (kare[0] === 'w' && D.sev && D.sev[k.id]) return D.sevPoz(k, +kare[1]); const w = k.w,"),
 ("if (k.eski) return k.eski(kare); const p = poz(k, kare),","if (kare[0] === 'w' && D.sev[id].kare) return D.sev[id].kare(+kare[1], D.sevV(k, +kare[1])); if (kare[0] === 'y') return D.sev[id].sabit(D.sevV(k, 0)); if (kare[0] === 'q') return D.sev[id].parca[+kare[1]]; if (k.eski) { if (kare[0] !== 'w') return k.eski(kare); const W = D.sevKat(id, kare); return W.arka + W.kirp(k.eski(kare)) + W.orta + W.ust; } const p = poz(k, kare),"),
 ("const N = B([0, -h]), H = [N[0] + k.bas[0] +","const N = B([0, -h]), bk = p.bk || [0, 0], H = [N[0] + bk[0] + k.bas[0] +"),
 ("(p.tur === 'omuz' ? -w * .16 : 0), N[1] + k.bas[1] +","(p.tur === 'omuz' ? -w * .16 : 0), N[1] + bk[1] + k.bas[1] +"),
 ("  return `<g data-karakter=\"${id}\" data-kare=\"${kare}\">${k.arka ?","""  if (kare[0] === 'w') { const W = D.sevKat(id, kare, p, B, eA, eO, H, p.rot * .35 + p.bas), on = k.on ? k.on(G, B, yz, kare) : '', gv = `<g data-p="govde">${k.govde(G, B, yz, k, kare)}</g>`, ar = k.arka ? k.arka(G, B, yz, kare) : '';
    return `<g data-karakter="${id}" data-kare="${kare}">${W.arka}${W.kirp(p.kol ? ar + bA + bO + gv + (p.kol === 'ust' ? on + kafa : '') + W.orta + kA + kO + (p.kol === 'ust' ? '' : on + kafa) : ar + kA + bA + bO + gv + kO + on + W.orta + kafa)}${W.ust}</g>`; }
  return `<g data-karakter="${id}" data-kare="${kare}">${k.arka ?"""),
])
duz('kaynak/karakter.js',[
 ("  if (y === 'mutlu') { const g =","  if (y === 'uyku') { const g = (x, yy, q) => cizgi([[x - a * q, yy + 1], [x - a * .5 * q, yy + b * .36], [x, yy + b * .46], [x + a * .5 * q, yy + b * .36], [x + a * q, yy + 1]], a * .36, KOYU); return g(x1, y1, 1.05) + g(x2, y2, f) + kas(x1, y1 - ky + 4, u * .85, 1, 2, kr) + kas(x2, y2 - ky + 4, u * .8, -1, 2, kr); }\n  if (y === 'mutlu') { const g ="),
])
duz('kaynak/kat-ako.js',[
 ("  if (yz === 'agla') return s + kirpik","  if (yz === 'uyku' || yz === 'esne') { const g = (x, y, q, h) => cizgi([[x - a * q, y + 2], [x - a * .5 * q, y + 2 + h * .8], [x, y + 2 + h], [x + a * .5 * q, y + 2 + h * .8], [x + a * q, y + 2]], 4.8, '#2B1B28'), h = yz === 'uyku' ? 6 : 4, z = yz === 'uyku' ? 0 : -5; return g(...S, 1.08, h) + g(...G, .98, h) + kas(S[0], S[1] - 21 + z, 12, yz === 'uyku' ? 1 : -4, 2, kr, 5.8) + kas(G[0], G[1] - 21 + z, 10.5, yz === 'uyku' ? -1 : 4, 2, kr, 5.8); }\n  if (yz === 'gozcu') return s + goz(...S, a, b, k.iris, { bak: [3, 0] }) + kapak(...S, a, b, .3, 4.8) + cizgi([[G[0] - a, G[1] + 2], [G[0], G[1] + 8], [G[0] + a, G[1] + 2]], 4.8, '#2B1B28') + kas(S[0], S[1] - 29, 12.5, 2, 4, kr, 6.2) + kas(G[0], G[1] - 20, 10.5, -1, 2, kr, 5.8);\n  if (yz === 'agla') return s + kirpik"),
 ("const AGIZ = {\n","const AGIZ = {\n  esne: ['M12,40 C28,45 60,47 84,40 C95,54 92,92 74,106 C58,114 34,112 22,100 C8,86 6,56 12,40Z', '<ellipse cx=\"52\" cy=\"100\" rx=\"25\" ry=\"20\" fill=\"#F9808A\"/><path d=\"M52,86 Q54,96 53,106\" stroke=\"#D2536A\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M6,34 H92 V46 L84,47 L79,59 L72,49 Q52,53 34,50 L28,61 L21,48 L6,45Z\" fill=\"#fff\"/>'],\n"),
 ("const ac = { mutlu: 13,","const ac = { esne: 46, mutlu: 13,"),
])
duz('kaynak/kat-kurta.js',[
 ("q === 'k2' || q === 'k3';","q === 'k2' || q === 'k3' || q[0] === 'w';"),
 ("const don = ulu ? (q === 'k2'","const don = q[0] === 'w' ? [-6, -28, -34, -30][+q[1]] : ulu ? (q === 'k2'"),
])
