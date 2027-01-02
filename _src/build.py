#!/usr/bin/env python3
"""Writes the home page and the occasion pages; all of them are the same tool. Run: python3 _src/build.py
Raise VER whenever a file in yazi/ changes, so nobody gets an old pen with a new page."""
import os,sys
sys.dont_write_bytecode=True;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import site_ek as X
VER=35
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');SITE='https://tebrikdavet.com/'
# kat, folder, menu name, title, description, first heading, picture text
P=[('kandil', 'kandil-tebrigi', 'Kandil', 'Kandil Mesajı Hazırla: Altın Yazılı Video ve 3B Kart', 'Miraç, Berat, Kadir, Mevlid ve Regaip için kandil mesajınızı isimle videoya dönüştürün. Ney sesli video ya da mahyalı 3B kart, ücretsiz.', 'Miraç Kandiliniz mübarek olsun', 'Berat Kandiliniz mübarek olsun'),
('cuma', 'cuma-tebrigi', 'Cuma', 'Cuma Videosu Yapma: İsme Özel Hayırlı Cumalar', 'Sevdiğinizin adıyla başlayan Cuma tebriği: altın kalemle yazılan video, hat yazısı ya da mahyası yanan 3B kart. WhatsApp’tan gönderin.', 'Cumanız mübarek olsun', 'Cumanız mübarek olsun'),
('dini', 'bayram-tebrigi', 'Dinî bayram', 'Bayram Tebriği Oluşturma: Ramazan ve Kurban Kartı', 'Ramazan ve Kurban Bayramı için isimli bayram kartı hazırlayın: açılan 3D sahne ya da altın yazılı bayram videosu. Ücretsiz, üyeliksiz.', 'Ramazan Bayramınız mübarek olsun', 'Ramazan Bayramınız mübarek olsun'),
('milli', 'milli-bayram', 'Millî bayram', '23 Nisan, 19 Mayıs, 30 Ağustos ve 29 Ekim Kutlama Kartı', 'Dalgalanan bayraklı millî bayram kartları: çocuklar, Bandırma Vapuru, gösteri uçakları ve havai fişekler. İsim ekleyip video olarak gönderin.', 'Cumhuriyet Bayramınız kutlu olsun', 'Cumhuriyet Bayramınız kutlu olsun'),
('dogum', 'dogum-gunu', 'Doğum günü', 'Doğum Günü Kartı Hazırlama Online: 3D Pasta ve Video', 'İsmi ve yaşı yazın; pasta açılsın, balonlar yaşın rakamını alsın, mumlar üflensin. Doğum günü videosu olarak da gönderebilirsiniz, ücretsiz.', 'Doğum Gününüz kutlu olsun', 'Doğum Günün kutlu olsun'),
('sunnet', 'sunnet', 'Sünnet', 'Sünnet Tebriği: Maşallah Yazılı Video ve 3B Kart', 'Küçük beyin adıyla sünnet tebrik kartı: perdeler açılır, şehzade kıyafeti görünür, davul çalar. Hazır tebrik sözleriyle, ücretsiz.', 'Maşallah Sünnetiniz hayırlı olsun', 'Maşallah, Sünnetin hayırlı olsun'),
('dugun', 'dugun', 'Düğün', 'Düğün Tebriği ve Nişan Kartı, Çiftin Adıyla', '“Bir ömür boyu mutluluklar” diyen 3D düğün kartı: yüzükler birleşir, güvercinler uçar. Nişan için kurdele kesilir. Video olarak gönderin.', 'Bir Ömür boyu mutluluklar', 'Ayşe ve Ali, Bir Ömür boyu mutluluklar'),
('davet', 'davetiye', 'Davetiye', 'Dijital Davetiye Hazırlama Ücretsiz: Düğün, Nişan, Sünnet', 'İsimleri, tarihi ve yeri yazın; WhatsApp’tan gönderilecek video davetiyeniz hazır olsun. Yol tarifli hareketli davetiye linki de var.', 'Düğünümüze davetlisiniz', 'Ayşe ve Ali, Düğünümüze davetlisiniz'),
('taziye', 'taziye-mesaji', 'Taziye', 'Taziye Mesajı Hazırlama: İsimli, Resimli Başsağlığı', 'Sade bir başsağlığı resmi hazırlayın: sözü seçin, kendi mesajınızı ve adınızı ekleyin. Müzik ve süs yoktur. Ücretsiz, WhatsApp’tan gönderilir.', 'Başınız sağ olsun', 'Koyu kâğıtta gümüş rengi el yazısıyla Başınız sağ olsun, altında kısa bir taziye mesajı'),
('ozel', 'kendi-yazin', 'Kişisel mesaj', 'Teşekkür Kartı Hazırlama: Bebek, Mezuniyet, Geçmiş Olsun', 'Kendi sözünüzle tebrik kartı: teşekkür, yeni bebek, mezuniyet, geçmiş olsun, yeni ev ve yeni iş için hediye kutulu 3D kart ya da video.', 'Teşekkürler güzel dilekleriniz için', 'Teşekkürler güzel dilekleriniz için'),
('hat', 'hat-sanati', 'Hat sanatı', 'Hat Yazısı ile Kandil ve Cuma Tebriği Videosu', 'Kamış kalem günün adını hat yazısıyla altın mürekkeple yazsın, altına sevdiğinizin adı gelsin. Kandil, Cuma ve bayramlar için ücretsiz.', 'Kadir Geceniz mübarek olsun', 'Hat ile Kadir, altında Kadir Geceniz mübarek olsun')]
LALE='<svg viewBox="-36 -84 92 186" aria-hidden="true"><g fill="none" stroke="#f0c664" stroke-width="8" stroke-linecap="round"><path d="M0 36C-44 32-46-14-28-48M0 36C44 32 46-14 28-48M0-58C-24-28-18 6 0 20M0-58C24-28 18 6 0 20M0 36C0 58 5 74-4 96M0 82C18 76 36 62 42 38"/></g><path d="M0-84l8 8-8 8-8-8z" fill="#f0c664"/></svg>'
def head(t,d,path,img,alt,up,idx=False):
    return f'''<!DOCTYPE html>
<html lang="tr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script src="{up}olcum.js?v={VER}"></script>
<title>{t}</title>
{"" if idx else '<meta name="robots" content="noindex">'}<meta name="referrer" content="no-referrer"><meta name="theme-color" content="#081531">
<meta name="description" content="{d}">
<link rel="canonical" href="{SITE}{path}">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Tebrik Davet">
<meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{SITE}{path}">
<meta property="og:image" content="{SITE}{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="{up}manifest.webmanifest"><link rel="icon" href="{up}resim/ikon-192.png"><link rel="apple-touch-icon" href="{up}resim/ikon-180.png">
<link rel="stylesheet" href="{up}vendor/fonts.css"><link rel="stylesheet" href="{up}yazi/sayfa.css?v={VER}">
'''
ALL=P[:10]
def seg(n,o,col=False):
    return '<div class="seg">'+''.join(f'<label><input type="radio" name="{n}" value="{v}"{" checked" if i==0 else ""}><span{f' class="c-{v}"' if col else ""}>{t}</span></label>' for i,(v,t) in enumerate(o))+'</div>'
def page(k,tab,slug,t,d,h,alt,img):
    up='../' if slug else ''
    post='mirac-video/afis.jpg' if k in(None,'kandil') else f'resim/{slug}.jpg'
    palt='Miraç Kandiliniz mübarek olsun' if k in(None,'kandil') else alt
    occ=''.join(f'<a href="{up}{p[1]}/" data-k="{p[0]}" data-t="{p[3]}">{p[2]}</a>' for p in ALL)
    links=''.join(f'<li><a href="{up}{p[1]}/">{p[2]}</a></li>' for p in P)
    crumb={'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Ana sayfa','item':SITE},{'@type':'ListItem','position':2,'name':t}]} if slug else {'@type':'WebApplication','name':'Tebrik Davet','url':SITE,'applicationCategory':'DesignApplication','operatingSystem':'Any','inLanguage':'tr','offers':{'@type':'Offer','price':'0','priceCurrency':'TRY'},'description':d}
    return head(t,d,slug+'/' if slug else '',img,alt,up,True)+X.ld(crumb,X.faqld(X.ALT[slug][2]))+f'''</head><body{f' data-kat="{k}"' if k else ''} data-tab="{tab}">
<canvas id="sky" aria-hidden="true"></canvas>
<div id="app">
<button id="pk" aria-expanded="false" aria-controls="sheet"><span id="pkt">Şablonlar</span><svg width="14" height="9" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="none" stroke="#f0c664" stroke-width="2.4" stroke-linecap="round"/></svg></button>
<header><a class="brand" href="{up or './'}">{LALE}Tebrik Davet</a>
  <div id="tabs" role="group" aria-label="Nasıl hazırlansın?"><button value="kalem" aria-pressed="{str(tab=='kalem').lower()}">Kalem</button><button value="3b" aria-pressed="false">3B / 3D</button><button value="hat" aria-pressed="{str(tab=='hat').lower()}">Hat</button></div>
  <a id="blg" href="{up}blog/">Blog</a>
  <button id="mnu" aria-haspopup="dialog"><svg width="24" height="18" viewBox="0 0 24 18" aria-hidden="true"><path d="M2 2h20M2 9h20M2 16h20" stroke="#f0c664" stroke-width="2.5" stroke-linecap="round"/></svg><span>Nasıl çalışır?</span></button></header>
<main>
  <p id="gah"><b>Şablon seçin</b><span>Tebrik Davet</span></p><div id="gal" role="group" aria-label="Şablonlar"></div>
  <nav id="occ" aria-label="Ne için?">{occ}</nav>
  <div id="frame">
    <img src="{up}{post}"{' data-r="1"' if k in(None,'kandil') else ''} width="720" height="1280" alt="Çini bordürlü kâğıtta altın yazıyla: {palt}">
    <canvas id="cv" width="540" height="960" role="img" hidden></canvas>
    <video id="v" playsinline muted loop hidden aria-label="Hazırlanan tebrik videosu"></video>
    <div id="ipu" hidden>Başka şablon için kaydırın</div>
    <div id="wait" role="status" hidden>Kalem hazırlanıyor…</div>
    <button id="snd" hidden><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path class="off" d="M17 9.5l5 5m0-5l-5 5"/><path class="son" d="M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11"/></svg><span id="snt">Sesi aç</span></button>
  </div>
  <div class="side">
    <h1 id="h">{h}</h1>
    <div class="pick">
      <label id="gunl"><b id="gunb">Hangi gün?</b><select id="gun"></select></label>
      <div id="ozl" hidden><label><b>Büyük yazı</b><input id="o1" maxlength="24" value="Teşekkürler" autocomplete="off"></label><label><b>İkinci satır</b><input id="o2" maxlength="32" value="güzel" autocomplete="off"></label><label><b>Son satır</b><input id="o3" maxlength="32" value="dilekleriniz için" autocomplete="off"></label></div>
      <label id="adl"><b id="adb">Kime <i>(isteğe bağlı)</i></b><input id="ad" maxlength="40" placeholder="Ayşe Teyze" autocomplete="off" autocapitalize="words" enterkeyhint="done"></label>
      <div id="davl" hidden><label><b>Tarih</b><input id="tar" type="date"></label><label><b>Saat</b><input id="saat" type="time" step="300"></label><p id="tarh" role="status"></p><label><b>Yer</b><input id="yer" maxlength="60" placeholder="Düğün salonu" autocomplete="off" enterkeyhint="done"></label><label><b>Adres <i>(isteğe bağlı)</i></b><input id="adr" maxlength="90" placeholder="İlçe, şehir" autocomplete="off" enterkeyhint="done"></label></div>
      <fieldset id="papl"><legend>Zemin</legend><div class="seg look"></div></fieldset>
      <fieldset id="pall" hidden><legend>Renk</legend><div class="seg look"></div></fieldset>
      <fieldset id="sozl" hidden><legend>Hazır sözler</legend><div id="soz"></div></fieldset>
      <div id="opt"><div class="opts">
        <fieldset id="hitl"><legend>Hitap</legend>{seg('hit',[('siz','Siz'),('sen','Sen')])}</fieldset>
        <fieldset id="muzl"><legend>Müzik</legend>{seg('muz',[('ney','Ney'),('yok','Müziksiz')])}</fieldset>
        <fieldset id="turl" hidden><legend>Nasıl gönderilsin?</legend>{seg('tur',[('resim','Resim'),('video','Video')])}</fieldset>
        <label id="yasl" hidden><b>Yaş <i>(balonlarda yazar)</i></b><input id="yas" type="number" inputmode="numeric" min="1" max="120" placeholder="30"></label>
        <label id="froml" hidden><b id="kimb">Gönderen</b><input id="kim" maxlength="40" placeholder="Adınız" autocomplete="off" autocapitalize="words" enterkeyhint="done"></label>
        <label id="notl" hidden><b id="notb">Not</b><textarea id="not" maxlength="260" placeholder="Boş bırakırsanız hazır not yazılır"></textarea></label>
      </div></div>
    </div>
    <div class="act" id="act"><div id="dots" aria-hidden="true"></div><p id="st" role="status"></p><div class="row"><button id="so" aria-expanded="false" aria-controls="sheet">Düzenle</button><button id="go"><span id="bar"></span><span id="lab">WhatsApp’tan gönder</span></button></div><div class="more" id="more"><a id="save" hidden>Videoyu indir</a><a id="waw" href="https://web.whatsapp.com/" target="_blank" rel="noopener" hidden>WhatsApp Web’i aç</a><button id="lnk" hidden>Linki kopyala</button></div></div>
  </div>
</main>
<div id="sheet" role="region" aria-label="Seçenekler" hidden><div id="pa"></div><div id="pb" hidden></div></div>
</div>
{X.alt(slug,P,up)}
<dialog id="men" aria-labelledby="mt"><h2 id="mt">Nasıl çalışır?</h2>
<ol><li>Şablonu seçin, isterseniz bir isim yazın.</li><li><span class="te">Hazırla’ya dokunun; video telefonunuzda hazırlanır.</span><span class="bi">Videoyu hazırla’ya tıklayın; video bilgisayarınızda hazırlanır.</span></li><li><span class="te">Gönder’e dokunup WhatsApp’ı ve kişiyi seçin; Instagram, TikTok ya da Facebook’ta da paylaşabilirsiniz.</span><span class="bi">Videoyu indirin, WhatsApp Web’de sohbete ekleyip gönderin.</span></li></ol>
<p>Karşı tarafa video gider, linke dokunması gerekmez. Yazdığınız isimler hiçbir yere kaydedilmez. 3B (3D) kartı isterseniz link olarak da gönderebilirsiniz; linki alan herkes kartı okuyabilir.</p>
<p>Kabul ederseniz ziyaretleri Google Analytics ile sayıyoruz. Yazdığınız isimler ve notlar ona gönderilmez.</p>
<h2>Tüm tebrikler</h2><ul>{links}<li><a href="{up}blog/">Blog</a></li></ul><button class="x">Kapat</button></dialog>
<script src="{up}yazi/gunler.js?v={VER}"></script><script src="{up}yazi/sayfa.js?v={VER}"></script><script src="{up}yazi/gok.js?v={VER}"></script>
</body></html>
'''
for k,slug,menu,t,d,h,alt in P:
    os.makedirs(os.path.join(ROOT,slug),exist_ok=True)
    hat=k=='hat';open(os.path.join(ROOT,slug,'index.html'),'w').write(page('kandil' if hat else k,'hat' if hat else 'kalem',slug,t,d,h,alt,f'resim/{slug}-link.jpg').replace('mirac-video/afis.jpg" data-r="1"',f'resim/{slug}.jpg"') if hat else page(k,'kalem',slug,t,d,h,alt,f'resim/{slug}-link.jpg'))
open(os.path.join(ROOT,'index.html'),'w').write(page(None,'kalem','','Tebrik Kartı Hazırlama: İsimli Video ve 3B Kart, Ücretsiz','Kandil, bayram, doğum günü, sünnet ve düğün için tebriğinizi bir el altın mürekkeple yazsın ya da 3D kart açılsın. WhatsApp’tan gönderin.','Tebriğinizi altın kalem yazsın','Lacivert kâğıt üzerine altın mürekkeple yazılmış Miraç yazısı','mirac-video/onizleme.jpg'))
# 3D cards: one page per scene; this is also the address a card link opens
K3=[('dogum','dogum','Doğum günü kartınız var','Bir doğum günü kartınız var. Açın ve mumları üfleyin.','Krema süslü kalp pastası, mumları ve balonları olan üç boyutlu doğum günü kartı','../../dogum-gunu/#dogumgunu-3b'),
('ramazan','bayram','Ramazan Bayramınız mübarek olsun','Bir bayram kartınız var. Açın ve şekerliğe dokunun.','Çini şekerliği, uçuşan şekerleri, dönme dolabı ve camisi olan üç boyutlu Ramazan Bayramı kartı','../../bayram-tebrigi/#ramazan-3b'),
('kurban','bayram','Kurban Bayramınız mübarek olsun','Bir bayram kartınız var. Açın ve koça dokunun.','Kurdeleli bir koçu, dönme dolabı ve camisi olan üç boyutlu Kurban Bayramı kartı','../../bayram-tebrigi/#kurban-3b'),
('dugun','dugun','Mutlu gününüz için bir kart','Size bir kart var. Açın ve yüzüklere dokunun.','Güllü kemeri, iki altın yüzüğü, güvercinleri ve gelin arabası olan üç boyutlu düğün kartı','../../dugun/#omur-3b')]
K3.append(('davet','dugun','Düğünümüze davetlisiniz','Size bir düğün davetiyesi var. Açın ve yüzüklere dokunun.','Güllü kemeri, iki altın yüzüğü ve gelin arabası olan üç boyutlu davetiye','../../davetiye/#ddugun-3b'))
K3.append(('davet-nisan','dugun','Nişanımıza davetlisiniz','Size bir nişan davetiyesi var. Açın ve kurdeleyi kesin.','Güllü kemeri ve kırmızı kurdeleli iki altın yüzüğü olan üç boyutlu nişan davetiyesi','../../davetiye/#dnisan-3b'))
K3.append(('sunnet','sunnet','Maşallah! Bir kartınız var','Bir sünnet kartınız var. Açın ve perdeye dokunun.','Perdeli tahtı, şehzade kıyafeti, balonları ve davulu olan üç boyutlu sünnet kartı','../../sunnet/#masallah-3b'))
K3.append(('davet-sunnet','sunnet','Sünnet düğünümüze davetlisiniz','Size bir sünnet düğünü davetiyesi var. Açın ve perdeye dokunun.','Perdeli tahtı, şehzade kıyafeti, balonları ve davulu olan üç boyutlu sünnet düğünü davetiyesi','../../davetiye/#dsunnet-3b'))
K3.append(('23-nisan','milli','23 Nisan kutlu olsun','Bir 23 Nisan kartınız var. Açın ve izleyin.','Dalgalanan bayrağı, el ele çocukları, uçurtmaları ve balonları olan üç boyutlu 23 Nisan kartı','../../milli-bayram/#23nisan-3b'))
K3.append(('19-mayis','milli','19 Mayıs kutlu olsun','Bir 19 Mayıs kartınız var. Açın ve izleyin.','Dalgalanan bayrağı ve Bandırma Vapuru olan üç boyutlu 19 Mayıs kartı','../../milli-bayram/#19mayis-3b'))
K3.append(('30-agustos','milli','30 Ağustos kutlu olsun','Bir 30 Ağustos kartınız var. Açın ve izleyin.','Dalgalanan bayrağı, defne çelengi ve gösteri uçakları olan üç boyutlu 30 Ağustos kartı','../../milli-bayram/#zafer-3b'))
K3.append(('29-ekim','milli','29 Ekim kutlu olsun','Bir 29 Ekim kartınız var. Açın ve izleyin.','Dalgalanan bayrağı, 1923 yazısı ve havai fişekleri olan üç boyutlu 29 Ekim kartı','../../milli-bayram/#cumhuriyet-3b'))
K3.append(('hediye','hediye','Size bir sürpriz var','Bir hediye kutusu sizi bekliyor. Açmak için dokunun.','İçinden çiçekler, balonlar ve kelebekler çıkan üç boyutlu hediye kutusu kartı','../../kendi-yazin/#ozel-3b'))
for k,js,t,d,alt,to in K3:
    os.makedirs(os.path.join(ROOT,'kart',k),exist_ok=True)
    h=head(t,d,f'kart/{k}/',f'kart/{k}/onizleme.jpg',alt,'../../').replace('yazi/sayfa.css','kart/motor.css')
    open(os.path.join(ROOT,'kart',k,'index.html'),'w').write(h+f'''</head><body>
<main id="stage"><canvas id="gl" role="img" aria-label="{alt}"></canvas>
<div id="wait">Kart hazırlanıyor…</div><div id="hello" hidden><h1 id="h-to"></h1><p id="h-from"></p></div><div id="hint" role="status" hidden></div>
<div class="bar"><button class="btn pri" id="b-open">Kartı aç</button><button class="btn pri" id="b-act" hidden></button><button class="btn" id="b-map" hidden>Yol tarifi</button><button class="btn" id="b-note" hidden>Notu oku</button><button class="btn" id="b-reply" hidden>Siz de gönderin</button></div></main>
<dialog id="note" aria-label="Kartın içindeki not"><p id="n-msg"></p><p id="n-from" style="text-align:right"></p><button class="btn pri" id="n-x">Kapat</button></dialog>
<noscript><a href="{to}">Kart hazırlayın</a></noscript>
<script src="../../vendor/three-0.149.0.min.js"></script><script src="../{js}.js?v={VER}"></script><script src="../motor.js?v={VER}"></script>
</body></html>
''')
def mk(path,t,d,body,im,ialt,ldj,deep):
    os.makedirs(os.path.join(ROOT,path),exist_ok=True);open(os.path.join(ROOT,path,'index.html'),'w').write(X.shell(lambda *a:head(*a,True),P,'../'*deep,t,d,path,im,ialt,body,ldj,VER,LALE))
# without this file Cloudflare answers every wrong address with the home page
open(os.path.join(ROOT,'404.html'),'w').write(X.shell(head,P,'/','Sayfa bulunamadı','Aradığınız sayfa bulunamadı.','','mirac-video/onizleme.jpg','Altın kalemle yazılan Miraç Kandili tebriği','<div class="ic"><h1>Bu sayfa bulunamadı</h1><p class="lede">Adres yanlış yazılmış ya da sayfa taşınmış olabilir.</p><p class="cta"><a class="dg" href="/">Tebrik hazırla</a><span>Hazır mesajlar için <a href="/blog/">bloga</a> bakabilirsiniz.</span></p></div>','',VER,LALE).replace(f'<link rel="canonical" href="{SITE}">',''))
ALLP=['']+[p[1]+'/' for p in P]+X.sirket(ROOT,mk)+X.blog(ROOT,mk)
open(os.path.join(ROOT,'sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{SITE}{p}</loc><lastmod>{X.ISO}</lastmod></url>\n' for p in ALLP)+'</urlset>\n')
open(os.path.join(ROOT,'robots.txt'),'w').write('User-agent: *\nDisallow: /_src/\nAllow: /\n\nSitemap: '+SITE+'sitemap.xml\n')
print('pages',len(ALLP))
