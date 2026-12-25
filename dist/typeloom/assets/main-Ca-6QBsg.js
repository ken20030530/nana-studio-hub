/* empty css               */(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(n){if(n.ep)return;n.ep=!0;const r=i(n);fetch(n.href,r)}})();const D=[{id:"minor-second",name:"Minor Second (1.067)",value:1.067},{id:"major-second",name:"Major Second (1.125)",value:1.125},{id:"minor-third",name:"Minor Third (1.200)",value:1.2},{id:"major-third",name:"Major Third (1.250)",value:1.25},{id:"perfect-fourth",name:"Perfect Fourth (1.333)",value:1.333},{id:"augmented-fourth",name:"Augmented Fourth (1.414)",value:1.414},{id:"perfect-fifth",name:"Perfect Fifth (1.500)",value:1.5},{id:"golden-ratio",name:"Golden Ratio (1.618)",value:1.618}],oe=[{name:"xs",power:-2,role:"caption",defaultWeight:400,letterSpacingEm:.015,measure:{minCh:45,idealCh:60,maxCh:75}},{name:"sm",power:-1,role:"caption",defaultWeight:400,letterSpacingEm:.005,measure:{minCh:45,idealCh:65,maxCh:75}},{name:"base",power:0,role:"body",defaultWeight:400,letterSpacingEm:0,measure:{minCh:45,idealCh:65,maxCh:75}},{name:"lg",power:1,role:"body",defaultWeight:500,letterSpacingEm:-.005,measure:{minCh:45,idealCh:62,maxCh:72}},{name:"xl",power:2,role:"subhead",defaultWeight:600,letterSpacingEm:-.01,measure:{minCh:45,idealCh:58,maxCh:68}},{name:"2xl",power:3,role:"subhead",defaultWeight:600,letterSpacingEm:-.015,measure:{minCh:45,idealCh:54,maxCh:64}},{name:"3xl",power:4,role:"heading",defaultWeight:700,letterSpacingEm:-.02,measure:{minCh:45,idealCh:50,maxCh:60}},{name:"4xl",power:5,role:"heading",defaultWeight:700,letterSpacingEm:-.025,measure:{minCh:45,idealCh:48,maxCh:56}},{name:"5xl",power:6,role:"display",defaultWeight:700,letterSpacingEm:-.03,measure:{minCh:45,idealCh:46,maxCh:52}},{name:"6xl",power:7,role:"display",defaultWeight:800,letterSpacingEm:-.035,measure:{minCh:45,idealCh:45,maxCh:50}}],E={minViewportPx:320,maxViewportPx:1280,minBasePx:16,maxBasePx:18,minRatio:1.125,maxRatio:1.25,rootFontSizePx:16,baselineGridPx:4,baseLineHeight:1.5,headingLineHeight:1.15,precision:4},U=[{id:"saas-product",name:"SaaS Product UI",description:"Balanced Major Second to Major Third scale, 10/10 WCAG 1.4.4 compliant on a 4px grid.",config:{minViewportPx:320,maxViewportPx:1280,minBasePx:16,maxBasePx:18,minRatio:1.125,maxRatio:1.25,baselineGridPx:4,baseLineHeight:1.5,headingLineHeight:1.15}},{id:"editorial-classic",name:"Editorial Classic",description:"Generous long-form reading hierarchy on an 8px baseline grid with warm 1.6 body rhythm.",config:{minViewportPx:360,maxViewportPx:1440,minBasePx:17,maxBasePx:20,minRatio:1.2,maxRatio:1.333,baselineGridPx:8,baseLineHeight:1.6,headingLineHeight:1.18}},{id:"compact-dashboard",name:"Compact Dashboard",description:"Tight Minor Second to Minor Third scale engineered for dense data tables and tools.",config:{minViewportPx:320,maxViewportPx:1280,minBasePx:14,maxBasePx:16,minRatio:1.067,maxRatio:1.125,baselineGridPx:4,baseLineHeight:1.45,headingLineHeight:1.2}},{id:"wcag-stress-test",name:"WCAG Stress Test (Extreme)",description:"Demonstrates aggressive vw-dominated desktop scaling that fails WCAG 1.4.4 200%-zoom checks.",config:{minViewportPx:360,maxViewportPx:1440,minBasePx:15,maxBasePx:20,minRatio:1.125,maxRatio:1.5,baselineGridPx:4,baseLineHeight:1.5,headingLineHeight:1.1}}];function v(e,t=4){const i=10**t,o=Math.round((e+Number.EPSILON)*i)/i;return Object.is(o,-0)?0:o}function k(e,t=4){const i=v(e,t);return String(i)}function _(e){if(!Number.isFinite(e.minViewportPx)||!Number.isFinite(e.maxViewportPx))throw new RangeError("Viewport bounds must be finite numbers.");if(e.minViewportPx<=0||e.maxViewportPx<=e.minViewportPx)throw new RangeError("maxViewportPx must be strictly greater than minViewportPx and both must be > 0.");if(!Number.isFinite(e.minBasePx)||e.minBasePx<=0)throw new RangeError("minBasePx must be a positive finite number.");if(!Number.isFinite(e.maxBasePx)||e.maxBasePx<=0)throw new RangeError("maxBasePx must be a positive finite number.");if(!Number.isFinite(e.minRatio)||e.minRatio<1)throw new RangeError("minRatio must be >= 1.0.");if(!Number.isFinite(e.maxRatio)||e.maxRatio<1)throw new RangeError("maxRatio must be >= 1.0.");if(!Number.isFinite(e.rootFontSizePx)||e.rootFontSizePx<=0)throw new RangeError("rootFontSizePx must be > 0.");if(!Number.isFinite(e.baselineGridPx)||e.baselineGridPx<=0)throw new RangeError("baselineGridPx must be > 0.");if(!Number.isFinite(e.baseLineHeight)||e.baseLineHeight<1)throw new RangeError("baseLineHeight must be >= 1.0.");if(!Number.isFinite(e.headingLineHeight)||e.headingLineHeight<1)throw new RangeError("headingLineHeight must be >= 1.0.")}function se(e,t,i,o,n=16,r=4){if(o<=i)throw new RangeError("maxViewportPx must be greater than minViewportPx.");if(n<=0)throw new RangeError("rootFontSizePx must be greater than 0.");const s=e/n,a=t/n,c=Math.min(s,a),f=Math.max(s,a),d=(t-e)/(o-i),u=d*100,l=(e-d*i)/n,m=`${k(c,r)}rem`,b=`${k(f,r)}rem`;let w;Math.abs(u)<1e-6?w=`${k(l,r)}rem`:u<0?w=`${k(l,r)}rem - ${k(Math.abs(u),r)}vw`:w=`${k(l,r)}rem + ${k(u,r)}vw`;const $=`clamp(${m}, ${w}, ${b})`;return{minRem:v(s,r),maxRem:v(a,r),clampMinRem:v(c,r),clampMaxRem:v(f,r),slopeVw:v(u,r),interceptRem:v(l,r),clampCss:$}}function T(e,t,i=16,o=1){const n=i*o,r=e.clampMinRem*n,s=e.clampMaxRem*n,a=e.interceptRem*n+e.slopeVw/100*t;return Math.max(r,Math.min(a,s))}function re(e,t,i,o=16){const n=new Set([t,i,(t+i)/2]);t*2<=i&&n.add(t*2),t*5<=i&&n.add(t*5);const r=40;for(let $=1;$<r;$+=1)n.add(t+(i-t)*$/r);let s=Number.POSITIVE_INFINITY,a=Number.POSITIVE_INFINITY;for(const $ of n){const p=T(e,$,o,1);if(p<=0)continue;const x=T(e,$,o,2),h=T(e,$,o,5);s=Math.min(s,x/p),a=Math.min(a,h/p)}const c=e.clampMinRem>0?e.clampMaxRem/e.clampMinRem:1,f=Math.abs(e.slopeVw/100*i),d=Math.abs(e.interceptRem*o),u=f+d>0?v(f/(f+d)*100,1):0,g=i/t*.98,l=Math.min(2.5,g),m=v(e.minRem*l,4);let b,w;return a<2-1e-4?(b="fail",w=`Fails WCAG 1.4.4: max/min ratio (${v(c,2)}x > 2.5x) prevents reaching 200% text size even at 500% zoom (${Math.round(a*100)}%).`):s<1-1e-4||e.interceptRem<-1e-4?(b="fail",w=`Fails WCAG 1.4.4: negative rem intercept (${e.interceptRem}rem) makes vw slope dominate and resist 200% zoom (${Math.round(s*100)}%).`):s<1.2-1e-4||e.interceptRem<=0?(b="warn",w=`Caution: steep vw slope reaches ${Math.round(s*100)}% at 200% zoom (meets 200% target at higher zoom: ${Math.round(a*100)}% at 500%).`):(b="pass",w=`WCAG 1.4.4 compliant: rem-anchored fluid clamp scales cleanly (${Math.round(s*100)}% at 200% zoom, ${Math.round(a*100)}% at 500%).`),{status:b,pass:b!=="fail",zoom200Ratio:v(s,3),zoom500Ratio:v(a,3),maxToMinRatio:v(c,3),vwDominancePct:u,suggestedMaxRem:m,reason:w}}function ce(e,t,i){const o=Math.max(0,Math.min(1,t/7)),n=i.baseLineHeight+(i.headingLineHeight-i.baseLineHeight)*o,r=e*n,s=Math.ceil(e*1.05/i.baselineGridPx),a=Math.max(s,Math.round(r/i.baselineGridPx)),c=a*i.baselineGridPx,f=v(c/e,3),d=t>=3?Math.max(2,Math.round(a*.5)):Math.max(2,Math.round(a*.65)),u=v(d*i.baselineGridPx/i.rootFontSizePx,4);return{lineHeightPx:c,lineHeightRatio:f,baselineMultiples:a,marginBottomRem:u}}function le(e={}){const t={...E,...e,precision:e.precision??E.precision};_(t);const i=oe.map(s=>{const a=t.minBasePx*t.minRatio**s.power,c=t.maxBasePx*t.maxRatio**s.power,f=se(a,c,t.minViewportPx,t.maxViewportPx,t.rootFontSizePx,t.precision),d=re(f,t.minViewportPx,t.maxViewportPx,t.rootFontSizePx),u=ce(c,s.power,t);return{name:s.name,power:s.power,role:s.role,fontWeight:s.defaultWeight,minPx:v(a,2),maxPx:v(c,2),minRem:f.minRem,maxRem:f.maxRem,clampMinRem:f.clampMinRem,clampMaxRem:f.clampMaxRem,slopeVw:f.slopeVw,interceptRem:f.interceptRem,clampCss:f.clampCss,lineHeightPx:u.lineHeightPx,lineHeightRatio:u.lineHeightRatio,baselineMultiples:u.baselineMultiples,letterSpacingEm:s.letterSpacingEm,marginBottomRem:u.marginBottomRem,measure:s.measure,wcag144Status:d.status,wcag144Pass:d.pass,zoom200Ratio:d.zoom200Ratio,zoom500Ratio:d.zoom500Ratio,maxToMinRatio:d.maxToMinRatio,vwDominancePct:d.vwDominancePct,wcagSuggestedMaxRem:d.suggestedMaxRem,wcagReason:d.reason}}),o=i.filter(s=>s.wcag144Status==="pass").length,n=i.filter(s=>s.wcag144Status==="warn").length,r=i.filter(s=>s.wcag144Status==="fail").length;return{config:t,steps:i,summary:{totalSteps:i.length,passCount:o,warnCount:n,failCount:r,allWcagPass:r===0,baselineGridPx:t.baselineGridPx}}}function de(e={}){const t={...E,...e,precision:e.precision??E.precision};_(t);const i=7,o=t.maxViewportPx/t.minViewportPx*.95,n=Math.min(2.45,o),r=t.maxBasePx/t.minBasePx,s=t.minRatio*Math.pow(Math.max(1,n/r),1/i);return{...t,maxRatio:v(Math.max(t.minRatio,Math.min(t.maxRatio,s)),3)}}const Y=[{id:"inter",family:"Inter",category:"sans-serif",unitsPerEm:2816,ascent:2728,descent:680,lineGap:0,xWidthAvg:1352,xHeight:1536,capHeight:2048,notes:"Tall x-height neo-grotesque designed for high-density UI screens."},{id:"plus-jakarta-sans",family:"Plus Jakarta Sans",category:"sans-serif",unitsPerEm:1e3,ascent:982,descent:278,lineGap:0,xWidthAvg:508,xHeight:520,capHeight:730,notes:"Geometric sans with generous horizontal advance width."},{id:"dm-sans",family:"DM Sans",category:"sans-serif",unitsPerEm:1e3,ascent:992,descent:310,lineGap:0,xWidthAvg:494,xHeight:505,capHeight:700,notes:"Low-contrast geometric sans suited for body copy and headings."},{id:"roboto",family:"Roboto",category:"sans-serif",unitsPerEm:2048,ascent:1900,descent:500,lineGap:0,xWidthAvg:927,xHeight:1082,capHeight:1456,notes:"Mechanical skeleton with friendly open curves."},{id:"space-grotesk",family:"Space Grotesk",category:"sans-serif",unitsPerEm:1e3,ascent:984,descent:292,lineGap:0,xWidthAvg:525,xHeight:514,capHeight:700,notes:"Wide technical display grotesque with strong horizontal presence."},{id:"merriweather",family:"Merriweather",category:"serif",unitsPerEm:2e3,ascent:1968,descent:546,lineGap:0,xWidthAvg:1038,xHeight:1018,capHeight:1486,notes:"Wide screen-optimized editorial serif with sturdy serifs."},{id:"lora",family:"Lora",category:"serif",unitsPerEm:1e3,ascent:1006,descent:274,lineGap:0,xWidthAvg:475,xHeight:467,capHeight:700,notes:"Contemporary calligraphic serif balanced for long-form reading."},{id:"source-serif-4",family:"Source Serif 4",category:"serif",unitsPerEm:1e3,ascent:1036,descent:335,lineGap:0,xWidthAvg:458,xHeight:475,capHeight:670,notes:"Optical-size editorial serif inspired by Fournier proportions."},{id:"jetbrains-mono",family:"JetBrains Mono",category:"monospace",unitsPerEm:1e3,ascent:1020,descent:300,lineGap:0,xWidthAvg:600,xHeight:550,capHeight:730,notes:"Developer monospace with tall lowercase x-height and crisp 600-unit advance."},{id:"fira-code",family:"Fira Code",category:"monospace",unitsPerEm:1950,ascent:1800,descent:600,lineGap:0,xWidthAvg:1200,xHeight:1028,capHeight:1344,notes:"Programming ligature monospace with slightly wider cell advance."}],H=[{id:"arial",family:"Arial",category:"sans-serif",unitsPerEm:2048,ascent:1854,descent:434,lineGap:67,xWidthAvg:904,xHeight:1062,capHeight:1467,platforms:["Windows","macOS","Linux (Liberation Sans)"]},{id:"helvetica-neue",family:"Helvetica Neue",category:"sans-serif",unitsPerEm:1e3,ascent:952,descent:213,lineGap:28,xWidthAvg:453,xHeight:517,capHeight:714,platforms:["macOS","iOS"]},{id:"segoe-ui",family:"Segoe UI",category:"sans-serif",unitsPerEm:2048,ascent:2210,descent:514,lineGap:0,xWidthAvg:895,xHeight:1024,capHeight:1434,platforms:["Windows 10/11"]},{id:"times-new-roman",family:"Times New Roman",category:"serif",unitsPerEm:2048,ascent:1825,descent:443,lineGap:87,xWidthAvg:819,xHeight:916,capHeight:1356,platforms:["Windows","macOS"]},{id:"georgia",family:"Georgia",category:"serif",unitsPerEm:2048,ascent:1878,descent:449,lineGap:0,xWidthAvg:918,xHeight:986,capHeight:1419,platforms:["Windows","macOS"]},{id:"courier-new",family:"Courier New",category:"monospace",unitsPerEm:2048,ascent:1705,descent:615,lineGap:0,xWidthAvg:1229,xHeight:866,capHeight:1170,platforms:["Windows","macOS","Linux"]}];function j(e){if(!Number.isFinite(e.unitsPerEm)||e.unitsPerEm<=0)throw new RangeError(`Invalid unitsPerEm for ${e.family}: must be > 0.`);if(!Number.isFinite(e.ascent)||e.ascent<=0)throw new RangeError(`Invalid ascent for ${e.family}: must be > 0.`);if(!Number.isFinite(e.descent)||e.descent<0)throw new RangeError(`Invalid descent for ${e.family}: must be >= 0 (magnitude).`);if(!Number.isFinite(e.lineGap)||e.lineGap<0)throw new RangeError(`Invalid lineGap for ${e.family}: must be >= 0.`);if(!Number.isFinite(e.xWidthAvg)||e.xWidthAvg<=0)throw new RangeError(`Invalid xWidthAvg for ${e.family}: must be > 0.`)}function J(e){const t=Y.find(i=>i.id===e);if(!t)throw new RangeError(`Unknown web font id: "${e}".`);return t}function me(e){const t=H.find(i=>i.id===e);if(!t)throw new RangeError(`Unknown system fallback id: "${e}".`);return t}function pe(e){const t=H.filter(a=>a.category===e.category),i=t.length>0?t:H,o=e.xWidthAvg/e.unitsPerEm,n=(e.ascent+e.descent+e.lineGap)/e.unitsPerEm;let r=i[0],s=Number.POSITIVE_INFINITY;for(const a of i){const c=a.xWidthAvg/a.unitsPerEm,f=(a.ascent+a.descent+a.lineGap)/a.unitsPerEm,d=Math.abs(c-o)/o,u=Math.abs(f-n)/n,g=d*1.5+u;g<s&&(s=g,r=a)}return r}function q(e,t,i){const o=e*.55+t*.85+i*.35;return v(Math.min(.35,o),4)}function ue(e,t,i={}){var V;const o=i.precision??2,n=i.customTargetMetrics?{...e,unitsPerEm:i.customTargetMetrics.unitsPerEm??e.unitsPerEm,ascent:i.customTargetMetrics.ascent??e.ascent,descent:i.customTargetMetrics.descent??e.descent,lineGap:i.customTargetMetrics.lineGap??e.lineGap,xWidthAvg:i.customTargetMetrics.xWidthAvg??e.xWidthAvg,xHeight:i.customTargetMetrics.xHeight??e.xHeight,capHeight:i.customTargetMetrics.capHeight??e.capHeight}:e;j(n),j(t);const r=n.xWidthAvg/n.unitsPerEm,s=t.xWidthAvg/t.unitsPerEm,a=n.ascent/n.unitsPerEm,c=n.descent/n.unitsPerEm,f=n.lineGap/n.unitsPerEm,d=a+c+f,u=t.ascent/t.unitsPerEm,g=t.descent/t.unitsPerEm,l=t.lineGap/t.unitsPerEm,m=u+g+l,b=r/s,w=a/b,$=c/b,p=f/b,x=v(b*100,o),h=v(w*100,o),P=v($*100,o),C=v(p*100,o),S=Math.abs(s-r)/r,F=Math.abs(m-d)/d,L=Math.abs(u-a),M=q(S,F,L),G=x/100,B=G*(h/100),K=G*(P/100),Q=G*(C/100),ee=G*s,te=B+K+Q,z=Math.abs(ee-r)/r,N=Math.abs(te-d)/d,O=Math.abs(B-a),I=q(z,N,O),ie=M>0?v(Math.max(0,(M-I)/M*100),1):100,A=((V=i.fallbackFamilyName)==null?void 0:V.trim())||`${n.family} Fallback`,ae=["@font-face {",`  font-family: "${A}";`,`  src: local("${t.family}");`,`  size-adjust: ${x.toFixed(o)}%;`,`  ascent-override: ${h.toFixed(o)}%;`,`  descent-override: ${P.toFixed(o)}%;`,`  line-gap-override: ${C.toFixed(o)}%;`,"}"].join(`
`),ne=`"${n.family}", "${A}", ${n.category}`;return{target:n,fallback:t,fallbackFamilyName:A,sizeAdjust:b,ascentOverride:w,descentOverride:$,lineGapOverride:p,sizeAdjustPct:x,ascentOverridePct:h,descentOverridePct:P,lineGapOverridePct:C,before:{widthDeltaPct:v(S*100,2),heightDeltaPct:v(F*100,2),baselineShiftPct:v(L*100,2),estimatedCls:M},after:{widthDeltaPct:v(z*100,3),heightDeltaPct:v(N*100,3),baselineShiftPct:v(O*100,3),estimatedCls:I},clsReductionPct:ie,fontFaceCss:ae,fontFamilyStack:ne}}function ge(e,t,i={}){return ue(J(e),me(t),i)}function y(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}async function fe(e){if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const i=document.execCommand("copy");return document.body.removeChild(t),i}catch{return!1}}function he(e,t,i){const o=new Blob([t],{type:i}),n=URL.createObjectURL(o),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function R(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function xe(e,t){const i=["/* Generated by TypeLoom Studio v1.0.0 — Fluid clamp() Scale & Zero-CLS Metrics */",`/* Viewport: ${e.config.minViewportPx}px -> ${e.config.maxViewportPx}px | Ratios: ${e.config.minRatio} -> ${e.config.maxRatio} | Grid: ${e.config.baselineGridPx}px */`,""];t&&i.push(t.fontFaceCss,""),i.push(":root {"),t&&i.push(`  --font-primary: ${t.fontFamilyStack};`),i.push(`  --baseline-grid: ${e.config.baselineGridPx}px;`),i.push("  --measure-body: 65ch;"),i.push("  --measure-heading: 45ch;"),i.push("");for(const o of e.steps)i.push(`  --text-${o.name}: ${o.clampCss};`);i.push("");for(const o of e.steps)i.push(`  --leading-${o.name}: ${o.lineHeightRatio}; /* ${o.lineHeightPx}px (${o.baselineMultiples}x grid) */`);i.push("");for(const o of e.steps)i.push(`  --tracking-${o.name}: ${o.letterSpacingEm}em;`);return i.push("}"),`${i.join(`
`)}
`}function ve(e,t){const i=["/* Generated by TypeLoom Studio v1.0.0 — Tailwind CSS v4 @theme Configuration */",""];if(t&&i.push(t.fontFaceCss,""),i.push("@theme {"),t){const o=t.target.category==="serif"?"--font-serif":t.target.category==="monospace"?"--font-mono":"--font-sans";i.push(`  ${o}: ${t.fontFamilyStack};`),i.push("")}for(const o of e.steps)i.push(`  --text-${o.name}: ${o.clampCss};`),i.push(`  --text-${o.name}--line-height: ${o.lineHeightRatio};`),i.push(`  --text-${o.name}--letter-spacing: ${o.letterSpacingEm}em;`);return i.push(""),i.push(`  --spacing-baseline: ${e.config.baselineGridPx}px;`),i.push("  --container-measure-body: 65ch;"),i.push("  --container-measure-heading: 45ch;"),i.push("}"),`${i.join(`
`)}
`}function be(e,t){const i={},o={},n={},r={},s=t?[t.target.family,t.fallbackFamilyName,t.target.category]:["system-ui","sans-serif"];for(const c of e.steps)i[c.name]={$type:"dimension",$value:`${c.maxRem}rem`,$description:`Fluid CSS clamp() scale step ${c.name} (${c.minPx}px -> ${c.maxPx}px)`,$extensions:{"com.typeloom.fluid":{clamp:c.clampCss,minRem:c.minRem,maxRem:c.maxRem,minPx:c.minPx,maxPx:c.maxPx,slopeVw:c.slopeVw,interceptRem:c.interceptRem,wcag144Status:c.wcag144Status,wcag144Pass:c.wcag144Pass,zoom200Ratio:c.zoom200Ratio,zoom500Ratio:c.zoom500Ratio,measureCh:c.measure}}},o[c.name]={$type:"number",$value:c.lineHeightRatio,$description:`Baseline-snapped line height (${c.lineHeightPx}px = ${c.baselineMultiples} x ${e.config.baselineGridPx}px grid)`},n[c.name]={$type:"dimension",$value:`${c.letterSpacingEm}em`},r[c.name]={$type:"typography",$value:{fontFamily:s,fontSize:`{typography.fontSize.${c.name}}`,fontWeight:c.fontWeight,lineHeight:`{typography.lineHeight.${c.name}}`,letterSpacing:`{typography.letterSpacing.${c.name}}`}};const a={$description:"TypeLoom Studio v1.0.0 W3C Design Tokens (DTCG) Typography Specification",typography:{fontFamily:{primary:{$type:"fontFamily",$value:s}},fontSize:i,lineHeight:o,letterSpacing:n,composite:r},$extensions:{"com.typeloom.meta":{generator:"TypeLoom Studio",version:"1.0.0",viewport:{minPx:e.config.minViewportPx,maxPx:e.config.maxViewportPx},modularRatio:{mobile:e.config.minRatio,desktop:e.config.maxRatio},baselineGridPx:e.config.baselineGridPx,wcag144Summary:e.summary,zeroClsFallback:t?{targetFont:t.target.family,systemFallback:t.fallback.family,fallbackFamilyName:t.fallbackFamilyName,sizeAdjustPct:t.sizeAdjustPct,ascentOverridePct:t.ascentOverridePct,descentOverridePct:t.descentOverridePct,lineGapOverridePct:t.lineGapOverridePct,estimatedClsBefore:t.before.estimatedCls,estimatedClsAfter:t.after.estimatedCls}:null}}};return`${JSON.stringify(a,null,2)}
`}function ye(e,t,i={}){var p,x;const s=t?112:68,a=i.previewViewportPx??e.config.maxViewportPx,c=((p=i.sampleText)==null?void 0:p.trim())||"Sphinx of black quartz, judge my vow 0123456789",f=((x=i.title)==null?void 0:x.trim())||"TypeLoom Studio — Fluid Typography Specimen",d=t?t.fontFamilyStack:"system-ui, -apple-system, sans-serif",u=[...e.steps].reverse();let g=152;const l=[];for(const h of u){const P=Math.min(72,Math.max(12,T(h,a,e.config.rootFontSizePx,1))),C=Math.max(76,Math.round(P*1.35+42)),S=h.wcag144Status==="pass"?"#34d399":h.wcag144Status==="warn"?"#fbbf24":"#f87171",F=h.wcag144Status.toUpperCase(),L=`${h.name}  |  ${h.minPx}px -> ${h.maxPx}px  |  LH ${h.lineHeightRatio} (${h.lineHeightPx}px)  |  Measure ${h.measure.idealCh}ch  |  ${h.clampCss}`,M=g+Math.round(P*1.05)+18;l.push('  <g class="specimen-row">',`    <rect x="48" y="${g}" width="1104" height="${C-12}" rx="10" fill="#111a33" stroke="#243256" stroke-width="1" />`,`    <text x="66" y="${g+20}" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">${R(L)}</text>`,`    <rect x="1074" y="${g+8}" width="62" height="18" rx="9" fill="${S}" fill-opacity="0.18" stroke="${S}" stroke-width="1" />`,`    <text x="1105" y="${g+20}" text-anchor="middle" fill="${S}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700">${R(F)}</text>`,`    <text x="66" y="${M}" fill="#f8fafc" font-family="${R(d)}" font-size="${P.toFixed(2)}" font-weight="${h.fontWeight}" letter-spacing="${h.letterSpacingEm}em">${R(c)}</text>`,"  </g>"),g+=C}const m=g+s,b=`Viewport ${e.config.minViewportPx}px..${e.config.maxViewportPx}px (Preview @ ${a}px) | Ratios ${e.config.minRatio} / ${e.config.maxRatio} | Grid ${e.config.baselineGridPx}px | WCAG 1.4.4: ${e.summary.passCount}/${e.summary.totalSteps} pass`,w=[],$=g+12;if(t){const h=`Zero-CLS @font-face: ${t.target.family} -> ${t.fallback.family} | size-adjust: ${t.sizeAdjustPct.toFixed(2)}% | ascent: ${t.ascentOverridePct.toFixed(2)}% | descent: ${t.descentOverridePct.toFixed(2)}% | line-gap: ${t.lineGapOverridePct.toFixed(2)}%`,P=`Estimated CLS: ${t.before.estimatedCls.toFixed(4)} -> ${t.after.estimatedCls.toFixed(4)} (${t.clsReductionPct}% reduction) | Stack: ${t.fontFamilyStack}`;w.push(`  <rect x="48" y="${$}" width="1104" height="78" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1" />`,`  <text x="66" y="${$+30}" fill="#38bdf8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12.5" font-weight="600">${R(h)}</text>`,`  <text x="66" y="${$+56}" fill="#cbd5e1" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12">${R(P)}</text>`)}else w.push(`  <text x="48" y="${$+30}" fill="#64748b" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12">${R("Generated offline by TypeLoom Studio v1.0.0 — https://amiyaaa.com/typeloom/")}</text>`);return['<?xml version="1.0" encoding="UTF-8"?>',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 ${m}" width="1200" height="${m}" role="img" aria-label="${R(f)}">`,`  <title>${R(f)}</title>`,"  <defs>",'    <linearGradient id="tl-header-grad" x1="0%" y1="0%" x2="100%" y2="0%">','      <stop offset="0%" stop-color="#38bdf8" />','      <stop offset="100%" stop-color="#a78bfa" />',"    </linearGradient>","  </defs>",`  <rect width="1200" height="${m}" fill="#0b1020" />`,'  <rect x="48" y="28" width="1104" height="88" rx="12" fill="#131c36" stroke="#2a3a63" stroke-width="1" />','  <rect x="48" y="28" width="1104" height="4" rx="2" fill="url(#tl-header-grad)" />',`  <text x="68" y="68" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700">${R(f)}</text>`,`  <text x="68" y="96" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12.5">${R(b)}</text>`,...l,...w,"</svg>",""].join(`
`)}const W={css:{label:"CSS Custom Properties",filename:"typeloom-scale.css",mime:"text/css;charset=utf-8",desc:"Standard :root custom properties for fluid font sizes, baseline line-heights, tracking, and Zero-CLS @font-face."},"tailwind-v4":{label:"Tailwind v4 @theme",filename:"typeloom-tailwind-v4.css",mime:"text/css;charset=utf-8",desc:"Native Tailwind CSS v4 @theme tokens (--text-*, --text-*--line-height, --text-*--letter-spacing, --font-*)."},"dtcg-json":{label:"W3C DTCG Tokens JSON",filename:"typeloom-tokens.dtcg.json",mime:"application/json;charset=utf-8",desc:"W3C Design Tokens Community Group format JSON with $type, $value, and fluid WCAG 1.4.4 $extensions."},"svg-specimen":{label:"SVG Type Specimen Sheet",filename:"typeloom-specimen.svg",mime:"image/svg+xml;charset=utf-8",desc:"Standalone XML-escaped SVG poster displaying every scale step, clamp() formula, WCAG badge, and Zero-CLS metrics."}};function we(e,t,i,o,n){var f,d,u;const r=t.includeFallback?o:void 0;let s="";switch(t.format){case"css":s=xe(i,r);break;case"tailwind-v4":s=ve(i,r);break;case"dtcg-json":s=be(i,r);break;case"svg-specimen":s=ye(i,r,{previewViewportPx:t.previewViewportPx,sampleText:t.sampleText});break}const a=W[t.format],c=Object.keys(W).map(g=>`<button type="button" class="pill-btn${t.format===g?" active":""}" data-format="${g}">${y(W[g].label)}</button>`).join("");e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Export Production Tokens &amp; Specimen Sheet</h2>
          <p class="card-subtitle">${y(a.desc)}</p>
        </div>
        <div class="toggle-row">
          <label class="checkbox-label">
            <input id="chk-include-fallback" type="checkbox"${t.includeFallback?" checked":""} />
            Include Zero-CLS @font-face (${y(o.target.family)})
          </label>
          <button type="button" class="btn btn-sm" id="btn-copy-export">Copy Output</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-download-export">Download ${y(a.filename)}</button>
        </div>
      </div>

      <div class="preset-row">
        ${c}
      </div>

      ${t.format==="svg-specimen"?`<div class="svg-preview-frame" aria-label="Live SVG Type Specimen Preview">${s}</div>`:""}

      <pre class="code-block" aria-label="Exported code">${y(s)}</pre>
    </div>
  `,e.querySelectorAll("[data-format]").forEach(g=>{g.addEventListener("click",()=>{const l=g.dataset.format;l&&n.onSelectFormat(l)})}),(f=e.querySelector("#chk-include-fallback"))==null||f.addEventListener("change",g=>{n.onToggleIncludeFallback(g.currentTarget.checked)}),(d=e.querySelector("#btn-copy-export"))==null||d.addEventListener("click",()=>{n.onCopyOutput(s,a.label)}),(u=e.querySelector("#btn-download-export"))==null||u.addEventListener("click",()=>{n.onDownloadOutput(a.filename,s,a.mime)})}function $e(e){const t=e.target.ascent/e.target.unitsPerEm,i=e.target.descent/e.target.unitsPerEm,o=e.target.xWidthAvg/e.target.unitsPerEm,n=e.fallback.ascent/e.fallback.unitsPerEm,r=e.fallback.descent/e.fallback.unitsPerEm,s=e.fallback.xWidthAvg/e.fallback.unitsPerEm,a=e.sizeAdjustPct/100*(e.ascentOverridePct/100),c=e.sizeAdjustPct/100*(e.descentOverridePct/100),f=e.sizeAdjustPct/100*s,d=128,u=92,g=240,l=(m,b,w,$,p,x,h)=>{const P=d-w*u,C=(w+$)*u,S=Math.min(180,Math.max(40,p*g));return`
      <g>
        <text x="${m+90}" y="22" text-anchor="middle" fill="#cbd5e1" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600">${y(b)}</text>
        <rect x="${m+(180-S)/2}" y="${P.toFixed(1)}" width="${S.toFixed(1)}" height="${C.toFixed(1)}" rx="6" fill="${h}" fill-opacity="0.16" stroke="${x}" stroke-width="2" />
        <text x="${m+90}" y="${(d-8).toFixed(1)}" text-anchor="middle" fill="${x}" font-family="system-ui, sans-serif" font-size="38" font-weight="700">Ag</text>
        <text x="${m+90}" y="182" text-anchor="middle" fill="#94a3b8" font-family="ui-monospace, monospace" font-size="10.5">W ${(p*100).toFixed(1)}% | H ${((w+$)*100).toFixed(1)}%</text>
      </g>
    `};return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 198" role="img" aria-label="Font metric alignment comparison">
      <rect width="660" height="198" rx="10" fill="#080d1a" />
      <line x1="20" y1="${d}" x2="640" y2="${d}" stroke="#475569" stroke-dasharray="4 4" stroke-width="1" />
      <text x="26" y="${d-4}" fill="#64748b" font-family="ui-monospace, monospace" font-size="9.5">baseline</text>
      ${l(30,`Target: ${e.target.family}`,t,i,o,"#38bdf8","#38bdf8")}
      ${l(240,`Raw: ${e.fallback.family}`,n,r,s,"#f87171","#f87171")}
      ${l(450,"Adjusted (Zero-CLS)",a,c,f,"#34d399","#34d399")}
    </svg>
  `}function Pe(e,t,i,o){var c,f,d,u,g,l;const n=Y.map(m=>`<option value="${y(m.id)}"${m.id===t.webFontId?" selected":""}>${y(m.family)} (${y(m.category)})</option>`).join(""),r=H.map(m=>{var b;return`<option value="${y(m.id)}"${m.id===t.fallbackId?" selected":""}>${y(m.family)} — ${y(((b=m.platforms)==null?void 0:b.join(", "))??m.category)}</option>`}).join(""),s=`${i.fontFaceCss}

:root {
  --font-primary: ${i.fontFamilyStack};
}`;e.innerHTML=`
    <div class="workspace-grid wide-left">
      <aside class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Font Pair &amp; OpenType Metrics</h2>
            <p class="card-subtitle">10 built-in web fonts &times; 6 OS system fallbacks</p>
          </div>
          <button type="button" class="btn btn-sm" id="btn-auto-fallback">Auto-Match Best</button>
        </div>

        <div class="form-grid">
          <div class="form-field full">
            <label for="select-webfont">Target Web Font</label>
            <select id="select-webfont">${n}</select>
          </div>
          <div class="form-field full">
            <label for="select-fallback">OS System Fallback Font</label>
            <select id="select-fallback">${r}</select>
          </div>
          <div class="form-field full">
            <label for="input-fallback-name">Custom @font-face Family Name</label>
            <input
              id="input-fallback-name"
              type="text"
              placeholder="${y(i.target.family)} Fallback"
              value="${y(t.fallbackFamilyName)}"
            />
          </div>
        </div>

        <p class="card-subtitle" style="margin-top: 12px;">
          ${y(i.target.notes??"")}
        </p>

        <details class="details-box">
          <summary>Custom Target OpenType Metrics (UPM: ${i.target.unitsPerEm})</summary>
          <div class="details-body">
            <div class="form-grid">
              <div class="form-field">
                <label for="metric-upm">unitsPerEm</label>
                <input id="metric-upm" type="number" min="100" max="4096" value="${i.target.unitsPerEm}" />
              </div>
              <div class="form-field">
                <label for="metric-width">xWidthAvg</label>
                <input id="metric-width" type="number" min="50" max="4096" value="${i.target.xWidthAvg}" />
              </div>
              <div class="form-field">
                <label for="metric-ascent">ascent</label>
                <input id="metric-ascent" type="number" min="50" max="4096" value="${i.target.ascent}" />
              </div>
              <div class="form-field">
                <label for="metric-descent">descent (magnitude)</label>
                <input id="metric-descent" type="number" min="0" max="2048" value="${i.target.descent}" />
              </div>
              <div class="form-field">
                <label for="metric-linegap">lineGap</label>
                <input id="metric-linegap" type="number" min="0" max="1000" value="${i.target.lineGap}" />
              </div>
              <div class="form-field" style="justify-content: flex-end;">
                <button type="button" class="btn btn-sm" id="btn-reset-metrics">Reset Metrics</button>
              </div>
            </div>
          </div>
        </details>
      </aside>

      <div>
        <div class="summary-strip">
          <div class="kpi-card">
            <div class="kpi-label">size-adjust</div>
            <div class="kpi-value" style="color: var(--accent)">${i.sizeAdjustPct.toFixed(2)}%</div>
            <div class="kpi-sub">Advance width lock</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">ascent-override</div>
            <div class="kpi-value">${i.ascentOverridePct.toFixed(2)}%</div>
            <div class="kpi-sub">Top line box match</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">descent-override</div>
            <div class="kpi-value">${i.descentOverridePct.toFixed(2)}%</div>
            <div class="kpi-sub">Descender box match</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">line-gap-override</div>
            <div class="kpi-value">${i.lineGapOverridePct.toFixed(2)}%</div>
            <div class="kpi-sub">CLS cut: ${i.clsReductionPct}%</div>
          </div>
        </div>

        <div class="drift-grid">
          <div class="drift-box">
            <div class="card-header" style="margin-bottom: 6px;">
              <h3 class="card-title">Before Override (Raw ${y(i.fallback.family)})</h3>
              <span class="badge badge-fail">CLS ~ ${i.before.estimatedCls.toFixed(4)}</span>
            </div>
            <table class="metric-table">
              <tr><td>Horizontal Advance Drift</td><td>${i.before.widthDeltaPct.toFixed(2)}%</td></tr>
              <tr><td>Line-Box Vertical Drift</td><td>${i.before.heightDeltaPct.toFixed(2)}%</td></tr>
              <tr><td>Baseline Offset Shift</td><td>${i.before.baselineShiftPct.toFixed(2)}%</td></tr>
            </table>
          </div>
          <div class="drift-box after">
            <div class="card-header" style="margin-bottom: 6px;">
              <h3 class="card-title">After Zero-CLS Override</h3>
              <span class="badge badge-pass">CLS ~ ${i.after.estimatedCls.toFixed(4)}</span>
            </div>
            <table class="metric-table">
              <tr><td>Residual Width Drift</td><td>${i.after.widthDeltaPct.toFixed(3)}%</td></tr>
              <tr><td>Residual Line-Box Drift</td><td>${i.after.heightDeltaPct.toFixed(3)}%</td></tr>
              <tr><td>Residual Baseline Shift</td><td>${i.after.baselineShiftPct.toFixed(3)}%</td></tr>
            </table>
          </div>
        </div>

        <div class="card" style="margin-bottom: 16px;">
          <div class="card-header">
            <h3 class="card-title">Line-Box &amp; Horizontal Advance Visualizer</h3>
            <span class="badge badge-pass">Zero-CLS Matched</span>
          </div>
          <div class="svg-preview-frame" style="margin-bottom: 0;">
            ${$e(i)}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Generated CSS @font-face Override</h3>
              <p class="card-subtitle">Drop directly into your global stylesheet before loading web fonts</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-copy-fontface">Copy @font-face CSS</button>
          </div>
          <pre class="code-block">${y(s)}</pre>
        </div>
      </div>
    </div>
  `,(c=e.querySelector("#select-webfont"))==null||c.addEventListener("change",m=>{o.onSelectWebFont(m.currentTarget.value)}),(f=e.querySelector("#select-fallback"))==null||f.addEventListener("change",m=>{o.onSelectFallback(m.currentTarget.value)}),(d=e.querySelector("#btn-auto-fallback"))==null||d.addEventListener("click",()=>{o.onAutoMatchFallback()}),(u=e.querySelector("#input-fallback-name"))==null||u.addEventListener("change",m=>{o.onFallbackNameChange(m.currentTarget.value)});const a=(m,b)=>{const w=e.querySelector(m);w==null||w.addEventListener("change",()=>{const $=Number(w.value);Number.isFinite($)&&o.onCustomMetricsChange({[b]:$})})};a("#metric-upm","unitsPerEm"),a("#metric-width","xWidthAvg"),a("#metric-ascent","ascent"),a("#metric-descent","descent"),a("#metric-linegap","lineGap"),(g=e.querySelector("#btn-reset-metrics"))==null||g.addEventListener("click",()=>{o.onResetCustomMetrics()}),(l=e.querySelector("#btn-copy-fontface"))==null||l.addEventListener("click",()=>{o.onCopyText(s,"@font-face CSS")})}const Se=[375,640,768,1024,1280,1440];function Z(e,t){const i=e.simulate200Zoom?2:1;return[...t.steps].reverse().map(n=>{const r=v(T(n,e.previewViewportPx,t.config.rootFontSizePx,i),2),s=v(r/t.config.rootFontSizePx,3),a=`badge-${n.wcag144Status}`,c=e.showBaselineGrid?`background-size: 100% ${t.config.baselineGridPx}px;`:"";return`
        <article class="specimen-card status-${n.wcag144Status}">
          <div class="specimen-meta">
            <div class="meta-chips">
              <span class="step-tag">${y(n.name)}</span>
              <span>Live: <strong>${r}px</strong> (${s}rem)</span>
              <span>Range: ${n.minPx}px &rarr; ${n.maxPx}px</span>
              <span>LH: ${n.lineHeightRatio} (${n.lineHeightPx}px = ${n.baselineMultiples}&times;${t.config.baselineGridPx}px)</span>
              <span>Measure: ${n.measure.minCh}&ndash;${n.measure.maxCh}ch (ideal ${n.measure.idealCh}ch)</span>
            </div>
            <span class="badge ${a}" title="${y(n.wcagReason)}">
              WCAG 1.4.4 ${n.wcag144Status.toUpperCase()} &middot; 200%:${Math.round(n.zoom200Ratio*100)}%
            </span>
          </div>
          <div
            class="specimen-preview${e.showBaselineGrid?" show-grid":""}"
            style="font-size: ${Math.min(110,r)}px; line-height: ${n.lineHeightRatio}; font-weight: ${n.fontWeight}; letter-spacing: ${n.letterSpacingEm}em; ${c}"
          >${y(e.sampleText||"Sphinx of black quartz, judge my vow")}</div>
          <div class="clamp-row">
            <code class="clamp-code">--text-${y(n.name)}: ${y(n.clampCss)};</code>
            <button type="button" class="btn btn-sm" data-copy-clamp="${y(n.clampCss)}" data-copy-label="--text-${y(n.name)}">Copy clamp()</button>
          </div>
          ${n.wcag144Status!=="pass"?`<div class="wcag-note">${y(n.wcagReason)} Suggested WCAG-safe max: <code>${n.wcagSuggestedMaxRem}rem</code>.</div>`:""}
        </article>
      `}).join("")}function Ce(e,t,i,o){var f,d,u,g,l,m,b,w,$;const n=p=>{const x=D.some(P=>Math.abs(P.value-p)<.001),h=D.map(P=>`<option value="${P.value}"${Math.abs(P.value-p)<.001?" selected":""}>${y(P.name)}</option>`);return x||h.unshift(`<option value="${p}" selected>Custom (${p})</option>`),h.join("")},r=U.map(p=>`<button type="button" class="pill-btn${t.activePresetId===p.id?" active":""}" data-preset="${y(p.id)}" title="${y(p.description)}">${y(p.name)}</button>`).join(""),s=Se.map(p=>`<button type="button" class="pill-btn${t.previewViewportPx===p?" active":""}" data-bp="${p}">${p}px</button>`).join("");e.innerHTML=`
    <div class="preset-row" aria-label="Typography scale presets">
      ${r}
      ${i.summary.failCount>0?`<button type="button" class="btn btn-warn btn-sm" id="btn-autofix-wcag">Auto-Fix WCAG 1.4.4 (${i.summary.failCount} failing)</button>`:""}
    </div>

    <div class="workspace-grid">
      <aside class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Fluid Scale Parameters</h2>
            <p class="card-subtitle">rem-anchored clamp() with independent mobile &amp; desktop ratios</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="input-min-vp">Min Viewport (px)</label>
            <input id="input-min-vp" type="number" min="200" max="1000" step="10" value="${t.config.minViewportPx}" />
          </div>
          <div class="form-field">
            <label for="input-max-vp">Max Viewport (px)</label>
            <input id="input-max-vp" type="number" min="640" max="2560" step="10" value="${t.config.maxViewportPx}" />
          </div>
          <div class="form-field">
            <label for="input-min-base">Mobile Base (px)</label>
            <input id="input-min-base" type="number" min="10" max="32" step="0.5" value="${t.config.minBasePx}" />
          </div>
          <div class="form-field">
            <label for="input-max-base">Desktop Base (px)</label>
            <input id="input-max-base" type="number" min="10" max="40" step="0.5" value="${t.config.maxBasePx}" />
          </div>
          <div class="form-field full">
            <label for="select-min-ratio">Mobile Modular Ratio</label>
            <select id="select-min-ratio">${n(t.config.minRatio)}</select>
          </div>
          <div class="form-field full">
            <label for="select-max-ratio">Desktop Modular Ratio</label>
            <select id="select-max-ratio">${n(t.config.maxRatio)}</select>
          </div>
          <div class="form-field">
            <label for="input-root-px">Root 1rem (px)</label>
            <input id="input-root-px" type="number" min="10" max="24" step="1" value="${t.config.rootFontSizePx}" />
          </div>
          <div class="form-field">
            <label for="select-baseline">Baseline Grid (px)</label>
            <select id="select-baseline">
              <option value="4"${t.config.baselineGridPx===4?" selected":""}>4px grid</option>
              <option value="8"${t.config.baselineGridPx===8?" selected":""}>8px grid</option>
            </select>
          </div>
          <div class="form-field">
            <label for="input-base-lh">Body Line-Height</label>
            <input id="input-base-lh" type="number" min="1.1" max="2.2" step="0.05" value="${t.config.baseLineHeight}" />
          </div>
          <div class="form-field">
            <label for="input-head-lh">Heading Line-Height</label>
            <input id="input-head-lh" type="number" min="1.0" max="1.6" step="0.05" value="${t.config.headingLineHeight}" />
          </div>
          <div class="form-field full">
            <label for="input-sample-text">Specimen Preview Text</label>
            <input id="input-sample-text" type="text" value="${y(t.sampleText)}" />
          </div>
        </div>
      </aside>

      <div>
        <div class="summary-strip">
          <div class="kpi-card">
            <div class="kpi-label">WCAG 1.4.4 Audit</div>
            <div class="kpi-value" style="color: ${i.summary.failCount===0?"var(--pass)":"var(--fail)"}">
              ${i.summary.passCount}/${i.summary.totalSteps} Pass
            </div>
            <div class="kpi-sub">${i.summary.warnCount} warn &middot; ${i.summary.failCount} fail</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Active Viewport</div>
            <div class="kpi-value" id="kpi-live-viewport">${t.previewViewportPx}px</div>
            <div class="kpi-sub">${t.simulate200Zoom?"200% zoom preview active":"100% nominal zoom"}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Baseline Rhythm</div>
            <div class="kpi-value">${i.config.baselineGridPx}px Grid</div>
            <div class="kpi-sub">All line-heights snapped</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Reading Measure</div>
            <div class="kpi-value">45&ndash;75ch</div>
            <div class="kpi-sub">Body ideal: 65ch</div>
          </div>
        </div>

        <div class="viewport-bar">
          <div class="viewport-top">
            <span class="viewport-readout" id="viewport-readout-label">Live Interpolated Viewport: ${t.previewViewportPx}px ${t.simulate200Zoom?"(200% Zoom)":""}</span>
            <div class="toggle-row">
              <label class="checkbox-label">
                <input id="chk-zoom-200" type="checkbox"${t.simulate200Zoom?" checked":""} />
                Simulate 200% Zoom
              </label>
              <label class="checkbox-label">
                <input id="chk-baseline-grid" type="checkbox"${t.showBaselineGrid?" checked":""} />
                Baseline Grid Overlay
              </label>
            </div>
          </div>
          <input
            id="slider-viewport"
            class="range-slider"
            type="range"
            min="320"
            max="1600"
            step="1"
            value="${t.previewViewportPx}"
            aria-label="Preview viewport width in pixels"
          />
          <div class="preset-row" style="margin-bottom: 0;">
            ${s}
          </div>
        </div>

        <div class="specimen-list" id="specimen-list">
          ${Z(t,i)}
        </div>
      </div>
    </div>
  `;const a=()=>{e.querySelectorAll("[data-copy-clamp]").forEach(p=>{p.addEventListener("click",()=>{const x=p.dataset.copyClamp??"",h=p.dataset.copyLabel??"clamp()";o.onCopyText(x,h)})})};a(),e.querySelectorAll("[data-preset]").forEach(p=>{p.addEventListener("click",()=>{const x=p.dataset.preset;x&&o.onSelectPreset(x)})}),(f=e.querySelector("#btn-autofix-wcag"))==null||f.addEventListener("click",()=>{o.onAutoFixWcag()});const c=(p,x)=>{const h=e.querySelector(p);h==null||h.addEventListener("change",()=>{const P=Number(h.value);Number.isFinite(P)&&o.onConfigChange({[x]:P})})};c("#input-min-vp","minViewportPx"),c("#input-max-vp","maxViewportPx"),c("#input-min-base","minBasePx"),c("#input-max-base","maxBasePx"),c("#input-root-px","rootFontSizePx"),c("#input-base-lh","baseLineHeight"),c("#input-head-lh","headingLineHeight"),(d=e.querySelector("#select-min-ratio"))==null||d.addEventListener("change",p=>{const x=Number(p.currentTarget.value);Number.isFinite(x)&&o.onConfigChange({minRatio:x})}),(u=e.querySelector("#select-max-ratio"))==null||u.addEventListener("change",p=>{const x=Number(p.currentTarget.value);Number.isFinite(x)&&o.onConfigChange({maxRatio:x})}),(g=e.querySelector("#select-baseline"))==null||g.addEventListener("change",p=>{const x=Number(p.currentTarget.value);Number.isFinite(x)&&o.onConfigChange({baselineGridPx:x})}),(l=e.querySelector("#input-sample-text"))==null||l.addEventListener("change",p=>{o.onSampleTextChange(p.currentTarget.value)}),(m=e.querySelector("#slider-viewport"))==null||m.addEventListener("input",p=>{const x=Number(p.currentTarget.value),h={...t,previewViewportPx:x},P=e.querySelector("#kpi-live-viewport");P&&(P.textContent=`${x}px`);const C=e.querySelector("#viewport-readout-label");C&&(C.textContent=`Live Interpolated Viewport: ${x}px ${t.simulate200Zoom?"(200% Zoom)":""}`),e.querySelectorAll("[data-bp]").forEach(F=>{F.classList.toggle("active",Number(F.dataset.bp)===x)});const S=e.querySelector("#specimen-list");S&&(S.innerHTML=Z(h,i),a())}),(b=e.querySelector("#slider-viewport"))==null||b.addEventListener("change",p=>{o.onPreviewViewportChange(Number(p.currentTarget.value))}),e.querySelectorAll("[data-bp]").forEach(p=>{p.addEventListener("click",()=>{o.onPreviewViewportChange(Number(p.dataset.bp))})}),(w=e.querySelector("#chk-zoom-200"))==null||w.addEventListener("change",p=>{o.onToggle200Zoom(p.currentTarget.checked)}),($=e.querySelector("#chk-baseline-grid"))==null||$.addEventListener("change",p=>{o.onToggleBaselineGrid(p.currentTarget.checked)})}function Re(){return{activeTab:"scale",scaleConfig:{...E},activePresetId:"saas-product",previewViewportPx:1280,simulate200Zoom:!1,showBaselineGrid:!1,sampleText:"Sphinx of black quartz, judge my vow 0123456789",webFontId:"inter",fallbackId:"arial",fallbackFamilyName:"",customTargetMetrics:{},exportFormat:"css",includeFallbackInExport:!0}}function X(){const e=document.getElementById("panel-scale"),t=document.getElementById("panel-fallback"),i=document.getElementById("panel-export"),o=Array.from(document.querySelectorAll("[data-tab]"));if(!e||!t||!i)return;const n=document.createElement("div");n.className="toast",n.setAttribute("role","status"),n.setAttribute("aria-live","polite"),document.body.appendChild(n);let r;const s=u=>{n.textContent=u,n.classList.add("visible"),window.clearTimeout(r),r=window.setTimeout(()=>{n.classList.remove("visible")},2200)},a=Re(),c=async(u,g)=>{const l=await fe(u);s(l?`Copied ${g} to clipboard`:"Copy failed — please select and copy manually")},f=()=>{o.forEach(u=>{const g=u.dataset.tab===a.activeTab;u.classList.toggle("active",g),u.setAttribute("aria-selected",String(g))}),e.hidden=a.activeTab!=="scale",e.classList.toggle("active",a.activeTab==="scale"),t.hidden=a.activeTab!=="fallback",t.classList.toggle("active",a.activeTab==="fallback"),i.hidden=a.activeTab!=="export",i.classList.toggle("active",a.activeTab==="export")},d=()=>{f();const u=le(a.scaleConfig),g=ge(a.webFontId,a.fallbackId,{fallbackFamilyName:a.fallbackFamilyName||void 0,customTargetMetrics:a.customTargetMetrics});a.activeTab==="scale"?Ce(e,{config:a.scaleConfig,activePresetId:a.activePresetId,previewViewportPx:a.previewViewportPx,simulate200Zoom:a.simulate200Zoom,showBaselineGrid:a.showBaselineGrid,sampleText:a.sampleText},u,{onSelectPreset:l=>{const m=U.find(b=>b.id===l);m&&(a.activePresetId=l,a.scaleConfig={...E,...m.config},d())},onConfigChange:l=>{const m={...a.scaleConfig,...l};if(m.maxViewportPx<=m.minViewportPx){s("Max viewport must be greater than min viewport");return}if(m.minBasePx<=0||m.maxBasePx<=0||m.rootFontSizePx<=0){s("Font sizes must be positive numbers");return}a.activePresetId="custom",a.scaleConfig=m,d()},onAutoFixWcag:()=>{a.scaleConfig=de(a.scaleConfig),a.activePresetId="custom",s(`Adjusted desktop ratio to ${a.scaleConfig.maxRatio} for WCAG 1.4.4 pass`),d()},onPreviewViewportChange:l=>{a.previewViewportPx=l,d()},onToggle200Zoom:l=>{a.simulate200Zoom=l,d()},onToggleBaselineGrid:l=>{a.showBaselineGrid=l,d()},onSampleTextChange:l=>{a.sampleText=l,d()},onCopyText:(l,m)=>{c(l,m)}}):a.activeTab==="fallback"?Pe(t,{webFontId:a.webFontId,fallbackId:a.fallbackId,fallbackFamilyName:a.fallbackFamilyName},g,{onSelectWebFont:l=>{a.webFontId=l,a.customTargetMetrics={},d()},onSelectFallback:l=>{a.fallbackId=l,d()},onAutoMatchFallback:()=>{const l=J(a.webFontId),m=pe(l);a.fallbackId=m.id,s(`Matched ${l.family} with ${m.family}`),d()},onFallbackNameChange:l=>{a.fallbackFamilyName=l.trim(),d()},onCustomMetricsChange:l=>{a.customTargetMetrics={...a.customTargetMetrics,...l},d()},onResetCustomMetrics:()=>{a.customTargetMetrics={},s("Reset to built-in OpenType font metrics"),d()},onCopyText:(l,m)=>{c(l,m)}}):we(i,{format:a.exportFormat,includeFallback:a.includeFallbackInExport,previewViewportPx:a.previewViewportPx,sampleText:a.sampleText},u,g,{onSelectFormat:l=>{a.exportFormat=l,d()},onToggleIncludeFallback:l=>{a.includeFallbackInExport=l,d()},onCopyOutput:(l,m)=>{c(l,m)},onDownloadOutput:(l,m,b)=>{he(l,m,b),s(`Downloaded ${l}`)}})};o.forEach(u=>{u.addEventListener("click",()=>{const g=u.dataset.tab;g&&g!==a.activeTab&&(a.activeTab=g,d())})}),d()}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",X):X());
