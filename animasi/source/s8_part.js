
// ===================== SCENE 8 (Audio Final 89.81 - 99.94): "harga diri bersyarat" - the empty road from the front; the conditions appear =====================
// caption 90.10 lands, the picture resolves under it. Tags appear one by one from 94.02 ("syarat"). The stones sit in the stomach.
const T8=89.81,DUR8=10.13,X6=mk(),x6=X6.getContext('2d');
function view8(g,t){frontRoad(g,T8+t);
  mc(g,FR8.x,FY8,1.0,t,{arms:'down',smile:-.1,sad:1});
  stones(g,FR8.x,FY8,1.0,-290,()=>({rise:0,open:0}),STONES.map(()=>[0,0]));
  TAGS.forEach(([x,y],i)=>tag(g,x,y,t,i,smo((t-4.2-i*.68)/.5)));
  for(const p of pages.slice(0,6))page(g,p,T8+t,.25);motes(g,T8+t,.4)}
function frame8(t){let prev=0;if(t<.45){frame7(DUR7+t);x6.globalAlpha=1;x6.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>view8(g,t),t,.3,1.05);if(prev>0){o.globalAlpha=prev;o.drawImage(X6,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame8(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame8(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
