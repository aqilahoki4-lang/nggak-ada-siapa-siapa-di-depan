
// ===================== SCENE 5 (Audio Final 49.88 - 61.79): walking home alone reading the report card; sentences composed in the head =====================
// captions 50.30 "Nggak ada yang lihat kamu baca nilaimu" | 56.20 "...nyusun kalimat di kepala" (local 6.32)
const T5=49.88,DUR5=11.91,X4=mk(),x4=X4.getContext('2d');
const houses=Array.from({length:7},(_,i)=>({x:-60+i*180+rr(-20,20),w:rr(150,175),h:rr(230,330),c:pick(['#2a2556','#30295e','#262252']),roof:pick(['#4a3070','#3c2c66','#56346e']),win:[R(),R(),R(),R()]}));
function street5(g,t){const z=lerp(1.08,1.0,sine(t/DUR5)),cx=540,cy=1300;g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);
  const q=g.createLinearGradient(0,0,0,1250);q.addColorStop(0,'#0a0d30');q.addColorStop(.6,'#2a2266');q.addColorStop(1,'#5a3a78');g.fillStyle=q;g.fillRect(-200,-200,W+400,1500);
  for(const s of stars.slice(0,120)){g.fillStyle=`rgba(225,230,255,${.3+.4*Math.sin(t*s.f+s.ph)**2})`;g.beginPath();g.arc(s.x,s.y*.9,s.r,0,TAU);g.fill()}
  glow(g,250,230,240,[200,212,255],.3);disc(g,'#eef1ff',250,230,34);
  for(const k of clouds){const x=((k.x+k.v*t*.6+300)%(W+600))-300;for(const b of k.b)disc(g,'rgba(112,96,192,.14)',x+b[0]*k.s,k.y+b[1]*k.s*.8,b[2]*k.s,b[2]*k.s*.42)}
  for(const h of houses){const y=1250-h.h;g.fillStyle=h.c;g.fillRect(h.x,y,h.w,h.h);g.fillStyle=h.roof;g.beginPath();g.moveTo(h.x-16,y);g.lineTo(h.x+h.w/2,y-90);g.lineTo(h.x+h.w+16,y);g.fill();
    h.win.forEach((w,i)=>{const X=h.x+22+(i%2)*(h.w-74),Y=y+40+Math.floor(i/2)*110;rrct(g,w<.6?`rgba(255,206,150,${.55+.1*Math.sin(t*1.5+i+h.x)})`:'#1a1840',X,Y,52,64,4);if(w<.6)glow(g,X+26,Y+32,70,[255,190,120],.16)})}
  g.fillStyle='#3a2e5c';for(let x=-40;x<W+40;x+=34)g.fillRect(x,1180,10,90);g.fillRect(-40,1196,W+80,8);g.fillRect(-40,1236,W+80,8);
  const f=g.createLinearGradient(0,1260,0,H);f.addColorStop(0,'#3a3070');f.addColorStop(1,'#16143a');g.fillStyle=f;g.fillRect(-200,1260,W+400,H);g.fillStyle='rgba(150,140,220,.18)';g.fillRect(-200,1258,W+400,6);
  // streetlight: the cone the child walks into
  st(g,9,'#4a4a8c',[[800,1300],[800,820],[740,800]]);disc(g,'#f1f3ff',728,808,26,10);
  const cn=g.createLinearGradient(0,810,0,1600);cn.addColorStop(0,'rgba(255,236,200,.28)');cn.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=cn;g.beginPath();g.moveTo(712,812);g.lineTo(744,812);g.lineTo(940,1640);g.lineTo(300,1640);g.fill();
  glow(g,728,812,150,[255,236,200],.5);glow(g,600,1580,300,[255,230,190],.2,60);
  // the child, uniform bag strap, reading the report card while walking
  const ph=t*1.8,read=1-smo((t-6.1)/.8);
  mc(g,540,1600+6*Math.abs(Math.sin(ph*TAU)),1.05,t,{head:1.15,leg:.72,walk:ph,arms:'hold',lift:lerp(.2,.55,read),paper:'nilai',smile:-.1,sad:t>4.2?1:0,look:lerp(-.3,0,1-read),blob:{a:.5,p:-1,r:20}});
  g.strokeStyle='#5a70b8';g.lineWidth=9;g.beginPath();g.moveTo(510,1600-386*1.05);g.lineTo(565,1600-230*1.05);g.stroke();
  // sentences composed in the head: little cards, lines struck out and rewritten
  for(let i=0;i<3;i++){const a=smo((t-6.5-i*.8)/.4)*(1-smo((t-11.0)/.6));if(a<=0)continue;const x=[330,560,780][i]-100,y=[760,680,800][i]-6*Math.sin(t*1.1+i)-8*(t-6.5);
    g.save();g.globalAlpha=a;rrct(g,'rgba(255,246,250,.92)',x,y,200,84,16);g.fillStyle='rgba(255,246,250,.92)';g.beginPath();g.moveTo(x+60,y+84);g.lineTo(x+80,y+84);g.lineTo(x+64,y+100);g.fill();
    for(let k=0;k<3;k++){const ly=y+22+k*20,lw=[150,120,140][k]*(k===1?1:smo((t-6.7-i*.8-k*.2)/.4));st(g,4,'rgba(120,110,170,.7)',[[x+24,ly],[x+24+lw,ly]])}
    const s1=smo((t-7.4-i*.8)/.35);if(s1>0)st(g,4,'#ef6f98',[[x+20,y+42],[x+20+130*s1,y+42]]);
    const s2=smo((t-8.0-i*.8)/.5);if(s2>0)st(g,4,'rgba(120,110,170,.85)',[[x+24,y+62+4],[x+24+110*s2,y+62+4]]);
    if(i===2&&s2>.5){g.fillStyle='#ff9cc2';g.save();g.translate(x+172,y+20);HEART(g,9);g.restore()}g.restore();glow(g,x+100,y+42,140,[255,220,235],.1*a)}
  homeMotes(g,t,.6);g.restore()}
function frame5(t){let prev=0;if(t<.45){frame4(DUR4+t);x4.globalAlpha=1;x4.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>street5(g,t),t,.42,1.2);if(prev>0){o.globalAlpha=prev;o.drawImage(X4,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame5(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame5(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
