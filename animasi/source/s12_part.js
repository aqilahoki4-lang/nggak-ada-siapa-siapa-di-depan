
// ===================== SCENE 12 (Audio Final 147.38 - 165.49): three beats =====================
// A  0.00 - 6.72  "Versi kamu yang nggak lagi ngukur diri pakai penggaris orang lain udah nungguin di situ."
//    A glowing doorframe ruler beside the adult. Its top notch sits just out of reach, with the faint outline of the faceless figure.
//    As the line finishes the adult steps away; the ruler dissolves exactly like the figure did in scene 7 (alpha, blur, dust), never broken.
// B  6.72 - 12.0  "Jadi pelan-pelan aja. Nggak usah buru-buru..."  sitting side by side, the card held to the chest; the child leans in.
// C 12.0 - 18.11  "Dan mulai malam ini, cukupin dirimu sendiri dulu. Peluk dirimu pelan-pelan, ya."
//    The adult turns to face the child, kneels to the child's height and wraps both arms around them; the child's head rests at the heart.
//    From 16.11 everything is frozen except breathing. Dawn: the same small sliver as the end of scene 11. Camera never moves.
const T12=147.38,DUR12=18.11,X10=mk(),x10=X10.getContext('2d'),RL=mk(),rl=RL.getContext('2d'),BX=mk(),bx=BX.getContext('2d');
const TB12=6.72,TC12=12.0,FRZ12=DUR12-2.0;
const RX=600,RTOP=FY8-720,NOTCH=FY8-660;   // ruler x; the out-of-reach notch is 50 px above the adult's head
const dust12=Array.from({length:60},(_,i)=>({y:rr(0,1),th:rr(.02,.9),dx:rr(-12,12),dy:rr(8,26),r:rr(1.5,3.5)}));
function ruler(g,t){const q=g.createLinearGradient(0,RTOP,0,FY8);q.addColorStop(0,'rgba(236,230,255,.85)');q.addColorStop(1,'rgba(200,190,255,.6)');
  glow(g,RX,(RTOP+FY8)/2,300,[220,210,255],.12);g.fillStyle=q;g.fillRect(RX-4,RTOP,8,FY8-RTOP);
  for(let y=FY8-40,k=0;y>RTOP+10;y-=40,k++){g.fillStyle='rgba(236,230,255,.75)';g.fillRect(RX-(k%2?14:22),y-1.5,k%2?14:22,3)}
  // the notch nobody reaches: brighter, and holding the faint faceless figure
  g.fillStyle='rgba(255,250,255,.95)';g.fillRect(RX-34,NOTCH-2,34,4);glow(g,RX-20,NOTCH,40,[255,246,255],.5);
  g.save();g.globalAlpha=.4;runner(g,RX+40,NOTCH+34,.12,0,{amp:0,heart:0,ahead:1});g.restore()}
function beatA(g,t){frontRoad(g,T12+t,{dawn:1});
  const ra=smo((t-.4)/1.0),step=smo((t-4.1)/1.3),dis=1.3*smo((t-4.3)/2.3),ax=lerp(FR8.x,360,step);
  // the child watches from the left, small; never in front
  mc(g,190,FY8,.8,t,{head:1.15,leg:.72,arms:'down',smile:.2,look:.8});
  if(ra>0&&dis<1){rl.setTransform(1,0,0,1,0,0);rl.clearRect(0,0,W,H);
    rl.save();rl.beginPath();rl.rect(0,lerp(FY8,RTOP-60,ra),W,H);rl.clip();ruler(rl,t);rl.restore();
    g.save();g.globalAlpha=Math.pow(Math.max(0,1-dis),1.6);if(dis>0)g.filter=`blur(${(dis*5).toFixed(2)}px)`;g.drawImage(RL,0,0);g.filter='none';g.restore()}
  if(dis>0&&dis<1.3)for(const p of dust12){const u=(dis-p.th)/.35;if(u<=0||u>=1)continue;glow(g,RX+p.dx*u,lerp(FY8,RTOP,p.y)-p.dy*u,p.r*2.2,[240,232,255],.7*Math.sin(Math.PI*u))}
  mc(g,ax,FY8,1.0,t,{arms:'cherish',paper:'nilai',walk:step>0&&step<1?step*2.2:null,smile:lerp(-.1,.4,smo((t-5.2)/.8)),sad:t<4.4?1:0,look:t<4.2?.6:-.8});
  motes(g,T12+t,.25)}
function beatB(g,t){frontRoad(g,T12+t,{dawn:1});
  const lean=smo((t-7.6)/3.4),cx=330;
  g.save();g.translate(cx,FY8);g.rotate(.03+.05*lean);g.translate(-cx,-FY8);mc(g,cx+12*lean,FY8,.8,t,{seat:1,head:1.15,arms:'lap',smile:.6,look:.9});g.restore();
  mc(g,FR8.x,FY8,1.0,t,{seat:1,arms:'cherish',paper:'nilai',smile:.55,look:-.5});
  motes(g,T12+t,.25)}
// profile figure (side view), same body language as mc: white, round head, closed eye, glowing heart. dir: +1 faces right, -1 faces left
function prof(g,x,y,s,t,o){const dir=o.dir,lg=o.leg||1,hk=o.head||1,c=o.crouch||0,br=Math.sin(t*1.7)*1.6,R=62*hk;
  const hipY=lerp(-300*lg,-150,c),hipX=-dir*lerp(0,26,c),lean=dir*(o.lean||0);
  const T=g.createLinearGradient(0,y-560*s,0,y);T.addColorStop(0,'#ffffff');T.addColorStop(.62,'#f1f3ff');T.addColorStop(1,'#cfd8fb');
  const W2=(lx,ly)=>{const ca=Math.cos(lean),sa=Math.sin(lean);return [x+s*(hipX+lx*ca-ly*sa),y+s*(hipY+lx*sa+ly*ca)]};
  const ln=(w,pts)=>{g.strokeStyle=T;g.lineWidth=w*s;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
  const L=(px,py)=>[x+s*px,y+s*py];
  disc(g,'rgba(10,8,30,.4)',x,y,85*s,13*s);
  ln(15,[L(hipX,hipY),L(hipX+dir*lerp(0,-6,c),lerp(-150*lg,-16,c)),L(hipX-dir*lerp(0,80,c),-8)]);                 // back leg: knee to the ground
  ln(15,[L(hipX,hipY),L(hipX+dir*lerp(0,62,c),lerp(-150*lg,-118,c)),L(hipX+dir*lerp(6,66,c),-6)]);ln(13,[L(hipX+dir*lerp(6,66,c),-5),L(hipX+dir*lerp(16,78,c),-5)]);
  const sh=W2(0,-170+br*.6*-1),hd=W2(dir*8,-248-br-(hk-1)*40),hr=W2(dir*12,-108);
  if(o.far)o.far(sh,ln,T);
  g.save();g.translate(...W2(0,0));g.rotate(lean);g.scale(s,s);g.fillStyle=T;g.beginPath();g.roundRect(-18,-176,36,196,17);g.fill();g.restore();
  const hb=1+.05*Math.sin(t*1.7);g.save();g.translate(...hr);g.scale(s*hb*.85,s*hb*.85);const q=g.createLinearGradient(0,-24,0,28);q.addColorStop(0,'#ff9cc2');q.addColorStop(1,'#f4639b');g.fillStyle=q;HEART(g,27);g.restore();
  glow(g,hr[0],hr[1],90*s,ROSE,.3);
  ln(24,[sh,hd]);
  const G=g.createRadialGradient(hd[0]-14*s,hd[1]-18*s,6*s,hd[0],hd[1],R*1.06*s);G.addColorStop(0,'#ffffff');G.addColorStop(.75,'#fbfbff');G.addColorStop(1,'#e6eaff');if(o.rim){g.fillStyle='#1c1950';g.beginPath();g.arc(hd[0],hd[1],R*s+3.5,0,TAU);g.fill()}g.fillStyle=G;g.beginPath();g.arc(hd[0],hd[1],R*s,0,TAU);g.fill();if(o.rim){g.fillStyle='rgba(28,25,80,.07)';g.fill()}
  g.strokeStyle='#9d95dc';g.lineWidth=4.6*s;g.beginPath();g.arc(hd[0]+dir*26*s,hd[1]+6*s,12*s,Math.PI*.15,Math.PI*.85);g.stroke();
  g.strokeStyle='#b39ad8';g.lineWidth=3.6*s;g.beginPath();g.arc(hd[0]+dir*40*s,hd[1]+22*s,7*s,Math.PI*.25,Math.PI*.75);g.stroke();
  disc(g,'rgba(255,150,185,.3)',hd[0]+dir*30*s,hd[1]+24*s,10*s,6*s);
  return {sh,hd,hr,ln,T,W2}}
function beatC(g,t){const tw=Math.min(t,FRZ12);frontRoad(g,T12+tw,{dawn:1});const tb=Math.min(t,FRZ12)+(t>FRZ12?0:0);
  const turn=smo((t-12.6)/.35),cr=smo((t-13.1)/1.5),wrap=smo((t-14.3)/1.4),inC=smo((t-13.4)/1.4);
  const ax=lerp(640,600,cr),cx=lerp(360,ax-150,inC);
  if(turn<1){g.save();g.globalAlpha=1-turn;mc(g,360,FY8,.8,t,{head:1.15,leg:.72,arms:'down',smile:.4,look:.8});mc(g,640,FY8,1.0,t,{arms:'cherish',paper:'nilai',smile:.5,look:-.8});g.restore()}
  if(turn<=0){motes(g,T12+tw,.25);return}
  g.save();g.globalAlpha=turn;
  // adult first (its far arm goes behind the child), then the child, then the adult's near arm over the child's back
  const A=prof(g,ax,FY8,1.0,t,{dir:-1,crouch:cr,lean:.1*cr,far:(sh,ln,T)=>{if(wrap>0){const hd=[lerp(sh[0]+20,cx+26,wrap),lerp(sh[1]+160,FY8-318,wrap)];ln(14,[sh,[lerp(sh[0]+10,(sh[0]+cx)/2+30,wrap),lerp(sh[1]+120,sh[1]+40,wrap)],hd]);g.fillStyle=T;g.beginPath();g.arc(hd[0],hd[1],11,0,TAU);g.fill()}}});
  const C=prof(g,cx,FY8,.8,t,{dir:1,leg:.72,head:1.15,lean:.66*inC,rim:1});
  // the child's arm around the adult
  if(wrap>0)C.ln(13,[C.sh,[lerp(C.sh[0]+10,C.sh[0]+60,wrap),lerp(C.sh[1]+110,C.sh[1]+40,wrap)],[lerp(C.sh[0]+20,ax+44,wrap),lerp(C.sh[1]+150,FY8-290,wrap)]]);
  // the adult's near arm wraps the child's back, the card held in that hand, close
  const h1=[lerp(A.sh[0]-10,cx+30,wrap),lerp(A.sh[1]+150,FY8-245,wrap)];
  A.ln(15,[A.sh,[lerp(A.sh[0]-20,(A.sh[0]+cx)/2+40,wrap),lerp(A.sh[1]+90,FY8-200,wrap)],h1]);g.fillStyle=A.T;g.beginPath();g.arc(h1[0],h1[1],11,0,TAU);g.fill();
  g.save();g.translate(h1[0]-6,h1[1]+34);g.scale(.42,.42);paper(g,'nilai',0,0,t>FRZ12?FRZ12:t,1);g.restore();
  g.restore();if(t<FRZ12)motes(g,T12+tw,.25*(1-smo((t-FRZ12+1.2)/1.2)))}
function view12(g,t){if(t<TB12)return beatA(g,t);if(t<TC12)return beatB(g,t);return beatC(g,t)}
// beats change with a soft dissolve (0.5 s), never a camera move
function shot(g,t){const b=t>=TC12?TC12:t>=TB12?TB12:0,u=b?smo((t-b)/.5):1;view12(g,t);if(u<1){bx.setTransform(1,0,0,1,0,0);view12(bx,b-1e-3-(t-b)*0);g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1-u;g.drawImage(BX,0,0);g.restore()}}
function frame12(t){let prev=0;if(t<.45){frame11(DUR11+t);x10.globalAlpha=1;x10.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>shot(g,t),t,0,.001);if(prev>0){o.globalAlpha=prev;o.drawImage(X10,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame12(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame12(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
