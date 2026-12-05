<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#3A1418">
  <title>Disha &amp; Aatur, 12 February 2027</title>
  <meta name="description" content="An invitation to the wedding of Disha &amp; Aatur, 12 February 2027.">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23f3ebdc' stroke='%23a9853f' stroke-width='2'/%3E%3Cpath d='M16 9l4 7-4 7-4-7z' fill='%23a9853f'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Great+Vibes&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./css/engine.css">
  <link rel="stylesheet" href="./css/keepsake.css">
  <link rel="stylesheet" href="./css/tokens.css?v=6">
</head>
<body class="layout-keepsake dark sealed" data-theme="makhmal">
  <a class="skip" href="#invitation" id="skip">Skip the opening and read the invitation</a>
  <div class="backdrop" aria-hidden="true"></div>

  <div class="phone-shell" id="phoneShell">
  <!-- Opening Gate -->
  <div class="gate" id="gate" data-edge="">
    <div class="gate-fill" aria-hidden="true"></div>
    <div class="gate-mirror bottom" aria-hidden="true" style="background-image: url('./public/assets/closed.webp');"></div>
    <div class="gate-mirror top" aria-hidden="true" style="background-image: url('./public/assets/closed.webp');"></div>
    <p class="greet tone-dark" id="greet" data-i18n-html="greet" style="--frost-rgb: 68 43 35; --frost-a: 0.60; --frost-blur: 16px;">
      You're invited<small>to a wedding celebration</small>
    </p>
    <div class="stage" id="stage" role="button" tabindex="0" aria-label="Tap the mirrors to open">
      <div class="op-frame op-film op-keepsake" id="opFrame" style="aspect-ratio: 9 / 16; cursor: pointer;">
        <video class="op-video" id="opVideo" muted playsinline preload="auto" poster="./public/assets/opening-v4-first-s2.webp" src="./public/assets/opening-v4.mp4"></video>
        <img class="op-end" id="opEnd" src="./public/assets/opening-v4-end-s.webp" alt="">
        <img class="op-still" id="opStill" src="./public/assets/opening-v4-first-s2.webp" alt="">
        <div class="ks-words ink-light ks-legible ks-later" id="gateWords" style="left: 12%; top: 5.5%; width: 76%; height: 22%; --k: 1;">
          <p class="ks-pre" data-i18n="welcome">Welcome to the wedding of</p>
          <div class="ks-names">
            <p class="ks-name" data-i18n="her">Disha</p>
            <p class="ks-amp" data-i18n="amp">&amp;</p>
            <p class="ks-name" data-i18n="him">Aatur</p>
          </div>
          <span class="ks-rule"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></span>
          <p class="ks-date" data-i18n="city">Dwarka</p>
        </div>
        <div class="ks-mark" id="ksMark" aria-hidden="true" style="left: 40.5%; top: 47%; width: 18%; height: 10.4%;"></div>
      </div>
    </div>
    <p class="hint tone-dark" id="hint" aria-hidden="true" data-i18n="hint" style="--frost-rgb: 59 37 29; --frost-a: 0.60; --frost-blur: 16px;">
      Tap the mirrors to open
    </p>
  </div>

  <!-- Main Invitation Column -->
  <main class="col" id="main">
    <p class="today" id="today" hidden></p>

    <!-- Hero -->
    <header class="hero custom" id="hero">
      <div class="lay-hero" id="layHero">
        <div class="ks-hero" id="ksHero">
          <div class="ks-fill" aria-hidden="true"></div>
          <div class="ks-mirror top" aria-hidden="true" style="background-image: url('./public/assets/opening-v4-first-s2.webp');"></div>
          <div class="ks-mirror bottom" aria-hidden="true" style="background-image: url('./public/assets/opening-v4-first-s2.webp');"></div>
          <div class="ks-box" id="ksBox">
            <img class="ks-art" src="./public/assets/opening-v4-end-s.webp" alt="Royal floral archway framing Disha and Aatur's invitation" decoding="async">
            <div class="ks-glints" id="ksGlints" aria-hidden="true"></div>
            <div class="ks-words ink-light ks-legible" id="heroWordsBox" style="left: 12%; top: 5.5%; width: 76%; height: 22%; --k: 0.749;">
              <p class="ks-pre" data-i18n="welcome">Welcome to the wedding of</p>
              <div class="ks-names">
                <p class="ks-name" data-i18n="her">Disha</p>
                <p class="ks-amp" data-i18n="amp">&amp;</p>
                <p class="ks-name" data-i18n="him">Aatur</p>
              </div>
              <span class="ks-rule"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></span>
              <p class="ks-date" data-i18n="city">Dwarka</p>
            </div>
          </div>
        </div>
      </div>
    </header>

    <a class="down" href="#paper" id="down">
      <span data-i18n="scrollDown">Scroll down</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.3"></path></svg>
    </a>

    <div class="paper" id="paper">
      <!-- 1. The Date (Scratch Foil Cards) -->
      <section class="sec" id="date">
        <h2 class="h reveal" data-i18n="dateTitle">The Date</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="sparkle-line reveal" data-i18n-html="scratchPrompt"><b aria-hidden="true">✦</b>Scratch to reveal the date<b aria-hidden="true">✦</b></p>
        <div class="date-group">
          <div class="cards">
            <div class="card">
              <button class="foil" type="button" data-i="0" data-g="0" data-unit="Day" data-v="12" aria-label="Scratch to reveal the day">
                <span class="val" aria-hidden="true" data-i18n="dayVal">12</span>
                <canvas aria-hidden="true" width="214" height="256"></canvas>
              </button>
              <span class="caps" data-i18n="dayUnit">Day</span>
            </div>
            <div class="card">
              <button class="foil" type="button" data-i="1" data-g="0" data-unit="Month" data-v="February" aria-label="Scratch to reveal the month">
                <span class="val word" aria-hidden="true" data-i18n="monthVal">February</span>
                <canvas aria-hidden="true" width="214" height="256"></canvas>
              </button>
              <span class="caps" data-i18n="monthUnit">Month</span>
            </div>
            <div class="card">
              <button class="foil" type="button" data-i="2" data-g="0" data-unit="Year" data-v="2027" aria-label="Scratch to reveal the year">
                <span class="val" aria-hidden="true" data-i18n="yearVal">2027</span>
                <canvas aria-hidden="true" width="214" height="256"></canvas>
              </button>
              <span class="caps" data-i18n="yearUnit">Year</span>
            </div>
          </div>
          <div class="when-wrap hide" id="whenLine" data-g="0">
            <p class="when-line">
              <span data-i18n="whenTime">Friday, at 6:00 pm (Hastmelap)</span><br>
              <span class="soft" data-i18n="whenPlace">Leuva Patelwadi Samaj, Dwarka</span><br>
              <button class="textbtn" type="button" data-cal="2" data-i18n="addCal">Add to calendar</button>
            </p>
          </div>
        </div>
      </section>

      <!-- 2. The Invitation Arch -->
      <section class="sec" id="invitation">
        <div class="arch-card reveal" id="archCard" style="--archH: 304px;">
          <svg class="arch-top" id="archTop" aria-hidden="true" viewBox="0 0 345 304" width="345" height="304">
            <path class="arch-line" d="M6.00 304.00A38.48 38.48 0 0 1 8.40 258.79A35.68 35.68 0 0 1 16.26 217.55A37.17 37.17 0 0 1 32.72 177.04A36.78 36.78 0 0 1 58.64 142.40A36.24 36.24 0 0 1 90.78 114.39A36.37 36.37 0 0 1 124.40 87.92A36.87 36.87 0 0 1 153.87 56.09A36.04 36.04 0 0 1 172.50 18.00A36.04 36.04 0 0 1 191.13 56.09A36.87 36.87 0 0 1 220.60 87.92A36.37 36.37 0 0 1 254.22 114.39A36.24 36.24 0 0 1 286.36 142.40A36.78 36.78 0 0 1 312.28 177.04A37.17 37.17 0 0 1 328.74 217.55A35.68 35.68 0 0 1 336.60 258.79A38.48 38.48 0 0 1 339.00 304.00"></path>
            <path class="arch-gold" d="M13.50 304.00A36.87 36.87 0 0 1 15.79 260.68A34.18 34.18 0 0 1 23.30 221.18A35.59 35.59 0 0 1 39.02 182.37A33.97 33.97 0 0 1 62.76 150.23A35.88 35.88 0 0 1 94.46 122.34A34.78 34.78 0 0 1 126.56 96.98A35.27 35.27 0 0 1 154.70 66.49A34.51 34.51 0 0 1 172.50 30.00A34.51 34.51 0 0 1 190.30 66.49A35.27 35.27 0 0 1 218.44 96.98A34.78 34.78 0 0 1 250.54 122.34A35.88 35.88 0 0 1 282.24 150.23A33.97 33.97 0 0 1 305.98 182.37A35.59 35.59 0 0 1 321.70 221.18A34.18 34.18 0 0 1 329.21 260.68A36.87 36.87 0 0 1 331.50 304.00"></path>
            <path class="arch-bud" d="M172.5 1c3.4 4.2 4 8 0 12.5-4-4.5-3.4-8.3 0-12.5Z"></path>
          </svg>
          <i class="pillar l" aria-hidden="true"></i>
          <i class="pillar r" aria-hidden="true"></i>
          <div class="arch-in">
            <img class="inv-logo" src="./public/assets/logo.png" alt="Monogram seal" decoding="async">
            <div class="sec-orn small"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
            <div class="inv">
              <p class="inv-lede" data-i18n="invLede">With the blessings of Kuldevi Shri Harsiddhi Mata &amp; our elders, you are invited to the wedding of</p>
              <p class="name" style="font-size: 50.697px;" data-i18n="herFull">Chi. Sau. Kan. Disha</p>
              <p class="caps inv-of-k" style="margin-top:4px;max-width:none" data-i18n="daughterOf">Daughter of</p>
              <p class="parents" data-i18n="herParents">Late Kanakben &amp; Shri Bhaskarbhai Ratilal Trivedi (Gandhinagar)</p>
              <p class="with" data-i18n="withWord">with</p>
              <p class="name" style="font-size: 50.697px;" data-i18n="himFull">Chi. Aatur</p>
              <p class="caps inv-of-k" style="margin-top:4px;max-width:none" data-i18n="sonOf">Son of</p>
              <p class="parents" data-i18n="himParents">A. Sau. Alkaben &amp; Shri Bharatkumar Vrujlal Trivedi</p>
              <p class="inv-when" data-i18n="invWhen">Friday, 12 February 2027 · Maha Sud Chhath</p>
              <p class="inv-place" data-i18n="invPlace">Leuva Patelwadi Samaj, Dwarka</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Our Story -->
      <section class="sec" id="story">
        <h2 class="h reveal" data-i18n="storyTitle">Our story</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="story reveal" data-i18n="storyBody">Share your story here — how you first met, favorite memories together, and the journey that brought you to this celebration.</p>
        <ol class="story-line">
          <li class="reveal">
            <span class="sl-when" data-i18n="tl0When">Year 1</span>
            <span class="sl-what" data-i18n="tl0What">First meeting milestone description</span>
          </li>
          <li class="reveal">
            <span class="sl-when" data-i18n="tl1When">Year 2</span>
            <span class="sl-what" data-i18n="tl1What">Memorable moment together</span>
          </li>
          <li class="reveal">
            <span class="sl-when" data-i18n="tl2When">Year 3</span>
            <span class="sl-what" data-i18n="tl2What">The proposal &amp; families saying yes</span>
          </li>
        </ol>
      </section>

      <!-- 4. Photos -->
      <section class="sec" id="photos">
        <h2 class="h reveal" data-i18n="photosTitle">Us, so far</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <div class="photos" role="list">
          <figure class="ph" role="listitem">
            <div class="frame"><img src="./public/assets/tanya-vikram-1.webp" alt="Couple portrait 1" loading="lazy" decoding="async"></div>
            <figcaption data-i18n="ph0">Portrait caption 1</figcaption>
          </figure>
          <figure class="ph" role="listitem">
            <div class="frame"><img src="./public/assets/tanya-vikram-2.webp" alt="Couple portrait 2" loading="lazy" decoding="async"></div>
            <figcaption data-i18n="ph1">Portrait caption 2</figcaption>
          </figure>
          <figure class="ph" role="listitem">
            <div class="frame"><img src="./public/assets/tanya-vikram-3.webp" alt="Couple portrait 3" loading="lazy" decoding="async"></div>
            <figcaption data-i18n="ph2">Portrait caption 3</figcaption>
          </figure>
          <figure class="ph" role="listitem">
            <div class="frame"><img src="./public/assets/tanya-vikram-4.webp" alt="Couple portrait 4" loading="lazy" decoding="async"></div>
            <figcaption data-i18n="ph3">Portrait caption 4</figcaption>
          </figure>
          <figure class="ph" role="listitem">
            <div class="frame"><img src="./public/assets/tanya-vikram-5.webp" alt="Couple portrait 5" loading="lazy" decoding="async"></div>
            <figcaption data-i18n="ph4">Portrait caption 5</figcaption>
          </figure>
          <figure class="ph" role="listitem">
            <div class="frame"><img src="./public/assets/tanya-vikram-6.webp" alt="Couple portrait 6" loading="lazy" decoding="async"></div>
            <figcaption data-i18n="ph5">Portrait caption 6</figcaption>
          </figure>
        </div>
        <p class="swipe" data-i18n="swipeHint">Swipe to see more</p>
      </section>

      <!-- 5. The Celebrations -->
      <section class="sec" id="celebrations">
        <h2 class="h reveal" data-i18n="celebTitle">The celebrations</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <div class="timeline">
          <article class="tl" style="--mood:#dbe2b0">
            <img class="art reveal" src="./public/assets/fn-mehendi.webp" alt="Swaruchi Bhojan and Mandap Muhurat illustration" loading="lazy" decoding="async">
            <div class="txt reveal">
              <span class="caps" data-i18n="ev0Date">Thu, 11 Feb</span>
              <span class="time" data-i18n="ev0Time">12:00 pm – 5:30 pm</span>
              <span class="nm"><span data-i18n="ev0Name">Swaruchi Bhojan &amp; Mandap Muhurat</span></span>
              <span class="place" data-i18n="ev0Place">Swaruchi Bhojan (12 pm), Ganesh Sthapan (3 pm), Mandap &amp; Grah Shanti (3:30 pm) · Leuva Patel Samajwadi, Dwarka</span>
              <button class="textbtn" type="button" data-cal="0" data-i18n="addCal">Add to calendar</button>
            </div>
          </article>
          <article class="tl" style="--mood:#f4d6e4">
            <img class="art reveal" src="./public/assets/fn-sangeet.webp" alt="Pithi, Sangeet and DJ illustration" loading="lazy" decoding="async">
            <div class="txt reveal">
              <span class="caps" data-i18n="ev1Date">Thu, 11 Feb</span>
              <span class="time" data-i18n="ev1Time">5:30 pm onwards</span>
              <span class="nm"><span data-i18n="ev1Name">Pithi, Sangeet &amp; DJ</span></span>
              <span class="place" data-i18n="ev1Place">Pithi (5:30 pm) &amp; Sangeet - DJ (8 pm) · Leuva Patel Samajwadi, Dwarka</span>
              <button class="textbtn" type="button" data-cal="1" data-i18n="addCal">Add to calendar</button>
            </div>
          </article>
          <article class="tl" style="--mood:#f9d7c6">
            <img class="art reveal" src="./public/assets/fn-wedding.webp" alt="Samaiyu and Hastmelap illustration" loading="lazy" decoding="async">
            <div class="txt reveal">
              <span class="caps" data-i18n="ev2Date">Fri, 12 Feb</span>
              <span class="time" data-i18n="ev2Time">3:00 pm &amp; 6:00 pm</span>
              <span class="nm"><span data-i18n="ev2Name">Samaiyu &amp; Hastmelap</span></span>
              <span class="place" data-i18n="ev2Place">Samaiyu (3 pm) &amp; Hastmelap (6 pm) · Leuva Patelwadi Samaj, Dwarka</span>
              <button class="textbtn" type="button" data-cal="2" data-i18n="addCal">Add to calendar</button>
            </div>
          </article>
        </div>
      </section>

      <!-- 6. Countdown -->
      <section class="sec" id="countdown">
        <h2 class="h reveal" data-i18n="countTitle">The celebration begins</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <div class="count reveal" id="count" role="timer" aria-live="off">
          <div class="u"><b id="cdDays">00</b><span data-i18n="cdDays">Days</span></div>
          <span class="colon" aria-hidden="true">:</span>
          <div class="u"><b id="cdHours">00</b><span data-i18n="cdHours">Hours</span></div>
          <span class="colon" aria-hidden="true">:</span>
          <div class="u"><b id="cdMins">00</b><span data-i18n="cdMins">Minutes</span></div>
          <span class="colon" aria-hidden="true">:</span>
          <div class="u"><b id="cdSecs">00</b><span data-i18n="cdSecs">Seconds</span></div>
        </div>
        <p class="count-to reveal" id="countTo" data-i18n="countTo">until the celebration begins, on Thursday, 11 February</p>
      </section>

      <!-- 7. Location -->
      <section class="sec" id="venue">
        <h2 class="h reveal" data-i18n="venueTitle">Location</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="city reveal" data-i18n="city">Dwarka</p>
        <p class="venue-name reveal" data-i18n="venueName">Leuva Patel Samajwadi</p>
        <p class="venue-addr reveal" data-i18n="venueAddr">Leuva Patelwadi Samaj, Dwarka, Gujarat</p>
        <img class="venue-art reveal" src="./public/assets/venue.webp" alt="Venue illustration" loading="lazy" decoding="async">
        <div class="map reveal" id="mapBox">
          <button class="map-load" type="button" id="mapLoadBtn" data-i18n="showMap">Show the map</button>
        </div>
        <a class="btn" href="https://www.google.com/maps/search/?api=1&query=Leuva+Patel+Samajwadi+Dwarka+Gujarat" target="_blank" rel="noopener" data-i18n="openMaps">Open in Google Maps</a>
      </section>

      <!-- 8. Getting There & Stay -->
      <section class="sec" id="travel">
        <h2 class="h reveal" data-i18n="travelTitle">Getting there</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <ul class="travel">
          <li class="reveal" data-i18n="travel0">Residence: A-401, Pratham Residency, Ahmedabad 380015.</li>
          <li class="reveal" data-i18n="travel1">Contact: +91 98790 02889.</li>
        </ul>
        <h3 class="h3 reveal" data-i18n="stayTitle">Where to stay</h3>
        <ul class="travel">
          <li class="reveal">
            <b data-i18n="stayName">Hotel or Venue Wing Name</b><br>
            <span data-i18n="stayNote">Accommodation details and check-in dates for guests.</span>
          </li>
        </ul>
      </section>

      <!-- 9. Dress Code -->
      <section class="sec" id="dress">
        <h2 class="h reveal" data-i18n="dressTitle">Dress code</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="lede reveal" data-i18n="dressLede">A colour for each function, if you'd like a hint.</p>
        <img class="dress-art reveal" src="./public/assets/dress.webp" alt="Wedding attire illustration" loading="lazy" decoding="async">
        <div class="dress-list">
          <div class="dress reveal">
            <span class="nm"><span data-i18n="ev0Name">Swaruchi Bhojan &amp; Mandap Muhurat</span></span>
            <span class="dots" aria-hidden="true"><i style="background:#4f7a3a"></i><i style="background:#e9a3a8"></i><i style="background:#f4e3c3"></i></span>
            <p data-i18n="dress0">Attire &amp; colour palette hint for Swaruchi Bhojan &amp; Mandap</p>
          </div>
          <div class="dress reveal">
            <span class="nm"><span data-i18n="ev1Name">Pithi, Sangeet &amp; DJ</span></span>
            <span class="dots" aria-hidden="true"><i style="background:#3b2a6b"></i><i style="background:#a3122f"></i><i style="background:#c9a24a"></i></span>
            <p data-i18n="dress1">Attire &amp; colour palette hint for Pithi, Sangeet &amp; DJ</p>
          </div>
          <div class="dress reveal">
            <span class="nm"><span data-i18n="ev2Name">Samaiyu &amp; Hastmelap</span></span>
            <span class="dots" aria-hidden="true"><i style="background:#a3122f"></i><i style="background:#e88b1e"></i><i style="background:#f6ecd6"></i></span>
            <p data-i18n="dress2">Traditional attire, in any colour you love</p>
          </div>
        </div>
      </section>

      <!-- 10. Our Families -->
      <section class="sec" id="family">
        <h2 class="h reveal" data-i18n="familyTitle">Our families</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <div class="fam-tree">
          <div class="fam reveal">
            <p class="caps" data-i18n="famBlessings">With the blessings of</p>
            <p class="fam-name" data-i18n="famB0">Late Vrujlal Bechardas Trivedi &amp; Late Manglaben Vrujlal Trivedi</p>
            <p class="fam-name" data-i18n="famB1">Late Kanakben &amp; Shri Bhaskarbhai Ratilal Trivedi (Gandhinagar)</p>
          </div>
          <div class="fam reveal">
            <p class="caps" data-i18n="famDarshan">Eager to see you</p>
            <p class="fam-name" data-i18n="famD0">Shri Bharatkumar Vrujlal Trivedi &amp; Smt. Alkaben Bharatkumar Trivedi</p>
            <p class="fam-name" data-i18n="famD1">A-401, Pratham Residency, Ahmedabad 380015 · +91 98790 02889</p>
          </div>
          <div class="fam reveal">
            <p class="caps" data-i18n="famWelcome">Waiting to welcome you</p>
            <p class="fam-name" data-i18n="famW0">Mansi Bharatbhai Trivedi, Palav Amit Herma, Amit Gulabbhai Herma</p>
          </div>
          <div class="fam reveal kids">
            <p class="caps" data-i18n="famKidsCap">Don't you dare miss it</p>
            <p class="kids-line" data-i18n="famKidsLine">Hriyansh &amp; Aaradhya Amit Herma say: you must come to the wedding!</p>
          </div>
        </div>
      </section>

      <!-- 11. Our Song -->
      <section class="sec" id="song">
        <h2 class="h reveal" data-i18n="songTitle">Our song</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <div class="song-card reveal" id="songBox">
          <div class="sc-cover" id="songCover">
            <img src="./public/assets/tanya-vikram-1.webp" alt="Song cover" loading="lazy" decoding="async">
          </div>
          <div class="sc-row">
            <div class="sc-meta">
              <p class="sc-title" data-i18n="songName">Song Title</p>
              <p class="sc-artist">Artist Name</p>
            </div>
            <svg class="sc-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.7 4.7 0 0 1 6.6-6.7l.8.8.8-.8a4.7 4.7 0 0 1 6.6 6.7Z" fill="currentColor"></path></svg>
          </div>
          <div class="sc-player" id="songPlayer">
            <div class="sc-bar" aria-hidden="true"><i></i></div>
            <div class="sc-controls">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6v12M18 6.5v11L9.5 12Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>
              <button class="sc-play" type="button" id="songLoad" aria-label="Play our song"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"></path></svg></button>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 6v12M6 6.5v11l8.5-5.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>
            </div>
          </div>
        </div>
        <p class="sc-from reveal" data-i18n="songFrom">Plays on Spotify</p>
      </section>

      <!-- 12. RSVP -->
      <section class="sec" id="rsvp">
        <h2 class="h reveal" data-i18n="rsvpTitle">Will you join us?</h2>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="lede reveal" data-i18n="rsvpLede">Please let us know how many of you are coming to each function.</p>
        <form class="rsvp" id="rsvpForm" novalidate>
          <div class="rsvp-done" id="rsvpDone" aria-live="polite"></div>
          <label class="field-label" for="rsvpFamily" data-i18n="rsvpNameLabel">Your name</label>
          <input class="field" id="rsvpFamily" name="family" autocomplete="name" placeholder="e.g. Amit Herma" value="" aria-describedby="rsvpNeed">
          <p class="rsvp-need" id="rsvpNeed" hidden data-i18n="rsvpNeed">Add your name, so they know who's coming.</p>
          <div class="rows">
            <div class="row">
              <span class="row-name"><b data-i18n="ev0Name">Swaruchi Bhojan &amp; Mandap Muhurat</b><span data-i18n="ev0Date">Thu, 11 Feb</span></span>
              <span class="stepper">
                <button class="step" type="button" data-step="-1" data-row="0" aria-label="One fewer for Swaruchi Bhojan &amp; Mandap Muhurat"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button>
                <output id="cnt0" aria-live="polite">1</output>
                <button class="step" type="button" data-step="1" data-row="0" aria-label="One more for Swaruchi Bhojan &amp; Mandap Muhurat"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M10 5v10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button>
              </span>
            </div>
            <div class="row">
              <span class="row-name"><b data-i18n="ev1Name">Pithi, Sangeet &amp; DJ</b><span data-i18n="ev1Date">Thu, 11 Feb</span></span>
              <span class="stepper">
                <button class="step" type="button" data-step="-1" data-row="1" aria-label="One fewer for Pithi, Sangeet &amp; DJ"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button>
                <output id="cnt1" aria-live="polite">1</output>
                <button class="step" type="button" data-step="1" data-row="1" aria-label="One more for Pithi, Sangeet &amp; DJ"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M10 5v10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button>
              </span>
            </div>
            <div class="row">
              <span class="row-name"><b data-i18n="ev2Name">Samaiyu &amp; Hastmelap</b><span data-i18n="ev2Date">Fri, 12 Feb</span></span>
              <span class="stepper">
                <button class="step" type="button" data-step="-1" data-row="2" aria-label="One fewer for Samaiyu &amp; Hastmelap"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button>
                <output id="cnt2" aria-live="polite">1</output>
                <button class="step" type="button" data-step="1" data-row="2" aria-label="One more for Samaiyu &amp; Hastmelap"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M10 5v10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button>
              </span>
            </div>
          </div>
          <button class="btn" type="submit">
            <span data-i18n="rsvpBtn">Confirm RSVP</span>
          </button>
          <p class="rsvp-note" id="rsvpNote" data-i18n="rsvpNote">Your response is saved directly. You can also view the guest list on the details page.</p>
        </form>
      </section>

      <!-- Signoff Footer -->
      <footer class="signoff">
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="so-text"><span data-i18n="signoff">With love, Trivedi Family</span></p>
        <img class="so-logo" src="./public/assets/logo.png" alt="Couple monogram" loading="lazy" decoding="async">
        <p class="so-names"><span data-i18n="her">Disha</span> <span class="so-amp">&amp;</span> <span data-i18n="him">Aatur</span></p>
        <a class="made" href="./details.php">
          <span>View RSVP Details</span>
        </a>
      </footer>
    </div>
  </main>

  <!-- Floating Controls -->
  <div class="controls" id="controls">
    <button class="sound" id="soundBtn" type="button" aria-pressed="false" aria-label="Play music">
      <svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"></path></svg>
      <svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z" fill="currentColor"></path></svg>
    </button>
  </div>

  <audio id="music" preload="none" loop src="./public/assets/theme.mp3"></audio>
  </div><!-- /.phone-shell -->

  <script type="module" src="./js/main.js"></script>
</body>
</html>
