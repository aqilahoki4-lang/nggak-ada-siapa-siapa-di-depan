# makes final.js and final_audio.py for this film from the reference copies (paths, 12 scenes, TikTok safe zone)
# safe zone: nothing meaningful below y=1400, in the right 180 px (x>900) or the top 160 px.
# captions: centred on x=470 (usable 40..900), max text width 790, centre y=470. Watermark centred on x=470, baseline at y~1350.
REF='../../ref-9x16/animasi/source/'
def patch(src,dst,pairs):
    s=open(REF+src,encoding='utf8').read()
    for a,b in pairs:
        assert a in s,(src,a);s=s.replace(a,b)
    open(dst,'w',encoding='utf8').write(s)
ST='[0,11.66,19.05,33.40,49.88,61.79,73.54,89.81,99.94,114.30,131.18,147.38,165.49]'
patch('final.js','final.js',[
 ("const W=1080,H=1920,FPS=30,TOTAL=4350;","const W=1080,H=1920,FPS=30,N=+(process.env.SAMPAI||12),CX=470;"),
 ("const PD='C:/Users/NAMA-USER/OneDrive/Desktop/02 Cuma Kamu yang Membaca Semuanya/',FD='C:/Users/NAMA-USER/Videos/Konten Self Healing/02 Cuma Kamu yang Membaca Semuanya/';",
  "const PD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/kerja/',FD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/';"),
 ("const START=[0,8.6,21.4,28.2,36,44.2,60,67.5,82.4,104.5,116.2,145].map(t=>Math.round(t*FPS));","const START="+ST+".map(t=>Math.round(t*FPS)),TOTAL=START[N];"),
 ("MAXW=940","MAXW=790"),
 ("b.roundRect(540-bw/2-34","b.roundRect(CX-bw/2-34"),
 ("x0=540-l.w/2","x0=CX-l.w/2"),
 ("x=540-(hw+12+tw)/2","x=40"),
 ("const WOFF=[[74.9,84.5],[111.0,113.0],[126.6,131.8]];","const WOFF=[];   // the watermark never hides: same place, same opacity in every scene"),
 ("g.fillStyle='rgba(255,143,177,.7)'","g.fillStyle='rgb(255,143,177)'"),
 ("g.fillStyle='rgba(217,217,224,.55)'","g.fillStyle='rgb(236,236,242)'"),
 ("g.drawImage(WM,0,1560)","g.drawImage(WM,0,1320)"),
 ("g.globalAlpha=w;g.drawImage(WM,0,1320)","g.globalAlpha=w*.58;g.drawImage(WM,0,1320)"),   # one opacity everywhere: 58 %
 ("while(i<10&&f>=START[i+1])","while(i<N-1&&f>=START[i+1])"),
 ("'-preset','medium'","'-preset','slow'"),
 ("'-t','145'","'-t',String("+ST+"[N])"),   # cut at the exact end of Audio Final (165.49 s), not on the frame grid
 ("for(let i=0;i<11;i++){","for(let i=0;i<N;i++){"),
])
patch('final_audio.py','final_audio.py',[
 ("sr=48000;PD='C:/Users/NAMA-USER/OneDrive/Desktop/02 Cuma Kamu yang Membaca Semuanya/';FD='C:/Users/NAMA-USER/Videos/Konten Self Healing/02 Cuma Kamu yang Membaca Semuanya/'",
  "sr=48000;PD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/kerja/';FD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/'\nNS=int(os.environ.get('SAMPAI','12'))"),
 ("S=[0,8.6,21.4,28.2,36,44.2,60,67.5,82.4,104.5,116.2,145]","S="+ST),
 ("N=145*sr;","N=int(round(S[NS]*sr));"),
 ("for i in range(11):","for i in range(NS):"),
 ("need_r=n-(len(x)-e)+(X if i<10 else 0)","need_r=n-(len(x)-e)+(X if i<NS-1 else 0)"),
 ("if i<10: w[-2*X:]=r[::-1]","if i<NS-1: w[-2*X:]=r[::-1]"),
 ("for t in S[1:11]:","for t in S[1:NS]:"),
 ("v=rd(FD+'Audio Final.wav');v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N];m=v+bed",
  "v=rd(FD+'02 Audio/mix-musik-80.wav');v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N]\n"
  "# mix-musik-80.wav (48 kHz 24-bit, -17.7 LUFS, -1.5 dBTP) is summed at unity: never normalised, limited or compressed.\n# Only where mix + ambience would pass -2.6 dBFS is the AMBIENCE turned down, for a few ms is the AMBIENCE turned down, for a few ms,\n"
  "# so the AAC export keeps its true peak under -1 dBFS without touching the master.\n"
  "lim=10**(-2.6/20);need=np.clip((lim-np.abs(v))/np.maximum(np.abs(bed),1e-9),0,1).min(1)\n"
  "B=240;nb=-(-N//B);q=np.pad(need,(0,nb*B-N),constant_values=1).reshape(nb,B).min(1)   # 5 ms blocks\n"
  "q=np.min([np.roll(q,k) for k in range(-3,4)],0)   # each dip widened by 15 ms on either side\n"
  "gb=np.minimum(np.convolve(np.repeat(q,B),np.ones(480)/480,'same'),np.repeat(np.min([np.roll(q,k) for k in range(-1,2)],0),B))[:N];bed*=gb[:,None]\n"
  "print('ambience turned down at %.2f s of %.0f s'%((gb<.99).sum()/sr,N/sr));m=v+bed"),
])
print('ok')

# the ambience keeps the balance it had under the old mix: 18 LU below the narration mix (mix-musik-80.wav is -17.7 LUFS)
_p=open('final_audio.py',encoding='utf8').read();_a="l,_=lufs(bed);bed*=10**((-32-l)/20)"
if _a in _p:open('final_audio.py','w',encoding='utf8').write(_p.replace(_a,"l,_=lufs(bed);bed*=10**((-35.7-l)/20)   # 18 LU below the mix"))
