/**
 * Pure client-side & Node-compatible converters for Nana Studio (amiyaaa.com) 12 free SEO tools.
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
