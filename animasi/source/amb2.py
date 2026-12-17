# scene 2 (11.66 - 19.05): living room at night: room tone, rain on the window, crickets; paper as the report card is lifted; ONE clock tick (13.56); cloth as Bu Rina turns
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

D=7.39
x=bed(D,21,rain=.35,city=.12,cars=.05,room=.45)
x+=.6*loop('jangkrik.wav',D,2.0)
put(x,'kertas_2.wav',1.0,.9)
put(x,'detik_1.wav',1.9,1.6,fade=0)   # the only clock tick in the film
put(x,'kain_1.wav',2.6,.7)
put(x,'lembar_3.wav',5.7,.45)
save('amb2.wav',x,D,fin=.5)
