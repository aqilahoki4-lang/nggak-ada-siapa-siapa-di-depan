
// ===================== SCENE 3 (Audio Final 19.05 - 33.40): age thirteen at the dining table, age seventeen and the guests =====================
// captions: "Umur tiga belas" 19.40, "...sepupumu" 24.86, "Umur tujuh belas" 26.62, "...anaknya teman ayahmu" ~30.0
const T3=19.05,DUR3=14.35,TB=7.45,X2=mk(),x2=X2.getContext('2d');
const BU={skin:'#e8b48e',top:'#8a6fa8',top2:'#6e5590',bot:'#5c4a7a',hair:'hijab',hc:'#c98a9a',dress:1};
const AYAH={skin:'#c98e6a',top:'#4f6fa8',top2:'#3f5a90',bot:'#3a3550',hair:'short',hc:'#2e2430',glasses:1};
const TANTE={skin:'#dca684',top:'#d9786c',top2:'#b8605a',bot:'#5a3a50',hair:'hijab',hc:'#5f9aa0',dress:1};
const TAMU={skin:'#b98262',top:'#7a9a6a',top2:'#5f7e54',bot:'#3a3a4a',hair:'short',hc:'#8a8090',glasses:1};
// part A: the dining table. Everyone turns to the aunt's phone (the cousin's news); the teenager goes quiet, swallows the dark object.
function dining3(g,t){const z=lerp(1.04,1.0,sine(t/TB)),cx=540,cy=1200;g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);
  diningRoom(g,t);
  const ask=smo((t-4.3)/.5),FT=1640;
  person(g,{...BU,x:520,y:FT,s:PXM,seat:1,look:lerp(-.4,1,ask),smile:lerp(.4,.8,ask),talk:t>1&&t<3.4?1:0,arms:'lap',open:1},t);
  person(g,{...AYAH,x:680,y:FT,s:PXM,seat:1,look:lerp(-.6,1,ask),smile:lerp(.3,.7,ask),talk:t>4.6&&t<6?1:0,arms:'lap',open:1},t);
  person(g,{...TANTE,x:830,y:FT,s:PXM,seat:1,look:-1,smile:.8,talk:t>4.4?1:0,arms:ask>.2?'show':'lap',open:1},t);
  diningTable(g,t);
  const quiet=smo((t-2.2)/.6);
  rrct(g,'#5a3048',250,1190,180,24,10);st(g,12,'#5a3048',[[268,1210],[262,1560]]);st(g,12,'#5a3048',[[412,1210],[418,1560]]);rrct(g,'#5a3048',258,870,22,340,8);
  mc(g,340,1560,1.12,t,{seat:1,head:1.08,arms:'lap',smile:lerp(.4,-.1,quiet),sad:quiet>.5?1:0,look:lerp(.6,-.2,quiet),blob:{a:smo((t-5.4)/.5),p:t<6.1?1:lerp(1,-.5,smo((t-6.1)/.9)),r:24}});
  homeMotes(g,t,.8);g.restore()}
// part B: the living room, guests. The teenager in the doorway with three envelopes; the talk is about a friend's son.
function guests3(g,t){const u=t-TB,z=lerp(1.0,1.06,sine(u/(DUR3-TB))),cx=560,cy=1150;g.save();g.translate(cx+10*sine(u/7),cy);g.scale(z,z);g.translate(-cx,-cy);
  livingRoom(g,t,{sec:40,door:smo((u-.2)/.8),doorX:300});
  const talk=u>3.4?1:0;
  person(g,{...AYAH,x:650,y:FY,s:PXM,seat:1,look:1,smile:.8,talk:talk*(Math.sin(u*1.3)>0?1:0),arms:'lap',open:1},t);
  person(g,{...TAMU,x:820,y:FY,s:PXM,seat:1,look:-.8,smile:.9,talk:talk*(Math.sin(u*1.3)<=0?1:0),arms:u>3?'show':'lap',open:1},t);
  const hide=smo((u-4.2)/.8);
  mc(g,395,FY-20,1.35,t,{head:1.0,arms:hide>.5?'behind':'hold',lift:.15,paper:'env3',smile:-.1,sad:1,look:.5,blob:{a:1,p:-1,r:lerp(24,32,smo(u/6))}});
  homeMotes(g,t);g.restore()}
function frame3(t){let prev=0;if(t<.45){frame2(DUR2+t);x2.globalAlpha=1;x2.drawImage(O,0,0);prev=1-smo(t/.4)}
  if(t<TB-.05)resolve(g=>dining3(g,t),t,.35,1.1);
  else{if(t<TB+.6){resolve(g=>dining3(g,t),t,0,.001);x2.globalAlpha=1;x2.drawImage(O,0,0);prev=1-smo((t-TB)/.55)}
    resolve(g=>guests3(g,t),t,TB+.15,TB+.9)}
  if(prev>0){o.globalAlpha=prev;o.drawImage(X2,0,0);o.globalAlpha=1}
  return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame3(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame3(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
