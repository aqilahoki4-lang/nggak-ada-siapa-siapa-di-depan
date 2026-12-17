// Scene 1 "Nggak Ada Siapa-Siapa di Depan" (0 - 11.66): long wet night road. The white figure runs away from camera;
// far ahead, at a fixed distance, a slightly taller, brighter, faceless figure. The caption lands first, the picture resolves under it.
// node scene1.js still <t> <out.png>   |   node scene1.js range <f0> <f1>  (raw rgba to stdout)
const { createCanvas } = require('@napi-rs/canvas');
const W=1080,H=1920,FPS=30,DUR=11.66,TAU=Math.PI*2;
let seed=91; const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const rr=(a,b)=>a+(b-a)*R(), pick=a=>a[Math.floor(R()*a.length)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,s)=>a+(b-a)*s;
const ease=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)}, sine=x=>.5-.5*Math.cos(Math.PI*cl(x));
const mixc=(a,b,s)=>a.map((v,i)=>lerp(v,b[i],s)), rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const ROSE=[255,120,170], ICE=[170,196,255], CREAM=[255,232,205], LILAC=[190,170,255];
function glow(g,x,y,rx,c,a,ry=rx){if(a<=.003||rx<1)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,ry/rx);
  const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,rgb(c,a));q.addColorStop(.25,rgb(c,a*.55));q.addColorStop(.55,rgb(c,a*.17));q.addColorStop(1,rgb(c,0));g.fillStyle=q;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()}

// ---------- road world: camera behind the runner, moving with them ----------
const HY=760,F=900,CH=1.6,V=4.2;          // horizon, focal length, camera height (m), running speed (m/s)
const RUN={x:-.7,d:4}, AHEAD={x:.3,d:24}; // both move at the same speed: the distance between them never changes
function view(t){return {camx:-.2,zoom:lerp(1.12,1,sine(t/5.4)),bob:3.5*Math.sin(t*TAU*1.3),roll:.006*Math.sin(t*.7)}}
let trav=t=>V*t;   // metres travelled; later scenes replace it (slowing down, stopping)
const Yd=d=>HY+F*CH/d, Xd=(x,d,c)=>540+F*(x-c.camx)/d;
const stars=Array.from({length:240},()=>({x:rr(-60,W+60),y:rr(-80,HY-60),r:rr(.6,2.2),ph:rr(0,TAU),f:rr(.5,2)}));
function skyline(n,h0,h1,col,win){const L=[];let x=-320;while(x<W+320){const w=rr(48,130),h=rr(h0,h1),ws=[];
  for(let yy=14;yy<h-10;yy+=22)for(let xx=10;xx<w-10;xx+=18)if(R()<win)ws.push({x:xx,y:yy,c:pick([ICE,CREAM,ICE,ROSE]),ph:rr(0,TAU),k:R()});
  L.push({x,w,h,ws});x+=w+rr(0,10)}return {L,col}}
const SK=[skyline(0,140,330,'#151848',.10),skyline(1,70,200,'#1c1e58',.16)];
const clouds=Array.from({length:8},(_,i)=>({x:rr(-200,W),y:rr(90,560),s:rr(.7,1.4),v:rr(6,16),b:Array.from({length:5},()=>[rr(-120,120),rr(-22,22),rr(50,110)])}));
function sky(g,t,c,lit){
  const q=g.createLinearGradient(0,-200,0,HY);q.addColorStop(0,'#060927');q.addColorStop(.55,'#161957');q.addColorStop(1,'#3b2b7a');g.fillStyle=q;g.fillRect(-200,-200,W+400,HY+260);
  for(const s of stars){g.fillStyle=`rgba(225,230,255,${(.35+.45*Math.sin(t*s.f+s.ph)**2)*lit})`;g.beginPath();g.arc(s.x-c.camx*30,s.y,s.r,0,TAU);g.fill()}
  glow(g,860,190,280,[200,212,255],.3*lit);g.fillStyle=rgb([238,241,255],.4+.6*lit);g.beginPath();g.arc(860,190,40,0,TAU);g.fill();
  for(const k of clouds){const x=((k.x+k.v*t+300)%(W+600))-300-c.camx*45;for(const b of k.b){g.fillStyle=`rgba(112,96,192,${.12*lit+.03})`;g.beginPath();g.ellipse(x+b[0]*k.s,k.y+b[1]*k.s,b[2]*k.s,b[2]*k.s*.42,0,0,TAU);g.fill()}}
  SK.forEach((S,i)=>{const px=-c.camx*(i?70:40);for(const b of S.L){const x=b.x+px,y=HY+8-b.h;g.fillStyle=S.col;g.fillRect(x,y,b.w,b.h+12);
    for(const w of b.ws){const a=(w.k<.15?.35+.35*Math.sin(t*3+w.ph):.55)*lit;g.fillStyle=rgb(w.c,a*(i?.55:.4));g.fillRect(x+w.x,y+w.y,8,11)}}});
  glow(g,540,HY,720,[150,120,240],.22*lit,160)}
function road(g,t,c,lit){
  const q=g.createLinearGradient(0,HY,0,H);q.addColorStop(0,'#221f62');q.addColorStop(1,'#0b0e34');g.fillStyle=q;g.fillRect(-200,HY,W+400,H);
  const rw=3.4,P=[[-rw,.6],[rw,.6],[rw,400],[-rw,400]];g.beginPath();P.forEach(([x,d],i)=>g[i?'lineTo':'moveTo'](Xd(x,d,c),Yd(d)));g.closePath();
  const r=g.createLinearGradient(0,HY,0,H);r.addColorStop(0,'#2b2a73');r.addColorStop(1,'#141746');g.fillStyle=r;g.fill();
  for(const s of[-1,1]){g.strokeStyle='rgba(120,130,220,.25)';g.lineWidth=2;g.beginPath();g.moveTo(Xd(s*rw,.8,c),Yd(.8));g.lineTo(Xd(s*rw,400,c),Yd(400));g.stroke()}
  for(let k=0;k<30;k++){const z0=((k*3-trav(t))%90+90)%90+.8,z1=z0+1.4;if(z0<4)continue;
    g.fillStyle=`rgba(190,190,255,${.28*lit*cl((40-z0)/30)})`;g.beginPath();g.moveTo(Xd(-.08,z0,c),Yd(z0));g.lineTo(Xd(.08,z0,c),Yd(z0));g.lineTo(Xd(.08,z1,c),Yd(z1));g.lineTo(Xd(-.08,z1,c),Yd(z1));g.fill()}
  const L=[];for(let k=0;k<12;k++)for(const s of[-1,1])L.push([((k*9+(s>0?4.5:0)-trav(t))%108+108)%108+1.2,s]);L.sort((a,b)=>b[0]-a[0]);
  for(const [d,s] of L){const x=Xd(s*4.4,d,c),yb=Yd(d),yt=HY+F*(CH-4.6)/d,k=F/d,a=lit*cl((d-1.2)/1.5)*cl((100-d)/40);if(a<=.01)continue;
    glow(g,x-s*1.1*k,yb+.2*k,1.1*k,[170,180,255],.18*a,2.6*k); // wet reflection on the road
    g.save();g.globalAlpha=a;g.strokeStyle='#38428e';g.lineCap='round';g.lineWidth=Math.max(1,.09*k);g.beginPath();g.moveTo(x,yb);g.lineTo(x,yt);g.lineTo(x-s*.6*k,yt);g.stroke();
    g.fillStyle='#f1f3ff';g.beginPath();g.ellipse(x-s*.7*k,yt+.05*k,.2*k,.08*k,0,0,TAU);g.fill();g.restore();
    glow(g,x-s*.7*k,yt+.1*k,1.3*k,[205,214,255],.45*a);glow(g,x-s*1.1*k,yb,1.8*k,[170,180,255],.2*a,.35*k)}}

// ---------- the white figure, seen from behind (no face: the back of the head is a plain white disc) ----------
function runner(g,x,y,s,ph,o={}){const {heart=.3,tall=1,ahead=0,amp=1,blob=0}=o,b=-Math.abs(Math.sin(ph*TAU))*14*amp,hipY=-300+b,shY=-470+b,hdY=-548+b;
  g.save();g.translate(x,y);g.fillStyle='rgba(5,8,28,.45)';g.beginPath();g.ellipse(0,0,80*s,13*s,0,0,TAU);g.fill();g.scale(s,s*tall);g.lineCap='round';g.lineJoin='round';
  const T=g.createLinearGradient(0,hdY-60,0,0);T.addColorStop(0,'#ffffff');T.addColorStop(.62,'#f1f3ff');T.addColorStop(1,'#cfd8fb');
  const ln=(w,pts,col)=>{g.strokeStyle=col||T;g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
  const legs=[-1,1].map(sx=>{const u=Math.sin(ph*TAU+(sx>0?Math.PI:0)),l=Math.max(0,u)*amp;return {sx,l}}).sort((a,b)=>b.l-a.l); // lifted leg is further from camera
  for(const {sx,l} of legs){const col=l>.2?'#c9d0f4':null,kn=[sx*(15-5*l),hipY+145-l*95],ft=[sx*(13-6*l),-l*165];ln(16,[[sx*10,hipY],kn,ft],col);g.fillStyle=col||'#dfe4fb';g.beginPath();g.ellipse(ft[0],ft[1]+4,11,8+l*6,0,0,TAU);g.fill()}
  for(const sx of[-1,1]){const v=Math.sin(ph*TAU+(sx>0?0:Math.PI))*amp,sh=[sx*28,shY+8],el=[sx*52,shY+84-v*34],hd=[sx*(36-8*v),shY+142-v*95];ln(14,[sh,el,hd],v>0?'#d7ddf8':null);g.fillStyle='#eef1ff';g.beginPath();g.arc(hd[0],hd[1],10,0,TAU);g.fill()}
  g.fillStyle=T;g.beginPath();g.roundRect(-19,shY-8,38,hipY-shY+24,17);g.fill();g.beginPath();g.ellipse(0,shY+4,32,14,0,0,TAU);g.fill();
  const hp=g.createRadialGradient(0,shY+62,2,0,shY+62,34);hp.addColorStop(0,`rgba(255,140,185,${heart*1.6})`);hp.addColorStop(1,'rgba(255,140,185,0)');g.fillStyle=hp;g.fillRect(-34,shY+28,68,68); // heart showing through the back
  if(blob>0){const q=g.createRadialGradient(0,hipY-40,2,0,hipY-40,36+10*blob);q.addColorStop(0,`rgba(26,14,52,${.75*blob})`);q.addColorStop(1,'rgba(26,14,52,0)');g.fillStyle=q;g.fillRect(-50,hipY-90,100,100)}
  ln(24,[[0,shY],[0,hdY+45]]);
  const G=g.createRadialGradient(-12,hdY-18,6,0,hdY,66);G.addColorStop(0,'#ffffff');G.addColorStop(.75,ahead?'#ffffff':'#f8f9ff');G.addColorStop(1,ahead?'#f2eeff':'#e2e7fd');g.fillStyle=G;g.beginPath();g.arc(0,hdY,62,0,TAU);g.fill();
  g.restore();glow(g,x,y+(shY+62)*s*tall,90*s,ROSE,heart)}

// ---------- drifting pages, rain, dust ----------
const pages=Array.from({length:18},(_,i)=>({x:rr(0,W),y:rr(0,H),z:rr(.55,1.4),vx:rr(-28,-8),vy:rr(22,48),r:rr(0,TAU),sp:rr(-.9,.9),fl:rr(.6,1.4),ph:rr(0,TAU)}));
function page(g,p,t,a){const z=p.z,x=((p.x+p.vx*t*z+60*Math.sin(t*.6+p.ph))%(W+240)+W+240)%(W+240)-120,y=((p.y+p.vy*t*z)%(H+240)+H+240)%(H+240)-120;
  let al=a*lerp(.35,.8,(z-.55)/.85)*(1-.85*cl(1-Math.hypot((x-430)/210,(y-930)/430))); // keep clear of the runner
  if(al<=.01)return;const w=34*z,h=w*1.34,tw=Math.cos(t*p.fl+p.ph);glow(g,x,y,h*1.4,[255,196,224],.12*al);
  g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(p.r+p.sp*t);g.scale(Math.sign(tw||1)*Math.max(.2,Math.abs(tw)),1);
  g.fillStyle='#f6f1fb';g.fillRect(-w/2,-h/2,w,h);g.strokeStyle='rgba(138,126,190,.55)';g.lineWidth=Math.max(.8,h*.025);for(let i=0;i<5;i++){const yy=-h*.32+i*h*.16;g.beginPath();g.moveTo(-w*.34,yy);g.lineTo(w*(i===4?0:.34),yy);g.stroke()}g.restore()}
const rain=Array.from({length:320},(_,i)=>({x:rr(-60,W+160),y:rr(0,2200),l:i%3,v:rr(.9,1.15)}));
function drops(g,t,l,a){const L=[34,58,96][l],Vv=[1050,1500,2100][l];g.strokeStyle=`rgba(176,200,255,${[.2,.24,.2][l]*a})`;g.lineWidth=[1.4,2,2.8][l];g.lineCap='round';g.beginPath();for(const d of rain)if(d.l===l){const y=(d.y+Vv*d.v*t)%2200-140,x=d.x-y*.07;g.moveTo(x,y);g.lineTo(x-L*.07,y+L)}g.stroke()}
const dust=Array.from({length:70},()=>({x:rr(0,W),y:rr(0,H),r:rr(1.5,4.5),ph:rr(0,TAU),v:rr(6,16)}));
function motes(g,t,a){for(const d of dust){const y=((d.y-d.v*t)%H+H)%H,x=d.x+14*Math.sin(t*.5+d.ph);glow(g,x,y,d.r*3,CREAM,.35*a*(.5+.5*Math.sin(t*1.3+d.ph)))}}

// ---------- frame ----------
const mk=()=>createCanvas(W,H),A=mk(),O=mk();const [a,o]=[A,O].map(c=>c.getContext('2d'));
function frame(t){
  const c=view(t),lit=ease((t-.25)/2.3),blur=14*(1-ease((t-.2)/2.4)),ah=ease((t-5.6)/2.6);
  a.setTransform(1,0,0,1,0,0);a.globalAlpha=1;a.filter='none';a.fillStyle='#05071f';a.fillRect(0,0,W,H);
  a.translate(540,960+c.bob);a.rotate(c.roll);a.scale(c.zoom,c.zoom);a.translate(-540,-960);
  sky(a,t,c,lit);road(a,t,c,lit);
  glow(a,Xd(AHEAD.x,AHEAD.d,c),Yd(AHEAD.d)-30,140,[235,226,255],(.18+.25*ah)*lit,170); // light ahead: a smudge first, then the figure
  const ka=F/AHEAD.d*1.75/600;a.save();a.globalAlpha=ah*lit;runner(a,Xd(AHEAD.x,AHEAD.d,c),Yd(AHEAD.d),ka,t*2.6+.37,{tall:1.07,heart:.0,ahead:1});a.restore();
  glow(a,Xd(AHEAD.x,AHEAD.d,c),Yd(AHEAD.d)-24,40,[255,250,255],.35*ah*lit,60);
  drops(a,t,0,lit);
  const ks=F/RUN.d*1.75/600;runner(a,Xd(RUN.x,RUN.d,c),Yd(RUN.d),ks,t*2.6,{heart:.22+.1*lit});
  for(const p of pages)page(a,p,t,lit);drops(a,t,1,lit);motes(a,t,lit);drops(a,t,2,.8*lit);
  a.setTransform(1,0,0,1,0,0);
  o.globalAlpha=1;o.filter=blur>.4?`blur(${blur}px)`:'none';o.drawImage(A,0,0);o.filter='none';
  const Vg=o.createRadialGradient(540,900,560,540,960,1250);Vg.addColorStop(0,'rgba(4,7,24,0)');Vg.addColorStop(1,'rgba(4,7,24,.62)');o.fillStyle=Vg;o.fillRect(0,0,W,H);
  if(lit<1){o.fillStyle=`rgba(3,4,18,${.9*(1-lit)})`;o.fillRect(0,0,W,H)} // the sentence lands on near-black first
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){const t0=Date.now();const cv=frame(+x);fs.writeFileSync(y,cv.toBuffer('image/png'));console.log('ms',Date.now()-t0)}
else if(m==='range'){for(let i=+x;i<+y;i++){frame(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
