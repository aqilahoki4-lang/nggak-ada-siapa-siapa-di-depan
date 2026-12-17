// captions + watermark on the joined scenes, one encode pass
// node final.js still t1,t2,.. prefix   |   node final.js render out.mp4
const {createCanvas,GlobalFonts,ImageData}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const W=1080,H=1920,FPS=30,N=+(process.env.SAMPAI||12),CX=470;
const PD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/kerja/',FD='C:/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/';
const START=[0,11.66,19.05,33.40,49.88,61.79,73.54,89.81,99.94,114.30,131.18,147.38,165.49].map(t=>Math.round(t*FPS)),TOTAL=START[N];
const NUN=fs.existsSync('fonts/Nunito-ExtraBold.ttf')&&fs.existsSync('fonts/Nunito-SemiBold.ttf');
if(NUN){GlobalFonts.registerFromPath('fonts/Nunito-ExtraBold.ttf','Cap');GlobalFonts.registerFromPath('fonts/Nunito-SemiBold.ttf','Mark')}
else{GlobalFonts.registerFromPath('C:/Windows/Fonts/Quicksand-Bold.ttf','Cap');GlobalFonts.registerFromPath('C:/Windows/Fonts/Quicksand-Medium.ttf','Mark')}
const SIZE=78,LH=SIZE*1.2,MAXW=790,PINK='#FF8FB1';
const UP={};try{Object.assign(UP,JSON.parse(fs.readFileSync('capup.json','utf8')))}catch{}
const CAPS=fs.readFileSync(FD+'Prompt Final.txt','utf8').split(/\r?\n/).map(l=>l.match(/^(\d\d)\. ([\d.]+)-([\d.]+) \| (.*?)(?: \| highlight: (.*))?$/)).filter(Boolean).map(m=>({n:+m[1],a:+m[2],b:+m[3],text:m[4].trim(),hl:m[5]?.trim()}));
const mc=createCanvas(10,10).getContext('2d');mc.font=`${SIZE}px Cap`;
for(const c of CAPS){let hs=-1,he=-1;if(c.hl){hs=c.text.indexOf(c.hl);if(hs<0)throw Error('highlight not found: '+c.n);he=hs+c.hl.length}
  // words with positions; a word is cut where the highlight starts or ends
  const w=[...c.text.matchAll(/\S+/g)].map(m=>({s:m.index,t:m[0]})),wd=a=>mc.measureText(a.map(x=>x.t).join(' ')).width;let best=null;c.size=SIZE+1;while(!best&&c.size>60){c.size--;mc.font=`${c.size}px Cap`;
  if(wd(w)<=MAXW)best=[w];else for(let i=1;i<w.length;i++){const L=[w.slice(0,i),w.slice(i)],m=Math.max(...L.map(wd));if(m<=MAXW&&(!best||m<best.m)){best=L;best.m=m}}}if(c.size<SIZE)console.log(`caption ${c.n}: ${c.size}px`);
  if(!best)throw Error('does not fit on 2 lines: '+c.n);
  c.lines=best.map(L=>{const t=L.map(x=>x.t).join(' '),s0=L[0].s,runs=[];for(let i=0;i<t.length;i++){const p=s0+i>=hs&&s0+i<he;if(runs.length&&runs.at(-1).p===p)runs.at(-1).t+=t[i];else runs.push({p,t:t[i]})}return {t,runs,w:mc.measureText(t).width}});
  c.up=UP[c.n]||0}
// pre-drawn caption pictures
const PH=600,pic=c=>{if(c.pic)return c.pic;const P=createCanvas(W,PH),g=P.getContext('2d');
  const n=c.lines.length,bw=Math.max(...c.lines.map(l=>l.w)),hh=n*LH/2;
  {const B=createCanvas(W,PH),b=B.getContext('2d');b.filter='blur(46px)';b.fillStyle='rgba(6,9,34,.5)';b.beginPath();b.roundRect(CX-bw/2-34,PH/2-hh-14,bw+68,2*hh+28,60);b.fill();g.globalAlpha=.8;g.drawImage(B,0,0);g.globalAlpha=1}
  g.font=`${c.size}px Cap`;g.textBaseline='alphabetic';c.lines.forEach((l,i)=>{const y=PH/2-hh+LH*(i+.5)+SIZE*.335,x0=CX-l.w/2;
    for(const pass of[0,1,2]){let x=x0,done='';for(const r of l.runs){x=x0+g.measureText(done).width;g.save();if(pass<2){g.shadowColor='rgba(5,8,32,.8)';g.shadowBlur=pass?8:24;g.shadowOffsetY=2;g.fillStyle='rgb(5,8,32)'}else g.fillStyle=r.p?PINK:'#ffffff';g.fillText(r.t,x,y);g.restore();done+=r.t}}});
  return c.pic=P};
const WM=(()=>{const P=createCanvas(W,80),g=P.getContext('2d');g.font='30px Mark';g.letterSpacing='1px';const tw=g.measureText('@pelukpelan').width,hw=28,x=40;g.save();g.shadowColor='rgba(5,8,32,.5)';g.shadowBlur=6;g.fillStyle='rgb(255,143,177)';g.translate(x+hw/2,40.5);const s=16.6;g.beginPath();g.moveTo(0,.9*s);g.bezierCurveTo(-1.4*s,-.07*s,-.9*s,-1.1*s,-.1*s,-.57*s);g.quadraticCurveTo(0,-.47*s,.1*s,-.57*s);g.bezierCurveTo(.9*s,-1.1*s,1.4*s,-.07*s,0,.9*s);g.fill();g.restore();g.save();g.shadowColor='rgba(5,8,32,.5)';g.shadowBlur=6;g.fillStyle='rgb(236,236,242)';g.textBaseline='alphabetic';g.fillText('@pelukpelan',x+hw+12,50);g.restore();return P})();
const WOFF=[];   // the watermark never hides: same place, same opacity in every scene
const eo=u=>1-(1-u)**3;
function overlay(g,t){for(const c of CAPS){if(t<c.a-1e-6||t>=c.b-1e-6)continue;const i=Math.min(1,(t-c.a+1/60)/.2),u=Math.min(1,(c.b-t)/.15);g.save();g.globalAlpha=Math.min(eo(Math.max(0,i)),u);g.drawImage(pic(c),0,470-c.up-PH/2+12*(1-eo(Math.max(0,i))));g.restore();break}let w=1;for(const[a,b]of WOFF)w=Math.min(w,Math.max(0,Math.min(1,Math.max((a-t)/.3,(t-b)/.3))));if(w>0){g.save();g.globalAlpha=w*.58;g.drawImage(WM,0,1320);g.restore()}}
const sc=f=>{let i=0;while(i<N-1&&f>=START[i+1])i++;return i},file=i=>PD+`Scene ${String(i+1).padStart(2,'0')}.mp4`;
const [,,m,x,y]=process.argv;
(async()=>{
if(m==='still'){const{loadImage}=require('@napi-rs/canvas');for(const v of x.split(',')){const f=Math.round(+v*FPS),i=sc(f);execFileSync('ffmpeg',['-v','error','-y','-ss',String(Math.max(0,(f-START[i]-.5)/FPS)),'-i',file(i),'-frames:v','1','_u.png']);const C=createCanvas(W,H),g=C.getContext('2d');g.drawImage(await loadImage(fs.readFileSync('_u.png')),0,0);overlay(g,f/FPS);fs.writeFileSync(y+v+'.png',C.toBuffer('image/png'))}}
else if(m==='render'){
  const enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-i','final_audio.wav','-map','0:v','-map','1:a','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-crf','16','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','320k','-ar','48000','-t',String([0,11.66,19.05,33.40,49.88,61.79,73.54,89.81,99.94,114.30,131.18,147.38,165.49][N]),'-movflags','+faststart',x],{stdio:['pipe','inherit','inherit']});
  const C=createCanvas(W,H),g=C.getContext('2d'),SZ=W*H*4;let f=0;const t0=Date.now();
  const put=async()=>{overlay(g,f/FPS);const d=g.getImageData(0,0,W,H).data;if(!enc.stdin.write(Buffer.from(d.buffer,d.byteOffset,d.byteLength)))await new Promise(r=>enc.stdin.once('drain',r));f++;if(f%150===0||f===TOTAL)console.log(`frame ${f} of ${TOTAL} (${((Date.now()-t0)/1000).toFixed(0)} s)`)};
  for(let i=0;i<N;i++){const need=START[i+1]-START[i];const dec=spawn('ffmpeg',['-v','error','-i',file(i),'-vf','scale=in_color_matrix=bt709:in_range=tv,format=rgba','-f','rawvideo','-'],{stdio:['ignore','pipe','inherit']});let got=0,buf=Buffer.allocUnsafe(SZ),n=0,last=null;
    for await(const ch of dec.stdout){let p=0;while(p<ch.length){const k=Math.min(SZ-n,ch.length-p);ch.copy(buf,n,p,p+k);n+=k;p+=k;if(n===SZ){n=0;if(got<need){last=new ImageData(new Uint8ClampedArray(buf),W,H);g.putImageData(last,0,0);await put();got++}}}}
    if(got<need)console.log(`scene ${i+1}: holding last frame for ${need-got} frames`);while(got<need){g.putImageData(last,0,0);await put();got++}}
  enc.stdin.end();await new Promise((r,j)=>enc.on('close',c=>c?j(Error('ffmpeg '+c)):r()))}
})();
