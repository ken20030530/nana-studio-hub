/* empty css             */(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function o(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(a){if(a.ep)return;a.ep=!0;const l=o(a);fetch(a.href,l)}})();const ee=["neon-dark","executive-light","academic-serif","terminal-mono"],I={"neon-dark":{id:"neon-dark",nameEn:"Neon Dark",nameZh:"霓虹深空",descriptionEn:"Obsidian dark canvas with luminous cyan and violet technical highlights.",descriptionZh:"深邃黑曜畫布搭配青藍與電光紫技術視覺重點。",swatchBg:"#090d16",swatchAccent:"#38bdf8",swatchText:"#f1f5f9",cssVars:`
      --ml-bg: #090d16;
      --ml-surface: #111827;
      --ml-surface-alt: #172033;
      --ml-border: rgba(148, 163, 184, 0.22);
      --ml-text: #e2e8f0;
      --ml-heading: #f8fafc;
      --ml-muted: #94a3b8;
      --ml-accent: #38bdf8;
      --ml-accent-2: #a78bfa;
      --ml-accent-soft: rgba(56, 189, 248, 0.14);
      --ml-code-bg: #050912;
      --ml-code-header: #0f172a;
      --ml-code-text: #bae6fd;
      --ml-table-stripe: rgba(30, 41, 59, 0.55);
      --ml-mark-bg: rgba(250, 204, 21, 0.25);
      --ml-font-body: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
      --ml-font-heading: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
      --ml-font-mono: 'JetBrains Mono', 'Cascadia Code', Consolas, ui-monospace, monospace;
      --ml-radius: 14px;
      --ml-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    `},"executive-light":{id:"executive-light",nameEn:"Executive Light",nameZh:"商務白金",descriptionEn:"Crisp editorial white layout with deep navy typography and sapphire accents.",descriptionZh:"俐落高對比白底商務版面，搭配深海軍藍字體與藍寶石強調色。",swatchBg:"#f8fafc",swatchAccent:"#2563eb",swatchText:"#0f172a",cssVars:`
      --ml-bg: #f1f5f9;
      --ml-surface: #ffffff;
      --ml-surface-alt: #f8fafc;
      --ml-border: rgba(15, 23, 42, 0.12);
      --ml-text: #334155;
      --ml-heading: #0f172a;
      --ml-muted: #64748b;
      --ml-accent: #2563eb;
      --ml-accent-2: #0ea5e9;
      --ml-accent-soft: rgba(37, 99, 235, 0.09);
      --ml-code-bg: #0f172a;
      --ml-code-header: #1e293b;
      --ml-code-text: #e2e8f0;
      --ml-table-stripe: rgba(241, 245, 249, 0.85);
      --ml-mark-bg: rgba(254, 240, 138, 0.7);
      --ml-font-body: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
      --ml-font-heading: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
      --ml-font-mono: 'JetBrains Mono', 'Cascadia Code', Consolas, ui-monospace, monospace;
      --ml-radius: 12px;
      --ml-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
    `},"academic-serif":{id:"academic-serif",nameEn:"Academic Serif",nameZh:"學術典雅",descriptionEn:"Warm parchment surface with classic serif headings and burgundy scholarly accents.",descriptionZh:"溫潤象牙紙質背景搭配典雅襯線標題與酒紅學術重點。",swatchBg:"#faf8f5",swatchAccent:"#991b1b",swatchText:"#1c1917",cssVars:`
      --ml-bg: #f3efe7;
      --ml-surface: #faf8f5;
      --ml-surface-alt: #f1ece2;
      --ml-border: rgba(68, 64, 60, 0.18);
      --ml-text: #292524;
      --ml-heading: #1c1917;
      --ml-muted: #57534e;
      --ml-accent: #991b1b;
      --ml-accent-2: #b45309;
      --ml-accent-soft: rgba(153, 27, 27, 0.09);
      --ml-code-bg: #292524;
      --ml-code-header: #1c1917;
      --ml-code-text: #f5f5f4;
      --ml-table-stripe: rgba(231, 229, 228, 0.45);
      --ml-mark-bg: rgba(251, 191, 36, 0.32);
      --ml-font-body: Georgia, 'Times New Roman', 'Noto Serif TC', serif;
      --ml-font-heading: Georgia, 'Cambria', 'Times New Roman', serif;
      --ml-font-mono: 'Cascadia Code', Consolas, 'Courier New', monospace;
      --ml-radius: 8px;
      --ml-shadow: 0 18px 44px rgba(28, 25, 23, 0.1);
    `},"terminal-mono":{id:"terminal-mono",nameEn:"Terminal Mono",nameZh:"終端駭客",descriptionEn:"Phosphor green and amber monospace console aesthetic built for engineering demos.",descriptionZh:"螢光綠與琥珀金等寬字體終端風格，專為系統與工程簡報打造。",swatchBg:"#060b07",swatchAccent:"#22c55e",swatchText:"#d1fae5",cssVars:`
      --ml-bg: #040805;
      --ml-surface: #08120a;
      --ml-surface-alt: #0d1d11;
      --ml-border: rgba(34, 197, 94, 0.3);
      --ml-text: #bbf7d0;
      --ml-heading: #4ade80;
      --ml-muted: #86efac;
      --ml-accent: #22c55e;
      --ml-accent-2: #f59e0b;
      --ml-accent-soft: rgba(34, 197, 94, 0.14);
      --ml-code-bg: #020503;
      --ml-code-header: #0a190e;
      --ml-code-text: #86efac;
      --ml-table-stripe: rgba(16, 40, 22, 0.55);
      --ml-mark-bg: rgba(245, 158, 11, 0.28);
      --ml-font-body: 'JetBrains Mono', 'Cascadia Code', Consolas, ui-monospace, monospace;
      --ml-font-heading: 'JetBrains Mono', 'Cascadia Code', Consolas, ui-monospace, monospace;
      --ml-font-mono: 'JetBrains Mono', 'Cascadia Code', Consolas, ui-monospace, monospace;
      --ml-radius: 6px;
      --ml-shadow: 0 0 0 1px rgba(34, 197, 94, 0.25), 0 24px 50px rgba(0, 0, 0, 0.55);
    `}};function M(t){return!!(t&&ee.includes(t))}function te(t){return I[t]??I["neon-dark"]}function G(){return`
.ml-content {
  color: var(--ml-text);
  font-family: var(--ml-font-body);
  line-height: 1.68;
  word-wrap: break-word;
}
.ml-content h1, .ml-content h2, .ml-content h3, .ml-content h4, .ml-content h5, .ml-content h6 {
  color: var(--ml-heading);
  font-family: var(--ml-font-heading);
  font-weight: 700;
  line-height: 1.24;
  margin: 1.15em 0 0.55em;
  letter-spacing: -0.015em;
}
.ml-content h1:first-child, .ml-content h2:first-child, .ml-content h3:first-child {
  margin-top: 0;
}
.ml-content h1 { font-size: 2.05em; }
.ml-content h2 { font-size: 1.55em; padding-bottom: 0.25em; border-bottom: 1px solid var(--ml-border); }
.ml-content h3 { font-size: 1.24em; }
.ml-content h4 { font-size: 1.08em; }
.ml-anchor {
  color: var(--ml-accent);
  text-decoration: none;
  opacity: 0;
  margin-right: 0.35em;
  font-weight: 400;
  transition: opacity 0.15s ease;
}
.ml-heading:hover .ml-anchor, .ml-anchor:focus {
  opacity: 0.85;
}
.ml-p {
  margin: 0.72em 0;
}
.ml-link {
  color: var(--ml-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.ml-link:hover {
  opacity: 0.85;
}
.ml-link-blocked {
  color: var(--ml-muted);
  text-decoration: line-through;
  cursor: not-allowed;
}
.ml-inline-code {
  font-family: var(--ml-font-mono);
  font-size: 0.88em;
  background: var(--ml-accent-soft);
  color: var(--ml-heading);
  padding: 0.14em 0.42em;
  border-radius: 5px;
  border: 1px solid var(--ml-border);
}
.ml-code-block {
  margin: 1em 0;
  border-radius: calc(var(--ml-radius) - 4px);
  overflow: hidden;
  border: 1px solid var(--ml-border);
  background: var(--ml-code-bg);
}
.ml-code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.42rem 0.85rem;
  background: var(--ml-code-header);
  border-bottom: 1px solid var(--ml-border);
  font-family: var(--ml-font-mono);
  font-size: 0.74rem;
  color: var(--ml-muted);
}
.ml-code-lang {
  color: var(--ml-accent);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.ml-code-block pre {
  margin: 0;
  padding: 0.9rem 1rem;
  overflow-x: auto;
  font-family: var(--ml-font-mono);
  font-size: 0.86em;
  line-height: 1.56;
  color: var(--ml-code-text);
}
.ml-table-wrap {
  margin: 1em 0;
  overflow-x: auto;
  border-radius: calc(var(--ml-radius) - 4px);
  border: 1px solid var(--ml-border);
}
.ml-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.93em;
}
.ml-table th, .ml-table td {
  padding: 0.62rem 0.85rem;
  border-bottom: 1px solid var(--ml-border);
  text-align: left;
}
.ml-table thead th {
  background: var(--ml-surface-alt);
  color: var(--ml-heading);
  font-weight: 700;
}
.ml-table tbody tr:nth-child(even) {
  background: var(--ml-table-stripe);
}
.ml-table tbody tr:last-child td {
  border-bottom: none;
}
.ml-blockquote {
  margin: 1em 0;
  padding: 0.7rem 1rem;
  border-left: 4px solid var(--ml-accent);
  background: var(--ml-surface-alt);
  border-radius: 0 calc(var(--ml-radius) - 4px) calc(var(--ml-radius) - 4px) 0;
  color: var(--ml-muted);
}
.ml-blockquote > :first-child { margin-top: 0; }
.ml-blockquote > :last-child { margin-bottom: 0; }
.ml-callout {
  margin: 1em 0;
  padding: 0.8rem 1rem;
  border-radius: calc(var(--ml-radius) - 4px);
  border: 1px solid var(--ml-border);
  border-left-width: 4px;
  background: var(--ml-surface-alt);
}
.ml-callout-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 700;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.4rem;
}
.ml-callout-body > :first-child { margin-top: 0; }
.ml-callout-body > :last-child { margin-bottom: 0; }
.ml-callout-note { border-left-color: #38bdf8; }
.ml-callout-note .ml-callout-title { color: #38bdf8; }
.ml-callout-tip { border-left-color: #22c55e; }
.ml-callout-tip .ml-callout-title { color: #22c55e; }
.ml-callout-important { border-left-color: #a78bfa; }
.ml-callout-important .ml-callout-title { color: #a78bfa; }
.ml-callout-warning { border-left-color: #f59e0b; }
.ml-callout-warning .ml-callout-title { color: #f59e0b; }
.ml-callout-caution { border-left-color: #ef4444; }
.ml-callout-caution .ml-callout-title { color: #ef4444; }
.ml-list {
  margin: 0.7em 0;
  padding-left: 1.45em;
}
.ml-list li {
  margin: 0.32em 0;
}
.ml-task-list {
  list-style: none;
  padding-left: 0.2em;
}
.ml-task-item {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
}
.ml-task-checkbox {
  margin-top: 0.32rem;
  accent-color: var(--ml-accent);
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}
.ml-task-item.is-checked > span {
  opacity: 0.78;
}
.ml-math-inline {
  font-family: 'Cambria Math', 'Times New Roman', var(--ml-font-mono);
  font-style: italic;
  background: var(--ml-accent-soft);
  color: var(--ml-heading);
  padding: 0.08em 0.38em;
  border-radius: 5px;
  border: 1px dashed var(--ml-border);
}
.ml-math-block {
  margin: 1em 0;
  padding: 0.9rem 1.1rem;
  text-align: center;
  font-family: 'Cambria Math', 'Times New Roman', var(--ml-font-mono);
  font-size: 1.06em;
  background: var(--ml-surface-alt);
  color: var(--ml-heading);
  border-radius: calc(var(--ml-radius) - 4px);
  border: 1px solid var(--ml-border);
  overflow-x: auto;
}
.ml-hr {
  border: none;
  border-top: 1px solid var(--ml-border);
  margin: 1.35em 0;
}
.ml-img {
  max-width: 100%;
  height: auto;
  border-radius: calc(var(--ml-radius) - 4px);
  border: 1px solid var(--ml-border);
}
.ml-mark {
  background: var(--ml-mark-bg);
  color: inherit;
  padding: 0.05em 0.25em;
  border-radius: 3px;
}
`}function P(t){return t.replace(/<\/(script)/gi,"<\\/$1")}const U={note:{label:"Note",icon:"i"},tip:{label:"Tip",icon:"*"},important:{label:"Important",icon:"!"},warning:{label:"Warning",icon:"!"},caution:{label:"Caution",icon:"x"}};function H(t){return t.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`)}function i(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ce(t){return t.replace(/&#(\d+);?/g,(e,o)=>{const n=Number.parseInt(o,10);return Number.isFinite(n)?String.fromCodePoint(n):""}).replace(/&#x([0-9a-f]+);?/gi,(e,o)=>{const n=Number.parseInt(o,16);return Number.isFinite(n)?String.fromCodePoint(n):""}).replace(/&colon;/gi,":").replace(/&tab;/gi,"	").replace(/&newline;/gi,`
`)}function K(t,e=!1){const o=t.trim();if(!o)return"#";const a=ce(o).replace(/[\u0000-\u0020\u007f]+/g,"").toLowerCase();if(a.startsWith("//"))return"#blocked-unsafe-url";if(a.startsWith("#")||a.startsWith("./")||a.startsWith("../")||a.startsWith("/")||e&&/^data:image\/(png|jpeg|jpg|gif|webp);base64,[a-z0-9+/=]+$/i.test(a))return i(o);const l=a.indexOf(":");if(l!==-1){const d=a.indexOf("/"),p=a.indexOf("?"),s=a.indexOf("#"),f=[d,p,s].filter(h=>h!==-1).reduce((h,v)=>Math.min(h,v),Number.POSITIVE_INFINITY);if(l<f){const h=a.slice(0,l);return h==="http"||h==="https"||h==="mailto"?i(o):"#blocked-unsafe-url"}}return i(o)}function q(t){return t.replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`+([^`]*)`+/g,"$1").replace(/\$\$([^$]+)\$\$/g,"$1").replace(/\$([^$]+)\$/g,"$1").replace(/(\*\*\*|___|\*\*|__|~~|==|\*|_)/g,"").trim()}function de(t,e){const n=q(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-+|-+$/g,"")||"section",a=e.get(n)??0;return e.set(n,a+1),a===0?n:`${n}-${a+1}`}function me(t){const e=[],o=[];for(const n of t){const a={level:n.level,text:n.text,id:n.id,children:[]};for(;o.length>0&&o[o.length-1].level>=a.level;)o.pop();o.length===0?e.push(a):o[o.length-1].children.push(a),o.push(a)}return e}function oe(t){const o=t.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*$/gm," ").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[#>*`~|_-]/g," "),n=o.match(/[A-Za-z0-9]+(?:'[A-Za-z0-9]+)?/g)??[],a=o.match(/[\u4E00-\u9FFF\u3400-\u4DBF\u3040-\u30FF\uAC00-\uD7AF]/g)??[];return n.length+a.length}function ne(t){const e=H(t),o=e.split(`
`),n={frontmatter:{raw:{}},body:e};if(o.length<3||!/^---\s*$/.test(o[0]))return n;let a=-1;for(let h=1;h<o.length;h+=1)if(/^(---|\.\.\.)\s*$/.test(o[h])){a=h;break}if(a===-1)return n;const l=o.slice(1,a),d={};let p=0;for(const h of l){const v=h.trim();if(!v||v.startsWith("#"))continue;const k=v.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);if(!k)return n;const m=k[1].toLowerCase();let r=k[2].trim();(r.startsWith('"')&&r.endsWith('"')&&r.length>=2||r.startsWith("'")&&r.endsWith("'")&&r.length>=2)&&(r=r.slice(1,-1)),d[m]=r,p+=1}if(p===0)return n;const s={raw:d,title:d.title||void 0,author:d.author||void 0,date:d.date||void 0,subtitle:d.subtitle||void 0,theme:M(d.theme)?d.theme:void 0},f=o.slice(a+1).join(`
`).replace(/^\n+/,"");return{frontmatter:s,body:f}}function Z(t){let e=t;return e=e.replace(/\*\*\*([^*\n]+?)\*\*\*/g,"<strong><em>$1</em></strong>"),e=e.replace(/\*\*([^*\n]+?)\*\*/g,"<strong>$1</strong>"),e=e.replace(new RegExp("(?<![\\w])__([^_\\n]+?)__(?![\\w])","g"),"<strong>$1</strong>"),e=e.replace(/\*([^*\n]+?)\*/g,"<em>$1</em>"),e=e.replace(new RegExp("(?<![\\w])_([^_\\n]+?)_(?![\\w])","g"),"<em>$1</em>"),e=e.replace(/~~([^~\n]+?)~~/g,"<del>$1</del>"),e=e.replace(/==([^=\n]+?)==/g,'<mark class="ml-mark">$1</mark>'),e}function B(t){const e=[],o=d=>{const p=e.length;return e.push(d),`@@MLTOK${p}@@`};let n=t;n=n.replace(/``([^`\n]+?)``/g,(d,p)=>o(`<code class="ml-inline-code">${i(p.trim())}</code>`)),n=n.replace(/`([^`\n]+?)`/g,(d,p)=>o(`<code class="ml-inline-code">${i(p)}</code>`)),n=n.replace(/\$\$([^\n$]+?)\$\$/g,(d,p)=>o(`<span class="ml-math-inline ml-math-display" role="math">${i(p.trim())}</span>`)),n=n.replace(/(^|[^\\$])\$([^\s$](?:[^$\n]*?[^\s$])?)\$(?!\d)/g,(d,p,s)=>s.trim()?`${p}${o(`<span class="ml-math-inline" role="math">${i(s)}</span>`)}`:d),n=n.replace(/!\[([^\]]*)\]\(([^)\n]+)\)/g,(d,p,s)=>{const f=K(s,!0);return o(f==="#blocked-unsafe-url"?`<span class="ml-link-blocked" data-blocked="true">[Blocked image: ${i(p||"image")}]</span>`:`<img class="ml-img" src="${f}" alt="${i(p)}" loading="lazy" />`)}),n=n.replace(/\[([^\]]+)\]\(([^)\n]+)\)/g,(d,p,s)=>{const f=K(s,!1),h=Z(i(p));if(f==="#blocked-unsafe-url")return o(`<a class="ml-link ml-link-blocked" href="#blocked-unsafe-url" data-blocked="true" rel="noopener noreferrer">${h}</a>`);const k=/^https?:\/\//i.test(f)?' target="_blank" rel="noopener noreferrer"':"";return o(`<a class="ml-link" href="${f}"${k}>${h}</a>`)}),n=i(n),n=Z(n);let a="",l=0;for(;n!==a&&l<5;)a=n,n=n.replace(/@@MLTOK(\d+)@@/g,(d,p)=>{const s=Number.parseInt(p,10);return e[s]??""}),l+=1;return n}function F(t){const e=[];let o="",n=!1;for(let l=0;l<t.length;l+=1){const d=t[l];if(n){o+=d,n=!1;continue}if(d==="\\"&&l+1<t.length&&t[l+1]==="|"){n=!0;continue}d==="|"?(e.push(o.trim()),o=""):o+=d}e.push(o.trim());const a=t.trim();return a.startsWith("|")&&e.length>0&&e[0]===""&&e.shift(),a.endsWith("|")&&e.length>0&&e[e.length-1]===""&&e.pop(),e}function le(t){if(!t.includes("|")&&!t.includes("-"))return null;const e=F(t);if(e.length===0)return null;const o=[];for(const n of e){if(!/^:?-{3,}:?$/.test(n))return null;const a=n.startsWith(":"),l=n.endsWith(":");a&&l?o.push("center"):l?o.push("right"):a?o.push("left"):o.push(null)}return o}function O(t){return/^ {0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/.test(t)}function z(t){const e=t.match(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/);if(!e)return null;const o=e[1],a=e[2].trim().split(/\s+/)[0]||"text";return{char:o[0],length:o.length,lang:a}}function _(t){const e=t.match(/^(\s*)[-*+]\s+(.*)$/);if(e)return{indent:e[1].replace(/\t/g,"  ").length,ordered:!1,startNumber:1,content:e[2]};const o=t.match(/^(\s*)(\d+)\.\s+(.*)$/);return o?{indent:o[1].replace(/\t/g,"  ").length,ordered:!0,startNumber:Number.parseInt(o[2],10),content:o[3]}:null}function ue(t,e){const o=t[e];return!!(!o.trim()||z(o)||/^ {0,3}\$\$/.test(o)||/^ {0,3}#{1,6}\s+/.test(o)||O(o)||/^ {0,3}>/.test(o)||_(o)||o.includes("|")&&e+1<t.length&&le(t[e+1])!==null)}function ae(t,e,o,n){const a=t[e],l=a.ordered;let d=!1;const p=[];let s=e;for(;s<t.length;){const k=t[s];if(k.indent<o||k.indent>o||k.ordered!==l)break;let m="";if(s+1<t.length&&t[s+1].indent>o){const c=ae(t,s+1,t[s+1].indent,n);m=c.html,s=c.nextIndex}else s+=1;const r=l?null:k.content.match(/^\[([ xX])\]\s+(.*)$/);if(r){d=!0;const c=r[1].toLowerCase()==="x";n.taskCount+=1,c&&(n.completedTaskCount+=1),p.push(`<li class="ml-task-item${c?" is-checked":""}" data-checked="${c}"><input type="checkbox" class="ml-task-checkbox" disabled${c?" checked":""} aria-label="${c?"Completed task":"Pending task"}" /><span>${B(r[2])}</span>${m}</li>`)}else p.push(`<li>${B(k.content)}${m}</li>`)}const f=l?"ol":"ul",h=l&&a.startNumber!==1?` start="${a.startNumber}"`:"";return{html:`<${f} class="${d?"ml-list ml-task-list":"ml-list"}"${h}>${p.join("")}</${f}>`,nextIndex:s}}function j(t,e,o,n){var d,p;const a=[];let l=0;for(;l<t.length;){const s=t[l];if(!s.trim()){l+=1;continue}const f=z(s);if(f){const r=new RegExp(`^ {0,3}${f.char}{${f.length},}\\s*$`),c=[];for(l+=1;l<t.length&&!r.test(t[l]);)c.push(t[l]),l+=1;l<t.length&&(l+=1),n.codeBlockCount+=1;const g=i(f.lang.toLowerCase().replace(/[^a-z0-9_+-]/gi,"")||"text"),y=c.length,x=y===1?"1 line":`${y} lines`;a.push(`<div class="ml-code-block" data-lang="${g}" data-lines="${y}"><div class="ml-code-header"><span class="ml-code-lang">${g}</span><span class="ml-code-lines">${x}</span></div><pre><code class="language-${g}">${i(c.join(`
`))}</code></pre></div>`);continue}const h=s.match(/^ {0,3}\$\$(.+?)\$\$\s*$/);if(h){a.push(`<div class="ml-math-block" role="math">${i(h[1].trim())}</div>`),l+=1;continue}if(/^ {0,3}\$\$\s*$/.test(s)){const r=[];for(l+=1;l<t.length&&!/^ {0,3}\$\$\s*$/.test(t[l]);)r.push(t[l]),l+=1;l<t.length&&(l+=1),a.push(`<div class="ml-math-block" role="math">${i(r.join(`
`).trim())}</div>`);continue}const v=s.match(/^ {0,3}(#{1,6})\s+(.+?)(?:\s+#+\s*)?$/);if(v){const r=v[1].length,c=v[2].trim(),g=q(c),y=de(c,o);e.push({level:r,text:g,id:y}),n.headingCount+=1,a.push(`<h${r} id="${y}" class="ml-heading ml-h${r}"><a class="ml-anchor" href="#${y}" aria-hidden="true">#</a>${B(c)}</h${r}>`),l+=1;continue}if(O(s)){a.push('<hr class="ml-hr" />'),l+=1;continue}if(/^ {0,3}>/.test(s)){const r=[];for(;l<t.length&&/^ {0,3}>/.test(t[l]);)r.push(t[l].replace(/^ {0,3}>\s?/,"")),l+=1;const c=(d=r[0])==null?void 0:d.trim().match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s+(.*))?$/i);if(c){const g=c[1].toLowerCase(),y=U[g]??U.note,$=((p=c[2])==null?void 0:p.trim())||y.label,E=j(r.slice(1),e,o,n);n.calloutCount+=1,a.push(`<aside class="ml-callout ml-callout-${g}" data-callout="${g}"><div class="ml-callout-title"><span class="ml-callout-icon" aria-hidden="true">[${y.icon}]</span><span>${i($)}</span></div><div class="ml-callout-body">${E}</div></aside>`)}else{const g=j(r,e,o,n);a.push(`<blockquote class="ml-blockquote">${g}</blockquote>`)}continue}if(s.includes("|")&&l+1<t.length){const r=le(t[l+1]);if(r){const c=F(s),g=Math.max(c.length,r.length),y=[];for(l+=2;l<t.length;){const b=t[l];if(!b.trim()||!b.includes("|")||z(b)||/^ {0,3}#{1,6}\s+/.test(b)||O(b))break;y.push(F(b)),l+=1}const x=b=>{const w=r[b];return w?` style="text-align:${w}"`:""},$=Array.from({length:g},(b,w)=>{const S=c[w]??"";return`<th${x(w)}>${B(S)}</th>`}).join(""),E=y.map(b=>`<tr>${Array.from({length:g},(S,T)=>{const C=b[T]??"";return`<td${x(T)}>${B(C)}</td>`}).join("")}</tr>`).join("");n.tableCount+=1,a.push(`<div class="ml-table-wrap"><table class="ml-table"><thead><tr>${$}</tr></thead><tbody>${E}</tbody></table></div>`);continue}}if(_(s)){const r=[];for(;l<t.length;){const g=_(t[l]);if(!g)break;r.push(g),l+=1}let c=0;for(;c<r.length;){const g=ae(r,c,r[c].indent,n);a.push(g.html),c=g.nextIndex}continue}const k=[];for(;l<t.length&&t[l].trim()&&(k.length===0||!ue(t,l));)k.push(t[l]),l+=1;const m=k.map((r,c)=>!(c===k.length-1)&&(/\s{2,}$/.test(r)||/\\$/.test(r))?`${B(r.replace(/(\s{2,}|\\)$/,""))}<br />`:B(r.trim())).join(" ");a.push(`<p class="ml-p">${m}</p>`)}return a.join(`
`)}function R(t){const e=H(t),o=e.split(`
`),n=[],a=new Map,l={headingCount:0,codeBlockCount:0,tableCount:0,calloutCount:0,taskCount:0,completedTaskCount:0},d=j(o,n,a,l),p=me(n),s=oe(e),f=e.length,h=Math.max(1,Math.ceil(s/220)),v={wordCount:s,charCount:f,headingCount:l.headingCount,codeBlockCount:l.codeBlockCount,tableCount:l.tableCount,calloutCount:l.calloutCount,taskCount:l.taskCount,completedTaskCount:l.completedTaskCount,readingTimeMinutes:h};return{html:d,headings:n,toc:p,metrics:v}}function pe(t){const o=H(t).split(`
`),n=[];let a=[],l=null,d=!1;for(const s of o){if(!d){if(l){new RegExp(`^ {0,3}${l.char}{${l.length},}\\s*$`).test(s)&&(l=null),a.push(s);continue}const f=s.match(/^ {0,3}(`{3,}|~{3,})[^\n]*$/);if(f){l={char:f[1][0],length:f[1].length},a.push(s);continue}}if(!l&&/^ {0,3}\$\$\s*$/.test(s)){d=!d,a.push(s);continue}if(!l&&!d&&/^\s*---\s*$/.test(s)){n.push(a.join(`
`).trim()),a=[];continue}a.push(s)}n.push(a.join(`
`).trim());const p=n.filter(s=>s.length>0);return p.length>0?p:[""]}function he(t){const e=H(t),o=e.split(`
`);let n=null,a=-1,l="";for(let f=0;f<o.length;f+=1){const h=o[f];if(n){new RegExp(`^ {0,3}${n.char}{${n.length},}\\s*$`).test(h)&&(n=null);continue}const v=h.match(/^ {0,3}(`{3,}|~{3,})[^\n]*$/);if(v){n={char:v[1][0],length:v[1].length};continue}const k=h.match(/^Notes?:\s*(.*)$/i);if(k){a=f,l=k[1].trim();break}}if(a===-1)return{contentMarkdown:e.trim(),notes:""};const d=o.slice(0,a).join(`
`).trim(),p=o.slice(a+1),s=[l,...p].join(`
`).trim();return{contentMarkdown:d,notes:s}}function fe(t,e,o){if(t.length>0&&t[0].text.trim())return t[0].text.trim();const n=e.split(`
`).map(a=>q(a.replace(/^[-*+>\s#]+/,""))).find(a=>a.length>0);return n?n.length>64?`${n.slice(0,61)}...`:n:`Slide ${o+1}`}function ge(t){const e=te(t.theme),o=i(t.title),n=i(t.author),a=i(t.date),l=i(t.subtitle),d=i(t.lang),p=t.slides.map((h,v)=>{const k=v===0&&(n||a||l)?`<div class="ml-slide-meta">${[l,n,a].filter(Boolean).map(r=>`<span>${r}</span>`).join('<span class="ml-dot">&middot;</span>')}</div>`:"",m=h.html.trim()||`<p class="ml-p ml-empty-slide">Slide ${v+1}</p>`;return`<section class="ml-slide${v===0?" is-active":""}" data-slide-index="${v}" aria-label="Slide ${v+1} of ${t.slides.length}" aria-hidden="${v===0?"false":"true"}">
  <div class="ml-slide-card">
    <div class="ml-content ml-slide-body">${P(m)}</div>
    ${k}
  </div>
</section>`}).join(`
`),s=t.slides.map((h,v)=>`<button type="button" class="ml-grid-card${v===0?" is-current":""}" data-jump-slide="${v}">
  <span class="ml-grid-num">${String(v+1).padStart(2,"0")}</span>
  <span class="ml-grid-title">${i(h.title)}</span>
  ${h.notes?'<span class="ml-grid-badge">Notes</span>':""}
</button>`).join(`
`),f=P(JSON.stringify(t.slides.map(h=>({title:h.title,notesHtml:h.notesHtml,hasNotes:h.notes.length>0}))));return`<!DOCTYPE html>
<html lang="${d}" data-theme="${t.theme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="generator" content="MarkdownLoom Deck & Doc Studio v1.0.0" />
  <title>${o}</title>
  <style>
    :root {
      ${e.cssVars}
    }
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: var(--ml-bg);
      color: var(--ml-text);
      font-family: var(--ml-font-body);
      overflow: hidden;
    }
    ${G()}
    .ml-deck-shell {
      display: flex;
      flex-direction: column;
      height: 100vh;
      width: 100vw;
      position: relative;
    }
    .ml-progress-track {
      height: 4px;
      width: 100%;
      background: var(--ml-surface-alt);
      flex-shrink: 0;
    }
    .ml-progress-fill {
      height: 100%;
      width: ${t.slides.length>0?(100/t.slides.length).toFixed(2):"100"}%;
      background: linear-gradient(90deg, var(--ml-accent), var(--ml-accent-2));
      transition: width 0.25s ease;
    }
    .ml-stage {
      flex: 1;
      min-height: 0;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(1rem, 3vw, 2.5rem);
    }
    .ml-slide {
      display: none;
      width: 100%;
      max-width: 1080px;
      max-height: 100%;
    }
    .ml-slide.is-active {
      display: flex;
      animation: mlFadeIn 0.22s ease;
    }
    @keyframes mlFadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .ml-slide-card {
      width: 100%;
      max-height: calc(100vh - 128px);
      overflow-y: auto;
      background: var(--ml-surface);
      border: 1px solid var(--ml-border);
      border-radius: var(--ml-radius);
      box-shadow: var(--ml-shadow);
      padding: clamp(1.5rem, 4vw, 3.25rem);
      font-size: clamp(1rem, 1.55vw, 1.24rem);
    }
    .ml-slide-meta {
      margin-top: 1.75rem;
      padding-top: 1rem;
      border-top: 1px solid var(--ml-border);
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
      font-size: 0.85em;
      color: var(--ml-muted);
    }
    .ml-dot { opacity: 0.55; }
    .ml-empty-slide { color: var(--ml-muted); text-align: center; }
    .ml-notes-drawer {
      display: none;
      max-height: 28vh;
      overflow-y: auto;
      background: var(--ml-surface-alt);
      border-top: 2px solid var(--ml-accent);
      padding: 0.9rem 1.4rem;
      flex-shrink: 0;
    }
    .ml-notes-drawer.is-open { display: block; }
    .ml-notes-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.45rem;
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--ml-accent);
    }
    .ml-notes-body { font-size: 0.92rem; }
    .ml-notes-empty { color: var(--ml-muted); margin: 0; font-style: italic; }
    .ml-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.65rem 1.25rem;
      background: var(--ml-surface);
      border-top: 1px solid var(--ml-border);
      flex-shrink: 0;
      font-size: 0.84rem;
    }
    .ml-toolbar-group {
      display: flex;
      align-items: center;
      gap: 0.45rem;
    }
    .ml-deck-title {
      font-weight: 600;
      color: var(--ml-heading);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 34vw;
    }
    .ml-btn {
      appearance: none;
      border: 1px solid var(--ml-border);
      background: var(--ml-surface-alt);
      color: var(--ml-text);
      padding: 0.36rem 0.72rem;
      border-radius: 7px;
      font-size: 0.8rem;
      font-family: inherit;
      cursor: pointer;
      transition: border-color 0.15s ease, background 0.15s ease;
    }
    .ml-btn:hover, .ml-btn.is-active {
      border-color: var(--ml-accent);
      color: var(--ml-heading);
      background: var(--ml-accent-soft);
    }
    .ml-counter {
      font-family: var(--ml-font-mono);
      color: var(--ml-muted);
      min-width: 4.5rem;
      text-align: center;
    }
    .ml-overview-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 50;
      background: rgba(2, 6, 23, 0.86);
      padding: 2rem;
      overflow-y: auto;
    }
    .ml-overview-modal.is-open { display: block; }
    .ml-overview-inner {
      max-width: 1080px;
      margin: 0 auto;
    }
    .ml-overview-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
      color: #f8fafc;
    }
    .ml-overview-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 0.9rem;
    }
    .ml-grid-card {
      text-align: left;
      background: var(--ml-surface);
      color: var(--ml-text);
      border: 1px solid var(--ml-border);
      border-radius: 10px;
      padding: 1rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      min-height: 112px;
    }
    .ml-grid-card:hover, .ml-grid-card.is-current {
      border-color: var(--ml-accent);
      box-shadow: 0 0 0 2px var(--ml-accent-soft);
    }
    .ml-grid-num {
      font-family: var(--ml-font-mono);
      font-size: 0.78rem;
      color: var(--ml-accent);
      font-weight: 700;
    }
    .ml-grid-title {
      font-weight: 600;
      color: var(--ml-heading);
      font-size: 0.94rem;
    }
    .ml-grid-badge {
      align-self: flex-start;
      margin-top: auto;
      font-size: 0.7rem;
      padding: 0.12rem 0.45rem;
      border-radius: 999px;
      background: var(--ml-accent-soft);
      color: var(--ml-accent);
    }
    @media (max-width: 680px) {
      .ml-deck-title { display: none; }
      .ml-toolbar { padding: 0.55rem 0.75rem; }
    }
    @media print {
      @page { size: landscape; margin: 14mm; }
      html, body {
        height: auto;
        overflow: visible;
        background: #ffffff !important;
        color: #111827 !important;
      }
      .ml-deck-shell { height: auto; display: block; }
      .ml-progress-track, .ml-toolbar, .ml-notes-drawer, .ml-overview-modal { display: none !important; }
      .ml-stage { display: block; padding: 0; }
      .ml-slide {
        display: block !important;
        max-width: none;
        page-break-after: always;
        break-after: page;
        margin-bottom: 16mm;
      }
      .ml-slide-card {
        max-height: none;
        box-shadow: none;
        border: 1px solid #cbd5e1;
        background: #ffffff !important;
        color: #111827 !important;
      }
    }
  </style>
</head>
<body>
  <div class="ml-deck-shell">
    <div class="ml-progress-track" aria-hidden="true">
      <div class="ml-progress-fill" id="mlProgress"></div>
    </div>
    <main class="ml-stage" id="mlStage">
      ${p}
    </main>
    ${t.includeSpeakerNotes?`<aside class="ml-notes-drawer" id="mlNotesDrawer" aria-label="Speaker notes">
      <div class="ml-notes-header">
        <span>Speaker Notes (S)</span>
        <button type="button" class="ml-btn" id="mlCloseNotes">Close</button>
      </div>
      <div class="ml-content ml-notes-body" id="mlNotesBody"></div>
    </aside>`:""}
    <footer class="ml-toolbar">
      <div class="ml-deck-title">${o}</div>
      <div class="ml-toolbar-group">
        <button type="button" class="ml-btn" id="mlPrev" aria-label="Previous slide">&larr; Prev</button>
        ${t.showSlideNumbers?`<span class="ml-counter" id="mlCounter">1 / ${t.slides.length}</span>`:""}
        <button type="button" class="ml-btn" id="mlNext" aria-label="Next slide">Next &rarr;</button>
      </div>
      <div class="ml-toolbar-group">
        ${t.includeSpeakerNotes?'<button type="button" class="ml-btn" id="mlToggleNotes" title="Toggle Speaker Notes (S)">Notes (S)</button>':""}
        <button type="button" class="ml-btn" id="mlToggleGrid" title="Slide Overview Grid (G)">Grid (G)</button>
        <button type="button" class="ml-btn" id="mlToggleFull" title="Toggle Fullscreen (F)">Fullscreen (F)</button>
      </div>
    </footer>
  </div>

  <div class="ml-overview-modal" id="mlOverview" role="dialog" aria-modal="true" aria-label="Slide overview">
    <div class="ml-overview-inner">
      <div class="ml-overview-top">
        <strong>Slide Overview (${t.slides.length})</strong>
        <button type="button" class="ml-btn" id="mlCloseGrid">Close (Esc)</button>
      </div>
      <div class="ml-overview-grid" id="mlOverviewGrid">
        ${s}
      </div>
    </div>
  </div>

  <script>
    (function () {
      var slides = Array.prototype.slice.call(document.querySelectorAll('.ml-slide'));
      var gridCards = Array.prototype.slice.call(document.querySelectorAll('.ml-grid-card'));
      var notesData = ${f};
      var total = slides.length;
      var current = 0;

      var progressEl = document.getElementById('mlProgress');
      var counterEl = document.getElementById('mlCounter');
      var notesDrawer = document.getElementById('mlNotesDrawer');
      var notesBody = document.getElementById('mlNotesBody');
      var toggleNotesBtn = document.getElementById('mlToggleNotes');
      var overviewEl = document.getElementById('mlOverview');
      var toggleGridBtn = document.getElementById('mlToggleGrid');

      function clamp(index) {
        if (total === 0) return 0;
        return Math.max(0, Math.min(total - 1, index));
      }

      function renderNotes(index) {
        if (!notesBody) return;
        var entry = notesData[index];
        if (entry && entry.hasNotes) {
          notesBody.innerHTML = entry.notesHtml;
        } else {
          notesBody.innerHTML = '<p class="ml-notes-empty">No speaker notes on this slide.</p>';
        }
      }

      function goTo(index, updateHash) {
        current = clamp(index);
        for (var i = 0; i < slides.length; i += 1) {
          var active = i === current;
          slides[i].classList.toggle('is-active', active);
          slides[i].setAttribute('aria-hidden', active ? 'false' : 'true');
        }
        for (var j = 0; j < gridCards.length; j += 1) {
          gridCards[j].classList.toggle('is-current', j === current);
        }
        if (progressEl && total > 0) {
          progressEl.style.width = (((current + 1) / total) * 100).toFixed(2) + '%';
        }
        if (counterEl) {
          counterEl.textContent = (current + 1) + ' / ' + total;
        }
        renderNotes(current);
        if (updateHash !== false && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#slide-' + (current + 1));
        }
      }

      function toggleNotes(force) {
        if (!notesDrawer) return;
        var open = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('is-open');
        notesDrawer.classList.toggle('is-open', open);
        if (toggleNotesBtn) toggleNotesBtn.classList.toggle('is-active', open);
      }

      function toggleGrid(force) {
        if (!overviewEl) return;
        var open = typeof force === 'boolean' ? force : !overviewEl.classList.contains('is-open');
        overviewEl.classList.toggle('is-open', open);
        if (toggleGridBtn) toggleGridBtn.classList.toggle('is-active', open);
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) {
          if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(function () {});
          }
        } else if (document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      }

      var prevBtn = document.getElementById('mlPrev');
      var nextBtn = document.getElementById('mlNext');
      var closeNotesBtn = document.getElementById('mlCloseNotes');
      var closeGridBtn = document.getElementById('mlCloseGrid');
      var fullBtn = document.getElementById('mlToggleFull');

      if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });
      if (toggleNotesBtn) toggleNotesBtn.addEventListener('click', function () { toggleNotes(); });
      if (closeNotesBtn) closeNotesBtn.addEventListener('click', function () { toggleNotes(false); });
      if (toggleGridBtn) toggleGridBtn.addEventListener('click', function () { toggleGrid(); });
      if (closeGridBtn) closeGridBtn.addEventListener('click', function () { toggleGrid(false); });
      if (fullBtn) fullBtn.addEventListener('click', toggleFullscreen);

      gridCards.forEach(function (card) {
        card.addEventListener('click', function () {
          var target = parseInt(card.getAttribute('data-jump-slide') || '0', 10);
          goTo(target);
          toggleGrid(false);
        });
      });

      document.addEventListener('keydown', function (event) {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        var key = event.key;
        if (key === 'ArrowRight' || key === 'PageDown' || key === ' ') {
          event.preventDefault();
          goTo(current + 1);
        } else if (key === 'ArrowLeft' || key === 'PageUp') {
          event.preventDefault();
          goTo(current - 1);
        } else if (key === 'Home') {
          event.preventDefault();
          goTo(0);
        } else if (key === 'End') {
          event.preventDefault();
          goTo(total - 1);
        } else if (key === 's' || key === 'S') {
          event.preventDefault();
          toggleNotes();
        } else if (key === 'g' || key === 'G' || key === 'o' || key === 'O') {
          event.preventDefault();
          toggleGrid();
        } else if (key === 'f' || key === 'F') {
          event.preventDefault();
          toggleFullscreen();
        } else if (key === 'Escape') {
          toggleGrid(false);
          toggleNotes(false);
        }
      });

      var touchStartX = null;
      document.addEventListener('touchstart', function (event) {
        if (event.touches && event.touches.length === 1) {
          touchStartX = event.touches[0].clientX;
        }
      }, { passive: true });
      document.addEventListener('touchend', function (event) {
        if (touchStartX === null || !event.changedTouches || event.changedTouches.length === 0) return;
        var dx = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 48) {
          goTo(dx < 0 ? current + 1 : current - 1);
        }
      }, { passive: true });

      var hashMatch = window.location.hash.match(/^#slide-(\\d+)$/);
      var initialIndex = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
      goTo(initialIndex, false);
    })();
  <\/script>
</body>
</html>`}function V(t,e={}){var y,x,$,E,b;const{frontmatter:o,body:n}=ne(t),l=pe(n).map((w,S)=>{const{contentMarkdown:T,notes:C}=he(w),L=R(T),D=C?R(C):null,A=fe(L.headings,T,S);return{index:S,title:A,rawMarkdown:w,html:L.html,notes:C,notesHtml:D?D.html:"",hasCode:L.metrics.codeBlockCount>0,hasTable:L.metrics.tableCount>0,wordCount:oe(T)}}),d=(e.theme&&M(e.theme)?e.theme:void 0)??o.theme??"neon-dark",p=((y=e.title)==null?void 0:y.trim())||o.title||((x=l[0])!=null&&x.title&&l[0].title!=="Slide 1"?l[0].title:"Untitled Presentation"),s=(($=e.author)==null?void 0:$.trim())||o.author||"",f=((E=e.date)==null?void 0:E.trim())||o.date||"",h=((b=e.subtitle)==null?void 0:b.trim())||o.subtitle||"",v=e.includeSpeakerNotes??!0,k=e.showSlideNumbers??!0,m=e.lang||"en",r=l.reduce((w,S)=>w+S.wordCount,0),c=l.filter(w=>w.notes.length>0).length,g=ge({title:p,author:s,date:f,subtitle:h,theme:d,slides:l,includeSpeakerNotes:v,showSlideNumbers:k,lang:m});return{title:p,author:s,date:f,subtitle:h,theme:d,frontmatter:o,slides:l,slideCount:l.length,totalWords:r,notesCount:c,standaloneHtml:g}}function W(t){return t.length===0?"":`<ol class="ml-toc-list">${t.map(o=>{const n=o.children.length>0?W(o.children):"";return`<li class="ml-toc-item ml-toc-l${o.level}"><a class="ml-toc-link" href="#${i(o.id)}">${i(o.text)}</a>${n}</li>`}).join("")}</ol>`}function be(t){const e=te(t.theme),o=i(t.title),n=i(t.author),a=i(t.date),l=i(t.subtitle),d=i(t.lang),p=t.includeToc&&t.tocHtml.length>0,s=[n?`<span>By ${n}</span>`:"",a?`<span>${a}</span>`:"",`<span>${t.readingTimeMinutes} min read</span>`,`<span>${t.wordCount} words</span>`,t.codeBlockCount>0?`<span>${t.codeBlockCount} code ${t.codeBlockCount===1?"block":"blocks"}</span>`:"",t.tableCount>0?`<span>${t.tableCount} ${t.tableCount===1?"table":"tables"}</span>`:""].filter(Boolean);return`<!DOCTYPE html>
<html lang="${d}" data-theme="${t.theme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="generator" content="MarkdownLoom Deck & Doc Studio v1.0.0" />
  <title>${o}</title>
  <style>
    :root {
      ${e.cssVars}
    }
    *, *::before, *::after { box-sizing: border-box; }
    html {
      scroll-behavior: smooth;
      background: var(--ml-bg);
      color: var(--ml-text);
      font-family: var(--ml-font-body);
    }
    body {
      margin: 0;
      padding: 0;
      background: var(--ml-bg);
      color: var(--ml-text);
      line-height: 1.72;
    }
    ${G()}
    .ml-doc-shell {
      max-width: ${p?"1160px":"860px"};
      margin: 0 auto;
      padding: 2rem clamp(1rem, 3vw, 2.25rem) 4rem;
      display: grid;
      grid-template-columns: ${p?"260px minmax(0, 1fr)":"minmax(0, 1fr)"};
      gap: 2rem;
      align-items: start;
    }
    .ml-doc-sidebar {
      position: sticky;
      top: 1.5rem;
      max-height: calc(100vh - 3rem);
      overflow-y: auto;
      background: var(--ml-surface);
      border: 1px solid var(--ml-border);
      border-radius: var(--ml-radius);
      padding: 1.1rem 1.15rem;
    }
    .ml-toc-heading {
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--ml-accent);
      margin: 0 0 0.7rem;
    }
    .ml-toc-list {
      list-style: none;
      margin: 0;
      padding-left: 0;
    }
    .ml-toc-list .ml-toc-list {
      padding-left: 0.9rem;
      margin-top: 0.25rem;
      border-left: 1px solid var(--ml-border);
    }
    .ml-toc-item { margin: 0.28rem 0; }
    .ml-toc-link {
      display: block;
      color: var(--ml-muted);
      text-decoration: none;
      font-size: 0.86rem;
      line-height: 1.4;
      padding: 0.16rem 0.35rem;
      border-radius: 5px;
      transition: color 0.15s ease, background 0.15s ease;
    }
    .ml-toc-link:hover, .ml-toc-link.is-active {
      color: var(--ml-heading);
      background: var(--ml-accent-soft);
    }
    .ml-doc-article {
      background: var(--ml-surface);
      border: 1px solid var(--ml-border);
      border-radius: var(--ml-radius);
      box-shadow: var(--ml-shadow);
      padding: clamp(1.5rem, 4vw, 3rem);
      min-width: 0;
    }
    .ml-doc-header {
      padding-bottom: 1.35rem;
      margin-bottom: 1.75rem;
      border-bottom: 1px solid var(--ml-border);
    }
    .ml-doc-header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .ml-doc-title {
      margin: 0;
      font-size: clamp(1.75rem, 3.2vw, 2.4rem);
      line-height: 1.2;
      color: var(--ml-heading);
      font-family: var(--ml-font-heading);
    }
    .ml-doc-subtitle {
      margin: 0.55rem 0 0;
      font-size: 1.05rem;
      color: var(--ml-muted);
    }
    .ml-doc-meta {
      margin-top: 1rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem 0.85rem;
      font-size: 0.84rem;
      color: var(--ml-muted);
      font-family: var(--ml-font-mono);
    }
    .ml-print-btn {
      appearance: none;
      border: 1px solid var(--ml-border);
      background: var(--ml-surface-alt);
      color: var(--ml-text);
      padding: 0.42rem 0.85rem;
      border-radius: 8px;
      font-size: 0.82rem;
      font-family: inherit;
      cursor: pointer;
      white-space: nowrap;
    }
    .ml-print-btn:hover {
      border-color: var(--ml-accent);
      color: var(--ml-heading);
      background: var(--ml-accent-soft);
    }
    .ml-mobile-toc {
      display: none;
      margin-bottom: 1.4rem;
      background: var(--ml-surface-alt);
      border: 1px solid var(--ml-border);
      border-radius: 10px;
      padding: 0.75rem 1rem;
    }
    .ml-mobile-toc summary {
      cursor: pointer;
      font-weight: 700;
      font-size: 0.86rem;
      color: var(--ml-accent);
    }
    .ml-doc-footer {
      margin-top: 2.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--ml-border);
      font-size: 0.8rem;
      color: var(--ml-muted);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    @media (max-width: 900px) {
      .ml-doc-shell { grid-template-columns: minmax(0, 1fr); }
      .ml-doc-sidebar { display: none; }
      .ml-mobile-toc { display: block; }
    }
    @media print {
      @page {
        size: A4;
        margin: 18mm 16mm;
      }
      html, body {
        background: #ffffff !important;
        color: #111827 !important;
        font-size: 10.5pt;
      }
      .ml-doc-shell {
        display: block;
        max-width: none;
        padding: 0;
      }
      .ml-doc-sidebar, .ml-mobile-toc, .ml-print-btn, .ml-anchor {
        display: none !important;
      }
      .ml-doc-article {
        border: none;
        box-shadow: none;
        padding: 0;
        background: #ffffff !important;
      }
      .ml-content, .ml-doc-title, .ml-content h1, .ml-content h2, .ml-content h3, .ml-content h4 {
        color: #111827 !important;
      }
      .ml-doc-subtitle, .ml-doc-meta, .ml-doc-footer {
        color: #4b5563 !important;
      }
      .ml-content h1, .ml-content h2, .ml-content h3, .ml-content h4 {
        break-after: avoid;
        page-break-after: avoid;
      }
      .ml-code-block, .ml-table-wrap, .ml-callout, .ml-blockquote, .ml-math-block {
        break-inside: avoid;
        page-break-inside: avoid;
      }
      .ml-code-block {
        background: #f8fafc !important;
        border: 1px solid #cbd5e1 !important;
      }
      .ml-code-header {
        background: #e2e8f0 !important;
        color: #334155 !important;
      }
      .ml-code-block pre {
        color: #0f172a !important;
        white-space: pre-wrap;
      }
      .ml-callout, .ml-blockquote, .ml-math-block {
        background: #f8fafc !important;
        border-color: #cbd5e1 !important;
      }
    }
  </style>
</head>
<body>
  <div class="ml-doc-shell">
    ${p?`<aside class="ml-doc-sidebar" aria-label="Table of Contents">
      <h2 class="ml-toc-heading">Table of Contents</h2>
      <nav>${t.tocHtml}</nav>
    </aside>`:""}
    <article class="ml-doc-article">
      <header class="ml-doc-header">
        <div class="ml-doc-header-top">
          <div>
            <h1 class="ml-doc-title">${o}</h1>
            ${l?`<p class="ml-doc-subtitle">${l}</p>`:""}
          </div>
          <button type="button" class="ml-print-btn" id="mlPrintBtn">Print / Save PDF</button>
        </div>
        <div class="ml-doc-meta">${s.join("")}</div>
      </header>
      ${p?`<details class="ml-mobile-toc">
        <summary>Table of Contents</summary>
        <nav>${t.tocHtml}</nav>
      </details>`:""}
      <main class="ml-content">
        ${P(t.bodyHtml)}
      </main>
      <footer class="ml-doc-footer">
        <span>Compiled locally with MarkdownLoom v1.0.0</span>
        <span>Zero-CDN Standalone HTML5 Document</span>
      </footer>
    </article>
  </div>
  <script>
    (function () {
      var printBtn = document.getElementById('mlPrintBtn');
      if (printBtn) {
        printBtn.addEventListener('click', function () {
          window.print();
        });
      }
      var links = Array.prototype.slice.call(document.querySelectorAll('.ml-doc-sidebar .ml-toc-link'));
      if (links.length === 0) return;
      var targets = links.map(function (link) {
        var id = (link.getAttribute('href') || '').slice(1);
        return { link: link, el: document.getElementById(id) };
      }).filter(function (item) { return Boolean(item.el); });

      function syncActive() {
        var active = targets[0];
        var threshold = 110;
        for (var i = 0; i < targets.length; i += 1) {
          if (targets[i].el.getBoundingClientRect().top <= threshold) {
            active = targets[i];
          }
        }
        targets.forEach(function (item) {
          item.link.classList.toggle('is-active', item === active);
        });
      }
      window.addEventListener('scroll', syncActive, { passive: true });
      syncActive();
    })();
  <\/script>
</body>
</html>`}function J(t,e={}){var c,g,y,x,$;const{frontmatter:o,body:n}=ne(t),a=R(n),l=(e.theme&&M(e.theme)?e.theme:void 0)??o.theme??"executive-light",d=(c=a.headings[0])==null?void 0:c.text,p=((g=e.title)==null?void 0:g.trim())||o.title||d||"Untitled Document",s=((y=e.author)==null?void 0:y.trim())||o.author||"",f=((x=e.date)==null?void 0:x.trim())||o.date||"",h=(($=e.subtitle)==null?void 0:$.trim())||o.subtitle||"",v=e.includeToc??!0,k=e.lang||"en",m=W(a.toc),r=be({title:p,author:s,date:f,subtitle:h,theme:l,bodyHtml:a.html,tocHtml:m,includeToc:v,wordCount:a.metrics.wordCount,readingTimeMinutes:a.metrics.readingTimeMinutes,codeBlockCount:a.metrics.codeBlockCount,tableCount:a.metrics.tableCount,lang:k});return{title:p,author:s,date:f,subtitle:h,theme:l,frontmatter:o,bodyHtml:a.html,headings:a.headings,toc:a.toc,metrics:a.metrics,standaloneHtml:r}}const re={appName:"MarkdownLoom",appBadge:"v1.0.0 · 100% Offline",appTagline:"Offline Markdown Deck & Doc Studio",modeDeck:"Slide Deck",modeDoc:"Tech Doc",themeLabel:"Theme",themeNeonDark:"Neon Dark",themeExecutiveLight:"Executive Light",themeAcademicSerif:"Academic Serif",themeTerminalMono:"Terminal Mono",sampleDeckBtn:"Deck Sample",sampleDocBtn:"RFC Sample",copyHtmlBtn:"Copy HTML",downloadHtmlBtn:"Download .html",privacyLink:"Privacy",langToggle:"繁體中文",editorTitle:"Markdown Source",previewDeckTitle:"Interactive Slide Preview",previewDocTitle:"Technical Document Preview",insertSlideBreak:"+ Slide ---",insertCallout:"+ Alert",insertTable:"+ Table",insertCode:"+ Code",insertNote:"+ Note:",statSlides:"{count} slides",statWords:"{count} words",statReadTime:"{minutes} min read",statCodeBlocks:"{count} code",statNotes:"{count} notes",slidePrev:"Prev",slideNext:"Next",slideCounter:"Slide {current} / {total}",speakerNotesTitle:"Speaker Notes",speakerNotesToggle:"Notes",speakerNotesEmpty:'No speaker notes for this slide. Add a "Note:" block at the bottom of a slide.',docTocTitle:"Contents",docTocEmpty:"Add # headings to generate a sticky Table of Contents.",docPrintHint:"Exported .html includes sticky TOC & @media print layout",deckShortcutsHint:"Exported deck keys: ←/→ Space · F Fullscreen · S Notes · G Grid",studioShortcutsHint:"Studio: Ctrl+Enter Download · Ctrl+Shift+C Copy · Alt+1/2 Mode",toastCopied:"Standalone HTML copied to clipboard ({kb} KB)",toastCopyFailed:"Clipboard copy unavailable — use Download .html instead",toastDownloaded:"Downloaded {filename} ({kb} KB)",toastSampleLoaded:"Loaded sample: {name}",toastModeSwitched:"Switched to {mode} mode",emptyEditorPlaceholder:"Write Markdown here... Use --- on its own line to separate slides, and Note: for speaker notes.",overviewGridTitle:"Slides",docMetricsBanner:"{words} words · {minutes} min read · {code} code blocks · {tables} tables"},ve={appName:"MarkdownLoom",appBadge:"v1.0.0 · 100% 離線",appTagline:"離線 Markdown 簡報與技術文件編譯器",modeDeck:"互動簡報",modeDoc:"技術文件",themeLabel:"主題",themeNeonDark:"霓虹深空",themeExecutiveLight:"商務白金",themeAcademicSerif:"學術典雅",themeTerminalMono:"終端駭客",sampleDeckBtn:"簡報範例",sampleDocBtn:"RFC 範例",copyHtmlBtn:"複製 HTML",downloadHtmlBtn:"下載 .html",privacyLink:"隱私權",langToggle:"EN",editorTitle:"Markdown 原始碼",previewDeckTitle:"互動簡報即時預覽",previewDocTitle:"技術文件即時預覽",insertSlideBreak:"+ 分頁 ---",insertCallout:"+ 提示框",insertTable:"+ 表格",insertCode:"+ 程式碼",insertNote:"+ 備忘稿",statSlides:"{count} 頁簡報",statWords:"{count} 字",statReadTime:"約 {minutes} 分鐘閱讀",statCodeBlocks:"{count} 段程式碼",statNotes:"{count} 則講稿",slidePrev:"上一頁",slideNext:"下一頁",slideCounter:"第 {current} / {total} 頁",speakerNotesTitle:"講者備忘稿",speakerNotesToggle:"講稿",speakerNotesEmpty:"此頁尚無講者備忘稿。可在投影片尾端加入「Note:」區塊。",docTocTitle:"目錄",docTocEmpty:"加入 # 標題即可自動產生固定側邊目錄。",docPrintHint:"匯出的 .html 內建固定目錄與 @media print 列印排版",deckShortcutsHint:"匯出簡報快速鍵：←/→ Space · F 全螢幕 · S 講稿 · G 總覽",studioShortcutsHint:"工作區快速鍵：Ctrl+Enter 下載 · Ctrl+Shift+C 複製 · Alt+1/2 切換模式",toastCopied:"已複製獨立單檔 HTML 至剪貼簿（{kb} KB）",toastCopyFailed:"無法存取剪貼簿，請改用「下載 .html」按鈕",toastDownloaded:"已下載 {filename}（{kb} KB）",toastSampleLoaded:"已載入範例：{name}",toastModeSwitched:"已切換至「{mode}」模式",emptyEditorPlaceholder:"在此輸入 Markdown… 使用單獨一行的 --- 分隔簡報頁，並以 Note: 撰寫講者備忘稿。",overviewGridTitle:"投影片列表",docMetricsBanner:"{words} 字 · 約 {minutes} 分鐘閱讀 · {code} 段程式碼 · {tables} 個表格"},X={en:re,zh_TW:ve};function u(t,e,o){let a=(X[t]??X.en)[e]??re[e]??e;if(o)for(const[l,d]of Object.entries(o))a=a.replace(new RegExp(`\\{${l}\\}`,"g"),String(d));return a}const ie=`---
title: MarkdownLoom Architecture Review
author: Nana Studio Engineering
date: 2026-12-24
theme: neon-dark
subtitle: Zero-CDN Offline Slide Decks & Technical Docs
---

# MarkdownLoom v1.0.0

Compile plain Markdown into **zero-CDN interactive HTML5 slide decks** and **print-ready technical documents** — 100% locally in your browser.

> [!TIP]
> Press \`S\` in exported decks for Speaker Notes, \`G\` for Overview Grid, and \`F\` for Fullscreen!

- [x] 100% Client-Side Offline Compiler
- [x] Zero External CDNs or Tracking Scripts
- [x] Four Built-in Visual Themes

Note:
Welcome to the MarkdownLoom walkthrough.
Highlight that the exported HTML file runs completely offline on any laptop without Wi-Fi or external libraries.

---

## Safe Slide Splitting & Code Fences

Slide boundaries use \`---\` on a standalone line, while **fenced code blocks safely ignore** internal \`---\` separators:

\`\`\`yaml
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: offline-deck-config
---
# This divider stays inside the code block!
\`\`\`

> [!IMPORTANT]
> Raw HTML tags and unsafe \`javascript:\` links are neutralized before rendering or export.

Note:
Demonstrate how YAML multi-document separators inside fenced blocks never accidentally break a slide.

---

## Compiler Performance & Metrics

| Compilation Stage | Complexity | Network Calls | Output Format |
| :--- | :---: | :---: | ---: |
| Markdown AST & Sanitizer | $O(n)$ | 0 | Safe HTML5 |
| Slide & Notes Splitter | $O(n)$ | 0 | Deck Bundle |
| Print Doc & Sticky TOC | $O(n)$ | 0 | Print HTML5 |

$$T_{\\text{compile}}(n) = c_1 n + c_2 \\quad \\text{with } 0 \\text{ CDN bytes}$$

Note:
Point out the GFM column alignments (left, center, right) and inline plus display math formatting.

---

## Four Built-in Themes & Instant Export

1. **Neon Dark** — obsidian canvas with luminous cyan accents
2. **Executive Light** — crisp white corporate editorial look
3. **Academic Serif** — warm parchment with classic serif typography
4. **Terminal Mono** — phosphor green console aesthetic

> [!NOTE]
> Use \`Ctrl+Enter\` to download a standalone \`.html\` artifact or \`Ctrl+Shift+C\` to copy it to your clipboard.

Note:
Wrap up by switching themes live in the studio toolbar and exporting the deck.
`,ke=`---
title: "RFC-016: Zero-CDN Offline Compilation Architecture"
author: Nana Studio Systems Team
date: 2026-12-24
theme: executive-light
subtitle: Deterministic Browser-Side Markdown-to-HTML5 Pipeline
---

# Executive Summary

This RFC specifies the client-side architecture for **MarkdownLoom**, a zero-dependency compiler that turns Markdown sources into self-contained interactive HTML5 presentations and print-clean technical specifications.

> [!NOTE]
> Every compiled artifact embeds its theme variables, typography rules, and interactive controller directly inside a single \`.html\` file so air-gapped teams can share and archive outputs indefinitely.

## Design Goals

1. **Zero Network Footprint**: No remote fonts, CDN scripts, or analytics beacons.
2. **Defense-in-Depth Sanitization**: Escape raw HTML and block unsafe URL protocols (\`javascript:\`, \`vbscript:\`, \`data:text/html\`).
3. **Deterministic Print Output**: Dedicated \`@media print\` and \`@page\` pagination rules with clean heading and code block breaks.

### Non-Goals

- Real-time multi-user cloud synchronization.
- Executing arbitrary user-authored \`<script>\` tags embedded in Markdown.

## Architecture Overview

### Parsing Pipeline

\`\`\`ts
export function compilePipeline(source: string): string {
  const { frontmatter, body } = parseFrontmatter(source);
  const parsed = parseMarkdown(body);
  return renderStandaloneHtml(frontmatter, parsed);
}
\`\`\`

> [!WARNING]
> Always escape \`<\/script>\` sequences inside serialized deck payloads so code examples containing script tags never prematurely close the runtime controller.

### Complexity Model

For an input document of length $n$ characters and $h$ headings, parsing and TOC construction complete in linear time:

$$T(n, h) = O(n + h)$$

## Verification Matrix

| Subsystem | Verification Target | Alignment | Status |
| :--- | :--- | :---: | ---: |
| Parser | XSS & URL scheme guard | Center | Pass |
| Deck Compiler | Fence-safe \`---\` split & \`Note:\` | Center | Pass |
| Doc Compiler | Sticky TOC & \`@media print\` | Center | Pass |
| SEO Build | Meta lengths & canonical URLs | Center | Pass |

> [!CAUTION]
> Never embed API keys, private tokens, or environment secrets into exported HTML files intended for public sharing.

## Rollout Checklist

- [x] Implement zero-dependency Markdown parser with GFM tables and GitHub alerts
- [x] Implement 4-theme standalone Deck & Technical Doc compilers
- [x] Verify bilingual EN / zh_TW UI string parity
- [ ] Share exported RFC with engineering reviewers
`,se="markdownloom_studio_state_v1",ye={"neon-dark":"themeNeonDark","executive-light":"themeExecutiveLight","academic-serif":"themeAcademicSerif","terminal-mono":"themeTerminalMono"};function Y(t,e){return`${t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"markdownloom-export"}-${e}.html`}function we(){const t={markdown:ie,mode:"deck",theme:"neon-dark",locale:"en",activeSlideIndex:0,notesOpen:!0};try{const e=window.localStorage.getItem(se);if(!e)return t;const o=JSON.parse(e);return{markdown:typeof o.markdown=="string"&&o.markdown.length>0?o.markdown:t.markdown,mode:o.mode==="doc"?"doc":"deck",theme:M(o.theme)?o.theme:t.theme,locale:o.locale==="zh_TW"?"zh_TW":"en",activeSlideIndex:typeof o.activeSlideIndex=="number"?Math.max(0,o.activeSlideIndex):0,notesOpen:typeof o.notesOpen=="boolean"?o.notesOpen:!0}}catch{return t}}function N(t){try{window.localStorage.setItem(se,JSON.stringify(t))}catch{}}function xe(){const t=document.getElementById("ml-preview-content-style");if(t instanceof HTMLStyleElement)return t;const e=document.createElement("style");return e.id="ml-preview-content-style",e.textContent=G(),document.head.appendChild(e),e}function $e(t){xe();const e=we();let o=null,n=null,a=null;function l(m,r=!1){const c=t.querySelector("#mlToast");c&&(c.textContent=m,c.classList.toggle("is-error",r),c.classList.add("is-visible"),a!==null&&window.clearTimeout(a),a=window.setTimeout(()=>{c.classList.remove("is-visible")},3200))}function d(){if(e.mode==="deck"){const r=o??V(e.markdown,{theme:e.theme,lang:e.locale});return{html:r.standaloneHtml,filename:Y(r.title,"deck")}}const m=n??J(e.markdown,{theme:e.theme,lang:e.locale});return{html:m.standaloneHtml,filename:Y(m.title,"doc")}}function p(){const{html:m,filename:r}=d(),c=new Blob([m],{type:"text/html;charset=utf-8"}),g=URL.createObjectURL(c),y=document.createElement("a");y.href=g,y.download=r,document.body.appendChild(y),y.click(),y.remove(),window.setTimeout(()=>URL.revokeObjectURL(g),1e3);const x=(c.size/1024).toFixed(1);l(u(e.locale,"toastDownloaded",{filename:r,kb:x}))}async function s(){const{html:m}=d();try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(m);else{const c=document.createElement("textarea");c.value=m,c.style.position="fixed",c.style.opacity="0",document.body.appendChild(c),c.select();const g=document.execCommand("copy");if(c.remove(),!g)throw new Error("execCommand copy failed")}const r=(new Blob([m]).size/1024).toFixed(1);l(u(e.locale,"toastCopied",{kb:r}))}catch{l(u(e.locale,"toastCopyFailed"),!0)}}function f(m){const r=t.querySelector("#mlEditor");if(!r)return;const c=r.selectionStart,g=r.selectionEnd,y=r.value,x=y.slice(0,c)+m+y.slice(g);r.value=x,e.markdown=x;const $=c+m.length;r.focus(),r.setSelectionRange($,$),N(e),v()}function h(){var x,$,E;const m=t.querySelector("#mlPreviewBody"),r=t.querySelector("#mlEditorStats"),c=t.querySelector("#mlPreviewHeading"),g=t.querySelector("#mlPreviewHint");if(!m||!r||!c||!g)return;const y=I[e.theme];if(e.mode==="deck"){o=V(e.markdown,{theme:e.theme,lang:e.locale}),n=null,e.activeSlideIndex>=o.slideCount&&(e.activeSlideIndex=Math.max(0,o.slideCount-1));const b=o.slides[e.activeSlideIndex];c.textContent=u(e.locale,"previewDeckTitle"),g.textContent=u(e.locale,"deckShortcutsHint"),r.innerHTML=[`<span>${i(u(e.locale,"statSlides",{count:o.slideCount}))}</span>`,`<span>${i(u(e.locale,"statWords",{count:o.totalWords}))}</span>`,`<span>${i(u(e.locale,"statNotes",{count:o.notesCount}))}</span>`].join("");const w=o.slides.map((T,C)=>`<button type="button" class="studio-slide-pill${C===e.activeSlideIndex?" is-active":""}" data-slide-jump="${C}" title="${i(T.title)}">${C+1}</button>`).join(""),S=b.notes?b.notesHtml:`<p class="studio-notes-empty">${i(u(e.locale,"speakerNotesEmpty"))}</p>`;m.innerHTML=`
        <div class="deck-preview-wrap" style="${y.cssVars}">
          <div class="deck-preview-controls">
            <div class="deck-nav-group">
              <button type="button" class="studio-btn studio-btn-sm" id="mlSlidePrev" ${e.activeSlideIndex===0?"disabled":""}>&larr; ${i(u(e.locale,"slidePrev"))}</button>
              <span class="deck-counter">${i(u(e.locale,"slideCounter",{current:e.activeSlideIndex+1,total:o.slideCount}))}</span>
              <button type="button" class="studio-btn studio-btn-sm" id="mlSlideNext" ${e.activeSlideIndex>=o.slideCount-1?"disabled":""}>${i(u(e.locale,"slideNext"))} &rarr;</button>
            </div>
            <button type="button" class="studio-btn studio-btn-sm${e.notesOpen?" is-active":""}" id="mlPreviewNotesToggle">${i(u(e.locale,"speakerNotesToggle"))}</button>
          </div>

          <div class="deck-slide-pills" aria-label="${i(u(e.locale,"overviewGridTitle"))}">${w}</div>

          <div class="deck-stage-frame">
            <div class="deck-stage-card">
              <div class="ml-content">${b.html||`<p class="ml-p">${i(b.title)}</p>`}</div>
            </div>
          </div>

          ${e.notesOpen?`<section class="deck-notes-panel" aria-label="${i(u(e.locale,"speakerNotesTitle"))}">
            <div class="deck-notes-label">${i(u(e.locale,"speakerNotesTitle"))}</div>
            <div class="ml-content deck-notes-content">${S}</div>
          </section>`:""}
        </div>
      `,(x=m.querySelector("#mlSlidePrev"))==null||x.addEventListener("click",()=>{e.activeSlideIndex>0&&(e.activeSlideIndex-=1,N(e),h())}),($=m.querySelector("#mlSlideNext"))==null||$.addEventListener("click",()=>{o&&e.activeSlideIndex<o.slideCount-1&&(e.activeSlideIndex+=1,N(e),h())}),(E=m.querySelector("#mlPreviewNotesToggle"))==null||E.addEventListener("click",()=>{e.notesOpen=!e.notesOpen,N(e),h()}),m.querySelectorAll("[data-slide-jump]").forEach(T=>{T.addEventListener("click",()=>{const C=Number.parseInt(T.dataset.slideJump??"0",10);e.activeSlideIndex=Number.isFinite(C)?C:0,N(e),h()})})}else{n=J(e.markdown,{theme:e.theme,lang:e.locale}),o=null,c.textContent=u(e.locale,"previewDocTitle"),g.textContent=u(e.locale,"docPrintHint"),r.innerHTML=[`<span>${i(u(e.locale,"statWords",{count:n.metrics.wordCount}))}</span>`,`<span>${i(u(e.locale,"statReadTime",{minutes:n.metrics.readingTimeMinutes}))}</span>`,`<span>${i(u(e.locale,"statCodeBlocks",{count:n.metrics.codeBlockCount}))}</span>`].join("");const b=W(n.toc),w=u(e.locale,"docMetricsBanner",{words:n.metrics.wordCount,minutes:n.metrics.readingTimeMinutes,code:n.metrics.codeBlockCount,tables:n.metrics.tableCount});m.innerHTML=`
        <div class="doc-preview-wrap" style="${y.cssVars}">
          <aside class="doc-preview-toc">
            <div class="doc-preview-toc-title">${i(u(e.locale,"docTocTitle"))}</div>
            ${b||`<p class="doc-toc-empty">${i(u(e.locale,"docTocEmpty"))}</p>`}
          </aside>
          <article class="doc-preview-article" id="mlDocArticle">
            <header class="doc-preview-header">
              <h1>${i(n.title)}</h1>
              ${n.subtitle?`<p class="doc-preview-subtitle">${i(n.subtitle)}</p>`:""}
              <div class="doc-preview-meta">
                ${n.author?`<span>${i(n.author)}</span>`:""}
                ${n.date?`<span>${i(n.date)}</span>`:""}
                <span>${i(w)}</span>
              </div>
            </header>
            <div class="ml-content">${n.bodyHtml}</div>
          </article>
        </div>
      `,m.querySelectorAll('.doc-preview-toc a[href^="#"]').forEach(S=>{S.addEventListener("click",T=>{var D;T.preventDefault();const C=(D=S.getAttribute("href"))==null?void 0:D.slice(1);if(!C)return;const L=Array.from(m.querySelectorAll("[id]")).find(A=>A.id===C);L==null||L.scrollIntoView({behavior:"smooth",block:"start"})})})}}function v(){h()}function k(){var g,y,x,$,E;document.documentElement.lang=e.locale==="zh_TW"?"zh-Hant":"en";const m=ee.map(b=>{const w=I[b],S=u(e.locale,ye[b]);return`<button type="button" class="theme-chip${e.theme===b?" is-active":""}" data-theme-id="${b}" title="${i(e.locale==="zh_TW"?w.descriptionZh:w.descriptionEn)}">
        <span class="theme-swatch" style="background:${w.swatchBg};border-color:${w.swatchAccent}"><span class="theme-swatch-dot" style="background:${w.swatchAccent}"></span></span>
        <span>${i(S)}</span>
      </button>`}).join("");t.innerHTML=`
      <div class="studio-shell">
        <header class="studio-topbar">
          <div class="studio-brand">
            <img class="studio-logo" src="./icon.svg" alt="MarkdownLoom logo" width="32" height="32" />
            <div>
              <div class="studio-brand-row">
                <span class="studio-brand-name">${i(u(e.locale,"appName"))}</span>
                <span class="studio-badge">${i(u(e.locale,"appBadge"))}</span>
              </div>
              <div class="studio-tagline">${i(u(e.locale,"appTagline"))}</div>
            </div>
          </div>

          <div class="studio-mode-switch" role="tablist" aria-label="Compilation mode">
            <button type="button" role="tab" aria-selected="${e.mode==="deck"}" class="studio-tab${e.mode==="deck"?" is-active":""}" data-mode="deck">${i(u(e.locale,"modeDeck"))} <kbd>Alt+1</kbd></button>
            <button type="button" role="tab" aria-selected="${e.mode==="doc"}" class="studio-tab${e.mode==="doc"?" is-active":""}" data-mode="doc">${i(u(e.locale,"modeDoc"))} <kbd>Alt+2</kbd></button>
          </div>

          <div class="studio-actions">
            <button type="button" class="studio-btn" id="mlLoadDeckSample">${i(u(e.locale,"sampleDeckBtn"))}</button>
            <button type="button" class="studio-btn" id="mlLoadDocSample">${i(u(e.locale,"sampleDocBtn"))}</button>
            <button type="button" class="studio-btn" id="mlCopyHtml">${i(u(e.locale,"copyHtmlBtn"))}</button>
            <button type="button" class="studio-btn studio-btn-primary" id="mlDownloadHtml">${i(u(e.locale,"downloadHtmlBtn"))}</button>
            <button type="button" class="studio-btn studio-btn-ghost" id="mlLangToggle">${i(u(e.locale,"langToggle"))}</button>
            <a class="studio-privacy-link" href="./privacy.html">${i(u(e.locale,"privacyLink"))}</a>
          </div>
        </header>

        <div class="studio-theme-bar">
          <span class="studio-theme-label">${i(u(e.locale,"themeLabel"))}:</span>
          <div class="studio-theme-list">${m}</div>
          <span class="studio-shortcuts-hint">${i(u(e.locale,"studioShortcutsHint"))}</span>
        </div>

        <main class="studio-workspace">
          <section class="studio-pane studio-editor-pane" aria-label="${i(u(e.locale,"editorTitle"))}">
            <div class="pane-header">
              <div class="pane-title-group">
                <h2>${i(u(e.locale,"editorTitle"))}</h2>
                <div class="pane-stats" id="mlEditorStats"></div>
              </div>
              <div class="snippet-bar">
                <button type="button" class="snippet-btn" data-snippet="slide">${i(u(e.locale,"insertSlideBreak"))}</button>
                <button type="button" class="snippet-btn" data-snippet="callout">${i(u(e.locale,"insertCallout"))}</button>
                <button type="button" class="snippet-btn" data-snippet="table">${i(u(e.locale,"insertTable"))}</button>
                <button type="button" class="snippet-btn" data-snippet="code">${i(u(e.locale,"insertCode"))}</button>
                <button type="button" class="snippet-btn" data-snippet="note">${i(u(e.locale,"insertNote"))}</button>
              </div>
            </div>
            <textarea id="mlEditor" class="studio-textarea" spellcheck="false" placeholder="${i(u(e.locale,"emptyEditorPlaceholder"))}"></textarea>
          </section>

          <section class="studio-pane studio-preview-pane" aria-label="Live preview">
            <div class="pane-header">
              <h2 id="mlPreviewHeading"></h2>
              <span class="pane-hint" id="mlPreviewHint"></span>
            </div>
            <div class="studio-preview-body" id="mlPreviewBody"></div>
          </section>
        </main>

        <div class="studio-toast" id="mlToast" role="status" aria-live="polite"></div>
      </div>
    `;const r=t.querySelector("#mlEditor");r&&(r.value=e.markdown,r.addEventListener("input",()=>{e.markdown=r.value,N(e),v()}),r.addEventListener("keydown",b=>{b.key==="Tab"&&(b.preventDefault(),f("  "))})),t.querySelectorAll("[data-mode]").forEach(b=>{b.addEventListener("click",()=>{const w=b.dataset.mode==="doc"?"doc":"deck";e.mode!==w&&(e.mode=w,N(e),k(),l(u(e.locale,"toastModeSwitched",{mode:u(e.locale,w==="deck"?"modeDeck":"modeDoc")})))})}),t.querySelectorAll("[data-theme-id]").forEach(b=>{b.addEventListener("click",()=>{const w=b.dataset.themeId;M(w)&&e.theme!==w&&(e.theme=w,N(e),k())})}),(g=t.querySelector("#mlLoadDeckSample"))==null||g.addEventListener("click",()=>{e.markdown=ie,e.mode="deck",e.theme="neon-dark",e.activeSlideIndex=0,N(e),k(),l(u(e.locale,"toastSampleLoaded",{name:u(e.locale,"sampleDeckBtn")}))}),(y=t.querySelector("#mlLoadDocSample"))==null||y.addEventListener("click",()=>{e.markdown=ke,e.mode="doc",e.theme="executive-light",N(e),k(),l(u(e.locale,"toastSampleLoaded",{name:u(e.locale,"sampleDocBtn")}))}),(x=t.querySelector("#mlCopyHtml"))==null||x.addEventListener("click",()=>{s()}),($=t.querySelector("#mlDownloadHtml"))==null||$.addEventListener("click",()=>{p()}),(E=t.querySelector("#mlLangToggle"))==null||E.addEventListener("click",()=>{e.locale=e.locale==="en"?"zh_TW":"en",N(e),k()});const c={slide:`

---

## New Slide Title

- Key takeaway

Note:
Speaker reminder for this slide.
`,callout:`
> [!TIP]
> Highlight key insight or architecture trade-off here.
`,table:`
| Column A | Column B | Metric |
| :--- | :---: | ---: |
| Item 1 | Ready | 100% |
`,code:"\n```ts\nexport function hello(name: string): string {\n  return `Hello, ${name}`;\n}\n```\n",note:`
Note:
Add speaker talking points here.
`};t.querySelectorAll("[data-snippet]").forEach(b=>{b.addEventListener("click",()=>{const w=b.dataset.snippet??"";c[w]&&f(c[w])})}),h()}window.addEventListener("keydown",m=>{const r=m.ctrlKey||m.metaKey;if(r&&m.key==="Enter"){m.preventDefault(),p();return}if(r&&m.shiftKey&&m.key.toLowerCase()==="c"){m.preventDefault(),s();return}if(m.altKey&&m.key==="1"){m.preventDefault(),e.mode!=="deck"&&(e.mode="deck",N(e),k());return}m.altKey&&m.key==="2"&&(m.preventDefault(),e.mode!=="doc"&&(e.mode="doc",N(e),k()))}),k()}const Q=document.getElementById("app");Q&&$e(Q);
