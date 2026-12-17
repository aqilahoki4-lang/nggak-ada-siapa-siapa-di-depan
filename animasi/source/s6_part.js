
// ===================== SCENE 6 (Audio Final 61.79 - 73.54): the finish line; only relief. Key card "Yang nggak pernah kelihatan, cuma usahanya." =====================
// captions 62.84 "waktu akhirnya kamu berhasil" | 69.38 key card (local 7.59). The runner crosses at local 3.0; the figure ahead is still 20 m ahead.
const T6=61.79,DUR6=11.75,FIN6=3.0,X5=mk(),x5=X5.getContext('2d');
const P6=(()=>{const a=[0];let p=0;for(let i=1;i<=DUR6*100+60;i++){const t=i/100;p+=V*(1-.3*smo((t-3.3)/1.0))/100;a.push(p)}return a})();
const pos6=t=>{const i=Math.max(0,Math.min(P6.length-2,Math.floor(t*100))),f=t*100-i;return 300+lerp(P6[i],P6[i+1],f)};
function road6(g,t){const p=pos6(t),key=smo((t-7.4)/1.2);
  roadShot(g,{tw:T6+t,pos:p,ph:p*2.6/V,amp:1-.25*smo((t-3.3)/1),heart:.28+.32*key,blob:.8,finish:pos6(FIN6),prints:smo((t-7.0)/1.2),
    extra:(g,c)=>{const hx=Xd(RUN.x,RUN.d,c),hy=Yd(RUN.d)-560*F/RUN.d*1.75/600;for(const t0 of[3.5,5.6]){const u=(t-t0)/1.4;if(u>0&&u<1)glow(g,hx+30*u,hy-20-60*u,40+50*u,[235,240,255],.35*Math.sin(Math.PI*u))}
      if(key>0)glow(g,hx,Yd(RUN.d)-330*F/RUN.d*1.75/600,220,ROSE,.18*key)}})}
function frame6(t){let prev=0;if(t<.45){frame5(DUR5+t);x5.globalAlpha=1;x5.drawImage(O,0,0);prev=1-smo(t/.4)}
  resolve(g=>road6(g,t),t,.4,1.15);if(prev>0){o.globalAlpha=prev;o.drawImage(X5,0,0);o.globalAlpha=1}return O}
const [,,m,x,y]=process.argv,fs=require('fs');
if(m==='still'){for(const v of x.split(','))fs.writeFileSync(y+v+'.png',frame6(+v).toBuffer('image/png'))}
else if(m==='range'){for(let i=+x;i<+y;i++){frame6(i/FPS);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}}
