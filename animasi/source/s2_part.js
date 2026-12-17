
// ===================== SCENE 2 (Audio Final 11.66 - 19.05): age nine, the report card, the neighbour's child =====================
// caption "Umur sembilan..." lands at 12.00; the room resolves under it. One clock tick at 13.56 (amb2.py plays it on the same frame).
const T2=11.66,DUR2=7.39,TICK2=1.9,X1=mk(),x1=X1.getContext('2d');
function room2(g,t){const z=lerp(1.0,1.08,sine(t/DUR2)),cx=560,cy=1120;g.save();g.translate(cx-12*sine(t/DUR2),cy);g.scale(z,z);g.translate(-cx,-cy);
  livingRoom(g,t,{sec:12+smo((t-TICK2)/.06)});
  const turn=smo((t-2.6)/.6),talk=cl((t-4.6)/.15)*(1-cl((t-7.0)/.3));
  person(g,{x:740,y:FY,s:PXM,seat:1,skin:'#e8b48e',top:'#8a6fa8',top2:'#6e5590',bot:'#5c4a7a',hair:'hijab',hc:'#c98a9a',dress:1,look:lerp(.2,-1,turn),smile:lerp(.25,.6,turn),talk,arms:t<3.0?'phone':talk>.1?'gesture':'lap',open:turn>.3},t);
  const lift=smo((t-1.0)/1.2)*(1-.6*smo((t-5.6)/1.2));
  mc(g,330,FY,1.05,t,{head:1.15,leg:.72,arms:'raise',lift,paper:'nilai',smile:lerp(.8,-.1,smo((t-5.4)/.8)),sad:t>6?1:0,look:.6,blob:{a:smo((t-5.8)/.6),p:smo((t-6.0)/1.2),r:24}});
  const ba=smo((t-5.2)/.6);bubble(g,720,700,115,ba,t,[740,820],g=>{person(g,{x:720,y:788,s:110,hair:'short',hc:'#3a2a2a',skin:'#d9a07a',top:'#f0b84a',bot:'#4f6fa8',arms:'trophy',smile:1,open:1,head:1.3},t);for(let k=0;k<4;k++)sparkle(g,648+k*48,622+((k*37)%40),9,ba*(.5+.5*Math.sin(t*4+k)))});
  homeMotes(g,t);g.restore()}
function grade(g,a=.12){g.fillStyle=`rgba(16,10,44,${a})`;g.fillRect(0,0,W,H);const V=g.createRadialGradient(540,1000,540,540,960,1250);V.addColorStop(0,'rgba(4,7,24,0)');V.addColorStop(1,'rgba(4,7,24,.58)');g.fillStyle=V;g.fillRect(0,0,W,H)}
// text leads: the previous picture sinks to dark, the new one resolves from a blur after the caption has landed
function resolve(draw,t,t0,t1){const res=smo((t-t0)/(t1-t0)),blur=12*(1-res);
  a.setTransform(1,0,0,1,0,0);a.filter='none';a.globalAlpha=1;a.fillStyle='#0a0820';a.fillRect(0,0,W,H);draw(a);grade(a);
  o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.filter=blur>.4?`blur(${blur}px)`:'none';o.drawImage(A,0,0);o.filter='none';
  if(res<1){o.fillStyle=`rgba(4,4,20,${.8*(1-res)})`;o.fillRect(0,0,W,H)}}
function frame2(t){let prev=0;if(t<.45){frame(T2+t);x1.globalAlpha=1;x1.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>room2(g,t),t,.3,1.2);
  if(prev>0){o.globalAlpha=prev;o.drawImage(X1,0,0);o.globalAlpha=1}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame2(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame2(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
