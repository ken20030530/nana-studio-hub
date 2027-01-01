/**
 * Pure client-side & Node-compatible converters for Nana Studio (amiyaaa.com) 70 free SEO tools (68 engines).
 * v3.9.0 adds: cleanAndDeduplicateCsv, generateOgSocialCardKit, inspectImageHeaderAndPackZip,
 * convertMarkdownToDocxBytes and convertBase64HexDataUri.
 * Zero external dependencies, 100% local execution.
 */

function escapeCsvCell(val) {
  let s = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(s)) {
    s = "'" + s;
  }
  if (/[",\n]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function escapeMdCell(val) {
  return String(val ?? '')
    .replace(/\r?\n/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHtmlEntities(str) {
  return String(str)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripTags(html) {
  return decodeHtmlEntities(String(html).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function parseHtmlTableRows(html) {
  const trMatches = [...String(html).matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  const matrix = [];
  for (const m of trMatches) {
    const cellMatches = [...m[1].matchAll(/<(th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi)];
    if (!cellMatches.length) continue;
    const row = [];
    for (const cm of cellMatches) {
      const attrs = cm[2] || '';
      const colspanMatch = attrs.match(/colspan\s*=\s*["']?(\d+)/i);
      const span = Math.max(1, Math.min(20, colspanMatch ? parseInt(colspanMatch[1], 10) : 1));
      const text = stripTags(cm[3]);
      for (let i = 0; i < span; i += 1) {
        row.push(i === 0 ? text : '');
      }
    }
    matrix.push(row);
  }
  return matrix;
}

function parseDelimitedRows(text) {
  const lines = String(text)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0);
  if (!lines.length) return [];
  const hasTabs = lines.some((l) => l.includes('\t'));
  const delim = hasTabs ? '\t' : ',';
  return lines.map((line) => {
    if (delim === '\t') {
      return line.split('\t').map((c) => c.trim());
    }
    const cells = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        cells.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    cells.push(cur.trim());
    return cells;
  });
}

function matrixToOutputs(matrix) {
  if (!matrix.length) {
    return { headers: [], rows: [], csv: '', tsv: '', markdown: '' };
  }
  const colCount = Math.max(...matrix.map((r) => r.length));
  const normalized = matrix.map((r) => {
    const padded = [...r];
    while (padded.length < colCount) padded.push('');
    return padded;
  });
  const headers = normalized[0];
  const rows = normalized.slice(1);
  const csvLines = normalized.map((r) => r.map(escapeCsvCell).join(','));
  const tsvLines = normalized.map((r) => r.map((c) => String(c).replace(/\t/g, ' ')).join('\t'));
  const mdHeader = '| ' + headers.map(escapeMdCell).join(' | ') + ' |';
  const mdSep = '| ' + headers.map(() => '---').join(' | ') + ' |';
  const mdRows = rows.map((r) => '| ' + r.map(escapeMdCell).join(' | ') + ' |');
  return {
    headers,
    rows,
    csv: '\uFEFF' + csvLines.join('\r\n'),
    tsv: tsvLines.join('\n'),
    markdown: [mdHeader, mdSep, ...mdRows].join('\n'),
  };
}

/**
 * 1. HTML Table or TSV/CSV -> Clean UTF-8 CSV, TSV, and GFM Markdown Table
 */
export function htmlOrTsvToCsvAndMarkdown(input) {
  const raw = String(input ?? '').trim();
  if (!raw) return { headers: [], rows: [], csv: '', tsv: '', markdown: '' };
  const matrix = /<tr\b/i.test(raw) ? parseHtmlTableRows(raw) : parseDelimitedRows(raw);
  return matrixToOutputs(matrix);
}

function formatShortTimestamp(rawTime) {
  const m = String(rawTime).trim().match(/(?:(\d{1,2}):)?(\d{2}):(\d{2})[.,]\d+/);
  if (!m) return '00:00';
  const hrs = parseInt(m[1] || '0', 10);
  const mins = parseInt(m[2], 10);
  const secs = parseInt(m[3], 10);
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * 2. SRT / WebVTT Subtitle -> Clean Timestamped Markdown, Obsidian YAML, or Plain Text
 */
export function srtOrVttToMarkdown(input, options = {}) {
  const { includeTimestamps = true, format = 'markdown', title = 'Video Transcript Notes' } = options;
  const raw = String(input ?? '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) return { cues: [], output: '' };

  const blocks = raw.split(/\n{2,}/);
  const cues = [];
  let prevText = '';

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (/^WEBVTT\b/i.test(lines[0]) || /^NOTE\b/i.test(lines[0]) || /^STYLE\b/i.test(lines[0])) {
      continue;
    }
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx === -1) continue;
    const startRaw = lines[timeIdx].split('-->')[0].trim();
    const timestamp = formatShortTimestamp(startRaw);
    const bodyLines = lines
      .slice(timeIdx + 1)
      .map((l) => decodeHtmlEntities(l.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    const text = bodyLines.join(' ').trim();
    if (!text || text === prevText) continue;
    prevText = text;
    cues.push({ timestamp, text });
  }

  if (!cues.length) return { cues: [], output: '' };

  if (format === 'plain') {
    const output = cues.map((c) => (includeTimestamps ? `[${c.timestamp}] ${c.text}` : c.text)).join('\n');
    return { cues, output };
  }

  if (format === 'obsidian') {
    const frontmatter = [
      '---',
      `title: "${String(title).replace(/"/g, '\\"')}"`,
      'source: subtitle-import',
      'tags:',
      '  - transcript',
      '  - notes',
      '---',
      '',
      `# ${title}`,
      '',
    ];
    const body = cues.map((c) => (includeTimestamps ? `- **[${c.timestamp}]** ${c.text}` : `- ${c.text}`));
    return { cues, output: [...frontmatter, ...body].join('\n') };
  }

  const body = cues.map((c) => (includeTimestamps ? `- \`[${c.timestamp}]\` ${c.text}` : `- ${c.text}`));
  return { cues, output: body.join('\n') };
}

const SPACING_SCALE = {
  '0': '0',
  '0px': '0',
  '1px': 'px',
  '2px': '0.5',
  '4px': '1',
  '6px': '1.5',
  '8px': '2',
  '10px': '2.5',
  '12px': '3',
  '14px': '3.5',
  '16px': '4',
  '20px': '5',
  '24px': '6',
  '28px': '7',
  '32px': '8',
  '36px': '9',
  '40px': '10',
  '48px': '12',
  '56px': '14',
  '64px': '16',
  '1rem': '4',
  '1.5rem': '6',
  '2rem': '8',
};

function mapSpacing(prefix, val) {
  const parts = val.trim().split(/\s+/);
  const toTok = (v) => (SPACING_SCALE[v] !== undefined ? SPACING_SCALE[v] : `[${v}]`);
  if (parts.length === 1) return [`${prefix}-${toTok(parts[0])}`];
  if (parts.length === 2) return [`${prefix}y-${toTok(parts[0])}`, `${prefix}x-${toTok(parts[1])}`];
  if (parts.length === 4) {
    return [
      `${prefix}t-${toTok(parts[0])}`,
      `${prefix}r-${toTok(parts[1])}`,
      `${prefix}b-${toTok(parts[2])}`,
      `${prefix}l-${toTok(parts[3])}`,
    ];
  }
  return [`${prefix}-[${parts.join('_')}]`];
}

const FONT_SIZE_MAP = {
  '12px': 'text-xs',
  '14px': 'text-sm',
  '16px': 'text-base',
  '18px': 'text-lg',
  '20px': 'text-xl',
  '24px': 'text-2xl',
  '30px': 'text-3xl',
  '36px': 'text-4xl',
};

const FONT_WEIGHT_MAP = {
  '400': 'font-normal',
  normal: 'font-normal',
  '500': 'font-medium',
  '600': 'font-semibold',
  '700': 'font-bold',
  bold: 'font-bold',
  '800': 'font-extrabold',
};

const RADIUS_MAP = {
  '0': 'rounded-none',
  '0px': 'rounded-none',
  '4px': 'rounded',
  '6px': 'rounded-md',
  '8px': 'rounded-lg',
  '12px': 'rounded-xl',
  '16px': 'rounded-2xl',
  '9999px': 'rounded-full',
  '50%': 'rounded-full',
};

/**
 * 3. Raw CSS Declarations -> Tailwind CSS Utility Classes & React JSX className
 */
export function cssToTailwind(cssText) {
  const cleaned = String(cssText ?? '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^[^{]*\{/, '')
    .replace(/\}[^}]*$/, '')
    .trim();

  if (!cleaned) {
    return { classes: [], classString: '', htmlSnippet: '', jsxSnippet: '', unmapped: [] };
  }

  const classes = [];
  const unmapped = [];
  const decls = cleaned.split(';').map((d) => d.trim()).filter(Boolean);

  for (const decl of decls) {
    const colon = decl.indexOf(':');
    if (colon === -1) continue;
    const prop = decl.slice(0, colon).trim().toLowerCase();
    const val = decl.slice(colon + 1).replace(/!important/gi, '').trim();

    if (prop === 'display') {
      const m = { flex: 'flex', 'inline-flex': 'inline-flex', grid: 'grid', block: 'block', 'inline-block': 'inline-block', none: 'hidden' };
      if (m[val]) classes.push(m[val]);
      else unmapped.push(decl);
    } else if (prop === 'flex-direction') {
      const m = { row: 'flex-row', column: 'flex-col', 'row-reverse': 'flex-row-reverse', 'column-reverse': 'flex-col-reverse' };
      if (m[val]) classes.push(m[val]);
      else unmapped.push(decl);
    } else if (prop === 'justify-content') {
      const m = { center: 'justify-center', 'space-between': 'justify-between', 'space-around': 'justify-around', 'flex-start': 'justify-start', 'flex-end': 'justify-end' };
      if (m[val]) classes.push(m[val]);
      else unmapped.push(decl);
    } else if (prop === 'align-items') {
      const m = { center: 'items-center', 'flex-start': 'items-start', 'flex-end': 'items-end', stretch: 'items-stretch', baseline: 'items-baseline' };
      if (m[val]) classes.push(m[val]);
      else unmapped.push(decl);
    } else if (prop === 'gap') {
      classes.push(`gap-${SPACING_SCALE[val] !== undefined ? SPACING_SCALE[val] : `[${val.replace(/\s+/g, '_')}]`}`);
    } else if (prop === 'padding') {
      classes.push(...mapSpacing('p', val));
    } else if (prop === 'margin') {
      if (val === '0 auto') classes.push('mx-auto', 'my-0');
      else classes.push(...mapSpacing('m', val));
    } else if (prop === 'width') {
      if (val === '100%') classes.push('w-full');
      else if (val === 'auto') classes.push('w-auto');
      else classes.push(`w-${SPACING_SCALE[val] !== undefined ? SPACING_SCALE[val] : `[${val}]`}`);
    } else if (prop === 'height') {
      if (val === '100%') classes.push('h-full');
      else if (val === 'auto') classes.push('h-auto');
      else classes.push(`h-${SPACING_SCALE[val] !== undefined ? SPACING_SCALE[val] : `[${val}]`}`);
    } else if (prop === 'font-size') {
      classes.push(FONT_SIZE_MAP[val] || `text-[${val}]`);
    } else if (prop === 'font-weight') {
      classes.push(FONT_WEIGHT_MAP[val] || `font-[${val}]`);
    } else if (prop === 'text-align') {
      if (['left', 'center', 'right', 'justify'].includes(val)) classes.push(`text-${val}`);
      else unmapped.push(decl);
    } else if (prop === 'color') {
      classes.push(`text-[${val.replace(/\s+/g, '')}]`);
    } else if (prop === 'background' || prop === 'background-color') {
      if (/^(#|rgb|hsl)/i.test(val) || /^[a-z]+$/i.test(val)) {
        classes.push(`bg-[${val.replace(/\s+/g, '')}]`);
      } else {
        unmapped.push(decl);
      }
    } else if (prop === 'border-radius') {
      classes.push(RADIUS_MAP[val] || `rounded-[${val.replace(/\s+/g, '_')}]`);
    } else if (prop === 'position') {
      if (['relative', 'absolute', 'fixed', 'sticky', 'static'].includes(val)) classes.push(val);
      else unmapped.push(decl);
    } else if (prop === 'overflow') {
      if (['hidden', 'auto', 'scroll', 'visible'].includes(val)) classes.push(`overflow-${val}`);
      else unmapped.push(decl);
    } else if (prop === 'cursor') {
      if (['pointer', 'default', 'not-allowed', 'grab'].includes(val)) classes.push(`cursor-${val}`);
      else unmapped.push(decl);
    } else if (prop === 'box-shadow') {
      classes.push(val === 'none' ? 'shadow-none' : 'shadow-md');
    } else {
      unmapped.push(decl);
    }
  }

  const deduped = [...new Set(classes)];
  const classString = deduped.join(' ');
  return {
    classes: deduped,
    classString,
    htmlSnippet: `<div class="${classString}">\n  <!-- Component content -->\n</div>`,
    jsxSnippet: `export function Component() {\n  return (\n    <div className="${classString}">\n      {/* Component content */}\n    </div>\n  );\n}`,
    unmapped,
  };
}

/**
 * 4. Messy Copied AI Chat Text -> Clean Markdown / Obsidian Callouts with Normalized LaTeX
 */
export function cleanAiChatMarkdown(rawText, options = {}) {
  const { format = 'standard' } = options;
  let text = String(rawText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!text) return '';

  const uiNoise = new Set(['copy code', 'copy', 'edit', 'retry', 'share', 'good response', 'bad response', 'regenerate']);
  const lines = text.split('\n').filter((line) => !uiNoise.has(line.trim().toLowerCase()));
  text = lines.join('\n');

  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => `\n$$\n${inner.trim()}\n$$\n`);
  text = text.replace(/\\\((.+?)\\\)/g, (_, inner) => `$${inner.trim()}$`);

  const fenceMatches = text.match(/^```/gm) || [];
  if (fenceMatches.length % 2 === 1) {
    text += '\n```';
  }

  if (format === 'obsidian') {
    const blocks = text.split(/\n(?=(?:You|User|Human|ChatGPT|Claude|Gemini|DeepSeek|Assistant)\s*[:：])/i);
    const out = ['---', 'source: ai-chat-export', 'tags: [ai-notes]', '---', ''];
    for (const blk of blocks) {
      const m = blk.match(/^(You|User|Human|ChatGPT|Claude|Gemini|DeepSeek|Assistant)\s*[:：]\s*([\s\S]*)$/i);
      if (m) {
        const speaker = m[1];
        const isUser = /^(you|user|human)$/i.test(speaker);
        const callout = isUser ? '[!question]' : '[!abstract]';
        const bodyLines = m[2].trim().split('\n').map((l) => `> ${l}`);
        out.push(`> ${callout} ${speaker}`, ...bodyLines, '');
      } else {
        out.push(blk.trim(), '');
      }
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  text = text.replace(/^(You|User|Human|ChatGPT|Claude|Gemini|DeepSeek|Assistant)\s*[:：]\s*/gim, (_, sp) => `### ${sp}\n\n`);
  return text.replace(/\n{3,}/g, '\n\n').trim();
}

function flattenObject(obj, prefix = '', out = {}) {
  if (obj === null || obj === undefined) {
    if (prefix) out[prefix] = '';
    return out;
  }
  if (typeof obj !== 'object' || Array.isArray(obj)) {
    out[prefix || 'value'] = Array.isArray(obj) ? JSON.stringify(obj) : String(obj);
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      flattenObject(v, key, out);
    } else if (Array.isArray(v)) {
      out[key] = v.every((x) => x === null || typeof x !== 'object') ? v.join('; ') : JSON.stringify(v);
    } else {
      out[key] = v === null || v === undefined ? '' : String(v);
    }
  }
  return out;
}

/**
 * 5. JSON Array/Object -> Flattened CSV (UTF-8 BOM), Excel TSV & Markdown Table
 */
export function jsonToCsvAndMarkdown(jsonInput) {
  const raw = String(jsonInput ?? '').trim();
  if (!raw) return { headers: [], rows: [], csv: '', tsv: '', markdown: '', error: '' };
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return { headers: [], rows: [], csv: '', tsv: '', markdown: '', error: `Invalid JSON: ${err.message}` };
  }
  let items = Array.isArray(parsed) ? parsed : [parsed];
  if (!Array.isArray(parsed) && parsed && typeof parsed === 'object') {
    const arrayField = Object.values(parsed).find((v) => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object');
    if (arrayField) items = arrayField;
  }
  if (!items.length) return { headers: [], rows: [], csv: '', tsv: '', markdown: '', error: '' };
  const flatRows = items.map((item) => flattenObject(item));
  const headerSet = [];
  for (const row of flatRows) {
    for (const k of Object.keys(row)) {
      if (!headerSet.includes(k)) headerSet.push(k);
    }
  }
  const matrix = [headerSet, ...flatRows.map((r) => headerSet.map((h) => r[h] ?? ''))];
  return { ...matrixToOutputs(matrix), error: '' };
}

function autoTypeValue(val) {
  const s = String(val ?? '').trim();
  if (s === '') return '';
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s);
  return s;
}

/**
 * 6. CSV / Excel TSV -> Markdown Table, Semantic HTML <table> & Typed JSON Array
 */
export function csvOrTsvToMarkdownHtmlJson(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return { headers: [], rows: [], markdown: '', htmlTable: '', jsonString: '[]' };
  const matrix = parseDelimitedRows(raw);
  const base = matrixToOutputs(matrix);
  if (!base.headers.length) return { headers: [], rows: [], markdown: '', htmlTable: '', jsonString: '[]' };

  const thead = `  <thead>\n    <tr>${base.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>\n  </thead>`;
  const tbody = `  <tbody>\n${base.rows
    .map((r) => `    <tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
    .join('\n')}\n  </tbody>`;
  const htmlTable = `<table>\n${thead}\n${tbody}\n</table>`;

  const jsonRecords = base.rows.map((r) => {
    const obj = {};
    base.headers.forEach((h, i) => {
      obj[h || `col_${i + 1}`] = autoTypeValue(r[i] ?? '');
    });
    return obj;
  });

  return {
    headers: base.headers,
    rows: base.rows,
    markdown: base.markdown,
    htmlTable,
    jsonString: JSON.stringify(jsonRecords, null, 2),
  };
}

function parseTimestampSeconds(ts) {
  const parts = String(ts).trim().split(':').map((n) => parseInt(n, 10));
  if (parts.some(Number.isNaN)) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

function formatSecondsCanonical(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

/**
 * 7. YouTube Timestamp Chapter Formatter & AI Study Prompt Builder
 */
export function formatYoutubeChaptersAndPrompt(rawNotes, videoUrl = '') {
  const lines = String(rawNotes ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const items = [];
  for (const line of lines) {
    const m = line.match(/^[\-\*\s\[\(]*((?:\d{1,2}:)?\d{1,2}:\d{2})[\]\)\s\-–—:|]*(.+)$/);
    if (!m) continue;
    const sec = parseTimestampSeconds(m[1]);
    items.push({ sec, label: m[2].trim() });
  }
  if (!items.length) {
    return { youtubeChapters: '', clickableMarkdown: '', studyPrompt: '', count: 0 };
  }
  items.sort((a, b) => a.sec - b.sec);
  if (items[0].sec > 0) {
    items.unshift({ sec: 0, label: 'Intro' });
  }

  const cleanUrl = String(videoUrl || '').trim();
  const makeJumpUrl = (sec) => {
    if (!cleanUrl) return '';
    const sep = cleanUrl.includes('?') ? '&' : '?';
    return `${cleanUrl}${sep}t=${sec}s`;
  };

  const youtubeChapters = items.map((it) => `${formatSecondsCanonical(it.sec)} ${it.label}`).join('\n');
  const clickableMarkdown = items
    .map((it) => {
      const ts = formatSecondsCanonical(it.sec);
      const link = makeJumpUrl(it.sec);
      return link ? `- [${ts}](${link}) **${it.label}**` : `- \`[${ts}]\` **${it.label}**`;
    })
    .join('\n');

  const studyPrompt = [
    'Summarize the following YouTube video chapters into structured study notes with key takeaways, concrete examples, and 5 self-test questions:',
    cleanUrl ? `Video URL: ${cleanUrl}` : '',
    '',
    'Chapters:',
    youtubeChapters,
  ]
    .filter((l, i) => i !== 1 || l !== '')
    .join('\n');

  return { youtubeChapters, clickableMarkdown, studyPrompt, count: items.length };
}

/**
 * 8. CSS px -> rem & Tailwind Spacing / Typography Scale Converter
 */
export function pxToRemAndTailwind(input, basePx = 16) {
  const base = Math.max(1, Number(basePx) || 16);
  const raw = String(input ?? '').trim();
  if (!raw) return { convertedCss: '', tableMarkdown: '', count: 0 };

  const found = [];
  const convertedCss = raw.replace(/(-?\d+(?:\.\d+)?)px\b/gi, (_, numStr) => {
    const px = parseFloat(numStr);
    const remNum = Number((px / base).toFixed(4));
    const remStr = remNum === 0 ? '0' : `${remNum}rem`;
    const key = `${Math.abs(px)}px`;
    const twSpacing = SPACING_SCALE[key] !== undefined ? `p-${SPACING_SCALE[key]} / gap-${SPACING_SCALE[key]}` : `p-[${px}px]`;
    const twFont = FONT_SIZE_MAP[key] || `text-[${px}px]`;
    found.push({ px: `${px}px`, rem: remStr, twSpacing, twFont });
    return remStr;
  });

  // Also handle bare numbers list like "12, 16, 24, 32"
  if (!found.length) {
    const nums = raw.match(/-?\d+(?:\.\d+)?/g) || [];
    for (const n of nums) {
      const px = parseFloat(n);
      const remNum = Number((px / base).toFixed(4));
      const remStr = remNum === 0 ? '0' : `${remNum}rem`;
      const key = `${Math.abs(px)}px`;
      const twSpacing = SPACING_SCALE[key] !== undefined ? `p-${SPACING_SCALE[key]} / gap-${SPACING_SCALE[key]}` : `p-[${px}px]`;
      const twFont = FONT_SIZE_MAP[key] || `text-[${px}px]`;
      found.push({ px: `${px}px`, rem: remStr, twSpacing, twFont });
    }
  }

  const seen = new Set();
  const unique = found.filter((f) => {
    if (seen.has(f.px)) return false;
    seen.add(f.px);
    return true;
  });

  const tableLines = [
    '| Pixels | REM (base ' + base + 'px) | Tailwind Spacing | Tailwind Font Size |',
    '| --- | --- | --- | --- |',
    ...unique.map((f) => `| \`${f.px}\` | \`${f.rem}\` | \`${f.twSpacing}\` | \`${f.twFont}\` |`),
  ];

  return {
    convertedCss: found.length ? convertedCss : unique.map((f) => `${f.px} = ${f.rem}`).join('\n'),
    tableMarkdown: unique.length ? tableLines.join('\n') : '',
    count: unique.length,
  };
}

const SVG_JSX_ATTRS = {
  class: 'className',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-opacity': 'strokeOpacity',
  'fill-rule': 'fillRule',
  'fill-opacity': 'fillOpacity',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'xlink:href': 'xlinkHref',
  'xml:space': 'xmlSpace',
};

/**
 * 9. SVG Minifier, Base64/UTF-8 Data URI & React JSX/TSX Component Converter
 */
export function svgToJsxAndDataUri(svgText, componentName = 'CustomIcon') {
  const raw = String(svgText ?? '').trim();
  if (!raw || !/<svg\b/i.test(raw)) {
    return { minifiedSvg: '', dataUri: '', cssBg: '', jsxComponent: '' };
  }
  const minifiedSvg = raw
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();

  const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(minifiedSvg)}`;
  const cssBg = `background-image: url("${dataUri}");`;

  let jsxBody = minifiedSvg;
  for (const [kebab, camel] of Object.entries(SVG_JSX_ATTRS)) {
    const re = new RegExp(`\\b${kebab.replace(':', '\\:')}=`, 'g');
    jsxBody = jsxBody.replace(re, `${camel}=`);
  }
  jsxBody = jsxBody.replace(/<svg\b([^>]*)>/i, '<svg$1 {...props}>');

  const safeName = String(componentName || 'CustomIcon').replace(/[^A-Za-z0-9_]/g, '') || 'CustomIcon';
  const jsxComponent = `import type { SVGProps } from 'react';\n\nexport function ${safeName}(props: SVGProps<SVGSVGElement>) {\n  return (\n    ${jsxBody}\n  );\n}`;

  return { minifiedSvg, dataUri, cssBg, jsxComponent };
}

function renderInlineMarkdown(line) {
  let s = escapeHtml(line);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  return s;
}

/**
 * 10. Zero-Dependency GFM Markdown -> Self-Contained Print-Clean HTML (Light / Academic / Dark)
 */
export function markdownToCleanHtml(mdText, theme = 'academic') {
  const raw = String(mdText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const lines = raw ? raw.split('\n') : [];
  const out = [];
  let inCode = false;
  let codeBuf = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.trim().startsWith('```')) {
      closeList();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    if (!line.trim()) {
      closeList();
      continue;
    }
    const hm = line.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      closeList();
      const lvl = hm[1].length;
      out.push(`<h${lvl}>${renderInlineMarkdown(hm[2])}</h${lvl}>`);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${renderInlineMarkdown(line.replace(/^\s*[-*]\s+/, ''))}</li>`);
      continue;
    }
    if (line.trim().startsWith('>')) {
      closeList();
      out.push(`<blockquote>${renderInlineMarkdown(line.replace(/^\s*>\s?/, ''))}</blockquote>`);
      continue;
    }
    closeList();
    out.push(`<p>${renderInlineMarkdown(line)}</p>`);
  }
  if (inCode) out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
  closeList();

  const palettes = {
    light: { bg: '#ffffff', fg: '#0f172a', codeBg: '#f1f5f9', font: 'system-ui, -apple-system, sans-serif' },
    academic: { bg: '#fffdf9', fg: '#1e293b', codeBg: '#f3f4f6', font: 'Georgia, "Times New Roman", serif' },
    dark: { bg: '#0f172a', fg: '#e2e8f0', codeBg: '#1e293b', font: 'system-ui, -apple-system, sans-serif' },
  };
  const pal = palettes[theme] || palettes.academic;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Print-Clean Document — Nana Studio</title>
<style>
  body { margin: 0; padding: 32px 24px; background: ${pal.bg}; color: ${pal.fg}; font-family: ${pal.font}; line-height: 1.7; }
  article { max-width: 760px; margin: 0 auto; }
  pre { background: ${pal.codeBg}; padding: 14px; border-radius: 8px; overflow-x: auto; font-size: 13px; }
  code { background: ${pal.codeBg}; padding: 2px 5px; border-radius: 4px; font-family: ui-monospace, Consolas, monospace; font-size: 0.9em; }
  pre code { background: none; padding: 0; }
  blockquote { border-left: 3px solid #6366f1; margin: 14px 0; padding: 4px 14px; opacity: 0.9; }
  @media print { body { background: #fff; color: #000; padding: 0; } }
</style>
</head>
<body>
<article>
${out.join('\n')}
</article>
</body>
</html>`;
}

// ============================================================================
// Pure-JS Uncompressed ZIP Builder (Shared by AI Export & PWA Icon Kit)
// ============================================================================

const CRC32_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tbl[i] = c >>> 0;
  }
  return tbl;
})();

function crc32Bytes(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

const UTF8_ENC = new TextEncoder();

/**
 * Pure-JS uncompressed (STORE) PKZIP builder operating strictly on Uint8Array.
 * Compatible with Node.js and all modern browsers (zero dependencies).
 * @param {Array<{ name: string, data?: Uint8Array | string, content?: Uint8Array | string }>} entries
 * @returns {Uint8Array}
 */
export function buildStoredZipBytes(entries, options = {}) {
  const items = [];
  const now = options && options.date instanceof Date && !Number.isNaN(options.date.getTime()) ? options.date : new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  let offset = 0;
  const localParts = [];
  const centralParts = [];

  for (const entry of entries || []) {
    const cleanName = String(entry.name || 'file.txt').replace(/\\/g, '/').replace(/^\/+/, '');
    const nameBytes = UTF8_ENC.encode(cleanName);
    const rawPayload = entry.data !== undefined ? entry.data : entry.content ?? '';
    const dataBytes = rawPayload instanceof Uint8Array ? rawPayload : UTF8_ENC.encode(String(rawPayload));
    const crc = crc32Bytes(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // STORE (no compression)
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    localParts.push(localHeader, dataBytes);
    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
    items.push(cleanName);
  }

  let centralSize = 0;
  for (const part of centralParts) centralSize += part.length;

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, items.length, true);
  ev.setUint16(10, items.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLen = offset + centralSize + eocd.length;
  const outBytes = new Uint8Array(totalLen);
  let cursor = 0;
  for (const part of [...localParts, ...centralParts, eocd]) {
    outBytes.set(part, cursor);
    cursor += part.length;
  }
  return outBytes;
}

// ============================================================================
// 11. ChatGPT (OpenAI conversations.json DAG) & Claude Export JSON -> Markdown
// ============================================================================

function normalizeKatexSegment(segment) {
  // Split out inline code spans so backticked code like `\(x\)` stays untouched
  const parts = segment.split(/(`[^`\n]+`)/g);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      let s = part;
      s = s.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => `\n$$\n${inner.trim()}\n$$\n`);
      s = s.replace(/\\\(([^\n]+?)\\\)/g, (_, inner) => `$${inner.trim()}$`);
      return s;
    })
    .join('');
}

function normalizeKatexOutsideCodeFences(text) {
  const lines = String(text ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const out = [];
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  let nonCodeBuf = [];

  const flushNonCode = () => {
    if (!nonCodeBuf.length) return;
    out.push(normalizeKatexSegment(nonCodeBuf.join('\n')));
    nonCodeBuf = [];
  };

  for (const line of lines) {
    const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (!inFence && fenceMatch) {
      flushNonCode();
      inFence = true;
      fenceChar = fenceMatch[1][0];
      fenceLen = fenceMatch[1].length;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      const closeRe = new RegExp(`^ {0,3}${fenceChar}{${fenceLen},}[ \\t]*$`);
      if (closeRe.test(line)) {
        inFence = false;
      }
      continue;
    }
    nonCodeBuf.push(line);
  }
  flushNonCode();
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function slugifyFilename(title, fallback = 'conversation') {
  const slug = String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return slug || fallback;
}

function toIsoDate(val) {
  if (!val) return '';
  if (typeof val === 'number' && Number.isFinite(val)) {
    const ms = val > 1e12 ? val : val * 1000;
    const d = new Date(ms);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString();
  }
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}

function extractOpenAiMessageText(message) {
  if (!message || !message.content) return '';
  const content = message.content;
  if (Array.isArray(content.parts)) {
    const chunks = [];
    for (const part of content.parts) {
      if (typeof part === 'string') {
        if (part.trim()) chunks.push(part);
      } else if (part && typeof part === 'object') {
        if (typeof part.text === 'string' && part.text.trim()) {
          chunks.push(part.text);
        } else if (part.content_type === 'image_asset_pointer') {
          chunks.push('[Image Attachment]');
        }
      }
    }
    return chunks.join('\n').trim();
  }
  if (typeof content.text === 'string') return content.text.trim();
  return '';
}

function extractOpenAiActiveBranch(conv, options = {}) {
  const mapping = conv.mapping || {};
  const chain = [];
  const visited = new Set();

  if (conv.current_node && mapping[conv.current_node]) {
    let cur = conv.current_node;
    while (cur && mapping[cur] && !visited.has(cur)) {
      visited.add(cur);
      chain.push(mapping[cur]);
      cur = mapping[cur].parent;
    }
    chain.reverse();
  } else {
    const rootIds = Object.keys(mapping).filter((id) => !mapping[id]?.parent || !mapping[mapping[id].parent]);
    let cur = rootIds[0] || Object.keys(mapping)[0];
    while (cur && mapping[cur] && !visited.has(cur)) {
      visited.add(cur);
      chain.push(mapping[cur]);
      const children = Array.isArray(mapping[cur].children) ? mapping[cur].children : [];
      cur = children.length ? children[children.length - 1] : null;
    }
  }

  const messages = [];
  for (const node of chain) {
    const msg = node?.message;
    if (!msg) continue;
    if (msg.metadata?.is_visually_hidden_from_conversation) continue;
    const rawRole = String(msg.author?.role || '').toLowerCase();
    if (rawRole === 'system' && !options.includeSystem) continue;
    if (rawRole === 'tool' && !options.includeToolMessages) continue;
    const text = extractOpenAiMessageText(msg);
    if (!text) continue;
    const role = rawRole === 'user' ? 'User' : rawRole === 'assistant' ? 'Assistant' : rawRole.toUpperCase();
    messages.push({
      role,
      text,
      timestamp: toIsoDate(msg.create_time),
    });
  }
  return messages;
}

function extractClaudeMessages(conv) {
  const rawList = Array.isArray(conv.chat_messages)
    ? conv.chat_messages
    : Array.isArray(conv.messages)
      ? conv.messages
      : [];
  const messages = [];
  for (const msg of rawList) {
    if (!msg || typeof msg !== 'object') continue;
    const rawRole = String(msg.sender || msg.role || '').toLowerCase();
    let text = typeof msg.text === 'string' ? msg.text.trim() : '';
    if (!text && Array.isArray(msg.content)) {
      text = msg.content
        .map((blk) => {
          if (typeof blk === 'string') return blk;
          if (blk && blk.type === 'text' && typeof blk.text === 'string') return blk.text;
          return '';
        })
        .filter(Boolean)
        .join('\n')
        .trim();
    } else if (!text && typeof msg.content === 'string') {
      text = msg.content.trim();
    }
    if (!text) continue;
    const role = rawRole === 'human' || rawRole === 'user' ? 'User' : rawRole === 'assistant' ? 'Assistant' : rawRole || 'Message';
    messages.push({
      role,
      text,
      timestamp: toIsoDate(msg.created_at || msg.timestamp),
    });
  }
  return messages;
}

/**
 * 11. OpenAI ChatGPT `conversations.json` (mapping DAG active branch) & Anthropic Claude JSON
 * -> Obsidian YAML Frontmatter + KaTeX-Normalized Multi-Thread Markdown Bundle + ZIP helper.
 */
export function chatgptExportJsonToMarkdown(jsonText, options = {}) {
  const {
    format = 'obsidian',
    normalizeMath = true,
    includeFrontmatter = true,
    includeSystem = false,
    includeToolMessages = false,
  } = options;

  const raw = String(jsonText ?? '').trim();
  if (!raw) {
    return { threads: [], files: [], bundleMarkdown: '', source: '', threadCount: 0, totalMessages: 0, error: '' };
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return {
      threads: [],
      files: [],
      bundleMarkdown: '',
      source: '',
      threadCount: 0,
      totalMessages: 0,
      error: `Invalid JSON: ${err.message}`,
    };
  }

  const list = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.conversations)
      ? parsed.conversations
      : [parsed];

  const threads = [];
  const usedNames = new Map();
  let detectedSource = '';

  for (let idx = 0; idx < list.length; idx += 1) {
    const conv = list[idx];
    if (!conv || typeof conv !== 'object') continue;

    let source = 'generic';
    let messages = [];
    if (conv.mapping && typeof conv.mapping === 'object') {
      source = 'chatgpt';
      messages = extractOpenAiActiveBranch(conv, { includeSystem, includeToolMessages });
    } else if (Array.isArray(conv.chat_messages)) {
      source = 'claude';
      messages = extractClaudeMessages(conv);
    } else if (Array.isArray(conv.messages)) {
      source = 'generic';
      messages = extractClaudeMessages(conv);
    } else {
      continue;
    }

    if (!detectedSource) detectedSource = source;
    const title = String(conv.title || conv.name || `Conversation ${idx + 1}`).trim();
    const id = String(conv.id || conv.conversation_id || conv.uuid || `thread-${idx + 1}`);
    const createdAt = toIsoDate(conv.create_time || conv.created_at);
    const updatedAt = toIsoDate(conv.update_time || conv.updated_at);
    const datePrefix = createdAt ? createdAt.slice(0, 10) : '';

    const normalizedMsgs = messages.map((m) => ({
      ...m,
      text: normalizeMath ? normalizeKatexOutsideCodeFences(m.text) : m.text,
    }));

    const mdParts = [];
    if (includeFrontmatter) {
      mdParts.push(
        '---',
        `title: "${title.replace(/"/g, '\\"')}"`,
        `source: ${source}-export`,
        `conversation_id: "${id.replace(/"/g, '\\"')}"`,
        ...(createdAt ? [`created: ${createdAt}`] : []),
        ...(updatedAt ? [`updated: ${updatedAt}`] : []),
        `message_count: ${normalizedMsgs.length}`,
        'tags:',
        '  - ai-chat',
        `  - ${source}`,
        '---',
        ''
      );
    }
    mdParts.push(`# ${title}`, '');

    for (const m of normalizedMsgs) {
      if (format === 'obsidian') {
        const callout = m.role === 'User' ? '[!question]' : '[!abstract]';
        const quoted = m.text.split('\n').map((l) => `> ${l}`);
        mdParts.push(`> ${callout} ${m.role}`, ...quoted, '');
      } else {
        mdParts.push(`## ${m.role}`, '', m.text, '');
      }
    }

    const baseSlug = `${datePrefix ? datePrefix + '-' : ''}${slugifyFilename(title, `thread-${idx + 1}`)}`;
    const seenCount = usedNames.get(baseSlug) || 0;
    usedNames.set(baseSlug, seenCount + 1);
    const filename = seenCount === 0 ? `${baseSlug}.md` : `${baseSlug}-${seenCount + 1}.md`;
    const markdown = mdParts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';

    threads.push({
      id,
      title,
      filename,
      source,
      createdAt,
      updatedAt,
      messageCount: normalizedMsgs.length,
      messages: normalizedMsgs,
      markdown,
    });
  }

  const files = threads.map((t) => ({ name: t.filename, content: t.markdown }));
  const totalMessages = threads.reduce((acc, t) => acc + t.messageCount, 0);
  const bundleMarkdown = threads.map((t) => t.markdown.trim()).join('\n\n---\n\n');

  return {
    threads,
    files,
    bundleMarkdown,
    source: detectedSource || 'unknown',
    threadCount: threads.length,
    totalMessages,
    error: threads.length ? '' : 'No supported ChatGPT (mapping) or Claude (chat_messages) conversations found.',
  };
}

// ============================================================================
// 12. Raw YouTube Transcript Reflow -> Obsidian Timestamped Paragraphs + Prompt
// ============================================================================

function joinCueTextSmart(prev, next) {
  if (!prev) return next;
  if (!next) return prev;
  const lastChar = prev[prev.length - 1];
  const firstChar = next[0];
  const isCjk = (ch) => /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/.test(ch);
  if (isCjk(lastChar) && isCjk(firstChar)) {
    return prev + next;
  }
  return `${prev} ${next}`;
}

function buildYoutubeJumpUrl(videoUrl, sec) {
  const clean = String(videoUrl || '').trim();
  if (!clean) return '';
  const sep = clean.includes('?') ? '&' : '?';
  return `${clean}${sep}t=${Math.max(0, Math.floor(sec))}s`;
}

/**
 * 12. Stitches choppy raw YouTube transcript pastes into readable timestamp-linked [MM:SS]
 * paragraphs + Obsidian YAML frontmatter + AI study summary prompt.
 */
export function reflowYoutubeTranscriptToObsidian(rawText, options = {}) {
  const {
    title = 'YouTube Study Notes',
    videoUrl = '',
    channel = '',
    pauseGapSeconds = 4,
    maxParagraphSeconds = 45,
    maxParagraphChars = 420,
    includeFrontmatter = true,
    includeTimestamps = true,
  } = options;

  const raw = String(rawText ?? '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return { paragraphs: [], cueCount: 0, paragraphCount: 0, markdown: '', plainParagraphs: '', studyPrompt: '' };
  }

  const noiseLines = new Set([
    'transcript',
    'search in video',
    'follow along using the transcript.',
    'follow along using the transcript',
    'show transcript',
  ]);

  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !noiseLines.has(l.toLowerCase()));

  const tsOnlyRe = /^[\[\(]?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?[\]\)]?$/;
  const tsInlineRe = /^[\[\(]?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?[\]\)]?\s*(?:[-–—|:]\s*)?(.+)$/;
  const srtRangeRe = /^((?:\d{1,2}:)?\d{2}:\d{2})[.,]\d+\s*-->/;

  const cues = [];
  let pendingSec = null;
  let lastCueText = '';

  for (const line of lines) {
    if (/^\d+$/.test(line)) continue; // skip SRT sequence indices
    if (/^WEBVTT\b/i.test(line)) continue;

    const srtMatch = line.match(srtRangeRe);
    if (srtMatch) {
      pendingSec = parseTimestampSeconds(srtMatch[1]);
      continue;
    }

    const onlyMatch = line.match(tsOnlyRe);
    if (onlyMatch) {
      pendingSec = parseTimestampSeconds(onlyMatch[1]);
      continue;
    }

    const inlineMatch = line.match(tsInlineRe);
    if (inlineMatch && !/^\d{1,2}:\d{2}\s*(?:am|pm)\b/i.test(line)) {
      const sec = parseTimestampSeconds(inlineMatch[1]);
      const text = decodeHtmlEntities(inlineMatch[2].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      if (text && text !== lastCueText) {
        cues.push({ sec, text });
        lastCueText = text;
      }
      pendingSec = null;
      continue;
    }

    const cleanLine = decodeHtmlEntities(line.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
    if (!cleanLine || cleanLine === lastCueText) continue;
    const sec = pendingSec !== null ? pendingSec : cues.length ? cues[cues.length - 1].sec : 0;
    cues.push({ sec, text: cleanLine });
    lastCueText = cleanLine;
    pendingSec = null;
  }

  if (!cues.length) {
    return { paragraphs: [], cueCount: 0, paragraphCount: 0, markdown: '', plainParagraphs: '', studyPrompt: '' };
  }

  const paragraphs = [];
  let curStartSec = cues[0].sec;
  let curLastSec = cues[0].sec;
  let curText = cues[0].text;

  const pushCurrent = () => {
    const trimmed = curText.trim();
    if (!trimmed) return;
    paragraphs.push({
      startSec: curStartSec,
      timestamp: formatSecondsCanonical(curStartSec),
      jumpUrl: buildYoutubeJumpUrl(videoUrl, curStartSec),
      text: trimmed,
    });
  };

  for (let i = 1; i < cues.length; i += 1) {
    const cue = cues[i];
    const gap = cue.sec - curLastSec;
    const elapsed = cue.sec - curStartSec;
    const endsSentence = /[.!?。？！]["'”’)\]]*$/.test(curText.trim());
    const shouldBreak =
      gap >= pauseGapSeconds ||
      (elapsed >= maxParagraphSeconds && endsSentence) ||
      elapsed >= Math.round(maxParagraphSeconds * 1.45) ||
      (curText.length >= maxParagraphChars && endsSentence);

    if (shouldBreak) {
      pushCurrent();
      curStartSec = cue.sec;
      curLastSec = cue.sec;
      curText = cue.text;
    } else {
      curText = joinCueTextSmart(curText, cue.text);
      curLastSec = cue.sec;
    }
  }
  pushCurrent();

  const renderedParagraphs = paragraphs.map((p) => {
    if (!includeTimestamps) return p.text;
    if (p.jumpUrl) return `[${p.timestamp}](${p.jumpUrl}) ${p.text}`;
    return `**[${p.timestamp}]** ${p.text}`;
  });

  const plainParagraphs = renderedParagraphs.join('\n\n');
  const mdLines = [];
  if (includeFrontmatter) {
    mdLines.push(
      '---',
      `title: "${String(title).replace(/"/g, '\\"')}"`,
      'source: youtube-transcript',
      ...(videoUrl ? [`url: "${String(videoUrl).trim().replace(/"/g, '\\"')}"`] : []),
      ...(channel ? [`channel: "${String(channel).trim().replace(/"/g, '\\"')}"`] : []),
      `paragraphs: ${paragraphs.length}`,
      'tags:',
      '  - youtube',
      '  - transcript',
      '  - study-notes',
      '---',
      ''
    );
  }
  mdLines.push(`# ${title}`, '', plainParagraphs);
  const markdown = mdLines.join('\n').trim() + '\n';

  const studyPrompt = [
    'You are an expert study assistant. Distill the timestamped YouTube transcript below into structured Obsidian study notes:',
    '1. 3-sentence Executive Summary',
    '2. Key Concepts & Takeaways (keep original [MM:SS] citations)',
    '3. Actionable Checklist or Code/Framework Highlights',
    '4. 5 Active-Recall Flashcard Q&A pairs',
    '',
    `Video Title: ${title}`,
    ...(videoUrl ? [`Video URL: ${String(videoUrl).trim()}`] : []),
    '',
    'Transcript:',
    plainParagraphs,
  ].join('\n');

  return {
    paragraphs,
    cueCount: cues.length,
    paragraphCount: paragraphs.length,
    markdown,
    plainParagraphs,
    studyPrompt,
  };
}

// ============================================================================
// 13. JSON Array / CSV / TSV -> TypeScript Interface, Zod Schema & SQL DDL/DML
// ============================================================================

function toPascalCase(name, fallback = 'RecordItem') {
  const parts = String(name || '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return fallback;
  const out = parts.map((p) => p[0].toUpperCase() + p.slice(1)).join('');
  return /^[A-Za-z_]/.test(out) ? out : `T${out}`;
}

function sanitizeSqlIdentifier(name, fallback = 'col') {
  const cleaned = String(name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
  if (!cleaned) return fallback;
  return /^\d/.test(cleaned) ? `_${cleaned}` : cleaned;
}

function quoteSqlIdentifier(id, dialect) {
  if (dialect === 'mysql') {
    return '`' + String(id).replace(/`/g, '``') + '`';
  }
  return '"' + String(id).replace(/"/g, '""') + '"';
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATETIME_RE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?$/;

function classifyScalarValue(val) {
  if (val === null || val === undefined || val === '') return 'null';
  if (typeof val === 'boolean') return 'boolean';
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return 'string';
    return Number.isInteger(val) ? 'integer' : 'float';
  }
  if (typeof val === 'object') return 'json';
  const s = String(val).trim();
  if (s === '') return 'null';
  if (s === 'true' || s === 'false') return 'boolean';
  if (/^-?\d+$/.test(s)) {
    const n = Number(s);
    if (Number.isSafeInteger(n)) return 'integer';
  }
  if (/^-?\d+\.\d+$/.test(s)) return 'float';
  if (ISO_DATETIME_RE.test(s)) return 'datetime';
  if (ISO_DATE_RE.test(s)) return 'date';
  return 'string';
}

function resolveColumnType(typeSet) {
  if (!typeSet.size) return 'string';
  if (typeSet.size === 1) return [...typeSet][0];
  if (typeSet.size === 2 && typeSet.has('integer') && typeSet.has('float')) return 'float';
  if (typeSet.size === 2 && typeSet.has('date') && typeSet.has('datetime')) return 'datetime';
  return 'string';
}

function mapSqlType(colType, dialect, maxLen) {
  if (dialect === 'sqlite') {
    if (colType === 'integer' || colType === 'boolean') return 'INTEGER';
    if (colType === 'float') return 'REAL';
    return 'TEXT';
  }
  if (dialect === 'mysql') {
    if (colType === 'integer') return 'BIGINT';
    if (colType === 'float') return 'DOUBLE';
    if (colType === 'boolean') return 'TINYINT(1)';
    if (colType === 'datetime') return 'DATETIME';
    if (colType === 'date') return 'DATE';
    if (colType === 'json') return 'JSON';
    return maxLen > 255 ? 'TEXT' : 'VARCHAR(255)';
  }
  // PostgreSQL default
  if (colType === 'integer') return 'BIGINT';
  if (colType === 'float') return 'DOUBLE PRECISION';
  if (colType === 'boolean') return 'BOOLEAN';
  if (colType === 'datetime') return 'TIMESTAMPTZ';
  if (colType === 'date') return 'DATE';
  if (colType === 'json') return 'JSONB';
  return 'TEXT';
}

function formatSqlLiteral(val, colType, dialect) {
  if (val === null || val === undefined || val === '') return 'NULL';
  if (colType === 'boolean') {
    const boolVal = typeof val === 'boolean' ? val : String(val).trim().toLowerCase() === 'true';
    if (dialect === 'postgresql') return boolVal ? 'TRUE' : 'FALSE';
    return boolVal ? '1' : '0';
  }
  if (colType === 'integer' || colType === 'float') {
    const n = Number(val);
    if (Number.isFinite(n)) return String(n);
  }
  const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
  const escaped =
    dialect === 'mysql'
      ? str.replace(/\\/g, '\\\\').replace(/'/g, "''")
      : str.replace(/'/g, "''");
  return `'${escaped}'`;
}

/**
 * 13. JSON Array or CSV/TSV -> TypeScript `interface`, Zod validation schema,
 * and auto-typed SQL `CREATE TABLE` + `INSERT INTO` (PostgreSQL / SQLite / MySQL).
 */
export function jsonOrCsvToTypeScriptAndSql(input, options = {}) {
  const {
    tableName = 'records',
    interfaceName = '',
    dialect = 'postgresql',
    batchSize = 100,
  } = options;

  const normDialect = ['postgresql', 'sqlite', 'mysql'].includes(String(dialect).toLowerCase())
    ? String(dialect).toLowerCase()
    : 'postgresql';
  const raw = String(input ?? '').trim();
  const emptyResult = {
    columns: [],
    rowCount: 0,
    dialect: normDialect,
    typescriptInterface: '',
    zodSchema: '',
    sqlCreateTable: '',
    sqlInsert: '',
    sqlFull: '',
    error: '',
  };
  if (!raw) return emptyResult;

  let records = [];
  let rawHeaders = [];

  if (raw.startsWith('[') || raw.startsWith('{')) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      return { ...emptyResult, error: `Invalid JSON: ${err.message}` };
    }
    let arr = Array.isArray(parsed) ? parsed : [parsed];
    if (!Array.isArray(parsed) && parsed && typeof parsed === 'object') {
      const arrayProp = Object.values(parsed).find((v) => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object');
      if (arrayProp) arr = arrayProp;
    }
    records = arr.filter((r) => r && typeof r === 'object' && !Array.isArray(r));
    for (const r of records) {
      for (const k of Object.keys(r)) {
        if (!rawHeaders.includes(k)) rawHeaders.push(k);
      }
    }
  } else {
    const matrix = parseDelimitedRows(raw);
    if (!matrix.length) return emptyResult;
    rawHeaders = matrix[0].map((h, i) => h || `col_${i + 1}`);
    records = matrix.slice(1).map((row) => {
      const obj = {};
      rawHeaders.forEach((h, i) => {
        const cell = row[i] ?? '';
        obj[h] = cell === '' ? null : cell;
      });
      return obj;
    });
  }

  if (!rawHeaders.length) return emptyResult;

  const usedSqlNames = new Set();
  const columns = rawHeaders.map((key, idx) => {
    const typeSet = new Set();
    let nullable = false;
    let maxLen = 0;

    for (const rec of records) {
      const val = Object.prototype.hasOwnProperty.call(rec, key) ? rec[key] : null;
      const kind = classifyScalarValue(val);
      if (kind === 'null') {
        nullable = true;
      } else {
        typeSet.add(kind);
        const len = typeof val === 'object' ? JSON.stringify(val).length : String(val).length;
        if (len > maxLen) maxLen = len;
      }
    }

    const inferredType = resolveColumnType(typeSet);
    let sqlName = sanitizeSqlIdentifier(key, `col_${idx + 1}`);
    let suffix = 2;
    while (usedSqlNames.has(sqlName)) {
      sqlName = `${sanitizeSqlIdentifier(key, `col_${idx + 1}`)}_${suffix}`;
      suffix += 1;
    }
    usedSqlNames.add(sqlName);

    return {
      key,
      sqlName,
      inferredType,
      nullable,
      sqlType: mapSqlType(inferredType, normDialect, maxLen),
    };
  });

  const safeTable = sanitizeSqlIdentifier(tableName, 'records');
  const tsName = toPascalCase(interfaceName || safeTable, 'RecordItem');

  const tsFields = columns.map((c) => {
    const prop = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(c.key) ? c.key : `'${c.key.replace(/'/g, "\\'")}'`;
    const tsBase =
      c.inferredType === 'integer' || c.inferredType === 'float'
        ? 'number'
        : c.inferredType === 'boolean'
          ? 'boolean'
          : c.inferredType === 'json'
            ? 'unknown'
            : 'string';
    return `  ${prop}: ${tsBase}${c.nullable ? ' | null' : ''};`;
  });
  const typescriptInterface = `export interface ${tsName} {\n${tsFields.join('\n')}\n}`;

  const zodFields = columns.map((c) => {
    const prop = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(c.key) ? c.key : `'${c.key.replace(/'/g, "\\'")}'`;
    let zExpr = 'z.string()';
    if (c.inferredType === 'integer') zExpr = 'z.number().int()';
    else if (c.inferredType === 'float') zExpr = 'z.number()';
    else if (c.inferredType === 'boolean') zExpr = 'z.boolean()';
    else if (c.inferredType === 'datetime') zExpr = 'z.string().datetime()';
    else if (c.inferredType === 'json') zExpr = 'z.unknown()';
    if (c.nullable) zExpr += '.nullable()';
    return `  ${prop}: ${zExpr},`;
  });
  const zodSchema = [
    `import { z } from 'zod';`,
    '',
    `export const ${tsName}Schema = z.object({`,
    ...zodFields,
    '});',
    '',
    `export type ${tsName}Inferred = z.infer<typeof ${tsName}Schema>;`,
  ].join('\n');

  const quotedTable = quoteSqlIdentifier(safeTable, normDialect);
  const colDefs = columns.map(
    (c) => `  ${quoteSqlIdentifier(c.sqlName, normDialect)} ${c.sqlType}${c.nullable ? '' : ' NOT NULL'}`
  );
  const sqlCreateTable = `CREATE TABLE ${quotedTable} (\n${colDefs.join(',\n')}\n);`;

  const quotedCols = columns.map((c) => quoteSqlIdentifier(c.sqlName, normDialect)).join(', ');
  const chunkSize = Math.max(1, Number(batchSize) || 100);
  const insertStatements = [];
  for (let i = 0; i < records.length; i += chunkSize) {
    const slice = records.slice(i, i + chunkSize);
    const tuples = slice.map((rec) => {
      const vals = columns.map((c) => {
        const val = Object.prototype.hasOwnProperty.call(rec, c.key) ? rec[c.key] : null;
        return formatSqlLiteral(val, c.inferredType, normDialect);
      });
      return `  (${vals.join(', ')})`;
    });
    insertStatements.push(`INSERT INTO ${quotedTable} (${quotedCols}) VALUES\n${tuples.join(',\n')};`);
  }
  const sqlInsert = insertStatements.join('\n\n');
  const sqlFull = sqlInsert ? `${sqlCreateTable}\n\n${sqlInsert}` : sqlCreateTable;

  return {
    columns,
    rowCount: records.length,
    dialect: normDialect,
    typescriptInterface,
    zodSchema,
    sqlCreateTable,
    sqlInsert,
    sqlFull,
    error: '',
  };
}

// ============================================================================
// 14. WCAG 2.1 Contrast Auditor & CSS :root -> Tailwind v4 @theme + W3C DTCG
// ============================================================================

function parseColorToRgb(colorStr) {
  const s = String(colorStr || '').trim();
  const hex3 = s.match(/^#?([0-9a-f]{3})$/i);
  if (hex3) {
    const [r, g, b] = hex3[1].split('').map((ch) => parseInt(ch + ch, 16));
    return { r, g, b };
  }
  const hex6 = s.match(/^#?([0-9a-f]{6})$/i);
  if (hex6) {
    return {
      r: parseInt(hex6[1].slice(0, 2), 16),
      g: parseInt(hex6[1].slice(2, 4), 16),
      b: parseInt(hex6[1].slice(4, 6), 16),
    };
  }
  const rgbMatch = s.match(/^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})/i);
  if (rgbMatch) {
    return {
      r: Math.min(255, parseInt(rgbMatch[1], 10)),
      g: Math.min(255, parseInt(rgbMatch[2], 10)),
      b: Math.min(255, parseInt(rgbMatch[3], 10)),
    };
  }
  return null;
}

function rgbToHex({ r, g, b }) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, l };
}

function hslToRgb({ h, s, l }) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h < 180) [r1, g1, b1] = [0, c, x];
  else if (h < 240) [r1, g1, b1] = [0, x, c];
  else if (h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

function relativeLuminance({ r, g, b }) {
  const lin = (ch) => {
    const c = ch / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatioRgb(rgb1, rgb2) {
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function findNearestAccessibleHex(fgRgb, bgRgb, targetRatio) {
  const currentRatio = contrastRatioRgb(fgRgb, bgRgb);
  if (currentRatio >= targetRatio) {
    return { hex: rgbToHex(fgRgb), ratio: Number(currentRatio.toFixed(2)), adjusted: false };
  }
  const hsl = rgbToHsl(fgRgb);
  let best = null;

  for (const dir of [-1, 1]) {
    for (let step = 1; step <= 200; step += 1) {
      const candL = Math.max(0, Math.min(1, hsl.l + (dir * step) / 200));
      const candRgb = hslToRgb({ h: hsl.h, s: hsl.s, l: candL });
      const ratio = contrastRatioRgb(candRgb, bgRgb);
      if (ratio >= targetRatio) {
        const delta = Math.abs(candL - hsl.l);
        if (!best || delta < best.delta) {
          best = { hex: rgbToHex(candRgb), ratio: Number(ratio.toFixed(2)), delta, adjusted: true };
        }
        break;
      }
      if (candL === 0 || candL === 1) break;
    }
  }

  if (best) return { hex: best.hex, ratio: best.ratio, adjusted: true };

  // Fallback to whichever of black or white maximizes contrast against bgRgb
  const blackRatio = contrastRatioRgb({ r: 0, g: 0, b: 0 }, bgRgb);
  const whiteRatio = contrastRatioRgb({ r: 255, g: 255, b: 255 }, bgRgb);
  return blackRatio >= whiteRatio
    ? { hex: '#000000', ratio: Number(blackRatio.toFixed(2)), adjusted: true }
    : { hex: '#ffffff', ratio: Number(whiteRatio.toFixed(2)), adjusted: true };
}

function classifyCssVariable(name, value) {
  const n = name.toLowerCase();
  const v = value.trim();
  const isColorVal = /^(#[0-9a-f]{3,8}|rgba?\(|hsla?\(|oklch\(|oklab\()/i.test(v);
  if (isColorVal || /(color|bg|background|surface|text|fg|foreground|border|accent|primary|secondary|brand|muted|danger|success)/.test(n)) {
    const clean = n.replace(/^color-/, '');
    return { category: 'color', twVar: `--color-${clean}`, dtcgType: 'color', tokenKey: clean };
  }
  if (/radius/.test(n)) {
    const clean = n.replace(/^radius-/, '');
    return { category: 'radius', twVar: `--radius-${clean}`, dtcgType: 'dimension', tokenKey: clean };
  }
  if (/font-family|font(?!-size|-weight)/.test(n)) {
    const clean = n.replace(/^font-(?:family-)?/, '');
    return { category: 'fontFamily', twVar: `--font-${clean}`, dtcgType: 'fontFamily', tokenKey: clean };
  }
  if (/shadow/.test(n)) {
    const clean = n.replace(/^shadow-/, '');
    return { category: 'shadow', twVar: `--shadow-${clean}`, dtcgType: 'shadow', tokenKey: clean };
  }
  if (/^-?\d+(?:\.\d+)?(px|rem|em|vh|vw|%)$/.test(v) || /(space|spacing|gap|pad|margin|size|width|height)/.test(n)) {
    const clean = n.replace(/^spacing-/, '');
    return { category: 'dimension', twVar: `--spacing-${clean}`, dtcgType: 'dimension', tokenKey: clean };
  }
  return { category: 'other', twVar: `--${n}`, dtcgType: 'other', tokenKey: n };
}

/**
 * 14. Computes WCAG 2.1 AA/AAA luminance contrast ratio & nearest accessible AA/AAA hex colors,
 * AND converts CSS `:root` variables into Tailwind v4 `@theme` + W3C DTCG JSON.
 */
export function auditContrastAndTailwindTheme(input, options = {}) {
  const isObjInput = input && typeof input === 'object' && !Array.isArray(input);
  const cssText = String(isObjInput ? input.css ?? '' : input ?? '');
  const opts = isObjInput ? { ...input, ...options } : options;

  const cleanedCss = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
  const varMatches = [...cleanedCss.matchAll(/--([a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g)];

  const tokens = [];
  const seenTw = new Set();
  const dtcg = {};
  let detectedFg = null;
  let detectedBg = null;

  for (const m of varMatches) {
    const rawName = m[1].trim();
    const val = m[2].trim();
    if (!val) continue;
    const info = classifyCssVariable(rawName, val);
    if (!seenTw.has(info.twVar)) {
      seenTw.add(info.twVar);
      tokens.push({ name: `--${rawName}`, value: val, ...info });
    }
    if (!dtcg[info.category]) dtcg[info.category] = {};
    dtcg[info.category][info.tokenKey] = { $value: val, $type: info.dtcgType };

    if (!detectedFg && /^(text|fg|foreground|color-text|primary|color-primary)$/i.test(rawName) && parseColorToRgb(val)) {
      detectedFg = val;
    }
    if (!detectedBg && /^(bg|background|surface|color-bg|color-background)$/i.test(rawName) && parseColorToRgb(val)) {
      detectedBg = val;
    }
  }

  const fgHexIn = opts.foreground || detectedFg || '#6366f1';
  const bgHexIn = opts.background || detectedBg || '#ffffff';
  const fgRgb = parseColorToRgb(fgHexIn) || { r: 99, g: 102, b: 241 };
  const bgRgb = parseColorToRgb(bgHexIn) || { r: 255, g: 255, b: 255 };

  const ratioRaw = contrastRatioRgb(fgRgb, bgRgb);
  const ratio = Number(ratioRaw.toFixed(2));
  const aaNormal = ratioRaw >= 4.5;
  const aaLarge = ratioRaw >= 3.0;
  const aaaNormal = ratioRaw >= 7.0;
  const aaaLarge = ratioRaw >= 4.5;
  const grade = aaaNormal ? 'AAA' : aaNormal ? 'AA' : aaLarge ? 'AA Large' : 'Fail';

  const suggestedAA = findNearestAccessibleHex(fgRgb, bgRgb, 4.5);
  const suggestedAAA = findNearestAccessibleHex(fgRgb, bgRgb, 7.0);

  const tailwindV4Theme = tokens.length
    ? `@import "tailwindcss";\n\n@theme {\n${tokens.map((t) => `  ${t.twVar}: ${t.value};`).join('\n')}\n}`
    : '';
  const dtcgJson = tokens.length ? JSON.stringify(dtcg, null, 2) : '{}';

  return {
    contrast: {
      foreground: rgbToHex(fgRgb),
      background: rgbToHex(bgRgb),
      ratio,
      ratioText: `${ratio.toFixed(2)}:1`,
      aaNormal,
      aaLarge,
      aaaNormal,
      aaaLarge,
      grade,
      suggestedAA,
      suggestedAAA,
    },
    tokenCount: tokens.length,
    tokens,
    tailwindV4Theme,
    dtcgJson,
  };
}

// ============================================================================
// 15. Pure-JS Offline PDF Inspector, Sample Generator, Merger & Range Splitter
// ============================================================================

function bytesToLatin1(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const chunks = [];
  const step = 0x8000;
  for (let i = 0; i < arr.length; i += step) {
    const sub = arr.subarray(i, Math.min(arr.length, i + step));
    let s = '';
    for (let j = 0; j < sub.length; j += 1) s += String.fromCharCode(sub[j]);
    chunks.push(s);
  }
  return chunks.join('');
}

function latin1ToBytes(str) {
  const out = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i += 1) {
    out[i] = str.charCodeAt(i) & 0xff;
  }
  return out;
}

function escapePdfLiteralString(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function decodePdfLiteralOrHex(rawToken) {
  const s = String(rawToken || '').trim();
  if (s.startsWith('(') && s.endsWith(')')) {
    const inner = s.slice(1, -1);
    let out = '';
    for (let i = 0; i < inner.length; i += 1) {
      if (inner[i] === '\\' && i + 1 < inner.length) {
        const nxt = inner[i + 1];
        if (nxt === 'n') { out += '\n'; i += 1; }
        else if (nxt === 'r') { out += '\r'; i += 1; }
        else if (nxt === 't') { out += '\t'; i += 1; }
        else if (nxt === '(' || nxt === ')' || nxt === '\\') { out += nxt; i += 1; }
        else if (/[0-7]/.test(nxt)) {
          const oct = inner.slice(i + 1, i + 4).match(/^[0-7]{1,3}/)[0];
          out += String.fromCharCode(parseInt(oct, 8));
          i += oct.length;
        } else {
          out += nxt;
          i += 1;
        }
      } else {
        out += inner[i];
      }
    }
    return out;
  }
  if (s.startsWith('<') && s.endsWith('>')) {
    const hex = s.slice(1, -1).replace(/\s+/g, '');
    const padded = hex.length % 2 === 1 ? hex + '0' : hex;
    if (/^feff/i.test(padded)) {
      let out = '';
      for (let i = 4; i + 3 < padded.length; i += 4) {
        out += String.fromCharCode(parseInt(padded.slice(i, i + 4), 16));
      }
      return out;
    }
    let out = '';
    for (let i = 0; i + 1 < padded.length; i += 2) {
      out += String.fromCharCode(parseInt(padded.slice(i, i + 2), 16));
    }
    return out;
  }
  return s;
}

function extractPdfDictFieldValue(dictStr, keyName) {
  const re = new RegExp(`/${keyName}\\s*(\\((?:\\\\.|[^\\\\)])*\\)|<[0-9a-fA-F\\s]*>)`);
  const m = dictStr.match(re);
  return m ? decodePdfLiteralOrHex(m[1]) : '';
}

function parsePdfObjects(latin1) {
  const objects = new Map();
  const len = latin1.length;
  let pos = 0;
  const objStartRe = /(\d+)\s+(\d+)\s+obj\b/g;

  while (pos < len) {
    objStartRe.lastIndex = pos;
    const m = objStartRe.exec(latin1);
    if (!m) break;
    const num = parseInt(m[1], 10);
    const gen = parseInt(m[2], 10);
    const bodyStart = m.index + m[0].length;

    // Look ahead to check whether stream or endobj comes first
    const nextEndObj = latin1.indexOf('endobj', bodyStart);
    if (nextEndObj === -1) break;

    const streamIdx = latin1.indexOf('stream', bodyStart);
    if (streamIdx !== -1 && streamIdx < nextEndObj) {
      const preStream = latin1.slice(bodyStart, streamIdx);
      let dataStart = streamIdx + 6;
      if (latin1[dataStart] === '\r' && latin1[dataStart + 1] === '\n') dataStart += 2;
      else if (latin1[dataStart] === '\n' || latin1[dataStart] === '\r') dataStart += 1;

      let endStreamIdx = -1;
      const directLenMatch = preStream.match(/\/Length\s+(\d+)(?!\s+\d+\s+R)/);
      if (directLenMatch) {
        const declaredLen = parseInt(directLenMatch[1], 10);
        const expected = dataStart + declaredLen;
        const probe = latin1.indexOf('endstream', Math.max(dataStart, expected - 4));
        if (probe !== -1 && probe <= expected + 16) {
          endStreamIdx = probe;
        }
      }
      if (endStreamIdx === -1) {
        endStreamIdx = latin1.indexOf('endstream', dataStart);
      }
      if (endStreamIdx === -1) break;
      const realEndObj = latin1.indexOf('endobj', endStreamIdx + 9);
      if (realEndObj === -1) break;

      objects.set(num, {
        num,
        gen,
        hasStream: true,
        preStream,
        streamBlock: latin1.slice(streamIdx, endStreamIdx + 9),
        postStream: latin1.slice(endStreamIdx + 9, realEndObj),
      });
      pos = realEndObj + 6;
    } else {
      objects.set(num, {
        num,
        gen,
        hasStream: false,
        preStream: latin1.slice(bodyStart, nextEndObj),
        streamBlock: '',
        postStream: '',
      });
      pos = nextEndObj + 6;
    }
  }
  return objects;
}

function renumberPdfRefsOutsideStrings(segment, offset) {
  let out = '';
  let i = 0;
  let buf = '';
  const flushBuf = () => {
    if (!buf) return;
    out += buf.replace(/\b(\d+)\s+(\d+)\s+R\b/g, (_, n) => `${parseInt(n, 10) + offset} 0 R`);
    buf = '';
  };

  while (i < segment.length) {
    const ch = segment[i];
    if (ch === '(') {
      flushBuf();
      let depth = 1;
      let lit = '(';
      i += 1;
      while (i < segment.length && depth > 0) {
        const c = segment[i];
        lit += c;
        if (c === '\\' && i + 1 < segment.length) {
          i += 1;
          lit += segment[i];
        } else if (c === '(') {
          depth += 1;
        } else if (c === ')') {
          depth -= 1;
        }
        i += 1;
      }
      out += lit;
    } else {
      buf += ch;
      i += 1;
    }
  }
  flushBuf();
  return out;
}

function collectPdfPageEntries(latin1, objects) {
  // Locate /Root ref in trailer(s)
  const rootMatches = [...latin1.matchAll(/\/Root\s+(\d+)\s+\d+\s+R/g)];
  let catalogNum = rootMatches.length ? parseInt(rootMatches[rootMatches.length - 1][1], 10) : null;
  if (!catalogNum || !objects.has(catalogNum)) {
    for (const [num, obj] of objects) {
      if (/\/Type\s*\/Catalog\b/.test(obj.preStream)) {
        catalogNum = num;
        break;
      }
    }
  }

  let pagesRootNum = null;
  if (catalogNum && objects.has(catalogNum)) {
    const pm = objects.get(catalogNum).preStream.match(/\/Pages\s+(\d+)\s+\d+\s+R/);
    if (pm) pagesRootNum = parseInt(pm[1], 10);
  }

  const pageEntries = [];
  const visited = new Set();

  function walkPages(nodeNum, inheritedMediaBox, inheritedResources) {
    if (!objects.has(nodeNum) || visited.has(nodeNum)) return;
    visited.add(nodeNum);
    const dict = objects.get(nodeNum).preStream;
    const mbMatch = dict.match(/\/MediaBox\s*\[[^\]]+\]/);
    const resMatch = dict.match(/\/Resources\s*(?:<<[\s\S]*?>>|\d+\s+\d+\s+R)/);
    const curMb = mbMatch ? mbMatch[0] : inheritedMediaBox;
    const curRes = resMatch ? resMatch[0] : inheritedResources;

    if (/\/Type\s*\/Pages\b/.test(dict) && /\/Kids\s*\[/.test(dict)) {
      const kidsMatch = dict.match(/\/Kids\s*\[([\s\S]*?)\]/);
      if (kidsMatch) {
        const kidRefs = [...kidsMatch[1].matchAll(/(\d+)\s+\d+\s+R/g)].map((k) => parseInt(k[1], 10));
        for (const kid of kidRefs) {
          walkPages(kid, curMb, curRes);
        }
      }
    } else if (/\/Type\s*\/Page\b(?!s)/.test(dict)) {
      pageEntries.push({
        num: nodeNum,
        inheritedMediaBox: mbMatch ? '' : curMb || '',
        inheritedResources: resMatch ? '' : curRes || '',
      });
    }
  }

  if (pagesRootNum && objects.has(pagesRootNum)) {
    walkPages(pagesRootNum, '', '');
  }

  if (!pageEntries.length) {
    for (const [num, obj] of [...objects.entries()].sort((a, b) => a[0] - b[0])) {
      if (/\/Type\s*\/Page\b(?!s)/.test(obj.preStream)) {
        pageEntries.push({ num, inheritedMediaBox: '', inheritedResources: '' });
      }
    }
  }

  return { catalogNum, pagesRootNum, pageEntries };
}

function assemblePdfBinary(objBodies, rootNum, infoNum) {
  const parts = ['%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'];
  let byteOffset = parts[0].length;
  const maxNum = Math.max(...objBodies.map((o) => o.num));
  const offsets = new Array(maxNum + 1).fill(0);

  const sorted = [...objBodies].sort((a, b) => a.num - b.num);
  for (const item of sorted) {
    offsets[item.num] = byteOffset;
    const chunk = `${item.num} 0 obj\n${item.body.trim()}\nendobj\n`;
    parts.push(chunk);
    byteOffset += chunk.length;
  }

  const xrefOffset = byteOffset;
  const xrefLines = [`xref`, `0 ${maxNum + 1}`, `0000000000 65535 f `];
  for (let i = 1; i <= maxNum; i += 1) {
    if (offsets[i] > 0) {
      xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n `);
    } else {
      xrefLines.push(`0000000000 65535 f `);
    }
  }
  const trailer = [
    ...xrefLines,
    'trailer',
    `<< /Size ${maxNum + 1} /Root ${rootNum} 0 R${infoNum ? ` /Info ${infoNum} 0 R` : ''} >>`,
    'startxref',
    String(xrefOffset),
    '%%EOF\n',
  ].join('\n');
  parts.push(trailer);

  return latin1ToBytes(parts.join(''));
}

/**
 * Generates a valid multi-page PDF 1.4 Uint8Array locally (useful for offline demos & real tests).
 */
export function createSamplePdfBytes(pages = [{ title: 'Sample PDF', body: 'Generated 100% offline by Nana Studio.' }], metadata = {}) {
  const pageList = Array.isArray(pages) && pages.length ? pages : [{ title: 'Page 1', body: 'Empty sample' }];
  const objects = [];
  const pageNums = [];

  // 1: Catalog, 2: Pages, 3: Info, 4: Helvetica Font
  const fontNum = 4;
  let nextNum = 5;

  for (let i = 0; i < pageList.length; i += 1) {
    const p = pageList[i] || {};
    const titleText = escapePdfLiteralString(p.title || `Page ${i + 1}`);
    const bodyText = escapePdfLiteralString(p.body || '');
    const streamContent = `BT\n/F1 18 Tf\n54 730 Td\n(${titleText}) Tj\n/F1 12 Tf\n0 -28 Td\n(${bodyText}) Tj\nET\n`;
    const contentNum = nextNum;
    const pageNum = nextNum + 1;
    nextNum += 2;

    objects.push({
      num: contentNum,
      body: `<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream`,
    });
    objects.push({
      num: pageNum,
      body: `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontNum} 0 R >> >> /Contents ${contentNum} 0 R >>`,
    });
    pageNums.push(pageNum);
  }

  const infoFields = [
    `/Title (${escapePdfLiteralString(metadata.title || 'Nana Studio Offline PDF')})`,
    `/Author (${escapePdfLiteralString(metadata.author || 'Nana Studio')})`,
    `/Creator (${escapePdfLiteralString(metadata.creator || 'amiyaaa.com PDF Tool')})`,
    `/Producer (${escapePdfLiteralString(metadata.producer || 'Nana Studio Pure-JS PDF Engine')})`,
  ];

  objects.push({ num: 1, body: `<< /Type /Catalog /Pages 2 0 R >>` });
  objects.push({ num: 2, body: `<< /Type /Pages /Kids [${pageNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageNums.length} >>` });
  objects.push({ num: 3, body: `<< ${infoFields.join(' ')} >>` });
  objects.push({ num: fontNum, body: `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>` });

  return assemblePdfBinary(objects, 1, 3);
}

/**
 * 15a. Inspects real PDF Uint8Array header, version, page count, dimensions, encryption & Info dictionary locally.
 */
export function inspectPdfBytesMetadata(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : null;
  if (!arr || arr.length < 8) {
    return {
      valid: false,
      version: '',
      byteLength: arr ? arr.length : 0,
      pageCount: 0,
      objectCount: 0,
      isEncrypted: false,
      isLinearized: false,
      hasObjectStreams: false,
      pageDimensions: null,
      metadata: { title: '', author: '', subject: '', keywords: '', creator: '', producer: '', creationDate: '', modDate: '' },
      error: 'Input is not a valid PDF byte buffer.',
    };
  }

  const latin1 = bytesToLatin1(arr);
  const headProbe = latin1.slice(0, Math.min(1024, latin1.length));
  const hdrMatch = headProbe.match(/%PDF-(\d+\.\d+)/);
  if (!hdrMatch) {
    return {
      valid: false,
      version: '',
      byteLength: arr.length,
      pageCount: 0,
      objectCount: 0,
      isEncrypted: false,
      isLinearized: false,
      hasObjectStreams: false,
      pageDimensions: null,
      metadata: { title: '', author: '', subject: '', keywords: '', creator: '', producer: '', creationDate: '', modDate: '' },
      error: 'Missing %PDF-X.Y signature header.',
    };
  }

  const version = hdrMatch[1];
  const objects = parsePdfObjects(latin1);
  const { pageEntries } = collectPdfPageEntries(latin1, objects);

  let declaredCount = 0;
  for (const obj of objects.values()) {
    if (/\/Type\s*\/Pages\b/.test(obj.preStream)) {
      const cm = obj.preStream.match(/\/Count\s+(\d+)/);
      if (cm) declaredCount = Math.max(declaredCount, parseInt(cm[1], 10));
    }
  }
  const pageCount = pageEntries.length || declaredCount;

  let pageDimensions = null;
  const mbMatch = latin1.match(/\/MediaBox\s*\[\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\]/);
  if (mbMatch) {
    const w = Math.abs(parseFloat(mbMatch[3]) - parseFloat(mbMatch[1]));
    const h = Math.abs(parseFloat(mbMatch[4]) - parseFloat(mbMatch[2]));
    pageDimensions = { widthPt: Number(w.toFixed(1)), heightPt: Number(h.toFixed(1)) };
  }

  let infoStr = '';
  const infoRefs = [...latin1.matchAll(/\/Info\s+(\d+)\s+\d+\s+R/g)];
  if (infoRefs.length) {
    const infoObjNum = parseInt(infoRefs[infoRefs.length - 1][1], 10);
    if (objects.has(infoObjNum)) infoStr = objects.get(infoObjNum).preStream;
  }
  if (!infoStr) {
    for (const obj of objects.values()) {
      if (/\/(Title|Author|Creator|Producer)\s*(\(|<)/.test(obj.preStream)) {
        infoStr = obj.preStream;
        break;
      }
    }
  }

  const metadata = {
    title: extractPdfDictFieldValue(infoStr, 'Title'),
    author: extractPdfDictFieldValue(infoStr, 'Author'),
    subject: extractPdfDictFieldValue(infoStr, 'Subject'),
    keywords: extractPdfDictFieldValue(infoStr, 'Keywords'),
    creator: extractPdfDictFieldValue(infoStr, 'Creator'),
    producer: extractPdfDictFieldValue(infoStr, 'Producer'),
    creationDate: extractPdfDictFieldValue(infoStr, 'CreationDate'),
    modDate: extractPdfDictFieldValue(infoStr, 'ModDate'),
  };

  return {
    valid: true,
    version,
    byteLength: arr.length,
    pageCount,
    objectCount: objects.size,
    isEncrypted: /\/Encrypt\s+(\d+\s+\d+\s+R|<<)/.test(latin1),
    isLinearized: /\/Linearized\s+\d/.test(headProbe),
    hasObjectStreams: /\/Type\s*\/ObjStm\b/.test(latin1),
    pageDimensions,
    metadata,
    error: '',
  };
}

/**
 * Parses 1-based page range strings like "1-3, 5" against totalPages.
 */
export function parsePageRanges(rangeSpec, totalPages) {
  const total = Math.max(0, Math.floor(Number(totalPages) || 0));
  const raw = String(rangeSpec || '').trim();
  if (!raw || total === 0) return [];
  const pages = [];
  const parts = raw.split(',').map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    const m = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      const start = parseInt(m[1], 10);
      const end = parseInt(m[2], 10);
      const step = start <= end ? 1 : -1;
      for (let p = start; step > 0 ? p <= end : p >= end; p += step) {
        if (p >= 1 && p <= total) pages.push(p);
      }
    } else if (/^\d+$/.test(part)) {
      const p = parseInt(part, 10);
      if (p >= 1 && p <= total) pages.push(p);
    }
  }
  return pages;
}

function patchPageDictForNewParent(preStream, newParentNum, inheritedMediaBox, inheritedResources) {
  let patched = preStream.replace(/\/Parent\s+\d+\s+\d+\s+R/, `/Parent ${newParentNum} 0 R`);
  if (!/\/Parent\s+\d+\s+\d+\s+R/.test(patched)) {
    patched = patched.replace(/<</, `<< /Parent ${newParentNum} 0 R `);
  }
  if (inheritedMediaBox && !/\/MediaBox\b/.test(patched)) {
    patched = patched.replace(/<</, `<< ${inheritedMediaBox} `);
  }
  if (inheritedResources && !/\/Resources\b/.test(patched)) {
    patched = patched.replace(/<</, `<< ${inheritedResources} `);
  }
  return patched;
}

/**
 * 15b. Pure-JS offline PDF merger operating directly on Uint8Array indirect object & page trees.
 */
export function mergePdfBytesList(pdfBytesList, options = {}) {
  const inputs = Array.isArray(pdfBytesList) ? pdfBytesList : [];
  if (inputs.length < 1) {
    return { ok: false, bytes: new Uint8Array(0), pageCount: 0, sourceCount: 0, error: 'Provide at least 1 PDF to merge.' };
  }

  const mergedObjects = [];
  const allPageNums = [];
  let nextOffset = 3; // 1=Catalog, 2=Pages, 3=Info

  for (let idx = 0; idx < inputs.length; idx += 1) {
    const bytes = inputs[idx];
    const info = inspectPdfBytesMetadata(bytes);
    if (!info.valid) {
      return { ok: false, bytes: new Uint8Array(0), pageCount: 0, sourceCount: idx, error: `File #${idx + 1}: ${info.error}` };
    }
    if (info.isEncrypted) {
      return {
        ok: false,
        bytes: new Uint8Array(0),
        pageCount: 0,
        sourceCount: idx,
        error: `File #${idx + 1} is encrypted. Use VaultLoom (/vaultloom/) for encrypted PDF processing.`,
      };
    }

    const latin1 = bytesToLatin1(bytes);
    const objects = parsePdfObjects(latin1);
    const { pageEntries } = collectPdfPageEntries(latin1, objects);
    if (!pageEntries.length) {
      return {
        ok: false,
        bytes: new Uint8Array(0),
        pageCount: 0,
        sourceCount: idx,
        error: `File #${idx + 1} uses compressed object streams (/ObjStm). Open VaultLoom (/vaultloom/) for full binary PDF editing.`,
      };
    }

    const pageEntryMap = new Map(pageEntries.map((pe) => [pe.num, pe]));
    const maxObjNum = Math.max(...objects.keys());
    const offset = nextOffset;

    for (const [origNum, obj] of objects.entries()) {
      const newNum = origNum + offset;
      let pre = renumberPdfRefsOutsideStrings(obj.preStream, offset);
      const post = renumberPdfRefsOutsideStrings(obj.postStream, offset);
      if (pageEntryMap.has(origNum)) {
        const pe = pageEntryMap.get(origNum);
        const inhMb = pe.inheritedMediaBox ? renumberPdfRefsOutsideStrings(pe.inheritedMediaBox, offset) : '';
        const inhRes = pe.inheritedResources ? renumberPdfRefsOutsideStrings(pe.inheritedResources, offset) : '';
        pre = patchPageDictForNewParent(pre, 2, inhMb, inhRes);
      }
      mergedObjects.push({
        num: newNum,
        body: obj.hasStream ? `${pre}${obj.streamBlock}${post}` : pre,
      });
    }

    for (const pe of pageEntries) {
      allPageNums.push(pe.num + offset);
    }
    nextOffset += maxObjNum;
  }

  const title = escapePdfLiteralString(options.title || 'Merged PDF — Nana Studio');
  mergedObjects.push({ num: 1, body: `<< /Type /Catalog /Pages 2 0 R >>` });
  mergedObjects.push({
    num: 2,
    body: `<< /Type /Pages /Kids [${allPageNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${allPageNums.length} >>`,
  });
  mergedObjects.push({
    num: 3,
    body: `<< /Title (${title}) /Creator (amiyaaa.com Offline PDF Merger) /Producer (Nana Studio Pure-JS PDF Engine) >>`,
  });

  const outBytes = assemblePdfBinary(mergedObjects, 1, 3);
  return {
    ok: true,
    bytes: outBytes,
    pageCount: allPageNums.length,
    sourceCount: inputs.length,
    error: '',
  };
}

/**
 * 15c. Pure-JS offline PDF page-range extractor / splitter operating on Uint8Array object graphs.
 */
export function splitPdfBytesByRanges(pdfBytes, rangeSpec, options = {}) {
  const info = inspectPdfBytesMetadata(pdfBytes);
  if (!info.valid) {
    return { ok: false, bytes: new Uint8Array(0), selectedPages: [], pageCount: 0, error: info.error };
  }
  if (info.isEncrypted) {
    return { ok: false, bytes: new Uint8Array(0), selectedPages: [], pageCount: 0, error: 'Encrypted PDF cannot be split offline here; try VaultLoom (/vaultloom/).' };
  }

  const latin1 = bytesToLatin1(pdfBytes);
  const objects = parsePdfObjects(latin1);
  const { pageEntries } = collectPdfPageEntries(latin1, objects);
  if (!pageEntries.length) {
    return {
      ok: false,
      bytes: new Uint8Array(0),
      selectedPages: [],
      pageCount: 0,
      error: 'Compressed PDF object streams (/ObjStm) detected. Open VaultLoom (/vaultloom/) for full binary PDF splitting.',
    };
  }

  const selected1Based = parsePageRanges(rangeSpec, pageEntries.length);
  if (!selected1Based.length) {
    return {
      ok: false,
      bytes: new Uint8Array(0),
      selectedPages: [],
      pageCount: 0,
      error: `No valid pages matched "${rangeSpec}" (document has ${pageEntries.length} pages).`,
    };
  }

  const chosenEntries = selected1Based.map((p) => pageEntries[p - 1]);
  const chosenPageNumSet = new Set(chosenEntries.map((pe) => pe.num));

  // Collect reachable indirect object numbers starting from chosen /Page objects (ignoring /Parent)
  const reachable = new Set();
  const queue = [];
  for (const pe of chosenEntries) {
    if (!reachable.has(pe.num)) {
      reachable.add(pe.num);
      queue.push(pe.num);
    }
    for (const inh of [pe.inheritedResources]) {
      if (!inh) continue;
      for (const m of inh.matchAll(/\b(\d+)\s+\d+\s+R\b/g)) {
        const refNum = parseInt(m[1], 10);
        if (objects.has(refNum) && !reachable.has(refNum)) {
          reachable.add(refNum);
          queue.push(refNum);
        }
      }
    }
  }

  while (queue.length) {
    const cur = queue.shift();
    const obj = objects.get(cur);
    if (!obj) continue;
    const withoutParent = obj.preStream.replace(/\/Parent\s+\d+\s+\d+\s+R/g, '');
    const combined = `${withoutParent} ${obj.postStream}`;
    for (const m of combined.matchAll(/\b(\d+)\s+\d+\s+R\b/g)) {
      const refNum = parseInt(m[1], 10);
      if (objects.has(refNum) && !reachable.has(refNum)) {
        reachable.add(refNum);
        queue.push(refNum);
      }
    }
  }

  const offset = 3;
  const outObjects = [];
  const chosenMap = new Map(chosenEntries.map((pe) => [pe.num, pe]));

  for (const origNum of [...reachable].sort((a, b) => a - b)) {
    const obj = objects.get(origNum);
    let pre = renumberPdfRefsOutsideStrings(obj.preStream, offset);
    const post = renumberPdfRefsOutsideStrings(obj.postStream, offset);
    if (chosenPageNumSet.has(origNum)) {
      const pe = chosenMap.get(origNum);
      const inhMb = pe.inheritedMediaBox ? renumberPdfRefsOutsideStrings(pe.inheritedMediaBox, offset) : '';
      const inhRes = pe.inheritedResources ? renumberPdfRefsOutsideStrings(pe.inheritedResources, offset) : '';
      pre = patchPageDictForNewParent(pre, 2, inhMb, inhRes);
    }
    outObjects.push({
      num: origNum + offset,
      body: obj.hasStream ? `${pre}${obj.streamBlock}${post}` : pre,
    });
  }

  const newKids = chosenEntries.map((pe) => `${pe.num + offset} 0 R`).join(' ');
  const title = escapePdfLiteralString(options.title || `Extracted Pages (${rangeSpec}) — Nana Studio`);
  outObjects.push({ num: 1, body: `<< /Type /Catalog /Pages 2 0 R >>` });
  outObjects.push({ num: 2, body: `<< /Type /Pages /Kids [${newKids}] /Count ${chosenEntries.length} >>` });
  outObjects.push({
    num: 3,
    body: `<< /Title (${title}) /Creator (amiyaaa.com Offline PDF Splitter) /Producer (Nana Studio Pure-JS PDF Engine) >>`,
  });

  const outBytes = assemblePdfBinary(outObjects, 1, 3);
  return {
    ok: true,
    bytes: outBytes,
    selectedPages: selected1Based,
    pageCount: chosenEntries.length,
    error: '',
  };
}

// ============================================================================
// 16. Pure-JS Binary `.ico` Encoder + Favicon HTML `<head>` & PWA Manifest Kit
// ============================================================================

const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function readPngDimensions(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 24) {
    throw new Error('Invalid PNG buffer: too short.');
  }
  for (let i = 0; i < PNG_SIG.length; i += 1) {
    if (bytes[i] !== PNG_SIG[i]) {
      throw new Error('Invalid PNG buffer: missing PNG signature.');
    }
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16, false);
  const height = view.getUint32(20, false);
  return { width, height };
}

/**
 * 16a. Pure-JS binary `.ico` container encoder (ICONDIR + ICONDIRENTRY) wrapping raw PNG buffers.
 * Accepts Uint8Array[] or Array<{ bytes: Uint8Array, width?: number, height?: number }>.
 * @returns {Uint8Array}
 */
export function buildIcoFromPngBuffers(pngBuffers) {
  if (!Array.isArray(pngBuffers) || pngBuffers.length === 0) {
    throw new Error('buildIcoFromPngBuffers requires at least one PNG buffer.');
  }

  const normalized = pngBuffers.map((item) => {
    const bytes = item instanceof Uint8Array ? item : item?.bytes;
    const dims = readPngDimensions(bytes);
    return {
      bytes,
      width: item?.width || dims.width,
      height: item?.height || dims.height,
    };
  });

  const count = normalized.length;
  const headerSize = 6 + count * 16;
  let totalPayload = 0;
  for (const entry of normalized) totalPayload += entry.bytes.length;

  const out = new Uint8Array(headerSize + totalPayload);
  const view = new DataView(out.buffer);

  // ICONDIR (6 bytes)
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type = 1 (ICO)
  view.setUint16(4, count, true); // image count

  let dataOffset = headerSize;
  for (let i = 0; i < count; i += 1) {
    const entry = normalized[i];
    const dirPos = 6 + i * 16;
    out[dirPos] = entry.width >= 256 ? 0 : entry.width & 0xff;
    out[dirPos + 1] = entry.height >= 256 ? 0 : entry.height & 0xff;
    out[dirPos + 2] = 0; // color palette count
    out[dirPos + 3] = 0; // reserved
    view.setUint16(dirPos + 4, 1, true); // color planes
    view.setUint16(dirPos + 6, 32, true); // bits per pixel
    view.setUint32(dirPos + 8, entry.bytes.length, true); // byte size
    view.setUint32(dirPos + 12, dataOffset, true); // payload offset

    out.set(entry.bytes, dataOffset);
    dataOffset += entry.bytes.length;
  }

  return out;
}

/**
 * 16b. Generates HTML `<head>` favicon/PWA link tags & `manifest.webmanifest` JSON.
 */
export function generateFaviconManifestSnippet(options = {}) {
  const appName = String(options.appName || 'My Web App').trim() || 'My Web App';
  const shortName = String(options.shortName || appName.slice(0, 12)).trim() || appName.slice(0, 12);
  const themeColor = String(options.themeColor || '#4f46e5').trim();
  const backgroundColor = String(options.backgroundColor || '#ffffff').trim();
  const display = String(options.display || 'standalone').trim();
  const includeSvg = options.includeSvg !== false;
  const includeMaskable = options.includeMaskable !== false;

  let basePath = String(options.basePath ?? '/').trim();
  if (!basePath) basePath = '/';
  if (!basePath.endsWith('/')) basePath += '/';

  const icons = [
    { src: `${basePath}icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: `${basePath}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
  ];
  if (includeMaskable) {
    icons.push({ src: `${basePath}icon-512-maskable.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' });
  }

  const manifestObject = {
    name: appName,
    short_name: shortName,
    start_url: basePath,
    display,
    background_color: backgroundColor,
    theme_color: themeColor,
    icons,
  };

  const manifestJson = JSON.stringify(manifestObject, null, 2);
  const escBase = escapeHtml(basePath);
  const escTheme = escapeHtml(themeColor);
  const escTitle = escapeHtml(shortName);

  const headLines = [
    `<link rel="icon" href="${escBase}favicon.ico" sizes="any" />`,
    ...(includeSvg ? [`<link rel="icon" href="${escBase}favicon.svg" type="image/svg+xml" />`] : []),
    `<link rel="icon" type="image/png" sizes="32x32" href="${escBase}favicon-32x32.png" />`,
    `<link rel="icon" type="image/png" sizes="16x16" href="${escBase}favicon-16x16.png" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="${escBase}apple-touch-icon.png" />`,
    `<link rel="manifest" href="${escBase}manifest.webmanifest" />`,
    `<meta name="theme-color" content="${escTheme}" />`,
    `<meta name="apple-mobile-web-app-title" content="${escTitle}" />`,
  ];

  return {
    manifestObject,
    manifestJson,
    headHtml: headLines.join('\n'),
    requiredSizes: [16, 32, 48, 180, 192, 512],
  };
}

// ============================================================================
// 17. Shell-Quote-Aware cURL Parser & Multi-Language Codegen (TS / Python / Go / Rust)
// ============================================================================

const SENSITIVE_HEADER_NAMES = new Set([
  'authorization',
  'proxy-authorization',
  'cookie',
  'set-cookie',
  'x-api-key',
  'api-key',
  'x-auth-token',
  'x-access-token',
  'x-csrf-token',
  'x-xsrf-token',
  'x-secret-key',
]);

const SENSITIVE_QUERY_KEYS = new Set([
  'api_key',
  'apikey',
  'token',
  'access_token',
  'auth',
  'secret',
  'key',
  'password',
  'passwd',
  'session',
  'sig',
  'signature',
]);

function tokenizeShellCommand(raw) {
  // Join POSIX backslash and Windows cmd caret line continuations
  const normalized = String(raw ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\\\n\s*/g, ' ')
    .replace(/\^\n\s*/g, ' ')
    .trim();

  const tokens = [];
  let cur = '';
  let inToken = false;
  let quote = null; // "'" | '"' | "$'"

  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized[i];

    if (quote === "'") {
      if (ch === "'") {
        quote = null;
      } else {
        cur += ch;
      }
      continue;
    }

    if (quote === "$'") {
      if (ch === '\\' && i + 1 < normalized.length) {
        const next = normalized[i + 1];
        const map = { n: '\n', r: '\r', t: '\t', '\\': '\\', "'": "'", '"': '"' };
        cur += map[next] !== undefined ? map[next] : next;
        i += 1;
      } else if (ch === "'") {
        quote = null;
      } else {
        cur += ch;
      }
      continue;
    }

    if (quote === '"') {
      if (ch === '\\' && i + 1 < normalized.length) {
        const next = normalized[i + 1];
        if (next === '"' || next === '\\' || next === '$' || next === '`') {
          cur += next;
          i += 1;
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        quote = null;
      } else {
        cur += ch;
      }
      continue;
    }

    // Outside quotes
    if (/\s/.test(ch)) {
      if (inToken) {
        tokens.push(cur);
        cur = '';
        inToken = false;
      }
      continue;
    }

    if (ch === '$' && normalized[i + 1] === "'") {
      quote = "$'";
      inToken = true;
      i += 1;
      continue;
    }

    if (ch === "'" || ch === '"') {
      quote = ch;
      inToken = true;
      continue;
    }

    if (ch === '\\' && i + 1 < normalized.length) {
      cur += normalized[i + 1];
      inToken = true;
      i += 1;
      continue;
    }

    cur += ch;
    inToken = true;
  }

  if (inToken) tokens.push(cur);
  return tokens;
}

function redactHeaderValue(headerName, value) {
  const lower = headerName.toLowerCase();
  if (lower === 'authorization' || lower === 'proxy-authorization') {
    const schemeMatch = String(value).trim().match(/^(Bearer|Basic|Token|Digest|ApiKey)\s+(.+)$/i);
    if (schemeMatch) {
      const scheme = schemeMatch[1];
      const tag = scheme.toLowerCase() === 'basic' ? '<REDACTED_CREDENTIALS>' : '<REDACTED_TOKEN>';
      return `${scheme} ${tag}`;
    }
    return '<REDACTED_AUTH>';
  }
  if (lower === 'cookie' || lower === 'set-cookie') {
    const pairs = String(value)
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const eq = part.indexOf('=');
        return eq === -1 ? '<REDACTED>' : `${part.slice(0, eq).trim()}=<REDACTED>`;
      });
    return pairs.length ? pairs.join('; ') : '<REDACTED_COOKIE>';
  }
  return '<REDACTED_SECRET>';
}

function escapeSingleQuotedShell(str) {
  return `'${String(str).replace(/'/g, "'\\''")}'`;
}

function escapeDoubleQuotedCode(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t');
}

function escapeSingleQuotedJs(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t');
}

/**
 * 17. Parses cURL commands with optional Auth/Cookie/Query redaction into
 * TypeScript fetch, Python httpx, Go net/http, Rust reqwest, and normalized cURL.
 */
export function curlToCodeSnippets(curlCmd, options = {}) {
  const redactSecrets = options.redactSecrets !== false;
  const raw = String(curlCmd ?? '').trim();
  const emptyResult = (error = '') => ({
    ok: false,
    error,
    parsed: null,
    typescriptFetch: '',
    pythonHttpx: '',
    goNetHttp: '',
    rustReqwest: '',
    normalizedCurl: '',
  });

  if (!raw) return emptyResult('');

  const tokens = tokenizeShellCommand(raw);
  if (!tokens.length) return emptyResult('Empty cURL command.');

  let idx = 0;
  if (/^curl(?:\.exe)?$/i.test(tokens[0])) {
    idx = 1;
  }

  let explicitMethod = '';
  let url = '';
  let forceGet = false;
  let isHead = false;
  const rawHeaders = [];
  const dataParts = [];
  const formParts = [];
  let basicAuth = '';
  const cookies = [];
  let userAgent = '';

  const flagsWithValue = new Set([
    '-X', '--request', '-H', '--header', '-d', '--data', '--data-raw',
    '--data-binary', '--data-ascii', '--data-urlencode', '-F', '--form',
    '-u', '--user', '-b', '--cookie', '-A', '--user-agent', '--url',
    '-e', '--referer', '-o', '--output', '-m', '--max-time', '--connect-timeout',
    '--proxy', '-x', '--cacert', '--cert', '--key',
  ]);

  while (idx < tokens.length) {
    const tok = tokens[idx];
    const next = idx + 1 < tokens.length ? tokens[idx + 1] : '';

    if (tok === '-X' || tok === '--request') {
      explicitMethod = next.toUpperCase();
      idx += 2;
    } else if (/^-X[A-Za-z]+$/.test(tok)) {
      explicitMethod = tok.slice(2).toUpperCase();
      idx += 1;
    } else if (tok === '-H' || tok === '--header') {
      const colon = next.indexOf(':');
      if (colon > 0) {
        rawHeaders.push({
          name: next.slice(0, colon).trim(),
          value: next.slice(colon + 1).trim(),
        });
      }
      idx += 2;
    } else if (
      tok === '-d' || tok === '--data' || tok === '--data-raw' ||
      tok === '--data-binary' || tok === '--data-ascii' || tok === '--data-urlencode'
    ) {
      dataParts.push(next);
      idx += 2;
    } else if (tok === '-F' || tok === '--form') {
      formParts.push(next);
      idx += 2;
    } else if (tok === '-b' || tok === '--cookie') {
      cookies.push(next);
      idx += 2;
    } else if (tok === '-u' || tok === '--user') {
      basicAuth = next;
      idx += 2;
    } else if (tok === '-A' || tok === '--user-agent') {
      userAgent = next;
      idx += 2;
    } else if (tok === '--url') {
      url = next;
      idx += 2;
    } else if (tok === '-G' || tok === '--get') {
      forceGet = true;
      idx += 1;
    } else if (tok === '-I' || tok === '--head') {
      isHead = true;
      idx += 1;
    } else if (flagsWithValue.has(tok)) {
      idx += 2;
    } else if (tok.startsWith('-')) {
      idx += 1;
    } else {
      if (!url && (/^https?:\/\//i.test(tok) || /^[a-z0-9.-]+\.[a-z]{2,}(?:\/|:|$)/i.test(tok))) {
        url = /^https?:\/\//i.test(tok) ? tok : `https://${tok}`;
      }
      idx += 1;
    }
  }

  if (!url) {
    return emptyResult('No valid HTTP/HTTPS URL found in the cURL command.');
  }

  const headersMap = new Map();
  for (const h of rawHeaders) {
    headersMap.set(h.name.toLowerCase(), { name: h.name, value: h.value });
  }
  if (userAgent && !headersMap.has('user-agent')) {
    headersMap.set('user-agent', { name: 'User-Agent', value: userAgent });
  }
  if (cookies.length) {
    const existing = headersMap.get('cookie');
    const mergedCookie = existing ? `${existing.value}; ${cookies.join('; ')}` : cookies.join('; ');
    headersMap.set('cookie', { name: 'Cookie', value: mergedCookie });
  }
  if (basicAuth && !headersMap.has('authorization')) {
    const encoded = typeof Buffer !== 'undefined'
      ? Buffer.from(basicAuth, 'utf-8').toString('base64')
      : btoa(unescape(encodeURIComponent(basicAuth)));
    headersMap.set('authorization', { name: 'Authorization', value: `Basic ${encoded}` });
  }

  let body = '';
  let finalUrl = url;
  if (forceGet && dataParts.length) {
    const joinedQuery = dataParts.join('&');
    finalUrl += (finalUrl.includes('?') ? '&' : '?') + joinedQuery;
  } else if (dataParts.length) {
    body = dataParts.join('&');
  } else if (formParts.length) {
    body = formParts.join('&');
  }

  let method = explicitMethod;
  if (!method) {
    if (isHead) method = 'HEAD';
    else if (forceGet) method = 'GET';
    else if (body) method = 'POST';
    else method = 'GET';
  }

  // Audit & optionally redact sensitive headers + query parameters
  const sensitiveFindings = [];
  const redactedItems = [];
  const headers = [];

  for (const [lower, item] of headersMap.entries()) {
    const isSensitive = SENSITIVE_HEADER_NAMES.has(lower) || /(token|secret|api[-_]?key|auth)/i.test(lower);
    if (isSensitive) {
      sensitiveFindings.push(`Header: ${item.name}`);
      if (redactSecrets) {
        redactedItems.push(`Header: ${item.name}`);
        headers.push({ name: item.name, value: redactHeaderValue(item.name, item.value) });
        continue;
      }
    }
    headers.push({ name: item.name, value: item.value });
  }

  // Redact sensitive URL query params cleanly
  try {
    const u = new URL(finalUrl);
    const paramNames = [...new Set([...u.searchParams.keys()])];
    let urlChanged = false;
    for (const key of paramNames) {
      if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        sensitiveFindings.push(`Query: ${key}`);
        if (redactSecrets) {
          redactedItems.push(`Query: ${key}`);
          u.searchParams.set(key, 'REDACTED');
          urlChanged = true;
        }
      }
    }
    if (urlChanged) {
      finalUrl = u.toString();
    }
  } catch {
    // Keep original URL string if non-standard placeholder URL
  }

  // Detect JSON body
  let isJson = false;
  let jsonBody = null;
  if (body) {
    try {
      const parsedBody = JSON.parse(body);
      if (parsedBody !== null && typeof parsedBody === 'object') {
        isJson = true;
        jsonBody = parsedBody;
      }
    } catch {
      isJson = false;
    }
  }

  // 1. TypeScript fetch
  const tsLines = [];
  const tsOpts = [];
  if (method !== 'GET') tsOpts.push(`  method: '${method}',`);
  if (headers.length) {
    tsOpts.push('  headers: {');
    for (const h of headers) {
      tsOpts.push(`    '${escapeSingleQuotedJs(h.name)}': '${escapeSingleQuotedJs(h.value)}',`);
    }
    tsOpts.push('  },');
  }
  if (body) {
    if (isJson) {
      const prettyJson = JSON.stringify(jsonBody, null, 2)
        .split('\n')
        .map((line, i) => (i === 0 ? line : `  ${line}`))
        .join('\n');
      tsOpts.push(`  body: JSON.stringify(${prettyJson}),`);
    } else {
      tsOpts.push(`  body: '${escapeSingleQuotedJs(body)}',`);
    }
  }
  tsLines.push(`const response = await fetch('${escapeSingleQuotedJs(finalUrl)}'${tsOpts.length ? `, {\n${tsOpts.join('\n')}\n}` : ''});`);
  tsLines.push('if (!response.ok) {');
  tsLines.push('  throw new Error(`HTTP ${response.status}: ${response.statusText}`);');
  tsLines.push('}');
  tsLines.push('const data = await response.json();');
  tsLines.push('console.log(data);');
  const typescriptFetch = tsLines.join('\n');

  // 2. Python httpx
  const pyLines = ['import httpx', ''];
  if (headers.length) {
    pyLines.push('headers = {');
    for (const h of headers) {
      pyLines.push(`    "${escapeDoubleQuotedCode(h.name)}": "${escapeDoubleQuotedCode(h.value)}",`);
    }
    pyLines.push('}');
  }
  if (body) {
    if (isJson) {
      const pyJson = JSON.stringify(jsonBody, null, 4)
        .replace(/\btrue\b/g, 'True')
        .replace(/\bfalse\b/g, 'False')
        .replace(/\bnull\b/g, 'None');
      pyLines.push(`payload = ${pyJson}`);
    } else {
      pyLines.push(`payload = "${escapeDoubleQuotedCode(body)}"`);
    }
  }
  const pyArgs = [`"${escapeDoubleQuotedCode(method)}"`, `"${escapeDoubleQuotedCode(finalUrl)}"`];
  if (headers.length) pyArgs.push('headers=headers');
  if (body) pyArgs.push(isJson ? 'json=payload' : 'content=payload');
  pyLines.push('');
  pyLines.push('with httpx.Client(timeout=30.0) as client:');
  pyLines.push(`    resp = client.request(${pyArgs.join(', ')})`);
  pyLines.push('    resp.raise_for_status()');
  pyLines.push('    print(resp.text)');
  const pythonHttpx = pyLines.join('\n');

  // 3. Go net/http
  const goImports = ['"fmt"', '"io"', '"net/http"'];
  if (body) goImports.splice(0, 0, '"bytes"');
  const goLines = [
    'package main',
    '',
    'import (',
    ...goImports.map((imp) => `\t${imp}`),
    ')',
    '',
    'func main() {',
  ];
  if (body) {
    goLines.push(`\tbody := bytes.NewBufferString("${escapeDoubleQuotedCode(body)}")`);
    goLines.push(`\treq, err := http.NewRequest("${method}", "${escapeDoubleQuotedCode(finalUrl)}", body)`);
  } else {
    goLines.push(`\treq, err := http.NewRequest("${method}", "${escapeDoubleQuotedCode(finalUrl)}", nil)`);
  }
  goLines.push('\tif err != nil {');
  goLines.push('\t\tpanic(err)');
  goLines.push('\t}');
  for (const h of headers) {
    goLines.push(`\treq.Header.Set("${escapeDoubleQuotedCode(h.name)}", "${escapeDoubleQuotedCode(h.value)}")`);
  }
  goLines.push('');
  goLines.push('\tresp, err := http.DefaultClient.Do(req)');
  goLines.push('\tif err != nil {');
  goLines.push('\t\tpanic(err)');
  goLines.push('\t}');
  goLines.push('\tdefer resp.Body.Close()');
  goLines.push('\tdata, _ := io.ReadAll(resp.Body)');
  goLines.push('\tfmt.Println(resp.StatusCode, string(data))');
  goLines.push('}');
  const goNetHttp = goLines.join('\n');

  // 4. Rust reqwest
  const rustMethodMap = {
    GET: 'get',
    POST: 'post',
    PUT: 'put',
    PATCH: 'patch',
    DELETE: 'delete',
    HEAD: 'head',
  };
  const rustBuilder = rustMethodMap[method]
    ? `client.${rustMethodMap[method]}("${escapeDoubleQuotedCode(finalUrl)}")`
    : `client.request(reqwest::Method::from_bytes(b"${method}")?, "${escapeDoubleQuotedCode(finalUrl)}")`;
  const rustLines = [
    'use reqwest::Client;',
    '',
    '#[tokio::main]',
    'async fn main() -> Result<(), Box<dyn std::error::Error>> {',
    '    let client = Client::new();',
    `    let res = ${rustBuilder}`,
  ];
  for (const h of headers) {
    rustLines.push(`        .header("${escapeDoubleQuotedCode(h.name)}", "${escapeDoubleQuotedCode(h.value)}")`);
  }
  if (body) {
    rustLines.push(`        .body("${escapeDoubleQuotedCode(body)}")`);
  }
  rustLines.push('        .send()');
  rustLines.push('        .await?;');
  rustLines.push('    println!("{} {}", res.status(), res.text().await?);');
  rustLines.push('    Ok(())');
  rustLines.push('}');
  const rustReqwest = rustLines.join('\n');

  // 5. Normalized cURL
  const curlLines = [`curl -X ${method} ${escapeSingleQuotedShell(finalUrl)}`];
  for (const h of headers) {
    curlLines.push(`  -H ${escapeSingleQuotedShell(`${h.name}: ${h.value}`)}`);
  }
  if (body) {
    curlLines.push(`  --data-raw ${escapeSingleQuotedShell(body)}`);
  }
  const normalizedCurl = curlLines.join(' \\\n');

  return {
    ok: true,
    error: '',
    parsed: {
      method,
      url: finalUrl,
      headers,
      body,
      isJson,
      jsonBody,
      redacted: redactSecrets,
      redactedCount: redactedItems.length,
      redactedItems,
      sensitiveFindings,
    },
    typescriptFetch,
    pythonHttpx,
    goNetHttp,
    rustReqwest,
    normalizedCurl,
  };
}

// ============================================================================
// 18. Static ECMAScript Regex Explainer & ReDoS Catastrophic Backtracking Auditor
// ============================================================================

const REGEX_FLAG_MEANINGS = {
  g: 'Global — find all matches rather than stopping after the first match',
  i: 'Ignore case — case-insensitive matching',
  m: 'Multiline — ^ and $ match start/end of every line',
  s: 'DotAll — . also matches newline characters (\\n, \\r)',
  u: 'Unicode — full Unicode code point escapes and strict syntax',
  v: 'UnicodeSets — extended character class set operations (ES2024)',
  y: 'Sticky — match only from exact lastIndex position',
  d: 'Indices — expose start/end match indices via match.indices',
};

const ESCAPE_DESCRIPTIONS = {
  d: 'Any ASCII digit [0-9]',
  D: 'Any non-digit character',
  w: 'Any word character [A-Za-z0-9_]',
  W: 'Any non-word character',
  s: 'Any whitespace character (space, tab, newline)',
  S: 'Any non-whitespace character',
  b: 'Word boundary assertion',
  B: 'Non-word boundary assertion',
  n: 'Line feed (newline)',
  r: 'Carriage return',
  t: 'Horizontal tab',
  f: 'Form feed',
  v: 'Vertical tab',
  0: 'Null character',
};

function readRegexQuantifier(pattern, pos) {
  if (pos >= pattern.length) return null;
  const ch = pattern[pos];
  if (ch === '*' || ch === '+' || ch === '?') {
    const lazy = pattern[pos + 1] === '?';
    const raw = ch + (lazy ? '?' : '');
    const unbounded = ch === '*' || ch === '+';
    const desc =
      ch === '*'
        ? `0 or more times (${lazy ? 'lazy' : 'greedy'})`
        : ch === '+'
          ? `1 or more times (${lazy ? 'lazy' : 'greedy'})`
          : `0 or 1 time — optional (${lazy ? 'lazy' : 'greedy'})`;
    return { raw, len: raw.length, unbounded, maxMultiple: ch !== '?', lazy, desc };
  }
  if (ch === '{') {
    const m = pattern.slice(pos).match(/^\{(\d+)(?:,(\d*))?\}(\??)/);
    if (m) {
      const min = parseInt(m[1], 10);
      const hasComma = m[0].includes(',');
      const max = hasComma ? (m[2] === '' ? Infinity : parseInt(m[2], 10)) : min;
      const lazy = m[3] === '?';
      const unbounded = max === Infinity;
      const desc = !hasComma
        ? `Exactly ${min} time(s)`
        : max === Infinity
          ? `${min} or more times (${lazy ? 'lazy' : 'greedy'})`
          : `Between ${min} and ${max} times (${lazy ? 'lazy' : 'greedy'})`;
      return { raw: m[0], len: m[0].length, unbounded, maxMultiple: max > 1, min, max, lazy, desc };
    }
  }
  return null;
}

function classifyCharClassSignature(raw) {
  if (raw === '.') return 'ANY';
  if (raw === '\\d' || raw === '[0-9]') return 'DIGIT';
  if (raw === '\\w') return 'WORD';
  if (raw === '\\s') return 'SPACE';
  if (raw.startsWith('[') && raw.endsWith(']')) {
    if (raw.startsWith('[^')) return 'NEGCLASS';
    return `CLASS:${raw}`;
  }
  return `LIT:${raw}`;
}

function signaturesOverlap(sigA, sigB) {
  if (!sigA || !sigB) return false;
  if (sigA === sigB) return true;
  if (sigA === 'ANY' || sigB === 'ANY') return true;
  if ((sigA === 'WORD' && sigB === 'DIGIT') || (sigA === 'DIGIT' && sigB === 'WORD')) return true;
  if (sigA === 'NEGCLASS' || sigB === 'NEGCLASS') return true;
  const extractClassChars = (sig) => {
    if (sig === 'DIGIT') return new Set('0123456789'.split(''));
    if (sig === 'WORD') return new Set('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_'.split(''));
    if (sig === 'SPACE') return new Set([' ', '\t', '\n', '\r']);
    if (sig.startsWith('LIT:')) {
      const lit = sig.slice(4);
      return lit.length === 1 ? new Set([lit]) : null;
    }
    if (sig.startsWith('CLASS:')) {
      const inner = sig.slice(7, -1);
      const out = new Set();
      for (let i = 0; i < inner.length; i += 1) {
        if (inner[i] === '\\' && i + 1 < inner.length) {
          const next = inner[i + 1];
          if (next === 'd') '0123456789'.split('').forEach((c) => out.add(c));
          else if (next === 'w') 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_'.split('').forEach((c) => out.add(c));
          else if (next === 's') [' ', '\t', '\n', '\r'].forEach((c) => out.add(c));
          else out.add(next);
          i += 1;
        } else if (i + 2 < inner.length && inner[i + 1] === '-') {
          const from = inner.charCodeAt(i);
          const to = inner.charCodeAt(i + 2);
          if (to >= from && to - from <= 128) {
            for (let c = from; c <= to; c += 1) out.add(String.fromCharCode(c));
          }
          i += 2;
        } else {
          out.add(inner[i]);
        }
      }
      return out;
    }
    return null;
  };
  const setA = extractClassChars(sigA);
  const setB = extractClassChars(sigB);
  if (setA && setB) {
    for (const ch of setA) {
      if (setB.has(ch)) return true;
    }
    return false;
  }
  return false;
}

function splitTopLevelAlternations(expr) {
  const parts = [];
  let cur = '';
  let depth = 0;
  let inClass = false;
  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    if (ch === '\\' && i + 1 < expr.length) {
      cur += ch + expr[i + 1];
      i += 1;
      continue;
    }
    if (inClass) {
      cur += ch;
      if (ch === ']') inClass = false;
      continue;
    }
    if (ch === '[') {
      inClass = true;
      cur += ch;
    } else if (ch === '(') {
      depth += 1;
      cur += ch;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
      cur += ch;
    } else if (ch === '|' && depth === 0) {
      parts.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  parts.push(cur);
  return parts;
}

function leadingSignatureOfBranch(branch) {
  const s = branch.replace(/^(?:\^|\$|\\b|\\B)+/, '');
  if (!s) return null;
  if (s[0] === '\\' && s.length > 1) return classifyCharClassSignature(s.slice(0, 2));
  if (s[0] === '[') {
    let i = 1;
    while (i < s.length) {
      if (s[i] === '\\') i += 2;
      else if (s[i] === ']') return classifyCharClassSignature(s.slice(0, i + 1));
      else i += 1;
    }
  }
  if (s[0] === '.') return 'ANY';
  if (s[0] === '(') return null;
  return classifyCharClassSignature(s[0]);
}

/**
 * 18. Explains ECMAScript regex tokens/groups/flags and audits static ReDoS
 * catastrophic backtracking risks (SAFE / WARN / CRITICAL) with rewrite advice.
 */
export function explainRegexAndAuditRedos(patternInput, flagsInput = '') {
  let pattern = String(patternInput ?? '');
  let flags = String(flagsInput ?? '').trim();

  if (!flags) {
    const litMatch = pattern.match(/^\/((?:\\\/|[^/])+)\/([dgimsuvy]*)$/);
    if (litMatch) {
      pattern = litMatch[1];
      flags = litMatch[2];
    }
  }

  if (!pattern) {
    return {
      ok: false,
      error: 'Enter a regular expression pattern to explain and audit.',
      pattern: '',
      flags,
      riskLevel: 'SAFE',
      riskScore: 0,
      tokens: [],
      groups: [],
      flagsExplained: [],
      findings: [],
      safeRewriteSuggestions: [],
      explanationMarkdown: '',
    };
  }

  try {
    // Validate ECMAScript regex compilation safely (does not execute against any string)
    // eslint-disable-next-line no-new
    new RegExp(pattern, flags);
  } catch (err) {
    return {
      ok: false,
      error: `Invalid RegExp syntax: ${err.message}`,
      pattern,
      flags,
      riskLevel: 'SAFE',
      riskScore: 0,
      tokens: [],
      groups: [],
      flagsExplained: [],
      findings: [],
      safeRewriteSuggestions: [],
      explanationMarkdown: '',
    };
  }

  const tokens = [];
  const groups = [];
  const groupStack = [];
  const findings = [];
  const completedGroups = [];
  const linearAtoms = [];
  let captureIndex = 0;

  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    const depth = groupStack.length;

    if (ch === '\\' && i + 1 < pattern.length) {
      const next = pattern[i + 1];
      let raw = `\\${next}`;
      let type = 'escape';
      let desc = ESCAPE_DESCRIPTIONS[next] || `Escaped literal "${next}"`;
      let step = 2;

      if (next === 'u' && pattern[i + 2] === '{') {
        const end = pattern.indexOf('}', i + 3);
        if (end !== -1) {
          raw = pattern.slice(i, end + 1);
          desc = `Unicode code point escape ${raw}`;
          step = raw.length;
        }
      } else if ((next === 'p' || next === 'P') && pattern[i + 2] === '{') {
        const end = pattern.indexOf('}', i + 3);
        if (end !== -1) {
          raw = pattern.slice(i, end + 1);
          desc = `${next === 'P' ? 'Negated ' : ''}Unicode property ${raw}`;
          step = raw.length;
        }
      } else if (/[1-9]/.test(next)) {
        type = 'backreference';
        desc = `Backreference to capturing group #${next}`;
      } else if (next === 'k' && pattern[i + 2] === '<') {
        const end = pattern.indexOf('>', i + 3);
        if (end !== -1) {
          raw = pattern.slice(i, end + 1);
          type = 'backreference';
          desc = `Named backreference ${raw}`;
          step = raw.length;
        }
      }

      i += step;
      const quant = readRegexQuantifier(pattern, i);
      if (quant) {
        i += quant.len;
        if (quant.unbounded) {
          for (const g of groupStack) g.hasInnerUnbounded = true;
        }
      }
      tokens.push({
        raw: quant ? `${raw}${quant.raw}` : raw,
        type: quant ? `${type}+quantifier` : type,
        description: quant ? `${desc} — repeated ${quant.desc}` : desc,
        depth,
      });
      if (depth === 0) {
        linearAtoms.push({ raw: quant ? `${raw}${quant.raw}` : raw, sig: classifyCharClassSignature(raw), quant, isBackref: type === 'backreference' });
      }
      if (type === 'backreference') {
        for (const g of groupStack) g.hasBackreference = true;
      }
      continue;
    }

    if (ch === '[') {
      let j = i + 1;
      if (pattern[j] === '^') j += 1;
      if (pattern[j] === ']') j += 1;
      while (j < pattern.length) {
        if (pattern[j] === '\\') j += 2;
        else if (pattern[j] === ']') {
          j += 1;
          break;
        } else {
          j += 1;
        }
      }
      const raw = pattern.slice(i, j);
      const negated = raw.startsWith('[^');
      const inner = raw.slice(negated ? 2 : 1, -1);
      const desc = negated ? `Negated character class: any char NOT in (${inner})` : `Character class: any single char in (${inner})`;
      i = j;
      const quant = readRegexQuantifier(pattern, i);
      if (quant) {
        i += quant.len;
        if (quant.unbounded) {
          for (const g of groupStack) g.hasInnerUnbounded = true;
        }
      }
      tokens.push({
        raw: quant ? `${raw}${quant.raw}` : raw,
        type: quant ? 'charClass+quantifier' : 'charClass',
        description: quant ? `${desc} — repeated ${quant.desc}` : desc,
        depth,
      });
      if (depth === 0) {
        linearAtoms.push({ raw: quant ? `${raw}${quant.raw}` : raw, sig: classifyCharClassSignature(raw), quant });
      }
      continue;
    }

    if (ch === '(') {
      let kind = 'capturing';
      let headerLen = 1;
      let name = '';
      let desc = '';

      if (pattern.startsWith('(?:', i)) {
        kind = 'non-capturing';
        headerLen = 3;
        desc = 'Start non-capturing group (?:...)';
      } else if (pattern.startsWith('(?=', i)) {
        kind = 'positive-lookahead';
        headerLen = 3;
        desc = 'Start positive lookahead (?=...)';
      } else if (pattern.startsWith('(?!', i)) {
        kind = 'negative-lookahead';
        headerLen = 3;
        desc = 'Start negative lookahead (?!...)';
      } else if (pattern.startsWith('(?<=', i)) {
        kind = 'positive-lookbehind';
        headerLen = 4;
        desc = 'Start positive lookbehind (?<=...)';
      } else if (pattern.startsWith('(?<!', i)) {
        kind = 'negative-lookbehind';
        headerLen = 4;
        desc = 'Start negative lookbehind (?<!...)';
      } else if (pattern.startsWith('(?<', i)) {
        const endName = pattern.indexOf('>', i + 3);
        if (endName !== -1) {
          kind = 'named-capturing';
          name = pattern.slice(i + 3, endName);
          headerLen = endName - i + 1;
          captureIndex += 1;
          desc = `Start named capturing group #${captureIndex} (?<${name}>...)`;
        }
      } else {
        captureIndex += 1;
        desc = `Start capturing group #${captureIndex}`;
      }

      const gInfo = {
        index: kind === 'capturing' || kind === 'named-capturing' ? captureIndex : null,
        name: name || null,
        kind,
        start: i,
        bodyStart: i + headerLen,
        hasInnerUnbounded: false,
        hasBackreference: false,
        depth,
      };
      groupStack.push(gInfo);
      tokens.push({
        raw: pattern.slice(i, i + headerLen),
        type: 'group-open',
        description: desc,
        depth,
      });
      i += headerLen;
      continue;
    }

    if (ch === ')') {
      const gInfo = groupStack.pop();
      const closePos = i;
      i += 1;
      const quant = readRegexQuantifier(pattern, i);
      if (quant) {
        i += quant.len;
        if (quant.unbounded) {
          for (const parent of groupStack) parent.hasInnerUnbounded = true;
        }
      }
      if (gInfo) {
        const rawGroup = pattern.slice(gInfo.start, closePos + 1) + (quant ? quant.raw : '');
        const innerBody = pattern.slice(gInfo.bodyStart, closePos);
        const completed = { ...gInfo, raw: rawGroup, innerBody, quant };
        completedGroups.push(completed);
        groups.push({
          index: gInfo.index,
          name: gInfo.name,
          kind: gInfo.kind,
          raw: rawGroup,
        });
      }
      tokens.push({
        raw: quant ? `)${quant.raw}` : ')',
        type: quant ? 'group-close+quantifier' : 'group-close',
        description: quant ? `End group — repeated ${quant.desc}` : 'End group',
        depth: Math.max(0, depth - 1),
      });
      if (groupStack.length === 0) {
        linearAtoms.push({ raw: ')', sig: null, quant });
      }
      continue;
    }

    if (ch === '^' || ch === '$') {
      tokens.push({
        raw: ch,
        type: 'anchor',
        description: ch === '^' ? 'Start of string (or line with /m flag)' : 'End of string (or line with /m flag)',
        depth,
      });
      i += 1;
      continue;
    }

    if (ch === '|') {
      tokens.push({ raw: '|', type: 'alternation', description: 'OR branch separator', depth });
      if (depth === 0) linearAtoms.push({ raw: '|', sig: null, quant: null, isBar: true });
      i += 1;
      continue;
    }

    if (ch === '.') {
      i += 1;
      const quant = readRegexQuantifier(pattern, i);
      if (quant) {
        i += quant.len;
        if (quant.unbounded) {
          for (const g of groupStack) g.hasInnerUnbounded = true;
        }
      }
      tokens.push({
        raw: quant ? `.${quant.raw}` : '.',
        type: quant ? 'wildcard+quantifier' : 'wildcard',
        description: quant
          ? `Wildcard: any character except newline — repeated ${quant.desc}`
          : 'Wildcard: any character except newline (or any char with /s)',
        depth,
      });
      if (depth === 0) {
        linearAtoms.push({ raw: quant ? `.${quant.raw}` : '.', sig: 'ANY', quant });
      }
      continue;
    }

    // Regular literal character
    i += 1;
    const quant = readRegexQuantifier(pattern, i);
    if (quant) {
      i += quant.len;
      if (quant.unbounded) {
        for (const g of groupStack) g.hasInnerUnbounded = true;
      }
    }
    tokens.push({
      raw: quant ? `${ch}${quant.raw}` : ch,
      type: quant ? 'literal+quantifier' : 'literal',
      description: quant ? `Literal "${ch}" — repeated ${quant.desc}` : `Literal "${ch}"`,
      depth,
    });
    if (depth === 0) {
      linearAtoms.push({ raw: quant ? `${ch}${quant.raw}` : ch, sig: classifyCharClassSignature(ch), quant });
    }
  }

  // ---- Static ReDoS Audits ----
  for (const g of completedGroups) {
    if (!g.quant || (!g.quant.unbounded && !g.quant.maxMultiple)) continue;

    // 1. Nested unbounded quantifiers (Star-height >= 2)
    if (g.hasInnerUnbounded && (g.quant.unbounded || g.quant.max >= 2)) {
      findings.push({
        id: 'NESTED_QUANTIFIER',
        severity: 'CRITICAL',
        title: 'Nested Unbounded Quantifier (Exponential Backtracking)',
        subpattern: g.raw,
        detail: `Group "${g.raw}" repeats an inner unbounded quantifier, creating O(2^n) catastrophic backtracking on non-matching input.`,
        rewriteAdvice: 'Flatten nested repetitions (e.g. rewrite ([a-z]+)+ as [a-z]+), cap repetition bounds like {1,64}, or separate sub-tokens with a mandatory non-overlapping delimiter.',
      });
    }

    // 2. Quantified overlapping alternation
    const branches = splitTopLevelAlternations(g.innerBody);
    if (branches.length >= 2) {
      let overlapPair = null;
      for (let a = 0; a < branches.length && !overlapPair; a += 1) {
        for (let b = a + 1; b < branches.length; b += 1) {
          const bA = branches[a];
          const bB = branches[b];
          const sigA = leadingSignatureOfBranch(bA);
          const sigB = leadingSignatureOfBranch(bB);
          if (bA === bB || (bA && bB && (bA.startsWith(bB) || bB.startsWith(bA))) || signaturesOverlap(sigA, sigB)) {
            overlapPair = [bA, bB];
            break;
          }
        }
      }
      if (overlapPair) {
        findings.push({
          id: 'OVERLAPPING_ALTERNATION',
          severity: 'CRITICAL',
          title: 'Overlapping Quantified Alternation (Exponential Backtracking)',
          subpattern: g.raw,
          detail: `Branches "${overlapPair[0]}" and "${overlapPair[1]}" inside quantified group "${g.raw}" can match the same leading characters, causing exponential backtracking.`,
          rewriteAdvice: 'Make alternation branches mutually exclusive or factor out the shared prefix (e.g. rewrite (a|ab)+ as (?:ab?)+ or a(?:b?a)*).',
        });
      }
    }

    // 3. Backreference inside quantified group
    if (g.hasBackreference && g.quant.unbounded) {
      findings.push({
        id: 'QUANTIFIED_BACKREFERENCE',
        severity: 'WARN',
        title: 'Backreference Inside Unbounded Loop',
        subpattern: g.raw,
        detail: `Group "${g.raw}" contains a backreference inside an unbounded quantifier, which prevents linear-time NFA/DFA compilation.`,
        rewriteAdvice: 'Avoid backreferences inside unbounded loops or validate matched delimiters in imperative code.',
      });
    }
  }

  // 4. Adjacent & separated polynomial unbounded quantifiers at top level
  let prevAtom = null;
  let unboundedWildcardCount = 0;
  for (const atom of linearAtoms) {
    if (atom.isBar) {
      prevAtom = null;
      continue;
    }
    if (atom.quant?.unbounded && atom.sig === 'ANY') {
      unboundedWildcardCount += 1;
    }
    if (prevAtom && prevAtom.quant?.unbounded && atom.quant?.unbounded && signaturesOverlap(prevAtom.sig, atom.sig)) {
      findings.push({
        id: 'ADJACENT_OVERLAPPING_QUANTIFIERS',
        severity: 'CRITICAL',
        title: 'Adjacent Overlapping Unbounded Quantifiers (Polynomial/Severe Backtracking)',
        subpattern: `${prevAtom.raw}${atom.raw}`,
        detail: `Adjacent tokens "${prevAtom.raw}" and "${atom.raw}" match overlapping character sets with unbounded quantifiers, causing O(n^2)+ backtracking on long mismatching strings.`,
        rewriteAdvice: 'Merge overlapping adjacent quantifiers (e.g. \\s+\\s+ -> \\s{2,}) or replace greedy .* with a negated character class like [^/]+.',
      });
    }
    prevAtom = atom;
  }

  if (unboundedWildcardCount >= 2 && !findings.some((f) => f.id === 'ADJACENT_OVERLAPPING_QUANTIFIERS')) {
    findings.push({
      id: 'MULTIPLE_UNBOUNDED_WILDCARDS',
      severity: 'WARN',
      title: 'Multiple Unbounded Wildcards (Polynomial Backtracking Risk)',
      subpattern: pattern,
      detail: `Pattern contains ${unboundedWildcardCount} unbounded dot wildcards (.* or .+), which can degrade to O(n^${unboundedWildcardCount}) on long untrusted lines.`,
      rewriteAdvice: 'Replace .* / .+ with narrow negated character classes (e.g. [^,\\n]+) and anchor with ^ / $ when matching full strings.',
    });
  }

  // Deduplicate findings by id + subpattern
  const seenFind = new Set();
  const dedupFindings = findings.filter((f) => {
    const k = `${f.id}:${f.subpattern}`;
    if (seenFind.has(k)) return false;
    seenFind.add(k);
    return true;
  });

  const hasCritical = dedupFindings.some((f) => f.severity === 'CRITICAL');
  const hasWarn = dedupFindings.some((f) => f.severity === 'WARN');
  const riskLevel = hasCritical ? 'CRITICAL' : hasWarn ? 'WARN' : 'SAFE';
  const riskScore = hasCritical ? Math.min(100, 75 + dedupFindings.length * 10) : hasWarn ? Math.min(65, 35 + dedupFindings.length * 10) : 0;

  const safeRewriteSuggestions = [...new Set(dedupFindings.map((f) => f.rewriteAdvice))];
  if (!safeRewriteSuggestions.length) {
    safeRewriteSuggestions.push('No static ReDoS anti-patterns detected. Keep explicit ^ / $ anchors and length caps when validating untrusted user input.');
  }

  const flagsExplained = [...new Set(flags.split(''))]
    .filter((f) => REGEX_FLAG_MEANINGS[f])
    .map((f) => ({ flag: f, meaning: REGEX_FLAG_MEANINGS[f] }));

  const mdLines = [
    `### Pattern: \`/${pattern}/${flags}\``,
    `- **ReDoS Risk Level**: **${riskLevel}** (score ${riskScore}/100)`,
    `- **Tokens**: ${tokens.length} | **Groups**: ${groups.length} | **Flags**: ${flags || 'none'}`,
    '',
  ];
  if (flagsExplained.length) {
    mdLines.push('#### Flags');
    for (const fe of flagsExplained) mdLines.push(`- \`${fe.flag}\`: ${fe.meaning}`);
    mdLines.push('');
  }
  mdLines.push('#### ReDoS Security Audit');
  if (dedupFindings.length) {
    for (const f of dedupFindings) {
      mdLines.push(`- **[${f.severity}] ${f.title}** (\`${f.subpattern}\`): ${f.detail}`);
      mdLines.push(`  - *Safe Rewrite*: ${f.rewriteAdvice}`);
    }
  } else {
    mdLines.push('- **[SAFE]** No nested quantifiers, overlapping quantified alternations, or adjacent overlapping loops detected.');
  }
  mdLines.push('', '#### Token Breakdown');
  for (const t of tokens) {
    const indent = '  '.repeat(t.depth);
    mdLines.push(`${indent}- \`${t.raw}\` (${t.type}): ${t.description}`);
  }

  return {
    ok: true,
    error: '',
    pattern,
    flags,
    riskLevel,
    riskScore,
    tokens,
    groups,
    flagsExplained,
    findings: dedupFindings,
    safeRewriteSuggestions,
    explanationMarkdown: mdLines.join('\n'),
  };
}

// ============================================================================
// 19. Prompt Template Variable Engine & CJK-Aware Multi-Model Token Counter
// ============================================================================

function parsePromptPlaceholder(innerRaw) {
  const inner = String(innerRaw ?? '').trim();
  if (!inner) return null;

  let multiline = false;
  let working = inner;
  let name = '';
  let defaultValue = '';
  let options = [];

  const eqIdx = working.indexOf('=');
  const pipeIdx = working.indexOf('|');

  if (eqIdx !== -1 && (pipeIdx === -1 || eqIdx < pipeIdx)) {
    name = working.slice(0, eqIdx).trim();
    const rhs = working.slice(eqIdx + 1);
    if (rhs.includes('|')) {
      const parts = rhs.split('|').map((p) => p.trim()).filter(Boolean);
      defaultValue = parts[0] ?? '';
      options = [...new Set(parts)];
    } else {
      defaultValue = rhs.trim();
    }
  } else if (pipeIdx !== -1) {
    const parts = working.split('|').map((p) => p.trim());
    name = parts[0] ?? '';
    const optList = parts.slice(1).filter(Boolean);
    defaultValue = optList[0] ?? '';
    options = [...new Set(optList)];
  } else {
    name = working;
  }

  if (name.endsWith(':multiline')) {
    multiline = true;
    name = name.slice(0, -':multiline'.length).trim();
  }

  if (!name) return null;
  return { name, defaultValue, options, multiline };
}

function estimateTokensCjkAware(text) {
  const s = String(text ?? '');
  if (!s) {
    return {
      stats: { chars: 0, bytes: 0, words: 0, lines: 0, cjkChars: 0, latinChars: 0, codePunctChars: 0, approxKb: 0 },
      tokens: { gpt: 0, claude: 0, gemini: 0 },
      contextUsage: { pct32k: 0, pct128k: 0, pct200k: 0, pct1m: 0 },
    };
  }

  let cjkChars = 0;
  let latinChars = 0;
  let codePunctChars = 0;
  let whitespaceChars = 0;
  let otherChars = 0;

  for (const ch of s) {
    const cp = ch.codePointAt(0);
    if (
      (cp >= 0x4e00 && cp <= 0x9fff) || // CJK Unified Ideographs
      (cp >= 0x3400 && cp <= 0x4dbf) || // CJK Extension A
      (cp >= 0x3000 && cp <= 0x30ff) || // CJK Punctuation, Hiragana, Katakana
      (cp >= 0xac00 && cp <= 0xd7af) || // Hangul Syllables
      (cp >= 0xff00 && cp <= 0xffef)    // Fullwidth CJK forms
    ) {
      cjkChars += 1;
    } else if (/\s/.test(ch)) {
      whitespaceChars += 1;
    } else if (/[A-Za-z0-9]/.test(ch)) {
      latinChars += 1;
    } else if (/[{}[\]()<>:;,.=+\-*/\\|&!@#$%^~`"'?]/.test(ch)) {
      codePunctChars += 1;
    } else {
      otherChars += 1;
    }
  }

  const latinWords = (s.match(/[A-Za-z0-9_]+/g) || []).length;
  const words = latinWords + cjkChars;
  const lines = s.split(/\r?\n/).length;
  const bytes = new TextEncoder().encode(s).length;

  // Calibrated CJK + code-punctuation weighted token estimates
  const gpt = Math.max(1, Math.round(latinChars / 4.0 + cjkChars * 1.15 + codePunctChars * 0.65 + whitespaceChars * 0.25 + otherChars * 0.85));
  const claude = Math.max(1, Math.round(latinChars / 3.7 + cjkChars * 1.45 + codePunctChars * 0.72 + whitespaceChars * 0.25 + otherChars * 0.95));
  const gemini = Math.max(1, Math.round(latinChars / 3.9 + cjkChars * 1.25 + codePunctChars * 0.68 + whitespaceChars * 0.25 + otherChars * 0.9));

  const pct = (n, cap) => Number(((n / cap) * 100).toFixed(2));
  return {
    stats: {
      chars: s.length,
      bytes,
      words,
      lines,
      cjkChars,
      latinChars,
      codePunctChars,
      approxKb: Number((bytes / 1024).toFixed(2)),
    },
    tokens: { gpt, claude, gemini },
    contextUsage: {
      pct32k: pct(gpt, 32768),
      pct128k: pct(gpt, 128000),
      pct200k: pct(claude, 200000),
      pct1m: pct(gemini, 1000000),
    },
  };
}

/**
 * 19. Extracts {{var=default|opt1|opt2}} variables, renders filled prompt with JSON overrides,
 * and computes CJK-aware GPT / Claude / Gemini token counts & context window stats.
 */
export function renderPromptTemplateAndCountTokens(template, varsJson = '{}') {
  const rawTemplate = String(template ?? '');
  const varMap = new Map();
  const placeholderRe = /\{\{([^{}]+)\}\}/g;

  for (const m of rawTemplate.matchAll(placeholderRe)) {
    const parsed = parsePromptPlaceholder(m[1]);
    if (!parsed) continue;
    const existing = varMap.get(parsed.name);
    if (!existing) {
      varMap.set(parsed.name, { ...parsed, occurrences: 1 });
    } else {
      existing.occurrences += 1;
      if (!existing.defaultValue && parsed.defaultValue) existing.defaultValue = parsed.defaultValue;
      if (!existing.options.length && parsed.options.length) existing.options = parsed.options;
      if (parsed.multiline) existing.multiline = true;
    }
  }

  const variables = [...varMap.values()];
  const defaultObj = {};
  for (const v of variables) {
    defaultObj[v.name] = v.defaultValue;
  }
  const defaultVarsJson = JSON.stringify(defaultObj, null, 2);

  let overrides = {};
  if (varsJson && typeof varsJson === 'object' && !Array.isArray(varsJson)) {
    overrides = varsJson;
  } else if (typeof varsJson === 'string' && varsJson.trim()) {
    try {
      const parsedJson = JSON.parse(varsJson);
      if (parsedJson && typeof parsedJson === 'object' && !Array.isArray(parsedJson)) {
        overrides = parsedJson;
      } else {
        return {
          ok: false,
          error: 'Variables JSON must be an object mapping variable names to values (e.g. {"role":"Engineer"}).',
          variables,
          defaultVarsJson,
          missingVariables: [],
          renderedPrompt: '',
          ...estimateTokensCjkAware(''),
        };
      }
    } catch (err) {
      return {
        ok: false,
        error: `Invalid variables JSON: ${err.message}`,
        variables,
        defaultVarsJson,
        missingVariables: [],
        renderedPrompt: '',
        ...estimateTokensCjkAware(''),
      };
    }
  }

  const missingSet = new Set();
  const renderedPrompt = rawTemplate.replace(placeholderRe, (fullMatch, inner) => {
    const parsed = parsePromptPlaceholder(inner);
    if (!parsed) return fullMatch;
    const meta = varMap.get(parsed.name);
    if (Object.prototype.hasOwnProperty.call(overrides, parsed.name) && overrides[parsed.name] !== undefined && overrides[parsed.name] !== null) {
      return String(overrides[parsed.name]);
    }
    const fallback = parsed.defaultValue || meta?.defaultValue || '';
    if (fallback !== '') return fallback;
    missingSet.add(parsed.name);
    return `{{${parsed.name}}}`;
  });

  const metrics = estimateTokensCjkAware(renderedPrompt);
  return {
    ok: true,
    error: '',
    variables,
    defaultVarsJson,
    missingVariables: [...missingSet],
    renderedPrompt,
    ...metrics,
  };
}

// ============================================================================
// 20. Offline Primary-Key CSV / TSV Dataset Diff Engine
// ============================================================================

/**
 * 20. Compares two CSV/TSV datasets by primary key and outputs added/removed rows,
 * modified cell-level deltas, schema drift, a GFM Markdown table & a JSON summary.
 */
export function diffCsvDatasets(baselineCsv, updatedCsv, keyColumn = '') {
  const emptyError = (error) => ({
    ok: false,
    error,
    summary: null,
    schema: null,
    duplicateKeys: { baseline: [], updated: [] },
    addedRows: [],
    removedRows: [],
    modifiedRows: [],
    cellChanges: [],
    markdownTable: '',
    jsonSummary: '{}',
  });

  const baseMatrix = parseDelimitedRows(String(baselineCsv ?? '').replace(/^\uFEFF/, ''));
  const updMatrix = parseDelimitedRows(String(updatedCsv ?? '').replace(/^\uFEFF/, ''));

  if (!baseMatrix.length || !updMatrix.length) {
    return emptyError('Provide both a Baseline CSV/TSV and an Updated CSV/TSV with header rows.');
  }

  const baselineHeaders = baseMatrix[0].map((h, idx) => h || `col_${idx + 1}`);
  const updatedHeaders = updMatrix[0].map((h, idx) => h || `col_${idx + 1}`);

  const resolveKey = (headers, wanted) => {
    const exact = headers.indexOf(wanted);
    if (exact !== -1) return exact;
    const lower = wanted.toLowerCase();
    return headers.findIndex((h) => h.toLowerCase() === lower);
  };

  let chosenKey = String(keyColumn ?? '').trim();
  if (!chosenKey) {
    const sharedFirst = baselineHeaders.find((h) => resolveKey(updatedHeaders, h) !== -1);
    chosenKey = sharedFirst || baselineHeaders[0];
  }

  const baseKeyIdx = resolveKey(baselineHeaders, chosenKey);
  const updKeyIdx = resolveKey(updatedHeaders, chosenKey);
  if (baseKeyIdx === -1) {
    return emptyError(`Key column "${chosenKey}" was not found in Baseline headers (${baselineHeaders.join(', ')}).`);
  }
  if (updKeyIdx === -1) {
    return emptyError(`Key column "${chosenKey}" was not found in Updated headers (${updatedHeaders.join(', ')}).`);
  }

  const canonicalKeyName = baselineHeaders[baseKeyIdx];
  const addedColumns = updatedHeaders.filter((h) => !baselineHeaders.includes(h));
  const removedColumns = baselineHeaders.filter((h) => !updatedHeaders.includes(h));
  const commonColumns = baselineHeaders.filter((h) => updatedHeaders.includes(h));
  const allColumns = [...baselineHeaders, ...addedColumns];

  const buildRowMap = (matrix, headers, keyIdx) => {
    const map = new Map();
    const dups = [];
    for (let r = 1; r < matrix.length; r += 1) {
      const cells = matrix[r];
      const rec = {};
      for (let c = 0; c < headers.length; c += 1) {
        rec[headers[c]] = cells[c] ?? '';
      }
      const keyVal = String(cells[keyIdx] ?? '').trim();
      if (map.has(keyVal)) dups.push(keyVal);
      map.set(keyVal, rec);
    }
    return { map, dups: [...new Set(dups)] };
  };

  const baseBuilt = buildRowMap(baseMatrix, baselineHeaders, baseKeyIdx);
  const updBuilt = buildRowMap(updMatrix, updatedHeaders, updKeyIdx);

  const addedRows = [];
  const removedRows = [];
  const modifiedRows = [];
  const cellChanges = [];
  let unchangedRowCount = 0;

  for (const [key, baseRow] of baseBuilt.map.entries()) {
    if (!updBuilt.map.has(key)) {
      removedRows.push({ key, row: baseRow });
    } else {
      const updRow = updBuilt.map.get(key);
      const changes = [];
      for (const col of allColumns) {
        const before = Object.prototype.hasOwnProperty.call(baseRow, col) ? baseRow[col] : '';
        const after = Object.prototype.hasOwnProperty.call(updRow, col) ? updRow[col] : '';
        if (before !== after) {
          changes.push({ column: col, before, after });
          cellChanges.push({ key, column: col, before, after });
        }
      }
      if (changes.length) {
        modifiedRows.push({ key, changes });
      } else {
        unchangedRowCount += 1;
      }
    }
  }

  for (const [key, updRow] of updBuilt.map.entries()) {
    if (!baseBuilt.map.has(key)) {
      addedRows.push({ key, row: updRow });
    }
  }

  const schema = {
    baselineHeaders,
    updatedHeaders,
    addedColumns,
    removedColumns,
    commonColumns,
  };

  const summary = {
    keyColumn: canonicalKeyName,
    baselineRowCount: baseBuilt.map.size,
    updatedRowCount: updBuilt.map.size,
    addedRowCount: addedRows.length,
    removedRowCount: removedRows.length,
    modifiedRowCount: modifiedRows.length,
    unchangedRowCount,
    totalCellChanges: cellChanges.length,
    addedColumns,
    removedColumns,
  };

  const mdLines = [
    `### CSV Diff Report (Key: \`${canonicalKeyName}\`)`,
    `- **Rows**: ${summary.baselineRowCount} baseline -> ${summary.updatedRowCount} updated | **Added**: +${summary.addedRowCount} | **Removed**: -${summary.removedRowCount} | **Modified**: ${summary.modifiedRowCount} (${summary.totalCellChanges} cell delta(s)) | **Unchanged**: ${summary.unchangedRowCount}`,
  ];
  if (addedColumns.length || removedColumns.length) {
    mdLines.push(
      `- **Schema Drift**: Added columns: ${addedColumns.length ? addedColumns.join(', ') : 'none'} | Removed columns: ${removedColumns.length ? removedColumns.join(', ') : 'none'}`
    );
  }
  mdLines.push('');

  const deltaRows = [];
  for (const ar of addedRows) {
    const preview = Object.entries(ar.row)
      .filter(([k]) => k !== canonicalKeyName)
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
    deltaRows.push(`| ADDED | ${escapeMdCell(ar.key)} | (entire row) | — | ${escapeMdCell(preview)} |`);
  }
  for (const rr of removedRows) {
    const preview = Object.entries(rr.row)
      .filter(([k]) => k !== canonicalKeyName)
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
    deltaRows.push(`| REMOVED | ${escapeMdCell(rr.key)} | (entire row) | ${escapeMdCell(preview)} | — |`);
  }
  for (const cc of cellChanges) {
    deltaRows.push(
      `| MODIFIED | ${escapeMdCell(cc.key)} | ${escapeMdCell(cc.column)} | ${escapeMdCell(cc.before)} | ${escapeMdCell(cc.after)} |`
    );
  }

  if (deltaRows.length) {
    mdLines.push('| Status | Key | Column | Before | After |');
    mdLines.push('| --- | --- | --- | --- | --- |');
    mdLines.push(...deltaRows);
  } else {
    mdLines.push('_No differences detected between baseline and updated datasets._');
  }

  const jsonPayload = {
    summary,
    schema,
    duplicateKeys: { baseline: baseBuilt.dups, updated: updBuilt.dups },
    addedRows,
    removedRows,
    modifiedRows,
  };

  return {
    ok: true,
    error: '',
    summary,
    schema,
    duplicateKeys: { baseline: baseBuilt.dups, updated: updBuilt.dups },
    addedRows,
    removedRows,
    modifiedRows,
    cellChanges,
    markdownTable: mdLines.join('\n'),
    jsonSummary: JSON.stringify(jsonPayload, null, 2),
  };
}

// ============================================================================
// 21. Offline JWT Decoder & Content-Security-Policy (CSP) Security Auditor
// ============================================================================

const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const BASE64_LOOKUP = (() => {
  const map = new Int16Array(256).fill(-1);
  for (let i = 0; i < BASE64_CHARS.length; i += 1) {
    map[BASE64_CHARS.charCodeAt(i)] = i;
  }
  return map;
})();

function decodeBase64UrlToBytes(segment) {
  const cleaned = String(segment ?? '').trim().replace(/-/g, '+').replace(/_/g, '/');
  if (!cleaned || /[^A-Za-z0-9+/=]/.test(cleaned)) {
    throw new Error('Invalid Base64URL characters.');
  }
  const padLen = cleaned.length % 4 === 0 ? 0 : 4 - (cleaned.length % 4);
  if (padLen === 3) throw new Error('Invalid Base64URL length.');
  const padded = cleaned + '='.repeat(padLen);
  const out = [];
  for (let i = 0; i < padded.length; i += 4) {
    const a = BASE64_LOOKUP[padded.charCodeAt(i)];
    const b = BASE64_LOOKUP[padded.charCodeAt(i + 1)];
    const cChar = padded.charCodeAt(i + 2);
    const dChar = padded.charCodeAt(i + 3);
    const c = cChar === 61 ? 0 : BASE64_LOOKUP[cChar];
    const d = dChar === 61 ? 0 : BASE64_LOOKUP[dChar];
    if (a < 0 || b < 0 || c < 0 || d < 0) throw new Error('Malformed Base64URL block.');
    const triple = (a << 18) | (b << 12) | (c << 6) | d;
    out.push((triple >> 16) & 0xff);
    if (cChar !== 61) out.push((triple >> 8) & 0xff);
    if (dChar !== 61) out.push(triple & 0xff);
  }
  return new Uint8Array(out);
}

function decodeBase64UrlToUtf8(segment) {
  const bytes = decodeBase64UrlToBytes(segment);
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function scoreToLetterGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

function formatUnixSecIso(val) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return '';
  return new Date(val * 1000).toISOString();
}

/**
 * 21 (Tool #23). Decodes Base64URL JWT header/payload/claims (exp/iat/alg:none audit)
 * OR evaluates Content-Security-Policy headers (0-100 score + directive fixes).
 */
export function auditJwtAndCspOffline(jwtOrCsp, mode = 'auto') {
  const raw = String(jwtOrCsp ?? '').trim();
  if (!raw) {
    return {
      ok: false,
      mode: mode === 'jwt' || mode === 'csp' ? mode : 'auto',
      error: 'Paste a JWT token (header.payload.signature) or a Content-Security-Policy header.',
      score: 0,
      grade: 'F',
      header: null,
      payload: null,
      claims: null,
      signatureLength: 0,
      directives: {},
      findings: [],
      fixes: [],
      hardenedCsp: '',
      reportMarkdown: '',
    };
  }

  const strippedBearer = raw.replace(/^Bearer\s+/i, '').trim();
  const looksLikeJwt = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/.test(strippedBearer);
  const resolvedMode = mode === 'jwt' || mode === 'csp' ? mode : looksLikeJwt ? 'jwt' : 'csp';

  if (resolvedMode === 'jwt') {
    const parts = strippedBearer.split('.');
    if (parts.length !== 3 || !parts[0] || !parts[1]) {
      return {
        ok: false,
        mode: 'jwt',
        error: 'JWT must have 3 dot-separated Base64URL segments: header.payload.signature.',
        score: 0,
        grade: 'F',
        header: null,
        payload: null,
        claims: null,
        signatureLength: 0,
        directives: {},
        findings: [],
        fixes: [],
        hardenedCsp: '',
        reportMarkdown: '',
      };
    }

    let header;
    let payload;
    try {
      header = JSON.parse(decodeBase64UrlToUtf8(parts[0]));
      payload = JSON.parse(decodeBase64UrlToUtf8(parts[1]));
    } catch (err) {
      return {
        ok: false,
        mode: 'jwt',
        error: `Failed to decode JWT Base64URL JSON: ${err.message}`,
        score: 0,
        grade: 'F',
        header: null,
        payload: null,
        claims: null,
        signatureLength: 0,
        directives: {},
        findings: [],
        fixes: [],
        hardenedCsp: '',
        reportMarkdown: '',
      };
    }

    const sigBytes = parts[2] ? decodeBase64UrlToBytes(parts[2]) : new Uint8Array(0);
    const findings = [];
    let score = 100;
    const nowSec = Math.floor(Date.now() / 1000);
    const alg = String(header?.alg ?? '').trim();

    if (!alg || alg.toLowerCase() === 'none') {
      score -= 50;
      findings.push({
        severity: 'CRITICAL',
        code: 'ALG_NONE',
        title: 'Unsigned JWT (alg: none or missing)',
        detail: `Header specifies alg="${alg || '(missing)'}", which disables cryptographic signature verification.`,
        fix: 'Reject alg=none on the server and enforce an explicit allowlist such as EdDSA, ES256, or RS256.',
      });
    } else if (/^HS(256|384|512)$/i.test(alg)) {
      if (!header?.kid) {
        score -= 5;
        findings.push({
          severity: 'INFO',
          code: 'SYMMETRIC_NO_KID',
          title: `Symmetric ${alg} without kid header`,
          detail: 'HMAC-signed tokens share a symmetric secret across issuers/verifiers and lack a key rotation identifier (kid).',
          fix: 'Include a kid header for rotation or prefer asymmetric ES256 / EdDSA for distributed verifiers.',
        });
      }
    }

    if (sigBytes.length === 0 && alg.toLowerCase() !== 'none') {
      score -= 40;
      findings.push({
        severity: 'CRITICAL',
        code: 'EMPTY_SIGNATURE',
        title: 'Missing cryptographic signature segment',
        detail: 'The third JWT segment is empty even though an algorithm is declared in the header.',
        fix: 'Verify the token was signed with the expected private key / HMAC secret before trusting any claims.',
      });
    }

    const hasExp = typeof payload?.exp === 'number' && Number.isFinite(payload.exp);
    const hasIat = typeof payload?.iat === 'number' && Number.isFinite(payload.iat);
    const hasNbf = typeof payload?.nbf === 'number' && Number.isFinite(payload.nbf);
    const isExpired = hasExp ? nowSec >= payload.exp : false;
    const ttlSeconds = hasExp && hasIat ? payload.exp - payload.iat : null;

    if (!hasExp) {
      score -= 15;
      findings.push({
        severity: 'WARN',
        code: 'MISSING_EXP',
        title: 'Missing exp (expiration) claim',
        detail: 'Tokens without an exp claim remain valid indefinitely unless explicitly revoked.',
        fix: 'Add a short-lived exp claim (e.g. 15–60 minutes for access tokens).',
      });
    } else if (isExpired) {
      score -= 15;
      findings.push({
        severity: 'WARN',
        code: 'TOKEN_EXPIRED',
        title: 'JWT is expired',
        detail: `exp=${payload.exp} (${formatUnixSecIso(payload.exp)}) is in the past relative to current UTC time.`,
        fix: 'Refresh the token through your auth server before replaying requests.',
      });
    } else if (ttlSeconds !== null && ttlSeconds > 86400 * 30) {
      score -= 10;
      findings.push({
        severity: 'WARN',
        code: 'LONG_TTL',
        title: 'Excessively long token lifetime (> 30 days)',
        detail: `Token lifetime is ${Math.round(ttlSeconds / 86400)} days between iat and exp.`,
        fix: 'Shorten access-token TTL and pair with rotating refresh tokens.',
      });
    }

    if (hasIat && payload.iat > nowSec + 300) {
      score -= 10;
      findings.push({
        severity: 'WARN',
        code: 'FUTURE_IAT',
        title: 'Issued-at (iat) timestamp is in the future',
        detail: `iat=${payload.iat} (${formatUnixSecIso(payload.iat)}) exceeds current UTC clock by >5 minutes.`,
        fix: 'Check NTP clock skew on the issuing server.',
      });
    }

    if (hasNbf && payload.nbf > nowSec) {
      findings.push({
        severity: 'INFO',
        code: 'NOT_BEFORE_FUTURE',
        title: 'Token not yet valid (nbf in future)',
        detail: `nbf=${payload.nbf} (${formatUnixSecIso(payload.nbf)}).`,
        fix: 'Wait until nbf timestamp or verify issuer clock synchronization.',
      });
    }

    const sensitiveKeys = Object.keys(payload || {}).filter((k) =>
      /(pass(word|wd)?|secret|private[_-]?key|ssn|credit[_-]?card|cvv|api[_-]?key)/i.test(k)
    );
    if (sensitiveKeys.length) {
      score -= 15;
      findings.push({
        severity: 'WARN',
        code: 'SENSITIVE_PAYLOAD_CLAIMS',
        title: `Sensitive claim key(s) exposed in plaintext payload: ${sensitiveKeys.join(', ')}`,
        detail: 'JWT payloads are only Base64URL-encoded, NOT encrypted — anyone holding the token can decode them.',
        fix: 'Remove secrets/PII from JWT claims or switch to encrypted JWE.',
      });
    }

    score = Math.max(0, Math.min(100, score));
    const grade = scoreToLetterGrade(score);
    const claims = {
      alg: alg || '(missing)',
      typ: header?.typ ?? '',
      kid: header?.kid ?? '',
      iss: payload?.iss ?? '',
      sub: payload?.sub ?? '',
      aud: payload?.aud ?? '',
      iat: hasIat ? payload.iat : null,
      iatIso: hasIat ? formatUnixSecIso(payload.iat) : '',
      exp: hasExp ? payload.exp : null,
      expIso: hasExp ? formatUnixSecIso(payload.exp) : '',
      nbf: hasNbf ? payload.nbf : null,
      nbfIso: hasNbf ? formatUnixSecIso(payload.nbf) : '',
      isExpired,
      ttlSeconds,
    };

    const fixes = findings.map((f) => f.fix);
    const md = [
      `### Offline JWT Security Audit — Score: ${score}/100 (Grade ${grade})`,
      `- **Algorithm**: \`${claims.alg}\` | **Signature Bytes**: ${sigBytes.length} | **Expired**: ${hasExp ? (isExpired ? 'YES' : 'NO') : 'No exp claim'}`,
      claims.iatIso ? `- **Issued At (iat)**: \`${claims.iatIso}\`` : '',
      claims.expIso ? `- **Expires At (exp)**: \`${claims.expIso}\`` : '',
      '',
      '#### Findings',
      ...(findings.length
        ? findings.map((f) => `- **[${f.severity}] ${f.title}**: ${f.detail} _Fix_: ${f.fix}`)
        : ['- **[PASS]** No structural JWT vulnerabilities detected. Always verify cryptographic signatures server-side or via WebCrypto in CryptoLoom.']),
    ]
      .filter(Boolean)
      .join('\n');

    return {
      ok: true,
      mode: 'jwt',
      error: '',
      score,
      grade,
      header,
      payload,
      claims,
      signatureLength: sigBytes.length,
      directives: {},
      findings,
      fixes,
      hardenedCsp: '',
      reportMarkdown: md,
    };
  }

  // CSP Audit Mode
  const cleanedCsp = raw.replace(/^Content-Security-Policy(?:-Report-Only)?\s*:\s*/i, '').trim();
  const directives = {};
  for (const part of cleanedCsp.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const tokens = trimmed.split(/\s+/);
    const dirName = tokens[0].toLowerCase();
    if (!/^[a-z0-9-]+$/.test(dirName)) continue;
    if (!directives[dirName]) {
      directives[dirName] = tokens.slice(1);
    }
  }

  const dirNames = Object.keys(directives);
  if (!dirNames.length) {
    return {
      ok: false,
      mode: 'csp',
      error: 'No valid Content-Security-Policy directives found (e.g. default-src \'self\'; object-src \'none\').',
      score: 0,
      grade: 'F',
      header: null,
      payload: null,
      claims: null,
      signatureLength: 0,
      directives: {},
      findings: [],
      fixes: [],
      hardenedCsp: '',
      reportMarkdown: '',
    };
  }

  const findings = [];
  let score = 100;
  const effScript = directives['script-src'] || directives['default-src'] || [];
  const hasDefault = Boolean(directives['default-src']);

  if (!hasDefault) {
    score -= 20;
    findings.push({
      severity: 'HIGH',
      code: 'MISSING_DEFAULT_SRC',
      title: 'Missing default-src fallback directive',
      detail: 'Without default-src, unspecified fetch directives default to allowing any origin.',
      fix: "Add default-src 'self'; as a restrictive baseline.",
    });
  }

  if (effScript.includes("'unsafe-inline'")) {
    score -= 25;
    findings.push({
      severity: 'CRITICAL',
      code: 'SCRIPT_UNSAFE_INLINE',
      title: "script-src allows 'unsafe-inline'",
      detail: 'Allows injected inline <script> tags and event handlers, neutralizing primary XSS mitigation.',
      fix: "Remove 'unsafe-inline' from script-src and use cryptographic nonces ('nonce-...') or SHA-256 hashes.",
    });
  }

  if (effScript.includes("'unsafe-eval'")) {
    score -= 20;
    findings.push({
      severity: 'CRITICAL',
      code: 'SCRIPT_UNSAFE_EVAL',
      title: "script-src allows 'unsafe-eval'",
      detail: 'Permits eval(), new Function(), and string-based setTimeout execution from untrusted strings.',
      fix: "Remove 'unsafe-eval' from script-src and precompile templates/bundles.",
    });
  }

  const riskyScriptTokens = effScript.filter((tok) => tok === '*' || /^http:$/i.test(tok) || /^data:$/i.test(tok));
  if (riskyScriptTokens.length) {
    score -= 15;
    findings.push({
      severity: 'HIGH',
      code: 'SCRIPT_WILDCARD_OR_INSECURE',
      title: `Overly permissive script source(s): ${riskyScriptTokens.join(', ')}`,
      detail: 'Wildcard *, plaintext http:, or data: URIs in script-src allow arbitrary script injection.',
      fix: 'Replace wildcard/http:/data: script sources with explicit trusted HTTPS origins.',
    });
  }

  if (!directives['object-src'] || !directives['object-src'].includes("'none'")) {
    score -= 10;
    findings.push({
      severity: 'MEDIUM',
      code: 'MISSING_OBJECT_NONE',
      title: "Missing object-src 'none'",
      detail: 'Legacy plugin elements (<object>, <embed>) can bypass script restrictions when object-src is open.',
      fix: "Add object-src 'none'; to block plugin execution.",
    });
  }

  if (!directives['base-uri']) {
    score -= 10;
    findings.push({
      severity: 'MEDIUM',
      code: 'MISSING_BASE_URI',
      title: 'Missing base-uri restriction',
      detail: 'Attackers can inject <base href="https://evil.example/"> to hijack relative script URLs.',
      fix: "Add base-uri 'self'; (or base-uri 'none';).",
    });
  }

  if (!directives['frame-ancestors']) {
    score -= 10;
    findings.push({
      severity: 'MEDIUM',
      code: 'MISSING_FRAME_ANCESTORS',
      title: 'Missing frame-ancestors clickjacking defense',
      detail: 'Pages without frame-ancestors can be framed by malicious sites for clickjacking attacks.',
      fix: "Add frame-ancestors 'none'; (or 'self' if same-origin framing is required).",
    });
  }

  if (!Object.prototype.hasOwnProperty.call(directives, 'upgrade-insecure-requests')) {
    score -= 5;
    findings.push({
      severity: 'LOW',
      code: 'MISSING_UPGRADE_INSECURE',
      title: 'Missing upgrade-insecure-requests',
      detail: 'Mixed-content subresources will not automatically upgrade from HTTP to HTTPS.',
      fix: 'Append upgrade-insecure-requests; to enforce HTTPS subresources.',
    });
  }

  if ((directives['style-src'] || []).includes("'unsafe-inline'")) {
    score -= 5;
    findings.push({
      severity: 'LOW',
      code: 'STYLE_UNSAFE_INLINE',
      title: "style-src permits 'unsafe-inline'",
      detail: 'Inline styles can occasionally enable CSS injection data exfiltration on sensitive pages.',
      fix: 'Prefer external stylesheets or nonced style blocks where feasible.',
    });
  }

  score = Math.max(0, Math.min(100, score));
  const grade = scoreToLetterGrade(score);

  const hardenedMap = new Map();
  for (const [k, vals] of Object.entries(directives)) {
    const cleaned = k === 'script-src' || k === 'default-src'
      ? vals.filter((v) => v !== "'unsafe-inline'" && v !== "'unsafe-eval'" && v !== '*' && v !== 'http:' && v !== 'data:')
      : [...vals];
    hardenedMap.set(k, cleaned);
  }
  if (!hardenedMap.has('default-src') || hardenedMap.get('default-src').length === 0) {
    hardenedMap.set('default-src', ["'self'"]);
  }
  if (hardenedMap.has('script-src') && hardenedMap.get('script-src').length === 0) {
    hardenedMap.set('script-src', ["'self'"]);
  }
  hardenedMap.set('object-src', ["'none'"]);
  if (!hardenedMap.has('base-uri')) hardenedMap.set('base-uri', ["'self'"]);
  if (!hardenedMap.has('frame-ancestors')) hardenedMap.set('frame-ancestors', ["'none'"]);
  if (!hardenedMap.has('upgrade-insecure-requests')) hardenedMap.set('upgrade-insecure-requests', []);

  const hardenedCsp = [...hardenedMap.entries()]
    .map(([k, vals]) => (vals.length ? `${k} ${vals.join(' ')}` : k))
    .join('; ');

  const fixes = findings.map((f) => f.fix);
  const md = [
    `### Offline CSP Security Audit — Score: ${score}/100 (Grade ${grade})`,
    `- **Directives Parsed**: ${dirNames.length} (${dirNames.join(', ')})`,
    '',
    '#### Findings & Fixes',
    ...(findings.length
      ? findings.map((f) => `- **[${f.severity}] ${f.title}**: ${f.detail} _Fix_: ${f.fix}`)
      : ['- **[PASS]** Strong CSP policy with zero high-risk directives detected.']),
    '',
    '#### Recommended Hardened CSP',
    '```http',
    `Content-Security-Policy: ${hardenedCsp}`,
    '```',
  ].join('\n');

  return {
    ok: true,
    mode: 'csp',
    error: '',
    score,
    grade,
    header: null,
    payload: null,
    claims: null,
    signatureLength: 0,
    directives,
    findings,
    fixes,
    hardenedCsp,
    reportMarkdown: md,
  };
}

// ============================================================================
// 22. SQL DDL -> Mermaid erDiagram & Crisp Inline XML-Escaped SVG ERD
// ============================================================================

function stripSqlCommentsSafe(sql) {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  const s = String(sql ?? '');
  while (i < s.length) {
    const ch = s[i];
    const next = s[i + 1];
    if (!inSingle && !inDouble && ch === '-' && next === '-') {
      while (i < s.length && s[i] !== '\n') i += 1;
      continue;
    }
    if (!inSingle && !inDouble && ch === '/' && next === '*') {
      i += 2;
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i += 1;
      i += 2;
      out += ' ';
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      out += ch;
      i += 1;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      out += ch;
      i += 1;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

function unquoteSqlName(raw) {
  const s = String(raw ?? '').trim();
  const lastPart = s.split('.').pop() || s;
  return lastPart.replace(/^[`"\[]|[`"\]]$/g, '').trim();
}

function splitTopLevelSqlItems(body) {
  const items = [];
  let cur = '';
  let depth = 0;
  let inSingle = false;
  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    if (ch === "'") {
      inSingle = !inSingle;
      cur += ch;
      continue;
    }
    if (!inSingle) {
      if (ch === '(') depth += 1;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        if (cur.trim()) items.push(cur.trim());
        cur = '';
        continue;
      }
    }
    cur += ch;
  }
  if (cur.trim()) items.push(cur.trim());
  return items;
}

function sanitizeMermaidIdent(name) {
  return String(name ?? 'entity').replace(/[^A-Za-z0-9_]/g, '_') || 'entity';
}

function renderErdSvg(tables, relations) {
  const cardW = 260;
  const headerH = 34;
  const rowH = 24;
  const padX = 56;
  const padY = 48;
  const margin = 32;
  const colsPerRow = tables.length <= 2 ? Math.max(1, tables.length) : 3;

  const boxes = new Map();
  const rowHeights = [];
  tables.forEach((tbl, idx) => {
    const r = Math.floor(idx / colsPerRow);
    const h = headerH + Math.max(1, tbl.columns.length) * rowH + 10;
    rowHeights[r] = Math.max(rowHeights[r] || 0, h);
  });

  const rowY = [];
  let curY = margin;
  for (let r = 0; r < rowHeights.length; r += 1) {
    rowY[r] = curY;
    curY += rowHeights[r] + padY;
  }

  tables.forEach((tbl, idx) => {
    const c = idx % colsPerRow;
    const r = Math.floor(idx / colsPerRow);
    const x = margin + c * (cardW + padX);
    const y = rowY[r];
    const h = headerH + Math.max(1, tbl.columns.length) * rowH + 10;
    boxes.set(tbl.name.toLowerCase(), { table: tbl, x, y, w: cardW, h });
  });

  const totalW = margin * 2 + colsPerRow * cardW + Math.max(0, colsPerRow - 1) * padX;
  const totalH = Math.max(180, curY - padY + margin);

  const edgeSvg = [];
  relations.forEach((rel, idx) => {
    const fromBox = boxes.get(rel.fromTable.toLowerCase());
    const toBox = boxes.get(rel.toTable.toLowerCase());
    if (!fromBox || !toBox) return;

    const fromColIdx = Math.max(
      0,
      fromBox.table.columns.findIndex((c) => c.name.toLowerCase() === rel.fromColumn.toLowerCase())
    );
    const toColIdx = Math.max(
      0,
      toBox.table.columns.findIndex((c) => c.name.toLowerCase() === rel.toColumn.toLowerCase())
    );

    const y1 = fromBox.y + headerH + fromColIdx * rowH + 14;
    const y2 = toBox.y + headerH + toColIdx * rowH + 14;
    const goRight = toBox.x >= fromBox.x;
    const x1 = goRight ? fromBox.x + fromBox.w : fromBox.x;
    const x2 = goRight ? toBox.x : toBox.x + toBox.w;
    const ctrlOffset = Math.max(36, Math.abs(x2 - x1) * 0.45) + (idx % 3) * 8;
    const cx1 = goRight ? x1 + ctrlOffset : x1 - ctrlOffset;
    const cx2 = goRight ? x2 - ctrlOffset : x2 + ctrlOffset;
    const labelX = Math.round((x1 + x2) / 2);
    const labelY = Math.round((y1 + y2) / 2) - 6;

    edgeSvg.push(
      `  <path d="M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}" fill="none" stroke="#6366f1" stroke-width="2" marker-end="url(#erd-arrow)" />`,
      `  <circle cx="${x1}" cy="${y1}" r="3.5" fill="#4f46e5" />`,
      `  <text x="${labelX}" y="${labelY}" text-anchor="middle" font-size="10" font-family="ui-monospace,Consolas,monospace" fill="#475569">${escapeHtml(`${rel.fromColumn} -> ${rel.toColumn}`)}</text>`
    );
  });

  const cardSvg = [];
  for (const box of boxes.values()) {
    const { table, x, y, w, h } = box;
    cardSvg.push(
      `  <g class="erd-table">`,
      `    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />`,
      `    <path d="M ${x} ${y + 10} Q ${x} ${y} ${x + 10} ${y} L ${x + w - 10} ${y} Q ${x + w} ${y} ${x + w} ${y + 10} L ${x + w} ${y + headerH} L ${x} ${y + headerH} Z" fill="#4f46e5" />`,
      `    <text x="${x + 12}" y="${y + 22}" font-size="13" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#ffffff">${escapeHtml(table.name)}</text>`
    );
    table.columns.forEach((col, i) => {
      const cy = y + headerH + i * rowH + 17;
      const badge = col.isPk ? 'PK' : col.isFk ? 'FK' : col.isUnique ? 'UK' : '';
      const badgeColor = col.isPk ? '#d97706' : col.isFk ? '#4f46e5' : '#059669';
      if (i > 0) {
        cardSvg.push(`    <line x1="${x + 1}" y1="${y + headerH + i * rowH}" x2="${x + w - 1}" y2="${y + headerH + i * rowH}" stroke="#f1f5f9" stroke-width="1" />`);
      }
      if (badge) {
        cardSvg.push(`    <text x="${x + 10}" y="${cy}" font-size="10" font-weight="700" font-family="ui-monospace,Consolas,monospace" fill="${badgeColor}">${badge}</text>`);
      }
      const nameX = badge ? x + 32 : x + 12;
      const shortName = col.name.length > 18 ? col.name.slice(0, 17) + '…' : col.name;
      const shortType = col.type.length > 13 ? col.type.slice(0, 12) + '…' : col.type;
      cardSvg.push(
        `    <text x="${nameX}" y="${cy}" font-size="12" font-family="ui-monospace,Consolas,monospace" fill="#0f172a">${escapeHtml(shortName)}</text>`,
        `    <text x="${x + w - 10}" y="${cy}" text-anchor="end" font-size="11" font-family="ui-monospace,Consolas,monospace" fill="#64748b">${escapeHtml(shortType)}</text>`
      );
    });
    cardSvg.push(`  </g>`);
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="SQL Entity Relationship Diagram">`,
    `  <defs>`,
    `    <marker id="erd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">`,
    `      <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />`,
    `    </marker>`,
    `  </defs>`,
    `  <rect width="${totalW}" height="${totalH}" fill="#f8fafc" rx="12" />`,
    ...edgeSvg,
    ...cardSvg,
    `</svg>`,
  ].join('\n');
}

/**
 * 22 (Tool #24). Parses SQL CREATE TABLE + FOREIGN KEY/REFERENCES DDL into
 * Mermaid erDiagram code and a crisp XML-escaped inline SVG ERD.
 */
export function sqlDdlToErdMermaidAndSvg(sqlText) {
  const cleaned = stripSqlCommentsSafe(sqlText).trim();
  if (!cleaned) {
    return { ok: false, error: 'Paste SQL CREATE TABLE statements to generate an ERD.', tables: [], relations: [], stats: { tableCount: 0, columnCount: 0, relationCount: 0 }, mermaid: '', svg: '' };
  }

  const tables = [];
  const tableMap = new Map();
  const relations = [];

  const createRe = /CREATE\s+(?:TEMP(?:ORARY)?\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([`"\[\]A-Za-z0-9_.]+)\s*\(/gi;
  let m;
  while ((m = createRe.exec(cleaned)) !== null) {
    const tableName = unquoteSqlName(m[1]);
    const openPos = m.index + m[0].length - 1;
    let depth = 0;
    let inSingle = false;
    let closePos = -1;
    for (let i = openPos; i < cleaned.length; i += 1) {
      const ch = cleaned[i];
      if (ch === "'") inSingle = !inSingle;
      else if (!inSingle) {
        if (ch === '(') depth += 1;
        else if (ch === ')') {
          depth -= 1;
          if (depth === 0) {
            closePos = i;
            break;
          }
        }
      }
    }
    if (closePos === -1) continue;
    const body = cleaned.slice(openPos + 1, closePos);
    const items = splitTopLevelSqlItems(body);
    const cols = [];
    const pkCols = new Set();
    const ukCols = new Set();

    for (const item of items) {
      const trimmed = item.trim();
      if (!trimmed) continue;

      // Table-level PRIMARY KEY (...)
      const tblPk = trimmed.match(/^(?:CONSTRAINT\s+[`"\[\]A-Za-z0-9_]+\s+)?PRIMARY\s+KEY\s*\(([^)]+)\)/i);
      if (tblPk) {
        tblPk[1].split(',').forEach((c) => pkCols.add(unquoteSqlName(c).toLowerCase()));
        continue;
      }

      // Table-level FOREIGN KEY (...) REFERENCES target(col)
      const tblFk = trimmed.match(
        /^(?:CONSTRAINT\s+[`"\[\]A-Za-z0-9_]+\s+)?FOREIGN\s+KEY\s*\(([^)]+)\)\s*REFERENCES\s+([`"\[\]A-Za-z0-9_.]+)\s*(?:\(([^)]+)\))?/i
      );
      if (tblFk) {
        const fromCol = unquoteSqlName(tblFk[1].split(',')[0]);
        const toTable = unquoteSqlName(tblFk[2]);
        const toCol = tblFk[3] ? unquoteSqlName(tblFk[3].split(',')[0]) : 'id';
        relations.push({ fromTable: tableName, fromColumn: fromCol, toTable, toColumn: toCol, cardinality: '||--o{' });
        continue;
      }

      // Table-level UNIQUE (...)
      const tblUk = trimmed.match(/^(?:CONSTRAINT\s+[`"\[\]A-Za-z0-9_]+\s+)?UNIQUE\s*(?:KEY|INDEX)?\s*(?:[`"\[\]A-Za-z0-9_]+\s*)?\(([^)]+)\)/i);
      if (tblUk) {
        tblUk[1].split(',').forEach((c) => ukCols.add(unquoteSqlName(c).toLowerCase()));
        continue;
      }

      // Ignore standalone CHECK / INDEX / KEY constraints
      if (/^(?:CONSTRAINT|CHECK|INDEX|KEY|FULLTEXT|SPATIAL)\b/i.test(trimmed)) continue;

      // Column definition
      const colMatch = trimmed.match(/^([`"\[\]A-Za-z0-9_]+)\s+([A-Za-z][A-Za-z0-9_]*(?:\s*\([^)]*\))?(?:\s+(?:VARYING|PRECISION|WITHOUT\s+TIME\s+ZONE|WITH\s+TIME\s+ZONE|UNSIGNED))?)/i);
      if (!colMatch) continue;
      const colName = unquoteSqlName(colMatch[1]);
      const colType = colMatch[2].replace(/\s+/g, ' ').toUpperCase();
      const rest = trimmed.slice(colMatch[0].length);
      const isPk = /\bPRIMARY\s+KEY\b/i.test(rest);
      const isUnique = /\bUNIQUE\b/i.test(rest);
      const notNull = /\bNOT\s+NULL\b/i.test(rest) || isPk;

      const inlineRef = rest.match(/\bREFERENCES\s+([`"\[\]A-Za-z0-9_.]+)\s*(?:\(([^)]+)\))?/i);
      let isFk = false;
      if (inlineRef) {
        isFk = true;
        const toTable = unquoteSqlName(inlineRef[1]);
        const toCol = inlineRef[2] ? unquoteSqlName(inlineRef[2].split(',')[0]) : 'id';
        relations.push({ fromTable: tableName, fromColumn: colName, toTable, toColumn: toCol, cardinality: '||--o{' });
      }

      cols.push({ name: colName, type: colType, isPk, isFk, isUnique, notNull });
    }

    for (const c of cols) {
      if (pkCols.has(c.name.toLowerCase())) {
        c.isPk = true;
        c.notNull = true;
      }
      if (ukCols.has(c.name.toLowerCase())) c.isUnique = true;
    }

    const tblObj = { name: tableName, columns: cols };
    tables.push(tblObj);
    tableMap.set(tableName.toLowerCase(), tblObj);
  }

  // Parse ALTER TABLE ... ADD FOREIGN KEY ... REFERENCES ...
  const alterRe = /ALTER\s+TABLE\s+([`"\[\]A-Za-z0-9_.]+)\s+ADD\s+(?:CONSTRAINT\s+[`"\[\]A-Za-z0-9_]+\s+)?FOREIGN\s+KEY\s*\(([^)]+)\)\s*REFERENCES\s+([`"\[\]A-Za-z0-9_.]+)\s*(?:\(([^)]+)\))?/gi;
  let am;
  while ((am = alterRe.exec(cleaned)) !== null) {
    relations.push({
      fromTable: unquoteSqlName(am[1]),
      fromColumn: unquoteSqlName(am[2].split(',')[0]),
      toTable: unquoteSqlName(am[3]),
      toColumn: am[4] ? unquoteSqlName(am[4].split(',')[0]) : 'id',
      cardinality: '||--o{',
    });
  }

  if (!tables.length) {
    return {
      ok: false,
      error: 'No valid CREATE TABLE (...) statements found in SQL input.',
      tables: [],
      relations: [],
      stats: { tableCount: 0, columnCount: 0, relationCount: 0 },
      mermaid: '',
      svg: '',
    };
  }

  // Mark FK flags & deduplicate relations
  const dedupRel = [];
  const seenRel = new Set();
  for (const r of relations) {
    const key = `${r.fromTable.toLowerCase()}.${r.fromColumn.toLowerCase()}->${r.toTable.toLowerCase()}.${r.toColumn.toLowerCase()}`;
    if (seenRel.has(key)) continue;
    seenRel.add(key);
    dedupRel.push(r);
    const tbl = tableMap.get(r.fromTable.toLowerCase());
    if (tbl) {
      const col = tbl.columns.find((c) => c.name.toLowerCase() === r.fromColumn.toLowerCase());
      if (col) col.isFk = true;
    }
  }

  const mermaidLines = ['erDiagram'];
  for (const tbl of tables) {
    mermaidLines.push(`  ${sanitizeMermaidIdent(tbl.name)} {`);
    for (const col of tbl.columns) {
      const mType = col.type.replace(/\s+/g, '_').replace(/[^A-Za-z0-9_]/g, '');
      const keys = [];
      if (col.isPk) keys.push('PK');
      if (col.isFk) keys.push('FK');
      if (col.isUnique && !col.isPk) keys.push('UK');
      const keySuffix = keys.length ? ` ${keys.join(',')}` : '';
      mermaidLines.push(`    ${mType || 'TEXT'} ${sanitizeMermaidIdent(col.name)}${keySuffix}`);
    }
    mermaidLines.push('  }');
  }
  for (const r of dedupRel) {
    mermaidLines.push(
      `  ${sanitizeMermaidIdent(r.toTable)} ${r.cardinality} ${sanitizeMermaidIdent(r.fromTable)} : "${r.fromColumn} -> ${r.toColumn}"`
    );
  }

  const columnCount = tables.reduce((sum, t) => sum + t.columns.length, 0);
  const svg = renderErdSvg(tables, dedupRel);

  return {
    ok: true,
    error: '',
    tables,
    relations: dedupRel,
    stats: { tableCount: tables.length, columnCount, relationCount: dedupRel.length },
    mermaid: mermaidLines.join('\n'),
    svg,
  };
}

// ============================================================================
// 23. 5-Field Cron Expression Explainer (EN + zh-TW) & Next-N UTC Calculator
// ============================================================================

const CRON_ALIASES = {
  '@hourly': '0 * * * *',
  '@daily': '0 0 * * *',
  '@midnight': '0 0 * * *',
  '@weekly': '0 0 * * 0',
  '@monthly': '0 0 1 * *',
  '@yearly': '0 0 1 1 *',
  '@annually': '0 0 1 1 *',
};

const CRON_MONTH_MAP = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
const CRON_DOW_MAP = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };
const DOW_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DOW_ZH = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
const MON_EN = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function parseCronField(raw, min, max, nameMap = null, isDow = false) {
  const token = String(raw ?? '').trim().toUpperCase();
  if (!token) throw new Error('Empty cron field.');
  const values = new Set();
  const isWildcard = token === '*';

  const resolveAtom = (str) => {
    if (nameMap && Object.prototype.hasOwnProperty.call(nameMap, str)) return nameMap[str];
    if (!/^\d+$/.test(str)) throw new Error(`Invalid cron token "${str}".`);
    const n = parseInt(str, 10);
    if (n < min || n > max) throw new Error(`Cron value ${n} out of range [${min}, ${max}].`);
    return isDow && n === 7 ? 0 : n;
  };

  for (const part of token.split(',')) {
    const stepSplit = part.split('/');
    if (stepSplit.length > 2) throw new Error(`Invalid step syntax "${part}".`);
    const rangePart = stepSplit[0];
    const step = stepSplit.length === 2 ? parseInt(stepSplit[1], 10) : 1;
    if (!Number.isInteger(step) || step <= 0) throw new Error(`Invalid step "${stepSplit[1]}" in "${part}".`);

    if (rangePart === '*') {
      const upper = isDow ? 6 : max;
      for (let v = min; v <= upper; v += step) values.add(v);
    } else if (rangePart.includes('-')) {
      const [aStr, bStr] = rangePart.split('-');
      const a = resolveAtom(aStr);
      let b = resolveAtom(bStr);
      if (isDow && bStr === '7') b = 7;
      if (a > b) throw new Error(`Descending cron range "${rangePart}" is unsupported.`);
      for (let v = a; v <= b; v += step) values.add(isDow && v === 7 ? 0 : v);
    } else {
      const start = resolveAtom(rangePart);
      if (stepSplit.length === 2) {
        const upper = isDow ? 6 : max;
        for (let v = start; v <= upper; v += step) values.add(v);
      } else {
        values.add(start);
      }
    }
  }

  return { raw, isWildcard, values: [...values].sort((a, b) => a - b), set: values };
}

function describeCronSchedule(minF, hrF, domF, monF, dowF) {
  const pad2 = (n) => String(n).padStart(2, '0');
  let timeEn = '';
  let timeZh = '';

  if (minF.isWildcard && hrF.isWildcard) {
    timeEn = 'Every minute';
    timeZh = '每分鐘';
  } else if (/^\*\/(\d+)$/.test(minF.raw) && hrF.isWildcard) {
    const n = minF.raw.split('/')[1];
    timeEn = `Every ${n} minutes`;
    timeZh = `每隔 ${n} 分鐘`;
  } else if (minF.values.length === 1 && hrF.isWildcard) {
    timeEn = `At minute :${pad2(minF.values[0])} of every hour`;
    timeZh = `每小時的第 ${minF.values[0]} 分`;
  } else if (minF.values.length === 1 && /^\*\/(\d+)$/.test(hrF.raw)) {
    const n = hrF.raw.split('/')[1];
    timeEn = `At minute :${pad2(minF.values[0])}, every ${n} hours`;
    timeZh = `每隔 ${n} 小時的第 ${minF.values[0]} 分`;
  } else if (minF.values.length === 1 && hrF.values.length === 1) {
    const hhmm = `${pad2(hrF.values[0])}:${pad2(minF.values[0])}`;
    timeEn = `At ${hhmm} UTC`;
    timeZh = `於 UTC ${hhmm}`;
  } else {
    timeEn = `At minute(s) ${minF.raw} during hour(s) ${hrF.raw} UTC`;
    timeZh = `於 UTC ${hrF.raw} 時、第 ${minF.raw} 分`;
  }

  const clausesEn = [];
  const clausesZh = [];
  if (!domF.isWildcard) {
    clausesEn.push(`on day ${domF.raw} of the month`);
    clausesZh.push(`每月 ${domF.raw} 日`);
  }
  if (!monF.isWildcard) {
    const mLabelsEn = monF.values.map((m) => MON_EN[m]).join(', ');
    const mLabelsZh = monF.values.map((m) => `${m}月`).join('、');
    clausesEn.push(`in ${mLabelsEn}`);
    clausesZh.push(`於 ${mLabelsZh}`);
  }
  if (!dowF.isWildcard) {
    const isWeekdays = dowF.values.length === 5 && dowF.values.join(',') === '1,2,3,4,5';
    const isWeekend = dowF.values.length === 2 && dowF.values.join(',') === '0,6';
    if (isWeekdays) {
      clausesEn.push('Monday through Friday');
      clausesZh.push('每週一至週五');
    } else if (isWeekend) {
      clausesEn.push('on Saturday and Sunday');
      clausesZh.push('每週六與週日');
    } else {
      clausesEn.push(`on ${dowF.values.map((d) => DOW_EN[d]).join(', ')}`);
      clausesZh.push(`每${dowF.values.map((d) => DOW_ZH[d]).join('、')}`);
    }
  }

  const english = clausesEn.length ? `${timeEn}, ${clausesEn.join(', ')}` : `${timeEn} (UTC)`;
  const zhTW = clausesZh.length ? `${clausesZh.join('、')}，${timeZh} 執行` : `${timeZh} 執行（UTC）`;
  return { english, zhTW };
}

/**
 * 23 (Tool #25). Parses a 5-field cron expression (or @alias) into plain English +
 * Traditional Chinese explanation and computes the next N UTC execution timestamps.
 */
export function explainCronAndNextRuns(expr, count = 10, fromDate = null) {
  const raw = String(expr ?? '').trim();
  const limit = Math.max(1, Math.min(50, parseInt(String(count ?? 10), 10) || 10));
  if (!raw) {
    return { ok: false, error: 'Enter a 5-field cron expression (e.g. "30 9 * * 1-5") or alias (@daily).', expression: '', normalizedExpression: '', english: '', zhTW: '', fieldBreakdown: [], nextRuns: [], nextRunsDetailed: [] };
  }

  const normalized = CRON_ALIASES[raw.toLowerCase()] || raw.replace(/\s+/g, ' ');
  const parts = normalized.split(' ');
  if (parts.length !== 5) {
    return {
      ok: false,
      error: `Expected 5 space-separated fields (minute hour dom month dow), got ${parts.length}.`,
      expression: raw,
      normalizedExpression: normalized,
      english: '',
      zhTW: '',
      fieldBreakdown: [],
      nextRuns: [],
      nextRunsDetailed: [],
    };
  }

  let minF, hrF, domF, monF, dowF;
  try {
    minF = parseCronField(parts[0], 0, 59);
    hrF = parseCronField(parts[1], 0, 23);
    domF = parseCronField(parts[2], 1, 31);
    monF = parseCronField(parts[3], 1, 12, CRON_MONTH_MAP);
    dowF = parseCronField(parts[4], 0, 7, CRON_DOW_MAP, true);
  } catch (err) {
    return {
      ok: false,
      error: err.message,
      expression: raw,
      normalizedExpression: normalized,
      english: '',
      zhTW: '',
      fieldBreakdown: [],
      nextRuns: [],
      nextRunsDetailed: [],
    };
  }

  const { english, zhTW } = describeCronSchedule(minF, hrF, domF, monF, dowF);
  const fieldBreakdown = [
    { field: 'Minute', raw: parts[0], english: minF.isWildcard ? 'Every minute (0–59)' : `Minute(s): ${minF.values.join(', ')}`, zhTW: minF.isWildcard ? '每分鐘 (0–59)' : `第 ${minF.values.join('、')} 分` },
    { field: 'Hour', raw: parts[1], english: hrF.isWildcard ? 'Every hour (0–23)' : `Hour(s): ${hrF.values.join(', ')} UTC`, zhTW: hrF.isWildcard ? '每小時 (0–23)' : `UTC ${hrF.values.join('、')} 時` },
    { field: 'Day of Month', raw: parts[2], english: domF.isWildcard ? 'Every day of month' : `Day(s): ${domF.values.join(', ')}`, zhTW: domF.isWildcard ? '每月每日' : `每月 ${domF.values.join('、')} 日` },
    { field: 'Month', raw: parts[3], english: monF.isWildcard ? 'Every month' : monF.values.map((m) => MON_EN[m]).join(', '), zhTW: monF.isWildcard ? '每月' : monF.values.map((m) => `${m}月`).join('、') },
    { field: 'Day of Week', raw: parts[4], english: dowF.isWildcard ? 'Every day of week' : dowF.values.map((d) => DOW_EN[d]).join(', '), zhTW: dowF.isWildcard ? '每週每日' : dowF.values.map((d) => DOW_ZH[d]).join('、') },
  ];

  // Fast UTC date-jumping stepper
  const startBase = fromDate instanceof Date && !Number.isNaN(fromDate.getTime())
    ? new Date(fromDate.getTime())
    : fromDate
      ? new Date(fromDate)
      : new Date();
  const cursor = new Date(Date.UTC(
    startBase.getUTCFullYear(),
    startBase.getUTCMonth(),
    startBase.getUTCDate(),
    startBase.getUTCHours(),
    startBase.getUTCMinutes() + 1,
    0,
    0
  ));

  const maxYear = cursor.getUTCFullYear() + 8;
  const nextRuns = [];
  const nextRunsDetailed = [];
  let guard = 0;

  while (nextRuns.length < limit && cursor.getUTCFullYear() <= maxYear && guard < 100000) {
    guard += 1;
    const m = cursor.getUTCMonth() + 1;
    if (!monF.set.has(m)) {
      cursor.setUTCMonth(cursor.getUTCMonth() + 1, 1);
      cursor.setUTCHours(0, 0, 0, 0);
      continue;
    }

    const dom = cursor.getUTCDate();
    const dow = cursor.getUTCDay();
    const dayMatches =
      domF.isWildcard && dowF.isWildcard
        ? true
        : domF.isWildcard
          ? dowF.set.has(dow)
          : dowF.isWildcard
            ? domF.set.has(dom)
            : domF.set.has(dom) || dowF.set.has(dow);

    if (!dayMatches) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      cursor.setUTCHours(0, 0, 0, 0);
      continue;
    }

    const hr = cursor.getUTCHours();
    if (!hrF.set.has(hr)) {
      const nextHr = hrF.values.find((h) => h > hr);
      if (nextHr !== undefined) {
        cursor.setUTCHours(nextHr, minF.values[0], 0, 0);
      } else {
        cursor.setUTCDate(cursor.getUTCDate() + 1);
        cursor.setUTCHours(0, 0, 0, 0);
      }
      continue;
    }

    const mn = cursor.getUTCMinutes();
    if (!minF.set.has(mn)) {
      const nextMn = minF.values.find((v) => v > mn);
      if (nextMn !== undefined) {
        cursor.setUTCMinutes(nextMn, 0, 0);
      } else {
        cursor.setUTCHours(hr + 1, 0, 0, 0);
      }
      continue;
    }

    const isoUtc = cursor.toISOString().replace(/\.\d{3}Z$/, 'Z');
    nextRuns.push(isoUtc);
    nextRunsDetailed.push({
      isoUtc,
      utcDisplay: isoUtc.replace('T', ' ').replace('Z', ' UTC'),
      unixSec: Math.floor(cursor.getTime() / 1000),
      weekday: DOW_EN[dow],
    });
    cursor.setUTCMinutes(mn + 1, 0, 0);
  }

  return {
    ok: true,
    error: '',
    expression: raw,
    normalizedExpression: normalized,
    english,
    zhTW,
    fieldBreakdown,
    nextRuns,
    nextRunsDetailed,
  };
}

// ============================================================================
// 24. Perceptual OKLCH 50-950 Palette & Tailwind v4 @theme Generator
// ============================================================================

function srgbChannelToLinear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearChannelToSrgb(v) {
  const clamped = Math.max(0, Math.min(1, v));
  const s = clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(Math.max(0, Math.min(1, s)) * 255);
}

function rgbToOklch({ r, g, b }) {
  const lr = srgbChannelToLinear(r);
  const lg = srgbChannelToLinear(g);
  const lb = srgbChannelToLinear(b);

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const C = Math.sqrt(A * A + B * B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H: C < 1e-5 ? 0 : H };
}

function oklchToLinearRgb(L, C, H) {
  const rad = (H * Math.PI) / 180;
  const A = C * Math.cos(rad);
  const B = C * Math.sin(rad);

  const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
  const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
  const s_ = L - 0.0894841775 * A - 1.291485548 * B;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

function isInSrgbGamut({ r, g, b }) {
  return r >= -1e-4 && r <= 1.0001 && g >= -1e-4 && g <= 1.0001 && b >= -1e-4 && b <= 1.0001;
}

function oklchToGamutMappedRgb(L, targetC, H) {
  const direct = oklchToLinearRgb(L, targetC, H);
  if (isInSrgbGamut(direct)) {
    return {
      C: targetC,
      rgb: { r: linearChannelToSrgb(direct.r), g: linearChannelToSrgb(direct.g), b: linearChannelToSrgb(direct.b) },
    };
  }
  let lo = 0;
  let hi = targetC;
  for (let iter = 0; iter < 18; iter += 1) {
    const mid = (lo + hi) / 2;
    if (isInSrgbGamut(oklchToLinearRgb(L, mid, H))) lo = mid;
    else hi = mid;
  }
  const lin = oklchToLinearRgb(L, lo, H);
  return {
    C: lo,
    rgb: { r: linearChannelToSrgb(lin.r), g: linearChannelToSrgb(lin.g), b: linearChannelToSrgb(lin.b) },
  };
}

function wcagLabel(ratio) {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA-Large';
  return 'Fail';
}

const OKLCH_STOPS = [
  { stop: 50, L: 0.972, cScale: 0.16 },
  { stop: 100, L: 0.935, cScale: 0.32 },
  { stop: 200, L: 0.868, cScale: 0.56 },
  { stop: 300, L: 0.778, cScale: 0.78 },
  { stop: 400, L: 0.675, cScale: 0.94 },
  { stop: 500, L: 0.580, cScale: 1.00 },
  { stop: 600, L: 0.495, cScale: 0.96 },
  { stop: 700, L: 0.415, cScale: 0.86 },
  { stop: 800, L: 0.340, cScale: 0.72 },
  { stop: 900, L: 0.270, cScale: 0.56 },
  { stop: 950, L: 0.195, cScale: 0.40 },
];

/**
 * 24 (Tool #26). Generates a perceptually smooth 50-950 OKLCH 11-stop shade scale,
 * Tailwind CSS v4 @theme block, CSS variables & WCAG contrast ratios against white/black.
 */
export function generateOklchTailwindPalette(hexColor, name = 'brand') {
  const rgb = parseColorToRgb(hexColor);
  if (!rgb) {
    return {
      ok: false,
      error: 'Enter a valid hex color (e.g. #4f46e5 or #0ea5e9).',
      name: 'brand',
      baseHex: '',
      baseOklch: '',
      shades: [],
      tailwindV4Theme: '',
      cssVariables: '',
      jsonTokens: '{}',
      markdownTable: '',
    };
  }

  const slug = String(name || 'brand')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'brand';

  const baseHex = rgbToHex(rgb);
  const base = rgbToOklch(rgb);
  const whiteRgb = { r: 255, g: 255, b: 255 };
  const blackRgb = { r: 0, g: 0, b: 0 };

  const shades = OKLCH_STOPS.map(({ stop, L, cScale }) => {
    const desiredC = base.C * cScale;
    const mapped = oklchToGamutMappedRgb(L, desiredC, base.H);
    const hex = rgbToHex(mapped.rgb);
    const contrastWhite = Number(contrastRatioRgb(mapped.rgb, whiteRgb).toFixed(2));
    const contrastBlack = Number(contrastRatioRgb(mapped.rgb, blackRgb).toFixed(2));
    const oklchStr = `oklch(${L.toFixed(4)} ${mapped.C.toFixed(4)} ${base.H.toFixed(2)})`;
    return {
      stop,
      hex,
      oklch: oklchStr,
      l: Number(L.toFixed(4)),
      c: Number(mapped.C.toFixed(4)),
      h: Number(base.H.toFixed(2)),
      contrastWhite,
      contrastBlack,
      wcagWhite: wcagLabel(contrastWhite),
      wcagBlack: wcagLabel(contrastBlack),
      bestTextColor: contrastWhite >= contrastBlack ? '#ffffff' : '#000000',
    };
  });

  const tailwindV4Theme = [
    '@theme {',
    ...shades.map((s) => `  --color-${slug}-${s.stop}: ${s.oklch}; /* ${s.hex} */`),
    '}',
  ].join('\n');

  const cssVariables = [
    ':root {',
    ...shades.map((s) => `  --${slug}-${s.stop}: ${s.hex};`),
    '}',
  ].join('\n');

  const dtcg = { [slug]: {} };
  for (const s of shades) {
    dtcg[slug][String(s.stop)] = { $value: s.hex, $type: 'color', $description: s.oklch };
  }

  const markdownTable = [
    `| Stop | Hex | OKLCH | vs White | vs Black | Best Text |`,
    `| --- | --- | --- | --- | --- | --- |`,
    ...shades.map(
      (s) =>
        `| **${s.stop}** | \`${s.hex}\` | \`${s.oklch}\` | ${s.contrastWhite}:1 (${s.wcagWhite}) | ${s.contrastBlack}:1 (${s.wcagBlack}) | \`${s.bestTextColor}\` |`
    ),
  ].join('\n');

  return {
    ok: true,
    error: '',
    name: slug,
    baseHex,
    baseOklch: `oklch(${base.L.toFixed(4)} ${base.C.toFixed(4)} ${base.H.toFixed(2)})`,
    shades,
    tailwindV4Theme,
    cssVariables,
    jsonTokens: JSON.stringify(dtcg, null, 2),
    markdownTable,
  };
}

// ============================================================================
// 25. JSON <-> YAML-Subset <-> TOML-Subset & JSON Schema Draft-2020-12 Engine
// ============================================================================

function parseScalarLiteral(rawVal) {
  const s = String(rawVal ?? '').trim();
  if (s === '' || s === 'null' || s === '~') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    if (s.startsWith('"')) {
      try {
        return JSON.parse(s);
      } catch {
        return s.slice(1, -1);
      }
    }
    return s.slice(1, -1).replace(/''/g, "'");
  }
  if (/^-?\d+(?:_\d+)*$/.test(s)) return parseInt(s.replace(/_/g, ''), 10);
  if (/^-?\d+(?:_\d+)*\.\d+(?:[eE][+-]?\d+)?$/.test(s)) return parseFloat(s.replace(/_/g, ''));
  if ((s.startsWith('[') && s.endsWith(']')) || (s.startsWith('{') && s.endsWith('}'))) {
    try {
      return JSON.parse(s);
    } catch {
      if (s.startsWith('[') && s.endsWith(']')) {
        const inner = s.slice(1, -1).trim();
        if (!inner) return [];
        return splitInlineTopLevel(inner, ',').map(parseScalarLiteral);
      }
      if (s.startsWith('{') && s.endsWith('}')) {
        const inner = s.slice(1, -1).trim();
        if (!inner) return {};
        const obj = {};
        for (const pair of splitInlineTopLevel(inner, ',')) {
          const sep = pair.includes('=') ? '=' : ':';
          const idx = pair.indexOf(sep);
          if (idx === -1) continue;
          const k = pair.slice(0, idx).trim().replace(/^["']|["']$/g, '');
          obj[k] = parseScalarLiteral(pair.slice(idx + 1));
        }
        return obj;
      }
    }
  }
  return s;
}

function splitInlineTopLevel(str, delim = ',') {
  const out = [];
  let cur = '';
  let depth = 0;
  let quote = '';
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (quote) {
      cur += ch;
      if (ch === '\\' && quote === '"' && i + 1 < str.length) {
        i += 1;
        cur += str[i];
      } else if (ch === quote) {
        quote = '';
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '[' || ch === '{') depth += 1;
    else if (ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
    else if (ch === delim && depth === 0) {
      out.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function stripHashComment(line) {
  let quote = '';
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote) {
      if (ch === '\\' && quote === '"') i += 1;
      else if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '#') {
      return line.slice(0, i);
    }
  }
  return line;
}

function parseTomlSubset(text) {
  const root = {};
  let current = root;
  const lines = String(text).replace(/\r\n/g, '\n').split('\n');

  const navigatePath = (pathParts, asArrayElement = false) => {
    let node = root;
    for (let i = 0; i < pathParts.length; i += 1) {
      const key = pathParts[i];
      const isLast = i === pathParts.length - 1;
      if (isLast && asArrayElement) {
        if (!Array.isArray(node[key])) node[key] = [];
        const nextObj = {};
        node[key].push(nextObj);
        return nextObj;
      }
      if (Array.isArray(node[key]) && node[key].length) {
        node = node[key][node[key].length - 1];
      } else {
        if (!node[key] || typeof node[key] !== 'object') node[key] = {};
        node = node[key];
      }
    }
    return node;
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = stripHashComment(lines[i]).trim();
    if (!line) continue;

    const arrTbl = line.match(/^\[\[([^\]]+)\]\]$/);
    if (arrTbl) {
      const parts = arrTbl[1].split('.').map((p) => p.trim().replace(/^["']|["']$/g, ''));
      current = navigatePath(parts, true);
      continue;
    }

    const tbl = line.match(/^\[([^\]]+)\]$/);
    if (tbl) {
      const parts = tbl[1].split('.').map((p) => p.trim().replace(/^["']|["']$/g, ''));
      current = navigatePath(parts, false);
      continue;
    }

    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) throw new Error(`Invalid TOML line ${i + 1}: "${line}"`);
    const rawKey = line.slice(0, eqIdx).trim();
    let rawVal = line.slice(eqIdx + 1).trim();

    // Support multiline inline array
    while (rawVal.startsWith('[') && !rawVal.endsWith(']') && i + 1 < lines.length) {
      i += 1;
      rawVal += ' ' + stripHashComment(lines[i]).trim();
    }

    const keyParts = rawKey.split('.').map((p) => p.trim().replace(/^["']|["']$/g, ''));
    let target = current;
    for (let k = 0; k < keyParts.length - 1; k += 1) {
      if (!target[keyParts[k]] || typeof target[keyParts[k]] !== 'object') target[keyParts[k]] = {};
      target = target[keyParts[k]];
    }
    target[keyParts[keyParts.length - 1]] = parseScalarLiteral(rawVal);
  }
  return root;
}

function parseYamlSubset(text) {
  const rawLines = String(text)
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => stripHashComment(l).replace(/\s+$/, ''))
    .filter((l) => l.trim().length > 0 && l.trim() !== '---' && l.trim() !== '...');

  if (!rawLines.length) return {};

  const parseBlock = (startIdx, minIndent) => {
    const first = rawLines[startIdx];
    const firstIndent = first.match(/^ */)[0].length;
    const isSeq = first.trim().startsWith('- ') || first.trim() === '-';

    if (isSeq) {
      const arr = [];
      let i = startIdx;
      while (i < rawLines.length) {
        const line = rawLines[i];
        const indent = line.match(/^ */)[0].length;
        if (indent < minIndent) break;
        if (indent !== firstIndent) break;
        const trimmed = line.trim();
        if (!trimmed.startsWith('-')) break;
        const rest = trimmed.slice(1).trim();
        if (!rest) {
          if (i + 1 < rawLines.length) {
            const child = parseBlock(i + 1, indent + 1);
            arr.push(child.value);
            i = child.nextIdx;
          } else {
            arr.push(null);
            i += 1;
          }
        } else if (/^[^"'][^:]*:\s*/.test(rest) && !/^https?:\/\//.test(rest)) {
          const colonIdx = rest.indexOf(':');
          const k = rest.slice(0, colonIdx).trim().replace(/^["']|["']$/g, '');
          const vStr = rest.slice(colonIdx + 1).trim();
          const obj = {};
          if (vStr) {
            obj[k] = parseScalarLiteral(vStr);
            i += 1;
          } else if (i + 1 < rawLines.length && rawLines[i + 1].match(/^ */)[0].length > indent + 1) {
            const child = parseBlock(i + 1, indent + 2);
            obj[k] = child.value;
            i = child.nextIdx;
          } else {
            obj[k] = null;
            i += 1;
          }
          // Read remaining sibling keys belonging to this sequence item object
          while (i < rawLines.length) {
            const nxt = rawLines[i];
            const nxtIndent = nxt.match(/^ */)[0].length;
            if (nxtIndent <= indent) break;
            const nxtTrim = nxt.trim();
            const ci = nxtTrim.indexOf(':');
            if (ci === -1) break;
            const nk = nxtTrim.slice(0, ci).trim().replace(/^["']|["']$/g, '');
            const nv = nxtTrim.slice(ci + 1).trim();
            if (nv) {
              obj[nk] = parseScalarLiteral(nv);
              i += 1;
            } else if (i + 1 < rawLines.length && rawLines[i + 1].match(/^ */)[0].length > nxtIndent) {
              const child = parseBlock(i + 1, nxtIndent + 1);
              obj[nk] = child.value;
              i = child.nextIdx;
            } else {
              obj[nk] = null;
              i += 1;
            }
          }
          arr.push(obj);
        } else {
          arr.push(parseScalarLiteral(rest));
          i += 1;
        }
      }
      return { value: arr, nextIdx: i };
    }

    const obj = {};
    let i = startIdx;
    while (i < rawLines.length) {
      const line = rawLines[i];
      const indent = line.match(/^ */)[0].length;
      if (indent < minIndent) break;
      if (indent > firstIndent) {
        i += 1;
        continue;
      }
      const trimmed = line.trim();
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx === -1) throw new Error(`Invalid YAML line: "${trimmed}"`);
      const k = trimmed.slice(0, colonIdx).trim().replace(/^["']|["']$/g, '');
      const vStr = trimmed.slice(colonIdx + 1).trim();
      if (vStr) {
        obj[k] = parseScalarLiteral(vStr);
        i += 1;
      } else if (i + 1 < rawLines.length && rawLines[i + 1].match(/^ */)[0].length > indent) {
        const child = parseBlock(i + 1, indent + 1);
        obj[k] = child.value;
        i = child.nextIdx;
      } else {
        obj[k] = null;
        i += 1;
      }
    }
    return { value: obj, nextIdx: i };
  };

  return parseBlock(0, 0).value;
}

function formatYamlScalar(val) {
  if (val === null || val === undefined) return 'null';
  if (typeof val === 'boolean' || typeof val === 'number') return String(val);
  const s = String(val);
  if (
    s === '' ||
    /^(true|false|null|~|-?\d+(?:\.\d+)?)$/i.test(s) ||
    /[:#\n\r\t{}[\],&*?|>!%@`"'\\]/.test(s) ||
    s !== s.trim()
  ) {
    return JSON.stringify(s);
  }
  return s;
}

function stringifyYaml(value, indent = 0) {
  const pad = ' '.repeat(indent);
  if (value === null || typeof value !== 'object') return formatYamlScalar(value);
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    return value
      .map((item) => {
        if (item !== null && typeof item === 'object' && !Array.isArray(item)) {
          const entries = Object.entries(item);
          if (!entries.length) return `${pad}- {}`;
          const [firstK, firstV] = entries[0];
          const firstLine =
            firstV !== null && typeof firstV === 'object'
              ? `${pad}- ${firstK}:\n${stringifyYaml(firstV, indent + 4)}`
              : `${pad}- ${firstK}: ${formatYamlScalar(firstV)}`;
          const restLines = entries.slice(1).map(([k, v]) =>
            v !== null && typeof v === 'object'
              ? `${pad}  ${k}:\n${stringifyYaml(v, indent + 4)}`
              : `${pad}  ${k}: ${formatYamlScalar(v)}`
          );
          return [firstLine, ...restLines].join('\n');
        }
        if (Array.isArray(item)) {
          return `${pad}-\n${stringifyYaml(item, indent + 2)}`;
        }
        return `${pad}- ${formatYamlScalar(item)}`;
      })
      .join('\n');
  }
  const entries = Object.entries(value);
  if (!entries.length) return '{}';
  return entries
    .map(([k, v]) => {
      const safeKey = /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
      if (v !== null && typeof v === 'object') {
        if (Array.isArray(v) && !v.length) return `${pad}${safeKey}: []`;
        if (!Array.isArray(v) && !Object.keys(v).length) return `${pad}${safeKey}: {}`;
        return `${pad}${safeKey}:\n${stringifyYaml(v, indent + 2)}`;
      }
      return `${pad}${safeKey}: ${formatYamlScalar(v)}`;
    })
    .join('\n');
}

function formatTomlKey(k) {
  return /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
}

function formatTomlValue(v) {
  if (v === null || v === undefined) return '""';
  if (typeof v === 'boolean' || typeof v === 'number') return String(v);
  if (typeof v === 'string') return JSON.stringify(v);
  if (Array.isArray(v)) {
    return `[${v.map(formatTomlValue).join(', ')}]`;
  }
  const pairs = Object.entries(v).map(([k, val]) => `${formatTomlKey(k)} = ${formatTomlValue(val)}`);
  return `{ ${pairs.join(', ')} }`;
}

function stringifyToml(data) {
  const rootObj =
    data !== null && typeof data === 'object' && !Array.isArray(data)
      ? data
      : { items: data };

  const lines = [];
  const emitTable = (obj, prefixParts) => {
    const scalars = [];
    const subTables = [];
    const arrayTables = [];

    for (const [k, v] of Object.entries(obj)) {
      if (v === null || v === undefined || typeof v !== 'object') {
        scalars.push([k, v]);
      } else if (Array.isArray(v)) {
        if (v.length > 0 && v.every((el) => el !== null && typeof el === 'object' && !Array.isArray(el))) {
          arrayTables.push([k, v]);
        } else {
          scalars.push([k, v]);
        }
      } else {
        subTables.push([k, v]);
      }
    }

    if (prefixParts.length && (scalars.length || (!subTables.length && !arrayTables.length))) {
      lines.push(`[${prefixParts.map(formatTomlKey).join('.')}]`);
    }
    for (const [k, v] of scalars) {
      lines.push(`${formatTomlKey(k)} = ${formatTomlValue(v)}`);
    }
    if (scalars.length && (subTables.length || arrayTables.length)) {
      lines.push('');
    }
    for (const [k, v] of subTables) {
      emitTable(v, [...prefixParts, k]);
      lines.push('');
    }
    for (const [k, arr] of arrayTables) {
      const fullPath = [...prefixParts, k].map(formatTomlKey).join('.');
      for (const item of arr) {
        lines.push(`[[${fullPath}]]`);
        for (const [ik, iv] of Object.entries(item)) {
          lines.push(`${formatTomlKey(ik)} = ${formatTomlValue(iv)}`);
        }
        lines.push('');
      }
    }
  };

  emitTable(rootObj, []);
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function inferJsonSchemaNode(value) {
  if (value === null) return { type: 'null' };
  if (typeof value === 'boolean') return { type: 'boolean' };
  if (typeof value === 'number') return { type: Number.isInteger(value) ? 'integer' : 'number' };
  if (typeof value === 'string') {
    const schema = { type: 'string' };
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) schema.format = 'date-time';
    else if (/^\d{4}-\d{2}-\d{2}$/.test(value)) schema.format = 'date';
    else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) schema.format = 'email';
    else if (/^https?:\/\/\S+$/.test(value)) schema.format = 'uri';
    else if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) schema.format = 'uuid';
    return schema;
  }
  if (Array.isArray(value)) {
    if (!value.length) return { type: 'array', items: {} };
    if (value.every((el) => el !== null && typeof el === 'object' && !Array.isArray(el))) {
      const mergedProps = {};
      const keyCounts = new Map();
      for (const obj of value) {
        for (const [k, v] of Object.entries(obj)) {
          keyCounts.set(k, (keyCounts.get(k) || 0) + 1);
          const inferred = inferJsonSchemaNode(v);
          if (!mergedProps[k]) mergedProps[k] = inferred;
          else if (mergedProps[k].type !== inferred.type) {
            const types = new Set([
              ...(Array.isArray(mergedProps[k].type) ? mergedProps[k].type : [mergedProps[k].type]),
              ...(Array.isArray(inferred.type) ? inferred.type : [inferred.type]),
            ]);
            mergedProps[k] = { type: [...types] };
          }
        }
      }
      const required = Object.keys(mergedProps).filter((k) => keyCounts.get(k) === value.length);
      return {
        type: 'array',
        items: { type: 'object', properties: mergedProps, required, additionalProperties: false },
      };
    }
    const itemSchemas = value.map(inferJsonSchemaNode);
    const uniqueTypes = [...new Set(itemSchemas.map((s) => s.type))];
    return { type: 'array', items: uniqueTypes.length === 1 ? itemSchemas[0] : { type: uniqueTypes } };
  }
  const properties = {};
  const required = [];
  for (const [k, v] of Object.entries(value)) {
    properties[k] = inferJsonSchemaNode(v);
    if (v !== null && v !== undefined) required.push(k);
  }
  return { type: 'object', properties, required, additionalProperties: false };
}

/**
 * 25 (Tool #27). Auto-detects & converts JSON <-> YAML-subset <-> TOML-subset and
 * infers a JSON Schema Draft-2020-12 definition 100% offline.
 */
export function convertJsonYamlTomlAndSchema(input, targetFormat = 'yaml') {
  const raw = String(input ?? '').trim();
  const target = ['json', 'yaml', 'toml', 'schema'].includes(String(targetFormat).toLowerCase())
    ? String(targetFormat).toLowerCase()
    : 'yaml';

  if (!raw) {
    return { ok: false, error: 'Paste JSON, YAML, or TOML to convert.', detectedFormat: '', targetFormat: target, output: '', json: '', yaml: '', toml: '', schemaJson: '' };
  }

  let data;
  let detectedFormat = 'json';
  const looksJson = /^[\{\["\-\d]|^(true|false|null)\b/.test(raw);
  const looksToml = !looksJson && (/^\s*\[{1,2}[A-Za-z0-9_."'-]+\]{1,2}\s*$/m.test(raw) || /^\s*[A-Za-z0-9_.-]+\s*=\s*.+$/m.test(raw));

  try {
    if (looksJson) {
      data = JSON.parse(raw);
      detectedFormat = 'json';
    } else if (looksToml) {
      data = parseTomlSubset(raw);
      detectedFormat = 'toml';
    } else {
      data = parseYamlSubset(raw);
      detectedFormat = 'yaml';
    }
  } catch (err) {
    return {
      ok: false,
      error: `Parse error (${looksJson ? 'JSON' : looksToml ? 'TOML' : 'YAML'}): ${err.message}`,
      detectedFormat: '',
      targetFormat: target,
      output: '',
      json: '',
      yaml: '',
      toml: '',
      schemaJson: '',
    };
  }

  const json = JSON.stringify(data, null, 2);
  const yaml = stringifyYaml(data);
  const toml = stringifyToml(data);
  const schemaObj = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    title: 'InferredSchema',
    ...inferJsonSchemaNode(data),
  };
  const schemaJson = JSON.stringify(schemaObj, null, 2);
  const outputMap = { json, yaml, toml, schema: schemaJson };

  return {
    ok: true,
    error: '',
    detectedFormat,
    targetFormat: target,
    output: outputMap[target] || yaml,
    json,
    yaml,
    toml,
    schemaJson,
  };
}

// ============================================================================
// 26. Markdown -> Standalone Single-File HTML5 Keyboard Slide Deck Compiler
// ============================================================================

function renderSlideMarkdownBlock(mdSlide) {
  const lines = String(mdSlide ?? '').replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let inCode = false;
  let codeBuf = [];
  let listTag = '';
  let tableRows = [];

  const closeList = () => {
    if (listTag) {
      html.push(`</${listTag}>`);
      listTag = '';
    }
  };
  const flushTable = () => {
    if (!tableRows.length) return;
    const header = tableRows[0];
    const body = tableRows.slice(1).filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c.trim())));
    html.push(
      '<table><thead><tr>' +
        header.map((c) => `<th>${renderInlineMarkdown(c.trim())}</th>`).join('') +
        '</tr></thead><tbody>' +
        body.map((r) => '<tr>' + r.map((c) => `<td>${renderInlineMarkdown(c.trim())}</td>`).join('') + '</tr>').join('') +
        '</tbody></table>'
    );
    tableRows = [];
  };

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      closeList();
      flushTable();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        html.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    if (!line.trim()) {
      closeList();
      flushTable();
      continue;
    }
    if (/^\s*\|.+\|\s*$/.test(line)) {
      closeList();
      const cells = line.trim().replace(/^\||\|$/g, '').split('|');
      tableRows.push(cells);
      continue;
    }
    flushTable();
    const hm = line.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      closeList();
      html.push(`<h${hm[1].length}>${renderInlineMarkdown(hm[2])}</h${hm[1].length}>`);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      if (listTag !== 'ul') {
        closeList();
        html.push('<ul>');
        listTag = 'ul';
      }
      html.push(`<li>${renderInlineMarkdown(line.replace(/^\s*[-*]\s+/, ''))}</li>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      if (listTag !== 'ol') {
        closeList();
        html.push('<ol>');
        listTag = 'ol';
      }
      html.push(`<li>${renderInlineMarkdown(line.replace(/^\s*\d+\.\s+/, ''))}</li>`);
      continue;
    }
    if (line.trim().startsWith('>')) {
      closeList();
      html.push(`<blockquote>${renderInlineMarkdown(line.replace(/^\s*>\s?/, ''))}</blockquote>`);
      continue;
    }
    closeList();
    html.push(`<p>${renderInlineMarkdown(line)}</p>`);
  }
  if (inCode) html.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
  closeList();
  flushTable();
  return html.join('\n');
}

const SLIDE_THEMES = {
  midnight: { bg: '#0f172a', card: '#1e293b', fg: '#f8fafc', muted: '#94a3b8', accent: '#818cf8', codeBg: '#020617', border: '#334155' },
  paper: { bg: '#f8fafc', card: '#ffffff', fg: '#0f172a', muted: '#475569', accent: '#4f46e5', codeBg: '#f1f5f9', border: '#e2e8f0' },
  solar: { bg: '#fdf6e3', card: '#fffbf0', fg: '#073642', muted: '#586e75', accent: '#b58900', codeBg: '#eee8d5', border: '#d8cfb8' },
  terminal: { bg: '#050b08', card: '#0b1611', fg: '#d1fae5', muted: '#6ee7b7', accent: '#10b981', codeBg: '#020705', border: '#065f46' },
};

/**
 * 26 (Tool #28). Splits Markdown on `---` (strictly ignoring fenced code blocks)
 * into a standalone single-file HTML5 keyboard slide deck with 4 built-in themes.
 */
export function compileMarkdownToSlideDeckHtml(mdText, theme = 'midnight') {
  const raw = String(mdText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return { ok: false, error: 'Paste Markdown slides separated by --- to compile a deck.', title: '', theme: 'midnight', slideCount: 0, slides: [], html: '' };
  }

  let body = raw;
  let deckTitle = 'Markdown Slide Deck';
  const fmMatch = body.match(/^---\n([\s\S]*?)\n---\n?/);
  if (fmMatch && /^\s*[A-Za-z0-9_-]+\s*:/m.test(fmMatch[1])) {
    const tLine = fmMatch[1].match(/^\s*title\s*:\s*["']?([^"'\n]+)["']?/mi);
    if (tLine) deckTitle = tLine[1].trim();
    body = body.slice(fmMatch[0].length);
  }

  // Split on `---` outside fenced code blocks
  const slidesRaw = [];
  let buf = [];
  let inFence = false;
  let fenceMarker = '';
  for (const line of body.split('\n')) {
    const fenceStart = line.trim().match(/^(```|~~~)/);
    if (fenceStart) {
      if (!inFence) {
        inFence = true;
        fenceMarker = fenceStart[1];
      } else if (fenceStart[1] === fenceMarker) {
        inFence = false;
        fenceMarker = '';
      }
      buf.push(line);
      continue;
    }
    if (!inFence && /^\s*---\s*$/.test(line)) {
      const joined = buf.join('\n').trim();
      if (joined) slidesRaw.push(joined);
      buf = [];
      continue;
    }
    buf.push(line);
  }
  const tail = buf.join('\n').trim();
  if (tail) slidesRaw.push(tail);

  if (!slidesRaw.length) {
    return { ok: false, error: 'No slide content found.', title: deckTitle, theme, slideCount: 0, slides: [], html: '' };
  }

  const firstH1 = slidesRaw[0].match(/^#\s+(.+)$/m);
  if (firstH1 && deckTitle === 'Markdown Slide Deck') {
    deckTitle = firstH1[1].trim();
  }

  const themeKey = SLIDE_THEMES[theme] ? theme : 'midnight';
  const pal = SLIDE_THEMES[themeKey];
  const slides = slidesRaw.map((md, idx) => ({
    index: idx + 1,
    markdown: md,
    html: renderSlideMarkdownBlock(md),
  }));

  const sectionHtml = slides
    .map(
      (s, i) =>
        `  <section class="slide${i === 0 ? ' active' : ''}" data-idx="${i}">\n    <div class="slide-inner">\n${s.html}\n    </div>\n  </section>`
    )
    .join('\n');

  const deckScript = [
    'const slides=[...document.querySelectorAll(".slide")];',
    'const bar=document.getElementById("prog");',
    'const ctr=document.getElementById("ctr");',
    'let idx=0;',
    'function show(n){idx=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,i)=>s.classList.toggle("active",i===idx));bar.style.width=((idx+1)/slides.length*100)+"%";ctr.textContent=(idx+1)+" / "+slides.length;}',
    'document.getElementById("prev").addEventListener("click",()=>show(idx-1));',
    'document.getElementById("next").addEventListener("click",()=>show(idx+1));',
    'document.getElementById("ov").addEventListener("click",()=>document.body.classList.toggle("overview"));',
    'slides.forEach((s,i)=>s.addEventListener("click",()=>{if(document.body.classList.contains("overview")){document.body.classList.remove("overview");show(i);}}));',
    'document.addEventListener("keydown",(e)=>{if(e.key==="ArrowRight"||e.key===" "||e.key==="PageDown"){e.preventDefault();show(idx+1);}else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();show(idx-1);}else if(e.key==="Home"){show(0);}else if(e.key==="End"){show(slides.length-1);}else if(e.key==="o"||e.key==="O"){document.body.classList.toggle("overview");}else if(e.key==="f"||e.key==="F"){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();}});',
    'show(0);',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(deckTitle)}</title>
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; background: ${pal.bg}; color: ${pal.fg}; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  .deck { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px 68px; }
  .slide { display: none; width: min(960px, 100%); min-height: 70vh; background: ${pal.card}; border: 1px solid ${pal.border}; border-radius: 20px; padding: 48px 56px; box-shadow: 0 20px 50px rgba(0,0,0,0.25); }
  .slide.active { display: flex; flex-direction: column; justify-content: center; }
  .slide-inner h1 { font-size: clamp(32px, 5vw, 52px); margin: 0 0 18px; color: ${pal.accent}; line-height: 1.15; }
  .slide-inner h2 { font-size: clamp(24px, 3.5vw, 36px); margin: 0 0 16px; color: ${pal.accent}; }
  .slide-inner p, .slide-inner li { font-size: clamp(18px, 2vw, 23px); line-height: 1.6; }
  .slide-inner blockquote { border-left: 4px solid ${pal.accent}; margin: 16px 0; padding: 6px 18px; color: ${pal.muted}; }
  .slide-inner pre { background: ${pal.codeBg}; border: 1px solid ${pal.border}; border-radius: 12px; padding: 18px; overflow-x: auto; font-size: 15px; }
  .slide-inner code { font-family: ui-monospace, Consolas, monospace; background: ${pal.codeBg}; padding: 2px 6px; border-radius: 5px; }
  .slide-inner pre code { background: none; padding: 0; }
  .slide-inner table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 16px; }
  .slide-inner th, .slide-inner td { border: 1px solid ${pal.border}; padding: 8px 12px; text-align: left; }
  .hud { position: fixed; bottom: 0; left: 0; right: 0; height: 52px; display: flex; align-items: center; justify-content: space-between; padding: 0 24px; background: rgba(15,23,42,0.5); backdrop-filter: blur(8px); font-size: 13px; color: ${pal.muted}; }
  .hud button { background: ${pal.card}; color: ${pal.fg}; border: 1px solid ${pal.border}; border-radius: 8px; padding: 6px 12px; cursor: pointer; font-weight: 600; }
  .progress { position: fixed; top: 0; left: 0; right: 0; height: 4px; background: transparent; }
  #prog { height: 100%; width: 0; background: ${pal.accent}; transition: width 0.2s ease; }
  body.overview .deck { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; height: auto; align-items: stretch; padding-bottom: 76px; }
  body.overview .slide { display: block; min-height: 200px; padding: 20px; cursor: pointer; }
  @media print { .hud, .progress { display: none; } .deck { display: block; padding: 0; } .slide { display: block !important; page-break-after: always; min-height: 92vh; border-radius: 0; box-shadow: none; } }
</style>
</head>
<body>
<div class="progress"><div id="prog"></div></div>
<main class="deck">
${sectionHtml}
</main>
<footer class="hud">
  <div>${escapeHtml(deckTitle)} &middot; Keys: &larr; / &rarr; / Space / O (Overview) / F (Fullscreen)</div>
  <div style="display:flex;gap:8px;align-items:center;">
    <button id="prev" type="button">&larr; Prev</button>
    <span id="ctr">1 / ${slides.length}</span>
    <button id="next" type="button">Next &rarr;</button>
    <button id="ov" type="button">Overview</button>
  </div>
</footer>
<script>
${deckScript}
</` + `script>
</body>
</html>`;

  return {
    ok: true,
    error: '',
    title: deckTitle,
    theme: themeKey,
    slideCount: slides.length,
    slides,
    html,
  };
}

// ============================================================================
// 27. SQL Formatter, Dialect Converter & Composite Index Advisor
// ============================================================================

function quoteDialectId(id, dialect) {
  const clean = unquoteSqlName(id);
  return dialect === 'mysql' ? `\`${clean}\`` : `"${clean}"`;
}

function applySqlDialectTransforms(sql, targetDialect) {
  const notes = [];
  let out = String(sql);

  if (targetDialect === 'mysql') {
    if (/"[A-Za-z_][A-Za-z0-9_]*"/.test(out)) {
      out = out.replace(/"([A-Za-z_][A-Za-z0-9_]*)"/g, '`$1`');
      notes.push('Converted double-quoted identifiers to MySQL backticks (`id`).');
    }
    if (/\bILIKE\b/i.test(out)) {
      out = out.replace(/([A-Za-z0-9_`.]+)\s+ILIKE\s+('(?:''|[^'])*')/gi, 'LOWER($1) LIKE LOWER($2)');
      notes.push('Rewrote PostgreSQL ILIKE to LOWER(col) LIKE LOWER(...) for MySQL.');
    }
    if (/\bGENERATED\s+(?:ALWAYS|BY\s+DEFAULT)\s+AS\s+IDENTITY\b/i.test(out) || /\bSERIAL\b/i.test(out)) {
      out = out.replace(/\b(?:BIG)?SERIAL\b/gi, 'BIGINT AUTO_INCREMENT').replace(/\bGENERATED\s+(?:ALWAYS|BY\s+DEFAULT)\s+AS\s+IDENTITY\b/gi, 'AUTO_INCREMENT');
      notes.push('Mapped PostgreSQL SERIAL/IDENTITY to MySQL AUTO_INCREMENT.');
    }
    if (/\bTIMESTAMPTZ\b/i.test(out)) {
      out = out.replace(/\bTIMESTAMPTZ\b/gi, 'DATETIME');
      notes.push('Mapped TIMESTAMPTZ to MySQL DATETIME.');
    }
    if (/\bJSONB\b/i.test(out)) {
      out = out.replace(/\bJSONB\b/gi, 'JSON');
      notes.push('Mapped JSONB to MySQL JSON.');
    }
  } else if (targetDialect === 'sqlite') {
    if (/`[A-Za-z_][A-Za-z0-9_]*`/.test(out)) {
      out = out.replace(/`([A-Za-z_][A-Za-z0-9_]*)`/g, '"$1"');
      notes.push('Converted MySQL backticks to SQLite double-quoted identifiers.');
    }
    if (/\bILIKE\b/i.test(out)) {
      out = out.replace(/([A-Za-z0-9_".]+)\s+ILIKE\s+('(?:''|[^'])*')/gi, 'LOWER($1) LIKE LOWER($2)');
      notes.push('Rewrote PostgreSQL ILIKE to LOWER(col) LIKE LOWER(...) for SQLite.');
    }
    if (/\bNOW\s*\(\s*\)/i.test(out)) {
      out = out.replace(/\bNOW\s*\(\s*\)/gi, 'CURRENT_TIMESTAMP');
      notes.push('Converted NOW() to SQLite CURRENT_TIMESTAMP.');
    }
    if (/\bAUTO_INCREMENT\b/i.test(out)) {
      out = out.replace(/\bAUTO_INCREMENT\b/gi, 'AUTOINCREMENT');
      notes.push('Converted AUTO_INCREMENT to SQLite AUTOINCREMENT.');
    }
    if (/\b(?:TIMESTAMPTZ|JSONB)\b/i.test(out)) {
      out = out.replace(/\b(?:TIMESTAMPTZ|JSONB)\b/gi, 'TEXT');
      notes.push('Mapped TIMESTAMPTZ/JSONB to SQLite TEXT.');
    }
  } else {
    // postgres
    if (/`[A-Za-z_][A-Za-z0-9_]*`/.test(out)) {
      out = out.replace(/`([A-Za-z_][A-Za-z0-9_]*)`/g, '"$1"');
      notes.push('Converted MySQL backticks to PostgreSQL double-quoted identifiers.');
    }
    if (/\bAUTO_INCREMENT\b/i.test(out) || /\bAUTOINCREMENT\b/i.test(out)) {
      out = out.replace(/\bAUTO_?INCREMENT\b/gi, 'GENERATED BY DEFAULT AS IDENTITY');
      notes.push('Mapped AUTO_INCREMENT to PostgreSQL GENERATED BY DEFAULT AS IDENTITY.');
    }
    if (/\bIFNULL\s*\(/i.test(out)) {
      out = out.replace(/\bIFNULL\s*\(/gi, 'COALESCE(');
      notes.push('Converted MySQL/SQLite IFNULL() to ANSI/PostgreSQL COALESCE().');
    }
    if (/\bTINYINT\s*\(\s*1\s*\)/i.test(out)) {
      out = out.replace(/\bTINYINT\s*\(\s*1\s*\)/gi, 'BOOLEAN');
      notes.push('Mapped MySQL TINYINT(1) to PostgreSQL BOOLEAN.');
    }
  }
  return { sql: out, notes };
}

function formatSqlPretty(sql) {
  // Collapse whitespace outside single-quoted literals
  const tokens = [];
  let cur = '';
  let inSingle = false;
  for (let i = 0; i < sql.length; i += 1) {
    const ch = sql[i];
    if (ch === "'") {
      inSingle = !inSingle;
      cur += ch;
    } else if (!inSingle && /\s/.test(ch)) {
      if (cur) {
        tokens.push(cur);
        cur = '';
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);

  const upperKeywords = new Set([
    'SELECT', 'DISTINCT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'AS', 'ON',
    'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS', 'GROUP', 'BY', 'HAVING', 'ORDER',
    'ASC', 'DESC', 'LIMIT', 'OFFSET', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
    'CREATE', 'TABLE', 'INDEX', 'PRIMARY', 'FOREIGN', 'KEY', 'REFERENCES', 'LIKE', 'ILIKE', 'BETWEEN', 'UNION', 'ALL', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
  ]);

  const normalized = tokens
    .map((tok) => {
      if (tok.startsWith("'") || tok.startsWith('"') || tok.startsWith('`')) return tok;
      const bare = tok.replace(/[,;()]+$/, '');
      const trail = tok.slice(bare.length);
      if (upperKeywords.has(bare.toUpperCase())) return bare.toUpperCase() + trail;
      return tok;
    })
    .join(' ');

  return normalized
    .replace(/\s+\b(FROM|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT|OFFSET|SET|VALUES|UNION ALL|UNION)\b/g, '\n$1')
    .replace(/\s+\b((?:LEFT|RIGHT|INNER|FULL|CROSS)?\s*JOIN)\b/g, '\n$1')
    .replace(/\s+\b(AND|OR)\b/g, '\n  $1')
    .replace(/;\s*/g, ';\n')
    .trim();
}

/**
 * 27 (Tool #29). Formats SQL, converts key dialect syntax (postgres/mysql/sqlite),
 * audits query anti-patterns (SELECT *, leading-wildcard LIKE, missing WHERE) & suggests CREATE INDEX.
 */
export function formatSqlAndAdviseIndexes(sqlText, targetDialect = 'postgres') {
  const raw = String(sqlText ?? '').trim();
  const dialect = ['postgres', 'mysql', 'sqlite'].includes(String(targetDialect).toLowerCase())
    ? String(targetDialect).toLowerCase()
    : 'postgres';

  if (!raw) {
    return { ok: false, error: 'Paste a SQL query (SELECT, UPDATE, DELETE, or DDL) to format and audit.', targetDialect: dialect, formattedSql: '', dialectNotes: [], findings: [], indexSuggestions: [], reportMarkdown: '' };
  }

  const stripped = stripSqlCommentsSafe(raw).trim();
  const transformed = applySqlDialectTransforms(stripped, dialect);
  const formattedSql = formatSqlPretty(transformed.sql);

  const findings = [];
  if (/\bSELECT\s+(?:DISTINCT\s+)?\*/i.test(stripped)) {
    findings.push({
      severity: 'WARN',
      code: 'SELECT_STAR',
      title: 'Avoid SELECT * in production queries',
      detail: 'Fetching all columns prevents index-only (covering) scans and increases network/memory overhead.',
      fix: 'Project only the explicit columns required by the caller.',
    });
  }

  if (/\b(?:I?LIKE)\s+'%/i.test(stripped)) {
    findings.push({
      severity: 'HIGH',
      code: 'LEADING_WILDCARD_LIKE',
      title: "Leading-wildcard LIKE '%...' breaks B-tree indexes",
      detail: 'A leading % wildcard forces a full table scan because standard B-tree indexes can only match prefixes.',
      fix: 'Use prefix matching (LIKE \'term%\'), Full-Text Search (tsvector / FTS5), or a PostgreSQL pg_trgm GIN index.',
    });
  }

  const isMutating = /^\s*(UPDATE|DELETE)\b/i.test(stripped);
  if (isMutating && !/\bWHERE\b/i.test(stripped)) {
    findings.push({
      severity: 'CRITICAL',
      code: 'MISSING_WHERE',
      title: 'UPDATE / DELETE statement without WHERE clause',
      detail: 'Executing UPDATE or DELETE without a WHERE predicate mutates or erases every row in the target table.',
      fix: 'Add an explicit WHERE primary-key/tenant predicate (and test with SELECT first).',
    });
  }

  if (/\bWHERE\b[\s\S]*?\b(?:LOWER|UPPER|YEAR|MONTH|DATE|SUBSTR|COALESCE)\s*\(\s*[A-Za-z0-9_."`]+\s*\)\s*=/i.test(stripped)) {
    findings.push({
      severity: 'WARN',
      code: 'NON_SARGABLE_WHERE',
      title: 'Non-SARGable function call on indexed column in WHERE',
      detail: 'Wrapping a column in LOWER()/YEAR()/DATE() prevents direct B-tree index lookup unless a matching expression index exists.',
      fix: 'Rewrite date filters as range predicates (>= / <) or add a functional/expression index.',
    });
  }

  if (/\bSELECT\b/i.test(stripped) && /\bFROM\b/i.test(stripped) && !/\bWHERE\b/i.test(stripped) && !/\bLIMIT\b/i.test(stripped)) {
    findings.push({
      severity: 'INFO',
      code: 'UNBOUNDED_SELECT',
      title: 'Unbounded SELECT (no WHERE and no LIMIT)',
      detail: 'Returns the entire table in one result set, which may spike latency on large tables.',
      fix: 'Add pagination (LIMIT / keyset cursor) or a WHERE filter.',
    });
  }

  // Extract primary table + alias map for index recommendations
  const aliasToTable = new Map();
  let primaryTable = '';
  const fromRe = /\b(?:FROM|JOIN|UPDATE|DELETE\s+FROM)\s+([`"\[\]A-Za-z0-9_.]+)(?:\s+(?:AS\s+)?([A-Za-z_][A-Za-z0-9_]*))?/gi;
  const reservedAliases = new Set(['WHERE', 'ON', 'SET', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'CROSS', 'JOIN', 'GROUP', 'ORDER', 'LIMIT', 'HAVING', 'VALUES']);
  let fm;
  while ((fm = fromRe.exec(stripped)) !== null) {
    const tbl = unquoteSqlName(fm[1]);
    if (!primaryTable) primaryTable = tbl;
    aliasToTable.set(tbl.toLowerCase(), tbl);
    if (fm[2] && !reservedAliases.has(fm[2].toUpperCase())) {
      aliasToTable.set(fm[2].toLowerCase(), tbl);
    }
  }

  const indexSuggestions = [];
  if (primaryTable) {
    const eqCols = [];
    const rangeCols = [];
    const sortCols = [];
    const seen = new Set();

    const whereMatch = stripped.match(/\bWHERE\b([\s\S]*?)(?:\bGROUP\s+BY\b|\bORDER\s+BY\b|\bLIMIT\b|;|$)/i);
    if (whereMatch) {
      const whereClause = whereMatch[1];
      for (const em of whereClause.matchAll(/(?:([A-Za-z_][A-Za-z0-9_]*)\.)?([`"]?[A-Za-z_][A-Za-z0-9_]*[`"]?)\s*(?:=|IN\s*\()/gi)) {
        const alias = (em[1] || '').toLowerCase();
        const tbl = alias ? aliasToTable.get(alias) || primaryTable : primaryTable;
        if (tbl.toLowerCase() !== primaryTable.toLowerCase()) continue;
        const col = unquoteSqlName(em[2]);
        if (!seen.has(col.toLowerCase())) {
          seen.add(col.toLowerCase());
          eqCols.push(col);
        }
      }
      for (const rm of whereClause.matchAll(/(?:([A-Za-z_][A-Za-z0-9_]*)\.)?([`"]?[A-Za-z_][A-Za-z0-9_]*[`"]?)\s*(?:>=|<=|<>|!=|>|<|BETWEEN\b)/gi)) {
        const alias = (rm[1] || '').toLowerCase();
        const tbl = alias ? aliasToTable.get(alias) || primaryTable : primaryTable;
        if (tbl.toLowerCase() !== primaryTable.toLowerCase()) continue;
        const col = unquoteSqlName(rm[2]);
        if (!seen.has(col.toLowerCase())) {
          seen.add(col.toLowerCase());
          rangeCols.push(col);
        }
      }
    }

    const orderMatch = stripped.match(/\bORDER\s+BY\b([\s\S]*?)(?:\bLIMIT\b|;|$)/i);
    if (orderMatch) {
      for (const part of orderMatch[1].split(',')) {
        const om = part.trim().match(/^(?:([A-Za-z_][A-Za-z0-9_]*)\.)?([`"]?[A-Za-z_][A-Za-z0-9_]*[`"]?)/);
        if (!om) continue;
        const alias = (om[1] || '').toLowerCase();
        const tbl = alias ? aliasToTable.get(alias) || primaryTable : primaryTable;
        if (tbl.toLowerCase() !== primaryTable.toLowerCase()) continue;
        const col = unquoteSqlName(om[2]);
        if (!seen.has(col.toLowerCase())) {
          seen.add(col.toLowerCase());
          sortCols.push(col);
        }
      }
    }

    // ESR rule: Equality -> Sort -> Range
    const orderedCols = [...eqCols, ...sortCols, ...rangeCols];
    if (orderedCols.length) {
      const idxName = `idx_${primaryTable.toLowerCase()}_${orderedCols.map((c) => c.toLowerCase()).join('_')}`.slice(0, 60);
      const colList = orderedCols.map((c) => quoteDialectId(c, dialect)).join(', ');
      indexSuggestions.push({
        table: primaryTable,
        columns: orderedCols,
        rule: 'ESR (Equality -> Sort -> Range)',
        ddl: `CREATE INDEX ${quoteDialectId(idxName, dialect)} ON ${quoteDialectId(primaryTable, dialect)} (${colList});`,
      });
    }

    // Also inspect JOIN ON columns for secondary tables
    for (const jm of stripped.matchAll(/\bON\s+([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)/gi)) {
      const pairs = [
        [aliasToTable.get(jm[1].toLowerCase()) || jm[1], jm[2]],
        [aliasToTable.get(jm[3].toLowerCase()) || jm[3], jm[4]],
      ];
      for (const [tbl, col] of pairs) {
        if (tbl.toLowerCase() === primaryTable.toLowerCase()) continue;
        if (indexSuggestions.some((s) => s.table.toLowerCase() === tbl.toLowerCase() && s.columns[0].toLowerCase() === col.toLowerCase())) continue;
        const idxName = `idx_${tbl.toLowerCase()}_${col.toLowerCase()}`.slice(0, 60);
        indexSuggestions.push({
          table: tbl,
          columns: [col],
          rule: 'JOIN key lookup',
          ddl: `CREATE INDEX ${quoteDialectId(idxName, dialect)} ON ${quoteDialectId(tbl, dialect)} (${quoteDialectId(col, dialect)});`,
        });
      }
    }
  }

  const md = [
    `### SQL Audit & Index Advisor (${dialect.toUpperCase()})`,
    transformed.notes.length ? `- **Dialect Notes**: ${transformed.notes.join(' ')}` : '- **Dialect Notes**: No dialect syntax rewrites needed.',
    '',
    '#### Anti-Pattern Audit',
    ...(findings.length
      ? findings.map((f) => `- **[${f.severity}] ${f.title}**: ${f.detail} _Fix_: ${f.fix}`)
      : ['- **[PASS]** No common SQL anti-patterns detected.']),
    '',
    '#### Recommended Indexes',
    ...(indexSuggestions.length
      ? indexSuggestions.map((s) => `- \`${s.ddl}\` _(${s.rule})_`)
      : ['- _No WHERE/JOIN/ORDER BY index candidates detected._']),
  ].join('\n');

  return {
    ok: true,
    error: '',
    targetDialect: dialect,
    formattedSql,
    dialectNotes: transformed.notes,
    findings,
    indexSuggestions,
    reportMarkdown: md,
  };
}

// ============================================================================
// 28. SVG Path Float Optimizer & Zero-JS CSS @keyframes Animator
// ============================================================================

function roundNumericStringsInAttr(str, precision, counter) {
  return String(str).replace(/-?\d*\.\d+/g, (numStr) => {
    const val = parseFloat(numStr);
    if (!Number.isFinite(val)) return numStr;
    const rounded = Number(val.toFixed(precision));
    const compact = String(rounded);
    if (compact !== numStr) counter.count += 1;
    return compact;
  });
}

const SVG_ANIMATION_PRESETS = {
  'stroke-draw': {
    css: `.nl-svg-anim path, .nl-svg-anim circle, .nl-svg-anim rect, .nl-svg-anim line, .nl-svg-anim polyline, .nl-svg-anim polygon { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: nl-draw 2.4s ease-in-out forwards; }
@keyframes nl-draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .nl-svg-anim * { animation: none !important; stroke-dashoffset: 0 !important; } }`,
  },
  pulse: {
    css: `.nl-svg-anim { transform-origin: center; animation: nl-pulse 2s ease-in-out infinite; }
@keyframes nl-pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.06); opacity: 0.85; } }
@media (prefers-reduced-motion: reduce) { .nl-svg-anim { animation: none !important; } }`,
  },
  float: {
    css: `.nl-svg-anim { animation: nl-float 3s ease-in-out infinite; }
@keyframes nl-float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
@media (prefers-reduced-motion: reduce) { .nl-svg-anim { animation: none !important; } }`,
  },
  spin: {
    css: `.nl-svg-anim { transform-origin: center; animation: nl-spin 6s linear infinite; }
@keyframes nl-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .nl-svg-anim { animation: none !important; } }`,
  },
  none: { css: '' },
};

/**
 * 28 (Tool #30). Optimizes SVG markup (strips editor bloat/comments/scripts, rounds path
 * floats), computes UTF-8 byte savings %, and injects zero-JS CSS @keyframes animations.
 */
export function optimizeSvgPathAndAnimate(svgText, preset = 'stroke-draw', precision = 2) {
  const raw = String(svgText ?? '').trim();
  const chosenPreset = Object.prototype.hasOwnProperty.call(SVG_ANIMATION_PRESETS, preset) ? preset : 'stroke-draw';
  const prec = Math.max(0, Math.min(4, parseInt(String(precision ?? 2), 10) || 2));

  if (!raw || !/<svg\b/i.test(raw)) {
    return {
      ok: false,
      error: 'Paste valid <svg>...</svg> markup to optimize and animate.',
      preset: chosenPreset,
      originalBytes: 0,
      optimizedBytes: 0,
      savedBytes: 0,
      savingsPct: 0,
      roundedFloatsCount: 0,
      strippedItems: [],
      optimizedSvg: '',
      animatedSvg: '',
      cssSnippet: '',
    };
  }

  const originalBytes = UTF8_ENC.encode(raw).length;
  const strippedItems = [];
  let svg = raw;

  const stripWithLog = (re, label) => {
    const before = svg;
    svg = svg.replace(re, '');
    if (svg !== before) strippedItems.push(label);
  };

  stripWithLog(/<\?xml[\s\S]*?\?>/gi, 'XML declaration');
  stripWithLog(/<!DOCTYPE[\s\S]*?>/gi, 'DOCTYPE');
  stripWithLog(/<!--[\s\S]*?-->/g, 'HTML/XML comments');
  stripWithLog(/<metadata\b[\s\S]*?<\/metadata>/gi, '<metadata> block');
  stripWithLog(/<script\b[\s\S]*?<\/script>/gi, '<script> tags (security strip)');
  stripWithLog(/<sodipodi:namedview\b[\s\S]*?(?:\/>|<\/sodipodi:namedview>)/gi, 'Sodipodi/Inkscape editor nodes');
  stripWithLog(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*')/gi, 'inline JS event handlers');
  stripWithLog(/\s+xmlns:(?:inkscape|sodipodi|sketch|serif|xlink)\s*=\s*"[^"]*"/gi, 'editor XML namespaces');
  stripWithLog(/\s+(?:inkscape|sodipodi|sketch):[a-zA-Z0-9_-]+\s*=\s*"[^"]*"/gi, 'editor attributes');
  stripWithLog(/\s+data-name\s*=\s*"[^"]*"/gi, 'data-name attributes');

  const floatCounter = { count: 0 };
  svg = svg.replace(
    /\b(d|points|viewBox|x|y|cx|cy|r|rx|ry|x1|y1|x2|y2|width|height|stroke-width)="([^"]+)"/gi,
    (_, attr, val) => `${attr}="${roundNumericStringsInAttr(val, prec, floatCounter)}"`
  );

  svg = svg
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .replace(/\s+\/>/g, '/>')
    .trim();

  const optimizedBytes = UTF8_ENC.encode(svg).length;
  const savedBytes = originalBytes - optimizedBytes;
  const savingsPct = originalBytes > 0 ? Number(((savedBytes / originalBytes) * 100).toFixed(1)) : 0;

  const cssSnippet = SVG_ANIMATION_PRESETS[chosenPreset].css;
  let animatedSvg = svg;
  if (cssSnippet) {
    if (/<svg\b[^>]*\bclass="/i.test(animatedSvg)) {
      animatedSvg = animatedSvg.replace(/(<svg\b[^>]*\bclass=")([^"]*)"/i, '$1$2 nl-svg-anim"');
    } else {
      animatedSvg = animatedSvg.replace(/<svg\b/i, '<svg class="nl-svg-anim"');
    }
    animatedSvg = animatedSvg.replace(/(<svg\b[^>]*>)/i, `$1<style>${cssSnippet}</style>`);
  }

  return {
    ok: true,
    error: '',
    preset: chosenPreset,
    originalBytes,
    optimizedBytes,
    savedBytes,
    savingsPct,
    roundedFloatsCount: floatCounter.count,
    strippedItems,
    optimizedSvg: svg,
    animatedSvg,
    cssSnippet,
  };
}

// ============================================================================
// 29. IPv4/IPv6 CIDR Breakdown & Largest-First VLSM Multi-Subnet Allocator
// ============================================================================

function parseIpv4ToUint32(ipStr) {
  const parts = String(ipStr ?? '').trim().split('.');
  if (parts.length !== 4) return null;
  let acc = 0;
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null;
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    acc = ((acc << 8) | n) >>> 0;
  }
  return acc >>> 0;
}

function uint32ToIpv4(num) {
  const n = num >>> 0;
  return `${(n >>> 24) & 255}.${(n >>> 16) & 255}.${(n >>> 8) & 255}.${n & 255}`;
}

function uint32ToBinaryDotted(num) {
  const n = num >>> 0;
  return [24, 16, 8, 0].map((shift) => ((n >>> shift) & 255).toString(2).padStart(8, '0')).join('.');
}

function classifyIpv4Scope(netInt) {
  const a = (netInt >>> 24) & 255;
  const b = (netInt >>> 16) & 255;
  const c = (netInt >>> 8) & 255;
  if (a === 10) return 'RFC 1918 Private (10.0.0.0/8)';
  if (a === 172 && b >= 16 && b <= 31) return 'RFC 1918 Private (172.16.0.0/12)';
  if (a === 192 && b === 168) return 'RFC 1918 Private (192.168.0.0/16)';
  if (a === 100 && b >= 64 && b <= 127) return 'RFC 6598 Shared CGNAT (100.64.0.0/10)';
  if (a === 127) return 'Loopback (127.0.0.0/8)';
  if (a === 169 && b === 254) return 'RFC 3927 Link-Local (169.254.0.0/16)';
  if ((a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113)) {
    return 'RFC 5737 Documentation (TEST-NET)';
  }
  if (a >= 224 && a <= 239) return 'Multicast (224.0.0.0/4)';
  if (a >= 240) return 'Reserved (240.0.0.0/4)';
  if (a === 0) return 'Current Network (0.0.0.0/8)';
  return 'Global Unicast (Public)';
}

function computeIpv4CidrInfo(cidrStr) {
  const m = String(cidrStr ?? '').trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})(?:\/(\d{1,2}))?$/);
  if (!m) return null;
  const ipInt = parseIpv4ToUint32(m[1]);
  if (ipInt === null) return null;
  const prefix = m[2] !== undefined ? Number(m[2]) : 32;
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;

  const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const netInt = (ipInt & maskInt) >>> 0;
  const bcastInt = (netInt | wildcardInt) >>> 0;
  const totalAddresses = Math.pow(2, 32 - prefix);

  let usableHosts;
  let firstInt;
  let lastInt;
  if (prefix === 32) {
    usableHosts = 1;
    firstInt = netInt;
    lastInt = netInt;
  } else if (prefix === 31) {
    usableHosts = 2;
    firstInt = netInt;
    lastInt = bcastInt;
  } else {
    usableHosts = Math.max(0, totalAddresses - 2);
    firstInt = (netInt + 1) >>> 0;
    lastInt = (bcastInt - 1) >>> 0;
  }

  return {
    version: 4,
    input: `${m[1]}/${prefix}`,
    cidr: `${uint32ToIpv4(netInt)}/${prefix}`,
    prefix,
    networkInt: netInt,
    broadcastInt: bcastInt,
    networkAddress: uint32ToIpv4(netInt),
    broadcastAddress: uint32ToIpv4(bcastInt),
    subnetMask: uint32ToIpv4(maskInt),
    wildcardMask: uint32ToIpv4(wildcardInt),
    firstUsable: uint32ToIpv4(firstInt),
    lastUsable: uint32ToIpv4(lastInt),
    totalAddresses,
    usableHosts,
    scope: classifyIpv4Scope(netInt),
    binaryIp: uint32ToBinaryDotted(ipInt),
    binaryMask: uint32ToBinaryDotted(maskInt),
    binaryNetwork: uint32ToBinaryDotted(netInt),
  };
}

function parseIpv6ToBigInt(addrStr) {
  const s = String(addrStr ?? '').trim().toLowerCase();
  if (!s || !s.includes(':')) return null;
  const doubleColonParts = s.split('::');
  if (doubleColonParts.length > 2) return null;

  let groups = [];
  if (doubleColonParts.length === 2) {
    const left = doubleColonParts[0] ? doubleColonParts[0].split(':') : [];
    const right = doubleColonParts[1] ? doubleColonParts[1].split(':') : [];
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    groups = [...left, ...Array(missing).fill('0'), ...right];
  } else {
    groups = s.split(':');
    if (groups.length !== 8) return null;
  }

  let acc = 0n;
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    acc = (acc << 16n) | BigInt(parseInt(g, 16));
  }
  return acc;
}

function bigIntToIpv6Full(val) {
  const groups = [];
  for (let i = 7; i >= 0; i -= 1) {
    const seg = Number((val >> BigInt(i * 16)) & 0xffffn);
    groups.push(seg.toString(16).padStart(4, '0'));
  }
  return groups.join(':');
}

function bigIntToIpv6Compressed(val) {
  const groups = [];
  for (let i = 7; i >= 0; i -= 1) {
    groups.push(Number((val >> BigInt(i * 16)) & 0xffffn).toString(16));
  }
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;
  for (let i = 0; i < 8; i += 1) {
    if (groups[i] === '0') {
      if (curStart === -1) curStart = i;
      curLen += 1;
      if (curLen > bestLen) {
        bestStart = curStart;
        bestLen = curLen;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }
  if (bestLen >= 2) {
    const left = groups.slice(0, bestStart).join(':');
    const right = groups.slice(bestStart + bestLen).join(':');
    return `${left}::${right}`;
  }
  return groups.join(':');
}

function classifyIpv6Scope(netVal) {
  const top32 = Number((netVal >> 96n) & 0xffffffffn);
  const top16 = Number((netVal >> 112n) & 0xffffn);
  if (top32 === 0x20010db8) return 'RFC 3849 Documentation (2001:db8::/32)';
  if (netVal === 1n) return 'Loopback (::1/128)';
  if ((top16 & 0xfe00) === 0xfc00) return 'RFC 4193 Unique Local (fc00::/7)';
  if ((top16 & 0xffc0) === 0xfe80) return 'Link-Local Unicast (fe80::/10)';
  if ((top16 & 0xff00) === 0xff00) return 'Multicast (ff00::/8)';
  if ((top16 & 0xe000) === 0x2000) return 'Global Unicast (2000::/3)';
  return 'Reserved / Special IPv6';
}

function computeIpv6CidrInfo(cidrStr) {
  const m = String(cidrStr ?? '').trim().match(/^([0-9a-fA-F:]+)(?:\/(\d{1,3}))?$/);
  if (!m) return null;
  const ipVal = parseIpv6ToBigInt(m[1]);
  if (ipVal === null) return null;
  const prefix = m[2] !== undefined ? Number(m[2]) : 128;
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) return null;

  const fullMask = (1n << 128n) - 1n;
  const hostBits = BigInt(128 - prefix);
  const mask = prefix === 0 ? 0n : (fullMask ^ ((1n << hostBits) - 1n));
  const netVal = ipVal & mask;
  const endVal = netVal | ((1n << hostBits) - 1n);
  const totalAddresses = (1n << hostBits).toString();
  const slash64Count = prefix <= 64 ? (1n << BigInt(64 - prefix)).toString() : '0';

  return {
    version: 6,
    input: `${m[1]}/${prefix}`,
    cidr: `${bigIntToIpv6Compressed(netVal)}/${prefix}`,
    prefix,
    networkAddress: bigIntToIpv6Compressed(netVal),
    networkExpanded: bigIntToIpv6Full(netVal),
    broadcastAddress: bigIntToIpv6Compressed(endVal),
    lastAddressExpanded: bigIntToIpv6Full(endVal),
    subnetMask: bigIntToIpv6Full(mask),
    wildcardMask: bigIntToIpv6Full(fullMask ^ mask),
    firstUsable: bigIntToIpv6Compressed(netVal),
    lastUsable: bigIntToIpv6Compressed(endVal),
    totalAddresses,
    usableHosts: totalAddresses,
    slash64Count,
    scope: classifyIpv6Scope(netVal),
  };
}

function decomposeRangeToCidrs(startInt, endInt) {
  const blocks = [];
  let cur = startInt;
  while (cur <= endInt) {
    let maxAlignBits = 0;
    while (maxAlignBits < 32 && ((cur >>> maxAlignBits) & 1) === 0) {
      maxAlignBits += 1;
    }
    const remaining = endInt - cur + 1;
    let maxSizeBits = Math.floor(Math.log2(remaining));
    const bits = Math.min(maxAlignBits, maxSizeBits);
    const size = Math.pow(2, bits);
    const prefix = 32 - bits;
    blocks.push({
      cidr: `${uint32ToIpv4(cur)}/${prefix}`,
      addresses: size,
    });
    cur += size;
  }
  return blocks;
}

/**
 * 29 (Tool #31). IPv4/IPv6 CIDR network/broadcast/usable/mask breakdown +
 * optimal largest-first IPv4 VLSM multi-subnet allocator with Terraform HCL export.
 */
export function calculateCidrAndVlsmOffline(cidrOrSpec, mode = 'auto') {
  const raw = String(cidrOrSpec ?? '').trim();
  const reqMode = ['auto', 'cidr', 'vlsm'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Enter an IPv4/IPv6 CIDR (e.g. 10.20.0.0/22) or a VLSM subnet plan.',
      mode: reqMode,
      version: 4,
      cidrInfo: null,
      baseCidr: '',
      allocations: [],
      remainingBlocks: [],
      stats: null,
      markdownTable: '',
      terraformSnippet: '',
      reportMarkdown: '',
    };
  }

  const lines = raw
    .replace(/\r\n/g, '\n')
    .split(/\n|;/)
    .map((l) => l.replace(/(?:#|\/\/).*$/, '').trim())
    .filter(Boolean);

  const looksLikeVlsm =
    reqMode === 'vlsm' ||
    (reqMode === 'auto' && lines.length > 1);

  if (!looksLikeVlsm) {
    const target = lines[0];
    if (target.includes(':')) {
      const info6 = computeIpv6CidrInfo(target);
      if (!info6) {
        return {
          ok: false,
          error: `Invalid IPv6 CIDR notation: "${target}". Expected e.g. 2001:db8:abcd::/48.`,
          mode: 'cidr',
          version: 6,
          cidrInfo: null,
          baseCidr: '',
          allocations: [],
          remainingBlocks: [],
          stats: null,
          markdownTable: '',
          terraformSnippet: '',
          reportMarkdown: '',
        };
      }
      const md = [
        `### IPv6 CIDR Breakdown (\`${info6.cidr}\`)`,
        '',
        '| Field | Value |',
        '| --- | --- |',
        `| Canonical CIDR | \`${info6.cidr}\` |`,
        `| Network Expanded | \`${info6.networkExpanded}\` |`,
        `| Last Address | \`${info6.broadcastAddress}\` |`,
        `| Prefix Mask | \`${info6.subnetMask}\` |`,
        `| Total Addresses | \`${info6.totalAddresses}\` |`,
        `| /64 Subnets | \`${info6.slash64Count}\` |`,
        `| Scope | ${info6.scope} |`,
      ].join('\n');
      return {
        ok: true,
        error: '',
        mode: 'cidr',
        version: 6,
        cidrInfo: info6,
        baseCidr: info6.cidr,
        allocations: [],
        remainingBlocks: [],
        stats: { totalAddresses: info6.totalAddresses, usableHosts: info6.usableHosts, slash64Count: info6.slash64Count },
        markdownTable: md,
        terraformSnippet: `locals {\n  ipv6_cidr = "${info6.cidr}"\n}`,
        reportMarkdown: md,
      };
    }

    const info4 = computeIpv4CidrInfo(target);
    if (!info4) {
      return {
        ok: false,
        error: `Invalid IPv4 CIDR notation: "${target}". Expected e.g. 10.20.30.40/24.`,
        mode: 'cidr',
        version: 4,
        cidrInfo: null,
        baseCidr: '',
        allocations: [],
        remainingBlocks: [],
        stats: null,
        markdownTable: '',
        terraformSnippet: '',
        reportMarkdown: '',
      };
    }

    const md = [
      `### IPv4 CIDR Breakdown (\`${info4.cidr}\`)`,
      '',
      '| Field | Value |',
      '| --- | --- |',
      `| Canonical CIDR | \`${info4.cidr}\` |`,
      `| Network Address | \`${info4.networkAddress}\` |`,
      `| Broadcast Address | \`${info4.broadcastAddress}\` |`,
      `| Subnet Mask | \`${info4.subnetMask}\` |`,
      `| Wildcard Mask | \`${info4.wildcardMask}\` |`,
      `| Usable Host Range | \`${info4.firstUsable}\` – \`${info4.lastUsable}\` |`,
      `| Total / Usable Hosts | ${info4.totalAddresses} / ${info4.usableHosts} |`,
      `| Address Scope | ${info4.scope} |`,
      `| Binary Network | \`${info4.binaryNetwork}\` |`,
      `| Binary Mask | \`${info4.binaryMask}\` |`,
    ].join('\n');

    return {
      ok: true,
      error: '',
      mode: 'cidr',
      version: 4,
      cidrInfo: info4,
      baseCidr: info4.cidr,
      allocations: [],
      remainingBlocks: [],
      stats: { totalAddresses: info4.totalAddresses, usableHosts: info4.usableHosts },
      markdownTable: md,
      terraformSnippet: `resource "aws_vpc" "main" {\n  cidr_block = "${info4.cidr}"\n}`,
      reportMarkdown: md,
    };
  }

  // VLSM Mode (IPv4 largest-first multi-subnet allocator)
  let baseInfo = null;
  const requests = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const baseMatch = line.match(/^(?:base|vpc|network)?\s*[:=]?\s*(\d{1,3}(?:\.\d{1,3}){3}\/\d{1,2})$/i);
    if (baseMatch && !baseInfo) {
      baseInfo = computeIpv4CidrInfo(baseMatch[1]);
      if (!baseInfo) {
        return {
          ok: false,
          error: `Invalid base IPv4 CIDR: "${baseMatch[1]}".`,
          mode: 'vlsm',
          version: 4,
          cidrInfo: null,
          baseCidr: '',
          allocations: [],
          remainingBlocks: [],
          stats: null,
          markdownTable: '',
          terraformSnippet: '',
          reportMarkdown: '',
        };
      }
      continue;
    }

    const reqMatch = line.match(/^([A-Za-z0-9 _.-]+?)\s*(?:[:=,]\s*|\s+)(\d+)\s*(?:hosts?)?$/i);
    if (reqMatch) {
      const requestedHosts = parseInt(reqMatch[2], 10);
      if (requestedHosts >= 1) {
        requests.push({ name: reqMatch[1].trim(), requestedHosts, origIdx: requests.length });
        continue;
      }
    }
    const bareNum = line.match(/^(\d+)\s*(?:hosts?)?$/i);
    if (bareNum) {
      const requestedHosts = parseInt(bareNum[1], 10);
      if (requestedHosts >= 1) {
        requests.push({ name: `Subnet-${requests.length + 1}`, requestedHosts, origIdx: requests.length });
      }
    }
  }

  if (!baseInfo) {
    return {
      ok: false,
      error: 'Provide a base IPv4 CIDR on the first line (e.g. 10.10.0.0/22) followed by subnet host counts (e.g. App: 120).',
      mode: 'vlsm',
      version: 4,
      cidrInfo: null,
      baseCidr: '',
      allocations: [],
      remainingBlocks: [],
      stats: null,
      markdownTable: '',
      terraformSnippet: '',
      reportMarkdown: '',
    };
  }
  if (!requests.length) {
    return {
      ok: false,
      error: 'Add at least one subnet requirement line (e.g. "Engineering: 120" or "DMZ: 25").',
      mode: 'vlsm',
      version: 4,
      cidrInfo: baseInfo,
      baseCidr: baseInfo.cidr,
      allocations: [],
      remainingBlocks: [],
      stats: null,
      markdownTable: '',
      terraformSnippet: '',
      reportMarkdown: '',
    };
  }

  // Largest-first sorting guarantees tightest CIDR-aligned packing without fragmentation
  const sorted = [...requests].sort((a, b) => (b.requestedHosts - a.requestedHosts) || (a.origIdx - b.origIdx));
  const allocations = [];
  let cursor = baseInfo.networkInt;
  const baseEnd = baseInfo.broadcastInt;
  let totalAllocated = 0;
  let totalRequested = 0;

  for (const req of sorted) {
    let hostBits = 2;
    while (hostBits <= 30 && Math.pow(2, hostBits) - 2 < req.requestedHosts) {
      hostBits += 1;
    }
    const prefix = 32 - hostBits;
    const blockSize = Math.pow(2, hostBits);
    const usableHosts = blockSize - 2;
    if (cursor % blockSize !== 0) {
      cursor = Math.ceil(cursor / blockSize) * blockSize;
    }
    const subnetEnd = cursor + blockSize - 1;
    if (subnetEnd > baseEnd) {
      return {
        ok: false,
        error: `Capacity exceeded inside ${baseInfo.cidr}: "${req.name}" needs /${prefix} (${blockSize} IPs), exceeding ${baseInfo.broadcastAddress}.`,
        mode: 'vlsm',
        version: 4,
        cidrInfo: baseInfo,
        baseCidr: baseInfo.cidr,
        allocations,
        remainingBlocks: cursor <= baseEnd ? decomposeRangeToCidrs(cursor, baseEnd) : [],
        stats: {
          subnetCount: allocations.length,
          totalCapacity: baseInfo.totalAddresses,
          totalAllocated,
          totalRemaining: Math.max(0, baseInfo.totalAddresses - totalAllocated),
          utilizationPct: Number(((totalAllocated / baseInfo.totalAddresses) * 100).toFixed(1)),
        },
        markdownTable: '',
        terraformSnippet: '',
        reportMarkdown: '',
      };
    }

    const maskInt = (0xffffffff << hostBits) >>> 0;
    const wastedHosts = usableHosts - req.requestedHosts;
    const utilizationPct = Number(((req.requestedHosts / usableHosts) * 100).toFixed(1));
    allocations.push({
      name: req.name,
      requestedHosts: req.requestedHosts,
      allocatedCidr: `${uint32ToIpv4(cursor)}/${prefix}`,
      networkAddress: uint32ToIpv4(cursor),
      broadcastAddress: uint32ToIpv4(subnetEnd),
      firstUsable: uint32ToIpv4((cursor + 1) >>> 0),
      lastUsable: uint32ToIpv4((subnetEnd - 1) >>> 0),
      subnetMask: uint32ToIpv4(maskInt),
      prefix,
      totalAddresses: blockSize,
      usableHosts,
      wastedHosts,
      utilizationPct,
    });
    totalAllocated += blockSize;
    totalRequested += req.requestedHosts;
    cursor = subnetEnd + 1;
  }

  const remainingBlocks = cursor <= baseEnd ? decomposeRangeToCidrs(cursor, baseEnd) : [];
  const totalRemaining = baseInfo.totalAddresses - totalAllocated;
  const stats = {
    subnetCount: allocations.length,
    totalRequestedHosts: totalRequested,
    totalCapacity: baseInfo.totalAddresses,
    totalAllocated,
    totalRemaining,
    utilizationPct: Number(((totalAllocated / baseInfo.totalAddresses) * 100).toFixed(1)),
  };

  const mdLines = [
    `### VLSM Allocation Plan for \`${baseInfo.cidr}\` (${stats.utilizationPct}% allocated, ${totalRemaining} IPs free)`,
    '',
    '| Subnet | Needed | Allocated CIDR | Mask | Usable Range | Usable | Util % |',
    '| --- | ---: | --- | --- | --- | ---: | ---: |',
    ...allocations.map(
      (a) =>
        `| ${escapeMdCell(a.name)} | ${a.requestedHosts} | \`${a.allocatedCidr}\` | \`${a.subnetMask}\` | \`${a.firstUsable}\` – \`${a.lastUsable}\` | ${a.usableHosts} | ${a.utilizationPct}% |`
    ),
  ];
  if (remainingBlocks.length) {
    mdLines.push('', `**Free Remaining CIDR Blocks**: ${remainingBlocks.map((b) => `\`${b.cidr}\` (${b.addresses} IPs)`).join(', ')}`);
  }
  const markdownTable = mdLines.join('\n');

  const hclLines = [
    `# Generated offline by Nana Studio NetLoom VLSM Planner (${baseInfo.cidr})`,
    'locals {',
    `  vpc_cidr = "${baseInfo.cidr}"`,
    '  subnets = {',
    ...allocations.map((a) => {
      const key = a.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'subnet';
      return `    ${key} = "${a.allocatedCidr}" # ${a.requestedHosts} needed / ${a.usableHosts} usable`;
    }),
    '  }',
    '}',
  ];
  const terraformSnippet = hclLines.join('\n');

  return {
    ok: true,
    error: '',
    mode: 'vlsm',
    version: 4,
    cidrInfo: baseInfo,
    baseCidr: baseInfo.cidr,
    allocations,
    remainingBlocks,
    stats,
    markdownTable,
    terraformSnippet,
    reportMarkdown: markdownTable,
  };
}

// ============================================================================
// 30. Dijkstra Shortest Path & 0/1 Knapsack DP Table + XML-Escaped SVG Trace
// ============================================================================

function renderDijkstraSvg(nodes, edges, directed, source, target, path, distances) {
  // Assign BFS layers from source so graph flows cleanly left-to-right
  const adj = new Map(nodes.map((n) => [n, []]));
  for (const e of edges) {
    adj.get(e.from)?.push(e.to);
    if (!directed) adj.get(e.to)?.push(e.from);
  }
  const depth = new Map();
  if (source && adj.has(source)) {
    const q = [source];
    depth.set(source, 0);
    while (q.length) {
      const u = q.shift();
      for (const v of adj.get(u) || []) {
        if (!depth.has(v)) {
          depth.set(v, depth.get(u) + 1);
          q.push(v);
        }
      }
    }
  }
  const maxReachableLayer = depth.size ? Math.max(...depth.values()) : 0;
  for (const n of nodes) {
    if (!depth.has(n)) depth.set(n, maxReachableLayer + 1);
  }

  const layers = new Map();
  for (const n of nodes) {
    const l = depth.get(n);
    if (!layers.has(l)) layers.set(l, []);
    layers.get(l).push(n);
  }
  const layerKeys = [...layers.keys()].sort((a, b) => a - b);
  const maxPerLayer = Math.max(1, ...layerKeys.map((k) => layers.get(k).length));

  const colGap = 150;
  const rowGap = 92;
  const padX = 72;
  const padY = 66;
  const width = Math.max(540, padX * 2 + Math.max(0, layerKeys.length - 1) * colGap);
  const height = Math.max(250, padY * 2 + Math.max(0, maxPerLayer - 1) * rowGap + 24);

  const pos = new Map();
  layerKeys.forEach((lk, ci) => {
    const group = layers.get(lk);
    const colH = (group.length - 1) * rowGap;
    const startY = (height - 24 - colH) / 2;
    group.forEach((n, ri) => {
      pos.set(n, { x: Math.round(padX + ci * colGap), y: Math.round(startY + ri * rowGap) });
    });
  });

  const pathNodes = new Set(path);
  const pathEdges = new Set();
  for (let i = 0; i + 1 < path.length; i += 1) {
    pathEdges.add(`${path[i]}->${path[i + 1]}`);
    if (!directed) pathEdges.add(`${path[i + 1]}->${path[i]}`);
  }

  const edgeSvg = [];
  const r = 22;
  edges.forEach((e, idx) => {
    const p1 = pos.get(e.from);
    const p2 = pos.get(e.to);
    if (!p1 || !p2) return;
    const isPath = pathEdges.has(`${e.from}->${e.to}`);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const x1 = Number((p1.x + ux * r).toFixed(1));
    const y1 = Number((p1.y + uy * r).toFixed(1));
    const x2 = Number((p2.x - ux * (r + (directed ? 5 : 0))).toFixed(1));
    const y2 = Number((p2.y - uy * (r + (directed ? 5 : 0))).toFixed(1));
    const bend = (idx % 2 === 0 ? 1 : -1) * (p1.y === p2.y && Math.abs(dx) > colGap + 10 ? 28 : 10);
    const mx = Number(((x1 + x2) / 2 - uy * bend).toFixed(1));
    const my = Number(((y1 + y2) / 2 + ux * bend).toFixed(1));
    const stroke = isPath ? '#059669' : '#94a3b8';
    const sw = isPath ? '3.5' : '1.8';
    const marker = directed ? (isPath ? ' marker-end="url(#alg-arrow-hi)"' : ' marker-end="url(#alg-arrow)"') : '';
    edgeSvg.push(
      `  <path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${sw}"${marker} />`,
      `  <rect x="${Math.round(mx - 14)}" y="${Math.round(my - 10)}" width="28" height="18" rx="6" fill="${isPath ? '#ecfdf5' : '#ffffff'}" stroke="${stroke}" stroke-width="1" />`,
      `  <text x="${Math.round(mx)}" y="${Math.round(my + 3)}" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace,Consolas,monospace" fill="${isPath ? '#047857' : '#334155'}">${escapeHtml(String(e.weight))}</text>`
    );
  });

  const nodeSvg = [];
  for (const n of nodes) {
    const p = pos.get(n);
    const isSrc = n === source;
    const isTgt = n === target;
    const inPath = pathNodes.has(n);
    const dVal = distances[n];
    const dLabel = Number.isFinite(dVal) ? `d=${dVal}` : 'd=inf';
    const fill = isSrc ? '#4f46e5' : isTgt && inPath ? '#059669' : inPath ? '#ecfdf5' : '#ffffff';
    const stroke = isSrc ? '#3730a3' : inPath ? '#059669' : '#cbd5e1';
    const textFill = isSrc || (isTgt && inPath) ? '#ffffff' : '#0f172a';
    const shortLbl = n.length > 6 ? n.slice(0, 5) + '…' : n;
    nodeSvg.push(
      `  <g class="alg-node">`,
      `    <circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${inPath ? '2.8' : '1.8'}" />`,
      `    <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="${textFill}">${escapeHtml(shortLbl)}</text>`,
      `    <text x="${p.x}" y="${p.y + r + 14}" text-anchor="middle" font-size="10" font-weight="600" font-family="ui-monospace,Consolas,monospace" fill="#475569">${escapeHtml(dLabel)}</text>`,
      `  </g>`
    );
  }

  const banner = path.length
    ? `Shortest Path: ${path.join(' -> ')} (cost = ${distances[target]})`
    : `Target "${target}" unreachable from "${source}"`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Dijkstra Shortest Path Trace">`,
    `  <defs>`,
    `    <marker id="alg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" /></marker>`,
    `    <marker id="alg-arrow-hi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" /></marker>`,
    `  </defs>`,
    `  <rect width="${width}" height="${height}" fill="#f8fafc" rx="12" />`,
    `  <text x="16" y="24" font-size="12" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">${escapeHtml(banner)}</text>`,
    ...edgeSvg,
    ...nodeSvg,
    `</svg>`,
  ].join('\n');
}

function renderKnapsackDpSvg(items, capacity, dpTable, backtrackCells, maxValue, selectedItems) {
  const showCols = Math.min(capacity + 1, 21);
  const colStep = capacity + 1 <= 21 ? 1 : Math.ceil((capacity + 1) / 20);
  const visibleW = [];
  for (let w = 0; w <= capacity; w += colStep) visibleW.push(w);
  if (visibleW[visibleW.length - 1] !== capacity) visibleW.push(capacity);

  const labelW = 152;
  const cellW = Math.max(34, Math.min(48, Math.floor(540 / Math.max(1, visibleW.length))));
  const cellH = 30;
  const topPad = 56;
  const botPad = 36;
  const width = labelW + visibleW.length * cellW + 24;
  const height = topPad + (items.length + 1) * cellH + botPad;

  const btMap = new Map();
  for (const c of backtrackCells) {
    btMap.set(`${c.i}:${c.w}`, c.action);
  }

  const cellsSvg = [];
  // Column headers
  visibleW.forEach((w, ci) => {
    const x = labelW + ci * cellW;
    cellsSvg.push(
      `  <text x="${x + cellW / 2}" y="${topPad - 10}" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace,Consolas,monospace" fill="#475569">W=${w}</text>`
    );
  });

  for (let i = 0; i <= items.length; i += 1) {
    const y = topPad + i * cellH;
    const rowTitle = i === 0 ? '0: (empty)' : `${i}: ${items[i - 1].name} (w=${items[i - 1].weight},v=${items[i - 1].value})`;
    const shortRow = rowTitle.length > 21 ? rowTitle.slice(0, 20) + '…' : rowTitle;
    cellsSvg.push(
      `  <text x="12" y="${y + 19}" font-size="11" font-weight="600" font-family="ui-monospace,Consolas,monospace" fill="#0f172a">${escapeHtml(shortRow)}</text>`
    );
    visibleW.forEach((w, ci) => {
      const x = labelW + ci * cellW;
      const val = dpTable[i][w];
      const act = btMap.get(`${i}:${w}`);
      const isOpt = i === items.length && w === capacity;
      const fill = isOpt ? '#059669' : act === 'take' ? '#eef2ff' : act === 'skip' ? '#f1f5f9' : '#ffffff';
      const stroke = isOpt ? '#047857' : act === 'take' ? '#4f46e5' : '#e2e8f0';
      const fg = isOpt ? '#ffffff' : act === 'take' ? '#3730a3' : '#334155';
      cellsSvg.push(
        `  <rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${act || isOpt ? '1.8' : '1'}" />`,
        `  <text x="${x + (cellW - 2) / 2}" y="${y + 18}" text-anchor="middle" font-size="11" font-weight="${act || isOpt ? '700' : '500'}" font-family="ui-monospace,Consolas,monospace" fill="${fg}">${val}</text>`
      );
    });
  }

  const selText = selectedItems.length
    ? `Optimal Value = ${maxValue} | Picked: ${selectedItems.map((it) => it.name).join(', ')}`
    : `Optimal Value = ${maxValue} | Picked: (none)`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="0/1 Knapsack DP Table Trace">`,
    `  <rect width="${width}" height="${height}" fill="#f8fafc" rx="12" />`,
    `  <text x="12" y="24" font-size="12" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">${escapeHtml(`0/1 Knapsack DP Table (Capacity = ${capacity}, Items = ${items.length})`)}</text>`,
    ...cellsSvg,
    `  <text x="12" y="${height - 12}" font-size="11" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#047857">${escapeHtml(selText)}</text>`,
    `</svg>`,
  ].join('\n');
}

/**
 * 30 (Tool #32). Computes Dijkstra shortest path OR 0/1 Knapsack DP table +
 * crisp XML-escaped inline SVG trace -> funnels to AlgoLoom Studio.
 */
export function runShortestPathAndKnapsackDemo(inputText, mode = 'auto') {
  const raw = String(inputText ?? '').trim();
  const reqMode = ['auto', 'dijkstra', 'knapsack'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Enter a weighted graph (e.g. A -> B : 4) for Dijkstra or capacity + items for 0/1 Knapsack.',
      mode: reqMode,
      dijkstra: null,
      knapsack: null,
      markdownReport: '',
      svg: '',
    };
  }

  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.replace(/(?:#|\/\/).*$/, '').trim())
    .filter(Boolean);

  const looksKnapsack =
    reqMode === 'knapsack' ||
    (reqMode === 'auto' && lines.some((l) => /^(?:capacity|cap|W)\s*[:=]/i.test(l) || /\bw\s*=\s*\d+/i.test(l)));

  if (!looksKnapsack) {
    // Dijkstra mode
    let source = '';
    let target = '';
    let explicitDirected = null;
    let sawUndirectedEdge = false;
    let sawDirectedEdge = false;
    const edges = [];
    const nodeOrder = [];
    const addNode = (id) => {
      if (!nodeOrder.includes(id)) nodeOrder.push(id);
    };

    for (const line of lines) {
      const srcM = line.match(/^(?:source|start)\s*[:=]\s*(\S+)$/i);
      if (srcM) {
        source = srcM[1];
        addNode(source);
        continue;
      }
      const tgtM = line.match(/^(?:target|end|goal)\s*[:=]\s*(\S+)$/i);
      if (tgtM) {
        target = tgtM[1];
        addNode(target);
        continue;
      }
      const dirM = line.match(/^directed\s*[:=]\s*(true|false)$/i);
      if (dirM) {
        explicitDirected = dirM[1].toLowerCase() === 'true';
        continue;
      }
      const arrowM = line.match(/^([A-Za-z0-9_.-]+)\s*(->|<->|--|-)\s*([A-Za-z0-9_.-]+)\s*(?:[:=,]\s*|\s+)(-?\d+(?:\.\d+)?)$/);
      if (arrowM) {
        const from = arrowM[1];
        const op = arrowM[2];
        const to = arrowM[3];
        const weight = Number(arrowM[4]);
        if (weight < 0) {
          return {
            ok: false,
            error: `Negative edge weight (${from} ${op} ${to}: ${weight}) is unsupported by Dijkstra. Use Bellman-Ford in AlgoLoom Studio.`,
            mode: 'dijkstra',
            dijkstra: null,
            knapsack: null,
            markdownReport: '',
            svg: '',
          };
        }
        if (op === '->') sawDirectedEdge = true;
        else sawUndirectedEdge = true;
        addNode(from);
        addNode(to);
        edges.push({ from, to, weight });
        continue;
      }
      const tupleM = line.match(/^([A-Za-z0-9_.-]+)\s*[,\s]\s*([A-Za-z0-9_.-]+)\s*[,\s]\s*(-?\d+(?:\.\d+)?)$/);
      if (tupleM) {
        const from = tupleM[1];
        const to = tupleM[2];
        const weight = Number(tupleM[3]);
        if (weight < 0) {
          return {
            ok: false,
            error: `Negative edge weight (${from} -> ${to}: ${weight}) is unsupported by Dijkstra.`,
            mode: 'dijkstra',
            dijkstra: null,
            knapsack: null,
            markdownReport: '',
            svg: '',
          };
        }
        addNode(from);
        addNode(to);
        edges.push({ from, to, weight });
      }
    }

    if (!edges.length) {
      return {
        ok: false,
        error: 'No valid weighted edges parsed. Example: "A -> B : 4" or "A -- B : 3".',
        mode: 'dijkstra',
        dijkstra: null,
        knapsack: null,
        markdownReport: '',
        svg: '',
      };
    }

    const directed = explicitDirected !== null ? explicitDirected : !(sawUndirectedEdge && !sawDirectedEdge);
    if (!source) source = nodeOrder[0];
    if (!target) target = nodeOrder[nodeOrder.length - 1];
    addNode(source);
    addNode(target);

    const adj = new Map(nodeOrder.map((n) => [n, []]));
    for (const e of edges) {
      adj.get(e.from).push({ to: e.to, weight: e.weight });
      if (!directed) adj.get(e.to).push({ to: e.from, weight: e.weight });
    }

    const dist = {};
    const prev = {};
    const visited = new Set();
    for (const n of nodeOrder) {
      dist[n] = Infinity;
      prev[n] = null;
    }
    dist[source] = 0;

    const steps = [];
    for (let iter = 0; iter < nodeOrder.length; iter += 1) {
      let bestNode = null;
      let bestDist = Infinity;
      for (const n of nodeOrder) {
        if (visited.has(n)) continue;
        if (dist[n] < bestDist || (dist[n] === bestDist && bestNode !== null && n < bestNode)) {
          bestDist = dist[n];
          bestNode = n;
        }
      }
      if (bestNode === null || !Number.isFinite(bestDist)) break;
      visited.add(bestNode);
      const relaxed = [];
      for (const edge of adj.get(bestNode) || []) {
        if (visited.has(edge.to)) continue;
        const cand = Number((bestDist + edge.weight).toFixed(6));
        if (cand < dist[edge.to]) {
          relaxed.push({ to: edge.to, oldDist: dist[edge.to], newDist: cand });
          dist[edge.to] = cand;
          prev[edge.to] = bestNode;
        }
      }
      steps.push({
        step: steps.length + 1,
        settledNode: bestNode,
        distance: bestDist,
        relaxedEdges: relaxed,
        distancesSnapshot: { ...dist },
      });
    }

    const reachable = Number.isFinite(dist[target]);
    const path = [];
    if (reachable) {
      let cur = target;
      while (cur !== null) {
        path.unshift(cur);
        cur = prev[cur];
      }
    }

    const svg = renderDijkstraSvg(nodeOrder, edges, directed, source, target, path, dist);
    const mdLines = [
      `### Dijkstra Shortest Path (${directed ? 'Directed' : 'Undirected'} Graph)`,
      `- **Source**: \`${source}\` | **Target**: \`${target}\``,
      reachable
        ? `- **Shortest Path**: \`${path.join(' -> ')}\` (**Total Cost**: \`${dist[target]}\`)`
        : `- **Result**: Target \`${target}\` is unreachable from \`${source}\`.`,
      '',
      '#### Step-by-Step Relaxation Trace',
      '| Step | Settled Node | Dist | Relaxed Neighbors |',
      '| ---: | --- | ---: | --- |',
      ...steps.map((s) => {
        const relStr = s.relaxedEdges.length
          ? s.relaxedEdges.map((r) => `${r.to}: ${Number.isFinite(r.oldDist) ? r.oldDist : 'inf'} -> ${r.newDist}`).join(', ')
          : '_(none)_';
        return `| ${s.step} | \`${escapeMdCell(s.settledNode)}\` | ${s.distance} | ${escapeMdCell(relStr)} |`;
      }),
    ];

    return {
      ok: true,
      error: '',
      mode: 'dijkstra',
      dijkstra: {
        source,
        target,
        directed,
        reachable,
        totalCost: reachable ? dist[target] : Infinity,
        path,
        distances: dist,
        steps,
        nodes: nodeOrder,
        edges,
      },
      knapsack: null,
      markdownReport: mdLines.join('\n'),
      svg,
    };
  }

  // 0/1 Knapsack DP mode
  let capacity = 0;
  const items = [];
  for (const line of lines) {
    const capM = line.match(/^(?:capacity|cap|W)\s*[:=]\s*(\d+)$/i);
    if (capM) {
      capacity = parseInt(capM[1], 10);
      continue;
    }
    const namedM = line.match(/^([^,:=]+?)\s*[,:=]\s*(?:w(?:eight)?\s*[:=]\s*)(\d+)\s*[,\s]+\s*(?:v(?:alue)?\s*[:=]\s*)(\d+)$/i);
    if (namedM) {
      items.push({ name: namedM[1].trim(), weight: parseInt(namedM[2], 10), value: parseInt(namedM[3], 10) });
      continue;
    }
    const tripleM = line.match(/^([^,:\s][^,:]*?)\s*(?:[:,]\s*|\s+)(\d+)\s*[,\s]\s*(\d+)$/);
    if (tripleM) {
      items.push({ name: tripleM[1].trim(), weight: parseInt(tripleM[2], 10), value: parseInt(tripleM[3], 10) });
    }
  }

  if (capacity < 1 || capacity > 200) {
    return {
      ok: false,
      error: 'Provide an integer knapsack capacity between 1 and 200 (e.g. "capacity: 7").',
      mode: 'knapsack',
      dijkstra: null,
      knapsack: null,
      markdownReport: '',
      svg: '',
    };
  }
  if (!items.length || items.length > 50) {
    return {
      ok: false,
      error: 'Provide between 1 and 50 items (e.g. "Laptop, w=3, v=40" or "Gem 2 15").',
      mode: 'knapsack',
      dijkstra: null,
      knapsack: null,
      markdownReport: '',
      svg: '',
    };
  }
  if (items.some((it) => it.weight < 1 || it.value < 0)) {
    return {
      ok: false,
      error: 'Item weights must be >= 1 and values must be >= 0.',
      mode: 'knapsack',
      dijkstra: null,
      knapsack: null,
      markdownReport: '',
      svg: '',
    };
  }

  const n = items.length;
  const dpTable = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));
  const take = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(false));

  for (let i = 1; i <= n; i += 1) {
    const { weight, value } = items[i - 1];
    for (let w = 0; w <= capacity; w += 1) {
      let best = dpTable[i - 1][w];
      if (weight <= w) {
        const cand = dpTable[i - 1][w - weight] + value;
        if (cand > best) {
          best = cand;
          take[i][w] = true;
        }
      }
      dpTable[i][w] = best;
    }
  }

  const selectedItems = [];
  const backtrackCells = [];
  let remW = capacity;
  for (let i = n; i >= 1; i -= 1) {
    if (take[i][remW]) {
      backtrackCells.push({ i, w: remW, action: 'take' });
      selectedItems.unshift(items[i - 1]);
      remW -= items[i - 1].weight;
    } else {
      backtrackCells.push({ i, w: remW, action: 'skip' });
    }
  }
  backtrackCells.push({ i: 0, w: remW, action: 'skip' });
  backtrackCells.reverse();

  const maxValue = dpTable[n][capacity];
  const totalWeight = selectedItems.reduce((s, it) => s + it.weight, 0);
  const svg = renderKnapsackDpSvg(items, capacity, dpTable, backtrackCells, maxValue, selectedItems);

  const mdCols = Array.from({ length: capacity + 1 }, (_, w) => `W=${w}`);
  const mdLines = [
    `### 0/1 Knapsack DP Table (Capacity = ${capacity})`,
    `- **Optimal Value**: \`${maxValue}\` | **Total Weight**: \`${totalWeight} / ${capacity}\``,
    `- **Selected Items**: ${selectedItems.length ? selectedItems.map((it) => `\`${it.name}\` (w=${it.weight}, v=${it.value})`).join(', ') : '_(none)_'}`,
    '',
    `| Item | ${mdCols.join(' | ')} |`,
    `| --- | ${mdCols.map(() => '---:').join(' | ')} |`,
    ...dpTable.map((row, i) => {
      const lbl = i === 0 ? '0 (none)' : `${i}. ${escapeMdCell(items[i - 1].name)} (${items[i - 1].weight},${items[i - 1].value})`;
      return `| ${lbl} | ${row.join(' | ')} |`;
    }),
  ];

  return {
    ok: true,
    error: '',
    mode: 'knapsack',
    dijkstra: null,
    knapsack: {
      capacity,
      items,
      maxValue,
      totalWeight,
      selectedItems,
      dpTable,
      backtrackCells,
    },
    markdownReport: mdLines.join('\n'),
    svg,
  };
}

// ============================================================================
// 31. Markdown Kanban Parser -> CPM Critical Path (ES/EF/LS/LF/Float) & SVG Gantt
// ============================================================================

function findDirectedCyclePath(nodeIds, adj) {
  const color = new Map(nodeIds.map((id) => [id, 0])); // 0=unvisited, 1=visiting, 2=done
  const stack = [];

  function dfs(u) {
    color.set(u, 1);
    stack.push(u);
    for (const v of adj.get(u) || []) {
      if (color.get(v) === 1) {
        const idx = stack.indexOf(v);
        return [...stack.slice(idx), v];
      }
      if (color.get(v) === 0) {
        const found = dfs(v);
        if (found) return found;
      }
    }
    stack.pop();
    color.set(u, 2);
    return null;
  }

  for (const id of nodeIds) {
    if (color.get(id) === 0) {
      const cyc = dfs(id);
      if (cyc) return cyc;
    }
  }
  return null;
}

function renderCpmGanttSvg(tasks, projectDuration, criticalPath) {
  const leftW = 210;
  const rightPad = 40;
  const topH = 62;
  const rowH = 36;
  const botPad = 32;
  const chartW = 540;
  const totalW = leftW + chartW + rightPad;
  const totalH = Math.max(180, topH + tasks.length * rowH + botPad);
  const scale = projectDuration > 0 ? chartW / projectDuration : chartW;

  const gridSvg = [];
  const tickCount = Math.min(12, Math.max(2, Math.ceil(projectDuration)));
  for (let i = 0; i <= tickCount; i += 1) {
    const tVal = Number(((projectDuration * i) / tickCount).toFixed(1));
    const x = Math.round(leftW + tVal * scale);
    gridSvg.push(
      `  <line x1="${x}" y1="${topH - 12}" x2="${x}" y2="${totalH - botPad}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3" />`,
      `  <text x="${x}" y="${topH - 16}" text-anchor="middle" font-size="10" font-family="ui-monospace,Consolas,monospace" fill="#64748b">${escapeHtml(String(tVal))}</text>`
    );
  }

  const taskRowY = new Map();
  tasks.forEach((t, idx) => {
    taskRowY.set(t.id, topH + idx * rowH);
  });

  const depSvg = [];
  const taskMap = new Map(tasks.map((t) => [t.id, t]));
  for (const t of tasks) {
    const y2 = taskRowY.get(t.id) + 14;
    const x2 = leftW + t.es * scale;
    for (const depId of t.deps) {
      const pred = taskMap.get(depId);
      if (!pred) continue;
      const y1 = taskRowY.get(depId) + 14;
      const x1 = leftW + pred.ef * scale;
      const midX = Number(((x1 + x2) / 2).toFixed(1));
      const bothCrit = t.isCritical && pred.isCritical && Math.abs(pred.ef - t.es) < 1e-6;
      const stroke = bothCrit ? '#e11d48' : '#94a3b8';
      depSvg.push(
        `  <path d="M ${x1.toFixed(1)} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2.toFixed(1)} ${y2}" fill="none" stroke="${stroke}" stroke-width="${bothCrit ? '1.8' : '1.2'}" marker-end="url(#gantt-arrow)" />`
      );
    }
  }

  const barsSvg = [];
  tasks.forEach((t, idx) => {
    const y = topH + idx * rowH;
    const barX = Number((leftW + t.es * scale).toFixed(1));
    const barW = Math.max(10, Number((t.duration * scale).toFixed(1)));
    const label = `${t.id}: ${t.title}`;
    const shortLbl = label.length > 26 ? label.slice(0, 25) + '…' : label;
    const fill = t.isCritical ? '#e11d48' : '#4f46e5';

    if (idx % 2 === 1) {
      barsSvg.push(`  <rect x="8" y="${y - 4}" width="${totalW - 16}" height="${rowH}" fill="#f1f5f9" opacity="0.55" rx="4" />`);
    }
    barsSvg.push(
      `  <text x="14" y="${y + 18}" font-size="11.5" font-weight="${t.isCritical ? '700' : '500'}" font-family="Inter,system-ui,sans-serif" fill="${t.isCritical ? '#9f1239' : '#0f172a'}">${escapeHtml(shortLbl)}</text>`
    );
    if (t.float > 0) {
      const floatX = Number((leftW + t.ef * scale).toFixed(1));
      const floatW = Math.max(4, Number((t.float * scale).toFixed(1)));
      barsSvg.push(
        `  <rect x="${floatX}" y="${y + 7}" width="${floatW}" height="14" rx="4" fill="#cbd5e1" opacity="0.7" />`
      );
    }
    barsSvg.push(
      `  <rect x="${barX}" y="${y + 4}" width="${barW}" height="20" rx="5" fill="${fill}" />`,
      `  <text x="${Number((barX + barW + 5).toFixed(1))}" y="${y + 18}" font-size="10" font-weight="600" font-family="ui-monospace,Consolas,monospace" fill="#334155">${escapeHtml(`${t.es}-${t.ef}${t.isCritical ? ' [CRIT]' : ` (+${t.float})`}`)}</text>`
    );
  });

  const headerTitle = `CPM Gantt Schedule — Duration: ${projectDuration} | Critical Path: ${criticalPath.join(' -> ')}`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="Markdown Kanban CPM Gantt Chart">`,
    `  <defs>`,
    `    <marker id="gantt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" /></marker>`,
    `  </defs>`,
    `  <rect width="${totalW}" height="${totalH}" fill="#f8fafc" rx="12" />`,
    `  <text x="14" y="24" font-size="12.5" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">${escapeHtml(headerTitle)}</text>`,
    ...gridSvg,
    ...depSvg,
    ...barsSvg,
    `  <text x="14" y="${totalH - 10}" font-size="10.5" font-family="Inter,system-ui,sans-serif" fill="#64748b">Red = Critical Path (Float = 0) · Indigo = Non-Critical · Gray = Available Float</text>`,
    `</svg>`,
  ].join('\n');
}

/**
 * 31 (Tool #33). Parses Markdown Kanban tasks with `est:` and `dep:` metadata into
 * CPM Critical Path (ES/EF/LS/LF/Float), WIP audit, cycle detection & standalone SVG Gantt.
 */
export function parseKanbanAndComputeCpmGantt(mdText) {
  const raw = String(mdText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Paste Markdown Kanban tasks with est: and dep: metadata (e.g. "- [ ] T1: Design API est:2d").',
      hasCycle: false,
      cyclePath: [],
      columns: [],
      wipViolations: [],
      warnings: [],
      tasks: [],
      projectDuration: 0,
      criticalTaskIds: [],
      criticalPath: [],
      markdownTable: '',
      svg: '',
    };
  }

  const columns = [];
  const colMap = new Map();
  let currentCol = { name: 'Backlog', wipLimit: null, taskCount: 0 };
  const rawTasks = [];
  const usedIds = new Set();

  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const headM = trimmed.match(/^#{2,3}\s+(.+)$/);
    if (headM) {
      let colTitle = headM[1].trim();
      let wipLimit = null;
      const wipM = colTitle.match(/(?:\(|\[)\s*wip\s*[:=]?\s*(\d+)\s*(?:\)|\])/i);
      if (wipM) {
        wipLimit = parseInt(wipM[1], 10);
        colTitle = colTitle.replace(wipM[0], '').trim();
      }
      currentCol = { name: colTitle || 'Column', wipLimit, taskCount: 0 };
      columns.push(currentCol);
      colMap.set(currentCol.name, currentCol);
      continue;
    }

    const itemM = trimmed.match(/^[-*]\s+(?:\[([ xX])\]\s+)?(.+)$/);
    if (!itemM) continue;
    if (!columns.length) {
      columns.push(currentCol);
      colMap.set(currentCol.name, currentCol);
    }

    const done = Boolean(itemM[1] && itemM[1].toLowerCase() === 'x');
    let body = itemM[2].trim();

    let id = '';
    const explicitIdM = body.match(/\bid\s*:\s*([A-Za-z0-9_-]+)/i);
    if (explicitIdM) {
      id = explicitIdM[1];
      body = body.replace(explicitIdM[0], ' ');
    } else {
      const bracketIdM = body.match(/^\[([A-Za-z0-9_-]+)\]\s*/);
      const colonIdM = body.match(/^([A-Za-z][A-Za-z0-9_-]{0,12}):\s+/);
      if (bracketIdM) {
        id = bracketIdM[1];
        body = body.slice(bracketIdM[0].length);
      } else if (colonIdM) {
        id = colonIdM[1];
        body = body.slice(colonIdM[0].length);
      }
    }
    if (!id) {
      let seq = rawTasks.length + 1;
      while (usedIds.has(`T${seq}`)) seq += 1;
      id = `T${seq}`;
    } else if (usedIds.has(id)) {
      let suffix = 2;
      while (usedIds.has(`${id}_${suffix}`)) suffix += 1;
      id = `${id}_${suffix}`;
    }
    usedIds.add(id);

    let duration = 1;
    const estM = body.match(/\best\s*:\s*(\d+(?:\.\d+)?)\s*(?:d|h|w|days?|hrs?)?\b/i);
    if (estM) {
      duration = Math.max(0.5, Number(estM[1]));
      body = body.replace(estM[0], ' ');
    }

    let deps = [];
    const depM = body.match(/\bdeps?\s*:\s*([A-Za-z0-9_,-]+)/i);
    if (depM) {
      const depRaw = depM[1].trim();
      if (!/^(?:none|-)$/i.test(depRaw)) {
        deps = depRaw.split(',').map((s) => s.trim()).filter(Boolean);
      }
      body = body.replace(depM[0], ' ');
    }

    const title = body.replace(/\(\s*,?\s*\)/g, '').replace(/\s+/g, ' ').trim() || id;
    currentCol.taskCount += 1;
    rawTasks.push({ id, title, column: currentCol.name, done, duration, deps });
  }

  if (!rawTasks.length) {
    return {
      ok: false,
      error: 'No Markdown Kanban checklist/bullet tasks found.',
      hasCycle: false,
      cyclePath: [],
      columns,
      wipViolations: [],
      warnings: [],
      tasks: [],
      projectDuration: 0,
      criticalTaskIds: [],
      criticalPath: [],
      markdownTable: '',
      svg: '',
    };
  }

  const taskMap = new Map(rawTasks.map((t) => [t.id, t]));
  const warnings = [];
  const succs = new Map(rawTasks.map((t) => [t.id, []]));
  const preds = new Map(rawTasks.map((t) => [t.id, []]));
  const inDegree = new Map(rawTasks.map((t) => [t.id, 0]));

  for (const t of rawTasks) {
    const validDeps = [];
    for (const d of t.deps) {
      if (!taskMap.has(d)) {
        warnings.push(`Task "${t.id}" references unknown dependency "${d}" (ignored).`);
        continue;
      }
      if (!validDeps.includes(d)) {
        validDeps.push(d);
        succs.get(d).push(t.id);
        preds.get(t.id).push(d);
        inDegree.set(t.id, inDegree.get(t.id) + 1);
      }
    }
    t.deps = validDeps;
  }

  const wipViolations = columns
    .filter((c) => c.wipLimit !== null && c.taskCount > c.wipLimit)
    .map((c) => ({ column: c.name, wipLimit: c.wipLimit, taskCount: c.taskCount }));

  // Cycle check + Kahn's topological sort
  const nodeIds = rawTasks.map((t) => t.id);
  const queue = nodeIds.filter((id) => inDegree.get(id) === 0);
  const topo = [];
  while (queue.length) {
    const u = queue.shift();
    topo.push(u);
    for (const v of succs.get(u)) {
      inDegree.set(v, inDegree.get(v) - 1);
      if (inDegree.get(v) === 0) queue.push(v);
    }
  }

  if (topo.length < nodeIds.length) {
    const cyclePath = findDirectedCyclePath(nodeIds, succs) || [];
    return {
      ok: false,
      error: `Dependency cycle detected: ${cyclePath.join(' -> ')}`,
      hasCycle: true,
      cyclePath,
      columns,
      wipViolations,
      warnings,
      tasks: rawTasks,
      projectDuration: 0,
      criticalTaskIds: [],
      criticalPath: [],
      markdownTable: '',
      svg: '',
    };
  }

  // Forward pass (ES / EF)
  const esMap = new Map();
  const efMap = new Map();
  for (const id of topo) {
    const pList = preds.get(id);
    const es = pList.length ? Math.max(...pList.map((p) => efMap.get(p))) : 0;
    const ef = Number((es + taskMap.get(id).duration).toFixed(4));
    esMap.set(id, es);
    efMap.set(id, ef);
  }
  const projectDuration = Math.max(...topo.map((id) => efMap.get(id)));

  // Backward pass (LF / LS)
  const lsMap = new Map();
  const lfMap = new Map();
  for (let i = topo.length - 1; i >= 0; i -= 1) {
    const id = topo[i];
    const sList = succs.get(id);
    const lf = sList.length ? Math.min(...sList.map((s) => lsMap.get(s))) : projectDuration;
    const ls = Number((lf - taskMap.get(id).duration).toFixed(4));
    lfMap.set(id, lf);
    lsMap.set(id, ls);
  }

  const tasks = rawTasks.map((t) => {
    const es = esMap.get(t.id);
    const ef = efMap.get(t.id);
    const ls = lsMap.get(t.id);
    const lf = lfMap.get(t.id);
    const float = Number((ls - es).toFixed(4));
    const isCritical = Math.abs(float) < 1e-6;
    return { ...t, es, ef, ls, lf, float, isCritical };
  });

  const criticalSet = new Set(tasks.filter((t) => t.isCritical).map((t) => t.id));
  const criticalTaskIds = topo.filter((id) => criticalSet.has(id));

  // Reconstruct concrete critical path from an ES=0 critical task to EF=projectDuration
  const criticalPath = [];
  let cur = criticalTaskIds.find((id) => Math.abs(esMap.get(id)) < 1e-6);
  while (cur) {
    criticalPath.push(cur);
    const nextCrit = (succs.get(cur) || []).find(
      (s) => criticalSet.has(s) && Math.abs(efMap.get(cur) - esMap.get(s)) < 1e-6
    );
    cur = nextCrit || null;
  }

  const svg = renderCpmGanttSvg(tasks, projectDuration, criticalPath);
  const mdLines = [
    `### CPM Critical Path Schedule (Total Duration: \`${projectDuration}\`)`,
    `- **Critical Path**: \`${criticalPath.join(' -> ')}\``,
    wipViolations.length
      ? `- **WIP Violations**: ${wipViolations.map((w) => `${w.column} (${w.taskCount}/${w.wipLimit})`).join(', ')}`
      : '- **WIP Status**: All columns within WIP limits.',
    '',
    '| ID | Task | Column | Est | Deps | ES | EF | LS | LF | Float | Critical |',
    '| --- | --- | --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | :---: |',
    ...tasks.map(
      (t) =>
        `| \`${escapeMdCell(t.id)}\` | ${escapeMdCell(t.title)} | ${escapeMdCell(t.column)} | ${t.duration} | ${t.deps.length ? t.deps.join(', ') : '—'} | ${t.es} | ${t.ef} | ${t.ls} | ${t.lf} | ${t.float} | ${t.isCritical ? 'YES' : 'no'} |`
    ),
  ];

  return {
    ok: true,
    error: '',
    hasCycle: false,
    cyclePath: [],
    columns,
    wipViolations,
    warnings,
    tasks,
    projectDuration,
    criticalTaskIds,
    criticalPath,
    markdownTable: mdLines.join('\n'),
    svg,
  };
}

// ============================================================================
// 32. TOTP otpauth:// URI Auditor & HTTP Security Headers 0-100 Grader
// ============================================================================

function maskTotpSecret(secret) {
  const s = String(secret ?? '').trim();
  if (!s) return '(missing)';
  if (s.length <= 6) return '****';
  return `${s.slice(0, 4)}****${s.slice(-4)}`;
}

/**
 * 32 (Tool #34). Parses & audits `otpauth://totp/...` URIs (Base32 entropy, RFC-6238
 * checks, masked preview) OR grades HTTP security headers (HSTS, CSP, X-Content-Type-Options,
 * Permissions-Policy, Referrer-Policy, COOP) 0-100 + hardened Cloudflare `_headers` snippet.
 */
export function auditTotpUriAndSecurityHeaders(inputText, mode = 'auto') {
  const raw = String(inputText ?? '').trim();
  const reqMode = ['auto', 'totp', 'headers'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste an otpauth://totp/... URI or raw HTTP response headers to audit locally.',
      mode: reqMode,
      score: 0,
      grade: 'F',
      totp: null,
      headersAudit: null,
      findings: [],
      cloudflareHeadersSnippet: '',
      reportMarkdown: '',
    };
  }

  const looksTotp = reqMode === 'totp' || (reqMode === 'auto' && /^otpauth:\/\//i.test(raw));

  if (looksTotp) {
    const uriM = raw.match(/^otpauth:\/\/(totp|hotp)\/([^?#]+)(?:\?([^#]*))?$/i);
    if (!uriM) {
      return {
        ok: false,
        error: 'Invalid otpauth URI. Expected format: otpauth://totp/Issuer:user@example.com?secret=BASE32&issuer=Issuer',
        mode: 'totp',
        score: 0,
        grade: 'F',
        totp: null,
        headersAudit: null,
        findings: [],
        cloudflareHeadersSnippet: '',
        reportMarkdown: '',
      };
    }

    const otpType = uriM[1].toLowerCase();
    let decodedLabel = uriM[2];
    try {
      decodedLabel = decodeURIComponent(uriM[2]);
    } catch {
      decodedLabel = uriM[2];
    }
    const labelColon = decodedLabel.indexOf(':');
    const labelIssuer = labelColon !== -1 ? decodedLabel.slice(0, labelColon).trim() : '';
    const account = labelColon !== -1 ? decodedLabel.slice(labelColon + 1).trim() : decodedLabel.trim();

    const params = new URLSearchParams(uriM[3] || '');
    const rawSecret = (params.get('secret') || '').replace(/\s+/g, '').toUpperCase();
    const issuerParam = (params.get('issuer') || '').trim();
    const algorithm = (params.get('algorithm') || 'SHA1').trim().toUpperCase();
    const digits = parseInt(params.get('digits') || '6', 10);
    const period = parseInt(params.get('period') || '30', 10);

    let score = 100;
    const findings = [];
    const base32NoPad = rawSecret.replace(/=+$/, '');
    const isValidBase32 = base32NoPad.length > 0 && /^[A-Z2-7]+$/.test(base32NoPad);
    const entropyBytes = isValidBase32 ? Math.floor((base32NoPad.length * 5) / 8) : 0;
    const entropyBits = entropyBytes * 8;

    if (otpType !== 'totp') {
      score -= 10;
      findings.push({ severity: 'WARN', code: 'HOTP_COUNTER', title: 'Counter-based HOTP instead of time-based TOTP', detail: 'HOTP codes do not expire automatically after 30s.' });
    }
    if (!isValidBase32) {
      score -= 50;
      findings.push({ severity: 'CRITICAL', code: 'INVALID_BASE32_SECRET', title: 'Missing or invalid RFC-4648 Base32 secret', detail: 'Secret must contain only A-Z and 2-7 characters.' });
    } else if (entropyBits < 128) {
      score -= 25;
      findings.push({ severity: 'HIGH', code: 'WEAK_SECRET_ENTROPY', title: `Low secret entropy (${entropyBits} bits)`, detail: 'RFC 4226 requires at least 128 bits and recommends 160+ bits (>= 32 Base32 chars).' });
    } else if (entropyBits < 160) {
      score -= 10;
      findings.push({ severity: 'WARN', code: 'SUBOPTIMAL_SECRET_ENTROPY', title: `Moderate secret entropy (${entropyBits} bits)`, detail: 'Prefer >= 160 bits (20 bytes / 32 Base32 chars) per RFC 4226.' });
    } else {
      findings.push({ severity: 'PASS', code: 'STRONG_SECRET_ENTROPY', title: `Strong Base32 secret entropy (${entropyBits} bits)`, detail: 'Meets RFC 4226 >= 160-bit recommendation.' });
    }

    if (!['SHA1', 'SHA256', 'SHA512'].includes(algorithm)) {
      score -= 35;
      findings.push({ severity: 'CRITICAL', code: 'UNSAFE_ALGORITHM', title: `Unsupported HMAC algorithm "${algorithm}"`, detail: 'Use SHA1 (max authenticator compatibility), SHA256, or SHA512.' });
    } else {
      findings.push({ severity: 'PASS', code: 'VALID_ALGORITHM', title: `RFC-6238 algorithm: ${algorithm}`, detail: algorithm === 'SHA1' ? 'Widely compatible across Google Authenticator, 1Password, and hardware tokens.' : 'Strong modern HMAC digest (verify client compatibility).' });
    }

    if (digits !== 6 && digits !== 8) {
      score -= 25;
      findings.push({ severity: 'HIGH', code: 'INVALID_DIGITS', title: `Non-standard OTP digits (${digits})`, detail: 'Use 6 (standard) or 8 digits.' });
    }
    if (otpType === 'totp' && (!Number.isFinite(period) || period <= 0 || period > 60)) {
      score -= 20;
      findings.push({ severity: 'HIGH', code: 'UNSAFE_PERIOD', title: `Non-standard TOTP period (${period}s)`, detail: 'Standard RFC-6238 window is 30 seconds.' });
    } else if (otpType === 'totp' && period !== 30) {
      score -= 5;
      findings.push({ severity: 'WARN', code: 'CUSTOM_PERIOD', title: `Custom TOTP period (${period}s)`, detail: 'Some authenticator apps ignore non-30s period values.' });
    }

    if (!issuerParam && !labelIssuer) {
      score -= 5;
      findings.push({ severity: 'WARN', code: 'MISSING_ISSUER', title: 'Missing issuer identifier', detail: 'Add both label prefix (Issuer:account) and ?issuer=Issuer for clear UX.' });
    } else if (issuerParam && labelIssuer && issuerParam.toLowerCase() !== labelIssuer.toLowerCase()) {
      score -= 10;
      findings.push({ severity: 'WARN', code: 'ISSUER_MISMATCH', title: `Issuer mismatch ("${labelIssuer}" vs "${issuerParam}")`, detail: 'Label prefix and issuer query parameter should match to prevent phishing confusion.' });
    }

    score = Math.max(0, Math.min(100, score));
    const grade = scoreToLetterGrade(score);
    const totp = {
      type: otpType,
      label: decodedLabel,
      labelIssuer,
      issuer: issuerParam || labelIssuer,
      account,
      maskedSecret: maskTotpSecret(rawSecret),
      isValidBase32,
      entropyBytes,
      entropyBits,
      algorithm,
      digits,
      period,
    };

    const mdLines = [
      `### TOTP URI Security Audit — Score: **${score}/100 (Grade ${grade})**`,
      '',
      '| Parameter | Value |',
      '| --- | --- |',
      `| Type | \`${totp.type.toUpperCase()}\` |`,
      `| Issuer / Account | \`${escapeMdCell(totp.issuer || '(none)')}\` / \`${escapeMdCell(totp.account)}\` |`,
      `| Secret (Masked) | \`${totp.maskedSecret}\` (${totp.entropyBits} bits / ${totp.entropyBytes} bytes) |`,
      `| Algorithm / Digits / Period | \`${totp.algorithm}\` / \`${totp.digits}\` / \`${totp.period}s\` |`,
      '',
      '#### Audit Findings',
      ...findings.map((f) => `- **[${f.severity}] ${f.title}**: ${f.detail}`),
    ];

    return {
      ok: true,
      error: '',
      mode: 'totp',
      score,
      grade,
      totp,
      headersAudit: null,
      findings,
      cloudflareHeadersSnippet: '',
      reportMarkdown: mdLines.join('\n'),
    };
  }

  // HTTP Security Headers 0-100 Grader + Hardened Cloudflare `_headers`
  const headerMap = new Map();
  for (const line of raw.replace(/\r\n/g, '\n').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || /^HTTP\/\d/i.test(trimmed)) continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const k = trimmed.slice(0, colon).trim().toLowerCase();
    const v = trimmed.slice(colon + 1).trim();
    if (k) headerMap.set(k, v);
  }

  if (!headerMap.size) {
    return {
      ok: false,
      error: 'No valid HTTP headers found. Paste lines in "Header-Name: value" format.',
      mode: 'headers',
      score: 0,
      grade: 'F',
      totp: null,
      headersAudit: null,
      findings: [],
      cloudflareHeadersSnippet: '',
      reportMarkdown: '',
    };
  }

  const findings = [];
  const breakdown = [];
  let score = 0;

  // 1. Strict-Transport-Security (22 pts)
  const hsts = headerMap.get('strict-transport-security') || '';
  if (!hsts) {
    breakdown.push({ header: 'Strict-Transport-Security', earned: 0, max: 22, status: 'MISSING' });
    findings.push({ severity: 'HIGH', code: 'MISSING_HSTS', title: 'Missing Strict-Transport-Security (HSTS)', detail: 'Enforce HTTPS with max-age=31536000; includeSubDomains; preload.' });
  } else {
    let pts = 0;
    const maxAgeM = hsts.match(/max-age\s*=\s*(\d+)/i);
    const maxAge = maxAgeM ? parseInt(maxAgeM[1], 10) : 0;
    if (maxAge >= 31536000) pts += 14;
    else if (maxAge > 0) {
      pts += 6;
      findings.push({ severity: 'WARN', code: 'SHORT_HSTS_MAX_AGE', title: `HSTS max-age is below 1 year (${maxAge}s)`, detail: 'Set max-age=31536000 (1 year) or 63072000 (2 years).' });
    }
    if (/includeSubDomains/i.test(hsts)) pts += 4;
    else findings.push({ severity: 'INFO', code: 'HSTS_NO_SUBDOMAINS', title: 'HSTS missing includeSubDomains', detail: 'Add includeSubDomains to protect sibling subdomains.' });
    if (/preload/i.test(hsts)) pts += 4;
    score += pts;
    breakdown.push({ header: 'Strict-Transport-Security', earned: pts, max: 22, status: pts === 22 ? 'PASS' : 'PARTIAL' });
  }

  // 2. Content-Security-Policy (28 pts)
  const csp = headerMap.get('content-security-policy') || '';
  if (!csp) {
    breakdown.push({ header: 'Content-Security-Policy', earned: 0, max: 28, status: 'MISSING' });
    findings.push({ severity: 'CRITICAL', code: 'MISSING_CSP', title: 'Missing Content-Security-Policy (CSP)', detail: 'Define default-src, script-src, object-src \'none\', and frame-ancestors.' });
  } else {
    let pts = 12;
    if (/\bdefault-src\b/i.test(csp)) pts += 4;
    else findings.push({ severity: 'WARN', code: 'CSP_NO_DEFAULT_SRC', title: 'CSP missing default-src fallback', detail: 'Add default-src \'self\'.' });
    if (/\bobject-src\s+[^;]*'none'/i.test(csp)) pts += 4;
    else findings.push({ severity: 'WARN', code: 'CSP_NO_OBJECT_NONE', title: "CSP missing object-src 'none'", detail: "Block legacy plugin execution with object-src 'none'." });
    if (/\bframe-ancestors\b/i.test(csp)) pts += 4;
    else findings.push({ severity: 'WARN', code: 'CSP_NO_FRAME_ANCESTORS', title: 'CSP missing frame-ancestors', detail: "Prevent clickjacking with frame-ancestors 'none'." });
    const hasUnsafeScript = /(?:script-src|default-src)[^;]*(?:'unsafe-inline'|'unsafe-eval')/i.test(csp);
    if (!hasUnsafeScript) pts += 4;
    else findings.push({ severity: 'HIGH', code: 'CSP_UNSAFE_SCRIPT', title: "CSP allows 'unsafe-inline' or 'unsafe-eval' scripts", detail: 'Remove unsafe script keywords and migrate to nonces/hashes or strict-dynamic.' });
    score += pts;
    breakdown.push({ header: 'Content-Security-Policy', earned: pts, max: 28, status: pts === 28 ? 'PASS' : 'PARTIAL' });
  }

  // 3. X-Content-Type-Options (14 pts)
  const xcto = (headerMap.get('x-content-type-options') || '').toLowerCase();
  if (xcto === 'nosniff') {
    score += 14;
    breakdown.push({ header: 'X-Content-Type-Options', earned: 14, max: 14, status: 'PASS' });
  } else {
    breakdown.push({ header: 'X-Content-Type-Options', earned: 0, max: 14, status: xcto ? 'WEAK' : 'MISSING' });
    findings.push({ severity: 'MEDIUM', code: 'MISSING_XCTO', title: 'Missing or invalid X-Content-Type-Options', detail: 'Set X-Content-Type-Options: nosniff to prevent MIME sniffing.' });
  }

  // 4. Referrer-Policy (12 pts)
  const refPol = (headerMap.get('referrer-policy') || '').toLowerCase();
  const strongRef = ['no-referrer', 'same-origin', 'strict-origin', 'strict-origin-when-cross-origin'];
  if (strongRef.some((p) => refPol.includes(p))) {
    score += 12;
    breakdown.push({ header: 'Referrer-Policy', earned: 12, max: 12, status: 'PASS' });
  } else if (refPol) {
    score += 4;
    breakdown.push({ header: 'Referrer-Policy', earned: 4, max: 12, status: 'WEAK' });
    findings.push({ severity: 'WARN', code: 'WEAK_REFERRER_POLICY', title: `Weak Referrer-Policy ("${refPol}")`, detail: 'Use strict-origin-when-cross-origin or no-referrer.' });
  } else {
    breakdown.push({ header: 'Referrer-Policy', earned: 0, max: 12, status: 'MISSING' });
    findings.push({ severity: 'MEDIUM', code: 'MISSING_REFERRER_POLICY', title: 'Missing Referrer-Policy', detail: 'Set Referrer-Policy: strict-origin-when-cross-origin.' });
  }

  // 5. Permissions-Policy (12 pts)
  const permPol = headerMap.get('permissions-policy') || '';
  if (!permPol) {
    breakdown.push({ header: 'Permissions-Policy', earned: 0, max: 12, status: 'MISSING' });
    findings.push({ severity: 'MEDIUM', code: 'MISSING_PERMISSIONS_POLICY', title: 'Missing Permissions-Policy', detail: 'Lock down browser sensors with camera=(), microphone=(), geolocation=().' });
  } else if (/=\(\)/.test(permPol)) {
    score += 12;
    breakdown.push({ header: 'Permissions-Policy', earned: 12, max: 12, status: 'PASS' });
  } else {
    score += 8;
    breakdown.push({ header: 'Permissions-Policy', earned: 8, max: 12, status: 'PARTIAL' });
  }

  // 6. Cross-Origin-Opener-Policy (12 pts)
  const coop = (headerMap.get('cross-origin-opener-policy') || '').toLowerCase();
  if (coop === 'same-origin' || coop === 'same-origin-allow-popups') {
    score += 12;
    breakdown.push({ header: 'Cross-Origin-Opener-Policy', earned: 12, max: 12, status: 'PASS' });
  } else if (coop) {
    score += 3;
    breakdown.push({ header: 'Cross-Origin-Opener-Policy', earned: 3, max: 12, status: 'WEAK' });
    findings.push({ severity: 'WARN', code: 'WEAK_COOP', title: `Weak Cross-Origin-Opener-Policy ("${coop}")`, detail: 'Use same-origin to isolate browsing context groups.' });
  } else {
    breakdown.push({ header: 'Cross-Origin-Opener-Policy', earned: 0, max: 12, status: 'MISSING' });
    findings.push({ severity: 'MEDIUM', code: 'MISSING_COOP', title: 'Missing Cross-Origin-Opener-Policy (COOP)', detail: 'Set Cross-Origin-Opener-Policy: same-origin.' });
  }

  // Bonus hygiene check: Server / X-Powered-By version disclosure
  const xpb = headerMap.get('x-powered-by') || '';
  if (xpb) {
    score = Math.max(0, score - 3);
    findings.push({ severity: 'INFO', code: 'LEAKY_POWERED_BY', title: `X-Powered-By exposes backend stack ("${xpb}")`, detail: 'Strip X-Powered-By in production.' });
  }

  score = Math.max(0, Math.min(100, score));
  const grade = scoreToLetterGrade(score);

  const cloudflareHeadersSnippet = [
    '# Hardened Cloudflare Pages _headers (100/100 Security Baseline)',
    '/*',
    '  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
    "  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
    '  Cross-Origin-Opener-Policy: same-origin',
    '  X-Frame-Options: DENY',
  ].join('\n');

  const mdLines = [
    `### HTTP Security Headers Audit — Score: **${score}/100 (Grade ${grade})**`,
    '',
    '| Header | Score | Status |',
    '| --- | ---: | :---: |',
    ...breakdown.map((b) => `| \`${b.header}\` | ${b.earned} / ${b.max} | ${b.status} |`),
    '',
    '#### Findings & Fixes',
    ...(findings.length
      ? findings.map((f) => `- **[${f.severity}] ${f.title}**: ${f.detail}`)
      : ['- **[PASS]** All 6 core HTTP security headers meet hardened production standards.']),
  ];

  return {
    ok: true,
    error: '',
    mode: 'headers',
    score,
    grade,
    totp: null,
    headersAudit: {
      parsedCount: headerMap.size,
      breakdown,
    },
    findings,
    cloudflareHeadersSnippet,
    reportMarkdown: mdLines.join('\n'),
  };
}

// ============================================================================
// 33. Prisma schema.prisma -> Mermaid ERD + SVG OR stateDiagram-v2 FSM Auditor + SVG
// ============================================================================

function renderFsmSvg(states, transitions, initialStates, terminalStates) {
  const stateMap = new Map(states.map((s) => [s.id, s]));
  const adj = new Map(states.map((s) => [s.id, []]));
  for (const tr of transitions) {
    if (tr.from !== '[*]' && tr.to !== '[*]') {
      adj.get(tr.from)?.push(tr.to);
    }
  }

  // Layer reachable states via BFS; place unreachable states on a dedicated final column
  const layerMap = new Map();
  const q = [];
  for (const initId of initialStates) {
    if (stateMap.has(initId) && !layerMap.has(initId)) {
      layerMap.set(initId, 0);
      q.push(initId);
    }
  }
  while (q.length) {
    const u = q.shift();
    for (const v of adj.get(u) || []) {
      if (!layerMap.has(v)) {
        layerMap.set(v, layerMap.get(u) + 1);
        q.push(v);
      }
    }
  }
  const maxReachLayer = layerMap.size ? Math.max(...layerMap.values()) : 0;
  for (const s of states) {
    if (!layerMap.has(s.id)) layerMap.set(s.id, maxReachLayer + 1);
  }

  const cols = new Map();
  for (const s of states) {
    const l = layerMap.get(s.id);
    if (!cols.has(l)) cols.set(l, []);
    cols.get(l).push(s);
  }
  const colKeys = [...cols.keys()].sort((a, b) => a - b);
  const maxRows = Math.max(1, ...colKeys.map((k) => cols.get(k).length));

  const boxW = 136;
  const boxH = 44;
  const gapX = 76;
  const gapY = 56;
  const leftStart = 88;
  const topPad = 64;
  const width = Math.max(580, leftStart + colKeys.length * (boxW + gapX) + 56);
  const height = Math.max(250, topPad + maxRows * (boxH + gapY) + 32);

  const pos = new Map();
  colKeys.forEach((ck, ci) => {
    const grp = cols.get(ck);
    const totalH = grp.length * boxH + (grp.length - 1) * gapY;
    const startY = topPad + Math.max(0, (height - topPad - 32 - totalH) / 2);
    grp.forEach((s, ri) => {
      pos.set(s.id, {
        x: Math.round(leftStart + ci * (boxW + gapX)),
        y: Math.round(startY + ri * (boxH + gapY)),
      });
    });
  });

  const startDot = { x: 32, y: Math.round(height / 2) };
  const endDot = { x: width - 36, y: Math.round(height / 2) };

  const edgeSvg = [];
  transitions.forEach((tr, idx) => {
    if (tr.from === '[*]' && pos.has(tr.to)) {
      const p2 = pos.get(tr.to);
      edgeSvg.push(
        `  <path d="M ${startDot.x + 9} ${startDot.y} C ${startDot.x + 32} ${startDot.y}, ${p2.x - 24} ${p2.y + boxH / 2}, ${p2.x - 4} ${p2.y + boxH / 2}" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#fsm-arrow)" />`
      );
      return;
    }
    if (tr.to === '[*]' && pos.has(tr.from)) {
      const p1 = pos.get(tr.from);
      edgeSvg.push(
        `  <path d="M ${p1.x + boxW} ${p1.y + boxH / 2} C ${p1.x + boxW + 30} ${p1.y + boxH / 2}, ${endDot.x - 36} ${endDot.y}, ${endDot.x - 13} ${endDot.y}" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#fsm-arrow)" />`
      );
      return;
    }
    const p1 = pos.get(tr.from);
    const p2 = pos.get(tr.to);
    if (!p1 || !p2) return;

    if (tr.from === tr.to) {
      // Self-loop arc above the state pill
      const sx = p1.x + boxW / 2 - 14;
      const ex = p1.x + boxW / 2 + 14;
      const ty = p1.y;
      edgeSvg.push(
        `  <path d="M ${sx} ${ty} C ${sx - 12} ${ty - 34}, ${ex + 12} ${ty - 34}, ${ex} ${ty - 2}" fill="none" stroke="#6366f1" stroke-width="1.8" marker-end="url(#fsm-arrow)" />`
      );
      if (tr.label) {
        edgeSvg.push(
          `  <text x="${p1.x + boxW / 2}" y="${ty - 28}" text-anchor="middle" font-size="10" font-family="ui-monospace,Consolas,monospace" fill="#475569">${escapeHtml(tr.label)}</text>`
        );
      }
      return;
    }

    const goRight = p2.x >= p1.x;
    const x1 = goRight ? p1.x + boxW : p1.x;
    const y1 = p1.y + boxH / 2;
    const x2 = goRight ? p2.x - 3 : p2.x + boxW + 3;
    const y2 = p2.y + boxH / 2;
    const bend = goRight ? (idx % 2 === 0 ? -12 : 12) : 34;
    const cx = Math.round((x1 + x2) / 2);
    const cy = Math.round((y1 + y2) / 2 + bend);
    edgeSvg.push(
      `  <path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#6366f1" stroke-width="1.8" marker-end="url(#fsm-arrow)" />`
    );
    if (tr.label) {
      edgeSvg.push(
        `  <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="10" font-family="ui-monospace,Consolas,monospace" fill="#475569">${escapeHtml(tr.label)}</text>`
      );
    }
  });

  const nodeSvg = [];
  if (initialStates.length) {
    nodeSvg.push(`  <circle cx="${startDot.x}" cy="${startDot.y}" r="8" fill="#0f172a" />`);
  }
  if (terminalStates.length) {
    nodeSvg.push(
      `  <circle cx="${endDot.x}" cy="${endDot.y}" r="11" fill="#ffffff" stroke="#059669" stroke-width="2" />`,
      `  <circle cx="${endDot.x}" cy="${endDot.y}" r="6" fill="#059669" />`
    );
  }

  for (const s of states) {
    const p = pos.get(s.id);
    const fill = s.isUnreachable ? '#fffbeb' : s.isDeadEnd ? '#fef2f2' : s.isInitial ? '#eef2ff' : '#ffffff';
    const stroke = s.isUnreachable ? '#d97706' : s.isDeadEnd ? '#dc2626' : '#4f46e5';
    const dash = s.isUnreachable ? ' stroke-dasharray="5 3"' : '';
    const shortLbl = s.label.length > 16 ? s.label.slice(0, 15) + '…' : s.label;
    const badge = s.isUnreachable ? 'UNREACHABLE' : s.isDeadEnd ? 'DEAD-END' : s.isTerminal ? 'TERMINAL' : s.isInitial ? 'START' : '';
    const badgeFill = s.isUnreachable ? '#b45309' : s.isDeadEnd ? '#dc2626' : '#059669';
    nodeSvg.push(
      `  <g class="fsm-state">`,
      `    <rect x="${p.x}" y="${p.y}" width="${boxW}" height="${boxH}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash} />`,
      `    <text x="${p.x + boxW / 2}" y="${p.y + (badge ? 20 : 26)}" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">${escapeHtml(shortLbl)}</text>`,
      badge ? `    <text x="${p.x + boxW / 2}" y="${p.y + 35}" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace,Consolas,monospace" fill="${badgeFill}">${badge}</text>` : '',
      `  </g>`
    );
  }

  const unreachCount = states.filter((s) => s.isUnreachable).length;
  const deadCount = states.filter((s) => s.isDeadEnd).length;
  const title = `FSM State Diagram (${states.length} states, ${transitions.length} transitions | Unreachable: ${unreachCount}, Dead-End: ${deadCount})`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Finite State Machine Diagram">`,
    `  <defs>`,
    `    <marker id="fsm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" /></marker>`,
    `  </defs>`,
    `  <rect width="${width}" height="${height}" fill="#f8fafc" rx="12" />`,
    `  <text x="16" y="24" font-size="12" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">${escapeHtml(title)}</text>`,
    ...edgeSvg,
    ...nodeSvg.filter(Boolean),
    `</svg>`,
  ].join('\n');
}

/**
 * 33 (Tool #35). Parses Prisma `schema.prisma` models into Mermaid `erDiagram` + SVG ERD,
 * OR parses `stateDiagram-v2` FSMs detecting unreachable & dead-end states + inline SVG.
 */
export function compilePrismaOrFsmToSvgMermaid(inputText, mode = 'auto') {
  const raw = String(inputText ?? '').trim();
  const reqMode = ['auto', 'prisma', 'fsm'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste a Prisma schema.prisma (model User { ... }) or Mermaid stateDiagram-v2 FSM.',
      mode: reqMode,
      prisma: null,
      fsm: null,
      mermaid: '',
      svg: '',
      reportMarkdown: '',
    };
  }

  const looksPrisma =
    reqMode === 'prisma' ||
    (reqMode === 'auto' && /\bmodel\s+[A-Za-z_][A-Za-z0-9_]*\s*\{/.test(raw));

  if (looksPrisma) {
    const cleaned = raw
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/[^\n]*/g, '');

    const enumNames = new Set();
    for (const em of cleaned.matchAll(/\benum\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([^}]*)\}/g)) {
      enumNames.add(em[1]);
    }

    const modelMatches = [...cleaned.matchAll(/\bmodel\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([^}]*)\}/g)];
    if (!modelMatches.length) {
      return {
        ok: false,
        error: 'No Prisma "model Name { ... }" blocks found.',
        mode: 'prisma',
        prisma: null,
        fsm: null,
        mermaid: '',
        svg: '',
        reportMarkdown: '',
      };
    }

    const modelNameSet = new Set(modelMatches.map((m) => m[1]));
    const tables = [];
    const relations = [];

    for (const mm of modelMatches) {
      const modelName = mm[1];
      const body = mm[2];
      const columns = [];
      const compositePk = new Set();
      const compositeUk = new Set();
      const pendingFks = [];

      for (const rawLine of body.split('\n')) {
        const line = rawLine.trim();
        if (!line) continue;

        const compIdM = line.match(/^@@id\s*\(\s*\[([^\]]+)\]/);
        if (compIdM) {
          compIdM[1].split(',').forEach((c) => compositePk.add(c.trim()));
          continue;
        }
        const compUkM = line.match(/^@@unique\s*\(\s*\[([^\]]+)\]/);
        if (compUkM) {
          compUkM[1].split(',').forEach((c) => compositeUk.add(c.trim()));
          continue;
        }
        if (line.startsWith('@@')) continue;

        const fieldM = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s+([A-Za-z_][A-Za-z0-9_]*)(\[\]|\?)?(.*)$/);
        if (!fieldM) continue;
        const fieldName = fieldM[1];
        const baseType = fieldM[2];
        const modifier = fieldM[3] || '';
        const attrs = fieldM[4] || '';

        const relM = attrs.match(/@relation\s*\(([^)]*)\)/);
        if (modelNameSet.has(baseType)) {
          if (relM) {
            const fieldsM = relM[1].match(/fields\s*:\s*\[([^\]]+)\]/);
            const refsM = relM[1].match(/references\s*:\s*\[([^\]]+)\]/);
            if (fieldsM && refsM) {
              const fkCols = fieldsM[1].split(',').map((s) => s.trim()).filter(Boolean);
              const refCols = refsM[1].split(',').map((s) => s.trim()).filter(Boolean);
              fkCols.forEach((fkCol, idx) => {
                pendingFks.push({
                  fromTable: modelName,
                  fromColumn: fkCol,
                  toTable: baseType,
                  toColumn: refCols[idx] || refCols[0] || 'id',
                  isOptional: modifier === '?',
                });
              });
            }
          }
          // Skip navigation-only relation fields from physical column list
          continue;
        }

        columns.push({
          name: fieldName,
          type: `${baseType}${modifier}`,
          isPk: /@id\b/.test(attrs),
          isFk: false,
          isUnique: /@unique\b/.test(attrs),
          isNullable: modifier === '?',
          isEnum: enumNames.has(baseType),
        });
      }

      for (const col of columns) {
        if (compositePk.has(col.name)) col.isPk = true;
        if (compositeUk.has(col.name)) col.isUnique = true;
      }
      for (const fk of pendingFks) {
        const col = columns.find((c) => c.name === fk.fromColumn);
        if (col) col.isFk = true;
        relations.push({
          fromTable: fk.fromTable,
          fromColumn: fk.fromColumn,
          toTable: fk.toTable,
          toColumn: fk.toColumn,
          isOneToOne: Boolean(col && col.isUnique),
        });
      }

      tables.push({ name: modelName, columns });
    }

    const mermaidLines = ['erDiagram'];
    for (const tbl of tables) {
      mermaidLines.push(`  ${sanitizeMermaidIdent(tbl.name)} {`);
      for (const col of tbl.columns) {
        const keys = [];
        if (col.isPk) keys.push('PK');
        if (col.isFk) keys.push('FK');
        if (col.isUnique && !col.isPk) keys.push('UK');
        const safeType = col.type.replace(/[^A-Za-z0-9_]/g, '_');
        mermaidLines.push(`    ${safeType} ${sanitizeMermaidIdent(col.name)}${keys.length ? ' ' + keys.join(',') : ''}`);
      }
      mermaidLines.push('  }');
    }
    for (const rel of relations) {
      const card = rel.isOneToOne ? '||--||' : '||--o{';
      mermaidLines.push(
        `  ${sanitizeMermaidIdent(rel.toTable)} ${card} ${sanitizeMermaidIdent(rel.fromTable)} : "${rel.fromColumn} -> ${rel.toColumn}"`
      );
    }

    const mermaid = mermaidLines.join('\n');
    const svg = renderErdSvg(tables, relations);
    const stats = {
      modelCount: tables.length,
      enumCount: enumNames.size,
      fieldCount: tables.reduce((s, t) => s + t.columns.length, 0),
      relationCount: relations.length,
    };
    const reportMarkdown = [
      `### Prisma Schema ERD Summary`,
      `- **Models**: ${stats.modelCount} | **Enums**: ${stats.enumCount} | **Scalar Fields**: ${stats.fieldCount} | **Relations**: ${stats.relationCount}`,
      '',
      '```mermaid',
      mermaid,
      '```',
    ].join('\n');

    return {
      ok: true,
      error: '',
      mode: 'prisma',
      prisma: { models: tables, enums: [...enumNames], relations, stats },
      fsm: null,
      mermaid,
      svg,
      reportMarkdown,
    };
  }

  // stateDiagram-v2 FSM parser + unreachable / dead-end state auditor
  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.replace(/%%.*$/, '').trim())
    .filter((l) => l && !/^stateDiagram(?:-v2)?$/i.test(l) && !/^direction\s+/i.test(l));

  const stateLabels = new Map();
  const stateOrder = [];
  const transitions = [];
  const initialStates = [];
  const terminalStates = [];

  const ensureState = (id, label = null) => {
    if (id === '[*]') return;
    if (!stateLabels.has(id)) {
      stateLabels.set(id, label || id);
      stateOrder.push(id);
    } else if (label) {
      stateLabels.set(id, label);
    }
  };

  for (const line of lines) {
    const aliasM = line.match(/^state\s+"([^"]+)"\s+as\s+([A-Za-z_][A-Za-z0-9_]*)$/i);
    if (aliasM) {
      ensureState(aliasM[2], aliasM[1]);
      continue;
    }
    const declM = line.match(/^state\s+([A-Za-z_][A-Za-z0-9_]*)$/i);
    if (declM) {
      ensureState(declM[1]);
      continue;
    }
    const trM = line.match(/^(\[\*\]|[A-Za-z_][A-Za-z0-9_-]*)\s*-->\s*(\[\*\]|[A-Za-z_][A-Za-z0-9_-]*)(?:\s*:\s*(.+))?$/);
    if (trM) {
      const from = trM[1];
      const to = trM[2];
      const label = (trM[3] || '').trim();
      ensureState(from);
      ensureState(to);
      if (from === '[*]' && to !== '[*]' && !initialStates.includes(to)) {
        initialStates.push(to);
      }
      if (to === '[*]' && from !== '[*]' && !terminalStates.includes(from)) {
        terminalStates.push(from);
      }
      transitions.push({ from, to, label });
    }
  }

  if (!stateOrder.length) {
    return {
      ok: false,
      error: 'No valid stateDiagram-v2 transitions found. Example: "[*] --> Idle" and "Idle --> Running : start".',
      mode: 'fsm',
      prisma: null,
      fsm: null,
      mermaid: '',
      svg: '',
      reportMarkdown: '',
    };
  }

  const warnings = [];
  const effectiveInitials = initialStates.length ? [...initialStates] : [stateOrder[0]];
  if (!initialStates.length) {
    warnings.push(`No explicit "[*] --> State" start transition found; defaulted initial state to "${stateOrder[0]}".`);
  }

  // BFS reachability from initial states
  const adj = new Map(stateOrder.map((id) => [id, []]));
  const inDeg = new Map(stateOrder.map((id) => [id, 0]));
  const outDeg = new Map(stateOrder.map((id) => [id, 0]));

  for (const tr of transitions) {
    if (tr.from !== '[*]') {
      outDeg.set(tr.from, (outDeg.get(tr.from) || 0) + 1);
    }
    if (tr.to !== '[*]') {
      inDeg.set(tr.to, (inDeg.get(tr.to) || 0) + 1);
    }
    if (tr.from !== '[*]' && tr.to !== '[*]') {
      adj.get(tr.from).push(tr.to);
    }
  }

  const reachableSet = new Set();
  const bfsQ = [...effectiveInitials];
  for (const s of effectiveInitials) reachableSet.add(s);
  while (bfsQ.length) {
    const u = bfsQ.shift();
    for (const v of adj.get(u) || []) {
      if (!reachableSet.has(v)) {
        reachableSet.add(v);
        bfsQ.push(v);
      }
    }
  }

  const unreachableStates = stateOrder.filter((id) => !reachableSet.has(id));
  const deadEndStates = stateOrder.filter((id) => (outDeg.get(id) || 0) === 0);

  if (unreachableStates.length) {
    warnings.push(`Unreachable state(s) from start: ${unreachableStates.join(', ')}.`);
  }
  if (deadEndStates.length) {
    warnings.push(`Dead-end state(s) with zero outgoing transitions (missing "--> [*]"): ${deadEndStates.join(', ')}.`);
  }

  const states = stateOrder.map((id) => ({
    id,
    label: stateLabels.get(id),
    isInitial: effectiveInitials.includes(id),
    isTerminal: terminalStates.includes(id),
    isReachable: reachableSet.has(id),
    isUnreachable: !reachableSet.has(id),
    isDeadEnd: (outDeg.get(id) || 0) === 0,
    inDegree: inDeg.get(id) || 0,
    outDegree: outDeg.get(id) || 0,
  }));

  const mermaidLines = ['stateDiagram-v2'];
  for (const s of states) {
    if (s.label !== s.id) {
      mermaidLines.push(`  state "${s.label.replace(/"/g, '\\"')}" as ${s.id}`);
    }
  }
  for (const tr of transitions) {
    mermaidLines.push(`  ${tr.from} --> ${tr.to}${tr.label ? ` : ${tr.label}` : ''}`);
  }
  const mermaid = mermaidLines.join('\n');
  const svg = renderFsmSvg(states, transitions, effectiveInitials, terminalStates);

  const reportMarkdown = [
    `### State Machine (FSM) Reachability Audit`,
    `- **States**: ${states.length} | **Transitions**: ${transitions.length}`,
    `- **Initial**: ${effectiveInitials.map((s) => `\`${s}\``).join(', ')} | **Terminal**: ${terminalStates.length ? terminalStates.map((s) => `\`${s}\``).join(', ') : '_(none)_'}`,
    `- **Unreachable States**: ${unreachableStates.length ? unreachableStates.map((s) => `\`${s}\``).join(', ') : 'None (100% reachable)'}`,
    `- **Dead-End States**: ${deadEndStates.length ? deadEndStates.map((s) => `\`${s}\``).join(', ') : 'None'}`,
    ...(warnings.length ? ['', '#### Warnings', ...warnings.map((w) => `- ${w}`)] : []),
  ].join('\n');

  return {
    ok: true,
    error: '',
    mode: 'fsm',
    prisma: null,
    fsm: {
      states,
      transitions,
      initialStates: effectiveInitials,
      terminalStates,
      reachableStates: [...reachableSet],
      unreachableStates,
      deadEndStates,
      warnings,
    },
    mermaid,
    svg,
    reportMarkdown,
  };
}

// ============================================================================
// 34. Fighting Game 60fps Frame Data, Drive Rush / Burnout, Meaty & Punish Calc
// ============================================================================

function fmtSignedFrames(n) {
  const v = Math.round(Number(n) || 0);
  return v > 0 ? `+${v}f` : `${v}f`;
}

function classifyPunishWindow(onBlock) {
  if (onBlock >= 1) return { status: 'PLUS', label: `Plus (${fmtSignedFrames(onBlock)}) — attacker advantage`, punishable: false, window: 0 };
  if (onBlock >= -3) return { status: 'SAFE', label: `Safe (${fmtSignedFrames(onBlock)}) vs 4f jab`, punishable: false, window: 0 };
  const win = Math.abs(onBlock);
  if (win <= 5) return { status: 'LIGHT_PUNISH', label: `Light Punishable (${win}f window — 4f/5f normals)`, punishable: true, window: win };
  if (win <= 8) return { status: 'MED_PUNISH', label: `Medium Punishable (${win}f window — 6f–8f starters)`, punishable: true, window: win };
  return { status: 'HEAVY_PUNISH', label: `Heavy / Full Combo Punishable (${win}f window)`, punishable: true, window: win };
}

function renderFrameMeterSvg(move, modifiers, meaty, frameTrap) {
  const startup = Math.max(1, move.startup);
  const active = Math.max(1, move.active);
  const recovery = Math.max(0, move.recovery);
  const total = Math.max(1, startup + active + recovery - 1);
  const startupPre = Math.max(0, startup - 1);

  const cellW = Math.max(10, Math.min(20, Math.floor(540 / Math.max(total, 12))));
  const barX = 24;
  const barY = 58;
  const cellH = 26;
  const width = Math.max(600, barX * 2 + total * cellW + 24);
  const height = 166;

  const rects = [];
  for (let f = 0; f < total; f += 1) {
    let fill = '#64748b'; // recovery
    if (f < startupPre) fill = '#0ea5e9'; // startup
    else if (f < startupPre + active) fill = '#f43f5e'; // active
    const x = barX + f * cellW;
    const isMeatyHit = meaty && meaty.isMeaty && f === startupPre + (meaty.hitActiveFrame - 1);
    rects.push(
      `  <rect x="${x}" y="${barY}" width="${Math.max(4, cellW - 2)}" height="${cellH}" rx="3" fill="${fill}"${isMeatyHit ? ' stroke="#f59e0b" stroke-width="2.5"' : ''} />`
    );
    if ((f + 1) % 5 === 0 || f === 0 || f === total - 1) {
      rects.push(
        `  <text x="${x + (cellW - 2) / 2}" y="${barY + cellH + 14}" text-anchor="middle" font-size="9" font-family="ui-monospace,Consolas,monospace" fill="#475569">${f + 1}</text>`
      );
    }
  }

  const summary = `Total ${total}f (${((total / 60) * 1000).toFixed(1)}ms @ 60fps) | Base oB ${fmtSignedFrames(move.onBlock)} | DR oB ${fmtSignedFrames(modifiers.driveRushOnBlock)} | Burnout oB ${fmtSignedFrames(modifiers.burnoutOnBlock)} | CH ${fmtSignedFrames(modifiers.counterOnHit)} | PC ${fmtSignedFrames(modifiers.punishCounterOnHit)}`;
  const extraLine = frameTrap
    ? `Frame Trap Gap: ${frameTrap.gap}f (${frameTrap.verdict})`
    : meaty && meaty.isMeaty
      ? `Meaty Hit on Active Frame #${meaty.hitActiveFrame}/${active} (${fmtSignedFrames(meaty.bonus)} bonus -> oB ${fmtSignedFrames(meaty.onBlock)}, oH ${fmtSignedFrames(meaty.onHit)})`
      : `Punish Status: ${classifyPunishWindow(move.onBlock).label}`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="60fps Fighting Game Frame Meter">`,
    `  <rect width="${width}" height="${height}" fill="#f8fafc" rx="12" />`,
    `  <text x="24" y="26" font-size="13" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">${escapeHtml(move.name)} — 60fps Frame Meter (S:${startup} / A:${active} / R:${recovery})</text>`,
    `  <text x="24" y="44" font-size="11" font-family="ui-monospace,Consolas,monospace" fill="#475569">${escapeHtml(summary)}</text>`,
    ...rects,
    `  <rect x="24" y="116" width="12" height="12" rx="2" fill="#0ea5e9" /><text x="42" y="126" font-size="11" font-family="Inter,system-ui,sans-serif" fill="#334155">Startup (${startupPre}f pre-hit)</text>`,
    `  <rect x="172" y="116" width="12" height="12" rx="2" fill="#f43f5e" /><text x="190" y="126" font-size="11" font-family="Inter,system-ui,sans-serif" fill="#334155">Active (${active}f)</text>`,
    `  <rect x="280" y="116" width="12" height="12" rx="2" fill="#64748b" /><text x="298" y="126" font-size="11" font-family="Inter,system-ui,sans-serif" fill="#334155">Recovery (${recovery}f)</text>`,
    `  <text x="24" y="150" font-size="11.5" font-weight="600" font-family="Inter,system-ui,sans-serif" fill="#1e293b">${escapeHtml(extraLine)}</text>`,
    `</svg>`,
  ].join('\n');
}

/**
 * 34 (Tool #36). Fighting Game 60fps Frame Data, Drive Rush (+4f), Burnout (+4f),
 * Counter (+2f) / Punish Counter (+4f), Meaty Active-Frame Advantage & Punish/Frame-Trap Calculator.
 */
export function calculateFightingFrameDataAndPunish(specText, mode = 'auto') {
  const raw = String(specText ?? '').trim();
  const reqMode = ['auto', 'frame', 'meaty', 'trap'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Enter move frame data (e.g. "move: cr.MP\\nstartup: 6\\nactive: 4\\nrecovery: 14\\nonBlock: -1\\nonHit: +5") or pipe-separated move rows.',
      mode: reqMode,
      moves: [],
      primary: null,
      modifiers: null,
      meaty: null,
      frameTrap: null,
      punish: null,
      svg: '',
      markdownReport: '',
    };
  }

  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('//'));

  const kv = {};
  const pipeMoves = [];

  for (const line of lines) {
    if (line.includes('|')) {
      const cols = line.split('|').map((c) => c.trim()).filter((_, idx, arr) => !(idx === 0 && arr[0] === '') && !(idx === arr.length - 1 && arr[arr.length - 1] === ''));
      if (cols.length >= 4 && !/^move$/i.test(cols[0]) && !/^-+$/.test(cols[0])) {
        const s = parseInt(cols[1], 10);
        const a = parseInt(cols[2], 10);
        const r = parseInt(cols[3], 10);
        const ob = cols[4] !== undefined ? parseInt(cols[4], 10) : 0;
        const oh = cols[5] !== undefined ? parseInt(cols[5], 10) : 0;
        if (Number.isFinite(s) && Number.isFinite(a) && Number.isFinite(r)) {
          pipeMoves.push({
            name: cols[0] || `Move ${pipeMoves.length + 1}`,
            startup: Math.max(1, s),
            active: Math.max(1, a),
            recovery: Math.max(0, r),
            onBlock: Number.isFinite(ob) ? ob : 0,
            onHit: Number.isFinite(oh) ? oh : 0,
          });
        }
      }
      continue;
    }
    const m = line.match(/^([A-Za-z0-9_\s-]+?)\s*[:=]\s*(.+)$/);
    if (m) {
      const k = m[1].trim().toLowerCase().replace(/[\s_-]+/g, '');
      kv[k] = m[2].trim();
    }
  }

  const parseNum = (keys, fallback = null) => {
    for (const k of keys) {
      if (kv[k] !== undefined) {
        const n = parseInt(kv[k].replace(/[^\d+-]/g, ''), 10);
        if (Number.isFinite(n)) return n;
      }
    }
    return fallback;
  };
  const parseBool = (keys, fallback = false) => {
    for (const k of keys) {
      if (kv[k] !== undefined) {
        return /^(1|true|yes|on)$/i.test(kv[k]);
      }
    }
    return fallback;
  };

  let moves = [...pipeMoves];
  const kvStartup = parseNum(['startup', 'start', 's']);
  const kvActive = parseNum(['active', 'act', 'a']);
  const kvRecovery = parseNum(['recovery', 'rec', 'r']);
  if (!moves.length && kvStartup !== null) {
    moves.push({
      name: kv.move || kv.name || 'Custom Move',
      startup: Math.max(1, kvStartup),
      active: Math.max(1, kvActive ?? 3),
      recovery: Math.max(0, kvRecovery ?? 14),
      onBlock: parseNum(['onblock', 'block', 'ob'], -2),
      onHit: parseNum(['onhit', 'hit', 'oh'], 3),
    });
  }

  if (!moves.length) {
    return {
      ok: false,
      error: 'Could not parse move frame data. Provide startup/active/recovery/onBlock/onHit lines or "Move | Startup | Active | Recovery | OnBlock | OnHit".',
      mode: reqMode,
      moves: [],
      primary: null,
      modifiers: null,
      meaty: null,
      frameTrap: null,
      punish: null,
      svg: '',
      markdownReport: '',
    };
  }

  const enrichedMoves = moves.map((mv) => {
    const totalFrames = mv.startup + mv.active + mv.recovery - 1;
    const durationMs = Number(((totalFrames / 60) * 1000).toFixed(1));
    const driveRushOnBlock = mv.onBlock + 4;
    const driveRushOnHit = mv.onHit + 4;
    const burnoutOnBlock = mv.onBlock + 4;
    const driveRushBurnoutOnBlock = mv.onBlock + 8;
    const counterOnHit = mv.onHit + 2;
    const punishCounterOnHit = mv.onHit + 4;
    const driveRushPunishCounterOnHit = mv.onHit + 8;
    const punish = classifyPunishWindow(mv.onBlock);
    return {
      ...mv,
      totalFrames,
      durationMs,
      driveRushOnBlock,
      driveRushOnHit,
      burnoutOnBlock,
      driveRushBurnoutOnBlock,
      counterOnHit,
      punishCounterOnHit,
      driveRushPunishCounterOnHit,
      punish,
    };
  });

  const primary = enrichedMoves[0];
  const useDriveRush = parseBool(['driverush', 'dr'], false);
  const useBurnout = parseBool(['burnout', 'bo'], false);
  const knockdown = parseNum(['knockdown', 'kd', 'oki'], null);
  const frameKill = parseNum(['framekill', 'setup', 'dash', 'fk'], 0);
  const explicitMeatyActive = parseNum(['meatyactive', 'hitactive', 'activeframe'], null);
  const followupStartup = parseNum(['followup', 'followupstartup', 'nextstartup', 'trapstartup'], enrichedMoves.length >= 2 ? enrichedMoves[1].startup : null);
  const defenderJab = Math.max(1, parseNum(['defenderjab', 'fastestjab', 'jab'], 4));

  // Meaty active-frame advantage calculation
  let meaty = null;
  if (knockdown !== null || explicitMeatyActive !== null || reqMode === 'meaty') {
    let hitActiveFrame = explicitMeatyActive;
    let remainingKd = null;
    let status = 'MEATY';
    let note = '';

    if (knockdown !== null) {
      remainingKd = knockdown - frameKill;
      const maxActiveAt = primary.startup + primary.active - 1;
      if (remainingKd < primary.startup) {
        status = 'TOO_LATE';
        hitActiveFrame = 1;
        note = `Remaining knockdown (+${remainingKd}f) is shorter than ${primary.startup}f startup — leaves a ${primary.startup - remainingKd}f gap on wakeup.`;
      } else if (remainingKd > maxActiveAt) {
        status = 'WHIFFS_EARLY';
        hitActiveFrame = primary.active;
        note = `Remaining knockdown (+${remainingKd}f) exceeds last active frame (${maxActiveAt}f) — add ${remainingKd - maxActiveAt}f to ${remainingKd - primary.startup}f of frame-kill.`;
      } else {
        hitActiveFrame = remainingKd - primary.startup + 1;
        status = hitActiveFrame > 1 ? 'MEATY' : 'FIRST_ACTIVE';
        note = `Hits on active frame #${hitActiveFrame} of ${primary.active}, granting ${fmtSignedFrames(hitActiveFrame - 1)} extra advantage on hit and block.`;
      }
    } else {
      const clamped = Math.max(1, Math.min(primary.active, hitActiveFrame ?? primary.active));
      hitActiveFrame = clamped;
      status = hitActiveFrame > 1 ? 'MEATY' : 'FIRST_ACTIVE';
      note = `Simulated hitting on active frame #${hitActiveFrame} of ${primary.active} (${fmtSignedFrames(hitActiveFrame - 1)} meaty bonus).`;
    }

    const bonus = status === 'MEATY' || status === 'FIRST_ACTIVE' ? Math.max(0, hitActiveFrame - 1) : 0;
    meaty = {
      isMeaty: status === 'MEATY' || status === 'FIRST_ACTIVE',
      status,
      knockdown,
      frameKill,
      remainingKd,
      hitActiveFrame,
      totalActiveFrames: primary.active,
      bonus,
      onBlock: primary.onBlock + bonus,
      onHit: primary.onHit + bonus,
      driveRushOnBlock: primary.driveRushOnBlock + bonus,
      burnoutOnBlock: primary.burnoutOnBlock + bonus,
      counterOnHit: primary.counterOnHit + bonus,
      punishCounterOnHit: primary.punishCounterOnHit + bonus,
      note,
    };
  }

  // Active advantage taking optional DR / Burnout / Meaty flags into account
  const effectiveOnBlock =
    primary.onBlock +
    (useDriveRush ? 4 : 0) +
    (useBurnout ? 4 : 0) +
    (meaty && meaty.isMeaty && reqMode === 'meaty' ? meaty.bonus : 0);

  // Frame-trap & punish gap analysis
  let frameTrap = null;
  if (followupStartup !== null || reqMode === 'trap') {
    const fStart = Math.max(1, followupStartup ?? 5);
    const gap = fStart - effectiveOnBlock;
    let classification = 'INTERRUPTIBLE';
    let verdict = '';
    if (gap <= 0) {
      classification = 'TRUE_BLOCKSTRING';
      verdict = `True blockstring (0f gap; defender locked in continuous blockstun).`;
    } else if (gap < defenderJab) {
      classification = 'FRAME_TRAP';
      verdict = `Tight ${gap}f frame trap — beats defender ${defenderJab}f jab with Counter Hit (+2f)!`;
    } else if (gap === defenderJab) {
      classification = 'TRADE';
      verdict = `${gap}f gap trades with defender ${defenderJab}f jab.`;
    } else {
      classification = 'INTERRUPTIBLE';
      verdict = `${gap}f gap is interruptible by defender ${defenderJab}f jab (${gap - defenderJab}f margin).`;
    }
    frameTrap = {
      firstMove: primary.name,
      effectiveOnBlock,
      followupStartup: fStart,
      defenderJab,
      gap: Math.max(0, gap),
      rawGap: gap,
      classification,
      verdict,
    };
  }

  const modifiers = {
    baseOnBlock: primary.onBlock,
    baseOnHit: primary.onHit,
    driveRushDelta: 4,
    burnoutBlockDelta: 4,
    counterHitDelta: 2,
    punishCounterDelta: 4,
    driveRushOnBlock: primary.driveRushOnBlock,
    driveRushOnHit: primary.driveRushOnHit,
    burnoutOnBlock: primary.burnoutOnBlock,
    driveRushBurnoutOnBlock: primary.driveRushBurnoutOnBlock,
    counterOnHit: primary.counterOnHit,
    punishCounterOnHit: primary.punishCounterOnHit,
    driveRushPunishCounterOnHit: primary.driveRushPunishCounterOnHit,
    effectiveOnBlock,
  };

  const punishThresholds = [4, 5, 6, 7, 8, 10];
  const basePunishWindow = primary.onBlock < 0 ? Math.abs(primary.onBlock) : 0;
  const punish = {
    ...primary.punish,
    driveRushPunish: classifyPunishWindow(primary.driveRushOnBlock),
    burnoutPunish: classifyPunishWindow(primary.burnoutOnBlock),
    punishableByStartups: punishThresholds.filter((st) => st <= basePunishWindow),
  };

  const detectedMode = reqMode !== 'auto'
    ? reqMode
    : meaty && knockdown !== null
      ? 'meaty'
      : frameTrap
        ? 'trap'
        : 'frame';

  const svg = renderFrameMeterSvg(primary, modifiers, meaty, frameTrap);

  const mdLines = [
    `### 60fps Frame Data & Punish Report — ${primary.name}`,
    '',
    '| Move | Startup | Active | Recovery | Total (60fps) | Base oB / oH | DR (+4f) oB / oH | Burnout (+4f) oB | CH (+2f) / PC (+4f) | Punish Status |',
    '| --- | ---: | ---: | ---: | ---: | :---: | :---: | :---: | :---: | --- |',
    ...enrichedMoves.map(
      (mv) =>
        `| **${escapeMdCell(mv.name)}** | ${mv.startup}f | ${mv.active}f | ${mv.recovery}f | ${mv.totalFrames}f (${mv.durationMs}ms) | ${fmtSignedFrames(mv.onBlock)} / ${fmtSignedFrames(mv.onHit)} | ${fmtSignedFrames(mv.driveRushOnBlock)} / ${fmtSignedFrames(mv.driveRushOnHit)} | ${fmtSignedFrames(mv.burnoutOnBlock)} | ${fmtSignedFrames(mv.counterOnHit)} / ${fmtSignedFrames(mv.punishCounterOnHit)} | ${escapeMdCell(mv.punish.status)} |`
    ),
  ];

  if (meaty) {
    mdLines.push(
      '',
      '#### Meaty Active-Frame Advantage',
      `- **Status**: \`${meaty.status}\` — ${meaty.note}`,
      `- **Meaty On Block / On Hit**: \`${fmtSignedFrames(meaty.onBlock)}\` / \`${fmtSignedFrames(meaty.onHit)}\` (Bonus: \`${fmtSignedFrames(meaty.bonus)}\`)`,
      `- **Meaty + Burnout oB**: \`${fmtSignedFrames(meaty.burnoutOnBlock)}\` | **Meaty + Counter Hit**: \`${fmtSignedFrames(meaty.counterOnHit)}\` | **Meaty + Punish Counter**: \`${fmtSignedFrames(meaty.punishCounterOnHit)}\``
    );
  }

  if (frameTrap) {
    mdLines.push(
      '',
      '#### Frame-Trap & Gap Analysis',
      `- **Sequence**: \`${frameTrap.firstMove}\` (${fmtSignedFrames(frameTrap.effectiveOnBlock)} effective oB) -> \`${frameTrap.followupStartup}f\` follow-up`,
      `- **Gap**: \`${frameTrap.gap}f\` (\`${frameTrap.classification}\`) — ${frameTrap.verdict}`
    );
  }

  mdLines.push(
    '',
    '#### Punish Window Breakdown',
    `- **Base**: ${punish.label}${punish.punishableByStartups.length ? ` (punished by ${punish.punishableByStartups.map((s) => `${s}f`).join(', ')} starters)` : ''}`,
    `- **After Drive Rush (+4f)**: ${punish.driveRushPunish.label}`,
    `- **Defender in Burnout (+4f)**: ${punish.burnoutPunish.label}`
  );

  return {
    ok: true,
    error: '',
    mode: detectedMode,
    moves: enrichedMoves,
    primary,
    modifiers,
    meaty,
    frameTrap,
    punish,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 35. Seeded Mulberry32 Monte Carlo EV/Quantiles/CVaR + Fractional Kelly Lab
// ============================================================================

function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sortedQuantile(sortedArr, q) {
  if (!sortedArr.length) return 0;
  const clamped = Math.max(0, Math.min(1, q));
  const pos = (sortedArr.length - 1) * clamped;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sortedArr[lo];
  const frac = pos - lo;
  return sortedArr[lo] + (sortedArr[hi] - sortedArr[lo]) * frac;
}

function solveOptimalKellyFraction(outcomes) {
  // Outcomes have { prob, returnMultiple } where net return per $1 risked is returnMultiple (loss = -1).
  const expectedReturn = outcomes.reduce((acc, o) => acc + o.prob * o.returnMultiple, 0);
  if (expectedReturn <= 0) return { rawFraction: expectedReturn, fullFraction: 0 };

  const minRet = Math.min(...outcomes.map((o) => o.returnMultiple));
  if (minRet >= 0) return { rawFraction: 1, fullFraction: 1 };

  // Closed-form exact check for standard 2-outcome binary wager (r_win = b > 0, r_loss = -1)
  if (outcomes.length === 2) {
    const win = outcomes.find((o) => o.returnMultiple > 0);
    const loss = outcomes.find((o) => o.returnMultiple < 0);
    if (win && loss && Math.abs(loss.returnMultiple + 1) < 1e-9) {
      const b = win.returnMultiple;
      const p = win.prob;
      const raw = (p * b - (1 - p)) / b;
      return { rawFraction: raw, fullFraction: Math.max(0, Math.min(0.9999, raw)) };
    }
  }

  // Concave golden-section maximization of E[ln(1 + f * r)] on [0, fUpper]
  const fUpper = Math.min(1, (-1 / minRet) * 0.999);
  const evalLog = (f) =>
    outcomes.reduce((acc, o) => {
      const inside = 1 + f * o.returnMultiple;
      return acc + o.prob * Math.log(Math.max(1e-12, inside));
    }, 0);

  let lo = 0;
  let hi = fUpper;
  const phi = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 64; i += 1) {
    const m1 = hi - phi * (hi - lo);
    const m2 = lo + phi * (hi - lo);
    if (evalLog(m1) < evalLog(m2)) lo = m1;
    else hi = m2;
  }
  const best = (lo + hi) / 2;
  return { rawFraction: best, fullFraction: Math.max(0, Math.min(1, best)) };
}

function renderMonteCarloSvg(mc, kelly, seed, trials) {
  const width = 640;
  const height = 220;
  const padL = 56;
  const padR = 24;
  const padT = 50;
  const padB = 46;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const metrics = [
    { label: 'CVaR 5%', val: mc.cvar5, color: '#dc2626' },
    { label: 'P25', val: mc.p25, color: '#f59e0b' },
    { label: 'P50 (Med)', val: mc.p50, color: '#4f46e5' },
    { label: 'EV (Mean)', val: mc.ev, color: '#059669' },
    { label: 'P75', val: mc.p75, color: '#0ea5e9' },
    { label: 'P90', val: mc.p90, color: '#7c3aed' },
  ];

  const minVal = Math.min(0, ...metrics.map((m) => m.val));
  const maxVal = Math.max(1, ...metrics.map((m) => m.val));
  const span = Math.max(1e-6, maxVal - minVal);
  const zeroY = padT + ((maxVal - 0) / span) * chartH;

  const barStep = chartW / metrics.length;
  const barW = Math.min(58, barStep - 16);

  const bars = metrics.map((m, i) => {
    const x = Math.round(padL + i * barStep + (barStep - barW) / 2);
    const yVal = padT + ((maxVal - m.val) / span) * chartH;
    const rectY = Math.min(yVal, zeroY);
    const rectH = Math.max(2, Math.abs(yVal - zeroY));
    const txtY = m.val >= 0 ? rectY - 5 : rectY + rectH + 12;
    return [
      `  <rect x="${x}" y="${rectY.toFixed(1)}" width="${barW}" height="${rectH.toFixed(1)}" rx="4" fill="${m.color}" />`,
      `  <text x="${x + barW / 2}" y="${txtY.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" font-family="ui-monospace,Consolas,monospace" fill="#0f172a">${m.val >= 0 ? '+' : ''}${m.val.toFixed(2)}</text>`,
      `  <text x="${x + barW / 2}" y="${height - 16}" text-anchor="middle" font-size="10.5" font-family="Inter,system-ui,sans-serif" fill="#475569">${escapeHtml(m.label)}</text>`,
    ].join('\n');
  });

  const sub = `Seed ${seed} | ${trials} Mulberry32 trials | Full Kelly ${(kelly.fullFraction * 100).toFixed(2)}% | Half Kelly ${(kelly.fullFraction * 50).toFixed(2)}% | Quarter Kelly ${(kelly.fullFraction * 25).toFixed(2)}%`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Monte Carlo EV Quantiles and CVaR Chart">`,
    `  <rect width="${width}" height="${height}" fill="#f8fafc" rx="12" />`,
    `  <text x="20" y="24" font-size="13" font-weight="700" font-family="Inter,system-ui,sans-serif" fill="#0f172a">Deterministic Monte Carlo Distribution Quantiles &amp; CVaR 5%</text>`,
    `  <text x="20" y="40" font-size="10.5" font-family="ui-monospace,Consolas,monospace" fill="#475569">${escapeHtml(sub)}</text>`,
    `  <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />`,
    ...bars,
    `</svg>`,
  ].join('\n');
}

/**
 * 35 (Tool #37). Seeded Mulberry32 deterministic Monte Carlo quantile calculator
 * (P10/P25/P50/P75/P90/EV/CVaR 5%) + Fractional Kelly (0.25x / 0.5x / 1x) bankroll sizing.
 */
export function runMonteCarloEvAndKelly(specText, mode = 'auto') {
  const raw = String(specText ?? '').trim();
  const reqMode = ['auto', 'montecarlo', 'kelly', 'both'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Enter simulation parameters (e.g. "seed: 42\\ntrials: 5000\\nbankroll: 10000\\nwinProb: 0.56\\nodds: 1.0") or discrete "outcome: Label, prob, payoff" lines.',
      mode: reqMode,
      seed: 42,
      trials: 0,
      analyticalEv: 0,
      monteCarlo: null,
      kelly: null,
      svg: '',
      markdownReport: '',
    };
  }

  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('//'));

  const kv = {};
  const rawOutcomes = [];

  for (const line of lines) {
    const outM = line.match(/^(?:outcome|tier|branch)\s*[:=]\s*(.+)$/i);
    if (outM) {
      const parts = outM[1].split(/[,|]/).map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 3) {
        const label = parts[0];
        const probRaw = parts[1].endsWith('%') ? parseFloat(parts[1]) / 100 : parseFloat(parts[1]);
        const payoff = parseFloat(parts[2]);
        if (Number.isFinite(probRaw) && probRaw > 0 && Number.isFinite(payoff)) {
          rawOutcomes.push({ label, prob: probRaw, payoff });
        }
      } else if (parts.length === 2) {
        const probRaw = parts[0].endsWith('%') ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
        const payoff = parseFloat(parts[1]);
        if (Number.isFinite(probRaw) && probRaw > 0 && Number.isFinite(payoff)) {
          rawOutcomes.push({ label: `Outcome ${rawOutcomes.length + 1}`, prob: probRaw, payoff });
        }
      }
      continue;
    }
    const kvM = line.match(/^([A-Za-z0-9_\s-]+?)\s*[:=]\s*(.+)$/);
    if (kvM) {
      kv[kvM[1].trim().toLowerCase().replace(/[\s_-]+/g, '')] = kvM[2].trim();
    }
  }

  const getFloat = (keys, fallback) => {
    for (const k of keys) {
      if (kv[k] !== undefined) {
        const s = kv[k].trim();
        const v = s.endsWith('%') ? parseFloat(s) / 100 : parseFloat(s);
        if (Number.isFinite(v)) return v;
      }
    }
    return fallback;
  };

  const seed = Math.max(1, Math.floor(Math.abs(getFloat(['seed', 'rngseed'], 42))));
  const trials = Math.max(100, Math.min(50000, Math.floor(getFloat(['trials', 'samples', 'iterations', 'n'], 5000))));
  const rounds = Math.max(1, Math.min(200, Math.floor(getFloat(['rounds', 'horizon', 'bets'], 25))));
  const bankroll = Math.max(1, getFloat(['bankroll', 'capital', 'budget'], 10000));
  const cost = Math.max(0, getFloat(['cost', 'stake', 'price', 'entry'], 100));

  let outcomes = [];
  let modelType = 'discrete';

  if (rawOutcomes.length >= 2) {
    const probSum = rawOutcomes.reduce((s, o) => s + o.prob, 0);
    if (probSum <= 0) {
      return {
        ok: false,
        error: 'Outcome probabilities must sum to a positive number.',
        mode: reqMode,
        seed,
        trials: 0,
        analyticalEv: 0,
        monteCarlo: null,
        kelly: null,
        svg: '',
        markdownReport: '',
      };
    }
    const baseCost = cost > 0 ? cost : 100;
    outcomes = rawOutcomes.map((o) => {
      const normProb = o.prob / probSum;
      const netProfit = o.payoff - cost;
      const returnMultiple = netProfit / baseCost;
      return { label: o.label, prob: normProb, payoff: o.payoff, netProfit, returnMultiple };
    });
  } else {
    modelType = 'binary';
    const winProbRaw = getFloat(['winprob', 'prob', 'p', 'winrate', 'edgeprob'], 0.56);
    const winProb = winProbRaw > 1 ? winProbRaw / 100 : winProbRaw;
    if (!(winProb > 0 && winProb < 1)) {
      return {
        ok: false,
        error: 'winProb must be strictly between 0 and 1 (e.g. 0.56 or 56%).',
        mode: reqMode,
        seed,
        trials: 0,
        analyticalEv: 0,
        monteCarlo: null,
        kelly: null,
        svg: '',
        markdownReport: '',
      };
    }
    const netOdds = getFloat(['odds', 'netodds', 'b', 'payoffratio'], null);
    const winProfit = netOdds !== null ? netOdds * cost : getFloat(['winpayoff', 'winprofit', 'win'], cost);
    const lossAmount = Math.abs(getFloat(['losspayoff', 'loss', 'risk'], cost));
    const b = lossAmount > 0 ? winProfit / lossAmount : 1;
    outcomes = [
      { label: 'Win', prob: winProb, payoff: cost + winProfit, netProfit: winProfit, returnMultiple: b },
      { label: 'Loss', prob: 1 - winProb, payoff: Math.max(0, cost - lossAmount), netProfit: -lossAmount, returnMultiple: -1 },
    ];
  }

  // Analytical EV per single round/draw
  const analyticalEv = outcomes.reduce((s, o) => s + o.prob * o.netProfit, 0);

  // Build cumulative probability thresholds for Mulberry32 sampling
  const cdf = [];
  let accP = 0;
  for (const o of outcomes) {
    accP += o.prob;
    cdf.push({ threshold: accP, outcome: o });
  }
  cdf[cdf.length - 1].threshold = 1.01;

  // Run deterministic Mulberry32 Monte Carlo for `rounds` independent draws per trial (or 1 draw if rounds === 1)
  // For single-bet EV clarity when modelType==='discrete' and rounds wasn't explicitly set, evaluate cumulative `evalRounds`
  const explicitRounds = kv.rounds !== undefined || kv.horizon !== undefined || kv.bets !== undefined;
  const mcRounds = explicitRounds ? rounds : 1;
  const rng = mulberry32(seed);
  const sampleNet = new Array(trials);
  let sumNet = 0;
  let positiveCount = 0;

  for (let t = 0; t < trials; t += 1) {
    let totalNet = 0;
    for (let r = 0; r < mcRounds; r += 1) {
      const u = rng();
      let picked = cdf[cdf.length - 1].outcome;
      for (let j = 0; j < cdf.length; j += 1) {
        if (u <= cdf[j].threshold) {
          picked = cdf[j].outcome;
          break;
        }
      }
      totalNet += picked.netProfit;
    }
    sampleNet[t] = totalNet;
    sumNet += totalNet;
    if (totalNet > 0) positiveCount += 1;
  }

  const mcEv = sumNet / trials;
  let sumSq = 0;
  for (let t = 0; t < trials; t += 1) {
    const d = sampleNet[t] - mcEv;
    sumSq += d * d;
  }
  const stdDev = Math.sqrt(sumSq / trials);

  sampleNet.sort((a, b) => a - b);
  const tailCount = Math.max(1, Math.floor(trials * 0.05));
  let tailSum = 0;
  for (let i = 0; i < tailCount; i += 1) tailSum += sampleNet[i];
  const cvar5 = tailSum / tailCount;

  const monteCarlo = {
    roundsPerTrial: mcRounds,
    ev: Number(mcEv.toFixed(4)),
    stdDev: Number(stdDev.toFixed(4)),
    p10: Number(sortedQuantile(sampleNet, 0.1).toFixed(4)),
    p25: Number(sortedQuantile(sampleNet, 0.25).toFixed(4)),
    p50: Number(sortedQuantile(sampleNet, 0.5).toFixed(4)),
    p75: Number(sortedQuantile(sampleNet, 0.75).toFixed(4)),
    p90: Number(sortedQuantile(sampleNet, 0.9).toFixed(4)),
    cvar5: Number(cvar5.toFixed(4)),
    min: Number(sampleNet[0].toFixed(4)),
    max: Number(sampleNet[trials - 1].toFixed(4)),
    probPositive: Number(((positiveCount / trials) * 100).toFixed(2)),
  };

  // Fractional Kelly Criterion (0.25x, 0.50x, 1.00x) + deterministic path simulation
  const { rawFraction, fullFraction } = solveOptimalKellyFraction(outcomes);
  const kellySimPaths = Math.min(1000, trials);
  const kellyHorizon = rounds;

  const multipliers = [
    { label: 'Quarter Kelly (0.25x)', multiplier: 0.25 },
    { label: 'Half Kelly (0.50x)', multiplier: 0.5 },
    { label: 'Full Kelly (1.00x)', multiplier: 1.0 },
  ];

  const tiers = multipliers.map(({ label, multiplier }, tierIdx) => {
    const fraction = fullFraction * multiplier;
    const expectedGrowth = outcomes.reduce((acc, o) => {
      const inside = 1 + fraction * o.returnMultiple;
      return acc + o.prob * Math.log(Math.max(1e-12, inside));
    }, 0);

    const pathRng = mulberry32(seed + (tierIdx + 1) * 1009);
    const ends = new Array(kellySimPaths);
    let drawdown30Hits = 0;
    for (let p = 0; p < kellySimPaths; p += 1) {
      let bal = bankroll;
      let peak = bankroll;
      let hitDd = false;
      for (let step = 0; step < kellyHorizon; step += 1) {
        const u = pathRng();
        let picked = cdf[cdf.length - 1].outcome;
        for (let j = 0; j < cdf.length; j += 1) {
          if (u <= cdf[j].threshold) {
            picked = cdf[j].outcome;
            break;
          }
        }
        bal = Math.max(0, bal * (1 + fraction * picked.returnMultiple));
        if (bal > peak) peak = bal;
        if (peak > 0 && (peak - bal) / peak >= 0.3) hitDd = true;
      }
      ends[p] = bal;
      if (hitDd) drawdown30Hits += 1;
    }
    ends.sort((a, b) => a - b);

    return {
      label,
      multiplier,
      fraction: Number(fraction.toFixed(6)),
      pct: Number((fraction * 100).toFixed(2)),
      stake: Number((bankroll * fraction).toFixed(2)),
      expectedGrowthPct: Number((expectedGrowth * 100).toFixed(4)),
      medianEndBankroll: Number(sortedQuantile(ends, 0.5).toFixed(2)),
      p25EndBankroll: Number(sortedQuantile(ends, 0.25).toFixed(2)),
      drawdown30Pct: Number(((drawdown30Hits / kellySimPaths) * 100).toFixed(1)),
    };
  });

  const kelly = {
    bankroll,
    horizonRounds: kellyHorizon,
    hasPositiveEdge: fullFraction > 0,
    rawFraction: Number(rawFraction.toFixed(6)),
    fullFraction: Number(fullFraction.toFixed(6)),
    fullPct: Number((fullFraction * 100).toFixed(2)),
    tiers,
  };

  const detectedMode = reqMode === 'auto' ? 'both' : reqMode;
  const svg = renderMonteCarloSvg(monteCarlo, kelly, seed, trials);

  const mdLines = [
    `### Deterministic Monte Carlo EV & Fractional Kelly Report`,
    `- **PRNG**: Seeded Mulberry32 (\`seed=${seed}\`, \`trials=${trials}\`, \`model=${modelType}\`)`,
    `- **Analytical EV / Round**: \`${analyticalEv >= 0 ? '+' : ''}${analyticalEv.toFixed(2)}\` | **Simulated EV**: \`${monteCarlo.ev >= 0 ? '+' : ''}${monteCarlo.ev.toFixed(2)}\` (StdDev \`${monteCarlo.stdDev.toFixed(2)}\`)`,
    `- **Quantiles**: P10 \`${monteCarlo.p10.toFixed(2)}\` | **P25 \`${monteCarlo.p25.toFixed(2)}\`** | **P50 \`${monteCarlo.p50.toFixed(2)}\`** | **P75 \`${monteCarlo.p75.toFixed(2)}\`** | P90 \`${monteCarlo.p90.toFixed(2)}\``,
    `- **Tail Risk (CVaR 5%)**: \`${monteCarlo.cvar5.toFixed(2)}\` | **Prob(Profit > 0)**: \`${monteCarlo.probPositive}%\``,
    '',
    `#### Fractional Kelly Bankroll Sizing (Bankroll: ${bankroll.toFixed(2)}, Horizon: ${kellyHorizon} rounds)`,
    '| Sizing Tier | Multiplier | Stake % | Optimal Stake | Log Growth / Bet | Median Terminal | >=30% Drawdown Risk |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...tiers.map(
      (tr) =>
        `| **${tr.label}** | ${tr.multiplier.toFixed(2)}x | ${tr.pct.toFixed(2)}% | ${tr.stake.toFixed(2)} | ${tr.expectedGrowthPct.toFixed(3)}% | ${tr.medianEndBankroll.toFixed(2)} | ${tr.drawdown30Pct.toFixed(1)}% |`
    ),
  ];

  return {
    ok: true,
    error: '',
    mode: detectedMode,
    seed,
    trials,
    modelType,
    analyticalEv: Number(analyticalEv.toFixed(4)),
    outcomes,
    monteCarlo,
    kelly,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 36. Log Parser, Drain-Style Template Clusterer & PII/Bearer Token Redactor
// ============================================================================

function parseSingleLogLine(line) {
  const trimmed = line.trim();
  // 1. JSONL format
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const obj = JSON.parse(trimmed);
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        const levelRaw = String(obj.level || obj.severity || obj.lvl || 'INFO').toUpperCase();
        const msg = String(obj.msg || obj.message || obj.error || obj.event || JSON.stringify(obj));
        const extra = [];
        for (const k of ['method', 'path', 'url', 'status', 'ip', 'client_ip', 'user', 'email', 'trace_id', 'request_id']) {
          if (obj[k] !== undefined && !msg.includes(String(obj[k]))) {
            extra.push(`${k}=${obj[k]}`);
          }
        }
        return {
          format: 'jsonl',
          level: /^(ERR|ERROR|FATAL|CRIT)/i.test(levelRaw) ? 'ERROR' : /^(WARN|WARNING)/i.test(levelRaw) ? 'WARN' : 'INFO',
          message: extra.length ? `${msg} ${extra.join(' ')}` : msg,
        };
      }
    } catch {
      // fall through
    }
  }

  // 2. Nginx / Apache Combined Access Log
  const nginxM = trimmed.match(
    /^(\S+)\s+\S+\s+\S+\s+\[([^\]]+)\]\s+"([A-Z]+)\s+(\S+)\s+HTTP\/[\d.]+"\s+(\d{3})\s+(\d+|-)(?:\s+"([^"]*)"\s+"([^"]*)")?/
  );
  if (nginxM) {
    const status = parseInt(nginxM[5], 10);
    const level = status >= 500 ? 'ERROR' : status >= 400 ? 'WARN' : 'INFO';
    return {
      format: 'nginx',
      level,
      message: `${nginxM[1]} ${nginxM[3]} ${nginxM[4]} status=${status} bytes=${nginxM[6]}`,
    };
  }

  // 3. Syslog (RFC-5424 or RFC-3164)
  const syslog5424 = trimmed.match(/^<\d+>\d\s+\S+\s+(\S+)\s+(\S+)\s+\S+\s+\S+\s+(?:-|\[[^\]]*\])\s+(.+)$/);
  if (syslog5424) {
    const body = syslog5424[3];
    const level = /\b(ERROR|ERR|FATAL|CRITICAL|FAIL(?:ED)?)\b/i.test(body)
      ? 'ERROR'
      : /\b(WARN|WARNING|TIMEOUT|RETRY)\b/i.test(body)
        ? 'WARN'
        : 'INFO';
    return {
      format: 'syslog',
      level,
      message: `${syslog5424[2]}: ${body}`,
    };
  }
  const syslog3164 = trimmed.match(/^(?:<\d+>)?([A-Z][a-z]{2}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})\s+(\S+)\s+([^\s:]+)(?:\[\d+\])?:\s+(.+)$/);
  if (syslog3164) {
    const body = syslog3164[4];
    const level = /\b(ERROR|ERR|FATAL|CRITICAL|FAIL(?:ED)?)\b/i.test(body)
      ? 'ERROR'
      : /\b(WARN|WARNING|TIMEOUT|RETRY)\b/i.test(body)
        ? 'WARN'
        : 'INFO';
    return {
      format: 'syslog',
      level,
      message: `${syslog3164[3]}: ${body}`,
    };
  }

  // 4. Generic structured / plaintext log line
  const level = /\b(ERROR|ERR|FATAL|CRITICAL|EXCEPTION|PANIC)\b/i.test(trimmed)
    ? 'ERROR'
    : /\b(WARN|WARNING|TIMEOUT|RETRY)\b/i.test(trimmed)
      ? 'WARN'
      : 'INFO';
  const strippedTs = trimmed.replace(/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?\s+/, '');
  return { format: 'generic', level, message: strippedTs || trimmed };
}

function drainTemplateNormalize(message) {
  let tpl = String(message ?? '').trim();
  // Order matters: UUID -> EMAIL -> IP -> Bearer -> Hex/Hash -> numeric values
  tpl = tpl.replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, '<UUID>');
  tpl = tpl.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '<EMAIL>');
  tpl = tpl.replace(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, '<IP>');
  tpl = tpl.replace(/\b(Bearer)\s+[A-Za-z0-9._~+/-]{6,}=*/gi, '$1 <TOKEN>');
  tpl = tpl.replace(/\b0x[0-9a-f]+\b/gi, '<HEX>');
  tpl = tpl.replace(/\b-?\d+(?:\.\d+)?\b/g, '<NUM>');
  tpl = tpl.replace(/\s+/g, ' ').trim();
  return tpl;
}

function scrubLogPiiLine(line, counts) {
  let out = String(line ?? '');
  // 1. Emails
  out = out.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, () => {
    counts.emails += 1;
    return '[REDACTED_EMAIL]';
  });
  // 2. Bearer / Authorization tokens (pattern-based, zero raw secret prefixes)
  out = out.replace(/\b(Bearer)\s+[A-Za-z0-9._~+/-]{6,}=*/gi, (_, scheme) => {
    counts.bearerTokens += 1;
    return `${scheme} [REDACTED_TOKEN]`;
  });
  // 3. Key-value credentials (token=, api_key=, password=, secret=, authorization=)
  out = out.replace(
    /(\b(?:api[_-]?key|access[_-]?token|auth[_-]?token|refresh[_-]?token|password|passwd|secret|session[_-]?id)\s*[:=]\s*["']?)([^"'\s,&;}\]]+)/gi,
    (_, prefix, val) => {
      if (val.startsWith('[REDACTED')) return `${prefix}${val}`;
      counts.kvSecrets += 1;
      return `${prefix}[REDACTED_SECRET]`;
    }
  );
  // 4. IPv4 addresses (including RFC-5737 documentation IPs and production IPs)
  out = out.replace(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, () => {
    counts.ips += 1;
    return '[REDACTED_IP]';
  });
  // 5. UUIDs when explicitly scrub-requested or standard PII tokens (keep optional count separate? Keep UUIDs readable unless needed; scrub IPv6 too)
  out = out.replace(/\b(?:[0-9a-f]{1,4}:){3,7}[0-9a-f]{1,4}\b/gi, () => {
    counts.ips += 1;
    return '[REDACTED_IP]';
  });
  return out;
}

/**
 * 36 (Tool #38). Parses JSONL, Nginx/Apache, and Syslog lines into Drain-style canonical
 * templates (<IP>, <UUID>, <NUM>, <EMAIL>) AND scrubs emails, IPs (incl. RFC-5737) & Bearer tokens cleanly.
 */
export function clusterLogsAndRedactPii(logText, mode = 'auto') {
  const raw = String(logText ?? '').trim();
  const reqMode = ['auto', 'both', 'cluster', 'redact'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste JSONL, Nginx access logs, or Syslog lines to cluster templates and scrub PII/tokens.',
      mode: reqMode,
      stats: null,
      clusters: [],
      redactedText: '',
      markdownReport: '',
    };
  }

  const lines = raw.replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim().length > 0);
  const formatBreakdown = { jsonl: 0, nginx: 0, syslog: 0, generic: 0 };
  const clusterMap = new Map();
  const redactionBreakdown = { emails: 0, ips: 0, bearerTokens: 0, kvSecrets: 0 };
  const redactedLines = [];
  let errorCount = 0;
  let warnCount = 0;

  for (const line of lines) {
    const parsed = parseSingleLogLine(line);
    formatBreakdown[parsed.format] = (formatBreakdown[parsed.format] || 0) + 1;
    if (parsed.level === 'ERROR') errorCount += 1;
    else if (parsed.level === 'WARN') warnCount += 1;

    const template = drainTemplateNormalize(parsed.message);
    const scrubbedLine = scrubLogPiiLine(line, redactionBreakdown);
    redactedLines.push(scrubbedLine);

    if (!clusterMap.has(template)) {
      clusterMap.set(template, {
        id: `T${clusterMap.size + 1}`,
        template,
        count: 0,
        levels: { ERROR: 0, WARN: 0, INFO: 0 },
        formats: new Set(),
        sample: scrubbedLine,
      });
    }
    const entry = clusterMap.get(template);
    entry.count += 1;
    entry.levels[parsed.level] = (entry.levels[parsed.level] || 0) + 1;
    entry.formats.add(parsed.format);
  }

  const clusters = [...clusterMap.values()]
    .sort((a, b) => b.count - a.count || a.template.localeCompare(b.template))
    .map((c, idx) => ({
      id: `C${idx + 1}`,
      template: c.template,
      count: c.count,
      sharePct: Number(((c.count / lines.length) * 100).toFixed(1)),
      levels: c.levels,
      formats: [...c.formats],
      sample: c.sample,
    }));

  const redactionCount =
    redactionBreakdown.emails +
    redactionBreakdown.ips +
    redactionBreakdown.bearerTokens +
    redactionBreakdown.kvSecrets;

  const stats = {
    totalLines: lines.length,
    clusterCount: clusters.length,
    errorCount,
    warnCount,
    formatBreakdown,
    redactionCount,
    redactionBreakdown,
  };

  const redactedText = redactedLines.join('\n');
  const mdLines = [
    `### Log Template Clustering & PII Redaction Report`,
    `- **Lines Parsed**: ${stats.totalLines} (\`JSONL: ${formatBreakdown.jsonl}\`, \`Nginx: ${formatBreakdown.nginx}\`, \`Syslog: ${formatBreakdown.syslog}\`, \`Generic: ${formatBreakdown.generic}\`)`,
    `- **Canonical Templates**: ${stats.clusterCount} | **Errors**: ${stats.errorCount} | **Warnings**: ${stats.warnCount}`,
    `- **PII & Tokens Scrubbed**: ${redactionCount} total (Emails: ${redactionBreakdown.emails}, IPs: ${redactionBreakdown.ips}, Bearer Tokens: ${redactionBreakdown.bearerTokens}, KV Secrets: ${redactionBreakdown.kvSecrets})`,
    '',
    '| Cluster | Count | Share | Errors / Warns | Drain-Style Canonical Template |',
    '| --- | ---: | ---: | :---: | --- |',
    ...clusters.map(
      (c) =>
        `| \`${c.id}\` | ${c.count} | ${c.sharePct}% | ${c.levels.ERROR} / ${c.levels.WARN} | \`${escapeMdCell(c.template)}\` |`
    ),
  ];

  return {
    ok: true,
    error: '',
    mode: reqMode === 'auto' ? 'both' : reqMode,
    stats,
    clusters,
    redactedText,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 37. Git Merge Conflict Resolver (2-Way / diff3) & GNU Unified Diff Stats
// ============================================================================

function computeLcsUnifiedDiff(beforeText, afterText, beforeName = 'a/before.txt', afterName = 'b/after.txt') {
  const a = beforeText === '' ? [] : beforeText.split('\n');
  const b = afterText === '' ? [] : afterText.split('\n');
  const m = a.length;
  const n = b.length;

  // DP LCS table (bounded gracefully for very large inputs)
  const dp = Array.from({ length: m + 1 }, () => new Uint32Array(n + 1));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
      else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
    }
  }

  const ops = [];
  let i = 0;
  let j = 0;
  let additions = 0;
  let deletions = 0;
  let unchanged = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      ops.push({ type: ' ', text: a[i], oldLine: i + 1, newLine: j + 1 });
      unchanged += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: '-', text: a[i], oldLine: i + 1, newLine: null });
      deletions += 1;
      i += 1;
    } else {
      ops.push({ type: '+', text: b[j], oldLine: null, newLine: j + 1 });
      additions += 1;
      j += 1;
    }
  }
  while (i < m) {
    ops.push({ type: '-', text: a[i], oldLine: i + 1, newLine: null });
    deletions += 1;
    i += 1;
  }
  while (j < n) {
    ops.push({ type: '+', text: b[j], oldLine: null, newLine: j + 1 });
    additions += 1;
    j += 1;
  }

  // Group into GNU unified diff hunks with 3 lines of context
  const ctx = 3;
  const changedIndices = [];
  ops.forEach((op, idx) => {
    if (op.type !== ' ') changedIndices.push(idx);
  });

  if (!changedIndices.length) {
    return {
      fileCount: 1,
      hunkCount: 0,
      additions: 0,
      deletions: 0,
      unchanged,
      files: [{ from: beforeName, to: afterName, additions: 0, deletions: 0, hunks: 0 }],
      unifiedDiff: `--- ${beforeName}\n+++ ${afterName}\n(No differences — files are identical)`,
    };
  }

  const ranges = [];
  for (const idx of changedIndices) {
    const start = Math.max(0, idx - ctx);
    const end = Math.min(ops.length - 1, idx + ctx);
    if (ranges.length && start <= ranges[ranges.length - 1][1] + 1) {
      ranges[ranges.length - 1][1] = Math.max(ranges[ranges.length - 1][1], end);
    } else {
      ranges.push([start, end]);
    }
  }

  const out = [`--- ${beforeName}`, `+++ ${afterName}`];
  for (const [start, end] of ranges) {
    const slice = ops.slice(start, end + 1);
    const oldLines = slice.filter((o) => o.type !== '+');
    const newLines = slice.filter((o) => o.type !== '-');
    const oldStart = oldLines.length ? oldLines[0].oldLine : 0;
    const newStart = newLines.length ? newLines[0].newLine : 0;
    out.push(`@@ -${oldStart},${oldLines.length} +${newStart},${newLines.length} @@`);
    for (const op of slice) {
      out.push(`${op.type}${op.text}`);
    }
  }

  return {
    fileCount: 1,
    hunkCount: ranges.length,
    additions,
    deletions,
    unchanged,
    files: [{ from: beforeName, to: afterName, additions, deletions, hunks: ranges.length }],
    unifiedDiff: out.join('\n'),
  };
}

function parseExistingUnifiedDiff(diffText) {
  const lines = diffText.replace(/\r\n/g, '\n').split('\n');
  const files = [];
  let curFile = null;
  let hunkCount = 0;
  let additions = 0;
  let deletions = 0;
  let unchanged = 0;
  let inHunk = false;

  const ensureFile = () => {
    if (!curFile) {
      curFile = { from: 'a/file', to: 'b/file', additions: 0, deletions: 0, hunks: 0 };
      files.push(curFile);
    }
    return curFile;
  };

  for (const line of lines) {
    if (line.startsWith('diff --git ')) {
      inHunk = false;
      const m = line.match(/^diff --git\s+(\S+)\s+(\S+)/);
      curFile = { from: m ? m[1] : 'a/file', to: m ? m[2] : 'b/file', additions: 0, deletions: 0, hunks: 0 };
      files.push(curFile);
      continue;
    }
    if (line.startsWith('--- ')) {
      inHunk = false;
      if (!curFile || curFile.hunks > 0) {
        curFile = { from: line.slice(4).trim(), to: 'b/file', additions: 0, deletions: 0, hunks: 0 };
        files.push(curFile);
      } else {
        curFile.from = line.slice(4).trim();
      }
      continue;
    }
    if (line.startsWith('+++ ')) {
      ensureFile().to = line.slice(4).trim();
      continue;
    }
    if (/^@@\s+-\d+(?:,\d+)?\s+\+\d+(?:,\d+)?\s+@@/.test(line)) {
      inHunk = true;
      hunkCount += 1;
      ensureFile().hunks += 1;
      continue;
    }
    if (inHunk) {
      if (line.startsWith('+')) {
        additions += 1;
        ensureFile().additions += 1;
      } else if (line.startsWith('-')) {
        deletions += 1;
        ensureFile().deletions += 1;
      } else if (line.startsWith(' ')) {
        unchanged += 1;
      }
    }
  }

  return {
    fileCount: files.length,
    hunkCount,
    additions,
    deletions,
    unchanged,
    files,
    unifiedDiff: diffText.replace(/\r\n/g, '\n'),
  };
}

/**
 * 37 (Tool #39). Resolves 2-way & diff3 3-way Git merge conflicts (`<<<<<<< / ||||||| / ======= / >>>>>>>`)
 * using `ours`, `theirs`, or `both`, OR inspects/generates GNU Unified Diff stats.
 */
export function resolveGitConflictOrUnifiedDiff(inputText, mode = 'auto') {
  const raw = String(inputText ?? '');
  const reqMode = ['auto', 'ours', 'theirs', 'both', 'diff'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw.trim()) {
    return {
      ok: false,
      error: 'Paste Git conflict markers (<<<<<<< / ======= / >>>>>>>), a GNU Unified Diff patch, or two snapshots separated by "--- AFTER ---".',
      mode: reqMode,
      detectedMode: 'none',
      conflict: null,
      diff: null,
      outputText: '',
      markdownReport: '',
    };
  }

  const normalized = raw.replace(/\r\n/g, '\n');
  const hasConflictMarkers = /^<{7}(?:\s|$)/m.test(normalized) && /^={7}$/m.test(normalized) && /^>{7}(?:\s|$)/m.test(normalized);
  const hasUnifiedDiff = /^@@\s+-\d+(?:,\d+)?\s+\+\d+(?:,\d+)?\s+@@/m.test(normalized);

  if (hasConflictMarkers && reqMode !== 'diff') {
    const strategy = ['ours', 'theirs', 'both'].includes(reqMode) ? reqMode : 'ours';
    const lines = normalized.split('\n');
    const hunks = [];
    const outOurs = [];
    const outTheirs = [];
    const outBoth = [];

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.startsWith('<<<<<<<')) {
        const lineStart = i + 1;
        const oursLabel = line.slice(7).trim() || 'HEAD';
        let baseLabel = '';
        let theirsLabel = '';
        const oursLines = [];
        const baseLines = [];
        const theirsLines = [];
        let section = 'ours';
        let closed = false;
        i += 1;

        while (i < lines.length) {
          const cur = lines[i];
          if (cur.startsWith('|||||||') && section === 'ours') {
            section = 'base';
            baseLabel = cur.slice(7).trim() || 'base';
          } else if (cur === '=======' && (section === 'ours' || section === 'base')) {
            section = 'theirs';
          } else if (cur.startsWith('>>>>>>>') && section === 'theirs') {
            theirsLabel = cur.slice(7).trim() || 'incoming';
            closed = true;
            break;
          } else if (section === 'ours') {
            oursLines.push(cur);
          } else if (section === 'base') {
            baseLines.push(cur);
          } else {
            theirsLines.push(cur);
          }
          i += 1;
        }

        if (!closed) {
          return {
            ok: false,
            error: `Unclosed Git merge conflict marker starting at line ${lineStart}.`,
            mode: strategy,
            detectedMode: 'conflict',
            conflict: null,
            diff: null,
            outputText: '',
            markdownReport: '',
          };
        }

        hunks.push({
          index: hunks.length + 1,
          lineStart,
          lineEnd: i + 1,
          oursLabel,
          baseLabel,
          theirsLabel,
          isDiff3: Boolean(baseLabel) || baseLines.length > 0,
          oursLines,
          baseLines,
          theirsLines,
        });

        outOurs.push(...oursLines);
        outTheirs.push(...theirsLines);
        outBoth.push(...oursLines);
        if (oursLines.join('\n') !== theirsLines.join('\n')) {
          outBoth.push(...theirsLines);
        }
        i += 1;
        continue;
      }

      outOurs.push(line);
      outTheirs.push(line);
      outBoth.push(line);
      i += 1;
    }

    const resolvedOurs = outOurs.join('\n');
    const resolvedTheirs = outTheirs.join('\n');
    const resolvedBoth = outBoth.join('\n');
    const resolvedText =
      strategy === 'theirs' ? resolvedTheirs : strategy === 'both' ? resolvedBoth : resolvedOurs;
    const diff3Count = hunks.filter((h) => h.isDiff3).length;
    const patchStats = computeLcsUnifiedDiff(resolvedOurs, resolvedTheirs, 'a/ours', 'b/theirs');

    const mdLines = [
      `### Git Merge Conflict Resolution (\`${strategy.toUpperCase()}\`)`,
      `- **Conflicts Resolved**: ${hunks.length} (${diff3Count} diff3 3-way, ${hunks.length - diff3Count} 2-way)`,
      `- **Ours vs Theirs Delta**: \`+${patchStats.additions}\` / \`-${patchStats.deletions}\` lines`,
      '',
      '| Hunk | Lines | Format | Ours Label | Theirs Label | Ours / Base / Theirs Lines |',
      '| :---: | :---: | :---: | --- | --- | :---: |',
      ...hunks.map(
        (h) =>
          `| #${h.index} | L${h.lineStart}–L${h.lineEnd} | ${h.isDiff3 ? 'diff3 (3-way)' : '2-way'} | \`${escapeMdCell(h.oursLabel)}\` | \`${escapeMdCell(h.theirsLabel)}\` | ${h.oursLines.length} / ${h.baseLines.length} / ${h.theirsLines.length} |`
      ),
    ];

    return {
      ok: true,
      error: '',
      mode: strategy,
      detectedMode: 'conflict',
      conflict: {
        hunkCount: hunks.length,
        diff3Count,
        strategy,
        hunks,
        resolvedText,
        resolvedOurs,
        resolvedTheirs,
        resolvedBoth,
      },
      diff: patchStats,
      outputText: resolvedText,
      markdownReport: mdLines.join('\n'),
    };
  }

  // GNU Unified Diff parser OR two-snapshot diff generator
  let diffResult;
  if (hasUnifiedDiff) {
    diffResult = parseExistingUnifiedDiff(normalized);
  } else {
    const sepRe = /\n(?:---\s*AFTER\s*---|===\s*AFTER\s*===|===)\n/i;
    const parts = normalized.split(sepRe);
    if (parts.length >= 2) {
      const beforePart = parts[0].replace(/^---\s*BEFORE\s*---\n/i, '');
      const afterPart = parts.slice(1).join('\n');
      diffResult = computeLcsUnifiedDiff(beforePart, afterPart);
    } else if (hasConflictMarkers) {
      // Explicit diff mode on conflict input -> diff ours vs theirs
      const resolved = resolveGitConflictOrUnifiedDiff(raw, 'ours');
      diffResult = resolved.diff;
    } else {
      return {
        ok: false,
        error: 'No Git conflict markers (<<<<<<<) or GNU Unified Diff (@@ -a,b +c,d @@) found. To diff two texts, separate them with a line containing "--- AFTER ---".',
        mode: 'diff',
        detectedMode: 'diff',
        conflict: null,
        diff: null,
        outputText: '',
        markdownReport: '',
      };
    }
  }

  const mdLines = [
    `### GNU Unified Diff Statistics`,
    `- **Files Changed**: ${diffResult.fileCount} | **Hunks**: ${diffResult.hunkCount} | **Additions**: \`+${diffResult.additions}\` | **Deletions**: \`-${diffResult.deletions}\``,
    '',
    '| File (From → To) | Hunks | Additions | Deletions |',
    '| --- | ---: | ---: | ---: |',
    ...diffResult.files.map(
      (f) => `| \`${escapeMdCell(f.from)}\` → \`${escapeMdCell(f.to)}\` | ${f.hunks} | +${f.additions} | -${f.deletions} |`
    ),
  ];

  return {
    ok: true,
    error: '',
    mode: 'diff',
    detectedMode: 'diff',
    conflict: null,
    diff: diffResult,
    outputText: diffResult.unifiedDiff,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 38. URL Tracking Stripper, Deduplicator & Obsidian / BibTeX / APA 7th Citer
// ============================================================================

const TRACKING_PARAMS_SET = new Set([
  'fbclid',
  'gclid',
  'gbraid',
  'wbraid',
  'dclid',
  'msclkid',
  'yclid',
  'twclid',
  'ttclid',
  'li_fat_id',
  'mc_cid',
  'mc_eid',
  'igshid',
  'si',
  'spm',
  'ref',
  'ref_src',
  'ref_url',
  '_hsenc',
  '_hsmi',
  'mkt_tok',
  'vero_id',
  'oly_anon_id',
  'oly_enc_id',
  's_cid',
]);

function deriveTitleFromUrl(urlObj) {
  const segs = urlObj.pathname.split('/').filter(Boolean);
  if (!segs.length) return urlObj.hostname.replace(/^www\./i, '');
  const last = decodeURIComponent(segs[segs.length - 1])
    .replace(/\.[a-z0-9]{1,5}$/i, '')
    .replace(/[-_+]+/g, ' ')
    .trim();
  if (!last) return urlObj.hostname.replace(/^www\./i, '');
  return last.replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
}

function makeBibtexKey(hostname, title, usedKeys, year) {
  const hostStem = hostname.replace(/^www\./i, '').split('.')[0].replace(/[^a-z0-9]/gi, '').toLowerCase() || 'web';
  const titleWord = (title.match(/[A-Za-z0-9]{3,}/) || ['ref'])[0].toLowerCase();
  const base = `${hostStem}${year}${titleWord}`;
  let key = base;
  let suffix = 2;
  while (usedKeys.has(key)) {
    key = `${base}_${suffix}`;
    suffix += 1;
  }
  usedKeys.add(key);
  return key;
}

function escapeBibtex(str) {
  return String(str ?? '').replace(/[{}]/g, '').replace(/&/g, '\\&').replace(/%/g, '\\%').trim();
}

/**
 * 38 (Tool #40). Strips utm_* / fbclid / gclid / ref tracking params, deduplicates URLs,
 * and exports Obsidian Markdown reading lists, BibTeX `@online` entries, and APA 7th citations.
 */
export function cleanTrackingUrlsAndCite(urlListText, mode = 'auto', accessDate = null) {
  const raw = String(urlListText ?? '').trim();
  const reqMode = ['auto', 'obsidian', 'clean', 'bibtex', 'apa'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste one or more URLs (raw links, "Title | https://...", or Markdown "[Title](https://...)") to clean tracking parameters and generate citations.',
      mode: reqMode,
      stats: null,
      items: [],
      domains: [],
      cleanUrlsText: '',
      obsidianMarkdown: '',
      bibtex: '',
      apa7: '',
      primaryOutput: '',
    };
  }

  const dt = accessDate instanceof Date && !Number.isNaN(accessDate.getTime()) ? accessDate : new Date('2026-12-25T00:00:00Z');
  const isoDate = dt.toISOString().slice(0, 10);
  const year = isoDate.slice(0, 4);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const apaDate = `${months[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${year}`;

  const lines = raw.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter(Boolean);
  const seen = new Map();
  let inputCount = 0;
  let invalidCount = 0;
  let duplicatesRemoved = 0;
  let paramsStripped = 0;

  for (const line of lines) {
    let customTitle = '';
    let urlCandidate = '';

    const mdM = line.match(/^\s*(?:[-*]\s*(?:\[[ xX]\]\s*)?)?\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/);
    if (mdM) {
      customTitle = mdM[1].trim();
      urlCandidate = mdM[2].trim();
    } else if (line.includes('|')) {
      const parts = line.split('|').map((s) => s.trim());
      const urlIdx = parts.findIndex((p) => /^https?:\/\//i.test(p));
      if (urlIdx !== -1) {
        urlCandidate = parts[urlIdx];
        customTitle = parts.filter((_, idx) => idx !== urlIdx).join(' — ').trim();
      }
    } else {
      const urlM = line.match(/https?:\/\/[^\s<>")]+/i);
      if (urlM) {
        urlCandidate = urlM[0];
        const left = line.slice(0, urlM.index).replace(/[-–—:|•*[\]]+$/g, '').trim();
        if (left && left.length <= 160) customTitle = left;
      }
    }

    if (!urlCandidate) {
      invalidCount += 1;
      continue;
    }

    let parsed;
    try {
      parsed = new URL(urlCandidate);
    } catch {
      invalidCount += 1;
      continue;
    }

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      invalidCount += 1;
      continue;
    }

    inputCount += 1;
    parsed.hostname = parsed.hostname.toLowerCase();
    if ((parsed.protocol === 'http:' && parsed.port === '80') || (parsed.protocol === 'https:' && parsed.port === '443')) {
      parsed.port = '';
    }

    const keptParams = [];
    let strippedHere = 0;
    for (const [k, v] of parsed.searchParams.entries()) {
      const lower = k.toLowerCase();
      if (lower.startsWith('utm_') || TRACKING_PARAMS_SET.has(lower)) {
        strippedHere += 1;
      } else {
        keptParams.push([k, v]);
      }
    }
    paramsStripped += strippedHere;

    const cleanSearch = new URLSearchParams();
    for (const [k, v] of keptParams) cleanSearch.append(k, v);
    parsed.search = cleanSearch.toString() ? `?${cleanSearch.toString()}` : '';
    const cleanUrl = parsed.toString();
    const dedupeKey = cleanUrl.replace(/\/$/, '');

    if (seen.has(dedupeKey)) {
      duplicatesRemoved += 1;
      const existing = seen.get(dedupeKey);
      if (!existing.hasCustomTitle && customTitle) {
        existing.title = customTitle;
        existing.hasCustomTitle = true;
      }
      continue;
    }

    const domain = parsed.hostname.replace(/^www\./i, '');
    const title = customTitle || deriveTitleFromUrl(parsed);
    seen.set(dedupeKey, {
      originalUrl: urlCandidate,
      cleanUrl,
      domain,
      title,
      hasCustomTitle: Boolean(customTitle),
      strippedCount: strippedHere,
    });
  }

  const items = [...seen.values()];
  if (!items.length) {
    return {
      ok: false,
      error: 'No valid http(s) URLs found in input.',
      mode: reqMode,
      stats: null,
      items: [],
      domains: [],
      cleanUrlsText: '',
      obsidianMarkdown: '',
      bibtex: '',
      apa7: '',
      primaryOutput: '',
    };
  }

  // Group by domain
  const domainMap = new Map();
  for (const it of items) {
    if (!domainMap.has(it.domain)) domainMap.set(it.domain, []);
    domainMap.get(it.domain).push(it);
  }
  const domains = [...domainMap.entries()].map(([domain, list]) => ({ domain, count: list.length, items: list }));

  const cleanUrlsText = items.map((it) => it.cleanUrl).join('\n');

  const obsidianLines = [
    '---',
    'title: "Cleaned Reading List"',
    'source: tabloom-url-cleaner',
    `captured: ${isoDate}`,
    `url_count: ${items.length}`,
    `tracking_params_stripped: ${paramsStripped}`,
    'tags:',
    '  - reading-list',
    '  - bookmarks',
    '---',
    '',
    `# Cleaned Reading List (${items.length} URLs)`,
    '',
  ];
  for (const grp of domains) {
    obsidianLines.push(`## ${grp.domain} (${grp.count})`);
    for (const it of grp.items) {
      obsidianLines.push(`- [ ] [${escapeMdCell(it.title)}](${it.cleanUrl})`);
    }
    obsidianLines.push('');
  }
  const obsidianMarkdown = obsidianLines.join('\n').trim();

  const usedKeys = new Set();
  const bibEntries = items.map((it) => {
    const key = makeBibtexKey(it.domain, it.title, usedKeys, year);
    return [
      `@online{${key},`,
      `  title        = {${escapeBibtex(it.title)}},`,
      `  organization = {${escapeBibtex(it.domain)}},`,
      `  url          = {${it.cleanUrl}},`,
      `  urldate      = {${isoDate}}`,
      `}`,
    ].join('\n');
  });
  const bibtex = bibEntries.join('\n\n');

  const apaLines = items.map(
    (it) => `${it.domain}. (n.d.). *${it.title}*. Retrieved ${apaDate}, from ${it.cleanUrl}`
  );
  const apa7 = apaLines.join('\n');

  const detectedMode = reqMode === 'auto' ? 'obsidian' : reqMode;
  const primaryOutput =
    detectedMode === 'clean'
      ? cleanUrlsText
      : detectedMode === 'bibtex'
        ? bibtex
        : detectedMode === 'apa'
          ? apa7
          : obsidianMarkdown;

  return {
    ok: true,
    error: '',
    mode: detectedMode,
    stats: {
      inputCount,
      uniqueCount: items.length,
      duplicatesRemoved,
      paramsStripped,
      domainCount: domains.length,
      invalidCount,
    },
    items,
    domains,
    cleanUrlsText,
    obsidianMarkdown,
    bibtex,
    apa7,
    primaryOutput,
  };
}

// ============================================================================
// 39. HAR 1.2 Waterfall Analyzer & Core Web Vitals (LCP/INP/CLS/FCP/TTFB) Grader
// ============================================================================

function formatBytesHuman(bytes) {
  const b = Math.max(0, Number(bytes) || 0);
  if (b < 1024) return `${Math.round(b)} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function classifyHarResourceType(url, mimeType, explicitType) {
  const exp = String(explicitType || '').toLowerCase();
  if (exp === 'script' || exp === 'stylesheet' || exp === 'image' || exp === 'font' || exp === 'document') {
    return exp;
  }
  const mime = String(mimeType || '').toLowerCase();
  const cleanUrl = String(url || '').split('?')[0].split('#')[0].toLowerCase();
  if (mime.includes('javascript') || mime.includes('ecmascript') || /\.(?:m?js|cjs)$/.test(cleanUrl)) return 'script';
  if (mime.includes('text/css') || /\.css$/.test(cleanUrl)) return 'stylesheet';
  if (mime.startsWith('image/') || /\.(?:png|jpe?g|webp|avif|gif|svg|ico)$/.test(cleanUrl)) return 'image';
  if (mime.includes('font') || /\.(?:woff2?|ttf|otf|eot)$/.test(cleanUrl)) return 'font';
  if (mime.includes('text/html') || /\.html?$/.test(cleanUrl)) return 'document';
  if (mime.includes('json') || mime.includes('xml') || exp === 'xhr' || exp === 'fetch') return 'xhr';
  return 'other';
}

function renderHarWaterfallSvg(entries, totalSpanMs) {
  const top = entries.slice(0, 14);
  const rowH = 26;
  const topPad = 40;
  const leftW = 215;
  const barAreaW = 390;
  const rightW = 95;
  const width = leftW + barAreaW + rightW;
  const height = topPad + top.length * rowH + 28;
  const span = Math.max(1, totalSpanMs);
  const colors = {
    document: '#4f46e5',
    stylesheet: '#ec4899',
    script: '#f59e0b',
    font: '#8b5cf6',
    image: '#10b981',
    xhr: '#06b6d4',
    other: '#64748b',
  };

  const rowsSvg = top
    .map((e, idx) => {
      const y = topPad + idx * rowH;
      const x = leftW + Math.round((e.startMs / span) * barAreaW);
      const w = Math.max(4, Math.round((e.timeMs / span) * barAreaW));
      const fill = e.renderBlocking ? '#dc2626' : colors[e.type] || '#64748b';
      const label = e.shortName.length > 27 ? `${e.shortName.slice(0, 26)}…` : e.shortName;
      const tag = e.renderBlocking ? ' [BLOCK]' : '';
      return [
        `<text x="12" y="${y + 16}" font-size="11" fill="#0f172a" font-family="ui-monospace,Consolas,monospace">${escapeHtml(label)}</text>`,
        `<rect x="${x}" y="${y + 4}" width="${Math.min(barAreaW - (x - leftW), w)}" height="16" rx="4" fill="${fill}" opacity="0.9"/>`,
        `<text x="${leftW + barAreaW + 8}" y="${y + 16}" font-size="10.5" fill="#334155" font-family="ui-monospace,Consolas,monospace">${Math.round(e.timeMs)}ms${escapeHtml(tag)}</text>`,
      ].join('');
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="HAR 1.2 Network Waterfall">
  <rect width="${width}" height="${height}" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="14" y="24" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">HAR 1.2 Waterfall (Top ${top.length} Requests · Span ${Math.round(span)}ms · Red = Render-Blocking)</text>
  <line x1="${leftW}" y1="${topPad - 4}" x2="${leftW}" y2="${height - 16}" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  ${rowsSvg}
</svg>`;
}

function renderCwvGaugeSvg(metrics) {
  const rowH = 44;
  const width = 660;
  const height = 46 + metrics.length * rowH + 18;
  const barX = 120;
  const barW = 390;

  const rows = metrics
    .map((m, idx) => {
      const y = 44 + idx * rowH;
      const maxVal = m.poorThreshold * 1.5;
      const goodW = Math.round((m.goodThreshold / maxVal) * barW);
      const niW = Math.round(((m.poorThreshold - m.goodThreshold) / maxVal) * barW);
      const poorW = Math.max(0, barW - goodW - niW);
      const markerRatio = Math.min(1, Math.max(0, m.value / maxVal));
      const markerX = barX + Math.round(markerRatio * barW);
      const badgeColor = m.rating === 'Good' ? '#059669' : m.rating === 'Needs Improvement' ? '#d97706' : '#dc2626';
      return [
        `<text x="16" y="${y + 20}" font-size="12.5" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">${escapeHtml(m.metric)}</text>`,
        `<rect x="${barX}" y="${y + 8}" width="${goodW}" height="14" rx="3" fill="#a7f3d0"/>`,
        `<rect x="${barX + goodW}" y="${y + 8}" width="${niW}" height="14" fill="#fde68a"/>`,
        `<rect x="${barX + goodW + niW}" y="${y + 8}" width="${poorW}" height="14" rx="3" fill="#fecaca"/>`,
        `<circle cx="${markerX}" cy="${y + 15}" r="6.5" fill="${badgeColor}" stroke="#ffffff" stroke-width="2"/>`,
        `<text x="${barX + barW + 14}" y="${y + 20}" font-size="11.5" font-weight="700" fill="${badgeColor}" font-family="ui-monospace,Consolas,monospace">${escapeHtml(m.displayValue)} (${escapeHtml(m.rating)})</text>`,
      ].join('');
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Core Web Vitals Threshold Gauge">
  <rect width="${width}" height="${height}" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="16" y="26" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">Google Core Web Vitals Threshold Grader (Green = Good · Amber = Needs Improvement · Red = Poor)</text>
  ${rows}
</svg>`;
}

const CWV_THRESHOLDS = {
  LCP: { label: 'Largest Contentful Paint', unit: 'ms', good: 2500, poor: 4000, isCore: true, tip: 'Preload the LCP hero image/font, eliminate render-blocking CSS/JS, and optimize server TTFB.' },
  INP: { label: 'Interaction to Next Paint', unit: 'ms', good: 200, poor: 500, isCore: true, tip: 'Yield long main-thread tasks (>50ms), reduce JS hydration cost, and defer non-critical event work.' },
  CLS: { label: 'Cumulative Layout Shift', unit: 'score', good: 0.1, poor: 0.25, isCore: true, tip: 'Reserve explicit width/height aspect-ratio boxes for media/ads and use metric-matched @font-face fallbacks.' },
  FCP: { label: 'First Contentful Paint', unit: 'ms', good: 1800, poor: 3000, isCore: false, tip: 'Inline critical above-the-fold CSS, preconnect origins, and defer non-essential scripts.' },
  TTFB: { label: 'Time to First Byte', unit: 'ms', good: 800, poor: 1800, isCore: false, tip: 'Serve static/edge-cached HTML via CDN, enable HTTP/3 + Brotli, and trim slow backend queries.' },
};

/**
 * 39 (Tool #41). Summarizes HAR 1.2 request count, transfer bytes, compression savings & render-blocking scripts
 * OR grades Core Web Vitals (LCP, INP, CLS, FCP, TTFB) against official Google Good / Needs Improvement / Poor thresholds.
 */
export function analyzeHarAndCoreWebVitals(inputText, mode = 'auto') {
  const raw = String(inputText ?? '').trim();
  const reqMode = ['auto', 'har', 'cwv'].includes(String(mode).toLowerCase()) ? String(mode).toLowerCase() : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste a HAR 1.2 JSON trace OR Core Web Vitals metrics (e.g. LCP: 2100ms, INP: 180ms, CLS: 0.08, FCP: 1400ms, TTFB: 600ms).',
      mode: reqMode,
      har: null,
      cwv: null,
      svg: '',
      markdownReport: '',
      jsonSummary: '',
    };
  }

  let parsedJson = null;
  if (raw.startsWith('{') || raw.startsWith('[')) {
    try {
      parsedJson = JSON.parse(raw);
    } catch {
      parsedJson = null;
    }
  }

  const looksLikeHar =
    Boolean(parsedJson && typeof parsedJson === 'object') &&
    (Array.isArray(parsedJson?.log?.entries) || Array.isArray(parsedJson?.entries));
  const resolvedMode = reqMode === 'auto' ? (looksLikeHar ? 'har' : 'cwv') : reqMode;

  if (resolvedMode === 'har') {
    if (!looksLikeHar) {
      return {
        ok: false,
        error: 'Invalid HAR 1.2 JSON: expected an object containing "log.entries" (or "entries") array.',
        mode: 'har',
        har: null,
        cwv: null,
        svg: '',
        markdownReport: '',
        jsonSummary: '',
      };
    }

    const rawEntries = Array.isArray(parsedJson.log?.entries) ? parsedJson.log.entries : parsedJson.entries;
    if (!rawEntries.length) {
      return {
        ok: false,
        error: 'HAR trace contains 0 entries in log.entries.',
        mode: 'har',
        har: null,
        cwv: null,
        svg: '',
        markdownReport: '',
        jsonSummary: '',
      };
    }

    const pages = Array.isArray(parsedJson.log?.pages) ? parsedJson.log.pages : [];
    const onContentLoad = Number(pages[0]?.pageTimings?.onContentLoad) || 0;

    let minStartEpoch = Infinity;
    const preParsed = rawEntries.map((entry, idx) => {
      const ts = entry?.startedDateTime ? Date.parse(entry.startedDateTime) : NaN;
      if (Number.isFinite(ts) && ts < minStartEpoch) minStartEpoch = ts;
      return { entry, idx, ts };
    });

    let runningOffset = 0;
    const normalizedEntries = preParsed.map(({ entry, idx, ts }) => {
      const url = String(entry?.request?.url || `request-${idx + 1}`);
      let shortName = url;
      try {
        const u = new URL(url);
        const seg = u.pathname.split('/').filter(Boolean).pop() || u.hostname;
        shortName = seg.length > 36 ? seg.slice(0, 36) : seg;
      } catch {
        shortName = url.slice(0, 36);
      }
      const method = String(entry?.request?.method || 'GET').toUpperCase();
      const status = Number(entry?.response?.status) || 0;
      const mimeType = String(entry?.response?.content?.mimeType || '');
      const type = classifyHarResourceType(url, mimeType, entry?._resourceType);

      const tObj = entry?.timings || {};
      const timingSum = ['blocked', 'dns', 'connect', 'send', 'wait', 'receive']
        .map((k) => Number(tObj[k]))
        .filter((v) => Number.isFinite(v) && v > 0)
        .reduce((a, b) => a + b, 0);
      const timeMs = Number.isFinite(Number(entry?.time)) && Number(entry.time) >= 0 ? Number(entry.time) : timingSum;
      const startMs = Number.isFinite(ts) && Number.isFinite(minStartEpoch) ? Math.max(0, ts - minStartEpoch) : runningOffset;
      runningOffset = Math.max(runningOffset, startMs + timeMs * 0.25);

      const contentSize = Number(entry?.response?.content?.size);
      const bodySize = Number(entry?.response?.bodySize);
      const transferRaw = Number(entry?.response?._transferSize);
      const transferBytes =
        Number.isFinite(transferRaw) && transferRaw >= 0
          ? transferRaw
          : Number.isFinite(bodySize) && bodySize >= 0
            ? bodySize
            : Number.isFinite(contentSize) && contentSize >= 0
              ? contentSize
              : 0;
      const uncompressedBytes =
        Number.isFinite(contentSize) && contentSize >= 0 ? Math.max(contentSize, transferBytes) : transferBytes;

      const respHeaders = Array.isArray(entry?.response?.headers) ? entry.response.headers : [];
      const headerMap = {};
      for (const h of respHeaders) {
        if (h && h.name) headerMap[String(h.name).toLowerCase()] = String(h.value ?? '');
      }
      const cacheControl = headerMap['cache-control'] || '';
      const encoding = (headerMap['content-encoding'] || '').toLowerCase();
      const isImmutable = /immutable/i.test(cacheControl) || /max-age=\d{6,}/i.test(cacheControl);

      let renderBlocking = false;
      const explicitRb = String(entry?._renderBlocking || '').toLowerCase();
      if (explicitRb === 'blocking' || explicitRb === 'in_body_parser_blocking' || explicitRb === 'potentially_blocking') {
        renderBlocking = true;
      } else if (explicitRb === 'non_blocking') {
        renderBlocking = false;
      } else if (type === 'stylesheet' && !/media=print/i.test(url)) {
        renderBlocking = true;
      } else if (type === 'script') {
        const looksAsync = /(?:async|defer|analytics|chunk|lazy|worker)/i.test(url) || entry?._async === true || entry?._defer === true;
        const beforeDcl = onContentLoad > 0 ? startMs < onContentLoad : startMs <= 1200;
        renderBlocking = !looksAsync && beforeDcl;
      }

      return {
        index: idx + 1,
        url,
        shortName,
        method,
        status,
        type,
        timeMs: Number(timeMs.toFixed(1)),
        startMs: Number(startMs.toFixed(1)),
        transferBytes,
        uncompressedBytes,
        encoding,
        cacheControl,
        isImmutable,
        renderBlocking,
      };
    });

    const totalTransferBytes = normalizedEntries.reduce((s, e) => s + e.transferBytes, 0);
    const totalUncompressedBytes = normalizedEntries.reduce((s, e) => s + e.uncompressedBytes, 0);
    const compressionSavingsBytes = Math.max(0, totalUncompressedBytes - totalTransferBytes);
    const compressionSavingsPct =
      totalUncompressedBytes > 0 ? Number(((compressionSavingsBytes / totalUncompressedBytes) * 100).toFixed(1)) : 0;
    const totalTimeMs = Number(normalizedEntries.reduce((s, e) => s + e.timeMs, 0).toFixed(1));
    const pageLoadSpanMs = Number(
      Math.max(1, ...normalizedEntries.map((e) => e.startMs + e.timeMs)).toFixed(1)
    );

    const renderBlockingEntries = normalizedEntries.filter((e) => e.renderBlocking);
    const renderBlockingScripts = renderBlockingEntries.filter((e) => e.type === 'script');
    const renderBlockingStylesheets = renderBlockingEntries.filter((e) => e.type === 'stylesheet');

    const typeBreakdown = {};
    const statusCounts = { '2xx': 0, '3xx': 0, '4xx': 0, '5xx': 0, other: 0 };
    for (const e of normalizedEntries) {
      if (!typeBreakdown[e.type]) typeBreakdown[e.type] = { count: 0, transferBytes: 0 };
      typeBreakdown[e.type].count += 1;
      typeBreakdown[e.type].transferBytes += e.transferBytes;
      if (e.status >= 200 && e.status < 300) statusCounts['2xx'] += 1;
      else if (e.status >= 300 && e.status < 400) statusCounts['3xx'] += 1;
      else if (e.status >= 400 && e.status < 500) statusCounts['4xx'] += 1;
      else if (e.status >= 500 && e.status < 600) statusCounts['5xx'] += 1;
      else statusCounts.other += 1;
    }

    const staticEntries = normalizedEntries.filter((e) => ['script', 'stylesheet', 'font', 'image'].includes(e.type));
    const immutableCount = staticEntries.filter((e) => e.isImmutable).length;
    const slowestRequests = [...normalizedEntries].sort((a, b) => b.timeMs - a.timeMs).slice(0, 5);

    const harSummary = {
      requestCount: normalizedEntries.length,
      totalTransferBytes,
      totalUncompressedBytes,
      compressionSavingsBytes,
      compressionSavingsPct,
      totalTimeMs,
      pageLoadSpanMs,
      renderBlockingCount: renderBlockingEntries.length,
      renderBlockingScripts: renderBlockingScripts.map((e) => e.url),
      renderBlockingStylesheets: renderBlockingStylesheets.map((e) => e.url),
      statusCounts,
      typeBreakdown,
      immutableCacheCoverage: {
        staticAssets: staticEntries.length,
        immutableAssets: immutableCount,
      },
      slowestRequests,
      entries: normalizedEntries,
    };

    const svg = renderHarWaterfallSvg(normalizedEntries, pageLoadSpanMs);
    const mdLines = [
      '### HAR 1.2 Performance Waterfall Summary',
      `- **Requests**: ${harSummary.requestCount} (2xx: ${statusCounts['2xx']}, 3xx: ${statusCounts['3xx']}, 4xx: ${statusCounts['4xx']}, 5xx: ${statusCounts['5xx']})`,
      `- **Transfer Size**: ${formatBytesHuman(totalTransferBytes)} (${totalTransferBytes} B) | **Uncompressed**: ${formatBytesHuman(totalUncompressedBytes)} | **Compression Saved**: ${compressionSavingsPct}%`,
      `- **Waterfall Span**: ${pageLoadSpanMs} ms (Sum of request times: ${totalTimeMs} ms)`,
      `- **Render-Blocking Assets**: ${harSummary.renderBlockingCount} (${renderBlockingScripts.length} script(s), ${renderBlockingStylesheets.length} stylesheet(s))`,
      `- **Static Immutable Cache**: ${immutableCount}/${staticEntries.length} static assets cached with long-lived/immutable headers`,
      '',
      '#### Slowest Requests',
      '| # | Type | Status | Time (ms) | Transfer | Render-Blocking | Resource |',
      '| :---: | :---: | :---: | ---: | ---: | :---: | --- |',
      ...slowestRequests.map(
        (r, i) =>
          `| ${i + 1} | ${r.type} | ${r.status} | ${r.timeMs} | ${formatBytesHuman(r.transferBytes)} | ${r.renderBlocking ? 'YES' : 'no'} | \`${escapeMdCell(r.shortName)}\` |`
      ),
    ];

    if (renderBlockingEntries.length) {
      mdLines.push('', '#### Render-Blocking Asset Audit');
      for (const rb of renderBlockingEntries) {
        mdLines.push(`- **[${rb.type.toUpperCase()}]** \`${rb.url}\` (${rb.timeMs}ms, ${formatBytesHuman(rb.transferBytes)})`);
      }
    }

    return {
      ok: true,
      error: '',
      mode: 'har',
      har: harSummary,
      cwv: null,
      svg,
      markdownReport: mdLines.join('\n'),
      jsonSummary: JSON.stringify(
        {
          requestCount: harSummary.requestCount,
          totalTransferBytes,
          totalUncompressedBytes,
          compressionSavingsPct,
          pageLoadSpanMs,
          renderBlockingCount: harSummary.renderBlockingCount,
          renderBlockingScripts: harSummary.renderBlockingScripts,
          renderBlockingStylesheets: harSummary.renderBlockingStylesheets,
          statusCounts,
        },
        null,
        2
      ),
    };
  }

  // Core Web Vitals Grader Mode
  const rawMetrics = {};
  if (parsedJson && typeof parsedJson === 'object' && !Array.isArray(parsedJson)) {
    for (const [k, v] of Object.entries(parsedJson)) {
      const upper = k.trim().toUpperCase();
      if (CWV_THRESHOLDS[upper] && (typeof v === 'number' || typeof v === 'string')) {
        rawMetrics[upper] = String(v).trim();
      }
    }
  } else {
    const tokens = raw.replace(/\r\n/g, '\n').split(/[\n,;]+/);
    for (const tok of tokens) {
      const m = tok.match(/\b(LCP|INP|CLS|FCP|TTFB)\b\s*[:=]\s*([0-9]+(?:\.[0-9]+)?)\s*(ms|s)?/i);
      if (m) {
        const key = m[1].toUpperCase();
        rawMetrics[key] = `${m[2]}${m[3] ? m[3].toLowerCase() : ''}`;
      }
    }
  }

  const metricKeys = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'].filter((k) => rawMetrics[k] !== undefined);
  if (!metricKeys.length) {
    return {
      ok: false,
      error: 'No Core Web Vitals metrics found. Provide values like "LCP: 2100ms, INP: 180ms, CLS: 0.08, FCP: 1400ms, TTFB: 600ms" or valid HAR 1.2 JSON.',
      mode: 'cwv',
      har: null,
      cwv: null,
      svg: '',
      markdownReport: '',
      jsonSummary: '',
    };
  }

  const graded = [];
  for (const key of metricKeys) {
    const def = CWV_THRESHOLDS[key];
    const str = rawMetrics[key];
    const m = str.match(/^([0-9]+(?:\.[0-9]+)?)\s*(ms|s)?$/i);
    if (!m) continue;
    let val = parseFloat(m[1]);
    const unitHint = (m[2] || '').toLowerCase();
    if (def.unit === 'ms') {
      if (unitHint === 's') {
        val *= 1000;
      } else if (!unitHint && val <= 20 && (key === 'LCP' || key === 'FCP' || (key === 'TTFB' && val % 1 !== 0))) {
        val *= 1000;
      }
      val = Math.round(val);
    } else {
      val = Number(val.toFixed(3));
    }

    const rating = val <= def.good ? 'Good' : val <= def.poor ? 'Needs Improvement' : 'Poor';
    const score = rating === 'Good' ? 100 : rating === 'Needs Improvement' ? 65 : 20;
    const displayValue = def.unit === 'ms' ? `${val} ms` : String(val);

    graded.push({
      metric: key,
      label: def.label,
      isCore: def.isCore,
      value: val,
      unit: def.unit,
      displayValue,
      goodThreshold: def.good,
      poorThreshold: def.poor,
      rating,
      score,
      recommendation: rating === 'Good' ? 'Within Google Good threshold.' : def.tip,
    });
  }

  const avgScore = Math.round(graded.reduce((s, g) => s + g.score, 0) / graded.length);
  const coreMetrics = graded.filter((g) => g.isCore);
  const corePass = coreMetrics.length > 0 && coreMetrics.every((g) => g.rating === 'Good');
  const poorCount = graded.filter((g) => g.rating === 'Poor').length;
  const niCount = graded.filter((g) => g.rating === 'Needs Improvement').length;
  const goodCount = graded.filter((g) => g.rating === 'Good').length;
  const overallGrade = avgScore >= 90 ? 'A' : avgScore >= 75 ? 'B' : avgScore >= 55 ? 'C' : 'D';

  const cwvSummary = {
    score: avgScore,
    grade: overallGrade,
    coreWebVitalsPass: corePass,
    goodCount,
    needsImprovementCount: niCount,
    poorCount,
    metrics: graded,
  };

  const svg = renderCwvGaugeSvg(graded);
  const mdLines = [
    `### Core Web Vitals Audit — Score ${avgScore}/100 (Grade ${overallGrade})`,
    `- **Core Web Vitals Assessment**: ${corePass ? 'PASS (All supplied Core metrics Good)' : 'FAIL / NEEDS WORK'}`,
    `- **Breakdown**: ${goodCount} Good · ${niCount} Needs Improvement · ${poorCount} Poor`,
    '',
    '| Metric | Measured | Good Threshold | Poor Threshold | Status | Action |',
    '| :---: | ---: | ---: | ---: | :---: | --- |',
    ...graded.map((g) => {
      const u = g.unit === 'ms' ? ' ms' : '';
      return `| **${g.metric}** | ${g.displayValue} | <= ${g.goodThreshold}${u} | > ${g.poorThreshold}${u} | ${g.rating} | ${escapeMdCell(g.recommendation)} |`;
    }),
  ];

  return {
    ok: true,
    error: '',
    mode: 'cwv',
    har: null,
    cwv: cwvSummary,
    svg,
    markdownReport: mdLines.join('\n'),
    jsonSummary: JSON.stringify(cwvSummary, null, 2),
  };
}

// ============================================================================
// 40. TypeScript Interface -> Zod, JSON Schema Draft-2020-12, GraphQL SDL & Protobuf v3
// ============================================================================

function splitTopLevelUnion(typeStr, sepChar = '|') {
  const parts = [];
  let cur = '';
  let depthAngle = 0;
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let quote = '';
  for (let i = 0; i < typeStr.length; i += 1) {
    const ch = typeStr[i];
    if (quote) {
      cur += ch;
      if (ch === quote && typeStr[i - 1] !== '\\') quote = '';
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '<') depthAngle += 1;
    else if (ch === '>') depthAngle = Math.max(0, depthAngle - 1);
    else if (ch === '(') depthParen += 1;
    else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
    else if (ch === '[') depthBracket += 1;
    else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === '{') depthBrace += 1;
    else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);

    if (ch === sepChar && depthAngle === 0 && depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseTsTypeExpr(rawType) {
  let t = String(rawType || '').trim();
  const unionParts = splitTopLevelUnion(t, '|');
  let nullable = false;
  let optionalFromUnion = false;
  const nonNullParts = [];
  for (const p of unionParts) {
    if (p === 'null') nullable = true;
    else if (p === 'undefined') optionalFromUnion = true;
    else nonNullParts.push(p);
  }
  if (!nonNullParts.length) {
    return { kind: 'primitive', name: 'unknown', nullable: true, optionalFromUnion };
  }
  if (nonNullParts.length > 1) {
    const allStringLits = nonNullParts.every((p) => /^['"][^'"]+['"]$/.test(p));
    if (allStringLits) {
      return {
        kind: 'literalUnion',
        values: nonNullParts.map((p) => p.slice(1, -1)),
        nullable,
        optionalFromUnion,
      };
    }
    return {
      kind: 'union',
      members: nonNullParts.map((p) => parseTsTypeExpr(p)),
      nullable,
      optionalFromUnion,
    };
  }

  let single = nonNullParts[0];
  if (single.startsWith('(') && single.endsWith(')')) {
    single = single.slice(1, -1).trim();
  }
  if (single.endsWith('[]')) {
    return {
      kind: 'array',
      element: parseTsTypeExpr(single.slice(0, -2).trim()),
      nullable,
      optionalFromUnion,
    };
  }
  const arrM = single.match(/^(?:Readonly)?Array<([\s\S]+)>$/);
  if (arrM) {
    return {
      kind: 'array',
      element: parseTsTypeExpr(arrM[1].trim()),
      nullable,
      optionalFromUnion,
    };
  }
  const recM = single.match(/^Record<([^,]+),([\s\S]+)>$/);
  if (recM) {
    return {
      kind: 'record',
      keyType: recM[1].trim(),
      valueType: parseTsTypeExpr(recM[2].trim()),
      nullable,
      optionalFromUnion,
    };
  }
  if (['string', 'number', 'boolean', 'bigint', 'Date', 'any', 'unknown'].includes(single)) {
    return { kind: 'primitive', name: single, nullable, optionalFromUnion };
  }
  if (/^['"][^'"]+['"]$/.test(single)) {
    return { kind: 'literalUnion', values: [single.slice(1, -1)], nullable, optionalFromUnion };
  }
  return { kind: 'ref', name: single, nullable, optionalFromUnion };
}

function tsTypeToZod(node, knownTypes) {
  let expr = 'z.unknown()';
  if (node.kind === 'primitive') {
    const map = {
      string: 'z.string()',
      number: 'z.number()',
      boolean: 'z.boolean()',
      bigint: 'z.bigint()',
      Date: 'z.coerce.date()',
      any: 'z.any()',
      unknown: 'z.unknown()',
    };
    expr = map[node.name] || 'z.unknown()';
  } else if (node.kind === 'literalUnion') {
    expr =
      node.values.length === 1
        ? `z.literal(${JSON.stringify(node.values[0])})`
        : `z.enum([${node.values.map((v) => JSON.stringify(v)).join(', ')}])`;
  } else if (node.kind === 'array') {
    expr = `z.array(${tsTypeToZod(node.element, knownTypes)})`;
  } else if (node.kind === 'record') {
    expr = `z.record(z.string(), ${tsTypeToZod(node.valueType, knownTypes)})`;
  } else if (node.kind === 'union') {
    expr = `z.union([${node.members.map((m) => tsTypeToZod(m, knownTypes)).join(', ')}])`;
  } else if (node.kind === 'ref') {
    expr = knownTypes.has(node.name) ? `${node.name}Schema` : 'z.unknown()';
  }
  if (node.nullable) expr += '.nullable()';
  return expr;
}

function tsTypeToJsonSchema(node, knownTypes) {
  let schema;
  if (node.kind === 'primitive') {
    if (node.name === 'string') schema = { type: 'string' };
    else if (node.name === 'number') schema = { type: 'number' };
    else if (node.name === 'boolean') schema = { type: 'boolean' };
    else if (node.name === 'bigint') schema = { type: 'integer' };
    else if (node.name === 'Date') schema = { type: 'string', format: 'date-time' };
    else schema = {};
  } else if (node.kind === 'literalUnion') {
    schema = { type: 'string', enum: node.values };
  } else if (node.kind === 'array') {
    schema = { type: 'array', items: tsTypeToJsonSchema(node.element, knownTypes) };
  } else if (node.kind === 'record') {
    schema = { type: 'object', additionalProperties: tsTypeToJsonSchema(node.valueType, knownTypes) };
  } else if (node.kind === 'union') {
    schema = { anyOf: node.members.map((m) => tsTypeToJsonSchema(m, knownTypes)) };
  } else if (node.kind === 'ref') {
    schema = knownTypes.has(node.name) ? { $ref: `#/$defs/${node.name}` } : { type: 'object' };
  } else {
    schema = {};
  }
  if (node.nullable) {
    if (schema.type && typeof schema.type === 'string' && !schema.$ref && !schema.anyOf) {
      return { ...schema, type: [schema.type, 'null'] };
    }
    return { anyOf: [schema, { type: 'null' }] };
  }
  return schema;
}

function tsTypeToGraphql(node, isOptional) {
  let base = 'String';
  if (node.kind === 'primitive') {
    const map = {
      string: 'String',
      number: 'Float',
      boolean: 'Boolean',
      bigint: 'Int',
      Date: 'String',
      any: 'String',
      unknown: 'String',
    };
    base = map[node.name] || 'String';
  } else if (node.kind === 'literalUnion') {
    base = 'String';
  } else if (node.kind === 'array') {
    const inner = tsTypeToGraphql(node.element, false);
    base = `[${inner}]`;
  } else if (node.kind === 'record') {
    base = 'String';
  } else if (node.kind === 'union') {
    base = 'String';
  } else if (node.kind === 'ref') {
    base = node.name;
  }
  const required = !isOptional && !node.nullable && !node.optionalFromUnion;
  return required ? `${base}!` : base;
}

function tsTypeToProtobuf(node, fieldName, fieldNum, isOptional) {
  const optPrefix = isOptional || node.nullable || node.optionalFromUnion ? 'optional ' : '';
  const scalar = (n) => {
    if (n.kind === 'primitive') {
      const m = { string: 'string', number: 'double', boolean: 'bool', bigint: 'int64', Date: 'string', any: 'string', unknown: 'string' };
      return m[n.name] || 'string';
    }
    if (n.kind === 'ref') return n.name;
    return 'string';
  };
  if (node.kind === 'array') {
    return `repeated ${scalar(node.element)} ${fieldName} = ${fieldNum};`;
  }
  if (node.kind === 'record') {
    return `map<string, ${scalar(node.valueType)}> ${fieldName} = ${fieldNum};`;
  }
  return `${optPrefix}${scalar(node)} ${fieldName} = ${fieldNum};`;
}

/**
 * 40 (Tool #42). Compiles TypeScript interfaces, enums & string union types into
 * Zod z.object(...), JSON Schema Draft-2020-12, GraphQL SDL, and Protobuf v3 offline.
 */
export function transpileTsSchemaToZodAndGraphql(tsInterfaceText, target = 'all') {
  const raw = String(tsInterfaceText ?? '').trim();
  const reqTarget = ['all', 'zod', 'jsonschema', 'graphql', 'protobuf'].includes(String(target).toLowerCase())
    ? String(target).toLowerCase()
    : 'all';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste one or more TypeScript interfaces, enums, or string-union type aliases to compile.',
      target: reqTarget,
      stats: null,
      interfaces: [],
      enums: [],
      zod: '',
      jsonSchema: '',
      graphql: '',
      protobuf: '',
      primaryOutput: '',
    };
  }

  const stripped = raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');

  const enums = [];
  const enumRe = /(?:export\s+)?enum\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}/g;
  for (const m of stripped.matchAll(enumRe)) {
    const name = m[1];
    const members = m[2]
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((item) => {
        const eq = item.split('=');
        const key = eq[0].trim();
        const val = eq[1] ? eq[1].trim().replace(/^['"]|['"]$/g, '') : key;
        return { key, value: val };
      })
      .filter((x) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(x.key));
    if (members.length) enums.push({ name, members });
  }

  const unionAliasRe = /(?:export\s+)?type\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([^;\n]+);?/g;
  for (const m of stripped.matchAll(unionAliasRe)) {
    const name = m[1];
    const parts = splitTopLevelUnion(m[2].trim(), '|');
    if (parts.length >= 1 && parts.every((p) => /^['"][^'"]+['"]$/.test(p))) {
      enums.push({
        name,
        members: parts.map((p) => {
          const val = p.slice(1, -1);
          const key = val.replace(/[^A-Za-z0-9_]+/g, '_').replace(/^(\d)/, '_$1').toUpperCase() || 'VALUE';
          return { key, value: val };
        }),
      });
    }
  }

  const interfaces = [];
  const ifaceRe = /(?:export\s+)?interface\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+extends\s+([A-Za-z0-9_,\s]+))?\s*\{([\s\S]*?)\}/g;
  for (const m of stripped.matchAll(ifaceRe)) {
    const name = m[1];
    const extendsList = m[2] ? m[2].split(',').map((s) => s.trim()).filter(Boolean) : [];
    const body = m[3];
    const fields = [];
    const lines = body
      .replace(/\r\n/g, '\n')
      .split(/[;\n]/)
      .map((l) => l.trim())
      .filter(Boolean);

    for (const line of lines) {
      const fm = line.match(/^(?:readonly\s+)?([A-Za-z_][A-Za-z0-9_]*)(\?)?\s*:\s*(.+)$/);
      if (!fm) continue;
      const fieldName = fm[1];
      const optional = Boolean(fm[2]);
      const rawType = fm[3].replace(/[,;]$/, '').trim();
      const parsedType = parseTsTypeExpr(rawType);
      fields.push({
        name: fieldName,
        optional: optional || parsedType.optionalFromUnion,
        rawType,
        type: parsedType,
      });
    }
    interfaces.push({ name, extends: extendsList, fields });
  }

  // Also allow `type Foo = { ... }` object aliases
  const objTypeRe = /(?:export\s+)?type\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*\{([\s\S]*?)\};?/g;
  for (const m of stripped.matchAll(objTypeRe)) {
    const name = m[1];
    if (interfaces.some((i) => i.name === name)) continue;
    const fields = [];
    for (const line of m[2].replace(/\r\n/g, '\n').split(/[;\n]/).map((l) => l.trim()).filter(Boolean)) {
      const fm = line.match(/^(?:readonly\s+)?([A-Za-z_][A-Za-z0-9_]*)(\?)?\s*:\s*(.+)$/);
      if (!fm) continue;
      const parsedType = parseTsTypeExpr(fm[3].replace(/[,;]$/, '').trim());
      fields.push({ name: fm[1], optional: Boolean(fm[2]) || parsedType.optionalFromUnion, rawType: fm[3], type: parsedType });
    }
    if (fields.length) interfaces.push({ name, extends: [], fields });
  }

  if (!interfaces.length && !enums.length) {
    return {
      ok: false,
      error: 'No valid TypeScript interface, object type, or enum definitions found.',
      target: reqTarget,
      stats: null,
      interfaces: [],
      enums: [],
      zod: '',
      jsonSchema: '',
      graphql: '',
      protobuf: '',
      primaryOutput: '',
    };
  }

  const knownTypes = new Set([...enums.map((e) => e.name), ...interfaces.map((i) => i.name)]);
  const totalFields = interfaces.reduce((s, i) => s + i.fields.length, 0);

  // 1. Zod v3/v4 output
  const zodBlocks = ["import { z } from 'zod';", ''];
  for (const en of enums) {
    zodBlocks.push(`export const ${en.name}Schema = z.enum([${en.members.map((m) => JSON.stringify(m.value)).join(', ')}]);`);
    zodBlocks.push(`export type ${en.name} = z.infer<typeof ${en.name}Schema>;`, '');
  }
  for (const iface of interfaces) {
    const baseExt = iface.extends.find((e) => knownTypes.has(e));
    const head = baseExt ? `export const ${iface.name}Schema = ${baseExt}Schema.extend({` : `export const ${iface.name}Schema = z.object({`;
    const bodyLines = iface.fields.map((f) => {
      let expr = tsTypeToZod(f.type, knownTypes);
      if (f.optional) expr += '.optional()';
      return `  ${f.name}: ${expr},`;
    });
    zodBlocks.push(head, ...bodyLines, '});', `export type ${iface.name} = z.infer<typeof ${iface.name}Schema>;`, '');
  }
  const zod = zodBlocks.join('\n').trim();

  // 2. JSON Schema Draft-2020-12
  const defs = {};
  for (const en of enums) {
    defs[en.name] = { type: 'string', enum: en.members.map((m) => m.value) };
  }
  for (const iface of interfaces) {
    const props = {};
    const req = [];
    for (const f of iface.fields) {
      props[f.name] = tsTypeToJsonSchema(f.type, knownTypes);
      if (!f.optional) req.push(f.name);
    }
    const defObj = {
      type: 'object',
      properties: props,
      ...(req.length ? { required: req } : {}),
      additionalProperties: false,
    };
    defs[iface.name] = defObj;
  }
  const rootName = interfaces.length ? interfaces[interfaces.length - 1].name : enums[0].name;
  const jsonSchemaObj = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    title: rootName,
    $ref: `#/$defs/${rootName}`,
    $defs: defs,
  };
  const jsonSchema = JSON.stringify(jsonSchemaObj, null, 2);

  // 3. GraphQL SDL
  const gqlBlocks = [];
  for (const en of enums) {
    gqlBlocks.push(`enum ${en.name} {\n${en.members.map((m) => `  ${m.key}`).join('\n')}\n}`);
  }
  for (const iface of interfaces) {
    const fieldLines = iface.fields.map((f) => `  ${f.name}: ${tsTypeToGraphql(f.type, f.optional)}`);
    gqlBlocks.push(`type ${iface.name} {\n${fieldLines.join('\n')}\n}`);
  }
  const graphql = gqlBlocks.join('\n\n');

  // 4. Protobuf v3
  const protoBlocks = ['syntax = "proto3";', 'package schemaloom;', ''];
  for (const en of enums) {
    const prefix = en.name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toUpperCase();
    const lines = [`  ${prefix}_UNSPECIFIED = 0;`, ...en.members.map((m, idx) => `  ${m.key} = ${idx + 1};`)];
    protoBlocks.push(`enum ${en.name} {\n${lines.join('\n')}\n}`, '');
  }
  for (const iface of interfaces) {
    const lines = iface.fields.map((f, idx) => `  ${tsTypeToProtobuf(f.type, f.name, idx + 1, f.optional)}`);
    protoBlocks.push(`message ${iface.name} {\n${lines.join('\n')}\n}`, '');
  }
  const protobuf = protoBlocks.join('\n').trim();

  const primaryOutput =
    reqTarget === 'zod'
      ? zod
      : reqTarget === 'jsonschema'
        ? jsonSchema
        : reqTarget === 'graphql'
          ? graphql
          : reqTarget === 'protobuf'
            ? protobuf
            : `// === Zod Schema ===\n${zod}\n\n# === GraphQL SDL ===\n${graphql}`;

  return {
    ok: true,
    error: '',
    target: reqTarget,
    stats: {
      interfaceCount: interfaces.length,
      enumCount: enums.length,
      fieldCount: totalFields,
    },
    interfaces,
    enums,
    zod,
    jsonSchema,
    graphql,
    protobuf,
    primaryOutput,
  };
}

// ============================================================================
// 41. Fluid CSS clamp() Typography Scale (WCAG 1.4.4) & Zero-CLS @font-face Fallback
// ============================================================================

const WEB_FONT_METRICS = {
  inter: { name: 'Inter', upm: 2048, ascent: 1984, descent: -494, lineGap: 0, avgWidth: 1094, category: 'sans-serif', defaultFallback: 'Arial' },
  roboto: { name: 'Roboto', upm: 2048, ascent: 1900, descent: -500, lineGap: 0, avgWidth: 1057, category: 'sans-serif', defaultFallback: 'Arial' },
  'open sans': { name: 'Open Sans', upm: 2048, ascent: 2189, descent: -600, lineGap: 0, avgWidth: 1126, category: 'sans-serif', defaultFallback: 'Arial' },
  'plus jakarta sans': { name: 'Plus Jakarta Sans', upm: 1000, ascent: 970, descent: -290, lineGap: 0, avgWidth: 545, category: 'sans-serif', defaultFallback: 'Arial' },
  poppins: { name: 'Poppins', upm: 1000, ascent: 1050, descent: -350, lineGap: 100, avgWidth: 576, category: 'sans-serif', defaultFallback: 'Arial' },
  merriweather: { name: 'Merriweather', upm: 2000, ascent: 1968, descent: -546, lineGap: 0, avgWidth: 1128, category: 'serif', defaultFallback: 'Georgia' },
  'playfair display': { name: 'Playfair Display', upm: 1000, ascent: 1082, descent: -251, lineGap: 0, avgWidth: 512, category: 'serif', defaultFallback: 'Georgia' },
  'jetbrains mono': { name: 'JetBrains Mono', upm: 1000, ascent: 1020, descent: -300, lineGap: 0, avgWidth: 600, category: 'monospace', defaultFallback: 'Courier New' },
  'fira code': { name: 'Fira Code', upm: 1950, ascent: 1852, descent: -514, lineGap: 0, avgWidth: 1200, category: 'monospace', defaultFallback: 'Courier New' },
};

const SYSTEM_FONT_METRICS = {
  arial: { name: 'Arial', upm: 2048, ascent: 1854, descent: -434, lineGap: 67, avgWidth: 1022 },
  helvetica: { name: 'Helvetica', upm: 2048, ascent: 1577, descent: -471, lineGap: 0, avgWidth: 1018 },
  georgia: { name: 'Georgia', upm: 2048, ascent: 1878, descent: -449, lineGap: 0, avgWidth: 1068 },
  'times new roman': { name: 'Times New Roman', upm: 2048, ascent: 1825, descent: -443, lineGap: 87, avgWidth: 944 },
  'courier new': { name: 'Courier New', upm: 2048, ascent: 1705, descent: -615, lineGap: 0, avgWidth: 1229 },
  'segoe ui': { name: 'Segoe UI', upm: 2048, ascent: 2210, descent: -514, lineGap: 0, avgWidth: 1016 },
};

function renderFluidScaleSvg(steps, minVw, maxVw) {
  const width = 660;
  const height = 44 + steps.length * 30 + 20;
  const maxPx = Math.max(16, ...steps.map((s) => s.maxPx));
  const barX = 115;
  const barMaxW = 330;

  const rows = steps
    .map((s, idx) => {
      const y = 42 + idx * 30;
      const wMin = Math.max(8, Math.round((s.minPx / maxPx) * barMaxW));
      const wMax = Math.max(wMin + 2, Math.round((s.maxPx / maxPx) * barMaxW));
      const badgeFill = s.wcagPass ? '#059669' : '#d97706';
      return [
        `<text x="14" y="${y + 16}" font-size="11.5" font-weight="700" fill="#0f172a" font-family="ui-monospace,Consolas,monospace">--text-${escapeHtml(s.token)}</text>`,
        `<rect x="${barX}" y="${y + 4}" width="${wMax}" height="16" rx="4" fill="#c7d2fe"/>`,
        `<rect x="${barX}" y="${y + 4}" width="${wMin}" height="16" rx="4" fill="#4f46e5"/>`,
        `<text x="${barX + barMaxW + 12}" y="${y + 16}" font-size="11" fill="#334155" font-family="ui-monospace,Consolas,monospace">${s.minPx}px → ${s.maxPx}px</text>`,
        `<text x="${width - 14}" y="${y + 16}" text-anchor="end" font-size="10.5" font-weight="700" fill="${badgeFill}" font-family="system-ui,sans-serif">${s.wcagPass ? 'WCAG PASS' : `WARN (${s.minZoomRatio}x)`}</text>`,
      ].join('');
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Fluid clamp() Typography Scale">
  <rect width="${width}" height="${height}" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="14" y="25" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">Fluid rem clamp() Scale (${minVw}px → ${maxVw}px Viewport · Dark = Min, Light = Max)</text>
  ${rows}
</svg>`;
}

/**
 * 41 (Tool #43). Computes WCAG 1.4.4-safe rem-based CSS clamp() fluid typography scales
 * OR CLS-zero @font-face size-adjust / ascent-override / descent-override fallback CSS.
 */
export function generateFluidClampAndFontFallback(specText, mode = 'auto') {
  const raw = String(specText ?? '').trim();
  const reqMode = ['auto', 'clamp', 'fallback'].includes(String(mode).toLowerCase()) ? String(mode).toLowerCase() : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Enter a fluid scale spec (e.g. minViewport: 375, maxViewport: 1440, minBase: 16, maxBase: 18) OR a webFont/fallbackFont spec (e.g. webFont: Inter, fallbackFont: Arial).',
      mode: reqMode,
      clamp: null,
      fallback: null,
      css: '',
      tailwindV4Theme: '',
      svg: '',
      markdownReport: '',
    };
  }

  const kv = {};
  const customPairs = [];
  for (const line of raw.replace(/\r\n/g, '\n').split('\n')) {
    const clean = line.trim();
    if (!clean || clean.startsWith('#') || clean.startsWith('//')) continue;
    const arrowM = clean.match(/^([A-Za-z0-9_-]+)\s*:\s*([0-9]+(?:\.[0-9]+)?)\s*(?:px)?\s*(?:->|→|to)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:px)?$/i);
    if (arrowM) {
      customPairs.push({ token: arrowM[1], minPx: parseFloat(arrowM[2]), maxPx: parseFloat(arrowM[3]) });
      continue;
    }
    const kvM = clean.match(/^([A-Za-z0-9_-]+)\s*[:=]\s*(.+)$/);
    if (kvM) {
      kv[kvM[1].toLowerCase().replace(/[_-]/g, '')] = kvM[2].trim();
    }
  }

  const looksLikeFallback =
    Boolean(kv.webfont || kv.font || kv.fallbackfont || kv.fallback || kv.webascent || kv.sizeadjust) &&
    !kv.minviewport &&
    !kv.minbase &&
    !customPairs.length;
  const resolvedMode = reqMode === 'auto' ? (looksLikeFallback ? 'fallback' : 'clamp') : reqMode;

  if (resolvedMode === 'fallback') {
    const webKey = String(kv.webfont || kv.font || raw.split('\n')[0].trim()).toLowerCase();
    const webPreset = WEB_FONT_METRICS[webKey] || null;
    const fbKey = String(kv.fallbackfont || kv.fallback || (webPreset ? webPreset.defaultFallback : 'Arial')).toLowerCase();
    const fbPreset = SYSTEM_FONT_METRICS[fbKey] || SYSTEM_FONT_METRICS.arial;

    const webName = webPreset ? webPreset.name : (kv.webfont || kv.font || 'CustomWebFont');
    const fbName = fbPreset ? fbPreset.name : (kv.fallbackfont || kv.fallback || 'Arial');
    const webUpm = parseFloat(kv.webupm || kv.upm) || (webPreset ? webPreset.upm : 1000);
    const webAscent = parseFloat(kv.webascent || kv.ascent) || (webPreset ? webPreset.ascent : 950);
    const webDescent = parseFloat(kv.webdescent || kv.descent) || (webPreset ? webPreset.descent : -250);
    const webLineGap = Number.isFinite(parseFloat(kv.weblinegap || kv.linegap))
      ? parseFloat(kv.weblinegap || kv.linegap)
      : webPreset
        ? webPreset.lineGap
        : 0;
    const webAvgWidth = parseFloat(kv.webavgwidth || kv.avgwidth) || (webPreset ? webPreset.avgWidth : 540);
    const category = kv.category || (webPreset ? webPreset.category : 'sans-serif');

    const fbUpm = parseFloat(kv.fallbackupm) || fbPreset.upm;
    const fbAvgWidth = parseFloat(kv.fallbackavgwidth) || fbPreset.avgWidth;

    const sizeAdjustRatio = (webAvgWidth / webUpm) / (fbAvgWidth / fbUpm);
    const sizeAdjustPct = Number((sizeAdjustRatio * 100).toFixed(2));
    const ascentOverridePct = Number(((webAscent / (webUpm * sizeAdjustRatio)) * 100).toFixed(2));
    const descentOverridePct = Number(((Math.abs(webDescent) / (webUpm * sizeAdjustRatio)) * 100).toFixed(2));
    const lineGapOverridePct = Number(((Math.max(0, webLineGap) / (webUpm * sizeAdjustRatio)) * 100).toFixed(2));

    const fallbackFamily = `${webName} Fallback`;
    const css = [
      `@font-face {`,
      `  font-family: "${fallbackFamily}";`,
      `  src: local("${fbName}");`,
      `  size-adjust: ${sizeAdjustPct}%;`,
      `  ascent-override: ${ascentOverridePct}%;`,
      `  descent-override: ${descentOverridePct}%;`,
      `  line-gap-override: ${lineGapOverridePct}%;`,
      `}`,
      '',
      `:root {`,
      `  --font-display: "${webName}", "${fallbackFamily}", ${category};`,
      `}`,
    ].join('\n');

    const tailwindV4Theme = `@theme {\n  --font-sans: "${webName}", "${fallbackFamily}", ${category};\n}`;

    const mdLines = [
      `### Zero-CLS \`@font-face\` Fallback Metrics (${webName} → ${fbName})`,
      `- **Fallback Family**: \`${fallbackFamily}\` backed by \`local("${fbName}")\``,
      `- **\`size-adjust\`**: \`${sizeAdjustPct}%\``,
      `- **\`ascent-override\`**: \`${ascentOverridePct}%\``,
      `- **\`descent-override\`**: \`${descentOverridePct}%\``,
      `- **\`line-gap-override\`**: \`${lineGapOverridePct}%\``,
      '',
      '```css',
      css,
      '```',
    ];

    return {
      ok: true,
      error: '',
      mode: 'fallback',
      clamp: null,
      fallback: {
        webFont: webName,
        fallbackFont: fbName,
        fallbackFamily,
        category,
        sizeAdjustPct,
        ascentOverridePct,
        descentOverridePct,
        lineGapOverridePct,
      },
      css,
      tailwindV4Theme,
      svg: '',
      markdownReport: mdLines.join('\n'),
    };
  }

  // Fluid clamp() Typography Scale Mode
  const rootPx = Math.max(8, parseFloat(kv.rootpx || kv.root) || 16);
  const minVw = Math.max(240, parseFloat(kv.minviewport || kv.minvw) || 375);
  const maxVw = Math.max(minVw + 100, parseFloat(kv.maxviewport || kv.maxvw) || 1440);
  const minBase = Math.max(10, parseFloat(kv.minbase || kv.minsize) || 16);
  const maxBase = Math.max(minBase, parseFloat(kv.maxbase || kv.maxsize) || 18);
  const minRatio = Math.max(1.05, parseFloat(kv.minratio || kv.minscale) || 1.2);
  const maxRatio = Math.max(1.05, parseFloat(kv.maxratio || kv.maxscale) || 1.25);

  const rawSteps = customPairs.length
    ? customPairs
    : [
        { token: 'sm', exp: -1 },
        { token: 'base', exp: 0 },
        { token: 'lg', exp: 1 },
        { token: 'xl', exp: 2 },
        { token: '2xl', exp: 3 },
        { token: '3xl', exp: 4 },
        { token: '4xl', exp: 5 },
      ].map((s) => ({
        token: s.token,
        minPx: Number((minBase * Math.pow(minRatio, s.exp)).toFixed(2)),
        maxPx: Number((maxBase * Math.pow(maxRatio, s.exp)).toFixed(2)),
      }));

  const steps = rawSteps.map((s) => {
    const lo = Math.min(s.minPx, s.maxPx);
    const hi = Math.max(s.minPx, s.maxPx);
    const slope = (hi - lo) / (maxVw - minVw);
    const slopeVw = Number((slope * 100).toFixed(4));
    const interceptPx = lo - slope * minVw;
    const minRem = Number((lo / rootPx).toFixed(4));
    const maxRem = Number((hi / rootPx).toFixed(4));
    const interceptRem = Number((interceptPx / rootPx).toFixed(4));
    const preferred =
      interceptRem >= 0
        ? `${interceptRem}rem + ${slopeVw}vw`
        : `${slopeVw}vw - ${Math.abs(interceptRem)}rem`;
    const clampCss = `clamp(${minRem}rem, ${preferred}, ${maxRem}rem)`;

    // WCAG 1.4.4 Resize Text audit (Maxwell Barvian / Utopia criterion):
    // 1) At Chrome's 500% max browser zoom, min size must reach >= 200% of max size (5 * lo >= 2 * hi, i.e. hi <= 2.5 * lo)
    // 2) rem intercept must be >= 0 so increasing user root font-size never shrinks preferred clamp()
    const maxReachableZoom = Number(((5 * lo) / hi).toFixed(2));
    let minTextZoomRatio = Infinity;
    for (let i = 0; i <= 10; i += 1) {
      const vw = minVw + ((maxVw - minVw) * i) / 10;
      const normal = Math.min(hi, Math.max(lo, interceptPx + slope * vw));
      const zoomed = Math.min(2 * hi, Math.max(2 * lo, 2 * interceptPx + slope * vw));
      const ratio = zoomed / normal;
      if (ratio < minTextZoomRatio) minTextZoomRatio = ratio;
    }
    const minZoomRatio = Number(minTextZoomRatio.toFixed(2));
    const wcagPass = hi <= 2.5 * lo + 1e-6 && interceptPx >= -1e-6;

    return {
      token: s.token,
      minPx: Number(lo.toFixed(2)),
      maxPx: Number(hi.toFixed(2)),
      minRem,
      maxRem,
      slopeVw,
      interceptRem,
      clampCss,
      minZoomRatio,
      maxReachableZoom,
      wcagPass,
    };
  });

  const wcagPassCount = steps.filter((s) => s.wcagPass).length;
  const wcagAllPass = wcagPassCount === steps.length;

  const css = [
    ':root {',
    ...steps.map((s) => `  --text-${s.token}: ${s.clampCss}; /* ${s.minPx}px -> ${s.maxPx}px */`),
    '}',
  ].join('\n');

  const tailwindV4Theme = [
    '@theme {',
    ...steps.map((s) => `  --text-${s.token}: ${s.clampCss};`),
    '}',
  ].join('\n');

  const svg = renderFluidScaleSvg(steps, minVw, maxVw);
  const mdLines = [
    `### Fluid \`rem\` CSS \`clamp()\` Scale (${minVw}px → ${maxVw}px, Root ${rootPx}px)`,
    `- **WCAG 1.4.4 (200% Text Zoom)**: ${wcagAllPass ? `PASS (${wcagPassCount}/${steps.length} tokens)` : `WARN (${wcagPassCount}/${steps.length} pass — reduce max/min ratio for flagged tokens)`}`,
    '',
    '| Token | Min (px) | Max (px) | CSS `clamp()` | 200% Zoom | WCAG 1.4.4 |',
    '| :---: | ---: | ---: | --- | ---: | :---: |',
    ...steps.map(
      (s) =>
        `| \`--text-${s.token}\` | ${s.minPx} | ${s.maxPx} | \`${s.clampCss}\` | ${s.minZoomRatio}x | ${s.wcagPass ? 'PASS' : 'WARN'} |`
    ),
  ];

  return {
    ok: true,
    error: '',
    mode: 'clamp',
    clamp: {
      rootPx,
      minVw,
      maxVw,
      wcagAllPass,
      wcagPassCount,
      steps,
    },
    fallback: null,
    css,
    tailwindV4Theme,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 42. VS Code .code-snippets Generator & ${1:param:default} Shell Expander
// ============================================================================

function cleanCodePromptsAndGutters(text) {
  const lines = String(text ?? '').replace(/\r\n/g, '\n').split('\n');
  let cleanedCount = 0;
  const out = lines.map((line) => {
    let next = line;
    if (/^\s*\d+\s*[|:]\s/.test(next)) {
      next = next.replace(/^\s*\d+\s*[|:]\s/, '');
      cleanedCount += 1;
    } else if (/^\s*(?:\$\s+|PS>\s+|>>>\s+)/.test(next)) {
      next = next.replace(/^\s*(?:\$\s+|PS>\s+|>>>\s+)/, '');
      cleanedCount += 1;
    }
    return next;
  });
  return { text: out.join('\n'), cleanedCount };
}

function escapeNonTabstopDollars(line) {
  // Keep valid VS Code tabstops ($0, $1, ${1:...}, ${1|...|}) and $TM_/$CURRENT_/$CLIPBOARD vars; escape bare shell $VAR
  return line.replace(/\$(?![0-9]+\b|\{\d+(?::[^}]*|\|[^}]*\|)\}|(?:TM_|CURRENT_|CLIPBOARD|WORKSPACE_|RELATIVE_|BLOCK_COMMENT|LINE_COMMENT))/g, '\\$');
}

/**
 * 42 (Tool #44). Converts code into strict VS Code `.code-snippets` JSON (cleaning prompts/gutters)
 * OR expands `${1:param:default}`, `${1:placeholder}`, `${3|a,b|}`, and `$1` placeholders cleanly.
 */
export function expandVsCodeSnippetAndShellParams(snippetText, mode = 'auto') {
  const raw = String(snippetText ?? '');
  const reqMode = ['auto', 'vscode', 'expand'].includes(String(mode).toLowerCase()) ? String(mode).toLowerCase() : 'auto';

  if (!raw.trim()) {
    return {
      ok: false,
      error: 'Paste a code block to compile into VS Code .code-snippets JSON OR a parameterized snippet with ${1:param:default} / ${2|a,b|} placeholders to expand.',
      mode: reqMode,
      meta: null,
      placeholders: [],
      expandedText: '',
      vscodeJson: '',
      markdownReport: '',
      primaryOutput: '',
    };
  }

  const normalized = raw.replace(/\r\n/g, '\n');
  const paramSplitRe = /\n(?:---\s*PARAMS\s*---|===\s*PARAMS\s*===)\n/i;
  const parts = normalized.split(paramSplitRe);
  let bodyRaw = parts[0];
  const paramsRaw = parts.length > 1 ? parts.slice(1).join('\n').trim() : '';

  // Parse optional header metadata comments (// name:, // prefix:, // scope:, // description:)
  const meta = {
    name: 'Nana Custom Snippet',
    prefix: 'nsnip',
    scope: 'typescript,javascript,shellscript',
    description: 'Generated locally with Nana Studio SnipLoom',
  };
  const bodyLinesRaw = bodyRaw.split('\n');
  const codeLines = [];
  let inHeader = true;
  for (const line of bodyLinesRaw) {
    if (inHeader) {
      const hm = line.match(/^\s*(?:\/\/|#)\s*(name|prefix|scope|description)\s*:\s*(.+)$/i);
      if (hm) {
        meta[hm[1].toLowerCase()] = hm[2].trim();
        continue;
      }
      if (!line.trim()) continue;
      inHeader = false;
    }
    codeLines.push(line);
  }
  const cleanedInfo = cleanCodePromptsAndGutters(codeLines.join('\n'));
  const cleanCode = cleanedInfo.text;

  // Parse override values from PARAMS section (JSON or key=value lines)
  const overrides = {};
  if (paramsRaw) {
    if (paramsRaw.startsWith('{')) {
      try {
        const obj = JSON.parse(paramsRaw);
        for (const [k, v] of Object.entries(obj)) {
          overrides[String(k).trim()] = String(v);
        }
      } catch {
        // Fallback to key=value
      }
    }
    if (!Object.keys(overrides).length) {
      for (const line of paramsRaw.split('\n')) {
        const m = line.trim().match(/^([A-Za-z0-9_-]+)\s*[:=]\s*(.+)$/);
        if (m) overrides[m[1].trim()] = m[2].trim();
      }
    }
  }

  // Extract all VS Code / SnipLoom placeholders
  const placeholderMap = new Map();
  const tokenRe = /\$\{(\d+)(?::([^|}]+?)(?::([^}]+))?|\|([^}]+)\|)\}|\$(\d+)\b/g;
  for (const m of cleanCode.matchAll(tokenRe)) {
    const idx = Number(m[1] || m[5]);
    if (idx === 0) continue; // $0 is final cursor position
    if (m[4] !== undefined) {
      const choices = m[4].split(',').map((s) => s.trim()).filter(Boolean);
      const name = `choice_${idx}`;
      if (!placeholderMap.has(idx)) {
        placeholderMap.set(idx, {
          index: idx,
          name,
          kind: 'choice',
          choices,
          defaultValue: choices[0] || '',
        });
      }
    } else if (m[2] !== undefined) {
      const name = m[2].trim();
      const defaultValue = m[3] !== undefined ? m[3] : name;
      if (!placeholderMap.has(idx)) {
        placeholderMap.set(idx, {
          index: idx,
          name,
          kind: m[3] !== undefined ? 'named-default' : 'placeholder',
          choices: [],
          defaultValue,
        });
      }
    } else if (!placeholderMap.has(idx)) {
      placeholderMap.set(idx, {
        index: idx,
        name: `param_${idx}`,
        kind: 'tabstop',
        choices: [],
        defaultValue: '',
      });
    }
  }

  const placeholders = [...placeholderMap.values()]
    .sort((a, b) => a.index - b.index)
    .map((p) => {
      const ov =
        overrides[p.name] !== undefined
          ? overrides[p.name]
          : overrides[String(p.index)] !== undefined
            ? overrides[String(p.index)]
            : undefined;
      const resolvedValue = ov !== undefined ? ov : p.defaultValue;
      return {
        ...p,
        overrideValue: ov ?? null,
        resolvedValue,
        source: ov !== undefined ? 'override' : p.defaultValue ? 'default' : 'empty',
      };
    });

  const byIndex = new Map(placeholders.map((p) => [p.index, p]));
  const expandedText = cleanCode
    .replace(tokenRe, (_, i1, _n, _d, _c, i5) => {
      const idx = Number(i1 || i5);
      if (idx === 0) return '';
      const entry = byIndex.get(idx);
      return entry ? entry.resolvedValue : '';
    })
    .replace(/\$\{([A-Za-z_][A-Za-z0-9_]*):-([^}]*)\}/g, (_, varName, defVal) =>
      overrides[varName] !== undefined ? overrides[varName] : defVal
    );

  // Build strict VS Code .code-snippets JSON (converting ${1:name:default} -> standard VS Code ${1:default})
  const vscodeBody = cleanCode.split('\n').map((line) => {
    const normalizedLine = line.replace(/\$\{(\d+):([^:}]+):([^}]+)\}/g, (_, idx, _name, defVal) => `\${${idx}:${defVal}}`);
    return escapeNonTabstopDollars(normalizedLine);
  });
  const vscodeObj = {
    [meta.name]: {
      scope: meta.scope,
      prefix: meta.prefix,
      body: vscodeBody,
      description: meta.description,
    },
  };
  const vscodeJson = JSON.stringify(vscodeObj, null, 2);

  const hasPlaceholders = placeholders.length > 0 || /\$\{[A-Za-z_][A-Za-z0-9_]*:-/.test(cleanCode);
  const resolvedMode = reqMode === 'auto' ? (hasPlaceholders ? 'expand' : 'vscode') : reqMode;

  const mdLines = [
    `### Snippet Analysis (${resolvedMode === 'expand' ? 'Placeholder Expander' : 'VS Code .code-snippets'})`,
    `- **Name**: \`${meta.name}\` | **Prefix**: \`${meta.prefix}\` | **Prompts/Gutters Cleaned**: ${cleanedInfo.cleanedCount} line(s)`,
    `- **Tabstops / Parameters Found**: ${placeholders.length}`,
  ];
  if (placeholders.length) {
    mdLines.push('', '| Index | Name | Kind | Default | Resolved Value | Source |', '| :---: | --- | :---: | --- | --- | :---: |');
    for (const p of placeholders) {
      mdLines.push(
        `| $${p.index} | \`${escapeMdCell(p.name)}\` | ${p.kind} | \`${escapeMdCell(p.defaultValue)}\` | \`${escapeMdCell(p.resolvedValue)}\` | ${p.source} |`
      );
    }
  }

  return {
    ok: true,
    error: '',
    mode: resolvedMode,
    meta: { ...meta, cleanedPromptLines: cleanedInfo.cleanedCount },
    placeholders,
    expandedText,
    vscodeJson,
    markdownReport: mdLines.join('\n'),
    primaryOutput: resolvedMode === 'expand' ? expandedText : vscodeJson,
  };
}

// ============================================================================
// 43. 2D Laser-Mirror Grid Puzzle Validator & Newtonian Drift/Orbit Physics Lab
// ============================================================================

function renderLaserGridSvg(grid, segments, targetHitSet, cycleDetected) {
  const rows = grid.length;
  const cols = grid[0].length;
  const cell = 44;
  const pad = 26;
  const width = cols * cell + pad * 2;
  const height = rows * cell + pad * 2 + 26;

  const parts = [
    `<rect width="${width}" height="${height}" rx="12" fill="#0b1020" stroke="#1e293b"/>`,
    `<text x="${pad}" y="22" font-size="12" font-weight="700" fill="#e2e8f0" font-family="system-ui,sans-serif">2D Laser Grid Raycast (${cols}×${rows}${cycleDetected ? ' · CYCLE DETECTED' : ''})</text>`,
  ];

  // Grid tiles
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = pad + c * cell;
      const y = pad + 14 + r * cell;
      const ch = grid[r][c];
      const fill = ch === '#' ? '#1e293b' : '#111827';
      parts.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" stroke="#1f2937" stroke-width="1"/>`);
    }
  }

  // Laser beam segments
  for (const seg of segments) {
    const x1 = pad + seg.c1 * cell + cell / 2;
    const y1 = pad + 14 + seg.r1 * cell + cell / 2;
    const x2 = pad + seg.c2 * cell + cell / 2;
    const y2 = pad + 14 + seg.r2 * cell + cell / 2;
    parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#06b6d4" stroke-width="4" stroke-linecap="round" opacity="0.9"/>`);
  }

  // Symbols on top of beams
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const ch = grid[r][c];
      const cx = pad + c * cell + cell / 2;
      const cy = pad + 14 + r * cell + cell / 2;
      if (ch === '/') {
        parts.push(`<line x1="${cx - 13}" y1="${cy + 13}" x2="${cx + 13}" y2="${cy - 13}" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round"/>`);
      } else if (ch === '\\') {
        parts.push(`<line x1="${cx - 13}" y1="${cy - 13}" x2="${cx + 13}" y2="${cy + 13}" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round"/>`);
      } else if (ch === '+') {
        parts.push(`<polygon points="${cx},${cy - 12} ${cx + 12},${cy} ${cx},${cy + 12} ${cx - 12},${cy}" fill="#6366f1" stroke="#c7d2fe" stroke-width="2"/>`);
      } else if ('><^vS'.includes(ch)) {
        parts.push(`<circle cx="${cx}" cy="${cy}" r="12" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2"/>`);
        parts.push(`<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#082f49" font-family="ui-monospace,Consolas,monospace">${escapeHtml(ch)}</text>`);
      } else if (ch === 'T') {
        const hit = targetHitSet.has(`${r},${c}`);
        parts.push(`<circle cx="${cx}" cy="${cy}" r="13" fill="${hit ? '#10b981' : '#ef4444'}" stroke="#ffffff" stroke-width="2"/>`);
        parts.push(`<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" font-family="ui-monospace,Consolas,monospace">T</text>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="2D Laser-Mirror Puzzle Raycast Diagram">\n  ${parts.join('\n  ')}\n</svg>`;
}

function renderOrbitPhysicsSvg(phys) {
  const width = 560;
  const height = 260;
  const cx = 150;
  const cy = 140;
  const orbitR = 78;
  const shipX = cx + orbitR;
  const shipY = cy;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Newtonian Drift-Thrust and Orbital Sling Diagram">
  <rect width="${width}" height="${height}" rx="12" fill="#060914" stroke="#1e293b"/>
  <text x="18" y="26" font-size="13" font-weight="700" fill="#e2e8f0" font-family="system-ui,sans-serif">Newtonian Drift-Thrust Delta-V &amp; Orbital Grapple Sling Vector Diagram</text>
  <circle cx="${cx}" cy="${cy}" r="${orbitR}" fill="none" stroke="#334155" stroke-dasharray="5 4" stroke-width="2"/>
  <circle cx="${cx}" cy="${cy}" r="14" fill="#f59e0b" stroke="#fef3c7" stroke-width="2"/>
  <text x="${cx}" y="${cy + 28}" text-anchor="middle" font-size="10" fill="#fcd34d" font-family="ui-monospace,Consolas,monospace">ANCHOR</text>
  <line x1="${cx + 14}" y1="${cy}" x2="${shipX - 10}" y2="${shipY}" stroke="#38bdf8" stroke-width="2.5"/>
  <line x1="${shipX}" y1="${shipY}" x2="${shipX}" y2="${shipY - 62}" stroke="#10b981" stroke-width="3"/>
  <polygon points="${shipX},${shipY - 68} ${shipX - 6},${shipY - 56} ${shipX + 6},${shipY - 56}" fill="#10b981"/>
  <circle cx="${shipX}" cy="${shipY}" r="9" fill="#00f5ff" stroke="#ffffff" stroke-width="2"/>
  <text x="${shipX + 12}" y="${shipY - 40}" font-size="10.5" fill="#6ee7b7" font-family="ui-monospace,Consolas,monospace">v_t = ${phys.tangentialSpeed} m/s</text>
  <text x="${cx + 22}" y="${cy - 8}" font-size="10" fill="#7dd3fc" font-family="ui-monospace,Consolas,monospace">r = ${phys.tetherRadius}m</text>
  <rect x="295" y="48" width="245" height="186" rx="10" fill="#0f172a" stroke="#1e293b"/>
  <text x="312" y="74" font-size="12" font-weight="700" fill="#38bdf8" font-family="ui-monospace,Consolas,monospace">Tsiolkovsky Delta-V: ${phys.deltaV} m/s</text>
  <text x="312" y="98" font-size="11.5" fill="#e2e8f0" font-family="ui-monospace,Consolas,monospace">Mass Ratio (m0/mf): ${phys.massRatio}x</text>
  <text x="312" y="122" font-size="11.5" fill="#e2e8f0" font-family="ui-monospace,Consolas,monospace">Init / Max Accel: ${phys.accelInitial} / ${phys.accelFinal} m/s²</text>
  <text x="312" y="146" font-size="11.5" fill="#e2e8f0" font-family="ui-monospace,Consolas,monospace">Max Burn Duration: ${phys.maxBurnSec} s</text>
  <text x="312" y="170" font-size="11.5" fill="#6ee7b7" font-family="ui-monospace,Consolas,monospace">Centripetal: ${phys.centripetalAccel} m/s² (${phys.gLoad}G)</text>
  <text x="312" y="194" font-size="11.5" fill="#6ee7b7" font-family="ui-monospace,Consolas,monospace">Tether Tension: ${phys.tetherTensionN} N</text>
  <text x="312" y="218" font-size="11.5" fill="#fcd34d" font-family="ui-monospace,Consolas,monospace">Orbit Period: ${phys.orbitPeriodSec} s</text>
</svg>`;
}

/**
 * 43 (Tool #45). Validates compact 2D laser-mirror grid puzzles with full beam raycast + SVG diagram
 * OR computes Newtonian drift-thrust Tsiolkovsky delta-V and orbital grapple sling vector metrics.
 */
export function validateLaserGridOrPhysicsPreset(inputText, mode = 'auto') {
  const raw = String(inputText ?? '').trim();
  const reqMode = ['auto', 'laser', 'physics'].includes(String(mode).toLowerCase()) ? String(mode).toLowerCase() : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste a 2D ASCII laser grid (>, <, ^, v, /, \\, +, #, ., T) OR Newtonian thrust/orbit parameters (dryMass, fuelMass, thrust, isp, tetherRadius, tangentialSpeed).',
      mode: reqMode,
      laser: null,
      physics: null,
      svg: '',
      markdownReport: '',
    };
  }

  const lines = raw.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter(Boolean);
  const looksLikePhysics = lines.some((l) => /^(?:dryMass|fuelMass|wetMass|thrust|isp|tetherRadius|tangentialSpeed|vx|vy)\s*[:=]/i.test(l));
  const resolvedMode = reqMode === 'auto' ? (looksLikePhysics ? 'physics' : 'laser') : reqMode;

  if (resolvedMode === 'physics') {
    const kv = {};
    for (const line of lines) {
      const m = line.match(/^([A-Za-z0-9_-]+)\s*[:=]\s*(-?[0-9]+(?:\.[0-9]+)?)/);
      if (m) kv[m[1].toLowerCase().replace(/[_-]/g, '')] = parseFloat(m[2]);
    }
    const dryMass = Math.max(1, Number.isFinite(kv.drymass) ? kv.drymass : Number.isFinite(kv.mass) ? kv.mass : 1200);
    const fuelMass = Math.max(0, Number.isFinite(kv.fuelmass) ? kv.fuelmass : Number.isFinite(kv.wetmass) ? Math.max(0, kv.wetmass - dryMass) : 800);
    const wetMass = dryMass + fuelMass;
    const thrust = Math.max(1, Number.isFinite(kv.thrust) ? kv.thrust : 18000);
    const isp = Math.max(10, Number.isFinite(kv.isp) ? kv.isp : 320);
    const vx = Number.isFinite(kv.vx) ? kv.vx : 40;
    const vy = Number.isFinite(kv.vy) ? kv.vy : 15;
    const tetherRadius = Math.max(1, Number.isFinite(kv.tetherradius) ? kv.tetherradius : Number.isFinite(kv.radius) ? kv.radius : 120);
    const tangentialSpeed = Math.max(0.1, Number.isFinite(kv.tangentialspeed) ? kv.tangentialspeed : Number.isFinite(kv.speed) ? kv.speed : 95);
    const g0 = 9.80665;

    const massRatio = Number((wetMass / dryMass).toFixed(3));
    const exhaustVelocity = Number((isp * g0).toFixed(2));
    const deltaV = Number((exhaustVelocity * Math.log(wetMass / dryMass)).toFixed(2));
    const accelInitial = Number((thrust / wetMass).toFixed(2));
    const accelFinal = Number((thrust / dryMass).toFixed(2));
    const massFlowRate = thrust / exhaustVelocity;
    const maxBurnSec = fuelMass > 0 ? Number((fuelMass / massFlowRate).toFixed(2)) : 0;
    const initialSpeed = Number(Math.hypot(vx, vy).toFixed(2));
    const headingDeg = Number(((Math.atan2(vy, vx) * 180) / Math.PI).toFixed(1));
    const angularVelocity = Number((tangentialSpeed / tetherRadius).toFixed(4));
    const centripetalAccel = Number(((tangentialSpeed * tangentialSpeed) / tetherRadius).toFixed(2));
    const gLoad = Number((centripetalAccel / g0).toFixed(2));
    const tetherTensionN = Number((dryMass * centripetalAccel).toFixed(1));
    const orbitPeriodSec = Number(((2 * Math.PI * tetherRadius) / tangentialSpeed).toFixed(2));
    const kineticEnergyJ = Number((0.5 * dryMass * tangentialSpeed * tangentialSpeed).toFixed(1));

    const phys = {
      dryMass,
      fuelMass,
      wetMass,
      massRatio,
      thrust,
      isp,
      exhaustVelocity,
      deltaV,
      accelInitial,
      accelFinal,
      maxBurnSec,
      vx,
      vy,
      initialSpeed,
      headingDeg,
      tetherRadius,
      tangentialSpeed,
      angularVelocity,
      centripetalAccel,
      gLoad,
      tetherTensionN,
      orbitPeriodSec,
      kineticEnergyJ,
    };

    const svg = renderOrbitPhysicsSvg(phys);
    const mdLines = [
      '### Newtonian Drift-Thrust Delta-V & Orbital Grapple Sling Report',
      `- **Tsiolkovsky Delta-V**: **${deltaV} m/s** (Mass ratio ${massRatio}x · Exhaust velocity ${exhaustVelocity} m/s)`,
      `- **Acceleration Envelope**: ${accelInitial} m/s² (wet ${wetMass} kg) → ${accelFinal} m/s² (dry ${dryMass} kg) over ${maxBurnSec} s burn`,
      `- **Initial Drift Vector**: (${vx}, ${vy}) m/s → |v| = ${initialSpeed} m/s at ${headingDeg}°`,
      `- **Orbital Grapple Sling**: r = ${tetherRadius} m, v_t = ${tangentialSpeed} m/s → ω = ${angularVelocity} rad/s, period = ${orbitPeriodSec} s`,
      `- **Centripetal Load & Tether Tension**: ${centripetalAccel} m/s² (${gLoad} G) · Tension = ${tetherTensionN} N · Kinetic Energy = ${kineticEnergyJ} J`,
    ];

    return {
      ok: true,
      error: '',
      mode: 'physics',
      laser: null,
      physics: phys,
      svg,
      markdownReport: mdLines.join('\n'),
    };
  }

  // 2D Laser-Mirror Grid Puzzle Raycast Validator
  const gridLines = lines
    .filter((l) => !/^(?:grid|level|title)\s*:/i.test(l))
    .map((l) => l.replace(/\s+/g, ''));

  if (!gridLines.length) {
    return {
      ok: false,
      error: 'No 2D grid rows found. Use symbols: >, <, ^, v (emitters), / and \\ (mirrors), + (splitter), # (wall), . (empty), T (target).',
      mode: 'laser',
      laser: null,
      physics: null,
      svg: '',
      markdownReport: '',
    };
  }

  const cols = Math.max(...gridLines.map((l) => l.length));
  const rows = gridLines.length;
  if (rows > 24 || cols > 24) {
    return {
      ok: false,
      error: `Grid too large (${cols}x${rows}). Maximum supported grid size is 24x24.`,
      mode: 'laser',
      laser: null,
      physics: null,
      svg: '',
      markdownReport: '',
    };
  }

  const grid = gridLines.map((l) => l.padEnd(cols, '.').split(''));
  const emitterDirs = { '>': [0, 1], '<': [0, -1], '^': [-1, 0], v: [1, 0], S: [0, 1] };
  const emitters = [];
  const targets = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const ch = grid[r][c];
      if (emitterDirs[ch]) emitters.push({ r, c, dr: emitterDirs[ch][0], dc: emitterDirs[ch][1], ch });
      if (ch === 'T') targets.push({ r, c, key: `${r},${c}` });
    }
  }

  if (!emitters.length) {
    return {
      ok: false,
      error: 'Grid requires at least one laser emitter (>, <, ^, v, or S).',
      mode: 'laser',
      laser: null,
      physics: null,
      svg: '',
      markdownReport: '',
    };
  }

  const queue = emitters.map((e) => ({ r: e.r, c: e.c, dr: e.dr, dc: e.dc }));
  const visited = new Set();
  const segments = [];
  const targetHitSet = new Set();
  let reflections = 0;
  let splits = 0;
  let steps = 0;
  let cycleDetected = false;
  const maxSteps = rows * cols * 12;

  while (queue.length && steps < maxSteps) {
    const beam = queue.shift();
    let { r, c, dr, dc } = beam;
    while (steps < maxSteps) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) break;
      const stateKey = `${nr},${nc},${dr},${dc}`;
      if (visited.has(stateKey)) {
        cycleDetected = true;
        break;
      }
      const ch = grid[nr][nc];
      if (ch === '#') break;
      visited.add(stateKey);
      steps += 1;
      segments.push({ r1: r, c1: c, r2: nr, c2: nc });
      r = nr;
      c = nc;

      if (ch === 'T') {
        targetHitSet.add(`${r},${c}`);
        // Beam continues through receptor unless blocked, allowing multi-target lineups
      } else if (ch === '/') {
        const nextDr = -dc;
        const nextDc = -dr;
        dr = nextDr;
        dc = nextDc;
        reflections += 1;
      } else if (ch === '\\') {
        const nextDr = dc;
        const nextDc = dr;
        dr = nextDr;
        dc = nextDc;
        reflections += 1;
      } else if (ch === '+') {
        splits += 1;
        // Split perpendicular left and right while also continuing straight
        queue.push({ r, c, dr: -dc, dc: dr });
        queue.push({ r, c, dr: dc, dc: -dr });
      }
    }
  }

  const hitTargets = targetHitSet.size;
  const unhitTargets = Math.max(0, targets.length - hitTargets);
  const solvable = targets.length > 0 && unhitTargets === 0;
  const svg = renderLaserGridSvg(grid, segments, targetHitSet, cycleDetected);

  const mdLines = [
    `### 2D Laser-Mirror Puzzle Validation — ${solvable ? 'SOLVED (All Targets Hit)' : 'UNSOLVED'}`,
    `- **Grid Size**: ${cols} × ${rows} | **Emitters**: ${emitters.length} | **Targets Hit**: ${hitTargets}/${targets.length}`,
    `- **Beam Metrics**: ${steps} cell steps · ${reflections} mirror reflections · ${splits} splits · Cycle: ${cycleDetected ? 'YES' : 'No'}`,
    '',
    '| Target | Coordinates (row, col) | Status |',
    '| :---: | :---: | :---: |',
    ...targets.map((t, idx) => `| T${idx + 1} | (${t.r}, ${t.c}) | ${targetHitSet.has(t.key) ? 'HIT' : 'UNHIT'} |`),
  ];

  return {
    ok: true,
    error: '',
    mode: 'laser',
    laser: {
      rows,
      cols,
      emitterCount: emitters.length,
      totalTargets: targets.length,
      hitTargets,
      unhitTargets,
      reflections,
      splits,
      steps,
      cycleDetected,
      solvable,
      segments,
    },
    physics: null,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 44. Box Plot (Quartiles / IQR / Tukey Whiskers) & Radar SVG Chart Generator
// ============================================================================

const OKABE_ITO_PALETTE = [
  '#0072B2',
  '#E69F00',
  '#009E73',
  '#D55E00',
  '#CC79A7',
  '#56B4E9',
  '#F0E442',
  '#000000',
];

function computeBoxStats(name, values) {
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const min = sorted[0];
  const max = sorted[n - 1];
  const q1 = sortedQuantile(sorted, 0.25);
  const median = sortedQuantile(sorted, 0.5);
  const q3 = sortedQuantile(sorted, 0.75);
  const iqr = q3 - q1;
  const mean = sorted.reduce((acc, v) => acc + v, 0) / n;
  const variance = n > 1 ? sorted.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / (n - 1) : 0;
  const sd = Math.sqrt(variance);
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const inliers = sorted.filter((v) => v >= lowerFence && v <= upperFence);
  const whiskerLow = inliers.length ? inliers[0] : min;
  const whiskerHigh = inliers.length ? inliers[inliers.length - 1] : max;
  const outliers = sorted.filter((v) => v < lowerFence || v > upperFence);
  const r2 = (v) => Number(v.toFixed(2));
  return {
    name,
    n,
    min: r2(min),
    q1: r2(q1),
    median: r2(median),
    q3: r2(q3),
    max: r2(max),
    iqr: r2(iqr),
    mean: r2(mean),
    sd: r2(sd),
    whiskerLow: r2(whiskerLow),
    whiskerHigh: r2(whiskerHigh),
    outliers: outliers.map(r2),
  };
}

function renderBoxPlotSvg(seriesList) {
  const width = Math.max(560, 120 + seriesList.length * 110);
  const height = 340;
  const padL = 62;
  const padR = 28;
  const padT = 44;
  const padB = 56;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allVals = seriesList.flatMap((s) => [s.min, s.max]);
  let yMin = Math.min(...allVals);
  let yMax = Math.max(...allVals);
  if (yMax === yMin) {
    yMin -= 1;
    yMax += 1;
  }
  const margin = (yMax - yMin) * 0.1;
  yMin -= margin;
  yMax += margin;
  const yScale = (val) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

  const parts = [
    `<rect width="${width}" height="${height}" rx="12" fill="#ffffff" stroke="#e2e8f0"/>`,
    `<text x="${padL}" y="26" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">Tukey Box Plot (Okabe-Ito Palette · Median, IQR &amp; 1.5×IQR Whiskers)</text>`,
  ];

  const ticks = 5;
  for (let i = 0; i <= ticks; i += 1) {
    const val = yMin + ((yMax - yMin) * i) / ticks;
    const y = Number(yScale(val).toFixed(1));
    parts.push(`<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`);
    parts.push(
      `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#475569" font-family="ui-monospace,Consolas,monospace">${val.toFixed(1)}</text>`
    );
  }
  parts.push(`<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" stroke="#334155" stroke-width="1.5"/>`);
  parts.push(`<line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="#334155" stroke-width="1.5"/>`);

  const slotW = plotW / seriesList.length;
  const boxW = Math.min(48, Math.max(22, slotW * 0.48));

  seriesList.forEach((s, idx) => {
    const color = OKABE_ITO_PALETTE[idx % OKABE_ITO_PALETTE.length];
    const cx = padL + slotW * idx + slotW / 2;
    const yQ1 = yScale(s.q1);
    const yQ3 = yScale(s.q3);
    const yMed = yScale(s.median);
    const yMean = yScale(s.mean);
    const yLow = yScale(s.whiskerLow);
    const yHigh = yScale(s.whiskerHigh);
    const boxTop = Math.min(yQ3, yQ1);
    const boxH = Math.max(2, Math.abs(yQ1 - yQ3));

    parts.push(`<line x1="${cx.toFixed(1)}" y1="${yHigh.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yLow.toFixed(1)}" stroke="${color}" stroke-width="2"/>`);
    parts.push(`<line x1="${(cx - boxW * 0.35).toFixed(1)}" y1="${yHigh.toFixed(1)}" x2="${(cx + boxW * 0.35).toFixed(1)}" y2="${yHigh.toFixed(1)}" stroke="${color}" stroke-width="2"/>`);
    parts.push(`<line x1="${(cx - boxW * 0.35).toFixed(1)}" y1="${yLow.toFixed(1)}" x2="${(cx + boxW * 0.35).toFixed(1)}" y2="${yLow.toFixed(1)}" stroke="${color}" stroke-width="2"/>`);
    parts.push(
      `<rect x="${(cx - boxW / 2).toFixed(1)}" y="${boxTop.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2" rx="3"/>`
    );
    parts.push(
      `<line x1="${(cx - boxW / 2).toFixed(1)}" y1="${yMed.toFixed(1)}" x2="${(cx + boxW / 2).toFixed(1)}" y2="${yMed.toFixed(1)}" stroke="${color}" stroke-width="3"/>`
    );
    parts.push(
      `<polygon points="${cx.toFixed(1)},${(yMean - 4.5).toFixed(1)} ${(cx + 4.5).toFixed(1)},${yMean.toFixed(1)} ${cx.toFixed(1)},${(yMean + 4.5).toFixed(1)} ${(cx - 4.5).toFixed(1)},${yMean.toFixed(1)}" fill="#0f172a"/>`
    );
    for (const outVal of s.outliers) {
      const yOut = yScale(outVal);
      parts.push(`<circle cx="${cx.toFixed(1)}" cy="${yOut.toFixed(1)}" r="3.5" fill="none" stroke="${color}" stroke-width="2"/>`);
    }
    const label = escapeHtml(String(s.name).slice(0, 18));
    parts.push(
      `<text x="${cx.toFixed(1)}" y="${height - padB + 18}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f172a" font-family="system-ui,sans-serif">${label}</text>`
    );
    parts.push(
      `<text x="${cx.toFixed(1)}" y="${height - padB + 34}" text-anchor="middle" font-size="10" fill="#64748b" font-family="ui-monospace,Consolas,monospace">n=${s.n} · med=${s.median}</text>`
    );
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Okabe-Ito Tukey Box Plot Chart">\n  ${parts.join('\n  ')}\n</svg>`;
}

function renderRadarSvg(axes, seriesList, maxScale) {
  const width = 620;
  const height = 400;
  const cx = 240;
  const cy = 212;
  const radius = 132;
  const nAxes = axes.length;

  const parts = [
    `<rect width="${width}" height="${height}" rx="12" fill="#ffffff" stroke="#e2e8f0"/>`,
    `<text x="20" y="28" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">Multi-Axis Radar Chart (Okabe-Ito Palette · Scale 0–${maxScale})</text>`,
  ];

  for (let ring = 1; ring <= 4; ring += 1) {
    const r = (radius * ring) / 4;
    const pts = [];
    for (let i = 0; i < nAxes; i += 1) {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / nAxes;
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
    }
    parts.push(`<polygon points="${pts.join(' ')}" fill="none" stroke="#cbd5e1" stroke-width="1"/>`);
    const ringVal = Number(((maxScale * ring) / 4).toFixed(1));
    parts.push(
      `<text x="${(cx + 4).toFixed(1)}" y="${(cy - r + 11).toFixed(1)}" font-size="9.5" fill="#64748b" font-family="ui-monospace,Consolas,monospace">${ringVal}</text>`
    );
  }

  for (let i = 0; i < nAxes; i += 1) {
    const ang = -Math.PI / 2 + (2 * Math.PI * i) / nAxes;
    const x2 = cx + radius * Math.cos(ang);
    const y2 = cy + radius * Math.sin(ang);
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#cbd5e1" stroke-width="1"/>`);
    const lx = cx + (radius + 20) * Math.cos(ang);
    const ly = cy + (radius + 20) * Math.sin(ang) + 4;
    const anchor = Math.cos(ang) > 0.2 ? 'start' : Math.cos(ang) < -0.2 ? 'end' : 'middle';
    parts.push(
      `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">${escapeHtml(String(axes[i]).slice(0, 18))}</text>`
    );
  }

  seriesList.forEach((s, idx) => {
    const color = OKABE_ITO_PALETTE[idx % OKABE_ITO_PALETTE.length];
    const pts = s.values.map((val, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / nAxes;
      const norm = Math.max(0, Math.min(1, val / maxScale));
      const r = norm * radius;
      return {
        x: cx + r * Math.cos(ang),
        y: cy + r * Math.sin(ang),
      };
    });
    const ptStr = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    parts.push(`<polygon points="${ptStr}" fill="${color}" fill-opacity="0.2" stroke="${color}" stroke-width="2.5"/>`);
    for (const p of pts) {
      parts.push(`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${color}" stroke="#ffffff" stroke-width="1.2"/>`);
    }
    const legY = 82 + idx * 32;
    parts.push(`<rect x="438" y="${legY - 11}" width="14" height="14" rx="3" fill="${color}"/>`);
    parts.push(
      `<text x="458" y="${legY}" font-size="12" font-weight="700" fill="#0f172a" font-family="system-ui,sans-serif">${escapeHtml(String(s.name).slice(0, 18))}</text>`
    );
    parts.push(
      `<text x="458" y="${legY + 13}" font-size="10.5" fill="#64748b" font-family="ui-monospace,Consolas,monospace">avg=${s.average} · peak=${escapeHtml(s.peakAxis)}</text>`
    );
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Okabe-Ito Multi-Axis Radar Chart">\n  ${parts.join('\n  ')}\n</svg>`;
}

/**
 * 44 (Tool #46). Computes Box Plot quartiles/median/IQR/Tukey whiskers OR Multi-Axis Radar scores
 * from CSV/TSV/series text and renders a standalone Okabe-Ito XML-escaped SVG chart.
 */
export function generateQuickBoxOrRadarSvg(csvText, mode = 'auto') {
  const raw = String(csvText ?? '').trim();
  const reqMode = ['auto', 'box', 'radar'].includes(String(mode).toLowerCase()) ? String(mode).toLowerCase() : 'auto';
  if (!raw) {
    return {
      ok: false,
      error: 'Paste CSV/TSV numeric groups for a Box Plot (e.g. Group,Value) or Axis,SeriesA,SeriesB rows for a Radar chart.',
      mode: reqMode,
      series: [],
      axes: [],
      maxScale: 0,
      svg: '',
      markdownReport: '',
    };
  }

  const lines = raw.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter(Boolean);
  const colonSeries = lines.every((l) => /^[^:]+:\s*-?\d/.test(l));

  if (colonSeries) {
    const parsedSeries = [];
    for (const line of lines) {
      const idx = line.indexOf(':');
      const name = line.slice(0, idx).trim();
      const nums = line
        .slice(idx + 1)
        .split(/[,\s]+/)
        .map((x) => parseFloat(x))
        .filter((x) => Number.isFinite(x));
      if (nums.length) parsedSeries.push({ name, values: nums });
    }
    const resolved = reqMode === 'radar' && parsedSeries.length >= 3 && parsedSeries.every((s) => s.values.length === 1) ? 'radar' : 'box';
    if (resolved === 'radar') {
      const axes = parsedSeries.map((s) => s.name);
      const vals = parsedSeries.map((s) => s.values[0]);
      const rawMax = Math.max(...vals, 1);
      const maxScale = rawMax <= 10 ? 10 : rawMax <= 100 ? 100 : Math.ceil(rawMax / 10) * 10;
      const avg = Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
      const peakIdx = vals.indexOf(Math.max(...vals));
      const radarSeries = [{ name: 'Score', values: vals, average: avg, peakAxis: axes[peakIdx] }];
      const svg = renderRadarSvg(axes, radarSeries, maxScale);
      const md = [
        `### Radar Chart Summary (${axes.length} Axes · Scale 0–${maxScale})`,
        '',
        '| Axis | Score |',
        '| --- | ---: |',
        ...axes.map((a, i) => `| ${escapeMdCell(a)} | ${vals[i]} |`),
      ].join('\n');
      return { ok: true, error: '', mode: 'radar', series: radarSeries, axes, maxScale, svg, markdownReport: md };
    }
    const statsList = parsedSeries.slice(0, 10).map((s) => computeBoxStats(s.name, s.values));
    if (!statsList.length) {
      return { ok: false, error: 'No numeric values found.', mode: 'box', series: [], axes: [], maxScale: 0, svg: '', markdownReport: '' };
    }
    const svg = renderBoxPlotSvg(statsList);
    const md = [
      `### Box Plot Quartile & IQR Summary (${statsList.length} Series)`,
      '',
      '| Series | n | Min | Q1 | Median | Q3 | IQR | Max | Mean | SD | Outliers |',
      '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
      ...statsList.map(
        (s) =>
          `| ${escapeMdCell(s.name)} | ${s.n} | ${s.min} | ${s.q1} | ${s.median} | ${s.q3} | ${s.iqr} | ${s.max} | ${s.mean} | ${s.sd} | ${s.outliers.length} |`
      ),
    ].join('\n');
    return { ok: true, error: '', mode: 'box', series: statsList, axes: [], maxScale: 0, svg, markdownReport: md };
  }

  const matrix = parseDelimitedRows(raw);
  if (matrix.length < 2) {
    return {
      ok: false,
      error: 'Provide a header row plus at least 1 data row (or use "Group: 10, 12, 15, 19" format).',
      mode: reqMode,
      series: [],
      axes: [],
      maxScale: 0,
      svg: '',
      markdownReport: '',
    };
  }

  const headers = matrix[0];
  const dataRows = matrix.slice(1);
  const col0Labels = dataRows.map((r) => String(r[0] ?? '').trim());
  const col0AllNumeric = col0Labels.every((v) => v !== '' && Number.isFinite(Number(v)));
  const uniqueCol0 = new Set(col0Labels.filter(Boolean));
  const looksLikeLongBox = headers.length === 2 && !col0AllNumeric && uniqueCol0.size < dataRows.length;
  const looksLikeRadar =
    !col0AllNumeric &&
    headers.length >= 2 &&
    uniqueCol0.size === dataRows.length &&
    dataRows.length >= 3 &&
    dataRows.length <= 14;

  const resolvedMode =
    reqMode === 'auto'
      ? looksLikeLongBox
        ? 'box'
        : looksLikeRadar
          ? 'radar'
          : 'box'
      : reqMode;

  if (resolvedMode === 'radar') {
    const axes = [];
    const seriesBuckets = headers.slice(1).map((h, i) => ({ name: h || `Series ${i + 1}`, values: [] }));
    for (const row of dataRows) {
      const axisName = String(row[0] ?? '').trim();
      if (!axisName) continue;
      const nums = headers.slice(1).map((_, idx) => parseFloat(row[idx + 1]));
      if (nums.some((n) => !Number.isFinite(n))) continue;
      axes.push(axisName);
      nums.forEach((n, idx) => seriesBuckets[idx].values.push(n));
    }
    if (axes.length < 3 || !seriesBuckets.length) {
      return {
        ok: false,
        error: 'Radar mode requires at least 3 labeled axes and 1 numeric series column (e.g. Metric,ModelA,ModelB).',
        mode: 'radar',
        series: [],
        axes: [],
        maxScale: 0,
        svg: '',
        markdownReport: '',
      };
    }
    const allVals = seriesBuckets.flatMap((s) => s.values);
    const rawMax = Math.max(...allVals, 1);
    const maxScale = rawMax <= 10 ? 10 : rawMax <= 100 ? 100 : Math.ceil(rawMax / 10) * 10;
    const radarSeries = seriesBuckets.slice(0, 8).map((s) => {
      const avg = Number((s.values.reduce((a, b) => a + b, 0) / s.values.length).toFixed(2));
      const peakVal = Math.max(...s.values);
      const peakAxis = axes[s.values.indexOf(peakVal)] || axes[0];
      return { name: s.name, values: s.values, average: avg, peakAxis };
    });
    const svg = renderRadarSvg(axes, radarSeries, maxScale);
    const mdLines = [
      `### Radar Chart Summary (${axes.length} Axes · ${radarSeries.length} Series · Scale 0–${maxScale})`,
      '',
      '| Axis | ' + radarSeries.map((s) => escapeMdCell(s.name)).join(' | ') + ' |',
      '| --- | ' + radarSeries.map(() => '---:').join(' | ') + ' |',
      ...axes.map((ax, i) => `| ${escapeMdCell(ax)} | ${radarSeries.map((s) => s.values[i]).join(' | ')} |`),
      '',
      ...radarSeries.map((s) => `- **${s.name}**: Average = **${s.average}** · Peak Axis = **${s.peakAxis}**`),
    ];
    return {
      ok: true,
      error: '',
      mode: 'radar',
      series: radarSeries,
      axes,
      maxScale,
      svg,
      markdownReport: mdLines.join('\n'),
    };
  }

  const grouped = new Map();
  if (headers.length === 2 && !col0AllNumeric) {
    for (const row of dataRows) {
      const g = String(row[0] ?? '').trim() || 'Series';
      const v = parseFloat(row[1]);
      if (!Number.isFinite(v)) continue;
      if (!grouped.has(g)) grouped.set(g, []);
      grouped.get(g).push(v);
    }
  } else {
    const startCol = col0AllNumeric ? 0 : 1;
    for (let c = startCol; c < headers.length; c += 1) {
      const name = String(headers[c] || `Col ${c + 1}`).trim();
      const vals = [];
      for (const row of dataRows) {
        const v = parseFloat(row[c]);
        if (Number.isFinite(v)) vals.push(v);
      }
      if (vals.length) grouped.set(name, vals);
    }
  }

  const statsList = [...grouped.entries()].slice(0, 10).map(([name, vals]) => computeBoxStats(name, vals));
  if (!statsList.length) {
    return {
      ok: false,
      error: 'No valid numeric series found for Box Plot.',
      mode: 'box',
      series: [],
      axes: [],
      maxScale: 0,
      svg: '',
      markdownReport: '',
    };
  }

  const svg = renderBoxPlotSvg(statsList);
  const mdLines = [
    `### Box Plot Quartile & IQR Summary (${statsList.length} Series)`,
    '',
    '| Series | n | Min | Q1 | Median | Q3 | IQR | Max | Mean | SD | Outliers |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...statsList.map(
      (s) =>
        `| ${escapeMdCell(s.name)} | ${s.n} | ${s.min} | ${s.q1} | ${s.median} | ${s.q3} | ${s.iqr} | ${s.max} | ${s.mean} | ${s.sd} | ${s.outliers.length} |`
    ),
  ];

  return {
    ok: true,
    error: '',
    mode: 'box',
    series: statsList,
    axes: [],
    maxScale: 0,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 45. Seeded Mulberry32 Mock SQL INSERT & RFC-4180 CSV Generator (RFC-Safe)
// ============================================================================

const MOCK_FIRST_NAMES = ['Ada', 'Linus', 'Grace', 'Alan', 'Ken', 'Margaret', 'Nana', 'Sora', 'Elena', 'Mateo', 'Priya', 'Noah', 'Hana', 'Liam', 'Chloe', 'Yuki'];
const MOCK_LAST_NAMES = ['Lovelace', 'Torvalds', 'Hopper', 'Turing', 'Thompson', 'Hamilton', 'Chen', 'Sato', 'Vega', 'Patel', 'Kim', 'Silva', 'Okafor', 'Jensen', 'Park', 'Novak'];
const MOCK_CITIES = ['Tokyo', 'Taipei', 'Zurich', 'Seattle', 'Toronto', 'Berlin', 'Singapore', 'London', 'Austin', 'Osaka'];
const MOCK_COMPANIES = ['Northstar Labs', 'Meridian Cloud', 'Helios Data', 'Cobalt Systems', 'Solstice Works', 'Vertex Foundry', 'Kestrel Dev', 'Loom Works'];
const MOCK_RFC_DOMAINS = ['example.com', 'example.org', 'example.net'];
const MOCK_RFC5737_PREFIXES = ['192.0.2', '198.51.100', '203.0.113'];

function mockFormatSqlValue(val, dialect) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'boolean') {
    return dialect === 'postgres' ? (val ? 'TRUE' : 'FALSE') : val ? '1' : '0';
  }
  if (typeof val === 'number') return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
}

function mockSqlColumnType(fieldType, dialect) {
  const base = fieldType.toLowerCase();
  if (base === 'id' || base.startsWith('int')) return dialect === 'postgres' ? 'BIGINT' : 'INTEGER';
  if (base.startsWith('float') || base === 'price' || base === 'amount') return dialect === 'postgres' ? 'DOUBLE PRECISION' : 'REAL';
  if (base === 'bool' || base === 'boolean') return dialect === 'mysql' ? 'TINYINT(1)' : dialect === 'postgres' ? 'BOOLEAN' : 'INTEGER';
  if (base === 'date' || base === 'timestamp') return dialect === 'postgres' ? 'TIMESTAMPTZ' : 'TEXT';
  return dialect === 'mysql' ? 'VARCHAR(255)' : 'TEXT';
}

function generateMockFieldValue(col, rowIdx, rng) {
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const spec = col.typeSpec.trim();
  const lower = spec.toLowerCase();

  if (lower === 'id' || lower === 'seq') return rowIdx + 1;
  if (lower === 'uuid') {
    const hex = () => Math.floor(rng() * 16).toString(16);
    const seg = (len) => Array.from({ length: len }, hex).join('');
    const variant = ['8', '9', 'a', 'b'][Math.floor(rng() * 4)];
    return `${seg(8)}-${seg(4)}-4${seg(3)}-${variant}${seg(3)}-${seg(12)}`;
  }
  if (lower === 'name' || lower === 'fullname') {
    return `${pick(MOCK_FIRST_NAMES)} ${pick(MOCK_LAST_NAMES)}`;
  }
  if (lower === 'email') {
    const f = pick(MOCK_FIRST_NAMES).toLowerCase();
    const l = pick(MOCK_LAST_NAMES).toLowerCase();
    const dom = pick(MOCK_RFC_DOMAINS);
    return `${f}.${l}.${rowIdx + 1}@${dom}`;
  }
  if (lower === 'ipv4' || lower === 'ip') {
    const prefix = pick(MOCK_RFC5737_PREFIXES);
    const host = 1 + Math.floor(rng() * 254);
    return `${prefix}.${host}`;
  }
  if (lower === 'phone') {
    const tail = String(Math.floor(rng() * 100)).padStart(2, '0');
    return `+1-555-01${tail}`;
  }
  if (lower === 'city') return pick(MOCK_CITIES);
  if (lower === 'company' || lower === 'org') return pick(MOCK_COMPANIES);
  if (lower === 'url') {
    const dom = pick(MOCK_RFC_DOMAINS);
    return `https://${dom}/item/${rowIdx + 1}`;
  }
  if (lower === 'sku') {
    const code = String(1000 + Math.floor(rng() * 9000));
    return `SKU-${code}-${rowIdx + 1}`;
  }
  if (lower === 'bool' || lower === 'boolean') return rng() >= 0.5;
  if (lower === 'date' || lower === 'timestamp') {
    const baseMs = Date.UTC(2026, 0, 1, 0, 0, 0);
    const offsetSec = Math.floor(rng() * 360 * 86400);
    const iso = new Date(baseMs + offsetSec * 1000).toISOString();
    return lower === 'date' ? iso.slice(0, 10) : iso.replace('.000Z', 'Z');
  }

  const enumM = spec.match(/^enum\s*\(([^)]+)\)$/i);
  if (enumM) {
    const opts = enumM[1].split(/[|,]/).map((s) => s.trim()).filter(Boolean);
    return opts.length ? pick(opts) : 'default';
  }
  const intM = spec.match(/^int(?:eger)?\s*(?:\(\s*(-?\d+)\s*(?:\.\.|,|-)\s*(-?\d+)\s*\))?$/i);
  if (intM) {
    const lo = intM[1] !== undefined ? parseInt(intM[1], 10) : 1;
    const hi = intM[2] !== undefined ? parseInt(intM[2], 10) : 1000;
    const min = Math.min(lo, hi);
    const max = Math.max(lo, hi);
    return min + Math.floor(rng() * (max - min + 1));
  }
  const floatM = spec.match(/^(?:float|price|amount)\s*(?:\(\s*(-?\d+(?:\.\d+)?)\s*(?:\.\.|,|-)\s*(-?\d+(?:\.\d+)?)\s*\))?$/i);
  if (floatM) {
    const lo = floatM[1] !== undefined ? parseFloat(floatM[1]) : 5;
    const hi = floatM[2] !== undefined ? parseFloat(floatM[2]) : 500;
    const min = Math.min(lo, hi);
    const max = Math.max(lo, hi);
    return Number((min + rng() * (max - min)).toFixed(2));
  }
  return `${col.name}_${rowIdx + 1}`;
}

/**
 * 45 (Tool #47). Deterministic Mulberry32 seeded generator producing dialect-safe SQL INSERT,
 * RFC-4180 CSV, and JSON rows strictly using RFC-2606 example domains & RFC-5737 test IPs.
 */
export function generateSeededMockSqlAndCsv(schemaText, mode = 'auto') {
  const raw = String(schemaText ?? '').trim();
  const reqMode = ['auto', 'sql', 'csv', 'json'].includes(String(mode).toLowerCase()) ? String(mode).toLowerCase() : 'auto';
  if (!raw) {
    return {
      ok: false,
      error: 'Enter table/seed/rows directives and field definitions (e.g. id: id, full_name: name, email: email, ip: ipv4, role: enum(admin|member)).',
      mode: reqMode,
      dialect: 'postgres',
      seed: 42,
      tableName: 'users',
      rowCount: 0,
      columns: [],
      rows: [],
      sql: '',
      csv: '',
      jsonString: '[]',
      markdownReport: '',
      primaryOutput: '',
    };
  }

  let tableName = 'users';
  let rowCount = 10;
  let seed = 42;
  let dialect = 'postgres';
  const columns = [];

  const rawLines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('--'));

  const tokens = rawLines.length === 1 && rawLines[0].includes(',')
    ? rawLines[0].split(',').map((s) => s.trim()).filter(Boolean)
    : rawLines;

  for (const line of tokens) {
    const kv = line.match(/^([A-Za-z_][A-Za-z0-9_-]*)\s*[:=]\s*(.+)$/);
    if (!kv) continue;
    const key = kv[1].trim();
    const val = kv[2].trim();
    const lowerKey = key.toLowerCase();
    if (lowerKey === 'table' || lowerKey === 'tablename') {
      tableName = sanitizeSqlIdentifier(val) || 'users';
    } else if (lowerKey === 'rows' || lowerKey === 'count') {
      const n = parseInt(val, 10);
      if (Number.isFinite(n)) rowCount = Math.max(1, Math.min(200, n));
    } else if (lowerKey === 'seed') {
      const s = parseInt(val, 10);
      if (Number.isFinite(s)) seed = s >>> 0;
    } else if (lowerKey === 'dialect') {
      const d = val.toLowerCase();
      if (d === 'postgresql' || d === 'postgres' || d === 'pg') dialect = 'postgres';
      else if (d === 'mysql') dialect = 'mysql';
      else if (d === 'sqlite') dialect = 'sqlite';
    } else {
      columns.push({ name: sanitizeSqlIdentifier(key) || key, typeSpec: val });
    }
  }

  if (!columns.length) {
    return {
      ok: false,
      error: 'No columns found. Add lines like "id: id", "full_name: name", "email: email", "ip: ipv4".',
      mode: reqMode,
      dialect,
      seed,
      tableName,
      rowCount: 0,
      columns: [],
      rows: [],
      sql: '',
      csv: '',
      jsonString: '[]',
      markdownReport: '',
      primaryOutput: '',
    };
  }

  const rng = mulberry32(seed || 1);
  const rows = [];
  for (let i = 0; i < rowCount; i += 1) {
    const obj = {};
    for (const col of columns) {
      obj[col.name] = generateMockFieldValue(col, i, rng);
    }
    rows.push(obj);
  }

  const qId = (id) => (dialect === 'mysql' ? `\`${id.replace(/`/g, '``')}\`` : `"${id.replace(/"/g, '""')}"`);
  const createLines = [
    `CREATE TABLE ${qId(tableName)} (`,
    columns
      .map((c, i) => {
        const pk = i === 0 && c.typeSpec.toLowerCase() === 'id' ? ' PRIMARY KEY' : '';
        return `  ${qId(c.name)} ${mockSqlColumnType(c.typeSpec, dialect)} NOT NULL${pk}`;
      })
      .join(',\n'),
    ');',
  ];
  const colHeaderSql = columns.map((c) => qId(c.name)).join(', ');
  const valuesSql = rows
    .map((r) => `  (${columns.map((c) => mockFormatSqlValue(r[c.name], dialect)).join(', ')})`)
    .join(',\n');
  const sql = `${createLines.join('\n')}\n\nINSERT INTO ${qId(tableName)} (${colHeaderSql})\nVALUES\n${valuesSql};`;

  const csvHeader = columns.map((c) => escapeCsvCell(c.name)).join(',');
  const csvRows = rows.map((r) => columns.map((c) => escapeCsvCell(r[c.name])).join(','));
  const csv = [csvHeader, ...csvRows].join('\r\n');
  const jsonString = JSON.stringify(rows, null, 2);

  const previewRows = rows.slice(0, 8);
  const mdLines = [
    `### Seeded Synthetic Dataset (\`${tableName}\` · ${rowCount} rows · seed=${seed} · ${dialect})`,
    '- **Privacy Hygiene**: RFC-2606 `@example.(com|org|net)` emails/URLs, RFC-5737 TEST-NET IPv4 (`192.0.2.x` / `198.51.100.x` / `203.0.113.x`), fictional `+1-555-01xx` phones.',
    '',
    '| ' + columns.map((c) => escapeMdCell(c.name)).join(' | ') + ' |',
    '| ' + columns.map(() => '---').join(' | ') + ' |',
    ...previewRows.map((r) => '| ' + columns.map((c) => escapeMdCell(r[c.name])).join(' | ') + ' |'),
  ];

  const resolvedMode = reqMode === 'auto' ? 'sql' : reqMode;
  const primaryOutput = resolvedMode === 'csv' ? csv : resolvedMode === 'json' ? jsonString : sql;

  return {
    ok: true,
    error: '',
    mode: resolvedMode,
    dialect,
    seed,
    tableName,
    rowCount,
    columns,
    rows,
    sql,
    csv,
    jsonString,
    markdownReport: mdLines.join('\n'),
    primaryOutput,
  };
}

// ============================================================================
// 46. Conventional Commits SemVer Calculator & Keep-a-Changelog Builder
// ============================================================================

/**
 * 46 (Tool #48). Parses Conventional Commits (`feat`, `fix`, `!`, `BREAKING CHANGE:`) to compute
 * the next SemVer version bump and Keep-a-Changelog Markdown + GitHub Release Notes.
 */
export function compileConventionalChangelogAndBump(commitsText, currentVersion = '1.0.0', releaseDate = null) {
  const raw = String(commitsText ?? '').trim();
  const verRaw = String(currentVersion || '1.0.0').trim();
  const verClean = verRaw.replace(/^v/i, '');
  const verMatch = verClean.match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/);
  if (!verMatch) {
    return {
      ok: false,
      error: `Invalid SemVer currentVersion "${currentVersion}". Use MAJOR.MINOR.PATCH (e.g. 1.4.2 or 0.9.0).`,
      currentVersion: verRaw,
      nextVersion: '',
      bump: 'none',
      breakingCount: 0,
      featCount: 0,
      fixCount: 0,
      totalCommits: 0,
      conventionalCount: 0,
      unconventionalCount: 0,
      commits: [],
      breakingChanges: [],
      changelogMarkdown: '',
      releaseNotesMarkdown: '',
    };
  }
  if (!raw) {
    return {
      ok: false,
      error: 'Paste Conventional Commit messages (e.g. "feat(api): add batch endpoint", "fix!: drop legacy v1 token").',
      currentVersion: verClean,
      nextVersion: verClean,
      bump: 'none',
      breakingCount: 0,
      featCount: 0,
      fixCount: 0,
      totalCommits: 0,
      conventionalCount: 0,
      unconventionalCount: 0,
      commits: [],
      breakingChanges: [],
      changelogMarkdown: '',
      releaseNotesMarkdown: '',
    };
  }

  const major = parseInt(verMatch[1], 10);
  const minor = parseInt(verMatch[2], 10);
  const patch = parseInt(verMatch[3], 10);
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const commits = [];
  let lastCommit = null;

  const headerRe = /^(?:([0-9a-f]{7,40})\s+)?([a-zA-Z]+)(?:\(([^)]+)\))?(!)?:\s*(.+)$/;
  const breakingFooterRe = /^BREAKING[\s-]CHANGE:\s*(.+)$/i;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const bf = line.match(breakingFooterRe);
    if (bf) {
      if (lastCommit) {
        lastCommit.breaking = true;
        lastCommit.breakingNote = bf[1].trim();
      } else {
        const synth = {
          hash: '',
          type: 'chore',
          scope: '',
          breaking: true,
          breakingNote: bf[1].trim(),
          subject: bf[1].trim(),
          conventional: true,
        };
        commits.push(synth);
        lastCommit = synth;
      }
      continue;
    }
    const hm = line.match(headerRe);
    if (hm) {
      const item = {
        hash: hm[1] || '',
        type: hm[2].toLowerCase(),
        scope: (hm[3] || '').trim(),
        breaking: Boolean(hm[4]),
        breakingNote: hm[4] ? hm[5].trim() : '',
        subject: hm[5].trim(),
        conventional: true,
      };
      commits.push(item);
      lastCommit = item;
    } else if (/^(?:Signed-off-by|Co-authored-by|Refs|Closes):/i.test(line)) {
      continue;
    } else {
      const item = {
        hash: '',
        type: 'other',
        scope: '',
        breaking: false,
        breakingNote: '',
        subject: line,
        conventional: false,
      };
      commits.push(item);
      lastCommit = item;
    }
  }

  const breakingChanges = commits.filter((c) => c.breaking);
  const featCommits = commits.filter((c) => c.type === 'feat');
  const fixCommits = commits.filter((c) => c.type === 'fix');
  const perfCommits = commits.filter((c) => c.type === 'perf');
  const refactorCommits = commits.filter((c) => c.type === 'refactor' || c.type === 'style');
  const docsCommits = commits.filter((c) => c.type === 'docs');
  const maintCommits = commits.filter((c) => ['chore', 'build', 'ci', 'test', 'revert'].includes(c.type));
  const unconventional = commits.filter((c) => !c.conventional);

  let bump = 'none';
  let nextMajor = major;
  let nextMinor = minor;
  let nextPatch = patch;

  if (breakingChanges.length > 0) {
    if (major === 0) {
      bump = 'minor';
      nextMinor = minor + 1;
      nextPatch = 0;
    } else {
      bump = 'major';
      nextMajor = major + 1;
      nextMinor = 0;
      nextPatch = 0;
    }
  } else if (featCommits.length > 0) {
    if (major === 0) {
      bump = 'patch';
      nextPatch = patch + 1;
    } else {
      bump = 'minor';
      nextMinor = minor + 1;
      nextPatch = 0;
    }
  } else if (fixCommits.length > 0 || perfCommits.length > 0 || commits.some((c) => c.type === 'revert')) {
    bump = 'patch';
    nextPatch = patch + 1;
  }

  const nextVersion = `${nextMajor}.${nextMinor}.${nextPatch}`;
  const dateStr = releaseDate || new Date().toISOString().slice(0, 10);
  const fmtEntry = (c) => {
    const scopePrefix = c.scope ? `**${c.scope}**: ` : '';
    const hashSuffix = c.hash ? ` (\`${c.hash.slice(0, 7)}\`)` : '';
    return `- ${scopePrefix}${c.subject}${hashSuffix}`;
  };

  const md = [`## [${nextVersion}] - ${dateStr}`, ''];
  if (breakingChanges.length) {
    md.push('### BREAKING CHANGES');
    for (const c of breakingChanges) {
      const scopePrefix = c.scope ? `**${c.scope}**: ` : '';
      md.push(`- ${scopePrefix}${c.breakingNote || c.subject}`);
    }
    md.push('');
  }
  if (featCommits.length) {
    md.push('### Added', ...featCommits.map(fmtEntry), '');
  }
  if (fixCommits.length) {
    md.push('### Fixed', ...fixCommits.map(fmtEntry), '');
  }
  if (perfCommits.length) {
    md.push('### Performance', ...perfCommits.map(fmtEntry), '');
  }
  if (refactorCommits.length) {
    md.push('### Changed', ...refactorCommits.map(fmtEntry), '');
  }
  if (docsCommits.length) {
    md.push('### Documentation', ...docsCommits.map(fmtEntry), '');
  }
  if (maintCommits.length) {
    md.push('### Maintenance', ...maintCommits.map(fmtEntry), '');
  }

  const changelogMarkdown = md.join('\n').trim();
  const releaseNotesMarkdown = [
    `# Release v${nextVersion}`,
    '',
    `Bumped from \`v${verClean}\` → \`v${nextVersion}\` (**${bump.toUpperCase()}** bump · ${commits.length} commit(s): ${breakingChanges.length} breaking, ${featCommits.length} feat, ${fixCommits.length} fix).`,
    '',
    changelogMarkdown,
  ].join('\n');

  return {
    ok: true,
    error: '',
    currentVersion: verClean,
    nextVersion,
    bump,
    breakingCount: breakingChanges.length,
    featCount: featCommits.length,
    fixCount: fixCommits.length,
    totalCommits: commits.length,
    conventionalCount: commits.length - unconventional.length,
    unconventionalCount: unconventional.length,
    commits,
    breakingChanges,
    changelogMarkdown,
    releaseNotesMarkdown,
  };
}

// ============================================================================
// 47. Static WCAG 2.2 HTML & ARIA Accessibility Snippet Auditor
// ============================================================================

function getHtmlAttr(attrStr, attrName) {
  const re = new RegExp(`(?:^|\\s)${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = String(attrStr || '').match(re);
  if (!m) return null;
  return m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[3];
}

function hasHtmlAttr(attrStr, attrName) {
  const re = new RegExp(`(?:^|\\s)${attrName}(?=\\s|=|$)`, 'i');
  return re.test(String(attrStr || ''));
}

/**
 * 47 (Tool #49). Static WCAG 2.2 HTML & ARIA snippet auditor checking lang, title,
 * heading order, img alt, button/input labels, positive tabindex, duplicate IDs,
 * empty links & viewport zoom locks. Returns a 0-100 score + actionable fixes.
 */
export function auditHtmlSnippetWcag22(htmlText) {
  const raw = String(htmlText ?? '').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Paste an HTML document or component snippet to audit against WCAG 2.2 AA/AAA rules.',
      score: 0,
      grade: 'F',
      passAA: false,
      severityCounts: { critical: 0, serious: 0, moderate: 0, minor: 0 },
      summary: {
        headings: 0,
        images: 0,
        buttons: 0,
        inputs: 0,
        links: 0,
        duplicateIds: 0,
        positiveTabindexCount: 0,
      },
      findings: [],
      markdownReport: '',
    };
  }

  const cleaned = raw
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  const findings = [];
  let penaltyTotal = 0;
  const addFinding = (id, wcag, level, severity, penalty, message, snippet, fix) => {
    findings.push({ id, wcag, level, severity, penalty, message, snippet: String(snippet || '').slice(0, 90), fix });
    penaltyTotal += penalty;
  };

  const htmlTagMatch = cleaned.match(/<html\b([^>]*)>/i);
  if (htmlTagMatch) {
    const langVal = getHtmlAttr(htmlTagMatch[1], 'lang');
    if (!langVal || !langVal.trim()) {
      addFinding(
        'HTML_LANG_MISSING',
        '3.1.1 Language of Page',
        'A',
        'serious',
        12,
        '<html> element is missing a non-empty lang attribute.',
        htmlTagMatch[0],
        'Add a valid BCP-47 language tag, e.g. <html lang="en">.'
      );
    }
  }

  if (htmlTagMatch || /<head\b/i.test(cleaned)) {
    const titleM = cleaned.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    if (!titleM || !stripTags(titleM[1])) {
      addFinding(
        'DOCUMENT_TITLE_MISSING',
        '2.4.2 Page Titled',
        'A',
        'moderate',
        8,
        'Document is missing a descriptive non-empty <title> element.',
        '<head>',
        'Add a concise <title> inside <head> describing the page purpose.'
      );
    }
  }

  for (const vm of cleaned.matchAll(/<meta\b([^>]*name\s*=\s*["']?viewport["']?[^>]*)>/gi)) {
    const content = (getHtmlAttr(vm[1], 'content') || '').toLowerCase();
    if (/user-scalable\s*=\s*(?:no|0)/i.test(content) || /maximum-scale\s*=\s*1(?:\.0+)?\b/i.test(content)) {
      addFinding(
        'VIEWPORT_ZOOM_LOCKED',
        '1.4.4 Resize Text',
        'AA',
        'serious',
        12,
        'Viewport meta disables pinch-to-zoom (user-scalable=no or maximum-scale=1).',
        vm[0],
        'Use <meta name="viewport" content="width=device-width, initial-scale=1.0">.'
      );
    }
  }

  const headingMatches = [...cleaned.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)];
  let prevLevel = 0;
  let h1Count = 0;
  for (const hm of headingMatches) {
    const lvl = parseInt(hm[1], 10);
    const text = stripTags(hm[3]);
    if (lvl === 1) h1Count += 1;
    if (!text) {
      addFinding(
        'EMPTY_HEADING',
        '2.4.6 Headings and Labels',
        'AA',
        'serious',
        10,
        `<h${lvl}> element has no accessible text.`,
        hm[0],
        `Provide visible heading text inside <h${lvl}> or remove the empty tag.`
      );
    }
    if (prevLevel > 0 && lvl > prevLevel + 1) {
      addFinding(
        'HEADING_ORDER_SKIP',
        '1.3.1 Info and Relationships',
        'A',
        'moderate',
        8,
        `Skipped heading level from <h${prevLevel}> directly to <h${lvl}>.`,
        hm[0],
        `Use <h${prevLevel + 1}> instead of <h${lvl}> to preserve sequential outline hierarchy.`
      );
    }
    prevLevel = lvl;
  }
  if (h1Count > 1) {
    addFinding(
      'MULTIPLE_H1',
      '2.4.6 Headings and Labels',
      'AA',
      'minor',
      4,
      `Found ${h1Count} <h1> elements; prefer a single primary <h1> landmark per document.`,
      '<h1>',
      'Keep one top-level <h1> and demote secondary section titles to <h2>.'
    );
  }

  const imgMatches = [...cleaned.matchAll(/<img\b([^>]*)>/gi)];
  for (const im of imgMatches) {
    const attrs = im[1];
    const role = (getHtmlAttr(attrs, 'role') || '').toLowerCase();
    const ariaHidden = (getHtmlAttr(attrs, 'aria-hidden') || '').toLowerCase();
    if (role === 'presentation' || role === 'none' || ariaHidden === 'true') continue;
    if (!hasHtmlAttr(attrs, 'alt')) {
      addFinding(
        'IMG_ALT_MISSING',
        '1.1.1 Non-text Content',
        'A',
        'critical',
        15,
        '<img> element is missing an alt attribute.',
        im[0],
        'Add descriptive alt="..." for informative images, or alt="" for purely decorative images.'
      );
    } else {
      const altVal = (getHtmlAttr(attrs, 'alt') || '').trim();
      if (/^(?:img[_-]?\d+|image|photo|picture)\.(?:png|jpe?g|webp|gif|svg)$/i.test(altVal)) {
        addFinding(
          'IMG_ALT_FILENAME',
          '1.1.1 Non-text Content',
          'A',
          'minor',
          4,
          `<img> alt text looks like a raw filename ("${altVal}").`,
          im[0],
          'Replace the filename with a concise human-readable description of the image.'
        );
      }
    }
  }

  const btnMatches = [...cleaned.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)];
  for (const bm of btnMatches) {
    const attrs = bm[1];
    const inner = bm[2];
    const text = stripTags(inner);
    const ariaLabel = (getHtmlAttr(attrs, 'aria-label') || '').trim();
    const ariaLabelledby = (getHtmlAttr(attrs, 'aria-labelledby') || '').trim();
    const titleAttr = (getHtmlAttr(attrs, 'title') || '').trim();
    const imgAltMatch = inner.match(/<img\b[^>]*alt\s*=\s*["']([^"']+)["']/i);
    if (!text && !ariaLabel && !ariaLabelledby && !titleAttr && !(imgAltMatch && imgAltMatch[1].trim())) {
      addFinding(
        'BUTTON_NAME_MISSING',
        '4.1.2 Name, Role, Value',
        'A',
        'critical',
        15,
        '<button> has no accessible name (empty text and no aria-label / aria-labelledby).',
        bm[0],
        'Add visible button text or aria-label="Action description" (e.g. aria-label="Close dialog").'
      );
    }
  }

  const labelForIds = new Set();
  for (const lm of cleaned.matchAll(/<label\b([^>]*)>/gi)) {
    const f = (getHtmlAttr(lm[1], 'for') || '').trim();
    if (f) labelForIds.add(f);
  }
  const wrappedLabelRanges = [];
  for (const lm of cleaned.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)) {
    wrappedLabelRanges.push([lm.index, lm.index + lm[0].length]);
  }
  const isInsideLabel = (pos) => wrappedLabelRanges.some(([s, e]) => pos >= s && pos < e);

  const inputMatches = [...cleaned.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)];
  let checkedInputs = 0;
  for (const fm of inputMatches) {
    const tag = fm[1].toLowerCase();
    const attrs = fm[2];
    if (tag === 'input') {
      const t = (getHtmlAttr(attrs, 'type') || 'text').toLowerCase();
      if (['hidden', 'submit', 'button', 'reset', 'image'].includes(t)) continue;
    }
    checkedInputs += 1;
    const id = (getHtmlAttr(attrs, 'id') || '').trim();
    const ariaLabel = (getHtmlAttr(attrs, 'aria-label') || '').trim();
    const ariaLabelledby = (getHtmlAttr(attrs, 'aria-labelledby') || '').trim();
    const titleAttr = (getHtmlAttr(attrs, 'title') || '').trim();
    const hasAssociatedLabel = (id && labelForIds.has(id)) || isInsideLabel(fm.index);
    if (!hasAssociatedLabel && !ariaLabel && !ariaLabelledby && !titleAttr) {
      const hasPlaceholder = Boolean((getHtmlAttr(attrs, 'placeholder') || '').trim());
      addFinding(
        'FORM_CONTROL_UNLABELED',
        '3.3.2 Labels or Instructions',
        'A',
        'serious',
        12,
        `<${tag}> lacks a programmatic label${hasPlaceholder ? ' (placeholder alone is not an accessible label)' : ''}.`,
        fm[0],
        `Associate a <label for="${id || 'field-id'}">...</label> or add aria-label="..." on the <${tag}>.`
      );
    }
  }

  let positiveTabindexCount = 0;
  for (const tm of cleaned.matchAll(/<[a-zA-Z][a-zA-Z0-9-]*\b([^>]*\btabindex\s*=\s*["']?(-?\d+)["']?[^>]*)>/gi)) {
    const tabVal = parseInt(tm[2], 10);
    if (tabVal > 0) {
      positiveTabindexCount += 1;
      addFinding(
        'POSITIVE_TABINDEX',
        '2.4.3 Focus Order',
        'A',
        'serious',
        10,
        `Element uses positive tabindex="${tabVal}", which disrupts natural keyboard focus order.`,
        tm[0],
        'Replace positive tabindex with tabindex="0" or reorder elements in DOM order.'
      );
    }
  }

  const idCounts = new Map();
  for (const idm of cleaned.matchAll(/<[a-zA-Z][a-zA-Z0-9-]*\b([^>]*\bid\s*=\s*(?:"[^"]+"|'[^']+'|[^\s>]+)[^>]*)>/gi)) {
    const val = (getHtmlAttr(idm[1], 'id') || '').trim();
    if (!val) continue;
    idCounts.set(val, (idCounts.get(val) || 0) + 1);
  }
  const dupIds = [...idCounts.entries()].filter(([, cnt]) => cnt > 1);
  for (const [idVal, cnt] of dupIds) {
    addFinding(
      'DUPLICATE_ID',
      '4.1.1 Parsing / Unique IDs',
      'A',
      'serious',
      10,
      `Duplicate id="${idVal}" appears ${cnt} times (breaks label/aria-labelledby references).`,
      `id="${idVal}"`,
      `Rename duplicate occurrences so every id="${idVal}" value is unique within the document.`
    );
  }

  const linkMatches = [...cleaned.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  for (const lm of linkMatches) {
    const attrs = lm[1];
    if (!hasHtmlAttr(attrs, 'href')) continue;
    const inner = lm[2];
    const text = stripTags(inner);
    const ariaLabel = (getHtmlAttr(attrs, 'aria-label') || '').trim();
    const ariaLabelledby = (getHtmlAttr(attrs, 'aria-labelledby') || '').trim();
    const imgAlt = inner.match(/<img\b[^>]*alt\s*=\s*["']([^"']+)["']/i);
    if (!text && !ariaLabel && !ariaLabelledby && !(imgAlt && imgAlt[1].trim())) {
      addFinding(
        'EMPTY_LINK',
        '2.4.4 Link Purpose',
        'A',
        'serious',
        10,
        '<a href> link has no discernible accessible text.',
        lm[0],
        'Add descriptive link text or aria-label="..." describing the destination.'
      );
    } else if (/^(?:click here|here|more|read more|link)$/i.test(text) && !ariaLabel) {
      addFinding(
        'AMBIGUOUS_LINK_TEXT',
        '2.4.4 Link Purpose',
        'A',
        'minor',
        4,
        `Link uses generic text "${text}" without descriptive context.`,
        lm[0],
        'Replace generic text with a destination-specific label (e.g. "Read WCAG 2.2 Guide").'
      );
    }
  }

  const score = Math.max(0, Math.min(100, 100 - penaltyTotal));
  const grade = scoreToLetterGrade(score);
  const severityCounts = {
    critical: findings.filter((f) => f.severity === 'critical').length,
    serious: findings.filter((f) => f.severity === 'serious').length,
    moderate: findings.filter((f) => f.severity === 'moderate').length,
    minor: findings.filter((f) => f.severity === 'minor').length,
  };
  const passAA = severityCounts.critical === 0 && severityCounts.serious === 0 && score >= 85;

  const mdLines = [
    `### WCAG 2.2 Static HTML & ARIA Audit — Score **${score}/100 (Grade ${grade})**`,
    `- **Status**: ${passAA ? 'PASS (No Critical/Serious AA blockers)' : 'NEEDS REMEDIATION'}`,
    `- **Findings**: ${findings.length} total (${severityCounts.critical} critical · ${severityCounts.serious} serious · ${severityCounts.moderate} moderate · ${severityCounts.minor} minor)`,
    `- **Scanned Elements**: ${headingMatches.length} headings · ${imgMatches.length} images · ${btnMatches.length} buttons · ${checkedInputs} form controls · ${linkMatches.length} links`,
  ];
  if (findings.length) {
    mdLines.push('', '| Rule | WCAG 2.2 | Severity | Issue | Actionable Fix |', '| --- | --- | :---: | --- | --- |');
    for (const f of findings) {
      mdLines.push(
        `| \`${f.id}\` | ${f.wcag} (${f.level}) | ${f.severity.toUpperCase()} | ${escapeMdCell(f.message)} | ${escapeMdCell(f.fix)} |`
      );
    }
  } else {
    mdLines.push('', 'No WCAG 2.2 static accessibility issues detected across checked rules.');
  }

  return {
    ok: true,
    error: '',
    score,
    grade,
    passAA,
    severityCounts,
    summary: {
      headings: headingMatches.length,
      images: imgMatches.length,
      buttons: btnMatches.length,
      inputs: checkedInputs,
      links: linkMatches.length,
      duplicateIds: dupIds.length,
      positiveTabindexCount,
    },
    findings,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 48. Bionic Speed-Reader Transformer & Flesch-Kincaid Readability Analyzer
// ============================================================================

function countEnglishSyllables(word) {
  const clean = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  let w = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  w = w.replace(/^y/, '');
  const groups = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

function formatReadingTimeSec(sec) {
  const s = Math.max(1, Math.round(sec));
  if (s < 60) return `${s} sec`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem ? `${m} min ${rem} sec` : `${m} min`;
}

function classifyFleschEase(score) {
  if (score >= 90) return 'Very Easy (5th Grade)';
  if (score >= 80) return 'Easy (6th Grade)';
  if (score >= 70) return 'Fairly Easy (7th Grade)';
  if (score >= 60) return 'Standard (8th–9th Grade)';
  if (score >= 50) return 'Fairly Difficult (10th–12th Grade)';
  if (score >= 30) return 'Difficult (College)';
  return 'Very Difficult (Graduate)';
}

function bionicTransformParagraph(para, fixationRatio) {
  const mdTokens = [];
  const htmlTokens = [];
  const tokenRe = /([A-Za-z]+(?:['’][A-Za-z]+)?|[\u4e00-\u9fff\u3040-\u30ff]+|[^\sA-Za-z\u4e00-\u9fff\u3040-\u30ff]+|\s+)/g;
  for (const m of para.matchAll(tokenRe)) {
    const tok = m[0];
    if (/^[A-Za-z]/.test(tok)) {
      const len = tok.length;
      const boldLen = len <= 1 ? 1 : len <= 3 ? 1 : Math.min(len - 1, Math.max(1, Math.ceil(len * fixationRatio)));
      const head = tok.slice(0, boldLen);
      const tail = tok.slice(boldLen);
      mdTokens.push(`**${head}**${tail}`);
      htmlTokens.push(`<b class="bio">${escapeHtml(head)}</b>${escapeHtml(tail)}`);
    } else if (/^[\u4e00-\u9fff\u3040-\u30ff]+$/.test(tok)) {
      const boldLen = Math.max(1, Math.min(2, Math.ceil(tok.length * fixationRatio)));
      const head = tok.slice(0, boldLen);
      const tail = tok.slice(boldLen);
      mdTokens.push(`**${head}**${tail}`);
      htmlTokens.push(`<b class="bio">${escapeHtml(head)}</b>${escapeHtml(tail)}`);
    } else {
      mdTokens.push(tok);
      htmlTokens.push(escapeHtml(tok));
    }
  }
  return {
    md: mdTokens.join(''),
    html: `<p>${htmlTokens.join('')}</p>`,
  };
}

/**
 * 48 (Tool #50). Computes Flesch Reading Ease, Flesch-Kincaid Grade Level, lexical density,
 * reading time & RSVP sprint time AND generates Bionic-bolded Markdown & XSS-safe HTML.
 */
export function transformBionicAndReadability(articleText, mode = 'both', fixationRatio = 0.45) {
  const raw = String(articleText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const reqMode = ['both', 'bionic', 'readability', 'markdown', 'html'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'both';
  const ratio = Math.max(0.25, Math.min(0.65, Number(fixationRatio) || 0.45));

  if (!raw) {
    return {
      ok: false,
      error: 'Paste an article, study passage, or notes to calculate Flesch readability scores and Bionic-bolded text.',
      mode: reqMode,
      stats: null,
      bionicMarkdown: '',
      bionicHtml: '',
      markdownReport: '',
      primaryOutput: '',
    };
  }

  const plain = stripTags(raw)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const paragraphs = raw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const latinWords = plain.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [];
  const cjkChars = (plain.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const wordCount = latinWords.length + Math.round(cjkChars / 2);
  const sentenceParts = plain
    .split(/[.!?。！？]+(?:\s+|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentenceCount = Math.max(1, sentenceParts.length);

  let syllableCount = 0;
  let complexWords = 0;
  const uniqueSet = new Set();
  for (const w of latinWords) {
    const syl = countEnglishSyllables(w);
    syllableCount += syl;
    if (syl >= 3) complexWords += 1;
    uniqueSet.add(w.toLowerCase());
  }
  const effectiveWords = Math.max(1, latinWords.length);
  const effectiveSyllables = Math.max(1, syllableCount || effectiveWords);
  const avgWordsPerSentence = Number((effectiveWords / sentenceCount).toFixed(2));
  const avgSyllablesPerWord = Number((effectiveSyllables / effectiveWords).toFixed(2));
  const fleschReadingEase = Number(
    (206.835 - 1.015 * (effectiveWords / sentenceCount) - 84.6 * (effectiveSyllables / effectiveWords)).toFixed(1)
  );
  const fleschKincaidGrade = Number(
    Math.max(0, 0.39 * (effectiveWords / sentenceCount) + 11.8 * (effectiveSyllables / effectiveWords) - 15.59).toFixed(1)
  );
  const fleschLabel = classifyFleschEase(fleschReadingEase);
  const lexicalDensityPct = latinWords.length ? Number(((uniqueSet.size / latinWords.length) * 100).toFixed(1)) : 0;

  const readingTimeSec = Math.max(1, Math.round((latinWords.length / 238) * 60 + (cjkChars / 500) * 60));
  const rsvp450Sec = Math.max(1, Math.round((latinWords.length / 450) * 60 + (cjkChars / 750) * 60));
  const readingTimeLabel = formatReadingTimeSec(readingTimeSec);
  const rsvp450TimeLabel = formatReadingTimeSec(rsvp450Sec);

  const transformedParas = paragraphs.map((p) => bionicTransformParagraph(p, ratio));
  const bionicMarkdown = transformedParas.map((p) => p.md).join('\n\n');
  const bionicHtml = `<article class="bionic-reader">\n${transformedParas.map((p) => `  ${p.html}`).join('\n')}\n</article>`;

  const stats = {
    words: wordCount,
    latinWords: latinWords.length,
    cjkChars,
    sentences: sentenceCount,
    paragraphs: paragraphs.length,
    syllables: syllableCount,
    complexWords,
    avgWordsPerSentence,
    avgSyllablesPerWord,
    lexicalDensityPct,
    fleschReadingEase,
    fleschLabel,
    fleschKincaidGrade,
    readingTimeSec,
    readingTimeLabel,
    rsvp450TimeLabel,
  };

  const mdLines = [
    '### Readability & Bionic Speed-Reading Report',
    `- **Flesch Reading Ease**: **${fleschReadingEase}** (${fleschLabel})`,
    `- **Flesch-Kincaid Grade Level**: **Grade ${fleschKincaidGrade}**`,
    `- **Estimated Reading Time**: **${readingTimeLabel}** at 238 WPM (**${rsvp450TimeLabel}** in 450 WPM RSVP mode)`,
    `- **Text Metrics**: ${wordCount} words · ${sentenceCount} sentences (${avgWordsPerSentence} words/sentence) · ${syllableCount} syllables (${avgSyllablesPerWord}/word) · ${lexicalDensityPct}% lexical diversity`,
    '',
    '#### Bionic-Bolded Markdown Preview',
    bionicMarkdown,
  ];

  const primaryOutput =
    reqMode === 'html'
      ? bionicHtml
      : reqMode === 'bionic' || reqMode === 'markdown'
        ? bionicMarkdown
        : mdLines.join('\n');

  return {
    ok: true,
    error: '',
    mode: reqMode,
    stats,
    bionicMarkdown,
    bionicHtml,
    markdownReport: mdLines.join('\n'),
    primaryOutput,
  };
}

// ============================================================================
// 49 (Tool #51). Dockerfile & Docker Compose Static Security Linter
// ============================================================================

function parseDockerfileInstructions(rawText) {
  const rawLines = String(rawText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const instructions = [];
  let buf = '';
  let startLine = 0;

  for (let i = 0; i < rawLines.length; i += 1) {
    const trimmed = rawLines[i].trim();
    if (!buf && (!trimmed || trimmed.startsWith('#'))) continue;
    if (!buf) startLine = i + 1;
    if (trimmed.endsWith('\\')) {
      buf += trimmed.slice(0, -1).trimEnd() + ' ';
      continue;
    }
    buf += trimmed;
    const m = buf.match(/^([A-Za-z]+)\s+([\s\S]*)$/);
    if (m) {
      instructions.push({
        line: startLine,
        cmd: m[1].toUpperCase(),
        args: m[2].trim(),
        raw: buf,
      });
    }
    buf = '';
  }
  if (buf.trim()) {
    const m = buf.trim().match(/^([A-Za-z]+)\s+([\s\S]*)$/);
    if (m) {
      instructions.push({ line: startLine, cmd: m[1].toUpperCase(), args: m[2].trim(), raw: buf.trim() });
    }
  }
  return instructions;
}

function buildHardenedDockerfileTemplate(detectedStack) {
  if (detectedStack === 'python') {
    return [
      '# syntax=docker/dockerfile:1.7',
      'FROM python:3.12.7-slim AS builder',
      'WORKDIR /build',
      'RUN python -m venv /opt/venv',
      'ENV PATH="/opt/venv/bin:$PATH" PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1',
      'COPY requirements.txt ./',
      'RUN pip install --no-cache-dir -r requirements.txt',
      'COPY src/ ./src/',
      '',
      'FROM python:3.12.7-slim AS runtime',
      'RUN groupadd -r app && useradd -r -g app -u 10001 app',
      'WORKDIR /app',
      'ENV PATH="/opt/venv/bin:$PATH" PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1',
      'COPY --from=builder --chown=app:app /opt/venv /opt/venv',
      'COPY --from=builder --chown=app:app /build/src ./src',
      'USER app',
      'EXPOSE 8080',
      'HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD python -c "import urllib.request; urllib.request.urlopen(\'http://127.0.0.1:8080/healthz\')" || exit 1',
      'ENTRYPOINT ["python", "-m", "src.server"]',
    ].join('\n');
  }
  if (detectedStack === 'go') {
    return [
      '# syntax=docker/dockerfile:1.7',
      'FROM golang:1.23.4-alpine AS builder',
      'WORKDIR /src',
      'COPY go.mod go.sum ./',
      'RUN go mod download',
      'COPY . .',
      'RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/server ./cmd/server',
      '',
      'FROM alpine:3.21.0 AS runtime',
      'RUN apk add --no-cache ca-certificates wget && addgroup -S app && adduser -S -G app -u 10001 app',
      'WORKDIR /app',
      'COPY --from=builder --chown=app:app /out/server ./server',
      'USER app',
      'EXPOSE 8080',
      'HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1',
      'ENTRYPOINT ["./server"]',
    ].join('\n');
  }
  return [
    '# syntax=docker/dockerfile:1.7',
    'FROM node:22.12.0-alpine AS deps',
    'WORKDIR /app',
    'COPY package.json package-lock.json ./',
    'RUN npm ci --omit=dev',
    '',
    'FROM node:22.12.0-alpine AS builder',
    'WORKDIR /app',
    'COPY package.json package-lock.json ./',
    'RUN npm ci',
    'COPY . .',
    'RUN npm run build',
    '',
    'FROM node:22.12.0-alpine AS runtime',
    'RUN addgroup -S app && adduser -S -G app -u 10001 app',
    'WORKDIR /app',
    'ENV NODE_ENV=production',
    'COPY --from=deps --chown=app:app /app/node_modules ./node_modules',
    'COPY --from=builder --chown=app:app /app/dist ./dist',
    'COPY --from=builder --chown=app:app /app/package.json ./package.json',
    'USER app',
    'EXPOSE 8080',
    'HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD node -e "fetch(\'http://127.0.0.1:8080/healthz\').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"',
    'CMD ["node", "dist/server.js"]',
  ].join('\n');
}

function buildHardenedComposeTemplate(primaryServiceName = 'app') {
  const safeName = String(primaryServiceName || 'app').replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'app';
  return [
    'services:',
    `  ${safeName}:`,
    '    image: ghcr.io/example/service:1.4.2',
    '    user: "10001:10001"',
    '    read_only: true',
    '    tmpfs:',
    '      - /tmp:noexec,nosuid,size=64m',
    '    cap_drop:',
    '      - ALL',
    '    security_opt:',
    '      - no-new-privileges:true',
    '    ports:',
    '      - "127.0.0.1:8080:8080"',
    '    healthcheck:',
    '      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:8080/healthz"]',
    '      interval: 30s',
    '      timeout: 3s',
    '      retries: 3',
    '    deploy:',
    '      resources:',
    '        limits:',
    '          cpus: "0.50"',
    '          memory: 256M',
    '    restart: unless-stopped',
  ].join('\n');
}

function parseComposeServicesSimple(rawText) {
  const lines = String(rawText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const services = [];
  let inServices = false;
  let servicesIndent = -1;
  let svcIndent = -1;
  let current = null;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const indent = line.search(/\S/);

    if (/^services\s*:/.test(trimmed) && indent === 0) {
      inServices = true;
      servicesIndent = indent;
      continue;
    }
    if (inServices && indent <= servicesIndent && /^[A-Za-z0-9_-]+\s*:/.test(trimmed)) {
      inServices = false;
      current = null;
      continue;
    }
    if (!inServices) continue;

    if (svcIndent === -1 || indent === svcIndent) {
      const sm = trimmed.match(/^([A-Za-z0-9_.-]+)\s*:\s*$/);
      if (sm && indent > servicesIndent) {
        svcIndent = indent;
        current = { name: sm[1], line: i + 1, lines: [] };
        services.push(current);
        continue;
      }
    }
    if (current && indent > svcIndent) {
      current.lines.push({ line: i + 1, indent, text: trimmed });
    }
  }
  return services;
}

/**
 * 49 (Tool #51). Statically audits Dockerfiles and Docker Compose YAML for :latest tags,
 * missing non-root USER, broken layer cache order, privileged: true, missing HEALTHCHECK
 * and missing resource limits. Returns 0-100 score + hardened multi-stage/Compose template.
 */
export function lintDockerfileAndCompose(text, mode = 'auto') {
  const raw = String(text ?? '').trim();
  const reqMode = ['auto', 'dockerfile', 'compose'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste a Dockerfile or docker-compose.yml file to run the static container security audit.',
      mode: reqMode === 'auto' ? 'dockerfile' : reqMode,
      score: 0,
      grade: 'F',
      findings: [],
      stagesOrServices: [],
      hardenedTemplate: '',
      markdownReport: '',
    };
  }

  const looksLikeCompose =
    /(?:^|\n)\s*services\s*:/i.test(raw) ||
    (/(?:^|\n)\s*(?:image|privileged|cap_drop|security_opt|healthcheck|deploy)\s*:/i.test(raw) &&
      !/(?:^|\n)\s*FROM\s+\S+/i.test(raw));
  const resolvedMode = reqMode === 'auto' ? (looksLikeCompose ? 'compose' : 'dockerfile') : reqMode;

  const findings = [];
  let penalty = 0;
  const addFinding = (code, severity, points, line, message, fix) => {
    findings.push({ code, severity, penalty: points, line, message, fix });
    penalty += points;
  };

  if (resolvedMode === 'dockerfile') {
    const insts = parseDockerfileInstructions(raw);
    if (!insts.length || !insts.some((x) => x.cmd === 'FROM')) {
      return {
        ok: false,
        error: 'No valid Dockerfile instructions (starting with FROM) were detected. Switch mode to Compose if auditing YAML.',
        mode: 'dockerfile',
        score: 0,
        grade: 'F',
        findings: [],
        stagesOrServices: [],
        hardenedTemplate: '',
        markdownReport: '',
      };
    }

    const stages = [];
    const stageAliases = new Set();
    let curStage = null;

    for (const inst of insts) {
      if (inst.cmd === 'FROM') {
        const cleanArgs = inst.args.replace(/--platform=\S+\s+/gi, '').trim();
        const fm = cleanArgs.match(/^(\S+)(?:\s+AS\s+([A-Za-z0-9._-]+))?/i);
        const baseImage = fm ? fm[1] : cleanArgs.split(/\s+/)[0];
        const alias = fm && fm[2] ? fm[2] : `stage-${stages.length + 1}`;
        curStage = {
          index: stages.length,
          alias,
          baseImage,
          line: inst.line,
          instructions: [inst],
        };
        stages.push(curStage);
        if (fm && fm[2]) stageAliases.add(fm[2].toLowerCase());
      } else if (curStage) {
        curStage.instructions.push(inst);
      }
    }

    let detectedStack = 'node';
    for (const st of stages) {
      const imgLow = st.baseImage.toLowerCase();
      if (imgLow.includes('python')) detectedStack = 'python';
      else if (imgLow.includes('golang') || imgLow.startsWith('go:')) detectedStack = 'go';
      else if (imgLow.includes('node')) detectedStack = 'node';

      // 1. :latest or unpinned tag check
      const isScratch = imgLow === 'scratch';
      const isPrevStage = stageAliases.has(imgLow);
      if (!isScratch && !isPrevStage) {
        const hasDigest = /@sha256:[a-f0-9]{12,}/i.test(st.baseImage);
        const tagIdx = st.baseImage.lastIndexOf(':');
        const slashIdx = st.baseImage.lastIndexOf('/');
        const hasTag = tagIdx > slashIdx;
        const tag = hasTag ? st.baseImage.slice(tagIdx + 1).toLowerCase() : '';
        if (!hasDigest && (!hasTag || tag === 'latest')) {
          addFinding(
            'UNPINNED_BASE_IMAGE',
            'HIGH',
            15,
            st.line,
            `Base image "${st.baseImage}" uses :latest or omits an explicit version tag/digest.`,
            'Pin an immutable release tag or @sha256 digest (e.g. node:22.12.0-alpine).'
          );
        }
      }

      // 2. Broken layer cache order: broad COPY . . before dependency install
      let broadCopyLine = null;
      let installAfterCopyLine = null;
      let seenManifestCopy = false;
      for (const inst of st.instructions) {
        if (inst.cmd === 'COPY' || inst.cmd === 'ADD') {
          const isFromStage = /--from=/i.test(inst.args);
          if (!isFromStage) {
            const cleaned = inst.args.replace(/--[a-z]+=\S+\s+/gi, '').trim();
            if (/(?:package\.json|requirements\.txt|pyproject\.toml|go\.mod|Cargo\.toml|Gemfile|pom\.xml)/i.test(cleaned)) {
              seenManifestCopy = true;
            }
            if (/^\.(?:\/)?\s+\S+/.test(cleaned) || /^\*\s+/.test(cleaned)) {
              if (broadCopyLine === null) broadCopyLine = inst.line;
            }
          }
        }
        if (inst.cmd === 'RUN') {
          const isPkgInstall = /\b(?:npm\s+(?:ci|install)|yarn\s+install|pnpm\s+install|pip3?\s+install|poetry\s+install|go\s+mod\s+download|cargo\s+(?:fetch|build)|bundle\s+install)\b/i.test(
            inst.args
          );
          if (isPkgInstall && broadCopyLine !== null && !seenManifestCopy && installAfterCopyLine === null) {
            installAfterCopyLine = inst.line;
          }
          if (/\b(?:curl|wget)\b[^|]*\|\s*(?:ba)?sh\b/i.test(inst.args)) {
            addFinding(
              'REMOTE_PIPE_SHELL',
              'CRITICAL',
              20,
              inst.line,
              'Piping curl/wget output directly into sh/bash executes unverified remote code.',
              'Download release artifacts with explicit SHA-256 checksum verification instead of curl | sh.'
            );
          }
          if (/\bapt-get\s+install\b/i.test(inst.args) && (!/--no-install-recommends/i.test(inst.args) || !/\/var\/lib\/apt\/lists/i.test(inst.args))) {
            addFinding(
              'APT_CACHE_BLOAT',
              'MEDIUM',
              8,
              inst.line,
              'apt-get install lacks --no-install-recommends or fails to remove /var/lib/apt/lists/* in the same RUN layer.',
              'Combine with --no-install-recommends && rm -rf /var/lib/apt/lists/* in one RUN instruction.'
            );
          }
          if (/\bapk\s+add\b/i.test(inst.args) && !/--no-cache/i.test(inst.args)) {
            addFinding(
              'APK_CACHE_BLOAT',
              'LOW',
              5,
              inst.line,
              'apk add is missing --no-cache, leaving package index cache inside the image layer.',
              'Use "apk add --no-cache ..." to keep Alpine layers lean.'
            );
          }
          if (/\bchmod\s+(?:-R\s+)?0?777\b/i.test(inst.args) || /\bsudo\s+/i.test(inst.args)) {
            addFinding(
              'OVERPERMISSIVE_RUN',
              'MEDIUM',
              8,
              inst.line,
              'RUN uses overly permissive chmod 777 or sudo inside container build.',
              'Grant least-privilege permissions (e.g. 755/644) and chown files explicitly to the runtime USER.'
            );
          }
        }
        if (inst.cmd === 'ADD' && !/\.(?:tar|tgz|tar\.gz|tar\.bz2|tar\.xz)\b/i.test(inst.args)) {
          addFinding(
            'PREFER_COPY_OVER_ADD',
            'LOW',
            6,
            inst.line,
            'ADD used where COPY is safer and more explicit.',
            'Replace ADD with COPY unless auto-extracting a local tar archive.'
          );
        }
        if (inst.cmd === 'ENV' || inst.cmd === 'ARG') {
          if (/\b(?:password|passwd|secret|private_key|api_key|access_token)\s*(?:=|\s+)\s*\S+/i.test(inst.args)) {
            addFinding(
              'HARDCODED_SECRET_ENV',
              'HIGH',
              15,
              inst.line,
              `${inst.cmd} appears to bake a sensitive credential/secret directly into image layers.`,
              'Pass secrets at runtime via orchestrator secrets or BuildKit --mount=type=secret.'
            );
          }
        }
      }
      if (broadCopyLine !== null && installAfterCopyLine !== null) {
        addFinding(
          'BROKEN_LAYER_CACHE_ORDER',
          'MEDIUM',
          12,
          broadCopyLine,
          `Broad "COPY . ." (line ${broadCopyLine}) precedes dependency installation (line ${installAfterCopyLine}), busting Docker layer cache on every code edit.`,
          'COPY lockfiles/manifests first, run dependency install, and COPY application source afterwards.'
        );
      }
    }

    // Final stage runtime checks
    const finalStage = stages[stages.length - 1];
    const finalBaseLow = finalStage.baseImage.toLowerCase();
    const userInsts = finalStage.instructions.filter((i) => i.cmd === 'USER');
    const lastUser = userInsts.length ? userInsts[userInsts.length - 1] : null;
    if (!lastUser || /^(?:root|0)(?::(?:root|0))?$/i.test(lastUser.args.trim())) {
      addFinding(
        'MISSING_NON_ROOT_USER',
        'HIGH',
        18,
        lastUser ? lastUser.line : finalStage.line,
        'Final runtime stage executes as root (no non-root USER instruction).',
        'Create a dedicated unprivileged user (e.g. UID 10001) and add "USER app" before CMD/ENTRYPOINT.'
      );
    }

    const hasHealthcheck = finalStage.instructions.some((i) => i.cmd === 'HEALTHCHECK');
    if (!hasHealthcheck && finalBaseLow !== 'scratch') {
      addFinding(
        'MISSING_HEALTHCHECK',
        'MEDIUM',
        10,
        finalStage.line,
        'Final stage defines no HEALTHCHECK instruction for container liveness probes.',
        'Add HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD ... targeting your local health endpoint.'
      );
    }

    if (stages.length === 1 && /(?:node|golang|rust|maven|gradle|python):/i.test(finalBaseLow) && !/alpine|slim|distroless/i.test(finalBaseLow)) {
      addFinding(
        'SINGLE_STAGE_HEAVY_IMAGE',
        'LOW',
        5,
        finalStage.line,
        `Single-stage build uses heavy base image "${finalStage.baseImage}".`,
        'Switch to a multi-stage build copying only runtime artifacts into a slim/alpine final stage.'
      );
    }

    const score = Math.max(0, Math.min(100, 100 - penalty));
    const grade = scoreToLetterGrade(score);
    const hardenedTemplate = buildHardenedDockerfileTemplate(detectedStack);
    const mdLines = [
      `### Dockerfile Security & Layer Cache Audit — **${score}/100 (Grade ${grade})**`,
      `- **Stages Detected**: ${stages.length} (${stages.map((s) => `${s.alias}: \`${s.baseImage}\``).join(', ')})`,
      `- **Findings**: ${findings.length} (${findings.filter((f) => f.severity === 'CRITICAL').length} critical · ${findings.filter((f) => f.severity === 'HIGH').length} high · ${findings.filter((f) => f.severity === 'MEDIUM').length} medium · ${findings.filter((f) => f.severity === 'LOW').length} low)`,
    ];
    if (findings.length) {
      mdLines.push('', '| Line | Rule | Severity | Issue | Remediation |', '| :---: | --- | :---: | --- | --- |');
      for (const f of findings) {
        mdLines.push(`| L${f.line} | \`${f.code}\` | ${f.severity} | ${escapeMdCell(f.message)} | ${escapeMdCell(f.fix)} |`);
      }
    } else {
      mdLines.push('', 'All Dockerfile security, non-root, cache-order, and healthcheck checks passed.');
    }

    return {
      ok: true,
      error: '',
      mode: 'dockerfile',
      score,
      grade,
      summary: {
        stageCount: stages.length,
        findingCount: findings.length,
        criticalCount: findings.filter((f) => f.severity === 'CRITICAL').length,
        highCount: findings.filter((f) => f.severity === 'HIGH').length,
      },
      stagesOrServices: stages.map((s) => ({ name: s.alias, baseImage: s.baseImage, line: s.line })),
      findings,
      hardenedTemplate,
      markdownReport: mdLines.join('\n'),
    };
  }

  // Docker Compose YAML audit mode
  const services = parseComposeServicesSimple(raw);
  if (!services.length) {
    return {
      ok: false,
      error: 'No top-level "services:" entries found in Docker Compose YAML. Switch mode to Dockerfile if auditing a Dockerfile.',
      mode: 'compose',
      score: 0,
      grade: 'F',
      findings: [],
      stagesOrServices: [],
      hardenedTemplate: '',
      markdownReport: '',
    };
  }

  for (const svc of services) {
    const joined = svc.lines.map((l) => l.text).join('\n');

    const privLine = svc.lines.find((l) => /^privileged\s*:\s*true\b/i.test(l.text));
    if (privLine) {
      addFinding(
        'PRIVILEGED_CONTAINER',
        'CRITICAL',
        25,
        privLine.line,
        `Service "${svc.name}" sets privileged: true, granting full host kernel capabilities.`,
        'Remove privileged: true and drop capabilities with cap_drop: [ALL].'
      );
    }

    const sockLine = svc.lines.find((l) => /\/var\/run\/docker\.sock/i.test(l.text));
    if (sockLine) {
      addFinding(
        'DOCKER_SOCKET_MOUNT',
        'CRITICAL',
        22,
        sockLine.line,
        `Service "${svc.name}" mounts /var/run/docker.sock (equivalent to host root access).`,
        'Avoid mounting the Docker daemon socket; use a read-only socket proxy if container introspection is required.'
      );
    }

    const hostNet = svc.lines.find((l) => /^(?:network_mode|pid)\s*:\s*["']?host["']?/i.test(l.text));
    if (hostNet) {
      addFinding(
        'HOST_NAMESPACE_SHARED',
        'HIGH',
        15,
        hostNet.line,
        `Service "${svc.name}" shares host network/PID namespace (${hostNet.text}).`,
        'Use an isolated user-defined bridge network and bind only needed ports explicitly.'
      );
    }

    const imgLine = svc.lines.find((l) => /^image\s*:\s*\S+/i.test(l.text));
    if (imgLine) {
      const img = imgLine.text.replace(/^image\s*:\s*/i, '').replace(/^["']|["']$/g, '').trim();
      const hasDigest = /@sha256:[a-f0-9]{12,}/i.test(img);
      const tagIdx = img.lastIndexOf(':');
      const slashIdx = img.lastIndexOf('/');
      const hasTag = tagIdx > slashIdx;
      const tag = hasTag ? img.slice(tagIdx + 1).toLowerCase() : '';
      if (!hasDigest && (!hasTag || tag === 'latest')) {
        addFinding(
          'COMPOSE_UNPINNED_IMAGE',
          'HIGH',
          12,
          imgLine.line,
          `Service "${svc.name}" uses unpinned image "${img}".`,
          'Pin a fixed semantic tag or @sha256 digest to guarantee reproducible deployments.'
        );
      }
    }

    const userLine = svc.lines.find((l) => /^user\s*:\s*\S+/i.test(l.text));
    if (!userLine || /^user\s*:\s*["']?(?:root|0(?::0)?)["']?$/i.test(userLine.text)) {
      addFinding(
        'COMPOSE_MISSING_NON_ROOT_USER',
        'MEDIUM',
        10,
        userLine ? userLine.line : svc.line,
        `Service "${svc.name}" does not enforce a non-root user (UID/GID).`,
        'Set user: "10001:10001" (or image non-root UID) in the service definition.'
      );
    }

    if (!/(?:^|\n)healthcheck\s*:/i.test(joined)) {
      addFinding(
        'COMPOSE_MISSING_HEALTHCHECK',
        'MEDIUM',
        10,
        svc.line,
        `Service "${svc.name}" is missing a healthcheck block.`,
        'Add healthcheck: { test, interval, timeout, retries } so dependent services wait until ready.'
      );
    }

    const hasLimits =
      /(?:^|\n)limits\s*:/i.test(joined) ||
      /(?:^|\n)(?:mem_limit|cpus)\s*:/i.test(joined);
    if (!hasLimits) {
      addFinding(
        'COMPOSE_MISSING_RESOURCE_LIMITS',
        'MEDIUM',
        10,
        svc.line,
        `Service "${svc.name}" has no CPU/memory resource limits configured.`,
        'Define deploy.resources.limits (cpus and memory) to prevent noisy-neighbor OOM crashes.'
      );
    }

    if (!/no-new-privileges\s*:\s*true/i.test(joined)) {
      addFinding(
        'MISSING_NO_NEW_PRIVILEGES',
        'LOW',
        6,
        svc.line,
        `Service "${svc.name}" omits security_opt: [no-new-privileges:true].`,
        'Add security_opt: ["no-new-privileges:true"] to block setuid privilege escalation.'
      );
    }

    if (!/(?:^|\n)cap_drop\s*:/i.test(joined) || !/\bALL\b/i.test(joined)) {
      addFinding(
        'MISSING_CAP_DROP_ALL',
        'LOW',
        6,
        svc.line,
        `Service "${svc.name}" does not drop all Linux capabilities (cap_drop: [ALL]).`,
        'Add cap_drop: [ALL] and only cap_add specific required capabilities.'
      );
    }

    if (!/(?:^|\n)read_only\s*:\s*true\b/i.test(joined)) {
      addFinding(
        'MISSING_READ_ONLY_ROOTFS',
        'LOW',
        5,
        svc.line,
        `Service "${svc.name}" runs with a writable root filesystem.`,
        'Set read_only: true and mount /tmp via tmpfs for ephemeral writes.'
      );
    }
  }

  const score = Math.max(0, Math.min(100, 100 - penalty));
  const grade = scoreToLetterGrade(score);
  const hardenedTemplate = buildHardenedComposeTemplate(services[0].name);

  const mdLines = [
    `### Docker Compose Security Audit — **${score}/100 (Grade ${grade})**`,
    `- **Services Audited**: ${services.length} (${services.map((s) => `\`${s.name}\``).join(', ')})`,
    `- **Findings**: ${findings.length} (${findings.filter((f) => f.severity === 'CRITICAL').length} critical · ${findings.filter((f) => f.severity === 'HIGH').length} high · ${findings.filter((f) => f.severity === 'MEDIUM').length} medium · ${findings.filter((f) => f.severity === 'LOW').length} low)`,
  ];
  if (findings.length) {
    mdLines.push('', '| Line | Rule | Severity | Issue | Remediation |', '| :---: | --- | :---: | --- | --- |');
    for (const f of findings) {
      mdLines.push(`| L${f.line} | \`${f.code}\` | ${f.severity} | ${escapeMdCell(f.message)} | ${escapeMdCell(f.fix)} |`);
    }
  } else {
    mdLines.push('', 'All Docker Compose security, resource limit, non-root, and healthcheck rules passed.');
  }

  return {
    ok: true,
    error: '',
    mode: 'compose',
    score,
    grade,
    summary: {
      serviceCount: services.length,
      findingCount: findings.length,
      criticalCount: findings.filter((f) => f.severity === 'CRITICAL').length,
      highCount: findings.filter((f) => f.severity === 'HIGH').length,
    },
    stagesOrServices: services.map((s) => ({ name: s.name, line: s.line })),
    findings,
    hardenedTemplate,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 50 (Tool #52). A/B Sample Size, Welch t-Test & Bayesian Beta-Binomial Calc
// ============================================================================

function erfApproxStat(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t);
  return sign * (1 - poly * Math.exp(-ax * ax));
}

function normalCdfStat(z) {
  return 0.5 * (1 + erfApproxStat(z / Math.SQRT2));
}

function normalInvStat(p) {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  if (p === 0.5) return 0;
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const plow = 0.02425;
  const phigh = 1 - plow;
  if (p < plow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= phigh) {
    const q = p - 0.5;
    const r = q * q;
    return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

function logGammaStat(z) {
  const coef = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGammaStat(1 - z);
  }
  const zm = z - 1;
  let x = coef[0];
  for (let i = 1; i < coef.length; i += 1) {
    x += coef[i] / (zm + i);
  }
  const t = zm + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

function betacfStat(a, b, x) {
  const MAXIT = 200;
  const EPS = 3e-12;
  const FPMIN = 1e-30;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m += 1) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

function regIncBetaStat(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(
    logGammaStat(a + b) - logGammaStat(a) - logGammaStat(b) + a * Math.log(x) + b * Math.log(1 - x)
  );
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betacfStat(a, b, x)) / a;
  }
  return 1 - (bt * betacfStat(b, a, 1 - x)) / b;
}

function studentTTwoTailedP(tVal, df) {
  if (!Number.isFinite(tVal) || df <= 0) return 1;
  const x = df / (df + tVal * tVal);
  return Math.max(0, Math.min(1, regIncBetaStat(x, df / 2, 0.5)));
}

function studentTCrit(alpha, df) {
  let lo = 0;
  let hi = 4;
  while (studentTTwoTailedP(hi, df) > alpha && hi < 1e6) hi *= 2;
  for (let i = 0; i < 64; i += 1) {
    const mid = (lo + hi) / 2;
    if (studentTTwoTailedP(mid, df) > alpha) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function betaPdfLog(x, a, b) {
  if (x <= 0 || x >= 1) return -Infinity;
  return (a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - (logGammaStat(a) + logGammaStat(b) - logGammaStat(a + b));
}

function computeBayesianBetaBinomial(alphaA, betaA, alphaB, betaB) {
  const meanA = alphaA / (alphaA + betaA);
  const meanB = alphaB / (alphaB + betaB);
  const varB = (alphaB * betaB) / ((alphaB + betaB) ** 2 * (alphaB + betaB + 1));
  const sdB = Math.sqrt(varB);
  const lo = alphaB <= 2 || betaB <= 2 ? 1e-6 : Math.max(1e-7, meanB - 8 * sdB);
  const hi = alphaB <= 2 || betaB <= 2 ? 1 - 1e-6 : Math.min(1 - 1e-7, meanB + 8 * sdB);
  const steps = 200; // even for Simpson's rule
  const h = (hi - lo) / steps;
  let probSum = 0;
  let lossBSum = 0;

  for (let i = 0; i <= steps; i += 1) {
    const x = lo + i * h;
    const w = i === 0 || i === steps ? 1 : i % 2 === 1 ? 4 : 2;
    const pdfB = Math.exp(betaPdfLog(x, alphaB, betaB));
    const cdfA = regIncBetaStat(x, alphaA, betaA);
    const cdfAPlus = regIncBetaStat(x, alphaA + 1, betaA);
    probSum += w * pdfB * cdfA;
    const expMaxAMinusX = Math.max(0, meanA * (1 - cdfAPlus) - x * (1 - cdfA));
    lossBSum += w * pdfB * expMaxAMinusX;
  }

  const probBGtA = Math.max(0, Math.min(1, (probSum * h) / 3));
  const expectedLossChoosingB = Math.max(0, (lossBSum * h) / 3);
  return {
    alphaA,
    betaA,
    alphaB,
    betaB,
    meanA: Number(meanA.toFixed(6)),
    meanB: Number(meanB.toFixed(6)),
    probBGtA: Number(probBGtA.toFixed(4)),
    probBGtAPct: Number((probBGtA * 100).toFixed(2)),
    expectedLossB: Number(expectedLossChoosingB.toFixed(6)),
  };
}

function formatApaP(p) {
  if (p < 0.001) return 'p < .001';
  return `p = ${p.toFixed(3).replace(/^0/, '')}`;
}

function renderStatDistSvg(title, curveA, curveB, labelA, labelB, footnote) {
  const w = 640;
  const h = 230;
  const padL = 48;
  const padR = 24;
  const padT = 36;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const allX = [...curveA.map((p) => p.x), ...curveB.map((p) => p.x)];
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const spanX = Math.max(1e-9, maxX - minX);
  const maxY = Math.max(1e-9, ...curveA.map((p) => p.y), ...curveB.map((p) => p.y));
  const sx = (x) => padL + ((x - minX) / spanX) * plotW;
  const sy = (y) => padT + plotH - (y / maxY) * plotH;

  const toPath = (pts) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
  const toArea = (pts) =>
    `${toPath(pts)} L${sx(pts[pts.length - 1].x).toFixed(1)},${(padT + plotH).toFixed(1)} L${sx(pts[0].x).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escapeHtml(title)}">`,
    `<rect width="${w}" height="${h}" rx="12" fill="#0f172a"/>`,
    `<text x="${padL}" y="22" fill="#f8fafc" font-family="Inter,sans-serif" font-size="13" font-weight="700">${escapeHtml(title)}</text>`,
    `<line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#334155" stroke-width="1"/>`,
    `<path d="${toArea(curveA)}" fill="#38bdf8" fill-opacity="0.22"/>`,
    `<path d="${toPath(curveA)}" fill="none" stroke="#38bdf8" stroke-width="2.4"/>`,
    `<path d="${toArea(curveB)}" fill="#10b981" fill-opacity="0.22"/>`,
    `<path d="${toPath(curveB)}" fill="none" stroke="#10b981" stroke-width="2.4"/>`,
    `<rect x="${w - 220}" y="10" width="10" height="10" rx="2" fill="#38bdf8"/><text x="${w - 205}" y="19" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="11">${escapeHtml(labelA)}</text>`,
    `<rect x="${w - 115}" y="10" width="10" height="10" rx="2" fill="#10b981"/><text x="${w - 100}" y="19" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="11">${escapeHtml(labelB)}</text>`,
    `<text x="${padL}" y="${h - 12}" fill="#94a3b8" font-family="Inter,sans-serif" font-size="11">${escapeHtml(footnote)}</text>`,
    '</svg>',
  ].join('');
}

/**
 * 50 (Tool #52). Calculates A/B two-proportion sample size + days-to-significance
 * OR Welch two-sample t-test + Bayesian Beta-Binomial P(B>A) + APA 7th sentence.
 */
export function computeAbPowerAndWelchT(specText, mode = 'auto') {
  const raw = String(specText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const reqMode = ['auto', 'ab', 'welch'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Enter A/B experiment parameters (baseline, mde, dailyTraffic, visitorsA/conversionsA) OR Group A / Group B sample arrays for Welch t-test.',
      mode: reqMode === 'auto' ? 'ab' : reqMode,
      ab: null,
      welch: null,
      bayesian: null,
      apaSentence: '',
      svg: '',
      markdownReport: '',
    };
  }

  const kv = {};
  const lines = raw.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  for (const line of lines) {
    const m = line.match(/^([A-Za-z0-9 _-]+?)\s*[:=]\s*(.+)$/);
    if (m) {
      const k = m[1].toLowerCase().replace(/[\s_-]+/g, '');
      kv[k] = m[2].trim();
    }
  }

  const hasGroupArrays =
    Boolean(kv.groupa && kv.groupb) ||
    Boolean(kv.a && kv.b && /[,\s]/.test(kv.a) && /[,\s]/.test(kv.b)) ||
    (lines.length >= 2 &&
      !Object.keys(kv).some((k) => ['baseline', 'mde', 'visitorsa', 'conversionsa', 'dailytraffic'].includes(k)) &&
      lines.every((l) => (l.match(/-?\d+(?:\.\d+)?/g) || []).length >= 2));

  const resolvedMode = reqMode === 'auto' ? (hasGroupArrays ? 'welch' : 'ab') : reqMode;

  const parseRate = (val, fallback) => {
    if (val === undefined || val === null || val === '') return fallback;
    const s = String(val).trim();
    const isPct = s.endsWith('%');
    const num = parseFloat(s.replace(/%$/, ''));
    if (!Number.isFinite(num)) return fallback;
    return isPct ? num / 100 : num > 1 ? num / 100 : num;
  };

  if (resolvedMode === 'ab') {
    const alpha = Math.max(0.0001, Math.min(0.5, parseFloat(kv.alpha) || 0.05));
    const power = Math.max(0.5, Math.min(0.999, parseRate(kv.power, 0.8)));
    const baseline = Math.max(0.0001, Math.min(0.999, parseRate(kv.baseline ?? kv.baselinerate ?? kv.p1, 0.05)));
    const mdeRaw = kv.mde ?? kv.lift ?? kv.relativelift ?? '15%';
    const mdeType = String(kv.mdetype || (String(mdeRaw).includes('%') ? 'relative' : 'relative')).toLowerCase();
    const mdeNum = parseFloat(String(mdeRaw).replace(/%$/, ''));
    if (!Number.isFinite(mdeNum) || mdeNum <= 0) {
      return {
        ok: false,
        error: 'MDE (minimum detectable effect) must be a positive number (e.g. "mde: 15%" or "mde: 0.01").',
        mode: 'ab',
        ab: null,
        welch: null,
        bayesian: null,
        apaSentence: '',
        svg: '',
        markdownReport: '',
      };
    }

    let p2;
    let relativeLiftPct;
    let absoluteLift;
    if (mdeType === 'absolute' || (!String(mdeRaw).includes('%') && mdeNum < 0.5 && kv.mdetype === 'absolute')) {
      absoluteLift = mdeNum > 1 ? mdeNum / 100 : mdeNum;
      p2 = Math.min(0.9999, baseline + absoluteLift);
      relativeLiftPct = ((p2 - baseline) / baseline) * 100;
    } else {
      const rel = String(mdeRaw).includes('%') ? mdeNum / 100 : mdeNum > 1 ? mdeNum / 100 : mdeNum;
      p2 = Math.min(0.9999, baseline * (1 + rel));
      absoluteLift = p2 - baseline;
      relativeLiftPct = rel * 100;
    }

    const dailyTraffic = Math.max(1, parseInt(kv.dailytraffic ?? kv.traffic ?? '2000', 10) || 2000);
    const variants = Math.max(2, Math.min(10, parseInt(kv.variants ?? '2', 10) || 2));

    const zAlpha = normalInvStat(1 - alpha / 2);
    const zBeta = normalInvStat(power);
    const pBar = (baseline + p2) / 2;
    const num = zAlpha * Math.sqrt(2 * pBar * (1 - pBar)) + zBeta * Math.sqrt(baseline * (1 - baseline) + p2 * (1 - p2));
    const samplePerVariant = Math.ceil((num * num) / Math.max(1e-12, (p2 - baseline) ** 2));
    const totalSampleSize = samplePerVariant * variants;
    const daysToSignificance = Math.ceil(totalSampleSize / dailyTraffic);

    // Observed Bayesian Beta-Binomial (uses user-supplied observed counts, or projected sample counts if omitted)
    const hasObserved = kv.visitorsa !== undefined && kv.conversionsa !== undefined && kv.visitorsb !== undefined && kv.conversionsb !== undefined;
    const nA = hasObserved ? Math.max(1, parseInt(kv.visitorsa, 10) || 1) : samplePerVariant;
    const cA = hasObserved ? Math.max(0, Math.min(nA, parseInt(kv.conversionsa, 10) || 0)) : Math.round(samplePerVariant * baseline);
    const nB = hasObserved ? Math.max(1, parseInt(kv.visitorsb, 10) || 1) : samplePerVariant;
    const cB = hasObserved ? Math.max(0, Math.min(nB, parseInt(kv.conversionsb, 10) || 0)) : Math.round(samplePerVariant * p2);
    const priorAlpha = Math.max(0.5, parseFloat(kv.prioralpha) || 1);
    const priorBeta = Math.max(0.5, parseFloat(kv.priorbeta) || 1);

    const obsRateA = cA / nA;
    const obsRateB = cB / nB;
    const pooled = (cA + cB) / (nA + nB);
    const sePooled = Math.sqrt(Math.max(1e-12, pooled * (1 - pooled) * (1 / nA + 1 / nB)));
    const zStat = (obsRateB - obsRateA) / sePooled;
    const pValue = Math.max(0, Math.min(1, 2 * (1 - normalCdfStat(Math.abs(zStat)))));
    const bayesian = computeBayesianBetaBinomial(priorAlpha + cA, priorBeta + (nA - cA), priorAlpha + cB, priorBeta + (nB - cB));

    const apaSentence = hasObserved
      ? `A two-proportion z-test comparing Variant B (${(obsRateB * 100).toFixed(2)}%, ${cB}/${nB}) against Control A (${(obsRateA * 100).toFixed(2)}%, ${cA}/${nA}) yielded z = ${zStat.toFixed(2)}, ${formatApaP(pValue)}, with Bayesian Beta-Binomial posterior P(B > A) = ${bayesian.probBGtAPct.toFixed(2)}%.`
      : `An a priori two-proportion power analysis (α = ${alpha}, power = ${(power * 100).toFixed(0)}%, baseline = ${(baseline * 100).toFixed(2)}%, target = ${(p2 * 100).toFixed(2)}%) requires n = ${samplePerVariant.toLocaleString('en-US')} users per variant (${totalSampleSize.toLocaleString('en-US')} total, ~${daysToSignificance} days at ${dailyTraffic.toLocaleString('en-US')}/day).`;

    // Build Beta posterior curves for SVG
    const sdA = Math.sqrt((bayesian.alphaA * bayesian.betaA) / ((bayesian.alphaA + bayesian.betaA) ** 2 * (bayesian.alphaA + bayesian.betaA + 1)));
    const sdB = Math.sqrt((bayesian.alphaB * bayesian.betaB) / ((bayesian.alphaB + bayesian.betaB) ** 2 * (bayesian.alphaB + bayesian.betaB + 1)));
    const minP = Math.max(1e-5, Math.min(bayesian.meanA - 4 * sdA, bayesian.meanB - 4 * sdB));
    const maxP = Math.min(1 - 1e-5, Math.max(bayesian.meanA + 4 * sdA, bayesian.meanB + 4 * sdB));
    const curveA = [];
    const curveB = [];
    for (let i = 0; i <= 80; i += 1) {
      const x = minP + ((maxP - minP) * i) / 80;
      curveA.push({ x, y: Math.exp(betaPdfLog(x, bayesian.alphaA, bayesian.betaA)) });
      curveB.push({ x, y: Math.exp(betaPdfLog(x, bayesian.alphaB, bayesian.betaB)) });
    }
    const svg = renderStatDistSvg(
      `Beta-Binomial Posteriors — P(B > A) = ${bayesian.probBGtAPct.toFixed(2)}%`,
      curveA,
      curveB,
      `Control A (${(obsRateA * 100).toFixed(2)}%)`,
      `Variant B (${(obsRateB * 100).toFixed(2)}%)`,
      `Required n = ${samplePerVariant}/variant · Est. ${daysToSignificance} day(s) @ ${dailyTraffic}/day · E[loss B] = ${(bayesian.expectedLossB * 100).toFixed(3)} pp`
    );

    const ab = {
      alpha,
      power,
      baselineRate: Number(baseline.toFixed(6)),
      targetRate: Number(p2.toFixed(6)),
      absoluteLift: Number(absoluteLift.toFixed(6)),
      relativeLiftPct: Number(relativeLiftPct.toFixed(2)),
      samplePerVariant,
      variants,
      totalSampleSize,
      dailyTraffic,
      daysToSignificance,
      hasObserved,
      observed: {
        visitorsA: nA,
        conversionsA: cA,
        rateA: Number(obsRateA.toFixed(6)),
        visitorsB: nB,
        conversionsB: cB,
        rateB: Number(obsRateB.toFixed(6)),
        zStat: Number(zStat.toFixed(4)),
        pValue: Number(pValue.toFixed(6)),
        significant: pValue < alpha,
      },
    };

    const mdLines = [
      '### A/B Two-Proportion Power & Bayesian Beta-Binomial Report',
      `| Metric | Value |`,
      `| --- | --- |`,
      `| Baseline → Target Rate | ${(baseline * 100).toFixed(2)}% → ${(p2 * 100).toFixed(2)}% (+${relativeLiftPct.toFixed(2)}% rel / +${(absoluteLift * 100).toFixed(2)} pp) |`,
      `| Required Sample Size | **${samplePerVariant.toLocaleString('en-US')} / variant** (${totalSampleSize.toLocaleString('en-US')} total across ${variants} variants) |`,
      `| Estimated Duration | **${daysToSignificance} day(s)** at ${dailyTraffic.toLocaleString('en-US')} daily visitors |`,
      `| Bayesian P(B > A) | **${bayesian.probBGtAPct.toFixed(2)}%** (Expected loss choosing B: ${(bayesian.expectedLossB * 100).toFixed(4)} pp) |`,
      `| Two-Proportion Z-Test | z = ${zStat.toFixed(3)}, ${formatApaP(pValue)} (${pValue < alpha ? 'Significant' : 'Not Significant'} at α = ${alpha}) |`,
      '',
      '#### APA 7th Edition Sentence',
      `> ${apaSentence}`,
    ];

    return {
      ok: true,
      error: '',
      mode: 'ab',
      ab,
      welch: null,
      bayesian,
      apaSentence,
      svg,
      markdownReport: mdLines.join('\n'),
    };
  }

  // Welch Two-Sample t-Test mode
  const extractNums = (str) =>
    (String(str || '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number).filter(Number.isFinite);
  const alpha = Math.max(0.0001, Math.min(0.5, parseFloat(kv.alpha) || 0.05));
  const labelA = kv.labela || 'Group A';
  const labelB = kv.labelb || 'Group B';

  let arrA = extractNums(kv.groupa ?? kv.a ?? '');
  let arrB = extractNums(kv.groupb ?? kv.b ?? '');
  if ((!arrA.length || !arrB.length) && lines.length >= 2) {
    const dataLines = lines.filter((l) => !/^(?:alpha|labela|labelb|visitors|conversions)/i.test(l));
    if (dataLines.length >= 2) {
      arrA = extractNums(dataLines[0].includes(':') ? dataLines[0].split(':').slice(1).join(':') : dataLines[0]);
      arrB = extractNums(dataLines[1].includes(':') ? dataLines[1].split(':').slice(1).join(':') : dataLines[1]);
    }
  }
  if (arrA.length < 2 || arrB.length < 2) {
    return {
      ok: false,
      error: 'Welch t-test requires at least 2 numeric observations in both Group A and Group B (e.g. "Group A: 12, 14, 15" and "Group B: 17, 19, 20").',
      mode: 'welch',
      ab: null,
      welch: null,
      bayesian: null,
      apaSentence: '',
      svg: '',
      markdownReport: '',
    };
  }

  const mean = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const sampleVar = (arr, m) => arr.reduce((a, x) => a + (x - m) ** 2, 0) / (arr.length - 1);
  const nA = arrA.length;
  const nB = arrB.length;
  const meanA = mean(arrA);
  const meanB = mean(arrB);
  const varA = sampleVar(arrA, meanA);
  const varB = sampleVar(arrB, meanB);
  const sdA = Math.sqrt(varA);
  const sdB = Math.sqrt(varB);
  const seA2 = varA / nA;
  const seB2 = varB / nB;
  const seDiff = Math.sqrt(Math.max(1e-12, seA2 + seB2));
  const diff = meanB - meanA;
  const tStat = diff / seDiff;
  const dfDen = (seA2 * seA2) / (nA - 1) + (seB2 * seB2) / (nB - 1);
  const df = dfDen > 0 ? ((seA2 + seB2) ** 2) / dfDen : nA + nB - 2;
  const pValue = studentTTwoTailedP(tStat, df);
  const tCrit = studentTCrit(alpha, df);
  const ciLow = diff - tCrit * seDiff;
  const ciHigh = diff + tCrit * seDiff;
  const pooledSd = Math.sqrt(((nA - 1) * varA + (nB - 1) * varB) / (nA + nB - 2));
  const cohensD = pooledSd > 0 ? diff / pooledSd : 0;
  const jFactor = 1 - 3 / (4 * (nA + nB) - 9);
  const hedgesG = cohensD * jFactor;
  const significant = pValue < alpha;

  // Behrens-Fisher predictive P(mu_B > mu_A)
  const oneTailRight = tStat >= 0 ? 1 - pValue / 2 : pValue / 2;
  const bayesian = {
    probBGtA: Number(oneTailRight.toFixed(4)),
    probBGtAPct: Number((oneTailRight * 100).toFixed(2)),
    method: 'Behrens-Fisher Student-t Posterior',
  };

  const ciPct = Math.round((1 - alpha) * 100);
  const apaSentence = `A Welch two-sample t-test showed ${significant ? 'a statistically significant' : 'no statistically significant'} difference between ${labelB} (M = ${meanB.toFixed(2)}, SD = ${sdB.toFixed(2)}, n = ${nB}) and ${labelA} (M = ${meanA.toFixed(2)}, SD = ${sdA.toFixed(2)}, n = ${nA}), t(${df.toFixed(2)}) = ${tStat.toFixed(2)}, ${formatApaP(pValue)}, ${ciPct}% CI [${ciLow.toFixed(2)}, ${ciHigh.toFixed(2)}], Hedges' g = ${hedgesG.toFixed(2)}.`;

  // Normal sampling density curves of means for visual comparison
  const sA = Math.max(1e-6, Math.sqrt(seA2));
  const sB = Math.max(1e-6, Math.sqrt(seB2));
  const minX = Math.min(meanA - 4 * sA, meanB - 4 * sB);
  const maxX = Math.max(meanA + 4 * sA, meanB + 4 * sB);
  const gauss = (x, mu, sd) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
  const curveA = [];
  const curveB = [];
  for (let i = 0; i <= 80; i += 1) {
    const x = minX + ((maxX - minX) * i) / 80;
    curveA.push({ x, y: gauss(x, meanA, sA) });
    curveB.push({ x, y: gauss(x, meanB, sB) });
  }
  const svg = renderStatDistSvg(
    `Welch Sampling Distributions — t(${df.toFixed(1)}) = ${tStat.toFixed(2)}, ${formatApaP(pValue)}`,
    curveA,
    curveB,
    `${labelA} (M=${meanA.toFixed(2)})`,
    `${labelB} (M=${meanB.toFixed(2)})`,
    `Diff (B-A) = ${diff.toFixed(3)} · ${ciPct}% CI [${ciLow.toFixed(2)}, ${ciHigh.toFixed(2)}] · P(μB > μA) = ${bayesian.probBGtAPct.toFixed(2)}%`
  );

  const welch = {
    labelA,
    labelB,
    alpha,
    nA,
    nB,
    meanA: Number(meanA.toFixed(4)),
    meanB: Number(meanB.toFixed(4)),
    sdA: Number(sdA.toFixed(4)),
    sdB: Number(sdB.toFixed(4)),
    diff: Number(diff.toFixed(4)),
    seDiff: Number(seDiff.toFixed(4)),
    tStat: Number(tStat.toFixed(4)),
    df: Number(df.toFixed(4)),
    pValue: Number(pValue.toFixed(6)),
    ciLow: Number(ciLow.toFixed(4)),
    ciHigh: Number(ciHigh.toFixed(4)),
    cohensD: Number(cohensD.toFixed(4)),
    hedgesG: Number(hedgesG.toFixed(4)),
    significant,
  };

  const mdLines = [
    '### Welch Two-Sample t-Test & Posterior Report',
    `| Statistic | Value |`,
    `| --- | --- |`,
    `| ${escapeMdCell(labelA)} | n = ${nA}, M = ${meanA.toFixed(3)}, SD = ${sdA.toFixed(3)} |`,
    `| ${escapeMdCell(labelB)} | n = ${nB}, M = ${meanB.toFixed(3)}, SD = ${sdB.toFixed(3)} |`,
    `| Welch t / df / p | **t(${df.toFixed(2)}) = ${tStat.toFixed(3)}**, **${formatApaP(pValue)}** (${significant ? 'Significant' : 'Not Significant'} at α = ${alpha}) |`,
    `| Mean Diff (${ciPct}% CI) | ${diff.toFixed(3)} [${ciLow.toFixed(3)}, ${ciHigh.toFixed(3)}] |`,
    `| Effect Size | Cohen's d = ${cohensD.toFixed(3)} · Hedges' g = ${hedgesG.toFixed(3)} |`,
    `| Bayesian P(μB > μA) | **${bayesian.probBGtAPct.toFixed(2)}%** |`,
    '',
    '#### APA 7th Edition Sentence',
    `> ${apaSentence}`,
  ];

  return {
    ok: true,
    error: '',
    mode: 'welch',
    ab: null,
    welch,
    bayesian,
    apaSentence,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 51 (Tool #53). CSV/Markdown -> LaTeX booktabs & BibTeX Cleaner/Deduplicator
// ============================================================================

function escapeLatexTextSegment(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

function escapeLatexCellPreserveMath(cell) {
  const s = String(cell ?? '').trim();
  if (!s) return '';
  // Split around valid balanced inline math spans $...$ (non-empty, no unescaped newline)
  const parts = [];
  const mathRe = /\$([^$\n]+)\$/g;
  let last = 0;
  let m;
  while ((m = mathRe.exec(s)) !== null) {
    if (m.index > last) {
      parts.push(escapeLatexTextSegment(s.slice(last, m.index)));
    }
    parts.push(`$${m[1]}$`);
    last = m.index + m[0].length;
  }
  if (last < s.length) {
    parts.push(escapeLatexTextSegment(s.slice(last)));
  }
  return parts.join('');
}

function parseMarkdownPipeTable(rawText) {
  const lines = String(rawText ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2 || !lines[0].includes('|')) return null;
  const splitPipe = (line) => {
    let s = line;
    if (s.startsWith('|')) s = s.slice(1);
    if (s.endsWith('|')) s = s.slice(0, -1);
    return s.split('|').map((c) => c.trim());
  };
  const sepCells = splitPipe(lines[1]);
  const isSep = sepCells.length >= 1 && sepCells.every((c) => /^:?-{2,}:?$/.test(c));
  if (!isSep) return null;

  const alignments = sepCells.map((c) => {
    if (c.startsWith(':') && c.endsWith(':')) return 'c';
    if (c.endsWith(':')) return 'r';
    return 'l';
  });
  const headers = splitPipe(lines[0]);
  const rows = [];
  for (let i = 2; i < lines.length; i += 1) {
    if (!lines[i].includes('|')) continue;
    rows.push(splitPipe(lines[i]));
  }
  return { headers, rows, alignments };
}

function protectBibtexAcronyms(titleValue) {
  let out = '';
  let depth = 0;
  let i = 0;
  const s = String(titleValue ?? '').trim();
  const isAcronymOrCamel = (word) => {
    if (word.length < 2) return false;
    const upperCount = (word.match(/[A-Z]/g) || []).length;
    if (upperCount >= 2) return true; // e.g. LLM, GPT-4, API, LaTeX, BibTeX, PyTorch, SQL
    if (/^[a-z]+[A-Z]/.test(word)) return true; // e.g. iOS, macOS, eBay
    return false;
  };

  while (i < s.length) {
    const ch = s[i];
    if (ch === '{') {
      depth += 1;
      out += ch;
      i += 1;
      continue;
    }
    if (ch === '}') {
      depth = Math.max(0, depth - 1);
      out += ch;
      i += 1;
      continue;
    }
    if (depth === 0 && /[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < s.length && /[A-Za-z0-9-]/.test(s[j])) j += 1;
      const word = s.slice(i, j);
      if (isAcronymOrCamel(word)) {
        out += `{${word}}`;
      } else {
        out += word;
      }
      i = j;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

function parseBibtexEntries(rawText) {
  const src = String(rawText ?? '');
  const entries = [];
  let i = 0;
  while (i < src.length) {
    const atIdx = src.indexOf('@', i);
    if (atIdx === -1) break;
    const headMatch = src.slice(atIdx).match(/^@([A-Za-z]+)\s*\{\s*([^,\s]+)\s*,/);
    if (!headMatch) {
      i = atIdx + 1;
      continue;
    }
    const type = headMatch[1].toLowerCase();
    const key = headMatch[2].trim();
    let pos = atIdx + headMatch[0].length;
    let depth = 1;
    const bodyStart = pos;
    while (pos < src.length && depth > 0) {
      if (src[pos] === '{') depth += 1;
      else if (src[pos] === '}') depth -= 1;
      pos += 1;
    }
    const body = src.slice(bodyStart, Math.max(bodyStart, pos - 1));
    i = pos;

    // Parse fields inside body
    const fields = {};
    let p = 0;
    while (p < body.length) {
      while (p < body.length && /[\s,]/.test(body[p])) p += 1;
      if (p >= body.length) break;
      const km = body.slice(p).match(/^([A-Za-z0-9_-]+)\s*=\s*/);
      if (!km) break;
      const fieldName = km[1].toLowerCase();
      p += km[0].length;
      let val = '';
      if (body[p] === '{') {
        let fd = 1;
        p += 1;
        const vs = p;
        while (p < body.length && fd > 0) {
          if (body[p] === '{') fd += 1;
          else if (body[p] === '}') fd -= 1;
          p += 1;
        }
        val = body.slice(vs, Math.max(vs, p - 1));
      } else if (body[p] === '"') {
        p += 1;
        const vs = p;
        while (p < body.length && !(body[p] === '"' && body[p - 1] !== '\\')) p += 1;
        val = body.slice(vs, p);
        if (body[p] === '"') p += 1;
      } else {
        const vs = p;
        while (p < body.length && body[p] !== ',' && body[p] !== '\n') p += 1;
        val = body.slice(vs, p).trim();
      }
      fields[fieldName] = val.replace(/\s+/g, ' ').trim();
    }
    entries.push({ type, key, fields });
  }
  return entries;
}

/**
 * 51 (Tool #53). Converts CSV/TSV/Markdown tables into properly escaped LaTeX booktabs
 * tables OR cleans, deduplicates, and acronym-protects BibTeX bibliography entries.
 */
export function compileCsvToLatexAndCleanBibtex(inputText, mode = 'auto') {
  const raw = String(inputText ?? '').trim();
  const reqMode = ['auto', 'latex', 'bibtex'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste a CSV/Markdown table (for LaTeX booktabs) OR BibTeX @article/@inproceedings entries (for cleaning & deduplication).',
      mode: reqMode === 'auto' ? 'latex' : reqMode,
      latex: '',
      bibtex: '',
      stats: null,
      warnings: [],
      markdownReport: '',
      primaryOutput: '',
    };
  }

  const looksLikeBibtex = /@[A-Za-z]+\s*\{[^,\s]+\s*,/.test(raw);
  const resolvedMode = reqMode === 'auto' ? (looksLikeBibtex ? 'bibtex' : 'latex') : reqMode;

  if (resolvedMode === 'latex') {
    const mdParsed = parseMarkdownPipeTable(raw);
    let headers = [];
    let rows = [];
    let alignments = null;
    let sourceFormat = 'csv';

    if (mdParsed) {
      headers = mdParsed.headers;
      rows = mdParsed.rows;
      alignments = mdParsed.alignments;
      sourceFormat = 'markdown';
    } else {
      const matrix = parseDelimitedRows(raw);
      if (!matrix.length) {
        return {
          ok: false,
          error: 'Could not parse any CSV, TSV, or Markdown table rows.',
          mode: 'latex',
          latex: '',
          bibtex: '',
          stats: null,
          warnings: [],
          markdownReport: '',
          primaryOutput: '',
        };
      }
      headers = matrix[0];
      rows = matrix.slice(1);
      sourceFormat = raw.includes('\t') ? 'tsv' : 'csv';
    }

    const colCount = Math.max(headers.length, ...rows.map((r) => r.length), 1);
    const padRow = (r) => {
      const out = [...r];
      while (out.length < colCount) out.push('');
      return out.slice(0, colCount);
    };
    const normHeaders = padRow(headers);
    const normRows = rows.map(padRow);

    const colSpec = [];
    for (let c = 0; c < colCount; c += 1) {
      if (alignments && alignments[c]) {
        colSpec.push(alignments[c]);
      } else {
        const vals = normRows.map((r) => r[c]).filter(Boolean);
        const allNumeric =
          vals.length > 0 && vals.every((v) => /^[+-]?\d+(?:[.,]\d+)?%?(?:\s*[±]\s*\d+(?:\.\d+)?)?$/.test(v));
        colSpec.push(allNumeric ? 'r' : 'l');
      }
    }

    const headerTex = normHeaders.map((h) => `\\textbf{${escapeLatexCellPreserveMath(h)}}`).join(' & ') + ' \\\\';
    const bodyTex = normRows.map((r) => '    ' + r.map((cell) => escapeLatexCellPreserveMath(cell)).join(' & ') + ' \\\\');

    const latex = [
      '% Requires \\usepackage{booktabs}',
      '\\begin{table}[htbp]',
      '  \\centering',
      '  \\caption{Experimental Results Summary}',
      '  \\label{tab:results}',
      `  \\begin{tabular}{${colSpec.join('')}}`,
      '    \\toprule',
      `    ${headerTex}`,
      '    \\midrule',
      ...bodyTex,
      '    \\bottomrule',
      '  \\end{tabular}',
      '\\end{table}',
    ].join('\n');

    const stats = {
      sourceFormat,
      columns: colCount,
      rows: normRows.length,
      colSpec: colSpec.join(''),
    };
    const markdownReport = [
      `### LaTeX \`booktabs\` Table Compiled (${sourceFormat.toUpperCase()})`,
      `- **Dimensions**: ${normRows.length} data row(s) × ${colCount} column(s) (\`{${colSpec.join('')}}\`)`,
      '- **Escaping**: All LaTeX special characters (`%`, `_`, `&`, `#`, `$`, `~`, `^`, `{`, `}`, `\\`) escaped safely while preserving inline `$...$` math.',
    ].join('\n');

    return {
      ok: true,
      error: '',
      mode: 'latex',
      latex,
      bibtex: '',
      stats,
      warnings: [],
      markdownReport,
      primaryOutput: latex,
    };
  }

  // BibTeX cleaning, acronym protection & deduplication
  const parsed = parseBibtexEntries(raw);
  if (!parsed.length) {
    return {
      ok: false,
      error: 'No valid BibTeX entries (e.g. @article{key, title={...}, year={2026}}) were found.',
      mode: 'bibtex',
      latex: '',
      bibtex: '',
      stats: null,
      warnings: [],
      markdownReport: '',
      primaryOutput: '',
    };
  }

  const FIELD_ORDER = ['author', 'editor', 'title', 'booktitle', 'journal', 'year', 'volume', 'number', 'pages', 'publisher', 'doi', 'url'];
  const REQUIRED = {
    article: ['author', 'title', 'journal', 'year'],
    inproceedings: ['author', 'title', 'booktitle', 'year'],
    book: ['title', 'publisher', 'year'],
    online: ['title', 'url'],
  };

  const seenBySig = new Map();
  const kept = [];
  const duplicatesRemoved = [];
  const warnings = [];
  let protectedTitleCount = 0;

  for (const entry of parsed) {
    const cleanFields = { ...entry.fields };
    if (cleanFields.doi) {
      cleanFields.doi = cleanFields.doi.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').trim();
    }
    if (cleanFields.title) {
      const protectedTitle = protectBibtexAcronyms(cleanFields.title);
      if (protectedTitle !== cleanFields.title) protectedTitleCount += 1;
      cleanFields.title = protectedTitle;
    }

    const doiSig = cleanFields.doi ? `doi:${cleanFields.doi.toLowerCase()}` : '';
    const normTitle = (cleanFields.title || '').replace(/[{}]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const titleYearSig = normTitle ? `ty:${normTitle}|${cleanFields.year || ''}` : `key:${entry.key.toLowerCase()}`;
    const sig = doiSig || titleYearSig;

    if (seenBySig.has(sig)) {
      const existingIdx = seenBySig.get(sig);
      const existing = kept[existingIdx];
      if (Object.keys(cleanFields).length > Object.keys(existing.fields).length) {
        duplicatesRemoved.push(existing.key);
        kept[existingIdx] = { type: entry.type, key: entry.key, fields: cleanFields };
      } else {
        duplicatesRemoved.push(entry.key);
      }
      continue;
    }
    seenBySig.set(sig, kept.length);
    kept.push({ type: entry.type, key: entry.key, fields: cleanFields });
  }

  for (const e of kept) {
    const reqs = REQUIRED[e.type] || ['title'];
    for (const r of reqs) {
      if (!e.fields[r]) {
        warnings.push(`@${e.type}{${e.key}} is missing recommended field "${r}".`);
      }
    }
  }

  const formattedEntries = kept.map((e) => {
    const keys = [
      ...FIELD_ORDER.filter((k) => e.fields[k] !== undefined),
      ...Object.keys(e.fields).filter((k) => !FIELD_ORDER.includes(k)).sort(),
    ];
    const bodyLines = keys.map((k, idx) => {
      const comma = idx < keys.length - 1 ? ',' : '';
      return `  ${k.padEnd(10)} = {${e.fields[k]}}${comma}`;
    });
    return `@${e.type}{${e.key},\n${bodyLines.join('\n')}\n}`;
  });

  const bibtex = formattedEntries.join('\n\n');
  const stats = {
    inputEntries: parsed.length,
    uniqueEntries: kept.length,
    duplicatesRemoved: duplicatesRemoved.length,
    protectedTitleCount,
    warningCount: warnings.length,
  };
  const markdownReport = [
    '### BibTeX Cleaner & Deduplicator Summary',
    `- **Entries**: ${parsed.length} input → **${kept.length} unique** (${duplicatesRemoved.length} duplicate(s) removed${duplicatesRemoved.length ? `: ${duplicatesRemoved.map((k) => `\`${k}\``).join(', ')}` : ''})`,
    `- **Acronym Protection**: Braced acronyms/camelCase in **${protectedTitleCount}** title(s)`,
    warnings.length ? `- **Field Warnings (${warnings.length})**:\n${warnings.map((w) => `  - ${w}`).join('\n')}` : '- **Field Validation**: All required fields present.',
  ].join('\n');

  return {
    ok: true,
    error: '',
    mode: 'bibtex',
    latex: '',
    bibtex,
    stats,
    warnings,
    markdownReport,
    primaryOutput: bibtex,
  };
}

// ============================================================================
// 52 (Tool #54). QA Bug Ticket Formatter & Sensitive Data Sanitizer
// ============================================================================

function sanitizeQaText(str, counters) {
  let out = String(str ?? '');

  // 1. Redact sensitive query parameters (?token=..., &api_key=..., &session=..., &code=...)
  out = out.replace(
    /([?&](?:access_token|refresh_token|id_token|auth_token|token|api_?key|secret|session|sid|code|sig|signature|password|passwd|pwd|jwt|key)=)([^&#\s"'<>]+)/gi,
    (_, prefix) => {
      counters.queryParams += 1;
      return `${prefix}[REDACTED_PARAM]`;
    }
  );

  // 2. Redact Authorization / Bearer / Basic headers
  out = out.replace(
    /(Authorization\s*:\s*(?:Bearer|Basic|Token)\s+)(?!\[REDACTED_)[^\s,;'"`<>]+/gi,
    (_, prefix) => {
      counters.authTokens += 1;
      return `${prefix}[REDACTED_TOKEN]`;
    }
  );
  out = out.replace(
    /(\bBearer\s+)(?!\[REDACTED_)[A-Za-z0-9._~+/=-]{8,}/gi,
    (_, prefix) => {
      counters.authTokens += 1;
      return `${prefix}[REDACTED_TOKEN]`;
    }
  );

  // 3. Redact Cookie / Set-Cookie headers
  out = out.replace(
    /((?:Set-)?Cookie\s*:\s*)(?!\[REDACTED_)[^\r\n]+/gi,
    (_, prefix) => {
      counters.cookies += 1;
      return `${prefix}[REDACTED_COOKIE]`;
    }
  );

  // 4. Redact explicit key-value API keys / secrets without using literal vendor prefixes
  out = out.replace(
    /(\b(?:x-api-key|api[_-]?key|client[_-]?secret|access[_-]?token|refresh[_-]?token|session[_-]?id)\s*[:=]\s*["']?)(?!\[REDACTED_)[^\s,;'"`&<>]+/gi,
    (_, prefix) => {
      counters.authTokens += 1;
      return `${prefix}[REDACTED_TOKEN]`;
    }
  );

  // 5. Redact generic 3-segment base64url token strings (no literal prefix)
  out = out.replace(
    /\b[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,}\b/g,
    () => {
      counters.authTokens += 1;
      return '[REDACTED_TOKEN]';
    }
  );

  // 6. Redact email addresses
  out = out.replace(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    () => {
      counters.emails += 1;
      return '[REDACTED_EMAIL]';
    }
  );

  return out;
}

/**
 * 52 (Tool #54). Formats QA reproduction steps into sanitized GitHub Issue Markdown,
 * Jira Wiki markup, or Linear Markdown, stripping query tokens, emails, cookies & auth headers locally.
 */
export function formatQaBugTicketAndSanitize(inputText, target = 'github') {
  const raw = String(inputText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const reqTarget = ['github', 'jira', 'linear'].includes(String(target).toLowerCase())
    ? String(target).toLowerCase()
    : 'github';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste QA reproduction steps, URL, expected/actual behavior, and optional console logs to generate a sanitized bug ticket.',
      target: reqTarget,
      ticket: null,
      redactions: { emails: 0, queryParams: 0, authTokens: 0, cookies: 0, total: 0 },
      github: '',
      jira: '',
      linear: '',
      primaryOutput: '',
      markdownReport: '',
    };
  }

  const redactions = { emails: 0, queryParams: 0, authTokens: 0, cookies: 0, total: 0 };
  const sanitizedRaw = sanitizeQaText(raw, redactions);
  redactions.total = redactions.emails + redactions.queryParams + redactions.authTokens + redactions.cookies;

  let title = 'Untitled QA Bug Report';
  let severity = 'HIGH';
  let url = '';
  let environment = 'Chrome / Desktop';
  let expected = '';
  let actual = '';
  const steps = [];
  const consoleLogs = [];
  let inLogs = false;

  for (const rawLine of sanitizedRaw.split('\n')) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^(?:console|logs|console\s*logs|network\s*logs)\s*:/i.test(line)) {
      inLogs = true;
      const rest = line.replace(/^(?:console|logs|console\s*logs|network\s*logs)\s*:\s*/i, '').trim();
      if (rest) consoleLogs.push(rest);
      continue;
    }
    if (inLogs) {
      consoleLogs.push(line);
      continue;
    }

    if (/^title\s*:/i.test(line)) {
      title = line.replace(/^title\s*:\s*/i, '').trim() || title;
    } else if (/^(?:severity|priority)\s*:/i.test(line)) {
      severity = line.replace(/^(?:severity|priority)\s*:\s*/i, '').trim().toUpperCase() || severity;
    } else if (/^url\s*:/i.test(line)) {
      url = line.replace(/^url\s*:\s*/i, '').trim();
    } else if (/^(?:env|environment|browser|viewport)\s*:/i.test(line)) {
      environment = line.replace(/^(?:env|environment|browser|viewport)\s*:\s*/i, '').trim();
    } else if (/^expected\s*:/i.test(line)) {
      expected = line.replace(/^expected\s*:\s*/i, '').trim();
    } else if (/^actual\s*:/i.test(line)) {
      actual = line.replace(/^actual\s*:\s*/i, '').trim();
    } else if (/^\[(?:ERROR|WARN|FATAL|NET)\]|^(?:TypeError|ReferenceError|RangeError|Error):/i.test(line)) {
      consoleLogs.push(line);
    } else if (/^(?:\d+[.)]\s+|[-*]\s+|\[(?:Navigate|Click|Input|Assert|Step)\]\s*)/i.test(line)) {
      const cleanedStep = line.replace(/^(?:\d+[.)]\s+|[-*]\s+)/, '').trim();
      if (cleanedStep) steps.push(cleanedStep);
    } else if (title === 'Untitled QA Bug Report' && !steps.length) {
      title = line;
    } else {
      steps.push(line);
    }
  }

  if (!steps.length) {
    steps.push('Reproduce the issue using the captured URL and environment above.');
  }

  // 1. GitHub Issue Markdown
  const ghLines = [
    `# [${severity}] ${title}`,
    '',
    '| Field | Value |',
    '| --- | --- |',
    `| Severity | **${severity}** |`,
    url ? `| Page URL | \`${url}\` |` : null,
    `| Environment | ${escapeMdCell(environment)} |`,
    `| Redactions | ${redactions.total} sensitive item(s) scrubbed locally |`,
    '',
    '## Reproduction Steps',
    ...steps.map((s, idx) => `- [ ] **${idx + 1}.** ${s}`),
  ].filter((x) => x !== null);
  if (expected || actual) {
    ghLines.push('', '## Expected vs Actual');
    if (expected) ghLines.push(`- **Expected**: ${expected}`);
    if (actual) ghLines.push(`- **Actual**: ${actual}`);
  }
  if (consoleLogs.length) {
    ghLines.push(
      '',
      '<details>',
      `<summary>Sanitized Console & Network Logs (${consoleLogs.length} line${consoleLogs.length === 1 ? '' : 's'})</summary>`,
      '',
      '```text',
      ...consoleLogs,
      '```',
      '</details>'
    );
  }
  const github = ghLines.join('\n');

  // 2. Jira Wiki Markup
  const jiraLines = [
    `h1. [${severity}] ${title}`,
    '',
    '||Field||Value||',
    `|Severity|*${severity}*|`,
    url ? `|Page URL|{{${url}}}|` : null,
    `|Environment|${environment}|`,
    `|Sanitizer|${redactions.total} sensitive item(s) redacted|`,
    '',
    'h2. Reproduction Steps',
    ...steps.map((s) => `# ${s}`),
  ].filter((x) => x !== null);
  if (expected || actual) {
    jiraLines.push('', 'h2. Expected vs Actual');
    if (expected) jiraLines.push(`* *Expected:* ${expected}`);
    if (actual) jiraLines.push(`* *Actual:* ${actual}`);
  }
  if (consoleLogs.length) {
    jiraLines.push('', '{code:title=Sanitized Console Logs}', ...consoleLogs, '{code}');
  }
  const jira = jiraLines.join('\n');

  // 3. Linear Markdown
  const linearLines = [
    `# ${title}`,
    '',
    `**Priority:** ${severity} · **Environment:** ${environment}${url ? ` · **URL:** \`${url}\`` : ''}`,
    '',
    '### Steps to Reproduce',
    ...steps.map((s, idx) => `${idx + 1}. ${s}`),
  ];
  if (expected || actual) {
    linearLines.push('', '### Expected vs Actual');
    if (expected) linearLines.push(`- **Expected:** ${expected}`);
    if (actual) linearLines.push(`- **Actual:** ${actual}`);
  }
  if (consoleLogs.length) {
    linearLines.push('', '### Console Snapshot', '```text', ...consoleLogs, '```');
  }
  const linear = linearLines.join('\n');

  const primaryOutput = reqTarget === 'jira' ? jira : reqTarget === 'linear' ? linear : github;
  const ticket = { title, severity, url, environment, expected, actual, steps, consoleLogs };
  const markdownReport = [
    `### QA Bug Ticket Sanitizer Summary (${reqTarget.toUpperCase()})`,
    `- **Title**: ${title} (\`${severity}\`)`,
    `- **Captured**: ${steps.length} step(s) · ${consoleLogs.length} console/network log line(s)`,
    `- **Local Redactions**: **${redactions.total}** total (${redactions.queryParams} query param · ${redactions.emails} email · ${redactions.authTokens} auth/token · ${redactions.cookies} cookie)`,
  ].join('\n');

  return {
    ok: true,
    error: '',
    target: reqTarget,
    ticket,
    redactions,
    github,
    jira,
    linear,
    primaryOutput,
    markdownReport,
  };
}

// ============================================================================
// 53 (Tool #55). Tactical Forged Dice Pool Mulberry32 Monte Carlo EV Simulator
// ============================================================================

function parseForgedDiceSpec(specText) {
  const raw = String(specText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const dice = [];
  let seed = 2026;
  let trials = 10000;
  let critBonus = 3;
  let flatBonus = 0;
  let minSlot = 4;
  let maxSlot = 3;
  let targetSum = null;

  const parsePoolExpression = (expr) => {
    const cleaned = String(expr || '').trim();
    const hasCritFlag = /\+\s*crit\b/i.test(cleaned);
    const stripped = cleaned.replace(/\+\s*crit\b/gi, '').trim();

    // Custom bracket dice: d[2,3,4,5,6!,6!]
    const customMatches = [...stripped.matchAll(/d\[([^\]]+)\]/gi)];
    for (const cm of customMatches) {
      const faces = cm[1]
        .split(/[\s,]+/)
        .filter(Boolean)
        .map((tok) => {
          const isCrit = tok.endsWith('!') || /crit$/i.test(tok);
          const val = parseInt(tok.replace(/!|crit$/gi, ''), 10);
          return Number.isFinite(val) ? { value: val, crit: isCrit } : null;
        })
        .filter(Boolean);
      if (faces.length >= 2) {
        dice.push({ label: `Forged d${faces.length}`, faces });
      }
    }

    // Standard NdS dice (e.g. 2d6, 3d6)
    const ndsMatches = [...stripped.matchAll(/(\d*)d(\d+)/gi)];
    for (const nm of ndsMatches) {
      const count = Math.max(1, Math.min(12, nm[1] ? parseInt(nm[1], 10) : 1));
      const sides = Math.max(2, Math.min(20, parseInt(nm[2], 10)));
      for (let d = 0; d < count; d += 1) {
        const faces = [];
        for (let f = 1; f <= sides; f += 1) {
          faces.push({ value: f, crit: hasCritFlag && f === sides });
        }
        dice.push({ label: `d${sides}${hasCritFlag ? '+crit' : ''}`, faces });
      }
    }

    // Flat numeric bonus/penalty not attached to dN (e.g. +2 or -1)
    const withoutDice = stripped.replace(/d\[[^\]]+\]/gi, '').replace(/\d*d\d+/gi, '');
    for (const bm of withoutDice.matchAll(/([+-]\s*\d+)/g)) {
      flatBonus += parseInt(bm[1].replace(/\s+/g, ''), 10) || 0;
    }
  };

  const lines = raw.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  for (const line of lines) {
    const kvM = line.match(/^([A-Za-z0-9_-]+)\s*[:=]\s*(.+)$/);
    if (kvM) {
      const k = kvM[1].toLowerCase();
      const v = kvM[2].trim();
      if (k === 'seed') seed = parseInt(v, 10) || 2026;
      else if (k === 'trials' || k === 'runs') trials = Math.max(100, Math.min(50000, parseInt(v, 10) || 10000));
      else if (k === 'critbonus' || k === 'crit') critBonus = parseFloat(v) || 0;
      else if (k === 'bonus' || k === 'modifier' || k === 'flatbonus') flatBonus += parseFloat(v) || 0;
      else if (k === 'minslot' || k === 'min') minSlot = parseInt(v, 10) || 4;
      else if (k === 'maxslot' || k === 'max') maxSlot = parseInt(v, 10) || 3;
      else if (k === 'target' || k === 'targetsum') targetSum = parseFloat(v);
      else if (k === 'pool' || k === 'dice') parsePoolExpression(v);
      else if (/^die\d*$/i.test(k)) {
        const faces = v
          .split(/[\s,]+/)
          .filter(Boolean)
          .map((tok) => {
            const isCrit = tok.endsWith('!') || /crit$/i.test(tok);
            const val = parseInt(tok.replace(/!|crit$/gi, ''), 10);
            return Number.isFinite(val) ? { value: val, crit: isCrit } : null;
          })
          .filter(Boolean);
        if (faces.length >= 2) {
          dice.push({ label: k, faces });
        }
      }
      continue;
    }
    // Inline concise notation like "2d6+crit min:4 target:9"
    let exprPart = line;
    const inlineParams = [...line.matchAll(/\b(seed|trials|critbonus|min|minslot|max|maxslot|target)\s*[:=]\s*(-?\d+(?:\.\d+)?)/gi)];
    for (const ip of inlineParams) {
      const k = ip[1].toLowerCase();
      const val = parseFloat(ip[2]);
      if (k === 'seed') seed = Math.round(val);
      else if (k === 'trials') trials = Math.max(100, Math.min(50000, Math.round(val)));
      else if (k === 'critbonus') critBonus = val;
      else if (k === 'min' || k === 'minslot') minSlot = Math.round(val);
      else if (k === 'max' || k === 'maxslot') maxSlot = Math.round(val);
      else if (k === 'target') targetSum = val;
      exprPart = exprPart.replace(ip[0], ' ');
    }
    if (/(?:d\[|\bd\d|\d+d\d)/i.test(exprPart)) {
      parsePoolExpression(exprPart);
    }
  }

  return { dice, seed, trials, critBonus, flatBonus, minSlot, maxSlot, targetSum };
}

function renderDiceHistogramSvg(histogram, stats, seed, trials) {
  const w = 640;
  const h = 230;
  const padL = 44;
  const padR = 20;
  const padT = 36;
  const padB = 44;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxPct = Math.max(1, ...histogram.map((b) => b.pct));
  const barW = Math.max(8, plotW / Math.max(1, histogram.length) - 3);
  const step = plotW / Math.max(1, histogram.length);

  const bars = histogram.map((b, idx) => {
    const bh = (b.pct / maxPct) * plotH;
    const x = padL + idx * step + (step - barW) / 2;
    const y = padT + plotH - bh;
    const inIqr = b.total >= stats.p25 && b.total <= stats.p75;
    const fill = inIqr ? '#38bdf8' : '#6366f1';
    const label = histogram.length <= 22 || idx % Math.ceil(histogram.length / 18) === 0
      ? `<text x="${(x + barW / 2).toFixed(1)}" y="${padT + plotH + 14}" text-anchor="middle" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="10">${b.total}</text>`
      : '';
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}" fill-opacity="0.88"/>${label}`;
  });

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Tactical Dice Pool Roll Distribution">`,
    `<rect width="${w}" height="${h}" rx="12" fill="#0f172a"/>`,
    `<text x="${padL}" y="22" fill="#f8fafc" font-family="Inter,sans-serif" font-size="13" font-weight="700">Tactical Dice Pool Distribution — EV ${stats.ev} (P25=${stats.p25} / P50=${stats.p50} / P75=${stats.p75})</text>`,
    `<line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#334155" stroke-width="1"/>`,
    ...bars,
    `<text x="${padL}" y="${h - 10}" fill="#94a3b8" font-family="Inter,sans-serif" font-size="11">Mulberry32 seed=${seed} · ${trials.toLocaleString('en-US')} trials · Cyan bars = P25–P75 IQR</text>`,
    '</svg>',
  ].join('');
}

/**
 * 53 (Tool #55). Deterministic Mulberry32 Monte Carlo simulator for custom 6-sided
 * forged dice pools (e.g. 2d6+crit or custom die1/die2 faces), computing odd/even/min
 * tactical slot probabilities, EV, stdDev, and P25/P50/P75 quantiles + SVG histogram.
 */
export function simulateTacticalDiceEv(diceSpec) {
  const raw = String(diceSpec ?? '').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter a dice pool expression (e.g. "2d6+crit") or custom forged faces (e.g. "die1: 2, 3, 4, 5, 6!, 6!").',
      seed: 2026,
      trials: 0,
      dice: [],
      stats: null,
      slotProbabilities: null,
      histogram: [],
      svg: '',
      markdownReport: '',
    };
  }

  const parsed = parseForgedDiceSpec(raw);
  if (!parsed.dice.length) {
    return {
      ok: false,
      error: 'No valid dice found. Use shorthand like "2d6+crit" or define faces like "die1: 1, 2, 3, 4, 5, 6!".',
      seed: parsed.seed,
      trials: 0,
      dice: [],
      stats: null,
      slotProbabilities: null,
      histogram: [],
      svg: '',
      markdownReport: '',
    };
  }

  const { dice, seed, trials, critBonus, flatBonus, minSlot, maxSlot } = parsed;
  const analyticalEv =
    flatBonus +
    dice.reduce((sum, die) => {
      const dieMean =
        die.faces.reduce((s, f) => s + f.value + (f.crit ? critBonus : 0), 0) / die.faces.length;
      return sum + dieMean;
    }, 0);
  const targetSum = Number.isFinite(parsed.targetSum) ? parsed.targetSum : Math.ceil(analyticalEv);

  const rng = mulberry32(seed);
  const totals = new Array(trials);
  const freqMap = new Map();
  let sumAll = 0;
  let sumSq = 0;
  let oddAnyCount = 0;
  let evenAnyCount = 0;
  let allOddCount = 0;
  let allEvenCount = 0;
  let minSlotAnyCount = 0;
  let maxSlotAnyCount = 0;
  let critAnyCount = 0;
  let doublesCount = 0;
  let targetHitCount = 0;

  for (let t = 0; t < trials; t += 1) {
    let total = flatBonus;
    let hasOdd = false;
    let hasEven = false;
    let hasMinSlot = false;
    let hasMaxSlot = false;
    let hasCrit = false;
    const faceVals = [];

    for (let d = 0; d < dice.length; d += 1) {
      const faces = dice[d].faces;
      const picked = faces[Math.floor(rng() * faces.length)];
      const val = picked.value;
      faceVals.push(val);
      total += val + (picked.crit ? critBonus : 0);
      if (Math.abs(val) % 2 === 1) hasOdd = true;
      else hasEven = true;
      if (val >= minSlot) hasMinSlot = true;
      if (val <= maxSlot) hasMaxSlot = true;
      if (picked.crit) hasCrit = true;
    }

    totals[t] = total;
    sumAll += total;
    sumSq += total * total;
    freqMap.set(total, (freqMap.get(total) || 0) + 1);

    if (hasOdd) oddAnyCount += 1;
    if (hasEven) evenAnyCount += 1;
    if (hasOdd && !hasEven) allOddCount += 1;
    if (hasEven && !hasOdd) allEvenCount += 1;
    if (hasMinSlot) minSlotAnyCount += 1;
    if (hasMaxSlot) maxSlotAnyCount += 1;
    if (hasCrit) critAnyCount += 1;
    if (total >= targetSum) targetHitCount += 1;
    if (faceVals.length >= 2 && new Set(faceVals).size < faceVals.length) {
      doublesCount += 1;
    }
  }

  totals.sort((a, b) => a - b);
  const ev = sumAll / trials;
  const variance = Math.max(0, sumSq / trials - ev * ev);
  const stdDev = Math.sqrt(variance);
  const pct = (c) => Number(((c / trials) * 100).toFixed(2));

  const stats = {
    ev: Number(ev.toFixed(3)),
    analyticalEv: Number(analyticalEv.toFixed(3)),
    stdDev: Number(stdDev.toFixed(3)),
    min: totals[0],
    max: totals[totals.length - 1],
    p10: Number(sortedQuantile(totals, 0.1).toFixed(2)),
    p25: Number(sortedQuantile(totals, 0.25).toFixed(2)),
    p50: Number(sortedQuantile(totals, 0.5).toFixed(2)),
    p75: Number(sortedQuantile(totals, 0.75).toFixed(2)),
    p90: Number(sortedQuantile(totals, 0.9).toFixed(2)),
    flatBonus,
    critBonus,
    targetSum,
  };

  const slotProbabilities = {
    oddAnyPct: pct(oddAnyCount),
    evenAnyPct: pct(evenAnyCount),
    allOddPct: pct(allOddCount),
    allEvenPct: pct(allEvenCount),
    minSlotThreshold: minSlot,
    minSlotAnyPct: pct(minSlotAnyCount),
    maxSlotThreshold: maxSlot,
    maxSlotAnyPct: pct(maxSlotAnyCount),
    critAnyPct: pct(critAnyCount),
    doublesPct: pct(doublesCount),
    sumAtLeastTargetPct: pct(targetHitCount),
  };

  const histogram = [...freqMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([total, count]) => ({
      total,
      count,
      pct: Number(((count / trials) * 100).toFixed(2)),
    }));

  const svg = renderDiceHistogramSvg(histogram, stats, seed, trials);

  const diceDesc = dice
    .map((d, idx) => `- **Die ${idx + 1}** (${d.label}): \`[${d.faces.map((f) => `${f.value}${f.crit ? '!' : ''}`).join(', ')}]\``)
    .join('\n');

  const mdLines = [
    `### Tactical Dice Pool Monte Carlo Simulation (Seed ${seed} · ${trials.toLocaleString('en-US')} Trials)`,
    diceDesc,
    '',
    '| Metric | Simulated | Notes |',
    '| --- | :---: | --- |',
    `| Expected Value (EV) | **${stats.ev}** | Analytical EV = ${stats.analyticalEv} · σ = ${stats.stdDev} |`,
    `| Quantiles (P25 / P50 / P75) | **${stats.p25} / ${stats.p50} / ${stats.p75}** | Range [${stats.min}, ${stats.max}] · P10=${stats.p10}, P90=${stats.p90} |`,
    `| Odd Slot (≥1 Odd Face) | **${slotProbabilities.oddAnyPct}%** | All Odd: ${slotProbabilities.allOddPct}% |`,
    `| Even Slot (≥1 Even Face) | **${slotProbabilities.evenAnyPct}%** | All Even: ${slotProbabilities.allEvenPct}% |`,
    `| Min Slot (≥1 Die ≥ ${minSlot}) | **${slotProbabilities.minSlotAnyPct}%** | Max Slot (≤ ${maxSlot}): ${slotProbabilities.maxSlotAnyPct}% |`,
    `| Crit Trigger (≥1 Crit Face) | **${slotProbabilities.critAnyPct}%** | Crit Bonus = +${critBonus} per Crit face |`,
    `| Doubles / Pair | **${slotProbabilities.doublesPct}%** | Pool Sum ≥ ${targetSum}: **${slotProbabilities.sumAtLeastTargetPct}%** |`,
  ];

  return {
    ok: true,
    error: '',
    seed,
    trials,
    dice: dice.map((d) => ({
      label: d.label,
      faces: d.faces.map((f) => `${f.value}${f.crit ? '!' : ''}`),
    })),
    stats,
    slotProbabilities,
    histogram,
    svg,
    markdownReport: mdLines.join('\n'),
  };
}

// ============================================================================
// 54 (Tool #56). Spreadsheet A1 DAG Formula Evaluator, NPV/IRR/PMT & What-If
// ============================================================================

function colLettersToIndex(colStr) {
  let idx = 0;
  const up = String(colStr || '').toUpperCase();
  for (let i = 0; i < up.length; i += 1) {
    idx = idx * 26 + (up.charCodeAt(i) - 64);
  }
  return idx - 1;
}

function indexToColLetters(idx) {
  let n = idx + 1;
  let out = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    out = String.fromCharCode(65 + rem) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

function parseCellCoord(ref) {
  const m = String(ref || '').trim().replace(/\$/g, '').toUpperCase().match(/^([A-Z]{1,3})(\d{1,5})$/);
  if (!m) return null;
  return {
    id: `${m[1]}${parseInt(m[2], 10)}`,
    col: colLettersToIndex(m[1]),
    row: parseInt(m[2], 10),
  };
}

function expandCellRange(startRef, endRef) {
  const a = parseCellCoord(startRef);
  const b = parseCellCoord(endRef);
  if (!a || !b) return [];
  const c1 = Math.min(a.col, b.col);
  const c2 = Math.max(a.col, b.col);
  const r1 = Math.min(a.row, b.row);
  const r2 = Math.max(a.row, b.row);
  const out = [];
  for (let r = r1; r <= r2; r += 1) {
    for (let c = c1; c <= c2; c += 1) {
      out.push(`${indexToColLetters(c)}${r}`);
      if (out.length >= 2000) return out;
    }
  }
  return out;
}

function tokenizeSpreadsheetFormula(expr) {
  const s = String(expr || '');
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === '"') {
      let str = '';
      i += 1;
      while (i < s.length) {
        if (s[i] === '"' && s[i + 1] === '"') {
          str += '"';
          i += 2;
        } else if (s[i] === '"') {
          i += 1;
          break;
        } else {
          str += s[i];
          i += 1;
        }
      }
      tokens.push({ type: 'STRING', value: str });
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      const rest = s.slice(i);
      const numM = rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?%?/);
      if (numM) {
        const rawTok = numM[0];
        const isPct = rawTok.endsWith('%');
        const val = parseFloat(isPct ? rawTok.slice(0, -1) : rawTok) / (isPct ? 100 : 1);
        tokens.push({ type: 'NUMBER', value: val });
        i += rawTok.length;
        continue;
      }
    }
    if (/[A-Za-z_$]/.test(ch)) {
      const rest = s.slice(i);
      const idM = rest.match(/^\$?[A-Za-z_][A-Za-z0-9_$]*/);
      if (idM) {
        const rawId = idM[0];
        const upper = rawId.toUpperCase();
        i += rawId.length;
        if (upper === 'TRUE' || upper === 'FALSE') {
          tokens.push({ type: 'BOOL', value: upper === 'TRUE' });
        } else if (s[i] === '(') {
          tokens.push({ type: 'FUNC', value: upper.replace(/\$/g, '') });
        } else if (/^\$?[A-Z]{1,3}\$?\d{1,5}$/.test(upper)) {
          const cleanRef = upper.replace(/\$/g, '');
          tokens.push({ type: 'CELL', value: cleanRef });
        } else {
          tokens.push({ type: 'IDENT', value: upper });
        }
        continue;
      }
    }
    const two = s.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '<>' || two === '!=') {
      tokens.push({ type: 'OP', value: two });
      i += 2;
      continue;
    }
    if ('+-*/^=<>(),:'.includes(ch)) {
      const type =
        ch === '(' ? 'LPAREN' : ch === ')' ? 'RPAREN' : ch === ',' ? 'COMMA' : ch === ':' ? 'COLON' : 'OP';
      tokens.push({ type, value: ch });
      i += 1;
      continue;
    }
    throw new Error(`Unexpected token "${ch}" in formula`);
  }
  tokens.push({ type: 'EOF', value: '' });
  return tokens;
}

function extractFormulaDepsFromTokens(tokens) {
  const deps = new Set();
  for (let i = 0; i < tokens.length; i += 1) {
    if (
      tokens[i].type === 'CELL' &&
      tokens[i + 1]?.type === 'COLON' &&
      tokens[i + 2]?.type === 'CELL'
    ) {
      for (const cellId of expandCellRange(tokens[i].value, tokens[i + 2].value)) {
        deps.add(cellId);
      }
      i += 2;
    } else if (tokens[i].type === 'CELL') {
      deps.add(tokens[i].value);
    }
  }
  return [...deps];
}

function computeProjectNpvAtRate(cashFlows, rate) {
  if (!cashFlows.length) return NaN;
  if (rate <= -1) return NaN;
  let total = 0;
  for (let t = 0; t < cashFlows.length; t += 1) {
    total += cashFlows[t] / Math.pow(1 + rate, t);
  }
  return total;
}

function computeExcelNpv(rate, values) {
  if (!values.length || rate <= -1) return NaN;
  let total = 0;
  for (let i = 0; i < values.length; i += 1) {
    total += values[i] / Math.pow(1 + rate, i + 1);
  }
  return total;
}

function computeExactIrr(cashFlows) {
  if (!Array.isArray(cashFlows) || cashFlows.length < 2) return null;
  let hasPos = false;
  let hasNeg = false;
  for (const cf of cashFlows) {
    if (cf > 0) hasPos = true;
    if (cf < 0) hasNeg = true;
  }
  if (!hasPos || !hasNeg) return null;

  const f = (r) => {
    let s = 0;
    for (let t = 0; t < cashFlows.length; t += 1) {
      s += cashFlows[t] / Math.pow(1 + r, t);
    }
    return s;
  };
  const df = (r) => {
    let s = 0;
    for (let t = 1; t < cashFlows.length; t += 1) {
      s -= (t * cashFlows[t]) / Math.pow(1 + r, t + 1);
    }
    return s;
  };

  // 1. Newton-Raphson from multiple safe seeds
  for (const guess of [0.1, 0.0, 0.25, -0.1, 0.5]) {
    let r = guess;
    for (let iter = 0; iter < 80; iter += 1) {
      if (!Number.isFinite(r) || r <= -0.999999 || r > 100) break;
      const val = f(r);
      if (Math.abs(val) < 1e-10) return r;
      const deriv = df(r);
      if (!Number.isFinite(deriv) || Math.abs(deriv) < 1e-14) break;
      const next = r - val / deriv;
      if (Math.abs(next - r) < 1e-12 && Math.abs(f(next)) < 1e-8) return next;
      r = next;
    }
  }

  // 2. Fallback bracket scan + bisection across (-0.95, 10.0)
  const grid = [-0.95, -0.75, -0.5, -0.25, -0.1, 0, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75, 1.0, 1.5, 2.5, 5.0, 10.0];
  for (let i = 0; i < grid.length - 1; i += 1) {
    let lo = grid[i];
    let hi = grid[i + 1];
    let fLo = f(lo);
    let fHi = f(hi);
    if (Math.abs(fLo) < 1e-10) return lo;
    if (Math.abs(fHi) < 1e-10) return hi;
    if (fLo * fHi < 0) {
      for (let iter = 0; iter < 100; iter += 1) {
        const mid = (lo + hi) / 2;
        const fMid = f(mid);
        if (Math.abs(fMid) < 1e-11 || hi - lo < 1e-12) return mid;
        if (fLo * fMid <= 0) {
          hi = mid;
          fHi = fMid;
        } else {
          lo = mid;
          fLo = fMid;
        }
      }
      return (lo + hi) / 2;
    }
  }
  return null;
}

function computeExcelPmt(rate, nper, pv, fv = 0, type = 0) {
  if (!Number.isFinite(nper) || nper <= 0) return NaN;
  if (Math.abs(rate) < 1e-12) return -(pv + fv) / nper;
  const factor = Math.pow(1 + rate, nper);
  return (-(pv * factor + fv) * rate) / ((1 + rate * type) * (factor - 1));
}

function evalFormulaTokens(tokens, getCellValue) {
  let pos = 0;
  const peek = (offset = 0) => tokens[pos + offset] || { type: 'EOF', value: '' };
  const consume = () => {
    const t = peek();
    pos += 1;
    return t;
  };

  const toNum = (v) => {
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error(`Expected number, got "${v}"`);
    return n;
  };

  function parseArg() {
    if (peek().type === 'CELL' && peek(1).type === 'COLON' && peek(2).type === 'CELL') {
      const start = consume().value;
      consume(); // :
      const end = consume().value;
      const refs = expandCellRange(start, end);
      return { kind: 'RANGE', values: refs.map((id) => getCellValue(id)) };
    }
    return { kind: 'SCALAR', value: parseComparison() };
  }

  function flattenNumericArgs(args) {
    const nums = [];
    for (const arg of args) {
      if (arg.kind === 'RANGE') {
        for (const v of arg.values) {
          if (typeof v === 'number' && Number.isFinite(v)) nums.push(v);
        }
      } else if (typeof arg.value === 'number' && Number.isFinite(arg.value)) {
        nums.push(arg.value);
      } else if (arg.value !== '' && arg.value !== null && arg.value !== undefined) {
        const n = Number(arg.value);
        if (Number.isFinite(n)) nums.push(n);
      }
    }
    return nums;
  }

  function evalFunc(name, args) {
    const nums = flattenNumericArgs(args);
    switch (name) {
      case 'SUM':
        return nums.reduce((a, b) => a + b, 0);
      case 'AVERAGE':
      case 'AVG':
        return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
      case 'MIN':
        return nums.length ? Math.min(...nums) : 0;
      case 'MAX':
        return nums.length ? Math.max(...nums) : 0;
      case 'COUNT':
        return nums.length;
      case 'ABS':
        return Math.abs(toNum(args[0]?.value ?? 0));
      case 'SQRT': {
        const x = toNum(args[0]?.value ?? 0);
        if (x < 0) throw new Error('#NUM! SQRT of negative number');
        return Math.sqrt(x);
      }
      case 'ROUND': {
        const x = toNum(args[0]?.value ?? 0);
        const d = Math.round(toNum(args[1]?.value ?? 0));
        const f = Math.pow(10, d);
        return Math.round(x * f) / f;
      }
      case 'POWER':
      case 'POW':
        return Math.pow(toNum(args[0]?.value ?? 0), toNum(args[1]?.value ?? 1));
      case 'LN':
        return Math.log(toNum(args[0]?.value ?? 1));
      case 'EXP':
        return Math.exp(toNum(args[0]?.value ?? 0));
      case 'IF': {
        const cond = args[0]?.value;
        return cond ? (args[1]?.value ?? true) : (args[2]?.value ?? false);
      }
      case 'NPV': {
        const rate = toNum(args[0]?.value ?? 0);
        const cfNums = flattenNumericArgs(args.slice(1));
        return computeExcelNpv(rate, cfNums);
      }
      case 'IRR': {
        const cfNums = flattenNumericArgs(args);
        const r = computeExactIrr(cfNums);
        if (r === null) throw new Error('#NUM! IRR requires sign change');
        return r;
      }
      case 'PMT': {
        const rate = toNum(args[0]?.value ?? 0);
        const nper = toNum(args[1]?.value ?? 0);
        const pv = toNum(args[2]?.value ?? 0);
        const fv = args[3] ? toNum(args[3].value) : 0;
        const type = args[4] ? toNum(args[4].value) : 0;
        return computeExcelPmt(rate, nper, pv, fv, type);
      }
      case 'PV': {
        const rate = toNum(args[0]?.value ?? 0);
        const nper = toNum(args[1]?.value ?? 0);
        const pmt = toNum(args[2]?.value ?? 0);
        const fv = args[3] ? toNum(args[3].value) : 0;
        if (Math.abs(rate) < 1e-12) return -(fv + pmt * nper);
        const factor = Math.pow(1 + rate, nper);
        return -(fv + pmt * ((factor - 1) / rate)) / factor;
      }
      case 'FV': {
        const rate = toNum(args[0]?.value ?? 0);
        const nper = toNum(args[1]?.value ?? 0);
        const pmt = toNum(args[2]?.value ?? 0);
        const pv = args[3] ? toNum(args[3].value) : 0;
        if (Math.abs(rate) < 1e-12) return -(pv + pmt * nper);
        const factor = Math.pow(1 + rate, nper);
        return -(pv * factor + pmt * ((factor - 1) / rate));
      }
      default:
        throw new Error(`#NAME? Unsupported function ${name}`);
    }
  }

  function parseComparison() {
    let left = parseAdditive();
    while (peek().type === 'OP' && ['=', '<', '>', '<=', '>=', '<>', '!='].includes(peek().value)) {
      const op = consume().value;
      const right = parseAdditive();
      if (op === '=') left = left === right;
      else if (op === '<>' || op === '!=') left = left !== right;
      else if (op === '<') left = toNum(left) < toNum(right);
      else if (op === '>') left = toNum(left) > toNum(right);
      else if (op === '<=') left = toNum(left) <= toNum(right);
      else if (op === '>=') left = toNum(left) >= toNum(right);
    }
    return left;
  }

  function parseAdditive() {
    let left = parseMultiplicative();
    while (peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMultiplicative();
      left = op === '+' ? toNum(left) + toNum(right) : toNum(left) - toNum(right);
    }
    return left;
  }

  function parseMultiplicative() {
    let left = parseUnary();
    while (peek().type === 'OP' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parseUnary();
      if (op === '*') {
        left = toNum(left) * toNum(right);
      } else {
        const denom = toNum(right);
        if (denom === 0) throw new Error('#DIV/0!');
        left = toNum(left) / denom;
      }
    }
    return left;
  }

  function parseUnary() {
    if (peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const val = parseUnary();
      return op === '-' ? -toNum(val) : toNum(val);
    }
    return parsePower();
  }

  function parsePower() {
    const base = parsePrimary();
    if (peek().type === 'OP' && peek().value === '^') {
      consume();
      const exp = parseUnary();
      return Math.pow(toNum(base), toNum(exp));
    }
    return base;
  }

  function parsePrimary() {
    const t = peek();
    if (t.type === 'NUMBER' || t.type === 'STRING' || t.type === 'BOOL') {
      consume();
      return t.value;
    }
    if (t.type === 'CELL') {
      consume();
      return getCellValue(t.value);
    }
    if (t.type === 'FUNC') {
      const fnName = consume().value;
      if (consume().type !== 'LPAREN') throw new Error(`Missing "(" after ${fnName}`);
      const args = [];
      if (peek().type !== 'RPAREN') {
        args.push(parseArg());
        while (peek().type === 'COMMA') {
          consume();
          args.push(parseArg());
        }
      }
      if (consume().type !== 'RPAREN') throw new Error(`Missing ")" in ${fnName}()`);
      return evalFunc(fnName, args);
    }
    if (t.type === 'LPAREN') {
      consume();
      const inner = parseComparison();
      if (consume().type !== 'RPAREN') throw new Error('Unclosed parenthesis');
      return inner;
    }
    throw new Error(`Unexpected token "${t.value || t.type}"`);
  }

  const result = parseComparison();
  if (peek().type !== 'EOF') {
    throw new Error(`Unexpected trailing token "${peek().value}"`);
  }
  return result;
}

function evaluateSpreadsheetGraph(rawCellMap) {
  const cellIds = Object.keys(rawCellMap).sort();
  const parsed = {};
  const depsByCell = {};
  const dependents = {};
  const inDegree = {};

  for (const id of cellIds) {
    dependents[id] = [];
    inDegree[id] = 0;
  }

  for (const id of cellIds) {
    const raw = String(rawCellMap[id] ?? '').trim();
    if (raw.startsWith('=')) {
      try {
        const tokens = tokenizeSpreadsheetFormula(raw.slice(1));
        const deps = extractFormulaDepsFromTokens(tokens);
        parsed[id] = { raw, isFormula: true, tokens, deps, parseError: '' };
        depsByCell[id] = deps;
        for (const d of deps) {
          if (Object.prototype.hasOwnProperty.call(rawCellMap, d)) {
            dependents[d].push(id);
            inDegree[id] += 1;
          }
        }
      } catch (err) {
        parsed[id] = { raw, isFormula: true, tokens: null, deps: [], parseError: err.message };
        depsByCell[id] = [];
      }
    } else {
      const isPct = /^-?\d+(?:\.\d+)?%$/.test(raw);
      let val = raw;
      if (isPct) {
        val = parseFloat(raw.slice(0, -1)) / 100;
      } else if (/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw)) {
        val = Number(raw);
      } else if (raw.toUpperCase() === 'TRUE' || raw.toUpperCase() === 'FALSE') {
        val = raw.toUpperCase() === 'TRUE';
      }
      parsed[id] = { raw, isFormula: false, value: val, deps: [], parseError: '' };
      depsByCell[id] = [];
    }
  }

  // Kahn's topological sort
  const queue = cellIds.filter((id) => inDegree[id] === 0).sort();
  const evalOrder = [];
  let edgeCount = 0;
  for (const id of cellIds) edgeCount += dependents[id].length;

  while (queue.length) {
    const cur = queue.shift();
    evalOrder.push(cur);
    for (const nxt of dependents[cur]) {
      inDegree[nxt] -= 1;
      if (inDegree[nxt] === 0) {
        queue.push(nxt);
        queue.sort();
      }
    }
  }

  const cycleCells = cellIds.filter((id) => inDegree[id] > 0);
  const hasCycle = cycleCells.length > 0;
  let cyclePath = [];
  if (hasCycle) {
    const cycleSet = new Set(cycleCells);
    const start = cycleCells[0];
    const visited = new Map();
    const stack = [];
    const dfs = (u) => {
      visited.set(u, stack.length);
      stack.push(u);
      for (const dep of depsByCell[u] || []) {
        if (!cycleSet.has(dep)) continue;
        if (visited.has(dep)) {
          cyclePath = [...stack.slice(visited.get(dep)), dep];
          return true;
        }
        if (dfs(dep)) return true;
      }
      stack.pop();
      visited.delete(u);
      return false;
    };
    dfs(start);
  }

  const cells = {};
  const values = {};

  for (const id of evalOrder) {
    const info = parsed[id];
    if (!info.isFormula) {
      values[id] = info.value;
      cells[id] = { id, raw: info.raw, value: info.value, deps: [], error: '' };
    } else if (info.parseError) {
      values[id] = NaN;
      cells[id] = { id, raw: info.raw, value: null, deps: info.deps, error: info.parseError };
    } else {
      try {
        const res = evalFormulaTokens(info.tokens, (refId) => {
          if (Object.prototype.hasOwnProperty.call(values, refId)) {
            if (cells[refId]?.error) throw new Error(cells[refId].error);
            return values[refId];
          }
          return 0;
        });
        const cleanVal = typeof res === 'number' && Number.isFinite(res) ? Number(res.toFixed(8)) : res;
        values[id] = cleanVal;
        cells[id] = { id, raw: info.raw, value: cleanVal, deps: info.deps, error: '' };
      } catch (err) {
        values[id] = NaN;
        cells[id] = { id, raw: info.raw, value: null, deps: info.deps, error: err.message };
      }
    }
  }

  for (const id of cycleCells) {
    const info = parsed[id];
    cells[id] = {
      id,
      raw: info.raw,
      value: null,
      deps: info.deps,
      error: '#CYCLE! Circular dependency detected',
    };
  }

  return {
    cells,
    dag: {
      cellCount: cellIds.length,
      edgeCount,
      evalOrder,
      hasCycle,
      cycleCells,
      cyclePath,
    },
  };
}

/**
 * 54 (Tool #56). Pure-JS zero-eval A1 spreadsheet formula DAG evaluator (Kahn topological sort
 * + cycle detection), exact NPV, Newton-Raphson/bisection IRR, PMT loan calculator, and 1D What-If
 * sensitivity Markdown table generator.
 */
export function evaluateSpreadsheetDagAndNpv(inputSpec) {
  const raw = String(inputSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter A1 cells (e.g. "A1: 1000", "B1: =A1*1.2") and/or cashflows (e.g. "cashflows: -10000, 3500, 4200, 5000", "rate: 10%").',
      cells: {},
      dag: { cellCount: 0, edgeCount: 0, evalOrder: [], hasCycle: false, cycleCells: [], cyclePath: [] },
      finance: null,
      sensitivityRows: [],
      sensitivityMarkdown: '',
      markdownReport: '',
    };
  }

  const rawCells = {};
  let discountRate = 0.1;
  let cashFlows = [];
  let principal = null;
  let loanAnnualRate = null;
  let loanYears = null;
  let loanPeriods = null;
  let customRates = null;

  const parseNumOrPct = (valStr) => {
    const s = String(valStr || '').trim().replace(/[$,_]/g, '');
    if (s.endsWith('%')) {
      const n = parseFloat(s.slice(0, -1));
      return Number.isFinite(n) ? n / 100 : NaN;
    }
    return parseFloat(s);
  };

  for (const rawLine of raw.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    // A1 cell assignment: "A1: 100", "B1 = =A1*2", "C1 := =SUM(A1:B1)"
    const cellM = line.match(/^([A-Za-z]{1,3}\d{1,5})\s*(?::=|:|=)\s*(.+)$/);
    if (cellM) {
      const id = cellM[1].toUpperCase();
      rawCells[id] = cellM[2].trim();
      continue;
    }

    const kvM = line.match(/^([A-Za-z0-9_ -]+)\s*[:=]\s*(.+)$/);
    if (kvM) {
      const key = kvM[1].toLowerCase().replace(/[\s_-]+/g, '');
      const val = kvM[2].trim();
      if (key === 'rate' || key === 'discountrate' || key === 'wacc') {
        const r = parseNumOrPct(val);
        if (Number.isFinite(r)) discountRate = r;
      } else if (key === 'cashflows' || key === 'cashflow' || key === 'cf' || key === 'cfs') {
        cashFlows = val
          .split(/[\s,;]+/)
          .map((tok) => parseFloat(tok.replace(/[$,]/g, '')))
          .filter((n) => Number.isFinite(n));
      } else if (key === 'principal' || key === 'loan' || key === 'pv' || key === 'mortgage') {
        const p = parseFloat(val.replace(/[$,_]/g, ''));
        if (Number.isFinite(p) && p > 0) principal = p;
      } else if (key === 'annualrate' || key === 'loanrate' || key === 'apr' || key === 'mortgagerate') {
        const r = parseNumOrPct(val);
        if (Number.isFinite(r) && r >= 0) loanAnnualRate = r;
      } else if (key === 'years' || key === 'term' || key === 'termyears') {
        const y = parseFloat(val);
        if (Number.isFinite(y) && y > 0) loanYears = y;
      } else if (key === 'periods' || key === 'months' || key === 'nper') {
        const n = parseInt(val, 10);
        if (Number.isFinite(n) && n > 0) loanPeriods = n;
      } else if (key === 'sensitivityrates' || key === 'rates' || key === 'whatifrates') {
        const rs = val
          .split(/[\s,;]+/)
          .map(parseNumOrPct)
          .filter((n) => Number.isFinite(n) && n > -0.95);
        if (rs.length >= 2) customRates = rs;
      }
      continue;
    }

    // Bare comma-separated numeric cashflow list fallback
    if (!Object.keys(rawCells).length && !cashFlows.length && /^-?\d/.test(line) && line.includes(',')) {
      const nums = line
        .split(/[\s,;]+/)
        .map((tok) => parseFloat(tok.replace(/[$,]/g, '')))
        .filter((n) => Number.isFinite(n));
      if (nums.length >= 2) cashFlows = nums;
    }
  }

  if (!Object.keys(rawCells).length && !cashFlows.length && principal === null) {
    return {
      ok: false,
      error: 'No valid A1 cells, cashflows, or loan parameters found. Example: "A1: 1200", "B1: =A1*1.15", "cashflows: -10000, 3500, 4200, 5000".',
      cells: {},
      dag: { cellCount: 0, edgeCount: 0, evalOrder: [], hasCycle: false, cycleCells: [], cyclePath: [] },
      finance: null,
      sensitivityRows: [],
      sensitivityMarkdown: '',
      markdownReport: '',
    };
  }

  const graphRes = evaluateSpreadsheetGraph(rawCells);

  // Finance calculations: NPV, IRR, Payback, PMT
  let npv = null;
  let irr = null;
  let irrPct = null;
  let paybackPeriod = null;
  let profitabilityIndex = null;

  if (cashFlows.length >= 2) {
    const rawNpv = computeProjectNpvAtRate(cashFlows, discountRate);
    npv = Number.isFinite(rawNpv) ? Number(rawNpv.toFixed(2)) : null;
    const rawIrr = computeExactIrr(cashFlows);
    if (rawIrr !== null && Number.isFinite(rawIrr)) {
      irr = Number(rawIrr.toFixed(6));
      irrPct = Number((rawIrr * 100).toFixed(2));
    }
    if (cashFlows[0] < 0) {
      const pvInflows = computeExcelNpv(discountRate, cashFlows.slice(1));
      profitabilityIndex = Number((pvInflows / Math.abs(cashFlows[0])).toFixed(4));
      let cum = cashFlows[0];
      for (let t = 1; t < cashFlows.length; t += 1) {
        const prev = cum;
        cum += cashFlows[t];
        if (cum >= 0 && cashFlows[t] > 0) {
          paybackPeriod = Number((t - 1 + Math.abs(prev) / cashFlows[t]).toFixed(2));
          break;
        }
      }
    }
  }

  let pmt = null;
  if (principal !== null) {
    const annRate = loanAnnualRate !== null ? loanAnnualRate : discountRate;
    const periods = loanPeriods !== null ? loanPeriods : Math.round((loanYears || 30) * 12);
    const monthlyRate = annRate / 12;
    const monthlyPayment = Math.abs(computeExcelPmt(monthlyRate, periods, principal, 0, 0));
    const totalPayment = monthlyPayment * periods;
    const totalInterest = totalPayment - principal;
    pmt = {
      principal: Number(principal.toFixed(2)),
      annualRatePct: Number((annRate * 100).toFixed(3)),
      periods,
      monthlyPayment: Number(monthlyPayment.toFixed(2)),
      totalPayment: Number(totalPayment.toFixed(2)),
      totalInterest: Number(totalInterest.toFixed(2)),
    };
  }

  // 1D What-If sensitivity table
  const sensitivityRows = [];
  let sensitivityMarkdown = '';
  if (cashFlows.length >= 2) {
    const rates =
      customRates ||
      [-0.03, -0.02, -0.01, 0, 0.01, 0.02, 0.03]
        .map((delta) => Number(Math.max(0, discountRate + delta).toFixed(4)))
        .filter((r, idx, arr) => arr.indexOf(r) === idx);
    for (const r of rates) {
      const rowNpv = Number(computeProjectNpvAtRate(cashFlows, r).toFixed(2));
      const pi =
        cashFlows[0] < 0
          ? Number((computeExcelNpv(r, cashFlows.slice(1)) / Math.abs(cashFlows[0])).toFixed(3))
          : null;
      const isBase = Math.abs(r - discountRate) < 1e-6;
      sensitivityRows.push({
        label: isBase ? `${(r * 100).toFixed(2)}% (Base)` : `${(r * 100).toFixed(2)}%`,
        ratePct: Number((r * 100).toFixed(2)),
        npv: rowNpv,
        pi,
        status: rowNpv >= 0 ? 'Positive (Accept)' : 'Negative (Reject)',
      });
    }
    sensitivityMarkdown = [
      '| Discount Rate | Project NPV | Profitability Index | Decision |',
      '| :---: | ---: | :---: | --- |',
      ...sensitivityRows.map(
        (row) =>
          `| ${row.label} | ${row.npv.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} | ${row.pi !== null ? row.pi.toFixed(3) : '—'} | ${row.status} |`
      ),
    ].join('\n');
  } else if (Object.keys(rawCells).length >= 2 && !graphRes.dag.hasCycle) {
    const inputCellId = graphRes.dag.evalOrder.find(
      (id) => !String(rawCells[id]).startsWith('=') && typeof graphRes.cells[id]?.value === 'number'
    );
    const targetCellId = [...graphRes.dag.evalOrder]
      .reverse()
      .find((id) => String(rawCells[id]).startsWith('=') && typeof graphRes.cells[id]?.value === 'number');
    if (inputCellId && targetCellId) {
      const baseInput = graphRes.cells[inputCellId].value;
      const baseOut = graphRes.cells[targetCellId].value;
      for (const mult of [0.8, 0.9, 1.0, 1.1, 1.2]) {
        const testVal = Number((baseInput * mult).toFixed(4));
        const clone = { ...rawCells, [inputCellId]: String(testVal) };
        const sim = evaluateSpreadsheetGraph(clone);
        const outVal = sim.cells[targetCellId]?.value;
        const delta = typeof outVal === 'number' ? Number((outVal - baseOut).toFixed(4)) : null;
        sensitivityRows.push({
          label: `${Math.round((mult - 1) * 100)}%`,
          inputCell: inputCellId,
          inputValue: testVal,
          targetCell: targetCellId,
          targetValue: outVal,
          delta,
        });
      }
      sensitivityMarkdown = [
        `| Shock | ${inputCellId} (Input) | ${targetCellId} (Output) | Delta vs Base |`,
        '| :---: | ---: | ---: | ---: |',
        ...sensitivityRows.map(
          (row) => `| ${row.label} | ${row.inputValue} | ${row.targetValue} | ${row.delta !== null ? (row.delta >= 0 ? '+' : '') + row.delta : '—'} |`
        ),
      ].join('\n');
    }
  }

  const mdSections = [];
  if (graphRes.dag.cellCount > 0) {
    mdSections.push(
      '### A1 Formula DAG Evaluation (Kahn Topological Sort)',
      `- **Cells**: ${graphRes.dag.cellCount} · **Dependency Edges**: ${graphRes.dag.edgeCount} · **Status**: ${graphRes.dag.hasCycle ? `CIRCULAR DEPENDENCY (${graphRes.dag.cyclePath.join(' -> ')})` : `Acyclic (${graphRes.dag.evalOrder.join(' -> ')})`}`,
      '',
      '| Cell | Raw Input | Evaluated Value | Dependencies | Status |',
      '| :---: | --- | ---: | --- | --- |',
      ...Object.keys(graphRes.cells)
        .sort()
        .map((id) => {
          const c = graphRes.cells[id];
          const valDisp = c.error ? c.error : String(c.value);
          return `| **${id}** | \`${escapeMdCell(c.raw)}\` | ${escapeMdCell(valDisp)} | ${c.deps.length ? c.deps.join(', ') : '—'} | ${c.error ? 'ERROR' : 'OK'} |`;
        })
    );
  }

  if (cashFlows.length >= 2) {
    mdSections.push(
      '',
      '### Cash Flow Valuation (NPV & IRR)',
      `- **Discount Rate**: ${(discountRate * 100).toFixed(2)}% · **Periods**: t=0..${cashFlows.length - 1}`,
      `- **Net Present Value (NPV)**: **${npv !== null ? npv.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'N/A'}**`,
      `- **Internal Rate of Return (IRR)**: **${irrPct !== null ? `${irrPct}%` : 'No sign change'}**`,
      paybackPeriod !== null ? `- **Simple Payback Period**: **${paybackPeriod} periods**` : null,
      profitabilityIndex !== null ? `- **Profitability Index (PI)**: **${profitabilityIndex}**` : null
    );
  }

  if (pmt) {
    mdSections.push(
      '',
      '### Loan / Mortgage PMT Schedule Summary',
      `- **Principal**: $${pmt.principal.toLocaleString('en-US', { minimumFractionDigits: 2 })} · **APR**: ${pmt.annualRatePct}% · **Term**: ${pmt.periods} monthly payments`,
      `- **Monthly Payment (PMT)**: **$${pmt.monthlyPayment.toLocaleString('en-US', { minimumFractionDigits: 2 })}**`,
      `- **Total Paid**: $${pmt.totalPayment.toLocaleString('en-US', { minimumFractionDigits: 2 })} (**Total Interest**: $${pmt.totalInterest.toLocaleString('en-US', { minimumFractionDigits: 2 })})`
    );
  }

  if (sensitivityMarkdown) {
    mdSections.push('', '### 1D What-If Sensitivity Table', sensitivityMarkdown);
  }

  return {
    ok: true,
    error: '',
    cells: graphRes.cells,
    dag: graphRes.dag,
    finance: {
      discountRate,
      discountRatePct: Number((discountRate * 100).toFixed(3)),
      cashFlows,
      npv,
      irr,
      irrPct,
      paybackPeriod,
      profitabilityIndex,
      pmt,
    },
    sensitivityRows,
    sensitivityMarkdown,
    markdownReport: mdSections.filter((x) => x !== null).join('\n'),
  };
}

// ============================================================================
// 55 (Tool #57). LLM Arena Bradley-Terry MLE + Elo, ROUGE-1/2/L & Cohen Kappa
// ============================================================================

function renderHorizontalBarChartSvg(title, bars, footnote, valueUnit = '') {
  const rowH = 34;
  const padT = 44;
  const padB = 34;
  const padL = 170;
  const padR = 96;
  const w = 660;
  const h = padT + padB + Math.max(1, bars.length) * rowH;
  const plotW = w - padL - padR;

  const minVal = Math.min(0, ...bars.map((b) => b.barMin ?? 0));
  const maxVal = Math.max(1e-6, ...bars.map((b) => b.barMax ?? b.value));
  const span = Math.max(1e-6, maxVal - minVal);
  const palette = ['#38bdf8', '#818cf8', '#34d399', '#f59e0b', '#f472b6', '#a78bfa'];

  const rowsSvg = bars.map((b, idx) => {
    const y = padT + idx * rowH;
    const norm = Math.max(0.02, Math.min(1, (b.value - minVal) / span));
    const bw = Math.max(6, norm * plotW);
    const fill = b.color || palette[idx % palette.length];
    const labelText = escapeHtml(String(b.label).slice(0, 24));
    const valText = escapeHtml(b.displayValue || `${b.value}${valueUnit}`);
    return [
      `<text x="${padL - 10}" y="${y + 20}" text-anchor="end" fill="#e2e8f0" font-family="Inter,sans-serif" font-size="12" font-weight="600">${labelText}</text>`,
      `<rect x="${padL}" y="${y + 6}" width="${plotW}" height="18" rx="4" fill="#1e293b"/>`,
      `<rect x="${padL}" y="${y + 6}" width="${bw.toFixed(1)}" height="18" rx="4" fill="${fill}"/>`,
      `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 20}" fill="#f8fafc" font-family="Inter,sans-serif" font-size="11.5" font-weight="700">${valText}</text>`,
    ].join('');
  });

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escapeHtml(title)}">`,
    `<rect width="${w}" height="${h}" rx="12" fill="#0f172a"/>`,
    `<text x="18" y="26" fill="#f8fafc" font-family="Inter,sans-serif" font-size="13.5" font-weight="700">${escapeHtml(title)}</text>`,
    ...rowsSvg,
    `<text x="18" y="${h - 10}" fill="#94a3b8" font-family="Inter,sans-serif" font-size="11">${escapeHtml(footnote)}</text>`,
    '</svg>',
  ].join('');
}

function fitOrderInvariantBradleyTerry(matches) {
  const modelSet = new Set();
  for (const m of matches) {
    modelSet.add(m.modelA);
    modelSet.add(m.modelB);
  }
  const models = [...modelSet].sort();
  const n = models.length;
  const idxMap = new Map(models.map((name, i) => [name, i]));

  const wins = Array.from({ length: n }, () => new Float64Array(n));
  const totals = Array.from({ length: n }, () => new Float64Array(n));
  const stats = models.map((name) => ({ model: name, wins: 0, losses: 0, ties: 0, matches: 0 }));

  for (const m of matches) {
    const i = idxMap.get(m.modelA);
    const j = idxMap.get(m.modelB);
    if (i === undefined || j === undefined || i === j) continue;
    totals[i][j] += 1;
    totals[j][i] += 1;
    stats[i].matches += 1;
    stats[j].matches += 1;
    if (m.winner === 'a') {
      wins[i][j] += 1;
      stats[i].wins += 1;
      stats[j].losses += 1;
    } else if (m.winner === 'b') {
      wins[j][i] += 1;
      stats[j].wins += 1;
      stats[i].losses += 1;
    } else {
      wins[i][j] += 0.5;
      wins[j][i] += 0.5;
      stats[i].ties += 1;
      stats[j].ties += 1;
    }
  }

  const prior = 1e-4;
  let p = new Float64Array(n).fill(1.0);
  const wSum = new Float64Array(n);
  for (let i = 0; i < n; i += 1) {
    let s = 0;
    for (let j = 0; j < n; j += 1) {
      if (i !== j) s += wins[i][j];
    }
    wSum[i] = s + prior * (n - 1);
  }

  for (let iter = 0; iter < 300; iter += 1) {
    const next = new Float64Array(n);
    let maxDiff = 0;
    for (let i = 0; i < n; i += 1) {
      let denom = 0;
      for (let j = 0; j < n; j += 1) {
        if (i === j) continue;
        const nij = totals[i][j] + 2 * prior;
        denom += nij / (p[i] + p[j]);
      }
      next[i] = denom > 0 ? wSum[i] / denom : p[i];
    }
    let logSum = 0;
    for (let i = 0; i < n; i += 1) logSum += Math.log(Math.max(1e-15, next[i]));
    const scale = Math.exp(logSum / n);
    for (let i = 0; i < n; i += 1) {
      next[i] /= scale;
      maxDiff = Math.max(maxDiff, Math.abs(next[i] - p[i]));
    }
    p = next;
    if (maxDiff < 1e-11) break;
  }

  const eloScale = 400 / Math.LN10;
  return models.map((model, i) => {
    const btStrength = p[i];
    const elo = 1500 + eloScale * Math.log(Math.max(1e-12, btStrength));
    const winRatePct = stats[i].matches
      ? ((stats[i].wins + 0.5 * stats[i].ties) / stats[i].matches) * 100
      : 0;
    return {
      model,
      elo: Number(elo.toFixed(1)),
      btStrength: Number(btStrength.toFixed(4)),
      matches: stats[i].matches,
      wins: stats[i].wins,
      losses: stats[i].losses,
      ties: stats[i].ties,
      winRatePct: Number(winRatePct.toFixed(1)),
    };
  });
}

function parseArenaMatches(rawText) {
  const matches = [];
  const trimmed = rawText.trim();
  const normalizeWinner = (wRaw, a, b) => {
    const w = String(wRaw || '').trim().toLowerCase();
    if (w === 'a' || w === 'model_a' || w === '1' || w === a.toLowerCase()) return 'a';
    if (w === 'b' || w === 'model_b' || w === '2' || w === b.toLowerCase()) return 'b';
    if (w === 'tie' || w === 'draw' || w === 'both' || w === '0' || w === '=') return 'tie';
    return null;
  };

  if (trimmed.startsWith('[')) {
    try {
      const arr = JSON.parse(trimmed);
      if (Array.isArray(arr)) {
        for (const item of arr) {
          const a = String(item.model_a ?? item.modelA ?? item.a ?? '').trim();
          const b = String(item.model_b ?? item.modelB ?? item.b ?? '').trim();
          const w = normalizeWinner(item.winner ?? item.result, a, b);
          if (a && b && w) matches.push({ modelA: a, modelB: b, winner: w });
        }
        return matches;
      }
    } catch {
      // fall through
    }
  }

  const lines = trimmed.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  for (const line of lines) {
    if (line.startsWith('{') && line.endsWith('}')) {
      try {
        const item = JSON.parse(line);
        const a = String(item.model_a ?? item.modelA ?? item.a ?? '').trim();
        const b = String(item.model_b ?? item.modelB ?? item.b ?? '').trim();
        const w = normalizeWinner(item.winner ?? item.result, a, b);
        if (a && b && w) matches.push({ modelA: a, modelB: b, winner: w });
        continue;
      } catch {
        // continue
      }
    }
    const vsM = line.match(/^([^:,>]+?)\s+vs\.?\s+([^:,>]+?)\s*[:,-]\s*(.+)$/i);
    if (vsM) {
      const a = vsM[1].trim();
      const b = vsM[2].trim();
      const w = normalizeWinner(vsM[3], a, b);
      if (a && b && w) {
        matches.push({ modelA: a, modelB: b, winner: w });
        continue;
      }
    }
    if (line.includes('>') && !line.includes(',')) {
      const [a, b] = line.split('>').map((s) => s.trim());
      if (a && b) {
        matches.push({ modelA: a, modelB: b, winner: 'a' });
        continue;
      }
    }
    if (line.includes('=') && !line.includes(',') && !line.includes(':')) {
      const [a, b] = line.split('=').map((s) => s.trim());
      if (a && b) {
        matches.push({ modelA: a, modelB: b, winner: 'tie' });
        continue;
      }
    }
    const parts = line.includes('\t') ? line.split('\t').map((s) => s.trim()) : line.split(',').map((s) => s.trim());
    if (parts.length >= 3) {
      const [a, b, rawW] = parts;
      if (/^model[_ ]?a$/i.test(a) && /^model[_ ]?b$/i.test(b)) continue;
      const w = normalizeWinner(rawW, a, b);
      if (a && b && w) matches.push({ modelA: a, modelB: b, winner: w });
    }
  }
  return matches;
}

function tokenizeRougeText(str) {
  const s = String(str ?? '').toLowerCase();
  const toks = [];
  const re = /[a-z0-9]+|[\u4e00-\u9fff]/g;
  let m;
  while ((m = re.exec(s)) !== null) {
    toks.push(m[0]);
  }
  return toks;
}

function computeRougeN(refToks, candToks, n) {
  if (refToks.length < n || candToks.length < n) {
    return { precision: 0, recall: 0, f1: 0, overlap: 0 };
  }
  const refCounts = new Map();
  const refTotal = refToks.length - n + 1;
  const candTotal = candToks.length - n + 1;
  for (let i = 0; i < refTotal; i += 1) {
    const gram = refToks.slice(i, i + n).join('\u0001');
    refCounts.set(gram, (refCounts.get(gram) || 0) + 1);
  }
  let overlap = 0;
  for (let i = 0; i < candTotal; i += 1) {
    const gram = candToks.slice(i, i + n).join('\u0001');
    const rem = refCounts.get(gram) || 0;
    if (rem > 0) {
      overlap += 1;
      refCounts.set(gram, rem - 1);
    }
  }
  const precision = overlap / candTotal;
  const recall = overlap / refTotal;
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  return {
    precision: Number(precision.toFixed(4)),
    recall: Number(recall.toFixed(4)),
    f1: Number(f1.toFixed(4)),
    overlap,
  };
}

function computeRougeL(refToks, candToks) {
  const m = refToks.length;
  const n = candToks.length;
  if (!m || !n) return { precision: 0, recall: 0, f1: 0, lcs: 0 };
  let prev = new Int32Array(n + 1);
  let curr = new Int32Array(n + 1);
  for (let i = 1; i <= m; i += 1) {
    curr.fill(0);
    for (let j = 1; j <= n; j += 1) {
      if (refToks[i - 1] === candToks[j - 1]) {
        curr[j] = prev[j - 1] + 1;
      } else {
        curr[j] = prev[j] >= curr[j - 1] ? prev[j] : curr[j - 1];
      }
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  const lcs = prev[n];
  const precision = lcs / n;
  const recall = lcs / m;
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  return {
    precision: Number(precision.toFixed(4)),
    recall: Number(recall.toFixed(4)),
    f1: Number(f1.toFixed(4)),
    lcs,
  };
}

function interpretKappa(k) {
  if (k < 0) return 'Poor (Less than chance)';
  if (k <= 0.2) return 'Slight';
  if (k <= 0.4) return 'Fair';
  if (k <= 0.6) return 'Moderate';
  if (k <= 0.8) return 'Substantial';
  return 'Almost Perfect';
}

/**
 * 55 (Tool #57). Computes order-invariant Bradley-Terry MLE + Elo leaderboards from pairwise
 * LLM arena matches, OR ROUGE-1/2/L overlap scores, OR Cohen's Kappa inter-annotator agreement,
 * emitting Markdown tables and XML-escaped safe SVG bar charts.
 */
export function computeBradleyTerryRougeAndKappa(inputSpec, mode = 'auto') {
  const raw = String(inputSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const reqMode = ['auto', 'arena', 'rouge', 'kappa'].includes(String(mode).toLowerCase())
    ? String(mode).toLowerCase()
    : 'auto';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste pairwise LLM arena matches (JSONL/CSV), reference & candidate text for ROUGE-1/2/L, or two rater arrays for Cohen Kappa.',
      mode: reqMode,
      leaderboard: [],
      rouge: null,
      kappa: null,
      svg: '',
      markdownReport: '',
    };
  }

  let detectedMode = reqMode;
  if (detectedMode === 'auto') {
    if (/(?:^|\n)\s*(?:reference|ref)\s*[:=]/i.test(raw) && /(?:^|\n)\s*(?:candidate|pred|prediction|hypothesis)\s*[:=]/i.test(raw)) {
      detectedMode = 'rouge';
    } else if (/(?:^|\n)\s*rater\s*[_ ]?[a1]\s*[:=]/i.test(raw) || /^rater[_ ]?[a1]\s*,\s*rater[_ ]?[b2]/im.test(raw)) {
      detectedMode = 'kappa';
    } else {
      const tryMatches = parseArenaMatches(raw);
      if (tryMatches.length >= 1) detectedMode = 'arena';
      else if (raw.split('\n').filter((l) => l.includes(',')).length >= 2) detectedMode = 'kappa';
      else detectedMode = 'rouge';
    }
  }

  if (detectedMode === 'arena') {
    const matches = parseArenaMatches(raw);
    if (!matches.length) {
      return {
        ok: false,
        error: 'No valid pairwise matches parsed. Use JSONL ({"model_a":"A","model_b":"B","winner":"a"}), CSV (model_a,model_b,winner), or "ModelA > ModelB".',
        mode: 'arena',
        leaderboard: [],
        rouge: null,
        kappa: null,
        svg: '',
        markdownReport: '',
      };
    }

    const baseRows = fitOrderInvariantBradleyTerry(matches);
    const sortedForBoot = [...matches].sort((x, y) =>
      `${x.modelA}|${x.modelB}|${x.winner}`.localeCompare(`${y.modelA}|${y.modelB}|${y.winner}`)
    );
    const rng = mulberry32(42);
    const bootMap = new Map(baseRows.map((r) => [r.model, []]));
    const bootRuns = 120;
    for (let b = 0; b < bootRuns; b += 1) {
      const sample = new Array(sortedForBoot.length);
      for (let k = 0; k < sortedForBoot.length; k += 1) {
        sample[k] = sortedForBoot[Math.floor(rng() * sortedForBoot.length)];
      }
      const res = fitOrderInvariantBradleyTerry(sample);
      for (const row of res) {
        if (bootMap.has(row.model)) bootMap.get(row.model).push(row.elo);
      }
    }

    const leaderboard = baseRows
      .map((row) => {
        const samples = (bootMap.get(row.model) || [row.elo]).sort((a, b) => a - b);
        const ciLow = Number(sortedQuantile(samples, 0.025).toFixed(1));
        const ciHigh = Number(sortedQuantile(samples, 0.975).toFixed(1));
        return { ...row, ciLow, ciHigh };
      })
      .sort((a, b) => b.elo - a.elo || a.model.localeCompare(b.model))
      .map((row, idx) => ({ rank: idx + 1, ...row }));

    const minElo = Math.min(...leaderboard.map((r) => r.elo)) - 40;
    const maxElo = Math.max(...leaderboard.map((r) => r.elo)) + 20;
    const svg = renderHorizontalBarChartSvg(
      `Order-Invariant Bradley-Terry Elo Leaderboard (${matches.length} Matches)`,
      leaderboard.map((r) => ({
        label: `#${r.rank} ${r.model}`,
        value: r.elo,
        barMin: minElo,
        barMax: maxElo,
        displayValue: `${r.elo} (${r.winRatePct}%)`,
      })),
      `Bradley-Terry MLE (permutation-invariant) · ${leaderboard.length} models · 95% bootstrap CI (seed=42)`
    );

    const markdownReport = [
      `### Bradley-Terry MLE & Elo Arena Leaderboard (${matches.length} Pairwise Matches)`,
      '',
      '| Rank | Model | BT Elo | 95% Bootstrap CI | Matches | W-L-T | Win Rate |',
      '| :---: | --- | ---: | :---: | :---: | :---: | ---: |',
      ...leaderboard.map(
        (r) =>
          `| **#${r.rank}** | ${escapeMdCell(r.model)} | **${r.elo}** | [${r.ciLow}, ${r.ciHigh}] | ${r.matches} | ${r.wins}-${r.losses}-${r.ties} | ${r.winRatePct}% |`
      ),
    ].join('\n');

    return {
      ok: true,
      error: '',
      mode: 'arena',
      matchCount: matches.length,
      leaderboard,
      rouge: null,
      kappa: null,
      svg,
      markdownReport,
    };
  }

  if (detectedMode === 'rouge') {
    let reference = '';
    let candidate = '';
    if (raw.startsWith('{')) {
      try {
        const obj = JSON.parse(raw);
        reference = String(obj.reference ?? obj.ref ?? '').trim();
        candidate = String(obj.candidate ?? obj.prediction ?? obj.hypothesis ?? '').trim();
      } catch {
        // fallback below
      }
    }
    if (!reference || !candidate) {
      let curKey = null;
      const buf = { reference: [], candidate: [] };
      for (const line of raw.split('\n')) {
        const refM = line.match(/^\s*(?:reference|ref|gold)\s*[:=]\s*(.*)$/i);
        const candM = line.match(/^\s*(?:candidate|pred|prediction|hypothesis|output)\s*[:=]\s*(.*)$/i);
        if (refM) {
          curKey = 'reference';
          if (refM[1].trim()) buf.reference.push(refM[1].trim());
        } else if (candM) {
          curKey = 'candidate';
          if (candM[1].trim()) buf.candidate.push(candM[1].trim());
        } else if (curKey && line.trim()) {
          buf[curKey].push(line.trim());
        }
      }
      reference = reference || buf.reference.join(' ').trim();
      candidate = candidate || buf.candidate.join(' ').trim();
    }

    if (!reference || !candidate) {
      return {
        ok: false,
        error: 'Provide both "reference: ..." and "candidate: ..." lines to compute ROUGE-1, ROUGE-2, and ROUGE-L.',
        mode: 'rouge',
        leaderboard: [],
        rouge: null,
        kappa: null,
        svg: '',
        markdownReport: '',
      };
    }

    const refToks = tokenizeRougeText(reference);
    const candToks = tokenizeRougeText(candidate);
    const rouge1 = computeRougeN(refToks, candToks, 1);
    const rouge2 = computeRougeN(refToks, candToks, 2);
    const rougeL = computeRougeL(refToks, candToks);
    const exactMatch = refToks.join(' ') === candToks.join(' ') ? 1 : 0;

    const rouge = {
      refTokenCount: refToks.length,
      candTokenCount: candToks.length,
      exactMatch,
      rouge1,
      rouge2,
      rougeL,
    };

    const svg = renderHorizontalBarChartSvg(
      'ROUGE-1 / ROUGE-2 / ROUGE-L F1 Evaluation',
      [
        { label: 'ROUGE-1 F1', value: Number((rouge1.f1 * 100).toFixed(2)), barMin: 0, barMax: 100, displayValue: `${(rouge1.f1 * 100).toFixed(2)}%`, color: '#38bdf8' },
        { label: 'ROUGE-2 F1', value: Number((rouge2.f1 * 100).toFixed(2)), barMin: 0, barMax: 100, displayValue: `${(rouge2.f1 * 100).toFixed(2)}%`, color: '#818cf8' },
        { label: 'ROUGE-L F1', value: Number((rougeL.f1 * 100).toFixed(2)), barMin: 0, barMax: 100, displayValue: `${(rougeL.f1 * 100).toFixed(2)}%`, color: '#34d399' },
      ],
      `Reference=${refToks.length} tokens · Candidate=${candToks.length} tokens · LCS=${rougeL.lcs} · Exact Match=${exactMatch}`
    );

    const markdownReport = [
      '### ROUGE-1 / ROUGE-2 / ROUGE-L Summary',
      `- **Tokens**: Reference = ${refToks.length}, Candidate = ${candToks.length}, Exact Match = ${exactMatch}`,
      '',
      '| Metric | Precision | Recall | F1 Score | Overlap / LCS |',
      '| --- | ---: | ---: | ---: | :---: |',
      `| **ROUGE-1** | ${(rouge1.precision * 100).toFixed(2)}% | ${(rouge1.recall * 100).toFixed(2)}% | **${(rouge1.f1 * 100).toFixed(2)}%** | ${rouge1.overlap} |`,
      `| **ROUGE-2** | ${(rouge2.precision * 100).toFixed(2)}% | ${(rouge2.recall * 100).toFixed(2)}% | **${(rouge2.f1 * 100).toFixed(2)}%** | ${rouge2.overlap} |`,
      `| **ROUGE-L** | ${(rougeL.precision * 100).toFixed(2)}% | ${(rougeL.recall * 100).toFixed(2)}% | **${(rougeL.f1 * 100).toFixed(2)}%** | ${rougeL.lcs} |`,
    ].join('\n');

    return {
      ok: true,
      error: '',
      mode: 'rouge',
      leaderboard: [],
      rouge,
      kappa: null,
      svg,
      markdownReport,
    };
  }

  let raterA = [];
  let raterB = [];

  if (raw.startsWith('{')) {
    try {
      const obj = JSON.parse(raw);
      if (Array.isArray(obj.raterA) && Array.isArray(obj.raterB)) {
        raterA = obj.raterA.map(String);
        raterB = obj.raterB.map(String);
      }
    } catch {
      // fall through
    }
  }

  if (!raterA.length) {
    const lineA = raw.match(/^\s*rater\s*[_ ]?[a1]\s*[:=]\s*(.+)$/im);
    const lineB = raw.match(/^\s*rater\s*[_ ]?[b2]\s*[:=]\s*(.+)$/im);
    if (lineA && lineB) {
      raterA = lineA[1].split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);
      raterB = lineB[1].split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);
    } else {
      for (const line of raw.split('\n').map((l) => l.trim()).filter(Boolean)) {
        const parts = line.includes('\t') ? line.split('\t').map((s) => s.trim()) : line.split(',').map((s) => s.trim());
        if (parts.length >= 2) {
          if (/^rater/i.test(parts[0]) && /^rater/i.test(parts[1])) continue;
          raterA.push(parts[0]);
          raterB.push(parts[1]);
        }
      }
    }
  }

  const pairCount = Math.min(raterA.length, raterB.length);
  if (pairCount < 2) {
    return {
      ok: false,
      error: 'Provide at least 2 paired annotations (e.g. "raterA: Pos, Neg, Pos" and "raterB: Pos, Neg, Neg", or 2-column CSV).',
      mode: 'kappa',
      leaderboard: [],
      rouge: null,
      kappa: null,
      svg: '',
      markdownReport: '',
    };
  }

  const labels = [...new Set([...raterA.slice(0, pairCount), ...raterB.slice(0, pairCount)])].sort();
  const labelIdx = new Map(labels.map((l, idx) => [l, idx]));
  const kDim = labels.length;
  const matrix = Array.from({ length: kDim }, () => new Array(kDim).fill(0));
  const rowTotals = new Array(kDim).fill(0);
  const colTotals = new Array(kDim).fill(0);
  let agreeCount = 0;

  for (let i = 0; i < pairCount; i += 1) {
    const r = labelIdx.get(raterA[i]);
    const c = labelIdx.get(raterB[i]);
    matrix[r][c] += 1;
    rowTotals[r] += 1;
    colTotals[c] += 1;
    if (r === c) agreeCount += 1;
  }

  const po = agreeCount / pairCount;
  let pe = 0;
  for (let i = 0; i < kDim; i += 1) {
    pe += (rowTotals[i] / pairCount) * (colTotals[i] / pairCount);
  }
  const kappaVal = Math.abs(1 - pe) < 1e-12 ? (po === 1 ? 1 : 0) : (po - pe) / (1 - pe);
  const interpretation = interpretKappa(kappaVal);

  const kappa = {
    pairCount,
    agreeCount,
    observedAgreement: Number(po.toFixed(4)),
    expectedAgreement: Number(pe.toFixed(4)),
    kappa: Number(kappaVal.toFixed(4)),
    interpretation,
    labels,
    matrix,
  };

  const svg = renderHorizontalBarChartSvg(
    `Cohen's Kappa Inter-Annotator Agreement (κ = ${kappa.kappa})`,
    [
      { label: 'Observed (Po)', value: Number((po * 100).toFixed(2)), barMin: 0, barMax: 100, displayValue: `${(po * 100).toFixed(2)}%`, color: '#38bdf8' },
      { label: 'Chance (Pe)', value: Number((pe * 100).toFixed(2)), barMin: 0, barMax: 100, displayValue: `${(pe * 100).toFixed(2)}%`, color: '#94a3b8' },
      { label: "Cohen's Kappa", value: Math.max(0, Number((kappaVal * 100).toFixed(2))), barMin: 0, barMax: 100, displayValue: `${kappa.kappa} (${interpretation})`, color: '#34d399' },
    ],
    `${pairCount} paired items · ${agreeCount} exact agreements · ${labels.length} label classes`
  );

  const confHeader = `| Rater A \\ Rater B | ${labels.map(escapeMdCell).join(' | ')} |`;
  const confSep = `| --- | ${labels.map(() => ':---:').join(' | ')} |`;
  const confRows = labels.map((lbl, r) => `| **${escapeMdCell(lbl)}** | ${matrix[r].join(' | ')} |`);

  const markdownReport = [
    "### Cohen's Kappa Inter-Annotator Agreement",
    `- **Items**: ${pairCount} · **Exact Agreements**: ${agreeCount} (${(po * 100).toFixed(2)}%)`,
    `- **Expected Chance Agreement ($P_e$)**: ${(pe * 100).toFixed(2)}%`,
    `- **Cohen's Kappa ($\\kappa$)**: **${kappa.kappa}** — *${interpretation}*`,
    '',
    '#### Confusion Matrix',
    confHeader,
    confSep,
    ...confRows,
  ].join('\n');

  return {
    ok: true,
    error: '',
    mode: 'kappa',
    leaderboard: [],
    rouge: null,
    kappa,
    svg,
    markdownReport,
  };
}

// ============================================================================
// 56 (Tool #58). Overflow-Safe M/M/c Erlang-C Queueing & SRE SLO Burn-Rate
// ============================================================================

function computeOverflowSafeErlangC(a, c) {
  const rho = a / c;
  if (rho >= 1) return 1;
  if (a <= 0) return 0;

  const logFact = new Float64Array(c + 1);
  logFact[0] = 0;
  for (let k = 1; k <= c; k += 1) {
    logFact[k] = logFact[k - 1] + Math.log(k);
  }
  const logA = Math.log(a);
  const logTerms = new Float64Array(c);
  let maxLog = -Infinity;
  for (let k = 0; k < c; k += 1) {
    const lt = k * logA - logFact[k];
    logTerms[k] = lt;
    if (lt > maxLog) maxLog = lt;
  }
  const logTail = c * logA - logFact[c] - Math.log(1 - rho);
  if (logTail > maxLog) maxLog = logTail;

  let headSum = 0;
  for (let k = 0; k < c; k += 1) {
    headSum += Math.exp(logTerms[k] - maxLog);
  }
  const tailVal = Math.exp(logTail - maxLog);
  return tailVal / (headSum + tailVal);
}

function mmcSojournSurvival(tSec, mu, c, lambda, erlangC) {
  if (tSec <= 0) return 1;
  const alpha = c * mu - lambda;
  const expMu = Math.exp(-mu * tSec);
  if (erlangC <= 1e-15) return expMu;
  let condWaitSurv;
  if (Math.abs(alpha - mu) < 1e-9) {
    condWaitSurv = (1 + mu * tSec) * expMu;
  } else {
    const expAlpha = Math.exp(-alpha * tSec);
    condWaitSurv = (mu * expAlpha - alpha * expMu) / (mu - alpha);
  }
  return Math.max(0, Math.min(1, (1 - erlangC) * expMu + erlangC * condWaitSurv));
}

function mmcSojournQuantileMs(q, mu, c, lambda, erlangC) {
  const targetSurv = 1 - q;
  let lo = 0;
  let hi = 1 / mu;
  while (mmcSojournSurvival(hi, mu, c, lambda, erlangC) > targetSurv && hi < 1e6) {
    hi *= 2;
  }
  for (let iter = 0; iter < 64; iter += 1) {
    const mid = (lo + hi) / 2;
    if (mmcSojournSurvival(mid, mu, c, lambda, erlangC) > targetSurv) lo = mid;
    else hi = mid;
  }
  return Number((((lo + hi) / 2) * 1000).toFixed(2));
}

/**
 * 56 (Tool #58). Computes Little's Law (L = λW), overflow-safe M/M/c Erlang-C queueing
 * probability and exact p50/p95/p99 response latencies, plus Google SRE multi-window
 * SLO burn-rate (14.4x / 6x / 1x) error budgets and Prometheus alerting YAML.
 */
export function calculateErlangCQueueingAndSloBurn(inputSpec) {
  const raw = String(inputSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter arrivalRate (req/s), serviceTimeMs (ms), servers (c), and sloTarget (e.g. 99.9%).',
      queueing: null,
      slo: null,
      prometheusYaml: '',
      markdownReport: '',
    };
  }

  let lambda = 120;
  let serviceTimeMs = 25;
  let explicitMu = null;
  let servers = 4;
  let sloTargetRaw = 99.9;
  let windowDays = 30;
  let serviceName = 'checkout-api';

  const applyKv = (kRaw, vRaw) => {
    const k = String(kRaw).toLowerCase().replace(/[\s_-]+/g, '');
    const vStr = String(vRaw).trim();
    const num = parseFloat(vStr.replace(/%$/, ''));
    if (k === 'arrivalrate' || k === 'lambda' || k === 'qps' || k === 'rps') {
      if (Number.isFinite(num) && num > 0) lambda = num;
    } else if (k === 'servicetimems' || k === 'avgservicems' || k === 'servicems' || k === 'latencyms') {
      if (Number.isFinite(num) && num > 0) serviceTimeMs = num;
    } else if (k === 'servicerate' || k === 'mu') {
      if (Number.isFinite(num) && num > 0) explicitMu = num;
    } else if (k === 'servers' || k === 'workers' || k === 'replicas' || k === 'c') {
      if (Number.isFinite(num) && num >= 1) servers = Math.min(5000, Math.round(num));
    } else if (k === 'slotarget' || k === 'slo' || k === 'availability') {
      if (Number.isFinite(num) && num > 0) sloTargetRaw = num;
    } else if (k === 'windowdays' || k === 'window' || k === 'days') {
      if (Number.isFinite(num) && num >= 1) windowDays = num;
    } else if (k === 'service' || k === 'servicename' || k === 'name') {
      const cleaned = vStr.replace(/[^A-Za-z0-9_-]/g, '-').replace(/^-+|-+$/g, '');
      if (cleaned) serviceName = cleaned;
    }
  };

  if (raw.startsWith('{')) {
    try {
      const obj = JSON.parse(raw);
      for (const [k, v] of Object.entries(obj)) applyKv(k, v);
    } catch {
      return {
        ok: false,
        error: 'Invalid JSON input. Provide key: value lines or valid JSON.',
        queueing: null,
        slo: null,
        prometheusYaml: '',
        markdownReport: '',
      };
    }
  } else {
    for (const line of raw.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))) {
      const m = line.match(/^([A-Za-z0-9_ -]+)\s*[:=]\s*(.+)$/);
      if (m) applyKv(m[1], m[2]);
    }
  }

  const mu = explicitMu !== null ? explicitMu : 1000 / serviceTimeMs;
  const meanServiceMs = 1000 / mu;
  const offeredLoadErlangs = lambda / mu;
  const utilization = offeredLoadErlangs / servers;
  const minStableServers = Math.floor(offeredLoadErlangs) + 1;
  const stable = utilization < 1;

  let queueing;
  if (stable) {
    const erlangC = computeOverflowSafeErlangC(offeredLoadErlangs, servers);
    const wqSec = erlangC / (servers * mu - lambda);
    const wSec = wqSec + 1 / mu;
    const lq = lambda * wqSec;
    const l = lambda * wSec;
    const p50Ms = mmcSojournQuantileMs(0.5, mu, servers, lambda, erlangC);
    const p95Ms = mmcSojournQuantileMs(0.95, mu, servers, lambda, erlangC);
    const p99Ms = mmcSojournQuantileMs(0.99, mu, servers, lambda, erlangC);

    queueing = {
      stable: true,
      lambda: Number(lambda.toFixed(4)),
      mu: Number(mu.toFixed(4)),
      serviceTimeMs: Number(meanServiceMs.toFixed(3)),
      servers,
      minStableServers,
      offeredLoadErlangs: Number(offeredLoadErlangs.toFixed(4)),
      utilization: Number(utilization.toFixed(6)),
      utilizationPct: Number((utilization * 100).toFixed(2)),
      erlangC: Number(erlangC.toFixed(6)),
      queueProbabilityPct: Number((erlangC * 100).toFixed(2)),
      wqMs: Number((wqSec * 1000).toFixed(2)),
      wMs: Number((wSec * 1000).toFixed(2)),
      lq: Number(lq.toFixed(4)),
      l: Number(l.toFixed(4)),
      littlesLawResidual: Number(Math.abs(l - lambda * wSec).toFixed(10)),
      p50Ms,
      p95Ms,
      p99Ms,
    };
  } else {
    queueing = {
      stable: false,
      lambda: Number(lambda.toFixed(4)),
      mu: Number(mu.toFixed(4)),
      serviceTimeMs: Number(meanServiceMs.toFixed(3)),
      servers,
      minStableServers,
      offeredLoadErlangs: Number(offeredLoadErlangs.toFixed(4)),
      utilization: Number(utilization.toFixed(6)),
      utilizationPct: Number((utilization * 100).toFixed(2)),
      erlangC: 1,
      queueProbabilityPct: 100,
      wqMs: Infinity,
      wMs: Infinity,
      lq: Infinity,
      l: Infinity,
      littlesLawResidual: 0,
      p50Ms: Infinity,
      p95Ms: Infinity,
      p99Ms: Infinity,
    };
  }

  const sloFraction = sloTargetRaw > 1 ? sloTargetRaw / 100 : sloTargetRaw;
  const clampedSlo = Math.max(0.5, Math.min(0.999999, sloFraction));
  const errorBudgetFraction = 1 - clampedSlo;
  const windowMinutes = windowDays * 24 * 60;
  const windowHours = windowDays * 24;
  const errorBudgetMinutes = windowMinutes * errorBudgetFraction;
  const totalWindowRequests = Math.round(lambda * windowDays * 86400);
  const errorBudgetRequests = Math.floor(totalWindowRequests * errorBudgetFraction);

  const burnTiers = [
    {
      name: 'CriticalFastBurn',
      burnRate: 14.4,
      severity: 'page',
      longWindow: '1h',
      shortWindow: '5m',
      budgetConsumedPct: Number(((14.4 * (1 / windowHours)) * 100).toFixed(2)),
      timeToExhaustHours: Number((windowHours / 14.4).toFixed(2)),
      errorRateThreshold: Number((14.4 * errorBudgetFraction).toExponential(4)),
      errorRateThresholdPct: Number((14.4 * errorBudgetFraction * 100).toFixed(4)),
    },
    {
      name: 'HighMediumBurn',
      burnRate: 6,
      severity: 'page',
      longWindow: '6h',
      shortWindow: '30m',
      budgetConsumedPct: Number(((6 * (6 / windowHours)) * 100).toFixed(2)),
      timeToExhaustHours: Number((windowHours / 6).toFixed(2)),
      errorRateThreshold: Number((6 * errorBudgetFraction).toExponential(4)),
      errorRateThresholdPct: Number((6 * errorBudgetFraction * 100).toFixed(4)),
    },
    {
      name: 'SlowBudgetDrain',
      burnRate: 1,
      severity: 'ticket',
      longWindow: '3d',
      shortWindow: '6h',
      budgetConsumedPct: Number(((1 * (72 / windowHours)) * 100).toFixed(2)),
      timeToExhaustHours: Number((windowHours / 1).toFixed(2)),
      errorRateThreshold: Number((1 * errorBudgetFraction).toExponential(4)),
      errorRateThresholdPct: Number((1 * errorBudgetFraction * 100).toFixed(4)),
    },
  ];

  const slo = {
    serviceName,
    sloTargetPct: Number((clampedSlo * 100).toFixed(4)),
    errorBudgetFraction: Number(errorBudgetFraction.toFixed(8)),
    windowDays,
    errorBudgetMinutes: Number(errorBudgetMinutes.toFixed(2)),
    totalWindowRequests,
    errorBudgetRequests,
    burnTiers,
  };

  const pascalSvc = serviceName
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join('');

  const prometheusYaml = [
    'groups:',
    `  - name: ${serviceName}-slo-burn-rate`,
    '    rules:',
    ...burnTiers.flatMap((tier) => {
      const expr = `(job:http_errors:rate${tier.longWindow}{service="${serviceName}"} > (${tier.burnRate} * ${errorBudgetFraction.toFixed(6)}) and job:http_errors:rate${tier.shortWindow}{service="${serviceName}"} > (${tier.burnRate} * ${errorBudgetFraction.toFixed(6)}))`;
      return [
        `      - alert: ${pascalSvc}${tier.name}`,
        `        expr: ${expr}`,
        `        for: ${tier.shortWindow === '5m' ? '2m' : tier.shortWindow === '30m' ? '15m' : '1h'}`,
        '        labels:',
        `          severity: ${tier.severity}`,
        `          service: ${serviceName}`,
        `          burn_rate: "${tier.burnRate}x"`,
        '        annotations:',
        `          summary: "${serviceName} burning SLO budget at ${tier.burnRate}x (${tier.longWindow}/${tier.shortWindow})"`,
        `          description: "Error rate exceeded ${tier.errorRateThresholdPct}% threshold; full ${windowDays}d budget exhausts in ${tier.timeToExhaustHours}h."`,
      ];
    }),
  ].join('\n');

  const markdownReport = [
    `### M/M/${servers} Erlang-C Queueing & Little's Law (L = λW)`,
    queueing.stable
      ? [
          `- **Arrival Rate ($\\lambda$)**: ${queueing.lambda} req/s · **Per-Server Rate ($\\mu$)**: ${queueing.mu} req/s (${queueing.serviceTimeMs} ms/req) · **Servers ($c$)**: ${servers}`,
          `- **Traffic Intensity ($a$)**: ${queueing.offeredLoadErlangs} Erlangs · **Utilization ($\\rho$)**: **${queueing.utilizationPct}%** (Stable; min servers = ${minStableServers})`,
          `- **Erlang-C Wait Probability ($P_{wait}$)**: **${queueing.queueProbabilityPct}%**`,
          `- **Mean Latency**: Wait $W_q$ = **${queueing.wqMs} ms** · Total $W$ = **${queueing.wMs} ms**`,
          `- **Little's Law ($L = \\lambda W$)**: Queue $L_q$ = ${queueing.lq} · Total in System $L$ = **${queueing.l}**`,
          `- **Tail Latencies**: **p50 = ${queueing.p50Ms} ms** · **p95 = ${queueing.p95Ms} ms** · **p99 = ${queueing.p99Ms} ms**`,
        ].join('\n')
      : `- **UNSTABLE QUEUE ($\\rho = ${queueing.utilizationPct}\\% \\ge 100\\%$)**: Offered load ${queueing.offeredLoadErlangs} Erlangs exceeds ${servers} servers. Scale to at least **c = ${minStableServers} servers** to stabilize queue latency.`,
    '',
    `### Google SRE Multi-Window SLO Burn-Rate (${slo.sloTargetPct}% over ${windowDays}d)`,
    `- **Error Budget**: **${slo.errorBudgetMinutes} min** downtime equivalent · **${slo.errorBudgetRequests.toLocaleString('en-US')}** allowed failed requests`,
    '',
    '| Burn Tier | Burn Rate | Windows (Long / Short) | Severity | Error Threshold | Budget Exhaustion |',
    '| --- | :---: | :---: | :---: | ---: | ---: |',
    ...burnTiers.map(
      (t) =>
        `| ${t.name} | **${t.burnRate}x** | ${t.longWindow} / ${t.shortWindow} | ${t.severity.toUpperCase()} | ${t.errorRateThresholdPct}% | ${t.timeToExhaustHours}h |`
    ),
  ].join('\n');

  return {
    ok: true,
    error: '',
    queueing,
    slo,
    prometheusYaml,
    markdownReport,
  };
}

// ============================================================================
// 57 (Tool #59). RFC-Safe QA Form Fixture Generator & Playwright Locator Studio
// ============================================================================

function computeLuhnCheckDigit(digitsWithoutCheck) {
  let sum = 0;
  let shouldDouble = true;
  for (let i = digitsWithoutCheck.length - 1; i >= 0; i -= 1) {
    let d = digitsWithoutCheck.charCodeAt(i) - 48;
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return (10 - (sum % 10)) % 10;
}

function generateIso7812TestCard(rng) {
  let prefix = '9900';
  for (let i = 0; i < 11; i += 1) {
    prefix += String(Math.floor(rng() * 10));
  }
  const check = computeLuhnCheckDigit(prefix);
  const full = prefix + String(check);
  return `${full.slice(0, 4)}-${full.slice(4, 8)}-${full.slice(8, 12)}-${full.slice(12, 16)}`;
}

function classifyFormControlKind(ctrl) {
  const hay = `${ctrl.autocomplete || ''} ${ctrl.name || ''} ${ctrl.id || ''} ${ctrl.label || ''} ${ctrl.placeholder || ''}`.toLowerCase();
  const type = (ctrl.inputType || '').toLowerCase();
  if (ctrl.tag === 'select') return 'select';
  if (ctrl.tag === 'textarea') return 'textarea';
  if (type === 'checkbox') return 'checkbox';
  if (type === 'radio') return 'radio';
  if (type === 'email' || /\be-?mail\b/.test(hay)) return 'email';
  if (type === 'tel' || /\b(?:phone|tel|mobile|cell)\b/.test(hay)) return 'phone';
  if (/\b(?:cc-number|card[-_ ]?num|credit[-_ ]?card|test[-_ ]?card|pan)\b/.test(hay)) return 'card';
  if (/\b(?:cc-exp|expir|exp[-_ ]?date)\b/.test(hay)) return 'cardExpiry';
  if (/\b(?:cc-csc|cvv|cvc|security[-_ ]?code)\b/.test(hay)) return 'cardCsc';
  if (type === 'password' || /\bpass(?:word|wd)?\b/.test(hay)) return 'password';
  if (type === 'url' || /\b(?:url|website|homepage)\b/.test(hay)) return 'url';
  if (type === 'date' || /\b(?:dob|birth|date)\b/.test(hay)) return 'date';
  if (type === 'number' || /\b(?:qty|quantity|age|amount|price|count)\b/.test(hay)) return 'number';
  if (/\b(?:given-name|first[-_ ]?name|fname)\b/.test(hay)) return 'firstName';
  if (/\b(?:family-name|last[-_ ]?name|lname|surname)\b/.test(hay)) return 'lastName';
  if (/\b(?:full[-_ ]?name|name)\b/.test(hay) && !/\buser/.test(hay)) return 'fullName';
  if (/\b(?:user[-_ ]?name|handle|login)\b/.test(hay)) return 'username';
  if (/\b(?:postal|zip|postcode)\b/.test(hay)) return 'postalCode';
  if (/\b(?:street|address|addr)\b/.test(hay)) return 'address';
  if (/\bcity\b/.test(hay)) return 'city';
  if (/\b(?:ip|ipv4)\b/.test(hay)) return 'ip';
  return 'text';
}

function generateRfcSafeValueForControl(ctrl, kind, rng, persona) {
  const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn'];
  const lastNames = ['Chen', 'Patel', 'Kim', 'Rivera', 'Nakamura', 'Brooks', 'Hayes', 'Lin'];
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const randInt = (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));

  const fn = pick(firstNames);
  const ln = pick(lastNames);
  const numTag = randInt(10, 99);

  if (kind === 'select') {
    const validOpts = (ctrl.options || []).filter((o) => o.value !== '');
    if (validOpts.length) return validOpts[Math.floor(rng() * validOpts.length)].value;
    return 'option-1';
  }
  if (kind === 'checkbox' || kind === 'radio') return true;
  if (kind === 'email') return `${fn.toLowerCase()}.${ln.toLowerCase()}.${numTag}@example.com`;
  if (kind === 'phone') return `+1-555-01${String(randInt(0, 99)).padStart(2, '0')}`;
  if (kind === 'card') return generateIso7812TestCard(rng);
  if (kind === 'cardExpiry') return `${String(randInt(1, 12)).padStart(2, '0')}/29`;
  if (kind === 'cardCsc') return String(randInt(100, 999));
  if (kind === 'password') return ['Synthetic', 'Qa!', String(randInt(1000, 9999))].join('');
  if (kind === 'url') return `https://example.com/qa/${fn.toLowerCase()}-${numTag}`;
  if (kind === 'ip') return `198.51.100.${randInt(10, 240)}`;
  if (kind === 'date') return `2026-${String(randInt(1, 12)).padStart(2, '0')}-${String(randInt(1, 28)).padStart(2, '0')}`;
  if (kind === 'number') return String(randInt(1, 50));
  if (kind === 'firstName') return persona === 'edge' ? `${fn}-O'Brien` : fn;
  if (kind === 'lastName') return ln;
  if (kind === 'fullName') return `${fn} ${ln}`;
  if (kind === 'username') return `${fn.toLowerCase()}_${ln.toLowerCase()}_${numTag}`;
  if (kind === 'postalCode') return `94${randInt(100, 199)}`;
  if (kind === 'address') return `${randInt(100, 999)} Example Testing Ave`;
  if (kind === 'city') return 'Testville';
  if (kind === 'textarea') return `Deterministic QA fixture note (RFC-2606 safe) #${numTag}.`;
  return persona === 'edge' ? `QA-Edge_${'x'.repeat(24)}_${numTag}` : `QA Fixture ${numTag}`;
}

function escapeSingleQuotedTs(str) {
  return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function buildPriorityPlaywrightLocator(ctrl) {
  if (ctrl.testId) {
    return {
      tier: 1,
      strategy: 'getByTestId',
      locator: `page.getByTestId('${escapeSingleQuotedTs(ctrl.testId)}')`,
    };
  }
  if (ctrl.label) {
    return {
      tier: 2,
      strategy: 'getByLabel',
      locator: `page.getByLabel('${escapeSingleQuotedTs(ctrl.label)}')`,
    };
  }
  if (ctrl.placeholder) {
    return {
      tier: 3,
      strategy: 'getByPlaceholder',
      locator: `page.getByPlaceholder('${escapeSingleQuotedTs(ctrl.placeholder)}')`,
    };
  }
  if (ctrl.id) {
    return {
      tier: 4,
      strategy: 'cssId',
      locator: `page.locator('#${escapeSingleQuotedTs(ctrl.id)}')`,
    };
  }
  if (ctrl.name) {
    return {
      tier: 4,
      strategy: 'cssName',
      locator: `page.locator('${ctrl.tag}[name="${escapeSingleQuotedTs(ctrl.name)}"]')`,
    };
  }
  return {
    tier: 5,
    strategy: 'cssFallback',
    locator: `page.locator('${ctrl.tag}').nth(${ctrl.index})`,
  };
}

/**
 * 57 (Tool #59). Extracts <input>/<select>/<textarea> controls from HTML forms, audits missing
 * <label> / WCAG 1.3.5 autocomplete / duplicate IDs / weak types, generates Mulberry32 RFC-safe
 * synthetic QA fixtures (@example.com, +1-555-01xx, ISO-7812 9900 Luhn cards), and emits
 * stability-ranked Playwright .spec.ts locators.
 */
export function generateRfcSafeQaFormFixturesAndLocators(htmlOrSpec, options = {}) {
  const raw = String(htmlOrSpec ?? '').trim();
  const seed = Number.isFinite(Number(options.seed)) ? Number(options.seed) : 1001;
  const persona = options.persona === 'edge' ? 'edge' : 'standard';

  if (!raw) {
    return {
      ok: false,
      error: 'Paste an HTML <form> snippet with <input>, <select>, or <textarea> controls (or comma-separated field names like "email, phone, test_card").',
      seed,
      controls: [],
      audit: { score: 0, grade: 'F', issues: [] },
      fixture: {},
      playwrightSpec: '',
      markdownReport: '',
    };
  }

  let html = raw;
  if (!/<(?:input|select|textarea)\b/i.test(raw)) {
    const names = raw
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    html =
      '<form>\n' +
      names
        .map((n) => {
          const slug = n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'field';
          return `  <label for="${slug}">${escapeHtml(n)}</label>\n  <input id="${slug}" name="${slug}" data-testid="${slug}" type="text" />`;
        })
        .join('\n') +
      '\n</form>';
  }

  const labelsByFor = new Map();
  for (const lm of html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)) {
    const forId = getHtmlAttr(lm[1], 'for');
    const txt = stripTags(lm[2]);
    if (forId && txt) labelsByFor.set(forId, txt);
  }

  const controls = [];
  const controlRe = /<(input)\b([^>]*)\/?>|<(textarea)\b([^>]*)>[\s\S]*?<\/textarea>|<(select)\b([^>]*)>([\s\S]*?)<\/select>/gi;
  let match;
  while ((match = controlRe.exec(html)) !== null) {
    const tag = (match[1] || match[3] || match[5]).toLowerCase();
    const attrs = match[2] || match[4] || match[6] || '';
    const inner = match[7] || '';
    const inputType = tag === 'input' ? (getHtmlAttr(attrs, 'type') || 'text').toLowerCase() : tag;
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(inputType)) continue;

    const id = getHtmlAttr(attrs, 'id') || '';
    const name = getHtmlAttr(attrs, 'name') || '';
    const placeholder = getHtmlAttr(attrs, 'placeholder') || '';
    const autocomplete = getHtmlAttr(attrs, 'autocomplete') || '';
    const ariaLabel = getHtmlAttr(attrs, 'aria-label') || '';
    const ariaLabelledBy = getHtmlAttr(attrs, 'aria-labelledby') || '';
    const testId =
      getHtmlAttr(attrs, 'data-testid') ||
      getHtmlAttr(attrs, 'data-test') ||
      getHtmlAttr(attrs, 'data-cy') ||
      '';
    const required = hasHtmlAttr(attrs, 'required');

    let wrappedLabel = '';
    if (!labelsByFor.has(id)) {
      const before = html.slice(Math.max(0, match.index - 220), match.index);
      const lastOpenLbl = before.lastIndexOf('<label');
      const lastCloseLbl = before.lastIndexOf('</label');
      if (lastOpenLbl !== -1 && lastOpenLbl > lastCloseLbl) {
        const after = html.slice(match.index, Math.min(html.length, match.index + 260));
        const closeIdx = after.indexOf('</label>');
        if (closeIdx !== -1) {
          const fullLbl = before.slice(lastOpenLbl) + after.slice(0, closeIdx);
          wrappedLabel = stripTags(fullLbl);
        }
      }
    }

    const resolvedLabel = (id && labelsByFor.get(id)) || wrappedLabel || ariaLabel || '';
    const hasAccessibleLabel = Boolean(resolvedLabel || ariaLabelledBy);

    const optionsList = [];
    if (tag === 'select') {
      for (const om of inner.matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)) {
        const optText = stripTags(om[2]);
        const optVal = getHtmlAttr(om[1], 'value') ?? optText;
        optionsList.push({ value: optVal, text: optText });
      }
    }

    controls.push({
      index: controls.length,
      tag,
      inputType,
      id,
      name,
      testId,
      label: resolvedLabel,
      hasAccessibleLabel,
      placeholder,
      autocomplete,
      required,
      options: optionsList,
    });
  }

  if (!controls.length) {
    return {
      ok: false,
      error: 'No fillable <input>, <select>, or <textarea> controls found in the HTML snippet.',
      seed,
      controls: [],
      audit: { score: 0, grade: 'F', issues: [] },
      fixture: {},
      playwrightSpec: '',
      markdownReport: '',
    };
  }

  const issues = [];
  const idCounts = new Map();
  for (const c of controls) {
    if (c.id) idCounts.set(c.id, (idCounts.get(c.id) || 0) + 1);
  }

  const rng = mulberry32(seed);
  const fixture = {};
  const enriched = controls.map((c) => {
    const kind = classifyFormControlKind(c);
    const value = generateRfcSafeValueForControl(c, kind, rng, persona);
    const locatorInfo = buildPriorityPlaywrightLocator(c);
    const fieldKey = c.name || c.id || c.testId || `field_${c.index + 1}`;
    fixture[fieldKey] = value;

    const fieldLabelRef = c.id ? `#${c.id}` : c.name ? `[name="${c.name}"]` : `<${c.tag}> #${c.index + 1}`;
    if (!c.hasAccessibleLabel) {
      issues.push({
        code: 'MISSING_LABEL',
        severity: 'HIGH',
        wcag: 'WCAG 2.1 SC 1.3.1 / 3.3.2',
        field: fieldLabelRef,
        message: `${fieldLabelRef} has no associated <label>, wrapping <label>, or aria-label.`,
      });
    }
    const needsAutocomplete = ['email', 'phone', 'firstName', 'lastName', 'fullName', 'username', 'address', 'city', 'postalCode', 'card', 'cardExpiry', 'cardCsc', 'password'].includes(kind);
    if (needsAutocomplete && !c.autocomplete) {
      issues.push({
        code: 'MISSING_AUTOCOMPLETE',
        severity: 'MEDIUM',
        wcag: 'WCAG 2.1 SC 1.3.5',
        field: fieldLabelRef,
        message: `${fieldLabelRef} (${kind}) is missing an explicit autocomplete token.`,
      });
    }
    if (c.id && idCounts.get(c.id) > 1) {
      issues.push({
        code: 'DUPLICATE_ID',
        severity: 'HIGH',
        wcag: 'WCAG 2.1 SC 4.1.1',
        field: fieldLabelRef,
        message: `Duplicate DOM id="${c.id}" breaks <label for> and Playwright #id locators.`,
      });
    }
    if (c.tag === 'input' && c.inputType === 'text' && (kind === 'email' || kind === 'phone' || kind === 'url')) {
      issues.push({
        code: 'WEAK_INPUT_TYPE',
        severity: 'LOW',
        wcag: 'HTML5 Semantics',
        field: fieldLabelRef,
        message: `${fieldLabelRef} uses type="text" instead of semantic type="${kind === 'phone' ? 'tel' : kind}".`,
      });
    }

    return {
      ...c,
      fieldKey,
      kind,
      syntheticValue: value,
      locatorTier: locatorInfo.tier,
      locatorStrategy: locatorInfo.strategy,
      playwrightLocator: locatorInfo.locator,
    };
  });

  const penalty = issues.reduce(
    (sum, iss) => sum + (iss.severity === 'HIGH' ? 18 : iss.severity === 'MEDIUM' ? 10 : 5),
    0
  );
  const score = Math.max(0, Math.min(100, 100 - penalty));
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';

  const specActions = enriched.map((c) => {
    const tagComment = ` // Tier ${c.locatorTier} (${c.locatorStrategy})`;
    if (c.tag === 'select') {
      return `  await ${c.playwrightLocator}.selectOption('${escapeSingleQuotedTs(c.syntheticValue)}');${tagComment}`;
    }
    if (c.inputType === 'checkbox' || c.inputType === 'radio') {
      return `  await ${c.playwrightLocator}.check();${tagComment}`;
    }
    return `  await ${c.playwrightLocator}.fill('${escapeSingleQuotedTs(c.syntheticValue)}');${tagComment}`;
  });

  const playwrightSpec = [
    "import { test, expect } from '@playwright/test';",
    '',
    `test('fills form with RFC-safe synthetic QA persona (seed=${seed})', async ({ page }) => {`,
    "  await page.goto('https://example.com/qa-form');",
    ...specActions,
    "  await expect(page.locator('form')).toBeVisible();",
    '});',
  ].join('\n');

  const markdownReport = [
    `### QA Form Audit & RFC-Safe Synthetic Fixture Matrix (Seed ${seed})`,
    `- **Controls Parsed**: ${enriched.length} · **Accessibility Score**: **${score}/100 (${grade})** · **Issues**: ${issues.length}`,
    '- **Safety Guarantees**: RFC-2606 `@example.com` emails · NANP `+1-555-01xx` phones · ISO-7812 `9900` Luhn-valid test cards',
    '',
    '| # | Field | Kind | Synthetic Value | Priority Locator (Tier) |',
    '| :---: | --- | --- | --- | --- |',
    ...enriched.map(
      (c, idx) =>
        `| ${idx + 1} | \`${escapeMdCell(c.fieldKey)}\` | ${c.kind} | \`${escapeMdCell(String(c.syntheticValue))}\` | \`${escapeMdCell(c.playwrightLocator)}\` (T${c.locatorTier}) |`
    ),
    '',
    issues.length
      ? '#### Accessibility & QA Findings\n' +
        issues.map((iss) => `- **[${iss.severity}] ${iss.code}** (${iss.wcag}): ${iss.message}`).join('\n')
      : '#### Accessibility & QA Findings\n- All inspected form controls passed label, autocomplete, and unique-ID checks.',
  ].join('\n');

  return {
    ok: true,
    error: '',
    seed,
    persona,
    controls: enriched,
    audit: {
      score,
      grade,
      issueCount: issues.length,
      missingLabelCount: issues.filter((i) => i.code === 'MISSING_LABEL').length,
      missingAutocompleteCount: issues.filter((i) => i.code === 'MISSING_AUTOCOMPLETE').length,
      issues,
    },
    fixture,
    fixtureJson: JSON.stringify(fixture, null, 2),
    playwrightSpec,
    markdownReport,
  };
}

// ============================================================================
// 58 (Tool #60). Metro Transit Graph: Cross-River Bridges, Transfer Dijkstra & Capacity
// ============================================================================

function segmentsIntersect2D(ax, ay, bx, by, cx, cy, dx, dy) {
  const orient = (px, py, qx, qy, rx, ry) => (qy - py) * (rx - qx) - (qx - px) * (ry - qy);
  const onSeg = (px, py, qx, qy, rx, ry) =>
    qx <= Math.max(px, rx) + 1e-9 &&
    qx >= Math.min(px, rx) - 1e-9 &&
    qy <= Math.max(py, ry) + 1e-9 &&
    qy >= Math.min(py, ry) - 1e-9;

  const o1 = orient(ax, ay, bx, by, cx, cy);
  const o2 = orient(ax, ay, bx, by, dx, dy);
  const o3 = orient(cx, cy, dx, dy, ax, ay);
  const o4 = orient(cx, cy, dx, dy, bx, by);

  if (((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))) {
    return true;
  }
  if (Math.abs(o1) < 1e-9 && onSeg(ax, ay, cx, cy, bx, by)) return true;
  if (Math.abs(o2) < 1e-9 && onSeg(ax, ay, dx, dy, bx, by)) return true;
  if (Math.abs(o3) < 1e-9 && onSeg(cx, cy, ax, ay, dx, dy)) return true;
  if (Math.abs(o4) < 1e-9 && onSeg(cx, cy, bx, by, dx, dy)) return true;
  return false;
}

function runTransferWeightedDijkstra(stationsMap, lines, originId, destId, transferPenalty, speed) {
  if (!stationsMap.has(originId) || !stationsMap.has(destId)) {
    return { reachable: false, path: [], totalMinutes: Infinity, travelMinutes: Infinity, transferMinutes: 0, transfers: 0, legs: [] };
  }
  if (originId === destId) {
    return { reachable: true, path: [originId], totalMinutes: 0, travelMinutes: 0, transferMinutes: 0, transfers: 0, legs: [] };
  }

  const adj = new Map();
  const linesAtStation = new Map();
  const addEdge = (uKey, vKey, weight, type, lineName, fromSt, toSt) => {
    if (!adj.has(uKey)) adj.set(uKey, []);
    adj.get(uKey).push({ to: vKey, weight, type, lineName, fromSt, toSt });
  };

  for (const line of lines) {
    for (const stId of line.stations) {
      if (!linesAtStation.has(stId)) linesAtStation.set(stId, new Set());
      linesAtStation.get(stId).add(line.name);
    }
    const edgePairs = [];
    for (let i = 0; i < line.stations.length - 1; i += 1) {
      edgePairs.push([line.stations[i], line.stations[i + 1]]);
    }
    if (line.loop && line.stations.length >= 3) {
      edgePairs.push([line.stations[line.stations.length - 1], line.stations[0]]);
    }
    for (const [u, v] of edgePairs) {
      const su = stationsMap.get(u);
      const sv = stationsMap.get(v);
      if (!su || !sv) continue;
      const dist = Math.hypot(sv.x - su.x, sv.y - su.y);
      const mins = dist / speed;
      const ku = `${u}::${line.name}`;
      const kv = `${v}::${line.name}`;
      addEdge(ku, kv, mins, 'ride', line.name, u, v);
      addEdge(kv, ku, mins, 'ride', line.name, v, u);
    }
  }

  for (const [stId, lSet] of linesAtStation.entries()) {
    const lArr = [...lSet];
    for (let i = 0; i < lArr.length; i += 1) {
      for (let j = i + 1; j < lArr.length; j += 1) {
        const k1 = `${stId}::${lArr[i]}`;
        const k2 = `${stId}::${lArr[j]}`;
        addEdge(k1, k2, transferPenalty, 'transfer', lArr[j], stId, stId);
        addEdge(k2, k1, transferPenalty, 'transfer', lArr[i], stId, stId);
      }
    }
  }

  const distMap = new Map();
  const prevMap = new Map();
  const visited = new Set();
  const queue = [];

  for (const lName of linesAtStation.get(originId) || []) {
    const startKey = `${originId}::${lName}`;
    distMap.set(startKey, 0);
    queue.push({ key: startKey, dist: 0 });
  }

  let bestEndKey = null;
  let bestEndDist = Infinity;

  while (queue.length) {
    queue.sort((a, b) => a.dist - b.dist || a.key.localeCompare(b.key));
    const { key: curKey, dist: curDist } = queue.shift();
    if (visited.has(curKey)) continue;
    visited.add(curKey);

    const curStation = curKey.split('::')[0];
    if (curStation === destId && curDist < bestEndDist) {
      bestEndDist = curDist;
      bestEndKey = curKey;
      break;
    }

    for (const edge of adj.get(curKey) || []) {
      if (visited.has(edge.to)) continue;
      const nd = curDist + edge.weight;
      if (nd < (distMap.get(edge.to) ?? Infinity)) {
        distMap.set(edge.to, nd);
        prevMap.set(edge.to, { fromKey: curKey, edge });
        queue.push({ key: edge.to, dist: nd });
      }
    }
  }

  if (!bestEndKey) {
    return { reachable: false, path: [], totalMinutes: Infinity, travelMinutes: Infinity, transferMinutes: 0, transfers: 0, legs: [] };
  }

  const steps = [];
  let cursor = bestEndKey;
  while (prevMap.has(cursor)) {
    const rec = prevMap.get(cursor);
    steps.push(rec.edge);
    cursor = rec.fromKey;
  }
  steps.reverse();

  const path = [originId];
  let travelMinutes = 0;
  let transferMinutes = 0;
  let transfers = 0;
  const legs = [];
  for (const st of steps) {
    if (st.type === 'ride') {
      path.push(st.toSt);
      travelMinutes += st.weight;
      legs.push({ type: 'ride', line: st.lineName, from: st.fromSt, to: st.toSt, minutes: Number(st.weight.toFixed(2)) });
    } else {
      transfers += 1;
      transferMinutes += st.weight;
      legs.push({ type: 'transfer', station: st.fromSt, toLine: st.lineName, minutes: Number(st.weight.toFixed(2)) });
    }
  }

  return {
    reachable: true,
    path,
    totalMinutes: Number((travelMinutes + transferMinutes).toFixed(2)),
    travelMinutes: Number(travelMinutes.toFixed(2)),
    transferMinutes: Number(transferMinutes.toFixed(2)),
    transfers,
    legs,
  };
}

function renderMetroNetworkSvg(stations, rivers, lines, bridges, route, bottleneckId) {
  const w = 680;
  const h = 380;
  const pad = 42;
  const allPts = [
    ...stations.map((s) => ({ x: s.x, y: s.y })),
    ...rivers.flatMap((r) => r),
  ];
  const minX = Math.min(...allPts.map((p) => p.x));
  const maxX = Math.max(...allPts.map((p) => p.x));
  const minY = Math.min(...allPts.map((p) => p.y));
  const maxY = Math.max(...allPts.map((p) => p.y));
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const sx = (x) => pad + ((x - minX) / spanX) * (w - pad * 2);
  const sy = (y) => pad + ((y - minY) / spanY) * (h - pad * 2 - 28);

  const stMap = new Map(stations.map((s) => [s.id, s]));

  const riverSvg = rivers
    .map((pts) => {
      const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(' ');
      return `<path d="${d}" fill="none" stroke="#bae6fd" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/><path d="${d}" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 5" opacity="0.65"/>`;
    })
    .join('');

  const linesSvg = lines
    .map((line, lIdx) => {
      const offset = (lIdx - (lines.length - 1) / 2) * 3.2;
      const pts = line.stations.map((id) => stMap.get(id)).filter(Boolean);
      if (pts.length < 2) return '';
      const pathPts = line.loop && pts.length >= 3 ? [...pts, pts[0]] : pts;
      const d = pathPts
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${(sx(p.x) + offset).toFixed(1)} ${(sy(p.y) + offset).toFixed(1)}`)
        .join(' ');
      return `<path d="${d}" fill="none" stroke="${escapeHtml(line.color)}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`;
    })
    .join('');

  let routeSvg = '';
  if (route.reachable && route.path.length >= 2) {
    const rPts = route.path.map((id) => stMap.get(id)).filter(Boolean);
    const d = rPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(' ');
    routeSvg = `<path d="${d}" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="7 4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  const bridgesSvg = bridges
    .map((b) => {
      const u = stMap.get(b.from);
      const v = stMap.get(b.to);
      if (!u || !v) return '';
      const mx = (sx(u.x) + sx(v.x)) / 2;
      const my = (sy(u.y) + sy(v.y)) / 2;
      return `<rect x="${(mx - 10).toFixed(1)}" y="${(my - 7).toFixed(1)}" width="20" height="14" rx="3" fill="#0f172a" stroke="#f8fafc" stroke-width="1.4"/><text x="${mx.toFixed(1)}" y="${(my + 3.5).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-family="Inter,sans-serif" font-size="8.5" font-weight="700">BR</text>`;
    })
    .join('');

  const stationsSvg = stations
    .map((s) => {
      const cx = sx(s.x);
      const cy = sy(s.y);
      const isBottleneck = s.id === bottleneckId;
      const ring = isBottleneck
        ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="13" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="3 2"/>`
        : '';
      const node = `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>`;
      const label = `<text x="${cx.toFixed(1)}" y="${(cy - 12).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-family="Inter,sans-serif" font-size="10.5" font-weight="700">${escapeHtml(s.id)}</text>`;
      return `${ring}${node}${label}`;
    })
    .join('');

  const legend = lines
    .slice(0, 5)
    .map(
      (l, idx) =>
        `<rect x="${16 + idx * 124}" y="${h - 22}" width="14" height="6" rx="2" fill="${escapeHtml(l.color)}"/><text x="${35 + idx * 124}" y="${h - 15}" fill="#334155" font-family="Inter,sans-serif" font-size="10.5" font-weight="600">${escapeHtml(l.name)}</text>`
    )
    .join('');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Metro Transit Network Map">`,
    `<rect width="${w}" height="${h}" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>`,
    riverSvg,
    linesSvg,
    routeSvg,
    bridgesSvg,
    stationsSvg,
    legend,
    '</svg>',
  ].join('');
}

/**
 * 58 (Tool #60). Parses metro station coordinates, river polylines, and rail lines to count
 * cross-river bridges, compute transfer-penalty-weighted Dijkstra shortest paths, rank bottleneck
 * station load/capacity utilization, and render an XML-safe inline SVG metro map.
 */
export function validateMetroGraphTransferAndCapacity(networkSpec) {
  const raw = String(networkSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter station coordinates ("station S1 (100,120) demand=140"), optional river polyline ("river (220,40) -> (220,300)"), and rail lines ("line Red #ef4444: S1 - S2 - S3").',
      stations: [],
      lines: [],
      bridges: { totalCrossings: 0, uniqueCorridors: 0, items: [] },
      route: null,
      capacity: [],
      bottleneck: null,
      svg: '',
      markdownReport: '',
    };
  }

  const stations = [];
  const stationsMap = new Map();
  const rivers = [];
  const lines = [];
  let originId = '';
  let destId = '';
  let transferPenalty = 4;
  let trainCapacity = 180;
  let speed = 40;
  const defaultColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  for (const rawLine of raw.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    const stM = line.match(/^station\s+([A-Za-z0-9_-]+)\s*\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)(.*)$/i);
    if (stM) {
      const id = stM[1];
      const x = parseFloat(stM[2]);
      const y = parseFloat(stM[3]);
      const rest = stM[4] || '';
      const demM = rest.match(/demand\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const shapeM = rest.match(/\b(circle|triangle|square|star|diamond)\b/i);
      const st = {
        id,
        x,
        y,
        shape: shapeM ? shapeM[1].toLowerCase() : 'circle',
        demand: demM ? parseFloat(demM[1]) : 100,
      };
      stations.push(st);
      stationsMap.set(id, st);
      continue;
    }

    if (/^river\b/i.test(line)) {
      const pts = [...line.matchAll(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/g)].map((m) => ({
        x: parseFloat(m[1]),
        y: parseFloat(m[2]),
      }));
      if (pts.length >= 2) rivers.push(pts);
      continue;
    }

    const lineM = line.match(/^line\s+([A-Za-z0-9_-]+)(?:\s+(#[0-9a-fA-F]{3,6}))?(?:\s+(loop))?\s*[:=]\s*(.+)$/i);
    if (lineM) {
      const name = lineM[1];
      const color = lineM[2] || defaultColors[lines.length % defaultColors.length];
      const hasLoopFlag = Boolean(lineM[3]) || /\(loop\)$/i.test(lineM[4].trim());
      const stIds = lineM[4]
        .replace(/\(loop\)$/i, '')
        .split(/\s*(?:->|-|,)\s*/)
        .map((s) => s.trim())
        .filter((s) => s && stationsMap.has(s));
      if (stIds.length >= 2) {
        lines.push({ name, color, loop: hasLoopFlag, stations: stIds });
      }
      continue;
    }

    const kvM = line.match(/^([A-Za-z0-9_ -]+)\s*[:=]\s*(.+)$/);
    if (kvM) {
      const k = kvM[1].toLowerCase().replace(/[\s_-]+/g, '');
      const v = kvM[2].trim();
      if (k === 'origin' || k === 'from' || k === 'start') originId = v;
      else if (k === 'destination' || k === 'dest' || k === 'to' || k === 'end') destId = v;
      else if (k === 'transferpenalty' || k === 'transfer') transferPenalty = Math.max(0, parseFloat(v) || 4);
      else if (k === 'traincapacity' || k === 'capacity') trainCapacity = Math.max(20, parseFloat(v) || 180);
      else if (k === 'speed') speed = Math.max(1, parseFloat(v) || 40);
    }
  }

  if (stations.length < 2 || !lines.length) {
    return {
      ok: false,
      error: 'Define at least 2 stations and 1 rail line. Example: "station A (40,80) demand=120", "station B (240,80) demand=150", "line Red #ef4444: A - B".',
      stations,
      lines,
      bridges: { totalCrossings: 0, uniqueCorridors: 0, items: [] },
      route: null,
      capacity: [],
      bottleneck: null,
      svg: '',
      markdownReport: '',
    };
  }

  if (!originId || !stationsMap.has(originId)) originId = stations[0].id;
  if (!destId || !stationsMap.has(destId)) destId = stations[stations.length - 1].id;

  const bridgeItems = [];
  const uniqueCorridorSet = new Set();
  for (const line of lines) {
    const segs = [];
    for (let i = 0; i < line.stations.length - 1; i += 1) {
      segs.push([line.stations[i], line.stations[i + 1]]);
    }
    if (line.loop && line.stations.length >= 3) {
      segs.push([line.stations[line.stations.length - 1], line.stations[0]]);
    }
    for (const [uId, vId] of segs) {
      const u = stationsMap.get(uId);
      const v = stationsMap.get(vId);
      if (!u || !v) continue;
      let crossingCount = 0;
      for (const riverPts of rivers) {
        for (let r = 0; r < riverPts.length - 1; r += 1) {
          if (segmentsIntersect2D(u.x, u.y, v.x, v.y, riverPts[r].x, riverPts[r].y, riverPts[r + 1].x, riverPts[r + 1].y)) {
            crossingCount += 1;
          }
        }
      }
      if (crossingCount > 0) {
        const corridorKey = [uId, vId].sort().join('--');
        uniqueCorridorSet.add(corridorKey);
        bridgeItems.push({ line: line.name, from: uId, to: vId, crossings: crossingCount });
      }
    }
  }

  const route = runTransferWeightedDijkstra(stationsMap, lines, originId, destId, transferPenalty, speed);

  const servingLines = new Map(stations.map((s) => [s.id, new Set()]));
  for (const line of lines) {
    for (const stId of line.stations) {
      servingLines.get(stId)?.add(line.name);
    }
  }
  const transitPassCount = new Map(stations.map((s) => [s.id, 0]));
  const transferCount = new Map(stations.map((s) => [s.id, 0]));

  for (let i = 0; i < stations.length; i += 1) {
    for (let j = i + 1; j < stations.length; j += 1) {
      const sp = runTransferWeightedDijkstra(
        stationsMap,
        lines,
        stations[i].id,
        stations[j].id,
        transferPenalty,
        speed
      );
      if (!sp.reachable) continue;
      const pairFlow = (stations[i].demand + stations[j].demand) / Math.max(2, stations.length);
      for (let k = 1; k < sp.path.length - 1; k += 1) {
        const mid = sp.path[k];
        transitPassCount.set(mid, (transitPassCount.get(mid) || 0) + pairFlow);
      }
      for (const leg of sp.legs) {
        if (leg.type === 'transfer') {
          transferCount.set(leg.station, (transferCount.get(leg.station) || 0) + pairFlow * 0.75);
        }
      }
    }
  }

  const capacity = stations
    .map((s) => {
      const lineList = [...(servingLines.get(s.id) || [])];
      const effectiveLoad = Number((s.demand + (transitPassCount.get(s.id) || 0) + (transferCount.get(s.id) || 0)).toFixed(1));
      const cap = Math.max(1, lineList.length) * trainCapacity;
      const utilizationPct = Number(((effectiveLoad / cap) * 100).toFixed(1));
      return {
        station: s.id,
        lines: lineList,
        isInterchange: lineList.length >= 2,
        baseDemand: s.demand,
        effectiveLoad,
        capacity: cap,
        utilizationPct,
        overloaded: utilizationPct > 100,
      };
    })
    .sort((a, b) => b.utilizationPct - a.utilizationPct || b.effectiveLoad - a.effectiveLoad);

  const bottleneck = capacity[0] || null;
  const svg = renderMetroNetworkSvg(stations, rivers, lines, bridgeItems, route, bottleneck?.station || '');

  const markdownReport = [
    '### Metro Transit Network Analysis (Bridges, Dijkstra & Capacity)',
    `- **Network**: ${stations.length} stations · ${lines.length} rail line(s) · **Cross-River Bridges**: **${bridgeItems.length}** line crossing(s) across **${uniqueCorridorSet.size}** corridor(s)`,
    route.reachable
      ? `- **Shortest Path (${originId} → ${destId})**: \`${route.path.join(' → ')}\` · **Total ${route.totalMinutes} min** (${route.travelMinutes}m ride + ${route.transferMinutes}m transfer · **${route.transfers} transfer(s)**)`
      : `- **Shortest Path (${originId} → ${destId})**: **UNREACHABLE** (disconnected graph components)`,
    bottleneck
      ? `- **Top Bottleneck Station**: **${bottleneck.station}** (${bottleneck.utilizationPct}% load — ${bottleneck.effectiveLoad} / ${bottleneck.capacity} pax/hr across ${bottleneck.lines.join(', ') || 'no lines'})`
      : null,
    '',
    '#### Station Capacity & Bottleneck Ranking',
    '| Station | Serving Lines | Base Demand | Effective Load | Capacity | Utilization | Status |',
    '| :---: | --- | ---: | ---: | ---: | ---: | :---: |',
    ...capacity.map(
      (c) =>
        `| **${escapeMdCell(c.station)}** | ${c.lines.length ? escapeMdCell(c.lines.join(', ')) : 'None'} | ${c.baseDemand} | ${c.effectiveLoad} | ${c.capacity} | **${c.utilizationPct}%** | ${c.overloaded ? 'OVERLOADED' : c.utilizationPct >= 80 ? 'TIGHT' : 'OK'} |`
    ),
    bridgeItems.length
      ? '\n#### Cross-River Bridges\n' +
        bridgeItems.map((b) => `- **${b.line}**: ${b.from} — ${b.to} (${b.crossings} crossing)`).join('\n')
      : '',
  ]
    .filter((x) => x !== null)
    .join('\n');

  return {
    ok: true,
    error: '',
    stations,
    lines,
    bridges: {
      totalCrossings: bridgeItems.reduce((sum, b) => sum + b.crossings, 0),
      uniqueCorridors: uniqueCorridorSet.size,
      items: bridgeItems,
    },
    route,
    capacity,
    bottleneck,
    svg,
    markdownReport,
  };
}

// ============================================================================
// 59 (Tool #61). Linear System (LU / Householder QR / SVD Cond) & Two-Phase Simplex LP
// ============================================================================

function mlCleanNum(v, digits = 6) {
  if (!Number.isFinite(v)) return v;
  const rounded = Number(v.toFixed(digits));
  return Object.is(rounded, -0) ? 0 : rounded;
}

function mlFmt(v, digits = 4) {
  if (!Number.isFinite(v)) return v === Infinity ? '∞' : v === -Infinity ? '-∞' : 'NaN';
  const c = mlCleanNum(v, digits);
  return String(c);
}

function mlMatrixToLatex(mat, digits = 4) {
  const rows = mat.map((row) => row.map((v) => mlFmt(v, digits)).join(' & '));
  return `\\begin{bmatrix}\n  ${rows.join(' \\\\\n  ')}\n\\end{bmatrix}`;
}

function mlVectorToLatex(vec, digits = 4) {
  return `\\begin{bmatrix} ${vec.map((v) => mlFmt(v, digits)).join(' \\\\ ')} \\end{bmatrix}`;
}

function mlLuDecompose(A) {
  const n = A.length;
  const U = A.map((r) => [...r]);
  const L = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  const perm = Array.from({ length: n }, (_, i) => i);
  let sign = 1;
  let singular = false;

  for (let k = 0; k < n; k += 1) {
    let pivotRow = k;
    let maxAbs = Math.abs(U[k][k]);
    for (let i = k + 1; i < n; i += 1) {
      const av = Math.abs(U[i][k]);
      if (av > maxAbs) {
        maxAbs = av;
        pivotRow = i;
      }
    }
    if (maxAbs < 1e-12) {
      singular = true;
      continue;
    }
    if (pivotRow !== k) {
      [U[k], U[pivotRow]] = [U[pivotRow], U[k]];
      [perm[k], perm[pivotRow]] = [perm[pivotRow], perm[k]];
      for (let j = 0; j < k; j += 1) {
        const tmp = L[k][j];
        L[k][j] = L[pivotRow][j];
        L[pivotRow][j] = tmp;
      }
      sign = -sign;
    }
    for (let i = k + 1; i < n; i += 1) {
      const factor = U[i][k] / U[k][k];
      L[i][k] = factor;
      U[i][k] = 0;
      for (let j = k + 1; j < n; j += 1) {
        U[i][j] -= factor * U[k][j];
      }
    }
  }

  let det = singular ? 0 : sign;
  if (!singular) {
    for (let i = 0; i < n; i += 1) det *= U[i][i];
  }
  const P = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (perm[i] === j ? 1 : 0)));
  return { P, perm, L, U, sign, det: mlCleanNum(det, 8), singular };
}

function mlLuSolveFromDecomp(decomp, b) {
  const { perm, L, U, singular } = decomp;
  const n = L.length;
  if (singular) return null;
  const y = new Array(n).fill(0);
  for (let i = 0; i < n; i += 1) {
    let sum = b[perm[i]];
    for (let j = 0; j < i; j += 1) sum -= L[i][j] * y[j];
    y[i] = sum;
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i -= 1) {
    let sum = y[i];
    for (let j = i + 1; j < n; j += 1) sum -= U[i][j] * x[j];
    if (Math.abs(U[i][i]) < 1e-12) return null;
    x[i] = sum / U[i][i];
  }
  return x;
}

function mlHouseholderQr(A) {
  const m = A.length;
  const n = A[0].length;
  const R = A.map((r) => [...r]);
  const Q = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => (i === j ? 1 : 0)));
  const steps = Math.min(m, n);

  for (let k = 0; k < steps; k += 1) {
    let normSq = 0;
    for (let i = k; i < m; i += 1) normSq += R[i][k] * R[i][k];
    const normX = Math.sqrt(normSq);
    if (normX < 1e-14) continue;
    const sign = R[k][k] >= 0 ? 1 : -1;
    const v = new Array(m - k).fill(0);
    for (let i = k; i < m; i += 1) v[i - k] = R[i][k];
    v[0] += sign * normX;
    let vNormSq = 0;
    for (let i = 0; i < v.length; i += 1) vNormSq += v[i] * v[i];
    if (vNormSq < 1e-24) continue;
    const beta = 2 / vNormSq;

    for (let j = k; j < n; j += 1) {
      let dot = 0;
      for (let i = k; i < m; i += 1) dot += v[i - k] * R[i][j];
      const scale = beta * dot;
      for (let i = k; i < m; i += 1) R[i][j] -= scale * v[i - k];
    }
    for (let i = k + 1; i < m; i += 1) R[i][k] = 0;

    for (let i = 0; i < m; i += 1) {
      let dot = 0;
      for (let j = k; j < m; j += 1) dot += Q[i][j] * v[j - k];
      const scale = beta * dot;
      for (let j = k; j < m; j += 1) Q[i][j] -= scale * v[j - k];
    }
  }

  let orthoErrSq = 0;
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < m; j += 1) {
      let dot = 0;
      for (let r = 0; r < m; r += 1) dot += Q[r][i] * Q[r][j];
      const diff = dot - (i === j ? 1 : 0);
      orthoErrSq += diff * diff;
    }
  }
  let reconErrSq = 0;
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < n; j += 1) {
      let sum = 0;
      for (let r = 0; r < m; r += 1) sum += Q[i][r] * R[r][j];
      const diff = sum - A[i][j];
      reconErrSq += diff * diff;
    }
  }

  return {
    Q,
    R,
    orthoError: Number(Math.sqrt(orthoErrSq).toExponential(2)),
    reconError: Number(Math.sqrt(reconErrSq).toExponential(2)),
  };
}

function mlJacobiSingularValues(A) {
  const m = A.length;
  const n = A[0].length;
  const tall = m >= n;
  const dim = tall ? n : m;
  const G = Array.from({ length: dim }, () => new Array(dim).fill(0));
  if (tall) {
    for (let i = 0; i < n; i += 1) {
      for (let j = i; j < n; j += 1) {
        let s = 0;
        for (let r = 0; r < m; r += 1) s += A[r][i] * A[r][j];
        G[i][j] = s;
        G[j][i] = s;
      }
    }
  } else {
    for (let i = 0; i < m; i += 1) {
      for (let j = i; j < m; j += 1) {
        let s = 0;
        for (let c = 0; c < n; c += 1) s += A[i][c] * A[j][c];
        G[i][j] = s;
        G[j][i] = s;
      }
    }
  }

  for (let sweep = 0; sweep < 60; sweep += 1) {
    let maxOff = 0;
    for (let p = 0; p < dim; p += 1) {
      for (let q = p + 1; q < dim; q += 1) {
        const apq = G[p][q];
        if (Math.abs(apq) > maxOff) maxOff = Math.abs(apq);
        if (Math.abs(apq) < 1e-13) continue;
        const tau = (G[q][q] - G[p][p]) / (2 * apq);
        const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
        const c = 1 / Math.sqrt(1 + t * t);
        const s = t * c;
        const app = G[p][p];
        const aqq = G[q][q];
        G[p][p] = app - t * apq;
        G[q][q] = aqq + t * apq;
        G[p][q] = 0;
        G[q][p] = 0;
        for (let k = 0; k < dim; k += 1) {
          if (k === p || k === q) continue;
          const gkp = G[k][p];
          const gkq = G[k][q];
          G[k][p] = c * gkp - s * gkq;
          G[p][k] = G[k][p];
          G[k][q] = s * gkp + c * gkq;
          G[q][k] = G[k][q];
        }
      }
    }
    if (maxOff < 1e-13) break;
  }

  const sv = Array.from({ length: dim }, (_, i) => Math.sqrt(Math.max(0, G[i][i]))).sort((a, b) => b - a);
  const sMax = sv[0] || 0;
  const sMin = sv[sv.length - 1] || 0;
  const tol = Math.max(m, n) * 1e-10 * Math.max(1, sMax);
  const rank = sv.filter((v) => v > tol).length;
  const cond2 = sMin > tol ? mlCleanNum(sMax / sMin, 6) : Infinity;
  return {
    singularValues: sv.map((v) => mlCleanNum(v, 6)),
    rank,
    cond2,
  };
}

function mlParseMatrixInput(raw) {
  const lines = raw.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && !l.startsWith('//'));
  const rows = [];
  let bVec = null;
  let inB = false;

  const parseNumRow = (str) => {
    const cleaned = str.replace(/[\[\]]/g, '').trim();
    if (!cleaned) return [];
    const tokens = cleaned.split(/[\s,;]+/).filter(Boolean);
    const nums = tokens.map((tok) => Number(tok));
    if (nums.some((x) => Number.isNaN(x))) return null;
    return nums;
  };

  for (const line of lines) {
    if (/^A\s*[:=]\s*$/i.test(line)) {
      inB = false;
      continue;
    }
    const aInline = line.match(/^A\s*[:=]\s*(.+)$/i);
    if (aInline) {
      inB = false;
      const body = aInline[1].trim();
      if (body.startsWith('[[')) {
        try {
          const parsed = JSON.parse(body);
          if (Array.isArray(parsed) && parsed.every((r) => Array.isArray(r))) {
            for (const r of parsed) rows.push(r.map(Number));
            continue;
          }
        } catch {
          // fall through
        }
      }
      for (const seg of body.split(';')) {
        const nums = parseNumRow(seg);
        if (nums && nums.length) rows.push(nums);
      }
      continue;
    }
    const bInline = line.match(/^b\s*[:=]\s*(.*)$/i);
    if (bInline) {
      inB = true;
      const rest = bInline[1].trim();
      if (rest) {
        const nums = parseNumRow(rest);
        if (nums && nums.length) bVec = nums;
        inB = false;
      }
      continue;
    }
    if (inB) {
      const nums = parseNumRow(line);
      if (nums && nums.length) {
        bVec = (bVec || []).concat(nums);
      }
      continue;
    }
    if (line.includes('|')) {
      const [lhs, rhs] = line.split('|');
      const lNums = parseNumRow(lhs);
      const rNums = parseNumRow(rhs);
      if (lNums && lNums.length && rNums && rNums.length === 1) {
        rows.push(lNums);
        bVec = (bVec || []).concat(rNums);
        continue;
      }
    }
    for (const seg of line.split(';')) {
      const nums = parseNumRow(seg);
      if (nums && nums.length) rows.push(nums);
    }
  }

  return { A: rows, b: bVec };
}

function mlParseLinearExpr(exprStr) {
  const cleaned = String(exprStr || '')
    .replace(/^[A-Za-z]\s*=\s*/, '')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');
  const terms = new Map();
  const re = /([+-]?(?:\d+(?:\.\d+)?|\.\d+)?)(\*?)([A-Za-z][A-Za-z0-9_]*)/g;
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    const rawCoeff = m[1];
    const varName = m[3];
    let coeff = 1;
    if (rawCoeff === '' || rawCoeff === '+') coeff = 1;
    else if (rawCoeff === '-') coeff = -1;
    else coeff = parseFloat(rawCoeff);
    if (!Number.isNaN(coeff)) {
      terms.set(varName, (terms.get(varName) || 0) + coeff);
    }
  }
  return terms;
}

function mlParseLpInput(raw) {
  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('//'));
  let sense = 'maximize';
  let objTerms = null;
  const constraints = [];
  const varSet = new Set();

  for (const line of lines) {
    if (/^(subject\s+to|s\.t\.|st|constraints)\s*:?$/i.test(line)) continue;
    const objM = line.match(/^(maximize|max|minimize|min)\b\s*[:=]?\s*(.+)$/i);
    if (objM && !/(<=|>=|≤|≥)/.test(objM[2])) {
      sense = /^min/i.test(objM[1]) ? 'minimize' : 'maximize';
      objTerms = mlParseLinearExpr(objM[2]);
      for (const v of objTerms.keys()) varSet.add(v);
      continue;
    }
    const cLine = line.replace(/^(?:subject\s+to|s\.t\.|st)\s*:?\s*/i, '');
    const cM = cLine.match(/^(.+?)(<=|>=|≤|≥|=)\s*([+-]?\d+(?:\.\d+)?)$/);
    if (cM) {
      const lhsRaw = cM[1].trim();
      const op = cM[2] === '≤' ? '<=' : cM[2] === '≥' ? '>=' : cM[2];
      const rhs = parseFloat(cM[3]);
      // Skip explicit non-negativity declarations such as "x1, x2 >= 0" or "x1 >= 0"
      if (op === '>=' && Math.abs(rhs) < 1e-12 && /^[A-Za-z][A-Za-z0-9_]*(?:\s*,\s*[A-Za-z][A-Za-z0-9_]*)*$/.test(lhsRaw)) {
        for (const v of lhsRaw.split(',').map((s) => s.trim())) varSet.add(v);
        continue;
      }
      const lhsTerms = mlParseLinearExpr(lhsRaw);
      if (lhsTerms.size > 0) {
        for (const v of lhsTerms.keys()) varSet.add(v);
        constraints.push({ raw: cLine, terms: lhsTerms, op, rhs });
      }
    }
  }

  const variables = [...varSet];
  return { sense, objTerms, constraints, variables };
}

function mlRunSimplexTableau(T, basis, numVars, maxIter = 500) {
  const m = T.length - 1;
  const rhsCol = T[0].length - 1;
  let iterations = 0;

  while (iterations < maxIter) {
    // Choose entering column (largest positive reduced cost early, Bland's rule after 80 iters)
    let enter = -1;
    if (iterations < 80) {
      let bestVal = 1e-9;
      for (let j = 0; j < numVars; j += 1) {
        if (T[m][j] > bestVal) {
          bestVal = T[m][j];
          enter = j;
        }
      }
    } else {
      for (let j = 0; j < numVars; j += 1) {
        if (T[m][j] > 1e-9) {
          enter = j;
          break;
        }
      }
    }
    if (enter === -1) return { status: 'OPTIMAL', iterations };

    let leave = -1;
    let bestRatio = Infinity;
    for (let i = 0; i < m; i += 1) {
      const a = T[i][enter];
      if (a > 1e-9) {
        const ratio = T[i][rhsCol] / a;
        if (
          ratio < bestRatio - 1e-11 ||
          (Math.abs(ratio - bestRatio) <= 1e-11 && leave !== -1 && basis[i] < basis[leave])
        ) {
          bestRatio = ratio;
          leave = i;
        }
      }
    }
    if (leave === -1) return { status: 'UNBOUNDED', iterations };

    const piv = T[leave][enter];
    for (let j = 0; j <= rhsCol; j += 1) T[leave][j] /= piv;
    for (let i = 0; i <= m; i += 1) {
      if (i === leave) continue;
      const factor = T[i][enter];
      if (Math.abs(factor) < 1e-15) continue;
      for (let j = 0; j <= rhsCol; j += 1) {
        T[i][j] -= factor * T[leave][j];
      }
    }
    basis[leave] = enter;
    iterations += 1;
  }
  return { status: 'MAX_ITER', iterations };
}

function mlSolveTwoPhaseSimplex(parsed) {
  const { sense, objTerms, constraints, variables } = parsed;
  const n = variables.length;
  const m = constraints.length;
  const isMin = sense === 'minimize';
  const cOrig = variables.map((v) => objTerms.get(v) || 0);

  const normRows = [];
  const flipped = [];
  let slackCount = 0;
  let artCount = 0;
  const rowMeta = [];

  for (let i = 0; i < m; i += 1) {
    const c = constraints[i];
    let op = c.op;
    let rhs = c.rhs;
    const row = variables.map((v) => c.terms.get(v) || 0);
    let wasFlipped = false;
    if (rhs < 0) {
      wasFlipped = true;
      rhs = -rhs;
      for (let j = 0; j < n; j += 1) row[j] = -row[j];
      op = op === '<=' ? '>=' : op === '>=' ? '<=' : '=';
    }
    flipped.push(wasFlipped);
    const meta = { op, slackCol: -1, artCol: -1 };
    if (op === '<=') {
      meta.slackCol = slackCount;
      slackCount += 1;
    } else if (op === '>=') {
      meta.slackCol = slackCount;
      slackCount += 1;
      meta.artCol = artCount;
      artCount += 1;
    } else {
      meta.artCol = artCount;
      artCount += 1;
    }
    rowMeta.push(meta);
    normRows.push({ row, rhs });
  }

  const realCols = n + slackCount;
  const totalCols = realCols + artCount;
  const rhsCol = totalCols;

  // Build initial augmented matrix A_aug (m x realCols) for shadow price computation later
  const augCols = Array.from({ length: m }, (_, i) => {
    const arr = new Array(realCols).fill(0);
    for (let j = 0; j < n; j += 1) arr[j] = normRows[i].row[j];
    const meta = rowMeta[i];
    if (meta.slackCol !== -1) {
      arr[n + meta.slackCol] = meta.op === '<=' ? 1 : -1;
    }
    return arr;
  });

  const T = Array.from({ length: m + 1 }, () => new Array(totalCols + 1).fill(0));
  const basis = new Array(m).fill(0);
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < realCols; j += 1) T[i][j] = augCols[i][j];
    const meta = rowMeta[i];
    if (meta.artCol !== -1) {
      const aCol = realCols + meta.artCol;
      T[i][aCol] = 1;
      basis[i] = aCol;
    } else {
      basis[i] = n + meta.slackCol;
    }
    T[i][rhsCol] = normRows[i].rhs;
  }

  let totalIterations = 0;

  // Phase I if artificial variables exist
  if (artCount > 0) {
    for (let j = 0; j < totalCols; j += 1) {
      T[m][j] = j >= realCols ? -1 : 0;
    }
    T[m][rhsCol] = 0;
    for (let i = 0; i < m; i += 1) {
      if (basis[i] >= realCols) {
        for (let j = 0; j <= rhsCol; j += 1) T[m][j] += T[i][j];
      }
    }
    const p1 = mlRunSimplexTableau(T, basis, totalCols, 500);
    totalIterations += p1.iterations;
    const phase1Obj = -T[m][rhsCol];
    if (phase1Obj < -1e-6) {
      return {
        status: 'INFEASIBLE',
        sense,
        optimalValue: null,
        variables,
        solution: {},
        shadowPrices: [],
        constraints: [],
        iterations: totalIterations,
      };
    }
    // Drive any degenerate zero-level artificial variables out of the basis
    for (let i = 0; i < m; i += 1) {
      if (basis[i] >= realCols) {
        let pivotCol = -1;
        for (let j = 0; j < realCols; j += 1) {
          if (Math.abs(T[i][j]) > 1e-9) {
            pivotCol = j;
            break;
          }
        }
        if (pivotCol !== -1) {
          const piv = T[i][pivotCol];
          for (let j = 0; j <= rhsCol; j += 1) T[i][j] /= piv;
          for (let r = 0; r <= m; r += 1) {
            if (r === i) continue;
            const f = T[r][pivotCol];
            for (let j = 0; j <= rhsCol; j += 1) T[r][j] -= f * T[i][j];
          }
          basis[i] = pivotCol;
        }
      }
    }
  }

  // Build Phase II tableau (drop artificial columns)
  const T2 = Array.from({ length: m + 1 }, () => new Array(realCols + 1).fill(0));
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < realCols; j += 1) T2[i][j] = T[i][j];
    T2[i][realCols] = T[i][rhsCol];
  }
  const cPhase2 = new Array(realCols).fill(0);
  for (let j = 0; j < n; j += 1) cPhase2[j] = isMin ? -cOrig[j] : cOrig[j];
  for (let j = 0; j < realCols; j += 1) T2[m][j] = cPhase2[j];
  T2[m][realCols] = 0;
  for (let i = 0; i < m; i += 1) {
    const bIdx = basis[i];
    if (bIdx < realCols && Math.abs(cPhase2[bIdx]) > 1e-15) {
      const cb = cPhase2[bIdx];
      for (let j = 0; j <= realCols; j += 1) T2[m][j] -= cb * T2[i][j];
    }
  }

  const p2 = mlRunSimplexTableau(T2, basis, realCols, 500);
  totalIterations += p2.iterations;
  if (p2.status === 'UNBOUNDED') {
    return {
      status: 'UNBOUNDED',
      sense,
      optimalValue: isMin ? -Infinity : Infinity,
      variables,
      solution: {},
      shadowPrices: [],
      constraints: [],
      iterations: totalIterations,
    };
  }

  const xFull = new Array(realCols).fill(0);
  for (let i = 0; i < m; i += 1) {
    if (basis[i] < realCols) xFull[basis[i]] = Math.max(0, T2[i][realCols]);
  }
  const solution = {};
  let optVal = 0;
  for (let j = 0; j < n; j += 1) {
    const val = mlCleanNum(xFull[j], 6);
    solution[variables[j]] = val;
    optVal += cOrig[j] * xFull[j];
  }

  // Exact shadow prices via B^T y = c_orig_B
  let shadowPrices = new Array(m).fill(0);
  if (basis.every((idx) => idx < realCols)) {
    const BT = Array.from({ length: m }, (_, i) =>
      Array.from({ length: m }, (_, j) => augCols[j][basis[i]])
    );
    const cBOrig = basis.map((idx) => (idx < n ? cOrig[idx] : 0));
    const luBT = mlLuDecompose(BT);
    const ySolved = mlLuSolveFromDecomp(luBT, cBOrig);
    if (ySolved) {
      shadowPrices = ySolved.map((v, i) => mlCleanNum(flipped[i] ? -v : v, 6));
    }
  }

  const constraintReport = constraints.map((c, i) => {
    const lhsVal = variables.reduce((acc, v, j) => acc + (c.terms.get(v) || 0) * xFull[j], 0);
    const slack = Math.abs(c.rhs - lhsVal);
    return {
      index: i + 1,
      expression: c.raw,
      lhsValue: mlCleanNum(lhsVal, 6),
      rhsValue: mlCleanNum(c.rhs, 6),
      slack: mlCleanNum(slack, 6),
      binding: slack < 1e-5,
      shadowPrice: shadowPrices[i],
    };
  });

  return {
    status: 'OPTIMAL',
    sense,
    optimalValue: mlCleanNum(optVal, 6),
    variables,
    solution,
    shadowPrices,
    constraints: constraintReport,
    iterations: totalIterations,
  };
}

/**
 * 59 (Tool #61). Solves linear systems Ax = b via Partial-Pivoting LU, Householder QR & Jacobi SVD
 * condition-number estimation, OR solves Two-Phase Primal Simplex Linear Programs (max/min, <=/>=/=)
 * with optimal vertex & shadow prices, exporting LaTeX bmatrix, NumPy/SciPy & Markdown summary.
 */
export function solveLinearSystemAndSimplexLp(inputSpec, mode = 'auto') {
  const raw = String(inputSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter either a matrix system (A: rows + b: vector) or a Linear Program (maximize: 3x1 + 5x2, s.t. constraints).',
      mode: 'matrix',
      matrix: null,
      lp: null,
      latex: '',
      numpy: '',
      markdownReport: '',
    };
  }

  const detectedMode =
    mode === 'matrix' || mode === 'lp'
      ? mode
      : /\b(maximize|minimize|max|min)\b/i.test(raw) || /(<=|>=|≤|≥)/.test(raw)
        ? 'lp'
        : 'matrix';

  if (detectedMode === 'lp') {
    const parsed = mlParseLpInput(raw);
    if (!parsed.objTerms || parsed.objTerms.size === 0 || parsed.constraints.length === 0) {
      return {
        ok: false,
        error: 'LP input requires an objective ("maximize: 3x1 + 5x2") and at least one constraint ("3x1 + 2x2 <= 18").',
        mode: 'lp',
        matrix: null,
        lp: null,
        latex: '',
        numpy: '',
        markdownReport: '',
      };
    }
    const lp = mlSolveTwoPhaseSimplex(parsed);
    const A = parsed.constraints.map((c) => parsed.variables.map((v) => c.terms.get(v) || 0));
    const b = parsed.constraints.map((c) => c.rhs);
    const cVec = parsed.variables.map((v) => parsed.objTerms.get(v) || 0);

    const latex = [
      `% ${lp.sense.toUpperCase()} Linear Program (${lp.status})`,
      '\\begin{aligned}',
      `\\text{${lp.sense}} \\quad & c^T x, \\quad c = ${mlVectorToLatex(cVec)} \\\\`,
      `\\text{subject to} \\quad & A = ${mlMatrixToLatex(A)}, \\quad b = ${mlVectorToLatex(b)}`,
      lp.status === 'OPTIMAL'
        ? `\\\\ x^* &= ${mlVectorToLatex(parsed.variables.map((v) => lp.solution[v]))}, \\quad z^* = ${mlFmt(lp.optimalValue)}`
        : '',
      '\\end{aligned}',
    ]
      .filter(Boolean)
      .join('\n');

    const cScipy = lp.sense === 'maximize' ? cVec.map((v) => -v) : cVec;
    const numpy = [
      'import numpy as np',
      'from scipy.optimize import linprog',
      '',
      `c = np.array(${JSON.stringify(cScipy)}, dtype=float)  # SciPy minimizes c^T x`,
      `A_ub = np.array(${JSON.stringify(
        parsed.constraints
          .filter((c) => c.op !== '=')
          .map((c) => parsed.variables.map((v) => (c.op === '>=' ? -(c.terms.get(v) || 0) : c.terms.get(v) || 0)))
      )}, dtype=float)`,
      `b_ub = np.array(${JSON.stringify(
        parsed.constraints.filter((c) => c.op !== '=').map((c) => (c.op === '>=' ? -c.rhs : c.rhs))
      )}, dtype=float)`,
      `A_eq = np.array(${JSON.stringify(
        parsed.constraints.filter((c) => c.op === '=').map((c) => parsed.variables.map((v) => c.terms.get(v) || 0))
      )}, dtype=float)`,
      `b_eq = np.array(${JSON.stringify(parsed.constraints.filter((c) => c.op === '=').map((c) => c.rhs))}, dtype=float)`,
      'res = linprog(c, A_ub=A_ub if len(b_ub) else None, b_ub=b_ub if len(b_ub) else None, A_eq=A_eq if len(b_eq) else None, b_eq=b_eq if len(b_eq) else None, method="highs")',
      `print("Status:", res.message, "x* =", res.x, "z* =", ${lp.sense === 'maximize' ? '-res.fun' : 'res.fun'})`,
    ].join('\n');

    const markdownReport = [
      `### Two-Phase Simplex LP Solution (${lp.status})`,
      `- **Objective**: ${lp.sense} · **Status**: **${lp.status}** · **Simplex Pivots**: ${lp.iterations}`,
      lp.status === 'OPTIMAL'
        ? `- **Optimal Value ($z^*$)**: **${mlFmt(lp.optimalValue)}** · **Optimal Vertex**: ${parsed.variables.map((v) => `\`${v} = ${mlFmt(lp.solution[v])}\``).join(', ')}`
        : `- **Diagnosis**: Linear program is **${lp.status}** (no finite optimal vertex).`,
      '',
      lp.status === 'OPTIMAL'
        ? [
            '#### Constraints, Slacks & Shadow Prices (Duals)',
            '| # | Constraint | LHS at $x^*$ | RHS | Slack | Binding | Shadow Price ($y_i$) |',
            '| :---: | --- | ---: | ---: | ---: | :---: | ---: |',
            ...lp.constraints.map(
              (c) =>
                `| ${c.index} | \`${escapeMdCell(c.expression)}\` | ${mlFmt(c.lhsValue)} | ${mlFmt(c.rhsValue)} | ${mlFmt(c.slack)} | ${c.binding ? 'YES' : 'No'} | **${mlFmt(c.shadowPrice)}** |`
            ),
          ].join('\n')
        : '',
    ]
      .filter((x) => x !== '')
      .join('\n');

    return {
      ok: true,
      error: '',
      mode: 'lp',
      matrix: null,
      lp,
      latex,
      numpy,
      markdownReport,
    };
  }

  // Matrix LU / QR / SVD Mode
  const { A, b } = mlParseMatrixInput(raw);
  if (!A.length || !A[0].length) {
    return {
      ok: false,
      error: 'Could not parse numeric matrix A. Example: "A:\\n4, 1, 2\\n3, 5, 1\\n1, 1, 3\\nb: 4, 7, 3".',
      mode: 'matrix',
      matrix: null,
      lp: null,
      latex: '',
      numpy: '',
      markdownReport: '',
    };
  }
  const m = A.length;
  const n = A[0].length;
  if (A.some((r) => r.length !== n)) {
    return {
      ok: false,
      error: 'Matrix rows must all have the same column count.',
      mode: 'matrix',
      matrix: null,
      lp: null,
      latex: '',
      numpy: '',
      markdownReport: '',
    };
  }
  if (m > 20 || n > 20) {
    return {
      ok: false,
      error: 'Matrix dimensions are capped at 20x20 for instant in-browser decomposition.',
      mode: 'matrix',
      matrix: null,
      lp: null,
      latex: '',
      numpy: '',
      markdownReport: '',
    };
  }
  if (b && b.length !== m) {
    return {
      ok: false,
      error: `Vector b length (${b.length}) must match matrix row count (${m}).`,
      mode: 'matrix',
      matrix: null,
      lp: null,
      latex: '',
      numpy: '',
      markdownReport: '',
    };
  }

  const isSquare = m === n;
  const lu = isSquare ? mlLuDecompose(A) : null;
  const qr = mlHouseholderQr(A);
  const svd = mlJacobiSingularValues(A);

  let condInf = Infinity;
  if (isSquare && lu && !lu.singular) {
    const normA = Math.max(...A.map((row) => row.reduce((s, v) => s + Math.abs(v), 0)));
    const invCols = [];
    for (let j = 0; j < n; j += 1) {
      const ej = new Array(n).fill(0);
      ej[j] = 1;
      invCols.push(mlLuSolveFromDecomp(lu, ej));
    }
    if (invCols.every(Boolean)) {
      let normInv = 0;
      for (let i = 0; i < n; i += 1) {
        let rowSum = 0;
        for (let j = 0; j < n; j += 1) rowSum += Math.abs(invCols[j][i]);
        if (rowSum > normInv) normInv = rowSum;
      }
      condInf = mlCleanNum(normA * normInv, 6);
    }
  }

  let x = null;
  let solverUsed = 'none';
  if (b) {
    if (isSquare && lu && !lu.singular) {
      x = mlLuSolveFromDecomp(lu, b);
      solverUsed = 'Partial-Pivoting LU';
    } else if (m >= n && svd.rank === n) {
      const qtb = new Array(m).fill(0);
      for (let i = 0; i < m; i += 1) {
        let s = 0;
        for (let r = 0; r < m; r += 1) s += qr.Q[r][i] * b[r];
        qtb[i] = s;
      }
      const xQr = new Array(n).fill(0);
      for (let i = n - 1; i >= 0; i -= 1) {
        let s = qtb[i];
        for (let j = i + 1; j < n; j += 1) s -= qr.R[i][j] * xQr[j];
        xQr[i] = s / qr.R[i][i];
      }
      x = xQr;
      solverUsed = 'Householder QR Least-Squares';
    }
  }

  let residualNorm = null;
  if (x && b) {
    let rSq = 0;
    for (let i = 0; i < m; i += 1) {
      let ax = 0;
      for (let j = 0; j < n; j += 1) ax += A[i][j] * x[j];
      const diff = ax - b[i];
      rSq += diff * diff;
    }
    residualNorm = Number(Math.sqrt(rSq).toExponential(3));
  }

  const cleanMat = (M) => M.map((r) => r.map((v) => mlCleanNum(v, 6)));
  const xClean = x ? x.map((v) => mlCleanNum(v, 6)) : null;

  const latexParts = [
    `% ${m}x${n} Matrix Factorization (Rank ${svd.rank}, cond_2 = ${mlFmt(svd.cond2)})`,
    `A = ${mlMatrixToLatex(A)}`,
    lu ? `L = ${mlMatrixToLatex(lu.L)}, \\quad U = ${mlMatrixToLatex(lu.U)}` : null,
    `Q = ${mlMatrixToLatex(qr.Q)}, \\quad R = ${mlMatrixToLatex(qr.R)}`,
    xClean ? `x = ${mlVectorToLatex(xClean)}` : null,
  ].filter(Boolean);

  const numpy = [
    'import numpy as np',
    'import scipy.linalg as la',
    '',
    `A = np.array(${JSON.stringify(A)}, dtype=float)`,
    b ? `b = np.array(${JSON.stringify(b)}, dtype=float)` : null,
    isSquare ? 'P, L, U = la.lu(A)' : null,
    'Q, R = np.linalg.qr(A, mode="complete")',
    's = np.linalg.svd(A, compute_uv=False)',
    'print("Singular values:", s, "cond_2:", np.linalg.cond(A))',
    b ? (isSquare ? 'x = np.linalg.solve(A, b)\nprint("x =", x, "residual =", np.linalg.norm(A @ x - b))' : 'x, *_ = np.linalg.lstsq(A, b, rcond=None)\nprint("x_ls =", x, "residual =", np.linalg.norm(A @ x - b))') : null,
  ]
    .filter(Boolean)
    .join('\n');

  const markdownReport = [
    `### Linear System & Matrix Decomposition Summary (${m}×${n})`,
    '| Metric | Value |',
    '| --- | --- |',
    `| Dimensions / Rank | ${m} × ${n} · **Rank ${svd.rank}** |`,
    `| Determinant $\\det(A)$ | ${lu ? (lu.singular ? '**0 (Singular)**' : `**${mlFmt(lu.det)}**`) : 'N/A (Rectangular)'} |`,
    `| Singular Values ($\\sigma$) | \`[${svd.singularValues.map((v) => mlFmt(v, 4)).join(', ')}]\` |`,
    `| Condition Number $\\kappa_2(A)$ | **${mlFmt(svd.cond2)}**${Number.isFinite(condInf) ? ` · $\\kappa_\\infty(A) = ${mlFmt(condInf)}$` : ''} |`,
    `| Householder QR Errors | $\\|QR - A\\|_F = ${qr.reconError}$ · $\\|Q^T Q - I\\|_F = ${qr.orthoError}$ |`,
    xClean
      ? `| Solution $x$ (${solverUsed}) | \`[${xClean.map((v) => mlFmt(v, 6)).join(', ')}]\` (residual $\\|Ax-b\\|_2 = ${residualNorm}$) |`
      : b
        ? '| Solution $x$ | **Singular / Rank-Deficient** (no unique solution) |'
        : '| Vector $b$ | Not provided (factorization-only mode) |',
  ].join('\n');

  return {
    ok: true,
    error: '',
    mode: 'matrix',
    matrix: {
      rows: m,
      cols: n,
      A,
      b,
      lu: lu ? { P: lu.P, L: cleanMat(lu.L), U: cleanMat(lu.U), det: lu.det, singular: lu.singular } : null,
      qr: { Q: cleanMat(qr.Q), R: cleanMat(qr.R), orthoError: qr.orthoError, reconError: qr.reconError },
      svd: { singularValues: svd.singularValues, rank: svd.rank, cond2: svd.cond2, condInf },
      x: xClean,
      residualNorm,
      solverUsed,
    },
    lp: null,
    latex: latexParts.join('\n\n'),
    numpy,
    markdownReport,
  };
}

// ============================================================================
// 60 (Tool #62). Token-Bucket / GCRA Rate Limiter & Kafka Partition / Lag Calculator
// ============================================================================

function slFormatDuration(sec) {
  if (!Number.isFinite(sec)) return 'Never (Lag Growing)';
  if (sec <= 0) return '0s (Caught Up)';
  const s = Math.ceil(sec);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const parts = [];
  if (d) parts.push(`${d}d`);
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  if (r || !parts.length) parts.push(`${r}s`);
  return parts.join(' ');
}

function slRenderRateLimitSvg(events, burst, algorithmLabel) {
  const w = 680;
  const h = 250;
  const padL = 48;
  const padR = 24;
  const padT = 34;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxT = Math.max(100, ...events.map((e) => e.timeMs));
  const sx = (t) => padL + (t / maxT) * plotW;
  const sy = (tok) => padT + plotH - (Math.max(0, Math.min(burst, tok)) / Math.max(1, burst)) * plotH;

  const tokenPath = events
    .map((e, i) => `${i === 0 ? 'M' : 'L'}${sx(e.timeMs).toFixed(1)} ${sy(e.tokensAfter).toFixed(1)}`)
    .join(' ');

  const markers = events
    .map((e) => {
      const cx = sx(e.timeMs);
      const cy = sy(e.tokensAfter);
      const fill = e.allowed ? '#10b981' : '#ef4444';
      const barTop = e.allowed ? padT + plotH - 18 : padT + plotH - 30;
      return `<line x1="${cx.toFixed(1)}" y1="${(padT + plotH).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${barTop.toFixed(1)}" stroke="${fill}" stroke-width="3" opacity="0.7"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.2" fill="${fill}" stroke="#ffffff" stroke-width="1.2"/>`;
    })
    .join('');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Rate Limiter Timeline">`,
    `<rect width="${w}" height="${h}" rx="12" fill="#0f172a"/>`,
    `<text x="${padL}" y="22" fill="#f8fafc" font-family="Inter,sans-serif" font-size="12.5" font-weight="700">${escapeHtml(algorithmLabel)} Request Allow (200) vs Reject (429) Trajectory</text>`,
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="1.2"/>`,
    `<line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#334155" stroke-width="1.2"/>`,
    `<text x="${padL - 8}" y="${padT + 4}" text-anchor="end" fill="#94a3b8" font-family="Inter,sans-serif" font-size="10">${escapeHtml(String(burst))}</text>`,
    `<text x="${padL - 8}" y="${padT + plotH}" text-anchor="end" fill="#94a3b8" font-family="Inter,sans-serif" font-size="10">0</text>`,
    `<text x="${padL}" y="${h - 14}" fill="#94a3b8" font-family="Inter,sans-serif" font-size="10">0 ms</text>`,
    `<text x="${w - padR}" y="${h - 14}" text-anchor="end" fill="#94a3b8" font-family="Inter,sans-serif" font-size="10">${escapeHtml(String(Math.round(maxT)))} ms</text>`,
    `<path d="${tokenPath}" fill="none" stroke="#38bdf8" stroke-width="2.2" opacity="0.9"/>`,
    markers,
    `<circle cx="${w - 230}" cy="18" r="4.5" fill="#10b981"/><text x="${w - 220}" y="22" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="10.5">200 Allowed</text>`,
    `<circle cx="${w - 135}" cy="18" r="4.5" fill="#ef4444"/><text x="${w - 125}" y="22" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="10.5">429 Rejected</text>`,
    '</svg>',
  ].join('');
}

/**
 * 60 (Tool #62). Simulates Token-Bucket / GCRA burst request allow vs HTTP 429 trajectories,
 * calculates Kafka partition counts, RF disk capacity & Consumer Lag catch-up ETA, and exports
 * Envoy LocalRateLimit YAML, atomic Redis Lua, and an XML-safe SVG timeline.
 */
export function simulateTokenBucketAndKafkaPartitions(inputSpec) {
  const raw = String(inputSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter rate-limiter & Kafka parameters (e.g. algorithm: token-bucket, ratePerSec: 10, burst: 5, requests: 0,20,40,60,80,100,120, throughputMBs: 65, replicationFactor: 3, retentionDays: 7, currentLag: 500000).',
      rateLimiter: null,
      kafka: null,
      envoyYaml: '',
      redisLua: '',
      svg: '',
      markdownReport: '',
    };
  }

  let algorithm = 'token-bucket';
  let ratePerSec = 10;
  let burst = 5;
  let arrivals = null;
  let burstCount = 14;
  let intervalMs = 25;

  let topic = 'orders.events';
  let throughputMBs = null;
  let msgPerSec = 5000;
  let msgSizeBytes = 2048;
  let producerPerPartitionMBs = 10;
  let consumerPerPartitionMBs = 5;
  let replicationFactor = 3;
  let retentionDays = 7;
  let currentLag = 250000;
  let consumeRatePerPartition = 1200;
  let explicitConsumeRate = null;

  for (const rawLine of raw.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    const m = line.match(/^([A-Za-z0-9_ -]+)\s*[:=]\s*(.+)$/);
    if (!m) continue;
    const key = m[1].toLowerCase().replace(/[\s_-]+/g, '');
    const val = m[2].trim();
    const num = parseFloat(val);

    if (key === 'algorithm' || key === 'algo' || key === 'mode') {
      algorithm = /gcra/i.test(val) ? 'gcra' : 'token-bucket';
    } else if (key === 'ratepersec' || key === 'rate' || key === 'rps' || key === 'refillrate') {
      if (num > 0) ratePerSec = num;
    } else if (key === 'burst' || key === 'capacity' || key === 'maxtokens') {
      if (num >= 1) burst = Math.floor(num);
    } else if (key === 'requests' || key === 'arrivals' || key === 'timestampsms') {
      const parsed = val
        .split(/[\s,;]+/)
        .map((x) => Number(x))
        .filter((x) => Number.isFinite(x) && x >= 0);
      if (parsed.length) arrivals = parsed.sort((a, b) => a - b);
    } else if (key === 'burstcount' || key === 'requestcount') {
      if (num >= 1) burstCount = Math.min(200, Math.floor(num));
    } else if (key === 'intervalms') {
      if (num >= 0) intervalMs = num;
    } else if (key === 'topic' || key === 'topicname') {
      topic = val.replace(/[^A-Za-z0-9._-]/g, '') || 'orders.events';
    } else if (key === 'throughputmbs' || key === 'targetmbs' || key === 'ingressmbs') {
      if (num > 0) throughputMBs = num;
    } else if (key === 'msgpersec' || key === 'producerate' || key === 'messagespersec') {
      if (num > 0) msgPerSec = num;
    } else if (key === 'msgsizebytes' || key === 'avgmessagebytes' || key === 'payloadbytes') {
      if (num > 0) msgSizeBytes = num;
    } else if (key === 'producerperpartitionmbs' || key === 'producercapmbs') {
      if (num > 0) producerPerPartitionMBs = num;
    } else if (key === 'consumerperpartitionmbs' || key === 'consumercapmbs') {
      if (num > 0) consumerPerPartitionMBs = num;
    } else if (key === 'replicationfactor' || key === 'rf') {
      if (num >= 1) replicationFactor = Math.min(10, Math.floor(num));
    } else if (key === 'retentiondays') {
      if (num > 0) retentionDays = num;
    } else if (key === 'retentionhours') {
      if (num > 0) retentionDays = num / 24;
    } else if (key === 'currentlag' || key === 'lag' || key === 'lagmessages') {
      if (num >= 0) currentLag = num;
    } else if (key === 'consumerperpartitionmsg' || key === 'consumerateperpartition') {
      if (num > 0) consumeRatePerPartition = num;
    } else if (key === 'totalconsumerate' || key === 'consumerate') {
      if (num > 0) explicitConsumeRate = num;
    }
  }

  if (!arrivals) {
    arrivals = [];
    for (let i = 0; i < burstCount; i += 1) {
      arrivals.push(i * intervalMs);
    }
  }

  // Run deterministic Token-Bucket or GCRA trajectory
  const events = [];
  if (algorithm === 'gcra') {
    const emissionIntervalMs = 1000 / ratePerSec;
    const burstToleranceMs = Math.max(0, burst - 1) * emissionIntervalMs;
    let tat = arrivals[0];
    for (let i = 0; i < arrivals.length; i += 1) {
      const t = arrivals[i];
      const allowAt = tat - burstToleranceMs;
      if (t + 1e-9 >= allowAt) {
        const nextTat = Math.max(t, tat) + emissionIntervalMs;
        const remainingCredit = Math.max(0, burst - (nextTat - t) / emissionIntervalMs);
        tat = nextTat;
        events.push({
          index: i + 1,
          timeMs: mlCleanNum(t, 2),
          allowed: true,
          httpStatus: 200,
          tokensAfter: mlCleanNum(remainingCredit, 3),
          retryAfterMs: 0,
        });
      } else {
        const retryAfterMs = Math.ceil(allowAt - t);
        const remainingCredit = Math.max(0, burst - (tat - t) / emissionIntervalMs);
        events.push({
          index: i + 1,
          timeMs: mlCleanNum(t, 2),
          allowed: false,
          httpStatus: 429,
          tokensAfter: mlCleanNum(remainingCredit, 3),
          retryAfterMs,
        });
      }
    }
  } else {
    let tokens = burst;
    let lastTs = arrivals[0];
    for (let i = 0; i < arrivals.length; i += 1) {
      const t = arrivals[i];
      const dtSec = Math.max(0, (t - lastTs) / 1000);
      tokens = Math.min(burst, tokens + dtSec * ratePerSec);
      lastTs = t;
      if (tokens + 1e-9 >= 1) {
        tokens = Math.max(0, tokens - 1);
        events.push({
          index: i + 1,
          timeMs: mlCleanNum(t, 2),
          allowed: true,
          httpStatus: 200,
          tokensAfter: mlCleanNum(tokens, 3),
          retryAfterMs: 0,
        });
      } else {
        const retryAfterMs = Math.ceil(((1 - tokens) / ratePerSec) * 1000);
        events.push({
          index: i + 1,
          timeMs: mlCleanNum(t, 2),
          allowed: false,
          httpStatus: 429,
          tokensAfter: mlCleanNum(tokens, 3),
          retryAfterMs,
        });
      }
    }
  }

  const allowedCount = events.filter((e) => e.allowed).length;
  const rejectedCount = events.length - allowedCount;
  const allowPct = mlCleanNum((allowedCount / Math.max(1, events.length)) * 100, 2);

  // Kafka partition sizing, RF disk capacity & consumer lag catch-up ETA
  const ingressMBs =
    throughputMBs !== null ? throughputMBs : (msgPerSec * msgSizeBytes) / (1024 * 1024);
  const partitionsByProducer = Math.max(1, Math.ceil(ingressMBs / producerPerPartitionMBs));
  const partitionsByConsumer = Math.max(1, Math.ceil(ingressMBs / consumerPerPartitionMBs));
  const recommendedPartitions = Math.max(partitionsByProducer, partitionsByConsumer);
  const rawRetentionGB = (ingressMBs * 86400 * retentionDays) / 1024;
  const totalStorageGB = rawRetentionGB * replicationFactor;
  const recommendedDiskGB = totalStorageGB * 1.25;
  const totalConsumeRate =
    explicitConsumeRate !== null ? explicitConsumeRate : recommendedPartitions * consumeRatePerPartition;
  const netDrainRate = totalConsumeRate - msgPerSec;
  let lagStatus = 'CAUGHT_UP';
  let etaSeconds = 0;
  if (currentLag > 0) {
    if (netDrainRate > 0) {
      lagStatus = 'DRAINING';
      etaSeconds = mlCleanNum(currentLag / netDrainRate, 2);
    } else {
      lagStatus = 'GROWING_LAG';
      etaSeconds = Infinity;
    }
  }

  const envoyYaml = [
    'name: envoy.filters.http.local_ratelimit',
    'typed_config:',
    '  "@type": type.googleapis.com/envoy.extensions.filters.http.local_ratelimit.v3.LocalRateLimit',
    `  stat_prefix: http_local_rate_limiter_${topic.replace(/[^A-Za-z0-9_]/g, '_')}`,
    '  token_bucket:',
    `    max_tokens: ${burst}`,
    `    tokens_per_fill: ${Math.max(1, Math.round(ratePerSec))}`,
    '    fill_interval: 1s',
    '  filter_enabled:',
    '    runtime_key: local_rate_limit_enabled',
    '    default_value: { numerator: 100, denominator: HUNDRED }',
    '  filter_enforced:',
    '    runtime_key: local_rate_limit_enforced',
    '    default_value: { numerator: 100, denominator: HUNDRED }',
  ].join('\n');

  const redisLua = [
    '-- Atomic Redis Token-Bucket Rate Limiter (invoke via FCALL or SCRIPT LOAD + EVALSHA)',
    '-- KEYS[1] = bucket_key, ARGV[1] = rate_per_sec, ARGV[2] = burst, ARGV[3] = now_ms',
    `-- Preset: rate=${ratePerSec}/s, burst=${burst}`,
    'local key = KEYS[1]',
    'local rate = tonumber(ARGV[1])',
    'local capacity = tonumber(ARGV[2])',
    'local now_ms = tonumber(ARGV[3])',
    'local state = redis.call("HMGET", key, "tokens", "ts")',
    'local tokens = tonumber(state[1]) or capacity',
    'local last_ts = tonumber(state[2]) or now_ms',
    'local delta_sec = math.max(0, (now_ms - last_ts) / 1000.0)',
    'tokens = math.min(capacity, tokens + delta_sec * rate)',
    'local allowed = 0',
    'local retry_ms = 0',
    'if tokens >= 1.0 then',
    '  tokens = tokens - 1.0',
    '  allowed = 1',
    'else',
    '  retry_ms = math.ceil(((1.0 - tokens) / rate) * 1000.0)',
    'end',
    'redis.call("HMSET", key, "tokens", tokens, "ts", now_ms)',
    'redis.call("PEXPIRE", key, math.ceil((capacity / rate) * 2000))',
    'return { allowed, math.floor(tokens * 1000) / 1000, retry_ms }',
  ].join('\n');

  const algoLabel = algorithm === 'gcra' ? 'GCRA' : 'Token Bucket';
  const svg = slRenderRateLimitSvg(events, burst, `${algoLabel} (${ratePerSec}/s, burst=${burst})`);

  const markdownReport = [
    `### Rate Limiter (${algoLabel}) & Kafka Partition Capacity Report`,
    `- **Rate Limiter**: \`${algorithm}\` · Refill **${ratePerSec} req/s** · Burst **${burst}** · Allowed **${allowedCount}/${events.length}** (${allowPct}%) · HTTP 429 Rejected **${rejectedCount}**`,
    `- **Kafka Topic \`${topic}\`**: Ingress **${mlCleanNum(ingressMBs, 2)} MB/s** → **${recommendedPartitions} partition(s)** (Producer min: ${partitionsByProducer}, Consumer min: ${partitionsByConsumer})`,
    `- **Storage (RF=${replicationFactor}, ${mlCleanNum(retentionDays, 2)}d)**: Raw **${mlCleanNum(rawRetentionGB, 2)} GB** · Replicated **${mlCleanNum(totalStorageGB, 2)} GB** · Recommended w/ 25% Headroom **${mlCleanNum(recommendedDiskGB, 2)} GB**`,
    `- **Consumer Lag Catch-Up**: Lag **${currentLag.toLocaleString('en-US')} msgs** · Net Drain **${mlCleanNum(netDrainRate, 1)} msg/s** (Consume ${mlCleanNum(totalConsumeRate, 1)} − Produce ${mlCleanNum(msgPerSec, 1)}) · Status **${lagStatus}** · ETA **${slFormatDuration(etaSeconds)}**`,
    '',
    '#### Request Trajectory (First 20 Arrivals)',
    '| # | Time (ms) | Status | Tokens Left | Retry-After (ms) |',
    '| :---: | ---: | :---: | ---: | ---: |',
    ...events
      .slice(0, 20)
      .map(
        (e) =>
          `| ${e.index} | ${e.timeMs} | ${e.allowed ? '200 OK' : '**429 REJECT**'} | ${e.tokensAfter} | ${e.retryAfterMs} |`
      ),
  ].join('\n');

  return {
    ok: true,
    error: '',
    rateLimiter: {
      algorithm,
      ratePerSec,
      burst,
      totalRequests: events.length,
      allowedCount,
      rejectedCount,
      allowPct,
      events,
    },
    kafka: {
      topic,
      ingressMBs: mlCleanNum(ingressMBs, 3),
      partitionsByProducer,
      partitionsByConsumer,
      recommendedPartitions,
      replicationFactor,
      retentionDays: mlCleanNum(retentionDays, 2),
      rawRetentionGB: mlCleanNum(rawRetentionGB, 2),
      totalStorageGB: mlCleanNum(totalStorageGB, 2),
      recommendedDiskGB: mlCleanNum(recommendedDiskGB, 2),
      currentLag,
      produceRate: msgPerSec,
      totalConsumeRate: mlCleanNum(totalConsumeRate, 2),
      netDrainRate: mlCleanNum(netDrainRate, 2),
      lagStatus,
      etaSeconds,
      etaHuman: slFormatDuration(etaSeconds),
    },
    envoyYaml,
    redisLua,
    svg,
    markdownReport,
  };
}

// ============================================================================
// 61 (Tool #63). i18n JSON Missing-Key, ICU Plural Auditor, Pseudo-Locale & TS Union
// ============================================================================

function ilFlattenObject(obj, prefix = '', out = {}) {
  if (obj === null || obj === undefined) return out;
  if (typeof obj !== 'object' || Array.isArray(obj)) {
    if (prefix) out[prefix] = String(obj);
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      ilFlattenObject(v, full, out);
    } else if (v !== undefined && v !== null) {
      out[full] = String(v);
    }
  }
  return out;
}

function ilParseLocaleBlock(text) {
  const trimmed = String(text ?? '').trim();
  if (!trimmed) return { ok: true, map: {} };
  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return { ok: true, map: ilFlattenObject(parsed) };
      }
    } catch (err) {
      return { ok: false, error: `Invalid JSON locale block: ${err.message}`, map: {} };
    }
  }
  const map = {};
  for (const rawLine of trimmed.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    const m = line.match(/^([A-Za-z0-9_.-]+)\s*[:=]\s*(.+)$/);
    if (m) {
      map[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  return { ok: true, map };
}

function ilInspectIcuAndPlaceholders(msg) {
  const str = String(msg ?? '');
  const placeholders = new Map();
  const errors = [];
  const validPluralCats = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);

  // Check brace balance & top-level ICU blocks
  let depth = 0;
  let blockStart = -1;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === '{') {
      // Handle double-curly mustache {{var}}
      if (depth === 0 && str[i + 1] === '{') {
        const endDbl = str.indexOf('}}', i + 2);
        if (endDbl !== -1) {
          const name = str.slice(i + 2, endDbl).trim();
          if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
            placeholders.set(name, placeholders.get(name) || 'string | number');
          }
          i = endDbl + 1;
          continue;
        }
      }
      if (depth === 0) blockStart = i;
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth < 0) {
        errors.push({ code: 'UNBALANCED_ICU_BRACES', message: 'Unexpected closing brace "}" without matching "{".' });
        depth = 0;
      } else if (depth === 0 && blockStart !== -1) {
        const inner = str.slice(blockStart + 1, i).trim();
        const commaIdx = inner.indexOf(',');
        if (commaIdx === -1) {
          if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(inner)) {
            placeholders.set(inner, placeholders.get(inner) || 'string | number');
          }
        } else {
          const varName = inner.slice(0, commaIdx).trim();
          const rest = inner.slice(commaIdx + 1).trim();
          const comma2 = rest.indexOf(',');
          const fmtType = (comma2 === -1 ? rest : rest.slice(0, comma2)).trim().toLowerCase();
          if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(varName)) {
            const pType = fmtType === 'plural' || fmtType === 'selectordinal' || fmtType === 'number' ? 'number' : 'string | number';
            placeholders.set(varName, pType);
          }
          if (fmtType === 'plural' || fmtType === 'selectordinal' || fmtType === 'select') {
            const body = comma2 === -1 ? '' : rest.slice(comma2 + 1).trim();
            // Parse selector branches: selector { ... }
            const selectors = [];
            let idx = 0;
            while (idx < body.length) {
              while (idx < body.length && /\s/.test(body[idx])) idx += 1;
              if (idx >= body.length) break;
              if (body.slice(idx).startsWith('offset:')) {
                idx += 7;
                while (idx < body.length && /[\s0-9+-]/.test(body[idx])) idx += 1;
                continue;
              }
              const selStart = idx;
              while (idx < body.length && !/[\s{]/.test(body[idx])) idx += 1;
              const selector = body.slice(selStart, idx).trim();
              while (idx < body.length && /\s/.test(body[idx])) idx += 1;
              if (body[idx] !== '{') {
                errors.push({
                  code: 'ICU_SYNTAX_ERROR',
                  message: `Expected "{" after ICU ${fmtType} selector "${selector || '?'}".`,
                });
                break;
              }
              let bDepth = 0;
              const bStart = idx;
              while (idx < body.length) {
                if (body[idx] === '{') bDepth += 1;
                else if (body[idx] === '}') {
                  bDepth -= 1;
                  if (bDepth === 0) {
                    idx += 1;
                    break;
                  }
                }
                idx += 1;
              }
              const branchText = body.slice(bStart + 1, idx - 1);
              selectors.push(selector);
              if (fmtType !== 'select' && !validPluralCats.has(selector) && !/^=\d+$/.test(selector)) {
                errors.push({
                  code: 'ICU_INVALID_PLURAL_CATEGORY',
                  message: `Invalid CLDR plural selector "${selector}" in {${varName}, ${fmtType}, ...}.`,
                });
              }
              // Extract nested placeholders inside branch text
              for (const nm of branchText.matchAll(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g)) {
                if (!placeholders.has(nm[1])) placeholders.set(nm[1], 'string | number');
              }
            }
            if (!selectors.includes('other')) {
              errors.push({
                code: fmtType === 'select' ? 'ICU_SELECT_MISSING_OTHER' : 'ICU_PLURAL_MISSING_OTHER',
                message: `ICU {${varName}, ${fmtType}, ...} is missing required "other {...}" fallback branch.`,
              });
            }
          }
        }
        blockStart = -1;
      }
    }
  }
  if (depth > 0) {
    errors.push({ code: 'UNBALANCED_ICU_BRACES', message: `${depth} unclosed "{" brace(s) detected.` });
  }

  // Also capture printf / Ruby %{var} tokens
  for (const pm of str.matchAll(/%\{([A-Za-z_][A-Za-z0-9_]*)\}/g)) {
    placeholders.set(pm[1], placeholders.get(pm[1]) || 'string | number');
  }

  return { placeholders, errors };
}

const IL_PSEUDO_MAP = {
  a: 'á', b: 'ƀ', c: 'ç', d: 'đ', e: 'é', f: 'ƒ', g: 'ğ', h: 'ĥ', i: 'í', j: 'ĵ',
  k: 'ķ', l: 'ĺ', m: 'ɱ', n: 'ñ', o: 'ö', p: 'þ', q: 'ǫ', r: 'ŕ', s: 'š', t: 'ţ',
  u: 'ü', v: 'ṽ', w: 'ŵ', x: 'ẋ', y: 'ý', z: 'ž',
  A: 'Á', B: 'Ɓ', C: 'Ç', D: 'Đ', E: 'É', F: 'Ƒ', G: 'Ğ', H: 'Ĥ', I: 'Í', J: 'Ĵ',
  K: 'Ķ', L: 'Ĺ', M: 'Ṁ', N: 'Ñ', O: 'Ö', P: 'Þ', Q: 'Ǫ', R: 'Ŕ', S: 'Š', T: 'Ţ',
  U: 'Ü', V: 'Ṽ', W: 'Ŵ', X: 'Ẋ', Y: 'Ý', Z: 'Ž',
};

function ilPseudoTransformPlain(text) {
  let out = '';
  for (const ch of text) {
    const mapped = IL_PSEUDO_MAP[ch] || ch;
    out += mapped;
    if (/[aeiouAEIOU]/.test(ch)) out += mapped;
  }
  return out;
}

function ilPseudoLocalizeMessage(msg) {
  const str = String(msg ?? '');
  let out = '';
  let i = 0;
  while (i < str.length) {
    // Preserve HTML tags verbatim
    if (str[i] === '<') {
      const end = str.indexOf('>', i);
      if (end !== -1) {
        out += str.slice(i, end + 1);
        i = end + 1;
        continue;
      }
    }
    // Preserve ICU / placeholder blocks verbatim (or pseudo-localize only inner plural branch literals)
    if (str[i] === '{') {
      let depth = 0;
      const start = i;
      while (i < str.length) {
        if (str[i] === '{') depth += 1;
        else if (str[i] === '}') {
          depth -= 1;
          if (depth === 0) {
            i += 1;
            break;
          }
        }
        i += 1;
      }
      out += str.slice(start, i);
      continue;
    }
    let j = i;
    while (j < str.length && str[j] !== '{' && str[j] !== '<') j += 1;
    out += ilPseudoTransformPlain(str.slice(i, j));
    i = j;
  }
  return `[!! ${out} !!]`;
}

/**
 * 61 (Tool #63). Compares base vs target i18n JSON/key-value catalogs, validates ICU plural/select
 * syntax & placeholder parity, flags UI string expansion overflow risks, and generates deterministic
 * pseudo-locale JSON plus a strict TypeScript I18nKey union & parameter map.
 */
export function auditI18nJsonKeysAndIcuPlurals(inputSpec, targetSpec = '') {
  const raw = String(inputSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const rawTargetArg = String(targetSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();

  if (!raw) {
    return {
      ok: false,
      error: 'Provide base and target locale JSON/key-value catalogs (separated by "---" or {"base": {...}, "target": {...}}).',
      stats: null,
      missingKeys: [],
      extraKeys: [],
      issues: [],
      overflowRisks: [],
      pseudoLocale: {},
      pseudoLocaleJson: '',
      typescriptTypes: '',
      markdownReport: '',
    };
  }

  let baseRaw = raw;
  let targetRaw = rawTargetArg;

  if (!targetRaw) {
    if (raw.startsWith('{')) {
      try {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object' && obj.base && obj.target) {
          baseRaw = JSON.stringify(obj.base);
          targetRaw = JSON.stringify(obj.target);
        }
      } catch {
        // Check --- separator below
      }
    }
    if (!targetRaw && /^---\s*$/m.test(raw)) {
      const parts = raw.split(/^---\s*$/m);
      baseRaw = parts[0].trim().replace(/^(?:base|en|source)\s*:[ \t]*(?:\n|(?=\{))/i, '').trim();
      targetRaw = parts
        .slice(1)
        .join('\n')
        .trim()
        .replace(/^(?:target|de|fr|ja|zh)\s*:[ \t]*(?:\n|(?=\{))/i, '')
        .trim();
    } else if (!targetRaw && /^target\s*:/im.test(raw)) {
      const idx = raw.search(/^target\s*:/im);
      baseRaw = raw.slice(0, idx).trim().replace(/^(?:base|en|source)\s*:[ \t]*(?:\n|(?=\{))/i, '').trim();
      targetRaw = raw.slice(idx).trim().replace(/^target\s*:[ \t]*(?:\n|(?=\{))/i, '').trim();
    }
  }

  const parsedBase = ilParseLocaleBlock(baseRaw);
  if (!parsedBase.ok) {
    return { ok: false, error: parsedBase.error, stats: null, missingKeys: [], extraKeys: [], issues: [], overflowRisks: [], pseudoLocale: {}, pseudoLocaleJson: '', typescriptTypes: '', markdownReport: '' };
  }
  const parsedTarget = ilParseLocaleBlock(targetRaw);
  if (!parsedTarget.ok) {
    return { ok: false, error: parsedTarget.error, stats: null, missingKeys: [], extraKeys: [], issues: [], overflowRisks: [], pseudoLocale: {}, pseudoLocaleJson: '', typescriptTypes: '', markdownReport: '' };
  }

  const baseMap = parsedBase.map;
  const targetMap = parsedTarget.map;
  const baseKeys = Object.keys(baseMap).sort();
  const targetKeys = Object.keys(targetMap).sort();
  if (!baseKeys.length) {
    return { ok: false, error: 'Base locale catalog contains zero keys.', stats: null, missingKeys: [], extraKeys: [], issues: [], overflowRisks: [], pseudoLocale: {}, pseudoLocaleJson: '', typescriptTypes: '', markdownReport: '' };
  }

  const baseSet = new Set(baseKeys);
  const missingKeys = [];
  const extraKeys = targetKeys.filter((k) => !baseSet.has(k));
  const issues = [];
  const overflowRisks = [];
  const pseudoLocale = {};
  const keyParamTypes = new Map();

  for (const key of baseKeys) {
    const baseVal = baseMap[key];
    const baseInfo = ilInspectIcuAndPlaceholders(baseVal);
    keyParamTypes.set(key, baseInfo.placeholders);
    pseudoLocale[key] = ilPseudoLocalizeMessage(baseVal);

    for (const err of baseInfo.errors) {
      issues.push({ key, locale: 'base', severity: 'ERROR', code: err.code, message: err.message });
    }

    const hasTarget = Object.prototype.hasOwnProperty.call(targetMap, key) && String(targetMap[key]).trim() !== '';
    if (!hasTarget) {
      missingKeys.push(key);
      issues.push({ key, locale: 'target', severity: 'ERROR', code: 'MISSING_KEY', message: `Key "${key}" is missing or empty in target locale.` });
      continue;
    }

    const targetVal = targetMap[key];
    const targetInfo = ilInspectIcuAndPlaceholders(targetVal);
    for (const err of targetInfo.errors) {
      issues.push({ key, locale: 'target', severity: 'ERROR', code: err.code, message: err.message });
    }

    // Placeholder parity audit
    const baseVars = [...baseInfo.placeholders.keys()].sort();
    const targetVars = [...targetInfo.placeholders.keys()].sort();
    const missingVars = baseVars.filter((v) => !targetInfo.placeholders.has(v));
    const extraVars = targetVars.filter((v) => !baseInfo.placeholders.has(v));
    if (missingVars.length || extraVars.length) {
      issues.push({
        key,
        locale: 'target',
        severity: 'ERROR',
        code: 'PLACEHOLDER_MISMATCH',
        message: `Placeholder mismatch on "${key}":${missingVars.length ? ` missing {${missingVars.join('}, {')}}` : ''}${extraVars.length ? ` unexpected {${extraVars.join('}, {')}}` : ''}.`,
      });
    }

    // UI String Expansion Overflow Risk (exclude ICU syntax overhead by stripping {..} or comparing rendered lengths)
    const baseLen = baseVal.length;
    const targetLen = targetVal.length;
    const ratio = baseLen > 0 ? targetLen / baseLen : 1;
    const shortUiOverflow = baseLen <= 20 && targetLen - baseLen >= 8 && ratio >= 1.35;
    const longUiOverflow = baseLen > 20 && ratio >= 1.4;
    if (shortUiOverflow || longUiOverflow) {
      const risk = {
        key,
        baseLength: baseLen,
        targetLength: targetLen,
        expansionPct: mlCleanNum((ratio - 1) * 100, 1),
        severity: ratio >= 1.6 || shortUiOverflow ? 'HIGH' : 'MEDIUM',
      };
      overflowRisks.push(risk);
      issues.push({
        key,
        locale: 'target',
        severity: 'WARN',
        code: 'UI_EXPANSION_OVERFLOW',
        message: `"${key}" expanded +${risk.expansionPct}% (${baseLen}ch → ${targetLen}ch) — risk of button/nav truncation.`,
      });
    }
  }

  for (const key of extraKeys) {
    issues.push({ key, locale: 'target', severity: 'WARN', code: 'EXTRA_ORPHAN_KEY', message: `Orphan key "${key}" exists in target locale but not in base.` });
  }

  const translatedCount = baseKeys.length - missingKeys.length;
  const coveragePct = mlCleanNum((translatedCount / baseKeys.length) * 100, 1);
  const icuErrorCount = issues.filter((i) => i.code.startsWith('ICU_') || i.code === 'UNBALANCED_ICU_BRACES').length;
  const placeholderMismatchCount = issues.filter((i) => i.code === 'PLACEHOLDER_MISMATCH').length;

  const tsLines = [
    '// Auto-generated by Nana Studio I18nLoom Auditor',
    'export type I18nKey =',
    ...baseKeys.map((k, idx) => `  | '${k.replace(/'/g, "\\'")}'${idx === baseKeys.length - 1 ? ';' : ''}`),
    '',
    'export interface I18nParamsMap {',
    ...baseKeys.map((k) => {
      const pMap = keyParamTypes.get(k);
      if (!pMap || pMap.size === 0) return `  '${k.replace(/'/g, "\\'")}': Record<string, never>;`;
      const fields = [...pMap.entries()].map(([name, t]) => `${name}: ${t}`).join('; ');
      return `  '${k.replace(/'/g, "\\'")}': { ${fields} };`;
    }),
    '}',
  ];
  const typescriptTypes = tsLines.join('\n');
  const pseudoLocaleJson = JSON.stringify(pseudoLocale, null, 2);

  const markdownReport = [
    '### i18n Localization, ICU Plural & Overflow Audit',
    `- **Base Keys**: ${baseKeys.length} · **Target Keys**: ${targetKeys.length} · **Coverage**: **${coveragePct}%** (${translatedCount}/${baseKeys.length})`,
    `- **Missing Keys**: **${missingKeys.length}** · **Extra Orphan Keys**: ${extraKeys.length} · **ICU Errors**: **${icuErrorCount}** · **Placeholder Mismatches**: **${placeholderMismatchCount}** · **UI Overflow Risks**: **${overflowRisks.length}**`,
    '',
    issues.length
      ? [
          '#### Audit Findings',
          '| Severity | Code | Key | Details |',
          '| :---: | --- | --- | --- |',
          ...issues.map(
            (iss) =>
              `| **${iss.severity}** | \`${iss.code}\` | \`${escapeMdCell(iss.key)}\` | ${escapeMdCell(iss.message)} |`
          ),
        ].join('\n')
      : '#### Audit Findings\n- All keys, ICU plural clauses, placeholders, and string expansion bounds passed cleanly.',
  ].join('\n');

  return {
    ok: true,
    error: '',
    stats: {
      baseKeyCount: baseKeys.length,
      targetKeyCount: targetKeys.length,
      translatedCount,
      missingCount: missingKeys.length,
      extraCount: extraKeys.length,
      icuErrorCount,
      placeholderMismatchCount,
      overflowRiskCount: overflowRisks.length,
      coveragePct,
    },
    missingKeys,
    extraKeys,
    issues,
    overflowRisks,
    pseudoLocale,
    pseudoLocaleJson,
    typescriptTypes,
    markdownReport,
  };
}

// ============================================================================
// 62 (Tool #64). Offline HTML Broken #Hash Link, rel=noopener, Mixed HTTP & SEO Meta Auditor
// ============================================================================

function llGetAttr(attrs, name) {
  const re = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>` + '`' + `]+))`, 'i');
  const m = String(attrs || '').match(re);
  if (!m) return null;
  return m[1] ?? m[2] ?? m[3] ?? '';
}

/**
 * 62 (Tool #64). Performs a 100% offline local audit of pasted HTML markup for SEO metadata
 * (<title> 30-65ch, <meta description> 70-165ch, canonical, 4/4 OG, JSON-LD syntax), broken in-page
 * #hash anchors, target="_blank" missing rel="noopener", mixed http:// content, and <img> alt/dimensions.
 */
export function auditHtmlLinksAndSerpMetaOffline(htmlSnippet) {
  const raw = String(htmlSnippet ?? '').trim();
  if (!raw || !/<[a-z][^>]*>/i.test(raw)) {
    return {
      ok: false,
      error: 'Paste an HTML document or snippet (containing <head>, <a>, <img>, etc.) to run the offline SEO & link security audit.',
      score: 0,
      seoScore: 0,
      securityScore: 0,
      grade: 'F',
      meta: null,
      links: null,
      images: null,
      findings: [],
      markdownChecklist: '',
    };
  }

  const findings = [];
  let seoPenalty = 0;
  let secPenalty = 0;
  const addFinding = (code, severity, category, penalty, message, detail = '') => {
    findings.push({ code, severity, category, message, detail });
    if (category === 'SEO') seoPenalty += penalty;
    else secPenalty += penalty;
  };

  // 1. <title> (30-65ch)
  const titleMatch = raw.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : '';
  const titleLength = titleText.length;
  if (!titleText) {
    addFinding('TITLE_MISSING', 'ERROR', 'SEO', 16, 'Missing <title> tag in document <head>.');
  } else if (titleLength < 30) {
    addFinding('TITLE_TOO_SHORT', 'WARN', 'SEO', 6, `<title> is too short (${titleLength}ch; recommended 30–65ch).`, titleText);
  } else if (titleLength > 65) {
    addFinding('TITLE_TOO_LONG', 'WARN', 'SEO', 6, `<title> exceeds 65ch (${titleLength}ch) and will truncate in Google SERP.`, titleText);
  }

  // 2. <meta name="description"> (70-165ch)
  let descText = '';
  const ogMap = new Map();
  for (const mm of raw.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = mm[1];
    const nameAttr = (llGetAttr(attrs, 'name') || '').toLowerCase();
    const propAttr = (llGetAttr(attrs, 'property') || '').toLowerCase();
    const contentAttr = decodeHtmlEntities(llGetAttr(attrs, 'content') || '').trim();
    if (nameAttr === 'description' && !descText) descText = contentAttr;
    if (propAttr.startsWith('og:') && contentAttr) ogMap.set(propAttr, contentAttr);
  }
  const descriptionLength = descText.length;
  if (!descText) {
    addFinding('META_DESC_MISSING', 'ERROR', 'SEO', 16, 'Missing <meta name="description"> tag.');
  } else if (descriptionLength < 70) {
    addFinding('META_DESC_TOO_SHORT', 'WARN', 'SEO', 6, `<meta description> is short (${descriptionLength}ch; recommended 70–165ch).`);
  } else if (descriptionLength > 165) {
    addFinding('META_DESC_TOO_LONG', 'WARN', 'SEO', 6, `<meta description> exceeds 165ch (${descriptionLength}ch) and may truncate in SERP.`);
  }

  // 3. Canonical link
  let canonical = '';
  for (const lm of raw.matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = lm[1];
    const rel = (llGetAttr(attrs, 'rel') || '').toLowerCase();
    const href = (llGetAttr(attrs, 'href') || '').trim();
    if (rel.split(/\s+/).includes('canonical')) {
      canonical = href;
      break;
    }
  }
  if (!canonical) {
    addFinding('CANONICAL_MISSING', 'ERROR', 'SEO', 10, 'Missing <link rel="canonical" href="..."> tag.');
  } else if (!/^https?:\/\//i.test(canonical)) {
    addFinding('CANONICAL_NOT_ABSOLUTE', 'WARN', 'SEO', 5, `Canonical URL "${canonical}" should be an absolute https:// URL.`);
  }

  // 4. 4/4 OpenGraph tags
  const requiredOg = ['og:title', 'og:description', 'og:type', 'og:url'];
  const ogPresent = requiredOg.filter((k) => ogMap.has(k));
  const ogMissing = requiredOg.filter((k) => !ogMap.has(k));
  if (ogMissing.length > 0) {
    addFinding(
      'OG_TAGS_INCOMPLETE',
      ogMissing.length >= 3 ? 'ERROR' : 'WARN',
      'SEO',
      Math.min(14, ogMissing.length * 4),
      `OpenGraph coverage ${ogPresent.length}/4 — missing ${ogMissing.join(', ')}.`
    );
  }

  // 5. JSON-LD blocks
  const jsonLdBlocks = [...raw.matchAll(/<script\b([^>]*type=["']application\/ld\+json["'][^>]*)>([\s\S]*?)<\/script>/gi)];
  let jsonLdValid = 0;
  if (!jsonLdBlocks.length) {
    addFinding('JSONLD_MISSING', 'WARN', 'SEO', 8, 'No <script type="application/ld+json"> structured data found.');
  } else {
    jsonLdBlocks.forEach((blk, idx) => {
      try {
        JSON.parse(blk[2]);
        jsonLdValid += 1;
      } catch (err) {
        addFinding('JSONLD_SYNTAX_ERROR', 'ERROR', 'SEO', 14, `JSON-LD block #${idx + 1} failed JSON.parse: ${err.message}`);
      }
    });
  }

  // Strip script/style bodies for DOM anchor, link, mixed-content & image scans (keep opening tags for src checks)
  const domWithoutInlineCode = raw
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, '<script$1></script>')
    .replace(/<style\b([^>]*)>[\s\S]*?<\/style>/gi, '<style$1></style>');

  // Collect all valid in-page anchor targets (id="..." and <a name="...">)
  const validIds = new Set();
  for (const idm of domWithoutInlineCode.matchAll(/\bid\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))/gi)) {
    const idVal = (idm[1] ?? idm[2] ?? idm[3] ?? '').trim();
    if (idVal) validIds.add(idVal);
  }
  for (const am of domWithoutInlineCode.matchAll(/<a\b([^>]*)>/gi)) {
    const nameVal = (llGetAttr(am[1], 'name') || '').trim();
    if (nameVal) validIds.add(nameVal);
  }

  // 6. Audit all <a> links: broken #hash, unsafe target="_blank", empty/javascript: href
  let totalLinks = 0;
  let hashLinks = 0;
  const brokenHashTargets = [];
  let unsafeBlankCount = 0;
  let emptyOrJsHrefCount = 0;

  for (const am of domWithoutInlineCode.matchAll(/<a\b([^>]*)>/gi)) {
    totalLinks += 1;
    const attrs = am[1];
    const hrefRaw = llGetAttr(attrs, 'href');
    const href = hrefRaw === null ? '' : hrefRaw.trim();
    const target = (llGetAttr(attrs, 'target') || '').toLowerCase();
    const relTokens = (llGetAttr(attrs, 'rel') || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (hrefRaw !== null && (href === '' || /^javascript:/i.test(href))) {
      emptyOrJsHrefCount += 1;
      addFinding('UNSAFE_OR_EMPTY_HREF', 'WARN', 'SECURITY', Math.min(8, emptyOrJsHrefCount <= 2 ? 8 : 0), `Anchor uses empty or javascript: href ("${href || '(empty)'}").`);
    }

    if (href.startsWith('#') && href.length > 1) {
      hashLinks += 1;
      const targetId = decodeURIComponent(href.slice(1));
      if (targetId.toLowerCase() !== 'top' && !validIds.has(targetId)) {
        brokenHashTargets.push(href);
        addFinding(
          'BROKEN_HASH_ANCHOR',
          'ERROR',
          'SECURITY',
          brokenHashTargets.length <= 3 ? 12 : 0,
          `In-page anchor "${href}" does not match any element id or <a name> in the document.`
        );
      }
    }

    if (target === '_blank' && !relTokens.includes('noopener')) {
      unsafeBlankCount += 1;
      addFinding(
        'UNSAFE_TARGET_BLANK',
        'ERROR',
        'SECURITY',
        unsafeBlankCount <= 3 ? 12 : 0,
        `Link "${href || '(no href)'}" opens with target="_blank" without rel="noopener".`
      );
    }
  }

  // 7. Mixed content http:// audit across active & passive tags
  let mixedContentCount = 0;
  for (const tm of domWithoutInlineCode.matchAll(/<(script|link|iframe|img|audio|video|source)\b([^>]*)>/gi)) {
    const tag = tm[1].toLowerCase();
    const attrs = tm[2];
    const url = (llGetAttr(attrs, 'src') || (tag === 'link' ? llGetAttr(attrs, 'href') : '') || '').trim();
    if (!/^http:\/\//i.test(url)) continue;
    if (tag === 'link') {
      const rel = (llGetAttr(attrs, 'rel') || '').toLowerCase();
      if (!rel.includes('stylesheet') && !rel.includes('preload') && !rel.includes('icon')) continue;
    }
    mixedContentCount += 1;
    const isActive = tag === 'script' || tag === 'iframe' || tag === 'link';
    addFinding(
      isActive ? 'MIXED_CONTENT_ACTIVE' : 'MIXED_CONTENT_PASSIVE',
      isActive ? 'ERROR' : 'WARN',
      'SECURITY',
      mixedContentCount <= 3 ? (isActive ? 16 : 9) : 0,
      `Insecure http:// ${isActive ? 'active' : 'passive'} resource in <${tag}>: "${url}".`
    );
  }

  // 8. Image alt & explicit width/height (CLS) audit
  let totalImages = 0;
  let missingAltCount = 0;
  let missingDimensionsCount = 0;
  for (const im of domWithoutInlineCode.matchAll(/<img\b([^>]*)>/gi)) {
    totalImages += 1;
    const attrs = im[1];
    const alt = llGetAttr(attrs, 'alt');
    const width = llGetAttr(attrs, 'width');
    const height = llGetAttr(attrs, 'height');
    const src = llGetAttr(attrs, 'src') || '(inline)';
    if (alt === null) {
      missingAltCount += 1;
      addFinding(
        'IMG_MISSING_ALT',
        'ERROR',
        'SEO',
        missingAltCount <= 2 ? 8 : 0,
        `Image "${src}" is missing an alt attribute.`
      );
    }
    if (!width || !height) {
      missingDimensionsCount += 1;
      addFinding(
        'IMG_MISSING_DIMENSIONS',
        'WARN',
        'SEO',
        missingDimensionsCount <= 2 ? 5 : 0,
        `Image "${src}" lacks explicit width and height attributes (CLS layout shift risk).`
      );
    }
  }

  const seoScore = Math.max(0, Math.min(100, 100 - seoPenalty));
  const securityScore = Math.max(0, Math.min(100, 100 - secPenalty));
  const score = Math.round((seoScore + securityScore) / 2);
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';

  const markdownChecklist = [
    '### Offline HTML SEO Meta & Link Security Audit',
    `- **Overall Score**: **${score}/100 (Grade ${grade})** · **SEO Score**: ${seoScore}/100 · **Link & Security Score**: ${securityScore}/100`,
    `- **Meta Summary**: \`<title>\` ${titleLength}ch · \`<meta description>\` ${descriptionLength}ch · Canonical ${canonical ? 'OK' : 'MISSING'} · OpenGraph **${ogPresent.length}/4** · JSON-LD **${jsonLdValid}/${jsonLdBlocks.length}** valid`,
    `- **Link & Media Scan**: ${totalLinks} link(s) · Broken \`#hash\`: **${brokenHashTargets.length}** · Unsafe \`_blank\`: **${unsafeBlankCount}** · Mixed \`http://\`: **${mixedContentCount}** · Images missing \`alt\`/dims: **${missingAltCount}/${missingDimensionsCount}**`,
    '',
    findings.length
      ? '#### Remediation Checklist\n' +
        findings.map((f) => `- [ ] **[${f.severity}] \`${f.code}\`** (${f.category}): ${f.message}`).join('\n')
      : '#### Remediation Checklist\n- [x] Zero SEO metadata, link security, mixed-content, or image CLS issues found.',
  ].join('\n');

  return {
    ok: true,
    error: '',
    score,
    seoScore,
    securityScore,
    grade,
    meta: {
      title: titleText,
      titleLength,
      description: descText,
      descriptionLength,
      canonical,
      ogPresent,
      ogMissing,
      jsonLdCount: jsonLdBlocks.length,
      jsonLdValid,
    },
    links: {
      total: totalLinks,
      hashLinks,
      brokenHashTargets,
      unsafeBlankCount,
      mixedContentCount,
      emptyOrJsHrefCount,
    },
    images: {
      total: totalImages,
      missingAltCount,
      missingDimensionsCount,
    },
    findings,
    markdownChecklist,
  };
}

// ============================================================================
// 63 (Tool #65). Factory Conveyor Belt / Splitter / Merger / Mixer / Smelter DAG Simulator
// ============================================================================

function flRenderFactoryDagSvg(nodes, edges, layers, bottleneckId, hasCycle, cycleNodes) {
  const layerGroups = new Map();
  for (const node of nodes) {
    const l = layers.get(node.id) ?? 0;
    if (!layerGroups.has(l)) layerGroups.set(l, []);
    layerGroups.get(l).push(node);
  }
  const maxLayer = Math.max(0, ...layerGroups.keys());
  const maxPerLayer = Math.max(1, ...[...layerGroups.values()].map((g) => g.length));
  const colGap = 152;
  const rowGap = 78;
  const boxW = 114;
  const boxH = 48;
  const padX = 34;
  const padY = hasCycle ? 56 : 36;
  const w = Math.max(540, padX * 2 + maxLayer * colGap + boxW);
  const h = Math.max(240, padY + maxPerLayer * rowGap + 30);

  const pos = new Map();
  for (let l = 0; l <= maxLayer; l += 1) {
    const grp = layerGroups.get(l) || [];
    const totalH = (grp.length - 1) * rowGap;
    const startY = padY + ((maxPerLayer - 1) * rowGap - totalH) / 2;
    grp.forEach((node, idx) => {
      pos.set(node.id, { x: padX + l * colGap, y: startY + idx * rowGap });
    });
  }

  const palette = {
    source: { fill: '#065f46', stroke: '#34d399' },
    splitter: { fill: '#075985', stroke: '#38bdf8' },
    merger: { fill: '#4c1d95', stroke: '#a78bfa' },
    smelter: { fill: '#9a3412', stroke: '#fb923c' },
    mixer: { fill: '#831843', stroke: '#f472b6' },
    belt: { fill: '#1e293b', stroke: '#94a3b8' },
    sink: { fill: '#78350f', stroke: '#fbbf24' },
  };
  const cycleSet = new Set(cycleNodes);

  const edgesSvg = edges
    .map((e) => {
      const p1 = pos.get(e.from);
      const p2 = pos.get(e.to);
      if (!p1 || !p2) return '';
      const x1 = p1.x + boxW;
      const y1 = p1.y + boxH / 2;
      const x2 = p2.x;
      const y2 = p2.y + boxH / 2;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 6;
      const isBack = x2 < x1;
      const stroke = isBack || (cycleSet.has(e.from) && cycleSet.has(e.to)) ? '#ef4444' : e.saturated ? '#f59e0b' : '#64748b';
      const pathD = isBack
        ? `M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + 40).toFixed(1)} ${(y1 - 44).toFixed(1)}, ${(x2 - 40).toFixed(1)} ${(y2 - 44).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`
        : `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)}, ${mx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      return `<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="2.4" marker-end="url(#fl-arrow)"/><text x="${mx.toFixed(1)}" y="${(isBack ? Math.min(y1, y2) - 34 : my).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-family="Inter,sans-serif" font-size="9.5" font-weight="600">${escapeHtml(`${mlCleanNum(e.flow, 1)}/m`)}</text>`;
    })
    .join('');

  const nodesSvg = nodes
    .map((n) => {
      const p = pos.get(n.id);
      if (!p) return '';
      const pal = palette[n.type] || palette.belt;
      const isBn = n.id === bottleneckId;
      const isCyc = cycleSet.has(n.id);
      const ring =
        isBn || isCyc
          ? `<rect x="${(p.x - 4).toFixed(1)}" y="${(p.y - 4).toFixed(1)}" width="${boxW + 8}" height="${boxH + 8}" rx="11" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5 3"/>`
          : '';
      return [
        ring,
        `<rect x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${boxW}" height="${boxH}" rx="8" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.8"/>`,
        `<text x="${(p.x + boxW / 2).toFixed(1)}" y="${(p.y + 18).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-family="Inter,sans-serif" font-size="11" font-weight="700">${escapeHtml(n.id)}</text>`,
        `<text x="${(p.x + boxW / 2).toFixed(1)}" y="${(p.y + 34).toFixed(1)}" text-anchor="middle" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="9.5">${escapeHtml(`${n.type} · ${mlCleanNum(n.outflow, 1)}/${n.cap}/m`)}</text>`,
      ].join('');
    })
    .join('');

  const banner = hasCycle
    ? `<rect x="16" y="10" width="${w - 32}" height="24" rx="6" fill="#7f1d1d"/><text x="${(w / 2).toFixed(1)}" y="26" text-anchor="middle" fill="#fecaca" font-family="Inter,sans-serif" font-size="11" font-weight="700">CYCLE DETECTED: ${escapeHtml(cycleNodes.join(', '))}</text>`
    : `<text x="18" y="22" fill="#e2e8f0" font-family="Inter,sans-serif" font-size="11.5" font-weight="700">FactoryLoom Steady-State Belt Flow DAG (items/min)</text>`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Factory Conveyor Belt Flow Diagram">`,
    '<defs><marker id="fl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#94a3b8"/></marker></defs>',
    `<rect width="${w}" height="${h}" rx="12" fill="#0f172a"/>`,
    banner,
    edgesSvg,
    nodesSvg,
    '</svg>',
  ].join('');
}

/**
 * 63 (Tool #65). Parses a factory conveyor belt / splitter / merger / mixer / smelter DAG,
 * detects cycles via Kahn topological sort, calculates steady-state items/min throughput and
 * bottleneck nodes/belts, and outputs an XML-safe inline SVG factory flow diagram.
 */
export function simulateConveyorBeltThroughputDag(gridSpec) {
  const raw = String(gridSpec ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!raw) {
    return {
      ok: false,
      error: 'Enter factory nodes ("source IronMine rate=60", "splitter S1 cap=60", "smelter F1 cap=25", "sink Hub target=40") and belt links ("IronMine -> S1 -> F1 -> Hub").',
      hasCycle: false,
      cycleNodes: [],
      topoOrder: [],
      nodes: [],
      edges: [],
      totalSinkThroughput: 0,
      sinks: [],
      bottleneck: null,
      contractMet: false,
      svg: '',
      markdownReport: '',
    };
  }

  const nodeMap = new Map();
  const edges = [];

  const ensureNode = (id, defaultType = 'belt') => {
    if (!nodeMap.has(id)) {
      nodeMap.set(id, {
        id,
        type: defaultType,
        rate: defaultType === 'source' ? 60 : 0,
        cap: 60,
        ratio: 1,
        target: null,
      });
    }
    return nodeMap.get(id);
  };

  for (const rawLine of raw.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    // Node declaration: <type> <id> [rate=..] [cap=..] [ratio=..] [target=..]
    const nodeM = line.match(/^(source|belt|conveyor|splitter|merger|smelter|mixer|sink)\s+([A-Za-z0-9_-]+)(.*)$/i);
    if (nodeM) {
      const rawType = nodeM[1].toLowerCase();
      const type = rawType === 'conveyor' ? 'belt' : rawType;
      const id = nodeM[2];
      const rest = nodeM[3] || '';
      const node = ensureNode(id, type);
      node.type = type;
      const rateM = rest.match(/rate\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const capM = rest.match(/cap(?:acity)?\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const ratioM = rest.match(/ratio\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const targetM = rest.match(/target\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const bareNum = !rateM && !capM ? rest.trim().match(/^(\d+(?:\.\d+)?)$/) : null;

      if (type === 'source') {
        node.rate = rateM ? parseFloat(rateM[1]) : bareNum ? parseFloat(bareNum[1]) : 60;
        node.cap = capM ? parseFloat(capM[1]) : node.rate;
      } else {
        if (capM) node.cap = parseFloat(capM[1]);
        else if (bareNum) node.cap = parseFloat(bareNum[1]);
        else if (type === 'sink') node.cap = 1000;
      }
      if (ratioM) node.ratio = Math.max(0.01, parseFloat(ratioM[1]));
      if (targetM) node.target = parseFloat(targetM[1]);
      continue;
    }

    // Edge declaration: [edge] A -> B [-> C ...] [cap=..] [w=..]
    if (line.includes('->')) {
      const stripped = line.replace(/^edge\s+/i, '');
      const capM = stripped.match(/cap(?:acity)?\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const wM = stripped.match(/(?:weight|w)\s*[:=]\s*(\d+(?:\.\d+)?)/i);
      const cleanChain = stripped
        .replace(/(?:cap(?:acity)?|weight|w)\s*[:=]\s*\d+(?:\.\d+)?/gi, '')
        .trim();
      const chain = cleanChain
        .split(/\s*->\s*/)
        .map((s) => s.trim())
        .filter((s) => /^[A-Za-z0-9_-]+$/.test(s));
      const edgeCap = capM ? parseFloat(capM[1]) : Infinity;
      const weight = wM ? Math.max(0.01, parseFloat(wM[1])) : 1;
      for (let i = 0; i < chain.length - 1; i += 1) {
        ensureNode(chain[i], 'belt');
        ensureNode(chain[i + 1], 'belt');
        edges.push({ from: chain[i], to: chain[i + 1], cap: edgeCap, weight, flow: 0, offered: 0, saturated: false });
      }
    }
  }

  if (nodeMap.size < 2 || !edges.length) {
    return {
      ok: false,
      error: 'Define at least 2 nodes and 1 conveyor edge ("A -> B").',
      hasCycle: false,
      cycleNodes: [],
      topoOrder: [],
      nodes: [],
      edges: [],
      totalSinkThroughput: 0,
      sinks: [],
      bottleneck: null,
      contractMet: false,
      svg: '',
      markdownReport: '',
    };
  }

  // Kahn's topological sort + cycle detection
  const inDegree = new Map();
  const outEdgesMap = new Map();
  const inEdgesMap = new Map();
  for (const id of nodeMap.keys()) {
    inDegree.set(id, 0);
    outEdgesMap.set(id, []);
    inEdgesMap.set(id, []);
  }
  for (const e of edges) {
    inDegree.set(e.to, (inDegree.get(e.to) || 0) + 1);
    outEdgesMap.get(e.from).push(e);
    inEdgesMap.get(e.to).push(e);
  }

  const queue = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(id);
  }
  const topoOrder = [];
  const layers = new Map();
  for (const id of queue) layers.set(id, 0);

  while (queue.length) {
    const u = queue.shift();
    topoOrder.push(u);
    const uLayer = layers.get(u) ?? 0;
    for (const e of outEdgesMap.get(u)) {
      const nd = inDegree.get(e.to) - 1;
      inDegree.set(e.to, nd);
      layers.set(e.to, Math.max(layers.get(e.to) ?? 0, uLayer + 1));
      if (nd === 0) queue.push(e.to);
    }
  }

  const hasCycle = topoOrder.length < nodeMap.size;
  const cycleNodes = [];
  if (hasCycle) {
    for (const [id, deg] of inDegree.entries()) {
      if (deg > 0) {
        cycleNodes.push(id);
        if (!layers.has(id)) layers.set(id, topoOrder.length ? Math.max(...layers.values()) + 1 : 0);
      }
    }
  }

  // Propagate steady-state items/min through topological order
  const enrichedMap = new Map();
  for (const node of nodeMap.values()) {
    enrichedMap.set(node.id, {
      ...node,
      inflow: 0,
      outflow: 0,
      offeredIn: 0,
      utilizationPct: 0,
      backedUp: false,
      starved: false,
      backpressureLoss: 0,
    });
  }

  for (const id of topoOrder) {
    const n = enrichedMap.get(id);
    const inEs = inEdgesMap.get(id);
    const outEs = outEdgesMap.get(id);

    if (n.type === 'source') {
      n.inflow = n.rate;
      n.offeredIn = n.rate;
      n.outflow = Math.min(n.rate, n.cap);
      n.backedUp = n.rate > n.cap + 1e-9;
      n.backpressureLoss = Math.max(0, n.rate - n.outflow);
    } else if (n.type === 'mixer') {
      const branchFlows = inEs.map((e) => e.flow);
      const totalIn = branchFlows.reduce((s, v) => s + v, 0);
      n.offeredIn = totalIn;
      if (branchFlows.length >= 2) {
        const minBranch = Math.min(...branchFlows);
        const maxBranch = Math.max(...branchFlows);
        n.inflow = minBranch * branchFlows.length;
        n.starved = maxBranch - minBranch > 1e-6;
        const potentialOut = minBranch * n.ratio;
        n.outflow = Math.min(n.cap, potentialOut);
        n.backedUp = potentialOut > n.cap + 1e-9;
        n.backpressureLoss = Math.max(0, potentialOut - n.outflow);
      } else {
        n.inflow = totalIn;
        const potentialOut = totalIn * n.ratio;
        n.outflow = Math.min(n.cap, potentialOut);
        n.backedUp = potentialOut > n.cap + 1e-9;
        n.backpressureLoss = Math.max(0, potentialOut - n.outflow);
      }
    } else if (n.type === 'smelter') {
      const totalIn = inEs.reduce((s, e) => s + e.flow, 0);
      n.offeredIn = totalIn;
      n.inflow = totalIn;
      const potentialOut = totalIn * n.ratio;
      n.outflow = Math.min(n.cap, potentialOut);
      n.backedUp = potentialOut > n.cap + 1e-9;
      n.backpressureLoss = Math.max(0, potentialOut - n.outflow);
    } else {
      // belt, splitter, merger, sink
      const totalIn = inEs.reduce((s, e) => s + e.flow, 0);
      n.offeredIn = totalIn;
      n.inflow = totalIn;
      n.outflow = Math.min(n.cap, totalIn);
      n.backedUp = totalIn > n.cap + 1e-9;
      n.backpressureLoss = Math.max(0, totalIn - n.outflow);
    }

    const effectiveDemand = n.type === 'smelter' ? n.offeredIn * n.ratio : n.type === 'mixer' && inEs.length >= 2 ? Math.min(...inEs.map((e) => e.flow)) * n.ratio : n.offeredIn;
    n.utilizationPct = n.cap > 0 ? mlCleanNum((effectiveDemand / n.cap) * 100, 1) : 0;

    // Distribute outflow across outgoing edges
    if (outEs.length > 0) {
      const totalW = outEs.reduce((s, e) => s + e.weight, 0);
      for (const e of outEs) {
        const share = outEs.length === 1 ? n.outflow : n.outflow * (e.weight / totalW);
        e.offered = mlCleanNum(share, 3);
        e.flow = mlCleanNum(Math.min(share, e.cap), 3);
        e.saturated = Number.isFinite(e.cap) && share > e.cap + 1e-9;
      }
    }
  }

  const enrichedNodes = [...enrichedMap.values()].map((n) => ({
    ...n,
    inflow: mlCleanNum(n.inflow, 2),
    outflow: mlCleanNum(n.outflow, 2),
    offeredIn: mlCleanNum(n.offeredIn, 2),
    backpressureLoss: mlCleanNum(n.backpressureLoss, 2),
  }));

  const sinks = enrichedNodes.filter((n) => n.type === 'sink' || outEdgesMap.get(n.id).length === 0);
  const totalSinkThroughput = mlCleanNum(sinks.reduce((s, n) => s + n.outflow, 0), 2);
  const sinksWithTargets = sinks.filter((s) => s.target !== null);
  const contractMet = !hasCycle && (sinksWithTargets.length ? sinksWithTargets.every((s) => s.outflow + 1e-6 >= s.target) : totalSinkThroughput > 0);

  // Rank bottlenecks: prioritize backed-up machines, then highest utilization non-source/non-sink nodes
  const candidates = enrichedNodes
    .filter((n) => n.type !== 'source' && n.type !== 'sink')
    .sort((a, b) => Number(b.backedUp) - Number(a.backedUp) || b.backpressureLoss - a.backpressureLoss || b.utilizationPct - a.utilizationPct);
  const bottleneck = candidates[0] || null;

  const svg = flRenderFactoryDagSvg(enrichedNodes, edges, layers, bottleneck?.id || '', hasCycle, cycleNodes);

  const markdownReport = [
    '### FactoryLoom Conveyor Belt & Throughput DAG Report',
    hasCycle
      ? `- **Cycle Warning**: **CYCLE DETECTED** involving \`${cycleNodes.join(', ')}\` — steady-state flow halted on cyclic subgraph.`
      : `- **DAG Status**: Acyclic (${topoOrder.length} nodes) · **Total Sink Throughput**: **${totalSinkThroughput} items/min** · **Contract Target**: ${sinksWithTargets.length ? (contractMet ? '**MET**' : '**SHORTFALL**') : 'N/A'}`,
    bottleneck
      ? `- **Primary Bottleneck**: **${bottleneck.id}** (${bottleneck.type}) — offered ${bottleneck.offeredIn}/m vs cap ${bottleneck.cap}/m (**${bottleneck.utilizationPct}%**${bottleneck.backedUp ? `, backed up −${bottleneck.backpressureLoss}/m` : ''})`
      : null,
    '',
    '#### Machine & Belt Steady-State Throughput',
    '| Node | Type | Offered In | Output (items/m) | Cap | Utilization | Status |',
    '| --- | :---: | ---: | ---: | ---: | ---: | :---: |',
    ...enrichedNodes.map(
      (n) =>
        `| **${escapeMdCell(n.id)}** | ${n.type} | ${n.offeredIn} | **${n.outflow}** | ${n.cap} | ${n.utilizationPct}% | ${cycleNodes.includes(n.id) ? 'CYCLE' : n.backedUp ? 'BOTTLENECK' : n.starved ? 'STARVED' : 'OK'} |`
    ),
  ]
    .filter((x) => x !== null)
    .join('\n');

  return {
    ok: true,
    error: '',
    hasCycle,
    cycleNodes,
    topoOrder,
    nodes: enrichedNodes,
    edges,
    totalSinkThroughput,
    sinks,
    bottleneck,
    contractMet,
    svg,
    markdownReport,
  };
}

// ============================================================================
// v3.9.0 Growth-Radar Micro-Tools (66-70): CSV Cleaner, OG Card Kit, Image Header
// Inspector + ZIP, Markdown -> DOCX (OOXML) and Base64 / Hex / Data URI + SHA-256.
// All engines are pure, deterministic, zero-eval and run in Node.js & browsers.
// ============================================================================

const V39_FIXED_ZIP_DATE = new Date(2026, 0, 1, 0, 0, 0);

function v39XmlEscape(value) {
  return String(value ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function v39AttrEscape(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function v39ToBytes(value) {
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  if (Array.isArray(value)) return Uint8Array.from(value);
  return UTF8_ENC.encode(String(value ?? ''));
}

function v39Pad2(n) {
  return String(n).padStart(2, '0');
}

function v39Crc32Hex(bytes) {
  return crc32Bytes(bytes).toString(16).padStart(8, '0');
}

// ============================================================================
// 66. CSV Cleaner & Deduplicator (RFC 4180 parser, key dedupe, dates, PII mask)
// ============================================================================

function v39CountOutsideQuotes(line, delimiter) {
  let inQuotes = false;
  let count = 0;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') inQuotes = !inQuotes;
    else if (ch === delimiter && !inQuotes) count += 1;
  }
  return count;
}

function v39DetectDelimiter(text) {
  const lines = text.split(/\r\n|\n|\r/).filter((l) => l.trim()).slice(0, 12);
  let best = ',';
  let bestScore = -1;
  for (const d of [',', '\t', ';', '|']) {
    if (!lines.length) break;
    const counts = lines.map((l) => v39CountOutsideQuotes(l, d));
    if (counts[0] === 0) continue;
    const consistent = counts.filter((c) => c === counts[0]).length;
    const score = consistent * 1000 + counts[0];
    if (score > bestScore) {
      bestScore = score;
      best = d;
    }
  }
  return best;
}

function v39ParseRfc4180(text, delimiter) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  let quotedCell = false;
  let i = 0;
  const n = text.length;
  while (i < n) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      cell += ch;
      i += 1;
      continue;
    }
    if (ch === '"' && !quotedCell && cell.trim() === '') {
      inQuotes = true;
      quotedCell = true;
      cell = '';
      i += 1;
      continue;
    }
    if (ch === delimiter) {
      row.push(cell);
      cell = '';
      quotedCell = false;
      i += 1;
      continue;
    }
    if (ch === '\r' || ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      quotedCell = false;
      i += ch === '\r' && text[i + 1] === '\n' ? 2 : 1;
      continue;
    }
    cell += ch;
    i += 1;
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return { rows, unterminatedQuote: inQuotes };
}

const V39_MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function v39MonthFromName(name) {
  const lower = String(name).toLowerCase().replace(/\.$/, '');
  if (lower.length < 3) return 0;
  const idx = V39_MONTHS.findIndex((m) => m.startsWith(lower) || (lower === 'sept' && m === 'september'));
  return idx >= 0 ? idx + 1 : 0;
}

function v39IsValidYmd(y, m, d) {
  if (!Number.isInteger(y) || y < 1000 || y > 9999 || m < 1 || m > 12 || d < 1) return false;
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const dim = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return d <= dim[m - 1];
}

/**
 * Normalizes a whole-cell date to ISO YYYY-MM-DD, or returns null when the cell is not a date.
 * @param {string} value
 * @param {'MDY'|'DMY'} order tie-breaker for ambiguous 01/02/2026 style dates
 */
export function normalizeCsvDateCell(value, order = 'MDY') {
  const v = String(value ?? '').trim();
  let y;
  let mo;
  let d;
  let m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(v);
  if (m) {
    y = Number(m[1]);
    mo = Number(m[2]);
    d = Number(m[3]);
  } else if ((m = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(v))) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    y = Number(m[3]);
    if (a > 12) {
      d = a;
      mo = b;
    } else if (b > 12) {
      mo = a;
      d = b;
    } else if (order === 'DMY') {
      d = a;
      mo = b;
    } else {
      mo = a;
      d = b;
    }
  } else if ((m = /^([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/.exec(v))) {
    mo = v39MonthFromName(m[1]);
    d = Number(m[2]);
    y = Number(m[3]);
  } else if ((m = /^(\d{1,2})(?:st|nd|rd|th)?[\s-]+([A-Za-z]{3,9})\.?,?[\s-]+(\d{4})$/.exec(v))) {
    d = Number(m[1]);
    mo = v39MonthFromName(m[2]);
    y = Number(m[3]);
  } else {
    return null;
  }
  if (!v39IsValidYmd(y, mo, d)) return null;
  return `${y}-${v39Pad2(mo)}-${v39Pad2(d)}`;
}

function v39LuhnValid(digits) {
  let sum = 0;
  let dbl = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = digits.charCodeAt(i) - 48;
    if (dbl) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    dbl = !dbl;
  }
  return digits.length >= 13 && sum % 10 === 0;
}

function v39MaskDigitsKeepLast(str, keep) {
  const total = (str.match(/\d/g) || []).length;
  let seen = 0;
  return str.replace(/\d/g, (dgt) => {
    seen += 1;
    return seen > total - keep ? dgt : '*';
  });
}

function v39MaskPiiInCell(value, counters) {
  let out = value;
  out = out.replace(/\b([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})\b/g, (_, first, domain) => {
    counters.emails += 1;
    return `${first}***@${domain}`;
  });
  out = out.replace(/\b\d(?:[ -]?\d){12,18}\b/g, (match) => {
    const digits = match.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19 || !v39LuhnValid(digits)) return match;
    counters.cards += 1;
    return v39MaskDigitsKeepLast(match, 4);
  });
  out = out.replace(/(?:\+\d{1,3}[\s.-]?)?(?:\(\d{1,4}\)[\s.-]?)?\d{2,4}(?:[\s.-]\d{2,4}){1,3}\b|\+\d{8,15}\b/g, (match) => {
    const digits = match.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) return match;
    if (!/^\+/.test(match) && !/[\s().-]/.test(match)) return match;
    if (/^\d{4}-\d{2}-\d{2}$/.test(match)) return match;
    counters.phones += 1;
    return v39MaskDigitsKeepLast(match, 4);
  });
  return out;
}

function v39EscapeCsvOut(value, formulaGuard) {
  let s = String(value ?? '');
  if (formulaGuard && (/^[=+@\t\r]/.test(s) || (/^-/.test(s) && !/^-\d+(?:\.\d+)?$/.test(s)))) {
    s = "'" + s;
  }
  if (/[",\r\n]/.test(s) || /^\s|\s$/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

/**
 * Cleans & deduplicates CSV/TSV text fully offline.
 * @param {string} input raw CSV / TSV / semicolon text (UTF-8 BOM tolerated)
 * @param {{ delimiter?: 'auto'|','|'\t'|';'|'|', hasHeader?: boolean, keyColumns?: Array<string|number>|string,
 *   caseInsensitive?: boolean, trim?: boolean, collapseWhitespace?: boolean, normalizeDates?: boolean,
 *   dateOrder?: 'MDY'|'DMY', maskPii?: boolean, removeEmptyRows?: boolean, formulaGuard?: boolean }} options
 */
export function cleanAndDeduplicateCsv(input, options = {}) {
  const opts = {
    delimiter: 'auto',
    hasHeader: true,
    keyColumns: [],
    caseInsensitive: false,
    trim: true,
    collapseWhitespace: true,
    normalizeDates: true,
    dateOrder: 'MDY',
    maskPii: false,
    removeEmptyRows: true,
    formulaGuard: true,
    ...options,
  };
  const raw = String(input ?? '').replace(/^\uFEFF/, '');
  const empty = {
    ok: false,
    error: '',
    delimiter: ',',
    headers: [],
    rows: [],
    csv: '',
    csvText: '',
    keyColumns: [],
    duplicates: [],
    warnings: [],
    stats: null,
    summary: '',
  };
  if (!raw.trim()) return { ...empty, error: 'Paste CSV or TSV data first.' };

  const delimiter = opts.delimiter && opts.delimiter !== 'auto' ? opts.delimiter : v39DetectDelimiter(raw);
  const parsed = v39ParseRfc4180(raw, delimiter);
  const warnings = [];
  if (parsed.unterminatedQuote) warnings.push('Unterminated quoted field detected; the remaining text was kept in the last cell.');

  const counters = { emails: 0, phones: 0, cards: 0 };
  let cellsTrimmed = 0;
  let datesNormalized = 0;
  const cleanCell = (cell, isHeader) => {
    let v = String(cell ?? '');
    const before = v;
    if (opts.trim) v = v.trim();
    if (opts.collapseWhitespace) v = v.replace(/[ \t\u00A0]+/g, ' ');
    if (v !== before) cellsTrimmed += 1;
    if (isHeader) return v;
    if (opts.normalizeDates) {
      const iso = normalizeCsvDateCell(v, opts.dateOrder);
      if (iso && iso !== v) {
        v = iso;
        datesNormalized += 1;
      }
    }
    return v;
  };

  let matrix = parsed.rows;
  let emptyRowsRemoved = 0;
  if (opts.removeEmptyRows) {
    const kept = matrix.filter((r) => r.some((c) => String(c).trim() !== ''));
    emptyRowsRemoved = matrix.length - kept.length;
    matrix = kept;
  }
  if (!matrix.length) return { ...empty, delimiter, error: 'No non-empty rows found.' };

  const width = matrix.reduce((w, r) => Math.max(w, r.length), 0);
  let headers;
  let body;
  if (opts.hasHeader) {
    headers = matrix[0].map((h) => cleanCell(h, true));
    body = matrix.slice(1);
  } else {
    headers = [];
    body = matrix;
  }
  for (let c = 0; c < width; c += 1) {
    if (!headers[c]) headers[c] = `column_${c + 1}`;
  }
  const inputRows = body.length;
  const cleanedRows = body.map((r) => {
    const out = [];
    for (let c = 0; c < width; c += 1) out.push(cleanCell(r[c] ?? '', false));
    return out;
  });

  let keySpec = opts.keyColumns;
  if (typeof keySpec === 'string') keySpec = keySpec.split(',').map((s) => s.trim()).filter(Boolean);
  if (!Array.isArray(keySpec)) keySpec = [];
  const keyIdx = [];
  for (const k of keySpec) {
    let idx = -1;
    if (typeof k === 'number' || /^\d+$/.test(String(k))) {
      idx = Number(k);
      if (idx >= width) idx = -1;
    } else {
      idx = headers.findIndex((h) => h.toLowerCase() === String(k).trim().toLowerCase());
    }
    if (idx < 0) warnings.push(`Unknown key column "${k}" ignored.`);
    else if (!keyIdx.includes(idx)) keyIdx.push(idx);
  }
  const effectiveKeys = keyIdx.length ? keyIdx : headers.map((_, i) => i);

  const seen = new Map();
  const rows = [];
  const duplicates = [];
  cleanedRows.forEach((r, i) => {
    let key = effectiveKeys.map((idx) => r[idx] ?? '').join('\u0001');
    if (opts.caseInsensitive) key = key.toLowerCase();
    const rowNumber = i + (opts.hasHeader ? 2 : 1);
    if (seen.has(key)) {
      const keyDisplay = key.split('\u0001').join(' | ');
      duplicates.push({ row: rowNumber, keptRow: seen.get(key), key: opts.maskPii ? v39MaskPiiInCell(keyDisplay, { emails: 0, phones: 0, cards: 0 }) : keyDisplay });
      return;
    }
    seen.set(key, rowNumber);
    // Dedupe on the unmasked cleaned values, then mask PII only in the kept output rows.
    rows.push(opts.maskPii ? r.map((c) => v39MaskPiiInCell(c, counters)) : r);
  });

  const lines = [headers, ...rows].map((r) => r.map((c) => v39EscapeCsvOut(c, opts.formulaGuard)).join(','));
  const csvText = lines.join('\r\n');
  const stats = {
    inputRows,
    outputRows: rows.length,
    columns: width,
    duplicatesRemoved: duplicates.length,
    emptyRowsRemoved,
    cellsTrimmed,
    datesNormalized,
    piiMasked: { ...counters, total: counters.emails + counters.phones + counters.cards },
  };
  const delimiterName = delimiter === '\t' ? 'TAB' : delimiter === ',' ? 'comma' : delimiter === ';' ? 'semicolon' : 'pipe';
  const summary = [
    `Delimiter: ${delimiterName}`,
    `Rows: ${inputRows} -> ${rows.length} (${duplicates.length} duplicates removed, ${emptyRowsRemoved} empty rows dropped)`,
    `Key columns: ${effectiveKeys.map((i) => headers[i]).join(', ')}${opts.caseInsensitive ? ' (case-insensitive)' : ''}`,
    `Cells trimmed: ${cellsTrimmed} | Dates normalized: ${datesNormalized}`,
    `PII masked: ${stats.piiMasked.total} (emails ${counters.emails}, phones ${counters.phones}, cards ${counters.cards})`,
  ].join('\n');
  return {
    ok: true,
    error: '',
    delimiter,
    headers,
    rows,
    csv: '\uFEFF' + csvText,
    csvText,
    keyColumns: effectiveKeys.map((i) => headers[i]),
    duplicates,
    warnings,
    stats,
    summary,
  };
}

// ============================================================================
// 67. OG Image & Social Card Kit (1200x630 SVG + og:* / twitter:* meta tags)
// ============================================================================

export const OG_CARD_THEMES = {
  midnight: { label: 'Midnight Indigo', bg1: '#0f172a', bg2: '#312e81', accent: '#818cf8', title: '#f8fafc', text: '#cbd5e1', chipBg: '#1e293b', chipText: '#e0e7ff', mono: false },
  aurora: { label: 'Aurora Gradient', bg1: '#064e3b', bg2: '#6d28d9', accent: '#34d399', title: '#ffffff', text: '#e2e8f0', chipBg: '#0f3d33', chipText: '#d1fae5', mono: false },
  terminal: { label: 'Terminal Green', bg1: '#030712', bg2: '#052e16', accent: '#22c55e', title: '#dcfce7', text: '#86efac', chipBg: '#0b1f12', chipText: '#bbf7d0', mono: true },
  paper: { label: 'Paper Light', bg1: '#ffffff', bg2: '#e0e7ff', accent: '#4f46e5', title: '#0f172a', text: '#334155', chipBg: '#eef2ff', chipText: '#3730a3', mono: false },
};

function v39WrapText(text, maxChars, maxLines) {
  const words = String(text ?? '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines = [];
  let current = '';
  let truncated = false;
  for (let w of words) {
    while (w.length > maxChars) {
      if (current) {
        lines.push(current);
        current = '';
      }
      lines.push(w.slice(0, maxChars));
      w = w.slice(maxChars);
    }
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) current = candidate;
    else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    truncated = true;
    lines.length = maxLines;
    let last = lines[maxLines - 1];
    if (last.length > maxChars - 3) last = last.slice(0, maxChars - 3).replace(/\s+\S*$/, '') || last.slice(0, maxChars - 3);
    lines[maxLines - 1] = `${last.trim()}...`;
  }
  return { lines, truncated };
}

function v39Truncate(text, max) {
  const s = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 3);
  return `${(cut.replace(/\s+\S*$/, '') || cut).trim()}...`;
}

/**
 * Builds a deterministic 1200x630 SVG social preview card plus complete og:* & twitter:* meta tags.
 * @param {{ title?: string, description?: string, siteName?: string, domain?: string, author?: string, badge?: string,
 *   theme?: 'midnight'|'aurora'|'terminal'|'paper', url?: string, imageUrl?: string, imageAlt?: string, twitterHandle?: string }} config
 */
export function generateOgSocialCardKit(config = {}) {
  const title = String(config.title ?? '').replace(/\s+/g, ' ').trim();
  const description = String(config.description ?? '').replace(/\s+/g, ' ').trim();
  if (!title) {
    return { ok: false, error: 'A title is required to build the social card.', svg: '', metaTags: '', checks: null };
  }
  const themeKey = Object.prototype.hasOwnProperty.call(OG_CARD_THEMES, config.theme) ? config.theme : 'midnight';
  const th = OG_CARD_THEMES[themeKey];
  const siteName = String(config.siteName ?? '').trim();
  const domain = String(config.domain ?? '').trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
  const author = String(config.author ?? '').trim();
  const badge = String(config.badge ?? '').trim();
  const url = String(config.url ?? '').trim();
  const imageUrl = String(config.imageUrl ?? '').trim();
  const imageAlt = String(config.imageAlt ?? '').trim() || title;
  const handle = String(config.twitterHandle ?? '').trim().replace(/^@?/, '@');

  const W = 1200;
  const H = 630;
  const font = th.mono ? 'JetBrains Mono, Consolas, Menlo, monospace' : 'Inter, Segoe UI, Helvetica, Arial, sans-serif';
  const titleSize = title.length <= 42 ? 68 : 56;
  const titleMaxChars = titleSize === 68 ? (th.mono ? 24 : 28) : th.mono ? 29 : 34;
  const titleWrap = v39WrapText(title, titleMaxChars, 3);
  const descWrap = v39WrapText(description, th.mono ? 52 : 62, 2);

  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${v39XmlEscape(title)}">`);
  parts.push(`<defs><linearGradient id="ogbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${th.bg1}"/><stop offset="1" stop-color="${th.bg2}"/></linearGradient></defs>`);
  parts.push(`<rect width="${W}" height="${H}" fill="url(#ogbg)"/>`);
  parts.push(`<circle cx="1060" cy="110" r="220" fill="${th.accent}" fill-opacity="0.12"/>`);
  parts.push(`<circle cx="1150" cy="560" r="140" fill="${th.accent}" fill-opacity="0.08"/>`);
  parts.push(`<rect x="0" y="0" width="${W}" height="12" fill="${th.accent}"/>`);

  let y = 96;
  if (badge) {
    const label = v39Truncate(badge, 40);
    const chipW = Math.round(40 + label.length * 12.2);
    parts.push(`<rect x="80" y="${y - 30}" width="${chipW}" height="44" rx="22" fill="${th.chipBg}" stroke="${th.accent}" stroke-opacity="0.55"/>`);
    parts.push(`<text x="100" y="${y}" font-family="${font}" font-size="21" font-weight="700" fill="${th.chipText}">${v39XmlEscape(label)}</text>`);
    y += 40;
  }
  y += titleSize + 20;
  for (const line of titleWrap.lines) {
    parts.push(`<text x="80" y="${y}" font-family="${font}" font-size="${titleSize}" font-weight="800" fill="${th.title}">${v39XmlEscape(line)}</text>`);
    y += Math.round(titleSize * 1.18);
  }
  y += 12;
  for (const line of descWrap.lines) {
    parts.push(`<text x="80" y="${y}" font-family="${font}" font-size="30" font-weight="400" fill="${th.text}">${v39XmlEscape(line)}</text>`);
    y += 42;
  }

  const footerY = 560;
  let chipX = 80;
  for (const chip of [domain, author ? `by ${author}` : '']) {
    if (!chip) continue;
    const label = v39Truncate(chip, 36);
    const chipW = Math.round(40 + label.length * 12.6);
    parts.push(`<rect x="${chipX}" y="${footerY - 32}" width="${chipW}" height="48" rx="24" fill="${th.chipBg}"/>`);
    parts.push(`<text x="${chipX + 20}" y="${footerY}" font-family="${font}" font-size="22" font-weight="600" fill="${th.chipText}">${v39XmlEscape(label)}</text>`);
    chipX += chipW + 16;
  }
  if (siteName) {
    parts.push(`<text x="1120" y="${footerY}" text-anchor="end" font-family="${font}" font-size="24" font-weight="800" fill="${th.accent}">${v39XmlEscape(v39Truncate(siteName, 30))}</text>`);
  }
  parts.push('</svg>');
  const svg = parts.join('\n');

  const metaTitle = v39Truncate(title, 70);
  const metaDesc = v39Truncate(description, 200);
  const warnings = [];
  if (title.length < 15) warnings.push(`Title is short (${title.length} chars); aim for 30-60 characters.`);
  if (title.length > 60) warnings.push(`Title is ${title.length} chars; most platforms truncate og:title after ~60 characters.`);
  if (!description) warnings.push('Description is empty; add 110-160 characters for rich previews.');
  else if (description.length > 160) warnings.push(`Description is ${description.length} chars; Facebook/LinkedIn truncate after ~160 characters.`);
  else if (description.length < 55) warnings.push(`Description is short (${description.length} chars); aim for 110-160 characters.`);
  if (url && !/^https:\/\//i.test(url)) warnings.push('og:url should be an absolute https:// URL.');
  if (imageUrl && !/^https:\/\//i.test(imageUrl)) warnings.push('og:image should be an absolute https:// URL so crawlers can fetch it.');
  if (!imageUrl) warnings.push('Set the public https:// URL where you will host the exported 1200x630 PNG.');
  if (titleWrap.truncated) warnings.push('Title was shortened with an ellipsis to fit 3 lines on the card.');
  if (descWrap.truncated) warnings.push('Description was shortened with an ellipsis to fit 2 lines on the card.');

  const meta = [];
  const push = (attr, key, value) => {
    if (value) meta.push(`<meta ${attr}="${key}" content="${v39AttrEscape(value)}" />`);
  };
  push('property', 'og:type', 'website');
  push('property', 'og:title', metaTitle);
  push('property', 'og:description', metaDesc);
  push('property', 'og:url', url);
  push('property', 'og:site_name', siteName);
  push('property', 'og:image', imageUrl);
  if (imageUrl) {
    push('property', 'og:image:width', '1200');
    push('property', 'og:image:height', '630');
    push('property', 'og:image:alt', imageAlt);
  }
  push('name', 'twitter:card', 'summary_large_image');
  push('name', 'twitter:title', metaTitle);
  push('name', 'twitter:description', metaDesc);
  push('name', 'twitter:image', imageUrl);
  if (imageUrl) push('name', 'twitter:image:alt', imageAlt);
  if (handle.length > 1) push('name', 'twitter:site', handle);

  return {
    ok: true,
    error: '',
    width: W,
    height: H,
    theme: themeKey,
    themes: Object.keys(OG_CARD_THEMES),
    svg,
    titleLines: titleWrap.lines,
    descriptionLines: descWrap.lines,
    metaTags: meta.join('\n'),
    checks: {
      titleLength: title.length,
      descriptionLength: description.length,
      titleTruncated: titleWrap.truncated || metaTitle !== title,
      descriptionTruncated: descWrap.truncated || metaDesc !== description,
      warnings,
    },
  };
}

// ============================================================================
// 68. AVIF / WebP / PNG / JPEG / GIF magic-byte inspector + PKZIP STORE packer
// ============================================================================

function v39Ascii(bytes, start, len) {
  let s = '';
  for (let i = start; i < start + len && i < bytes.length; i += 1) s += String.fromCharCode(bytes[i]);
  return s;
}

function v39U32be(b, o) {
  return ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3];
}

function v39U16be(b, o) {
  return (b[o] << 8) | b[o + 1];
}

function v39U16le(b, o) {
  return b[o] | (b[o + 1] << 8);
}

function v39U24le(b, o) {
  return b[o] | (b[o + 1] << 8) | (b[o + 2] << 16);
}

/**
 * Inspects image magic bytes and intrinsic dimensions without decoding pixels.
 * @param {Uint8Array} bytes
 */
export function inspectImageHeaderBytes(bytes) {
  const b = v39ToBytes(bytes);
  const res = { format: 'unknown', mime: 'application/octet-stream', width: 0, height: 0, valid: false, details: '' };
  if (b.length >= 24 && b[0] === 0x89 && v39Ascii(b, 1, 3) === 'PNG' && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) {
    res.format = 'png';
    res.mime = 'image/png';
    if (v39Ascii(b, 12, 4) === 'IHDR') {
      res.width = v39U32be(b, 16);
      res.height = v39U32be(b, 20);
      res.valid = res.width > 0 && res.height > 0;
      res.details = `IHDR bitDepth=${b[24] ?? '?'} colorType=${b[25] ?? '?'}`;
    } else res.details = 'PNG signature without IHDR chunk';
    return res;
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    res.format = 'jpeg';
    res.mime = 'image/jpeg';
    let o = 2;
    while (o + 4 <= b.length) {
      if (b[o] !== 0xff) {
        o += 1;
        continue;
      }
      const marker = b[o + 1];
      if (marker === 0xff) {
        o += 1;
        continue;
      }
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        o += 2;
        continue;
      }
      if (marker === 0xd9 || marker === 0xda) break;
      const len = v39U16be(b, o + 2);
      if (len < 2) break;
      const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSof && o + 9 <= b.length) {
        res.height = v39U16be(b, o + 5);
        res.width = v39U16be(b, o + 7);
        res.valid = res.width > 0 && res.height > 0;
        const kind = marker === 0xc0 ? 'SOF0 baseline' : marker === 0xc2 ? 'SOF2 progressive' : `SOF${marker - 0xc0}`;
        res.details = `${kind} components=${b[o + 9] ?? '?'}`;
        return res;
      }
      o += 2 + len;
    }
    res.details = 'JPEG SOI found but no SOF frame header';
    return res;
  }
  if (b.length >= 16 && v39Ascii(b, 0, 4) === 'RIFF' && v39Ascii(b, 8, 4) === 'WEBP') {
    res.format = 'webp';
    res.mime = 'image/webp';
    const chunk = v39Ascii(b, 12, 4);
    if (chunk === 'VP8 ' && b.length >= 30) {
      if (b[23] === 0x9d && b[24] === 0x01 && b[25] === 0x2a) {
        res.width = v39U16le(b, 26) & 0x3fff;
        res.height = v39U16le(b, 28) & 0x3fff;
        res.valid = res.width > 0 && res.height > 0;
        res.details = 'VP8 lossy';
      } else res.details = 'VP8 chunk with invalid start code';
    } else if (chunk === 'VP8L' && b.length >= 25) {
      if (b[20] === 0x2f) {
        const bits = (b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24)) >>> 0;
        res.width = (bits & 0x3fff) + 1;
        res.height = ((bits >>> 14) & 0x3fff) + 1;
        res.valid = true;
        res.details = `VP8L lossless alpha=${(bits >>> 28) & 1}`;
      } else res.details = 'VP8L chunk with invalid signature';
    } else if (chunk === 'VP8X' && b.length >= 30) {
      const flags = b[20];
      res.width = v39U24le(b, 24) + 1;
      res.height = v39U24le(b, 27) + 1;
      res.valid = true;
      res.details = `VP8X extended alpha=${(flags >> 4) & 1} animation=${(flags >> 1) & 1}`;
    } else res.details = `Unknown WebP chunk "${chunk}"`;
    return res;
  }
  if (b.length >= 12 && v39Ascii(b, 4, 4) === 'ftyp') {
    const boxSize = v39U32be(b, 0);
    const brands = [];
    for (let o = 8; o + 4 <= Math.min(b.length, boxSize || 32); o += 4) {
      if (o === 12) continue;
      brands.push(v39Ascii(b, o, 4));
    }
    const isAvif = brands.some((br) => br === 'avif' || br === 'avis');
    const isHeic = brands.some((br) => /^(heic|heix|hevc|heim|heis|mif1)$/.test(br));
    if (isAvif || isHeic) {
      res.format = isAvif ? 'avif' : 'heic';
      res.mime = isAvif ? 'image/avif' : 'image/heic';
      const limit = Math.min(b.length - 16, 1 << 20);
      for (let o = 4; o <= limit; o += 1) {
        if (b[o] === 0x69 && b[o + 1] === 0x73 && b[o + 2] === 0x70 && b[o + 3] === 0x65) {
          res.width = v39U32be(b, o + 8);
          res.height = v39U32be(b, o + 12);
          res.valid = res.width > 0 && res.height > 0;
          break;
        }
      }
      res.details = `ftyp brands=${brands.join(',')}${res.valid ? ' ispe found' : ' (no ispe property)'}`;
      return res;
    }
  }
  if (b.length >= 10 && (v39Ascii(b, 0, 6) === 'GIF87a' || v39Ascii(b, 0, 6) === 'GIF89a')) {
    res.format = 'gif';
    res.mime = 'image/gif';
    res.width = v39U16le(b, 6);
    res.height = v39U16le(b, 8);
    res.valid = res.width > 0 && res.height > 0;
    res.details = v39Ascii(b, 0, 6);
    return res;
  }
  res.details = 'Unrecognized magic bytes';
  return res;
}

/**
 * Inspects every entry's image header and optionally packs all entries into a PKZIP STORE archive.
 * @param {Array<{ name: string, bytes?: Uint8Array|ArrayBuffer, data?: Uint8Array|ArrayBuffer }>} entries
 * @param {{ zip?: boolean, manifest?: boolean, zipDate?: Date }} options
 */
export function inspectImageHeaderAndPackZip(entries, options = {}) {
  const opts = { zip: true, manifest: false, zipDate: V39_FIXED_ZIP_DATE, ...options };
  const list = Array.isArray(entries) ? entries : [];
  if (!list.length) return { ok: false, error: 'Add at least one image file.', images: [], zip: null, totalBytes: 0 };
  const usedNames = new Set();
  const images = [];
  const zipEntries = [];
  let totalBytes = 0;
  for (const entry of list) {
    const bytes = v39ToBytes(entry.bytes ?? entry.data ?? new Uint8Array(0));
    let name = String(entry.name || 'image.bin').replace(/\\/g, '/').split('/').pop() || 'image.bin';
    if (usedNames.has(name.toLowerCase())) {
      const dot = name.lastIndexOf('.');
      const base = dot > 0 ? name.slice(0, dot) : name;
      const ext = dot > 0 ? name.slice(dot) : '';
      let k = 2;
      while (usedNames.has(`${base}-${k}${ext}`.toLowerCase())) k += 1;
      name = `${base}-${k}${ext}`;
    }
    usedNames.add(name.toLowerCase());
    const info = inspectImageHeaderBytes(bytes);
    totalBytes += bytes.length;
    images.push({ name, bytes: bytes.length, crc32: v39Crc32Hex(bytes), ...info });
    zipEntries.push({ name, data: bytes });
  }
  let zip = null;
  if (opts.zip) {
    if (opts.manifest) {
      const manifest = images.map(({ name, format, mime, width, height, bytes, crc32 }) => ({ name, format, mime, width, height, bytes, crc32 }));
      zipEntries.push({ name: 'manifest.json', data: JSON.stringify({ generator: 'Nana Studio offline image converter', files: manifest }, null, 2) });
    }
    zip = buildStoredZipBytes(zipEntries, { date: opts.zipDate });
  }
  return {
    ok: true,
    error: '',
    count: images.length,
    images,
    totalBytes,
    validCount: images.filter((im) => im.valid).length,
    zip,
    zipEntries: zipEntries.map((e) => e.name),
  };
}

// ============================================================================
// 69. Markdown -> Word .docx (pure-JS OOXML WordprocessingML + PKZIP STORE)
// ============================================================================

const V39_W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const V39_R_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const V39_XML_HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';

function v39IsWordChar(ch) {
  return !!ch && /[A-Za-z0-9]/.test(ch);
}

function v39ParseMdInline(text) {
  const runs = [];
  let bold = false;
  let italic = false;
  let buf = '';
  const flush = () => {
    if (buf) {
      runs.push({ text: buf, bold, italic, code: false, link: '' });
      buf = '';
    }
  };
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '\\' && i + 1 < text.length && /[\\`*_[\]()#+\-.!|~>]/.test(text[i + 1])) {
      buf += text[i + 1];
      i += 2;
      continue;
    }
    if (ch === '`') {
      const end = text.indexOf('`', i + 1);
      if (end > i) {
        flush();
        runs.push({ text: text.slice(i + 1, end), bold, italic, code: true, link: '' });
        i = end + 1;
        continue;
      }
    }
    if (ch === '[') {
      const m = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/.exec(text.slice(i));
      if (m) {
        flush();
        const href = /^(https?:|mailto:)/i.test(m[2]) ? m[2] : '';
        for (const inner of v39ParseMdInline(m[1])) {
          runs.push({ ...inner, bold: bold || inner.bold, italic: italic || inner.italic, link: href });
        }
        i += m[0].length;
        continue;
      }
    }
    if (ch === '*' || ch === '_') {
      let count = 1;
      while (text[i + count] === ch && count < 3) count += 1;
      const prev = text[i - 1];
      const next = text[i + count];
      if (ch === '_' && v39IsWordChar(prev) && v39IsWordChar(next)) {
        buf += ch.repeat(count);
        i += count;
        continue;
      }
      const marker = ch.repeat(count);
      const closing = text.indexOf(marker, i + count);
      const closingState = (count === 1 && italic) || (count === 2 && bold) || (count === 3 && bold && italic);
      if (closingState || (closing > i + count && next !== ' ')) {
        flush();
        if (count === 1 || count === 3) italic = !italic;
        if (count === 2 || count === 3) bold = !bold;
        i += count;
        continue;
      }
    }
    buf += ch;
    i += 1;
  }
  flush();
  return runs;
}

function v39RunXml(run) {
  const props = [];
  if (run.code) props.push('<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/>');
  if (run.bold) props.push('<w:b/>');
  if (run.italic) props.push('<w:i/>');
  if (run.link) props.push('<w:color w:val="1D4ED8"/>');
  if (run.code) props.push('<w:sz w:val="20"/>');
  if (run.link) props.push('<w:u w:val="single"/>');
  if (run.code) props.push('<w:shd w:val="clear" w:color="auto" w:fill="EEF2F7"/>');
  const rPr = props.length ? `<w:rPr>${props.join('')}</w:rPr>` : '';
  return `<w:r>${rPr}<w:t xml:space="preserve">${v39XmlEscape(run.text)}</w:t></w:r>`;
}

function v39SplitTableRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  for (let i = 0; i < s.length; i += 1) {
    if (s[i] === '\\' && s[i + 1] === '|') {
      cur += '|';
      i += 1;
    } else if (s[i] === '|') {
      cells.push(cur.trim());
      cur = '';
    } else cur += s[i];
  }
  cells.push(cur.trim());
  return cells;
}

function v39IsTableSeparator(line) {
  return /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(line || '') && /\|/.test(line || '');
}

const V39_LIST_RE = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const V39_FENCE_RE = /^\s*(```+|~~~+)\s*([\w+#.-]*)\s*$/;
const V39_HEADING_RE = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
const V39_HR_RE = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;

function v39ParseMarkdownBlocks(markdown) {
  const lines = String(markdown ?? '').replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  const isBlockStart = (ln, next) =>
    V39_FENCE_RE.test(ln) || V39_HEADING_RE.test(ln) || V39_HR_RE.test(ln) || V39_LIST_RE.test(ln) || /^\s*>/.test(ln) || (ln.includes('|') && v39IsTableSeparator(next));
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const fence = V39_FENCE_RE.exec(line);
    if (fence) {
      const marker = fence[1];
      const code = [];
      i += 1;
      while (i < lines.length && !(lines[i].trim().startsWith(marker[0].repeat(3)) && lines[i].trim().replace(/[`~]/g, '') === '')) {
        code.push(lines[i].replace(/\t/g, '    '));
        i += 1;
      }
      i += 1;
      blocks.push({ type: 'code', lang: fence[2] || '', lines: code });
      continue;
    }
    const heading = V39_HEADING_RE.exec(line);
    if (heading) {
      blocks.push({ type: 'heading', level: Math.min(4, heading[1].length), text: heading[2] });
      i += 1;
      continue;
    }
    if (V39_HR_RE.test(line)) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }
    if (line.includes('|') && v39IsTableSeparator(lines[i + 1])) {
      const header = v39SplitTableRow(line);
      const aligns = v39SplitTableRow(lines[i + 1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-:$/.test(c) ? 'right' : 'left'));
      const rows = [];
      i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(v39SplitTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', header, aligns, rows });
      continue;
    }
    if (V39_LIST_RE.test(line)) {
      const items = [];
      while (i < lines.length) {
        const m = V39_LIST_RE.exec(lines[i]);
        if (m) {
          const indent = m[1].replace(/\t/g, '    ').length;
          const ordered = /\d/.test(m[2]);
          let text = m[3];
          const task = /^\[([ xX])\]\s+(.*)$/.exec(text);
          if (task) text = `${task[1] === ' ' ? '\u2610' : '\u2611'} ${task[2]}`;
          items.push({ level: Math.min(2, Math.floor(indent / 2)), ordered, start: ordered ? parseInt(m[2], 10) : 1, text });
          i += 1;
        } else if (lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length) {
          items[items.length - 1].text += ` ${lines[i].trim()}`;
          i += 1;
        } else break;
      }
      blocks.push({ type: 'list', items });
      continue;
    }
    if (/^\s*>/.test(line)) {
      const quote = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ''));
        i += 1;
      }
      blocks.push({ type: 'quote', text: quote.join(' ').trim() });
      continue;
    }
    const para = [line.trim()];
    i += 1;
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1])) {
      para.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: para.join(' ') });
  }
  return blocks;
}

function v39NumberingXml(orderedNumIds) {
  const bulletChars = ['\u2022', '\u25E6', '\u25AA'];
  const orderedFmts = [
    ['decimal', '%1.'],
    ['lowerLetter', '%2.'],
    ['lowerRoman', '%3.'],
  ];
  const lvl = (ilvl, fmt, text) =>
    `<w:lvl w:ilvl="${ilvl}"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${720 * (ilvl + 1)}" w:hanging="360"/></w:pPr></w:lvl>`;
  const bullets = bulletChars.map((c, k) => lvl(k, 'bullet', c)).join('');
  const ordered = orderedFmts.map(([fmt, text], k) => lvl(k, fmt, text)).join('');
  const nums = [`<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>`];
  for (const { numId, start, ilvl } of orderedNumIds) {
    nums.push(`<w:num w:numId="${numId}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="${ilvl}"><w:startOverride w:val="${start}"/></w:lvlOverride></w:num>`);
  }
  return `${V39_XML_HEAD}<w:numbering xmlns:w="${V39_W_NS}"><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/>${bullets}</w:abstractNum><w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="hybridMultilevel"/>${ordered}</w:abstractNum>${nums.join('')}</w:numbering>`;
}

function v39StylesXml() {
  const heading = (n, size, color) =>
    `<w:style w:type="paragraph" w:styleId="Heading${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="9"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="${n === 1 ? 360 : 240}" w:after="120"/><w:outlineLvl w:val="${n - 1}"/></w:pPr><w:rPr><w:b/><w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr></w:style>`;
  const border = '<w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>';
  return [
    V39_XML_HEAD,
    `<w:styles xmlns:w="${V39_W_NS}">`,
    '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:eastAsia="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>',
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>',
    heading(1, 36, '1E3A8A'),
    heading(2, 30, '1E40AF'),
    heading(3, 26, '1D4ED8'),
    heading(4, 24, '334155'),
    '<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:uiPriority w:val="34"/><w:qFormat/><w:pPr><w:spacing w:after="60"/><w:ind w:left="720"/><w:contextualSpacing/></w:pPr></w:style>',
    '<w:style w:type="paragraph" w:styleId="CodeBlock"><w:name w:val="Code Block"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/><w:spacing w:after="0" w:line="240" w:lineRule="auto"/><w:ind w:left="284" w:right="284"/></w:pPr><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/><w:sz w:val="19"/><w:szCs w:val="19"/></w:rPr></w:style>',
    '<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="29"/><w:qFormat/><w:pPr><w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="94A3B8"/></w:pBdr><w:ind w:left="567"/></w:pPr><w:rPr><w:i/><w:color w:val="475569"/></w:rPr></w:style>',
    `<w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/><w:basedOn w:val="TableNormal"/><w:uiPriority w:val="59"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:tblPr><w:tblBorders>${border}</w:tblBorders></w:tblPr></w:style>`,
    '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>',
    '</w:styles>',
  ].join('');
}

/**
 * Converts Markdown into a valid Word .docx (OOXML) package entirely offline.
 * @param {string} markdown
 * @param {{ pageSize?: 'A4'|'Letter', fileName?: string, zipDate?: Date }} options
 * @returns {{ ok: boolean, error: string, bytes: Uint8Array|null, fileName: string, documentXml: string, parts: string[], stats: object|null }}
 */
export function convertMarkdownToDocxBytes(markdown, options = {}) {
  const opts = { pageSize: 'A4', fileName: 'document.docx', zipDate: V39_FIXED_ZIP_DATE, ...options };
  const src = String(markdown ?? '');
  if (!src.trim()) return { ok: false, error: 'Paste Markdown first.', bytes: null, fileName: opts.fileName, documentXml: '', parts: [], stats: null };
  const blocks = v39ParseMarkdownBlocks(src);
  const stats = { headings: 0, paragraphs: 0, listItems: 0, tables: 0, codeBlocks: 0, quotes: 0, links: 0, words: 0 };
  const links = [];
  const linkIds = new Map();
  const orderedNumIds = [];
  let nextNumId = 2;
  const body = [];

  const runsXml = (text) =>
    v39ParseMdInline(text)
      .map((run) => {
        stats.words += run.text.split(/\s+/).filter(Boolean).length;
        if (!run.link) return v39RunXml(run);
        stats.links += 1;
        if (!linkIds.has(run.link)) {
          const id = `rId${3 + links.length}`;
          linkIds.set(run.link, id);
          links.push({ id, target: run.link });
        }
        return `<w:hyperlink r:id="${linkIds.get(run.link)}" w:history="1">${v39RunXml(run)}</w:hyperlink>`;
      })
      .join('');
  const para = (pPr, inner) => `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ''}${inner}</w:p>`;

  for (const block of blocks) {
    if (block.type === 'heading') {
      stats.headings += 1;
      body.push(para(`<w:pStyle w:val="Heading${block.level}"/>`, runsXml(block.text)));
    } else if (block.type === 'paragraph') {
      stats.paragraphs += 1;
      body.push(para('', runsXml(block.text)));
    } else if (block.type === 'quote') {
      stats.quotes += 1;
      body.push(para('<w:pStyle w:val="Quote"/>', runsXml(block.text)));
    } else if (block.type === 'hr') {
      body.push(para('<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="CBD5E1"/></w:pBdr>', ''));
    } else if (block.type === 'code') {
      stats.codeBlocks += 1;
      const codeLines = block.lines.length ? block.lines : [''];
      codeLines.forEach((ln, idx) => {
        const spacing = idx === codeLines.length - 1 ? '<w:spacing w:after="160"/>' : '';
        const inner = ln ? `<w:r><w:t xml:space="preserve">${v39XmlEscape(ln)}</w:t></w:r>` : '';
        body.push(para(`<w:pStyle w:val="CodeBlock"/>${spacing}`, inner));
      });
    } else if (block.type === 'list') {
      const activeOrdered = [0, 0, 0];
      let prevLevel = -1;
      for (const item of block.items) {
        stats.listItems += 1;
        if (item.level < prevLevel) for (let l = item.level + 1; l < 3; l += 1) activeOrdered[l] = 0;
        let numId = 1;
        if (item.ordered) {
          if (!activeOrdered[item.level]) {
            activeOrdered[item.level] = nextNumId;
            orderedNumIds.push({ numId: nextNumId, start: item.start, ilvl: item.level });
            nextNumId += 1;
          }
          numId = activeOrdered[item.level];
        } else activeOrdered[item.level] = 0;
        prevLevel = item.level;
        body.push(para(`<w:pStyle w:val="ListParagraph"/><w:numPr><w:ilvl w:val="${item.level}"/><w:numId w:val="${numId}"/></w:numPr>`, runsXml(item.text)));
      }
    } else if (block.type === 'table') {
      stats.tables += 1;
      const cols = Math.max(block.header.length, ...block.rows.map((r) => r.length));
      const totalTwips = opts.pageSize === 'Letter' ? 9360 : 9026;
      const colW = Math.floor(totalTwips / cols);
      const cell = (text, align, isHeader) => {
        const jc = align && align !== 'left' ? `<w:jc w:val="${align}"/>` : '';
        const shd = isHeader ? '<w:shd w:val="clear" w:color="auto" w:fill="E2E8F0"/>' : '';
        const inner = isHeader ? runsXml(`**${String(text).replace(/\*\*/g, '')}**`) : runsXml(text);
        return `<w:tc><w:tcPr><w:tcW w:w="${colW}" w:type="dxa"/>${shd}</w:tcPr>${para(`<w:spacing w:after="0"/>${jc}`, inner)}</w:tc>`;
      };
      const row = (cells, isHeader) => {
        const out = [];
        for (let c = 0; c < cols; c += 1) out.push(cell(cells[c] ?? '', block.aligns[c], isHeader));
        return `<w:tr>${isHeader ? '<w:trPr><w:tblHeader/></w:trPr>' : ''}${out.join('')}</w:tr>`;
      };
      const grid = Array.from({ length: cols }, () => `<w:gridCol w:w="${colW}"/>`).join('');
      body.push(
        `<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="5000" w:type="pct"/><w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${row(block.header, true)}${block.rows.map((r) => row(r, false)).join('')}</w:tbl>`
      );
      body.push(para('', ''));
    }
  }
  if (!body.length) body.push(para('', ''));
  const pg = opts.pageSize === 'Letter' ? '<w:pgSz w:w="12240" w:h="15840"/>' : '<w:pgSz w:w="11906" w:h="16838"/>';
  const documentXml = `${V39_XML_HEAD}<w:document xmlns:w="${V39_W_NS}" xmlns:r="${V39_R_NS}"><w:body>${body.join('')}<w:sectPr>${pg}<w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;

  const contentTypes = `${V39_XML_HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>`;
  const rootRels = `${V39_XML_HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;
  const docRels = `${V39_XML_HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>${links
    .map((l) => `<Relationship Id="${l.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${v39XmlEscape(l.target)}" TargetMode="External"/>`)
    .join('')}</Relationships>`;

  const files = [
    { name: '[Content_Types].xml', data: contentTypes },
    { name: '_rels/.rels', data: rootRels },
    { name: 'word/_rels/document.xml.rels', data: docRels },
    { name: 'word/document.xml', data: documentXml },
    { name: 'word/styles.xml', data: v39StylesXml() },
    { name: 'word/numbering.xml', data: v39NumberingXml(orderedNumIds) },
  ];
  const bytes = buildStoredZipBytes(files, { date: opts.zipDate });
  const fileName = /\.docx$/i.test(opts.fileName) ? opts.fileName : `${opts.fileName}.docx`;
  return { ok: true, error: '', bytes, fileName, documentXml, parts: files.map((f) => f.name), stats: { ...stats, blocks: blocks.length, bytes: bytes.length } };
}

// ============================================================================
// 70. Base64 / Base64URL / Hex / Data URI converter + MIME sniffer + SHA-256
// ============================================================================

const V39_B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const V39_B64_LOOKUP = (() => {
  const t = new Int16Array(128).fill(-1);
  for (let i = 0; i < V39_B64.length; i += 1) t[V39_B64.charCodeAt(i)] = i;
  return t;
})();

export function bytesToBase64Rfc4648(bytes, urlSafe = false) {
  const b = v39ToBytes(bytes);
  let out = '';
  let i = 0;
  for (; i + 2 < b.length; i += 3) {
    const n = (b[i] << 16) | (b[i + 1] << 8) | b[i + 2];
    out += V39_B64[(n >> 18) & 63] + V39_B64[(n >> 12) & 63] + V39_B64[(n >> 6) & 63] + V39_B64[n & 63];
  }
  const rem = b.length - i;
  if (rem === 1) {
    const n = b[i] << 16;
    out += `${V39_B64[(n >> 18) & 63]}${V39_B64[(n >> 12) & 63]}==`;
  } else if (rem === 2) {
    const n = (b[i] << 16) | (b[i + 1] << 8);
    out += `${V39_B64[(n >> 18) & 63]}${V39_B64[(n >> 12) & 63]}${V39_B64[(n >> 6) & 63]}=`;
  }
  if (urlSafe) return out.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return out;
}

export function base64Rfc4648ToBytes(input) {
  let s = String(input ?? '').replace(/\s+/g, '');
  if (/[-_]/.test(s) && !/[+/]/.test(s)) s = s.replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) throw new Error('Invalid Base64: only A-Z, a-z, 0-9, +, / (or -, _) and trailing = padding are allowed.');
  const unpadded = s.replace(/=+$/, '');
  if (unpadded.length % 4 === 1) throw new Error('Invalid Base64 length: a single trailing character cannot encode a byte.');
  if (s.includes('=') && s.length % 4 !== 0) throw new Error('Invalid Base64 padding: padded input length must be a multiple of 4.');
  const outLen = Math.floor((unpadded.length * 3) / 4);
  const out = new Uint8Array(outLen);
  let buffer = 0;
  let bits = 0;
  let o = 0;
  for (let i = 0; i < unpadded.length; i += 1) {
    buffer = (buffer << 6) | V39_B64_LOOKUP[unpadded.charCodeAt(i)];
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o] = (buffer >> bits) & 0xff;
      o += 1;
    }
  }
  return out;
}

function v39HexToBytes(input) {
  const s = String(input ?? '')
    .replace(/0x/gi, '')
    .replace(/[\s:,;-]+/g, '');
  if (!/^[0-9a-fA-F]*$/.test(s)) throw new Error('Invalid hex: only 0-9 and a-f are allowed (spaces, colons and 0x prefixes are ignored).');
  if (s.length % 2 !== 0) throw new Error('Invalid hex: odd number of hex digits.');
  const out = new Uint8Array(s.length / 2);
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(s.substr(i * 2, 2), 16);
  return out;
}

function v39BytesToHex(bytes, sep = '') {
  const parts = [];
  for (let i = 0; i < bytes.length; i += 1) parts.push(bytes[i].toString(16).padStart(2, '0'));
  return parts.join(sep);
}

function v39PercentDecodeToBytes(payload) {
  const out = [];
  for (let i = 0; i < payload.length; i += 1) {
    const ch = payload[i];
    if (ch === '%' && /^[0-9a-fA-F]{2}$/.test(payload.substr(i + 1, 2))) {
      out.push(parseInt(payload.substr(i + 1, 2), 16));
      i += 2;
    } else {
      for (const byte of UTF8_ENC.encode(ch)) out.push(byte);
    }
  }
  return Uint8Array.from(out);
}

function v39DecodeUtf8Strict(bytes) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

const V39_SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

/**
 * FIPS 180-4 SHA-256 over a Uint8Array (pure JS, synchronous).
 * @param {Uint8Array|string} input
 * @returns {string} 64-char lowercase hex digest
 */
export function sha256HexFips(input) {
  const msg = v39ToBytes(input);
  const bitLenHi = Math.floor((msg.length * 8) / 0x100000000);
  const bitLenLo = (msg.length * 8) >>> 0;
  const padLen = ((msg.length + 9 + 63) >> 6) << 6;
  const data = new Uint8Array(padLen);
  data.set(msg);
  data[msg.length] = 0x80;
  const dv = new DataView(data.buffer);
  dv.setUint32(padLen - 8, bitLenHi, false);
  dv.setUint32(padLen - 4, bitLenLo, false);
  const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < padLen; off += 64) {
    for (let t = 0; t < 16; t += 1) w[t] = dv.getUint32(off + t * 4, false);
    for (let t = 16; t < 64; t += 1) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let t = 0; t < 64; t += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + V39_SHA256_K[t] + w[t]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }
  return Array.from(h, (x) => x.toString(16).padStart(8, '0')).join('');
}

/**
 * Sniffs a MIME type from leading magic bytes (PNG/JPEG/WebP/GIF/PDF/ZIP) or UTF-8 text.
 * @param {Uint8Array} bytes
 */
export function sniffBinaryMime(bytes) {
  const b = v39ToBytes(bytes);
  const starts = (sig, offset = 0) => sig.every((v, k) => b[offset + k] === v);
  if (b.length >= 8 && starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return { mime: 'image/png', ext: 'png', label: 'PNG image' };
  if (b.length >= 3 && starts([0xff, 0xd8, 0xff])) return { mime: 'image/jpeg', ext: 'jpg', label: 'JPEG image' };
  if (b.length >= 12 && v39Ascii(b, 0, 4) === 'RIFF' && v39Ascii(b, 8, 4) === 'WEBP') return { mime: 'image/webp', ext: 'webp', label: 'WebP image' };
  if (b.length >= 6 && (v39Ascii(b, 0, 6) === 'GIF87a' || v39Ascii(b, 0, 6) === 'GIF89a')) return { mime: 'image/gif', ext: 'gif', label: 'GIF image' };
  if (b.length >= 5 && v39Ascii(b, 0, 5) === '%PDF-') return { mime: 'application/pdf', ext: 'pdf', label: 'PDF document' };
  if (b.length >= 4 && starts([0x50, 0x4b]) && ((b[2] === 0x03 && b[3] === 0x04) || (b[2] === 0x05 && b[3] === 0x06))) return { mime: 'application/zip', ext: 'zip', label: 'ZIP archive' };
  if (b.length >= 12 && v39Ascii(b, 4, 4) === 'ftyp' && /avi[fs]/.test(v39Ascii(b, 8, 24))) return { mime: 'image/avif', ext: 'avif', label: 'AVIF image' };
  const text = v39DecodeUtf8Strict(b);
  // eslint-disable-next-line no-control-regex
  if (text !== null && !/[\u0000-\u0008\u000E-\u001F]/.test(text)) {
    if (/^\s*<svg[\s>]/i.test(text) || /^\s*<\?xml[\s\S]*<svg[\s>]/i.test(text)) return { mime: 'image/svg+xml', ext: 'svg', label: 'SVG image (UTF-8 text)' };
    if (/^\s*[{[]/.test(text)) {
      try {
        JSON.parse(text);
        return { mime: 'application/json', ext: 'json', label: 'JSON (UTF-8 text)' };
      } catch {
        /* not JSON */
      }
    }
    return { mime: 'text/plain', ext: 'txt', label: 'UTF-8 text' };
  }
  return { mime: 'application/octet-stream', ext: 'bin', label: 'Binary data' };
}

function v39HexDump(bytes, maxBytes = 256) {
  const lines = [];
  const n = Math.min(bytes.length, maxBytes);
  for (let off = 0; off < n; off += 16) {
    const slice = bytes.subarray(off, Math.min(off + 16, n));
    const hex = Array.from(slice, (x) => x.toString(16).padStart(2, '0')).join(' ').padEnd(47, ' ');
    const ascii = Array.from(slice, (x) => (x >= 0x20 && x < 0x7f ? String.fromCharCode(x) : '.')).join('');
    lines.push(`${off.toString(16).padStart(8, '0')}  ${hex}  |${ascii}|`);
  }
  if (bytes.length > maxBytes) lines.push(`... (${bytes.length - maxBytes} more bytes)`);
  return lines.join('\n');
}

function v39DetectInputFormat(str) {
  const s = str.trim();
  if (/^data:/i.test(s)) return 'datauri';
  const compact = s.replace(/\s+/g, '');
  if (/^(0x)?[0-9a-fA-F]{2}([\s:,-]*(0x)?[0-9a-fA-F]{2})*$/.test(s) && compact.replace(/0x/gi, '').replace(/[:,-]/g, '').length % 2 === 0 && (/[\s:,-]|0x/i.test(s) || compact.length >= 8) && !/^[0-9]+$/.test(compact)) return 'hex';
  if (compact.length >= 8 && /^[A-Za-z0-9+/]+={0,2}$/.test(compact) && compact.length % 4 === 0 && /[0-9+/=]|[A-Z].*[a-z]|[a-z].*[A-Z]/.test(compact)) return 'base64';
  if (compact.length >= 8 && /^[A-Za-z0-9_-]+$/.test(compact) && /[-_]/.test(compact) && compact.length % 4 !== 1) return 'base64url';
  return 'text';
}

/**
 * RFC 4648 Base64 / Base64URL / Hex / Data URI encoder-decoder with MIME sniffing & SHA-256.
 * @param {string|Uint8Array|ArrayBuffer} input
 * @param {{ from?: 'auto'|'text'|'base64'|'base64url'|'hex'|'datauri'|'bytes', mime?: string, lineWrap?: number, dumpBytes?: number }} options
 */
export function convertBase64HexDataUri(input, options = {}) {
  const opts = { from: 'auto', mime: '', lineWrap: 0, dumpBytes: 256, ...options };
  const fail = (error, from) => ({ ok: false, error, from, bytes: null, byteLength: 0, base64: '', base64url: '', hex: '', dataUri: '', text: null, isUtf8: false, mime: null, sha256: '', hexDump: '' });
  let bytes;
  let from = opts.from;
  let declaredMime = '';
  try {
    if (input instanceof Uint8Array || input instanceof ArrayBuffer || ArrayBuffer.isView(input)) {
      bytes = v39ToBytes(input);
      from = 'bytes';
    } else {
      const str = String(input ?? '');
      if (!str.length) return fail('Paste text, Base64, hex or a data: URI first.', from);
      if (from === 'auto') from = v39DetectInputFormat(str);
      if (from === 'text') bytes = UTF8_ENC.encode(str);
      else if (from === 'base64' || from === 'base64url') bytes = base64Rfc4648ToBytes(str);
      else if (from === 'hex') bytes = v39HexToBytes(str);
      else if (from === 'datauri') {
        const m = /^data:([^,]*),([\s\S]*)$/i.exec(str.trim());
        if (!m) throw new Error('Invalid data URI: expected data:[<mime>][;base64],<payload>.');
        const meta = m[1];
        const isB64 = /;base64$/i.test(meta);
        declaredMime = meta.replace(/;base64$/i, '').split(';')[0].trim().toLowerCase();
        bytes = isB64 ? base64Rfc4648ToBytes(m[2]) : v39PercentDecodeToBytes(m[2]);
      } else throw new Error(`Unknown input format "${from}".`);
    }
  } catch (err) {
    return fail(err && err.message ? err.message : String(err), from);
  }
  const sniffed = sniffBinaryMime(bytes);
  const mime = opts.mime || declaredMime || sniffed.mime;
  let base64 = bytesToBase64Rfc4648(bytes);
  const base64Plain = base64;
  if (opts.lineWrap && opts.lineWrap >= 4) {
    const width = Math.floor(opts.lineWrap / 4) * 4;
    const chunks = [];
    for (let i = 0; i < base64.length; i += width) chunks.push(base64.slice(i, i + width));
    base64 = chunks.join('\r\n');
  }
  const text = v39DecodeUtf8Strict(bytes);
  return {
    ok: true,
    error: '',
    from,
    bytes,
    byteLength: bytes.length,
    base64,
    base64url: bytesToBase64Rfc4648(bytes, true),
    hex: v39BytesToHex(bytes),
    hexSpaced: v39BytesToHex(bytes.subarray(0, 4096), ' '),
    dataUri: `data:${mime};base64,${base64Plain}`,
    text,
    isUtf8: text !== null,
    mime: { ...sniffed, declared: declaredMime || null, effective: mime },
    sha256: sha256HexFips(bytes),
    hexDump: v39HexDump(bytes, opts.dumpBytes),
  };
}

// ============================================================================
// 71. Offline PDF Metadata Scrubber & PII Redactor (v3.10.0)
// ============================================================================

function v310LuhnValid(digits) {
  if (!/^\d{13,19}$/.test(digits)) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = digits.charCodeAt(i) - 48;
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function v310MaskPreview(raw) {
  const s = String(raw || '');
  if (s.length <= 4) return '****';
  return `${s.slice(0, 2)}***${s.slice(-2)}`;
}

function v310EscapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 71a. Pure-JS offline PII detector and redactor for extracted PDF text or content streams.
 */
export function redactPiiTextOffline(text, options = {}) {
  const raw = String(text ?? '');
  const opts = {
    redactEmails: options.redactEmails !== false,
    redactPhones: options.redactPhones !== false,
    redactSsn: options.redactSsn !== false,
    redactCards: options.redactCards !== false,
    redactIps: options.redactIps !== false,
    customTerms: Array.isArray(options.customTerms)
      ? options.customTerms
      : String(options.customTerms || '')
          .split(/[\r\n,]+/)
          .map((t) => t.trim())
          .filter(Boolean),
    replacement: String(options.replacement || '[REDACTED]'),
  };

  let out = raw;
  const counts = { emails: 0, phones: 0, ssn: 0, cards: 0, ips: 0, custom: 0 };
  const matches = [];
  const pushMatch = (type, hit) => {
    if (matches.length < 40) matches.push({ type, preview: v310MaskPreview(hit) });
  };

  if (opts.redactEmails) {
    out = out.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, (m) => {
      counts.emails += 1;
      pushMatch('email', m);
      return opts.replacement;
    });
  }

  if (opts.redactSsn) {
    out = out.replace(/\b\d{3}-\d{2}-\d{4}\b/g, (m) => {
      counts.ssn += 1;
      pushMatch('ssn', m);
      return opts.replacement;
    });
  }

  if (opts.redactCards) {
    out = out.replace(/\b(?:\d[ -]?){13,19}\b/g, (m) => {
      const digits = m.replace(/\D/g, '');
      if (v310LuhnValid(digits)) {
        counts.cards += 1;
        pushMatch('card', digits);
        return opts.replacement;
      }
      return m;
    });
  }

  if (opts.redactPhones) {
    out = out.replace(/(?:\+\d{1,3}[-.\s]?)?(?:\(\d{2,4}\)|\d{2,4})[-.\s]\d{3,4}[-.\s]\d{3,4}\b/g, (m) => {
      const digits = m.replace(/\D/g, '');
      if (digits.length < 8 || digits.length > 15) return m;
      counts.phones += 1;
      pushMatch('phone', m);
      return opts.replacement;
    });
  }

  if (opts.redactIps) {
    out = out.replace(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, (m) => {
      counts.ips += 1;
      pushMatch('ipv4', m);
      return opts.replacement;
    });
  }

  for (const term of opts.customTerms) {
    if (!term) continue;
    const re = new RegExp(v310EscapeRegex(term), 'gi');
    out = out.replace(re, (m) => {
      counts.custom += 1;
      pushMatch('custom', m);
      return opts.replacement;
    });
  }

  const totalRedactions = counts.emails + counts.phones + counts.ssn + counts.cards + counts.ips + counts.custom;
  return {
    ok: true,
    redactedText: out,
    totalRedactions,
    counts,
    matches,
  };
}

function v310StripPdfDictEntry(dictStr, keyName) {
  let out = dictStr;
  const keyToken = `/${keyName}`;
  let guard = 0;
  while (guard < 24) {
    guard += 1;
    const re = new RegExp(`${v310EscapeRegex(keyToken)}(?=[\\s\\[<(\\/])`);
    const m = re.exec(out);
    if (!m) break;
    const start = m.index;
    let i = start + keyToken.length;
    while (i < out.length && /\s/.test(out[i])) i += 1;
    if (i >= out.length) {
      out = out.slice(0, start);
      break;
    }
    let end = i;
    if (out.slice(i, i + 2) === '<<') {
      let depth = 1;
      end = i + 2;
      while (end < out.length && depth > 0) {
        if (out.slice(end, end + 2) === '<<') {
          depth += 1;
          end += 2;
        } else if (out.slice(end, end + 2) === '>>') {
          depth -= 1;
          end += 2;
        } else {
          end += 1;
        }
      }
    } else if (out[i] === '[') {
      let depth = 1;
      end = i + 1;
      while (end < out.length && depth > 0) {
        if (out[end] === '[') depth += 1;
        else if (out[end] === ']') depth -= 1;
        end += 1;
      }
    } else if (out[i] === '(') {
      let depth = 1;
      end = i + 1;
      while (end < out.length && depth > 0) {
        if (out[end] === '\\' && end + 1 < out.length) end += 2;
        else {
          if (out[end] === '(') depth += 1;
          else if (out[end] === ')') depth -= 1;
          end += 1;
        }
      }
    } else if (out[i] === '<') {
      end = out.indexOf('>', i + 1);
      end = end === -1 ? out.length : end + 1;
    } else {
      const refMatch = /^\d+\s+\d+\s+R\b/.exec(out.slice(i));
      if (refMatch) {
        end = i + refMatch[0].length;
      } else {
        const tokMatch = /^[^\s<>[\]()/]+|^\/[^\s<>[\]()/]+/.exec(out.slice(i));
        end = tokMatch ? i + tokMatch[0].length : i + 1;
      }
    }
    out = `${out.slice(0, start)} ${out.slice(end)}`;
  }
  return out.replace(/\s{2,}/g, ' ');
}

function v310UnescapePdfLiteral(inner) {
  return inner
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\');
}

function v310TransformPdfLiteralStrings(streamBody, transformFn) {
  let out = '';
  let i = 0;
  let changed = false;
  while (i < streamBody.length) {
    if (streamBody[i] === '(') {
      let depth = 1;
      let j = i + 1;
      while (j < streamBody.length && depth > 0) {
        if (streamBody[j] === '\\' && j + 1 < streamBody.length) {
          j += 2;
        } else {
          if (streamBody[j] === '(') depth += 1;
          else if (streamBody[j] === ')') depth -= 1;
          j += 1;
        }
      }
      const rawInner = streamBody.slice(i + 1, Math.max(i + 1, j - 1));
      const plain = v310UnescapePdfLiteral(rawInner);
      const next = transformFn(plain);
      if (next !== plain) {
        changed = true;
        out += `(${escapePdfLiteralString(next)})`;
      } else {
        out += streamBody.slice(i, j);
      }
      i = j;
    } else {
      out += streamBody[i];
      i += 1;
    }
  }
  return { text: out, changed };
}

function v310AuditParsedPdf(latin1, bytes, objects, piiOpts) {
  const baseInfo = inspectPdfBytesMetadata(bytes);
  const infoFieldsFound = Object.entries(baseInfo.metadata || {})
    .filter(([, v]) => Boolean(String(v || '').trim()))
    .map(([k, v]) => ({ field: k, value: String(v) }));

  const eofCount = (latin1.match(/%%EOF/g) || []).length;
  let xmpCount = 0;
  let jsCount = 0;
  let openActionCount = 0;
  let annotCount = 0;
  let embeddedFileCount = 0;
  let acroFormCount = 0;
  let uriCount = 0;
  let compressedStreamCount = 0;
  const extractedTexts = [];

  for (const obj of objects.values()) {
    const pre = obj.preStream || '';
    if (/\/Type\s*\/Metadata\b/.test(pre) || (obj.hasStream && /<x:xmpmeta\b/i.test(obj.streamBlock))) xmpCount += 1;
    if (/\/JavaScript\b|\/JS\b/.test(pre)) jsCount += 1;
    if (/\/OpenAction\b|\/AA\b/.test(pre)) openActionCount += 1;
    if (/\/Type\s*\/Annot\b/.test(pre) || /\/Annots\s*(\[|\d+\s+\d+\s+R)/.test(pre)) annotCount += 1;
    if (/\/EmbeddedFiles\b|\/Type\s*\/Filespec\b|\/Type\s*\/EmbeddedFile\b/.test(pre)) embeddedFileCount += 1;
    if (/\/AcroForm\b/.test(pre)) acroFormCount += 1;
    if (/\/URI\s*\(/.test(pre)) uriCount += 1;
    if (obj.hasStream) {
      if (/\/Filter\b/.test(pre)) {
        compressedStreamCount += 1;
      } else if (!/\/Type\s*\/Metadata\b/.test(pre)) {
        const inner = obj.streamBlock.replace(/^stream\r?\n?/, '').replace(/\r?\n?endstream$/, '');
        v310TransformPdfLiteralStrings(inner, (plain) => {
          if (plain.trim()) extractedTexts.push(plain);
          return plain;
        });
      }
    }
  }

  const piiScan = redactPiiTextOffline(extractedTexts.join('\n'), piiOpts);
  let riskScore = 0;
  const findings = [];
  if (infoFieldsFound.length > 0) {
    riskScore += Math.min(25, infoFieldsFound.length * 5);
    findings.push(`Info dictionary leaks ${infoFieldsFound.length} field(s): ${infoFieldsFound.map((f) => f.field).join(', ')}`);
  }
  if (xmpCount > 0) {
    riskScore += 20;
    findings.push(`Embedded XMP XML metadata stream detected (${xmpCount})`);
  }
  if (jsCount > 0 || openActionCount > 0) {
    riskScore += 25;
    findings.push(`Active PDF script/auto-action detected (JS=${jsCount}, OpenAction/AA=${openActionCount})`);
  }
  if (annotCount > 0) {
    riskScore += 15;
    findings.push(`Hidden comments or annotations present (${annotCount})`);
  }
  if (embeddedFileCount > 0) {
    riskScore += 15;
    findings.push(`Embedded file attachment/filespec present (${embeddedFileCount})`);
  }
  if (eofCount > 1) {
    riskScore += 10;
    findings.push(`Incremental update history detected (${eofCount} %%EOF markers)`);
  }
  if (piiScan.totalRedactions > 0) {
    riskScore += Math.min(30, piiScan.totalRedactions * 8);
    findings.push(`Uncompressed page text contains ${piiScan.totalRedactions} PII/custom match(es)`);
  }
  riskScore = Math.min(100, riskScore);
  const riskLevel = riskScore === 0 ? 'CLEAN' : riskScore <= 25 ? 'LOW' : riskScore <= 55 ? 'MODERATE' : riskScore <= 80 ? 'HIGH' : 'CRITICAL';

  return {
    version: baseInfo.version,
    byteLength: bytes.length,
    pageCount: baseInfo.pageCount,
    objectCount: objects.size,
    isEncrypted: baseInfo.isEncrypted,
    eofCount,
    infoFieldsFound,
    xmpCount,
    jsCount,
    openActionCount,
    annotCount,
    embeddedFileCount,
    acroFormCount,
    uriCount,
    compressedStreamCount,
    pii: {
      totalMatches: piiScan.totalRedactions,
      counts: piiScan.counts,
      matches: piiScan.matches,
    },
    riskScore,
    riskLevel,
    findings,
  };
}

/**
 * 71b. Generates a synthetic sensitive 2-page PDF with leaked Info, XMP XML, OpenAction JS,
 * comment annotations, and RFC-safe sample PII for offline demo & unit testing.
 */
export function createSampleSensitivePdfBytes() {
  const xmpXml = [
    '<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?>',
    '<x:xmpmeta xmlns:x="adobe:ns:meta/">',
    '  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">',
    '    <rdf:Description xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmp="http://ns.adobe.com/xap/1.0/">',
    '      <dc:creator><rdf:Seq><rdf:li>J. Doe (CORP-LAPTOP-42)</rdf:li></rdf:Seq></dc:creator>',
    '      <xmp:CreatorTool>MacBookPro-Internal Word 365</xmp:CreatorTool>',
    '    </rdf:Description>',
    '  </rdf:RDF>',
    '</x:xmpmeta>',
    '<?xpacket end="w"?>',
  ].join('\n');

  const p1Stream = [
    'BT',
    '/F1 16 Tf',
    '54 740 Td',
    '(Confidential HR Memo - Project Helios) Tj',
    '/F1 11 Tf',
    '0 -26 Td',
    '(Contact: alex.chen@example.com | Phone: +1-555-019-2834) Tj',
    '0 -20 Td',
    '(Tax Ref SSN: 000-12-3456 | Audit Server IP: 192.0.2.45) Tj',
    'ET',
    '',
  ].join('\n');

  const p2Stream = [
    'BT',
    '/F1 15 Tf',
    '54 740 Td',
    '(Appendix B - Vendor Payout Notes) Tj',
    '/F1 11 Tf',
    '0 -26 Td',
    '(Billing email: finance.ops@example.org for Project Helios review.) Tj',
    'ET',
    '',
  ].join('\n');

  const objects = [
    { num: 1, body: '<< /Type /Catalog /Pages 2 0 R /Metadata 8 0 R /OpenAction << /S /JavaScript /JS (app.alert\\(1\\);) >> >>' },
    { num: 2, body: '<< /Type /Pages /Kids [5 0 R 7 0 R] /Count 2 >>' },
    {
      num: 3,
      body:
        '<< /Title (Q4 Salary Review - Internal) /Author (J. Doe - CORP-LAPTOP-42) /Subject (Confidential HR) ' +
        '/Keywords (salary, helios, internal) /Creator (Microsoft Word 365) /Producer (Acrobat Distiller 24.0) ' +
        '/CreationDate (D:20261215093000+08\'00\') /ModDate (D:20261229184500+08\'00\') >>',
    },
    { num: 4, body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>' },
    { num: 5, body: '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 6 0 R /Annots [9 0 R] >>' },
    { num: 6, body: `<< /Length ${p1Stream.length} >>\nstream\n${p1Stream}endstream` },
    { num: 7, body: '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 10 0 R >>' },
    { num: 8, body: `<< /Type /Metadata /Subtype /XML /Length ${xmpXml.length} >>\nstream\n${xmpXml}\nendstream` },
    { num: 9, body: '<< /Type /Annot /Subtype /Text /Rect [54 680 78 704] /T (Legal Reviewer) /Contents (Remove salary notes before sharing!) >>' },
    { num: 10, body: `<< /Length ${p2Stream.length} >>\nstream\n${p2Stream}endstream` },
  ];

  return assemblePdfBinary(objects, 1, 3);
}

/**
 * 71c. Pure-JS offline PDF hidden metadata scrubber, active-script/annotation stripper,
 * incremental-history flattener, and uncompressed text PII redactor.
 */
export function auditAndSanitizePdfBytes(bytes, options = {}) {
  const arr = bytes instanceof Uint8Array ? bytes : bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : null;
  const infoCheck = inspectPdfBytesMetadata(arr);
  if (!infoCheck.valid) {
    return { ok: false, error: infoCheck.error || 'Invalid PDF input.', before: null, after: null, sanitizedBytes: new Uint8Array(0), actions: [], markdownReport: '' };
  }
  if (infoCheck.isEncrypted) {
    return {
      ok: false,
      error: 'Encrypted/password-protected PDF detected. Decrypt it locally first before scrubbing metadata or redacting streams.',
      before: null,
      after: null,
      sanitizedBytes: new Uint8Array(0),
      actions: [],
      markdownReport: '',
    };
  }

  const opts = {
    stripInfo: options.stripInfo !== false,
    stripXmp: options.stripXmp !== false,
    stripScripts: options.stripScripts !== false,
    stripAnnots: options.stripAnnots !== false,
    stripEmbeddedFiles: options.stripEmbeddedFiles !== false,
    redactContentPii: options.redactContentPii !== false,
    redactEmails: options.redactEmails !== false,
    redactPhones: options.redactPhones !== false,
    redactSsn: options.redactSsn !== false,
    redactCards: options.redactCards !== false,
    redactIps: options.redactIps !== false,
    customTerms: options.customTerms || '',
    replacement: String(options.replacement || '[REDACTED]'),
  };

  const latin1 = bytesToLatin1(arr);
  const objects = parsePdfObjects(latin1);
  if (!objects.size) {
    return { ok: false, error: 'Could not parse indirect PDF objects (document may use compressed object streams only).', before: null, after: null, sanitizedBytes: new Uint8Array(0), actions: [], markdownReport: '' };
  }

  const before = v310AuditParsedPdf(latin1, arr, objects, opts);
  const { catalogNum } = collectPdfPageEntries(latin1, objects);
  if (!catalogNum || !objects.has(catalogNum)) {
    return { ok: false, error: 'Missing PDF /Catalog root object.', before, after: null, sanitizedBytes: new Uint8Array(0), actions: [], markdownReport: '' };
  }

  const infoObjNums = new Set();
  for (const m of latin1.matchAll(/\/Info\s+(\d+)\s+\d+\s+R/g)) {
    infoObjNums.add(parseInt(m[1], 10));
  }
  for (const [num, obj] of objects) {
    if (!obj.hasStream && !/\/Type\s*\//.test(obj.preStream) && /\/(Author|Creator|Producer|CreationDate|ModDate)\s*(\(|<)/.test(obj.preStream)) {
      infoObjNums.add(num);
    }
  }

  const dropNums = new Set();
  const actions = [];
  if (opts.stripInfo && infoObjNums.size > 0) {
    for (const n of infoObjNums) dropNums.add(n);
    actions.push(`Scrubbed /Info dictionary (${before.infoFieldsFound.length} metadata field(s) removed)`);
  }

  for (const [num, obj] of objects) {
    const pre = obj.preStream || '';
    if (opts.stripXmp && (/\/Type\s*\/Metadata\b/.test(pre) || (obj.hasStream && /<x:xmpmeta\b/i.test(obj.streamBlock)))) {
      dropNums.add(num);
    }
    if (opts.stripAnnots && /\/Type\s*\/Annot\b/.test(pre)) {
      dropNums.add(num);
    }
    if (opts.stripScripts && /\/S\s*\/JavaScript\b/.test(pre) && !/\/Type\s*\/(Catalog|Page|Pages)\b/.test(pre)) {
      dropNums.add(num);
    }
    if (opts.stripEmbeddedFiles && /\/Type\s*\/(Filespec|EmbeddedFile)\b/.test(pre)) {
      dropNums.add(num);
    }
  }

  let totalStreamRedactions = 0;
  const keptObjects = [];
  for (const [num, obj] of [...objects.entries()].sort((a, b) => a[0] - b[0])) {
    if (dropNums.has(num)) continue;
    let pre = obj.preStream || '';
    let streamBlock = obj.streamBlock || '';
    const post = obj.postStream || '';

    if (opts.stripXmp) pre = v310StripPdfDictEntry(pre, 'Metadata');
    if (opts.stripScripts) {
      pre = v310StripPdfDictEntry(pre, 'OpenAction');
      pre = v310StripPdfDictEntry(pre, 'AA');
      pre = v310StripPdfDictEntry(pre, 'JavaScript');
      pre = v310StripPdfDictEntry(pre, 'JS');
    }
    if (opts.stripAnnots) pre = v310StripPdfDictEntry(pre, 'Annots');
    if (opts.stripEmbeddedFiles) pre = v310StripPdfDictEntry(pre, 'EmbeddedFiles');

    if (obj.hasStream && opts.redactContentPii && !/\/Filter\b/.test(pre)) {
      const inner = streamBlock.replace(/^stream\r?\n?/, '').replace(/\r?\n?endstream$/, '');
      const { text: updatedInner, changed } = v310TransformPdfLiteralStrings(inner, (plain) => {
        const res = redactPiiTextOffline(plain, opts);
        if (res.totalRedactions > 0) {
          totalStreamRedactions += res.totalRedactions;
          return res.redactedText;
        }
        return plain;
      });
      if (changed) {
        const finalInner = updatedInner.endsWith('\n') ? updatedInner : `${updatedInner}\n`;
        streamBlock = `stream\n${finalInner}endstream`;
        if (/\/Length\s+\d+(?!\s+\d+\s+R)/.test(pre)) {
          pre = pre.replace(/\/Length\s+\d+(?!\s+\d+\s+R)/, `/Length ${finalInner.length}`);
        }
      }
    }

    const body = obj.hasStream ? `${pre.trim()}\n${streamBlock}${post ? `\n${post.trim()}` : ''}` : pre.trim();
    keptObjects.push({ num, body });
  }

  if (opts.stripXmp && before.xmpCount > 0) actions.push(`Removed ${before.xmpCount} embedded XMP XML metadata stream(s)`);
  if (opts.stripScripts && (before.jsCount > 0 || before.openActionCount > 0)) actions.push(`Stripped active JS/OpenAction triggers (JS=${before.jsCount}, OpenAction=${before.openActionCount})`);
  if (opts.stripAnnots && before.annotCount > 0) actions.push(`Removed ${before.annotCount} comment/annotation object(s)`);
  if (opts.stripEmbeddedFiles && before.embeddedFileCount > 0) actions.push(`Removed ${before.embeddedFileCount} embedded attachment reference(s)`);
  if (before.eofCount > 1) actions.push(`Flattened ${before.eofCount} incremental PDF revisions into a single clean xref table`);
  if (totalStreamRedactions > 0) actions.push(`Redacted ${totalStreamRedactions} PII/custom match(es) inside uncompressed text streams`);

  const keptInfoNum = opts.stripInfo ? null : [...infoObjNums][0] || null;
  const sanitizedBytes = assemblePdfBinary(keptObjects, catalogNum, keptInfoNum);
  const afterLatin1 = bytesToLatin1(sanitizedBytes);
  const afterObjects = parsePdfObjects(afterLatin1);
  const after = v310AuditParsedPdf(afterLatin1, sanitizedBytes, afterObjects, opts);

  const mdLines = [
    '### Offline PDF Privacy & Redaction Audit Report',
    `- **Pages**: ${after.pageCount} · **Before Risk**: **${before.riskScore}/100 (${before.riskLevel})** -> **After Risk**: **${after.riskScore}/100 (${after.riskLevel})**`,
    `- **File Size**: ${before.byteLength} bytes -> ${after.byteLength} bytes · **Revisions (%%EOF)**: ${before.eofCount} -> ${after.eofCount}`,
    `- **Actions Applied**: ${actions.length ? actions.join('; ') : 'No risky metadata or uncompressed PII found.'}`,
    before.compressedStreamCount > 0
      ? `- **Note**: Detected ${before.compressedStreamCount} compressed (/Filter) stream(s). Metadata, XMP, annotations, scripts, and revision history were scrubbed cleanly; for text inside compressed streams or scanned images, burn redactions visually in VaultLoom.`
      : '- **Stream Coverage**: All content streams were uncompressed and directly scanned/redacted.',
  ];

  return {
    ok: true,
    error: '',
    before,
    after,
    sanitizedBytes,
    totalStreamRedactions,
    actions,
    markdownReport: mdLines.join('\n'),
  };
}
