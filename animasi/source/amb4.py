# scene 4 (33.40 - 49.88): the small room (room tone, rain on the window, a drawer, cloth), then the road from 42.14 (local 8.74):
# city bed, wind rising while the figure runs, footsteps on every planted foot (5.2 steps/s).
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

D=16.48;TR=8.74
room=bed(D,41,rain=.3,city=.08,cars=.03,room=.5)*env(D,[(0,1),(TR-.3,1),(TR+.2,0),(D,0)])
room+=.4*loop('jangkrik.wav',D,4.0)*env(D,[(0,1),(TR-.3,1),(TR+.2,0),(D,0)])
put(room,'laci.wav',1.2,.5);put(room,'kain_1.wav',5.3,.6);put(room,'kain_3.wav',6.6,.5)
road=bed(D,42,rain=.55,city=.5,cars=.25)+.9*loop('kota.wav',D,12.0)+loop('angin.wav',D,5.0)*env(D,[(0,.2),(TR+1,.35),(D,.85)])
road*=env(D,[(0,0),(TR-.2,0),(TR+.3,1),(D,1)])
steps(road,[TR+k/5.2 for k in range(200)],1.0,TR,D)
x=room+road
save('amb4.wav',x,D,fin=.5)
