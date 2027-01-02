{
/* The shell every 3D card shares: paper that opens, camera, confetti, note, link, film.
   What stands on the paper comes from window.SAHNE (one small file per occasion, loaded before this one).
   ?g = shown inside the tool, which drives it through window.Kart. */
const A=window.SAHNE,EMB=location.search==='?g',T=window.THREE,$=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(EMB)document.body.classList.add('emb');
const W=3.4,D=2.6,TAU=Math.PI*2,PK=Object.keys(A.pals);
/* ---- the card travels inside the link, after the #, which browsers never send to a server ---- */
const st={g:A.keys[0],sen:0,pal:PK[0],to:'',from:'',msg:'',yas:0,inv:null,soz:null};
const TRK='çğıöşüÇĞİÖŞÜ',ASC='cgiosuCGIOSU',b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function plain(n){const p=[];let o='';const a=[...n];for(let i=0;i<a.length;i++){const k=TRK.indexOf(a[i]);if(k>=0){p.push(i);o+=ASC[k]}else if(/[A-Za-z0-9 ]/.test(a[i]))o+=a[i]===' '?'_':a[i];else return null}return o+(p.length?'.'+p.join('-'):'')}
function unplain(t){const[a,b]=t.split('.'),o=[...a.replace(/_/g,' ')];if(b)b.split('-').forEach(i=>{const k=ASC.indexOf(o[+i]);if(k>=0)o[+i]=TRK[k]});return o.join('')}
/* #Ayse/Mehmet/30/sen/gece when the ready note is used, otherwise packed */
function hash(){const a=plain(st.to),b=plain(st.from);if(!st.inv&&!st.soz&&a!==null&&b!==null&&st.msg===A.note(st))return[a,b,st.yas||'',...(st.sen?['sen']:[]),...(st.pal===PK[0]?[]:[st.pal]),...(st.g===A.keys[0]?[]:[st.g])].join('/').replace(/\/$/,'/');return b64(JSON.stringify([2,st.g,st.sen,st.pal,st.to,st.from,st.yas,st.msg,...(st.soz?[st.inv||0,st.soz]:st.inv?[st.inv]:[])]))}
const age=v=>{v=parseInt(v,10);return v>0&&v<121?v:0};
function open(h){try{if(h.includes('/')){const[a,b='',y='',...o]=h.split('/');Object.assign(st,{to:unplain(a).slice(0,40),from:unplain(b).slice(0,40),yas:age(y),sen:+o.includes('sen'),pal:PK.find(k=>o.includes(k))||PK[0],g:A.keys.find(k=>o.includes(k))||A.keys[0]});st.msg=A.note(st);return 1}
 const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))),t=(v,n)=>typeof v==='string'?v.slice(0,n):'';if(!Array.isArray(d)||d[0]!==2||!A.keys.includes(d[1])||!PK.includes(d[3]))return 0;Object.assign(st,{g:d[1],sen:d[2]?1:0,pal:d[3],to:t(d[4],40),from:t(d[5],40),inv:Array.isArray(d[8])?[0,1,2,3].map(i=>t(d[8][i],[40,8,60,90][i])):null,soz:Array.isArray(d[9])?[0,1,2].map(i=>t(d[9][i],[24,32,32][i])):null,yas:age(d[6]),msg:t(d[7],260)||A.note(st)});return 1}catch{return 0}}
const H0=location.hash.slice(1);if(!EMB&&!(H0&&open(H0))){if(H0)try{sessionStorage.setItem('bad','1')}catch{}location.replace(A.home+'#'+(A.first||A.keys[0])+'-3b')}
if(EMB)st.msg=A.note(st);
addEventListener('hashchange',()=>location.reload());
let pal=A.pals[st.pal];
const say=(t,ms=4200)=>{clearTimeout(say.t);$('hint').textContent=t;$('hint').hidden=!t;if(t)say.t=setTimeout(()=>$('hint').hidden=true,ms)};
/* ---- painting helpers ---- */
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function lines(x,s,w){const o=[];for(const p of s.split('\n')){let l='';for(const a of p.split(/\s+/)){const t=l?l+' '+a:a;if(x.measureText(t).width>w&&l){o.push(l);l=a}else l=t}o.push(l)}return o}
/* a long name takes two lines */
const iki=t=>{t=t.trim();if([...t].length<=18||!t.includes(' '))return[t];const m=t.search(/ (&|\+|ve) /);let i=m;if(m<4||t.length-m<5){i=-1;for(let j=0;j<t.length;j++)if(t[j]===' '&&(i<0||Math.abs(j-t.length/2)<Math.abs(i-t.length/2)))i=j}return[t.slice(0,i),t.slice(i+1)]};
function two(x,t,f,z,w,cx,y,c){const L=iki(t);if(!L[1]){const q=fit(x,t,f,z,w);x.fillText(t,cx,c?y+q*.34:y);return}const m=c?y:y-z*.34;z*=.56;const q=Math.min(...L.map(l=>fit(x,l,f,z,w)));x.font=f.replace('$',q);x.fillText(L[0],cx,m-q*.2);x.fillText(L[1],cx,m+q*.88)}
function fit(x,s,f,z,w){do{x.font=f.replace('$',z);z-=3}while(x.measureText(s).width>w&&z>16);return z+3}
const rnd=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
let R,scene,cam,root,S,sun,hemi,conf,env;
const world={q:1,open:1,goal:1,yaw:0,yawT:0,mood:0,t:0,since:9};
function tex(c,srgb=true){const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.86,metalness:0,...o});
/* foil, satin and glaze reflect a small painted studio */
const shine=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.2,metalness:.55,envMap:env,envMapIntensity:1.25,...o});
function studio(){const c=cv(512,256),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#fff');g.addColorStop(.45,'#cfc6cc');g.addColorStop(.55,'#8d8290');g.addColorStop(1,'#d8ccd0');x.fillStyle=g;x.fillRect(0,0,512,256);x.fillStyle='#fff';for(const[a,b,w,h]of[[40,40,70,70],[190,26,120,34],[380,46,46,84]])x.fillRect(a,b,w,h);x.fillStyle='#4b4350';x.fillRect(130,70,40,70);x.fillRect(450,60,26,90);const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.encoding=T.sRGBEncoding;const p=new T.PMREMGenerator(R),e=p.fromEquirectangular(t).texture;p.dispose();t.dispose();return e}
function mesh(g,m,p,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function grp(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function cutout(w,h,paint,p,x,y,z){const c=cv(w*420,h*420),g=c.getContext('2d'),f=()=>{g.clearRect(0,0,c.width,c.height);paint(g,c.width,c.height)};f();const m=mesh(new T.PlaneGeometry(w,h),M('#fff',{map:tex(c),alphaTest:.5,side:T.DoubleSide}),p,x,y,z);S.repaint.push(()=>{f();m.material.map.needsUpdate=true});return m}
const pop=(g,at)=>{S.pops.push({g,at,v:world.open>at?1:.001,s:0});return g};
function wob(g){const p=S.pops.find(q=>q.g===g);if(p)p.s+=still?0:2}
/* a closed outline blown up like a cushion; the outline must be visible from its middle */
function pillow(pts,h,nr=10){const n=pts.length,P=[0,0,h],I=[],cx=pts.reduce((a,p)=>a+p[0],0)/n,cy=pts.reduce((a,p)=>a+p[1],0)/n;P[0]=cx;P[1]=cy;
 const ring=(r,z)=>{for(const[x,y]of pts)P.push(cx+(x-cx)*r,cy+(y-cy)*r,z)};for(let k=1;k<=nr;k++){const a=k/nr*Math.PI/2;ring(Math.sin(a),h*Math.cos(a))}for(let k=nr-1;k>=1;k--){const a=k/nr*Math.PI/2;ring(Math.sin(a),-h*Math.cos(a))}const last=P.length/3;P.push(cx,cy,-h);
 for(let i=0;i<n;i++)I.push(0,1+i,1+(i+1)%n);for(let k=0;k<2*nr-2;k++)for(let i=0;i<n;i++){const a=1+k*n+i,b=1+k*n+(i+1)%n;I.push(a,a+n,b,b,a+n,b+n)}const o=1+(2*nr-2)*n;for(let i=0;i<n;i++)I.push(last,o+(i+1)%n,o+i);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
let HT;function halo(){if(!HT){const c=cv(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);HT=tex(c)}return HT}
function cat(p,x,z,hat){const g=pop(grp(p,x,0,z),.8),c=M('#f0943e'),w=M('#fff4e6');g.rotation.y=-.45;const b=mesh(new T.SphereGeometry(.12,24,18),c,g,0,.12,-.02);b.scale.set(.9,1.1,1);mesh(new T.SphereGeometry(.07,16,12),w,g,0,.12,.065).scale.y=1.2;const h=S.cat=grp(g,0,.29,.03);mesh(new T.SphereGeometry(.088,24,18),c,h);for(const k of[-1,1]){mesh(new T.ConeGeometry(.032,.065,4),c,h,k*.052,.082,0);mesh(new T.SphereGeometry(.013,10,8),M('#1a1014',{roughness:.3}),h,k*.033,.012,.08);mesh(new T.SphereGeometry(.03,12,8),w,g,k*.05,.025,.1)}mesh(new T.SphereGeometry(.034,14,10),w,h,0,-.022,.068).scale.y=.75;mesh(new T.SphereGeometry(.01,8,6),M('#e06a6a'),h,0,-.008,.1);const t=mesh(new T.TorusGeometry(.1,.022,8,20,Math.PI*1.1),c,g,.07,.03,-.04);t.rotation.x=Math.PI/2;if(hat)hat(h);g.userData.tap=()=>{g.userData.hop=1};S.catG=g}
/* ---- confetti ---- */
function burst(x,y,z,n,o={}){if(still)return;const c=new T.Color();for(let i=0;i<n;i++){const k=conf.i++%conf.n,a=Math.random()*TAU,u=Math.random();Object.assign(conf.p[k],{on:1,life:2.6+Math.random()*2,x,y,z,vx:(o.vx||0)*(.5+u)+Math.cos(a)*(o.s||.7)*u,vy:(o.vy||2.6)*(.55+Math.random()*.6),vz:Math.sin(a)*.5*u+.25,a:Math.random()*6,b:Math.random()*6,w:3+Math.random()*7});conf.im.setColorAt(k,c.set(pal.conf[i%pal.conf.length]))}conf.im.instanceColor.needsUpdate=true}
/* join still parts that share a material into one piece, so phones draw far less; parts listed in keep stay free */
function melt(g,keep=[]){const B=new Map(),inv=new T.Matrix4();g.updateWorldMatrix(true,true);inv.copy(g.matrixWorld).invert();const walk=o=>{if(keep.includes(o))return;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.material.map){const k=o.material.uuid;B.has(k)||B.set(k,[]);B.get(k).push(o)}o.children.slice().forEach(walk)};g.children.slice().forEach(walk);
 for(const L of B.values()){if(L.length<2)continue;const P=[],N=[],I=[];let n=0;for(const o of L){const q=o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)),a=q.attributes.position,i=q.index;for(const v of a.array)P.push(v);for(const v of q.attributes.normal.array)N.push(v);for(let j=0,m=i?i.count:a.count;j<m;j++)I.push(n+(i?i.getX(j):j));n+=a.count;o.removeFromParent();o.geometry.dispose()}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));q.setIndex(I);const m=new T.Mesh(q,L[0].material);m.castShadow=m.receiveShadow=true;g.add(m)}}
const kit={T,melt,W,D,TAU,st,world,still,cv,tex,M,shine,mesh,grp,cutout,pop,wob,pillow,halo,cat,burst,fit,iki,two,lines,rnd,say,get S(){return S},get pal(){return pal},get conf(){return conf},ui:()=>ui()};
/* ---- paper ---- */
function paintFloor(x,w,h){x.fillStyle=pal.floor;x.fillRect(0,0,w,h);A.floor(x,w,h,kit);
 if(world.rec&&!st.from)return;
 const X=90,Y=h*.7,H=h*.27;x.fillStyle='#fff';x.fillRect(50,Y-18,w-100,H+10);x.strokeStyle=pal.cover;x.lineWidth=7;x.strokeRect(50,Y-18,w-100,H+10);x.fillStyle=pal.ink;
 if(world.rec){x.textAlign='center';fit(x,st.from,'$px Merienda',150,w*.7);x.fillText(st.from,w/2,Y+H*.62);return}
 if(st.inv){const[a,b,c,d]=st.inv,g=(t,f,z,y)=>{if(!t)return;fit(x,t,f,z,w-190);x.fillText(t,w/2,Y+H*y)};x.textAlign='center';x.fillStyle=pal.cover;g(a+(b?', saat '+b:''),'$px "Yeseva One"',112,.3);x.fillStyle=pal.ink;g(c,'700 $px "Nunito Sans"',92,d?.58:.68);g(d,'$px "Nunito Sans"',66,.8);return}
 const MW=w-180,fr=st.from;let z=66,ls;do{x.font=z+'px Merienda';ls=lines(x,st.msg,MW);z-=3}while((ls.length+(fr?1.1:0))*(z+3)*1.22>H-20&&z>24);z+=3;
 x.textAlign='left';x.textBaseline='top';ls.forEach((l,i)=>x.fillText(l,X,Y+4+i*z*1.22));if(fr){x.textAlign='right';x.fillText('— '+fr,X+MW,Y+4+ls.length*z*1.22)}x.textBaseline='alphabetic'}
function build(){
 if(root){scene.remove(root);root.traverse(o=>{if(o.geometry)o.geometry.dispose();for(const m of o.material?[].concat(o.material):[]){if(m.map&&m.map!==HT)m.map.dispose();m.dispose()}})}
 root=grp(scene,0,0,-1.2);S={root,pops:[],repaint:[],sway:[]};
 const sheet=(paint,sc=500)=>{const c=cv(W*sc,D*sc),x=c.getContext('2d'),f=()=>{x.clearRect(0,0,c.width,c.height);paint(x,c.width,c.height,kit)};f();const m=M('#fff',{map:tex(c)});S.repaint.push(()=>{f();m.map.needsUpdate=true});return m};
 mesh(new T.BoxGeometry(W,.026,D),M('#fff'),root,0,-.014,D/2);S.floor=mesh(new T.PlaneGeometry(W,D),sheet(paintFloor),root,0,.001,D/2);S.floor.rotation.x=-Math.PI/2;S.floor.castShadow=false;S.floor.userData.tap=readNote;
 const P=S.panel=grp(root,0,.012,0);mesh(new T.BoxGeometry(W,D,.022),M('#fff'),P,0,D/2,-.012);mesh(new T.PlaneGeometry(W,D),sheet(A.wall,300),P,0,D/2,.001).castShadow=false;
 const cover=mesh(new T.PlaneGeometry(W,D),sheet((x,w,h)=>{x.fillStyle=pal.cover;x.fillRect(0,0,w,h);A.cover(x,w,h,kit)}),P,0,D/2,-.0245);cover.rotation.x=Math.PI;cover.userData.tap=()=>setOpen(true);
 S.in=grp(P);A.build(kit,root);
 S.bg=new T.Color(pal.table);S.dusk=new T.Color(pal.dusk);scene.background=S.bg.clone();for(const k of['table','ink'])document.documentElement.style.setProperty('--'+k,pal[k]);label()}
/* ---- camera: fits the card to any screen shape ---- */
const V=(x,y,z)=>new T.Vector3(x,y,z-1.2);let poses,phone=false,told=false;
function pose(pts,el,top,bot){const c=cam.clone(),tg=new T.Vector3(0,.6,0),dir=new T.Vector3(0,Math.sin(el),Math.cos(el)),v=new T.Vector3();let dist=8;
 for(let k=0;k<5;k++){let lo=2,hi=40;for(let i=0;i<26;i++){const m=(lo+hi)/2;c.position.copy(tg).addScaledVector(dir,m);c.lookAt(tg);c.updateMatrixWorld();let ok=true,a=9,b=-9;for(const p of pts){v.copy(p).project(c);a=Math.min(a,v.y);b=Math.max(b,v.y);if(Math.abs(v.x)>.95)ok=false}if(b-a>2-top-bot)ok=false;ok?hi=m:lo=m}
  dist=hi;c.position.copy(tg).addScaledVector(dir,dist);c.lookAt(tg);c.updateMatrixWorld();let a=9,b=-9;for(const p of pts){v.copy(p).project(c);a=Math.min(a,v.y);b=Math.max(b,v.y)}
  tg.addScaledVector(new T.Vector3(0,1,0).applyQuaternion(c.quaternion),((a+b)/2-(bot-top)/2)*Math.tan(c.fov*Math.PI/360)*dist)}
 return{el,dist,tg}}
function size(){const r=world.rec||$('stage').getBoundingClientRect();if(!world.rec&&(!r.width||!r.height))return;R.setPixelRatio(world.rec?1:Math.max(.8,Math.min(devicePixelRatio||1,2)*world.q));const w=r.width,h=r.height;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const ph=phone&&!world.rec,top=ph?2*(h<420?44:66)/h:.1,bar=world.rec?.08:ph?2*(h<420?10:96)/h:Math.min(.56,2*(w<560?122:82)/h),up=ph&&w/h<.7?.16:0;
 poses=[pose([V(-1.7,0,0),V(1.7,0,0),V(-1.7,0,D),V(1.7,0,D)],1.02,Math.min(.55,250/h),bar),pose([V(-1.7,0,D),V(1.7,0,D),V(-1.7,2.68,-.3),V(1.7,2.68,-.3),V(-1.7,2.3,.3),V(1.7,2.3,.3)],(A.el||.46)+up,top,bar)]}
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;let last=0;
function tick(now){requestAnimationFrame(tick);const d=now-last;last=now;if(world.pause)return;step(Math.min(.05,d/1000||0));pace(d)}
/* slower devices: first fewer pixels, then shadows drawn every third frame */
let pn=0,ps=0,pw=0;function pace(d){if(world.rec||document.hidden||!(d>0)||d>400)return;if(R.shadowMap.autoUpdate===false)R.shadowMap.needsUpdate=++pw%3===0;ps+=d;if(++pn<45)return;const a=ps/pn;pn=ps=0;if(a<21)return;if(world.q>.6){world.q*=.8;size()}else if(R.shadowMap.autoUpdate){R.shadowMap.autoUpdate=false}}
const ob=T?new T.Object3D():0,tg=T?new T.Vector3():0;
function step(dt){const w=world,t=w.t+=dt,d=w.goal-w.open;w.open=still?w.goal:Math.abs(d)<dt/2.4?w.goal:w.open+Math.sign(d)*dt/2.4;w.since=w.open>.97?w.since+dt:0;
 S.panel.rotation.x=Math.PI/2-(Math.PI/2+.12)*ease(w.open);S.in.visible=w.open>.25;
 for(const p of S.pops){const g=w.open>p.at?1:0;if(still)p.v=g||.001;else for(let i=0,h=dt/4;i<4;i++){p.s+=((g-p.v)*130-p.s*(g?9:22))*h;p.v+=p.s*h}const v=Math.max(.001,p.v),k=1+(1-v)*.35*Math.min(1,v*2);p.g.visible=v>.02;p.g.scale.set(k,v,k)}
 if(!still){for(const[g,a,ph,x]of S.sway)g.rotation[x]=Math.sin(t*1.1+ph)*a;if(S.catG){const c=S.catG,h=c.userData.hop||0;c.userData.hop=Math.max(0,h-dt*1.2);c.position.y=Math.abs(Math.sin(h*TAU))*.12*h;S.cat.rotation.z=Math.sin(t*.9)*.12;S.cat.rotation.y=Math.sin(t*.5)*.4}}
 A.step(dt,kit);
 w.mood+=((S.moodT||0)-w.mood)*Math.min(1,dt*2);scene.background.copy(S.bg).lerp(S.dusk,w.mood);sun.intensity=.66-w.mood*.36;hemi.intensity=.66-w.mood*.3;
 if(conf.live||conf.i){let live=0;conf.p.forEach((q,i)=>{if(q.on){live=1;q.vy-=2.3*dt;if(q.vy<-.5)q.vy=-.5;q.vx*=1-1.4*dt;q.vz*=1-1.4*dt;q.x+=(q.vx+Math.sin(t*3+i)*.12)*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.a+=q.w*dt;if(q.y<.012){q.y=.012;q.w=q.vx=q.vz=0}if((q.life-=dt)<=0){q.on=0;q.y=-9}}ob.position.set(q.x,q.y,q.z);ob.rotation.set(q.a,q.b,q.a*.6);ob.scale.setScalar(q.on?Math.min(1,q.life*2):.001);ob.updateMatrix();conf.im.setMatrixAt(i,ob.matrix)});conf.im.instanceMatrix.needsUpdate=true;conf.live=live;if(!live)conf.i=0}
 w.yaw+=(w.yawT-w.yaw)*Math.min(1,dt*7);const a=poses[0],b=poses[1],c=ease(Math.min(1,w.open*1.1)),el=a.el+(b.el-a.el)*c,ds=a.dist+(b.dist-a.dist)*c,az=w.yaw+(still?0:Math.sin(t*.4)*.03*c);tg.lerpVectors(a.tg,b.tg,c);
 cam.position.set(tg.x+Math.sin(az)*Math.cos(el)*ds,tg.y+Math.sin(el)*ds,tg.z+Math.cos(az)*Math.cos(el)*ds);cam.lookAt(tg);R.render(scene,cam);if(w.rec)w.rec.draw(dt)}
function fail(){$('wait').textContent='Bu kart 3B grafik ister; tarayıcınızda kapalı görünüyor.';$('b-note').hidden=false}
function boot(){
 if('legacyMode'in T.ColorManagement)T.ColorManagement.legacyMode=false;
 R=new T.WebGLRenderer({canvas:$('gl'),antialias:true});R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;env=studio();
 scene=new T.Scene();cam=new T.PerspectiveCamera(30,1,.1,60);hemi=new T.HemisphereLight('#ffffff','#ffe3d6',.66);scene.add(hemi);
 sun=new T.DirectionalLight('#fff4e4',.66);sun.position.set(-2.6,5.2,4.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-3.2,right:6.5,top:4.6,bottom:-3.2,near:1,far:16});sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;sun.shadow.radius=4;scene.add(sun);
 const tb=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.18,color:'#3a0a14'}));tb.rotation.x=-Math.PI/2;tb.position.y=-.03;tb.receiveShadow=true;scene.add(tb);
 const n=320,im=new T.InstancedMesh(new T.PlaneGeometry(.055,.034),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.5,emissive:'#fff',emissiveIntensity:.08}),n);im.frustumCulled=false;im.raycast=()=>{};conf={im,n,i:0,live:0,p:Array.from({length:n},()=>({on:0,x:0,y:-9,z:0,a:0,b:0}))};for(let i=0;i<n;i++){im.setColorAt(i,new T.Color('#fff'));ob.position.set(0,-9,0);ob.scale.setScalar(.001);ob.updateMatrix();im.setMatrixAt(i,ob.matrix)}scene.add(im);
 Promise.all(['60px "Yeseva One"','40px Merienda','700 40px "Nunito Sans"','40px "Nunito Sans"'].map(f=>document.fonts.load(f,'aŞğıİöç').catch(()=>0))).then(()=>{if(!EMB){world.open=world.goal=0}build();size();new ResizeObserver(size).observe($('stage'));$('wait').hidden=true;requestAnimationFrame(tick);if(EMB)A.ready(kit);ui()})}
/* ---- controls ---- */
function label(){$('gl').setAttribute('aria-label',A.alt(st));$('h-to').textContent=st.inv?st.to:st.to?st.to+' için bir kart':A.hello;$('h-from').textContent=st.inv?'Davetlisiniz':st.from?'Gönderen: '+st.from:''}
function ui(){const o=world.goal===1;document.body.classList.toggle('opened',o);$('hello').hidden=EMB;$('b-open').textContent=o?'Kapat':'Kartı aç';$('b-open').className=o?'btn':'btn pri';$('b-act').hidden=!o;if(S)$('b-act').textContent=A.action(kit);$('b-note').hidden=$('b-reply').hidden=!o;$('b-map').hidden=!o||!st.inv||!st.inv[2]}
const sweep=()=>conf.p.forEach(q=>{q.on=0;q.y=-9});
function setOpen(v){if(!v)sweep();world.goal=v?1:0;world.since=0;A.reset(kit);ui()}
function readNote(){if(EMB)return;$('n-msg').textContent=st.msg+(st.inv?'\n\n'+[st.inv[0],st.inv[1]&&'Saat '+st.inv[1],st.inv[2],st.inv[3]].filter(Boolean).join('\n'):'');$('n-from').textContent=st.from?'— '+st.from:'';$('note').showModal()}
$('b-open').onclick=()=>S&&setOpen(!world.goal);$('b-act').onclick=()=>{if(S){A.act(kit);ui()}};$('b-note').onclick=readNote;$('n-x').onclick=()=>$('note').close();
$('b-map').onclick=()=>window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(st.inv.slice(2).filter(Boolean).join(', ')),'_blank','noopener,noreferrer');
$('b-reply').onclick=()=>{try{sessionStorage.setItem('reply',st.from)}catch{}location.href=(st.inv?'../../davetiye/':A.home)+'#'+st.g+'-3b'};
let dr=null;const gl=$('gl');
gl.onpointerdown=e=>{dr={x:e.clientX,y:e.clientY,w:world.yawT,m:0,t:e.timeStamp};gl.setPointerCapture(e.pointerId)};
gl.onpointermove=e=>{if(!dr)return;const dx=e.clientX-dr.x;if(Math.hypot(dx,e.clientY-dr.y)>6)dr.m=1;if(dr.m)world.yawT=Math.max(-.7,Math.min(.7,dr.w-dx/300))};gl.onpointercancel=()=>dr=null;
gl.onpointerup=e=>{const q=dr;dr=null;if(q&&q.m&&phone&&e.timeStamp-q.t<420&&Math.abs(e.clientX-q.x)>46&&window.Kart&&Kart.flick){world.yawT=q.w;Kart.flick(e.clientX<q.x?1:-1);return}if(!q||q.m||!S||world.rec)return;if(!world.goal)return setOpen(true);const r=gl.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 for(const h of ray.intersectObject(root,true)){for(let o=h.object;o;o=o.parent)if(o.userData.tap){if(o===S.floor&&root.worldToLocal(h.point.clone()).z<1.75)return;o.userData.tap(h.point);return ui()}if(h.object.visible)return}if(phone)setOpen(false)};
/* ---- the card as a video, made on this device ---- */
let stopRec=null;
function film(pr){return new Promise((ok,no)=>{if(!S)return no(Error('3d'));const X=720,Y=1280,G=840,LEN=A.filmLen,c=cv(X,Y),x=c.getContext('2d'),chunks=[],type=['video/mp4;codecs=avc1.42E01F','video/mp4;codecs=avc1','video/mp4'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));let q=0,done=false,rec=null;c.id='flm';$('stage').append(c);
 let z=42,ls;do{x.font=z+'px Merienda';ls=lines(x,st.msg,X-110);z-=2}while(ls.length*z*1.4>250&&z>20);z+=2;
 world.yawT=world.yaw=0;world.open=world.goal=world.since=0;world.mood=0;sweep();S.pops.forEach(p=>{p.v=.001;p.s=0});A.reset(kit);const name=st.inv?'davetiye':A.file;
 const end=(good,err)=>{if(done)return;done=true;stopRec=null;world.rec=null;R.shadowMap.autoUpdate=film.au;S.repaint.forEach(f=>f());size();world.goal=world.open=1;A.ready(kit);ui();c.remove();if(!good)no(err||Error('stop'));if(rec&&rec.state!=='inactive'){rec.onstop=()=>good&&ok(new File([new Blob(chunks,{type:'video/mp4'})],name+'.mp4',{type:'video/mp4'}));rec.stop()}else if(good)c.toBlob(b=>ok(new File([b],name+'.jpg',{type:'image/jpeg'})),'image/jpeg',.9)};stopRec=()=>end(false);R.shadowMap.needsUpdate=true;const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=true;film.au=au;
 world.rec={width:X,height:G,draw(dt){if(done)return;q+=dt;pr(Math.min(1,q/LEN));x.fillStyle=scene.background.getStyle();x.fillRect(0,0,X,Y);x.drawImage($('gl'),0,70-195*(1-ease(Math.min(1,Math.max(0,(q-1.6)/1.8)))),X,G);x.textAlign='center';
  const a=Math.min(1,Math.max(0,q-4));if(a&&st.inv){x.globalAlpha=a;const[d,s,y1,y2]=st.inv,Yv='$px "Yeseva One"',N='700 $px "Nunito Sans"';x.font='29px Merienda';const m=lines(x,st.msg,X-150).slice(0,3),L=[...m.map(l=>[l,'$px Merienda',29,42,pal.ink]),[d,Yv,50,72,pal.cover],[s&&'Saat '+s,Yv,44,58,pal.cover],[y1,N,40,58,pal.ink],[y2,'$px "Nunito Sans"',31,42,pal.ink]].filter(l=>l[0]),H=L.reduce((n,l)=>n+l[3],0)+52,y0=Math.min(905,1226-H);x.fillStyle='#fff';x.fillRect(36,y0,X-72,H);x.strokeStyle=pal.cover;x.lineWidth=3;x.strokeRect(48,y0+12,X-96,H-24);let y=y0+22;for(const[t,f,z,h,c]of L){y+=h;x.fillStyle=c;fit(x,t,f,z,X-130);x.fillText(t,X/2,y-h*.14)}x.globalAlpha=1}
  else if(a){x.globalAlpha=a;x.fillStyle=pal.text||'#fff';x.font=z+'px Merienda';ls.forEach((l,i)=>x.fillText(l,X/2,950+i*z*1.4));if(st.from)x.fillText('— '+st.from,X/2,950+(ls.length+.35)*z*1.4);x.globalAlpha=1}
  if(q>1.7&&!world.goal)world.goal=1;A.film(q,kit);if(q>LEN)end(true);if(rec&&rec.state==='inactive'&&!done)rec.start(500)}};S.repaint.forEach(f=>f());size();
 if(type){rec=new MediaRecorder(c.captureStream(30),{mimeType:type,videoBitsPerSecond:3.5e6});rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);rec.onerror=()=>end(false,Error('rec'))}})}
if(EMB)window.Kart={set(o){const old=JSON.stringify([st.g,st.pal,st.yas]);Object.assign(st,{g:A.keys.includes(o.day)?o.day:A.keys[0],sen:o.sen?1:0,pal:PK.includes(o.pal)?o.pal:PK[0],to:o.to,from:o.from,yas:age(o.yas),inv:o.inv||null,soz:o.soz||null});st.msg=o.msg||A.note(st);pal=A.pals[st.pal];if(!S)return;if(old!==JSON.stringify([st.g,st.pal,st.yas])){build();A.ready(kit)}else{S.repaint.forEach(f=>f());label()}ui()},
 film,stop(){if(stopRec)stopRec()},pause(v){world.pause=v},phone(v){phone=v;document.body.classList.toggle('tel',v);if(R&&poses)size();if(v&&!told){told=true;setTimeout(()=>say('Boş yere dokununca kart kapanır',4500),8000)}},link:()=>new URL('./#'+hash(),location.href.split(/[?#]/)[0]).href,works:()=>!!T&&!!R};
if(!T)fail();else try{boot()}catch(e){console.error(e);fail()}
}
