#!/usr/bin/env node
/*
 * 詳細ページ・サイトマップの自動生成
 * ------------------------------------------------------------
 * data.js の内容から、次のファイルを作り直します。
 *   - hotel/<id>/index.html   … ビュッフェ1件ごとの詳細ページ
 *   - index.html の「エリア別 掲載ホテル一覧」（BUILD:HOTEL-LIST の間）
 *   - sitemap.xml
 * data.js から消えた id のページは削除します。
 *
 * 使い方（hotelbuffet フォルダで）:  node scripts/build-pages.js
 * data.js を更新したら、必ずこのスクリプトを実行してから commit してください。
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://buffet.okinawa-smz.com";
const SITE_NAME = "沖縄ホテルビュッフェ帖";
const GA_ID = "G-TVPT4XMV1Y";
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSftBa5aHY4jadOUbnjIWZev55nIyc0ipWtPA4gRZqk1uFaoOQ/viewform";
const PAGE_DIR = "hotel";

// ---------- data.js を読み込む ----------
global.window = {};
require(path.join(ROOT, "data.js"));
const DATA = window.BUFFETS || [];
const AREAS = window.AREAS;
const MEALS = window.MEALS;
const AREA_ORDER = Object.keys(AREAS);

// ---------- 入力チェック ----------
const errors = [];
const seen = new Set();
DATA.forEach((b, i) => {
  const where = `${i + 1}件目（${b.hotel || "ホテル名なし"}）`;
  if (!b.id || !/^[a-z0-9-]+$/.test(b.id)) errors.push(`${where}: id は半角英小文字・数字・ハイフンにしてください（${b.id}）`);
  if (seen.has(b.id)) errors.push(`${where}: id「${b.id}」が重複しています`);
  seen.add(b.id);
  if (!AREAS[b.area]) errors.push(`${where}: area「${b.area}」が AREAS にありません`);
  if (!Array.isArray(b.meals)) errors.push(`${where}: meals が配列ではありません`);
  if (!Array.isArray(b.tags)) errors.push(`${where}: tags が配列ではありません`);
  if (!b.prices) errors.push(`${where}: prices がありません`);
  if (b.checked && !/^\d{4}-\d{2}-\d{2}$/.test(b.checked)) errors.push(`${where}: checked は YYYY-MM-DD の形式にしてください（${b.checked}）`);
  if (b.source && !/^https:\/\//.test(b.source)) errors.push(`${where}: source は https:// で始まるURLにしてください（${b.source}）`);
});
if (errors.length) {
  console.error("data.js に問題があるため、ページを生成しませんでした:\n- " + errors.join("\n- "));
  process.exit(1);
}

// ---------- 共通の小物 ----------
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// 出典リンクは https のURLだけ許可（javascript: などを防ぐ）
const safeUrl = (u) => (/^https:\/\//.test(String(u || "")) ? esc(u) : "");
const GENERATED_MARK = "scripts/build-pages.js が data.js から自動生成";
const yen = (n) => n.toLocaleString("ja-JP") + "円";
const pageUrl = (b) => `${SITE}/${PAGE_DIR}/${b.id}/`;
const areaSort = (a, b) => AREA_ORDER.indexOf(a.area) - AREA_ORDER.indexOf(b.area);
const mealsText = (b) => b.meals.map((m) => MEALS[m]).join("・");
// 検索されやすいホテル名を先に出す
const displayName = (b) => (b.restaurant ? `${b.hotel}「${b.restaurant}」` : b.hotel);

function minAdult(b) {
  const vals = ["lunch", "dinner"].map((m) => b.prices[m] && b.prices[m].adult).filter((v) => typeof v === "number");
  return vals.length ? Math.min(...vals) : null;
}

function truncate(s, n) {
  s = String(s || "").replace(/\s+/g, " ").trim();
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}

function gaTag() {
  return `  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  </script>`;
}

// ---------- 詳細ページ ----------
function priceRows(b) {
  const rows = ["lunch", "dinner"]
    .filter((m) => b.meals.includes(m))
    .map((m) => {
      const p = b.prices[m];
      if (!p || typeof p.adult !== "number") {
        return `<tr><th>${MEALS[m]}</th><td>公式サイトで確認してください</td></tr>`;
      }
      const child = typeof p.child === "number" ? `<span class="d-child">子ども ${yen(p.child)}〜</span>` : "";
      return `<tr><th>${MEALS[m]}</th><td><strong>大人 ${yen(p.adult)}〜</strong>${child}</td></tr>`;
    });
  if (b.meals.includes("breakfast") && !b.meals.some((m) => m === "lunch" || m === "dinner")) {
    rows.push(`<tr><th>朝食</th><td>料金は補足欄・公式サイトで確認してください</td></tr>`);
  }
  return rows.join("\n            ");
}

function nearbyList(b) {
  const others = DATA.filter((x) => x.area === b.area && x.id !== b.id).slice(0, 6);
  if (!others.length) return "";
  return `
      <section class="d-section">
        <h2>${esc(AREAS[b.area])}エリアのほかのビュッフェ</h2>
        <ul class="d-related">
          ${others
            .map(
              (x) =>
                `<li><a href="../${esc(x.id)}/"><span class="d-rel-name">${esc(x.hotel)}</span>${
                  x.restaurant ? `<span class="d-rel-rest">${esc(x.restaurant)}</span>` : ""
                }<span class="d-rel-meta">${esc(mealsText(x))}${minAdult(x) !== null ? `・大人 ${yen(minAdult(x))}〜` : ""}</span></a></li>`
            )
            .join("\n          ")}
        </ul>
      </section>`;
}

function jsonLd(b) {
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: displayName(b), item: pageUrl(b) },
    ],
  };
  const place = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: b.restaurant ? `${b.hotel} ${b.restaurant}` : b.hotel,
    address: { "@type": "PostalAddress", addressRegion: "沖縄県", addressCountry: "JP" },
    url: pageUrl(b),
  };
  if (typeof b.lat === "number" && typeof b.lng === "number") {
    place.geo = { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng };
  }
  const safe = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
  return `  <script type="application/ld+json">${safe(crumbs)}</script>
  <script type="application/ld+json">${safe(place)}</script>`;
}

function detailPage(b) {
  const meals = mealsText(b);
  const title = `${displayName(b)}の${meals}ビュッフェ 料金・時間｜${SITE_NAME}`;
  const min = minAdult(b);
  const desc = truncate(
    `${b.hotel}${b.restaurant ? `「${b.restaurant}」` : ""}（${b.city}）の${meals}ビュッフェ。${
      min !== null ? `大人${yen(min)}〜。` : ""
    }${b.description}`,
    120
  );
  const search = "https://www.google.com/search?q=" + encodeURIComponent(`${b.hotel} ${b.restaurant} ビュッフェ`);
  const gmap =
    typeof b.lat === "number" && typeof b.lng === "number"
      ? `https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.hotel)}`;

  return `<!doctype html>
<html lang="ja">
<head>
${gaTag()}
  <meta charset="utf-8" />
  <link rel="canonical" href="${pageUrl(b)}">
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${pageUrl(b)}" />
  <meta property="og:locale" content="ja_JP" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700&family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../style.css" />
${jsonLd(b)}
</head>
<body class="detail" data-area="${esc(b.area)}">
  <!-- このファイルは scripts/build-pages.js が data.js から自動生成しています。直接編集しないでください。 -->
  <header class="d-header">
    <div class="d-header-inner">
      <a class="d-logo" href="../../">${SITE_NAME}</a>
      <nav class="d-crumbs" aria-label="パンくずリスト">
        <a href="../../">トップ</a><span aria-hidden="true">›</span><a href="../../#list">${esc(AREAS[b.area])}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(b.hotel)}</span>
      </nav>
    </div>
  </header>

  <main class="d-container">
    <article class="d-card">
      <div class="meta">
        <span class="badge">${esc(AREAS[b.area])}</span>
        ${b.meals.map((m) => `<span class="badge meal">${esc(MEALS[m])}</span>`).join("")}
      </div>
      <h1>${esc(b.hotel)}${b.restaurant ? `<span class="d-rest">${esc(b.restaurant)}</span>` : ""}</h1>
      <p class="d-lead">${esc(b.description)}</p>

      <section class="d-section">
        <h2>料金の目安</h2>
        <table class="d-table">
          <tbody>
            ${priceRows(b)}
          </tbody>
        </table>
        ${b.priceNote ? `<p class="d-note">※ ${esc(b.priceNote)}</p>` : ""}
      </section>

      <section class="d-section">
        <h2>基本情報</h2>
        <table class="d-table">
          <tbody>
            <tr><th>ホテル</th><td>${esc(b.hotel)}</td></tr>
            ${b.restaurant ? `<tr><th>レストラン</th><td>${esc(b.restaurant)}</td></tr>` : ""}
            <tr><th>場所</th><td>${esc(b.city)}（${esc(AREAS[b.area])}）</td></tr>
            <tr><th>時間帯</th><td>${esc(meals)}</td></tr>
            ${b.hours ? `<tr><th>営業時間</th><td>${esc(b.hours)}</td></tr>` : ""}
            <tr><th>確認日</th><td>${esc(b.checked)}</td></tr>
          </tbody>
        </table>
        ${b.tags.length ? `<div class="tags">${b.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
      </section>

      <div class="d-actions">
        ${safeUrl(b.source) ? `<a class="d-btn" href="${safeUrl(b.source)}" target="_blank" rel="noopener">情報元（出典）を見る</a>` : ""}
        <a class="d-btn ghost" href="${esc(gmap)}" target="_blank" rel="noopener">Googleマップで開く</a>
        <a class="d-btn ghost" href="${esc(search)}" target="_blank" rel="noopener">最新情報を検索</a>
      </div>

      <p class="d-caution">掲載している料金・営業時間は、確認日（${esc(b.checked)}）時点で公開されていた情報をもとにした<strong>目安</strong>です。季節フェア、曜日、サービス料などで変わります。ご予約・ご来店の前に、必ずホテルの公式サイトで最新情報をご確認ください。</p>
    </article>
${nearbyList(b)}

    <p class="d-back"><a href="../../">← 沖縄のホテルビュッフェ一覧に戻る</a></p>
    <p class="d-request">掲載内容の誤りやご要望は<a href="${FORM_URL}" target="_blank" rel="noopener">ご要望・ご意見フォーム</a>からお知らせください。</p>
  </main>

  <footer class="footer">
    <p>© ${SITE_NAME}</p>
  </footer>
</body>
</html>
`;
}

// ---------- トップページの「エリア別 掲載ホテル一覧」 ----------
function hotelListHtml() {
  const groups = AREA_ORDER.map((a) => [a, DATA.filter((b) => b.area === a)]).filter(([, l]) => l.length);
  return `<!-- BUILD:HOTEL-LIST（scripts/build-pages.js が自動生成。直接編集しないでください） -->
    <section class="hotel-index" aria-labelledby="hotelIndexTitle">
      <h2 id="hotelIndexTitle" class="sec-title">エリア別 掲載ホテル一覧</h2>
${groups
  .map(
    ([a, list]) => `      <div class="hotel-index-group">
        <h3>${esc(AREAS[a])}<span>${list.length}件</span></h3>
        <ul>
${list.map((b) => `          <li><a href="${PAGE_DIR}/${esc(b.id)}/">${esc(displayName(b))}</a></li>`).join("\n")}
        </ul>
      </div>`
  )
  .join("\n")}
    </section>
    <!-- /BUILD:HOTEL-LIST -->`;
}

function updateIndex() {
  const file = path.join(ROOT, "index.html");
  const html = fs.readFileSync(file, "utf8");
  const re = /<!-- BUILD:HOTEL-LIST[\s\S]*?<!-- \/BUILD:HOTEL-LIST -->/;
  if (!re.test(html)) {
    console.error("index.html に <!-- BUILD:HOTEL-LIST --> の目印が見つかりません。");
    process.exit(1);
  }
  const next = html.replace(re, () => hotelListHtml());
  if (next !== html) fs.writeFileSync(file, next);
}

// ---------- サイトマップ ----------
function sitemap() {
  const latest = DATA.map((b) => b.checked).filter(Boolean).sort().pop();
  const urls = [
    { loc: `${SITE}/`, lastmod: latest },
    ...[...DATA].sort(areaSort).map((b) => ({ loc: pageUrl(b), lastmod: b.checked })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>${u.lastmod ? `\n    <lastmod>${esc(u.lastmod)}</lastmod>` : ""}\n  </url>`)
  .join("\n")}
</urlset>
`;
}

// ---------- 実行 ----------
const pagesRoot = path.join(ROOT, PAGE_DIR);
fs.mkdirSync(pagesRoot, { recursive: true });

const ids = new Set(DATA.map((b) => b.id));
let removed = 0;
// 削除は「このスクリプトが生成したページ」だけに限定する（手で置いたファイルは消さない）
for (const name of fs.readdirSync(pagesRoot)) {
  if (ids.has(name)) continue;
  const dir = path.join(pagesRoot, name);
  const indexFile = path.join(dir, "index.html");
  const generated = fs.existsSync(indexFile) && fs.readFileSync(indexFile, "utf8").includes(GENERATED_MARK);
  if (generated && fs.readdirSync(dir).every((f) => f === "index.html")) {
    fs.rmSync(dir, { recursive: true, force: true });
    removed++;
  } else {
    console.warn(`スキップ: hotel/${name} は生成ファイルではないため削除しませんでした`);
  }
}

let written = 0;
for (const b of DATA) {
  const dir = path.join(pagesRoot, b.id);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "index.html");
  const html = detailPage(b);
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== html) {
    fs.writeFileSync(file, html);
    written++;
  }
}

updateIndex();
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap());

console.log(`詳細ページ: 全${DATA.length}件（更新 ${written}件・削除 ${removed}件）。index.html の一覧と sitemap.xml も更新しました。`);
