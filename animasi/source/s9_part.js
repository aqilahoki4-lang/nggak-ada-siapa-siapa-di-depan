
// ===================== SCENE 9 (Audio Final 99.94 - 114.30): "Itu titipan." The tags go back to the names; the friend's short list, your long one =====================
// 102.83 "Itu titipan" | 103.84 the four portraits appear softly at the edges; each tag glides back into one (returned, not thrown)
// 108.84 "ke sahabatmu": a friend stands beside, a small note with one line | 109.92 the adult's own list unrolls down to the road and never ends
const T9=99.94,DUR9=14.36,X7=mk(),x7=X7.getContext('2d');
const PORT=[[110,720],[110,960],[800,700],[800,940]];
function view9(g,t){frontRoad(g,T9+t);
  const pa=smo((t-3.9)/.7)*(1-smo((t-7.4)/1.0));PORT.forEach(([x,y],i)=>portrait(g,x,y,52,NAMES[i],t,.8*pa));
  const fr=smo((t-8.0)/.8);if(fr>0){g.save();g.globalAlpha=fr;person(g,{...FRIEND,x:770,y:FY8,s:346,look:-.7,smile:.8,open:1,arms:'down'},t);
    g.translate(722,1060);g.rotate(-.1);rrct(g,'#fbf8f2',-30,-22,60,44,4);st(g,3,'rgba(120,110,170,.6)',[[-18,-4],[16,-4]]);g.restore()}
  const un=smo((t-10.0)/3.6),hold=smo((t-9.6)/.5);
  mc(g,FR8.x,FY8,1.0,t,{arms:hold>.5?'cherish':'down',oneHand:0,smile:-.1,sad:1,look:fr>.5?.5:0});
  stones(g,FR8.x,FY8,1.0,-290,()=>({rise:0,open:0}),STONES.map(()=>[0,0]));
  if(un>0){const x0=FR8.x-48,y0=FY8-470+170,len=lerp(0,FY8+420-y0,un);g.save();g.fillStyle='#f6f1e6';g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+96,y0);g.lineTo(x0+96+lerp(0,140,cl((len-500)/300)),y0+len);g.lineTo(x0+lerp(0,140,cl((len-500)/300)),y0+len);g.fill();
    g.strokeStyle='rgba(120,110,170,.55)';g.lineWidth=3;for(let yy=y0+18;yy<y0+len-6;yy+=20){const k=cl((yy-y0-500)/300)*140;g.beginPath();g.moveTo(x0+14+k*(yy-y0)/len,yy);g.lineTo(x0+82+k*(yy-y0)/len-((yy*7)%20),yy);g.stroke()}
    rrct(g,'#e9e0cc',x0-6,y0+len-10,108+lerp(0,140,cl((len-500)/300)),22,10);g.restore()}
  TAGS.forEach(([x,y],i)=>{const go=smo((t-4.3-i*.45)/1.4),[px,py]=PORT[i%4];if(go>=1)return;
    tag(g,lerp(x,px,go),lerp(y,py,go)+(-60*Math.sin(Math.PI*go)),t,i,1-smo((go-.7)/.3),1-smo(go*3))});
  motes(g,T9+t,.35)}
function frame9(t){let prev=0;if(t<.45){frame8(DUR8+t);x7.globalAlpha=1;x7.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>view9(g,t),t,0,.001);if(prev>0){o.globalAlpha=prev;o.drawImage(X7,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame9(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame9(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
