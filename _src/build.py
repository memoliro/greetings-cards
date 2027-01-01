#!/usr/bin/env python3
"""Writes the home page and the eight pen pages. Run: python3 _src/build.py
Raise VER whenever a file in yazi/ changes, so nobody gets an old pen with a new page."""
import os
VER=7
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');SITE='https://tebrikdavet.com/'
# kat, folder, menu name, title, description, first heading, picture text
P=[('kandil','kandil-tebrigi','Cuma ve kandil','Kandil ve Cuma tebriği: altın yazılı video','Miraç, Berat, Kadir, Mevlid, Regaip veya Cuma için tebriği seçin; kalem altınla yazsın, videoyu WhatsApp’tan gönderin.','Miraç Kandiliniz mübarek olsun','Berat Kandiliniz mübarek olsun'),
('dini','bayram-tebrigi','Dinî bayram','Ramazan ve Kurban Bayramı tebrik videosu','Ramazan veya Kurban Bayramı tebriğiniz, sevdiğinizin adıyla, elle yazılır gibi altın harflerle videoya dönüşsün.','Ramazan Bayramınız mübarek olsun','Ramazan Bayramınız mübarek olsun'),
('milli','milli-bayram','Millî bayram','23 Nisan, 19 Mayıs, 30 Ağustos ve 29 Ekim kutlaması','Millî bayramlar için altın kalemle yazılan kutlama videosu. Günü seçin, adı ekleyin, gönderin.','Cumhuriyet Bayramınız kutlu olsun','Cumhuriyet Bayramınız kutlu olsun'),
('dogum','dogum-gunu','Doğum günü','İsme özel doğum günü videosu','Adını yazın; kalem doğum günü dileğinizi altın harflerle, gözünüzün önünde yazsın.','Doğum Gününüz kutlu olsun','Doğum Günün kutlu olsun'),
('sunnet','sunnet','Sünnet','Sünnet tebriği: Maşallah yazılı video','Küçük beyin adıyla Maşallah yazılan, WhatsApp’tan gönderilen sünnet tebriği.','Maşallah Sünnetiniz hayırlı olsun','Maşallah, Sünnetin hayırlı olsun'),
('dugun','dugun','Düğün','Düğün ve nişan tebriği, çiftin adıyla','Gelin ve damadın adını yazın; kalem “Bir ömür boyu mutluluklar” dileğinizi altınla yazsın.','Bir Ömür boyu mutluluklar','Ayşe ve Ali, Bir Ömür boyu mutluluklar'),
('ozel','kendi-yazin','Kendi yazın','Kendi sözünüzü altın kalemle yazdırın','Üç satırlık kısa sözünüzü yazın; kamış kalem onu altın mürekkeple videoya yazsın.','Teşekkürler güzel dilekleriniz için','Teşekkürler güzel dilekleriniz için'),
('hat','hat-sanati','Hat sanatı','Hat sanatıyla kandil ve bayram tebriği','Günün adı talik hatla, altında Türkçesi. Kandil, Cuma ve bayramlar için.','Kadir Geceniz mübarek olsun','Hat ile Kadir, altında Kadir Geceniz mübarek olsun')]
LALE='<svg viewBox="-36 -84 92 186" aria-hidden="true"><g fill="none" stroke="#f0c664" stroke-width="8" stroke-linecap="round"><path d="M0 36C-44 32-46-14-28-48M0 36C44 32 46-14 28-48M0-58C-24-28-18 6 0 20M0-58C24-28 18 6 0 20M0 36C0 58 5 74-4 96M0 82C18 76 36 62 42 38"/></g><path d="M0-84l8 8-8 8-8-8z" fill="#f0c664"/></svg>'
def head(t,d,path,img,alt,up):
    return f'''<!DOCTYPE html>
<html lang="tr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t}</title>
<meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#081531">
<meta name="description" content="{d}">
<link rel="canonical" href="{SITE}{path}">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Tebrik Davet">
<meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{SITE}{path}">
<meta property="og:image" content="{SITE}{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="{up}manifest.webmanifest"><link rel="icon" href="{up}resim/ikon-192.png"><link rel="apple-touch-icon" href="{up}resim/ikon-180.png">
<link rel="stylesheet" href="{up}vendor/fonts.css"><link rel="stylesheet" href="{up}yazi/sayfa.css?v={VER}">
'''
def header(up,cur):
    a=''.join(f'<a href="{up}{p[1]}/"'+(' aria-current="page"' if p[0]==cur else '')+f'>{p[2]}</a>' for p in P)
    return f'<canvas id="sky" aria-hidden="true"></canvas>\n<header><a class="brand" href="{up or "./"}">{LALE}Tebrik Davet</a><nav aria-label="Tebrikler">{a}<a href="{up}kandil/">3B kart</a></nav></header>\n'
def seg(n,o,cls='seg'):
    return f'<div class="{cls}">'+''.join(f'<label><input type="radio" name="{n}" value="{v}"{" checked" if i==0 else ""}><span>{t}</span></label>' for i,(v,t) in enumerate(o))+'</div>'
def tool(k,slug,menu,t,d,h,alt):
    q={'kandil':'Hangi gün?','hat':'Hangi gün?','dini':'Hangi bayram?','milli':'Hangi bayram?'}.get(k,'Hangi yazı?')
    post='mirac-video/afis.jpg' if k=='kandil' else f'resim/{slug}.jpg'
    palt='Miraç Kandiliniz mübarek olsun' if k=='kandil' else alt
    yaz='      <fieldset id="yazl"><legend>Yazı</legend>'+seg('yaz',[('turkce','Türkçe'),('hat','Hat sanatı')])+'</fieldset>\n' if k in('kandil','dini') else ''
    oz='      <div id="ozl"><label><b>Büyük yazı</b><input id="o1" maxlength="14" value="Teşekkürler" autocomplete="off"></label><label><b>İkinci satır</b><input id="o2" maxlength="20" value="güzel" autocomplete="off"></label><label><b>Son satır</b><input id="o3" maxlength="20" value="dilekleriniz için" autocomplete="off"></label></div>\n' if k=='ozel' else ''
    return head(t,d,slug+'/',f'resim/{slug}-link.jpg',f'Çini bordürlü kâğıtlarda altın yazı: {alt}','../')+f'''</head><body data-kat="{k}">
{header('../',k)}<main>
  <div id="frame">
    <img src="../{post}" width="720" height="1280" alt="Çini bordürlü kâğıtta altın yazıyla: {palt}">
    <video id="v" playsinline muted loop hidden aria-label="Kamış kalem tutan bir el altın mürekkeple tebriğinizi yazıyor"></video>
    <canvas id="cv" width="540" height="960" role="img" hidden></canvas>
    <div id="wait" role="status" hidden>Kalem hazırlanıyor…</div>
    <button id="snd" hidden>Sesi aç</button>
  </div>
  <div class="side">
    <h1 id="h">{h}</h1>
    <div class="pick">
{yaz}      <label id="gunl"{' hidden' if k=='ozel' else ''}><b>{q}</b><select id="gun"></select></label>
{oz}      <label><b>Kime <i>(isteğe bağlı)</i></b><input id="ad" maxlength="18" placeholder="{'Ayşe ve Ali' if k=='dugun' else 'Ayşe Teyze' if k!='sunnet' else 'Mehmet'}" autocomplete="off" autocapitalize="words" enterkeyhint="done"></label>
      <fieldset id="hitl"><legend>Hitap</legend>{seg('hit',[('siz','Siz'),('sen','Sen')])}</fieldset>
      <fieldset><legend>Kâğıt</legend>{seg('pap',[('lacivert','Lacivert'),('bordo','Bordo'),('zumrut','Zümrüt')],'seg clr')}</fieldset>
      <fieldset><legend>Müzik</legend>{seg('muz',[('ney','Ney'),('yok','Müziksiz')])}</fieldset>
    </div>
    <button class="btn pri" id="go"><span id="bar"></span><span id="lab">Videoyu hazırla</span></button>
    <p id="st" role="status"></p>
    <a class="btn" id="save" hidden>Videoyu indir</a>
  </div>
</main>
<script src="../yazi/gunler.js?v={VER}"></script><script src="../yazi/sayfa.js?v={VER}"></script><script src="../yazi/gok.js?v={VER}"></script>
</body></html>
'''
def home():
    t='Tebrik Davet: altın kalemle yazılan tebrik videoları';d='Kandil, bayram, doğum günü, sünnet ve düğün için tebriğinizi bir el altın mürekkeple yazsın. Videoyu WhatsApp’tan gönderin.'
    tiles=''.join(f'\n    <a href="{p[1]}/"><div><img src="resim/{p[1]}.jpg" width="540" height="960" loading="lazy" alt="Altın yazıyla: {p[6]}"></div>{p[2]}</a>' for p in P)
    return head(t,d,'','mirac-video/onizleme.jpg','Lacivert kâğıt üzerine altın mürekkeple yazılmış Miraç yazısı','')+f'''</head><body>
{header('','')}<div id="hero">
  <div><h1>Tebriğinizi altın kalem yazsın</h1><p>Günü ve ismi seçin. Bir el, tebriğinizi altın mürekkeple yazsın; videoyu WhatsApp’tan gönderin.</p><a class="btn pri" id="now" href="kandil-tebrigi/">Tebrik hazırla</a></div>
  <a class="film" id="film" href="kandil-tebrigi/"><img src="mirac-video/afis.jpg" width="720" height="1280" alt="Çini bordürlü lacivert kâğıtta altın yazıyla: Miraç Kandiliniz mübarek olsun"><canvas id="cv" width="540" height="960" role="img"></canvas></a>
</div>
<section><h2>Altın kalem</h2><p>Karşı tarafa video olarak gider; açmak için bir yere dokunması gerekmez.</p>
  <div class="tiles">{tiles}
  </div></section>
<section><h2>3B kart</h2><div class="wide"><a href="kandil/"><img src="kandil/cuma/onizleme.jpg" width="1200" height="630" loading="lazy" alt="Minareleri arasında ışıklı Mübarek Olsun mahyası olan üç boyutlu Cuma kartı"></a><div><p>Açılınca cami ayağa kalkar, mahya ve kandiller yanar. Cuma ve beş kandil için.</p><a class="btn" href="kandil/">3B kart hazırla</a></div></div></section>
<script src="yazi/gunler.js?v={VER}"></script><script src="yazi/ana.js?v={VER}"></script><script src="yazi/gok.js?v={VER}"></script>
</body></html>
'''
for p in P:
    os.makedirs(os.path.join(ROOT,p[1]),exist_ok=True);open(os.path.join(ROOT,p[1],'index.html'),'w').write(tool(*p))
open(os.path.join(ROOT,'index.html'),'w').write(home());print('home +',len(P))
