# greetings-cards (test)

Interactive 3D pop-up greeting cards. First card: Turkish Kandil card with a mahya lit between the minarets.

- `kandil/` is the card maker and the card itself.
- `kandil/<night>/` is a small page per night that gives WhatsApp its preview picture, then opens the card.
- `vendor/` holds three.js and the fonts, so nothing loads from other sites.

## How links work
The names, note, night and colour are written into the link after the `#`. Browsers do not send that part to any server, so no card is stored anywhere. Anyone who has the link can read the card, and a sent card cannot be deleted.

## Not in the test
No photos, no ads, no visitor counting. Pages are marked `noindex`.

## Moving to another address
Preview pictures need a full address. Replace `https://memoliro.github.io/greetings-cards/` in `kandil/*/index.html`.
