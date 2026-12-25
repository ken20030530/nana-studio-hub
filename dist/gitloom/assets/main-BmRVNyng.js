/* empty css             */(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&t(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const ue="Nana Dev <dev@amiyaaa.com>",ee=176e7,oe=600;function w(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function we(e,r){let n=r>>>0;for(let t=0;t<e.length;t+=1)n^=e.charCodeAt(t),n=Math.imul(n,16777619)>>>0;return n>>>0}function Pe(e){return Object.keys(e).sort().map(n=>`${n}=${e[n]??""}`).join(`
`)}function te(e,r,n,t,s,o={}){const a=`${e}|${r.join(",")}|${t}|${n}|${Pe(s)}`;let c=0;for(;c<64;){const i=c===0?a:`${a}#${c}`,l=we(i,2166136261).toString(16).padStart(8,"0"),d=we(i,2654435769).toString(16).padStart(8,"0"),h=`${l}${d}`.slice(0,7);if(!o[h])return h;c+=1}return e.toString(16).padStart(7,"0")}function xe(e){return!e||e.length>80||e==="HEAD"||e==="@"||e.startsWith("/")||e.endsWith("/")||e.startsWith(".")||e.endsWith(".")||e.includes("..")||e.includes("//")||e.includes("@{")||e.endsWith(".lock")?!1:!/[\s~^:?*[\]\\]/.test(e)}function ke(e,r){const n=[],t=[],s=[],o=new Set([...Object.keys(e),...Object.keys(r)]);for(const a of Array.from(o).sort()){const c=Object.prototype.hasOwnProperty.call(e,a),i=Object.prototype.hasOwnProperty.call(r,a);!c&&i?n.push(a):c&&!i?s.push(a):e[a]!==r[a]&&t.push(a)}return{added:n,modified:t,deleted:s}}function Ie(e,r){const n={...e};if(!r)return n;for(const[t,s]of Object.entries(r)){const o=t.trim();o&&(s===null?delete n[o]:n[o]=s)}return n}function he(e,r,n){const t={...e},s=[],o=new Set([...Object.keys(e),...Object.keys(r),...Object.keys(n)]);for(const a of Array.from(o).sort()){const c=r[a],i=n[a],l=e[a];if(i!==c){if(l===c){i===void 0?delete t[a]:t[a]=i;continue}l!==i&&(s.push(a),i!==void 0&&(t[a]=l!==void 0?`${l}
${i}`:i))}}return{tree:t,conflicts:s}}function U(e){if(e.head.type==="detached")return e.head.commitHash;const r=e.branches[e.head.ref];if(!r)throw new Error(`HEAD points to missing branch "${e.head.ref}"`);return r}function Be(e,r){if(r==="HEAD"||r==="@")return U(e);if(e.branches[r])return e.branches[r]??null;if(e.tags[r])return e.tags[r]??null;if(e.commits[r])return r;if(/^[0-9a-f]{4,40}$/i.test(r)){const n=r.toLowerCase(),t=Object.keys(e.commits).filter(s=>s.startsWith(n));if(t.length===1)return t[0]??null}return null}function K(e,r){const n=r.trim();if(!n)return null;const t=/^(?:HEAD|@)@\{(\d+)\}$/.exec(n);if(t){const f=Number.parseInt(t[1]??"",10),m=e.reflog.length-1-f,g=e.reflog[m];return g?g.toHash:null}const s=/^([^~^]+)([~^].*)?$/.exec(n);if(!s)return null;const o=s[1]??"",a=s[2]??"",c=Be(e,o);if(!c)return null;let i=c;if(!a)return i;const l=/([~^])(\d*)/g;let d=l.exec(a),h=0;for(;d!==null;){if(d.index!==h)return null;h=d.index+d[0].length;const f=d[1],m=d[2]??"",g=m===""?1:Number.parseInt(m,10);if(f==="~")for(let b=0;b<g;b+=1){const k=e.commits[i],H=k==null?void 0:k.parents[0];if(!H)return null;i=H}else if(f==="^"&&g!==0){const b=e.commits[i],k=b==null?void 0:b.parents[g-1];if(!k)return null;i=k}d=l.exec(a)}return h===a.length?i:null}function Y(e,r){const n=new Map;if(!e.commits[r])return n;const t=[{hash:r,dist:0}];for(n.set(r,0);t.length>0;){const s=t.shift();if(!s)break;const o=e.commits[s.hash];if(o)for(const a of o.parents)!n.has(a)&&e.commits[a]&&(n.set(a,s.dist+1),t.push({hash:a,dist:s.dist+1}))}return n}function se(e,r,n){return Y(e,n).has(r)}function Ge(e,r,n){var i;const t=Y(e,r),s=Y(e,n);let o=null,a=Number.POSITIVE_INFINITY,c=-1;for(const[l,d]of t.entries()){const h=s.get(l);if(h===void 0)continue;const f=d+h,m=((i=e.commits[l])==null?void 0:i.seq)??0;(f<a||f===a&&m>c)&&(a=f,c=m,o=l)}return o}function _(e,r){const n={...e.branches};return e.head.type==="branch"?(n[e.head.ref]=r,{branches:n,head:e.head}):{branches:n,head:{type:"detached",commitHash:r}}}function z(e,r,n,t,s){const o=U(e),a={index:e.reflog.length,action:r,detail:n,fromHash:o,toHash:t,fromHead:e.head,toHead:s};return[...e.reflog,a]}function C(e,r){return{ok:!1,state:e,summary:r,details:[r],affectedHashes:[],error:r}}function Q(e){var i,l,d;const r=((i=e==null?void 0:e.defaultBranch)==null?void 0:i.trim())||"main",n=((l=e==null?void 0:e.initialMessage)==null?void 0:l.trim())||"chore: initialize repository",t=((d=e==null?void 0:e.author)==null?void 0:d.trim())||ue,s=e!=null&&e.initialFiles?{...e.initialFiles}:{"README.md":`# GitLoom Sandbox
`,"src/index.ts":`export const version = "1.0.0";
`},o=te(1,[],n,"root",s),a={hash:o,seq:1,message:n,parents:[],author:t,timestamp:ee,treeFiles:s,kind:"root"},c={type:"branch",ref:r};return{commits:{[o]:a},branches:{[r]:o},tags:{},head:c,reflog:[{index:0,action:"commit (initial)",detail:n,fromHash:null,toHash:o,fromHead:null,toHead:c}],workingArea:{staged:{...s},working:{...s}},nextSeq:2,defaultBranch:r}}function N(e,r,n,t=ue){const s=r.trim();if(!s)return C(e,"Commit message cannot be empty.");const o=U(e),a=e.nextSeq,c=n&&Object.keys(n).length>0?n:{[`src/change-${a}.ts`]:`// ${s}
export const step${a} = true;
`},i=Ie(e.workingArea.staged,c),l=te(a,[o],s,"commit",i,e.commits),d={hash:l,seq:a,message:s,parents:[o],author:t,timestamp:ee+(a-1)*oe,treeFiles:i,kind:"commit"},{branches:h,head:f}=_(e,l),m=f.type==="branch"?f.ref:"detached HEAD";return{ok:!0,state:{...e,commits:{...e.commits,[l]:d},branches:h,head:f,reflog:z(e,"commit",s,l,f),workingArea:{staged:{...i},working:{...i}},nextSeq:a+1},summary:`[${m} ${l}] ${s}`,details:[`Created commit ${l} on ${m} (parent ${o}).`,...f.type==="detached"?["Warning: You committed on a detached HEAD. Create a branch to retain this commit easily."]:[]],affectedHashes:[l]}}function me(e,r,n="HEAD"){const t=r.trim();if(!xe(t))return C(e,`Invalid branch name "${r}".`);if(e.branches[t])return C(e,`Branch "${t}" already exists.`);const s=K(e,n);return s?{ok:!0,state:{...e,branches:{...e.branches,[t]:s}},summary:`Created branch "${t}" at ${s}.`,details:[`Branch "${t}" now points to ${s}.`],affectedHashes:[s]}:C(e,`Cannot resolve start point "${n}".`)}function Ce(e,r,n=!1){const t=r.trim(),s=e.branches[t];if(!s)return C(e,`Branch "${t}" not found.`);if(e.head.type==="branch"&&e.head.ref===t)return C(e,`Cannot delete currently checked-out branch "${t}".`);const o=U(e);if(!n&&!se(e,s,o))return C(e,`Branch "${t}" (${s}) is not fully merged into HEAD. Pass force=true (-D) to delete anyway.`);const a={...e.branches};return delete a[t],{ok:!0,state:{...e,branches:a},summary:`Deleted branch "${t}" (was ${s}).`,details:[`Removed branch ref "${t}". Commits remain recoverable in reflog if needed.`],affectedHashes:[s]}}function re(e,r,n="HEAD"){const t=r.trim();if(!xe(t))return C(e,`Invalid tag name "${r}".`);if(e.tags[t])return C(e,`Tag "${t}" already exists.`);const s=K(e,n);return s?{ok:!0,state:{...e,tags:{...e.tags,[t]:s}},summary:`Created tag "${t}" at ${s}.`,details:[`Tag "${t}" pinned to commit ${s}.`],affectedHashes:[s]}:C(e,`Cannot resolve target "${n}" for tag "${t}".`)}function G(e,r,n){const t=r.trim();if(!t)return C(e,"Checkout target cannot be empty.");if(n!=null&&n.createBranch){const l=me(e,t,n.startPoint??"HEAD");return l.ok?G(l.state,t):l}const s=e.head.type==="branch"?e.head.ref:U(e);if(e.branches[t]){const l=e.branches[t],d=l?e.commits[l]:void 0;if(!l||!d)return C(e,`Branch "${t}" points to missing commit.`);const h={type:"branch",ref:t};return{ok:!0,state:{...e,head:h,reflog:z(e,"checkout",`moving from ${s} to ${t}`,l,h),workingArea:{staged:{...d.treeFiles},working:{...d.treeFiles}}},summary:`Switched to branch "${t}" (${l}).`,details:[`HEAD is now attached to branch "${t}" at ${l}.`],affectedHashes:[l]}}const o=K(e,t);if(!o||!e.commits[o])return C(e,`Pathspec or ref "${t}" did not match any branch, tag, or commit.`);const a=e.commits[o];if(!a)return C(e,`Commit "${o}" not found.`);const c={type:"detached",commitHash:o};return{ok:!0,state:{...e,head:c,reflog:z(e,"checkout",`moving from ${s} to ${t} (${o})`,o,c),workingArea:{staged:{...a.treeFiles},working:{...a.treeFiles}}},summary:`HEAD is now detached at ${o} (${a.message}).`,details:[`Detached HEAD state at ${o}.`,"Any commits made here can be saved with `git switch -c <new-branch>` or rescued from reflog."],affectedHashes:[o]}}function ge(e,r,n){var y,M;const t=K(e,r);if(!t||!e.commits[t])return C(e,`Cannot merge unknown ref "${r}".`);const s=U(e),o=e.commits[s],a=e.commits[t];if(!o||!a)return C(e,"Corrupt commit pointers during merge.");if(t===s||se(e,t,s))return{ok:!0,state:e,summary:`Already up to date with "${r}" (${t}).`,details:[`${t} is already an ancestor of HEAD (${s}).`],affectedHashes:[s]};if(!(n!=null&&n.noFastForward)&&se(e,s,t)){const{branches:$,head:S}=_(e,t);return{ok:!0,state:{...e,branches:$,head:S,reflog:z(e,"merge (fast-forward)",`Fast-forward to ${r}`,t,S),workingArea:{staged:{...a.treeFiles},working:{...a.treeFiles}}},summary:`Fast-forward merged "${r}" (${s}..${t}).`,details:[`Moved ${S.type==="branch"?S.ref:"HEAD"} pointer directly to ${t}.`,"No merge commit was needed."],affectedHashes:[t]}}const c=Ge(e,s,t),i=c?((y=e.commits[c])==null?void 0:y.treeFiles)??{}:{},{tree:l,conflicts:d}=he(o.treeFiles,i,a.treeFiles),h=e.nextSeq,f=e.head.type==="branch"?e.head.ref:"HEAD",m=((M=n==null?void 0:n.message)==null?void 0:M.trim())||`Merge branch '${r.trim()}' into ${f}`,g=[s,t],b=te(h,g,m,"merge",l,e.commits),k={hash:b,seq:h,message:m,parents:g,author:ue,timestamp:ee+(h-1)*oe,treeFiles:l,kind:"merge"},{branches:H,head:x}=_(e,b),D={...e,commits:{...e.commits,[b]:k},branches:H,head:x,reflog:z(e,"merge",m,b,x),workingArea:{staged:{...l},working:{...l}},nextSeq:h+1},u=[`Created 3-way merge commit ${b} with parents [${s}, ${t}] (merge-base: ${c??"none"}).`];return d.length>0&&u.push(`Auto-merged overlapping changes in: ${d.join(", ")}.`),{ok:!0,state:D,summary:`Merged "${r}" via 3-way commit ${b}.`,details:u,affectedHashes:[b]}}function De(e,r){var H;const n=K(e,r);if(!n||!e.commits[n])return C(e,`Cannot rebase onto unknown ref "${r}".`);const t=U(e);if(n===t||se(e,n,t))return{ok:!0,state:e,summary:`Current branch is already up to date with "${r}".`,details:[`${n} is already an ancestor of HEAD (${t}).`],affectedHashes:[t]};if(se(e,t,n)){const x=e.commits[n];if(!x)return C(e,`Missing commit ${n}.`);const{branches:D,head:u}=_(e,n);return{ok:!0,state:{...e,branches:D,head:u,reflog:z(e,"rebase (fast-forward)",`Fast-forwarded onto ${r}`,n,u),workingArea:{staged:{...x.treeFiles},working:{...x.treeFiles}}},summary:`Fast-forwarded onto "${r}" (${n}).`,details:[`HEAD had no unique commits; moved directly to ${n}.`],affectedHashes:[n]}}const s=Y(e,n),o=[],a=new Set;let c=t;for(;c&&!s.has(c)&&!a.has(c);){a.add(c);const x=e.commits[c];if(!x)break;o.push(x),c=x.parents[0]}if(o.reverse(),o.length===0)return C(e,"No commits found to replay during rebase.");const i={...e.commits};let l=e.nextSeq,d=n;const h=[],f=[];for(const x of o){const D=i[d];if(!D)break;const u=x.parents[0],y=u?((H=i[u])==null?void 0:H.treeFiles)??{}:{},{tree:M,conflicts:$}=he(D.treeFiles,y,x.treeFiles),S=te(l,[d],x.message,"rebase",M,i),E={hash:S,seq:l,message:x.message,parents:[d],author:x.author,timestamp:ee+(l-1)*oe,treeFiles:M,originHash:x.hash,kind:"rebase"};i[S]=E,h.push(S),f.push(`Replayed ${x.hash} -> ${S} ("${x.message}")${$.length>0?` [resolved: ${$.join(", ")}]`:""}`),d=S,l+=1}const m=i[d];if(!m)return C(e,"Rebase produced no target tip.");const{branches:g,head:b}=_(e,d);return{ok:!0,state:{...e,commits:i,branches:g,head:b,reflog:z(e,"rebase",`rebased ${o.length} commit(s) onto ${r} (${n})`,d,b),workingArea:{staged:{...m.treeFiles},working:{...m.treeFiles}},nextSeq:l},summary:`Rebased ${o.length} commit(s) onto "${r}" (${n}) -> ${d}.`,details:[...f,`Original commits (${o.map(x=>x.hash).join(", ")}) remain in reflog for safe undo.`],affectedHashes:h}}function Re(e,r){var k;const n=K(e,r);if(!n||!e.commits[n])return C(e,`Cannot cherry-pick unknown ref "${r}".`);const t=e.commits[n],s=U(e),o=e.commits[s];if(!t||!o)return C(e,"Missing commit object during cherry-pick.");const a=t.parents[0],c=a?((k=e.commits[a])==null?void 0:k.treeFiles)??{}:{},{tree:i,conflicts:l}=he(o.treeFiles,c,t.treeFiles),d=e.nextSeq,h=te(d,[s],t.message,"cherry-pick",i,e.commits),f={hash:h,seq:d,message:t.message,parents:[s],author:t.author,timestamp:ee+(d-1)*oe,treeFiles:i,originHash:t.hash,kind:"cherry-pick"},{branches:m,head:g}=_(e,h);return{ok:!0,state:{...e,commits:{...e.commits,[h]:f},branches:m,head:g,reflog:z(e,"cherry-pick",`cherry-picked ${t.hash}: ${t.message}`,h,g),workingArea:{staged:{...i},working:{...i}},nextSeq:d+1},summary:`Cherry-picked ${t.hash} onto ${s} -> new commit ${h}.`,details:[`Created ${h} ("${t.message}") derived from ${t.hash}.`,...l.length>0?[`Resolved overlapping files: ${l.join(", ")}.`]:[]],affectedHashes:[h]}}function $e(e,r,n="mixed"){const t=K(e,r);if(!t||!e.commits[t])return C(e,`Cannot reset to unknown ref "${r}".`);const s=e.commits[t];if(!s)return C(e,`Target commit "${t}" not found.`);const o=U(e),{branches:a,head:c}=_(e,t);let i;n==="soft"?i={staged:{...e.workingArea.staged},working:{...e.workingArea.working}}:n==="mixed"?i={staged:{...s.treeFiles},working:{...e.workingArea.working}}:i={staged:{...s.treeFiles},working:{...s.treeFiles}};const l={...e,branches:a,head:c,reflog:z(e,`reset --${n}`,`moving to ${r} (${t})`,t,c),workingArea:i},d=n==="soft"?"Index (staged) and working tree kept intact.":n==="mixed"?"Index reset to target; working tree changes kept unstaged.":"Index and working tree reset to target snapshot.";return{ok:!0,state:l,summary:`HEAD reset (--${n}) from ${o} to ${t}.`,details:[d,`Previous commit ${o} is still preserved in reflog (HEAD@{1}) for instant undo.`],affectedHashes:[t]}}function Le(e,r){var H;const n=K(e,r);if(!n||!e.commits[n])return C(e,`Cannot revert unknown ref "${r}".`);const t=e.commits[n],s=U(e),o=e.commits[s];if(!t||!o)return C(e,"Missing commit object during revert.");const a=t.parents[0],c=a?((H=e.commits[a])==null?void 0:H.treeFiles)??{}:{},{tree:i,conflicts:l}=he(o.treeFiles,t.treeFiles,c),d=e.nextSeq,h=`Revert "${t.message}"`,f=te(d,[s],h,"revert",i,e.commits),m={hash:f,seq:d,message:h,parents:[s],author:ue,timestamp:ee+(d-1)*oe,treeFiles:i,originHash:t.hash,kind:"revert"},{branches:g,head:b}=_(e,f);return{ok:!0,state:{...e,commits:{...e.commits,[f]:m},branches:g,head:b,reflog:z(e,"revert",h,f,b),workingArea:{staged:{...i},working:{...i}},nextSeq:d+1},summary:`Reverted ${t.hash} safely with new commit ${f}.`,details:[`Created inverse commit ${f} ("${h}") without rewriting shared history.`,...l.length>0?[`Resolved overlapping files: ${l.join(", ")}.`]:[]],affectedHashes:[f]}}function be(e,r,n){if(!Number.isInteger(r)||r<0||r>=e.reflog.length)return C(e,`Reflog entry HEAD@{${r}} does not exist (valid range: 0..${Math.max(0,e.reflog.length-1)}).`);const t=e.reflog[e.reflog.length-1-r];if(!t)return C(e,`Reflog entry HEAD@{${r}} not found.`);const s=e.commits[t.toHash];if(!s)return C(e,`Commit ${t.toHash} referenced by HEAD@{${r}} is unavailable.`);if(n!=null&&n.createBranch){const i=n.createBranch.trim();if(!xe(i))return C(e,`Invalid rescue branch name "${i}".`);if(e.branches[i])return C(e,`Branch "${i}" already exists.`);const l={type:"branch",ref:i};return{ok:!0,state:{...e,branches:{...e.branches,[i]:s.hash},head:l,reflog:z(e,"reflog-rescue",`rescued HEAD@{${r}} (${s.hash}) into branch ${i}`,s.hash,l),workingArea:{staged:{...s.treeFiles},working:{...s.treeFiles}}},summary:`Rescued HEAD@{${r}} (${s.hash}) into new branch "${i}".`,details:[`Created and checked out branch "${i}" at ${s.hash} ("${s.message}").`],affectedHashes:[s.hash]}}const{branches:o,head:a}=_(e,s.hash);return{ok:!0,state:{...e,branches:o,head:a,reflog:z(e,"reflog-restore",`restored HEAD from HEAD@{${r}} (${s.hash})`,s.hash,a),workingArea:{staged:{...s.treeFiles},working:{...s.treeFiles}}},summary:`Restored ${a.type==="branch"?a.ref:"HEAD"} to HEAD@{${r}} (${s.hash}).`,details:[`Recovered commit ${s.hash} ("${s.message}") from reflog.`],affectedHashes:[s.hash]}}function Me(e){const r=U(e),n=e.commits[r],t=new Set,s=new Set([r,...Object.values(e.branches),...Object.values(e.tags)]),o=Array.from(s);for(;o.length>0;){const m=o.shift();if(!m||t.has(m))continue;const g=e.commits[m];if(g){t.add(m);for(const b of g.parents)t.has(b)||o.push(b)}}const a=new Set;for(const m of Object.keys(e.commits))t.has(m)||a.add(m);const c=(n==null?void 0:n.treeFiles)??{},i=ke(c,e.workingArea.staged),l=ke(e.workingArea.staged,e.workingArea.working),d=e.branches[e.defaultBranch];let h=0,f=0;if(d&&d!==r){const m=Y(e,r),g=Y(e,d);for(const b of m.keys())g.has(b)||(h+=1);for(const b of g.keys())m.has(b)||(f+=1)}return{headHash:r,isDetachedHead:e.head.type==="detached",reachableHashes:t,orphanedHashes:a,stagedDiff:i,unstagedDiff:l,aheadBehindDefault:{ahead:h,behind:f}}}function ze(e){const r=[];let n="",t=null;for(let s=0;s<e.length;s+=1){const o=e[s]??"";t?o===t?t=null:n+=o:o==='"'||o==="'"?t=o:/\s/.test(o)?n.length>0&&(r.push(n),n=""):n+=o}return n.length>0&&r.push(n),r}function We(e,r){var o,a;const n=ze(r.trim());if(n.length===0)return C(e,'Enter a git command, e.g. `git commit -m "feat: add parser"`.');const t=((o=n[0])==null?void 0:o.toLowerCase())==="git"?n.slice(1):n,s=(a=t[0])==null?void 0:a.toLowerCase();if(!s)return C(e,"Missing git subcommand.");switch(s){case"commit":{const c=t.indexOf("-m");return c===-1||!t[c+1]?C(e,'Usage: git commit -m "<message>"'):N(e,t[c+1]??"")}case"branch":return t[1]==="-d"&&t[2]?Ce(e,t[2],!1):t[1]==="-D"&&t[2]?Ce(e,t[2],!0):t[1]?me(e,t[1],t[2]??"HEAD"):C(e,"Usage: git branch <name> [start-point] | git branch -d/-D <name>");case"checkout":return t[1]==="-b"&&t[2]?G(e,t[2],{createBranch:!0,startPoint:t[3]}):t[1]?G(e,t[1]):C(e,"Usage: git checkout [-b] <branch|commit|tag>");case"switch":return(t[1]==="-c"||t[1]==="-C")&&t[2]?G(e,t[2],{createBranch:!0,startPoint:t[3]}):t[1]?G(e,t[1]):C(e,"Usage: git switch [-c] <branch>");case"merge":{const c=t.includes("--no-ff"),i=t.slice(1).find(l=>!l.startsWith("-"));return i?ge(e,i,{noFastForward:c}):C(e,"Usage: git merge [--no-ff] <branch|commit>")}case"rebase":return t[1]?De(e,t[1]):C(e,"Usage: git rebase <target-branch|commit>");case"cherry-pick":return t[1]?Re(e,t[1]):C(e,"Usage: git cherry-pick <commit|ref>");case"reset":{let c="mixed",i="HEAD";for(const l of t.slice(1))l==="--soft"?c="soft":l==="--mixed"?c="mixed":l==="--hard"?c="hard":i=l;return $e(e,i,c)}case"revert":return t[1]?Le(e,t[1]):C(e,"Usage: git revert <commit|ref>");case"tag":return t[1]?re(e,t[1],t[2]??"HEAD"):C(e,"Usage: git tag <name> [target]");case"reflog":{const c=t[2]??t[1]??"HEAD@{1}",i=/^(?:HEAD|@)@\{(\d+)\}$/.exec(c)??/^(\d+)$/.exec(c);if(!i)return C(e,"Usage: git reflog restore HEAD@{1} [rescue-branch]");const l=Number.parseInt(i[1]??"1",10),d=t[3];return be(e,l,d?{createBranch:d}:void 0)}default:return C(e,`Unsupported command "${s}". Supported: commit, branch, checkout, switch, merge, rebase, cherry-pick, reset, revert, tag, reflog.`)}}const J=["#38bdf8","#a78bfa","#34d399","#fbbf24","#fb7185","#f97316"];function Se(e,r){var P,W;const n=(r==null?void 0:r.showOrphaned)??!0,t=(r==null?void 0:r.maxMessageLength)??46,s=Me(e),o=Object.values(e.commits).filter(p=>n||s.reachableHashes.has(p.hash)).sort((p,v)=>v.seq-p.seq),a=new Map,c=e.branches[e.defaultBranch];if(c){let p=c;const v=new Set;for(;p&&!v.has(p);)v.add(p),a.set(p,0),p=(P=e.commits[p])==null?void 0:P.parents[0]}let i=1;const l=Object.keys(e.branches).filter(p=>p!==e.defaultBranch).sort();for(const p of l){let v=e.branches[p];const A=new Set;let F=null;for(;v&&!A.has(v)&&!a.has(v);)A.add(v),F===null&&(F=i,i+=1),a.set(v,F),v=(W=e.commits[v])==null?void 0:W.parents[0]}let d=null;for(const p of o)a.has(p.hash)||s.reachableHashes.has(p.hash)&&(d===null&&(d=i,i+=1),a.set(p.hash,d));let h=null;for(const p of o)a.has(p.hash)||(h===null&&(h=i,i+=1),a.set(p.hash,h));const f=Math.max(1,i),m=r!=null&&r.compact?46:54,g=36,b=38,k=48,H=36,x=b+f*g+20,D=Math.max(760,x+520),u=Math.max(180,k+o.length*m+H),y=new Map;o.forEach((p,v)=>{const A=a.get(p.hash)??0;y.set(p.hash,{x:b+A*g,y:k+v*m,lane:A})});const M=new Map;for(const[p,v]of Object.entries(e.branches).sort(([A],[F])=>A.localeCompare(F))){const A=M.get(v)??[];A.push(p),M.set(v,A)}const $=new Map;for(const[p,v]of Object.entries(e.tags).sort(([A],[F])=>A.localeCompare(F))){const A=$.get(v)??[];A.push(p),$.set(v,A)}const S=[],E=[],L=[];for(const p of o){const v=y.get(p.hash);if(!v)continue;const A=s.orphanedHashes.has(p.hash);p.parents.forEach((F,Z)=>{const I=y.get(F);if(!I)return;const ae=A?"#64748b":Z>0?J[I.lane%J.length]??"#a78bfa":J[v.lane%J.length]??"#38bdf8",ie=A?' stroke-dasharray="4 4"':Z>0?' stroke-dasharray="6 3"':"",ce=A?"0.6":"0.92";if(v.x===I.x)S.push(`  <line x1="${v.x}" y1="${v.y}" x2="${I.x}" y2="${I.y}" stroke="${ae}" stroke-width="2.5" opacity="${ce}"${ie} />`);else{const le=Math.round((v.y+I.y)/2);S.push(`  <path d="M ${v.x} ${v.y} C ${v.x} ${le}, ${I.x} ${le}, ${I.x} ${I.y}" fill="none" stroke="${ae}" stroke-width="2.5" opacity="${ce}"${ie} />`)}})}for(const p of o){const v=y.get(p.hash);if(!v)continue;const A=s.orphanedHashes.has(p.hash),F=p.hash===s.headHash,Z=p.parents.length>1,I=A?"#94a3b8":J[v.lane%J.length]??"#38bdf8";F&&E.push(`  <circle cx="${v.x}" cy="${v.y}" r="13" fill="none" stroke="#f8fafc" stroke-width="2" opacity="0.85" />`);const ae=Z?9:7.5,ie=A?"#1e293b":Z?"#0f172a":I,ce=A?"#94a3b8":Z?I:"#0b1020",le=A?' stroke-dasharray="3 2"':"";E.push(`  <circle cx="${v.x}" cy="${v.y}" r="${ae}" fill="${ie}" stroke="${ce}" stroke-width="2.5"${le} data-commit="${w(p.hash)}" />`);let T=x;const X=v.y+4;if(L.push(`  <rect x="${T}" y="${v.y-11}" width="62" height="22" rx="5" fill="#172038" stroke="${A?"#475569":"#334155"}" stroke-width="1" />`,`  <text x="${T+31}" y="${X}" text-anchor="middle" fill="${A?"#94a3b8":"#e2e8f0"}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" font-weight="600">${w(p.hash)}</text>`),T+=70,F){const B=e.head.type==="detached"?"HEAD (detached)":`HEAD -> ${e.head.ref}`,O=Math.max(66,B.length*7.2+16),ne=e.head.type==="detached"?"#7f1d1d":"#0c4a6e",Ne=e.head.type==="detached"?"#fb7185":"#38bdf8";L.push(`  <rect x="${T}" y="${v.y-11}" width="${O.toFixed(0)}" height="22" rx="11" fill="${ne}" stroke="${Ne}" stroke-width="1.2" />`,`  <text x="${(T+O/2).toFixed(0)}" y="${X}" text-anchor="middle" fill="#f8fafc" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="700">${w(B)}</text>`),T+=O+8}const Te=M.get(p.hash)??[];for(const B of Te){if(F&&e.head.type==="branch"&&e.head.ref===B)continue;const O=Math.max(52,B.length*7.2+16);L.push(`  <rect x="${T}" y="${v.y-11}" width="${O.toFixed(0)}" height="22" rx="11" fill="#1e1b4b" stroke="#a78bfa" stroke-width="1.2" />`,`  <text x="${(T+O/2).toFixed(0)}" y="${X}" text-anchor="middle" fill="#ddd6fe" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600">${w(B)}</text>`),T+=O+8}const je=$.get(p.hash)??[];for(const B of je){const O=`tag: ${B}`,ne=Math.max(56,O.length*7.1+16);L.push(`  <rect x="${T}" y="${v.y-11}" width="${ne.toFixed(0)}" height="22" rx="6" fill="#451a03" stroke="#fbbf24" stroke-width="1.2" />`,`  <text x="${(T+ne/2).toFixed(0)}" y="${X}" text-anchor="middle" fill="#fde68a" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600">${w(O)}</text>`),T+=ne+8}if(A&&(L.push(`  <rect x="${T}" y="${v.y-11}" width="122" height="22" rx="6" fill="#1e293b" stroke="#64748b" stroke-dasharray="3 2" stroke-width="1" />`,`  <text x="${T+122/2}" y="${X}" text-anchor="middle" fill="#cbd5e1" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.5">${w("orphaned (reflog)")}</text>`),T+=130),p.kind!=="commit"&&p.kind!=="root"){const B=p.originHash?`${p.kind} <- ${p.originHash}`:p.kind,O=Math.max(56,B.length*6.8+14);L.push(`  <rect x="${T}" y="${v.y-10}" width="${O.toFixed(0)}" height="20" rx="5" fill="#0f2922" stroke="#34d399" stroke-width="1" />`,`  <text x="${(T+O/2).toFixed(0)}" y="${v.y+3.5}" text-anchor="middle" fill="#a7f3d0" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10">${w(B)}</text>`),T+=O+8}const Oe=p.message.length>t?`${p.message.slice(0,t-3)}...`:p.message;L.push(`  <text x="${T}" y="${X}" fill="${A?"#94a3b8":"#f1f5f9"}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="13">${w(Oe)}</text>`)}const V=w((r==null?void 0:r.title)??`Git commit DAG graph with ${o.length} commits and ${s.orphanedHashes.size} orphaned reflog commits`),j=[`  <rect x="0" y="0" width="${D}" height="${u}" rx="12" fill="#0b1020" />`,`  <text x="16" y="22" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5">GIT DAG (${o.length} commits, ${Object.keys(e.branches).length} branches, ${s.orphanedHashes.size} orphaned in reflog)</text>`,`  <line x1="12" y1="32" x2="${D-12}" y2="32" stroke="#1e293b" stroke-width="1" />`];return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${D} ${u}" width="${D}" height="${u}" role="img" aria-label="${V}">`,...j,...S,...E,...L,"</svg>"].join(`
`)}function q(e){if(!e.ok)throw new Error(`Scenario build error: ${e.error??e.summary}`);return e.state}const de=[{id:"feature-rebase",name:"Diverged Feature Branch (Rebase vs Merge)",subtitle:"Compare linear git rebase against 3-way git merge",description:"main moved ahead with a security patch while feature/auth added OAuth & PKCE commits. Try `git rebase main` or `git merge main` to watch commit hashes and graph shape.",suggestedCommand:"git rebase main",build:()=>{let e=Q({initialMessage:"chore: bootstrap workspace",initialFiles:{"README.md":`# App
`,"src/app.ts":`export const app = 1;
`}});return e=q(re(e,"v1.0.0")),e=q(N(e,"feat(core): add router skeleton",{"src/router.ts":`export const routes = [];
`})),e=q(G(e,"feature/auth",{createBranch:!0})),e=q(N(e,"feat(auth): add PKCE verifier",{"src/auth/pkce.ts":`export const pkce = true;
`})),e=q(N(e,"test(auth): cover token expiry edge cases",{"tests/auth.test.ts":`export const ok = true;
`})),e=q(G(e,"main")),e=q(N(e,"fix(security): tighten CSP headers",{"src/csp.ts":`export const csp = "strict";
`})),e=q(G(e,"feature/auth")),e}},{id:"accidental-reset",name:"Accidental git reset --hard (Reflog Rescue)",subtitle:"Recover orphaned commits instantly from reflog",description:"Two commits were just wiped from main with `git reset --hard HEAD~2`. They are orphaned (dashed gray nodes) yet still safely stored in reflog as HEAD@{1}!",suggestedCommand:"git reflog restore HEAD@{1}",build:()=>{let e=Q({initialMessage:"chore: initial commit"});return e=q(N(e,"feat(dag): add graph renderer",{"src/svg.ts":`export const svg = true;
`})),e=q(N(e,"feat(semver): add changelog parser",{"src/semver.ts":`export const semver = true;
`})),e=q(N(e,"perf(dag): memoize ancestor lookup",{"src/cache.ts":`export const cache = true;
`})),e=q($e(e,"HEAD~2","hard")),e}},{id:"detached-head-rescue",name:"Detached HEAD Commit Rescue",subtitle:"Save commits made on a detached HEAD into a branch",description:"HEAD was checked out directly on tag v1.0.0 and two hotfix commits were created without a branch. Run `git switch -c hotfix/rescued` to anchor them safely.",suggestedCommand:"git switch -c hotfix/rescued",build:()=>{let e=Q({initialMessage:"chore: initial release"});return e=q(re(e,"v1.0.0")),e=q(N(e,"feat(ui): redesign dashboard layout",{"src/ui.ts":`export const ui = 2;
`})),e=q(G(e,"v1.0.0")),e=q(N(e,"fix(api): prevent null crash on empty payload",{"src/api.ts":`export const safe = true;
`})),e=q(N(e,"test(api): add regression guard",{"tests/api.test.ts":`export const pass = true;
`})),e}},{id:"hotfix-cherry-pick",name:"Release Branch Hotfix Cherry-Pick",subtitle:"Backport one specific fix commit without merging WIP features",description:"release/1.0 is live in production while main has an experimental feature plus a critical bugfix. Cherry-pick the fix commit from main onto release/1.0!",suggestedCommand:"git cherry-pick main",build:()=>{let e=Q({initialMessage:"chore: v1.0.0 release base"});return e=q(re(e,"v1.0.0")),e=q(me(e,"release/1.0")),e=q(N(e,"feat(exp): experimental compiler pipeline",{"src/exp.ts":`export const exp = 1;
`})),e=q(N(e,"fix(parser): handle empty UTF-8 BOM safely",{"src/parser.ts":`export const bomSafe = true;
`})),e=q(G(e,"release/1.0")),e}}],Ee=new Set(["feat","fix","perf","refactor","docs","chore","build","ci","style","test","revert"]),Ue=/^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/,Ve=/^([a-zA-Z]+)(?:\(([^)\r\n]+)\))?(!)?:\s+(.+)$/,_e=/^([0-9a-f]{7,40})\s+(.+)$/i,Ke=/^(BREAKING CHANGE|BREAKING-CHANGE|[A-Za-z][A-Za-z0-9-]*)(?::\s+|\s+#)(.+)$/;function qe(e){const r=Ue.exec(e.trim());if(!r)return null;const n=Number.parseInt(r[1]??"",10),t=Number.parseInt(r[2]??"",10),s=Number.parseInt(r[3]??"",10);return[n,t,s].some(o=>Number.isNaN(o)||o<0)?null:{major:n,minor:t,patch:s,...r[4]?{prerelease:r[4]}:{},...r[5]?{build:r[5]}:{}}}function He(e){const r=`${e.major}.${e.minor}.${e.patch}`,n=e.prerelease?`-${e.prerelease}`:"",t=e.build?`+${e.build}`:"";return`${r}${n}${t}`}function ye(e,r){var k,H;const n=e.replace(/\r\n/g,`
`).trim(),t=n.split(`
`);let s=(t[0]??"").trim(),o=r==null?void 0:r.hash;if(!o){const x=_e.exec(s);x&&(o=(k=x[1])==null?void 0:k.slice(0,7),s=(x[2]??"").trim())}const a=[],c=[],i=[];for(const x of t.slice(1)){const D=x.trim(),u=Ke.exec(D);if(u){const y=u[1]??"",M=(u[2]??"").trim();c.push({token:y,value:M}),(y==="BREAKING CHANGE"||y==="BREAKING-CHANGE")&&i.push(M)}else(D.length>0||a.length>0)&&a.push(x)}const l=Ve.exec(s);if(!l){const x=/^Revert\s+"(.+)"$/i.exec(s);return x?{raw:n,hash:o,author:r==null?void 0:r.author,header:s,type:"revert",description:`Revert "${x[1]??""}"`,body:a.join(`
`).trim(),footers:c,breaking:i.length>0,breakingNotes:i,isConventional:!0}:{raw:n,hash:o,author:r==null?void 0:r.author,header:s,type:"other",description:s,body:a.join(`
`).trim(),footers:c,breaking:i.length>0,breakingNotes:i,isConventional:!1,lintHint:"Expected `<type>(optional-scope): <description>` (e.g. `feat(dag): add rebase`)."}}const d=(l[1]??"").toLowerCase(),h=((H=l[2])==null?void 0:H.trim())||void 0,f=l[3]==="!",m=(l[4]??"").trim(),g=Ee.has(d),b=f||i.length>0;return f&&i.length===0&&i.push(m),{raw:n,hash:o,author:r==null?void 0:r.author,header:s,type:g?d:"other",scope:h,description:m,body:a.join(`
`).trim(),footers:c,breaking:b,breakingNotes:i,isConventional:g,...g?{}:{lintHint:`Unknown commit type "${d}". Use one of: ${Array.from(Ee).join(", ")}.`}}}function Ze(e){const r=e.replace(/\r\n/g,`
`).trim();if(!r)return[];if(/^---$/m.test(r))return r.split(/\n---\n/g).map(s=>s.trim()).filter(s=>s.length>0).map(s=>ye(s));const n=r.split(`
`),t=[];for(const s of n){const o=s.trim();if(!o)continue;if((/^(BREAKING CHANGE|BREAKING-CHANGE|Refs|Closes|Co-authored-by):/i.test(o)||s.startsWith("  "))&&t.length>0){const c=t.length-1;t[c]=`${t[c]??""}
${o}`}else t.push(o)}return t.map(s=>ye(s))}function Ye(e,r){const n=K(e,"HEAD");if(!n)return[];const t=Y(e,n),s=new Map;return Array.from(t.keys()).filter(a=>!s.has(a)).map(a=>e.commits[a]).filter(a=>!!a).sort((a,c)=>c.seq-a.seq).map(a=>ye(a.message,{hash:a.hash,author:a.author}))}function Xe(e,r,n){var k;const t=qe(e)??{major:0,minor:1,patch:0},s=He(t);let o=0,a=0,c=0,i=0,l=0,d=0,h=0;for(const H of r)switch(H.isConventional||(d+=1),H.breaking&&(o+=1),H.type){case"feat":a+=1;break;case"fix":c+=1;break;case"perf":i+=1;break;case"revert":h+=1;break;default:l+=1;break}const f=[];let m="none",g={major:t.major,minor:t.minor,patch:t.patch};if(o>0)t.major===0&&(n!=null&&n.preZeroBreakingAsMinor)?(m="minor",g={major:0,minor:t.minor+1,patch:0},f.push(`${o} breaking change(s) under 0.x pre-1.0 mode -> MINOR bump.`)):(m="major",g={major:t.major+1,minor:0,patch:0},f.push(`${o} breaking change(s) detected -> MAJOR bump.`));else if(a>0)m="minor",g={major:t.major,minor:t.minor+1,patch:0},f.push(`${a} feature commit(s) detected -> MINOR bump.`);else if(c>0||i>0||h>0){m="patch",g={major:t.major,minor:t.minor,patch:t.patch+1};const H=[];c>0&&H.push(`${c} fix`),i>0&&H.push(`${i} perf`),h>0&&H.push(`${h} revert`),f.push(`${H.join(", ")} commit(s) detected -> PATCH bump.`)}else f.push("No feat, fix, perf, revert, or breaking commits -> no version bump.");const b=(k=n==null?void 0:n.prereleaseId)==null?void 0:k.trim();return b&&m!=="none"&&(g={...g,prerelease:`${b}.1`},f.push(`Applied prerelease identifier "-${b}.1".`)),{currentVersion:s,nextVersion:He(g),bump:m,reasons:f,breakingCount:o,featCount:a,fixCount:c,perfCount:i,otherCount:l,nonConventionalCount:d}}function fe(e,r){const n=e.scope?`**${e.scope}**: `:"",t=r==null?void 0:r.trim().replace(/\/+$/,""),s=e.hash?t?` ([\`${e.hash}\`](${t}/commit/${e.hash}))`:` (\`${e.hash}\`)`:"";return`- ${n}${e.description}${s}`}function Je(e){var x,D;const r=Xe(e.currentVersion,e.commits,{preZeroBreakingAsMinor:e.preZeroBreakingAsMinor,prereleaseId:e.prereleaseId}),n=((x=e.releaseDate)==null?void 0:x.trim())||"2026-01-01",t=((D=e.repoUrl)==null?void 0:D.trim().replace(/\/+$/,""))||"",s=e.includeMaintenance??!1,o=e.commits.filter(u=>u.breaking),a=e.commits.filter(u=>u.type==="feat"),c=e.commits.filter(u=>u.type==="fix"),i=e.commits.filter(u=>u.type==="perf"),l=e.commits.filter(u=>u.type==="refactor"),d=e.commits.filter(u=>u.type==="docs"),h=e.commits.filter(u=>u.type==="revert"),f=e.commits.filter(u=>u.type==="chore"||u.type==="build"||u.type==="ci"||u.type==="style"||u.type==="test"),m=[];qe(e.currentVersion)||m.push(`Invalid starting Semver "${e.currentVersion}"; defaulted to 0.1.0.`);for(const u of e.commits)u.isConventional||m.push(`Non-conventional commit "${u.header}": ${u.lintHint??"Skipped from typed sections."}`);const g=["# Changelog","","All notable changes to this project will be documented in this file.","The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).","",`## [${r.nextVersion}] - ${n}`,""],b=(u,y,M=!1)=>{if(y.length!==0){g.push(`### ${u}`,"");for(const $ of y)if(g.push(fe($,t)),M&&$.breakingNotes.length>0)for(const S of $.breakingNotes)S!==$.description&&g.push(`  - Migration: ${S}`);g.push("")}};b("Breaking Changes",o,!0),b("Added",a),b("Fixed",c),b("Performance",i),b("Changed",l),b("Documentation",d),b("Reverted",h),s&&b("Maintenance",f),t&&r.bump!=="none"&&g.push(`[${r.nextVersion}]: ${t}/compare/v${r.currentVersion}...v${r.nextVersion}`);const k=[`# Release v${r.nextVersion}`,"",`**Bump:** \`${r.bump.toUpperCase()}\` (\`v${r.currentVersion}\` -> \`v${r.nextVersion}\`) | **Date:** ${n} | **Commits:** ${e.commits.length}`,""];if(o.length>0){k.push("> [!WARNING]","> This release contains breaking changes. Review migration notes before upgrading.",""),k.push("## Breaking Changes","");for(const u of o){k.push(fe(u,t));for(const y of u.breakingNotes)y!==u.description&&k.push(`  - ${y}`)}k.push("")}const H=(u,y)=>{if(y.length!==0){k.push(`## ${u}`,"");for(const M of y)k.push(fe(M,t));k.push("")}};return H("New Features",a),H("Bug Fixes",c),H("Performance Improvements",i),H("Refactoring & Internal Changes",l),H("Documentation",d),H("Reverts",h),s&&H("Chores & Tooling",f),k.push("## Release Summary","","| Category | Count |","| --- | ---: |",`| Breaking Changes | ${r.breakingCount} |`,`| Features | ${r.featCount} |`,`| Bug Fixes | ${r.fixCount} |`,`| Performance | ${r.perfCount} |`,`| Other Commits | ${r.otherCount} |`),t&&r.bump!=="none"&&k.push("",`**Full Changelog:** ${t}/compare/v${r.currentVersion}...v${r.nextVersion}`),{semver:r,parsedCommits:e.commits,keepAChangelog:g.join(`
`).trim()+`
`,githubReleaseNotes:k.join(`
`).trim()+`
`,warnings:m}}const pe=[{id:"major-release",name:"Major v2.0.0 Breaking Release",currentVersion:"1.4.2",rawInput:["a91c3e1 feat(dag)!: replace mutable history store with immutable snapshot engine","BREAKING CHANGE: createRepo() now returns frozen state objects; update plugins to pass returned state.","b44f12a feat(reflog): add detached-HEAD rescue branch generator","c82d09e perf(svg): render commit graph in O(V+E) single pass","d10a77c fix(rebase): preserve deterministic originHash when replaying commits","e55b201 docs(policy): document CODEOWNERS last-match-wins shadowing rules","f30c881 chore(ci): lock Node 22 offline build pipeline"].join(`
`)},{id:"minor-release",name:"Minor Feature Release",currentVersion:"2.1.0",rawInput:["1a2b3c4 feat(changelog): export GitHub Release Notes alongside Keep-a-Changelog","2b3c4d5 feat(codeowners): add live path ownership simulator","3c4d5e6 fix(parser): handle scoped breaking bang without trailing space regressions","4d5e6f7 refactor(core): unify glob pattern compiler across policy modules"].join(`
`)},{id:"patch-hotfix",name:"Patch Security & Perf Hotfix",currentVersion:"1.0.4",rawInput:["8f1e2d3 fix(svg): escape single quotes and angle brackets in commit messages","9a0b1c2 perf(dag): skip redundant ancestor BFS on fast-forward merges","0c1d2e3 docs(readme): add offline verification commands"].join(`
`)}];function Qe(e,r,n){const t=pe[0];let s="kac";e.innerHTML=`
    <div class="grid-2">
      <div class="card">
        <h2>
          <span>Conventional Commits Input</span>
          <button type="button" class="btn btn-sm btn-primary" id="cl-import-dag">Import from DAG Sandbox</button>
        </h2>

        <div class="toolbar">
          ${pe.map(u=>`<button type="button" class="btn btn-sm" data-cl-preset="${w(u.id)}">${w(u.name)}</button>`).join("")}
        </div>

        <div class="grid-equal" style="margin-bottom: 10px;">
          <div class="field-group">
            <label for="cl-current-version">Current Semver</label>
            <input type="text" id="cl-current-version" class="code-input" value="${w(t.currentVersion)}" />
          </div>
          <div class="field-group">
            <label for="cl-release-date">Release Date (YYYY-MM-DD)</label>
            <input type="text" id="cl-release-date" class="code-input" value="2026-12-25" />
          </div>
        </div>

        <div class="grid-equal" style="margin-bottom: 10px;">
          <div class="field-group">
            <label for="cl-repo-url">Repository Compare URL (optional)</label>
            <input type="text" id="cl-repo-url" class="code-input" value="https://example.com/nana-studio/gitloom" />
          </div>
          <div class="field-group">
            <label for="cl-prerelease">Prerelease Tag (optional, e.g. rc)</label>
            <input type="text" id="cl-prerelease" class="code-input" placeholder="leave blank for stable" />
          </div>
        </div>

        <div class="row" style="margin-bottom: 12px;">
          <label class="checkbox-row">
            <input type="checkbox" id="cl-prezero-minor" />
            Treat 0.x breaking changes as MINOR
          </label>
          <label class="checkbox-row">
            <input type="checkbox" id="cl-include-maint" />
            Include chore/ci/test maintenance section
          </label>
        </div>

        <div class="field-group">
          <label for="cl-commits-input">Commit Messages (one per line, or blocks separated by <code>---</code>)</label>
          <textarea id="cl-commits-input" class="code-input" rows="13">${w(t.rawInput)}</textarea>
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <h2>Semver Bump &amp; Release Notes</h2>
          <div id="cl-semver-hero" class="semver-hero"></div>
          <div id="cl-warnings" style="margin-bottom: 10px;"></div>

          <div class="toolbar">
            <button type="button" class="btn btn-sm btn-primary" id="cl-mode-kac">Keep a Changelog</button>
            <button type="button" class="btn btn-sm" id="cl-mode-gh">GitHub Release Notes</button>
            <button type="button" class="btn btn-sm" id="cl-copy-md" style="margin-left:auto;">Copy Markdown</button>
            <button type="button" class="btn btn-sm" id="cl-download-md">Download .md</button>
          </div>

          <pre id="cl-output-preview" class="code-preview"></pre>
        </div>

        <div class="card">
          <h2>Parsed Commit Breakdown</h2>
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Hash</th>
                  <th>Type / Scope</th>
                  <th>Description</th>
                  <th>Flags</th>
                </tr>
              </thead>
              <tbody id="cl-parsed-body"></tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;const o=e.querySelector("#cl-current-version"),a=e.querySelector("#cl-release-date"),c=e.querySelector("#cl-repo-url"),i=e.querySelector("#cl-prerelease"),l=e.querySelector("#cl-prezero-minor"),d=e.querySelector("#cl-include-maint"),h=e.querySelector("#cl-commits-input"),f=e.querySelector("#cl-semver-hero"),m=e.querySelector("#cl-warnings"),g=e.querySelector("#cl-output-preview"),b=e.querySelector("#cl-parsed-body"),k=e.querySelector("#cl-mode-kac"),H=e.querySelector("#cl-mode-gh");let x="";function D(){const u=Ze(h.value),y=Je({currentVersion:o.value,commits:u,releaseDate:a.value,repoUrl:c.value,includeMaintenance:d.checked,preZeroBreakingAsMinor:l.checked,prereleaseId:i.value}),M=y.semver.bump==="major"?"pill-danger":y.semver.bump==="minor"?"pill-info":y.semver.bump==="patch"?"pill-offline":"pill-warn";f.innerHTML=`
      <div>
        <div class="semver-numbers">v${w(y.semver.currentVersion)} &rarr; v${w(y.semver.nextVersion)}</div>
        <div class="muted-note">${w(y.semver.reasons.join(" "))}</div>
      </div>
      <div class="row">
        <span class="pill ${M}">${w(y.semver.bump.toUpperCase())}</span>
        <span class="pill pill-version">Breaking: ${y.semver.breakingCount}</span>
        <span class="pill pill-info">Feat: ${y.semver.featCount}</span>
        <span class="pill pill-offline">Fix/Perf: ${y.semver.fixCount+y.semver.perfCount}</span>
      </div>
    `,y.warnings.length>0?m.innerHTML=`
        <ul class="issue-list">
          ${y.warnings.map($=>`<li class="issue-item severity-warning">${w($)}</li>`).join("")}
        </ul>
      `:m.innerHTML="",x=s==="kac"?y.keepAChangelog:y.githubReleaseNotes,g.textContent=x,k.className=s==="kac"?"btn btn-sm btn-primary":"btn btn-sm",H.className=s==="github"?"btn btn-sm btn-primary":"btn btn-sm",b.innerHTML=y.parsedCommits.map($=>`
        <tr>
          <td><code>${w($.hash??"—")}</code></td>
          <td>
            <span class="pill ${$.isConventional?"pill-info":"pill-warn"}">${w($.type)}</span>
            ${$.scope?`<code>(${w($.scope)})</code>`:""}
          </td>
          <td>${w($.description)}</td>
          <td>
            ${$.breaking?'<span class="pill pill-danger">BREAKING</span>':""}
            ${$.isConventional?"":'<span class="pill pill-warn">non-conventional</span>'}
          </td>
        </tr>
      `).join("")}for(const u of[o,a,c,i,l,d,h])u.addEventListener("input",D),u.addEventListener("change",D);e.addEventListener("click",u=>{const y=u.target,M=y==null?void 0:y.getAttribute("data-cl-preset");if(M){const $=pe.find(S=>S.id===M);$&&(o.value=$.currentVersion,h.value=$.rawInput,D())}}),e.querySelector("#cl-import-dag").addEventListener("click",()=>{const u=Ye(r());if(u.length===0){n.showToast("No commits found on current DAG HEAD.");return}h.value=u.map(y=>y.hash?`${y.hash} ${y.header}`:y.header).join(`
`),D(),n.showToast(`Imported ${u.length} commit(s) from DAG Sandbox.`)}),k.addEventListener("click",()=>{s="kac",D()}),H.addEventListener("click",()=>{s="github",D()}),e.querySelector("#cl-copy-md").addEventListener("click",()=>{n.copyText(x,"Changelog Markdown")}),e.querySelector("#cl-download-md").addEventListener("click",()=>{const u=s==="kac"?"CHANGELOG.md":"RELEASE_NOTES.md";n.downloadText(u,x,"text/markdown;charset=utf-8")}),D()}function et(e,r){var L,V;let n=((L=de[0])==null?void 0:L.build())??Q(),t=null,s=!0,o=((V=de[0])==null?void 0:V.id)??"clean";e.innerHTML=`
    <div class="stack">
      <div class="card">
        <div class="toolbar">
          <label for="dag-scenario-select" class="muted-note"><strong>Scenario:</strong></label>
          <select id="dag-scenario-select" style="max-width: 340px;">
            ${de.map(R=>`<option value="${w(R.id)}">${w(R.name)}</option>`).join("")}
            <option value="clean">Clean Empty Repository (main)</option>
          </select>
          <button type="button" class="btn btn-sm" id="dag-reset-scenario">Reload Scenario</button>
          <label class="checkbox-row" style="margin-left: auto;">
            <input type="checkbox" id="dag-show-orphans" checked />
            Show orphaned reflog commits
          </label>
          <button type="button" class="btn btn-sm" id="dag-download-svg">Export SVG</button>
        </div>
        <p id="dag-scenario-desc" class="muted-note" style="margin: 0 0 10px;"></p>

        <form id="dag-cli-form" class="row">
          <input
            type="text"
            id="dag-cli-input"
            class="code-input"
            style="flex: 1 1 320px;"
            placeholder='Try: git rebase main | git cherry-pick main | git reset --hard HEAD~1 | git reflog restore HEAD@{1}'
            aria-label="Git CLI sandbox command"
          />
          <button type="submit" class="btn btn-primary">Run Command</button>
        </form>
        <div id="dag-console-banner" class="console-banner" style="display:none;"></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2>
            <span>Live Commit-DAG Graph</span>
            <span id="dag-head-pill" class="pill pill-info"></span>
          </h2>
          <div id="dag-status-strip" class="status-strip"></div>
          <div id="dag-svg-stage" class="svg-stage"></div>
        </div>

        <div class="card">
          <h2>Git Operations</h2>

          <h3>1. Create Commit</h3>
          <div class="field-group">
            <label for="dag-commit-msg">Commit Message (Conventional style recommended)</label>
            <input type="text" id="dag-commit-msg" placeholder="feat(auth): support passkey verification" value="feat(core): add deterministic snapshot" />
          </div>
          <div class="field-group">
            <label for="dag-commit-file">Optional Virtual File (path=content)</label>
            <input type="text" id="dag-commit-file" class="code-input" placeholder="src/feature.ts=export const ready = true;" />
          </div>
          <button type="button" class="btn btn-primary" id="dag-btn-commit">Commit to HEAD</button>

          <h3>2. Branch, Switch &amp; Tag</h3>
          <div class="row" style="margin-bottom: 8px;">
            <input type="text" id="dag-ref-name" class="code-input" style="flex:1;" placeholder="feature/next or v1.1.0 or commit hash" />
          </div>
          <div class="row">
            <button type="button" class="btn btn-sm" id="dag-btn-branch">Create Branch</button>
            <button type="button" class="btn btn-sm" id="dag-btn-checkout">Checkout / Switch</button>
            <button type="button" class="btn btn-sm" id="dag-btn-checkout-b">Switch -c (New)</button>
            <button type="button" class="btn btn-sm" id="dag-btn-tag">Tag HEAD</button>
          </div>

          <h3>3. Merge, Rebase, Cherry-Pick &amp; Revert</h3>
          <div class="field-group">
            <label for="dag-target-ref">Target Branch, Tag, or Commit Hash</label>
            <input type="text" id="dag-target-ref" class="code-input" list="dag-ref-suggestions" placeholder="main" value="main" />
            <datalist id="dag-ref-suggestions"></datalist>
          </div>
          <div class="row">
            <button type="button" class="btn btn-sm" id="dag-btn-merge">Merge</button>
            <button type="button" class="btn btn-sm" id="dag-btn-merge-noff">Merge --no-ff</button>
            <button type="button" class="btn btn-sm btn-primary" id="dag-btn-rebase">Rebase Onto</button>
            <button type="button" class="btn btn-sm" id="dag-btn-cherry">Cherry-Pick</button>
            <button type="button" class="btn btn-sm" id="dag-btn-revert">Revert</button>
          </div>

          <h3>4. Reset (Soft / Mixed / Hard)</h3>
          <div class="row">
            <input type="text" id="dag-reset-target" class="code-input" style="flex:1;" value="HEAD~1" placeholder="HEAD~1 or hash" />
            <select id="dag-reset-mode" style="width: 118px;">
              <option value="soft">--soft</option>
              <option value="mixed" selected>--mixed</option>
              <option value="hard">--hard</option>
            </select>
            <button type="button" class="btn btn-sm btn-danger" id="dag-btn-reset">Reset</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>
          <span>Reflog Undo &amp; Detached-HEAD Recovery</span>
          <span class="muted-note">Newest entry = HEAD@{0}</span>
        </h2>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Selector</th>
                <th>Commit</th>
                <th>Action</th>
                <th>Details</th>
                <th>Recovery</th>
              </tr>
            </thead>
            <tbody id="dag-reflog-body"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;const a=e.querySelector("#dag-scenario-select"),c=e.querySelector("#dag-scenario-desc"),i=e.querySelector("#dag-show-orphans"),l=e.querySelector("#dag-cli-form"),d=e.querySelector("#dag-cli-input"),h=e.querySelector("#dag-console-banner"),f=e.querySelector("#dag-head-pill"),m=e.querySelector("#dag-status-strip"),g=e.querySelector("#dag-svg-stage"),b=e.querySelector("#dag-reflog-body"),k=e.querySelector("#dag-ref-suggestions"),H=e.querySelector("#dag-commit-msg"),x=e.querySelector("#dag-commit-file"),D=e.querySelector("#dag-ref-name"),u=e.querySelector("#dag-target-ref"),y=e.querySelector("#dag-reset-target"),M=e.querySelector("#dag-reset-mode");function $(R){t=R,R.ok&&(n=R.state),E()}function S(R){o=R;const j=de.find(P=>P.id===R);j?(n=j.build(),d.value=j.suggestedCommand,c.textContent=j.description):(n=Q(),d.value='git commit -m "feat(core): first feature"',c.textContent="Clean repository with a single root commit on main."),t=null,E()}function E(){const R=Me(n),j=Object.keys(n.commits).length,P=R.stagedDiff.added.length+R.stagedDiff.modified.length+R.stagedDiff.deleted.length,W=R.unstagedDiff.added.length+R.unstagedDiff.modified.length+R.unstagedDiff.deleted.length;f.className=R.isDetachedHead?"pill pill-danger":"pill pill-info",f.textContent=n.head.type==="branch"?`HEAD -> ${n.head.ref} (${R.headHash})`:`DETACHED HEAD @ ${R.headHash}`,m.innerHTML=`
      <span><strong>Commits:</strong> ${j}</span>
      <span><strong>Branches:</strong> ${Object.keys(n.branches).length}</span>
      <span><strong>Tags:</strong> ${Object.keys(n.tags).length}</span>
      <span class="pill ${R.orphanedHashes.size>0?"pill-warn":"pill-offline"}">
        Orphaned (Reflog): ${R.orphanedHashes.size}
      </span>
      <span class="pill ${P>0?"pill-info":"pill-offline"}">
        Staged diff: ${P}
      </span>
      <span class="pill ${W>0?"pill-warn":"pill-offline"}">
        Unstaged diff: ${W}
      </span>
    `,g.innerHTML=Se(n,{showOrphaned:s}),t?(h.style.display="block",h.className=`console-banner ${t.ok?"is-ok":"is-error"}`,h.innerHTML=`
        <div><strong>${w(t.summary)}</strong></div>
        ${t.details.map(A=>`<div>&rsaquo; ${w(A)}</div>`).join("")}
      `):h.style.display="none";const p=[...Object.keys(n.branches),...Object.keys(n.tags),...Object.keys(n.commits),"HEAD~1","HEAD~2","HEAD@{1}"];k.innerHTML=p.map(A=>`<option value="${w(A)}"></option>`).join("");const v=[];for(let A=0;A<n.reflog.length;A+=1){const F=n.reflog[n.reflog.length-1-A];if(!F)continue;const Z=R.orphanedHashes.has(F.toHash);v.push(`
        <tr>
          <td><code>HEAD@{${A}}</code></td>
          <td>
            <code>${w(F.toHash)}</code>
            ${Z?'<span class="pill pill-warn" style="margin-left:4px;">orphaned</span>':""}
          </td>
          <td><span class="pill pill-info">${w(F.action)}</span></td>
          <td>${w(F.detail)}</td>
          <td>
            <div class="row">
              <button type="button" class="btn btn-sm" data-reflog-restore="${A}">Restore HEAD</button>
              <button type="button" class="btn btn-sm" data-reflog-rescue="${A}">Rescue Branch</button>
            </div>
          </td>
        </tr>
      `)}b.innerHTML=v.join("")}return a.addEventListener("change",()=>S(a.value)),e.querySelector("#dag-reset-scenario").addEventListener("click",()=>{S(o),r.showToast("Scenario reloaded.")}),i.addEventListener("change",()=>{s=i.checked,E()}),e.querySelector("#dag-download-svg").addEventListener("click",()=>{const R=Se(n,{showOrphaned:s});r.downloadText("gitloom-dag.svg",R,"image/svg+xml;charset=utf-8")}),l.addEventListener("submit",R=>{R.preventDefault(),$(We(n,d.value))}),e.querySelector("#dag-btn-commit").addEventListener("click",()=>{const R=x.value.trim();let j;if(R.includes("=")){const P=R.indexOf("="),W=R.slice(0,P).trim(),p=R.slice(P+1);W&&(j={[W]:p})}$(N(n,H.value,j))}),e.querySelector("#dag-btn-branch").addEventListener("click",()=>{$(me(n,D.value))}),e.querySelector("#dag-btn-checkout").addEventListener("click",()=>{$(G(n,D.value))}),e.querySelector("#dag-btn-checkout-b").addEventListener("click",()=>{$(G(n,D.value,{createBranch:!0}))}),e.querySelector("#dag-btn-tag").addEventListener("click",()=>{$(re(n,D.value))}),e.querySelector("#dag-btn-merge").addEventListener("click",()=>{$(ge(n,u.value))}),e.querySelector("#dag-btn-merge-noff").addEventListener("click",()=>{$(ge(n,u.value,{noFastForward:!0}))}),e.querySelector("#dag-btn-rebase").addEventListener("click",()=>{$(De(n,u.value))}),e.querySelector("#dag-btn-cherry").addEventListener("click",()=>{$(Re(n,u.value))}),e.querySelector("#dag-btn-revert").addEventListener("click",()=>{$(Le(n,u.value))}),e.querySelector("#dag-btn-reset").addEventListener("click",()=>{$($e(n,y.value,M.value))}),b.addEventListener("click",R=>{const j=R.target;if(!j)return;const P=j.getAttribute("data-reflog-restore");if(P!==null){$(be(n,Number.parseInt(P,10)));return}const W=j.getAttribute("data-reflog-rescue");if(W!==null){const p=Number.parseInt(W,10),v=`rescue/reflog-${n.nextSeq}-${p}`;$(be(n,p,{createBranch:v}))}}),S(o),{getState:()=>n}}const tt={"typescript-web":{label:"TypeScript / Vite Web App",textPatterns:["*.ts text eol=lf","*.tsx text eol=lf","*.js text eol=lf","*.mjs text eol=lf","*.json text eol=lf","*.css text eol=lf","*.html text eol=lf","*.svg text eol=lf"],lfsDefaults:["*.png","*.jpg","*.webp","*.mp4","*.woff2","*.pdf"],generatedPatterns:["package-lock.json","pnpm-lock.yaml","dist/**","*.min.js"]},"python-ml":{label:"Python / Machine Learning",textPatterns:["*.py text eol=lf","*.pyi text eol=lf","*.toml text eol=lf","*.yaml text eol=lf","*.yml text eol=lf","*.ipynb text eol=lf"],lfsDefaults:["*.onnx","*.pt","*.safetensors","*.parquet","*.h5","*.zip"],generatedPatterns:["poetry.lock","uv.lock","docs/_build/**"]},"rust-systems":{label:"Rust / Systems Engineering",textPatterns:["*.rs text eol=lf","*.toml text eol=lf","*.c text eol=lf","*.h text eol=lf","*.proto text eol=lf"],lfsDefaults:["*.wasm","*.tar.zst","*.bin","*.png"],generatedPatterns:["Cargo.lock","target/**"]},"unity-gamedev":{label:"Unity / Game Assets",textPatterns:["*.cs text eol=lf diff=csharp","*.shader text eol=lf","*.cginc text eol=lf","*.json text eol=lf","*.meta text eol=lf"],lfsDefaults:["*.fbx","*.obj","*.psd","*.png","*.wav","*.ogg","*.mp4","*.unitypackage"],generatedPatterns:["Packages/packages-lock.json"]},"monorepo-polyglot":{label:"Polyglot Monorepo",textPatterns:["*.ts text eol=lf","*.py text eol=lf","*.go text eol=lf","*.rs text eol=lf","*.sql text eol=lf","*.yaml text eol=lf","*.json text eol=lf","*.md text eol=lf"],lfsDefaults:["*.png","*.jpg","*.mp4","*.pdf","*.zip","*.parquet"],generatedPatterns:["package-lock.json","pnpm-lock.yaml","Cargo.lock","go.sum","**/dist/**","**/generated/**"]}};function nt(e){const r=tt[e.stack],n=[`# Generated by GitLoom Studio v1.0.0 — ${r.label}`,"# Normalize text files and enforce deterministic cross-platform line endings",""],t=[];e.defaultEol==="lf"?n.push("* text=auto eol=lf"):e.defaultEol==="crlf"?(n.push("* text=auto eol=crlf"),t.push("Global default eol=crlf can break POSIX scripts and Docker builds; *.sh is pinned to eol=lf below.")):n.push("* text=auto"),n.push("","# Shell & Windows script safety","*.sh text eol=lf","*.bash text eol=lf","*.zsh text eol=lf","*.bat text eol=crlf","*.cmd text eol=crlf","*.ps1 text eol=crlf","",`# ${r.label} source defaults`,...r.textPatterns);const s=e.enableLfs?Array.from(new Set([...r.lfsDefaults,...(e.customLfsPatterns??[]).map(a=>a.trim()).filter(a=>a.length>0)])):[];if(e.enableLfs){n.push("","# Git LFS tracked binary assets");for(const a of s){a.includes("\\")&&t.push(`LFS pattern "${a}" contains a Windows backslash; normalized to POSIX "/".`);const c=a.replace(/\\/g,"/");n.push(`${c} filter=lfs diff=lfs merge=lfs -text`)}}else n.push("","# Binary files (prevent diff/CRLF corruption without Git LFS)","*.png binary","*.jpg binary","*.webp binary","*.pdf binary","*.zip binary");if(e.markGeneratedFiles){n.push("","# Hide generated files & lockfiles from noisy PR diffs");for(const a of r.generatedPatterns)n.push(`${a} linguist-generated=true`)}e.unionMergeChangelog&&n.push("","# Reduce merge conflicts on append-mostly release logs","CHANGELOG.md merge=union"),e.exportIgnoreDevFiles&&n.push("","# Exclude internal tooling from `git archive` release tarballs",".github/ export-ignore",".gitattributes export-ignore",".gitignore export-ignore","tests/ export-ignore");const o=n.filter(a=>{const c=a.trim();return c.length>0&&!c.startsWith("#")}).length;return{content:n.join(`
`)+`
`,lfsPatterns:s,ruleCount:o,warnings:t}}const rt=/^(?:@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]{0,99})?|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;function st(e){return rt.test(e.trim())}function Fe(e){const r=e.replace(/\r\n/g,`
`).split(`
`),n=[];return r.forEach((t,s)=>{const o=t.replace(/(^|\s)#.*$/,"").trim();if(!o)return;const a=o.split(/\s+/),c=a[0]??"",i=a.slice(1);n.push({line:s+1,raw:t,pattern:c,owners:i})}),n}function ot(e){return/[.+^${}()|[\]\\]/.test(e)?`\\${e}`:e}function at(e){let r="",n=0;for(;n<e.length;){const t=e[n]??"",s=e[n+1];t==="*"&&s==="*"?e[n+2]==="/"?(r+="(?:.*/)?",n+=3):(r+=".*",n+=2):t==="*"?(r+="[^/]*",n+=1):t==="?"?(r+="[^/]",n+=1):(r+=ot(t),n+=1)}return r}function ve(e,r){const n=e.trim().replace(/\\/g,"/"),t=r.trim().replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,"");if(!n||!t)return!1;if(n==="*"||n==="**"||n==="/**")return!0;const s=n.endsWith("/"),o=n.startsWith("/")||n.slice(0,s?-1:void 0).includes("/");let a=n.replace(/^\/+/,"");s&&(a=a.replace(/\/+$/,""));const c=at(a);let i;return s?i=o?`^${c}/.+`:`(?:^|/)${c}/.+`:o?i=`^${c}(?:/.*)?$`:i=`(?:^|/)${c}(?:/.*)?$`,new RegExp(i).test(t)}function it(e){const r=e.trim().replace(/\\/g,"/");if(r==="*"||r==="**"||r==="/**")return["README.md","src/index.ts","docs/guide/intro.md"];const n=r.endsWith("/"),t=r.startsWith("/")||r.slice(0,n?-1:void 0).includes("/"),s=r.replace(/^\/+/,"").replace(/\/+$/,""),o=s.replace(/\*\*\//g,"deep/nested/").replace(/\*\*/g,"deep/nested").replace(/\*/g,"sample").replace(/\?/g,"x"),a=s.replace(/\*\*\//g,"").replace(/\*\*/g,"leaf").replace(/\*/g,"other").replace(/\?/g,"y"),c=new Set,i=l=>{l&&(n?(c.add(`${l}/file.ts`),c.add(`${l}/sub/item.md`)):(c.add(l),l.includes(".")||c.add(`${l}/nested.ts`)),t||(n?c.add(`pkg/${l}/file.ts`):c.add(`pkg/${l}`)))};return i(o),i(a),Array.from(c)}function ct(e,r){const n=e.trim().replace(/\\/g,"/"),t=r.trim().replace(/\\/g,"/");if(!n||!t)return!1;if(n===t||t==="*"||t==="**"||t==="/**")return!0;const s=it(n);if(s.length===0)return!1;const o=s.filter(a=>ve(n,a));return o.length===0?!1:o.every(a=>ve(t,a))}function lt(e){const r=Fe(e),n=[];r.forEach((o,a)=>{o.pattern.includes("\\")&&n.push({line:o.line,severity:"error",code:"backslash-path",message:`Pattern "${o.pattern}" uses Windows backslashes. Use POSIX forward slashes "/".`}),o.owners.length===0&&n.push({line:o.line,severity:"warning",code:"missing-owner",message:`Pattern "${o.pattern}" specifies no owners (explicitly clears ownership for matched paths).`});for(const c of o.owners)st(c)||n.push({line:o.line,severity:"error",code:"invalid-owner",message:`Invalid owner "${c}". Use @username, @org/team, or email@domain.com.`});(o.pattern==="*"||o.pattern==="**")&&a>0&&a===r.length-1&&n.push({line:o.line,severity:"warning",code:"broad-rule-last",message:`Catch-all "${o.pattern}" is placed last. Because CODEOWNERS uses last-match-wins, it overrides every rule above it! Move "${o.pattern}" to the top.`});for(let c=a+1;c<r.length;c+=1){const i=r[c];if(i){if(o.pattern.replace(/\\/g,"/")===i.pattern.replace(/\\/g,"/")){n.push({line:o.line,severity:"error",code:"duplicate-pattern",message:`Duplicate pattern "${o.pattern}" is completely overridden by identical rule on line ${i.line}.`,shadowedByLine:i.line});break}if(ct(o.pattern,i.pattern)){n.push({line:o.line,severity:"error",code:"shadowed-rule",message:`Rule "${o.pattern}" (line ${o.line}) is completely shadowed by broader later rule "${i.pattern}" on line ${i.line} (last match wins).`,shadowedByLine:i.line});break}}}});const t=n.filter(o=>o.severity==="error").length,s=n.filter(o=>o.severity==="warning").length;return{entries:r,issues:n,errorCount:t,warningCount:s,valid:t===0}}function dt(e,r){const n=typeof e=="string"?Fe(e):e,t=r.trim().replace(/\\/g,"/").replace(/^\.\//,"").replace(/^\/+/,""),s=n.filter(a=>ve(a.pattern,t)),o=s[s.length-1]??null;return{path:t,matchedRules:s,winningRule:o,owners:o?o.owners:[]}}function Ae(e){switch(e){case"fullstack-monorepo":return["# CODEOWNERS — Last matching rule wins!","# Default fallback owners belong at the TOP of the file.","* @nana-studio/platform-core","","# Frontend & UI","/apps/web/ @nana-studio/frontend","*.css @nana-studio/design-systems","","# Core DAG Engine & Security","/src/core/ @nana-studio/engine-leads","/src/core/auth/ @nana-studio/security","","# Release & CI Configuration","/.github/ @nana-studio/release-eng","/package.json @nana-studio/release-eng"].join(`
`)+`
`;case"shadow-conflict-demo":return["# Intentional Shadowing Demo — inspect the linter warnings below!","/src/core/auth/ @nana-studio/security","/src/core/ @nana-studio/engine-leads","src\\legacy\\ broken-owner-without-at","/docs/ @nana-studio/docs","/docs/ @nana-studio/devrel","* @nana-studio/everyone"].join(`
`)+`
`;case"security-regulated":return["# Regulated Production CODEOWNERS","* @acme/engineering-leads","/infra/ @acme/sre-team @acme/secops","/migrations/ @acme/dba-reviewers","*.sql @acme/dba-reviewers","/security/ @acme/appsec security@acme-corp.example","/.github/workflows/ @acme/secops"].join(`
`)+`
`}}const ut=[{id:"detached-head-save",title:"Rescue Commits Made on a Detached HEAD",category:"detached-head",risk:"safe",symptom:'You checked out a tag or commit hash, made commits, and saw "You are in detached HEAD state".',explanation:"Creating a new branch right at your current detached HEAD immediately anchors every commit so garbage collection never drops them.",commands:["git switch -c rescue/detached-work","git log --oneline -n 5"],undoCommand:"git switch main && git branch -d rescue/detached-work"},{id:"undo-wrong-rebase",title:"Undo a Bad or Tangled Rebase",category:"rebase",risk:"caution",symptom:"A rebase finished with wrong conflict resolutions or flattened commits unexpectedly.",explanation:"Git saves your pre-rebase branch tip in both ORIG_HEAD and the reflog. Resetting back to the pre-rebase entry restores the exact old commits and hashes.",commands:["git reflog -n 10","git reset --hard ORIG_HEAD"],undoCommand:"git reset --hard HEAD@{1}"},{id:"recover-hard-reset",title:"Recover Commits Lost After git reset --hard",category:"reflog",risk:"caution",symptom:"You ran `git reset --hard HEAD~2` and realized you still need those commits.",explanation:"Committed objects remain in `.git/objects` until GC expires them (typically 30-90 days). Find the previous hash in `git reflog` and create a rescue branch or reset back.",commands:["git reflog -n 8","git branch rescue/recovered HEAD@{1}","git switch rescue/recovered"],undoCommand:"git switch - && git branch -D rescue/recovered"},{id:"split-last-commit",title:"Split the Last Commit into Multiple Clean Commits",category:"commits",risk:"history-rewrite",symptom:"Your latest unpushed commit bundles two unrelated changes together.",explanation:"A mixed reset to HEAD~1 keeps every edited file in your working directory while unstaging them so you can stage and commit each logical piece cleanly.",commands:["git reset --mixed HEAD~1","git add -p",'git commit -m "feat(core): first logical change"','git add -A && git commit -m "test(core): second logical change"'],undoCommand:"git reset --hard HEAD@{1}"},{id:"move-commits-off-main",title:"Move Local Commits Accidentally Made on main to a Feature Branch",category:"branches",risk:"history-rewrite",symptom:"You made 2 local commits directly on `main` instead of a new feature branch.",explanation:"Create the feature branch first (preserving both commits), then rewind local `main` back to `origin/main` (or `HEAD~2`).",commands:["git branch feature/moved-work","git reset --hard HEAD~2","git switch feature/moved-work"],undoCommand:"git switch main && git reset --hard feature/moved-work"},{id:"safe-undo-pushed-commit",title:"Safely Undo a Commit Already Pushed to a Shared Branch",category:"commits",risk:"safe",symptom:"A buggy commit was already merged and pushed to `main`; force-pushing is prohibited.",explanation:"`git revert` creates a brand-new inverse commit on top of `main`, preserving linear team history without rewriting anyone else’s checkout.",commands:["git revert <bad-commit-hash>","git show --stat HEAD"],undoCommand:"git revert HEAD"},{id:"recover-deleted-branch",title:"Recover a Force-Deleted Local Branch (-D)",category:"branches",risk:"safe",symptom:"You ran `git branch -D feature/x` and want the branch tip back.",explanation:"Locate the last commit hash from `git reflog` (or the terminal output of `branch -D`) and recreate the branch pointer at that exact commit.",commands:['git reflog --grep-reflog="checkout: moving from feature/x" -n 5',"git branch feature/x <saved-commit-hash>"],undoCommand:"git branch -d feature/x"},{id:"abort-conflict-mid-op",title:"Cleanly Abort an In-Progress Merge, Rebase, or Cherry-Pick",category:"rebase",risk:"safe",symptom:"Conflict markers exploded mid-operation and you want to return to your clean starting state.",explanation:"Every multi-step Git operation provides an atomic `--abort` flag that restores HEAD and your working tree.",commands:["git rebase --abort   # if rebasing","git merge --abort    # if merging","git cherry-pick --abort  # if cherry-picking"],undoCommand:"git status"}];function ht(e,r="all"){const n=e.trim().toLowerCase();return ut.filter(t=>r!=="all"&&t.category!==r?!1:n?[t.title,t.symptom,t.explanation,t.category,...t.commands].join(" ").toLowerCase().includes(n):!0)}function mt(e,r){e.innerHTML=`
    <div class="stack">
      <div class="grid-equal">
        <div class="card">
          <h2>
            <span>.gitattributes Generator</span>
            <span id="ga-rule-count" class="pill pill-info"></span>
          </h2>

          <div class="grid-equal" style="margin-bottom: 10px;">
            <div class="field-group">
              <label for="ga-stack">Repository Stack Preset</label>
              <select id="ga-stack">
                <option value="typescript-web">TypeScript / Vite Web App</option>
                <option value="python-ml">Python / Machine Learning</option>
                <option value="rust-systems">Rust / Systems Engineering</option>
                <option value="unity-gamedev">Unity / Game Assets</option>
                <option value="monorepo-polyglot">Polyglot Monorepo</option>
              </select>
            </div>
            <div class="field-group">
              <label for="ga-eol">Default Text Line Endings</label>
              <select id="ga-eol">
                <option value="lf" selected>LF (Recommended)</option>
                <option value="auto">Auto (OS native)</option>
                <option value="crlf">CRLF (Windows)</option>
              </select>
            </div>
          </div>

          <div class="row" style="margin-bottom: 10px;">
            <label class="checkbox-row"><input type="checkbox" id="ga-lfs" checked /> Enable Git LFS</label>
            <label class="checkbox-row"><input type="checkbox" id="ga-generated" checked /> Mark lockfiles/dist as linguist-generated</label>
            <label class="checkbox-row"><input type="checkbox" id="ga-union" checked /> Union merge CHANGELOG.md</label>
            <label class="checkbox-row"><input type="checkbox" id="ga-export" checked /> export-ignore tests &amp; CI</label>
          </div>

          <div class="field-group">
            <label for="ga-custom-lfs">Extra LFS Globs (comma-separated, optional)</label>
            <input type="text" id="ga-custom-lfs" class="code-input" placeholder="*.glb, *.sqlite3" />
          </div>

          <div id="ga-warnings" style="margin-bottom: 10px;"></div>

          <div class="toolbar">
            <button type="button" class="btn btn-sm btn-primary" id="ga-copy">Copy .gitattributes</button>
            <button type="button" class="btn btn-sm" id="ga-download">Download .gitattributes</button>
          </div>
          <pre id="ga-preview" class="code-preview"></pre>
        </div>

        <div class="card">
          <h2>
            <span>CODEOWNERS Studio &amp; Shadow Linter</span>
            <span id="co-status-pill" class="pill pill-offline"></span>
          </h2>

          <div class="toolbar">
            <button type="button" class="btn btn-sm" data-co-preset="fullstack-monorepo">Fullstack Monorepo</button>
            <button type="button" class="btn btn-sm" data-co-preset="shadow-conflict-demo">Shadow Conflict Demo</button>
            <button type="button" class="btn btn-sm" data-co-preset="security-regulated">Security Regulated</button>
            <button type="button" class="btn btn-sm btn-primary" id="co-copy" style="margin-left:auto;">Copy</button>
            <button type="button" class="btn btn-sm" id="co-download">Download</button>
          </div>

          <div class="field-group">
            <label for="co-editor">CODEOWNERS Rules (Last matching rule wins!)</label>
            <textarea id="co-editor" class="code-input" rows="10">${w(Ae("shadow-conflict-demo"))}</textarea>
          </div>

          <h3>Path Owner Simulator</h3>
          <div class="row" style="margin-bottom: 10px;">
            <input type="text" id="co-test-path" class="code-input" style="flex:1;" value="src/core/auth/token.ts" placeholder="src/core/auth/token.ts" />
          </div>
          <div id="co-path-result" class="console-banner" style="margin-top:0; margin-bottom:12px;"></div>

          <h3>Conflict &amp; Shadow Linter Diagnostics</h3>
          <ul id="co-issues-list" class="issue-list"></ul>
        </div>
      </div>

      <div class="card">
        <h2>
          <span>Safe Git Rescue Cookbook</span>
          <span class="muted-note">Copyable CLI recipes with explicit risk level &amp; undo command</span>
        </h2>
        <div class="toolbar">
          <input type="search" id="rc-search" style="max-width: 340px;" placeholder="Search rescue recipe (e.g. rebase, reset, detached, split)..." />
          <select id="rc-category" style="max-width: 220px;">
            <option value="all">All Categories</option>
            <option value="reflog">Reflog Recovery</option>
            <option value="detached-head">Detached HEAD</option>
            <option value="rebase">Rebase &amp; Conflicts</option>
            <option value="commits">Commit Surgery</option>
            <option value="branches">Branch Recovery</option>
          </select>
        </div>
        <div id="rc-grid" class="recipe-grid"></div>
      </div>
    </div>
  `;const n=e.querySelector("#ga-stack"),t=e.querySelector("#ga-eol"),s=e.querySelector("#ga-lfs"),o=e.querySelector("#ga-generated"),a=e.querySelector("#ga-union"),c=e.querySelector("#ga-export"),i=e.querySelector("#ga-custom-lfs"),l=e.querySelector("#ga-preview"),d=e.querySelector("#ga-warnings"),h=e.querySelector("#ga-rule-count");let f="";function m(){const S=i.value.split(",").map(L=>L.trim()).filter(L=>L.length>0),E=nt({stack:n.value,defaultEol:t.value,enableLfs:s.checked,customLfsPatterns:S,markGeneratedFiles:o.checked,unionMergeChangelog:a.checked,exportIgnoreDevFiles:c.checked});f=E.content,l.textContent=E.content,h.textContent=`${E.ruleCount} rules`,d.innerHTML=E.warnings.length>0?`<ul class="issue-list">${E.warnings.map(L=>`<li class="issue-item severity-warning">${w(L)}</li>`).join("")}</ul>`:""}for(const S of[n,t,s,o,a,c,i])S.addEventListener("input",m),S.addEventListener("change",m);e.querySelector("#ga-copy").addEventListener("click",()=>{r.copyText(f,".gitattributes")}),e.querySelector("#ga-download").addEventListener("click",()=>{r.downloadText(".gitattributes",f,"text/plain;charset=utf-8")});const g=e.querySelector("#co-editor"),b=e.querySelector("#co-test-path"),k=e.querySelector("#co-path-result"),H=e.querySelector("#co-issues-list"),x=e.querySelector("#co-status-pill");function D(){const S=lt(g.value);x.className=S.valid?S.warningCount>0?"pill pill-warn":"pill pill-offline":"pill pill-danger",x.textContent=S.valid?`${S.entries.length} rules · 0 errors`:`${S.errorCount} error(s) · ${S.warningCount} warning(s)`,S.issues.length===0?H.innerHTML='<li class="issue-item">All CODEOWNERS rules are valid with zero shadowed or duplicate patterns.</li>':H.innerHTML=S.issues.map(L=>`
          <li class="issue-item severity-${w(L.severity)}">
            <strong>Line ${L.line} [${w(L.code)}]:</strong> ${w(L.message)}
          </li>
        `).join("");const E=dt(S.entries,b.value);if(E.winningRule){const L=E.owners.length>0?E.owners.join(", "):"(explicitly unowned)";k.className="console-banner is-ok",k.innerHTML=`
        <div><strong>Path:</strong> <code>${w(E.path)}</code></div>
        <div><strong>Winning Rule (Line ${E.winningRule.line}):</strong> <code>${w(E.winningRule.pattern)}</code> &rarr; <strong>${w(L)}</strong></div>
        <div class="muted-note">Matched ${E.matchedRules.length} rule(s) in file order (last match wins).</div>
      `}else k.className="console-banner",k.innerHTML=`<div>No rule matches <code>${w(E.path)}</code>.</div>`}g.addEventListener("input",D),b.addEventListener("input",D),e.addEventListener("click",S=>{const E=S.target,L=E==null?void 0:E.getAttribute("data-co-preset");L&&(g.value=Ae(L),D());const V=E==null?void 0:E.getAttribute("data-recipe-copy");V&&r.copyText(V,"Git rescue commands")}),e.querySelector("#co-copy").addEventListener("click",()=>{r.copyText(g.value,"CODEOWNERS")}),e.querySelector("#co-download").addEventListener("click",()=>{r.downloadText("CODEOWNERS",g.value,"text/plain;charset=utf-8")});const u=e.querySelector("#rc-search"),y=e.querySelector("#rc-category"),M=e.querySelector("#rc-grid");function $(){const S=ht(u.value,y.value);if(S.length===0){M.innerHTML='<p class="muted-note">No matching rescue recipes found.</p>';return}M.innerHTML=S.map(E=>{const L=E.risk==="safe"?"pill-offline":E.risk==="caution"?"pill-warn":"pill-danger",V=E.commands.join(`
`);return`
          <article class="recipe-card">
            <div class="row" style="justify-content: space-between;">
              <span class="pill ${L}">${w(E.risk)}</span>
              <button type="button" class="btn btn-sm" data-recipe-copy="${w(V)}">Copy Commands</button>
            </div>
            <h3>${w(E.title)}</h3>
            <p><strong>Symptom:</strong> ${w(E.symptom)}</p>
            <p>${w(E.explanation)}</p>
            <pre class="code-preview" style="max-height:140px;">${w(V)}</pre>
            <p><strong>Undo:</strong> <code>${w(E.undoCommand)}</code></p>
          </article>
        `}).join("")}u.addEventListener("input",$),y.addEventListener("change",$),m(),D(),$()}function ft(){const e=document.querySelector("#toast-region"),r=s=>{if(!e)return;const o=document.createElement("div");o.className="toast",o.textContent=s,e.appendChild(o),window.setTimeout(()=>{o.remove()},2600)};return{copyText:(s,o)=>{var a;(a=navigator.clipboard)!=null&&a.writeText?navigator.clipboard.writeText(s).then(()=>r(`Copied ${o} to clipboard.`),()=>r(`Unable to copy ${o}; select text manually.`)):r(`Clipboard API unavailable; select ${o} manually.`)},downloadText:(s,o,a)=>{const c=new Blob([o],{type:a}),i=URL.createObjectURL(c),l=document.createElement("a");l.href=i,l.download=s,document.body.appendChild(l),l.click(),l.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),500),r(`Downloaded ${s}.`)},showToast:r}}function pt(){const e=Array.from(document.querySelectorAll("[data-tab]")),r={dag:document.querySelector("#panel-dag"),changelog:document.querySelector("#panel-changelog"),policy:document.querySelector("#panel-policy")},n=t=>{for(const s of e){const o=s.dataset.tab===t;s.classList.toggle("is-active",o),s.setAttribute("aria-selected",String(o))}for(const[s,o]of Object.entries(r)){if(!o)continue;const a=s===t;o.classList.toggle("is-active",a),o.hidden=!a}};for(const t of e)t.addEventListener("click",()=>{t.dataset.tab&&n(t.dataset.tab)})}function gt(){const e=document.querySelector("#panel-dag"),r=document.querySelector("#panel-changelog"),n=document.querySelector("#panel-policy");if(!e||!r||!n)return;const t=ft();pt();const s=et(e,t);Qe(r,s.getState,t),mt(n,t)}gt();
