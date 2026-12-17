
// ===================== SCENE 7 (Audio Final 73.54 - 89.81): the most important moment. Hard cut in. =====================
// 73.54 hard cut (picture resolves under the caption at 73.84) | the runner slows and STOPS at 77.00 (local 3.46): footsteps and wind stop dead
// 77.0 - 82.68 looks forward at the figure, which has stopped too (same 20 m) | everything else settles until NOTHING moves
// 82.68 - 83.84 silence | 83.84 the figure ahead DISSOLVES slowly, in place, as if it was never solid (gone by ~87) | empty road, still.
const T7=73.54,DUR7=16.27,STOP7=3.46,SIL7=9.14,DIS7=10.30;
const P7=(()=>{const a=[0];let p=0;for(let i=1;i<=DUR7*100+60;i++){const t=i/100;p+=V*(1-smo((t-2.2)/(STOP7-2.2)))/100;a.push(p)}return a})();
const pos7=t=>{const i=Math.max(0,Math.min(P7.length-2,Math.floor(t*100))),f=t*100-i;return 500+lerp(P7[i],P7[i+1],f)};
const tw7=t=>T7+(t<STOP7?t:STOP7+1.4*(1-Math.exp(-(t-STOP7)/1.4)));   // ambient time slows to a standstill after the stop
function road7(g,t){const p=pos7(t),amp=1-smo((t-2.2)/(STOP7-2.2)),settle=smo((t-STOP7)/4.2),dis=1.3*smo((t-DIS7)/4.6);
  roadShot(g,{tw:tw7(t),pos:p,ph:p*2.6/V,amp,bob:amp,heart:.3,blob:.8,ahead:1,dis,rain:1-settle,pages:1-smo((t-STOP7)/3.4),dust:1-smo((t-STOP7)/4.6)})}
function frame7(t){resolve(g=>road7(g,t),t,.3,1.0);return O}   // no crossfade: a hard cut from scene 6
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame7(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame7(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
