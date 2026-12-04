# Tanya & Vikram — Makhmal Wedding Invitation (PHP + JSON)

A mobile-only (`390px` design width, centered `max-width: 430px` on desktop) wedding invitation in PHP with zero database requirements — all RSVP submissions are stored directly in `data/rsvps.json` and displayed on `details.php`.

## Project Structure

```text
makhmal-invite/
├── index.php           # Main wedding invitation (gate, hero, 12 sections, RSVP form, controls)
├── submit-rsvp.php     # JSON API (GET list, POST create, POST delete) backed by data/rsvps.json
├── details.php         # Makhmal-themed RSVP guest list & totals page (reads data/rsvps.json)
├── data/
│   └── rsvps.json      # JSON store for all submitted RSVPs (auto-created if missing)
├── css/
│   ├── engine.css      # Core layout, typography, arch card, gallery, timeline, RSVP styles
│   ├── keepsake.css    # Velvet-mirror gate, hero framing, word wipe/shine, and glints
│   └── tokens.css      # Makhmal palette, fonts, foil gradients, and 430px column constraint
├── js/
│   ├── data.js         # Bilingual EN/HI copy and event metadata
│   ├── openings.js     # Tap-to-open video/mirror gate and hero glint effects
│   ├── scratch.js      # Canvas gold-foil scratch cards for revealing the date
│   └── main.js         # Scroll reveals, live countdown, .ics export, map/Spotify embeds, RSVP, audio, language toggle
└── public/assets/      # All local images, opening video, background audio, and SVG mark
```

## How to Run & Host

### Local (PHP 7.4+ / 8.x)
```bash
php -S localhost:8000
```
Then open:
- **Invitation:** `http://localhost:8000/index.php`
- **RSVP Details:** `http://localhost:8000/details.php`

### Shared Hosting / cPanel / XAMPP
Upload the entire `makhmal-invite/` folder to your web root (`public_html/` or `htdocs/`). Ensure `data/` and `data/rsvps.json` are writable by PHP (`chmod 755 data` and `chmod 644 data/rsvps.json`, or `775`/`664` depending on your host). No database or manual JSON file selection is required.
