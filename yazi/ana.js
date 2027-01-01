{
/* home page: the nearest occasion, written live in the hero */
const me=document.currentScript.src,VER=new URL(me).searchParams.get('v'),R=new URL('..',me).href,$=i=>document.getElementById(i);
const find=g=>['kandil','dini','milli'].find(k=>CAT[k].d[g])||Object.keys(CAT).find(k=>CAT[k].d[g]);
/* links sent before the site had pages: /#kadir, /#kurban-hat */
const h=location.hash.slice(1),hk=h.replace(/-hat$/,'');
if(h&&find(hk))location.replace(PAGE[find(hk)]+'/#'+h);
else{
 const g=nextDay(['mirac','berat','kadir','mevlid','regaip','cuma','ramazan','kurban','23nisan','19mayis','zafer','cumhuriyet']),k=find(g),it=CAT[k].d[g],to=PAGE[k]+'/#'+g;
 $('now').href=$('film').href=to;$('now').textContent=it.t+' tebriği hazırla';
 const c=$('cv'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e)});
 const go=async()=>{await script(R+'vendor/three-0.149.0.min.js');await script(R+'yazi/motor.js?v='+VER);await Yazi.init(c,R+'yazi/','?v='+VER);Yazi.set(layLines(it.siz,''),'lacivert',{orn:CAT[k].orn||'hilal',mute:true});
  c.setAttribute('aria-label','Kamış kalem tutan bir el altın mürekkeple yazıyor: '+it.siz.filter(Boolean).join(' '));let w=540,n=0,sum=0,last=0,seen=true,t=0;Yazi.size(w,960);
  new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(c);
  if(still){Yazi.draw(Yazi.ink.dur-1);c.classList.add('on');return}
  (function f(now){if(!document.hidden&&seen){const d=last?now-last:0;if(d<400)t+=d/1000;if(t>Yazi.ink.dur)t=0;Yazi.draw(t);c.classList.add('on');if(d&&d<400){sum+=d;if(++n===40){if(sum/n>42&&w>360){w=360;Yazi.size(360,640)}n=sum=0}}last=now}else last=0;requestAnimationFrame(f)})(performance.now())};
 if(!(navigator.connection&&navigator.connection.saveData))go().catch(e=>{console.error(e);c.remove()})
}}
