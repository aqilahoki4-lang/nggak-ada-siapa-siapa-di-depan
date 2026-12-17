# Audio Final at unity gain + one continuous ambience bed (~-32 LUFS) from the scenes' own sound
import numpy as np,subprocess,sys,os,re
sr=48000;PD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/kerja/';FD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/'
NS=int(os.environ.get('SAMPAI','12'))
S=[0,11.66,19.05,33.40,49.88,61.79,73.54,89.81,99.94,114.30,131.18,147.38,165.49]
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
def lufs(x):
    r=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype('<f4').tobytes(),capture_output=True).stderr.decode(errors='ignore')
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',r)[-1])
N=int(round(S[NS]*sr));bed=np.zeros((N,2));X=int(.6*sr)  # half of the crossfade
for i in range(NS):
    p=PD+f'Scene {i+1:02d}.mp4'
    if not os.path.exists(p): print('MISSING',p);continue
    a,b=int(round(S[i]*sr)),int(round(S[i+1]*sr));x=rd(p);n=b-a;e=int(.32*sr)
    x=x[:n]; core=x[e:len(x)-e]                       # drop each scene's own fade in/out
    need_l=e+(X if i else 0);need_r=n-(len(x)-e)+(X if i<NS-1 else 0)
    y=np.concatenate([core[1:need_l+1][::-1],core,core[-need_r-1:-1][::-1]])   # mirrored edges, so the sound never dips
    w=np.ones(len(y));r=np.sin(np.linspace(0,np.pi/2,2*X))
    if i: w[:2*X]=r
    if i<NS-1: w[-2*X:]=r[::-1]
    s=a-(X if i else 0);bed[s:s+len(y)]+=y*w[:,None]
k=np.ones(N);k[:sr//2]=np.linspace(0,1,sr//2);k[-int(1.2*sr):]=np.linspace(1,0,int(1.2*sr));bed*=k[:,None]
l,_=lufs(bed);bed*=10**((-35.7-l)/20)   # 18 LU below the mix
v=rd(FD+'02 Audio/mix-musik-80.wav');v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N]
# mix-musik-80.wav (48 kHz 24-bit, -17.7 LUFS, -1.5 dBTP) is summed at unity: never normalised, limited or compressed.
# Only where mix + ambience would pass -2.6 dBFS is the AMBIENCE turned down, for a few ms is the AMBIENCE turned down, for a few ms,
# so the AAC export keeps its true peak under -1 dBFS without touching the master.
lim=10**(-2.6/20);need=np.clip((lim-np.abs(v))/np.maximum(np.abs(bed),1e-9),0,1).min(1)
B=240;nb=-(-N//B);q=np.pad(need,(0,nb*B-N),constant_values=1).reshape(nb,B).min(1)   # 5 ms blocks
q=np.min([np.roll(q,k) for k in range(-3,4)],0)   # each dip widened by 15 ms on either side
gb=np.minimum(np.convolve(np.repeat(q,B),np.ones(480)/480,'same'),np.repeat(np.min([np.roll(q,k) for k in range(-1,2)],0),B))[:N];bed*=gb[:,None]
print('ambience turned down at %.2f s of %.0f s'%((gb<.99).sum()/sr,N/sr));m=v+bed
print('bed',lufs(bed),'| Audio Final',lufs(v),'| mix',lufs(m),'max',abs(m).max())
for t in S[1:NS]:
    q=lambda a,b:20*np.log10(np.sqrt((bed[int(a*sr):int(b*sr)]**2).mean())+1e-9);print('join %.1f: before %.1f at %.1f after %.1f dB'%(t,q(t-1.6,t-.6),q(t-.3,t+.3),q(t+.6,t+1.6)))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-c:a','pcm_s24le','final_audio.wav'],input=m.astype('<f4').tobytes(),check=True)
