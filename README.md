# greetings-cards (test)

Interactive 3D pop-up greeting cards. First card: Turkish Kandil card with a mahya lit between the minarets.

- `index.html` is the front page: a hand writes the greeting in gold, live, for the chosen day (kandils, Cuma, bayrams), Siz/Sen and paper colour. The film is made on the visitor's device (WebCodecs, no upload). The standard Miraç film is ready-made in `mirac-video/`. `/#kadir`, `/#ramazan` and so on open a chosen day. The dates in `CAL` are for 2027 and need updating each year.
- `yazi/` holds the writing engine: `motor.js`, letter paths `harf.json` (traced from Parisienne, OFL), the hand `el.bin` (from webxr-input-profiles, MIT) and the music `muzik.aac` (28.4 s) and `muzik-isim.aac` (32.9 s, for films with a name), cut from "Arabic Sufi Ney Background" by MOHAMMEDALJABBAN on Pixabay (https://pixabay.com/music/arabic-arabic-sufi-ney-background-586137/, Pixabay Content License). `hat.json` holds eight words in talik (Miraç, Berat, Kadir, Mevlid, Regaip, Cuma, Ramazan, Kurban), outlines and pen order from Noto Nastaliq Urdu (OFL). The occasions and their wording are the `CAT` table in `index.html`; millî bayram, birthday, sünnet, wedding and own-text films have no music by default. Raise `VER` in `index.html` whenever a file here changes.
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
