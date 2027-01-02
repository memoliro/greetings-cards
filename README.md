# greetings-cards (test)

Interactive 3D pop-up greeting cards. First card: Turkish Kandil card with a mahya lit between the minarets.

- Pages are written by `python3 _src/build.py`. The home page and every occasion page (`kandil-tebrigi/`, `cuma-tebrigi/`, `bayram-tebrigi/`, `milli-bayram/`, `dogum-gunu/`, `sunnet/`, `dugun/`, `davetiye/`, `kendi-yazin/`, `hat-sanati/`) are the same one-screen tool with another occasion chosen. Edit the generator, not the pages.
- The tool: `yazi/sayfa.js`, `yazi/sayfa.css`, `yazi/gunler.js` (occasions, wording, dates; `CAL` is for 2027 and needs updating each year; `d3:1` marks an occasion whose 3D scene exists), `yazi/gok.js` (gold dust). Tabs: Kalem, 3B, Hat. Addresses end in `#kadir`, `#kadir-hat` or `#kadir-3b`.
- `kart/bayram.js` serves both `/kart/ramazan/` (sugar bowl) and `/kart/kurban/` (ram). Ready words are `SON` (pen endings) and `SOZ` (3D notes, siz and sen) in `gunler.js`. Look pictures are `resim/gor-*.jpg`; on phones a swipe goes to the next look (`turn`).
- Invitations (`CAT.davet`, `inv:1`): names, date, time, place and address. The pen prints the details under the writing (`layInv`), the 3D card shows them on its floor, in the film and in the packed link (ninth value), with a directions button. `kart/davet/` is the wedding one and `kart/davet-nisan/` the engagement one, so each has its own WhatsApp picture.
- `kart/sunnet.js`: curtained throne with the prince costume (`masallah`, `sunnet`, and `dsunnet` for the invitation in `kart/davet-sunnet/`). An occasion item can override its category's `pals`, `gor`, `orn`, `ph`.
- `kart/milli.js`: national days, one folder each (`kart/23-nisan/`, `19-mayis/`, `30-agustos/`, `29-ekim/`) so each link has its own picture. The flag follows the legal proportions; never print on it. `k.melt()` in `kart/motor.js` joins still parts to keep drawing light.
- `kart/hediye.js`: gift box for own words (`CAT.ozel`; `oz` holds the suggested words, the topper follows the key). The words travel as the tenth value of a packed link.
- `_src/site_ek.py`: text under each tool (`ALT`), the shared JSM footer, company pages and the blog builder; articles live in `_src/yazilar.py`, message pictures in `resim/mesaj/`. Keyword pool and ledger: `_src/seo/anahtar-kelimeler.md` (log every spend). `sitemap.xml` and `robots.txt` are generated. Cards people receive stay `noindex`.
- `olcum.js`: Google Analytics, only after a yes in the notice (`jsm-consent`, as on the other JSM sites). It only ever gives Google the address without the part after #, because card links carry names there. Keep it that way; the help text promises it.
- `kart/dugun.js`: wedding and engagement (`omur`, `dugun`, `nisan`; for `nisan` scissors cut the ribbon first).
- Layout: under 960 px the picture fills the screen and `#pk` (what) and `#so` (how) open one folding sheet; `sayfa.js` moves the same controls between the sheet and their desktop places (`PANE`). From 960 px the stage is wide: the pen shows the sheet on a desk (`wide` in the shader), but films are always upright 9:16.
- The 3B tab shows `kandil/?g` in a frame and drives it through `window.Kart`. `kandil/` on its own only opens received cards.
- `kart/` is the newer 3D card: `motor.js` is the shell (paper, camera, confetti, link, film), and each occasion is one scene file that only describes what stands on the paper (`dogum.js`: piped heart cake, foil balloons with the age, candles). A new scene needs its file, a line in `K3` in `_src/build.py`, and `d3`, `kart` and `pals` in `gunler.js`. Card links look like `/kart/dogum/#Ayse.2/Mehmet/30/sen/gece`. `kandil/` keeps its own older code so sent links stay safe.
- `resim/` holds the tile pictures, WhatsApp previews (`-link.jpg`) and the icons; `manifest.webmanifest` lets phones add the site to the home screen.
- `yazi/` holds the writing engine: `motor.js`, letter paths `harf.json` (traced from Parisienne, OFL), the hand `el.bin` (from webxr-input-profiles, MIT) and the music `muzik.aac` (28.4 s) and `muzik-isim.aac` (32.9 s, for films with a name), cut from "Arabic Sufi Ney Background" by MOHAMMEDALJABBAN on Pixabay (https://pixabay.com/music/arabic-arabic-sufi-ney-background-586137/, Pixabay Content License). `hat.json` holds eight words in talik (Miraç, Berat, Kadir, Mevlid, Regaip, Cuma, Ramazan, Kurban), outlines and pen order from Noto Nastaliq Urdu (OFL). The occasions and their wording are the `CAT` table in `gunler.js`; millî bayram, birthday, sünnet, wedding and own-text films have no music by default. Raise `VER` in `_src/build.py` and run it whenever a file here changes.
- `mirac-video/` holds the video, its poster and the WhatsApp preview picture.
- `kandil/` is the card maker and the card itself.
- `kandil/<night>/` is a small page per night that gives WhatsApp its preview picture, then opens the card.
- `vendor/` holds three.js and the fonts, so nothing loads from other sites.

## Two ways to send
1. **Video (main):** a 12 second MP4 of the card opening, recorded on the sender's device and shared through the phone's share menu. Nothing to tap for the receiver. If the browser cannot record MP4, it makes a picture instead.
2. **Link:** opens the playable card.

## How links work
The names, note, night and colour are written into the link after the `#`. Browsers do not send that part to any server, so no card is stored anywhere. Anyone who has the link can read the card, and a sent card cannot be deleted.

With the ready-made note the link is readable: `/cuma/#Yasemin/Sehmus` (then `/sen`, `/lale` or `/gul` if chosen; `Ayse_Teyze.2` marks the Turkish letter at place 2). A note written by hand uses the longer coded form. Old `/kandil/<night>/` links keep working.

## Not in the test
No photos, no ads, no visitor counting. Pages are marked `noindex`.

## Hosting
Cloudflare Pages, connected to this repo: no build command, output folder `/`, custom domain `tebrikdavet.com`.

## Moving to another address
Preview pictures need a full address. Replace `https://tebrikdavet.com/` in `kandil/*/index.html`.
