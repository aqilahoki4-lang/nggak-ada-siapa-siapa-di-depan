// Adegan 2: Lawan tanpa wajah (5,92 - 11,66). Jalan yang sama, kamera rendah. Jauh di depan hanya noda cahaya,
// belum jadi sosok. Tokoh berlari; jarak ke cahaya itu tidak mengecil (cahaya diam di layar, kamera ikut tokoh).
const A=require('../alat.js'),{W,H,cl,lerp,ease,sine,CREAM,layer,wipe,rect,drift,drawDrift,dust,drawDust,mkRain,rain}=A;
const {jalanMalam,pelari}=require('./01.js');
const CX=540,CY=960,DUR=11.66-5.92;
const O=layer(),hj=mkRain(201,560),du=dust(202,80),pd=drift(203,26,{z0:.8,z1:2.4});
function frame(t){const g=wipe(O);const zoom=lerp(1.0,1.08,sine(t/DUR)),cd=ease((t-.6)/1.8),camx=.12*Math.sin(t*.6);
  jalanMalam(g,t+5.92,{hy:700,ch:1.05,/* cakrawala di atas kepala tokoh agar noda cahaya di depan tidak tertutup */v:4.2,zoom,camx,cahayaDepan:cd});
  g.save();g.translate(CX,CY);g.scale(zoom,zoom);g.translate(-CX,-CY);pelari(g,CX,1125,.56,t+5.92,{ph:(t+5.92)*1.7});g.restore();
  rain(g,hj,t,0,.6);rain(g,hj,t,1,.45);rain(g,hj,t,2,.25);
  drawDrift(g,pd,t,{size:40,vy:36,vx:-60,a:.6,avoid:[CX,900,300],glowA:.14});drawDust(g,du,t,{c:CREAM,r:7,a:.55,vy:-14,vx:-30});
  return{L:O,post:{bloom:.2,vig:.55,center:[CX,CY]}}}
module.exports={DUR,suara:()=>[],frame};
