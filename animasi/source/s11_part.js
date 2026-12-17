
// ===================== SCENE 11 (Audio Final 131.18 - 147.38): side by side, looking down the empty road. The stones rise one by one and open. =====================
// The same locked road camera as every earlier road shot; nobody ahead any more. Stones: local 1.0 / 3.0 / 5.2 / 7.4, all faded before 145.
// 139.3 - 143.1: the dawn sliver appears at the left edge of the horizon and then stays exactly as it is.
const T11=131.18,DUR11=16.20,X9=mk(),x9=X9.getContext('2d');
const RISE=[1.0,3.0,5.2,7.4];
function view11(g,t){const c={camx:-.2,zoom:1,bob:0,roll:0};trav=()=>520;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#05071f';g.fillRect(0,0,W,H);sky(g,T11+t,c,1);road(g,T11+t,c,1);dawnEdge(g,smo((t-8.1)/3.8));
  const ks=F/RUN.d*1.75/600,ax=Xd(RUN.x,RUN.d,c),ay=Yd(RUN.d),cx=Xd(RUN.x-.62,RUN.d,c);
  g.save();g.translate(cx,ay);g.scale(.72,.72);g.translate(-cx,-ay);runner(g,cx,ay,ks,0,{amp:0,heart:.22});g.restore();
  runner(g,ax,ay,ks,0,{amp:0,heart:.3});
  stones(g,ax,ay,ks*1.7,-162,i=>({rise:(t-RISE[i])/1.4,open:cl((t-RISE[i]-1.6)/1.2)*1.45}),[[ax-110,ay-450],[ax+60,ay-500],[ax-40,ay-530],[ax+130,ay-470]]);
  motes(g,T11+t,.3)}
function frame11(t){let prev=0;if(t<.45){frame10(DUR10+t);x9.globalAlpha=1;x9.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>view11(g,t),t,0,.001);if(prev>0){o.globalAlpha=prev;o.drawImage(X9,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame11(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame11(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
