/**
 * Builds the unified Nana Studio (amiyaaa.com) static site:
 * - Official Brand Hub (dist/index.html)
 * - 5 Free Interactive Client-Side SEO Micro-Tools (dist/tools/*.html)
 * - All 7 existing product websites & web apps (dist/<slug>/)
 * - sitemap.xml, robots.txt, _headers
 * - Flat-root release/nana-studio-hub.zip for Cloudflare Pages Direct Upload
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SCRATCH = path.resolve(ROOT, '..');
const DIST = path.join(ROOT, 'dist');
const RELEASE = path.join(ROOT, 'release');
const DOMAIN = 'https://amiyaaa.com';

const PRODUCTS = [
  {
    slug: 'cellloom',
    name: 'CellLoom',
    badge: 'Chrome & Edge Extension',
    price: '$9.99 One-Time Pro',
    tagline: 'Extract HTML tables, ARIA grids & repeating cards locally to CSV, Excel (.xlsx), Markdown & JSON.',
    primaryLabel: 'Install on Chrome Web Store',
    primaryUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    secondaryLabel: 'Product Page',
    secondaryUrl: '/cellloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_qOzPNZP8ub10QcPO3pvOPOLyQsWPjsdtHqDYu2ZZn3Q',
    toolUrl: '/tools/html-table-to-csv-markdown.html',
    sourceDir: path.join(SCRATCH, 'cellloom-extension', 'website'),
  },
  {
    slug: 'tubeloom',
    name: 'TubeLoom',
    badge: 'Chrome & Edge Extension',
    price: '$9.99 One-Time Pro',
    tagline: 'Extract YouTube transcripts, chapters & bilingual SRT locally into Obsidian, Notion & AI prompts.',
    primaryLabel: 'Install on Chrome Web Store',
    primaryUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    secondaryLabel: 'Product Page',
    secondaryUrl: '/tubeloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_umXwIxE1GtLkeGFwjfIqJVyeubKiw4nm12aUU0mkkzH',
    toolUrl: '/tools/srt-vtt-to-markdown.html',
    sourceDir: path.join(SCRATCH, 'tubeloom-extension', 'website'),
  },
  {
    slug: 'styleloom',
    name: 'StyleLoom',
    badge: 'MV3 Side Panel Studio',
    price: '$12.99 One-Time Pro',
    tagline: 'Visual CSS box-model inspector, Tailwind CSS / React JSX converter & full-page Design Token extractor.',
    primaryLabel: 'Explore StyleLoom',
    primaryUrl: '/styleloom/',
    secondaryLabel: 'Get Pro License',
    secondaryUrl: 'https://buy.polar.sh/polar_cl_BIbstfp87t4gzwYEeIffJey2sHHa1ValycTj32m3SWO',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_BIbstfp87t4gzwYEeIffJey2sHHa1ValycTj32m3SWO',
    toolUrl: '/tools/css-to-tailwind.html',
    sourceDir: path.join(SCRATCH, 'styleloom-extension', 'website'),
  },
  {
    slug: 'chatloom',
    name: 'ChatLoom',
    badge: 'MV3 AI Exporter',
    price: '$9.99 One-Time Pro',
    tagline: 'Export ChatGPT, Claude, Gemini & DeepSeek chats to clean Markdown, LaTeX, Obsidian, Notion & Print-Clean PDF.',
    primaryLabel: 'Explore ChatLoom',
    primaryUrl: '/chatloom/',
    secondaryLabel: 'Get Pro License',
    secondaryUrl: 'https://buy.polar.sh/polar_cl_OMEhDo7eaMXWZV3EbzIT2l9kxbeQfWRnr4KWN0pB2zy',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_OMEhDo7eaMXWZV3EbzIT2l9kxbeQfWRnr4KWN0pB2zy',
    toolUrl: '/tools/ai-chat-markdown-cleaner.html',
    sourceDir: path.join(SCRATCH, 'chatloom-extension', 'website'),
  },
  {
    slug: 'assetloom',
    name: 'AssetLoom',
    badge: 'MV3 Asset Extractor',
    price: '$9.99 One-Time Pro',
    tagline: 'Capture high-res srcset images, inline SVGs & CSS backgrounds. Batch convert PNG/WebP, 1000px square pad & ZIP.',
    primaryLabel: 'Explore AssetLoom',
    primaryUrl: '/assetloom/',
    secondaryLabel: 'Get Pro License',
    secondaryUrl: 'https://buy.polar.sh/polar_cl_3CDXrey2d8HaprWDIUZlQrysz3TjI9SWTWbNO2Z85kz',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_3CDXrey2d8HaprWDIUZlQrysz3TjI9SWTWbNO2Z85kz',
    toolUrl: '/tools/svg-to-png-webp-square-pad.html',
    sourceDir: path.join(SCRATCH, 'assetloom-extension', 'website'),
  },
  {
    slug: 'vaultloom',
    name: 'VaultLoom',
    badge: '100% Offline Web App',
    price: '$9.99 One-Time Pro',
    tagline: 'Privacy-first offline PDF merge/split/compress & batch image converter running strictly inside your browser.',
    primaryLabel: 'Launch VaultLoom Free',
    primaryUrl: '/vaultloom/',
    secondaryLabel: 'Get Pro License',
    secondaryUrl: 'https://buy.polar.sh/polar_cl_nTeEnPK4X3glEeeTqKkmXU815jJmJYPwHoMkJ03qg1q',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_nTeEnPK4X3glEeeTqKkmXU815jJmJYPwHoMkJ03qg1q',
    toolUrl: '/tools/svg-to-png-webp-square-pad.html',
    sourceDir: path.join(SCRATCH, 'vaultloom-web', 'dist'),
  },
  {
    slug: 'microloom',
    name: 'MicroLoom: Node Forge',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    tagline: 'Minimalist 60fps Canvas action-incremental game with a 26-node upgrade tree, 5 sectors & procedural synth audio.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/microloom/',
    secondaryLabel: 'Open Full Screen',
    secondaryUrl: '/microloom/',
    checkoutUrl: null,
    toolUrl: null,
    sourceDir: path.join(SCRATCH, 'microloom-game', 'dist'),
  },
];

const FREE_TOOLS = [
  {
    file: 'html-table-to-csv-markdown.html',
    title: 'Free HTML Table & TSV to CSV / Markdown Converter',
    shortTitle: 'HTML Table → CSV & Markdown',
    desc: 'Paste any HTML table or spreadsheet cells to convert instantly into Excel-safe UTF-8 CSV, TSV, and clean GitHub/Obsidian Markdown tables — 100% locally in your browser.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Want 1-click live webpage table extraction, React/ARIA grid scraping, multi-page merge & native .xlsx export?',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'srt-vtt-to-markdown.html',
    title: 'Free SRT & WebVTT Subtitle to Markdown Transcript Converter',
    shortTitle: 'SRT / VTT → Markdown Notes',
    desc: 'Convert YouTube .srt or .vtt subtitle files into clean, deduplicated timestamped Markdown, Obsidian YAML notes, or plain text — zero uploads, zero AI fees.',
    ctaName: 'TubeLoom Extension',
    ctaDesc: 'Extract YouTube transcripts, video chapters, bilingual subtitles & 1-click LLM prompts directly inside Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    ctaProductUrl: '/tubeloom/',
  },
  {
    file: 'css-to-tailwind.html',
    title: 'Free Online CSS to Tailwind CSS & React JSX Converter',
    shortTitle: 'CSS → Tailwind & JSX',
    desc: 'Paste raw CSS rules and convert them instantly into clean Tailwind CSS utility classes and React JSX className snippets — 100% local in your browser.',
    ctaName: 'StyleLoom Extension',
    ctaDesc: 'Inspect any live webpage box model visually, convert nested DOM subtrees to Tailwind/JSX & extract full-page Design Tokens.',
    ctaUrl: '/styleloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'ai-chat-markdown-cleaner.html',
    title: 'Free AI Chat Markdown & KaTeX LaTeX Cleaner (Obsidian / Notion)',
    shortTitle: 'AI Chat & LaTeX Cleaner',
    desc: 'Clean copied ChatGPT, Claude, Gemini & DeepSeek conversations: strip UI noise, fix unclosed code fences, normalize KaTeX math ($ / $$) and wrap Obsidian callouts.',
    ctaName: 'ChatLoom Extension',
    ctaDesc: 'Skip copy-paste forever — export full ChatGPT, Claude, Gemini & DeepSeek threads cleanly to Markdown, Obsidian, Notion & Print PDF in 1 click.',
    ctaUrl: '/chatloom/',
    ctaProductUrl: '/chatloom/',
  },
  {
    file: 'svg-to-png-webp-square-pad.html',
    title: 'Free SVG / Image to PNG & WebP Converter + 1000x1000 E-Commerce Square Padder',
    shortTitle: 'SVG/Image → PNG/WebP & Square Pad',
    desc: 'Convert SVG, PNG, JPG, or WebP locally on HTML5 Canvas with quality control and optional 1000x1000 / 1200x1200 white marketplace square padding — zero server uploads.',
    ctaName: 'AssetLoom & VaultLoom',
    ctaDesc: 'Need batch webpage image/SVG scraping + ZIP export (AssetLoom) or offline multi-file PDF/Image batch workflows (VaultLoom)?',
    ctaUrl: '/vaultloom/',
    ctaProductUrl: '/assetloom/',
  },
];

function copyDirClean(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue; // skip .nojekyll, .DS_Store, .git
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirClean(srcPath, dstPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function writeStylesCss() {
  const css = `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-alt: #f1f5f9;
  --border: #e2e8f0;
  --text: #0f172a;
  --muted: #475569;
  --indigo: #4f46e5;
  --indigo-dark: #3730a3;
  --indigo-soft: #eef2ff;
  --indigo-border: #c7d2fe;
  --emerald: #059669;
  --emerald-soft: #ecfdf5;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
a { color: var(--indigo); text-decoration: none; }
a:hover { text-decoration: underline; }
.container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
header.site-header {
  position: sticky;
  top: 0;
  background: rgba(248, 250, 252, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  z-index: 20;
}
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  flex-wrap: wrap;
  padding: 10px 0;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 18px;
  color: var(--text);
  letter-spacing: -0.02em;
}
.brand-mark {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: linear-gradient(135deg, #6366f1, #3730a3);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 16px;
}
.nav-links { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; font-size: 14px; font-weight: 600; }
.nav-links a { color: var(--muted); }
.nav-links a:hover { color: var(--indigo); text-decoration: none; }
.hero {
  padding: 64px 0 44px;
  text-align: center;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--indigo-soft);
  border: 1px solid var(--indigo-border);
  color: var(--indigo-dark);
  font-size: 13px;
  font-weight: 600;
}
.hero h1 {
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin: 18px auto 16px;
  max-width: 820px;
}
.hero p.lead {
  font-size: 18px;
  color: var(--muted);
  max-width: 680px;
  margin: 0 auto 28px;
}
.btn-row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease;
}
.btn:hover { text-decoration: none; transform: translateY(-1px); }
.btn-primary { background: var(--indigo); color: #fff; }
.btn-primary:hover { background: var(--indigo-dark); }
.btn-secondary { background: var(--surface); color: var(--text); border-color: var(--border); }
.btn-secondary:hover { border-color: var(--indigo-border); background: var(--indigo-soft); }
.trust-bar {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
  margin-top: 28px;
  font-size: 13px;
  color: var(--muted);
  font-weight: 500;
}
section.block { padding: 36px 0 48px; }
.section-head { margin-bottom: 24px; }
.section-head h2 { font-size: 28px; letter-spacing: -0.02em; margin: 0 0 6px; }
.section-head p { margin: 0; color: var(--muted); }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}
.card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
.badge {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--surface-alt);
  color: var(--muted);
}
.price {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--emerald-soft);
  color: var(--emerald);
}
.card h3 { margin: 0; font-size: 20px; letter-spacing: -0.01em; }
.card p { margin: 0; color: var(--muted); font-size: 14px; flex: 1; }
.card-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 6px; }
.card-actions .btn { padding: 9px 14px; font-size: 13px; }
.tool-workspace {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 24px;
  margin: 24px 0 32px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
}
.tool-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
}
.field-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 8px;
}
textarea, input[type="text"], input[type="number"], select {
  width: 100%;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: #f8fafc;
  color: var(--text);
}
textarea { min-height: 240px; resize: vertical; }
.controls {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  margin: 14px 0;
}
.controls label { font-size: 13px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }
.cta-banner {
  background: linear-gradient(135deg, #eef2ff, #f8fafc);
  border: 1px solid var(--indigo-border);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin: 28px 0;
}
.cta-banner h3 { margin: 0 0 6px; font-size: 19px; }
.cta-banner p { margin: 0; color: var(--muted); font-size: 14px; max-width: 640px; }
.seo-copy {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px;
  margin: 24px 0 40px;
}
.seo-copy h2 { margin-top: 0; font-size: 22px; }
.seo-copy h3 { margin-top: 18px; font-size: 16px; }
.status-msg { font-size: 13px; color: var(--emerald); font-weight: 600; min-height: 20px; }
.preview-canvas-wrap {
  border: 1px dashed var(--indigo-border);
  border-radius: 12px;
  padding: 16px;
  background: repeating-conic-gradient(#f1f5f9 0% 25%, #ffffff 0% 50%) 50% / 16px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
}
.preview-canvas-wrap canvas { max-width: 100%; max-height: 360px; border: 1px solid var(--border); border-radius: 8px; background: #fff; }
footer.site-footer {
  border-top: 1px solid var(--border);
  padding: 28px 0 44px;
  color: var(--muted);
  font-size: 13px;
}
.footer-row { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
`;
  fs.writeFileSync(path.join(DIST, 'styles.css'), css, 'utf-8');
}

function renderLayout({ title, description, canonicalPath, jsonLd, bodyHtml, isSubpage = false }) {
  const cssHref = isSubpage ? '../styles.css' : './styles.css';
  const homeHref = isSubpage ? '../' : './';
  const canonicalUrl = `${DOMAIN}${canonicalPath}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description.replace(/"/g, '&quot;')}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title.replace(/"/g, '&quot;')}" />
  <meta property="og:description" content="${description.replace(/"/g, '&quot;')}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:site_name" content="Nana Studio" />
  <link rel="stylesheet" href="${cssHref}" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <header class="site-header">
    <div class="container nav">
      <a class="brand" href="${homeHref}">
        <span class="brand-mark">N</span>
        <span>Nana Studio</span>
      </a>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="${homeHref}#tools">Free Online Tools</a>
        <a href="${homeHref}#products">Extensions &amp; Apps</a>
        <a href="${isSubpage ? '../vaultloom/' : './vaultloom/'}">VaultLoom</a>
        <a href="${isSubpage ? '../microloom/' : './microloom/'}">MicroLoom</a>
      </nav>
    </div>
  </header>
  <main class="container">
    ${bodyHtml}
  </main>
  <footer class="site-footer">
    <div class="container footer-row">
      <div>&copy; 2026 Nana Studio (amiyaaa.com) &middot; 100% Local Privacy-First Browser Tools.</div>
      <div>Support: <a href="mailto:ku123912399asb@gmail.com">ku123912399asb@gmail.com</a></div>
    </div>
  </footer>
</body>
</html>
`;
}

function buildHomepage() {
  const productCards = PRODUCTS.map((p) => {
    const isExtPrimary = /^https?:\/\//.test(p.primaryUrl);
    const primaryHref = isExtPrimary ? p.primaryUrl : `.${p.primaryUrl}`;
    const secondaryHref = /^https?:\/\//.test(p.secondaryUrl) ? p.secondaryUrl : `.${p.secondaryUrl}`;
    const target1 = isExtPrimary ? ' target="_blank" rel="noopener noreferrer"' : '';
    const target2 = /^https?:\/\//.test(p.secondaryUrl) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `
      <article class="card">
        <div class="card-top">
          <span class="badge">${p.badge}</span>
          <span class="price">${p.price}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.tagline}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="${primaryHref}"${target1}>${p.primaryLabel}</a>
          <a class="btn btn-secondary" href="${secondaryHref}"${target2}>${p.secondaryLabel}</a>
        </div>
      </article>`;
  }).join('\n');

  const toolCards = FREE_TOOLS.map((t) => `
      <article class="card">
        <div class="card-top">
          <span class="badge">Free Online Tool</span>
          <span class="price">100% Local</span>
        </div>
        <h3>${t.shortTitle}</h3>
        <p>${t.desc}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="./tools/${t.file}">Open Free Tool</a>
          <a class="btn btn-secondary" href=".${t.ctaProductUrl}">About ${t.ctaName}</a>
        </div>
      </article>`).join('\n');

  const html = renderLayout({
    title: 'Nana Studio (amiyaaa.com) — Privacy-First Local Browser Tools & Extensions',
    description:
      '100% local, zero-upload Chrome/Edge extensions, offline PDF/image tools, and free online converters for tables, YouTube transcripts, CSS to Tailwind, AI chat Markdown, and SVG/WebP assets.',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Nana Studio',
      url: `${DOMAIN}/`,
      email: 'ku123912399asb@gmail.com',
      description: 'Privacy-first local browser extensions, offline web workbenches, and free developer utilities.',
    },
    bodyHtml: `
      <section class="hero">
        <span class="pill">100% Local Browser Execution &middot; Zero Cloud Uploads &middot; No Subscriptions</span>
        <h1>Privacy-First Browser Tools &amp; Free Online Converters</h1>
        <p class="lead">
          Nana Studio builds fast, lightweight Chrome &amp; Edge extensions and offline web apps that run strictly on your device — with optional one-time Pro unlocks instead of recurring fees.
        </p>
        <div class="btn-row">
          <a class="btn btn-primary" href="#tools">Try 5 Free Online Tools</a>
          <a class="btn btn-secondary" href="#products">Browse All 7 Products</a>
        </div>
        <div class="trust-bar">
          <span>Zero Tracking &amp; Telemetry</span>
          <span>Works Offline After Load</span>
          <span>One-Time Pro Unlock via Polar.sh</span>
        </div>
      </section>

      <section id="tools" class="block">
        <div class="section-head">
          <h2>5 Free Interactive Browser Tools</h2>
          <p>Instant zero-upload utilities you can run right now — no sign-up required.</p>
        </div>
        <div class="grid">${toolCards}</div>
      </section>

      <section id="products" class="block">
        <div class="section-head">
          <h2>Nana Studio Extensions, Web Apps &amp; Games</h2>
          <p>Purpose-built Side Panel extensions and offline apps for developers, researchers, and creators.</p>
        </div>
        <div class="grid">${productCards}</div>
      </section>
    `,
    isSubpage: false,
  });

  fs.writeFileSync(path.join(DIST, 'index.html'), html, 'utf-8');
}

function renderToolCta(tool) {
  const isExt = /^https?:\/\//.test(tool.ctaUrl);
  const href = isExt ? tool.ctaUrl : `..${tool.ctaUrl}`;
  const target = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `
    <section class="cta-banner">
      <div>
        <h3>Upgrade Your Workflow with ${tool.ctaName}</h3>
        <p>${tool.ctaDesc}</p>
      </div>
      <div class="card-actions">
        <a class="btn btn-primary" href="${href}"${target}>Get ${tool.ctaName}</a>
        <a class="btn btn-secondary" href="..${tool.ctaProductUrl}">Learn More</a>
      </div>
    </section>
  `;
}

function buildTools() {
  const toolsDir = path.join(DIST, 'tools');
  fs.mkdirSync(toolsDir, { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src', 'converters.mjs'), path.join(toolsDir, 'converters.js'));

  // Tool 1: HTML Table / TSV -> CSV & Markdown
  {
    const t = FREE_TOOLS[0];
    const html = renderLayout({
      title: `${t.title} | Nana Studio`,
      description: t.desc,
      canonicalPath: `/tools/${t.file}`,
      isSubpage: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t.title,
        url: `${DOMAIN}/tools/${t.file}`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      bodyHtml: `
        <section class="hero" style="padding: 36px 0 12px; text-align: left;">
          <span class="pill">Free Online Utility &middot; 100% Local Processing</span>
          <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
          <p class="lead" style="margin-left:0;">${t.desc}</p>
        </section>
        <section class="tool-workspace">
          <div class="controls">
            <button id="btnSample" class="btn btn-secondary" type="button">Load Sample HTML Table</button>
            <button id="btnConvert" class="btn btn-primary" type="button">Convert Now</button>
            <button id="btnCopyMd" class="btn btn-secondary" type="button">Copy Markdown</button>
            <button id="btnCopyTsv" class="btn btn-secondary" type="button">Copy for Excel/Sheets (TSV)</button>
            <button id="btnDownloadCsv" class="btn btn-secondary" type="button">Download UTF-8 CSV</button>
          </div>
          <div id="status" class="status-msg"></div>
          <div class="tool-grid">
            <div>
              <div class="field-label"><span>Paste HTML &lt;table&gt;, CSV, or TSV</span></div>
              <textarea id="inputBox" placeholder="<table><tr><th>Plan</th><th>Price</th></tr><tr><td>Free</td><td>$0</td></tr></table>"></textarea>
            </div>
            <div>
              <div class="field-label"><span>Markdown Output</span></div>
              <textarea id="mdOut" readonly></textarea>
            </div>
          </div>
          <div style="margin-top:16px;">
            <div class="field-label"><span>Excel-Safe UTF-8 CSV Output</span></div>
            <textarea id="csvOut" readonly style="min-height:140px;"></textarea>
          </div>
        </section>
        ${renderToolCta(t)}
        <section class="seo-copy">
          <h2>How This Free HTML Table Converter Works</h2>
          <p>Everything runs inside your browser tab using pure JavaScript. No pasted spreadsheet data, HTML markup, or business metrics ever leave your computer.</p>
          <h3>Features Included</h3>
          <ul>
            <li>Expands <code>colspan</code> headers cleanly into aligned spreadsheet columns.</li>
            <li>Adds UTF-8 BOM and formula-injection protection so CJK characters open cleanly in Microsoft Excel.</li>
            <li>Escapes pipe characters (<code>|</code>) automatically for GitHub, Notion, and Obsidian Markdown tables.</li>
          </ul>
        </section>
        <script type="module">
          import { htmlOrTsvToCsvAndMarkdown } from './converters.js';
          const inputBox = document.getElementById('inputBox');
          const mdOut = document.getElementById('mdOut');
          const csvOut = document.getElementById('csvOut');
          const status = document.getElementById('status');
          let last = { csv: '', tsv: '', markdown: '' };
          function run() {
            last = htmlOrTsvToCsvAndMarkdown(inputBox.value);
            mdOut.value = last.markdown;
            csvOut.value = last.csv.replace(/^\\uFEFF/, '');
            status.textContent = last.headers.length ? 'Converted ' + (last.rows.length + 1) + ' rows x ' + last.headers.length + ' columns locally.' : '';
          }
          document.getElementById('btnSample').addEventListener('click', () => {
            inputBox.value = '<table>\\n  <tr><th>Tool</th><th>Price</th><th>Privacy</th></tr>\\n  <tr><td>CellLoom Free</td><td>$0</td><td>100% Local</td></tr>\\n  <tr><td>CellLoom Pro</td><td>$9.99 One-Time</td><td>Zero Cloud Uploads</td></tr>\\n</table>';
            run();
          });
          document.getElementById('btnConvert').addEventListener('click', run);
          inputBox.addEventListener('input', run);
          document.getElementById('btnCopyMd').addEventListener('click', async () => {
            if (!last.markdown) run();
            await navigator.clipboard.writeText(last.markdown);
            status.textContent = 'Copied Markdown table to clipboard.';
          });
          document.getElementById('btnCopyTsv').addEventListener('click', async () => {
            if (!last.tsv) run();
            await navigator.clipboard.writeText(last.tsv);
            status.textContent = 'Copied TSV — paste directly into Excel or Google Sheets.';
          });
          document.getElementById('btnDownloadCsv').addEventListener('click', () => {
            if (!last.csv) run();
            const blob = new Blob([last.csv], { type: 'text/csv;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'table-export.csv';
            a.click();
            status.textContent = 'Downloaded table-export.csv (UTF-8 BOM).';
          });
        </script>
      `,
    });
    fs.writeFileSync(path.join(toolsDir, t.file), html, 'utf-8');
  }

  // Tool 2: SRT / VTT -> Markdown
  {
    const t = FREE_TOOLS[1];
    const html = renderLayout({
      title: `${t.title} | Nana Studio`,
      description: t.desc,
      canonicalPath: `/tools/${t.file}`,
      isSubpage: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t.title,
        url: `${DOMAIN}/tools/${t.file}`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      bodyHtml: `
        <section class="hero" style="padding: 36px 0 12px; text-align: left;">
          <span class="pill">Free Subtitle Utility &middot; Obsidian &amp; Notion Ready</span>
          <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
          <p class="lead" style="margin-left:0;">${t.desc}</p>
        </section>
        <section class="tool-workspace">
          <div class="controls">
            <input id="filePick" type="file" accept=".srt,.vtt,.txt" style="max-width:240px;" />
            <label><input id="optTs" type="checkbox" checked /> Keep [MM:SS] Timestamps</label>
            <label>Format:
              <select id="optFmt" style="width:auto;">
                <option value="markdown">Markdown List</option>
                <option value="obsidian">Obsidian YAML Note</option>
                <option value="plain">Plain Text</option>
              </select>
            </label>
            <button id="btnSample" class="btn btn-secondary" type="button">Load Sample SRT</button>
            <button id="btnCopy" class="btn btn-primary" type="button">Copy Output</button>
            <button id="btnDl" class="btn btn-secondary" type="button">Download .md</button>
          </div>
          <div id="status" class="status-msg"></div>
          <div class="tool-grid">
            <div>
              <div class="field-label"><span>Paste .SRT or .VTT Subtitles</span></div>
              <textarea id="inputBox" placeholder="1&#10;00:00:01,000 --> 00:00:04,000&#10;Welcome to the lecture."></textarea>
            </div>
            <div>
              <div class="field-label"><span>Clean Transcript Output</span></div>
              <textarea id="outBox" readonly></textarea>
            </div>
          </div>
        </section>
        ${renderToolCta(t)}
        <section class="seo-copy">
          <h2>Turn Raw YouTube Subtitles into Clean Study Notes</h2>
          <p>Auto-generated WebVTT and SRT files contain repetitive timing cues and inline HTML tags. This free local tool strips tag noise, deduplicates adjacent repeated lines, and formats clean Markdown ready for Obsidian, Notion, or pasting into ChatGPT / Claude / Gemini.</p>
        </section>
        <script type="module">
          import { srtOrVttToMarkdown } from './converters.js';
          const inputBox = document.getElementById('inputBox');
          const outBox = document.getElementById('outBox');
          const optTs = document.getElementById('optTs');
          const optFmt = document.getElementById('optFmt');
          const status = document.getElementById('status');
          function run() {
            const res = srtOrVttToMarkdown(inputBox.value, { includeTimestamps: optTs.checked, format: optFmt.value });
            outBox.value = res.output;
            status.textContent = res.cues.length ? 'Parsed ' + res.cues.length + ' clean subtitle cues locally.' : '';
          }
          document.getElementById('filePick').addEventListener('change', async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            inputBox.value = await f.text();
            run();
          });
          document.getElementById('btnSample').addEventListener('click', () => {
            inputBox.value = '1\\n00:00:02,000 --> 00:00:06,000\\nWelcome to this deep dive on local-first browser apps.\\n\\n2\\n00:00:06,200 --> 00:00:11,500\\n<i>Every computation happens inside your own device.</i>\\n\\n3\\n00:01:15,000 --> 00:01:20,000\\nExport clean Markdown directly to Obsidian or Notion.';
            run();
          });
          [inputBox, optTs, optFmt].forEach((el) => el.addEventListener('input', run));
          optFmt.addEventListener('change', run);
          document.getElementById('btnCopy').addEventListener('click', async () => {
            await navigator.clipboard.writeText(outBox.value);
            status.textContent = 'Copied transcript to clipboard.';
          });
          document.getElementById('btnDl').addEventListener('click', () => {
            const blob = new Blob([outBox.value], { type: 'text/markdown;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'transcript-notes.md';
            a.click();
            status.textContent = 'Downloaded transcript-notes.md.';
          });
        </script>
      `,
    });
    fs.writeFileSync(path.join(toolsDir, t.file), html, 'utf-8');
  }

  // Tool 3: CSS -> Tailwind & JSX
  {
    const t = FREE_TOOLS[2];
    const html = renderLayout({
      title: `${t.title} | Nana Studio`,
      description: t.desc,
      canonicalPath: `/tools/${t.file}`,
      isSubpage: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t.title,
        url: `${DOMAIN}/tools/${t.file}`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      bodyHtml: `
        <section class="hero" style="padding: 36px 0 12px; text-align: left;">
          <span class="pill">Free Frontend Developer Tool &middot; Instant Tailwind Output</span>
          <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
          <p class="lead" style="margin-left:0;">${t.desc}</p>
        </section>
        <section class="tool-workspace">
          <div class="controls">
            <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Card CSS</button>
            <button id="btnCopyCls" class="btn btn-primary" type="button">Copy Tailwind Classes</button>
            <button id="btnCopyJsx" class="btn btn-secondary" type="button">Copy React JSX</button>
          </div>
          <div id="status" class="status-msg"></div>
          <div class="tool-grid">
            <div>
              <div class="field-label"><span>Paste CSS Declarations</span></div>
              <textarea id="inputBox" placeholder="display: flex;&#10;align-items: center;&#10;gap: 12px;&#10;padding: 16px 24px;&#10;border-radius: 12px;"></textarea>
            </div>
            <div>
              <div class="field-label"><span>Tailwind Classes &amp; JSX Output</span></div>
              <textarea id="outBox" readonly></textarea>
            </div>
          </div>
        </section>
        ${renderToolCta(t)}
        <section class="seo-copy">
          <h2>Instant CSS to Tailwind Utility Conversion</h2>
          <p>Maps Flexbox, spacing scales, typography, colors, border radii, shadows, and arbitrary Tailwind values automatically right in your browser.</p>
        </section>
        <script type="module">
          import { cssToTailwind } from './converters.js';
          const inputBox = document.getElementById('inputBox');
          const outBox = document.getElementById('outBox');
          const status = document.getElementById('status');
          let last = { classString: '', jsxSnippet: '', classes: [], unmapped: [] };
          function run() {
            last = cssToTailwind(inputBox.value);
            outBox.value = last.classes.length
              ? '/* Tailwind Classes */\\n' + last.classString + '\\n\\n/* HTML */\\n' + last.htmlSnippet + '\\n\\n/* React JSX */\\n' + last.jsxSnippet + (last.unmapped.length ? '\\n\\n/* Unmapped declarations */\\n' + last.unmapped.join(';\\n') : '')
              : '';
            status.textContent = last.classes.length ? 'Mapped ' + last.classes.length + ' Tailwind utilities.' : '';
          }
          document.getElementById('btnSample').addEventListener('click', () => {
            inputBox.value = '.card {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 20px 24px;\\n  background-color: #ffffff;\\n  color: #0f172a;\\n  border-radius: 16px;\\n  box-shadow: 0 4px 12px rgba(0,0,0,0.08);\\n}';
            run();
          });
          inputBox.addEventListener('input', run);
          document.getElementById('btnCopyCls').addEventListener('click', async () => {
            await navigator.clipboard.writeText(last.classString);
            status.textContent = 'Copied Tailwind utility classes.';
          });
          document.getElementById('btnCopyJsx').addEventListener('click', async () => {
            await navigator.clipboard.writeText(last.jsxSnippet);
            status.textContent = 'Copied React JSX snippet.';
          });
        </script>
      `,
    });
    fs.writeFileSync(path.join(toolsDir, t.file), html, 'utf-8');
  }

  // Tool 4: AI Chat Markdown & LaTeX Cleaner
  {
    const t = FREE_TOOLS[3];
    const html = renderLayout({
      title: `${t.title} | Nana Studio`,
      description: t.desc,
      canonicalPath: `/tools/${t.file}`,
      isSubpage: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t.title,
        url: `${DOMAIN}/tools/${t.file}`,
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      bodyHtml: `
        <section class="hero" style="padding: 36px 0 12px; text-align: left;">
          <span class="pill">Free AI Notes Utility &middot; KaTeX &amp; Obsidian Ready</span>
          <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
          <p class="lead" style="margin-left:0;">${t.desc}</p>
        </section>
        <section class="tool-workspace">
          <div class="controls">
            <label>Output Flavor:
              <select id="optFmt" style="width:auto;">
                <option value="standard">Clean Markdown</option>
                <option value="obsidian">Obsidian Callouts + YAML</option>
              </select>
            </label>
            <button id="btnSample" class="btn btn-secondary" type="button">Load Sample AI Chat</button>
            <button id="btnCopy" class="btn btn-primary" type="button">Copy Clean Markdown</button>
            <button id="btnDl" class="btn btn-secondary" type="button">Download .md</button>
          </div>
          <div id="status" class="status-msg"></div>
          <div class="tool-grid">
            <div>
              <div class="field-label"><span>Paste Copied ChatGPT / Claude / Gemini Text</span></div>
              <textarea id="inputBox" placeholder="You: Explain Bayes theorem&#10;ChatGPT: Bayes theorem is \\(P(A|B) = ...\\)"></textarea>
            </div>
            <div>
              <div class="field-label"><span>Clean Markdown Output</span></div>
              <textarea id="outBox" readonly></textarea>
            </div>
          </div>
        </section>
        ${renderToolCta(t)}
        <section class="seo-copy">
          <h2>Fix Broken LaTeX &amp; Code Blocks Copied from AI Chats</h2>
          <p>Automatically removes stray "Copy code" UI labels, converts <code>\\(...\\)</code> and <code>\\[...\\]</code> math delimiters into standard <code>$...$</code> / <code>$$...$$</code> Markdown math, closes dangling code fences, and formats speaker callouts for Obsidian.</p>
        </section>
        <script type="module">
          import { cleanAiChatMarkdown } from './converters.js';
          const inputBox = document.getElementById('inputBox');
          const outBox = document.getElementById('outBox');
          const optFmt = document.getElementById('optFmt');
          const status = document.getElementById('status');
          function run() {
            outBox.value = cleanAiChatMarkdown(inputBox.value, { format: optFmt.value });
            status.textContent = outBox.value ? 'Cleaned Markdown & normalized LaTeX locally.' : '';
          }
          document.getElementById('btnSample').addEventListener('click', () => {
            inputBox.value = 'You: Write the quadratic formula in LaTeX.\\nChatGPT: Sure! For \\\\(ax^2 + bx + c = 0\\\\), the roots are:\\n\\\\[x = \\\\frac{-b \\\\pm \\\\sqrt{b^2 - 4ac}}{2a}\\\\]\\nCopy code\\n\`\`\`python\\nprint("Ready for Obsidian")\\n\`\`\`';
            run();
          });
          inputBox.addEventListener('input', run);
          optFmt.addEventListener('change', run);
          document.getElementById('btnCopy').addEventListener('click', async () => {
            await navigator.clipboard.writeText(outBox.value);
            status.textContent = 'Copied clean Markdown to clipboard.';
          });
          document.getElementById('btnDl').addEventListener('click', () => {
            const blob = new Blob([outBox.value], { type: 'text/markdown;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'ai-chat-clean.md';
            a.click();
            status.textContent = 'Downloaded ai-chat-clean.md.';
          });
        </script>
      `,
    });
    fs.writeFileSync(path.join(toolsDir, t.file), html, 'utf-8');
  }

  // Tool 5: SVG / Image -> PNG / WebP & E-Commerce Square Pad
  {
    const t = FREE_TOOLS[4];
    const html = renderLayout({
      title: `${t.title} | Nana Studio`,
      description: t.desc,
      canonicalPath: `/tools/${t.file}`,
      isSubpage: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t.title,
        url: `${DOMAIN}/tools/${t.file}`,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      bodyHtml: `
        <section class="hero" style="padding: 36px 0 12px; text-align: left;">
          <span class="pill">Free Local Canvas Converter &middot; Zero Server Uploads</span>
          <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
          <p class="lead" style="margin-left:0;">${t.desc}</p>
        </section>
        <section class="tool-workspace">
          <div class="controls">
            <input id="filePick" type="file" accept="image/*,.svg" style="max-width:260px;" />
            <label>Output Format:
              <select id="fmt" style="width:auto;">
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
                <option value="image/jpeg">JPG</option>
              </select>
            </label>
            <label>Canvas Mode:
              <select id="padMode" style="width:auto;">
                <option value="original">Original Dimensions</option>
                <option value="1000">1000x1000 White Square Pad (E-Commerce)</option>
                <option value="1200">1200x1200 White Square Pad (HD)</option>
              </select>
            </label>
            <label>Quality: <input id="qual" type="number" min="10" max="100" value="92" style="width:74px;" />%</label>
            <button id="btnSample" class="btn btn-secondary" type="button">Load Sample SVG</button>
            <button id="btnDownload" class="btn btn-primary" type="button">Download Converted Image</button>
          </div>
          <div id="status" class="status-msg"></div>
          <div class="preview-canvas-wrap">
            <canvas id="outCanvas" width="600" height="400"></canvas>
          </div>
        </section>
        ${renderToolCta(t)}
        <section class="seo-copy">
          <h2>Privacy-First Local Image Conversion &amp; Marketplace Square Padding</h2>
          <p>Perfect for Amazon, Shopify, Etsy, and Shopee sellers who need clean 1000&times;1000 or 1200&times;1200 white-padded square product images without uploading unreleased product photos to third-party servers.</p>
        </section>
        <script>
          const canvas = document.getElementById('outCanvas');
          const ctx = canvas.getContext('2d');
          const fmtEl = document.getElementById('fmt');
          const padEl = document.getElementById('padMode');
          const qualEl = document.getElementById('qual');
          const status = document.getElementById('status');
          let loadedImg = null;
          let baseName = 'nana-converted';

          function renderCanvas() {
            if (!loadedImg) return;
            const mode = padEl.value;
            const iw = loadedImg.naturalWidth || loadedImg.width || 600;
            const ih = loadedImg.naturalHeight || loadedImg.height || 600;
            if (mode === 'original') {
              canvas.width = iw;
              canvas.height = ih;
              if (fmtEl.value === 'image/jpeg') {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, iw, ih);
              } else {
                ctx.clearRect(0, 0, iw, ih);
              }
              ctx.drawImage(loadedImg, 0, 0, iw, ih);
            } else {
              const sz = parseInt(mode, 10);
              canvas.width = sz;
              canvas.height = sz;
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(0, 0, sz, sz);
              const margin = Math.round(sz * 0.08);
              const avail = sz - margin * 2;
              const scale = Math.min(avail / iw, avail / ih);
              const dw = Math.round(iw * scale);
              const dh = Math.round(ih * scale);
              ctx.drawImage(loadedImg, Math.round((sz - dw) / 2), Math.round((sz - dh) / 2), dw, dh);
            }
            status.textContent = 'Ready: ' + canvas.width + 'x' + canvas.height + ' px (' + fmtEl.value.replace('image/', '').toUpperCase() + ').';
          }

          function loadFromUrl(url, name) {
            const img = new Image();
            img.onload = () => {
              loadedImg = img;
              baseName = name;
              renderCanvas();
            };
            img.src = url;
          }

          document.getElementById('filePick').addEventListener('change', (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => loadFromUrl(reader.result, f.name.replace(/\\.[^.]+$/, ''));
            reader.readAsDataURL(f);
          });

          document.getElementById('btnSample').addEventListener('click', () => {
            const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320"><rect width="480" height="320" rx="28" fill="#4f46e5"/><circle cx="150" cy="160" r="68" fill="#eef2ff"/><rect x="245" y="106" width="140" height="108" rx="18" fill="#ffffff" fill-opacity="0.9"/></svg>';
            loadFromUrl('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg), 'sample-badge');
          });

          [fmtEl, padEl, qualEl].forEach((el) => el.addEventListener('change', renderCanvas));
          document.getElementById('btnDownload').addEventListener('click', () => {
            if (!loadedImg) {
              status.textContent = 'Please upload an image or click Load Sample SVG first.';
              return;
            }
            const mime = fmtEl.value;
            const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
            const q = Math.max(0.1, Math.min(1, Number(qualEl.value || 92) / 100));
            const a = document.createElement('a');
            a.href = canvas.toDataURL(mime, q);
            a.download = baseName + '-' + canvas.width + 'x' + canvas.height + '.' + ext;
            a.click();
            status.textContent = 'Downloaded ' + a.download + ' locally.';
          });
        </script>
      `,
    });
    fs.writeFileSync(path.join(toolsDir, t.file), html, 'utf-8');
  }
}

function buildSeoMetadata() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    `${DOMAIN}/`,
    ...FREE_TOOLS.map((t) => `${DOMAIN}/tools/${t.file}`),
    ...PRODUCTS.map((p) => `${DOMAIN}/${p.slug}/`),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`),
    '</urlset>',
  ].join('\n');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml + '\n', 'utf-8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${DOMAIN}/sitemap.xml\n`, 'utf-8');
  fs.writeFileSync(
    path.join(DIST, '_headers'),
    `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`,
    'utf-8'
  );
  const indexNowKey = '8f4e2c9a1d7b6e3f5a0c8d2e4b6f9a1c';
  fs.writeFileSync(path.join(DIST, `${indexNowKey}.txt`), indexNowKey, 'utf-8');
}

function packZip() {
  fs.mkdirSync(RELEASE, { recursive: true });
  const zipPath = path.join(RELEASE, 'nana-studio-hub.zip');
  const py = `
import os, zipfile
dist = r"${DIST}"
out = r"${zipPath}"
count = 0
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, dirs, files in os.walk(dist):
        dirs[:] = sorted([d for d in dirs if not d.startswith(".")])
        for fn in sorted(files):
            if fn.startswith("."):
                continue
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, dist).replace("\\\\", "/")
            zf.write(full, rel)
            count += 1
print(f"ZIP_OK {out} files={count} bytes={os.path.getsize(out)}")
`;
  const out = execFileSync('python', ['-c', py], { encoding: 'utf-8' });
  console.log(out.trim());
}

function main() {
  fs.mkdirSync(DIST, { recursive: true });
  writeStylesCss();
  buildHomepage();
  buildTools();
  for (const p of PRODUCTS) {
    if (!fs.existsSync(p.sourceDir)) {
      throw new Error(`Missing product sourceDir for ${p.slug}: ${p.sourceDir}`);
    }
    copyDirClean(p.sourceDir, path.join(DIST, p.slug));
  }
  buildSeoMetadata();
  packZip();
  console.log('BUILD_OK dist ready at', DIST);
}

main();
