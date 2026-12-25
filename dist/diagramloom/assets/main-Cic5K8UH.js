(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();const dt={"app.title":"DiagramLoom Studio","app.tagline":"100% Offline SQL/Prisma ERD, Arch, Sequence & FSM Studio","app.offlineBadge":"100% Client-Side Offline","app.privacy":"Privacy","mode.erd":"SQL / Prisma → ERD","mode.arch":"DSL/JSON → Arch","mode.sequence":"Sequence Studio","mode.fsm":"State Machine (FSM)","theme.label":"Theme","theme.dark-neon":"Dark Neon","theme.blueprint":"Blueprint","theme.print-light":"Print-Clean Light","preset.label":"Preset","sample.erd.ecommerce":"SaaS E-Commerce DDL","sample.erd.ledger":"Billing Ledger DDL","sample.erd.prisma":"Prisma Schema (SaaS Blog)","sample.arch.microservices":"Microservices Cloud DSL","sample.arch.json":"JSON Event Pipeline","sample.arch.outline":"Indented Outline Tree","sample.seq.oauth2":"OAuth2 PKCE Login","sample.seq.webhook":"Webhook Settlement","sample.fsm.order":"Order Lifecycle FSM","sample.fsm.diagnostics":"FSM Static Diagnostics Demo","editor.title.erd":"SQL DDL / Prisma Editor","editor.title.arch":"Architecture DSL / JSON / Outline","editor.title.sequence":"Sequence DSL Editor","editor.title.fsm":"State Machine (stateDiagram-v2)","editor.placeholder.erd":"Paste CREATE TABLE SQL DDL or Prisma schema.prisma here...","editor.placeholder.arch":"Write [A] -> [B] : Label, indented outline, or JSON topology...","editor.placeholder.sequence":"Write Client -> Auth: POST /login, Note over Auth: Verify...","editor.placeholder.fsm":"Write [*] --> Idle, Idle --> Running : start [ready], Running --> [*]...","editor.renderNow":"Render","editor.insertSnippet":"+ Snippet","editor.clear":"Clear","editor.lines":"{count} lines","editor.hint.erd":"Supports SQL CREATE TABLE (PK/FK/UNIQUE/ALTER) & Prisma schema.prisma (model, @relation, enum).","editor.hint.arch":'Supports [A] -> [B] : Label, --> dashed, group "Name" { }, indented outline, or JSON.',"editor.hint.sequence":"Supports ->, ->>, -->, -->>, + / - activation, Note over/left/right, and == Divider ==.","editor.hint.fsm":"Supports stateDiagram-v2, [*] start/end, event [guard] / action, with unreachable, dead-end & non-deterministic analysis.","preview.title":"Interactive SVG Preview","preview.fit":"Fit","preview.reset":"100%","preview.zoomIn":"Zoom in","preview.zoomOut":"Zoom out","preview.mermaidToggle":"Mermaid","preview.mermaidTitle":"Mermaid Source Output","preview.close":"Close","action.copySvg":"Copy SVG","action.downloadSvg":"Download .svg","action.exportPng":"Export PNG","action.copyMermaid":"Copy Mermaid","status.ready":"Rendered in {ms} ms","status.erdStats":"{tables} tables · {columns} cols · {relations} relations","status.archStats":"{nodes} nodes · {edges} edges · {clusters} clusters","status.seqStats":"{participants} actors · {messages} msgs · {steps} steps","status.fsmStats":"{states} states · {transitions} transitions · {issues} issues","status.warnings":"{count} warning(s)","status.shortcuts":"Shortcuts: Ctrl+Enter Render · Ctrl+Shift+C Copy SVG · Alt+1..4 Switch Mode","toast.svgCopied":"SVG markup copied to clipboard.","toast.mermaidCopied":"Mermaid syntax copied to clipboard.","toast.svgDownloaded":"Downloaded {file}","toast.pngDownloaded":"Exported 2x PNG: {file}","toast.pngFailed":"PNG export failed in this browser context.","toast.copyFailed":"Clipboard copy failed.","toast.rendered":"Diagram refreshed ({ms} ms).","toast.snippetInserted":"Template snippet inserted.","lang.toggle":"繁體中文"},ft={"app.title":"DiagramLoom Studio","app.tagline":"100% 本機離線 SQL/Prisma ERD、架構圖、時序圖與狀態機工作室","app.offlineBadge":"100% 本機離線零上傳","app.privacy":"隱私聲明","mode.erd":"SQL / Prisma → ERD","mode.arch":"DSL/JSON → 架構圖","mode.sequence":"時序圖 Studio","mode.fsm":"狀態機 FSM","theme.label":"主題","theme.dark-neon":"Dark Neon 霓虹暗黑","theme.blueprint":"Blueprint 工程藍圖","theme.print-light":"Print-Clean 簡約列印","preset.label":"範例","sample.erd.ecommerce":"SaaS 電商 SQL DDL","sample.erd.ledger":"多租戶帳務 DDL","sample.erd.prisma":"Prisma Schema（SaaS 部落格）","sample.arch.microservices":"微服務雲端架構 DSL","sample.arch.json":"JSON 事件串流拓撲","sample.arch.outline":"純縮排大綱樹","sample.seq.oauth2":"OAuth2 PKCE 登入流程","sample.seq.webhook":"Webhook 金流結算","sample.fsm.order":"訂單生命週期 FSM","sample.fsm.diagnostics":"FSM 靜態分析範例","editor.title.erd":"SQL DDL 編輯器 · Prisma","editor.title.arch":"架構 DSL / JSON / 縮排大綱","editor.title.sequence":"時序圖 DSL 編輯器","editor.title.fsm":"狀態機編輯器 (stateDiagram-v2)","editor.placeholder.erd":"在此貼上 CREATE TABLE SQL DDL 或 Prisma schema.prisma...","editor.placeholder.arch":"輸入 [A] -> [B] : 標籤、縮排大綱或 JSON 拓撲...","editor.placeholder.sequence":"輸入 Client -> Auth: POST /login、Note over Auth: 驗證...","editor.placeholder.fsm":"輸入 [*] --> Idle、Idle --> Running : start [ready]、Running --> [*]...","editor.renderNow":"立即繪製","editor.insertSnippet":"+ 插入片段","editor.clear":"清空","editor.lines":"{count} 行","editor.hint.erd":"支援 SQL CREATE TABLE（PK/FK/UNIQUE/ALTER）與 Prisma schema.prisma（model、@relation、enum）。","editor.hint.arch":'支援 [A] -> [B] : 標籤、--> 虛線、group "名稱" { }、純縮排大綱或 JSON。',"editor.hint.sequence":"支援 ->、->>、-->、-->>、+/- 生命週期條、Note over/left/right 與 == 分隔 ==。","editor.hint.fsm":"支援 stateDiagram-v2、[*] 起訖節點、event [guard] / action，並靜態偵測不可達、死路與非決定性重複觸發。","preview.title":"互動式 SVG 預覽","preview.fit":"符合視窗","preview.reset":"100%","preview.zoomIn":"放大","preview.zoomOut":"縮小","preview.mermaidToggle":"Mermaid","preview.mermaidTitle":"Mermaid 語法輸出","preview.close":"關閉","action.copySvg":"複製 SVG","action.downloadSvg":"下載 .svg","action.exportPng":"匯出 PNG","action.copyMermaid":"複製 Mermaid","status.ready":"繪製耗時 {ms} ms","status.erdStats":"{tables} 張表 · {columns} 欄位 · {relations} 關聯","status.archStats":"{nodes} 節點 · {edges} 連線 · {clusters} 群組","status.seqStats":"{participants} 參與者 · {messages} 訊息 · {steps} 步驟","status.fsmStats":"{states} 狀態 · {transitions} 轉移 · {issues} 診斷問題","status.warnings":"{count} 則提醒","status.shortcuts":"快捷鍵：Ctrl+Enter 繪製 · Ctrl+Shift+C 複製 SVG · Alt+1..4 切換模式","toast.svgCopied":"已複製 SVG 原始碼到剪貼簿。","toast.mermaidCopied":"已複製 Mermaid 語法到剪貼簿。","toast.svgDownloaded":"已下載 {file}","toast.pngDownloaded":"已匯出 2x PNG：{file}","toast.pngFailed":"目前瀏覽器環境無法完成 PNG 匯出。","toast.copyFailed":"剪貼簿複製失敗。","toast.rendered":"圖表已更新（{ms} ms）。","toast.snippetInserted":"已插入語法範本片段。","lang.toggle":"EN"},pe={en:dt,zh_TW:ft};function W(t,e,n){let i=(pe[t]??pe.en)[e]??pe.en[e]??e;if(n)for(const[s,r]of Object.entries(n))i=i.replace(new RegExp(`\\{${s}\\}`,"g"),String(r));return i}const Ye=42,Xe=28,ut=12,je=236,ht=390,Ce=48,Le=48,Me=84,Ae=72;function mt(t){let e="",n=0,o=!1,i=!1,s=!1;for(;n<t.length;){const r=t[n],h=n+1<t.length?t[n+1]:"";if(o){if(e+=r,r==="'"&&h==="'"){e+=h,n+=2;continue}r==="'"&&(o=!1),n+=1;continue}if(i){if(e+=r,r==='"'&&h==='"'||r==="\\"&&h==='"'){e+=h,n+=2;continue}r==='"'&&(i=!1),n+=1;continue}if(s){e+=r,r==="`"&&(s=!1),n+=1;continue}if(r==="'"){o=!0,e+=r,n+=1;continue}if(r==='"'){i=!0,e+=r,n+=1;continue}if(r==="`"){s=!0,e+=r,n+=1;continue}if(r==="-"&&h==="-"){for(n+=2;n<t.length&&t[n]!==`
`;)n+=1;e+=" ";continue}if(r==="/"&&h==="*"){for(n+=2;n<t.length;){if(t[n]==="*"&&n+1<t.length&&t[n+1]==="/"){n+=2;break}n+=1}e+=" ";continue}e+=r,n+=1}return e}function se(t){const e=t.trim();return e.startsWith('"')&&e.endsWith('"')||e.startsWith("`")&&e.endsWith("`")||e.startsWith("[")&&e.endsWith("]")?e.slice(1,-1).trim():e}function $e(t){const e=[];let n="",o=null;for(let i=0;i<t.length;i+=1){const s=t[i];if(o){n+=s,(o==="["&&s==="]"||o!=="["&&s===o)&&(o=null);continue}if(s==='"'||s==="`"||s==="["){o=s,n+=s;continue}if(s==="."){e.push(se(n)),n="";continue}n+=s}return n.trim().length>0&&e.push(se(n)),e.length>=2?{schema:e[e.length-2],name:e[e.length-1]}:{name:e[0]??se(t)}}function gt(t){const e=[];let n="",o=0,i=!1,s=!1,r=!1;for(let h=0;h<t.length;h+=1){const m=t[h],y=h+1<t.length?t[h+1]:"";if(i){if(n+=m,m==="'"&&y==="'"){n+=y,h+=1;continue}m==="'"&&(i=!1);continue}if(s){if(n+=m,m==='"'&&y==='"'||m==="\\"&&y==='"'){n+=y,h+=1;continue}m==='"'&&(s=!1);continue}if(r){n+=m,m==="`"&&(r=!1);continue}if(m==="'"){i=!0,n+=m;continue}if(m==='"'){s=!0,n+=m;continue}if(m==="`"){r=!0,n+=m;continue}if(m==="("){o+=1,n+=m;continue}if(m===")"){o=Math.max(0,o-1),n+=m;continue}if(m===","&&o===0){n.trim()&&e.push(n.trim()),n="";continue}n+=m}return n.trim()&&e.push(n.trim()),e}function pt(t,e){let n=0,o=!1,i=!1,s=!1;for(let r=e;r<t.length;r+=1){const h=t[r],m=r+1<t.length?t[r+1]:"";if(o){if(h==="'"&&m==="'"){r+=1;continue}h==="'"&&(o=!1);continue}if(i){if(h==='"'&&m==='"'||h==="\\"&&m==='"'){r+=1;continue}h==='"'&&(i=!1);continue}if(s){h==="`"&&(s=!1);continue}if(h==="'"){o=!0;continue}if(h==='"'){i=!0;continue}if(h==="`"){s=!0;continue}if(h==="("){n+=1;continue}if(h===")"&&(n-=1,n===0))return r}return-1}const $t=new RegExp("\\b(?:PRIMARY\\s+KEY|NOT\\s+NULL|NULL|UNIQUE|DEFAULT|CHECK|REFERENCES|CONSTRAINT|AUTO_INCREMENT|AUTOINCREMENT|GENERATED|COLLATE|COMMENT|ON\\s+UPDATE|ON\\s+DELETE)\\b","i"),te='(?:"(?:[^"\\\\]|""|\\\\.)+"|`[^`]+`|\\[[^\\]]+\\]|[A-Za-z_][A-Za-z0-9_$]*)',ie=`(?:${te}\\s*\\.\\s*)?${te}`;function oe(t){return t.split(",").map(e=>{const n=e.trim().replace(/\s+(?:ASC|DESC)\b/i,"").trim();return se(n)}).filter(e=>e.length>0)}function yt(t){let e=0,n=!1,o=0;for(;o<t.length;){const i=t[o];if(n){if(i==="'"&&t[o+1]==="'"){o+=2;continue}i==="'"&&(n=!1),o+=1;continue}if(i==="'"){n=!0,o+=1;continue}if(i==="("){e+=1,o+=1;continue}if(i===")"){e=Math.max(0,e-1),o+=1;continue}if(e===0&&(o===0||/\s/.test(t[o-1]))){const s=t.slice(o),r=$t.exec(s);if(r&&r.index===0)return o}o+=1}return-1}function bt(t,e,n){const i=new RegExp(`^(${te})\\s+([\\s\\S]+)$`).exec(t.trim());if(!i)return null;const s=se(i[1]),r=i[2].trim(),h=yt(r),m=(h>=0?r.slice(0,h):r).replace(/\s+/g," ").trim(),y=h>=0?r.slice(h):"",c=/\bPRIMARY\s+KEY\b/i.test(y),d=c||/\bNOT\s+NULL\b/i.test(y),$=/\bUNIQUE\b/i.test(y),T=new RegExp(`\\bREFERENCES\\s+(${ie})(?:\\s*\\(\\s*(${te})\\s*\\))?`,"i").exec(y);let w=!1;return T&&(w=!0,n.push({fromTableKey:e,fromColumn:s,toTableRaw:T[1],toColumnRaw:T[2]?se(T[2]):void 0})),{name:s,type:m||"UNKNOWN",isPrimaryKey:c,isForeignKey:w,isNotNull:d,isUnique:$}}function xt(t){let n=(t.schema?`${t.schema}.${t.name}`:t.name).length*8.6+56;for(const s of t.columns){const r=(s.isPrimaryKey?30:0)+(s.isForeignKey?30:0)+(s.isUnique&&!s.isPrimaryKey?30:0)+(s.isNotNull&&!s.isPrimaryKey?30:0),h=s.name.length*7.8+s.type.length*7.2+r+58;h>n&&(n=h)}const o=Math.round(Math.min(ht,Math.max(je,n))),i=Ye+Math.max(1,t.columns.length)*Xe+ut;return{width:o,height:i}}function Ze(t,e){if(t.length===0)return{width:640,height:320};const n=new Map;t.forEach((f,u)=>{const b=xt(f);f.box={x:0,y:0,width:b.width,height:b.height},n.set(f.name.toLowerCase(),u)});const o=new Map,i=new Array(t.length).fill(0);t.forEach((f,u)=>o.set(u,new Set));for(const f of e){const u=n.get(f.toTable.toLowerCase()),b=n.get(f.fromTable.toLowerCase());u!==void 0&&b!==void 0&&u!==b&&o.get(u).add(b)}const s=new Array(t.length).fill(0),r=new Map;t.forEach((f,u)=>r.set(u,[]));const h=f=>{s[f]=1;for(const u of o.get(f)??[])s[u]!==1&&(r.get(f).push(u),i[u]+=1,s[u]===0&&h(u));s[f]=2};for(let f=0;f<t.length;f+=1)s[f]===0&&h(f);const m=new Array(t.length).fill(0),y=[];for(let f=0;f<t.length;f+=1)i[f]===0&&y.push(f);for(;y.length>0;){const f=y.shift();for(const u of r.get(f)??[])m[u]=Math.max(m[u],m[f]+1),i[u]-=1,i[u]===0&&y.push(u)}const c=new Map;for(let f=0;f<t.length;f+=1){const u=m[f];c.has(u)||c.set(u,[]),c.get(u).push(f)}const d=Math.max(3,Math.ceil(Math.sqrt(t.length))),$=[],k=Array.from(c.keys()).sort((f,u)=>f-u);for(const f of k){const u=c.get(f);u.sort((b,E)=>b-E);for(let b=0;b<u.length;b+=d)$.push(u.slice(b,b+d))}const T=$.map(f=>f.reduce((u,b)=>u+t[b].box.width,0)+Math.max(0,f.length-1)*Me),w=Math.max(...T,480);let g=Le;for(let f=0;f<$.length;f+=1){const u=$[f];let E=Ce+Math.round((w-T[f])/2),v=0;for(const p of u){const x=t[p].box;x.x=E,x.y=g,E+=x.width+Me,x.height>v&&(v=x.height)}g+=v+Ae}const l=w+Ce*2,a=Math.max(320,g-Ae+Le);return{width:l,height:a}}function wt(t){const e=[],n=t.trim();if(!n)return{tables:[],relations:[],warnings:[],width:640,height:320};const o=mt(n),i=[],s=new Map,r=[],h=new RegExp(`\\bCREATE\\s+(?:TEMP(?:ORARY)?\\s+|UNLOGGED\\s+)?TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?(${ie})\\s*\\(`,"gi");let m;for(;(m=h.exec(o))!==null;){const w=h.lastIndex-1,g=pt(o,w);if(g===-1){e.push(`Unclosed CREATE TABLE definition near "${m[1].trim()}".`);continue}const{schema:l,name:a}=$e(m[1]),f=a.toLowerCase(),u=o.slice(w+1,g),b=gt(u),E=[],v=new Set,p=new Set;for(const C of b){const A=C.replace(/\s+/g," ").trim();if(!A)continue;const B=/^(?:CONSTRAINT\s+\S+\s+)?PRIMARY\s+KEY\s*\(([^)]+)\)/i.exec(A);if(B){for(const L of oe(B[1]))v.add(L.toLowerCase());continue}const R=new RegExp(`^(?:CONSTRAINT\\s+${te}\\s+)?FOREIGN\\s+KEY(?:\\s+${te})?\\s*\\(([^)]+)\\)\\s*REFERENCES\\s+(${ie})(?:\\s*\\(([^)]+)\\))?`,"i").exec(A);if(R){const L=oe(R[1]),D=R[3]?oe(R[3]):[];L.forEach((N,P)=>{r.push({fromTableKey:f,fromColumn:N,toTableRaw:R[2],toColumnRaw:D[P]??D[0]})});continue}const q=/^(?:CONSTRAINT\s+\S+\s+)?UNIQUE(?:\s+(?:KEY|INDEX))?(?:\s+\S+)?\s*\(([^)]+)\)/i.exec(A);if(q){const L=oe(q[1]);L.length===1&&p.add(L[0].toLowerCase());continue}if(/^(?:CONSTRAINT\b|CHECK\b|INDEX\b|KEY\b|FULLTEXT\b|SPATIAL\b|EXCLUDE\b)/i.test(A))continue;const S=bt(A,f,r);S&&E.push(S)}for(const C of E){const A=C.name.toLowerCase();v.has(A)&&(C.isPrimaryKey=!0,C.isNotNull=!0),p.has(A)&&(C.isUnique=!0)}const x={name:a,schema:l,columns:E,box:{x:0,y:0,width:je,height:Ye+Xe}};if(s.has(f)){e.push(`Duplicate CREATE TABLE "${a}" replaced earlier definition.`);const C=i.findIndex(A=>A.name.toLowerCase()===f);C>=0&&(i[C]=x)}else i.push(x);s.set(f,x),h.lastIndex=g+1}const y=new RegExp(`\\bALTER\\s+TABLE\\s+(?:ONLY\\s+)?(${ie})\\s+ADD\\s+(?:CONSTRAINT\\s+${te}\\s+)?FOREIGN\\s+KEY\\s*\\(([^)]+)\\)\\s*REFERENCES\\s+(${ie})(?:\\s*\\(([^)]+)\\))?`,"gi");let c;for(;(c=y.exec(o))!==null;){const w=$e(c[1]),g=oe(c[2]),l=c[4]?oe(c[4]):[];g.forEach((a,f)=>{r.push({fromTableKey:w.name.toLowerCase(),fromColumn:a,toTableRaw:c[3],toColumnRaw:l[f]??l[0]})})}const d=[],$=new Set;for(const w of r){const g=s.get(w.fromTableKey);if(!g){e.push(`ALTER TABLE foreign key references undeclared source table "${w.fromTableKey}".`);continue}const l=$e(w.toTableRaw),a=s.get(l.name.toLowerCase());if(!a){e.push(`Foreign key ${g.name}.${w.fromColumn} references undeclared table "${l.name}".`);continue}const f=g.columns.find(C=>C.name.toLowerCase()===w.fromColumn.toLowerCase()),u=a.columns.find(C=>C.isPrimaryKey),b=w.toColumnRaw??u?.name??"id";f&&(f.isForeignKey=!0,f.references={table:a.name,column:b});const E=g.columns.filter(C=>C.isPrimaryKey).length,p=!!(f&&(f.isUnique||f.isPrimaryKey&&E===1))?"1:1":"1:N",x=`${g.name.toLowerCase()}.${w.fromColumn.toLowerCase()}->${a.name.toLowerCase()}.${b.toLowerCase()}`;$.has(x)||($.add(x),d.push({id:`rel-${d.length+1}`,fromTable:g.name,fromColumn:f?.name??w.fromColumn,toTable:a.name,toColumn:b,cardinality:p}))}i.length===0&&e.push("No CREATE TABLE statements were found in the SQL input.");const{width:k,height:T}=Ze(i,d);return{tables:i,relations:d,warnings:e,width:k,height:T}}const St=new Set(["String","Boolean","Int","BigInt","Float","Decimal","DateTime","Json","Bytes"]);function Qe(t){let e="",n=0,o=!1;for(;n<t.length;){const i=t[n],s=n+1<t.length?t[n+1]:"";if(o){if(e+=i,i==="\\"&&s==='"'){e+=s,n+=2;continue}i==='"'&&(o=!1),n+=1;continue}if(i==='"'){o=!0,e+=i,n+=1;continue}if(i==="/"&&s==="/"){for(n+=2;n<t.length&&t[n]!==`
`;)n+=1;continue}if(i==="/"&&s==="*"){for(n+=2;n<t.length;){if(t[n]==="*"&&n+1<t.length&&t[n+1]==="/"){n+=2;break}t[n]===`
`&&(e+=`
`),n+=1}continue}e+=i,n+=1}return e}function Ve(t){const e=Qe(t).trim();return!e||/\bCREATE\s+(?:TEMP(?:ORARY)?\s+|UNLOGGED\s+)?TABLE\b/i.test(e)?!1:/\b(?:model|enum)\s+[A-Za-z_][A-Za-z0-9_]*\s*\{/.test(e)}function Je(t,e,n,o){let i=0,s=!1;for(let r=e;r<t.length;r+=1){const h=t[r],m=r+1<t.length?t[r+1]:"";if(s){if(h==="\\"&&m==='"'){r+=1;continue}h==='"'&&(s=!1);continue}if(h==='"'){s=!0;continue}if(h===n)i+=1;else if(h===o&&(i-=1,i===0))return r}return-1}function le(t){return t.split(",").map(e=>e.trim().replace(/^["']|["']$/g,"")).filter(e=>e.length>0)}function Et(t,e){const o=new RegExp(`@${e}\\s*\\(`).exec(t);if(!o)return null;const i=o.index+o[0].length-1,s=Je(t,i,"(",")");return s===-1?null:t.slice(i+1,s)}function kt(t){const e=[],n=t.trim();if(!n)return{tables:[],relations:[],enums:[],warnings:[],width:640,height:320};const o=Qe(n),i=[],s=new Map,r=[],h=new Map,m=/\b(model|enum|datasource|generator|type|view)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{/g;let y;for(;(y=m.exec(o))!==null;){const E=y[1],v=y[2],p=m.lastIndex-1,x=Je(o,p,"{","}");if(x===-1){e.push(`Unclosed Prisma ${E} block "${v}".`);break}const C=o.slice(p+1,x);if(m.lastIndex=x+1,!(E==="datasource"||E==="generator")){if(E==="enum"){const A=[];for(const O of C.split(/\r?\n/)){const R=O.trim();if(!R||R.startsWith("@@"))continue;const q=/^([A-Za-z_][A-Za-z0-9_]*)\b/.exec(R);q&&A.push(q[1])}const B=v.toLowerCase();h.has(B)?(e.push(`Duplicate Prisma enum "${v}" replaced earlier definition.`),r[h.get(B)]={name:v,values:A}):(h.set(B,r.length),r.push({name:v,values:A}));continue}if(E==="model"||E==="type"||E==="view"){const A=v.toLowerCase();s.has(A)?(e.push(`Duplicate Prisma model "${v}" replaced earlier definition.`),i[s.get(A)]={name:v,body:C}):(s.set(A,i.length),i.push({name:v,body:C}))}}}const c=new Set(r.map(E=>E.name)),d=new Set(i.map(E=>E.name)),$=[],k=new Map,T=[],w=[];for(const E of i){const v=[],p=new Set,x=new Set;let C;for(const B of E.body.split(/\r?\n/)){const O=B.trim();if(!O)continue;if(O.startsWith("@@")){const Z=/^@@id\s*\(\s*\[([^\]]+)\]/.exec(O);if(Z){for(const ne of le(Z[1]))p.add(ne.toLowerCase());continue}const V=/^@@unique\s*\(\s*\[([^\]]+)\]/.exec(O);if(V){const ne=le(V[1]);ne.length===1&&x.add(ne[0].toLowerCase());continue}const J=/^@@schema\s*\(\s*"([^"]+)"\s*\)/.exec(O);if(J){C=J[1].trim();continue}continue}const R=/^([A-Za-z_][A-Za-z0-9_]*)\s+(Unsupported\([^)]*\)|[A-Za-z_][A-Za-z0-9_]*)(\[\]|\?)?(\[\]|\?)?(?:\s+(.*))?$/.exec(O);if(!R){e.push(`Model "${E.name}": skipped unrecognized line "${O}".`);continue}const q=R[1],S=R[2],L=R[3]??"",D=R[4]??"",N=R[5]??"",P=L==="[]"||D==="[]",_=L==="?"||D==="?",U=/@relation\b/.test(N),X=St.has(S)||S.startsWith("Unsupported("),H=c.has(S),ae=d.has(S);if(U||ae&&!X&&!H){const Z=Et(N,"relation");if(Z){const V=/\bfields\s*:\s*\[([^\]]+)\]/.exec(Z),J=/\breferences\s*:\s*\[([^\]]+)\]/.exec(Z);if(V){const ne=le(V[1]),ve=J?le(J[1]):[];ne.forEach((lt,ct)=>{T.push({fromModel:E.name,fromColumn:lt,toModel:S,toColumn:ve[ct]??ve[0]})})}else P&&w.push({fromModel:E.name,toModel:S})}else P&&w.push({fromModel:E.name,toModel:S});continue}const M=/@id\b/.test(N),F=/@unique\b/.test(N),K=M||!_,j=P?`${S}[]`:S;v.push({name:q,type:j,isPrimaryKey:M,isForeignKey:!1,isNotNull:K,isUnique:F})}for(const B of v){const O=B.name.toLowerCase();p.has(O)&&(B.isPrimaryKey=!0,B.isNotNull=!0),x.has(O)&&(B.isUnique=!0)}const A={name:E.name,schema:C,columns:v,box:{x:0,y:0,width:236,height:70}};$.push(A),k.set(E.name.toLowerCase(),A)}for(const E of r){const v={name:E.name,schema:"enum",columns:E.values.map(p=>({name:p,type:"ENUM",isPrimaryKey:!1,isForeignKey:!1,isNotNull:!1,isUnique:!1})),box:{x:0,y:0,width:236,height:70}};$.push(v)}const g=[],l=new Set,a=new Set;for(const E of T){const v=k.get(E.fromModel.toLowerCase());if(!v)continue;const p=k.get(E.toModel.toLowerCase());if(!p){e.push(`Prisma @relation on ${v.name}.${E.fromColumn} references undeclared model "${E.toModel}".`);continue}const x=v.columns.find(L=>L.name.toLowerCase()===E.fromColumn.toLowerCase()),C=p.columns.find(L=>L.isPrimaryKey),A=E.toColumn??C?.name??"id";x?(x.isForeignKey=!0,x.references={table:p.name,column:A}):e.push(`Prisma @relation on ${v.name} references missing scalar field "${E.fromColumn}".`);const B=v.columns.filter(L=>L.isPrimaryKey).length,R=!!(x&&(x.isUnique||x.isPrimaryKey&&B===1))?"1:1":"1:N",q=`${v.name.toLowerCase()}.${E.fromColumn.toLowerCase()}->${p.name.toLowerCase()}.${A.toLowerCase()}`;if(l.has(q))continue;l.add(q);const S=[v.name.toLowerCase(),p.name.toLowerCase()].sort().join("<->");a.add(S),g.push({id:`rel-${g.length+1}`,fromTable:v.name,fromColumn:x?.name??E.fromColumn,toTable:p.name,toColumn:A,cardinality:R})}const f=new Set(w.map(E=>`${E.fromModel.toLowerCase()}->${E.toModel.toLowerCase()}`));for(const E of w){const v=E.fromModel.toLowerCase(),p=E.toModel.toLowerCase();if(v>=p||!f.has(`${p}->${v}`))continue;const x=[v,p].sort().join("<->");if(a.has(x))continue;a.add(x);const C=k.get(v),A=k.get(p);if(!C||!A)continue;const B=C.columns.find(R=>R.isPrimaryKey)?.name??"id",O=A.columns.find(R=>R.isPrimaryKey)?.name??"id";g.push({id:`rel-${g.length+1}`,fromTable:C.name,fromColumn:B,toTable:A.name,toColumn:O,cardinality:"1:N"})}$.length===0&&e.push("No Prisma model or enum blocks were found in the schema input.");const{width:u,height:b}=Ze($,g);return{tables:$,relations:g,enums:r,warnings:e,width:u,height:b}}const Tt=[{id:"erd-saas-ecommerce",mode:"erd",titleKey:"sample.erd.ecommerce",source:`-- SaaS E-Commerce Core Schema (PostgreSQL DDL)
CREATE TABLE organizations (
  id UUID PRIMARY KEY,
  slug VARCHAR(64) NOT NULL UNIQUE,
  plan_tier VARCHAR(32) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE users (
  id UUID PRIMARY KEY,
  org_id UUID NOT NULL REFERENCES organizations(id),
  email VARCHAR(160) NOT NULL UNIQUE,
  role VARCHAR(32) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE user_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id),
  display_name VARCHAR(120) NOT NULL,
  timezone VARCHAR(48) NOT NULL,
  avatar_url TEXT
);

CREATE TABLE products (
  id UUID PRIMARY KEY,
  org_id UUID NOT NULL REFERENCES organizations(id),
  sku VARCHAR(48) NOT NULL UNIQUE,
  unit_price NUMERIC(12, 2) NOT NULL,
  in_stock INTEGER NOT NULL
);

CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  status VARCHAR(24) NOT NULL,
  total_amount NUMERIC(12, 2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE order_items (
  order_id UUID NOT NULL,
  product_id UUID NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price NUMERIC(12, 2) NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE payments (
  id UUID PRIMARY KEY,
  order_id UUID NOT NULL UNIQUE,
  provider VARCHAR(32) NOT NULL,
  paid_amount NUMERIC(12, 2) NOT NULL,
  settled_at TIMESTAMPTZ
);

ALTER TABLE payments
  ADD CONSTRAINT fk_payments_order
  FOREIGN KEY (order_id) REFERENCES orders(id);
`},{id:"erd-billing-ledger",mode:"erd",titleKey:"sample.erd.ledger",source:`-- Multi-Tenant Billing & Ledger Schema
CREATE TABLE accounts (
  id BIGINT PRIMARY KEY,
  owner_email VARCHAR(160) NOT NULL UNIQUE,
  currency CHAR(3) NOT NULL
);

CREATE TABLE invoices (
  id BIGINT PRIMARY KEY,
  account_id BIGINT NOT NULL REFERENCES accounts(id),
  amount_cents BIGINT NOT NULL,
  status VARCHAR(24) NOT NULL
);

CREATE TABLE ledger_entries (
  id BIGINT PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoices(id),
  direction VARCHAR(8) NOT NULL,
  delta_cents BIGINT NOT NULL,
  recorded_at TIMESTAMP NOT NULL
);
`},{id:"erd-prisma-saas",mode:"erd",titleKey:"sample.erd.prisma",source:`// Prisma Schema -> Instant ERD + Mermaid erDiagram
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  ADMIN
  EDITOR
  MEMBER
}

enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  role      Role     @default(MEMBER)
  profile   Profile?
  posts     Post[]
  comments  Comment[]
  createdAt DateTime @default(now())
}

model Profile {
  id     Int     @id @default(autoincrement())
  bio    String?
  userId Int     @unique
  user   User    @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model Post {
  id        Int        @id @default(autoincrement())
  title     String
  status    PostStatus @default(DRAFT)
  authorId  Int
  author    User       @relation(fields: [authorId], references: [id])
  comments  Comment[]
  createdAt DateTime   @default(now())
}

model Comment {
  id       Int    @id @default(autoincrement())
  body     String
  postId   Int
  authorId Int
  post     Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  author   User   @relation(fields: [authorId], references: [id])
}
`},{id:"arch-microservices-cloud",mode:"arch",titleKey:"sample.arch.microservices",source:`# Microservices Cloud Architecture (DSL + Clusters)
group "Edge Layer" {
  [Web SPA] -> [CDN Edge] : HTTPS
  [Mobile Client] -> [API Gateway] : HTTPS / HTTP3
  [CDN Edge] -> [API Gateway] : Origin Fetch
}

group "Core Platform" {
  [API Gateway] -> [Auth Service] : gRPC Verify
  [API Gateway] -> [Order Service] : REST
  [API Gateway] -> [Catalog Service] : REST
  [Order Service] --> [[Kafka Event Bus]] : OrderCreated
  [Kafka Event Bus] --> [Billing Worker] : Async Consume
  [Kafka Event Bus] --> [Notification Worker] : Dispatch
}

group "Data & External" {
  [Auth Service] -> {{Redis Session Cache}} : Token Lookup
  [Order Service] -> [(Postgres Primary)] : ACID Write
  [Catalog Service] -> {{Redis Session Cache}} : Read-Through
  [Catalog Service] -> [(Postgres Primary)] : SQL Query
  [Billing Worker] -> ((Stripe API)) : Charge Webhook
}
`},{id:"arch-json-pipeline",mode:"arch",titleKey:"sample.arch.json",source:`{
  "nodes": [
    { "id": "sdk", "label": "Telemetry Client", "group": "Ingestion", "shape": "client" },
    { "id": "collector", "label": "Ingest API", "group": "Ingestion", "shape": "service" },
    { "id": "stream", "label": "Kafka Stream", "group": "Streaming", "shape": "queue" },
    { "id": "aggregator", "label": "Rollup Worker", "group": "Streaming", "shape": "service" },
    { "id": "warehouse", "label": "Analytics DB", "group": "Storage", "shape": "database" },
    { "id": "cache", "label": "Redis Cache", "group": "Storage", "shape": "cache" }
  ],
  "edges": [
    { "from": "sdk", "to": "collector", "label": "Batch HTTPS" },
    { "from": "collector", "to": "stream", "label": "Publish", "style": "dashed" },
    { "from": "stream", "to": "aggregator", "label": "Consume", "style": "dashed" },
    { "from": "aggregator", "to": "warehouse", "label": "Bulk Insert" },
    { "from": "aggregator", "to": "cache", "label": "Update KPI" }
  ]
}`},{id:"arch-indented-outline",mode:"arch",titleKey:"sample.arch.outline",source:`# Pure Indented Outline (Zero Symbols Required)
Web Portal
  API Gateway | HTTPS
    Auth Service | JWT Check
      Redis Cache | Session
      Identity DB | User Lookup
    Checkout Service | REST
      Order DB | Persist
      Event Queue | Publish
        Email Worker | Notify
`},{id:"seq-oauth2-login",mode:"sequence",titleKey:"sample.seq.oauth2",source:`# OAuth2 PKCE Login & Token Exchange
actor Client as "Web Client"
participant Auth as "Auth Server"
database IdentityDB as "Identity DB"
database Cache as "Redis Cache"
participant API as "Resource API"

== PKCE Authorization ==
Client ->+ Auth: GET /authorize (code_challenge)
Auth -> IdentityDB: Validate client_id & redirect_uri
IdentityDB --> Auth: Client config OK
Auth -->>- Client: 302 Redirect + authorization_code

== Token Exchange ==
Client ->+ Auth: POST /oauth/token (code_verifier)
Auth -> Auth: Verify SHA-256 PKCE hash
Note over Auth, Cache: Store short-lived refresh session
Auth -> Cache: SETEX refresh_token (7d)
Cache --> Auth: OK
Auth -->>- Client: 200 OK (access_token + JWT)

== Authenticated API Call ==
Client ->+ API: GET /v1/projects (Bearer JWT)
Note right of API: Stateless JWKS signature check
API -->>- Client: 200 OK (Projects JSON)
`},{id:"seq-webhook-payment",mode:"sequence",titleKey:"sample.seq.webhook",source:`# Async Webhook Payment Settlement
actor Buyer
participant Checkout as "Checkout API"
participant Gateway as "Payment Gateway"
database Ledger as "Ledger DB"

Buyer ->+ Checkout: POST /checkout/confirm
Checkout ->+ Gateway: Create PaymentIntent
Gateway -->>- Checkout: client_secret
Checkout -->>- Buyer: 202 Pending Confirmation

== Async Settlement Webhook ==
Gateway ->>+ Checkout: POST /webhooks/paid (HMAC)
Checkout -> Checkout: Verify HMAC signature
Checkout -> Ledger: INSERT settled_payment
Ledger --> Checkout: Committed
Note over Checkout: Idempotency key prevents double credit
Checkout -->>- Gateway: 200 ACK
`},{id:"fsm-order-lifecycle",mode:"fsm",titleKey:"sample.fsm.order",source:`stateDiagram-v2
  %% Order & Payment Fulfillment Finite State Machine
  state "Pending Payment" as Pending
  state "Order Shipped" as Shipped

  [*] --> Draft
  Draft : Customer editing cart
  Draft --> Pending : submit [items > 0]
  Pending --> Paid : pay [authorized] / captureFunds
  Pending --> Cancelled : cancel / releaseStock
  Paid --> Shipped : dispatch [inStock] / emitTracking
  Paid --> Refunded : refund / creditCard
  Shipped --> Delivered : confirmDelivery
  Delivered --> [*]
  Cancelled --> [*]
  Refunded --> [*]
`},{id:"fsm-diagnostics-demo",mode:"fsm",titleKey:"sample.fsm.diagnostics",source:`stateDiagram-v2
  %% Static Analyzer Demo: Unreachable, Dead-End & Non-Deterministic Triggers
  [*] --> Idle
  Idle --> Running : start [ready]
  Idle --> Standby : start [ready]
  Running --> Failed : timeout
  Running --> Completed : finish
  Completed --> [*]
  LegacyMode --> LegacyMode : heartbeat
`}];function Se(t){return Tt.filter(e=>e.mode===t)}function ce(t){return Se(t)[0]}const vt=152,Ct=248,Lt=58,Mt=64,Ie=48,Re=86,Ne=96,Pe=56,De=56,de=20,ye=36,Be=18,he={db:"database",database:"database",sql:"database",store:"database",storage:"database",cache:"cache",redis:"cache",queue:"queue",mq:"queue",bus:"queue",stream:"queue",client:"client",ui:"client",web:"client",mobile:"client",external:"external",ext:"external",cdn:"external",service:"service",svc:"service",api:"service",worker:"service"};function ue(t){const e=t.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");if(e)return e;let n=0;for(let o=0;o<t.length;o+=1)n=n*31+t.charCodeAt(o)>>>0;return`node_${n.toString(36)}`}function Ee(t,e){if(e){const o=e.trim().toLowerCase();if(he[o])return he[o]}const n=t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase();return/\b(db|database|postgres|postgresql|mysql|mariadb|sqlite|mongo|mongodb|dynamodb|warehouse|s3|bucket|blob|storage|ledger)\b/.test(n)?"database":/\b(redis|cache|memcached|elasticache|valkey)\b/.test(n)?"cache":/\b(kafka|queue|sqs|sns|rabbitmq|nats|pubsub|bus|broker|eventbridge|stream|kinesis)\b/.test(n)?"queue":/\b(client|browser|web\s*app|mobile|ios|android|frontend|spa|dashboard|portal|user)\b/.test(n)?"client":/\b(external|stripe|oauth|cdn|cloudflare|webhook|smtp|twilio|sendgrid|3rd|third[- ]party|dns)\b/.test(n)?"external":"service"}function et(t){let e=t.trim(),n;const o=/^(.*)\s+\(([a-zA-Z]+)\)$/.exec(e);o&&he[o[2].toLowerCase()]&&(n=he[o[2].toLowerCase()],e=o[1].trim()),e.startsWith("[(")&&e.endsWith(")]")?(n=n??"database",e=e.slice(2,-2).trim()):e.startsWith("[[")&&e.endsWith("]]")?(n=n??"queue",e=e.slice(2,-2).trim()):e.startsWith("((")&&e.endsWith("))")?(n=n??"external",e=e.slice(2,-2).trim()):e.startsWith("{{")&&e.endsWith("}}")?(n=n??"cache",e=e.slice(2,-2).trim()):(e.startsWith("[")&&e.endsWith("]")||e.startsWith("(")&&e.endsWith(")"))&&(e=e.slice(1,-1).trim());let i,s;const r=/^([a-zA-Z_][a-zA-Z0-9_-]*)\s*:\s*(.+)$/.exec(e);r?(i=r[1].trim(),s=r[2].trim()):(s=e,i=ue(s));const h=n??Ee(s);return{id:i,label:s,shape:h}}function At(t,e){const n=new Map,o=[];let i;try{i=JSON.parse(t)}catch(c){return e.push(`Invalid JSON topology: ${c instanceof Error?c.message:"Syntax error"}`),{nodes:[],edges:[]}}if(!i||typeof i!="object")return e.push("JSON topology root must be an object."),{nodes:[],edges:[]};const s=i,r=Array.isArray(s.nodes)?s.nodes:Array.isArray(s.services)?s.services:[],h=(c,d)=>{const $=c.trim(),k=n.get($);if(k)return d?.label&&(k.label=d.label),d?.group&&(k.group=d.group),d?.shape&&(k.shape=Ee(k.label,d.shape)),$;const T=d?.label?.trim()||$;return n.set($,{id:$,label:T,group:d?.group?.trim()||void 0,shape:Ee(T,d?.shape)}),$};for(const c of r){if(typeof c=="string"&&c.trim()){h(ue(c),{label:c.trim()});continue}if(c&&typeof c=="object"){const d=c,$=typeof d.id=="string"?d.id:typeof d.name=="string"?ue(d.name):typeof d.label=="string"?ue(d.label):"";if(!$)continue;const k=typeof d.label=="string"?d.label:typeof d.name=="string"?d.name:$,T=typeof d.group=="string"?d.group:typeof d.cluster=="string"?d.cluster:typeof d.tier=="string"?d.tier:void 0,w=typeof d.shape=="string"?d.shape:typeof d.type=="string"?d.type:void 0;h($,{label:k,group:T,shape:w})}}const m=Array.isArray(s.clusters)?s.clusters:Array.isArray(s.groups)?s.groups:[];for(const c of m){if(!c||typeof c!="object")continue;const d=c,$=typeof d.label=="string"?d.label:typeof d.name=="string"?d.name:typeof d.id=="string"?d.id:"",k=Array.isArray(d.nodes)?d.nodes:Array.isArray(d.members)?d.members:[];if($)for(const T of k)typeof T=="string"&&T.trim()&&h(T.trim(),{group:$})}const y=Array.isArray(s.edges)?s.edges:Array.isArray(s.links)?s.links:Array.isArray(s.connections)?s.connections:[];for(const c of y){if(!c||typeof c!="object")continue;const d=c,$=typeof d.from=="string"?d.from:typeof d.source=="string"?d.source:"",k=typeof d.to=="string"?d.to:typeof d.target=="string"?d.target:"";if(!$.trim()||!k.trim())continue;const T=h($.trim()),w=h(k.trim()),g=typeof d.label=="string"&&d.label.trim()?d.label.trim():void 0,l=d.style==="dashed"||d.dashed===!0?"dashed":"solid";o.push({from:T,to:w,label:g,style:l})}return{nodes:Array.from(n.values()),edges:o}}function tt(t){let e=0;for(let n=0;n<t.length;n+=1)if(t[n]===" ")e+=1;else if(t[n]==="	")e+=2;else break;return e}function It(t){let e=0,n=0;const o=[];let i=0,s=0;for(;s<t.length;){const c=t[s];if(c==="["?e+=1:c==="]"?e=Math.max(0,e-1):c==="("?n+=1:c===")"&&(n=Math.max(0,n-1)),e===0&&n===0){const d=t.slice(s,s+3),$=t.slice(s,s+2);if(d==="-->"||d==="<->"){o.push({op:d,left:t.slice(i,s).trim()}),s+=3,i=s;continue}if($==="->"||$==="=>"){o.push({op:$,left:t.slice(i,s).trim()}),s+=2,i=s;continue}}s+=1}if(o.length===0)return null;let r=t.slice(i).trim(),h;e=0,n=0;for(let c=0;c<r.length;c+=1){const d=r[c];if(d==="[")e+=1;else if(d==="]")e=Math.max(0,e-1);else if(d==="(")n+=1;else if(d===")")n=Math.max(0,n-1);else if(d===":"&&e===0&&n===0){h=r.slice(c+1).trim()||void 0,r=r.slice(0,c).trim();break}}const m=[...o.map(c=>c.left),r].filter(c=>c.length>0),y=o.map(c=>c.op);return m.length<2?null:{nodes:m,ops:y,edgeLabel:h}}function Rt(t){const e=new Map,n=[],o=t.split(/\r?\n/),i=[],s=[],r=()=>{if(i.length>0)return i[i.length-1];if(s.length>0)return s[s.length-1].name},h=(m,y)=>{const c=et(m),d=e.get(c.id);if(d)return!d.group&&y&&(d.group=y),c.shape!=="service"&&d.shape==="service"&&(d.shape=c.shape),d;const $={id:c.id,label:c.label,group:y,shape:c.shape};return e.set(c.id,$),$};for(const m of o){const y=m.trim();if(!y||y.startsWith("#")||y.startsWith("//"))continue;const c=tt(m);for(;s.length>0&&c<=s[s.length-1].indent;)s.pop();if(y==="}"){i.length>0&&i.pop();continue}const d=/^(?:group|cluster|tier|layer|subgraph)\s+(?:"([^"]+)"|'([^']+)'|([^{]+))\s*\{$/i.exec(y);if(d){const w=(d[1]??d[2]??d[3]).trim();w&&i.push(w);continue}const $=It(y);if(!$&&y.endsWith(":")&&y.length>1){const w=y.slice(0,-1).replace(/^(?:group|cluster|tier|layer)\s+/i,"").replace(/^["']|["']$/g,"").trim();w&&s.push({indent:c,name:w});continue}const k=r();if($){const w=$.nodes.map((g,l)=>h(g,l===0||k?k:void 0));for(let g=0;g<$.ops.length;g+=1){const l=$.ops[g],a=w[g],f=w[g+1];if(!a||!f)continue;const b=g===$.ops.length-1?$.edgeLabel:void 0;if(l==="<->")n.push({from:a.id,to:f.id,label:b,style:"solid"}),n.push({from:f.id,to:a.id,style:"dashed"});else{const E=l==="-->"?"dashed":"solid";n.push({from:a.id,to:f.id,label:b,style:E})}}continue}const T=y.replace(/^[-*+]\s+/,"").trim();T&&h(T,k)}return{nodes:Array.from(e.values()),edges:n}}function Nt(t){const e=new Map,n=[],o=[],i=t.split(/\r?\n/);for(const s of i){const r=s.trim();if(!r||r.startsWith("#")||r.startsWith("//"))continue;const h=tt(s),m=r.replace(/^[-*+]\s+/,"").replace(/:$/,"").trim();if(!m)continue;let y=m,c;const d=m.indexOf("|");d>0&&(y=m.slice(0,d).trim(),c=m.slice(d+1).trim()||void 0);const $=et(y);for(e.has($.id)||e.set($.id,{id:$.id,label:$.label,shape:$.shape});o.length>0&&o[o.length-1].indent>=h;)o.pop();if(o.length>0){const k=o[o.length-1];k.id!==$.id&&n.push({from:k.id,to:$.id,label:c,style:"solid"})}o.push({indent:h,id:$.id})}return{nodes:Array.from(e.values()),edges:n}}function Pt(t,e,n){if(t.length===0)return{nodes:[],edges:[],clusters:[],warnings:n,hasCycles:!1,width:640,height:320};const o=new Map;t.forEach((S,L)=>o.set(S.id,L));const i=[],s=new Set;for(const S of e){if(!o.has(S.from)||!o.has(S.to))continue;const L=`${S.from}->${S.to}|${S.label??""}|${S.style}`;s.has(L)||(s.add(L),i.push({id:`edge-${i.length+1}`,from:S.from,to:S.to,label:S.label,style:S.style,isCycleBackEdge:!1}))}const r=new Map;t.forEach((S,L)=>r.set(L,[]));for(const S of i)r.get(o.get(S.from)).push(S);const h=new Array(t.length).fill(0);let m=!1;const y=S=>{h[S]=1;for(const L of r.get(S)??[]){const D=o.get(L.to);S===D||h[D]===1?(L.isCycleBackEdge=!0,m=!0):h[D]===0&&y(D)}h[S]=2};for(let S=0;S<t.length;S+=1)h[S]===0&&y(S);m&&n.push("Cycle detected in architecture graph; applied cycle-safe layered fallback.");const c=new Map,d=new Map,$=new Array(t.length).fill(0);t.forEach((S,L)=>{c.set(L,[]),d.set(L,[])});for(const S of i){if(S.isCycleBackEdge)continue;const L=o.get(S.from),D=o.get(S.to);c.get(L).push(D),d.get(D).push(L),$[D]+=1}const k=new Array(t.length).fill(0),T=[];for(let S=0;S<t.length;S+=1)$[S]===0&&T.push(S);for(;T.length>0;){const S=T.shift();for(const L of c.get(S)??[])k[L]<k[S]+1&&(k[L]=k[S]+1),$[L]-=1,$[L]===0&&T.push(L)}const w=Math.max(...k,0),g=Array.from({length:w+1},()=>[]);for(let S=0;S<t.length;S+=1)g[k[S]].push(S);const l=new Map;let a=0;for(const S of t)S.group&&!l.has(S.group)&&l.set(S.group,a++);const f=new Array(t.length).fill(0),u=()=>{for(const S of g)S.forEach((L,D)=>{f[L]=D})};u();const b=(S,L)=>{const D=g[S],N=new Map;for(const P of D){const _=L.get(P)??[];if(_.length===0)N.set(P,f[P]);else{const U=_.reduce((X,H)=>X+f[H],0)/_.length;N.set(P,U)}}D.sort((P,_)=>{const U=t[P].group?l.get(t[P].group):9999,X=t[_].group?l.get(t[_].group):9999;if(U!==X)return U-X;const H=(N.get(P)??0)-(N.get(_)??0);return Math.abs(H)>.001?H:P-_}),u()};for(let S=0;S<3;S+=1){for(let L=1;L<g.length;L+=1)b(L,d);for(let L=g.length-2;L>=0;L-=1)b(L,c)}const E=t.map(S=>({width:Math.round(Math.min(Ct,Math.max(vt,S.label.length*8.4+54))),height:S.shape==="database"?Mt:Lt})),v=g.map(S=>{let L=0;for(let D=0;D<S.length;D+=1){const N=S[D];if(D>0){const P=t[S[D-1]].group,_=t[N].group;L+=P!==_?Re:Ie}L+=E[N].width}return L}),p=Math.max(...v,520),x=new Array(t.length);let C=De+ye;for(let S=0;S<g.length;S+=1){const L=g[S];if(L.length===0)continue;let D=Pe+de+Math.round((p-v[S])/2),N=0;for(let P=0;P<L.length;P+=1){const _=L[P];if(P>0){const X=t[L[P-1]].group,H=t[_].group;D+=X!==H?Re:Ie}const U=E[_];x[_]={id:t[_].id,label:t[_].label,group:t[_].group,shape:t[_].shape,rank:S,order:P,box:{x:D,y:C,width:U.width,height:U.height}},D+=U.width,U.height>N&&(N=U.height)}C+=N+Ne}const A=new Map;for(const S of x)S.group&&(A.has(S.group)||A.set(S.group,[]),A.get(S.group).push(S));const B=[];let O=1;for(const[S,L]of A.entries()){const D=Math.min(...L.map(U=>U.box.x)),N=Math.min(...L.map(U=>U.box.y)),P=Math.max(...L.map(U=>U.box.x+U.box.width)),_=Math.max(...L.map(U=>U.box.y+U.box.height));B.push({id:`cluster-${O++}`,label:S,nodeIds:L.map(U=>U.id),box:{x:D-de,y:N-ye,width:P-D+de*2,height:_-N+ye+Be}})}const R=p+(Pe+de)*2,q=Math.max(320,C-Ne+De+Be);return{nodes:x,edges:i,clusters:B,warnings:n,hasCycles:m,width:R,height:q}}function Dt(t){const e=[],n=t.trim();if(!n)return{nodes:[],edges:[],clusters:[],warnings:[],hasCycles:!1,width:640,height:320};let o;return n.startsWith("{")&&!n.startsWith("{{")||/^\[\s*\{/.test(n)?o=At(n,e):o=n.split(/\r?\n/).map(h=>h.trim()).filter(h=>h&&!h.startsWith("#")&&!h.startsWith("//")).some(h=>/(?:-->|<->|->|=>)/.test(h)||/^(?:group|cluster|tier|layer|subgraph)\s+/i.test(h))?Rt(n):Nt(n),o.nodes.length===0&&e.length===0&&e.push("No architecture nodes were found in the input."),Pt(o.nodes,o.edges,e)}const Bt=128,Ot=216,ke=44,_t=192,Oe=64,nt=36,_e=56,Ut=60,qt=48,Ft=44;function Kt(t){const e=t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase();return/\b(user|actor|client|browser|mobile|customer)\b/.test(e)?"actor":/\b(db|database|postgres|mysql|redis|cache|store|storage|vault|ledger)\b/.test(e)?"database":"service"}function Wt(t){switch(t){case"-->>":return"reply-async";case"-->":return"reply";case"->>":return"async";case"->":default:return"sync"}}function ot(t){return t.kind==="note"?Ut:t.kind==="divider"?qt:t.from===t.to?_e+16:_e}function zt(){return nt+ke}function Ht(t){const e=[];if(!t.trim())return{participants:[],messages:[],steps:[],activations:[],warnings:[],width:640,height:300};const o=[],i=new Map,s=[],r=[],h=(a,f,u)=>{const b=a.trim(),E=b.toLowerCase(),v=i.get(E);if(v)return f&&(v.label=f),u&&(v.kind=u),v;const p=f?.trim()||b,x=Math.round(Math.min(Ot,Math.max(Bt,p.length*8.4+44))),C={id:b,label:p,kind:u??Kt(p),x:0,width:x};return o.push(C),i.set(E,C),C},m=t.split(/\r?\n/);for(let a=0;a<m.length;a+=1){const f=a+1,u=m[a].trim();if(!u||u.startsWith("#")||u.startsWith("//")||u.startsWith("%%"))continue;const b=/^(participant|actor|database)\s+("[^"]+"|'[^']+'|[^\s]+)(?:\s+as\s+(?:"([^"]+)"|'([^']+)'|(.+)))?$/i.exec(u);if(b){const x=b[1].toLowerCase(),C=x==="actor"?"actor":x==="database"?"database":"service",A=b[2].replace(/^["']|["']$/g,"").trim(),B=(b[3]??b[4]??b[5])?.trim();h(A,B??A,C);continue}const E=/^==\s*(.+?)\s*==$/.exec(u);if(E){s.push({kind:"divider",id:`step-${s.length+1}`,label:E[1].trim(),lineNumber:f});continue}const v=/^Note\s+(over|left\s+of|right\s+of)\s+([^:]+):\s*(.+)$/i.exec(u);if(v){const x=v[1].toLowerCase().replace(/\s+/g," "),C=x==="left of"?"left":x==="right of"?"right":"over",A=v[2].split(",").map(O=>O.trim()).filter(Boolean).map(O=>h(O).id),B=v[3].trim();A.length>0&&B&&s.push({kind:"note",id:`step-${s.length+1}`,position:C,participants:A,text:B,lineNumber:f});continue}const p=/^([^:\->]+?)\s*(-->>|-->|->>|->)([+-])?\s*([^:]+?)(?:\s*:\s*(.*))?$/.exec(u);if(p){const x=p[1].trim(),C=p[2],A=p[3],B=p[4].trim(),O=(p[5]??"").trim();if(x&&B){const R=h(x),q=h(B),S={kind:"message",id:`msg-${r.length+1}`,from:R.id,to:q.id,label:O,style:Wt(C),activateTarget:A==="+"?!0:void 0,deactivateSource:A==="-"?!0:void 0,lineNumber:f};r.push(S),s.push(S);continue}}e.push(`Line ${f}: Could not parse "${u}".`)}const y=new Map;o.forEach((a,f)=>y.set(a.id,f));const c=new Array(Math.max(0,o.length-1)).fill(_t);for(let a=0;a<o.length-1;a+=1){const f=(o[a].width+o[a+1].width)/2+44;c[a]=Math.max(c[a],Math.ceil(f))}for(const a of r){const f=y.get(a.from),u=y.get(a.to);if(f===void 0||u===void 0||f===u)continue;const b=Math.min(f,u);if(Math.max(f,u)-b===1&&a.label.length>0){const v=Math.min(340,Math.ceil(a.label.length*7.6+56));c[b]=Math.max(c[b],v)}}if(o.length>0){let a=Oe+Math.ceil(o[0].width/2);o[0].x=a;for(let f=1;f<o.length;f+=1)a+=c[f-1],o[f].x=a}const d=[],$=r.some(a=>a.activateTarget||a.deactivateSource),k=new Map;if(s.forEach((a,f)=>{if(a.kind!=="message")return;if($){if(a.activateTarget){const b=k.get(a.to)??[];b.push({startStepIndex:f,caller:a.from}),k.set(a.to,b)}if(a.deactivateSource){const b=k.get(a.from)??[],E=b.pop();E&&d.push({participantId:a.from,startStepIndex:E.startStepIndex,endStepIndex:f,depth:b.length})}return}const u=a.style==="reply"||a.style==="reply-async";if(!u&&a.from!==a.to){const b=k.get(a.to)??[];b.push({startStepIndex:f,caller:a.from}),k.set(a.to,b)}else if(u&&a.from!==a.to){const b=k.get(a.from)??[];let E=-1;for(let v=b.length-1;v>=0;v-=1)if(b[v].caller===a.to){E=v;break}if(E>=0){const[v]=b.splice(E,1);d.push({participantId:a.from,startStepIndex:v.startStepIndex,endStepIndex:f,depth:b.length})}}}),$&&s.length>0)for(const[a,f]of k.entries())f.forEach((u,b)=>{d.push({participantId:a,startStepIndex:u.startStepIndex,endStepIndex:s.length-1,depth:b})});const T=o[o.length-1],w=T?T.x+Math.ceil(T.width/2)+Oe+64:640,g=s.reduce((a,f)=>a+ot(f),0),l=nt+ke+32+Math.max(80,g)+36+ke+Ft;return{participants:o,messages:r,steps:s,activations:d,warnings:e,width:Math.max(640,w),height:l}}const Ue={"dark-neon":{id:"dark-neon",name:"Dark Neon",bg:"#0b0f19",gridColor:"#172236",surface:"#111827",surfaceAlt:"#0e1525",headerBg:"#162136",headerText:"#f8fafc",border:"#253552",borderAccent:"#22d3ee",text:"#e2e8f0",textMuted:"#94a3b8",accent:"#22d3ee",accentSecondary:"#a78bfa",badgePkBg:"#422006",badgePkText:"#fbbf24",badgeFkBg:"#1e1b4b",badgeFkText:"#a78bfa",badgeNnBg:"#083344",badgeNnText:"#67e8f9",badgeUqBg:"#064e3b",badgeUqText:"#34d399",edgeStroke:"#22d3ee",edgeSecondaryStroke:"#a78bfa",edgeLabelBg:"#0f172a",edgeLabelText:"#e0f2fe",noteBg:"#1e293b",noteBorder:"#fbbf24",noteText:"#fef3c7",lifelineStroke:"#334155",activationBg:"#164e63",activationBorder:"#22d3ee",clusterBg:"rgba(34, 211, 238, 0.05)",clusterBorder:"#38bdf8",clusterTitleBg:"#0f172a",dividerBg:"#1e1b4b",dividerBorder:"#a78bfa",shadowColor:"rgba(0, 0, 0, 0.45)",fontFamily:'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',monoFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"},blueprint:{id:"blueprint",name:"Blueprint",bg:"#0a2540",gridColor:"#163d66",surface:"#0d3054",surfaceAlt:"#0a2a4a",headerBg:"#123e6b",headerText:"#ffffff",border:"#3b82f6",borderAccent:"#7dd3fc",text:"#f0f9ff",textMuted:"#93c5fd",accent:"#7dd3fc",accentSecondary:"#fbbf24",badgePkBg:"#1e3a5f",badgePkText:"#fde047",badgeFkBg:"#172554",badgeFkText:"#93c5fd",badgeNnBg:"#0c4a6e",badgeNnText:"#bae6fd",badgeUqBg:"#134e4a",badgeUqText:"#5eead4",edgeStroke:"#7dd3fc",edgeSecondaryStroke:"#fbbf24",edgeLabelBg:"#0a2540",edgeLabelText:"#e0f2fe",noteBg:"#113a63",noteBorder:"#7dd3fc",noteText:"#f0f9ff",lifelineStroke:"#3b82f6",activationBg:"#1d4ed8",activationBorder:"#bae6fd",clusterBg:"rgba(125, 211, 252, 0.07)",clusterBorder:"#7dd3fc",clusterTitleBg:"#0a2540",dividerBg:"#123e6b",dividerBorder:"#7dd3fc",shadowColor:"rgba(4, 15, 30, 0.4)",fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",monoFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"},"print-light":{id:"print-light",name:"Print-Clean Light",bg:"#ffffff",gridColor:"#e2e8f0",surface:"#ffffff",surfaceAlt:"#f8fafc",headerBg:"#f1f5f9",headerText:"#0f172a",border:"#cbd5e1",borderAccent:"#2563eb",text:"#0f172a",textMuted:"#475569",accent:"#2563eb",accentSecondary:"#7c3aed",badgePkBg:"#fef3c7",badgePkText:"#92400e",badgeFkBg:"#ede9fe",badgeFkText:"#5b21b6",badgeNnBg:"#e0f2fe",badgeNnText:"#0369a1",badgeUqBg:"#d1fae5",badgeUqText:"#065f46",edgeStroke:"#2563eb",edgeSecondaryStroke:"#7c3aed",edgeLabelBg:"#ffffff",edgeLabelText:"#1e293b",noteBg:"#fefce8",noteBorder:"#ca8a04",noteText:"#713f12",lifelineStroke:"#94a3b8",activationBg:"#dbeafe",activationBorder:"#2563eb",clusterBg:"rgba(37, 99, 235, 0.04)",clusterBorder:"#60a5fa",clusterTitleBg:"#ffffff",dividerBg:"#f1f5f9",dividerBorder:"#64748b",shadowColor:"rgba(15, 23, 42, 0.08)",fontFamily:'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',monoFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"}};function me(t){return Ue[t]??Ue["dark-neon"]}function I(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Y(t,e){return t.length<=e?t:`${t.slice(0,Math.max(1,e-1))}…`}function re(t,e,n,o,i,s){const r=I(o);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" width="${t}" height="${e}" role="img" aria-label="${r}">
  <title>${r}</title>
  <desc>Generated locally by DiagramLoom Studio v1.1.0</desc>
  <defs>
    <pattern id="dl-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${n.gridColor}" stroke-width="0.75" opacity="0.65"/>
    </pattern>
    <filter id="dl-shadow" x="-10%" y="-10%" width="124%" height="128%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="${n.shadowColor}"/>
    </filter>
    <marker id="dl-arrow" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.4 6 Z" fill="${n.edgeStroke}"/>
    </marker>
    <marker id="dl-arrow-secondary" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.4 6 Z" fill="${n.edgeSecondaryStroke}"/>
    </marker>
    <marker id="dl-arrow-warn" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.4 6 Z" fill="${n.noteBorder}"/>
    </marker>
    <marker id="dl-arrow-open" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="8.5" markerHeight="8.5" orient="auto-start-reverse">
      <path d="M 1.5 1.5 L 10.5 6 L 1.5 10.5" fill="none" stroke="${n.edgeStroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="dl-erd-many" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
      <path d="M 12 7 L 2 2 M 12 7 L 2 7 M 12 7 L 2 12" fill="none" stroke="${n.edgeStroke}" stroke-width="1.7" stroke-linecap="round"/>
    </marker>
    <marker id="dl-erd-one" viewBox="0 0 14 14" refX="11" refY="7" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
      <path d="M 8 2 L 8 12 M 11.5 2 L 11.5 12" fill="none" stroke="${n.edgeStroke}" stroke-width="1.7" stroke-linecap="round"/>
    </marker>
    ${i}
  </defs>
  <rect x="0" y="0" width="${t}" height="${e}" fill="${n.bg}"/>
  <rect x="0" y="0" width="${t}" height="${e}" fill="url(#dl-grid)"/>
  ${s}
</svg>`}function ge(t,e,n){const s=`
  <g transform="translate(120, 96)">
    <rect x="0" y="0" width="400" height="108" rx="14" fill="${t.surface}" stroke="${t.border}" stroke-width="1.5" stroke-dasharray="6 5"/>
    <text x="200" y="46" text-anchor="middle" fill="${t.text}" font-family="${I(t.fontFamily)}" font-size="15" font-weight="600">${I(e)}</text>
    <text x="200" y="74" text-anchor="middle" fill="${t.textMuted}" font-family="${I(t.fontFamily)}" font-size="12.5">${I(n)}</text>
  </g>`;return re(640,300,t,e,"",s)}const z="[*]",st=160,Gt=280,Te=58,Yt=74,G=30,qe=64,be=94,xe=64,fe=48;function Xt(t){const e=t.trim();return e.startsWith('"')&&e.endsWith('"')||e.startsWith("'")&&e.endsWith("'")?e.slice(1,-1).trim():e}function jt(t){return t.trim().replace(/\s+/g," ").toLowerCase()}function Fe(t){return t.trim().replace(/\s+/g," ").toLowerCase()}function Zt(t){const e=t?.trim()??"";if(!e)return{};let n=0,o=-1;for(let c=0;c<e.length;c+=1){const d=e[c];if(d==="[")n+=1;else if(d==="]")n=Math.max(0,n-1);else if(d==="/"&&n===0){o=c;break}}const i=(o>=0?e.slice(0,o):e).trim(),s=o>=0&&e.slice(o+1).trim()||void 0;let r,h=i;const m=i.indexOf("[");if(m>=0){const c=i.indexOf("]",m+1);c>m&&(r=i.slice(m+1,c).trim()||void 0,h=(i.slice(0,m)+" "+i.slice(c+1)).replace(/\s+/g," ").trim())}return{label:e,trigger:h||void 0,guard:r,action:s}}function Qt(t,e,n=[]){const o=[...n],i=new Map;for(const l of t)l.isInitial=!1,l.isTerminal=!1,l.isReachable=!1,l.isDeadEnd=!1,i.set(l.id,l);for(const l of e)l.isNonDeterministic=!1;const s=[],r=[],h=new Set,m=new Set;for(const l of e){if(l.from===z&&l.to!==z){const a=i.get(l.to);a&&(a.isInitial=!0,h.has(a.id)||(h.add(a.id),s.push(a.id)))}if(l.to===z&&l.from!==z){const a=i.get(l.from);a&&(a.isTerminal=!0,m.has(a.id)||(m.add(a.id),r.push(a.id)))}}const y=new Map,c=new Map;for(const l of t)y.set(l.id,[]),c.set(l.id,[]);for(const l of e)l.from!==z&&c.has(l.from)&&(c.get(l.from).push(l),l.to!==z&&i.has(l.to)&&y.get(l.from).push(l.to));const d=[];s.length>0?d.push(...s):t.length>0&&(d.push(t[0].id),o.push({kind:"no-initial",severity:"warning",stateId:t[0].id,message:`No initial transition ([*] --> State) declared; assuming "${t[0].id}" as entry point.`}));const $=new Set,k=[];for(const l of d)$.has(l)||($.add(l),k.push(l));for(;k.length>0;){const l=k.shift();for(const a of y.get(l)??[])$.has(a)||($.add(a),k.push(a))}const T=[];for(const l of t)l.isReachable=$.has(l.id),l.isReachable||(T.push(l.id),o.push({kind:"unreachable",severity:"warning",stateId:l.id,message:`Unreachable state "${l.id}" cannot be reached from any initial state.`}));const w=[];for(const l of t){const a=c.get(l.id)??[];l.isReachable&&!l.isTerminal&&a.length===0&&(l.isDeadEnd=!0,w.push(l.id),o.push({kind:"dead-end",severity:"warning",stateId:l.id,message:`Dead-end non-terminal state "${l.id}" has no outgoing transitions and does not reach [*].`}))}const g=[];for(const l of t){const a=c.get(l.id)??[],f=new Map;for(const u of a){if(!u.trigger)continue;const b=jt(u.trigger);f.has(b)||f.set(b,[]),f.get(b).push(u)}for(const[,u]of f.entries()){if(u.length<2)continue;const b=new Set;for(let E=0;E<u.length;E+=1)for(let v=E+1;v<u.length;v+=1){const p=u[E],x=u[v];!!p.guard&&!!x.guard&&Fe(p.guard)!==Fe(x.guard)||(b.add(p),b.add(x))}if(b.size>0){const E=Array.from(b);E.forEach(x=>{x.isNonDeterministic=!0});const v=Array.from(new Set(E.map(x=>x.to))),p=E[0].trigger;g.push({from:l.id,trigger:p,targets:v,transitionIds:E.map(x=>x.id)}),o.push({kind:"non-deterministic",severity:"warning",stateId:l.id,trigger:p,message:`Non-deterministic trigger "${p}" on state "${l.id}" matches ${E.length} overlapping transitions (-> ${v.join(", ")}).`})}}}return{initialStates:s,terminalStates:r,unreachableStates:T,deadEndStates:w,nonDeterministicTransitions:g,diagnostics:o}}function Vt(t,e,n,o){if(t.length===0){let p=fe;const x=n?{x:305,y:p,width:G,height:G}:void 0;return x&&(p+=G+80),{width:640,height:300,startBox:x,endBox:o?{x:305,y:p,width:G,height:G}:void 0}}const i=new Map;t.forEach((p,x)=>i.set(p.id,x));const s=new Map;t.forEach((p,x)=>s.set(x,[]));for(const p of e){p.isBackEdge=!1;const x=i.get(p.from),C=i.get(p.to);x!==void 0&&C!==void 0&&s.get(x).push(p)}const r=new Array(t.length).fill(0),h=p=>{r[p]=1;for(const x of s.get(p)??[]){const C=i.get(x.to);p===C||r[C]===1?x.isBackEdge=!0:r[C]===0&&h(C)}r[p]=2};t.forEach((p,x)=>{p.isInitial&&r[x]===0&&h(x)});for(let p=0;p<t.length;p+=1)r[p]===0&&h(p);const m=new Map,y=new Array(t.length).fill(0);t.forEach((p,x)=>m.set(x,[]));for(const p of e){if(p.isBackEdge)continue;const x=i.get(p.from),C=i.get(p.to);x===void 0||C===void 0||x===C||(m.get(x).push(C),y[C]+=1)}const c=new Array(t.length).fill(0),d=[];for(let p=0;p<t.length;p+=1)y[p]===0&&d.push(p);for(;d.length>0;){const p=d.shift();for(const x of m.get(p)??[])c[x]<c[p]+1&&(c[x]=c[p]+1),y[x]-=1,y[x]===0&&d.push(x)}const $=Math.max(...c,0),k=Array.from({length:$+1},()=>[]);for(let p=0;p<t.length;p+=1)k[c[p]].push(p);const T=t.map(p=>{const x=(p.isInitial?1:0)+(p.isTerminal?1:0)+(p.isReachable?0:1)+(p.isDeadEnd?1:0),C=p.label.length*8.6+44+x*28,A=p.description?p.description.length*6.8+34:0,B=Math.round(Math.min(Gt,Math.max(st,C,A))),O=p.description?Yt:Te;return{width:B,height:O}}),w=k.map(p=>{let x=0;return p.forEach((C,A)=>{A>0&&(x+=qe),x+=T[C].width}),x}),g=Math.max(...w,480),l=xe+Math.round(g/2);let a=fe,f;n&&(f={x:Math.round(l-G/2),y:a,width:G,height:G},a+=G+62);for(let p=0;p<k.length;p+=1){const x=k[p];if(x.length===0)continue;let A=xe+Math.round((g-w[p])/2),B=Te;x.forEach((O,R)=>{const q=T[O];t[O].rank=p,t[O].order=R,t[O].box={x:A,y:a,width:q.width,height:q.height},A+=q.width+qe,q.height>B&&(B=q.height)}),a+=B+be}let u;o?(a=a-be+66,u={x:Math.round(l-G/2),y:a,width:G,height:G},a+=G+fe):a=Math.max(300,a-be+fe);const E=e.some(p=>p.isBackEdge||p.from===p.to&&p.from!==z)?116:24;return{width:Math.max(640,g+xe*2+E),height:Math.max(300,a),startBox:f,endBox:u}}function Jt(t){if(!t.trim())return{states:[],transitions:[],hasStartPseudo:!1,hasEndPseudo:!1,analysis:{initialStates:[],terminalStates:[],unreachableStates:[],deadEndStates:[],nonDeterministicTransitions:[],diagnostics:[]},warnings:[],width:640,height:300};const n=[],o=new Map,i=[],s=[],r=(g,l)=>{const a=Xt(g),f=o.get(a);if(f)return l&&(f.label=l),f;const u={id:a,label:l?.trim()||a,isInitial:!1,isTerminal:!1,isReachable:!1,isDeadEnd:!1,rank:0,order:0,box:{x:0,y:0,width:st,height:Te}};return n.push(u),o.set(a,u),u},h=t.split(/\r?\n/);let m=!1;for(let g=0;g<h.length;g+=1){const l=g+1,a=h[g].trim();if(m){/^end\s+note$/i.test(a)&&(m=!1);continue}if(!a||a.startsWith("%%")||a.startsWith("#")||a.startsWith("//")||/^stateDiagram(?:-v2)?$/i.test(a)||/^direction\s+(?:LR|RL|TB|BT|TD)$/i.test(a))continue;if(/^note\s+(?:left|right)\s+of\s+/i.test(a)){a.includes(":")||(m=!0);continue}if(a==="{"||a==="}")continue;const f=/^state\s+(?:"([^"]+)"|'([^']+)')\s+as\s+([A-Za-z_][A-Za-z0-9_-]*)(?:\s*\{)?$/i.exec(a);if(f){const v=(f[1]??f[2]).trim(),p=f[3].trim();r(p,v);continue}const u=/^state\s+([A-Za-z_][A-Za-z0-9_-]*)(?:\s*\{)?$/i.exec(a);if(u){r(u[1].trim());continue}const b=/^(\[\*\]|"[^"]+"|'[^']+'|[A-Za-z_][A-Za-z0-9_-]*)\s*(?:-->|->)\s*(\[\*\]|"[^"]+"|'[^']+'|[A-Za-z_][A-Za-z0-9_-]*)(?:\s*:\s*(.*))?$/.exec(a);if(b){const v=b[1].trim(),p=b[2].trim(),x=v===z?z:r(v).id,C=p===z?z:r(p).id,A=Zt(b[3]);i.push({id:`tr-${i.length+1}`,from:x,to:C,label:A.label,trigger:A.trigger,guard:A.guard,action:A.action,isNonDeterministic:!1,lineNumber:l});continue}const E=/^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.+)$/.exec(a);if(E){const v=r(E[1].trim()),p=E[2].trim();v.description=v.description?`${v.description} · ${p}`:p;continue}s.push({kind:"parse-error",severity:"warning",lineNumber:l,message:`Line ${l}: Could not parse "${a}".`})}const y=i.some(g=>g.from===z),c=i.some(g=>g.to===z),d=Qt(n,i,s),{width:$,height:k,startBox:T,endBox:w}=Vt(n,i,y,c);return{states:n,transitions:i,hasStartPseudo:y,hasEndPseudo:c,startBox:T,endBox:w,analysis:d,warnings:d.diagnostics.map(g=>g.message),width:$,height:k}}function en(t,e){const{x:n,y:o,width:i,height:s}=t.box,r=n+i/2,m=!t.isReachable||t.isDeadEnd?e.noteBorder:t.isInitial?e.accent:t.isTerminal?e.accentSecondary:e.borderAccent,y=t.isReachable?"":' stroke-dasharray="6 4"',c=[];t.isInitial&&c.push({label:"INIT",bg:e.badgeNnBg,color:e.badgeNnText}),t.isTerminal&&c.push({label:"END",bg:e.badgeFkBg,color:e.badgeFkText}),t.isReachable||c.push({label:"UNREACHABLE",bg:e.badgePkBg,color:e.badgePkText}),t.isDeadEnd&&c.push({label:"DEAD-END",bg:e.badgePkBg,color:e.badgePkText});let d="";if(c.length>0){let w=n+i-10;const g=[];for(let l=c.length-1;l>=0;l-=1){const a=c[l],f=Math.round(a.label.length*6.2+12);w-=f,g.push(`<rect x="${w}" y="${o-9}" width="${f}" height="17" rx="5" fill="${a.bg}" stroke="${m}" stroke-width="0.9"/><text x="${w+f/2}" y="${o+2.5}" text-anchor="middle" fill="${a.color}" font-family="${I(e.monoFamily)}" font-size="8.5" font-weight="700">${I(a.label)}</text>`),w-=5}d=g.join("")}const $=t.description?o+29:o+34,k=t.description?`<line x1="${n+12}" y1="${o+42}" x2="${n+i-12}" y2="${o+42}" stroke="${e.border}" stroke-width="1"/>
       <text x="${r}" y="${o+60}" text-anchor="middle" fill="${e.textMuted}" font-family="${I(e.fontFamily)}" font-size="11">${I(Y(t.description,32))}</text>`:"",T=t.isTerminal?`<rect x="${n+4}" y="${o+4}" width="${i-8}" height="${s-8}" rx="10" fill="none" stroke="${m}" stroke-width="1" opacity="0.75"/>`:"";return`
  <g class="dl-fsm-state" data-state="${I(t.id)}" filter="url(#dl-shadow)">
    <rect x="${n}" y="${o}" width="${i}" height="${s}" rx="14" fill="${e.surface}" stroke="${m}" stroke-width="1.8"${y}/>
    ${T}
    <text x="${r}" y="${$}" text-anchor="middle" fill="${e.headerText}" font-family="${I(e.fontFamily)}" font-size="13.5" font-weight="700">${I(Y(t.label,28))}</text>
    ${k}
    ${d}
  </g>`}function tn(t,e,n,o,i,s,r,h){const m=t.isNonDeterministic,y=m?s.noteBorder:t.isBackEdge?s.edgeSecondaryStroke:s.edgeStroke,c=m?"url(#dl-arrow-warn)":t.isBackEdge?"url(#dl-arrow-secondary)":"url(#dl-arrow)",d=m?' stroke-dasharray="5 3"':t.isBackEdge?' stroke-dasharray="6 4"':"";let $,k,T;if(t.from===t.to&&t.from!==z){const g=e.x+e.width,l=e.y+e.height*.3,a=e.x+e.width,f=e.y+e.height*.72,u=g+54+h*18;$=`M ${g} ${l} C ${u} ${l-14}, ${u} ${f+14}, ${a} ${f}`,k=u+6,T=(l+f)/2}else if(t.isBackEdge||o>i){const g=e.x+e.width,l=e.y+e.height/2,a=n.x+n.width,f=n.y+n.height/2,u=Math.max(g,a)+56+r%3*20+h*14;$=`M ${g} ${l} C ${u} ${l}, ${u} ${f}, ${a} ${f}`,k=u-6,T=(l+f)/2}else if(o===i){const g=e.x<n.x,l=g?e.x+e.width:e.x,a=g?n.x:n.x+n.width,f=e.y+e.height/2,u=n.y+n.height/2,b=(g?-28:28)+h*18,E=(l+a)/2;$=`M ${l} ${f} Q ${E} ${f+b} ${a} ${u}`,k=E,T=f+b*.56}else{const g=h*24,l=e.x+e.width/2+g,a=e.y+e.height,f=n.x+n.width/2+g,u=n.y,b=Math.max(26,(u-a)*.5);$=`M ${l} ${a} C ${l} ${a+b}, ${f} ${u-b}, ${f} ${u}`,k=(l+f)/2+g*.3,T=(a+u)/2}let w="";if(t.label){const g=Y(t.label,30),l=Math.max(54,Math.round(g.length*6.9+20));w=`
    <rect x="${Math.round(k-l/2)}" y="${Math.round(T-10)}" width="${l}" height="20" rx="6" fill="${s.edgeLabelBg}" stroke="${y}" stroke-width="${m?"1.4":"1"}"/>
    <text x="${Math.round(k)}" y="${Math.round(T+3.8)}" text-anchor="middle" fill="${m?s.noteText:s.edgeLabelText}" font-family="${I(s.monoFamily)}" font-size="10.5" font-weight="${m?"700":"500"}">${I(g)}</text>`}return`
  <g class="dl-fsm-transition" data-transition="${I(t.id)}"${m?' data-nondeterministic="true"':""}>
    <path d="${$}" fill="none" stroke="${y}" stroke-width="${m?"2.2":"1.8"}"${d} marker-end="${c}" opacity="0.94"/>
    ${w}
  </g>`}function nn(t,e="dark-neon"){const n=me(e);if(t.states.length===0&&!t.hasStartPseudo&&!t.hasEndPseudo)return ge(n,"State Machine Canvas Ready",'Write stateDiagram-v2 transitions like "[*] --> Idle" and "Idle --> Running : start [ready]".');const o=new Map;t.states.forEach(c=>o.set(c.id,c));const i=t.states.reduce((c,d)=>Math.max(c,d.rank),0),s=new Map,r=t.transitions.map((c,d)=>{const $=c.from===z?t.startBox:o.get(c.from)?.box,k=c.to===z?t.endBox:o.get(c.to)?.box;if(!$||!k)return"";const T=c.from===z?-1:o.get(c.from)?.rank??0,w=c.to===z?i+1:o.get(c.to)?.rank??0,g=`${c.from}->${c.to}`,l=s.get(g)??0;s.set(g,l+1);const a=l===0?0:l%2===1?Math.ceil(l/2):-l/2;return tn(c,$,k,T,w,n,d,a)}).join(""),h=t.states.map(c=>en(c,n)).join("");let m="";if(t.startBox){const c=t.startBox.x+t.startBox.width/2,d=t.startBox.y+t.startBox.height/2;m+=`
    <g class="dl-fsm-start" filter="url(#dl-shadow)">
      <circle cx="${c}" cy="${d}" r="14" fill="${n.surface}" stroke="${n.accent}" stroke-width="1.6"/>
      <circle cx="${c}" cy="${d}" r="8" fill="${n.accent}"/>
    </g>`}if(t.endBox){const c=t.endBox.x+t.endBox.width/2,d=t.endBox.y+t.endBox.height/2;m+=`
    <g class="dl-fsm-end" filter="url(#dl-shadow)">
      <circle cx="${c}" cy="${d}" r="14" fill="${n.surface}" stroke="${n.accentSecondary}" stroke-width="2"/>
      <circle cx="${c}" cy="${d}" r="7.5" fill="${n.accentSecondary}"/>
    </g>`}const y=`
  <g class="dl-fsm-transitions">${r}</g>
  <g class="dl-fsm-pseudostates">${m}</g>
  <g class="dl-fsm-states">${h}</g>`;return re(t.width,t.height,n,`Finite State Machine Diagram (${t.states.length} states)`,"",y)}function we(t){if(t===z)return z;const e=t.replace(/[^a-zA-Z0-9_]/g,"_").replace(/^_+/,"");return e?/^[0-9]/.test(e)?`S_${e}`:e:"State"}function on(t){const e=["stateDiagram-v2"];for(const n of t.states){const o=we(n.id);if(n.label!==n.id){const i=n.label.replace(/"/g,"'");e.push(`  state "${i}" as ${o}`)}n.description&&e.push(`  ${o} : ${n.description.replace(/\r?\n/g," ")}`)}for(const n of t.transitions){const o=we(n.from),i=we(n.to);n.label?e.push(`  ${o} --> ${i} : ${n.label}`):e.push(`  ${o} --> ${i}`)}return e.join(`
`)}function Ke(t,e){const i=t.columns.findIndex(r=>r.name.toLowerCase()===e.toLowerCase()),s=i>=0?i:0;return t.box.y+42+s*28+28/2}function sn(t,e="dark-neon"){const n=me(e);if(t.tables.length===0)return ge(n,"SQL ERD Canvas Ready","Enter CREATE TABLE SQL DDL to generate an interactive ERD.");const o=new Map;t.tables.forEach(y=>o.set(y.name.toLowerCase(),y));const i=[];t.relations.forEach((y,c)=>{const d=o.get(y.fromTable.toLowerCase()),$=o.get(y.toTable.toLowerCase());if(!d||!$)return;const k=d.box,T=$.box,w=Ke(d,y.fromColumn),g=Ke($,y.toColumn);let l,a,f,u,b;if(d.name===$.name){l=k.x+k.width,a=k.x+k.width;const x=l+46;f=`M ${l} ${w} C ${x} ${w}, ${x} ${g}, ${a} ${g}`,u=x-6,b=(w+g)/2}else if(k.x+k.width+24<T.x){l=k.x+k.width,a=T.x;const x=(l+a)/2;f=`M ${l} ${w} C ${x} ${w}, ${x} ${g}, ${a} ${g}`,u=x,b=(w+g)/2}else if(T.x+T.width+24<k.x){l=k.x,a=T.x+T.width;const x=(l+a)/2;f=`M ${l} ${w} C ${x} ${w}, ${x} ${g}, ${a} ${g}`,u=x,b=(w+g)/2}else if(c%2===1){l=k.x,a=T.x;const C=Math.min(l,a)-34-c%4*14;f=`M ${l} ${w} C ${C} ${w}, ${C} ${g}, ${a} ${g}`,u=C+6,b=(w+g)/2}else{l=k.x+k.width,a=T.x+T.width;const C=Math.max(l,a)+34+c%4*14;f=`M ${l} ${w} C ${C} ${w}, ${C} ${g}, ${a} ${g}`,u=C-6,b=(w+g)/2}const E=y.cardinality==="1:1"?"url(#dl-erd-one)":"url(#dl-erd-many)",v="url(#dl-erd-one)",p=y.cardinality==="1:1"?n.edgeSecondaryStroke:n.edgeStroke;i.push(`
    <g class="dl-erd-relation" data-relation="${I(y.id)}">
      <path d="${f}" fill="none" stroke="${p}" stroke-width="1.8" marker-start="${E}" marker-end="${v}" opacity="0.9"/>
      <rect x="${Math.round(u-18)}" y="${Math.round(b-10)}" width="36" height="20" rx="6" fill="${n.edgeLabelBg}" stroke="${p}" stroke-width="1"/>
      <text x="${Math.round(u)}" y="${Math.round(b+4)}" text-anchor="middle" fill="${n.edgeLabelText}" font-family="${I(n.monoFamily)}" font-size="10.5" font-weight="600">${I(y.cardinality)}</text>
    </g>`)});const s=[],r=42,h=28;for(const y of t.tables){const{x:c,y:d,width:$,height:k}=y.box,T=y.schema?`${y.schema}.${y.name}`:y.name,w=[];y.columns.forEach((g,l)=>{const a=d+r+l*h,f=l%2===1?n.surfaceAlt:n.surface,u=[];g.isPrimaryKey&&u.push({label:"PK",bg:n.badgePkBg,color:n.badgePkText}),g.isForeignKey&&u.push({label:"FK",bg:n.badgeFkBg,color:n.badgeFkText}),g.isUnique&&!g.isPrimaryKey&&u.push({label:"UQ",bg:n.badgeUqBg,color:n.badgeUqText}),g.isNotNull&&!g.isPrimaryKey&&u.push({label:"NN",bg:n.badgeNnBg,color:n.badgeNnText});let b=c+12;const E=u.map(C=>{const A=b;return b+=26,`<rect x="${A}" y="${a+6}" width="22" height="16" rx="4" fill="${C.bg}"/>
        <text x="${A+11}" y="${a+17.5}" text-anchor="middle" fill="${C.color}" font-family="${I(n.monoFamily)}" font-size="9" font-weight="700">${C.label}</text>`}).join(""),v=u.length>0?b+4:c+14,p=Math.max(8,Math.floor(($-120)/7.2)),x=Math.max(10,Math.floor(($-(v-c)-96)/7.6));w.push(`
      <rect x="${c+1}" y="${a}" width="${$-2}" height="${h}" fill="${f}"/>
      ${E}
      <text x="${v}" y="${a+18}" fill="${n.text}" font-family="${I(n.monoFamily)}" font-size="12" font-weight="${g.isPrimaryKey?"700":"500"}">${I(Y(g.name,x))}</text>
      <text x="${c+$-12}" y="${a+18}" text-anchor="end" fill="${n.textMuted}" font-family="${I(n.monoFamily)}" font-size="11">${I(Y(g.type,p))}</text>`)}),s.push(`
    <g class="dl-erd-table" data-table="${I(y.name)}" filter="url(#dl-shadow)">
      <rect x="${c}" y="${d}" width="${$}" height="${k}" rx="10" fill="${n.surface}" stroke="${n.border}" stroke-width="1.5"/>
      <path d="M ${c+10} ${d} L ${c+$-10} ${d} Q ${c+$} ${d} ${c+$} ${d+10} L ${c+$} ${d+r} L ${c} ${d+r} L ${c} ${d+10} Q ${c} ${d} ${c+10} ${d} Z" fill="${n.headerBg}"/>
      <rect x="${c}" y="${d}" width="${$}" height="3.5" rx="2" fill="${n.accent}"/>
      <line x1="${c}" y1="${d+r}" x2="${c+$}" y2="${d+r}" stroke="${n.border}" stroke-width="1"/>
      <rect x="${c+12}" y="${d+13}" width="16" height="16" rx="4" fill="${n.bg}" stroke="${n.accent}" stroke-width="1.2"/>
      <line x1="${c+12}" y1="${d+19}" x2="${c+28}" y2="${d+19}" stroke="${n.accent}" stroke-width="1.1"/>
      <text x="${c+36}" y="${d+26}" fill="${n.headerText}" font-family="${I(n.fontFamily)}" font-size="13.5" font-weight="700">${I(Y(T,28))}</text>
      ${w.join("")}
      <rect x="${c}" y="${d}" width="${$}" height="${k}" rx="10" fill="none" stroke="${n.border}" stroke-width="1.5"/>
    </g>`)}const m=`
  <g class="dl-erd-edges">${i.join("")}</g>
  <g class="dl-erd-tables">${s.join("")}</g>`;return re(t.width,t.height,n,`SQL Entity-Relationship Diagram (${t.tables.length} tables)`,"",m)}function rn(t,e){const{x:n,y:o,width:i,height:s}=t.box,r=n+i/2,h=I(Y(t.label,24)),m=I(t.shape.toUpperCase());if(t.shape==="database")return`
    <g class="dl-arch-node" data-node="${I(t.id)}" filter="url(#dl-shadow)">
      <path d="M ${n} ${o+9} L ${n} ${o+s-9} A ${i/2} 9 0 0 0 ${n+i} ${o+s-9} L ${n+i} ${o+9} Z" fill="${e.surface}" stroke="${e.borderAccent}" stroke-width="1.6"/>
      <ellipse cx="${r}" cy="${o+9}" rx="${i/2}" ry="9" fill="${e.headerBg}" stroke="${e.borderAccent}" stroke-width="1.6"/>
      <text x="${r}" y="${o+36}" text-anchor="middle" fill="${e.text}" font-family="${I(e.fontFamily)}" font-size="13" font-weight="600">${h}</text>
      <text x="${r}" y="${o+51}" text-anchor="middle" fill="${e.textMuted}" font-family="${I(e.monoFamily)}" font-size="9.5">${m}</text>
    </g>`;if(t.shape==="queue"){const y=Math.round(s/2);return`
    <g class="dl-arch-node" data-node="${I(t.id)}" filter="url(#dl-shadow)">
      <rect x="${n}" y="${o}" width="${i}" height="${s}" rx="${y}" fill="${e.surface}" stroke="${e.accentSecondary}" stroke-width="1.8"/>
      <rect x="${n+5}" y="${o+5}" width="${i-10}" height="${s-10}" rx="${y-5}" fill="none" stroke="${e.accentSecondary}" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.7"/>
      <text x="${r}" y="${o+27}" text-anchor="middle" fill="${e.text}" font-family="${I(e.fontFamily)}" font-size="13" font-weight="600">${h}</text>
      <text x="${r}" y="${o+44}" text-anchor="middle" fill="${e.accentSecondary}" font-family="${I(e.monoFamily)}" font-size="9.5" font-weight="600">${m}</text>
    </g>`}return t.shape==="cache"?`
    <g class="dl-arch-node" data-node="${I(t.id)}" filter="url(#dl-shadow)">
      <rect x="${n}" y="${o}" width="${i}" height="${s}" rx="12" fill="${e.surface}" stroke="${e.accent}" stroke-width="1.8"/>
      <rect x="${n+4}" y="${o+4}" width="${i-8}" height="${s-8}" rx="8" fill="none" stroke="${e.border}" stroke-width="1"/>
      <text x="${r}" y="${o+27}" text-anchor="middle" fill="${e.text}" font-family="${I(e.fontFamily)}" font-size="13" font-weight="600">${h}</text>
      <text x="${r}" y="${o+44}" text-anchor="middle" fill="${e.accent}" font-family="${I(e.monoFamily)}" font-size="9.5" font-weight="600">${m}</text>
    </g>`:t.shape==="client"?`
    <g class="dl-arch-node" data-node="${I(t.id)}" filter="url(#dl-shadow)">
      <rect x="${n}" y="${o}" width="${i}" height="${s}" rx="10" fill="${e.surface}" stroke="${e.borderAccent}" stroke-width="1.6"/>
      <path d="M ${n+10} ${o} L ${n+i-10} ${o} Q ${n+i} ${o} ${n+i} ${o+10} L ${n+i} ${o+15} L ${n} ${o+15} L ${n} ${o+10} Q ${n} ${o} ${n+10} ${o} Z" fill="${e.headerBg}"/>
      <circle cx="${n+12}" cy="${o+7.5}" r="2.3" fill="${e.accent}"/>
      <circle cx="${n+21}" cy="${o+7.5}" r="2.3" fill="${e.accentSecondary}"/>
      <text x="${r}" y="${o+34}" text-anchor="middle" fill="${e.text}" font-family="${I(e.fontFamily)}" font-size="13" font-weight="600">${h}</text>
      <text x="${r}" y="${o+49}" text-anchor="middle" fill="${e.textMuted}" font-family="${I(e.monoFamily)}" font-size="9.5">${m}</text>
    </g>`:t.shape==="external"?`
    <g class="dl-arch-node" data-node="${I(t.id)}" filter="url(#dl-shadow)">
      <rect x="${n}" y="${o}" width="${i}" height="${s}" rx="12" fill="${e.surfaceAlt}" stroke="${e.accentSecondary}" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="${r}" y="${o+27}" text-anchor="middle" fill="${e.text}" font-family="${I(e.fontFamily)}" font-size="13" font-weight="600">${h}</text>
      <text x="${r}" y="${o+44}" text-anchor="middle" fill="${e.textMuted}" font-family="${I(e.monoFamily)}" font-size="9.5">${m}</text>
    </g>`:`
  <g class="dl-arch-node" data-node="${I(t.id)}" filter="url(#dl-shadow)">
    <rect x="${n}" y="${o}" width="${i}" height="${s}" rx="10" fill="${e.surface}" stroke="${e.border}" stroke-width="1.6"/>
    <rect x="${n}" y="${o+10}" width="4" height="${s-20}" rx="2" fill="${e.accent}"/>
    <text x="${r}" y="${o+27}" text-anchor="middle" fill="${e.text}" font-family="${I(e.fontFamily)}" font-size="13" font-weight="600">${h}</text>
    <text x="${r}" y="${o+44}" text-anchor="middle" fill="${e.textMuted}" font-family="${I(e.monoFamily)}" font-size="9.5">${m}</text>
  </g>`}function an(t,e,n,o,i){const s=e.box,r=n.box,h=t.style==="dashed"||t.isCycleBackEdge,m=t.isCycleBackEdge?o.edgeSecondaryStroke:o.edgeStroke,y=t.isCycleBackEdge?"url(#dl-arrow-secondary)":"url(#dl-arrow)";let c,d,$;if(e.id===n.id){const T=s.x+s.width,w=s.y+s.height*.35,g=s.x+s.width,l=s.y+s.height*.72,a=T+44;c=`M ${T} ${w} C ${a} ${w-12}, ${a} ${l+12}, ${g} ${l}`,d=a+4,$=(w+l)/2}else if(t.isCycleBackEdge||e.rank>n.rank){const T=s.x+s.width,w=s.y+s.height/2,g=r.x+r.width,l=r.y+r.height/2,a=Math.max(T,g)+52+i%3*18;c=`M ${T} ${w} C ${a} ${w}, ${a} ${l}, ${g} ${l}`,d=a-6,$=(w+l)/2}else if(e.rank===n.rank){const T=s.x<r.x,w=T?s.x+s.width:s.x,g=T?r.x:r.x+r.width,l=s.y+s.height/2,a=r.y+r.height/2,f=T?-24:24,u=(w+g)/2;c=`M ${w} ${l} Q ${u} ${l+f} ${g} ${a}`,d=u,$=l+f*.55}else{const T=s.x+s.width/2,w=s.y+s.height,g=r.x+r.width/2,l=r.y,a=Math.max(28,(l-w)*.5);c=`M ${T} ${w} C ${T} ${w+a}, ${g} ${l-a}, ${g} ${l}`,d=(T+g)/2,$=(w+l)/2}let k="";if(t.label){const T=Y(t.label,26),w=Math.max(46,Math.round(T.length*6.8+18));k=`
    <rect x="${Math.round(d-w/2)}" y="${Math.round($-10)}" width="${w}" height="20" rx="6" fill="${o.edgeLabelBg}" stroke="${m}" stroke-width="0.9"/>
    <text x="${Math.round(d)}" y="${Math.round($+3.8)}" text-anchor="middle" fill="${o.edgeLabelText}" font-family="${I(o.monoFamily)}" font-size="10.5">${I(T)}</text>`}return`
  <g class="dl-arch-edge" data-edge="${I(t.id)}">
    <path d="${c}" fill="none" stroke="${m}" stroke-width="1.8"${h?' stroke-dasharray="6 4"':""} marker-end="${y}" opacity="0.92"/>
    ${k}
  </g>`}function ln(t,e="dark-neon"){const n=me(e);if(t.nodes.length===0)return ge(n,"Architecture Canvas Ready","Write arrow DSL, indented outline, or JSON service topology.");const o=new Map;t.nodes.forEach(m=>o.set(m.id,m));const i=t.clusters.map(m=>{const{x:y,y:c,width:d,height:$}=m.box,k=Math.min(d-20,Math.max(88,Math.round(m.label.length*7.6+24)));return`
      <g class="dl-arch-cluster" data-cluster="${I(m.id)}">
        <rect x="${y}" y="${c}" width="${d}" height="${$}" rx="14" fill="${n.clusterBg}" stroke="${n.clusterBorder}" stroke-width="1.3" stroke-dasharray="7 5" opacity="0.85"/>
        <rect x="${y+12}" y="${c-11}" width="${k}" height="22" rx="6" fill="${n.clusterTitleBg}" stroke="${n.clusterBorder}" stroke-width="1.1"/>
        <text x="${y+12+k/2}" y="${c+3.5}" text-anchor="middle" fill="${n.accent}" font-family="${I(n.monoFamily)}" font-size="11" font-weight="600">${I(Y(m.label,24))}</text>
      </g>`}).join(""),s=t.edges.map((m,y)=>{const c=o.get(m.from),d=o.get(m.to);return!c||!d?"":an(m,c,d,n,y)}).join(""),r=t.nodes.map(m=>rn(m,n)).join(""),h=`
  <g class="dl-arch-clusters">${i}</g>
  <g class="dl-arch-edges">${s}</g>
  <g class="dl-arch-nodes">${r}</g>`;return re(t.width,t.height,n,`Layered Architecture Diagram (${t.nodes.length} nodes)`,"",h)}function We(t,e,n,o){const i=Math.round(t.x-t.width/2),s=t.kind==="database"?o.accentSecondary:t.kind==="actor"?o.accent:o.borderAccent,r=t.kind==="actor"?`<circle cx="${i+17}" cy="${e+16}" r="4" fill="none" stroke="${o.accent}" stroke-width="1.5"/><path d="M ${i+11} ${e+29} Q ${i+17} ${e+22} ${i+23} ${e+29}" fill="none" stroke="${o.accent}" stroke-width="1.5" stroke-linecap="round"/>`:t.kind==="database"?`<ellipse cx="${i+17}" cy="${e+15}" rx="6" ry="2.8" fill="none" stroke="${o.accentSecondary}" stroke-width="1.4"/><path d="M ${i+11} ${e+15} L ${i+11} ${e+27} A 6 2.8 0 0 0 ${i+23} ${e+27} L ${i+23} ${e+15}" fill="none" stroke="${o.accentSecondary}" stroke-width="1.4"/>`:`<rect x="${i+11}" y="${e+14}" width="12" height="14" rx="3" fill="none" stroke="${o.accent}" stroke-width="1.4"/>`;return`
  <g class="dl-seq-participant" data-participant="${I(t.id)}" filter="url(#dl-shadow)">
    <rect x="${i}" y="${e}" width="${t.width}" height="${n}" rx="9" fill="${o.headerBg}" stroke="${s}" stroke-width="1.6"/>
    ${r}
    <text x="${i+31+(t.width-39)/2}" y="${e+27}" text-anchor="middle" fill="${o.headerText}" font-family="${I(o.fontFamily)}" font-size="13" font-weight="600">${I(Y(t.label,22))}</text>
  </g>`}function cn(t,e="dark-neon"){const n=me(e);if(t.participants.length===0)return ge(n,"Sequence Studio Canvas Ready",'Write concise messages like "Client -> Auth: POST /login".');const o=new Map;t.participants.forEach(l=>o.set(l.id,l));const i=36,s=44,r=zt(),h=r+32,m=[];let y=h;for(const l of t.steps){const a=ot(l);m.push(y+Math.round(a/2)),y+=a}const c=Math.max(h+80,y+28),d=t.participants.map(l=>`<line x1="${l.x}" y1="${r}" x2="${l.x}" y2="${c}" stroke="${n.lifelineStroke}" stroke-width="1.6" stroke-dasharray="6 5"/>`).join(""),$=t.activations.map(l=>{const a=o.get(l.participantId);if(!a)return"";const f=(m[l.startStepIndex]??h)-6,u=(m[l.endStepIndex]??f+36)+8,b=12;return`<rect x="${a.x-b/2+l.depth*4}" y="${f}" width="${b}" height="${Math.max(20,u-f)}" rx="3" fill="${n.activationBg}" stroke="${n.activationBorder}" stroke-width="1.3"/>`}).join(""),k=t.steps.map((l,a)=>{const f=m[a];if(l.kind==="divider"){const R=Math.max(24,t.participants[0].x-72),q=Math.min(t.width-24,t.participants[t.participants.length-1].x+72),S=Math.max(120,Math.round(l.label.length*7.8+32)),L=(R+q)/2;return`
        <g class="dl-seq-divider">
          <line x1="${R}" y1="${f}" x2="${q}" y2="${f}" stroke="${n.dividerBorder}" stroke-width="1.4" stroke-dasharray="5 4"/>
          <rect x="${Math.round(L-S/2)}" y="${f-13}" width="${S}" height="26" rx="13" fill="${n.dividerBg}" stroke="${n.dividerBorder}" stroke-width="1.3"/>
          <text x="${Math.round(L)}" y="${f+4.5}" text-anchor="middle" fill="${n.text}" font-family="${I(n.fontFamily)}" font-size="11.5" font-weight="600">${I(l.label)}</text>
        </g>`}if(l.kind==="note"){const R=l.participants.map(H=>o.get(H)?.x).filter(H=>H!==void 0);if(R.length===0)return"";const q=Math.min(...R),S=Math.max(...R),L=Math.max(132,Math.round(l.text.length*7.2+32)),D=36;let N=Math.max(L,S-q+48),P;l.position==="left"?(N=L,P=Math.max(16,q-N-18)):l.position==="right"?(N=L,P=Math.min(t.width-N-16,S+18)):(P=Math.round((q+S)/2-N/2),P=Math.max(16,Math.min(t.width-N-16,P)));const _=f-Math.round(D/2),U=10;return`
        <g class="dl-seq-note">
          <path d="${`M ${P} ${_} L ${P+N-U} ${_} L ${P+N} ${_+U} L ${P+N} ${_+D} L ${P} ${_+D} Z`}" fill="${n.noteBg}" stroke="${n.noteBorder}" stroke-width="1.3"/>
          <path d="M ${P+N-U} ${_} L ${P+N-U} ${_+U} L ${P+N} ${_+U}" fill="none" stroke="${n.noteBorder}" stroke-width="1.1"/>
          <text x="${Math.round(P+N/2)}" y="${f+4}" text-anchor="middle" fill="${n.noteText}" font-family="${I(n.fontFamily)}" font-size="11.5" font-weight="500">${I(Y(l.text,48))}</text>
        </g>`}const u=o.get(l.from),b=o.get(l.to);if(!u||!b)return"";const E=l.style==="reply"||l.style==="reply-async",v=l.style==="async"||l.style==="reply-async",p=E?n.edgeSecondaryStroke:n.edgeStroke,x=v?"url(#dl-arrow-open)":E?"url(#dl-arrow-secondary)":"url(#dl-arrow)";if(u.id===b.id){const R=u.x+6,q=R+48,S=f-12,L=f+16;return`
        <g class="dl-seq-message" data-message="${I(l.id)}">
          <path d="M ${R} ${S} L ${q} ${S} L ${q} ${L} L ${R+2} ${L}" fill="none" stroke="${p}" stroke-width="1.7"${E?' stroke-dasharray="6 4"':""} marker-end="${x}"/>
          <text x="${q+10}" y="${f+5}" fill="${n.text}" font-family="${I(n.monoFamily)}" font-size="11.5">${I(Y(l.label,36))}</text>
        </g>`}const C=b.x>u.x?1:-1,A=u.x+C*7,B=b.x-C*8,O=Math.round((A+B)/2);return`
      <g class="dl-seq-message" data-message="${I(l.id)}">
        <line x1="${A}" y1="${f}" x2="${B}" y2="${f}" stroke="${p}" stroke-width="1.8"${E?' stroke-dasharray="6 4"':""} marker-end="${x}"/>
        <text x="${O}" y="${f-9}" text-anchor="middle" fill="${n.text}" font-family="${I(n.monoFamily)}" font-size="11.5" font-weight="500">${I(Y(l.label,44))}</text>
      </g>`}).join(""),T=t.participants.map(l=>We(l,i,s,n)).join(""),w=t.participants.map(l=>We(l,c,s,n)).join(""),g=`
  <g class="dl-seq-lifelines">${d}</g>
  <g class="dl-seq-activations">${$}</g>
  <g class="dl-seq-steps">${k}</g>
  <g class="dl-seq-headers-top">${T}</g>
  <g class="dl-seq-headers-bottom">${w}</g>`;return re(t.width,Math.max(t.height,c+s+36),n,`Sequence Diagram (${t.participants.length} participants)`,"",g)}function Q(t){const e=t.replace(/[^a-zA-Z0-9_]/g,"_").replace(/^_+/,"");return e?/^[0-9]/.test(e)?`n_${e}`:e:"item"}function dn(t){const e=["erDiagram"];for(const n of t.tables){const o=Q(n.name);e.push(`  ${o} {`);for(const i of n.columns){const s=i.type.replace(/\s+/g,"_").replace(/[^\w(),.-]/g,""),r=[];i.isPrimaryKey&&r.push("PK"),i.isForeignKey&&r.push("FK"),i.isUnique&&!i.isPrimaryKey&&r.push("UK");const h=r.length>0?` ${r.join(",")}`:"";e.push(`    ${s||"string"} ${Q(i.name)}${h}`)}e.push("  }")}for(const n of t.relations){const o=Q(n.toTable),i=Q(n.fromTable),s=n.cardinality==="1:1"?"||--||":"||--o{";e.push(`  ${o} ${s} ${i} : "${n.fromColumn}"`)}return e.join(`
`)}function ze(t){const e=Q(t.id),n=t.label.replace(/"/g,"'");switch(t.shape){case"database":return`${e}[("${n}")]`;case"queue":return`${e}(["${n}"])`;case"cache":return`${e}{{"${n}"}}`;case"external":return`${e}(("${n}"))`;case"client":return`${e}["${n}"]`;default:return`${e}["${n}"]`}}function fn(t){const e=["flowchart TB"],n=new Set;for(const o of t.clusters){const i=Q(o.id),s=o.label.replace(/"/g,"'");e.push(`  subgraph ${i}["${s}"]`);for(const r of o.nodeIds){const h=t.nodes.find(m=>m.id===r);h&&(n.add(h.id),e.push(`    ${ze(h)}`))}e.push("  end")}for(const o of t.nodes)n.has(o.id)||e.push(`  ${ze(o)}`);for(const o of t.edges){const i=Q(o.from),s=Q(o.to),r=o.label?.replace(/"/g,"'");o.style==="dashed"?e.push(r?`  ${i} -. "${r}" .-> ${s}`:`  ${i} -.-> ${s}`):e.push(r?`  ${i} -- "${r}" --> ${s}`:`  ${i} --> ${s}`)}return e.join(`
`)}function un(t){const e=["sequenceDiagram"];for(const n of t.participants){const o=Q(n.id),i=n.kind==="actor"?"actor":"participant",s=n.label.replace(/\r?\n/g," ");e.push(n.label!==n.id?`  ${i} ${o} as ${s}`:`  ${i} ${o}`)}for(const n of t.steps){if(n.kind==="divider"){e.push(`  %% == ${n.label} ==`);continue}if(n.kind==="note"){const h=n.position==="left"?"left of":n.position==="right"?"right of":"over",m=n.participants.map(Q).join(",");e.push(`  Note ${h} ${m}: ${n.text}`);continue}const o=Q(n.from),i=Q(n.to);let s="->>";n.style==="reply"?s="-->":n.style==="reply-async"?s="-->>":n.style==="async"&&(s="-)");const r=n.activateTarget?"+":n.deactivateSource?"-":"";e.push(`  ${o}${s}${r}${i}: ${n.label}`)}return e.join(`
`)}function hn(t,e,n="dark-neon"){if(t==="erd"){const r=Ve(e)?kt(e):wt(e),h=sn(r,n),m=dn(r);return{mode:t,theme:n,svg:h,mermaid:m,width:r.width,height:r.height,stats:{tables:r.tables.length,columns:r.tables.reduce((y,c)=>y+c.columns.length,0),relations:r.relations.length},warnings:r.warnings}}if(t==="arch"){const r=Dt(e),h=ln(r,n),m=fn(r);return{mode:t,theme:n,svg:h,mermaid:m,width:r.width,height:r.height,stats:{nodes:r.nodes.length,edges:r.edges.length,clusters:r.clusters.length},warnings:r.warnings}}if(t==="fsm"){const r=Jt(e),h=nn(r,n),m=on(r);return{mode:t,theme:n,svg:h,mermaid:m,width:r.width,height:r.height,stats:{states:r.states.length,transitions:r.transitions.length,issues:r.analysis.diagnostics.length},warnings:r.warnings}}const o=Ht(e),i=cn(o,n),s=un(o);return{mode:t,theme:n,svg:i,mermaid:s,width:o.width,height:o.height,stats:{participants:o.participants.length,messages:o.messages.length,steps:o.steps.length},warnings:o.warnings}}function it(t){return t.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"diagramloom"}async function He(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const e=document.createElement("textarea");e.value=t,e.setAttribute("readonly","true"),e.style.position="fixed",e.style.top="-9999px",e.style.opacity="0",document.body.appendChild(e),e.select();const n=document.execCommand("copy");return document.body.removeChild(e),n}catch{return!1}}function rt(t,e){const n=URL.createObjectURL(t),o=document.createElement("a");o.href=n,o.download=e,o.rel="noopener",document.body.appendChild(o),o.click(),document.body.removeChild(o),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}function mn(t,e){const n=`${it(e)}.svg`,o=new Blob([t],{type:"image/svg+xml;charset=utf-8"});return rt(o,n),n}async function gn(t,e,n,o,i=2){const s=`${it(o)}.png`,r=new Blob([t],{type:"image/svg+xml;charset=utf-8"}),h=URL.createObjectURL(r);try{const m=await new Promise((T,w)=>{const g=new Image;g.decoding="async",g.onload=()=>T(g),g.onerror=()=>w(new Error("Failed to decode SVG image")),g.src=h}),y=document.createElement("canvas"),c=Math.max(1,Math.round(e*i)),d=Math.max(1,Math.round(n*i));y.width=c,y.height=d;const $=y.getContext("2d");if(!$)throw new Error("Canvas 2D context unavailable");$.scale(i,i),$.drawImage(m,0,0,e,n);const k=await new Promise((T,w)=>{y.toBlob(g=>{g?T(g):w(new Error("Canvas PNG serialization failed"))},"image/png")});return rt(k,s),s}finally{URL.revokeObjectURL(h)}}const pn=.25,$n=3.2;function yn(t,e,n){let o=1,i=24,s=24,r=!1,h=0,m=0,y=0,c=0;const d=()=>{e.style.transform=`translate(${Math.round(i)}px, ${Math.round(s)}px) scale(${o.toFixed(3)})`,n(Math.round(o*100))},$=a=>Math.min($n,Math.max(pn,a)),k=(a,f,u)=>{const b=$(a),E=b/o;i=f-(f-i)*E,s=u-(u-s)*E,o=b,d()},T=a=>{a.preventDefault();const f=t.getBoundingClientRect(),u=a.clientX-f.left,b=a.clientY-f.top,E=a.deltaY<0?1.12:.89;k(o*E,u,b)},w=a=>{a.button===0&&(r=!0,h=a.clientX,m=a.clientY,y=i,c=s,t.classList.add("is-dragging"),t.setPointerCapture(a.pointerId))},g=a=>{r&&(i=y+(a.clientX-h),s=c+(a.clientY-m),d())},l=a=>{r&&(r=!1,t.classList.remove("is-dragging"),t.hasPointerCapture(a.pointerId)&&t.releasePointerCapture(a.pointerId))};return t.addEventListener("wheel",T,{passive:!1}),t.addEventListener("pointerdown",w),t.addEventListener("pointermove",g),t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),d(),{zoomIn(){const a=t.getBoundingClientRect();k(o*1.2,a.width/2,a.height/2)},zoomOut(){const a=t.getBoundingClientRect();k(o/1.2,a.width/2,a.height/2)},reset(){o=1,i=24,s=24,d()},fitToContent(a,f){const u=t.getBoundingClientRect();if(u.width<=0||u.height<=0){o=1,i=20,s=20,d();return}const b=36,E=Math.max(120,u.width-b*2),v=Math.max(120,u.height-b*2);o=$(Math.min(E/Math.max(1,a),v/Math.max(1,f),1.15)),i=Math.round((u.width-a*o)/2),s=Math.round((u.height-f*o)/2),d()},getScale(){return o},destroy(){t.removeEventListener("wheel",T),t.removeEventListener("pointerdown",w),t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",l),t.removeEventListener("pointercancel",l)}}}const at="diagramloom.studio.v1",bn=`
model AuditLog {
  id        Int      @id @default(autoincrement())
  userId    Int
  action    String
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
}
`,xn={erd:`
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  action VARCHAR(64) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);
`,arch:`
group "Observability" {
  [API Gateway] --> [Metrics Collector] : OTLP
  [Metrics Collector] -> [(TimeSeries DB)] : Write
}
`,sequence:`
== Health Check ==
Client -> API: GET /health
Note over API: Verify DB & Cache ping
API -->> Client: 200 OK
`,fsm:`
  Retrying --> Running : retry [attempts < 3] / backoff
  Retrying --> [*] : exhaust
`};function wn(){const t={mode:"erd",theme:"dark-neon",locale:"en",drafts:{erd:ce("erd").source,arch:ce("arch").source,sequence:ce("sequence").source,fsm:ce("fsm").source}};try{const e=window.localStorage.getItem(at);if(!e)return t;const n=JSON.parse(e),o=n.mode==="erd"||n.mode==="arch"||n.mode==="sequence"||n.mode==="fsm"?n.mode:t.mode,i=n.theme==="dark-neon"||n.theme==="blueprint"||n.theme==="print-light"?n.theme:t.theme,s=n.locale==="zh_TW"||n.locale==="en"?n.locale:t.locale;return{mode:o,theme:i,locale:s,drafts:{erd:typeof n.drafts?.erd=="string"?n.drafts.erd:t.drafts.erd,arch:typeof n.drafts?.arch=="string"?n.drafts.arch:t.drafts.arch,sequence:typeof n.drafts?.sequence=="string"?n.drafts.sequence:t.drafts.sequence,fsm:typeof n.drafts?.fsm=="string"?n.drafts.fsm:t.drafts.fsm}}}catch{return t}}function ee(t){try{window.localStorage.setItem(at,JSON.stringify(t))}catch{}}function Sn(t,e){const i=new DOMParser().parseFromString(e,"image/svg+xml").documentElement;i&&i.nodeName.toLowerCase()==="svg"?t.replaceChildren(document.importNode(i,!0)):t.textContent="SVG render error"}function En(t){const e=wn();let n=null,o=0,i=!1,s=null,r=null,h=null,m=!0;t.innerHTML=`
    <div class="dl-shell" data-theme="${e.theme}">
      <header class="dl-header">
        <div class="dl-brand">
          <img class="dl-logo" src="./icon.svg" alt="DiagramLoom logo" width="32" height="32" />
          <div class="dl-brand-text">
            <div class="dl-title-row">
              <h1 data-i18n="app.title"></h1>
              <span class="dl-version">v1.1.0</span>
              <span class="dl-offline-pill" data-i18n="app.offlineBadge"></span>
            </div>
            <p class="dl-tagline" data-i18n="app.tagline"></p>
          </div>
        </div>

        <nav class="dl-mode-tabs" role="tablist" aria-label="Diagram Mode">
          <button type="button" class="dl-mode-btn" data-mode="erd" role="tab" data-i18n="mode.erd"></button>
          <button type="button" class="dl-mode-btn" data-mode="arch" role="tab" data-i18n="mode.arch"></button>
          <button type="button" class="dl-mode-btn" data-mode="sequence" role="tab" data-i18n="mode.sequence"></button>
          <button type="button" class="dl-mode-btn" data-mode="fsm" role="tab" data-i18n="mode.fsm"></button>
        </nav>

        <div class="dl-controls">
          <label class="dl-select-wrap">
            <span data-i18n="preset.label"></span>
            <select id="dl-preset-select" aria-label="Sample preset"></select>
          </label>
          <label class="dl-select-wrap">
            <span data-i18n="theme.label"></span>
            <select id="dl-theme-select" aria-label="Diagram theme">
              <option value="dark-neon"></option>
              <option value="blueprint"></option>
              <option value="print-light"></option>
            </select>
          </label>
          <button type="button" id="dl-lang-btn" class="dl-btn dl-btn-ghost" data-i18n="lang.toggle"></button>
        </div>
      </header>

      <main class="dl-workspace" id="dl-workspace">
        <section class="dl-pane dl-editor-pane" id="dl-editor-pane">
          <div class="dl-pane-header">
            <div class="dl-pane-title-wrap">
              <span class="dl-pane-title" id="dl-editor-title"></span>
              <span class="dl-line-count" id="dl-line-count"></span>
            </div>
            <div class="dl-pane-actions">
              <button type="button" id="dl-snippet-btn" class="dl-btn dl-btn-subtle" data-i18n="editor.insertSnippet"></button>
              <button type="button" id="dl-clear-btn" class="dl-btn dl-btn-subtle" data-i18n="editor.clear"></button>
              <button type="button" id="dl-render-btn" class="dl-btn dl-btn-primary" data-i18n="editor.renderNow"></button>
            </div>
          </div>

          <div class="dl-hint-bar" id="dl-editor-hint"></div>

          <div class="dl-editor-wrap">
            <textarea
              id="dl-source-input"
              class="dl-textarea"
              spellcheck="false"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
            ></textarea>
          </div>

          <div class="dl-warnings" id="dl-warnings" hidden></div>
        </section>

        <div class="dl-splitter" id="dl-splitter" role="separator" aria-orientation="vertical" tabindex="0"></div>

        <section class="dl-pane dl-preview-pane">
          <div class="dl-pane-header">
            <div class="dl-pane-title-wrap">
              <span class="dl-pane-title" data-i18n="preview.title"></span>
              <span class="dl-zoom-badge" id="dl-zoom-label">100%</span>
            </div>
            <div class="dl-pane-actions dl-export-actions">
              <button type="button" id="dl-copy-svg-btn" class="dl-btn dl-btn-accent" data-i18n="action.copySvg"></button>
              <button type="button" id="dl-download-svg-btn" class="dl-btn dl-btn-subtle" data-i18n="action.downloadSvg"></button>
              <button type="button" id="dl-export-png-btn" class="dl-btn dl-btn-subtle" data-i18n="action.exportPng"></button>
              <button type="button" id="dl-copy-mermaid-btn" class="dl-btn dl-btn-subtle" data-i18n="action.copyMermaid"></button>
              <button type="button" id="dl-toggle-mermaid-btn" class="dl-btn dl-btn-ghost" data-i18n="preview.mermaidToggle"></button>
            </div>
          </div>

          <div class="dl-stage-container">
            <div class="dl-viewport" id="dl-viewport">
              <div class="dl-canvas" id="dl-canvas"></div>
            </div>

            <div class="dl-zoom-toolbar">
              <button type="button" id="dl-zoom-out" class="dl-icon-btn" aria-label="Zoom out">&minus;</button>
              <button type="button" id="dl-zoom-reset" class="dl-icon-btn" data-i18n="preview.reset"></button>
              <button type="button" id="dl-zoom-in" class="dl-icon-btn" aria-label="Zoom in">+</button>
              <button type="button" id="dl-zoom-fit" class="dl-icon-btn" data-i18n="preview.fit"></button>
            </div>

            <div class="dl-mermaid-drawer" id="dl-mermaid-drawer" hidden>
              <div class="dl-mermaid-header">
                <strong data-i18n="preview.mermaidTitle"></strong>
                <button type="button" id="dl-mermaid-close" class="dl-btn dl-btn-ghost" data-i18n="preview.close"></button>
              </div>
              <pre class="dl-mermaid-code" id="dl-mermaid-code"></pre>
            </div>
          </div>
        </section>
      </main>

      <footer class="dl-footer">
        <div class="dl-status-left">
          <span class="dl-status-dot"></span>
          <span id="dl-status-stats"></span>
          <span class="dl-sep">&middot;</span>
          <span id="dl-status-timing"></span>
        </div>
        <div class="dl-status-right">
          <span class="dl-shortcuts" data-i18n="status.shortcuts"></span>
          <a class="dl-privacy-link" href="./privacy.html" data-i18n="app.privacy"></a>
        </div>
      </footer>

      <div class="dl-toast" id="dl-toast" role="status" aria-live="polite" hidden></div>
    </div>
  `;const y=t.querySelector(".dl-shell"),c=t.querySelector("#dl-workspace"),d=t.querySelector("#dl-editor-pane"),$=t.querySelector("#dl-splitter"),k=Array.from(t.querySelectorAll(".dl-mode-btn")),T=t.querySelector("#dl-preset-select"),w=t.querySelector("#dl-theme-select"),g=t.querySelector("#dl-lang-btn"),l=t.querySelector("#dl-editor-title"),a=t.querySelector("#dl-line-count"),f=t.querySelector("#dl-editor-hint"),u=t.querySelector("#dl-source-input"),b=t.querySelector("#dl-warnings"),E=t.querySelector("#dl-viewport"),v=t.querySelector("#dl-canvas"),p=t.querySelector("#dl-zoom-label"),x=t.querySelector("#dl-mermaid-drawer"),C=t.querySelector("#dl-mermaid-code"),A=t.querySelector("#dl-status-stats"),B=t.querySelector("#dl-status-timing"),O=t.querySelector("#dl-toast"),R=M=>{O.textContent=M,O.hidden=!1,O.classList.add("is-visible"),r!==null&&window.clearTimeout(r),r=window.setTimeout(()=>{O.classList.remove("is-visible"),O.hidden=!0},2400)};h=yn(E,v,M=>{p.textContent=`${M}%`});const q=()=>{const M=Se(e.mode);T.replaceChildren();for(const F of M){const K=document.createElement("option");K.value=F.id,K.textContent=W(e.locale,F.titleKey),T.appendChild(K)}},S=()=>{const M=u.value?u.value.split(/\r?\n/).length:0;a.textContent=W(e.locale,"editor.lines",{count:M})},L=()=>{n&&(n.mode==="erd"?A.textContent=W(e.locale,"status.erdStats",{tables:n.stats.tables??0,columns:n.stats.columns??0,relations:n.stats.relations??0}):n.mode==="arch"?A.textContent=W(e.locale,"status.archStats",{nodes:n.stats.nodes??0,edges:n.stats.edges??0,clusters:n.stats.clusters??0}):n.mode==="fsm"?A.textContent=W(e.locale,"status.fsmStats",{states:n.stats.states??0,transitions:n.stats.transitions??0,issues:n.stats.issues??0}):A.textContent=W(e.locale,"status.seqStats",{participants:n.stats.participants??0,messages:n.stats.messages??0,steps:n.stats.steps??0}),B.textContent=W(e.locale,"status.ready",{ms:o.toFixed(1)}))},D=()=>{document.documentElement.lang=e.locale==="zh_TW"?"zh-Hant":"en",t.querySelectorAll("[data-i18n]").forEach(Z=>{const V=Z.dataset.i18n;V&&(Z.textContent=W(e.locale,V))});const M=w.options;M.length>=3&&(M[0].textContent=W(e.locale,"theme.dark-neon"),M[1].textContent=W(e.locale,"theme.blueprint"),M[2].textContent=W(e.locale,"theme.print-light")),w.value=e.theme;const F=`editor.title.${e.mode}`,K=`editor.hint.${e.mode}`,j=`editor.placeholder.${e.mode}`;l.textContent=W(e.locale,F),f.textContent=W(e.locale,K),u.placeholder=W(e.locale,j),q(),S(),L()},N=(M=!1)=>{const F=performance.now(),K=hn(e.mode,u.value,e.theme);if(o=Math.max(.1,performance.now()-F),n=K,Sn(v,K.svg),C.textContent=K.mermaid,K.warnings.length>0){b.hidden=!1,b.replaceChildren();const j=document.createElement("div");j.className="dl-warnings-title",j.textContent=W(e.locale,"status.warnings",{count:K.warnings.length}),b.appendChild(j);const Z=document.createElement("ul");for(const V of K.warnings){const J=document.createElement("li");J.textContent=V,Z.appendChild(J)}b.appendChild(Z)}else b.hidden=!0,b.replaceChildren();S(),L(),m&&h&&(m=!1,window.requestAnimationFrame(()=>{h?.fitToContent(K.width,K.height)})),M&&R(W(e.locale,"toast.rendered",{ms:o.toFixed(1)}))},P=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{N(!1)},110)},_=M=>{e.drafts[e.mode]=u.value,e.mode=M,m=!0,k.forEach(F=>{const K=F.dataset.mode===M;F.classList.toggle("is-active",K),F.setAttribute("aria-selected",String(K))}),u.value=e.drafts[M],D(),ee(e),N(!1)};k.forEach(M=>{M.addEventListener("click",()=>{const F=M.dataset.mode;F&&F!==e.mode&&_(F)})}),T.addEventListener("change",()=>{const M=Se(e.mode).find(F=>F.id===T.value);M&&(u.value=M.source,e.drafts[e.mode]=M.source,m=!0,ee(e),N(!1))}),w.addEventListener("change",()=>{e.theme=w.value,y.dataset.theme=e.theme,ee(e),N(!1)}),g.addEventListener("click",()=>{e.locale=e.locale==="en"?"zh_TW":"en",ee(e),D()}),u.addEventListener("input",()=>{e.drafts[e.mode]=u.value,ee(e),S(),P()}),u.addEventListener("keydown",M=>{if(M.key==="Tab"){M.preventDefault();const F=u.selectionStart,K=u.selectionEnd,j=u.value;u.value=`${j.slice(0,F)}  ${j.slice(K)}`,u.selectionStart=u.selectionEnd=F+2,e.drafts[e.mode]=u.value,P()}}),t.querySelector("#dl-render-btn").addEventListener("click",()=>{N(!0)}),t.querySelector("#dl-snippet-btn").addEventListener("click",()=>{const M=e.mode==="erd"&&Ve(u.value)?bn:xn[e.mode];u.value=`${u.value.trimEnd()}
${M}`,e.drafts[e.mode]=u.value,ee(e),N(!1),R(W(e.locale,"toast.snippetInserted"))}),t.querySelector("#dl-clear-btn").addEventListener("click",()=>{u.value="",e.drafts[e.mode]="",ee(e),N(!1)});const U=async()=>{if(!n)return;const M=await He(n.svg);R(W(e.locale,M?"toast.svgCopied":"toast.copyFailed"))};t.querySelector("#dl-copy-svg-btn").addEventListener("click",()=>{U()}),t.querySelector("#dl-download-svg-btn").addEventListener("click",()=>{if(!n)return;const M=mn(n.svg,`diagramloom-${e.mode}`);R(W(e.locale,"toast.svgDownloaded",{file:M}))}),t.querySelector("#dl-export-png-btn").addEventListener("click",async()=>{if(n)try{const M=await gn(n.svg,n.width,n.height,`diagramloom-${e.mode}`,2);R(W(e.locale,"toast.pngDownloaded",{file:M}))}catch{R(W(e.locale,"toast.pngFailed"))}}),t.querySelector("#dl-copy-mermaid-btn").addEventListener("click",async()=>{if(!n)return;const M=await He(n.mermaid);R(W(e.locale,M?"toast.mermaidCopied":"toast.copyFailed"))});const X=M=>{i=M!==void 0?M:!i,x.hidden=!i};t.querySelector("#dl-toggle-mermaid-btn").addEventListener("click",()=>{X()}),t.querySelector("#dl-mermaid-close").addEventListener("click",()=>{X(!1)}),t.querySelector("#dl-zoom-in").addEventListener("click",()=>{h?.zoomIn()}),t.querySelector("#dl-zoom-out").addEventListener("click",()=>{h?.zoomOut()}),t.querySelector("#dl-zoom-reset").addEventListener("click",()=>{h?.reset()}),t.querySelector("#dl-zoom-fit").addEventListener("click",()=>{n&&h?.fitToContent(n.width,n.height)});let H=!1;$.addEventListener("pointerdown",M=>{H=!0,$.setPointerCapture(M.pointerId),document.body.classList.add("dl-resizing")}),$.addEventListener("pointermove",M=>{if(!H)return;const F=c.getBoundingClientRect(),K=(M.clientX-F.left)/F.width*100,j=Math.min(68,Math.max(24,K));d.style.flexBasis=`${j.toFixed(1)}%`});const ae=M=>{H&&(H=!1,document.body.classList.remove("dl-resizing"),$.hasPointerCapture(M.pointerId)&&$.releasePointerCapture(M.pointerId))};$.addEventListener("pointerup",ae),$.addEventListener("pointercancel",ae),window.addEventListener("keydown",M=>{const F=M.ctrlKey||M.metaKey;if(F&&M.key==="Enter"){M.preventDefault(),N(!0);return}if(F&&M.shiftKey&&M.key.toLowerCase()==="c"){M.preventDefault(),U();return}M.altKey&&!F&&(M.key==="1"?(M.preventDefault(),_("erd")):M.key==="2"?(M.preventDefault(),_("arch")):M.key==="3"?(M.preventDefault(),_("sequence")):M.key==="4"&&(M.preventDefault(),_("fsm")))}),k.forEach(M=>{const F=M.dataset.mode===e.mode;M.classList.toggle("is-active",F),M.setAttribute("aria-selected",String(F))}),u.value=e.drafts[e.mode],D(),N(!1)}const Ge=document.getElementById("app");Ge&&En(Ge);
