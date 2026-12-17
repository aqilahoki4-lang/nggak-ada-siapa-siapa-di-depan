
// ===================== SCENE 4 (Audio Final 33.40 - 49.88): "Dan sekarang..." the small room; then the road, names becoming one figure ahead =====================
// captions 33.62 room | 42.52 "Namanya ganti-ganti terus" road | 47.88 "Dan selalu di depan kamu". Footsteps + wind start at 42.14 (local 8.74).
const T4=33.40,DUR4=16.48,TR4=8.74,X3=mk(),x3=X3.getContext('2d');
const MERGE=[[9.2,10.6],[9.8,11.3],[10.5,12.0],[11.2,12.7]];   // each name: appears, then flies into the figure ahead
function room4(g,t){const z=lerp(1.0,1.07,sine(t/TR4)),cx=540,cy=1150;g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);
  const ph=smo((t-4.9)/.4);kamar(g,t);
  const look=smo((t-5.3)/.5),drop=smo((t-6.4)/1.0);
  mc(g,470,1520,1.15,t,{seat:1,arms:'lap',smile:lerp(.4,-.1,drop),sad:drop>.5?1:0,look:lerp(.1,-.8,look),blob:{a:.55+.3*drop,p:-1,r:lerp(20,27,drop)}});
  glow(g,460,1150,200,[190,200,255],.18);
  desk(g,t,{blocks:Math.min(6,2+t/1.6),phone:ph*(1-smo((t-8.0)/.5))});
  homeMotes(g,t,.7);g.restore()}
const pos4=t=>V*(t-TR4)+40;
function road4(g,t){const u=t-TR4,ah=smo((t-10.2)/2.2);
  roadShot(g,{tw:T4+t,pos:pos4(t),ph:pos4(t)*2.6/V,amp:1,ahead:ah,heart:.28,blob:.5,
    extra:(g,c)=>{const ax=Xd(AHEAD.x,AHEAD.d,c),ay=Yd(AHEAD.d)-40;
      MERGE.forEach(([a,b],i)=>{const k=smo((t-a)/.5),f=smo((t-b+.9)/.9),x0=[250,780,330,720][i],y0=[760,820,1060,1110][i];
        const x=lerp(x0+12*Math.sin(t*1.3+i),ax,f),y=lerp(y0+10*Math.cos(t*1.1+i),ay,f),r=lerp(70,6,f);portrait(g,x,y,r,NAMES[i],t,k*(1-smo((f-.85)/.15)))});
      if(t>14.4)glow(g,ax,ay+10,120,[255,240,255],.22*Math.sin(Math.PI*cl((t-14.4)/1.6)))}})}
function frame4(t){let prev=0;
  if(t<.45){frame3(DUR3+t);x3.globalAlpha=1;x3.drawImage(O,0,0);prev=1-smo(t/.4)}
  if(t<TR4)resolve(g=>room4(g,t),t,.22,1.0);
  else{if(t<TR4+.5){resolve(g=>room4(g,t),t,0,.001);x3.globalAlpha=1;x3.drawImage(O,0,0);prev=1-smo((t-TR4)/.45)}
    resolve(g=>road4(g,t),t,TR4+.35,TR4+1.15)}
  if(prev>0){o.globalAlpha=prev;o.drawImage(X3,0,0);o.globalAlpha=1}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame4(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame4(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
