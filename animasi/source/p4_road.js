
// ===================== PART 4: the shared road shot (scenes 4, 6, 7), the small room, the name portraits =====================
// The figure ahead is ALWAYS AHEAD.d-RUN.d = 20 m in front of the runner, seen from behind, faceless. Both move by the same trav(),
// and in every road shot the camera is locked sideways with zoom 1, so the gap is identical on screen too.
const D1=mk(),d1=D1.getContext('2d');
const dust7=Array.from({length:70},(_,i)=>({x:rr(-1,1),y:rr(0,1),th:rr(.02,.9),dx:rr(-10,10),dy:rr(8,26),r:rr(1.5,3.5)}));
function finishLine(g,c,zr,lit){const d=zr+RUN.d;if(d<.9||d>140)return;const Yh=(h)=>HY+F*(CH-h)/d,k=F/d,a=lit*cl((d-.9)/.6);
  g.save();g.globalAlpha=a;for(const s of[-1,1]){st(g,Math.max(1.5,.12*k),'#4a5aa8',[[Xd(s*3.7,d,c),Yd(d)],[Xd(s*3.7,d,c),Yh(2.9)]])}
  const x0=Xd(-3.7,d,c),x1=Xd(3.7,d,c),y0=Yh(2.9),y1=Yh(2.3),n=14;for(let i=0;i<n;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#f3f0ff':'#3b3f86';g.fillRect(x0+(x1-x0)*i/n,y0+(y1-y0)*j/2,(x1-x0)/n+1,(y1-y0)/2+1)}
  g.restore();glow(g,(x0+x1)/2,y0,(x1-x0)*.6,[255,214,235],.18*a,(y1-y0)*2)}
function prints(g,c,o){const stride=V/5.2;for(let k=Math.floor((o.pos-3.4)/stride);k*stride<o.pos-.3;k++){const s=k*stride,d=RUN.d-(o.pos-s);if(d<.8)continue;
  const x=Xd(RUN.x+(k%2?.11:-.11),d,c),y=Yd(d),w=F/d*.07,u=cl((o.pos-s)/3.2);glow(g,x,y,w*2.6,ROSE,o.prints*.55*(1-u*.6),w*1.1);disc(g,`rgba(255,200,225,${o.prints*.5*(1-u*.5)})`,x,y,w,w*.45)}}
// o: tw (ambient time), pos (m travelled), ph (stride), amp, lit, ahead 0..1, dis 0..1 (dissolve), rain, pages, dust, bob, heart, blob, finish, prints, look
function roadShot(g,o){const lit=o.lit??1,dis=o.dis||0,ahead=o.ahead??1;
  const c={camx:-.2,zoom:1,bob:3.5*Math.sin(o.tw*TAU*1.3)*(o.bob??1),roll:.006*Math.sin(o.tw*.7)*(o.bob??1)};trav=()=>o.pos;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.fillStyle='#05071f';g.fillRect(0,0,W,H);
  g.translate(540,960+c.bob);g.rotate(c.roll);g.translate(-540,-960);
  sky(g,o.tw,c,lit);road(g,o.tw,c,lit);if(o.finish!=null)finishLine(g,c,o.finish-o.pos,lit);if(o.prints)prints(g,c,o);
  const ax=Xd(AHEAD.x,AHEAD.d,c),ay=Yd(AHEAD.d),ka=F/AHEAD.d*1.75/600,vis=ahead*(1-dis);
  glow(g,ax,ay-30,140,[235,226,255],(.18*(1-dis)+.25*vis)*lit,170);
  if(ahead>0&&dis<1){if(dis<=0){g.save();g.globalAlpha=ahead*lit;runner(g,ax,ay,ka,o.ph+.37,{tall:1.07,heart:0,ahead:1,amp:o.amp??1});g.restore()}
    else{d1.setTransform(1,0,0,1,0,0);d1.clearRect(0,0,W,H);d1.translate(540,960+c.bob);d1.rotate(c.roll);d1.translate(-540,-960);runner(d1,ax,ay,ka,o.ph+.37,{tall:1.07,heart:0,ahead:1,amp:o.amp??1});d1.setTransform(1,0,0,1,0,0);
      g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=ahead*lit*Math.pow(Math.max(0,1-dis),1.6);g.filter=`blur(${(dis*5).toFixed(2)}px)`;g.drawImage(D1,0,0);g.filter='none';g.restore()}}
  if(dis>0&&dis<1.3){const h=600*1.07*ka;for(const p of dust7){const u=(dis-p.th)/.35;if(u<=0||u>=1)continue;glow(g,ax+p.x*14*ka*10+p.dx*u,ay-p.y*h-p.dy*u,p.r*2.2,[240,232,255],.7*Math.sin(Math.PI*u)*lit)}}
  glow(g,ax,ay-24,40,[255,250,255],.35*vis*lit,60);
  drops(g,o.tw,0,lit*(o.rain??1));
  runner(g,Xd(RUN.x,RUN.d,c),Yd(RUN.d),F/RUN.d*1.75/600,o.ph,{heart:o.heart??.3,amp:o.amp??1,blob:o.blob||0});
  const pa=lit*(o.pages??1);if(pa>0)for(const p of pages)page(g,p,o.tw,pa);
  drops(g,o.tw,1,lit*(o.rain??1));if((o.dust??1)>0)motes(g,o.tw,lit*(o.dust??1));drops(g,o.tw,2,.8*lit*(o.rain??1));
  if(o.extra)o.extra(g,c);g.setTransform(1,0,0,1,0,0)}

// ---------- the people whose names keep changing: small round portraits ----------
const NAMES=[
 {hair:'short',hc:'#3a2a2a',skin:'#d9a07a',top:'#f0b84a',bot:'#4f6fa8'},            // the neighbour's child
 {hair:'bun',hc:'#5a3040',skin:'#e8b48e',top:'#e07a9a',bot:'#5a3a50'},              // the cousin
 {hair:'short',hc:'#2e2430',skin:'#c98e6a',top:'#5a7ac0',bot:'#3a3550',glasses:1},  // dad's friend's son
 {hair:'long',hc:'#3a2430',skin:'#dca684',top:'#7ab0a0',bot:'#3a3a4a'}];            // the classmate who "made it"
function portrait(g,x,y,r,P,t,a){if(a<=0||r<2)return;g.save();g.globalAlpha=a;disc(g,'rgba(255,236,246,.95)',x,y,r*1.08);g.beginPath();g.arc(x,y,r,0,TAU);g.clip();
  const q=g.createLinearGradient(0,y-r,0,y+r);q.addColorStop(0,'#ffe6ee');q.addColorStop(1,'#f0c6da');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);
  const s=r*1.55;person(g,{...P,x,y:y+1.47*s-r*.05,s,open:1,smile:.9},t);g.restore();glow(g,x,y,r*1.8,[255,220,235],.22*a)}

// ---------- the small room (scene 4): a desk, something being built slowly, a phone that lights up ----------
function kamar(g,t,o={}){const {blocks=3,phone=0}=o;
  const q=g.createLinearGradient(0,300,0,1500);q.addColorStop(0,'#141236');q.addColorStop(1,'#2e2352');g.fillStyle=q;g.fillRect(-100,-100,W+200,H+200);
  for(let i=0;i<9;i++){g.fillStyle='rgba(180,170,255,.035)';g.fillRect(60+i*120,300,5,1300)}
  const wx=600,wy=640,ww=300,wh=380;rrct(g,'#3a2d5c',wx-14,wy-14,ww+28,wh+28,6);g.save();g.beginPath();g.rect(wx,wy,ww,wh);g.clip();const sk=g.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#0b1236');sk.addColorStop(1,'#283272');g.fillStyle=sk;g.fillRect(wx,wy,ww,wh);
  for(let i=0;i<7;i++){const h=90+((i*61)%170);g.fillStyle='#141b4a';g.fillRect(wx+i*44,wy+wh-h,40,h);for(let k=0;k<6;k++)if((i*5+k)%3!==1){g.fillStyle=`rgba(255,214,160,${.35+.2*Math.sin(t*1.7+i+k)})`;g.fillRect(wx+i*44+8+(k%2)*16,wy+wh-h+14+Math.floor(k/2)*22,7,10)}}
  g.strokeStyle='rgba(176,200,255,.3)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<30;i++){const X=wx+((i*71)%ww),Y=wy+((i*37+t*900*(1+i%3*.3))%(wh+60))-30;g.moveTo(X,Y);g.lineTo(X-3,Y+26)}g.stroke();g.restore();st(g,8,'#3a2d5c',[[wx+ww/2,wy],[wx+ww/2,wy+wh]]);
  // shelf with a few books, a small plant
  rrct(g,'#3a2d5c',90,760,360,14,4);[['#5269b6',60],['#a05a8c',50],['#3f549e',70],['#7f93d6',45]].forEach(([c,h],i)=>rrct(g,c,110+i*34,760-h,28,h,4));
  g.fillStyle='#c98a66';g.beginPath();g.moveTo(330,760);g.lineTo(390,760);g.lineTo(382,720);g.lineTo(338,720);g.fill();for(let k=0;k<5;k++){const an=-Math.PI/2+(k-2)*.45+.05*Math.sin(t*1.2+k);st(g,5,'#6fae7a',[[360,722],[360+46*Math.cos(an),722+46*Math.sin(an)]]);disc(g,'#7fc08a',360+48*Math.cos(an),722+48*Math.sin(an),10,6,an)}
  // desk lamp
  st(g,7,'#8a7ac0',[[880,1290],[860,1150],[920,1090]]);g.fillStyle='#b8a8f0';g.beginPath();g.moveTo(890,1070);g.lineTo(970,1100);g.lineTo(940,1140);g.closePath();g.fill();glow(g,930,1150,330,[255,200,140],.38);glow(g,930,1140,80,[255,230,180],.4)}
function desk(g,t,o={}){const {blocks=3,phone=0}=o;
  rrct(g,'#4a3a6c',60,1290,960,34,8);const f=g.createLinearGradient(0,1320,0,1800);f.addColorStop(0,'#3a2d5c');f.addColorStop(1,'#241c40');g.fillStyle=f;g.fillRect(90,1322,900,480);
  // laptop, back to camera: its light is on the face
  g.fillStyle='#8f86c0';g.beginPath();g.moveTo(360,1290);g.lineTo(560,1290);g.lineTo(548,1150);g.lineTo(372,1150);g.fill();disc(g,'rgba(255,255,255,.35)',460,1220,10);
  // the thing being built slowly: a small block house, one block at a time
  const B=[[700,0],[748,0],[796,0],[724,1],[772,1],[748,2]];B.slice(0,Math.floor(blocks)).forEach(([x,r],i)=>rrct(g,['#e9b98a','#d8846c','#a45a76','#f0b27c','#c98a66','#ff9cc2'][i],x,1290-40-r*40,44,38,5));
  const nb=blocks%1;if(nb>0&&Math.floor(blocks)<B.length){const [x,r]=B[Math.floor(blocks)];g.save();g.globalAlpha=smo(nb*1.4);rrct(g,'#fff2e2',x,1290-40-r*40-60*(1-smo(nb*1.4)),44,38,5);g.restore()}
  // phone flat on the desk: lights up with a friend's photo
  rrct(g,'#2a2438',230,1268,90,20,6);if(phone>0){rrct(g,rgb([255,236,214],phone),236,1270,78,14,4);glow(g,275,1262,120,[255,214,180],.5*phone,60);portrait(g,275,1180,46,NAMES[3],t,phone);for(let k=0;k<3;k++)sparkle(g,215+k*60,1120-((k*23)%30),8,phone*(.5+.5*Math.sin(t*4+k)))}}
