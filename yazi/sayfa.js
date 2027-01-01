{
/* the pen page. Which occasion it is comes from <body data-kat>; VER comes from this script's own address */
const me0=document.currentScript.src,VER=new URL(me0).searchParams.get('v'),R=new URL('..',me0).href,KAT=document.body.dataset.kat,C=CAT[KAT];
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,v=$('v'),c=$('cv'),READY=R+'mirac-video/mirac-kandili.mp4?v=3';
const val=n=>document.querySelector('[name='+n+']:checked').value,put=(n,v)=>{document.querySelector('[name='+n+'][value='+v+']').checked=true};
const ids=Object.keys(C.d),item=()=>C.d[$('gun').value],hatOn=()=>KAT==='hat'||!!$('yazl')&&val('yaz')==='hat';
$('gun').replaceChildren(...ids.map(i=>new Option(C.d[i].t,i)));$('gun').value=nextDay(ids);
{let h=location.hash.slice(1);if(h.endsWith('-hat')){h=h.slice(0,-4);if($('yazl'))put('yaz','hat')}if(C.d[h])$('gun').value=h}
if(C.quiet)put('muz','yok');
function words(){if(KAT==='ozel')return['o1','o2','o3'].map(i=>$(i).value.trim().replace(/\s+/g,' '));const d=item();return val('hit')==='sen'&&d.sen||d.siz}
const who=()=>$('ad').value.trim().replace(/\s+/g,' ').split(' ').map(w=>w&&w!=='ve'?w[0].toLocaleUpperCase('tr')+w.slice(1):w).join(' ');
const isReady=()=>!who()&&$('gun').value==='mirac'&&!hatOn()&&val('hit')==='siz'&&val('pap')==='lacivert'&&val('muz')==='ney';
let file=null,url='',mode='',job=0,run=0,eng=null,t0=0,fast=false,busy=false,halt=false;const au=new Audio();au.loop=true;au.preload='none';const tune=()=>{const u=R+'yazi/'+(who()?'muzik-isim':'muzik')+'.aac?v='+VER;if(au.getAttribute('src')!==u)au.src=u};
const say=t=>$('st').textContent=t,lab=(t,p)=>{$('lab').textContent=t;$('bar').style.transform='scaleX('+(p||0)+')'};
const name=()=>$('gun').value+(hatOn()?'-hat':'')+'-tebrik';
function show(f){file=f;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);$('save').href=url;$('save').download=f.name;$('save').textContent=f.type==='video/mp4'?'Videoyu indir':'Resmi indir';$('save').hidden=false;lab('Gönder');if(f.type!=='video/mp4')return;
 run++;au.pause();v.src=url;v.hidden=false;c.hidden=true;$('wait').hidden=true;$('snd').hidden=mode==='live'&&val('muz')==='yok';if(still){v.controls=true;v.loop=false;$('snd').hidden=true}else v.play().catch(()=>{})}
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(Error(u))};document.head.append(e)});
const engine=()=>eng||(eng=(async()=>{await script(R+'vendor/three-0.149.0.min.js');await Promise.all([script(R+'yazi/motor.js?v='+VER),script(R+'vendor/mp4-muxer-5.2.2.js')]);await Yazi.init(c,R+'yazi/','?v='+VER)})().catch(e=>{eng=null;throw e}));
/* live writing on the page */
function play(){const me=++run;let n=0,sum=0,last=0,w=540;Yazi.size(w,960);t0=performance.now();(function f(now){if(me!==run)return;if(!document.hidden&&!busy){let t=(performance.now()-t0)/1000;if(!au.paused&&au.readyState>1)t=au.currentTime;else if(t>Yazi.ink.dur){t0=performance.now();t=0}if(still)t=Yazi.ink.dur-1;Yazi.draw(Math.min(t,Yazi.ink.dur));if(last){const d=now-last;if(d<400){sum+=d;if(++n===40){const a=sum/n;fast=a<21;if(a>42&&w>360){w=360;Yazi.size(360,640)}n=sum=0}}}last=now;if(still)return}else last=0;requestAnimationFrame(f)})(performance.now())}
async function change(){const me=++job;halt=true;file=null;say('');document.querySelector('#frame img').style.filter=isReady()?'':'blur(22px) brightness(.55)';$('h').textContent=(who()?who()+(KAT==='dugun'?': ':', '):'')+words().filter(Boolean).join(' ');$('hitl').hidden=!item().sen;const g='#'+$('gun').value+($('yazl')&&hatOn()?'-hat':'');if(location.hash!==g)history.replaceState(null,'',g);$('save').hidden=true;
 if(isReady()){mode='ready';run++;au.pause();c.hidden=true;v.hidden=true;$('snd').hidden=true;$('wait').hidden=true;$('save').hidden=false;$('save').href=READY;$('save').download='mirac-kandili.mp4';$('save').textContent='Videoyu indir';lab('Gönder');if(!(navigator.connection&&navigator.connection.saveData))get(me).catch(()=>{});return}
 mode='live';lab('Videoyu hazırla');$('wait').textContent='Kalem hazırlanıyor…';$('wait').hidden=false;$('snd').hidden=true;
 try{await engine();while(busy)await new Promise(r=>setTimeout(r,30));if(me!==job)return;await new Promise(r=>setTimeout(r,30));const L=layLines(words(),who(),hatOn()&&item().hat);if(!L.length){$('wait').hidden=true;lab('Videoyu hazırla');say('Önce bir yazı yazın.');return}const mute=val('muz')==='yok';Yazi.set(L,val('pap'),{orn:C.orn||'hilal',mute});if(!mute)tune();c.setAttribute('aria-label','Kamış kalem tutan bir el altın mürekkeple yazıyor: '+[who(),...words()].filter(Boolean).join(' '));v.pause();v.hidden=true;c.hidden=false;$('wait').hidden=true;$('snd').hidden=still||mute;if(mute)au.pause();play();if(!mute&&!v.muted){au.currentTime=0;au.play().catch(mute)}}
 catch(e){console.error(e);if(me!==job)return;$('wait').hidden=true;lab('Yeniden dene');say('Kalem bu cihazda açılamadı. 3B kart sayfasından kart hazırlayabilirsiniz.')}}
let ld=null;function get(me){return(ld||(ld=fetch(READY).then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(e=>{ld=null;throw e}))).then(b=>{if(me===job)show(new File([b],'mirac-kandili.mp4',{type:'video/mp4'}))})}
function mute(){v.muted=true;au.pause();$('snd').textContent='Sesi aç'}
$('snd').onclick=()=>{if(!v.muted){t0=performance.now()-au.currentTime*1000;return mute()}v.muted=false;$('snd').textContent='Sesi kapat';if(c.hidden){v.currentTime=0;v.play().catch(()=>{})}else{au.currentTime=0;au.play().catch(mute)}};
async function send(){if(!navigator.canShare||!navigator.canShare({files:[file]})){say((file.type==='video/mp4'?'Videoyu':'Resmi')+' indirin, sonra WhatsApp’tan gönderin.');$('save').focus();return}
 try{await navigator.share({files:[file]});say('')}catch(e){if(e.name==='NotAllowedError')say('Hazır. Bir kez daha Gönder’e dokunun.');else if(e.name!=='AbortError')say('Paylaşım açılamadı. İndirip WhatsApp’tan gönderin.')}}
/* turns the writing into a film on this device */
async function make(){const me=job;busy=true;halt=false;au.pause();let wl=null;try{wl=await navigator.wakeLock.request('screen')}catch{}say('Video bu cihazda hazırlanıyor. Lütfen bu sayfada kalın.');lab('Hazırlanıyor %0 · Vazgeç',0);
 try{const b=await Yazi.film({big:fast,stop:()=>halt,progress:p=>lab('Hazırlanıyor %'+Math.round(p*100)+' · Vazgeç',p)});if(me===job){show(new File([b],name()+'.mp4',{type:'video/mp4'}));say('Videonuz hazır. Gönder’e dokunun.')}}
 catch(e){if(e.message==='stop'){if(me===job){say('');lab('Videoyu hazırla')}}else{console.error(e);if(me===job){Yazi.size(1080,1920);Yazi.draw(Yazi.ink.dur-1);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));show(new File([b],name()+'.jpg',{type:'image/jpeg'}));say('Bu tarayıcı video hazırlayamıyor; yerine resim hazırladım. Gönder’e dokunun.')}}}
 finally{busy=false;if(wl)wl.release().catch(()=>{});if(!c.hidden&&me===job)play()}}
$('go').onclick=async()=>{if(busy){halt=true;return}if(file)return send();if(mode==='ready'){say('Video yükleniyor…');const me=job;try{await get(me);say('');await send()}catch{say('Video yüklenemedi. İnternetinizi kontrol edip yeniden deneyin.')}return}if(c.hidden||!words().some(w=>Yazi.clean(w)))return change();make()};
const chosen=()=>{change();if(innerWidth<781)scrollTo({top:0,behavior:still?'auto':'smooth'})};$('gun').onchange=chosen;
document.querySelectorAll('[name=yaz],[name=hit],[name=pap],[name=muz]').forEach(r=>r.onchange=chosen);
let wt=0;const texts=['ad','o1','o2','o3'].filter($),now=()=>texts.map(i=>$(i).value.trim()).join('|');let was=now();const typed=()=>{clearTimeout(wt);if(now()!==was){was=now();change()}};
for(const i of texts){$(i).oninput=()=>{clearTimeout(wt);wt=setTimeout(typed,900)};$(i).onkeydown=e=>{if(e.key==='Enter')$(i).blur()};$(i).onchange=()=>{typed();if(innerWidth<781)scrollTo({top:0,behavior:still?'auto':'smooth'})}}
change();
}
