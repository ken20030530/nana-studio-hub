/**
 * Builds the unified Nana Studio (amiyaaa.com) static site:
 * - Official Brand Hub (dist/index.html)
 * - 12 Free Interactive Client-Side SEO Micro-Tools (dist/tools/*.html)
 * - All 7 product sub-sites (dist/<slug>/) post-processed with canonicals, JSON-LD & ecosystem nav
 * - sitemap.xml (20 canonical URLs), robots.txt, _headers, IndexNow key file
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
const INDEXNOW_KEY = '8f4e2c9a1d7b6e3f5a0c8d2e4b6f9a1c';

const PRODUCTS = [
  {
    slug: 'cellloom',
    name: 'CellLoom',
    badge: 'Chrome & Edge Extension',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'BrowserApplication',
    tagline: 'Extract HTML tables, ARIA grids & repeating cards locally to CSV, Excel (.xlsx), Markdown & JSON.',
    primaryLabel: 'Install on Chrome Web Store',
    primaryUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    secondaryLabel: 'Product Page',
    secondaryUrl: '/cellloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_qOzPNZP8ub10QcPO3pvOPOLyQsWPjsdtHqDYu2ZZn3Q',
    toolUrl: '/tools/html-table-to-csv-markdown.html',
    toolLabel: 'Free Table Converter',
    sourceDir: path.join(SCRATCH, 'cellloom-extension', 'website'),
  },
  {
    slug: 'tubeloom',
    name: 'TubeLoom',
    badge: 'Chrome & Edge Extension',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'BrowserApplication',
    tagline: 'Extract YouTube transcripts, chapters & bilingual SRT locally into Obsidian, Notion & AI prompts.',
    primaryLabel: 'Install on Chrome Web Store',
    primaryUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    secondaryLabel: 'Product Page',
    secondaryUrl: '/tubeloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_umXwIxE1GtLkeGFwjfIqJVyeubKiw4nm12aUU0mkkzH',
    toolUrl: '/tools/srt-vtt-to-markdown.html',
    toolLabel: 'Free SRT → Markdown Tool',
    sourceDir: path.join(SCRATCH, 'tubeloom-extension', 'website'),
  },
  {
    slug: 'styleloom',
    name: 'StyleLoom',
    badge: 'MV3 Side Panel Studio',
    price: '$12.99 One-Time Pro',
    priceNum: '12.99',
    category: 'DeveloperApplication',
    tagline: 'Visual CSS box-model inspector, Tailwind CSS / React JSX converter & full-page Design Token extractor.',
    primaryLabel: 'Explore StyleLoom',
    primaryUrl: '/styleloom/',
    secondaryLabel: 'Try CSS → Tailwind Free',
    secondaryUrl: '/tools/css-to-tailwind.html',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_BIbstfp87t4gzwYEeIffJey2sHHa1ValycTj32m3SWO',
    toolUrl: '/tools/css-to-tailwind.html',
    toolLabel: 'Free CSS → Tailwind Tool',
    sourceDir: path.join(SCRATCH, 'styleloom-extension', 'website'),
  },
  {
    slug: 'chatloom',
    name: 'ChatLoom',
    badge: 'MV3 AI Exporter',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'ProductivityApplication',
    tagline: 'Export ChatGPT, Claude, Gemini & DeepSeek chats to clean Markdown, LaTeX, Obsidian, Notion & Print-Clean PDF.',
    primaryLabel: 'Explore ChatLoom',
    primaryUrl: '/chatloom/',
    secondaryLabel: 'Try AI Chat Cleaner Free',
    secondaryUrl: '/tools/ai-chat-markdown-cleaner.html',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_OMEhDo7eaMXWZV3EbzIT2l9kxbeQfWRnr4KWN0pB2zy',
    toolUrl: '/tools/ai-chat-markdown-cleaner.html',
    toolLabel: 'Free AI Chat Cleaner',
    sourceDir: path.join(SCRATCH, 'chatloom-extension', 'website'),
  },
  {
    slug: 'assetloom',
    name: 'AssetLoom',
    badge: 'MV3 Asset Extractor',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'DesignApplication',
    tagline: 'Capture high-res srcset images, inline SVGs & CSS backgrounds. Batch convert PNG/WebP, 1000px square pad & ZIP.',
    primaryLabel: 'Explore AssetLoom',
    primaryUrl: '/assetloom/',
    secondaryLabel: 'Try Image Padder Free',
    secondaryUrl: '/tools/svg-to-png-webp-square-pad.html',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_3CDXrey2d8HaprWDIUZlQrysz3TjI9SWTWbNO2Z85kz',
    toolUrl: '/tools/svg-to-png-webp-square-pad.html',
    toolLabel: 'Free SVG/WebP Padder',
    sourceDir: path.join(SCRATCH, 'assetloom-extension', 'website'),
  },
  {
    slug: 'vaultloom',
    name: 'VaultLoom',
    badge: '100% Offline Web App',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'UtilitiesApplication',
    tagline: 'Privacy-first offline PDF merge/split/compress & batch image converter running strictly inside your browser.',
    primaryLabel: 'Launch VaultLoom Free',
    primaryUrl: '/vaultloom/',
    secondaryLabel: 'Offline Image Compressor',
    secondaryUrl: '/tools/image-compressor-resizer-offline.html',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_nTeEnPK4X3glEeeTqKkmXU815jJmJYPwHoMkJ03qg1q',
    toolUrl: '/tools/image-compressor-resizer-offline.html',
    toolLabel: 'Free Offline Compressor',
    sourceDir: path.join(SCRATCH, 'vaultloom-web', 'dist'),
  },
  {
    slug: 'microloom',
    name: 'MicroLoom: Node Forge',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Minimalist 60fps Canvas action-incremental game with a 26-node upgrade tree, 5 sectors & procedural synth audio.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/microloom/',
    secondaryLabel: 'Play on itch.io',
    secondaryUrl: 'https://nana-studio.itch.io/microloom-node-forge',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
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
  {
    file: 'json-to-csv-excel-markdown.html',
    title: 'Free JSON to CSV, Excel TSV & Markdown Table Converter',
    shortTitle: 'JSON → CSV, Excel & Markdown',
    desc: 'Flatten nested JSON arrays and API responses into clean UTF-8 BOM CSV, Excel TSV, and GitHub/Obsidian Markdown tables — 100% locally with zero data upload.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Scrape live web tables, ARIA grids & product cards directly to native multi-sheet Excel (.xlsx) and structured JSON in 1 click.',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'csv-to-markdown-html-json.html',
    title: 'Free CSV & Excel TSV to Markdown Table, HTML & JSON Converter',
    shortTitle: 'CSV / Excel → Markdown, HTML & JSON',
    desc: 'Paste CSV or Excel/Google Sheets tabs to generate clean GitHub/Notion Markdown tables, semantic HTML <table> markup, and auto-typed JSON arrays locally.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Extract tables straight from any webpage without copying messy HTML — includes Data Cleaning Studio and multi-page merge.',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'youtube-timestamp-chapter-formatter.html',
    title: 'Free YouTube Chapter Formatter & AI Study Prompt Builder',
    shortTitle: 'YouTube Chapters & Study Prompt',
    desc: 'Normalize messy timestamps into valid YouTube 00:00 chapters, clickable [MM:SS] Markdown jump links, and a structured AI summary prompt — zero server calls.',
    ctaName: 'TubeLoom Extension',
    ctaDesc: 'Auto-extract YouTube transcripts, chapter pills, bilingual overlays & cross-video research stashes right inside Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    ctaProductUrl: '/tubeloom/',
  },
  {
    file: 'px-to-rem-tailwind-scale.html',
    title: 'Free CSS px to rem & Tailwind Spacing / Typography Scale Converter',
    shortTitle: 'CSS px → rem & Tailwind Scale',
    desc: 'Batch-convert pixel lists or full CSS stylesheets into scalable rem units and exact Tailwind CSS spacing and typography classes in your browser.',
    ctaName: 'StyleLoom Extension',
    ctaDesc: 'Inspect live webpage typography, spacing, box model & full-page Design Tokens directly inside Chrome & Edge Side Panel.',
    ctaUrl: '/styleloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'svg-to-react-jsx-data-uri.html',
    title: 'Free SVG Minifier, Data URI & React JSX / TSX Component Converter',
    shortTitle: 'SVG → React JSX & CSS Data URI',
    desc: 'Minify raw SVG code, convert kebab-case SVG attributes into valid React TSX/JSX components, and generate ready-to-use CSS background-image Data URIs locally.',
    ctaName: 'StyleLoom & AssetLoom',
    ctaDesc: 'Capture inline SVGs (including sprite <use> symbols) from any webpage with AssetLoom or convert live UI components with StyleLoom.',
    ctaUrl: '/assetloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'markdown-to-html-print-pdf.html',
    title: 'Free Markdown to Clean Print-Ready PDF & Standalone HTML Exporter',
    shortTitle: 'Markdown → Print-Clean PDF / HTML',
    desc: 'Preview and print Markdown documents in Light, Academic Paper, or Dark themes — export crisp PDFs via browser Print or download a zero-script standalone .html file.',
    ctaName: 'ChatLoom Extension',
    ctaDesc: 'Export entire ChatGPT, Claude, Gemini & DeepSeek conversations with selective turns, LaTeX math & 3-theme Print-Clean PDF in 1 click.',
    ctaUrl: '/chatloom/',
    ctaProductUrl: '/chatloom/',
  },
  {
    file: 'image-compressor-resizer-offline.html',
    title: 'Free 100% Offline Browser Image Compressor & Resizer (PNG / WebP / JPG)',
    shortTitle: 'Offline Image Compressor & Resizer',
    desc: 'Compress and resize PNG, JPG, and WebP photos strictly inside your browser with aspect-ratio lock, quality slider, and instant byte-savings readout — zero uploads.',
    ctaName: 'VaultLoom Offline Workbench',
    ctaDesc: 'Need batch offline PDF merge/split/redaction and multi-image ZIP conversion with zero cloud uploads? Launch VaultLoom free.',
    ctaUrl: '/vaultloom/',
    ctaProductUrl: '/vaultloom/',
  },
];

function copyDirClean(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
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
.container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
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
  padding: 60px 0 40px;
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
  max-width: 840px;
}
.hero p.lead {
  font-size: 18px;
  color: var(--muted);
  max-width: 700px;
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
  margin-top: 26px;
  font-size: 13px;
  color: var(--muted);
  font-weight: 500;
}
section.block { padding: 34px 0 46px; }
.section-head { margin-bottom: 22px; }
.section-head h2 { font-size: 28px; letter-spacing: -0.02em; margin: 0 0 6px; }
.section-head p { margin: 0; color: var(--muted); }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 18px;
}
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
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
.card h3 { margin: 0; font-size: 19px; letter-spacing: -0.01em; }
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
textarea, input[type="text"], input[type="url"], input[type="number"], select {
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
.related-tools { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px; }
.related-tools a {
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 8px;
  background: var(--surface-alt);
  color: var(--text);
  border: 1px solid var(--border);
}
.related-tools a:hover { border-color: var(--indigo-border); background: var(--indigo-soft); text-decoration: none; }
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
.preview-iframe { width: 100%; min-height: 300px; border: 1px solid var(--border); border-radius: 10px; background: #fff; }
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
        <a href="${homeHref}#tools">12 Free Tools</a>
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
    const isExtSecondary = /^https?:\/\//.test(p.secondaryUrl);
    const secondaryHref = isExtSecondary ? p.secondaryUrl : `.${p.secondaryUrl}`;
    const target1 = isExtPrimary ? ' target="_blank" rel="noopener noreferrer"' : '';
    const target2 = isExtSecondary ? ' target="_blank" rel="noopener noreferrer"' : '';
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
    title: 'Nana Studio (amiyaaa.com) — 12 Free Local Browser Tools & Privacy Extensions',
    description:
      '12 free 100% local online developer & creator converters (HTML/JSON/CSV to Markdown, SRT/YouTube chapters, CSS to Tailwind, px to rem, SVG to React JSX, offline image compressor) plus Chrome/Edge extensions and offline PDF workbench.',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Nana Studio',
      url: `${DOMAIN}/`,
      email: 'ku123912399asb@gmail.com',
      description: 'Privacy-first local browser extensions, offline web workbenches, and 12 free developer utilities.',
    },
    bodyHtml: `
      <section class="hero">
        <span class="pill">100% Local Browser Execution &middot; Zero Cloud Uploads &middot; No Subscriptions</span>
        <h1>12 Free Local Browser Tools &amp; Privacy-First Extensions</h1>
        <p class="lead">
          Nana Studio builds fast, lightweight Chrome &amp; Edge extensions and offline web utilities that run strictly inside your browser — with optional one-time Pro unlocks instead of recurring fees.
        </p>
        <div class="btn-row">
          <a class="btn btn-primary" href="#tools">Try 12 Free Online Tools</a>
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
          <h2>12 Free Interactive Browser Tools</h2>
          <p>Zero-upload converters and utilities running directly in your tab — no account required.</p>
        </div>
        <div class="grid">${toolCards}</div>
      </section>

      <section id="products" class="block">
        <div class="section-head">
          <h2>Nana Studio Extensions, Offline Web Apps &amp; Games</h2>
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
  const relatedLinks = FREE_TOOLS.filter((o) => o.file !== tool.file)
    .slice(0, 6)
    .map((o) => `<a href="./${o.file}">${o.shortTitle}</a>`)
    .join('\n');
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
    <section class="seo-copy" style="margin-top:0;">
      <h3>More Free 100% Local Browser Tools on Nana Studio</h3>
      <div class="related-tools">${relatedLinks}</div>
    </section>
  `;
}

function writeToolPage(toolsDir, t, appCategory, innerHtml) {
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
      applicationCategory: appCategory,
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    bodyHtml: innerHtml,
  });
  fs.writeFileSync(path.join(toolsDir, t.file), html, 'utf-8');
}

function buildTools() {
  const toolsDir = path.join(DIST, 'tools');
  fs.mkdirSync(toolsDir, { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src', 'converters.mjs'), path.join(toolsDir, 'converters.js'));

  // 1. HTML Table / TSV -> CSV & Markdown
  {
    const t = FREE_TOOLS[0];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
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
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last.markdown) run(); await navigator.clipboard.writeText(last.markdown); status.textContent = 'Copied Markdown table.'; });
        document.getElementById('btnCopyTsv').addEventListener('click', async () => { if (!last.tsv) run(); await navigator.clipboard.writeText(last.tsv); status.textContent = 'Copied TSV for Excel / Google Sheets.'; });
        document.getElementById('btnDownloadCsv').addEventListener('click', () => {
          if (!last.csv) run();
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.csv], { type: 'text/csv;charset=utf-8' }));
          a.download = 'table-export.csv';
          a.click();
          status.textContent = 'Downloaded table-export.csv (UTF-8 BOM).';
        });
      </script>
    `);
  }

  // 2. SRT / VTT -> Markdown
  {
    const t = FREE_TOOLS[1];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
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
        document.getElementById('filePick').addEventListener('change', async (e) => { const f = e.target.files?.[0]; if (!f) return; inputBox.value = await f.text(); run(); });
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = '1\\n00:00:02,000 --> 00:00:06,000\\nWelcome to local-first browser apps.\\n\\n2\\n00:01:15,000 --> 00:01:20,000\\nExport clean Markdown directly to Obsidian or Notion.';
          run();
        });
        [inputBox, optTs, optFmt].forEach((el) => el.addEventListener('input', run));
        optFmt.addEventListener('change', run);
        document.getElementById('btnCopy').addEventListener('click', async () => { await navigator.clipboard.writeText(outBox.value); status.textContent = 'Copied transcript.'; });
        document.getElementById('btnDl').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([outBox.value], { type: 'text/markdown;charset=utf-8' }));
          a.download = 'transcript-notes.md';
          a.click();
          status.textContent = 'Downloaded transcript-notes.md.';
        });
      </script>
    `);
  }

  // 3. CSS -> Tailwind & JSX
  {
    const t = FREE_TOOLS[2];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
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
            <textarea id="inputBox" placeholder="display: flex;&#10;align-items: center;&#10;gap: 12px;&#10;padding: 16px 24px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Tailwind Classes &amp; JSX Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { cssToTailwind } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = { classString: '', jsxSnippet: '', classes: [], unmapped: [] };
        function run() {
          last = cssToTailwind(inputBox.value);
          outBox.value = last.classes.length
            ? '/* Tailwind Classes */\\n' + last.classString + '\\n\\n/* HTML */\\n' + last.htmlSnippet + '\\n\\n/* React JSX */\\n' + last.jsxSnippet + (last.unmapped.length ? '\\n\\n/* Unmapped */\\n' + last.unmapped.join(';\\n') : '')
            : '';
          status.textContent = last.classes.length ? 'Mapped ' + last.classes.length + ' Tailwind utilities.' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = '.card {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 20px 24px;\\n  background-color: #ffffff;\\n  color: #0f172a;\\n  border-radius: 16px;\\n  box-shadow: 0 4px 12px rgba(0,0,0,0.08);\\n}';
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyCls').addEventListener('click', async () => { await navigator.clipboard.writeText(last.classString); status.textContent = 'Copied Tailwind classes.'; });
        document.getElementById('btnCopyJsx').addEventListener('click', async () => { await navigator.clipboard.writeText(last.jsxSnippet); status.textContent = 'Copied React JSX snippet.'; });
      </script>
    `);
  }

  // 4. AI Chat Markdown & LaTeX Cleaner
  {
    const t = FREE_TOOLS[3];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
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
          inputBox.value = 'You: Write the quadratic formula in LaTeX.\\nChatGPT: For \\\\(ax^2 + bx + c = 0\\\\):\\n\\\\[x = \\\\frac{-b \\\\pm \\\\sqrt{b^2 - 4ac}}{2a}\\\\]\\nCopy code\\n\`\`\`python\\nprint("Ready")\\n\`\`\`';
          run();
        });
        inputBox.addEventListener('input', run);
        optFmt.addEventListener('change', run);
        document.getElementById('btnCopy').addEventListener('click', async () => { await navigator.clipboard.writeText(outBox.value); status.textContent = 'Copied clean Markdown.'; });
        document.getElementById('btnDl').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([outBox.value], { type: 'text/markdown;charset=utf-8' }));
          a.download = 'ai-chat-clean.md';
          a.click();
          status.textContent = 'Downloaded ai-chat-clean.md.';
        });
      </script>
    `);
  }

  // 5. SVG / Image -> PNG / WebP & Square Pad
  {
    const t = FREE_TOOLS[4];
    writeToolPage(toolsDir, t, 'MultimediaApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Local Canvas Converter &middot; Zero Server Uploads</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" accept="image/*,.svg" style="max-width:260px;" />
          <label>Format:
            <select id="fmt" style="width:auto;">
              <option value="image/png">PNG</option>
              <option value="image/webp">WebP</option>
              <option value="image/jpeg">JPG</option>
            </select>
          </label>
          <label>Canvas Mode:
            <select id="padMode" style="width:auto;">
              <option value="original">Original Dimensions</option>
              <option value="1000">1000x1000 White Square Pad</option>
              <option value="1200">1200x1200 White Square Pad</option>
            </select>
          </label>
          <label>Quality: <input id="qual" type="number" min="10" max="100" value="92" style="width:74px;" />%</label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample SVG</button>
          <button id="btnDownload" class="btn btn-primary" type="button">Download Converted Image</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="preview-canvas-wrap"><canvas id="outCanvas" width="600" height="400"></canvas></div>
      </section>
      ${renderToolCta(t)}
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
            canvas.width = iw; canvas.height = ih;
            if (fmtEl.value === 'image/jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, iw, ih); } else { ctx.clearRect(0, 0, iw, ih); }
            ctx.drawImage(loadedImg, 0, 0, iw, ih);
          } else {
            const sz = parseInt(mode, 10);
            canvas.width = sz; canvas.height = sz;
            ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, sz, sz);
            const margin = Math.round(sz * 0.08);
            const avail = sz - margin * 2;
            const scale = Math.min(avail / iw, avail / ih);
            const dw = Math.round(iw * scale); const dh = Math.round(ih * scale);
            ctx.drawImage(loadedImg, Math.round((sz - dw) / 2), Math.round((sz - dh) / 2), dw, dh);
          }
          status.textContent = 'Ready: ' + canvas.width + 'x' + canvas.height + ' px (' + fmtEl.value.replace('image/', '').toUpperCase() + ').';
        }
        function loadFromUrl(url, name) { const img = new Image(); img.onload = () => { loadedImg = img; baseName = name; renderCanvas(); }; img.src = url; }
        document.getElementById('filePick').addEventListener('change', (e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => loadFromUrl(r.result, f.name.replace(/\\.[^.]+$/, '')); r.readAsDataURL(f); });
        document.getElementById('btnSample').addEventListener('click', () => {
          const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320"><rect width="480" height="320" rx="28" fill="#4f46e5"/><circle cx="150" cy="160" r="68" fill="#eef2ff"/><rect x="245" y="106" width="140" height="108" rx="18" fill="#ffffff" fill-opacity="0.9"/></svg>';
          loadFromUrl('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg), 'sample-badge');
        });
        [fmtEl, padEl, qualEl].forEach((el) => el.addEventListener('change', renderCanvas));
        document.getElementById('btnDownload').addEventListener('click', () => {
          if (!loadedImg) { status.textContent = 'Please upload an image or click Load Sample SVG first.'; return; }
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
    `);
  }

  // 6. JSON -> CSV, Excel TSV & Markdown
  {
    const t = FREE_TOOLS[5];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free API &amp; Data Converter &middot; Flattens Nested JSON</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Nested JSON</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown Table</button>
          <button id="btnCopyTsv" class="btn btn-secondary" type="button">Copy TSV for Excel</button>
          <button id="btnDlCsv" class="btn btn-secondary" type="button">Download UTF-8 CSV</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste JSON Array or API Object</span></div>
            <textarea id="inputBox" placeholder='[{"name":"CellLoom","pricing":{"pro":9.99}}]'></textarea>
          </div>
          <div>
            <div class="field-label"><span>Markdown Table Output</span></div>
            <textarea id="mdOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Flattened CSV Output</span></div>
          <textarea id="csvOut" readonly style="min-height:140px;"></textarea>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { jsonToCsvAndMarkdown } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const mdOut = document.getElementById('mdOut');
        const csvOut = document.getElementById('csvOut');
        const status = document.getElementById('status');
        let last = { csv: '', tsv: '', markdown: '', error: '' };
        function run() {
          last = jsonToCsvAndMarkdown(inputBox.value);
          if (last.error) { status.textContent = last.error; return; }
          mdOut.value = last.markdown;
          csvOut.value = last.csv.replace(/^\\uFEFF/, '');
          status.textContent = last.headers.length ? 'Flattened ' + last.rows.length + ' JSON rows x ' + last.headers.length + ' columns.' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = JSON.stringify([
            { product: 'CellLoom', category: 'Extension', pricing: { free: true, proUsd: 9.99 } },
            { product: 'StyleLoom', category: 'Extension', pricing: { free: true, proUsd: 12.99 } }
          ], null, 2);
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { await navigator.clipboard.writeText(last.markdown); status.textContent = 'Copied Markdown table.'; });
        document.getElementById('btnCopyTsv').addEventListener('click', async () => { await navigator.clipboard.writeText(last.tsv); status.textContent = 'Copied TSV for Excel / Sheets.'; });
        document.getElementById('btnDlCsv').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.csv], { type: 'text/csv;charset=utf-8' }));
          a.download = 'json-flattened.csv';
          a.click();
          status.textContent = 'Downloaded json-flattened.csv.';
        });
      </script>
    `);
  }

  // 7. CSV / Excel TSV -> Markdown, HTML & JSON
  {
    const t = FREE_TOOLS[6];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Spreadsheet Utility &middot; Zero Uploads</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample CSV</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown</button>
          <button id="btnCopyHtml" class="btn btn-secondary" type="button">Copy HTML &lt;table&gt;</button>
          <button id="btnCopyJson" class="btn btn-secondary" type="button">Copy Typed JSON</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste CSV or Excel / Sheets Rows (TSV)</span></div>
            <textarea id="inputBox" placeholder="Metric,Q1,Q2&#10;Users,120,450"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Markdown / HTML / JSON Preview</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { csvOrTsvToMarkdownHtmlJson } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = { markdown: '', htmlTable: '', jsonString: '[]', headers: [], rows: [] };
        function run() {
          last = csvOrTsvToMarkdownHtmlJson(inputBox.value);
          outBox.value = last.headers.length
            ? '### Markdown\\n' + last.markdown + '\\n\\n### HTML\\n' + last.htmlTable + '\\n\\n### Typed JSON\\n' + last.jsonString
            : '';
          status.textContent = last.headers.length ? 'Parsed ' + last.rows.length + ' data rows locally.' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = 'Product,Price,LocalOnly\\nCellLoom,9.99,true\\nTubeLoom,9.99,true\\nStyleLoom,12.99,true';
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { await navigator.clipboard.writeText(last.markdown); status.textContent = 'Copied Markdown table.'; });
        document.getElementById('btnCopyHtml').addEventListener('click', async () => { await navigator.clipboard.writeText(last.htmlTable); status.textContent = 'Copied HTML table.'; });
        document.getElementById('btnCopyJson').addEventListener('click', async () => { await navigator.clipboard.writeText(last.jsonString); status.textContent = 'Copied typed JSON.'; });
      </script>
    `);
  }

  // 8. YouTube Timestamp Chapter Formatter & AI Study Prompt Builder
  {
    const t = FREE_TOOLS[7];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free YouTube Creator &amp; Study Utility</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="urlBox" type="url" placeholder="Optional YouTube URL (https://www.youtube.com/watch?v=...)" style="max-width:420px;" />
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Timestamps</button>
          <button id="btnCopyCh" class="btn btn-primary" type="button">Copy YouTube Chapters</button>
          <button id="btnCopyMd" class="btn btn-secondary" type="button">Copy Clickable Markdown</button>
          <button id="btnCopyPrompt" class="btn btn-secondary" type="button">Copy AI Study Prompt</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Rough Timestamps &amp; Topic Labels</span></div>
            <textarea id="inputBox" placeholder="0:45 Key Architecture&#10;3:20 Live Demo&#10;8:10 Final Takeaways"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Formatted Chapters, Links &amp; AI Prompt</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { formatYoutubeChaptersAndPrompt } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const urlBox = document.getElementById('urlBox');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = { youtubeChapters: '', clickableMarkdown: '', studyPrompt: '', count: 0 };
        function run() {
          last = formatYoutubeChaptersAndPrompt(inputBox.value, urlBox.value);
          outBox.value = last.count
            ? '=== YouTube Description Chapters ===\\n' + last.youtubeChapters + '\\n\\n=== Obsidian / Notion Links ===\\n' + last.clickableMarkdown + '\\n\\n=== 1-Click AI Study Prompt ===\\n' + last.studyPrompt
            : '';
          status.textContent = last.count ? 'Formatted ' + last.count + ' chapters (auto-ensured 00:00 Intro).' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          urlBox.value = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
          inputBox.value = '0:35 Why Local-First Browser Tools Win\\n4:12 Manifest V3 Side Panel Architecture\\n11:05 Zero-Backend SEO Growth Strategy';
          run();
        });
        [inputBox, urlBox].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyCh').addEventListener('click', async () => { await navigator.clipboard.writeText(last.youtubeChapters); status.textContent = 'Copied YouTube chapters.'; });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { await navigator.clipboard.writeText(last.clickableMarkdown); status.textContent = 'Copied clickable Markdown.'; });
        document.getElementById('btnCopyPrompt').addEventListener('click', async () => { await navigator.clipboard.writeText(last.studyPrompt); status.textContent = 'Copied AI study prompt.'; });
      </script>
    `);
  }

  // 9. CSS px -> rem & Tailwind Scale Converter
  {
    const t = FREE_TOOLS[8];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free CSS &amp; Tailwind Calculator</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Root Base Font Size: <input id="basePx" type="number" min="8" max="32" value="16" style="width:74px;" />px</label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample CSS</button>
          <button id="btnCopyCss" class="btn btn-primary" type="button">Copy Converted rem CSS</button>
          <button id="btnCopyTable" class="btn btn-secondary" type="button">Copy Tailwind Scale Table</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste CSS or Pixel Values (e.g. 12, 16, 24, 32)</span></div>
            <textarea id="inputBox" placeholder="font-size: 18px;&#10;padding: 16px 24px;&#10;gap: 12px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Converted REM &amp; Tailwind Mapping</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { pxToRemAndTailwind } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const basePx = document.getElementById('basePx');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = { convertedCss: '', tableMarkdown: '', count: 0 };
        function run() {
          last = pxToRemAndTailwind(inputBox.value, Number(basePx.value || 16));
          outBox.value = last.count ? last.convertedCss + '\\n\\n' + last.tableMarkdown : '';
          status.textContent = last.count ? 'Converted ' + last.count + ' pixel values using ' + basePx.value + 'px root.' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = '.panel {\\n  font-size: 14px;\\n  padding: 16px 24px;\\n  gap: 12px;\\n  border-radius: 12px;\\n}';
          run();
        });
        [inputBox, basePx].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyCss').addEventListener('click', async () => { await navigator.clipboard.writeText(last.convertedCss); status.textContent = 'Copied rem CSS.'; });
        document.getElementById('btnCopyTable').addEventListener('click', async () => { await navigator.clipboard.writeText(last.tableMarkdown); status.textContent = 'Copied Tailwind mapping table.'; });
      </script>
    `);
  }

  // 10. SVG Minifier, Data URI & React JSX/TSX Component Converter
  {
    const t = FREE_TOOLS[9];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free SVG → React TSX &amp; Data URI Converter</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Component Name: <input id="compName" type="text" value="BrandIcon" style="width:160px;" /></label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample SVG</button>
          <button id="btnCopyJsx" class="btn btn-primary" type="button">Copy React TSX</button>
          <button id="btnCopyCss" class="btn btn-secondary" type="button">Copy CSS Data URI</button>
          <button id="btnCopyMin" class="btn btn-secondary" type="button">Copy Minified SVG</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Raw &lt;svg&gt; Markup</span></div>
            <textarea id="inputBox" placeholder='<svg viewBox="0 0 24 24" stroke-width="2">...</svg>'></textarea>
          </div>
          <div>
            <div class="field-label"><span>React TSX Component &amp; Data URI Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { svgToJsxAndDataUri } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const compName = document.getElementById('compName');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = { minifiedSvg: '', dataUri: '', cssBg: '', jsxComponent: '' };
        function run() {
          last = svgToJsxAndDataUri(inputBox.value, compName.value);
          outBox.value = last.jsxComponent
            ? '/* React TSX Component */\\n' + last.jsxComponent + '\\n\\n/* CSS Data URI */\\n' + last.cssBg + '\\n\\n/* Minified SVG */\\n' + last.minifiedSvg
            : '';
          status.textContent = last.minifiedSvg ? 'Minified to ' + last.minifiedSvg.length + ' chars & mapped React camelCase props.' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = '<!-- Sample Icon -->\\n<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-check"><path fill-rule="evenodd" d="M20 6L9 17l-5-5"/></svg>';
          run();
        });
        [inputBox, compName].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyJsx').addEventListener('click', async () => { await navigator.clipboard.writeText(last.jsxComponent); status.textContent = 'Copied React TSX component.'; });
        document.getElementById('btnCopyCss').addEventListener('click', async () => { await navigator.clipboard.writeText(last.cssBg); status.textContent = 'Copied CSS Data URI.'; });
        document.getElementById('btnCopyMin').addEventListener('click', async () => { await navigator.clipboard.writeText(last.minifiedSvg); status.textContent = 'Copied minified SVG.'; });
      </script>
    `);
  }

  // 11. Markdown -> Clean Print-Ready PDF & Standalone HTML
  {
    const t = FREE_TOOLS[10];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Print-Clean Markdown Studio &middot; Zero Scripts Export</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Theme:
            <select id="themeSel" style="width:auto;">
              <option value="academic">Academic Paper</option>
              <option value="light">Clean Light</option>
              <option value="dark">Dark Mode</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Markdown</button>
          <button id="btnPrint" class="btn btn-primary" type="button">Print / Save as PDF</button>
          <button id="btnDlHtml" class="btn btn-secondary" type="button">Download Standalone .html</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Markdown Content</span></div>
            <textarea id="inputBox" placeholder="# Research Summary&#10;&#10;- Bullet point&#10;> Key insight"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Live Print-Clean Preview</span></div>
            <iframe id="previewFrame" class="preview-iframe" title="Print preview"></iframe>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { markdownToCleanHtml } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const themeSel = document.getElementById('themeSel');
        const previewFrame = document.getElementById('previewFrame');
        const status = document.getElementById('status');
        let lastHtml = '';
        function run() {
          lastHtml = markdownToCleanHtml(inputBox.value, themeSel.value);
          previewFrame.srcdoc = lastHtml;
          status.textContent = inputBox.value.trim() ? 'Rendered print-ready HTML (' + themeSel.value + ' theme).' : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = '# Local-First Architecture Brief\\n\\n> Zero cloud uploads, instant speed, predictable one-time pricing.\\n\\n## Core Benefits\\n- **Privacy**: sensitive text never leaves the browser\\n- **Speed**: sub-millisecond rendering\\n\\n\`\`\`ts\\nexport const localFirst = true;\\n\`\`\`';
          run();
        });
        inputBox.addEventListener('input', run);
        themeSel.addEventListener('change', run);
        document.getElementById('btnPrint').addEventListener('click', () => {
          if (!lastHtml) run();
          previewFrame.contentWindow?.focus();
          previewFrame.contentWindow?.print();
        });
        document.getElementById('btnDlHtml').addEventListener('click', () => {
          if (!lastHtml) run();
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([lastHtml], { type: 'text/html;charset=utf-8' }));
          a.download = 'print-clean-document.html';
          a.click();
          status.textContent = 'Downloaded print-clean-document.html.';
        });
      </script>
    `);
  }

  // 12. 100% Offline Browser Image Compressor & Resizer
  {
    const t = FREE_TOOLS[11];
    writeToolPage(toolsDir, t, 'MultimediaApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">100% Offline Image Compressor &middot; Zero Server Uploads</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" accept="image/*" style="max-width:260px;" />
          <label>Format:
            <select id="fmt" style="width:auto;">
              <option value="image/webp">WebP (Smallest)</option>
              <option value="image/jpeg">JPG</option>
              <option value="image/png">PNG</option>
            </select>
          </label>
          <label>Max Width: <input id="maxW" type="number" min="64" max="6000" value="1600" style="width:92px;" />px</label>
          <label>Quality: <input id="qual" type="number" min="10" max="100" value="82" style="width:74px;" />%</label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Photo</button>
          <button id="btnDownload" class="btn btn-primary" type="button">Download Compressed Image</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="preview-canvas-wrap"><canvas id="outCanvas" width="600" height="360"></canvas></div>
      </section>
      ${renderToolCta(t)}
      <script>
        const canvas = document.getElementById('outCanvas');
        const ctx = canvas.getContext('2d');
        const fmtEl = document.getElementById('fmt');
        const maxWEl = document.getElementById('maxW');
        const qualEl = document.getElementById('qual');
        const status = document.getElementById('status');
        let loadedImg = null;
        let origBytes = 0;
        let baseName = 'compressed-image';
        let lastBlob = null;

        function compress() {
          if (!loadedImg) return;
          const iw = loadedImg.naturalWidth || loadedImg.width;
          const ih = loadedImg.naturalHeight || loadedImg.height;
          const maxW = Math.max(64, Number(maxWEl.value || 1600));
          const scale = iw > maxW ? maxW / iw : 1;
          const dw = Math.max(1, Math.round(iw * scale));
          const dh = Math.max(1, Math.round(ih * scale));
          canvas.width = dw; canvas.height = dh;
          if (fmtEl.value === 'image/jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, dw, dh); } else { ctx.clearRect(0, 0, dw, dh); }
          ctx.drawImage(loadedImg, 0, 0, dw, dh);
          const q = Math.max(0.1, Math.min(1, Number(qualEl.value || 82) / 100));
          canvas.toBlob((blob) => {
            if (!blob) return;
            lastBlob = blob;
            const kbOut = (blob.size / 1024).toFixed(1);
            if (origBytes > 0) {
              const kbIn = (origBytes / 1024).toFixed(1);
              const pct = Math.round((1 - blob.size / origBytes) * 100);
              status.textContent = 'Compressed ' + dw + 'x' + dh + ' px: ' + kbIn + ' KB -> ' + kbOut + ' KB (' + (pct >= 0 ? '-' + pct + '% saved' : '+' + Math.abs(pct) + '%') + ').';
            } else {
              status.textContent = 'Ready: ' + dw + 'x' + dh + ' px (' + kbOut + ' KB).';
            }
          }, fmtEl.value, q);
        }

        document.getElementById('filePick').addEventListener('change', (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          origBytes = f.size;
          baseName = f.name.replace(/\\.[^.]+$/, '');
          const img = new Image();
          img.onload = () => { loadedImg = img; compress(); };
          img.src = URL.createObjectURL(f);
        });
        document.getElementById('btnSample').addEventListener('click', () => {
          const c = document.createElement('canvas'); c.width = 1600; c.height = 1000;
          const g = c.getContext('2d');
          const grad = g.createLinearGradient(0, 0, 1600, 1000);
          grad.addColorStop(0, '#4f46e5'); grad.addColorStop(1, '#059669');
          g.fillStyle = grad; g.fillRect(0, 0, 1600, 1000);
          g.fillStyle = 'rgba(255,255,255,0.22)';
          for (let i = 0; i < 18; i++) g.fillRect(80 * i, 120 + (i % 4) * 180, 220, 140);
          c.toBlob((b) => {
            origBytes = b.size; baseName = 'sample-banner';
            const img = new Image(); img.onload = () => { loadedImg = img; compress(); };
            img.src = URL.createObjectURL(b);
          }, 'image/png');
        });
        [fmtEl, maxWEl, qualEl].forEach((el) => el.addEventListener('change', compress));
        document.getElementById('btnDownload').addEventListener('click', () => {
          if (!lastBlob) { status.textContent = 'Select an image or click Load Sample Photo first.'; return; }
          const ext = fmtEl.value === 'image/png' ? 'png' : fmtEl.value === 'image/webp' ? 'webp' : 'jpg';
          const a = document.createElement('a');
          a.href = URL.createObjectURL(lastBlob);
          a.download = baseName + '-compressed.' + ext;
          a.click();
          status.textContent = 'Downloaded ' + a.download + ' locally.';
        });
      </script>
    `);
  }
}

function postProcessProductSubsites() {
  for (const p of PRODUCTS) {
    const dir = path.join(DIST, p.slug);
    for (const entry of fs.readdirSync(dir)) {
      if (!entry.endsWith('.html')) continue;
      const fullPath = path.join(dir, entry);
      let html = fs.readFileSync(fullPath, 'utf-8');

      // 1. Rewrite any stale ken20030530.github.io/<slug> URLs (full or bare) to amiyaaa.com/<slug>
      const ghRe = new RegExp(`https://ken20030530\\.github\\.io/${p.slug}/?`, 'gi');
      html = html.replace(ghRe, `${DOMAIN}/${p.slug}/`);
      const ghBareRe = new RegExp(`ken20030530\\.github\\.io/${p.slug}/?`, 'gi');
      html = html.replace(ghBareRe, `amiyaaa.com/${p.slug}/`);

      // 2. Ensure exact canonical link on every sub-page
      const canonicalHref = entry === 'index.html' ? `${DOMAIN}/${p.slug}/` : `${DOMAIN}/${p.slug}/${entry}`;
      if (!/<link\s+[^>]*rel=["']canonical["']/i.test(html)) {
        html = html.replace(/<\/head>/i, `  <link rel="canonical" href="${canonicalHref}" />\n</head>`);
      }

      // 3. Inject SoftwareApplication / VideoGame JSON-LD & OpenGraph on <slug>/index.html if missing
      if (entry === 'index.html') {
        if (!/property=["']og:url["']/i.test(html)) {
          const ogTags = [
            `  <meta property="og:type" content="website" />`,
            `  <meta property="og:url" content="${canonicalHref}" />`,
            `  <meta property="og:site_name" content="Nana Studio" />`,
          ].join('\n');
          html = html.replace(/<\/head>/i, `${ogTags}\n</head>`);
        }
        if (!/application\/ld\+json/i.test(html)) {
          const ld = {
            '@context': 'https://schema.org',
            '@type': p.slug === 'microloom' ? 'VideoGame' : 'SoftwareApplication',
            name: p.name,
            applicationCategory: p.category,
            operatingSystem: 'Chrome, Edge, Web',
            url: canonicalHref,
            description: p.tagline,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Nana Studio',
              url: `${DOMAIN}/`,
            },
          };
          html = html.replace(
            /<\/head>/i,
            `  <script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`
          );
        }

        // 4. Inject sleek Nana Studio top ecosystem navigation bar on utility product pages
        if (p.slug !== 'microloom' && !html.includes('data-nana-eco-bar')) {
          const ecoBar = `<div data-nana-eco-bar style="background:#0f172a;color:#e2e8f0;font-size:12.5px;padding:7px 16px;display:flex;justify-content:center;align-items:center;gap:16px;flex-wrap:wrap;font-family:Inter,-apple-system,sans-serif;">
  <a href="https://amiyaaa.com/" style="color:#ffffff;font-weight:700;text-decoration:none;">&larr; Nana Studio (amiyaaa.com)</a>
  <span style="opacity:0.4;">|</span>
  <a href="https://amiyaaa.com/#tools" style="color:#a5b4fc;text-decoration:none;">12 Free Online Tools</a>
  ${p.toolUrl ? `<span style="opacity:0.4;">|</span><a href="https://amiyaaa.com${p.toolUrl}" style="color:#6ee7b7;font-weight:600;text-decoration:none;">Try ${p.toolLabel} &rarr;</a>` : ''}
</div>`;
          html = html.replace(/<body([^>]*)>/i, `<body$1>\n${ecoBar}`);
        }
      }

      fs.writeFileSync(fullPath, html, 'utf-8');
    }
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
  fs.writeFileSync(path.join(DIST, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf-8');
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
  postProcessProductSubsites();
  buildSeoMetadata();
  packZip();
  console.log('BUILD_OK dist ready at', DIST);
}

main();
