
// ===================== PART 8: the quiet ending (scenes 8-12) =====================
// The figure ahead is gone (it dissolved in scene 7) and never comes back. The camera is locked: no push, no sway.
// Dawn is the only warm colour of the film: a small sliver at the very left edge of the horizon, from scene 11 on. It never grows.
const FR8={x:470,d:2.6},FY8=Yd(2.6);              // the adult, facing the camera, on the empty road
function frontRoad(g,tw,o={}){const c={camx:-.2,zoom:1,bob:0,roll:0};trav=()=>520;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.fillStyle='#05071f';g.fillRect(0,0,W,H);
  sky(g,tw,c,1);road(g,tw,c,1);if(o.dawn)dawnEdge(g,o.dawn);return c}
function dawnEdge(g,a){if(a<=0)return;g.save();g.translate(0,HY-4);g.scale(1,.32);
  const q=g.createRadialGradient(-30,0,0,-30,0,300);q.addColorStop(0,`rgba(255,178,150,${.6*a})`);q.addColorStop(.3,`rgba(255,150,160,${.25*a})`);q.addColorStop(1,'rgba(255,150,160,0)');
  g.fillStyle=q;g.fillRect(-30,-300,330,600);g.restore();g.fillStyle=`rgba(255,196,160,${.45*a})`;g.fillRect(0,HY-3,120,2)}
// the dark objects: rise one by one, then open like a shell; a soft light inside, which drifts up and fades
function stone(g,x,y,r,op,t){if(op<=0){const q=g.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r*1.2);q.addColorStop(0,'#3a2a66');q.addColorStop(1,'#1a0f38');g.fillStyle=q;g.beginPath();g.ellipse(x,y,r,r*.82,0,0,TAU);g.fill();return}
  const a=Math.min(1,op*1.6),gl=Math.sin(Math.PI*Math.min(1,op));glow(g,x,y,r*4,[236,228,255],.42*gl);
  for(const s of[-1,1]){g.save();g.translate(x-r*.9,y);g.rotate(s*.95*a);g.fillStyle=`rgba(40,26,80,${1-.85*cl((op-.6)/.4)})`;g.beginPath();g.ellipse(r*.9,0,r,r*.82,0,s<0?Math.PI:0,s<0?TAU:Math.PI);g.fill();g.restore()}
  const ly=y-70*cl(op-.2)*1.4;glow(g,x,ly,r*1.3,[255,246,255],.5*gl);disc(g,`rgba(255,250,255,${.8*gl})`,x,ly,r*.32)}
// stones: [{ox,oy}] offsets in rig units around the stomach; st(i) gives {rise 0..1, open 0..1}
const STONES=[[-14,-8],[12,-2],[-4,12],[15,16]];
function stones(g,x,y,s,stomachY,state,targets){STONES.forEach(([ox,oy],i)=>{const {rise,open}=state(i),sx=x+ox*s,sy=y+stomachY*s+oy*s,[tx,ty]=targets[i];
  if(open>=1.4)return;const k=smo(rise),px=lerp(sx,tx,k)+18*Math.sin(Math.PI*k)*(i%2?1:-1),py=lerp(sy,ty,k);stone(g,px,py,lerp(14,17,k)*Math.max(s,.75),open,0)})}
// the conditions: dark tags on threads, hanging around the figure (blank: the caption says what they are)
const TAGS=[[260,880],[640,820],[330,1060],[700,1010],[220,720],[600,700]];
function tag(g,x,y,t,i,a,thread=1){if(a<=0)return;g.save();g.globalAlpha=a;const sw=.12*Math.sin(t*1.1+i*1.7);
  if(thread>0){g.strokeStyle=`rgba(170,160,230,${.45*thread})`;g.lineWidth=1.6;g.beginPath();g.moveTo(x,600);g.lineTo(x+Math.sin(sw)*30,y-18);g.stroke()}
  g.translate(x+Math.sin(sw)*30,y);g.rotate(sw*.6);rrct(g,'#2a2350',-30,-18,60,38,6);g.strokeStyle='rgba(150,140,220,.6)';g.lineWidth=2;g.beginPath();g.roundRect(-30,-18,60,38,6);g.stroke();disc(g,'#4a4280',-20,-8,4);for(let k=0;k<2;k++)st(g,3,'rgba(150,140,220,.5)',[[-10,-4+k*10],[20-k*8,-4+k*10]]);g.restore()}
const FRIEND={hair:'long',hc:'#2e2440',skin:'#d9a684',top:'#5f8fb0',top2:'#4a7898',bot:'#3a3a5a'};
