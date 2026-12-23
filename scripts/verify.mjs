/**
 * Automated verification suite for Nana Studio (amiyaaa.com):
 * 1. Real unit tests for all 4 pure JS converters in src/converters.mjs
 * 2. Full dist/ file completeness checks (root, 5 SEO tools, 7 product apps, sitemap/robots)
 * 3. Zero broken internal relative links across generated HTML pages
 * 4. Secret/token leak scan across all dist text files
 * 5. Flat-root ZIP archive integrity check for Cloudflare Pages Direct Upload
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

console.log('=== 1. Converter Unit Tests ===');
test('HTML table with colspan -> CSV (UTF-8 BOM + formula guard) & GFM Markdown', () => {
  const res = htmlOrTsvToCsvAndMarkdown(
    '<table><tr><th>Name</th><th colspan="2">Metrics</th></tr><tr><td>=SUM(A1)</td><td>100|ok</td><td>200</td></tr></table>'
  );
  assert.equal(res.headers.length, 3);
  assert.equal(res.rows.length, 1);
  assert.ok(res.csv.startsWith('\uFEFF'), 'CSV should start with UTF-8 BOM');
  assert.ok(res.csv.includes("'=SUM(A1)"), 'CSV should guard formula injection');
  assert.ok(res.markdown.includes('100\\|ok'), 'Markdown should escape pipe');
});

test('TSV input -> CSV & Markdown', () => {
  const res = htmlOrTsvToCsvAndMarkdown('A\tB\n1\t2\n3\t4');
  assert.deepEqual(res.headers, ['A', 'B']);
  assert.equal(res.rows.length, 2);
  assert.ok(res.markdown.includes('| 1 | 2 |'));
});

test('SRT/VTT subtitle -> deduplicated Obsidian YAML & timestamped Markdown', () => {
  const sample = `WEBVTT

00:00:01.000 --> 00:00:03.000
<i>Hello world</i>

00:00:03.100 --> 00:00:05.000
Hello world

00:01:05.000 --> 00:01:09.000
Second line`;
  const md = srtOrVttToMarkdown(sample, { includeTimestamps: true, format: 'obsidian', title: 'Demo' });
  assert.equal(md.cues.length, 2, 'Duplicate adjacent cue should be stripped');
  assert.ok(md.output.includes('title: "Demo"'));
  assert.ok(md.output.includes('- **[01:05]** Second line'));
});

test('CSS declarations -> Tailwind classes & React JSX', () => {
  const res = cssToTailwind('.box { display: flex; align-items: center; gap: 12px; padding: 16px 24px; border-radius: 12px; color: #0f172a; }');
  assert.ok(res.classes.includes('flex'));
  assert.ok(res.classes.includes('items-center'));
  assert.ok(res.classes.includes('gap-3'));
  assert.ok(res.classes.includes('py-4'));
  assert.ok(res.classes.includes('px-6'));
  assert.ok(res.classes.includes('rounded-xl'));
  assert.ok(res.jsxSnippet.includes('className="'));
});

test('AI chat Markdown cleaner strips UI noise, normalizes LaTeX, closes fences', () => {
  const dirty = 'You: Check \\(E=mc^2\\)\nChatGPT: \\[a^2+b^2=c^2\\]\nCopy code\n```js\nconsole.log(1)';
  const out = cleanAiChatMarkdown(dirty, { format: 'obsidian' });
  assert.ok(!out.toLowerCase().includes('copy code'));
  assert.ok(out.includes('$E=mc^2$'));
  assert.ok(out.includes('$$'));
  assert.ok(out.includes('[!question]'));
  assert.ok(out.includes('[!abstract]'));
  const fences = out.match(/^> ```|^```/gm) || [];
  assert.equal(fences.length % 2, 0, 'Code fences must be balanced');
});

console.log('\n=== 2. Dist Completeness & Link Checks ===');
const requiredFiles = [
  'index.html',
  'styles.css',
  'sitemap.xml',
  'robots.txt',
  '_headers',
  'tools/converters.js',
  'tools/html-table-to-csv-markdown.html',
  'tools/srt-vtt-to-markdown.html',
  'tools/css-to-tailwind.html',
  'tools/ai-chat-markdown-cleaner.html',
  'tools/svg-to-png-webp-square-pad.html',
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

test('All required dist files exist', () => {
  for (const rel of requiredFiles) {
    const full = path.join(DIST, rel);
    assert.ok(fs.existsSync(full), `Missing dist file: ${rel}`);
  }
});

test('Zero broken internal relative links across hub and 5 SEO tools', () => {
  const pages = [
    path.join(DIST, 'index.html'),
    path.join(DIST, 'tools', 'html-table-to-csv-markdown.html'),
    path.join(DIST, 'tools', 'srt-vtt-to-markdown.html'),
    path.join(DIST, 'tools', 'css-to-tailwind.html'),
    path.join(DIST, 'tools', 'ai-chat-markdown-cleaner.html'),
    path.join(DIST, 'tools', 'svg-to-png-webp-square-pad.html'),
  ];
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
import zipfile, sys
with zipfile.ZipFile(r"${ZIP}") as zf:
    names = zf.namelist()
assert "index.html" in names, "index.html must be at ZIP root"
assert "sitemap.xml" in names, "sitemap.xml missing in ZIP"
assert "tools/html-table-to-csv-markdown.html" in names, "tools missing in ZIP"
assert not any("\\\\" in n for n in names), "Backslashes found in ZIP entries"
assert not any(n.split("/")[-1].startswith(".") for n in names), "Dotfiles found in ZIP"
print(f"ZIP_VERIFIED entries={len(names)} bytes=${size}")
`;
  const out = execFileSync('python', ['-c', py], { encoding: 'utf-8' });
  console.log('   ', out.trim());
});

console.log(`\nVERIFY_ALL_PASSED (${passed} checks passed)`);
