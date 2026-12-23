/**
 * Pure client-side & Node-compatible converters for Nana Studio (amiyaaa.com) free SEO tools.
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

/**
 * 1. HTML Table or TSV/CSV -> Clean UTF-8 CSV, TSV, and GFM Markdown Table
 */
export function htmlOrTsvToCsvAndMarkdown(input) {
  const raw = String(input ?? '').trim();
  if (!raw) {
    return { headers: [], rows: [], csv: '', tsv: '', markdown: '' };
  }
  const matrix = /<tr\b/i.test(raw) ? parseHtmlTableRows(raw) : parseDelimitedRows(raw);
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
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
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

  // Remove standalone UI button noise lines copied from ChatGPT / Claude / Gemini
  const uiNoise = new Set(['copy code', 'copy', 'edit', 'retry', 'share', 'good response', 'bad response', 'regenerate']);
  const lines = text.split('\n').filter((line) => !uiNoise.has(line.trim().toLowerCase()));
  text = lines.join('\n');

  // Normalize \[ ... \] and \( ... \) LaTeX delimiters to Markdown KaTeX syntax
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => `\n$$\n${inner.trim()}\n$$\n`);
  text = text.replace(/\\\((.+?)\\\)/g, (_, inner) => `$${inner.trim()}$`);

  // Ensure balanced triple-backtick code fences
  const fenceMatches = text.match(/^```/gm) || [];
  if (fenceMatches.length % 2 === 1) {
    text += '\n```';
  }

  // Normalize common speaker prefixes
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
