(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))d(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&d(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function d(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function y(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function P(t,e,i){return Number.isFinite(t)?Math.min(i,Math.max(e,t)):e}function r(t,e=2){if(!Number.isFinite(t))return 0;const i=10**e;return Math.round((t+Number.EPSILON)*i)/i}function F(t,e){const i=t.trim().toLowerCase().replace(/[^a-z0-9._-]+/g,"-").replace(/^-+|-+$/g,"");return i.length>0?i:e}function G(t,e){if(t.length===0)return 0;if(t.length===1)return t[0];const i=P(e,0,100)/100*(t.length-1),d=Math.floor(i),l=Math.ceil(i);if(d===l)return t[d];const u=i-d;return t[d]*(1-u)+t[l]*u}function K(t){if(t.length===0)return{avg:0,p50:0,p95:0,p99:0,max:0};const e=[...t].sort((d,l)=>d-l),i=e.reduce((d,l)=>d+l,0);return{avg:r(i/e.length,2),p50:r(G(e,50),2),p95:r(G(e,95),2),p99:r(G(e,99),2),max:r(e[e.length-1],2)}}function I(t){if(!Number.isFinite(t)||t<0)return"Unbounded";if(t<60)return`${r(t,1)}s`;const e=Math.floor(t/60),i=r(t%60,0);if(e<60)return`${e}m ${i}s`;const d=Math.floor(e/60),l=e%60;return`${d}h ${l}m`}const X={"token-bucket":"Token Bucket","leaky-bucket":"Leaky Bucket","sliding-window-log":"Sliding Window Log",gcra:"GCRA (Cell Rate)"},U=["token-bucket","leaky-bucket","sliding-window-log","gcra"],H=1e-9;function Z(t){if(!t.trim())return[];const e=[];for(const i of t.split(/[\s,;]+/)){if(!i)continue;const d=Number(i);Number.isFinite(d)&&d>=0&&e.push(r(d,3))}return e.sort((i,d)=>i-d)}function ee(t,e,i,d){if(t==="custom")return(d??[]).filter(c=>Number.isFinite(c)&&c>=0).map(c=>r(c,3)).sort((c,o)=>c-o);const l=Math.max(1,Math.min(2e3,Math.floor(i))),u=Math.max(10,e),f=[];if(t==="steady"){const p=u/l;for(let c=0;c<l;c+=1)f.push(r(c*p,3));return f}if(t==="burst"){const p=Math.max(1,Math.floor(l*.3)),c=l-p,o=Math.ceil(c/2),s=Math.max(0,c-o);for(let $=0;$<p;$+=1)f.push(r($*u/p,3));const n=u*.15,g=Math.max(10,u*.1);for(let $=0;$<o;$+=1){const T=o>1?$/(o-1):0;f.push(r(n+T*g,3))}const R=u*.6,w=Math.max(10,u*.12);for(let $=0;$<s;$+=1){const T=s>1?$/(s-1):0;f.push(r(R+T*w,3))}return f.sort(($,T)=>$-T)}const x=Math.max(1,Math.round(l*.7)),v=Math.round(l*.2),m=Math.max(0,l-x-v),b=Math.min(80,Math.max(5,u*.04));for(let p=0;p<x;p+=1){const c=x>1?p/(x-1):0;f.push(r(c*b,3))}for(let p=0;p<m;p+=1){const c=(p+1)/(m+1);f.push(r(b+c*(u-b),3))}const k=u*.5,a=Math.min(60,Math.max(5,u*.03));for(let p=0;p<v;p+=1){const c=v>1?p/(v-1):0;f.push(r(k+c*a,3))}return f.sort((p,c)=>p-c)}function te(t){return{...t,ratePerSec:P(t.ratePerSec,.1,1e6),burstCapacity:Math.max(1,Math.floor(P(t.burstCapacity,1,1e5))),windowMs:P(t.windowMs,10,36e5),durationMs:P(t.durationMs,10,36e5),totalRequests:Math.max(1,Math.floor(P(t.totalRequests,1,2e3)))}}function q(t){const e=te(t),i=ee(e.pattern,e.durationMs,e.totalRequests,e.customTimestamps),d=[],l=e.ratePerSec,u=e.burstCapacity;if(i.length>0)if(e.algorithm==="token-bucket"){let a=u,p=i[0];for(let c=0;c<i.length;c+=1){const o=i[c],s=Math.max(0,o-p)/1e3;if(a=Math.min(u,a+s*l),p=o,a+H>=1)a=Math.max(0,a-1),d.push({index:c,timestampMs:o,allowed:!0,statusCode:200,waitMs:0,retryAfterMs:0,remainingCapacity:r(a,3),stateLabel:`${r(a,2)} tokens`});else{const n=r((1-a)/l*1e3,2);d.push({index:c,timestampMs:o,allowed:!1,statusCode:429,waitMs:0,retryAfterMs:n,remainingCapacity:r(a,3),stateLabel:`${r(a,2)} tokens`})}}}else if(e.algorithm==="leaky-bucket"){let a=0,p=i[0];for(let c=0;c<i.length;c+=1){const o=i[c],s=Math.max(0,o-p)/1e3;if(a=Math.max(0,a-s*l),p=o,a+1<=u+H){const n=r(a/l*1e3,2);a=Math.min(u,a+1);const g=Math.max(0,u-a);d.push({index:c,timestampMs:o,allowed:!0,statusCode:200,waitMs:n,retryAfterMs:0,remainingCapacity:r(g,3),stateLabel:`queue ${r(a,2)}/${u}`})}else{const n=a+1-u,g=r(n/l*1e3,2),R=Math.max(0,u-a);d.push({index:c,timestampMs:o,allowed:!1,statusCode:429,waitMs:0,retryAfterMs:g,remainingCapacity:r(R,3),stateLabel:`full ${r(a,2)}/${u}`})}}}else if(e.algorithm==="sliding-window-log"){const a=e.windowMs,p=e.windowLimit!==void 0?Math.max(1,Math.floor(e.windowLimit)):Math.max(1,Math.round(l*(a/1e3))),c=[];let o=0;for(let s=0;s<i.length;s+=1){const n=i[s];for(;o<c.length&&c[o]<=n-a+H;)o+=1;const g=c.length-o;if(g<p){c.push(n);const R=p-(g+1);d.push({index:s,timestampMs:n,allowed:!0,statusCode:200,waitMs:0,retryAfterMs:0,remainingCapacity:R,stateLabel:`${g+1}/${p} in ${a}ms`})}else{const R=c[o],w=r(Math.max(0,R+a-n),2);d.push({index:s,timestampMs:n,allowed:!1,statusCode:429,waitMs:0,retryAfterMs:w,remainingCapacity:0,stateLabel:`${g}/${p} full`})}}}else{const a=1e3/l,p=Math.max(0,u-1)*a,c=p+a;let o=i[0];for(let s=0;s<i.length;s+=1){const n=i[s],g=o-p;if(n+H>=g){o=Math.max(n,o)+a;const R=Math.max(0,o-n),w=Math.max(0,(c-R)/a);d.push({index:s,timestampMs:n,allowed:!0,statusCode:200,waitMs:0,retryAfterMs:0,remainingCapacity:r(w,3),stateLabel:`TAT ${r(o,1)}ms`})}else{const R=r(Math.max(0,g-n),2);d.push({index:s,timestampMs:n,allowed:!1,statusCode:429,waitMs:0,retryAfterMs:R,remainingCapacity:0,stateLabel:`TAT ${r(o,1)}ms`})}}}const f=d.filter(a=>a.allowed),x=d.filter(a=>!a.allowed),v=d.length,m=i.length>1?Math.max(1,i[i.length-1]-i[0]):e.durationMs,b={algorithm:e.algorithm,algorithmName:X[e.algorithm],totalRequests:v,allowedCount:f.length,deniedCount:x.length,rejectionRatePct:v>0?r(x.length/v*100,2):0,allowRatePct:v>0?r(f.length/v*100,2):0,durationMs:r(m,2),achievedRps:m>0?r(f.length/m*1e3,2):0,waitLatencyMs:K(f.map(a=>a.waitMs)),retryAfterMs:K(x.map(a=>a.retryAfterMs)),effectiveWaitMs:K(d.map(a=>a.allowed?a.waitMs:a.retryAfterMs))},k={config:e,events:d,summary:b};return{...k,svg:se(k)}}function ae(t){return{"token-bucket":q({...t,algorithm:"token-bucket"}),"leaky-bucket":q({...t,algorithm:"leaky-bucket"}),"sliding-window-log":q({...t,algorithm:"sliding-window-log"}),gcra:q({...t,algorithm:"gcra"})}}function se(t){const m=t.config.label?`${t.config.label} — ${t.summary.algorithmName}`:`${t.summary.algorithmName} Timeline`;if(t.events.length===0)return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 276" role="img" aria-label="${y(m)}">`,'<rect width="760" height="276" rx="12" fill="#0b1220" stroke="#1e293b"/>',`<text x="20" y="30" fill="#e2e8f0" font-size="14" font-weight="600" font-family="ui-sans-serif, system-ui, sans-serif">${y(m)}</text>`,`<text x="${760/2}" y="${276/2}" text-anchor="middle" fill="#94a3b8" font-size="13" font-family="ui-sans-serif, system-ui, sans-serif">No request timestamps supplied.</text>`,"</svg>"].join("");const b=t.events[0].timestampMs,a=Math.max(b+1,t.events[t.events.length-1].timestampMs)-b,p=Math.min(48,Math.max(12,Math.ceil(Math.sqrt(t.events.length)*2))),c=a/p,o=Array.from({length:p},()=>({allowed:0,denied:0}));for(const M of t.events){const h=Math.min(p-1,Math.floor((M.timestampMs-b)/c));M.allowed?o[h].allowed+=1:o[h].denied+=1}const s=Math.max(1,...o.map(M=>M.allowed+M.denied)),n=682/p,g=Math.max(3,n-2),R=[];for(let M=0;M<=4;M+=1){const h=50+184*M/4,S=Math.round(s*(1-M/4));R.push(`<line x1="54" y1="${r(h,1)}" x2="736" y2="${r(h,1)}" stroke="#1e293b" stroke-dasharray="3 4"/>`,`<text x="46" y="${r(h+4,1)}" text-anchor="end" fill="#64748b" font-size="10" font-family="ui-monospace, monospace">${S}</text>`)}const w=[];for(let M=0;M<p;M+=1){const h=o[M],S=54+M*n+(n-g)/2,C=h.allowed/s*184,D=h.denied/s*184,_=234;h.allowed>0&&w.push(`<rect x="${r(S,1)}" y="${r(_-C,1)}" width="${r(g,1)}" height="${r(C,1)}" rx="1.5" fill="#34d399" opacity="0.88"/>`),h.denied>0&&w.push(`<rect x="${r(S,1)}" y="${r(_-C-D,1)}" width="${r(g,1)}" height="${r(D,1)}" rx="1.5" fill="#fb7185" opacity="0.92"/>`)}const $=Math.max(1,t.config.burstCapacity,...t.events.map(M=>M.remainingCapacity)),T=Math.max(1,Math.floor(t.events.length/120)),E=[];for(let M=0;M<t.events.length;M+=T){const h=t.events[M],S=54+(h.timestampMs-b)/a*682,C=234-h.remainingCapacity/$*184;E.push(`${r(S,1)},${r(C,1)}`)}const N=t.events[t.events.length-1];E.push(`${r(736,1)},${r(234-N.remainingCapacity/$*184,1)}`);const A=[];for(let M=0;M<=4;M+=1){const h=54+682*M/4,S=Math.round(b+a*M/4);A.push(`<text x="${r(h,1)}" y="260" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="ui-monospace, monospace">${S}ms</text>`)}const L=`Allowed ${t.summary.allowedCount} | 429 Denied ${t.summary.deniedCount} (${t.summary.rejectionRatePct}%) | Achieved ${t.summary.achievedRps} req/s`;return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 276" role="img" aria-label="${y(m)}">`,'<rect width="760" height="276" rx="12" fill="#0b1220" stroke="#1e293b"/>',`<text x="20" y="24" fill="#f1f5f9" font-size="13.5" font-weight="600" font-family="ui-sans-serif, system-ui, sans-serif">${y(m)}</text>`,`<text x="20" y="40" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">${y(L)}</text>`,'<g aria-label="Legend">','<rect x="520" y="15" width="9" height="9" rx="2" fill="#34d399"/><text x="534" y="23" fill="#cbd5e1" font-size="10.5" font-family="ui-sans-serif, system-ui, sans-serif">200 Allow</text>','<rect x="602" y="15" width="9" height="9" rx="2" fill="#fb7185"/><text x="616" y="23" fill="#cbd5e1" font-size="10.5" font-family="ui-sans-serif, system-ui, sans-serif">429 Deny</text>','<line x1="680" y1="20" x2="695" y2="20" stroke="#38bdf8" stroke-width="2"/><text x="700" y="23" fill="#cbd5e1" font-size="10.5" font-family="ui-sans-serif, system-ui, sans-serif">Cap</text>',"</g>",...R,...w,`<polyline fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round" points="${E.join(" ")}" opacity="0.9"/>`,'<line x1="54" y1="234" x2="736" y2="234" stroke="#334155"/>',...A,"</svg>"].join("")}function ie(t){return{topicName:t.topicName.trim()||"events.stream.v1",targetThroughputMBps:P(t.targetThroughputMBps,.01,1e5),avgMessageBytes:Math.max(32,Math.floor(P(t.avgMessageBytes,32,10485760))),producerPerPartitionMBps:P(t.producerPerPartitionMBps,.1,1e4),consumerPerPartitionMBps:P(t.consumerPerPartitionMBps,.1,1e4),replicationFactor:Math.max(1,Math.floor(P(t.replicationFactor,1,15))),retentionHours:P(t.retentionHours,1,87600),compressionRatio:P(t.compressionRatio,.05,1),brokerCount:Math.max(1,Math.floor(P(t.brokerCount,1,500))),consumerGroups:Math.max(1,Math.floor(P(t.consumerGroups,1,200))),activeConsumers:Math.max(1,Math.floor(P(t.activeConsumers,1,5e3))),outageDurationSec:P(t.outageDurationSec,0,604800)}}function oe(t){const e=ie(t),i=Math.max(1,Math.ceil(e.targetThroughputMBps/e.producerPerPartitionMBps)),d=Math.max(1,Math.ceil(e.targetThroughputMBps/e.consumerPerPartitionMBps)),l=Math.max(i,d),u=d>i?"consumer":i>d?"producer":"balanced",f=Math.round(e.targetThroughputMBps*1024*1024/e.avgMessageBytes),x=e.retentionHours*3600,v=e.targetThroughputMBps*e.compressionRatio,m=e.targetThroughputMBps*x/1024,b=v*x/1024,k=b*e.replicationFactor,a=k/e.brokerCount,p=b/l,c=v,o=v*Math.max(0,e.replicationFactor-1),s=v*e.consumerGroups,n=c+o+s,g=n/e.brokerCount,R=n*8/1e3,w=Math.min(e.activeConsumers,l),$=w*e.consumerPerPartitionMBps,T=e.targetThroughputMBps*e.outageDurationSec,E=Math.round(T*1024*1024/e.avgMessageBytes),N=$-e.targetThroughputMBps;let A=!0,L=0;e.outageDurationSec===0?(A=N>=0,L=A?0:null):N<=0?(A=!1,L=null):(A=!0,L=T/N);const M=l*e.replicationFactor/e.brokerCount,h=[];e.replicationFactor>e.brokerCount&&h.push({severity:"critical",code:"RF_EXCEEDS_BROKERS",title:"Replication factor exceeds broker count",detail:`RF=${e.replicationFactor} requires at least ${e.replicationFactor} brokers, but cluster only has ${e.brokerCount}.`}),A?L!==null&&e.outageDurationSec>0&&L>e.outageDurationSec*3&&h.push({severity:"warning",code:"SLOW_CATCHUP",title:"Slow outage recovery (> 3x outage window)",detail:`Recovering a ${I(e.outageDurationSec)} outage takes ${I(L)} at net drain ${r(N,2)} MB/s. Consider adding spare consumer headroom.`}):h.push({severity:"critical",code:"UNBOUNDED_LAG",title:"Consumer group cannot catch up (unbounded lag)",detail:`Effective drain capacity (${r($,2)} MB/s across ${w} active partitions) <= ingress (${r(e.targetThroughputMBps,2)} MB/s). Add consumers/partitions or optimize per-partition processing.`}),e.activeConsumers>l&&h.push({severity:"warning",code:"IDLE_CONSUMERS",title:`${e.activeConsumers-l} consumer instance(s) will sit idle`,detail:`Kafka assigns at most one consumer per partition per group. With ${l} partitions, instances above ${l} remain idle unless partitions are increased.`}),e.replicationFactor<2&&h.push({severity:"warning",code:"SINGLE_REPLICA_RISK",title:"No fault tolerance (RF = 1)",detail:"A single broker failure causes offline partitions or data loss. Use RF >= 3 with min.insync.replicas=2 in production."}),M>400&&h.push({severity:"warning",code:"HIGH_PARTITIONS_PER_BROKER",title:"High partition replica density per broker",detail:`${r(M,1)} replicas/broker increases controller failover, ISR election latency, and open file handles.`}),g>500&&h.push({severity:"warning",code:"HIGH_BROKER_NETWORK",title:"Broker NIC saturation risk",detail:`Each broker sustains ${r(g,1)} MB/s (${r(g*8/1e3,2)} Gbps). Verify 10GbE/25GbE NIC headroom.`}),h.length===0&&h.push({severity:"info",code:"CAPACITY_HEALTHY",title:"Cluster capacity and catch-up headroom look healthy",detail:`Recommended ${l} partitions across ${e.brokerCount} brokers with RF=${e.replicationFactor} and ${I(L??0)} catch-up ETA.`});const S={input:e,partitionsByProducer:i,partitionsByConsumer:d,recommendedPartitions:l,bottleneck:u,estimatedEventsPerSec:f,compressedIngressMBps:r(v,2),rawRetentionGB:r(m,2),totalDiskRetentionGB:r(k,2),diskPerBrokerGB:r(a,2),diskPerPartitionGB:r(p,2),ingressNetworkMBps:r(c,2),replicationNetworkMBps:r(o,2),egressNetworkMBps:r(s,2),totalNetworkMBps:r(n,2),networkPerBrokerMBps:r(g,2),totalNetworkGbps:r(R,2),effectiveParallelConsumers:w,maxDrainCapacityMBps:r($,2),backlogMB:r(T,2),backlogMessages:E,netCatchupRateMBps:r(N,2),canCatchUp:A,catchupEtaSec:L!==null?r(L,2):null,catchupEtaFormatted:L!==null?I(L):"Unbounded (Overloaded)",replicasPerBroker:r(M,2),alerts:h};return{...S,svg:re(S)}}function re(t){const m=Math.max(1,t.input.outageDurationSec),b=`Consumer Lag & Catch-Up Curve — ${t.input.topicName}`;if(t.input.outageDurationSec===0)return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 250" role="img" aria-label="${y(b)}">`,'<rect width="760" height="250" rx="12" fill="#0b1220" stroke="#1e293b"/>',`<text x="20" y="25" fill="#f1f5f9" font-size="13.5" font-weight="600" font-family="ui-sans-serif, system-ui, sans-serif">${y(b)}</text>`,`<text x="20" y="41" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">Outage duration = 0s | Steady-state headroom ${t.netCatchupRateMBps} MB/s</text>`,`<line x1="62" y1="198" x2="734" y2="198" stroke="${t.canCatchUp?"#34d399":"#fb7185"}" stroke-width="2.5"/>`,`<text x="${760/2}" y="${48+162/2}" text-anchor="middle" fill="#cbd5e1" font-size="12" font-family="ui-sans-serif, system-ui, sans-serif">${t.canCatchUp?"Zero accumulated lag — consumers keep pace with ingress.":"Overloaded even at 0s outage: ingress exceeds consumer capacity."}</text>`,"</svg>"].join("");const k=t.canCatchUp&&t.catchupEtaSec!==null?Math.max(m*.2,t.catchupEtaSec):m*1.5,a=m+k,p=Math.max(1,t.backlogMB),c=t.canCatchUp?p:p+Math.max(0,t.input.targetThroughputMBps-t.maxDrainCapacityMBps)*k,o=Math.max(p,c)*1.1,s=h=>62+h/a*672,n=h=>210-h/o*162,g=r(s(0),1),R=r(n(0),1),w=r(s(m),1),$=r(n(p),1),T=r(s(a),1),E=r(t.canCatchUp?n(0):n(c),1),N=t.canCatchUp?"#34d399":"#fb7185",A=`${g},${R} ${w},${$} ${T},${E} ${T},${R}`,L=[];for(let h=0;h<=3;h+=1){const S=48+162*h/3,C=Math.round(o*(1-h/3));L.push(`<line x1="62" y1="${r(S,1)}" x2="734" y2="${r(S,1)}" stroke="#1e293b" stroke-dasharray="3 4"/>`,`<text x="54" y="${r(S+4,1)}" text-anchor="end" fill="#64748b" font-size="10" font-family="ui-monospace, monospace">${C}MB</text>`)}const M=t.canCatchUp?`Peak backlog ${t.backlogMB} MB (${t.backlogMessages.toLocaleString("en-US")} msgs) | Catch-up ETA ${t.catchupEtaFormatted}`:`Peak backlog ${t.backlogMB} MB | UNBOUNDED LAG (drain ${t.maxDrainCapacityMBps} <= ingress ${t.input.targetThroughputMBps} MB/s)`;return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 250" role="img" aria-label="${y(b)}">`,'<rect width="760" height="250" rx="12" fill="#0b1220" stroke="#1e293b"/>',`<text x="20" y="24" fill="#f1f5f9" font-size="13.5" font-weight="600" font-family="ui-sans-serif, system-ui, sans-serif">${y(b)}</text>`,`<text x="20" y="40" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">${y(M)}</text>`,...L,`<rect x="${g}" y="48" width="${r(w-g,1)}" height="162" fill="#f59e0b" opacity="0.09"/>`,`<polygon points="${A}" fill="${N}" opacity="0.16"/>`,`<polyline points="${g},${R} ${w},${$}" fill="none" stroke="#f59e0b" stroke-width="2.4"/>`,`<polyline points="${w},${$} ${T},${E}" fill="none" stroke="${N}" stroke-width="2.4" ${t.canCatchUp?"":'stroke-dasharray="6 4"'}/>`,`<circle cx="${w}" cy="${$}" r="4.5" fill="#f59e0b"/>`,`<line x1="${w}" y1="48" x2="${w}" y2="210" stroke="#f59e0b" stroke-dasharray="3 3" opacity="0.6"/>`,`<text x="${w}" y="${Math.max(62,$-10)}" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="ui-monospace, monospace">Outage Ends (${I(m)})</text>`,'<line x1="62" y1="210" x2="734" y2="210" stroke="#334155"/>',`<text x="${g}" y="236" text-anchor="start" fill="#94a3b8" font-size="10" font-family="ui-monospace, monospace">0s</text>`,`<text x="${w}" y="236" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="ui-monospace, monospace">${I(m)}</text>`,`<text x="${T}" y="236" text-anchor="end" fill="${N}" font-size="10" font-family="ui-monospace, monospace">${t.canCatchUp?`Zero Lag @ ${I(a)}`:"Lag Growing ->"}</text>`,"</svg>"].join("")}const ne={none:"No Jitter (Thundering Herd)",full:"Full Jitter",equal:"Equal Jitter",decorrelated:"Decorrelated Jitter"},le=["none","full","equal","decorrelated"];function ce(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function de(t,e,i,d,l,u){const f=Math.max(1,i),x=Math.max(f,d),v=Math.min(x,f*2**Math.min(30,Math.max(0,e)));if(t==="none")return v;if(t==="full")return u()*v;if(t==="equal")return v/2+u()*(v/2);const m=Math.max(f,l*3),b=f+u()*(m-f);return Math.min(x,b)}function pe(t){const e=P(t.baseDelayMs,50,12e4);return{endpointName:t.endpointName.trim()||"https://partner.example/webhooks/events",failedWebhooks:Math.max(1,Math.floor(P(t.failedWebhooks,1,5e3))),maxRetries:Math.max(1,Math.floor(P(t.maxRetries,1,10))),baseDelayMs:e,capDelayMs:P(t.capDelayMs,50,36e5),bucketSizeMs:P(t.bucketSizeMs,50,6e4),recoverySuccessRate:P(t.recoverySuccessRate,0,1),seed:Math.floor(P(t.seed,0,2147483647)),idempotencyKeyEnabled:!!t.idempotencyKeyEnabled,idempotencyTtlSec:P(t.idempotencyTtlSec,0,2592e3),signatureHeaderName:t.signatureHeaderName.trim()||"X-Webhook-Signature",signatureVerificationEnabled:!!t.signatureVerificationEnabled,hasNonIdempotentSideEffect:!!t.hasNonIdempotentSideEffect}}function W(t,e){const i=ce(t.seed),d=Math.max(t.baseDelayMs,t.capDelayMs),l=new Map;let u=0,f=0,x=0,v=0;for(let c=0;c<t.failedWebhooks;c+=1){let o=0,s=t.baseDelayMs,n=!1;for(let g=0;g<t.maxRetries;g+=1){const R=de(e,g,t.baseDelayMs,d,s,i);s=Math.max(t.baseDelayMs,R),o+=R,u+=1,o>v&&(v=o);const w=Math.floor(o/t.bucketSizeMs);l.set(w,(l.get(w)??0)+1);const $=i();if(t.recoverySuccessRate>0&&$<t.recoverySuccessRate){n=!0;break}}n?f+=1:x+=1}const m=Math.max(0,Math.floor(v/t.bucketSizeMs)),b=[];let k=0;for(let c=0;c<=m;c+=1){const o=l.get(c)??0;o>k&&(k=o),b.push({startMs:c*t.bucketSizeMs,endMs:(c+1)*t.bucketSizeMs,count:o})}const a=t.bucketSizeMs/1e3,p=Math.max(1,b.length);return{strategy:e,label:ne[e],totalRetryAttempts:u,deliveredCount:f,deadLetterCount:x,peakRequestsPerBucket:k,peakRps:r(k/a,2),avgRequestsPerBucket:r(u/p,2),maxRetryHorizonMs:r(v,2),buckets:b}}function ue(t,e,i){const d=[];if(!t.idempotencyKeyEnabled)d.push({severity:t.hasNonIdempotentSideEffect?"critical":"warning",code:"MISSING_IDEMPOTENCY_KEY",title:"Missing Idempotency-Key deduplication",detail:t.hasNonIdempotentSideEffect?"Retries against non-idempotent side effects (e.g. billing/fulfillment) without Idempotency-Key cause duplicate execution on network timeouts.":"Without Idempotency-Key headers, timed-out deliveries can trigger duplicate processing across retry waves.",remediation:"Attach a stable UUID Idempotency-Key header per logical event and enforce atomic dedup locks at the webhook receiver."});else{const l=t.idempotencyTtlSec*1e3;l<e&&d.push({severity:"critical",code:"TTL_SHORTER_THAN_RETRY_HORIZON",title:"Idempotency-Key TTL expires before final retry",detail:`Dedup TTL is ${t.idempotencyTtlSec}s (${l}ms), shorter than the worst-case retry horizon of ${r(e/1e3,1)}s.`,remediation:`Raise server-side Idempotency-Key retention TTL to at least ${Math.ceil(e/1e3*1.5)}s (recommended >= 86400s for manual DLQ replays).`})}return t.signatureVerificationEnabled||d.push({severity:"warning",code:"UNSIGNED_WEBHOOK_RETRIES",title:"Webhook signature verification disabled",detail:`Header ${t.signatureHeaderName} is not verified, exposing retry endpoints to spoofed deliveries or replay tampering.`,remediation:`Verify HMAC header "${t.signatureHeaderName}: <WEBHOOK_SIGNATURE>" with a constant-time compare and timestamp tolerance window.`}),t.capDelayMs<t.baseDelayMs&&d.push({severity:"warning",code:"CAP_BELOW_BASE",title:"Cap delay is lower than base delay",detail:`capDelayMs (${t.capDelayMs}ms) < baseDelayMs (${t.baseDelayMs}ms); cap was clamped to baseDelayMs, flattening exponential backoff.`,remediation:"Set capDelayMs >= baseDelayMs * 8 to give downstream services room to recover."}),t.maxRetries>=7&&t.recoverySuccessRate<.2&&d.push({severity:"warning",code:"EXCESSIVE_RETRY_AMPLIFICATION",title:"High retry amplification risk during prolonged outage",detail:`${t.maxRetries} retries across ${t.failedWebhooks} failed webhooks generate up to ${i.totalRetryAttempts} extra requests.`,remediation:"Pair retries with a circuit breaker and route exhausted events to a Dead-Letter Queue (DLQ)."}),d.length===0&&d.push({severity:"pass",code:"IDEMPOTENCY_GUARDRAILS_OK",title:"Idempotency-Key & signature guardrails verified",detail:`Idempotency-Key TTL (${t.idempotencyTtlSec}s) safely exceeds the ${r(e/1e3,1)}s retry horizon with ${t.signatureHeaderName} verification enabled.`,remediation:"Keep Dead-Letter Queue alerting active for exhausted webhooks."}),d}function me(t){const e=pe(t),i={none:W(e,"none"),full:W(e,"full"),equal:W(e,"equal"),decorrelated:W(e,"decorrelated")},d=Math.max(1,i.none.peakRequestsPerBucket),l=i.full.peakRequestsPerBucket,u=i.equal.peakRequestsPerBucket,f=i.decorrelated.peakRequestsPerBucket,x=a=>r((d-a)/d*100,2);let v=0;const m=Math.max(e.baseDelayMs,e.capDelayMs);for(let a=0;a<e.maxRetries;a+=1)v+=Math.min(m,e.baseDelayMs*2**a);const b=ue(e,v,i.full),k={input:e,strategies:i,noJitterPeakBucket:i.none.peakRequestsPerBucket,fullJitterPeakBucket:l,fullJitterPeakReductionPct:x(l),equalJitterPeakReductionPct:x(u),decorrelatedJitterPeakReductionPct:x(f),worstCaseTheoreticalHorizonMs:r(v,2),idempotencyRisks:b};return{...k,svg:Q(k,"full")}}function Q(t,e="full"){const b=t.strategies.none,k=e==="none"?"full":e,a=t.strategies[k],p=Math.max(t.input.bucketSizeMs,b.maxRetryHorizonMs,a.maxRetryHorizonMs),c=Math.max(1,b.peakRequestsPerBucket,a.peakRequestsPerBucket),o=Math.min(60,Math.max(10,Math.ceil(p/t.input.bucketSizeMs))),s=p/o,n=h=>{const S=new Array(o).fill(0);for(const C of h.buckets){if(C.count===0)continue;const D=Math.min(o-1,Math.floor(C.startMs/s));C.count>S[D]&&(S[D]=C.count)}return S},g=n(b),R=n(a),w=680/o,$=Math.max(2.5,w*.44),T=[];for(let h=0;h<=4;h+=1){const S=52+182*h/4,C=Math.round(c*(1-h/4));T.push(`<line x1="56" y1="${r(S,1)}" x2="736" y2="${r(S,1)}" stroke="#1e293b" stroke-dasharray="3 4"/>`,`<text x="48" y="${r(S+4,1)}" text-anchor="end" fill="#64748b" font-size="10" font-family="ui-monospace, monospace">${C}</text>`)}const E=[];for(let h=0;h<o;h+=1){const S=56+h*w,C=g[h],D=R[h];if(C>0){const _=C/c*182;E.push(`<rect x="${r(S+1,1)}" y="${r(234-_,1)}" width="${r($,1)}" height="${r(_,1)}" rx="1.5" fill="#fb7185" opacity="0.88"/>`)}if(D>0){const _=D/c*182;E.push(`<rect x="${r(S+$+1.5,1)}" y="${r(234-_,1)}" width="${r($,1)}" height="${r(_,1)}" rx="1.5" fill="#34d399" opacity="0.9"/>`)}}const N=[];for(let h=0;h<=4;h+=1){const S=56+680*h/4,C=r(p*h/4/1e3,1);N.push(`<text x="${r(S,1)}" y="261" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="ui-monospace, monospace">${C}s</text>`)}const A=`Webhook Retry Spike Distribution — ${t.input.endpointName}`,L=k==="full"?t.fullJitterPeakReductionPct:k==="equal"?t.equalJitterPeakReductionPct:t.decorrelatedJitterPeakReductionPct,M=`No Jitter peak ${b.peakRequestsPerBucket} vs ${a.label} peak ${a.peakRequestsPerBucket} (${L>=0?"-":"+"}${Math.abs(L)}% spike) | Seed #${t.input.seed}`;return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 276" role="img" aria-label="${y(A)}">`,'<rect width="760" height="276" rx="12" fill="#0b1220" stroke="#1e293b"/>',`<text x="20" y="24" fill="#f1f5f9" font-size="13.5" font-weight="600" font-family="ui-sans-serif, system-ui, sans-serif">${y(A)}</text>`,`<text x="20" y="40" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">${y(M)}</text>`,'<g aria-label="Legend">','<rect x="526" y="15" width="9" height="9" rx="2" fill="#fb7185"/><text x="540" y="23" fill="#cbd5e1" font-size="10.5" font-family="ui-sans-serif, system-ui, sans-serif">No Jitter</text>',`<rect x="614" y="15" width="9" height="9" rx="2" fill="#34d399"/><text x="628" y="23" fill="#cbd5e1" font-size="10.5" font-family="ui-sans-serif, system-ui, sans-serif">${y(a.label)}</text>`,"</g>",...T,...E,'<line x1="56" y1="234" x2="736" y2="234" stroke="#334155"/>',...N,"</svg>"].join("")}const O=[{id:"payment-webhook-burst",name:"Payment Webhook Burst",badge:"FinTech",summary:"High-stakes checkout webhook spike with strict Idempotency-Key guardrails, GCRA/Token Bucket comparison, and ledger Kafka stream.",state:{serviceName:"payments-webhook-gateway",presetId:"payment-webhook-burst",rateLimiter:{algorithm:"token-bucket",ratePerSec:40,burstCapacity:25,windowMs:1e3,pattern:"thundering-herd",durationMs:2500,totalRequests:160,label:"Payment Webhook Ingress"},customTimestampsRaw:"0, 10, 20, 35, 50, 120, 250, 500, 1000, 1050",kafka:{topicName:"payments.webhooks.v1",targetThroughputMBps:45,avgMessageBytes:2048,producerPerPartitionMBps:12,consumerPerPartitionMBps:6,replicationFactor:3,retentionHours:168,compressionRatio:.55,brokerCount:3,consumerGroups:3,activeConsumers:8,outageDurationSec:120},webhook:{endpointName:"https://merchant.example/webhooks/payments",failedWebhooks:1e3,maxRetries:5,baseDelayMs:1e3,capDelayMs:32e3,bucketSizeMs:200,recoverySuccessRate:.25,seed:2026043,idempotencyKeyEnabled:!0,idempotencyTtlSec:86400,signatureHeaderName:"X-Payment-Signature",signatureVerificationEnabled:!0,hasNonIdempotentSideEffect:!0},highlightJitter:"full"}},{id:"iot-telemetry-kafka",name:"IoT Telemetry Kafka",badge:"Telemetry",summary:"High-volume sensor ingestion using Leaky Bucket smoothing, 6-broker zstd Kafka pipeline at 180 MB/s, and alert callback retries.",state:{serviceName:"iot-telemetry-ingestor",presetId:"iot-telemetry-kafka",rateLimiter:{algorithm:"leaky-bucket",ratePerSec:80,burstCapacity:40,windowMs:1e3,pattern:"burst",durationMs:3e3,totalRequests:320,label:"Edge Sensor Collector"},customTimestampsRaw:"0, 5, 10, 15, 20, 25, 100, 200, 500, 1000",kafka:{topicName:"iot.sensors.telemetry.v2",targetThroughputMBps:180,avgMessageBytes:512,producerPerPartitionMBps:20,consumerPerPartitionMBps:10,replicationFactor:3,retentionHours:72,compressionRatio:.35,brokerCount:6,consumerGroups:2,activeConsumers:18,outageDurationSec:90},webhook:{endpointName:"https://ops.example/webhooks/sensor-alerts",failedWebhooks:600,maxRetries:4,baseDelayMs:1e3,capDelayMs:2e4,bucketSizeMs:200,recoverySuccessRate:.3,seed:404109,idempotencyKeyEnabled:!0,idempotencyTtlSec:14400,signatureHeaderName:"X-Telemetry-Signature",signatureVerificationEnabled:!0,hasNonIdempotentSideEffect:!1},highlightJitter:"decorrelated"}},{id:"api-gateway-gcra",name:"API Gateway GCRA",badge:"Edge API",summary:"Smooth cell-rate edge API protection with GCRA virtual scheduling, audit event topic, and partner notification callbacks.",state:{serviceName:"edge-api-gateway",presetId:"api-gateway-gcra",rateLimiter:{algorithm:"gcra",ratePerSec:50,burstCapacity:12,windowMs:1e3,pattern:"burst",durationMs:2e3,totalRequests:140,label:"Public API Edge Quota"},customTimestampsRaw:"0, 10, 20, 30, 40, 50, 60, 150, 300, 600",kafka:{topicName:"gateway.audit.requests.v1",targetThroughputMBps:60,avgMessageBytes:1024,producerPerPartitionMBps:15,consumerPerPartitionMBps:10,replicationFactor:3,retentionHours:336,compressionRatio:.42,brokerCount:3,consumerGroups:2,activeConsumers:6,outageDurationSec:60},webhook:{endpointName:"https://partner.example/webhooks/api-events",failedWebhooks:500,maxRetries:5,baseDelayMs:500,capDelayMs:16e3,bucketSizeMs:100,recoverySuccessRate:.2,seed:88123,idempotencyKeyEnabled:!0,idempotencyTtlSec:43200,signatureHeaderName:"X-Webhook-Signature",signatureVerificationEnabled:!0,hasNonIdempotentSideEffect:!1},highlightJitter:"equal"}},{id:"multi-region-order-stream",name:"Multi-Region Order Stream",badge:"Commerce",summary:"Flash-sale multi-region order pipeline with 9-broker Kafka failover catch-up and aggressive Full Jitter fulfillment webhooks.",state:{serviceName:"global-order-mesh",presetId:"multi-region-order-stream",rateLimiter:{algorithm:"sliding-window-log",ratePerSec:60,burstCapacity:30,windowMs:1e3,pattern:"thundering-herd",durationMs:2500,totalRequests:240,label:"Flash-Sale Checkout Guard"},customTimestampsRaw:"0, 5, 10, 15, 25, 40, 200, 600, 1000, 1020",kafka:{topicName:"commerce.orders.global.v1",targetThroughputMBps:240,avgMessageBytes:4096,producerPerPartitionMBps:15,consumerPerPartitionMBps:8,replicationFactor:3,retentionHours:168,compressionRatio:.48,brokerCount:9,consumerGroups:4,activeConsumers:30,outageDurationSec:180},webhook:{endpointName:"https://fulfillment.example/webhooks/orders",failedWebhooks:1500,maxRetries:6,baseDelayMs:1e3,capDelayMs:6e4,bucketSizeMs:200,recoverySuccessRate:.15,seed:990127,idempotencyKeyEnabled:!0,idempotencyTtlSec:172800,signatureHeaderName:"X-Order-Signature",signatureVerificationEnabled:!0,hasNonIdempotentSideEffect:!0},highlightJitter:"full"}}];function z(t){const e=O.find(i=>i.id===t)??O[0];return{serviceName:e.state.serviceName,presetId:e.state.presetId,customTimestampsRaw:e.state.customTimestampsRaw,highlightJitter:e.state.highlightJitter,rateLimiter:{...e.state.rateLimiter,customTimestamps:e.state.rateLimiter.customTimestamps?[...e.state.rateLimiter.customTimestamps]:void 0},kafka:{...e.state.kafka},webhook:{...e.state.webhook}}}function he(t,e){const i=F(t.serviceName,"streamloom-service"),d=t.kafka.topicName.trim()||"events.stream.v1",l=Math.round(t.kafka.retentionHours*36e5),u=t.webhook.signatureHeaderName.trim()||"X-Webhook-Signature",f=t.kafka.compressionRatio<=.4?"zstd":t.kafka.compressionRatio<=.7?"lz4":"none";return["asyncapi: '3.0.0'","info:",`  title: ${i} Event & Webhook Architecture`,"  version: '1.0.0'","  description: >-","    Generated offline by StreamLoom v1.0.0. Defines Kafka event-stream topic","    topology, partition capacity, and idempotent webhook retry delivery contracts.","defaultContentType: application/json","servers:","  kafkaPrimary:","    host: '<KAFKA_BOOTSTRAP_SERVERS>'","    protocol: kafka-secure",`    description: Primary ${t.kafka.brokerCount}-broker Kafka cluster (RF=${t.kafka.replicationFactor})`,"  webhookDispatch:","    host: '<WEBHOOK_TARGET_HOST>'","    protocol: https",`    description: Outbound partner webhook target (${t.webhook.endpointName})`,"channels:","  streamEvents:",`    address: '${d}'`,"    messages:","      domainEvent:","        $ref: '#/components/messages/DomainEvent'","    bindings:","      kafka:",`        topic: '${d}'`,`        partitions: ${e.recommendedPartitions}`,`        replicas: ${t.kafka.replicationFactor}`,"        topicConfiguration:",`          retention.ms: ${l}`,`          compression.type: '${f}'`,`          min.insync.replicas: ${Math.max(1,Math.min(2,t.kafka.replicationFactor-1))}`,"        bindingVersion: '0.5.0'","  webhookDeliveries:","    address: '/webhooks/deliveries'","    messages:","      webhookNotification:","        $ref: '#/components/messages/WebhookNotification'","operations:","  publishDomainEvent:","    action: send","    channel:","      $ref: '#/channels/streamEvents'",`    summary: Produce events at peak ${t.kafka.targetThroughputMBps} MB/s (~${e.estimatedEventsPerSec} msg/s)`,"  consumeDomainEvent:","    action: receive","    channel:","      $ref: '#/channels/streamEvents'",`    summary: Consume via ${t.kafka.consumerGroups} group(s), ${e.effectiveParallelConsumers} active consumers`,"  deliverWebhook:","    action: send","    channel:","      $ref: '#/channels/webhookDeliveries'",`    summary: Deliver webhooks with ${t.webhook.maxRetries} retries (Full Jitter, cap ${t.webhook.capDelayMs}ms)`,"components:","  messages:","    DomainEvent:","      name: DomainEvent","      contentType: application/json","      headers:","        type: object","        properties:","          x-correlation-id:","            type: string","            examples: ['<CORRELATION_ID>']","      payload:","        type: object","        required: [eventId, occurredAt, partitionKey, data]","        properties:","          eventId:","            type: string","            format: uuid","          occurredAt:","            type: string","            format: date-time","          partitionKey:","            type: string","          data:","            type: object","    WebhookNotification:","      name: WebhookNotification","      contentType: application/json","      headers:","        type: object",`        required: [Idempotency-Key, '${u}']`,"        properties:","          Idempotency-Key:","            type: string",`            description: Stable event UUID retained for >= ${t.webhook.idempotencyTtlSec}s`,"            examples: ['<IDEMPOTENCY_KEY>']",`          '${u}':`,"            type: string","            description: HMAC-SHA256 signature placeholder (never embed live keys)","            examples: ['<WEBHOOK_SIGNATURE>']","      payload:","        type: object","        required: [deliveryId, attempt, eventType, payload]","        properties:","          deliveryId:","            type: string","          attempt:","            type: integer","            minimum: 1",`            maximum: ${t.webhook.maxRetries+1}`,"          eventType:","            type: string","          payload:","            type: object"].join(`
`)}function fe(t){const e=F(t.serviceName,"streamloom"),i=r(t.rateLimiter.ratePerSec,2),d=Math.max(1,Math.floor(t.rateLimiter.burstCapacity)),l=Math.max(2,Math.ceil(d/Math.max(.1,i)*2)+5);return["-- StreamLoom v1.0.0 — Atomic Redis Token-Bucket Rate Limiter (Lua)",`-- Service: ${e}`,`-- Default profile: rate=${i} req/s, burst=${d} tokens, key TTL=${l}s`,"-- Example CLI (placeholders only, no credentials):",`--   redis-cli -h <REDIS_HOST> --eval token_bucket.lua ratelimit:${e}:<CLIENT_ID> , ${i} ${d} <NOW_MS> 1`,"","local key = KEYS[1]",`local rate_per_sec = tonumber(ARGV[1]) or ${i}`,`local capacity = tonumber(ARGV[2]) or ${d}`,"local now_ms = tonumber(ARGV[3])","local requested = tonumber(ARGV[4]) or 1","","if not now_ms then","  local t = redis.call('TIME')","  now_ms = (tonumber(t[1]) * 1000) + math.floor(tonumber(t[2]) / 1000)","end","","local state = redis.call('HMGET', key, 'tokens', 'ts')","local tokens = tonumber(state[1])","local last_ms = tonumber(state[2])","","if tokens == nil or last_ms == nil then","  tokens = capacity","  last_ms = now_ms","end","","local elapsed_sec = math.max(0, now_ms - last_ms) / 1000.0","tokens = math.min(capacity, tokens + (elapsed_sec * rate_per_sec))","","local allowed = 0","local retry_after_ms = 0","","if tokens >= requested then","  allowed = 1","  tokens = tokens - requested","else","  allowed = 0","  local deficit = requested - tokens","  retry_after_ms = math.ceil((deficit / math.max(rate_per_sec, 0.0001)) * 1000)","end","",`local expire_ms = math.max(${l*1e3}, math.ceil((capacity / math.max(rate_per_sec, 0.0001)) * 2000))`,"redis.call('HMSET', key, 'tokens', string.format('%.6f', tokens), 'ts', tostring(now_ms))","redis.call('PEXPIRE', key, expire_ms)","","return { allowed, string.format('%.4f', tokens), retry_after_ms }"].join(`
`)}function ke(t){const e=F(t.serviceName,"streamloom"),i=Math.max(1,Math.floor(t.rateLimiter.burstCapacity)),d=Math.max(.1,t.rateLimiter.ratePerSec);let l=Math.max(1,Math.round(d)),u=1;return d<1&&(l=1,u=Math.max(1,Math.round(1/d))),["# StreamLoom v1.0.0 — Envoy Local Rate-Limit HTTP Filter",`# Service: ${e} (algorithm baseline: ${t.rateLimiter.algorithm})`,"name: envoy.filters.http.local_ratelimit","typed_config:","  '@type': type.googleapis.com/envoy.extensions.filters.http.local_ratelimit.v3.LocalRateLimit",`  stat_prefix: ${e}_local_rate_limiter`,"  status:","    code: TooManyRequests","  token_bucket:",`    max_tokens: ${i}`,`    tokens_per_fill: ${l}`,`    fill_interval: ${u}s`,"  filter_enabled:",`    runtime_key: ${e}_local_rate_limit_enabled`,"    default_value:","      numerator: 100","      denominator: HUNDRED","  filter_enforced:",`    runtime_key: ${e}_local_rate_limit_enforced`,"    default_value:","      numerator: 100","      denominator: HUNDRED","  enable_x_ratelimit_headers: DRAFT_VERSION_03","  response_headers_to_add:","    - append_action: OVERWRITE_IF_EXISTS_OR_ADD","      header:","        key: x-streamloom-policy",`        value: '${e}-rl-v1'`,"    - append_action: OVERWRITE_IF_EXISTS_OR_ADD","      header:","        key: x-ratelimit-burst",`        value: '${i}'`].join(`
`)}function be(t,e){const i=U.map(m=>{const b=e.rateLimiterComparison[m].summary;return`| ${b.algorithmName} | ${b.allowedCount} | ${b.deniedCount} | ${b.rejectionRatePct}% | ${b.achievedRps} | ${b.waitLatencyMs.p95} ms | ${b.retryAfterMs.p95} ms |`}).join(`
`),d=e.kafkaPlan.alerts.map(m=>`- **[${m.severity.toUpperCase()}] ${m.title}** (\`${m.code}\`): ${m.detail}`).join(`
`),l=e.webhookComparison.idempotencyRisks.map(m=>`- **[${m.severity.toUpperCase()}] ${m.title}** (\`${m.code}\`): ${m.detail} _Action:_ ${m.remediation}`).join(`
`),u=e.webhookComparison.strategies.none,f=e.webhookComparison.strategies.full,x=e.webhookComparison.strategies.equal,v=e.webhookComparison.strategies.decorrelated;return[`# Architecture Decision Record: ${t.serviceName}`,"","> Generated offline by **StreamLoom v1.0.0** (Zero-Telemetry Engineering Studio).","","## 1. Rate-Limiting Strategy Evaluation","",`- **Selected Algorithm**: \`${e.rateLimiter.summary.algorithmName}\``,`- **Traffic Profile**: \`${t.rateLimiter.pattern}\` (${e.rateLimiter.summary.totalRequests} requests over ${e.rateLimiter.summary.durationMs} ms)`,`- **Configured Policy**: ${t.rateLimiter.ratePerSec} req/s, burst capacity ${t.rateLimiter.burstCapacity}, sliding window ${t.rateLimiter.windowMs} ms`,"","| Algorithm | Allowed (200) | Denied (429) | 429 Rate | Achieved RPS | Queue Wait p95 | Retry-After p95 |","|---|---:|---:|---:|---:|---:|---:|",i,"","## 2. Kafka Partition & Consumer Lag Capacity Plan","",`- **Topic**: \`${t.kafka.topicName}\``,`- **Recommended Partitions**: **${e.kafkaPlan.recommendedPartitions}** (\`max(ceil(${t.kafka.targetThroughputMBps}/${t.kafka.producerPerPartitionMBps})=${e.kafkaPlan.partitionsByProducer}, ceil(${t.kafka.targetThroughputMBps}/${t.kafka.consumerPerPartitionMBps})=${e.kafkaPlan.partitionsByConsumer})\`, bottleneck: \`${e.kafkaPlan.bottleneck}\`)`,`- **Storage Retention (RF=${t.kafka.replicationFactor}, compression ratio ${t.kafka.compressionRatio})**: **${e.kafkaPlan.totalDiskRetentionGB} GB** total (**${e.kafkaPlan.diskPerBrokerGB} GB/broker** across ${t.kafka.brokerCount} brokers)`,`- **Network Throughput**: **${e.kafkaPlan.totalNetworkMBps} MB/s** (${e.kafkaPlan.totalNetworkGbps} Gbps) cluster-wide — Ingress ${e.kafkaPlan.ingressNetworkMBps} MB/s + Replication ${e.kafkaPlan.replicationNetworkMBps} MB/s + Egress ${e.kafkaPlan.egressNetworkMBps} MB/s`,`- **Outage Catch-Up ETA (${t.kafka.outageDurationSec}s stall)**: Backlog ${e.kafkaPlan.backlogMB} MB (${e.kafkaPlan.backlogMessages.toLocaleString("en-US")} msgs) -> **${e.kafkaPlan.catchupEtaFormatted}**`,"","### Capacity Alerts",d,"","## 3. Webhook Retry Storm & Idempotency Audit","",`- **Target Endpoint**: \`${t.webhook.endpointName}\``,`- **Simulation**: ${t.webhook.failedWebhooks} failed webhooks, max ${t.webhook.maxRetries} retries, base ${t.webhook.baseDelayMs} ms, cap ${t.webhook.capDelayMs} ms, Mulberry32 seed \`${t.webhook.seed}\``,`- **No-Jitter Thundering Herd Peak**: **${u.peakRequestsPerBucket} req/bucket** (${u.peakRps} req/s)`,`- **Full Jitter Peak**: **${f.peakRequestsPerBucket} req/bucket** (**${e.webhookComparison.fullJitterPeakReductionPct}% peak reduction**)`,`- **Equal Jitter Peak**: **${x.peakRequestsPerBucket} req/bucket** (${e.webhookComparison.equalJitterPeakReductionPct}% reduction)`,`- **Decorrelated Jitter Peak**: **${v.peakRequestsPerBucket} req/bucket** (${e.webhookComparison.decorrelatedJitterPeakReductionPct}% reduction)`,`- **Security Headers**: \`Idempotency-Key: <IDEMPOTENCY_KEY>\`, \`${t.webhook.signatureHeaderName}: <WEBHOOK_SIGNATURE>\``,"","### Idempotency & Security Guardrails",l,"","## 4. Production Rollout Checklist","","- [ ] Deploy Redis Lua or Envoy Local Rate-Limit policy with shadow telemetry before enforcing 429s.",`- [ ] Provision Kafka topic \`${t.kafka.topicName}\` with ${e.kafkaPlan.recommendedPartitions} partitions, RF=${t.kafka.replicationFactor}, and consumer lag alerts.`,`- [ ] Enforce Full Jitter backoff, \`Idempotency-Key\` dedup store (TTL >= ${t.webhook.idempotencyTtlSec}s), and HMAC header verification (\`${t.webhook.signatureHeaderName}: <WEBHOOK_SIGNATURE>\`).`].join(`
`)}const J=[{id:"asyncapi",label:"AsyncAPI 3.0 YAML",extension:"asyncapi.yaml",mime:"text/yaml"},{id:"redis-lua",label:"Redis Token-Bucket Lua",extension:"token-bucket.lua",mime:"text/plain"},{id:"envoy",label:"Envoy Rate-Limit YAML",extension:"envoy-ratelimit.yaml",mime:"text/yaml"},{id:"markdown",label:"Markdown ADR",extension:"design-decision.md",mime:"text/markdown"}];function j(t){const e=t.rateLimiter.pattern==="custom"?Z(t.customTimestampsRaw):void 0,i={...t.rateLimiter,customTimestamps:e},d=ae(i),l=d[t.rateLimiter.algorithm],u=oe(t.kafka),f=me(t.webhook),x={...f,svg:Q(f,t.highlightJitter)};return{rateLimiter:l,rateLimiterComparison:d,kafkaPlan:u,webhookComparison:x}}function V(t,e,i){return t==="asyncapi"?he(e,i.kafkaPlan):t==="redis-lua"?fe(e):t==="envoy"?ke(e):be(e,i)}function B(t,e){if(!(t instanceof HTMLInputElement))return e;const i=Number(t.value);return Number.isFinite(i)?i:e}function ge(t){let e=z(O[0].id),i="rate-limiter",d="asyncapi",l="";const u=k=>{const a=k.rateLimiter,p=a.summary,c=U.map(s=>{const n=k.rateLimiterComparison[s].summary;return`
        <tr class="is-clickable ${s===e.rateLimiter.algorithm?"is-selected":""}" data-pick-algorithm="${s}">
          <td>${y(n.algorithmName)}</td>
          <td>${n.allowedCount}</td>
          <td>${n.deniedCount}</td>
          <td>${n.rejectionRatePct}%</td>
          <td>${n.achievedRps}</td>
          <td>${n.waitLatencyMs.p95} ms</td>
          <td>${n.retryAfterMs.p95} ms</td>
        </tr>
      `}).join(""),o=a.events.slice(0,20).map(s=>`
          <tr>
            <td>#${s.index+1}</td>
            <td>${s.timestampMs} ms</td>
            <td><span class="sl-pill ${s.allowed?"sl-pill--ok":"sl-pill--err"}">${s.statusCode}</span></td>
            <td>${s.waitMs} ms</td>
            <td>${s.retryAfterMs} ms</td>
            <td>${y(s.stateLabel)}</td>
          </tr>
        `).join("");return`
      <section class="sl-workspace" aria-label="Rate Limiter Simulator">
        <div class="sl-card">
          <h2>Rate-Limiter Parameters</h2>
          <div class="sl-form-grid">
            <div class="sl-field">
              <label for="rl-algorithm">Algorithm</label>
              <select id="rl-algorithm" data-rl-field="algorithm">
                ${U.map(s=>`<option value="${s}" ${e.rateLimiter.algorithm===s?"selected":""}>${y(X[s])}</option>`).join("")}
              </select>
            </div>
            <div class="sl-field">
              <label for="rl-pattern">Traffic Pattern</label>
              <select id="rl-pattern" data-rl-field="pattern">
                <option value="steady" ${e.rateLimiter.pattern==="steady"?"selected":""}>Steady Arrival</option>
                <option value="burst" ${e.rateLimiter.pattern==="burst"?"selected":""}>Periodic Burst</option>
                <option value="thundering-herd" ${e.rateLimiter.pattern==="thundering-herd"?"selected":""}>Thundering Herd</option>
                <option value="custom" ${e.rateLimiter.pattern==="custom"?"selected":""}>Custom Timestamps (ms)</option>
              </select>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="rl-rate">Rate (req/sec)</label>
                <input id="rl-rate" type="number" min="0.1" step="1" value="${e.rateLimiter.ratePerSec}" data-rl-field="ratePerSec" />
              </div>
              <div class="sl-field">
                <label for="rl-burst">Burst Capacity</label>
                <input id="rl-burst" type="number" min="1" step="1" value="${e.rateLimiter.burstCapacity}" data-rl-field="burstCapacity" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="rl-window">Sliding Window (ms)</label>
                <input id="rl-window" type="number" min="10" step="100" value="${e.rateLimiter.windowMs}" data-rl-field="windowMs" />
              </div>
              <div class="sl-field">
                <label for="rl-duration">Timeline Span (ms)</label>
                <input id="rl-duration" type="number" min="50" step="100" value="${e.rateLimiter.durationMs}" data-rl-field="durationMs" />
              </div>
            </div>
            <div class="sl-field">
              <label for="rl-total">Total Requests (1-2000)</label>
              <input id="rl-total" type="number" min="1" max="2000" step="10" value="${e.rateLimiter.totalRequests}" data-rl-field="totalRequests" />
            </div>
            ${e.rateLimiter.pattern==="custom"?`<div class="sl-field">
                    <label for="rl-custom">Custom Timestamps (ms, comma-separated)</label>
                    <textarea id="rl-custom" data-rl-custom="1">${y(e.customTimestampsRaw)}</textarea>
                  </div>`:""}
          </div>
        </div>

        <div class="sl-stack">
          <div class="sl-kpis">
            <div class="sl-kpi">
              <div class="sl-kpi-label">Allowed (200)</div>
              <div class="sl-kpi-value sl-kpi-value--emerald" data-kpi="rl-allowed">${p.allowedCount}</div>
              <div class="sl-kpi-sub">${p.allowRatePct}% of ${p.totalRequests}</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Denied (429)</div>
              <div class="sl-kpi-value sl-kpi-value--coral" data-kpi="rl-denied">${p.deniedCount}</div>
              <div class="sl-kpi-sub">${p.rejectionRatePct}% rejection rate</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Achieved RPS</div>
              <div class="sl-kpi-value sl-kpi-value--cyan">${p.achievedRps}</div>
              <div class="sl-kpi-sub">Span ${p.durationMs} ms</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Effective Wait p95</div>
              <div class="sl-kpi-value sl-kpi-value--amber">${p.effectiveWaitMs.p95} ms</div>
              <div class="sl-kpi-sub">p50 ${p.effectiveWaitMs.p50} ms | max ${p.effectiveWaitMs.max} ms</div>
            </div>
          </div>

          <div class="sl-card">
            <div class="sl-svg-frame" data-chart="rate-limiter">${a.svg}</div>
          </div>

          <div class="sl-card">
            <h3>4-Algorithm Cross-Comparison (click a row to spotlight)</h3>
            <div class="sl-table-wrap">
              <table class="sl-table">
                <thead>
                  <tr>
                    <th>Algorithm</th>
                    <th>200 Allow</th>
                    <th>429 Deny</th>
                    <th>429 Rate</th>
                    <th>RPS</th>
                    <th>Queue p95</th>
                    <th>Retry-After p95</th>
                  </tr>
                </thead>
                <tbody>${c}</tbody>
              </table>
            </div>
          </div>

          <div class="sl-card">
            <h3>Timeline Event Inspector (first ${Math.min(20,a.events.length)} of ${a.events.length} requests)</h3>
            <div class="sl-table-wrap">
              <table class="sl-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Timestamp</th>
                    <th>HTTP</th>
                    <th>Queue Wait</th>
                    <th>Retry-After</th>
                    <th>Limiter State</th>
                  </tr>
                </thead>
                <tbody>${o}</tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    `},f=k=>{const a=k.kafkaPlan,p=a.alerts.map(c=>`
          <div class="sl-alert sl-alert--${c.severity}" data-alert-code="${y(c.code)}">
            <div class="sl-alert-title">[${c.severity.toUpperCase()}] ${y(c.title)}</div>
            <p class="sl-alert-body">${y(c.detail)}</p>
          </div>
        `).join("");return`
      <section class="sl-workspace" aria-label="Kafka Partition and Lag Planner">
        <div class="sl-card">
          <h2>Kafka Cluster &amp; Lag Inputs</h2>
          <div class="sl-form-grid">
            <div class="sl-field">
              <label for="kf-topic">Topic Name</label>
              <input id="kf-topic" type="text" value="${y(e.kafka.topicName)}" data-kf-field="topicName" />
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="kf-throughput">Peak Ingress T (MB/s)</label>
                <input id="kf-throughput" type="number" min="0.1" step="5" value="${e.kafka.targetThroughputMBps}" data-kf-field="targetThroughputMBps" />
              </div>
              <div class="sl-field">
                <label for="kf-msg-bytes">Avg Msg Size (Bytes)</label>
                <input id="kf-msg-bytes" type="number" min="32" step="128" value="${e.kafka.avgMessageBytes}" data-kf-field="avgMessageBytes" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="kf-prod">Prod / Partition (MB/s)</label>
                <input id="kf-prod" type="number" min="0.1" step="1" value="${e.kafka.producerPerPartitionMBps}" data-kf-field="producerPerPartitionMBps" />
              </div>
              <div class="sl-field">
                <label for="kf-cons">Cons / Partition (MB/s)</label>
                <input id="kf-cons" type="number" min="0.1" step="1" value="${e.kafka.consumerPerPartitionMBps}" data-kf-field="consumerPerPartitionMBps" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="kf-rf">Replication Factor (RF)</label>
                <input id="kf-rf" type="number" min="1" max="15" step="1" value="${e.kafka.replicationFactor}" data-kf-field="replicationFactor" />
              </div>
              <div class="sl-field">
                <label for="kf-brokers">Broker Count</label>
                <input id="kf-brokers" type="number" min="1" max="500" step="1" value="${e.kafka.brokerCount}" data-kf-field="brokerCount" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="kf-retention">Retention (Hours)</label>
                <input id="kf-retention" type="number" min="1" step="24" value="${e.kafka.retentionHours}" data-kf-field="retentionHours" />
              </div>
              <div class="sl-field">
                <label for="kf-compression">Compression Ratio (0.05-1)</label>
                <input id="kf-compression" type="number" min="0.05" max="1" step="0.05" value="${e.kafka.compressionRatio}" data-kf-field="compressionRatio" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="kf-groups">Consumer Groups</label>
                <input id="kf-groups" type="number" min="1" step="1" value="${e.kafka.consumerGroups}" data-kf-field="consumerGroups" />
              </div>
              <div class="sl-field">
                <label for="kf-consumers">Active Consumers</label>
                <input id="kf-consumers" type="number" min="1" step="1" value="${e.kafka.activeConsumers}" data-kf-field="activeConsumers" />
              </div>
            </div>
            <div class="sl-field">
              <label for="kf-outage">Rebalance / Outage Duration (sec)</label>
              <input id="kf-outage" type="number" min="0" step="15" value="${e.kafka.outageDurationSec}" data-kf-field="outageDurationSec" />
            </div>
          </div>
        </div>

        <div class="sl-stack">
          <div class="sl-kpis">
            <div class="sl-kpi">
              <div class="sl-kpi-label">Recommended Partitions</div>
              <div class="sl-kpi-value sl-kpi-value--cyan" data-kpi="kf-partitions">${a.recommendedPartitions}</div>
              <div class="sl-kpi-sub">prod ${a.partitionsByProducer} | cons ${a.partitionsByConsumer} (${a.bottleneck})</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Total Disk Retention</div>
              <div class="sl-kpi-value sl-kpi-value--emerald" data-kpi="kf-disk">${a.totalDiskRetentionGB} GB</div>
              <div class="sl-kpi-sub">${a.diskPerBrokerGB} GB / broker (RF=${a.input.replicationFactor})</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Cluster Network</div>
              <div class="sl-kpi-value sl-kpi-value--amber">${a.totalNetworkMBps} MB/s</div>
              <div class="sl-kpi-sub">${a.totalNetworkGbps} Gbps (${a.networkPerBrokerMBps} MB/s/broker)</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Catch-Up ETA</div>
              <div class="sl-kpi-value ${a.canCatchUp?"sl-kpi-value--emerald":"sl-kpi-value--coral"}" data-kpi="kf-eta">${y(a.catchupEtaFormatted)}</div>
              <div class="sl-kpi-sub">Net drain ${a.netCatchupRateMBps} MB/s</div>
            </div>
          </div>

          <div class="sl-card">
            <div class="sl-svg-frame" data-chart="kafka-lag">${a.svg}</div>
          </div>

          <div class="sl-card">
            <h3>Throughput, Storage &amp; Replica Breakdown</h3>
            <div class="sl-table-wrap">
              <table class="sl-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Cluster Total</th>
                    <th>Per-Broker / Unit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Event Rate</td>
                    <td>${a.estimatedEventsPerSec.toLocaleString("en-US")} msg/s</td>
                    <td>${a.input.avgMessageBytes} B avg payload</td>
                  </tr>
                  <tr>
                    <td>Wire Ingress (compressed)</td>
                    <td>${a.ingressNetworkMBps} MB/s</td>
                    <td>ratio ${a.input.compressionRatio}x</td>
                  </tr>
                  <tr>
                    <td>Inter-Broker Replication</td>
                    <td>${a.replicationNetworkMBps} MB/s</td>
                    <td>${Math.max(0,a.input.replicationFactor-1)} follower copies</td>
                  </tr>
                  <tr>
                    <td>Consumer Fan-Out Egress</td>
                    <td>${a.egressNetworkMBps} MB/s</td>
                    <td>${a.input.consumerGroups} consumer group(s)</td>
                  </tr>
                  <tr>
                    <td>Partition Density</td>
                    <td>${a.recommendedPartitions*a.input.replicationFactor} total replicas</td>
                    <td>${a.replicasPerBroker} replicas/broker</td>
                  </tr>
                  <tr>
                    <td>Outage Backlog</td>
                    <td>${a.backlogMB} MB</td>
                    <td>${a.backlogMessages.toLocaleString("en-US")} msgs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="sl-card">
            <h3>Overload &amp; Architecture Alerts</h3>
            <div class="sl-alerts">${p}</div>
          </div>
        </div>
      </section>
    `},x=k=>{const a=k.webhookComparison,p=le.map(o=>{const s=a.strategies[o],n=o==="none"?"Baseline":o==="full"?`${a.fullJitterPeakReductionPct}%`:o==="equal"?`${a.equalJitterPeakReductionPct}%`:`${a.decorrelatedJitterPeakReductionPct}%`;return`
        <tr class="is-clickable ${o===e.highlightJitter?"is-selected":""}" data-pick-jitter="${o}">
          <td>${y(s.label)}</td>
          <td>${s.peakRequestsPerBucket}</td>
          <td>${s.peakRps} req/s</td>
          <td>${n}</td>
          <td>${s.totalRetryAttempts}</td>
          <td>${s.deliveredCount} / ${s.deadLetterCount}</td>
        </tr>
      `}).join(""),c=a.idempotencyRisks.map(o=>`
          <div class="sl-alert sl-alert--${o.severity}" data-risk-code="${y(o.code)}">
            <div class="sl-alert-title">[${o.severity.toUpperCase()}] ${y(o.title)}</div>
            <p class="sl-alert-body">${y(o.detail)}</p>
            <p class="sl-alert-fix">Remediation: ${y(o.remediation)}</p>
          </div>
        `).join("");return`
      <section class="sl-workspace" aria-label="Webhook Retry Storm Simulator">
        <div class="sl-card">
          <h2>Webhook Backoff &amp; Guardrails</h2>
          <div class="sl-form-grid">
            <div class="sl-field">
              <label for="wh-endpoint">Webhook Target Label</label>
              <input id="wh-endpoint" type="text" value="${y(e.webhook.endpointName)}" data-wh-field="endpointName" />
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="wh-failed">Failed Webhooks</label>
                <input id="wh-failed" type="number" min="1" max="5000" step="100" value="${e.webhook.failedWebhooks}" data-wh-field="failedWebhooks" />
              </div>
              <div class="sl-field">
                <label for="wh-retries">Max Retries (1-10)</label>
                <input id="wh-retries" type="number" min="1" max="10" step="1" value="${e.webhook.maxRetries}" data-wh-field="maxRetries" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="wh-base">Base Delay (ms)</label>
                <input id="wh-base" type="number" min="50" step="100" value="${e.webhook.baseDelayMs}" data-wh-field="baseDelayMs" />
              </div>
              <div class="sl-field">
                <label for="wh-cap">Cap Delay (ms)</label>
                <input id="wh-cap" type="number" min="50" step="1000" value="${e.webhook.capDelayMs}" data-wh-field="capDelayMs" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="wh-bucket">Spike Window (ms)</label>
                <input id="wh-bucket" type="number" min="50" step="50" value="${e.webhook.bucketSizeMs}" data-wh-field="bucketSizeMs" />
              </div>
              <div class="sl-field">
                <label for="wh-recovery">Recovery Rate (0-1)</label>
                <input id="wh-recovery" type="number" min="0" max="1" step="0.05" value="${e.webhook.recoverySuccessRate}" data-wh-field="recoverySuccessRate" />
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="wh-seed">Mulberry32 Seed</label>
                <input id="wh-seed" type="number" min="0" step="1" value="${e.webhook.seed}" data-wh-field="seed" />
              </div>
              <div class="sl-field">
                <label for="wh-jitter">Overlay Jitter</label>
                <select id="wh-jitter" data-wh-highlight="1">
                  <option value="full" ${e.highlightJitter==="full"?"selected":""}>Full Jitter</option>
                  <option value="equal" ${e.highlightJitter==="equal"?"selected":""}>Equal Jitter</option>
                  <option value="decorrelated" ${e.highlightJitter==="decorrelated"?"selected":""}>Decorrelated Jitter</option>
                </select>
              </div>
            </div>
            <div class="sl-form-row">
              <div class="sl-field">
                <label for="wh-ttl">Idempotency TTL (sec)</label>
                <input id="wh-ttl" type="number" min="0" step="60" value="${e.webhook.idempotencyTtlSec}" data-wh-field="idempotencyTtlSec" />
              </div>
              <div class="sl-field">
                <label for="wh-sig-header">Signature Header</label>
                <input id="wh-sig-header" type="text" value="${y(e.webhook.signatureHeaderName)}" data-wh-field="signatureHeaderName" />
              </div>
            </div>
            <label class="sl-check">
              <input type="checkbox" ${e.webhook.idempotencyKeyEnabled?"checked":""} data-wh-bool="idempotencyKeyEnabled" />
              Enforce <code>Idempotency-Key</code> header dedup
            </label>
            <label class="sl-check">
              <input type="checkbox" ${e.webhook.signatureVerificationEnabled?"checked":""} data-wh-bool="signatureVerificationEnabled" />
              Verify HMAC (<code>&lt;WEBHOOK_SIGNATURE&gt;</code>)
            </label>
            <label class="sl-check">
              <input type="checkbox" ${e.webhook.hasNonIdempotentSideEffect?"checked":""} data-wh-bool="hasNonIdempotentSideEffect" />
              Non-idempotent side effects (billing/dispatch)
            </label>
          </div>
        </div>

        <div class="sl-stack">
          <div class="sl-kpis">
            <div class="sl-kpi">
              <div class="sl-kpi-label">No-Jitter Herd Peak</div>
              <div class="sl-kpi-value sl-kpi-value--coral" data-kpi="wh-none-peak">${a.noJitterPeakBucket}</div>
              <div class="sl-kpi-sub">${a.strategies.none.peakRps} req/s spike</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Full Jitter Peak</div>
              <div class="sl-kpi-value sl-kpi-value--emerald" data-kpi="wh-full-peak">${a.fullJitterPeakBucket}</div>
              <div class="sl-kpi-sub">${a.strategies.full.peakRps} req/s smoothed</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Peak Spike Reduction</div>
              <div class="sl-kpi-value sl-kpi-value--cyan" data-kpi="wh-reduction">${a.fullJitterPeakReductionPct}%</div>
              <div class="sl-kpi-sub">Full Jitter vs No Jitter</div>
            </div>
            <div class="sl-kpi">
              <div class="sl-kpi-label">Worst-Case Horizon</div>
              <div class="sl-kpi-value sl-kpi-value--amber">${Math.round(a.worstCaseTheoreticalHorizonMs/1e3)}s</div>
              <div class="sl-kpi-sub">DLQ: ${a.strategies.full.deadLetterCount} events</div>
            </div>
          </div>

          <div class="sl-card">
            <div class="sl-svg-frame" data-chart="webhook-retry">${a.svg}</div>
          </div>

          <div class="sl-card">
            <h3>Jitter Strategy Storm Comparison</h3>
            <div class="sl-table-wrap">
              <table class="sl-table">
                <thead>
                  <tr>
                    <th>Strategy</th>
                    <th>Peak / Bucket</th>
                    <th>Peak RPS</th>
                    <th>Peak Drop</th>
                    <th>Attempts</th>
                    <th>OK / DLQ</th>
                  </tr>
                </thead>
                <tbody>${p}</tbody>
              </table>
            </div>
          </div>

          <div class="sl-card">
            <h3>Idempotency-Key &amp; Security Audit</h3>
            <div class="sl-alerts">${c}</div>
          </div>
        </div>
      </section>
    `},v=()=>`
      <section class="sl-workspace sl-workspace--single" aria-label="Configuration and ADR Exporter">
        <div class="sl-card">
          <div class="sl-export-bar">
            <div class="sl-export-tabs">${J.map(a=>`
        <button
          type="button"
          class="sl-btn ${d===a.id?"sl-btn--primary":""}"
          data-export-kind="${a.id}"
        >${y(a.label)}</button>
      `).join("")}</div>
            <div class="sl-export-tabs">
              <button type="button" class="sl-btn sl-btn--primary" data-export-action="copy">Copy Output</button>
              <button type="button" class="sl-btn" data-export-action="download">Download File</button>
            </div>
          </div>
          ${l?`<div class="sl-status-msg" data-export-feedback="1">${y(l)}</div>`:""}
          <pre class="sl-code"><code data-export-code="1"></code></pre>
        </div>
      </section>
    `,m=()=>{const k=j(e),a=O.map(c=>`
        <button
          type="button"
          class="sl-preset-btn ${e.presetId===c.id?"is-active":""}"
          data-preset-id="${c.id}"
        >
          <div class="sl-preset-top">
            <span class="sl-preset-name">${y(c.name)}</span>
            <span class="sl-preset-tag">${y(c.badge)}</span>
          </div>
          <p class="sl-preset-desc">${y(c.summary)}</p>
        </button>
      `).join(""),p=i==="rate-limiter"?u(k):i==="kafka"?f(k):i==="webhook"?x(k):v();if(t.innerHTML=`
      <div class="sl-shell">
        <header class="sl-header">
          <div class="sl-brand">
            <img src="./icon.svg" alt="StreamLoom logo" width="40" height="40" />
            <div>
              <h1>
                StreamLoom
                <span class="sl-badge">v1.0.0</span>
                <span class="sl-badge sl-badge--offline">100% Offline</span>
              </h1>
              <p class="sl-subtitle">Rate-Limiter, Kafka Partition &amp; Webhook Retry Designer</p>
            </div>
          </div>
          <div class="sl-header-actions">
            <label class="sl-service-field">
              <span>Service:</span>
              <input type="text" value="${y(e.serviceName)}" data-service-name="1" aria-label="Service Name" />
            </label>
          </div>
        </header>

        <section class="sl-presets-bar" aria-label="Architecture Presets">
          ${a}
        </section>

        <nav class="sl-tabs" role="tablist" aria-label="Studio Workbenches">
          <button type="button" role="tab" aria-selected="${i==="rate-limiter"}" class="sl-tab ${i==="rate-limiter"?"is-active":""}" data-tab="rate-limiter">1. Rate Limiter</button>
          <button type="button" role="tab" aria-selected="${i==="kafka"}" class="sl-tab ${i==="kafka"?"is-active":""}" data-tab="kafka">2. Kafka Planner</button>
          <button type="button" role="tab" aria-selected="${i==="webhook"}" class="sl-tab ${i==="webhook"?"is-active":""}" data-tab="webhook">3. Webhook Retry</button>
          <button type="button" role="tab" aria-selected="${i==="export"}" class="sl-tab sl-tab--export ${i==="export"?"is-active":""}" data-tab="export">Export Specs &amp; ADR</button>
        </nav>

        <main>${p}</main>

        <footer class="sl-footer">
          <span>StreamLoom v1.0.0 &middot; Deterministic local browser simulations &middot; Zero telemetry</span>
          <a href="./privacy.html">Privacy Policy</a>
        </footer>
      </div>
    `,i==="export"){const c=t.querySelector('[data-export-code="1"]');c&&(c.textContent=V(d,e,k))}b(k)},b=k=>{const a=t.querySelector('[data-service-name="1"]');a==null||a.addEventListener("change",o=>{const s=o.target;e.serviceName=s.value.trim()||"streamloom-service",m()}),t.querySelectorAll("[data-preset-id]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.presetId;s&&(e=z(s),l="",m())})}),t.querySelectorAll("[data-tab]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.tab;s&&(i=s,l="",m())})}),t.querySelectorAll("[data-rl-field]").forEach(o=>{o.addEventListener("change",s=>{const n=o.dataset.rlField;n&&(n==="algorithm"&&s.target instanceof HTMLSelectElement?e.rateLimiter.algorithm=s.target.value:n==="pattern"&&s.target instanceof HTMLSelectElement?e.rateLimiter.pattern=s.target.value:n==="ratePerSec"?e.rateLimiter.ratePerSec=B(s.target,e.rateLimiter.ratePerSec):n==="burstCapacity"?e.rateLimiter.burstCapacity=B(s.target,e.rateLimiter.burstCapacity):n==="windowMs"?e.rateLimiter.windowMs=B(s.target,e.rateLimiter.windowMs):n==="durationMs"?e.rateLimiter.durationMs=B(s.target,e.rateLimiter.durationMs):n==="totalRequests"&&(e.rateLimiter.totalRequests=B(s.target,e.rateLimiter.totalRequests)),m())})});const p=t.querySelector('[data-rl-custom="1"]');p==null||p.addEventListener("change",o=>{e.customTimestampsRaw=o.target.value,m()}),t.querySelectorAll("[data-pick-algorithm]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.pickAlgorithm;s&&(e.rateLimiter.algorithm=s,m())})}),t.querySelectorAll("[data-kf-field]").forEach(o=>{o.addEventListener("change",s=>{const n=o.dataset.kfField;n&&(n==="topicName"?e.kafka.topicName=o.value.trim()||"events.stream.v1":n==="targetThroughputMBps"?e.kafka.targetThroughputMBps=B(s.target,e.kafka.targetThroughputMBps):n==="avgMessageBytes"?e.kafka.avgMessageBytes=B(s.target,e.kafka.avgMessageBytes):n==="producerPerPartitionMBps"?e.kafka.producerPerPartitionMBps=B(s.target,e.kafka.producerPerPartitionMBps):n==="consumerPerPartitionMBps"?e.kafka.consumerPerPartitionMBps=B(s.target,e.kafka.consumerPerPartitionMBps):n==="replicationFactor"?e.kafka.replicationFactor=B(s.target,e.kafka.replicationFactor):n==="retentionHours"?e.kafka.retentionHours=B(s.target,e.kafka.retentionHours):n==="compressionRatio"?e.kafka.compressionRatio=B(s.target,e.kafka.compressionRatio):n==="brokerCount"?e.kafka.brokerCount=B(s.target,e.kafka.brokerCount):n==="consumerGroups"?e.kafka.consumerGroups=B(s.target,e.kafka.consumerGroups):n==="activeConsumers"?e.kafka.activeConsumers=B(s.target,e.kafka.activeConsumers):n==="outageDurationSec"&&(e.kafka.outageDurationSec=B(s.target,e.kafka.outageDurationSec)),m())})}),t.querySelectorAll("[data-wh-field]").forEach(o=>{o.addEventListener("change",s=>{const n=o.dataset.whField;n&&(n==="endpointName"?e.webhook.endpointName=o.value.trim()||"https://partner.example/webhooks":n==="signatureHeaderName"?e.webhook.signatureHeaderName=o.value.trim()||"X-Webhook-Signature":n==="failedWebhooks"?e.webhook.failedWebhooks=B(s.target,e.webhook.failedWebhooks):n==="maxRetries"?e.webhook.maxRetries=B(s.target,e.webhook.maxRetries):n==="baseDelayMs"?e.webhook.baseDelayMs=B(s.target,e.webhook.baseDelayMs):n==="capDelayMs"?e.webhook.capDelayMs=B(s.target,e.webhook.capDelayMs):n==="bucketSizeMs"?e.webhook.bucketSizeMs=B(s.target,e.webhook.bucketSizeMs):n==="recoverySuccessRate"?e.webhook.recoverySuccessRate=B(s.target,e.webhook.recoverySuccessRate):n==="seed"?e.webhook.seed=B(s.target,e.webhook.seed):n==="idempotencyTtlSec"&&(e.webhook.idempotencyTtlSec=B(s.target,e.webhook.idempotencyTtlSec)),m())})}),t.querySelectorAll("[data-wh-bool]").forEach(o=>{o.addEventListener("change",()=>{const s=o.dataset.whBool;s==="idempotencyKeyEnabled"?e.webhook.idempotencyKeyEnabled=o.checked:s==="signatureVerificationEnabled"?e.webhook.signatureVerificationEnabled=o.checked:s==="hasNonIdempotentSideEffect"&&(e.webhook.hasNonIdempotentSideEffect=o.checked),m()})});const c=t.querySelector('[data-wh-highlight="1"]');c==null||c.addEventListener("change",()=>{e.highlightJitter=c.value,m()}),t.querySelectorAll("[data-pick-jitter]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.pickJitter;!s||s==="none"||(e.highlightJitter=s,m())})}),t.querySelectorAll("[data-export-kind]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.exportKind;s&&(d=s,l="",m())})}),t.querySelectorAll("[data-export-action]").forEach(o=>{o.addEventListener("click",async()=>{const s=o.dataset.exportAction,n=V(d,e,k),g=J.find(R=>R.id===d)??J[0];if(s==="copy"){try{navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?(await navigator.clipboard.writeText(n),l=`Copied ${g.label} (${n.length} chars) to clipboard.`):l=`Clipboard API unavailable; select and copy ${g.label} manually.`}catch{l=`Clipboard permission denied; copy ${g.label} directly from preview.`}m()}else if(s==="download"){const w=`${F(e.serviceName,"streamloom")}-${g.extension}`,$=new Blob([n],{type:g.mime}),T=URL.createObjectURL($),E=document.createElement("a");E.href=T,E.download=w,document.body.appendChild(E),E.click(),E.remove(),URL.revokeObjectURL(T),l=`Downloaded ${w} (${n.length} bytes) offline.`,m()}})})};return m(),{getState:()=>structuredClone(e),getActiveTab:()=>i,setActiveTab:k=>{i=k,m()},selectPreset:k=>{e=z(k),m()},getComputed:()=>j(e)}}const Y=document.getElementById("app");Y&&ge(Y);
