# scene 7 (73.54 - 89.81): the moment the figure ahead dissolves.
# 0 - 3.46 the road: city, wind, rain, footsteps slowing with the runner. 3.46 (77.00): footsteps, wind and city stop DEAD.
# then only a thin rain tail and faint room tone, sinking to almost nothing; 9.14 - 10.30 (82.68 - 83.84) near silence;
# from 10.30 the dissolve: barely-there air. Nothing else.
import numpy as np,subprocess,wave
SR=48000
def bed(dur,seed,rain=.5,city=.62,cars=.2,room=0):
    n=int(SR*dur);r=np.random.default_rng(seed);f=np.fft.rfftfreq(n,1/SR)
    def noise(g):
        x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
    bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
    slow=lambda:(lambda m:m/np.abs(m).max())(np.fft.irfft(np.fft.rfft(r.standard_normal(n))*(f<.45),n))
    out=[]
    for k in (0,1):
        out.append(rain*noise(bp(500,6500,-.5))+city*noise(bp(45,320,-.8))*(1+.35*slow())+cars*noise(bp(180,900,-.6))*(1+.8*slow())+room*noise(bp(60,2500,-1.0)))
    return np.stack(out,1)
def load(name):
    raw=subprocess.run(['ffmpeg','-v','error','-i','bahan/'+name,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,'<f4').reshape(-1,2).astype(float)
def rms(x): return np.sqrt((x**2).mean())+1e-12
def loop(name,dur,off=0.):
    x=load(name);n=int(SR*dur);s=int(off*SR)%len(x);x=np.concatenate([x[s:],x[:s]])
    while len(x)<n: x=np.concatenate([x,x])
    return x[:n]/rms(x[:n])
def put(out,name,t,gain,fade=.01):
    """place a one-shot sample at time t (s); gain is relative to the bed rms"""
    x=load(name)/1.0;x=x/np.abs(x).max();a=int(t*SR)
    if a>=len(out): return
    x=x[:len(out)-a].copy();k=int(fade*SR);
    if k: x[:k]*=np.linspace(0,1,k)[:,None]
    out[a:a+len(x)]+=gain*x
def env(dur,pts):
    """piecewise-linear gain curve from [(t,g),...]"""
    t=np.arange(int(SR*dur))/SR;T,G=zip(*pts);return np.interp(t,T,G)[:,None]
def save(path,x,dur,fin=.4,fout=.25):
    t=np.arange(len(x))/SR;x=x*(np.minimum(1,t/fin)*np.minimum(1,(dur-t)/fout))[:,None]
    x*=.02/np.sqrt((x**2).mean())   # same working level as the reference; final_audio.py sets the real level
    x=np.clip(x,-1,1);w=wave.open(path,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()

def steps(x,times,gain,a=0,b=1e9):
    """one footstep sample per planted foot, cycling through langkah_1..5"""
    for i,t in enumerate(times):
        if a<=t<b: put(x,'langkah_%d.wav'%(i%5+1),t,gain*(.85+.15*((i*7)%3)/2))
def cut(x,t,ms=15):
    """everything after t is gone (fade of a few ms so it does not click)"""
    a=int(t*SR);k=int(ms/1000*SR);x[a:a+k]*=np.linspace(1,0,k)[:,None];x[a+k:]=0;return x

D=16.27;STOP=3.46
run=bed(D,71,rain=.55,city=.5,cars=.25)+.9*loop('kota.wav',D,7.3)   # kota.wav is 20 s long: offset 40 wrapped to 0, the same start as scene 6+loop('angin.wav',D,13.0)*env(D,[(0,.8),(STOP,.9),(D,.9)])
v=lambda t:1-min(1,max(0,(t-2.2)/(STOP-2.2)))**2*(3-2*min(1,max(0,(t-2.2)/(STOP-2.2))))
T=[];p=0;t=0;nxt=0
while t<STOP:
    p+=v(t)*5.2*.001;t+=.001
    if p>=nxt: T.append(t);nxt+=1
steps(run,T,1.0,0,STOP)
run=cut(run,STOP)
quiet=bed(D,72,rain=.4,city=0,cars=0,room=.35)*env(D,[(0,0),(STOP,.55),(STOP+1.5,.25),(8.5,.08),(9.14,.012),(10.3,.012),(11.3,.03),(D,.03)])
x=run+quiet
save('amb7.wav',x,D,fin=.05,fout=.4)
