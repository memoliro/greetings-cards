/* Gold handwriting, drawn live: a hand with a reed pen writes three lines on paper.
   harf.json  = pen paths of the letters (traced from the Parisienne font, OFL)
   hat.json   = eight words in talik (from Noto Nastaliq Urdu, OFL), outline and pen order
   el.bin     = the hand and sleeve (hand mesh from webxr-input-profiles, MIT), in three close poses
   Everything is a function of time, so the same picture can be shown live or turned into a video. */
(()=>{
const T=window.THREE,W=1080,H=1920,TAU=Math.PI*2,DUR=28.4,START=.45,END=23.6,FPS=30;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);return c};
const PAPER={siyah:[[.005,.006,.009],[.014,.016,.021],[.01,.011,.014],'#050608'],lacivert:[[.004,.016,.072],[.011,.038,.145],[.004,.095,.135],'#030914'],bordo:[[.046,.004,.011],[.115,.012,.026],[.006,.072,.088],'#0d0206'],zumrut:[[.002,.032,.027],[.006,.082,.066],[.011,.03,.10],'#010b09']};
let F,R,sc,cam,mat,pen,HAND,SLV,KEY,INK,timA=null,timRT,BASE='',Q='';
/* ---------- layout: from words to a timed pen path ---------- */
const gauss=(a,s)=>{const r=Math.ceil(s*3),k=[];let n=0;for(let i=-r;i<=r;i++){const v=Math.exp(-i*i/2/s/s);k.push(v);n+=v}const N=a.length,o=new Float64Array(N);for(let i=0;i<N;i++){let v=0;for(let j=-r;j<=r;j++)v+=k[j+r]*a[Math.min(N-1,Math.max(0,i+j))];o[i]=v/n}return o};
function resamp(p,step){const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const L=d[d.length-1],n=Math.max(2,Math.floor(L/step)+1),o=[];let j=0;for(let i=0;i<n;i++){const u=L*i/(n-1);while(j<p.length-2&&d[j+1]<u)j++;const f=(u-d[j])/(d[j+1]-d[j]||1);o.push([p[j][0]+(p[j+1][0]-p[j][0])*f,p[j][1]+(p[j+1][1]-p[j][1])*f])}return o}
const width=s=>{let w=0;[...s].forEach((c,i)=>{w+=F.g[c][0]+(i?F.k[s[i-1]+c]||0:0)});return w/1000};
function box(s){let x=0,l=1e9,r=-1e9;[...s].forEach((c,i)=>{const g=F.g[c];if(i)x+=(F.k[s[i-1]+c]||0)/1000;for(const q of[...g[1],...g[2]])for(let j=0;j<q.length;j+=2){l=Math.min(l,x+q[j]/1000);r=Math.max(r,x+q[j]/1000)}x+=g[0]/1000});return[l-.02,r+.02]}
const low=s=>{let m=0;for(const c of s)for(const q of F.g[c][1])for(let j=1;j<q.length;j+=2)m=Math.max(m,q[j]/1000);return m};
function layout(lines,opt={}){
 const A=42*Math.PI/180,NV=[Math.cos(A),-Math.sin(A)],SEG=[],DIA=[],P=[],OUT=[],TQ=[];const S0=opt.buhar?2.1:START;let t=S0,nameEnd=0;
 function add(a,o){const{sp,kind,size,nib,cont,tail,mark,shift}=o;
  let dot=false;if(mark){const xs=a.map(p=>p[0]),ys=a.map(p=>p[1]);dot=Math.hypot(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))<size*.13;if(dot){const mx=xs.reduce((q,v)=>q+v,0)/xs.length+size*(.03+(shift||0)),my=ys.reduce((q,v)=>q+v,0)/ys.length-size*(shift?.045:.075);a=[[mx-.6,my-.6],[mx,my],[mx+.6,my+.6]]}}
  a=resamp(a,.8);if(a.length>24){const x=gauss(a.map(p=>p[0]),4),y=gauss(a.map(p=>p[1]),4),n=a.length;a=a.map((p,i)=>{const f=Math.min(1,Math.min(i,n-1-i)/10);return[p[0]+(x[i]-p[0])*f,p[1]+(y[i]-p[1])*f]});a=resamp(a,.8)}const N=a.length;let vel;
  if(N>14){const x=gauss(a.map(p=>p[0]),5),y=gauss(a.map(p=>p[1]),5),an=[];for(let i=0;i<N;i++){const p=Math.max(0,i-1),q=Math.min(N-1,i+1);let v=Math.atan2(y[q]-y[p],x[q]-x[p]);if(i)while(v-an[i-1]>Math.PI)v-=TAU;if(i)while(v-an[i-1]<-Math.PI)v+=TAU;an.push(v)}
   let k=an.map((v,i)=>Math.abs(an[Math.min(N-1,i+1)]-an[Math.max(0,i-1)])/2/.8);k=gauss(k,9);vel=a.map((_,i)=>sp*Math.min(1,.42+Math.min(i,N-i)*.8/(tail?130:45))/(1+Math.min(2.2,k[i]*(tail?30:22))))}
  else vel=a.map(()=>sp*.16);
  vel=gauss(vel,10);if(P.length){const q=P[P.length-1],d=Math.hypot(a[0][0]-q[1],a[0][1]-q[2]);if(!(cont&&d<9))t+=Math.min(.34,.07+d/1900)}
  const t0=t;const tt=[];for(let i=0;i<N;i++){t+=.8/vel[i];tt.push(t)}
  if(dot)DIA.push([t0,t+.1,a[0][0]+.6,a[0][1]+.6,nib*(kind===0?.6:.64)]);
  else if(nib)for(let i=1;i<N;i++){const f=j=>nib/2*(mark?.58:1)*(tail&&N-1-j<90?.4+.6*(N-1-j)/90:1);const p=a[Math.max(0,i-4)],q=a[Math.min(N-1,i+3)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;SEG.push([tt[i],a[i-1],a[i],[NV[0]*f(i-1),NV[1]*f(i-1)],[NV[0]*f(i),NV[1]*f(i)],[(q[0]-p[0])/l,(q[1]-p[1])/l]])}
  a.forEach((p,i)=>P.push([tt[i],p[0],p[1]]));return tt}
 function tail(kind,ex,l,r,o,drop=0){const e=ex[ex.length-1],x=e[0],y=e[1],c=(l+r)/2,k=[];for(let i=Math.max(0,ex.length-9);i<ex.length-1;i+=3)k.push(ex[i]);
  const Q=kind===0?[[x+40,y-34],[x+92,y-46],[x+128,y+2],[x+96,y+84],[x-20,y+148],[x-210,y+172],[c-10,y+156],[l+120,y+132],[l+10,y+146],[l-28,y+184],[l-2,y+212],[l+36,y+200]].filter((p,i)=>!(i===5&&p[0]<c+40)).map((p,i)=>[p[0],p[1]+drop*(p[1]>y+60?1:p[1]>y+10?.5:0)]):kind===1?[[x+34,y-22],[x+74,y-30],[x+108,y-56],[x+112,y-94],[x+84,y-108],[x+66,y-86],[x+84,y-70]]:[[x+30,y-22],[x+66,y-28],[x+92,y+6],[x+74,y+62],[x+12,y+100],[x-52,y+104],[x-84,y+84],[x-70,y+62]];
  const K=[...k,e,...Q],pt=[];const d=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1]))||1e-3;
  for(let i=Math.max(0,k.length-1);i<K.length-1;i++){const a=K[Math.max(0,i-1)],b=K[i],g=K[i+1],h=K[Math.min(K.length-1,i+2)],d1=d(a,b),d2=d(b,g),d3=d(g,h);const m=(p,q,r,u,v)=>{const A1=(q-p)/u,A2=(r-q)/v;return(A1*v+A2*u)/(u+v)*v};
   for(let s=0;s<40;s++){const u=s/40,o2=[0,1].map(z=>{const m1=i?m(a[z],b[z],g[z],d1,d2):g[z]-b[z],m2=i<K.length-2?-m(h[z],g[z],b[z],d3,d2):g[z]-b[z];return(2*u**3-3*u*u+1)*b[z]+(u**3-2*u*u+u)*m1+(-2*u**3+3*u*u)*g[z]+(u**3-u*u)*m2});pt.push([o2[0],o2[1],i<k.length])}}
  pt.push([...K[K.length-1],false]);let w=resamp(pt,2);const sx=gauss(w.map(p=>p[0]),11),sy=gauss(w.map(p=>p[1]),11),n=w.length;w=w.map((p,i)=>{const f=Math.min(1,Math.min(i,n-1-i)/24);return[p[0]+(sx[i]-p[0])*f,p[1]+(sy[i]-p[1])*f]});
  let s0=0,bd=1e9;for(let i=0;i<Math.min(60,n);i++){const q=Math.hypot(w[i][0]-x,w[i][1]-y);if(q<bd){bd=q;s0=i}}
  add(w.slice(s0),{...o,sp:[700,456,720][kind],cont:true,tail:true})}
 const LS=665/(()=>{const b=box('mübarek olsun');return b[1]-b[0]})();
 const brush=(pts,rad,sp)=>{const tt=add(pts,{sp,size:100,kind:3,nib:0}),N=tt.length,c=P.slice(-N),n=i=>{const a=c[Math.max(0,i-2)],b=c[Math.min(N-1,i+2)],l=Math.hypot(b[1]-a[1],b[2]-a[2])||1,q=rad(i/(N-1));return[-(b[2]-a[2])/l*q,(b[1]-a[1])/l*q]};for(let i=1;i<N;i++)SEG.push([tt[i],[c[i-1][1],c[i-1][2]],[c[i][1],c[i][2]],n(i-1),n(i),null])};
 const bez=(p,n=40)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1].map(z=>u*u*u*p[z]+3*u*u*t*p[2+z]+3*u*t*t*p[4+z]+t*t*t*p[6+z])});
 function hat(key,top){const H=F.hat[key],k=Math.min(600/H.w,330/H.h),x0=(W-H.w*k)/2,y0=top+(330-H.h*k)/2;OUT.push({d:H.d,k,x0,y0});let was=0;for(const[mark,q]of H.s){if(mark&&!was){t+=.15;was=1}const a=[],rr=[],L=[0];for(let j=0;j<q.length;j+=3){a.push([x0+q[j]*k,y0+q[j+1]*k]);rr.push(q[j+2]*k);if(j)L.push(L[L.length-1]+Math.hypot(a[a.length-1][0]-a[a.length-2][0],a[a.length-1][1]-a[a.length-2][1]))}
   const tt=add(a,{sp:mark?900:640,size:200,kind:3,nib:0}),N=tt.length,c=P.slice(-N),T0=L[L.length-1]||1;let j=0;for(let i=1;i<N;i++){const d=i/(N-1)*T0;while(j<L.length-2&&L[j+1]<d)j++;const R=Math.max(rr[j],rr[Math.min(rr.length-1,j+1)])*1.3+6,A=c[Math.max(0,i-3)],B=c[Math.min(N-1,i+3)],l=Math.hypot(B[1]-A[1],B[2]-A[2])||1,u=[(B[1]-A[1])/l,(B[2]-A[2])/l],e0=i===1?R:2,e1=i===N-1?R:2;TQ.push([tt[i],[c[i-1][1]-u[0]*e0,c[i-1][2]-u[1]*e0],[c[i][1]+u[0]*e1,c[i][2]+u[1]*e1],[-u[1]*R,u[0]*R]])}}
  /* anything the pen path missed shows when the word is finished */
  TQ.push([t+.05,[x0,y0+H.h*k/2],[x0+H.w*k,y0+H.h*k/2],[0,H.h*k/2+4]]);t+=.15}
 /* a verse comes first, from right to left */
 for(const e of opt.txt||[])if(e.hat){const h=F.hat[e.hat].h*e.w/F.hat[e.hat].w/2+6;for(let i=0;i<28;i++){const a=546+e.w/2-i*(e.w+12)/28;TQ.push([t,[a,e.y+h-6],[a-(e.w+12)/28,e.y+h-6],[0,h]]);t+=.14}}
 lines.forEach((ln,li)=>{if(ln[1]==='hat'){if(li)t+=.42;hat(ln[0],ln[2]);nameEnd=t;return}const[txt,kind,base,who,plain,top=1e9]=ln,b=box(txt),fitw=w=>w/(b[1]-b[0]),size=who?Math.min(190,top,fitw(590)):kind===0?Math.min(236,top,fitw(600),low(txt)>.2?84/low(txt):1e9):Math.min(LS,fitw(kind===1?640:665)),nib=who?Math.max(13,Math.min(20,25*size/238)):kind===0?Math.max(size<165?13:17,Math.min(26,25*size/238)):13,x0=(W-(b[1]-b[0])*size)/2-b[0]*size-(opt.sade?0:[44,26,34][kind]),o={size,nib,kind,sp:(who?1.5:kind===0?1.15:3)*560};if(li)t+=.42;
  let X=0,i=0,ex=null;const words=txt.split(' ');words.forEach((wd,wi)=>{let first=true;const marks=[];for(const ch of wd){if(i)X+=(F.k[txt[i-1]+ch]||0)/1000;const g=F.g[ch],M=q=>{const r=[];for(let j=0;j<q.length;j+=2)r.push([x0+(X+q[j]/1000)*size,base+q[j+1]/1000*size]);return r};
    g[1].forEach(q=>{ex=M(q);add(ex,{...o,cont:!first});first=false});const two='öüÖÜ'.includes(ch);g[2].forEach((q,j)=>marks.push([M(q),two?(j?.022:-.022):0]));X+=g[0]/1000;i++}
   if(!plain&&wi===words.length-1&&!"&.,!?-+".includes(wd.slice(-1)))tail(kind,ex,x0+b[0]*size,x0+b[1]*size,o,kind?0:Math.max(0,low(txt)*size+nib+10-(ex[ex.length-1][1]-base+132)));if(marks.length)t+=.1;marks.forEach(m=>add(m[0],{...o,mark:true,shift:m[1]}));X+=F.g[' '][0]/1000;i++;t+=.12});if(kind===0)nameEnd=t});
 const named=lines.some(l=>l[3]),oy=named?1535:350;
 if(opt.orn==='lale'){t+=.25;const z=.78,X=540,Y=oy-10,at=p=>p.map((v,i)=>(i%2?Y:X)+v*z),sw=(a,b,c)=>f=>(f<.5?a+(b-a)*sm(0,.5,f):b+(c-b)*sm(.5,1,f));for(const[p,q]of[[[0,36,-44,32,-46,-14,-28,-48],sw(1.6,6.5,1.2)],[[0,36,44,32,46,-14,28,-48],sw(1.6,6.5,1.2)],[[0,-58,-24,-28,-18,6,0,20],sw(1,5,1.4)],[[0,-58,24,-28,18,6,0,20],sw(1,5,1.4)],[[0,36,0,58,5,74,-4,96],sw(3,3,1.4)],[[0,82,18,76,36,62,42,38],sw(1.2,6,1)]])brush(bez(at(p)),q,430);DIA.push([t-.02,t+.12,X,Y-76*z,8]);t+=.14}
 else if(opt.orn==='yuzuk'){t+=.25;for(const c of[-21,21])brush(Array.from({length:73},(_,i)=>{const a=-Math.PI/2+(c<0?-1:1)*i/72*TAU;return[540+c+33*Math.cos(a),oy+6+33*Math.sin(a)]}),()=>4.2,430);DIA.push([t-.02,t+.12,561,oy-38,9]);t+=.14}
 else if(opt.orn==='kalp'){t+=.25;const z=opt.dig&&named?.68:.84,at=p=>p.map((v,i)=>i%2?oy-(opt.dig&&named?30:14)+v*z:540+v*z);for(const s of[-1,1])brush(bez(at([0,-26,s*26,-76,s*92,-52,s*66,8])).concat(bez(at([s*66,8,s*50,40,s*18,58,0,82])).slice(1)),()=>8,430)}
 /* crescent with a diamond dot, as in hat */
 else if(opt.orn!=='yok'){t+=.25;const cx=540,cy=oy,R0=52,n=160,m=[];for(let i=0;i<n;i++){const a=(-40-280*i/(n-1))*Math.PI/180,c=[Math.cos(a),Math.sin(a)],d=[cx+R0*c[0]-cx-20,cy+R0*c[1]-cy+6],bb=d[0]*c[0]+d[1]*c[1],q=bb*bb-(d[0]**2+d[1]**2-42*42);let th=q>0?bb-Math.sqrt(q):2;th=Math.max(1.2,Math.min(th,40))*Math.min(1,Math.min(i,n-1-i)/8+.15);m.push([cx+(R0-th/2)*c[0],cy+(R0-th/2)*c[1],th/2,c])}
  const tt=add(m.map(p=>[p[0],p[1]]),{sp:430,size:100,kind:3,nib:0}),N=tt.length,at=f=>{const u=f*(n-1),i=Math.min(n-2,u|0),k=u-i;return[0,1].map(z=>m[i][3][z]+(m[i+1][3][z]-m[i][3][z])*k).map(v=>v*(m[i][2]+(m[i+1][2]-m[i][2])*k))},c=P.slice(-N);for(let i=1;i<N;i++)SEG.push([tt[i],[c[i-1][1],c[i-1][2]],[c[i][1],c[i][2]],at((i-1)/(N-1)),at(i/(N-1)),null]);
  add([[cx+26,cy-4],[cx+27,cy-3],[cx+28,cy-2]],{sp:300,size:100,kind:3,nib:0});DIA.push([t-.05,t+.1,cx+27,cy-3,15]);t+=.1}
 /* two lengths, one piece of music for each: 28 s, or 33 s with a name */
 if(opt.txt&&opt.txt.length){t+=.2;for(const e of opt.txt)if(!e.hat)for(let i=0;i<14;i++){TQ.push([t,[90+i*64.3,e.y-e.z*.3],[90+(i+1)*64.3,e.y-e.z*.3],[0,e.z*.95]]);t+=.045}}
 let E1=named?28.9:END;if(opt.mute)E1=t;E1=Math.min(E1,S0+(t-S0)*1.45);const k=(E1-S0)/(t-S0),f=v=>S0+(v-S0)*k;TQ.forEach(s=>s[0]=f(s[0]));SEG.forEach(s=>s[0]=f(s[0]));DIA.forEach(s=>{s[0]=f(s[0]);s[1]=f(s[1])});P.forEach(s=>s[0]=f(s[0]));
 return{sade:!!opt.sade,mist:!!opt.mist,buhar:!!opt.buhar,dig:opt.dig||0,SEG,DIA,path:P,end:E1,dur:opt.mute?E1+4.6:named?32.85:DUR,named,mute:!!opt.mute,OUT,TXT:opt.txt||[],TQ,nameEnd:f(nameEnd),k}}
/* ---------- ink: coverage, relief and the moment each spot is written ---------- */
const Y0=200,HH=1400;
function inkMaps(L){const q=1.25,w=W*q|0,h=HH*q|0,c=cv(w,h),x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,w,h);x.setTransform(q,0,0,q,0,-Y0*q);x.fillStyle='#fff';x.beginPath();
 const poly=p=>{let s=0;for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];s+=a[0]*b[1]-b[0]*a[1]}if(s<0)p.reverse();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<4;i++)x.lineTo(p[i][0],p[i][1]);x.closePath()};
 const dia=(X,Y,s)=>{const u=[.788,-.616],v=[.695,.719];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[X+(u[0]*a+v[0]*b)*s,Y+(u[1]*a+v[1]*b)*s])};
 let was=null;for(const[,a,b,n,m,D]of L.SEG){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,u=D||[dx/l,dy/l],e=[u[0]*.5,u[1]*.5];poly([[a[0]-n[0]-e[0],a[1]-n[1]-e[1]],[a[0]+n[0]-e[0],a[1]+n[1]-e[1]],[b[0]+m[0]+e[0],b[1]+m[1]+e[1]],[b[0]-m[0]+e[0],b[1]-m[1]+e[1]]]);
  if(D){const h=Math.hypot(...n),w=L.mist?h*Math.min(.86,.47+.03*h):1.45,z=[-u[1]*w,u[0]*w],o=[u[0]*.9,u[1]*.9];if(L.mist&&(!was||was[0]!==a[0]||was[1]!==a[1])){for(const q of was?[a,was]:[a]){x.moveTo(q[0]+w,q[1]);x.arc(q[0],q[1],w,0,TAU)}}was=b;poly([[a[0]-z[0]-o[0],a[1]-z[1]-o[1]],[a[0]+z[0]-o[0],a[1]+z[1]-o[1]],[b[0]+z[0]+o[0],b[1]+z[1]+o[1]],[b[0]-z[0]+o[0],b[1]-z[1]+o[1]]])}}
 for(const d of L.DIA)if(L.mist){x.moveTo(d[2]+d[4],d[3]);x.arc(d[2],d[3],d[4]*1.08,0,TAU)}else poly(dia(d[2],d[3],d[4]));x.fill('nonzero');for(const o of L.OUT){x.save();x.translate(o.x0,o.y0);x.scale(o.k,o.k);x.fill(new Path2D(o.d));x.restore()}for(const e of L.TXT){if(e.hat){const H=F.hat[e.hat],k=e.w/H.w;x.save();x.translate(540-e.w/2,e.y);x.scale(k,k);x.fill(new Path2D(H.d),'nonzero');x.restore();continue}x.textAlign='center';let z=e.z;do x.font=e.f.replace('$',z--);while(x.measureText(e.t).width>850&&z>18);x.fillText(e.t,540,e.y)}
 const px=x.getImageData(0,0,w,h).data,N=w*h,cov=new Float32Array(N);for(let i=0;i<N;i++)cov[i]=px[i*4]/255;
 const blur=(a,s)=>{const r=Math.ceil(s*2.6),k=[];let n=0;for(let i=-r;i<=r;i++){const v=Math.exp(-i*i/2/s/s);k.push(v);n+=v}for(let i in k)k[i]/=n;const b=new Float32Array(N),K=k.length;for(let y=0;y<h;y++)for(let X=r,o=y*w+r;X<w-r;X++,o++){let v=0;for(let j=0;j<K;j++)v+=k[j]*a[o+j-r];b[o]=v}const c2=new Float32Array(N);for(let y=r;y<h-r;y++)for(let X=0,o=y*w;X<w;X++,o++){let v=0;for(let j=0;j<K;j++)v+=k[j]*b[o+(j-r)*w];c2[o]=v}return c2};
 const b1=blur(cov,.56);for(let i=0;i<N;i++)b1[i]=Math.min(1,Math.max(0,(b1[i]-.5)*1.7+.5));
 /* exact distance to the edge of the ink, for the rounded relief */
 const D=9*q,INF=1e6,g=new Float32Array(N);for(let X=0;X<w;X++){let d=0;for(let y=0;y<h;y++){const o=y*w+X;d=b1[o]>.5?d+1:0;g[o]=d}d=0;for(let y=h-1;y>=0;y--){const o=y*w+X;d=b1[o]>.5?d+1:0;if(d<g[o])g[o]=d}}
 const R1=Math.ceil(D),hg=new Float32Array(N);for(let y=0;y<h;y++)for(let X=0,o=y*w;X<w;X++,o++){if(!g[o])continue;let m=g[o]*g[o];for(let j=1;j<=R1&&j*j<m;j++){const a=X-j>=0?g[o-j]:0,b=X+j<w?g[o+j]:0,v=Math.min(a,b);const s=v*v+j*j;if(s<m)m=s}hg[o]=Math.sqrt(Math.min(1,Math.sqrt(m)/D))}
 /* sand and snow: a pressed path, and what was pushed up along its edges */
 let h2;if(L.dig){const a=blur(b1,3.4),b=blur(a,9.5);h2=a;for(let i=0;i<N;i++)h2[i]=b[i]*.95-a[i]*1.5;if(L.TXT.length)for(let i=Math.max(0,(L.TXT[0].y-L.TXT[0].z-14-Y0)*q|0)*w;i<N;i++)h2[i]*=.12}else h2=blur(hg,1);const hf=T.DataUtils.toHalfFloat,o=new Uint16Array(N*2);for(let i=0;i<N;i++)if(b1[i]>0||h2[i]){o[i*2]=hf(b1[i]);o[i*2+1]=hf(h2[i])}
 /* time map: every piece of ink drawn with its moment, the earliest wins */
 const V=[],Z=[],quad=(p,z)=>{for(const i of[0,1,2,0,2,3]){V.push(p[i][0]/W*2-1,(p[i][1]-Y0)/HH*2-1,0);Z.push(z)}};
 /* sand and snow also need the banks beside the path; each spot belongs to the nearest stroke: a wider ring (+64 each) gives way to a narrower one */
 let sq=0;
 for(const[wd,zz]of L.dig?[[5,0],[11,64],[17,128],[24,192],[33,256]]:[[0,0]]){for(const[z0,a,b,n,m,D]of L.SEG){if(zz&&sq++%6)continue;const z=z0+zz;const l=Math.hypot(...n)||1,l2=Math.hypot(...m)||1,n1=[n[0]*(1+(4+wd)/l),n[1]*(1+(4+wd)/l)],m1=[m[0]*(1+(4+wd)/l2),m[1]*(1+(4+wd)/l2)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,e=[dx/d*(1.5+wd),dy/d*(1.5+wd)],s=[-dy/d*3.5,dx/d*3.5];quad([[a[0]-n1[0]-e[0],a[1]-n1[1]-e[1]],[a[0]+n1[0]-e[0],a[1]+n1[1]-e[1]],[b[0]+m1[0]+e[0],b[1]+m1[1]+e[1]],[b[0]-m1[0]+e[0],b[1]-m1[1]+e[1]]],z);
  if(D){const w=L.mist?Math.hypot(...n)+6+wd:5,c=[-D[1]*w,D[0]*w],o=[D[0]*(L.mist?w:2.5),D[1]*(L.mist?w:2.5)];quad([[a[0]-c[0]-o[0],a[1]-c[1]-o[1]],[a[0]+c[0]-o[0],a[1]+c[1]-o[1]],[b[0]+c[0]+o[0],b[1]+c[1]+o[1]],[b[0]-c[0]+o[0],b[1]-c[1]+o[1]]],z)}}
 for(const[z,a,b,n0]of L.TQ){const l=Math.hypot(...n0)||1,n=[n0[0]*(1+wd/l),n0[1]*(1+wd/l)];quad([[a[0]-n[0],a[1]-n[1]],[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]]],z+zz)}
 for(const d of L.DIA)for(let i=1;i<=8;i++)quad(dia(d[2],d[3],(d[4]*(L.mist?1.6:1)+3+wd)*i/8),d[0]+(d[1]-d[0])*i/8+zz)}
 return{w,h,o,dig:L.dig,V:new Float32Array(V),Z:new Float32Array(Z)}}
function useInk(m){const u=mat.uniforms;if(u.ink.value)u.ink.value.dispose();const t=new T.DataTexture(m.o,m.w,m.h,T.RGFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;u.ink.value=t;
 if(!timRT)timRT=new T.WebGLRenderTarget(m.w,m.h,{type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const s=new T.Scene(),c=new T.Camera(),f=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'void main(){gl_Position=vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(5000.);}',depthTest:false,depthWrite:false,blending:T.NoBlending}));f.renderOrder=0;f.frustumCulled=false;
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(m.V,3));g.setAttribute('z',new T.BufferAttribute(m.Z,1));const q=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'attribute float z;varying float v;void main(){v=z;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying float v;void main(){gl_FragColor=vec4(v);}',side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.MinEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor}));q.renderOrder=1;q.frustumCulled=false;s.add(f,q);
 const a=R.autoClear;R.autoClear=false;if(!timA)timA=new T.WebGLRenderTarget(m.w,m.h,{type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});R.setRenderTarget(timA);R.render(s,c);
 const fm=new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D a;void main(){float v=texture2D(a,u).r;gl_FragColor=vec4(v>3000.?500.:mod(v,64.));}',uniforms:{a:{value:timA.texture}},depthTest:false,depthWrite:false,blending:T.NoBlending}),fs=new T.Scene(),fq=new T.Mesh(new T.PlaneGeometry(2,2),fm);fq.frustumCulled=false;fs.add(fq);R.setRenderTarget(timRT);R.render(fs,c);fq.geometry.dispose();fm.dispose();R.setRenderTarget(null);R.autoClear=a;u.tim.value=timRT.texture;for(const o of[f,q]){o.geometry.dispose();o.material.dispose()}}
/* ---------- scene ---------- */
function star(x,cx,cy,q,lw){x.save();x.translate(cx,cy);x.lineWidth=lw;for(let k=0;k<2;k++){x.rotate(Math.PI/4);x.strokeRect(-q*.62,-q*.62,q*1.24,q*1.24)}x.beginPath();for(let k=0;k<8;k++){const a=k*TAU/8;x.moveTo(0,0);x.ellipse(Math.cos(a)*q*.3,Math.sin(a)*q*.3,q*.2,q*.075,a,0,TAU)}x.fill();x.restore()}
function border(){const k=1.34,c=cv(W*k,H*k),x=c.getContext('2d');x.scale(k,k);x.fillStyle='#000';x.fillRect(0,0,W,H);const A=44,B=112;
 x.fillStyle='rgb(0,255,0)';x.beginPath();x.rect(A,A,W-2*A,H-2*A);x.rect(B,B,W-2*B,H-2*B);x.fill('evenodd');
 x.strokeStyle=x.fillStyle='rgb(255,0,0)';x.lineWidth=5;x.strokeRect(A,A,W-2*A,H-2*A);x.lineWidth=3;x.strokeRect(B,B,W-2*B,H-2*B);x.lineWidth=1.5;x.strokeRect(B+12,B+12,W-2*B-24,H-2*B-24);
 const m=(A+B)/2,nx=14,ny=26;const at=[];for(let i=0;i<=nx;i++){const X=m+(W-2*m)*i/nx;at.push([X,m,i],[X,H-m,i])}for(let j=1;j<ny;j++){const Y=m+(H-2*m)*j/ny;at.push([m,Y,j],[W-m,Y,j])}
 for(const[X,Y,i]of at){if(i%2===0)star(x,X,Y,25,2.2);else{x.save();x.fillStyle='rgb(0,0,255)';x.beginPath();x.arc(X,Y,7,0,TAU);x.fill();x.restore();for(let q=0;q<4;q++){const a=q*TAU/4+TAU/8;x.beginPath();x.ellipse(X+Math.cos(a)*15,Y+Math.sin(a)*15,6.5,2.6,a,0,TAU);x.fill()}}}
 const t=new T.CanvasTexture(c);t.anisotropy=8;t.generateMipmaps=true;return t}
function foot(){const c=cv(1024,128),x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,128);x.fillStyle='#fff';x.textAlign='center';x.font='600 62px "Nunito Sans",sans-serif';x.fillText('tebrikdavet.com',512,84);return new T.CanvasTexture(c)}
/* the view behind the steamed window: the Bosphorus at dusk, x from X0 to X0+VW in page units */
function view(wide){const X0=wide?-1400:-60,VW=wide?3880:1200,k=wide?.74:.9,c=cv(VW*k,2040*k),x=c.getContext('2d');let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;x.scale(k,k);x.translate(-X0,60);
 const g=x.createLinearGradient(0,-60,0,1180);for(const[a,b]of[[0,'#060d2b'],[.35,'#14235a'],[.62,'#2b2560'],[.82,'#5d2a5c'],[.94,'#98424c'],[1,'#c96a42']])g.addColorStop(a,b);x.fillStyle=g;x.fillRect(X0,-60,VW,1260);
 for(let i=0;i<VW/16;i++){x.fillStyle='rgba(255,244,220,'+(.2+rn()*.6)+')';x.beginPath();x.arc(X0+rn()*VW,-40+rn()*560,.8+rn()*1.6,0,TAU);x.fill()}
 const hill=(y,a,col,f)=>{x.fillStyle=col;x.beginPath();x.moveTo(X0,1300);for(let i=X0;i<=X0+VW;i+=12)x.lineTo(i,y-a*(.5+.5*Math.sin(i*.0031*f+f*2))-a*.35*Math.sin(i*.0083*f+f)-rn()*3);x.lineTo(X0+VW,1300);x.fill()};
 hill(1120,130,'#4a2c5c',1);hill(1165,90,'#20193f',1.7);
 const w=x.createLinearGradient(0,1170,0,1980);w.addColorStop(0,'#b85f55');w.addColorStop(.12,'#5d3a63');w.addColorStop(.5,'#142250');w.addColorStop(1,'#050b22');x.fillStyle=w;x.fillRect(X0,1180,VW,860);
 for(let i=0;i<VW/5;i++){const y=1184+Math.pow(rn(),1.6)*780;x.fillStyle=rn()<.5?'rgba(255,176,110,'+rn()*.16+')':'rgba(8,14,44,'+rn()*.3+')';x.fillRect(X0+rn()*VW,y,20+rn()*130*(y-1100)/400,1.5+(y-1180)/260)}
 /* lights along the shore, and their trails on the water */
 const C=['255,190,96','255,150,70','255,226,170','255,112,92','130,205,255'];for(let i=0;i<VW/17;i++){const X=X0+rn()*VW,y=1172-Math.pow(rn(),2)*130,r=3+rn()*5,q=C[rn()*C.length|0];let h=x.createRadialGradient(X,y,0,X,y,r*5);h.addColorStop(0,'rgba('+q+',.95)');h.addColorStop(.2,'rgba('+q+',.6)');h.addColorStop(1,'rgba('+q+',0)');x.fillStyle=h;x.fillRect(X-r*5,y-r*5,r*10,r*10);if(y>1120){const l=90+rn()*330;h=x.createLinearGradient(0,1184,0,1184+l);h.addColorStop(0,'rgba('+q+',.5)');h.addColorStop(1,'rgba('+q+',0)');x.fillStyle=h;x.fillRect(X-r,1184,r*2,l)}}
 const tx=c=>{const t=new T.CanvasTexture(c);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;return t};let a=c;for(const d of[4,4,2]){const b=cv(a.width/d,a.height/d),z=b.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(a,0,0,b.width,b.height);a=b}
 return{a:tx(c),b:tx(a),box:[X0,-60,VW,2040],px:[1/a.width,1/a.height]}}
const VS=`varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`precision highp float;varying vec2 p;uniform sampler2D ink,tim,bor,ft;uniform vec3 pa,pb,pf;uniform vec2 res;uniform vec4 area;uniform vec2 px;uniform float now,foot,sweep,wide;uniform vec3 eye,tip,dir,lamp;uniform float penOn,glass,pic,sade,dig;uniform sampler2D ph;uniform sampler2D va,vb;uniform vec4 vbox,drip[6];uniform vec2 vpx;
float h1(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return ns(q)*.5+ns(q*2.1)*.25+ns(q*4.3)*.125+ns(q*8.7)*.0625;}
// what a polished gold surface would mirror: a dark room with a warm window and a lamp
vec3 room(vec3 r){float a=r.y*.5+.5;vec3 c=mix(vec3(.10,.045,.008),vec3(.78,.44,.10),smoothstep(.12,.75,a));c+=vec3(1.,.80,.42)*smoothstep(.10,.0,abs(r.x*.8+r.y*.5-.22+sweep))*.75;c+=vec3(1.,.72,.30)*pow(max(0.,dot(normalize(r),normalize(vec3(-.35,.62,.7)))),22.)*1.3;return c;}
#if SCENE==1
vec3 far(vec2 u){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);c+=texture2D(vb,u+vec2(float(i),float(j))*vpx*1.1).rgb*w;}return c/16.;}
float wet(vec2 q){float m=0.;vec2 u=(q-area.xy)/area.zw;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)m=smoothstep(-.01,.03,now-texture2D(tim,u).r)*smoothstep(.15,.85,texture2D(ink,u).r);
 for(int i=0;i<6;i++){vec4 d=drip[i];float a=now-d.z;if(a<=0.||d.w<=0.)continue;float l=d.w*(1.-exp(-a*.5))*(.9+.1*sin(a*2.3+d.x)),y=q.y-d.y,x=q.x-d.x-5.*sin(y*.031+d.x)-2.*sin(y*.09);float h=clamp(y,0.,l),r=mix(2.6,4.6,h/max(l,1.))+3.*exp(-pow((y-l)/9.,2.));m=max(m,1.-smoothstep(r-1.2,r+1.2,length(vec2(x,y-h))));}
 vec2 f=(q-vec2(540.,1690.))/vec2(440.,55.)+.5;if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.)m=max(m,texture2D(ft,vec2(f.x,1.-f.y)).r*foot);return m;}
/* a window someone breathed on: steam, and clear glass where a finger passed */
vec3 window_(){vec2 q=p,o=q+(eye.xy-vec2(540.,-960.))*vec2(.05,-.05),u=(o-vbox.xy)/vbox.zw;u.y=1.-u.y;
 float c=wet(q),cx=wet(q+vec2(2.5,0.))-wet(q-vec2(2.5,0.)),cy=wet(q+vec2(0.,2.5))-wet(q-vec2(0.,2.5));
 float br=smoothstep(-.25,1.15,now),n=fb(q*.0042)+.35*fb(q*.017+9.),e=length((q-vec2(540.,960.))/vec2(780.,1180.));if(wide>.5)e=length((q-vec2(540.,960.))/vec2(1700.,1250.));
 float st=smoothstep(1.,.62,(e+n*.42-.28)/max(br*1.12,.01))*smoothstep(0.,.9,now+.2);st*=.90+.10*fb(q*.008+3.);
 vec3 clear=texture2D(va,clamp(u+vec2(cx,-cy)*.012,0.,1.)).rgb,b=far(u);clear=pow(clear,vec3(2.2))*1.05;b=pow(b,vec3(2.2));
 // fine drops that make up the steam, each one a tiny lens
 vec2 g=q/4.2,id=floor(g);vec2 cc=fract(g)-.5-(vec2(h1(id),h1(id+7.))-.5)*.5;float dr=smoothstep(.34,.1,length(cc)),sp=dr*(.5+.5*cc.y*-3.)*h1(id+3.);
 vec2 g2=q/23.,i2=floor(g2);vec2 c2=fract(g2)-.5-(vec2(h1(i2+1.),h1(i2+5.))-.5)*.6;float on=step(.94,h1(i2+11.)),r2=.10+.16*h1(i2+21.),d2=length(c2),big=on*smoothstep(r2,r2-.05,d2);
 vec3 mist=mix(b,vec3(.56,.62,.72),.62)*(.86+.20*fb(q*.03))+(sp-.16)*.10;
 mist=mix(mist,pow(texture2D(va,clamp(u-c2*vec2(1.,-1.)*.05,0.,1.)).rgb,vec3(2.2))*.9+vec3(.5)*smoothstep(.07,.0,length(c2+r2*.35)),big*.55);
 clear/=1.+2.6*c*st*dot(clear,vec3(.4,.45,.15));
 vec3 col=mix(clear,mist,st*(1.-c));
 // water pushed to the edge of the finger's path: bright below, dark above
 float ed=clamp(length(vec2(cx,cy)),0.,1.)*st;col+=vec3(.75,.82,.95)*ed*clamp(.25-cy*.55-cx*.3,0.,1.)*.45;col*=1.-.38*ed*clamp(cy+cx*.4,0.,1.);
 return col;}
#endif
#if SCENE==2
/* wet sand or fresh snow with a finger's path pressed into it */
vec2 mark(vec2 q){vec2 m=vec2(0.),u=(q-area.xy)/area.zw;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)m=texture2D(ink,u).rg*smoothstep(-.03,.2,now-texture2D(tim,u).r);
 vec2 f=(q-vec2(540.,1690.))/vec2(440.,55.)+.5;if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.){float t=texture2D(ft,vec2(f.x,1.-f.y)).r*foot;m+=vec2(t,-.55*t);}return m;}
float land(vec2 q,float hm){float w=fb(q*.0026+4.)*2.-1.,h;
 if(dig<1.5){float r=sin((q.y+q.x*.22+w*150.+ns(q*.011)*26.)*.098);h=r*r*r*1.1+r*1.3+fb(q*.02)*7.;}
 else h=fb(q*.0045+2.)*46.+fb(q*.03)*3.2;
 return h+hm*(dig<1.5?15.:19.);}
vec3 ground_(){vec2 q=p;const float e=1.6;vec2 m=mark(q);float h=land(q,m.y),hx=land(q+vec2(e,0.),mark(q+vec2(e,0.)).y),hy=land(q+vec2(0.,e),mark(q+vec2(0.,e)).y);
 float g1=h1(floor(q*.9)),g2=h1(floor(q*.45)+31.);vec3 N=normalize(vec3(-(hx-h)/e+(g1-.5)*(dig<1.5?.30:.12),-(hy-h)/e+(g2-.5)*(dig<1.5?.24:.10),1.));
 vec3 L=normalize(vec3(-.62,-.52,dig<1.5?.50:.46));float nl=max(0.,dot(N,L));
 // the low sun cannot reach the bottom of the path
 vec2 d=normalize(L.xy);float s1=mark(q+d*9.).y,s2=mark(q+d*17.).y,sh=clamp((max(s1,s2*.9)-m.y)*.95,0.,1.)*smoothstep(.05,.5,m.x);nl*=1.-.72*sh;
 vec3 al,sun,sky;if(dig<1.5){al=mix(vec3(.50,.335,.19),vec3(.66,.47,.29),fb(q*.008)*.9+g1*.35);al*=.82+.30*h1(floor(q*1.1)+9.);sun=vec3(2.0,1.42,.90);sky=vec3(.20,.24,.34);}
 else{al=vec3(.80,.86,.93)*(.96+.06*g1);sun=vec3(1.42,1.16,.98);sky=vec3(.20,.33,.62);}
 al*=1.-m.x*((dig<1.5?.46:.30)+(dig<1.5?.34:.42)*(1.-smoothstep(.12,.3,abs(m.y))));if(dig>1.5)al=mix(al,al*vec3(.62,.80,1.12),m.x);
 vec3 col=al*(sun*nl+sky*(.75+.25*N.z));
 float k=length((q-vec2(300.,520.))/vec2(1250.,1700.));col*=mix(1.12,.62,smoothstep(.1,1.05,k));
 if(dig<1.5){// the tide comes and goes below the writing
  float y=q.y-(1800.+26.*sin(now*.62)+44.*(fb(vec2(q.x*.0042,now*.05))-.45)+10.*ns(vec2(q.x*.03,now*.3))),damp=smoothstep(-130.,-8.,q.y-(1790.+44.*(fb(vec2(q.x*.0042,now*.05))-.45)));
  col*=mix(vec3(1.),vec3(.50,.52,.58),damp);float fo=ns(q*.05+now*.25)*.5+ns(q*.13-now*.2)*.35+ns(q*.3)*.2;
  vec3 wa=mix(vec3(.16,.27,.27),vec3(.03,.13,.17),smoothstep(0.,150.,y))+vec3(.5,.36,.22)*pow(ns(vec2(q.x*.012,q.y*.07-now*.5)),6.)*.5;
  col=mix(col,wa,smoothstep(-2.,10.,y));col=mix(col,vec3(.92,.88,.82),smoothstep(-5.,0.,y)*max(smoothstep(30.,2.,y)*(.72+.28*ns(q*.4)),smoothstep(.45,.95,fo)*smoothstep(130.,10.,y)*.75));}
 else{// ice crystals, and a little snow in the air
  vec2 c=floor(q/7.);float r=h1(c);vec2 o=fract(q/7.)-.5-(vec2(h1(c+3.),h1(c+8.))-.5)*.6;col+=vec3(1.,.97,.92)*step(.965,r)*smoothstep(.22,.0,length(o))*(.25+.75*pow(.5+.5*sin(now*1.7+r*900.),4.))*(.35+nl);
  for(int i=0;i<3;i++){float z=float(i),s=150.+z*90.;vec2 w=q+vec2(38.*sin(now*.5+z*2.+q.y*.004),-now*(70.+z*46.)),ci=floor(w/s),f=fract(w/s)-.5-(vec2(h1(ci+z*7.),h1(ci+z*13.+2.))-.5)*.7;float R=(.018+.02*h1(ci+5.+z));col=mix(col,vec3(1.),step(.45,h1(ci+z*3.+1.))*smoothstep(R,R*.25,length(f))*(.75-.18*z));}}
 return col;}
#endif
void main(){
#if SCENE==2
 {vec3 col=ground_();vec2 vv=(gl_FragCoord.xy/res-.5)*mix(1.,.8,wide);col*=1.-.5*dot(vv,vv);col=col/(1.+col*.22);gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2))+(h1(gl_FragCoord.xy+now)-.5)/200.,1.);return;}
#elif SCENE==1
 {vec3 col=window_();vec2 vv=(gl_FragCoord.xy/res-.5)*mix(1.,.8,wide);col*=1.-.45*dot(vv,vv);gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2))+(h1(gl_FragCoord.xy+now)-.5)/200.,1.);return;}
#else
 vec2 q=p;vec3 V=normalize(eye-vec3(p.x,-p.y,0.));
 float gr=fb(q*.06)*.6+ns(q*vec2(.9,.12))*.2+ns(q*vec2(.14,1.1))*.2,fine=h1(floor(q*1.6));
 vec3 paper=mix(pa,pb,gr)*(.95+.1*fine);
 vec3 L=lamp-vec3(p.x,-p.y,0.);float dl=length(L);L/=dl;float li=.42+2.5*exp(-dl*dl/(820.*820.));
 // shadow of the pen: a slanting line that softens away from the nib
 float sh=0.;
 vec3 b=texture2D(bor,vec2(p.x/1080.,1.-p.y/1920.)).rgb*max(0.,1.-pic)*(1.-sade)*step(0.,p.x)*step(p.x,1080.)*step(0.,p.y)*step(p.y,1920.);
 paper=mix(paper,pf,b.g*.9);paper=mix(paper,vec3(.42,.05,.035),b.b);
 vec3 col=paper*li*(1.-sh);
 // a picture to write on, printed edge to edge
 // under printed details (pic 2) the scenery sits lower and dimmer
 if(pic>.5)col=(1.-step(1.5,pic)*.62*smoothstep(1250.,1360.,p.y)*smoothstep(1700.,1560.,p.y))*pow(texture2D(ph,clamp(vec2(p.x/1080.,1.-(p.y-step(1.5,pic)*190.*smoothstep(850.,1400.,p.y))/1920.),0.,1.)).rgb,vec3(2.2))*mix(.92,1.2,clamp(li/2.9,0.,1.));
 // on a wide screen the sheet lies on a walnut desk; the film never shows it
 if(wide>.5){vec2 e=max(vec2(0.)-p,p-vec2(1080.,1920.));float out_=max(e.x,e.y),d=length(max(e-vec2(-6.,-6.),0.));
  float bd=floor(p.y/470.),yy=p.y+bd*91.,w=ns(vec2(p.x*.0016+bd*7.3,yy*.011))*5.,g=.5+.5*sin((yy*.055+w*3.4+ns(vec2(p.x*.004,yy*.05))*2.2)),f=ns(vec2(p.x*.018,yy*.75))*.55+ns(vec2(p.x*.05,yy*1.9))*.45;
  vec3 wd=mix(vec3(.030,.013,.007),vec3(.105,.046,.020),g*.55+f*.45)*(.8+.4*h1(vec2(bd,3.)));wd*=1.-.75*smoothstep(5.,0.,abs(fract(p.y/470.)*470.-235.)-231.);
  vec3 H=normalize(L+V);wd=wd*(.34+2.1*exp(-dl*dl/(1250.*1250.)))+vec3(.5,.36,.2)*pow(max(0.,H.z),90.)*.16;
  vec2 o=max(max(vec2(14.,26.)-p,p-vec2(1108.,1950.)),0.);wd*=1.-.72*exp(-dot(o,o)/(46.*46.));
  col=mix(col,wd,smoothstep(-.8,.8,out_));col+=vec3(.05,.06,.08)*smoothstep(5.,0.,abs(out_+3.))*li*.5;}
 // gold leaf of the border, quiet
 {float n1=fb(q*.22)-.45,n2=fb(q*.22+40.)-.45;vec3 N=normalize(vec3(n1*.5,n2*.5,1.));vec3 g=room(reflect(-V,N))*.62+vec3(.16,.085,.015);col=mix(col,g*li*(1.-sh),b.r*.85*(1.-sade));
  // condolence paper: one thin silver frame, nothing else
  if(sade>.5&&pic<.5){vec2 h=vec2(540.,960.),d=abs(p-h)-(h-vec2(56.));float r=max(d.x,d.y);col=mix(col,vec3(.42,.44,.48)*li*(1.-sh),.75*smoothstep(1.9,.9,abs(r)));}}
 // the ink
 // on a picture the writing needs a soft dark halo to stay readable
 if(pic>.5){float s=0.;for(int i=0;i<12;i++){float a=float(i)*2.39996,r=7.+float(i)*1.9;vec2 u=(p+vec2(cos(a),sin(a))*r+vec2(3.,5.)-area.xy)/area.zw;s+=texture2D(ink,u).r*step(0.,now-texture2D(tim,u).r);}col*=1.-.55*smoothstep(0.,.5,s/12.);}
 vec2 uv=(p-area.xy)/area.zw;if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec2 k=texture2D(ink,uv).rg;float age=now-texture2D(tim,uv).r;float on=smoothstep(-.008,.008,age)*smoothstep(.25,.75,k.r);
  float wet=exp(-max(0.,age)/1.5);float e=1.;vec2 g=vec2(texture2D(ink,uv+vec2(px.x*e,0.)).g-texture2D(ink,uv-vec2(px.x*e,0.)).g,texture2D(ink,uv+vec2(0.,px.y*e)).g-texture2D(ink,uv-vec2(0.,px.y*e)).g);
  float s1=fb(q*.5)-.45,s2=fb(q*.5+77.)-.45;vec3 N=normalize(vec3(-g.x*mix(3.2,5.2,wet)+s1*mix(.55,.05,wet),g.y*mix(3.2,5.2,wet)+s2*mix(.55,.05,wet),1.));
  vec3 rf=room(reflect(-V,N)),c=rf*mix(.95,1.1,wet)+vec3(.30,.165,.03)*mix(1.,.75,wet);
  float sp=pow(max(0.,dot(reflect(-L,N),V)),mix(26.,120.,wet));c+=vec3(1.,.9,.62)*sp*mix(.5,1.9,wet);
  float tw=step(.985,h1(floor(q*.8)))*pow(.5+.5*sin(now*3.+h1(floor(q*.8)+9.)*40.),6.);c+=vec3(1.,.85,.5)*tw*.9*(1.-wet);
  if(sade>.5)c=vec3(.93,.96,1.)*dot(c,vec3(.36,.46,.18))*1.25;
  // soft edge where the ink sits on the paper
  float am=texture2D(ink,uv-px*3.).r*smoothstep(-.012,.02,now-texture2D(tim,uv-px*3.).r);col*=1.-.45*am*(1.-on);
  col=mix(col,c*mix(1.,li*.75,.55)*(1.-sh*.75),on);}
 {vec2 f=(p-vec2(540.,1690.))/vec2(440.,55.)+.5;if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.)col=mix(col,vec3(.93,.70,.33),texture2D(ft,vec2(f.x,1.-f.y)).r*foot);}
 vec2 vv=(gl_FragCoord.xy/res-.5)*mix(1.,.8,wide);col*=1.-.55*dot(vv,vv)*1.3;
 col=col/(1.+col*.18);gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2))+(h1(gl_FragCoord.xy+now)-.5)/200.,1.);
#endif
}`;
const NZ=`float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bump(vec3 N,vec3 P,float h,float k){vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(det)*N-k*g);}
`;
async function init(canvas,base,ver){BASE=base||'';Q=ver||'';const load=(u,k)=>fetch(BASE+u+Q).then(r=>{if(!r.ok)throw Error(u);return r[k]()});const[f,hats,meta,bin]=await Promise.all([load('harf.json','json'),load('hat.json','json'),load('el.json','json'),load('el.bin','arrayBuffer'),document.fonts.load('600 62px "Nunito Sans"'),document.fonts.load('50px "Yeseva One"','ağşİ'),document.fonts.load('700 48px "Nunito Sans"','ağşİ'),document.fonts.load('36px "Nunito Sans"','ağşİ').catch(()=>0)]);F=f;F.hat=hats;
 R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;if(!R.capabilities.isWebGL2||!R.extensions.has('EXT_color_buffer_float')&&!R.extensions.has('EXT_color_buffer_half_float'))throw Error('webgl');
 sc=new T.Scene();sc.background=new T.Color('#030914');cam=new T.PerspectiveCamera(32,W/H,10,9000);const V3=(...a)=>({value:new T.Vector3(...a)});
 mat=new T.ShaderMaterial({defines:{SCENE:0},vertexShader:VS,fragmentShader:FS,uniforms:{ink:{value:null},tim:{value:null},bor:{value:border()},ft:{value:foot()},area:{value:new T.Vector4(0,Y0,W,HH)},px:{value:new T.Vector2(.5/W,.5/HH)},res:{value:new T.Vector2(W,H)},now:{value:0},wide:{value:0},foot:{value:0},sweep:{value:0},eye:V3(),tip:V3(),dir:V3(),lamp:V3(260,-420,620),penOn:{value:1},glass:{value:0},dig:{value:0},pic:{value:0},sade:{value:0},ph:{value:null},va:{value:null},vb:{value:null},vbox:{value:new T.Vector4()},vpx:{value:new T.Vector2()},drip:{value:Array.from({length:6},()=>new T.Vector4())},pa:V3(),pb:V3(),pf:V3()}});
 const g=new T.PlaneGeometry(7600,4200);g.translate(540,-960,0);sc.add(new T.Mesh(g,mat));
 pen=new T.Group();sc.add(pen);const c=cv(256,1024),x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,1024);gr.addColorStop(0,'#1f0d06');gr.addColorStop(.5,'#3a190b');gr.addColorStop(1,'#5a2a12');x.fillStyle=gr;x.fillRect(0,0,256,1024);for(let i=0;i<420;i++){x.fillStyle=Math.random()<.5?'rgba(40,15,4,.16)':'rgba(255,200,130,.10)';x.fillRect(Math.random()*256,Math.random()*1024,1+Math.random()*2,80+Math.random()*400)}
 const tt=new T.CanvasTexture(c);tt.encoding=T.sRGBEncoding;const wood=new T.MeshPhysicalMaterial({map:tt,roughness:.42,clearcoat:.5,clearcoatRoughness:.3}),cut=new T.MeshStandardMaterial({color:'#7d4a20',roughness:.6}),au=new T.MeshStandardMaterial({color:'#ffc24d',roughness:.22,metalness:.6,emissive:'#7a4200',emissiveIntensity:.45});
 const put=(g,m,y=0,rx=0)=>{const o=new T.Mesh(g,m);o.position.y=y;o.rotation.x=rx;pen.add(o);return o};
 put(new T.LatheGeometry([[13.5,136],[14,140],[14.5,330],[17,342],[15.5,352],[16.5,362],[14.5,376],[15,700],[17.5,712],[16,722],[17,732],[15,746],[14.5,960],[13,1060],[9,1078],[0,1082]].map(a=>new T.Vector2(...a)),40),wood);
 /* slanted nib: a shaft that is cut away to a flat edge */
 {const n=40,m=24,ps=[],id=[];for(let j=0;j<=m;j++){const y=j/m*138,k=j/m,hw=5.2+(13.5-5.2)*sm(.25,.95,k),th=1.1+(13.5-1.1)*Math.pow(k,2.1);for(let i=0;i<=n;i++){const a=i/n*TAU;ps.push(Math.cos(a)*hw,y+(j?0:Math.cos(a)*1.2),Math.sin(a)*th-(1-k)*9*k)}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;id.push(a,b,a+1,a+1,b,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(id);g.computeVertexNormals();const cl=[],cG=new T.Color('#ffbe45'),cW=new T.Color('#8a5426');for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const y=j/m*138,c=cG.clone().lerp(cW,sm(26+5*Math.sin(i*1.7),34+5*Math.sin(i*1.7),y));cl.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(cl,3));cut.color.set('#fff');cut.vertexColors=true;cut.roughness=.38;cut.side=T.DoubleSide;put(g,cut);
  const sl=new T.Mesh(new T.PlaneGeometry(1.1,62),new T.MeshBasicMaterial({color:'#160803',side:T.DoubleSide}));sl.position.set(0,62,5.5);sl.rotation.x=.13;pen.add(sl)}
 sc.add(new T.HemisphereLight('#ffe6c6','#1d3266',.50));KEY=[];for(const[a,b]of[[0,0],[130,60],[-60,130],[70,-120]]){const l=new T.DirectionalLight('#ffdcae',.44);l.off=new T.Vector3(-560+a,640+b,900);l.castShadow=true;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-900,right:900,top:900,bottom:-900,near:100,far:2600});l.shadow.bias=-.0012;l.shadow.normalBias=3;l.shadow.radius=3;sc.add(l,l.target);KEY.push(l)}const rim=new T.DirectionalLight('#8fb4ff',.35);rim.position.set(900,300,400);sc.add(rim);
 const sp=new T.Mesh(g.clone(),new T.ShadowMaterial({color:'#02040c',opacity:.62}));sp.position.z=.6;sp.receiveShadow=true;sc.add(sp);
 const sk=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.52,clearcoat:.0,sheen:.35,sheenRoughness:.5,sheenColor:new T.Color('#ff9a72')});
 sk.onBeforeCompile=q=>{q.vertexShader='attribute float nail;attribute vec3 bp;varying float vN;varying vec3 vB;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvN=nail;vB=bp;');
  q.fragmentShader='varying float vN;varying vec3 vB;\n'+NZ+q.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.50+.12*n3(vB*9.),.20,vN);').replace('#include <color_fragment>','#include <color_fragment>\n{float a=n3(vB*3.1),b=n3(vB*14.);diffuseColor.rgb*=mix(vec3(1.),vec3(.93+.14*a,.88+.22*a,.88+.22*a)*(.95+.10*b),1.-vN);}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float h=n3(vB*vec3(26.,18.,26.))*.55+n3(vB*52.)*.3;normal=bump(normal,-vViewPosition,h*(1.-vN),.20);}').replace('#include <output_fragment>','{float nv=saturate(dot(normalize(normal),normalize(vViewPosition)));outgoingLight+=diffuseColor.rgb*vec3(.34,.07,.035)*(.28+.72*pow(1.-nv,2.))*(1.-vN*.6);}\n#include <output_fragment>')};
 const cl=new T.MeshStandardMaterial({color:'#d9cfba',roughness:.95,side:T.DoubleSide});cl.onBeforeCompile=q=>{q.vertexShader='varying vec3 vB;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');q.fragmentShader='varying vec3 vB;\n'+NZ+q.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 a=vB*vec3(30.);float h=(sin(a.x*1.0+a.y*1.0)+sin(a.x*1.0-a.y*1.0+a.z))*.16+n3(vB*22.)*.5;normal=bump(normal,-vViewPosition,h,.5);}')};
 let o=0;const part=(m,mt,skin)=>{const n=m.n*3,un=(lo,hi)=>{const a=new Uint16Array(bin,o,n),r=new Float32Array(n);for(let i=0;i<n;i++)r[i]=lo[i%3]+a[i]/65535*(hi[i%3]-lo[i%3]);o+=n*2;return r},P=[0,1,2].map(()=>un(m.lo,m.hi)),ix=new Uint16Array(bin.slice(o,o+m.f*6));o+=m.f*6;const ge=new T.BufferGeometry();let b,co,na;if(skin){b=un(m.bl,m.bh);co=new Float32Array(n);const a=new Uint8Array(bin,o,n);for(let i=0;i<n;i++)co[i]=a[i]/255;o+=n;na=new Float32Array(m.n);const z=new Uint8Array(bin,o,m.n);for(let i=0;i<m.n;i++)na[i]=z[i]/255;o+=m.n}
  const Q=[0,1,2].map(()=>{const a=new Int8Array(bin,o,n),r=new Float32Array(n);for(let i=0;i<n;i++)r[i]=a[i]/127;o+=n;return r});if(o%2)o++;const A=(a,s)=>new T.BufferAttribute(a,s),rel=(a,z)=>A(a.map((v,i)=>v-z[i]),3);
  ge.setAttribute('position',A(P[0],3));ge.setAttribute('normal',A(Q[0],3));ge.setIndex(A(ix,1));ge.morphTargetsRelative=true;ge.morphAttributes.position=[rel(P[1],P[0]),rel(P[2],P[0])];ge.morphAttributes.normal=[rel(Q[1],Q[0]),rel(Q[2],Q[0])];if(skin){ge.setAttribute('color',A(co,3));ge.setAttribute('nail',A(na,1));ge.setAttribute('bp',A(b,3))}
  const q=new T.Mesh(ge,mt);q.scale.setScalar(42);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;sc.add(q);return q};HAND=part(meta.hand,sk,true);SLV=part(meta.sleeve,cl,false);pen.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})}
function penAt(t){const P=INK.path,n=P.length;if(t<P[0][0]){const u=sm(0,P[0][0],t);return[P[0][1]+(1-u)*150,P[0][2]+(1-u)*120,(1-u)*70]}let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi+1)>>1;P[m][0]<=t?lo=m:hi=m-1}const a=P[lo];if(lo>=n-1){const u=Math.min(1,Math.max(0,t-a[0]-.25)/1.35);return[a[1]+u*u*1150,a[2]+u*u*1500,Math.min(1,u*3)*60]}const b=P[lo+1],g=b[0]-a[0],k=g>0?(t-a[0])/g:0;if(g>.045){const u=k*k*(3-2*k),d=Math.hypot(b[1]-a[1],b[2]-a[2]);return[a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,Math.sin(Math.PI*k)*(7+Math.min(46,d*.1))]}return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,0]}
function draw(t){const E=INK.end,p=penAt(t),n=INK.nameEnd,u=mat.uniforms;u.now.value=t;u.foot.value=INK.sade?0:sm(E+1.3,E+2.2,t);u.sweep.value=.05*Math.sin(t*.7);
 const d=new T.Vector3(.52,-.42,.74).normalize();let ax=0,ay=0,aw=0,cx=0;for(let q=-9;q<=9;q++){const g=Math.exp(-q*q/24),o=penAt(Math.max(0,t+q*.11));ax+=o[0]*g;ay+=o[1]*g;aw+=g;cx+=Math.min(535,Math.max(505,o[0]+40))*g}cx/=aw;
 const ox=p[0]-ax/aw,oy=-(p[1]-ay/aw),A=[.666,-.746],al=ox*A[0]+oy*A[1],pp=-ox*A[1]+oy*A[0],ln=x=>x/(1+Math.abs(x)/1.6),sl=ln(-al/42*.8),th=ln(-pp/617*6)/6+Math.sin(t*1.3)*.006;
 const lf=p[2]+1.2;if(INK.mist)for(const q of[HAND,SLV])q.visible=false;else for(const q of[HAND,SLV]){q.position.set(p[0],-p[1],lf);q.rotation.z=th;q.morphTargetInfluences[0]=Math.max(0,-sl)/.9;q.morphTargetInfluences[1]=Math.max(0,sl)/.9;q.visible=t<E+1.62}
 d.applyAxisAngle(new T.Vector3(0,0,1),th);pen.position.set(p[0],-p[1],lf);pen.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);pen.rotateY(.9);
 for(const l of KEY){l.target.position.set(p[0]+330,-p[1]-330,0);l.position.copy(l.target.position).add(l.off)}
 u.tip.value.set(p[0],p[1],p[2]);u.dir.value.copy(d);u.penOn.value=1-sm(E+.35,E+.95,t);pen.visible=!INK.mist&&t<E+1.62;
 /* camera: near the name while it is written, then back to see everything */
 const k=sm(n-.3,n+1.6,t);
 const X=cx+(540-cx)*k,Y=830+(965-830)*k+(-5)*sm(E,E+3,t),Z=(2640+(3330-2640)*k-70*sm(E,E+3.5,t))*(cam.aspect>.8?.84+.14*k:Math.max(1,.5625/cam.aspect)),tl=(.30*(1-k)+.10*k-.05*sm(E,E+3,t))*(INK.mist?.35:1);
 cam.position.set(X+20*Math.sin(t*.5)*(1-k),-Y-Math.sin(tl)*Z,Math.cos(tl)*Z);cam.up.set(0,1,0);cam.lookAt(X,-Y,0);u.eye.value.copy(cam.position);u.lamp.value.set(300+60*Math.sin(t*.4)+520*sm(E+.2,E+3,t),-520+30*Math.sin(t*.9),600);
 R.render(sc,cam)}
let sw=0,sh=0;const size=(w,h)=>{if(w===sw&&h===sh)return;sw=w;sh=h;R.setPixelRatio(1);R.setSize(w,h,false);mat.uniforms.res.value.set(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();mat.uniforms.wide.value=Math.abs(w/h-.5625)>.01?1:0;if(INK&&INK.buhar)glass(true)};
let VIEW=null,vw=-1;
function glass(on){const u=mat.uniforms;u.glass.value=on?1:0;if(!on)return;const w=u.wide.value;if(vw!==w){vw=w;if(VIEW){VIEW.a.dispose();VIEW.b.dispose()}VIEW=view(w>.5);u.va.value=VIEW.a;u.vb.value=VIEW.b;u.vbox.value.set(...VIEW.box);u.vpx.value.set(...VIEW.px)}
 /* drops run down from a few of the lowest points of the writing */
 const S=INK.SEG.length?INK.SEG.map(s=>[s[0],s[2][0],s[2][1]]):INK.TQ.slice(0,-1).map(s=>[s[0],s[2][0],s[2][1]]),L=[];for(let i=6;i<S.length-6;i++)if(S[i][2]>S[i-6][2]+.2&&S[i][2]>=S[i+6][2]+.2)L.push(S[i]);const o=[];for(let j=0;j<L.length*3&&o.length<5;j++){const c=L[(j*7+3)%L.length];if(o.every(a=>Math.abs(a[1]-c[1])>95))o.push(c)}
 u.drip.value.forEach((d,i)=>o[i]?d.set(o[i][1],o[i][2],o[i][0]+.9+i*.5,70+(i*67)%130):d.set(0,0,0,0))}
/* pictures are fetched once, before set() */
const PIC={};async function photo(n){if(PIC[n])return;const m=new Image;m.src=BASE+'../resim/zemin/'+n+'.jpg'+Q;await m.decode();const t=new T.Texture(m);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;PIC[n]=t}
function set(lines,paper,opt){const P=PIC[paper];mat.uniforms.pic.value=P?opt.txt?2:1:0;mat.uniforms.sade.value=opt.sade?1:0;if(P)mat.uniforms.ph.value=P;INK=layout(lines,{...opt,mist:/^(bugu|kum|kar)$/.test(paper),buhar:paper==='bugu',dig:paper==='kum'?1:paper==='kar'?2:0});mat.uniforms.dig.value=INK.dig;{const k=INK.dig?2:INK.buhar?1:0;if(mat.defines.SCENE!==k){mat.defines.SCENE=k;mat.needsUpdate=true}}glass(INK.buhar);useInk(inkMaps(INK));const c=PAPER[paper]||PAPER.lacivert,u=mat.uniforms;u.pa.value.set(...c[0]);u.pb.value.set(...c[1]);u.pf.value.set(...c[2]);sc.background.set(c[3])}
/* ---------- film: frame by frame, so a slow phone makes the same film as a fast one ---------- */
async function music(){const b=new Uint8Array(await(await fetch(BASE+(INK.named?'muzik-isim':'muzik')+'.aac'+Q)).arrayBuffer()),o=[];for(let i=0;i+7<b.length&&b[i]===255;){const n=(b[i+3]&3)<<11|b[i+4]<<3|b[i+5]>>5;o.push(b.subarray(i+((b[i+1]&1)?7:9),i+n));i+=n}return o}
async function pick(big,skip=0){const o=[];if(big)o.push([1080,1920,'avc1.640028',55e5],[1080,1920,'avc1.4d0028',55e5]);o.push([720,1280,'avc1.64001f',32e5],[720,1280,'avc1.4d001f',32e5],[720,1280,'avc1.42e01f',32e5],[720,1280,'avc1.42e020',28e5]);if(!window.VideoEncoder)return null;for(const[width,height,codec,bitrate]of o){const c={codec,width,height,bitrate,framerate:FPS,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(c)).supported&&!skip--)return c}catch{}}return null}
async function film(o){let err;for(let k=0;k<3;k++)try{return await film1(o,k)}catch(e){if(e.message==='stop')throw e;if(e.message==='codec')throw err||e;err=e;console.error('film',k,e)}throw err}
const late=(p,s,n)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error(n)),s*1000))]);
async function film1({big,progress,stop},skip){const c=await late(pick(big,skip),8,'codec yok');if(!c)throw Error('codec');const au=INK.mute?null:await music(),M=window.Mp4Muxer,target=new M.ArrayBufferTarget(),mx=new M.Muxer({target,fastStart:'in-memory',video:{codec:'avc',width:c.width,height:c.height,frameRate:FPS},...(au?{audio:{codec:'aac',numberOfChannels:2,sampleRate:44100}}:{})});let bad=null;const v=new VideoEncoder({output:(k,m)=>mx.addVideoChunk(k,m),error:e=>bad=e});v.configure(c);const LEN=INK.dur,N=Math.round(LEN*FPS),ow=sw,oh=sh;size(c.width,c.height);
 try{for(let i=0;i<N;i++){if(bad)throw bad;if(stop&&stop())throw Error('stop');draw(i/FPS);const f=new VideoFrame(R.domElement,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});v.encode(f,{keyFrame:i%60===0});f.close();{const t0=performance.now();while(v.encodeQueueSize>3){if(bad)throw bad;if(stop&&stop())throw Error('stop');if(performance.now()-t0>7000)throw Error('video '+i);await new Promise(r=>setTimeout(r,2))}}if(i%3===0){progress&&progress(i/N);await new Promise(r=>{const m=new MessageChannel;m.port1.onmessage=()=>r();m.port2.postMessage(0)})}}
  await late(v.flush(),20,'video son');if(bad)throw bad;const d=1024/44100*1e6;if(au)au.forEach((a,i)=>{const t=i*d;if(t<LEN*1e6)mx.addAudioChunkRaw(a,'key',Math.round(t),Math.round(d),i?undefined:{decoderConfig:{codec:'mp4a.40.2',numberOfChannels:2,sampleRate:44100,description:new Uint8Array([0x12,0x10])}})});mx.finalize();progress&&progress(1);return new Blob([target.buffer],{type:'video/mp4'})}finally{if(v.state!=='closed')v.close();size(ow,oh)}}
const clean=s=>{s=s.replace(/[’‘`´]/g,"'").replace(/[–—]/g,'-').replace(/[âÂ]/g,'a').replace(/[îÎ]/g,'i').replace(/[ûÛ]/g,'u');return[...s].filter(c=>F.g[c]).join('').replace(/\s+/g,' ').trim().replace(/^[^\p{L}\d]+$/u,'')};
/* null when the drawing program runs, else why not */
function check(){const g=R.getContext();if(g.isContextLost())return'gl kayip';for(const p of R.info.programs)if(p.diagnostics&&!p.diagnostics.runnable)return'gl '+String(p.diagnostics.fragmentShader.log||p.diagnostics.programLog).slice(0,120);return null}
window.Yazi={check,photo,clean,init,set,draw,size,film,DUR,END,get ink(){return INK}};
})();
