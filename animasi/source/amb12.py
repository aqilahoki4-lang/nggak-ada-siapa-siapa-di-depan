# scene 12 (147.38 - 165.49): the quietest bed of the film, sinking slowly. Ruler beat, sitting beat, hug beat. Nothing gets louder.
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
def save(path,x,dur,fin=.4,fout=.25,level=1.):
    t=np.arange(len(x))/SR;x=x*(np.minimum(1,t/fin)*np.minimum(1,(dur-t)/fout))[:,None]
    x*=.02*level/np.sqrt((x**2).mean())   # same working level as the reference; final_audio.py sets the real level
    x=np.clip(x,-1,1);w=wave.open(path,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()

D=18.11
x=bed(D,121,rain=0,city=.04,cars=.01,room=.3)+.22*loop('jangkrik.wav',D,40.0)
x*=env(D,[(0,1),(10,.9),(D,.75)])
put(x,'langkah_2.wav',4.2,.12);put(x,'langkah_3.wav',4.75,.1)   # the step away from the ruler
for i,t0 in enumerate([4.5,5.2,5.9]): put(x,'lembar_%d.wav'%(i+2),t0,.1)   # the ruler dissolving
put(x,'kain_2.wav',6.9,.16);put(x,'kain_1.wav',13.1,.18);put(x,'kain_3.wav',14.3,.2)   # sitting; kneeling; the arms wrap
save('amb12.wav',x,D,fin=.4,fout=.6,level=.3)
