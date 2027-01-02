"""What surrounds the tool: text under it, the shared JSM footer, company pages and the blog. Called by build.py."""
import os,re,json,html
from yazilar import Y
SITE='https://tebrikdavet.com/';GUN='2 Ocak 2027';ISO='2027-01-02'
e=html.escape
def img(y,up):
    """article picture: a 3D card preview, or a page of gold writing"""
    i=y['img']
    if i.startswith('r:'):return (f"{up}resim/mesaj/{i[2:]}.jpg",1200,630)
    return (f"{up}kart/{i[2:]}/onizleme.jpg",1200,630) if i.startswith('3:') else (f"{up}resim/mesaj/{i}-1.jpg",720,1280)
# ---- text under each tool page: heading, paragraphs, questions, articles ----
ALT={
'':('Tebrik kartı hazırlamanın kolay yolu',['Tebrik Davet, sevdiğiniz kişinin adıyla kısa bir video ya da üç boyutlu bir kart hazırlar. <b>Kalem</b>’de bir el, altın mürekkeple adı ve tebriği yazar; isterseniz yazı kumsalda kuma, taze kara ya da buğulu cama parmakla çizilir. <b>3B</b>’de kart açılır: mahya yanar, mumlar üflenir, yüzükler birleşir, bayrak dalgalanır.','Telefonda video doğrudan WhatsApp’a geçer; bilgisayarda indirip WhatsApp Web’de sohbete eklersiniz. İki durumda da karşı tarafın bir linke dokunması gerekmez. Video dikey olduğu için Instagram hikâyesine, TikTok’a, Facebook’a ve X’e de uygundur. Kandil, Cuma, bayram, doğum günü, sünnet, düğün ve davetiye için hazır sözler de var.'],
  [('Tebrik kartı hazırlamak ücretli mi?','Hayır, ücretsizdir ve üyelik istemez.'),('Uygulama indirmem gerekir mi?','Gerekmez, telefonunuzun tarayıcısında çalışır.'),('Yazdığım isimler nereye gidiyor?','Hiçbir yere. Video kendi cihazınızda hazırlanır.')],['mirac-kandili-mesajlari','dogum-gunu-mesajlari','dijital-davetiye-nasil-yapilir','whatsapp-durumu-instagram-hikayesi-video']),
'kandil-tebrigi':('Kandil mesajınızı videoya dönüştürün',['Her kandilde aynı resimli mesaj dolaşıyor. Burada Miraç, Berat, Kadir, Mevlid veya Regaip’i seçip bir isim yazıyorsunuz; kamış kalem o ismi altınla yazıyor, arkada ney çalıyor.','Dilerseniz 3B kartı seçin: caminin minareleri arasında mahya yanar, kandillere dokundukça ışıklar çoğalır.'],
  [('Kandil mesajı ne zaman gönderilir?','Kandil günü öğleden sonra ve akşam en uygunudur. Aracımız yaklaşan kandili kendiliğinden açar.'),('Kandil videosunu WhatsApp durumuna koyabilir miyim?','Evet, video telefon ekranına göre diktir.')],['mirac-kandili-mesajlari','berat-kandili-mesajlari','kadir-gecesi-mesajlari','kandil-ne-zaman-2027']),
'cuma-tebrigi':('İsme özel Hayırlı Cumalar videosu',['Cuma videosu yapmak için bir isim yazmanız yeterli. Kalem “Cumanız mübarek olsun” sözünü o isimle başlatır; isterseniz hat yazısını ya da mahyası yanan 3B kartı seçebilirsiniz.'],
  [('Her hafta farklı bir video yapabilir miyim?','Evet. Kâğıt rengi, yazı, hat ve 3B kart seçenekleriyle her Cuma değiştirebilirsiniz.')],['cuma-mesajlari','kandil-ne-zaman-2027']),
'bayram-tebrigi':('Ramazan ve Kurban Bayramı kartı oluşturun',['Ramazan Bayramı kartında çini şekerlik açılır ve şekerler uçuşur, Kurban Bayramı kartında kurdeleli bir koç sizi karşılar. Kalem seçeneğinde ise bayram tebriğiniz isimle birlikte altın yazıya dönüşür.','Büyüklere, aileye, uzaktakilere ve iş arkadaşlarına göre hazır sözler aracın içinde.'],
  [('Bayram kartına kendi notumu yazabilir miyim?','Evet, 3B kartta kısa bir not ve adınızı ekleyebilirsiniz.'),('2027 bayramları ne zaman?','Ramazan Bayramı 9-11 Mart, Kurban Bayramı 16-19 Mayıs.')],['ramazan-bayrami-mesajlari','kurban-bayrami-mesajlari','kandil-ne-zaman-2027']),
'milli-bayram':('Millî bayramlar için kutlama kartları',['23 Nisan kartında el ele çocuklar ve uçurtmalar, 19 Mayıs’ta Bandırma Vapuru, 30 Ağustos’ta gösteri uçakları, 29 Ekim’de havai fişekler var. Dördünde de dalgalanan bayrak ortada durur.','Okul grupları, iş arkadaşları ve aile için kısa bir not ekleyip video olarak gönderebilirsiniz.'],
  [('23 Nisan tebrik kartına çocuğun adını yazabilir miyim?','Evet, yazdığınız isim kartın önündeki levhada görünür.')],['23-nisan-mesajlari','kandil-ne-zaman-2027']),
'dogum-gunu':('Online doğum günü kartı nasıl hazırlanır?',['İsmi ve isterseniz yaşı yazın. 3B kartta krema süslü bir pasta açılır, balonlar yaşın rakamını alır, mumlar üflenince konfeti yağar. Kalem seçeneğinde isim altın yazıyla yazılır.','Kartı video olarak gönderebilir ya da linkini paylaşabilirsiniz; linkte mumları karşı taraf kendisi üfler.'],
  [('Doğum günü videosu hazırlamak için program gerekir mi?','Hayır, tarayıcıda hazırlanır ve ücretsizdir.')],['dogum-gunu-mesajlari','yeni-dogan-bebek-tebrik-mesajlari']),
'sunnet':('Sünnet olan çocuğa ne denir?',['“Maşallah, geçmiş olsun”, “Allah analı babalı büyütsün” en çok söylenen sözlerdir. 3B sünnet kartında perdeler açılır; tahtın üstünde pelerinli, tüylü kavuklu şehzade kıyafeti görünür ve davul çalar.','Aileye yazıyorsanız <b>Siz</b>, çocuğun kendisine yazıyorsanız <b>Sen</b> seçeneğini kullanın.'],
  [('Sünnet düğünü davetiyesi de yapılıyor mu?','Evet, Davetiye bölümünde tarih, saat ve yeriyle hazırlayabilirsiniz.')],['sunnet-davetiye-sozleri']),
'dugun':('Düğün ve nişan tebriği, çiftin adıyla',['“Bir ömür boyu mutluluklar”, “Düğününüz mübarek olsun” ya da “Nişanınız hayırlı olsun”: sözü seçin, çiftin adını yazın. 3B kartta yüzükler birleşir, güvercinler havalanır; nişanda önce kurdele kesilir.'],
  [('Düğüne gidemiyorum, kart gönderebilir miyim?','Elbette. Hazır sözlerdeki “Uzaktan” mesajı tam bunun için.')],['dugun-tebrik-mesajlari','davetiye-sozleri']),
'davetiye':('Düğün, nişan ve sünnet için online davetiye',['İsimleri, tarihi, saati ve yeri yazın; gün adı kendiliğinden eklenir. Davetiyeniz altın kalemle yazılan bir videoya ya da güllü kemeri, sünnet tahtı olan hareketli bir 3B davetiyeye dönüşür.','Video davetiye WhatsApp’ta doğrudan izlenir. Link olarak gönderirseniz misafir “Yol tarifi” düğmesiyle salonu haritada açabilir.'],
  [('Ücretsiz davetiye hazırlama gerçekten ücretsiz mi?','Evet. Üyelik ve ödeme istemez; kalem videosunun altında küçük bir tebrikdavet.com yazısı bulunur.'),('LCV alabiliyor muyum?','Şimdilik hayır. Misafirler WhatsApp’tan cevap yazabilir.')],['davetiye-sozleri','sunnet-davetiye-sozleri','dijital-davetiye-nasil-yapilir']),
'taziye-mesaji':('Kendi sözünüzle sade bir taziye resmi',['“Başınız sağ olsun”, “Allah rahmet eylesin” ya da “Nur içinde yatsın” sözlerinden birini seçin. Altına hazır mesajlardan birini ya da kendi cümlenizi, isterseniz adınızı, ailenizin ya da kurumunuzun adını ekleyin. İsterseniz en üstte “İnna lillahi ve inna ileyhi raciun” ayeti Arapça hat ve kısa anlamıyla yer alır. Resim sessiz ve süssüzdür; üzerinde site adı yazmaz.','Taziyelere topluca teşekkür etmek isteyen aileler için de bir seçenek var.'],
  [('Taziye resmine kurum adı yazılır mı?','Evet. Gönderen alanına kurumunuzun ya da görevinizin adını yazabilirsiniz.'),('Resim yerine video gönderebilir miyim?','Evet, “Nasıl gönderilsin?” bölümünden Video’yu seçin. Video da sessizdir.'),('Ne yazacağımı bilemiyorum, ne önerirsiniz?','Kısa ve içten bir cümle yeter: “Acınızı yürekten paylaşıyorum.” Diğer örnekler aşağıdaki yazıda.')],['taziye-mesajlari']),
'kendi-yazin':('Teşekkür, yeni bebek, mezuniyet ve geçmiş olsun kartı',['“Ne için?” listesinden konuyu seçin; hazır sözü olduğu gibi bırakın ya da değiştirin. 3B’de bir hediye kutusu açılır, içinden çiçekler, balonlar ve konuya uygun bir sürpriz çıkar: bebek arabası, mezuniyet kepi, ince belli çay, küçük bir ev ya da iş çantası.'],
  [('Kendi yazımı kaç satır yazabilirim?','Üç kısa satır. 3B kartta ayrıca uzunca bir not da ekleyebilirsiniz.')],['yeni-dogan-bebek-tebrik-mesajlari','gecmis-olsun-mesajlari']),
'hat-sanati':('Hat yazısıyla kandil ve Cuma tebriği',['Bu bölümde kamış kalem, günün adını talik üslubunda yazar; altına Türkçe tebrik ve sevdiğinizin adı gelir. Altın mürekkep ve çini bordür, geleneksel levhalardan esinlenir.'],
  [('Hat ile kendi adımı yazdırabilir miyim?','Henüz değil. Şimdilik kandil, Cuma ve bayram adları hazır; isimler Türkçe harflerle yazılır.')],['kandil-ne-zaman-2027','cuma-mesajlari']),
}
JSM=[('https://jsm-tools.com/','Dosya yüklemeden çalışan araçlar'),('https://jsm-image.com/tr/','JSM Image'),('https://jsm-video.com/','JSM Video'),('https://jsm-loudness.com/','JSM Loudness'),('https://lyricprep.com/','LyricPrep'),('https://jsm-radio.com/','JSM Radio'),('https://jsm-enhance.com/','JSM Enhance (ücretli, hesap gerekmez)'),('https://jsm-staircase.com/tr/','JSM Staircase'),('https://jsm-metalworks.com/','JSM Metalworks'),('https://jsm-market.com/','JSM Market'),('https://jsm-options.com/','JSM Options')]
def footer(P,up):
    li=lambda a:''.join(f'<li><a href="{h}"{x}>{t}</a></li>' for h,t,x in a);ext=' target="_blank" rel="noopener"'
    return f'''<footer class="foot"><div class="fg">
<div><p class="fb">Tebrik Davet</p><p>Altın kalemle yazılan videolar ve açılan 3B kartlar. Ücretsiz, üyelik istemez.</p><p class="fc">© 2027 tebrikdavet.com, bir JSM sitesi</p>
<h2>Bizi destekleyin</h2><p class="fs"><a class="bmc" href="https://www.buymeacoffee.com/memoliro"{ext}>Buy Me a Coffee</a><a class="kofi" href="https://ko-fi.com/jsmtools"{ext}>Ko-fi (bizi destekleyin)</a></p></div>
<nav aria-label="Tebrikler"><h2>Tebrikler</h2><ul>{li([(up+p[1]+'/',p[2],'') for p in P])}</ul></nav>
<nav aria-label="Blog"><h2>Blog</h2><ul>{li([(up+'blog/'+y['slug']+'/',y['key'][0].replace('i','İ').upper()+y['key'][1:],'') for y in Y[:9]]+[(up+'blog/','Tüm yazılar','')])}</ul></nav>
<nav aria-label="JSM’den daha fazlası"><h2>JSM’den daha fazlası</h2><ul>{li([(h,t,ext) for h,t in JSM])}</ul></nav>
<nav aria-label="Şirket"><h2>Şirket</h2><ul>{li([(up+'hakkimizda/','Hakkımızda',''),('https://jsm-tools.com/contact','İletişim',ext),(up+'gizlilik/','Gizlilik',''),(up+'kullanim-kosullari/','Kullanım koşulları',''),(up+'gizlilik/','Çerez tercihleri',' data-cerez')])}</ul></nav>
</div></footer>'''
def faq(f):return ''.join(f'<h3>{e(q)}</h3><p>{e(a)}</p>' for q,a in f)
def ld(*o):return ''.join('<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org',**x},ensure_ascii=False).replace('</','<\\/')+'</script>\n' for x in o)
def faqld(f):return {'@type':'FAQPage','mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in f]}
def cards(sl,up):
    o=''
    for y in Y:
        if y['slug'] in sl:
            s,w,h=img(y,up);o+=f'<a class="yk" href="{up}blog/{y["slug"]}/"><img src="{s}" width="{w}" height="{h}" loading="lazy"{" style=object-position:50%" if y.get("quiet") else ""} alt="{e(y["t"].split(":")[0])}{"" if y.get("quiet") else " için örnek tebrik"}"><span><small>{y["kat"]}</small><b>{e(y["t"])}</b></span></a>'
    return f'<div class="yks">{o}</div>'
def alt(slug,P,up):
    h,ps,f,rel=ALT[slug];return f'<section class="alt"><div class="ic"><h2>{h}</h2>{"".join(f"<p>{p}</p>" for p in ps)}{faq(f)}<h2>Hazır sözler ve rehberler</h2>{cards(rel,up)}</div></section>\n'+footer(P,up)
def shell(head,P,up,t,d,path,im,ialt,body,ldj='',VER=0,LALE=''):
    return head(t,d,path,im,ialt,up).replace('<meta property="og:type" content="website">','<meta property="og:type" content="article">' if path.startswith('blog/') and path!='blog/' else '<meta property="og:type" content="website">')+f'''{ldj}</head><body class="yazi">
<canvas id="sky" aria-hidden="true"></canvas>
<header><a class="brand" href="{up}">{LALE}Tebrik Davet</a><nav class="ust" aria-label="Ana menü"><a href="{up}">Tebrik hazırla</a><a href="{up}davetiye/">Davetiye</a><a href="{up}blog/">Blog</a></nav></header>
<main>{body}</main>
{footer(P,up)}
<script src="{up}yazi/kopya.js?v={VER}"></script><script src="{up}yazi/gok.js?v={VER}"></script>
</body></html>
'''
def okuma(y):return max(2,round(sum(len((h+i+' '.join(m)).split()) for h,i,m in y['s'])/130)+1)
def sirket(ROOT,mk):
    S=[('hakkimizda','Hakkımızda: Tebrik Davet nedir, kim yapıyor?','Tebrik Davet, kandilden düğüne özel günler için isimle hazırlanan video ve 3B kartlar sunan ücretsiz bir JSM sitesidir.','Hakkımızda','''<p class="lede">Tebrik Davet, özel günlerde aynı resmi iletmek yerine sevdiğiniz kişinin adıyla bir şey göndermek isteyenler için hazırlandı.</p>
<h2>Ne yapar?</h2><p>İki yolu var. <b>Kalem</b>, adı ve tebriği altın mürekkeple yazan bir elin videosunu hazırlar. <b>3B</b>, açılan ve dokununca canlanan bir kart sunar. İkisi de kandil, Cuma, bayramlar, doğum günü, sünnet, düğün ve davetiyeler için hazırdır. Kandil ve Cuma için ayrıca hat yazısı bulunur.</p>
<h2>Nasıl çalışır?</h2><p>Her şey telefonunuzun ya da bilgisayarınızın tarayıcısında olur. Video sizin cihazınızda hazırlanır, yazdığınız isimler bize gelmez. Üyelik ve ödeme yoktur.</p>
<h2>Kim yapıyor?</h2><p>Tebrik Davet, ücretsiz tarayıcı araçları hazırlayan JSM sitelerinden biridir. Diğerlerini <a href="https://jsm-tools.com/" target="_blank" rel="noopener">jsm-tools.com</a> adresinde görebilirsiniz. Öneri ve hatalar için <a href="https://jsm-tools.com/contact" target="_blank" rel="noopener">iletişim sayfasından</a> yazın.</p>'''),
    ('gizlilik','Gizlilik: yazdığınız isimler cihazınızda kalır','Tebrik Davet’te yazdığınız isimler ve notlar cihazınızda kalır. Hangi istatistikleri neden ve ne zaman topladığımızı sade bir dille anlatıyoruz.','Gizlilik','''<p class="lede">Kısaca: hesap yoktur, yazdığınız isimler ve notlar cihazınızda kalır, Google Analytics yalnızca siz kabul ederseniz çalışır.</p>
<h2>Cihazınızda kalanlar</h2><p>İsimler, notlar, davetiye bilgileri ve hazırlanan videolar tarayıcınızda işlenir; bize gönderilmez ve sunucumuzda saklanmaz. Tarayıcınızda yalnızca çerez tercihiniz ve “renk için kaydırın” ipucunu gördüğünüz bilgisi tutulur. Bir kart linkini açtığınızda ya da yanıtladığınızda gönderenin adı, sekmeyi kapatana kadar o sekmede kalabilir.</p>
<h2>Kart linkleri</h2><p>3B kartı link olarak gönderirseniz isimler, not ve davetiye bilgileri linkin içinde, # işaretinden sonra taşınır. Tarayıcılar bu bölümü siteye iletmez. Ancak linki alan herkes kartı okuyabilir; yalnızca istediğiniz kişilere gönderin.</p>
<h2>Google Analytics</h2><p>Çerez bildiriminde Tamam’a dokunursanız ziyaretleri saymak için Google Analytics yüklenir. Google kendi çerezlerini yerleştirir; yaklaşık konumunuzu, cihaz türünüzü ve açtığınız sayfaları alır. Yazdığınız isimleri ve notları almaz; adresin # sonrasını göndermiyoruz. Reklam özellikleri kapalıdır. Hayır derseniz yüklenmez. Seçiminizi sayfanın altındaki “Çerez tercihleri” ile değiştirebilirsiniz.</p>
<h2>Cloudflare</h2><p>Site Cloudflare üzerinden sunulur. Cloudflare’in çerez kullanmayan sayacı sayfa görüntülemelerini ve yüklenme hızını ölçer.</p>
<h2>Diğer siteler</h2><p>“Yol tarifi” düğmesi salon adını Google Haritalar’da açar. Destek ve JSM bağlantıları kendi gizlilik kuralları olan sitelere gider.</p>
<h2>İletişim</h2><p>Sorularınız için <a href="https://jsm-tools.com/contact" target="_blank" rel="noopener">iletişim sayfasından</a> yazabilirsiniz.</p>'''),
    ('kullanim-kosullari','Kullanım koşulları: videolar ve 3B kartlar','Tebrik Davet’i kullanırken geçerli kısa kurallar: kişisel ve iş kullanımı, içerik sorumluluğu ve davetiye bilgilerinin kontrolü.','Kullanım koşulları','''<p class="lede">Bu siteyi kullanarak aşağıdaki kısa koşulları kabul edersiniz.</p>
<h2>Neler yapabilirsiniz?</h2><p>Hazırladığınız videoları ve kartları ailenize, arkadaşlarınıza, müşterilerinize gönderebilir, WhatsApp durumunda ve sosyal medyada paylaşabilirsiniz. Siteyi kopyalamak ya da videoları hazır şablon olarak satmak için önce bize yazın.</p>
<h2>İçerik size aittir</h2><p>Yazdığınız isim ve notlardan siz sorumlusunuz. Başkasını taklit etmek, aldatmak ya da rahatsız etmek için kullanmayın.</p>
<h2>Davetiyeleri kontrol edin</h2><p>Göndermeden önce isim, tarih, saat ve yeri kontrol edin. Yanlış yazılan bilgilerden ya da bir cihazda videonun hazırlanamamasından doğan zarardan sorumlu değiliz.</p>
<h2>Hizmet</h2><p>Site olduğu gibi sunulur, zaman zaman değişebilir ya da kısa süre çalışmayabilir.</p>''')]
    for s,t,d,h,b in S:mk(s+'/',t,d,f'<article class="ic"><nav class="iz" aria-label="Sayfa yolu"><a href="../">Ana sayfa</a> › {h}</nav><h1>{h}</h1>{b}</article>','mirac-video/onizleme.jpg','Altın kalemle yazılan Miraç Kandili tebriği','',1)
    return [s[0]+'/' for s in S]
def blog(ROOT,mk):
    for y in Y:
        tl,tt=y['tool'];im,w,h=img(y,'../../');b='';ms=[]
        if 'table' in y:
            c,hd,rows,n=y['table'];b+=f'<h2>{c}</h2><div class="tb"><table><thead><tr>{"".join(f"<th scope=col>{x}</th>" for x in hd)}</tr></thead><tbody>{"".join("<tr>"+"".join(f"<td>{x}</td>" for x in r)+"</tr>" for r in rows)}</tbody></table></div><p>{n}</p>'
        for i,(q,intro,m) in enumerate(y['s']):
            b+=f'<h2 id="b{i+1}">{e(q)}</h2>'+(f'<p>{intro}</p>' if intro else '')+(f'<ul class="ms">{"".join(f"<li><span>{e(x)}</span><button>Kopyala</button></li>" for x in m)}</ul>' if m else '')
            if i==0 and not y.get('quiet'):
                b+=f'<p class="cta"><a class="dg" href="../../{tl}">{tt}</a><span>İsmi yazın, videosunu WhatsApp’tan gönderin. Ücretsiz.</span></p>'
        if y.get('quiet'):b+='<h2>Sade bir başsağlığı resmi</h2><p>Yazacak söz bulamadığınızda bu sade resmi de gönderebilirsiniz. Kendi mesajınızı ve adınızı eklemek isterseniz <a href="../../taziye-mesaji/">taziye resmi hazırlayın</a>.</p><div class="rs"><a href="../../resim/mesaj/taziye-1.jpg" download="bassagligi.jpg"><img src="../../resim/mesaj/taziye-1.jpg" width="720" height="1280" loading="lazy" alt="Koyu mavi zemin üzerine krem rengi yazıyla: Başınız sağ olsun"><span>Resmi indir</span></a></div>'
        elif not (':' in y['img']):
            n=y['key'].replace(' mesajları','').replace(' ne zaman 2027','');N={'mirac':'Miraç Kandili','berat':'Berat Kandili','kadir':'Kadir Gecesi','cuma':'Cuma','ramazan':'Ramazan Bayramı','kurban':'Kurban Bayramı','mevlid':'Mevlid Kandili'}[y['img']]
            b+=f'<h2>Resimli {N} mesajları</h2><p>Resme dokunup indirebilir, WhatsApp durumunuza koyabilirsiniz. İsimli ve hareketli olanı için <a href="../../{tl}">aracı açın</a>.</p><div class="rs">'+''.join(f'<a href="../../resim/mesaj/{y["img"]}-{j}.jpg" download="{y["img"]}-mesaji-{j}.jpg"><img src="../../resim/mesaj/{y["img"]}-{j}.jpg" width="720" height="1280" loading="lazy" alt="{N} tebriği, {c} kâğıt üzerine altın yazı"><span>Resmi indir</span></a>' for j,c in((1,'lacivert'),(2,'bordo'),(3,'zümrüt yeşili')))+'</div>'
        if 'sos' in y:
            n={'dogum-gunu-mesajlari':'doğum günü','23-nisan-mesajlari':'23 Nisan','cuma-mesajlari':'Cuma'}.get(y['slug'],y['t'].split(' Mesajları')[0])
            b+=f'<h2>Instagram, TikTok ve Facebook için {n} sözleri</h2><p>Hikâyenize, Reels ya da TikTok videonuzun açıklamasına, Facebook ve X gönderinize kopyalayabilirsiniz. Videoyu nasıl ekleyeceğinizi <a href="../whatsapp-durumu-instagram-hikayesi-video/">adım adım anlattık</a>.</p><ul class="ms">'+''.join(f'<li><span>{e(x)}</span><button>Kopyala</button></li>' for x in y['sos'])+'</ul>'
        b+='<h2>Sık sorulanlar</h2>'+faq(y['f'])
        rel=[x['slug'] for x in Y if x is not y and x['kat']==y['kat']];rel+=[x['slug'] for x in Y if x is not y and x['slug'] not in rel];
        fig='' if not (':' in y['img']) else f'<img class="kp" src="{im}" width="{w}" height="{h}" alt="{e(y["t"].split(":")[0])} için 3B kart örneği">'
        body=f'<article class="ic"><nav class="iz" aria-label="Sayfa yolu"><a href="../../">Ana sayfa</a> › <a href="../">Blog</a></nav><p class="mt">{y["kat"]}, {GUN}, {okuma(y)} dk okuma</p><h1>{e(y["t"])}</h1><p class="lede">{y["lede"]}</p>{fig}{b}{"" if y.get("quiet") else "<h2>Bunlar da işinize yarayabilir</h2>"+cards(rel[:3],"../../")}</article>'
        P=f'blog/{y["slug"]}/';ogi='resim/mesaj/taziye-link.jpg' if y.get('quiet') else im.replace('../../','') if ':' in y['img'] else 'mirac-video/onizleme.jpg' if y['img']=='mirac' else 'resim/cuma-tebrigi-link.jpg' if y['img']=='cuma' else 'resim/bayram-tebrigi-link.jpg' if y['img'] in('ramazan','kurban') else 'resim/kandil-tebrigi-link.jpg'
        if not os.path.exists(os.path.join(ROOT,ogi)):raise SystemExit('no picture '+ogi)
        L=ld({'@type':'BlogPosting','headline':y['t'],'description':y['d'],'datePublished':ISO,'dateModified':ISO,'inLanguage':'tr','image':SITE+ogi,'mainEntityOfPage':SITE+P,'author':{'@type':'Organization','name':'Tebrik Davet','url':SITE},'publisher':{'@type':'Organization','name':'Tebrik Davet','url':SITE}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Ana sayfa','item':SITE},{'@type':'ListItem','position':2,'name':'Blog','item':SITE+'blog/'},{'@type':'ListItem','position':3,'name':y['t']}]},faqld(y['f']))
        mk(P,y['t'],y['d'],body,ogi,y['t'].split(':')[0],L,2)
        if y.get('quiet'):
            f=os.path.join(ROOT,P,'index.html');h=open(f).read();h=h.replace('<canvas id="sky" aria-hidden="true"></canvas>\n','');h=re.sub(r'<script src="[^"]*gok\.js[^"]*"></script>','',h);open(f,'w').write(h)  # no gold dust here
    mk('blog/','Blog: kandil, bayram ve davetiye sözleri','Kandil, Cuma, bayram ve doğum günü için hazır mesajlar; düğün ve sünnet davetiye sözleri; taziye; 2027 dinî günler takvimi.',f'<div class="ic gn"><nav class="iz" aria-label="Sayfa yolu"><a href="../">Ana sayfa</a> › Blog</nav><h1>Hazır sözler ve rehberler</h1><p class="lede">Ne yazacağınızı bulamadığınızda: kopyalamaya hazır mesajlar, davetiye sözleri ve yılın özel günleri.</p>{cards([y["slug"] for y in Y],"../")}</div>','mirac-video/onizleme.jpg','Altın kalemle yazılan Miraç Kandili tebriği','',1)
    return ['blog/']+[f'blog/{y["slug"]}/' for y in Y]
