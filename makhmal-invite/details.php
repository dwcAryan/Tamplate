<?php
declare(strict_types=1);

$dataFile = __DIR__ . '/data/rsvps.json';
$rsvps = [];
if (file_exists($dataFile)) {
    $decoded = json_decode((string)file_get_contents($dataFile), true);
    if (is_array($decoded)) {
        $rsvps = $decoded;
    }
}

$totalResponses = count($rsvps);
$sumMehendi = 0;
$sumSangeet = 0;
$sumWedding = 0;
foreach ($rsvps as $row) {
    $sumMehendi += (int)($row['mehendi'] ?? 0);
    $sumSangeet += (int)($row['sangeet'] ?? 0);
    $sumWedding += (int)($row['wedding'] ?? 0);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#3A1418">
  <title>RSVP Details — Disha &amp; Aatur</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23f3ebdc' stroke='%23a9853f' stroke-width='2'/%3E%3Cpath d='M16 9l4 7-4 7-4-7z' fill='%23a9853f'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./css/engine.css">
  <link rel="stylesheet" href="./css/tokens.css?v=6">
  <style>
    .details-paper {
      min-height: 100svh;
      padding: 36px 22px 64px;
    }
    .details-head {
      text-align: center;
      margin-bottom: 24px;
    }
    .details-head .h {
      margin: 0;
    }
    .details-sub {
      margin: 8px 0 0;
      font: 600 11px/1.4 var(--caps);
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--gold-text, var(--gold));
    }
    .details-nav {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-top: 16px;
      flex-wrap: wrap;
    }
    .pill-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--gold) 45%, transparent);
      background: color-mix(in srgb, var(--night) 38%, transparent);
      color: var(--ink);
      font: 500 13px/1.2 var(--serif);
      letter-spacing: 0.04em;
      text-decoration: none;
      cursor: pointer;
    }
    .pill-btn:hover {
      border-color: var(--gold);
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin: 22px 0;
    }
    .stat-card {
      padding: 14px 12px;
      border-radius: 12px;
      border: 1px solid color-mix(in srgb, var(--gold) 32%, transparent);
      background: color-mix(in srgb, var(--night) 32%, transparent);
      text-align: center;
    }
    .stat-card b {
      display: block;
      font: 500 28px/1.1 var(--serif);
      color: var(--gold-text, var(--gold));
      font-variant-numeric: tabular-nums lining-nums;
    }
    .stat-card span {
      display: block;
      margin-top: 4px;
      font: 600 10.5px/1.3 var(--caps);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .search-bar {
      width: 100%;
      margin-bottom: 18px;
    }
    .guest-list {
      display: grid;
      gap: 12px;
    }
    .guest-card {
      padding: 16px;
      border-radius: 14px;
      border: 1px solid color-mix(in srgb, var(--gold) 34%, transparent);
      background: color-mix(in srgb, var(--night) 28%, transparent);
    }
    .gc-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
    }
    .gc-name {
      margin: 0;
      font: 600 20px/1.25 var(--serif);
      color: var(--ink);
    }
    .gc-meta {
      margin: 3px 0 0;
      font: 400 13px/1.3 var(--serif);
      color: var(--ink-soft);
    }
    .gc-counts {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid color-mix(in srgb, var(--gold) 22%, transparent);
      text-align: center;
    }
    .gc-counts div b {
      display: block;
      font: 600 18px/1.1 var(--serif);
      color: var(--gold-text, var(--gold));
    }
    .gc-counts div span {
      font: 600 10px/1.3 var(--caps);
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .del-btn {
      background: none;
      border: 1px solid color-mix(in srgb, var(--ink) 28%, transparent);
      border-radius: 999px;
      padding: 4px 10px;
      font: 500 12px/1.2 var(--serif);
      color: var(--ink-soft);
      cursor: pointer;
    }
    .del-btn:hover {
      border-color: #f4b6b0;
      color: #ffd7d3;
    }
    .empty-state {
      text-align: center;
      padding: 36px 16px;
      color: var(--ink-soft);
      font-style: italic;
    }
  </style>
</head>
<body class="layout-keepsake dark body-open" data-theme="makhmal">
  <div class="backdrop" aria-hidden="true"></div>

  <div class="phone-shell" id="phoneShell">
  <main class="col">
    <div class="paper details-paper">
      <header class="details-head">
        <h1 class="h">Guest RSVPs</h1>
        <div class="sec-orn"><img class="divider-art" src="./public/assets/divider.webp" alt="" aria-hidden="true"></div>
        <p class="details-sub">Disha &amp; Aatur · 12 February 2027</p>
        <div class="details-nav">
          <a class="pill-btn" href="./index.php">← Back to Invitation</a>
          <button class="pill-btn" type="button" id="refreshBtn">Refresh</button>
          <button class="pill-btn" type="button" id="exportCsvBtn">Export CSV</button>
        </div>
      </header>

      <section class="stats-grid" aria-label="RSVP Totals">
        <div class="stat-card"><b id="statResponses"><?= $totalResponses ?></b><span>Responses</span></div>
        <div class="stat-card"><b id="statMehendi"><?= $sumMehendi ?></b><span>Swaruchi Bhojan &amp; Mandap</span></div>
        <div class="stat-card"><b id="statSangeet"><?= $sumSangeet ?></b><span>Pithi, Sangeet &amp; DJ</span></div>
        <div class="stat-card"><b id="statWedding"><?= $sumWedding ?></b><span>Samaiyu &amp; Hastmelap</span></div>
      </section>

      <input class="field search-bar" id="searchInput" type="search" placeholder="Search guest or family name..." aria-label="Search guest or family name">

      <section class="guest-list" id="guestList" aria-live="polite">
        <?php if ($totalResponses === 0): ?>
          <p class="empty-state">No RSVPs recorded yet. Submissions from the invitation will appear here automatically.</p>
        <?php else: ?>
          <?php foreach ($rsvps as $row): ?>
            <?php
              $id = htmlspecialchars((string)($row['id'] ?? ''), ENT_QUOTES, 'UTF-8');
              $name = htmlspecialchars((string)($row['name'] ?? ''), ENT_QUOTES, 'UTF-8');
              $lang = htmlspecialchars(strtoupper((string)($row['lang'] ?? 'en')), ENT_QUOTES, 'UTF-8');
              $when = htmlspecialchars((string)($row['submitted_at'] ?? ''), ENT_QUOTES, 'UTF-8');
              $m = (int)($row['mehendi'] ?? 0);
              $s = (int)($row['sangeet'] ?? 0);
              $w = (int)($row['wedding'] ?? 0);
            ?>
            <article class="guest-card" data-id="<?= $id ?>" data-name="<?= strtolower($name) ?>">
              <div class="gc-top">
                <div>
                  <h2 class="gc-name"><?= $name ?></h2>
                  <p class="gc-meta"><?= $lang ?> · <time datetime="<?= $when ?>"><?= $when ?></time></p>
                </div>
                <button class="del-btn" type="button" data-delete-id="<?= $id ?>">Remove</button>
              </div>
              <div class="gc-counts">
                <div><b><?= $m ?></b><span>Swaruchi Bhojan &amp; Mandap</span></div>
                <div><b><?= $s ?></b><span>Pithi, Sangeet &amp; DJ</span></div>
                <div><b><?= $w ?></b><span>Samaiyu &amp; Hastmelap</span></div>
              </div>
            </article>
          <?php endforeach; ?>
        <?php endif; ?>
      </section>
    </div>
  </main>
  </div><!-- /.phone-shell -->

  <script>
    function scaleShell() {
      const shell = document.getElementById("phoneShell");
      if (!shell) return;
      if (window.innerWidth >= 560) {
        const scale = Math.min((window.innerHeight * 0.95) / 732, (window.innerWidth - 32) / 412);
        shell.style.setProperty("--shell-scale", scale.toFixed(4));
      } else {
        shell.style.removeProperty("--shell-scale");
      }
    }
    scaleShell();
    window.addEventListener("resize", scaleShell, { passive: true });

    let currentRsvps = <?= json_encode($rsvps, JSON_UNESCAPED_UNICODE) ?>;

    const guestList = document.getElementById("guestList");
    const searchInput = document.getElementById("searchInput");
    const statResponses = document.getElementById("statResponses");
    const statMehendi = document.getElementById("statMehendi");
    const statSangeet = document.getElementById("statSangeet");
    const statWedding = document.getElementById("statWedding");

    function esc(str) {
      return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }

    function formatDate(iso) {
      if (!iso) return "";
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? iso : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    }

    function render(list) {
      const q = (searchInput.value || "").trim().toLowerCase();
      const filtered = q ? list.filter((r) => String(r.name || "").toLowerCase().includes(q)) : list;

      statResponses.textContent = String(list.length);
      statMehendi.textContent = String(list.reduce((a, r) => a + Number(r.mehendi || 0), 0));
      statSangeet.textContent = String(list.reduce((a, r) => a + Number(r.sangeet || 0), 0));
      statWedding.textContent = String(list.reduce((a, r) => a + Number(r.wedding || 0), 0));

      if (!filtered.length) {
        guestList.innerHTML = `<p class="empty-state">${list.length ? "No matching guests found." : "No RSVPs recorded yet. Submissions from the invitation will appear here automatically."}</p>`;
        return;
      }

      guestList.innerHTML = filtered
        .map(
          (r) => `
          <article class="guest-card" data-id="${esc(r.id)}">
            <div class="gc-top">
              <div>
                <h2 class="gc-name">${esc(r.name)}</h2>
                <p class="gc-meta">${esc(String(r.lang || "en").toUpperCase())} · ${esc(formatDate(r.submitted_at))}</p>
              </div>
              <button class="del-btn" type="button" data-delete-id="${esc(r.id)}">Remove</button>
            </div>
            <div class="gc-counts">
              <div><b>${Number(r.mehendi || 0)}</b><span>Swaruchi Bhojan &amp; Mandap</span></div>
              <div><b>${Number(r.sangeet || 0)}</b><span>Pithi, Sangeet &amp; DJ</span></div>
              <div><b>${Number(r.wedding || 0)}</b><span>Samaiyu &amp; Hastmelap</span></div>
            </div>
          </article>`
        )
        .join("");
    }

    render(currentRsvps);

    searchInput.addEventListener("input", () => render(currentRsvps));

    document.getElementById("refreshBtn").addEventListener("click", async () => {
      const res = await fetch("./submit-rsvp.php", { cache: "no-store" });
      const data = await res.json();
      if (data.ok && Array.isArray(data.rsvps)) {
        currentRsvps = data.rsvps;
        render(currentRsvps);
      }
    });

    guestList.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-delete-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-delete-id");
      if (!confirm("Remove this RSVP entry?")) return;
      const res = await fetch("./submit-rsvp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id }),
      });
      const data = await res.json();
      if (data.ok && Array.isArray(data.rsvps)) {
        currentRsvps = data.rsvps;
        render(currentRsvps);
      }
    });

    document.getElementById("exportCsvBtn").addEventListener("click", () => {
      const header = ["Name", "Swaruchi Bhojan & Mandap", "Pithi, Sangeet & DJ", "Samaiyu & Hastmelap", "Total", "Language", "Submitted At"];
      const rows = currentRsvps.map((r) => [
        `"${String(r.name || "").replace(/"/g, '""')}"`,
        r.mehendi ?? 0,
        r.sangeet ?? 0,
        r.wedding ?? 0,
        r.total ?? 0,
        r.lang ?? "en",
        `"${String(r.submitted_at || "")}"`,
      ]);
      const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wedding-rsvps.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  </script>
</body>
</html>
