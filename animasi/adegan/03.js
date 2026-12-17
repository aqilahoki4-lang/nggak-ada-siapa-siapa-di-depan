// Adegan 3: Umur sembilan (11,66 - 15,90). Halaman buku dibalik dari jalan malam -> judul bab "Kalimat itu duluan",
// lalu ruang tamu malam: anak umur sembilan menyodorkan kertas nilai dengan dua tangan, bahu naik karena senang.
// Bu Rina duduk di sofa, digambar penuh (berhijab), wajah lelah tapi lembut. ruangTamu() dan buRina() dipakai Adegan 4.
const A=require('../alat.js'),{CH,W,H,TAU,rng,cl,lerp,ease,out,sine,mix,rgb,ROSE,ICE,CREAM,GOLD,layer,wipe,glow,grad,rect,path,hero,page,dust,drawDust,pageTurn,cam,datar,bayang,jendela}=A;
const CX=540,CY=960,DUR=15.90-11.66,FY=1140; // FY = lantai
const O=layer(),K=layer(),P0=layer(),du=dust(301,60),dl=dust(302,40);let lama=null;

// hijab di atas kepala orang(): dihitung dari rumus orang()/fig() (laugh mati, tanpa jalan): pusat kepala = (x+k*d*.05, y+k*(-lf+.37-1.47))
function hijab(g,o,warna=['#c98aa4','#9a5c80']){const k=(o.s||1)/CH.HK,d=o.d??0,lf=o.duduk!=null?o.duduk-.44:0,hx=o.x+k*d*.05,hy=o.y+k*(o.duduk!=null?-lf+.37-1.47:-1.47);
  g.save();g.translate(hx,hy);g.scale(k,k);g.rotate(o.tilt||0);const ex=d*.04;
  // lubang wajah dipotong dari seluruh kain (tutup kepala + jatuhan ke bahu), jadi wajah tetap terlihat
  g.save();g.beginPath();g.rect(-1,-1,2,2);g.ellipse(ex,.035,.112,.124,0,0,TAU);g.clip('evenodd');
  g.fillStyle=grad(g,0,.05,0,.38,[0,warna[0]],[1,warna[1]]);g.beginPath();g.moveTo(-.19,0);g.quadraticCurveTo(-.28,.2,-.26,.36);g.quadraticCurveTo(0,.42,.26,.36);g.quadraticCurveTo(.28,.2,.19,0);g.fill(); // jatuhan ke bahu
  g.fillStyle=grad(g,0,-.25,0,.2,[0,warna[0]],[1,mix(...warna.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),.4).map(v=>v|0).reduce((s,v)=>s+v.toString(16).padStart(2,'0'),'#')]);
  g.beginPath();g.ellipse(0,-.035,.19,.225,0,0,TAU);g.fill();g.restore(); // cukup tinggi untuk menutup sanggul
  g.strokeStyle='rgba(255,230,240,.35)';g.lineWidth=.012;g.beginPath();g.arc(ex,.035,.118,Math.PI*1.08,Math.PI*1.92);g.stroke();
  g.strokeStyle='rgba(90,40,70,.35)';g.beginPath();g.moveTo(-.16,.14);g.quadraticCurveTo(-.05,.27,.16,.2);g.stroke();g.restore()}
function buRina(g,o){const p={siapa:'bun',top:'#7d6aa8',bot:'#5a4a86',long:1,malam:.12,...o};CH.orang(g,p);hijab(g,p)}

// ruang tamu malam. o: cx,cy,z (kamera), lampu (0..1 hangat), redup
function ruangTamu(g,t,o={}){const {cx=CX,cy=CY,z=1,lampu=1,redup=0}=o,fl=1-.06*Math.sin(t*3.1)*Math.sin(t*7.3);
  datar(g);rect(g,0,0,W,H,'#1c1646');
  cam(g,cx,cy,z,.85);rect(g,-300,-300,W+600,FY+300,grad(g,0,0,0,FY,[0,'#231c58'],[.6,'#3a2c70'],[1,'#4c3680']));
  for(let i=0;i<14;i++)rect(g,-200+i*110,-300,3,FY+300,'rgba(20,10,50,.12)'); // garis wallpaper
  jendela(g,70,330,330,400,t,{sky:['#0d1450','#3c3486'],hujan:.8,bingkai:'#6c5aa6',kotaA:1});
  // tirai bergoyang
  for(const s of[-1,1]){const x=s<0?40:430,sw=12*Math.sin(t*.9+s);g.fillStyle='rgba(150,96,150,.75)';g.beginPath();g.moveTo(x-40,300);g.lineTo(x+40,300);g.quadraticCurveTo(x+30+sw,560,x+50+sw*1.6,780);g.lineTo(x-30+sw*1.6,780);g.quadraticCurveTo(x-40+sw,560,x-40,300);g.fill()}
  rect(g,10,286,470,16,'#8a6ab0',6);
  // jam dinding berdetak
  const jx=880,jy=380;rect(g,jx-62,jy-62,124,124,'#e8dff6',62);glow(g,jx,jy,140,[220,210,255],.18);g.strokeStyle='#5a4a90';g.lineCap='round';for(let i=0;i<12;i++){const a=i*TAU/12;g.lineWidth=i%3?2:4;g.beginPath();g.moveTo(jx+Math.cos(a)*44,jy+Math.sin(a)*44);g.lineTo(jx+Math.cos(a)*52,jy+Math.sin(a)*52);g.stroke()}
  const sd=Math.floor(t)*TAU/60-Math.PI/2+.04*Math.exp(-(t%1)*12)*Math.sin((t%1)*40);g.lineWidth=5;g.beginPath();g.moveTo(jx,jy);g.lineTo(jx+Math.cos(-2.1)*28,jy+Math.sin(-2.1)*28);g.stroke();g.lineWidth=3.5;g.beginPath();g.moveTo(jx,jy);g.lineTo(jx+Math.cos(-.6)*40,jy+Math.sin(-.6)*40);g.stroke();g.strokeStyle='#e06a90';g.lineWidth=2;g.beginPath();g.moveTo(jx,jy);g.lineTo(jx+Math.cos(sd)*48,jy+Math.sin(sd)*48);g.stroke();
  // foto keluarga di dinding
  for(const [x,y,w,h,c] of [[560,330,120,150,'#f2c8a0'],[700,360,90,110,'#b7c8f2'],[600,520,150,96,'#e8b0c8']]){rect(g,x-6,y-6,w+12,h+12,'#c9a878',6);rect(g,x,y,w,h,grad(g,0,y,0,y+h,[0,c],[1,mix([1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),[60,50,110],.5).map(v=>v|0).reduce((s,v)=>s+v.toString(16).padStart(2,'0'),'#')]));g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x+w*.5,y+h*.5,Math.min(w,h)*.18,0,TAU);g.fill()}
  // lantai & karpet
  cam(g,cx,cy,z,1);rect(g,-300,FY,W+600,H-FY+400,grad(g,0,FY,0,H,[0,'#5a3a70'],[1,'#21183f']));rect(g,-300,FY-8,W+600,10,'#7a5a96');
  g.fillStyle='rgba(200,110,150,.35)';g.beginPath();g.ellipse(560,FY+90,470,70,0,0,TAU);g.fill();g.strokeStyle='rgba(255,190,210,.3)';g.lineWidth=4;g.beginPath();g.ellipse(560,FY+90,430,56,0,0,TAU);g.stroke();
  // lampu berdiri, hangat
  const lw=lampu*fl;glow(g,1010,700,520,[255,196,140],.42*lw);rect(g,1004,700,12,FY-700,'#6a4a7a');rect(g,970,FY-10,80,12,'#6a4a7a',5);path(g,[[950,700],[1070,700],[1045,600],[975,600]],rgb(mix([255,226,176],[140,100,120],1-lw)));
  // sofa
  const sx=560,sw2=480;rect(g,sx,820,sw2,190,grad(g,0,820,0,1010,[0,'#8a5a8c'],[1,'#5e3c70']),34);rect(g,sx-30,900,70,240,'#6e4680',26);rect(g,sx+sw2-40,900,70,240,'#6e4680',26);rect(g,sx+10,960,sw2-20,80,'#7c5088',22);for(const k of[0,1])rect(g,sx+30+k*(sw2/2-10),868,sw2/2-50,100,'rgba(255,200,230,.12)',22);
  rect(g,sx+20,1040,14,100,'#3c2850');rect(g,sx+sw2-34,1040,14,100,'#3c2850');
  if(redup>0){datar(g);rect(g,0,0,W,H,`rgba(10,8,40,${redup})`)}}

// anak umur sembilan menyodorkan kertas: utama() menghadap kanan
function anak(g,x,y,s,t,o={}){const {angkat=1,senyum=1,lit=1,kertas=1}=o,b=Math.sin(t*5)*3*angkat,P={chest:[4,-470-14*angkat+b*.3],head:[10,-548-16*angkat+b*.4],tilt:.05,HL:[lerp(-46,78,angkat),lerp(-268,-372,angkat)],HR:[lerp(46,104,angkat),lerp(-268,-362,angkat)],eL:1,eR:-1};
  bayang(g,x,y+2,150*s,.45);hero(g,{x,y,s,t,lit,side:1,face:[12,4],eyes:senyum>.5?'tawa':'tutup',mouth:senyum>.5?'tawa':'datar',pose:P});
  if(kertas>0){const hx=x+lerp(16,92,angkat)*s,hy=y+lerp(-268,-368,angkat)*s-18*s;glow(g,hx,hy,120*s,[255,236,200],.35*kertas*angkat);page(g,hx,hy,110*s,{rot:-.08+.03*Math.sin(t*3),fl:1,sd:9,a:kertas})}}

function kamar(g,t){const z=lerp(1.0,1.07,sine(t/4)),cx=lerp(560,600,sine(t/4)),cy=lerp(930,950,sine(t/4));
  ruangTamu(g,t,{cx,cy,z});cam(g,cx,cy,z,1);
  // Bu Rina: awalnya melihat ke bawah (ponsel di pangkuan), lalu menoleh ke anak
  const tol=ease((t-.4)/1.2),d=lerp(.25,-.55,tol);buRina(g,{x:800,y:FY,s:1.12,t,d,duduk:.44,R:[.08,-.82],L:[-.12,-.84],tilt:lerp(.12,0,tol)});
  glow(g,800+lerp(20,0,tol),FY-300,70,[150,190,255],.25*(1-tol)); // cahaya ponsel
  anak(g,330,FY,.64,t,{angkat:ease((t-.2)/.9)});
  datar(g);drawDust(g,du,t,{c:GOLD,r:7,a:.55,vy:-8,box:[560,300,520,800]});drawDust(g,dl,t,{c:CREAM,r:5,a:.35,vy:-6})}

function frame(t){if(!lama){lama=require('./02.js');const r=lama.frame(lama.DUR-1/30);const q=wipe(P0);q.drawImage(r.L.c,0,0);lama=true}
  const g=wipe(O),fade=ease((t-1.85)/.5);
  if(fade<1)pageTurn(g,P0.c,ease(t/.9),t*1.35,'','Kalimat itu duluan');
  if(fade>0){kamar(wipe(K),t-1.85);datar(g);g.globalAlpha=fade;g.drawImage(K.c,0,0);g.globalAlpha=1}
  return{L:O,post:{bloom:.2,vig:.42,center:[CX,CY]}}}
module.exports={ruangTamu,buRina,hijab,anak,kamar,FY,suara:()=>[],frame};
