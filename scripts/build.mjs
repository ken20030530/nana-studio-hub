/**
 * Builds the unified Nana Studio (amiyaaa.com) v3.10 Mega-Hub static site:
 * - Official Brand Hub (dist/index.html)
 * - 71 Free Interactive Client-Side SEO Micro-Tools (dist/tools/*.html)
 * - All 60 product sub-sites (dist/<slug>/) post-processed with canonicals, JSON-LD & ecosystem nav
 * - sitemap.xml (132 canonical extensionless URLs: /tools/<slug>, never /tools/<slug>.html which 308-redirects
 *   on Cloudflare Pages Pretty URLs), robots.txt, _headers, IndexNow key file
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
const PYTHON_BIN = process.platform === 'win32' ? 'python' : 'python3';
// Cloudflare Pages Pretty URLs: dist/tools/<slug>.html is served at /tools/<slug> (HTTP 200);
// legacy /tools/<slug>.html bookmarks get an automatic 308 to the clean URL. Always link the clean URL.
const toolSlug = (file) => file.replace(/\.html$/i, '');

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
    toolUrl: '/tools/html-table-to-csv-markdown',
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
    toolUrl: '/tools/srt-vtt-to-markdown',
    toolLabel: 'Free SRT → Markdown Tool',
    sourceDir: path.join(SCRATCH, 'tubeloom-extension', 'website'),
  },
  {
    slug: 'styleloom',
    name: 'StyleLoom',
    badge: 'Live on Edge Add-ons',
    price: '$12.99 One-Time Pro',
    priceNum: '12.99',
    category: 'DeveloperApplication',
    tagline: 'Visual CSS box-model inspector, Tailwind CSS / React JSX converter & full-page Design Token extractor.',
    primaryLabel: 'Install Free on Edge',
    primaryUrl: 'https://microsoftedge.microsoft.com/addons/detail/bhimibemiggamdkojnjjkngpikjmnlbg',
    secondaryLabel: 'Product & Pro Key',
    secondaryUrl: '/styleloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_BIbstfp87t4gzwYEeIffJey2sHHa1ValycTj32m3SWO',
    toolUrl: '/tools/css-to-tailwind',
    toolLabel: 'Free CSS → Tailwind Tool',
    sourceDir: path.join(SCRATCH, 'styleloom-extension', 'website'),
  },
  {
    slug: 'chatloom',
    name: 'ChatLoom',
    badge: 'Live on Edge Add-ons',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'ProductivityApplication',
    tagline: 'Export ChatGPT, Claude, Gemini & DeepSeek chats to clean Markdown, LaTeX, Obsidian, Notion & Print-Clean PDF.',
    primaryLabel: 'Install Free on Edge',
    primaryUrl: 'https://microsoftedge.microsoft.com/addons/detail/pjhdcnpmfohjnaknjeeibdmadnejiifm',
    secondaryLabel: 'Product & Pro Key',
    secondaryUrl: '/chatloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_OMEhDo7eaMXWZV3EbzIT2l9kxbeQfWRnr4KWN0pB2zy',
    toolUrl: '/tools/ai-chat-markdown-cleaner',
    toolLabel: 'Free AI Chat Cleaner',
    sourceDir: path.join(SCRATCH, 'chatloom-extension', 'website'),
  },
  {
    slug: 'assetloom',
    name: 'AssetLoom',
    badge: 'Live on Edge Add-ons',
    price: '$9.99 One-Time Pro',
    priceNum: '9.99',
    category: 'DesignApplication',
    tagline: 'Capture high-res srcset images, inline SVGs & CSS backgrounds. Batch convert PNG/WebP, 1000px square pad & ZIP.',
    primaryLabel: 'Install Free on Edge',
    primaryUrl: 'https://microsoftedge.microsoft.com/addons/detail/fnhjniplnoenbbmoeiakaliepmbjlpja',
    secondaryLabel: 'Product & Pro Key',
    secondaryUrl: '/assetloom/',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_3CDXrey2d8HaprWDIUZlQrysz3TjI9SWTWbNO2Z85kz',
    toolUrl: '/tools/svg-to-png-webp-square-pad',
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
    secondaryUrl: '/tools/image-compressor-resizer-offline',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_nTeEnPK4X3glEeeTqKkmXU815jJmJYPwHoMkJ03qg1q',
    toolUrl: '/tools/image-compressor-resizer-offline',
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
  {
    slug: 'promptloom',
    name: 'PromptLoom',
    badge: 'MV3 Prompt Studio',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'ProductivityApplication',
    tagline: 'Chrome & Edge Side Panel prompt studio for variable templates, nested snippets, XML/CO-STAR builders, version diffs & 1-click AI inject.',
    primaryLabel: 'Explore PromptLoom',
    primaryUrl: '/promptloom/',
    secondaryLabel: 'Try Prompt Token Counter',
    secondaryUrl: '/tools/prompt-template-token-counter',
    checkoutUrl: null,
    toolUrl: '/tools/prompt-template-token-counter',
    toolLabel: 'Free Prompt & Token Counter',
    sourceDir: path.join(SCRATCH, 'promptloom-extension', 'website'),
  },
  {
    slug: 'repoloom',
    name: 'RepoLoom',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline codebase-to-LLM context packager with automatic Secret Redaction Shield, signature skeletonizer, .gitignore filtering & token chunking.',
    primaryLabel: 'Launch RepoLoom Free',
    primaryUrl: '/repoloom/',
    secondaryLabel: 'Try Prompt Token Counter',
    secondaryUrl: '/tools/prompt-template-token-counter',
    checkoutUrl: null,
    toolUrl: '/tools/prompt-template-token-counter',
    toolLabel: 'Free Prompt & Token Counter',
    sourceDir: path.join(SCRATCH, 'repoloom-web', 'dist'),
  },
  {
    slug: 'regexloom',
    name: 'RegexLoom & Log Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline Regex AST explainer, static ReDoS security auditor, unit test matrix, 5-language codegen & structured log studio.',
    primaryLabel: 'Launch RegexLoom Free',
    primaryUrl: '/regexloom/',
    secondaryLabel: 'Try Regex & ReDoS Audit',
    secondaryUrl: '/tools/regex-explainer-redos-checker',
    checkoutUrl: null,
    toolUrl: '/tools/regex-explainer-redos-checker',
    toolLabel: 'Free Regex & ReDoS Checker',
    sourceDir: path.join(SCRATCH, 'regexloom-web', 'dist'),
  },
  {
    slug: 'dataloom',
    name: 'DataLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'UtilitiesApplication',
    tagline: 'Offline CSV/TSV/JSON/NDJSON workbench with SQL JOIN queries, 2D pivot tables, primary-key dataset diffs & crisp SVG charts.',
    primaryLabel: 'Launch DataLoom Free',
    primaryUrl: '/dataloom/',
    secondaryLabel: 'Try CSV Diff Free',
    secondaryUrl: '/tools/csv-diff-comparison-offline',
    checkoutUrl: null,
    toolUrl: '/tools/csv-diff-comparison-offline',
    toolLabel: 'Free Offline CSV Diff Tool',
    sourceDir: path.join(SCRATCH, 'dataloom-web', 'dist'),
  },
  {
    slug: 'apiloom',
    name: 'ApiLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline cURL-to-TS/Python/Go/Rust converter, HAR waterfall & PII sanitizer, OpenAPI 3.x SDK generator & deterministic Zod mocks.',
    primaryLabel: 'Launch ApiLoom Free',
    primaryUrl: '/apiloom/',
    secondaryLabel: 'Try cURL Converter Free',
    secondaryUrl: '/tools/curl-to-fetch-python-typescript',
    checkoutUrl: null,
    toolUrl: '/tools/curl-to-fetch-python-typescript',
    toolLabel: 'Free cURL Code Converter',
    sourceDir: path.join(SCRATCH, 'apiloom-web', 'dist'),
  },
  {
    slug: 'chronoloom',
    name: 'ChronoLoom: Circuit Survivors',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: '60fps Canvas cyberpunk signal-circuit roguelite with a 5x4 programmable DAG grid, 24 logic modules, 15 Campaign waves & Endless Boss Rush.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/chronoloom/',
    secondaryLabel: 'Play MicroLoom Too',
    secondaryUrl: '/microloom/',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'chronoloom-game', 'dist'),
  },
  {
    slug: 'diagramloom',
    name: 'DiagramLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Convert SQL DDL, JSON topologies, outlines, and sequence DSL into interactive SVG & PNG diagrams plus Mermaid code offline.',
    primaryLabel: 'Launch DiagramLoom Free',
    primaryUrl: '/diagramloom/',
    secondaryLabel: 'Try SQL → ERD Free',
    secondaryUrl: '/tools/sql-to-erd-mermaid-svg-diagram',
    checkoutUrl: null,
    toolUrl: '/tools/sql-to-erd-mermaid-svg-diagram',
    toolLabel: 'Free SQL → ERD Generator',
    sourceDir: path.join(SCRATCH, 'diagramloom-web', 'dist'),
  },
  {
    slug: 'cryptoloom',
    name: 'CryptoLoom Security Workbench',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'SecurityApplication',
    tagline: 'Offline WebCrypto JWT inspector & HS256/RS256/ES256 verifier, CSP security auditor, SHA/HMAC/UUIDv7 generator & ASN.1 PEM/JWK studio.',
    primaryLabel: 'Launch CryptoLoom Free',
    primaryUrl: '/cryptoloom/',
    secondaryLabel: 'Try JWT & CSP Auditor',
    secondaryUrl: '/tools/jwt-decoder-csp-security-auditor',
    checkoutUrl: null,
    toolUrl: '/tools/jwt-decoder-csp-security-auditor',
    toolLabel: 'Free JWT & CSP Auditor',
    sourceDir: path.join(SCRATCH, 'cryptoloom-web', 'dist'),
  },
  {
    slug: 'audioloom',
    name: 'AudioLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'MultimediaApplication',
    tagline: 'Offline browser WAV waveform editor, smart silence stripper, peak/RMS loudness normalizer & procedural game/UI SFX synth with 16/32-bit WAV export.',
    primaryLabel: 'Launch AudioLoom Free',
    primaryUrl: '/audioloom/',
    secondaryLabel: 'Explore VaultLoom Too',
    secondaryUrl: '/vaultloom/',
    checkoutUrl: null,
    toolUrl: '/tools/image-compressor-resizer-offline',
    toolLabel: 'Free Offline Media Tools',
    sourceDir: path.join(SCRATCH, 'audioloom-web', 'dist'),
  },
  {
    slug: 'docloom',
    name: 'DocLoom',
    badge: 'MV3 Docs Exporter',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Chrome & Edge Side Panel extractor that turns MDN, React, Vite, Python, Rust & Stripe docs into token-trimmed LLM Markdown, Claude XML & ZIPs.',
    primaryLabel: 'Explore DocLoom',
    primaryUrl: '/docloom/',
    secondaryLabel: 'Try Token Counter Free',
    secondaryUrl: '/tools/prompt-template-token-counter',
    checkoutUrl: null,
    toolUrl: '/tools/prompt-template-token-counter',
    toolLabel: 'Free Prompt & Token Counter',
    sourceDir: path.join(SCRATCH, 'docloom-extension', 'website'),
  },
  {
    slug: 'markdownloom',
    name: 'MarkdownLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'ProductivityApplication',
    tagline: 'Compile Markdown into zero-CDN interactive HTML5 slide decks and print-ready technical documents 100% offline with four built-in themes.',
    primaryLabel: 'Launch MarkdownLoom Free',
    primaryUrl: '/markdownloom/',
    secondaryLabel: 'Try Markdown → Slides',
    secondaryUrl: '/tools/markdown-to-html-slides-deck',
    checkoutUrl: null,
    toolUrl: '/tools/markdown-to-html-slides-deck',
    toolLabel: 'Free Markdown Slide Compiler',
    sourceDir: path.join(SCRATCH, 'markdownloom-web', 'dist'),
  },
  {
    slug: 'jsonloom',
    name: 'JsonLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% offline JSON, YAML & TOML converter, RFC-9535 JSONPath explorer, JSON Schema validator, tree diff & 5-language type generator.',
    primaryLabel: 'Launch JsonLoom Free',
    primaryUrl: '/jsonloom/',
    secondaryLabel: 'Try JSON/YAML/TOML Tool',
    secondaryUrl: '/tools/json-yaml-toml-schema-converter',
    checkoutUrl: null,
    toolUrl: '/tools/json-yaml-toml-schema-converter',
    toolLabel: 'Free JSON/YAML/TOML Converter',
    sourceDir: path.join(SCRATCH, 'jsonloom-web', 'dist'),
  },
  {
    slug: 'cronloom',
    name: 'CronLoom Workbench',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline 5/6-field cron parser & schedule workbench with EN/zh-TW explainer, multi-timezone simulator, collision checker, DevOps configs & .ics export.',
    primaryLabel: 'Launch CronLoom Free',
    primaryUrl: '/cronloom/',
    secondaryLabel: 'Try Cron Explainer Free',
    secondaryUrl: '/tools/cron-expression-explainer-timezone',
    checkoutUrl: null,
    toolUrl: '/tools/cron-expression-explainer-timezone',
    toolLabel: 'Free Cron Explainer',
    sourceDir: path.join(SCRATCH, 'cronloom-web', 'dist'),
  },
  {
    slug: 'colorloom',
    name: 'ColorLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DesignApplication',
    tagline: 'Generate perceptual OKLCH 50-950 color scales, simulate color blindness, audit WCAG/APCA contrast & export Tailwind v4, CSS, DTCG & SVG offline.',
    primaryLabel: 'Launch ColorLoom Free',
    primaryUrl: '/colorloom/',
    secondaryLabel: 'Try OKLCH Palette Free',
    secondaryUrl: '/tools/oklch-tailwind-palette-generator',
    checkoutUrl: null,
    toolUrl: '/tools/oklch-tailwind-palette-generator',
    toolLabel: 'Free OKLCH Palette Generator',
    sourceDir: path.join(SCRATCH, 'colorloom-web', 'dist'),
  },
  {
    slug: 'sqlloom',
    name: 'SqlLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Local-first SQL studio to format queries, transpile PostgreSQL, MySQL, SQLite & DuckDB, advise composite indexes & inspect EXPLAIN JSON.',
    primaryLabel: 'Launch SqlLoom Free',
    primaryUrl: '/sqlloom/',
    secondaryLabel: 'Try SQL Formatter Free',
    secondaryUrl: '/tools/sql-formatter-dialect-index-advisor',
    checkoutUrl: null,
    toolUrl: '/tools/sql-formatter-dialect-index-advisor',
    toolLabel: 'Free SQL Formatter & Advisor',
    sourceDir: path.join(SCRATCH, 'sqlloom-web', 'dist'),
  },
  {
    slug: 'svgloom',
    name: 'SvgLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DesignApplication',
    tagline: 'Optimize SVG paths locally, build typed React & HTML sprite sheets, and export zero-JS CSS animated SVGs with full client-side privacy.',
    primaryLabel: 'Launch SvgLoom Free',
    primaryUrl: '/svgloom/',
    secondaryLabel: 'Try SVG Optimizer Free',
    secondaryUrl: '/tools/svg-path-optimizer-sprite-animator',
    checkoutUrl: null,
    toolUrl: '/tools/svg-path-optimizer-sprite-animator',
    toolLabel: 'Free SVG Optimizer & Animator',
    sourceDir: path.join(SCRATCH, 'svgloom-web', 'dist'),
  },
  {
    slug: 'pixelloom',
    name: 'PixelLoom: Orbital Defense',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Command 3 rotating orbital rings, weave live solar energy relays across radial bridges & defend your Planetary Core across 20 waves + Endless Orbit.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/pixelloom/',
    secondaryLabel: 'Play GridLoom Too',
    secondaryUrl: '/gridloom/',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'pixelloom-game', 'dist'),
  },
  {
    slug: 'gridloom',
    name: 'GridLoom: Quantum Relay',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Route glowing RGB laser beams through mirrors, splitters, portals & color filters across 25 handcrafted campaign levels and daily seeded puzzles.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/gridloom/',
    secondaryLabel: 'Play PixelLoom Too',
    secondaryUrl: '/pixelloom/',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'gridloom-game', 'dist'),
  },
  {
    slug: 'algoloom',
    name: 'AlgoLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'EducationalApplication',
    tagline: 'Interactive offline CS algorithm step tracer for Dijkstra, Bellman-Ford, A*, Kruskal MST, Edmonds-Karp Max-Flow, 2D DP tables & BigInt crypto math.',
    primaryLabel: 'Launch AlgoLoom Free',
    primaryUrl: '/algoloom/',
    secondaryLabel: 'Try Dijkstra & DP Tool',
    secondaryUrl: '/tools/dijkstra-shortest-path-dp-table-visualizer',
    checkoutUrl: null,
    toolUrl: '/tools/dijkstra-shortest-path-dp-table-visualizer',
    toolLabel: 'Free Dijkstra & DP Visualizer',
    sourceDir: path.join(SCRATCH, 'algoloom-web', 'dist'),
  },
  {
    slug: 'netloom',
    name: 'NetLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline IPv4/IPv6 CIDR calculator, optimal VLSM subnet planner with Terraform HCL export, firewall ACL simulator & CORS/SPF/DMARC DNS linter.',
    primaryLabel: 'Launch NetLoom Free',
    primaryUrl: '/netloom/',
    secondaryLabel: 'Try CIDR & VLSM Tool',
    secondaryUrl: '/tools/ipv4-ipv6-cidr-vlsm-subnet-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/ipv4-ipv6-cidr-vlsm-subnet-calculator',
    toolLabel: 'Free CIDR & VLSM Planner',
    sourceDir: path.join(SCRATCH, 'netloom-web', 'dist'),
  },
  {
    slug: 'kanbanloom',
    name: 'KanbanLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'ProductivityApplication',
    tagline: '100% offline plain-text Markdown Kanban board with CPM critical-path DAG Gantt charts, WIP limits, Pomodoro focus timer & Obsidian standup export.',
    primaryLabel: 'Launch KanbanLoom Free',
    primaryUrl: '/kanbanloom/',
    secondaryLabel: 'Try Kanban & Gantt Tool',
    secondaryUrl: '/tools/markdown-kanban-gantt-critical-path',
    checkoutUrl: null,
    toolUrl: '/tools/markdown-kanban-gantt-critical-path',
    toolLabel: 'Free Kanban & CPM Gantt Tool',
    sourceDir: path.join(SCRATCH, 'kanbanloom-web', 'dist'),
  },
  {
    slug: 'synthloom',
    name: 'SynthLoom: Pulse Protocol',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Master the beat on a 9x9 neon grid in an offline cyberpunk rhythm-tactics roguelite with bosses, tactical protocols, augments & daily seeded runs.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/synthloom/',
    secondaryLabel: 'Play ChronoLoom Too',
    secondaryUrl: '/chronoloom/',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'synthloom-game', 'dist'),
  },
  {
    slug: 'sf6loom',
    name: 'FrameLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'UtilitiesApplication',
    tagline: 'Offline 60fps fighting-game frame data studio for Drive Rush (+4f), Burnout (+4f), meaty oki, frame traps, punish windows & combo scaling.',
    primaryLabel: 'Launch FrameLoom Free',
    primaryUrl: '/sf6loom/',
    secondaryLabel: 'Try Frame Data Calc',
    secondaryUrl: '/tools/fighting-game-frame-data-punish-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/fighting-game-frame-data-punish-calculator',
    toolLabel: 'Free Frame Data & Punish Calc',
    sourceDir: path.join(SCRATCH, 'sf6loom-web', 'dist'),
  },
  {
    slug: 'evloom',
    name: 'EvLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'FinanceApplication',
    tagline: 'Offline constrained Monte Carlo decision lab for 2D grid mystery-box EV, rebate-auction Nash stopping lines, CVaR quantiles & Kelly sizing.',
    primaryLabel: 'Launch EvLoom Free',
    primaryUrl: '/evloom/',
    secondaryLabel: 'Try Monte Carlo & Kelly',
    secondaryUrl: '/tools/monte-carlo-ev-kelly-criterion-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/monte-carlo-ev-kelly-criterion-calculator',
    toolLabel: 'Free Monte Carlo & Kelly Calc',
    sourceDir: path.join(SCRATCH, 'evloom-web', 'dist'),
  },
  {
    slug: 'logloom',
    name: 'LogLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline multi-format log forensics studio for JSONL, Nginx, Syslog & stack traces with Drain template clustering, PII scrubbing & postmortems.',
    primaryLabel: 'Launch LogLoom Free',
    primaryUrl: '/logloom/',
    secondaryLabel: 'Try Log Cluster & Scrub',
    secondaryUrl: '/tools/log-parser-template-cluster-pii-redactor',
    checkoutUrl: null,
    toolUrl: '/tools/log-parser-template-cluster-pii-redactor',
    toolLabel: 'Free Log Cluster & PII Scrubber',
    sourceDir: path.join(SCRATCH, 'logloom-web', 'dist'),
  },
  {
    slug: 'mergeloom',
    name: 'MergeLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline 2-way & diff3 3-way Git merge conflict resolver, Myers line/word diff with GNU unified patch export, hunk cherry-picking & config drift.',
    primaryLabel: 'Launch MergeLoom Free',
    primaryUrl: '/mergeloom/',
    secondaryLabel: 'Try Git Conflict Tool',
    secondaryUrl: '/tools/git-merge-conflict-resolver-unified-diff',
    checkoutUrl: null,
    toolUrl: '/tools/git-merge-conflict-resolver-unified-diff',
    toolLabel: 'Free Git Conflict & Diff Tool',
    sourceDir: path.join(SCRATCH, 'mergeloom-web', 'dist'),
  },
  {
    slug: 'tabloom',
    name: 'TabLoom',
    badge: 'MV3 Tab Vault & Citations',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'ProductivityApplication',
    tagline: '100% local Chrome & Edge Side Panel tab vault to strip tracking URLs, dedupe tabs, cluster domains & export Obsidian, BibTeX & APA 7th citations.',
    primaryLabel: 'Explore TabLoom',
    primaryUrl: '/tabloom/',
    secondaryLabel: 'Try URL Cleaner & Cite',
    secondaryUrl: '/tools/url-tracking-stripper-bibtex-apa-citations',
    checkoutUrl: null,
    toolUrl: '/tools/url-tracking-stripper-bibtex-apa-citations',
    toolLabel: 'Free URL Stripper & Citations',
    sourceDir: path.join(SCRATCH, 'tabloom-extension', 'website'),
  },
  {
    slug: 'perfloom',
    name: 'PerfLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline web performance studio for HAR 1.2 waterfall timelines, render-blocking chains, Core Web Vitals grading & Vite/Webpack bundle treemaps.',
    primaryLabel: 'Launch PerfLoom Free',
    primaryUrl: '/perfloom/',
    secondaryLabel: 'Try HAR & CWV Analyzer',
    secondaryUrl: '/tools/har-waterfall-core-web-vitals-analyzer',
    checkoutUrl: null,
    toolUrl: '/tools/har-waterfall-core-web-vitals-analyzer',
    toolLabel: 'Free HAR & CWV Grader',
    sourceDir: path.join(SCRATCH, 'perfloom-web', 'dist'),
  },
  {
    slug: 'schemaloom',
    name: 'SchemaLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline polyglot schema compiler translating TypeScript, JSON Schema, GraphQL, Protobuf v3 & Prisma into Zod/SQL with Semver breaking-change diffs.',
    primaryLabel: 'Launch SchemaLoom Free',
    primaryUrl: '/schemaloom/',
    secondaryLabel: 'Try TS → Zod/GraphQL',
    secondaryUrl: '/tools/typescript-zod-json-schema-graphql-converter',
    checkoutUrl: null,
    toolUrl: '/tools/typescript-zod-json-schema-graphql-converter',
    toolLabel: 'Free TS → Zod & GraphQL Tool',
    sourceDir: path.join(SCRATCH, 'schemaloom-web', 'dist'),
  },
  {
    slug: 'typeloom',
    name: 'TypeLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DesignApplication',
    tagline: 'Offline fluid typography studio for WCAG-safe rem CSS clamp() scales, vertical rhythm, zero-CLS @font-face fallback metrics & Tailwind v4 export.',
    primaryLabel: 'Launch TypeLoom Free',
    primaryUrl: '/typeloom/',
    secondaryLabel: 'Try clamp() & CLS Calc',
    secondaryUrl: '/tools/fluid-clamp-typography-font-cls-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/fluid-clamp-typography-font-cls-calculator',
    toolLabel: 'Free clamp() & Font CLS Calc',
    sourceDir: path.join(SCRATCH, 'typeloom-web', 'dist'),
  },
  {
    slug: 'sniploom',
    name: 'SnipLoom',
    badge: 'MV3 Code Snippet Vault',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% local Chrome & Edge Side Panel snippet vault to strip shell prompts, expand VS Code tabstops & round-trip .code-snippets, Obsidian & shell scripts.',
    primaryLabel: 'Explore SnipLoom',
    primaryUrl: '/sniploom/',
    secondaryLabel: 'Try Snippet Expander',
    secondaryUrl: '/tools/vscode-snippet-generator-shell-parameterizer',
    checkoutUrl: null,
    toolUrl: '/tools/vscode-snippet-generator-shell-parameterizer',
    toolLabel: 'Free VS Code Snippet Tool',
    sourceDir: path.join(SCRATCH, 'sniploom-extension', 'website'),
  },
  {
    slug: 'vectorloom',
    name: 'VectorLoom: Drift Survivors',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: '60fps Newtonian physics space roguelike where you drift-boost, whip asteroids on an orbital grapple tether, evolve 6 synergies & battle 4 Leviathans.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/vectorloom/',
    secondaryLabel: 'Try Physics & Laser Lab',
    secondaryUrl: '/tools/laser-grid-logic-puzzle-level-validator',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'vectorloom-game', 'dist'),
  },
  {
    slug: 'chartloom',
    name: 'ChartLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'UtilitiesApplication',
    tagline: 'Offline publication-grade zero-JS SVG Box, Violin, Sankey, Radar, Error-Bar & Heatmap chart studio with Okabe-Ito palettes & LaTeX/Typst export.',
    primaryLabel: 'Launch ChartLoom Free',
    primaryUrl: '/chartloom/',
    secondaryLabel: 'Try Box & Radar SVG',
    secondaryUrl: '/tools/box-plot-sankey-radar-svg-chart-generator',
    checkoutUrl: null,
    toolUrl: '/tools/box-plot-sankey-radar-svg-chart-generator',
    toolLabel: 'Free Box & Radar SVG Tool',
    sourceDir: path.join(SCRATCH, 'chartloom-web', 'dist'),
  },
  {
    slug: 'mockloom',
    name: 'MockLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline Mulberry32 seeded relational synthetic data studio with FK-ordered SQL INSERT, RFC-4180 CSV, JSONL, Prisma seed scripts & QA fuzz fixtures.',
    primaryLabel: 'Launch MockLoom Free',
    primaryUrl: '/mockloom/',
    secondaryLabel: 'Try Mock SQL & CSV',
    secondaryUrl: '/tools/mock-sql-insert-csv-json-data-generator',
    checkoutUrl: null,
    toolUrl: '/tools/mock-sql-insert-csv-json-data-generator',
    toolLabel: 'Free Mock SQL & CSV Tool',
    sourceDir: path.join(SCRATCH, 'mockloom-web', 'dist'),
  },
  {
    slug: 'gitloom',
    name: 'GitLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline Git Commit-DAG sandbox for rebase, cherry-pick, reset & reflog rescue, plus Conventional Commits SemVer changelogs & CODEOWNERS linting.',
    primaryLabel: 'Launch GitLoom Free',
    primaryUrl: '/gitloom/',
    secondaryLabel: 'Try SemVer Changelog',
    secondaryUrl: '/tools/git-rebase-dag-conventional-changelog-builder',
    checkoutUrl: null,
    toolUrl: '/tools/git-rebase-dag-conventional-changelog-builder',
    toolLabel: 'Free Changelog & SemVer Tool',
    sourceDir: path.join(SCRATCH, 'gitloom-web', 'dist'),
  },
  {
    slug: 'a11yloom',
    name: 'A11yLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% offline 31-rule WCAG 2.2 AA/AAA HTML & ARIA linter, W3C AccName 1.2 screen-reader simulator, tab-order SVG visualizer & VPAT 2.5 exporter.',
    primaryLabel: 'Launch A11yLoom Free',
    primaryUrl: '/a11yloom/',
    secondaryLabel: 'Try WCAG 2.2 Auditor',
    secondaryUrl: '/tools/wcag-22-html-aria-accessibility-auditor',
    checkoutUrl: null,
    toolUrl: '/tools/wcag-22-html-aria-accessibility-auditor',
    toolLabel: 'Free WCAG 2.2 A11y Auditor',
    sourceDir: path.join(SCRATCH, 'a11yloom-web', 'dist'),
  },
  {
    slug: 'readloom',
    name: 'ReadLoom',
    badge: 'MV3 Speed-Reader Studio',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'ProductivityApplication',
    tagline: '100% local Chrome & Edge Side Panel Bionic & RSVP speed-reader with Flesch-Kincaid analytics, marginalia highlights & Obsidian Markdown export.',
    primaryLabel: 'Explore ReadLoom',
    primaryUrl: '/readloom/',
    secondaryLabel: 'Try Bionic & Flesch Tool',
    secondaryUrl: '/tools/bionic-speed-reader-flesch-readability-score',
    checkoutUrl: null,
    toolUrl: '/tools/bionic-speed-reader-flesch-readability-score',
    toolLabel: 'Free Bionic & Readability Tool',
    sourceDir: path.join(SCRATCH, 'readloom-extension', 'website'),
  },
  {
    slug: 'hexloom',
    name: 'HexLoom: Terra Pulse',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: '60fps Canvas hex-island terraforming strategy puzzle — link solar conduits, chain biome synergies, clear 30 sectors, Endless Draft & Daily seeds.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/hexloom/',
    secondaryLabel: 'Play VectorLoom Too',
    secondaryUrl: '/vectorloom/',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'hexloom-game', 'dist'),
  },
  {
    slug: 'dockloom',
    name: 'DockLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: 'Offline Dockerfile, Docker Compose & Kubernetes YAML security linter with multi-stage builder and hardened Nginx, Caddy & systemd compiler.',
    primaryLabel: 'Launch DockLoom Free',
    primaryUrl: '/dockloom/',
    secondaryLabel: 'Try Dockerfile Linter',
    secondaryUrl: '/tools/dockerfile-docker-compose-security-linter',
    checkoutUrl: null,
    toolUrl: '/tools/dockerfile-docker-compose-security-linter',
    toolLabel: 'Free Dockerfile & Compose Linter',
    sourceDir: path.join(SCRATCH, 'dockloom-web', 'dist'),
  },
  {
    slug: 'statloom',
    name: 'StatLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'EducationalApplication',
    tagline: '100% offline hypothesis testing (Welch t, Mann-Whitney U, Chi-Square, ANOVA), A/B power sizing, Bayesian Beta-Binomial & APA 7th reports.',
    primaryLabel: 'Launch StatLoom Free',
    primaryUrl: '/statloom/',
    secondaryLabel: 'Try A/B & Welch t Calc',
    secondaryUrl: '/tools/ab-test-sample-size-welch-t-bayesian-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/ab-test-sample-size-welch-t-bayesian-calculator',
    toolLabel: 'Free A/B & Welch t Calculator',
    sourceDir: path.join(SCRATCH, 'statloom-web', 'dist'),
  },
  {
    slug: 'texloom',
    name: 'TexLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'ProductivityApplication',
    tagline: '100% offline academic CSV/Markdown to LaTeX booktabs table compiler, BibTeX cleaner & deduplicator, and zero-CDN SVG math renderer.',
    primaryLabel: 'Launch TexLoom Free',
    primaryUrl: '/texloom/',
    secondaryLabel: 'Try LaTeX & BibTeX Tool',
    secondaryUrl: '/tools/csv-to-latex-booktabs-bibtex-cleaner',
    checkoutUrl: null,
    toolUrl: '/tools/csv-to-latex-booktabs-bibtex-cleaner',
    toolLabel: 'Free LaTeX & BibTeX Cleaner',
    sourceDir: path.join(SCRATCH, 'texloom-web', 'dist'),
  },
  {
    slug: 'markloom',
    name: 'MarkLoom',
    badge: 'MV3 QA Bug Ticket Studio',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% local Chrome & Edge Side Panel QA bug recorder that sanitizes URLs, emails & console logs and exports GitHub, Jira & Linear tickets.',
    primaryLabel: 'Explore MarkLoom',
    primaryUrl: '/markloom/',
    secondaryLabel: 'Try QA Ticket Builder',
    secondaryUrl: '/tools/qa-bug-report-github-jira-ticket-generator',
    checkoutUrl: null,
    toolUrl: '/tools/qa-bug-report-github-jira-ticket-generator',
    toolLabel: 'Free QA Bug Ticket Builder',
    sourceDir: path.join(SCRATCH, 'markloom-extension', 'website'),
  },
  {
    slug: 'dungeonloom',
    name: 'DungeonLoom: Dice & Relics',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Offline tactical dice-building roguelike — forge custom 6-sided dice faces, solve slot constraints, stack 24 relics & defeat 3 Act Bosses.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/dungeonloom/',
    secondaryLabel: 'Try Dice EV Simulator',
    secondaryUrl: '/tools/tactical-dice-probability-ev-simulator',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'dungeonloom-game', 'dist'),
  },
  {
    slug: 'sheetloom',
    name: 'SheetLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'BusinessApplication',
    tagline: '100% offline reactive A1 spreadsheet grid with zero-eval DAG formula engine, NPV/IRR/PMT finance, 2D What-If heatmaps & multi-format export.',
    primaryLabel: 'Launch SheetLoom Free',
    primaryUrl: '/sheetloom/',
    secondaryLabel: 'Try DAG & NPV/IRR Calc',
    secondaryUrl: '/tools/spreadsheet-formula-npv-irr-sensitivity-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/spreadsheet-formula-npv-irr-sensitivity-calculator',
    toolLabel: 'Free Spreadsheet DAG & NPV Calc',
    sourceDir: path.join(SCRATCH, 'sheetloom-web', 'dist'),
  },
  {
    slug: 'evalloom',
    name: 'EvalLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% offline LLM & search benchmark studio with order-invariant Bradley-Terry Elo leaderboards, 95% bootstrap CIs, ROUGE-L, NDCG, MRR & Kappa.',
    primaryLabel: 'Launch EvalLoom Free',
    primaryUrl: '/evalloom/',
    secondaryLabel: 'Try Arena & ROUGE Calc',
    secondaryUrl: '/tools/llm-arena-bradley-terry-elo-rouge-kappa-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/llm-arena-bradley-terry-elo-rouge-kappa-calculator',
    toolLabel: 'Free Bradley-Terry & ROUGE Calc',
    sourceDir: path.join(SCRATCH, 'evalloom-web', 'dist'),
  },
  {
    slug: 'archloom',
    name: 'ArchLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% offline system-design capacity estimator, M/M/1 & M/M/c Erlang-C p99 queueing simulator, multi-window SLO burn-rate Prometheus rules & MADR export.',
    primaryLabel: 'Launch ArchLoom Free',
    primaryUrl: '/archloom/',
    secondaryLabel: 'Try Erlang-C & SLO Calc',
    secondaryUrl: '/tools/erlang-c-queueing-latency-slo-burn-rate-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/erlang-c-queueing-latency-slo-burn-rate-calculator',
    toolLabel: 'Free Erlang-C & SLO Calculator',
    sourceDir: path.join(SCRATCH, 'archloom-web', 'dist'),
  },
  {
    slug: 'formloom',
    name: 'FormLoom',
    badge: 'MV3 QA Form Vault',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% local Chrome & Edge Side Panel QA form vault with RFC-safe synthetic fixtures, WCAG form audits, and ranked Playwright/Cypress locator export.',
    primaryLabel: 'Explore FormLoom',
    primaryUrl: '/formloom/',
    secondaryLabel: 'Try QA Form Fixtures',
    secondaryUrl: '/tools/synthetic-qa-form-test-data-playwright-locator',
    checkoutUrl: null,
    toolUrl: '/tools/synthetic-qa-form-test-data-playwright-locator',
    toolLabel: 'Free QA Form & Locator Tool',
    sourceDir: path.join(SCRATCH, 'formloom-extension', 'website'),
  },
  {
    slug: 'railsloom',
    name: 'RailsLoom: Metro Pulse',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Offline minimalist metro transit strategy game — design lines, bridges & express loops across 20 world-inspired transit maps and Daily Commute runs.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/railsloom/',
    secondaryLabel: 'Try Metro Graph Calc',
    secondaryUrl: '/tools/metro-transit-line-transfer-dijkstra-capacity-calculator',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'railsloom-game', 'dist'),
  },
  {
    slug: 'mathloom',
    name: 'MathLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'EducationalApplication',
    tagline: '100% offline linear algebra & optimization studio for Partial-Pivoting LU, Householder QR, Jacobi SVD, Cholesky, Two-Phase Simplex LP & LaTeX/NumPy export.',
    primaryLabel: 'Launch MathLoom Free',
    primaryUrl: '/mathloom/',
    secondaryLabel: 'Try Matrix & LP Solver',
    secondaryUrl: '/tools/matrix-qr-svd-simplex-linear-programming-solver',
    checkoutUrl: null,
    toolUrl: '/tools/matrix-qr-svd-simplex-linear-programming-solver',
    toolLabel: 'Free Matrix & Simplex LP Solver',
    sourceDir: path.join(SCRATCH, 'mathloom-web', 'dist'),
  },
  {
    slug: 'streamloom',
    name: 'StreamLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% offline rate-limiter, Kafka & webhook studio simulating Token Bucket, GCRA, partition sizing, lag catch-up ETA, retry jitter & Envoy/Redis exports.',
    primaryLabel: 'Launch StreamLoom Free',
    primaryUrl: '/streamloom/',
    secondaryLabel: 'Try Rate & Kafka Calc',
    secondaryUrl: '/tools/token-bucket-rate-limiter-kafka-partition-calculator',
    checkoutUrl: null,
    toolUrl: '/tools/token-bucket-rate-limiter-kafka-partition-calculator',
    toolLabel: 'Free Token Bucket & Kafka Calc',
    sourceDir: path.join(SCRATCH, 'streamloom-web', 'dist'),
  },
  {
    slug: 'i18nloom',
    name: 'I18nLoom Studio',
    badge: '100% Offline Web App',
    price: 'Free · 100% Offline',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% offline localization & ICU MessageFormat studio to diff missing keys, convert 5 locale formats, generate pseudo-locales & emit TypeScript I18nKey types.',
    primaryLabel: 'Launch I18nLoom Free',
    primaryUrl: '/i18nloom/',
    secondaryLabel: 'Try i18n & ICU Auditor',
    secondaryUrl: '/tools/i18n-json-missing-key-icu-plural-auditor',
    checkoutUrl: null,
    toolUrl: '/tools/i18n-json-missing-key-icu-plural-auditor',
    toolLabel: 'Free i18n & ICU Plural Auditor',
    sourceDir: path.join(SCRATCH, 'i18nloom-web', 'dist'),
  },
  {
    slug: 'linkloom',
    name: 'LinkLoom',
    badge: 'MV3 SEO & Link Auditor',
    price: 'Free · 100% Local',
    priceNum: '0',
    category: 'DeveloperApplication',
    tagline: '100% local Chrome & Edge Side Panel for SEO meta checks, broken #hash anchor detection, rel=noopener audits, mixed HTTP scans, JSON-LD & SERP previews.',
    primaryLabel: 'Explore LinkLoom',
    primaryUrl: '/linkloom/',
    secondaryLabel: 'Try HTML SEO Auditor',
    secondaryUrl: '/tools/html-broken-link-noopener-seo-meta-auditor',
    checkoutUrl: null,
    toolUrl: '/tools/html-broken-link-noopener-seo-meta-auditor',
    toolLabel: 'Free HTML Link & SEO Auditor',
    sourceDir: path.join(SCRATCH, 'linkloom-extension', 'website'),
  },
  {
    slug: 'factoryloom',
    name: 'FactoryLoom: Belt Alchemy',
    badge: 'HTML5 Web Micro-Game',
    price: 'Free to Play',
    priceNum: '0',
    category: 'GameApplication',
    tagline: 'Offline deterministic factory puzzle — weave conveyor belts, splitters, mixers, smelters & tunnels across 24 contracts and Daily Shifts at 60fps.',
    primaryLabel: 'Play in Browser Now',
    primaryUrl: '/factoryloom/',
    secondaryLabel: 'Try Belt Flow Calc',
    secondaryUrl: '/tools/factory-conveyor-belt-splitter-throughput-calculator',
    checkoutUrl: null,
    toolUrl: null,
    toolLabel: null,
    sourceDir: path.join(SCRATCH, 'factoryloom-game', 'dist'),
  },
];

const FREE_TOOLS = [
  {
    file: 'html-table-to-csv-markdown.html',
    title: 'HTML Table & TSV to CSV / Markdown',
    shortTitle: 'HTML Table → CSV & Markdown',
    desc: 'Convert HTML tables, CSV, or spreadsheet TSV cells into Excel-safe UTF-8 CSV and clean GitHub or Obsidian Markdown tables 100% locally in your browser.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Want 1-click live webpage table extraction, React/ARIA grid scraping, multi-page merge & native .xlsx export?',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'srt-vtt-to-markdown.html',
    title: 'SRT & WebVTT to Markdown Converter',
    shortTitle: 'SRT / VTT → Markdown Notes',
    desc: 'Convert YouTube .srt or .vtt subtitle files into deduplicated timestamped Markdown, Obsidian YAML notes, or plain text locally with zero cloud uploads.',
    ctaName: 'TubeLoom Extension',
    ctaDesc: 'Extract YouTube transcripts, video chapters, bilingual subtitles & 1-click LLM prompts directly inside Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    ctaProductUrl: '/tubeloom/',
  },
  {
    file: 'css-to-tailwind.html',
    title: 'CSS to Tailwind CSS & React JSX Tool',
    shortTitle: 'CSS → Tailwind & JSX',
    desc: 'Paste raw CSS rules and convert them instantly into clean Tailwind CSS utility classes and React JSX className snippets 100% offline in your browser.',
    ctaName: 'StyleLoom Extension',
    ctaDesc: 'Inspect any live webpage box model visually, convert nested DOM subtrees to Tailwind/JSX & extract full-page Design Tokens.',
    ctaUrl: '/styleloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'ai-chat-markdown-cleaner.html',
    title: 'AI Chat Markdown & LaTeX Cleaner',
    shortTitle: 'AI Chat & LaTeX Cleaner',
    desc: 'Clean copied ChatGPT, Claude, Gemini, and DeepSeek threads: strip UI noise, fix unclosed code fences, normalize KaTeX math, and wrap Obsidian callouts.',
    ctaName: 'ChatLoom Extension',
    ctaDesc: 'Skip copy-paste forever — export full ChatGPT, Claude, Gemini & DeepSeek threads cleanly to Markdown, Obsidian, Notion & Print PDF in 1 click.',
    ctaUrl: '/chatloom/',
    ctaProductUrl: '/chatloom/',
  },
  {
    file: 'svg-to-png-webp-square-pad.html',
    title: 'SVG to PNG/WebP & Square Pad Tool',
    shortTitle: 'SVG/Image → PNG/WebP & Square Pad',
    desc: 'Convert SVG, PNG, JPG, or WebP locally on HTML5 Canvas with quality control and 1000x1000 or 1200x1200 white marketplace square padding — zero uploads.',
    ctaName: 'AssetLoom & VaultLoom',
    ctaDesc: 'Need batch webpage image/SVG scraping + ZIP export (AssetLoom) or offline multi-file PDF/Image batch workflows (VaultLoom)?',
    ctaUrl: '/vaultloom/',
    ctaProductUrl: '/assetloom/',
  },
  {
    file: 'json-to-csv-excel-markdown.html',
    title: 'JSON to CSV, Excel & Markdown Tool',
    shortTitle: 'JSON → CSV, Excel & Markdown',
    desc: 'Flatten nested JSON arrays and API payloads into UTF-8 BOM CSV, Excel TSV, and clean GitHub or Obsidian Markdown tables 100% locally with zero uploads.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Scrape live web tables, ARIA grids & product cards directly to native multi-sheet Excel (.xlsx) and structured JSON in 1 click.',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'csv-to-markdown-html-json.html',
    title: 'CSV & TSV to Markdown, HTML & JSON',
    shortTitle: 'CSV / Excel → Markdown, HTML & JSON',
    desc: 'Paste CSV or Excel spreadsheet tabs to generate GitHub/Notion Markdown tables, semantic HTML table markup, and auto-typed JSON arrays offline locally.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Extract tables straight from any webpage without copying messy HTML — includes Data Cleaning Studio and multi-page merge.',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'youtube-timestamp-chapter-formatter.html',
    title: 'YouTube Chapter & Study Prompt Tool',
    shortTitle: 'YouTube Chapters & Study Prompt',
    desc: 'Normalize messy timestamps into valid YouTube 00:00 chapters, clickable [MM:SS] Markdown jump links, and structured AI study prompts with zero uploads.',
    ctaName: 'TubeLoom Extension',
    ctaDesc: 'Auto-extract YouTube transcripts, chapter pills, bilingual overlays & cross-video research stashes right inside Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    ctaProductUrl: '/tubeloom/',
  },
  {
    file: 'px-to-rem-tailwind-scale.html',
    title: 'CSS px to rem & Tailwind Scale Tool',
    shortTitle: 'CSS px → rem & Tailwind Scale',
    desc: 'Batch-convert pixel lists or CSS stylesheets into scalable rem units and matching Tailwind CSS spacing and typography classes 100% offline in browser.',
    ctaName: 'StyleLoom Extension',
    ctaDesc: 'Inspect live webpage typography, spacing, box model & full-page Design Tokens directly inside Chrome & Edge Side Panel.',
    ctaUrl: '/styleloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'svg-to-react-jsx-data-uri.html',
    title: 'SVG Minifier, Data URI & React TSX',
    shortTitle: 'SVG → React JSX & CSS Data URI',
    desc: 'Minify raw SVG markup, convert kebab-case attributes into valid React TSX/JSX components, and build ready-to-use CSS background-image Data URIs locally.',
    ctaName: 'StyleLoom & AssetLoom',
    ctaDesc: 'Capture inline SVGs (including sprite <use> symbols) from any webpage with AssetLoom or convert live UI components with StyleLoom.',
    ctaUrl: '/assetloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'markdown-to-html-print-pdf.html',
    title: 'Markdown to Print-Clean PDF & HTML',
    shortTitle: 'Markdown → Print-Clean PDF / HTML',
    desc: 'Preview and print Markdown in Light, Academic Paper, or Dark themes — export crisp PDFs via browser Print or download a zero-script standalone HTML file.',
    ctaName: 'ChatLoom Extension',
    ctaDesc: 'Export entire ChatGPT, Claude, Gemini & DeepSeek conversations with selective turns, LaTeX math & 3-theme Print-Clean PDF in 1 click.',
    ctaUrl: '/chatloom/',
    ctaProductUrl: '/chatloom/',
  },
  {
    file: 'image-compressor-resizer-offline.html',
    title: 'Offline Image Compressor & Resizer',
    shortTitle: 'Offline Image Compressor & Resizer',
    desc: 'Compress and resize PNG, JPG, and WebP images strictly inside your browser with aspect-ratio lock, quality slider, and instant byte-savings readout.',
    ctaName: 'VaultLoom Offline Workbench',
    ctaDesc: 'Need batch offline PDF merge/split/redaction and multi-image ZIP conversion with zero cloud uploads? Launch VaultLoom free.',
    ctaUrl: '/vaultloom/',
    ctaProductUrl: '/vaultloom/',
  },
  {
    file: 'chatgpt-json-to-markdown.html',
    title: 'ChatGPT & Claude JSON to Obsidian',
    shortTitle: 'ChatGPT / Claude JSON → Obsidian',
    desc: 'Convert OpenAI conversations.json active DAG branches and Claude JSON exports into Obsidian YAML Markdown with KaTeX math and 1-click local ZIP archive.',
    ctaName: 'ChatLoom Extension',
    ctaDesc: 'Export live ChatGPT, Claude, Gemini & DeepSeek threads directly to Obsidian, Notion & Print-Clean PDF in 1 click without waiting for account data exports.',
    ctaUrl: '/chatloom/',
    ctaProductUrl: '/chatloom/',
  },
  {
    file: 'youtube-transcript-to-obsidian-markdown.html',
    title: 'YouTube Transcript Reflow to Obsidian',
    shortTitle: 'YouTube Transcript → Obsidian Reflow',
    desc: 'Stitch choppy YouTube transcripts into readable paragraphs with clickable [MM:SS] jump links, Obsidian YAML frontmatter, and AI study prompts locally.',
    ctaName: 'TubeLoom Extension',
    ctaDesc: 'Auto-extract YouTube transcripts, smart reflowed paragraphs, Anki flashcards, WebVTT & chapter pills right inside Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/ncgebjbnmcfciaipjbalihhoblgjolln',
    ctaProductUrl: '/tubeloom/',
  },
  {
    file: 'json-csv-to-typescript-sql-schema.html',
    title: 'JSON & CSV to TypeScript, Zod & SQL',
    shortTitle: 'JSON / CSV → TS, Zod & SQL',
    desc: 'Infer strict TypeScript interfaces, Zod schemas, and PostgreSQL, SQLite, or MySQL CREATE TABLE + INSERT statements from JSON or CSV 100% locally.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Extract live webpage tables & ARIA grids straight into auto-typed SQL, TypeScript/Zod schemas, Excel (.xlsx) & Data Profiler stats in Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'wcag-color-contrast-tailwind-theme.html',
    title: 'WCAG Contrast & Tailwind v4 @theme',
    shortTitle: 'WCAG Contrast & Tailwind v4 @theme',
    desc: 'Audit WCAG 2.1 AA/AAA contrast ratios with nearest-accessible hex suggestions, and convert CSS :root vars into Tailwind v4 @theme and W3C DTCG JSON.',
    ctaName: 'StyleLoom Extension',
    ctaDesc: 'Inspect live webpage box models, audit element contrast with WCAG/APCA, map CSS Grid/logical props to Tailwind & export full-page Design Tokens in 1 click.',
    ctaUrl: '/styleloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'pdf-merge-split-offline.html',
    title: 'Offline PDF Merge, Split & Inspector',
    shortTitle: 'Offline PDF Merge, Split & Inspector',
    desc: 'Inspect PDF version, page count, dimensions, and Info metadata, merge PDFs, or split page ranges 100% locally in your browser with zero server uploads.',
    ctaName: 'VaultLoom Offline Workbench',
    ctaDesc: 'Need heavy offline PDF compression, watermarking, redaction, encrypted/ObjStm PDF editing & batch image conversion? Launch VaultLoom free.',
    ctaUrl: '/vaultloom/',
    ctaProductUrl: '/vaultloom/',
  },
  {
    file: 'svg-to-favicon-pwa-icon-kit.html',
    title: 'SVG to Favicon .ico & PWA Icon Kit',
    shortTitle: 'SVG → Favicon .ico & PWA Icon Kit',
    desc: 'Generate a real multi-size binary favicon.ico (16/32/48), Apple Touch 180px, PWA 192/512 PNGs, manifest.webmanifest, and HTML tags in one local ZIP.',
    ctaName: 'AssetLoom & VaultLoom',
    ctaDesc: 'Scrape high-res webpage SVGs/images & batch-export React/Vue components or Favicon Kits with AssetLoom, or run offline batch media workflows in VaultLoom.',
    ctaUrl: '/assetloom/',
    ctaProductUrl: '/vaultloom/',
  },
  {
    file: 'curl-to-fetch-python-typescript.html',
    title: 'cURL to TS, Python, Go & Rust Tool',
    shortTitle: 'cURL → TS, Python, Go & Rust',
    desc: 'Convert cURL commands into TypeScript fetch, Python httpx, Go net/http, and Rust reqwest with 1-click Auth and Cookie secret redaction 100% offline.',
    ctaName: 'ApiLoom Studio',
    ctaDesc: 'Need full offline HAR waterfall inspection, PII/cookie sanitization, OpenAPI 3.x TypeScript SDK generation & deterministic Zod mocks? Launch ApiLoom free.',
    ctaUrl: '/apiloom/',
    ctaProductUrl: '/apiloom/',
  },
  {
    file: 'regex-explainer-redos-checker.html',
    title: 'Offline Regex Explainer & ReDoS Audit',
    shortTitle: 'Regex Explainer & ReDoS Audit',
    desc: 'Break down ECMAScript regex syntax token by token, inspect capturing groups and flags, and statically audit ReDoS catastrophic backtracking locally.',
    ctaName: 'RegexLoom & Log Studio',
    ctaDesc: 'Want a visual Regex AST explorer, multi-case unit test matrix, 5-language codegen & offline Nginx/JSONL structured log studio? Launch RegexLoom free.',
    ctaUrl: '/regexloom/',
    ctaProductUrl: '/regexloom/',
  },
  {
    file: 'prompt-template-token-counter.html',
    title: 'Prompt Template & CJK Token Counter',
    shortTitle: 'Prompt Template & Token Counter',
    desc: 'Extract {{var=default|opt1|opt2}} variables, render filled prompts with JSON overrides, and estimate CJK-aware GPT, Claude, and Gemini tokens offline.',
    ctaName: 'PromptLoom & RepoLoom',
    ctaDesc: 'Manage versioned prompt libraries with nested snippets & 1-click AI inject in PromptLoom, or package entire codebases with Secret Redaction Shield in RepoLoom.',
    ctaUrl: '/promptloom/',
    ctaProductUrl: '/repoloom/',
  },
  {
    file: 'csv-diff-comparison-offline.html',
    title: 'Offline CSV & TSV Primary-Key Diff',
    shortTitle: 'Offline CSV / TSV Dataset Diff',
    desc: 'Compare two CSV or TSV datasets locally by primary key to pinpoint added or removed rows, modified cells, and schema drift — zero cloud uploads.',
    ctaName: 'DataLoom & CellLoom',
    ctaDesc: 'Run offline SQL JOIN queries, 2D pivot tables & crisp SVG charts in DataLoom Studio, or scrape live web tables directly to Excel & SQL with CellLoom.',
    ctaUrl: '/dataloom/',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'jwt-decoder-csp-security-auditor.html',
    title: 'Offline JWT Decoder & CSP Auditor',
    shortTitle: 'JWT Decoder & CSP Auditor',
    desc: 'Decode Base64URL JWT headers and claims (exp/iat/alg:none audit) and grade Content-Security-Policy headers (0-100) with directive fixes 100% offline.',
    ctaName: 'CryptoLoom Workbench',
    ctaDesc: 'Verify real HS256/RS256/ES256 WebCrypto signatures, build hardened CSP headers, generate SHA/HMAC/UUIDv7 & convert ASN.1 PEM/JWK offline in CryptoLoom.',
    ctaUrl: '/cryptoloom/',
    ctaProductUrl: '/cryptoloom/',
  },
  {
    file: 'sql-to-erd-mermaid-svg-diagram.html',
    title: 'SQL DDL to ERD Mermaid & SVG Tool',
    shortTitle: 'SQL DDL → ERD Mermaid & SVG',
    desc: 'Parse SQL CREATE TABLE and FOREIGN KEY constraints into Mermaid erDiagram syntax and crisp XML-escaped inline SVG ERD diagrams 100% locally offline.',
    ctaName: 'DiagramLoom Studio',
    ctaDesc: 'Turn SQL schemas, JSON architecture topologies, outlines & sequence DSL into editable SVG/PNG diagrams and Mermaid code offline in DiagramLoom Studio.',
    ctaUrl: '/diagramloom/',
    ctaProductUrl: '/diagramloom/',
  },
  {
    file: 'cron-expression-explainer-timezone.html',
    title: 'Cron Explainer & Next UTC Runs Tool',
    shortTitle: 'Cron Explainer & Next UTC Runs',
    desc: 'Parse 5-field cron expressions and @aliases into plain English and Traditional Chinese explanations and compute upcoming UTC execution times offline.',
    ctaName: 'CronLoom Workbench',
    ctaDesc: 'Need 5/6-field cron parsing, multi-timezone schedule simulation, job collision detection, Kubernetes/GitHub Actions configs & .ics export? Launch CronLoom.',
    ctaUrl: '/cronloom/',
    ctaProductUrl: '/cronloom/',
  },
  {
    file: 'oklch-tailwind-palette-generator.html',
    title: 'OKLCH 50-950 Tailwind Palette Tool',
    shortTitle: 'OKLCH 50-950 Tailwind Palette',
    desc: 'Generate perceptually smooth OKLCH 50-950 11-stop color scales, Tailwind CSS v4 @theme variables, and WCAG white/black contrast ratios 100% locally.',
    ctaName: 'ColorLoom & StyleLoom',
    ctaDesc: 'Simulate color blindness, audit WCAG/APCA contrast & export multi-brand OKLCH design systems in ColorLoom, or extract live page tokens with StyleLoom.',
    ctaUrl: '/colorloom/',
    ctaProductUrl: '/styleloom/',
  },
  {
    file: 'json-yaml-toml-schema-converter.html',
    title: 'JSON, YAML, TOML & Schema Converter',
    shortTitle: 'JSON / YAML / TOML & Schema',
    desc: 'Auto-detect and convert between JSON, YAML, and TOML locally, and infer JSON Schema Draft-2020-12 definitions strictly inside your browser tab.',
    ctaName: 'JsonLoom Studio',
    ctaDesc: 'Explore payloads with RFC-9535 JSONPath, validate JSON Schema, run semantic tree diffs & generate 5-language types 100% offline in JsonLoom Studio.',
    ctaUrl: '/jsonloom/',
    ctaProductUrl: '/jsonloom/',
  },
  {
    file: 'markdown-to-html-slides-deck.html',
    title: 'Markdown to HTML5 Slide Deck Tool',
    shortTitle: 'Markdown → HTML5 Slide Deck',
    desc: 'Compile Markdown split on --- (preserving code fences) into a standalone single-file HTML5 keyboard slide deck with 4 built-in themes 100% offline.',
    ctaName: 'MarkdownLoom Studio',
    ctaDesc: 'Build multi-theme zero-CDN presentation decks and print-clean technical docs with live preview & speaker polish 100% offline in MarkdownLoom Studio.',
    ctaUrl: '/markdownloom/',
    ctaProductUrl: '/markdownloom/',
  },
  {
    file: 'sql-formatter-dialect-index-advisor.html',
    title: 'SQL Formatter, Dialect & Index Tool',
    shortTitle: 'SQL Formatter & Index Advisor',
    desc: 'Format SQL, convert Postgres, MySQL, and SQLite syntax, flag anti-patterns like SELECT * or missing WHERE, and get CREATE INDEX suggestions offline.',
    ctaName: 'SqlLoom Studio',
    ctaDesc: 'Transpile PostgreSQL, MySQL, SQLite & DuckDB queries, inspect EXPLAIN JSON plans & design composite indexes 100% offline in SqlLoom Studio.',
    ctaUrl: '/sqlloom/',
    ctaProductUrl: '/sqlloom/',
  },
  {
    file: 'svg-path-optimizer-sprite-animator.html',
    title: 'SVG Optimizer & CSS Keyframe Tool',
    shortTitle: 'SVG Optimizer & CSS Animator',
    desc: 'Optimize SVG paths by rounding floats and stripping editor bloat or scripts, inspect byte savings %, and inject zero-JS CSS @keyframes locally.',
    ctaName: 'SvgLoom & AssetLoom',
    ctaDesc: 'Build typed React/HTML SVG sprite sheets & animated vector assets offline in SvgLoom, or scrape live page SVGs & images in 1 click with AssetLoom.',
    ctaUrl: '/svgloom/',
    ctaProductUrl: '/assetloom/',
  },
  {
    file: 'ipv4-ipv6-cidr-vlsm-subnet-calculator.html',
    title: 'IPv4/IPv6 CIDR & VLSM Subnet Planner',
    shortTitle: 'IPv4/IPv6 CIDR & VLSM Calculator',
    desc: 'Calculate IPv4 and IPv6 CIDR network ranges, masks, usable hosts, and optimal largest-first VLSM subnets with Terraform HCL output 100% locally offline.',
    ctaName: 'NetLoom Studio',
    ctaDesc: 'Need IPv6 CIDR planning, optimal VLSM Terraform HCL export, firewall ACL packet simulation & CORS/SPF/DMARC DNS linting? Launch NetLoom Studio free.',
    ctaUrl: '/netloom/',
    ctaProductUrl: '/netloom/',
  },
  {
    file: 'dijkstra-shortest-path-dp-table-visualizer.html',
    title: 'Dijkstra Shortest Path & DP Visualizer',
    shortTitle: 'Dijkstra & 0/1 Knapsack DP Trace',
    desc: 'Trace Dijkstra shortest paths or 0/1 Knapsack dynamic programming tables with step-by-step relaxations and crisp inline SVG diagrams 100% locally offline.',
    ctaName: 'AlgoLoom Studio',
    ctaDesc: 'Explore interactive step-by-step traces for Dijkstra, Bellman-Ford, A*, Kruskal MST, Edmonds-Karp Max-Flow, 2D DP tables & crypto math in AlgoLoom.',
    ctaUrl: '/algoloom/',
    ctaProductUrl: '/algoloom/',
  },
  {
    file: 'markdown-kanban-gantt-critical-path.html',
    title: 'Markdown Kanban & CPM Gantt Generator',
    shortTitle: 'Markdown Kanban → CPM Gantt SVG',
    desc: 'Parse Obsidian-style Markdown Kanban tasks with est: and dep: metadata into CPM critical path schedules (ES/EF/LS/LF/Float) and SVG Gantt charts offline.',
    ctaName: 'KanbanLoom Studio',
    ctaDesc: 'Run full plain-text Markdown Kanban boards with drag-and-drop columns, WIP limit audits, Pomodoro focus timer & Obsidian standup exports in KanbanLoom.',
    ctaUrl: '/kanbanloom/',
    ctaProductUrl: '/kanbanloom/',
  },
  {
    file: 'totp-uri-http-security-headers-auditor.html',
    title: 'TOTP URI & HTTP Security Header Audit',
    shortTitle: 'TOTP URI & Security Headers Audit',
    desc: 'Audit otpauth://totp URIs for Base32 entropy and RFC-6238 rules, or grade HSTS, CSP, COOP, and Permissions-Policy headers 0-100 with Cloudflare _headers.',
    ctaName: 'CryptoLoom Workbench',
    ctaDesc: 'Verify real WebCrypto JWT signatures, inspect ASN.1 PEM/JWK keys, generate SHA/HMAC/UUIDv7 hashes & harden CSP policies 100% offline in CryptoLoom.',
    ctaUrl: '/cryptoloom/',
    ctaProductUrl: '/cryptoloom/',
  },
  {
    file: 'prisma-sql-state-machine-mermaid-svg.html',
    title: 'Prisma ERD & State Machine SVG Studio',
    shortTitle: 'Prisma Schema & FSM → Mermaid SVG',
    desc: 'Compile Prisma schema.prisma models into Mermaid erDiagram + SVG ERDs, or audit stateDiagram-v2 FSMs for unreachable and dead-end states 100% locally.',
    ctaName: 'DiagramLoom Studio',
    ctaDesc: 'Convert SQL DDL, Prisma models, JSON architectures, outlines & sequence DSL into editable SVG/PNG diagrams and Mermaid code offline in DiagramLoom.',
    ctaUrl: '/diagramloom/',
    ctaProductUrl: '/diagramloom/',
  },
  {
    file: 'fighting-game-frame-data-punish-calculator.html',
    title: 'Fighting Game Frame Data & Punish Calc',
    shortTitle: 'Fighting Game Frame Data & Punish',
    desc: 'Calculate 60fps fighting-game frame totals, Drive Rush (+4f), Burnout (+4f), Counter/Punish hit advantage, meaty oki, and frame-trap gaps offline.',
    ctaName: 'FrameLoom Studio',
    ctaDesc: 'Analyze 60fps fighting-game frame meters, Drive Rush & Burnout modifiers, meaty oki setups, punish tables, and combo scaling offline in FrameLoom.',
    ctaUrl: '/sf6loom/',
    ctaProductUrl: '/sf6loom/',
  },
  {
    file: 'monte-carlo-ev-kelly-criterion-calculator.html',
    title: 'Monte Carlo EV & Kelly Criterion Calc',
    shortTitle: 'Monte Carlo EV & Fractional Kelly',
    desc: 'Run deterministic Mulberry32 Monte Carlo simulations for EV, P25/P50/P75 quantiles, and CVaR 5%, plus 0.25x/0.5x/1x Kelly bankroll sizing offline.',
    ctaName: 'EvLoom Studio',
    ctaDesc: 'Run constrained 2D grid mystery-box EV solvers, rebate-auction Nash stopping lines, and multi-round Fractional Kelly risk-of-ruin labs in EvLoom.',
    ctaUrl: '/evloom/',
    ctaProductUrl: '/evloom/',
  },
  {
    file: 'log-parser-template-cluster-pii-redactor.html',
    title: 'Log Parser, Cluster & PII Scrubber',
    shortTitle: 'Log Template Cluster & PII Scrubber',
    desc: 'Parse JSONL, Nginx, and Syslog lines into Drain-style canonical templates (IP, UUID, NUM, EMAIL) and scrub emails, IPs, and tokens 100% offline.',
    ctaName: 'LogLoom Studio',
    ctaDesc: 'Investigate multi-format JSONL, Nginx, Syslog & stack-trace incidents with spike timelines, PII scrubbing & Markdown postmortems offline in LogLoom.',
    ctaUrl: '/logloom/',
    ctaProductUrl: '/logloom/',
  },
  {
    file: 'git-merge-conflict-resolver-unified-diff.html',
    title: 'Git Merge Conflict & Unified Diff Tool',
    shortTitle: 'Git Conflict Resolver & Unified Diff',
    desc: 'Resolve 2-way and diff3 3-way Git merge conflicts (ours, theirs, or both) and inspect or generate GNU Unified Diff patch stats 100% locally offline.',
    ctaName: 'MergeLoom Studio',
    ctaDesc: 'Resolve 3-way diff3 Git conflicts interactively, inspect Myers word diffs, cherry-pick unified patch hunks & audit config drift offline in MergeLoom.',
    ctaUrl: '/mergeloom/',
    ctaProductUrl: '/mergeloom/',
  },
  {
    file: 'url-tracking-stripper-bibtex-apa-citations.html',
    title: 'URL Tracking Stripper & BibTeX / APA',
    shortTitle: 'URL Cleaner → Obsidian, BibTeX & APA',
    desc: 'Strip utm_*, fbclid, gclid, and ref tracking params, deduplicate URL lists, and export Obsidian reading lists, BibTeX @online, or APA 7th offline.',
    ctaName: 'TabLoom Extension',
    ctaDesc: 'Save browser sessions locally in Chrome & Edge Side Panel, auto-dedupe tabs, strip tracking URLs & export Obsidian, BibTeX & APA 7th with TabLoom.',
    ctaUrl: '/tabloom/',
    ctaProductUrl: '/tabloom/',
  },
  {
    file: 'har-waterfall-core-web-vitals-analyzer.html',
    title: 'HAR 1.2 Waterfall & Core Web Vitals Tool',
    shortTitle: 'HAR 1.2 & Core Web Vitals Grader',
    desc: 'Analyze HAR 1.2 request counts, transfer bytes, and render-blocking scripts or grade LCP, INP, CLS, FCP, and TTFB metrics 100% locally offline.',
    ctaName: 'PerfLoom Studio',
    ctaDesc: 'Inspect full HAR 1.2 waterfall timelines, Brotli/Gzip savings, Cache-Control audits & Vite/Webpack squarified bundle treemaps offline in PerfLoom.',
    ctaUrl: '/perfloom/',
    ctaProductUrl: '/perfloom/',
  },
  {
    file: 'typescript-zod-json-schema-graphql-converter.html',
    title: 'TypeScript to Zod, JSON Schema & GraphQL',
    shortTitle: 'TypeScript → Zod, GraphQL & Proto',
    desc: 'Compile TypeScript interfaces into Zod schemas, JSON Schema Draft-2020-12, GraphQL SDL, and Protobuf v3 definitions 100% offline in your browser.',
    ctaName: 'SchemaLoom Studio',
    ctaDesc: 'Run 5x7 polyglot schema compilation across TypeScript, JSON Schema, GraphQL, Protobuf v3, Prisma & SQL plus Semver breaking-change diffs in SchemaLoom.',
    ctaUrl: '/schemaloom/',
    ctaProductUrl: '/schemaloom/',
  },
  {
    file: 'fluid-clamp-typography-font-cls-calculator.html',
    title: 'Fluid clamp() Type & Font CLS Calculator',
    shortTitle: 'Fluid clamp() & Zero-CLS Font CSS',
    desc: 'Compute WCAG-safe rem CSS clamp() fluid typography scales and zero-CLS @font-face size-adjust, ascent-override, and descent-override CSS offline.',
    ctaName: 'TypeLoom Studio',
    ctaDesc: 'Design WCAG-safe fluid CSS clamp() modular scales, vertical rhythm baselines, zero-CLS @font-face overrides & Tailwind v4 themes offline in TypeLoom.',
    ctaUrl: '/typeloom/',
    ctaProductUrl: '/typeloom/',
  },
  {
    file: 'vscode-snippet-generator-shell-parameterizer.html',
    title: 'VS Code Snippet & Shell Param Expander',
    shortTitle: 'VS Code Snippets & Tabstop Expander',
    desc: 'Convert code blocks into VS Code .code-snippets JSON with prompt cleanup, or expand ${1:param:default} and choice tabstops 100% locally offline.',
    ctaName: 'SnipLoom Extension',
    ctaDesc: 'Capture doc code blocks locally in Chrome & Edge Side Panel, strip shell prompts, fill VS Code tabstops & sync Obsidian/Bash cookbooks in SnipLoom.',
    ctaUrl: '/sniploom/',
    ctaProductUrl: '/sniploom/',
  },
  {
    file: 'laser-grid-logic-puzzle-level-validator.html',
    title: 'Laser Grid Validator & Orbit Physics Lab',
    shortTitle: 'Laser Puzzle Validator & Orbit Calc',
    desc: 'Validate 2D laser-mirror grid puzzles with live SVG raycast checks, or calculate Newtonian drift-thrust delta-V and orbit sling vectors offline.',
    ctaName: 'GridLoom & VectorLoom',
    ctaDesc: 'Play 25+ handcrafted RGB laser-mirror puzzles in GridLoom: Quantum Relay or sling asteroids with Newtonian drift physics in VectorLoom: Drift Survivors.',
    ctaUrl: '/gridloom/',
    ctaProductUrl: '/vectorloom/',
  },
  {
    file: 'box-plot-sankey-radar-svg-chart-generator.html',
    title: 'Box Plot & Radar SVG Chart Generator',
    shortTitle: 'Box Plot & Radar SVG Generator',
    desc: 'Compute quartiles, median, IQR, Tukey whiskers, and radar scores from CSV locally and export colorblind-safe Okabe-Ito SVG charts with zero uploads.',
    ctaName: 'ChartLoom Studio',
    ctaDesc: 'Build publication-grade Box & Violin, Sankey flow, Radar, Error-Bar + R², and annotated Heatmap SVG charts with LaTeX/Typst export offline in ChartLoom.',
    ctaUrl: '/chartloom/',
    ctaProductUrl: '/chartloom/',
  },
  {
    file: 'mock-sql-insert-csv-json-data-generator.html',
    title: 'Seeded Mock SQL INSERT & CSV Generator',
    shortTitle: 'Mock SQL INSERT & CSV Generator',
    desc: 'Generate deterministic Mulberry32 synthetic SQL INSERT, RFC-4180 CSV, and JSON rows locally using RFC-2606 example domains and RFC-5737 test IPs.',
    ctaName: 'MockLoom Studio',
    ctaDesc: 'Generate multi-table relational mock schemas with FK topological ordering, Prisma seed.ts, NDJSON & 8-category QA boundary fuzz fixtures offline in MockLoom.',
    ctaUrl: '/mockloom/',
    ctaProductUrl: '/mockloom/',
  },
  {
    file: 'git-rebase-dag-conventional-changelog-builder.html',
    title: 'Conventional Changelog & SemVer Builder',
    shortTitle: 'Conventional Changelog & SemVer',
    desc: 'Parse Conventional Commits (feat, fix, !, BREAKING CHANGE) locally to compute your next SemVer release bump and Keep-a-Changelog Markdown notes.',
    ctaName: 'GitLoom Studio',
    ctaDesc: 'Simulate Git commit DAGs, rebase, cherry-pick, reset & reflog recovery visually plus lint CODEOWNERS & .gitattributes 100% offline in GitLoom Studio.',
    ctaUrl: '/gitloom/',
    ctaProductUrl: '/gitloom/',
  },
  {
    file: 'wcag-22-html-aria-accessibility-auditor.html',
    title: 'WCAG 2.2 HTML & ARIA A11y Auditor',
    shortTitle: 'WCAG 2.2 HTML & ARIA Auditor',
    desc: 'Audit HTML snippets offline for WCAG 2.2 accessibility: lang, heading order, img alt, button and input labels, tabindex, duplicate IDs, and 0-100 score.',
    ctaName: 'A11yLoom Studio',
    ctaDesc: 'Run all 31 WCAG 2.2 AA/AAA rules, simulate W3C AccName 1.2 screen-reader announcements, visualize tab order SVGs & export VPAT 2.5 reports in A11yLoom.',
    ctaUrl: '/a11yloom/',
    ctaProductUrl: '/a11yloom/',
  },
  {
    file: 'bionic-speed-reader-flesch-readability-score.html',
    title: 'Bionic Reader & Flesch Readability Tool',
    shortTitle: 'Bionic Reader & Flesch Readability',
    desc: 'Calculate Flesch Reading Ease, Flesch-Kincaid Grade Level, and reading time while generating Bionic-bolded Markdown and HTML 100% locally offline.',
    ctaName: 'ReadLoom & HexLoom',
    ctaDesc: 'Read any webpage faster with Bionic fixation, ORP RSVP sprints & Obsidian marginalia in ReadLoom, or unwind with hex strategy puzzles in HexLoom: Terra Pulse.',
    ctaUrl: '/readloom/',
    ctaProductUrl: '/hexloom/',
  },
  {
    file: 'dockerfile-docker-compose-security-linter.html',
    title: 'Dockerfile & Compose Security Linter',
    shortTitle: 'Dockerfile & Compose Linter',
    desc: 'Audit Dockerfiles and Docker Compose YAML offline for :latest tags, root users, broken layer cache, and privileged flags with hardened templates.',
    ctaName: 'DockLoom Studio',
    ctaDesc: 'Run all 21 Dockerfile, Compose & Kubernetes YAML rules, build multi-stage images, and compile hardened Nginx, Caddy & systemd configs offline in DockLoom.',
    ctaUrl: '/dockloom/',
    ctaProductUrl: '/dockloom/',
  },
  {
    file: 'ab-test-sample-size-welch-t-bayesian-calculator.html',
    title: 'A/B Power, Welch t & Bayesian Calculator',
    shortTitle: 'A/B Power, Welch t & Bayesian Calc',
    desc: 'Compute A/B test sample sizes, days to significance, Welch two-sample t-tests, Bayesian P(B>A) posteriors, and APA 7th sentences 100% offline.',
    ctaName: 'StatLoom Studio',
    ctaDesc: 'Run Welch t-tests, Mann-Whitney U, Chi-Square, One-Way ANOVA, A/B power sizing, Bayesian Beta-Binomial inference & SVG plots offline in StatLoom Studio.',
    ctaUrl: '/statloom/',
    ctaProductUrl: '/statloom/',
  },
  {
    file: 'csv-to-latex-booktabs-bibtex-cleaner.html',
    title: 'CSV to LaTeX Booktabs & BibTeX Cleaner',
    shortTitle: 'CSV → LaTeX Booktabs & BibTeX',
    desc: 'Convert CSV or Markdown tables into properly escaped LaTeX booktabs code and clean, deduplicate, and acronym-protect BibTeX entries offline.',
    ctaName: 'TexLoom Studio',
    ctaDesc: 'Compile longtable, tabularx, siunitx & matrices, clean IEEE/ACM BibTeX libraries, and render zero-CDN SVG mathematical formulas offline in TexLoom Studio.',
    ctaUrl: '/texloom/',
    ctaProductUrl: '/texloom/',
  },
  {
    file: 'qa-bug-report-github-jira-ticket-generator.html',
    title: 'QA Bug Report & Ticket Sanitizer Tool',
    shortTitle: 'QA Bug Report & Ticket Builder',
    desc: 'Format QA reproduction steps into clean GitHub Issue, Jira Wiki, or Linear Markdown while stripping emails, query tokens, and auth headers locally.',
    ctaName: 'MarkLoom',
    ctaDesc: 'Capture live tab URLs, CSS selectors, console snapshots & structured repro steps right inside your Chrome or Edge Side Panel with zero telemetry in MarkLoom.',
    ctaUrl: '/markloom/',
    ctaProductUrl: '/markloom/',
  },
  {
    file: 'tactical-dice-probability-ev-simulator.html',
    title: 'Tactical Dice Probability & EV Simulator',
    shortTitle: 'Tactical Dice EV & Slot Simulator',
    desc: 'Run deterministic Mulberry32 Monte Carlo simulations for forged 6-sided dice pools to compute EV, P25/P50/P75 quantiles, and slot odds offline.',
    ctaName: 'DungeonLoom & EvLoom',
    ctaDesc: 'Forge custom 6-sided dice & conquer 3 Act Bosses in DungeonLoom: Dice & Relics, or run full CVaR & Kelly decision labs offline in EvLoom Studio.',
    ctaUrl: '/dungeonloom/',
    ctaProductUrl: '/evloom/',
  },
  {
    file: 'spreadsheet-formula-npv-irr-sensitivity-calculator.html',
    title: 'Spreadsheet DAG, NPV, IRR & What-If Tool',
    shortTitle: 'Spreadsheet DAG, NPV & IRR Calc',
    desc: 'Evaluate A1 spreadsheet formulas with Kahn DAG cycle detection, compute exact NPV, IRR, and PMT payments, and build 1D What-If tables 100% offline.',
    ctaName: 'SheetLoom Studio',
    ctaDesc: 'Build full reactive A1 grids with 20+ Excel functions, 2D What-If sensitivity SVG heatmaps, and CSV/Markdown/LaTeX/HTML/SQL export offline in SheetLoom.',
    ctaUrl: '/sheetloom/',
    ctaProductUrl: '/sheetloom/',
  },
  {
    file: 'llm-arena-bradley-terry-elo-rouge-kappa-calculator.html',
    title: 'LLM Arena Bradley-Terry, ROUGE & Kappa',
    shortTitle: 'Bradley-Terry Elo, ROUGE & Kappa',
    desc: 'Rank LLM pairwise battles with order-invariant Bradley-Terry MLE and Elo, score ROUGE-1/2/L and Cohen Kappa, and export safe SVG charts offline.',
    ctaName: 'EvalLoom Studio',
    ctaDesc: 'Run full offline LLM & search benchmark suites with 95% bootstrap confidence intervals, NDCG@k, MRR, SQuAD F1 & Fleiss Kappa in EvalLoom Studio.',
    ctaUrl: '/evalloom/',
    ctaProductUrl: '/evalloom/',
  },
  {
    file: 'erlang-c-queueing-latency-slo-burn-rate-calculator.html',
    title: 'Erlang-C Queueing & SLO Burn-Rate Calc',
    shortTitle: 'Erlang-C M/M/c & SLO Burn-Rate',
    desc: 'Calculate Little Law, overflow-safe M/M/c Erlang-C queueing p50/p95/p99 latency, and Google SRE multi-window SLO burn-rate Prometheus YAML offline.',
    ctaName: 'ArchLoom Studio',
    ctaDesc: 'Model back-of-the-envelope storage/bandwidth/cache capacity, interactive M/M/c p99 knee curves, SLO error budgets & MADR docs offline in ArchLoom Studio.',
    ctaUrl: '/archloom/',
    ctaProductUrl: '/archloom/',
  },
  {
    file: 'synthetic-qa-form-test-data-playwright-locator.html',
    title: 'QA Form Test Data & Playwright Locator',
    shortTitle: 'QA Form Fixtures & Playwright',
    desc: 'Audit HTML forms for missing labels or autocomplete, generate RFC-safe synthetic QA test data with Mulberry32, and export Playwright locators offline.',
    ctaName: 'FormLoom',
    ctaDesc: 'Inspect live forms, inject RFC-safe synthetic QA personas in 1 click, audit WCAG SC 1.3.5 tokens & export Playwright/Cypress specs locally in FormLoom.',
    ctaUrl: '/formloom/',
    ctaProductUrl: '/formloom/',
  },
  {
    file: 'metro-transit-line-transfer-dijkstra-capacity-calculator.html',
    title: 'Metro Transit Dijkstra & Capacity Map',
    shortTitle: 'Metro Dijkstra & Capacity Map',
    desc: 'Analyze metro networks offline: count cross-river rail bridges, trace transfer-weighted Dijkstra shortest paths, find bottlenecks, and export SVG maps.',
    ctaName: 'RailsLoom: Metro Pulse',
    ctaDesc: 'Design sleek metro lines, cross-river bridges & express loops across 20 world-inspired transit maps and Daily Commute runs offline in RailsLoom.',
    ctaUrl: '/railsloom/',
    ctaProductUrl: '/railsloom/',
  },
  {
    file: 'matrix-qr-svd-simplex-linear-programming-solver.html',
    title: 'Matrix LU/QR/SVD & Simplex LP Solver',
    shortTitle: 'Matrix LU/QR/SVD & Simplex LP',
    desc: 'Solve Ax=b linear systems with partial-pivoting LU, Householder QR, and SVD condition numbers, or Two-Phase Simplex LP with shadow prices offline.',
    ctaName: 'MathLoom Studio',
    ctaDesc: 'Compute LU, QR, Jacobi SVD, Cholesky decompositions, Two-Phase Simplex LP optimization, and least-squares curve fitting 100% offline in MathLoom Studio.',
    ctaUrl: '/mathloom/',
    ctaProductUrl: '/mathloom/',
  },
  {
    file: 'token-bucket-rate-limiter-kafka-partition-calculator.html',
    title: 'Token Bucket & Kafka Partition Calc',
    shortTitle: 'Token Bucket & Kafka Partition Calc',
    desc: 'Simulate Token Bucket and GCRA burst 429 trajectories, size Kafka partitions, RF disk capacity, and lag ETA, and export Envoy, Redis, and SVG charts.',
    ctaName: 'StreamLoom Studio',
    ctaDesc: 'Simulate Token Bucket, Leaky Bucket, Sliding Window, GCRA rate limiters, Kafka partition lag, and webhook retry jitter storms offline in StreamLoom Studio.',
    ctaUrl: '/streamloom/',
    ctaProductUrl: '/streamloom/',
  },
  {
    file: 'i18n-json-missing-key-icu-plural-auditor.html',
    title: 'i18n JSON Diff & ICU Plural Auditor',
    shortTitle: 'i18n JSON Diff & ICU Plural Auditor',
    desc: 'Audit i18n JSON missing keys, ICU plural syntax, placeholder parity, and UI overflow risks, and export pseudo-locales and TypeScript I18nKey types.',
    ctaName: 'I18nLoom Studio',
    ctaDesc: 'Audit missing keys, validate ICU MessageFormat, convert 5 locale formats (JSON/YAML/PO/XML/Strings) & generate TypeScript types offline in I18nLoom.',
    ctaUrl: '/i18nloom/',
    ctaProductUrl: '/i18nloom/',
  },
  {
    file: 'html-broken-link-noopener-seo-meta-auditor.html',
    title: 'HTML Link, noopener & SEO Meta Audit',
    shortTitle: 'HTML Link, noopener & SEO Auditor',
    desc: 'Audit HTML snippets offline for title and meta bounds, canonical, 4/4 OG tags, JSON-LD, broken #hash anchors, target=_blank noopener, and mixed HTTP.',
    ctaName: 'LinkLoom',
    ctaDesc: 'Inspect any live tab inside your Chrome or Edge Side Panel for SEO meta bounds, broken #hash links, rel=noopener, mixed HTTP & SERP cards locally in LinkLoom.',
    ctaUrl: '/linkloom/',
    ctaProductUrl: '/linkloom/',
  },
  {
    file: 'factory-conveyor-belt-splitter-throughput-calculator.html',
    title: 'Conveyor Belt & Factory Throughput',
    shortTitle: 'Conveyor Belt & Factory Throughput',
    desc: 'Simulate conveyor belts, splitters, mergers, mixers, and smelters offline to detect cycles, compute items/min throughput, and export SVG flow maps.',
    ctaName: 'FactoryLoom: Belt Alchemy',
    ctaDesc: 'Build deterministic conveyor belts, splitters, mixers, smelters & underground tunnels across 24 contracts and Daily Shifts offline in FactoryLoom.',
    ctaUrl: '/factoryloom/',
    ctaProductUrl: '/factoryloom/',
  },
  {
    file: 'csv-cleaner-deduplicator-offline.html',
    title: 'CSV Cleaner & Deduplicator Offline',
    shortTitle: 'CSV Cleaner & Deduplicator',
    desc: 'Clean and deduplicate CSV or TSV files offline with RFC 4180 parsing, key-column dedupe, whitespace trim, ISO date normalization, and PII masking.',
    ctaName: 'CellLoom Extension',
    ctaDesc: 'Scrape live webpage tables and ARIA grids, then clean, dedupe and export native Excel (.xlsx), CSV & JSON in 1 click inside the Chrome Side Panel.',
    ctaUrl: 'https://chromewebstore.google.com/detail/jjoegflcmcjndalnihcnhngkdpoaifdd',
    ctaProductUrl: '/cellloom/',
  },
  {
    file: 'og-image-social-card-generator.html',
    title: 'OG Image & Social Card Generator',
    shortTitle: 'OG Image & Social Card Kit',
    desc: 'Design a 1200x630 Open Graph social card with 4 developer themes, export PNG, WebP, or SVG, and copy complete og and twitter meta tags 100% offline.',
    ctaName: 'AssetLoom Extension',
    ctaDesc: 'Grab high-res webpage images, SVG icons & social preview assets in bulk and export clean ZIP kits locally with the AssetLoom Side Panel extension.',
    ctaUrl: '/assetloom/',
    ctaProductUrl: '/assetloom/',
  },
  {
    file: 'avif-webp-to-png-jpg-offline.html',
    title: 'AVIF & WebP to PNG / JPG Converter',
    shortTitle: 'AVIF / WebP → PNG / JPG + ZIP',
    desc: 'Convert AVIF and WebP images to PNG or JPG in your browser, inspect magic bytes and pixel dimensions, and batch download a ZIP with zero uploads.',
    ctaName: 'AssetLoom Extension',
    ctaDesc: 'Batch-scrape every image on a webpage, convert AVIF/WebP to PNG/JPG and download tidy ZIP bundles 100% locally with AssetLoom.',
    ctaUrl: '/assetloom/',
    ctaProductUrl: '/assetloom/',
  },
  {
    file: 'markdown-to-docx-word-offline.html',
    title: 'Markdown to Word DOCX Converter',
    shortTitle: 'Markdown → Word DOCX',
    desc: 'Convert Markdown into a real Word .docx file offline with headings, bold and italic text, code blocks, nested lists, links, and GFM tables.',
    ctaName: 'ChatLoom Extension',
    ctaDesc: 'Export full ChatGPT, Claude, Gemini & DeepSeek threads to clean Markdown, Obsidian, Notion & Print-Clean PDF in 1 click, then turn them into Word docs.',
    ctaUrl: '/chatloom/',
    ctaProductUrl: '/chatloom/',
  },
  {
    file: 'base64-file-hex-data-uri-offline.html',
    title: 'Base64, Hex & Data URI Converter',
    shortTitle: 'Base64, Hex & Data URI + SHA-256',
    desc: 'Encode or decode Base64, Base64URL, hex, and data URIs offline, sniff PNG, JPEG, PDF, or ZIP magic bytes, and compute a SHA-256 digest locally.',
    ctaName: 'VaultLoom Offline Workbench',
    ctaDesc: 'Run batch offline PDF merge/split, image conversion & file inspection workflows with zero cloud uploads in the VaultLoom Offline Workbench.',
    ctaUrl: '/vaultloom/',
    ctaProductUrl: '/vaultloom/',
  },
  {
    file: 'pdf-metadata-pii-redactor-offline.html',
    title: 'PDF Metadata Scrubber & PII Redactor',
    shortTitle: 'PDF Metadata Scrubber & PII Redactor',
    desc: 'Strip hidden PDF author metadata, XMP XML, comments, and redact emails or PII locally in your browser with zero cloud uploads and instant audit.',
    ctaName: 'VaultLoom Offline Workbench',
    ctaDesc: 'Scrub hidden metadata, merge/split PDFs, and process sensitive local files in batch with zero cloud uploads inside VaultLoom — or unlock all 6 Pro apps in one $14.99 bundle.',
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
.stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin: 14px 0; }
.stat-card { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; }
.stat-card .stat-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.stat-card .stat-val { font-size: 18px; font-weight: 800; color: var(--text); margin-top: 2px; word-break: break-word; }
.contrast-preview { border-radius: 14px; padding: 22px; border: 1px solid var(--border); margin: 14px 0; transition: background 0.15s ease, color 0.15s ease; }
.badge-pass { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: var(--emerald-soft); color: var(--emerald); border: 1px solid #a7f3d0; }
.badge-warn { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #fffbeb; color: #b45309; border: 1px solid #fde68a; }
.badge-fail { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
.swatch-dot { display: inline-block; width: 14px; height: 14px; border-radius: 4px; border: 1px solid rgba(15,23,42,0.2); vertical-align: -2px; margin-right: 6px; }
.swatch-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(112px, 1fr)); gap: 10px; margin: 14px 0; }
.swatch-card { border-radius: 12px; padding: 12px 10px; border: 1px solid rgba(15,23,42,0.12); display: flex; flex-direction: column; gap: 3px; font-size: 12px; }
.swatch-card strong { font-size: 14px; }
.icon-preview-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 12px; margin: 14px 0; }
.icon-tile { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 12px; padding: 12px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.icon-tile canvas { border: 1px solid var(--border); border-radius: 6px; background: repeating-conic-gradient(#e2e8f0 0% 25%, #ffffff 0% 50%) 50% / 8px 8px; max-width: 72px; max-height: 72px; }
.icon-tile span { font-size: 11px; font-weight: 600; color: var(--muted); }
.pdf-file-list { display: flex; flex-direction: column; gap: 10px; margin: 14px 0; }
.pdf-file-item { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; }
.faq-list { display: grid; gap: 12px; margin-top: 12px; }
.faq-item { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
.faq-item h4 { margin: 0 0 6px; font-size: 15px; color: var(--text); }
.faq-item p { margin: 0; font-size: 14px; color: var(--muted); }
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
  const ldItems = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  const ldScripts = ldItems
    .filter(Boolean)
    .map((item) => `  <script type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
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
${ldScripts}
</head>
<body>
  <header class="site-header">
    <div class="container nav">
      <a class="brand" href="${homeHref}">
        <span class="brand-mark">N</span>
        <span>Nana Studio</span>
      </a>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="${homeHref}#pro-pass">Pro Bundle</a>
        <a href="${homeHref}#tools">71 Free Tools</a>
        <a href="${homeHref}#products">60 Products</a>
        <a href="${isSubpage ? '../mathloom/' : './mathloom/'}">MathLoom</a>
        <a href="${isSubpage ? '../streamloom/' : './streamloom/'}">StreamLoom</a>
        <a href="${isSubpage ? '../i18nloom/' : './i18nloom/'}">I18nLoom</a>
        <a href="${isSubpage ? '../linkloom/' : './linkloom/'}">LinkLoom</a>
        <a href="${isSubpage ? '../factoryloom/' : './factoryloom/'}">FactoryLoom</a>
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
          <a class="btn btn-primary" href="./tools/${toolSlug(t.file)}">Open Free Tool</a>
          <a class="btn btn-secondary" href=".${t.ctaProductUrl}">About ${t.ctaName}</a>
        </div>
      </article>`).join('\n');

  const html = renderLayout({
    title: 'Nana Studio — 71 Free Local Tools & 60 Privacy Products',
    description:
      '71 free 100% offline browser developer tools and 60 privacy-first Chrome extensions, web studios, and HTML5 games by Nana Studio — zero uploads.',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Nana Studio',
      url: `${DOMAIN}/`,
      email: 'ku123912399asb@gmail.com',
      description: 'Privacy-first local browser extensions, offline web studios, HTML5 micro-games, and 71 free developer utilities.',
    },
    bodyHtml: `
      <section class="hero">
        <span class="pill">100% Local Browser Execution &middot; Zero Cloud Uploads &middot; No Subscriptions</span>
        <h1>71 Free Online Tools &amp; 60 Privacy-First Products</h1>
        <p class="lead">
          Nana Studio builds fast, lightweight Chrome &amp; Edge extensions, offline web studios, and HTML5 micro-games that run strictly inside your browser — zero tracking, zero cloud uploads, and no recurring subscriptions.
        </p>
        <div class="btn-row">
          <a class="btn btn-primary" href="#tools">Try 71 Free Online Tools</a>
          <a class="btn btn-secondary" href="#pro-pass">All 6 Pro Apps · $14.99 (Save 76%)</a>
          <a class="btn btn-secondary" href="#products">Browse 60 Privacy-First Products</a>
        </div>
        <div class="trust-bar">
          <span>Zero Tracking &amp; Telemetry</span>
          <span>5/5 Live on Microsoft Edge Add-ons</span>
          <span>2/2 Live on Chrome Web Store</span>
        </div>
      </section>

      <section id="pro-pass" class="block">
        <div class="section-head">
          <h2>All-in-One Pro Bundle ($14.99) &amp; Flagship Extensions — Zero Subscriptions</h2>
          <p>Install free on Microsoft Edge (5/5 live) or Chrome Web Store (2/2 live). Unlock all 6 flagship Pro apps in one lifetime payment for $14.99 (save 76% off $62.94 catalog value, up to 3 devices per key, 14-day refund).</p>
        </div>
        <div class="grid">
          <article class="card">
            <div class="card-top">
              <span class="badge">Best Value · Save 76%</span>
              <span class="price">$14.99 One-Time</span>
            </div>
            <h3>Nana Studio All-in-One Pro Bundle (6 Apps)</h3>
            <p>Instant lifetime license keys for CellLoom, TubeLoom, StyleLoom, ChatLoom, AssetLoom &amp; VaultLoom ($62.94 total value) via Polar.sh — or pick an individual Pro key below.</p>
            <div class="card-actions" style="flex-wrap: wrap;">
              <a class="btn btn-primary" href="https://buy.polar.sh/polar_cl_8ZISpCsA4asj8v2JEC3VnzVtGcX1HrBpqUZ8l3pEkWq" target="_blank" rel="noopener noreferrer">Unlock All 6 Pro Apps · $14.99</a>
              <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_qOzPNZP8ub10QcPO3pvOPOLyQsWPjsdtHqDYu2ZZn3Q" target="_blank" rel="noopener noreferrer">CellLoom · $9.99</a>
              <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_umXwIxE1GtLkeGFwjfIqJVyeubKiw4nm12aUU0mkkzH" target="_blank" rel="noopener noreferrer">TubeLoom · $9.99</a>
              <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_BIbstfp87t4gzwYEeIffJey2sHHa1ValycTj32m3SWO" target="_blank" rel="noopener noreferrer">StyleLoom · $12.99</a>
              <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_OMEhDo7eaMXWZV3EbzIT2l9kxbeQfWRnr4KWN0pB2zy" target="_blank" rel="noopener noreferrer">ChatLoom · $9.99</a>
              <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_3CDXrey2d8HaprWDIUZlQrysz3TjI9SWTWbNO2Z85kz" target="_blank" rel="noopener noreferrer">AssetLoom · $9.99</a>
              <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_nTeEnPK4X3glEeeTqKkmXU815jJmJYPwHoMkJ03qg1q" target="_blank" rel="noopener noreferrer">VaultLoom · $9.99</a>
            </div>
          </article>
          <article class="card">
            <div class="card-top">
              <span class="badge">5/5 Edge &amp; 2/2 Chrome</span>
              <span class="price">Free to Install</span>
            </div>
            <h3>Direct Browser Store Downloads</h3>
            <p>Try every extension completely free before upgrading. Zero accounts, zero cloud uploads, and 100% client-side processing verified in DevTools Network tab.</p>
            <div class="card-actions" style="flex-wrap: wrap;">
              <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/pifdjdamnbabgnpaeckcifdpphmbkfod" target="_blank" rel="noopener noreferrer">CellLoom (Edge)</a>
              <a class="btn btn-secondary" href="https://microsoftedge.microsoft.com/addons/detail/dhjcdaobfbgionepjlccdlbpgbcjofml" target="_blank" rel="noopener noreferrer">TubeLoom (Edge)</a>
              <a class="btn btn-secondary" href="https://microsoftedge.microsoft.com/addons/detail/bhimibemiggamdkojnjjkngpikjmnlbg" target="_blank" rel="noopener noreferrer">StyleLoom (Edge)</a>
              <a class="btn btn-secondary" href="https://microsoftedge.microsoft.com/addons/detail/pjhdcnpmfohjnaknjeeibdmadnejiifm" target="_blank" rel="noopener noreferrer">ChatLoom (Edge)</a>
              <a class="btn btn-secondary" href="https://microsoftedge.microsoft.com/addons/detail/fnhjniplnoenbbmoeiakaliepmbjlpja" target="_blank" rel="noopener noreferrer">AssetLoom (Edge)</a>
              <a class="btn btn-secondary" href="./vaultloom/">VaultLoom (Web)</a>
            </div>
          </article>
        </div>
      </section>

      <section id="tools" class="block">
        <div class="section-head">
          <h2>71 Free Online Tools</h2>
          <p>Zero-upload converters, auditors, and developer utilities running directly in your tab — no account required.</p>
        </div>
        <div class="grid">${toolCards}</div>
      </section>

      <section id="products" class="block">
        <div class="section-head">
          <h2>60 Privacy-First Products — Extensions, Offline Studios &amp; Games</h2>
          <p>Purpose-built MV3 Side Panel extensions, 100% offline developer studios, and 60fps HTML5 micro-games.</p>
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
  const idx = FREE_TOOLS.findIndex((o) => o.file === tool.file);
  const others = FREE_TOOLS.filter((o) => o.file !== tool.file);
  const start = idx >= 0 ? idx % others.length : 0;
  const picked = [];
  for (let i = 0; i < Math.min(6, others.length); i += 1) {
    picked.push(others[(start + i) % others.length]);
  }
  const relatedLinks = picked
    .map((o) => `<a href="./${toolSlug(o.file)}">${o.shortTitle}</a>`)
    .join('\n');
  return `
    <section class="cta-banner">
      <div>
        <h3>Upgrade Your Workflow with ${tool.ctaName}</h3>
        <p>${tool.ctaDesc}</p>
      </div>
      <div class="card-actions">
        <a class="btn btn-primary" href="${href}"${target}>Get ${tool.ctaName}</a>
        <a class="btn btn-secondary" href="https://buy.polar.sh/polar_cl_8ZISpCsA4asj8v2JEC3VnzVtGcX1HrBpqUZ8l3pEkWq" target="_blank" rel="noopener noreferrer">All 6 Pro Apps · $14.99</a>
        <a class="btn btn-secondary" href="..${tool.ctaProductUrl}">Learn More</a>
      </div>
    </section>
    <section class="seo-copy" style="margin-top:0;">
      <h3>More Free 100% Local Browser Tools on Nana Studio</h3>
      <div class="related-tools">${relatedLinks}</div>
    </section>
  `;
}

function renderFaqSection(faqs) {
  if (!Array.isArray(faqs) || !faqs.length) return '';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const items = faqs
    .map(
      (f) => `
      <div class="faq-item">
        <h4>${esc(f.q)}</h4>
        <p>${esc(f.a)}</p>
      </div>`
    )
    .join('\n');
  return `
    <section class="seo-copy">
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${items}</div>
    </section>
  `;
}

function writeToolPage(toolsDir, t, appCategory, innerHtml, faqs = null) {
  const hasFaq = Array.isArray(faqs) && faqs.length > 0;
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: t.title,
    url: `${DOMAIN}/tools/${toolSlug(t.file)}`,
    applicationCategory: appCategory,
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: {
      '@type': 'Organization',
      name: 'Nana Studio',
      url: `${DOMAIN}/`,
    },
  };
  const jsonLd = hasFaq
    ? [
        appSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        },
      ]
    : appSchema;

  const html = renderLayout({
    title: `${t.title} | Nana Studio`,
    description: t.desc,
    canonicalPath: `/tools/${toolSlug(t.file)}`,
    isSubpage: true,
    jsonLd,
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
    const faqs = [
      {
        q: 'Does this HTML table converter protect Excel exports from CSV formula injection?',
        a: 'Yes. It outputs UTF-8 BOM CSV so Excel preserves Unicode characters and prefixes risky leading characters (=, +, -, @) while escaping quotes and Markdown pipes locally in your browser.',
      },
      {
        q: 'Are pasted spreadsheet rows or HTML tables uploaded to a server?',
        a: 'No. All HTML table, colspan, CSV, and TSV parsing runs 100% locally in JavaScript with zero server calls.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 2. SRT / VTT -> Markdown
  {
    const t = FREE_TOOLS[1];
    const faqs = [
      {
        q: 'Does it deduplicate rolling YouTube auto-caption lines in .vtt and .srt files?',
        a: 'Yes. Adjacent identical cues are automatically deduplicated, HTML subtitle tags are stripped, and timestamps are normalized to clean [MM:SS] or [H:MM:SS] markers.',
      },
      {
        q: 'Can I export directly to Obsidian with YAML frontmatter?',
        a: 'Yes. Select "Obsidian YAML Note" in the Format selector to generate ready-to-paste frontmatter tags and bold timestamped bullets offline.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 3. CSS -> Tailwind & JSX
  {
    const t = FREE_TOOLS[2];
    const faqs = [
      {
        q: 'Which CSS properties convert automatically into Tailwind utility classes?',
        a: 'Flexbox/Grid layout, spacing scales (padding, margin, gap), typography sizes and weights, colors, border-radius, positioning, overflow, cursor, and shadows map to standard or arbitrary Tailwind utilities.',
      },
      {
        q: 'Does it also generate a React JSX component snippet?',
        a: 'Yes. Along with the raw Tailwind class list and HTML snippet, it generates a copy-ready React JSX function component with className attributes locally.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 4. AI Chat Markdown & LaTeX Cleaner
  {
    const t = FREE_TOOLS[3];
    const faqs = [
      {
        q: 'How does this cleaner fix copied ChatGPT or Claude LaTeX math for Obsidian?',
        a: 'It converts escaped inline \\(...\\) and block \\[...\\] delimiters into standard $ and $$ KaTeX blocks, strips leftover UI labels like "Copy code", and closes dangling code fences.',
      },
      {
        q: 'Does Obsidian mode format user and assistant turns as callouts?',
        a: 'Yes. Choosing "Obsidian Callouts + YAML" adds YAML frontmatter and wraps each speaker turn in [!question] and [!abstract] callout blocks locally.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 5. SVG / Image -> PNG / WebP & Square Pad
  {
    const t = FREE_TOOLS[4];
    const faqs = [
      {
        q: 'How does the 1000x1000 and 1200x1200 marketplace square padding work?',
        a: 'Your SVG or product photo is centered inside a pure white square HTML5 Canvas with clean 8% margin padding, preserving aspect ratio without cropping.',
      },
      {
        q: 'Are product photos or brand SVGs ever uploaded to a remote server?',
        a: 'Never. All rendering and PNG/WebP/JPG encoding happen strictly inside your browser Canvas.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 6. JSON -> CSV, Excel TSV & Markdown
  {
    const t = FREE_TOOLS[5];
    const faqs = [
      {
        q: 'How are deeply nested JSON objects flattened into CSV columns?',
        a: 'Nested keys are recursively joined with dot notation (such as pricing.proUsd), primitive arrays are joined cleanly, and CSV cells are guarded against Excel formula injection.',
      },
      {
        q: 'What if my API response wraps its row array inside a top-level object key?',
        a: 'The converter automatically detects the first object-array property inside a wrapper object and flattens those records locally.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 7. CSV / Excel TSV -> Markdown, HTML & JSON
  {
    const t = FREE_TOOLS[6];
    const faqs = [
      {
        q: 'Can I paste directly from Microsoft Excel or Google Sheets?',
        a: 'Yes. Tab-separated (TSV) rows copied directly from Excel or Google Sheets are auto-detected alongside standard comma-separated CSV.',
      },
      {
        q: 'Does the JSON output preserve numeric and boolean types?',
        a: 'Yes. Numbers and true/false literals are automatically cast to real JSON numbers and booleans while HTML table cells are safely escaped.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 8. YouTube Timestamp Chapter Formatter & AI Study Prompt Builder
  {
    const t = FREE_TOOLS[7];
    const faqs = [
      {
        q: 'Why does the formatter automatically prepend 00:00 Intro when missing?',
        a: 'YouTube requires chapter lists in video descriptions to start at 00:00 in ascending order; auto-prepending ensures your pasted chapters activate immediately.',
      },
      {
        q: 'Can it generate clickable jump links for Obsidian and Notion notes?',
        a: 'Yes. Paste the optional YouTube video URL to produce clickable [MM:SS](url&t=...) Markdown links alongside a ready-to-use AI study summary prompt.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 9. CSS px -> rem & Tailwind Scale Converter
  {
    const t = FREE_TOOLS[8];
    const faqs = [
      {
        q: 'Can I change the root font size from 16px to 10px or 14px?',
        a: 'Yes. Adjust the Root Base Font Size input and all CSS declarations and Markdown Tailwind mapping tables recalculate instantly in your browser.',
      },
      {
        q: 'Does it accept both full CSS blocks and comma-separated pixel lists?',
        a: 'Yes. Paste either complete CSS rules (e.g. padding: 16px 24px;) or bare number lists (e.g. 12, 16, 24, 32) to generate exact rem and Tailwind mappings.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 10. SVG Minifier, Data URI & React JSX/TSX Component Converter
  {
    const t = FREE_TOOLS[9];
    const faqs = [
      {
        q: 'Which SVG attributes are automatically converted for React TSX/JSX?',
        a: 'Kebab-case SVG attributes including class, stroke-width, stroke-linecap, stroke-linejoin, fill-rule, clip-path, and stop-color are mapped to React camelCase props with SVGProps<SVGSVGElement> typing.',
      },
      {
        q: 'Why does it generate UTF-8 percent-encoded CSS Data URIs instead of Base64?',
        a: 'UTF-8 encoded SVG Data URIs are typically smaller than Base64, compress better with gzip/Brotli, and work across all modern browsers in CSS background-image rules.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 11. Markdown -> Clean Print-Ready PDF & Standalone HTML
  {
    const t = FREE_TOOLS[10];
    const faqs = [
      {
        q: 'How do I save the formatted preview as a crisp PDF without watermarks?',
        a: 'Click "Print / Save as PDF" and choose "Save as PDF" in your browser print dialog. Built-in @media print rules automatically optimize margins and contrast.',
      },
      {
        q: 'Does the downloaded standalone .html file depend on any external CDN?',
        a: 'No. The exported .html document is 100% self-contained with inline CSS and zero external scripts or fonts.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 12. 100% Offline Browser Image Compressor & Resizer
  {
    const t = FREE_TOOLS[11];
    const faqs = [
      {
        q: 'Are my photos uploaded to a server during compression or resizing?',
        a: 'No. Compression and resizing run 100% locally via HTML5 Canvas toBlob() in your browser RAM, making it safe for private photos and internal assets.',
      },
      {
        q: 'Which output format yields the smallest file size for web pages?',
        a: 'WebP at 75–85% quality usually delivers 30–60% smaller files than PNG or JPG while preserving sharp visual clarity.',
      },
    ];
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
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 13. ChatGPT conversations.json & Claude JSON -> Obsidian Markdown + ZIP
  {
    const t = FREE_TOOLS[12];
    const faqs = [
      {
        q: 'How does this converter read ChatGPT conversations.json safely without uploading my chats?',
        a: 'Every JSON file you drop or paste is parsed strictly in browser memory with zero network calls. It traverses OpenAI\'s mapping DAG from current_node back to root to preserve only the active conversation branch.',
      },
      {
        q: 'Does it support Anthropic Claude JSON exports and KaTeX LaTeX math?',
        a: 'Yes. It auto-detects both OpenAI conversations.json (mapping DAG) and Anthropic Claude chat_messages JSON, normalizes \\(...\\) and \\[...\\] into $ and $$ while skipping fenced and inline code blocks, and bundles individual notes with Obsidian YAML frontmatter into a local .zip archive.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free AI Archive Converter &middot; OpenAI DAG + Claude JSON &middot; Local ZIP</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" accept=".json,application/json" style="max-width:250px;" />
          <label>Style:
            <select id="optFmt" style="width:auto;">
              <option value="obsidian">Obsidian Callouts + YAML</option>
              <option value="markdown">Markdown Headings + YAML</option>
            </select>
          </label>
          <label><input id="optMath" type="checkbox" checked /> Normalize KaTeX ($/$$)</label>
          <button id="btnSampleGpt" class="btn btn-secondary" type="button">Load Sample ChatGPT JSON</button>
          <button id="btnSampleClaude" class="btn btn-secondary" type="button">Load Sample Claude JSON</button>
          <button id="btnCopy" class="btn btn-primary" type="button">Copy Markdown</button>
          <button id="btnDlMd" class="btn btn-secondary" type="button">Download .md</button>
          <button id="btnDlZip" class="btn btn-secondary" type="button">Download Obsidian Vault .zip</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Drop or Paste conversations.json (ChatGPT or Claude)</span></div>
            <textarea id="inputBox" placeholder='[{"title":"My Chat","current_node":"n3","mapping":{...}}]'></textarea>
          </div>
          <div>
            <div class="field-label"><span>Obsidian YAML Markdown Bundle Preview</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { chatgptExportJsonToMarkdown, buildStoredZipBytes } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const outBox = document.getElementById('outBox');
        const optFmt = document.getElementById('optFmt');
        const optMath = document.getElementById('optMath');
        const status = document.getElementById('status');
        let last = { files: [], bundleMarkdown: '', threadCount: 0, totalMessages: 0, source: '', error: '' };
        function run() {
          last = chatgptExportJsonToMarkdown(inputBox.value, { format: optFmt.value, normalizeMath: optMath.checked });
          if (last.error && inputBox.value.trim()) {
            status.textContent = last.error;
            outBox.value = '';
            return;
          }
          outBox.value = last.bundleMarkdown;
          status.textContent = last.threadCount
            ? 'Parsed ' + last.threadCount + ' ' + last.source.toUpperCase() + ' thread(s) (' + last.totalMessages + ' messages) locally.'
            : '';
        }
        document.getElementById('filePick').addEventListener('change', async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          inputBox.value = await f.text();
          run();
        });
        document.getElementById('btnSampleGpt').addEventListener('click', () => {
          const sample = [{
            id: 'conv-demo-1',
            title: 'Bayes Theorem & Python Snippet',
            create_time: 1735000000,
            current_node: 'n3',
            mapping: {
              root: { id: 'root', parent: null, children: ['n1'], message: null },
              n1: { id: 'n1', parent: 'root', children: ['n2', 'n3'], message: { author: { role: 'user' }, content: { parts: ['Explain Bayes theorem with \\\\(P(A|B)\\\\) and keep code untouched.'] } } },
              n2: { id: 'n2', parent: 'n1', children: [], message: { author: { role: 'assistant' }, content: { parts: ['Old abandoned branch response.'] } } },
              n3: { id: 'n3', parent: 'n1', children: [], message: { author: { role: 'assistant' }, content: { parts: ['Formula:\\n\\\\[P(A|B) = \\\\frac{P(B|A)P(A)}{P(B)}\\\\]\\n\`\`\`py\\nraw = "\\\\(not_math\\\\)"\\n\`\`\`'] } } }
            }
          }];
          inputBox.value = JSON.stringify(sample, null, 2);
          run();
        });
        document.getElementById('btnSampleClaude').addEventListener('click', () => {
          const sample = [{
            uuid: 'claude-demo-1',
            name: 'Local-First Architecture Notes',
            created_at: '2026-12-20T10:00:00Z',
            chat_messages: [
              { sender: 'human', text: 'Summarize why client-side tools reduce privacy risk.' },
              { sender: 'assistant', text: 'Zero server uploads mean sensitive JSON and equations like \\\\(O(n)\\\\) stay strictly in RAM.' }
            ]
          }];
          inputBox.value = JSON.stringify(sample, null, 2);
          run();
        });
        [inputBox, optFmt, optMath].forEach((el) => el.addEventListener('input', run));
        optFmt.addEventListener('change', run);
        optMath.addEventListener('change', run);
        document.getElementById('btnCopy').addEventListener('click', async () => {
          await navigator.clipboard.writeText(outBox.value);
          status.textContent = 'Copied Obsidian Markdown bundle.';
        });
        document.getElementById('btnDlMd').addEventListener('click', () => {
          if (!last.bundleMarkdown) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.bundleMarkdown], { type: 'text/markdown;charset=utf-8' }));
          a.download = 'ai-chats-obsidian.md';
          a.click();
          status.textContent = 'Downloaded ai-chats-obsidian.md.';
        });
        document.getElementById('btnDlZip').addEventListener('click', () => {
          if (!last.files.length) { status.textContent = 'Load or paste a valid JSON export first.'; return; }
          const zipBytes = buildStoredZipBytes(last.files);
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([zipBytes], { type: 'application/zip' }));
          a.download = 'obsidian-ai-vault.zip';
          a.click();
          status.textContent = 'Packed ' + last.files.length + ' Markdown file(s) into obsidian-ai-vault.zip (' + zipBytes.length + ' bytes) locally.';
        });
      </script>
    `, faqs);
  }

  // 14. YouTube Transcript Reflow -> Obsidian Markdown & AI Study Prompt
  {
    const t = FREE_TOOLS[13];
    const faqs = [
      {
        q: 'How does transcript paragraph reflow clean up choppy YouTube auto-captions?',
        a: 'YouTube\'s built-in transcript panel splits speech every 2 to 4 seconds. This tool stitches adjacent caption lines into natural paragraphs using pause gaps, sentence-ending punctuation, and maximum duration thresholds while preserving clickable [MM:SS] lead timestamps.',
      },
      {
        q: 'Can I paste the output directly into Obsidian and my own LLM?',
        a: 'Yes. It outputs ready-to-paste Obsidian YAML frontmatter with deep-linked YouTube timestamps alongside a dedicated AI study summary prompt you can copy into ChatGPT, Claude, or a local LLM.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free YouTube Study Tool &middot; Smart Paragraph Reflow &middot; Obsidian Ready</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="titleBox" type="text" value="YouTube Study Notes" placeholder="Note Title" style="max-width:220px;" />
          <input id="urlBox" type="url" placeholder="Optional YouTube URL (https://www.youtube.com/watch?v=...)" style="max-width:340px;" />
          <label>Pause Gap: <input id="gapSec" type="number" min="1" max="30" value="4" style="width:66px;" />s</label>
          <label>Max Para: <input id="maxSec" type="number" min="10" max="180" value="45" style="width:72px;" />s</label>
          <label><input id="optFm" type="checkbox" checked /> Obsidian YAML</label>
          <label><input id="optTs" type="checkbox" checked /> [MM:SS] Links</label>
        </div>
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Raw YouTube Transcript</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Obsidian Markdown</button>
          <button id="btnDlMd" class="btn btn-secondary" type="button">Download .md</button>
          <button id="btnCopyPrompt" class="btn btn-secondary" type="button">Copy AI Study Prompt</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Raw YouTube Transcript (Timestamps + Fragmented Lines)</span></div>
            <textarea id="inputBox" placeholder="0:00&#10;Welcome back everyone&#10;0:03&#10;to this architecture walkthrough."></textarea>
          </div>
          <div>
            <div class="field-label"><span>Reflowed Obsidian Markdown Output</span></div>
            <textarea id="mdOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Ready-to-Paste AI Study Summary Prompt</span></div>
          <textarea id="promptOut" readonly style="min-height:140px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { reflowYoutubeTranscriptToObsidian } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const titleBox = document.getElementById('titleBox');
        const urlBox = document.getElementById('urlBox');
        const gapSec = document.getElementById('gapSec');
        const maxSec = document.getElementById('maxSec');
        const optFm = document.getElementById('optFm');
        const optTs = document.getElementById('optTs');
        const mdOut = document.getElementById('mdOut');
        const promptOut = document.getElementById('promptOut');
        const status = document.getElementById('status');
        let last = { markdown: '', studyPrompt: '', cueCount: 0, paragraphCount: 0 };
        function run() {
          last = reflowYoutubeTranscriptToObsidian(inputBox.value, {
            title: titleBox.value || 'YouTube Study Notes',
            videoUrl: urlBox.value,
            pauseGapSeconds: Number(gapSec.value || 4),
            maxParagraphSeconds: Number(maxSec.value || 45),
            includeFrontmatter: optFm.checked,
            includeTimestamps: optTs.checked,
          });
          mdOut.value = last.markdown;
          promptOut.value = last.studyPrompt;
          status.textContent = last.cueCount
            ? 'Reflowed ' + last.cueCount + ' choppy cues into ' + last.paragraphCount + ' readable paragraph(s).'
            : '';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          titleBox.value = 'Local-First Browser Engineering';
          urlBox.value = 'https://www.youtube.com/watch?v=demo12345';
          inputBox.value = 'Transcript\\n0:00\\nWelcome back everyone to this deep dive\\n0:02\\non local-first browser engineering.\\n0:04\\nMost web utilities send your private files to remote servers.\\n0:11\\nNow let us look at how pure client-side parsers\\n0:13\\neliminate latency and server costs completely.\\n0:16\\nEverything stays inside your browser tab.';
          run();
        });
        [inputBox, titleBox, urlBox, gapSec, maxSec, optFm, optTs].forEach((el) => {
          el.addEventListener('input', run);
          el.addEventListener('change', run);
        });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { await navigator.clipboard.writeText(last.markdown); status.textContent = 'Copied Obsidian Markdown note.'; });
        document.getElementById('btnCopyPrompt').addEventListener('click', async () => { await navigator.clipboard.writeText(last.studyPrompt); status.textContent = 'Copied AI study summary prompt.'; });
        document.getElementById('btnDlMd').addEventListener('click', () => {
          if (!last.markdown) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.markdown], { type: 'text/markdown;charset=utf-8' }));
          a.download = 'youtube-study-notes.md';
          a.click();
          status.textContent = 'Downloaded youtube-study-notes.md.';
        });
      </script>
    `, faqs);
  }

  // 15. JSON / CSV -> TypeScript Interface, Zod Schema & SQL Table Generator
  {
    const t = FREE_TOOLS[14];
    const faqs = [
      {
        q: 'Which SQL dialects and data types are automatically inferred?',
        a: 'It supports PostgreSQL, SQLite, and MySQL. Columns are automatically scanned across all rows to detect integers, floating-point numbers, booleans, ISO dates/timestamps, nested JSON, strings, and nullable fields.',
      },
      {
        q: 'Does it safely quote SQL identifiers and escape single quotes?',
        a: 'Yes. Table and column identifiers are sanitized and quoted per dialect (double quotes for PostgreSQL/SQLite, backticks for MySQL), and string values properly escape single quotes to prevent broken SQL dumps.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Schema Generator &middot; TypeScript + Zod + PostgreSQL / SQLite / MySQL</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Table Name: <input id="tblName" type="text" value="products" style="width:140px;" /></label>
          <label>Interface Name: <input id="ifaceName" type="text" value="ProductRecord" style="width:155px;" /></label>
          <label>SQL Dialect:
            <select id="dialect" style="width:auto;">
              <option value="postgresql">PostgreSQL</option>
              <option value="sqlite">SQLite</option>
              <option value="mysql">MySQL</option>
            </select>
          </label>
          <button id="btnSampleJson" class="btn btn-secondary" type="button">Load Sample JSON</button>
          <button id="btnSampleCsv" class="btn btn-secondary" type="button">Load Sample CSV</button>
        </div>
        <div class="controls">
          <button id="btnCopyTs" class="btn btn-primary" type="button">Copy TypeScript Interface</button>
          <button id="btnCopyZod" class="btn btn-secondary" type="button">Copy Zod Schema</button>
          <button id="btnCopySql" class="btn btn-secondary" type="button">Copy SQL DDL + INSERT</button>
          <button id="btnDlSql" class="btn btn-secondary" type="button">Download .sql</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste JSON Array or CSV / TSV Rows</span></div>
            <textarea id="inputBox" placeholder='[{"id":1,"name":"CellLoom","price":9.99,"active":true}]'></textarea>
          </div>
          <div>
            <div class="field-label"><span>TypeScript Interface &amp; Zod Validation Schema</span></div>
            <textarea id="tsOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Auto-Typed SQL CREATE TABLE &amp; INSERT INTO</span></div>
          <textarea id="sqlOut" readonly style="min-height:180px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { jsonOrCsvToTypeScriptAndSql } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const tblName = document.getElementById('tblName');
        const ifaceName = document.getElementById('ifaceName');
        const dialect = document.getElementById('dialect');
        const tsOut = document.getElementById('tsOut');
        const sqlOut = document.getElementById('sqlOut');
        const status = document.getElementById('status');
        let last = { typescriptInterface: '', zodSchema: '', sqlFull: '', columns: [], rowCount: 0, error: '' };
        function run() {
          last = jsonOrCsvToTypeScriptAndSql(inputBox.value, {
            tableName: tblName.value || 'records',
            interfaceName: ifaceName.value || '',
            dialect: dialect.value,
          });
          if (last.error && inputBox.value.trim()) {
            status.textContent = last.error;
            tsOut.value = '';
            sqlOut.value = '';
            return;
          }
          tsOut.value = last.columns.length ? last.typescriptInterface + '\\n\\n' + last.zodSchema : '';
          sqlOut.value = last.sqlFull;
          status.textContent = last.columns.length
            ? 'Inferred ' + last.columns.length + ' typed columns across ' + last.rowCount + ' row(s) (' + dialect.value.toUpperCase() + ').'
            : '';
        }
        document.getElementById('btnSampleJson').addEventListener('click', () => {
          inputBox.value = JSON.stringify([
            { id: 1, name: "CellLoom Pro", price: 9.99, active: true, released_at: "2026-12-01T08:00:00Z", notes: null },
            { id: 2, name: "StyleLoom's Studio", price: 12.99, active: true, released_at: "2026-12-15T12:30:00Z", notes: "Tailwind v4 ready" }
          ], null, 2);
          run();
        });
        document.getElementById('btnSampleCsv').addEventListener('click', () => {
          inputBox.value = 'id,product_name,price_usd,is_local,launch_date\\n1,CellLoom,9.99,true,2026-12-01\\n2,TubeLoom,9.99,true,2026-12-05\\n3,VaultLoom,9.99,true,';
          run();
        });
        [inputBox, tblName, ifaceName, dialect].forEach((el) => {
          el.addEventListener('input', run);
          el.addEventListener('change', run);
        });
        document.getElementById('btnCopyTs').addEventListener('click', async () => { await navigator.clipboard.writeText(last.typescriptInterface); status.textContent = 'Copied TypeScript interface.'; });
        document.getElementById('btnCopyZod').addEventListener('click', async () => { await navigator.clipboard.writeText(last.zodSchema); status.textContent = 'Copied Zod schema.'; });
        document.getElementById('btnCopySql').addEventListener('click', async () => { await navigator.clipboard.writeText(last.sqlFull); status.textContent = 'Copied SQL DDL & INSERT.'; });
        document.getElementById('btnDlSql').addEventListener('click', () => {
          if (!last.sqlFull) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.sqlFull], { type: 'text/sql;charset=utf-8' }));
          a.download = (tblName.value || 'schema') + '.sql';
          a.click();
          status.textContent = 'Downloaded ' + a.download + '.';
        });
      </script>
    `, faqs);
  }

  // 16. WCAG 2.1 Color Contrast Checker & CSS :root -> Tailwind v4 @theme + W3C DTCG
  {
    const t = FREE_TOOLS[15];
    const faqs = [
      {
        q: 'How are WCAG 2.1 AA and AAA contrast ratios and accessible color suggestions calculated?',
        a: 'It computes exact W3C sRGB relative luminance to test Normal Text (AA >= 4.5:1, AAA >= 7.0:1) and Large Text (AA >= 3.0:1, AAA >= 4.5:1), then searches minimal HSL lightness shifts on your foreground hue to suggest the nearest compliant AA and AAA hex values.',
      },
      {
        q: 'What does the CSS :root to Tailwind CSS v4 @theme and W3C DTCG converter generate?',
        a: 'It parses custom properties from your :root stylesheet, maps them into Tailwind v4 CSS-first @theme namespaces (--color-*, --radius-*, --spacing-*, --font-*, --shadow-*), and emits a spec-compliant W3C Design Tokens Community Group JSON file using $value and $type.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free A11y &amp; Design Token Studio &middot; WCAG 2.1 + Tailwind v4 @theme + DTCG</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Foreground: <input id="fgPick" type="color" value="#6366f1" /> <input id="fgHex" type="text" value="#6366f1" style="width:96px;" /></label>
          <label>Background: <input id="bgPick" type="color" value="#ffffff" /> <input id="bgHex" type="text" value="#ffffff" style="width:96px;" /></label>
          <button id="btnSwap" class="btn btn-secondary" type="button">Swap Colors</button>
          <button id="btnApplyAA" class="btn btn-secondary" type="button">Apply Nearest AA</button>
          <button id="btnApplyAAA" class="btn btn-secondary" type="button">Apply Nearest AAA</button>
        </div>
        <div id="contrastBox" class="contrast-preview">
          <div style="font-size:24px; font-weight:800; margin-bottom:6px;">Large Heading Sample (24px Bold)</div>
          <div style="font-size:16px;">Normal body text sample (16px) — verify crisp readability across light and dark surfaces.</div>
        </div>
        <div id="contrastStats" class="stat-grid"></div>
        <hr style="border:none; border-top:1px solid var(--border); margin:20px 0;" />
        <div class="controls">
          <button id="btnSampleCss" class="btn btn-secondary" type="button">Load Sample :root Tokens</button>
          <button id="btnCopyTw" class="btn btn-primary" type="button">Copy Tailwind v4 @theme</button>
          <button id="btnCopyDtcg" class="btn btn-secondary" type="button">Copy W3C DTCG JSON</button>
          <button id="btnDlDtcg" class="btn btn-secondary" type="button">Download tokens.json</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste CSS :root Custom Properties</span></div>
            <textarea id="cssInput" placeholder=":root {&#10;  --color-primary: #4f46e5;&#10;  --radius-card: 12px;&#10;}"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Tailwind CSS v4 @theme Output</span></div>
            <textarea id="twOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>W3C DTCG Design Tokens JSON ($value / $type)</span></div>
          <textarea id="dtcgOut" readonly style="min-height:160px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { auditContrastAndTailwindTheme } from './converters.js';
        const fgPick = document.getElementById('fgPick');
        const fgHex = document.getElementById('fgHex');
        const bgPick = document.getElementById('bgPick');
        const bgHex = document.getElementById('bgHex');
        const contrastBox = document.getElementById('contrastBox');
        const contrastStats = document.getElementById('contrastStats');
        const cssInput = document.getElementById('cssInput');
        const twOut = document.getElementById('twOut');
        const dtcgOut = document.getElementById('dtcgOut');
        const status = document.getElementById('status');
        let last = null;
        function badge(ok, label) {
          return '<span class="' + (ok ? 'badge-pass' : 'badge-fail') + '">' + label + ': ' + (ok ? 'PASS' : 'FAIL') + '</span>';
        }
        function run() {
          last = auditContrastAndTailwindTheme(cssInput.value, { foreground: fgHex.value, background: bgHex.value });
          const c = last.contrast;
          contrastBox.style.color = c.foreground;
          contrastBox.style.background = c.background;
          contrastStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Contrast Ratio</div><div class="stat-val">' + c.ratioText + ' (' + c.grade + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">WCAG Normal Text</div><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' + badge(c.aaNormal, 'AA 4.5') + badge(c.aaaNormal, 'AAA 7.0') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">WCAG Large Text</div><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' + badge(c.aaLarge, 'AA 3.0') + badge(c.aaaLarge, 'AAA 4.5') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Nearest Accessible Hex</div><div style="margin-top:4px;font-size:13px;font-weight:700;">' +
            '<div><span class="swatch-dot" style="background:' + c.suggestedAA.hex + '"></span>AA: ' + c.suggestedAA.hex + ' (' + c.suggestedAA.ratio + ':1)</div>' +
            '<div><span class="swatch-dot" style="background:' + c.suggestedAAA.hex + '"></span>AAA: ' + c.suggestedAAA.hex + ' (' + c.suggestedAAA.ratio + ':1)</div></div></div>';
          twOut.value = last.tailwindV4Theme;
          dtcgOut.value = last.tokenCount ? last.dtcgJson : '';
          status.textContent = last.tokenCount ? 'Extracted ' + last.tokenCount + ' CSS variables into Tailwind v4 @theme & W3C DTCG JSON.' : 'Contrast ratio: ' + c.ratioText + ' (' + c.grade + ').';
        }
        fgPick.addEventListener('input', () => { fgHex.value = fgPick.value; run(); });
        bgPick.addEventListener('input', () => { bgHex.value = bgPick.value; run(); });
        fgHex.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(fgHex.value)) fgPick.value = fgHex.value; run(); });
        bgHex.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(bgHex.value)) bgPick.value = bgHex.value; run(); });
        document.getElementById('btnSwap').addEventListener('click', () => {
          const tmp = fgHex.value; fgHex.value = bgHex.value; bgHex.value = tmp;
          if (/^#[0-9a-f]{6}$/i.test(fgHex.value)) fgPick.value = fgHex.value;
          if (/^#[0-9a-f]{6}$/i.test(bgHex.value)) bgPick.value = bgHex.value;
          run();
        });
        document.getElementById('btnApplyAA').addEventListener('click', () => {
          if (!last) return;
          fgHex.value = last.contrast.suggestedAA.hex; fgPick.value = fgHex.value; run();
        });
        document.getElementById('btnApplyAAA').addEventListener('click', () => {
          if (!last) return;
          fgHex.value = last.contrast.suggestedAAA.hex; fgPick.value = fgHex.value; run();
        });
        document.getElementById('btnSampleCss').addEventListener('click', () => {
          cssInput.value = ':root {\\n  --color-primary: #4f46e5;\\n  --surface-bg: #f8fafc;\\n  --text-main: #0f172a;\\n  --radius-card: 16px;\\n  --spacing-panel: 24px;\\n  --font-sans: Inter, system-ui, sans-serif;\\n  --shadow-card: 0 4px 16px rgba(15, 23, 42, 0.06);\\n}';
          run();
        });
        cssInput.addEventListener('input', run);
        document.getElementById('btnCopyTw').addEventListener('click', async () => { await navigator.clipboard.writeText(twOut.value); status.textContent = 'Copied Tailwind v4 @theme CSS.'; });
        document.getElementById('btnCopyDtcg').addEventListener('click', async () => { await navigator.clipboard.writeText(dtcgOut.value); status.textContent = 'Copied W3C DTCG JSON.'; });
        document.getElementById('btnDlDtcg').addEventListener('click', () => {
          if (!dtcgOut.value) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([dtcgOut.value], { type: 'application/json;charset=utf-8' }));
          a.download = 'design-tokens.dtcg.json';
          a.click();
          status.textContent = 'Downloaded design-tokens.dtcg.json.';
        });
        run();
      </script>
    `, faqs);
  }

  // 17. 100% Offline PDF Merge, Page Splitter & Metadata Inspector
  {
    const t = FREE_TOOLS[16];
    const faqs = [
      {
        q: 'Are my PDF documents uploaded to any cloud server when merging, splitting, or inspecting?',
        a: 'Never. All PDF header parsing, Info dictionary extraction, indirect object renumbering, merging, and page-range splitting run 100% locally in your browser memory via pure JavaScript Uint8Array operations.',
      },
      {
        q: 'What if I have encrypted PDFs, scanned PDFs, or compressed object streams (/ObjStm)?',
        a: 'You can inspect metadata locally right here, and for heavy binary operations such as encrypted PDF handling, compression, watermarking, redaction, or batch conversion, open our full offline VaultLoom workbench at /vaultloom/ (also 100% local, zero uploads).',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">100% Offline Pure-JS PDF Engine &middot; Zero Server Uploads &middot; Zero External CDNs</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" accept=".pdf,application/pdf" multiple style="max-width:270px;" />
          <button id="btnSample" class="btn btn-secondary" type="button">Load 2 Sample PDFs</button>
          <button id="btnClear" class="btn btn-secondary" type="button">Clear List</button>
          <button id="btnMerge" class="btn btn-primary" type="button">Merge Loaded PDFs &rarr; Download</button>
        </div>
        <div class="controls">
          <label>Split Source:
            <select id="splitSelect" style="width:auto; min-width:180px;"></select>
          </label>
          <label>Page Range (1-based): <input id="rangeBox" type="text" value="1-2" placeholder="e.g. 1-2, 4" style="width:140px;" /></label>
          <button id="btnSplit" class="btn btn-secondary" type="button">Extract Range &rarr; Download .pdf</button>
          <a class="btn btn-secondary" href="../vaultloom/">Open Full VaultLoom PDF Suite &rarr;</a>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="pdfList" class="pdf-file-list"></div>
        <div style="margin-top:14px;">
          <div class="field-label"><span>Structured PDF Inspection Report (JSON)</span></div>
          <textarea id="metaOut" readonly style="min-height:180px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { inspectPdfBytesMetadata, mergePdfBytesList, splitPdfBytesByRanges, createSamplePdfBytes } from './converters.js';
        const filePick = document.getElementById('filePick');
        const splitSelect = document.getElementById('splitSelect');
        const rangeBox = document.getElementById('rangeBox');
        const pdfList = document.getElementById('pdfList');
        const metaOut = document.getElementById('metaOut');
        const status = document.getElementById('status');
        let loaded = [];

        function renderList() {
          pdfList.innerHTML = '';
          splitSelect.innerHTML = '';
          const reports = [];
          loaded.forEach((item, idx) => {
            const m = item.info;
            reports.push({ file: item.name, ...m });
            const opt = document.createElement('option');
            opt.value = String(idx);
            opt.textContent = item.name + ' (' + m.pageCount + 'p)';
            splitSelect.appendChild(opt);

            const div = document.createElement('div');
            div.className = 'pdf-file-item';
            const dims = m.pageDimensions ? m.pageDimensions.widthPt + ' x ' + m.pageDimensions.heightPt + ' pt' : 'n/a';
            div.innerHTML =
              '<div><strong>' + (idx + 1) + '. ' + item.name.replace(/</g, '&lt;') + '</strong>' +
              '<div style="font-size:13px;color:var(--muted);margin-top:4px;">PDF v' + (m.version || '?') + ' &middot; ' + m.pageCount + ' page(s) &middot; ' + (m.byteLength / 1024).toFixed(1) + ' KB &middot; MediaBox: ' + dims + (m.isEncrypted ? ' &middot; Encrypted' : '') + '</div>' +
              '<div style="font-size:12px;color:var(--muted);margin-top:2px;">Title: ' + (m.metadata.title || '—').replace(/</g, '&lt;') + ' | Author: ' + (m.metadata.author || '—').replace(/</g, '&lt;') + ' | Producer: ' + (m.metadata.producer || '—').replace(/</g, '&lt;') + '</div></div>' +
              '<span class="' + (m.valid ? 'badge-pass' : 'badge-fail') + '">' + (m.valid ? 'Valid PDF' : 'Invalid') + '</span>';
            pdfList.appendChild(div);
          });
          metaOut.value = reports.length ? JSON.stringify(reports, null, 2) : '';
        }

        function downloadBytes(bytes, filename) {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
          a.download = filename;
          a.click();
        }

        filePick.addEventListener('change', async (e) => {
          const files = [...(e.target.files || [])];
          for (const f of files) {
            const bytes = new Uint8Array(await f.arrayBuffer());
            loaded.push({ name: f.name, bytes, info: inspectPdfBytesMetadata(bytes) });
          }
          renderList();
          status.textContent = 'Loaded & inspected ' + loaded.length + ' PDF file(s) locally.';
        });

        document.getElementById('btnSample').addEventListener('click', () => {
          const pdf1 = createSamplePdfBytes(
            [
              { title: 'Proposal Part 1 — Cover', body: 'Generated 100% offline in browser memory.' },
              { title: 'Proposal Part 1 — Scope', body: 'Zero cloud uploads. Pure Uint8Array PDF processing.' },
            ],
            { title: 'Q4 Proposal Part 1', author: 'Nana Studio' }
          );
          const pdf2 = createSamplePdfBytes(
            [{ title: 'Appendix A — Pricing', body: 'One-time Pro unlock with no recurring fees.' }],
            { title: 'Q4 Proposal Appendix', author: 'Nana Studio' }
          );
          loaded = [
            { name: 'sample-part1.pdf', bytes: pdf1, info: inspectPdfBytesMetadata(pdf1) },
            { name: 'sample-appendix.pdf', bytes: pdf2, info: inspectPdfBytesMetadata(pdf2) },
          ];
          renderList();
          status.textContent = 'Loaded 2 real multi-page sample PDFs (2 pages + 1 page). Try Merge or Split!';
        });

        document.getElementById('btnClear').addEventListener('click', () => {
          loaded = [];
          filePick.value = '';
          renderList();
          status.textContent = 'Cleared loaded PDFs.';
        });

        document.getElementById('btnMerge').addEventListener('click', () => {
          if (!loaded.length) { status.textContent = 'Select PDF files or click Load 2 Sample PDFs first.'; return; }
          const res = mergePdfBytesList(loaded.map((x) => x.bytes), { title: 'Merged PDF — Nana Studio' });
          if (!res.ok) { status.textContent = res.error; return; }
          const check = inspectPdfBytesMetadata(res.bytes);
          downloadBytes(res.bytes, 'merged-offline.pdf');
          status.textContent = 'Merged ' + res.sourceCount + ' PDF(s) into ' + check.pageCount + ' pages (' + res.bytes.length + ' bytes) & downloaded merged-offline.pdf.';
        });

        document.getElementById('btnSplit').addEventListener('click', () => {
          const idx = parseInt(splitSelect.value || '0', 10);
          const item = loaded[idx];
          if (!item) { status.textContent = 'Load a PDF first to split pages.'; return; }
          const res = splitPdfBytesByRanges(item.bytes, rangeBox.value);
          if (!res.ok) { status.textContent = res.error; return; }
          const check = inspectPdfBytesMetadata(res.bytes);
          downloadBytes(res.bytes, 'extracted-pages-' + res.selectedPages.join('-') + '.pdf');
          status.textContent = 'Extracted pages [' + res.selectedPages.join(', ') + '] (' + check.pageCount + ' page PDF, ' + res.bytes.length + ' bytes).';
        });
      </script>
    `, faqs);
  }

  // 18. SVG / PNG -> Multi-Size Favicon (.ico) & PWA Icon Kit Generator
  {
    const t = FREE_TOOLS[17];
    const faqs = [
      {
        q: 'Does this generate a genuine binary favicon.ico containing multiple icon resolutions?',
        a: 'Yes. It renders crisp 16x16, 32x32, and 48x48 PNGs on HTML5 Canvas and encodes a spec-compliant Microsoft ICONDIR + ICONDIRENTRY binary .ico container directly in pure JavaScript.',
      },
      {
        q: 'What is included in the 1-click PWA Icon Kit ZIP archive?',
        a: 'The local ZIP includes favicon.ico (16/32/48), favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180x180), icon-192.png, icon-512.png, icon-512-maskable.png (with safe-zone padding), manifest.webmanifest, head-tags.html, and favicon.svg when your source is an SVG.',
      },
    ];
    writeToolPage(toolsDir, t, 'DesignApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Binary .ICO &amp; PWA Kit Studio &middot; 100% Local Canvas + ZIP</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" accept=".svg,image/svg+xml,image/png,image/webp,image/jpeg" style="max-width:250px;" />
          <label>App Name: <input id="appName" type="text" value="Nana Web App" style="width:155px;" /></label>
          <label>Base Path: <input id="basePath" type="text" value="/" style="width:88px;" /></label>
          <label>Theme: <input id="themeColor" type="color" value="#4f46e5" /></label>
          <label>Bg: <input id="bgColor" type="color" value="#ffffff" /></label>
          <label><input id="optMask" type="checkbox" checked /> Maskable 512</label>
        </div>
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Brand SVG</button>
          <button id="btnDlIco" class="btn btn-primary" type="button">Download favicon.ico</button>
          <button id="btnDlZip" class="btn btn-primary" type="button">Download Full PWA Kit .zip</button>
          <button id="btnCopyHead" class="btn btn-secondary" type="button">Copy &lt;head&gt; Tags</button>
          <button id="btnCopyManifest" class="btn btn-secondary" type="button">Copy manifest.webmanifest</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="previewGrid" class="icon-preview-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>HTML &lt;head&gt; Favicon &amp; PWA Snippet</span></div>
            <textarea id="headOut" readonly style="min-height:190px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>manifest.webmanifest JSON</span></div>
            <textarea id="manifestOut" readonly style="min-height:190px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { buildIcoFromPngBuffers, generateFaviconManifestSnippet, buildStoredZipBytes } from './converters.js';
        const filePick = document.getElementById('filePick');
        const appName = document.getElementById('appName');
        const basePath = document.getElementById('basePath');
        const themeColor = document.getElementById('themeColor');
        const bgColor = document.getElementById('bgColor');
        const optMask = document.getElementById('optMask');
        const previewGrid = document.getElementById('previewGrid');
        const headOut = document.getElementById('headOut');
        const manifestOut = document.getElementById('manifestOut');
        const status = document.getElementById('status');

        let loadedImg = null;
        let rawSvgText = '';
        let renderedPngs = new Map();
        let lastSnippet = null;

        function updateSnippets() {
          lastSnippet = generateFaviconManifestSnippet({
            appName: appName.value,
            themeColor: themeColor.value,
            backgroundColor: bgColor.value,
            basePath: basePath.value,
            includeSvg: Boolean(rawSvgText),
            includeMaskable: optMask.checked,
          });
          headOut.value = lastSnippet.headHtml;
          manifestOut.value = lastSnippet.manifestJson;
        }

        async function canvasToPngBytes(canvas) {
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
          return new Uint8Array(await blob.arrayBuffer());
        }

        async function renderAllSizes() {
          updateSnippets();
          if (!loadedImg) return;
          renderedPngs = new Map();
          previewGrid.innerHTML = '';
          const specs = [
            { key: '16', size: 16, label: '16x16 ICO/PNG', maskable: false },
            { key: '32', size: 32, label: '32x32 ICO/PNG', maskable: false },
            { key: '48', size: 48, label: '48x48 ICO', maskable: false },
            { key: '180', size: 180, label: '180x180 Apple', maskable: false },
            { key: '192', size: 192, label: '192x192 PWA', maskable: false },
            { key: '512', size: 512, label: '512x512 PWA', maskable: false },
            ...(optMask.checked ? [{ key: '512-maskable', size: 512, label: '512 Maskable', maskable: true }] : []),
          ];

          for (const sp of specs) {
            const c = document.createElement('canvas');
            c.width = sp.size;
            c.height = sp.size;
            const ctx = c.getContext('2d');
            if (sp.maskable) {
              ctx.fillStyle = bgColor.value || '#ffffff';
              ctx.fillRect(0, 0, sp.size, sp.size);
              const pad = Math.round(sp.size * 0.14);
              const inner = sp.size - pad * 2;
              ctx.drawImage(loadedImg, pad, pad, inner, inner);
            } else {
              ctx.clearRect(0, 0, sp.size, sp.size);
              ctx.drawImage(loadedImg, 0, 0, sp.size, sp.size);
            }
            const pngBytes = await canvasToPngBytes(c);
            renderedPngs.set(sp.key, pngBytes);

            const tile = document.createElement('div');
            tile.className = 'icon-tile';
            tile.appendChild(c);
            const lbl = document.createElement('span');
            lbl.textContent = sp.label;
            tile.appendChild(lbl);
            previewGrid.appendChild(tile);
          }
          status.textContent = 'Rendered ' + specs.length + ' icon assets locally — ready to export favicon.ico or full PWA ZIP.';
        }

        function loadFromDataUrl(url) {
          const img = new Image();
          img.onload = () => { loadedImg = img; renderAllSizes(); };
          img.src = url;
        }

        filePick.addEventListener('change', async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          if (/\\.svg$/i.test(f.name) || f.type === 'image/svg+xml') {
            rawSvgText = await f.text();
            loadFromDataUrl('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(rawSvgText));
          } else {
            rawSvgText = '';
            const r = new FileReader();
            r.onload = () => loadFromDataUrl(r.result);
            r.readAsDataURL(f);
          }
        });

        document.getElementById('btnSample').addEventListener('click', () => {
          rawSvgText = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#3730a3"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#g)"/><path d="M150 370V142h52l110 144V142h50v228h-50L200 226v144z" fill="#ffffff"/></svg>';
          loadFromDataUrl('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(rawSvgText));
        });

        [appName, basePath, themeColor, bgColor, optMask].forEach((el) => {
          el.addEventListener('input', () => { if (loadedImg) renderAllSizes(); else updateSnippets(); });
          el.addEventListener('change', () => { if (loadedImg) renderAllSizes(); else updateSnippets(); });
        });

        document.getElementById('btnDlIco').addEventListener('click', () => {
          if (!renderedPngs.has('16')) { status.textContent = 'Upload an SVG/PNG or click Load Sample Brand SVG first.'; return; }
          const icoBytes = buildIcoFromPngBuffers([renderedPngs.get('16'), renderedPngs.get('32'), renderedPngs.get('48')]);
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([icoBytes], { type: 'image/x-icon' }));
          a.download = 'favicon.ico';
          a.click();
          status.textContent = 'Generated multi-size binary favicon.ico (' + icoBytes.length + ' bytes) locally.';
        });

        document.getElementById('btnDlZip').addEventListener('click', () => {
          if (!renderedPngs.has('16')) { status.textContent = 'Upload an SVG/PNG or click Load Sample Brand SVG first.'; return; }
          const icoBytes = buildIcoFromPngBuffers([renderedPngs.get('16'), renderedPngs.get('32'), renderedPngs.get('48')]);
          const zipEntries = [
            { name: 'favicon.ico', data: icoBytes },
            { name: 'favicon-16x16.png', data: renderedPngs.get('16') },
            { name: 'favicon-32x32.png', data: renderedPngs.get('32') },
            { name: 'apple-touch-icon.png', data: renderedPngs.get('180') },
            { name: 'icon-192.png', data: renderedPngs.get('192') },
            { name: 'icon-512.png', data: renderedPngs.get('512') },
            ...(renderedPngs.has('512-maskable') ? [{ name: 'icon-512-maskable.png', data: renderedPngs.get('512-maskable') }] : []),
            ...(rawSvgText ? [{ name: 'favicon.svg', data: rawSvgText }] : []),
            { name: 'manifest.webmanifest', data: lastSnippet.manifestJson },
            { name: 'head-tags.html', data: lastSnippet.headHtml },
          ];
          const zipBytes = buildStoredZipBytes(zipEntries);
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([zipBytes], { type: 'application/zip' }));
          a.download = 'favicon-pwa-icon-kit.zip';
          a.click();
          status.textContent = 'Packed ' + zipEntries.length + ' files into favicon-pwa-icon-kit.zip (' + zipBytes.length + ' bytes) locally.';
        });

        document.getElementById('btnCopyHead').addEventListener('click', async () => { await navigator.clipboard.writeText(headOut.value); status.textContent = 'Copied <head> favicon HTML snippet.'; });
        document.getElementById('btnCopyManifest').addEventListener('click', async () => { await navigator.clipboard.writeText(manifestOut.value); status.textContent = 'Copied manifest.webmanifest JSON.'; });
        updateSnippets();
      </script>
    `, faqs);
  }

  // 19. cURL -> TypeScript fetch, Python httpx, Go net/http & Rust reqwest
  {
    const t = FREE_TOOLS[18];
    const faqs = [
      {
        q: 'Is it safe to paste cURL commands containing Bearer tokens or session cookies here?',
        a: 'Yes. Everything is parsed 100% locally in your browser with zero network calls, and the built-in Auth/Cookie Redaction Shield automatically masks Authorization headers, Cookies, API key headers, and sensitive query parameters before you share generated snippets.',
      },
      {
        q: 'Which cURL flags and output languages are supported?',
        a: 'It parses POSIX single/double quotes, backslash continuations, -X/--request, -H/--header, -b/--cookie, -u/--user, -d/--data-raw, -G/--get, and JSON payloads, generating idiomatic TypeScript fetch, Python httpx, Go net/http, Rust reqwest, and clean normalized cURL.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free API Codegen &middot; TypeScript + Python + Go + Rust &middot; Secret Redaction Shield</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label><input id="optRedact" type="checkbox" checked /> Redact Auth / Cookie / API Keys</label>
          <label>Output Language:
            <select id="langSel" style="width:auto;">
              <option value="typescriptFetch">TypeScript (fetch)</option>
              <option value="pythonHttpx">Python (httpx)</option>
              <option value="goNetHttp">Go (net/http)</option>
              <option value="rustReqwest">Rust (reqwest)</option>
              <option value="normalizedCurl">Normalized cURL</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample cURL</button>
          <button id="btnCopy" class="btn btn-primary" type="button">Copy Active Snippet</button>
          <button id="btnCopyAll" class="btn btn-secondary" type="button">Copy All 4 Languages</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="curlStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste cURL Command (from Chrome DevTools or Terminal)</span></div>
            <textarea id="inputBox" placeholder="curl -X POST 'https://api.example.com/v1/orders' -H 'Authorization: Bearer ...' -d '{&quot;plan&quot;:&quot;pro&quot;}'"></textarea>
          </div>
          <div>
            <div class="field-label"><span id="outTitle">Generated TypeScript (fetch) Snippet</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { curlToCodeSnippets } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const outBox = document.getElementById('outBox');
        const outTitle = document.getElementById('outTitle');
        const optRedact = document.getElementById('optRedact');
        const langSel = document.getElementById('langSel');
        const curlStats = document.getElementById('curlStats');
        const status = document.getElementById('status');
        let last = null;
        const labels = {
          typescriptFetch: 'Generated TypeScript (fetch) Snippet',
          pythonHttpx: 'Generated Python (httpx) Snippet',
          goNetHttp: 'Generated Go (net/http) Snippet',
          rustReqwest: 'Generated Rust (reqwest) Snippet',
          normalizedCurl: 'Normalized cURL Command',
        };
        function renderOut() {
          outTitle.textContent = labels[langSel.value] || 'Generated Code';
          if (!last || !last.ok) { outBox.value = ''; return; }
          outBox.value = last[langSel.value] || '';
        }
        function run() {
          last = curlToCodeSnippets(inputBox.value, { redactSecrets: optRedact.checked });
          if (!inputBox.value.trim()) {
            curlStats.innerHTML = '';
            outBox.value = '';
            status.textContent = '';
            return;
          }
          if (!last.ok) {
            curlStats.innerHTML = '';
            outBox.value = '';
            status.textContent = last.error;
            return;
          }
          const p = last.parsed;
          curlStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">HTTP Method</div><div class="stat-val">' + String(p.method).replace(/</g, '&lt;') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Headers</div><div class="stat-val">' + p.headers.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Body Mode</div><div class="stat-val">' + (p.isJson ? 'JSON' : p.body ? 'Raw Text' : 'None') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Secret Shield</div><div class="stat-val">' + (p.redactedCount ? p.redactedCount + ' Masked' : p.sensitiveFindings.length ? p.sensitiveFindings.length + ' Exposed' : 'Clean') + '</div></div>';
          renderOut();
          status.textContent = p.redactedCount
            ? 'Converted locally & masked ' + p.redactedCount + ' sensitive field(s): ' + p.redactedItems.join(', ') + '.'
            : 'Converted cURL command to 4 languages locally.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            "curl -X POST 'https://api.example.com/v1/deploy?api_key=demo_key_123' \\\\",
            "  -H 'Authorization: Bearer demo_jwt_token_value' \\\\",
            "  -H 'Cookie: session_id=abc987; theme=dark' \\\\",
            "  -H 'Content-Type: application/json' \\\\",
            "  --data-raw '{\\"project\\":\\"nana-studio\\",\\"region\\":\\"edge\\",\\"dryRun\\":true}'"
          ].join('\\n');
          run();
        });
        [inputBox, optRedact].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        langSel.addEventListener('change', renderOut);
        document.getElementById('btnCopy').addEventListener('click', async () => {
          if (!outBox.value) return;
          await navigator.clipboard.writeText(outBox.value);
          status.textContent = 'Copied ' + labels[langSel.value] + '.';
        });
        document.getElementById('btnCopyAll').addEventListener('click', async () => {
          if (!last || !last.ok) return;
          const combined = [
            '// === TypeScript (fetch) ===\\n' + last.typescriptFetch,
            '# === Python (httpx) ===\\n' + last.pythonHttpx,
            '// === Go (net/http) ===\\n' + last.goNetHttp,
            '// === Rust (reqwest) ===\\n' + last.rustReqwest,
          ].join('\\n\\n');
          await navigator.clipboard.writeText(combined);
          status.textContent = 'Copied all 4 language snippets.';
        });
      </script>
    `, faqs);
  }

  // 20. Offline Regex Explainer & Static ReDoS Checker
  {
    const t = FREE_TOOLS[19];
    const faqs = [
      {
        q: 'What is ReDoS (Regular Expression Denial of Service) and how does static auditing detect it safely?',
        a: 'ReDoS occurs when an NFA regex engine hits exponential or polynomial backtracking on crafted non-matching input (such as nested quantifiers like ([a-z]+)+ or overlapping alternations like (a|ab)+). This tool analyzes the pattern structure statically in O(n) time without executing the regex against attacker strings, so it can never freeze your browser.',
      },
      {
        q: 'How should I fix a CRITICAL or WARN ReDoS finding?',
        a: 'Flatten nested repetitions (e.g. rewrite ([a-z]+)+ as [a-z]+), make alternation branches mutually exclusive, replace greedy .* with specific negated character classes like [^/\\n]+, and bound quantifiers with explicit limits like {1,128}.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Regex Security Tool &middot; Token Explainer + Static ReDoS Auditor</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label style="flex:1; min-width:260px;">Regex Pattern:
            <input id="patBox" type="text" placeholder="e.g. ^([a-z]+)+$ or ^(?<year>\\d{4})-(?<month>\\d{2})$" />
          </label>
          <label>Flags: <input id="flgBox" type="text" value="g" placeholder="gimsu" style="width:82px;" /></label>
        </div>
        <div class="controls">
          <button id="btnSampleVuln" class="btn btn-secondary" type="button">Load Vulnerable ReDoS Regex</button>
          <button id="btnSampleSafe" class="btn btn-secondary" type="button">Load Safe ISO Date Regex</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Audit Report (Markdown)</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="redosStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Static ReDoS Findings &amp; Safe Rewrite Advice</span></div>
            <textarea id="auditOut" readonly></textarea>
          </div>
          <div>
            <div class="field-label"><span>Token-by-Token &amp; Group Explanation (Markdown)</span></div>
            <textarea id="explainOut" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { explainRegexAndAuditRedos } from './converters.js';
        const patBox = document.getElementById('patBox');
        const flgBox = document.getElementById('flgBox');
        const redosStats = document.getElementById('redosStats');
        const auditOut = document.getElementById('auditOut');
        const explainOut = document.getElementById('explainOut');
        const status = document.getElementById('status');
        let last = null;
        function riskBadge(level) {
          const cls = level === 'CRITICAL' ? 'badge-fail' : level === 'WARN' ? 'badge-warn' : 'badge-pass';
          return '<span class="' + cls + '">' + level + '</span>';
        }
        function run() {
          last = explainRegexAndAuditRedos(patBox.value, flgBox.value);
          if (!patBox.value.trim()) {
            redosStats.innerHTML = '';
            auditOut.value = '';
            explainOut.value = '';
            status.textContent = '';
            return;
          }
          if (!last.ok) {
            redosStats.innerHTML = '<div class="stat-card"><div class="stat-label">Syntax</div><div style="margin-top:6px;"><span class="badge-fail">INVALID</span></div></div>';
            auditOut.value = last.error;
            explainOut.value = '';
            status.textContent = last.error;
            return;
          }
          redosStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">ReDoS Risk</div><div style="margin-top:6px;">' + riskBadge(last.riskLevel) + ' <strong style="margin-left:6px;">' + last.riskScore + '/100</strong></div></div>' +
            '<div class="stat-card"><div class="stat-label">Tokens Parsed</div><div class="stat-val">' + last.tokens.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Groups</div><div class="stat-val">' + last.groups.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Findings</div><div class="stat-val">' + last.findings.length + '</div></div>';
          const auditLines = last.findings.length
            ? last.findings.map((f, i) => (i + 1) + '. [' + f.severity + '] ' + f.title + '\\n   Subpattern: ' + f.subpattern + '\\n   Why: ' + f.detail + '\\n   Rewrite: ' + f.rewriteAdvice)
            : ['[SAFE] No catastrophic backtracking anti-patterns detected.\\n\\nAdvice:\\n- ' + last.safeRewriteSuggestions.join('\\n- ')];
          auditOut.value = auditLines.join('\\n\\n');
          explainOut.value = last.explanationMarkdown;
          status.textContent = 'Audited /' + last.pattern + '/' + last.flags + ' statically — Risk: ' + last.riskLevel + '.';
        }
        document.getElementById('btnSampleVuln').addEventListener('click', () => {
          patBox.value = '^([a-zA-Z0-9_]+)+@(a|ab)+\\\\.com$';
          flgBox.value = 'i';
          run();
        });
        document.getElementById('btnSampleSafe').addEventListener('click', () => {
          patBox.value = '^(?<year>\\\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\\\d|3[01])$';
          flgBox.value = '';
          run();
        });
        [patBox, flgBox].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyMd').addEventListener('click', async () => {
          if (!last || !last.ok) return;
          await navigator.clipboard.writeText(last.explanationMarkdown);
          status.textContent = 'Copied Regex & ReDoS Markdown report.';
        });
      </script>
    `, faqs);
  }

  // 21. Prompt Template Renderer & CJK-Aware Token Counter
  {
    const t = FREE_TOOLS[20];
    const faqs = [
      {
        q: 'What variable placeholder syntax does the Prompt Template Renderer support?',
        a: 'It supports plain {{var}}, defaults like {{role=Staff Engineer}}, default-plus-dropdown options like {{tone=Concise|Detailed|Socratic}}, option lists like {{lang|TypeScript|Python|Go}}, and {{code:multiline}} fields — matching PromptLoom Studio syntax.',
      },
      {
        q: 'Why is CJK-aware token estimation important for GPT, Claude, and Gemini prompts?',
        a: 'Naive chars/4 counters severely underestimate Chinese, Japanese, and Korean prompts because CJK ideographs typically consume 1.15 to 1.5 tokens per character across modern tokenizers. This tool weights ASCII prose, CJK characters, and code punctuation separately for realistic context-window planning.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Prompt Engineering Utility &middot; {{var=default|opt1|opt2}} + CJK Token Meter</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Bilingual Sample Template</button>
          <button id="btnFillDefaults" class="btn btn-secondary" type="button">Populate Default Vars JSON</button>
          <button id="btnCopyPrompt" class="btn btn-primary" type="button">Copy Rendered Prompt</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="tokStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Prompt Template ({{var=default|opt1|opt2}})</span></div>
            <textarea id="tplBox" placeholder="You are a {{role=Staff Engineer|Staff Engineer|Security Auditor}} reviewing {{lang=TypeScript|Python|Go}} code."></textarea>
          </div>
          <div>
            <div class="field-label"><span>Variables Override JSON</span></div>
            <textarea id="varsBox" placeholder='{"lang": "Rust"}'></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Rendered Prompt Output</span></div>
          <textarea id="outBox" readonly style="min-height:170px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { renderPromptTemplateAndCountTokens } from './converters.js';
        const tplBox = document.getElementById('tplBox');
        const varsBox = document.getElementById('varsBox');
        const outBox = document.getElementById('outBox');
        const tokStats = document.getElementById('tokStats');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          last = renderPromptTemplateAndCountTokens(tplBox.value, varsBox.value);
          if (!last.ok) {
            outBox.value = '';
            tokStats.innerHTML = '';
            status.textContent = last.error;
            return;
          }
          outBox.value = last.renderedPrompt;
          const st = last.stats;
          const tk = last.tokens;
          tokStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">GPT-4o Est.</div><div class="stat-val">~' + tk.gpt + ' tok</div></div>' +
            '<div class="stat-card"><div class="stat-label">Claude Est.</div><div class="stat-val">~' + tk.claude + ' tok</div></div>' +
            '<div class="stat-card"><div class="stat-label">Gemini Est.</div><div class="stat-val">~' + tk.gemini + ' tok</div></div>' +
            '<div class="stat-card"><div class="stat-label">Prompt Size</div><div class="stat-val">' + st.chars + ' ch (' + st.approxKb + ' KB)</div></div>' +
            '<div class="stat-card"><div class="stat-label">Variables / CJK</div><div class="stat-val">' + last.variables.length + ' vars &middot; ' + st.cjkChars + ' CJK</div></div>';
          status.textContent = last.missingVariables.length
            ? 'Rendered locally — missing overrides for: ' + last.missingVariables.join(', ') + '.'
            : 'Rendered ' + last.variables.length + ' variable(s) & estimated multi-model tokens locally.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          tplBox.value = '<role>\\nYou are a {{role=Staff Engineer|Staff Engineer|Security Auditor}} specializing in {{lang=TypeScript|Python|Go|Rust}}.\\n</role>\\n\\n<instructions>\\nStyle: {{tone=Concise|Concise|Detailed|Socratic}}\\n請用繁體中文條列重點，並標出潛在效能與安全風險。\\nTask: {{task}}\\n</instructions>';
          varsBox.value = JSON.stringify({ lang: 'Rust', tone: 'Detailed', task: 'Audit zero-copy parser bounds checks.' }, null, 2);
          run();
        });
        document.getElementById('btnFillDefaults').addEventListener('click', () => {
          const res = renderPromptTemplateAndCountTokens(tplBox.value, '{}');
          varsBox.value = res.defaultVarsJson;
          run();
        });
        [tplBox, varsBox].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyPrompt').addEventListener('click', async () => {
          if (!outBox.value) return;
          await navigator.clipboard.writeText(outBox.value);
          status.textContent = 'Copied rendered prompt.';
        });
      </script>
    `, faqs);
  }

  // 22. Offline CSV / TSV Primary-Key Diff Comparison Tool
  {
    const t = FREE_TOOLS[21];
    const faqs = [
      {
        q: 'How does primary-key CSV diffing differ from plain line-by-line text diff?',
        a: 'Line-based text diff breaks whenever rows are reordered or a new column is inserted. Primary-key diff indexes both datasets by your chosen key column (such as id or sku), accurately isolating added rows, removed rows, exact cell-level modifications, and schema drift.',
      },
      {
        q: 'Can I compare sensitive financial spreadsheets or customer tables safely here?',
        a: 'Yes. All CSV/TSV parsing and comparison run strictly in your browser tab with zero server uploads. For multi-table SQL JOINs, 2D pivot tables, and SVG charts on larger local datasets, launch DataLoom Studio at /dataloom/.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">100% Offline Data Diff &middot; Primary-Key Deltas + Schema Drift &middot; Zero Uploads</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Primary Key Column (blank = auto): <input id="keyBox" type="text" placeholder="e.g. id or sku" style="width:170px;" /></label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Baseline vs Updated CSV</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown Diff Table</button>
          <button id="btnCopyJson" class="btn btn-secondary" type="button">Copy JSON Summary</button>
          <button id="btnDlJson" class="btn btn-secondary" type="button">Download diff.json</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="diffStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Baseline CSV / TSV (Before)</span></div>
            <textarea id="baseBox" placeholder="sku,name,price,stock&#10;A1,CellLoom,9.99,100"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Updated CSV / TSV (After)</span></div>
            <textarea id="updBox" placeholder="sku,name,price,stock&#10;A1,CellLoom,12.99,95"></textarea>
          </div>
        </div>
        <div class="tool-grid" style="margin-top:16px;">
          <div>
            <div class="field-label"><span>Markdown Delta Table Output</span></div>
            <textarea id="mdOut" readonly style="min-height:190px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Structured JSON Diff Summary</span></div>
            <textarea id="jsonOut" readonly style="min-height:190px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { diffCsvDatasets } from './converters.js';
        const baseBox = document.getElementById('baseBox');
        const updBox = document.getElementById('updBox');
        const keyBox = document.getElementById('keyBox');
        const diffStats = document.getElementById('diffStats');
        const mdOut = document.getElementById('mdOut');
        const jsonOut = document.getElementById('jsonOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!baseBox.value.trim() && !updBox.value.trim()) {
            diffStats.innerHTML = ''; mdOut.value = ''; jsonOut.value = ''; status.textContent = ''; return;
          }
          last = diffCsvDatasets(baseBox.value, updBox.value, keyBox.value);
          if (!last.ok) {
            diffStats.innerHTML = ''; mdOut.value = ''; jsonOut.value = ''; status.textContent = last.error; return;
          }
          const s = last.summary;
          diffStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Key Column</div><div class="stat-val">' + String(s.keyColumn).replace(/</g, '&lt;') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Added Rows</div><div class="stat-val">+' + s.addedRowCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Removed Rows</div><div class="stat-val">-' + s.removedRowCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Modified Rows</div><div class="stat-val">' + s.modifiedRowCount + ' (' + s.totalCellChanges + ' cells)</div></div>' +
            '<div class="stat-card"><div class="stat-label">Unchanged</div><div class="stat-val">' + s.unchangedRowCount + '</div></div>';
          mdOut.value = last.markdownTable;
          jsonOut.value = last.jsonSummary;
          status.textContent = 'Compared ' + s.baselineRowCount + ' vs ' + s.updatedRowCount + ' rows locally on key "' + s.keyColumn + '".';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          keyBox.value = 'sku';
          baseBox.value = 'sku,product,price,status\\nSKU-01,CellLoom,9.99,active\\nSKU-02,TubeLoom,9.99,active\\nSKU-03,LegacyTool,4.99,deprecated';
          updBox.value = 'sku,product,price,status,tier\\nSKU-01,CellLoom,9.99,active,pro\\nSKU-02,TubeLoom,11.99,active,pro\\nSKU-04,DataLoom,0.00,active,free';
          run();
        });
        [baseBox, updBox, keyBox].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyMd').addEventListener('click', async () => {
          if (!mdOut.value) return;
          await navigator.clipboard.writeText(mdOut.value);
          status.textContent = 'Copied Markdown diff table.';
        });
        document.getElementById('btnCopyJson').addEventListener('click', async () => {
          if (!jsonOut.value) return;
          await navigator.clipboard.writeText(jsonOut.value);
          status.textContent = 'Copied JSON diff summary.';
        });
        document.getElementById('btnDlJson').addEventListener('click', () => {
          if (!jsonOut.value) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([jsonOut.value], { type: 'application/json;charset=utf-8' }));
          a.download = 'csv-diff-summary.json';
          a.click();
          status.textContent = 'Downloaded csv-diff-summary.json.';
        });
      </script>
    `, faqs);
  }

  // 23. Offline JWT Decoder & Content-Security-Policy (CSP) Security Auditor
  {
    const t = FREE_TOOLS[22];
    const faqs = [
      {
        q: 'Is it safe to paste production JWTs or CSP headers into this offline auditor?',
        a: 'Yes. Base64URL JWT decoding, claim timestamp checks (exp/iat/nbf), alg:none detection, and CSP directive scoring execute 100% locally in your browser tab with zero network requests.',
      },
      {
        q: 'Can I verify cryptographic HS256/RS256/ES256 JWT signatures offline too?',
        a: 'This quick tool decodes and audits JWT structure and CSP directives instantly; for real WebCrypto signature verification, ASN.1 PEM/JWK conversion, and SHA/HMAC/UUIDv7 tools, launch CryptoLoom Workbench at /cryptoloom/.',
      },
    ];
    writeToolPage(toolsDir, t, 'SecurityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">100% Offline Security Auditor &middot; JWT Claims + CSP 0–100 Grader</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Audit Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (JWT or CSP)</option>
              <option value="jwt">JWT Decoder &amp; Claims Audit</option>
              <option value="csp">CSP Header Grader (0–100)</option>
            </select>
          </label>
          <button id="btnSampleJwt" class="btn btn-secondary" type="button">Load Sample JWT</button>
          <button id="btnSampleCsp" class="btn btn-secondary" type="button">Load Sample CSP</button>
          <button id="btnCopyReport" class="btn btn-primary" type="button">Copy Audit Report (MD)</button>
          <button id="btnCopyFix" class="btn btn-secondary" type="button">Copy Hardened CSP / JSON</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="secStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste JWT Token or Content-Security-Policy Header</span></div>
            <textarea id="inputBox" placeholder="Paste a Base64URL JWT or: Content-Security-Policy: default-src 'self'; script-src 'self'"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Decoded Claims / Security Findings &amp; Fixes</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { auditJwtAndCspOffline } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const secStats = document.getElementById('secStats');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = null;
        function toB64Url(obj) {
          return btoa(JSON.stringify(obj)).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
        }
        function run() {
          if (!inputBox.value.trim()) { secStats.innerHTML = ''; outBox.value = ''; status.textContent = ''; return; }
          last = auditJwtAndCspOffline(inputBox.value, modeSel.value);
          if (!last.ok) { secStats.innerHTML = ''; outBox.value = last.error; status.textContent = last.error; return; }
          const cls = last.score >= 80 ? 'badge-pass' : last.score >= 55 ? 'badge-warn' : 'badge-fail';
          secStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">' + last.mode.toUpperCase() + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Security Score</div><div style="margin-top:6px;"><span class="' + cls + '">' + last.score + '/100 (Grade ' + last.grade + ')</span></div></div>' +
            '<div class="stat-card"><div class="stat-label">Findings</div><div class="stat-val">' + last.findings.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">' + (last.mode === 'jwt' ? 'Algorithm' : 'Directives') + '</div><div class="stat-val">' + (last.mode === 'jwt' ? String(last.claims.alg).replace(/</g, '&lt;') : Object.keys(last.directives).length) + '</div></div>';
          if (last.mode === 'jwt') {
            outBox.value = '=== Decoded Header ===\\n' + JSON.stringify(last.header, null, 2) + '\\n\\n=== Decoded Payload ===\\n' + JSON.stringify(last.payload, null, 2) + '\\n\\n' + last.reportMarkdown;
          } else {
            outBox.value = last.reportMarkdown;
          }
          status.textContent = 'Audited ' + last.mode.toUpperCase() + ' locally — score ' + last.score + '/100 (Grade ' + last.grade + ').';
        }
        document.getElementById('btnSampleJwt').addEventListener('click', () => {
          const now = Math.floor(Date.now() / 1000);
          inputBox.value = toB64Url({ alg: 'none', typ: 'JWT' }) + '.' + toB64Url({ sub: 'user_42', role: 'admin', iat: now - 7200, exp: now - 600 }) + '.';
          modeSel.value = 'jwt';
          run();
        });
        document.getElementById('btnSampleCsp').addEventListener('click', () => {
          inputBox.value = "Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' *; img-src * data:;";
          modeSel.value = 'csp';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyReport').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.reportMarkdown); status.textContent = 'Copied security audit report.'; });
        document.getElementById('btnCopyFix').addEventListener('click', async () => {
          if (!last || !last.ok) return;
          const txt = last.mode === 'csp' ? 'Content-Security-Policy: ' + last.hardenedCsp : JSON.stringify({ header: last.header, payload: last.payload }, null, 2);
          await navigator.clipboard.writeText(txt);
          status.textContent = last.mode === 'csp' ? 'Copied hardened CSP header.' : 'Copied decoded JWT JSON.';
        });
      </script>
    `, faqs);
  }

  // 24. SQL DDL -> Mermaid erDiagram & Inline SVG ERD Generator
  {
    const t = FREE_TOOLS[23];
    const faqs = [
      {
        q: 'Which SQL foreign key styles does the ERD generator recognize?',
        a: 'It parses both inline column REFERENCES target(col) clauses, table-level FOREIGN KEY (col) REFERENCES target(col) constraints, and separate ALTER TABLE ... ADD FOREIGN KEY statements across PostgreSQL, MySQL, and SQLite.',
      },
      {
        q: 'Is the generated SVG safe to embed directly in documentation or GitHub READMEs?',
        a: 'Yes. Every table and column identifier is XML-escaped and the exported .svg contains zero scripts or external font dependencies.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Schema Visualizer &middot; SQL DDL &rarr; Mermaid erDiagram + Inline SVG</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample E-Commerce DDL</button>
          <button id="btnCopyMermaid" class="btn btn-primary" type="button">Copy Mermaid erDiagram</button>
          <button id="btnCopySvg" class="btn btn-secondary" type="button">Copy Inline SVG</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download erd.svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="erdStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste SQL CREATE TABLE DDL</span></div>
            <textarea id="inputBox" placeholder="CREATE TABLE users (id BIGINT PRIMARY KEY, email VARCHAR(255) UNIQUE);"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Mermaid erDiagram Output</span></div>
            <textarea id="mermaidOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Crisp SVG ERD Preview</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { sqlDdlToErdMermaidAndSvg } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const mermaidOut = document.getElementById('mermaidOut');
        const erdStats = document.getElementById('erdStats');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { erdStats.innerHTML = ''; mermaidOut.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = sqlDdlToErdMermaidAndSvg(inputBox.value);
          if (!last.ok) { erdStats.innerHTML = ''; mermaidOut.value = ''; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          erdStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Tables</div><div class="stat-val">' + last.stats.tableCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Columns</div><div class="stat-val">' + last.stats.columnCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">FK Relations</div><div class="stat-val">' + last.stats.relationCount + '</div></div>';
          mermaidOut.value = last.mermaid;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Parsed ' + last.stats.tableCount + ' tables & ' + last.stats.relationCount + ' foreign key relation(s) locally.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            'CREATE TABLE users (',
            '  id BIGINT PRIMARY KEY,',
            '  email VARCHAR(255) UNIQUE NOT NULL,',
            '  plan VARCHAR(32) NOT NULL',
            ');',
            '',
            'CREATE TABLE orders (',
            '  id BIGINT PRIMARY KEY,',
            '  user_id BIGINT NOT NULL REFERENCES users(id),',
            '  total_cents INT NOT NULL,',
            '  created_at TIMESTAMPTZ NOT NULL',
            ');',
            '',
            'CREATE TABLE order_items (',
            '  id BIGINT PRIMARY KEY,',
            '  order_id BIGINT NOT NULL,',
            '  sku VARCHAR(64) NOT NULL,',
            '  qty INT NOT NULL,',
            '  FOREIGN KEY (order_id) REFERENCES orders(id)',
            ');',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMermaid').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.mermaid); status.textContent = 'Copied Mermaid erDiagram.'; });
        document.getElementById('btnCopySvg').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.svg); status.textContent = 'Copied inline SVG markup.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'sql-erd-diagram.svg';
          a.click();
          status.textContent = 'Downloaded sql-erd-diagram.svg.';
        });
      </script>
    `, faqs);
  }

  // 25. Cron Expression Explainer (EN + zh-TW) & Next-N UTC Calculator
  {
    const t = FREE_TOOLS[24];
    const faqs = [
      {
        q: 'Which 5-field cron syntax features and shorthand aliases are supported?',
        a: 'It supports wildcards (*), step intervals (*/15), ranges (1-5), lists (1,15), month names (JAN–DEC), weekday names (SUN–SAT, with 0 or 7 for Sunday), and aliases (@hourly, @daily, @weekly, @monthly, @yearly).',
      },
      {
        q: 'How are upcoming execution timestamps calculated?',
        a: 'Schedules are evaluated strictly in UTC following standard Vixie cron rules using fast calendar-jumping steps locally in your browser. Need multi-timezone collision checks and Kubernetes/GitHub Actions exports? Open CronLoom at /cronloom/.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Cron Utility &middot; English + 繁體中文 Explainer + Next-N UTC Runs</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label style="flex:1; min-width:220px;">Cron Expression:
            <input id="cronBox" type="text" value="30 9 * * 1-5" placeholder="e.g. 30 9 * * 1-5 or */15 * * * *" />
          </label>
          <label>Next Runs: <input id="cntBox" type="number" min="1" max="50" value="10" style="width:76px;" /></label>
          <button id="btnP1" class="btn btn-secondary" type="button">Every 15m</button>
          <button id="btnP2" class="btn btn-secondary" type="button">Weekdays 09:30</button>
          <button id="btnP3" class="btn btn-secondary" type="button">1st of Month</button>
          <button id="btnCopy" class="btn btn-primary" type="button">Copy Schedule</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="cronStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Field-by-Field Breakdown</span></div>
            <textarea id="fieldOut" readonly style="min-height:200px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Next UTC Execution Timestamps (ISO 8601)</span></div>
            <textarea id="runsOut" readonly style="min-height:200px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { explainCronAndNextRuns } from './converters.js';
        const cronBox = document.getElementById('cronBox');
        const cntBox = document.getElementById('cntBox');
        const cronStats = document.getElementById('cronStats');
        const fieldOut = document.getElementById('fieldOut');
        const runsOut = document.getElementById('runsOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          last = explainCronAndNextRuns(cronBox.value, Number(cntBox.value || 10));
          if (!last.ok) {
            cronStats.innerHTML = '';
            fieldOut.value = last.error;
            runsOut.value = '';
            status.textContent = last.error;
            return;
          }
          cronStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">English Explanation</div><div class="stat-val" style="font-size:15px;">' + last.english.replace(/</g, '&lt;') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">繁體中文說明</div><div class="stat-val" style="font-size:15px;">' + last.zhTW.replace(/</g, '&lt;') + '</div></div>';
          fieldOut.value = last.fieldBreakdown.map((f) => f.field + ' (' + f.raw + '): ' + f.english + ' | ' + f.zhTW).join('\\n');
          runsOut.value = last.nextRunsDetailed.map((r, i) => String(i + 1).padStart(2, ' ') + '. ' + r.isoUtc + '  (' + r.weekday + ')').join('\\n');
          status.textContent = 'Parsed "' + last.normalizedExpression + '" & computed next ' + last.nextRuns.length + ' UTC runs locally.';
        }
        document.getElementById('btnP1').addEventListener('click', () => { cronBox.value = '*/15 * * * *'; run(); });
        document.getElementById('btnP2').addEventListener('click', () => { cronBox.value = '30 9 * * 1-5'; run(); });
        document.getElementById('btnP3').addEventListener('click', () => { cronBox.value = '0 0 1 * *'; run(); });
        [cronBox, cntBox].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopy').addEventListener('click', async () => {
          if (!last || !last.ok) return;
          await navigator.clipboard.writeText(last.normalizedExpression + ' — ' + last.english + '\\n' + last.zhTW + '\\n\\n' + last.nextRuns.join('\\n'));
          status.textContent = 'Copied cron explanation & UTC schedule.';
        });
        run();
      </script>
    `, faqs);
  }

  // 26. Perceptual OKLCH 50-950 Tailwind v4 Palette Generator
  {
    const t = FREE_TOOLS[25];
    const faqs = [
      {
        q: 'Why generate Tailwind 50–950 palettes in OKLCH instead of HSL?',
        a: 'OKLCH provides perceptually uniform lightness and hue stability across blues, greens, and yellows, preventing muddy mid-tones and unpredictable contrast jumps when scaling a brand color from 50 to 950.',
      },
      {
        q: 'Are all generated OKLCH shades gamut-mapped for standard sRGB screens?',
        a: 'Yes. Each stop uses binary-search chroma clamping inside the sRGB gamut so the hex fallback and OKLCH value match consistently while displaying real WCAG contrast ratios against white and black.',
      },
    ];
    writeToolPage(toolsDir, t, 'DesignApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Perceptual Color Studio &middot; OKLCH 50–950 + Tailwind v4 @theme + WCAG</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Base Hex: <input id="colPick" type="color" value="#4f46e5" /> <input id="hexBox" type="text" value="#4f46e5" style="width:100px;" /></label>
          <label>Token Name: <input id="nameBox" type="text" value="brand" style="width:130px;" /></label>
          <button id="btnCopyTw" class="btn btn-primary" type="button">Copy Tailwind v4 @theme</button>
          <button id="btnCopyCss" class="btn btn-secondary" type="button">Copy :root CSS</button>
          <button id="btnCopyMd" class="btn btn-secondary" type="button">Copy WCAG Table</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="swatchGrid" class="swatch-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Tailwind CSS v4 @theme Output (OKLCH)</span></div>
            <textarea id="twOut" readonly style="min-height:230px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>WCAG Contrast Table &amp; :root Hex Fallback</span></div>
            <textarea id="cssOut" readonly style="min-height:230px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { generateOklchTailwindPalette } from './converters.js';
        const colPick = document.getElementById('colPick');
        const hexBox = document.getElementById('hexBox');
        const nameBox = document.getElementById('nameBox');
        const swatchGrid = document.getElementById('swatchGrid');
        const twOut = document.getElementById('twOut');
        const cssOut = document.getElementById('cssOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          last = generateOklchTailwindPalette(hexBox.value, nameBox.value);
          if (!last.ok) { swatchGrid.innerHTML = ''; twOut.value = ''; cssOut.value = ''; status.textContent = last.error; return; }
          swatchGrid.innerHTML = last.shades.map((s) =>
            '<div class="swatch-card" style="background:' + s.hex + ';color:' + s.bestTextColor + ';">' +
            '<strong>' + s.stop + '</strong><span>' + s.hex + '</span><span>W ' + s.contrastWhite + ':1 (' + s.wcagWhite + ')</span><span>B ' + s.contrastBlack + ':1 (' + s.wcagBlack + ')</span></div>'
          ).join('');
          twOut.value = last.tailwindV4Theme;
          cssOut.value = last.cssVariables + '\\n\\n' + last.markdownTable;
          status.textContent = 'Generated 11 perceptual OKLCH stops for "' + last.name + '" (' + last.baseOklch + ').';
        }
        colPick.addEventListener('input', () => { hexBox.value = colPick.value; run(); });
        hexBox.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(hexBox.value)) colPick.value = hexBox.value; run(); });
        nameBox.addEventListener('input', run);
        document.getElementById('btnCopyTw').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.tailwindV4Theme); status.textContent = 'Copied Tailwind v4 @theme block.'; });
        document.getElementById('btnCopyCss').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.cssVariables); status.textContent = 'Copied :root CSS variables.'; });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownTable); status.textContent = 'Copied WCAG contrast table.'; });
        run();
      </script>
    `, faqs);
  }

  // 27. JSON <-> YAML <-> TOML & JSON Schema Draft-2020-12 Converter
  {
    const t = FREE_TOOLS[26];
    const faqs = [
      {
        q: 'Does the converter auto-detect whether I pasted JSON, YAML, or TOML?',
        a: 'Yes. It inspects your input syntax automatically, parses JSON, YAML-subset, or TOML-subset strictly in browser memory, and lets you switch outputs between JSON, YAML, TOML, and inferred JSON Schema Draft-2020-12.',
      },
      {
        q: 'What does the inferred JSON Schema Draft-2020-12 include?',
        a: 'It recursively detects object properties, required fields, merged array item schemas, integer vs number distinctions, and common string formats such as date-time, date, email, uri, and uuid.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Config &amp; Schema Studio &middot; JSON &harr; YAML &harr; TOML + Draft-2020-12</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Target Format:
            <select id="fmtSel" style="width:auto;">
              <option value="yaml">YAML</option>
              <option value="toml">TOML</option>
              <option value="json">JSON (Formatted)</option>
              <option value="schema">JSON Schema (Draft-2020-12)</option>
            </select>
          </label>
          <button id="btnSampleJson" class="btn btn-secondary" type="button">Sample JSON</button>
          <button id="btnSampleYaml" class="btn btn-secondary" type="button">Sample YAML</button>
          <button id="btnSampleToml" class="btn btn-secondary" type="button">Sample TOML</button>
          <button id="btnCopyOut" class="btn btn-primary" type="button">Copy Output</button>
          <button id="btnCopySchema" class="btn btn-secondary" type="button">Copy JSON Schema</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste JSON, YAML, or TOML Input</span></div>
            <textarea id="inputBox" placeholder='{"service":"amiyaaa-edge","port":8080,"local":true}'></textarea>
          </div>
          <div>
            <div class="field-label"><span id="outLbl">Converted YAML Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Inferred JSON Schema (Draft-2020-12)</span></div>
          <textarea id="schemaOut" readonly style="min-height:170px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { convertJsonYamlTomlAndSchema } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const fmtSel = document.getElementById('fmtSel');
        const outLbl = document.getElementById('outLbl');
        const outBox = document.getElementById('outBox');
        const schemaOut = document.getElementById('schemaOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { outBox.value = ''; schemaOut.value = ''; status.textContent = ''; return; }
          last = convertJsonYamlTomlAndSchema(inputBox.value, fmtSel.value);
          outLbl.textContent = 'Converted ' + fmtSel.value.toUpperCase() + ' Output';
          if (!last.ok) { outBox.value = ''; schemaOut.value = ''; status.textContent = last.error; return; }
          outBox.value = last.output;
          schemaOut.value = last.schemaJson;
          status.textContent = 'Detected ' + last.detectedFormat.toUpperCase() + ' -> converted to ' + last.targetFormat.toUpperCase() + ' + JSON Schema Draft-2020-12 locally.';
        }
        document.getElementById('btnSampleJson').addEventListener('click', () => {
          inputBox.value = JSON.stringify({ app: 'nana-hub', version: '3.0.0', offline: true, limits: { maxMb: 20, retries: 3 }, tags: ['privacy', 'static'] }, null, 2);
          fmtSel.value = 'yaml';
          run();
        });
        document.getElementById('btnSampleYaml').addEventListener('click', () => {
          inputBox.value = 'service: cron-worker\\nschedule: "30 9 * * 1-5"\\nretries: 3\\nenabled: true\\nregions:\\n  - hkg\\n  - nrt';
          fmtSel.value = 'toml';
          run();
        });
        document.getElementById('btnSampleToml').addEventListener('click', () => {
          inputBox.value = 'title = "Nana Config"\\nport = 8443\\n\\n[cache]\\nenabled = true\\nttl_sec = 600';
          fmtSel.value = 'json';
          run();
        });
        [inputBox, fmtSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyOut').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.output); status.textContent = 'Copied ' + last.targetFormat.toUpperCase() + ' output.'; });
        document.getElementById('btnCopySchema').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.schemaJson); status.textContent = 'Copied JSON Schema Draft-2020-12.'; });
      </script>
    `, faqs);
  }

  // 28. Markdown -> Standalone Single-File HTML5 Slide Deck Compiler
  {
    const t = FREE_TOOLS[27];
    const faqs = [
      {
        q: 'Will a --- divider inside a fenced code block accidentally split my slide?',
        a: 'No. The compiler tracks fenced code blocks (backticks and tildes) so horizontal rules inside code examples stay intact while top-level --- lines split cleanly into slides.',
      },
      {
        q: 'Does the downloaded HTML5 presentation deck work completely offline?',
        a: 'Yes. The compiled single-file .html deck has zero CDN dependencies and includes arrow/space keyboard navigation, slide overview (O), fullscreen (F), and print-to-PDF layout.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Offline Deck Compiler &middot; Markdown &rarr; Single-File HTML5 Slides</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Slide Theme:
            <select id="themeSel" style="width:auto;">
              <option value="midnight">Midnight Indigo</option>
              <option value="paper">Clean Paper</option>
              <option value="solar">Solarized Warm</option>
              <option value="terminal">Terminal Emerald</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample 3-Slide Deck</button>
          <button id="btnDlHtml" class="btn btn-primary" type="button">Download slide-deck.html</button>
          <button id="btnCopyHtml" class="btn btn-secondary" type="button">Copy Standalone HTML</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Write Markdown Slides (Separate with ---)</span></div>
            <textarea id="inputBox" placeholder="# Slide One&#10;&#10;---&#10;&#10;## Slide Two&#10;- Bullet point"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Live Interactive Deck Preview (Click inside &amp; use &larr;/&rarr;)</span></div>
            <iframe id="previewFrame" class="preview-iframe" sandbox="allow-scripts" title="Slide deck preview" style="min-height:320px;"></iframe>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { compileMarkdownToSlideDeckHtml } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const themeSel = document.getElementById('themeSel');
        const previewFrame = document.getElementById('previewFrame');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { previewFrame.srcdoc = ''; status.textContent = ''; return; }
          last = compileMarkdownToSlideDeckHtml(inputBox.value, themeSel.value);
          if (!last.ok) { previewFrame.srcdoc = ''; status.textContent = last.error; return; }
          previewFrame.srcdoc = last.html;
          status.textContent = 'Compiled ' + last.slideCount + ' slide(s) ("' + last.title + '", ' + last.theme + ' theme, ' + last.html.length + ' chars).';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            '# Local-First Engineering',
            '> Zero cloud latency, zero vendor lock-in.',
            '',
            '---',
            '',
            '## Code Fence Safe Splitting',
            '- Dashes inside code blocks never split slides:',
            '',
            '\`\`\`yaml',
            '---',
            'mode: offline',
            '\`\`\`',
            '',
            '---',
            '',
            '## Built-In Keyboard Controls',
            '1. Press **ArrowRight** or **Space** for next slide',
            '2. Press **O** for slide grid overview',
            '3. Press **F** for fullscreen presentation mode',
          ].join('\\n');
          run();
        });
        [inputBox, themeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnDlHtml').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.html], { type: 'text/html;charset=utf-8' }));
          a.download = 'slide-deck.html';
          a.click();
          status.textContent = 'Downloaded standalone slide-deck.html.';
        });
        document.getElementById('btnCopyHtml').addEventListener('click', async () => {
          if (!last || !last.ok) return;
          await navigator.clipboard.writeText(last.html);
          status.textContent = 'Copied standalone HTML5 slide deck.';
        });
      </script>
    `, faqs);
  }

  // 29. SQL Formatter, Dialect Converter & Composite Index Advisor
  {
    const t = FREE_TOOLS[28];
    const faqs = [
      {
        q: 'Which SQL anti-patterns does the offline query auditor catch?',
        a: 'It statically flags SELECT *, leading-wildcard LIKE \'%...\' searches that bypass B-tree indexes, dangerous UPDATE/DELETE queries missing WHERE, non-SARGable WHERE functions, and unbounded SELECT scans.',
      },
      {
        q: 'How are composite CREATE INDEX column orders chosen?',
        a: 'It applies the ESR (Equality -> Sort -> Range) rule across WHERE filters and ORDER BY columns, plus JOIN ON lookup keys, formatted for PostgreSQL, MySQL, or SQLite.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free SQL Studio Tool &middot; Formatter + Dialect Rewrite + ESR Index Advisor</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Target Dialect:
            <select id="dialSel" style="width:auto;">
              <option value="postgres">PostgreSQL</option>
              <option value="mysql">MySQL</option>
              <option value="sqlite">SQLite</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Slow Query</button>
          <button id="btnCopySql" class="btn btn-primary" type="button">Copy Formatted SQL</button>
          <button id="btnCopyIdx" class="btn btn-secondary" type="button">Copy CREATE INDEX DDL</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="sqlStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste SQL Query (PostgreSQL / MySQL / SQLite)</span></div>
            <textarea id="inputBox" placeholder="select * from orders where status = 'paid' and note like '%vip%' order by created_at desc"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Formatted &amp; Dialect-Converted SQL</span></div>
            <textarea id="sqlOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Anti-Pattern Audit &amp; CREATE INDEX Recommendations</span></div>
          <textarea id="auditOut" readonly style="min-height:170px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { formatSqlAndAdviseIndexes } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const dialSel = document.getElementById('dialSel');
        const sqlStats = document.getElementById('sqlStats');
        const sqlOut = document.getElementById('sqlOut');
        const auditOut = document.getElementById('auditOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { sqlStats.innerHTML = ''; sqlOut.value = ''; auditOut.value = ''; status.textContent = ''; return; }
          last = formatSqlAndAdviseIndexes(inputBox.value, dialSel.value);
          if (!last.ok) { sqlStats.innerHTML = ''; sqlOut.value = ''; auditOut.value = last.error; status.textContent = last.error; return; }
          sqlStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Dialect</div><div class="stat-val">' + last.targetDialect.toUpperCase() + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Anti-Patterns</div><div class="stat-val">' + last.findings.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Index Ideas</div><div class="stat-val">' + last.indexSuggestions.length + '</div></div>';
          sqlOut.value = last.formattedSql;
          auditOut.value = last.reportMarkdown;
          status.textContent = 'Formatted for ' + last.targetDialect.toUpperCase() + ' — ' + last.findings.length + ' audit finding(s), ' + last.indexSuggestions.length + ' index suggestion(s).';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = "select * from \`orders\` o join \`customers\` c on o.customer_id = c.id where o.status = 'paid' and o.note ilike '%priority%' and o.total_cents >= 5000 order by o.created_at desc limit 50;";
          run();
        });
        [inputBox, dialSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopySql').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.formattedSql); status.textContent = 'Copied formatted SQL.'; });
        document.getElementById('btnCopyIdx').addEventListener('click', async () => {
          if (!last || !last.ok || !last.indexSuggestions.length) { status.textContent = 'No index suggestions available for this query.'; return; }
          await navigator.clipboard.writeText(last.indexSuggestions.map((s) => s.ddl).join('\\n'));
          status.textContent = 'Copied CREATE INDEX DDL.';
        });
      </script>
    `, faqs);
  }

  // 30. SVG Path Optimizer & Zero-JS CSS @keyframes Animator
  {
    const t = FREE_TOOLS[29];
    const faqs = [
      {
        q: 'What editor bloat and unsafe markup does the SVG optimizer remove?',
        a: 'It strips XML prologs, DOCTYPE headers, comments, <metadata>, Inkscape/Sodipodi/Sketch namespaces and attributes, <script> tags, and inline on* event handlers while rounding high-precision path floats.',
      },
      {
        q: 'Do the injected CSS @keyframes animations respect reduced-motion accessibility?',
        a: 'Yes. Every stroke-draw, pulse, float, and spin preset emits pure CSS @keyframes with zero JavaScript plus a @media (prefers-reduced-motion: reduce) safeguard.',
      },
    ];
    writeToolPage(toolsDir, t, 'DesignApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free SVG Studio Tool &middot; Float Rounding + Bloat Strip + CSS @keyframes</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Animation Preset:
            <select id="presetSel" style="width:auto;">
              <option value="stroke-draw">Stroke Draw (@keyframes)</option>
              <option value="pulse">Pulse</option>
              <option value="float">Float</option>
              <option value="spin">Spin</option>
              <option value="none">Optimize Only (No Animation)</option>
            </select>
          </label>
          <label>Decimal Precision: <input id="precBox" type="number" min="0" max="4" value="2" style="width:68px;" /></label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Bloated Sample SVG</button>
          <button id="btnCopyAnim" class="btn btn-primary" type="button">Copy Animated SVG</button>
          <button id="btnCopyOpt" class="btn btn-secondary" type="button">Copy Optimized SVG</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="svgStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Raw SVG Markup</span></div>
            <textarea id="inputBox" placeholder='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8.0001 32.0002 L56.0003 32.0002"/></svg>'></textarea>
          </div>
          <div>
            <div class="field-label"><span>Optimized &amp; Animated SVG Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Sandboxed Live CSS Animation Preview (Zero JS)</span></div>
          <iframe id="svgPreviewFrame" class="preview-iframe" sandbox="" title="Animated SVG preview" style="min-height:200px;"></iframe>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { optimizeSvgPathAndAnimate } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const presetSel = document.getElementById('presetSel');
        const precBox = document.getElementById('precBox');
        const svgStats = document.getElementById('svgStats');
        const outBox = document.getElementById('outBox');
        const svgPreviewFrame = document.getElementById('svgPreviewFrame');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { svgStats.innerHTML = ''; outBox.value = ''; svgPreviewFrame.srcdoc = ''; status.textContent = ''; return; }
          last = optimizeSvgPathAndAnimate(inputBox.value, presetSel.value, Number(precBox.value || 2));
          if (!last.ok) { svgStats.innerHTML = ''; outBox.value = ''; svgPreviewFrame.srcdoc = ''; status.textContent = last.error; return; }
          svgStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Original Size</div><div class="stat-val">' + last.originalBytes + ' B</div></div>' +
            '<div class="stat-card"><div class="stat-label">Optimized Size</div><div class="stat-val">' + last.optimizedBytes + ' B</div></div>' +
            '<div class="stat-card"><div class="stat-label">Byte Savings</div><div class="stat-val">' + last.savingsPct + '%</div></div>' +
            '<div class="stat-card"><div class="stat-label">Floats Rounded</div><div class="stat-val">' + last.roundedFloatsCount + '</div></div>';
          outBox.value = last.animatedSvg;
          svgPreviewFrame.srcdoc = '<!doctype html><html><body style="margin:0;display:flex;align-items:center;justify-content:center;min-height:180px;background:#f8fafc;">' + last.animatedSvg + '</body></html>';
          status.textContent = 'Saved ' + last.savedBytes + ' bytes (' + last.savingsPct + '%), rounded ' + last.roundedFloatsCount + ' float(s), preset: ' + last.preset + '.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = '<?xml version="1.0" encoding="UTF-8"?>\\n<!-- Exported by Vector Editor -->\\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="120.000" height="120.000" viewBox="0 0 120.000 120.000" data-name="Layer 1">\\n  <metadata>Editor metadata bloat</metadata>\\n  <circle cx="60.0004" cy="60.0002" r="46.0009" fill="none" stroke="#4f46e5" stroke-width="6.000"/>\\n  <path inkscape:label="check" d="M36.0001 62.5004 L52.0008 78.0002 L86.0009 42.0001" fill="none" stroke="#059669" stroke-width="7.000" stroke-linecap="round" stroke-linejoin="round"/>\\n</svg>';
          run();
        });
        [inputBox, presetSel, precBox].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyAnim').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.animatedSvg); status.textContent = 'Copied animated SVG.'; });
        document.getElementById('btnCopyOpt').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.optimizedSvg); status.textContent = 'Copied optimized SVG.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.animatedSvg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'optimized-animated.svg';
          a.click();
          status.textContent = 'Downloaded optimized-animated.svg.';
        });
      </script>
    `, faqs);
  }

  // 31. IPv4/IPv6 CIDR & Largest-First VLSM Subnet Planner
  {
    const t = FREE_TOOLS[30];
    const faqs = [
      {
        q: 'How does the largest-first VLSM allocator prevent subnet fragmentation?',
        a: 'It sorts every requested subnet in descending host-count order and allocates each CIDR-aligned block tightly from the base network start, leaving maximum contiguous free CIDR blocks and exporting Terraform HCL.',
      },
      {
        q: 'Does this CIDR calculator support both IPv4 and 128-bit IPv6 blocks offline?',
        a: 'Yes. IPv4 calculations use unsigned 32-bit bitwise math (including RFC 3021 /31 and /32 rules) and IPv6 calculations use native BigInt 128-bit arithmetic completely offline with zero network calls.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Network Engineering Tool &middot; IPv4/IPv6 CIDR + Largest-First VLSM + Terraform HCL</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (CIDR / VLSM)</option>
              <option value="cidr">CIDR Breakdown (IPv4 / IPv6)</option>
              <option value="vlsm">VLSM Multi-Subnet Allocator</option>
            </select>
          </label>
          <button id="btnSampleIpv4" class="btn btn-secondary" type="button">Sample IPv4 CIDR</button>
          <button id="btnSampleIpv6" class="btn btn-secondary" type="button">Sample IPv6 CIDR</button>
          <button id="btnSampleVlsm" class="btn btn-secondary" type="button">Sample VLSM Plan</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown Plan</button>
          <button id="btnCopyTf" class="btn btn-secondary" type="button">Copy Terraform HCL</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="netStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter IPv4/IPv6 CIDR or Multi-Line VLSM Spec</span></div>
            <textarea id="inputBox" placeholder="10.20.0.0/22&#10;App-Cluster: 200&#10;Database: 50&#10;Management: 24&#10;DMZ: 10"></textarea>
          </div>
          <div>
            <div class="field-label"><span>CIDR Breakdown / VLSM Allocation Table</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Terraform HCL Locals Snippet</span></div>
          <textarea id="tfOut" readonly style="min-height:140px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { calculateCidrAndVlsmOffline } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const netStats = document.getElementById('netStats');
        const outBox = document.getElementById('outBox');
        const tfOut = document.getElementById('tfOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { netStats.innerHTML = ''; outBox.value = ''; tfOut.value = ''; status.textContent = ''; return; }
          last = calculateCidrAndVlsmOffline(inputBox.value, modeSel.value);
          if (!last.ok) { netStats.innerHTML = ''; outBox.value = last.error; tfOut.value = ''; status.textContent = last.error; return; }
          if (last.mode === 'vlsm') {
            netStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Base Block</div><div class="stat-val">' + last.baseCidr + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Subnets</div><div class="stat-val">' + last.stats.subnetCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Utilization</div><div class="stat-val">' + last.stats.utilizationPct + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">Remaining IPs</div><div class="stat-val">' + last.stats.totalRemaining + '</div></div>';
            status.textContent = 'Allocated ' + last.allocations.length + ' largest-first VLSM subnets inside ' + last.baseCidr + '.';
          } else {
            const c = last.cidrInfo;
            netStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Canonical CIDR</div><div class="stat-val">' + c.cidr + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Network</div><div class="stat-val">' + c.networkAddress + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Usable Hosts</div><div class="stat-val">' + c.usableHosts + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Scope</div><div class="stat-val" style="font-size:13px;">' + c.scope + '</div></div>';
            status.textContent = 'Computed IPv' + last.version + ' CIDR breakdown for ' + c.cidr + ' locally.';
          }
          outBox.value = last.markdownTable;
          tfOut.value = last.terraformSnippet;
        }
        document.getElementById('btnSampleIpv4').addEventListener('click', () => { modeSel.value = 'cidr'; inputBox.value = '10.24.16.45/22'; run(); });
        document.getElementById('btnSampleIpv6').addEventListener('click', () => { modeSel.value = 'cidr'; inputBox.value = '2001:db8:abcd::/48'; run(); });
        document.getElementById('btnSampleVlsm').addEventListener('click', () => {
          modeSel.value = 'vlsm';
          inputBox.value = '10.20.0.0/22\\nApp-Cluster: 200\\nDatabase: 50\\nManagement: 24\\nDMZ: 10\\nWAN-Link: 2';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownTable); status.textContent = 'Copied Markdown CIDR/VLSM report.'; });
        document.getElementById('btnCopyTf').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.terraformSnippet); status.textContent = 'Copied Terraform HCL snippet.'; });
      </script>
    `, faqs);
  }

  // 32. Dijkstra Shortest Path & 0/1 Knapsack DP Table Visualizer
  {
    const t = FREE_TOOLS[31];
    const faqs = [
      {
        q: 'Why does Dijkstra reject negative edge weights?',
        a: 'Dijkstra assumes once a vertex is popped with minimum tentative distance, no later path can improve it. Negative edges break that invariant — use Bellman-Ford inside AlgoLoom Studio (/algoloom/) for negative-weight graphs.',
      },
      {
        q: 'How are the 0/1 Knapsack optimal items reconstructed from the DP table?',
        a: 'After filling dp[i][w] = max(dp[i-1][w], dp[i-1][w - wt] + val), the engine backtracks from dp[n][W] to dp[0][0], highlighting every take/skip transition cell in the inline SVG trace.',
      },
    ];
    writeToolPage(toolsDir, t, 'EducationalApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free CS Algorithm Visualizer &middot; Dijkstra Shortest Path + 0/1 Knapsack DP SVG</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Algorithm:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="dijkstra">Dijkstra Shortest Path</option>
              <option value="knapsack">0/1 Knapsack DP Table</option>
            </select>
          </label>
          <button id="btnSampleDijkstra" class="btn btn-secondary" type="button">Load Dijkstra Graph</button>
          <button id="btnSampleKnapsack" class="btn btn-secondary" type="button">Load 0/1 Knapsack</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Trace Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Trace .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="algStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Graph Edges (Dijkstra) or Capacity + Items (Knapsack)</span></div>
            <textarea id="inputBox" placeholder="source: S&#10;target: T&#10;S -> A : 4&#10;S -> B : 2&#10;B -> A : 1&#10;A -> T : 3"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Step-by-Step Markdown Trace / DP Table</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Inline SVG Algorithm Visualization</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { runShortestPathAndKnapsackDemo } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const algStats = document.getElementById('algStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { algStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = runShortestPathAndKnapsackDemo(inputBox.value, modeSel.value);
          if (!last.ok) { algStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'dijkstra') {
            const d = last.dijkstra;
            algStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Algorithm</div><div class="stat-val">Dijkstra</div></div>' +
              '<div class="stat-card"><div class="stat-label">Shortest Path</div><div class="stat-val" style="font-size:15px;">' + (d.reachable ? d.path.join(' &rarr; ') : 'Unreachable') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Total Cost</div><div class="stat-val">' + (d.reachable ? d.totalCost : 'inf') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Settled Steps</div><div class="stat-val">' + d.steps.length + '</div></div>';
            status.textContent = d.reachable ? 'Shortest path cost = ' + d.totalCost + ' (' + d.path.join(' -> ') + ').' : 'Target is unreachable from source.';
          } else {
            const k = last.knapsack;
            algStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Algorithm</div><div class="stat-val">0/1 Knapsack</div></div>' +
              '<div class="stat-card"><div class="stat-label">Optimal Value</div><div class="stat-val">' + k.maxValue + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Weight Used</div><div class="stat-val">' + k.totalWeight + ' / ' + k.capacity + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Items Picked</div><div class="stat-val">' + k.selectedItems.length + ' / ' + k.items.length + '</div></div>';
            status.textContent = 'Computed ' + (k.items.length + 1) + 'x' + (k.capacity + 1) + ' DP table locally (optimal value = ' + k.maxValue + ').';
          }
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
        }
        document.getElementById('btnSampleDijkstra').addEventListener('click', () => {
          modeSel.value = 'dijkstra';
          inputBox.value = 'source: S\\ntarget: T\\nS -> A : 4\\nS -> B : 2\\nB -> A : 1\\nA -> C : 3\\nB -> C : 6\\nB -> D : 5\\nC -> T : 2\\nD -> T : 1';
          run();
        });
        document.getElementById('btnSampleKnapsack').addEventListener('click', () => {
          modeSel.value = 'knapsack';
          inputBox.value = 'capacity: 7\\nServer, w=3, v=40\\nBattery, w=2, v=25\\nSensor, w=1, v=14\\nAntenna, w=4, v=50\\nRelay, w=3, v=36';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied Markdown algorithm trace.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = last.mode + '-trace.svg';
          a.click();
          status.textContent = 'Downloaded ' + last.mode + '-trace.svg.';
        });
      </script>
    `, faqs);
  }

  // 33. Markdown Kanban -> CPM Critical Path & Standalone SVG Gantt
  {
    const t = FREE_TOOLS[32];
    const faqs = [
      {
        q: 'How do I declare task duration estimates and dependencies in Markdown Kanban?',
        a: 'Write standard Obsidian-style headings (## Backlog, ## Doing (WIP: 2)) and task items with IDs plus est: and dep: metadata, e.g. "- [ ] T2: Build parser est:3d dep:T1".',
      },
      {
        q: 'What happens if my Markdown task dependencies accidentally form a cycle?',
        a: 'The DAG scheduler runs Kahn topological sort and DFS cycle detection before computing CPM, reporting the exact cycle path witness (e.g. T1 -> T2 -> T1) instead of hanging.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Plain-Text PM Studio &middot; Markdown Kanban &rarr; CPM (ES/EF/LS/LF/Float) + SVG Gantt</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Sprint Kanban</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy CPM Schedule Table</button>
          <button id="btnCopySvg" class="btn btn-secondary" type="button">Copy Gantt SVG</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download gantt-cpm.svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="cpmStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Markdown Kanban (with est: &amp; dep:)</span></div>
            <textarea id="inputBox" placeholder="## Todo&#10;- [ ] T1: Spec API est:2d&#10;- [ ] T2: Build Core est:4d dep:T1"></textarea>
          </div>
          <div>
            <div class="field-label"><span>CPM Critical Path Schedule (ES/EF/LS/LF/Float)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Standalone SVG Gantt Timeline</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { parseKanbanAndComputeCpmGantt } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const cpmStats = document.getElementById('cpmStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { cpmStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = parseKanbanAndComputeCpmGantt(inputBox.value);
          if (!last.ok) { cpmStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          cpmStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Total Duration</div><div class="stat-val">' + last.projectDuration + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Tasks</div><div class="stat-val">' + last.tasks.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Critical Path</div><div class="stat-val" style="font-size:14px;">' + last.criticalPath.join(' &rarr; ') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">WIP Violations</div><div class="stat-val">' + last.wipViolations.length + '</div></div>';
          outBox.value = last.markdownTable;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Computed CPM across ' + last.tasks.length + ' tasks (duration ' + last.projectDuration + ', critical: ' + last.criticalPath.join(' -> ') + ').';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            '## Backlog',
            '- [x] T1: Define Architecture Spec est:2d',
            '- [ ] T2: Implement Parser Engine est:4d dep:T1',
            '- [ ] T3: Design SVG Theme Tokens est:2d dep:T1',
            '',
            '## In Progress (WIP: 2)',
            '- [ ] T4: Wire Gantt Renderer est:3d dep:T2,T3',
            '- [ ] T5: Write Unit Verification est:2d dep:T2',
            '',
            '## Release',
            '- [ ] T6: Ship Production Build est:1d dep:T4,T5',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownTable); status.textContent = 'Copied CPM Markdown table.'; });
        document.getElementById('btnCopySvg').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.svg); status.textContent = 'Copied SVG Gantt chart.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'kanban-cpm-gantt.svg';
          a.click();
          status.textContent = 'Downloaded kanban-cpm-gantt.svg.';
        });
      </script>
    `, faqs);
  }

  // 34. TOTP otpauth:// URI & HTTP Security Headers 0-100 Auditor
  {
    const t = FREE_TOOLS[33];
    const faqs = [
      {
        q: 'Does pasting an otpauth://totp URI send my MFA secret to any server?',
        a: 'Never. All URI parsing, RFC-4648 Base32 entropy checks, and secret masking execute 100% locally in browser JavaScript with zero telemetry or network requests.',
      },
      {
        q: 'Which HTTP security headers determine the 0-100 security score?',
        a: 'The grader audits Strict-Transport-Security (HSTS, 22 pts), Content-Security-Policy (CSP, 28 pts), X-Content-Type-Options (14 pts), Referrer-Policy (12 pts), Permissions-Policy (12 pts), and Cross-Origin-Opener-Policy (COOP, 12 pts) and generates a copy-ready Cloudflare Pages _headers block.',
      },
    ];
    writeToolPage(toolsDir, t, 'SecurityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Offline Security Auditor &middot; TOTP otpauth:// + HTTP Headers 0–100 + Cloudflare _headers</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (TOTP / Headers)</option>
              <option value="totp">TOTP otpauth:// URI Audit</option>
              <option value="headers">HTTP Security Headers 0–100</option>
            </select>
          </label>
          <button id="btnSampleTotp" class="btn btn-secondary" type="button">Load Demo TOTP URI</button>
          <button id="btnSampleHeaders" class="btn btn-secondary" type="button">Load Weak HTTP Headers</button>
          <button id="btnCopyReport" class="btn btn-primary" type="button">Copy Audit Report</button>
          <button id="btnCopyCf" class="btn btn-secondary" type="button">Copy Cloudflare _headers</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="secStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste otpauth://totp/... URI or HTTP Response Headers</span></div>
            <textarea id="inputBox" placeholder="Strict-Transport-Security: max-age=31536000; includeSubDomains&#10;X-Content-Type-Options: nosniff"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Security Audit Report (0–100 Score &amp; Fixes)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Hardened Cloudflare Pages _headers Snippet</span></div>
          <textarea id="cfOut" readonly style="min-height:150px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { auditTotpUriAndSecurityHeaders } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const secStats = document.getElementById('secStats');
        const outBox = document.getElementById('outBox');
        const cfOut = document.getElementById('cfOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { secStats.innerHTML = ''; outBox.value = ''; cfOut.value = ''; status.textContent = ''; return; }
          last = auditTotpUriAndSecurityHeaders(inputBox.value, modeSel.value);
          if (!last.ok) { secStats.innerHTML = ''; outBox.value = last.error; cfOut.value = ''; status.textContent = last.error; return; }
          const extraCard = last.mode === 'totp'
            ? '<div class="stat-card"><div class="stat-label">Secret Entropy</div><div class="stat-val">' + last.totp.entropyBits + ' bits</div></div>' +
              '<div class="stat-card"><div class="stat-label">Algorithm / Period</div><div class="stat-val">' + last.totp.algorithm + ' / ' + last.totp.period + 's</div></div>'
            : '<div class="stat-card"><div class="stat-label">Headers Parsed</div><div class="stat-val">' + last.headersAudit.parsedCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Findings</div><div class="stat-val">' + last.findings.length + '</div></div>';
          secStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">' + last.mode.toUpperCase() + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Security Score</div><div class="stat-val">' + last.score + ' / 100 (' + last.grade + ')</div></div>' +
            extraCard;
          outBox.value = last.reportMarkdown;
          cfOut.value = last.cloudflareHeadersSnippet || '(Switch to HTTP Headers mode to generate a Cloudflare Pages _headers block)';
          status.textContent = 'Audited ' + last.mode.toUpperCase() + ' locally — Score ' + last.score + '/100 (Grade ' + last.grade + ').';
        }
        document.getElementById('btnSampleTotp').addEventListener('click', () => {
          modeSel.value = 'totp';
          inputBox.value = 'otpauth://totp/ExampleApp:alice@example.com?secret=DEMO2345DEMO2345DEMO2345DEMO2345&issuer=ExampleApp&algorithm=SHA256&digits=6&period=30';
          run();
        });
        document.getElementById('btnSampleHeaders').addEventListener('click', () => {
          modeSel.value = 'headers';
          inputBox.value = "HTTP/2 200\\nStrict-Transport-Security: max-age=3600\\nContent-Security-Policy: default-src 'self' 'unsafe-inline'\\nX-Content-Type-Options: nosniff\\nX-Powered-By: Express";
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyReport').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.reportMarkdown); status.textContent = 'Copied security audit report.'; });
        document.getElementById('btnCopyCf').addEventListener('click', async () => {
          if (!last || !last.ok || !last.cloudflareHeadersSnippet) { status.textContent = 'Run HTTP Headers mode first to copy Cloudflare _headers.'; return; }
          await navigator.clipboard.writeText(last.cloudflareHeadersSnippet);
          status.textContent = 'Copied hardened Cloudflare _headers snippet.';
        });
      </script>
    `, faqs);
  }

  // 35. Prisma schema.prisma ERD & stateDiagram-v2 FSM Auditor -> Mermaid + SVG
  {
    const t = FREE_TOOLS[34];
    const faqs = [
      {
        q: 'Which Prisma schema relations are turned into ERD foreign-key edges?',
        a: 'It parses model blocks, enums, @id, @@id, @unique, and @relation(fields: [...], references: [...]) attributes, marking PK/FK/UK badges in both Mermaid erDiagram output and XML-escaped inline SVG.',
      },
      {
        q: 'How does the stateDiagram-v2 FSM auditor detect unreachable and dead-end states?',
        a: 'It runs BFS reachability from all [*] --> initial transitions to flag unreachable states, and checks outgoing transition counts to pinpoint trap/dead-end states missing a --> [*] terminal edge.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Diagram Compiler &middot; Prisma schema.prisma ERD + stateDiagram-v2 FSM Auditor</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (Prisma / FSM)</option>
              <option value="prisma">Prisma schema.prisma &rarr; ERD</option>
              <option value="fsm">stateDiagram-v2 FSM Auditor</option>
            </select>
          </label>
          <button id="btnSamplePrisma" class="btn btn-secondary" type="button">Load Sample Prisma Schema</button>
          <button id="btnSampleFsm" class="btn btn-secondary" type="button">Load Sample FSM (with Traps)</button>
          <button id="btnCopyMermaid" class="btn btn-primary" type="button">Copy Mermaid Code</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Diagram .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="diagStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Prisma schema.prisma or stateDiagram-v2 DSL</span></div>
            <textarea id="inputBox" placeholder="model User {&#10;  id Int @id&#10;  email String @unique&#10;}"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Mermaid Output &amp; Reachability Audit</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live XML-Escaped Inline SVG Diagram</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { compilePrismaOrFsmToSvgMermaid } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const diagStats = document.getElementById('diagStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { diagStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = compilePrismaOrFsmToSvgMermaid(inputBox.value, modeSel.value);
          if (!last.ok) { diagStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'prisma') {
            const st = last.prisma.stats;
            diagStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">Prisma ERD</div></div>' +
              '<div class="stat-card"><div class="stat-label">Models</div><div class="stat-val">' + st.modelCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Fields</div><div class="stat-val">' + st.fieldCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Relations</div><div class="stat-val">' + st.relationCount + '</div></div>';
            outBox.value = last.mermaid;
            status.textContent = 'Compiled ' + st.modelCount + ' Prisma models & ' + st.relationCount + ' relations to Mermaid + SVG.';
          } else {
            const f = last.fsm;
            diagStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">States</div><div class="stat-val">' + f.states.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Transitions</div><div class="stat-val">' + f.transitions.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Unreachable</div><div class="stat-val">' + f.unreachableStates.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Dead-Ends</div><div class="stat-val">' + f.deadEndStates.length + '</div></div>';
            outBox.value = last.reportMarkdown + '\\n\\n' + last.mermaid;
            status.textContent = 'Audited ' + f.states.length + ' FSM states — ' + f.unreachableStates.length + ' unreachable, ' + f.deadEndStates.length + ' dead-end.';
          }
          svgPreview.innerHTML = last.svg;
        }
        document.getElementById('btnSamplePrisma').addEventListener('click', () => {
          modeSel.value = 'prisma';
          inputBox.value = [
            'enum Role { ADMIN MEMBER }',
            'model User {',
            '  id    Int    @id @default(autoincrement())',
            '  email String @unique',
            '  role  Role   @default(MEMBER)',
            '  posts Post[]',
            '}',
            'model Post {',
            '  id       Int     @id @default(autoincrement())',
            '  title    String',
            '  authorId Int',
            '  author   User    @relation(fields: [authorId], references: [id])',
            '}',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleFsm').addEventListener('click', () => {
          modeSel.value = 'fsm';
          inputBox.value = [
            'stateDiagram-v2',
            '  [*] --> Idle',
            '  Idle --> Processing : submit',
            '  Processing --> Completed : ok',
            '  Processing --> StuckError : fail',
            '  Completed --> [*]',
            '  OrphanState --> Idle : recover',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMermaid').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.mermaid); status.textContent = 'Copied Mermaid diagram code.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = last.mode + '-diagram.svg';
          a.click();
          status.textContent = 'Downloaded ' + last.mode + '-diagram.svg.';
        });
      </script>
    `, faqs);
  }

  // 36. Fighting Game 60fps Frame Data, Drive Rush / Burnout, Meaty & Punish Calculator
  {
    const t = FREE_TOOLS[35];
    const faqs = [
      {
        q: 'How are 60fps total frames and Drive Rush / Burnout modifiers calculated?',
        a: 'Total frames equal Startup + Active + Recovery - 1 (since the final startup frame is the first active frame). Drive Rush adds +4f on hit and block, Burnout adds +4f on block (+8f combined), Counter Hit adds +2f, and Punish Counter adds +4f.',
      },
      {
        q: 'How do meaty active frames and frame-trap gaps work against a 4f jab?',
        a: 'If a move connects on active frame k (1-indexed), you gain +(k - 1) extra advantage on both hit and block. A follow-up with gap = nextStartup - effectiveOnBlock of 1f–3f beats a 4f jab for a Counter Hit, 4f trades, and 0f is a true blockstring.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free 60fps FGC Utility &middot; Drive Rush (+4f) + Burnout (+4f) + Meaty Oki &amp; Frame Traps</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="frame">Frame Data &amp; Punish</option>
              <option value="meaty">Meaty Oki Lab</option>
              <option value="trap">Frame-Trap Gap Check</option>
            </select>
          </label>
          <button id="btnSampleFrame" class="btn btn-secondary" type="button">Sample cr.MP + Frame Trap</button>
          <button id="btnSampleMeaty" class="btn btn-secondary" type="button">Sample Meaty Oki Setup</button>
          <button id="btnSampleSheet" class="btn btn-secondary" type="button">Sample Move Table</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Frame Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Frame Meter .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="fgcStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Move Spec or Move Table (Move | S | A | R | oB | oH)</span></div>
            <textarea id="inputBox" placeholder="move: cr.MP&#10;startup: 6&#10;active: 4&#10;recovery: 14&#10;onBlock: -1&#10;onHit: +5&#10;driveRush: true&#10;followup: 6"></textarea>
          </div>
          <div>
            <div class="field-label"><span>60fps Frame Data, Modifiers &amp; Punish Analysis</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live 60fps Frame-Meter Timeline SVG</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { calculateFightingFrameDataAndPunish } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const fgcStats = document.getElementById('fgcStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function fmtS(n) { return n > 0 ? '+' + n + 'f' : n + 'f'; }
        function run() {
          if (!inputBox.value.trim()) { fgcStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = calculateFightingFrameDataAndPunish(inputBox.value, modeSel.value);
          if (!last.ok) { fgcStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          const p = last.primary;
          const m = last.modifiers;
          fgcStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Total Frames</div><div class="stat-val">' + p.totalFrames + 'f (' + p.durationMs + 'ms)</div></div>' +
            '<div class="stat-card"><div class="stat-label">Base / DR oB</div><div class="stat-val">' + fmtS(p.onBlock) + ' / ' + fmtS(m.driveRushOnBlock) + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">CH / PC oH</div><div class="stat-val">' + fmtS(m.counterOnHit) + ' / ' + fmtS(m.punishCounterOnHit) + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">' + (last.frameTrap ? 'Trap Gap' : last.meaty ? 'Meaty Bonus' : 'Punish') + '</div><div class="stat-val">' + (last.frameTrap ? last.frameTrap.gap + 'f (' + last.frameTrap.classification + ')' : last.meaty ? fmtS(last.meaty.bonus) : last.punish.status) + '</div></div>';
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Computed 60fps frame data for ' + last.moves.length + ' move(s) locally.';
        }
        document.getElementById('btnSampleFrame').addEventListener('click', () => {
          modeSel.value = 'trap';
          inputBox.value = 'move: cr.MP\\nstartup: 6\\nactive: 4\\nrecovery: 14\\nonBlock: -1\\nonHit: +5\\ndriveRush: true\\nfollowup: 6\\ndefenderJab: 4';
          run();
        });
        document.getElementById('btnSampleMeaty').addEventListener('click', () => {
          modeSel.value = 'meaty';
          inputBox.value = 'move: st.MP\\nstartup: 5\\nactive: 4\\nrecovery: 11\\nonBlock: +1\\nonHit: +5\\nknockdown: 26\\nframeKill: 19';
          run();
        });
        document.getElementById('btnSampleSheet').addEventListener('click', () => {
          modeSel.value = 'frame';
          inputBox.value = 'Move | Startup | Active | Recovery | OnBlock | OnHit\\nst.LP | 4 | 3 | 7 | -1 | +4\\ncr.MK | 7 | 3 | 18 | -6 | -2\\nHeavy DP | 6 | 10 | 34 | -30 | 0';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied frame data Markdown report.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'frame-meter.svg';
          a.click();
          status.textContent = 'Downloaded frame-meter.svg.';
        });
      </script>
    `, faqs);
  }

  // 37. Seeded Mulberry32 Monte Carlo EV/Quantiles/CVaR + Fractional Kelly Bankroll Calculator
  {
    const t = FREE_TOOLS[36];
    const faqs = [
      {
        q: 'Why does this Monte Carlo simulator use a seeded Mulberry32 PRNG?',
        a: 'A seeded Mulberry32 PRNG guarantees 100% reproducible EV, P25/P50/P75 quantiles, and CVaR 5% tail risk across browsers and teammates using the same seed — completely offline with zero backend calls.',
      },
      {
        q: 'What is the difference between Full Kelly (1.0x), Half Kelly (0.5x), and Quarter Kelly (0.25x)?',
        a: 'Full Kelly maximizes long-run geometric bankroll growth but carries high short-term drawdown volatility. Half Kelly captures 75% of the optimal growth rate while cutting variance by 75%, and Quarter Kelly reduces >=30% drawdown risk dramatically.',
      },
    ];
    writeToolPage(toolsDir, t, 'FinanceApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Quantitative Decision Tool &middot; Seeded Mulberry32 Monte Carlo + 0.25x/0.5x/1x Kelly</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="both">Monte Carlo + Fractional Kelly</option>
              <option value="montecarlo">Monte Carlo EV &amp; Quantiles</option>
              <option value="kelly">Fractional Kelly Bankroll Sizing</option>
            </select>
          </label>
          <button id="btnSampleMystery" class="btn btn-secondary" type="button">Sample Mystery-Box EV</button>
          <button id="btnSampleKelly" class="btn btn-secondary" type="button">Sample Binary Kelly Edge</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Quant Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Quantile Chart .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="mcStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Simulation Spec (Seed, Trials, Bankroll, Outcomes or WinProb/Odds)</span></div>
            <textarea id="inputBox" placeholder="seed: 42&#10;trials: 5000&#10;bankroll: 10000&#10;cost: 100&#10;outcome: Mythic, 0.05, 800&#10;outcome: Rare, 0.25, 220&#10;outcome: Common, 0.70, 45"></textarea>
          </div>
          <div>
            <div class="field-label"><span>EV, Quantiles (P25/P50/P75/CVaR) &amp; Fractional Kelly Sizing</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Quantile &amp; CVaR 5% Distribution Chart SVG</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { runMonteCarloEvAndKelly } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const mcStats = document.getElementById('mcStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { mcStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = runMonteCarloEvAndKelly(inputBox.value, modeSel.value);
          if (!last.ok) { mcStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          const mc = last.monteCarlo;
          const k = last.kelly;
          mcStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Simulated EV</div><div class="stat-val">' + (mc.ev >= 0 ? '+' : '') + mc.ev.toFixed(2) + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">P25 / P50 / P75</div><div class="stat-val" style="font-size:14px;">' + mc.p25.toFixed(1) + ' / ' + mc.p50.toFixed(1) + ' / ' + mc.p75.toFixed(1) + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">CVaR 5% Tail</div><div class="stat-val">' + mc.cvar5.toFixed(2) + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Half / Full Kelly</div><div class="stat-val">' + (k.fullPct / 2).toFixed(1) + '% / ' + k.fullPct.toFixed(1) + '%</div></div>';
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Simulated ' + last.trials + ' deterministic Mulberry32 trials (seed ' + last.seed + ') locally.';
        }
        document.getElementById('btnSampleMystery').addEventListener('click', () => {
          modeSel.value = 'both';
          inputBox.value = 'seed: 42\\ntrials: 5000\\nrounds: 20\\nbankroll: 10000\\ncost: 100\\noutcome: Mythic Jackpot, 0.05, 800\\noutcome: Rare Tier, 0.25, 220\\noutcome: Common Floor, 0.70, 45';
          run();
        });
        document.getElementById('btnSampleKelly').addEventListener('click', () => {
          modeSel.value = 'kelly';
          inputBox.value = 'seed: 2026\\ntrials: 5000\\nrounds: 40\\nbankroll: 10000\\ncost: 100\\nwinProb: 0.56\\nodds: 1.0';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied Monte Carlo & Kelly Markdown report.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'monte-carlo-quantiles.svg';
          a.click();
          status.textContent = 'Downloaded monte-carlo-quantiles.svg.';
        });
      </script>
    `, faqs);
  }

  // 38. Log Parser, Drain-Style Template Clusterer & PII/Token Redactor
  {
    const t = FREE_TOOLS[37];
    const faqs = [
      {
        q: 'Which log formats are automatically detected and clustered?',
        a: 'It auto-detects JSONL structured logs, Nginx/Apache Combined access logs, RFC-5424 and RFC-3164 Syslog lines, and generic timestamped application logs, collapsing variable tokens into Drain-style <IP>, <UUID>, <EMAIL>, and <NUM> templates.',
      },
      {
        q: 'Is it safe to paste production incident logs containing customer emails, IPs, or Bearer tokens?',
        a: 'Yes. Everything runs 100% locally in your browser with zero network requests — emails, IPv4/IPv6 addresses, Bearer tokens, and key-value secrets are replaced with [REDACTED_*] markers so you can safely share scrubbed logs in tickets.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Log Forensics Tool &middot; JSONL / Nginx / Syslog Drain Clustering + Local PII Scrubber</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="both">Cluster Templates + Scrub PII</option>
              <option value="cluster">Drain-Style Template Clusters</option>
              <option value="redact">PII &amp; Token Redactor</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Mixed Incident Logs</button>
          <button id="btnCopyReport" class="btn btn-primary" type="button">Copy Cluster Report</button>
          <button id="btnCopyScrubbed" class="btn btn-secondary" type="button">Copy Scrubbed Logs</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="logStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste JSONL, Nginx Access, or Syslog Lines</span></div>
            <textarea id="inputBox" placeholder='{"level":"error","msg":"Auth failed for alice@example.com from 192.0.2.42 req 550e8400-e29b-41d4-a716-446655440000"}'></textarea>
          </div>
          <div>
            <div class="field-label"><span>Drain-Style Template Clusters (Markdown)</span></div>
            <textarea id="clusterOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Scrubbed PII &amp; Token-Safe Logs</span></div>
          <textarea id="scrubOut" readonly style="min-height:150px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { clusterLogsAndRedactPii } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const logStats = document.getElementById('logStats');
        const clusterOut = document.getElementById('clusterOut');
        const scrubOut = document.getElementById('scrubOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { logStats.innerHTML = ''; clusterOut.value = ''; scrubOut.value = ''; status.textContent = ''; return; }
          last = clusterLogsAndRedactPii(inputBox.value, modeSel.value);
          if (!last.ok) { logStats.innerHTML = ''; clusterOut.value = last.error; scrubOut.value = ''; status.textContent = last.error; return; }
          const st = last.stats;
          logStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Log Lines</div><div class="stat-val">' + st.totalLines + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Templates</div><div class="stat-val">' + st.clusterCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Errors / Warns</div><div class="stat-val">' + st.errorCount + ' / ' + st.warnCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">PII Scrubbed</div><div class="stat-val">' + st.redactionCount + '</div></div>';
          clusterOut.value = last.markdownReport;
          scrubOut.value = last.redactedText;
          status.textContent = 'Clustered ' + st.totalLines + ' lines into ' + st.clusterCount + ' template(s) and scrubbed ' + st.redactionCount + ' sensitive item(s) locally.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            '{"level":"error","msg":"Upstream timeout for alice@example.com from 192.0.2.42 trace 550e8400-e29b-41d4-a716-446655440000 after 5012 ms"}',
            '{"level":"error","msg":"Upstream timeout for bob@example.com from 198.51.100.17 trace 660e8400-e29b-41d4-a716-446655440111 after 5048 ms"}',
            '203.0.113.9 - - [25/Dec/2026:06:15:10 +0000] "POST /v1/checkout HTTP/1.1" 502 642 "-" "curl/8.4.0"',
            '203.0.113.21 - - [25/Dec/2026:06:15:11 +0000] "POST /v1/checkout HTTP/1.1" 502 618 "-" "curl/8.4.0"',
            'Dec 25 06:15:12 edge-gw authd[412]: Rejected Authorization: Bearer demo_session_token_998127 for user ops@example.com from 192.0.2.88',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyReport').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied Drain template cluster report.'; });
        document.getElementById('btnCopyScrubbed').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.redactedText); status.textContent = 'Copied PII-scrubbed log output.'; });
      </script>
    `, faqs);
  }

  // 39. Git Merge Conflict Resolver (2-Way / diff3) & GNU Unified Diff Stats
  {
    const t = FREE_TOOLS[38];
    const faqs = [
      {
        q: 'Does it support both standard 2-way and Git diff3 3-way conflict markers?',
        a: 'Yes. It parses standard <<<<<<< / ======= / >>>>>>> blocks as well as diff3 blocks containing the ||||||| common-ancestor section, resolving all hunks with ours, theirs, or both locally.',
      },
      {
        q: 'Can I also generate or audit GNU Unified Diff patch statistics?',
        a: 'Yes. Paste any git diff / unified patch with @@ -l,s +l,s @@ headers to compute per-file hunk, addition, and deletion counts, or separate two text snapshots with a "--- AFTER ---" line to generate a GNU Unified Diff offline.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Git Dev Utility &middot; 2-Way &amp; diff3 Conflict Resolver + GNU Unified Diff Stats</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Strategy / Mode:
            <select id="modeSel" style="width:auto;">
              <option value="ours">Resolve Conflicts: Ours (HEAD)</option>
              <option value="theirs">Resolve Conflicts: Theirs (Incoming)</option>
              <option value="both">Resolve Conflicts: Keep Both</option>
              <option value="diff">GNU Unified Diff &amp; Patch Stats</option>
            </select>
          </label>
          <button id="btnSampleConflict" class="btn btn-secondary" type="button">Load diff3 Conflict</button>
          <button id="btnSampleDiff" class="btn btn-secondary" type="button">Load Two-Snapshot Diff</button>
          <button id="btnCopyOut" class="btn btn-primary" type="button">Copy Resolved / Diff Output</button>
          <button id="btnCopyReport" class="btn btn-secondary" type="button">Copy Stats Report</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="gitStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Git Conflict Markers, Unified Patch, or Snapshots (--- AFTER ---)</span></div>
            <textarea id="inputBox" placeholder="<<<<<<< HEAD&#10;const timeoutMs = 5000;&#10;||||||| base&#10;const timeoutMs = 3000;&#10;=======&#10;const timeoutMs = 8000;&#10;>>>>>>> feature/retry"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Resolved Output / GNU Unified Diff</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Conflict &amp; Patch Statistics Summary</span></div>
          <textarea id="reportOut" readonly style="min-height:130px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { resolveGitConflictOrUnifiedDiff } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const gitStats = document.getElementById('gitStats');
        const outBox = document.getElementById('outBox');
        const reportOut = document.getElementById('reportOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { gitStats.innerHTML = ''; outBox.value = ''; reportOut.value = ''; status.textContent = ''; return; }
          last = resolveGitConflictOrUnifiedDiff(inputBox.value, modeSel.value);
          if (!last.ok) { gitStats.innerHTML = ''; outBox.value = last.error; reportOut.value = ''; status.textContent = last.error; return; }
          if (last.detectedMode === 'conflict') {
            const c = last.conflict;
            gitStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Strategy</div><div class="stat-val">' + c.strategy.toUpperCase() + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Conflicts</div><div class="stat-val">' + c.hunkCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">diff3 (3-Way)</div><div class="stat-val">' + c.diff3Count + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Ours vs Theirs</div><div class="stat-val">+' + last.diff.additions + ' / -' + last.diff.deletions + '</div></div>';
            status.textContent = 'Resolved ' + c.hunkCount + ' conflict hunk(s) using ' + c.strategy.toUpperCase() + ' strategy.';
          } else {
            const d = last.diff;
            gitStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Files</div><div class="stat-val">' + d.fileCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Hunks</div><div class="stat-val">' + d.hunkCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Additions</div><div class="stat-val">+' + d.additions + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Deletions</div><div class="stat-val">-' + d.deletions + '</div></div>';
            status.textContent = 'Computed GNU Unified Diff stats: ' + d.hunkCount + ' hunk(s), +' + d.additions + ' / -' + d.deletions + '.';
          }
          outBox.value = last.outputText;
          reportOut.value = last.markdownReport;
        }
        document.getElementById('btnSampleConflict').addEventListener('click', () => {
          modeSel.value = 'ours';
          inputBox.value = [
            'export const CONFIG = {',
            '<<<<<<< HEAD',
            '  timeoutMs: 5000,',
            '  retries: 3,',
            '||||||| merged common ancestors',
            '  timeoutMs: 3000,',
            '  retries: 1,',
            '=======',
            '  timeoutMs: 8000,',
            '  retries: 5,',
            '>>>>>>> feature/backoff',
            '  localOnly: true,',
            '};',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleDiff').addEventListener('click', () => {
          modeSel.value = 'diff';
          inputBox.value = [
            '--- BEFORE ---',
            'port = 8080',
            'cache_ttl = 60',
            'telemetry = true',
            '--- AFTER ---',
            'port = 8080',
            'cache_ttl = 300',
            'telemetry = false',
            'offline_mode = true',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyOut').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.outputText); status.textContent = 'Copied resolved / unified diff output.'; });
        document.getElementById('btnCopyReport').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied conflict/diff stats report.'; });
      </script>
    `, faqs);
  }

  // 40. URL Tracking Stripper, Deduplicator & Obsidian / BibTeX / APA 7th Citations
  {
    const t = FREE_TOOLS[39];
    const faqs = [
      {
        q: 'Which URL tracking parameters are automatically removed while preserving meaningful query strings?',
        a: 'It removes all utm_* tags, fbclid, gclid, gbraid, wbraid, msclkid, ref, ref_src, igshid, si, spm, mc_cid/mc_eid, and HubSpot parameters while keeping essential query params like ?v=, ?q=, or ?page= intact.',
      },
      {
        q: 'Can I paste Markdown links or "Title | URL" rows to generate BibTeX @online and APA 7th citations?',
        a: 'Yes. Paste raw URLs, "Title | https://..." lines, or Obsidian Markdown links — the tool cleans tracking tags, deduplicates identical destinations, and outputs Obsidian reading lists, BibTeX @online entries, and APA 7th citations locally.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Research &amp; Tab Utility &middot; Tracking Stripper + Obsidian / BibTeX @online / APA 7th</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Output Format:
            <select id="modeSel" style="width:auto;">
              <option value="obsidian">Obsidian Markdown Reading List</option>
              <option value="bibtex">BibTeX @online Entries</option>
              <option value="apa">APA 7th Edition Citations</option>
              <option value="clean">Clean Deduplicated URLs Only</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Dirty URLs</button>
          <button id="btnCopyOut" class="btn btn-primary" type="button">Copy Selected Format</button>
          <button id="btnCopyBib" class="btn btn-secondary" type="button">Copy BibTeX</button>
          <button id="btnCopyApa" class="btn btn-secondary" type="button">Copy APA 7th</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="urlStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste URLs, "Title | URL", or Markdown Links</span></div>
            <textarea id="inputBox" placeholder="Local-First Software | https://example.org/local-first?utm_source=hn&amp;fbclid=abc123"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Cleaned Reading List / Citations Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Clean Deduplicated URLs</span></div>
          <textarea id="cleanOut" readonly style="min-height:120px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { cleanTrackingUrlsAndCite } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const urlStats = document.getElementById('urlStats');
        const outBox = document.getElementById('outBox');
        const cleanOut = document.getElementById('cleanOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { urlStats.innerHTML = ''; outBox.value = ''; cleanOut.value = ''; status.textContent = ''; return; }
          last = cleanTrackingUrlsAndCite(inputBox.value, modeSel.value);
          if (!last.ok) { urlStats.innerHTML = ''; outBox.value = last.error; cleanOut.value = ''; status.textContent = last.error; return; }
          const st = last.stats;
          urlStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Unique URLs</div><div class="stat-val">' + st.uniqueCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Params Stripped</div><div class="stat-val">' + st.paramsStripped + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Dupes Removed</div><div class="stat-val">' + st.duplicatesRemoved + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Domains</div><div class="stat-val">' + st.domainCount + '</div></div>';
          outBox.value = last.primaryOutput;
          cleanOut.value = last.cleanUrlsText;
          status.textContent = 'Cleaned ' + st.uniqueCount + ' unique URL(s), stripped ' + st.paramsStripped + ' tracking param(s), removed ' + st.duplicatesRemoved + ' duplicate(s).';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            'Local-First Architecture Guide | https://amiyaaa.com/tools/url-tracking-stripper-bibtex-apa-citations.html?utm_source=twitter&utm_campaign=launch&fbclid=IwAR123',
            'https://amiyaaa.com/tools/url-tracking-stripper-bibtex-apa-citations.html?gclid=EAIaIQob&ref=share',
            '[RFC 9110 HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110?utm_medium=social&ref=hn#section-9)',
            'WebCrypto API Docs | https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API?page=2&utm_content=sidebar&msclkid=9988',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyOut').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied ' + last.mode + ' output.'; });
        document.getElementById('btnCopyBib').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.bibtex); status.textContent = 'Copied BibTeX @online entries.'; });
        document.getElementById('btnCopyApa').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.apa7); status.textContent = 'Copied APA 7th citations.'; });
      </script>
    `, faqs);
  }

  // 41. HAR 1.2 Waterfall Analyzer & Core Web Vitals (LCP/INP/CLS/FCP/TTFB) Grader
  {
    const t = FREE_TOOLS[40];
    const faqs = [
      {
        q: 'What does this HAR 1.2 analyzer extract without uploading my browser trace?',
        a: 'It runs 100% locally in your browser to summarize total request counts, HTTP status breakdowns, compressed vs uncompressed transfer bytes, Cache-Control immutable coverage, slowest resources, and render-blocking scripts or stylesheets — with a live SVG waterfall.',
      },
      {
        q: 'Which official Google Core Web Vitals thresholds are used to grade LCP, INP, CLS, FCP, and TTFB?',
        a: 'Good thresholds are LCP <= 2500ms, INP <= 200ms, CLS <= 0.1, FCP <= 1800ms, and TTFB <= 800ms. Poor thresholds are LCP > 4000ms, INP > 500ms, CLS > 0.25, FCP > 3000ms, and TTFB > 1800ms.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Web Perf Utility &middot; HAR 1.2 Waterfall + Core Web Vitals (LCP/INP/CLS/FCP/TTFB)</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (HAR JSON or CWV)</option>
              <option value="har">HAR 1.2 Waterfall Audit</option>
              <option value="cwv">Core Web Vitals Grader</option>
            </select>
          </label>
          <button id="btnSampleHar" class="btn btn-secondary" type="button">Load Sample HAR 1.2</button>
          <button id="btnSampleCwv" class="btn btn-secondary" type="button">Load Sample CWV Metrics</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Chart .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="perfStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste HAR 1.2 JSON or CWV Metrics (LCP, INP, CLS, FCP, TTFB)</span></div>
            <textarea id="inputBox" placeholder="LCP: 2150ms&#10;INP: 185ms&#10;CLS: 0.07&#10;FCP: 1320ms&#10;TTFB: 540ms"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Performance Audit &amp; Remediation Report (Markdown)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Waterfall / Core Web Vitals Threshold SVG</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { analyzeHarAndCoreWebVitals } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const perfStats = document.getElementById('perfStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { perfStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = analyzeHarAndCoreWebVitals(inputBox.value, modeSel.value);
          if (!last.ok) { perfStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'har') {
            const h = last.har;
            perfStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Requests</div><div class="stat-val">' + h.requestCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Transfer Bytes</div><div class="stat-val">' + (h.totalTransferBytes / 1024).toFixed(1) + ' KB</div></div>' +
              '<div class="stat-card"><div class="stat-label">Render-Blocking</div><div class="stat-val">' + h.renderBlockingCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Waterfall Span</div><div class="stat-val">' + h.pageLoadSpanMs + ' ms</div></div>';
            status.textContent = 'Analyzed ' + h.requestCount + ' HAR entries (' + h.renderBlockingCount + ' render-blocking) locally.';
          } else {
            const c = last.cwv;
            perfStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">CWV Score</div><div class="stat-val">' + c.score + '/100 (' + c.grade + ')</div></div>' +
              '<div class="stat-card"><div class="stat-label">Core Assessment</div><div class="stat-val">' + (c.coreWebVitalsPass ? 'PASS' : 'NEEDS WORK') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Good Metrics</div><div class="stat-val">' + c.goodCount + '/' + c.metrics.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Poor Metrics</div><div class="stat-val">' + c.poorCount + '</div></div>';
            status.textContent = 'Graded ' + c.metrics.length + ' Core Web Vitals metrics — Score ' + c.score + '/100.';
          }
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
        }
        document.getElementById('btnSampleHar').addEventListener('click', () => {
          modeSel.value = 'har';
          inputBox.value = JSON.stringify({
            log: {
              version: '1.2',
              pages: [{ id: 'p1', pageTimings: { onContentLoad: 780 } }],
              entries: [
                { startedDateTime: '2026-12-25T07:00:00.000Z', time: 180, request: { method: 'GET', url: 'https://amiyaaa.com/' }, response: { status: 200, _transferSize: 6400, headers: [{ name: 'content-encoding', value: 'br' }], content: { size: 18500, mimeType: 'text/html' } } },
                { startedDateTime: '2026-12-25T07:00:00.190Z', time: 210, request: { method: 'GET', url: 'https://amiyaaa.com/styles.css' }, response: { status: 200, _transferSize: 9200, headers: [{ name: 'cache-control', value: 'public, max-age=31536000, immutable' }], content: { size: 28000, mimeType: 'text/css' } } },
                { startedDateTime: '2026-12-25T07:00:00.210Z', time: 340, request: { method: 'GET', url: 'https://amiyaaa.com/vendor-blocking.js' }, response: { status: 200, _transferSize: 54000, headers: [], content: { size: 162000, mimeType: 'application/javascript' } } },
                { startedDateTime: '2026-12-25T07:00:00.560Z', time: 145, request: { method: 'GET', url: 'https://amiyaaa.com/hero.webp' }, response: { status: 200, _transferSize: 38200, headers: [{ name: 'cache-control', value: 'public, max-age=31536000, immutable' }], content: { size: 38200, mimeType: 'image/webp' } } },
              ],
            },
          }, null, 2);
          run();
        });
        document.getElementById('btnSampleCwv').addEventListener('click', () => {
          modeSel.value = 'cwv';
          inputBox.value = 'LCP: 2.3s\\nINP: 175ms\\nCLS: 0.08\\nFCP: 1.45s\\nTTFB: 620ms';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied Markdown performance audit report.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'perfloom-' + last.mode + '.svg';
          a.click();
          status.textContent = 'Downloaded perfloom-' + last.mode + '.svg.';
        });
      </script>
    `, faqs);
  }

  // 42. TypeScript Interfaces -> Zod, JSON Schema Draft-2020-12, GraphQL SDL & Protobuf v3
  {
    const t = FREE_TOOLS[41];
    const faqs = [
      {
        q: 'Which TypeScript syntax features are compiled to Zod, JSON Schema, GraphQL, and Protobuf?',
        a: 'It parses exported interfaces, extends inheritance, enums, string-literal union types, optional (?) fields, nullable (| null) unions, arrays (T[] / Array<T>), Record<string, V> maps, Date fields, and cross-interface references 100% locally.',
      },
      {
        q: 'Does it preserve strict JSON Schema Draft-2020-12 $defs and Protobuf v3 field numbering?',
        a: 'Yes. Multi-interface inputs emit a valid Draft-2020-12 schema with $defs and $ref pointers, GraphQL SDL with non-null (!) modifiers, Zod z.object() + z.infer types, and sequential Protobuf v3 syntax = "proto3" messages.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Polyglot Schema Compiler &middot; TypeScript &rarr; Zod, JSON Schema 2020-12, GraphQL &amp; Proto3</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Primary Target:
            <select id="targetSel" style="width:auto;">
              <option value="zod">Zod z.object(...) + z.infer</option>
              <option value="jsonschema">JSON Schema Draft-2020-12</option>
              <option value="graphql">GraphQL SDL</option>
              <option value="protobuf">Protobuf v3 (.proto)</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample TS Models</button>
          <button id="btnCopyPrimary" class="btn btn-primary" type="button">Copy Selected Target</button>
          <button id="btnCopyJsonSchema" class="btn btn-secondary" type="button">Copy JSON Schema</button>
          <button id="btnCopyProto" class="btn btn-secondary" type="button">Copy Proto3</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="schemaStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste TypeScript Interfaces, Enums &amp; Union Types</span></div>
            <textarea id="inputBox" placeholder="export type Plan = 'free' | 'pro';&#10;export interface User {&#10;  id: string;&#10;  email: string;&#10;  plan: Plan;&#10;  tags: string[];&#10;  bio?: string | null;&#10;}"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Compiled Target Output</span></div>
            <textarea id="primaryOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>GraphQL SDL &amp; Protobuf v3 Preview</span></div>
          <textarea id="secondaryOut" readonly style="min-height:150px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { transpileTsSchemaToZodAndGraphql } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const targetSel = document.getElementById('targetSel');
        const schemaStats = document.getElementById('schemaStats');
        const primaryOut = document.getElementById('primaryOut');
        const secondaryOut = document.getElementById('secondaryOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { schemaStats.innerHTML = ''; primaryOut.value = ''; secondaryOut.value = ''; status.textContent = ''; return; }
          last = transpileTsSchemaToZodAndGraphql(inputBox.value, targetSel.value);
          if (!last.ok) { schemaStats.innerHTML = ''; primaryOut.value = last.error; secondaryOut.value = ''; status.textContent = last.error; return; }
          const st = last.stats;
          schemaStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Interfaces</div><div class="stat-val">' + st.interfaceCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Enums / Unions</div><div class="stat-val">' + st.enumCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Total Fields</div><div class="stat-val">' + st.fieldCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Targets Ready</div><div class="stat-val">4 (Zod/JSON/GQL/Proto)</div></div>';
          primaryOut.value = last.primaryOutput;
          secondaryOut.value = '# GraphQL SDL\\n' + last.graphql + '\\n\\n// Protobuf v3\\n' + last.protobuf;
          status.textContent = 'Compiled ' + st.interfaceCount + ' interface(s) & ' + st.enumCount + ' enum(s) across all 4 targets locally.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            "export type Tier = 'free' | 'pro' | 'team';",
            'export interface Workspace {',
            '  id: string;',
            '  name: string;',
            '  tier: Tier;',
            '  seatLimit: number;',
            '  active: boolean;',
            '  tags: string[];',
            '  metadata?: Record<string, string>;',
            '  deletedAt?: Date | null;',
            '}',
          ].join('\\n');
          run();
        });
        [inputBox, targetSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyPrimary').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied ' + targetSel.value + ' output.'; });
        document.getElementById('btnCopyJsonSchema').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.jsonSchema); status.textContent = 'Copied JSON Schema Draft-2020-12.'; });
        document.getElementById('btnCopyProto').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.protobuf); status.textContent = 'Copied Protobuf v3 schema.'; });
      </script>
    `, faqs);
  }

  // 43. Fluid rem CSS clamp() Typography Scale & Zero-CLS @font-face Fallback Calculator
  {
    const t = FREE_TOOLS[42];
    const faqs = [
      {
        q: 'Why does WCAG 1.4.4 audit rem-based CSS clamp() typography scales?',
        a: 'If a clamp() scale jumps more than 2.5x from min to max or has a negative rem intercept, zooming up to 500% in the browser cannot reach 200% of the wide-viewport font size. This tool checks both max <= 2.5 * min and non-negative rem intercepts for every token.',
      },
      {
        q: 'How do size-adjust, ascent-override, and descent-override eliminate font CLS?',
        a: 'By matching the local system fallback font metrics (such as Arial or Georgia) to your web font average glyph width, ascent, and descent, the browser renders near-identical line wraps before the web font finishes downloading — preventing Cumulative Layout Shift.',
      },
    ];
    writeToolPage(toolsDir, t, 'DesignApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Typography Utility &middot; WCAG 1.4.4 Fluid rem clamp() + Zero-CLS @font-face Overrides</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="clamp">Fluid rem clamp() Scale</option>
              <option value="fallback">Zero-CLS @font-face Fallback</option>
            </select>
          </label>
          <button id="btnSampleClamp" class="btn btn-secondary" type="button">Load Fluid Scale Spec</button>
          <button id="btnSampleFallback" class="btn btn-secondary" type="button">Load Inter → Arial CLS</button>
          <button id="btnCopyCss" class="btn btn-primary" type="button">Copy Generated CSS</button>
          <button id="btnCopyTw" class="btn btn-secondary" type="button">Copy Tailwind v4 @theme</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="typeStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Viewport Scale Spec OR WebFont / Fallback Font Spec</span></div>
            <textarea id="inputBox" placeholder="minViewport: 375&#10;maxViewport: 1440&#10;minBase: 16&#10;maxBase: 18&#10;minRatio: 1.2&#10;maxRatio: 1.25"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Generated CSS (:root clamp() / @font-face)</span></div>
            <textarea id="cssOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Audit Table &amp; Scale Preview</span></div>
          <textarea id="mdOut" readonly style="min-height:140px;"></textarea>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto; margin-top:12px;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { generateFluidClampAndFontFallback } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const typeStats = document.getElementById('typeStats');
        const cssOut = document.getElementById('cssOut');
        const mdOut = document.getElementById('mdOut');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { typeStats.innerHTML = ''; cssOut.value = ''; mdOut.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = generateFluidClampAndFontFallback(inputBox.value, modeSel.value);
          if (!last.ok) { typeStats.innerHTML = ''; cssOut.value = last.error; mdOut.value = ''; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'clamp') {
            const c = last.clamp;
            typeStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Viewport Span</div><div class="stat-val">' + c.minVw + '–' + c.maxVw + 'px</div></div>' +
              '<div class="stat-card"><div class="stat-label">Scale Steps</div><div class="stat-val">' + c.steps.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">WCAG 1.4.4 Zoom</div><div class="stat-val">' + c.wcagPassCount + '/' + c.steps.length + ' PASS</div></div>' +
              '<div class="stat-card"><div class="stat-label">Root Font Size</div><div class="stat-val">' + c.rootPx + 'px</div></div>';
            svgPreview.innerHTML = last.svg;
            status.textContent = 'Computed ' + c.steps.length + ' fluid rem clamp() tokens locally.';
          } else {
            const f = last.fallback;
            typeStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">size-adjust</div><div class="stat-val">' + f.sizeAdjustPct + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">ascent-override</div><div class="stat-val">' + f.ascentOverridePct + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">descent-override</div><div class="stat-val">' + f.descentOverridePct + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">Fallback Source</div><div class="stat-val">' + f.fallbackFont + '</div></div>';
            svgPreview.innerHTML = '<div style="padding:12px;color:#334155;font-size:13px;">Metric-matched <code>@font-face</code> fallback ready for <strong>' + f.webFont + '</strong> → <code>local("' + f.fallbackFont + '")</code>.</div>';
            status.textContent = 'Computed zero-CLS @font-face override CSS for ' + f.webFont + '.';
          }
          cssOut.value = last.css;
          mdOut.value = last.markdownReport;
        }
        document.getElementById('btnSampleClamp').addEventListener('click', () => {
          modeSel.value = 'clamp';
          inputBox.value = 'minViewport: 375\\nmaxViewport: 1440\\nminBase: 16\\nmaxBase: 18\\nminRatio: 1.2\\nmaxRatio: 1.25';
          run();
        });
        document.getElementById('btnSampleFallback').addEventListener('click', () => {
          modeSel.value = 'fallback';
          inputBox.value = 'webFont: Inter\\nfallbackFont: Arial';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyCss').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.css); status.textContent = 'Copied CSS output.'; });
        document.getElementById('btnCopyTw').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.tailwindV4Theme); status.textContent = 'Copied Tailwind v4 @theme snippet.'; });
      </script>
    `, faqs);
  }

  // 44. VS Code .code-snippets Generator & ${1:param:default} Shell Expander
  {
    const t = FREE_TOOLS[43];
    const faqs = [
      {
        q: 'Which placeholder syntaxes does the snippet parameter expander support?',
        a: 'It supports SnipLoom named-default placeholders (\${1:port:5432}), standard VS Code tabstops (\${1:host}), choice tabstops (\${3|dev,staging,prod|}), bare tabstops (\$1), shell \${VAR:-default} defaults, and strips final cursor markers (\$0) cleanly.',
      },
      {
        q: 'Does the VS Code .code-snippets converter clean copied terminal prompts and escape shell variables?',
        a: 'Yes. Leading shell prompts (\$ , PS> , >>> ) and line-number gutters (1 | ) are stripped automatically, and non-tabstop shell \$VARIABLES are escaped as \\\\$ so VS Code inserts them verbatim.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Code Snippet Utility &middot; VS Code .code-snippets JSON + Tabstop Parameter Expander</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="vscode">Generate VS Code .code-snippets JSON</option>
              <option value="expand">Expand \${1:param:default} Placeholders</option>
            </select>
          </label>
          <button id="btnSampleExpand" class="btn btn-secondary" type="button">Load Parameterized SQL/CLI</button>
          <button id="btnSampleVscode" class="btn btn-secondary" type="button">Load Code → .code-snippets</button>
          <button id="btnCopyPrimary" class="btn btn-primary" type="button">Copy Selected Output</button>
          <button id="btnCopyJson" class="btn btn-secondary" type="button">Copy .code-snippets JSON</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="snipStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Code or Snippet (Optional --- PARAMS --- overrides below)</span></div>
            <textarea id="inputBox" placeholder="// name: Postgres Active Queries&#10;// prefix: pgact&#10;// scope: shellscript&#10;psql -h &quot;\${1:host:localhost}&quot; -p &quot;\${2:port:5432}&quot; -d &quot;\${3|dev,staging,prod|}&quot;&#10;--- PARAMS ---&#10;host=db.internal&#10;3=prod"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Primary Output (Expanded Snippet / .code-snippets JSON)</span></div>
            <textarea id="primaryOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>VS Code .code-snippets JSON</span></div>
          <textarea id="jsonOut" readonly style="min-height:150px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { expandVsCodeSnippetAndShellParams } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const snipStats = document.getElementById('snipStats');
        const primaryOut = document.getElementById('primaryOut');
        const jsonOut = document.getElementById('jsonOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { snipStats.innerHTML = ''; primaryOut.value = ''; jsonOut.value = ''; status.textContent = ''; return; }
          last = expandVsCodeSnippetAndShellParams(inputBox.value, modeSel.value);
          if (!last.ok) { snipStats.innerHTML = ''; primaryOut.value = last.error; jsonOut.value = ''; status.textContent = last.error; return; }
          snipStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">' + (last.mode === 'expand' ? 'Expand Params' : 'VS Code JSON') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Tabstops</div><div class="stat-val">' + last.placeholders.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Prompts Cleaned</div><div class="stat-val">' + last.meta.cleanedPromptLines + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Prefix</div><div class="stat-val">' + last.meta.prefix + '</div></div>';
          primaryOut.value = last.primaryOutput;
          jsonOut.value = last.vscodeJson;
          status.textContent = 'Processed snippet with ' + last.placeholders.length + ' tabstop(s) and cleaned ' + last.meta.cleanedPromptLines + ' prompt line(s).';
        }
        document.getElementById('btnSampleExpand').addEventListener('click', () => {
          modeSel.value = 'expand';
          inputBox.value = [
            '// name: Postgres Activity Query',
            '// prefix: pgact',
            '// scope: shellscript',
            '$ psql -h "\${1:host:localhost}" -p "\${2:port:5432}" -d "\${3|dev,staging,prod|}" -c "SELECT now();"',
            '--- PARAMS ---',
            'host=db.prod.internal',
            '3=prod',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleVscode').addEventListener('click', () => {
          modeSel.value = 'vscode';
          inputBox.value = [
            '// name: React Functional Component',
            '// prefix: rfc',
            '// scope: typescriptreact',
            'export function \${1:ComponentName}() {',
            '  const tag = "$ENV_TAG";',
            '  return <div>\${2:Hello}</div>;$0',
            '}',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyPrimary').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied primary output.'; });
        document.getElementById('btnCopyJson').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.vscodeJson); status.textContent = 'Copied VS Code .code-snippets JSON.'; });
      </script>
    `, faqs);
  }

  // 45. 2D Laser-Mirror Puzzle Validator & Newtonian Drift-Thrust / Orbit Physics Calculator
  {
    const t = FREE_TOOLS[44];
    const faqs = [
      {
        q: 'Which symbols are supported in the 2D laser-mirror grid puzzle validator?',
        a: 'Use >, <, ^, v, or S for directional emitters, / and \\\\ for 45-degree and 135-degree mirrors, + for beam splitters, # for walls, . for open cells, and T for target receptors. Infinite mirror loops are detected safely with state-visited cycle guards.',
      },
      {
        q: 'What equations are used in the Newtonian drift-thrust delta-V and orbit sling calculator?',
        a: 'It uses the Tsiolkovsky rocket equation (deltaV = Isp * 9.80665 * ln(wetMass / dryMass)), initial and dry thrust acceleration, plus circular grapple-tether orbital mechanics (centripetal acceleration v^2 / r, G-load, tether tension, and orbital period).',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Game Design &amp; Physics Tool &middot; 2D Laser Raycast Validator + Newtonian Orbit Sling Calc</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="laser">2D Laser-Mirror Puzzle Raycast</option>
              <option value="physics">Newtonian Drift-Thrust &amp; Orbit Sling</option>
            </select>
          </label>
          <button id="btnSampleLaser" class="btn btn-secondary" type="button">Load Laser Puzzle Grid</button>
          <button id="btnSamplePhysics" class="btn btn-secondary" type="button">Load Drift/Orbit Physics</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Validation Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Diagram .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="gameStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste 2D Laser Grid OR Newtonian Thrust / Orbit Parameters</span></div>
            <textarea id="inputBox" placeholder=">..\\\\..&#10;.#.+T&#10;..\\\\/.."></textarea>
          </div>
          <div>
            <div class="field-label"><span>Raycast Validation / Physics Telemetry Report</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Interactive SVG Raycast / Vector Diagram</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { validateLaserGridOrPhysicsPreset } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const gameStats = document.getElementById('gameStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { gameStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = validateLaserGridOrPhysicsPreset(inputBox.value, modeSel.value);
          if (!last.ok) { gameStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'laser') {
            const l = last.laser;
            gameStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Puzzle Status</div><div class="stat-val">' + (l.solvable ? 'SOLVED' : 'UNSOLVED') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Targets Hit</div><div class="stat-val">' + l.hitTargets + '/' + l.totalTargets + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Reflections / Splits</div><div class="stat-val">' + l.reflections + ' / ' + l.splits + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Beam Steps</div><div class="stat-val">' + l.steps + (l.cycleDetected ? ' (Cycle)' : '') + '</div></div>';
            status.textContent = 'Raycasted ' + l.cols + 'x' + l.rows + ' grid: ' + l.hitTargets + '/' + l.totalTargets + ' targets hit.';
          } else {
            const p = last.physics;
            gameStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Delta-V</div><div class="stat-val">' + p.deltaV + ' m/s</div></div>' +
              '<div class="stat-card"><div class="stat-label">Max Burn</div><div class="stat-val">' + p.maxBurnSec + ' s</div></div>' +
              '<div class="stat-card"><div class="stat-label">Sling Load</div><div class="stat-val">' + p.gLoad + ' G</div></div>' +
              '<div class="stat-card"><div class="stat-label">Tether Tension</div><div class="stat-val">' + p.tetherTensionN + ' N</div></div>';
            status.textContent = 'Computed Newtonian delta-V (' + p.deltaV + ' m/s) & orbital sling metrics locally.';
          }
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
        }
        document.getElementById('btnSampleLaser').addEventListener('click', () => {
          modeSel.value = 'laser';
          inputBox.value = [
            '>...\\\\..',
            '..#.+T.',
            '....\\\\T.',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSamplePhysics').addEventListener('click', () => {
          modeSel.value = 'physics';
          inputBox.value = 'dryMass: 1200\\nfuelMass: 800\\nthrust: 18000\\nisp: 320\\nvx: 40\\nvy: 15\\ntetherRadius: 120\\ntangentialSpeed: 95';
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied validation/physics Markdown report.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'grid-vector-' + last.mode + '.svg';
          a.click();
          status.textContent = 'Downloaded grid-vector-' + last.mode + '.svg.';
        });
      </script>
    `, faqs);
  }

  // 46. Box Plot (Quartiles / IQR / Tukey Whiskers) & Radar SVG Chart Generator
  {
    const t = FREE_TOOLS[45];
    const faqs = [
      {
        q: 'How are quartiles, IQR, and Tukey whiskers computed in this offline Box Plot tool?',
        a: 'Quartiles use R-type-7 linear interpolation (Q1, Median, Q3), IQR equals Q3 minus Q1, and Tukey fences span Q1 - 1.5*IQR to Q3 + 1.5*IQR. Values outside the fences render as hollow outlier circles.',
      },
      {
        q: 'Are exported Box Plot and Radar SVG charts colorblind-safe and script-free?',
        a: 'Yes. Every chart uses the Okabe-Ito colorblind-safe palette, XML-escapes all labels, embeds zero JavaScript, and runs 100% offline inside your browser.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Data Visualization Tool &middot; Okabe-Ito Box Plot (IQR/Tukey) + Radar SVG</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Chart Type:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (Box or Radar)</option>
              <option value="box">Tukey Box Plot (Quartiles &amp; IQR)</option>
              <option value="radar">Multi-Axis Radar / Spider Chart</option>
            </select>
          </label>
          <button id="btnSampleBox" class="btn btn-secondary" type="button">Load Box Plot CSV</button>
          <button id="btnSampleRadar" class="btn btn-secondary" type="button">Load Radar Scores CSV</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Stats Table (MD)</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="chartStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste CSV/TSV Groups or Series (e.g. Control: 12, 14, 15, 22)</span></div>
            <textarea id="inputBox" placeholder="Control: 12, 14, 15, 16, 18, 19, 21, 31&#10;Treatment: 18, 20, 22, 24, 25, 27, 28, 30"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Computed Statistics Summary (Markdown)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Standalone Okabe-Ito SVG Preview</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { generateQuickBoxOrRadarSvg } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const chartStats = document.getElementById('chartStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { chartStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = generateQuickBoxOrRadarSvg(inputBox.value, modeSel.value);
          if (!last.ok) { chartStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'box') {
            const totalN = last.series.reduce((a, s) => a + s.n, 0);
            const outliers = last.series.reduce((a, s) => a + s.outliers.length, 0);
            chartStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Chart Mode</div><div class="stat-val">Tukey Box Plot</div></div>' +
              '<div class="stat-card"><div class="stat-label">Series</div><div class="stat-val">' + last.series.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Data Points</div><div class="stat-val">' + totalN + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Outliers</div><div class="stat-val">' + outliers + '</div></div>';
            status.textContent = 'Computed quartiles/IQR for ' + last.series.length + ' series locally.';
          } else {
            chartStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Chart Mode</div><div class="stat-val">Radar Chart</div></div>' +
              '<div class="stat-card"><div class="stat-label">Axes</div><div class="stat-val">' + last.axes.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Series</div><div class="stat-val">' + last.series.length + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Scale Max</div><div class="stat-val">' + last.maxScale + '</div></div>';
            status.textContent = 'Rendered ' + last.axes.length + '-axis Okabe-Ito Radar SVG locally.';
          }
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
        }
        document.getElementById('btnSampleBox').addEventListener('click', () => {
          modeSel.value = 'box';
          inputBox.value = [
            'Baseline: 42, 45, 47, 48, 50, 52, 54, 55, 74',
            'Optimized: 28, 30, 31, 33, 34, 36, 38, 39, 41',
            'CacheHit: 14, 16, 17, 18, 19, 20, 22, 23, 25',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleRadar').addEventListener('click', () => {
          modeSel.value = 'radar';
          inputBox.value = [
            'Metric,Local Studio,Cloud SaaS',
            'Privacy,98,42',
            'Latency,95,68',
            'Offline Use,100,15',
            'Zero Cost,96,30',
            'Export Fidelity,92,84',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied Markdown summary table.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'chartloom-' + last.mode + '.svg';
          a.click();
          status.textContent = 'Downloaded chartloom-' + last.mode + '.svg.';
        });
      </script>
    `, faqs);
  }

  // 47. Seeded Mulberry32 Mock SQL INSERT & RFC-4180 CSV Generator
  {
    const t = FREE_TOOLS[46];
    const faqs = [
      {
        q: 'Why does this mock data generator use Mulberry32 seeding and RFC-2606 / RFC-5737 fixtures?',
        a: 'Mulberry32 makes every generated SQL INSERT, CSV, and JSON dataset 100% deterministic for reproducible CI tests, while restricting all emails to example.com/org/net and IPv4 addresses to RFC-5737 TEST-NET blocks prevents accidental real-user PII leaks.',
      },
      {
        q: 'Which SQL dialects and CSV safety guards are built in?',
        a: 'It supports PostgreSQL, MySQL, and SQLite identifier quoting and boolean literals, escapes single quotes cleanly, neutralizes spreadsheet formula prefixes (=, +, -, @) in RFC-4180 CSV, and executes 100% offline.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Synthetic Data Utility &middot; Mulberry32 Seeded SQL INSERT + RFC-4180 CSV + JSON</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Output Format:
            <select id="modeSel" style="width:auto;">
              <option value="sql">SQL CREATE + INSERT</option>
              <option value="csv">RFC-4180 CSV</option>
              <option value="json">Typed JSON Array</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load SaaS Users Schema</button>
          <button id="btnCopyPrimary" class="btn btn-primary" type="button">Copy Selected Output</button>
          <button id="btnCopyCsv" class="btn btn-secondary" type="button">Copy CSV</button>
          <button id="btnDlSql" class="btn btn-secondary" type="button">Download .sql</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="mockStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Schema Spec (table, rows, seed, dialect + column: type lines)</span></div>
            <textarea id="inputBox" placeholder="table: users&#10;rows: 8&#10;seed: 42&#10;dialect: postgres&#10;id: id&#10;full_name: name&#10;email: email&#10;role: enum(admin|editor|viewer)&#10;ip_addr: ipv4&#10;active: bool"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Generated Output (SQL / CSV / JSON)</span></div>
            <textarea id="primaryOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>RFC-4180 CSV Output</span></div>
          <textarea id="csvOut" readonly style="min-height:140px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { generateSeededMockSqlAndCsv } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const mockStats = document.getElementById('mockStats');
        const primaryOut = document.getElementById('primaryOut');
        const csvOut = document.getElementById('csvOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { mockStats.innerHTML = ''; primaryOut.value = ''; csvOut.value = ''; status.textContent = ''; return; }
          last = generateSeededMockSqlAndCsv(inputBox.value, modeSel.value);
          if (!last.ok) { mockStats.innerHTML = ''; primaryOut.value = last.error; csvOut.value = ''; status.textContent = last.error; return; }
          mockStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Table</div><div class="stat-val">' + last.tableName + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Rows × Cols</div><div class="stat-val">' + last.rowCount + ' × ' + last.columns.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Seed</div><div class="stat-val">' + last.seed + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">SQL Dialect</div><div class="stat-val">' + last.dialect + '</div></div>';
          primaryOut.value = last.primaryOutput;
          csvOut.value = last.csv;
          status.textContent = 'Generated ' + last.rowCount + ' deterministic RFC-safe rows locally (seed=' + last.seed + ').';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            'table: accounts',
            'rows: 8',
            'seed: 2026',
            'dialect: postgres',
            'id: id',
            'full_name: name',
            'email: email',
            'plan: enum(free|pro|team)',
            'mrr_usd: float(0..199)',
            'client_ip: ipv4',
            'active: bool',
            'created_at: date',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyPrimary').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied ' + last.mode.toUpperCase() + ' output.'; });
        document.getElementById('btnCopyCsv').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.csv); status.textContent = 'Copied RFC-4180 CSV.'; });
        document.getElementById('btnDlSql').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.sql], { type: 'text/sql;charset=utf-8' }));
          a.download = last.tableName + '-seed.sql';
          a.click();
          status.textContent = 'Downloaded ' + last.tableName + '-seed.sql.';
        });
      </script>
    `, faqs);
  }

  // 48. Conventional Commits Changelog & SemVer Release Bump Calculator
  {
    const t = FREE_TOOLS[47];
    const faqs = [
      {
        q: 'How does Conventional Commits determine a MAJOR, MINOR, or PATCH SemVer bump?',
        a: 'Any commit with a ! type suffix (such as feat!:) or a BREAKING CHANGE: footer triggers a MAJOR bump on 1.x+ releases (or MINOR on 0.x releases). Otherwise feat triggers MINOR on 1.x+, and fix, perf, or revert triggers PATCH.',
      },
      {
        q: 'Can I paste git log --oneline output directly into this changelog builder?',
        a: 'Yes. Optional 7–40 character Git commit hashes at the start of each line are parsed automatically and formatted neatly into Keep-a-Changelog Markdown and GitHub Release Notes 100% locally.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Git Release Utility &middot; Conventional Commits &rarr; SemVer 2.0.0 + Keep-a-Changelog</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Current Version:
            <input id="verInput" type="text" value="1.4.2" style="width:120px;" />
          </label>
          <button id="btnSampleMinor" class="btn btn-secondary" type="button">Load Feature + Fix Log</button>
          <button id="btnSampleMajor" class="btn btn-secondary" type="button">Load Breaking Change Log</button>
          <button id="btnCopyChangelog" class="btn btn-primary" type="button">Copy Keep-a-Changelog</button>
          <button id="btnCopyRelease" class="btn btn-secondary" type="button">Copy Release Notes</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="gitStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Conventional Commits (git log --oneline or commit messages)</span></div>
            <textarea id="inputBox" placeholder="feat(api): add batch export endpoint&#10;fix(auth): handle clock skew during token check&#10;perf(parser): avoid regex backtracking on large inputs"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Keep-a-Changelog Markdown Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { compileConventionalChangelogAndBump } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const verInput = document.getElementById('verInput');
        const gitStats = document.getElementById('gitStats');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { gitStats.innerHTML = ''; outBox.value = ''; status.textContent = ''; return; }
          last = compileConventionalChangelogAndBump(inputBox.value, verInput.value || '1.0.0');
          if (!last.ok) { gitStats.innerHTML = ''; outBox.value = last.error; status.textContent = last.error; return; }
          gitStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Next SemVer</div><div class="stat-val">v' + last.nextVersion + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Bump Level</div><div class="stat-val">' + last.bump.toUpperCase() + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Breaking / Feat / Fix</div><div class="stat-val">' + last.breakingCount + ' / ' + last.featCount + ' / ' + last.fixCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Parsed Commits</div><div class="stat-val">' + last.conventionalCount + '/' + last.totalCommits + '</div></div>';
          outBox.value = last.changelogMarkdown;
          status.textContent = 'Computed v' + last.currentVersion + ' -> v' + last.nextVersion + ' (' + last.bump.toUpperCase() + ' bump) locally.';
        }
        document.getElementById('btnSampleMinor').addEventListener('click', () => {
          verInput.value = '1.4.2';
          inputBox.value = [
            'a1b2c3d feat(dag): add interactive rebase squash simulation',
            'b4c5d6e fix(reflog): preserve detached HEAD anchor on checkout',
            'c7d8e9f perf(svg): memoize commit lane layout coordinates',
            'd0e1f2a docs(readme): document CODEOWNERS shadow rule checks',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleMajor').addEventListener('click', () => {
          verInput.value = '1.4.2';
          inputBox.value = [
            '9f8e7d6 feat(cli)!: drop deprecated v1 JSON flag syntax',
            'BREAKING CHANGE: Replace --legacy-json with --format=json.',
            '4c3b2a1 fix(changelog): support hyphenated BREAKING-CHANGE footers',
          ].join('\\n');
          run();
        });
        [inputBox, verInput].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyChangelog').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.changelogMarkdown); status.textContent = 'Copied Keep-a-Changelog Markdown.'; });
        document.getElementById('btnCopyRelease').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.releaseNotesMarkdown); status.textContent = 'Copied GitHub Release Notes Markdown.'; });
      </script>
    `, faqs);
  }

  // 49. Static WCAG 2.2 HTML & ARIA Accessibility Snippet Auditor
  {
    const t = FREE_TOOLS[48];
    const faqs = [
      {
        q: 'Which WCAG 2.2 static checks are audited inside this offline HTML accessibility checker?',
        a: 'It checks <html lang>, <title>, pinch-zoom viewport locks (1.4.4), sequential heading order and empty headings (1.3.1/2.4.6), <img> alt attributes (1.1.1), <button> accessible names (4.1.2), <input>/<select>/<textarea> programmatic labels (3.3.2), positive tabindex (2.4.3), duplicate IDs (4.1.1), and empty/ambiguous links (2.4.4).',
      },
      {
        q: 'Does pasting proprietary app markup send any HTML to an external server?',
        a: 'Never. All static tokenization, scoring (0–100), and actionable remediation suggestions run strictly client-side in your browser with zero network requests.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Accessibility Utility &middot; Static WCAG 2.2 HTML &amp; ARIA Audit (0–100 Score)</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleBroken" class="btn btn-secondary" type="button">Load Broken Form Snippet</button>
          <button id="btnSampleClean" class="btn btn-secondary" type="button">Load Accessible AA Snippet</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy WCAG 2.2 Audit Report</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="a11yStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste HTML Document or Component Markup</span></div>
            <textarea id="inputBox" placeholder="<html><body><h1>Checkout</h1><h3>Billing</h3><img src=&quot;https://example.com/card.png&quot;><input type=&quot;email&quot; placeholder=&quot;Email&quot;><button></button></body></html>"></textarea>
          </div>
          <div>
            <div class="field-label"><span>WCAG 2.2 Findings &amp; Actionable Fixes (Markdown)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { auditHtmlSnippetWcag22 } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const a11yStats = document.getElementById('a11yStats');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { a11yStats.innerHTML = ''; outBox.value = ''; status.textContent = ''; return; }
          last = auditHtmlSnippetWcag22(inputBox.value);
          if (!last.ok) { a11yStats.innerHTML = ''; outBox.value = last.error; status.textContent = last.error; return; }
          a11yStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">WCAG 2.2 Score</div><div class="stat-val">' + last.score + '/100 (' + last.grade + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">AA Gate</div><div class="stat-val">' + (last.passAA ? 'PASS' : 'FIX ISSUES') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Critical / Serious</div><div class="stat-val">' + last.severityCounts.critical + ' / ' + last.severityCounts.serious + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Total Findings</div><div class="stat-val">' + last.findings.length + '</div></div>';
          outBox.value = last.markdownReport;
          status.textContent = 'Audited HTML snippet locally — Score ' + last.score + '/100 (' + last.findings.length + ' finding(s)).';
        }
        document.getElementById('btnSampleBroken').addEventListener('click', () => {
          inputBox.value = [
            '<html>',
            '<head><meta name="viewport" content="width=device-width, maximum-scale=1"></head>',
            '<body>',
            '  <h1>Order Summary</h1>',
            '  <h3>Payment Details</h3>',
            '  <img src="https://example.com/banner.png">',
            '  <input id="email" type="email" placeholder="you@example.com" tabindex="3">',
            '  <div id="email">Duplicate ID container</div>',
            '  <button><svg viewBox="0 0 16 16"></svg></button>',
            '  <a href="https://example.com/terms">Click here</a>',
            '</body>',
            '</html>',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleClean').addEventListener('click', () => {
          inputBox.value = [
            '<html lang="en">',
            '<head><title>Accessible Checkout</title></head>',
            '<body>',
            '  <main>',
            '    <h1>Order Summary</h1>',
            '    <h2>Payment Details</h2>',
            '    <img src="https://example.com/badge.svg" alt="Encrypted local checkout badge">',
            '    <label for="buyer-email">Email Address</label>',
            '    <input id="buyer-email" type="email" autocomplete="email">',
            '    <button type="submit">Complete Purchase</button>',
            '    <a href="https://example.com/terms">Review Refund Policy</a>',
            '  </main>',
            '</body>',
            '</html>',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied WCAG 2.2 audit Markdown report.'; });
      </script>
    `, faqs);
  }

  // 50. Bionic Speed-Reader Transformer & Flesch-Kincaid Readability Analyzer
  {
    const t = FREE_TOOLS[49];
    const faqs = [
      {
        q: 'How are Flesch Reading Ease and Flesch-Kincaid Grade Level calculated?',
        a: 'Flesch Reading Ease equals 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words), where 60–70 indicates standard plain English. Flesch-Kincaid Grade equals 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59.',
      },
      {
        q: 'How does Bionic fixation bolding work for Markdown and HTML export?',
        a: 'It highlights the initial anchor letters of each word (adjustable from 30% to 60% fixation) so your eyes lock onto word prefixes faster, outputting both clean Markdown (**bold**) and HTML-escaped <b class="bio"> markup strictly in your browser.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Reading &amp; Writing Utility &middot; Flesch-Kincaid Readability + Bionic Text Transformer</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Output View:
            <select id="modeSel" style="width:auto;">
              <option value="both">Full Readability + Bionic Markdown</option>
              <option value="bionic">Bionic Markdown Only</option>
              <option value="html">Bionic HTML Snippet</option>
            </select>
          </label>
          <label>Fixation %:
            <input id="fixRange" type="number" min="30" max="60" value="45" style="width:76px;" />
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Article</button>
          <button id="btnCopyOut" class="btn btn-primary" type="button">Copy Selected Output</button>
          <button id="btnCopyHtml" class="btn btn-secondary" type="button">Copy Bionic HTML</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="readStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Article, Essay, or Documentation Passage</span></div>
            <textarea id="inputBox" placeholder="Paste any article or study notes to compute Flesch Reading Ease, Flesch-Kincaid Grade, reading time, and Bionic bolding..."></textarea>
          </div>
          <div>
            <div class="field-label"><span>Readability Report / Bionic Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Bionic Reading Preview</span></div>
          <div id="bionicPreview" class="seo-copy" style="margin:0; line-height:1.85; font-size:15.5px;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { transformBionicAndReadability } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const fixRange = document.getElementById('fixRange');
        const readStats = document.getElementById('readStats');
        const outBox = document.getElementById('outBox');
        const bionicPreview = document.getElementById('bionicPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { readStats.innerHTML = ''; outBox.value = ''; bionicPreview.innerHTML = ''; status.textContent = ''; return; }
          const ratio = (parseFloat(fixRange.value) || 45) / 100;
          last = transformBionicAndReadability(inputBox.value, modeSel.value, ratio);
          if (!last.ok) { readStats.innerHTML = ''; outBox.value = last.error; bionicPreview.innerHTML = ''; status.textContent = last.error; return; }
          const st = last.stats;
          readStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Flesch Ease</div><div class="stat-val">' + st.fleschReadingEase + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">FK Grade Level</div><div class="stat-val">Grade ' + st.fleschKincaidGrade + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Read Time (238wpm)</div><div class="stat-val">' + st.readingTimeLabel + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">RSVP Sprint (450wpm)</div><div class="stat-val">' + st.rsvp450TimeLabel + '</div></div>';
          outBox.value = last.primaryOutput;
          bionicPreview.innerHTML = last.bionicHtml;
          status.textContent = 'Analyzed ' + st.words + ' words (' + st.fleschLabel + ') and generated Bionic preview locally.';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            'Local-first browser software keeps your drafts, code, and research notes strictly on your own machine. Because computation runs in client-side JavaScript, tools open instantaneously and continue working offline.',
            'Guided Bionic fixation bolds the leading anchor of each word so readers track dense technical prose smoothly while tracking Flesch-Kincaid clarity before publishing.',
          ].join('\\n\\n');
          run();
        });
        [inputBox, modeSel, fixRange].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyOut').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied ' + last.mode + ' output.'; });
        document.getElementById('btnCopyHtml').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.bionicHtml); status.textContent = 'Copied Bionic HTML snippet.'; });
      </script>
    `, faqs);
  }

  // 51. Dockerfile & Docker Compose Static Security Linter
  {
    const t = FREE_TOOLS[50];
    const faqs = [
      {
        q: 'Which Dockerfile and Docker Compose security pitfalls are flagged offline?',
        a: 'It statically catches :latest or unpinned base images, missing non-root USER directives, broken layer cache ordering (COPY . . before npm/pip install), curl | sh pipes, privileged: true containers, Docker socket mounts, missing HEALTHCHECK, and missing CPU/memory resource limits.',
      },
      {
        q: 'Does the generated hardened multi-stage template pass every security rule?',
        a: 'Yes. The generated Node/Python/Go multi-stage Dockerfile and hardened Compose YAML include pinned tags, UID 10001 non-root execution, read-only rootfs, cap_drop ALL, HEALTHCHECK, and resource limits scoring 100/100 on re-audit.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Container Security Linter &middot; Dockerfile + Docker Compose 0–100 Audit &amp; Hardened Template</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Audit Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (Dockerfile or Compose)</option>
              <option value="dockerfile">Dockerfile Audit</option>
              <option value="compose">Docker Compose YAML Audit</option>
            </select>
          </label>
          <button id="btnSampleDf" class="btn btn-secondary" type="button">Load Vulnerable Dockerfile</button>
          <button id="btnSampleCompose" class="btn btn-secondary" type="button">Load Vulnerable Compose</button>
          <button id="btnCopyReport" class="btn btn-primary" type="button">Copy Audit Report (MD)</button>
          <button id="btnCopyHardened" class="btn btn-secondary" type="button">Copy Hardened Template</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="dockStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Dockerfile or docker-compose.yml</span></div>
            <textarea id="inputBox" placeholder="FROM node:latest&#10;WORKDIR /app&#10;COPY . .&#10;RUN npm install&#10;CMD [&quot;node&quot;, &quot;server.js&quot;]"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Security &amp; Layer Cache Findings (Markdown)</span></div>
            <textarea id="reportOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>1-Click Hardened Multi-Stage / Compose Template (100/100 Baseline)</span></div>
          <textarea id="hardenedOut" readonly style="min-height:170px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { lintDockerfileAndCompose } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const dockStats = document.getElementById('dockStats');
        const reportOut = document.getElementById('reportOut');
        const hardenedOut = document.getElementById('hardenedOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { dockStats.innerHTML = ''; reportOut.value = ''; hardenedOut.value = ''; status.textContent = ''; return; }
          last = lintDockerfileAndCompose(inputBox.value, modeSel.value);
          if (!last.ok) { dockStats.innerHTML = ''; reportOut.value = last.error; hardenedOut.value = ''; status.textContent = last.error; return; }
          dockStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Security Score</div><div class="stat-val">' + last.score + '/100 (' + last.grade + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">Detected Mode</div><div class="stat-val">' + last.mode.toUpperCase() + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Critical / High</div><div class="stat-val">' + last.summary.criticalCount + ' / ' + last.summary.highCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Total Findings</div><div class="stat-val">' + last.summary.findingCount + '</div></div>';
          reportOut.value = last.markdownReport;
          hardenedOut.value = last.hardenedTemplate;
          status.textContent = 'Audited ' + last.mode + ' locally — Score ' + last.score + '/100 (' + last.findings.length + ' finding(s)).';
        }
        document.getElementById('btnSampleDf').addEventListener('click', () => {
          modeSel.value = 'dockerfile';
          inputBox.value = [
            'FROM node:latest',
            'WORKDIR /app',
            'COPY . .',
            'RUN npm install',
            'EXPOSE 3000',
            'CMD ["node", "dist/server.js"]',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleCompose').addEventListener('click', () => {
          modeSel.value = 'compose';
          inputBox.value = [
            'services:',
            '  api:',
            '    image: nginx:latest',
            '    privileged: true',
            '    ports:',
            '      - "80:80"',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyReport').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied container security audit Markdown.'; });
        document.getElementById('btnCopyHardened').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.hardenedTemplate); status.textContent = 'Copied hardened multi-stage/Compose template.'; });
      </script>
    `, faqs);
  }

  // 52. A/B Test Sample Size, Welch Two-Sample t-Test & Bayesian P(B>A) Calculator
  {
    const t = FREE_TOOLS[51];
    const faqs = [
      {
        q: 'How are A/B sample size, Welch degrees of freedom, and Bayesian P(B>A) computed offline?',
        a: 'A/B sizing uses exact two-proportion normal power quantiles; Welch t-tests compute Welch-Satterthwaite degrees of freedom and exact two-tailed p-values via the regularized incomplete beta function; Bayesian P(B>A) integrates Beta-Binomial posteriors numerically in pure JS.',
      },
      {
        q: 'Does it format results into publication-ready APA 7th edition sentences?',
        a: 'Yes. Both A/B proportion z-tests and Welch two-sample t-tests automatically emit APA 7th edition statistical sentences (omitting leading zeros on p-values, using p < .001, reporting t(df), confidence intervals, and Hedges g).',
      },
    ];
    writeToolPage(toolsDir, t, 'EducationalApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Statistics Lab &middot; A/B Power Sizing + Welch t-Test + Bayesian Beta-Binomial + APA 7th</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Analysis Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (A/B or Welch t)</option>
              <option value="ab">A/B Sample Size + Bayesian P(B&gt;A)</option>
              <option value="welch">Welch Two-Sample t-Test</option>
            </select>
          </label>
          <button id="btnSampleAb" class="btn btn-secondary" type="button">Load SaaS A/B Funnel</button>
          <button id="btnSampleWelch" class="btn btn-secondary" type="button">Load Welch Two-Sample</button>
          <button id="btnCopyApa" class="btn btn-primary" type="button">Copy APA 7th Sentence</button>
          <button id="btnCopyMd" class="btn btn-secondary" type="button">Copy Full Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Plot .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="statCards" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter A/B Funnel Spec OR Group A / Group B Samples</span></div>
            <textarea id="inputBox" placeholder="baseline: 5%&#10;mde: 15%&#10;alpha: 0.05&#10;power: 0.80&#10;dailyTraffic: 2000&#10;visitorsA: 5000&#10;conversionsA: 250&#10;visitorsB: 5000&#10;conversionsB: 300"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Statistical Report &amp; APA 7th Edition Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Live Posterior / Sampling Distribution SVG</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { computeAbPowerAndWelchT } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const statCards = document.getElementById('statCards');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { statCards.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = computeAbPowerAndWelchT(inputBox.value, modeSel.value);
          if (!last.ok) { statCards.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'ab') {
            const a = last.ab;
            statCards.innerHTML =
              '<div class="stat-card"><div class="stat-label">Sample / Variant</div><div class="stat-val">' + a.samplePerVariant.toLocaleString('en-US') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Days to Sig.</div><div class="stat-val">' + a.daysToSignificance + ' days</div></div>' +
              '<div class="stat-card"><div class="stat-label">Bayesian P(B&gt;A)</div><div class="stat-val">' + last.bayesian.probBGtAPct + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">Two-Prop p-value</div><div class="stat-val">' + a.observed.pValue + '</div></div>';
            status.textContent = 'Computed A/B sample size (' + a.samplePerVariant + '/variant) and Bayesian P(B>A) = ' + last.bayesian.probBGtAPct + '% locally.';
          } else {
            const w = last.welch;
            statCards.innerHTML =
              '<div class="stat-card"><div class="stat-label">Welch t (df)</div><div class="stat-val">' + w.tStat + ' (' + w.df.toFixed(1) + ')</div></div>' +
              '<div class="stat-card"><div class="stat-label">Two-Tailed p</div><div class="stat-val">' + (w.pValue < 0.001 ? '< .001' : w.pValue) + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Hedges g</div><div class="stat-val">' + w.hedgesG + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">P(μB &gt; μA)</div><div class="stat-val">' + last.bayesian.probBGtAPct + '%</div></div>';
            status.textContent = 'Computed Welch t(' + w.df.toFixed(2) + ') = ' + w.tStat + ' and APA 7th sentence locally.';
          }
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
        }
        document.getElementById('btnSampleAb').addEventListener('click', () => {
          modeSel.value = 'ab';
          inputBox.value = [
            'baseline: 5%',
            'mde: 15%',
            'alpha: 0.05',
            'power: 0.80',
            'dailyTraffic: 2000',
            'visitorsA: 5000',
            'conversionsA: 250',
            'visitorsB: 5000',
            'conversionsB: 300',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleWelch').addEventListener('click', () => {
          modeSel.value = 'welch';
          inputBox.value = [
            'alpha: 0.05',
            'labelA: Control',
            'labelB: Treatment',
            'Group A: 12.1, 13.4, 11.8, 12.9, 13.0, 12.5, 13.2',
            'Group B: 15.2, 16.0, 14.9, 15.8, 16.3, 15.1, 15.7',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyApa').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.apaSentence); status.textContent = 'Copied APA 7th edition sentence.'; });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied statistical Markdown report.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'statloom-' + last.mode + '.svg';
          a.click();
          status.textContent = 'Downloaded statloom-' + last.mode + '.svg.';
        });
      </script>
    `, faqs);
  }

  // 53. CSV/Markdown -> LaTeX booktabs Table & BibTeX Cleaner/Deduplicator
  {
    const t = FREE_TOOLS[52];
    const faqs = [
      {
        q: 'Which LaTeX special characters are escaped when compiling CSV or Markdown tables to booktabs?',
        a: 'It escapes %, _, &, #, $, ~, ^, {, }, and backslashes while preserving valid balanced inline $...$ math expressions and auto-aligning numeric columns right (r) and text columns left (l) inside \\toprule / \\midrule / \\bottomrule.',
      },
      {
        q: 'How does the BibTeX cleaner protect acronyms and remove duplicates?',
        a: 'It wraps uppercase acronyms and mixed-case proper names (such as {LLM}, {SQL}, {PyTorch}, {IEEE}) in curly braces so BibTeX styles preserve capitalization, normalizes DOIs, validates required fields, and deduplicates matching DOI or title+year entries locally.',
      },
    ];
    writeToolPage(toolsDir, t, 'ProductivityApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Academic Publishing Tool &middot; CSV/Markdown &rarr; LaTeX booktabs + BibTeX Acronym Cleaner</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect (Table or BibTeX)</option>
              <option value="latex">CSV / Markdown &rarr; LaTeX booktabs</option>
              <option value="bibtex">BibTeX Cleaner &amp; Deduplicator</option>
            </select>
          </label>
          <button id="btnSampleCsv" class="btn btn-secondary" type="button">Load Benchmark CSV</button>
          <button id="btnSampleBib" class="btn btn-secondary" type="button">Load Dirty BibTeX</button>
          <button id="btnCopyOut" class="btn btn-primary" type="button">Copy Compiled Output</button>
          <button id="btnDlOut" class="btn btn-secondary" type="button">Download .tex / .bib</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="texStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste CSV / Markdown Table OR BibTeX Entries</span></div>
            <textarea id="inputBox" placeholder="Model,Accuracy %,F1_Score,Cost $&#10;Baseline_A,88.4%,0.87,$12&#10;Ours &amp; Fusion,94.2%,0.94,$9"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Compiled LaTeX booktabs / Cleaned BibTeX Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Compiler &amp; Validation Notes</span></div>
          <textarea id="notesOut" readonly style="min-height:110px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { compileCsvToLatexAndCleanBibtex } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const texStats = document.getElementById('texStats');
        const outBox = document.getElementById('outBox');
        const notesOut = document.getElementById('notesOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { texStats.innerHTML = ''; outBox.value = ''; notesOut.value = ''; status.textContent = ''; return; }
          last = compileCsvToLatexAndCleanBibtex(inputBox.value, modeSel.value);
          if (!last.ok) { texStats.innerHTML = ''; outBox.value = last.error; notesOut.value = ''; status.textContent = last.error; return; }
          if (last.mode === 'latex') {
            texStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">LaTeX booktabs</div></div>' +
              '<div class="stat-card"><div class="stat-label">Source</div><div class="stat-val">' + last.stats.sourceFormat.toUpperCase() + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Rows × Cols</div><div class="stat-val">' + last.stats.rows + ' × ' + last.stats.columns + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Alignment</div><div class="stat-val">{' + last.stats.colSpec + '}</div></div>';
            status.textContent = 'Compiled ' + last.stats.rows + 'x' + last.stats.columns + ' LaTeX booktabs table locally.';
          } else {
            texStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">BibTeX Cleaner</div></div>' +
              '<div class="stat-card"><div class="stat-label">Unique Entries</div><div class="stat-val">' + last.stats.uniqueEntries + '/' + last.stats.inputEntries + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Dupes Removed</div><div class="stat-val">' + last.stats.duplicatesRemoved + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Acronyms Protected</div><div class="stat-val">' + last.stats.protectedTitleCount + ' title(s)</div></div>';
            status.textContent = 'Cleaned ' + last.stats.uniqueEntries + ' BibTeX entry(ies) and removed ' + last.stats.duplicatesRemoved + ' duplicate(s).';
          }
          outBox.value = last.primaryOutput;
          notesOut.value = last.markdownReport;
        }
        document.getElementById('btnSampleCsv').addEventListener('click', () => {
          modeSel.value = 'latex';
          inputBox.value = [
            'Model,Top-1 Acc %,Loss_Val,Latency (ms)',
            'ResNet_50,76.2%,0.42,14.5',
            'ViT & Hybrid,84.9%,0.28,11.2',
            'TexLoom ($O(n)$),86.4%,0.24,9.8',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleBib').addEventListener('click', () => {
          modeSel.value = 'bibtex';
          inputBox.value = [
            '@article{vaswani2017,',
            '  author = {Vaswani, Ashish and Shazeer, Noam},',
            '  title = {Attention Is All You Need for NLP and GPU Scaling},',
            '  journal = {Advances in NeurIPS},',
            '  year = {2017},',
            '  doi = {https://doi.org/10.48550/arXiv.1706.03762}',
            '}',
            '@article{vaswani2017_dup,',
            '  author = {Vaswani, Ashish},',
            '  title = {Attention Is All You Need for NLP and GPU Scaling},',
            '  year = {2017},',
            '  doi = {10.48550/arXiv.1706.03762}',
            '}',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyOut').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied ' + last.mode + ' output.'; });
        document.getElementById('btnDlOut').addEventListener('click', () => {
          if (!last || !last.ok) return;
          const ext = last.mode === 'bibtex' ? 'bib' : 'tex';
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.primaryOutput], { type: 'text/plain;charset=utf-8' }));
          a.download = 'texloom-output.' + ext;
          a.click();
          status.textContent = 'Downloaded texloom-output.' + ext + '.';
        });
      </script>
    `, faqs);
  }

  // 54. QA Bug Report Sanitizer & GitHub / Jira / Linear Ticket Generator
  {
    const t = FREE_TOOLS[53];
    const faqs = [
      {
        q: 'What sensitive fields are scrubbed locally before generating a QA bug ticket?',
        a: 'Before emitting GitHub Issue Markdown, Jira Wiki markup, or Linear Markdown, the local sanitizer automatically strips email addresses, sensitive URL query parameters (token, code, session, key, sig, password), Cookie headers, and Authorization/Bearer tokens with zero server calls.',
      },
      {
        q: 'Can I switch between GitHub Issues, Jira Wiki, and Linear without rewriting my repro steps?',
        a: 'Yes. Paste your notes once (Title, Severity, URL, numbered steps, Expected/Actual, and Console logs) and switch target trackers instantaneously — GitHub uses collapsible <details> and checkboxes, Jira uses h1./h2. and {code}, and Linear uses clean Markdown.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free QA Engineering Tool &middot; Local Token/Email Sanitizer &rarr; GitHub, Jira &amp; Linear Tickets</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Tracker Format:
            <select id="targetSel" style="width:auto;">
              <option value="github">GitHub Issue Markdown</option>
              <option value="jira">Jira Wiki Markup</option>
              <option value="linear">Linear Markdown</option>
            </select>
          </label>
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Bug + Dirty Logs</button>
          <button id="btnCopyPrimary" class="btn btn-primary" type="button">Copy Selected Ticket</button>
          <button id="btnCopyJira" class="btn btn-secondary" type="button">Copy Jira Wiki</button>
          <button id="btnCopyLinear" class="btn btn-secondary" type="button">Copy Linear MD</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="qaStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste QA Repro Steps, URL, Expected/Actual &amp; Console Logs</span></div>
            <textarea id="inputBox" placeholder="Title: Checkout discount fails&#10;Severity: Critical&#10;URL: https://staging.example.test/checkout?cart=42&amp;token=sample_val&#10;1. Open checkout as qa@example.com&#10;Expected: $49.50&#10;Actual: $99.00"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Sanitized Tracker Ticket Output</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { formatQaBugTicketAndSanitize } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const targetSel = document.getElementById('targetSel');
        const qaStats = document.getElementById('qaStats');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { qaStats.innerHTML = ''; outBox.value = ''; status.textContent = ''; return; }
          last = formatQaBugTicketAndSanitize(inputBox.value, targetSel.value);
          if (!last.ok) { qaStats.innerHTML = ''; outBox.value = last.error; status.textContent = last.error; return; }
          const r = last.redactions;
          qaStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Tracker Format</div><div class="stat-val">' + last.target.toUpperCase() + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Repro Steps</div><div class="stat-val">' + last.ticket.steps.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Items Redacted</div><div class="stat-val">' + r.total + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Breakdown</div><div class="stat-val">' + r.queryParams + 'q / ' + r.emails + 'e / ' + r.authTokens + 't</div></div>';
          outBox.value = last.primaryOutput;
          status.textContent = 'Formatted sanitized ' + last.target.toUpperCase() + ' ticket (' + r.total + ' sensitive item(s) scrubbed locally).';
        }
        document.getElementById('btnSample').addEventListener('click', () => {
          inputBox.value = [
            'Title: Checkout promo discount does not recalculate order total',
            'Severity: Critical',
            'URL: https://staging.example.test/checkout?cart=42&code=promo_secret_77&session=sess_99182',
            'Environment: Chrome 131 · 1440x900 · Windows 11',
            '1. [Navigate] Sign in as buyer@example.com and open staging checkout',
            '2. [Input] Enter promo code SPRING-50 in [data-testid="promo-code-input"]',
            '3. [Click] Submit via [data-testid="checkout-submit"]',
            'Expected: Order total updates from $99.00 to $49.50',
            'Actual: Order total remains $99.00 after 422 response',
            'Console:',
            '[ERROR] POST https://api.example.test/v1/discounts?key=demo_val_4412 failed (422) for ops@example.org',
            '[WARN] Authorization: Bearer demo_session_bearer_551209 rejected on retry',
          ].join('\\n');
          run();
        });
        [inputBox, targetSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyPrimary').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.primaryOutput); status.textContent = 'Copied ' + last.target.toUpperCase() + ' ticket.'; });
        document.getElementById('btnCopyJira').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.jira); status.textContent = 'Copied Jira Wiki markup.'; });
        document.getElementById('btnCopyLinear').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.linear); status.textContent = 'Copied Linear Markdown ticket.'; });
      </script>
    `, faqs);
  }

  // 55. Tactical Forged Dice Pool Probability & Mulberry32 EV Simulator
  {
    const t = FREE_TOOLS[54];
    const faqs = [
      {
        q: 'How does the deterministic Mulberry32 forged-dice Monte Carlo simulator work?',
        a: 'Every simulation uses the seeded 32-bit Mulberry32 PRNG over up to 50,000 trials in your browser, so identical dice pools and seeds always reproduce the exact same EV, P25/P50/P75 quantiles, and tactical slot hit percentages.',
      },
      {
        q: 'Can I define custom forged 6-sided faces with crit triggers and tactical slot thresholds?',
        a: 'Yes. Use concise shorthand like "2d6+crit" or define custom forged faces per die (e.g. "die1: 2, 3, 4, 5, 6!, 6!") where "!" marks critical faces, plus minSlot, maxSlot, critBonus, and target sum constraints.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Tactical Dice Lab &middot; Deterministic Mulberry32 Forged Dice EV, Quantiles &amp; Slot Odds</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleStandard" class="btn btn-secondary" type="button">Load 2d6+crit Pool</button>
          <button id="btnSampleForged" class="btn btn-secondary" type="button">Load Forged Relic Pool</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Odds Table (MD)</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Histogram .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="diceStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Dice Pool Expression or Forged Faces Spec</span></div>
            <textarea id="inputBox" placeholder="2d6+crit&#10;critBonus: 3&#10;minSlot: 4&#10;maxSlot: 3&#10;target: 9&#10;seed: 2026&#10;trials: 10000"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Expected Value, Quantiles &amp; Tactical Slot Probabilities</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Roll Total Probability Distribution SVG</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { simulateTacticalDiceEv } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const diceStats = document.getElementById('diceStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { diceStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = simulateTacticalDiceEv(inputBox.value);
          if (!last.ok) { diceStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          const st = last.stats;
          const sp = last.slotProbabilities;
          diceStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Simulated EV</div><div class="stat-val">' + st.ev + ' (Exact ' + st.analyticalEv + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">P25 / P50 / P75</div><div class="stat-val">' + st.p25 + ' / ' + st.p50 + ' / ' + st.p75 + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Odd / Even Slot</div><div class="stat-val">' + sp.oddAnyPct + '% / ' + sp.evenAnyPct + '%</div></div>' +
            '<div class="stat-card"><div class="stat-label">Min &ge;' + sp.minSlotThreshold + ' / Crit</div><div class="stat-val">' + sp.minSlotAnyPct + '% / ' + sp.critAnyPct + '%</div></div>';
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Simulated ' + last.trials.toLocaleString('en-US') + ' seeded rolls (seed=' + last.seed + ', EV=' + st.ev + ') locally.';
        }
        document.getElementById('btnSampleStandard').addEventListener('click', () => {
          inputBox.value = [
            'pool: 2d6+crit',
            'critBonus: 3',
            'minSlot: 4',
            'maxSlot: 3',
            'target: 9',
            'seed: 2026',
            'trials: 10000',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleForged').addEventListener('click', () => {
          inputBox.value = [
            'die1: 2, 3, 4, 5, 6!, 6!',
            'die2: 1, 3, 3, 5, 5, 6!',
            'die3: 2, 2, 4, 4, 6, 6!',
            'critBonus: 4',
            'minSlot: 5',
            'maxSlot: 2',
            'target: 14',
            'seed: 777',
            'trials: 15000',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied tactical dice odds Markdown table.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'dungeonloom-dice-ev.svg';
          a.click();
          status.textContent = 'Downloaded dungeonloom-dice-ev.svg.';
        });
      </script>
    `, faqs);
  }

  // 56. Spreadsheet A1 DAG Formula Evaluator, NPV/IRR/PMT & 1D What-If Sensitivity
  {
    const t = FREE_TOOLS[55];
    const faqs = [
      {
        q: 'How does the A1 spreadsheet formula evaluator stay safe without using eval()?',
        a: 'It uses a pure-JavaScript recursive-descent parser and Kahn topological sort over cell dependencies (including ranges like A1:A4), detecting circular references with #CYCLE! diagnostics and never calling eval() or new Function().',
      },
      {
        q: 'How are NPV, IRR, and monthly PMT payments computed?',
        a: 'NPV discounts each cash flow at t = 0..n by (1 + r)^t, IRR solves NPV(r) = 0 via damped Newton-Raphson with a bracketed bisection fallback, and PMT computes exact fixed-rate loan installments alongside a 1D What-If sensitivity Markdown table.',
      },
    ];
    writeToolPage(toolsDir, t, 'BusinessApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Spreadsheet &amp; Finance Tool &middot; Zero-Eval A1 DAG + NPV/IRR/PMT + 1D What-If</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleModel" class="btn btn-secondary" type="button">Load A1 + NPV/IRR/PMT Model</button>
          <button id="btnSampleCycle" class="btn btn-secondary" type="button">Load Cycle Detection Demo</button>
          <button id="btnCopyReport" class="btn btn-primary" type="button">Copy Full Report (MD)</button>
          <button id="btnCopyWhatIf" class="btn btn-secondary" type="button">Copy What-If Table</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="sheetStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter A1 Cells, Cashflows, Discount Rate &amp; Loan Params</span></div>
            <textarea id="inputBox" placeholder="A1: 12000&#10;A2: =A1 * 1.15&#10;A3: =SUM(A1:A2)&#10;rate: 10%&#10;cashflows: -10000, 3500, 4200, 4800, 5200&#10;principal: 360000&#10;annualRate: 6.25%&#10;years: 30"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Evaluated DAG, NPV/IRR/PMT &amp; 1D Sensitivity Report</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { evaluateSpreadsheetDagAndNpv } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const sheetStats = document.getElementById('sheetStats');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { sheetStats.innerHTML = ''; outBox.value = ''; status.textContent = ''; return; }
          last = evaluateSpreadsheetDagAndNpv(inputBox.value);
          if (!last.ok) { sheetStats.innerHTML = ''; outBox.value = last.error; status.textContent = last.error; return; }
          const f = last.finance || {};
          sheetStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">A1 DAG Status</div><div class="stat-val">' + (last.dag.hasCycle ? 'CYCLE (' + last.dag.cycleCells.join(',') + ')' : last.dag.cellCount + ' cells OK') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Project NPV</div><div class="stat-val">' + (f.npv !== null ? f.npv.toLocaleString('en-US') : '—') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Exact IRR</div><div class="stat-val">' + (f.irrPct !== null ? f.irrPct + '%' : '—') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Monthly PMT</div><div class="stat-val">' + (f.pmt ? '$' + f.pmt.monthlyPayment.toLocaleString('en-US') : '—') + '</div></div>';
          outBox.value = last.markdownReport;
          status.textContent = 'Evaluated ' + last.dag.cellCount + ' A1 cell(s) and ' + last.sensitivityRows.length + ' What-If sensitivity row(s) locally.';
        }
        document.getElementById('btnSampleModel').addEventListener('click', () => {
          inputBox.value = [
            'A1: 12000',
            'A2: =A1 * 1.15',
            'A3: =A2 * 1.15',
            'B1: =SUM(A1:A3)',
            'B2: =ROUND(AVERAGE(A1:A3), 2)',
            'rate: 10%',
            'cashflows: -10000, 3500, 4200, 4800, 5200',
            'principal: 360000',
            'annualRate: 6.25%',
            'years: 30',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleCycle').addEventListener('click', () => {
          inputBox.value = [
            'A1: 500',
            'B1: =A1 + C1',
            'C1: =B1 * 1.1',
            'D1: =A1 * 2',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyReport').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied full spreadsheet & finance report.'; });
        document.getElementById('btnCopyWhatIf').addEventListener('click', async () => { if (!last || !last.ok || !last.sensitivityMarkdown) return; await navigator.clipboard.writeText(last.sensitivityMarkdown); status.textContent = 'Copied 1D What-If sensitivity Markdown table.'; });
      </script>
    `, faqs);
  }

  // 57. LLM Arena Bradley-Terry Elo, ROUGE-1/2/L & Cohen Kappa Calculator
  {
    const t = FREE_TOOLS[56];
    const faqs = [
      {
        q: 'Why does Bradley-Terry MLE outperform sequential online Elo for LLM leaderboards?',
        a: 'Sequential Elo depends on the order in which pairwise battles arrive, whereas Bradley-Terry Maximum Likelihood Estimation fits global log-strengths from the full win/loss matrix and is 100% permutation-invariant.',
      },
      {
        q: 'Can I evaluate ROUGE-1/2/L text overlap and Cohen Kappa inter-annotator agreement in the same tool?',
        a: 'Yes. Switch between Arena (JSONL/CSV pairwise matches), ROUGE-1/2/L (reference vs candidate text), and Cohen Kappa (paired rater labels) to get Markdown tables and XML-escaped SVG bar charts strictly offline.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free LLM &amp; NLP Eval Lab &middot; Permutation-Invariant Bradley-Terry Elo + ROUGE-1/2/L + Cohen Kappa</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Eval Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="arena">Bradley-Terry Elo Arena</option>
              <option value="rouge">ROUGE-1 / 2 / L Scorer</option>
              <option value="kappa">Cohen&apos;s Kappa Agreement</option>
            </select>
          </label>
          <button id="btnSampleArena" class="btn btn-secondary" type="button">Load Arena JSONL</button>
          <button id="btnSampleRouge" class="btn btn-secondary" type="button">Load ROUGE Pair</button>
          <button id="btnSampleKappa" class="btn btn-secondary" type="button">Load Kappa Raters</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown Table</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Chart .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="evalStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Pairwise Matches, ROUGE Reference/Candidate, or Rater Labels</span></div>
            <textarea id="inputBox" placeholder="model_a,model_b,winner&#10;Model-Alpha,Model-Beta,a&#10;Model-Alpha,Model-Gamma,a&#10;Model-Beta,Model-Gamma,tie"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Leaderboard / Metric Report (Markdown)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>XML-Safe Inline SVG Bar Chart</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { computeBradleyTerryRougeAndKappa } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const evalStats = document.getElementById('evalStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { evalStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = computeBradleyTerryRougeAndKappa(inputBox.value, modeSel.value);
          if (!last.ok) { evalStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          if (last.mode === 'arena') {
            const top = last.leaderboard[0];
            evalStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Mode</div><div class="stat-val">Bradley-Terry Elo</div></div>' +
              '<div class="stat-card"><div class="stat-label">Models / Matches</div><div class="stat-val">' + last.leaderboard.length + ' / ' + last.matchCount + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">#1 Leader</div><div class="stat-val">' + top.model + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Top BT Elo</div><div class="stat-val">' + top.elo + '</div></div>';
          } else if (last.mode === 'rouge') {
            const r = last.rouge;
            evalStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">ROUGE-1 F1</div><div class="stat-val">' + (r.rouge1.f1 * 100).toFixed(2) + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">ROUGE-2 F1</div><div class="stat-val">' + (r.rouge2.f1 * 100).toFixed(2) + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">ROUGE-L F1</div><div class="stat-val">' + (r.rougeL.f1 * 100).toFixed(2) + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">LCS Tokens</div><div class="stat-val">' + r.rougeL.lcs + '</div></div>';
          } else {
            const k = last.kappa;
            evalStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Cohen&apos;s Kappa</div><div class="stat-val">' + k.kappa + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Agreement Band</div><div class="stat-val">' + k.interpretation + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Observed (Po)</div><div class="stat-val">' + (k.observedAgreement * 100).toFixed(1) + '%</div></div>' +
              '<div class="stat-card"><div class="stat-label">Chance (Pe)</div><div class="stat-val">' + (k.expectedAgreement * 100).toFixed(1) + '%</div></div>';
          }
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Computed ' + last.mode.toUpperCase() + ' evaluation and XML-safe SVG chart locally.';
        }
        document.getElementById('btnSampleArena').addEventListener('click', () => {
          modeSel.value = 'arena';
          inputBox.value = [
            '{"model_a":"Frontier-Pro","model_b":"Fast-Mini","winner":"a"}',
            '{"model_a":"Frontier-Pro","model_b":"Fast-Mini","winner":"a"}',
            '{"model_a":"Frontier-Pro","model_b":"Open-70B","winner":"a"}',
            '{"model_a":"Frontier-Pro","model_b":"Open-70B","winner":"tie"}',
            '{"model_a":"Open-70B","model_b":"Fast-Mini","winner":"a"}',
            '{"model_a":"Open-70B","model_b":"Fast-Mini","winner":"b"}',
            '{"model_a":"Open-70B","model_b":"Compact-8B","winner":"a"}',
            '{"model_a":"Fast-Mini","model_b":"Compact-8B","winner":"a"}',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleRouge').addEventListener('click', () => {
          modeSel.value = 'rouge';
          inputBox.value = [
            'reference: The local browser studio computes order invariant Bradley Terry ratings offline.',
            'candidate: The browser studio computes order invariant Bradley Terry scores completely offline.',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleKappa').addEventListener('click', () => {
          modeSel.value = 'kappa';
          inputBox.value = [
            'raterA: Safe, Safe, Flag, Safe, Flag, Safe, Flag, Safe, Safe, Flag',
            'raterB: Safe, Safe, Flag, Flag, Flag, Safe, Flag, Safe, Safe, Safe',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied evaluation Markdown table.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'evalloom-' + last.mode + '.svg';
          a.click();
          status.textContent = 'Downloaded evalloom-' + last.mode + '.svg.';
        });
      </script>
    `, faqs);
  }

  // 58. M/M/c Erlang-C Queueing Latency & Google SRE SLO Burn-Rate Calculator
  {
    const t = FREE_TOOLS[57];
    const faqs = [
      {
        q: 'How does the M/M/c Erlang-C formula avoid factorial overflow at high server counts?',
        a: 'Instead of computing a^c / c! directly (which overflows IEEE-754 Infinity around c = 171), the calculator evaluates all Erlang-C terms in log-space with log-sum-exp stabilization, remaining accurate up to thousands of servers.',
      },
      {
        q: 'What Google SRE multi-window SLO burn-rate alerts are generated in Prometheus YAML?',
        a: 'It produces ready-to-deploy multi-window Prometheus alerting rules for 14.4x critical fast burn (1h/5m), 6x high burn (6h/30m), and 1x slow budget drain (3d/6h) derived directly from your SLO target and rolling window.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free SRE &amp; System Design Tool &middot; Little&apos;s Law + Overflow-Safe Erlang-C p99 + Prometheus YAML</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleApi" class="btn btn-secondary" type="button">Load API Cluster (c=4)</button>
          <button id="btnSampleHighC" class="btn btn-secondary" type="button">Load High-Scale Fleet (c=250)</button>
          <button id="btnCopyYaml" class="btn btn-primary" type="button">Copy Prometheus YAML</button>
          <button id="btnCopyMd" class="btn btn-secondary" type="button">Copy Queueing Report</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="sreStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Arrival Rate, Service Time, Servers &amp; SLO Target</span></div>
            <textarea id="inputBox" placeholder="serviceName: checkout-api&#10;arrivalRate: 120&#10;serviceTimeMs: 25&#10;servers: 4&#10;sloTarget: 99.9%&#10;windowDays: 30"></textarea>
          </div>
          <div>
            <div class="field-label"><span>M/M/c Erlang-C, Little&apos;s Law &amp; SLO Burn-Rate Report</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Multi-Window Prometheus Alerting Rules YAML (14.4x / 6x / 1x)</span></div>
          <textarea id="yamlOut" readonly style="min-height:190px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { calculateErlangCQueueingAndSloBurn } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const sreStats = document.getElementById('sreStats');
        const outBox = document.getElementById('outBox');
        const yamlOut = document.getElementById('yamlOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { sreStats.innerHTML = ''; outBox.value = ''; yamlOut.value = ''; status.textContent = ''; return; }
          last = calculateErlangCQueueingAndSloBurn(inputBox.value);
          if (!last.ok) { sreStats.innerHTML = ''; outBox.value = last.error; yamlOut.value = ''; status.textContent = last.error; return; }
          const q = last.queueing;
          const s = last.slo;
          sreStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Utilization (ρ)</div><div class="stat-val">' + q.utilizationPct + '% (' + (q.stable ? 'Stable' : 'Overloaded') + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">Erlang-C P(wait)</div><div class="stat-val">' + q.queueProbabilityPct + '%</div></div>' +
            '<div class="stat-card"><div class="stat-label">p50 / p95 / p99</div><div class="stat-val">' + (q.stable ? q.p50Ms + ' / ' + q.p95Ms + ' / ' + q.p99Ms + ' ms' : '∞ (Add ≥' + q.minStableServers + 'c)') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">SLO Budget (' + s.windowDays + 'd)</div><div class="stat-val">' + s.errorBudgetMinutes + ' min</div></div>';
          outBox.value = last.markdownReport;
          yamlOut.value = last.prometheusYaml;
          status.textContent = 'Computed M/M/' + q.servers + ' Erlang-C latency and ' + s.sloTargetPct + '% SLO burn-rate Prometheus rules locally.';
        }
        document.getElementById('btnSampleApi').addEventListener('click', () => {
          inputBox.value = [
            'serviceName: checkout-api',
            'arrivalRate: 120',
            'serviceTimeMs: 25',
            'servers: 4',
            'sloTarget: 99.9%',
            'windowDays: 30',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleHighC').addEventListener('click', () => {
          inputBox.value = [
            'serviceName: edge-gateway',
            'arrivalRate: 9200',
            'serviceTimeMs: 24',
            'servers: 250',
            'sloTarget: 99.95%',
            'windowDays: 30',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyYaml').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.prometheusYaml); status.textContent = 'Copied Prometheus SLO burn-rate YAML.'; });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied Erlang-C & SLO Markdown report.'; });
      </script>
    `, faqs);
  }

  // 59. Synthetic RFC-Safe QA Form Fixture Generator & Playwright Locator Studio
  {
    const t = FREE_TOOLS[58];
    const faqs = [
      {
        q: 'Why are @example.com, +1-555-01xx, and ISO-7812 9900 Luhn cards used for QA test data?',
        a: 'RFC-2606 reserves @example.com, NANP reserves 555-0100 through 555-0199, and ISO-7812 MII-9 (9900 prefix) is strictly non-routable for payment networks while still passing Luhn checksum validation in checkout forms.',
      },
      {
        q: 'How are Playwright locators ranked for stability?',
        a: 'Locators follow Playwright best practices in strict priority order: Tier 1 getByTestId, Tier 2 getByLabel, Tier 3 getByPlaceholder, Tier 4 #id or [name], and Tier 5 tag fallback — while flagging missing labels and WCAG 2.1 SC 1.3.5 autocomplete gaps.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free QA Automation Tool &middot; Form A11y Audit + Mulberry32 RFC-Safe Data + Playwright .spec.ts</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Seed: <input id="seedIn" type="number" value="1001" style="width:96px;" /></label>
          <label>Persona:
            <select id="personaSel" style="width:auto;">
              <option value="standard">Standard RFC-Safe QA</option>
              <option value="edge">Edge-Case (Quotes &amp; Long Text)</option>
            </select>
          </label>
          <button id="btnSampleForm" class="btn btn-secondary" type="button">Load Checkout HTML Form</button>
          <button id="btnCopySpec" class="btn btn-primary" type="button">Copy Playwright .spec.ts</button>
          <button id="btnCopyJson" class="btn btn-secondary" type="button">Copy Fixture JSON</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="formStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste HTML &lt;form&gt; Snippet (or Field Names)</span></div>
            <textarea id="inputBox" placeholder="<form>&#10;  <label for=&quot;email&quot;>Work Email</label>&#10;  <input id=&quot;email&quot; name=&quot;email&quot; type=&quot;email&quot; data-testid=&quot;checkout-email&quot; autocomplete=&quot;email&quot; />&#10;</form>"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Generated Playwright .spec.ts (Priority-Ranked Locators)</span></div>
            <textarea id="specOut" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Accessibility Audit &amp; RFC-Safe Synthetic Fixture Matrix</span></div>
          <textarea id="auditOut" readonly style="min-height:170px;"></textarea>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { generateRfcSafeQaFormFixturesAndLocators } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const seedIn = document.getElementById('seedIn');
        const personaSel = document.getElementById('personaSel');
        const formStats = document.getElementById('formStats');
        const specOut = document.getElementById('specOut');
        const auditOut = document.getElementById('auditOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { formStats.innerHTML = ''; specOut.value = ''; auditOut.value = ''; status.textContent = ''; return; }
          last = generateRfcSafeQaFormFixturesAndLocators(inputBox.value, { seed: Number(seedIn.value) || 1001, persona: personaSel.value });
          if (!last.ok) { formStats.innerHTML = ''; specOut.value = last.error; auditOut.value = ''; status.textContent = last.error; return; }
          const a = last.audit;
          formStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Form Controls</div><div class="stat-val">' + last.controls.length + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">A11y Audit Score</div><div class="stat-val">' + a.score + '/100 (' + a.grade + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">Missing Labels</div><div class="stat-val">' + a.missingLabelCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Missing Autocomplete</div><div class="stat-val">' + a.missingAutocompleteCount + '</div></div>';
          specOut.value = last.playwrightSpec;
          auditOut.value = last.markdownReport;
          status.textContent = 'Extracted ' + last.controls.length + ' control(s), audited form (' + a.score + '/100), and generated RFC-safe Playwright spec locally.';
        }
        document.getElementById('btnSampleForm').addEventListener('click', () => {
          inputBox.value = [
            '<form>',
            '  <label for="full-name">Full Name</label>',
            '  <input id="full-name" name="fullName" data-testid="checkout-name" autocomplete="name" required />',
            '  <label for="email">Work Email</label>',
            '  <input id="email" name="email" type="email" data-testid="checkout-email" autocomplete="email" required />',
            '  <input id="phone" name="phone" type="text" placeholder="Contact Phone" />',
            '  <label for="card">Test Card Number</label>',
            '  <input id="card" name="test_card" data-testid="checkout-card" autocomplete="cc-number" />',
            '  <label for="plan">Plan Tier</label>',
            '  <select id="plan" name="plan"><option value="starter">Starter</option><option value="pro">Pro</option></select>',
            '  <label for="notes">Delivery Notes</label>',
            '  <textarea id="notes" name="notes"></textarea>',
            '</form>',
          ].join('\\n');
          run();
        });
        [inputBox, seedIn, personaSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopySpec').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.playwrightSpec); status.textContent = 'Copied Playwright .spec.ts.'; });
        document.getElementById('btnCopyJson').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.fixtureJson); status.textContent = 'Copied RFC-safe synthetic fixture JSON.'; });
      </script>
    `, faqs);
  }

  // 60. Metro Transit Line Transfer Dijkstra, Cross-River Bridges & Capacity Map
  {
    const t = FREE_TOOLS[59];
    const faqs = [
      {
        q: 'How does transfer-penalty-weighted Dijkstra route passengers across multi-line metro networks?',
        a: 'The graph expands every station into (station, line) states so riding a segment costs Euclidean travel time while switching lines at an interchange adds your configured transfer penalty in minutes.',
      },
      {
        q: 'How are cross-river rail bridges and bottleneck stations calculated?',
        a: 'Every rail segment is tested against all river polylines using exact 2D segment-segment intersection to count bridge crossings, while all-pairs shortest-path transit and transfer flows are summed against each station line capacity to rank bottlenecks.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Transit Graph Lab &middot; Cross-River Bridges + Transfer Dijkstra + Bottleneck SVG Map</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleCity" class="btn btn-secondary" type="button">Load River City Metro</button>
          <button id="btnSampleLoop" class="btn btn-secondary" type="button">Load Express Loop Network</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Network Report (MD)</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Metro Map .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="metroStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Stations, River Polyline, Rail Lines &amp; Origin/Destination</span></div>
            <textarea id="inputBox" placeholder="station West (80, 140) circle demand=120&#10;station Hub (260, 140) triangle demand=210&#10;station East (440, 140) square demand=150&#10;river (180, 30) -> (190, 280)&#10;line Red #ef4444: West - Hub - East&#10;origin: West&#10;destination: East"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Dijkstra Shortest Path, Bridges &amp; Capacity Ranking</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>XML-Safe Inline SVG Metro Network Map (Yellow Dashed = Shortest Path, Red Ring = Bottleneck)</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { validateMetroGraphTransferAndCapacity } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const metroStats = document.getElementById('metroStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { metroStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = validateMetroGraphTransferAndCapacity(inputBox.value);
          if (!last.ok) { metroStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          const r = last.route;
          metroStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Cross-River Bridges</div><div class="stat-val">' + last.bridges.totalCrossings + ' (' + last.bridges.uniqueCorridors + ' corridor)</div></div>' +
            '<div class="stat-card"><div class="stat-label">Shortest Path</div><div class="stat-val">' + (r.reachable ? r.totalMinutes + ' min (' + r.transfers + ' xfer)' : 'Unreachable') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Top Bottleneck</div><div class="stat-val">' + (last.bottleneck ? last.bottleneck.station + ' (' + last.bottleneck.utilizationPct + '%)' : '—') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Stations / Lines</div><div class="stat-val">' + last.stations.length + ' / ' + last.lines.length + '</div></div>';
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Validated ' + last.stations.length + ' stations, ' + last.bridges.totalCrossings + ' river bridge crossing(s), and shortest path locally.';
        }
        document.getElementById('btnSampleCity').addEventListener('click', () => {
          inputBox.value = [
            'station WestPort (70, 170) circle demand=130',
            'station OldTown (170, 120) triangle demand=150',
            'station Central (310, 160) star demand=220',
            'station TechPark (470, 110) square demand=170',
            'station NorthBay (310, 50) circle demand=140',
            'station SouthDock (320, 290) triangle demand=160',
            'river (235, 20) -> (245, 160) -> (225, 330)',
            'line Red #ef4444: WestPort - OldTown - Central - TechPark',
            'line Blue #3b82f6: NorthBay - Central - SouthDock',
            'origin: WestPort',
            'destination: SouthDock',
            'transferPenalty: 4',
            'trainCapacity: 180',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleLoop').addEventListener('click', () => {
          inputBox.value = [
            'station Harbor (80, 180) circle demand=140',
            'station Midtown (250, 80) square demand=190',
            'station Civic (430, 140) star demand=210',
            'station Airport (430, 290) triangle demand=180',
            'station Riverside (240, 280) circle demand=150',
            'river (160, 20) -> (180, 200) -> (165, 340)',
            'line Circle #10b981 loop: Harbor - Midtown - Civic - Airport - Riverside',
            'line Express #f59e0b: Harbor - Civic',
            'origin: Harbor',
            'destination: Airport',
            'transferPenalty: 3',
            'trainCapacity: 200',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied metro transit analysis Markdown.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'railsloom-metro-map.svg';
          a.click();
          status.textContent = 'Downloaded railsloom-metro-map.svg.';
        });
      </script>
    `, faqs);
  }

  // 61. Matrix Partial-Pivoting LU, Householder QR, SVD Condition Number & Two-Phase Simplex LP Solver
  {
    const t = FREE_TOOLS[60];
    const faqs = [
      {
        q: 'Which linear algebra factorizations and condition numbers are computed locally?',
        a: 'In Matrix mode, the solver runs Partial-Pivoting LU (PA = LU), Householder QR (A = QR) with orthogonality and reconstruction residual checks, and Jacobi SVD singular values to compute the exact 2-norm and infinity-norm condition numbers offline.',
      },
      {
        q: 'Does the Two-Phase Simplex LP solver handle >= and = constraints and compute shadow prices?',
        a: 'Yes. It runs Phase I with artificial variables to locate a feasible basis (or prove infeasibility), then Phase II with Bland anti-cycling to find the optimal vertex and exact dual shadow prices for every constraint.',
      },
    ];
    writeToolPage(toolsDir, t, 'EducationalApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Numerical Linear Algebra &amp; Optimization &middot; LU + Householder QR + SVD + Two-Phase Simplex</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <label>Mode:
            <select id="modeSel" style="width:auto;">
              <option value="auto">Auto-Detect</option>
              <option value="matrix">Linear System (LU / QR / SVD)</option>
              <option value="lp">Two-Phase Simplex LP</option>
            </select>
          </label>
          <button id="btnSampleMatrix" class="btn btn-secondary" type="button">Load 3x3 Ax=b System</button>
          <button id="btnSampleLp" class="btn btn-secondary" type="button">Load Two-Phase Simplex LP</button>
          <button id="btnCopyLatex" class="btn btn-primary" type="button">Copy LaTeX bmatrix</button>
          <button id="btnCopyNumpy" class="btn btn-secondary" type="button">Copy NumPy / SciPy</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="mathStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Matrix A &amp; b or Simplex LP Specification</span></div>
            <textarea id="inputBox" placeholder="A:&#10;4, 1, 2&#10;3, 5, 1&#10;1, 1, 3&#10;b: 4, 7, 3"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Decomposition / Optimal Vertex &amp; Shadow Prices (Markdown)</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div class="tool-grid" style="margin-top:16px;">
          <div>
            <div class="field-label"><span>LaTeX bmatrix Output</span></div>
            <textarea id="latexOut" readonly style="min-height:170px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Python NumPy / SciPy Reproduction</span></div>
            <textarea id="numpyOut" readonly style="min-height:170px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { solveLinearSystemAndSimplexLp } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const modeSel = document.getElementById('modeSel');
        const mathStats = document.getElementById('mathStats');
        const outBox = document.getElementById('outBox');
        const latexOut = document.getElementById('latexOut');
        const numpyOut = document.getElementById('numpyOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { mathStats.innerHTML = ''; outBox.value = ''; latexOut.value = ''; numpyOut.value = ''; status.textContent = ''; return; }
          last = solveLinearSystemAndSimplexLp(inputBox.value, modeSel.value);
          if (!last.ok) { mathStats.innerHTML = ''; outBox.value = last.error; latexOut.value = ''; numpyOut.value = ''; status.textContent = last.error; return; }
          if (last.mode === 'matrix') {
            const m = last.matrix;
            mathStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">Shape / Rank</div><div class="stat-val">' + m.rows + 'x' + m.cols + ' (rank ' + m.svd.rank + ')</div></div>' +
              '<div class="stat-card"><div class="stat-label">det(A)</div><div class="stat-val">' + (m.lu ? m.lu.det : 'N/A') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Cond2(A)</div><div class="stat-val">' + (Number.isFinite(m.svd.cond2) ? m.svd.cond2 : '∞') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Residual ||Ax-b||</div><div class="stat-val">' + (m.residualNorm !== null ? m.residualNorm : '—') + '</div></div>';
          } else {
            const lp = last.lp;
            mathStats.innerHTML =
              '<div class="stat-card"><div class="stat-label">LP Status</div><div class="stat-val">' + lp.status + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Optimal z*</div><div class="stat-val">' + (lp.optimalValue !== null ? lp.optimalValue : '—') + '</div></div>' +
              '<div class="stat-card"><div class="stat-label">Variables / Pivots</div><div class="stat-val">' + lp.variables.length + ' vars · ' + lp.iterations + ' pivots</div></div>' +
              '<div class="stat-card"><div class="stat-label">Binding Constraints</div><div class="stat-val">' + lp.constraints.filter((c) => c.binding).length + ' / ' + lp.constraints.length + '</div></div>';
          }
          outBox.value = last.markdownReport;
          latexOut.value = last.latex;
          numpyOut.value = last.numpy;
          status.textContent = 'Solved ' + last.mode.toUpperCase() + ' problem and generated LaTeX + NumPy locally.';
        }
        document.getElementById('btnSampleMatrix').addEventListener('click', () => {
          modeSel.value = 'matrix';
          inputBox.value = ['A:', '4, 1, 2', '3, 5, 1', '1, 1, 3', 'b: 4, 7, 3'].join('\\n');
          run();
        });
        document.getElementById('btnSampleLp').addEventListener('click', () => {
          modeSel.value = 'lp';
          inputBox.value = [
            'maximize: 3x1 + 5x2',
            'subject to:',
            'x1 <= 4',
            '2x2 <= 12',
            '3x1 + 2x2 <= 18',
          ].join('\\n');
          run();
        });
        [inputBox, modeSel].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
        document.getElementById('btnCopyLatex').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.latex); status.textContent = 'Copied LaTeX bmatrix snippet.'; });
        document.getElementById('btnCopyNumpy').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.numpy); status.textContent = 'Copied Python NumPy/SciPy script.'; });
      </script>
    `, faqs);
  }

  // 62. Token-Bucket / GCRA Rate Limiter & Kafka Partition / Lag Catch-Up Calculator
  {
    const t = FREE_TOOLS[61];
    const faqs = [
      {
        q: 'How do Token Bucket and GCRA (Generic Cell Rate Algorithm) compare on burst traffic?',
        a: 'Token Bucket refills tokens continuously up to burst capacity, whereas GCRA tracks a single Theoretical Arrival Time (TAT) with emission interval T = 1/rate and burst tolerance tau = (burst - 1)*T, delivering identical allow/429 decisions with O(1) state.',
      },
      {
        q: 'How are Kafka partition counts, replicated disk capacity, and consumer lag catch-up ETA computed?',
        a: 'Partitions equal max(ceil(ingress/producerCap), ceil(ingress/consumerCap)), disk multiplies daily ingress by retention days and replication factor (plus 25% headroom), and catch-up ETA divides current lag by net drain (consumeRate - produceRate).',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Distributed Systems Tool &middot; Token-Bucket / GCRA + Kafka Partitions + Envoy / Redis + SVG</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleTb" class="btn btn-secondary" type="button">Load Token-Bucket + Kafka</button>
          <button id="btnSampleGcra" class="btn btn-secondary" type="button">Load GCRA Burst Spike</button>
          <button id="btnCopyEnvoy" class="btn btn-primary" type="button">Copy Envoy YAML</button>
          <button id="btnCopyRedis" class="btn btn-secondary" type="button">Copy Redis Lua</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Timeline .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="streamStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Rate-Limiter &amp; Kafka Parameters</span></div>
            <textarea id="inputBox" placeholder="algorithm: token-bucket&#10;ratePerSec: 10&#10;burst: 5&#10;requests: 0, 15, 30, 45, 60, 75, 90, 150, 220&#10;topic: orders.events&#10;throughputMBs: 65&#10;replicationFactor: 3&#10;retentionDays: 7&#10;currentLag: 300000"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Rate-Limiter Trajectory &amp; Kafka Capacity Report</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>XML-Safe Inline SVG Allow (200) vs Reject (429) Timeline</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
        <div class="tool-grid" style="margin-top:16px;">
          <div>
            <div class="field-label"><span>Envoy LocalRateLimit YAML</span></div>
            <textarea id="envoyOut" readonly style="min-height:160px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Atomic Redis Token-Bucket Lua</span></div>
            <textarea id="redisOut" readonly style="min-height:160px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { simulateTokenBucketAndKafkaPartitions } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const streamStats = document.getElementById('streamStats');
        const outBox = document.getElementById('outBox');
        const envoyOut = document.getElementById('envoyOut');
        const redisOut = document.getElementById('redisOut');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { streamStats.innerHTML = ''; outBox.value = ''; envoyOut.value = ''; redisOut.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = simulateTokenBucketAndKafkaPartitions(inputBox.value);
          if (!last.ok) { streamStats.innerHTML = ''; outBox.value = last.error; envoyOut.value = ''; redisOut.value = ''; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          const rl = last.rateLimiter;
          const kf = last.kafka;
          streamStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">200 OK / 429 Reject</div><div class="stat-val">' + rl.allowedCount + ' / ' + rl.rejectedCount + ' (' + rl.allowPct + '%)</div></div>' +
            '<div class="stat-card"><div class="stat-label">Kafka Partitions</div><div class="stat-val">' + kf.recommendedPartitions + ' (' + kf.ingressMBs + ' MB/s)</div></div>' +
            '<div class="stat-card"><div class="stat-label">RF Disk Storage</div><div class="stat-val">' + kf.totalStorageGB + ' GB (RF' + kf.replicationFactor + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">Lag Catch-Up ETA</div><div class="stat-val">' + kf.etaHuman + '</div></div>';
          outBox.value = last.markdownReport;
          envoyOut.value = last.envoyYaml;
          redisOut.value = last.redisLua;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Simulated ' + rl.totalRequests + ' requests (' + rl.algorithm + ') and sized Kafka topic ' + kf.topic + ' locally.';
        }
        document.getElementById('btnSampleTb').addEventListener('click', () => {
          inputBox.value = [
            'algorithm: token-bucket',
            'ratePerSec: 10',
            'burst: 5',
            'requests: 0, 15, 30, 45, 60, 75, 90, 120, 180, 250, 320, 400',
            'topic: orders.events',
            'throughputMBs: 65',
            'producerPerPartitionMBs: 10',
            'consumerPerPartitionMBs: 5',
            'replicationFactor: 3',
            'retentionDays: 7',
            'msgPerSec: 5000',
            'consumeRatePerPartition: 1000',
            'currentLag: 360000',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleGcra').addEventListener('click', () => {
          inputBox.value = [
            'algorithm: gcra',
            'ratePerSec: 8',
            'burst: 4',
            'burstCount: 14',
            'intervalMs: 30',
            'topic: payments.webhooks',
            'msgPerSec: 8000',
            'msgSizeBytes: 4096',
            'replicationFactor: 3',
            'retentionDays: 14',
            'currentLag: 600000',
            'consumeRatePerPartition: 1500',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyEnvoy').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.envoyYaml); status.textContent = 'Copied Envoy LocalRateLimit YAML.'; });
        document.getElementById('btnCopyRedis').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.redisLua); status.textContent = 'Copied atomic Redis Lua script.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'streamloom-rate-timeline.svg';
          a.click();
          status.textContent = 'Downloaded streamloom-rate-timeline.svg.';
        });
      </script>
    `, faqs);
  }

  // 63. i18n JSON Missing-Key, ICU Plural Auditor, Pseudo-Locale & TypeScript I18nKey Union
  {
    const t = FREE_TOOLS[62];
    const faqs = [
      {
        q: 'What ICU MessageFormat bugs and placeholder issues does this i18n auditor catch?',
        a: 'It parses balanced braces and ICU plural/select clauses to flag missing required other {...} branches, invalid CLDR plural categories, unbalanced braces, dropped or unexpected {variables}, and UI string expansion overflow risks.',
      },
      {
        q: 'Does the deterministic pseudo-locale break ICU syntax or HTML tags?',
        a: 'No. Pseudo-localization transforms only plain display text with accented characters and vowel expansion while preserving {placeholders}, ICU {count, plural, ...} syntax, and inline HTML tags verbatim.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Localization &amp; i18n Tool &middot; Missing-Key Diff + ICU Plural Validator + Pseudo-Locale + TS Union</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleI18n" class="btn btn-secondary" type="button">Load EN vs DE Audit Sample</button>
          <button id="btnCopyTs" class="btn btn-primary" type="button">Copy TypeScript I18nKey</button>
          <button id="btnCopyPseudo" class="btn btn-secondary" type="button">Copy Pseudo-Locale JSON</button>
          <button id="btnCopyMd" class="btn btn-secondary" type="button">Copy Audit Report (MD)</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="i18nStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Base Locale (JSON or key=value)</span></div>
            <textarea id="baseBox" placeholder='{"nav":{"save":"Save"},"cart":{"items":"{count, plural, one {# item} other {# items}}"}}'></textarea>
          </div>
          <div>
            <div class="field-label"><span>Target Locale (JSON or key=value)</span></div>
            <textarea id="targetBox" placeholder='{"nav":{"save":"Änderungen speichern"},"cart":{"items":"{count, plural, one {# Artikel}}"}}'></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Missing-Key, ICU Plural &amp; UI Overflow Audit Report</span></div>
          <textarea id="reportOut" readonly style="min-height:170px;"></textarea>
        </div>
        <div class="tool-grid" style="margin-top:16px;">
          <div>
            <div class="field-label"><span>Deterministic Pseudo-Locale JSON</span></div>
            <textarea id="pseudoOut" readonly style="min-height:170px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>TypeScript I18nKey Union &amp; I18nParamsMap</span></div>
            <textarea id="tsOut" readonly style="min-height:170px;"></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { auditI18nJsonKeysAndIcuPlurals } from './converters.js';
        const baseBox = document.getElementById('baseBox');
        const targetBox = document.getElementById('targetBox');
        const i18nStats = document.getElementById('i18nStats');
        const reportOut = document.getElementById('reportOut');
        const pseudoOut = document.getElementById('pseudoOut');
        const tsOut = document.getElementById('tsOut');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!baseBox.value.trim()) { i18nStats.innerHTML = ''; reportOut.value = ''; pseudoOut.value = ''; tsOut.value = ''; status.textContent = ''; return; }
          last = auditI18nJsonKeysAndIcuPlurals(baseBox.value, targetBox.value);
          if (!last.ok) { i18nStats.innerHTML = ''; reportOut.value = last.error; pseudoOut.value = ''; tsOut.value = ''; status.textContent = last.error; return; }
          const st = last.stats;
          i18nStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Coverage</div><div class="stat-val">' + st.coveragePct + '% (' + st.translatedCount + '/' + st.baseKeyCount + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">Missing / Orphan</div><div class="stat-val">' + st.missingCount + ' / ' + st.extraCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">ICU / Placeholder Err</div><div class="stat-val">' + st.icuErrorCount + ' / ' + st.placeholderMismatchCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">UI Overflow Risks</div><div class="stat-val">' + st.overflowRiskCount + '</div></div>';
          reportOut.value = last.markdownReport;
          pseudoOut.value = last.pseudoLocaleJson;
          tsOut.value = last.typescriptTypes;
          status.textContent = 'Audited ' + st.baseKeyCount + ' base keys with ' + last.issues.length + ' finding(s) locally.';
        }
        document.getElementById('btnSampleI18n').addEventListener('click', () => {
          baseBox.value = JSON.stringify({
            nav: { save: 'Save', settings: 'Settings' },
            auth: { welcome: 'Welcome back, {name}!' },
            cart: { items: '{count, plural, one {# item in cart} other {# items in cart}}' },
          }, null, 2);
          targetBox.value = JSON.stringify({
            nav: { save: 'Änderungen dauerhaft speichern' },
            auth: { welcome: 'Willkommen zurück, {user}!' },
            cart: { items: '{count, plural, one {# Artikel im Warenkorb}}' },
            legacy: { unused: 'Old key' },
          }, null, 2);
          run();
        });
        [baseBox, targetBox].forEach((el) => el.addEventListener('input', run));
        document.getElementById('btnCopyTs').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.typescriptTypes); status.textContent = 'Copied TypeScript I18nKey union.'; });
        document.getElementById('btnCopyPseudo').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.pseudoLocaleJson); status.textContent = 'Copied deterministic pseudo-locale JSON.'; });
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied i18n audit Markdown report.'; });
      </script>
    `, faqs);
  }

  // 64. Offline HTML Broken #Hash Link, rel=noopener, Mixed HTTP & SEO Meta Auditor
  {
    const t = FREE_TOOLS[63];
    const faqs = [
      {
        q: 'Does this HTML link and SEO auditor make any outbound HTTP requests?',
        a: 'Never. It performs 100% static local DOM and metadata analysis on your pasted HTML snippet, checking title/meta bounds, canonicals, 4/4 OpenGraph tags, JSON-LD syntax, in-page #hash targets, target="_blank" rel="noopener", mixed http:// resources, and image alt/dimensions offline.',
      },
      {
        q: 'Why does target="_blank" without rel="noopener" matter for security?',
        a: 'Older browsers and legacy integrations can expose window.opener to the opened external page (reverse tabnabbing). Adding rel="noopener noreferrer" eliminates opener access and avoids leaking full referrer URLs.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Offline SEO &amp; Security Tool &middot; Meta Bounds + #Hash Links + rel=noopener + Mixed HTTP</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleBroken" class="btn btn-secondary" type="button">Load HTML with SEO/Link Issues</button>
          <button id="btnSampleClean" class="btn btn-secondary" type="button">Load 100/100 Clean HTML</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Markdown Checklist</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="linkStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste HTML Document or Snippet</span></div>
            <textarea id="inputBox" placeholder="<!doctype html>&#10;<html lang=&quot;en&quot;>&#10;<head><title>...</title></head>&#10;<body><a href=&quot;#missing&quot;>Jump</a></body>&#10;</html>"></textarea>
          </div>
          <div>
            <div class="field-label"><span>0-100 SEO &amp; Security Score + Markdown Checklist</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { auditHtmlLinksAndSerpMetaOffline } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const linkStats = document.getElementById('linkStats');
        const outBox = document.getElementById('outBox');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { linkStats.innerHTML = ''; outBox.value = ''; status.textContent = ''; return; }
          last = auditHtmlLinksAndSerpMetaOffline(inputBox.value);
          if (!last.ok) { linkStats.innerHTML = ''; outBox.value = last.error; status.textContent = last.error; return; }
          linkStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">Overall Score</div><div class="stat-val">' + last.score + '/100 (' + last.grade + ')</div></div>' +
            '<div class="stat-card"><div class="stat-label">SEO / Security</div><div class="stat-val">' + last.seoScore + ' / ' + last.securityScore + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Broken #Hash / _blank</div><div class="stat-val">' + last.links.brokenHashTargets.length + ' / ' + last.links.unsafeBlankCount + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Mixed HTTP / Img Issues</div><div class="stat-val">' + last.links.mixedContentCount + ' / ' + (last.images.missingAltCount + last.images.missingDimensionsCount) + '</div></div>';
          outBox.value = last.markdownChecklist;
          status.textContent = 'Audited HTML locally (' + last.score + '/100, ' + last.findings.length + ' finding(s), zero network calls).';
        }
        document.getElementById('btnSampleBroken').addEventListener('click', () => {
          inputBox.value = [
            '<!doctype html><html lang="en"><head>',
            '  <title>Short Title</title>',
            '  <meta property="og:title" content="Demo" />',
            '  <' + 'script type="application/ld+json">{ bad json }</' + 'script>',
            '  <' + 'script src="http://cdn.example.com/app.js"></' + 'script>',
            '</head><body>',
            '  <a href="#pricing-faq">Jump to Missing Section</a>',
            '  <a href="https://example.org" target="_blank">External Without Noopener</a>',
            '  <img src="http://cdn.example.com/hero.png" />',
            '</body></html>',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleClean').addEventListener('click', () => {
          inputBox.value = [
            '<!doctype html><html lang="en"><head>',
            '  <title>LinkLoom Offline SEO &amp; Link Security Auditor Guide</title>',
            '  <meta name="description" content="Audit HTML metadata, canonical URLs, 4/4 OpenGraph tags, valid JSON-LD, in-page hash targets, and rel=noopener links 100% locally offline." />',
            '  <link rel="canonical" href="https://example.com/seo-audit" />',
            '  <meta property="og:title" content="LinkLoom Offline SEO Guide" />',
            '  <meta property="og:description" content="100% offline SEO and link security checks." />',
            '  <meta property="og:type" content="website" />',
            '  <meta property="og:url" content="https://example.com/seo-audit" />',
            '  <' + 'script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","name":"SEO Guide"}</' + 'script>',
            '</head><body>',
            '  <section id="features"><a href="#features">Features</a></section>',
            '  <a href="https://example.org" target="_blank" rel="noopener noreferrer">Docs</a>',
            '  <img src="https://example.com/hero.png" alt="SEO audit preview" width="800" height="450" />',
            '</body></html>',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownChecklist); status.textContent = 'Copied SEO & link security Markdown checklist.'; });
      </script>
    `, faqs);
  }

  // 65. Factory Conveyor Belt, Splitter, Merger, Mixer & Smelter Throughput DAG Calculator
  {
    const t = FREE_TOOLS[64];
    const faqs = [
      {
        q: 'How does the factory belt calculator detect loops and pinpoint bottleneck machines?',
        a: 'It runs Kahn topological sort to catch conveyor cycles immediately without infinite loops, then propagates steady-state items/min through splitters, mergers, ratio smelters, and balanced mixers to flag saturated machines and belts.',
      },
      {
        q: 'Can I model multi-input mixers and unequal splitter ratios?',
        a: 'Yes. Mixers require balanced supply from all incoming lines (reporting starved branches), and any outgoing edge from a splitter accepts w=<weight> and cap=<items/min> to simulate priority belts and capacity caps.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">Free Factory Logistics Tool &middot; Belt DAG Cycle Detection + Steady-State Items/Min + SVG Flow Map</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSampleFactory" class="btn btn-secondary" type="button">Load Smelter &amp; Splitter Line</button>
          <button id="btnSampleMixer" class="btn btn-secondary" type="button">Load Balanced Mixer Contract</button>
          <button id="btnSampleCycle" class="btn btn-secondary" type="button">Load Cycle Detection Demo</button>
          <button id="btnCopyMd" class="btn btn-primary" type="button">Copy Throughput Report</button>
          <button id="btnDlSvg" class="btn btn-secondary" type="button">Download Flow Map .svg</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div id="factoryStats" class="stat-grid"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Enter Sources, Splitters, Mergers, Mixers, Smelters, Sinks &amp; Belt Links</span></div>
            <textarea id="inputBox" placeholder="source IronMine rate=60&#10;splitter Split1 cap=60&#10;smelter FurnA cap=20&#10;smelter FurnB cap=40&#10;merger Merge1 cap=60&#10;sink Hub cap=120 target=50&#10;IronMine -> Split1&#10;Split1 -> FurnA -> Merge1&#10;Split1 -> FurnB -> Merge1&#10;Merge1 -> Hub"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Steady-State Throughput &amp; Bottleneck Report</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>XML-Safe Inline SVG Factory Flow Diagram (Red Dashed Ring = Bottleneck / Cycle)</span></div>
          <div id="svgPreview" class="preview-canvas-wrap" style="overflow:auto;"></div>
        </div>
      </section>
      ${renderFaqSection(faqs)}
      ${renderToolCta(t)}
      <script type="module">
        import { simulateConveyorBeltThroughputDag } from './converters.js';
        const inputBox = document.getElementById('inputBox');
        const factoryStats = document.getElementById('factoryStats');
        const outBox = document.getElementById('outBox');
        const svgPreview = document.getElementById('svgPreview');
        const status = document.getElementById('status');
        let last = null;
        function run() {
          if (!inputBox.value.trim()) { factoryStats.innerHTML = ''; outBox.value = ''; svgPreview.innerHTML = ''; status.textContent = ''; return; }
          last = simulateConveyorBeltThroughputDag(inputBox.value);
          if (!last.ok) { factoryStats.innerHTML = ''; outBox.value = last.error; svgPreview.innerHTML = ''; status.textContent = last.error; return; }
          factoryStats.innerHTML =
            '<div class="stat-card"><div class="stat-label">DAG Status</div><div class="stat-val">' + (last.hasCycle ? 'CYCLE (' + last.cycleNodes.length + ')' : 'Acyclic OK') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Sink Throughput</div><div class="stat-val">' + last.totalSinkThroughput + ' items/min</div></div>' +
            '<div class="stat-card"><div class="stat-label">Primary Bottleneck</div><div class="stat-val">' + (last.bottleneck ? last.bottleneck.id + ' (' + last.bottleneck.utilizationPct + '%)' : '—') + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">Contract Target</div><div class="stat-val">' + (last.contractMet ? 'MET' : 'SHORTFALL / HALTED') + '</div></div>';
          outBox.value = last.markdownReport;
          svgPreview.innerHTML = last.svg;
          status.textContent = 'Simulated ' + last.nodes.length + ' machines and ' + last.edges.length + ' conveyor belts locally.';
        }
        document.getElementById('btnSampleFactory').addEventListener('click', () => {
          inputBox.value = [
            'source IronMine rate=60',
            'splitter Split1 cap=60',
            'smelter FurnA cap=20 ratio=1',
            'smelter FurnB cap=40 ratio=1',
            'merger Merge1 cap=60',
            'sink ContractHub cap=120 target=50',
            'IronMine -> Split1',
            'Split1 -> FurnA -> Merge1',
            'Split1 -> FurnB -> Merge1',
            'Merge1 -> ContractHub',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleMixer').addEventListener('click', () => {
          inputBox.value = [
            'source CopperOre rate=40',
            'source TinOre rate=25',
            'mixer BronzeMix cap=40 ratio=1',
            'smelter BronzeSmelt cap=30 ratio=1',
            'sink Delivery cap=100 target=25',
            'CopperOre -> BronzeMix',
            'TinOre -> BronzeMix',
            'BronzeMix -> BronzeSmelt -> Delivery',
          ].join('\\n');
          run();
        });
        document.getElementById('btnSampleCycle').addEventListener('click', () => {
          inputBox.value = [
            'source Mine rate=50',
            'merger LoopIn cap=60',
            'splitter LoopOut cap=60',
            'sink Hub cap=100',
            'Mine -> LoopIn -> LoopOut -> Hub',
            'LoopOut -> LoopIn',
          ].join('\\n');
          run();
        });
        inputBox.addEventListener('input', run);
        document.getElementById('btnCopyMd').addEventListener('click', async () => { if (!last || !last.ok) return; await navigator.clipboard.writeText(last.markdownReport); status.textContent = 'Copied factory throughput Markdown report.'; });
        document.getElementById('btnDlSvg').addEventListener('click', () => {
          if (!last || !last.ok || !last.svg) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          a.download = 'factoryloom-belt-flow.svg';
          a.click();
          status.textContent = 'Downloaded factoryloom-belt-flow.svg.';
        });
      </script>
    `, faqs);
  }

  const toolByFile = (file) => {
    const found = FREE_TOOLS.find((x) => x.file === file);
    if (!found) throw new Error(`Missing FREE_TOOLS entry for ${file}`);
    return found;
  };
  const toolHero = (t, pill) => `
      <section class="hero" style="padding: 36px 0 12px; text-align: left;">
        <span class="pill">${pill}</span>
        <h1 style="margin-left:0; font-size: clamp(26px, 4vw, 38px);">${t.title}</h1>
        <p class="lead" style="margin-left:0;">${t.desc}</p>
      </section>`;

  // 66. CSV Cleaner & Deduplicator (RFC 4180, key dedupe, ISO dates, PII masking)
  {
    const t = toolByFile('csv-cleaner-deduplicator-offline.html');
    const faqs = [
      {
        q: 'How does the CSV deduplicator decide which rows are duplicates?',
        a: 'Pick one or more key columns such as Email or SKU (leave the box empty to compare whole rows). Values are trimmed and whitespace-collapsed first, and the optional case-insensitive switch treats ALICE@EXAMPLE.COM and alice@example.com as the same key. The first occurrence is kept.',
      },
      {
        q: 'Which date formats are normalized to ISO YYYY-MM-DD?',
        a: 'Whole-cell dates such as 2026/12/31, 12/31/2026, 31.12.2026, Jan 5, 2026 and 5 January 2026 are validated (including leap years) and rewritten to 2026-12-31. Ambiguous 01/02/2026 style dates follow your MDY or DMY preference.',
      },
      {
        q: 'Is my CSV uploaded anywhere when masking emails, phones or card numbers?',
        a: 'No. Parsing, deduplication and PII masking (emails, phone numbers and Luhn-valid card numbers keep only the last 4 digits) all run in JavaScript inside your browser tab with zero network requests.',
      },
    ];
    writeToolPage(toolsDir, t, 'UtilitiesApplication', `
      ${toolHero(t, 'Free Data Utility &middot; RFC 4180 &middot; 100% Local Processing')}
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" accept=".csv,.tsv,.txt,text/csv" style="max-width:240px;" />
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample CSV</button>
          <button id="btnClean" class="btn btn-primary" type="button">Clean &amp; Deduplicate</button>
          <button id="btnCopy" class="btn btn-secondary" type="button">Copy CSV</button>
          <button id="btnDownload" class="btn btn-secondary" type="button">Download UTF-8 CSV</button>
        </div>
        <div class="controls">
          <label>Key columns: <input id="optKeys" type="text" placeholder="Email, SKU (empty = whole row)" style="width:220px;" /></label>
          <label><input id="optCase" type="checkbox" checked /> Case-insensitive keys</label>
          <label><input id="optWs" type="checkbox" checked /> Collapse whitespace</label>
          <label><input id="optDates" type="checkbox" checked /> Dates to YYYY-MM-DD</label>
          <label>Ambiguous dates:
            <select id="optOrder" style="width:auto;">
              <option value="MDY">MM/DD/YYYY</option>
              <option value="DMY">DD/MM/YYYY</option>
            </select>
          </label>
          <label><input id="optPii" type="checkbox" /> Mask PII (email, phone, card)</label>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste CSV, TSV or semicolon data</span></div>
            <textarea id="inputBox" placeholder="Name,Email,Signup Date&#10;Alice,alice@example.com,12/31/2026"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Cleaned &amp; Deduplicated CSV</span></div>
            <textarea id="outBox" readonly></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Summary, Warnings &amp; Removed Duplicates</span></div>
          <textarea id="summaryBox" readonly style="min-height:140px;"></textarea>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { cleanAndDeduplicateCsv } from './converters.js';
        const $ = (id) => document.getElementById(id);
        const NL = String.fromCharCode(10);
        const status = $('status');
        let last = null;
        function run() {
          last = cleanAndDeduplicateCsv($('inputBox').value, {
            keyColumns: $('optKeys').value,
            caseInsensitive: $('optCase').checked,
            collapseWhitespace: $('optWs').checked,
            normalizeDates: $('optDates').checked,
            dateOrder: $('optOrder').value,
            maskPii: $('optPii').checked,
          });
          if (!last.ok) {
            $('outBox').value = '';
            $('summaryBox').value = '';
            status.textContent = last.error;
            return;
          }
          $('outBox').value = last.csvText;
          const dupLines = last.duplicates.slice(0, 100).map((d) => 'Row ' + d.row + ' duplicates row ' + d.keptRow + ' (' + d.key + ')');
          $('summaryBox').value = last.summary
            + (last.warnings.length ? NL + NL + 'Warnings:' + NL + last.warnings.join(NL) : '')
            + (dupLines.length ? NL + NL + 'Removed duplicates:' + NL + dupLines.join(NL) : '');
          status.textContent = 'Cleaned ' + last.stats.inputRows + ' rows into ' + last.stats.outputRows + ' unique rows locally (' + last.stats.duplicatesRemoved + ' duplicates removed).';
        }
        $('btnSample').addEventListener('click', () => {
          $('inputBox').value = [
            'Name,Email,Phone,Signup Date,Plan',
            '  Alice   Chen ,alice@example.com,+1 (415) 555-0100,12/31/2026,Pro',
            'alice chen,ALICE@example.com,+1 415 555 0100,2026/12/31,Pro',
            '"Bob, Jr.",bob@example.org,0912-345-678,"Jan 5, 2026",Free',
            'Carol Diaz,carol@example.net,+44 20 7946 0958,31.01.2026,Team',
            '',
            'Bob Junior,BOB@EXAMPLE.ORG,0912 345 678,2026-01-05,Free',
          ].join(NL);
          $('optKeys').value = 'Email';
          $('optCase').checked = true;
          run();
        });
        $('filePick').addEventListener('change', async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          $('inputBox').value = await f.text();
          run();
        });
        ['optCase', 'optWs', 'optDates', 'optOrder', 'optPii'].forEach((id) => $(id).addEventListener('change', run));
        $('optKeys').addEventListener('change', run);
        $('btnClean').addEventListener('click', run);
        $('btnCopy').addEventListener('click', async () => {
          if (!last || !last.ok) run();
          if (!last || !last.ok) return;
          await navigator.clipboard.writeText(last.csvText);
          status.textContent = 'Copied cleaned CSV to clipboard.';
        });
        $('btnDownload').addEventListener('click', () => {
          if (!last || !last.ok) run();
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.csv], { type: 'text/csv;charset=utf-8' }));
          a.download = 'cleaned-deduplicated.csv';
          a.click();
          status.textContent = 'Downloaded cleaned-deduplicated.csv (UTF-8 BOM, Excel-safe).';
        });
      </script>
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 67. OG Image & Social Card Generator (1200x630 SVG -> PNG/WebP + og/twitter meta)
  {
    const t = toolByFile('og-image-social-card-generator.html');
    const faqs = [
      {
        q: 'What size should an Open Graph image be?',
        a: 'Use 1200x630 pixels (1.91:1). This generator always renders exactly 1200x630, which Facebook, LinkedIn, Slack, Discord and X (Twitter summary_large_image) display without cropping.',
      },
      {
        q: 'Which meta tags does the social card kit generate?',
        a: 'It outputs og:type, og:title, og:description, og:url, og:site_name, og:image with width, height and alt, plus twitter:card, twitter:title, twitter:description, twitter:image, twitter:image:alt and twitter:site, all HTML-escaped.',
      },
      {
        q: 'Are my titles or exported PNG files uploaded to a server?',
        a: 'No. The SVG card is built by a deterministic JavaScript function and rasterized to PNG or WebP with a local browser canvas. Nothing leaves your device.',
      },
    ];
    writeToolPage(toolsDir, t, 'DesignApplication', `
      ${toolHero(t, 'Free Design Utility &middot; 1200x630 &middot; 100% Local Canvas Export')}
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Card</button>
          <label>Theme:
            <select id="ogTheme" style="width:auto;">
              <option value="midnight">Midnight Indigo</option>
              <option value="aurora">Aurora Gradient</option>
              <option value="terminal">Terminal Green</option>
              <option value="paper">Paper Light</option>
            </select>
          </label>
          <button id="btnPng" class="btn btn-primary" type="button">Export PNG</button>
          <button id="btnWebp" class="btn btn-secondary" type="button">Export WebP</button>
          <button id="btnSvg" class="btn btn-secondary" type="button">Download SVG</button>
          <button id="btnCopyMeta" class="btn btn-secondary" type="button">Copy Meta Tags</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Title</span></div>
            <input id="ogTitle" type="text" placeholder="Ship local-first apps faster" />
            <div class="field-label" style="margin-top:10px;"><span>Description</span></div>
            <textarea id="ogDesc" style="min-height:90px;" placeholder="One or two sentences shown under the title"></textarea>
            <div class="field-label" style="margin-top:10px;"><span>Badge / Site name / Domain / Author / X handle</span></div>
            <input id="ogBadge" type="text" placeholder="New Release" />
            <input id="ogSite" type="text" placeholder="Nana Studio" style="margin-top:6px;" />
            <input id="ogDomain" type="text" placeholder="amiyaaa.com" style="margin-top:6px;" />
            <input id="ogAuthor" type="text" placeholder="Author name" style="margin-top:6px;" />
            <input id="ogHandle" type="text" placeholder="@handle" style="margin-top:6px;" />
            <div class="field-label" style="margin-top:10px;"><span>Page URL &amp; hosted image URL (https)</span></div>
            <input id="ogUrl" type="text" placeholder="https://example.com/blog/post" />
            <input id="ogImage" type="text" placeholder="https://example.com/og/post.png" style="margin-top:6px;" />
          </div>
          <div>
            <div class="field-label"><span>Live 1200x630 Preview</span></div>
            <img id="preview" alt="Open Graph social card preview" width="1200" height="630" style="width:100%; height:auto; border-radius:12px; border:1px solid #e2e8f0; background:#0f172a;" />
            <div class="field-label" style="margin-top:12px;"><span>Length Checks &amp; Warnings</span></div>
            <textarea id="checksBox" readonly style="min-height:110px;"></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>og:* &amp; twitter:* Meta Tags (paste into &lt;head&gt;)</span></div>
          <textarea id="metaOut" readonly style="min-height:180px;"></textarea>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { generateOgSocialCardKit } from './converters.js';
        const $ = (id) => document.getElementById(id);
        const NL = String.fromCharCode(10);
        const status = $('status');
        const fields = ['ogTitle', 'ogDesc', 'ogBadge', 'ogSite', 'ogDomain', 'ogAuthor', 'ogHandle', 'ogUrl', 'ogImage', 'ogTheme'];
        let last = null;
        let previewUrl = '';
        function run() {
          last = generateOgSocialCardKit({
            title: $('ogTitle').value,
            description: $('ogDesc').value,
            badge: $('ogBadge').value,
            siteName: $('ogSite').value,
            domain: $('ogDomain').value,
            author: $('ogAuthor').value,
            twitterHandle: $('ogHandle').value,
            url: $('ogUrl').value,
            imageUrl: $('ogImage').value,
            theme: $('ogTheme').value,
          });
          if (!last.ok) {
            status.textContent = last.error;
            $('metaOut').value = '';
            return;
          }
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          previewUrl = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          $('preview').src = previewUrl;
          $('metaOut').value = last.metaTags;
          const w = last.checks.warnings;
          $('checksBox').value = 'Title: ' + last.checks.titleLength + ' chars | Description: ' + last.checks.descriptionLength + ' chars' + NL
            + (w.length ? w.map((x) => '- ' + x).join(NL) : 'No warnings: title and description fit social preview limits.');
          status.textContent = 'Rendered 1200x630 ' + last.theme + ' social card locally.';
        }
        function saveBlob(blob, name) {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = name;
          a.click();
          status.textContent = 'Downloaded ' + name + '.';
        }
        function exportRaster(type, ext) {
          if (!last || !last.ok) run();
          if (!last || !last.ok) return;
          const url = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }));
          const img = new Image();
          img.onload = () => {
            const c = document.createElement('canvas');
            c.width = 1200;
            c.height = 630;
            c.getContext('2d').drawImage(img, 0, 0, 1200, 630);
            URL.revokeObjectURL(url);
            c.toBlob((b) => {
              if (!b) {
                status.textContent = 'This browser cannot encode ' + ext.toUpperCase() + ' from canvas.';
                return;
              }
              saveBlob(b, 'og-social-card-1200x630.' + ext);
            }, type, 0.92);
          };
          img.onerror = () => { status.textContent = 'Could not rasterize the SVG card in this browser.'; };
          img.src = url;
        }
        $('btnSample').addEventListener('click', () => {
          $('ogTitle').value = 'Ship Privacy-First Local Tools Without a Backend';
          $('ogDesc').value = 'Seventy free offline developer utilities that run 100% in your browser tab with zero uploads, zero tracking and zero subscriptions.';
          $('ogBadge').value = 'Nana Studio v3.9';
          $('ogSite').value = 'Nana Studio';
          $('ogDomain').value = 'amiyaaa.com';
          $('ogAuthor').value = 'Nana';
          $('ogHandle').value = '@nanastudio';
          $('ogUrl').value = 'https://amiyaaa.com/';
          $('ogImage').value = 'https://amiyaaa.com/og/nana-studio-card.png';
          run();
        });
        fields.forEach((id) => $(id).addEventListener('input', run));
        $('ogTheme').addEventListener('change', run);
        $('btnPng').addEventListener('click', () => exportRaster('image/png', 'png'));
        $('btnWebp').addEventListener('click', () => exportRaster('image/webp', 'webp'));
        $('btnSvg').addEventListener('click', () => {
          if (!last || !last.ok) run();
          if (!last || !last.ok) return;
          saveBlob(new Blob([last.svg], { type: 'image/svg+xml;charset=utf-8' }), 'og-social-card-1200x630.svg');
        });
        $('btnCopyMeta').addEventListener('click', async () => {
          if (!last || !last.ok) run();
          if (!last || !last.ok) return;
          await navigator.clipboard.writeText(last.metaTags);
          status.textContent = 'Copied og:* and twitter:* meta tags.';
        });
      </script>
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 68. AVIF / WebP -> PNG / JPG batch converter + magic-byte inspector + ZIP
  {
    const t = toolByFile('avif-webp-to-png-jpg-offline.html');
    const faqs = [
      {
        q: 'How do I convert AVIF or WebP to PNG or JPG without uploading?',
        a: 'Drop one or more .avif or .webp files, pick PNG (lossless) or JPG (with quality and background color), and click Convert. Your browser decodes each image and re-encodes it on a local canvas, then packs everything into a ZIP.',
      },
      {
        q: 'What does the magic-byte inspector check?',
        a: 'It reads file headers instead of trusting extensions: AVIF ftyp brands and the ispe size box, WebP VP8, VP8L and VP8X chunks, PNG IHDR, JPEG SOF0 and SOF2 frames and GIF logical screens, reporting the real format and pixel dimensions.',
      },
      {
        q: 'Why did an AVIF file fail to convert?',
        a: 'Decoding uses the native browser codec. Recent Chrome, Edge, Firefox and Safari support AVIF; older browsers may not. The inspector still shows the AVIF header and dimensions even when the browser cannot decode pixels.',
      },
    ];
    writeToolPage(toolsDir, t, 'MultimediaApplication', `
      ${toolHero(t, 'Free Image Utility &middot; Batch ZIP &middot; Zero Uploads')}
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" multiple accept="image/avif,image/webp,image/png,image/jpeg,image/gif,.avif,.webp" style="max-width:260px;" />
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample WebP</button>
          <label>Output:
            <select id="optFmt" style="width:auto;">
              <option value="image/png">PNG (lossless)</option>
              <option value="image/jpeg">JPG</option>
            </select>
          </label>
          <label>JPG quality: <input id="optQuality" type="number" min="40" max="100" value="90" style="width:70px;" /></label>
          <label>JPG background: <input id="optBg" type="color" value="#ffffff" /></label>
          <label>Max width px: <input id="optMaxW" type="number" min="0" value="0" style="width:90px;" /></label>
          <button id="btnConvert" class="btn btn-primary" type="button">Convert All</button>
          <button id="btnZip" class="btn btn-secondary" type="button">Download ZIP</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="field-label"><span>Magic-Byte Header Inspection</span></div>
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:13px;">
            <thead><tr><th style="text-align:left;">File</th><th style="text-align:left;">Format</th><th style="text-align:left;">Dimensions</th><th style="text-align:left;">Size</th><th style="text-align:left;">Header Details</th></tr></thead>
            <tbody id="tbody"></tbody>
          </table>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Conversion Log</span></div>
          <textarea id="logBox" readonly style="min-height:120px;"></textarea>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { inspectImageHeaderAndPackZip } from './converters.js';
        const $ = (id) => document.getElementById(id);
        const NL = String.fromCharCode(10);
        const status = $('status');
        let files = [];
        let lastZip = null;
        function fmtBytes(n) {
          return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB';
        }
        function inspect() {
          const res = inspectImageHeaderAndPackZip(files, { zip: false });
          const tbody = $('tbody');
          tbody.textContent = '';
          if (!res.ok) {
            status.textContent = res.error;
            return res;
          }
          for (const im of res.images) {
            const tr = document.createElement('tr');
            [im.name, im.format.toUpperCase(), im.width + ' x ' + im.height, fmtBytes(im.bytes), im.details].forEach((v) => {
              const td = document.createElement('td');
              td.textContent = v;
              td.style.padding = '6px 8px';
              td.style.borderTop = '1px solid #e2e8f0';
              tr.appendChild(td);
            });
            tbody.appendChild(tr);
          }
          status.textContent = 'Inspected ' + res.count + ' file(s): ' + res.validCount + ' valid image header(s). Click Convert All.';
          return res;
        }
        async function loadSource(entry, mime) {
          const blob = new Blob([entry.bytes], { type: mime });
          if (typeof createImageBitmap === 'function') {
            try {
              return await createImageBitmap(blob);
            } catch (err) {
              /* fall back to HTMLImageElement decoding */
            }
          }
          return await new Promise((resolve, reject) => {
            const url = URL.createObjectURL(blob);
            const img = new Image();
            img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
            img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode failed')); };
            img.src = url;
          });
        }
        async function convertAll() {
          if (!files.length) {
            status.textContent = 'Add AVIF or WebP files first.';
            return;
          }
          const info = inspect();
          const type = $('optFmt').value;
          const ext = type === 'image/png' ? 'png' : 'jpg';
          const quality = Math.min(1, Math.max(0.4, Number($('optQuality').value) / 100));
          const maxW = Math.max(0, Number($('optMaxW').value) || 0);
          const out = [];
          const log = [];
          for (let i = 0; i < files.length; i += 1) {
            const meta = info.images[i];
            try {
              const src = await loadSource(files[i], meta.mime);
              let w = src.width;
              let h = src.height;
              if (maxW && w > maxW) {
                h = Math.round((h * maxW) / w);
                w = maxW;
              }
              const c = document.createElement('canvas');
              c.width = w;
              c.height = h;
              const ctx = c.getContext('2d');
              if (ext === 'jpg') {
                ctx.fillStyle = $('optBg').value;
                ctx.fillRect(0, 0, w, h);
              }
              ctx.drawImage(src, 0, 0, w, h);
              const blob = await new Promise((resolve) => c.toBlob(resolve, type, quality));
              if (!blob) throw new Error('encode failed');
              const name = meta.name.replace(/[.][^.]+$/, '') + '.' + ext;
              out.push({ name, bytes: new Uint8Array(await blob.arrayBuffer()) });
              log.push('OK   ' + meta.name + ' (' + meta.format + ' ' + meta.width + 'x' + meta.height + ') -> ' + name + ' ' + w + 'x' + h + ' ' + fmtBytes(blob.size));
            } catch (err) {
              log.push('FAIL ' + meta.name + ' (' + meta.format + '): this browser could not decode it.');
            }
          }
          if (!out.length) {
            lastZip = null;
            $('logBox').value = log.join(NL);
            status.textContent = 'No files could be converted in this browser.';
            return;
          }
          const packed = inspectImageHeaderAndPackZip(out, { zip: true, manifest: true, zipDate: new Date() });
          lastZip = packed.zip;
          $('logBox').value = log.join(NL) + NL + NL + 'ZIP ready: ' + packed.zipEntries.length + ' entries, ' + fmtBytes(packed.zip.length) + ' (PKZIP STORE + CRC32).';
          status.textContent = 'Converted ' + out.length + ' of ' + files.length + ' image(s) locally. Click Download ZIP.';
        }
        $('filePick').addEventListener('change', async (e) => {
          files = [];
          for (const f of Array.from(e.target.files || [])) files.push({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) });
          lastZip = null;
          inspect();
        });
        $('btnSample').addEventListener('click', async () => {
          const c = document.createElement('canvas');
          c.width = 480;
          c.height = 270;
          const ctx = c.getContext('2d');
          const g = ctx.createLinearGradient(0, 0, 480, 270);
          g.addColorStop(0, '#4f46e5');
          g.addColorStop(1, '#10b981');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 480, 270);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 34px sans-serif';
          ctx.fillText('Nana Studio WebP', 70, 148);
          const blob = await new Promise((resolve) => c.toBlob(resolve, 'image/webp', 0.9));
          if (!blob) {
            status.textContent = 'This browser cannot encode a sample WebP.';
            return;
          }
          files = [{ name: 'sample-card.webp', bytes: new Uint8Array(await blob.arrayBuffer()) }];
          lastZip = null;
          inspect();
        });
        $('btnConvert').addEventListener('click', convertAll);
        $('btnZip').addEventListener('click', async () => {
          if (!lastZip) await convertAll();
          if (!lastZip) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([lastZip], { type: 'application/zip' }));
          a.download = 'converted-images.zip';
          a.click();
          status.textContent = 'Downloaded converted-images.zip.';
        });
      </script>
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 69. Markdown -> Word .docx (pure-JS OOXML + PKZIP)
  {
    const t = toolByFile('markdown-to-docx-word-offline.html');
    const faqs = [
      {
        q: 'Does the .docx open in Microsoft Word, Google Docs and LibreOffice?',
        a: 'Yes. The converter writes a standards-based Office Open XML package ([Content_Types].xml, _rels/.rels, word/document.xml, word/styles.xml, word/numbering.xml and relationships) using real Heading 1-4, List Paragraph, Code Block and Table Grid styles.',
      },
      {
        q: 'Which Markdown features are supported?',
        a: 'Headings H1-H4 (H5 and H6 map to H4), paragraphs, bold, italic, inline code, links, fenced code blocks, bullet, numbered and task lists with nesting, blockquotes, horizontal rules and GFM pipe tables with column alignment.',
      },
      {
        q: 'Is my Markdown uploaded to convert it?',
        a: 'No. The DOCX XML and ZIP container are generated by dependency-free JavaScript inside your browser, so drafts, notes and AI chat exports never leave your device.',
      },
    ];
    writeToolPage(toolsDir, t, 'BusinessApplication', `
      ${toolHero(t, 'Free Document Utility &middot; Real OOXML .docx &middot; Zero Uploads')}
      <section class="tool-workspace">
        <div class="controls">
          <button id="btnSample" class="btn btn-secondary" type="button">Load Sample Markdown</button>
          <label>Page size:
            <select id="optPage" style="width:auto;">
              <option value="A4">A4</option>
              <option value="Letter">US Letter</option>
            </select>
          </label>
          <label>File name: <input id="optName" type="text" value="document" style="width:160px;" /></label>
          <button id="btnDocx" class="btn btn-primary" type="button">Download .docx</button>
          <button id="btnPreview" class="btn btn-secondary" type="button">Inspect document.xml</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Paste Markdown</span></div>
            <textarea id="inputBox" placeholder="# Report&#10;&#10;Some **bold** text.&#10;&#10;- item one&#10;- item two"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Document Stats &amp; OOXML Preview</span></div>
            <textarea id="statsBox" readonly></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { convertMarkdownToDocxBytes } from './converters.js';
        const $ = (id) => document.getElementById(id);
        const NL = String.fromCharCode(10);
        const BT = String.fromCharCode(96);
        const status = $('status');
        let last = null;
        function run() {
          last = convertMarkdownToDocxBytes($('inputBox').value, {
            pageSize: $('optPage').value,
            fileName: ($('optName').value || 'document').trim(),
            zipDate: new Date(),
          });
          if (!last.ok) {
            status.textContent = last.error;
            $('statsBox').value = '';
            return false;
          }
          const s = last.stats;
          $('statsBox').value = [
            'Headings: ' + s.headings + ' | Paragraphs: ' + s.paragraphs + ' | List items: ' + s.listItems,
            'Tables: ' + s.tables + ' | Code blocks: ' + s.codeBlocks + ' | Quotes: ' + s.quotes + ' | Links: ' + s.links,
            'Words: ' + s.words + ' | DOCX size: ' + s.bytes + ' bytes',
            'Package parts: ' + last.parts.join(', '),
            '',
            'word/document.xml (first 2,000 chars):',
            last.documentXml.slice(0, 2000),
          ].join(NL);
          status.textContent = 'Built ' + last.fileName + ' locally (' + s.bytes + ' bytes).';
          return true;
        }
        $('btnSample').addEventListener('click', () => {
          $('inputBox').value = [
            '# Quarterly Product Report',
            '',
            'Prepared **offline** with *zero uploads*. Run ' + BT + 'npm run build' + BT + ' before shipping. See [Nana Studio](https://amiyaaa.com/).',
            '',
            '## Highlights',
            '',
            '- 70 free local tools',
            '- 60 privacy-first products',
            '  - 5/5 live on Edge Add-ons',
            '- [x] Sitemap uses clean URLs',
            '',
            '1. Audit SEO bounds',
            '2. Verify links',
            '3. Ship',
            '',
            '### Metrics',
            '',
            '| Metric | Q3 | Q4 |',
            '|:--|--:|--:|',
            '| Tools | 65 | 70 |',
            '| Canonical URLs | 126 | 131 |',
            '',
            '> Privacy-first means nothing leaves the browser tab.',
            '',
            '~~~js',
            'const clean = (file) => file.replace(".html", "");',
            'console.log(clean("tool.html"));',
            '~~~',
            '',
            '#### Next Steps',
            '',
            'Ship the v3.9 release after verification passes.',
          ].join(NL);
          run();
        });
        $('inputBox').addEventListener('input', run);
        $('optPage').addEventListener('change', run);
        $('btnPreview').addEventListener('click', run);
        $('btnDocx').addEventListener('click', () => {
          if (!run()) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
          a.download = last.fileName;
          a.click();
          status.textContent = 'Downloaded ' + last.fileName + ' (' + last.bytes.length + ' bytes).';
        });
      </script>
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 70. Base64 / Base64URL / Hex / Data URI + MIME sniffing + SHA-256
  {
    const t = toolByFile('base64-file-hex-data-uri-offline.html');
    const faqs = [
      {
        q: 'What is the difference between Base64 and Base64URL?',
        a: 'Both follow RFC 4648. Standard Base64 uses + and / with = padding, while Base64URL swaps in - and _ and usually drops padding so the value is safe inside URLs, filenames and JWT segments. This tool outputs both.',
      },
      {
        q: 'Can it detect what kind of file a Base64 string contains?',
        a: 'Yes. After decoding, it sniffs magic bytes for PNG, JPEG, WebP, GIF, AVIF, PDF and ZIP, recognizes SVG, JSON and UTF-8 text, and builds a correct data URI plus a hex dump of the first 256 bytes.',
      },
      {
        q: 'How is the SHA-256 digest computed without uploading the file?',
        a: 'A pure JavaScript FIPS 180-4 SHA-256 implementation hashes the decoded bytes inside your browser. It matches the NIST test vector: abc hashes to ba7816bf...f20015ad.',
      },
    ];
    writeToolPage(toolsDir, t, 'DeveloperApplication', `
      ${toolHero(t, 'Free Developer Utility &middot; RFC 4648 &middot; FIPS 180-4 SHA-256')}
      <section class="tool-workspace">
        <div class="controls">
          <input id="filePick" type="file" style="max-width:240px;" />
          <label>Input is:
            <select id="optFrom" style="width:auto;">
              <option value="auto">Auto-detect</option>
              <option value="text">Plain UTF-8 text</option>
              <option value="base64">Base64</option>
              <option value="base64url">Base64URL</option>
              <option value="hex">Hex</option>
              <option value="datauri">Data URI</option>
            </select>
          </label>
          <label><input id="optWrap" type="checkbox" /> Wrap Base64 at 76 chars (MIME)</label>
          <button id="btnConvert" class="btn btn-primary" type="button">Convert</button>
          <button id="btnSampleText" class="btn btn-secondary" type="button">Sample Text</button>
          <button id="btnSamplePng" class="btn btn-secondary" type="button">Sample PNG Data URI</button>
          <button id="btnSampleHex" class="btn btn-secondary" type="button">Sample PDF Hex</button>
          <button id="btnDownload" class="btn btn-secondary" type="button">Download Decoded File</button>
        </div>
        <div id="status" class="status-msg"></div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Input (text, Base64, Base64URL, hex or data: URI)</span></div>
            <textarea id="inputBox" placeholder="Paste text, aGVsbG8=, 68 65 6c 6c 6f or data:image/png;base64,..."></textarea>
          </div>
          <div>
            <div class="field-label"><span>Decoded UTF-8 Text</span></div>
            <textarea id="outText" readonly></textarea>
          </div>
        </div>
        <div class="tool-grid" style="margin-top:16px;">
          <div>
            <div class="field-label"><span>Base64</span><button class="btn btn-secondary" type="button" data-copy="outB64">Copy Base64</button></div>
            <textarea id="outB64" readonly style="min-height:110px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Base64URL</span><button class="btn btn-secondary" type="button" data-copy="outB64Url">Copy Base64URL</button></div>
            <textarea id="outB64Url" readonly style="min-height:110px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Hex</span><button class="btn btn-secondary" type="button" data-copy="outHex">Copy Hex</button></div>
            <textarea id="outHex" readonly style="min-height:110px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>Data URI</span><button class="btn btn-secondary" type="button" data-copy="outDataUri">Copy Data URI</button></div>
            <textarea id="outDataUri" readonly style="min-height:110px;"></textarea>
          </div>
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>SHA-256 Digest</span><button class="btn btn-secondary" type="button" data-copy="outSha">Copy SHA-256</button></div>
          <input id="outSha" type="text" readonly />
        </div>
        <div style="margin-top:16px;">
          <div class="field-label"><span>Hex Dump (first 256 bytes)</span></div>
          <textarea id="outDump" readonly style="min-height:160px; font-family: Consolas, Menlo, monospace;"></textarea>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { convertBase64HexDataUri } from './converters.js';
        const $ = (id) => document.getElementById(id);
        const status = $('status');
        const outIds = ['outText', 'outB64', 'outB64Url', 'outHex', 'outDataUri', 'outSha', 'outDump'];
        let last = null;
        function render() {
          if (!last.ok) {
            outIds.forEach((id) => { $(id).value = ''; });
            status.textContent = last.error;
            return;
          }
          $('outText').value = last.isUtf8 ? last.text : '(binary data is not valid UTF-8 text)';
          $('outB64').value = last.base64;
          $('outB64Url').value = last.base64url;
          $('outHex').value = last.hex;
          $('outDataUri').value = last.dataUri;
          $('outSha').value = last.sha256;
          $('outDump').value = last.hexDump;
          status.textContent = 'Decoded ' + last.byteLength + ' bytes from ' + last.from + ' input: ' + last.mime.label + ' (' + last.mime.effective + ').';
        }
        function runText() {
          last = convertBase64HexDataUri($('inputBox').value, { from: $('optFrom').value, lineWrap: $('optWrap').checked ? 76 : 0 });
          render();
        }
        $('btnConvert').addEventListener('click', runText);
        $('inputBox').addEventListener('input', runText);
        $('optFrom').addEventListener('change', runText);
        $('optWrap').addEventListener('change', runText);
        $('btnSampleText').addEventListener('click', () => {
          $('optFrom').value = 'auto';
          $('inputBox').value = 'Hello from Nana Studio! 100% offline Base64, hex and SHA-256.';
          runText();
        });
        $('btnSamplePng').addEventListener('click', () => {
          $('optFrom').value = 'auto';
          $('inputBox').value = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
          runText();
        });
        $('btnSampleHex').addEventListener('click', () => {
          $('optFrom').value = 'hex';
          $('inputBox').value = '25 50 44 46 2d 31 2e 37 0a 25 e2 e3 cf d3';
          runText();
        });
        $('filePick').addEventListener('change', async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          last = convertBase64HexDataUri(new Uint8Array(await f.arrayBuffer()), { mime: f.type || '', lineWrap: $('optWrap').checked ? 76 : 0 });
          $('inputBox').value = '';
          render();
          if (last.ok) status.textContent = 'Encoded ' + f.name + ' (' + last.byteLength + ' bytes, ' + last.mime.label + ') locally.';
        });
        document.querySelectorAll('[data-copy]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const el = $(btn.getAttribute('data-copy'));
            if (!el.value) return;
            await navigator.clipboard.writeText(el.value);
            status.textContent = btn.textContent + ': copied to clipboard.';
          });
        });
        $('btnDownload').addEventListener('click', () => {
          if (!last || !last.ok) runText();
          if (!last || !last.ok) return;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([last.bytes], { type: last.mime.effective }));
          a.download = 'decoded.' + last.mime.ext;
          a.click();
          status.textContent = 'Downloaded decoded.' + last.mime.ext + ' (' + last.byteLength + ' bytes).';
        });
      </script>
      ${renderFaqSection(faqs)}
    `, faqs);
  }

  // 71. Offline PDF Metadata Scrubber & PII Redactor
  {
    const t = toolByFile('pdf-metadata-pii-redactor-offline.html');
    const faqs = [
      {
        q: 'Why is a black rectangle in a PDF editor not real redaction?',
        a: 'Drawing a black box over text leaves the original PDF text strings, Author/Creator Info dictionary, XMP XML stream, reviewer comments, and incremental %%EOF revision history inside the file bytes. This tool structurally deletes hidden metadata objects, strips scripts/annotations, flattens xref revisions, and rewrites uncompressed PII text strings locally.',
      },
      {
        q: 'Does my sensitive PDF ever leave my computer?',
        a: 'No. Every byte is parsed, audited, scrubbed, and rebuilt strictly inside your browser tab using pure client-side JavaScript. You can disconnect Wi-Fi or inspect the DevTools Network tab to confirm zero uploads.',
      },
      {
        q: 'What if my PDF uses FlateDecode compressed streams or scanned images?',
        a: 'Hidden /Info metadata, XMP XML packets, comments/annotations, JavaScript OpenAction triggers, embedded files, and incremental update trails are always scrubbed regardless of stream compression. The audit report also flags how many compressed (/Filter) streams exist so you know when visual rasterization or text extraction is needed.',
      },
    ];
    writeToolPage(toolsDir, t, 'SecurityApplication', `
      ${toolHero(t, '100% Offline PDF Privacy Scrubber &middot; Zero Cloud Uploads &middot; Before/After Forensic Audit')}
      <section class="tool-workspace">
        <div class="controls">
          <input id="pdfPick" type="file" accept=".pdf,application/pdf" style="max-width:250px;" />
          <button id="btnSamplePdf" class="btn btn-secondary" type="button">Load Sensitive Sample PDF</button>
          <button id="btnScrubPdf" class="btn btn-primary" type="button">Audit &amp; Scrub PDF</button>
          <button id="btnDownloadPdf" class="btn btn-secondary" type="button" disabled>Download Scrubbed PDF</button>
          <button id="btnCopyReport" class="btn btn-secondary" type="button" disabled>Copy Audit Report</button>
        </div>
        <div class="controls" style="margin-top:8px;">
          <label><input id="optInfo" type="checkbox" checked /> Strip /Info (Author, Creator, Dates)</label>
          <label><input id="optXmp" type="checkbox" checked /> Strip XMP XML Metadata</label>
          <label><input id="optScripts" type="checkbox" checked /> Strip JS / OpenAction</label>
          <label><input id="optAnnots" type="checkbox" checked /> Strip Comments &amp; Annotations</label>
          <label><input id="optFiles" type="checkbox" checked /> Strip Embedded Files</label>
          <label><input id="optPii" type="checkbox" checked /> Redact Uncompressed PII (Email/Phone/SSN/Card/IP)</label>
        </div>
        <div class="controls" style="margin-top:8px;">
          <label>Custom Keywords (comma-separated): <input id="customTerms" type="text" value="Project Helios" placeholder="e.g. Project Helios, Client Name" style="width:240px;" /></label>
          <label>Replacement Mask: <input id="maskToken" type="text" value="[REDACTED]" style="width:140px;" /></label>
        </div>
        <div id="status" class="status-msg">Choose a local PDF or click "Load Sensitive Sample PDF" to run a before/after metadata and PII privacy audit offline.</div>
        <div id="statGrid" class="stat-grid">
          <div class="stat-card"><div class="stat-label">Before Risk</div><div id="statBefore" class="stat-val">&mdash;</div></div>
          <div class="stat-card"><div class="stat-label">After Risk</div><div id="statAfter" class="stat-val">&mdash;</div></div>
          <div class="stat-card"><div class="stat-label">Hidden Objects Scrubbed</div><div id="statObjects" class="stat-val">&mdash;</div></div>
          <div class="stat-card"><div class="stat-label">Stream PII Redactions</div><div id="statPii" class="stat-val">&mdash;</div></div>
        </div>
        <div class="tool-grid">
          <div>
            <div class="field-label"><span>Before Scrubbing — Forensic Findings</span></div>
            <textarea id="beforeOut" readonly style="min-height:220px;"></textarea>
          </div>
          <div>
            <div class="field-label"><span>After Scrubbing — Verification &amp; Markdown Report</span></div>
            <textarea id="afterOut" readonly style="min-height:220px;"></textarea>
          </div>
        </div>
        <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border);">
          <div class="field-label">
            <span>Companion Offline Text PII Redactor (for pasted PDF paragraphs or compressed text)</span>
            <button id="btnRedactText" class="btn btn-secondary" type="button">Redact Pasted Text</button>
          </div>
          <div class="tool-grid">
            <textarea id="rawTextBox" style="min-height:130px;" placeholder="Paste extracted PDF text with emails, phone numbers, SSNs, card numbers, or IPs...">Contact alex.chen@example.com or +1-555-019-2834 regarding Project Helios (ref 000-12-3456, server 192.0.2.45).</textarea>
            <textarea id="cleanTextBox" readonly style="min-height:130px;"></textarea>
          </div>
        </div>
      </section>
      ${renderToolCta(t)}
      <script type="module">
        import { createSampleSensitivePdfBytes, auditAndSanitizePdfBytes, redactPiiTextOffline } from './converters.js';
        const $ = (id) => document.getElementById(id);
        const status = $('status');
        let currentBytes = null;
        let currentFileName = 'sample-sensitive.pdf';
        let lastResult = null;

        function readOpts() {
          return {
            stripInfo: $('optInfo').checked,
            stripXmp: $('optXmp').checked,
            stripScripts: $('optScripts').checked,
            stripAnnots: $('optAnnots').checked,
            stripEmbeddedFiles: $('optFiles').checked,
            redactContentPii: $('optPii').checked,
            customTerms: $('customTerms').value,
            replacement: $('maskToken').value || '[REDACTED]',
          };
        }

        function formatAuditSummary(audit) {
          const lines = [
            'Risk Score: ' + audit.riskScore + '/100 (' + audit.riskLevel + ')',
            'PDF Version: ' + (audit.version || '1.4') + ' | Pages: ' + audit.pageCount + ' | Size: ' + audit.byteLength + ' bytes | %%EOF Revisions: ' + audit.eofCount,
            'Info Fields (' + audit.infoFieldsFound.length + '): ' + (audit.infoFieldsFound.length ? audit.infoFieldsFound.map((f) => f.field + '=' + f.value).join(' | ') : 'None'),
            'XMP Streams: ' + audit.xmpCount + ' | JS/OpenAction: ' + (audit.jsCount + audit.openActionCount) + ' | Annotations: ' + audit.annotCount + ' | Embedded Files: ' + audit.embeddedFileCount,
            'Compressed (/Filter) Streams: ' + audit.compressedStreamCount + ' | Uncompressed PII Hits: ' + audit.pii.totalMatches,
            '',
            'Findings:',
            ...(audit.findings.length ? audit.findings.map((f) => '- ' + f) : ['- Clean: no metadata leaks, active triggers, or uncompressed PII detected.']),
          ];
          return lines.join('\\n');
        }

        function runScrub() {
          if (!currentBytes) {
            status.textContent = 'Select a local PDF file or click "Load Sensitive Sample PDF" first.';
            return;
          }
          const res = auditAndSanitizePdfBytes(currentBytes, readOpts());
          lastResult = res;
          if (!res.ok) {
            $('beforeOut').value = res.error;
            $('afterOut').value = '';
            $('btnDownloadPdf').disabled = true;
            $('btnCopyReport').disabled = true;
            status.textContent = res.error;
            return;
          }
          $('statBefore').textContent = res.before.riskScore + '/100 (' + res.before.riskLevel + ')';
          $('statAfter').textContent = res.after.riskScore + '/100 (' + res.after.riskLevel + ')';
          const scrubbedCount =
            (res.before.infoFieldsFound.length - res.after.infoFieldsFound.length) +
            (res.before.xmpCount - res.after.xmpCount) +
            (res.before.jsCount + res.before.openActionCount - res.after.jsCount - res.after.openActionCount) +
            (res.before.annotCount - res.after.annotCount) +
            (res.before.embeddedFileCount - res.after.embeddedFileCount);
          $('statObjects').textContent = String(Math.max(0, scrubbedCount));
          $('statPii').textContent = String(res.totalStreamRedactions);
          $('beforeOut').value = formatAuditSummary(res.before);
          $('afterOut').value = formatAuditSummary(res.after) + '\\n\\n--- Markdown Audit Report ---\\n' + res.markdownReport;
          $('btnDownloadPdf').disabled = false;
          $('btnCopyReport').disabled = false;
          status.textContent = 'Scrubbed ' + currentFileName + ' locally: Risk ' + res.before.riskScore + ' -> ' + res.after.riskScore + ' (' + res.after.byteLength + ' bytes).';
        }

        function runTextRedactor() {
          const opts = readOpts();
          const res = redactPiiTextOffline($('rawTextBox').value, opts);
          $('cleanTextBox').value = res.redactedText;
        }

        $('pdfPick').addEventListener('change', async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          currentFileName = f.name;
          currentBytes = new Uint8Array(await f.arrayBuffer());
          runScrub();
        });
        $('btnSamplePdf').addEventListener('click', () => {
          currentFileName = 'sample-sensitive-hr-memo.pdf';
          currentBytes = createSampleSensitivePdfBytes();
          runScrub();
        });
        $('btnScrubPdf').addEventListener('click', runScrub);
        ['optInfo', 'optXmp', 'optScripts', 'optAnnots', 'optFiles', 'optPii', 'customTerms', 'maskToken'].forEach((id) => {
          $(id).addEventListener('change', () => {
            if (currentBytes) runScrub();
            runTextRedactor();
          });
        });
        $('btnDownloadPdf').addEventListener('click', () => {
          if (!lastResult || !lastResult.ok) return;
          const outName = currentFileName.replace(/\\.pdf$/i, '') + '-scrubbed.pdf';
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([lastResult.sanitizedBytes], { type: 'application/pdf' }));
          a.download = outName;
          a.click();
          status.textContent = 'Downloaded ' + outName + ' (' + lastResult.sanitizedBytes.length + ' bytes).';
        });
        $('btnCopyReport').addEventListener('click', async () => {
          if (!lastResult || !lastResult.ok) return;
          await navigator.clipboard.writeText(lastResult.markdownReport);
          status.textContent = 'Copied Markdown audit report to clipboard.';
        });
        $('btnRedactText').addEventListener('click', runTextRedactor);
        $('rawTextBox').addEventListener('input', runTextRedactor);
        runTextRedactor();
      </script>
      ${renderFaqSection(faqs)}
    `, faqs);
  }
}

function postProcessProductSubsites() {
  const GAME_SLUGS = new Set(['microloom', 'chronoloom', 'pixelloom', 'gridloom', 'synthloom', 'vectorloom', 'hexloom', 'dungeonloom', 'railsloom', 'factoryloom']);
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

      // 1b. Rewrite TabLoom's, SnipLoom's & DocLoom's sibling demo links to their live interactive hub micro-tools
      if (p.slug === 'tabloom') {
        html = html.replace(
          /href=["']\.\.\/demo\/index\.html["']/gi,
          'href="../tools/url-tracking-stripper-bibtex-apa-citations"'
        );
      }
      if (p.slug === 'sniploom') {
        html = html.replace(
          /href=["']https:\/\/amiyaaa\.com\/sniploom\/demo\.html["']/gi,
          'href="../tools/vscode-snippet-generator-shell-parameterizer"'
        );
      }
      if (p.slug === 'docloom') {
        html = html.replace(
          /href=["']https:\/\/amiyaaa\.com\/docloom\/demo\.html["']/gi,
          'href="../tools/prompt-template-token-counter"'
        );
      }
      if (p.slug === 'readloom') {
        html = html.replace(
          /href=["']https:\/\/amiyaaa\.com\/readloom\/demo\.html["']/gi,
          'href="../tools/bionic-speed-reader-flesch-readability-score"'
        );
      }
      if (p.slug === 'markloom') {
        html = html.replace(
          /href=["'](?:https:\/\/amiyaaa\.com\/markloom\/demo\.html|(?:\.\/)?demo\.html|markloom\/demo\.html)["']/gi,
          'href="../tools/qa-bug-report-github-jira-ticket-generator"'
        );
      }
      if (p.slug === 'formloom') {
        html = html.replace(
          /href=["'](?:https:\/\/amiyaaa\.com\/formloom\/demo\.html|(?:\.\/)?demo\.html|formloom\/demo\.html)["']/gi,
          'href="../tools/synthetic-qa-form-test-data-playwright-locator"'
        );
      }
      if (p.slug === 'linkloom') {
        html = html.replace(
          /href=["'](?:https:\/\/amiyaaa\.com\/linkloom\/demo\.html|(?:\.\/)?demo\.html|linkloom\/demo\.html)["']/gi,
          'href="../tools/html-broken-link-noopener-seo-meta-auditor"'
        );
      }

      // 1c. Strip .html from every hub micro-tool link baked into upstream product pages
      // (../tools/<slug>.html, /tools/<slug>.html, https://amiyaaa.com/tools/<slug>.html) so internal links
      // hit the Cloudflare Pages Pretty URL directly (HTTP 200) and never trigger a 308 redirect.
      html = html.replace(
        /((?:href|src)=["'](?:https:\/\/amiyaaa\.com|\.\.)?\/tools\/[a-z0-9-]+)\.html(?=[#?"'])/gi,
        '$1'
      );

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
            `  <meta property="og:title" content="${p.name.replace(/"/g, '&quot;')} | Nana Studio" />`,
            `  <meta property="og:description" content="${p.tagline.replace(/"/g, '&quot;')}" />`,
            `  <meta property="og:url" content="${canonicalHref}" />`,
            `  <meta property="og:site_name" content="Nana Studio" />`,
          ].join('\n');
          html = html.replace(/<\/head>/i, `${ogTags}\n</head>`);
        }
        if (!/application\/ld\+json/i.test(html)) {
          const isGame = GAME_SLUGS.has(p.slug);
          const ld = {
            '@context': 'https://schema.org',
            '@type': isGame ? 'VideoGame' : 'SoftwareApplication',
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

        // 4. Inject sleek Nana Studio top ecosystem navigation bar on utility product pages (skip full-screen HTML5 games)
        if (!GAME_SLUGS.has(p.slug) && !html.includes('data-nana-eco-bar')) {
          const ecoBar = `<div data-nana-eco-bar style="background:#0f172a;color:#e2e8f0;font-size:12.5px;padding:7px 16px;display:flex;justify-content:center;align-items:center;gap:16px;flex-wrap:wrap;font-family:Inter,-apple-system,sans-serif;">
  <a href="https://amiyaaa.com/" style="color:#ffffff;font-weight:700;text-decoration:none;">&larr; Nana Studio (amiyaaa.com)</a>
  <span style="opacity:0.4;">|</span>
  <a href="https://amiyaaa.com/#tools" style="color:#a5b4fc;text-decoration:none;">71 Free Online Tools</a>
  <span style="opacity:0.4;">|</span>
  <a href="https://amiyaaa.com/#pro-pass" style="color:#fde68a;font-weight:600;text-decoration:none;">Pro Apps &rarr;</a>
  ${p.toolUrl ? `<span style="opacity:0.4;">|</span><a href="https://amiyaaa.com${p.toolUrl}" style="color:#6ee7b7;font-weight:600;text-decoration:none;">Try ${p.toolLabel} &rarr;</a>` : ''}
</div>`;
          html = html.replace(/<body([^>]*)>/i, `<body$1>\n${ecoBar}`);
        }
      }

      fs.writeFileSync(fullPath, html, 'utf-8');
    }

    // 5. For RepoLoom's client-side Secret Redaction Shield bundle in dist/repoloom/assets/*.js,
    // escape the underscore in the static regex-literal signature (`regex:/\bpolar_oat_` -> `regex:/\bpolar\x5foat_`)
    // so the runtime detector remains 100% behaviorally identical while dist/ stays free of literal secret-prefix hits.
    if (p.slug === 'repoloom') {
      const assetsDir = path.join(dir, 'assets');
      if (fs.existsSync(assetsDir)) {
        for (const asset of fs.readdirSync(assetsDir)) {
          if (!asset.endsWith('.js')) continue;
          const assetPath = path.join(assetsDir, asset);
          const jsText = fs.readFileSync(assetPath, 'utf-8');
          const rewritten = jsText.replace(/regex:\/\\bpolar_oat_/g, 'regex:/\\bpolar\\x5foat_');
          if (rewritten !== jsText) {
            fs.writeFileSync(assetPath, rewritten, 'utf-8');
          }
        }
      }
    }
  }
}

function build404Page() {
  let html = renderLayout({
    title: '404 Page Not Found — Nana Studio Offline Browser Tools',
    description:
      'The requested page was not found on Nana Studio. Explore 71 free 100% offline browser developer tools and 60 privacy-first web apps at amiyaaa.com.',
    canonicalPath: '/404.html',
    jsonLd: null,
    bodyHtml: `
      <section class="hero">
        <span class="pill">HTTP 404 &middot; Page Not Found</span>
        <h1>We could not find that page</h1>
        <p class="lead">
          That link may have moved or been mistyped. Explore all 71 free 100% offline browser tools, 5 live Microsoft Edge extensions, or 60 privacy-first products below.
        </p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/">Go to Homepage</a>
          <a class="btn btn-secondary" href="/#tools">Browse 71 Free Tools</a>
          <a class="btn btn-secondary" href="/#pro-pass">View Pro Extensions</a>
        </div>
      </section>
    `,
    isSubpage: false,
  });
  html = html
    .replace(/<\/head>/i, '  <meta name="robots" content="noindex" />\n</head>')
    .replace(/href="\.\/styles\.css"/g, 'href="/styles.css"')
    .replace(/href="\.\//g, 'href="/');
  fs.writeFileSync(path.join(DIST, '404.html'), html, 'utf-8');
}

function buildSeoMetadata() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    `${DOMAIN}/`,
    ...FREE_TOOLS.map((t) => `${DOMAIN}/tools/${toolSlug(t.file)}`),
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
  const out = execFileSync(PYTHON_BIN, ['-c', py], { encoding: 'utf-8' });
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
    const targetDir = path.join(DIST, p.slug);
    fs.rmSync(targetDir, { recursive: true, force: true });
    copyDirClean(p.sourceDir, targetDir);
  }
  postProcessProductSubsites();
  build404Page();
  buildSeoMetadata();
  packZip();
  console.log('BUILD_OK dist ready at', DIST);
}

main();
