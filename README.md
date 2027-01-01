# greetings-cards (test)

Interactive 3D pop-up greeting cards. First card: Turkish Kandil card with a mahya lit between the minarets.

- `index.html` is the front page: the ready-made Miraç video with a send button. From 6 January 2027 (Istanbul time) it forwards to `kandil/`.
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
