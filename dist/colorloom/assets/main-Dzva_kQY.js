(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const xe=180/Math.PI,be=Math.PI/180;function T(e,s,t){return Number.isNaN(e)?s:Math.min(t,Math.max(s,e))}function W(e){if(!Number.isFinite(e))return 0;const s=(e%360+360)%360;return s===360?0:s}function X(e){const s=T(e,0,1);return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)}function J(e){const s=T(e,0,1);return s<=.0031308?12.92*s:1.055*Math.pow(s,1/2.4)-.055}function ne(e){return{r:X(e.r/255),g:X(e.g/255),b:X(e.b/255)}}function oe(e){return{r:Math.round(J(e.r)*255),g:Math.round(J(e.g)*255),b:Math.round(J(e.b)*255)}}function ye(e){const s=.4122214708*e.r+.5363325363*e.g+.0514459929*e.b,t=.2119034982*e.r+.6806995451*e.g+.1073969566*e.b,n=.0883024619*e.r+.2817188376*e.g+.6299787005*e.b,a=Math.cbrt(s),i=Math.cbrt(t),d=Math.cbrt(n);return{l:.2104542553*a+.793617785*i-.0040720468*d,a:1.9779984951*a-2.428592205*i+.4505937099*d,b:.0259040371*a+.7827717662*i-.808675766*d}}function $e(e){const s=e.l+.3963377774*e.a+.2158037573*e.b,t=e.l-.1055613458*e.a-.0638541728*e.b,n=e.l-.0894841775*e.a-1.291485548*e.b,a=s*s*s,i=t*t*t,d=n*n*n;return{r:4.0767416621*a-3.3077115913*i+.2309699292*d,g:-1.2684380046*a+2.6097574011*i-.3413193965*d,b:-.0041960863*a-.7034186147*i+1.707614701*d}}function Se(e){const s=Math.hypot(e.a,e.b),t=s<1e-6?0:W(Math.atan2(e.b,e.a)*xe);return{l:T(e.l,0,1),c:s<1e-6?0:s,h:t}}function ke(e){const s=W(e.h)*be;return{l:e.l,a:e.c*Math.cos(s),b:e.c*Math.sin(s)}}function Ce(e){return Se(ye(ne(e)))}function K(e){return $e(ke(e))}function ce(e,s=1e-6){return e.r>=-s&&e.r<=1+s&&e.g>=-s&&e.g<=1+s&&e.b>=-s&&e.b<=1+s}function re(e){const s=T(e.l,0,1),t=Math.max(0,e.c),n=W(e.h);if(s<=0)return{color:{l:0,c:0,h:n},gamutMapped:t>0};if(s>=1)return{color:{l:1,c:0,h:n},gamutMapped:t>0};const a={l:s,c:t,h:n};if(ce(K(a),1e-6))return{color:a,gamutMapped:!1};let i=0,d=t;for(let b=0;b<24;b++){const x=(i+d)/2;ce(K({l:s,c:x,h:n}),0)?i=x:d=x}return{color:{l:s,c:i,h:n},gamutMapped:!0}}function Te(e){const{color:s}=re(e);return oe(K(s))}function Q(e){const s=e.trim().replace(/^#/,"");return/^[0-9a-fA-F]{3}$/.test(s)?{r:parseInt(s[0]+s[0],16),g:parseInt(s[1]+s[1],16),b:parseInt(s[2]+s[2],16)}:/^[0-9a-fA-F]{6}$/.test(s)?{r:parseInt(s.slice(0,2),16),g:parseInt(s.slice(2,4),16),b:parseInt(s.slice(4,6),16)}:null}function we(e){const s=Q(e);if(!s)throw new Error(`Invalid HEX color: "${e}"`);return s}function z(e){const s=t=>T(Math.round(t),0,255).toString(16).padStart(2,"0");return`#${s(e.r)}${s(e.g)}${s(e.b)}`}function q(e){return Ce(we(e))}function D(e){return z(Te(e))}function Ae(e){const s=T(e.r,0,255)/255,t=T(e.g,0,255)/255,n=T(e.b,0,255)/255,a=Math.max(s,t,n),i=Math.min(s,t,n),d=a-i,b=(a+i)/2;let x=0,C=0;return d!==0&&(C=d/(1-Math.abs(2*b-1)),a===s?x=(t-n)/d%6:a===t?x=(n-s)/d+2:x=(s-t)/d+4,x*=60),{h:W(x),s:T(C*100,0,100),l:T(b*100,0,100)}}function Le(e){const s=Number(T(e.l,0,1).toFixed(4)),t=Number(Math.max(0,e.c).toFixed(4)),n=Number(W(e.h).toFixed(2));return`oklch(${s} ${t} ${n})`}function He(e){const s=Math.round(W(e.h)),t=Math.round(T(e.s,0,100)),n=Math.round(T(e.l,0,100));return`hsl(${s} ${t}% ${n}%)`}const le={r:255,g:255,b:255},de={r:0,g:0,b:0};function pe(e){const s=ne(e);return .2126*s.r+.7152*s.g+.0722*s.b}function ee(e,s){const t=pe(e),n=pe(s),a=Math.max(t,n),i=Math.min(t,n);return(a+.05)/(i+.05)}function te(e){return e>=7?"AAA":e>=4.5?"AA":e>=3?"AA Large":"Fail"}function ae(e,s){const t=.2126729,n=.7151522,a=.072175,i=2.4,d=.022,b=1.414,x=.56,C=.57,B=.62,L=.65,y=1.14,P=1.14,M=.027,F=.027,A=.1,$=5e-4,O=o=>t*Math.pow(o.r/255,i)+n*Math.pow(o.g/255,i)+a*Math.pow(o.b/255,i);let S=O(e),k=O(s);if(S=S>d?S:S+Math.pow(d-S,b),k=k>d?k:k+Math.pow(d-k,b),Math.abs(k-S)<$)return 0;if(k>S){const o=(Math.pow(k,x)-Math.pow(S,C))*y;return o<A?0:(o-M)*100}const c=(Math.pow(k,L)-Math.pow(S,B))*P;return c>-A?0:(c+F)*100}function Me(e){const s=Math.abs(e);return s>=90?"Body+":s>=75?"Body":s>=60?"Content":s>=45?"Large":s>=30?"Spot":"Fail"}function Oe(e){const s=e.stops,t=s.map(C=>C.step),n=[];let a=0,i=0,d=0,b=0,x=0;for(const C of s){const B=[];for(const L of s){const y=ee(C.rgb,L.rgb),P=te(y),M=ae(C.rgb,L.rgb),F=Me(M);y>=7&&a++,y>=4.5&&i++,y>=3&&d++,Math.abs(M)>=75&&b++,Math.abs(M)>=60&&x++,B.push({fgStep:C.step,bgStep:L.step,fgHex:C.hex,bgHex:L.hex,wcagRatio:y,wcagLevel:P,apcaLc:M,apcaTier:F})}n.push(B)}return{steps:t,cells:n,summary:{totalPairs:s.length*s.length,aaaCount:a,aaCount:i,aaLargeCount:d,apcaBodyCount:b,apcaContentCount:x}}}const Be={protanopia:[[.152286,1.052583,-.204868],[.114503,.786281,.099216],[-.003882,-.048116,1.051998]],deuteranopia:[[.367322,.860646,-.227968],[.280085,.672501,.047413],[-.01182,.04294,.968881]],tritanopia:[[1.255528,-.076749,-.178779],[-.078411,.930809,.147602],[.004733,.691367,.3039]],achromatopsia:[[.2126,.7152,.0722],[.2126,.7152,.0722],[.2126,.7152,.0722]]};function he(e,s){if(s==="normal")return{r:e.r,g:e.g,b:e.b};const t=ne(e),n=Be[s],a=n[0][0]*t.r+n[0][1]*t.g+n[0][2]*t.b,i=n[1][0]*t.r+n[1][1]*t.g+n[1][2]*t.b,d=n[2][0]*t.r+n[2][1]*t.g+n[2][2]*t.b;return oe({r:a,g:i,b:d})}function Fe(e,s){return e.stops.map(t=>{const n=he(t.rgb,s);return{step:t.step,originalHex:t.hex,simulatedRgb:n,simulatedHex:z(n)}})}function V(e,s="brand"){const t=e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return t?/^[0-9]/.test(t)?`${s}-${t}`:t:s}function _(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function ue(e,s){return e.stops.find(t=>t.step===s)??e.stops[5]}function Pe(e){const s=V(e.primary.name,"brand"),t=[`/* ColorLoom v1.0.0 — Tailwind CSS v4 Theme Tokens (${s}) */`,"@theme {",`  /* Primary: ${s} (seed ${e.primary.seedHex}) */`];for(const n of e.primary.stops)t.push(`  --color-${s}-${n.step}: ${n.cssOklch}; /* ${n.hex} */`);t.push(""),t.push(`  /* Tinted Neutral (2% ${s} chroma) */`);for(const n of e.neutral.stops)t.push(`  --color-neutral-${n.step}: ${n.cssOklch}; /* ${n.hex} */`);t.push(""),t.push("  /* Complementary Accent */");for(const n of e.complementary.stops)t.push(`  --color-accent-${n.step}: ${n.cssOklch}; /* ${n.hex} */`);return t.push("}"),t.join(`
`)+`
`}function Ee(e){const s=V(e.primary.name,"brand"),t=a=>Object.fromEntries(a.stops.map(i=>[String(i.step),i.hex])),n={theme:{extend:{colors:{[s]:t(e.primary),neutral:t(e.neutral),accent:t(e.complementary)}}}};return`// ColorLoom v1.0.0 — Tailwind CSS v3 Configuration (${s})
export default ${JSON.stringify(n,null,2)};
`}function Ne(e){const s=V(e.primary.name,"brand"),t=ue(e.primary,600),n=ue(e.primary,400),a=["/* ColorLoom v1.0.0 — CSS Custom Properties & Light/Dark Semantic Tokens */",":root {",`  /* Primitive OKLCH Scale: ${s} */`];for(const i of e.primary.stops)a.push(`  --${s}-${i.step}: ${i.cssOklch};`);a.push(""),a.push("  /* Primitive Neutral Scale */");for(const i of e.neutral.stops)a.push(`  --neutral-${i.step}: ${i.cssOklch};`);return a.push(""),a.push("  /* Light Theme Semantic Tokens */"),a.push("  --surface-canvas: var(--neutral-50);"),a.push("  --surface-elevated: #ffffff;"),a.push("  --surface-subtle: var(--neutral-100);"),a.push("  --border-default: var(--neutral-200);"),a.push("  --text-primary: var(--neutral-950);"),a.push("  --text-secondary: var(--neutral-700);"),a.push(`  --brand-primary: var(--${s}-600);`),a.push(`  --brand-hover: var(--${s}-700);`),a.push(`  --brand-on-primary: ${t.bestTextHex};`),a.push(`  --focus-ring: var(--${s}-500);`),a.push("}"),a.push(""),a.push("@media (prefers-color-scheme: dark) {"),a.push("  :root {"),a.push("    --surface-canvas: var(--neutral-950);"),a.push("    --surface-elevated: var(--neutral-900);"),a.push("    --surface-subtle: var(--neutral-800);"),a.push("    --border-default: var(--neutral-800);"),a.push("    --text-primary: var(--neutral-50);"),a.push("    --text-secondary: var(--neutral-300);"),a.push(`    --brand-primary: var(--${s}-400);`),a.push(`    --brand-hover: var(--${s}-300);`),a.push(`    --brand-on-primary: ${n.bestTextHex};`),a.push(`    --focus-ring: var(--${s}-400);`),a.push("  }"),a.push("}"),a.push(""),a.push('[data-theme="dark"] {'),a.push("  --surface-canvas: var(--neutral-950);"),a.push("  --surface-elevated: var(--neutral-900);"),a.push("  --surface-subtle: var(--neutral-800);"),a.push("  --border-default: var(--neutral-800);"),a.push("  --text-primary: var(--neutral-50);"),a.push("  --text-secondary: var(--neutral-300);"),a.push(`  --brand-primary: var(--${s}-400);`),a.push(`  --brand-hover: var(--${s}-300);`),a.push(`  --brand-on-primary: ${n.bestTextHex};`),a.push(`  --focus-ring: var(--${s}-400);`),a.push("}"),a.join(`
`)+`
`}function Re(e){const s=V(e.primary.name,"brand"),t=a=>Object.fromEntries(a.stops.map(i=>[String(i.step),{$type:"color",$value:i.hex,$description:`${i.cssOklch} | WCAG on white ${i.onWhiteRatio.toFixed(2)}:1 (${i.onWhiteLevel}), on black ${i.onBlackRatio.toFixed(2)}:1 (${i.onBlackLevel})`,$extensions:{"com.colorloom":{oklch:i.cssOklch,hsl:He(i.hsl),apcaOnWhite:Number(i.apcaOnWhite.toFixed(1)),apcaOnBlack:Number(i.apcaOnBlack.toFixed(1))}}}])),n={$schema:"https://tr.designtokens.org/format/",color:{[s]:t(e.primary),neutral:t(e.neutral),accent:t(e.complementary)}};return JSON.stringify(n,null,2)+`
`}function We(e){const s=[{label:`${e.primary.name} (Primary)`,scale:e.primary},{label:`${e.complementary.name}`,scale:e.complementary},{label:`${e.neutral.name} (2% Tint)`,scale:e.neutral}],t=1200,n=36,a=92,i=148,d=a+s.length*i+36,b=8,x=(t-n*2-b*10)/11,C=96,B=_(`${e.primary.name} — OKLCH Design System Swatch Sheet`),L=_(`Seed ${e.primary.seedHex} | Hue Shift ${e.primary.hueShift}° | Chroma ×${e.primary.chromaScale.toFixed(2)} | Generated by ColorLoom v1.0.0`),y=[`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${d}" viewBox="0 0 ${t} ${d}" role="img" aria-label="${B}">`,`  <rect width="${t}" height="${d}" fill="#0b0e14" rx="16" />`,`  <text x="${n}" y="44" fill="#f8fafc" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="700">${B}</text>`,`  <text x="${n}" y="68" fill="#94a3b8" font-family="ui-monospace,SFMono-Regular,monospace" font-size="12">${L}</text>`];return s.forEach(({label:P,scale:M},F)=>{const A=a+F*i;y.push(`  <text x="${n}" y="${A+20}" fill="#e2e8f0" font-family="system-ui,-apple-system,sans-serif" font-size="14" font-weight="600">${_(P)}</text>`),M.stops.forEach(($,O)=>{const S=n+O*(x+b),k=A+32,c=$.bestTextHex,o=c==="#ffffff"?"rgba(255,255,255,0.82)":"rgba(0,0,0,0.72)";y.push("  <g>"),y.push(`    <rect x="${S.toFixed(1)}" y="${k}" width="${x.toFixed(1)}" height="${C}" rx="10" fill="${$.hex}" />`),y.push(`    <text x="${(S+10).toFixed(1)}" y="${k+24}" fill="${c}" font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="700">${$.step}</text>`),y.push(`    <text x="${(S+10).toFixed(1)}" y="${k+44}" fill="${o}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11">${$.hex}</text>`),y.push(`    <text x="${(S+10).toFixed(1)}" y="${k+64}" fill="${o}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="9.5">L ${$.oklch.l.toFixed(2)} C ${$.oklch.c.toFixed(2)}</text>`),y.push(`    <text x="${(S+10).toFixed(1)}" y="${k+82}" fill="${o}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="9.5">H ${Math.round($.oklch.h)}°</text>`),y.push("  </g>")})}),y.push("</svg>"),y.join(`
`)+`
`}function Y(e,s){const t=V(e.primary.name,"brand");switch(s){case"tailwind-v4":return{target:s,filename:`${t}-theme.css`,mimeType:"text/css",content:Pe(e)};case"tailwind-v3":return{target:s,filename:`tailwind.config.${t}.js`,mimeType:"text/javascript",content:Ee(e)};case"css-vars":return{target:s,filename:`${t}-tokens.css`,mimeType:"text/css",content:Ne(e)};case"dtcg-json":return{target:s,filename:`${t}.tokens.json`,mimeType:"application/json",content:Re(e)};case"svg-sheet":return{target:s,filename:`${t}-swatches.svg`,mimeType:"image/svg+xml",content:We(e)}}}const Ge={appName:"ColorLoom",appSubtitle:"OKLCH Palette & Design System Studio",offlineBadge:"100% Client-Side Offline",privacyLink:"Privacy Policy",langToggle:"繁體中文",controlsHeading:"Seed & Perceptual Curve",paletteNameLabel:"Token Name",seedHexLabel:"Seed HEX",presetsLabel:"Presets",randomSeedBtn:"Random Seed",lightnessLabel:"Seed Lightness (L)",chromaLabel:"Seed Chroma (C)",hueLabel:"Seed Hue (H)",hueShiftLabel:"Hue Shift Curve",chromaScaleLabel:"Scale Chroma Boost",gamutInfo:"Binary-search sRGB gamut mapping preserves L & H",tabPalette:"Palette & Harmonies",tabContrast:"11×11 Contrast Matrix",tabCvd:"Color-Blindness Preview",tabExport:"Token Exporters",primaryStripHeading:"Primary 50–950 Perceptual Scale",clickToCopyHint:"Click any swatch to copy HEX · Shift+Click for OKLCH",copiedToast:"Copied to clipboard",gamutMappedTag:"Gamut-Mapped",whiteContrast:"W",blackContrast:"B",uiPreviewHeading:"Live Component Preview",previewBadge:"Accessible Design System",previewCardTitle:"Perceptually Uniform Surfaces",previewCardBody:"Every stop from 50 to 950 maintains smooth OKLCH lightness steps and predictable contrast budgets across light and dark interfaces.",previewPrimaryAction:"Primary Action",previewSecondaryAction:"Secondary",harmoniesHeading:"Harmonious Companion Scales",harmonyComplementary:"Complementary (+180°)",harmonyAnalogousWarm:"Analogous Warm (-30°)",harmonyAnalogousCool:"Analogous Cool (+30°)",harmonyTriadicA:"Triadic A (+120°)",harmonyTriadicB:"Triadic B (+240°)",harmonyNeutral:"Brand-Tinted Neutral (2% Chroma)",matrixHeading:"11×11 Foreground × Background Contrast Matrix",matrixModeWcag:"WCAG 2.1 Ratio",matrixModeApca:"APCA-W3 (Lc)",matrixFilterAll:"All Pairs",matrixFilterAA:"WCAG AA (≥ 4.5)",matrixFilterAAA:"WCAG AAA (≥ 7.0)",matrixFilterApca:"APCA Content (|Lc| ≥ 60)",matrixStatTotal:"Total Pairs",matrixStatAA:"WCAG AA Pass",matrixStatAAA:"WCAG AAA Pass",matrixStatApca:"APCA Content Pass",matrixPreviewHeading:"Selected Pairing Inspector",matrixFgLabel:"Text (FG)",matrixBgLabel:"Surface (BG)",matrixSampleHeading:"Readable Design System Headline",matrixSampleBody:"The quick brown fox jumps over the lazy dog. Verify legibility at body and heading weights.",cvdHeading:"Color Vision Deficiency (CVD) Simulator",cvdDescription:"Linear-sRGB Machado/Viénot simulation matrices show how your 50–950 scale and UI badges appear under common color vision deficiencies.",cvdNormal:"Normal Vision (Trichromatic)",cvdProtanopia:"Protanopia (No Red Cones)",cvdDeuteranopia:"Deuteranopia (No Green Cones)",cvdTritanopia:"Tritanopia (No Blue Cones)",cvdAchromatopsia:"Achromatopsia (Monochromacy)",cvdUiStatusLabel:"Simulated Status Badges",cvdPrimaryTag:"Primary",cvdAccentTag:"Complement",cvdWarmTag:"Warm",cvdCoolTag:"Cool",exportHeading:"Design Token & Swatch Sheet Exporters",exportTailwindV4:"Tailwind v4 (@theme)",exportTailwindV3:"Tailwind v3 Config",exportCssVars:"CSS Vars (Light + Dark)",exportDtcgJson:"W3C DTCG JSON",exportSvgSheet:"SVG Swatch Sheet",copyCodeBtn:"Copy Output",downloadBtn:"Download File",svgPreviewHeading:"Live Vector Swatch Preview",shortcutsHint:"Shortcuts: Alt+1..4 switch tabs · Ctrl+Shift+C copy active export"},De={appName:"ColorLoom",appSubtitle:"OKLCH 感知色階與設計系統工作室",offlineBadge:"100% 本機離線運算",privacyLink:"隱私權政策",langToggle:"English",controlsHeading:"種子色與感知曲線",paletteNameLabel:"Token 名稱",seedHexLabel:"種子 HEX 色碼",presetsLabel:"預設色票",randomSeedBtn:"隨機種子色",lightnessLabel:"種子明度 (L)",chromaLabel:"種子彩度 (C)",hueLabel:"種子色相 (H)",hueShiftLabel:"色相偏移曲線",chromaScaleLabel:"色階彩度倍率",gamutInfo:"二分搜尋 sRGB 色域映射，完整保留 L 與 H",tabPalette:"色階與和諧配色",tabContrast:"11×11 對比度矩陣",tabCvd:"色覺障礙預覽",tabExport:"設計 Token 匯出",primaryStripHeading:"主色 50–950 感知色階",clickToCopyHint:"點擊色塊複製 HEX · Shift+點擊複製 OKLCH",copiedToast:"已複製到剪貼簿",gamutMappedTag:"已色域映射",whiteContrast:"白",blackContrast:"黑",uiPreviewHeading:"即時介面元件預覽",previewBadge:"無障礙設計系統",previewCardTitle:"感知均勻的介面層次",previewCardBody:"從 50 到 950 的每個色階皆保持平滑的 OKLCH 明度遞進，在淺色與深色介面中維持可預期的對比度標準。",previewPrimaryAction:"主要動作",previewSecondaryAction:"次要按鈕",harmoniesHeading:"自動衍生和諧色階",harmonyComplementary:"互補色 (+180°)",harmonyAnalogousWarm:"暖鄰近色 (-30°)",harmonyAnalogousCool:"冷鄰近色 (+30°)",harmonyTriadicA:"三等分色 A (+120°)",harmonyTriadicB:"三等分色 B (+240°)",harmonyNeutral:"品牌微調中性灰 (2% 彩度)",matrixHeading:"11×11 前景 × 背景對比度矩陣",matrixModeWcag:"WCAG 2.1 對比度",matrixModeApca:"APCA-W3 (Lc)",matrixFilterAll:"全部組合",matrixFilterAA:"WCAG AA (≥ 4.5)",matrixFilterAAA:"WCAG AAA (≥ 7.0)",matrixFilterApca:"APCA 內文 (|Lc| ≥ 60)",matrixStatTotal:"組合總數",matrixStatAA:"通過 WCAG AA",matrixStatAAA:"通過 WCAG AAA",matrixStatApca:"通過 APCA 內文",matrixPreviewHeading:"選定配對檢視器",matrixFgLabel:"文字 (前景)",matrixBgLabel:"表面 (背景)",matrixSampleHeading:"清晰易讀的設計系統標題範例",matrixSampleBody:"測試正文與標題字重下的視覺對比清晰度，確保每個元件配對符合無障礙規範。",cvdHeading:"色覺障礙 (CVD) 模擬器",cvdDescription:"採用線性 sRGB 空間的 Machado/Viénot 轉換矩陣，即時檢視 50–950 色階與介面標籤在各類色盲視覺下的辨識度。",cvdNormal:"正常色覺 (三色視)",cvdProtanopia:"紅色盲 (Protanopia)",cvdDeuteranopia:"綠色盲 (Deuteranopia)",cvdTritanopia:"藍色盲 (Tritanopia)",cvdAchromatopsia:"全色盲 (Achromatopsia)",cvdUiStatusLabel:"模擬狀態標籤對照",cvdPrimaryTag:"主色",cvdAccentTag:"互補色",cvdWarmTag:"暖鄰色",cvdCoolTag:"冷鄰色",exportHeading:"設計 Token 與 SVG 色票表匯出",exportTailwindV4:"Tailwind v4 (@theme)",exportTailwindV3:"Tailwind v3 設定",exportCssVars:"CSS 變數 (淺/深色)",exportDtcgJson:"W3C DTCG JSON",exportSvgSheet:"SVG 色票總覽",copyCodeBtn:"複製輸出",downloadBtn:"下載檔案",svgPreviewHeading:"即時向量色票預覽",shortcutsHint:"快捷鍵：Alt+1..4 切換分頁 · Ctrl+Shift+C 複製目前匯出內容"},Ie={en:Ge,zh_TW:De};function qe(e,s){return Ie[e][s]}const ve=[50,100,200,300,400,500,600,700,800,900,950],se={50:.975,100:.935,200:.865,300:.775,400:.675,500:.585,600:.495,700:.415,800:.34,900:.275,950:.195},Ve={50:.14,100:.28,200:.48,300:.72,400:.9,500:1,600:.96,700:.86,800:.72,900:.56,950:.38},Z=[{id:"cobalt",name:"Cobalt",hex:"#4f6ef7",hueShift:6},{id:"emerald",name:"Emerald",hex:"#10b981",hueShift:-6},{id:"coral",name:"Coral",hex:"#f43f5e",hueShift:8},{id:"amber",name:"Amber",hex:"#f59e0b",hueShift:-10},{id:"violet",name:"Violet",hex:"#8b5cf6",hueShift:6},{id:"cyan",name:"Cyan",hex:"#06b6d4",hueShift:-4}];function fe(e){if(typeof e=="string"){const t=q(e);return{oklch:t,hex:D(t)}}const s={l:T(e.l,0,1),c:Math.max(0,e.c),h:W(e.h)};return{oklch:s,hex:D(s)}}function je(e){let s=500,t=1/0;for(const n of ve){const a=Math.abs(se[n]-e);a<t&&(t=a,s=n)}return s}function I(e,s={},t="primary"){const{oklch:n,hex:a}=fe(e),i=(s.name??"Brand").trim()||"Brand",d=T(s.hueShift??0,-30,30),b=T(s.chromaScale??1,0,1.5),x=n.c*b,C=je(n.l),B=ve.map(L=>{const y=se[L],P=(y-se[500])/.39,M=W(n.h+P*d),F=x===0?0:x*Ve[L],{color:A,gamutMapped:$}=re({l:y,c:F,h:M}),O=oe(K(A)),S=z(O),k=Ae(O),c=ee(le,O),o=ee(de,O),l=ae(le,O),p=ae(de,O),u=c>=o?"#ffffff":"#000000";return{step:L,hex:S,rgb:O,oklch:A,hsl:k,cssOklch:Le(A),onWhiteRatio:c,onBlackRatio:o,onWhiteLevel:te(c),onBlackLevel:te(o),apcaOnWhite:l,apcaOnBlack:p,bestTextHex:u,gamutMapped:$}});return{id:t,name:i,seedHex:a,seedOklch:n,hueShift:d,chromaScale:b,closestStep:C,stops:B}}function _e(e,s={}){const{oklch:t}=fe(e),n=(s.name??"Brand").trim()||"Brand",a=T(s.hueShift??0,-30,30),i=T(s.chromaScale??1,0,1.5),d=T(s.neutralTintRatio??.02,0,.2),b=(F,A=1)=>({l:t.l,c:t.c*A,h:W(t.h+F)}),x=I(t,{name:n,hueShift:a,chromaScale:i},"primary"),C=I(b(180),{name:`${n} Complement`,hueShift:a,chromaScale:i},"complementary"),B=I(b(-30),{name:`${n} Analogous Warm`,hueShift:a,chromaScale:i},"analogous-warm"),L=I(b(30),{name:`${n} Analogous Cool`,hueShift:a,chromaScale:i},"analogous-cool"),y=I(b(120),{name:`${n} Triadic A`,hueShift:a,chromaScale:i},"triadic-a"),P=I(b(240),{name:`${n} Triadic B`,hueShift:a,chromaScale:i},"triadic-b"),M=I({l:t.l,c:t.c*d,h:t.h},{name:"Neutral",hueShift:0,chromaScale:1},"neutral");return{primary:x,complementary:C,analogousWarm:B,analogousCool:L,triadicA:y,triadicB:P,neutral:M}}const ge="colorloom.locale";function Ke(){try{const e=window.localStorage.getItem(ge);if(e==="zh_TW"||e==="en")return e}catch{}return"en"}function ze(e){try{window.localStorage.setItem(ge,e)}catch{}}function r(e){return _(e)}function w(e,s){return e.stops.find(t=>t.step===s)??e.stops[5]}function Ue(e){const s=Z[0],t={locale:Ke(),paletteName:s.name.toLowerCase(),seedOklch:q(s.hex),seedHexInput:s.hex,hueShift:s.hueShift,chromaScale:1,activeTab:"palette",matrixMode:"wcag",matrixFilter:"all",selectedFgStep:50,selectedBgStep:700,exportTarget:"tailwind-v4"};let n;const a=c=>qe(t.locale,c),i=c=>{const o=e.querySelector("#cl-toast");o&&(o.textContent=c,o.classList.add("visible"),n!==void 0&&window.clearTimeout(n),n=window.setTimeout(()=>{o.classList.remove("visible")},1800))},d=async(c,o)=>{try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")await navigator.clipboard.writeText(c);else{const l=document.createElement("textarea");l.value=c,l.style.position="fixed",l.style.opacity="0",document.body.appendChild(l),l.select(),document.execCommand("copy"),l.remove()}i(`${a("copiedToast")}: ${o??c}`)}catch{i(o??c)}},b=(c,o,l)=>{const p=new Blob([o],{type:l}),u=URL.createObjectURL(p),g=document.createElement("a");g.href=u,g.download=c,document.body.appendChild(g),g.click(),g.remove(),window.setTimeout(()=>URL.revokeObjectURL(u),500)},x=()=>_e(t.seedOklch,{name:t.paletteName,hueShift:t.hueShift,chromaScale:t.chromaScale}),C=c=>{const o=c.primary.stops.map(l=>{const p=l.bestTextHex==="#000000",u=l.gamutMapped?`<span class="swatch-dot" style="background:${l.bestTextHex}" title="${r(a("gamutMappedTag"))}"></span>`:"";return`
          <button
            type="button"
            class="swatch-card ${p?"is-light-bg":""}"
            data-copy-hex="${l.hex}"
            data-copy-oklch="${r(l.cssOklch)}"
            style="background:${l.hex};color:${l.bestTextHex};"
            aria-label="${l.step} ${l.hex} ${l.cssOklch}"
          >
            <div>
              <div class="swatch-top">
                <span class="swatch-step">${l.step}</span>
                ${u}
              </div>
              <div class="swatch-codes">
                <div>${l.hex}</div>
                <div>L ${l.oklch.l.toFixed(2)} · C ${l.oklch.c.toFixed(2)}</div>
                <div>H ${Math.round(l.oklch.h)}°</div>
              </div>
            </div>
            <div class="swatch-badges">
              <span class="contrast-pill">
                <span>${r(a("whiteContrast"))} ${l.onWhiteRatio.toFixed(1)}</span>
                <span>${l.onWhiteLevel}</span>
              </span>
              <span class="contrast-pill">
                <span>${r(a("blackContrast"))} ${l.onBlackRatio.toFixed(1)}</span>
                <span>${l.onBlackLevel}</span>
              </span>
            </div>
          </button>
        `}).join("");return`
      <div class="panel-head">
        <h2 class="panel-title">${r(a("primaryStripHeading"))}</h2>
        <p class="panel-hint">${r(a("clickToCopyHint"))}</p>
      </div>
      <div class="swatch-strip">${o}</div>
    `},B=(c,o)=>{const l=w(o,500),p=o.stops.map(u=>`
        <button
          type="button"
          class="mini-swatch"
          data-copy-hex="${u.hex}"
          data-copy-oklch="${r(u.cssOklch)}"
          style="background:${u.hex};color:${u.bestTextHex};"
          title="${u.step} · ${u.hex} · ${u.cssOklch}"
        >
          <strong>${u.step}</strong>
          <span>${u.hex}</span>
        </button>
      `).join("");return`
      <div class="harmony-row">
        <div class="harmony-header">
          <span>${r(c)}</span>
          <span class="harmony-meta">500: ${l.hex} · H ${Math.round(l.oklch.h)}°</span>
        </div>
        <div class="mini-strip">${p}</div>
      </div>
    `},L=c=>{const o=c.primary,l=c.neutral,p=w(o,100),u=w(o,300),g=w(o,400),v=w(o,600),m=w(o,700),f=w(o,900),H=w(l,50),G=w(l,100),R=w(l,200),h=w(l,700),E=w(l,800),N=w(l,900),j=w(l,950),U=[{label:a("harmonyComplementary"),scale:c.complementary},{label:a("harmonyAnalogousWarm"),scale:c.analogousWarm},{label:a("harmonyAnalogousCool"),scale:c.analogousCool},{label:a("harmonyTriadicA"),scale:c.triadicA},{label:a("harmonyTriadicB"),scale:c.triadicB},{label:a("harmonyNeutral"),scale:c.neutral}].map(ie=>B(ie.label,ie.scale)).join("");return`
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">${r(a("uiPreviewHeading"))}</h2>
          <span class="panel-hint">${r(c.primary.name)} · ${c.primary.seedHex}</span>
        </div>
        <div class="preview-dual">
          <div class="demo-card" style="background:${H.hex};border-color:${R.hex};color:${j.hex};">
            <span class="demo-badge" style="background:${p.hex};color:${f.hex};">${r(a("previewBadge"))}</span>
            <h3 class="demo-title">${r(a("previewCardTitle"))} (Light)</h3>
            <p class="demo-body" style="color:${h.hex};">${r(a("previewCardBody"))}</p>
            <div class="demo-actions">
              <span class="demo-btn" style="background:${v.hex};color:${v.bestTextHex};">${r(a("previewPrimaryAction"))}</span>
              <span class="demo-btn" style="background:${G.hex};color:${N.hex};border-color:${R.hex};">${r(a("previewSecondaryAction"))}</span>
            </div>
          </div>

          <div class="demo-card" style="background:${j.hex};border-color:${E.hex};color:${H.hex};">
            <span class="demo-badge" style="background:${f.hex};color:${p.hex};">${r(a("previewBadge"))}</span>
            <h3 class="demo-title">${r(a("previewCardTitle"))} (Dark)</h3>
            <p class="demo-body" style="color:${R.hex};">${r(a("previewCardBody"))}</p>
            <div class="demo-actions">
              <span class="demo-btn" style="background:${g.hex};color:${g.bestTextHex};">${r(a("previewPrimaryAction"))}</span>
              <span class="demo-btn" style="background:${N.hex};color:${u.hex};border-color:${m.hex};">${r(a("previewSecondaryAction"))}</span>
            </div>
          </div>
        </div>

        <div class="panel-head">
          <h2 class="panel-title">${r(a("harmoniesHeading"))}</h2>
          <p class="panel-hint">${r(a("clickToCopyHint"))}</p>
        </div>
        <div class="harmony-list">${U}</div>
      </section>
    `},y=c=>{const o=Oe(c.primary),l=o.steps.map(f=>`<th>BG ${f}</th>`).join(""),p=(f,H)=>{switch(t.matrixFilter){case"aa":return f>=4.5;case"aaa":return f>=7;case"apca":return Math.abs(H)>=60;default:return!0}},u=o.cells.map((f,H)=>{const G=o.steps[H],R=f.map(h=>{const E=p(h.wcagRatio,h.apcaLc),N=h.fgStep===t.selectedFgStep&&h.bgStep===t.selectedBgStep,j=t.matrixMode==="wcag"?h.wcagRatio.toFixed(1):`${h.apcaLc>=0?"+":""}${Math.round(h.apcaLc)}`,U=t.matrixMode==="wcag"?h.wcagLevel:h.apcaTier;return`
              <td>
                <button
                  type="button"
                  class="matrix-cell-btn ${E?"":"dimmed"} ${N?"selected":""}"
                  data-fg-step="${h.fgStep}"
                  data-bg-step="${h.bgStep}"
                  style="background:${h.bgHex};color:${h.fgHex};"
                  title="FG ${h.fgStep} (${h.fgHex}) on BG ${h.bgStep} (${h.bgHex}) — WCAG ${h.wcagRatio.toFixed(2)}:1 (${h.wcagLevel}), APCA Lc ${h.apcaLc.toFixed(1)} (${h.apcaTier})"
                >
                  <span>${j}</span>
                  <span class="cell-grade">${U}</span>
                </button>
              </td>
            `}).join("");return`<tr><th>FG ${G}</th>${R}</tr>`}).join(""),g=o.steps.indexOf(t.selectedFgStep),v=o.steps.indexOf(t.selectedBgStep),m=o.cells[g>=0?g:0][v>=0?v:7];return`
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">${r(a("matrixHeading"))}</h2>
        </div>
        <div class="matrix-toolbar">
          <div class="segmented" role="group" aria-label="Contrast metric mode">
            <button type="button" class="seg-btn ${t.matrixMode==="wcag"?"active":""}" data-matrix-mode="wcag">${r(a("matrixModeWcag"))}</button>
            <button type="button" class="seg-btn ${t.matrixMode==="apca"?"active":""}" data-matrix-mode="apca">${r(a("matrixModeApca"))}</button>
          </div>
          <div class="segmented" role="group" aria-label="Contrast filter">
            <button type="button" class="seg-btn ${t.matrixFilter==="all"?"active":""}" data-matrix-filter="all">${r(a("matrixFilterAll"))}</button>
            <button type="button" class="seg-btn ${t.matrixFilter==="aa"?"active":""}" data-matrix-filter="aa">${r(a("matrixFilterAA"))}</button>
            <button type="button" class="seg-btn ${t.matrixFilter==="aaa"?"active":""}" data-matrix-filter="aaa">${r(a("matrixFilterAAA"))}</button>
            <button type="button" class="seg-btn ${t.matrixFilter==="apca"?"active":""}" data-matrix-filter="apca">${r(a("matrixFilterApca"))}</button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">${r(a("matrixStatTotal"))}</div>
            <div class="kpi-value">${o.summary.totalPairs}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">${r(a("matrixStatAA"))}</div>
            <div class="kpi-value">${o.summary.aaCount}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">${r(a("matrixStatAAA"))}</div>
            <div class="kpi-value">${o.summary.aaaCount}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">${r(a("matrixStatApca"))}</div>
            <div class="kpi-value">${o.summary.apcaContentCount}</div>
          </div>
        </div>

        <div class="matrix-layout">
          <div class="matrix-scroll">
            <table class="matrix-table">
              <thead>
                <tr><th>FG \\ BG</th>${l}</tr>
              </thead>
              <tbody>${u}</tbody>
            </table>
          </div>
          <aside class="inspector-card">
            <h3 class="panel-title">${r(a("matrixPreviewHeading"))}</h3>
            <p class="panel-hint" style="margin-top:0.25rem;">
              ${r(a("matrixFgLabel"))}: ${m.fgStep} (${m.fgHex}) ·
              ${r(a("matrixBgLabel"))}: ${m.bgStep} (${m.bgHex})
            </p>
            <div class="inspector-specimen" style="background:${m.bgHex};color:${m.fgHex};">
              <h4>${r(a("matrixSampleHeading"))}</h4>
              <p>${r(a("matrixSampleBody"))}</p>
            </div>
            <div class="inspector-metrics">
              <div class="metric-box">
                <div class="kpi-label">WCAG 2.1</div>
                <strong>${m.wcagRatio.toFixed(2)}:1 (${m.wcagLevel})</strong>
              </div>
              <div class="metric-box">
                <div class="kpi-label">APCA-W3</div>
                <strong>Lc ${m.apcaLc>=0?"+":""}${m.apcaLc.toFixed(1)} (${m.apcaTier})</strong>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `},P=c=>{const o=[{type:"normal",key:"cvdNormal"},{type:"protanopia",key:"cvdProtanopia"},{type:"deuteranopia",key:"cvdDeuteranopia"},{type:"tritanopia",key:"cvdTritanopia"},{type:"achromatopsia",key:"cvdAchromatopsia"}],l=w(c.primary,500),p=w(c.complementary,500),u=w(c.analogousWarm,500),g=w(c.analogousCool,500),v=o.map(({type:m,key:f})=>{const G=Fe(c.primary,m).map((h,E)=>{const N=c.primary.stops[E];return`
              <button
                type="button"
                class="mini-swatch"
                data-copy-hex="${h.simulatedHex}"
                data-copy-oklch="${r(N.cssOklch)}"
                style="background:${h.simulatedHex};color:${N.bestTextHex};"
                title="${h.step}: ${h.originalHex} → ${h.simulatedHex}"
              >
                <strong>${h.step}</strong>
                <span>${h.simulatedHex}</span>
              </button>
            `}).join(""),R=[{label:a("cvdPrimaryTag"),stop:l},{label:a("cvdAccentTag"),stop:p},{label:a("cvdWarmTag"),stop:u},{label:a("cvdCoolTag"),stop:g}].map(({label:h,stop:E})=>`<span class="cvd-tag" style="background:${z(he(E.rgb,m))};color:${E.bestTextHex};">${r(h)}</span>`).join("");return`
          <div class="cvd-row">
            <div class="cvd-row-head">
              <strong>${r(a(f))}</strong>
              <div class="cvd-badges" aria-label="${r(a("cvdUiStatusLabel"))}">
                ${R}
              </div>
            </div>
            <div class="mini-strip">${G}</div>
          </div>
        `}).join("");return`
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">${r(a("cvdHeading"))}</h2>
          <p class="panel-hint">${r(a("cvdDescription"))}</p>
        </div>
        <div class="cvd-stack">${v}</div>
      </section>
    `},M=c=>{const o=[{id:"tailwind-v4",key:"exportTailwindV4"},{id:"tailwind-v3",key:"exportTailwindV3"},{id:"css-vars",key:"exportCssVars"},{id:"dtcg-json",key:"exportDtcgJson"},{id:"svg-sheet",key:"exportSvgSheet"}],l=Y(c,t.exportTarget),p=o.map(g=>`
          <button
            type="button"
            class="seg-btn ${t.exportTarget===g.id?"active":""}"
            data-export-target="${g.id}"
          >${r(a(g.key))}</button>
        `).join(""),u=t.exportTarget==="svg-sheet"?`
          <div class="svg-preview-box">
            <div class="panel-hint" style="margin-bottom:0.55rem;">${r(a("svgPreviewHeading"))}</div>
            ${l.content}
          </div>
        `:"";return`
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">${r(a("exportHeading"))}</h2>
          <span class="panel-hint">${r(l.filename)}</span>
        </div>
        <div class="export-toolbar">
          <div class="segmented" role="group" aria-label="Export format">${p}</div>
          <div class="export-actions">
            <button type="button" class="btn btn-primary" data-action="copy-export">${r(a("copyCodeBtn"))}</button>
            <button type="button" class="btn" data-action="download-export">${r(a("downloadBtn"))}</button>
          </div>
        </div>
        <pre class="code-block" id="cl-export-code">${r(l.content)}</pre>
        ${u}
      </section>
    `},F=()=>{const c=Z.map(p=>`
        <button type="button" class="preset-chip" data-preset-id="${p.id}">
          <span class="preset-dot" style="background:${p.hex};"></span>
          <span>${r(p.name)}</span>
        </button>
      `).join(""),l=[{id:"palette",key:"tabPalette",num:1},{id:"contrast",key:"tabContrast",num:2},{id:"cvd",key:"tabCvd",num:3},{id:"export",key:"tabExport",num:4}].map(p=>`
          <button
            type="button"
            role="tab"
            class="tab-btn"
            data-tab="${p.id}"
            aria-selected="${t.activeTab===p.id?"true":"false"}"
          >
            <span>${r(a(p.key))}</span>
            <span class="kbd-hint">Alt+${p.num}</span>
          </button>
        `).join("");e.innerHTML=`
      <div class="studio-shell">
        <header class="studio-header">
          <div class="brand-lockup">
            <img class="brand-icon" src="./icon.svg" alt="ColorLoom" />
            <div>
              <h1 class="brand-title">${r(a("appName"))}</h1>
              <p class="brand-sub">${r(a("appSubtitle"))}</p>
            </div>
          </div>
          <div class="header-actions">
            <span class="pill-badge">${r(a("offlineBadge"))}</span>
            <button type="button" class="btn" id="cl-lang-btn">${r(a("langToggle"))}</button>
            <a class="btn btn-ghost" href="./privacy.html">${r(a("privacyLink"))}</a>
          </div>
        </header>

        <section class="panel" aria-label="${r(a("controlsHeading"))}">
          <div class="panel-head">
            <h2 class="panel-title">${r(a("controlsHeading"))}</h2>
            <p class="panel-hint">${r(a("gamutInfo"))}</p>
          </div>
          <div class="controls-grid">
            <div class="seed-stack">
              <div class="input-row">
                <div class="field">
                  <label for="cl-seed-hex">${r(a("seedHexLabel"))}</label>
                  <div class="hex-picker-wrap">
                    <input id="cl-seed-picker" class="color-swatch-input" type="color" value="${r(D(t.seedOklch))}" aria-label="${r(a("seedHexLabel"))}" />
                    <input id="cl-seed-hex" class="text-input mono" type="text" value="${r(t.seedHexInput)}" maxlength="7" spellcheck="false" />
                  </div>
                </div>
                <div class="field">
                  <label for="cl-palette-name">${r(a("paletteNameLabel"))}</label>
                  <input id="cl-palette-name" class="text-input" type="text" value="${r(t.paletteName)}" maxlength="32" spellcheck="false" />
                </div>
              </div>

              <div class="field">
                <label>${r(a("presetsLabel"))}</label>
                <div class="preset-row">
                  ${c}
                  <button type="button" class="btn btn-ghost" id="cl-random-btn">${r(a("randomSeedBtn"))}</button>
                </div>
              </div>
            </div>

            <div class="sliders-grid">
              <div class="slider-card">
                <div class="slider-meta">
                  <label class="slider-label" for="cl-slider-l">${r(a("lightnessLabel"))}</label>
                  <span class="slider-value" id="cl-val-l">${t.seedOklch.l.toFixed(3)}</span>
                </div>
                <input id="cl-slider-l" class="range-input" type="range" min="0.15" max="0.90" step="0.005" value="${t.seedOklch.l.toFixed(3)}" />
              </div>

              <div class="slider-card">
                <div class="slider-meta">
                  <label class="slider-label" for="cl-slider-c">${r(a("chromaLabel"))}</label>
                  <span class="slider-value" id="cl-val-c">${t.seedOklch.c.toFixed(3)}</span>
                </div>
                <input id="cl-slider-c" class="range-input" type="range" min="0" max="0.33" step="0.002" value="${t.seedOklch.c.toFixed(3)}" />
              </div>

              <div class="slider-card">
                <div class="slider-meta">
                  <label class="slider-label" for="cl-slider-h">${r(a("hueLabel"))}</label>
                  <span class="slider-value" id="cl-val-h">${Math.round(t.seedOklch.h)}°</span>
                </div>
                <input id="cl-slider-h" class="range-input" type="range" min="0" max="359" step="1" value="${Math.round(t.seedOklch.h)}" />
              </div>

              <div class="slider-card">
                <div class="slider-meta">
                  <label class="slider-label" for="cl-slider-shift">${r(a("hueShiftLabel"))}</label>
                  <span class="slider-value" id="cl-val-shift">${t.hueShift>=0?"+":""}${t.hueShift}°</span>
                </div>
                <input id="cl-slider-shift" class="range-input" type="range" min="-30" max="30" step="1" value="${t.hueShift}" />
              </div>

              <div class="slider-card">
                <div class="slider-meta">
                  <label class="slider-label" for="cl-slider-cscale">${r(a("chromaScaleLabel"))}</label>
                  <span class="slider-value" id="cl-val-cscale">${t.chromaScale.toFixed(2)}×</span>
                </div>
                <input id="cl-slider-cscale" class="range-input" type="range" min="0.20" max="1.40" step="0.05" value="${t.chromaScale.toFixed(2)}" />
              </div>
            </div>
          </div>
        </section>

        <section class="panel" id="cl-primary-strip"></section>

        <nav class="tabs-bar" role="tablist" aria-label="Studio workspace tabs">
          ${l}
        </nav>

        <main id="cl-tab-content"></main>

        <footer class="studio-footer">
          <span>ColorLoom v1.0.0 &middot; Nana Studio &middot; ${r(a("shortcutsHint"))}</span>
          <a href="./privacy.html">${r(a("privacyLink"))}</a>
        </footer>
      </div>
      <div class="toast" id="cl-toast" role="status" aria-live="polite"></div>
    `,O(),$()},A=(c=!1)=>{const o=D(t.seedOklch),l=e.querySelector("#cl-seed-picker"),p=e.querySelector("#cl-seed-hex"),u=e.querySelector("#cl-palette-name"),g=e.querySelector("#cl-slider-l"),v=e.querySelector("#cl-slider-c"),m=e.querySelector("#cl-slider-h"),f=e.querySelector("#cl-slider-shift"),H=e.querySelector("#cl-slider-cscale");l&&(l.value=o),p&&!c&&(p.value=o),u&&document.activeElement!==u&&(u.value=t.paletteName),g&&(g.value=t.seedOklch.l.toFixed(3)),v&&(v.value=t.seedOklch.c.toFixed(3)),m&&(m.value=String(Math.round(t.seedOklch.h))),f&&(f.value=String(t.hueShift)),H&&(H.value=t.chromaScale.toFixed(2));const G=e.querySelector("#cl-val-l"),R=e.querySelector("#cl-val-c"),h=e.querySelector("#cl-val-h"),E=e.querySelector("#cl-val-shift"),N=e.querySelector("#cl-val-cscale");G&&(G.textContent=t.seedOklch.l.toFixed(3)),R&&(R.textContent=t.seedOklch.c.toFixed(3)),h&&(h.textContent=`${Math.round(t.seedOklch.h)}°`),E&&(E.textContent=`${t.hueShift>=0?"+":""}${t.hueShift}°`),N&&(N.textContent=`${t.chromaScale.toFixed(2)}×`)},$=()=>{const c=x(),o=e.querySelector("#cl-primary-strip"),l=e.querySelector("#cl-tab-content");if(o&&(o.innerHTML=C(c)),e.querySelectorAll("[data-tab]").forEach(p=>{p.setAttribute("aria-selected",p.dataset.tab===t.activeTab?"true":"false")}),l)switch(t.activeTab){case"palette":l.innerHTML=L(c);break;case"contrast":l.innerHTML=y(c);break;case"cvd":l.innerHTML=P(c);break;case"export":l.innerHTML=M(c);break}},O=()=>{const c=e.querySelector("#cl-lang-btn");c==null||c.addEventListener("click",()=>{t.locale=t.locale==="en"?"zh_TW":"en",ze(t.locale),F()});const o=e.querySelector("#cl-seed-picker");o==null||o.addEventListener("input",()=>{Q(o.value)&&(t.seedHexInput=o.value,t.seedOklch=q(o.value),A(),$())});const l=e.querySelector("#cl-seed-hex");l==null||l.addEventListener("input",()=>{t.seedHexInput=l.value,Q(l.value)&&(t.seedOklch=q(l.value),A(!0),$())});const p=e.querySelector("#cl-palette-name");p==null||p.addEventListener("input",()=>{t.paletteName=p.value,$()});const u=(v,m)=>{const f=e.querySelector(v);f==null||f.addEventListener("input",()=>{m(Number(f.value)),A(),$()})};u("#cl-slider-l",v=>{t.seedOklch={...t.seedOklch,l:v},t.seedHexInput=D(t.seedOklch)}),u("#cl-slider-c",v=>{t.seedOklch={...t.seedOklch,c:v},t.seedHexInput=D(t.seedOklch)}),u("#cl-slider-h",v=>{t.seedOklch={...t.seedOklch,h:v},t.seedHexInput=D(t.seedOklch)}),u("#cl-slider-shift",v=>{t.hueShift=v}),u("#cl-slider-cscale",v=>{t.chromaScale=v});const g=e.querySelector("#cl-random-btn");g==null||g.addEventListener("click",()=>{const v=Math.floor(Math.random()*360),m=.14+Math.random()*.11,f=.52+Math.random()*.14,{color:H}=re({l:f,c:m,h:v});t.seedOklch=H,t.seedHexInput=D(H),A(),$()}),e.querySelectorAll("[data-preset-id]").forEach(v=>{v.addEventListener("click",()=>{const m=Z.find(f=>f.id===v.dataset.presetId);m&&(t.paletteName=m.name.toLowerCase(),t.seedOklch=q(m.hex),t.seedHexInput=m.hex,t.hueShift=m.hueShift,A(),$())})}),e.querySelectorAll("[data-tab]").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.tab;m&&(t.activeTab=m,$())})})},S=c=>{const o=c.target;if(!o)return;const l=o.closest("[data-copy-hex]");if(l){const f=l.dataset.copyHex??"",H=l.dataset.copyOklch??f;c.shiftKey?d(H):d(f);return}const p=o.closest("[data-matrix-mode]");if(p){t.matrixMode=p.dataset.matrixMode,$();return}const u=o.closest("[data-matrix-filter]");if(u){t.matrixFilter=u.dataset.matrixFilter,$();return}const g=o.closest("[data-fg-step][data-bg-step]");if(g){t.selectedFgStep=Number(g.dataset.fgStep),t.selectedBgStep=Number(g.dataset.bgStep),$();return}const v=o.closest("[data-export-target]");if(v){t.exportTarget=v.dataset.exportTarget,$();return}const m=o.closest("[data-action]");if(m){const f=Y(x(),t.exportTarget);m.dataset.action==="copy-export"?d(f.content,f.filename):m.dataset.action==="download-export"&&(b(f.filename,f.content,f.mimeType),i(`${a("downloadBtn")}: ${f.filename}`))}},k=c=>{if(c.altKey&&!c.ctrlKey&&!c.metaKey){const l={1:"palette",2:"contrast",3:"cvd",4:"export"}[c.key];l&&(c.preventDefault(),t.activeTab=l,$());return}if((c.ctrlKey||c.metaKey)&&c.shiftKey&&c.key.toLowerCase()==="c"){c.preventDefault();const o=Y(x(),t.exportTarget);d(o.content,o.filename)}};return e.addEventListener("click",S),window.addEventListener("keydown",k),F(),()=>{e.removeEventListener("click",S),window.removeEventListener("keydown",k),n!==void 0&&window.clearTimeout(n)}}const me=document.getElementById("app");me&&Ue(me);
