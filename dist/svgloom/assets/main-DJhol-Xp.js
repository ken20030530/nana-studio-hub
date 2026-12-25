/* empty css             */(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const n of l)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function e(l){const n={};return l.integrity&&(n.integrity=l.integrity),l.referrerPolicy&&(n.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?n.credentials="include":l.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(l){if(l.ep)return;l.ep=!0;const n=e(l);fetch(l.href,n)}})();const J={"app.title":"SvgLoom","app.subtitle":"Vector Path Optimizer · Sprite Sheet Builder · Parametric CSS Animator","app.badgeLocal":"100% Client-Side","app.privacy":"Privacy","app.shortcutsHint":"Alt+1..3 Tabs · Ctrl+Shift+C Copy","tab.optimizer":"Path & Byte Optimizer","tab.sprite":"Sprite Sheet & React/Vue Map","tab.animator":"Parametric SVG Animator","sample.loomMark":"Loom Mark (Bloated)","sample.pulseWave":"Pulse Waveform","sample.orbitAtom":"Orbit Atom","sample.rocketLaunch":"Rocket Launch","sample.shieldLock":"Shield Lock","sample.cloudSync":"Cloud Sync","sample.sparkCompass":"Spark Compass","sample.prismCube":"Prism Cube","opt.presets":"Built-in Vector Presets","opt.upload":"Upload .svg","opt.inputLabel":"Source SVG Markup","opt.outputLabel":"Optimized SVG Output","opt.precision":"Decimal Precision","opt.removeComments":"Strip XML Comments","opt.removeMetadata":"Strip Metadata & Desc","opt.removeEditorData":"Strip Inkscape / Editor Bloat","opt.removeEmptyGroups":"Remove Empty <g>","opt.convertCurrentColor":"Convert to currentColor","opt.sanitizeScripts":"Sanitize <script> & on*","opt.statsOriginal":"Original","opt.statsOptimized":"Optimized","opt.statsSaved":"Saved","opt.statsPaths":"Paths / Cmds","opt.previewBefore":"Before","opt.previewAfter":"After","opt.copy":"Copy Optimized SVG","opt.download":"Download .svg","opt.sendAnimator":"Animate This →","opt.addToSprite":"Add to Sprite +","opt.backdrop":"Backdrop","opt.bgDark":"Dark","opt.bgLight":"Light","opt.bgGrid":"Grid","sprite.queueTitle":"Sprite Icon Queue","sprite.loadSamples":"Load All 8 Presets","sprite.addCurrent":"Add Current Optimizer SVG","sprite.uploadMany":"Upload .svg Files","sprite.clearAll":"Clear Queue","sprite.prefix":"Symbol Prefix","sprite.componentName":"Component Name","sprite.precision":"Precision","sprite.currentColor":"Normalize to currentColor","sprite.previewTitle":"Live Sprite Symbol Sheet","sprite.emptyQueue":"Add one or more SVG icons to build a sprite sheet and typed component map.","sprite.codeTabSprite":"Sprite SVG","sprite.codeTabTs":"TypeScript Map","sprite.codeTabReact":"React TSX","sprite.codeTabVue":"Vue 3 SFC","sprite.codeTabHtml":"HTML <use>","sprite.copyCode":"Copy Active Code","sprite.downloadSprite":"Download sprite.svg","sprite.remove":"Remove","sprite.statsIcons":"Symbols","sprite.statsTotal":"Sprite Size","anim.sourceTitle":"Vector Source","anim.fromOptimizer":"Import from Optimizer","anim.presetTitle":"Animation Preset","anim.preset.stroke-draw":"Stroke Draw","anim.preset.pulse-glow":"Pulse Glow","anim.preset.float-bob":"Float Bob","anim.preset.spin-orbit":"Spin Orbit","anim.preset.dash-march":"Dash March","anim.duration":"Duration (s)","anim.delay":"Delay (s)","anim.stagger":"Path Stagger (s)","anim.easing":"Easing","anim.iteration":"Playback","anim.iterInfinite":"Loop Infinite","anim.iterOnce":"Play Once","anim.accentColor":"Glow Color","anim.amplitude":"Float Amplitude (px)","anim.dashArray":"Dash Pattern","anim.reducedMotion":"Include prefers-reduced-motion guard","anim.replay":"Replay Preview","anim.livePreview":"Live Animated SVG Preview","anim.codeLabel":"Standalone Animated .svg (Zero-JS CSS)","anim.copySvg":"Copy Animated SVG","anim.downloadSvg":"Download Animated .svg","anim.targets":"Animated Shapes","anim.size":"Output Size","toast.copied":"Copied to clipboard!","toast.copyFailed":"Clipboard blocked — select text to copy manually.","toast.addedSprite":"Added SVG to Sprite Sheet queue.","toast.loadedSamples":"Loaded all 8 presets into Sprite queue.","toast.importedOptimizer":"Imported optimized SVG into Animator.","toast.downloaded":"Downloaded {filename}","footer.credit":"Nana Studio Product #21 · SvgLoom v1.0.0 · Zero Telemetry"},le={"app.title":"SvgLoom","app.subtitle":"向量路徑壓縮 · Sprite Sheet 產生器 · 參數化純 CSS 動畫工作室","app.badgeLocal":"100% 本機執行","app.privacy":"隱私權政策","app.shortcutsHint":"Alt+1..3 切換分頁 · Ctrl+Shift+C 複製輸出","tab.optimizer":"路徑與位元組壓縮","tab.sprite":"Sprite Sheet 與 React/Vue 圖示庫","tab.animator":"參數化 SVG 動畫","sample.loomMark":"Loom 標誌（含編輯器雜質）","sample.pulseWave":"脈衝波形圖","sample.orbitAtom":"軌道原子","sample.rocketLaunch":"火箭發射","sample.shieldLock":"安全護盾","sample.cloudSync":"雲端同步","sample.sparkCompass":"精準羅盤","sample.prismCube":"稜鏡立方體","opt.presets":"內建向量範例","opt.upload":"匯入 .svg","opt.inputLabel":"原始 SVG 原始碼","opt.outputLabel":"最佳化 SVG 輸出","opt.precision":"座標小數精度","opt.removeComments":"移除 XML 註解","opt.removeMetadata":"移除 Metadata 與 Desc","opt.removeEditorData":"清除 Inkscape／編輯器冗餘屬性","opt.removeEmptyGroups":"移除空白 <g> 群組","opt.convertCurrentColor":"轉換為 currentColor","opt.sanitizeScripts":"清除 <script> 與 on* 事件","opt.statsOriginal":"原始大小","opt.statsOptimized":"最佳化後","opt.statsSaved":"節省幅度","opt.statsPaths":"路徑／指令數","opt.previewBefore":"最佳化前","opt.previewAfter":"最佳化後","opt.copy":"複製最佳化 SVG","opt.download":"下載 .svg","opt.sendAnimator":"送至動畫產生器 →","opt.addToSprite":"加入 Sprite 清單 +","opt.backdrop":"預覽底色","opt.bgDark":"深色","opt.bgLight":"淺色","opt.bgGrid":"棋盤格","sprite.queueTitle":"Sprite 圖示佇列","sprite.loadSamples":"一鍵載入全部 8 個範例","sprite.addCurrent":"加入目前最佳化 SVG","sprite.uploadMany":"批次匯入 .svg","sprite.clearAll":"清空佇列","sprite.prefix":"Symbol ID 前綴","sprite.componentName":"元件名稱","sprite.precision":"座標精度","sprite.currentColor":"統一轉為 currentColor","sprite.previewTitle":"即時 Sprite Symbol 預覽","sprite.emptyQueue":"請新增一或多個 SVG 圖示以建立 Sprite Sheet 與強型別元件。","sprite.codeTabSprite":"Sprite SVG","sprite.codeTabTs":"TypeScript 型別","sprite.codeTabReact":"React TSX","sprite.codeTabVue":"Vue 3 SFC","sprite.codeTabHtml":"HTML <use>","sprite.copyCode":"複製目前程式碼","sprite.downloadSprite":"下載 sprite.svg","sprite.remove":"移除","sprite.statsIcons":"圖示數量","sprite.statsTotal":"Sprite 總大小","anim.sourceTitle":"向量來源","anim.fromOptimizer":"從路徑壓縮分頁匯入","anim.presetTitle":"動畫預設效果","anim.preset.stroke-draw":"筆畫描繪 (Stroke Draw)","anim.preset.pulse-glow":"脈衝光暈 (Pulse Glow)","anim.preset.float-bob":"懸浮起伏 (Float Bob)","anim.preset.spin-orbit":"軌道旋轉 (Spin Orbit)","anim.preset.dash-march":"虛線行進 (Dash March)","anim.duration":"動畫時長 (秒)","anim.delay":"延遲啟動 (秒)","anim.stagger":"路徑錯落延遲 (秒)","anim.easing":"緩動曲線","anim.iteration":"播放模式","anim.iterInfinite":"無限循環","anim.iterOnce":"播放一次","anim.accentColor":"光暈色彩","anim.amplitude":"懸浮振幅 (px)","anim.dashArray":"虛線節奏 (Dash Array)","anim.reducedMotion":"內建 prefers-reduced-motion 無障礙保護","anim.replay":"重播動畫預覽","anim.livePreview":"即時動態 SVG 預覽","anim.codeLabel":"獨立動態 .svg 原始碼（零 JS 純 CSS）","anim.copySvg":"複製動態 SVG","anim.downloadSvg":"下載動態 .svg","anim.targets":"動態向量元素","anim.size":"輸出大小","toast.copied":"已複製到剪貼簿！","toast.copyFailed":"瀏覽器拒絕剪貼簿權限，請手動選取複製。","toast.addedSprite":"已加入 Sprite Sheet 佇列。","toast.loadedSamples":"已載入全部 8 個內建圖示範例。","toast.importedOptimizer":"已匯入最佳化後的 SVG 至動畫工作室。","toast.downloaded":"已下載 {filename}","footer.credit":"Nana Studio 產品 #21 · SvgLoom v1.0.0 · 零遙測本機工具"},oe="svgloom_lang";function pe(){var a;try{const r=(a=globalThis.localStorage)==null?void 0:a.getItem(oe);if(r==="en"||r==="zh_TW")return r}catch{}return"en"}function ce(a){var r;try{(r=globalThis.localStorage)==null||r.setItem(oe,a)}catch{}}function z(a,r,e){let l=(a==="zh_TW"?le:J)[r]??J[r]??r;if(e)for(const[n,s]of Object.entries(e))l=l.replace(`{${n}}`,String(s));return l}const Y={precision:2,removeComments:!0,removeMetadata:!0,removeEditorData:!0,removeEmptyGroups:!0,removeDefaultAttrs:!0,sanitizeScripts:!0,convertToCurrentColor:!1,collapseWhitespace:!0,minifyPaths:!0,stripLeadingZeros:!0},H={M:2,m:2,L:2,l:2,H:1,h:1,V:1,v:1,C:6,c:6,S:4,s:4,Q:4,q:4,T:2,t:2,A:7,a:7,Z:0,z:0},de=new TextEncoder;function B(a){return de.encode(a).length}function Q(a){return Number.isFinite(a)?Math.max(0,Math.min(4,Math.round(a))):2}function O(a,r,e=!0){if(!Number.isFinite(a))return"0";const o=Q(r),l=10**o;let n=Math.round(a*l)/l;(Object.is(n,-0)||Math.abs(n)===0)&&(n=0);let s=o===0?String(Math.round(n)):n.toFixed(o);return s.includes(".")&&(s=s.replace(/\.?0+$/,"")),(s==="-0"||s==="")&&(s="0"),e&&(s.startsWith("0.")?s=s.slice(1):s.startsWith("-0.")&&(s=`-${s.slice(2)}`)),s}function V(a,r){let e=r;for(;e<a.length;){const o=a[e];if(o===" "||o==="	"||o===`
`||o==="\r"||o==="\f"||o===",")e+=1;else break}return e}function me(a,r){const e=V(a,r);if(e>=a.length)return null;const o=a[e];return o==="0"||o==="1"?{value:o==="1"?1:0,nextIndex:e+1}:null}function q(a){return a>="0"&&a<="9"}function re(a,r){let e=V(a,r);if(e>=a.length)return null;const o=e;(a[e]==="+"||a[e]==="-")&&(e+=1);let l=!1;for(;e<a.length&&q(a[e]);)l=!0,e+=1;if(e<a.length&&a[e]===".")for(e+=1;e<a.length&&q(a[e]);)l=!0,e+=1;if(!l)return null;if(e<a.length&&(a[e]==="e"||a[e]==="E")){let p=e+1;p<a.length&&(a[p]==="+"||a[p]==="-")&&(p+=1);const m=p;for(;p<a.length&&q(a[p]);)p+=1;p>m&&(e=p)}const n=a.slice(o,e),s=Number(n);return Number.isFinite(s)?{value:s,nextIndex:e}:null}function ue(a){const r=[];let e=0,o=null;for(;e<a.length&&(e=V(a,e),!(e>=a.length));){const l=a[e];if(Object.prototype.hasOwnProperty.call(H,l)){if(o=l,e+=1,l==="Z"||l==="z"){r.push({command:l,params:[]}),o=null;continue}}else if(!o){e+=1;continue}const n=H[o];if(n===0){r.push({command:o,params:[]}),o=null;continue}let s=!0;for(;e<a.length;){const p=V(a,e);if(p>=a.length){e=p;break}const m=a[p];if(Object.prototype.hasOwnProperty.call(H,m)){e=p;break}const g=[];let h=p,y=!0;for(let f=0;f<n;f+=1){const t=(o==="A"||o==="a")&&(f===3||f===4)?me(a,h):re(a,h);if(!t){y=!1;break}g.push(t.value),h=t.nextIndex}if(!y){e=Math.max(p+1,h);break}let u=o;s||(o==="M"?u="L":o==="m"&&(u="l")),r.push({command:u,params:g}),s=!1,e=h}}return r}function be(a,r,e=!0){const o=Q(r);let l="",n=null,s="";const p=(m,g=!1)=>{if(l.length===0||/[A-Za-z]$/.test(l)){l+=m,s=m;return}if(g){l+=` ${m}`,s=m;return}if(m.startsWith("-")){l+=m,s=m;return}if(m.startsWith(".")&&s.includes(".")){l+=m,s=m;return}l+=` ${m}`,s=m};for(const m of a){const{command:g,params:h}=m;if(g==="Z"||g==="z"){if(n==="Z"||n==="z")continue;l+=g,n=g,s="";continue}if(n===g||n==="M"&&g==="L"||n==="m"&&g==="l"||(l+=g,s=""),g==="A"||g==="a")p(O(h[0],o,e)),p(O(h[1],o,e)),p(O(h[2],o,e)),p(h[3]?"1":"0",!0),p(h[4]?"1":"0",!0),p(O(h[5],o,e)),p(O(h[6],o,e));else for(const u of h)p(O(u,o,e));n=g}return l}function ve(a,r=2,e=!0){const o=ue(a);return{optimized:be(o,r,e),commands:o}}function ge(a){let r=a,e=0;const o=(l,n="")=>{r=r.replace(l,()=>(e+=1,n))};return o(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi),o(/<script\b[^>]*\/>/gi),o(/<foreignObject\b[^>]*>[\s\S]*?<\/foreignObject\s*>/gi),o(/<foreignObject\b[^>]*\/>/gi),o(/<iframe\b[^>]*>[\s\S]*?<\/iframe\s*>/gi),o(/<iframe\b[^>]*\/>/gi),r=r.replace(/(\s+)on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+)/gi,()=>(e+=1,"")),r=r.replace(/(\s+)(?:xlink:)?(?:href|src)\s*=\s*(?:"\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"]*"|'\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^']*')/gi,()=>(e+=1,"")),r=r.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi,(l,n)=>{let s=n;const p=s.replace(/expression\s*\([^)]*\)/gi,()=>(e+=1,"")).replace(/url\s*\(\s*['"]?\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^)]*\)/gi,()=>(e+=1,"none"));return p===s?l:l.replace(n,p)}),{cleaned:r,removedCount:e}}function ee(a){const r=a.trim().toLowerCase();return r===""||r==="none"||r==="transparent"||r==="currentcolor"||r==="inherit"||r.startsWith("url(")||r.startsWith("var(")}function fe(a){let r=a.replace(/(\s)(fill|stroke)\s*=\s*(["'])([^"']*)\3/gi,(e,o,l,n,s)=>ee(s)?e:`${o}${l}=${n}currentColor${n}`);return r=r.replace(/(\sstyle\s*=\s*)(["'])([^"']*)\2/gi,(e,o,l,n)=>{const s=n.replace(/(^|;\s*)(fill|stroke)\s*:\s*([^;]+)/gi,(p,m,g,h)=>ee(h)?p:`${m}${g}:currentColor`);return`${o}${l}${s}${l}`}),r}function he(a,r,e){const o=[];let l=0;for(;l<a.length;){const n=re(a,l);if(!n)break;o.push(n.value),l=n.nextIndex}return o.length===0?a.trim():o.map(n=>O(n,r,e)).join(" ")}function P(a,r={}){const e={...Y,...r,precision:Q(r.precision??Y.precision)},o=B(a),l=[];let n=0;if(!a||!a.trim())return{optimized:"",originalBytes:0,optimizedBytes:0,savedBytes:0,savedPercent:0,pathStats:{pathCount:0,commandCount:0,originalPathBytes:0,optimizedPathBytes:0,commandsByType:{}},warnings:["Input SVG is empty."],sanitizedItems:0};let s=a.trim();if(/<svg\b/i.test(s)||l.push("No <svg> root element detected; returning sanitized text."),e.sanitizeScripts){const y=ge(s);s=y.cleaned,n=y.removedCount,n>0&&l.push(`Sanitized ${n} potentially unsafe script/event item(s).`)}if(e.removeComments&&(s=s.replace(/<!--[\s\S]*?-->/g,"")),e.removeMetadata&&(s=s.replace(/<\?xml[\s\S]*?\?>/gi,""),s=s.replace(/<!DOCTYPE[\s\S]*?>/gi,""),s=s.replace(/<metadata\b[^>]*>[\s\S]*?<\/metadata\s*>/gi,""),s=s.replace(/<metadata\b[^>]*\/>/gi,""),s=s.replace(/<desc\b[^>]*>[\s\S]*?<\/desc\s*>/gi,""),s=s.replace(/<desc\b[^>]*\/>/gi,"")),e.removeEditorData){s=s.replace(/<sodipodi:namedview\b[^>]*>[\s\S]*?<\/sodipodi:namedview\s*>/gi,""),s=s.replace(/<sodipodi:namedview\b[^>]*\/>/gi,""),s=s.replace(/<inkscape:path-effect\b[^>]*>[\s\S]*?<\/inkscape:path-effect\s*>/gi,""),s=s.replace(/<inkscape:path-effect\b[^>]*\/>/gi,""),s=s.replace(/\s+xmlns:(?:inkscape|sodipodi|sketch|dc|cc|rdf|svg|serif|i|graph|x)\s*=\s*(?:"[^"]*"|'[^']*')/gi,""),s=s.replace(/\s+(?:inkscape|sodipodi|sketch|serif|dc|cc|rdf):[a-zA-Z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*')/gi,""),s=s.replace(/\s+data-name\s*=\s*(?:"[^"]*"|'[^']*')/gi,"");const y=s.replace(/\s+xmlns:xlink\s*=\s*(?:"[^"]*"|'[^']*')/gi,"");/\bxlink:[a-zA-Z0-9_-]+\s*=/.test(y)||(s=y)}e.removeDefaultAttrs&&(s=s.replace(/\s+version\s*=\s*(?:"1\.[01]"|'1\.[01]')/gi,""),s=s.replace(/\s+xml:space\s*=\s*(?:"preserve"|'preserve')/gi,""),s=s.replace(/\s+enable-background\s*=\s*(?:"[^"]*"|'[^']*')/gi,""),s=s.replace(/\s+(?:fill-opacity|stroke-opacity|opacity)\s*=\s*(?:"1(?:\.0+)?"|'1(?:\.0+)?')/gi,""),s=s.replace(/\s+(?:fill-rule|clip-rule)\s*=\s*(?:"nonzero"|'nonzero')/gi,""),s=s.replace(/\s+stroke-dashoffset\s*=\s*(?:"0(?:px)?"|'0(?:px)?')/gi,""),s=s.replace(/<svg\b([^>]*)>/i,(y,u)=>{const f=u.replace(/\s+x\s*=\s*(?:"0(?:px)?"|'0(?:px)?')/gi,"").replace(/\s+y\s*=\s*(?:"0(?:px)?"|'0(?:px)?')/gi,"");return y.replace(u,f)})),e.convertToCurrentColor&&(s=fe(s));const p={pathCount:0,commandCount:0,originalPathBytes:0,optimizedPathBytes:0,commandsByType:{}};if(s=s.replace(/(<path\b[^>]*?\sd\s*=\s*)(["'])([\s\S]*?)\2/gi,(y,u,f,c)=>{p.pathCount+=1,p.originalPathBytes+=B(c);const{optimized:t,commands:i}=ve(c,e.precision,e.stripLeadingZeros);p.commandCount+=i.length;for(const d of i){const S=d.command.toUpperCase();p.commandsByType[S]=(p.commandsByType[S]??0)+1}return e.minifyPaths?(p.optimizedPathBytes+=B(t),`${u}${f}${t}${f}`):(p.optimizedPathBytes+=B(c),y)}),e.minifyPaths&&(s=s.replace(/(\s(?:cx|cy|r|rx|ry|x1|y1|x2|y2|stroke-width|stroke-miterlimit)\s*=\s*)(["'])([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\2/gi,(y,u,f,c)=>{const t=Number(c);return Number.isFinite(t)?`${u}${f}${O(t,e.precision,e.stripLeadingZeros)}${f}`:y}),s=s.replace(/(\spoints\s*=\s*)(["'])([\s\S]*?)\2/gi,(y,u,f,c)=>`${u}${f}${he(c,e.precision,e.stripLeadingZeros)}${f}`)),e.removeEmptyGroups)for(let y=0;y<10;y+=1){const u=s;if(s=s.replace(/<g\b[^>]*>\s*<\/g\s*>/gi,""),s=s.replace(/<g\b[^>]*\/>/gi,""),s=s.replace(/<defs\b[^>]*>\s*<\/defs\s*>/gi,""),s=s.replace(/<defs\b[^>]*\/>/gi,""),s===u)break}e.collapseWhitespace?s=s.replace(/>\s+</g,"><").replace(/<([a-zA-Z0-9:_-]+)([^>]*)>/g,(y,u,f)=>{const c=f.replace(/\s+/g," ").replace(/\s+\/$/,"/").trim();return c?c==="/"?`<${u}/>`:c.endsWith("/")?`<${u} ${c.slice(0,-1).trimEnd()}/>`:`<${u} ${c}>`:`<${u}>`}).trim():s=s.trim();const m=B(s),g=o-m,h=o>0?Number((g/o*100).toFixed(1)):0;return{optimized:s,originalBytes:o,optimizedBytes:m,savedBytes:g,savedPercent:h,pathStats:p,warnings:l,sanitizedItems:n}}const N=[{id:"loom-mark",nameKey:"sample.loomMark",category:"logo",svg:`<?xml version="1.0" encoding="UTF-8"?>
<!-- Exported with Inkscape Vector Studio v1.3 -->
<svg xmlns="http://www.w3.org/2000/svg"
     xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
     xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
     version="1.1"
     x="0px"
     y="0px"
     viewBox="0 0 64 64"
     fill="none"
     xml:space="preserve">
  <metadata>SvgLoom Woven Emblem Draft</metadata>
  <desc>Bloated vector draft ready for path compression</desc>
  <sodipodi:namedview inkscape:zoom="4.0" />
  <g id="empty-guide" inkscape:label="Guides"></g>
  <g inkscape:groupmode="layer" data-name="WovenPaths">
    <path d="M 14.0000 46.0000 C 14.0000 26.5042 22.7501 18.0000 32.0000 18.0000 C 41.2499 18.0000 50.0000 26.5042 50.0000 46.0000" stroke="#38BDF8" stroke-width="3.5000" stroke-linecap="round" opacity="1.0" />
    <path d="M 14.0000 18.0000 C 23.0000 18.0000 27.5000 32.0000 32.0000 32.0000 C 36.5000 32.0000 41.0000 46.0000 50.0000 46.0000" stroke="#34D399" stroke-width="3.5000" stroke-linecap="round" stroke-opacity="1" />
    <circle cx="14.0000" cy="18.0000" r="3.5000" fill="#34D399" stroke="#34D399" stroke-width="1.5000" />
    <circle cx="50.0000" cy="46.0000" r="3.5000" fill="#38BDF8" stroke="#38BDF8" stroke-width="1.5000" />
    <circle cx="32.0000" cy="32.0000" r="4.0000" fill="#0B1220" stroke="#F8FAFC" stroke-width="2.5000" />
  </g>
</svg>`},{id:"pulse-wave",nameKey:"sample.pulseWave",category:"ui",svg:`<!-- Live Telemetry Waveform -->
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 64 64" fill="none">
  <metadata>Telemetry Path Asset</metadata>
  <rect x="6.0000" y="12.0000" width="52.0000" height="40.0000" rx="8.0000" stroke="#334155" stroke-width="2.0000" />
  <path d="M 10.0000 32.0000 L 20.0000 32.0000 L 25.2500 18.5000 L 31.7500 45.5000 L 38.0000 24.0000 L 42.5000 32.0000 L 54.0000 32.0000" stroke="#34D399" stroke-width="3.0000" stroke-linecap="round" stroke-linejoin="round" fill-opacity="1" />
</svg>`},{id:"orbit-atom",nameKey:"sample.orbitAtom",category:"logo",svg:`<svg xmlns="http://www.w3.org/2000/svg" xmlns:sketch="http://www.bohemiancoding.com/sketch/ns" viewBox="0 0 64 64" fill="none">
  <g></g>
  <ellipse cx="32.0000" cy="32.0000" rx="22.0000" ry="9.5000" stroke="#38BDF8" stroke-width="2.5000" transform="rotate(30 32 32)" />
  <ellipse cx="32.0000" cy="32.0000" rx="22.0000" ry="9.5000" stroke="#818CF8" stroke-width="2.5000" transform="rotate(-30 32 32)" />
  <ellipse cx="32.0000" cy="32.0000" rx="22.0000" ry="9.5000" stroke="#34D399" stroke-width="2.5000" transform="rotate(90 32 32)" />
  <circle cx="32.0000" cy="32.0000" r="4.5000" fill="#F8FAFC" stroke="#38BDF8" stroke-width="2.0000" />
</svg>`},{id:"rocket-launch",nameKey:"sample.rocketLaunch",category:"illustration",svg:`<!-- Rocket Illustration -->
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 64 64" fill="none" enable-background="new 0 0 64 64">
  <desc>Launch sequence vector icon</desc>
  <path d="M 32.0000 8.0000 C 40.5000 14.2500 44.0000 24.5000 42.0000 38.0000 L 22.0000 38.0000 C 20.0000 24.5000 23.5000 14.2500 32.0000 8.0000 Z" stroke="#38BDF8" stroke-width="2.8000" stroke-linejoin="round" />
  <path d="M 22.0000 31.0000 L 14.0000 40.0000 L 22.0000 42.0000 M 42.0000 31.0000 L 50.0000 40.0000 L 42.0000 42.0000" stroke="#34D399" stroke-width="2.8000" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="32.0000" cy="24.0000" r="4.0000" stroke="#F8FAFC" stroke-width="2.5000" />
  <path d="M 27.0000 44.0000 C 27.0000 50.5000 32.0000 55.5000 32.0000 55.5000 C 32.0000 55.5000 37.0000 50.5000 37.0000 44.0000" stroke="#F59E0B" stroke-width="2.8000" stroke-linecap="round" />
</svg>`},{id:"shield-lock",nameKey:"sample.shieldLock",category:"badge",svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <path d="M 32.0000 8.0000 L 50.0000 15.0000 L 50.0000 31.0000 C 50.0000 43.2500 42.2000 51.8000 32.0000 56.0000 C 21.8000 51.8000 14.0000 43.2500 14.0000 31.0000 L 14.0000 15.0000 Z" stroke="#34D399" stroke-width="2.8000" stroke-linejoin="round" />
  <path d="M 24.5000 32.0000 L 29.7500 37.2500 L 40.5000 26.0000" stroke="#38BDF8" stroke-width="3.2000" stroke-linecap="round" stroke-linejoin="round" />
</svg>`},{id:"cloud-sync",nameKey:"sample.cloudSync",category:"ui",svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <path d="M 18.5000 44.0000 L 45.5000 44.0000 A 10.5000 10.5000 0 0 0 47.0000 23.2500 A 14.5000 14.5000 0 0 0 19.2500 20.5000 A 11.5000 11.5000 0 0 0 18.5000 44.0000 Z" stroke="#38BDF8" stroke-width="2.8000" stroke-linejoin="round" />
  <path d="M 26.0000 31.0000 A 6.5000 6.5000 0 0 1 38.0000 28.5000 M 38.0000 35.0000 A 6.5000 6.5000 0 0 1 26.0000 37.5000" stroke="#34D399" stroke-width="2.5000" stroke-linecap="round" />
</svg>`},{id:"spark-compass",nameKey:"sample.sparkCompass",category:"ui",svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <circle cx="32.0000" cy="32.0000" r="22.0000" stroke="#38BDF8" stroke-width="2.5000" />
  <polygon points="32.0000,16.0000 37.5000,32.0000 32.0000,48.0000 26.5000,32.0000" stroke="#34D399" stroke-width="2.5000" stroke-linejoin="round" />
  <line x1="16.0000" y1="32.0000" x2="21.0000" y2="32.0000" stroke="#94A3B8" stroke-width="2.5000" stroke-linecap="round" />
  <line x1="43.0000" y1="32.0000" x2="48.0000" y2="32.0000" stroke="#94A3B8" stroke-width="2.5000" stroke-linecap="round" />
</svg>`},{id:"prism-cube",nameKey:"sample.prismCube",category:"illustration",svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <path d="M 32.0000 8.5000 L 52.5000 20.2500 L 52.5000 43.7500 L 32.0000 55.5000 L 11.5000 43.7500 L 11.5000 20.2500 Z" stroke="#38BDF8" stroke-width="2.8000" stroke-linejoin="round" />
  <path d="M 11.5000 20.2500 L 32.0000 32.0000 L 52.5000 20.2500 M 32.0000 32.0000 L 32.0000 55.5000" stroke="#34D399" stroke-width="2.6000" stroke-linecap="round" stroke-linejoin="round" />
</svg>`}];function $e(a){return a.trim().toLowerCase().replace(/\.svg$/i,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"icon"}function ye(a){return(a??"icon-").trim().replace(/[^a-zA-Z0-9_-]/g,"")||"icon-"}function Se(a){const r=(a??"SvgIcon").replace(/[^a-zA-Z0-9_]/g,"");return!r||!/^[A-Z]/.test(r)?"SvgIcon":r}function we(a){const r=a.match(/\bviewBox\s*=\s*(["'])([^"']+)\1/i);if(r)return r[2].trim().replace(/\s+/g," ");const e=a.match(/\bwidth\s*=\s*(["'])([0-9.]+)(?:px)?\1/i),o=a.match(/\bheight\s*=\s*(["'])([0-9.]+)(?:px)?\1/i);return e&&o?`0 0 ${e[2]} ${o[2]}`:"0 0 24 24"}function ke(a){const r=["fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","fill-rule","clip-rule"],e=[];for(const o of r){const l=new RegExp(`\\b${o}\\s*=\\s*(["'])([^"']*)\\1`,"i"),n=a.match(l);n&&e.push(`${o}="${n[2]}"`)}return e.length>0?` ${e.join(" ")}`:""}function xe(a,r){const e=new Map,o=/\bid\s*=\s*(["'])([^"']+)\1/g;let l=o.exec(a);for(;l!==null;){const s=l[2];e.has(s)||e.set(s,`${r}__${s}`),l=o.exec(a)}if(e.size===0)return a;let n=a.replace(/\bid\s*=\s*(["'])([^"']+)\1/g,(s,p,m)=>{const g=e.get(m)??m;return`id=${p}${g}${p}`});for(const[s,p]of e.entries()){const m=s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=n.replace(new RegExp(`url\\(\\s*#${m}\\s*\\)`,"g"),`url(#${p})`),n=n.replace(new RegExp(`((?:xlink:)?href\\s*=\\s*["'])#${m}(["'])`,"g"),`$1#${p}$2`)}return n}function Ce(a){return a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Z(a,r={}){const e=ye(r.prefix),o=Se(r.componentName),l=r.optimize??!0,n=r.precision??2,s=r.currentColor??!1,p=[],m=[],g=[],h=new Set;let y=0;a.length===0&&p.push("No SVG icons provided for sprite sheet generation.");for(let b=0;b<a.length;b+=1){const x=a[b];y+=B(x.svg);const T=P(x.svg,{precision:n,convertToCurrentColor:s,minifyPaths:l,removeComments:!0,removeMetadata:!0,removeEditorData:!0,removeEmptyGroups:!0,removeDefaultAttrs:!0,sanitizeScripts:!0,collapseWhitespace:!0}).optimized.match(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/i);if(!T){p.push(`Skipped "${x.name||x.id}": invalid or missing <svg> root.`);continue}const v=T[1],I=T[2].trim(),L=we(v),G=ke(v);let M=$e(x.name||x.id||`icon-${b+1}`);const E=e.toLowerCase();M.startsWith(E)&&M.length>E.length&&(M=M.replace(new RegExp(`^${Ce(E)}`),""));let D=M;if(h.has(D)){let W=2;for(;h.has(`${M}-${W}`);)W+=1;D=`${M}-${W}`,p.push(`Duplicate icon name "${M}" deduplicated to "${D}".`)}h.add(D);const F=`${e}${D}`,K=xe(I,F),X=`<symbol id="${F}" viewBox="${L}"${G}>${K}</symbol>`;g.push(X),m.push({originalName:x.name||x.id,symbolId:F,iconKey:D,viewBox:L,bytes:B(X)})}const u=g.length>0?`<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
  ${g.join(`
  `)}
</svg>`:'<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true"></svg>',f=m.map(b=>b.iconKey),c=f.length>0?f.map(b=>`  | '${b}'`).join(`
`):"  | never",t=m.map(b=>`  '${b.iconKey}': '${b.symbolId}',`).join(`
`),i=`export type ${o}Name =
${c};

export const ICON_SYMBOL_IDS = {
${t}
} as const satisfies Record<${o}Name, string>;
`,d=`import type { SVGProps } from 'react';

export type ${o}Name =
${c};

export const ICON_SYMBOL_IDS = {
${t}
} as const satisfies Record<${o}Name, string>;

export interface ${o}Props extends SVGProps<SVGSVGElement> {
  name: ${o}Name;
  size?: number | string;
  title?: string;
}

export function ${o}({
  name,
  size = 24,
  title,
  ...rest
}: ${o}Props) {
  const symbolId = ICON_SYMBOL_IDS[name];
  return (
    <svg
      width={size}
      height={size}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <use href={\`#\${symbolId}\`} />
    </svg>
  );
}
`,S=`<script setup lang="ts">
export type ${o}Name =
${c};

const ICON_SYMBOL_IDS: Record<${o}Name, string> = {
${t}
};

withDefaults(
  defineProps<{
    name: ${o}Name;
    size?: number | string;
    title?: string;
  }>(),
  {
    size: 24,
  },
);
<\/script>

<template>
  <svg
    :width="size"
    :height="size"
    :aria-hidden="title ? undefined : 'true'"
    :role="title ? 'img' : undefined"
  >
    <title v-if="title">{{ title }}</title>
    <use :href="'#' + ICON_SYMBOL_IDS[name]" />
  </svg>
</template>
`,k=m.map(b=>`<!-- ${b.iconKey} (${b.viewBox}) -->
<svg class="icon" width="24" height="24" aria-hidden="true">
  <use href="#${b.symbolId}" />
</svg>`).join(`

`),C=`<!-- 1. Include the hidden sprite sheet once near the top of <body> -->
${u}

<!-- 2. Reference symbols anywhere in your HTML -->
${k||"<!-- Add SVG icons to generate <use> snippets -->"}
`;return{spriteSvg:u,symbols:m,iconNames:f,tsUnionCode:i,reactComponentCode:d,vueComponentCode:S,htmlUsageCode:C,totalInputBytes:y,spriteBytes:B(u),warnings:p}}const ne={preset:"stroke-draw",durationSec:2.4,delaySec:0,easing:"ease-in-out",iteration:"infinite",direction:"alternate",respectReducedMotion:!0,accentColor:"#38bdf8",amplitudePx:6,dashArray:"8 6",staggerSec:0},ze=new Set(["ease","ease-in","ease-out","ease-in-out","linear","cubic-bezier(0.22, 1, 0.36, 1)"]),Ie=/<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*?)(\/?)>/gi;function R(a,r,e,o){return Number.isFinite(a)?Number(Math.max(r,Math.min(e,a)).toFixed(2)):o}function Te(a){return(a??"loom").toLowerCase().replace(/[^a-z0-9_-]/g,"")||"loom"}function Le(a){const r=(a??"#38bdf8").trim();return/^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(r)||/^(?:rgb|hsl)a?\(\s*[0-9.,%\s/]+\)$/i.test(r)?r:"#38bdf8"}function Ae(a){const r=(a??"8 6").trim().split(/[\s,]+/).map(n=>Number(n)).filter(n=>Number.isFinite(n)&&n>0&&n<=200);if(r.length===0)return{dashArray:"8 6",period:14};const e=r.length===1?[r[0],r[0]]:r,o=e.reduce((n,s)=>n+s,0),l=e.length%2===1?o*2:o;return{dashArray:e.map(n=>Number(n.toFixed(1))).join(" "),period:Number(l.toFixed(1))}}function te(a,r){return/\bclass\s*=\s*(["'])([^"']*)\1/i.test(a)?a.replace(/\bclass\s*=\s*(["'])([^"']*)\1/i,(e,o,l)=>{const n=l.split(/\s+/).filter(Boolean);return n.includes(r)||n.push(r),`class=${o}${n.join(" ")}${o}`}):`${a} class="${r}"`}function Pe(a,r,e){const o=new RegExp(`\\b${r}\\s*=\\s*(["'])[^"']*\\1`,"i");return o.test(a)?a.replace(o,`${r}="${e}"`):`${a} ${r}="${e}"`}function ae(a,r,e){const o=R(e.durationSec,.2,30,2.4),l=R(e.delaySec,0,15,0),n=ze.has(e.easing)?e.easing:"ease-in-out",s=e.iteration==="once"?"1":"infinite",p=e.iteration==="once"?"forwards":"both",m=e.direction??(a==="stroke-draw"?"alternate":"normal"),g=`.sl-anim-${r}`,h=`${g} .sl-stage-${r}`,y=`${g} .sl-target-${r}`,u=`sl-${a}-${r}`,f=[];if(a==="stroke-draw")f.push(`@keyframes ${u} {`,"  0% { stroke-dashoffset: 100; }","  80% { stroke-dashoffset: 0; }","  100% { stroke-dashoffset: 0; }","}",`${y} {`,"  stroke-dasharray: 100;","  stroke-dashoffset: 100;",`  animation: ${u} ${o}s ${n} ${l}s ${s} ${e.iteration==="once"?"normal":m} ${p};`,"}");else if(a==="pulse-glow"){const c=Le(e.accentColor);f.push(`@keyframes ${u} {`,`  0%, 100% { opacity: 0.86; transform: scale(1); filter: drop-shadow(0 0 0px ${c}); }`,`  50% { opacity: 1; transform: scale(1.045); filter: drop-shadow(0 0 7px ${c}); }`,"}",`${h} {`,"  transform-box: fill-box;","  transform-origin: center;",`  animation: ${u} ${o}s ${n} ${l}s ${s} ${m} ${p};`,"}")}else if(a==="float-bob"){const c=R(e.amplitudePx??6,1,24,6);f.push(`@keyframes ${u} {`,"  0%, 100% { transform: translateY(0px); }",`  50% { transform: translateY(-${c}px); }`,"}",`${h} {`,"  transform-box: fill-box;","  transform-origin: center;",`  animation: ${u} ${o}s ${n} ${l}s ${s} ${m} ${p};`,"}")}else if(a==="spin-orbit")f.push(`@keyframes ${u} {`,"  0% { transform: rotate(0deg); }","  100% { transform: rotate(360deg); }","}",`${h} {`,"  transform-box: fill-box;","  transform-origin: center;",`  animation: ${u} ${o}s ${n} ${l}s ${s} ${m} ${p};`,"}");else{const{dashArray:c,period:t}=Ae(e.dashArray);f.push(`@keyframes ${u} {`,`  0% { stroke-dashoffset: ${t*2}; }`,"  100% { stroke-dashoffset: 0; }","}",`${y} {`,`  stroke-dasharray: ${c};`,`  animation: ${u} ${o}s ${n} ${l}s ${s} ${m} ${p};`,"}")}return e.respectReducedMotion&&f.push("@media (prefers-reduced-motion: reduce) {",`  ${h}, ${y} {`,"    animation: none !important;","    stroke-dashoffset: 0 !important;","    transform: none !important;","    filter: none !important;","  }","}"),f.join(`
`)}function _(a,r={}){const e={...ne,...r},o=Te(e.scopeId),l=`sl-anim-${o}`,n=`sl-stage-${o}`,s=`sl-target-${o}`,p=[],m=P(a,{sanitizeScripts:!0,removeComments:!0,removeMetadata:!0,removeEditorData:!0,removeEmptyGroups:!0,removeDefaultAttrs:!1,minifyPaths:!1,collapseWhitespace:!1});m.sanitizedItems>0&&p.push(...m.warnings);const g=m.optimized.match(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/i);if(!g){const $=ae(e.preset,o,e);return{animatedSvg:m.optimized,cssBlock:$,className:l,preset:e.preset,targetCount:0,bytes:B(m.optimized),warnings:[...p,"No valid <svg> element found to animate."]}}let h=g[1],y=g[2];/\bxmlns\s*=/.test(h)||(h=` xmlns="http://www.w3.org/2000/svg"${h}`),h=te(h,l);const u=[];y=y.replace(/<defs\b[^>]*>[\s\S]*?<\/defs\s*>/gi,$=>(u.push($),""));const f=R(e.staggerSec??0,0,2,0),c=R(e.delaySec,0,15,0),t=e.preset==="stroke-draw",i=e.preset==="stroke-draw"||e.preset==="dash-march";let d=0,S=/\bstroke\s*=\s*["'](?!none["'])[^"']+["']/i.test(g[0]);const k=y.replace(Ie,($,T,v,I)=>{let L=te(v,s);if(t&&(L=Pe(L,"pathLength","100")),i&&f>0){const G=Number((c+d*f).toFixed(2));/\bstyle\s*=\s*(["'])([^"']*)\1/i.test(L)?L=L.replace(/\bstyle\s*=\s*(["'])([^"']*)\1/i,(M,E,D)=>{const F=D.trim().replace(/;$/,""),K=F?`${F};animation-delay:${G}s`:`animation-delay:${G}s`;return`style=${E}${K}${E}`}):L=`${L} style="animation-delay:${G}s"`}return d+=1,`<${T}${L}${I}>`});d===0&&p.push("No drawable vector shapes (<path>, <circle>, <rect>, etc.) found inside <svg>.");let C=ae(e.preset,o,e);i&&!S&&d>0&&(p.push("Source SVG has no explicit stroke attribute; added fallback stroke styling for stroke animation visibility."),C=`.${l} .${s} { stroke: currentColor; stroke-width: 1.5; }
${C}`);const b=u.length>0?`
  ${u.join(`
  `)}`:"",x=`<svg${h}>
  <style>
${C}
  </style>${b}
  <g class="${n}">${k.trim()}</g>
</svg>`;return{animatedSvg:x,cssBlock:C,className:l,preset:e.preset,targetCount:d,bytes:B(x),warnings:p}}const se=["stroke-draw","pulse-glow","float-bob","spin-orbit","dash-march"],Be=["ease-in-out","ease-out","ease","linear","ease-in","cubic-bezier(0.22, 1, 0.36, 1)"];function w(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function A(a){return a<1024?`${a} B`:`${(a/1024).toFixed(2)} KB`}function j(a){return P(a,{sanitizeScripts:!0,removeComments:!1,removeMetadata:!1,removeEditorData:!1,removeEmptyGroups:!1,removeDefaultAttrs:!1,convertToCurrentColor:!1,collapseWhitespace:!1,minifyPaths:!1,stripLeadingZeros:!1}).optimized}function U(a,r,e="image/svg+xml"){const o=new Blob([r],{type:e}),l=URL.createObjectURL(o),n=document.createElement("a");n.href=l,n.download=a,document.body.appendChild(n),n.click(),document.body.removeChild(n),setTimeout(()=>URL.revokeObjectURL(l),1e3)}function Me(a){const r=N[0],e={lang:pe(),activeTab:"optimizer",backdrop:"dark",activeSampleId:r.id,optimizerInput:r.svg,optimizerOptions:{...Y},spriteIcons:N.slice(0,4).map(t=>({id:t.id,name:t.id,svg:t.svg})),spritePrefix:"icon-",spriteComponentName:"SvgIcon",spritePrecision:2,spriteCurrentColor:!1,spriteCodeTab:"sprite",animatorSampleId:N[1].id,animatorInput:N[1].svg,animatorConfig:{...ne,scopeId:"preview"},replayNonce:1};let o=null,l=null;const n=t=>{l||(l=document.createElement("div"),l.className="toast",l.setAttribute("role","status"),l.setAttribute("aria-live","polite"),document.body.appendChild(l)),l.textContent=t,l.classList.add("visible"),o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{l==null||l.classList.remove("visible")},2200)},s=async t=>{try{await navigator.clipboard.writeText(t),n(z(e.lang,"toast.copied"))}catch{n(z(e.lang,"toast.copyFailed"))}},p=()=>{if(e.activeTab==="optimizer")return P(e.optimizerInput,e.optimizerOptions).optimized;if(e.activeTab==="sprite"){const t=Z(e.spriteIcons,{prefix:e.spritePrefix,componentName:e.spriteComponentName,precision:e.spritePrecision,currentColor:e.spriteCurrentColor});return e.spriteCodeTab==="ts"?t.tsUnionCode:e.spriteCodeTab==="react"?t.reactComponentCode:e.spriteCodeTab==="vue"?t.vueComponentCode:e.spriteCodeTab==="html"?t.htmlUsageCode:t.spriteSvg}return _(e.animatorInput,{...e.animatorConfig,scopeId:`loom${e.replayNonce}`}).animatedSvg},m=()=>{const t=i=>w(z(e.lang,i));return`
      <div class="actions-row" role="group" aria-label="${t("opt.backdrop")}">
        <span class="stat-label">${t("opt.backdrop")}:</span>
        <button type="button" class="chip-btn ${e.backdrop==="dark"?"active":""}" data-backdrop="dark">${t("opt.bgDark")}</button>
        <button type="button" class="chip-btn ${e.backdrop==="light"?"active":""}" data-backdrop="light">${t("opt.bgLight")}</button>
        <button type="button" class="chip-btn ${e.backdrop==="grid"?"active":""}" data-backdrop="grid">${t("opt.bgGrid")}</button>
      </div>
    `},g=()=>{const t=$=>w(z(e.lang,$)),i=e.optimizerOptions,d=P(e.optimizerInput,i),S=j(e.optimizerInput),k=j(d.optimized),C=Math.max(0,Math.min(100,d.savedPercent)),b=N.map($=>`
        <button
          type="button"
          class="chip-btn ${e.activeSampleId===$.id?"active":""}"
          data-opt-sample="${w($.id)}"
        >${w(z(e.lang,$.nameKey))}</button>
      `).join(""),x=d.warnings.length>0?`<div class="warnings-box"><ul>${d.warnings.map($=>`<li>${w($)}</li>`).join("")}</ul></div>`:"";return`
      <section class="panel" aria-label="${t("tab.optimizer")}">
        <div class="panel-header">
          <h2 class="panel-title">${t("opt.presets")}</h2>
          <div class="actions-row">
            <label class="btn btn-sm file-label">
              ${t("opt.upload")}
              <input type="file" accept=".svg,image/svg+xml" data-opt-upload />
            </label>
            ${m()}
          </div>
        </div>

        <div class="preset-strip">${b}</div>

        <div class="controls-grid">
          <label class="control-field">
            <span>${t("opt.precision")}: <strong data-precision-label>${i.precision}</strong></span>
            <input type="range" min="0" max="4" step="1" value="${i.precision}" data-opt-range="precision" />
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${i.removeComments?"checked":""} data-opt-check="removeComments" />
            <span>${t("opt.removeComments")}</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${i.removeMetadata?"checked":""} data-opt-check="removeMetadata" />
            <span>${t("opt.removeMetadata")}</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${i.removeEditorData?"checked":""} data-opt-check="removeEditorData" />
            <span>${t("opt.removeEditorData")}</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${i.removeEmptyGroups?"checked":""} data-opt-check="removeEmptyGroups" />
            <span>${t("opt.removeEmptyGroups")}</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${i.convertToCurrentColor?"checked":""} data-opt-check="convertToCurrentColor" />
            <span>${t("opt.convertCurrentColor")}</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${i.sanitizeScripts?"checked":""} data-opt-check="sanitizeScripts" />
            <span>${t("opt.sanitizeScripts")}</span>
          </label>
        </div>

        <div class="stats-banner" data-opt-stats>
          <div class="stat-box">
            <span class="stat-label">${t("opt.statsOriginal")}</span>
            <span class="stat-value" data-stat-original>${A(d.originalBytes)}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">${t("opt.statsOptimized")}</span>
            <span class="stat-value" data-stat-optimized>${A(d.optimizedBytes)}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">${t("opt.statsSaved")}</span>
            <span class="stat-value positive" data-stat-saved>${A(d.savedBytes)} (${d.savedPercent}%)</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">${t("opt.statsPaths")}</span>
            <span class="stat-value" data-stat-paths>${d.pathStats.pathCount} / ${d.pathStats.commandCount}</span>
          </div>
          <div class="savings-bar-track" aria-hidden="true">
            <div class="savings-bar-fill" data-savings-fill style="width:${C}%"></div>
          </div>
        </div>

        <div data-opt-warnings>${x}</div>

        <div class="split-2">
          <div class="preview-card">
            <div class="panel-header">
              <span class="stat-label">${t("opt.previewBefore")}</span>
            </div>
            <div class="preview-stage bg-${e.backdrop}" data-opt-preview-before>${S}</div>
          </div>
          <div class="preview-card">
            <div class="panel-header">
              <span class="stat-label">${t("opt.previewAfter")}</span>
            </div>
            <div class="preview-stage bg-${e.backdrop}" data-opt-preview-after>${k}</div>
          </div>
        </div>

        <div class="split-2">
          <div class="preview-card">
            <label class="stat-label" for="opt-source-textarea">${t("opt.inputLabel")}</label>
            <textarea id="opt-source-textarea" class="code-editor" spellcheck="false" data-opt-input>${w(e.optimizerInput)}</textarea>
          </div>
          <div class="preview-card">
            <div class="panel-header">
              <label class="stat-label" for="opt-output-textarea">${t("opt.outputLabel")}</label>
              <div class="actions-row">
                <button type="button" class="btn btn-sm btn-primary" data-opt-copy>${t("opt.copy")}</button>
                <button type="button" class="btn btn-sm" data-opt-download>${t("opt.download")}</button>
              </div>
            </div>
            <textarea id="opt-output-textarea" class="code-output" readonly spellcheck="false" data-opt-output>${w(d.optimized)}</textarea>
            <div class="actions-row">
              <button type="button" class="btn btn-sm btn-emerald" data-send-animator>${t("opt.sendAnimator")}</button>
              <button type="button" class="btn btn-sm" data-add-sprite>${t("opt.addToSprite")}</button>
            </div>
          </div>
        </div>
      </section>
    `},h=()=>{const t=b=>w(z(e.lang,b)),i=Z(e.spriteIcons,{prefix:e.spritePrefix,componentName:e.spriteComponentName,precision:e.spritePrecision,currentColor:e.spriteCurrentColor}),d=e.spriteCodeTab==="ts"?i.tsUnionCode:e.spriteCodeTab==="react"?i.reactComponentCode:e.spriteCodeTab==="vue"?i.vueComponentCode:e.spriteCodeTab==="html"?i.htmlUsageCode:i.spriteSvg,S=e.spriteIcons.map((b,x)=>`
        <div class="sprite-queue-item">
          <span class="kbd-badge">#${x+1}</span>
          <input type="text" value="${w(b.name)}" data-sprite-rename="${x}" aria-label="Icon name ${x+1}" />
          <button type="button" class="btn btn-sm btn-danger" data-sprite-remove="${x}">${t("sprite.remove")}</button>
        </div>
      `).join(""),k=i.symbols.map(b=>`
        <div class="symbol-card">
          <svg viewBox="${w(b.viewBox)}" aria-hidden="true">
            <use href="#${w(b.symbolId)}" />
          </svg>
          <span class="symbol-id">#${w(b.symbolId)}</span>
          <span class="symbol-meta">${w(b.viewBox)} · ${b.bytes}B</span>
        </div>
      `).join(""),C=i.warnings.length>0?`<div class="warnings-box"><ul>${i.warnings.map(b=>`<li>${w(b)}</li>`).join("")}</ul></div>`:"";return`
      <section class="panel" aria-label="${t("tab.sprite")}">
        <div class="panel-header">
          <h2 class="panel-title">${t("sprite.queueTitle")}</h2>
          <div class="actions-row">
            <button type="button" class="btn btn-sm btn-primary" data-sprite-load-samples>${t("sprite.loadSamples")}</button>
            <button type="button" class="btn btn-sm" data-sprite-add-current>${t("sprite.addCurrent")}</button>
            <label class="btn btn-sm file-label">
              ${t("sprite.uploadMany")}
              <input type="file" accept=".svg,image/svg+xml" multiple data-sprite-upload />
            </label>
            <button type="button" class="btn btn-sm btn-danger" data-sprite-clear>${t("sprite.clearAll")}</button>
          </div>
        </div>

        <div class="controls-grid">
          <label class="control-field">
            <span>${t("sprite.prefix")}</span>
            <input type="text" value="${w(e.spritePrefix)}" data-sprite-opt="prefix" />
          </label>
          <label class="control-field">
            <span>${t("sprite.componentName")}</span>
            <input type="text" value="${w(e.spriteComponentName)}" data-sprite-opt="componentName" />
          </label>
          <label class="control-field">
            <span>${t("sprite.precision")}: <strong>${e.spritePrecision}</strong></span>
            <input type="range" min="0" max="4" step="1" value="${e.spritePrecision}" data-sprite-opt="precision" />
          </label>
          <label class="checkbox-row">
            <input type="checkbox" ${e.spriteCurrentColor?"checked":""} data-sprite-check="currentColor" />
            <span>${t("sprite.currentColor")}</span>
          </label>
        </div>

        <div class="stats-banner">
          <div class="stat-box">
            <span class="stat-label">${t("sprite.statsIcons")}</span>
            <span class="stat-value">${i.symbols.length}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">${t("sprite.statsTotal")}</span>
            <span class="stat-value positive">${A(i.spriteBytes)}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">${t("opt.statsOriginal")}</span>
            <span class="stat-value">${A(i.totalInputBytes)}</span>
          </div>
        </div>

        ${C}

        <div class="split-2">
          <div class="preview-card">
            <span class="stat-label">${t("sprite.queueTitle")} (${e.spriteIcons.length})</span>
            ${e.spriteIcons.length>0?`<div class="sprite-queue-list">${S}</div>`:`<p class="brand-subtitle">${t("sprite.emptyQueue")}</p>`}
          </div>

          <div class="preview-card">
            <span class="stat-label">${t("sprite.previewTitle")}</span>
            <div aria-hidden="true">${i.spriteSvg}</div>
            ${i.symbols.length>0?`<div class="symbol-grid">${k}</div>`:`<p class="brand-subtitle">${t("sprite.emptyQueue")}</p>`}
          </div>
        </div>

        <div class="preview-card">
          <div class="panel-header">
            <div class="subtabs-bar">
              <button type="button" class="chip-btn ${e.spriteCodeTab==="sprite"?"active":""}" data-sprite-code-tab="sprite">${t("sprite.codeTabSprite")}</button>
              <button type="button" class="chip-btn ${e.spriteCodeTab==="ts"?"active":""}" data-sprite-code-tab="ts">${t("sprite.codeTabTs")}</button>
              <button type="button" class="chip-btn ${e.spriteCodeTab==="react"?"active":""}" data-sprite-code-tab="react">${t("sprite.codeTabReact")}</button>
              <button type="button" class="chip-btn ${e.spriteCodeTab==="vue"?"active":""}" data-sprite-code-tab="vue">${t("sprite.codeTabVue")}</button>
              <button type="button" class="chip-btn ${e.spriteCodeTab==="html"?"active":""}" data-sprite-code-tab="html">${t("sprite.codeTabHtml")}</button>
            </div>
            <div class="actions-row">
              <button type="button" class="btn btn-sm btn-primary" data-sprite-copy>${t("sprite.copyCode")}</button>
              <button type="button" class="btn btn-sm btn-emerald" data-sprite-download>${t("sprite.downloadSprite")}</button>
            </div>
          </div>
          <textarea class="code-output" readonly spellcheck="false" data-sprite-output>${w(d)}</textarea>
        </div>
      </section>
    `},y=()=>{const t=$=>w(z(e.lang,$)),i=e.animatorConfig,d=_(e.animatorInput,{...i,scopeId:`loom${e.replayNonce}`}),S=N.map($=>`
        <button
          type="button"
          class="chip-btn ${e.animatorSampleId===$.id?"active":""}"
          data-anim-sample="${w($.id)}"
        >${w(z(e.lang,$.nameKey))}</button>
      `).join(""),k=se.map($=>`
        <button
          type="button"
          class="anim-preset-card ${i.preset===$?"active":""}"
          data-anim-preset="${$}"
        >${w(z(e.lang,`anim.preset.${$}`))}</button>
      `).join(""),C=Be.map($=>`<option value="${$}" ${i.easing===$?"selected":""}>${$}</option>`).join(""),b=d.warnings.length>0?`<div class="warnings-box"><ul>${d.warnings.map($=>`<li>${w($)}</li>`).join("")}</ul></div>`:"",x=i.preset==="pulse-glow"?`
          <label class="control-field">
            <span>${t("anim.accentColor")}</span>
            <input type="text" value="${w(i.accentColor??"#38bdf8")}" data-anim-field="accentColor" />
          </label>
        `:i.preset==="float-bob"?`
            <label class="control-field">
              <span>${t("anim.amplitude")}: <strong>${i.amplitudePx??6}px</strong></span>
              <input type="range" min="1" max="20" step="1" value="${i.amplitudePx??6}" data-anim-num="amplitudePx" />
            </label>
          `:i.preset==="dash-march"?`
              <label class="control-field">
                <span>${t("anim.dashArray")}</span>
                <input type="text" value="${w(i.dashArray??"8 6")}" data-anim-field="dashArray" />
              </label>
            `:"";return`
      <section class="panel" aria-label="${t("tab.animator")}">
        <div class="panel-header">
          <h2 class="panel-title">${t("anim.sourceTitle")}</h2>
          <div class="actions-row">
            <button type="button" class="btn btn-sm" data-anim-from-opt>${t("anim.fromOptimizer")}</button>
            <button type="button" class="btn btn-sm btn-primary" data-anim-replay>${t("anim.replay")}</button>
            ${m()}
          </div>
        </div>

        <div class="preset-strip">${S}</div>

        <div>
          <span class="stat-label">${t("anim.presetTitle")}</span>
          <div class="anim-presets-grid" style="margin-top:6px;">${k}</div>
        </div>

        <div class="controls-grid">
          <label class="control-field">
            <span>${t("anim.duration")}: <strong>${i.durationSec}s</strong></span>
            <input type="range" min="0.3" max="10" step="0.1" value="${i.durationSec}" data-anim-num="durationSec" />
          </label>
          <label class="control-field">
            <span>${t("anim.delay")}: <strong>${i.delaySec}s</strong></span>
            <input type="range" min="0" max="4" step="0.1" value="${i.delaySec}" data-anim-num="delaySec" />
          </label>
          <label class="control-field">
            <span>${t("anim.stagger")}: <strong>${i.staggerSec??0}s</strong></span>
            <input type="range" min="0" max="0.6" step="0.05" value="${i.staggerSec??0}" data-anim-num="staggerSec" />
          </label>
          <label class="control-field">
            <span>${t("anim.easing")}</span>
            <select data-anim-select="easing">${C}</select>
          </label>
          <label class="control-field">
            <span>${t("anim.iteration")}</span>
            <select data-anim-select="iteration">
              <option value="infinite" ${i.iteration==="infinite"?"selected":""}>${t("anim.iterInfinite")}</option>
              <option value="once" ${i.iteration==="once"?"selected":""}>${t("anim.iterOnce")}</option>
            </select>
          </label>
          ${x}
          <label class="checkbox-row">
            <input type="checkbox" ${i.respectReducedMotion?"checked":""} data-anim-check="respectReducedMotion" />
            <span>${t("anim.reducedMotion")}</span>
          </label>
        </div>

        <div class="stats-banner">
          <div class="stat-box">
            <span class="stat-label">${t("anim.targets")}</span>
            <span class="stat-value" data-anim-targets>${d.targetCount}</span>
          </div>
          <div class="stat-box">
            <span class="stat-label">${t("anim.size")}</span>
            <span class="stat-value positive" data-anim-size>${A(d.bytes)}</span>
          </div>
        </div>

        <div data-anim-warnings>${b}</div>

        <div class="split-2">
          <div class="preview-card">
            <span class="stat-label">${t("anim.livePreview")}</span>
            <div class="preview-stage bg-${e.backdrop}" data-anim-preview>${d.animatedSvg}</div>
            <label class="stat-label" for="anim-source-textarea">${t("opt.inputLabel")}</label>
            <textarea id="anim-source-textarea" class="code-editor" spellcheck="false" data-anim-input>${w(e.animatorInput)}</textarea>
          </div>

          <div class="preview-card">
            <div class="panel-header">
              <label class="stat-label" for="anim-output-textarea">${t("anim.codeLabel")}</label>
              <div class="actions-row">
                <button type="button" class="btn btn-sm btn-primary" data-anim-copy>${t("anim.copySvg")}</button>
                <button type="button" class="btn btn-sm btn-emerald" data-anim-download>${t("anim.downloadSvg")}</button>
              </div>
            </div>
            <textarea id="anim-output-textarea" class="code-output" style="min-height:420px;" readonly spellcheck="false" data-anim-output>${w(d.animatedSvg)}</textarea>
          </div>
        </div>
      </section>
    `},u=()=>{const t=P(e.optimizerInput,e.optimizerOptions),i=a.querySelector("[data-opt-preview-before]"),d=a.querySelector("[data-opt-preview-after]"),S=a.querySelector("[data-opt-output]"),k=a.querySelector("[data-stat-original]"),C=a.querySelector("[data-stat-optimized]"),b=a.querySelector("[data-stat-saved]"),x=a.querySelector("[data-stat-paths]"),$=a.querySelector("[data-savings-fill]"),T=a.querySelector("[data-opt-warnings]");i&&(i.innerHTML=j(e.optimizerInput)),d&&(d.innerHTML=j(t.optimized)),S&&(S.value=t.optimized),k&&(k.textContent=A(t.originalBytes)),C&&(C.textContent=A(t.optimizedBytes)),b&&(b.textContent=`${A(t.savedBytes)} (${t.savedPercent}%)`),x&&(x.textContent=`${t.pathStats.pathCount} / ${t.pathStats.commandCount}`),$&&($.style.width=`${Math.max(0,Math.min(100,t.savedPercent))}%`),T&&(T.innerHTML=t.warnings.length>0?`<div class="warnings-box"><ul>${t.warnings.map(v=>`<li>${w(v)}</li>`).join("")}</ul></div>`:"")},f=()=>{const t=_(e.animatorInput,{...e.animatorConfig,scopeId:`loom${e.replayNonce}`}),i=a.querySelector("[data-anim-preview]"),d=a.querySelector("[data-anim-output]"),S=a.querySelector("[data-anim-targets]"),k=a.querySelector("[data-anim-size]"),C=a.querySelector("[data-anim-warnings]");i&&(i.innerHTML=t.animatedSvg),d&&(d.value=t.animatedSvg),S&&(S.textContent=String(t.targetCount)),k&&(k.textContent=A(t.bytes)),C&&(C.innerHTML=t.warnings.length>0?`<div class="warnings-box"><ul>${t.warnings.map(b=>`<li>${w(b)}</li>`).join("")}</ul></div>`:"")},c=()=>{const t=d=>w(z(e.lang,d));document.documentElement.lang=e.lang==="zh_TW"?"zh-Hant":"en";const i=e.activeTab==="optimizer"?g():e.activeTab==="sprite"?h():y();a.innerHTML=`
      <div class="studio-shell">
        <header class="studio-header">
          <div class="brand-group">
            <img class="brand-logo" src="./icon.svg" alt="SvgLoom logo" width="38" height="38" />
            <div>
              <div class="brand-title-row">
                <h1>${t("app.title")}</h1>
                <span class="pill">v1.0.0</span>
                <span class="pill pill-emerald">${t("app.badgeLocal")}</span>
              </div>
              <p class="brand-subtitle">${t("app.subtitle")}</p>
            </div>
          </div>

          <div class="header-actions">
            <span class="shortcuts-hint">${t("app.shortcutsHint")}</span>
            <button type="button" class="btn btn-sm" data-toggle-lang>
              ${e.lang==="en"?"繁體中文":"English"}
            </button>
            <a class="btn btn-sm btn-secondary" href="./privacy.html">${t("app.privacy")}</a>
          </div>
        </header>

        <nav class="tabs-bar" role="tablist" aria-label="SvgLoom workspace tabs">
          <button type="button" role="tab" aria-selected="${e.activeTab==="optimizer"}" class="tab-btn ${e.activeTab==="optimizer"?"active":""}" data-main-tab="optimizer">
            <span>${t("tab.optimizer")}</span>
            <span class="kbd-badge">Alt+1</span>
          </button>
          <button type="button" role="tab" aria-selected="${e.activeTab==="sprite"}" class="tab-btn ${e.activeTab==="sprite"?"active":""}" data-main-tab="sprite">
            <span>${t("tab.sprite")}</span>
            <span class="kbd-badge">Alt+2</span>
          </button>
          <button type="button" role="tab" aria-selected="${e.activeTab==="animator"}" class="tab-btn ${e.activeTab==="animator"?"active":""}" data-main-tab="animator">
            <span>${t("tab.animator")}</span>
            <span class="kbd-badge">Alt+3</span>
          </button>
        </nav>

        <main>${i}</main>

        <footer class="studio-footer">
          <span>${t("footer.credit")}</span>
          <a href="./privacy.html">${t("app.privacy")}</a>
        </footer>
      </div>
    `};a.addEventListener("click",t=>{const i=t.target;if(!i)return;if(i.closest("[data-toggle-lang]")){e.lang=e.lang==="en"?"zh_TW":"en",ce(e.lang),c();return}const S=i.closest("[data-main-tab]");if(S){const v=S.dataset.mainTab;v&&v!==e.activeTab&&(e.activeTab=v,c());return}const k=i.closest("[data-backdrop]");if(k){e.backdrop=k.dataset.backdrop||"dark",c();return}const C=i.closest("[data-opt-sample]");if(C){const v=N.find(I=>I.id===C.dataset.optSample);v&&(e.activeSampleId=v.id,e.optimizerInput=v.svg,c());return}if(i.closest("[data-opt-copy]")){const v=P(e.optimizerInput,e.optimizerOptions).optimized;s(v);return}if(i.closest("[data-opt-download]")){const v=P(e.optimizerInput,e.optimizerOptions).optimized,I=`${e.activeSampleId||"svgloom"}.min.svg`;U(I,v),n(z(e.lang,"toast.downloaded",{filename:I}));return}if(i.closest("[data-send-animator]")){const v=P(e.optimizerInput,e.optimizerOptions).optimized;e.animatorInput=v,e.animatorSampleId=e.activeSampleId,e.replayNonce+=1,e.activeTab="animator",c(),n(z(e.lang,"toast.importedOptimizer"));return}if(i.closest("[data-add-sprite]")){e.spriteIcons.push({id:`${e.activeSampleId||"custom"}-${Date.now()}`,name:e.activeSampleId||`custom-${e.spriteIcons.length+1}`,svg:e.optimizerInput}),n(z(e.lang,"toast.addedSprite"));return}if(i.closest("[data-sprite-load-samples]")){e.spriteIcons=N.map(v=>({id:v.id,name:v.id,svg:v.svg})),c(),n(z(e.lang,"toast.loadedSamples"));return}if(i.closest("[data-sprite-add-current]")){e.spriteIcons.push({id:`${e.activeSampleId||"custom"}-${Date.now()}`,name:e.activeSampleId||`icon-${e.spriteIcons.length+1}`,svg:e.optimizerInput}),c(),n(z(e.lang,"toast.addedSprite"));return}if(i.closest("[data-sprite-clear]")){e.spriteIcons=[],c();return}const b=i.closest("[data-sprite-remove]");if(b){const v=Number(b.dataset.spriteRemove);Number.isInteger(v)&&v>=0&&v<e.spriteIcons.length&&(e.spriteIcons.splice(v,1),c());return}const x=i.closest("[data-sprite-code-tab]");if(x){e.spriteCodeTab=x.dataset.spriteCodeTab||"sprite",c();return}if(i.closest("[data-sprite-copy]")){s(p());return}if(i.closest("[data-sprite-download]")){const v=Z(e.spriteIcons,{prefix:e.spritePrefix,componentName:e.spriteComponentName,precision:e.spritePrecision,currentColor:e.spriteCurrentColor}),I="svgloom-sprite.svg";U(I,v.spriteSvg),n(z(e.lang,"toast.downloaded",{filename:I}));return}const $=i.closest("[data-anim-sample]");if($){const v=N.find(I=>I.id===$.dataset.animSample);v&&(e.animatorSampleId=v.id,e.animatorInput=v.svg,e.replayNonce+=1,c());return}if(i.closest("[data-anim-from-opt]")){e.animatorInput=P(e.optimizerInput,e.optimizerOptions).optimized,e.animatorSampleId=e.activeSampleId,e.replayNonce+=1,c(),n(z(e.lang,"toast.importedOptimizer"));return}if(i.closest("[data-anim-replay]")){e.replayNonce+=1,f();return}const T=i.closest("[data-anim-preset]");if(T){const v=T.dataset.animPreset;se.includes(v)&&(e.animatorConfig.preset=v,e.animatorConfig.direction=v==="stroke-draw"?"alternate":"normal",e.replayNonce+=1,c());return}if(i.closest("[data-anim-copy]")){s(p());return}if(i.closest("[data-anim-download]")){const v=_(e.animatorInput,{...e.animatorConfig,scopeId:`loom${e.replayNonce}`}),I=`${e.animatorSampleId||"svgloom"}-${e.animatorConfig.preset}.svg`;U(I,v.animatedSvg),n(z(e.lang,"toast.downloaded",{filename:I}))}}),a.addEventListener("input",t=>{const i=t.target;if(i){if(i.matches("[data-opt-input]")){e.optimizerInput=i.value,e.activeSampleId="custom",u();return}if(i.matches('[data-opt-range="precision"]')){e.optimizerOptions.precision=Number(i.value);const d=a.querySelector("[data-precision-label]");d&&(d.textContent=String(e.optimizerOptions.precision)),u();return}if(i.matches("[data-anim-input]")){e.animatorInput=i.value,e.animatorSampleId="custom",f();return}if(i.matches("[data-anim-num]")){const d=i.dataset.animNum;e.animatorConfig[d]=Number(i.value),e.replayNonce+=1,c();return}if(i.matches("[data-anim-field]")){const d=i.dataset.animField;e.animatorConfig[d]=i.value,f();return}if(i.matches("[data-sprite-rename]")){const d=Number(i.dataset.spriteRename);e.spriteIcons[d]&&(e.spriteIcons[d].name=i.value);return}i.matches('[data-sprite-opt="precision"]')&&(e.spritePrecision=Number(i.value),c())}}),a.addEventListener("change",t=>{var d;const i=t.target;if(i){if(i.matches("[data-opt-check]")){const S=i.dataset.optCheck;S in e.optimizerOptions&&typeof e.optimizerOptions[S]=="boolean"&&(e.optimizerOptions[S]=i.checked,u());return}if(i.matches("[data-opt-upload]")){const S=(d=i.files)==null?void 0:d[0];S&&S.text().then(k=>{e.activeSampleId=S.name.replace(/\.svg$/i,"")||"uploaded",e.optimizerInput=k,c()});return}if(i.matches("[data-sprite-upload]")){const S=Array.from(i.files??[]);S.length>0&&Promise.all(S.map(async k=>({id:`${k.name}-${Date.now()}`,name:k.name.replace(/\.svg$/i,""),svg:await k.text()}))).then(k=>{e.spriteIcons.push(...k),c()});return}if(i.matches("[data-sprite-rename]")){c();return}if(i.matches('[data-sprite-opt="prefix"]')){e.spritePrefix=i.value,c();return}if(i.matches('[data-sprite-opt="componentName"]')){e.spriteComponentName=i.value,c();return}if(i.matches('[data-sprite-check="currentColor"]')){e.spriteCurrentColor=i.checked,c();return}if(i.matches('[data-anim-select="easing"]')){e.animatorConfig.easing=i.value,e.replayNonce+=1,c();return}if(i.matches('[data-anim-select="iteration"]')){e.animatorConfig.iteration=i.value==="once"?"once":"infinite",e.replayNonce+=1,c();return}i.matches('[data-anim-check="respectReducedMotion"]')&&(e.animatorConfig.respectReducedMotion=i.checked,f())}}),window.addEventListener("keydown",t=>{t.altKey&&!t.ctrlKey&&!t.metaKey?t.key==="1"?(t.preventDefault(),e.activeTab="optimizer",c()):t.key==="2"?(t.preventDefault(),e.activeTab="sprite",c()):t.key==="3"&&(t.preventDefault(),e.activeTab="animator",c()):(t.ctrlKey||t.metaKey)&&t.shiftKey&&t.key.toLowerCase()==="c"&&(t.preventDefault(),s(p()))}),c()}const ie=document.getElementById("app");ie&&Me(ie);
