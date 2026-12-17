// Adegan 1: Lari yang tak pernah sampai (0,00 - 5,92). Layar hampir gelap, kalimat duluan; jalan malam menyala pelan,
// sosok putih kecil berlari menjauh (dilihat dari belakang). Jalan ini juga dipakai Adegan 2 (require('./01.js').jalanMalam).
const A=require('../alat.js'),{W,H,TAU,rng,cl,lerp,ease,sine,mix,rgb,ROSE,ICE,CREAM,LILAC,layer,wipe,glow,grad,rect,path,hero,drift,drawDrift,dust,drawDust,mkStars,stars,mkRain,rain,datar,cam,jalan,bayang,mkKota,kota,awan}=A;
const CX=540,CY=960; // pusat proyeksi 9:16
const O=layer(),st=mkStars(101,260,900),hj=mkRain(102,520),du=dust(103,70),pd=drift(104,22,{z0:.9,z1:2.6}),K1=mkKota(105,30,2400),K2=mkKota(106,26,2400);

// ---------- jalan malam: proyeksi sederhana, kamera di belakang tokoh ----------
// o: hy = garis cakrawala, f = fokus, ch = tinggi kamera (m), v = laju maju (m/dtk), lit = terang 0..1
function jalanMalam(g,t,o={}){const {hy=760,f=900,ch=1.6,v=3.2,lit=1,camx=0,zoom=1,hujan=.6,cahayaDepan=0}=o;
  const Y=d=>hy+f*ch/d,X=(x,d)=>CX+f*(x-camx)/d;
  datar(g);g.translate(CX,CY);g.scale(zoom,zoom);g.translate(-CX,-CY);
  // langit
  rect(g,-200,-200,W+400,hy+260,grad(g,0,0,0,hy,[0,'#070a2c'],[.55,'#17195a'],[1,'#3a2a78']));stars(g,st,t,camx*40,.9*lit+.1);
  glow(g,820,300,260,[200,212,255],.32*lit);g.fillStyle='#eef1ff';g.beginPath();g.arc(820,300,38,0,TAU);g.fill();
  for(let i=0;i<6;i++)awan(g,((i*330+t*14)%1600)-260,180+((i*97)%380),lerp(.7,1.3,(i*.41)%1),`rgba(110,96,190,${.18*lit+.04})`);
  kota(g,K1,t,{y:hy+6,c:'#16174c',hs:.55,dim:.7*lit,span:2400,cx:camx*60});kota(g,K2,t,{y:hy+10,c:'#1d1f5c',hs:.35,dim:.9*lit,span:2400,cx:camx*90+700});
  glow(g,CX,hy,700,[150,120,240],.22*lit,160);
  // tanah dan jalan
  rect(g,-200,hy,W+400,H-hy+400,grad(g,0,hy,0,H,[0,'#221f62'],[1,'#0c0f36']));
  const rw=3.4;path(g,[[X(-rw,.6),Y(.6)],[X(rw,.6),Y(.6)],[X(rw,400),Y(400)],[X(-rw,400),Y(400)]],grad(g,0,hy,0,H,[0,'#2a2a72'],[1,'#151848']));
  // garis tengah bergerak (rasa lari)
  for(let k=0;k<30;k++){const z0=((k*3-v*t)%90+90)%90+.8,z1=z0+1.4;if(z0<4)continue;/* garis terlalu dekat kamera jadi coreng besar: lewati */g.fillStyle=`rgba(190,190,255,${.28*lit*cl((40-z0)/30)})`;g.beginPath();g.moveTo(X(-.08,z0),Y(z0));g.lineTo(X(.08,z0),Y(z0));g.lineTo(X(.08,z1),Y(z1));g.lineTo(X(-.08,z1),Y(z1));g.fill()}
  // tiang lampu kiri-kanan, bergerak mendekat
  const L=[];for(let k=0;k<12;k++)for(const s of[-1,1]){const d=((k*9+(s>0?4.5:0)-v*t)%108+108)%108+1.2;L.push([d,s])}L.sort((a,b)=>b[0]-a[0]);
  for(const [d,s] of L){const x=X(s*4.4,d),yb=Y(d),yt=hy+f*(ch-4.6)/d,k=f/d,a=lit*cl((d-1.2)/1.5)*cl((100-d)/40);if(a<=.01)continue;g.save();g.globalAlpha*=a;g.strokeStyle='#38428e';g.lineCap='round';g.lineWidth=Math.max(1,.09*k);g.beginPath();g.moveTo(x,yb);g.lineTo(x,yt);g.lineTo(x-s*.6*k,yt);g.stroke();
    g.fillStyle='#f1f3ff';g.beginPath();g.ellipse(x-s*.7*k,yt+.05*k,.2*k,.08*k,0,0,TAU);g.fill();g.restore();glow(g,x-s*.7*k,yt+.1*k,1.3*k,[205,214,255],.45*a);glow(g,x-s*1.1*k,yb,1.8*k,[170,180,255],.2*a,.35*k)}
  // cahaya jauh di depan (Adegan 2: noda cahaya, belum jadi sosok)
  if(cahayaDepan>0){const p=.85+.15*Math.sin(t*2.1);glow(g,CX,hy-8,90,[235,226,255],.6*cahayaDepan*p,120);glow(g,CX,hy-8,30,[255,245,255],.8*cahayaDepan*p,46)}
  datar(g);return{Y,X}}

// tokoh berlari menjauh: utama() + kepala ditutup bulatan putih polos (tampak belakang)
function pelari(g,x,y,s,t,o={}){const {lit=1,ph=t*1.55}=o,P=jalan(ph%1,{lean:10});P.HL=[P.HL[0]*1.3,P.HL[1]-30];P.HR=[P.HR[0]*1.3,P.HR[1]-30];
  bayang(g,x,y+2,130*s,.5);hero(g,{x,y,s,t,lit,pose:P,glowA:.9});
  const hx=x+P.head[0]*s,hy2=y+(P.head[1]-10)*s,r=61*s,G=g.createRadialGradient(hx-r*.25,hy2-r*.3,r*.1,hx,hy2,r*1.05);G.addColorStop(0,'#ffffff');G.addColorStop(.75,'#f6f7ff');G.addColorStop(1,'#dfe4fb');g.fillStyle=G;g.beginPath();g.arc(hx,hy2,r*1.01,0,TAU);g.fill();
  glow(g,x,y-330*s,150*s,ROSE,.22*lit)} // hati berpendar tembus dari belakang

function frame(t){const g=wipe(O);const buka=ease((t-.5)/1.9),zoom=lerp(1.16,1.0,sine(t/5.92));
  jalanMalam(g,t,{lit:buka,zoom,hujan:.5});
  // tokoh kecil di tengah jalan, kamera mengikuti: posisi layar tetap
  g.save();g.translate(CX,CY);g.scale(zoom,zoom);g.translate(-CX,-CY);pelari(g,CX,1110,.42,t,{lit:.4+.6*buka});g.restore();
  // lapis depan: hujan tipis, halaman melayang, debu
  rain(g,hj,t,0,.55*buka);rain(g,hj,t,1,.4*buka);drawDrift(g,pd,t,{size:34,vy:30,vx:-18,a:.55*buka,avoid:[CX,950,260],glowA:.12});drawDust(g,du,t,{c:CREAM,r:6,a:.5*buka,vy:-10});
  // kalimat duluan: layar hampir gelap di awal
  const gelap=1-buka;if(gelap>0)rect(g,0,0,W,H,`rgba(3,4,18,${.92*gelap})`);
  return{L:O,post:{bloom:.2,vig:.5,center:[CX,CY]}}}
module.exports={jalanMalam,pelari,suara:()=>[],frame};
