(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();const Ee=1024*1024,Ut=["node_modules/",".git/",".svn/",".hg/","dist/","build/","out/",".next/",".nuxt/",".svelte-kit/",".turbo/",".cache/","coverage/","__pycache__/",".pytest_cache/",".mypy_cache/",".ruff_cache/",".venv/","venv/","target/","bin/","obj/",".idea/",".vscode/",".DS_Store","Thumbs.db","*.min.js","*.min.css","*.map"],Zt=["package-lock.json","yarn.lock","pnpm-lock.yaml","bun.lockb","bun.lock","Cargo.lock","poetry.lock","Pipfile.lock","Gemfile.lock","composer.lock","go.sum","flake.lock","packages.lock.json"],Gt=[".env",".env.*","*.env"],Kt=new Set(["png","jpg","jpeg","gif","webp","ico","bmp","tiff","tif","avif","heic","svgz","pdf","zip","tar","gz","tgz","bz2","xz","7z","rar","zst","exe","dll","so","dylib","bin","wasm","pyc","pyo","class","jar","war","ear","o","a","lib","pdb","mp3","mp4","m4a","wav","ogg","flac","aac","mov","avi","mkv","webm","wmv","ttf","otf","woff","woff2","eot","sqlite","sqlite3","db","mdb","psd","ai","sketch","fig","blend","fbx","glb","gltf","doc","docx","xls","xlsx","ppt","pptx","odt","ods","odp","parquet","arrow","feather","npy","npz","pt","pth","onnx","safetensors","h5","ckpt","pb","dmg","iso","img","deb","rpm","msi","apk","ipa"]);function Ht(){return{useDefaultIgnores:!0,customPatterns:"",excludeEnvFiles:!0,excludeBinaries:!0,excludeLockfiles:!0,maxFileSizeBytes:Ee}}function Y(t){let e=t.replace(/\\/g,"/").trim();for(;e.startsWith("./");)e=e.slice(2);for(;e.startsWith("/");)e=e.slice(1);return e=e.replace(/\/{2,}/g,"/"),e.length>1&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function St(t){const e=Y(t),n=e.lastIndexOf("/"),s=n>=0?e.slice(n+1):e,r=s.lastIndexOf(".");return r<=0?"":s.slice(r+1).toLowerCase()}function Je(t){const e=St(t);return e!==""&&Kt.has(e)}function wt(t){const e=Math.min(t.length,8192);if(e===0)return!1;let n=0;for(let s=0;s<e;s++){const r=t[s];if(r===0)return!0;(r<9||r>13&&r<32)&&n++}return n/e>.1}function Xe(t){const e=Y(t).toLowerCase(),n=e.slice(e.lastIndexOf("/")+1);if(n==="dockerfile"||n==="makefile")return"shell";switch(St(e)){case"ts":case"tsx":case"mts":case"cts":return"typescript";case"js":case"jsx":case"mjs":case"cjs":return"javascript";case"py":case"pyi":case"pyw":return"python";case"go":return"go";case"rs":return"rust";case"cs":case"csx":return"csharp";case"json":case"jsonc":return"json";case"md":case"mdx":case"markdown":return"markdown";case"html":case"htm":case"xml":case"svg":return"html";case"css":case"scss":case"sass":case"less":return"css";case"yml":case"yaml":case"toml":return"yaml";case"sh":case"bash":case"zsh":case"ps1":case"bat":case"cmd":return"shell";default:return"text"}}function Vt(t){let e=t.length;for(;e>0&&t[e-1]===" ";){let n=0,s=e-2;for(;s>=0&&t[s]==="\\";)n++,s--;if(n%2===1)break;e--}return t.slice(0,e)}function Yt(t){let e="",n=0;for(;n<t.length;){const s=t[n];if(s==="\\"&&n+1<t.length){e+=at(t[n+1]),n+=2;continue}if(s==="*"){if(t[n+1]==="*"){if(t[n+2]==="/"){e+="(?:.*/)?",n+=3;continue}if(n>0&&t[n-1]==="/"&&n+2===t.length){e+=".*",n+=2;continue}e+=".*",n+=2;continue}e+="[^/]*",n++;continue}if(s==="?"){e+="[^/]",n++;continue}if(s==="["){const r=t.indexOf("]",n+1);if(r>n+1){let i=t.slice(n+1,r);i.startsWith("!")&&(i="^"+i.slice(1)),e+=`[${i}]`,n=r+1;continue}}e+=at(s),n++}return e}function at(t){return/[.*+?^${}()|[\]\\]/.test(t)?`\\${t}`:t}function Qt(t){const e=t.replace(/\r$/,""),n=Vt(e);if(n===""||n.startsWith("#"))return null;let s=n,r=!1;if(s.startsWith("!")?(r=!0,s=s.slice(1)):(s.startsWith("\\#")||s.startsWith("\\!"))&&(s=s.slice(1)),s==="")return null;let i=!1;if(s.endsWith("/")&&(i=!0,s=s.slice(0,-1)),s==="")return null;let o=!1;s.startsWith("/")?(o=!0,s=s.slice(1)):s.includes("/")&&(o=!0);const l=Yt(s),c=o?`^${l}$`:`(?:^|/)${l}$`;return{raw:t,negated:r,directoryOnly:i,anchored:o,regex:new RegExp(c)}}function Jt(t){const e=[];for(const n of t.split(/\r?\n/)){const s=Qt(n);s&&e.push(s)}return e}function Xt(t){const e=[];let n=t.indexOf("/");for(;n!==-1;)e.push(t.slice(0,n)),n=t.indexOf("/",n+1);return e}function en(t,e,n=!1){const s=Y(e);if(s==="")return!1;const r=Xt(s);let i=!1;for(const o of t)if(o.directoryOnly){const l=n&&o.regex.test(s),c=r.some(f=>o.regex.test(f));(l||c)&&(i=!o.negated)}else o.regex.test(s)?i=!o.negated:!o.negated&&r.some(l=>o.regex.test(l))?i=!0:o.negated&&r.some(l=>o.regex.test(l))&&(i=!1);return i}function xt(t,e=""){const n=[];t.useDefaultIgnores&&n.push(...Ut),t.excludeLockfiles&&n.push(...Zt),t.excludeEnvFiles&&n.push(...Gt),e.trim()!==""&&n.push(e),t.customPatterns.trim()!==""&&n.push(t.customPatterns);const s=Jt(n.join(`
`)),r=(i,o,l=!1)=>{const c=Y(i);return!l&&t.excludeBinaries&&Je(c)?"binary":!l&&typeof o=="number"&&t.maxFileSizeBytes>0&&o>t.maxFileSizeBytes?"oversized":en(s,c,l)?"gitignore":null};return{rules:s,isIgnored:(i,o=!1)=>r(i,void 0,o)!==null,getIgnoreReason:r}}function tn(t,e,n=""){const s=xt(e,n),r=[],i=[];for(const o of t){const l=s.getIgnoreReason(o.path,o.sizeBytes,!1);l?i.push({file:o,reason:l}):r.push(o)}return{kept:r,excluded:i}}const $t={"32k":32e3,"64k":64e3,"128k":128e3,"200k":2e5,"1M":1e6},Be=/[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\uAC00-\uD7AF\uFF00-\uFFEF]/,ze=/[A-Za-z0-9_]/;function ie(t){if(!t)return 0;let e=0;const n=t.length;let s=0;for(;s<n;){const r=t[s];if(r===`
`){e+=.6,s++;continue}if(r==="\r"){s++;continue}if(r===" "||r==="	"){let o=0;for(;s<n&&(t[s]===" "||t[s]==="	");)o+=t[s]==="	"?4:1,s++;o>1&&(e+=Math.ceil(o/4)*.75);continue}if(Be.test(r)){let o=0;for(;s<n&&Be.test(t[s]);)o++,s++;e+=o*1.5;continue}if(ze.test(r)){const o=s;for(;s<n&&ze.test(t[s]);)s++;const l=t.slice(o,s);if(l.length<=4)e+=1;else{let c=0;for(let f=1;f<l.length;f++){const u=l[f-1],d=l[f];(d==="_"||u>="a"&&u<="z"&&d>="A"&&d<="Z")&&c++}e+=Math.max(Math.ceil(l.length/4),1+Math.ceil(c*.7))}continue}let i=0;for(;s<n&&t[s]!==" "&&t[s]!=="	"&&t[s]!==`
`&&t[s]!=="\r"&&!ze.test(t[s])&&!Be.test(t[s]);)i++,s++;e+=Math.ceil(i/2)}return Math.max(1,Math.ceil(e))}function et(t,e="project"){const n={name:e,path:"",type:"dir",tokens:0,sizeBytes:0,fileCount:0,children:[]},s=new Map;s.set("",n);const r=o=>{const l=s.get(o);if(l)return l;const c=o.lastIndexOf("/"),f=c>=0?o.slice(0,c):"",u=c>=0?o.slice(c+1):o,d=r(f),p={name:u,path:o,type:"dir",tokens:0,sizeBytes:0,fileCount:0,children:[]};return d.children.push(p),s.set(o,p),p};for(const o of t){const l=Y(o.path);if(!l)continue;const c=l.lastIndexOf("/"),f=c>=0?l.slice(0,c):"",u=c>=0?l.slice(c+1):l;r(f).children.push({name:u,path:l,type:"file",tokens:o.tokens,sizeBytes:o.sizeBytes,fileCount:1,selected:o.selected,language:o.language,redactionCount:o.redactionCount??0,savingsPercent:o.savingsPercent??0})}const i=o=>{if(o.type==="file"||!o.children)return;o.children.sort((d,p)=>d.type!==p.type?d.type==="dir"?-1:1:d.name.localeCompare(p.name));let l=0,c=0,f=0,u=0;for(const d of o.children)i(d),l+=d.tokens,c+=d.sizeBytes,f+=d.fileCount,u+=d.redactionCount??0;o.tokens=l,o.sizeBytes=c,o.fileCount=f,o.redactionCount=u};return i(n),n}function Ct(t,e=!0){const n=[e?`${t.name}/ (${t.fileCount} files, ~${t.tokens.toLocaleString("en-US")} tokens)`:`${t.name}/`],s=(r,i)=>{r.forEach((o,l)=>{const c=l===r.length-1,f=c?"└── ":"├── ",u=i+(c?"    ":"│   ");if(o.type==="dir"){const d=e?` (${o.tokens.toLocaleString("en-US")} tok)`:"";n.push(`${i}${f}${o.name}/${d}`),o.children&&o.children.length>0&&s(o.children,u)}else{const d=e?` (${o.tokens.toLocaleString("en-US")} tok)`:"";n.push(`${i}${f}${o.name}${d}`)}})};return t.children&&t.children.length>0&&s(t.children,""),n.join(`
`)}function nn(t){const e=new Map;let n=0;for(const s of t){const r=Y(s.path),i=r.indexOf("/"),o=i>=0?`${r.slice(0,i)}/`:"(root)",l=e.get(o)??{tokens:0,fileCount:0};l.tokens+=s.tokens,l.fileCount+=1,e.set(o,l),n+=s.tokens}return Array.from(e.entries()).map(([s,r])=>({folder:s,tokens:r.tokens,fileCount:r.fileCount,sharePercent:n>0?Number((r.tokens/n*100).toFixed(1)):0})).sort((s,r)=>r.tokens-s.tokens||s.folder.localeCompare(r.folder))}function sn(t,e){const n=Math.max(200,e),s=t.content.split(`
`),r=[];let i=[],o=0;const l=()=>{i.length>0&&(r.push(i.join(`
`)),i=[],o=0)};for(const f of s){const u=ie(f+`
`);if(u>n){l();const d=Math.max(256,Math.floor(f.length*n/Math.max(1,u))-32);for(let p=0;p<f.length;p+=d)r.push(f.slice(p,p+d));continue}o+u>n&&i.length>0&&l(),i.push(f),o+=u}l(),r.length===0&&r.push("");const c=r.length;return r.map((f,u)=>{const d=u+1,g=`${`// [RepoLoom Split Part ${d}/${c}: ${t.path}]
`}${f}`;return{...t,content:g,tokens:ie(g),partIndex:d,totalParts:c}})}function rn(t,e,n=400){const s=$t[e],r=Math.max(1e3,s-Math.min(n,Math.floor(s*.2)));if(t.length===0)return[{index:1,totalChunks:1,tokens:0,budgetLimit:s,utilizationPercent:0,files:[]}];const i=[];let o={tokens:0,files:[]};const l=()=>{o.files.length>0&&(i.push(o),o={tokens:0,files:[]})};for(const f of t){if(f.tokens>r){l();const u=sn(f,Math.floor(r*.92));for(const d of u)o.tokens+d.tokens>r&&o.files.length>0&&l(),o.files.push(d),o.tokens+=d.tokens,l();continue}o.tokens+f.tokens>r&&o.files.length>0&&l(),o.files.push(f),o.tokens+=f.tokens}l();const c=i.length;return i.map((f,u)=>({index:u+1,totalChunks:c,tokens:f.tokens,budgetLimit:s,utilizationPercent:Number((f.tokens/s*100).toFixed(1)),files:f.files}))}function on(t){const{files:e,preset:n,projectName:s="project",reserveOverheadTokens:r=400}=t,i=$t[n],o=rn(e,n,r),l=e.reduce((g,h)=>g+h.tokens,0),c=e.reduce((g,h)=>g+(h.originalTokens??h.tokens),0),f=Math.max(0,c-l),u=c>0?Number((f/c*100).toFixed(1)):0,d=et(e.map(g=>({path:g.path,tokens:g.tokens,sizeBytes:g.sizeBytes,selected:g.selected??!0,language:g.language,redactionCount:g.redactionCount,savingsPercent:g.savingsPercent??0})),s),p=nn(e.map(g=>({path:g.path,tokens:g.tokens})));return{totalTokens:l,rawTokens:c,savedTokens:f,savingsPercent:u,totalFiles:e.length,budgetLimit:i,budgetPreset:n,chunks:o,folderStats:p,tree:d}}function Tt(t){switch(t){case"claude-xml":return"xml";case"markdown":return"md";case"jsonl":return"jsonl"}}function an(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function De(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ln(t){return t.replace(/<\/document_content>/gi,"&lt;/document_content&gt;")}function cn(t){let e=2;const n=t.match(/`{3,}/g);if(n)for(const s of n)s.length>e&&(e=s.length);return"`".repeat(e+1)}function un(t,e){if(!t)return"Disabled by user";if(e.totalFindings===0)return"Active (0 secrets detected — clean)";const n=Object.entries(e.byType).sort((s,r)=>r[1]-s[1]).map(([s,r])=>`${s}: ${r}`).join(", ");return`Active (${e.totalFindings} secret(s) redacted across ${e.affectedFiles} file(s): ${n})`}function dn(t,e,n){const s=n.includeTree?Ct(e.tree,!0):"",r=un(n.redactionEnabled,n.redactionReport);if(n.format==="claude-xml"){const l=[];return l.push(`<repoloom_context project="${an(n.projectName)}" mode="${n.mode}" chunk="${t.index}/${t.totalChunks}" budget="${e.budgetPreset}" total_files="${e.totalFiles}" chunk_files="${t.files.length}" chunk_tokens="${t.tokens}" total_tokens="${e.totalTokens}">`),n.includeStats&&(l.push("<project_summary>"),l.push(`  <mode>${n.mode==="skeleton"?"skeleton-signatures":"full-source"}</mode>`),l.push(`  <chunk>${t.index} of ${t.totalChunks} (${t.utilizationPercent}% of ${e.budgetPreset} budget)</chunk>`),l.push(`  <tokens_total>${e.totalTokens}</tokens_total>`),e.savedTokens>0&&l.push(`  <skeleton_savings>${e.savedTokens} tokens saved (${e.savingsPercent}%)</skeleton_savings>`),l.push(`  <redaction_shield>${De(r)}</redaction_shield>`),l.push("</project_summary>")),n.includeTree&&s&&(l.push("<directory_tree>"),l.push(De(s)),l.push("</directory_tree>")),l.push("<documents>"),t.files.forEach((c,f)=>{const u=c.totalParts?` part="${c.partIndex}/${c.totalParts}"`:"";l.push(`  <document index="${f+1}"${u}>`),l.push(`    <source>${De(c.path)}</source>`),l.push(`    <language>${c.language}</language>`),l.push(`    <tokens>${c.tokens}</tokens>`),c.redactionCount>0&&l.push(`    <redacted_secrets>${c.redactionCount}</redacted_secrets>`),l.push("    <document_content>"),l.push(ln(c.content)),l.push("    </document_content>"),l.push("  </document>")}),l.push("</documents>"),l.push("</repoloom_context>"),l.join(`
`)}if(n.format==="markdown"){const l=[];l.push(`# ${n.projectName} — RepoLoom Context Pack`),l.push(""),n.includeStats&&(l.push("## Summary"),l.push(`- **Mode:** ${n.mode==="skeleton"?"Skeleton Signatures Only":"Full Source"}`),l.push(`- **Chunk:** ${t.index} / ${t.totalChunks} (${t.tokens.toLocaleString("en-US")} / ${t.budgetLimit.toLocaleString("en-US")} tokens, ${t.utilizationPercent}%)`),l.push(`- **Files:** ${t.files.length} in chunk (${e.totalFiles} total)`),e.savedTokens>0&&l.push(`- **Skeleton Savings:** ${e.savedTokens.toLocaleString("en-US")} tokens (${e.savingsPercent}%)`),l.push(`- **Redaction Shield:** ${r}`),l.push("")),n.includeTree&&s&&(l.push("## Directory Tree"),l.push("```text"),l.push(s),l.push("```"),l.push("")),l.push("## Files"),l.push("");for(const c of t.files){const f=c.totalParts?` (Part ${c.partIndex}/${c.totalParts})`:"",u=c.redactionCount>0?` · ${c.redactionCount} redacted`:"";l.push(`### \`${c.path}\`${f} — ~${c.tokens.toLocaleString("en-US")} tokens${u}`);const d=cn(c.content),p=c.language==="text"?"":c.language;l.push(`${d}${p}`),l.push(c.content),l.push(d),l.push("")}return l.join(`
`).trimEnd()+`
`}const i=[],o={type:"metadata",generator:"RepoLoom v1.2.0",project:n.projectName,mode:n.mode,chunk:t.index,totalChunks:t.totalChunks,budgetPreset:e.budgetPreset,chunkTokens:t.tokens,totalTokens:e.totalTokens,savedTokens:e.savedTokens,savingsPercent:e.savingsPercent,totalFiles:e.totalFiles,chunkFiles:t.files.length,redactionShield:{enabled:n.redactionEnabled,totalFindings:n.redactionReport.totalFindings,affectedFiles:n.redactionReport.affectedFiles,byType:n.redactionReport.byType},...n.includeTree?{directoryTree:s}:{}};return i.push(JSON.stringify(o)),t.files.forEach((l,c)=>{i.push(JSON.stringify({type:"file",index:c+1,path:l.path,language:l.language,tokens:l.tokens,skeletonized:!!l.skeletonized,redactionCount:l.redactionCount,...l.totalParts?{partIndex:l.partIndex,totalParts:l.totalParts}:{},content:l.content}))}),i.join(`
`)+`
`}function We(t){return t.toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"repoloom-pack"}function fn(t,e){const n=Tt(e.format),s=We(e.projectName),r=t.chunks.length>1;return t.chunks.map(i=>({filename:r?`${s}-part-${String(i.index).padStart(2,"0")}-of-${String(i.totalChunks).padStart(2,"0")}.${n}`:`${s}-context.${n}`,content:dn(i,t,e),chunk:i}))}const Et={appTitle:"RepoLoom",appSubtitle:"Offline Codebase-to-LLM Context Packager, Smart Ranker, llms.txt & Secret Redactor",versionBadge:"v1.2.0",offlineBadge:"100% Client-Side Offline",privacyLink:"Privacy",langToggle:"繁體中文",btnSelectFolder:"Select Folder",btnUploadZip:"Upload ZIP / Files",btnLoadSample:"Load Sample Project",btnClear:"Clear",dropHintTitle:"Drop a project folder, source files, or .zip archive here",dropHintSub:"Everything stays in browser memory — zero uploads, zero telemetry.",modeLabel:"Packing Mode",modeFull:"Full Source",modeSkeleton:"Skeleton Signatures",budgetLabel:"Context Budget",formatLabel:"Output Format",formatClaudeXml:"Claude XML",formatMarkdown:"Markdown",formatJsonl:"JSONL",redactionToggleLabel:"Secret Redaction Shield",redactionShieldCleanTitle:"Redaction Shield Active — Zero Secrets Exposed",redactionShieldCleanDesc:"Scanned {files} selected file(s) offline. No API keys, private keys, or credentials detected.",redactionShieldAlertTitle:"Redaction Shield Blocked {count} Secret(s) Across {files} File(s)",redactionShieldAlertDesc:"Replaced with [REDACTED:<TYPE>] tags before preview, copy, or export.",redactionDisabledTitle:"Secret Redaction Shield Disabled",redactionDisabledDesc:"Warning: Secrets in source files will not be redacted automatically.",redactionAuditToggleShow:"View Audit Report ({count})",redactionAuditToggleHide:"Hide Audit Report",auditColFile:"File",auditColLine:"Line",auditColType:"Secret Type",auditColSeverity:"Severity",auditColPreview:"Masked Preview",auditColTag:"Replacement",ignoreSettingsToggle:"Ignore Rules",ignoreDefaultLabel:"Smart defaults (node_modules, .git, dist, build)",ignoreEnvLabel:"Exclude .env* files",ignoreLockfilesLabel:"Exclude lockfiles",ignoreBinariesLabel:"Exclude binary files",ignoreCustomLabel:"Custom .gitignore rules",ignoreCustomPlaceholder:`# Example:
*.log
!important.log
docs/drafts/`,sidebarFilesTitle:"Project Files",searchFilesPlaceholder:"Filter files by path...",btnSelectAll:"Select All",btnDeselectAll:"Deselect All",filesSelectedSummary:"{selected} / {total} files selected",filesExcludedBadge:"{count} ignored",emptyTreeTitle:"No repository loaded yet",emptyTreeDesc:'Pick a folder, drop a .zip archive, or click "Load Sample Project" to try RepoLoom instantly.',heatmapTitle:"Folder Token Heatmap",heatmapEmpty:"Select files to inspect token distribution.",statsTotalTokens:"Packed Tokens",statsSavings:"Skeleton Savings",statsChunks:"Budget Chunks",statsRedacted:"Secrets Redacted",budgetUtilization:"Chunk {current}/{total}: {tokens} / {limit} tokens ({percent}%)",chunkTabLabel:"Chunk {index}",btnCopy:"Copy Context",btnCopied:"Copied!",btnRepack:"Re-pack & Scan",btnDownloadChunk:"Download .{ext}",btnDownloadZip:"Download All (.zip)",shortcutsLabel:"Shortcuts",shortcutCopyDesc:"Copy output",shortcutRepackDesc:"Re-pack & scan",shortcutModeDesc:"Toggle Full / Skeleton",previewTitle:"Live Context Preview",previewTruncatedNotice:"Showing first {shown} of {total} characters in preview for UI speed. Copy and Download always include 100% full output.",previewEmpty:"Select at least one file to generate LLM context.",statusLoadedFiles:"Loaded {count} file(s) from {source}",statusLoadedZipSkipped:"Loaded {count} file(s) from ZIP ({skipped} skipped)",statusErrorReading:"Failed to read input: {message}",statusCopyFailed:"Clipboard copy failed — try downloading instead.",statusRepacked:"Re-packed {files} file(s) · {secrets} secret(s) redacted",statusModeSwitched:"Switched packing mode to {mode}",statusNothingToCopy:"No packed output to copy yet.",tabPackager:"Context Packager",tabSmartRanker:"Smart Context Ranker",tabLlmsTxt:"llms.txt Generator",rankerQueryLabel:"Relevance Query (BM25 + Import Graph)",rankerQueryPlaceholder:"e.g. jwt auth token verify rate limiter...",rankerBudgetLabel:"Ranker Budget",rankerAutoSkeletonLabel:"Auto-Skeleton borderline files",rankerStatsPacked:"Packed Files",rankerStatsSkeleton:"Auto-Skeletonized",rankerStatsExcluded:"Excluded (Budget)",rankerStatsGraphEdges:"Import Edges",rankerBudgetUsage:"Smart Pack: {used} / {budget} tokens ({percent}%) · {saved} tokens saved by auto-skeleton",rankerBtnApply:"Apply Ranked Selection",rankerBtnCopyPack:"Copy Smart Pack",rankerBtnToLlms:"Export as llms.txt",rankerColRank:"#",rankerColFile:"File",rankerColStatus:"Pack",rankerColScore:"Score",rankerColCentrality:"Centrality",rankerColBm25:"BM25",rankerColTokens:"Tokens",rankerStatusFull:"Full",rankerStatusSkeleton:"Skeleton",rankerStatusExcluded:"Excluded",rankerEmpty:"Load a repository or sample project to run import-graph + BM25 smart context ranking.",statusAppliedRanked:"Applied {count} smart-ranked file(s) to selection",llmsSubIndex:"llms.txt (Index)",llmsSubFull:"llms-full.txt (Redacted Bundle)",llmsBaseUrlLabel:"Optional Base URL",llmsBaseUrlPlaceholder:"https://docs.example.com/repo (blank = ./ relative links)",llmsUseRankedLabel:"Use Smart-Ranked subset ({count} files)",llmsStatsSummary:"{files} file(s) · llms.txt: ~{indexTok} tok · llms-full.txt: ~{fullTok} tok · {redacted} secret(s) redacted",llmsBtnCopy:"Copy {file}",llmsBtnDownloadIndex:"Download llms.txt",llmsBtnDownloadFull:"Download llms-full.txt",llmsBtnDownloadZip:"Download Both (.zip)",llmsEmpty:"Select at least one file to generate standard llms.txt and redacted llms-full.txt."},pn={appTitle:"RepoLoom",appSubtitle:"100% 離線程式碼庫 LLM 上下文打包器、智慧排序、llms.txt 與密鑰脫敏盾",versionBadge:"v1.2.0",offlineBadge:"100% 本機離線運算",privacyLink:"隱私說明",langToggle:"EN",btnSelectFolder:"選擇資料夾",btnUploadZip:"上傳 ZIP / 檔案",btnLoadSample:"載入範例專案",btnClear:"清除",dropHintTitle:"拖放專案資料夾、原始碼檔案或 .zip 壓縮檔至此",dropHintSub:"所有解析與脫敏皆於瀏覽器記憶體完成 — 零上傳、零遙測。",modeLabel:"打包模式",modeFull:"完整原始碼",modeSkeleton:"簽名骨架精簡",budgetLabel:"Token 預算視窗",formatLabel:"輸出格式",formatClaudeXml:"Claude XML",formatMarkdown:"Markdown",formatJsonl:"JSONL",redactionToggleLabel:"密鑰脫敏防護盾",redactionShieldCleanTitle:"脫敏防護盾運作中 — 未偵測到外洩密鑰",redactionShieldCleanDesc:"已離線掃描 {files} 個已選檔案，未發現 API 金鑰、私鑰或憑證。",redactionShieldAlertTitle:"脫敏防護盾已攔截 {count} 處敏感密鑰（涵蓋 {files} 個檔案）",redactionShieldAlertDesc:"所有敏感憑證皆已替換為 [REDACTED:<TYPE>] 標籤，安全可用於複製與匯出。",redactionDisabledTitle:"密鑰脫敏防護盾已停用",redactionDisabledDesc:"注意：原始碼中的敏感密鑰目前不會自動遮蔽。",redactionAuditToggleShow:"檢視脫敏稽核表 ({count})",redactionAuditToggleHide:"隱藏脫敏稽核表",auditColFile:"檔案",auditColLine:"行號",auditColType:"密鑰類型",auditColSeverity:"風險等級",auditColPreview:"遮罩預覽",auditColTag:"替換標籤",ignoreSettingsToggle:"忽略規則",ignoreDefaultLabel:"智慧預設排除 (node_modules, .git, dist, build)",ignoreEnvLabel:"排除 .env* 檔案",ignoreLockfilesLabel:"排除 Lock 鎖定檔",ignoreBinariesLabel:"排除二進位檔",ignoreCustomLabel:"自訂 .gitignore 規則",ignoreCustomPlaceholder:`# 範例：
*.log
!important.log
docs/drafts/`,sidebarFilesTitle:"專案檔案樹",searchFilesPlaceholder:"依路徑篩選檔案...",btnSelectAll:"全選",btnDeselectAll:"全不選",filesSelectedSummary:"已選 {selected} / {total} 個檔案",filesExcludedBadge:"已忽略 {count} 個",emptyTreeTitle:"尚未載入程式碼庫",emptyTreeDesc:"請選擇資料夾、拖放 .zip 壓縮檔，或點擊「載入範例專案」立即體驗。",heatmapTitle:"資料夾 Token 分布熱圖",heatmapEmpty:"選取檔案後將顯示各資料夾的 Token 占比。",statsTotalTokens:"打包後 Tokens",statsSavings:"骨架壓縮節省",statsChunks:"分塊數量",statsRedacted:"已脫敏密鑰",budgetUtilization:"分塊 {current}/{total}：{tokens} / {limit} tokens（{percent}%）",chunkTabLabel:"分塊 {index}",btnCopy:"一鍵複製",btnCopied:"已複製！",btnRepack:"重新打包掃描",btnDownloadChunk:"下載 .{ext}",btnDownloadZip:"下載全部分塊 (.zip)",shortcutsLabel:"快捷鍵",shortcutCopyDesc:"複製輸出",shortcutRepackDesc:"重新打包與掃描",shortcutModeDesc:"切換完整／骨架模式",previewTitle:"即時輸出預覽",previewTruncatedNotice:"為維持流暢度，預覽僅顯示前 {shown} / {total} 字元；一鍵複製與下載皆為 100% 完整輸出。",previewEmpty:"請至少選取一個檔案以產生 LLM 上下文。",statusLoadedFiles:"已從 {source} 載入 {count} 個檔案",statusLoadedZipSkipped:"已從 ZIP 載入 {count} 個檔案（略過 {skipped} 個）",statusErrorReading:"讀取失敗：{message}",statusCopyFailed:"剪貼簿複製失敗 — 請改用下載按鈕。",statusRepacked:"已重新打包 {files} 個檔案 · 已脫敏 {secrets} 處密鑰",statusModeSwitched:"已切換打包模式為「{mode}」",statusNothingToCopy:"目前尚無可複製的打包輸出。",tabPackager:"上下文打包器",tabSmartRanker:"智慧上下文排序器",tabLlmsTxt:"llms.txt 產生器",rankerQueryLabel:"關聯查詢（BM25 + 匯入圖譜）",rankerQueryPlaceholder:"例如：jwt auth token verify rate limiter...",rankerBudgetLabel:"排序器預算",rankerAutoSkeletonLabel:"邊界大檔自動轉骨架",rankerStatsPacked:"已收錄檔案",rankerStatsSkeleton:"自動骨架降載",rankerStatsExcluded:"超出預算略過",rankerStatsGraphEdges:"匯入依賴邊數",rankerBudgetUsage:"智慧打包：{used} / {budget} tokens（{percent}%）· 自動骨架節省 {saved} tokens",rankerBtnApply:"套用排序選取",rankerBtnCopyPack:"複製智慧上下文",rankerBtnToLlms:"匯出為 llms.txt",rankerColRank:"#",rankerColFile:"檔案",rankerColStatus:"收錄狀態",rankerColScore:"總分",rankerColCentrality:"圖譜中心度",rankerColBm25:"BM25 關聯",rankerColTokens:"Tokens",rankerStatusFull:"完整",rankerStatusSkeleton:"骨架",rankerStatusExcluded:"略過",rankerEmpty:"請先載入程式碼庫或範例專案，以執行匯入圖譜與 BM25 智慧排序。",statusAppliedRanked:"已套用 {count} 個智慧排序檔案至選取清單",llmsSubIndex:"llms.txt（標準索引）",llmsSubFull:"llms-full.txt（完整脫敏包）",llmsBaseUrlLabel:"選填 Base URL",llmsBaseUrlPlaceholder:"https://docs.example.com/repo（留空則使用 ./ 相對路徑）",llmsUseRankedLabel:"僅使用智慧排序子集（{count} 個檔案）",llmsStatsSummary:"{files} 個檔案 · llms.txt：約 {indexTok} tok · llms-full.txt：約 {fullTok} tok · 已脫敏 {redacted} 處密鑰",llmsBtnCopy:"複製 {file}",llmsBtnDownloadIndex:"下載 llms.txt",llmsBtnDownloadFull:"下載 llms-full.txt",llmsBtnDownloadZip:"下載完整包 (.zip)",llmsEmpty:"請至少選取一個檔案以產生標準 llms.txt 與脫敏 llms-full.txt。"},it={en:Et,zh_TW:pn};function k(t,e,n){let r=(it[t]??it.en)[e]??Et[e];if(n)for(const[i,o]of Object.entries(n))r=r.replaceAll(`{${i}}`,String(o));return r}const Lt="repoloom_locale";function hn(){try{const t=globalThis.localStorage?.getItem(Lt);if(t==="en"||t==="zh_TW")return t;if((globalThis.navigator?.language??"").toLowerCase().startsWith("zh"))return"zh_TW"}catch{}return"en"}function mn(t){try{globalThis.localStorage?.setItem(Lt,t)}catch{}}const gn=/^(?:changeme|change_me|your[_-].*|replace[_-]?me|placeholder|example|sample|dummy|test[_-]?only|todo|tbd|none|null|undefined|true|false|redacted|x{4,}|\*{3,}|\.{3,}|<[^>]+>|\$\{[^}]+\}|\$[A-Z_][A-Z0-9_]*)$/i;function kn(t){const e=t.trim().replace(/^['"]|['"]$/g,"");return e.length<4||e.includes("[REDACTED:")?!0:gn.test(e)}const bn=[{type:"PRIVATE_KEY_PEM",severity:"critical",regex:/-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY-----/g},{type:"AWS_ACCESS_KEY",severity:"critical",regex:/\b(?:AKIA|ASIA|ABIA|ACCA)[0-9A-Z]{16}\b/g},{type:"AWS_SECRET_KEY",severity:"critical",regex:/(?:aws_secret_access_key|AWS_SECRET_ACCESS_KEY|awsSecretAccessKey)\s*[:=]\s*(['"]?)([A-Za-z0-9/+=]{40})\1/g,valueGroup:2},{type:"ANTHROPIC_KEY",severity:"critical",regex:/\bsk-ant-(?:api\d{2}-)?[A-Za-z0-9_-]{20,}\b/g},{type:"STRIPE_KEY",severity:"critical",regex:/\b(?:sk_live|rk_live)_[A-Za-z0-9]{16,}\b/g},{type:"OPENAI_KEY",severity:"critical",regex:/\bsk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}\b/g,validate:t=>!t.startsWith("sk-ant-")&&!t.startsWith("sk_live_")&&!t.startsWith("sk_test_")},{type:"GITHUB_TOKEN",severity:"critical",regex:/\b(?:ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|ghu_[A-Za-z0-9]{20,}|ghs_[A-Za-z0-9]{20,}|ghr_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{22,})\b/g},{type:"GOOGLE_API_KEY",severity:"high",regex:/\bAIza[0-9A-Za-z_-]{35}\b/g},{type:"SLACK_TOKEN",severity:"high",regex:/\bxox[baprs]-[0-9A-Za-z-]{16,}\b/g},{type:"POLAR_TOKEN",severity:"critical",regex:/\bpolar\x5foat_[A-Za-z0-9_-]{16,}\b/g},{type:"DATABASE_URL",severity:"critical",regex:/\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis|rediss|amqp|amqps|mssql):\/\/[^\s/"'`@:]+:[^\s/"'`@]+@[^\s"'`<>)}\]]+/g},{type:"JWT_TOKEN",severity:"high",regex:/\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g},{type:"ENV_SECRET",severity:"high",regex:/^([ \t]*(?:export[ \t]+)?[A-Z][A-Z0-9_]*(?:SECRET|TOKEN|PASSWORD|PASSWD|API_KEY|APIKEY|PRIVATE_KEY|ACCESS_KEY|AUTH_KEY|CLIENT_SECRET|SIGNING_KEY|WEBHOOK_SECRET|ENCRYPTION_KEY|CREDENTIAL)[A-Z0-9_]*[ \t]*=[ \t]*['"]?)([^\r\n'"#\s](?:[^\r\n'"#]*[^\r\n'"#\s])?)(?=['"]?[ \t]*(?:#.*)?$)/gm,valueGroup:2,validate:t=>!kn(t)}];function vn(t){const e=[0];for(let n=0;n<t.length;n++)t[n]===`
`&&e.push(n+1);return e}function yn(t,e){let n=0,s=t.length-1;for(;n<=s;){const i=n+s>>1;t[i]<=e?n=i+1:s=i-1}const r=Math.max(0,s);return{line:r+1,column:e-t[r]+1}}function Sn(t,e){const n=t.replace(/\s+/g," ").trim();if(e==="PRIVATE_KEY_PEM"){const i=n.match(/^-----BEGIN [^-]+-----/);return i?`${i[0]} ... [PEM]`:"[PEM PRIVATE KEY] ..."}if(n.length<=8)return`${n.slice(0,2)}****`;const s=Math.min(6,Math.max(4,Math.floor(n.length*.15))),r=n.length>=16?4:2;return`${n.slice(0,s)}****${n.slice(-r)}`}function wn(t,e,n){for(const s of t)if(e<s.end&&n>s.start)return!0;return!1}function xn(t,e="<memory>"){if(t.length===0)return{content:t,findings:[],redactedCount:0};const n=[];for(const l of bn){const c=new RegExp(l.regex.source,l.regex.flags);let f;for(;(f=c.exec(t))!==null;){const u=f[0];let d=f.index,p=u;if(l.valueGroup!==void 0){const h=f[l.valueGroup];if(!h)continue;const x=f[1]??"";if(l.valueGroup===2&&u.includes(h)){const w=l.type==="ENV_SECRET"?x.length:u.lastIndexOf(h);d=f.index+w}else{const w=u.indexOf(h);if(w<0)continue;d=f.index+w}p=h}const g=d+p.length;g<=d||p.includes("[REDACTED:")||l.validate&&!l.validate(p,u)||wn(n,d,g)||n.push({start:d,end:g,type:l.type,severity:l.severity,rawValue:p})}}if(n.length===0)return{content:t,findings:[],redactedCount:0};n.sort((l,c)=>l.start-c.start);const s=vn(t);let r=0,i="";const o=[];for(const l of n){const c=`[REDACTED:${l.type}]`;i+=t.slice(r,l.start),i+=c,r=l.end;const{line:f,column:u}=yn(s,l.start);o.push({filePath:e,type:l.type,severity:l.severity,line:f,column:u,redactionTag:c,previewMasked:Sn(l.rawValue,l.type)})}return i+=t.slice(r),{content:i,findings:o,redactedCount:o.length}}function Ft(){return{totalFindings:0,affectedFiles:0,byType:{},findings:[]}}function Re(t,e=!0){const n=new Map;if(!e)return{files:t.map(l=>({...l})),report:Ft(),perFileFindings:n};const s=[],r={};let i=0;return{files:t.map(l=>{const c=xn(l.content,l.path);if(n.set(l.path,c.findings),c.redactedCount>0){i++;for(const f of c.findings)s.push(f),r[f.type]=(r[f.type]??0)+1;return{...l,content:c.content}}return{...l}}),report:{totalFindings:s.length,affectedFiles:i,byType:r,findings:s},perFileFindings:n}}const $n=new Set(["typescript","javascript","python","go","rust","csharp"]);function qe(t){return $n.has(t)}const Cn=/^(?:if|else|for|foreach|while|do|switch|catch|finally|try|with|using|lock|fixed|checked|unchecked|match|loop|unsafe|select|defer)\b/;function lt(t){return t.length===0?0:t.split(/\r?\n/).length}function Tn(t){let e=t.replace(/\/\*[\s\S]*?\*\//g," ");return e=e.replace(/\/\/[^\n]*/g," "),e.replace(/\s+/g," ").trim()}function En(t,e,n){let s=e-1,r=0,i=0,o=0;for(;s>=n;){const l=t[s];if(l===")")r++;else if(l==="(")r=Math.max(0,r-1);else if(l==="]")i++;else if(l==="[")i=Math.max(0,i-1);else if(l===">")(s===0||t[s-1]!=="="&&t[s-1]!=="-")&&o++;else if(l==="<")o=Math.max(0,o-1);else if(r===0&&i===0&&o===0&&(l===";"||l==="{"||l==="}"))break;s--}return t.slice(s+1,e)}function Ln(t,e,n){const s=Tn(t);if(!s)return"other";let r=s;if(e==="rust"?r=r.replace(/^(?:#!?\[[^\]]*\]\s*)+/,"").trim():e==="csharp"?r=r.replace(/^(?:\[[^\]]*\]\s*)+/,"").trim():(e==="typescript"||e==="javascript")&&(r=r.replace(/^(?:@[A-Za-z_$][\w$.]*(?:\([^)]*\))?\s*)+/,"").trim()),!r||Cn.test(r))return"other";if(e==="typescript"||e==="javascript"){if(/\b(?:interface|enum)\b/.test(r)||/^(?:export\s+)?type\s+[A-Za-z_$][\w$]*(?:<[\s\S]*>)?\s*=/.test(r))return"schema";if(/\b(?:class|namespace|module)\b/.test(r))return"container";if(/\bfunction\b/.test(r)||/=>\s*$/.test(r))return"function";if(n==="container"){const i=r.replace(/\([^)]*\)/g,"()");if(/\(/.test(r)&&/\)/.test(r)&&!i.includes("="))return"function"}return"other"}return e==="go"?/\btype\s+[A-Za-z_]\w*(?:\[[^\]]*\])?\s+(?:struct|interface)\b/.test(r)?"schema":/\bfunc\b/.test(r)?"function":"other":e==="rust"?/\b(?:struct|enum|union)\b/.test(r)&&!/\bfn\b/.test(r)?"schema":/\b(?:impl|trait|mod)\b/.test(r)&&!/\bfn\b/.test(r)?"container":/\bfn\b/.test(r)?"function":"other":e==="csharp"?/\b(?:interface|enum)\b/.test(r)?"schema":/\b(?:namespace|class|record|struct)\b/.test(r)?"container":n==="container"&&/\(/.test(r)&&/\)/.test(r)&&!/=>\s*$/.test(r)?"function":"other":"other"}function Fn(t,e){const n=t.length,s=[],r=[],i=[];let o=0,l=1;const c=(f=1)=>{for(let u=0;u<f&&o<n;u++,o++)t[o]===`
`&&l++};for(;o<n;){const f=t[o],u=t[o+1];if(f==="/"&&u==="/"){for(c(2);o<n&&t[o]!==`
`;)c(1);continue}if(f==="/"&&u==="*"){c(2);let d=1;for(;o<n&&d>0;)e==="rust"&&t[o]==="/"&&t[o+1]==="*"?(d++,c(2)):t[o]==="*"&&t[o+1]==="/"?(d--,c(2)):c(1);continue}if(e==="rust"&&(f==="r"||f==="b"&&u==="r")){let d=f==="b"?o+2:o+1,p=0;for(;d<n&&t[d]==="#";)p++,d++;if(d<n&&t[d]==='"'){for(c(d-o+1);o<n;){if(t[o]==='"'){let g=0;for(;g<p&&t[o+1+g]==="#";)g++;if(g===p){c(1+p);break}}c(1)}continue}}if(e==="csharp"&&f==="@"&&u==='"'){for(c(2);o<n;){if(t[o]==='"'){if(t[o+1]==='"'){c(2);continue}c(1);break}c(1)}continue}if(f==='"'){for(c(1);o<n;){if(t[o]==="\\"){c(2);continue}if(t[o]==='"'){c(1);break}c(1)}continue}if(f==="'"){if(e==="rust")if(t[o+1]==="\\"){for(c(2);o<n&&t[o]!=="'"&&t[o]!==`
`;)c(1);t[o]==="'"&&c(1);continue}else if(o+2<n&&t[o+2]==="'"){c(3);continue}else{c(1);continue}for(c(1);o<n;){if(t[o]==="\\"){c(2);continue}if(t[o]==="'"){c(1);break}c(1)}continue}if(f==="`"){if(c(1),e==="go"){for(;o<n&&t[o]!=="`";)c(1);t[o]==="`"&&c(1);continue}if(e==="typescript"||e==="javascript"){for(;o<n;){if(t[o]==="\\"){c(2);continue}if(t[o]==="$"&&t[o+1]==="{"){i.push(r.length),c(2);break}if(t[o]==="`"){c(1);break}c(1)}continue}}if(f==="{"){const d=r.length>0?r[r.length-1]:null,p=d?d.openIdx+1:0,g=En(t,o,p),h=Ln(g,e,d?d.kind:null),x={openIdx:o,closeIdx:-1,openLine:l,closeLine:l,parent:d,children:[],kind:h};d?d.children.push(x):s.push(x),r.push(x),c(1);continue}if(f==="}"){if((e==="typescript"||e==="javascript")&&i.length>0&&r.length===i[i.length-1]){for(i.pop(),c(1);o<n;){if(t[o]==="\\"){c(2);continue}if(t[o]==="$"&&t[o+1]==="{"){i.push(r.length),c(2);break}if(t[o]==="`"){c(1);break}c(1)}continue}const d=r.pop();d&&(d.closeIdx=o,d.closeLine=l),c(1);continue}c(1)}return s}function An(t,e,n){const s=Fn(t,e),r=[],i=f=>{if(!(f.closeIdx<0)&&f.kind!=="schema"){if(f.kind==="function"){const d=t.slice(f.openIdx+1,f.closeIdx).replace(/^\r?\n/,"").replace(/\r?\n[ \t]*$/,""),p=d.trim()===""?0:d.split(/\r?\n/).length;if(p>=n){r.push({start:f.openIdx,end:f.closeIdx+1,text:`{ /* ... ${p} lines omitted ... */ }`,omittedLines:p});return}return}for(const u of f.children)i(u)}};for(const f of s)i(f);if(r.length===0)return{content:t,omittedLines:0};r.sort((f,u)=>f.start-u.start);let o=0,l="",c=0;for(const f of r)f.start<o||(l+=t.slice(o,f.start),l+=f.text,o=f.end,c+=f.omittedLines);return l+=t.slice(o),{content:l,omittedLines:c}}function ct(t){let e=0;for(let n=0;n<t.length;n++)if(t[n]===" ")e+=1;else if(t[n]==="	")e+=4;else break;return e}function Rn(t){const e=t.match(/^([ \t]*)/);return e?e[1]:""}function ut(t){let e=!1,n=!1;for(let s=0;s<t.length;s++){const r=t[s];if(r==="\\"){s++;continue}if(r==="'"&&!n)e=!e;else if(r==='"'&&!e)n=!n;else if(r==="#"&&!e&&!n)return t.slice(0,s)}return t}function Pn(t,e){let n=e,s=!1,r=!1;for(let i=0;i<t.length;i++){const o=t[i];if(o==="\\"){i++;continue}if(o==="'"&&!r)s=!s;else if(o==='"'&&!s)r=!r;else if(!s&&!r){if(o==="#")break;o==="("||o==="["||o==="{"?n++:(o===")"||o==="]"||o==="}")&&(n=Math.max(0,n-1))}}return n}function dt(t,e){let n=e,s=0;for(;s<t.length;)if(n!==null){if(t[s]==="\\"){s+=2;continue}if(t.startsWith(n,s)){n=null,s+=3;continue}s++}else{if(t[s]==="#")break;if(t.startsWith('"""',s)||t.startsWith("'''",s)){n=t.slice(s,s+3),s+=3;continue}if(t[s]==='"'||t[s]==="'"){const r=t[s];for(s++;s<t.length;){if(t[s]==="\\"){s+=2;continue}if(t[s]===r){s++;break}s++}continue}s++}return n}function _n(t,e){const n=t.split(/\r?\n/),s=[];let r=0,i=null,o=0;for(;o<n.length;){const l=n[o];if(i!==null){s.push(l),i=dt(l,i),o++;continue}if(!l.match(/^([ \t]*)(?:async[ \t]+)?def[ \t]+[A-Za-z_]\w*/)){s.push(l),i=dt(l,i),o++;continue}const f=ct(l);let u=0,d=o;for(;d<n.length;){const a=n[d];s.push(a),u=Pn(a,u);const m=ut(a).trimEnd();if(u===0&&m.endsWith(":"))break;d++}if(!ut(n[d]??"").trimEnd().endsWith(":")){o=d+1;continue}let g=d+1,h=g,x="";for(;h<n.length;){const a=n[h];if(a.trim()===""){h++;continue}if(ct(a)<=f)break;x||(x=Rn(a)),h++}let w=h;for(;w>g&&n[w-1].trim()==="";)w--;if(w<=g||!x){o=g;continue}let S=g;for(;S<w&&n[S].trim()==="";)s.push(n[S]),S++;if(S<w){const a=n[S].trimStart(),m=a.startsWith('"""')||a.startsWith('r"""')||a.startsWith('f"""')?'"""':a.startsWith("'''")||a.startsWith("r'''")||a.startsWith("f'''")?"'''":null;if(m){const v=n[S];s.push(v);const C=v.indexOf(m);if(v.slice(C+3).includes(m))S++;else for(S++;S<w;){if(s.push(n[S]),n[S].includes(m)){S++;break}S++}}}for(;S<w&&n[S].trim()==="";)S++;const F=w-S;if(F>=e){s.push(`${x}# ... ${F} lines omitted`),r+=F;for(let a=w;a<h;a++)s.push(n[a]);o=h}else{for(let a=S;a<h;a++)s.push(n[a]);o=h}}return{content:s.join(`
`),omittedLines:r}}function tt(t,e,n={}){const s=lt(t),r=ie(t);if(!qe(e)||t.trim()==="")return{content:t,language:e,supported:qe(e),originalLines:s,skeletonLines:s,omittedLines:0,originalTokens:r,skeletonTokens:r,savedTokens:0,savingsPercent:0};const i=e==="python"?2:3,o=Math.max(1,n.minBodyLines??i),l=e==="python"?_n(t,o):An(t,e,o),c=lt(l.content),f=ie(l.content),u=Math.max(0,r-f),d=r>0?Number((u/r*100).toFixed(1)):0;return{content:l.content,language:e,supported:!0,originalLines:s,skeletonLines:c,omittedLines:l.omittedLines,originalTokens:r,skeletonTokens:f,savedTokens:u,savingsPercent:d}}const Ae=["Documentation","Core Source","Scripts & Tooling","Configuration","Tests","Optional"];function Bn(t){let e=2;const n=t.match(/`{3,}/g);if(n)for(const s of n)s.length>e&&(e=s.length);return"`".repeat(e+1)}function zn(t,e){const s=Y(t).toLowerCase(),r=s.slice(s.lastIndexOf("/")+1);return s.startsWith("tests/")||s.startsWith("test/")||s.includes("/__tests__/")||/\.(?:test|spec)\.[a-z0-9]+$/.test(r)||r.endsWith("_test.go")||r.startsWith("test_")?"Tests":e==="markdown"||s.startsWith("docs/")||s.startsWith("doc/")||r==="license"||r==="license.md"||r==="changelog.md"||r==="contributing.md"?"Documentation":s.startsWith("scripts/")||s.startsWith("bin/")||s.startsWith("tools/")||s.startsWith("cli/")||e==="shell"||r==="dockerfile"||r==="makefile"?"Scripts & Tooling":s.startsWith("config/")||s.startsWith(".github/")||e==="json"||e==="yaml"||/^(?:package\.json|tsconfig.*\.json|vite\.config\..*|vitest\.config\..*|cargo\.toml|go\.mod|pyproject\.toml|requirements\.txt)$/.test(r)?"Configuration":s.startsWith("src/")||s.startsWith("lib/")||s.startsWith("core/")||s.startsWith("app/")||s.startsWith("pkg/")||s.startsWith("internal/")||s.startsWith("services/")||s.startsWith("crates/")||s.startsWith("dotnet/")||e==="typescript"||e==="javascript"||e==="python"||e==="go"||e==="rust"||e==="csharp"?"Core Source":"Optional"}function oe(t,e=120){const n=t.replace(/\s+/g," ").trim();return n.length<=e?n:`${n.slice(0,e-1).trimEnd()}…`}function Dn(t,e){const n=t.split(/\r?\n/).slice(0,20);if(e==="python"){const o=n.join(`
`).trimStart().match(/^(?:r|f)?(?:"""([\s\S]*?)"""|'''([\s\S]*?)''')/),l=o?.[1]??o?.[2];if(l){const f=l.split(/\r?\n/).map(u=>u.trim()).find(Boolean);if(f)return oe(f)}const c=n.map(f=>f.trim()).find(f=>f.startsWith("#")&&!f.startsWith("#!"));return c?oe(c.replace(/^#+\s*/,"")):null}if(e==="markdown"){for(const i of n){const o=i.trim();if(!(!o||o.startsWith("```")||o.startsWith("---")))return o.startsWith("#")?oe(o.replace(/^#+\s*/,"")):oe(o)}return null}if(e==="json"){try{const i=JSON.parse(t);if(typeof i.description=="string"&&i.description.trim())return oe(i.description);if(typeof i.name=="string"&&i.name.trim())return oe(`JSON manifest for ${i.name}`)}catch{}return null}const r=t.trimStart().match(/^\/\*\*([\s\S]*?)\*\//);if(r){const i=r[1].split(/\r?\n/).map(o=>o.replace(/^\s*\*\s?/,"").trim()).find(o=>o.length>0&&!o.startsWith("@"));if(i)return oe(i)}for(const i of n){const o=i.trim();if(o){if(o.startsWith("//")){const l=o.replace(/^\/\/[!\/]?\s*/,"").trim();if(l.length>=6)return oe(l)}else if(!o.startsWith("import ")&&!o.startsWith("package ")&&!o.startsWith("using "))break}}return null}function Mn(t,e){const n=[],s=i=>{i&&!n.includes(i)&&n.length<3&&n.push(i)};let r=null;if(e==="typescript"||e==="javascript"?r=/\bexport\s+(?:default\s+)?(?:async\s+)?(?:function|class|interface|type|const|enum)\s+([A-Za-z_$][\w$]*)/g:e==="python"?r=/^[ \t]*(?:async\s+)?(?:def|class)\s+([A-Za-z_]\w*)/gm:e==="go"?r=/^(?:func(?:\s*\([^)]*\))?\s+|type\s+)([A-Z]\w*)/gm:e==="rust"?r=/\bpub(?:\([^)]*\))?\s+(?:async\s+)?(?:fn|struct|enum|trait)\s+([A-Za-z_]\w*)/g:e==="csharp"&&(r=/\bpublic\s+(?:sealed\s+|static\s+|abstract\s+)?(?:class|interface|record|struct)\s+([A-Za-z_]\w*)/g),r){let i;for(;(i=r.exec(t))!==null&&n.length<3;)s(i[1])}return n}function In(t,e,n,s){const r=Dn(e,n);if(r)return`${r} (~${s.toLocaleString("en-US")} tokens)`;const i=Mn(e,n);if(i.length>0)return`${n} module defining ${i.join(", ")} (~${s.toLocaleString("en-US")} tokens)`;const o=t.slice(t.lastIndexOf("/")+1);return`${n} file ${o} (~${s.toLocaleString("en-US")} tokens)`}function jn(t,e,n,s){if(s&&s.trim())return oe(s,220);const r=e.find(c=>Y(c.path).toLowerCase()==="package.json");if(r)try{const c=JSON.parse(r.content);if(typeof c.description=="string"&&c.description.trim())return oe(c.description,220)}catch{}const i=e.find(c=>/^readme(?:\.[a-z]+)?$/i.test(Y(c.path)));if(i){const c=i.content.split(/\r?\n/);for(const f of c){const u=f.trim();if(!(!u||u.startsWith("#")||u.startsWith("-")||u.startsWith("```")||u.startsWith(">")))return oe(u.replace(/\*\*/g,""),220)}}const o=Array.from(new Set(e.map(c=>c.language))).slice(0,5),l=o.length>0?o.join(", "):"source";return`Repository context index for ${t} (${e.length} files across ${l}, ~${n.toLocaleString("en-US")} tokens).`}function Nn(t,e){const n=(e??"").trim().replace(/\/+$/,"");return n?`${n}/${t}`:`./${t}`}function On(t,e){if(!t)return"Disabled by user";if(e.totalFindings===0)return"Active (0 secrets detected — clean)";const n=Object.entries(e.byType).sort((s,r)=>r[1]-s[1]).map(([s,r])=>`${s}: ${r}`).join(", ");return`Active (${e.totalFindings} secret(s) redacted across ${e.affectedFiles} file(s): ${n})`}function Wn(t){const e=t.redactionEnabled??!0,n=t.mode??"full",s=t.includeTree??!0,r=t.projectName.trim()||"project",{files:i,report:o,perFileFindings:l}=Re(t.files,e),c={Documentation:[],"Core Source":[],"Scripts & Tooling":[],Configuration:[],Tests:[],Optional:[]},f=[];for(const a of i){const m=Y(a.path),v=l.get(a.path)??[],C=t.rankedOverrides?.get(m);let L=C?C.content:a.content,$=C?C.skeletonized:!1,D=C?C.tokens:ie(L);if(C&&e&&L!==a.content)L=Re([{...a,content:L}],!0).files[0].content,D=ie(L);else if(!C&&n==="skeleton"){const R=tt(L,a.language);L=R.content,D=R.skeletonTokens,$=R.supported&&R.omittedLines>0}const A=zn(m,a.language),y=In(m,L,a.language,D),T={path:m,link:Nn(m,t.baseUrl),category:A,language:a.language,description:y,tokens:D,redactionCount:v.length,skeletonized:$};c[A].push(T),f.push({entry:T,content:L,sizeBytes:a.sizeBytes})}for(const a of Ae)c[a].sort((m,v)=>{if(a==="Documentation"){const C=/^readme/i.test(m.path)?0:1,L=/^readme/i.test(v.path)?0:1;if(C!==L)return C-L}return m.path.localeCompare(v.path)});const u=Ae.flatMap(a=>c[a]),d=u.reduce((a,m)=>a+m.tokens,0),p=jn(r,i,d,t.summary),g=On(e,o),h=[];h.push(`# ${r}`),h.push(""),h.push(`> ${p}`),h.push(""),h.push(`Generated 100% offline by RepoLoom v1.2.0 (${u.length} files, ~${d.toLocaleString("en-US")} tokens · Redaction Shield: ${g}).`),h.push("");for(const a of Ae){const m=c[a];if(m.length!==0){h.push(`## ${a}`),h.push("");for(const v of m){const C=[];v.skeletonized&&C.push("skeleton"),v.redactionCount>0&&C.push(`${v.redactionCount} redacted`);const L=C.length>0?` [${C.join(", ")}]`:"";h.push(`- [${v.path}](${v.link}): ${v.description}${L}`)}h.push("")}}const x=h.join(`
`).trimEnd()+`
`,w=new Map(f.map(a=>[a.entry.path,a])),S=[];if(S.push(`# ${r} — Full Context (llms-full.txt)`),S.push(""),S.push(`> ${p}`),S.push(""),S.push("- **Generator:** RepoLoom v1.2.0 (100% Client-Side Offline)"),S.push(`- **Files:** ${u.length}`),S.push(`- **Estimated Content Tokens:** ~${d.toLocaleString("en-US")}`),S.push(`- **Packing Mode:** ${t.rankedOverrides?"Smart Ranked":n==="skeleton"?"Skeleton Signatures":"Full Source"}`),S.push(`- **Redaction Shield:** ${g}`),S.push(""),s&&f.length>0){const a=et(f.map(m=>({path:m.entry.path,tokens:m.entry.tokens,sizeBytes:m.sizeBytes,selected:!0,language:m.entry.language,redactionCount:m.entry.redactionCount})),r);S.push("## Directory Tree"),S.push(""),S.push("```text"),S.push(Ct(a,!0)),S.push("```"),S.push("")}for(const a of Ae){const m=c[a];if(m.length!==0){S.push(`## ${a}`),S.push("");for(const v of m){const C=w.get(v.path);if(!C)continue;const L=[`~${v.tokens.toLocaleString("en-US")} tokens`];v.skeletonized&&L.push("skeletonized"),v.redactionCount>0&&L.push(`${v.redactionCount} redacted`),S.push(`### \`${v.path}\` (${L.join(" · ")})`),S.push("");const $=Bn(C.content),D=v.language==="text"?"":v.language;S.push(`${$}${D}`),S.push(C.content),S.push($),S.push("")}}}const F=S.join(`
`).trimEnd()+`
`;return{llmsTxt:x,llmsFullTxt:F,llmsTxtTokens:ie(x),llmsFullTxtTokens:ie(F),fileCount:u.length,categories:c,entries:u,redactionReport:o}}function qn(t){const{kept:e,excluded:n}=tn(t.files,t.ignoreConfig,t.repoGitignore??""),{files:s,perFileFindings:r}=Re(e,t.redactionEnabled),i=new Map,o=[],l=[],c={};let f=0;for(let g=0;g<s.length;g++){const h=s[g],x=r.get(h.path)??[],w=ie(h.content);let S=h.content,F=w,a=0,m=!1;if(t.mode==="skeleton"){const v=tt(h.content,h.language);S=v.content,F=v.skeletonTokens,a=v.savingsPercent,m=v.supported&&v.omittedLines>0}if(i.set(h.path,{path:h.path,originalTokens:w,finalTokens:F,savingsPercent:a,redactionCount:x.length,skeletonized:m}),h.selected){if(x.length>0){f++;for(const v of x)l.push(v),c[v.type]=(c[v.type]??0)+1}o.push({path:h.path,content:S,tokens:F,language:h.language,originalTokens:w,skeletonized:m,redactionCount:x.length,sizeBytes:h.sizeBytes,selected:!0,savingsPercent:a})}}const u={totalFindings:l.length,affectedFiles:f,byType:c,findings:l},d=on({files:o,preset:t.budgetPreset,projectName:t.projectName}),p=fn(d,{format:t.format,projectName:t.projectName,mode:t.mode,includeTree:t.includeTree??!0,includeStats:t.includeStats??!0,redactionEnabled:t.redactionEnabled,redactionReport:u});return{visibleFiles:e,excludedCount:n.length,selectedFilesCount:o.length,plan:d,redactionReport:u,formattedChunks:p,perFileStats:i}}function se(t,e){const n=new TextEncoder().encode(e).byteLength;return{path:t,content:e,sizeBytes:n,language:Xe(t),selected:!0,source:"sample"}}function Un(){const t=["# Sample .gitignore","*.log","!important.log","tmp/"].join(`
`);return{projectName:"pulsegate-sample",files:[se("README.md",`# PulseGate Micro-Gateway (Sample Project)

A compact multi-language demo repository included inside **RepoLoom** so you can explore:
- **Skeleton Signatures Only** across TypeScript, Python, Go, Rust, and C#
- **Offline Secret Redaction Shield** catching synthetic demo credentials in \`config/demo-secrets.ts\`
- **Token Budget Planning** & Folder Token Heatmap
`),se("package.json",JSON.stringify({name:"pulsegate-sample",version:"1.2.0",type:"module",scripts:{dev:"tsx watch src/server.ts",test:"vitest run"}},null,2)),se("src/types.ts",`export interface RoutePolicy {
  pathPrefix: string;
  rateLimitPerMin: number;
  requireJwt: boolean;
  upstreamUrl: string;
}

export interface RequestAuditEvent {
  requestId: string;
  tenantId: string;
  statusCode: number;
  latencyMs: number;
  timestampIso: string;
}

export type AuthDecision =
  | { allowed: true; subject: string; scopes: string[] }
  | { allowed: false; reason: 'missing_header' | 'expired' | 'invalid_signature' };
`),se("src/auth/tokenService.ts",`import type { AuthDecision } from '../types';

/**
 * Verifies bearer tokens and resolves tenant scopes offline.
 */
export class TokenService {
  private readonly issuer: string;
  private readonly clockSkewSec: number;

  constructor(issuer: string, clockSkewSec = 30) {
    this.issuer = issuer;
    this.clockSkewSec = clockSkewSec;
  }

  /**
   * Validates bearer header format, checks expiration window, and extracts scopes.
   */
  public verifyHeader(authHeader: string | undefined, nowEpochSec: number): AuthDecision {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { allowed: false, reason: 'missing_header' };
    }
    const rawToken = authHeader.slice(7).trim();
    const parts = rawToken.split('.');
    if (parts.length !== 3) {
      return { allowed: false, reason: 'invalid_signature' };
    }
    const payload = this.decodePayload(parts[1]);
    if (!payload || payload.iss !== this.issuer) {
      return { allowed: false, reason: 'invalid_signature' };
    }
    if (payload.exp + this.clockSkewSec < nowEpochSec) {
      return { allowed: false, reason: 'expired' };
    }
    return {
      allowed: true,
      subject: payload.sub,
      scopes: Array.isArray(payload.scopes) ? payload.scopes : [],
    };
  }

  private decodePayload(segment: string): { sub: string; iss: string; exp: number; scopes?: string[] } | null {
    try {
      const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
      const json = atob(normalized);
      const parsed = JSON.parse(json) as { sub?: string; iss?: string; exp?: number; scopes?: string[] };
      if (!parsed.sub || !parsed.iss || typeof parsed.exp !== 'number') {
        return null;
      }
      return { sub: parsed.sub, iss: parsed.iss, exp: parsed.exp, scopes: parsed.scopes };
    } catch {
      return null;
    }
  }
}

export const computeBackoffMs = (attempt: number, baseMs = 150): number => {
  const clamped = Math.max(0, Math.min(attempt, 8));
  const exponential = baseMs * Math.pow(2, clamped);
  const jitter = Math.floor(exponential * 0.15);
  return exponential + jitter;
};
`),se("src/server.ts",`import { TokenService, computeBackoffMs } from './auth/tokenService';
import type { RequestAuditEvent, RoutePolicy } from './types';

export interface GatewayOptions {
  issuer: string;
  policies: RoutePolicy[];
}

export function createGatewayRouter(options: GatewayOptions): {
  dispatch: (path: string, authHeader?: string) => RequestAuditEvent;
} {
  const tokenService = new TokenService(options.issuer);
  const policyIndex = new Map<string, RoutePolicy>();
  for (const policy of options.policies) {
    policyIndex.set(policy.pathPrefix, policy);
  }

  return {
    dispatch(path: string, authHeader?: string): RequestAuditEvent {
      const matched = Array.from(policyIndex.values()).find((p) => path.startsWith(p.pathPrefix));
      const nowSec = Math.floor(Date.now() / 1000);
      const decision = matched?.requireJwt
        ? tokenService.verifyHeader(authHeader, nowSec)
        : { allowed: true as const, subject: 'anonymous', scopes: [] };

      const retryDelay = computeBackoffMs(1);
      const statusCode = !matched ? 404 : decision.allowed ? 200 : 401;

      return {
        requestId: \`req_\${nowSec}_\${retryDelay}\`,
        tenantId: decision.allowed ? decision.subject : 'rejected',
        statusCode,
        latencyMs: 4,
        timestampIso: new Date(nowSec * 1000).toISOString(),
      };
    },
  };
}
`),se("scripts/embed_worker.py",`"""Offline document chunking & embedding queue worker."""
from dataclasses import dataclass
from typing import Iterable, List


@dataclass
class TextChunk:
    doc_id: str
    index: int
    text: str
    token_estimate: int


class EmbeddingBatcher:
    """Groups normalized text chunks into fixed-size inference batches."""

    def __init__(self, max_batch_tokens: int = 8192) -> None:
        self.max_batch_tokens = max_batch_tokens
        self._buffer: List[TextChunk] = []

    def push(self, chunk: TextChunk) -> List[List[TextChunk]]:
        """Append a chunk and flush completed batches when threshold is reached."""
        flushed: List[List[TextChunk]] = []
        current_total = sum(item.token_estimate for item in self._buffer)
        if self._buffer and current_total + chunk.token_estimate > self.max_batch_tokens:
            flushed.append(list(self._buffer))
            self._buffer.clear()
        self._buffer.append(chunk)
        return flushed

    def drain(self) -> List[TextChunk]:
        """Return any remaining buffered chunks and reset internal state."""
        remaining = list(self._buffer)
        self._buffer.clear()
        return remaining


def normalize_documents(raw_items: Iterable[str]) -> List[str]:
    """Strip control characters and collapse excessive whitespace."""
    cleaned: List[str] = []
    for raw in raw_items:
        lines = [line.strip() for line in raw.splitlines() if line.strip()]
        merged = " ".join(lines)
        if merged:
            cleaned.append(merged)
    return cleaned
`),se("services/limiter.go",`package services

import (
	"sync"
	"time"
)

// RateLimiter implements a sliding-window token bucket per tenant.
type RateLimiter struct {
	mu       sync.Mutex
	capacity int
	window   time.Duration
	buckets  map[string][]time.Time
}

// NewRateLimiter constructs a RateLimiter with the given quota and window.
func NewRateLimiter(capacity int, window time.Duration) *RateLimiter {
	return &RateLimiter{
		capacity: capacity,
		window:   window,
		buckets:  make(map[string][]time.Time),
	}
}

// Allow records a hit for key and returns true when within quota.
func (l *RateLimiter) Allow(key string, now time.Time) bool {
	l.mu.Lock()
	defer l.mu.Unlock()

	cutoff := now.Add(-l.window)
	history := l.buckets[key]
	pruned := history[:0]
	for _, ts := range history {
		if ts.After(cutoff) {
			pruned = append(pruned, ts)
		}
	}
	if len(pruned) >= l.capacity {
		l.buckets[key] = pruned
		return false
	}
	l.buckets[key] = append(pruned, now)
	return true
}
`),se("crates/fast_count/src/lib.rs",`//! Lightweight token & byte statistics helper crate.

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct TextMetrics {
    pub bytes: usize,
    pub lines: usize,
    pub words: usize,
}

impl TextMetrics {
    /// Computes basic line, word, and byte metrics for an input slice.
    pub fn analyze(input: &str) -> Self {
        let bytes = input.len();
        let mut lines = 0usize;
        let mut words = 0usize;
        for line in input.lines() {
            lines += 1;
            words += line.split_whitespace().count();
        }
        Self { bytes, lines, words }
    }

    /// Estimates rough BPE token count from word and byte density.
    pub fn estimate_tokens(&self) -> usize {
        let by_bytes = (self.bytes + 3) / 4;
        let by_words = (self.words * 13 + 9) / 10;
        if by_bytes > by_words {
            by_bytes
        } else {
            by_words
        }
    }
}
`),se("dotnet/WebhookHandler.cs",`using System;
using System.Security.Cryptography;
using System.Text;

namespace PulseGate.Webhooks
{
    public sealed class WebhookHandler
    {
        private readonly byte[] _secretBytes;

        public WebhookHandler(string signingSecret)
        {
            if (string.IsNullOrWhiteSpace(signingSecret))
            {
                throw new ArgumentException("Signing secret is required.", nameof(signingSecret));
            }
            _secretBytes = Encoding.UTF8.GetBytes(signingSecret);
        }

        public bool VerifySignature(string payload, string expectedHex)
        {
            if (string.IsNullOrEmpty(payload) || string.IsNullOrEmpty(expectedHex))
            {
                return false;
            }
            using var hmac = new HMACSHA256(_secretBytes);
            var hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(payload));
            var actualHex = Convert.ToHexString(hash).ToLowerInvariant();
            return CryptographicOperations.FixedTimeEquals(
                Encoding.ASCII.GetBytes(actualHex),
                Encoding.ASCII.GetBytes(expectedHex.Trim().ToLowerInvariant())
            );
        }
    }
}
`),se("config/demo-secrets.ts",["// SYNTHETIC DEMO FIXTURES ONLY — NOT REAL CREDENTIALS","// Constructed at runtime so built bundles never ship contiguous secret literals.","","export const demoIntegrationConfig = {",`  awsAccessKeyId: '${["AKIA","IOSFODNN7EXAMPLE"].join("")}',`,`  anthropicKey: '${["sk","ant","api03","DEMO0000000000000000000000FAKE"].join("-")}',`,`  githubPat: '${["ghp","DemoFakeToken000000000000000000001234"].join("_")}',`,`  databaseUrl: '${["postgres://demo_app","demo_fake_pass_99@db.example.local:5432/pulsegate"].join(":")}',`,"};",""].join(`
`)),se("config/runtime-env.txt",["# Synthetic sample config illustrating ENV_SECRET detection","APP_ENV=staging","PUBLIC_BASE_URL=https://staging.example.local",["WEBHOOK_SIGNING_SECRET",["whsec","demo","synthetic","value","987654321"].join("_")].join("="),""].join(`
`))],repoGitignore:t}}const Zn=["32k","64k","128k","200k"],Gn={"32k":32e3,"64k":64e3,"128k":128e3,"200k":2e5},Kn=new Set(["the","and","for","with","from","this","that","into","are","was","were","has","have","had","not","but","all","can","will","use","how","what","when","where","why","which","who","its","our","your"]),Hn=/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u3040-\u30FF\uAC00-\uD7AF]/;function Se(t){const e=t.lastIndexOf("/");return e>=0?t.slice(0,e):""}function At(t){const e=t.lastIndexOf("/");return e>=0?t.slice(e+1):t}function Rt(t,e){const n=t?t.split("/").filter(Boolean):[],s=e.replace(/\\/g,"/").split("/");for(const r of s)if(!(!r||r==="."))if(r===".."){if(n.length===0)return null;n.pop()}else n.push(r);return n.join("/")}function nt(t){let e="",n=0;const s=t.length;for(;n<s;){const r=t[n],i=t[n+1];if(r==="/"&&i==="/"){for(n+=2;n<s&&t[n]!==`
`;)n++;continue}if(r==="/"&&i==="*"){for(n+=2;n<s&&!(t[n]==="*"&&t[n+1]==="/");)t[n]===`
`&&(e+=`
`),n++;n+=2;continue}if(r==='"'||r==="'"||r==="`"){const o=r;for(e+=r,n++;n<s;){if(t[n]==="\\"&&o!=="`"){e+=t[n]+(t[n+1]??""),n+=2;continue}if(e+=t[n],t[n]===o){n++;break}n++}continue}e+=r,n++}return e}function Vn(t){return t.split(/\r?\n/).map(e=>{let n=!1,s=!1;for(let r=0;r<e.length;r++){const i=e[r];if(i==="\\"){r++;continue}if(i==="'"&&!s)n=!n;else if(i==='"'&&!n)s=!s;else if(i==="#"&&!n&&!s)return e.slice(0,r)}return e}).join(`
`)}function Yn(t,e,n){if(!e.startsWith("./")&&!e.startsWith("../"))return null;const s=Se(t),r=Rt(s,e);if(!r)return null;const i=[r],o=r.replace(/\.(?:m?js|cjs|jsx)$/,"");o!==r&&i.push(`${o}.ts`,`${o}.tsx`,`${o}.mts`,`${o}.cts`,`${o}.js`,`${o}.jsx`);const l=[".ts",".tsx",".mts",".cts",".js",".jsx",".mjs",".cjs",".json"];for(const c of l)i.push(`${r}${c}`);for(const c of[".ts",".tsx",".mts",".js",".jsx",".mjs"])i.push(`${r}/index${c}`);for(const c of i)if(n.has(c))return c;return null}function Qn(t,e,n){const s=nt(e),r=[],i=new Set,o=[/\b(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g,/\b(?:require|import)\s*\(\s*['"]([^'"]+)['"]\s*\)/g];for(const l of o){let c;for(;(c=l.exec(s))!==null;){const f=c[1]?.trim();if(!f||!f.startsWith("./")&&!f.startsWith("../"))continue;const u=Yn(t,f,n);u&&u!==t&&!i.has(u)&&(i.add(u),r.push({from:t,to:u,specifier:f}))}}return r}function fe(t,e,n){const s=e.replace(/\./g,"/"),r=t?s?`${t}/${s}`:t:s;if(!r)return null;const i=[`${r}.py`,`${r}/__init__.py`];for(const o of i)if(n.has(o))return o;return null}function Jn(t,e,n){const s=Vn(e),r=[],i=new Set,o=Se(t),l=(p,g)=>{p&&p!==t&&!i.has(p)&&(i.add(p),r.push({from:t,to:p,specifier:g}))},c=/^[ \t]*from[ \t]+(\.+)([A-Za-z0-9_.]*)[ \t]+import[ \t]+([^\r\n]+)/gm;let f;for(;(f=c.exec(s))!==null;){const p=f[1].length,g=f[2]??"",h=f[3]??"",x=`${f[1]}${g}`,w=o?o.split("/"):[],S=p-1;if(S>w.length)continue;const F=w.slice(0,w.length-S).join("/");if(g){const v=fe(F,g,n);l(v,x)}const a=h.replace(/[()]/g,"").split(",").map(v=>v.trim().split(/\s+as\s+/)[0]?.trim()??"").filter(v=>/^[A-Za-z_]\w*$/.test(v)),m=g?F?`${F}/${g.replace(/\./g,"/")}`:g.replace(/\./g,"/"):F;for(const v of a)l(fe(m,v,n),`${x}${g?".":""}${v}`)}const u=/^[ \t]*from[ \t]+([A-Za-z_][A-Za-z0-9_.]*)[ \t]+import[ \t]+([^\r\n]+)/gm;for(;(f=u.exec(s))!==null;){const p=f[1],g=fe("",p,n)??fe("src",p,n)??fe(o,p,n);l(g,p)}const d=/^[ \t]*import[ \t]+([A-Za-z_][A-Za-z0-9_., \t]+)/gm;for(;(f=d.exec(s))!==null;){const p=f[1].split(",");for(const g of p){const h=g.trim().split(/\s+as\s+/)[0]?.trim();if(!h||!/^[A-Za-z_][A-Za-z0-9_.]*$/.test(h))continue;const x=fe("",h,n)??fe("src",h,n)??fe(o,h,n);l(x,h)}}return r}function Pt(t){const e=new Map;for(const n of t){if(!n.endsWith(".go"))continue;const s=Se(n),r=e.get(s)??[];r.push(n),e.set(s,r)}return e}function Xn(t,e,n){const s=nt(e),r=[],i=new Set,o=Se(t),l=[],c=/\bimport\s*\(([\s\S]*?)\)/g;let f;for(;(f=c.exec(s))!==null;){const p=f[1],g=/"([^"]+)"/g;let h;for(;(h=g.exec(p))!==null;)l.push(h[1])}const u=/\bimport\s+(?:[A-Za-z_.]\w*\s+)?"([^"]+)"/g;let d;for(;(d=u.exec(s))!==null;)l.push(d[1]);for(const p of l){let g=null;if(p.startsWith("./")||p.startsWith("../")){const S=Rt(o,p);S!==null&&n.has(S)&&(g=S)}else{const S=p.split("/").filter(Boolean);for(let F=0;F<S.length;F++){const a=S.slice(F).join("/");if(n.has(a)){g=a;break}}}if(g===null||g===o)continue;const h=n.get(g)??[],x=h.filter(S=>!S.endsWith("_test.go")),w=x.length>0?x:h;for(const S of w)S!==t&&!i.has(S)&&(i.add(S),r.push({from:t,to:S,specifier:p}))}return r}function es(t){const e=t.lastIndexOf("/src/");return e>=0?t.slice(0,e+4):t.startsWith("src/")?"src":""}function Me(t,e,n){if(e.length===0)return null;for(let s=e.length;s>=1;s--){const r=e.slice(0,s).join("/"),i=t?`${t}/${r}`:r,o=[`${i}.rs`,`${i}/mod.rs`];for(const l of o)if(n.has(l))return l}return null}function ts(t,e,n){const s=nt(e),r=[],i=new Set,o=Se(t),c=At(t).replace(/\.rs$/,""),f=es(t),u=(h,x)=>{h&&h!==t&&!i.has(h)&&(i.add(h),r.push({from:t,to:h,specifier:x}))},d=/\b(?:pub(?:\([^)]*\))?\s+)?mod\s+([A-Za-z_]\w*)\s*;/g;let p;for(;(p=d.exec(s))!==null;){const h=p[1],w=c==="lib"||c==="main"||c==="mod"?o:o?`${o}/${c}`:c,S=Me(w,[h],n)??Me(o,[h],n);u(S,`mod ${h}`)}const g=/\buse\s+(crate|super|self)::([^;]+);/g;for(;(p=g.exec(s))!==null;){const h=p[1],x=p[2].trim(),w=`${h}::${x}`;let S;if(h==="crate")S=[f];else if(h==="super"){const m=Se(o);S=c==="mod"?[m]:[o,m]}else S=[c==="mod"||c==="lib"||c==="main"?o:o?`${o}/${c}`:c,o];const F=x.indexOf("{"),a=[];if(F>=0&&x.endsWith("}")){const m=x.slice(0,F).split("::").map(C=>C.trim()).filter(Boolean),v=x.slice(F+1,-1);for(const C of v.split(",")){const L=C.trim().split(/\s+as\s+/)[0]?.trim()??"";if(!L||L==="self"||L==="*"){m.length>0&&a.push(m);continue}const $=L.split("::").map(D=>D.trim()).filter(Boolean);a.push([...m,...$])}}else{const v=(x.split(/\s+as\s+/)[0]?.trim()??"").split("::").map(C=>C.trim()).filter(C=>!!C&&C!=="*");v.length>0&&a.push(v)}for(const m of a)for(const v of S){const C=Me(v,m,n);if(C){u(C,w);break}}}return r}function ns(t,e,n){const s=Y(t.path);switch(t.language){case"typescript":case"javascript":return Qn(s,t.content,e);case"python":return Jn(s,t.content,e);case"go":return Xn(s,t.content,n??Pt(Array.from(e)));case"rust":return ts(s,t.content,e);default:return[]}}function ft(t){const e=t.map(a=>Y(a.path)),n=new Set(e),s=Pt(e),r=new Map,i=new Map;for(const a of e)r.set(a,[]),i.set(a,[]);const o=[];for(const a of t){const m=ns(a,n,s);for(const v of m)o.push(v),r.get(v.from)?.push(v.to),i.get(v.to)?.push(v.from)}const l=new Map,c=new Map;let f=0;for(const a of e){const m=i.get(a)?.length??0,v=r.get(a)?.length??0;l.set(a,m),c.set(a,v),m>f&&(f=m)}const u=new Map,d=new Map,p=e.length;if(p===0)return{nodes:e,edges:o,outgoing:r,incoming:i,inDegree:l,outDegree:c,pageRank:u,centralityScore:d};const g=.85,h=30,x=1e-7;let w=new Map;for(const a of e)w.set(a,1/p);for(let a=0;a<h;a++){let m=0;for(const $ of e)(c.get($)??0)===0&&(m+=w.get($)??0);const v=(1-g)/p+g*m/p,C=new Map;let L=0;for(const $ of e){let D=0;const A=i.get($)??[];for(const T of A){const R=c.get(T)??1;D+=(w.get(T)??0)/R}const y=v+g*D;C.set($,y),L+=Math.abs(y-(w.get($)??0))}if(w=C,L<x)break}let S=1/0,F=-1/0;for(const a of e){const m=w.get(a)??0;u.set(a,Number(m.toFixed(6))),m<S&&(S=m),m>F&&(F=m)}for(const a of e){if(o.length===0){d.set(a,0);continue}const m=w.get(a)??0,v=F>S?(m-S)/(F-S):(l.get(a)??0)>0?1:0,C=f>0?(l.get(a)??0)/f:0;d.set(a,Number((.7*v+.3*C).toFixed(6)))}return{nodes:e,edges:o,outgoing:r,incoming:i,inDegree:l,outDegree:c,pageRank:u,centralityScore:d}}function Ie(t){if(!t)return[];const e=t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g,"$1 $2").toLowerCase(),n=[];let s="";const r=()=>{s.length>=2&&!Kn.has(s)&&n.push(s),s=""};for(let i=0;i<e.length;i++){const o=e[i];o>="a"&&o<="z"||o>="0"&&o<="9"?s+=o:Hn.test(o)?(r(),n.push(o)):r()}return r(),n}function ss(t,e){const n=Array.from(new Set(Ie(e))),s=new Map,r=new Map,i=new Map;if(t.length===0||n.length===0){for(const h of t){const x=Y(h.path);s.set(x,0),r.set(x,0),i.set(x,[])}return{queryTerms:n,rawScores:s,normalizedScores:r,matchedTerms:i}}const o=1.5,l=.75,c=t.length,f=[],u=new Map;let d=0;for(const h of t){const x=Y(h.path),w=Ie(x),S=Ie(h.content),F=new Map;for(const m of w)F.set(m,(F.get(m)??0)+2);for(const m of S)F.set(m,(F.get(m)??0)+1);const a=w.length*2+S.length;d+=a,f.push({path:x,tf:F,length:a});for(const m of n)(F.get(m)??0)>0&&u.set(m,(u.get(m)??0)+1)}const p=Math.max(1,d/c);let g=0;for(const h of f){let x=0;const w=[];for(const F of n){const a=h.tf.get(F)??0;if(a<=0)continue;w.push(F);const m=u.get(F)??0,v=Math.log(1+(c-m+.5)/(m+.5)),C=a+o*(1-l+l*(h.length/p));x+=v*(a*(o+1)/C)}const S=Number(x.toFixed(6));s.set(h.path,S),i.set(h.path,w),S>g&&(g=S)}for(const h of f){const x=s.get(h.path)??0;r.set(h.path,g>0?Number((x/g).toFixed(6)):0)}return{queryTerms:n,rawScores:s,normalizedScores:r,matchedTerms:i}}function rs(t){const e=t.toLowerCase(),n=At(e);return n==="readme.md"||n==="package.json"||n==="cargo.toml"||n==="go.mod"?.04:/^(?:index|main|app|server|lib|mod)\.[a-z0-9]+$/.test(n)?.03:.01}function os(t,e={}){const n=e.budgetPreset??"128k",s=Math.max(1,Math.floor(e.budgetTokens??Gn[n])),r=Math.max(0,Math.floor(e.reserveOverheadTokens??0)),i=Math.max(1,s-Math.min(r,Math.floor(s*.25))),o=e.autoSkeletonFallback??!0,l=e.redactionEnabled??!0,c=(e.query??"").trim();if(t.length===0)return{query:c,queryTerms:[],budgetPreset:n,budgetTokens:s,effectiveBudgetTokens:i,usedTokens:0,utilizationPercent:0,totalCandidateFiles:0,packedCount:0,fullCount:0,skeletonFallbackCount:0,excludedCount:0,savedTokensBySkeleton:0,graph:ft([]),rankedFiles:[],packedFiles:[],excludedFiles:[],redactionReport:Ft()};const{files:f,report:u,perFileFindings:d}=Re(t,l),p=ft(f),g=ss(f,c),h=g.queryTerms.length>0,x=e.bm25Weight??.65,w=e.centralityWeight??.35,S=x+w,F=S>0?x/S:.65,a=S>0?w/S:.35,m=f.map(B=>{const E=Y(B.path),I=ie(B.content),j=qe(B.language);let te=B.content,W=I;if(j){const X=tt(B.content,B.language);X.supported&&X.omittedLines>0&&X.skeletonTokens<I&&(te=X.content,W=X.skeletonTokens)}const q=p.centralityScore.get(E)??0,U=g.rawScores.get(E)??0,z=g.normalizedScores.get(E)??0,M=rs(E),K=Number(h?(F*z+a*q+M*.25).toFixed(6):(q+M).toFixed(6));return{path:E,language:B.language,sizeBytes:B.sizeBytes,fullContent:B.content,fullTokens:I,skeletonContent:te,skeletonTokens:W,skeletonSupported:j&&W<I,inDegree:p.inDegree.get(E)??0,outDegree:p.outDegree.get(E)??0,pageRank:p.pageRank.get(E)??0,centralityScore:q,bm25Score:U,bm25Normalized:z,combinedScore:K,matchedTerms:g.matchedTerms.get(E)??[],redactionCount:d.get(B.path)?.length??0}});m.sort((B,E)=>E.combinedScore!==B.combinedScore?E.combinedScore-B.combinedScore:E.centralityScore!==B.centralityScore?E.centralityScore-B.centralityScore:E.bm25Score!==B.bm25Score?E.bm25Score-B.bm25Score:B.fullTokens!==E.fullTokens?B.fullTokens-E.fullTokens:B.path.localeCompare(E.path));const v=new Array(m.length+1).fill(0);for(let B=m.length-1;B>=0;B--)v[B]=v[B+1]+m[B].fullTokens;const L=v[0]>i;let $=0,D=0,A=0,y=0,T=0;const R=[],P=[],O=[];for(let B=0;B<m.length;B++){const E=m[B],I=i-$,j=o&&E.skeletonSupported&&E.skeletonTokens<E.fullTokens,te=v[B+1],W=L&&j&&E.fullTokens<=I&&E.fullTokens>i*.45&&E.fullTokens+te>I&&E.skeletonTokens<=Math.floor(E.fullTokens*.85);let q,U,z,M;!W&&E.fullTokens<=I?(q="full",U="fit-full",z=E.fullTokens,M=E.fullContent,$+=z,D++):j&&E.skeletonTokens<=I?(q="skeleton",U="skeleton-fallback",z=E.skeletonTokens,M=E.skeletonContent,$+=z,A++,T+=E.fullTokens-E.skeletonTokens):(q="excluded",U="excluded-over-budget",z=0,M="",y++);const K={path:E.path,language:E.language,sizeBytes:E.sizeBytes,inDegree:E.inDegree,outDegree:E.outDegree,pageRank:E.pageRank,centralityScore:E.centralityScore,bm25Score:E.bm25Score,bm25Normalized:E.bm25Normalized,combinedScore:E.combinedScore,matchedTerms:E.matchedTerms,fullTokens:E.fullTokens,skeletonTokens:E.skeletonTokens,skeletonSupported:E.skeletonSupported,finalTokens:z,representation:q,reason:U,content:M,redactionCount:E.redactionCount};R.push(K),q==="excluded"?O.push(K):P.push(K)}return{query:c,queryTerms:g.queryTerms,budgetPreset:n,budgetTokens:s,effectiveBudgetTokens:i,usedTokens:$,utilizationPercent:Number(($/s*100).toFixed(1)),totalCandidateFiles:m.length,packedCount:P.length,fullCount:D,skeletonFallbackCount:A,excludedCount:y,savedTokensBySkeleton:T,graph:p,rankedFiles:R,packedFiles:P,excludedFiles:O,redactionReport:u}}var G=Uint8Array,ee=Uint16Array,st=Int32Array,Pe=new G([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_e=new G([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ue=new G([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_t=function(t,e){for(var n=new ee(31),s=0;s<31;++s)n[s]=e+=1<<t[s-1];for(var r=new st(n[30]),s=1;s<30;++s)for(var i=n[s];i<n[s+1];++i)r[i]=i-n[s]<<5|s;return{b:n,r}},Bt=_t(Pe,2),zt=Bt.b,Ze=Bt.r;zt[28]=258,Ze[258]=28;var Dt=_t(_e,0),as=Dt.b,pt=Dt.r,Ge=new ee(32768);for(var N=0;N<32768;++N){var pe=(N&43690)>>1|(N&21845)<<1;pe=(pe&52428)>>2|(pe&13107)<<2,pe=(pe&61680)>>4|(pe&3855)<<4,Ge[N]=((pe&65280)>>8|(pe&255)<<8)>>1}var le=(function(t,e,n){for(var s=t.length,r=0,i=new ee(e);r<s;++r)t[r]&&++i[t[r]-1];var o=new ee(e);for(r=1;r<e;++r)o[r]=o[r-1]+i[r-1]<<1;var l;if(n){l=new ee(1<<e);var c=15-e;for(r=0;r<s;++r)if(t[r])for(var f=r<<4|t[r],u=e-t[r],d=o[t[r]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)l[Ge[d]>>c]=f}else for(l=new ee(s),r=0;r<s;++r)t[r]&&(l[r]=Ge[o[t[r]-1]++]>>15-t[r]);return l}),me=new G(288);for(var N=0;N<144;++N)me[N]=8;for(var N=144;N<256;++N)me[N]=9;for(var N=256;N<280;++N)me[N]=7;for(var N=280;N<288;++N)me[N]=8;var Le=new G(32);for(var N=0;N<32;++N)Le[N]=5;var is=le(me,9,0),ls=le(me,9,1),cs=le(Le,5,0),us=le(Le,5,1),je=function(t){for(var e=t[0],n=1;n<t.length;++n)t[n]>e&&(e=t[n]);return e},re=function(t,e,n){var s=e/8|0;return(t[s]|t[s+1]<<8)>>(e&7)&n},Ne=function(t,e){var n=e/8|0;return(t[n]|t[n+1]<<8|t[n+2]<<16)>>(e&7)},rt=function(t){return(t+7)/8|0},Fe=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new G(t.subarray(e,n))},ds=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],J=function(t,e,n){var s=new Error(e||ds[t]);if(s.code=t,Error.captureStackTrace&&Error.captureStackTrace(s,J),!n)throw s;return s},fs=function(t,e,n,s){var r=t.length,i=s?s.length:0,o=r*8,l=!n,c=e.i,f=l||c!=2,u=e.f||0,d=e.p||0,p=e.b||0,g=e.l,h=e.d,x=e.m,w=e.n;if(!r||u&&!g)return l?new G(0):n.subarray(0,e.b||0);l&&(n=new G(r*3));var S=function(de){var ge=n.length;if(de>ge){var ke=new G(Math.max(ge*2,de));ke.set(n),n=ke}};do{if(!g){u=re(t,d,1);var F=re(t,d+1,3);if(d+=3,F)if(F==1)g=ls,h=us,x=9,w=5;else if(F==2){var C=re(t,d,31)+257,L=re(t,d+10,15)+4,$=C+re(t,d+5,31)+1;d+=14;for(var D=new G($),A=new G(19),y=0;y<L;++y)A[Ue[y]]=re(t,d+y*3,7);d+=L*3;for(var T=je(A),R=(1<<T)-1,P=le(A,T,1),y=0;y<$;){var O=P[re(t,d,R)];d+=O&15;var a=O>>4;if(a<16)D[y++]=a;else{var B=0,E=0;for(a==16?(E=3+re(t,d,3),d+=2,B=D[y-1]):a==17?(E=3+re(t,d,7),d+=3):a==18&&(E=11+re(t,d,127),d+=7);E--;)D[y++]=B}}var I=D.subarray(0,C),j=D.subarray(C);x=je(I),w=je(j),g=le(I,x,1),h=le(j,w,1)}else J(1);else{var a=rt(d)+4,m=t[a-4]|t[a-3]<<8,v=a+m;if(v>r){J(0);break}f&&S(p+m),n.set(t.subarray(a,Math.min(v,a+n.length-p)),p),e.b=p+=m,e.p=d=v*8,e.f=u;continue}if(d>o){J(0);break}}f&&S(p+131072);for(var te=(1<<x)-1,W=(1<<w)-1,q=d;;q=d){var B=g[Ne(t,d)&te],U=B>>4;if(d+=B&15,d>o){J(0);break}if(B||J(2),U<256)n[p++]=U;else if(U==256){q=d,g=null;break}else{var z=U-254;if(U>264){var y=U-257,M=Pe[y];z=re(t,d,(1<<M)-1)+zt[y],d+=M}var K=h[Ne(t,d)&W],X=K>>4;K||J(3),d+=K&15;var j=as[X];if(X>3){var M=_e[X];j+=Ne(t,d)&(1<<M)-1,d+=M}if(d>o){J(0);break}f&&S(p+131072);var H=p+z;if(p<j){var be=i-j,ce=Math.min(j,H);for(be+p<0&&J(3);p<ce;++p)n[p]=s[be+p]}for(;p<H;++p)n[p]=n[p-j]}}e.l=g,e.p=q,e.b=p,e.f=u,g&&(u=1,e.m=x,e.d=h,e.n=w)}while(!u&&(f||p<n.length));return p!=n.length&&l?Fe(n,0,p):n.subarray(0,p)},ue=function(t,e,n){n<<=e&7;var s=e/8|0;t[s]|=n,t[s+1]|=n>>8},we=function(t,e,n){n<<=e&7;var s=e/8|0;t[s]|=n,t[s+1]|=n>>8,t[s+2]|=n>>16},Oe=function(t,e){for(var n=[],s=0;s<t.length;++s)t[s]&&n.push({s,f:t[s]});var r=n.length,i=n.slice();if(r<=1){var o=r&&n[0].s,l=new G(o+1);return l[o]=1,{t:l,l:1}}n.sort(function(C,L){return C.f-L.f}),n.push({s:-1,f:25001});var c=n[0],f=n[1],u=0,d=1,p=2;for(n[0]={s:-1,f:c.f+f.f,l:c,r:f};d!=r-1;)c=n[n[u].f<n[p].f?u++:p++],f=n[u!=d&&n[u].f<n[p].f?u++:p++],n[d++]={s:-1,f:c.f+f.f,l:c,r:f};for(var g=i[0].s,s=1;s<r;++s)i[s].s>g&&(g=i[s].s);var h=new ee(g+1),x=Ke(n[d-1],h,0);if(x>e){var s=0,w=0,S=x-e,F=1<<S;for(i.sort(function(L,$){return h[$.s]-h[L.s]||L.f-$.f});s<r;++s){var a=i[s].s;if(h[a]>e)w+=F-(1<<x-h[a]),h[a]=e;else break}for(w>>=S;w>0;){var m=i[s].s;h[m]<e?w-=1<<e-h[m]++-1:++s}for(;s>=0&&w;--s){var v=i[s].s;h[v]==e&&(--h[v],++w)}x=e}return{t:new G(h),l:x}},Ke=function(t,e,n){return t.s==-1?Math.max(Ke(t.l,e,n+1),Ke(t.r,e,n+1)):e[t.s]=n},ht=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new ee(++e),s=0,r=t[0],i=1,o=function(c){n[s++]=c},l=1;l<=e;++l)if(t[l]==r&&l!=e)++i;else{if(!r&&i>2){for(;i>138;i-=138)o(32754);i>2&&(o(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(o(r),--i;i>6;i-=6)o(8304);i>2&&(o(i-3<<5|8208),i=0)}for(;i--;)o(r);i=1,r=t[l]}return{c:n.subarray(0,s),n:e}},xe=function(t,e){for(var n=0,s=0;s<e.length;++s)n+=t[s]*e[s];return n},Mt=function(t,e,n){var s=n.length,r=rt(e+2);t[r]=s,t[r+1]=s>>8,t[r+2]=t[r]^255,t[r+3]=t[r+1]^255;for(var i=0;i<s;++i)t[r+i+4]=n[i];return(r+4+s)*8},mt=function(t,e,n,s,r,i,o,l,c,f,u){ue(e,u++,n),++r[256];for(var d=Oe(r,15),p=d.t,g=d.l,h=Oe(i,15),x=h.t,w=h.l,S=ht(p),F=S.c,a=S.n,m=ht(x),v=m.c,C=m.n,L=new ee(19),$=0;$<F.length;++$)++L[F[$]&31];for(var $=0;$<v.length;++$)++L[v[$]&31];for(var D=Oe(L,7),A=D.t,y=D.l,T=19;T>4&&!A[Ue[T-1]];--T);var R=f+5<<3,P=xe(r,me)+xe(i,Le)+o,O=xe(r,p)+xe(i,x)+o+14+3*T+xe(L,A)+2*L[16]+3*L[17]+7*L[18];if(c>=0&&R<=P&&R<=O)return Mt(e,u,t.subarray(c,c+f));var B,E,I,j;if(ue(e,u,1+(O<P)),u+=2,O<P){B=le(p,g,0),E=p,I=le(x,w,0),j=x;var te=le(A,y,0);ue(e,u,a-257),ue(e,u+5,C-1),ue(e,u+10,T-4),u+=14;for(var $=0;$<T;++$)ue(e,u+3*$,A[Ue[$]]);u+=3*T;for(var W=[F,v],q=0;q<2;++q)for(var U=W[q],$=0;$<U.length;++$){var z=U[$]&31;ue(e,u,te[z]),u+=A[z],z>15&&(ue(e,u,U[$]>>5&127),u+=U[$]>>12)}}else B=is,E=me,I=cs,j=Le;for(var $=0;$<l;++$){var M=s[$];if(M>255){var z=M>>18&31;we(e,u,B[z+257]),u+=E[z+257],z>7&&(ue(e,u,M>>23&31),u+=Pe[z]);var K=M&31;we(e,u,I[K]),u+=j[K],K>3&&(we(e,u,M>>5&8191),u+=_e[K])}else we(e,u,B[M]),u+=E[M]}return we(e,u,B[256]),u+E[256]},ps=new st([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),hs=new G(0),ms=function(t,e,n,s,r,i){var o=i.z==null?t.length:i.z,l=new G(s+o+5*(1+Math.ceil(o/7e3))+r),c=l.subarray(s,l.length-r),f=i.l,u=(i.r||0)&7,d=i.w||0;if(e){u&&(c[0]=i.r>>3);for(var p=ps[e-1],g=p>>13,h=p&8191,x=(1<<n)-1,w=i.p||new ee(32768),S=i.h||new ee(x+1),F=Math.ceil(n/3),a=2*F,m=function(_){return(t[_]^t[_+1]<<F^t[_+2]<<a)&x},v=new st(25e3),C=new ee(288),L=new ee(32),$=0,D=0,A=i.i||0,y=0,T=d;A+2<o;++A){var R=m(A),P=A&32767,O=S[R];if(w[P]=O,S[R]=P,d<=A){var B=o-A;if(($>7e3||y>24576)&&(B>423||!f)){u=mt(t,c,0,v,C,L,D,y,T,A-T,u),y=$=D=0,T=A;for(var E=0;E<286;++E)C[E]=0;for(var E=0;E<30;++E)L[E]=0}var I=2,j=0,te=h,W=P-O&32767;if(B>2&&R==m(A-W))for(var q=Math.min(g,B)-1,U=Math.min(32767,A),z=Math.min(258,B);W<=U&&--te&&P!=O;){if(t[A+I]==t[A+I-W]){for(var M=0;M<z&&t[A+M]==t[A+M-W];++M);if(M>I){if(I=M,j=W,M>q)break;for(var K=Math.min(W,M-2),X=0,E=0;E<K;++E){var H=A-W+E&32767,be=w[H],ce=H-be&32767;ce>X&&(X=ce,O=H)}}}P=O,O=w[P],W+=P-O&32767}if(j){v[y++]=268435456|Ze[I]<<18|pt[j];var de=Ze[I]&31,ge=pt[j]&31;D+=Pe[de]+_e[ge],++C[257+de],++L[ge],d=A+I,++$}else v[y++]=t[A],++C[t[A]]}}for(A=Math.max(A,d);A<o;++A)v[y++]=t[A],++C[t[A]];u=mt(t,c,f,v,C,L,D,y,T,A-T,u),f||(i.r=u&7|c[u/8|0]<<3,u-=7,i.h=S,i.p=w,i.i=A)}else{for(var ke=Math.max(o,d+f),A=d;A<ke;A+=65535){var ve=A+65535;ve>=o&&(c[u/8|0]=f,ve=o),u=Mt(c,u+1,t.subarray(A,ve))}i.i=o}return Fe(l,0,s+rt(u)+r)},gs=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,s=9;--s;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t})(),ks=function(){var t=-1;return{p:function(e){for(var n=t,s=0;s<e.length;++s)n=gs[n&255^e[s]]^n>>>8;t=n},d:function(){return~t}}},bs=function(t,e,n,s,r){if(!r&&(r={l:1},e.dictionary)){var i=e.dictionary.subarray(-32768),o=new G(i.length+t.length);o.set(i),o.set(t,i.length),t=o,r.w=i.length}return ms(t,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,s,r)},ot=function(t,e){var n={};for(var s in t)n[s]=t[s];for(var s in e)n[s]=e[s];return n},ae=function(t,e){return t[e]|t[e+1]<<8},ne=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},Te=function(t,e){return ne(t,e)+ne(t,e+4)*4294967296},V=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8},he=function(t,e,n){for(;n;++e)n-=t[e]=n%256,n/=256};function vs(t,e){return bs(t,e||{},0,0)}function ys(t,e){return fs(t,{i:2},e&&e.out,e&&e.dictionary)}var It=function(t,e,n,s){for(var r in t){var i=t[r],o=e+r,l=s;Array.isArray(i)&&(l=ot(s,i[1]),i=i[0]),ArrayBuffer.isView(i)?n[o]=[i,l]:(n[o+="/"]=[new G(0),l],It(i,o,n,s))}},gt=typeof TextEncoder<"u"&&new TextEncoder,He=typeof TextDecoder<"u"&&new TextDecoder,Ss=0;try{He.decode(hs,{stream:!0}),Ss=1}catch{}var ws=function(t){for(var e="",n=0;;){var s=t[n++],r=(s>127)+(s>223)+(s>239);if(n+r>t.length)return{s:e,r:Fe(t,n-1)};r?r==3?(s=((s&15)<<18|(t[n++]&63)<<12|(t[n++]&63)<<6|t[n++]&63)-65536,e+=String.fromCharCode(55296|s>>10,56320|s&1023)):r&1?e+=String.fromCharCode((s&31)<<6|t[n++]&63):e+=String.fromCharCode((s&15)<<12|(t[n++]&63)<<6|t[n++]&63):e+=String.fromCharCode(s)}};function Ve(t,e){var n;if(gt)return gt.encode(t);for(var s=t.length,r=new G(t.length+(t.length>>1)),i=0,o=function(f){r[i++]=f},n=0;n<s;++n){if(i+5>r.length){var l=new G(i+8+(s-n<<1));l.set(r),r=l}var c=t.charCodeAt(n);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|t.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return Fe(r,0,i)}function kt(t,e){if(e){for(var n="",s=0;s<t.length;s+=16384)n+=String.fromCharCode.apply(null,t.subarray(s,s+16384));return n}else{if(He)return He.decode(t);var r=ws(t),i=r.s,n=r.r;return n.length&&J(8),i}}var xs=function(t,e){return e+30+ae(t,e+26)+ae(t,e+28)},$s=function(t,e,n){return e?kt(t):n?n(t):kt(t,!0)},Cs=function(t){return new Date((t>>25)+1980,(t>>21&15)-1,t>>16&31,t>>11&31,t>>5&63,(t&31)<<1)},Ts=function(t,e,n){var s=ae(t,e+28),r=ae(t,e+30),i=$s(t.subarray(e+46,e+46+s),ae(t,e+8)&2048,n),o=e+46+s,l=Es(t,o,r,ne(t,e+20),ne(t,e+24),ne(t,e+42)),c=l[0],f=l[1],u=l[2];return[ae(t,e+10),Cs(ne(t,e+12)),c,f,i,o+r+ae(t,e+32),ne(t,e+38),u]},Es=function(t,e,n,s,r,i){var o=s==4294967295,l=r==4294967295,c=i==4294967295,f=e+n,u=o+l+c;if(u){for(;e+4<f;e+=4+ae(t,e+2))if(ae(t,e)==1)return[o?Te(t,e+4+8*l):s,l?Te(t,e+4):r,c?Te(t,e+4+8*(l+o)):i,1]}return[s,r,i,0]},jt=function(t){var e=0;if(t)for(var n in t){var s=t[n].length;e+=s+4}return e>65535&&J(9),e},Ye=function(t,e,n){return Math.max(t,e,n)>4294967295?n<0?20:28:0},bt=function(t,e,n,s,r,i,o,l){var c=s.length,f=l&&l.length,u=n.extra,d=n.size;u&&u[1]&&J(9),V(t,e,o>=0?33639248:67324752),e+=4,o>=0&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(i<0&&8),t[e++]=r&&8,t[e++]=n.compression,t[e++]=n.compression>>8;var p=new Date(n.mtime==null?Date.now():n.mtime),g=p.getFullYear()-1980;if((g<0||g>119)&&J(10),V(t,e,g<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),e+=4,i>=0){var h=Ye(d,i,o);if(h){var x=new G(h-4);u=ot(u||{},{1:x}),he(x,0,d),he(x,8,i),o>=0&&(he(x,16,o),o=4294967295),d=i=4294967295}V(t,e,n.crc),V(t,e+4,i),V(t,e+8,d)}V(t,e+12,c),V(t,e+14,jt(u)),e+=16,o>=0&&(V(t,e,f),V(t,e+6,n.attrs),V(t,e+10,o),e+=14),t.set(s,e),e+=c;for(var w in u){var S=u[w],F=S.length;V(t,e,+w),V(t,e+2,F),t.set(S,e+4),e+=4+F}return f&&(t.set(l,e),e+=f),e},Ls=function(t,e){return t>65535||e>4294967295?98:22},Fs=function(t,e,n,s,r,i){(s>65535||i>4294967295)&&(V(t,e,101075792),t[e+4]=44,t[e+12]=t[e+14]=45,he(t,e+24,s),he(t,e+32,s),he(t,e+40,r),he(t,e+48,i),V(t,e+56,117853008),he(t,e+64,e+n),t[e+72]=1,s=65535,r=i=4294967295,e+=76),V(t,e,101010256),V(t,e+8,s),V(t,e+10,s),V(t,e+12,r),V(t,e+16,i)};function As(t,e){e||(e={});var n=Object.create(null),s=[];It(t,"",n,e);var r=0,i=0;for(var o in n){var l=n[o],c=l[0],f=l[1],u=f.level==0?0:8,d=Ve(o),p=d.length,g=f.comment,h=g&&Ve(g),x=h?h.length:0,w=jt(f.extra);p>65535&&J(11),x>65535&&J(15);var S=u?vs(c,f):c,F=S.length,a=ks();a.p(c),s.push(ot(f,{size:c.length,crc:a.d(),c:S,f:d,m:h,u:p!=o.length||h&&g.length!=x,o:r,compression:u}));var m=30+p+w+Ye(c.length,F,-1)+F;i+=m+46+p+w+Ye(c.length,F,r)+x,r+=m}for(var v=new G(i+Ls(s.length,r)),C=r,L=i-r,$=0;$<s.length;++$){var d=s[$];v.set(d.c,bt(v,d.o,d,d.f,d.u,d.c.length,-1)),r=bt(v,r,d,d.f,d.u,d.c.length,d.o,d.m)}return Fs(v,r,0,s.length,L,C),v}function Rs(t,e){for(var n=Object.create(null),s=t.length,r=s-22;ne(t,r)!=101010256;--r)(r<0||s-r>65558)&&J(13);var i=ae(t,r+8),o=ne(t,r+16);if(ne(t,r-20)==117853008){var l=Te(t,r-12);ne(t,l)==101075792&&(i=ne(t,l+32),o=Te(t,l+48))}if(!i)return n;for(var c=e,f=0;f<i;++f){var u=Ts(t,o,c),d=u[0];u[1];var p=u[2],g=u[3],h=u[4],x=u[5];u[6];var w=u[7],S=xs(t,w);o=x,(o>s||S+p>s||d==8&&g>p*1032)&&J(13),d?d==8?n[h]=ys(t.subarray(S,S+p),{out:new G(g)}):J(14,"unknown compression type "+d):n[h]=Fe(t,S,S+p)}return n}function Ps(t){return t.replace(/\\/g,"/").split("/").some(n=>n==="..")}function _s(t){if(t.length===0)return null;let e=null;for(const n of t){const s=n.indexOf("/");if(s<=0)return null;const r=n.slice(0,s);if(e===null)e=r;else if(e!==r)return null}return e}function Qe(t,e={}){const n=e.maxFileSizeBytes??e.ignoreConfig?.maxFileSizeBytes??Ee,s=e.stripSingleRoot??!0,r=Rs(t),i=Object.keys(r),o=[],l=[];for(const p of i){if(p.endsWith("/")){o.push({path:p,reason:"directory"});continue}if(Ps(p)){o.push({path:p,reason:"unsafe_path"});continue}const g=Y(p);if(!g){o.push({path:p,reason:"directory"});continue}if(g.startsWith("__MACOSX/")||g.includes("/__MACOSX/")){o.push({path:g,reason:"ignored"});continue}l.push({rawPath:p,normPath:g,data:r[p]})}let c;if(s){const p=_s(l.map(g=>g.normPath));if(p){c=p;const g=p.length+1;for(const h of l)h.normPath=h.normPath.slice(g)}}const f=e.ignoreConfig?xt(e.ignoreConfig):null,u=new TextDecoder("utf-8",{fatal:!1}),d=[];for(const p of l){const{normPath:g,data:h}=p;if(g){if(h.byteLength>n){o.push({path:g,reason:"oversized"});continue}if(Je(g)||wt(h)){o.push({path:g,reason:"binary"});continue}if(f&&f.isIgnored(g,!1)){o.push({path:g,reason:"ignored"});continue}try{const x=u.decode(h);d.push({path:g,content:x,sizeBytes:h.byteLength,language:Xe(g),selected:!0,source:"zip"})}catch{o.push({path:g,reason:"decode_error"})}}}return d.sort((p,g)=>p.path.localeCompare(g.path)),{files:d,skipped:o,totalEntries:i.length,detectedRoot:c}}function vt(t){const e={};for(const n of t)e[n.filename]=Ve(n.content);return As(e,{level:6})}async function Nt(t,e,n,s){const r=Y(e);if(!r||t.size>s||Je(r))return null;const i=new Uint8Array(await t.arrayBuffer());if(wt(i))return null;const o=new TextDecoder("utf-8",{fatal:!1}).decode(i);return{path:r,content:o,sizeBytes:i.byteLength,language:Xe(r),selected:!0,source:n}}async function Ot(t,e,n="folder"){const s=Array.from(t);if(s.length===0)return{files:[],projectName:"project",repoGitignore:"",skippedCount:0,sourceLabel:n};if(s.length===1&&s[0].name.toLowerCase().endsWith(".zip")){const u=s[0],d=new Uint8Array(await u.arrayBuffer()),p=Qe(d,{maxFileSizeBytes:e.maxFileSizeBytes||Ee,stripSingleRoot:!0}),g=p.files.find(x=>x.path===".gitignore"),h=u.name.replace(/\.zip$/i,"");return{files:p.files,projectName:p.detectedRoot||h||"archive",repoGitignore:g?.content??"",skippedCount:p.skipped.filter(x=>x.reason!=="directory").length,sourceLabel:u.name}}const r=e.maxFileSizeBytes||Ee,i=[];let o=0;const l=s.map(u=>{const d=u.webkitRelativePath;return Y(d&&d.length>0?d:u.name)});let c=null;if(l.every(u=>u.includes("/"))){const u=l[0].slice(0,l[0].indexOf("/"));l.every(d=>d.startsWith(`${u}/`))&&(c=u)}for(let u=0;u<s.length;u++){const d=s[u];if(d.name.toLowerCase().endsWith(".zip")){const h=new Uint8Array(await d.arrayBuffer()),x=Qe(h,{maxFileSizeBytes:r,stripSingleRoot:!0});i.push(...x.files),o+=x.skipped.filter(w=>w.reason!=="directory").length;continue}let p=l[u];c&&p.startsWith(`${c}/`)&&(p=p.slice(c.length+1));const g=await Nt(d,p,n,r);g?i.push(g):o++}i.sort((u,d)=>u.path.localeCompare(d.path));const f=i.find(u=>u.path===".gitignore");return{files:i,projectName:c||"local-project",repoGitignore:f?.content??"",skippedCount:o,sourceLabel:c||`${s.length} files`}}async function Wt(t,e,n){if(t.isFile&&t.file){const s=await new Promise((i,o)=>{t.file(i,o)}),r=e?`${e}/${t.name}`:t.name;n.push({file:s,relPath:r});return}if(t.isDirectory&&t.createReader){if(t.name==="node_modules"||t.name===".git")return;const s=t.createReader(),r=e?`${e}/${t.name}`:t.name;let i=[];do{i=await new Promise((o,l)=>{s.readEntries(o,l)});for(const o of i)await Wt(o,r,n)}while(i.length>0)}}async function Bs(t,e){const n=t.items?Array.from(t.items):[],s=[];for(const u of n){const d=u;if(typeof d.webkitGetAsEntry=="function"){const p=d.webkitGetAsEntry();p&&s.push(p)}}if(s.length===0||s.length===1&&s[0].isFile&&s[0].name.toLowerCase().endsWith(".zip"))return Ot(t.files,e,"drop");const r=[];for(const u of s)await Wt(u,"",r);const i=e.maxFileSizeBytes||Ee,o=s.length===1&&s[0].isDirectory?s[0].name:null,l=[];let c=0;for(const u of r){if(u.file.name.toLowerCase().endsWith(".zip")){const g=new Uint8Array(await u.file.arrayBuffer()),h=Qe(g,{maxFileSizeBytes:i,stripSingleRoot:!0});l.push(...h.files),c+=h.skipped.filter(x=>x.reason!=="directory").length;continue}let d=Y(u.relPath);o&&d.startsWith(`${o}/`)&&(d=d.slice(o.length+1));const p=await Nt(u.file,d,"drop",i);p?l.push(p):c++}l.sort((u,d)=>u.path.localeCompare(d.path));const f=l.find(u=>u.path===".gitignore");return{files:l,projectName:o||"dropped-project",repoGitignore:f?.content??"",skippedCount:c,sourceLabel:o||`${r.length} items`}}const ye=12e4;let $e=null;function b(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(t){return t.toLocaleString("en-US")}function Ce(t,e){const n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=e,document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function zs(t){$e?.(),$e=null;const e={locale:hn(),projectName:"repoloom-project",files:[],repoGitignore:"",ignoreConfig:Ht(),mode:"full",budgetPreset:"128k",format:"claude-xml",redactionEnabled:!0,showAuditTable:!1,showIgnoreDrawer:!1,searchQuery:"",activeChunkIdx:0,collapsedDirs:new Set,activeTab:"packager",rankQuery:"",rankBudget:"128k",rankAutoSkeleton:!0,llmsSubView:"index",llmsBaseUrl:"",llmsUseRanked:!1};let n=null,s=null,r=null,i=null;const o=a=>{let m=document.getElementById("repoloom-toast");m||(m=document.createElement("div"),m.id="repoloom-toast",m.className="status-toast",document.body.appendChild(m)),m.textContent=a,m.classList.add("visible"),i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{m?.classList.remove("visible")},2800)},l=()=>{const a=qn({files:e.files,ignoreConfig:e.ignoreConfig,repoGitignore:e.repoGitignore,mode:e.mode,redactionEnabled:e.redactionEnabled,budgetPreset:e.budgetPreset,format:e.format,projectName:e.projectName});return e.activeChunkIdx>=a.formattedChunks.length&&(e.activeChunkIdx=0),n=a,a},c=()=>{const a=Un();e.projectName=a.projectName,e.files=a.files,e.repoGitignore=a.repoGitignore,e.activeChunkIdx=0,e.collapsedDirs.clear(),w(),o(k(e.locale,"statusLoadedFiles",{count:a.files.length,source:a.projectName}))},f=a=>{if(!a){o(k(e.locale,"statusNothingToCopy"));return}(async()=>{try{if(!navigator.clipboard||typeof navigator.clipboard.writeText!="function")throw new Error("Clipboard API unavailable");await navigator.clipboard.writeText(a),o(k(e.locale,"btnCopied"))}catch{o(k(e.locale,"statusCopyFailed"))}})()},u=a=>{const m=[`# ${e.projectName} — Smart Ranked Context (${a.budgetPreset})`,"",`- **Query:** ${a.query||"(import-graph centrality)"}`,`- **Packed:** ${a.packedCount}/${a.totalCandidateFiles} files (${a.fullCount} full, ${a.skeletonFallbackCount} skeleton fallback, ${a.excludedCount} excluded)`,`- **Tokens:** ${Z(a.usedTokens)} / ${Z(a.budgetTokens)} (${a.utilizationPercent}%)`,""];for(const v of a.packedFiles)m.push(`## \`${v.path}\` [${v.representation} · score ${v.combinedScore.toFixed(2)} · ~${Z(v.finalTokens)} tok]`),m.push("```"+(v.language==="text"?"":v.language)),m.push(v.content),m.push("```"),m.push("");return m.join(`
`).trimEnd()+`
`},d=()=>{if(e.activeTab==="llmstxt"){if(!r||r.fileCount===0){o(k(e.locale,"statusNothingToCopy"));return}const m=e.llmsSubView==="index"?r.llmsTxt:r.llmsFullTxt;f(m);return}if(e.activeTab==="ranker"){if(!s||s.packedCount===0){o(k(e.locale,"statusNothingToCopy"));return}f(u(s));return}const a=n?.formattedChunks[e.activeChunkIdx];if(!n||n.selectedFilesCount===0||!a){o(k(e.locale,"statusNothingToCopy"));return}f(a.content)},p=()=>{const a=t.querySelector("#ig-custom");a&&(e.ignoreConfig.customPatterns=a.value),w(),n&&o(k(e.locale,"statusRepacked",{files:n.selectedFilesCount,secrets:n.redactionReport.totalFindings}))},g=()=>{e.mode=e.mode==="full"?"skeleton":"full",e.activeChunkIdx=0,w();const a=e.mode==="skeleton"?k(e.locale,"modeSkeleton"):k(e.locale,"modeFull");o(k(e.locale,"statusModeSwitched",{mode:a}))},h=(a,m,v,C)=>{let L="";for(const $ of a)if($.type==="dir"){const D=$.children?h($.children,m+1,v,C):"";if(v&&!D)continue;const A=x($),y=A.filter(O=>C.get(O)).length,T=A.length>0&&y===A.length,R=y>0&&y<A.length,P=!v&&e.collapsedDirs.has($.path);L+=`
          <div class="tree-node" style="padding-left: ${m*14+6}px" data-dir-row="${b($.path)}">
            <input
              type="checkbox"
              data-dir-check="${b($.path)}"
              ${T?"checked":""}
              data-indeterminate="${R?"1":"0"}"
            />
            <span class="tree-dir-toggle" data-dir-toggle="${b($.path)}" style="color: var(--text-dim); width: 14px; display: inline-block; text-align: center;">${P?"▸":"▾"}</span>
            <span class="tree-dir-name" data-dir-toggle="${b($.path)}">${b($.name)}/</span>
            <span class="tree-badges">
              <span class="tok-badge">${Z($.tokens)}</span>
            </span>
          </div>
        `,P||(L+=D)}else{if(v&&!$.path.toLowerCase().includes(v))continue;const D=!!C.get($.path),A=$.redactionCount??0,y=$.savingsPercent??0;L+=`
          <label class="tree-node" style="padding-left: ${m*14+22}px" title="${b($.path)}">
            <input type="checkbox" data-file-check="${b($.path)}" ${D?"checked":""} />
            <span class="tree-file-name ${D?"":"unchecked"}">${b($.name)}</span>
            <span class="tree-badges">
              ${A>0?`<span class="shield-mini" title="Redacted secrets">🛡 ${A}</span>`:""}
              ${e.mode==="skeleton"&&y>0?`<span class="save-badge">-${y}%</span>`:""}
              <span class="tok-badge">${Z($.tokens)}</span>
            </span>
          </label>
        `}return L},x=a=>{if(a.type==="file")return[a.path];const m=[];for(const v of a.children??[])m.push(...x(v));return m},w=()=>{const a=e.locale,m=l(),{plan:v,redactionReport:C,formattedChunks:L,visibleFiles:$,excludedCount:D,perFileStats:A}=m,y=L[e.activeChunkIdx]??L[0],T=y?.chunk,R=Tt(e.format),P=new Map,O=$.map(_=>{P.set(_.path,_.selected);const Q=A.get(_.path);return{path:_.path,tokens:Q?.finalTokens??0,sizeBytes:_.sizeBytes,selected:_.selected,language:_.language,redactionCount:Q?.redactionCount??0,savingsPercent:Q?.savingsPercent??0}}),B=et(O,e.projectName),E=e.searchQuery.trim().toLowerCase(),I=e.redactionEnabled?C.totalFindings>0?"alert":"clean":"disabled",j=e.redactionEnabled?C.totalFindings>0?k(a,"redactionShieldAlertTitle",{count:C.totalFindings,files:C.affectedFiles}):k(a,"redactionShieldCleanTitle"):k(a,"redactionDisabledTitle"),te=e.redactionEnabled?C.totalFindings>0?k(a,"redactionShieldAlertDesc"):k(a,"redactionShieldCleanDesc",{files:m.selectedFilesCount}):k(a,"redactionDisabledDesc"),W=m.selectedFilesCount>0&&y?y.content:"",q=W.length>ye,U=q?W.slice(0,ye):W,z=os($,{query:e.rankQuery,budgetPreset:e.rankBudget,autoSkeletonFallback:e.rankAutoSkeleton,redactionEnabled:e.redactionEnabled});s=z;let K=$.filter(_=>_.selected),X;if(e.llmsUseRanked&&z.packedFiles.length>0){const _=new Map(z.packedFiles.map(Q=>[Q.path,Q]));K=$.filter(Q=>_.has(Q.path)),X=new Map(z.packedFiles.map(Q=>[Q.path,{content:Q.content,skeletonized:Q.representation==="skeleton",tokens:Q.finalTokens}]))}const H=Wn({projectName:e.projectName,files:K,baseUrl:e.llmsBaseUrl,redactionEnabled:e.redactionEnabled,mode:e.mode,rankedOverrides:X});r=H;const be=e.llmsSubView==="index"?"llms.txt":"llms-full.txt",ce=H.fileCount>0?e.llmsSubView==="index"?H.llmsTxt:H.llmsFullTxt:"",de=ce.length>ye,ge=de?ce.slice(0,ye):ce;t.innerHTML=`
      <div class="app-shell">
        <header class="topbar">
          <div class="brand-group">
            <div class="brand-logo" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
                <path d="M12 18h40M12 32h26M12 46h40" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
                <circle cx="48" cy="32" r="6" fill="#34d399"/>
              </svg>
            </div>
            <div>
              <div class="brand-title-row">
                <h1 class="brand-title">${b(k(a,"appTitle"))}</h1>
                <span class="pill pill-version">${b(k(a,"versionBadge"))}</span>
                <span class="pill pill-offline">● ${b(k(a,"offlineBadge"))}</span>
              </div>
              <p class="brand-subtitle">${b(k(a,"appSubtitle"))}</p>
            </div>
          </div>

          <div class="topbar-actions">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-lang">${b(k(a,"langToggle"))}</button>
            <a class="btn btn-ghost btn-sm" href="./privacy.html">${b(k(a,"privacyLink"))}</a>
          </div>
        </header>

        <section class="ingest-bar" id="dropzone">
          <div class="ingest-info">
            <div class="ingest-title">${b(k(a,"dropHintTitle"))}</div>
            <div class="ingest-sub">${b(k(a,"dropHintSub"))}</div>
          </div>
          <div class="ingest-buttons">
            <button type="button" class="btn btn-primary" id="btn-folder">📁 ${b(k(a,"btnSelectFolder"))}</button>
            <button type="button" class="btn" id="btn-zip">📦 ${b(k(a,"btnUploadZip"))}</button>
            <button type="button" class="btn btn-sample" id="btn-sample">⚡ ${b(k(a,"btnLoadSample"))}</button>
            ${e.files.length>0?`<button type="button" class="btn btn-ghost" id="btn-clear">${b(k(a,"btnClear"))}</button>`:""}
          </div>
          <input type="file" id="input-folder" class="hidden-input" webkitdirectory directory multiple />
          <input type="file" id="input-files" class="hidden-input" multiple />
        </section>

        <section class="toolbar">
          <div class="control-group">
            <span class="control-label">${b(k(a,"modeLabel"))}<kbd class="kbd-hint">Alt+S</kbd></span>
            <div class="segmented" role="group">
              <button type="button" class="seg-btn ${e.mode==="full"?"active":""}" data-mode="full" title="${b(k(a,"shortcutModeDesc"))} (Alt+S)">${b(k(a,"modeFull"))}</button>
              <button type="button" class="seg-btn ${e.mode==="skeleton"?"active":""}" data-mode="skeleton" title="${b(k(a,"shortcutModeDesc"))} (Alt+S)">${b(k(a,"modeSkeleton"))}${v.savingsPercent>0&&e.mode==="skeleton"?` (-${v.savingsPercent}%)`:""}</button>
            </div>
          </div>

          <div class="control-group">
            <span class="control-label">${b(k(a,"budgetLabel"))}</span>
            <div class="segmented" role="group">
              ${["32k","64k","128k","200k","1M"].map(_=>`
                <button type="button" class="seg-btn ${e.budgetPreset===_?"active":""}" data-budget="${_}">${_}</button>
              `).join("")}
            </div>
          </div>

          <div class="control-group">
            <span class="control-label">${b(k(a,"formatLabel"))}</span>
            <div class="segmented" role="group">
              <button type="button" class="seg-btn ${e.format==="claude-xml"?"active":""}" data-format="claude-xml">${b(k(a,"formatClaudeXml"))}</button>
              <button type="button" class="seg-btn ${e.format==="markdown"?"active":""}" data-format="markdown">${b(k(a,"formatMarkdown"))}</button>
              <button type="button" class="seg-btn ${e.format==="jsonl"?"active":""}" data-format="jsonl">${b(k(a,"formatJsonl"))}</button>
            </div>
          </div>

          <div class="toolbar-spacer"></div>

          <label class="toggle-chip ${e.redactionEnabled?"active":""}">
            <input type="checkbox" id="chk-redaction" ${e.redactionEnabled?"checked":""} />
            <span>🛡 ${b(k(a,"redactionToggleLabel"))}</span>
          </label>

          <button type="button" class="btn btn-sm" id="btn-repack" title="${b(k(a,"shortcutRepackDesc"))} (Ctrl+Enter)">
            ↻ ${b(k(a,"btnRepack"))} <kbd class="kbd-hint">Ctrl+Enter</kbd>
          </button>

          <button type="button" class="btn btn-sm ${e.showIgnoreDrawer?"btn-primary":""}" id="btn-ignore-drawer">
            ⚙ ${b(k(a,"ignoreSettingsToggle"))}
          </button>
        </section>

        ${e.showIgnoreDrawer?`
          <section class="ignore-drawer">
            <div class="ignore-checks">
              <label class="check-row">
                <input type="checkbox" id="ig-defaults" ${e.ignoreConfig.useDefaultIgnores?"checked":""} />
                <span>${b(k(a,"ignoreDefaultLabel"))}</span>
              </label>
              <label class="check-row">
                <input type="checkbox" id="ig-env" ${e.ignoreConfig.excludeEnvFiles?"checked":""} />
                <span>${b(k(a,"ignoreEnvLabel"))}</span>
              </label>
              <label class="check-row">
                <input type="checkbox" id="ig-lock" ${e.ignoreConfig.excludeLockfiles?"checked":""} />
                <span>${b(k(a,"ignoreLockfilesLabel"))}</span>
              </label>
              <label class="check-row">
                <input type="checkbox" id="ig-bin" ${e.ignoreConfig.excludeBinaries?"checked":""} />
                <span>${b(k(a,"ignoreBinariesLabel"))}</span>
              </label>
            </div>
            <div>
              <div class="control-label" style="margin-bottom: 0.35rem;">${b(k(a,"ignoreCustomLabel"))}</div>
              <textarea
                id="ig-custom"
                class="ignore-textarea"
                placeholder="${b(k(a,"ignoreCustomPlaceholder"))}"
              >${b(e.ignoreConfig.customPatterns)}</textarea>
            </div>
          </section>
        `:""}

        ${e.files.length>0?`
          <section class="shield-banner ${I}">
            <div class="shield-head">
              <div class="shield-copy">
                <div class="shield-title">${I==="alert"?"⚠ ":I==="clean"?"🛡 ":"⛔ "}${b(j)}</div>
                <div class="shield-desc">${b(te)}</div>
              </div>
              ${C.totalFindings>0?`
                <button type="button" class="btn btn-sm" id="btn-toggle-audit">
                  ${b(e.showAuditTable?k(a,"redactionAuditToggleHide"):k(a,"redactionAuditToggleShow",{count:C.totalFindings}))}
                </button>
              `:""}
            </div>
            ${e.showAuditTable&&C.totalFindings>0?`
              <div class="audit-table-wrap">
                <table class="audit-table">
                  <thead>
                    <tr>
                      <th>${b(k(a,"auditColFile"))}</th>
                      <th>${b(k(a,"auditColLine"))}</th>
                      <th>${b(k(a,"auditColType"))}</th>
                      <th>${b(k(a,"auditColSeverity"))}</th>
                      <th>${b(k(a,"auditColPreview"))}</th>
                      <th>${b(k(a,"auditColTag"))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${C.findings.map(_=>`
                      <tr>
                        <td><code>${b(_.filePath)}</code></td>
                        <td>${_.line}:${_.column}</td>
                        <td><code>${b(_.type)}</code></td>
                        <td><span class="sev-badge sev-${_.severity}">${b(_.severity)}</span></td>
                        <td><code>${b(_.previewMasked)}</code></td>
                        <td><code>${b(_.redactionTag)}</code></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `:""}
          </section>
        `:""}

        <section class="stats-grid">
          <div class="stat-card">
            <span class="stat-label">${b(k(a,"statsTotalTokens"))}</span>
            <span class="stat-value accent">${Z(v.totalTokens)}</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">${b(k(a,"statsSavings"))}</span>
            <span class="stat-value green">${v.savedTokens>0?`-${Z(v.savedTokens)} (${v.savingsPercent}%)`:"0%"}</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">${b(k(a,"statsChunks"))}</span>
            <span class="stat-value">${v.chunks.length} × ${e.budgetPreset}</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">${b(k(a,"statsRedacted"))}</span>
            <span class="stat-value ${C.totalFindings>0?"amber":"green"}">${C.totalFindings}</span>
          </div>
        </section>

        <main class="workspace">
          <aside class="sidebar-stack">
            <section class="panel">
              <div class="panel-header">
                <h2 class="panel-title">${b(k(a,"sidebarFilesTitle"))}</h2>
                ${D>0?`<span class="pill pill-version">${b(k(a,"filesExcludedBadge",{count:D}))}</span>`:""}
              </div>
              <div class="tree-controls">
                <input
                  type="search"
                  id="input-search"
                  class="search-input"
                  value="${b(e.searchQuery)}"
                  placeholder="${b(k(a,"searchFilesPlaceholder"))}"
                />
                <div class="tree-actions-row">
                  <span>${b(k(a,"filesSelectedSummary",{selected:m.selectedFilesCount,total:$.length}))}</span>
                  <div style="display:flex; gap: 0.35rem;">
                    <button type="button" class="btn btn-ghost btn-sm" id="btn-select-all" ${$.length===0?"disabled":""}>${b(k(a,"btnSelectAll"))}</button>
                    <button type="button" class="btn btn-ghost btn-sm" id="btn-deselect-all" ${$.length===0?"disabled":""}>${b(k(a,"btnDeselectAll"))}</button>
                  </div>
                </div>
              </div>
              <div class="tree-list" id="tree-list">
                ${$.length===0?`<div class="empty-state"><h3>${b(k(a,"emptyTreeTitle"))}</h3><p>${b(k(a,"emptyTreeDesc"))}</p></div>`:h(B.children??[],0,E,P)}
              </div>
            </section>

            <section class="panel">
              <div class="panel-header">
                <h2 class="panel-title">${b(k(a,"heatmapTitle"))}</h2>
              </div>
              <div class="heatmap-body">
                ${v.folderStats.length===0?`<div style="font-size:0.8rem; color: var(--text-muted);">${b(k(a,"heatmapEmpty"))}</div>`:v.folderStats.slice(0,8).map(_=>`
                    <div class="heat-row">
                      <div class="heat-meta">
                        <span class="heat-folder">${b(_.folder)}</span>
                        <span class="heat-nums">${Z(_.tokens)} tok · ${_.sharePercent}%</span>
                      </div>
                      <div class="heat-track">
                        <div class="heat-fill" style="width: ${Math.max(2,Math.min(100,_.sharePercent))}%"></div>
                      </div>
                    </div>
                  `).join("")}
              </div>
            </section>
          </aside>

          <section class="panel">
            <div class="view-tabs-bar" role="tablist">
              <button type="button" role="tab" aria-selected="${e.activeTab==="packager"}" class="view-tab-btn ${e.activeTab==="packager"?"active":""}" data-view-tab="packager">
                📦 ${b(k(a,"tabPackager"))}
              </button>
              <button type="button" role="tab" aria-selected="${e.activeTab==="ranker"}" class="view-tab-btn ${e.activeTab==="ranker"?"active":""}" data-view-tab="ranker">
                🧠 ${b(k(a,"tabSmartRanker"))} <span class="tab-badge">${z.packedCount}/${z.totalCandidateFiles}</span>
              </button>
              <button type="button" role="tab" aria-selected="${e.activeTab==="llmstxt"}" class="view-tab-btn ${e.activeTab==="llmstxt"?"active":""}" data-view-tab="llmstxt">
                📄 ${b(k(a,"tabLlmsTxt"))} <span class="tab-badge">v1.2</span>
              </button>
            </div>

            ${e.activeTab==="packager"?`
              <div class="panel-header">
                <h2 class="panel-title">${b(k(a,"previewTitle"))}</h2>
                <div class="export-actions">
                  <button type="button" class="btn btn-primary btn-sm" id="btn-copy" title="${b(k(a,"shortcutCopyDesc"))} (Ctrl+Shift+C)" ${m.selectedFilesCount===0?"disabled":""}>
                    📋 ${b(k(a,"btnCopy"))} <kbd class="kbd-hint">Ctrl+Shift+C</kbd>
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-download-one" ${m.selectedFilesCount===0?"disabled":""}>
                    ⬇ ${b(k(a,"btnDownloadChunk",{ext:R}))}
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-download-zip" ${m.selectedFilesCount===0?"disabled":""}>
                    🗜 ${b(k(a,"btnDownloadZip"))}
                  </button>
                </div>
              </div>

              ${T?`
                <div class="budget-bar-section">
                  <div class="budget-bar-top">
                    <span>${b(k(a,"budgetUtilization",{current:T.index,total:T.totalChunks,tokens:Z(T.tokens),limit:Z(T.budgetLimit),percent:T.utilizationPercent}))}</span>
                    <span><code>${b(y.filename)}</code></span>
                  </div>
                  <div class="meter-track">
                    <div class="meter-fill ${T.utilizationPercent>90?"warn":""}" style="width: ${Math.min(100,T.utilizationPercent)}%"></div>
                  </div>
                  ${L.length>1?`
                    <div class="chunk-tabs">
                      ${L.map((_,Q)=>`
                        <button type="button" class="chunk-tab ${Q===e.activeChunkIdx?"active":""}" data-chunk-idx="${Q}">
                          ${b(k(a,"chunkTabLabel",{index:_.chunk.index}))} (${Z(_.chunk.tokens)})
                        </button>
                      `).join("")}
                    </div>
                  `:""}
                </div>
              `:""}

              ${q?`
                <div class="preview-notice">
                  ${b(k(a,"previewTruncatedNotice",{shown:Z(ye),total:Z(W.length)}))}
                </div>
              `:""}

              <pre class="preview-code" id="preview-code"></pre>
            `:e.activeTab==="ranker"?`
              <div class="panel-header">
                <h2 class="panel-title">${b(k(a,"tabSmartRanker"))}</h2>
                <div class="export-actions">
                  <button type="button" class="btn btn-primary btn-sm" id="btn-apply-ranked" ${z.packedCount===0?"disabled":""}>
                    ✓ ${b(k(a,"rankerBtnApply"))}
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-copy-ranked" ${z.packedCount===0?"disabled":""}>
                    📋 ${b(k(a,"rankerBtnCopyPack"))}
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-ranked-to-llms" ${z.packedCount===0?"disabled":""}>
                    📄 ${b(k(a,"rankerBtnToLlms"))}
                  </button>
                </div>
              </div>

              <div class="subpanel-controls">
                <div class="subpanel-row">
                  <div class="subpanel-grow">
                    <label class="control-label" for="ranker-query">${b(k(a,"rankerQueryLabel"))}</label>
                    <input
                      type="search"
                      id="ranker-query"
                      class="search-input"
                      value="${b(e.rankQuery)}"
                      placeholder="${b(k(a,"rankerQueryPlaceholder"))}"
                    />
                  </div>
                  <div class="control-group">
                    <span class="control-label">${b(k(a,"rankerBudgetLabel"))}</span>
                    <div class="segmented" role="group">
                      ${Zn.map(_=>`
                        <button type="button" class="seg-btn ${e.rankBudget===_?"active":""}" data-rank-budget="${_}">${_}</button>
                      `).join("")}
                    </div>
                  </div>
                  <label class="toggle-chip ${e.rankAutoSkeleton?"active":""}">
                    <input type="checkbox" id="chk-rank-auto-skeleton" ${e.rankAutoSkeleton?"checked":""} />
                    <span>🦴 ${b(k(a,"rankerAutoSkeletonLabel"))}</span>
                  </label>
                </div>

                <div class="mini-stats-row">
                  <div class="mini-stat">
                    <span class="mini-stat-label">${b(k(a,"rankerStatsPacked"))}</span>
                    <span class="mini-stat-val" style="color: var(--accent);">${z.packedCount} / ${z.totalCandidateFiles}</span>
                  </div>
                  <div class="mini-stat">
                    <span class="mini-stat-label">${b(k(a,"rankerStatsSkeleton"))}</span>
                    <span class="mini-stat-val" style="color: var(--green);">${z.skeletonFallbackCount}</span>
                  </div>
                  <div class="mini-stat">
                    <span class="mini-stat-label">${b(k(a,"rankerStatsExcluded"))}</span>
                    <span class="mini-stat-val" style="color: ${z.excludedCount>0?"var(--amber)":"var(--text-muted)"};">${z.excludedCount}</span>
                  </div>
                  <div class="mini-stat">
                    <span class="mini-stat-label">${b(k(a,"rankerStatsGraphEdges"))}</span>
                    <span class="mini-stat-val">${z.graph.edges.length}</span>
                  </div>
                </div>

                <div>
                  <div class="budget-bar-top" style="margin-bottom: 0.3rem;">
                    <span>${b(k(a,"rankerBudgetUsage",{used:Z(z.usedTokens),budget:Z(z.budgetTokens),percent:z.utilizationPercent,saved:Z(z.savedTokensBySkeleton)}))}</span>
                  </div>
                  <div class="meter-track">
                    <div class="meter-fill ${z.utilizationPercent>90?"warn":""}" style="width: ${Math.min(100,z.utilizationPercent)}%"></div>
                  </div>
                </div>
              </div>

              ${z.rankedFiles.length===0?`
                <div class="empty-state"><p>${b(k(a,"rankerEmpty"))}</p></div>
              `:`
                <div class="rank-table-wrap">
                  <table class="rank-table" id="ranker-table">
                    <thead>
                      <tr>
                        <th>${b(k(a,"rankerColRank"))}</th>
                        <th>${b(k(a,"rankerColFile"))}</th>
                        <th>${b(k(a,"rankerColStatus"))}</th>
                        <th>${b(k(a,"rankerColScore"))}</th>
                        <th>${b(k(a,"rankerColCentrality"))}</th>
                        <th>${b(k(a,"rankerColBm25"))}</th>
                        <th>${b(k(a,"rankerColTokens"))}</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${z.rankedFiles.map((_,Q)=>`
                        <tr class="${_.representation==="excluded"?"rank-row-excluded":""}">
                          <td>${Q+1}</td>
                          <td>
                            <code>${b(_.path)}</code>
                            ${_.matchedTerms.slice(0,4).map(qt=>`<span class="term-chip">${b(qt)}</span>`).join("")}
                          </td>
                          <td>
                            <span class="rep-badge rep-${_.representation}">
                              ${b(_.representation==="full"?k(a,"rankerStatusFull"):_.representation==="skeleton"?k(a,"rankerStatusSkeleton"):k(a,"rankerStatusExcluded"))}
                            </span>
                          </td>
                          <td><code>${_.combinedScore.toFixed(3)}</code></td>
                          <td><code>${_.centralityScore.toFixed(2)}</code> <span style="color:var(--text-dim);">(in:${_.inDegree})</span></td>
                          <td><code>${_.bm25Score.toFixed(2)}</code></td>
                          <td><code>${_.representation==="excluded"?`${Z(_.fullTokens)}`:Z(_.finalTokens)}</code></td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              `}
            `:`
              <div class="panel-header">
                <h2 class="panel-title">${b(k(a,"tabLlmsTxt"))}</h2>
                <div class="export-actions">
                  <button type="button" class="btn btn-primary btn-sm" id="btn-copy-llms" ${H.fileCount===0?"disabled":""}>
                    📋 ${b(k(a,"llmsBtnCopy",{file:be}))}
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-download-llms-txt" ${H.fileCount===0?"disabled":""}>
                    ⬇ ${b(k(a,"llmsBtnDownloadIndex"))}
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-download-llms-full" ${H.fileCount===0?"disabled":""}>
                    ⬇ ${b(k(a,"llmsBtnDownloadFull"))}
                  </button>
                  <button type="button" class="btn btn-sm" id="btn-download-llms-zip" ${H.fileCount===0?"disabled":""}>
                    🗜 ${b(k(a,"llmsBtnDownloadZip"))}
                  </button>
                </div>
              </div>

              <div class="subpanel-controls">
                <div class="subpanel-row">
                  <div class="segmented" role="group">
                    <button type="button" class="seg-btn ${e.llmsSubView==="index"?"active":""}" data-llms-sub="index">${b(k(a,"llmsSubIndex"))}</button>
                    <button type="button" class="seg-btn ${e.llmsSubView==="full"?"active":""}" data-llms-sub="full">${b(k(a,"llmsSubFull"))}</button>
                  </div>
                  <div class="subpanel-grow">
                    <label class="control-label" for="llms-base-url">${b(k(a,"llmsBaseUrlLabel"))}</label>
                    <input
                      type="text"
                      id="llms-base-url"
                      class="search-input"
                      value="${b(e.llmsBaseUrl)}"
                      placeholder="${b(k(a,"llmsBaseUrlPlaceholder"))}"
                    />
                  </div>
                  <label class="toggle-chip ${e.llmsUseRanked?"active":""}">
                    <input type="checkbox" id="chk-llms-use-ranked" ${e.llmsUseRanked?"checked":""} />
                    <span>🧠 ${b(k(a,"llmsUseRankedLabel",{count:z.packedCount}))}</span>
                  </label>
                </div>
              </div>

              <div class="llms-summary-bar">
                ${b(k(a,"llmsStatsSummary",{files:H.fileCount,indexTok:Z(H.llmsTxtTokens),fullTok:Z(H.llmsFullTxtTokens),redacted:H.redactionReport.totalFindings}))}
              </div>

              ${de?`
                <div class="preview-notice">
                  ${b(k(a,"previewTruncatedNotice",{shown:Z(ye),total:Z(ce.length)}))}
                </div>
              `:""}

              <pre class="preview-code" id="llms-preview-code"></pre>
            `}
          </section>
        </main>

        <footer class="shortcut-bar" aria-label="${b(k(a,"shortcutsLabel"))}">
          <span class="shortcut-bar-label">${b(k(a,"shortcutsLabel"))}</span>
          <span class="shortcut-item"><kbd class="kbd-hint">Ctrl+Shift+C</kbd> ${b(k(a,"shortcutCopyDesc"))}</span>
          <span class="shortcut-item"><kbd class="kbd-hint">Ctrl+Enter</kbd> ${b(k(a,"shortcutRepackDesc"))}</span>
          <span class="shortcut-item"><kbd class="kbd-hint">Alt+S</kbd> ${b(k(a,"shortcutModeDesc"))}</span>
        </footer>
      </div>
    `;const ke=t.querySelector("#preview-code");ke&&(ke.textContent=U||k(a,"previewEmpty"));const ve=t.querySelector("#llms-preview-code");ve&&(ve.textContent=ge||k(a,"llmsEmpty")),t.querySelectorAll("input[data-dir-check]").forEach(_=>{_.indeterminate=_.dataset.indeterminate==="1"}),S(t)},S=a=>{a.querySelector("#btn-lang")?.addEventListener("click",()=>{e.locale=e.locale==="en"?"zh_TW":"en",mn(e.locale),w()});const m=a.querySelector("#input-folder"),v=a.querySelector("#input-files");a.querySelector("#btn-folder")?.addEventListener("click",()=>m?.click()),a.querySelector("#btn-zip")?.addEventListener("click",()=>v?.click()),a.querySelector("#btn-sample")?.addEventListener("click",c),a.querySelector("#btn-clear")?.addEventListener("click",()=>{e.files=[],e.repoGitignore="",e.activeChunkIdx=0,e.searchQuery="",w()});const C=async(y,T)=>{if(!(!y||y.length===0))try{const R=await Ot(y,e.ignoreConfig,T);e.files=R.files,e.projectName=R.projectName,e.repoGitignore=R.repoGitignore,e.activeChunkIdx=0,e.collapsedDirs.clear(),w(),o(R.skippedCount>0?k(e.locale,"statusLoadedZipSkipped",{count:R.files.length,skipped:R.skippedCount}):k(e.locale,"statusLoadedFiles",{count:R.files.length,source:R.sourceLabel}))}catch(R){const P=R instanceof Error?R.message:String(R);o(k(e.locale,"statusErrorReading",{message:P}))}};m?.addEventListener("change",()=>void C(m.files,"folder")),v?.addEventListener("change",()=>void C(v.files,"drop"));const L=a.querySelector("#dropzone");if(L){const y=T=>{T.preventDefault(),T.stopPropagation()};["dragenter","dragover"].forEach(T=>{L.addEventListener(T,R=>{y(R),L.classList.add("drag-active")})}),["dragleave","drop"].forEach(T=>{L.addEventListener(T,R=>{y(R),L.classList.remove("drag-active")})}),L.addEventListener("drop",T=>{const R=T.dataTransfer;R&&(async()=>{try{const P=await Bs(R,e.ignoreConfig);e.files=P.files,e.projectName=P.projectName,e.repoGitignore=P.repoGitignore,e.activeChunkIdx=0,e.collapsedDirs.clear(),w(),o(P.skippedCount>0?k(e.locale,"statusLoadedZipSkipped",{count:P.files.length,skipped:P.skippedCount}):k(e.locale,"statusLoadedFiles",{count:P.files.length,source:P.sourceLabel}))}catch(P){const O=P instanceof Error?P.message:String(P);o(k(e.locale,"statusErrorReading",{message:O}))}})()})}a.querySelectorAll("[data-mode]").forEach(y=>{y.addEventListener("click",()=>{e.mode=y.dataset.mode,e.activeChunkIdx=0,w()})}),a.querySelectorAll("[data-budget]").forEach(y=>{y.addEventListener("click",()=>{e.budgetPreset=y.dataset.budget,e.activeChunkIdx=0,w()})}),a.querySelectorAll("[data-format]").forEach(y=>{y.addEventListener("click",()=>{e.format=y.dataset.format,w()})}),a.querySelector("#chk-redaction")?.addEventListener("change",y=>{e.redactionEnabled=y.target.checked,w()}),a.querySelector("#btn-repack")?.addEventListener("click",p),a.querySelector("#btn-ignore-drawer")?.addEventListener("click",()=>{e.showIgnoreDrawer=!e.showIgnoreDrawer,w()}),a.querySelector("#btn-toggle-audit")?.addEventListener("click",()=>{e.showAuditTable=!e.showAuditTable,w()}),a.querySelector("#ig-defaults")?.addEventListener("change",y=>{e.ignoreConfig.useDefaultIgnores=y.target.checked,w()}),a.querySelector("#ig-env")?.addEventListener("change",y=>{e.ignoreConfig.excludeEnvFiles=y.target.checked,w()}),a.querySelector("#ig-lock")?.addEventListener("change",y=>{e.ignoreConfig.excludeLockfiles=y.target.checked,w()}),a.querySelector("#ig-bin")?.addEventListener("change",y=>{e.ignoreConfig.excludeBinaries=y.target.checked,w()}),a.querySelector("#ig-custom")?.addEventListener("change",y=>{e.ignoreConfig.customPatterns=y.target.value,w()}),a.querySelector("#input-search")?.addEventListener("input",y=>{const T=y.target,R=T.selectionStart??T.value.length;e.searchQuery=T.value,w();const P=t.querySelector("#input-search");P&&(P.focus(),P.setSelectionRange(R,R))}),a.querySelector("#btn-select-all")?.addEventListener("click",()=>{e.files.forEach(y=>{y.selected=!0}),w()}),a.querySelector("#btn-deselect-all")?.addEventListener("click",()=>{e.files.forEach(y=>{y.selected=!1}),w()}),a.querySelectorAll("input[data-file-check]").forEach(y=>{y.addEventListener("change",()=>{const T=y.dataset.fileCheck,R=e.files.find(P=>P.path===T);R&&(R.selected=y.checked,w())})}),a.querySelectorAll("input[data-dir-check]").forEach(y=>{y.addEventListener("change",()=>{const T=y.dataset.dirCheck??"",R=T?`${T}/`:"";for(const P of e.files)P.path.startsWith(R)&&(P.selected=y.checked);w()})}),a.querySelectorAll("[data-dir-toggle]").forEach(y=>{y.addEventListener("click",()=>{const T=y.dataset.dirToggle??"";e.collapsedDirs.has(T)?e.collapsedDirs.delete(T):e.collapsedDirs.add(T),w()})}),a.querySelectorAll("[data-chunk-idx]").forEach(y=>{y.addEventListener("click",()=>{e.activeChunkIdx=Number(y.dataset.chunkIdx)||0,w()})}),a.querySelector("#btn-copy")?.addEventListener("click",d),a.querySelector("#btn-download-one")?.addEventListener("click",()=>{const y=n?.formattedChunks[e.activeChunkIdx];if(!y)return;const T=e.format==="claude-xml"?"application/xml;charset=utf-8":e.format==="jsonl"?"application/x-ndjson;charset=utf-8":"text/markdown;charset=utf-8";Ce(new Blob([y.content],{type:T}),y.filename)}),a.querySelector("#btn-download-zip")?.addEventListener("click",()=>{const y=n?.formattedChunks;if(!y||y.length===0)return;const T=vt(y.map(P=>({filename:P.filename,content:P.content}))),R=new Uint8Array(T);Ce(new Blob([R],{type:"application/zip"}),`${We(e.projectName)}-repoloom-chunks.zip`)}),a.querySelectorAll("[data-view-tab]").forEach(y=>{y.addEventListener("click",()=>{e.activeTab=y.dataset.viewTab,w()})}),a.querySelector("#ranker-query")?.addEventListener("input",y=>{const T=y.target,R=T.selectionStart??T.value.length;e.rankQuery=T.value,w();const P=t.querySelector("#ranker-query");P&&(P.focus(),P.setSelectionRange(R,R))}),a.querySelectorAll("[data-rank-budget]").forEach(y=>{y.addEventListener("click",()=>{e.rankBudget=y.dataset.rankBudget,w()})}),a.querySelector("#chk-rank-auto-skeleton")?.addEventListener("change",y=>{e.rankAutoSkeleton=y.target.checked,w()}),a.querySelector("#btn-apply-ranked")?.addEventListener("click",()=>{if(!s)return;const y=new Set(s.packedFiles.map(T=>T.path));for(const T of e.files)T.selected=y.has(T.path);e.activeChunkIdx=0,w(),o(k(e.locale,"statusAppliedRanked",{count:y.size}))}),a.querySelector("#btn-copy-ranked")?.addEventListener("click",()=>{if(!s||s.packedCount===0){o(k(e.locale,"statusNothingToCopy"));return}f(u(s))}),a.querySelector("#btn-ranked-to-llms")?.addEventListener("click",()=>{e.llmsUseRanked=!0,e.activeTab="llmstxt",w()}),a.querySelectorAll("[data-llms-sub]").forEach(y=>{y.addEventListener("click",()=>{e.llmsSubView=y.dataset.llmsSub,w()})}),a.querySelector("#llms-base-url")?.addEventListener("input",y=>{const T=y.target,R=T.selectionStart??T.value.length;e.llmsBaseUrl=T.value,w();const P=t.querySelector("#llms-base-url");P&&(P.focus(),P.setSelectionRange(R,R))}),a.querySelector("#chk-llms-use-ranked")?.addEventListener("change",y=>{e.llmsUseRanked=y.target.checked,w()}),a.querySelector("#btn-copy-llms")?.addEventListener("click",()=>{if(!r||r.fileCount===0){o(k(e.locale,"statusNothingToCopy"));return}const y=e.llmsSubView==="index"?r.llmsTxt:r.llmsFullTxt;f(y)}),a.querySelector("#btn-download-llms-txt")?.addEventListener("click",()=>{!r||r.fileCount===0||Ce(new Blob([r.llmsTxt],{type:"text/plain;charset=utf-8"}),"llms.txt")}),a.querySelector("#btn-download-llms-full")?.addEventListener("click",()=>{!r||r.fileCount===0||Ce(new Blob([r.llmsFullTxt],{type:"text/plain;charset=utf-8"}),"llms-full.txt")}),a.querySelector("#btn-download-llms-zip")?.addEventListener("click",()=>{if(!r||r.fileCount===0)return;const y=vt([{filename:"llms.txt",content:r.llmsTxt},{filename:"llms-full.txt",content:r.llmsFullTxt}]);Ce(new Blob([new Uint8Array(y)],{type:"application/zip"}),`${We(e.projectName)}-llms-txt.zip`)})},F=a=>{if(!t.isConnected){$e?.(),$e=null;return}if(a.isComposing)return;const m=a.key.toLowerCase();if((a.ctrlKey||a.metaKey)&&a.shiftKey&&!a.altKey&&(m==="c"||a.code==="KeyC")){a.preventDefault(),d();return}if((a.ctrlKey||a.metaKey)&&!a.shiftKey&&!a.altKey&&a.key==="Enter"){a.preventDefault(),p();return}a.altKey&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&(m==="s"||a.code==="KeyS")&&(a.preventDefault(),g())};window.addEventListener("keydown",F),$e=()=>window.removeEventListener("keydown",F),w()}const yt=document.getElementById("app");yt&&zs(yt);
