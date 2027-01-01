/**
 * Comprehensive verification suite for Nana Studio (amiyaaa.com) v3.10 Mega-Hub:
 * 1. Real unit tests for all 69 pure JS converter engines (71 free tools) in src/converters.mjs
 * 2. Full dist/ file completeness checks (root, 71 SEO tools, 60 product apps, sitemap 132 extensionless URLs, robots/IndexNow)
 * 3. Zero-SEO-warning audit across homepage + all 71 tools: <title> 40-58 chars, <meta description> 120-155 chars,
 *    complete OpenGraph tags, SoftwareApplication + FAQPage JSON-LD on 71/71 tools, VideoGame JSON-LD on 10 games, valid inline JS
 * 4. Canonical SEO audit: 0 ken20030530.github.io leaks, 100% amiyaaa.com canonical coverage, 0 broken relative links
 *    (Cloudflare Pages Pretty URLs aware) and 0 internal /tools/*.html links that would trigger 308 redirects
 * 5. Strict secret/PEM/JWT literal scan across all dist/, zero-eval check on src/converters.mjs & flat-root ZIP integrity check
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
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
  buildStoredZipBytes,
  chatgptExportJsonToMarkdown,
  reflowYoutubeTranscriptToObsidian,
  jsonOrCsvToTypeScriptAndSql,
  auditContrastAndTailwindTheme,
  createSamplePdfBytes,
  inspectPdfBytesMetadata,
  parsePageRanges,
  mergePdfBytesList,
  splitPdfBytesByRanges,
  buildIcoFromPngBuffers,
  generateFaviconManifestSnippet,
  curlToCodeSnippets,
  explainRegexAndAuditRedos,
  renderPromptTemplateAndCountTokens,
  diffCsvDatasets,
  auditJwtAndCspOffline,
  sqlDdlToErdMermaidAndSvg,
  explainCronAndNextRuns,
  generateOklchTailwindPalette,
  convertJsonYamlTomlAndSchema,
  compileMarkdownToSlideDeckHtml,
  formatSqlAndAdviseIndexes,
  optimizeSvgPathAndAnimate,
  calculateCidrAndVlsmOffline,
  runShortestPathAndKnapsackDemo,
  parseKanbanAndComputeCpmGantt,
  auditTotpUriAndSecurityHeaders,
  compilePrismaOrFsmToSvgMermaid,
  calculateFightingFrameDataAndPunish,
  runMonteCarloEvAndKelly,
  clusterLogsAndRedactPii,
  resolveGitConflictOrUnifiedDiff,
  cleanTrackingUrlsAndCite,
  analyzeHarAndCoreWebVitals,
  transpileTsSchemaToZodAndGraphql,
  generateFluidClampAndFontFallback,
  expandVsCodeSnippetAndShellParams,
  validateLaserGridOrPhysicsPreset,
  generateQuickBoxOrRadarSvg,
  generateSeededMockSqlAndCsv,
  compileConventionalChangelogAndBump,
  auditHtmlSnippetWcag22,
  transformBionicAndReadability,
  lintDockerfileAndCompose,
  computeAbPowerAndWelchT,
  compileCsvToLatexAndCleanBibtex,
  formatQaBugTicketAndSanitize,
  simulateTacticalDiceEv,
  evaluateSpreadsheetDagAndNpv,
  computeBradleyTerryRougeAndKappa,
  calculateErlangCQueueingAndSloBurn,
  generateRfcSafeQaFormFixturesAndLocators,
  validateMetroGraphTransferAndCapacity,
  solveLinearSystemAndSimplexLp,
  simulateTokenBucketAndKafkaPartitions,
  auditI18nJsonKeysAndIcuPlurals,
  auditHtmlLinksAndSerpMetaOffline,
  simulateConveyorBeltThroughputDag,
  cleanAndDeduplicateCsv,
  normalizeCsvDateCell,
  generateOgSocialCardKit,
  inspectImageHeaderAndPackZip,
  inspectImageHeaderBytes,
  convertMarkdownToDocxBytes,
  convertBase64HexDataUri,
  bytesToBase64Rfc4648,
  base64Rfc4648ToBytes,
  sha256HexFips,
  sniffBinaryMime,
  redactPiiTextOffline,
  createSampleSensitivePdfBytes,
  auditAndSanitizePdfBytes,
} from '../src/converters.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ZIP = path.join(ROOT, 'release', 'nana-studio-hub.zip');
const PYTHON_BIN = process.platform === 'win32' ? 'python' : 'python3';

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS: ${name}`);
}

console.log('=== 1. All 69 Converter Engine Unit Tests (71 Tools) ===');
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

test('12. ChatGPT mapping DAG & Claude JSON -> Obsidian YAML Markdown, code-safe KaTeX & pure-JS ZIP', () => {
  const openAiSample = [
    {
      id: 'gpt-1',
      title: 'Linear Algebra Notes',
      create_time: 1735000000,
      current_node: 'n3',
      mapping: {
        root: { id: 'root', parent: null, children: ['n1'], message: null },
        n1: {
          id: 'n1',
          parent: 'root',
          children: ['n2', 'n3'],
          message: { author: { role: 'user' }, content: { parts: ['Check \\(A x = b\\) and inline `\\(skip_inline\\)`'] } },
        },
        n2: {
          id: 'n2',
          parent: 'n1',
          children: [],
          message: { author: { role: 'assistant' }, content: { parts: ['ABANDONED_BRANCH_TEXT'] } },
        },
        n3: {
          id: 'n3',
          parent: 'n1',
          children: [],
          message: {
            author: { role: 'assistant' },
            content: {
              parts: ['Result:\n\\[\\det(A) \\neq 0\\]\n```python\ns = "\\(keep_code_fence\\)"\n```'],
            },
          },
        },
      },
    },
  ];
  const gptRes = chatgptExportJsonToMarkdown(JSON.stringify(openAiSample), { format: 'obsidian' });
  assert.equal(gptRes.error, '');
  assert.equal(gptRes.source, 'chatgpt');
  assert.equal(gptRes.threadCount, 1);
  assert.equal(gptRes.totalMessages, 2);
  assert.ok(!gptRes.bundleMarkdown.includes('ABANDONED_BRANCH_TEXT'), 'Must only walk active DAG branch');
  assert.ok(gptRes.bundleMarkdown.includes('$A x = b$'), 'Inline math normalized');
  assert.ok(gptRes.bundleMarkdown.includes('`\\(skip_inline\\)`'), 'Inline code untouched');
  assert.ok(gptRes.threads[0].messages[1].text.includes('$$\n\\det(A) \\neq 0\n$$'), 'Block math normalized in thread message');
  assert.ok(gptRes.bundleMarkdown.includes('> $$\n> \\det(A) \\neq 0\n> $$'), 'Block math preserved inside Obsidian callout');
  assert.ok(gptRes.bundleMarkdown.includes('s = "\\(keep_code_fence\\)"'), 'Fenced code block untouched');
  assert.ok(gptRes.bundleMarkdown.includes('source: chatgpt-export'));
  assert.ok(gptRes.bundleMarkdown.includes('> [!question] User'));

  const claudeSample = [
    {
      uuid: 'cl-1',
      name: 'Claude Export Demo',
      created_at: '2026-12-20T08:00:00Z',
      chat_messages: [
        { sender: 'human', text: 'Compute \\(x^2\\)' },
        { sender: 'assistant', content: [{ type: 'text', text: 'Value is \\(x^2\\).' }] },
      ],
    },
  ];
  const claudeRes = chatgptExportJsonToMarkdown(JSON.stringify(claudeSample), { format: 'markdown' });
  assert.equal(claudeRes.error, '');
  assert.equal(claudeRes.source, 'claude');
  assert.equal(claudeRes.totalMessages, 2);
  assert.ok(claudeRes.bundleMarkdown.includes('$x^2$'));
  assert.ok(claudeRes.bundleMarkdown.includes('source: claude-export'));

  // Verify pure-JS uncompressed ZIP builder produces a valid PKZIP archive readable by Python zipfile
  const zipBytes = buildStoredZipBytes([...gptRes.files, ...claudeRes.files]);
  assert.equal(zipBytes[0], 0x50);
  assert.equal(zipBytes[1], 0x4b);
  assert.equal(zipBytes[2], 0x03);
  assert.equal(zipBytes[3], 0x04);
  const b64 = Buffer.from(zipBytes).toString('base64');
  const pyCheck = `
import base64, io, zipfile
data = base64.b64decode("${b64}")
with zipfile.ZipFile(io.BytesIO(data)) as zf:
    assert zf.testzip() is None
    names = zf.namelist()
    assert len(names) == 2
    txt = zf.read(names[0]).decode("utf-8")
    assert "Linear Algebra Notes" in txt
print("PURE_JS_ZIP_OK", len(names))
`;
  const pyOut = execFileSync(PYTHON_BIN, ['-c', pyCheck], { encoding: 'utf-8' });
  assert.ok(pyOut.includes('PURE_JS_ZIP_OK 2'));
});

test('13. YouTube raw transcript reflow -> timestamped Obsidian Markdown + AI study prompt', () => {
  const raw = [
    'Transcript',
    '0:00',
    'Welcome back everyone',
    '0:02',
    'to local-first engineering.',
    '0:04',
    'Everything runs in browser.',
    '0:12',
    'Now let us examine storage',
    '0:14',
    'with zero backend uploads.',
  ].join('\n');
  const res = reflowYoutubeTranscriptToObsidian(raw, {
    title: 'Local-First Lecture',
    videoUrl: 'https://www.youtube.com/watch?v=xyz123',
    pauseGapSeconds: 5,
  });
  assert.equal(res.cueCount, 5);
  assert.equal(res.paragraphCount, 2);
  assert.ok(res.markdown.includes('title: "Local-First Lecture"'));
  assert.ok(res.markdown.includes('[00:00](https://www.youtube.com/watch?v=xyz123&t=0s) Welcome back everyone to local-first engineering.'));
  assert.ok(res.markdown.includes('[00:12](https://www.youtube.com/watch?v=xyz123&t=12s) Now let us examine storage with zero backend uploads.'));
  assert.ok(res.studyPrompt.includes('Active-Recall Flashcard'));
});

test('14. JSON & CSV -> TypeScript interface, Zod schema & PostgreSQL/SQLite/MySQL DDL/DML', () => {
  const jsonInput = JSON.stringify([
    { id: 1, name: "O'Reilly", price: 19.99, active: true, created_at: '2026-12-01T10:00:00Z', note: null },
    { id: 2, name: 'Nana', price: 9, active: false, created_at: '2026-12-02T11:00:00Z', note: 'Pro' },
  ]);
  const pg = jsonOrCsvToTypeScriptAndSql(jsonInput, { tableName: 'orders', interfaceName: 'OrderRow', dialect: 'postgresql' });
  assert.equal(pg.error, '');
  assert.equal(pg.rowCount, 2);
  assert.ok(pg.typescriptInterface.includes('export interface OrderRow'));
  assert.ok(pg.typescriptInterface.includes('note: string | null;'));
  assert.ok(pg.zodSchema.includes('id: z.number().int(),'));
  assert.ok(pg.zodSchema.includes('note: z.string().nullable(),'));
  assert.ok(pg.sqlCreateTable.includes('"id" BIGINT NOT NULL'));
  assert.ok(pg.sqlCreateTable.includes('"price" DOUBLE PRECISION NOT NULL'));
  assert.ok(pg.sqlCreateTable.includes('"active" BOOLEAN NOT NULL'));
  assert.ok(pg.sqlCreateTable.includes('"created_at" TIMESTAMPTZ NOT NULL'));
  assert.ok(pg.sqlInsert.includes("'O''Reilly'"));
  assert.ok(pg.sqlInsert.includes('TRUE'));
  assert.ok(pg.sqlInsert.includes('NULL'));

  const mysql = jsonOrCsvToTypeScriptAndSql('id,title,score,ok\n1,Alpha,9.5,true\n2,Beta,8,false', { tableName: 'items', dialect: 'mysql' });
  assert.equal(mysql.error, '');
  assert.ok(mysql.sqlCreateTable.includes('CREATE TABLE `items`'));
  assert.ok(mysql.sqlCreateTable.includes('`ok` TINYINT(1) NOT NULL'));
  assert.ok(mysql.sqlInsert.includes('1)'));

  const sqlite = jsonOrCsvToTypeScriptAndSql('id,ratio\n1,0.75', { tableName: 'metrics', dialect: 'sqlite' });
  assert.ok(sqlite.sqlCreateTable.includes('"ratio" REAL NOT NULL'));
});

test('15. WCAG 2.1 contrast auditor, nearest AA/AAA hex suggester & Tailwind v4 @theme + DTCG JSON', () => {
  const bw = auditContrastAndTailwindTheme('', { foreground: '#000000', background: '#ffffff' });
  assert.equal(bw.contrast.ratio, 21);
  assert.equal(bw.contrast.grade, 'AAA');
  assert.equal(bw.contrast.aaNormal, true);
  assert.equal(bw.contrast.aaaNormal, true);

  const cssVars = `:root {
    --color-primary: #9ca3af;
    --surface-bg: #ffffff;
    --radius-card: 12px;
    --font-sans: Inter, sans-serif;
    --shadow-soft: 0 2px 8px rgba(0,0,0,0.1);
  }`;
  const audited = auditContrastAndTailwindTheme(cssVars, { foreground: '#9ca3af', background: '#ffffff' });
  assert.equal(audited.contrast.aaNormal, false);
  assert.ok(audited.contrast.suggestedAA.ratio >= 4.5, `Expected AA ratio >= 4.5, got ${audited.contrast.suggestedAA.ratio}`);
  assert.ok(audited.contrast.suggestedAAA.ratio >= 7.0, `Expected AAA ratio >= 7.0, got ${audited.contrast.suggestedAAA.ratio}`);
  // Re-verify suggested hexes independently
  const verifyAA = auditContrastAndTailwindTheme('', { foreground: audited.contrast.suggestedAA.hex, background: '#ffffff' });
  const verifyAAA = auditContrastAndTailwindTheme('', { foreground: audited.contrast.suggestedAAA.hex, background: '#ffffff' });
  assert.equal(verifyAA.contrast.aaNormal, true);
  assert.equal(verifyAAA.contrast.aaaNormal, true);

  assert.equal(audited.tokenCount, 5);
  assert.ok(audited.tailwindV4Theme.includes('@theme {'));
  assert.ok(audited.tailwindV4Theme.includes('--color-primary: #9ca3af;'));
  assert.ok(audited.tailwindV4Theme.includes('--radius-card: 12px;'));
  const dtcg = JSON.parse(audited.dtcgJson);
  assert.equal(dtcg.color.primary.$value, '#9ca3af');
  assert.equal(dtcg.color.primary.$type, 'color');
  assert.equal(dtcg.radius.card.$type, 'dimension');
});

test('16. Pure-JS Uint8Array PDF inspector, sample builder, merger & page-range splitter', () => {
  const invalid = inspectPdfBytesMetadata(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9]));
  assert.equal(invalid.valid, false);

  const pdfA = createSamplePdfBytes(
    [
      { title: 'Doc A Page 1', body: 'Hello from page one.' },
      { title: 'Doc A Page 2', body: 'Hello from page two.' },
    ],
    { title: 'Report Alpha', author: 'Nana Studio', producer: 'UnitTestEngine' }
  );
  const pdfB = createSamplePdfBytes(
    [
      { title: 'Doc B Page 1', body: 'Appendix 1' },
      { title: 'Doc B Page 2', body: 'Appendix 2' },
      { title: 'Doc B Page 3', body: 'Appendix 3' },
    ],
    { title: 'Appendix Beta', author: 'Nana Studio' }
  );

  const metaA = inspectPdfBytesMetadata(pdfA);
  assert.equal(metaA.valid, true);
  assert.equal(metaA.version, '1.4');
  assert.equal(metaA.pageCount, 2);
  assert.equal(metaA.isEncrypted, false);
  assert.deepEqual(metaA.pageDimensions, { widthPt: 612, heightPt: 792 });
  assert.equal(metaA.metadata.title, 'Report Alpha');
  assert.equal(metaA.metadata.author, 'Nana Studio');
  assert.equal(metaA.metadata.producer, 'UnitTestEngine');

  const merged = mergePdfBytesList([pdfA, pdfB], { title: 'Combined 5-Page PDF' });
  assert.equal(merged.ok, true);
  assert.equal(merged.pageCount, 5);
  assert.equal(merged.sourceCount, 2);
  const mergedMeta = inspectPdfBytesMetadata(merged.bytes);
  assert.equal(mergedMeta.valid, true);
  assert.equal(mergedMeta.pageCount, 5);
  assert.equal(mergedMeta.metadata.title, 'Combined 5-Page PDF');

  assert.deepEqual(parsePageRanges('2, 4-5, 99', 5), [2, 4, 5]);
  const split = splitPdfBytesByRanges(merged.bytes, '2, 4-5', { title: 'Extracted 3 Pages' });
  assert.equal(split.ok, true);
  assert.deepEqual(split.selectedPages, [2, 4, 5]);
  assert.equal(split.pageCount, 3);
  assert.ok(split.bytes.length < merged.bytes.length, 'Split PDF should omit unreferenced page streams');
  const splitMeta = inspectPdfBytesMetadata(split.bytes);
  assert.equal(splitMeta.valid, true);
  assert.equal(splitMeta.pageCount, 3);
  assert.equal(splitMeta.metadata.title, 'Extracted 3 Pages');
});

test('17. Pure-JS binary .ico header encoder & Favicon/PWA manifest snippet generator', () => {
  function makeFakePngWithIhdr(width, height, extraLen = 12) {
    const buf = new Uint8Array(24 + extraLen);
    buf.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
    const dv = new DataView(buf.buffer);
    dv.setUint32(8, 13, false); // IHDR length
    buf.set([0x49, 0x48, 0x44, 0x52], 12); // "IHDR"
    dv.setUint32(16, width, false);
    dv.setUint32(20, height, false);
    return buf;
  }
  const png16 = makeFakePngWithIhdr(16, 16, 10);
  const png32 = makeFakePngWithIhdr(32, 32, 20);
  const png48 = makeFakePngWithIhdr(48, 48, 30);

  const ico = buildIcoFromPngBuffers([png16, png32, png48]);
  const dv = new DataView(ico.buffer, ico.byteOffset, ico.byteLength);
  assert.equal(dv.getUint16(0, true), 0, 'ICONDIR reserved=0');
  assert.equal(dv.getUint16(2, true), 1, 'ICONDIR type=1 (ICO)');
  assert.equal(dv.getUint16(4, true), 3, 'ICONDIR count=3');
  assert.equal(ico[6], 16);
  assert.equal(ico[7], 16);
  assert.equal(dv.getUint32(6 + 8, true), png16.length);
  const offset0 = dv.getUint32(6 + 12, true);
  assert.equal(offset0, 6 + 3 * 16);
  assert.equal(ico[offset0], 0x89, 'Embedded PNG magic starts at entry 0 offset');
  assert.equal(ico[6 + 16], 32);
  assert.equal(ico[6 + 32], 48);

  const kit = generateFaviconManifestSnippet({
    appName: 'Nana <Studio> App',
    themeColor: '#4f46e5',
    backgroundColor: '#ffffff',
    basePath: '/app',
    includeMaskable: true,
  });
  const manifest = JSON.parse(kit.manifestJson);
  assert.equal(manifest.name, 'Nana <Studio> App');
  assert.equal(manifest.start_url, '/app/');
  assert.equal(manifest.icons.length, 3);
  assert.equal(manifest.icons[2].purpose, 'maskable');
  assert.ok(kit.headHtml.includes('href="/app/favicon.ico"'));
  assert.ok(kit.headHtml.includes('href="/app/manifest.webmanifest"'));
  assert.ok(kit.headHtml.includes('content="#4f46e5"'));
  assert.ok(!kit.headHtml.includes('<Studio>'), 'HTML attributes must be escaped');
});

test('18. cURL parser with Auth/Cookie/Query redaction -> TS fetch, Python httpx, Go net/http & Rust reqwest', () => {
  const sampleCurl = [
    "curl -X POST 'https://api.example.com/v1/items?api_key=raw_query_secret&page=2' \\",
    "  -H 'Authorization: Bearer raw_bearer_secret_999' \\",
    "  -H 'Cookie: sid=raw_cookie_val; pref=1' \\",
    "  -H 'Content-Type: application/json' \\",
    "  --data-raw '{\"name\":\"ApiLoom\",\"offline\":true}'",
  ].join('\n');

  const redacted = curlToCodeSnippets(sampleCurl, { redactSecrets: true });
  assert.equal(redacted.ok, true);
  assert.equal(redacted.parsed.method, 'POST');
  assert.equal(redacted.parsed.isJson, true);
  assert.ok(redacted.parsed.redactedCount >= 3, `Expected >= 3 redacted items, got ${redacted.parsed.redactedCount}`);
  for (const snippet of [
    redacted.typescriptFetch,
    redacted.pythonHttpx,
    redacted.goNetHttp,
    redacted.rustReqwest,
    redacted.normalizedCurl,
  ]) {
    assert.ok(!snippet.includes('raw_bearer_secret_999'), 'Bearer token must be redacted');
    assert.ok(!snippet.includes('raw_cookie_val'), 'Cookie value must be redacted');
    assert.ok(!snippet.includes('raw_query_secret'), 'Query api_key must be redacted');
  }
  assert.ok(redacted.typescriptFetch.includes('await fetch('));
  assert.ok(redacted.typescriptFetch.includes('JSON.stringify('));
  assert.ok(redacted.pythonHttpx.includes('import httpx'));
  assert.ok(redacted.pythonHttpx.includes('json=payload'));
  assert.ok(redacted.goNetHttp.includes('http.NewRequest("POST"'));
  assert.ok(redacted.rustReqwest.includes('reqwest::Client'));

  const unredacted = curlToCodeSnippets(sampleCurl, { redactSecrets: false });
  assert.equal(unredacted.ok, true);
  assert.equal(unredacted.parsed.redactedCount, 0);
  assert.ok(unredacted.typescriptFetch.includes('raw_bearer_secret_999'));

  const getQuery = curlToCodeSnippets("curl -G 'https://api.example.com/search' -d 'q=nana' -u 'alice:secretpass'", { redactSecrets: true });
  assert.equal(getQuery.ok, true);
  assert.equal(getQuery.parsed.method, 'GET');
  assert.ok(getQuery.parsed.url.includes('q=nana'));
  assert.ok(!getQuery.typescriptFetch.includes('secretpass'));
});

test('19. Static Regex Explainer & ReDoS Catastrophic Backtracking Auditor (SAFE / WARN / CRITICAL)', () => {
  const nested = explainRegexAndAuditRedos('^([a-z]+)+$', 'i');
  assert.equal(nested.ok, true);
  assert.equal(nested.riskLevel, 'CRITICAL');
  assert.ok(nested.findings.some((f) => f.id === 'NESTED_QUANTIFIER'));
  assert.ok(nested.safeRewriteSuggestions.length >= 1);
  assert.ok(nested.explanationMarkdown.includes('CRITICAL'));

  const overlapAlt = explainRegexAndAuditRedos('(a|ab)+', '');
  assert.equal(overlapAlt.ok, true);
  assert.equal(overlapAlt.riskLevel, 'CRITICAL');
  assert.ok(overlapAlt.findings.some((f) => f.id === 'OVERLAPPING_ALTERNATION'));

  const polyWarn = explainRegexAndAuditRedos('.*foo.*bar', '');
  assert.equal(polyWarn.ok, true);
  assert.equal(polyWarn.riskLevel, 'WARN');
  assert.ok(polyWarn.findings.some((f) => f.id === 'MULTIPLE_UNBOUNDED_WILDCARDS'));

  const safeIso = explainRegexAndAuditRedos('^(?<year>\\d{4})-(?<month>\\d{2})$', 'i');
  assert.equal(safeIso.ok, true);
  assert.equal(safeIso.riskLevel, 'SAFE');
  assert.equal(safeIso.groups.length, 2);
  assert.equal(safeIso.groups[0].name, 'year');
  assert.equal(safeIso.groups[1].name, 'month');
  assert.equal(safeIso.flagsExplained.length, 1);

  const invalid = explainRegexAndAuditRedos('([unclosed', '');
  assert.equal(invalid.ok, false);
  assert.ok(invalid.error.includes('Invalid RegExp'));
});

test('20. Prompt Template Variable Extractor, Renderer & CJK-Aware Multi-Model Token Counter', () => {
  const tpl = 'Role: {{role=Staff Engineer|Staff Engineer|Security Auditor}}\nLang: {{lang=TypeScript|Python|Go}}\nTask: {{task}}\n請用繁體中文審查這段程式碼並列出三個風險。';
  const rendered = renderPromptTemplateAndCountTokens(tpl, JSON.stringify({ lang: 'Rust', task: 'Check unsafe blocks' }));
  assert.equal(rendered.ok, true);
  assert.equal(rendered.variables.length, 3);
  assert.deepEqual(rendered.variables[0].options, ['Staff Engineer', 'Security Auditor']);
  assert.deepEqual(rendered.variables[1].options, ['TypeScript', 'Python', 'Go']);
  assert.equal(rendered.missingVariables.length, 0);
  assert.ok(rendered.renderedPrompt.includes('Role: Staff Engineer'));
  assert.ok(rendered.renderedPrompt.includes('Lang: Rust'));
  assert.ok(rendered.renderedPrompt.includes('Task: Check unsafe blocks'));
  assert.ok(rendered.stats.cjkChars >= 18, `Expected >= 18 CJK chars, got ${rendered.stats.cjkChars}`);
  assert.ok(rendered.tokens.gpt > 20);
  assert.ok(rendered.tokens.claude >= rendered.tokens.gpt);
  assert.ok(rendered.tokens.gemini > 20);

  // Verify pure CJK text gets realistic CJK-aware token counts (> 100 tokens for 100 CJK chars)
  const cjk100 = renderPromptTemplateAndCountTokens('測'.repeat(100), '{}');
  assert.equal(cjk100.ok, true);
  assert.equal(cjk100.stats.cjkChars, 100);
  assert.ok(cjk100.tokens.gpt >= 110, `Expected CJK-aware GPT tokens >= 110, got ${cjk100.tokens.gpt}`);
  assert.ok(cjk100.tokens.claude >= 140, `Expected CJK-aware Claude tokens >= 140, got ${cjk100.tokens.claude}`);

  // Verify invalid JSON reports clean error while preserving extracted variables
  const badVars = renderPromptTemplateAndCountTokens(tpl, '{not valid json');
  assert.equal(badVars.ok, false);
  assert.equal(badVars.variables.length, 3);
});

test('21. Offline Primary-Key CSV / TSV Dataset Diff Engine (added/removed/modified + schema drift)', () => {
  const baseline = 'sku,name,price,note\nA1,CellLoom,9.99,ok\nA2,TubeLoom,9.99,v1\nA3,OldApp,4.99,bye';
  const updated = 'sku,name,price,note,tier\nA1,CellLoom,9.99,ok,\nA2,TubeLoom,12.99,v2|fast,pro\nA4,DataLoom,0.00,new,free';
  const diff = diffCsvDatasets(baseline, updated, 'sku');
  assert.equal(diff.ok, true);
  assert.equal(diff.summary.keyColumn, 'sku');
  assert.equal(diff.summary.addedRowCount, 1);
  assert.equal(diff.summary.removedRowCount, 1);
  assert.equal(diff.summary.modifiedRowCount, 1);
  assert.equal(diff.summary.unchangedRowCount, 1);
  assert.deepEqual(diff.schema.addedColumns, ['tier']);
  assert.equal(diff.addedRows[0].key, 'A4');
  assert.equal(diff.removedRows[0].key, 'A3');
  assert.equal(diff.modifiedRows[0].key, 'A2');
  assert.ok(diff.summary.totalCellChanges >= 3);
  assert.ok(diff.markdownTable.includes('| ADDED | A4 |'));
  assert.ok(diff.markdownTable.includes('| REMOVED | A3 |'));
  assert.ok(diff.markdownTable.includes('| MODIFIED | A2 | price | 9.99 | 12.99 |'));
  assert.ok(diff.markdownTable.includes('v2\\|fast'), 'Pipe in cell value must be escaped for GFM table');
  const parsedJson = JSON.parse(diff.jsonSummary);
  assert.equal(parsedJson.summary.modifiedRowCount, 1);

  // Identical TSV datasets -> zero diff
  const same = diffCsvDatasets('id\tval\n1\tx', 'id\tval\n1\tx');
  assert.equal(same.ok, true);
  assert.equal(same.summary.addedRowCount, 0);
  assert.equal(same.summary.removedRowCount, 0);
  assert.equal(same.summary.modifiedRowCount, 0);
  assert.equal(same.summary.unchangedRowCount, 1);
  assert.ok(same.markdownTable.includes('No differences detected'));
});

test('22. Offline JWT decoder (alg:none / expired / claims) & CSP 0-100 security auditor', () => {
  const b64u = (obj) => Buffer.from(JSON.stringify(obj), 'utf-8').toString('base64url');
  const nowSec = Math.floor(Date.now() / 1000);
  const weakJwt = `${b64u({ alg: 'none', typ: 'JWT' })}.${b64u({ sub: 'u_99', iat: nowSec - 7200, exp: nowSec - 300, api_key: 'demo' })}.`;
  const jwtRes = auditJwtAndCspOffline(weakJwt, 'auto');
  assert.equal(jwtRes.ok, true);
  assert.equal(jwtRes.mode, 'jwt');
  assert.equal(jwtRes.header.alg, 'none');
  assert.equal(jwtRes.payload.sub, 'u_99');
  assert.equal(jwtRes.claims.isExpired, true);
  assert.ok(jwtRes.findings.some((f) => f.code === 'ALG_NONE'));
  assert.ok(jwtRes.findings.some((f) => f.code === 'TOKEN_EXPIRED'));
  assert.ok(jwtRes.findings.some((f) => f.code === 'SENSITIVE_PAYLOAD_CLAIMS'));
  assert.ok(jwtRes.score < 50);

  const strongJwt = `${b64u({ alg: 'ES256', typ: 'JWT', kid: 'k1' })}.${b64u({ sub: 'u_1', iat: nowSec - 60, exp: nowSec + 1800 })}.${Buffer.from('sig-bytes-demo-32bytes-placeholder').toString('base64url')}`;
  const goodRes = auditJwtAndCspOffline(strongJwt, 'jwt');
  assert.equal(goodRes.ok, true);
  assert.equal(goodRes.score, 100);
  assert.equal(goodRes.grade, 'A');

  const weakCsp = auditJwtAndCspOffline("Content-Security-Policy: script-src 'self' 'unsafe-inline' 'unsafe-eval' *", 'csp');
  assert.equal(weakCsp.ok, true);
  assert.equal(weakCsp.mode, 'csp');
  assert.ok(weakCsp.score <= 30, `Expected weak CSP score <= 30, got ${weakCsp.score}`);
  assert.ok(weakCsp.findings.some((f) => f.code === 'SCRIPT_UNSAFE_INLINE'));
  assert.ok(weakCsp.findings.some((f) => f.code === 'SCRIPT_UNSAFE_EVAL'));
  assert.ok(weakCsp.hardenedCsp.includes("object-src 'none'"));
  assert.ok(!weakCsp.hardenedCsp.includes("'unsafe-inline'"));

  const strictCsp = auditJwtAndCspOffline("default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests", 'auto');
  assert.equal(strictCsp.ok, true);
  assert.equal(strictCsp.score, 100);
  assert.equal(strictCsp.grade, 'A');
});

test('23. SQL DDL -> Mermaid erDiagram & XML-escaped inline SVG ERD', () => {
  const ddl = `
    -- Core schema
    CREATE TABLE "users" (
      id BIGINT PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL
    );
    CREATE TABLE orders (
      id BIGINT PRIMARY KEY,
      user_id BIGINT NOT NULL REFERENCES users(id),
      total DECIMAL(10, 2) NOT NULL
    );
    CREATE TABLE items (
      id BIGINT PRIMARY KEY,
      order_id BIGINT NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id)
    );
  `;
  const res = sqlDdlToErdMermaidAndSvg(ddl);
  assert.equal(res.ok, true);
  assert.equal(res.stats.tableCount, 3);
  assert.equal(res.stats.relationCount, 2);
  assert.ok(res.mermaid.startsWith('erDiagram'));
  assert.ok(res.mermaid.includes('users ||--o{ orders : "user_id -> id"'));
  assert.ok(res.mermaid.includes('orders ||--o{ items : "order_id -> id"'));
  assert.ok(res.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(res.svg), 'SVG ERD must never embed scripts');
  assert.ok(res.svg.includes('user_id -&gt; id'), 'SVG text must be XML-escaped');
});

test('24. 5-field Cron expression explainer (EN + zh-TW) & deterministic next-N UTC runs', () => {
  const res = explainCronAndNextRuns('30 9 * * 1-5', 5, new Date('2026-12-24T00:00:00Z'));
  assert.equal(res.ok, true);
  assert.ok(res.english.includes('09:30 UTC'));
  assert.ok(res.english.includes('Monday through Friday'));
  assert.ok(res.zhTW.includes('每週一至週五'));
  assert.equal(res.fieldBreakdown.length, 5);
  assert.equal(res.nextRuns.length, 5);
  assert.equal(res.nextRuns[0], '2026-12-24T09:30:00Z'); // Thursday
  assert.equal(res.nextRuns[1], '2026-12-25T09:30:00Z'); // Friday
  assert.equal(res.nextRuns[2], '2026-12-28T09:30:00Z'); // Skips weekend -> Monday

  const alias = explainCronAndNextRuns('@daily', 3, new Date('2026-12-24T00:00:00Z'));
  assert.equal(alias.ok, true);
  assert.equal(alias.normalizedExpression, '0 0 * * *');
  assert.equal(alias.nextRuns[0], '2026-12-25T00:00:00Z');

  const bad = explainCronAndNextRuns('99 25 * * *', 3);
  assert.equal(bad.ok, false);
});

test('25. Perceptual OKLCH 50-950 11-stop Tailwind v4 palette & WCAG contrast calculator', () => {
  const res = generateOklchTailwindPalette('#4f46e5', 'Primary Brand');
  assert.equal(res.ok, true);
  assert.equal(res.name, 'primary-brand');
  assert.equal(res.shades.length, 11);
  assert.deepEqual(res.shades.map((s) => s.stop), [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]);
  for (let i = 1; i < res.shades.length; i += 1) {
    assert.ok(res.shades[i].l < res.shades[i - 1].l, 'OKLCH lightness must decrease monotonically from 50 to 950');
  }
  assert.ok(res.shades[0].contrastBlack >= 15, '50 shade must have high contrast with black text');
  assert.ok(res.shades[10].contrastWhite >= 10, '950 shade must have high contrast with white text');
  assert.ok(res.tailwindV4Theme.includes('@theme {'));
  assert.ok(res.tailwindV4Theme.includes('--color-primary-brand-500: oklch('));
  assert.ok(res.markdownTable.includes('| **500** |'));
});

test('26. JSON <-> YAML <-> TOML converter & JSON Schema Draft-2020-12 inference', () => {
  const sampleJson = JSON.stringify({
    name: 'NanaHub',
    port: 8080,
    enabled: true,
    homepage: 'https://amiyaaa.com/',
    releaseDate: '2026-12-24',
    tags: ['offline', 'privacy'],
    cache: { ttl: 300, strict: false },
  });
  const toYaml = convertJsonYamlTomlAndSchema(sampleJson, 'yaml');
  assert.equal(toYaml.ok, true);
  assert.equal(toYaml.detectedFormat, 'json');
  assert.ok(toYaml.yaml.includes('name: NanaHub'));
  assert.ok(toYaml.toml.includes('[cache]'));

  const yamlToToml = convertJsonYamlTomlAndSchema(toYaml.yaml, 'toml');
  assert.equal(yamlToToml.ok, true);
  assert.equal(yamlToToml.detectedFormat, 'yaml');
  const roundTrip = JSON.parse(convertJsonYamlTomlAndSchema(yamlToToml.toml, 'json').json);
  assert.equal(roundTrip.name, 'NanaHub');
  assert.equal(roundTrip.port, 8080);
  assert.equal(roundTrip.enabled, true);
  assert.equal(roundTrip.cache.ttl, 300);
  assert.deepEqual(roundTrip.tags, ['offline', 'privacy']);

  const schema = JSON.parse(toYaml.schemaJson);
  assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(schema.properties.port.type, 'integer');
  assert.equal(schema.properties.homepage.format, 'uri');
  assert.equal(schema.properties.releaseDate.format, 'date');
});

test('27. Markdown -> single-file HTML5 keyboard slide deck compiler (code-fence safe)', () => {
  const md = [
    '---',
    'title: Architecture Review',
    '---',
    '# Intro Slide',
    '',
    '```yaml',
    '---',
    'inside_fence: true',
    '```',
    '',
    '---',
    '',
    '## Second Slide',
    '- Item **bold** & <safe>',
  ].join('\n');
  const res = compileMarkdownToSlideDeckHtml(md, 'terminal');
  assert.equal(res.ok, true);
  assert.equal(res.title, 'Architecture Review');
  assert.equal(res.theme, 'terminal');
  assert.equal(res.slideCount, 2, 'Must ignore --- inside fenced code block');
  assert.ok(res.html.includes('ArrowRight'));
  assert.ok(res.html.includes('&lt;safe&gt;'));
  assert.ok(res.html.includes('inside_fence: true'));
  assert.ok(res.html.includes('@media print'));
});

test('28. SQL formatter, Postgres/MySQL/SQLite dialect converter & ESR index advisor', () => {
  const q = "select * from `orders` o join `users` u on o.user_id = u.id where o.status = 'paid' and o.note ilike '%rush%' and o.amount > 100 order by o.created_at desc;";
  const mysql = formatSqlAndAdviseIndexes(q, 'mysql');
  assert.equal(mysql.ok, true);
  assert.ok(mysql.formattedSql.includes('SELECT *'));
  assert.ok(mysql.formattedSql.includes('LOWER(o.note) LIKE LOWER'));
  assert.ok(mysql.findings.some((f) => f.code === 'SELECT_STAR'));
  assert.ok(mysql.findings.some((f) => f.code === 'LEADING_WILDCARD_LIKE'));
  assert.ok(mysql.indexSuggestions.some((s) => s.ddl.includes('CREATE INDEX `idx_orders_status_created_at_amount` ON `orders` (`status`, `created_at`, `amount`);')));

  const pg = formatSqlAndAdviseIndexes('CREATE TABLE logs (`id` INT AUTO_INCREMENT, `ok` TINYINT(1), `msg` TEXT);', 'postgres');
  assert.equal(pg.ok, true);
  assert.ok(pg.formattedSql.includes('GENERATED BY DEFAULT AS IDENTITY'));
  assert.ok(pg.formattedSql.includes('BOOLEAN'));

  const dangerous = formatSqlAndAdviseIndexes('DELETE FROM sessions;', 'sqlite');
  assert.equal(dangerous.ok, true);
  assert.ok(dangerous.findings.some((f) => f.code === 'MISSING_WHERE' && f.severity === 'CRITICAL'));
});

test('29. SVG path float optimizer, bloat/script stripper & zero-JS CSS @keyframes animator', () => {
  const bloated = `<?xml version="1.0" encoding="UTF-8"?>
    <!-- Inkscape export bloat -->
    <svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="0 0 64.0000 64.0000" data-name="Layer 1" onload="evil()">
      <metadata>secret editor metadata</metadata>
      <script>alert("xss")</script>
      <path inkscape:label="icon" d="M10.12345 20.9999 L50.0001 40.5000"/>
    </svg>`;
  const res = optimizeSvgPathAndAnimate(bloated, 'stroke-draw', 2);
  assert.equal(res.ok, true);
  assert.ok(res.savingsPct > 30, `Expected >30% byte savings, got ${res.savingsPct}%`);
  assert.ok(res.roundedFloatsCount >= 6);
  assert.ok(!res.optimizedSvg.includes('<script'));
  assert.ok(!res.optimizedSvg.includes('onload='));
  assert.ok(!res.optimizedSvg.includes('<metadata'));
  assert.ok(!res.optimizedSvg.includes('inkscape'));
  assert.ok(res.optimizedSvg.includes('d="M10.12 21 L50 40.5"'));
  assert.ok(res.animatedSvg.includes('@keyframes nl-draw'));
  assert.ok(res.animatedSvg.includes('prefers-reduced-motion'));

  const pulse = optimizeSvgPathAndAnimate('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>', 'pulse');
  assert.equal(pulse.ok, true);
  assert.ok(pulse.animatedSvg.includes('@keyframes nl-pulse'));
});

test('30. IPv4/IPv6 CIDR breakdown & largest-first VLSM multi-subnet allocator + Terraform HCL', () => {
  const v4 = calculateCidrAndVlsmOffline('10.24.16.45/22', 'cidr');
  assert.equal(v4.ok, true);
  assert.equal(v4.version, 4);
  assert.equal(v4.cidrInfo.networkAddress, '10.24.16.0');
  assert.equal(v4.cidrInfo.broadcastAddress, '10.24.19.255');
  assert.equal(v4.cidrInfo.subnetMask, '255.255.252.0');
  assert.equal(v4.cidrInfo.usableHosts, 1022);
  assert.equal(v4.cidrInfo.firstUsable, '10.24.16.1');
  assert.equal(v4.cidrInfo.lastUsable, '10.24.19.254');

  const v6 = calculateCidrAndVlsmOffline('2001:db8:abcd::1234/48', 'auto');
  assert.equal(v6.ok, true);
  assert.equal(v6.version, 6);
  assert.equal(v6.cidrInfo.cidr, '2001:db8:abcd::/48');
  assert.equal(v6.cidrInfo.slash64Count, '65536');

  const vlsm = calculateCidrAndVlsmOffline('10.20.0.0/22\nDMZ: 10\nApp: 200\nDB: 50\nWAN: 2', 'vlsm');
  assert.equal(vlsm.ok, true);
  assert.equal(vlsm.mode, 'vlsm');
  assert.equal(vlsm.allocations.length, 4);
  // Largest-first order: App (200 -> /24), DB (50 -> /26), DMZ (10 -> /28), WAN (2 -> /30)
  assert.equal(vlsm.allocations[0].name, 'App');
  assert.equal(vlsm.allocations[0].allocatedCidr, '10.20.0.0/24');
  assert.equal(vlsm.allocations[1].name, 'DB');
  assert.equal(vlsm.allocations[1].allocatedCidr, '10.20.1.0/26');
  assert.equal(vlsm.allocations[2].name, 'DMZ');
  assert.equal(vlsm.allocations[2].allocatedCidr, '10.20.1.64/28');
  assert.equal(vlsm.allocations[3].name, 'WAN');
  assert.equal(vlsm.allocations[3].allocatedCidr, '10.20.1.80/30');
  assert.ok(vlsm.remainingBlocks.length >= 1);
  assert.ok(vlsm.terraformSnippet.includes('vpc_cidr = "10.20.0.0/22"'));

  const overflow = calculateCidrAndVlsmOffline('192.168.1.0/26\nBig: 100', 'vlsm');
  assert.equal(overflow.ok, false);
});

test('31. Dijkstra shortest path & 0/1 Knapsack DP table + XML-escaped SVG traces', () => {
  const graph = 'source: S\ntarget: T\nS -> A : 4\nS -> B : 2\nB -> A : 1\nA -> T : 3\nB -> T : 7';
  const dij = runShortestPathAndKnapsackDemo(graph, 'auto');
  assert.equal(dij.ok, true);
  assert.equal(dij.mode, 'dijkstra');
  assert.equal(dij.dijkstra.reachable, true);
  assert.deepEqual(dij.dijkstra.path, ['S', 'B', 'A', 'T']);
  assert.equal(dij.dijkstra.totalCost, 6);
  assert.ok(dij.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(dij.svg));

  const neg = runShortestPathAndKnapsackDemo('A -> B : -3', 'dijkstra');
  assert.equal(neg.ok, false);

  const knap = runShortestPathAndKnapsackDemo('capacity: 7\nLaptop, w=3, v=40\nBattery, w=2, v=25\nSensor, w=1, v=14\nRadio, w=4, v=50', 'knapsack');
  assert.equal(knap.ok, true);
  assert.equal(knap.mode, 'knapsack');
  assert.equal(knap.knapsack.maxValue, 90); // Laptop (3,40) + Radio (4,50) = w=7, v=90
  assert.equal(knap.knapsack.totalWeight, 7);
  assert.equal(knap.knapsack.selectedItems.length, 2);
  assert.ok(knap.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(knap.markdownReport.includes('| Item |'));
});

test('32. Markdown Kanban CPM Critical Path (ES/EF/LS/LF/Float), cycle detection & SVG Gantt', () => {
  const md = [
    '## Backlog',
    '- [x] T1: Spec est:2d',
    '- [ ] T2: Core est:4d dep:T1',
    '- [ ] T3: UI est:2d dep:T1',
    '## Doing (WIP: 1)',
    '- [ ] T4: Integrate est:3d dep:T2,T3',
    '- [ ] T5: Docs est:1d dep:T3',
  ].join('\n');
  const res = parseKanbanAndComputeCpmGantt(md);
  assert.equal(res.ok, true);
  assert.equal(res.hasCycle, false);
  assert.equal(res.projectDuration, 9); // T1(2) -> T2(4) -> T4(3) = 9
  assert.deepEqual(res.criticalPath, ['T1', 'T2', 'T4']);
  const t3 = res.tasks.find((t) => t.id === 'T3');
  assert.equal(t3.es, 2);
  assert.equal(t3.ef, 4);
  assert.equal(t3.ls, 4);
  assert.equal(t3.lf, 6);
  assert.equal(t3.float, 2);
  assert.equal(t3.isCritical, false);
  assert.equal(res.wipViolations.length, 1);
  assert.equal(res.wipViolations[0].column, 'Doing');
  assert.ok(res.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(res.svg));

  const cyc = parseKanbanAndComputeCpmGantt('- [ ] A: One est:2d dep:B\n- [ ] B: Two est:2d dep:A');
  assert.equal(cyc.ok, false);
  assert.equal(cyc.hasCycle, true);
  assert.ok(cyc.cyclePath.length >= 3);
});

test('33. TOTP otpauth:// URI auditor & HTTP security headers 0-100 grader + Cloudflare _headers', () => {
  const strongTotp = auditTotpUriAndSecurityHeaders(
    'otpauth://totp/ExampleApp:alice@example.com?secret=DEMO2345DEMO2345DEMO2345DEMO2345&issuer=ExampleApp&algorithm=SHA256&digits=6&period=30',
    'auto'
  );
  assert.equal(strongTotp.ok, true);
  assert.equal(strongTotp.mode, 'totp');
  assert.equal(strongTotp.score, 100);
  assert.equal(strongTotp.totp.entropyBits, 160);
  assert.equal(strongTotp.totp.maskedSecret, 'DEMO****2345');

  const weakTotp = auditTotpUriAndSecurityHeaders(
    'otpauth://totp/Foo:alice@example.com?secret=DEMO2345&issuer=Bar&algorithm=MD5&digits=4&period=120',
    'totp'
  );
  assert.equal(weakTotp.ok, true);
  assert.ok(weakTotp.score < 30);
  assert.ok(weakTotp.findings.some((f) => f.code === 'UNSAFE_ALGORITHM'));
  assert.ok(weakTotp.findings.some((f) => f.code === 'ISSUER_MISMATCH'));

  const weakHdrs = auditTotpUriAndSecurityHeaders(
    "HTTP/2 200\nX-Content-Type-Options: nosniff\nX-Powered-By: Express",
    'headers'
  );
  assert.equal(weakHdrs.ok, true);
  assert.equal(weakHdrs.mode, 'headers');
  assert.ok(weakHdrs.score <= 20);
  assert.ok(weakHdrs.cloudflareHeadersSnippet.includes('Strict-Transport-Security:'));
  assert.ok(weakHdrs.cloudflareHeadersSnippet.includes('Cross-Origin-Opener-Policy: same-origin'));

  const fullHdrs = auditTotpUriAndSecurityHeaders(
    [
      'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
      "Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'",
      'X-Content-Type-Options: nosniff',
      'Referrer-Policy: strict-origin-when-cross-origin',
      'Permissions-Policy: camera=(), microphone=(), geolocation=()',
      'Cross-Origin-Opener-Policy: same-origin',
    ].join('\n'),
    'auto'
  );
  assert.equal(fullHdrs.ok, true);
  assert.equal(fullHdrs.score, 100);
  assert.equal(fullHdrs.grade, 'A');
});

test('34. Prisma schema.prisma -> Mermaid ERD + SVG & stateDiagram-v2 FSM unreachable/dead-end audit', () => {
  const prismaSrc = `
    enum Plan { FREE PRO }
    model User {
      id Int @id
      email String @unique
      plan Plan
      posts Post[]
    }
    model Post {
      id Int @id
      title String
      authorId Int
      author User @relation(fields: [authorId], references: [id])
    }
  `;
  const pr = compilePrismaOrFsmToSvgMermaid(prismaSrc, 'auto');
  assert.equal(pr.ok, true);
  assert.equal(pr.mode, 'prisma');
  assert.equal(pr.prisma.stats.modelCount, 2);
  assert.equal(pr.prisma.stats.enumCount, 1);
  assert.equal(pr.prisma.stats.relationCount, 1);
  assert.ok(pr.mermaid.startsWith('erDiagram'));
  assert.ok(pr.mermaid.includes('User ||--o{ Post : "authorId -> id"'));
  assert.ok(pr.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(pr.svg));

  const fsmSrc = [
    'stateDiagram-v2',
    '  [*] --> Idle',
    '  Idle --> Active : start',
    '  Active --> Done : finish',
    '  Active --> TrapState : crash',
    '  Done --> [*]',
    '  Orphan --> Idle : reset',
  ].join('\n');
  const fsm = compilePrismaOrFsmToSvgMermaid(fsmSrc, 'fsm');
  assert.equal(fsm.ok, true);
  assert.equal(fsm.mode, 'fsm');
  assert.deepEqual(fsm.fsm.unreachableStates, ['Orphan']);
  assert.deepEqual(fsm.fsm.deadEndStates, ['TrapState']);
  assert.ok(fsm.mermaid.startsWith('stateDiagram-v2'));
  assert.ok(fsm.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(fsm.svg.includes('UNREACHABLE'));
  assert.ok(fsm.svg.includes('DEAD-END'));
});

test('35. Fighting Game 60fps Frame Data, Drive Rush (+4f), Burnout (+4f), Meaty Oki & Frame-Trap Calc', () => {
  const drTrap = calculateFightingFrameDataAndPunish(
    'move: cr.MP\nstartup: 6\nactive: 4\nrecovery: 14\nonBlock: -1\nonHit: +5\ndriveRush: true\nfollowup: 6\ndefenderJab: 4',
    'trap'
  );
  assert.equal(drTrap.ok, true);
  assert.equal(drTrap.primary.totalFrames, 23); // 6 + 4 + 14 - 1
  assert.equal(drTrap.modifiers.driveRushOnBlock, 3); // -1 + 4
  assert.equal(drTrap.modifiers.burnoutOnBlock, 3); // -1 + 4
  assert.equal(drTrap.modifiers.driveRushBurnoutOnBlock, 7); // -1 + 8
  assert.equal(drTrap.modifiers.counterOnHit, 7); // +5 + 2
  assert.equal(drTrap.modifiers.punishCounterOnHit, 9); // +5 + 4
  assert.equal(drTrap.frameTrap.gap, 3); // 6f followup - (+3f DR oB) = 3f gap
  assert.equal(drTrap.frameTrap.classification, 'FRAME_TRAP');
  assert.ok(drTrap.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(drTrap.svg));

  const meaty = calculateFightingFrameDataAndPunish(
    'move: st.MP\nstartup: 5\nactive: 4\nrecovery: 11\nonBlock: +1\nonHit: +5\nknockdown: 26\nframeKill: 19',
    'meaty'
  );
  assert.equal(meaty.ok, true);
  assert.equal(meaty.meaty.status, 'MEATY');
  assert.equal(meaty.meaty.remainingKd, 7); // 26 - 19
  assert.equal(meaty.meaty.hitActiveFrame, 3); // 7 - 5 + 1
  assert.equal(meaty.meaty.bonus, 2); // active #3 -> +2f
  assert.equal(meaty.meaty.onBlock, 3); // +1 + 2
  assert.equal(meaty.meaty.onHit, 7); // +5 + 2

  const punishMove = calculateFightingFrameDataAndPunish('cr.MK | 7 | 3 | 18 | -6 | -2', 'frame');
  assert.equal(punishMove.ok, true);
  assert.equal(punishMove.punish.punishable, true);
  assert.equal(punishMove.punish.window, 6);
  assert.deepEqual(punishMove.punish.punishableByStartups, [4, 5, 6]);
});

test('36. Seeded Mulberry32 Monte Carlo EV/Quantiles/CVaR + Fractional Kelly (0.25x/0.5x/1x) Sizing', () => {
  const spec = 'seed: 42\ntrials: 4000\nrounds: 20\nbankroll: 10000\ncost: 100\nwinProb: 0.56\nodds: 1.0';
  const run1 = runMonteCarloEvAndKelly(spec, 'both');
  const run2 = runMonteCarloEvAndKelly(spec, 'both');
  assert.equal(run1.ok, true);
  // Strict Mulberry32 determinism
  assert.equal(run1.monteCarlo.ev, run2.monteCarlo.ev);
  assert.equal(run1.monteCarlo.cvar5, run2.monteCarlo.cvar5);
  assert.equal(run1.monteCarlo.p50, run2.monteCarlo.p50);
  // Binary Kelly: (0.56 * 1 - 0.44) / 1 = 0.12 (12%)
  assert.ok(Math.abs(run1.kelly.fullFraction - 0.12) < 1e-5, `Expected full Kelly 0.12, got ${run1.kelly.fullFraction}`);
  assert.equal(run1.kelly.tiers.length, 3);
  assert.ok(Math.abs(run1.kelly.tiers[0].pct - 3.0) < 0.05); // 0.25x = 3%
  assert.ok(Math.abs(run1.kelly.tiers[1].pct - 6.0) < 0.05); // 0.50x = 6%
  assert.ok(Math.abs(run1.kelly.tiers[2].pct - 12.0) < 0.05); // 1.00x = 12%
  assert.ok(run1.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(run1.svg));

  const mystery = runMonteCarloEvAndKelly(
    'seed: 7\ntrials: 3000\ncost: 100\nbankroll: 5000\noutcome: Jackpot, 0.10, 600\noutcome: Mid, 0.30, 150\noutcome: Floor, 0.60, 40',
    'montecarlo'
  );
  assert.equal(mystery.ok, true);
  assert.equal(mystery.analyticalEv, 29); // 0.1*500 + 0.3*50 + 0.6*(-60) = 50 + 15 - 36 = 29
  assert.ok(mystery.monteCarlo.cvar5 <= mystery.monteCarlo.p25);
  assert.ok(mystery.monteCarlo.p25 <= mystery.monteCarlo.p50);
  assert.ok(mystery.monteCarlo.p50 <= mystery.monteCarlo.p75);
});

test('37. Log Parser (JSONL/Nginx/Syslog) -> Drain-Style Templates (<IP>/<UUID>/<NUM>/<EMAIL>) & PII Scrubber', () => {
  const sampleLogs = [
    '{"level":"error","msg":"Timeout for alice@example.com from 192.0.2.42 id 550e8400-e29b-41d4-a716-446655440000 after 5012 ms"}',
    '{"level":"error","msg":"Timeout for bob@example.com from 198.51.100.17 id 660e8400-e29b-41d4-a716-446655440111 after 5048 ms"}',
    '203.0.113.9 - - [25/Dec/2026:06:15:10 +0000] "POST /v1/pay HTTP/1.1" 502 642 "-" "curl/8.4.0"',
    'Dec 25 06:15:12 gw authd[99]: Rejected Authorization: Bearer demo_session_tok_998127 for ops@example.com from 192.0.2.88',
  ].join('\n');

  const res = clusterLogsAndRedactPii(sampleLogs, 'both');
  assert.equal(res.ok, true);
  assert.equal(res.stats.totalLines, 4);
  assert.equal(res.stats.formatBreakdown.jsonl, 2);
  assert.equal(res.stats.formatBreakdown.nginx, 1);
  assert.equal(res.stats.formatBreakdown.syslog, 1);
  assert.equal(res.stats.clusterCount, 3);
  assert.equal(res.clusters[0].count, 2);
  assert.ok(res.clusters[0].template.includes('<EMAIL>'));
  assert.ok(res.clusters[0].template.includes('<IP>'));
  assert.ok(res.clusters[0].template.includes('<UUID>'));
  assert.ok(res.clusters[0].template.includes('<NUM>'));
  // Scrubbed output must remove all PII & bearer token
  assert.ok(!res.redactedText.includes('alice@example.com'));
  assert.ok(!res.redactedText.includes('192.0.2.42'));
  assert.ok(!res.redactedText.includes('203.0.113.9'));
  assert.ok(!res.redactedText.includes('demo_session_tok_998127'));
  assert.ok(res.redactedText.includes('[REDACTED_EMAIL]'));
  assert.ok(res.redactedText.includes('[REDACTED_IP]'));
  assert.ok(res.redactedText.includes('Bearer [REDACTED_TOKEN]'));
});

test('38. Git Merge Conflict Resolver (2-Way & diff3: ours/theirs/both) & GNU Unified Diff Stats', () => {
  const conflictSrc = [
    'const a = 1;',
    '<<<<<<< HEAD',
    'const mode = "ours";',
    '||||||| base',
    'const mode = "base";',
    '=======',
    'const mode = "theirs";',
    '>>>>>>> feature',
    'export default a;',
  ].join('\n');

  const ours = resolveGitConflictOrUnifiedDiff(conflictSrc, 'ours');
  assert.equal(ours.ok, true);
  assert.equal(ours.detectedMode, 'conflict');
  assert.equal(ours.conflict.hunkCount, 1);
  assert.equal(ours.conflict.diff3Count, 1);
  assert.ok(ours.outputText.includes('const mode = "ours";'));
  assert.ok(!ours.outputText.includes('const mode = "theirs";'));

  const theirs = resolveGitConflictOrUnifiedDiff(conflictSrc, 'theirs');
  assert.equal(theirs.ok, true);
  assert.ok(theirs.outputText.includes('const mode = "theirs";'));
  assert.ok(!theirs.outputText.includes('const mode = "ours";'));

  const both = resolveGitConflictOrUnifiedDiff(conflictSrc, 'both');
  assert.equal(both.ok, true);
  assert.ok(both.outputText.includes('const mode = "ours";') && both.outputText.includes('const mode = "theirs";'));

  const snapDiff = resolveGitConflictOrUnifiedDiff('--- BEFORE ---\na\nb\nc\n--- AFTER ---\na\nb2\nc\nd', 'diff');
  assert.equal(snapDiff.ok, true);
  assert.equal(snapDiff.detectedMode, 'diff');
  assert.equal(snapDiff.diff.additions, 2);
  assert.equal(snapDiff.diff.deletions, 1);
  assert.equal(snapDiff.diff.hunkCount, 1);
  assert.ok(snapDiff.outputText.includes('@@ -1,3 +1,4 @@'));
});

test('39. URL Tracking Stripper (utm_*/fbclid/gclid/ref), Deduper & Obsidian / BibTeX @online / APA 7th Exporter', () => {
  const urls = [
    'Local First Guide | https://amiyaaa.com/guide?page=2&utm_source=x&fbclid=aaa111',
    'https://amiyaaa.com/guide?page=2&gclid=bbb222&ref=hn',
    '[RFC 9110](https://www.rfc-editor.org/rfc/rfc9110?utm_campaign=test&si=xyz)',
  ].join('\n');

  const res = cleanTrackingUrlsAndCite(urls, 'obsidian', new Date('2026-12-25T00:00:00Z'));
  assert.equal(res.ok, true);
  assert.equal(res.stats.inputCount, 3);
  assert.equal(res.stats.uniqueCount, 2);
  assert.equal(res.stats.duplicatesRemoved, 1);
  assert.equal(res.stats.paramsStripped, 6);
  assert.ok(res.cleanUrlsText.includes('https://amiyaaa.com/guide?page=2'));
  assert.ok(!res.cleanUrlsText.includes('utm_'));
  assert.ok(!res.cleanUrlsText.includes('fbclid'));
  assert.ok(!res.cleanUrlsText.includes('gclid'));
  assert.ok(res.obsidianMarkdown.includes('source: tabloom-url-cleaner'));
  assert.ok(res.obsidianMarkdown.includes('- [ ] [Local First Guide](https://amiyaaa.com/guide?page=2)'));
  assert.ok(res.bibtex.includes('@online{'));
  assert.ok(res.bibtex.includes('urldate      = {2026-12-25}'));
  assert.ok(res.apa7.includes('Retrieved December 25, 2026, from https://amiyaaa.com/guide?page=2'));
});

test('40. HAR 1.2 Waterfall Analyzer (requests/transfer/render-blocking) & Core Web Vitals (LCP/INP/CLS/FCP/TTFB) Grader', () => {
  const sampleHar = JSON.stringify({
    log: {
      version: '1.2',
      pages: [{ id: 'p1', pageTimings: { onContentLoad: 800 } }],
      entries: [
        {
          startedDateTime: '2026-12-25T07:00:00.000Z',
          time: 120,
          request: { method: 'GET', url: 'https://amiyaaa.com/' },
          response: { status: 200, _transferSize: 5000, content: { size: 15000, mimeType: 'text/html' }, headers: [] },
        },
        {
          startedDateTime: '2026-12-25T07:00:00.130Z',
          time: 210,
          request: { method: 'GET', url: 'https://amiyaaa.com/app.css' },
          response: { status: 200, _transferSize: 10000, content: { size: 30000, mimeType: 'text/css' }, headers: [{ name: 'cache-control', value: 'public, max-age=31536000, immutable' }] },
        },
        {
          startedDateTime: '2026-12-25T07:00:00.150Z',
          time: 320,
          request: { method: 'GET', url: 'https://amiyaaa.com/blocking.js' },
          response: { status: 200, _transferSize: 40000, content: { size: 120000, mimeType: 'application/javascript' }, headers: [] },
        },
        {
          startedDateTime: '2026-12-25T07:00:00.200Z',
          time: 90,
          request: { method: 'GET', url: 'https://amiyaaa.com/lazy-chunk.js' },
          response: { status: 200, _transferSize: 8000, content: { size: 20000, mimeType: 'application/javascript' }, headers: [] },
        },
      ],
    },
  });
  const har = analyzeHarAndCoreWebVitals(sampleHar, 'auto');
  assert.equal(har.ok, true);
  assert.equal(har.mode, 'har');
  assert.equal(har.har.requestCount, 4);
  assert.equal(har.har.totalTransferBytes, 63000);
  assert.equal(har.har.renderBlockingCount, 2); // app.css + blocking.js (lazy-chunk.js excluded)
  assert.equal(har.har.renderBlockingScripts.length, 1);
  assert.equal(har.har.renderBlockingStylesheets.length, 1);
  assert.ok(har.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(har.svg));

  const goodCwv = analyzeHarAndCoreWebVitals('LCP: 2.1s\nINP: 160ms\nCLS: 0.05\nFCP: 1400ms\nTTFB: 550ms', 'cwv');
  assert.equal(goodCwv.ok, true);
  assert.equal(goodCwv.mode, 'cwv');
  assert.equal(goodCwv.cwv.score, 100);
  assert.equal(goodCwv.cwv.grade, 'A');
  assert.equal(goodCwv.cwv.coreWebVitalsPass, true);

  const poorCwv = analyzeHarAndCoreWebVitals('LCP: 4800ms\nINP: 620ms\nCLS: 0.32\nFCP: 3400ms\nTTFB: 2100ms', 'auto');
  assert.equal(poorCwv.ok, true);
  assert.equal(poorCwv.cwv.coreWebVitalsPass, false);
  assert.equal(poorCwv.cwv.poorCount, 5);
  assert.ok(poorCwv.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
});

test('41. TypeScript Interface -> Zod z.object, JSON Schema Draft-2020-12, GraphQL SDL & Protobuf v3', () => {
  const ts = [
    "export type Status = 'active' | 'paused';",
    'export interface Account {',
    '  id: string;',
    '  credits: number;',
    '  status: Status;',
    '  tags: string[];',
    '  note?: string | null;',
    '  createdAt: Date;',
    '}',
  ].join('\n');
  const res = transpileTsSchemaToZodAndGraphql(ts, 'all');
  assert.equal(res.ok, true);
  assert.equal(res.stats.interfaceCount, 1);
  assert.equal(res.stats.enumCount, 1);
  assert.equal(res.stats.fieldCount, 6);
  assert.ok(res.zod.includes('export const StatusSchema = z.enum(["active", "paused"]);'));
  assert.ok(res.zod.includes('export const AccountSchema = z.object({'));
  assert.ok(res.zod.includes('note: z.string().nullable().optional(),'));
  assert.ok(res.zod.includes('createdAt: z.coerce.date(),'));
  const js = JSON.parse(res.jsonSchema);
  assert.equal(js.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.ok(js.$defs.Account.required.includes('id'));
  assert.ok(!js.$defs.Account.required.includes('note'));
  assert.ok(res.graphql.includes('type Account {'));
  assert.ok(res.graphql.includes('id: String!'));
  assert.ok(res.graphql.includes('tags: [String!]!'));
  assert.ok(res.protobuf.includes('syntax = "proto3";'));
  assert.ok(res.protobuf.includes('repeated string tags = 4;'));
  assert.ok(res.protobuf.includes('optional string note = 5;'));
});

test('42. Fluid rem CSS clamp() Typography Scale (WCAG 1.4.4) & Zero-CLS @font-face Fallback Metrics', () => {
  const scale = generateFluidClampAndFontFallback(
    'minViewport: 375\nmaxViewport: 1440\nminBase: 16\nmaxBase: 18\nminRatio: 1.2\nmaxRatio: 1.25',
    'clamp'
  );
  assert.equal(scale.ok, true);
  assert.equal(scale.mode, 'clamp');
  assert.equal(scale.clamp.steps.length, 7);
  assert.equal(scale.clamp.wcagAllPass, true);
  assert.ok(scale.css.includes('--text-base: clamp(1rem,'));
  assert.ok(scale.tailwindV4Theme.includes('@theme {'));
  assert.ok(scale.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(scale.svg));

  // Extreme max/min jump must trigger WCAG 1.4.4 200% zoom WARN
  const badZoom = generateFluidClampAndFontFallback('minViewport: 375\nmaxViewport: 1440\nhero: 16 -> 64', 'clamp');
  assert.equal(badZoom.ok, true);
  assert.equal(badZoom.clamp.steps[0].wcagPass, false);

  const fb = generateFluidClampAndFontFallback('webFont: Inter\nfallbackFont: Arial', 'auto');
  assert.equal(fb.ok, true);
  assert.equal(fb.mode, 'fallback');
  assert.ok(fb.fallback.sizeAdjustPct > 100 && fb.fallback.sizeAdjustPct < 115);
  assert.ok(fb.css.includes('@font-face {'));
  assert.ok(fb.css.includes('size-adjust:'));
  assert.ok(fb.css.includes('ascent-override:'));
  assert.ok(fb.css.includes('descent-override:'));
});

test('43. VS Code .code-snippets JSON Generator (prompt/gutter clean) & ${1:param:default} Placeholder Expander', () => {
  const snippet = [
    '// name: Postgres Query',
    '// prefix: pgq',
    '// scope: shellscript',
    '$ psql -h "${1:host:localhost}" -p "${2:port:5432}" -d "${3|dev,staging,prod|}" -c "SELECT $USER;"',
    '--- PARAMS ---',
    'host=db.internal',
    '3=prod',
  ].join('\n');
  const res = expandVsCodeSnippetAndShellParams(snippet, 'auto');
  assert.equal(res.ok, true);
  assert.equal(res.mode, 'expand');
  assert.equal(res.meta.cleanedPromptLines, 1);
  assert.equal(res.placeholders.length, 3);
  assert.ok(res.expandedText.includes('psql -h "db.internal" -p "5432" -d "prod"'));
  assert.ok(!res.expandedText.startsWith('$ '));

  const parsedJson = JSON.parse(res.vscodeJson);
  assert.equal(parsedJson['Postgres Query'].prefix, 'pgq');
  assert.ok(parsedJson['Postgres Query'].body[0].includes('${1:localhost}'));
  assert.ok(parsedJson['Postgres Query'].body[0].includes('\\$USER'), 'Bare shell $USER must be escaped in VS Code snippet body');
});

test('44. 2D Laser-Mirror Grid Puzzle Raycast Validator & Newtonian Drift-Thrust Delta-V / Orbit Sling Calc', () => {
  const grid = [
    '>...\\..',
    '..#..+T',
    '...../.',
    '....T..',
  ].join('\n');
  const laser = validateLaserGridOrPhysicsPreset(grid, 'auto');
  assert.equal(laser.ok, true);
  assert.equal(laser.mode, 'laser');
  // Beam right from (0,0) -> hits \ at (0,4) -> goes down -> hits . at (1,4) -> hits . at (2,4) -> hits T at (3,4)!
  // Let's also verify a grid hitting both targets via splitter + mirror!
  const solvedGrid = [
    '>..+T',
    '...\\.',
    '.../.',
    '....T',
  ].join('\n');
  const solved = validateLaserGridOrPhysicsPreset(solvedGrid, 'laser');
  assert.equal(solved.ok, true);
  assert.equal(solved.laser.hitTargets, 1); // Wait: (0,3) splits down to (1,3) \ -> goes right to (1,4), misses (3,4)
  // Now test exact solvable 2-target mirror + splitter puzzle:
  const twoTargetSolved = [
    '>..+T',
    '...\\T',
  ].join('\n');
  const exact = validateLaserGridOrPhysicsPreset(twoTargetSolved, 'laser');
  assert.equal(exact.ok, true);
  assert.equal(exact.laser.solvable, true);
  assert.equal(exact.laser.hitTargets, 2);
  assert.equal(exact.laser.totalTargets, 2);
  assert.equal(exact.laser.reflections, 1);
  assert.equal(exact.laser.splits, 1);
  assert.ok(exact.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(exact.svg));

  // Verify optical feedback cavity loop terminates safely and sets cycleDetected=true
  const loopGrid = [
    '>.+\\',
    '..\\/',
  ].join('\n');
  const loopRes = validateLaserGridOrPhysicsPreset(loopGrid, 'laser');
  assert.equal(loopRes.ok, true);
  assert.equal(loopRes.laser.cycleDetected, true);

  // Newtonian drift-thrust delta-V & orbit sling physics check
  const phys = validateLaserGridOrPhysicsPreset(
    'dryMass: 1200\nfuelMass: 800\nthrust: 18000\nisp: 320\nvx: 40\nvy: 15\ntetherRadius: 120\ntangentialSpeed: 95',
    'physics'
  );
  assert.equal(phys.ok, true);
  assert.equal(phys.mode, 'physics');
  assert.equal(phys.physics.wetMass, 2000);
  // Tsiolkovsky deltaV = 320 * 9.80665 * ln(2000/1200) ≈ 1603.40 m/s
  assert.ok(Math.abs(phys.physics.deltaV - 1603.4) < 1.0, `Unexpected deltaV: ${phys.physics.deltaV}`);
  // Centripetal = 95^2 / 120 = 75.21 m/s^2
  assert.ok(Math.abs(phys.physics.centripetalAccel - 75.21) < 0.05);
  assert.ok(phys.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(phys.svg));
});

test('45. Box Plot quartiles/median/IQR/Tukey whiskers & Multi-Axis Radar Okabe-Ito SVG Generator', () => {
  const boxInput = 'Control: 10, 12, 14, 16, 18, 20, 45\nVariant: 20, 22, 24, 26, 28, 30, 32';
  const box = generateQuickBoxOrRadarSvg(boxInput, 'box');
  assert.equal(box.ok, true);
  assert.equal(box.mode, 'box');
  assert.equal(box.series.length, 2);
  assert.equal(box.series[0].name, 'Control');
  assert.equal(box.series[0].n, 7);
  assert.equal(box.series[0].median, 16);
  assert.equal(box.series[0].q1, 13);
  assert.equal(box.series[0].q3, 19);
  assert.equal(box.series[0].iqr, 6);
  assert.deepEqual(box.series[0].outliers, [45]);
  assert.ok(box.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(box.svg.includes('#0072B2'), 'Must use Okabe-Ito palette');
  assert.ok(!/<script/i.test(box.svg));

  const radarInput = 'Axis,Local<App>,Cloud\nPrivacy,98,40\nSpeed,92,70\nOffline,100,10\nCost,95,35';
  const radar = generateQuickBoxOrRadarSvg(radarInput, 'auto');
  assert.equal(radar.ok, true);
  assert.equal(radar.mode, 'radar');
  assert.equal(radar.axes.length, 4);
  assert.equal(radar.series.length, 2);
  assert.equal(radar.series[0].peakAxis, 'Offline');
  assert.ok(radar.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(radar.svg.includes('Local&lt;App&gt;'), 'SVG labels must be XML-escaped');
  assert.ok(!/<script/i.test(radar.svg));
});

test('46. Deterministic Mulberry32 Mock SQL INSERT & RFC-4180 CSV Generator (RFC-2606 & RFC-5737 safe)', () => {
  const schema = [
    'table: accounts',
    'rows: 6',
    'seed: 1337',
    'dialect: postgres',
    'id: id',
    'full_name: name',
    'email: email',
    'ip: ipv4',
    'role: enum(admin|member)',
    'active: bool',
    'score: int(50..100)',
  ].join('\n');
  const run1 = generateSeededMockSqlAndCsv(schema, 'sql');
  const run2 = generateSeededMockSqlAndCsv(schema, 'sql');
  assert.equal(run1.ok, true);
  assert.equal(run1.rowCount, 6);
  assert.equal(run1.sql, run2.sql, 'Mulberry32 output must be 100% deterministic');
  assert.equal(run1.csv, run2.csv);
  assert.ok(run1.sql.includes('CREATE TABLE "accounts"'));
  assert.ok(run1.sql.includes('INSERT INTO "accounts"'));
  for (const row of run1.rows) {
    assert.ok(/@example\.(com|org|net)$/.test(row.email), `Non-RFC-2606 email: ${row.email}`);
    assert.ok(/^(192\.0\.2|198\.51\.100|203\.0\.113)\.\d{1,3}$/.test(row.ip), `Non-RFC-5737 IP: ${row.ip}`);
    assert.ok(row.score >= 50 && row.score <= 100);
  }
  const mysqlRes = generateSeededMockSqlAndCsv('table: items\nrows: 2\nseed: 7\ndialect: mysql\nid: id\nok: bool', 'csv');
  assert.equal(mysqlRes.ok, true);
  assert.equal(mysqlRes.mode, 'csv');
  assert.ok(mysqlRes.sql.includes('CREATE TABLE `items`'));
  assert.ok(mysqlRes.csv.includes('\r\n'), 'CSV must use RFC-4180 CRLF');
});

test('47. Conventional Commits Parser, SemVer Bump Calculator & Keep-a-Changelog Markdown Builder', () => {
  const minorLog = [
    'a1b2c3d feat(dag): add rebase squash mode',
    'b4c5d6e fix(reflog): preserve detached HEAD anchor',
    'c7d8e9f docs: add rescue cookbook examples',
  ].join('\n');
  const minorRes = compileConventionalChangelogAndBump(minorLog, '1.4.2', '2026-12-25');
  assert.equal(minorRes.ok, true);
  assert.equal(minorRes.bump, 'minor');
  assert.equal(minorRes.nextVersion, '1.5.0');
  assert.equal(minorRes.featCount, 1);
  assert.equal(minorRes.fixCount, 1);
  assert.ok(minorRes.changelogMarkdown.includes('## [1.5.0] - 2026-12-25'));
  assert.ok(minorRes.changelogMarkdown.includes('### Added'));
  assert.ok(minorRes.changelogMarkdown.includes('### Fixed'));

  const majorLog = 'feat(api)!: remove v1 auth header\nBREAKING CHANGE: Use v2 bearer format.\nfix: handle null payload';
  const majorRes = compileConventionalChangelogAndBump(majorLog, 'v1.4.2', '2026-12-25');
  assert.equal(majorRes.ok, true);
  assert.equal(majorRes.bump, 'major');
  assert.equal(majorRes.nextVersion, '2.0.0');
  assert.equal(majorRes.breakingCount, 1);
  assert.ok(majorRes.changelogMarkdown.includes('### BREAKING CHANGES'));

  const zeroXBreaking = compileConventionalChangelogAndBump('feat!: rename schema key', '0.4.2', '2026-12-25');
  assert.equal(zeroXBreaking.ok, true);
  assert.equal(zeroXBreaking.bump, 'minor');
  assert.equal(zeroXBreaking.nextVersion, '0.5.0');

  const patchRes = compileConventionalChangelogAndBump('fix(ui): align legend swatch', '2.1.3', '2026-12-25');
  assert.equal(patchRes.ok, true);
  assert.equal(patchRes.bump, 'patch');
  assert.equal(patchRes.nextVersion, '2.1.4');
});

test('48. Static WCAG 2.2 HTML & ARIA Accessibility Auditor (lang, headings, alt, labels, tabindex, duplicate IDs)', () => {
  const brokenHtml = [
    '<html>',
    '<head><meta name="viewport" content="width=device-width, maximum-scale=1"></head>',
    '<body>',
    '  <h1>Checkout</h1>',
    '  <h3>Billing</h3>',
    '  <img src="hero.png">',
    '  <input id="dup" type="email" placeholder="Email" tabindex="2">',
    '  <div id="dup">Extra</div>',
    '  <button></button>',
    '  <a href="/info">Click here</a>',
    '</body>',
    '</html>',
  ].join('\n');
  const bad = auditHtmlSnippetWcag22(brokenHtml);
  assert.equal(bad.ok, true);
  assert.equal(bad.passAA, false);
  assert.ok(bad.score < 50, `Expected broken HTML score < 50, got ${bad.score}`);
  const ids = new Set(bad.findings.map((f) => f.id));
  assert.ok(ids.has('HTML_LANG_MISSING'));
  assert.ok(ids.has('DOCUMENT_TITLE_MISSING'));
  assert.ok(ids.has('VIEWPORT_ZOOM_LOCKED'));
  assert.ok(ids.has('HEADING_ORDER_SKIP'));
  assert.ok(ids.has('IMG_ALT_MISSING'));
  assert.ok(ids.has('FORM_CONTROL_UNLABELED'));
  assert.ok(ids.has('POSITIVE_TABINDEX'));
  assert.ok(ids.has('DUPLICATE_ID'));
  assert.ok(ids.has('BUTTON_NAME_MISSING'));
  assert.ok(ids.has('AMBIGUOUS_LINK_TEXT'));

  const cleanHtml = [
    '<html lang="en">',
    '<head><title>Clean Demo</title></head>',
    '<body>',
    '  <main>',
    '    <h1>Checkout</h1>',
    '    <h2>Billing</h2>',
    '    <img src="badge.svg" alt="Verified badge">',
    '    <label for="mail">Email</label>',
    '    <input id="mail" type="email">',
    '    <button type="submit">Pay Now</button>',
    '    <a href="/policy">Read Privacy Policy</a>',
    '  </main>',
    '</body>',
    '</html>',
  ].join('\n');
  const good = auditHtmlSnippetWcag22(cleanHtml);
  assert.equal(good.ok, true);
  assert.equal(good.score, 100);
  assert.equal(good.grade, 'A');
  assert.equal(good.passAA, true);
  assert.equal(good.findings.length, 0);
});

test('49. Bionic Speed-Reader Transformer & Flesch Reading Ease / Flesch-Kincaid Grade Analyzer', () => {
  const sample = 'The quick brown fox jumps over the lazy dog. Simple words make reading fast and clear for every student.';
  const res = transformBionicAndReadability(sample, 'both', 0.45);
  assert.equal(res.ok, true);
  assert.equal(res.stats.words, 19);
  assert.equal(res.stats.sentences, 2);
  assert.ok(res.stats.fleschReadingEase >= 70, `Expected high Flesch ease for simple text, got ${res.stats.fleschReadingEase}`);
  assert.ok(res.stats.fleschKincaidGrade <= 7, `Expected low FK grade for simple text, got ${res.stats.fleschKincaidGrade}`);
  assert.ok(res.bionicMarkdown.includes('**qui**ck'));
  assert.ok(res.bionicHtml.includes('<b class="bio">qui</b>ck'));

  // XSS safety check on Bionic HTML output
  const xss = transformBionicAndReadability('Check <script>alert(1)</script> safety now.', 'html');
  assert.equal(xss.ok, true);
  assert.ok(!xss.bionicHtml.includes('<script>'), 'Bionic HTML must escape raw tags');
  assert.ok(xss.bionicHtml.includes('&lt;'));
});

test('50. Dockerfile & Docker Compose Static Security Linter (0-100 score + 100/100 hardened templates)', () => {
  const vulnDf = [
    'FROM node:latest',
    'WORKDIR /app',
    'COPY . .',
    'RUN npm install',
    'CMD ["node", "server.js"]',
  ].join('\n');
  const dfAudit = lintDockerfileAndCompose(vulnDf, 'auto');
  assert.equal(dfAudit.ok, true);
  assert.equal(dfAudit.mode, 'dockerfile');
  assert.ok(dfAudit.score <= 55, `Expected vulnerable Dockerfile score <= 55, got ${dfAudit.score}`);
  const dfCodes = new Set(dfAudit.findings.map((f) => f.code));
  assert.ok(dfCodes.has('UNPINNED_BASE_IMAGE'));
  assert.ok(dfCodes.has('BROKEN_LAYER_CACHE_ORDER'));
  assert.ok(dfCodes.has('MISSING_NON_ROOT_USER'));
  assert.ok(dfCodes.has('MISSING_HEALTHCHECK'));
  const dfHardenedCheck = lintDockerfileAndCompose(dfAudit.hardenedTemplate, 'dockerfile');
  assert.equal(dfHardenedCheck.ok, true);
  assert.equal(dfHardenedCheck.score, 100, 'Hardened Dockerfile template must score 100/100');

  const vulnCompose = [
    'services:',
    '  api:',
    '    image: nginx:latest',
    '    privileged: true',
    '    ports:',
    '      - "80:80"',
  ].join('\n');
  const cmpAudit = lintDockerfileAndCompose(vulnCompose, 'auto');
  assert.equal(cmpAudit.ok, true);
  assert.equal(cmpAudit.mode, 'compose');
  assert.ok(cmpAudit.score <= 30, `Expected vulnerable Compose score <= 30, got ${cmpAudit.score}`);
  const cmpCodes = new Set(cmpAudit.findings.map((f) => f.code));
  assert.ok(cmpCodes.has('PRIVILEGED_CONTAINER'));
  assert.ok(cmpCodes.has('COMPOSE_UNPINNED_IMAGE'));
  assert.ok(cmpCodes.has('COMPOSE_MISSING_HEALTHCHECK'));
  assert.ok(cmpCodes.has('COMPOSE_MISSING_RESOURCE_LIMITS'));
  const cmpHardenedCheck = lintDockerfileAndCompose(cmpAudit.hardenedTemplate, 'compose');
  assert.equal(cmpHardenedCheck.ok, true);
  assert.equal(cmpHardenedCheck.score, 100, 'Hardened Compose template must score 100/100');
});

test('51. A/B Two-Proportion Power Sizing, Welch Two-Sample t-Test, Bayesian P(B>A) & APA 7th Sentence', () => {
  const ab = computeAbPowerAndWelchT(
    'baseline: 5%\nmde: 15%\nalpha: 0.05\npower: 0.80\ndailyTraffic: 2000\nvisitorsA: 5000\nconversionsA: 250\nvisitorsB: 5000\nconversionsB: 300',
    'ab'
  );
  assert.equal(ab.ok, true);
  assert.equal(ab.mode, 'ab');
  assert.ok(ab.ab.samplePerVariant > 13000 && ab.ab.samplePerVariant < 15500, `Unexpected samplePerVariant: ${ab.ab.samplePerVariant}`);
  assert.equal(ab.ab.daysToSignificance, Math.ceil((ab.ab.samplePerVariant * 2) / 2000));
  assert.ok(ab.bayesian.probBGtAPct > 95 && ab.bayesian.probBGtAPct < 100, `Unexpected Bayesian P(B>A): ${ab.bayesian.probBGtAPct}`);
  assert.ok(ab.apaSentence.includes('P(B > A)'));
  assert.ok(ab.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(ab.svg));

  const welch = computeAbPowerAndWelchT(
    'labelA: Control\nlabelB: Variant\nGroup A: 12.1, 13.4, 11.8, 12.9, 13.0, 12.5\nGroup B: 15.2, 16.0, 14.9, 15.8, 16.3, 15.1',
    'welch'
  );
  assert.equal(welch.ok, true);
  assert.equal(welch.mode, 'welch');
  assert.ok(welch.welch.tStat > 8 && welch.welch.tStat < 9.5);
  assert.ok(welch.welch.pValue < 0.001);
  assert.equal(welch.welch.significant, true);
  assert.ok(welch.apaSentence.includes('Welch two-sample t-test'));
  assert.ok(welch.apaSentence.includes('p < .001'));
  assert.ok(welch.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
});

test('52. CSV/Markdown -> Escaped LaTeX booktabs Table & BibTeX Deduplicator / Acronym Protector', () => {
  const csv = 'Model,Acc %,Loss_Val,Cost $\nGPT_4,92.5%,0.14,$10\nAlpha & Beta,94.1%,0.11,$8';
  const tex = compileCsvToLatexAndCleanBibtex(csv, 'latex');
  assert.equal(tex.ok, true);
  assert.equal(tex.mode, 'latex');
  assert.ok(tex.latex.includes('\\toprule'));
  assert.ok(tex.latex.includes('\\midrule'));
  assert.ok(tex.latex.includes('\\bottomrule'));
  assert.ok(tex.latex.includes('Acc \\%'));
  assert.ok(tex.latex.includes('Loss\\_Val'));
  assert.ok(tex.latex.includes('Alpha \\& Beta'));
  assert.ok(tex.latex.includes('\\$10'));

  const bibInput = [
    '@article{doe2026a, author={Doe, Jane}, title={Fast LLM and SQL Inference in PyTorch}, journal={IEEE Access}, year={2026}, doi={https://doi.org/10.1000/demo}}',
    '@article{doe2026b, author={Doe, Jane}, title={Fast LLM and SQL Inference in PyTorch}, year={2026}, doi={10.1000/demo}}',
  ].join('\n');
  const bib = compileCsvToLatexAndCleanBibtex(bibInput, 'auto');
  assert.equal(bib.ok, true);
  assert.equal(bib.mode, 'bibtex');
  assert.equal(bib.stats.inputEntries, 2);
  assert.equal(bib.stats.uniqueEntries, 1);
  assert.equal(bib.stats.duplicatesRemoved, 1);
  assert.ok(bib.bibtex.includes('{LLM}'));
  assert.ok(bib.bibtex.includes('{SQL}'));
  assert.ok(bib.bibtex.includes('{PyTorch}'));
  assert.ok(bib.bibtex.includes('10.1000/demo') && !bib.bibtex.includes('https://doi.org/'));
});

test('53. QA Bug Ticket Formatter (GitHub / Jira / Linear) & Local Query/Email/Auth Sanitizer', () => {
  const rawQa = [
    'Title: Checkout promo discount fails',
    'Severity: critical',
    'URL: https://staging.example.test/pay?cart=7&token=sample_tok_8821&api_key=demo_key_441',
    'Environment: Chrome 131 · Desktop',
    '1. Sign in as alice@example.com and open checkout',
    '2. Submit discount code',
    'Expected: $49.50',
    'Actual: $99.00',
    'Console:',
    '[ERROR] Authorization: Bearer demo_session_val_9911 for bob@example.org',
    'Cookie: sid=demo_cookie_5512',
  ].join('\n');

  const res = formatQaBugTicketAndSanitize(rawQa, 'github');
  assert.equal(res.ok, true);
  assert.equal(res.redactions.emails, 2);
  assert.equal(res.redactions.queryParams, 2);
  assert.equal(res.redactions.authTokens, 1);
  assert.equal(res.redactions.cookies, 1);
  assert.equal(res.redactions.total, 6);
  for (const out of [res.github, res.jira, res.linear]) {
    assert.ok(!out.includes('alice@example.com'), 'Email must be redacted');
    assert.ok(!out.includes('bob@example.org'), 'Console email must be redacted');
    assert.ok(!out.includes('sample_tok_8821'), 'Query token must be redacted');
    assert.ok(!out.includes('demo_key_441'), 'Query api_key must be redacted');
    assert.ok(!out.includes('demo_session_val_9911'), 'Bearer token must be redacted');
    assert.ok(!out.includes('demo_cookie_5512'), 'Cookie must be redacted');
    assert.ok(out.includes('cart=7'), 'Non-sensitive query parameter must be preserved');
  }
  assert.ok(res.github.includes('# [CRITICAL] Checkout promo discount fails'));
  assert.ok(res.github.includes('<details>'));
  assert.ok(res.jira.includes('h1. [CRITICAL] Checkout promo discount fails'));
  assert.ok(res.jira.includes('{code:title=Sanitized Console Logs}'));
  assert.ok(res.linear.includes('### Steps to Reproduce'));
});

test('54. Tactical Forged Dice Pool Mulberry32 Monte Carlo Simulator (EV, P25/P50/P75 & Slot Odds)', () => {
  const r1 = simulateTacticalDiceEv('pool: 2d6+crit\ncritBonus: 3\nminSlot: 4\nmaxSlot: 3\ntarget: 9\nseed: 2026\ntrials: 10000');
  const r2 = simulateTacticalDiceEv('pool: 2d6+crit\ncritBonus: 3\nminSlot: 4\nmaxSlot: 3\ntarget: 9\nseed: 2026\ntrials: 10000');
  assert.equal(r1.ok, true);
  assert.equal(r1.stats.ev, r2.stats.ev, 'Mulberry32 Monte Carlo must be 100% deterministic');
  assert.equal(r1.stats.analyticalEv, 8, 'Analytical EV of 2d6+crit (+3 on 6) must equal 8.0');
  assert.ok(Math.abs(r1.stats.ev - 8.0) < 0.15, `Simulated EV should match analytical 8.0, got ${r1.stats.ev}`);
  assert.ok(r1.stats.p25 <= r1.stats.p50 && r1.stats.p50 <= r1.stats.p75);
  assert.ok(r1.slotProbabilities.oddAnyPct > 72 && r1.slotProbabilities.oddAnyPct < 78);
  assert.ok(r1.slotProbabilities.minSlotAnyPct > 72 && r1.slotProbabilities.minSlotAnyPct < 78);
  assert.ok(r1.slotProbabilities.critAnyPct > 28 && r1.slotProbabilities.critAnyPct < 33);
  assert.ok(r1.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(r1.svg));

  const forged = simulateTacticalDiceEv('die1: 2, 4, 4, 6, 6!, 6!\ndie2: 2, 2, 4, 4, 6, 6\ncritBonus: 4\nseed: 99\ntrials: 4000');
  assert.equal(forged.ok, true);
  assert.equal(forged.slotProbabilities.oddAnyPct, 0, 'All-even forged pool must have 0% odd slot chance');
  assert.equal(forged.slotProbabilities.allEvenPct, 100);
});

test('55. Spreadsheet A1 Formula DAG (Kahn Topo Sort + Cycle Detection), Exact NPV/IRR/PMT & 1D What-If', () => {
  const model = [
    'A1: 1000',
    'A2: =A1 * 1.2',
    'A3: =SUM(A1:A2)',
    'B1: =ROUND(AVERAGE(A1:A3), 2)',
    'rate: 10%',
    'cashflows: -10000, 3500, 4200, 4800, 5200',
    'principal: 300000',
    'annualRate: 6%',
    'years: 30',
  ].join('\n');
  const res = evaluateSpreadsheetDagAndNpv(model);
  assert.equal(res.ok, true);
  assert.equal(res.dag.hasCycle, false);
  assert.equal(res.cells.A2.value, 1200);
  assert.equal(res.cells.A3.value, 2200);
  assert.equal(res.cells.B1.value, 1466.67);
  assert.ok(res.dag.evalOrder.indexOf('A1') < res.dag.evalOrder.indexOf('A2'));
  assert.ok(res.dag.evalOrder.indexOf('A2') < res.dag.evalOrder.indexOf('A3'));
  assert.ok(res.dag.evalOrder.indexOf('A3') < res.dag.evalOrder.indexOf('B1'));
  // Exact NPV check: -10000 + 3500/1.1 + 4200/1.21 + 4800/1.331 + 5200/1.4641 = 3810.87
  const expectedNpv = -10000 + 3500 / 1.1 + 4200 / 1.21 + 4800 / 1.331 + 5200 / 1.4641;
  assert.ok(Math.abs(res.finance.npv - expectedNpv) < 0.01, `Unexpected NPV: ${res.finance.npv} vs ${expectedNpv}`);
  assert.ok(res.finance.irr > 0.24 && res.finance.irr < 0.27, `Unexpected IRR: ${res.finance.irr}`);
  // Verify NPV(IRR) ≈ 0
  const cf = res.finance.cashFlows;
  const npvAtIrr = cf.reduce((acc, v, t) => acc + v / Math.pow(1 + res.finance.irr, t), 0);
  assert.ok(Math.abs(npvAtIrr) < 1e-2, `NPV at IRR should be ~0, got ${npvAtIrr}`);
  // Monthly PMT for $300k @ 6% 30y = $1798.65
  assert.ok(Math.abs(res.finance.pmt.monthlyPayment - 1798.65) < 0.02, `Unexpected PMT: ${res.finance.pmt.monthlyPayment}`);
  assert.ok(res.sensitivityRows.length >= 5);
  assert.ok(res.sensitivityMarkdown.includes('| Discount Rate | Project NPV |'));

  // Circular reference detection via Kahn topological sort
  const cyclic = evaluateSpreadsheetDagAndNpv('A1: 10\nB1: =C1 + 1\nC1: =B1 + 1');
  assert.equal(cyclic.ok, true);
  assert.equal(cyclic.dag.hasCycle, true);
  assert.ok(cyclic.dag.cycleCells.includes('B1') && cyclic.dag.cycleCells.includes('C1'));
  assert.ok(cyclic.cells.B1.error.includes('#CYCLE!'));
  assert.equal(cyclic.cells.A1.value, 10);
});

test('56. Order-Invariant Bradley-Terry MLE + Elo Leaderboard, ROUGE-1/2/L & Cohen Kappa + XML-Safe SVG', () => {
  const matchesA = [
    '{"model_a":"Model<Alpha>","model_b":"Model-Beta","winner":"a"}',
    '{"model_a":"Model<Alpha>","model_b":"Model-Beta","winner":"a"}',
    '{"model_a":"Model<Alpha>","model_b":"Model-Gamma","winner":"a"}',
    '{"model_a":"Model-Beta","model_b":"Model-Gamma","winner":"a"}',
    '{"model_a":"Model-Beta","model_b":"Model-Gamma","winner":"tie"}',
  ];
  const matchesShuffled = [matchesA[4], matchesA[1], matchesA[3], matchesA[0], matchesA[2]];
  const bt1 = computeBradleyTerryRougeAndKappa(matchesA.join('\n'), 'arena');
  const bt2 = computeBradleyTerryRougeAndKappa(matchesShuffled.join('\n'), 'arena');
  assert.equal(bt1.ok, true);
  assert.equal(bt1.leaderboard[0].model, 'Model<Alpha>');
  assert.equal(bt1.leaderboard[2].model, 'Model-Gamma');
  assert.deepEqual(
    bt1.leaderboard.map((r) => [r.model, r.elo]),
    bt2.leaderboard.map((r) => [r.model, r.elo]),
    'Bradley-Terry MLE Elo must be strictly order-invariant'
  );
  assert.ok(bt1.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!bt1.svg.includes('<Alpha>'), 'SVG labels must be XML-escaped');
  assert.ok(bt1.svg.includes('&lt;Alpha&gt;'));

  const rouge = computeBradleyTerryRougeAndKappa(
    'reference: the cat sat on the mat\ncandidate: the cat is on the mat',
    'rouge'
  );
  assert.equal(rouge.ok, true);
  assert.ok(Math.abs(rouge.rouge.rouge1.f1 - 5 / 6) < 0.001);
  assert.ok(Math.abs(rouge.rouge.rougeL.f1 - 5 / 6) < 0.001);
  assert.ok(rouge.rouge.rouge2.f1 > 0.55 && rouge.rouge.rouge2.f1 < 0.65);

  const kappa = computeBradleyTerryRougeAndKappa(
    'raterA: A, A, B, B, A, B, A, B, A, A\nraterB: A, A, B, A, A, B, A, B, A, A',
    'kappa'
  );
  assert.equal(kappa.ok, true);
  assert.equal(kappa.kappa.agreeCount, 9);
  assert.ok(kappa.kappa.kappa > 0.75 && kappa.kappa.kappa < 0.85, `Unexpected kappa: ${kappa.kappa.kappa}`);
});

test('57. Overflow-Safe M/M/c Erlang-C Queueing (Little Law + p50/p95/p99) & Google SRE SLO Burn-Rate YAML', () => {
  // Exact M/M/1 check: lambda=30, mu=40 (serviceTimeMs=25), c=1 -> rho=0.75, W=1/(40-30)=100ms, L=3.0, p99=-ln(0.01)/10=460.52ms
  const mm1 = calculateErlangCQueueingAndSloBurn('arrivalRate: 30\nserviceTimeMs: 25\nservers: 1\nsloTarget: 99.9%\nwindowDays: 30');
  assert.equal(mm1.ok, true);
  assert.equal(mm1.queueing.stable, true);
  assert.equal(mm1.queueing.utilizationPct, 75);
  assert.ok(Math.abs(mm1.queueing.wMs - 100) < 0.1);
  assert.ok(Math.abs(mm1.queueing.l - 3.0) < 0.001, 'Little Law L = λW must hold exactly');
  assert.ok(Math.abs(mm1.queueing.p99Ms - 460.52) < 0.5, `Unexpected M/M/1 p99: ${mm1.queueing.p99Ms}`);
  assert.ok(mm1.queueing.p50Ms < mm1.queueing.p95Ms && mm1.queueing.p95Ms < mm1.queueing.p99Ms);

  // High-server overflow safety test (c=300 overflows 300! in naive float arithmetic)
  const highC = calculateErlangCQueueingAndSloBurn('serviceName: edge-gw\narrivalRate: 11000\nserviceTimeMs: 25\nservers: 300\nsloTarget: 99.9%\nwindowDays: 30');
  assert.equal(highC.ok, true);
  assert.equal(highC.queueing.stable, true);
  assert.ok(Number.isFinite(highC.queueing.erlangC) && highC.queueing.erlangC > 0 && highC.queueing.erlangC < 1);
  assert.ok(Number.isFinite(highC.queueing.p99Ms) && highC.queueing.p99Ms > highC.queueing.p50Ms);
  assert.equal(highC.slo.errorBudgetMinutes, 43.2);
  assert.deepEqual(highC.slo.burnTiers.map((t) => t.burnRate), [14.4, 6, 1]);
  assert.ok(highC.prometheusYaml.includes('groups:'));
  assert.ok(highC.prometheusYaml.includes('burn_rate: "14.4x"'));
  assert.ok(highC.prometheusYaml.includes('burn_rate: "6x"'));
  assert.ok(highC.prometheusYaml.includes('burn_rate: "1x"'));

  // Unstable queue check
  const overloaded = calculateErlangCQueueingAndSloBurn('arrivalRate: 200\nserviceTimeMs: 25\nservers: 4');
  assert.equal(overloaded.ok, true);
  assert.equal(overloaded.queueing.stable, false);
  assert.equal(overloaded.queueing.minStableServers, 6);
});

test('58. RFC-Safe Synthetic QA Form Fixture Generator (Mulberry32 + Luhn 9900), A11y Audit & Playwright Locators', () => {
  const sampleHtml = [
    '<form>',
    '  <label for="email">Work Email</label>',
    '  <input id="email" name="email" type="email" data-testid="qa-email" autocomplete="email" />',
    '  <input id="phone" name="phone" type="text" placeholder="Contact Phone" />',
    '  <label for="card">Test Card</label>',
    '  <input id="card" name="test_card" type="text" />',
    '  <label for="plan">Plan</label>',
    '  <select id="plan" name="plan"><option value="free">Free</option><option value="pro">Pro</option></select>',
    '  <label for="bio">Notes</label>',
    '  <textarea id="bio" name="bio"></textarea>',
    '</form>',
  ].join('\n');

  const r1 = generateRfcSafeQaFormFixturesAndLocators(sampleHtml, { seed: 2026 });
  const r2 = generateRfcSafeQaFormFixturesAndLocators(sampleHtml, { seed: 2026 });
  assert.equal(r1.ok, true);
  assert.equal(r1.controls.length, 5);
  assert.equal(r1.fixtureJson, r2.fixtureJson, 'Mulberry32 fixtures must be deterministic');
  assert.ok(r1.fixture.email.endsWith('@example.com'), `Non-RFC-2606 email: ${r1.fixture.email}`);
  assert.ok(/^\+1-555-01\d{2}$/.test(r1.fixture.phone), `Non-NANP 555-01xx phone: ${r1.fixture.phone}`);
  assert.ok(r1.fixture.test_card.startsWith('9900-'), `Card must use ISO-7812 9900 prefix: ${r1.fixture.test_card}`);
  // Independent Luhn verification on generated 16-digit card
  const digits = r1.fixture.test_card.replace(/\D/g, '');
  assert.equal(digits.length, 16);
  let luhnSum = 0;
  for (let i = 0; i < 16; i += 1) {
    let d = digits.charCodeAt(15 - i) - 48;
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    luhnSum += d;
  }
  assert.equal(luhnSum % 10, 0, `Generated card failed Luhn check: ${r1.fixture.test_card}`);
  assert.ok(r1.audit.issues.some((i) => i.code === 'MISSING_LABEL'));
  assert.ok(r1.audit.issues.some((i) => i.code === 'MISSING_AUTOCOMPLETE'));
  assert.ok(r1.playwrightSpec.includes("page.getByTestId('qa-email')"));
  assert.ok(r1.playwrightSpec.includes("page.getByLabel('Test Card')"));
  assert.ok(r1.playwrightSpec.includes('.selectOption('));
});

test('59. Metro Transit Network Validator (Cross-River Bridges, Transfer Dijkstra, Bottleneck & XML-Safe SVG)', () => {
  const metroSpec = [
    'station West (60, 150) circle demand=120',
    'station Hub (260, 150) star demand=260',
    'station East (460, 150) square demand=140',
    'station North (260, 40) circle demand=110',
    'station South (260, 270) triangle demand=150',
    'river (160, 10) -> (160, 310)',
    'line Red #ef4444: West - Hub - East',
    'line Blue #3b82f6: North - Hub - South',
    'origin: West',
    'destination: South',
    'transferPenalty: 5',
    'trainCapacity: 180',
  ].join('\n');

  const res = validateMetroGraphTransferAndCapacity(metroSpec);
  assert.equal(res.ok, true);
  assert.equal(res.bridges.totalCrossings, 1, 'Red segment West-Hub must cross the vertical river exactly once');
  assert.equal(res.bridges.uniqueCorridors, 1);
  assert.equal(res.route.reachable, true);
  assert.deepEqual(res.route.path, ['West', 'Hub', 'South']);
  assert.equal(res.route.transfers, 1);
  assert.equal(res.route.transferMinutes, 5);
  assert.ok(res.route.totalMinutes > res.route.travelMinutes);
  assert.ok(res.bottleneck && res.bottleneck.station === 'Hub', `Expected Hub to be top bottleneck, got ${res.bottleneck?.station}`);
  assert.ok(res.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(res.svg));
});

test('60. Matrix Partial-Pivoting LU, Householder QR, SVD Condition Number & Two-Phase Simplex LP with Shadow Prices', () => {
  const matRes = solveLinearSystemAndSimplexLp('A:\n4, 1, 2\n3, 5, 1\n1, 1, 3\nb: 4, 7, 3', 'matrix');
  assert.equal(matRes.ok, true);
  assert.equal(matRes.mode, 'matrix');
  assert.equal(matRes.matrix.svd.rank, 3);
  assert.ok(Math.abs(matRes.matrix.lu.det - 44) < 1e-6, `Expected det(A)=44, got ${matRes.matrix.lu.det}`);
  assert.ok(matRes.matrix.qr.orthoError < 1e-10, `Expected QR orthoError < 1e-10, got ${matRes.matrix.qr.orthoError}`);
  assert.ok(matRes.matrix.qr.reconError < 1e-10, `Expected QR reconError < 1e-10, got ${matRes.matrix.qr.reconError}`);
  assert.ok(matRes.matrix.residualNorm < 1e-12, `Expected ||Ax-b|| < 1e-12, got ${matRes.matrix.residualNorm}`);
  assert.ok(matRes.matrix.svd.cond2 > 1 && matRes.matrix.svd.cond2 < 10);
  assert.ok(matRes.latex.includes('\\begin{bmatrix}'));
  assert.ok(matRes.numpy.includes('np.linalg.qr'));

  // Two-Phase Simplex Max LP: max 3x1 + 5x2 s.t. x1 <= 4, 2x2 <= 12, 3x1 + 2x2 <= 18 -> x*=(2, 6), z*=36, shadow prices=[0, 1.5, 1]
  const lpMax = solveLinearSystemAndSimplexLp(
    'maximize: 3x1 + 5x2\nsubject to:\nx1 <= 4\n2x2 <= 12\n3x1 + 2x2 <= 18',
    'lp'
  );
  assert.equal(lpMax.ok, true);
  assert.equal(lpMax.lp.status, 'OPTIMAL');
  assert.ok(Math.abs(lpMax.lp.optimalValue - 36) < 1e-6);
  assert.ok(Math.abs(lpMax.lp.solution.x1 - 2) < 1e-6);
  assert.ok(Math.abs(lpMax.lp.solution.x2 - 6) < 1e-6);
  assert.ok(Math.abs(lpMax.lp.shadowPrices[0] - 0) < 1e-6);
  assert.ok(Math.abs(lpMax.lp.shadowPrices[1] - 1.5) < 1e-6);
  assert.ok(Math.abs(lpMax.lp.shadowPrices[2] - 1) < 1e-6);

  // Two-Phase Simplex Min LP with >= and = constraints: min 2x + 3y s.t. x + y >= 6, x + 2y = 8 -> x=4, y=2, z*=14
  const lpMin = solveLinearSystemAndSimplexLp(
    'minimize: 2x + 3y\nsubject to:\nx + y >= 6\nx + 2y = 8',
    'auto'
  );
  assert.equal(lpMin.ok, true);
  assert.equal(lpMin.lp.status, 'OPTIMAL');
  assert.ok(Math.abs(lpMin.lp.optimalValue - 14) < 1e-6, `Expected min z*=14, got ${lpMin.lp.optimalValue}`);
  assert.ok(Math.abs(lpMin.lp.solution.x - 4) < 1e-6);
  assert.ok(Math.abs(lpMin.lp.solution.y - 2) < 1e-6);
});

test('61. Token-Bucket / GCRA Burst 429 Trajectory, Kafka Partition / RF Disk / Lag ETA, Envoy/Redis & XML-Safe SVG', () => {
  const tbSpec = [
    'algorithm: token-bucket',
    'ratePerSec: 10',
    'burst: 3',
    'requests: 0, 10, 20, 30, 40, 200',
    'topic: orders.events',
    'throughputMBs: 65',
    'producerPerPartitionMBs: 10',
    'consumerPerPartitionMBs: 5',
    'replicationFactor: 3',
    'retentionDays: 7',
    'msgPerSec: 5000',
    'consumeRatePerPartition: 1000',
    'currentLag: 240000',
  ].join('\n');
  const tb = simulateTokenBucketAndKafkaPartitions(tbSpec);
  assert.equal(tb.ok, true);
  assert.equal(tb.rateLimiter.allowedCount, 4, '3 initial burst + 1 refilled at 200ms should be allowed');
  assert.equal(tb.rateLimiter.rejectedCount, 2, 'Requests at 30ms & 40ms should return HTTP 429');
  assert.equal(tb.kafka.recommendedPartitions, 13, 'ceil(65/5)=13 partitions');
  assert.ok(tb.kafka.totalStorageGB > tb.kafka.rawRetentionGB * 2.99);
  assert.equal(tb.kafka.lagStatus, 'DRAINING');
  assert.equal(tb.kafka.etaSeconds, 30, '240000 / (13*1000 - 5000) = 30s');
  assert.ok(tb.envoyYaml.includes('LocalRateLimit'));
  assert.ok(tb.redisLua.includes('HMGET'));
  assert.ok(tb.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(tb.svg));

  const gcra = simulateTokenBucketAndKafkaPartitions(tbSpec.replace('token-bucket', 'gcra'));
  assert.equal(gcra.ok, true);
  assert.equal(gcra.rateLimiter.algorithm, 'gcra');
  assert.equal(gcra.rateLimiter.allowedCount, 4, 'GCRA must match Token Bucket 4 allowed / 2 rejected on identical burst');
  assert.equal(gcra.rateLimiter.rejectedCount, 2);
});

test('62. i18n JSON Missing-Key Diff, ICU Plural Validator, UI Overflow Risk, Pseudo-Locale & TypeScript I18nKey Union', () => {
  const baseJson = JSON.stringify({
    nav: { save: 'Save', settings: 'Settings' },
    auth: { welcome: 'Welcome, {name}!' },
    cart: { items: '{count, plural, one {# item} other {# items}}' },
  });
  const targetJson = JSON.stringify({
    nav: { save: 'Änderungen dauerhaft speichern' },
    auth: { welcome: 'Willkommen, {user}!' },
    cart: { items: '{count, plural, one {# Artikel}}' },
    orphan: { old: 'Legacy' },
  });
  const res = auditI18nJsonKeysAndIcuPlurals(baseJson, targetJson);
  assert.equal(res.ok, true);
  assert.deepEqual(res.missingKeys, ['nav.settings']);
  assert.deepEqual(res.extraKeys, ['orphan.old']);
  assert.equal(res.stats.coveragePct, 75);
  assert.ok(res.issues.some((i) => i.code === 'ICU_PLURAL_MISSING_OTHER' && i.key === 'cart.items'));
  assert.ok(res.issues.some((i) => i.code === 'PLACEHOLDER_MISMATCH' && i.key === 'auth.welcome'));
  assert.ok(res.issues.some((i) => i.code === 'UI_EXPANSION_OVERFLOW' && i.key === 'nav.save'));
  assert.ok(res.pseudoLocale['auth.welcome'].includes('{name}'), 'Pseudo-locale must preserve {name} placeholder');
  assert.ok(res.pseudoLocale['cart.items'].includes('{count, plural, one {# item} other {# items}}'), 'Pseudo-locale must preserve ICU plural block');
  assert.ok(res.typescriptTypes.includes("export type I18nKey ="));
  assert.ok(res.typescriptTypes.includes("'cart.items': { count: number };"));

  // Regression check: single-string "---" delimiter with labeled base:/target: and en:/de: headers
  const singleLabeled = auditI18nJsonKeysAndIcuPlurals(
    `base:\n${baseJson}\n---\ntarget:\n${targetJson}`
  );
  assert.equal(singleLabeled.ok, true);
  assert.equal(singleLabeled.stats.targetKeyCount, 4, 'Single-string base:/---/target: must parse target JSON');
  assert.deepEqual(singleLabeled.missingKeys, ['nav.settings']);
  assert.equal(singleLabeled.stats.coveragePct, 75);

  const singleDe = auditI18nJsonKeysAndIcuPlurals(
    `en:\n{"hello":"Hello","bye":"Bye"}\n---\nde:\n{"hello":"Hallo","bye":"Tschüss"}`
  );
  assert.equal(singleDe.ok, true);
  assert.equal(singleDe.stats.targetKeyCount, 2);
  assert.equal(singleDe.stats.missingCount, 0);
  assert.equal(singleDe.stats.coveragePct, 100);
});

test('63. Offline HTML SEO Meta, Broken #Hash Anchors, rel=noopener, Mixed HTTP & Image CLS Auditor', () => {
  const brokenHtml = [
    '<!doctype html><html lang="en"><head>',
    '  <title>Too Short</title>',
    '  <meta property="og:title" content="Only One OG" />',
    '  <script type="application/ld+json">{ invalid json }</script>',
    '  <script src="http://cdn.example.com/bad.js"></script>',
    '</head><body>',
    '  <a href="#missing-target">Dead Hash</a>',
    '  <a href="https://example.org" target="_blank">Unsafe Blank</a>',
    '  <img src="http://cdn.example.com/pic.png" />',
    '</body></html>',
  ].join('\n');
  const bad = auditHtmlLinksAndSerpMetaOffline(brokenHtml);
  assert.equal(bad.ok, true);
  assert.ok(bad.score < 50, `Expected broken HTML score < 50, got ${bad.score}`);
  const codes = new Set(bad.findings.map((f) => f.code));
  assert.ok(codes.has('TITLE_TOO_SHORT'));
  assert.ok(codes.has('META_DESC_MISSING'));
  assert.ok(codes.has('CANONICAL_MISSING'));
  assert.ok(codes.has('OG_TAGS_INCOMPLETE'));
  assert.ok(codes.has('JSONLD_SYNTAX_ERROR'));
  assert.ok(codes.has('BROKEN_HASH_ANCHOR'));
  assert.ok(codes.has('UNSAFE_TARGET_BLANK'));
  assert.ok(codes.has('MIXED_CONTENT_ACTIVE'));
  assert.ok(codes.has('MIXED_CONTENT_PASSIVE'));
  assert.ok(codes.has('IMG_MISSING_ALT'));
  assert.ok(codes.has('IMG_MISSING_DIMENSIONS'));
  assert.ok(bad.markdownChecklist.includes('- [ ] **[ERROR]'));

  const cleanHtml = [
    '<!doctype html><html lang="en"><head>',
    '  <title>Clean Offline HTML SEO &amp; Security Audit Benchmark</title>',
    '  <meta name="description" content="Complete valid SEO metadata with canonical, 4/4 OpenGraph tags, valid JSON-LD, safe noopener links, and explicit image dimensions." />',
    '  <link rel="canonical" href="https://example.com/clean" />',
    '  <meta property="og:title" content="Clean Benchmark" />',
    '  <meta property="og:description" content="Valid OG description." />',
    '  <meta property="og:type" content="website" />',
    '  <meta property="og:url" content="https://example.com/clean" />',
    '  <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","name":"Clean"}</script>',
    '</head><body>',
    '  <div id="sec1"><a href="#sec1">Section 1</a></div>',
    '  <a href="https://example.org" target="_blank" rel="noopener noreferrer">Safe</a>',
    '  <img src="https://example.com/a.png" alt="Hero" width="600" height="400" />',
    '</body></html>',
  ].join('\n');
  const good = auditHtmlLinksAndSerpMetaOffline(cleanHtml);
  assert.equal(good.ok, true);
  assert.equal(good.score, 100);
  assert.equal(good.grade, 'A');
  assert.equal(good.findings.length, 0);
});

test('64. Factory Conveyor Belt, Splitter, Merger, Mixer & Smelter DAG Throughput, Bottleneck, Cycle Detection & XML-Safe SVG', () => {
  const dagSpec = [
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
  ].join('\n');
  const res = simulateConveyorBeltThroughputDag(dagSpec);
  assert.equal(res.ok, true);
  assert.equal(res.hasCycle, false);
  assert.equal(res.totalSinkThroughput, 50, 'FurnA caps 30->20 + FurnB passes 30 => 50 items/min');
  assert.equal(res.contractMet, true);
  assert.equal(res.bottleneck.id, 'FurnA');
  assert.equal(res.bottleneck.backedUp, true);
  assert.ok(res.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(!/<script/i.test(res.svg));

  // Cycle detection test
  const cyclic = simulateConveyorBeltThroughputDag('source M rate=50\nmerger A cap=60\nsplitter B cap=60\nsink H cap=100\nM -> A -> B -> H\nB -> A');
  assert.equal(cyclic.ok, true);
  assert.equal(cyclic.hasCycle, true);
  assert.ok(cyclic.cycleNodes.includes('A') && cyclic.cycleNodes.includes('B'));
  assert.ok(cyclic.svg.includes('CYCLE DETECTED'));
});

test('65. CSV Cleaner: RFC 4180 quotes, case-insensitive key dedupe, ISO dates, PII masking, formula guard & UTF-8 BOM', () => {
  const input = [
    '\uFEFFName,Email,Phone,Card,Joined',
    '  Alice   Chen ,alice@example.com,+1 (415) 555-0100,4111 1111 1111 1111,12/31/2026',
    'alice chen,ALICE@example.com,+1 415 555 0100,,2026/12/31',
    '"Bob, ""BJ"" Jr.","bob@example.org","line1\nline2",,"Jan 5, 2026"',
    '',
    'Carol,carol@example.net,,=SUM(A1),31.01.2026',
  ].join('\r\n');
  const res = cleanAndDeduplicateCsv(input, { keyColumns: ['email'], caseInsensitive: true, maskPii: true });
  assert.equal(res.ok, true);
  assert.equal(res.delimiter, ',');
  assert.deepEqual(res.headers, ['Name', 'Email', 'Phone', 'Card', 'Joined']);
  assert.deepEqual(res.keyColumns, ['Email']);
  assert.equal(res.stats.inputRows, 4);
  assert.equal(res.stats.outputRows, 3);
  assert.equal(res.stats.duplicatesRemoved, 1);
  assert.equal(res.stats.emptyRowsRemoved, 1);
  assert.deepEqual({ row: res.duplicates[0].row, keptRow: res.duplicates[0].keptRow }, { row: 3, keptRow: 2 });
  assert.ok(!res.duplicates[0].key.includes('alice@'), 'Duplicate key preview must stay PII-masked');
  assert.deepEqual(res.rows[0], ['Alice Chen', 'a***@example.com', '+* (***) ***-0100', '**** **** **** 1111', '2026-12-31']);
  assert.deepEqual(res.rows[1], ['Bob, "BJ" Jr.', 'b***@example.org', 'line1\nline2', '', '2026-01-05']);
  assert.equal(res.rows[2][4], '2026-01-31', '31.01.2026 must resolve as DMY because 31 > 12');
  assert.deepEqual(res.stats.piiMasked, { emails: 3, phones: 1, cards: 1, total: 5 });
  assert.ok(res.csv.startsWith('\uFEFF'));
  assert.ok(res.csvText.startsWith('Name,Email,Phone,Card,Joined\r\n'));
  assert.ok(res.csvText.includes('"Bob, ""BJ"" Jr."'));
  assert.ok(res.csvText.includes('"line1\nline2"'));
  assert.ok(res.csvText.includes("'=SUM(A1)"), 'Formula-injection guard must prefix =SUM');
  assert.ok(res.csvText.includes("'+* (***) ***-0100"), 'Leading + must be formula-guarded');

  const tsv = cleanAndDeduplicateCsv('a\tb\n01/02/2026\tx\n01/02/2026\tx\n-5\ty\n', { dateOrder: 'DMY' });
  assert.equal(tsv.delimiter, '\t');
  assert.equal(tsv.stats.outputRows, 2, 'Whole-row dedupe when no key columns given');
  assert.equal(tsv.rows[0][0], '2026-02-01');
  assert.ok(tsv.csvText.includes('\r\n-5,y'), 'Negative numbers must not be formula-guarded');

  const luhnBad = cleanAndDeduplicateCsv('id,card,note\n1,1234 5678 9012 3456,order 20261231\n', { maskPii: true });
  assert.equal(luhnBad.rows[0][1], '1234 5678 9012 3456', 'Luhn-invalid digit runs must not be masked');
  assert.equal(luhnBad.stats.piiMasked.total, 0);
  const unknownKey = cleanAndDeduplicateCsv('a,b\n1,2\n1,3\n', { keyColumns: 'a, missing' });
  assert.equal(unknownKey.stats.outputRows, 1);
  assert.ok(unknownKey.warnings.some((w) => w.includes('missing')));

  assert.equal(normalizeCsvDateCell('2024-02-29'), '2024-02-29');
  assert.equal(normalizeCsvDateCell('2025-02-29'), null, '2025 is not a leap year');
  assert.equal(normalizeCsvDateCell('March 3rd, 2026'), '2026-03-03');
  assert.equal(normalizeCsvDateCell('7 Sept 2026'), '2026-09-07');
  assert.equal(normalizeCsvDateCell('13/13/2026'), null);
  assert.equal(normalizeCsvDateCell('12345'), null);
  assert.equal(cleanAndDeduplicateCsv('   ').ok, false);
});

test('66. OG Social Card Kit: deterministic XML-escaped 1200x630 SVG, 4 themes, og:* & twitter:* meta tags, truncation checks', () => {
  const cfg = {
    title: 'Ship <Local> & "Private" Tools',
    description: 'Seventy free offline developer tools that run in your browser with zero uploads.',
    siteName: 'Nana Studio',
    domain: 'https://amiyaaa.com/',
    author: 'Nana',
    badge: 'v3.9.0',
    theme: 'midnight',
    url: 'https://amiyaaa.com/',
    imageUrl: 'https://amiyaaa.com/og/card.png',
    twitterHandle: 'nanastudio',
  };
  const og = generateOgSocialCardKit(cfg);
  assert.equal(og.ok, true);
  assert.equal(og.width, 1200);
  assert.equal(og.height, 630);
  assert.deepEqual(og.themes, ['midnight', 'aurora', 'terminal', 'paper']);
  assert.ok(og.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"'));
  assert.ok(og.svg.includes('Ship &lt;Local&gt; &amp; &quot;Private&quot; Tools'));
  assert.ok(!og.svg.includes('<Local>'));
  assert.ok(!/<script/i.test(og.svg));
  assert.ok(og.svg.includes('>amiyaaa.com</text>'), 'Domain chip must strip protocol & trailing slash');
  assert.ok(og.svg.includes('>by Nana</text>'));
  assert.equal(og.svg, generateOgSocialCardKit(cfg).svg, 'SVG output must be deterministic');
  for (const tag of [
    '<meta property="og:type" content="website" />',
    '<meta property="og:title" content="Ship &lt;Local&gt; &amp; &quot;Private&quot; Tools" />',
    '<meta property="og:url" content="https://amiyaaa.com/" />',
    '<meta property="og:image" content="https://amiyaaa.com/og/card.png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:site" content="@nanastudio" />',
  ]) {
    assert.ok(og.metaTags.includes(tag), `Missing meta tag ${tag}`);
  }
  assert.deepEqual(og.checks.warnings, []);
  assert.equal(og.checks.titleTruncated, false);

  const long = generateOgSocialCardKit({
    title: 'An extremely long headline about privacy-first local-first browser developer tooling that keeps going well beyond every limit',
    description: 'x'.repeat(200),
    theme: 'terminal',
    url: 'http://insecure.example.com/',
  });
  assert.equal(long.ok, true);
  assert.equal(long.theme, 'terminal');
  assert.ok(long.svg.includes('JetBrains Mono'));
  assert.equal(long.checks.titleTruncated, true);
  assert.ok(long.titleLines.length <= 3 && long.titleLines[long.titleLines.length - 1].endsWith('...'));
  assert.ok(long.checks.warnings.some((w) => w.includes('truncate')));
  assert.ok(long.checks.warnings.some((w) => w.includes('og:url should be an absolute https://')));
  assert.equal(generateOgSocialCardKit({ title: 'Fallback theme check title', theme: 'nope' }).theme, 'midnight');
  assert.equal(generateOgSocialCardKit({ title: '   ' }).ok, false);

  const py = `
import base64, xml.dom.minidom
doc = xml.dom.minidom.parseString(base64.b64decode("${Buffer.from(og.svg).toString('base64')}"))
assert doc.documentElement.getAttribute("width") == "1200"
print("OG_SVG_WELLFORMED_OK")
`;
  assert.ok(execFileSync(PYTHON_BIN, ['-c', py], { encoding: 'utf-8' }).includes('OG_SVG_WELLFORMED_OK'));
});

test('67. Image header inspector (AVIF ispe, WebP VP8/VP8L/VP8X, PNG IHDR, JPEG SOF2, GIF) + deterministic PKZIP STORE', () => {
  const ascii = (s) => [...s].map((c) => c.charCodeAt(0));
  const u32be = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const u32le = (n) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
  const u16le = (n) => [n & 255, (n >>> 8) & 255];
  const u24le = (n) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255];
  const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, ...u32be(13), ...ascii('IHDR'), ...u32be(1200), ...u32be(630), 8, 6, 0, 0, 0]);
  const jpeg = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, ...ascii('JFIF'), 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xff, 0xc2, 0x00, 0x11, 0x08, 0x01, 0xe0, 0x02, 0x80, 0x03, 1, 0x22, 0, 2, 0x11, 1, 3, 0x11, 1, 0xff, 0xd9]);
  const riff = (chunk, payload) => Uint8Array.from([...ascii('RIFF'), ...u32le(4 + 8 + payload.length), ...ascii('WEBP'), ...ascii(chunk), ...u32le(payload.length), ...payload]);
  const vp8 = riff('VP8 ', [0x10, 0x02, 0x00, 0x9d, 0x01, 0x2a, ...u16le(800), ...u16le(600), 0, 0]);
  const vp8lBits = (319 | (199 << 14) | (1 << 28)) >>> 0;
  const vp8l = riff('VP8L', [0x2f, ...u32le(vp8lBits), 0, 0, 0]);
  const vp8x = riff('VP8X', [0x10, 0, 0, 0, ...u24le(1919), ...u24le(1079)]);
  const avif = Uint8Array.from([...u32be(24), ...ascii('ftyp'), ...ascii('avif'), 0, 0, 0, 0, ...ascii('mif1'), ...ascii('miaf'), ...u32be(20), ...ascii('ispe'), 0, 0, 0, 0, ...u32be(3840), ...u32be(2160)]);
  const gif = Uint8Array.from([...ascii('GIF89a'), ...u16le(16), ...u16le(24), 0, 0, 0]);
  const junk = Uint8Array.from([1, 2, 3, 4]);

  assert.deepEqual(
    [png, jpeg, vp8, vp8l, vp8x, avif, gif, junk].map((b) => {
      const r = inspectImageHeaderBytes(b);
      return `${r.format}:${r.width}x${r.height}:${r.valid}`;
    }),
    ['png:1200x630:true', 'jpeg:640x480:true', 'webp:800x600:true', 'webp:320x200:true', 'webp:1920x1080:true', 'avif:3840x2160:true', 'gif:16x24:true', 'unknown:0x0:false']
  );
  assert.ok(inspectImageHeaderBytes(jpeg).details.startsWith('SOF2 progressive'));
  assert.ok(inspectImageHeaderBytes(vp8l).details.includes('alpha=1'));
  assert.ok(inspectImageHeaderBytes(avif).details.includes('ispe found'));

  const entries = [
    { name: 'card.png', bytes: png },
    { name: 'photo.jpg', bytes: jpeg },
    { name: 'lossy.webp', bytes: vp8 },
    { name: 'lossless.webp', bytes: vp8l.buffer },
    { name: 'C:\\shots\\lossless.webp', bytes: vp8x },
    { name: 'hero.avif', bytes: avif },
    { name: 'dot.gif', bytes: gif },
    { name: 'notes.bin', data: junk },
  ];
  const res = inspectImageHeaderAndPackZip(entries, { manifest: true });
  assert.equal(res.ok, true);
  assert.equal(res.count, 8);
  assert.equal(res.validCount, 7);
  assert.equal(res.images[4].name, 'lossless-2.webp', 'Duplicate basenames must be de-conflicted');
  assert.deepEqual(res.zipEntries.slice(-1), ['manifest.json']);
  assert.deepEqual([...res.zip.subarray(0, 4)], [0x50, 0x4b, 0x03, 0x04]);
  assert.deepEqual(Buffer.from(res.zip), Buffer.from(inspectImageHeaderAndPackZip(entries, { manifest: true }).zip), 'Fixed-date ZIP must be byte-identical');
  assert.equal(inspectImageHeaderAndPackZip(entries, { zip: false }).zip, null);
  assert.equal(inspectImageHeaderAndPackZip([]).ok, false);

  const py = `
import base64, io, json, zipfile, zlib
data = base64.b64decode("${Buffer.from(res.zip).toString('base64')}")
with zipfile.ZipFile(io.BytesIO(data)) as zf:
    assert zf.testzip() is None
    names = zf.namelist()
    assert names[-1] == "manifest.json" and len(names) == 9, names
    manifest = json.loads(zf.read("manifest.json"))
    assert len(manifest["files"]) == 8
    for f in manifest["files"]:
        assert format(zlib.crc32(zf.read(f["name"])) & 0xffffffff, "08x") == f["crc32"], f["name"]
    assert zf.getinfo("hero.avif").compress_type == zipfile.ZIP_STORED
print("IMAGE_ZIP_OK", len(names))
`;
  assert.ok(execFileSync(PYTHON_BIN, ['-c', py], { encoding: 'utf-8' }).includes('IMAGE_ZIP_OK 9'));
});

test('68. Markdown -> DOCX: valid PKZIP + OOXML parts, headings H1-H4, runs, lists, code, links & GFM tables', () => {
  const md = [
    '# Quarterly Report',
    '',
    'Some **bold**, *italic*, ***both***, `inline <code>` and a [link](https://amiyaaa.com/) with snake_case_var kept.',
    '',
    '## Lists',
    '',
    '- alpha',
    '- beta',
    '  - nested beta',
    '- [x] done task',
    '',
    '3. third',
    '4. fourth',
    '',
    '### Table',
    '',
    '| Metric | Q3 | Q4 |',
    '|:--|:-:|--:|',
    '| Tools | 65 | 70 |',
    '| Pipes | 2 \\| 3 | ok |',
    '',
    '```js',
    'if (a < b && c > d) {',
    '\treturn "x";',
    '}',
    '```',
    '',
    '> Quoted insight',
    '',
    '---',
    '',
    '##### Deep Heading',
  ].join('\n');
  const res = convertMarkdownToDocxBytes(md, { pageSize: 'Letter', fileName: 'report' });
  assert.equal(res.ok, true);
  assert.equal(res.fileName, 'report.docx');
  assert.deepEqual(res.parts, ['[Content_Types].xml', '_rels/.rels', 'word/_rels/document.xml.rels', 'word/document.xml', 'word/styles.xml', 'word/numbering.xml']);
  assert.equal(res.stats.headings, 4);
  assert.equal(res.stats.tables, 1);
  assert.equal(res.stats.codeBlocks, 1);
  assert.equal(res.stats.listItems, 6);
  assert.equal(res.stats.links, 1);
  assert.equal(res.stats.quotes, 1);
  const x = res.documentXml;
  for (const needle of [
    '<w:pStyle w:val="Heading1"/>',
    '<w:pStyle w:val="Heading2"/>',
    '<w:pStyle w:val="Heading3"/>',
    '<w:pStyle w:val="Heading4"/>',
    '<w:rPr><w:b/></w:rPr><w:t xml:space="preserve">bold</w:t>',
    '<w:rPr><w:i/></w:rPr><w:t xml:space="preserve">italic</w:t>',
    '<w:rPr><w:b/><w:i/></w:rPr><w:t xml:space="preserve">both</w:t>',
    'w:ascii="Consolas"',
    'inline &lt;code&gt;',
    '<w:hyperlink r:id="rId3" w:history="1">',
    'snake_case_var',
    '<w:numPr><w:ilvl w:val="1"/><w:numId w:val="1"/></w:numPr>',
    '<w:numId w:val="2"/>',
    '\u2611 done task',
    '<w:tbl>',
    '<w:trPr><w:tblHeader/></w:trPr>',
    '<w:jc w:val="center"/>',
    '<w:jc w:val="right"/>',
    '2 | 3',
    'if (a &lt; b &amp;&amp; c &gt; d) {',
    '    return &quot;x&quot;;',
    '<w:pStyle w:val="Quote"/>',
    '<w:pgSz w:w="12240" w:h="15840"/>',
  ]) {
    assert.ok(x.includes(needle), `document.xml missing ${needle}`);
  }
  assert.deepEqual([...res.bytes.subarray(0, 4)], [0x50, 0x4b, 0x03, 0x04]);
  assert.ok(Buffer.from(res.bytes).toString('utf8').includes(x), 'STORE zip must embed word/document.xml verbatim');
  assert.deepEqual(Buffer.from(res.bytes), Buffer.from(convertMarkdownToDocxBytes(md, { pageSize: 'Letter', fileName: 'report' }).bytes), 'DOCX bytes must be deterministic');
  assert.equal(convertMarkdownToDocxBytes('   ').ok, false);

  const py = `
import base64, io, zipfile, xml.dom.minidom
data = base64.b64decode("${Buffer.from(res.bytes).toString('base64')}")
with zipfile.ZipFile(io.BytesIO(data)) as zf:
    assert zf.testzip() is None
    names = zf.namelist()
    for required in ["[Content_Types].xml", "_rels/.rels", "word/_rels/document.xml.rels", "word/document.xml", "word/styles.xml", "word/numbering.xml"]:
        assert required in names, required
    for n in names:
        xml.dom.minidom.parseString(zf.read(n))
    ct = zf.read("[Content_Types].xml").decode()
    assert "wordprocessingml.document.main+xml" in ct
    doc = xml.dom.minidom.parseString(zf.read("word/document.xml"))
    W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    assert len(doc.getElementsByTagNameNS(W, "tbl")) == 1
    assert len(doc.getElementsByTagNameNS(W, "tr")) == 3
    rels = zf.read("word/_rels/document.xml.rels").decode()
    assert 'Target="https://amiyaaa.com/" TargetMode="External"' in rels
    assert "w:abstractNum" in zf.read("word/numbering.xml").decode()
print("DOCX_OOXML_OK", len(names))
`;
  assert.ok(execFileSync(PYTHON_BIN, ['-c', py], { encoding: 'utf-8' }).includes('DOCX_OOXML_OK 6'));
});

test('69. Base64/Base64URL/Hex/Data URI: RFC 4648 vectors, strict errors, MIME sniffing & FIPS 180-4 SHA-256 (NIST "abc")', () => {
  assert.equal(sha256HexFips('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(sha256HexFips(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  assert.equal(sha256HexFips('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq'), '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1');
  for (let len = 0; len <= 130; len += 1) {
    const buf = Uint8Array.from({ length: len }, (_, i) => (i * 131 + len * 7) & 255);
    assert.equal(sha256HexFips(buf), createHash('sha256').update(buf).digest('hex'), `SHA-256 mismatch at length ${len}`);
  }

  const abc = convertBase64HexDataUri('abc', { from: 'text' });
  assert.equal(abc.ok, true);
  assert.equal(abc.sha256, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(abc.base64, 'YWJj');
  assert.equal(abc.hex, '616263');
  assert.equal(abc.dataUri, 'data:text/plain;base64,YWJj');

  const vectors = { '': '', f: 'Zg==', fo: 'Zm8=', foo: 'Zm9v', foob: 'Zm9vYg==', fooba: 'Zm9vYmE=', foobar: 'Zm9vYmFy' };
  for (const [plain, b64] of Object.entries(vectors)) {
    assert.equal(bytesToBase64Rfc4648(new TextEncoder().encode(plain)), b64, `RFC 4648 encode "${plain}"`);
    assert.equal(new TextDecoder().decode(base64Rfc4648ToBytes(b64)), plain, `RFC 4648 decode "${b64}"`);
    assert.equal(bytesToBase64Rfc4648(new TextEncoder().encode(plain)), Buffer.from(plain).toString('base64'));
  }
  const fbfffe = Uint8Array.from([0xfb, 0xff, 0xfe]);
  assert.equal(bytesToBase64Rfc4648(fbfffe), '+//+');
  assert.equal(bytesToBase64Rfc4648(fbfffe, true), '-__-');
  assert.deepEqual([...convertBase64HexDataUri('-__-', { from: 'base64url' }).bytes], [0xfb, 0xff, 0xfe]);

  const url = convertBase64HexDataUri('PDw_Pz8-Pg');
  assert.equal(url.from, 'base64url');
  assert.equal(url.text, '<<???>>');
  assert.equal(url.base64, 'PDw/Pz8+Pg==');

  const pngUri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
  const png = convertBase64HexDataUri(pngUri);
  assert.equal(png.from, 'datauri');
  assert.equal(png.byteLength, 70);
  assert.equal(png.mime.mime, 'image/png');
  assert.equal(png.mime.declared, 'image/png');
  assert.equal(png.isUtf8, false);
  assert.equal(png.text, null);
  assert.equal(png.dataUri, pngUri, 'Data URI must round-trip');
  assert.ok(png.hexDump.startsWith('00000000  89 50 4e 47 0d 0a 1a 0a'));
  assert.equal(png.sha256, createHash('sha256').update(Buffer.from(pngUri.split(',')[1], 'base64')).digest('hex'));

  const hex = convertBase64HexDataUri('0x25 0x50 0x44 0x46 2d 31 2e 37');
  assert.equal(hex.from, 'hex');
  assert.equal(hex.text, '%PDF-1.7');
  assert.equal(hex.mime.mime, 'application/pdf');
  const pct = convertBase64HexDataUri('data:,Hello%2C%20World%21');
  assert.equal(pct.text, 'Hello, World!');
  assert.equal(pct.mime.effective, 'text/plain');
  const bytesIn = convertBase64HexDataUri(Uint8Array.from([0, 1, 2, 255]));
  assert.equal(bytesIn.from, 'bytes');
  assert.equal(bytesIn.mime.mime, 'application/octet-stream');
  assert.equal(bytesIn.base64url, 'AAEC_w');
  const wrapped = convertBase64HexDataUri(new Uint8Array(100), { lineWrap: 76 });
  assert.ok(wrapped.base64.includes('\r\n') && wrapped.base64.split('\r\n').every((l) => l.length <= 76));
  assert.ok(!wrapped.dataUri.includes('\r\n'), 'Data URI must never contain line breaks');

  assert.match(convertBase64HexDataUri('abc$', { from: 'base64' }).error, /Invalid Base64/);
  assert.match(convertBase64HexDataUri('Zg=', { from: 'base64' }).error, /padding/);
  assert.match(convertBase64HexDataUri('ZmA9Z', { from: 'base64' }).error, /length/);
  assert.match(convertBase64HexDataUri('abc', { from: 'hex' }).error, /odd number/);
  assert.match(convertBase64HexDataUri('xyz1', { from: 'hex' }).error, /Invalid hex/);
  assert.equal(convertBase64HexDataUri('', {}).ok, false);

  assert.equal(sniffBinaryMime(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0])).mime, 'image/jpeg');
  assert.equal(sniffBinaryMime(new TextEncoder().encode('GIF89a\x01\x00')).mime, 'image/gif');
  assert.equal(sniffBinaryMime(Uint8Array.from([...Buffer.from('RIFF'), 0, 0, 0, 0, ...Buffer.from('WEBPVP8 ')])).mime, 'image/webp');
  assert.equal(sniffBinaryMime(buildStoredZipBytes([{ name: 'a.txt', data: 'a' }])).mime, 'application/zip');
  assert.equal(sniffBinaryMime(new TextEncoder().encode('{"a":1}')).mime, 'application/json');
  assert.equal(sniffBinaryMime(new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>')).mime, 'image/svg+xml');
  assert.equal(sniffBinaryMime(new TextEncoder().encode('plain words')).mime, 'text/plain');
});

test('70. Offline PDF Metadata Scrubber & PII Redactor (Info/XMP/OpenAction/Annots/PII scrub + verification)', () => {
  const sampleBytes = createSampleSensitivePdfBytes();
  assert.ok(sampleBytes instanceof Uint8Array && sampleBytes.length > 500, 'Sample sensitive PDF must be non-empty');

  const res = auditAndSanitizePdfBytes(sampleBytes, { customTerms: 'Project Helios' });
  assert.equal(res.ok, true, 'Scrubbing sample sensitive PDF must succeed');
  assert.ok(res.before.riskScore >= 80, `Expected high pre-scrub risk score, got ${res.before.riskScore}`);
  assert.ok(res.before.infoFieldsFound.length >= 6, 'Expected pre-scrub /Info metadata fields');
  assert.equal(res.before.xmpCount, 1, 'Expected 1 pre-scrub XMP metadata stream');
  assert.ok(res.before.jsCount >= 1 && res.before.openActionCount >= 1, 'Expected pre-scrub JS + OpenAction');
  assert.ok(res.before.annotCount >= 1, 'Expected pre-scrub annotation object');
  assert.ok(res.totalStreamRedactions >= 6, `Expected >= 6 uncompressed stream PII redactions, got ${res.totalStreamRedactions}`);

  // Re-inspect scrubbed PDF bytes with real PDF metadata parser
  const postMeta = inspectPdfBytesMetadata(res.sanitizedBytes);
  assert.equal(postMeta.valid, true, 'Scrubbed PDF must remain structurally valid');
  assert.equal(postMeta.pageCount, 2, 'Scrubbed PDF must preserve both pages');
  assert.equal(res.after.riskScore, 0, `Expected post-scrub riskScore 0, got ${res.after.riskScore}`);
  assert.equal(res.after.riskLevel, 'CLEAN');
  assert.equal(res.after.infoFieldsFound.length, 0, 'All /Info fields must be stripped');
  assert.equal(res.after.xmpCount, 0, 'XMP metadata stream must be stripped');
  assert.equal(res.after.jsCount, 0, 'JavaScript triggers must be stripped');
  assert.equal(res.after.openActionCount, 0, 'OpenAction triggers must be stripped');
  assert.equal(res.after.annotCount, 0, 'Annotations must be stripped');
  assert.equal(res.after.eofCount, 1, 'Scrubbed PDF must have a single %%EOF revision');

  const scrubbedText = Buffer.from(res.sanitizedBytes).toString('latin1');
  for (const leaked of ['alex.chen@example.com', 'finance.ops@example.org', '000-12-3456', '192.0.2.45', 'Project Helios', 'CORP-LAPTOP-42', 'Legal Reviewer', 'app.alert']) {
    assert.ok(!scrubbedText.includes(leaked), `Sensitive literal "${leaked}" leaked in scrubbed PDF bytes`);
  }
  assert.ok(scrubbedText.includes('[REDACTED]'), 'Scrubbed stream should contain replacement marker');
  assert.ok(res.markdownReport.includes('After Risk') && res.markdownReport.includes('CLEAN'));

  // Reject invalid PDF input cleanly
  const bad = auditAndSanitizePdfBytes(new TextEncoder().encode('not a pdf'));
  assert.equal(bad.ok, false);

  // Verify standalone PII redactor across emails, SSN, Luhn credit card, phone, IPv4 & custom keyword
  const piiText = 'Mail a@example.com, call +1-555-010-9988, SSN 123-45-6789, card 4111-1111-1111-1111, IP 203.0.113.7, Codename Apollo.';
  const piiRes = redactPiiTextOffline(piiText, { customTerms: 'Codename Apollo', replacement: '[MASK]' });
  assert.equal(piiRes.counts.emails, 1);
  assert.equal(piiRes.counts.phones, 1);
  assert.equal(piiRes.counts.ssn, 1);
  assert.equal(piiRes.counts.cards, 1);
  assert.equal(piiRes.counts.ips, 1);
  assert.equal(piiRes.counts.custom, 1);
  assert.equal(piiRes.totalRedactions, 6);
  assert.ok(!piiRes.redactedText.includes('4111-1111-1111-1111') && !piiRes.redactedText.includes('Codename Apollo'));
});

console.log('\n=== 2. Dist Completeness, SEO Canonicals, SERP Bounds & Link Checks ===');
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
  'chatgpt-json-to-markdown.html',
  'youtube-transcript-to-obsidian-markdown.html',
  'json-csv-to-typescript-sql-schema.html',
  'wcag-color-contrast-tailwind-theme.html',
  'pdf-merge-split-offline.html',
  'svg-to-favicon-pwa-icon-kit.html',
  'curl-to-fetch-python-typescript.html',
  'regex-explainer-redos-checker.html',
  'prompt-template-token-counter.html',
  'csv-diff-comparison-offline.html',
  'jwt-decoder-csp-security-auditor.html',
  'sql-to-erd-mermaid-svg-diagram.html',
  'cron-expression-explainer-timezone.html',
  'oklch-tailwind-palette-generator.html',
  'json-yaml-toml-schema-converter.html',
  'markdown-to-html-slides-deck.html',
  'sql-formatter-dialect-index-advisor.html',
  'svg-path-optimizer-sprite-animator.html',
  'ipv4-ipv6-cidr-vlsm-subnet-calculator.html',
  'dijkstra-shortest-path-dp-table-visualizer.html',
  'markdown-kanban-gantt-critical-path.html',
  'totp-uri-http-security-headers-auditor.html',
  'prisma-sql-state-machine-mermaid-svg.html',
  'fighting-game-frame-data-punish-calculator.html',
  'monte-carlo-ev-kelly-criterion-calculator.html',
  'log-parser-template-cluster-pii-redactor.html',
  'git-merge-conflict-resolver-unified-diff.html',
  'url-tracking-stripper-bibtex-apa-citations.html',
  'har-waterfall-core-web-vitals-analyzer.html',
  'typescript-zod-json-schema-graphql-converter.html',
  'fluid-clamp-typography-font-cls-calculator.html',
  'vscode-snippet-generator-shell-parameterizer.html',
  'laser-grid-logic-puzzle-level-validator.html',
  'box-plot-sankey-radar-svg-chart-generator.html',
  'mock-sql-insert-csv-json-data-generator.html',
  'git-rebase-dag-conventional-changelog-builder.html',
  'wcag-22-html-aria-accessibility-auditor.html',
  'bionic-speed-reader-flesch-readability-score.html',
  'dockerfile-docker-compose-security-linter.html',
  'ab-test-sample-size-welch-t-bayesian-calculator.html',
  'csv-to-latex-booktabs-bibtex-cleaner.html',
  'qa-bug-report-github-jira-ticket-generator.html',
  'tactical-dice-probability-ev-simulator.html',
  'spreadsheet-formula-npv-irr-sensitivity-calculator.html',
  'llm-arena-bradley-terry-elo-rouge-kappa-calculator.html',
  'erlang-c-queueing-latency-slo-burn-rate-calculator.html',
  'synthetic-qa-form-test-data-playwright-locator.html',
  'metro-transit-line-transfer-dijkstra-capacity-calculator.html',
  'matrix-qr-svd-simplex-linear-programming-solver.html',
  'token-bucket-rate-limiter-kafka-partition-calculator.html',
  'i18n-json-missing-key-icu-plural-auditor.html',
  'html-broken-link-noopener-seo-meta-auditor.html',
  'factory-conveyor-belt-splitter-throughput-calculator.html',
  'csv-cleaner-deduplicator-offline.html',
  'og-image-social-card-generator.html',
  'avif-webp-to-png-jpg-offline.html',
  'markdown-to-docx-word-offline.html',
  'base64-file-hex-data-uri-offline.html',
  'pdf-metadata-pii-redactor-offline.html',
];

const productSlugs = [
  'cellloom',
  'tubeloom',
  'styleloom',
  'chatloom',
  'assetloom',
  'vaultloom',
  'microloom',
  'promptloom',
  'repoloom',
  'regexloom',
  'dataloom',
  'apiloom',
  'chronoloom',
  'diagramloom',
  'cryptoloom',
  'audioloom',
  'docloom',
  'markdownloom',
  'jsonloom',
  'cronloom',
  'colorloom',
  'sqlloom',
  'svgloom',
  'pixelloom',
  'gridloom',
  'algoloom',
  'netloom',
  'kanbanloom',
  'synthloom',
  'sf6loom',
  'evloom',
  'logloom',
  'mergeloom',
  'tabloom',
  'perfloom',
  'schemaloom',
  'typeloom',
  'sniploom',
  'vectorloom',
  'chartloom',
  'mockloom',
  'gitloom',
  'a11yloom',
  'readloom',
  'hexloom',
  'dockloom',
  'statloom',
  'texloom',
  'markloom',
  'dungeonloom',
  'sheetloom',
  'evalloom',
  'archloom',
  'formloom',
  'railsloom',
  'mathloom',
  'streamloom',
  'i18nloom',
  'linkloom',
  'factoryloom',
];

const gameSlugs = ['microloom', 'chronoloom', 'pixelloom', 'gridloom', 'synthloom', 'vectorloom', 'hexloom', 'dungeonloom', 'railsloom', 'factoryloom'];
const utilitySlugs = productSlugs.filter((s) => !gameSlugs.includes(s));

const requiredFiles = [
  'index.html',
  'styles.css',
  'sitemap.xml',
  'robots.txt',
  '_headers',
  '8f4e2c9a1d7b6e3f5a0c8d2e4b6f9a1c.txt',
  'tools/converters.js',
  ...toolFiles.map((f) => `tools/${f}`),
  ...productSlugs.map((slug) => `${slug}/index.html`),
  ...utilitySlugs.map((slug) => `${slug}/privacy.html`),
];

test('All required dist files (71 tools + 60 subsites + metadata) exist & sitemap has 132 unique extensionless URLs', () => {
  assert.equal(toolFiles.length, 71, 'Must test all 71 SEO tool files');
  assert.equal(productSlugs.length, 60, 'Must test all 60 product subsites');
  assert.equal(gameSlugs.length, 10, 'Must cover all 10 HTML5 game subsites');
  assert.equal(utilitySlugs.length, 50, 'Must cover all 50 utility/extension subsites');
  for (const rel of requiredFiles) {
    const full = path.join(DIST, rel);
    assert.ok(fs.existsSync(full), `Missing dist file: ${rel}`);
  }
  const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8');
  const locMatches = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locMatches.length, 132, `Expected 132 canonical URLs in sitemap.xml, got ${locMatches.length}`);
  assert.equal(new Set(locMatches).size, 132, 'All 132 sitemap URLs must be unique');
  assert.ok(locMatches.every((u) => u.startsWith('https://amiyaaa.com/')), 'All sitemap URLs must use https://amiyaaa.com/');
  assert.ok(!locMatches.some((u) => u.endsWith('.html')), 'sitemap.xml must not contain .html URLs (prevents Cloudflare Pages 308 redirects)');
  const toolLocs = locMatches.filter((u) => u.startsWith('https://amiyaaa.com/tools/'));
  assert.equal(toolLocs.length, 71, 'sitemap.xml must list all 71 tool URLs');
  for (const u of toolLocs) {
    const slug = u.slice('https://amiyaaa.com/tools/'.length);
    assert.ok(/^[a-z0-9-]+$/.test(slug), `Tool sitemap URL must be a clean extensionless slug: ${u}`);
    assert.ok(fs.existsSync(path.join(DIST, 'tools', `${slug}.html`)), `Pretty URL ${u} must be backed by dist/tools/${slug}.html`);
  }
  console.log(`    SITEMAP_OK urls=${locMatches.length} unique=${new Set(locMatches).size} tools=${toolLocs.length} html_urls=0`);

  const hubHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
  assert.ok(hubHtml.includes('71 Free Online Tools'), 'Homepage should advertise 71 Free Online Tools');
  assert.ok(hubHtml.includes('60 Privacy-First Products'), 'Homepage should advertise 60 Privacy-First Products');
  assert.ok(hubHtml.includes('href="./tools/csv-cleaner-deduplicator-offline"'), 'Homepage tool cards must use extensionless ./tools/<slug> links');
  assert.ok(hubHtml.includes('href="./tools/pdf-metadata-pii-redactor-offline"'), 'Homepage tool cards must link to new Tool #71');

  for (const slug of utilitySlugs) {
    const subHtml = fs.readFileSync(path.join(DIST, slug, 'index.html'), 'utf-8');
    assert.ok(subHtml.includes('71 Free Online Tools'), `Top ecosystem nav bar on ${slug} should display 71 Free Online Tools`);
  }
  // Games must skip eco-bar & declare VideoGame JSON-LD
  for (const gameSlug of gameSlugs) {
    const gameHtml = fs.readFileSync(path.join(DIST, gameSlug, 'index.html'), 'utf-8');
    assert.ok(!gameHtml.includes('data-nana-eco-bar'), `Game subsite ${gameSlug} must skip top eco-bar`);
    assert.ok(gameHtml.includes('"VideoGame"'), `Game subsite ${gameSlug} must declare VideoGame JSON-LD`);
  }
  // Verify FormLoom & LinkLoom demo.html links are rewritten to their live hub micro-tools
  for (const fn of ['index.html', 'privacy.html']) {
    const flHtml = fs.readFileSync(path.join(DIST, 'formloom', fn), 'utf-8');
    assert.ok(!flHtml.includes('/formloom/demo.html'), `Unrewritten /formloom/demo.html in formloom/${fn}`);
    assert.ok(
      flHtml.includes('../tools/synthetic-qa-form-test-data-playwright-locator"'),
      `Missing rewritten extensionless tool link in formloom/${fn}`
    );
    const llHtml = fs.readFileSync(path.join(DIST, 'linkloom', fn), 'utf-8');
    assert.ok(!llHtml.includes('/linkloom/demo.html'), `Unrewritten /linkloom/demo.html in linkloom/${fn}`);
    assert.ok(
      llHtml.includes('../tools/html-broken-link-noopener-seo-meta-auditor"'),
      `Missing rewritten extensionless tool link in linkloom/${fn}`
    );
  }
});

test('Tool pages use extensionless canonical, og:url & SoftwareApplication.url (/tools/<slug>)', () => {
  for (const f of toolFiles) {
    const slug = f.replace(/\.html$/i, '');
    const html = fs.readFileSync(path.join(DIST, 'tools', f), 'utf-8');
    assert.ok(html.includes(`<link rel="canonical" href="https://amiyaaa.com/tools/${slug}" />`), `Canonical must be extensionless in tools/${f}`);
    const app = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1]))
      .find((b) => b['@type'] === 'SoftwareApplication');
    assert.equal(app.url, `https://amiyaaa.com/tools/${slug}`, `SoftwareApplication.url must be extensionless in tools/${f}`);
    assert.ok(!/href="\.\/[a-z0-9-]+\.html"/.test(html), `Related tool links must be extensionless in tools/${f}`);
  }
});

test('Zero-SEO-warning audit: homepage + all 71 tools satisfy strict <title> 40-58 chars, <meta description> 120-155 chars & 4/4 OG tags', () => {
  const seoTargets = [
    { rel: 'index.html', expectedUrl: 'https://amiyaaa.com/' },
    ...toolFiles.map((f) => ({ rel: `tools/${f}`, expectedUrl: `https://amiyaaa.com/tools/${f.replace(/\.html$/i, '')}` })),
  ];
  let minTitle = Infinity;
  let maxTitle = 0;
  let minDesc = Infinity;
  let maxDesc = 0;

  for (const { rel, expectedUrl } of seoTargets) {
    const html = fs.readFileSync(path.join(DIST, rel), 'utf-8');
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleMatch, `Missing <title> in ${rel}`);
    const titleLen = titleMatch[1].trim().length;
    minTitle = Math.min(minTitle, titleLen);
    maxTitle = Math.max(maxTitle, titleLen);
    assert.ok(titleLen >= 40 && titleLen <= 58, `Title length out of strict SERP bounds (40-58) in ${rel}: ${titleLen} ("${titleMatch[1]}")`);

    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
    assert.ok(descMatch, `Missing <meta name="description"> in ${rel}`);
    const descLen = descMatch[1].trim().length;
    minDesc = Math.min(minDesc, descLen);
    maxDesc = Math.max(maxDesc, descLen);
    assert.ok(descLen >= 120 && descLen <= 155, `Meta description length out of strict SERP bounds (120-155) in ${rel}: ${descLen}`);

    assert.ok(/<meta\s+property=["']og:title["']\s+content=["'][^"']+["']/i.test(html), `Missing og:title in ${rel}`);
    assert.ok(/<meta\s+property=["']og:description["']\s+content=["'][^"']+["']/i.test(html), `Missing og:description in ${rel}`);
    assert.ok(/<meta\s+property=["']og:type["']\s+content=["']website["']/i.test(html), `Missing og:type="website" in ${rel}`);
    assert.ok(html.includes(`property="og:url" content="${expectedUrl}"`), `Missing exact og:url="${expectedUrl}" in ${rel}`);
  }
  console.log(`    SEO_BOUNDS_OK pages=${seoTargets.length} title=${minTitle}-${maxTitle}ch desc=${minDesc}-${maxDesc}ch warnings=0`);
});

test('All 60/60 product subsites satisfy SERP bounds, exact canonical, 4/4 OG tags & valid JSON-LD', () => {
  let minT = Infinity;
  let maxT = 0;
  let minD = Infinity;
  let maxD = 0;
  for (const slug of productSlugs) {
    const rel = `${slug}/index.html`;
    const expectedUrl = `https://amiyaaa.com/${slug}/`;
    const html = fs.readFileSync(path.join(DIST, rel), 'utf-8');
    const tM = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(tM, `Missing <title> in ${rel}`);
    const tLen = tM[1].replace(/&amp;/g, '&').trim().length;
    minT = Math.min(minT, tLen);
    maxT = Math.max(maxT, tLen);
    assert.ok(tLen >= 30 && tLen <= 60, `Subsite title out of SERP bounds (30-60) in ${rel}: ${tLen}`);

    const dM =
      html.match(/<meta\s+[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
      html.match(/<meta\s+[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
    assert.ok(dM, `Missing <meta name="description"> in ${rel}`);
    const dLen = dM[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim().length;
    minD = Math.min(minD, dLen);
    maxD = Math.max(maxD, dLen);
    assert.ok(dLen >= 120 && dLen <= 155, `Subsite description out of SERP bounds (120-155) in ${rel}: ${dLen}`);

    const cM =
      html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
      html.match(/<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
    assert.ok(cM && cM[1] === expectedUrl, `Canonical mismatch in ${rel}: expected ${expectedUrl}`);
    assert.ok(/property=["']og:title["']/i.test(html), `Missing og:title in ${rel}`);
    assert.ok(/property=["']og:description["']/i.test(html), `Missing og:description in ${rel}`);
    assert.ok(/property=["']og:type["']/i.test(html), `Missing og:type in ${rel}`);
    assert.ok(/property=["']og:url["']/i.test(html), `Missing og:url in ${rel}`);

    const ldBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    assert.ok(ldBlocks.length >= 1, `Missing JSON-LD in ${rel}`);
    for (const blk of ldBlocks) JSON.parse(blk[1]);
  }
  console.log(`    SUBSITES_SEO_OK pages=${productSlugs.length} title=${minT}-${maxT}ch desc=${minD}-${maxD}ch warnings=0`);
});

test('All 71/71 tools include valid SoftwareApplication + FAQPage JSON-LD & valid inline JS', () => {
  for (const f of toolFiles) {
    const html = fs.readFileSync(path.join(DIST, 'tools', f), 'utf-8');
    const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const types = ldBlocks.map((b) => b['@type']);
    assert.ok(types.includes('SoftwareApplication'), `Missing SoftwareApplication JSON-LD in ${f}`);
    assert.ok(types.includes('FAQPage'), `Missing FAQPage JSON-LD in ${f}`);
  }
  // Syntax-check all inline scripts across all 35 tool pages using Node Function check
  for (const f of toolFiles) {
    const html = fs.readFileSync(path.join(DIST, 'tools', f), 'utf-8');
    const scriptMatches = [...html.matchAll(/<script(?:\s+type="module")?>([\s\S]*?)<\/script>/g)];
    assert.ok(scriptMatches.length >= 1, `Expected inline script in tools/${f}`);
    for (const sm of scriptMatches) {
      const code = sm[1].replace(/^\s*import\s+[\s\S]*?;\s*$/gm, '');
      new Function(code);
    }
  }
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
  assert.ok(htmlFiles.length >= 186, `Expected >= 186 HTML files (hub + 71 tools + 60 subsites + 50 privacy), found ${htmlFiles.length}`);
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

test('Zero broken internal links (Pretty URLs aware) & zero internal /tools/*.html 308 links across ALL dist HTML', () => {
  const pages = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) pages.push(full);
    }
  }
  walk(DIST);
  assert.ok(pages.length >= 186, `Expected >= 186 dist HTML pages for link audit, found ${pages.length}`);
  const TOOLS_DIR = path.join(DIST, 'tools');
  const broken = [];
  const redirecting = [];
  let checked = 0;
  // Cloudflare Pages Pretty URLs: /tools/<slug> is served from dist/tools/<slug>.html (HTTP 200)
  const resolveTarget = (absPath) => {
    if (fs.existsSync(absPath) && fs.statSync(absPath).isDirectory()) return path.join(absPath, 'index.html');
    return absPath;
  };
  const exists = (absPath) => fs.existsSync(absPath) || fs.existsSync(absPath + '.html');
  const isToolHtml = (absPath) => path.dirname(absPath) === TOOLS_DIR && /\.html$/i.test(absPath);
  for (const page of pages) {
    const html = fs.readFileSync(page, 'utf-8');
    const relPage = path.relative(DIST, page);
    const matches = [...html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)];
    for (const m of matches) {
      const target = m[1];
      if (/^(mailto:|#|data:|javascript:|blob:)/i.test(target)) continue;
      let absResolved;
      if (/^https?:\/\//i.test(target)) {
        if (!/^https:\/\/amiyaaa\.com\//i.test(target)) continue;
        const u = new URL(target);
        const relPath = decodeURIComponent(u.pathname).replace(/^\/+/, '');
        absResolved = resolveTarget(relPath ? path.join(DIST, relPath) : path.join(DIST, 'index.html'));
      } else {
        const cleanPath = target.split('#')[0].split('?')[0];
        if (!cleanPath) continue;
        absResolved = resolveTarget(
          cleanPath.startsWith('/') ? path.join(DIST, cleanPath.slice(1)) : path.resolve(path.dirname(page), cleanPath)
        );
      }
      checked += 1;
      if (!exists(absResolved)) broken.push(`"${target}" in ${relPage} -> ${absResolved}`);
      if (isToolHtml(absResolved)) redirecting.push(`"${target}" in ${relPage}`);
    }
  }
  assert.equal(broken.length, 0, `Broken internal links:\n${broken.slice(0, 20).join('\n')}`);
  assert.equal(redirecting.length, 0, `Internal /tools/*.html links trigger Cloudflare Pages 308 redirects:\n${redirecting.slice(0, 20).join('\n')}`);
  console.log(`    LINKS_AUDITED_OK pages=${pages.length} links=${checked} broken=0 tool_html_308_links=0`);
});

test('Zero eval()/new Function() in src/converters.mjs & refreshed v1.2.0 regexloom/jsonloom/sqlloom subsites', () => {
  const convSrc = fs.readFileSync(path.join(ROOT, 'src', 'converters.mjs'), 'utf-8');
  const strippedSrc = convSrc
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '')
    .replace(/'(?:\\.|[^'\\\n])*'/g, "''")
    .replace(/"(?:\\.|[^"\\\n])*"/g, '""');
  assert.ok(!/\beval\s*\(/.test(strippedSrc), 'src/converters.mjs must not call eval()');
  assert.ok(!/\bnew\s+Function\s*\(/.test(strippedSrc), 'src/converters.mjs must not call new Function()');
  for (const slug of ['regexloom', 'jsonloom', 'sqlloom']) {
    const html = fs.readFileSync(path.join(DIST, slug, 'index.html'), 'utf-8');
    assert.ok(html.includes('"softwareVersion": "1.2.0"'), `Expected refreshed v1.2.0 in dist/${slug}/index.html`);
  }
});

test('Zero secret/token/PEM/JWT literal patterns leaked in dist text files', () => {
  const secretRegex = /(polar_oat_|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z\-_]{25,}|sk-[A-Za-z0-9]{20,}|sk_live_[A-Za-z0-9]{16,}|xox[baprs]-[A-Za-z0-9-]{10,}|BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,})/;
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
  assert.ok(size > 10000 && size < 25 * 1024 * 1024, `Unexpected zip size: ${size}`);
  const py = `
import zipfile
with zipfile.ZipFile(r"${ZIP}") as zf:
    assert zf.testzip() is None, "ZIP CRC check failed"
    names = zf.namelist()
assert "index.html" in names
assert "sitemap.xml" in names
assert "8f4e2c9a1d7b6e3f5a0c8d2e4b6f9a1c.txt" in names
for tool in ${JSON.stringify(toolFiles.map((f) => `tools/${f}`))}:
    assert tool in names, f"Missing {tool}"
for slug in ${JSON.stringify(productSlugs)}:
    assert f"{slug}/index.html" in names, f"Missing {slug}/index.html"
assert not any("\\\\" in n for n in names)
assert not any(n.split("/")[-1].startswith(".") for n in names)
print(f"ZIP_VERIFIED entries={len(names)} bytes=${size}")
`;
  const out = execFileSync(PYTHON_BIN, ['-c', py], { encoding: 'utf-8' });
  console.log('   ', out.trim());
});

console.log(`\nVERIFY_ALL_PASSED (${passed} checks passed)`);
