(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const oe={"json-nested":{label:"JSON (Nested)",extension:"json",mime:"application/json"},"json-flat":{label:"JSON (Flat)",extension:"json",mime:"application/json"},yaml:{label:"YAML",extension:"yaml",mime:"text/yaml"},po:{label:"GNU Gettext (.po)",extension:"po",mime:"text/x-gettext-translation"},"android-xml":{label:"Android strings.xml",extension:"xml",mime:"application/xml"},"apple-strings":{label:"Apple .strings",extension:"strings",mime:"text/plain"}};function H(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function Ae(t,e="",n={}){for(const[a,s]of Object.entries(t)){const r=e?`${e}.${a}`:a;H(s)?Object.keys(s).length===0?n[r]="":Ae(s,r,n):Array.isArray(s)?s.forEach((c,o)=>{const d=`${r}.${o}`;H(c)?Ae(c,d,n):n[d]=c==null?"":String(c)}):n[r]=s==null?"":String(s)}return n}function Be(t){const e={};for(const[n,a]of Object.entries(t)){const s=n.split(".");let r=e,c=!1;for(let o=0;o<s.length-1;o+=1){const d=s[o],f=r[d];if(f===void 0){const b={};r[d]=b,r=b}else if(H(f))r=f;else{const b=s.slice(o).join(".");r[b]=a,c=!0;break}}if(!c){const o=s[s.length-1],d=r[o];H(d)?e[n]=a:r[o]=a}}return e}function nt(t){const e=t.replace(/^\uFEFF/,"").trim();if(!e)return"json-nested";if(e.startsWith("{"))try{const n=JSON.parse(e);if(H(n))return Object.values(n).some(s=>H(s)||Array.isArray(s))?"json-nested":"json-flat"}catch{}return/^<\?xml\b|<resources\b|<string\s+name\s*=/i.test(e)?"android-xml":/^\s*(?:msgctxt|msgid)\s+"/m.test(e)&&/^\s*msgstr(?:\[\d+\])?\s+"/m.test(e)?"po":/^\s*"(?:[^"\\]|\\.)+"\s*=\s*"(?:[^"\\]|\\.)*"\s*;/m.test(e)?"apple-strings":"yaml"}function st(t){const e=t.replace(/^\uFEFF/,"").trim();if(!e)return{format:"json-nested",entries:{},keyOrder:[],warnings:[],metadata:{}};let n;try{n=JSON.parse(e)}catch(r){const c=r instanceof Error?r.message:String(r);throw new Error(`Invalid JSON locale syntax: ${c}`)}if(!H(n))throw new Error("JSON locale root must be an object.");const a=Object.values(n).some(r=>H(r)||Array.isArray(r)),s=Ae(n);return{format:a?"json-nested":"json-flat",entries:s,keyOrder:Object.keys(s),warnings:[],metadata:{}}}function je(t,e){const n=e?Be(t):t;return`${JSON.stringify(n,null,2)}
`}function pe(t){let e="";for(let n=0;n<t.length;n+=1){const a=t[n];if(a!=="\\"||n+1>=t.length){e+=a;continue}const s=t[n+1];switch(n+=1,s){case"n":e+=`
`;break;case"r":e+="\r";break;case"t":e+="	";break;case'"':e+='"';break;case"\\":e+="\\";break;case"/":e+="/";break;case"0":e+="\0";break;case"u":case"U":{const r=t.slice(n+1,n+5);/^[0-9a-fA-F]{4}$/.test(r)?(e+=String.fromCharCode(parseInt(r,16)),n+=4):e+=`\\${s}`;break}default:e+=s;break}}return e}function ee(t){let e="";for(let n=0;n<t.length;n+=1){const a=t[n];switch(a){case"\\":e+="\\\\";break;case'"':e+='\\"';break;case`
`:e+="\\n";break;case"\r":e+="\\r";break;case"	":e+="\\t";break;default:e+=a;break}}return e}function at(t){let e=!1,n=!1;for(let a=0;a<t.length;a+=1){const s=t[a];if(s==="'"&&!n)e=!e;else if(s==='"'&&!e)(a===0||t[a-1]!=="\\")&&(n=!n);else if(s==="#"&&!e&&!n&&(a===0||/\s/.test(t[a-1])))return t.slice(0,a).trimEnd()}return t.trimEnd()}function rt(t){let e=!1,n=!1;for(let a=0;a<t.length;a+=1){const s=t[a];if(s==="'"&&!n){if(e&&t[a+1]==="'"){a+=1;continue}e=!e}else if(s==='"'&&!e)s==='"'&&(a===0||t[a-1]!=="\\")&&(n=!n);else if(s===":"&&!e&&!n){const r=t[a+1];if(r===void 0||r===" "||r==="	")return a}}return-1}function ot(t){const e=at(t.trim());return e?e.startsWith('"')&&e.endsWith('"')&&e.length>=2?pe(e.slice(1,-1)):e.startsWith("'")&&e.endsWith("'")&&e.length>=2?e.slice(1,-1).replace(/''/g,"'"):e==="null"||e==="~"?"":e:""}function ct(t){const e=t.trim();return e.startsWith('"')&&e.endsWith('"')&&e.length>=2?pe(e.slice(1,-1)):e.startsWith("'")&&e.endsWith("'")&&e.length>=2?e.slice(1,-1).replace(/''/g,"'"):e}function it(t){var c,o;const n=t.replace(/^\uFEFF/,"").split(/\r?\n/),a={},s=[],r=[];for(let d=0;d<n.length;d+=1){const f=n[d],b=f.trim();if(!b||b.startsWith("#")||b==="---"||b==="...")continue;const y=f.match(/^(\s*)/),i=y?y[1].replace(/\t/g,"  ").length:0,x=f.slice(y?y[1].length:0),u=rt(x);if(u===-1){s.push(`YAML line ${d+1}: ignored non-mapping line "${b.slice(0,40)}"`);continue}const h=ct(x.slice(0,u)),m=x.slice(u+1).trim();for(;r.length>0&&r[r.length-1].indent>=i;)r.pop();const C=r.length>0?`${r.map(v=>v.key).join(".")}.${h}`:h;if(/^[|>][+-]?$/.test(m)){const v=m.startsWith(">"),E=m.endsWith("-")?"strip":m.endsWith("+")?"keep":"clip",S=[];let I=null,w=d+1;for(;w<n.length;){const N=n[w];if(N.trim()===""){S.push(""),w+=1;continue}const _=(((c=N.match(/^(\s*)/))==null?void 0:c[1])??"").replace(/\t/g,"  ").length;if(_<=i)break;I===null&&(I=_),S.push(N.slice(Math.min(I,N.length))),w+=1}for(d=w-1;S.length>0&&S[S.length-1]===""&&E!=="keep";)S.pop();let P=v?S.join(" "):S.join(`
`);E==="clip"&&S.length>0&&(P+=`
`),a[C]=P;continue}if(m===""||m.startsWith("#")){let v=null;for(let E=d+1;E<n.length;E+=1){const S=n[E].trim();if(!(!S||S.startsWith("#"))){v=(((o=n[E].match(/^(\s*)/))==null?void 0:o[1])??"").replace(/\t/g,"  ").length;break}}v!==null&&v>i?r.push({indent:i,key:h}):a[C]="";continue}if(m==="{}"){a[C]="";continue}a[C]=ot(m)}return{format:"yaml",entries:a,keyOrder:Object.keys(a),warnings:s,metadata:{}}}const Ve=/^(?:true|false|yes|no|on|off|null|~|[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)$/i;function lt(t){return!t||Ve.test(t)||/[\s:#{}[\]&*!|>'"%@`?,\n\r\t]/.test(t)||/^[-.]/.test(t)?`"${ee(t)}"`:t}function dt(t){return t===""||/^\s|\s$/.test(t)||Ve.test(t)||/[\n\r\t:#{}[\]&*!|>'"%@`?\\]/.test(t)||/^[-?]/.test(t)?`"${ee(t)}"`:t}function He(t,e,n){const a="  ".repeat(e);for(const[s,r]of Object.entries(t)){const c=lt(s);H(r)?Object.keys(r).length===0?n.push(`${a}${c}: ""`):(n.push(`${a}${c}:`),He(r,e+1,n)):n.push(`${a}${c}: ${dt(String(r??""))}`)}}function ut(t){const e=Be(t),n=[];return He(e,0,n),n.length>0?`${n.join(`
`)}
`:""}function de(t){const e=t.trim();return e.startsWith('"')&&e.endsWith('"')&&e.length>=2?pe(e.slice(1,-1)):e}function pt(t){const n=t.replace(/^\uFEFF/,"").split(/\r?\n/),a={},s={},r=[];let c=null,o=null,d=null,f=null;const b=()=>{if(o===null)return;const y=d??"";if(o===""&&!c)for(const i of y.split(/\r?\n/)){const x=i.indexOf(":");if(x>0){const u=i.slice(0,x).trim(),h=i.slice(x+1).trim();s[u]=h}}else{const i=c?`${c}::${o}`:o;a[i]=y}c=null,o=null,d=null,f=null};for(let y=0;y<n.length;y+=1){const i=n[y].trim();if(!i){b();continue}if(!i.startsWith("#")){if(i.startsWith("msgctxt ")){o!==null&&b(),c=de(i.slice(8)),f="msgctxt";continue}if(i.startsWith("msgid_plural ")){f="plural";continue}if(i.startsWith("msgid ")){o!==null&&b(),o=de(i.slice(6)),f="msgid";continue}if(i.startsWith("msgstr[")){const x=i.match(/^msgstr\[(\d+)\]\s+(.*)$/);x&&(x[1]==="0"?(d=de(x[2]),f="msgstr"):f="plural");continue}if(i.startsWith("msgstr ")){d=de(i.slice(7)),f="msgstr";continue}if(i.startsWith('"')&&i.endsWith('"')){const x=de(i);f==="msgctxt"?c=(c??"")+x:f==="msgid"?o=(o??"")+x:f==="msgstr"&&(d=(d??"")+x);continue}r.push(`PO line ${y+1}: unrecognized directive "${i.slice(0,40)}"`)}}return b(),{format:"po",entries:a,keyOrder:Object.keys(a),warnings:r,metadata:s}}function fe(t,e){if(!e.includes(`
`))return`${t} "${ee(e)}"`;const n=e.split(`
`),a=[];for(let s=0;s<n.length;s+=1){const c=s===n.length-1?n[s]:`${n[s]}
`;c.length>0&&a.push(`"${ee(c)}"`)}return a.length<=1?`${t} ${a[0]??'""'}`:`${t} ""
${a.join(`
`)}`}function gt(t,e){const n=(e==null?void 0:e.locale)??"en",a=[['msgid ""','msgstr ""',`"Language: ${ee(n)}\\n"`,'"MIME-Version: 1.0\\n"','"Content-Type: text/plain; charset=UTF-8\\n"','"Content-Transfer-Encoding: 8bit\\n"'].join(`
`)];for(const[s,r]of Object.entries(t)){const c=s.indexOf("::"),o=[];c>0?(o.push(fe("msgctxt",s.slice(0,c))),o.push(fe("msgid",s.slice(c+2)))):o.push(fe("msgid",s)),o.push(fe("msgstr",r)),a.push(o.join(`
`))}return`${a.join(`

`)}
`}function Te(t){return t.replace(/&#x([0-9a-fA-F]+);/g,(e,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&#(\d+);/g,(e,n)=>String.fromCodePoint(parseInt(n,10))).replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&")}function Ke(t){let e=t;e.length>=2&&e.startsWith('"')&&e.endsWith('"')&&!e.endsWith('\\"')&&(e=e.slice(1,-1));let n="";for(let a=0;a<e.length;a+=1){const s=e[a];if(s!=="\\"||a+1>=e.length){n+=s;continue}const r=e[a+1];switch(a+=1,r){case"'":n+="'";break;case'"':n+='"';break;case"n":n+=`
`;break;case"r":n+="\r";break;case"t":n+="	";break;case"\\":n+="\\";break;case"@":n+="@";break;case"?":n+="?";break;case"u":{const c=e.slice(a+1,a+5);/^[0-9a-fA-F]{4}$/.test(c)?(n+=String.fromCharCode(parseInt(c,16)),a+=4):n+="\\u";break}default:n+=r;break}}return n}function mt(t){const e=/<!\[CDATA\[([\s\S]*?)\]\]>/g;let n="",a=0,s=e.exec(t);for(;s!==null;)s.index>a&&(n+=Ke(Te(t.slice(a,s.index)))),n+=s[1],a=s.index+s[0].length,s=e.exec(t);return a<t.length&&(n+=Ke(Te(t.slice(a)))),n}function ht(t){const n=t.replace(/^\uFEFF/,"").replace(/<!--[\s\S]*?-->/g,""),a={},s=[];/<resources\b/i.test(n)||s.push("Android XML missing <resources> wrapper element.");const r=/<string\b([^>]*)>([\s\S]*?)<\/string>/g;let c=r.exec(n);for(;c!==null;){const o=c[1],d=c[2],f=o.match(/\bname\s*=\s*(?:"([^"]*)"|'([^']*)')/);if(!f)s.push("Skipped <string> element without a name attribute.");else{const b=Te(f[1]??f[2]??"");a[b]=mt(d)}c=r.exec(n)}return{format:"android-xml",entries:a,keyOrder:Object.keys(a),warnings:s,metadata:{}}}function ft(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function yt(t){let e="";for(let n=0;n<t.length;n+=1){const a=t[n];if(n===0&&(a==="@"||a==="?")){e+=`\\${a}`;continue}switch(a){case"\\":e+="\\\\";break;case`
`:e+="\\n";break;case"\r":e+="\\r";break;case"	":e+="\\t";break;case"'":e+="\\'";break;case'"':e+='\\"';break;case"&":e+="&amp;";break;case"<":e+="&lt;";break;case">":e+="&gt;";break;default:e+=a;break}}return e}function vt(t,e){const n=['<?xml version="1.0" encoding="utf-8"?>',"<resources>"];for(const[a,s]of Object.entries(t)){const r=e!=null&&e.androidSanitizeKeys?a.replace(/[^A-Za-z0-9_]/g,"_"):a;n.push(`    <string name="${ft(r)}">${yt(s)}</string>`)}return n.push("</resources>"),`${n.join(`
`)}
`}function bt(t){const e=t.replace(/^\uFEFF/,""),n={},a=[];let s=0;const r=()=>{for(;s<e.length;){if(/\s/.test(e[s])){s+=1;continue}if(e[s]==="/"&&e[s+1]==="*"){const o=e.indexOf("*/",s+2);o===-1?(a.push("Unterminated /* comment in .strings file."),s=e.length):s=o+2;continue}if(e[s]==="/"&&e[s+1]==="/"){const o=e.indexOf(`
`,s+2);s=o===-1?e.length:o+1;continue}break}},c=()=>{if(r(),s>=e.length)return null;if(e[s]==='"'){s+=1;let d="";for(;s<e.length;){const f=e[s];if(f==="\\"&&s+1<e.length){d+=f+e[s+1],s+=2;continue}if(f==='"')return s+=1,pe(d);d+=f,s+=1}return a.push("Unterminated quoted string in .strings file."),pe(d)}const o=s;for(;s<e.length&&/[A-Za-z0-9_.-]/.test(e[s]);)s+=1;return s>o?e.slice(o,s):null};for(;s<e.length&&(r(),!(s>=e.length));){const o=c();if(o===null){a.push(`Unexpected character "${e[s]}" at index ${s} in .strings file.`),s+=1;continue}if(r(),e[s]!=="="){a.push(`Expected '=' after key "${o}" in .strings file.`);continue}s+=1;const d=c();if(d===null){a.push(`Missing value for key "${o}" in .strings file.`);continue}r(),e[s]===";"?s+=1:a.push(`Missing ';' after entry "${o}" in .strings file.`),n[o]=d}return{format:"apple-strings",entries:n,keyOrder:Object.keys(n),warnings:a,metadata:{}}}function xt(t,e){const n=[];(e==null?void 0:e.includeHeaderComment)!==!1&&n.push("/* Generated by I18nLoom v1.0.0 */");for(const[a,s]of Object.entries(t))n.push(`"${ee(a)}" = "${ee(s)}";`);return`${n.join(`
`)}
`}function be(t,e){switch(e??nt(t)){case"json-nested":case"json-flat":{const a=st(t);return{...a,format:e??a.format}}case"yaml":return it(t);case"po":return pt(t);case"android-xml":return ht(t);case"apple-strings":return bt(t)}}function Ie(t,e,n){switch(e){case"json-nested":return je(t,!0);case"json-flat":return je(t,!1);case"yaml":return ut(t);case"po":return gt(t,n);case"android-xml":return vt(t,n);case"apple-strings":return xt(t,n)}}function $t(t,e,n,a){const s=be(t,n),r=Ie(s.entries,e,a);return{sourceFormat:s.format,targetFormat:e,output:r,entryCount:s.keyOrder.length,warnings:s.warnings}}const kt=new Set(["zero","one","two","few","many","other"]),Ct=/^=\d+(?:\.\d+)?$/,St=/^[A-Za-z_][A-Za-z0-9_.-]*$|^\d+$/,Et=new Set(["number","date","time"]);function ge(t){let e=0;const n=t.length,a=[],s=(u,h,m,C=1,v="error")=>{a.push({code:u,severity:v,message:h,position:m,length:Math.max(1,C)})},r=()=>{for(;e<n&&/\s/.test(t[e]);)e+=1},c=()=>{const u=e;for(;e<n&&!/[\s,{}]/.test(t[e]);)e+=1;return{text:t.slice(u,e),start:u}},o=()=>{let u=1;for(;e<n&&u>0;){const h=t[e];h==="{"?u+=1:h==="}"&&(u-=1),e+=1}},d=(u,h)=>{const m=[];let C=e,v="";const E=()=>{v.length>0&&(m.push({type:"literal",value:v,start:C,end:e}),v="")};for(;e<n;){const S=t[e];if(S==="}"){if(h)return E(),m;E(),s("UNBALANCED_CLOSE_BRACE",`Unexpected closing brace '}' at position ${e}.`,e,1),e+=1,C=e;continue}if(S==="#"&&u){E(),m.push({type:"pound",start:e,end:e+1}),e+=1,C=e;continue}if(S==="'"){const I=t[e+1];if(I==="'"){v.length===0&&(C=e),v+="'",e+=2;continue}if(I==="{"||I==="}"||u&&I==="#"){for(v.length===0&&(C=e),e+=1;e<n;)if(t[e]==="'")if(t[e+1]==="'")v+="'",e+=2;else{e+=1;break}else v+=t[e],e+=1;continue}v.length===0&&(C=e),v+="'",e+=1;continue}if(S==="{"){E();const I=b(u);I&&m.push(I),C=e;continue}v.length===0&&(C=e),v+=S,e+=1}return E(),m},f=(u,h,m,C)=>{let v=0;const E={},S=[],I=new Set;if(r(),(u==="plural"||u==="selectordinal")&&t.slice(e,e+7)==="offset:"){const w=e;e+=7;const P=c();/^\d+$/.test(P.text)?v=parseInt(P.text,10):s("INVALID_OFFSET",`Invalid plural offset "${P.text}" in argument "${h}"; expected a non-negative integer.`,w,7+P.text.length),r()}for(;e<n&&t[e]!=="}"&&(r(),!(e>=n||t[e]==="}"));){const w=c();if(!w.text){s("UNEXPECTED_TOKEN",`Unexpected character "${t[e]}" inside ${u} "${h}".`,e,1),e+=1;continue}if((u==="plural"||u==="selectordinal")&&!kt.has(w.text)&&!Ct.test(w.text)&&s("INVALID_PLURAL_KEYWORD",`Illegal ${u} selector "${w.text}" in "${h}". Expected zero, one, two, few, many, other, or =<number>.`,w.start,w.text.length),I.has(w.text)?s("DUPLICATE_BRANCH",`Duplicate ${u} branch "${w.text}" in "${h}".`,w.start,w.text.length):(I.add(w.text),S.push(w.text)),r(),e>=n||t[e]!=="{"){for(s("EXPECTED_BRANCH_BODY",`Expected '{' to open branch "${w.text}" in ${u} "${h}".`,e,1);e<n&&t[e]!=="{"&&t[e]!=="}";)e+=1;if(e>=n||t[e]==="}")break}const P=e;e+=1;const N=d(u==="plural"||u==="selectordinal"?!0:C,!0);e>=n||t[e]!=="}"?s("UNCLOSED_BRANCH",`Unclosed branch "${w.text}" in ${u} "${h}".`,P,1):e+=1,E[w.text]=N,r()}return e>=n||t[e]!=="}"?s("UNBALANCED_OPEN_BRACE",`Unclosed ${u} argument "${h}" starting at position ${m}.`,m,1):e+=1,S.length===0?s("MISSING_OPTIONS",`${u} argument "${h}" must define at least an "other" branch.`,m,Math.max(1,e-m)):I.has("other")||s("MISSING_OTHER_BRANCH",`${u} argument "${h}" is missing the mandatory "other" branch.`,m,Math.max(1,e-m)),u==="select"?{type:"select",name:h,options:E,optionKeys:S,start:m,end:e}:{type:u,name:h,offset:v,options:E,optionKeys:S,start:m,end:e}},b=u=>{const h=e;if(e+=1,r(),e>=n)return s("UNBALANCED_OPEN_BRACE",`Unclosed '{' at position ${h}.`,h,1),null;if(t[e]==="}")return s("EMPTY_PLACEHOLDER",`Empty placeholder '{}' at position ${h}.`,h,2),e+=1,null;const m=c();if(!m.text||!St.test(m.text))return s("INVALID_ARGUMENT_NAME",`Invalid placeholder name "${m.text||t[e]}" at position ${m.start}.`,m.start,Math.max(1,m.text.length)),o(),null;if(r(),e>=n)return s("UNBALANCED_OPEN_BRACE",`Unclosed placeholder "{${m.text}" starting at position ${h}.`,h,e-h),null;if(t[e]==="}")return e+=1,{type:"argument",name:m.text,start:h,end:e};if(t[e]!==",")return s("UNEXPECTED_TOKEN",`Expected ',' or '}' after placeholder name "${m.text}" at position ${e}.`,e,1),o(),null;e+=1,r();const C=c(),v=C.text;if(Et.has(v)){r();let E;if(e<n&&t[e]===","){e+=1,r();const S=e;for(;e<n&&t[e]!=="}"&&t[e]!=="{";)e+=1;E=t.slice(S,e).trim(),E||s("UNEXPECTED_TOKEN",`Empty format style for ${v} placeholder "${m.text}".`,S,1)}return e>=n||t[e]!=="}"?(s("UNBALANCED_OPEN_BRACE",`Unclosed ${v} placeholder "${m.text}" starting at position ${h}.`,h,e-h),null):(e+=1,{type:v,name:m.text,style:E,start:h,end:e})}return v==="plural"||v==="selectordinal"||v==="select"?(r(),e>=n||t[e]!==","?(s("MISSING_OPTIONS",`Expected ',' followed by branches for ${v} "${m.text}".`,e,1),o(),null):(e+=1,f(v,m.text,h,u))):(s("UNKNOWN_ARGUMENT_TYPE",`Unknown ICU argument type "${v||"(empty)"}" in placeholder "${m.text}".`,C.start,Math.max(1,C.text.length)),o(),null)},y=d(!1,!1),i=wt(y);return{valid:!a.some(u=>u.severity==="error"),ast:y,diagnostics:a,placeholders:i}}function wt(t){const e=new Map,n=(s,r,c,o)=>{const d=e.get(s);if(!d)e.set(s,{name:s,kind:r,...c?{style:c}:{},...o?{selectOptions:[...o]}:{},count:1});else if(d.count+=1,d.kind==="simple"&&r!=="simple"&&(d.kind=r),o){const f=new Set([...d.selectOptions??[],...o]);d.selectOptions=Array.from(f)}},a=s=>{for(const r of s)switch(r.type){case"argument":n(r.name,"simple");break;case"number":case"date":case"time":n(r.name,r.type,r.style);break;case"plural":case"selectordinal":n(r.name,r.type);for(const c of r.optionKeys)a(r.options[c]??[]);break;case"select":{const c=r.optionKeys.filter(o=>o!=="other");n(r.name,"select",void 0,c);for(const o of r.optionKeys)a(r.options[o]??[]);break}}};return a(t),Array.from(e.values())}function Lt(t,e){const n=ge(t),a=ge(e),s=new Map(n.placeholders.map(b=>[b.name,b])),r=new Map(a.placeholders.map(b=>[b.name,b])),c=[],o=[],d=[];for(const[b,y]of s.entries()){const i=r.get(b);i?y.kind!==i.kind&&d.push({name:b,sourceKind:y.kind,targetKind:i.kind}):c.push(y)}for(const[b,y]of r.entries())s.has(b)||o.push(y);return{valid:n.valid&&a.valid&&c.length===0&&o.length===0&&d.length===0,missing:c,extra:o,typeMismatches:d,sourceDiagnostics:n.diagnostics,targetDiagnostics:a.diagnostics}}const At=new Set(["de","fr","es","it","pt","nl","ru","pl","fi","el","hu"]),Tt=new Set(["ja","zh","ko"]),It={badge:14,nav:18,button:22,heading:44,body:null};function Oe(t){return t.trim().toLowerCase().split(/[-_]/)[0]??""}function Ot(t){const e=Oe(t);return At.has(e)?{ratio:1.35,profile:"expansion"}:Tt.has(e)?{ratio:.65,profile:"cjk-contraction"}:{ratio:1,profile:"neutral"}}function Re(t){const e=Me(t);let n=0;for(const a of e){const s=a.codePointAt(0)??0,r=s>=4352&&s<=4607||s>=11904&&s<=40959||s>=44032&&s<=55215||s>=63744&&s<=64255||s>=65040&&s<=65135||s>=65281&&s<=65376||s>=65504&&s<=65510;n+=r?1.7:1}return Math.round(n*10)/10}function Me(t){return t.replace(/<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*)?\/?>/g,"").replace(/\s+/g," ").trim()}function Mt(t){return/(?:^|[._-])(?:badge|pill|chip|tag|status)(?:$|[._-])/i.test(t)?"badge":/(?:^|[._-])(?:nav|tab|menu|sidebar|breadcrumb)(?:$|[._-])/i.test(t)?"nav":/(?:^|[._-])(?:btn|button|cta|submit|action|pay|save|cancel|confirm)(?:$|[._-])/i.test(t)?"button":/(?:^|[._-])(?:title|heading|header|headline)(?:$|[._-])/i.test(t)?"heading":"body"}function ze(t){const e=[],n=/<(\/?)([A-Za-z][A-Za-z0-9-]*)(?:\s+[^<>]*?)?(\/?)>/g;let a=n.exec(t);for(;a!==null;){const s=a[1]==="/",r=a[2].toLowerCase(),c=a[3]==="/";e.push(s?`/${r}`:c?`${r}/`:r),a=n.exec(t)}return e.sort()}function Ue(t){const e=[],n=/%(?:\d+\$)?[-+#0 ]*(?:\d+)?(?:\.\d+)?[sdifuxXeEgGoc@]/g;let a=n.exec(t);for(;a!==null;)e.push(a[0]),a=n.exec(t);const s=/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g;for(a=s.exec(t);a!==null;)e.push(`{{${a[1]}}}`),a=s.exec(t);return e.sort()}function Pt(t){const e=t.trim();return e.length<3||/^https?:\/\/\S+$/i.test(e)||/^[\d\s.,:%$€¥£+\-/#]+$/.test(e)||/^\{[A-Za-z0-9_.-]+\}$/.test(e)?!1:/[A-Za-z]/.test(e)}function Nt(t,e,n){const a=Object.keys(e),s=new Set(a),r=[];let c=1;const o=()=>`ISS-${String(c++).padStart(4,"0")}`;for(const y of a){const i=e[y];if(!/\{\{\s*[A-Za-z0-9_.-]+\s*\}\}/.test(i)){const x=ge(i);for(const u of x.diagnostics)r.push({id:o(),locale:t,key:y,category:"icu-syntax",severity:u.severity,message:`Source ICU ${u.code}: ${u.message}`,sourceValue:i})}}const d=[];for(const y of n){const{locale:i,entries:x}=y,u=[],h=[],m=[],C=[],v=[],E=[],S=Ot(i);let I=0,w=0,P=0,N=0,_=0;for(const $ of a){const L=e[$];if(!Object.prototype.hasOwnProperty.call(x,$)){h.push($),u.push({id:o(),locale:i,key:$,category:"missing",severity:"error",message:`Missing translation key "${$}" in locale "${i}".`,sourceValue:L});continue}I+=1;const O=x[$];if(L.trim().length>0&&O.trim().length===0){C.push($),u.push({id:o(),locale:i,key:$,category:"empty",severity:"error",message:`Empty translation value for key "${$}" in locale "${i}".`,sourceValue:L,targetValue:O});continue}if(w+=1,Oe(i)!==Oe(t)&&O===L&&Pt(L)&&(v.push($),u.push({id:o(),locale:i,key:$,category:"untranslated",severity:"warning",message:`Value for "${$}" in "${i}" is identical to source "${t}" (possibly untranslated).`,sourceValue:L,targetValue:O})),!(/\{\{\s*[A-Za-z0-9_.-]+\s*\}\}/.test(L)||/\{\{\s*[A-Za-z0-9_.-]+\s*\}\}/.test(O))){const F=Lt(L,O);for(const A of F.targetDiagnostics)u.push({id:o(),locale:i,key:$,category:"icu-syntax",severity:A.severity,message:`ICU ${A.code} in "${i}": ${A.message}`,sourceValue:L,targetValue:O});for(const A of F.missing)u.push({id:o(),locale:i,key:$,category:"placeholder-mismatch",severity:"error",message:`Missing placeholder "{${A.name}}" (${A.kind}) in "${i}".`,sourceValue:L,targetValue:O});for(const A of F.extra)u.push({id:o(),locale:i,key:$,category:"placeholder-mismatch",severity:"error",message:`Unexpected extra placeholder "{${A.name}}" (${A.kind}) in "${i}".`,sourceValue:L,targetValue:O});for(const A of F.typeMismatches)u.push({id:o(),locale:i,key:$,category:"placeholder-mismatch",severity:"error",message:`Placeholder "{${A.name}}" type mismatch: source uses "${A.sourceKind}", "${i}" uses "${A.targetKind}".`,sourceValue:L,targetValue:O})}const q=Ue(L),ne=Ue(O);q.join("|")!==ne.join("|")&&u.push({id:o(),locale:i,key:$,category:"placeholder-mismatch",severity:"error",message:`Format token mismatch in "${i}": source [${q.join(", ")||"none"}] vs target [${ne.join(", ")||"none"}].`,sourceValue:L,targetValue:O});const me=ze(L),he=ze(O);me.join("|")!==he.join("|")&&u.push({id:o(),locale:i,key:$,category:"html-mismatch",severity:"error",message:`HTML tag mismatch in "${i}": source <${me.join(", ")||"none"}> vs target <${he.join(", ")||"none"}>.`,sourceValue:L,targetValue:O});const W=Me(L),se=Me(O);if(W.length>0&&se.length>0){const F=Re(L),A=Re(O),j=Math.round(se.length/W.length*100)/100,K=Math.round(A/Math.max(1,F)*100)/100,Y=Mt($),B=It[Y];P+=j,N+=K,_+=1;let Z="low",R="Within safe UI bounds.";B!==null&&A>B?(Z="high",R=`${Y.toUpperCase()} width ${A} cols exceeds ${B}-col truncation budget (${j}x chars).`):K>=1.5&&W.length>=6?(Z="high",R=`Severe string expansion (${K}x visual width vs ${t}).`):B!==null&&A>B*.85?(Z="medium",R=`${Y.toUpperCase()} approaching ${B}-col limit (${A} cols).`):(j>=1.35||K>=1.35)&&W.length>=4?(Z="medium",R=`String expanded ${Math.max(j,K)}x over ${t} (>= 1.35x threshold).`):S.profile==="cjk-contraction"&&j<=.75&&(R=`CJK contraction (${j}x chars, ${K}x visual width).`),E.push({locale:i,key:$,slot:Y,slotLimit:B,sourceLength:W.length,targetLength:se.length,sourceVisualWidth:F,targetVisualWidth:A,charRatio:j,visualRatio:K,risk:Z,reason:R}),Z==="high"&&u.push({id:o(),locale:i,key:$,category:"overflow-risk",severity:"warning",message:`UI truncation risk (${Y}): ${R}`,sourceValue:L,targetValue:O})}}for(const $ of Object.keys(x))s.has($)||(m.push($),u.push({id:o(),locale:i,key:$,category:"orphan",severity:"warning",message:`Orphan key "${$}" exists in "${i}" but not in source "${t}".`,targetValue:x[$]}));const ke=a.length===0?100:Math.round(w/a.length*1e3)/10,Ce=u.filter($=>$.severity==="error").length,Se=u.filter($=>$.severity==="warning").length,te=E.filter($=>$.risk==="high").length,ce=E.filter($=>$.risk==="medium").length;d.push({locale:i,sourceKeyCount:a.length,presentKeyCount:I,nonEmptyCount:w,missingKeys:h,orphanKeys:m,emptyKeys:C,untranslatedKeys:v,coveragePct:ke,errorCount:Ce,warningCount:Se,expectedExpansionBaseline:S.ratio,averageCharRatio:_>0?Math.round(P/_*100)/100:1,averageVisualRatio:_>0?Math.round(N/_*100)/100:1,contractionProfile:S.profile,highOverflowCount:te,mediumOverflowCount:ce,issues:u,expansionRisks:E})}const f=[...r,...d.flatMap(y=>y.issues)],b=d.length===0?100:Math.round(d.reduce((y,i)=>y+i.coveragePct,0)/d.length*10)/10;return{sourceLocale:t,sourceKeyCount:a.length,sourceDiagnosticsCount:r.length,sourceIssues:r,locales:d,allIssues:f,averageCoveragePct:b,totalErrors:f.filter(y=>y.severity==="error").length,totalWarnings:f.filter(y=>y.severity==="warning").length,totalHighOverflowRisks:d.reduce((y,i)=>y+i.highOverflowCount,0)}}function re(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function De(t){return t>=95?"#34d399":t>=75?"#fbbf24":"#f87171"}function _t(t){const n=Math.max(1,t.locales.length),a=660,s=Math.max(170,58+n*36+22),r=Math.max(0,Math.min(100,t.averageCoveragePct)),c=48,o=Math.round(2*Math.PI*c*100)/100,d=Math.round(o*(1-r/100)*100)/100,f=De(r),b=`Localization Coverage Gauge (${t.sourceLocale}, ${r}% average)`,y=t.locales.map((x,u)=>{const h=46+u*36,m=250,C=Math.round(Math.max(0,Math.min(100,x.coveragePct))/100*m),v=De(x.coveragePct),E=re(x.locale),S=re(`${x.coveragePct}% (${x.nonEmptyCount}/${x.sourceKeyCount}) · ${x.errorCount}E/${x.warningCount}W`);return[`  <g transform="translate(188, ${h})">`,`    <text x="0" y="13" fill="#edf2ff" font-family="system-ui, sans-serif" font-size="13" font-weight="600">${E}</text>`,`    <rect x="74" y="2" width="${m}" height="14" rx="7" fill="#1e293b" />`,`    <rect x="74" y="2" width="${C}" height="14" rx="7" fill="${v}" />`,`    <text x="334" y="13" fill="#cbd5e1" font-family="ui-monospace, monospace" font-size="11">${S}</text>`,"  </g>"].join(`
`)}).join(`
`),i=t.locales.length===0?'  <text x="200" y="96" fill="#9aa9c6" font-family="system-ui, sans-serif" font-size="13">No target locales configured.</text>':y;return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${s}" width="100%" role="img" aria-label="${re(b)}">`,`  <title>${re(b)}</title>`,`  <rect x="1" y="1" width="${a-2}" height="${s-2}" rx="12" fill="#0f172a" stroke="#263451" stroke-width="1.5" />`,`  <text x="20" y="27" fill="#9aa9c6" font-family="system-ui, sans-serif" font-size="12" font-weight="600">SOURCE: ${re(t.sourceLocale.toUpperCase())} (${t.sourceKeyCount} KEYS)</text>`,`  <g transform="translate(88, ${Math.round(s/2+8)})">`,`    <circle cx="0" cy="0" r="${c}" fill="none" stroke="#1e293b" stroke-width="11" />`,`    <circle cx="0" cy="0" r="${c}" fill="none" stroke="${f}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${o}" stroke-dashoffset="${d}" transform="rotate(-90)" />`,`    <text x="0" y="4" text-anchor="middle" fill="#edf2ff" font-family="system-ui, sans-serif" font-size="20" font-weight="700">${re(`${r}%`)}</text>`,'    <text x="0" y="22" text-anchor="middle" fill="#9aa9c6" font-family="system-ui, sans-serif" font-size="10">AVG COVERAGE</text>',"  </g>",i,"</svg>"].join(`
`)}const Ft={a:"å",b:"ƀ",c:"ç",d:"ð",e:"ë",f:"ƒ",g:"ğ",h:"ĥ",i:"î",j:"ĵ",k:"ķ",l:"ĺ",m:"ɱ",n:"ñ",o:"ö",p:"þ",q:"ɋ",r:"ŕ",s:"š",t:"ŧ",u:"ü",v:"ṽ",w:"ŵ",x:"ẋ",y:"ÿ",z:"ž",A:"Å",B:"Ɓ",C:"Ç",D:"Ð",E:"Ë",F:"Ƒ",G:"Ğ",H:"Ĥ",I:"Î",J:"Ĵ",K:"Ķ",L:"Ĺ",M:"Ɱ",N:"Ñ",O:"Ö",P:"Þ",Q:"Ɋ",R:"Ŕ",S:"Š",T:"Ŧ",U:"Ü",V:"Ṽ",W:"Ŵ",X:"Ẋ",Y:"Ÿ",Z:"Ž"},qe="åëîöü~";function Pe(t,e){const n=/(<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*?)?\/?>|&(?:#x[0-9a-fA-F]+|#\d+|[A-Za-z][A-Za-z0-9]+);|\{\{\s*[A-Za-z0-9_.-]+\s*\}\}|%(?:\d+\$)?[-+#0 ]*(?:\d+)?(?:\.\d+)?[sdifuxXeEgGoc@%]|\\[nrt'"\\])/g;let a="",s=0,r=n.exec(t);const c=o=>{if(!e)return o;let d="";for(let f=0;f<o.length;f+=1){const b=o[f];d+=Ft[b]??b}return d};for(;r!==null;)r.index>s&&(a+=c(t.slice(s,r.index))),a+=r[0],s=r.index+r[0].length,r=n.exec(t);return s<t.length&&(a+=c(t.slice(s))),a}function Ne(t,e){let n="";for(const a of t)switch(a.type){case"literal":n+=Pe(a.value,e);break;case"argument":n+=`{${a.name}}`;break;case"number":case"date":case"time":n+=a.style?`{${a.name}, ${a.type}, ${a.style}}`:`{${a.name}, ${a.type}}`;break;case"pound":n+="#";break;case"plural":case"selectordinal":{const s=a.offset>0?`offset:${a.offset} `:"",r=a.optionKeys.map(c=>`${c} {${Ne(a.options[c]??[],e)}}`).join(" ");n+=`{${a.name}, ${a.type}, ${s}${r}}`;break}case"select":{const s=a.optionKeys.map(r=>`${r} {${Ne(a.options[r]??[],e)}}`).join(" ");n+=`{${a.name}, select, ${s}}`;break}}return n}function jt(t){if(t<=0)return"";let e="";for(let n=0;n<t;n+=1)e+=qe[n%qe.length];return e}function Kt(t,e){if(!t)return"";const n=Math.max(0,Math.min(100,(e==null?void 0:e.expansionPercent)??35)),a=(e==null?void 0:e.brackets)??!0,s=(e==null?void 0:e.accentLatin)??!0,r=[],c=t.replace(/\{\{\s*[A-Za-z0-9_.-]+\s*\}\}/g,h=>{const m=r.length;return r.push(h),`${m}`}),o=h=>h.replace(/\uE000(\d+)\uE001/g,(m,C)=>r[Number(C)]??""),d=ge(c);let f;if(d.valid)f=o(Ne(d.ast,s));else{const h=/(\{\{\s*[A-Za-z0-9_.-]+\s*\}\}|\{[A-Za-z0-9_.-]+\}|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*?)?\/?>|%(?:\d+\$)?[-+#0 ]*(?:\d+)?(?:\.\d+)?[sdifuxXeEgGoc@%])/g;let m="",C=0,v=h.exec(t);for(;v!==null;)v.index>C&&(m+=Pe(t.slice(C,v.index),s)),m+=v[0],C=v.index+v[0].length,v=h.exec(t);C<t.length&&(m+=Pe(t.slice(C),s)),f=m}const b=t.replace(/<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*?)?\/?>/g,"").replace(/\{\{\s*[A-Za-z0-9_.-]+\s*\}\}/g,"").length,y=Math.ceil(b*(n/100)),x=Math.max(0,y-(a?6:0)),u=x>0?` ${jt(x)}`:"";return a?`[${f}${u} !!!]`:`${f}${u}`}function Rt(t,e){const n={};for(const[a,s]of Object.entries(t))n[a]=Kt(s,e);return n}function xe(t){return t.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r")}function zt(t){return/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(t)?t:`'${xe(t)}'`}function Ut(t){switch(t.kind){case"plural":case"selectordinal":case"number":return"number";case"date":case"time":return"Date | number | string";case"select":return t.selectOptions&&t.selectOptions.length>0?`${t.selectOptions.map(n=>`'${xe(n)}'`).join(" | ")} | (string & {})`:"string";case"simple":default:return"string | number"}}function Dt(t){const e=new Map,n=/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g;let a=n.exec(t);for(;a!==null;){const c=a[1];e.has(c)||e.set(c,{name:c,kind:"simple",count:1}),a=n.exec(t)}const s=t.replace(/\{\{\s*[A-Za-z0-9_.-]+\s*\}\}/g,""),r=ge(s);for(const c of r.placeholders)e.set(c.name,c);return Array.from(e.values()).sort((c,o)=>c.name.localeCompare(o.name))}function qt(t,e){var d,f,b;const n=((d=e==null?void 0:e.typeName)==null?void 0:d.trim())||"I18nKey",a=((f=e==null?void 0:e.paramsMapName)==null?void 0:f.trim())||"I18nParamsMap",s=(e==null?void 0:e.includeHelper)??!0,r=((b=e==null?void 0:e.localeName)==null?void 0:b.trim())||"en",c=Object.keys(t).sort((y,i)=>y.localeCompare(i)),o=[`// Generated by I18nLoom v1.0.0 — Source locale: ${r} (${c.length} keys)`,"// Do not edit manually; regenerate from your canonical localization catalog.",""];if(c.length===0)o.push(`export type ${n} = never;`),o.push(""),o.push(`export interface ${a} {}`);else{o.push(`export type ${n} =`),c.forEach((y,i)=>{const x=i===c.length-1?";":"";o.push(`  | '${xe(y)}'${x}`)}),o.push(""),o.push(`export interface ${a} {`);for(const y of c){const i=Dt(t[y]),x=`'${xe(y)}'`;if(i.length===0)o.push(`  ${x}: Record<string, never>;`);else{const u=i.map(h=>`${zt(h.name)}: ${Ut(h)}`).join("; ");o.push(`  ${x}: { ${u} };`)}}o.push("}")}return o.push(""),o.push("export type KeysWithoutParams = {",`  [K in ${n}]: keyof ${a}[K] extends never ? K : never;`,`}[${n}];`),o.push(""),o.push(`export type KeysWithParams = Exclude<${n}, KeysWithoutParams>;`),o.push(""),o.push("export interface TranslateFn {","  <K extends KeysWithoutParams>(key: K): string;",`  <K extends KeysWithParams>(key: K, params: ${a}[K]): string;`,"}"),s&&(o.push(""),o.push(`export function createTranslator(catalog: Record<${n}, string>): TranslateFn {`,"  const translate = (key: string, params?: Record<string, unknown>): string => {","    const template = catalog[key as "+n+"] ?? key;","    if (!params) return template;","    return template.replace(/\\{([A-Za-z0-9_.-]+)\\}/g, (token, name: string) =>","      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : token,","    );","  };","  return translate as TranslateFn;","}")),`${o.join(`
`)}
`}function Wt(t){return t.replace(/\|/g,"\\|").replace(/\r?\n/g," ")}function Bt(t){const e=["# I18nLoom Localization Gap Report","",`- **Source Locale**: \`${t.sourceLocale}\` (${t.sourceKeyCount} canonical keys)`,`- **Average Coverage**: **${t.averageCoveragePct}%**`,`- **Total Errors**: ${t.totalErrors} | **Total Warnings**: ${t.totalWarnings} | **High UI Overflow Risks**: ${t.totalHighOverflowRisks}`,"","## Locale Summary","","| Locale | Translated | Coverage | Missing | Orphan | Errors | Warnings | Avg Char Ratio | Profile | High Overflow |","| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: |"];for(const n of t.locales)e.push(`| \`${Wt(n.locale)}\` | ${n.nonEmptyCount}/${n.sourceKeyCount} | ${n.coveragePct}% | ${n.missingKeys.length} | ${n.orphanKeys.length} | ${n.errorCount} | ${n.warningCount} | ${n.averageCharRatio}x | ${n.contractionProfile} | ${n.highOverflowCount} |`);if(t.sourceIssues.length>0){e.push("",`## Source Locale Issues (\`${t.sourceLocale}\`)`,"");for(const n of t.sourceIssues)e.push(`- **[${n.severity.toUpperCase()}]** \`${n.key}\` (${n.category}): ${n.message}`)}for(const n of t.locales){if(e.push("",`## Locale \`${n.locale}\` (${n.coveragePct}% coverage)`,""),n.missingKeys.length>0){e.push(`### Missing Keys (${n.missingKeys.length})`,"");for(const s of n.missingKeys)e.push(`- [ ] \`${s}\``);e.push("")}if(n.orphanKeys.length>0){e.push(`### Orphan / Extra Keys (${n.orphanKeys.length})`,"");for(const s of n.orphanKeys)e.push(`- \`${s}\``);e.push("")}const a=n.issues.filter(s=>s.category!=="missing"&&s.category!=="orphan");if(a.length>0){e.push(`### Quality, ICU & Overflow Findings (${a.length})`,"");for(const s of a)e.push(`- **[${s.severity.toUpperCase()}]** \`${s.key}\` (\`${s.category}\`): ${s.message}`);e.push("")}n.issues.length===0&&e.push("No issues detected — locale is 100% aligned with source.","")}return`${e.join(`
`).trimEnd()}
`}const $e=[{id:"saas-checkout",name:"SaaS Checkout (JSON Nested)",description:"Multi-locale SaaS checkout catalog (en / zh-TW / de / ja) featuring ICU plurals, select branches, missing keys, orphan keys, placeholder mismatch, HTML mismatch, and German UI button overflow.",source:{locale:"en",format:"json-nested",content:JSON.stringify({nav:{billing:"Billing",invoices:"Invoices"},badge:{trial:"14-day trial"},checkout:{title:"Complete your upgrade",summary:"{count, plural, =0 {No seats selected} one {# seat selected} other {# seats selected}}",planLabel:"{plan, select, pro {Pro Workspace} team {Team Workspace} other {Starter Workspace}}",totalDue:"Total due today: {total, number, currency}",receiptNote:"Receipt will be sent to <strong>{email}</strong>.",couponHint:"Have a promo code? Enter it before confirming.",cta:{pay:"Pay now",cancel:"Cancel"}}},null,2)},targets:[{locale:"zh-TW",format:"json-nested",content:JSON.stringify({nav:{billing:"帳務管理",invoices:"發票紀錄"},badge:{trial:"14 天試用"},checkout:{title:"完成方案升級",summary:"{count, plural, =0 {尚未選取席次} one {已選取 # 個席次} other {已選取 # 個席次}}",planLabel:"{plan, select, pro {專業工作區} team {團隊工作區} other {入門工作區}}",totalDue:"今日應付總額：{total, number, currency}",receiptNote:"收據將寄送至 <strong>{email}</strong>。",couponHint:"Have a promo code? Enter it before confirming.",legacyBanner:"舊版促銷活動已結束",cta:{pay:"立即付款"}}},null,2)},{locale:"de",format:"json-nested",content:JSON.stringify({nav:{billing:"Abrechnungsverwaltung",invoices:"Rechnungen"},badge:{trial:"14-tägige Testversion"},checkout:{title:"Schließen Sie Ihr Abonnement-Upgrade ab",summary:"{count, plural, =0 {Keine Lizenzen ausgewählt} one {# Lizenz ausgewählt}}",planLabel:"{plan, select, pro {Pro-Arbeitsbereich} team {Team-Arbeitsbereich} other {Starter-Arbeitsbereich}}",totalDue:"Heute fälliger Gesamtbetrag: {amount}",receiptNote:"Die Quittung wird an <strong>{email}</strong> gesendet.",couponHint:"Haben Sie einen Gutscheincode? Geben Sie ihn vor der Bestätigung ein.",cta:{pay:"Zahlungspflichtig bestellen und aktivieren",cancel:"Abbrechen"}}},null,2)},{locale:"ja",format:"json-nested",content:JSON.stringify({nav:{billing:"請求管理",invoices:"請求書"},badge:{trial:"14日間トライアル"},checkout:{title:"アップグレードを完了",summary:"{count, plural, =0 {シート未選択} other {# シート選択中}}",planLabel:"{plan, select, pro {Pro ワークスペース} team {Team ワークスペース} other {Starter ワークスペース}}",totalDue:"本日のお支払い合計: {total, number, currency}",receiptNote:"領収書は <b>{email}</b> 宛に送信されます。",couponHint:"",cta:{pay:"今すぐ支払う"}}},null,2)}]},{id:"mobile-android",name:"Mobile App (Android strings.xml)",description:"Android strings.xml catalog (en / es / zh-TW) showcasing XML escaping, apostrophe escaping (\\'), positional printf tokens (%1$s), and missing keys.",source:{locale:"en",format:"android-xml",content:`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_title">Loom Notes &amp; Sync</string>
    <string name="nav_inbox">Inbox</string>
    <string name="btn_sync">Sync now</string>
    <string name="welcome_user">Welcome back, %1$s! You\\'ve got {count, plural, one {# new note} other {# new notes}}.</string>
    <string name="offline_hint">Changes stay on-device until you\\'re back online.</string>
    <string name="status_synced">Up to date</string>
</resources>
`},targets:[{locale:"es",format:"android-xml",content:`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_title">Loom Notas &amp; Sincronización</string>
    <string name="nav_inbox">Bandeja de entrada principal</string>
    <string name="btn_sync">Sincronizar dispositivos ahora</string>
    <string name="welcome_user">¡Bienvenido de nuevo, %s! Tienes {count, plural, one {# nota nueva} other {# notas nuevas}}.</string>
    <string name="status_synced">Actualizado</string>
</resources>
`},{locale:"zh-TW",format:"android-xml",content:`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_title">Loom 筆記與同步</string>
    <string name="nav_inbox">收件匣</string>
    <string name="btn_sync">立即同步</string>
    <string name="welcome_user">歡迎回來，%1$s！您有 {count, plural, one {# 則新筆記} other {# 則新筆記}}。</string>
    <string name="offline_hint">變更會保留在裝置上，直到恢復連線。</string>
    <string name="status_synced">已是最新</string>
    <string name="legacy_debug_tip">開發者除錯模式</string>
</resources>
`}]},{id:"cli-gettext",name:"Developer CLI (GNU Gettext .po)",description:"CLI GNU Gettext .po catalog (en / fr / ja) with msgctxt contexts, multiline entries, ICU syntax check, and untranslated/empty msgstr detection.",source:{locale:"en",format:"po",content:`msgid ""
msgstr ""
"Language: en\\n"
"MIME-Version: 1.0\\n"
"Content-Type: text/plain; charset=UTF-8\\n"

msgctxt "cli.header"
msgid "banner"
msgstr ""
"I18nLoom CLI v1.0\\n"
"Scanning workspace catalogs..."

msgid "cli.files_checked"
msgstr "Checked {files, plural, =0 {no files} one {# file} other {# files}} in {ms, number}ms."

msgid "cli.btn_apply"
msgstr "Apply fixes"

msgid "cli.done"
msgstr "All catalogs passed validation."
`},targets:[{locale:"fr",format:"po",content:`msgid ""
msgstr ""
"Language: fr\\n"
"MIME-Version: 1.0\\n"
"Content-Type: text/plain; charset=UTF-8\\n"

msgctxt "cli.header"
msgid "banner"
msgstr ""
"I18nLoom CLI v1.0\\n"
"Analyse des catalogues de l'espace de travail..."

msgid "cli.files_checked"
msgstr "{files, plural, =0 {Aucun fichier} one {# fichier} other {# fichiers}} vérifiés en {ms, number}ms."

msgid "cli.btn_apply"
msgstr "Appliquer toutes les corrections automatiques"

msgid "cli.done"
msgstr "All catalogs passed validation."
`},{locale:"ja",format:"po",content:`msgid ""
msgstr ""
"Language: ja\\n"
"MIME-Version: 1.0\\n"
"Content-Type: text/plain; charset=UTF-8\\n"

msgctxt "cli.header"
msgid "banner"
msgstr ""
"I18nLoom CLI v1.0\\n"
"ワークスペースのカタログをスキャン中..."

msgid "cli.files_checked"
msgstr "{files, plural, bogus {# ファイル} other {# ファイル}} を {ms, number}ms で検証しました。"

msgid "cli.btn_apply"
msgstr ""
`}]}];function Vt(t){return $e.find(e=>e.id===t)??$e[0]}const Ht=["json-nested","json-flat","yaml","po","android-xml","apple-strings"];function ue(t=!1){return(t?'<option value="auto">Auto-detect format</option>':"")+Ht.map(n=>`<option value="${n}">${oe[n].label}</option>`).join("")}function ye(t,e,n="text/plain;charset=utf-8"){const a=new Blob([e],{type:n}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=t,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(s)}async function ve(t){var e;if(typeof navigator<"u"&&((e=navigator.clipboard)!=null&&e.writeText))try{return await navigator.clipboard.writeText(t),!0}catch{return!1}return!1}function Zt(){const t=$e[0];return{activeTab:"auditor",activePresetId:t.id,sourceLocale:t.source.locale,sourceFormat:t.source.format,sourceContent:t.source.content,targets:t.targets.map(e=>({...e})),selectedTargetIndex:0,issueFilter:"all",lastReport:null,lastMarkdown:"",converterSourceFormat:"auto",converterTargetFormat:"yaml",converterInput:t.source.content,converterAndroidSanitize:!1,pseudoExpansion:35,pseudoBrackets:!0,pseudoAccent:!0,pseudoFormat:"json-nested",tsTypeName:"I18nKey",tsParamsName:"I18nParamsMap",tsIncludeHelper:!0}}function Gt(t){const e=Zt();t.innerHTML=`
    <div class="studio-shell">
      <header class="studio-header">
        <div class="brand-group">
          <img class="brand-logo" src="./icon.svg" alt="I18nLoom icon" width="42" height="42" />
          <div>
            <div class="brand-title-row">
              <h1>I18nLoom</h1>
              <span class="pill pill-indigo">v1.0.0</span>
              <span class="pill pill-accent">100% Offline</span>
            </div>
            <p class="brand-subtitle">Localization Diff, ICU MessageFormat Validator, 5-Format Converter &amp; TypeScript Codegen Studio</p>
          </div>
        </div>
        <div class="header-actions">
          <a class="privacy-link" href="./privacy.html">Privacy Policy</a>
        </div>
      </header>

      <div class="toolbar-row">
        <div class="preset-bar" id="preset-bar" aria-label="Sample presets">
          <span class="preset-label">Presets:</span>
        </div>

        <nav class="tab-bar" role="tablist" aria-label="Studio modules">
          <button type="button" class="tab-btn" id="tab-btn-auditor" role="tab" aria-selected="true" aria-controls="panel-auditor" data-tab="auditor">
            1. Locale Diff &amp; ICU Auditor
          </button>
          <button type="button" class="tab-btn" id="tab-btn-converter" role="tab" aria-selected="false" aria-controls="panel-converter" data-tab="converter">
            2. Format Converter
          </button>
          <button type="button" class="tab-btn" id="tab-btn-codegen" role="tab" aria-selected="false" aria-controls="panel-codegen" data-tab="codegen">
            3. Pseudo-Locale &amp; TS Codegen
          </button>
        </nav>
      </div>

      <div id="studio-status" class="status-bar" role="status" aria-live="polite"></div>

      <!-- TAB 1: LOCALE DIFF & ICU AUDITOR -->
      <section id="panel-auditor" class="tab-panel" role="tabpanel" aria-labelledby="tab-btn-auditor">
        <div class="two-col">
          <div class="card">
            <div class="card-header">
              <h2>Source Catalog</h2>
              <div class="control-inline">
                <label class="field-label">
                  Locale
                  <input id="source-locale" type="text" value="" style="width: 78px;" aria-label="Source locale code" />
                </label>
                <select id="source-format" aria-label="Source locale format">
                  ${ue(!1)}
                </select>
              </div>
            </div>
            <textarea id="source-content" class="code-area" spellcheck="false" aria-label="Source locale content"></textarea>
          </div>

          <div class="card">
            <div class="card-header">
              <h2>Target Locales</h2>
              <div class="control-inline">
                <input id="new-locale-input" type="text" placeholder="e.g. fr-CA" style="width: 96px;" aria-label="New target locale code" />
                <button type="button" class="btn btn-sm" id="add-locale-btn">+ Add Locale</button>
                <select id="target-format" aria-label="Selected target format">
                  ${ue(!1)}
                </select>
              </div>
            </div>
            <div class="target-tabs" id="target-tabs"></div>
            <textarea id="target-content" class="code-area" spellcheck="false" aria-label="Selected target locale content"></textarea>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2>Audit Summary &amp; Coverage Gauge</h2>
            <div class="control-inline">
              <button type="button" class="btn btn-primary" id="run-audit-btn">Run Audit</button>
              <button type="button" class="btn" id="copy-md-btn">Copy Markdown Report</button>
              <button type="button" class="btn" id="download-md-btn">Download .md</button>
            </div>
          </div>

          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-label">Source Keys</div>
              <div class="kpi-value" id="kpi-source-keys">0</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Avg Coverage</div>
              <div class="kpi-value kpi-ok" id="kpi-avg-coverage">0%</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Errors</div>
              <div class="kpi-value kpi-danger" id="kpi-errors">0</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Warnings</div>
              <div class="kpi-value kpi-warn" id="kpi-warnings">0</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">High UI Overflow</div>
              <div class="kpi-value kpi-warn" id="kpi-overflow">0</div>
            </div>
          </div>

          <div class="svg-host" id="svg-gauge-host"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2>Findings &amp; ICU Diagnostics</h2>
            <div class="control-inline">
              <label class="field-label">
                Filter
                <select id="issue-filter" aria-label="Filter audit findings">
                  <option value="all">All Issues</option>
                  <option value="error">Errors Only</option>
                  <option value="warning">Warnings Only</option>
                  <option value="missing">Missing Keys</option>
                  <option value="orphan">Orphan Keys</option>
                  <option value="empty">Empty Strings</option>
                  <option value="untranslated">Untranslated</option>
                  <option value="icu-syntax">ICU Syntax</option>
                  <option value="placeholder-mismatch">Placeholder Mismatch</option>
                  <option value="html-mismatch">HTML Tag Mismatch</option>
                  <option value="overflow-risk">UI Overflow Risk</option>
                </select>
              </label>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Locale</th>
                  <th>Severity</th>
                  <th>Category</th>
                  <th>Key</th>
                  <th>Diagnostic</th>
                </tr>
              </thead>
              <tbody id="issues-tbody"></tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2>UI String Expansion &amp; Truncation Risk Matrix</h2>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Locale</th>
                  <th>Key</th>
                  <th>Slot</th>
                  <th>Source &rarr; Target</th>
                  <th>Char / Visual Ratio</th>
                  <th>Risk</th>
                  <th>Assessment</th>
                </tr>
              </thead>
              <tbody id="overflow-tbody"></tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2>Markdown Translation Gap Report</h2>
          </div>
          <textarea id="markdown-report-output" class="code-area" readonly aria-label="Markdown translation gap report"></textarea>
        </div>
      </section>

      <!-- TAB 2: FORMAT CONVERTER -->
      <section id="panel-converter" class="tab-panel" role="tabpanel" aria-labelledby="tab-btn-converter" hidden>
        <div class="card">
          <div class="card-header">
            <h2>5-Format Bidirectional Locale Converter</h2>
            <div class="control-inline">
              <button type="button" class="btn btn-sm" id="conv-sync-source-btn">Load Active Source</button>
              <button type="button" class="btn btn-primary btn-sm" id="conv-run-btn">Convert Now</button>
            </div>
          </div>
          <div class="two-col">
            <div>
              <div class="card-header">
                <h3>Input Catalog</h3>
                <div class="control-inline">
                  <select id="conv-source-format" aria-label="Converter input format">
                    ${ue(!0)}
                  </select>
                  <span class="pill" id="conv-detected-pill">Detected: —</span>
                </div>
              </div>
              <textarea id="conv-input" class="code-area code-area-lg" spellcheck="false" aria-label="Converter input"></textarea>
            </div>

            <div>
              <div class="card-header">
                <h3>Converted Output</h3>
                <div class="control-inline">
                  <select id="conv-target-format" aria-label="Converter target format">
                    ${ue(!1)}
                  </select>
                  <span class="pill pill-accent" id="conv-count-pill">0 keys</span>
                </div>
              </div>
              <textarea id="conv-output" class="code-area code-area-lg" readonly aria-label="Converter output"></textarea>
              <div class="control-inline" style="margin-top: 0.65rem; justify-content: space-between;">
                <label class="field-label">
                  <input type="checkbox" id="conv-android-sanitize" />
                  Sanitize Android key names (replace dots with underscores)
                </label>
                <div class="control-inline">
                  <button type="button" class="btn btn-sm" id="conv-copy-btn">Copy Output</button>
                  <button type="button" class="btn btn-sm" id="conv-download-btn">Download</button>
                </div>
              </div>
              <div id="conv-warnings" class="warning-box" hidden></div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 3: PSEUDO-LOCALE & TS CODEGEN -->
      <section id="panel-codegen" class="tab-panel" role="tabpanel" aria-labelledby="tab-btn-codegen" hidden>
        <div class="two-col">
          <div class="card">
            <div class="card-header">
              <h2>Deterministic Pseudo-Locale Generator</h2>
              <span class="pill pill-accent" id="pseudo-stats-pill">+35% target</span>
            </div>
            <div class="control-inline" style="margin-bottom: 0.75rem;">
              <label class="field-label">
                Expansion: <strong id="pseudo-expansion-label">35%</strong>
                <input id="pseudo-expansion" type="range" min="0" max="80" step="5" value="35" />
              </label>
              <label class="field-label">
                <input type="checkbox" id="pseudo-brackets" checked />
                Wrap <code>[... !!!]</code>
              </label>
              <label class="field-label">
                <input type="checkbox" id="pseudo-accent" checked />
                Accent Latin
              </label>
              <select id="pseudo-format" aria-label="Pseudo-locale output format">
                ${ue(!1)}
              </select>
            </div>
            <textarea id="pseudo-output" class="code-area code-area-lg" readonly aria-label="Pseudo-locale output"></textarea>
            <div class="control-inline" style="margin-top: 0.65rem;">
              <button type="button" class="btn btn-sm" id="pseudo-copy-btn">Copy Pseudo-Locale</button>
              <button type="button" class="btn btn-sm" id="pseudo-download-btn">Download Pseudo-Locale</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h2>TypeScript <code>I18nKey</code> &amp; <code>t()</code> Codegen</h2>
              <span class="pill pill-indigo" id="ts-keys-pill">0 keys</span>
            </div>
            <div class="control-inline" style="margin-bottom: 0.75rem;">
              <label class="field-label">
                Key Union
                <input id="ts-type-name" type="text" value="I18nKey" style="width: 110px;" />
              </label>
              <label class="field-label">
                Params Map
                <input id="ts-params-name" type="text" value="I18nParamsMap" style="width: 130px;" />
              </label>
              <label class="field-label">
                <input type="checkbox" id="ts-include-helper" checked />
                Include <code>createTranslator()</code>
              </label>
            </div>
            <textarea id="ts-output" class="code-area code-area-lg" readonly aria-label="Generated TypeScript types"></textarea>
            <div class="control-inline" style="margin-top: 0.65rem;">
              <button type="button" class="btn btn-sm" id="ts-copy-btn">Copy TypeScript</button>
              <button type="button" class="btn btn-sm" id="ts-download-btn">Download i18n.types.ts</button>
            </div>
          </div>
        </div>
      </section>

      <footer class="studio-footer">
        <span>I18nLoom v1.0.0 &middot; 100% client-side offline localization engineering studio.</span>
        <span>Zero telemetry &middot; <a href="./privacy.html">Privacy Policy</a></span>
      </footer>
    </div>
  `;const n=t.querySelector("#studio-status"),a=t.querySelector("#preset-bar"),s=Array.from(t.querySelectorAll(".tab-btn")),r={auditor:t.querySelector("#panel-auditor"),converter:t.querySelector("#panel-converter"),codegen:t.querySelector("#panel-codegen")},c=t.querySelector("#source-locale"),o=t.querySelector("#source-format"),d=t.querySelector("#source-content"),f=t.querySelector("#target-tabs"),b=t.querySelector("#target-format"),y=t.querySelector("#target-content"),i=t.querySelector("#new-locale-input"),x=t.querySelector("#add-locale-btn"),u=t.querySelector("#run-audit-btn"),h=t.querySelector("#copy-md-btn"),m=t.querySelector("#download-md-btn"),C=t.querySelector("#kpi-source-keys"),v=t.querySelector("#kpi-avg-coverage"),E=t.querySelector("#kpi-errors"),S=t.querySelector("#kpi-warnings"),I=t.querySelector("#kpi-overflow"),w=t.querySelector("#svg-gauge-host"),P=t.querySelector("#issue-filter"),N=t.querySelector("#issues-tbody"),_=t.querySelector("#overflow-tbody"),ke=t.querySelector("#markdown-report-output"),Ce=t.querySelector("#conv-sync-source-btn"),Se=t.querySelector("#conv-run-btn"),te=t.querySelector("#conv-source-format"),ce=t.querySelector("#conv-target-format"),$=t.querySelector("#conv-input"),L=t.querySelector("#conv-output"),O=t.querySelector("#conv-detected-pill"),_e=t.querySelector("#conv-count-pill"),q=t.querySelector("#conv-warnings"),ne=t.querySelector("#conv-android-sanitize"),me=t.querySelector("#conv-copy-btn"),he=t.querySelector("#conv-download-btn"),W=t.querySelector("#pseudo-expansion"),se=t.querySelector("#pseudo-expansion-label"),F=t.querySelector("#pseudo-brackets"),A=t.querySelector("#pseudo-accent"),j=t.querySelector("#pseudo-format"),K=t.querySelector("#pseudo-output"),Y=t.querySelector("#pseudo-stats-pill"),B=t.querySelector("#pseudo-copy-btn"),Z=t.querySelector("#pseudo-download-btn"),R=t.querySelector("#ts-type-name"),Ee=t.querySelector("#ts-params-name"),we=t.querySelector("#ts-include-helper"),Le=t.querySelector("#ts-output"),Ze=t.querySelector("#ts-keys-pill"),Ge=t.querySelector("#ts-copy-btn"),Ye=t.querySelector("#ts-download-btn"),M=(l,p=!1)=>{n.textContent=l,n.classList.toggle("is-error",p)},Xe=l=>{e.activeTab=l;for(const p of s){const g=p.dataset.tab===l;p.setAttribute("aria-selected",String(g))}Object.keys(r).forEach(p=>{r[p].hidden=p!==l}),l==="converter"?G():l==="codegen"&&U()},Je=()=>{const l=a.querySelector(".preset-label");a.innerHTML="",l&&a.appendChild(l);for(const p of $e){const g=document.createElement("button");g.type="button",g.className=`btn btn-sm${p.id===e.activePresetId?" btn-active":""}`,g.dataset.presetId=p.id,g.textContent=p.name,g.addEventListener("click",()=>tt(p.id)),a.appendChild(g)}},Qe=()=>{f.innerHTML="",e.targets.forEach((l,p)=>{const g=document.createElement("div");g.className="control-inline";const k=document.createElement("button");if(k.type="button",k.className=`btn btn-sm${p===e.selectedTargetIndex?" btn-active":""}`,k.dataset.targetLocale=l.locale,k.textContent=l.locale,k.addEventListener("click",()=>{e.selectedTargetIndex=p,ie()}),g.appendChild(k),e.targets.length>1){const T=document.createElement("button");T.type="button",T.className="btn btn-sm btn-danger",T.title=`Remove ${l.locale}`,T.setAttribute("aria-label",`Remove locale ${l.locale}`),T.textContent="×",T.addEventListener("click",()=>{e.targets.splice(p,1),e.selectedTargetIndex>=e.targets.length&&(e.selectedTargetIndex=e.targets.length-1),ie(),X()}),g.appendChild(T)}f.appendChild(g)})},ie=()=>{c.value=e.sourceLocale,o.value=e.sourceFormat,d.value=e.sourceContent;const l=e.targets[e.selectedTargetIndex];l&&(b.value=l.format,y.value=l.content),te.value=e.converterSourceFormat,ce.value=e.converterTargetFormat,$.value=e.converterInput,ne.checked=e.converterAndroidSanitize,W.value=String(e.pseudoExpansion),se.textContent=`${e.pseudoExpansion}%`,F.checked=e.pseudoBrackets,A.checked=e.pseudoAccent,j.value=e.pseudoFormat,R.value=e.tsTypeName,Ee.value=e.tsParamsName,we.checked=e.tsIncludeHelper,Je(),Qe()},Fe=l=>{N.innerHTML="";const p=e.issueFilter,g=l.filter(k=>p==="all"?!0:p==="error"||p==="warning"?k.severity===p:k.category===p);if(g.length===0){const k=document.createElement("tr"),T=document.createElement("td");T.colSpan=5,T.textContent="No findings match the current filter.",k.appendChild(T),N.appendChild(k);return}for(const k of g){const T=document.createElement("tr"),V=document.createElement("td");V.className="mono",V.textContent=k.locale;const J=document.createElement("td"),z=document.createElement("span");z.className=`badge badge-${k.severity}`,z.textContent=k.severity,J.appendChild(z);const D=document.createElement("td"),ae=document.createElement("span");ae.className="badge badge-neutral",ae.textContent=k.category,D.appendChild(ae);const Q=document.createElement("td");Q.className="mono",Q.textContent=k.key;const le=document.createElement("td");le.textContent=k.message,T.append(V,J,D,Q,le),N.appendChild(T)}},et=l=>{_.innerHTML="";const p=l.locales.flatMap(g=>g.expansionRisks).sort((g,k)=>{const T={high:0,medium:1,low:2};return T[g.risk]-T[k.risk]||k.visualRatio-g.visualRatio});if(p.length===0){const g=document.createElement("tr"),k=document.createElement("td");k.colSpan=7,k.textContent="No comparable translated entries available yet.",g.appendChild(k),_.appendChild(g);return}for(const g of p){const k=document.createElement("tr"),T=document.createElement("td");T.className="mono",T.textContent=g.locale;const V=document.createElement("td");V.className="mono",V.textContent=g.key;const J=document.createElement("td");J.textContent=g.slotLimit?`${g.slot} (≤${g.slotLimit})`:g.slot;const z=document.createElement("td");z.className="mono",z.textContent=`${g.sourceLength}ch → ${g.targetLength}ch (${g.targetVisualWidth} cols)`;const D=document.createElement("td");D.className="mono",D.textContent=`${g.charRatio}x / ${g.visualRatio}x`;const ae=document.createElement("td"),Q=document.createElement("span");Q.className=`badge badge-${g.risk}`,Q.textContent=g.risk,ae.appendChild(Q);const le=document.createElement("td");le.textContent=g.reason,k.append(T,V,J,z,D,ae,le),_.appendChild(k)}},X=()=>{try{const l=be(e.sourceContent,e.sourceFormat),p=e.targets.map(k=>({locale:k.locale,entries:be(k.content,k.format).entries})),g=Nt(e.sourceLocale,l.entries,p);e.lastReport=g,e.lastMarkdown=Bt(g),C.textContent=String(g.sourceKeyCount),v.textContent=`${g.averageCoveragePct}%`,E.textContent=String(g.totalErrors),S.textContent=String(g.totalWarnings),I.textContent=String(g.totalHighOverflowRisks),w.innerHTML=_t(g),Fe(g.allIssues),et(g),ke.value=e.lastMarkdown,M(`Audited ${g.locales.length} target locale(s) against "${g.sourceLocale}" (${g.sourceKeyCount} keys) — ${g.totalErrors} error(s), ${g.totalWarnings} warning(s).`)}catch(l){const p=l instanceof Error?l.message:String(l);M(`Parse error during audit: ${p}`,!0)}},G=()=>{try{const l=e.converterSourceFormat==="auto"?void 0:e.converterSourceFormat,p=$t(e.converterInput,e.converterTargetFormat,l,{locale:e.sourceLocale,androidSanitizeKeys:e.converterAndroidSanitize});O.textContent=`Detected: ${oe[p.sourceFormat].label}`,_e.textContent=`${p.entryCount} keys`,L.value=p.output,p.warnings.length>0?(q.hidden=!1,q.textContent=p.warnings.join(" | ")):(q.hidden=!0,q.textContent=""),M(`Converted ${p.entryCount} keys from ${oe[p.sourceFormat].label} to ${oe[p.targetFormat].label}.`)}catch(l){const p=l instanceof Error?l.message:String(l);L.value="",q.hidden=!1,q.textContent=p,M(`Conversion error: ${p}`,!0)}},U=()=>{try{const l=be(e.sourceContent,e.sourceFormat),p=Rt(l.entries,{expansionPercent:e.pseudoExpansion,brackets:e.pseudoBrackets,accentLatin:e.pseudoAccent}),g=Ie(p,e.pseudoFormat,{locale:"en-XA"});K.value=g;const k=Object.values(l.entries).reduce((z,D)=>z+D.length,0),T=Object.values(p).reduce((z,D)=>z+D.length,0),V=k>0?Math.round((T-k)/k*1e3)/10:0;Y.textContent=`Actual delta: +${V}%`;const J=qt(l.entries,{typeName:e.tsTypeName,paramsMapName:e.tsParamsName,includeHelper:e.tsIncludeHelper,localeName:e.sourceLocale});Le.value=J,Ze.textContent=`${l.keyOrder.length} keys`}catch(l){const p=l instanceof Error?l.message:String(l);M(`Codegen parse error: ${p}`,!0)}},tt=l=>{const p=Vt(l);e.activePresetId=p.id,e.sourceLocale=p.source.locale,e.sourceFormat=p.source.format,e.sourceContent=p.source.content,e.targets=p.targets.map(g=>({...g})),e.selectedTargetIndex=0,e.converterInput=p.source.content,e.converterSourceFormat="auto",e.pseudoFormat=p.source.format,ie(),X(),e.activeTab==="converter"?G():e.activeTab==="codegen"&&U(),M(`Loaded preset: ${p.name}`)};return s.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.tab;p&&Xe(p)})}),c.addEventListener("input",()=>{e.sourceLocale=c.value.trim()||"en"}),o.addEventListener("change",()=>{e.sourceFormat=o.value,X()}),d.addEventListener("input",()=>{e.sourceContent=d.value}),b.addEventListener("change",()=>{const l=e.targets[e.selectedTargetIndex];l&&(l.format=b.value,X())}),y.addEventListener("input",()=>{const l=e.targets[e.selectedTargetIndex];l&&(l.content=y.value)}),x.addEventListener("click",()=>{const l=i.value.trim();if(!l){M("Enter a locale code (e.g. fr-CA) before adding.",!0);return}if(e.targets.some(p=>p.locale.toLowerCase()===l.toLowerCase())){M(`Locale "${l}" already exists.`,!0);return}e.targets.push({locale:l,format:e.sourceFormat,content:Ie({},e.sourceFormat,{locale:l})}),e.selectedTargetIndex=e.targets.length-1,i.value="",ie(),X()}),u.addEventListener("click",()=>{X()}),P.addEventListener("change",()=>{e.issueFilter=P.value,e.lastReport&&Fe(e.lastReport.allIssues)}),h.addEventListener("click",async()=>{const l=await ve(e.lastMarkdown);M(l?"Markdown gap report copied to clipboard.":"Clipboard unavailable; select and copy from the report box.")}),m.addEventListener("click",()=>{ye(`i18nloom-gap-report-${e.sourceLocale}.md`,e.lastMarkdown,"text/markdown;charset=utf-8"),M("Downloaded Markdown gap report.")}),Ce.addEventListener("click",()=>{e.converterInput=e.sourceContent,e.converterSourceFormat=e.sourceFormat,$.value=e.converterInput,te.value=e.converterSourceFormat,G()}),Se.addEventListener("click",()=>{e.converterInput=$.value,G()}),te.addEventListener("change",()=>{e.converterSourceFormat=te.value,G()}),ce.addEventListener("change",()=>{e.converterTargetFormat=ce.value,G()}),$.addEventListener("input",()=>{e.converterInput=$.value}),ne.addEventListener("change",()=>{e.converterAndroidSanitize=ne.checked,G()}),me.addEventListener("click",async()=>{const l=await ve(L.value);M(l?"Converted locale output copied.":"Clipboard unavailable.")}),he.addEventListener("click",()=>{const l=oe[e.converterTargetFormat];ye(`locale.${l.extension}`,L.value,`${l.mime};charset=utf-8`),M(`Downloaded locale.${l.extension}`)}),W.addEventListener("input",()=>{e.pseudoExpansion=Number(W.value),se.textContent=`${e.pseudoExpansion}%`,U()}),F.addEventListener("change",()=>{e.pseudoBrackets=F.checked,U()}),A.addEventListener("change",()=>{e.pseudoAccent=A.checked,U()}),j.addEventListener("change",()=>{e.pseudoFormat=j.value,U()}),B.addEventListener("click",async()=>{const l=await ve(K.value);M(l?"Pseudo-locale output copied.":"Clipboard unavailable.")}),Z.addEventListener("click",()=>{const l=oe[e.pseudoFormat];ye(`en-XA.${l.extension}`,K.value,`${l.mime};charset=utf-8`),M(`Downloaded en-XA.${l.extension}`)}),R.addEventListener("input",()=>{e.tsTypeName=R.value.trim()||"I18nKey",U()}),Ee.addEventListener("input",()=>{e.tsParamsName=Ee.value.trim()||"I18nParamsMap",U()}),we.addEventListener("change",()=>{e.tsIncludeHelper=we.checked,U()}),Ge.addEventListener("click",async()=>{const l=await ve(Le.value);M(l?"TypeScript definitions copied.":"Clipboard unavailable.")}),Ye.addEventListener("click",()=>{ye("i18n.types.ts",Le.value,"text/typescript;charset=utf-8"),M("Downloaded i18n.types.ts")}),ie(),X(),G(),U(),{destroy:()=>{t.innerHTML=""}}}const We=document.querySelector("#app");We&&Gt(We);
