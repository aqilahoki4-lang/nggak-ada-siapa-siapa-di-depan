
// ===================== PART 2: home (living room, dining table) and the people in it =====================
const st=(g,w,c,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
const rrct=(g,c,x,y,w,h,r)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const disc=(g,c,x,y,rx,ry=rx,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()};
function HEART(g,s){g.beginPath();g.moveTo(0,.9*s);g.bezierCurveTo(-1.4*s,-.07*s,-.9*s,-1.1*s,-.1*s,-.57*s);g.quadraticCurveTo(0,-.47*s,.1*s,-.57*s);g.bezierCurveTo(.9*s,-1.1*s,1.4*s,-.07*s,0,.9*s);g.fill()}
const smo=x=>{x=cl(x);return x*x*(3-2*x)};

// ---------- other people: drawn in full, with faces; never cruel ----------
// P: x,y = feet (px); s = px per metre; seat; skin, top, top2, bot; hair: hijab|short|long|bun|kid; hc; look -1..1; smile 0..1; talk 0..1;
//    arms: down|lap|phone|trophy|gesture|tray; glasses; head (head size factor); open (eyes open)
function person(g,P,t){
  const sd=P.seat?1:0,br=.006*Math.sin(t*1.6+P.x*.01),hk=P.head||1,hip=sd?-.47:-.82,sh=(sd?-.97:-1.3)+br,hy=(sd?-1.13:-1.47)+br*1.3-(hk-1)*.08,hx=(P.look||0)*.035,r=.15*hk;
  g.save();g.translate(P.x,P.y);g.scale(P.s,P.s);g.lineCap=g.lineJoin='round';
  disc(g,'rgba(20,10,30,.35)',0,0,.34,.05);
  const dk=mixc(hex(P.bot),[20,14,40],.3);
  if(sd){for(const k of[-1,1]){st(g,.11,P.bot,[[k*.09,hip],[k*.14,hip-.02],[k*.13,-.04]]);rrct(g,'#3a2a3c',k*.13-.06,-.06,.12,.06,.03)}}
  else{for(const k of[-1,1]){st(g,.1,P.bot,[[k*.07,hip],[k*.08,-.04]]);rrct(g,'#3a2a3c',k*.08-.06,-.06,.12,.06,.03)}}
  if(P.hair==='long'){disc(g,P.hc,hx,hy+.08,.2*hk,.26*hk)}
  if(P.hair==='hijab'){g.fillStyle=P.hc;g.beginPath();g.ellipse(hx,hy+.02,.2*hk,.215*hk,0,0,TAU);g.fill();g.beginPath();g.moveTo(hx-.19*hk,hy+.06);g.quadraticCurveTo(-.3,sh+.2,-.24,sh+.34);g.quadraticCurveTo(0,sh+.42,.24,sh+.34);g.quadraticCurveTo(.3,sh+.2,hx+.19*hk,hy+.06);g.fill()}
  const G=g.createLinearGradient(0,sh,0,hip);G.addColorStop(0,P.top);G.addColorStop(1,P.top2||P.top);g.fillStyle=G;
  const hem=P.dress?(sd?hip+.05:-.12):hip+.05,hw=P.dress?.27:.21;
  g.beginPath();g.moveTo(-.1,sh-.04);g.quadraticCurveTo(-.2,sh-.02,-.2,sh+.13);g.lineTo(-hw,hem);g.quadraticCurveTo(0,hem+.04,hw,hem);g.lineTo(.2,sh+.13);g.quadraticCurveTo(.2,sh-.02,.1,sh-.04);g.closePath();g.fill();
  if(P.hair==='hijab'){g.fillStyle=P.hc;g.beginPath();g.moveTo(-.2,sh+.02);g.quadraticCurveTo(0,sh+.4,.2,sh+.02);g.quadraticCurveTo(0,sh-.08,-.2,sh+.02);g.fill()}
  const arm=(k,pts)=>{st(g,.085,P.top2||P.top,[[k*.18,sh+.05],...pts.slice(0,-1)]);const h=pts.at(-1);st(g,.075,P.skin,[pts.at(-2),h]);disc(g,P.skin,h[0],h[1],.04)};
  const a=P.arms||'down',w=Math.sin(t*3.2);
  if(a==='lap'){arm(-1,[[-.23,sh+.28],[-.09,hip-.02]]);arm(1,[[.23,sh+.28],[.09,hip-.02]])}
  else if(a==='phone'||a==='show'){const px=a==='show'?.3:0,py=a==='show'?sh+.2:sh+.36;arm(-1,[[-.2,sh+.3],[px-.05,py+.03]]);arm(1,[[.22,sh+.28],[px+.05,py+.03]]);
    g.save();g.translate(px,py-.02);g.rotate(a==='show'?-.15:.1);rrct(g,'#2a2438',-.045,-.08,.09,.16,.015);rrct(g,a==='show'?'#ffe2c4':'#c4d4ff',-.037,-.07,.074,.135,.01);if(a==='show'){disc(g,'#c98e6a',0,-.03,.022);disc(g,'#4a3a5a',0,.02,.03,.025)}g.restore();
    P.glowAt=[px,py-.02]}
  else if(a==='trophy'){arm(-1,[[-.2,sh+.12],[-.07,sh-.05]]);arm(1,[[.2,sh+.12],[.07,sh-.05]]);g.fillStyle='#f2c14e';g.beginPath();g.moveTo(-.09,sh-.2);g.lineTo(.09,sh-.2);g.quadraticCurveTo(.08,sh-.04,0,sh-.03);g.quadraticCurveTo(-.08,sh-.04,-.09,sh-.2);g.fill();rrct(g,'#d9a23a',-.05,sh-.04,.1,.06,.01);g.strokeStyle='#f2c14e';g.lineWidth=.02;for(const k of[-1,1]){g.beginPath();g.arc(k*.1,sh-.15,.035,k>0?-1.5:1.6,k>0?1.5:4.7);g.stroke()}P.glowAt=[0,sh-.12]}
  else if(a==='gesture'){arm(-1,[[-.23,sh+.28],[-.1,hip-.02]]);arm(1,[[.27,sh+.2],[.2+.03*w,sh+.05+.03*w]])}
  else if(a==='tray'){arm(-1,[[-.2,sh+.25],[-.14,sh+.32]]);arm(1,[[.2,sh+.25],[.14,sh+.32]]);rrct(g,'#c98a66',-.24,sh+.3,.48,.03,.01);for(const k of[-.1,.08]){rrct(g,'#f4e6dc',k-.035,sh+.22,.07,.08,.01)}}
  else{arm(-1,[[-.23,sh+.3],[-.22,sh+.52]]);arm(1,[[.23,sh+.3],[.22,sh+.52]])}
  st(g,.09,P.skin,[[0,sh],[hx,hy+.1]]);
  if(P.hair!=='hijab')disc(g,P.skin,hx,hy,r);
  const fx=hx+(P.look||0)*.045;
  if(P.hair==='hijab'){disc(g,P.skin,fx*.7,hy+.015,.118*hk,.135*hk);g.strokeStyle=mixc(hex(P.hc),[255,255,255],.25).map?rgb(mixc(hex(P.hc),[255,255,255],.25)):P.hc;g.lineWidth=.018;g.beginPath();g.ellipse(fx*.7,hy+.015,.124*hk,.142*hk,0,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  else{g.fillStyle=P.hc;g.beginPath();
    if(P.hair==='bun'){disc(g,P.hc,hx-.03,hy-.16*hk,.075);g.beginPath();g.arc(hx,hy-.02,r*1.04,Math.PI*.85,TAU*.99);g.quadraticCurveTo(hx+.05,hy-.07,hx-r,hy+.04)}
    else if(P.hair==='long'){g.arc(hx,hy-.02,r*1.05,Math.PI*.9,TAU*1.02);g.quadraticCurveTo(fx,hy-.11,hx-r*.9,hy+.02)}
    else{g.arc(hx,hy-.025,r*1.03,Math.PI*.95,TAU*1.03);g.quadraticCurveTo(fx+.03,hy-.1,hx-r,hy-.01)}
    g.fill()}
  const ey=hy+.01*hk,ex=.048*hk;
  if(P.open){for(const k of[-1,1]){disc(g,'#2e2236',fx+k*ex,ey,.019*hk,.022*hk);disc(g,'#fff',fx+k*ex+.006,ey-.008,.006)}}
  else{g.strokeStyle='#5a3a48';g.lineWidth=.014;for(const k of[-1,1]){g.beginPath();g.arc(fx+k*ex,ey-.006,.024*hk,.35,2.8);g.stroke()}}
  g.strokeStyle=rgb(mixc(hex(P.hair==='hijab'?'#5a3a48':P.hc),[40,20,30],.3));g.lineWidth=.011;for(const k of[-1,1]){g.beginPath();g.moveTo(fx+k*ex-.022,ey-.045);g.quadraticCurveTo(fx+k*ex,ey-.055-(P.smile||0)*.006,fx+k*ex+.022,ey-.045);g.stroke()}
  if(P.glasses){g.strokeStyle='#2e2236';g.lineWidth=.009;for(const k of[-1,1]){g.beginPath();g.arc(fx+k*ex,ey,.034*hk,0,TAU);g.stroke()}st(g,.008,'#2e2236',[[fx-ex+.034,ey],[fx+ex-.034,ey]])}
  disc(g,'rgba(240,120,130,.32)',fx-.075*hk,ey+.045,.025);disc(g,'rgba(240,120,130,.32)',fx+.075*hk,ey+.045,.025);
  const my=hy+.07*hk,tk=(P.talk||0)*(.5+.5*Math.sin(t*13+P.x));
  if(tk>.08){disc(g,'#8a3040',fx,my,.026,.008+.018*tk);disc(g,'#e07a86',fx,my+.008*tk,.014,.005*tk)}
  else{g.strokeStyle='#8a3f4c';g.lineWidth=.013;g.beginPath();g.arc(fx,my-.022-.01*(1-(P.smile||0)),.03,.5+(1-(P.smile||0))*.5,2.64-(1-(P.smile||0))*.5);g.stroke()}
  const ga=P.glowAt;g.restore();if(ga&&(P.arms==='phone'||P.arms==='show'))glow(g,P.x+ga[0]*P.s,P.y+ga[1]*P.s,.25*P.s,P.arms==='show'?[255,220,180]:[170,196,255],.45);
  if(ga&&P.arms==='trophy')glow(g,P.x+ga[0]*P.s,P.y+ga[1]*P.s,.2*P.s,[255,214,120],.5);P.glowAt=null}
const hex=h=>typeof h==='string'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h;

// ---------- the main character as a child / teenager, seen from the front (same white rig, eyes closed, pink heart) ----------
// o: arms raise|hold|down|behind|lap; lift 0..1 (raise amount); paper nilai|env3; sad 0..1; seat; head; blob {p: 1 throat .. 0 chest .. -1 stomach, r, a}
function mc(g,x,y,s,t,o={}){
  const br=Math.sin(t*1.7)*1.6,hk=o.head||1,sd=o.seat?1:0,lg=o.leg||1,hipY=sd?-235:-300*lg,shY=(sd?-405:hipY-170)-br*.6,hdY=shY-78-br-(hk-1)*40,R=62*hk,lift=o.lift??0;
  g.save();g.translate(x,y);g.scale(s,s);g.lineCap=g.lineJoin='round';
  disc(g,'rgba(10,8,30,.4)',0,0,85,13);
  const T=g.createLinearGradient(0,hdY-60,0,0);T.addColorStop(0,'#ffffff');T.addColorStop(.62,'#f1f3ff');T.addColorStop(1,'#cfd8fb');
  const ln=(w,pts,c=T)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};
  if(sd){for(const k of[-1,1]){ln(30,[[k*12,hipY+2],[k*30,hipY+12]]);g.fillStyle=T;g.beginPath();g.arc(k*30,hipY+12,17,0,TAU);g.fill();ln(16,[[k*30,hipY+14],[k*28,-4]]);ln(13,[[k*28,-3],[k*38,-3]])}}
  else{for(const k of[-1,1]){const wl=o.walk!=null?Math.max(0,Math.sin(o.walk*TAU+(k>0?Math.PI:0)))*28:0;ln(15,[[k*7,hipY],[k*12,-150*lg-wl*.8],[k*15,-6-wl]]);ln(13,[[k*15,-5-wl],[k*24,-5-wl]])}}
  const arms=o.arms||'down',hand=(k,e,h)=>{ln(14,[[k*24,shY+10],e,h]);g.fillStyle=T;g.beginPath();g.arc(h[0],h[1],11,0,TAU);g.fill()};
  const P=o.paper,PX=lerp(70,150,lift),PY=lerp(shY+215,shY+30,lift);
  if(arms==='behind'){hand(-1,[-40,shY+90],[-18,shY+150]);hand(1,[40,shY+90],[18,shY+150])}
  g.fillStyle=T;g.beginPath();g.roundRect(-17,shY-6,34,hipY-shY+20,16);g.fill();g.beginPath();g.moveTo(-9,shY-3);g.lineTo(9,shY-3);g.quadraticCurveTo(22,shY+16,30,shY+40);g.lineTo(17,shY+64);g.lineTo(-17,shY+64);g.lineTo(-30,shY+40);g.quadraticCurveTo(-22,shY+16,-9,shY-3);g.fill();
  // the dark object: rises to the throat, is swallowed, settles in the stomach
  if(o.blob&&o.blob.a>0){const b=o.blob,by=b.p>=0?lerp(shY+70,shY-8,b.p):lerp(shY+70,hipY-30,-b.p),rr2=b.r||22;g.save();for(let i=0;i<3;i++){const q=g.createRadialGradient(0,by,1,0,by,rr2*(1.7-i*.35));q.addColorStop(0,`rgba(26,14,52,${.85*b.a})`);q.addColorStop(.7,`rgba(40,22,80,${.55*b.a})`);q.addColorStop(1,'rgba(40,22,80,0)');g.fillStyle=q;g.beginPath();for(let k=0;k<=24;k++){const an=k/24*TAU,w=rr2*(1.15-i*.25)*(1+.12*Math.sin(an*3+t*2.4+i));g.lineTo(w*Math.cos(an),by+w*.85*Math.sin(an))}g.fill()}g.restore()}
  else{const hb=1+.05*Math.sin(t*2.6),yy=shY+62;g.save();g.translate(0,yy);g.scale(hb,hb);const q=g.createLinearGradient(0,-24,0,28);q.addColorStop(0,'#ff9cc2');q.addColorStop(1,'#f4639b');g.fillStyle=q;HEART(g,27);g.restore()}
  if(o.blob&&o.blob.a>0&&o.blob.p<.7){const yy=shY+62,hb=.9;g.save();g.translate(0,yy+(o.blob.p<0?0:12));g.scale(hb,hb);g.globalAlpha=.85;g.fillStyle='#f4639b';HEART(g,22);g.restore()}
  ln(24,[[0,shY],[0,hdY+45]]);
  if(arms==='raise'||arms==='hold'){hand(1,[lerp(48,85,lift),lerp(shY+120,shY+70,lift)],[PX-38,PY+12]);
    if(P)paper(g,P,PX,PY,t,lift);hand(-1,[lerp(-20,30,lift),lerp(shY+125,shY+105,lift)],[PX+36,PY+18])}
  else if(arms==='cherish'){if(P){g.save();g.translate(0,shY+104);g.rotate(-.05);paper(g,P,0,0,t,1);g.restore()}hand(1,[60,shY+150],[60,shY+100]);if(!o.oneHand)hand(-1,[-60,shY+150],[-60,shY+108])}   // held to the chest, like something valuable
  else if(arms==='reach'){hand(-1,[-72,shY+78],[-130,shY+126]);hand(1,[44,shY+92],[48,shY+170])}
  else if(arms==='down'){hand(-1,[-44,shY+92],[-48,shY+170]);hand(1,[44,shY+92],[48,shY+170])}
  else if(arms==='lap'){hand(-1,[-40,shY+90],[-16,hipY-6]);hand(1,[40,shY+90],[16,hipY-6])}
  const G=g.createRadialGradient(-14,hdY-18,6,0,hdY,R*1.06);G.addColorStop(0,'#ffffff');G.addColorStop(.75,'#fbfbff');G.addColorStop(1,'#e6eaff');g.fillStyle=G;g.beginPath();g.arc(0,hdY,R,0,TAU);g.fill();
  const sad=o.sad||0,lk=(o.look||0)*10;g.strokeStyle='#9d95dc';g.lineWidth=4.6;for(const k of[-23,23]){g.beginPath();g.arc(lk+k,hdY+6+sad*5,12.5-sad*3,Math.PI*.15,Math.PI*.85);g.stroke();if(sad>.5){g.lineWidth=3.6;g.beginPath();g.moveTo(lk+k*1.45,hdY-10);g.lineTo(lk+k*.55,hdY-19);g.stroke();g.lineWidth=4.6}}
  const sm=o.smile??.3;g.strokeStyle='#b39ad8';g.lineWidth=3.6;g.beginPath();if(sm>0)g.arc(lk,hdY+20,9,Math.PI*.25,Math.PI*.75);else{g.moveTo(lk-7,hdY+34);g.lineTo(lk+7,hdY+34)}g.stroke();
  disc(g,'rgba(255,150,185,.28)',lk-38,hdY+22,10,6);disc(g,'rgba(255,150,185,.28)',lk+38,hdY+22,10,6);
  g.restore();if(!(o.blob&&o.blob.a>.6))glow(g,x,y+(shY+62)*s,90*s,ROSE,.28);
  if(o.blob&&o.blob.a>0)glow(g,x,y+(shY+62)*s,60*s,ROSE,.12)}
function paper(g,P,x,y,t,lift){g.save();g.translate(x,y);g.rotate(lerp(.25,-.06,lift)+.02*Math.sin(t*2));
  if(P==='env3'){[[-18,-14,-.12],[0,0,.04],[16,12,.14]].forEach(([dx,dy,a])=>{g.save();g.translate(dx,dy);g.rotate(a);rrct(g,'#f3ead8',-70,-46,140,92,6);g.strokeStyle='rgba(150,120,110,.6)';g.lineWidth=3;g.beginPath();g.moveTo(-70,-46);g.lineTo(0,6);g.lineTo(70,-46);g.stroke();g.fillStyle='#e8a0a8';g.beginPath();g.arc(48,24,9,0,TAU);g.fill();g.restore()});g.restore();return}
  rrct(g,'#fbf8f2',-62,-82,124,164,6);g.strokeStyle='rgba(120,110,170,.55)';g.lineWidth=3.2;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-46,-50+i*20);g.lineTo(i%2?30:44,-50+i*20);g.stroke()}
  g.strokeStyle='#ef6f98';g.lineWidth=5;g.beginPath();g.arc(28,-58,17,0,TAU);g.stroke();g.beginPath();g.moveTo(20,-58);g.lineTo(27,-50);g.lineTo(38,-66);g.stroke();g.restore();
  glow(g,x,y,90,[255,240,220],.12*lift)}

// thought bubble with the neighbour's child holding a trophy (proud, smiling: nobody here is unkind)
function bubble(g,x,y,R,a,t,from,inner){if(a<=0)return;g.save();g.globalAlpha=a;
  for(let i=0;i<3;i++){const u=(i+1)/4;disc(g,'rgba(255,242,248,.92)',lerp(from[0],x,u),lerp(from[1],y+R*.8,u),8+i*7)}
  g.beginPath();for(let k=0;k<11;k++){const an=k/11*TAU,b=R*(1+.08*Math.sin(t*1.5+k));g.moveTo(x+b*.9*Math.cos(an)+R*.35,y+b*.75*Math.sin(an));g.arc(x+b*.9*Math.cos(an),y+b*.75*Math.sin(an),R*.35,0,TAU)}g.fillStyle='rgba(255,242,248,.94)';g.fill();
  disc(g,'rgba(255,242,248,.94)',x,y,R*.95,R*.8);g.save();g.beginPath();g.ellipse(x,y,R*.98,R*.82,0,0,TAU);g.clip();
  const q=g.createLinearGradient(0,y-R,0,y+R);q.addColorStop(0,'#ffe6ee');q.addColorStop(1,'#f6d2e2');g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);
  inner(g);g.restore();g.restore();glow(g,x,y,R*1.4,[255,220,235],.18*a)}
function sparkle(g,x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#fff2c2';g.beginPath();for(let k=0;k<8;k++){const an=k*Math.PI/4,r=k%2?s*.3:s;g.lineTo(x+r*Math.cos(an),y+r*Math.sin(an))}g.fill();g.restore();glow(g,x,y,s*2.2,[255,230,160],.4*a)}

// ---------- the living room (night, rain on the window, warm lamp) ----------
const FY=1500,PXM=520;                      // floor line, px per metre for people
const wdrops=Array.from({length:40},()=>({x:rr(0,1),y:rr(0,1),v:rr(.05,.3),l:rr(.03,.12)}));
const motesH=Array.from({length:40},()=>({x:rr(0,W),y:rr(500,1700),r:rr(1.5,4),ph:rr(0,TAU),v:rr(5,14)}));
function clockFace(g,x,y,r,sec){disc(g,'rgba(10,6,20,.4)',x+3,y+4,r+8);disc(g,'#d69a6a',x,y,r+8);disc(g,'#f6e6d6',x,y,r);
  for(let i=0;i<12;i++)disc(g,'#8a4c48',x+r*.82*Math.sin(i*TAU/12),y-r*.82*Math.cos(i*TAU/12),i%3?2.5:4.5);
  st(g,7,'#5d3038',[[x,y],[x+r*.4*Math.sin(TAU*.62),y-r*.4*Math.cos(TAU*.62)]]);st(g,5,'#5d3038',[[x,y],[x+r*.65*Math.sin(TAU*.08),y-r*.65*Math.cos(TAU*.08)]]);
  st(g,2.5,'#e0566a',[[x,y],[x+r*.78*Math.sin(sec*TAU/60),y-r*.78*Math.cos(sec*TAU/60)]]);disc(g,'#e0566a',x,y,5)}
function livingRoom(g,t,o={}){const {sec=12,door=0,warm=1}=o;
  const q=g.createLinearGradient(0,300,0,FY);q.addColorStop(0,'#1e1640');q.addColorStop(.6,'#3a2550');q.addColorStop(1,'#56304e');g.fillStyle=q;g.fillRect(-100,-100,W+200,FY+100);
  for(let i=0;i<12;i++){g.fillStyle='rgba(255,190,160,.035)';g.fillRect(i*96+20,300,6,FY-300)}
  const f=g.createLinearGradient(0,FY,0,H);f.addColorStop(0,'#4a2a40');f.addColorStop(1,'#26163a');g.fillStyle=f;g.fillRect(-100,FY,W+200,H-FY+100);rrct(g,'#2c1a38',-100,FY-14,W+200,16,0);
  for(let i=0;i<9;i++){g.fillStyle='rgba(20,10,30,.25)';g.fillRect(-100,FY+40+i*i*6,W+200,2)}
  disc(g,'#6c3550',600,1660,420,90);disc(g,'#8a4660',600,1660,370,72);disc(g,'#6c3550',600,1660,320,58);
  // window: night sky, rain on the glass
  const wx=70,wy=640,ww=330,wh=420;rrct(g,'#4a2a40',wx-16,wy-16,ww+32,wh+32,6);g.save();g.beginPath();g.rect(wx,wy,ww,wh);g.clip();
  const sk=g.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#0b1236');sk.addColorStop(1,'#263070');g.fillStyle=sk;g.fillRect(wx,wy,ww,wh);
  disc(g,'#eef1ff',wx+230,wy+100,30);glow(g,wx+230,wy+100,110,[200,212,255],.3);for(let i=0;i<7;i++){const h=60+((i*53)%120);g.fillStyle='#141b4a';g.fillRect(wx+i*50,wy+wh-h,46,h);for(let k=0;k<4;k++)if((i*7+k)%3===0){g.fillStyle='rgba(255,214,160,.5)';g.fillRect(wx+i*50+10+(k%2)*18,wy+wh-h+12+k*16,7,9)}}
  g.strokeStyle='rgba(176,200,255,.35)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<40;i++){const X=wx+((i*71)%ww),Y=wy+((i*37+t*900*(1+i%3*.3))%(wh+60))-30;g.moveTo(X,Y);g.lineTo(X-3,Y+26)}g.stroke();
  for(const d of wdrops){const y=((d.y+d.v*t)%1.1)-.05,X=wx+d.x*ww,Y=wy+y*wh;st(g,2.2,'rgba(200,215,255,.28)',[[X,Y-d.l*wh],[X,Y]]);disc(g,'rgba(214,226,255,.55)',X,Y,3,4)}
  g.restore();st(g,10,'#4a2a40',[[wx+ww/2,wy],[wx+ww/2,wy+wh]]);st(g,10,'#4a2a40',[[wx,wy+wh/2],[wx+ww,wy+wh/2]]);
  for(const s of[-1,1]){const cx=s<0?wx-10:wx+ww+10;g.fillStyle='#8a4660';g.beginPath();g.moveTo(cx-s*0,wy-40);for(let k=0;k<=10;k++){const yy=wy-40+k*(wh+90)/10;g.lineTo(cx+s*(40+14*Math.sin(t*1.4+k*.7)),yy)}g.lineTo(cx-s*30,wy+wh+50);g.lineTo(cx-s*30,wy-40);g.fill()}
  rrct(g,'#c98a66',wx-60,wy-52,ww+120,10,4);
  // door (scene 3: guests arrive)
  if(door>0){const dx=o.doorX||420,dy=780,dw=190,dh=FY-dy;rrct(g,'#4a2a40',dx-12,dy-12,dw+24,dh+12,4);g.fillStyle='#160f2a';g.fillRect(dx,dy,dw,dh);glow(g,dx+dw/2,dy+dh*.4,200,[255,200,150],.2*door);g.fillStyle='#6c3a4c';g.beginPath();g.moveTo(dx,dy);g.lineTo(dx+dw*(1-.75*door),dy+20*door);g.lineTo(dx+dw*(1-.75*door),FY-10*door);g.lineTo(dx,FY);g.fill()}
  // photos, clock
  for(const[x,y,w,h,k]of[[620,700,110,140,0],[760,690,90,90,1],[640,880,90,110,2]]){rrct(g,'#d69a6a',x-6,y-6,w+12,h+12,4);rrct(g,'#5d3a4e',x,y,w,h,3);if(k===1){g.save();g.translate(x+w/2,y+h/2+6);g.fillStyle='#f08a9c';HEART(g,22);g.restore()}else{disc(g,'#e9b08a',x+w*.35,y+h*.45,14);disc(g,'#d8846c',x+w*.68,y+h*.5,12);g.fillStyle='#8a5a7a';g.fillRect(x+w*.15,y+h*.62,w*.7,h*.38)}}
  clockFace(g,530,720,58,sec);
  // floor lamp
  st(g,8,'#c98a66',[[1000,FY-6],[1000,1000]]);disc(g,'#c98a66',1000,FY-4,50,9);g.fillStyle='#ffd9a0';g.beginPath();g.moveTo(950,1010);g.lineTo(1050,1010);g.lineTo(1030,930);g.lineTo(970,930);g.fill();
  glow(g,1000,980,420,[255,170,90],.42*warm);glow(g,1000,980,120,[255,220,160],.45*warm);
  // sofa
  rrct(g,'#7d3f63',560,1110,520,190,40);rrct(g,'#96506e',540,1250,560,140,30);rrct(g,'#7d3f63',520,1220,70,200,30);rrct(g,'#e0937c',600,1180,90,90,24);
  // side table, tea with steam
  rrct(g,'#5a2f48',120,1330,170,14,6);st(g,8,'#5a2f48',[[140,1340],[132,FY]]);st(g,8,'#5a2f48',[[270,1340],[278,FY]]);
  g.fillStyle='#f6dcc0';g.beginPath();g.moveTo(180,1300);g.lineTo(222,1300);g.quadraticCurveTo(220,1330,201,1330);g.quadraticCurveTo(182,1330,180,1300);g.fill();
  for(const k of[-6,6]){g.beginPath();for(let i=0;i<=12;i++){const u=i/12;g.lineTo(201+k+8*Math.sin(u*6-t*3+k)*u,1296-u*80)}const sq=g.createLinearGradient(0,1296,0,1216);sq.addColorStop(0,'rgba(255,240,225,0)');sq.addColorStop(.35,'rgba(255,240,225,.45)');sq.addColorStop(1,'rgba(255,240,225,0)');g.strokeStyle=sq;g.lineWidth=4;g.stroke()}}
function homeMotes(g,t,a=1){for(const d of motesH){const y=((d.y-d.v*t-500)%1200+1200)%1200+500,x=d.x+12*Math.sin(t*.5+d.ph);glow(g,x,y,d.r*3,[255,214,160],.35*a*(.5+.5*Math.sin(t*1.3+d.ph)))}}

// ---------- the dining table (scene 3, age 13) ----------
function diningRoom(g,t){
  const q=g.createLinearGradient(0,300,0,1500);q.addColorStop(0,'#1c1540');q.addColorStop(1,'#4a2a4c');g.fillStyle=q;g.fillRect(-100,-100,W+200,H+200);
  for(let i=0;i<14;i++){g.fillStyle='rgba(255,190,160,.03)';g.fillRect(i*82,300,4,1300)}
  // cabinet with plates
  rrct(g,'#3c2440',760,820,280,420,10);for(let i=0;i<3;i++){rrct(g,'#2a1834',780,840+i*130,240,110,6);for(let k=0;k<3;k++)disc(g,'#d8c8d8',820+k*80,900+i*130,26,26)}
  // hanging lamp, swinging slightly
  const sw=.035*Math.sin(t*1.1),lx=540+Math.sin(sw)*560,ly=380+560*Math.cos(sw);st(g,3,'#2c1a38',[[540,-20],[lx,ly-40]]);
  g.fillStyle='#c98a66';g.beginPath();g.moveTo(lx-80,ly+10);g.quadraticCurveTo(lx,ly-70,lx+80,ly+10);g.fill();disc(g,'#ffe2b0',lx,ly+12,30,10);
  const c=g.createLinearGradient(0,ly,0,1500);c.addColorStop(0,'rgba(255,200,130,.22)');c.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=c;g.beginPath();g.moveTo(lx-60,ly+14);g.lineTo(lx+60,ly+14);g.lineTo(lx+520,1520);g.lineTo(lx-520,1520);g.fill();
  glow(g,lx,ly+20,320,[255,180,100],.45);glow(g,lx,ly+20,90,[255,230,170],.5)}
function diningTable(g,t){rrct(g,'#5a3048',420,1330,640,40,10);const tc=g.createLinearGradient(0,1360,0,1760);tc.addColorStop(0,'#e7c8c8');tc.addColorStop(1,'#a8849c');g.fillStyle=tc;g.beginPath();g.moveTo(420,1350);g.lineTo(1060,1350);g.lineTo(1075,1760);g.lineTo(405,1760);g.fill();
  for(let i=0;i<10;i++){g.fillStyle='rgba(120,80,110,.12)';g.fillRect(430+i*64,1360,4,400)}
  for(const[x,c]of[[520,'#f4e6dc'],[680,'#f4e6dc'],[830,'#f4e6dc'],[970,'#f6dcc0']]){disc(g,'rgba(60,30,50,.3)',x,1352,62,12);g.fillStyle=c;g.beginPath();g.moveTo(x-58,1318);g.lineTo(x+58,1318);g.quadraticCurveTo(x+52,1352,x,1354);g.quadraticCurveTo(x-52,1352,x-58,1318);g.fill();disc(g,'#fffaf2',x,1318,52,10);
    for(const k of[-10,10]){g.beginPath();for(let i=0;i<=12;i++){const u=i/12;g.lineTo(x+k+9*Math.sin(u*6-t*2.6+k+x)*u,1310-u*90)}const sq=g.createLinearGradient(0,1310,0,1220);sq.addColorStop(0,'rgba(255,240,225,0)');sq.addColorStop(.35,'rgba(255,240,225,.4)');sq.addColorStop(1,'rgba(255,240,225,0)');g.strokeStyle=sq;g.lineWidth=4;g.stroke()}}}
