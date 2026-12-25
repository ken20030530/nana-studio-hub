/* empty css               */(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))l(i);new MutationObserver(i=>{for(const t of i)if(t.type==="childList")for(const o of t.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&l(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const t={};return i.integrity&&(t.integrity=i.integrity),i.referrerPolicy&&(t.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?t.credentials="include":i.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function l(i){if(i.ep)return;i.ep=!0;const t=n(i);fetch(i.href,t)}})();function Re(e){return Number.isFinite(e)?Math.trunc(e)>>>0:2654435769}function je(e,a){if(!Number.isFinite(e)||e<=0)throw new Error("LogNormal mean must be a finite positive number.");if(!Number.isFinite(a)||a<0)throw new Error("LogNormal stdDev must be a finite non-negative number.");if(a===0)return{mu:Math.log(e),sigma:0};const n=a*a/(e*e),l=Math.log(1+n),i=Math.sqrt(l);return{mu:Math.log(e)-.5*l,sigma:i}}function ze(e,a){let n=(e^a+2654435769)>>>0;return n=Math.imul(n^n>>>16,2246822507)>>>0,n=Math.imul(n^n>>>13,3266489909)>>>0,(n^n>>>16)>>>0}function ue(e){const a=Re(e);let n=a,l=!1,i=0;const t=()=>{n=n+1831565813>>>0;let p=n;return p=Math.imul(p^p>>>15,p|1),p^=p+Math.imul(p^p>>>7,p|61),((p^p>>>14)>>>0)/4294967296},o=(p,u)=>{if(u<p)throw new Error(`Invalid uniform bounds: min (${p}) > max (${u}).`);return u===p?p:p+t()*(u-p)},d=(p,u)=>{const g=Math.ceil(p),C=Math.floor(u);if(C<g)throw new Error(`Invalid integer bounds: [${p}, ${u}].`);return g===C?g:g+Math.floor(t()*(C-g+1))},v=(p=0,u=1)=>{if(u<0||!Number.isFinite(u))throw new Error("Gaussian stdDev must be finite and non-negative.");if(u===0)return p;if(l)return l=!1,p+i*u;const g=Math.max(t(),1e-12),C=t(),A=Math.sqrt(-2*Math.log(g)),E=2*Math.PI*C,V=A*Math.cos(E);return i=A*Math.sin(E),l=!0,p+V*u},k=(p,u)=>{if(u<0||!Number.isFinite(u))throw new Error("LogNormal sigma must be finite and non-negative.");return Math.exp(u===0?p:v(p,u))},T=(p,u)=>{const{mu:g,sigma:C}=je(p,u);return k(g,C)},y=p=>{if(p.length===0)throw new Error("Discrete outcomes cannot be empty.");let u=0,g=-1;for(let E=0;E<p.length;E++){const V=p[E].weight;if(!Number.isFinite(V)||V<0)throw new Error(`Invalid discrete outcome weight at index ${E}: ${V}`);V>0&&(u+=V,g=E)}if(u<=0||g===-1)throw new Error("Discrete outcomes must have strictly positive total weight.");const C=t()*u;let A=0;for(let E=0;E<p.length;E++){const V=p[E].weight;if(!(V<=0)&&(A+=V,C<A))return p[E].value}return p[g].value};return{seed:a,next:t,nextInt:d,nextUniform:o,nextGaussian:v,nextLogNormal:k,nextLogNormalFromMeanStd:T,nextDiscrete:y,nextMixture:p=>{if(p.length===0)throw new Error("Mixture components cannot be empty.");const u=p.map(C=>({value:C,weight:C.weight})),g=y(u);switch(g.kind){case"gaussian":return v(g.mean,g.stdDev);case"lognormal":return T(g.mean,g.stdDev);case"uniform":return o(g.min,g.max);case"point":return g.value}},shuffle:p=>{const u=p.slice();for(let g=u.length-1;g>0;g--){const C=Math.floor(t()*(g+1)),A=u[g];u[g]=u[C],u[C]=A}return u},fork:p=>ue(ze(n,Re(p)))}}function ie(e,a){const n=e.length;if(n===0)return 0;if(n===1)return e[0];const i=Math.min(1,Math.max(0,a))*(n-1),t=Math.floor(i),o=Math.ceil(i);if(t===o)return e[t];const d=i-t;return e[t]*(1-d)+e[o]*d}function fe(e){const a=e.length;if(a===0)throw new Error("Cannot compute distribution statistics for an empty sample array.");const n=new Float64Array(a);let l=0;for(let s=0;s<a;s++){const R=e[s];n[s]=R,l+=R}n.sort();const i=l/a;let t=0,o=0;for(let s=0;s<a;s++){const R=n[s]-i,p=R*R;t+=p,o+=p*R}const d=t/a,v=Math.sqrt(d),k=v>1e-12?o/a/(v*v*v):0,T=Math.max(1,Math.floor(a*.05));let y=0;for(let s=0;s<T;s++)y+=n[s];const P=y/T;return{count:a,min:n[0],max:n[a-1],ev:i,stdDev:v,skewness:k,p10:ie(n,.1),p25:ie(n,.25),p50:ie(n,.5),p62_5:ie(n,.625),p75:ie(n,.75),p90:ie(n,.9),cvar05:P}}function Se(e,a,n,l,i){const t=Math.max(2,Math.floor(a)),o=Math.min(1,Math.max(0,n)),d=Math.max(0,i),v=Math.max(0,e)+d,k=Math.max(0,v-Math.max(0,l));return o*k/(t-1)}function pe(e,a,n,l,i){const t=Math.max(0,e),o=Math.max(2,Math.floor(a)),d=Math.min(1,Math.max(0,n)),v=Math.max(0,l),k=Math.max(0,i),T=d/(o-1);if(T<=0||t+k<=v)return t;const y=(t+T*(v-k))/(1+T);return Math.max(0,y)}function Ue(e){const a=Math.max(100,Math.floor(e.trials??2e4)),n=e.seed??20260420,l=Math.max(0,e.sunkCost),i=Math.max(2,Math.floor(e.totalBidders)),t=Math.min(1,Math.max(0,e.rebateRate)),o=Math.max(0,e.rebateBasePrice),d=Math.max(0,e.expectedWinnerMarkup),v=Math.max(0,e.currentBid),k=Math.max(9,Math.floor(e.curveSteps??25)),T=ue(n),y=new Array(a),P=e.valuationSource;if(P.kind==="samples"){if(P.samples.length===0)throw new Error("Sample-based valuation source cannot be empty.");const m=Math.max(0,P.noisePct??0),B=P.samples.length;for(let D=0;D<a;D++){const K=P.samples[T.nextInt(0,B-1)],_=m>0?T.nextGaussian(1,m):1;y[D]=Math.max(0,K*_)}}else if(P.kind==="lognormal")for(let m=0;m<a;m++)y[m]=Math.max(0,T.nextLogNormalFromMeanStd(P.mean,P.stdDev));else if(P.kind==="gaussian")for(let m=0;m<a;m++)y[m]=Math.max(0,T.nextGaussian(P.mean,P.stdDev));else for(let m=0;m<a;m++)y[m]=Math.max(0,T.nextMixture(P.components));const s=fe(y),R=new Array(a),p=new Array(a);let u=0,g=0;const C=Math.max(1,v);for(let m=0;m<a;m++){const B=y[m],D=B-v-l;R[m]=D,D>0&&u++,B>v&&g++,p[m]=(B-v)/C}const A=fe(R),E=Se(v,i,t,o,d),V=s.ev-v-l,j=E-l,q=V-j,I=q>=0?"CONTINUE":"FOLD",x=pe(s.ev,i,t,o,d),r=pe(s.p50,i,t,o,d),c=pe(s.p25,i,t,o,d),b=Math.max(0,s.ev),M=Math.max(0,s.ev-l),$=Math.max(0,x-M),G=Math.max(0,Math.min(s.p10,v,x)*.8),f=Math.max(G+10,Math.max(s.p90,v,x)*1.08),w=Float64Array.from(y).sort(),O=m=>{let B=0,D=w.length;for(;B<D;){const K=B+D>>>1;w[K]<=m?B=K+1:D=K}return w.length-B},h=[];for(let m=0;m<k;m++){const B=k===1?0:m/(k-1),D=G+B*(f-G),K=Se(D,i,t,o,d),_=s.ev-D-l,J=K-l,ee=_-J,le=O(D+l)/a;h.push({bid:D,continueNetEV:_,foldNetEV:J,expectedRebate:K,edgeToContinue:ee,winProfitProb:le,recommendedAction:ee>=0?"CONTINUE":"FOLD"})}return{trials:a,seed:n,valuationSamples:y,valuationStats:s,netProfitAtBidStats:A,decision:I,currentBid:v,sunkCost:l,totalBidders:i,rebateRate:t,rebateBasePrice:o,expectedWinnerMarkup:d,continueNetEV:V,foldNetEV:j,edgeToContinue:q,expectedRebateAtBid:E,nashStoppingLine:x,medianStoppingLine:r,defensiveStoppingLine:c,grossBreakEvenBid:b,allInBreakEvenBid:M,sunkCostTrapGap:$,winProfitProb:u/a,marginalPositiveProb:g/a,bidCurve:h,returnSamplesAtBid:p}}const se=12,ce=10,De=["Common","Rare","Epic","Legendary","Mythic"],ke=[{id:"common-shard",name:"Token Shard",tier:"Common",width:1,height:1,allowRotate:!1,minValue:16,maxValue:34,weight:30},{id:"common-crate",name:"Supply Crate",tier:"Common",width:2,height:1,allowRotate:!0,minValue:36,maxValue:68,weight:24},{id:"common-kit",name:"Field Kit",tier:"Common",width:1,height:2,allowRotate:!0,minValue:38,maxValue:72,weight:22},{id:"rare-relay",name:"Relay Module",tier:"Rare",width:2,height:2,allowRotate:!1,minValue:120,maxValue:200,weight:18},{id:"rare-optic",name:"Optic Rod",tier:"Rare",width:3,height:1,allowRotate:!0,minValue:105,maxValue:174,weight:14},{id:"epic-reactor",name:"Reactor Core",tier:"Epic",width:2,height:3,allowRotate:!0,minValue:330,maxValue:510,weight:11},{id:"epic-matrix",name:"Shield Matrix",tier:"Epic",width:3,height:2,allowRotate:!0,minValue:360,maxValue:540,weight:10},{id:"legendary-vault",name:"Sovereign Vault",tier:"Legendary",width:3,height:3,allowRotate:!1,minValue:810,maxValue:1170,weight:6},{id:"legendary-conduit",name:"Aegis Conduit",tier:"Legendary",width:4,height:2,allowRotate:!0,minValue:760,maxValue:1120,weight:5},{id:"mythic-relic",name:"Celestial Relic",tier:"Mythic",width:4,height:3,allowRotate:!0,minValue:1800,maxValue:2640,weight:3},{id:"mythic-crown",name:"Astral Crown",tier:"Mythic",width:3,height:4,allowRotate:!0,minValue:1920,maxValue:2760,weight:2}];function Ie(e,a,n=ke){const l=n.filter(o=>o.tier===e);if(l.length===0)return{min:20*a,max:40*a};let i=1/0,t=-1/0;for(const o of l){const d=o.width*o.height;i=Math.min(i,o.minValue/d),t=Math.max(t,o.maxValue/d)}return{min:Math.round(i*a),max:Math.round(t*a)}}function ge(e,a,n,l,i,t,o){if(l<0||i<0||t<=0||o<=0||l+o>a||i+t>n)return!1;for(let d=l;d<l+o;d++){const v=d*n;for(let k=i;k<i+t;k++)if(e[v+k]!==0)return!1}return!0}function de(e,a,n,l,i,t,o){for(let d=n;d<n+t;d++){const v=d*a;for(let k=l;k<l+i;k++)e[v+k]=o}}function ye(e){if(!e)return null;const a=Math.max(0,e.tolerancePct)/100;return{min:Math.max(0,e.target*(1-a)),max:Math.max(0,e.target*(1+a))}}function We(e){var P;const a=e.rows??ce,n=e.cols??se,l=e.catalog??ke,i=e.lockedSlots??[],t=e.blockedCells??[];if(a<=0||n<=0)return{valid:!1,reason:"Grid dimensions must be positive."};const o=new Uint8Array(a*n);for(const s of t){if(s.row<0||s.row>=a||s.col<0||s.col>=n)return{valid:!1,reason:`Blocked cell (${s.row}, ${s.col}) is outside grid bounds.`};o[s.row*n+s.col]=2}let d=0,v=0,k=0;const T=new Set(((P=e.clues.topTierCount)==null?void 0:P.tiers)??["Legendary","Mythic"]);for(const s of i){if(!ge(o,a,n,s.row,s.col,s.width,s.height))return{valid:!1,reason:`Locked slot "${s.id}" (${s.width}x${s.height} at r${s.row},c${s.col}) overlaps another slot/blocked cell or exceeds grid bounds.`};de(o,n,s.row,s.col,s.width,s.height,1);const R=s.width*s.height,p=Ie(s.tier,R,l),u=s.knownValue??s.minValue??p.min,g=s.knownValue??s.maxValue??p.max;if(u>g)return{valid:!1,reason:`Locked slot "${s.id}" has minValue > maxValue.`};d+=u,v=Math.max(v,u/R),T.has(s.tier)&&k++}if(e.clues.valuationRange){const{min:s,max:R}=e.clues.valuationRange;if(s>R)return{valid:!1,reason:"Valuation range clue has min > max."};if(d>R)return{valid:!1,reason:`Locked items alone have minimum value ${d.toFixed(0)}, exceeding valuation range max ${R.toFixed(0)}.`}}if(e.clues.topTierCount){const{min:s,max:R}=e.clues.topTierCount;if(s>R||s<0)return{valid:!1,reason:"Top-tier count clue has invalid bounds."};if(k>R)return{valid:!1,reason:`Locked slots already contain ${k} top-tier items, exceeding clue max ${R}.`}}const y=ye(e.clues.highestCellValueAnchor);return y&&v>y.max+1e-9?{valid:!1,reason:`Locked item single-cell value (${v.toFixed(1)}) exceeds highest-cell-value anchor ceiling (${y.max.toFixed(1)}).`}:{valid:!0}}function qe(e,a){let n=0,l=0,i=0;const t=a.topTierCount?new Set(a.topTierCount.tiers):null;for(let d=0;d<e.length;d++){const v=e[d];n+=v.value,v.valuePerCell>l&&(l=v.valuePerCell),t&&t.has(v.tier)&&i++}if(a.topTierCount&&(i<a.topTierCount.min||i>a.topTierCount.max))return{valid:!1,failedClue:"topTierCount",totalValue:n,maxCellValue:l,topTierItems:i};const o=ye(a.highestCellValueAnchor);return o&&(l<o.min-1e-9||l>o.max+1e-9)?{valid:!1,failedClue:"highestCellValueAnchor",totalValue:n,maxCellValue:l,topTierItems:i}:a.valuationRange&&(n<a.valuationRange.min-1e-9||n>a.valuationRange.max+1e-9)?{valid:!1,failedClue:"valuationRange",totalValue:n,maxCellValue:l,topTierItems:i}:{valid:!0,failedClue:"none",totalValue:n,maxCellValue:l,topTierItems:i}}function xe(e,a,n){if(n<=a)return a;const l=(e.next()+e.next())*.5;return a+l*(n-a)}function be(e,a,n,l,i,t){const o=[{w:l.width,h:l.height}];l.allowRotate&&l.width!==l.height&&o.push({w:l.height,h:l.width});const d=o.length===2&&i.next()<.5?[o[1],o[0]]:o;for(const{w:v,h:k}of d){const T=a-k,y=n-v;if(T<0||y<0)continue;for(let R=0;R<18;R++){const p=i.nextInt(0,T),u=i.nextInt(0,y);if(ge(e,a,n,p,u,v,k)){de(e,n,p,u,v,k,1);const g=v*k,C=t?Math.max(l.minValue,t.min):l.minValue,A=t?Math.min(l.maxValue,t.max):l.maxValue,E=xe(i,C,Math.max(C,A));return{templateId:l.id,name:l.name,tier:l.tier,row:p,col:u,width:v,height:k,value:E,valuePerCell:E/g,locked:!1}}}const P=(T+1)*(y+1),s=i.nextInt(0,P-1);for(let R=0;R<P;R++){const p=(s+R)%P,u=Math.floor(p/(y+1)),g=p%(y+1);if(ge(e,a,n,u,g,v,k)){de(e,n,u,g,v,k,1);const C=v*k,A=t?Math.max(l.minValue,t.min):l.minValue,E=t?Math.min(l.maxValue,t.max):l.maxValue,V=xe(i,A,Math.max(A,E));return{templateId:l.id,name:l.name,tier:l.tier,row:u,col:g,width:v,height:k,value:V,valuePerCell:V/C,locked:!1}}}}return null}function Z(){return{Common:0,Rare:0,Epic:0,Legendary:0,Mythic:0}}function ve(e,a){return Array.from({length:e},()=>new Array(a).fill(0))}function Qe(e){var le;const a=e.rows??ce,n=e.cols??se,l=e.catalog??ke,i=e.lockedSlots??[],t=e.blockedCells??[],o=Math.max(0,e.minHiddenItems??4),d=Math.max(o,e.maxHiddenItems??11),v=Math.max(10,Math.floor(e.targetPosteriorSamples??1e3)),k=Math.max(v*4,Math.floor(e.maxAttempts??18e3)),T=e.seed??20260420,y=We(e);if(!y.valid)return{feasible:!1,infeasibilityReason:y.reason,rows:a,cols:n,attempts:0,accepted:0,acceptanceRate:0,posteriorValues:[],summary:null,tierExpectedCounts:Z(),tierPresenceProb:Z(),cellValueHeatmap:ve(a,n),representativeBoard:null,rejectionBreakdown:{packing:0,topTierCount:0,highestCellValueAnchor:0,valuationRange:0}};const P=ue(T),s=ye(e.clues.highestCellValueAnchor),R=new Set(((le=e.clues.topTierCount)==null?void 0:le.tiers)??["Legendary","Mythic"]),p=new Uint8Array(a*n);for(const S of t)p[S.row*n+S.col]=2;let u=0;for(const S of i)de(p,n,S.row,S.col,S.width,S.height,1),R.has(S.tier)&&u++;const g=s?l.filter(S=>S.minValue/(S.width*S.height)<=s.max+1e-9):l,C=g.filter(S=>R.has(S.tier)),A=g.filter(S=>!R.has(S.tier)),E=s?g.filter(S=>{const z=S.width*S.height;return S.maxValue/z>=s.min-1e-9&&S.minValue/z<=s.max+1e-9}):[],V=C.map(S=>({value:S,weight:S.weight})),j=A.map(S=>({value:S,weight:S.weight})),q=E.filter(S=>R.has(S.tier)).map(S=>({value:S,weight:S.weight})),I=E.filter(S=>!R.has(S.tier)).map(S=>({value:S,weight:S.weight})),x=[],r=[],c=Z(),b=Z(),M=ve(a,n);let $=0,G=0,f=0,w=0,O=0;for(;$<k&&x.length<v;){$++;const S=p.slice(),z=[];for(const L of i){const H=L.width*L.height,W=Ie(L.tier,H,l),Y=L.knownValue??L.minValue??W.min,Q=L.knownValue??L.maxValue??W.max,Ke=s?Math.min(Q,s.max*H):Q,Ce=L.knownValue!==void 0?L.knownValue:xe(P,Y,Math.max(Y,Ke));z.push({templateId:`locked-${L.id}`,name:L.label??`Locked ${L.tier}`,tier:L.tier,row:L.row,col:L.col,width:L.width,height:L.height,value:Ce,valuePerCell:Ce/H,locked:!0})}let oe=0,he=3;e.clues.topTierCount&&(oe=Math.max(0,e.clues.topTierCount.min-u),he=Math.max(0,e.clues.topTierCount.max-u));const me=oe===he?oe:e.clues.topTierCount?P.nextInt(oe,he):P.nextDiscrete([{value:0,weight:32},{value:1,weight:40},{value:2,weight:21},{value:3,weight:7}]);let we=!1;if(me>0){if(V.length===0){G++;continue}for(let L=0;L<me;L++){const H=P.nextDiscrete(V),W=H.width*H.height,Y=s?{min:H.minValue,max:s.max*W}:void 0,Q=be(S,a,n,H,P,Y);if(!Q){we=!0;break}z.push(Q)}}if(we){G++;continue}let ne=0;for(const L of z)L.valuePerCell>ne&&(ne=L.valuePerCell);if(s&&ne<s.min){const H=(e.clues.topTierCount?u+me<e.clues.topTierCount.max:!0)?[...I,...q]:I;if(H.length>0){const W=P.nextDiscrete(H),Y=W.width*W.height,Q=be(S,a,n,W,P,{min:s.min*Y,max:s.max*Y});Q&&(z.push(Q),ne=Math.max(ne,Q.valuePerCell))}}const Ge=P.nextInt(o,d),Oe=z.length-i.length,He=Math.max(0,Ge-Oe);if(j.length>0)for(let L=0;L<He;L++){const H=P.nextDiscrete(j),W=H.width*H.height,Y=s?{min:H.minValue,max:s.max*W}:void 0,Q=be(S,a,n,H,P,Y);if(!Q)break;z.push(Q)}const te=qe(z,e.clues);if(!te.valid){te.failedClue==="topTierCount"?f++:te.failedClue==="highestCellValueAnchor"?w++:te.failedClue==="valuationRange"&&O++;continue}x.push(te.totalValue),r.length<400&&r.push({totalValue:te.totalValue,items:z});const $e=new Set;for(const L of z){c[L.tier]++,$e.add(L.tier);for(let H=L.row;H<L.row+L.height;H++)for(let W=L.col;W<L.col+L.width;W++)M[H][W]+=L.valuePerCell}for(const L of $e)b[L]++}const h=x.length,m={packing:G,topTierCount:f,highestCellValueAnchor:w,valuationRange:O};if(h===0)return{feasible:!1,infeasibilityReason:"No valid 12x10 board satisfied all combined clues within the attempt budget. Relax one clue range or check locked slots.",rows:a,cols:n,attempts:$,accepted:0,acceptanceRate:0,posteriorValues:[],summary:null,tierExpectedCounts:Z(),tierPresenceProb:Z(),cellValueHeatmap:ve(a,n),representativeBoard:null,rejectionBreakdown:m};const B=fe(x),D=Z(),K=Z();for(const S of De)D[S]=c[S]/h,K[S]=b[S]/h;const _=M.map(S=>S.map(z=>z/h));let J=null,ee=1/0;for(const S of r){const z=Math.abs(S.totalValue-B.p50);z<ee&&(ee=z,J=S.items)}return{feasible:!0,rows:a,cols:n,attempts:$,accepted:h,acceptanceRate:$>0?h/$:0,posteriorValues:x,summary:B,tierExpectedCounts:D,tierPresenceProb:K,cellValueHeatmap:_,representativeBoard:J,rejectionBreakdown:m}}function Me(e){if(e.length===0)throw new Error("Kelly outcomes cannot be empty.");let a=0;for(const n of e){if(!Number.isFinite(n.netReturn))throw new Error(`Invalid netReturn: ${n.netReturn}`);if(!Number.isFinite(n.probability)||n.probability<0)throw new Error(`Invalid probability: ${n.probability}`);a+=n.probability}if(a<=0)throw new Error("Total probability must be strictly positive.");return e.filter(n=>n.probability>0).map(n=>({netReturn:n.netReturn,probability:n.probability/a}))}function _e(e,a=64){if(e.length===0)throw new Error("Return samples cannot be empty.");if(e.length<=a){const o=1/e.length;return e.map(d=>({netReturn:Math.max(-.9999,d),probability:o}))}const n=Float64Array.from(e).sort(),l=n.length,i=Math.max(8,Math.min(a,l)),t=[];for(let o=0;o<i;o++){const d=Math.floor(o*l/i),v=Math.floor((o+1)*l/i);if(v<=d)continue;let k=0;for(let T=d;T<v;T++)k+=Math.max(-.9999,n[T]);t.push({netReturn:k/(v-d),probability:(v-d)/l})}return t}function Pe(e,a){let n=0;for(let l=0;l<e.length;l++){const{netReturn:i,probability:t}=e[l],o=1+a*i;if(o<=0)return-1/0;n+=t*Math.log(o)}return n}function Te(e,a){let n=0;for(let l=0;l<e.length;l++){const{netReturn:i,probability:t}=e[l],o=1+a*i;if(o<=1e-15)return-1/0;n+=t*i/o}return n}function Ye(e,a){let n=0;for(let l=0;l<e.length;l++){const{netReturn:i,probability:t}=e[l],o=i/(1+a*i);n-=t*o*o}return n}function Xe(e,a=1){const n=Me(e);let l=0,i=1/0;for(const T of n)l+=T.probability*T.netReturn,T.netReturn<i&&(i=T.netReturn);if(l<=0)return 0;const t=i<0?-1/i-1e-7:a,o=Math.max(0,Math.min(a,t));if(o<=0)return 0;if(Te(n,o)>=0)return o;let d=0,v=o,k=Math.min(o*.5,l);for(let T=0;T<60;T++){const y=Te(n,k);if(Math.abs(y)<1e-12||v-d<1e-12)break;y>0?d=k:v=k;const P=Ye(n,k),s=P<-1e-15?k-y/P:(d+v)*.5;s>d&&s<v?k=s:k=(d+v)*.5}return Math.max(0,Math.min(o,k))}function Ze(e){const a=Me(e.outcomes),n=Math.max(1e-6,e.bankroll),l=Math.max(0,e.fraction),i=Math.max(1,Math.floor(e.horizon)),t=Math.max(50,Math.floor(e.paths)),o=n*Math.min(.999,Math.max(.001,e.ruinThresholdFraction)),d=n*Math.max(1.01,e.targetMultiple),v=new Float64Array(a.length);let k=0;for(let u=0;u<a.length;u++)k+=a[u].probability,v[u]=k;v[a.length-1]=1;const T=ue(e.seed),y=new Float64Array(t);let P=0,s=0,R=0;for(let u=0;u<t;u++){let g=n,C=n,A=0,E=!1,V=!1;for(let j=0;j<i;j++){const q=T.next();let I=0,x=a.length-1;for(;I<x;){const M=I+x>>>1;v[M]<q?I=M+1:x=M}const r=a[I].netReturn,c=Math.max(0,1+l*r);g*=c,g>C&&(C=g);const b=C>0?(C-g)/C:1;if(b>A&&(A=b),g<=o&&(E=!0,g<=1e-9)){g=0;break}g>=d&&(V=!0)}y[u]=g,E&&P++,V&&s++,R+=A}y.sort();const p=u=>{const g=u*(t-1),C=Math.floor(g),A=Math.ceil(g);return C===A?y[C]:y[C]+(g-C)*(y[A]-y[C])};return{ruinProbability:P/t,targetHitProbability:s/t,medianTerminalBankroll:p(.5),p10TerminalBankroll:p(.1),p90TerminalBankroll:p(.9),meanMaxDrawdown:R/t}}function Je(e){const a=Me(e.outcomes),n=Math.max(1,e.bankroll),l=Math.min(1,Math.max(.01,e.maxFractionCap??1)),i=Math.max(5,Math.floor(e.horizon??60)),t=Math.max(100,Math.floor(e.simPaths)),o=Math.min(.95,Math.max(.05,e.ruinThresholdFraction??.5)),d=Math.max(1.1,e.targetMultiple??2),v=e.seed??20260420;let k=0,T=1/0,y=-1/0;for(const E of a)k+=E.probability*E.netReturn,E.netReturn<T&&(T=E.netReturn),E.netReturn>y&&(y=E.netReturn);const P=T<0?Math.min(l,-1/T-1e-6):l,s=Xe(a,l),R=Pe(a,s),u=[{label:"0.00x (No Bet)",mult:0},{label:"0.25x (Quarter Kelly)",mult:.25},{label:"0.50x (Half Kelly)",mult:.5},{label:"0.75x (Three-Quarter)",mult:.75},{label:"1.00x (Full Kelly)",mult:1},{label:"1.25x (Overbet)",mult:1.25},{label:"1.50x (Aggressive Overbet)",mult:1.5},{label:"2.00x (Double Kelly)",mult:2}].map(({label:E,mult:V},j)=>{const q=s*V,I=Math.min(P,Math.max(0,q)),x=Pe(a,I),r=R>1e-12?x/R*100:V===0?100:0,c=I<=1e-12?{ruinProbability:0,targetHitProbability:0,medianTerminalBankroll:n,p10TerminalBankroll:n,p90TerminalBankroll:n,meanMaxDrawdown:0}:Ze({outcomes:a,fraction:I,bankroll:n,horizon:i,paths:t,ruinThresholdFraction:o,targetMultiple:d,seed:v+j*7919});return{multiplierLabel:E,multiplier:V,fraction:I,stake:n*I,expectedLogGrowth:x,geometricGrowthPct:(Math.exp(x)-1)*100,arithmeticReturnPct:I*k*100,growthEfficiencyPct:r,ruinProbability:c.ruinProbability,targetHitProbability:c.targetHitProbability,medianTerminalBankroll:c.medianTerminalBankroll,p10TerminalBankroll:c.p10TerminalBankroll,p90TerminalBankroll:c.p90TerminalBankroll,meanMaxDrawdown:c.meanMaxDrawdown}}),g=u[1],C=u[2],A=u[4];return{bankroll:n,arithmeticMeanReturn:k,minPossibleReturn:T,maxPossibleReturn:y,solvencyCap:P,fullKellyFraction:s,quarterKelly:g,halfKelly:C,fullKelly:A,sensitivityTable:u}}function X(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function et(e){const a=String(e);return/[",\r\n]/.test(a)?`"${a.replace(/"/g,'""')}"`:a}function N(e,a=1){return Number.isFinite(e)?e.toLocaleString("en-US",{minimumFractionDigits:a,maximumFractionDigits:a}):"N/A"}function ae(e,a=1){return Number.isFinite(e)?`${(e*100).toFixed(a)}%`:"N/A"}function Ee(e){const a=Math.max(480,Math.floor(e.width??820)),n=Math.max(260,Math.floor(e.height??360)),l=Math.max(8,Math.min(80,Math.floor(e.bins??32))),i=e.title??"Monte Carlo Valuation Distribution & CDF",t=e.unit??"pts";if(e.samples.length===0)return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${n}" width="${a}" height="${n}" role="img" aria-label="${X(i)}">`,`  <rect width="${a}" height="${n}" rx="12" fill="#0d1426" stroke="#243152" stroke-width="1" />`,`  <text x="${a/2}" y="${n/2}" text-anchor="middle" fill="#94a3b8" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14">${X("No simulation samples available")}</text>`,"</svg>"].join(`
`);const o=Float64Array.from(e.samples).sort(),d=o.length,v=[e.markers.p25,e.markers.p50,e.markers.ev];e.markers.breakEven!==void 0&&Number.isFinite(e.markers.breakEven)&&v.push(e.markers.breakEven),e.markers.foldRebateThreshold!==void 0&&Number.isFinite(e.markers.foldRebateThreshold)&&v.push(e.markers.foldRebateThreshold);const k=o[Math.floor(.005*(d-1))],T=o[Math.floor(.995*(d-1))];let y=Math.min(k,...v),P=Math.max(T,...v);if(P-y<1e-6)y-=1,P+=1;else{const h=(P-y)*.04;y=Math.max(0,y-h),P+=h}const s=new Uint32Array(l),R=P-y;for(let h=0;h<d;h++){const m=(o[h]-y)/R,B=Math.min(l-1,Math.max(0,Math.floor(m*l)));s[B]++}let p=1;for(let h=0;h<l;h++)s[h]>p&&(p=s[h]);const u=58,g=54,C=76,A=46,E=a-u-g,V=n-C-A,j=h=>{const m=(h-y)/R;return u+Math.min(1,Math.max(0,m))*E},q=h=>C+V-h/p*V,I=h=>C+V-Math.min(1,Math.max(0,h))*V,x=[];x.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${n}" width="${a}" height="${n}" role="img" aria-label="${X(i)}">`),x.push("  <defs>"),x.push('    <linearGradient id="evloomBarGrad" x1="0" y1="0" x2="0" y2="1">'),x.push('      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.82" />'),x.push('      <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.30" />'),x.push("    </linearGradient>"),x.push('    <linearGradient id="evloomTailGrad" x1="0" y1="0" x2="0" y2="1">'),x.push('      <stop offset="0%" stop-color="#fb7185" stop-opacity="0.72" />'),x.push('      <stop offset="100%" stop-color="#9f1239" stop-opacity="0.28" />'),x.push("    </linearGradient>"),x.push("  </defs>"),x.push(`  <rect width="${a}" height="${n}" rx="12" fill="#0d1426" stroke="#243152" stroke-width="1" />`),x.push(`  <text x="${u}" y="26" fill="#f8fafc" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">${X(i)}</text>`),x.push(`  <text x="${a-g}" y="26" text-anchor="end" fill="#94a3b8" font-family="ui-monospace, monospace" font-size="11">${X(`N = ${d.toLocaleString("en-US")} trials · Unit: ${t}`)}</text>`),x.push('  <g stroke="#1e293b" stroke-width="1">');for(let h=0;h<=4;h++){const m=h*.25,B=I(m);x.push(`    <line x1="${u}" y1="${B.toFixed(1)}" x2="${u+E}" y2="${B.toFixed(1)}" />`)}x.push("  </g>"),x.push('  <g fill="#94a3b8" font-family="ui-monospace, monospace" font-size="10">');for(let h=0;h<=4;h++){const m=h*25,B=I(h*.25),D=h*.25*p/d*100;x.push(`    <text x="${u-8}" y="${(B+3).toFixed(1)}" text-anchor="end">${D.toFixed(1)}%</text>`),x.push(`    <text x="${u+E+8}" y="${(B+3).toFixed(1)}" text-anchor="start" fill="#34d399">${m}%</text>`)}x.push(`    <text x="14" y="${(C+V/2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 14 ${(C+V/2).toFixed(1)})" fill="#94a3b8">Density</text>`),x.push(`    <text x="${a-12}" y="${(C+V/2).toFixed(1)}" text-anchor="middle" transform="rotate(90 ${a-12} ${(C+V/2).toFixed(1)})" fill="#34d399">CDF</text>`),x.push("  </g>");const r=E/l,c=e.markers.breakEven;x.push('  <g class="histogram-bars">');for(let h=0;h<l;h++){const m=s[h];if(m===0)continue;const B=y+(h+.5)/l*R,D=u+h*r+.8,K=Math.max(1.5,r-1.6),_=q(m),J=C+V-_,ee=c!==void 0&&B<c?"url(#evloomTailGrad)":"url(#evloomBarGrad)";x.push(`    <rect x="${D.toFixed(1)}" y="${_.toFixed(1)}" width="${K.toFixed(1)}" height="${J.toFixed(1)}" rx="2" fill="${ee}" />`)}x.push("  </g>");const b=64,M=[];for(let h=0;h<=b;h++){const m=h/b,B=Math.min(d-1,Math.floor(m*(d-1))),D=j(o[B]),K=I(m);M.push(`${D.toFixed(1)},${K.toFixed(1)}`)}x.push(`  <polyline class="cdf-curve" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linejoin="round" points="${M.join(" ")}" />`),x.push('  <g stroke="#334155" stroke-width="1">'),x.push(`    <line x1="${u}" y1="${C+V}" x2="${u+E}" y2="${C+V}" />`),x.push("  </g>"),x.push('  <g fill="#94a3b8" font-family="ui-monospace, monospace" font-size="10">');for(let h=0;h<=5;h++){const m=y+h/5*R,B=u+h/5*E;x.push(`    <text x="${B.toFixed(1)}" y="${C+V+18}" text-anchor="middle">${X(N(m,0))}</text>`)}x.push("  </g>");const $=[{key:"p25",label:"P25",value:e.markers.p25,color:"#fbbf24",dash:"4 3"},{key:"p50",label:"P50",value:e.markers.p50,color:"#38bdf8",dash:"4 2"},{key:"ev",label:"EV",value:e.markers.ev,color:"#34d399",dash:""}];e.markers.breakEven!==void 0&&Number.isFinite(e.markers.breakEven)&&$.push({key:"break-even",label:"Break-Even",value:e.markers.breakEven,color:"#fb7185",dash:"6 3"}),e.markers.foldRebateThreshold!==void 0&&Number.isFinite(e.markers.foldRebateThreshold)&&$.push({key:"fold-rebate",label:"Fold-Rebate",value:e.markers.foldRebateThreshold,color:"#c084fc",dash:"2 2"});const G=$.map(h=>({...h,x:j(h.value)}));x.push('  <g class="marker-legend" font-family="ui-monospace, monospace" font-size="10.5">');let f=u;const w=47;for(const h of G){const m=`${h.label}: ${N(h.value,1)}`,B=Math.max(76,m.length*6.5+18);f+B>a-g+20&&(f=u),x.push(`    <rect x="${f.toFixed(1)}" y="${w-10}" width="8" height="8" rx="2" fill="${h.color}" />`),x.push(`    <text x="${(f+12).toFixed(1)}" y="${w-2}" fill="#e2e8f0">${X(m)}</text>`),f+=B}x.push("  </g>");const O=G.slice().sort((h,m)=>h.x-m.x);x.push('  <g class="chart-markers">');for(let h=0;h<O.length;h++){const m=O[h],B=m.dash?` stroke-dasharray="${m.dash}"`:"",D=C+12+h%2*14;x.push(`    <line data-marker="${X(m.key)}" x1="${m.x.toFixed(1)}" y1="${C}" x2="${m.x.toFixed(1)}" y2="${C+V}" stroke="${m.color}" stroke-width="1.8"${B} />`);const K=m.x>u+E-75?"end":"start",_=K==="end"?-4:4;x.push(`    <text x="${(m.x+_).toFixed(1)}" y="${D}" text-anchor="${K}" fill="${m.color}" font-family="ui-monospace, monospace" font-size="9.5" font-weight="600">${X(m.label)}</text>`)}return x.push("  </g>"),x.push("</svg>"),x.join(`
`)}function Be(e){const a=e.title??"EvLoom Studio Decision Report",n=e.unit??"pts",l=[];l.push(`# ${a}`),l.push(""),l.push("> Generated offline by **EvLoom Studio v1.0.0** (100% deterministic local computation)."),l.push("");const i=e.gridPosterior,t=i==null?void 0:i.summary;if(i&&t){const o=t;l.push("## 1. 12×10 Grid Mystery-Box Constrained Posterior"),l.push(""),l.push(`- **Accepted Boards**: ${i.accepted} / ${i.attempts} (${ae(i.acceptanceRate,2)})`),l.push(`- **Posterior EV**: ${N(o.ev,1)} ${n} (StdDev ${N(o.stdDev,1)})`),l.push(`- **Quantiles**: P10 ${N(o.p10,1)} | P25 ${N(o.p25,1)} | P50 ${N(o.p50,1)} | P75 ${N(o.p75,1)} | P90 ${N(o.p90,1)}`),l.push(""),l.push("| Tier | Expected Count | Presence Prob |"),l.push("| --- | ---: | ---: |");for(const d of["Common","Rare","Epic","Legendary","Mythic"])l.push(`| ${d} | ${i.tierExpectedCounts[d].toFixed(2)} | ${ae(i.tierPresenceProb[d],1)} |`);l.push("")}if(e.auctionResult){const o=e.auctionResult,d=o.valuationStats;l.push("## 2. Rebate-Auction Monte Carlo & Nash Stopping Line"),l.push(""),l.push(`- **Trials**: ${o.trials.toLocaleString("en-US")} (Seed: \`${o.seed}\`)`),l.push(`- **Recommendation at Bid ${N(o.currentBid,1)} ${n}**: **${o.decision}** (Edge to Continue: ${N(o.edgeToContinue,1)} ${n})`),l.push(`- **Nash Stopping Line (Continue vs. Fold-for-Rebate)**: **${N(o.nashStoppingLine,1)} ${n}**`),l.push(`- **All-In Break-Even Bid (after Sunk Cost ${N(o.sunkCost,1)})**: ${N(o.allInBreakEvenBid,1)} ${n}`),l.push(`- **Continue Net EV**: ${N(o.continueNetEV,1)} ${n} | **Fold Net EV**: ${N(o.foldNetEV,1)} ${n} (Rebate: ${N(o.expectedRebateAtBid,1)} ${n})`),l.push(""),l.push("| Metric | Value |"),l.push("| --- | ---: |"),l.push(`| P10 | ${N(d.p10,1)} ${n} |`),l.push(`| P25 | ${N(d.p25,1)} ${n} |`),l.push(`| P50 (Median) | ${N(d.p50,1)} ${n} |`),l.push(`| P62.5 | ${N(d.p62_5,1)} ${n} |`),l.push(`| P75 | ${N(d.p75,1)} ${n} |`),l.push(`| P90 | ${N(d.p90,1)} ${n} |`),l.push(`| EV (Mean) | ${N(d.ev,1)} ${n} |`),l.push(`| StdDev | ${N(d.stdDev,1)} ${n} |`),l.push(`| CVaR(5%) | ${N(d.cvar05,1)} ${n} |`),l.push("")}if(e.kellyResult){const o=e.kellyResult;l.push("## 3. Kelly Criterion Bankroll Sizing"),l.push(""),l.push(`- **Bankroll**: ${N(o.bankroll,2)} | **Full Kelly f***: ${ae(o.fullKellyFraction,2)} | **Arithmetic Mean Return**: ${ae(o.arithmeticMeanReturn,2)}`),l.push(""),l.push("| Fraction Tier | Allocation | Stake | Geo Growth / Bet | Efficiency | Ruin Prob | Median Terminal |"),l.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: |");for(const d of o.sensitivityTable)l.push(`| ${d.multiplierLabel} | ${ae(d.fraction,2)} | ${N(d.stake,2)} | ${d.geometricGrowthPct.toFixed(3)}% | ${d.growthEfficiencyPct.toFixed(1)}% | ${ae(d.ruinProbability,1)} | ${N(d.medianTerminalBankroll,2)} |`);l.push("")}return l.join(`
`)}function tt(e){const a=[["Section","Metric","Value","Notes"]],n=e.gridPosterior,l=n==null?void 0:n.summary;if(n&&l){const i=l;a.push(["GridPosterior","AcceptedBoards",String(n.accepted),`of ${n.attempts} attempts`]),a.push(["GridPosterior","EV",i.ev.toFixed(4),"Posterior mean"]),a.push(["GridPosterior","P25",i.p25.toFixed(4),"25th percentile"]),a.push(["GridPosterior","P50",i.p50.toFixed(4),"Median"]),a.push(["GridPosterior","P75",i.p75.toFixed(4),"75th percentile"])}if(e.auctionResult){const i=e.auctionResult,t=i.valuationStats;a.push(["AuctionSummary","Trials",String(i.trials),`seed=${i.seed}`]),a.push(["AuctionSummary","Decision",i.decision,`bid=${i.currentBid.toFixed(2)}`]),a.push(["AuctionSummary","NashStoppingLine",i.nashStoppingLine.toFixed(4),"Continue vs Fold-Rebate"]),a.push(["AuctionSummary","AllInBreakEvenBid",i.allInBreakEvenBid.toFixed(4),`sunkCost=${i.sunkCost.toFixed(2)}`]),a.push(["AuctionQuantiles","P10",t.p10.toFixed(4),""]),a.push(["AuctionQuantiles","P25",t.p25.toFixed(4),""]),a.push(["AuctionQuantiles","P50",t.p50.toFixed(4),""]),a.push(["AuctionQuantiles","P62.5",t.p62_5.toFixed(4),""]),a.push(["AuctionQuantiles","P75",t.p75.toFixed(4),""]),a.push(["AuctionQuantiles","P90",t.p90.toFixed(4),""]),a.push(["AuctionQuantiles","EV",t.ev.toFixed(4),""]),a.push(["AuctionQuantiles","StdDev",t.stdDev.toFixed(4),""]),a.push(["AuctionQuantiles","CVaR05",t.cvar05.toFixed(4),"Expected Shortfall 5%"]);for(const o of i.bidCurve)a.push(["BidCurve",o.bid.toFixed(2),o.edgeToContinue.toFixed(4),`continueEV=${o.continueNetEV.toFixed(2)};foldEV=${o.foldNetEV.toFixed(2)};action=${o.recommendedAction}`])}if(e.kellyResult)for(const i of e.kellyResult.sensitivityTable)a.push(["KellySensitivity",i.multiplierLabel,i.fraction.toFixed(6),`stake=${i.stake.toFixed(2)};geoGrowthPct=${i.geometricGrowthPct.toFixed(4)};ruinProb=${i.ruinProbability.toFixed(4)}`]);return a.map(i=>i.map(et).join(",")).join(`
`)}const Ve=[{id:"vault-snipe",name:"High-Roll Vault Clues",description:"1–2 top-tier relics, highest cell anchor ~115 pts/cell, total box range 2,100–3,600.",lockedSlots:[{id:"slot-1",row:1,col:1,width:2,height:2,tier:"Rare",label:"Locked Relay",knownValue:165}],blockedCells:[{row:0,col:0},{row:0,col:11},{row:9,col:0},{row:9,col:11}],clues:{valuationRange:{min:2100,max:3600},highestCellValueAnchor:{target:115,tolerancePct:18},topTierCount:{tiers:["Legendary","Mythic"],min:1,max:2}},minHiddenItems:5,maxHiddenItems:10,seed:20260420},{id:"mythic-anchor",name:"Confirmed Mythic Anchor",description:"Cell anchor at 185 pts/cell strongly implies at least one Mythic 4x3 relic.",lockedSlots:[{id:"slot-m1",row:2,col:4,width:4,height:3,tier:"Mythic",label:"Revealed Relic",knownValue:2220}],blockedCells:[],clues:{valuationRange:{min:2900,max:5200},highestCellValueAnchor:{target:185,tolerancePct:12},topTierCount:{tiers:["Legendary","Mythic"],min:1,max:2}},minHiddenItems:4,maxHiddenItems:9,seed:13379001},{id:"mid-tier-sweep",name:"No-Top-Tier Value Box",description:"Zero Legendary/Mythic items, capped cell density <= 85 pts/cell.",lockedSlots:[{id:"slot-e1",row:3,col:2,width:3,height:2,tier:"Epic",label:"Shield Matrix",knownValue:450}],blockedCells:[],clues:{valuationRange:{min:900,max:1950},highestCellValueAnchor:{target:75,tolerancePct:18},topTierCount:{tiers:["Legendary","Mythic"],min:0,max:0}},minHiddenItems:6,maxHiddenItems:11,seed:880142}],Le=[{id:"four-bidder-rebate",name:"4-Bidder 25% Overpay Rebate",description:"Classic 4-player mystery auction with 25% winning overpay split across 3 folded bidders.",valuationSource:{kind:"lognormal",mean:2850,stdDev:720},sunkCost:220,totalBidders:4,rebateRate:.25,rebateBasePrice:1200,expectedWinnerMarkup:100,currentBid:2650,trials:2e4,seed:20260420},{id:"bimodal-jackpot",name:"Bimodal Jackpot Mixture",description:"70% mid-value box (~1,900) vs 30% jackpot tier (~4,600) under 5-bidder 30% rebate.",valuationSource:{kind:"mixture",components:[{kind:"lognormal",weight:.7,mean:1900,stdDev:340},{kind:"lognormal",weight:.3,mean:4600,stdDev:680}]},sunkCost:300,totalBidders:5,rebateRate:.3,rebateBasePrice:1500,expectedWinnerMarkup:150,currentBid:2500,trials:2e4,seed:42019},{id:"sunk-cost-trap",name:"Sunk-Cost Trap Scenario",description:"High sunk clue cost (650) creates a gap between All-In Break-Even and Rational Nash Fold Line.",valuationSource:{kind:"gaussian",mean:2200,stdDev:420},sunkCost:650,totalBidders:3,rebateRate:.25,rebateBasePrice:1e3,expectedWinnerMarkup:100,currentBid:1950,trials:2e4,seed:90901}],Fe=[{id:"classic-edge",name:"Classic +EV Edge (56% @ 1.15:1)",description:"Textbook binary positive-expectation wager illustrating Half vs. Full vs. Overbet Kelly.",mode:"binary",bankroll:1e4,winProb:.56,netOddsB:1.15,outcomes:[{netReturn:1.15,probability:.56},{netReturn:-1,probability:.44}],horizon:80,ruinThresholdFraction:.5,targetMultiple:2,seed:20260420},{id:"mystery-tiers",name:"4-Tier Mystery Box Payoff",description:"Multi-outcome discrete distribution: 45% dud (-0.55x), 35% solid (+0.25x), 15% epic (+1.1x), 5% mythic (+3.2x).",mode:"discrete",bankroll:25e3,winProb:.55,netOddsB:1.2,outcomes:[{netReturn:-.55,probability:.45},{netReturn:.25,probability:.35},{netReturn:1.1,probability:.15},{netReturn:3.2,probability:.05}],horizon:100,ruinThresholdFraction:.5,targetMultiple:2.5,seed:771122},{id:"asymmetric-rebate",name:"Rebate-Cushioned Auction Play",description:"Downside buffered by partial rebate (-0.35x) with asymmetric upside (+0.90x).",mode:"discrete",bankroll:15e3,winProb:.42,netOddsB:1.8,outcomes:[{netReturn:-.35,probability:.52},{netReturn:.45,probability:.33},{netReturn:1.35,probability:.15}],horizon:75,ruinThresholdFraction:.5,targetMultiple:2,seed:55109}],Ae=[{kind:"lock",tier:"Mythic",width:4,height:3,label:"Mythic 4x3"},{kind:"lock",tier:"Legendary",width:3,height:3,label:"Legendary 3x3"},{kind:"lock",tier:"Epic",width:2,height:3,label:"Epic 2x3"},{kind:"lock",tier:"Rare",width:2,height:2,label:"Rare 2x2"},{kind:"lock",tier:"Common",width:1,height:1,label:"Common 1x1"},{kind:"block",label:"Block Cell"},{kind:"erase",label:"Erase / Unlock"}];function F(e,a=1){return Number.isFinite(e)?e.toLocaleString("en-US",{minimumFractionDigits:a,maximumFractionDigits:a}):"N/A"}function U(e,a=1){return Number.isFinite(e)?`${(e*100).toFixed(a)}%`:"N/A"}function re(e,a,n){const l=new Blob([a],{type:n}),i=URL.createObjectURL(l),t=document.createElement("a");t.href=i,t.download=e,document.body.appendChild(t),t.click(),document.body.removeChild(t),setTimeout(()=>URL.revokeObjectURL(i),500)}function it(e){var E,V,j,q,I,x;const a=Ve[0],n=Le[0],l=Fe[0],i={activeTab:"grid",activeToolIndex:3,lockedSlots:a.lockedSlots.map(r=>({...r})),blockedCells:a.blockedCells.map(r=>({...r})),gridResult:null,auctionResult:null,kellyMode:l.mode,kellyResult:null,discreteOutcomes:l.outcomes.map(r=>({...r})),lastAuctionReturns:[]};e.innerHTML=`
    <div class="app-shell">
      <header class="site-header">
        <div class="brand-block">
          <img class="brand-logo" src="./favicon.svg" alt="EvLoom Studio Logo" width="42" height="42" />
          <div>
            <h1 class="brand-title">EvLoom Studio</h1>
            <p class="brand-sub">Offline Constrained Monte Carlo, 2D Grid Mystery-Box EV, Rebate-Auction Nash Bidding &amp; Kelly Decision Lab</p>
          </div>
        </div>
        <div class="header-meta">
          <span class="pill pill-version">v1.0.0</span>
          <span class="pill">100% Offline · Zero Telemetry</span>
          <a class="btn btn-sm" href="./privacy.html">Privacy Policy</a>
        </div>
      </header>

      <nav class="tab-bar" role="tablist" aria-label="Decision Studio Modules">
        <button class="tab-btn" role="tab" id="tab-btn-grid" data-tab="grid" aria-selected="true" aria-controls="panel-grid">1. Grid Mystery-Box Solver</button>
        <button class="tab-btn" role="tab" id="tab-btn-auction" data-tab="auction" aria-selected="false" aria-controls="panel-auction">2. Rebate-Auction Stopping Line</button>
        <button class="tab-btn" role="tab" id="tab-btn-kelly" data-tab="kelly" aria-selected="false" aria-controls="panel-kelly">3. Kelly Bankroll Lab</button>
      </nav>

      <main>
        <!-- TAB 1: GRID MYSTERY-BOX SOLVER -->
        <section id="panel-grid" class="tab-panel active" role="tabpanel" aria-labelledby="tab-btn-grid">
          <div class="layout-grid">
            <div class="panel">
              <h2 class="panel-heading">Clue Constraints &amp; Presets</h2>
              <div class="preset-row" id="grid-presets"></div>

              <div class="checkbox-row">
                <input type="checkbox" id="clue-val-enabled" checked />
                <label for="clue-val-enabled">Reference Valuation Range [Min, Max]</label>
              </div>
              <div class="form-grid">
                <div class="form-field">
                  <label for="clue-val-min">Min Total Value</label>
                  <input type="number" id="clue-val-min" value="${((E=a.clues.valuationRange)==null?void 0:E.min)??2100}" step="50" />
                </div>
                <div class="form-field">
                  <label for="clue-val-max">Max Total Value</label>
                  <input type="number" id="clue-val-max" value="${((V=a.clues.valuationRange)==null?void 0:V.max)??3600}" step="50" />
                </div>
              </div>

              <div class="checkbox-row">
                <input type="checkbox" id="clue-anchor-enabled" checked />
                <label for="clue-anchor-enabled">Highest Single-Cell Value Anchor</label>
              </div>
              <div class="form-grid">
                <div class="form-field">
                  <label for="clue-anchor-target">Target Value / Cell</label>
                  <input type="number" id="clue-anchor-target" value="${((j=a.clues.highestCellValueAnchor)==null?void 0:j.target)??115}" step="5" />
                </div>
                <div class="form-field">
                  <label for="clue-anchor-tol">Tolerance (%)</label>
                  <input type="number" id="clue-anchor-tol" value="${((q=a.clues.highestCellValueAnchor)==null?void 0:q.tolerancePct)??18}" min="1" max="60" step="1" />
                </div>
              </div>

              <div class="checkbox-row">
                <input type="checkbox" id="clue-top-enabled" checked />
                <label for="clue-top-enabled">Top-Tier Count (Legendary + Mythic)</label>
              </div>
              <div class="form-grid">
                <div class="form-field">
                  <label for="clue-top-min">Min Top-Tier Items</label>
                  <input type="number" id="clue-top-min" value="${((I=a.clues.topTierCount)==null?void 0:I.min)??1}" min="0" max="6" />
                </div>
                <div class="form-field">
                  <label for="clue-top-max">Max Top-Tier Items</label>
                  <input type="number" id="clue-top-max" value="${((x=a.clues.topTierCount)==null?void 0:x.max)??2}" min="0" max="6" />
                </div>
                <div class="form-field">
                  <label for="grid-samples">Posterior Samples</label>
                  <input type="number" id="grid-samples" value="800" min="50" max="5000" step="50" />
                </div>
                <div class="form-field">
                  <label for="grid-seed">Mulberry32 Seed</label>
                  <input type="number" id="grid-seed" value="${a.seed}" />
                </div>
              </div>

              <div class="action-bar">
                <button class="btn btn-primary" id="btn-run-grid">Run Constrained Posterior</button>
                <button class="btn btn-emerald" id="btn-send-to-auction">Use Posterior in Auction &rarr;</button>
                <button class="btn" id="btn-clear-grid">Clear Locks</button>
              </div>
              <div class="status-toast" id="grid-status" aria-live="polite"></div>
            </div>

            <div>
              <div class="panel">
                <h2 class="panel-heading">
                  <span>Interactive 12&times;10 Mystery-Box Grid</span>
                  <span class="muted" id="grid-lock-summary"></span>
                </h2>
                <div class="grid-toolbar" id="grid-paint-tools" role="group" aria-label="Grid Slot Painting Tools"></div>
                <div class="mystery-board-wrap">
                  <div class="mystery-grid" id="mystery-grid" role="grid" aria-label="12 by 10 Mystery Box Polyomino Grid"></div>
                </div>
              </div>

              <div class="panel">
                <h2 class="panel-heading">Constrained Posterior Summary</h2>
                <div id="grid-results-output"></div>
                <div class="chart-container" id="grid-svg-chart"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- TAB 2: REBATE-AUCTION STOPPING LINE -->
        <section id="panel-auction" class="tab-panel" role="tabpanel" aria-labelledby="tab-btn-auction">
          <div class="layout-grid">
            <div class="panel">
              <h2 class="panel-heading">Auction &amp; Rebate Model</h2>
              <div class="preset-row" id="auction-presets"></div>

              <div class="form-grid">
                <div class="form-field full">
                  <label for="auction-source-kind">Valuation Distribution Source</label>
                  <select id="auction-source-kind">
                    <option value="lognormal">Parametric LogNormal (Mean &amp; StdDev)</option>
                    <option value="gaussian">Parametric Gaussian (Mean &amp; StdDev)</option>
                    <option value="mixture">Bimodal Jackpot Mixture (70/30)</option>
                    <option value="gridPosterior">Imported 12&times;10 Grid Posterior Samples</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="auction-mean">Distribution Mean</label>
                  <input type="number" id="auction-mean" value="2850" step="50" />
                </div>
                <div class="form-field">
                  <label for="auction-std">Distribution StdDev</label>
                  <input type="number" id="auction-std" value="720" step="25" />
                </div>
                <div class="form-field">
                  <label for="auction-sunk">Sunk Entry / Clue Cost</label>
                  <input type="number" id="auction-sunk" value="${n.sunkCost}" min="0" step="20" />
                </div>
                <div class="form-field">
                  <label for="auction-current-bid">Current Bid to Evaluate</label>
                  <input type="number" id="auction-current-bid" value="${n.currentBid}" min="0" step="50" />
                </div>
                <div class="form-field">
                  <label for="auction-bidders">Total Bidders (N)</label>
                  <input type="number" id="auction-bidders" value="${n.totalBidders}" min="2" max="50" step="1" />
                </div>
                <div class="form-field">
                  <label for="auction-rebate-pct">Overpay Rebate Rate (%)</label>
                  <input type="number" id="auction-rebate-pct" value="${Math.round(n.rebateRate*100)}" min="0" max="100" step="1" />
                </div>
                <div class="form-field">
                  <label for="auction-base-price">Rebate Base Price</label>
                  <input type="number" id="auction-base-price" value="${n.rebateBasePrice}" min="0" step="50" />
                </div>
                <div class="form-field">
                  <label for="auction-markup">Rival Winner Markup</label>
                  <input type="number" id="auction-markup" value="${n.expectedWinnerMarkup}" min="0" step="25" />
                </div>
                <div class="form-field">
                  <label for="auction-trials">Monte Carlo Trials</label>
                  <input type="number" id="auction-trials" value="${n.trials}" min="1000" max="100000" step="1000" />
                </div>
                <div class="form-field">
                  <label for="auction-seed">Mulberry32 Seed</label>
                  <input type="number" id="auction-seed" value="${n.seed}" />
                </div>
              </div>

              <div class="action-bar">
                <button class="btn btn-primary" id="btn-run-auction">Run 20,000-Trial Engine</button>
                <button class="btn btn-emerald" id="btn-send-to-kelly">Send Returns to Kelly Lab &rarr;</button>
              </div>
              <div class="action-bar">
                <button class="btn btn-sm" id="btn-export-md">Download Markdown</button>
                <button class="btn btn-sm" id="btn-export-csv">Download CSV</button>
                <button class="btn btn-sm" id="btn-export-svg">Download SVG</button>
              </div>
              <div class="status-toast" id="auction-status" aria-live="polite"></div>
            </div>

            <div>
              <div class="panel">
                <h2 class="panel-heading">Nash Stopping Line &amp; Quantile Engine</h2>
                <div id="auction-decision-banner"></div>
                <div class="kpi-strip" id="auction-kpi-strip"></div>
                <div class="chart-container" id="auction-svg-chart"></div>
              </div>

              <div class="panel">
                <h2 class="panel-heading">Continue-Bid vs. Fold-for-Rebate Sweep</h2>
                <div class="data-table-wrap" id="auction-curve-table"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- TAB 3: KELLY BANKROLL LAB -->
        <section id="panel-kelly" class="tab-panel" role="tabpanel" aria-labelledby="tab-btn-kelly">
          <div class="layout-grid">
            <div class="panel">
              <h2 class="panel-heading">Kelly Criterion Parameters</h2>
              <div class="preset-row" id="kelly-presets"></div>

              <div class="form-grid">
                <div class="form-field full">
                  <label for="kelly-mode">Outcome Distribution Mode</label>
                  <select id="kelly-mode">
                    <option value="binary">Binary Wager (Win Prob &amp; Net Odds b)</option>
                    <option value="discrete">Multi-Outcome Discrete Returns</option>
                    <option value="auctionReturns">Imported Auction Return Distribution</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="kelly-bankroll">Starting Bankroll</label>
                  <input type="number" id="kelly-bankroll" value="${l.bankroll}" min="10" step="500" />
                </div>
                <div class="form-field">
                  <label for="kelly-winprob">Binary Win Prob (0–1)</label>
                  <input type="number" id="kelly-winprob" value="${l.winProb}" min="0.01" max="0.99" step="0.01" />
                </div>
                <div class="form-field">
                  <label for="kelly-odds">Binary Net Odds (b)</label>
                  <input type="number" id="kelly-odds" value="${l.netOddsB}" min="0.05" max="20" step="0.05" />
                </div>
                <div class="form-field">
                  <label for="kelly-horizon">Simulation Horizon (Bets)</label>
                  <input type="number" id="kelly-horizon" value="${l.horizon}" min="10" max="500" step="10" />
                </div>
                <div class="form-field">
                  <label for="kelly-ruin-pct">Ruin Floor (% of Start)</label>
                  <input type="number" id="kelly-ruin-pct" value="${Math.round(l.ruinThresholdFraction*100)}" min="5" max="90" step="5" />
                </div>
                <div class="form-field">
                  <label for="kelly-target-mult">Target Multiple (x)</label>
                  <input type="number" id="kelly-target-mult" value="${l.targetMultiple}" min="1.2" max="10" step="0.1" />
                </div>
                <div class="form-field full">
                  <label for="kelly-discrete-json">Discrete Outcomes (netReturn:prob per line, e.g. -0.55:0.45)</label>
                  <textarea id="kelly-discrete-json" rows="4">-0.55:0.45
0.25:0.35
1.10:0.15
3.20:0.05</textarea>
                </div>
                <div class="form-field full">
                  <label for="kelly-seed">Mulberry32 Seed</label>
                  <input type="number" id="kelly-seed" value="${l.seed}" />
                </div>
              </div>

              <div class="action-bar">
                <button class="btn btn-primary" id="btn-run-kelly">Run Kelly &amp; Risk-of-Ruin</button>
                <button class="btn btn-sm" id="btn-kelly-export-md">Download Report (.md)</button>
              </div>
              <div class="status-toast" id="kelly-status" aria-live="polite"></div>
            </div>

            <div>
              <div class="panel">
                <h2 class="panel-heading">Fractional Kelly Sizing (0.25&times; / 0.50&times; / 1.00&times;)</h2>
                <div class="kpi-strip" id="kelly-kpi-strip"></div>
              </div>

              <div class="panel">
                <h2 class="panel-heading">Kelly Sensitivity &amp; Drawdown Table</h2>
                <div class="data-table-wrap" id="kelly-sensitivity-table"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <span>EvLoom Studio v1.0.0 — Pure Client-Side Quantitative Decision Engine (Seeded Mulberry32)</span>
        <span>
          <a href="./privacy.html">Privacy &amp; Zero-Telemetry Guarantee</a>
        </span>
      </footer>
    </div>
  `;const t=r=>{const c=e.querySelector(`#${r}`);if(!c)throw new Error(`Missing required element #${r}`);return c},o=(r,c)=>{const b=Number(t(r).value);return Number.isFinite(b)?b:c},d=Array.from(e.querySelectorAll(".tab-btn")),v={grid:t("panel-grid"),auction:t("panel-auction"),kelly:t("panel-kelly")},k=r=>{i.activeTab=r;for(const c of d){const b=c.dataset.tab===r;c.setAttribute("aria-selected",String(b))}for(const c of Object.keys(v))v[c].classList.toggle("active",c===r)};for(const r of d)r.addEventListener("click",()=>{const c=r.dataset.tab;c&&k(c)});const T=()=>{const r=t("grid-paint-tools");r.innerHTML="",Ae.forEach((c,b)=>{const M=document.createElement("button");M.type="button",M.className=`btn btn-sm ${b===i.activeToolIndex?"btn-active":""}`,M.textContent=c.label,M.dataset.toolIndex=String(b),M.addEventListener("click",()=>{i.activeToolIndex=b,T()}),r.appendChild(M)})},y=()=>{var G;const r=t("mystery-grid");r.innerHTML="";const c=(G=i.gridResult)!=null&&G.feasible?i.gridResult.cellValueHeatmap:null;let b=1;if(c)for(const f of c)for(const w of f)w>b&&(b=w);const M=new Map;for(const f of i.lockedSlots)for(let w=f.row;w<f.row+f.height;w++)for(let O=f.col;O<f.col+f.width;O++)M.set(`${w},${O}`,f);const $=new Set(i.blockedCells.map(f=>`${f.row},${f.col}`));t("grid-lock-summary").textContent=`Locked: ${i.lockedSlots.length} slot(s) · Blocked: ${i.blockedCells.length} cell(s)`;for(let f=0;f<ce;f++)for(let w=0;w<se;w++){const O=`${f},${w}`,h=document.createElement("button");h.type="button",h.className="grid-cell",h.dataset.row=String(f),h.dataset.col=String(w),h.setAttribute("aria-label",`Row ${f+1} Col ${w+1}`);const m=M.get(O);if(m){h.classList.add(`locked-${m.tier}`);const B=m.row===f&&m.col===w;h.textContent=B?m.tier.slice(0,3).toUpperCase():"·",h.title=`${m.label??m.tier} (${m.width}x${m.height})`}else if($.has(O))h.classList.add("blocked"),h.textContent="×",h.title="Blocked empty cell";else if(c){const B=c[f][w],D=Math.min(.65,B/b*.65);h.style.background=`rgba(56, 189, 248, ${D.toFixed(2)})`,h.textContent=B>=1?Math.round(B).toString():"",h.title=`Posterior E[cell value]: ${B.toFixed(1)}`}else h.textContent="";h.addEventListener("click",()=>P(f,w)),r.appendChild(h)}},P=(r,c)=>{const b=Ae[i.activeToolIndex],M=t("grid-status");if(b.kind==="erase"){i.lockedSlots=i.lockedSlots.filter(f=>!(r>=f.row&&r<f.row+f.height&&c>=f.col&&c<f.col+f.width)),i.blockedCells=i.blockedCells.filter(f=>!(f.row===r&&f.col===c)),M.textContent=`Cleared cell (${r+1}, ${c+1}).`,y();return}if(b.kind==="block"){i.blockedCells.some(w=>w.row===r&&w.col===c)?i.blockedCells=i.blockedCells.filter(w=>!(w.row===r&&w.col===c)):(i.lockedSlots=i.lockedSlots.filter(w=>!(r>=w.row&&r<w.row+w.height&&c>=w.col&&c<w.col+w.width)),i.blockedCells.push({row:r,col:c})),M.textContent=`Toggled blocked cell at (${r+1}, ${c+1}).`,y();return}if(r+b.height>ce||c+b.width>se){M.textContent=`Cannot place ${b.width}x${b.height} at (${r+1}, ${c+1}): exceeds 12x10 bounds.`;return}const $=i.lockedSlots.some(f=>!(c+b.width<=f.col||c>=f.col+f.width||r+b.height<=f.row||r>=f.row+f.height)),G=i.blockedCells.some(f=>f.row>=r&&f.row<r+b.height&&f.col>=c&&f.col<c+b.width);if($||G){M.textContent=`Overlap detected at (${r+1}, ${c+1}). Erase existing slot/block first.`;return}i.lockedSlots.push({id:`lock-${Date.now()}-${i.lockedSlots.length}`,row:r,col:c,width:b.width,height:b.height,tier:b.tier,label:`Locked ${b.tier}`}),M.textContent=`Locked ${b.label} at (${r+1}, ${c+1}).`,y()},s=()=>{const r=t("clue-val-enabled").checked,c=t("clue-anchor-enabled").checked,b=t("clue-top-enabled").checked,M=Qe({lockedSlots:i.lockedSlots,blockedCells:i.blockedCells,clues:{valuationRange:r?{min:o("clue-val-min",2100),max:o("clue-val-max",3600)}:null,highestCellValueAnchor:c?{target:o("clue-anchor-target",115),tolerancePct:o("clue-anchor-tol",18)}:null,topTierCount:b?{tiers:["Legendary","Mythic"],min:Math.max(0,Math.floor(o("clue-top-min",1))),max:Math.max(0,Math.floor(o("clue-top-max",2)))}:null},targetPosteriorSamples:Math.max(50,Math.floor(o("grid-samples",800))),maxAttempts:24e3,seed:o("grid-seed",20260420)});i.gridResult=M,y();const $=t("grid-results-output"),G=t("grid-svg-chart");if(!M.feasible||!M.summary){$.innerHTML=`
        <div class="decision-banner infeasible">
          <div>
            <div class="decision-badge">INFEASIBLE CLUE SET</div>
            <div class="muted">${M.infeasibilityReason??"No valid grid boards found."}</div>
          </div>
          <div class="kpi-sub">Attempts: ${M.attempts} · Rejections (Pack ${M.rejectionBreakdown.packing} / Top ${M.rejectionBreakdown.topTierCount} / Anchor ${M.rejectionBreakdown.highestCellValueAnchor} / Val ${M.rejectionBreakdown.valuationRange})</div>
        </div>
      `,G.innerHTML="";return}const f=M.summary,w=De.map(O=>`<tr><td>${O}</td><td>${M.tierExpectedCounts[O].toFixed(2)}</td><td>${U(M.tierPresenceProb[O],1)}</td></tr>`).join("");$.innerHTML=`
      <div class="kpi-strip">
        <div class="kpi-card"><div class="kpi-label">Posterior EV</div><div class="kpi-value">${F(f.ev,1)}</div><div class="kpi-sub">StdDev ${F(f.stdDev,1)}</div></div>
        <div class="kpi-card"><div class="kpi-label">P25 / P50 / P75</div><div class="kpi-value">${F(f.p50,0)}</div><div class="kpi-sub">${F(f.p25,0)} – ${F(f.p75,0)}</div></div>
        <div class="kpi-card"><div class="kpi-label">CVaR(5%)</div><div class="kpi-value">${F(f.cvar05,1)}</div><div class="kpi-sub">P10 ${F(f.p10,0)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Acceptance</div><div class="kpi-value">${U(M.acceptanceRate,1)}</div><div class="kpi-sub">${M.accepted} / ${M.attempts}</div></div>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>Item Tier</th><th>Expected Count</th><th>Presence Prob</th></tr></thead>
          <tbody>${w}</tbody>
        </table>
      </div>
    `,G.innerHTML=Ee({samples:M.posteriorValues,markers:{p25:f.p25,p50:f.p50,ev:f.ev},title:"12x10 Constrained Grid Mystery-Box Posterior & CDF",unit:"pts"}),t("grid-status").textContent=`Solved ${M.accepted} valid constrained boards (EV ${F(f.ev,1)}).`},R=()=>{var h;const r=t("auction-source-kind").value,c=Math.max(10,o("auction-mean",2850)),b=Math.max(0,o("auction-std",720));let M;r==="gridPosterior"&&((h=i.gridResult)!=null&&h.feasible)&&i.gridResult.posteriorValues.length>0?M={kind:"samples",samples:i.gridResult.posteriorValues,noisePct:.02}:r==="gaussian"?M={kind:"gaussian",mean:c,stdDev:b}:r==="mixture"?M={kind:"mixture",components:[{kind:"lognormal",weight:.7,mean:c*.72,stdDev:b*.55},{kind:"lognormal",weight:.3,mean:c*1.65,stdDev:b*.9}]}:M={kind:"lognormal",mean:c,stdDev:b};const $=Ue({valuationSource:M,sunkCost:Math.max(0,o("auction-sunk",220)),totalBidders:Math.max(2,Math.floor(o("auction-bidders",4))),rebateRate:Math.min(1,Math.max(0,o("auction-rebate-pct",25)/100)),rebateBasePrice:Math.max(0,o("auction-base-price",1200)),expectedWinnerMarkup:Math.max(0,o("auction-markup",100)),currentBid:Math.max(0,o("auction-current-bid",2650)),trials:Math.max(1e3,Math.floor(o("auction-trials",2e4))),seed:o("auction-seed",20260420)});i.auctionResult=$,i.lastAuctionReturns=$.returnSamplesAtBid.slice();const G=t("auction-decision-banner"),f=$.decision==="CONTINUE";G.innerHTML=`
      <div class="decision-banner ${f?"continue":"fold"}">
        <div>
          <div class="decision-badge">${f?"CONTINUE BIDDING":"FOLD FOR REBATE"}</div>
          <div class="muted">
            Nash Stopping Line B* = <strong>${F($.nashStoppingLine,1)}</strong> ·
            All-In Break-Even = <strong>${F($.allInBreakEvenBid,1)}</strong> ·
            Edge to Continue = <strong>${$.edgeToContinue>=0?"+":""}${F($.edgeToContinue,1)}</strong>
          </div>
        </div>
        <div>
          <div class="kpi-sub">Continue Net EV: ${F($.continueNetEV,1)}</div>
          <div class="kpi-sub">Fold Net EV: ${F($.foldNetEV,1)} (Rebate +${F($.expectedRebateAtBid,1)})</div>
        </div>
      </div>
    `;const w=$.valuationStats;t("auction-kpi-strip").innerHTML=`
      <div class="kpi-card"><div class="kpi-label">P10</div><div class="kpi-value">${F(w.p10,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">P25</div><div class="kpi-value">${F(w.p25,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">P50 (Median)</div><div class="kpi-value">${F(w.p50,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">P62.5</div><div class="kpi-value">${F(w.p62_5,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">P75</div><div class="kpi-value">${F(w.p75,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">P90</div><div class="kpi-value">${F(w.p90,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">EV (Mean)</div><div class="kpi-value">${F(w.ev,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">StdDev</div><div class="kpi-value">${F(w.stdDev,1)}</div></div>
      <div class="kpi-card"><div class="kpi-label">CVaR(5%)</div><div class="kpi-value">${F(w.cvar05,1)}</div></div>
    `,t("auction-svg-chart").innerHTML=Ee({samples:$.valuationSamples,markers:{p25:w.p25,p50:w.p50,ev:w.ev,breakEven:$.allInBreakEvenBid,foldRebateThreshold:$.nashStoppingLine},title:"Rebate-Auction Valuation Histogram, CDF & Nash Stopping Line",unit:"pts"});const O=$.bidCurve.filter((m,B)=>B%2===0||B===$.bidCurve.length-1).map(m=>`
          <tr class="${Math.abs(m.bid-$.nashStoppingLine)<w.stdDev*.18+30?"row-highlight":""}">
            <td>${F(m.bid,1)}</td>
            <td>${F(m.continueNetEV,1)}</td>
            <td>${F(m.foldNetEV,1)}</td>
            <td>${F(m.expectedRebate,1)}</td>
            <td>${m.edgeToContinue>=0?"+":""}${F(m.edgeToContinue,1)}</td>
            <td>${U(m.winProfitProb,1)}</td>
            <td>${m.recommendedAction}</td>
          </tr>
        `).join("");t("auction-curve-table").innerHTML=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Bid Level</th>
            <th>Continue Net EV</th>
            <th>Fold Net EV</th>
            <th>Fold Rebate</th>
            <th>Edge</th>
            <th>P(Net &gt; 0)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>${O}</tbody>
      </table>
    `,t("auction-status").textContent=`Ran ${$.trials.toLocaleString("en-US")} deterministic trials (Nash B* = ${F($.nashStoppingLine,1)}).`},p=()=>{const c=t("kelly-discrete-json").value.trim().split(/\r?\n/).map(M=>M.trim()).filter(Boolean),b=[];for(const M of c){const[$,G]=M.split(":"),f=Number($),w=Number(G);Number.isFinite(f)&&Number.isFinite(w)&&w>0&&b.push({netReturn:f,probability:w})}return b.length>0?b:[{netReturn:1,probability:.55},{netReturn:-1,probability:.45}]},u=()=>{const r=t("kelly-mode").value;i.kellyMode=r;let c;if(r==="binary"){const $=Math.min(.999,Math.max(.001,o("kelly-winprob",.56)));c=[{netReturn:Math.max(.01,o("kelly-odds",1.15)),probability:$},{netReturn:-1,probability:1-$}]}else r==="auctionReturns"&&i.lastAuctionReturns.length>0?c=_e(i.lastAuctionReturns,48):c=p();const b=Je({outcomes:c,bankroll:Math.max(10,o("kelly-bankroll",1e4)),horizon:Math.max(5,Math.floor(o("kelly-horizon",80))),simPaths:1e3,ruinThresholdFraction:Math.min(.95,Math.max(.05,o("kelly-ruin-pct",50)/100)),targetMultiple:Math.max(1.1,o("kelly-target-mult",2)),seed:o("kelly-seed",20260420)});i.kellyResult=b,t("kelly-kpi-strip").innerHTML=`
      <div class="kpi-card">
        <div class="kpi-label">0.25x Quarter Kelly</div>
        <div class="kpi-value">${U(b.quarterKelly.fraction,2)}</div>
        <div class="kpi-sub">Stake ${F(b.quarterKelly.stake,0)} · Ruin ${U(b.quarterKelly.ruinProbability,1)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">0.50x Half Kelly</div>
        <div class="kpi-value">${U(b.halfKelly.fraction,2)}</div>
        <div class="kpi-sub">Stake ${F(b.halfKelly.stake,0)} · Ruin ${U(b.halfKelly.ruinProbability,1)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">1.00x Full Kelly f*</div>
        <div class="kpi-value">${U(b.fullKelly.fraction,2)}</div>
        <div class="kpi-sub">Stake ${F(b.fullKelly.stake,0)} · Ruin ${U(b.fullKelly.ruinProbability,1)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Mean Return / Bet</div>
        <div class="kpi-value">${U(b.arithmeticMeanReturn,2)}</div>
        <div class="kpi-sub">Solvency Cap ${U(b.solvencyCap,1)}</div>
      </div>
    `;const M=b.sensitivityTable.map($=>`
          <tr class="${$.multiplier===.5||$.multiplier===1?"row-highlight":$.multiplier>1?"row-danger":""}">
            <td>${$.multiplierLabel}</td>
            <td>${U($.fraction,2)}</td>
            <td>${F($.stake,2)}</td>
            <td>${$.geometricGrowthPct.toFixed(3)}%</td>
            <td>${$.growthEfficiencyPct.toFixed(1)}%</td>
            <td>${U($.ruinProbability,1)}</td>
            <td>${F($.medianTerminalBankroll,0)}</td>
            <td>${U($.meanMaxDrawdown,1)}</td>
          </tr>
        `).join("");t("kelly-sensitivity-table").innerHTML=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Multiplier</th>
            <th>Fraction</th>
            <th>Stake</th>
            <th>Geo Growth / Bet</th>
            <th>Growth Eff.</th>
            <th>Ruin Prob</th>
            <th>Median Terminal</th>
            <th>Avg Max DD</th>
          </tr>
        </thead>
        <tbody>${M}</tbody>
      </table>
    `,t("kelly-status").textContent=`Optimal Full Kelly f* = ${U(b.fullKellyFraction,2)} (Half Kelly stake: ${F(b.halfKelly.stake,2)}).`},g=t("grid-presets");for(const r of Ve){const c=document.createElement("button");c.type="button",c.className="btn btn-sm",c.textContent=r.name,c.title=r.description,c.addEventListener("click",()=>{i.lockedSlots=r.lockedSlots.map(b=>({...b})),i.blockedCells=r.blockedCells.map(b=>({...b})),t("clue-val-enabled").checked=r.clues.valuationRange!==null,r.clues.valuationRange&&(t("clue-val-min").value=String(r.clues.valuationRange.min),t("clue-val-max").value=String(r.clues.valuationRange.max)),t("clue-anchor-enabled").checked=r.clues.highestCellValueAnchor!==null,r.clues.highestCellValueAnchor&&(t("clue-anchor-target").value=String(r.clues.highestCellValueAnchor.target),t("clue-anchor-tol").value=String(r.clues.highestCellValueAnchor.tolerancePct)),t("clue-top-enabled").checked=r.clues.topTierCount!==null,r.clues.topTierCount&&(t("clue-top-min").value=String(r.clues.topTierCount.min),t("clue-top-max").value=String(r.clues.topTierCount.max)),t("grid-seed").value=String(r.seed),s()}),g.appendChild(c)}const C=t("auction-presets");for(const r of Le){const c=document.createElement("button");c.type="button",c.className="btn btn-sm",c.textContent=r.name,c.title=r.description,c.addEventListener("click",()=>{const b=t("auction-source-kind");r.valuationSource.kind==="lognormal"?(b.value="lognormal",t("auction-mean").value=String(r.valuationSource.mean),t("auction-std").value=String(r.valuationSource.stdDev)):r.valuationSource.kind==="gaussian"?(b.value="gaussian",t("auction-mean").value=String(r.valuationSource.mean),t("auction-std").value=String(r.valuationSource.stdDev)):r.valuationSource.kind==="mixture"&&(b.value="mixture",t("auction-mean").value="2710",t("auction-std").value="950"),t("auction-sunk").value=String(r.sunkCost),t("auction-bidders").value=String(r.totalBidders),t("auction-rebate-pct").value=String(Math.round(r.rebateRate*100)),t("auction-base-price").value=String(r.rebateBasePrice),t("auction-markup").value=String(r.expectedWinnerMarkup),t("auction-current-bid").value=String(r.currentBid),t("auction-trials").value=String(r.trials),t("auction-seed").value=String(r.seed),R()}),C.appendChild(c)}const A=t("kelly-presets");for(const r of Fe){const c=document.createElement("button");c.type="button",c.className="btn btn-sm",c.textContent=r.name,c.title=r.description,c.addEventListener("click",()=>{t("kelly-mode").value=r.mode,t("kelly-bankroll").value=String(r.bankroll),t("kelly-winprob").value=String(r.winProb),t("kelly-odds").value=String(r.netOddsB),t("kelly-horizon").value=String(r.horizon),t("kelly-ruin-pct").value=String(Math.round(r.ruinThresholdFraction*100)),t("kelly-target-mult").value=String(r.targetMultiple),t("kelly-seed").value=String(r.seed),t("kelly-discrete-json").value=r.outcomes.map(b=>`${b.netReturn}:${b.probability}`).join(`
`),u()}),A.appendChild(c)}t("btn-run-grid").addEventListener("click",s),t("btn-clear-grid").addEventListener("click",()=>{i.lockedSlots=[],i.blockedCells=[],i.gridResult=null,t("grid-status").textContent="Cleared all locked slots and blocked cells.",y()}),t("btn-send-to-auction").addEventListener("click",()=>{var r,c;(r=i.gridResult)!=null&&r.feasible||s(),(c=i.gridResult)!=null&&c.feasible&&i.gridResult.summary&&(t("auction-source-kind").value="gridPosterior",t("auction-current-bid").value=String(Math.round(i.gridResult.summary.p50)),k("auction"),R())}),t("btn-run-auction").addEventListener("click",R),t("btn-send-to-kelly").addEventListener("click",()=>{i.auctionResult||R(),t("kelly-mode").value="auctionReturns",k("kelly"),u()}),t("btn-export-md").addEventListener("click",()=>{const r=Be({title:"EvLoom Studio Quantitative Decision Report",gridPosterior:i.gridResult,auctionResult:i.auctionResult,kellyResult:i.kellyResult});re("evloom-report.md",r,"text/markdown;charset=utf-8"),t("auction-status").textContent="Exported Markdown decision report."}),t("btn-export-csv").addEventListener("click",()=>{const r=tt({gridPosterior:i.gridResult,auctionResult:i.auctionResult,kellyResult:i.kellyResult});re("evloom-report.csv",r,"text/csv;charset=utf-8"),t("auction-status").textContent="Exported CSV decision dataset."}),t("btn-export-svg").addEventListener("click",()=>{const r=t("auction-svg-chart").innerHTML;r.includes("<svg")&&(re("evloom-distribution.svg",r,"image/svg+xml;charset=utf-8"),t("auction-status").textContent="Exported standalone SVG distribution chart.")}),t("btn-run-kelly").addEventListener("click",u),t("btn-kelly-export-md").addEventListener("click",()=>{const r=Be({title:"EvLoom Studio Kelly Bankroll Report",gridPosterior:i.gridResult,auctionResult:i.auctionResult,kellyResult:i.kellyResult});re("evloom-kelly-report.md",r,"text/markdown;charset=utf-8"),t("kelly-status").textContent="Exported Kelly Markdown report."}),T(),y(),s(),R(),u()}const Ne=document.getElementById("app");Ne&&it(Ne);
