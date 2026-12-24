/**
 * Comprehensive verification suite for Nana Studio (amiyaaa.com):
 * 1. Real unit tests for all 10 pure JS converters in src/converters.mjs
 * 2. Full dist/ file completeness checks (root, 12 SEO tools, 7 product apps, sitemap/robots/IndexNow)
 * 3. Canonical SEO audit: 0 ken20030530.github.io leaks & 100% amiyaaa.com canonical coverage across all dist HTML files
 * 4. Zero broken internal relative links across hub and all 12 SEO tools
 * 5. Secret/token leak scan & flat-root ZIP integrity check
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  htmlOrTsvToCsvAndMarkdown,
  srtOrVttToMarkdown,
  cssToTailwind,
  cleanAiChatMarkdown,
  jsonToCsvAndMarkdown,
  csvOrTsvToMarkdownHtmlJson,
  formatYoutubeChaptersAndPrompt,
  pxToRemAndTailwind,
  svgToJsxAndDataUri,
  markdownToCleanHtml,
} from '../src/converters.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ZIP = path.join(ROOT, 'release', 'nana-studio-hub.zip');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS: ${name}`);
}

console.log('=== 1. All 10 Converter Unit Tests ===');
test('1. HTML table with colspan -> CSV (UTF-8 BOM + formula guard) & GFM Markdown', () => {
  const res = htmlOrTsvToCsvAndMarkdown(
    '<table><tr><th>Name</th><th colspan="2">Metrics</th></tr><tr><td>=SUM(A1)</td><td>100|ok</td><td>200</td></tr></table>'
  );
  assert.equal(res.headers.length, 3);
  assert.equal(res.rows.length, 1);
  assert.ok(res.csv.startsWith('\uFEFF'));
  assert.ok(res.csv.includes("'=SUM(A1)"));
  assert.ok(res.markdown.includes('100\\|ok'));
});

test('2. TSV input -> CSV & Markdown', () => {
  const res = htmlOrTsvToCsvAndMarkdown('A\tB\n1\t2\n3\t4');
  assert.deepEqual(res.headers, ['A', 'B']);
  assert.equal(res.rows.length, 2);
});

test('3. SRT/VTT subtitle -> deduplicated Obsidian YAML & timestamped Markdown', () => {
  const sample = `WEBVTT\n\n00:00:01.000 --> 00:00:03.000\n<i>Hello world</i>\n\n00:00:03.100 --> 00:00:05.000\nHello world\n\n00:01:05.000 --> 00:01:09.000\nSecond line`;
  const md = srtOrVttToMarkdown(sample, { includeTimestamps: true, format: 'obsidian', title: 'Demo' });
  assert.equal(md.cues.length, 2);
  assert.ok(md.output.includes('title: "Demo"'));
  assert.ok(md.output.includes('- **[01:05]** Second line'));
});

test('4. CSS declarations -> Tailwind classes & React JSX', () => {
  const res = cssToTailwind('.box { display: flex; align-items: center; gap: 12px; padding: 16px 24px; border-radius: 12px; color: #0f172a; }');
  assert.ok(res.classes.includes('flex'));
  assert.ok(res.classes.includes('gap-3'));
  assert.ok(res.classes.includes('rounded-xl'));
  assert.ok(res.jsxSnippet.includes('className="'));
});

test('5. AI chat Markdown cleaner strips UI noise, normalizes LaTeX, closes fences', () => {
  const dirty = 'You: Check \\(E=mc^2\\)\nChatGPT: \\[a^2+b^2=c^2\\]\nCopy code\n```js\nconsole.log(1)';
  const out = cleanAiChatMarkdown(dirty, { format: 'obsidian' });
  assert.ok(!out.toLowerCase().includes('copy code'));
  assert.ok(out.includes('$E=mc^2$'));
  assert.ok(out.includes('[!question]'));
});

test('6. Nested JSON -> flattened CSV & Markdown', () => {
  const res = jsonToCsvAndMarkdown(JSON.stringify([{ name: 'CellLoom', meta: { price: 9.99, tags: ['csv', 'xlsx'] } }]));
  assert.equal(res.error, '');
  assert.ok(res.headers.includes('meta.price'));
  assert.ok(res.markdown.includes('9.99'));
  assert.ok(res.csv.startsWith('\uFEFF'));
});

test('7. CSV/TSV -> Markdown, HTML <table> & typed JSON', () => {
  const res = csvOrTsvToMarkdownHtmlJson('Tool,Price,Local\nCellLoom,9.99,true');
  assert.ok(res.htmlTable.includes('<th>Tool</th>'));
  const arr = JSON.parse(res.jsonString);
  assert.equal(arr[0].Price, 9.99);
  assert.equal(arr[0].Local, true);
});

test('8. YouTube chapters -> ensures 00:00 Intro, clickable links & study prompt', () => {
  const res = formatYoutubeChaptersAndPrompt('0:40 Setup\n3:15 Deep Dive', 'https://www.youtube.com/watch?v=abc');
  assert.equal(res.count, 3);
  assert.ok(res.youtubeChapters.startsWith('00:00 Intro'));
  assert.ok(res.clickableMarkdown.includes('https://www.youtube.com/watch?v=abc&t=40s'));
  assert.ok(res.studyPrompt.includes('03:15 Deep Dive'));
});

test('9. CSS px -> rem & Tailwind scale converter', () => {
  const res = pxToRemAndTailwind('padding: 16px 24px; font-size: 14px;', 16);
  assert.equal(res.count, 3);
  assert.ok(res.convertedCss.includes('padding: 1rem 1.5rem;'));
  assert.ok(res.tableMarkdown.includes('text-sm'));
});

test('10. SVG -> minified SVG, Data URI & React TSX component', () => {
  const res = svgToJsxAndDataUri('<svg viewBox="0 0 24 24" stroke-width="2" class="ic"><path fill-rule="evenodd" d="M0 0"/></svg>', 'CheckIcon');
  assert.ok(res.jsxComponent.includes('strokeWidth="2"'));
  assert.ok(res.jsxComponent.includes('fillRule="evenodd"'));
  assert.ok(res.jsxComponent.includes('className="ic"'));
  assert.ok(res.dataUri.startsWith('data:image/svg+xml;charset=utf-8,'));
});

test('11. Markdown -> print-clean standalone HTML', () => {
  const html = markdownToCleanHtml('# Hello\n\n- Item **one**\n\n```js\nconst a = 1 < 2;\n```', 'academic');
  assert.ok(html.includes('<h1>Hello</h1>'));
  assert.ok(html.includes('<strong>one</strong>'));
  assert.ok(html.includes('1 &lt; 2'));
  assert.ok(html.includes('@media print'));
});

console.log('\n=== 2. Dist Completeness, SEO Canonicals & Link Checks ===');
const toolFiles = [
  'html-table-to-csv-markdown.html',
  'srt-vtt-to-markdown.html',
  'css-to-tailwind.html',
  'ai-chat-markdown-cleaner.html',
  'svg-to-png-webp-square-pad.html',
  'json-to-csv-excel-markdown.html',
  'csv-to-markdown-html-json.html',
  'youtube-timestamp-chapter-formatter.html',
  'px-to-rem-tailwind-scale.html',
  'svg-to-react-jsx-data-uri.html',
  'markdown-to-html-print-pdf.html',
  'image-compressor-resizer-offline.html',
];

const requiredFiles = [
  'index.html',
  'styles.css',
  'sitemap.xml',
  'robots.txt',
  '_headers',
  '8f4e2c9a1d7b6e3f5a0c8d2e4b6f9a1c.txt',
  'tools/converters.js',
  ...toolFiles.map((f) => `tools/${f}`),
  'cellloom/index.html',
  'cellloom/privacy.html',
  'tubeloom/index.html',
  'tubeloom/privacy.html',
  'styleloom/index.html',
  'styleloom/privacy.html',
  'chatloom/index.html',
  'chatloom/privacy.html',
  'assetloom/index.html',
  'assetloom/privacy.html',
  'vaultloom/index.html',
  'vaultloom/privacy.html',
  'microloom/index.html',
];

test('All required dist files (12 tools + 7 subsites + metadata) exist', () => {
  for (const rel of requiredFiles) {
    const full = path.join(DIST, rel);
    assert.ok(fs.existsSync(full), `Missing dist file: ${rel}`);
  }
  const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  assert.equal(locCount, 20, `Expected 20 canonical URLs in sitemap.xml, got ${locCount}`);
});

test('100% amiyaaa.com canonical coverage & 0 github.io leaks across all dist HTML', () => {
  const htmlFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  }
  walk(DIST);
  assert.ok(htmlFiles.length >= 30, `Expected >= 30 HTML files, found ${htmlFiles.length}`);
  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    const txt = fs.readFileSync(file, 'utf-8');
    assert.ok(!txt.includes('ken20030530.github.io'), `Stale github.io ref found in ${rel}`);
    assert.ok(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']https:\/\/amiyaaa\.com\//i.test(txt), `Missing amiyaaa.com canonical in ${rel}`);
  }
  // Verify live CWS install buttons exist on CellLoom & TubeLoom
  assert.ok(fs.readFileSync(path.join(DIST, 'cellloom', 'index.html'), 'utf-8').includes('jjoegflcmcjndalnihcnhngkdpoaifdd'));
  assert.ok(fs.readFileSync(path.join(DIST, 'tubeloom', 'index.html'), 'utf-8').includes('ncgebjbnmcfciaipjbalihhoblgjolln'));
});

test('Zero broken internal relative links across hub and all 12 SEO tools', () => {
  const pages = [path.join(DIST, 'index.html'), ...toolFiles.map((f) => path.join(DIST, 'tools', f))];
  for (const page of pages) {
    const html = fs.readFileSync(page, 'utf-8');
    const matches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)];
    for (const m of matches) {
      const target = m[1];
      if (/^(https?:|mailto:|#|data:)/i.test(target)) continue;
      const cleanPath = target.split('#')[0].split('?')[0];
      if (!cleanPath) continue;
      let resolved = path.resolve(path.dirname(page), cleanPath);
      if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
        resolved = path.join(resolved, 'index.html');
      }
      assert.ok(fs.existsSync(resolved), `Broken link "${target}" in ${path.relative(DIST, page)} -> ${resolved}`);
    }
  }
});

test('Zero secret/token patterns leaked in dist text files', () => {
  const secretRegex = /(polar_oat_|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z\-_]{25,}|sk-[A-Za-z0-9]{20,})/;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(html|js|mjs|css|xml|txt|json)$/i.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf-8');
        assert.ok(!secretRegex.test(text), `Potential secret pattern in ${full}`);
      }
    }
  }
  walk(DIST);
});

test('Flat-root release/nana-studio-hub.zip integrity (Cloudflare Pages Direct Upload ready)', () => {
  assert.ok(fs.existsSync(ZIP), 'Missing release/nana-studio-hub.zip');
  const size = fs.statSync(ZIP).size;
  assert.ok(size > 10000 && size < 20 * 1024 * 1024, `Unexpected zip size: ${size}`);
  const py = `
import zipfile
with zipfile.ZipFile(r"${ZIP}") as zf:
    names = zf.namelist()
assert "index.html" in names
assert "sitemap.xml" in names
assert "8f4e2c9a1d7b6e3f5a0c8d2e4b6f9a1c.txt" in names
assert "tools/image-compressor-resizer-offline.html" in names
assert not any("\\\\" in n for n in names)
assert not any(n.split("/")[-1].startswith(".") for n in names)
print(f"ZIP_VERIFIED entries={len(names)} bytes=${size}")
`;
  const out = execFileSync('python', ['-c', py], { encoding: 'utf-8' });
  console.log('   ', out.trim());
});

console.log(`\nVERIFY_ALL_PASSED (${passed} checks passed)`);
