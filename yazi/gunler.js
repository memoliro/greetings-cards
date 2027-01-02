/* occasions, their wording and dates, shared by the home page and every pen page */
/* what can be written. siz / sen: [big word, second line, last line]; orn: ornament; hat: word in yazi/hat.json */
{
const K=(t,n,hat)=>({t:n,siz:[t,'Kandiliniz','mübarek olsun'],sen:[t,'Kandilin','mübarek olsun'],hat}),B=(t,n,hat,w)=>({t:n,siz:[t,'Bayramınız',w||'mübarek olsun'],sen:[t,'Bayramın',w||'mübarek olsun'],hat});
window.CAT={
 kandil:{d3:1,q:'Hangi kandil?',d:{mirac:K('Miraç','Miraç Kandili','mirac'),berat:K('Berat','Berat Kandili','berat'),kadir:{t:'Kadir Gecesi',siz:['Kadir','Geceniz','mübarek olsun'],sen:['Kadir','Gecen','mübarek olsun'],hat:'kadir'},mevlid:K('Mevlid','Mevlid Kandili','mevlid'),regaip:K('Regaip','Regaip Kandili','regaip')}},
 cuma:{d3:1,d:{cuma:{t:'Cuma',siz:['Cumanız','','mübarek olsun'],sen:['Cuman','','mübarek olsun'],hat:'cuma'}}},
 dini:{q:'Hangi bayram?',d:{ramazan:B('Ramazan','Ramazan Bayramı','ramazan'),kurban:B('Kurban','Kurban Bayramı','kurban')}},
 milli:{q:'Hangi bayram?',quiet:1,d:{'23nisan':B('23 Nisan','23 Nisan',0,'kutlu olsun'),'19mayis':B('19 Mayıs','19 Mayıs',0,'kutlu olsun'),zafer:B('Zafer','Zafer Bayramı',0,'kutlu olsun'),cumhuriyet:B('Cumhuriyet','Cumhuriyet Bayramı',0,'kutlu olsun')}},
 dogum:{d3:1,kart:'kart/dogum/',yas:1,pals:[['kiraz','Kiraz','#c8183a'],['fistik','Fıstık','#55763a'],['gece','Gece','#16326a']],q:'Hangi yazı?',quiet:1,orn:'lale',d:{dogumgunu:{t:'Doğum günün kutlu olsun',siz:['Doğum','Gününüz','kutlu olsun'],sen:['Doğum','Günün','kutlu olsun']},nice:{t:'Nice mutlu yıllara',siz:['Nice','mutlu','yıllara']}}},
 sunnet:{q:'Hangi yazı?',quiet:1,d:{masallah:{t:'Maşallah, sünnetin hayırlı olsun',siz:['Maşallah','Sünnetiniz','hayırlı olsun'],sen:['Maşallah','Sünnetin','hayırlı olsun']},sunnet:{t:'Sünnet düğününüz hayırlı olsun',siz:['Sünnet','Düğününüz','hayırlı olsun']}}},
 dugun:{q:'Hangi yazı?',quiet:1,orn:'yuzuk',ph:'Ayşe ve Ali',d:{omur:{t:'Bir ömür boyu mutluluklar',siz:['Bir Ömür','boyu','mutluluklar']},dugun:{t:'Düğününüz mübarek olsun',siz:['Düğününüz','','mübarek olsun']},nisan:{t:'Nişanınız hayırlı olsun',siz:['Nişanınız','','hayırlı olsun']}}},
 ozel:{own:1,quiet:1,orn:'lale',d:{ozel:{t:'Kendi yazın',siz:null}}}};
}
/* last day of each occasion in 2027, Türkiye calendar */
window.CAL=[[104,'mirac'],[122,'berat'],[305,'kadir'],[311,'ramazan'],[423,'23nisan'],[518,'kurban'],[519,'19mayis'],[813,'mevlid'],[830,'zafer'],[1029,'cumhuriyet'],[1202,'regaip'],[1224,'mirac']];
window.PAGE={kandil:'kandil-tebrigi',cuma:'cuma-tebrigi',dini:'bayram-tebrigi',milli:'milli-bayram',dogum:'dogum-gunu',sunnet:'sunnet',dugun:'dugun',ozel:'kendi-yazin'};
window.calDay=q=>new Date(2027,(q/100|0)-1,q%100,23,59);
/* the nearest occasion among ids; on a Friday with nothing close, Cuma */
window.nextDay=ids=>{const n=new Date(),x=CAL.find(q=>ids.includes(q[1])&&calDay(q[0])>=n),near=x&&calDay(x[0])-n<4.2*864e5;return ids.includes('cuma')&&(!x||n.getDay()===5&&!near)?'cuma':x?x[1]:ids[0]};
/* where the lines go: w three lines, n the name, hat the key in hat.json */
window.layLines=(w,n,hat)=>{const c=Yazi.clean;w=w.map(c);n=c(n);const o=!!n,L=[];if(hat)L.push([hat,'hat',o?560:490],[w[1]?w[0]+' '+w[1]:w[0],1,o?1125:1060],[w[2],2,o?1335:1275]);
 else{const[a,b,d]=w;if(a&&b&&d)L.push([a,0,o?800:745],[b,1,o?1182:1130],[d,2,o?1370:1335]);else{const q=[a,b,d].filter(Boolean);if(q[0])L.push([q[0],0,o?840:800]);if(q[1])L.push([q[1],2,o?1230:1200])}}
 if(n)L.unshift([n,1,w[1]||hat?455:470,1]);return L};
