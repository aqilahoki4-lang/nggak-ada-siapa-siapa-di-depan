
// ===================== SCENE 10 (Audio Final 114.30 - 131.18): the child from the opening appears BESIDE the adult, with the same report card =====================
// 117.84 "bayangin anak kecil": the child fades in at the adult's side (same figure, same paper as scenes 2 and 5) | 122.80 "Dia masih berdiri di situ"
// 126.92 "Bilang ke dia": the adult turns, reaches, takes the card and holds it to the chest with both hands - the opposite of the glance in scene 2.
const T10=114.30,DUR10=16.88,X8=mk(),x8=X8.getContext('2d');
const CH10={x:265,s:.8};
function view10(g,t){frontRoad(g,T10+t);
  const ca=smo((t-3.5)/1.3),lift=lerp(.35,.75,smo((t-8.5)/.8)),turn=smo((t-12.6)/.6),reach=smo((t-12.9)/.5),mv=smo((t-13.3)/1.1),given=mv>=1;
  if(ca>0){glow(g,CH10.x,FY8-230,260,[200,190,255],.14*ca);g.save();g.globalAlpha=ca;
    mc(g,CH10.x,FY8,CH10.s,t,{head:1.15,leg:.72,arms:given?'down':'raise',lift:mv>0?lift:lift,paper:mv>0?null:'nilai',smile:lerp(-.1,.7,smo((t-14.6)/.8)),sad:t<14.6?1:0,look:.8});g.restore()}
  mc(g,FR8.x,FY8,1.0,t,{arms:given?'cherish':reach>.5?'reach':'down',paper:given?'nilai':null,smile:lerp(-.1,.6,smo((t-15.0)/.9)),sad:t<13?1:0,look:lerp(0,-1,turn)});
  stones(g,FR8.x,FY8,1.0,-290,()=>({rise:0,open:0}),STONES.map(()=>[0,0]));
  if(mv>0&&!given){const shC=-216-170,PX=lerp(70,150,lift),PY=lerp(shC+215,shC+30,lift),ax=CH10.x+PX*CH10.s,ay=FY8+PY*CH10.s,bx=FR8.x,by=FY8+(-470+104)*1.0;
    g.save();g.translate(lerp(ax,bx,mv),lerp(ay,by,mv)-40*Math.sin(Math.PI*mv));g.scale(lerp(CH10.s,1,mv),lerp(CH10.s,1,mv));paper(g,'nilai',0,0,t,lerp(lift,1,mv));g.restore()}
  motes(g,T10+t,.35)}
function frame10(t){let prev=0;if(t<.45){frame9(DUR9+t);x8.globalAlpha=1;x8.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>view10(g,t),t,0,.001);if(prev>0){o.globalAlpha=prev;o.drawImage(X8,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame10(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame10(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
