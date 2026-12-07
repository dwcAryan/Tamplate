# Ayodhya Deepotsav Wedding Invitation — Tanya & Vikram

A mobile-only (`390px` design, centered with `max-width: 430px` on larger screens) wedding invitation website rebuilt in plain HTML, CSS, and Vanilla JS, matching the Deepotsav theme (`https://saath.studio/invites/ayodhya`).

## Running Locally

No build step or package installation is required—just serve the root directory over HTTP (required for ES modules and local video/audio playback):

```bash
# Using Python 3
python -m http.server 4173

# Or using Node.js
npx serve -l 4173
```

Then open `http://localhost:4173/` in a mobile viewport (`390×844`).

## Project Structure

```text
├── index.html              # Semantic HTML for the gate, hero, 12 invitation sections, footer & controls
├── css/
│   ├── theme.css           # Palette variables, Google Fonts, mobile-only 430px column
│   ├── opening.css         # Opening gate, keepsake hero, canvas fireworks/glints, scroll cue
│   ├── sections.css        # Scratch cards, arch card, timeline, map, dress, song, RSVP, controls
│   └── deepotsav.css       # Curved 13-diya row & flicker/glow animations
├── js/
│   ├── data.js             # Wedding copy (EN/HI), events, venue, song, opening coordinates
│   ├── opening.js          # Gate tap-to-light video, canvas fireworks/glints, hero transition
│   ├── interactions.js     # Scratch cards, .ics calendar, countdown, diyas, map, Spotify, RSVP, audio, EN/HI
│   └── main.js             # Scroll reveal IntersectionObserver & initialization
└── public/
    └── assets/             # All 21 local images, opening-v2.mp4, theme.mp3, and SVGs
```

## Final Verification Checklist

### Matches Original
- **Mobile-only layout:** `390px` design width, centered `max-width: 430px` column on wider screens with deep indigo night backdrop.
- **Opening gate & hero:** `opening-v2-first.webp` / `closed.webp` mirrored backdrop, tap-to-light `opening-v2.mp4` (`muted`, `playsinline`, `poster`), canvas fireworks & glints, seamless transition to `opening-v2-last.webp` hero.
- **Typography & palette:** `Allura`, `Pinyon Script`, `Cormorant Garamond`, `Tiro Devanagari Hindi`, `Cinzel`; deep indigo `#141A3D` / `#0A0F26`, ink `#F4EBD9`, gold foil gradients `#E2BC72` / `#ECD3A3`.
- **All 15 sections in exact scroll order:** Gate, Hero, Scroll Cue, The Date (3 interactive `<canvas>` scratch-off foil cards + `.ics` calendar), Formal Invitation (arch SVG + Ram Darbar + `॥ जय सियाराम ॥` + TV seal), Our Story, Us So Far (6 horizontal-swipe arch photos), The Celebrations (Mehendi, Sangeet, Wedding), Countdown + 13-diya Deepotsav arc, Location (`venue.webp` + lazy map + Google Maps CTA), Getting There & Stay, Dress Code (with color swatches), Our Families, Our Song (Spotify card for *Kasoor*), RSVP (name + steppers + WhatsApp message builder), Sign-off Footer, and floating EN/HI + music controls.
- **Console & assets:** 0 console errors, 0 failed network requests, all 34 `<img>` elements loaded cleanly.

### Slight Differences
- **RSVP confirmation dialog:** Submitting the RSVP form validates the guest name and opens `wa.me` directly with the formatted message rather than showing an intermediate `<dialog>` preview modal.
- **Map embed:** Uses standard Google Maps embed (`maps.google.com/maps?q=Ram+ki+Paidi+Ayodhya&output=embed`) on clicking `"Show the map"`.
- **Fireworks & glints:** Procedural `<canvas>` fireworks and `.ks-glint` bursts tuned to the same sky/ghat zones rather than the original obfuscated burst choreography.

### Missing Assets
- **None.** All 21 assets (17 from `./assets-downloaded` + 4 downloaded: `opening-v2.mp4`, `theme.mp3`, `paper.webp`, `closed.webp`) are present locally in `public/assets/`.
