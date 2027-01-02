{
/* The tool. Every page is the same tool, opened on <body data-kat data-tab>; the home page opens on the nearest day.
   VER comes from this script's own address. */
const me0=document.currentScript.src,VER=new URL(me0).searchParams.get('v'),R=new URL('..',me0).href;
const $=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,v=$('v'),c=$('cv'),READY=R+'mirac-video/mirac-kandili.mp4?v=3';
/* the address changes with the choice, so page links must not depend on it */
all('a[href],link[href]').forEach(a=>{a.href=a.href});
const val=n=>document.querySelector('[name='+n+']:checked').value,put=(n,x)=>{document.querySelector('[name='+n+'][value='+x+']').checked=true},txt=i=>$(i).value.trim().replace(/\s+/g,' ');
const find=g=>Object.keys(CAT).find(k=>CAT[k].d[g]),item=()=>CAT[kat].d[$('gun').value];
/* can this occasion be made in this tab? */
const can=(k,t)=>t==='kalem'||(t==='3b'?!!CAT[k].d3:Object.values(CAT[k].d).some(x=>x.hat));
const DAYS=['mirac','berat','kadir','mevlid','regaip','cuma','ramazan','kurban','23nisan','19mayis','zafer','cumhuriyet'];
let tab=document.body.dataset.tab||'kalem',kat=document.body.dataset.kat,want;
{let h=location.hash.slice(1),g;const m=h.match(/-(hat|3b)$/);if(m){tab=m[1];h=h.slice(0,m.index)}if(find(h))g=h;else if(!kat)g=nextDay(DAYS);if(g)kat=find(g);if(!can(kat,tab))tab='kalem';want=kat;fill(g)}
function fill(g){const C=CAT[kat],ids=Object.keys(C.d);$('gun').replaceChildren(...ids.map(i=>new Option(C.d[i].t,i)));$('gun').value=C.d[g]?g:nextDay(ids);put('muz',C.quiet?'yok':'ney')}
/* show only what the choice needs */
function ui(){const C=CAT[kat],d3=tab==='3b';document.body.dataset.tab=tab;
 all('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.value===tab));
 all('#occ a').forEach(a=>{const k=a.dataset.k,ok=can(k,tab);a.hidden=tab==='hat'&&!ok;if(k===kat)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');ok?a.removeAttribute('aria-disabled'):a.setAttribute('aria-disabled','true')});
 $('gunb').textContent=C.q||'';$('gunl').hidden=Object.keys(C.d).length<2;$('ozl').hidden=!C.own;$('yasl').hidden=!d3||!C.yas;pals(C.pals);$('ad').placeholder=C.ph||(kat==='sunnet'?'Mehmet':'Ayşe Teyze');
 $('hitl').hidden=!item().sen;$('papl').hidden=$('muzl').hidden=d3;for(const i of['froml','notl','pall','lnk'])$(i).hidden=!d3;
 $('h').textContent=(who()?who()+(kat==='dugun'?': ':', '):'')+words().filter(Boolean).join(' ')}
/* each 3D scene brings its own colours */
const PAL0=[['cini','Çini','#12666d'],['lale','Lale','#a33a27'],['gul','Gül','#7d3f70']];
function pals(p=PAL0){const s=document.querySelector('#pall .seg');if(s.dataset.p===p[0][0])return;s.dataset.p=p[0][0];s.replaceChildren(...p.map(([k,t,c],i)=>{const l=document.createElement('label'),r=document.createElement('input'),x=document.createElement('span');r.type='radio';r.name='pal';r.value=k;r.checked=!i;x.textContent=t;x.style.background=c;l.append(r,x);return l}))}
function near(){const n=$('occ'),a=n.querySelector('[aria-current]');if(a&&n.scrollWidth>n.clientWidth)n.scrollLeft+=a.getBoundingClientRect().left-n.getBoundingClientRect().left-16}
function words(){if(CAT[kat].own)return['o1','o2','o3'].map(txt);const d=item();return val('hit')==='sen'&&d.sen||d.siz}
const who=()=>txt('ad').split(' ').map(w=>w&&w!=='ve'?w[0].toLocaleUpperCase('tr')+w.slice(1):w).join(' ');
const isReady=()=>tab==='kalem'&&!who()&&$('gun').value==='mirac'&&val('hit')==='siz'&&val('pap')==='lacivert'&&val('muz')==='ney';
let file=null,url='',mode='',job=0,run=0,eng=null,t0=0,fast=false,busy=false,halt=false;const au=new Audio();au.loop=true;au.preload='none';const tune=()=>{const u=R+'yazi/'+(who()?'muzik-isim':'muzik')+'.aac?v='+VER;if(au.getAttribute('src')!==u)au.src=u};
const say=t=>$('st').textContent=t,lab=(t,p)=>{$('lab').textContent=t;$('bar').style.transform='scaleX('+(p||0)+')'};
/* some browsers cannot share a file: there the big button saves it instead */
const shares=(()=>{try{return!!navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.mp4',{type:'video/mp4'})]})}catch{return false}})(),first=()=>lab(shares?'WhatsApp’tan gönder':'Videoyu hazırla');
function show(f,quiet){file=f;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);$('save').href=url;$('save').download=f.name;$('save').hidden=!shares;lab(shares?(quiet?'WhatsApp’tan gönder':'Hazır, şimdi gönder'):f.type==='video/mp4'?'Videoyu indir':'Resmi indir');if(f.type!=='video/mp4')return;
 run++;au.pause();v.src=url;v.hidden=false;c.hidden=true;$('wait').hidden=true;$('snd').hidden=tab==='3b'||mode==='live'&&val('muz')==='yok';if(still){v.controls=true;v.loop=false;$('snd').hidden=true}else v.play().catch(()=>{})}
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(Error(u))};document.head.append(e)});
const engine=()=>eng||(eng=(async()=>{await script(R+'vendor/three-0.149.0.min.js');await Promise.all([script(R+'yazi/motor.js?v='+VER),script(R+'vendor/mp4-muxer-5.2.2.js')]);await Yazi.init(c,R+'yazi/','?v='+VER)})().catch(e=>{eng=null;throw e}));
/* the 3D card is its own page inside the preview; it loads only when the 3B tab is opened */
let fr=null,kp=null,kart=null,ks='';const card=()=>{const src=R+(CAT[kat].kart||'kandil/')+'?g';if(ks!==src){if(fr)fr.remove();fr=kp=kart=null;ks=src}return kp||(kp=new Promise((ok,no)=>{fr=document.createElement('iframe');fr.title='Üç boyutlu kart';fr.allow='web-share';fr.src=src;const me=fr;fr.onload=()=>{if(me!==fr)return;kart=fr.contentWindow.Kart;if(kart&&kart.works())ok(kart);else no(Error('3d'))};$('frame').insertBefore(fr,v)}).catch(e=>{kp=null;if(fr)fr.remove();fr=kart=null;throw e}))};
/* live writing on the page */
function play(){const me=++run;let n=0,sum=0,last=0,w=540;Yazi.size(w,960);t0=performance.now();(function f(now){if(me!==run)return;if(!document.hidden&&!busy){let t=(performance.now()-t0)/1000;if(!au.paused&&au.readyState>1)t=au.currentTime;else if(t>Yazi.ink.dur){t0=performance.now();t=0}if(still)t=Yazi.ink.dur-1;Yazi.draw(Math.min(t,Yazi.ink.dur));if(last){const d=now-last;if(d<400){sum+=d;if(++n===40){const a=sum/n;fast=a<21;if(a>42&&w>360){w=360;Yazi.size(360,640)}n=sum=0}}}last=now;if(still)return}else last=0;requestAnimationFrame(f)})(performance.now())}
async function change(){const me=++job;halt=true;if(kart)kart.stop();file=null;say('');ui();$('save').hidden=$('snd').hidden=true;const d3=tab==='3b';if(fr)fr.hidden=!d3;if(kart)kart.pause(!d3);
 const img=document.querySelector('#frame img');img.style.filter=isReady()&&img.dataset.r?'':'blur(22px) brightness(.55)';first();
 if(d3){mode='3b';run++;au.pause();c.hidden=v.hidden=true;v.pause();$('wait').textContent='Kart hazırlanıyor…';$('wait').hidden=false;
  try{while(busy)await new Promise(r=>setTimeout(r,30));if(me!==job)return;const k=await card();while(busy)await new Promise(r=>setTimeout(r,30));if(me!==job){if(tab!=='3b'&&fr){fr.hidden=true;k.pause(true)}return}k.set({day:$('gun').value,sen:val('hit')==='sen',pal:val('pal'),to:who(),from:txt('kim'),yas:$('yas').value,msg:$('not').value.trim()});$('wait').hidden=true}
  catch(e){console.error(e);if(me!==job)return;$('wait').hidden=true;say('3B kart bu cihazda açılamadı. Kalem sekmesini deneyin.')}return}
 if(isReady()){mode='ready';run++;au.pause();c.hidden=v.hidden=true;$('wait').hidden=true;if(!(navigator.connection&&navigator.connection.saveData))get(me).catch(()=>{});return}
 mode='live';$('wait').textContent='Kalem hazırlanıyor…';$('wait').hidden=false;
 try{await engine();while(busy)await new Promise(r=>setTimeout(r,30));if(me!==job)return;await new Promise(r=>setTimeout(r,30));const L=layLines(words(),who(),tab==='hat'&&item().hat);if(!L.length){$('wait').hidden=true;say('Önce bir yazı yazın.');return}const mute=val('muz')==='yok';Yazi.set(L,val('pap'),{orn:CAT[kat].orn||'hilal',mute});if(!mute)tune();c.setAttribute('aria-label','Kamış kalem tutan bir el altın mürekkeple yazıyor: '+[who(),...words()].filter(Boolean).join(' '));v.pause();v.hidden=true;c.hidden=false;$('wait').hidden=true;$('snd').hidden=still||mute;if(mute)au.pause();play();if(!mute&&!v.muted){au.currentTime=0;au.play().catch(hush)}}
 catch(e){console.error(e);if(me!==job)return;$('wait').hidden=true;lab('Yeniden dene');say('Kalem açılamadı. İnternetinizi kontrol edip yeniden deneyin.')}}
let ld=null;function get(me){return(ld||(ld=fetch(READY).then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(e=>{ld=null;throw e}))).then(b=>{if(me===job)show(new File([b],'mirac-kandili.mp4',{type:'video/mp4'}),1)})}
function hush(){v.muted=true;au.pause();$('snd').textContent='Sesi aç'}
$('snd').onclick=()=>{if(!v.muted){t0=performance.now()-au.currentTime*1000;return hush()}v.muted=false;$('snd').textContent='Sesi kapat';if(c.hidden){v.currentTime=0;v.play().catch(()=>{})}else{au.currentTime=0;au.play().catch(hush)}};
async function send(){if(!shares){$('save').click();say('İndirildi. WhatsApp’ta bu dosyayı ekleyip gönderin.');return}
 try{await navigator.share({files:[file]});say('')}catch(e){if(e.name==='NotAllowedError')say('Hazır. Göndermek için bir kez daha dokunun.');else if(e.name!=='AbortError'){say('Paylaşım açılamadı. Videoyu indirip WhatsApp’tan gönderin.')}}}
/* turns the writing or the card into a film on this device */
async function make(){const me=job,d3=tab==='3b',pr=p=>{if(me===job)lab('Hazırlanıyor %'+Math.round(p*100)+', vazgeç',p)};busy=true;halt=false;au.pause();let wl=null;try{wl=await navigator.wakeLock.request('screen')}catch{}if(me!==job||halt){busy=false;return}say('Video bu cihazda hazırlanıyor. Lütfen bu sayfada kalın.');pr(0);
 try{let f;if(d3)f=await kart.film(pr);else f=new File([await Yazi.film({big:fast,stop:()=>halt,progress:pr})],$('gun').value+(tab==='hat'?'-hat':'')+'-tebrik.mp4',{type:'video/mp4'});
  if(me===job){if(d3)kart.pause(true);show(f);say(f.type==='video/mp4'?'Videonuz hazır.':'Bu tarayıcı video hazırlayamıyor; yerine resim hazırladım.');if(shares&&navigator.userActivation&&navigator.userActivation.isActive)send()}}
 catch(e){if(e.message==='stop'){if(me===job){say('');first()}}else{console.error(e);if(me===job){if(d3){first();say('Video hazırlanamadı. Kartı link olarak gönderebilirsiniz.')}else{Yazi.size(1080,1920);Yazi.draw(Yazi.ink.dur-1);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));show(new File([b],$('gun').value+'-tebrik.jpg',{type:'image/jpeg'}));say('Bu tarayıcı video hazırlayamıyor; yerine resim hazırladım.')}}}}
 finally{busy=false;if(wl)wl.release().catch(()=>{});if(!c.hidden&&me===job)play()}}
$('go').onclick=async()=>{if(busy){halt=true;if(kart)kart.stop();return}if(file)return send();if(mode==='3b')return kart?make():change();if(mode==='ready'){say('Video yükleniyor…');const me=job;try{await get(me);say('');await send()}catch{say('Video yüklenemedi. İnternetinizi kontrol edip yeniden deneyin.')}return}if(c.hidden||!words().some(w=>Yazi.clean(w)))return change();make()};
$('lnk').onclick=async()=>{if(!kart)return;if(!txt('kim')){$('opt').open=true;say('Link için önce adınızı yazın ki kartın kimden geldiği belli olsun.');$('kim').focus();return}typed();const u=kart.link();try{await navigator.clipboard.writeText(u);say('Link kopyalandı. WhatsApp’ta yapıştırın, kartın resmi görününce gönderin.')}catch{say(u)}};
/* any choice by the person also goes into the address, so a page can be reopened or shared as it is */
const chosen=()=>{history.replaceState(null,'',R+PAGE[kat]+'/#'+$('gun').value+(tab==='kalem'?'':'-'+tab));const a=document.querySelector('#occ [data-k='+kat+']');document.title=a.dataset.t;change()};
all('#tabs button').forEach(b=>b.onclick=()=>{if(b.value===tab)return;if(innerWidth<960)$('opt').open=false;tab=b.value;const k=can(want,tab)?want:can(kat,tab)?kat:find(nextDay(DAYS.filter(g=>can(find(g),tab))));if(k!==kat){kat=k;fill()}chosen();near();if(kat!==want)say((tab==='3b'?'3B kart':'Hat')+' şimdilik '+(tab==='3b'?'Cuma, kandil ve doğum günü':'Cuma, kandil ve dinî bayramlar')+' için hazır.')});
all('#occ a').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const k=a.dataset.k;if(!can(k,tab))return say('Bu kartın 3B sahnesi hazırlanıyor. Kalem sekmesinde hazır.');want=k;if(k===kat)return;kat=k;fill();chosen();near()});
$('gun').onchange=chosen;all('[name=hit],[name=pap],[name=muz]').forEach(r=>r.onchange=()=>change());$('pall').onchange=()=>change();
let wt=0;const texts=['ad','o1','o2','o3','kim','not','yas'],now=()=>texts.map(i=>$(i).value.trim()).join('|');let was='';function typed(){clearTimeout(wt);if(now()!==was){was=now();change()}}
for(const i of texts){$(i).oninput=()=>{clearTimeout(wt);wt=setTimeout(typed,900)};if(i!=='not')$(i).onkeydown=e=>{if(e.key==='Enter')$(i).blur()};$(i).onchange=typed}
/* options are open beside the preview on a computer, folded on a phone */
{const m=matchMedia('(min-width:960px)'),f=()=>{$('opt').open=m.matches;so()},so=()=>{$('so').textContent=$('opt').open?'Tamam':'Seçenekler';$('so').setAttribute('aria-expanded',$('opt').open)};f();m.onchange=f;$('opt').ontoggle=so;$('so').onclick=()=>{$('opt').open=!$('opt').open};$('frame').addEventListener('click',()=>{if(!m.matches)$('opt').open=false});
 new ResizeObserver(()=>document.documentElement.style.setProperty('--act',document.querySelector('.act').offsetHeight+'px')).observe(document.querySelector('.act'))}
$('mnu').onclick=()=>$('men').showModal();$('men').onclick=e=>{if(e.target===$('men')||e.target.closest('.x'))$('men').close()};
let note='';try{const n=sessionStorage.getItem('reply');if(n){$('ad').value=n.slice(0,18);sessionStorage.removeItem('reply')}if(sessionStorage.getItem('bad')){note='Bu kartın linki eksik görünüyor. Gönderen kişiden yeniden isteyin.';sessionStorage.removeItem('bad')}}catch{}
addEventListener('hashchange',()=>location.reload());
was=now();change();if(note)say(note);near();document.fonts.ready.then(near);
}
