import"./main-NMzzeZvH.js";const be=/^(<{7,})(?:[ \t]+(.*))?$/,ye=/^(\|{7,})(?:[ \t]+(.*))?$/,ve=/^(={7,})[ \t]*$/,Le=/^(>{7,})(?:[ \t]+(.*))?$/;function $e(e){const a=e.includes(`\r
`)?`\r
`:`
`,t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`);if(t.length===0)return{lines:[],lineEnding:a,hasTrailingNewline:!1};const i=t.endsWith(`
`);return{lines:(i?t.slice(0,-1):t).split(`
`),lineEnding:a,hasTrailingNewline:i}}function ke(e){const a=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`);return a.length===0?[]:(a.endsWith(`
`)?a.slice(0,-1):a).split(`
`)}function J(e){var r,s,b;const{lines:a,lineEnding:t,hasTrailingNewline:i}=$e(e),l=[],o=[],c=[];let g=[],u=1,n=null;const y=()=>{g.length>0&&(l.push({type:"context",startLine:u,lines:g}),g=[])},p=(h,d)=>{d.length!==0&&(g.length===0&&(u=h),g.push(...d))};for(let h=0;h<a.length;h++){const d=a[h],m=h+1,f=be.exec(d),v=ye.exec(d),L=ve.exec(d),k=Le.exec(d);if(n===null){f?(y(),n={state:"ours",markerLength:f[1].length,startLine:m,oursLabel:(f[2]??"").trim(),baseLabel:null,oursLines:[],baseLines:null,theirsLines:[],rawLines:[d]}):v?(c.push({code:"UNEXPECTED_BASE_MARKER",line:m,message:`Unexpected diff3 base marker "|||||||" at line ${m} outside any conflict block.`}),p(m,[d])):L?(c.push({code:"UNEXPECTED_SEPARATOR_MARKER",line:m,message:`Unexpected conflict separator "=======" at line ${m} outside any conflict block.`}),p(m,[d])):k?(c.push({code:"UNEXPECTED_END_MARKER",line:m,message:`Unexpected conflict end marker ">>>>>>>" at line ${m} outside any conflict block.`}),p(m,[d])):p(m,[d]);continue}if(n.rawLines.push(d),f){c.push({code:"NESTED_CONFLICT_START",line:m,message:`Nested conflict start marker "<<<<<<<" at line ${m} inside conflict opened at line ${n.startLine}.`}),n.state==="ours"?n.oursLines.push(d):n.state==="base"?(r=n.baseLines)==null||r.push(d):n.theirsLines.push(d);continue}if(v&&v[1].length===n.markerLength){n.state==="ours"?(n.state="base",n.baseLabel=(v[2]??"").trim(),n.baseLines=[]):n.state==="base"?(c.push({code:"DUPLICATE_BASE_MARKER",line:m,message:`Duplicate diff3 base marker "|||||||" at line ${m} in conflict opened at line ${n.startLine}.`}),(s=n.baseLines)==null||s.push(d)):(c.push({code:"UNEXPECTED_BASE_MARKER",line:m,message:`Diff3 base marker "|||||||" appeared after separator at line ${m}.`}),n.theirsLines.push(d));continue}if(L&&L[1].length===n.markerLength){n.state==="ours"||n.state==="base"?n.state="theirs":(c.push({code:"DUPLICATE_SEPARATOR_MARKER",line:m,message:`Duplicate conflict separator "=======" at line ${m} in conflict opened at line ${n.startLine}.`}),n.theirsLines.push(d));continue}if(k&&k[1].length===n.markerLength){if(n.state!=="theirs"){c.push({code:"MISSING_SEPARATOR",line:m,message:`Conflict end marker ">>>>>>>" at line ${m} closed conflict from line ${n.startLine} without a "=======" separator.`}),p(n.startLine,n.rawLines),n=null;continue}const E=o.length,$={id:`hunk-${E+1}`,index:E,kind:n.baseLines!==null?"3-way":"2-way",markerLength:n.markerLength,startLine:n.startLine,endLine:m,oursLabel:n.oursLabel||"HEAD",baseLabel:n.baseLines!==null?n.baseLabel||"base":null,theirsLabel:(k[2]??"").trim()||"incoming",oursLines:n.oursLines,baseLines:n.baseLines,theirsLines:n.theirsLines,rawLines:n.rawLines};o.push($),l.push({type:"conflict",hunk:$}),n=null;continue}n.state==="ours"?n.oursLines.push(d):n.state==="base"?(b=n.baseLines)==null||b.push(d):n.theirsLines.push(d)}return n!==null&&(c.push({code:"UNTERMINATED_CONFLICT",line:n.startLine,message:`Unterminated conflict block started at line ${n.startLine} without matching ">>>>>>>".`}),p(n.startLine,n.rawLines)),y(),{segments:l,hunks:o,errors:c,lineEnding:t,hasTrailingNewline:i,totalLines:a.length}}function we(e,a){switch(a.action){case"ours":return{lines:[...e.oursLines],usedEmptyBaseFallback:!1};case"theirs":return{lines:[...e.theirsLines],usedEmptyBaseFallback:!1};case"base":return e.baseLines===null?{lines:[],usedEmptyBaseFallback:!0}:{lines:[...e.baseLines],usedEmptyBaseFallback:!1};case"both-ours-first":return{lines:[...e.oursLines,...e.theirsLines],usedEmptyBaseFallback:!1};case"both-theirs-first":return{lines:[...e.theirsLines,...e.oursLines],usedEmptyBaseFallback:!1};case"custom":return{lines:ke(a.customContent??""),usedEmptyBaseFallback:!1}}}function Ee(e){const{lines:a}=$e(e),t=[];for(let i=0;i<a.length;i++){const l=a[i],o=i+1;be.test(l)?t.push({line:o,marker:"ours",text:l}):ye.test(l)?t.push({line:o,marker:"base",text:l}):ve.test(l)?t.push({line:o,marker:"separator",text:l}):Le.test(l)&&t.push({line:o,marker:"theirs",text:l})}return{clean:t.length===0,violations:t}}function xe(e,a){return e instanceof Map?e.get(a):e[a]}function Y(e,a,t,i){switch(a){case"ours":return`Kept ours (${e.oursLabel}), ${t} line(s).`;case"theirs":return`Kept theirs (${e.theirsLabel}), ${t} line(s).`;case"base":return i?"Selected base on 2-way hunk (empty fallback), 0 line(s).":`Reverted to base (${e.baseLabel??"base"}), ${t} line(s).`;case"both-ours-first":return`Combined ours then theirs (${e.oursLabel} + ${e.theirsLabel}), ${t} line(s).`;case"both-theirs-first":return`Combined theirs then ours (${e.theirsLabel} + ${e.oursLabel}), ${t} line(s).`;case"custom":return`Applied custom manual edit, ${t} line(s).`;case"unresolved":return`Unresolved ${e.kind} conflict (${e.oursLabel} vs ${e.theirsLabel}).`}}function F(e,a){const t=[],i=[];let l=0,o=0;for(const u of e.segments){if(u.type==="context"){t.push(...u.lines);continue}const{hunk:n}=u,y=xe(a,n.id);if(!y){o++,t.push(...n.rawLines),i.push({hunkId:n.id,index:n.index,kind:n.kind,startLine:n.startLine,endLine:n.endLine,oursLabel:n.oursLabel,baseLabel:n.baseLabel,theirsLabel:n.theirsLabel,action:"unresolved",resolvedLineCount:n.rawLines.length,oursLineCount:n.oursLines.length,baseLineCount:n.baseLines?n.baseLines.length:null,theirsLineCount:n.theirsLines.length,usedEmptyBaseFallback:!1,summary:Y(n,"unresolved",n.rawLines.length,!1)});continue}l++;const p=we(n,y);t.push(...p.lines),i.push({hunkId:n.id,index:n.index,kind:n.kind,startLine:n.startLine,endLine:n.endLine,oursLabel:n.oursLabel,baseLabel:n.baseLabel,theirsLabel:n.theirsLabel,action:y.action,resolvedLineCount:p.lines.length,oursLineCount:n.oursLines.length,baseLineCount:n.baseLines?n.baseLines.length:null,theirsLineCount:n.theirsLines.length,usedEmptyBaseFallback:p.usedEmptyBaseFallback,summary:Y(n,y.action,p.lines.length,p.usedEmptyBaseFallback)})}let c=t.join(e.lineEnding);e.hasTrailingNewline&&t.length>0&&(c+=e.lineEnding);const g=Ee(c);return{content:c,totalHunks:e.hunks.length,resolvedCount:l,unresolvedCount:o,isComplete:o===0&&e.errors.length===0&&g.clean,markerCheck:g,auditLog:i}}function X(e,a){const t={};for(const i of e.hunks)t[i.id]={action:a};return t}function H(e,a){if(e.length!==a.length)return!1;for(let t=0;t<e.length;t++)if(e[t]!==a[t])return!1;return!0}function Ce(e,a={}){const t={...a},i=[];for(const l of e.hunks)t[l.id]||(H(l.oursLines,l.theirsLines)?(t[l.id]={action:"ours"},i.push(l.id)):l.baseLines!==null&&H(l.oursLines,l.baseLines)?(t[l.id]={action:"theirs"},i.push(l.id)):l.baseLines!==null&&H(l.theirsLines,l.baseLines)&&(t[l.id]={action:"ours"},i.push(l.id)));return{resolutions:t,autoResolvedIds:i}}function Se(e){const a=["# Merge Conflict Resolution Audit Log","",`- **Total Hunks**: ${e.totalHunks}`,`- **Resolved**: ${e.resolvedCount}`,`- **Unresolved**: ${e.unresolvedCount}`,`- **Marker Verification**: ${e.markerCheck.clean?"PASS (0 lingering markers)":`FAIL (${e.markerCheck.violations.length} marker(s) found)`}`,""];if(e.auditLog.length>0){a.push("| Hunk | Kind | Source Lines | Action | Output Lines | Summary |"),a.push("| --- | --- | --- | --- | ---: | --- |");for(const t of e.auditLog)a.push(`| ${t.hunkId} | ${t.kind} | L${t.startLine}-L${t.endLine} | \`${t.action}\` | ${t.resolvedLineCount} | ${t.summary} |`)}return a.join(`
`)}const Te=4e3;function G(e,a,t=(i,l)=>i===l){const i=e.length,l=a.length;let o=0;const c=Math.min(i,l);for(;o<c&&t(e[o],a[o]);)o++;let g=0;for(;g<c-o&&t(e[i-1-g],a[l-1-g]);)g++;const u=[];for(let $=0;$<o;$++)u.push({type:"equal",value:e[$]});const n=[];for(let $=i-g;$<i;$++)n.push({type:"equal",value:e[$]});const y=e.slice(o,i-g),p=a.slice(o,l-g),r=y.length,s=p.length;if(r===0&&s===0)return[...u,...n];if(r===0)return[...u,...p.map($=>({type:"insert",value:$})),...n];if(s===0)return[...u,...y.map($=>({type:"delete",value:$})),...n];const b=r+s,h=Math.min(b,Te),d=h,m=new Int32Array(2*h+1),f=[];let v=-1;for(let $=0;$<=h;$++){f.push($===0?new Int32Array(0):m.slice(d-($-1),d+($-1)+1));for(let x=-$;x<=$;x+=2){let C;$===0?C=0:x===-$||x!==$&&m[d+x-1]<m[d+x+1]?C=m[d+x+1]:C=m[d+x-1]+1;let S=C-x;for(;C<r&&S<s&&t(y[C],p[S]);)C++,S++;if(m[d+x]=C,C>=r&&S>=s){v=$;break}}if(v!==-1)break}if(v===-1)return[...u,...y.map($=>({type:"delete",value:$})),...p.map($=>({type:"insert",value:$})),...n];const L=[];let k=r,E=s;for(let $=v;$>=1;$--){const x=f[$],C=k-E,S=C===-$||C!==$&&x[C-1+($-1)]<x[C+1+($-1)]?C+1:C-1,T=x[S+($-1)],_=T-S;for(;k>T&&E>_;)L.push({type:"equal",value:y[k-1]}),k--,E--;k===T?(L.push({type:"insert",value:p[E-1]}),E--):(L.push({type:"delete",value:y[k-1]}),k--)}for(;k>0&&E>0;)L.push({type:"equal",value:y[k-1]}),k--,E--;return L.reverse(),[...u,...L,...n]}function B(e){const a=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`);if(a.length===0)return{lines:[],hasTrailingNewline:!1};const t=a.endsWith(`
`);return{lines:(t?a.slice(0,-1):a).split(`
`),hasTrailingNewline:t}}function Z(e,a){return e.length===0?[]:a==="char"?Array.from(e):e.match(/\s+|[A-Za-z0-9_]+|./gu)??[]}function I(e,a,t){if(t.length===0)return;const i=e[e.length-1];i&&i.type===a?i.text+=t:e.push({type:a,text:t})}function Pe(e,a,t="word"){if(e===a){const u=e.length>0?[{type:"equal",text:e}]:[];return{left:[...u],right:[...u]}}const i=Z(e,t),l=Z(a,t),o=G(i,l),c=[],g=[];for(const u of o)u.type==="equal"?(I(c,"equal",u.value),I(g,"equal",u.value)):u.type==="delete"?I(c,"delete",u.value):I(g,"insert",u.value);return{left:c,right:g}}function Me(e,a,t={}){const i=t.inlineMode??"word",l=B(e).lines,o=B(a).lines,c=G(l,o),g=[];let u=1,n=1,y=0,p=0,r=0,s=0,b=0;for(;b<c.length;){const h=c[b];if(h.type==="equal"){g.push({kind:"equal",oldLineNumber:u++,newLineNumber:n++,oldText:h.value,newText:h.value,oldSegments:h.value.length>0?[{type:"equal",text:h.value}]:[],newSegments:h.value.length>0?[{type:"equal",text:h.value}]:[]}),s++,b++;continue}const d=[],m=[];for(;b<c.length&&c[b].type!=="equal";)c[b].type==="delete"?d.push(c[b].value):m.push(c[b].value),b++;const f=Math.min(d.length,m.length);for(let v=0;v<f;v++){const L=d[v],k=m[v],E=Pe(L,k,i);g.push({kind:"replace",oldLineNumber:u++,newLineNumber:n++,oldText:L,newText:k,oldSegments:E.left,newSegments:E.right}),r++}for(let v=f;v<d.length;v++){const L=d[v];g.push({kind:"delete",oldLineNumber:u++,newLineNumber:null,oldText:L,newText:null,oldSegments:L.length>0?[{type:"delete",text:L}]:[],newSegments:[]}),p++}for(let v=f;v<m.length;v++){const L=m[v];g.push({kind:"insert",oldLineNumber:null,newLineNumber:n++,oldText:null,newText:L,oldSegments:[],newSegments:L.length>0?[{type:"insert",text:L}]:[]}),y++}}return{rows:g,ops:c,stats:{added:y,deleted:p,modified:r,unchanged:s,totalRows:g.length}}}function Re(e,a,t={}){var d,m;const i=t.oldFileName??"a/file.txt",l=t.newFileName??"b/file.txt",o=Math.max(0,Math.floor(t.contextLines??3)),c=B(e),g=B(a),u=G(c.lines,g.lines),n=u.some(f=>f.type!=="equal"),y=c.lines.length>0&&g.lines.length>0&&c.hasTrailingNewline!==g.hasTrailingNewline;if(!n&&!y)return"";const p=[];let r=1,s=1;for(const f of u)f.type==="equal"?p.push({type:"equal",value:f.value,oldLine:r++,newLine:s++}):f.type==="delete"?p.push({type:"delete",value:f.value,oldLine:r++,newLine:s}):p.push({type:"insert",value:f.value,oldLine:r,newLine:s++});const b=[];for(let f=0;f<p.length;f++)if(p[f].type!=="equal"){const v=Math.max(0,f-o),L=Math.min(p.length-1,f+o),k=b[b.length-1];k&&v<=k.end+1?k.end=Math.max(k.end,L):b.push({start:v,end:L})}if(b.length===0&&y&&p.length>0){const f=p.length-1;b.push({start:Math.max(0,f-o),end:f})}const h=[`--- ${i}`,`+++ ${l}`];for(const f of b){const v=p.slice(f.start,f.end+1);let L=0,k=0,E=null,$=null;for(const S of v)(S.type==="equal"||S.type==="delete")&&(E===null&&(E=S.oldLine),L++),(S.type==="equal"||S.type==="insert")&&($===null&&($=S.newLine),k++);const x=L===0?Math.max(0,(((d=v[0])==null?void 0:d.oldLine)??1)-1):E??1,C=k===0?Math.max(0,(((m=v[0])==null?void 0:m.newLine)??1)-1):$??1;h.push(`@@ -${x},${L} +${C},${k} @@`);for(let S=0;S<v.length;S++){const T=v[S],_=(T.type==="equal"||T.type==="delete")&&T.oldLine===c.lines.length,z=(T.type==="equal"||T.type==="insert")&&T.newLine===g.lines.length;T.type==="equal"?_&&z&&y?(h.push(`-${T.value}`),c.hasTrailingNewline||h.push("\\ No newline at end of file"),h.push(`+${T.value}`),g.hasTrailingNewline||h.push("\\ No newline at end of file")):h.push(` ${T.value}`):T.type==="delete"?(h.push(`-${T.value}`),_&&!c.hasTrailingNewline&&h.push("\\ No newline at end of file")):(h.push(`+${T.value}`),z&&!g.hasTrailingNewline&&h.push("\\ No newline at end of file"))}}return`${h.join(`
`)}
`}const Ne=/^diff --git a\/(.+?) b\/(.+)$/,Q=/^--- (?:a\/)?(.+?)(?:\t.*)?$/,ee=/^\+\+\+ (?:b\/)?(.+?)(?:\t.*)?$/,Ae=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/,te=/^rename from (.+)$/,ne=/^rename to (.+)$/,se=/^copy from (.+)$/,ae=/^copy to (.+)$/,ie=/^similarity index (\d+)%$/,Fe=/^Binary files (.+) and (.+) differ$/;function O(e,a){const t=e.trim();return t==="/dev/null"?"/dev/null":t.startsWith(a)?t.slice(a.length):t}function _e(e){let a=0,t=0;for(const i of e.hunks)a+=i.additions,t+=i.deletions;return e.additions=a,e.deletions=t,e.status==="modified"&&(e.oldPath==="/dev/null"&&e.newPath!=="/dev/null"?e.status="added":e.newPath==="/dev/null"&&e.oldPath!=="/dev/null"&&(e.status="deleted")),e.status==="renamed"&&e.oldPath&&e.newPath&&e.oldPath!==e.newPath?e.displayPath=`${e.oldPath} -> ${e.newPath}`:e.status==="deleted"?e.displayPath=e.oldPath!=="/dev/null"?e.oldPath:e.newPath:e.displayPath=e.newPath!=="/dev/null"?e.newPath:e.oldPath,e}function j(e){const a=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`),t=a.length===0?[]:a.split(`
`);t.length>0&&t[t.length-1]===""&&t.pop();const i=[],l=[];let o=null,c=null,g=0,u=0;const n=()=>{o&&(i.push(_e(o)),o=null,c=null)},y=(r,s,b)=>{const h=i.length;return{id:`file-${h+1}`,index:h,oldPath:r,newPath:s,displayPath:s!=="/dev/null"?s:r,status:"modified",isBinary:!1,similarityIndex:null,headers:b?[b]:[],hunks:[],additions:0,deletions:0}};for(let r=0;r<t.length;r++){const s=t[r],b=Ne.exec(s);if(b){n(),o=y(b[1],b[2],s),c=null;continue}if(s.startsWith("--- ")&&r+1<t.length&&t[r+1].startsWith("+++ ")&&(o===null||c!==null||o.headers.some(d=>d.startsWith("--- ")))){const d=Q.exec(s),m=t[r+1],f=ee.exec(m),v=d?O(d[1],"a/"):"unknown",L=f?O(f[1],"b/"):"unknown";n(),o=y(v,L,s),o.headers.push(m),c=null,r++;continue}if(o===null)continue;const h=Ae.exec(s);if(h){const d=Number.parseInt(h[1],10),m=h[2]!==void 0?Number.parseInt(h[2],10):1,f=Number.parseInt(h[3],10),v=h[4]!==void 0?Number.parseInt(h[4],10):1,L=(h[5]??"").trim(),k=o.hunks.length;c={id:`${o.id}-hunk-${k+1}`,fileIndex:o.index,hunkIndex:k,header:s,oldStart:d,oldCount:m,newStart:f,newCount:v,sectionHeading:L,lines:[],additions:0,deletions:0},o.hunks.push(c),g=d,u=f;continue}if(c===null){if(o.headers.push(s),s.startsWith("new file mode "))o.status="added";else if(s.startsWith("deleted file mode "))o.status="deleted";else if(te.test(s))o.status="renamed",o.oldPath=te.exec(s)[1];else if(ne.test(s))o.status="renamed",o.newPath=ne.exec(s)[1];else if(se.test(s))o.status="copied",o.oldPath=se.exec(s)[1];else if(ae.test(s))o.status="copied",o.newPath=ae.exec(s)[1];else if(ie.test(s))o.similarityIndex=Number.parseInt(ie.exec(s)[1],10);else if(Fe.test(s)||s==="GIT binary patch")o.isBinary=!0;else if(s.startsWith("--- ")){const d=Q.exec(s);d&&(o.oldPath=O(d[1],"a/"))}else if(s.startsWith("+++ ")){const d=ee.exec(s);d&&(o.newPath=O(d[1],"b/"))}continue}s.startsWith("+")?(c.lines.push({type:"add",raw:s,content:s.slice(1),oldLineNumber:null,newLineNumber:u++}),c.additions++):s.startsWith("-")?(c.lines.push({type:"del",raw:s,content:s.slice(1),oldLineNumber:g++,newLineNumber:null}),c.deletions++):s.startsWith(" ")?c.lines.push({type:"context",raw:s,content:s.slice(1),oldLineNumber:g++,newLineNumber:u++}):s.startsWith("\\")?c.lines.push({type:"meta",raw:s,content:s,oldLineNumber:null,newLineNumber:null}):s===""?c.lines.push({type:"context",raw:" ",content:"",oldLineNumber:g++,newLineNumber:u++}):l.push(`Ignored unrecognized line inside ${c.id}: "${s.slice(0,60)}"`)}n();const p={totalFiles:i.length,totalHunks:i.reduce((r,s)=>r+s.hunks.length,0),totalAdditions:i.reduce((r,s)=>r+s.additions,0),totalDeletions:i.reduce((r,s)=>r+s.deletions,0),binaryFiles:i.filter(r=>r.isBinary).length,renamedFiles:i.filter(r=>r.status==="renamed").length,addedFiles:i.filter(r=>r.status==="added").length,deletedFiles:i.filter(r=>r.status==="deleted").length,modifiedFiles:i.filter(r=>r.status==="modified").length};return{files:i,summary:p,warnings:l}}function W(e,a){const t=[...e.headers];for(const i of a){t.push(i.header);for(const l of i.lines)t.push(l.raw)}return`${t.join(`
`)}
`}function q(e,a,t){const i=a instanceof Set?a:new Set(a),l=t instanceof Set?t:new Set([]),o=[];for(const c of e.files){const g=c.hunks.filter(u=>i.has(u.id));g.length>0?o.push(W(c,g)):c.hunks.length===0&&l.has(c.id)&&o.push(W(c,[]))}return o.join("")}function Ie(e){return e.files.map(a=>({fileId:a.id,displayPath:a.displayPath,status:a.status,additions:a.additions,deletions:a.deletions,hunkCount:a.hunks.length,patchText:W(a,a.hunks)}))}function V(e,a={}){const t=a.title??"PR Review Checklist",i=a.largeFileThreshold??120,{summary:l}=e,o=[`# ${t}`,"","## Patch Summary","",`- **Files Changed**: ${l.totalFiles} (Added: ${l.addedFiles}, Modified: ${l.modifiedFiles}, Deleted: ${l.deletedFiles}, Renamed: ${l.renamedFiles})`,`- **Hunks**: ${l.totalHunks}`,`- **Diff Delta**: \`+${l.totalAdditions}\` / \`-${l.totalDeletions}\``,`- **Binary Files**: ${l.binaryFiles}`,"","## File-by-File Review",""];if(e.files.length===0)o.push("_No file changes detected in patch._");else for(const n of e.files){const y=[n.status];n.isBinary&&y.push("binary"),n.similarityIndex!==null&&y.push(`${n.similarityIndex}% similar`);const p=n.isBinary?"binary payload":`+${n.additions} / -${n.deletions}, ${n.hunks.length} hunk(s)`;o.push(`- [ ] \`${n.displayPath}\` (${y.join(", ")}) — ${p}`)}const c=[];l.binaryFiles>0&&c.push(`- [ ] Verify ${l.binaryFiles} binary file(s) for asset size, provenance, and licensing.`),l.deletedFiles>0&&c.push(`- [ ] Confirm no remaining imports or references to ${l.deletedFiles} deleted file(s).`),l.renamedFiles>0&&c.push(`- [ ] Check relative paths, build configs, and tests for ${l.renamedFiles} renamed file(s).`);const g=e.files.filter(n=>n.additions+n.deletions>=i);g.length>0&&c.push(`- [ ] Perform deep line-by-line review on high-churn file(s): ${g.map(n=>`\`${n.displayPath}\``).join(", ")}.`);const u=e.files.filter(n=>/\.(json|ya?ml|toml|ini|conf|example|webmanifest)$/i.test(n.newPath));return u.length>0&&c.push(`- [ ] Validate schema defaults and backward compatibility for config file(s): ${u.map(n=>`\`${n.displayPath}\``).join(", ")}.`),o.push("","## Verification Gates",""),c.length>0&&o.push(...c),o.push("- [ ] Automated unit tests and static typechecks pass cleanly."),o.push("- [ ] No stray conflict markers or debug statements remain."),o.join(`
`)}function R(e){if(e===null)return"null";if(Array.isArray(e))return"array";switch(typeof e){case"string":return"string";case"number":return"number";case"boolean":return"boolean";case"object":return"object";default:return"string"}}function M(e){return e===void 0?"":JSON.stringify(e)}function Oe(e,a){if(e.length===0)return"empty";if(a)return"string";const t=e.toLowerCase();return t==="true"||t==="false"?"boolean":/^-?\d+(?:\.\d+)?$/.test(e)?"number":t==="null"?"null":"string"}function De(e,a){const t=e.trim(),i=a.trim(),l=o=>o.startsWith("{")||o.startsWith("[");return l(t)||l(i)?"json":"kv"}function le(e){const a=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`),t=a.length===0?[]:a.split(`
`),i=new Map,l=[],o=[];for(let c=0;c<t.length;c++){const g=t[c],u=c+1,n=g.trim();if(n.length===0||n.startsWith("#"))continue;const y=n.startsWith("export ")?n.slice(7).trim():n,p=y.indexOf("=");if(p<=0){o.push(`Line ${u}: ignored malformed key-value entry "${n.slice(0,48)}".`);continue}const r=y.slice(0,p).trim();/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(r)||o.push(`Line ${u}: unusual config key "${r}".`);let s=y.slice(p+1).trim(),b=!1;if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)b=!0,s=s.slice(1,-1);else{const h=s.search(/\s+#/);h!==-1&&(s=s.slice(0,h).trim())}i.has(r)?o.push(`Line ${u}: duplicate key "${r}" overrides line ${i.get(r).line}.`):l.push(r),i.set(r,{key:r,value:s,inferredType:Oe(s,b),line:u,quoted:b})}return{entries:i,order:l,warnings:o}}function D(e){let a=0,t=0,i=0,l=0,o=0;for(const c of e)switch(c.kind){case"added":a++;break;case"removed":t++;break;case"type-changed":i++;break;case"modified":l++;break;case"unchanged":o++;break}return{added:a,removed:t,typeChanged:i,modified:l,unchanged:o,totalChanges:a+t+i+l}}function K(e,a,t,i){const l=R(e),o=R(a),c=t||"$";if(l!==o){i.push({path:c,kind:"type-changed",baseType:l,targetType:o,baseValue:M(e),targetValue:M(a),baseLine:null,targetLine:null});return}if(l==="object"){const u=e,n=a,y=Array.from(new Set([...Object.keys(u),...Object.keys(n)])).sort();if(y.length===0){i.push({path:c,kind:"unchanged",baseType:"object",targetType:"object",baseValue:"{}",targetValue:"{}",baseLine:null,targetLine:null});return}for(const p of y){const r=t?`${t}.${p}`:p,s=Object.prototype.hasOwnProperty.call(u,p),b=Object.prototype.hasOwnProperty.call(n,p);!s&&b?i.push({path:r,kind:"added",baseType:"missing",targetType:R(n[p]),baseValue:null,targetValue:M(n[p]),baseLine:null,targetLine:null}):s&&!b?i.push({path:r,kind:"removed",baseType:R(u[p]),targetType:"missing",baseValue:M(u[p]),targetValue:null,baseLine:null,targetLine:null}):K(u[p],n[p],r,i)}return}if(l==="array"){const u=e,n=a,y=Math.max(u.length,n.length);if(y===0){i.push({path:c,kind:"unchanged",baseType:"array",targetType:"array",baseValue:"[]",targetValue:"[]",baseLine:null,targetLine:null});return}for(let p=0;p<y;p++){const r=`${c}[${p}]`;p>=u.length?i.push({path:r,kind:"added",baseType:"missing",targetType:R(n[p]),baseValue:null,targetValue:M(n[p]),baseLine:null,targetLine:null}):p>=n.length?i.push({path:r,kind:"removed",baseType:R(u[p]),targetType:"missing",baseValue:M(u[p]),targetValue:null,baseLine:null,targetLine:null}):K(u[p],n[p],r,i)}return}const g=Object.is(e,a);i.push({path:c,kind:g?"unchanged":"modified",baseType:l,targetType:o,baseValue:M(e),targetValue:M(a),baseLine:null,targetLine:null})}function Be(e,a){let t,i;try{t=JSON.parse(e)}catch(o){const c=o instanceof Error?o.message:String(o);return{format:"json",entries:[],summary:D([]),warnings:[],error:`Base JSON parse error: ${c}`}}try{i=JSON.parse(a)}catch(o){const c=o instanceof Error?o.message:String(o);return{format:"json",entries:[],summary:D([]),warnings:[],error:`Target JSON parse error: ${c}`}}const l=[];return K(t,i,"",l),{format:"json",entries:l,summary:D(l),warnings:[],error:null}}function He(e,a){const t=le(e),i=le(a),l=[...t.warnings.map(g=>`[Base] ${g}`),...i.warnings.map(g=>`[Target] ${g}`)],o=Array.from(new Set([...t.order,...i.order])),c=[];for(const g of o){const u=t.entries.get(g),n=i.entries.get(g);if(!u&&n)c.push({path:g,kind:"added",baseType:"missing",targetType:n.inferredType,baseValue:null,targetValue:n.value,baseLine:null,targetLine:n.line});else if(u&&!n)c.push({path:g,kind:"removed",baseType:u.inferredType,targetType:"missing",baseValue:u.value,targetValue:null,baseLine:u.line,targetLine:null});else if(u&&n){let y;u.value===n.value&&u.inferredType===n.inferredType?y="unchanged":u.inferredType!==n.inferredType?y="type-changed":y="modified",c.push({path:g,kind:y,baseType:u.inferredType,targetType:n.inferredType,baseValue:u.value,targetValue:n.value,baseLine:u.line,targetLine:n.line})}}return{format:"kv",entries:c,summary:D(c),warnings:l,error:null}}function U(e,a,t="auto"){return(t==="auto"?De(e,a):t)==="json"?Be(e,a):He(e,a)}function oe(e,a=!1){const t=["# Structural Config Drift Report","",`- **Format**: \`${e.format.toUpperCase()}\``,`- **Total Changes**: ${e.summary.totalChanges} (Added: ${e.summary.added}, Removed: ${e.summary.removed}, Type-Changed: ${e.summary.typeChanged}, Modified: ${e.summary.modified}, Unchanged: ${e.summary.unchanged})`,""];if(e.error)return t.push(`> Error: ${e.error}`),t.join(`
`);const i=a?e.entries:e.entries.filter(l=>l.kind!=="unchanged");if(i.length===0)return t.push("_No configuration drift detected._"),t.join(`
`);t.push("| Key / Path | Drift | Base (`type`) | Target (`type`) |"),t.push("| --- | --- | --- | --- |");for(const l of i){const o=l.baseValue===null?"_missing_":`\`${l.baseValue}\` (${l.baseType})`,c=l.targetValue===null?"_missing_":`\`${l.targetValue}\` (${l.targetType})`;t.push(`| \`${l.path}\` | **${l.kind}** | ${o} | ${c} |`)}return t.join(`
`)}const re=`import { createScheduler } from './scheduler';

export interface WorkerRuntimeOptions {
  port: number;
  maxConcurrency: number;
  retryBackoffMs: number;
  logLevel: 'debug' | 'info' | 'warn';
}

export function buildRuntimeOptions(): WorkerRuntimeOptions {
<<<<<<< HEAD (release/v1.4)
  return {
    port: 8080,
    maxConcurrency: 8,
    retryBackoffMs: 400,
    logLevel: 'info',
  };
||||||| base (v1.3.0)
  return {
    port: 3000,
    maxConcurrency: 4,
    retryBackoffMs: 250,
    logLevel: 'info',
  };
=======
  return {
    port: 8080,
    maxConcurrency: 12,
    retryBackoffMs: 300,
    logLevel: 'warn',
  };
>>>>>>> feature/high-throughput
}

export function startWorkers() {
  const options = buildRuntimeOptions();
<<<<<<< HEAD (release/v1.4)
  return createScheduler({ ...options, gracefulShutdownMs: 5000 });
=======
  return createScheduler({ ...options, gracefulShutdownMs: 10000, drainQueue: true });
>>>>>>> feature/high-throughput
}
`,ce=`export interface CachePolicy {
  ttlSeconds: number;
  maxEntries: number;
  evictionStrategy: 'lru' | 'fifo';
  compression: boolean;
}

export function createDefaultPolicy(): CachePolicy {
  return {
    ttlSeconds: 300,
    maxEntries: 500,
    evictionStrategy: 'fifo',
    compression: false,
  };
}

export function describePolicy(policy: CachePolicy): string {
  return \`ttl=\${policy.ttlSeconds}s entries=\${policy.maxEntries}\`;
}
`,de=`export interface CachePolicy {
  ttlSeconds: number;
  maxEntries: number;
  evictionStrategy: 'lru' | 'lfu' | 'fifo';
  compression: boolean;
  staleWhileRevalidateSec: number;
}

export function createDefaultPolicy(): CachePolicy {
  return {
    ttlSeconds: 600,
    maxEntries: 2000,
    evictionStrategy: 'lru',
    compression: true,
    staleWhileRevalidateSec: 60,
  };
}

export function describePolicy(policy: CachePolicy): string {
  return \`ttl=\${policy.ttlSeconds}s max=\${policy.maxEntries} mode=\${policy.evictionStrategy}\`;
}
`,ue=`diff --git a/src/cache/policy.ts b/src/cache/policy.ts
index 4b825dc..9f3a120 100644
--- a/src/cache/policy.ts
+++ b/src/cache/policy.ts
@@ -1,7 +1,8 @@
 export interface CachePolicy {
   ttlSeconds: number;
   maxEntries: number;
-  evictionStrategy: 'lru' | 'fifo';
+  evictionStrategy: 'lru' | 'lfu' | 'fifo';
   compression: boolean;
+  staleWhileRevalidateSec: number;
 }
@@ -10,6 +11,7 @@ export function createDefaultPolicy(): CachePolicy {
   return {
-    ttlSeconds: 300,
-    maxEntries: 500,
-    evictionStrategy: 'fifo',
-    compression: false,
+    ttlSeconds: 600,
+    maxEntries: 2000,
+    evictionStrategy: 'lru',
+    compression: true,
+    staleWhileRevalidateSec: 60,
   };
 }
diff --git a/src/utils/legacyFormatter.ts b/src/utils/logFormatter.ts
similarity index 92%
rename from src/utils/legacyFormatter.ts
rename to src/utils/logFormatter.ts
--- a/src/utils/legacyFormatter.ts
+++ b/src/utils/logFormatter.ts
@@ -1,4 +1,4 @@
 export function formatLogLine(level: string, message: string): string {
-  return \`[\${level}] \${message}\`;
+  return \`[\${level.toUpperCase()}] \${message}\`;
 }
diff --git a/assets/diagram.png b/assets/diagram.png
new file mode 100644
index 0000000..7c4a8d0
Binary files /dev/null and b/assets/diagram.png differ
diff --git a/config/runtime.json b/config/runtime.json
index 1234567..89abcde 100644
--- a/config/runtime.json
+++ b/config/runtime.json
@@ -2,4 +2,5 @@
   "appPort": 3000,
-  "logLevel": "info",
-  "cacheTtlSeconds": 300
+  "logLevel": "warn",
+  "cacheTtlSeconds": 600,
+  "featureCompactView": true
 }
`,pe=`{
  "service": {
    "name": "mergeloom-worker",
    "port": 3000,
    "logLevel": "info",
    "logFormat": "text"
  },
  "cache": {
    "enabled": true,
    "ttlSeconds": 300,
    "regions": ["us-west", "eu-central"]
  },
  "features": {
    "compactMode": false,
    "strictValidation": true
  }
}`,fe=`{
  "service": {
    "name": "mergeloom-worker",
    "port": "8080",
    "logLevel": "warn",
    "logFormat": "json",
    "workerThreads": 4
  },
  "cache": {
    "enabled": true,
    "ttlSeconds": 900,
    "regions": ["us-west", "ap-east", "eu-central"]
  },
  "features": {
    "compactMode": true
  }
}`,je=`# Runtime template (staging baseline)
APP_NAME=mergeloom-studio
APP_PORT=3000
LOG_LEVEL=info
LOG_FORMAT=text
CACHE_TTL_SECONDS=300
FEATURE_FLAG=false
WORKER_CONCURRENCY=4
LEGACY_POLL_MS=1500
`,qe=`# Runtime template (production candidate)
APP_NAME=mergeloom-studio
APP_PORT=8080
LOG_LEVEL=warn
LOG_FORMAT=json
CACHE_TTL_SECONDS=nine-hundred
FEATURE_FLAG=true
WORKER_CONCURRENCY=8
METRICS_INTERVAL_MS=5000
`;function w(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function P(e){const a=document.getElementById("toast-region");if(!a)return;const t=document.createElement("div");t.className="toast",t.textContent=e,a.appendChild(t),window.setTimeout(()=>{t.remove()},2400)}async function A(e,a){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(e),P(`Copied ${a} to clipboard.`),!0}catch{}try{const t=document.createElement("textarea");return t.value=e,t.setAttribute("readonly","true"),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select(),document.execCommand("copy"),t.remove(),P(`Copied ${a} to clipboard.`),!0}catch{return P(`Unable to copy ${a}.`),!1}}function N(e,a,t="text/plain;charset=utf-8"){const i=new Blob([a],{type:t}),l=URL.createObjectURL(i),o=document.createElement("a");o.href=l,o.download=e,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(l),P(`Downloaded ${e}.`)}function Ve(e){switch(e){case"added":return"badge-add";case"removed":return"badge-del";case"type-changed":return"badge-theirs";case"modified":return"badge-warn";case"unchanged":return""}}function Ue(e){let a=pe,t=fe,i="auto",l=!1;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Structural JSON &amp; Key-Value Config Drift</h2>
        <div class="toolbar">
          <label class="muted" for="config-format">Format:</label>
          <select id="config-format" class="select select-inline">
            <option value="auto" selected>Auto-Detect</option>
            <option value="json">JSON</option>
            <option value="kv">Key-Value (.env.example)</option>
          </select>
          <button type="button" class="btn btn-sm" data-action="load-json">Load JSON Sample</button>
          <button type="button" class="btn btn-sm" data-action="load-kv">Load KV Template Sample</button>
          <label class="muted" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
            <input type="checkbox" id="config-show-unchanged" /> Show Unchanged
          </label>
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label class="field-label" for="config-base-input">Baseline Config (Staging / Old)</label>
          <textarea id="config-base-input" class="code-input" spellcheck="false"></textarea>
        </div>
        <div>
          <label class="field-label" for="config-target-input">Target Config (Candidate / New)</label>
          <textarea id="config-target-input" class="code-input" spellcheck="false"></textarea>
        </div>
      </div>

      <div id="config-stats" class="stats-strip" style="margin-top: 10px;"></div>
      <div id="config-alerts" style="margin-top: 10px;"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Drift Matrix</h2>
        <div class="toolbar">
          <button type="button" class="btn btn-sm btn-primary" data-action="copy-report">Copy Report (MD)</button>
          <button type="button" class="btn btn-sm" data-action="download-report">Download .md</button>
        </div>
      </div>
      <div class="diff-table-wrap">
        <table class="drift-table" aria-label="Configuration drift results">
          <thead>
            <tr>
              <th>Key / Path</th>
              <th>Status</th>
              <th>Base Value (Type)</th>
              <th>Target Value (Type)</th>
            </tr>
          </thead>
          <tbody id="config-drift-rows"></tbody>
        </table>
      </div>
    </div>
  `;const o=e.querySelector("#config-format"),c=e.querySelector("#config-show-unchanged"),g=e.querySelector("#config-base-input"),u=e.querySelector("#config-target-input"),n=e.querySelector("#config-stats"),y=e.querySelector("#config-alerts"),p=e.querySelector("#config-drift-rows");g.value=a,u.value=t;const r=()=>{const s=U(a,t,i);n.innerHTML=`
      <span class="badge">Detected: ${s.format.toUpperCase()}</span>
      <span class="badge badge-add">Added: ${s.summary.added}</span>
      <span class="badge badge-del">Removed: ${s.summary.removed}</span>
      <span class="badge badge-theirs">Type-Changed: ${s.summary.typeChanged}</span>
      <span class="badge badge-warn">Modified: ${s.summary.modified}</span>
      <span class="badge">Unchanged: ${s.summary.unchanged}</span>
    `;const b=[];s.error&&b.push(`<div class="alert alert-error">${w(s.error)}</div>`);for(const d of s.warnings)b.push(`<div class="alert alert-warn">${w(d)}</div>`);y.innerHTML=b.join("");const h=l?s.entries:s.entries.filter(d=>d.kind!=="unchanged");s.error?p.innerHTML='<tr><td colspan="4" class="muted">Fix JSON syntax error above to compute structural drift.</td></tr>':h.length===0?p.innerHTML='<tr><td colspan="4" class="muted">Zero structural drift detected between baseline and target.</td></tr>':p.innerHTML=h.map(d=>{const m=d.baseValue===null?'<span class="muted">(missing)</span>':`<code class="mono">${w(d.baseValue)}</code> <span class="badge">${w(d.baseType)}</span>`,f=d.targetValue===null?'<span class="muted">(missing)</span>':`<code class="mono">${w(d.targetValue)}</code> <span class="badge">${w(d.targetType)}</span>`;return`
            <tr>
              <td class="mono"><strong>${w(d.path)}</strong></td>
              <td><span class="badge ${Ve(d.kind)}">${w(d.kind.toUpperCase())}</span></td>
              <td>${m}</td>
              <td>${f}</td>
            </tr>
          `}).join("")};g.addEventListener("input",()=>{a=g.value,r()}),u.addEventListener("input",()=>{t=u.value,r()}),o.addEventListener("change",()=>{i=o.value,r()}),c.addEventListener("change",()=>{l=c.checked,r()}),e.addEventListener("click",s=>{var d;const b=(d=s.target)==null?void 0:d.closest("[data-action]");if(!b)return;const h=b.dataset.action;if(h==="load-json")a=pe,t=fe,i="auto",o.value="auto",g.value=a,u.value=t,r(),P("Loaded nested JSON config drift sample.");else if(h==="load-kv")a=je,t=qe,i="auto",o.value="auto",g.value=a,u.value=t,r(),P("Loaded key-value config template sample.");else if(h==="copy-report"){const m=U(a,t,i);A(oe(m,l),"config drift report")}else if(h==="download-report"){const m=U(a,t,i);N("config-drift-report.md",oe(m,l),"text/markdown;charset=utf-8")}}),r()}function We(e){let a=re,t=J(a),i={},l=null;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">1. Conflicted File Input (2-Way &amp; diff3 3-Way)</h2>
        <div class="toolbar">
          <button type="button" class="btn btn-sm" data-action="load-sample">Load 3-Way Sample</button>
          <button type="button" class="btn btn-sm" data-action="auto-trivial">Auto-Resolve Trivial</button>
          <button type="button" class="btn btn-sm" data-action="all-ours">Accept All Ours</button>
          <button type="button" class="btn btn-sm" data-action="all-theirs">Accept All Theirs</button>
          <button type="button" class="btn btn-sm" data-action="reset">Reset Decisions</button>
        </div>
      </div>
      <label class="field-label" for="conflict-input">Paste a Git conflicted file containing &lt;&lt;&lt;&lt;&lt;&lt;&lt;, optional |||||||, =======, and &gt;&gt;&gt;&gt;&gt;&gt;&gt; markers:</label>
      <textarea id="conflict-input" class="code-input" spellcheck="false"></textarea>
      <div id="conflict-stats" class="stats-strip" style="margin-top: 10px;"></div>
      <div id="conflict-errors" style="margin-top: 10px;"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">2. Interactive Hunk Resolution</h2>
        <span class="muted">Pick per-hunk actions or apply custom edits</span>
      </div>
      <div id="conflict-hunks" class="stack"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">3. Resolved Output &amp; Marker Verification</h2>
        <div class="toolbar">
          <button type="button" class="btn btn-sm btn-primary" data-action="copy-resolved">Copy Resolved</button>
          <button type="button" class="btn btn-sm" data-action="download-resolved">Download Resolved</button>
          <button type="button" class="btn btn-sm" data-action="copy-audit">Copy Audit Log (MD)</button>
        </div>
      </div>
      <div id="conflict-verify-banner"></div>
      <pre id="conflict-output" class="code-output"></pre>
    </div>
  `;const o=e.querySelector("#conflict-input"),c=e.querySelector("#conflict-stats"),g=e.querySelector("#conflict-errors"),u=e.querySelector("#conflict-hunks"),n=e.querySelector("#conflict-verify-banner"),y=e.querySelector("#conflict-output");o.value=a;const p=()=>{t=J(a);const r=F(t,i);c.innerHTML=`
      <span class="badge">Hunks: ${r.totalHunks}</span>
      <span class="badge badge-add">Resolved: ${r.resolvedCount}</span>
      <span class="badge ${r.unresolvedCount>0?"badge-warn":"badge-add"}">Unresolved: ${r.unresolvedCount}</span>
      <span class="badge ${r.markerCheck.clean?"badge-add":"badge-del"}">
        Markers: ${r.markerCheck.clean?"0 Lingering (Clean)":`${r.markerCheck.violations.length} Remaining`}
      </span>
      <span class="badge ${t.errors.length>0?"badge-del":"badge-add"}">
        Parse Errors: ${t.errors.length}
      </span>
    `,t.errors.length>0?g.innerHTML=t.errors.map(s=>`<div class="alert alert-error"><strong>${w(s.code)}</strong> (Line ${s.line}): ${w(s.message)}</div>`).join(""):g.innerHTML="",t.hunks.length===0?u.innerHTML='<p class="muted">No conflict hunks detected in input. Paste a conflicted file or click "Load 3-Way Sample".</p>':u.innerHTML=t.hunks.map(s=>{const b=i[s.id],h=!!b,d=l===s.id||(b==null?void 0:b.action)==="custom",m=(b==null?void 0:b.action)==="custom"?b.customContent??"":s.oursLines.join(`
`),f=L=>`btn btn-sm ${(b==null?void 0:b.action)===L?"btn-active":""}`,v=s.kind==="3-way"?"grid-3":"grid-2";return`
            <div class="hunk-card ${h?"is-resolved":""}" data-hunk-id="${w(s.id)}">
              <div class="card-header" style="margin-bottom: 0;">
                <div class="stats-strip">
                  <strong>Hunk #${s.index+1}</strong>
                  <span class="badge">${w(s.kind)}</span>
                  <span class="badge">Lines ${s.startLine}-${s.endLine}</span>
                  <span class="badge ${h?"badge-add":"badge-warn"}">
                    ${h?`Resolved: ${w(b.action)}`:"Unresolved"}
                  </span>
                </div>
                <div class="toolbar">
                  <button type="button" class="${f("ours")}" data-hunk-action="ours" data-hunk-id="${w(s.id)}">Accept Ours</button>
                  <button type="button" class="${f("theirs")}" data-hunk-action="theirs" data-hunk-id="${w(s.id)}">Accept Theirs</button>
                  <button type="button" class="${f("base")}" data-hunk-action="base" data-hunk-id="${w(s.id)}" ${s.baseLines===null?'disabled title="Base pane is only available on diff3 3-way hunks"':""}>Revert Base</button>
                  <button type="button" class="${f("both-ours-first")}" data-hunk-action="both-ours-first" data-hunk-id="${w(s.id)}">Both (Ours First)</button>
                  <button type="button" class="${f("both-theirs-first")}" data-hunk-action="both-theirs-first" data-hunk-id="${w(s.id)}">Both (Theirs First)</button>
                  <button type="button" class="${f("custom")}" data-hunk-action="custom" data-hunk-id="${w(s.id)}">Custom Edit</button>
                </div>
              </div>

              <div class="${v}">
                <div class="pane-box">
                  <div class="pane-head pane-head-ours">Ours — ${w(s.oursLabel)} (${s.oursLines.length} lines)</div>
                  <pre class="pane-code">${w(s.oursLines.join(`
`)||"(empty)")}</pre>
                </div>
                ${s.baseLines!==null?`<div class="pane-box">
                        <div class="pane-head pane-head-base">Base — ${w(s.baseLabel??"base")} (${s.baseLines.length} lines)</div>
                        <pre class="pane-code">${w(s.baseLines.join(`
`)||"(empty)")}</pre>
                      </div>`:""}
                <div class="pane-box">
                  <div class="pane-head pane-head-theirs">Theirs — ${w(s.theirsLabel)} (${s.theirsLines.length} lines)</div>
                  <pre class="pane-code">${w(s.theirsLines.join(`
`)||"(empty)")}</pre>
                </div>
              </div>

              ${d?`<div>
                      <label class="field-label" for="custom-${w(s.id)}">Custom Resolution Content:</label>
                      <textarea id="custom-${w(s.id)}" class="code-input" style="min-height: 96px;" data-custom-hunk="${w(s.id)}" spellcheck="false">${w(m)}</textarea>
                    </div>`:""}
            </div>
          `}).join(""),r.isComplete?n.innerHTML='<div class="alert alert-ok">Export Verified: All hunks resolved with 0 lingering conflict markers.</div>':r.markerCheck.clean?n.innerHTML='<div class="alert alert-warn">Parse errors detected above. Inspect markers before exporting.</div>':n.innerHTML=`<div class="alert alert-warn">Unverified Output: ${r.unresolvedCount} unresolved hunk(s) and ${r.markerCheck.violations.length} conflict marker line(s) still present.</div>`,y.textContent=r.content};return o.addEventListener("input",()=>{a=o.value,i={},l=null,p()}),e.addEventListener("click",r=>{var m;const s=r.target;if(!s)return;const b=s.closest("[data-hunk-action]");if(b){const f=b.dataset.hunkId,v=b.dataset.hunkAction;if(!f||!v)return;if(v==="custom"){const L=t.hunks.find(E=>E.id===f),k=((m=i[f])==null?void 0:m.action)==="custom"?i[f].customContent??"":(L==null?void 0:L.oursLines.join(`
`))??"";i[f]={action:"custom",customContent:k},l=f}else i[f]={action:v},l===f&&(l=null);p();return}const h=s.closest("[data-action]");if(!h)return;const d=h.dataset.action;if(d==="load-sample")a=re,o.value=a,i={},l=null,p(),P("Loaded diff3 3-way conflict sample.");else if(d==="auto-trivial"){const f=Ce(t,i);i=f.resolutions,p(),P(f.autoResolvedIds.length>0?`Auto-resolved ${f.autoResolvedIds.length} trivial hunk(s).`:"No trivial hunks available to auto-resolve.")}else if(d==="all-ours")i=X(t,"ours"),l=null,p();else if(d==="all-theirs")i=X(t,"theirs"),l=null,p();else if(d==="reset")i={},l=null,p();else if(d==="copy-resolved"){const f=F(t,i);A(f.content,"resolved file")}else if(d==="download-resolved"){const f=F(t,i);N("resolved-output.txt",f.content)}else if(d==="copy-audit"){const f=F(t,i);A(Se(f),"resolution audit log")}}),e.addEventListener("input",r=>{const s=r.target;if(!(s instanceof HTMLTextAreaElement))return;const b=s.dataset.customHunk;if(!b)return;i[b]={action:"custom",customContent:s.value};const h=F(t,i);y.textContent=h.content,n.innerHTML=h.isComplete?'<div class="alert alert-ok">Export Verified: All hunks resolved with 0 lingering conflict markers.</div>':`<div class="alert alert-warn">Unverified Output: ${h.unresolvedCount} unresolved hunk(s) and ${h.markerCheck.violations.length} conflict marker line(s) still present.</div>`}),p(),{setInput(r){a=r,o.value=r,i={},l=null,p()}}}function he(e){return e.length===0?"&nbsp;":e.map(a=>{const t=w(a.text);return a.type==="delete"?`<mark class="hl-del">${t}</mark>`:a.type==="insert"?`<mark class="hl-ins">${t}</mark>`:t}).join("")}function Ke(e,a={}){let t=ce,i=de,l="a/src/cache/policy.ts",o="b/src/cache/policy.ts",c="word",g=3;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Myers Side-by-Side &amp; Inline Diff</h2>
        <div class="toolbar">
          <label class="muted" for="diff-inline-mode">Inline:</label>
          <select id="diff-inline-mode" class="select select-inline">
            <option value="word" selected>Word Diff</option>
            <option value="char">Character Diff</option>
          </select>
          <label class="muted" for="diff-context-lines">Context:</label>
          <select id="diff-context-lines" class="select select-inline">
            <option value="0">0 lines</option>
            <option value="1">1 line</option>
            <option value="3" selected>3 lines</option>
            <option value="5">5 lines</option>
          </select>
          <button type="button" class="btn btn-sm" data-action="swap">Swap Sides</button>
          <button type="button" class="btn btn-sm" data-action="load-sample">Load Sample</button>
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label class="field-label" for="diff-old-name">Original File Header</label>
          <input id="diff-old-name" type="text" class="input" style="margin-bottom: 8px;" />
          <label class="field-label" for="diff-old-input">Original (Base)</label>
          <textarea id="diff-old-input" class="code-input" spellcheck="false"></textarea>
        </div>
        <div>
          <label class="field-label" for="diff-new-name">Modified File Header</label>
          <input id="diff-new-name" type="text" class="input" style="margin-bottom: 8px;" />
          <label class="field-label" for="diff-new-input">Modified (Target)</label>
          <textarea id="diff-new-input" class="code-input" spellcheck="false"></textarea>
        </div>
      </div>

      <div id="diff-stats" class="stats-strip" style="margin-top: 10px;"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Aligned Side-by-Side Comparison</h2>
        <span class="muted">Exact Myers shortest edit script with inline token highlighting</span>
      </div>
      <div class="diff-table-wrap">
        <table class="diff-table" aria-label="Side-by-side diff comparison">
          <thead>
            <tr>
              <th>#</th>
              <th>Original</th>
              <th>#</th>
              <th>Modified</th>
            </tr>
          </thead>
          <tbody id="diff-rows"></tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">GNU Unified Patch Output</h2>
        <div class="toolbar">
          <button type="button" class="btn btn-sm btn-primary" data-action="copy-patch">Copy .patch</button>
          <button type="button" class="btn btn-sm" data-action="download-patch">Download .patch</button>
          <button type="button" class="btn btn-sm" data-action="send-to-inspector">Inspect in Patch Tab</button>
        </div>
      </div>
      <pre id="diff-patch-output" class="code-output"></pre>
    </div>
  `;const u=e.querySelector("#diff-old-name"),n=e.querySelector("#diff-new-name"),y=e.querySelector("#diff-old-input"),p=e.querySelector("#diff-new-input"),r=e.querySelector("#diff-inline-mode"),s=e.querySelector("#diff-context-lines"),b=e.querySelector("#diff-stats"),h=e.querySelector("#diff-rows"),d=e.querySelector("#diff-patch-output");u.value=l,n.value=o,y.value=t,p.value=i;let m="";const f=()=>{const v=Me(t,i,{inlineMode:c});m=Re(t,i,{oldFileName:l.trim()||"a/file.txt",newFileName:o.trim()||"b/file.txt",contextLines:g}),b.innerHTML=`
      <span class="badge badge-add">+Added: ${v.stats.added}</span>
      <span class="badge badge-del">-Deleted: ${v.stats.deleted}</span>
      <span class="badge badge-warn">~Modified: ${v.stats.modified}</span>
      <span class="badge">Unchanged: ${v.stats.unchanged}</span>
      <span class="badge">Rows: ${v.stats.totalRows}</span>
    `,v.rows.length===0?h.innerHTML='<tr><td colspan="4" class="muted">Both inputs are empty.</td></tr>':h.innerHTML=v.rows.map(L=>{const k=L.kind==="delete"||L.kind==="replace"?"row-del":"",E=L.kind==="insert"||L.kind==="replace"?"row-ins":"",$=L.oldText===null?"":he(L.oldSegments),x=L.newText===null?"":he(L.newSegments);return`
            <tr>
              <td class="diff-ln ${k}">${L.oldLineNumber??""}</td>
              <td class="diff-code diff-code-left ${k}">${$}</td>
              <td class="diff-ln ${E}">${L.newLineNumber??""}</td>
              <td class="diff-code ${E}">${x}</td>
            </tr>
          `}).join(""),d.textContent=m.length>0?m:"(No differences — inputs are identical)"};y.addEventListener("input",()=>{t=y.value,f()}),p.addEventListener("input",()=>{i=p.value,f()}),u.addEventListener("input",()=>{l=u.value,f()}),n.addEventListener("input",()=>{o=n.value,f()}),r.addEventListener("change",()=>{c=r.value==="char"?"char":"word",f()}),s.addEventListener("change",()=>{g=Number.parseInt(s.value,10)||0,f()}),e.addEventListener("click",v=>{var E,$;const L=(E=v.target)==null?void 0:E.closest("[data-action]");if(!L)return;const k=L.dataset.action;if(k==="swap")[t,i]=[i,t],y.value=t,p.value=i,f();else if(k==="load-sample")t=ce,i=de,l="a/src/cache/policy.ts",o="b/src/cache/policy.ts",y.value=t,p.value=i,u.value=l,n.value=o,f(),P("Loaded side-by-side diff sample.");else if(k==="copy-patch"){if(!m){P("No diff to copy.");return}A(m,"unified .patch")}else if(k==="download-patch"){if(!m){P("No diff to download.");return}N("mergeloom-diff.patch",m)}else if(k==="send-to-inspector"){if(!m){P("No diff patch to inspect.");return}($=a.onSendPatchToInspector)==null||$.call(a,m)}}),f()}function Ge(e){let a=ue,t=j(a),i=new Set(t.files.flatMap(r=>r.hunks.map(s=>s.id)));e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Multi-File Unified Patch Input (.diff / .patch)</h2>
        <div class="toolbar">
          <button type="button" class="btn btn-sm" data-action="load-sample">Load Multi-File Sample</button>
          <button type="button" class="btn btn-sm" data-action="select-all">Select All Hunks</button>
          <button type="button" class="btn btn-sm" data-action="deselect-all">Clear Selection</button>
        </div>
      </div>
      <label class="field-label" for="patch-input">Paste git diff or unified patch text:</label>
      <textarea id="patch-input" class="code-input" spellcheck="false"></textarea>
      <div id="patch-stats" class="stats-strip" style="margin-top: 10px;"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Files &amp; Hunk Cherry-Picker</h2>
        <span class="muted">Toggle individual hunks to compose a standalone sub-patch</span>
      </div>
      <div id="patch-files" class="stack"></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Cherry-Picked Sub-Patch</h2>
          <div class="toolbar">
            <button type="button" class="btn btn-sm btn-primary" data-action="copy-subpatch">Copy Sub-Patch</button>
            <button type="button" class="btn btn-sm" data-action="download-subpatch">Download .patch</button>
          </div>
        </div>
        <pre id="patch-subpatch-out" class="code-output"></pre>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">PR Review Checklist (Markdown)</h2>
          <div class="toolbar">
            <button type="button" class="btn btn-sm btn-primary" data-action="copy-checklist">Copy Checklist</button>
            <button type="button" class="btn btn-sm" data-action="download-checklist">Download .md</button>
          </div>
        </div>
        <pre id="patch-checklist-out" class="code-output"></pre>
      </div>
    </div>
  `;const l=e.querySelector("#patch-input"),o=e.querySelector("#patch-stats"),c=e.querySelector("#patch-files"),g=e.querySelector("#patch-subpatch-out"),u=e.querySelector("#patch-checklist-out");l.value=a;const n=()=>{const r=q(t,i);g.textContent=r.length>0?r:"(Select at least one hunk above to generate a standalone sub-patch)",u.textContent=V(t)},y=()=>{const{summary:r}=t;o.innerHTML=`
      <span class="badge">Files: ${r.totalFiles}</span>
      <span class="badge">Hunks: ${r.totalHunks}</span>
      <span class="badge badge-add">+${r.totalAdditions}</span>
      <span class="badge badge-del">-${r.totalDeletions}</span>
      <span class="badge badge-ours">Renamed: ${r.renamedFiles}</span>
      <span class="badge badge-warn">Binary: ${r.binaryFiles}</span>
      <span class="badge">Selected Hunks: ${i.size}</span>
    `,t.files.length===0?c.innerHTML='<p class="muted">No unified diff file headers detected. Paste a valid git diff or load the sample.</p>':c.innerHTML=t.files.map(s=>{const b=s.status==="added"?"badge-add":s.status==="deleted"?"badge-del":s.status==="renamed"?"badge-ours":"",h=s.hunks.length===0?`<div class="patch-hunk"><div class="patch-lines"><span class="patch-line patch-line-meta">${s.isBinary?"Binary payload — no text hunks.":"Metadata-only file change."}</span></div></div>`:s.hunks.map(d=>{const m=i.has(d.id)?"checked":"",f=d.lines.map(v=>`<span class="patch-line ${v.type==="add"?"patch-line-add":v.type==="del"?"patch-line-del":v.type==="meta"?"patch-line-meta":""}">${w(v.raw)}</span>`).join("");return`
                      <div class="patch-hunk">
                        <div class="patch-hunk-bar">
                          <label class="patch-hunk-label mono">
                            <input type="checkbox" data-hunk-toggle="${w(d.id)}" ${m} />
                            <span>${w(d.header)}</span>
                          </label>
                          <div class="stats-strip">
                            <span class="badge badge-add">+${d.additions}</span>
                            <span class="badge badge-del">-${d.deletions}</span>
                          </div>
                        </div>
                        <pre class="patch-lines">${f}</pre>
                      </div>
                    `}).join("");return`
            <div class="patch-file-card">
              <div class="patch-file-header">
                <div class="stats-strip">
                  <strong class="mono">${w(s.displayPath)}</strong>
                  <span class="badge ${b}">${w(s.status.toUpperCase())}</span>
                  ${s.isBinary?'<span class="badge badge-warn">BINARY</span>':""}
                  ${s.similarityIndex!==null?`<span class="badge">${s.similarityIndex}% similar</span>`:""}
                </div>
                <div class="toolbar">
                  <span class="badge badge-add">+${s.additions}</span>
                  <span class="badge badge-del">-${s.deletions}</span>
                  <button type="button" class="btn btn-sm" data-download-file-patch="${w(s.id)}">Split File .patch</button>
                </div>
              </div>
              ${h}
            </div>
          `}).join(""),n()},p=r=>{a=r,l.value=r,t=j(a),i=new Set(t.files.flatMap(s=>s.hunks.map(b=>b.id))),y()};return l.addEventListener("input",()=>{a=l.value,t=j(a),i=new Set(t.files.flatMap(r=>r.hunks.map(s=>s.id))),y()}),e.addEventListener("change",r=>{const s=r.target;if(!(s instanceof HTMLInputElement))return;const b=s.dataset.hunkToggle;if(!b)return;s.checked?i.add(b):i.delete(b);const h=o.lastElementChild;h&&(h.textContent=`Selected Hunks: ${i.size}`),n()}),e.addEventListener("click",r=>{const s=r.target;if(!s)return;const b=s.closest("[data-download-file-patch]");if(b){const m=b.dataset.downloadFilePatch,f=Ie(t).find(v=>v.fileId===m);if(f){const v=f.displayPath.replace(/[^A-Za-z0-9_.-]+/g,"_")+".patch";N(v,f.patchText)}return}const h=s.closest("[data-action]");if(!h)return;const d=h.dataset.action;if(d==="load-sample")p(ue),P("Loaded multi-file unified patch sample.");else if(d==="select-all")i=new Set(t.files.flatMap(m=>m.hunks.map(f=>f.id))),y();else if(d==="deselect-all")i.clear(),y();else if(d==="copy-subpatch"){const m=q(t,i);if(!m){P("Select at least one hunk first.");return}A(m,"cherry-picked sub-patch")}else if(d==="download-subpatch"){const m=q(t,i);if(!m){P("Select at least one hunk first.");return}N("cherry-picked.patch",m)}else d==="copy-checklist"?A(V(t),"PR review checklist"):d==="download-checklist"&&N("pr-review-checklist.md",V(t),"text/markdown;charset=utf-8")}),y(),{loadPatch(r){p(r)}}}const me="mergeloom-theme";function ge(e){document.documentElement.setAttribute("data-theme",e);const a=document.getElementById("theme-toggle");a&&(a.textContent=e==="dark"?"Light Mode":"Dark Mode")}function ze(){let e=null;try{e=window.localStorage.getItem(me)}catch{e=null}ge(e==="light"?"light":"dark");const t=document.getElementById("theme-toggle");t==null||t.addEventListener("click",()=>{const l=(document.documentElement.getAttribute("data-theme")==="light"?"light":"dark")==="dark"?"light":"dark";ge(l);try{window.localStorage.setItem(me,l)}catch{}})}function Je(){ze();const e=document.getElementById("panel-conflict"),a=document.getElementById("panel-diff"),t=document.getElementById("panel-patch"),i=document.getElementById("panel-config");if(!e||!a||!t||!i)return;const l=Array.from(document.querySelectorAll("[data-tab]")),o={conflict:e,diff:a,patch:t,config:i},c=u=>{for(const n of l){const y=n.dataset.tab===u;n.classList.toggle("is-active",y),n.setAttribute("aria-selected",String(y))}for(const[n,y]of Object.entries(o)){const p=n===u;y.classList.toggle("is-active",p),y.hidden=!p}};for(const u of l)u.addEventListener("click",()=>{const n=u.dataset.tab;n&&c(n)});We(e);const g=Ge(t);Ke(a,{onSendPatchToInspector(u){g.loadPatch(u),c("patch"),P("Loaded generated unified patch into Patch Inspector.")}}),Ue(i)}typeof document<"u"&&document.getElementById("panel-conflict")&&Je();
