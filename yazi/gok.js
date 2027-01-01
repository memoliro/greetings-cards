/* show the current page in the scrolling menu */
{const a=document.querySelector('nav [aria-current]');if(a){const n=a.parentNode,f=()=>{n.scrollLeft+=a.getBoundingClientRect().left-n.getBoundingClientRect().left-8};f();document.fonts.ready.then(f)}}
{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
/* gold dust on the night sky, drifting away from the pointer */
if(!still){const c=$('sky'),x=c.getContext('2d');let W,H,P,mx=-999,my=-999;const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);P=Array.from({length:Math.min(110,W*H/9000|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.5,s:.06+Math.random()*.2,a:Math.random()*6.28,vx:0}))};fit();let lw=W;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;fit()}});addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
 (function f(t){if(!document.hidden){x.clearRect(0,0,W,H);for(const p of P){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<110&&d>1)p.vx+=dx/d*.05;p.vx*=.96;p.y-=p.s;p.x+=p.vx+Math.sin(t/2400+p.a)*.08;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}x.globalAlpha=.25+.45*(.5+.5*Math.sin(t/900+p.a*3));x.fillStyle='#f0c664';x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill()}}requestAnimationFrame(f)})(0)}
}
