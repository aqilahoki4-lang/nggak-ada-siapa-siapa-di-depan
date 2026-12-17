# writes "Prompt Final.txt" (the caption list final.js reads) from ../caption.json: "NN. start-end | text | highlight: word"
import json,re
C=json.load(open('../caption.json',encoding='utf8'))
out=[]
for i,c in enumerate(C,1):
    m=c['m'];hl=re.findall(r'\*(.+?)\*',m);t=m.replace('*','')
    out.append(f"{i:02d}. {c['a']:.2f}-{c['b']:.2f} | {t}"+(f" | highlight: {hl[0]}" if hl else ''))
open('Prompt Final.txt','w',encoding='utf8').write('\n'.join(out)+'\n')
print(len(out),'captions')
