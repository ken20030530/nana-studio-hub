/* empty css             */(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const t of s)if(t.type==="childList")for(const d of t.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function a(s){const t={};return s.integrity&&(t.integrity=s.integrity),s.referrerPolicy&&(t.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?t.credentials="include":s.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(s){if(s.ep)return;s.ep=!0;const t=a(s);fetch(s.href,t)}})();const Ee={"@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *","@monthly":"0 0 1 * *","@weekly":"0 0 * * 0","@daily":"0 0 * * *","@midnight":"0 0 * * *","@hourly":"0 * * * *"},Ce={JAN:1,FEB:2,MAR:3,APR:4,MAY:5,JUN:6,JUL:7,AUG:8,SEP:9,OCT:10,NOV:11,DEC:12},xe={SUN:0,MON:1,TUE:2,WED:3,THU:4,FRI:5,SAT:6},Ie={second:{min:0,max:59,labelEn:"Second",labelZh:"秒"},minute:{min:0,max:59,labelEn:"Minute",labelZh:"分"},hour:{min:0,max:23,labelEn:"Hour",labelZh:"時"},dayOfMonth:{min:1,max:31,labelEn:"Day of Month",labelZh:"日"},month:{min:1,max:12,labelEn:"Month",labelZh:"月"},dayOfWeek:{min:0,max:6,labelEn:"Day of Week",labelZh:"星期"}};function M(e,n,a,o,s){return{field:e,rawToken:n,code:a,messageEn:o,messageZh:s}}function ne(e,n){const a=n.toUpperCase(),o=Ie[e];if(e==="month"&&Object.prototype.hasOwnProperty.call(Ce,a)){const m=Ce[a];return{value:m,rawNum:m}}if(e==="dayOfWeek"&&Object.prototype.hasOwnProperty.call(xe,a)){const m=xe[a];return{value:m,rawNum:m}}if(!/^\d+$/.test(a))return{error:M(e,n,"INVALID_TOKEN",`Invalid token "${n}" in ${o.labelEn} field.`,`${o.labelZh}欄位包含無效字元「${n}」。`)};const s=Number.parseInt(a,10),t=e==="dayOfWeek"?7:o.max;if(s<o.min||s>t){const m=e==="dayOfWeek"?"0–7 (or SUN–SAT)":`${o.min}–${o.max}`;return{error:M(e,n,"OUT_OF_RANGE",`Value ${s} in ${o.labelEn} field is out of range (${m}).`,`${o.labelZh}欄位的數值 ${s} 超出允許範圍（${m}）。`)}}return{value:e==="dayOfWeek"&&s===7?0:s,rawNum:s}}function X(e,n,a){const o=Ie[e],s=n.trim(),t=new Set,d=new Set,m=[];let $=!1,g,S=!1,p=!1,b,y,v;if(s==="?"){if(e==="dayOfMonth"||e==="dayOfWeek"){S=!0,p=!0;for(let i=o.min;i<=o.max;i+=1)t.add(i);return{name:e,raw:s,min:o.min,max:o.max,isWildcard:p,values:Array.from(t),questionMark:S}}return a.push(M(e,s,"UNSUPPORTED_QUESTION_MARK",`"?" is only allowed in Day of Month or Day of Week fields, not ${o.labelEn}.`,`「?」僅可用於日或星期欄位，不可用於${o.labelZh}欄位。`)),{name:e,raw:s,min:o.min,max:o.max,isWildcard:!1,values:[]}}const C=s.split(",");if(C.some(i=>i.length===0))return a.push(M(e,s,"EMPTY_LIST_ITEM",`Empty list item found in ${o.labelEn} field ("${s}").`,`${o.labelZh}欄位「${s}」包含空白清單項目。`)),{name:e,raw:s,min:o.min,max:o.max,isWildcard:!1,values:[]};C.length===1&&C[0]==="*"&&(p=!0);for(const i of C){const l=i.toUpperCase();if(l==="L"||/^L-\d+$/.test(l)){if(e==="dayOfMonth"){const E=l==="L"?0:Number.parseInt(l.slice(2),10);if(E<0||E>30){a.push(M(e,i,"INVALID_LAST_DAY_OFFSET",`Invalid offset in "${i}" (expected L or L-1 through L-30).`,`「${i}」的位移無效（僅支援 L 或 L-1 至 L-30）。`));continue}$=!0,g=E;continue}if(e==="dayOfWeek"&&l==="L"){t.add(6);continue}a.push(M(e,i,"UNSUPPORTED_LAST_TOKEN",`"${i}" is only valid in Day of Month or Day of Week fields.`,`「${i}」僅適用於日或星期欄位。`));continue}if(l.endsWith("L")&&l.length>1&&!l.includes("/")&&!l.includes("#")){if(e!=="dayOfWeek"){a.push(M(e,i,"UNSUPPORTED_LAST_TOKEN",`"${i}" is only valid in the Day of Week field.`,`「${i}」僅適用於星期欄位。`));continue}const E=l.slice(0,-1),L=ne("dayOfWeek",E);if(L.error||L.value===void 0){a.push(L.error??M(e,i,"INVALID_LAST_WEEKDAY",`Invalid last-weekday token "${i}".`,`無效的月底星期語法「${i}」。`));continue}d.add(L.value);continue}if(l.includes("#")){if(e!=="dayOfWeek"){a.push(M(e,i,"UNSUPPORTED_NTH_TOKEN",`"${i}" (# nth-weekday syntax) is only valid in the Day of Week field.`,`「${i}」（# 第 N 個星期語法）僅適用於星期欄位。`));continue}const E=l.split("#");if(E.length!==2||!E[0]||!E[1]){a.push(M(e,i,"INVALID_NTH_WEEKDAY",`Malformed nth-weekday syntax "${i}" (expected e.g. MON#1 or 5#3).`,`第 N 個星期語法格式錯誤「${i}」（例如 MON#1 或 5#3）。`));continue}const L=ne("dayOfWeek",E[0]);if(L.error||L.value===void 0){a.push(L.error??M(e,i,"INVALID_NTH_WEEKDAY",`Invalid weekday in "${i}".`,`「${i}」中的星期數值無效。`));continue}if(!/^[1-5]$/.test(E[1])){a.push(M(e,i,"INVALID_NTH_WEEKDAY",`Nth occurrence in "${i}" must be between 1 and 5.`,`「${i}」中的第 N 次必須介於 1 到 5 之間。`));continue}const N=Number.parseInt(E[1],10);m.some(W=>W.weekday===L.value&&W.nth===N)||m.push({weekday:L.value,nth:N});continue}const u=l.split("/");if(u.length>2){a.push(M(e,i,"INVALID_STEP",`Too many "/" separators in "${i}".`,`「${i}」包含過多「/」步長分隔符。`));continue}const T=u[0],r=u[1];let w=1;if(r!==void 0){if(!/^\d+$/.test(r)){a.push(M(e,i,"INVALID_STEP",`Invalid step "${r}" in ${o.labelEn} field (must be a positive integer).`,`${o.labelZh}欄位的步長「${r}」無效（必須為正整數）。`));continue}w=Number.parseInt(r,10);const E=o.max-o.min+1;if(w<1||w>E){a.push(M(e,i,"INVALID_STEP",`Step ${w} in ${o.labelEn} field must be between 1 and ${E}.`,`${o.labelZh}欄位的步長 ${w} 必須介於 1 到 ${E} 之間。`));continue}}if(T==="*"){for(let E=o.min;E<=o.max;E+=w)t.add(E);C.length===1&&r!==void 0&&(b=w);continue}if(T.includes("-")){const E=T.split("-");if(E.length!==2||!E[0]||!E[1]){a.push(M(e,i,"INVALID_RANGE",`Malformed range "${T}" in ${o.labelEn} field.`,`${o.labelZh}欄位的區間「${T}」格式錯誤。`));continue}const L=ne(e,E[0]),N=ne(e,E[1]);if(L.error){a.push(L.error);continue}if(N.error){a.push(N.error);continue}const W=L.rawNum;let R=N.rawNum;if(e==="dayOfWeek"&&R===0&&E[1]==="SUN"&&W>0&&W<=6&&(R=7),W>R){a.push(M(e,i,"INVALID_RANGE",`Range start (${E[0]}) cannot exceed range end (${E[1]}) in ${o.labelEn} field.`,`${o.labelZh}欄位的區間起點（${E[0]}）不可大於終點（${E[1]}）。`));continue}for(let Z=W;Z<=R;Z+=w)t.add(e==="dayOfWeek"&&Z===7?0:Z);C.length===1&&(y=e==="dayOfWeek"&&W===7?0:W,v=e==="dayOfWeek"&&R===7?0:R,r!==void 0&&(b=w));continue}const O=ne(e,T);if(O.error||O.value===void 0){O.error&&a.push(O.error);continue}if(r!==void 0){for(let E=O.value;E<=o.max;E+=w)t.add(E);C.length===1&&(b=w,y=O.value,v=o.max)}else t.add(O.value)}const k=Array.from(t).sort((i,l)=>i-l),x={name:e,raw:s,min:o.min,max:o.max,isWildcard:p,values:k};return b!==void 0&&(x.step=b),y!==void 0&&(x.rangeStart=y),v!==void 0&&(x.rangeEnd=v),$&&(x.lastDayOfMonth=!0,x.lastDayOffset=g??0),d.size>0&&(x.lastWeekdays=Array.from(d).sort((i,l)=>i-l)),m.length>0&&(x.nthWeekdays=m.sort((i,l)=>i.weekday-l.weekday||i.nth-l.nth)),x}function F(e){const n=e,a=e.trim();if(!a)return{ok:!1,original:n,normalized:"",fieldCount:5,hasSeconds:!1,diagnostics:[M("expression","","EMPTY_EXPRESSION","Cron expression cannot be empty.","Cron 表達式不可為空。")]};let o,s=a;if(a.startsWith("@")){const i=a.toLowerCase();if(Object.prototype.hasOwnProperty.call(Ee,i))o=i,s=Ee[o];else return{ok:!1,original:n,normalized:a,fieldCount:5,hasSeconds:!1,diagnostics:[M("expression",a,"UNKNOWN_MACRO",`Unknown cron macro "${a}". Supported: @yearly, @annually, @monthly, @weekly, @daily, @midnight, @hourly.`,`不支援的 Cron 巨集「${a}」。支援：@yearly、@annually、@monthly、@weekly、@daily、@midnight、@hourly。`)]}}const t=s.split(/\s+/);if(t.length!==5&&t.length!==6)return{ok:!1,original:n,normalized:t.join(" "),fieldCount:t.length===6?6:5,hasSeconds:t.length===6,macro:o,diagnostics:[M("expression",a,"INVALID_FIELD_COUNT",`Expected 5 fields (min hour dom month dow) or 6 fields (sec min hour dom month dow), got ${t.length}.`,`應為 5 欄位（分 時 日 月 週）或 6 欄位（秒 分 時 日 月 週），實際輸入 ${t.length} 欄位。`)]};const d=t.length===6,m=d?6:5,$=[],g=d?X("second",t[0],$):{name:"second",raw:"0",min:0,max:59,isWildcard:!1,values:[0]},S=d?1:0,p=X("minute",t[S],$),b=X("hour",t[S+1],$),y=X("dayOfMonth",t[S+2],$),v=X("month",t[S+3],$),C=X("dayOfWeek",t[S+4],$),k=t.join(" "),x=$.length===0;return{ok:x,original:n,normalized:k,fieldCount:m,hasSeconds:d,macro:o,fields:x?{second:g,minute:p,hour:b,dayOfMonth:y,month:v,dayOfWeek:C}:void 0,diagnostics:$}}function Fe(e){if(!e.ok||!e.fields)return e.normalized;const{minute:n,hour:a,dayOfMonth:o,month:s,dayOfWeek:t}=e.fields;return`${n.raw} ${a.raw} ${o.raw} ${s.raw} ${t.raw}`}const he=["","January","February","March","April","May","June","July","August","September","October","November","December"],be=["","1 月","2 月","3 月","4 月","5 月","6 月","7 月","8 月","9 月","10 月","11 月","12 月"],z=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],K=["週日","週一","週二","週三","週四","週五","週六"];function D(e){return String(e).padStart(2,"0")}function Be(e){return e===1?"1st":e===2?"2nd":e===3?"3rd":`${e}th`}function B(e,n="and"){return e.length===0?"":e.length===1?e[0]:e.length===2?`${e[0]} ${n} ${e[1]}`:`${e.slice(0,-1).join(", ")}, ${n} ${e[e.length-1]}`}function Y(e){return e.join("、")}function fe(e){if(e.length<3)return!1;for(let n=1;n<e.length;n+=1)if(e[n]!==e[n-1]+1)return!1;return!0}function ie(e,n){if(e.isWildcard)return n==="en"?"every day of the week":"每天";const a=[];if(e.values.length>0){const o=e.values;if(e.rangeStart!==void 0&&e.rangeEnd!==void 0&&e.step===void 0&&e.rangeStart<=e.rangeEnd)a.push(n==="en"?`${z[e.rangeStart]} through ${z[e.rangeEnd]}`:`${K[e.rangeStart]}至${K[e.rangeEnd]}`);else if(fe(o))a.push(n==="en"?`${z[o[0]]} through ${z[o[o.length-1]]}`:`${K[o[0]]}至${K[o[o.length-1]]}`);else{const s=o.map(t=>n==="en"?z[t]:K[t]);a.push(n==="en"?B(s):Y(s))}}if(e.lastWeekdays&&e.lastWeekdays.length>0)for(const o of e.lastWeekdays)a.push(n==="en"?`the last ${z[o]} of the month`:`每月最後一個${K[o]}`);if(e.nthWeekdays&&e.nthWeekdays.length>0)for(const o of e.nthWeekdays)a.push(n==="en"?`the ${Be(o.nth)} ${z[o.weekday]} of the month`:`每月第 ${o.nth} 個${K[o.weekday]}`);return n==="en"?B(a):Y(a)}function le(e,n){if(e.isWildcard)return n==="en"?"every day of the month":"每日";const a=[];if(e.lastDayOfMonth){const o=e.lastDayOffset??0;o===0?a.push(n==="en"?"the last day of the month":"每月最後一天"):a.push(n==="en"?`${o} day${o>1?"s":""} before the end of the month`:`每月倒數第 ${o+1} 天`)}if(e.values.length>0)if(e.step!==void 0&&e.rangeStart===void 0)a.push(n==="en"?`every ${e.step} days`:`每 ${e.step} 天`);else if(fe(e.values)&&e.step===void 0){const o=e.values[0],s=e.values[e.values.length-1];a.push(n==="en"?`days ${o} through ${s} of the month`:`${o} 日至 ${s} 日`)}else{const o=e.values.map(String);a.push(n==="en"?`day ${B(o)} of the month`:`${o.map(s=>`${s} 日`).join("、")}`)}return n==="en"?B(a):Y(a)}function ge(e,n){if(e.isWildcard)return n==="en"?"every month":"每月";if(e.step!==void 0&&e.rangeStart===void 0)return n==="en"?`every ${e.step} months`:`每 ${e.step} 個月`;if(fe(e.values)&&e.step===void 0){const o=e.values[0],s=e.values[e.values.length-1];return n==="en"?`${he[o]} through ${he[s]}`:`${be[o]}至 ${be[s]}`}const a=e.values.map(o=>n==="en"?he[o]:be[o]);return n==="en"?B(a):Y(a)}function V(e,n){if(e.name==="dayOfWeek")return ie(e,n);if(e.name==="dayOfMonth")return le(e,n);if(e.name==="month")return ge(e,n);const a=e.name==="second"?"second":e.name==="minute"?"minute":"hour",o=e.name==="second"?"秒":e.name==="minute"?"分鐘":"小時";if(e.isWildcard)return n==="en"?`every ${a}`:`每${o}`;if(e.step!==void 0&&e.rangeStart===void 0)return n==="en"?`every ${e.step} ${a}${e.step===1?"":"s"}`:`每 ${e.step} ${o}`;if(e.step!==void 0&&e.rangeStart!==void 0&&e.rangeEnd!==void 0)return n==="en"?`every ${e.step} ${a}${e.step===1?"":"s"} from ${D(e.rangeStart)} through ${D(e.rangeEnd)}`:`從 ${D(e.rangeStart)} 到 ${D(e.rangeEnd)} 每 ${e.step} ${o}`;if(fe(e.values)){const t=D(e.values[0]),d=D(e.values[e.values.length-1]);return n==="en"?`${a}s ${t} through ${d}`:`${t} 至 ${d} ${o}`}const s=e.values.map(D);return n==="en"?`${a} ${B(s)}`:`第 ${Y(s)} ${e.name==="hour"?"時":e.name==="minute"?"分":"秒"}`}function He(e){const{second:n,minute:a,hour:o}=e.fields,s=!e.hasSeconds||!n.isWildcard&&n.values.length===1;if(e.hasSeconds&&n.isWildcard&&a.isWildcard&&o.isWildcard)return"Every second";if(e.hasSeconds&&n.step!==void 0&&n.rangeStart===void 0&&a.isWildcard&&o.isWildcard)return`Every ${n.step} second${n.step===1?"":"s"}`;if(!e.hasSeconds&&a.isWildcard&&o.isWildcard)return"Every minute";if((!e.hasSeconds||n.values.length===1&&n.values[0]===0)&&a.step!==void 0&&a.rangeStart===void 0&&o.isWildcard)return`Every ${a.step} minute${a.step===1?"":"s"}`;if((!e.hasSeconds||n.values.length===1&&n.values[0]===0)&&a.values.length===1&&o.isWildcard)return a.values[0]===0?"Every hour, at minute 00":`Every hour, at minute ${D(a.values[0])}`;if((!e.hasSeconds||n.values.length===1&&n.values[0]===0)&&a.values.length===1&&o.step!==void 0&&o.rangeStart===void 0)return`Every ${o.step} hours, at minute ${D(a.values[0])}`;if(s&&!a.isWildcard&&!o.isWildcard&&a.values.length===1&&o.values.length<=4){const m=o.values.map($=>e.hasSeconds?`${D($)}:${D(a.values[0])}:${D(n.values[0])}`:`${D($)}:${D(a.values[0])}`);return`At ${B(m)}`}if(s&&!a.isWildcard&&!o.isWildcard&&o.values.length===1&&a.values.length<=4){const m=a.values.map($=>e.hasSeconds?`${D(o.values[0])}:${D($)}:${D(n.values[0])}`:`${D(o.values[0])}:${D($)}`);return`At ${B(m)}`}const t=[];e.hasSeconds&&t.push(V(n,"en")),(!a.isWildcard||!e.hasSeconds)&&t.push(V(a,"en")),o.isWildcard||t.push(`during ${V(o,"en")}`);const d=t.join(", ");return d.charAt(0).toUpperCase()+d.slice(1)}function Je(e){const{second:n,minute:a,hour:o}=e.fields,s=!e.hasSeconds||!n.isWildcard&&n.values.length===1;if(e.hasSeconds&&n.isWildcard&&a.isWildcard&&o.isWildcard)return"每秒";if(e.hasSeconds&&n.step!==void 0&&n.rangeStart===void 0&&a.isWildcard&&o.isWildcard)return`每 ${n.step} 秒`;if(!e.hasSeconds&&a.isWildcard&&o.isWildcard)return"每分鐘";if((!e.hasSeconds||n.values.length===1&&n.values[0]===0)&&a.step!==void 0&&a.rangeStart===void 0&&o.isWildcard)return`每 ${a.step} 分鐘`;if((!e.hasSeconds||n.values.length===1&&n.values[0]===0)&&a.values.length===1&&o.isWildcard)return a.values[0]===0?"每小時整點（:00）":`每小時第 ${D(a.values[0])} 分`;if((!e.hasSeconds||n.values.length===1&&n.values[0]===0)&&a.values.length===1&&o.step!==void 0&&o.rangeStart===void 0)return`每 ${o.step} 小時的第 ${D(a.values[0])} 分`;if(s&&!a.isWildcard&&!o.isWildcard&&a.values.length===1&&o.values.length<=4){const d=o.values.map(m=>e.hasSeconds?`${D(m)}:${D(a.values[0])}:${D(n.values[0])}`:`${D(m)}:${D(a.values[0])}`);return Y(d)}if(s&&!a.isWildcard&&!o.isWildcard&&o.values.length===1&&a.values.length<=4){const d=a.values.map(m=>e.hasSeconds?`${D(o.values[0])}:${D(m)}:${D(n.values[0])}`:`${D(o.values[0])}:${D(m)}`);return Y(d)}const t=[];return o.isWildcard||t.push(V(o,"zh_TW")),a.isWildcard||t.push(V(a,"zh_TW")),e.hasSeconds&&t.push(V(n,"zh_TW")),t.join(" ")}function ce(e,n="en"){if(!e.ok||!e.fields){const p=e.diagnostics[0];return p?n==="en"?p.messageEn:p.messageZh:n==="en"?"Invalid cron expression.":"無效的 Cron 表達式。"}const{dayOfMonth:a,month:o,dayOfWeek:s}=e.fields,t=!a.isWildcard,d=!s.isWildcard,m=!o.isWildcard;if(n==="en"){const p=He(e),b=[p];if(t&&d)b.push(`on ${le(a,"en")}, or on ${ie(s,"en")}`);else if(t)b.push(`on ${le(a,"en")}`);else if(d){const y=ie(s,"en"),v=(y.startsWith("the "),"on ");b.push(`${v}${y}`)}else p.startsWith("Every")||(b[0]=`${p} every day`);return m&&b.push(`in ${ge(o,"en")}`),b.join(", ")}const $=Je(e),g=[];if(m&&g.push(`每年 ${ge(o,"zh_TW")}`),t&&d){const p=le(a,"zh_TW"),b=ie(s,"zh_TW"),y=p.startsWith("每月")?p:`${m?"":"每月 "}${p}`,v=b.startsWith("每月")?b:`每${b}`;g.push(`${y}或${v}`)}else if(t){const p=le(a,"zh_TW");p.startsWith("每月")||p.startsWith("每 ")?g.push(p):g.push(m?p:`每月 ${p}`)}else if(d){const p=ie(s,"zh_TW");g.push(p.startsWith("每月")?p:`每${p}`)}else $.startsWith("每")||g.push("每天");return`${g.length>0?`${g.join(" ")} `:""}${$} 執行`}const ze=["UTC","Asia/Hong_Kong","Asia/Taipei","Asia/Tokyo","America/New_York","America/Los_Angeles","Europe/London","Europe/Berlin","Australia/Sydney"],we=new Map;function Oe(e){let n=we.get(e);return n||(n=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23",weekday:"short"}),we.set(e,n)),n}const Ke={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};function P(e){try{return Oe(e),!0}catch{return!1}}function pe(e,n){const a=Oe(n).formatToParts(new Date(e));let o=1970,s=1,t=1,d=0,m=0,$=0,g=0;for(const S of a)switch(S.type){case"year":o=Number.parseInt(S.value,10);break;case"month":s=Number.parseInt(S.value,10);break;case"day":t=Number.parseInt(S.value,10);break;case"hour":d=Number.parseInt(S.value,10)%24;break;case"minute":m=Number.parseInt(S.value,10);break;case"second":$=Number.parseInt(S.value,10);break;case"weekday":g=Ke[S.value]??0;break}return{year:o,month:s,day:t,hour:d,minute:m,second:$,weekday:g}}function U(e,n){const a=pe(e,n),o=Date.UTC(a.year,a.month-1,a.day,a.hour,a.minute,a.second),s=Math.floor(e/1e3)*1e3;return Math.round((o-s)/6e4)}function Ve(e){if(e===0)return"UTC+00:00";const n=e>0?"+":"-",a=Math.abs(e),o=String(Math.floor(a/60)).padStart(2,"0"),s=String(a%60).padStart(2,"0");return`UTC${n}${o}:${s}`}function Ye(e,n,a=24){if(n==="UTC"||n==="Etc/UTC")return;const o=a*36e5,s=U(e-o,n),t=U(e,n),d=U(e+o,n);if(t!==s){const m=t-s;return{kind:m>0?"spring_forward_near":"fall_back_near",offsetBeforeMinutes:s,offsetAfterMinutes:t,deltaMinutes:m}}if(d!==t){const m=d-t;return{kind:m>0?"spring_forward_near":"fall_back_near",offsetBeforeMinutes:t,offsetAfterMinutes:d,deltaMinutes:m}}}function ae(e){return String(e).padStart(2,"0")}const Ge=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function Ze(e,n){const a=pe(e,n),o=U(e,n),s=Ve(o),t=o===0?"Z":s.slice(3),d=`${a.year}-${ae(a.month)}-${ae(a.day)}`,m=`${ae(a.hour)}:${ae(a.minute)}:${ae(a.second)}`,$=`${d}T${m}${t}`,g=`${d} ${m} (${Ge[a.weekday]}) ${s}`,S=Ye(e,n);return{timeZone:n,formatted:g,isoLocal:$,offsetLabel:s,dstShift:S}}function re(e,n){return new Date(Date.UTC(e,n,0)).getUTCDate()}function ke(e,n,a,o){if(e.isWildcard||e.values.includes(o))return!0;if(e.lastDayOfMonth){const s=re(n,a)-(e.lastDayOffset??0);if(o===s&&s>=1)return!0}return!1}function De(e,n,a,o){if(e.isWildcard)return!0;const s=new Date(Date.UTC(n,a-1,o)).getUTCDay();if(e.values.includes(s))return!0;if(e.lastWeekdays&&e.lastWeekdays.includes(s)){const t=re(n,a);if(o+7>t)return!0}if(e.nthWeekdays&&e.nthWeekdays.length>0){const t=Math.floor((o-1)/7)+1;if(e.nthWeekdays.some(d=>d.weekday===s&&d.nth===t))return!0}return!1}function qe(e,n,a,o,s){return e.isWildcard&&n.isWildcard?!0:e.isWildcard?De(n,a,o,s):n.isWildcard?ke(e,a,o,s):ke(e,a,o,s)||De(n,a,o,s)}function Xe(e,n,a,o,s,t,d){return e.year===n&&e.month===a&&e.day===o&&e.hour===s&&e.minute===t&&e.second===d}function Qe(e,n,a,o,s,t,d){const m=Date.UTC(e,n-1,a,o,s,t);if(d==="UTC"||d==="Etc/UTC")return[m];const $=U(m,d),g=m-$*6e4,S=U(g,d),p=m-S*6e4,b=new Set([g,p,g-36e5,g+36e5,p-36e5,p+36e5,g-18e5,g+18e5]),y=[];for(const v of b){const C=pe(v,d);Xe(C,e,n,a,o,s,t)&&y.push(v)}return y.sort((v,C)=>v-C),y}function ue(e,n){for(let a=0;a<e.length;a+=1)if(e[a]>=n)return e[a]}function Q(e,n={}){if(!e.ok||!e.fields)return[];const a=n.timeZone&&P(n.timeZone)?n.timeZone:"UTC",o=n.fromTimestampMs??Date.now(),s=n.count??20,t=n.untilTimestampMs,d=n.maxLookaheadYears??28;if(s<=0)return[];const{second:m,minute:$,hour:g,dayOfMonth:S,month:p,dayOfWeek:b}=e.fields;if(m.values.length===0||$.values.length===0||g.values.length===0||p.values.length===0)return[];const y=a==="UTC"||a==="Etc/UTC",C=!y&&U(o-3*36e5,a)>U(o+3*36e5,a)?o-2*36e5:o+1e3,k=pe(C,a);let x=k.year,i=k.month,l=k.day,u=k.hour,T=k.minute,r=e.hasSeconds?k.second:0;!e.hasSeconds&&k.second>0&&(T+=1,r=0,T>=60&&(T=0,u+=1,u>=24&&(u=0,l+=1,l>re(x,i)&&(l=1,i+=1,i>12&&(i=1,x+=1)))));const w=k.year+d,O=new Set;let E=null,L=0;const N=Math.max(5e4,s*120),W=()=>{l+=1,u=0,T=0,r=0,l>re(x,i)&&(l=1,i+=1,i>12&&(i=1,x+=1))};for(;x<=w&&L<N;){L+=1;const Z=ue(p.values,i);if(Z===void 0){x+=1,i=p.values[0],l=1,u=0,T=0,r=0;continue}Z!==i&&(i=Z,l=1,u=0,T=0,r=0);const ee=re(x,i);if(l>ee){l=1,i+=1,u=0,T=0,r=0,i>12&&(i=1,x+=1);continue}if(!qe(S,b,x,i,l)){W();continue}const G=ue(g.values,u);if(G===void 0){W();continue}G!==u&&(u=G,T=0,r=0);const te=ue($.values,T);if(te===void 0){u+=1,T=0,r=0,u>=24&&W();continue}te!==T&&(T=te,r=0);const A=ue(m.values,r);if(A===void 0){T+=1,r=0,T>=60&&(T=0,u+=1,u>=24&&W());continue}r=A;const H=Qe(x,i,l,u,T,r,a);if(H.length>0){const J=H[0];if(t!==void 0&&J>t+(y?0:2*36e5)||E!==null&&J>E)break;for(const _ of H)_>o&&(t===void 0||_<=t)&&O.add(_);if(O.size>=s&&E===null){if(y)break;const _=H[H.length-1];if(!(U(_-3*36e5,a)!==U(_+3*36e5,a)))break;E=Array.from(O).sort((I,j)=>I-j)[s-1]+2*36e5}}e.hasSeconds?(r+=1,r>=60&&(r=0,T+=1,T>=60&&(T=0,u+=1,u>=24&&W()))):(T+=1,r=0,T>=60&&(T=0,u+=1,u>=24&&W()))}return Array.from(O).sort((Z,ee)=>Z-ee).slice(0,s)}function et(e,n="UTC",a=Date.now()){if(!e.ok||!e.fields)return{estimatedRunsPerDay:0,estimatedRunsPerMonth:0,sampleWindowDays:30,sampleCount:0};const o=2e3;let s=30,t=a+s*864e5,d=Q(e,{fromTimestampMs:a,timeZone:n,count:o,untilTimestampMs:t});if(d.length<2&&(s=365,t=a+s*864e5,d=Q(e,{fromTimestampMs:a,timeZone:n,count:o,untilTimestampMs:t})),d.length<2&&(s=1461,t=a+s*864e5,d=Q(e,{fromTimestampMs:a,timeZone:n,count:o,untilTimestampMs:t,maxLookaheadYears:12})),d.length===0)return{estimatedRunsPerDay:0,estimatedRunsPerMonth:0,sampleWindowDays:s,sampleCount:0};let m;if(d.length>=o&&d.length>=2){const b=(d[d.length-1]-d[0])/(d.length-1);m=b>0?864e5/b:0}else m=d.length/s;const $=p=>Math.round(p*100)/100,g=$(m),S=$(m*30.4375);return{estimatedRunsPerDay:g,estimatedRunsPerMonth:S,sampleWindowDays:s,sampleCount:d.length}}function tt(e,n={}){const a=typeof e=="string"?F(e):e,o=n.primaryTimeZone&&P(n.primaryTimeZone)?n.primaryTimeZone:"UTC",s=new Set([o,"UTC"]);for(const b of n.compareTimeZones??["Asia/Hong_Kong","America/New_York"])P(b)&&s.add(b);const t=Array.from(s),d=(n.fromDate??new Date).getTime(),m=n.count??20;if(!a.ok)return{parsed:a,primaryTimeZone:o,compareTimeZones:t,fromTimestampMs:d,runs:[],stats:{estimatedRunsPerDay:0,estimatedRunsPerMonth:0,sampleWindowDays:30,sampleCount:0},dstAlertsCount:0};const $=Q(a,{fromTimestampMs:d,timeZone:o,count:m});let g=0;const S=$.map((b,y)=>{const v={};for(const x of t)v[x]=Ze(b,x);const C=v[o];return t.some(x=>!!v[x].dstShift)&&(g+=1),{index:y+1,timestampMs:b,isoUtc:new Date(b).toISOString(),epochSeconds:Math.floor(b/1e3),deltaFromPreviousMs:y===0?null:b-$[y-1],primaryTimeZone:o,primaryFormatted:C.formatted,dstWarning:C.dstShift,byTimeZone:v}}),p=et(a,o,d);return{parsed:a,primaryTimeZone:o,compareTimeZones:t,fromTimestampMs:d,runs:S,stats:p,dstAlertsCount:g}}function nt(e,n={}){const a=(n.fromDate??new Date).getTime(),o=n.windowDays??30,s=a+o*864e5,t=n.primaryTimeZone&&P(n.primaryTimeZone)?n.primaryTimeZone:"UTC",d=n.maxRunsPerJob??5e3,m=n.maxCollisions??200,$=[],g=new Map;let S=!1,p=0;for(const v of e){const C=F(v.expression);if(!C.ok){$.push({id:v.id,name:v.name,expression:v.expression,diagnostics:C.diagnostics});continue}p+=1;const k=v.timeZone&&P(v.timeZone)?v.timeZone:t,x=Q(C,{fromTimestampMs:a,untilTimestampMs:s,timeZone:k,count:d+1});x.length>d&&(S=!0);const i=x.slice(0,d);for(const l of i){let u=g.get(l);u||(u=[],g.set(l,u)),u.some(T=>T.id===v.id)||u.push({id:v.id,name:v.name,expression:v.expression})}}const b=[],y=Array.from(g.keys()).sort((v,C)=>v-C);for(const v of y){const C=g.get(v);if(C.length>=2){if(b.length>=m){S=!0;break}b.push({timestampMs:v,isoUtc:new Date(v).toISOString(),formattedPrimary:Ze(v,t).formatted,jobIds:C.map(k=>k.id),jobNames:C.map(k=>k.name),expressions:C.map(k=>k.expression)})}}return{windowDays:o,fromTimestampMs:a,toTimestampMs:s,primaryTimeZone:t,totalEvaluatedJobs:p,invalidJobs:$,collisions:b,truncated:S}}function Ae(e){return e.toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"")||"scheduled-job"}function oe(e){return String(e).padStart(2,"0")}const ve=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function se(e,n=2){if(e.isWildcard)return"*";if(e.name==="dayOfMonth"&&e.lastDayOfMonth){const a=(e.lastDayOffset??0)+1,o=`~${String(a).padStart(2,"0")}`;return e.values.length===0?o:`${e.values.map(s=>String(s).padStart(n,"0")).join(",")},${o}`}return e.step!==void 0?e.rangeStart===void 0?`${String(e.min).padStart(n,"0")}/${e.step}`:`${String(e.rangeStart).padStart(n,"0")}..${String(e.rangeEnd??e.max).padStart(n,"0")}/${e.step}`:e.rangeStart!==void 0&&e.rangeEnd!==void 0&&e.rangeStart<=e.rangeEnd?`${String(e.rangeStart).padStart(n,"0")}..${String(e.rangeEnd).padStart(n,"0")}`:e.values.map(a=>String(a).padStart(n,"0")).join(",")}function at(e){return e.isWildcard?"":e.rangeStart!==void 0&&e.rangeEnd!==void 0&&e.step===void 0&&e.rangeStart<=e.rangeEnd?`${ve[e.rangeStart]}..${ve[e.rangeEnd]}`:e.values.length>0?e.values.map(n=>ve[n]).join(","):""}function ot(e){var x,i;if(!e.ok||!e.fields)return{onCalendar:"*-*-* *:*:00",approximate:!0};const{second:n,minute:a,hour:o,dayOfMonth:s,month:t,dayOfWeek:d}=e.fields,m=!!((x=d.lastWeekdays)!=null&&x.length)||!!((i=d.nthWeekdays)!=null&&i.length)||!s.isWildcard&&!d.isWildcard,$=at(d),g=se(t,2),S=se(s,2),p=se(o,2),b=se(a,2),y=e.hasSeconds?se(n,2):"00",v=`*-${g}-${S}`,C=`${p}:${b}:${y}`;return{onCalendar:$?`${$} ${v} ${C}`:`${v} ${C}`,approximate:m}}function st(e){var o,s;if(!e.fields)return!1;const{dayOfMonth:n,dayOfWeek:a}=e.fields;return!!(n.lastDayOfMonth||(o=a.lastWeekdays)!=null&&o.length||(s=a.nthWeekdays)!=null&&s.length)}function Le(e,n,a={}){var v,C,k,x;const o=typeof e=="string"?F(e):e,s=((v=a.jobName)==null?void 0:v.trim())||"scheduled-report",t=Ae(s),d=((C=a.command)==null?void 0:C.trim())||"/usr/local/bin/run-job.sh",m=((k=a.image)==null?void 0:k.trim())||"alpine:3.21",$=a.timeZone&&P(a.timeZone)?a.timeZone:"UTC",g=((x=a.description)==null?void 0:x.trim())||ce(o,"en"),S=Fe(o),p=[],b=[];if(!o.ok)return{target:n,filename:`${t}.txt`,language:"text",code:`# Invalid cron expression: ${o.original}`,notesEn:["Fix the cron syntax error before exporting DevOps configs."],notesZh:["請先修正 Cron 語法錯誤再匯出 DevOps 設定檔。"]};const y=st(o);switch(n){case"github-actions":{o.hasSeconds&&(p.push("GitHub Actions only supports 5-field POSIX cron; the seconds field was omitted."),b.push("GitHub Actions 僅支援 5 欄位 POSIX Cron，已省略秒數欄位。")),y&&(p.push("GitHub Actions does not support L or # extensions; consider a runtime guard step."),b.push("GitHub Actions 不支援 L 或 # 擴充語法，建議於執行步驟中加入日期檢查。")),p.push("GitHub Actions always evaluates `schedule` in UTC regardless of repository timezone."),b.push("GitHub Actions 一律以 UTC 時區評估排程。");const i=[`name: ${s}`,"","on:","  schedule:",`    # ${g} (UTC)`,`    - cron: '${S}'`,"  workflow_dispatch:","","jobs:",`  ${t}:`,"    runs-on: ubuntu-latest","    steps:","      - uses: actions/checkout@v4",`      - name: Run ${s}`,`        run: ${d}`].join(`
`);return{target:n,filename:`.github/workflows/${t}.yml`,language:"yaml",code:i,notesEn:p,notesZh:b}}case"cloudflare-workers":{o.hasSeconds&&(p.push("Cloudflare Workers Cron Triggers use 5-field UTC cron; seconds field omitted."),b.push("Cloudflare Workers Cron Triggers 採用 5 欄位 UTC 語法，已省略秒數欄位。")),y&&(p.push("Verify L / # support with `wrangler dev --test-scheduled` before deploying."),b.push("部署前請使用 `wrangler dev --test-scheduled` 確認 L / # 擴充語法支援。")),p.push("Cloudflare Workers always runs Cron Triggers in UTC."),b.push("Cloudflare Workers 一律以 UTC 時區觸發排程。");const i=[`name = "${t}"`,'main = "src/index.ts"','compatibility_date = "2026-01-01"',"","[triggers]",`# ${g} (UTC)`,`crons = ["${S}"]`].join(`
`);return{target:n,filename:"wrangler.toml",language:"toml",code:i,notesEn:p,notesZh:b}}case"linux-crontab":{o.hasSeconds&&(p.push("Standard Vixie crontab uses 5 fields; seconds field was omitted."),b.push("標準 Vixie crontab 為 5 欄位格式，已省略秒數欄位。")),y&&(p.push("Standard Vixie cron does not support L or #; use systemd timer or a shell date check."),b.push("標準 Vixie cron 不支援 L 或 #，建議改用 systemd timer 或 shell 日期判斷。")),p.push(`CRON_TZ=${$} is honored by cronie/modern cron daemons.`),b.push(`現代 cronie / crond 支援 CRON_TZ=${$} 指定排程時區。`);const i=[`# ${s} — ${g}`,"SHELL=/bin/bash","PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",`CRON_TZ=${$}`,`${S} ${d} >> /var/log/${t}.log 2>&1`].join(`
`);return{target:n,filename:`${t}.crontab`,language:"bash",code:i,notesEn:p,notesZh:b}}case"systemd-timer":{const{onCalendar:i,approximate:l}=ot(o);l&&(p.push("Nth-weekday (#), weekday-L, or combined DOM+DOW rules may need split OnCalendar= lines."),b.push("# 第 N 個星期、星期 L 或日+週並存規則可能需要拆分為多行 OnCalendar=。")),p.push('Verify with `systemd-analyze calendar "'+i+'"`.'),b.push('可使用 `systemd-analyze calendar "'+i+'"` 驗證觸發時間。');const u=$==="UTC"?`${i} UTC`:`${i} ${$}`,T=[`# /etc/systemd/system/${t}.timer`,"[Unit]",`Description=${s} (${g})`,"","[Timer]",`OnCalendar=${u}`,"Persistent=true",`Unit=${t}.service`,"","[Install]","WantedBy=timers.target","",`# Companion /etc/systemd/system/${t}.service:`,"# [Unit]",`# Description=Run ${s}`,"# [Service]","# Type=oneshot",`# ExecStart=${d}`].join(`
`);return{target:n,filename:`${t}.timer`,language:"ini",code:T,notesEn:p,notesZh:b}}case"kubernetes-cronjob":{o.hasSeconds&&(p.push("Kubernetes batch/v1 CronJob uses 5-field cron; seconds field was omitted."),b.push("Kubernetes batch/v1 CronJob 僅支援 5 欄位，已省略秒數欄位。")),y&&(p.push("Kubernetes CronJob uses robfig/cron 5-field syntax (no L or #)."),b.push("Kubernetes CronJob 使用標準 5 欄位語法，不支援 L 或 #。")),p.push("`spec.timeZone` requires Kubernetes 1.27+ (stable)."),b.push("`spec.timeZone` 需 Kubernetes 1.27 以上版本。");const i=["apiVersion: batch/v1","kind: CronJob","metadata:",`  name: ${t}`,"spec:",`  # ${g}`,`  schedule: "${S}"`,`  timeZone: "${$}"`,"  concurrencyPolicy: Forbid","  successfulJobsHistoryLimit: 3","  failedJobsHistoryLimit: 3","  jobTemplate:","    spec:","      template:","        spec:","          restartPolicy: OnFailure","          containers:",`            - name: ${t}`,`              image: ${m}`,"              command:","                - /bin/sh","                - -c",`                - ${JSON.stringify(d)}`].join(`
`);return{target:n,filename:`${t}-cronjob.yaml`,language:"yaml",code:i,notesEn:p,notesZh:b}}}}function me(e){return e.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,")}function it(e){const n=new TextEncoder;if(n.encode(e).length<=75)return e;const a=[];let o="",s=0;for(const t of e){const d=n.encode(t).length,m=a.length===0?75:74;s+d>m&&o.length>0?(a.push(o),o=t,s=d):(o+=t,s+=d)}return o.length>0&&a.push(o),a.join(`\r
 `)}function ye(e){const n=new Date(e);return`${n.getUTCFullYear()}${oe(n.getUTCMonth()+1)}${oe(n.getUTCDate())}T${oe(n.getUTCHours())}${oe(n.getUTCMinutes())}${oe(n.getUTCSeconds())}Z`}function Me(e,n){var C;const a=typeof e=="string"?F(e):e;if(!a.ok)throw new Error(`Cannot export .ics for invalid cron expression: ${a.original}`);const o=n.timeZone&&P(n.timeZone)?n.timeZone:"UTC",s=Math.max(1,Math.min(200,n.count??20)),t=Math.max(1,n.durationMinutes??30),d=n.fromDate??new Date,m=n.prodId??"-//Nana Studio//CronLoom 1.0.0//EN",$=n.uidDomain??"amiyaaa.com",g=Ae(n.title),S=n.title.trim()||"CronLoom Scheduled Run",p=((C=n.description)==null?void 0:C.trim())||`Cron: ${a.normalized}
Schedule (EN): ${ce(a,"en")}
Schedule (zh-TW): ${ce(a,"zh_TW")}
TimeZone: ${o}`,b=Q(a,{fromTimestampMs:d.getTime(),timeZone:o,count:s}),y=ye(d.getTime()),v=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${m}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH",`X-WR-CALNAME:${me(S)}`,`X-WR-TIMEZONE:${o}`];return b.forEach((k,x)=>{var T;const i=ye(k),l=ye(k+t*6e4),u=`${g}-${k}-${x+1}@${$}`;v.push("BEGIN:VEVENT"),v.push(`UID:${u}`),v.push(`DTSTAMP:${y}`),v.push(`DTSTART:${i}`),v.push(`DTEND:${l}`),v.push(`SUMMARY:${me(S)}`),v.push(`DESCRIPTION:${me(p)}`),(T=n.location)!=null&&T.trim()&&v.push(`LOCATION:${me(n.location.trim())}`),v.push("STATUS:CONFIRMED"),v.push("END:VEVENT")}),v.push("END:VCALENDAR"),`${v.map(it).join(`\r
`)}\r
`}const lt={en:{appName:"CronLoom",appTagline:"Cron & Timezone Schedule Workbench",offlineBadge:"100% Offline",privacyLink:"Privacy",langToggle:"繁體中文",heroExpressionLabel:"Cron Expression (5-field POSIX or 6-field with seconds, or @macro)",heroExpressionPlaceholder:"e.g. 0 9 * * MON-FRI or */15 * * * * or @daily",simulateBtn:"Simulate Runs",copyExprBtn:"Copy Expression",copiedToast:"Copied to clipboard",validBadge:"Valid Cron",invalidBadge:"Syntax Error",fiveFieldBadge:"5-Field Standard",sixFieldBadge:"6-Field (Seconds)",macroBadge:"Macro",bilingualBannerTitle:"Plain-Language Schedule Explanation",explanationEnLabel:"English",explanationZhLabel:"繁體中文",quickPresetsTitle:"Quick Presets",visualBuilderTitle:"Visual Interactive Field Builder",visualBuilderHint:"Click a preset chip for any field or type directly to assemble your cron expression.",enableSecondsLabel:"6-Field (Include Seconds)",fieldSecond:"Second",fieldMinute:"Minute",fieldHour:"Hour",fieldDom:"Day of Month",fieldMonth:"Month",fieldDow:"Day of Week",tabSimulator:"Multi-Timezone Runs",tabCollision:"Collision Checker",tabExport:"DevOps & .ics Export",primaryTzLabel:"Primary Timezone",compareTzLabel:"Compare Timezones",runCountLabel:"Next Runs",startTimeLabel:"Simulate From (Local)",resetNowBtn:"Now",statRunsDay:"Est. Runs / Day",statRunsMonth:"Est. Runs / Month",statDstAlerts:"DST Shift Alerts",statNextIn:"Next Run",dstWarningTitle:"DST Shift Nearby",dstSpringLabel:"Spring Forward (+shift)",dstFallLabel:"Fall Back (-shift)",tableColIndex:"#",tableColDelta:"Interval",tableColUtc:"UTC (ISO-8601)",noRunsMessage:"No upcoming runs found within the lookahead window.",collisionIntro:"Compare multiple cron jobs over the next 30 days to catch exact timestamp overlaps (including cross-timezone collisions).",addJobBtn:"+ Add Job",checkCollisionsBtn:"Check Overlaps",windowDaysLabel:"Window (Days)",jobNamePlaceholder:"Job name",jobExprPlaceholder:"Cron expression",removeJobBtn:"Remove",collisionNoneTitle:"Zero Collisions Detected",collisionNoneDesc:"None of the valid jobs fire on the exact same second within this window.",collisionFoundTitle:"Collisions Found",collisionInvalidNotice:"Invalid job expressions skipped:",collisionColTime:"Collision Time",collisionColUtc:"UTC",collisionColJobs:"Colliding Jobs",devopsTitle:"Copy-Ready DevOps Config Snippets",devopsJobNameLabel:"Job / Workflow Name",devopsCommandLabel:"Command / Script",devopsImageLabel:"Container Image (K8s)",copyCodeBtn:"Copy Snippet",icsTitle:"Export Upcoming Runs as .ics Calendar (RFC-5545)",icsEventTitleLabel:"Calendar Event Title",icsDurationLabel:"Duration (min)",icsCountLabel:"Events to Export",downloadIcsBtn:"Download .ics File",copyIcsBtn:"Copy Raw .ics",shortcutsHint:"Shortcuts: Ctrl+Enter simulate · Ctrl+Shift+C copy cron · Alt+1/2/3 switch tabs",footerText:"CronLoom v1.0.0 · Nana Studio · Runs 100% locally in your browser with zero telemetry."},zh_TW:{appName:"CronLoom",appTagline:"Cron 排程與多時區模擬工作台",offlineBadge:"100% 本機離線",privacyLink:"隱私權政策",langToggle:"English",heroExpressionLabel:"Cron 表達式（支援 5 欄位、含秒 6 欄位與 @macro 巨集）",heroExpressionPlaceholder:"例如 0 9 * * MON-FRI、*/15 * * * * 或 @daily",simulateBtn:"模擬排程",copyExprBtn:"複製表達式",copiedToast:"已複製到剪貼簿",validBadge:"語法有效",invalidBadge:"語法錯誤",fiveFieldBadge:"5 欄位標準",sixFieldBadge:"6 欄位（含秒）",macroBadge:"巨集",bilingualBannerTitle:"雙語白話排程解說",explanationEnLabel:"English",explanationZhLabel:"繁體中文",quickPresetsTitle:"常用排程範本",visualBuilderTitle:"視覺化欄位建構器",visualBuilderHint:"點選各欄位快速晶片或直接輸入，即可即時組裝並驗證 Cron 表達式。",enableSecondsLabel:"6 欄位模式（含秒）",fieldSecond:"秒",fieldMinute:"分",fieldHour:"時",fieldDom:"日（月內）",fieldMonth:"月",fieldDow:"星期",tabSimulator:"多時區執行模擬",tabCollision:"排程衝突偵測",tabExport:"DevOps 設定與 .ics",primaryTzLabel:"主排程時區",compareTzLabel:"對照時區",runCountLabel:"顯示次數",startTimeLabel:"起算時間（本機）",resetNowBtn:"重設現在",statRunsDay:"預估每日次數",statRunsMonth:"預估每月次數",statDstAlerts:"日光節約警示",statNextIn:"下次執行",dstWarningTitle:"鄰近日光節約切換",dstSpringLabel:"夏令撥快（Spring Forward）",dstFallLabel:"冬令撥慢（Fall Back）",tableColIndex:"#",tableColDelta:"間隔",tableColUtc:"UTC (ISO-8601)",noRunsMessage:"在檢索年限內找不到符合條件的執行時間。",collisionIntro:"同時比對多組 Cron 任務未來 30 天內的執行時間，即時揪出跨時區完全重疊的撞車時段。",addJobBtn:"+ 新增任務",checkCollisionsBtn:"偵測重疊",windowDaysLabel:"比對天數",jobNamePlaceholder:"任務名稱",jobExprPlaceholder:"Cron 表達式",removeJobBtn:"移除",collisionNoneTitle:"未偵測到排程重疊",collisionNoneDesc:"在指定天數視窗內，各有效任務均無同秒觸發的衝突。",collisionFoundTitle:"偵測到重疊次數",collisionInvalidNotice:"已略過無效表達式的任務：",collisionColTime:"重疊時間",collisionColUtc:"UTC",collisionColJobs:"重疊任務",devopsTitle:"即拷即用 DevOps 設定檔產生器",devopsJobNameLabel:"任務／工作流程名稱",devopsCommandLabel:"執行指令／腳本",devopsImageLabel:"容器映像（K8s）",copyCodeBtn:"複製設定碼",icsTitle:"匯出未來執行排程為 .ics 行事曆（RFC-5545）",icsEventTitleLabel:"行事曆事件標題",icsDurationLabel:"事件時長（分鐘）",icsCountLabel:"匯出筆數",downloadIcsBtn:"下載 .ics 檔案",copyIcsBtn:"複製 .ics 原文",shortcutsHint:"快捷鍵：Ctrl+Enter 模擬 · Ctrl+Shift+C 複製表達式 · Alt+1/2/3 切換分頁",footerText:"CronLoom v1.0.0 · Nana Studio · 100% 瀏覽器本機運作，零追蹤零上傳。"}};function f(e,n){return lt[e][n]}const rt=[{id:"weekday-9am",labelEn:"Weekdays 09:00",labelZh:"平日 09:00",expression:"0 9 * * MON-FRI"},{id:"every-15m",labelEn:"Every 15 min",labelZh:"每 15 分鐘",expression:"*/15 * * * *"},{id:"last-dom",labelEn:"Last day of month",labelZh:"每月最後一天",expression:"0 23 L * *"},{id:"first-monday",labelEn:"1st Monday 09:00",labelZh:"每月第一個週一",expression:"0 9 * * MON#1"},{id:"last-friday",labelEn:"Last Friday 17:00",labelZh:"每月最後週五",expression:"0 17 * * FRIL"},{id:"every-10s",labelEn:"Every 10s (6-field)",labelZh:"每 10 秒（6 欄）",expression:"*/10 * * * * *"},{id:"leap-day",labelEn:"Leap Day Feb 29",labelZh:"閏年 2/29",expression:"0 0 29 2 *"},{id:"macro-daily",labelEn:"@daily macro",labelZh:"@daily 每日零點",expression:"@daily"}],ct={second:[{value:"0",labelEn:":00",labelZh:"0 秒"},{value:"*",labelEn:"Every s",labelZh:"每秒"},{value:"*/10",labelEn:"Every 10s",labelZh:"每 10 秒"},{value:"*/30",labelEn:"Every 30s",labelZh:"每 30 秒"}],minute:[{value:"0",labelEn:":00",labelZh:"整點"},{value:"*",labelEn:"Every m",labelZh:"每分"},{value:"*/5",labelEn:"*/5",labelZh:"每 5 分"},{value:"*/15",labelEn:"*/15",labelZh:"每 15 分"},{value:"0,30",labelEn:":00, :30",labelZh:"0,30 分"}],hour:[{value:"*",labelEn:"Every h",labelZh:"每時"},{value:"0",labelEn:"00:00",labelZh:"午夜 0 時"},{value:"9",labelEn:"09:00",labelZh:"上午 9 時"},{value:"9-17",labelEn:"09–17",labelZh:"9–17 時"},{value:"*/6",labelEn:"*/6",labelZh:"每 6 時"}],dayOfMonth:[{value:"*",labelEn:"Every day",labelZh:"每日"},{value:"1",labelEn:"1st",labelZh:"1 日"},{value:"1,15",labelEn:"1st & 15th",labelZh:"1 與 15 日"},{value:"L",labelEn:"Last (L)",labelZh:"月底 (L)"}],month:[{value:"*",labelEn:"Every mo",labelZh:"每月"},{value:"1",labelEn:"JAN",labelZh:"1 月"},{value:"1,4,7,10",labelEn:"Quarterly",labelZh:"每季"},{value:"JAN-JUN",labelEn:"H1",labelZh:"上半年"}],dayOfWeek:[{value:"*",labelEn:"Every dow",labelZh:"不限"},{value:"MON-FRI",labelEn:"Mon–Fri",labelZh:"週一至五"},{value:"SAT,SUN",labelEn:"Weekend",labelZh:"週末"},{value:"MON#1",labelEn:"1st Mon",labelZh:"第 1 週一"},{value:"FRIL",labelEn:"Last Fri",labelZh:"最後週五"}]},dt=[{id:"github-actions",label:"GitHub Actions"},{id:"cloudflare-workers",label:"Cloudflare Workers"},{id:"linux-crontab",label:"Linux crontab"},{id:"systemd-timer",label:"systemd .timer"},{id:"kubernetes-cronjob",label:"Kubernetes CronJob"}],ut=[{id:"job-1",name:"DB Nightly Snapshot",expression:"0 2 * * *",timeZone:"UTC"},{id:"job-2",name:"APAC Billing Sync",expression:"0 10 * * *",timeZone:"Asia/Hong_Kong"},{id:"job-3",name:"Metrics Rollup",expression:"*/30 * * * *",timeZone:"UTC"}],Ue="cronloom.locale",Re="cronloom.primaryTz";function mt(){try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone;if(e&&P(e))return e}catch{}return"UTC"}function Ne(e){const n=a=>String(a).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function $e(e){const n=new Date(e);return Number.isNaN(n.getTime())?new Date:n}function c(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ft(e,n){if(e===null)return"—";const a=Math.round(e/1e3);if(a<60)return n==="en"?`+${a}s`:`+${a} 秒`;const o=Math.floor(a/60);if(o<60)return n==="en"?`+${o}m`:`+${o} 分`;const s=Math.floor(o/60),t=o%60;if(s<48)return t===0?n==="en"?`+${s}h`:`+${s} 小時`:n==="en"?`+${s}h ${t}m`:`+${s} 時 ${t} 分`;const d=Math.floor(s/24),m=s%24;return m===0?n==="en"?`+${d}d`:`+${d} 天`:n==="en"?`+${d}d ${m}h`:`+${d} 天 ${m} 時`}function pt(){try{const e=window.localStorage.getItem(Ue);if(e==="en"||e==="zh_TW")return e}catch{}return"en"}function ht(e){try{const n=window.localStorage.getItem(Re);if(n&&P(n))return n}catch{}return e}function bt(e){const n=mt(),a=Array.from(new Set([n,...ze])),o=ht(n),s=Array.from(new Set([o,"UTC","Asia/Hong_Kong","America/New_York","Europe/London"])).slice(0,4),t={locale:pt(),expression:"0 9 * * MON-FRI",useSixFields:!1,activeTab:"simulator",primaryTimeZone:o,compareTimeZones:s,runCount:20,startIsoLocal:Ne(new Date),collisionJobs:ut.map(i=>({...i})),collisionWindowDays:30,devopsTarget:"github-actions",devopsJobName:"nightly-sync",devopsCommand:"npm run sync:prod",devopsImage:"node:22-alpine",icsTitle:"CronLoom Scheduled Maintenance",icsDurationMinutes:30,icsCount:20,toastMessage:""};let d,m=t.collisionJobs.length+1;function $(i){t.toastMessage=i;const l=e.querySelector("[data-toast]");l&&(l.textContent=i,l.classList.add("visible")),d!==void 0&&window.clearTimeout(d),d=window.setTimeout(()=>{t.toastMessage="";const u=e.querySelector("[data-toast]");u&&u.classList.remove("visible")},2200)}async function g(i){try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(i);else{const l=document.createElement("textarea");l.value=i,l.style.position="fixed",l.style.opacity="0",document.body.appendChild(l),l.select(),document.execCommand("copy"),document.body.removeChild(l)}$(f(t.locale,"copiedToast"))}catch{$(f(t.locale,"copiedToast"))}}function S(){const i=F(t.expression),u=(i.macro?i.normalized:t.expression.trim()).split(/\s+/).filter(Boolean);return t.useSixFields?u.length===6?u:u.length===5?["0",...u]:["0","*","*","*","*","*"]:u.length===5?u:u.length===6?u.slice(1):["*","*","*","*","*"]}function p(i,l){const u=S();u[i]=l.trim()||"*",t.expression=u.join(" "),y()}function b(){const i=F(t.expression);if(!i.ok)return;const l=Me(i,{title:t.icsTitle,durationMinutes:t.icsDurationMinutes,count:t.icsCount,timeZone:t.primaryTimeZone,fromDate:$e(t.startIsoLocal)}),u=new Blob([l],{type:"text/calendar;charset=utf-8"}),T=URL.createObjectURL(u),r=document.createElement("a"),w=t.icsTitle.toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"")||"cronloom-schedule";r.href=T,r.download=`${w}.ics`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(T)}function y(){const i=document.activeElement,l=i==null?void 0:i.dataset.focusKey,u=i instanceof HTMLInputElement?i.selectionStart:null,T=i instanceof HTMLInputElement?i.selectionEnd:null;document.documentElement.lang=t.locale==="zh_TW"?"zh-Hant":"en";const r=t.locale,w=F(t.expression),O=ce(w,"en"),E=ce(w,"zh_TW"),L=$e(t.startIsoLocal),N=tt(w,{primaryTimeZone:t.primaryTimeZone,compareTimeZones:t.compareTimeZones,count:t.runCount,fromDate:L}),W=t.useSixFields?[{name:"second",labelKey:"fieldSecond"},{name:"minute",labelKey:"fieldMinute"},{name:"hour",labelKey:"fieldHour"},{name:"dayOfMonth",labelKey:"fieldDom"},{name:"month",labelKey:"fieldMonth"},{name:"dayOfWeek",labelKey:"fieldDow"}]:[{name:"minute",labelKey:"fieldMinute"},{name:"hour",labelKey:"fieldHour"},{name:"dayOfMonth",labelKey:"fieldDom"},{name:"month",labelKey:"fieldMonth"},{name:"dayOfWeek",labelKey:"fieldDow"}],R=S(),Z=W.map((h,I)=>{var Se;const j=R[I]??"*",de=(Se=w.fields)==null?void 0:Se[h.name],Pe=de?V(de,r):"—",_e=w.diagnostics.some(q=>q.field===h.name),je=ct[h.name].map(q=>`
            <button
              type="button"
              class="chip ${j.toUpperCase()===q.value.toUpperCase()?"chip-active":""}"
              data-field-chip="${I}"
              data-chip-value="${c(q.value)}"
            >${c(r==="en"?q.labelEn:q.labelZh)}</button>`).join("");return`
          <div class="field-card ${_e?"field-card-error":""}">
            <div class="field-card-head">
              <span class="field-label">${c(f(r,h.labelKey))}</span>
              <span class="field-hint">${c(Pe)}</span>
            </div>
            <input
              type="text"
              class="field-token-input mono"
              value="${c(j)}"
              data-field-input="${I}"
              data-focus-key="field-${h.name}"
              aria-label="${c(f(r,h.labelKey))}"
            />
            <div class="chip-row">${je}</div>
          </div>
        `}).join(""),ee=w.ok?"":`
        <div class="diag-box" role="alert">
          ${w.diagnostics.map(h=>`
              <div class="diag-item">
                <span class="diag-code">${c(h.code)}</span>
                <span>${c(r==="en"?h.messageEn:h.messageZh)}</span>
              </div>
            `).join("")}
        </div>
      `,G=N.compareTimeZones,te=`
      <section class="panel" aria-label="${c(f(r,"tabSimulator"))}">
        <div class="controls-grid">
          <label class="control-group">
            <span>${c(f(r,"primaryTzLabel"))}</span>
            <select data-action="primary-tz">
              ${a.map(h=>`<option value="${c(h)}" ${h===t.primaryTimeZone?"selected":""}>${c(h)}</option>`).join("")}
            </select>
          </label>

          <label class="control-group">
            <span>${c(f(r,"runCountLabel"))}</span>
            <select data-action="run-count">
              ${[10,20,50].map(h=>`<option value="${h}" ${h===t.runCount?"selected":""}>${h}</option>`).join("")}
            </select>
          </label>

          <label class="control-group">
            <span>${c(f(r,"startTimeLabel"))}</span>
            <div class="inline-control">
              <input
                type="datetime-local"
                value="${c(t.startIsoLocal)}"
                data-action="start-time"
                data-focus-key="start-time"
              />
              <button type="button" class="btn-secondary btn-sm" data-action="reset-now">${c(f(r,"resetNowBtn"))}</button>
            </div>
          </label>
        </div>

        <div class="tz-pills-bar">
          <span class="tz-pills-label">${c(f(r,"compareTzLabel"))}:</span>
          <div class="tz-pills">
            ${a.map(h=>`<button type="button" class="pill ${t.compareTimeZones.includes(h)?"pill-active":""}" data-toggle-tz="${c(h)}">${c(h)}</button>`).join("")}
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-label">${c(f(r,"statRunsDay"))}</span>
            <strong class="stat-value mono">${N.stats.estimatedRunsPerDay}</strong>
          </div>
          <div class="stat-card">
            <span class="stat-label">${c(f(r,"statRunsMonth"))}</span>
            <strong class="stat-value mono">${N.stats.estimatedRunsPerMonth}</strong>
          </div>
          <div class="stat-card ${N.dstAlertsCount>0?"stat-card-warn":""}">
            <span class="stat-label">${c(f(r,"statDstAlerts"))}</span>
            <strong class="stat-value mono">${N.dstAlertsCount}</strong>
          </div>
          <div class="stat-card">
            <span class="stat-label">${c(f(r,"statNextIn"))}</span>
            <strong class="stat-value stat-value-sm mono">${N.runs[0]?c(N.runs[0].primaryFormatted.slice(0,19)):"—"}</strong>
          </div>
        </div>

        ${N.runs.length===0?`<p class="empty-note">${c(f(r,"noRunsMessage"))}</p>`:`
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${c(f(r,"tableColIndex"))}</th>
                  <th>${c(f(r,"tableColDelta"))}</th>
                  <th>${c(f(r,"tableColUtc"))}</th>
                  ${G.filter(h=>h!=="UTC").map(h=>`<th>${c(h)}${h===t.primaryTimeZone?" ★":""}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${N.runs.map(h=>`
                  <tr>
                    <td class="mono muted">${h.index}</td>
                    <td class="mono muted">${c(ft(h.deltaFromPreviousMs,r))}</td>
                    <td class="mono">${c(h.isoUtc)}</td>
                    ${G.filter(I=>I!=="UTC").map(I=>{const j=h.byTimeZone[I],de=j.dstShift?`<span class="dst-badge" title="${c(f(r,"dstWarningTitle"))}">${c(j.dstShift.kind==="spring_forward_near"?f(r,"dstSpringLabel"):f(r,"dstFallLabel"))}</span>`:"";return`<td class="mono">${c(j.formatted)} ${de}</td>`}).join("")}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `,A=t.activeTab==="collision"?nt(t.collisionJobs,{fromDate:L,windowDays:t.collisionWindowDays,primaryTimeZone:t.primaryTimeZone}):null,H=A?`
      <section class="panel" aria-label="${c(f(r,"tabCollision"))}">
        <p class="panel-intro">${c(f(r,"collisionIntro"))}</p>
        <div class="collision-toolbar">
          <button type="button" class="btn-primary btn-sm" data-action="add-job">${c(f(r,"addJobBtn"))}</button>
          <label class="inline-select">
            <span>${c(f(r,"windowDaysLabel"))}</span>
            <select data-action="collision-window">
              ${[7,30,90].map(h=>`<option value="${h}" ${h===t.collisionWindowDays?"selected":""}>${h}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="job-list">
          ${t.collisionJobs.map(h=>`
            <div class="job-row">
              <input
                type="text"
                value="${c(h.name)}"
                placeholder="${c(f(r,"jobNamePlaceholder"))}"
                data-job-field="name"
                data-job-id="${c(h.id)}"
                data-focus-key="job-name-${c(h.id)}"
              />
              <input
                type="text"
                class="mono"
                value="${c(h.expression)}"
                placeholder="${c(f(r,"jobExprPlaceholder"))}"
                data-job-field="expression"
                data-job-id="${c(h.id)}"
                data-focus-key="job-expr-${c(h.id)}"
              />
              <select data-job-field="timeZone" data-job-id="${c(h.id)}">
                ${a.map(I=>`<option value="${c(I)}" ${(h.timeZone??t.primaryTimeZone)===I?"selected":""}>${c(I)}</option>`).join("")}
              </select>
              <button type="button" class="btn-danger btn-sm" data-remove-job="${c(h.id)}">${c(f(r,"removeJobBtn"))}</button>
            </div>
          `).join("")}
        </div>

        ${A.invalidJobs.length>0?`<div class="diag-box">${c(f(r,"collisionInvalidNotice"))} ${A.invalidJobs.map(h=>c(h.name||h.expression)).join(", ")}</div>`:""}

        ${A.collisions.length===0?`
            <div class="status-banner status-ok">
              <strong>${c(f(r,"collisionNoneTitle"))}</strong>
              <span>${c(f(r,"collisionNoneDesc"))}</span>
            </div>
          `:`
            <div class="status-banner status-warn">
              <strong>${c(f(r,"collisionFoundTitle"))}: ${A.collisions.length}${A.truncated?"+":""}</strong>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>${c(f(r,"collisionColTime"))} (${c(t.primaryTimeZone)})</th>
                    <th>${c(f(r,"collisionColUtc"))}</th>
                    <th>${c(f(r,"collisionColJobs"))}</th>
                  </tr>
                </thead>
                <tbody>
                  ${A.collisions.slice(0,50).map(h=>`
                    <tr>
                      <td class="mono">${c(h.formattedPrimary)}</td>
                      <td class="mono muted">${c(h.isoUtc)}</td>
                      <td>${h.jobNames.map(I=>`<span class="job-tag">${c(I)}</span>`).join(" ")}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `}
      </section>
    `:"",J=Le(w,t.devopsTarget,{jobName:t.devopsJobName,command:t.devopsCommand,image:t.devopsImage,timeZone:t.primaryTimeZone}),_=r==="en"?J.notesEn:J.notesZh,Te=`
      <section class="panel" aria-label="${c(f(r,"tabExport"))}">
        <div class="export-split">
          <div class="export-block">
            <h2>${c(f(r,"devopsTitle"))}</h2>
            <div class="target-tabs">
              ${dt.map(h=>`
                <button
                  type="button"
                  class="pill ${h.id===t.devopsTarget?"pill-active":""}"
                  data-devops-target="${h.id}"
                >${c(h.label)}</button>
              `).join("")}
            </div>

            <div class="controls-grid controls-grid-3">
              <label class="control-group">
                <span>${c(f(r,"devopsJobNameLabel"))}</span>
                <input
                  type="text"
                  value="${c(t.devopsJobName)}"
                  data-export-field="devopsJobName"
                  data-focus-key="devops-job-name"
                />
              </label>
              <label class="control-group">
                <span>${c(f(r,"devopsCommandLabel"))}</span>
                <input
                  type="text"
                  class="mono"
                  value="${c(t.devopsCommand)}"
                  data-export-field="devopsCommand"
                  data-focus-key="devops-command"
                />
              </label>
              <label class="control-group">
                <span>${c(f(r,"devopsImageLabel"))}</span>
                <input
                  type="text"
                  class="mono"
                  value="${c(t.devopsImage)}"
                  data-export-field="devopsImage"
                  data-focus-key="devops-image"
                />
              </label>
            </div>

            <div class="code-shell">
              <div class="code-header">
                <span class="mono">${c(J.filename)}</span>
                <button type="button" class="btn-primary btn-sm" data-action="copy-snippet">${c(f(r,"copyCodeBtn"))}</button>
              </div>
              <pre class="code-pre"><code>${c(J.code)}</code></pre>
            </div>

            <ul class="notes-list">
              ${_.map(h=>`<li>${c(h)}</li>`).join("")}
            </ul>
          </div>

          <div class="export-block ics-block">
            <h2>${c(f(r,"icsTitle"))}</h2>
            <div class="controls-grid controls-grid-3">
              <label class="control-group">
                <span>${c(f(r,"icsEventTitleLabel"))}</span>
                <input
                  type="text"
                  value="${c(t.icsTitle)}"
                  data-export-field="icsTitle"
                  data-focus-key="ics-title"
                />
              </label>
              <label class="control-group">
                <span>${c(f(r,"icsDurationLabel"))}</span>
                <input
                  type="number"
                  min="1"
                  max="1440"
                  value="${t.icsDurationMinutes}"
                  data-export-field="icsDurationMinutes"
                  data-focus-key="ics-duration"
                />
              </label>
              <label class="control-group">
                <span>${c(f(r,"icsCountLabel"))}</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value="${t.icsCount}"
                  data-export-field="icsCount"
                  data-focus-key="ics-count"
                />
              </label>
            </div>
            <div class="ics-actions">
              <button type="button" class="btn-primary" data-action="download-ics" ${w.ok?"":"disabled"}>${c(f(r,"downloadIcsBtn"))}</button>
              <button type="button" class="btn-secondary" data-action="copy-ics" ${w.ok?"":"disabled"}>${c(f(r,"copyIcsBtn"))}</button>
            </div>
          </div>
        </div>
      </section>
    `;if(e.innerHTML=`
      <div class="app-shell">
        <header class="topbar">
          <div class="brand">
            <img src="./icon.svg" alt="CronLoom" width="34" height="34" />
            <div>
              <div class="brand-title-row">
                <h1>${c(f(r,"appName"))}</h1>
                <span class="badge badge-accent">${c(f(r,"offlineBadge"))}</span>
              </div>
              <p class="brand-sub">${c(f(r,"appTagline"))}</p>
            </div>
          </div>
          <nav class="topbar-actions" aria-label="Primary actions">
            <button type="button" class="btn-secondary btn-sm" data-action="toggle-lang">${c(f(r,"langToggle"))}</button>
            <a class="btn-ghost btn-sm" href="./privacy.html">${c(f(r,"privacyLink"))}</a>
          </nav>
        </header>

        <main class="main-content">
          <section class="hero-card">
            <div class="hero-label-row">
              <label for="cron-input" class="hero-label">${c(f(r,"heroExpressionLabel"))}</label>
              <div class="badge-group">
                <span class="badge ${w.ok?"badge-ok":"badge-err"}">${c(w.ok?f(r,"validBadge"):f(r,"invalidBadge"))}</span>
                ${w.ok?`<span class="badge badge-neutral">${c(w.hasSeconds?f(r,"sixFieldBadge"):f(r,"fiveFieldBadge"))}</span>`:""}
                ${w.macro?`<span class="badge badge-accent">${c(f(r,"macroBadge"))}: ${c(w.macro)}</span>`:""}
              </div>
            </div>

            <div class="hero-input-row">
              <input
                id="cron-input"
                type="text"
                class="cron-input mono ${w.ok?"":"cron-input-error"}"
                value="${c(t.expression)}"
                placeholder="${c(f(r,"heroExpressionPlaceholder"))}"
                spellcheck="false"
                autocomplete="off"
                data-action="cron-input"
                data-focus-key="cron-input"
              />
              <button type="button" class="btn-primary" data-action="simulate">${c(f(r,"simulateBtn"))}</button>
              <button type="button" class="btn-secondary" data-action="copy-expr">${c(f(r,"copyExprBtn"))}</button>
            </div>

            ${ee}

            <div class="explain-banner">
              <div class="explain-banner-title">${c(f(r,"bilingualBannerTitle"))}</div>
              <div class="explain-grid">
                <div class="explain-col">
                  <span class="explain-lang">${c(f(r,"explanationEnLabel"))}</span>
                  <p class="explain-text">${c(O)}</p>
                </div>
                <div class="explain-col">
                  <span class="explain-lang">${c(f(r,"explanationZhLabel"))}</span>
                  <p class="explain-text">${c(E)}</p>
                </div>
              </div>
            </div>

            <div class="presets-bar">
              <span class="presets-title">${c(f(r,"quickPresetsTitle"))}:</span>
              <div class="presets-list">
                ${rt.map(h=>`
                  <button
                    type="button"
                    class="preset-btn ${t.expression.trim()===h.expression?"preset-btn-active":""}"
                    data-preset-expr="${c(h.expression)}"
                  >
                    <span>${c(r==="en"?h.labelEn:h.labelZh)}</span>
                    <code class="mono">${c(h.expression)}</code>
                  </button>
                `).join("")}
              </div>
            </div>
          </section>

          <section class="builder-card">
            <div class="builder-header">
              <div>
                <h2>${c(f(r,"visualBuilderTitle"))}</h2>
                <p class="muted">${c(f(r,"visualBuilderHint"))}</p>
              </div>
              <label class="toggle-check">
                <input type="checkbox" ${t.useSixFields?"checked":""} data-action="toggle-seconds" />
                <span>${c(f(r,"enableSecondsLabel"))}</span>
              </label>
            </div>
            <div class="builder-grid ${t.useSixFields?"builder-grid-6":"builder-grid-5"}">
              ${Z}
            </div>
          </section>

          <section class="workbench-tabs-shell">
            <div class="tab-bar" role="tablist">
              <button type="button" role="tab" aria-selected="${t.activeTab==="simulator"}" class="tab-btn ${t.activeTab==="simulator"?"tab-btn-active":""}" data-tab="simulator">
                <span>1. ${c(f(r,"tabSimulator"))}</span>
              </button>
              <button type="button" role="tab" aria-selected="${t.activeTab==="collision"}" class="tab-btn ${t.activeTab==="collision"?"tab-btn-active":""}" data-tab="collision">
                <span>2. ${c(f(r,"tabCollision"))}</span>
              </button>
              <button type="button" role="tab" aria-selected="${t.activeTab==="export"}" class="tab-btn ${t.activeTab==="export"?"tab-btn-active":""}" data-tab="export">
                <span>3. ${c(f(r,"tabExport"))}</span>
              </button>
            </div>

            ${t.activeTab==="simulator"?te:""}
            ${t.activeTab==="collision"?H:""}
            ${t.activeTab==="export"?Te:""}
          </section>
        </main>

        <footer class="footer">
          <div class="shortcuts-bar">${c(f(r,"shortcutsHint"))}</div>
          <div class="footer-row">
            <span>${c(f(r,"footerText"))}</span>
            <a href="./privacy.html">${c(f(r,"privacyLink"))}</a>
          </div>
        </footer>

        <div class="toast ${t.toastMessage?"visible":""}" role="status" aria-live="polite" data-toast>${c(t.toastMessage)}</div>
      </div>
    `,l){const h=e.querySelector(`[data-focus-key="${l}"]`);if(h&&(h.focus(),h instanceof HTMLInputElement&&u!==null&&T!==null))try{h.setSelectionRange(u,T)}catch{}}}const v=i=>{const l=i.target;if(l){if(l instanceof HTMLInputElement&&l.dataset.action==="cron-input"){t.expression=l.value;const u=l.value.trim().split(/\s+/).filter(Boolean);u.length===6?t.useSixFields=!0:(u.length===5||l.value.trim().startsWith("@"))&&(t.useSixFields=!1),y();return}if(l instanceof HTMLInputElement&&l.dataset.fieldInput!==void 0){const u=Number.parseInt(l.dataset.fieldInput,10);p(u,l.value);return}if(l instanceof HTMLInputElement&&l.dataset.action==="start-time"){t.startIsoLocal=l.value,y();return}if((l instanceof HTMLInputElement||l instanceof HTMLSelectElement)&&l.dataset.jobField&&l.dataset.jobId){const u=t.collisionJobs.find(T=>T.id===l.dataset.jobId);if(u){const T=l.dataset.jobField;u[T]=l.value,y()}return}if(l instanceof HTMLInputElement&&l.dataset.exportField){const u=l.dataset.exportField;u==="devopsJobName"?t.devopsJobName=l.value:u==="devopsCommand"?t.devopsCommand=l.value:u==="devopsImage"?t.devopsImage=l.value:u==="icsTitle"?t.icsTitle=l.value:u==="icsDurationMinutes"?t.icsDurationMinutes=Math.max(1,Number.parseInt(l.value,10)||30):u==="icsCount"&&(t.icsCount=Math.max(1,Math.min(100,Number.parseInt(l.value,10)||20))),y()}}},C=i=>{const l=i.target;if(l){if(l instanceof HTMLInputElement&&l.dataset.action==="toggle-seconds"){const u=S();t.useSixFields=l.checked,t.useSixFields&&u.length===5?t.expression=["0",...u].join(" "):!t.useSixFields&&u.length===6&&(t.expression=u.slice(1).join(" ")),y();return}if(l instanceof HTMLSelectElement&&l.dataset.action==="primary-tz"){t.primaryTimeZone=l.value,t.compareTimeZones.includes(l.value)||(t.compareTimeZones=[l.value,...t.compareTimeZones]);try{window.localStorage.setItem(Re,t.primaryTimeZone)}catch{}y();return}if(l instanceof HTMLSelectElement&&l.dataset.action==="run-count"){t.runCount=Number.parseInt(l.value,10)||20,y();return}if(l instanceof HTMLSelectElement&&l.dataset.action==="collision-window"){t.collisionWindowDays=Number.parseInt(l.value,10)||30,y();return}if(l instanceof HTMLSelectElement&&l.dataset.jobField==="timeZone"&&l.dataset.jobId){const u=t.collisionJobs.find(T=>T.id===l.dataset.jobId);u&&(u.timeZone=l.value,y())}}},k=i=>{var T;const l=(T=i.target)==null?void 0:T.closest("button, [data-action], [data-tab], [data-preset-expr], [data-field-chip], [data-toggle-tz], [data-remove-job], [data-devops-target]");if(!l)return;const u=l.dataset.action;if(u==="toggle-lang"){t.locale=t.locale==="en"?"zh_TW":"en";try{window.localStorage.setItem(Ue,t.locale)}catch{}y();return}if(u==="simulate"){y(),$(t.locale==="en"?"Simulation updated":"已更新排程模擬");return}if(u==="copy-expr"){g(t.expression.trim());return}if(u==="reset-now"){t.startIsoLocal=Ne(new Date),y();return}if(u==="add-job"){t.collisionJobs.push({id:`job-${m++}`,name:`Job #${m-1}`,expression:"0 * * * *",timeZone:t.primaryTimeZone}),y();return}if(u==="copy-snippet"){const r=Le(t.expression,t.devopsTarget,{jobName:t.devopsJobName,command:t.devopsCommand,image:t.devopsImage,timeZone:t.primaryTimeZone});g(r.code);return}if(u==="download-ics"){b();return}if(u==="copy-ics"){const r=F(t.expression);if(r.ok){const w=Me(r,{title:t.icsTitle,durationMinutes:t.icsDurationMinutes,count:t.icsCount,timeZone:t.primaryTimeZone,fromDate:$e(t.startIsoLocal)});g(w)}return}if(l.dataset.presetExpr){t.expression=l.dataset.presetExpr;const r=t.expression.trim().split(/\s+/);t.useSixFields=r.length===6,y();return}if(l.dataset.fieldChip!==void 0&&l.dataset.chipValue!==void 0){p(Number.parseInt(l.dataset.fieldChip,10),l.dataset.chipValue);return}if(l.dataset.tab){t.activeTab=l.dataset.tab,y();return}if(l.dataset.toggleTz){const r=l.dataset.toggleTz;t.compareTimeZones.includes(r)?r!==t.primaryTimeZone&&t.compareTimeZones.length>1&&(t.compareTimeZones=t.compareTimeZones.filter(w=>w!==r)):t.compareTimeZones=[...t.compareTimeZones,r],y();return}if(l.dataset.removeJob){t.collisionJobs.length>1&&(t.collisionJobs=t.collisionJobs.filter(r=>r.id!==l.dataset.removeJob),y());return}l.dataset.devopsTarget&&(t.devopsTarget=l.dataset.devopsTarget,y())},x=i=>{if((i.ctrlKey||i.metaKey)&&i.key==="Enter"){i.preventDefault(),y(),$(t.locale==="en"?"Simulation refreshed":"已重新模擬排程");return}if((i.ctrlKey||i.metaKey)&&i.shiftKey&&i.key.toLowerCase()==="c"){i.preventDefault(),g(t.expression.trim());return}i.altKey&&i.key==="1"?(i.preventDefault(),t.activeTab="simulator",y()):i.altKey&&i.key==="2"?(i.preventDefault(),t.activeTab="collision",y()):i.altKey&&i.key==="3"&&(i.preventDefault(),t.activeTab="export",y())};return e.addEventListener("input",v),e.addEventListener("change",C),e.addEventListener("click",k),window.addEventListener("keydown",x),y(),()=>{e.removeEventListener("input",v),e.removeEventListener("change",C),e.removeEventListener("click",k),window.removeEventListener("keydown",x),d!==void 0&&window.clearTimeout(d)}}const We=document.getElementById("app");We&&bt(We);
