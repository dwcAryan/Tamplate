# Tamplate 🌟

A curated repository of modern, interactive digital invitation and event templates.

---

## 📁 Available Templates

### 1. [Royale Wedding Invitation](./wedding-royale/)
An opulent, royal Indian wedding digital invitation featuring:
- **Interactive Gate Opening Animation**: Unfolds like a royal royal gate with traditional sprig and elephant motifs.
- **Background Music Player**: Floating audio toggle with autoplay support and mute/unmute control.
- **Devanagari Sanskrit Mantras & Glyphs**: Traditional Sanskrit invocations with Lord Ganesha insignia.
- **Itinerary & Ceremony Cards**: Haldi, Mehendi, Sangeet, Ring Ceremony, Vivaah, and Reception schedules.
- **Interactive RSVP**: Guest response collector.
- **Photo Gallery & Video Hero**: Rich media gallery and background garden video.

👉 **Launch Template**: Open [`wedding-royale/index.html`](./wedding-royale/index.html) in any modern web browser.

### 2. [Deepotsav Ayodhya Wedding Invitation](./deepotsav-invite/)
A mobile-only (`390px`, centered `412×844` frame on desktop) Ayodhya Deepotsav wedding invitation featuring:
- **Interactive Diya-Lighting Opening**: Tap-to-light `opening-v2.mp4` video with canvas fireworks & glints.
- **Scratch-to-Reveal Date Cards**: Interactive foil scratch canvases + `.ics` calendar export.
- **Ram Darbar Arch & Deepotsav Diya Arc**: Scalloped arch invitation, 13 flickering SVG diyas, swipeable gallery, Spotify song card, map & WhatsApp RSVP.

👉 **Launch Template**: Open [`deepotsav-invite/index.html`](./deepotsav-invite/index.html) in any modern web browser.

---

## 🚀 How to Add a New Template

Each template in this repository is completely standalone and self-contained. To add another template:

1. Create a new folder at the repository root, e.g. `birthday-neon/` or `wedding-minimal/`.
2. Add its standalone assets:
   ```
   my-template/
   ├── index.html
   ├── css/
   ├── js/
   └── images/
   ```
3. Link your new template in the root [`index.html`](./index.html) showcase and in this `README.md`.

---

## 💻 Tech Stack
- HTML5 / CSS3 / Vanilla JavaScript
- GSAP & ScrollTrigger Animations
- Lenis Smooth Scroll
- SVG Masking & Responsive Mobile-First Design
