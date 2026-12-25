import"./styles-Bc7XzCua.js";const D=(1n<<32n)-1n,L=(1n<<128n)-1n,Ce=/^(0|[1-9][0-9]{0,2})$/,Ae=/^[0-9a-fA-F]{1,4}$/,Ie=/^(0|[1-9][0-9]*)$/;function te(s){return s<=0n?0:s.toString(2).length}function xe(s,e){if(s===0n)return e;let t=0,r=s;for(;(r&1n)===0n&&t<e;)r>>=1n,t++;return t}function se(s,e){if(!Number.isInteger(s)||s<0||s>e)throw new Error(`Invalid prefix /${s} for ${e}-bit address`);if(s===0)return 0n;const t=BigInt(e-s);return(1n<<BigInt(s))-1n<<t}function T(s){const e=s.trim();if(!e)throw new Error("IPv4 address cannot be empty");const t=e.split(".");if(t.length!==4)throw new Error(`Invalid IPv4 address "${s}": expected 4 octets`);let r=0n;for(const l of t){if(!Ce.test(l))throw new Error(`Invalid IPv4 octet "${l}" in "${s}"`);const i=Number(l);if(i<0||i>255)throw new Error(`IPv4 octet ${i} out of range (0-255) in "${s}"`);r=r<<8n|BigInt(i)}return r}function E(s){if(s<0n||s>D)throw new Error(`IPv4 BigInt out of range: ${s.toString()}`);const e=Number(s>>24n&0xffn),t=Number(s>>16n&0xffn),r=Number(s>>8n&0xffn),l=Number(s&0xffn);return`${e}.${t}.${r}.${l}`}function N(s){let e=s.trim();if(!e)throw new Error("IPv6 address cannot be empty");if(e.includes("%"))throw new Error(`Zone identifiers are not valid in IPv6 CIDR "${s}"`);if(e.includes(":::"))throw new Error(`Invalid IPv6 address "${s}": triple colon ":::"`);if(e.includes(".")){const i=e.lastIndexOf(":");if(i===-1)throw new Error(`Invalid IPv6 address "${s}"`);const a=e.slice(i+1),f=T(a),p=Number(f>>16n&0xffffn).toString(16),n=Number(f&0xffffn).toString(16);e=`${e.slice(0,i+1)}${p}:${n}`}const t=e.split("::");if(t.length>2)throw new Error(`Invalid IPv6 address "${s}": multiple "::" compressions`);let r;if(t.length===2){const i=t[0]??"",a=t[1]??"";if(i.startsWith(":")||i.endsWith(":")||a.startsWith(":")||a.endsWith(":"))throw new Error(`Invalid IPv6 address "${s}": stray colon around "::"`);const f=i===""?[]:i.split(":"),p=a===""?[]:a.split(":"),n=8-(f.length+p.length);if(n<1)throw new Error(`Invalid IPv6 address "${s}": too many hextets with "::"`);r=[...f,...Array(n).fill("0"),...p]}else{if(e.startsWith(":")||e.endsWith(":"))throw new Error(`Invalid IPv6 address "${s}": leading or trailing single colon`);if(r=e.split(":"),r.length!==8)throw new Error(`Invalid IPv6 address "${s}": expected 8 hextets, got ${r.length}`)}let l=0n;for(const i of r){if(!Ae.test(i))throw new Error(`Invalid IPv6 hextet "${i}" in "${s}"`);l=l<<16n|BigInt(parseInt(i,16))}return l}function re(s){if(s<0n||s>L)throw new Error(`IPv6 BigInt out of range: ${s.toString()}`);const e=[];for(let t=7;t>=0;t--){const r=Number(s>>BigInt(t*16)&0xffffn);e.push(r.toString(16).padStart(4,"0"))}return e.join(":")}function j(s,e={}){if(s<0n||s>L)throw new Error(`IPv6 BigInt out of range: ${s.toString()}`);const t=[];for(let n=7;n>=0;n--)t.push(Number(s>>BigInt(n*16)&0xffffn));if(e.ipv4MappedNotation!==!1&&t[0]===0&&t[1]===0&&t[2]===0&&t[3]===0&&t[4]===0&&t[5]===65535)return`::ffff:${E(s&D)}`;let r=-1,l=0,i=-1,a=0;for(let n=0;n<8;n++)t[n]===0?(i===-1?(i=n,a=1):a++,a>l&&(r=i,l=a)):(i=-1,a=0);if(l<2)return t.map(n=>n.toString(16)).join(":");const f=t.slice(0,r).map(n=>n.toString(16)).join(":"),p=t.slice(r+l).map(n=>n.toString(16)).join(":");return`${f}::${p}`}function k(s,e){return e===4?E(s):j(s)}function q(s,e){if(e===4){const l=s.toString(2).padStart(32,"0");return`${l.slice(0,8)}.${l.slice(8,16)}.${l.slice(16,24)}.${l.slice(24,32)}`}const t=s.toString(2).padStart(128,"0"),r=[];for(let l=0;l<128;l+=16)r.push(t.slice(l,l+16));return r.join(":")}function B(s,e){return e===4?`0x${s.toString(16).padStart(8,"0")}`:`0x${s.toString(16).padStart(32,"0")}`}function I(s){return s.toString(10).replace(/\B(?=(\d{3})+(?!\d))/g,",")}function S(s,e){const[t,r]=s.split("/"),l=e===4?32:128,i=e===4?T(t??""):N(t??""),a=Number(r),f=se(a,l),p=e===4?D:L,n=i&f,y=n|p^f;return{start:n,end:y}}const Se=[{...S("0.0.0.0/8",4),info:{category:"unspecified",label:"Unspecified / This-Network",rfc:"RFC-1122"}},{...S("10.0.0.0/8",4),info:{category:"private",label:"Private Network",rfc:"RFC-1918"}},{...S("100.64.0.0/10",4),info:{category:"cgnat",label:"CGNAT / Shared Address Space",rfc:"RFC-6598"}},{...S("127.0.0.0/8",4),info:{category:"loopback",label:"Loopback",rfc:"RFC-1122"}},{...S("169.254.0.0/16",4),info:{category:"link-local",label:"Link-Local",rfc:"RFC-3927"}},{...S("172.16.0.0/12",4),info:{category:"private",label:"Private Network",rfc:"RFC-1918"}},{...S("192.0.2.0/24",4),info:{category:"documentation",label:"Documentation (TEST-NET-1)",rfc:"RFC-5737"}},{...S("192.168.0.0/16",4),info:{category:"private",label:"Private Network",rfc:"RFC-1918"}},{...S("198.18.0.0/15",4),info:{category:"benchmarking",label:"Benchmarking",rfc:"RFC-2544"}},{...S("198.51.100.0/24",4),info:{category:"documentation",label:"Documentation (TEST-NET-2)",rfc:"RFC-5737"}},{...S("203.0.113.0/24",4),info:{category:"documentation",label:"Documentation (TEST-NET-3)",rfc:"RFC-5737"}},{...S("224.0.0.0/4",4),info:{category:"multicast",label:"Multicast",rfc:"RFC-5771"}},{...S("255.255.255.255/32",4),info:{category:"broadcast",label:"Limited Broadcast",rfc:"RFC-919"}},{...S("240.0.0.0/4",4),info:{category:"reserved",label:"Reserved for Future Use",rfc:"RFC-1112"}}],Pe=[{...S("::/128",6),info:{category:"unspecified",label:"Unspecified",rfc:"RFC-4291"}},{...S("::1/128",6),info:{category:"loopback",label:"Loopback",rfc:"RFC-4291"}},{...S("::ffff:0:0/96",6),info:{category:"reserved",label:"IPv4-Mapped IPv6",rfc:"RFC-4291"}},{...S("64:ff9b::/96",6),info:{category:"reserved",label:"NAT64 Well-Known Prefix",rfc:"RFC-6052"}},{...S("100::/64",6),info:{category:"reserved",label:"Discard-Only Address Block",rfc:"RFC-6666"}},{...S("2001:db8::/32",6),info:{category:"documentation",label:"Documentation",rfc:"RFC-3849"}},{...S("fc00::/7",6),info:{category:"private",label:"Unique Local (Private)",rfc:"RFC-4193"}},{...S("fe80::/10",6),info:{category:"link-local",label:"Link-Local Unicast",rfc:"RFC-4291"}},{...S("ff00::/8",6),info:{category:"multicast",label:"Multicast",rfc:"RFC-4291"}},{...S("2000::/3",6),info:{category:"global",label:"Global Unicast",rfc:"RFC-4291"}}];function Re(s,e,t,r){if(r===0)return{category:"default",label:t===4?"Default Route (All IPv4)":"Default Route (All IPv6)",rfc:t===4?"RFC-4632":"RFC-4291"};const l=t===4?Se:Pe;for(const i of l)if(s>=i.start&&e<=i.end)return i.info;return t===4?{category:"global",label:"Global Unicast",rfc:"RFC-4632"}:{category:"reserved",label:"Reserved (IANA Unallocated)",rfc:"RFC-4291"}}function G(s){return s.trim().includes(":")?6:4}function R(s){const e=s.trim();if(!e)throw new Error("CIDR input cannot be empty");const t=e.split("/");if(t.length>2)throw new Error(`Invalid CIDR "${s}": multiple "/" characters`);const r=(t[0]??"").trim(),l=t.length===2?(t[1]??"").trim():null,i=G(r),a=i===4?32:128,f=i===4?D:L,p=i===4?T(r):N(r);let n;if(l===null)n=a;else{if(!Ie.test(l))throw new Error(`Invalid prefix length "/${l}" in "${s}"`);if(n=Number(l),n<0||n>a)throw new Error(`Prefix length /${n} out of range (0-${a}) for IPv${i}`)}const y=se(n,a),$=f^y,A=p&y,g=A|$,b=a-n,m=1n<<BigInt(b),v=p===A,d=i===4&&n===31,o=n===a,c=[];let h=null,w,C,x;i===4?n===32?(x=1n,w=A,C=A,h=null,c.push("Host route (/32): represents a single IPv4 host with no broadcast address.")):n===31?(x=2n,w=A,C=g,h=null,c.push("RFC-3021 Point-to-Point link (/31): both addresses are usable; no directed broadcast.")):(x=m-2n,w=A+1n,C=g-1n,h=E(g),n===0&&c.push("Default route (/0): matches the entire 32-bit IPv4 address space (4,294,967,296 addresses).")):(x=m,w=A,C=g,h=null,n===128?c.push("Host route (/128): represents a single IPv6 interface."):n===127?c.push("RFC-6164 Point-to-Point IPv6 router link (/127)."):n===64?c.push("Standard IPv6 LAN prefix (/64): supports SLAAC and holds 2^64 interface identifiers."):n===0&&c.push("Default route (::/0): matches the entire 128-bit IPv6 address space.")),v||c.push(`Host bits are set in "${e}"; normalized network CIDR is ${k(A,i)}/${n}.`);const P=k(p,i),M=i===4?P:re(p),F=k(A,i),be=i===4?F:re(A),ge=k(g,i),ye=i===4?E(y):j(y,{ipv4MappedNotation:!1}),$e=i===4?E($):j($,{ipv4MappedNotation:!1}),we=i===6&&n<=64?1n<<BigInt(64-n):null;return{input:e,version:i,bits:a,prefix:n,networkBits:n,hostBits:b,inputAddress:r,canonicalAddress:P,expandedAddress:M,canonicalCidr:`${F}/${n}`,networkAddress:F,networkExpanded:be,rangeEndAddress:ge,broadcastAddress:h,firstUsableAddress:k(w,i),lastUsableAddress:k(C,i),subnetMask:ye,wildcardMask:$e,totalAddresses:m,usableAddresses:x,slash64Subnets:we,isNetworkAddress:v,isRfc3021PointToPoint:d,isHostRoute:o,networkBigInt:A,rangeEndBigInt:g,inputBigInt:p,maskBigInt:y,wildcardBigInt:$,hexAddress:B(p,i),hexNetwork:B(A,i),hexMask:B(y,i),binaryAddress:q(p,i),binaryNetwork:q(A,i),binaryMask:q(y,i),scope:Re(A,g,i,n),notes:c}}function fe(s,e,t){if(s>e)return[];const r=t===4?32:128,l=t===4?D:L;if(s<0n||e>l)throw new Error(`Address range out of bounds for IPv${t}`);const i=[];let a=s;for(;a<=e;){const f=e-a+1n,p=xe(a,r),n=te(f)-1,y=Math.min(p,n),$=r-y;i.push(`${k(a,t)}/${$}`),a+=1n<<BigInt(y)}return i}function ke(s,e){const t=R(s),r=R(e);return t.version!==r.version?{relation:"version-mismatch",overlaps:!1,a:t,b:r,overlapCidr:null,explanation:`Cannot compare IPv${t.version} (${t.canonicalCidr}) with IPv${r.version} (${r.canonicalCidr}).`}:t.networkBigInt===r.networkBigInt&&t.rangeEndBigInt===r.rangeEndBigInt?{relation:"equal",overlaps:!0,a:t,b:r,overlapCidr:t.canonicalCidr,explanation:`${t.canonicalCidr} and ${r.canonicalCidr} denote the exact same network block.`}:t.networkBigInt<=r.networkBigInt&&t.rangeEndBigInt>=r.rangeEndBigInt?{relation:"a-contains-b",overlaps:!0,a:t,b:r,overlapCidr:r.canonicalCidr,explanation:`${t.canonicalCidr} completely contains ${r.canonicalCidr}.`}:r.networkBigInt<=t.networkBigInt&&r.rangeEndBigInt>=t.rangeEndBigInt?{relation:"b-contains-a",overlaps:!0,a:t,b:r,overlapCidr:t.canonicalCidr,explanation:`${r.canonicalCidr} completely contains ${t.canonicalCidr}.`}:{relation:"disjoint",overlaps:!1,a:t,b:r,overlapCidr:null,explanation:`${t.canonicalCidr} and ${r.canonicalCidr} are completely disjoint (no overlap).`}}function Ee(s){const e=s.map(h=>h.trim()).filter(h=>h.length>0);if(e.length===0)throw new Error("Provide at least one CIDR block to summarize");const t=e.map(h=>R(h)),r=t[0].version,l=r===4?32:128;for(const h of t)if(h.version!==r)throw new Error(`Mixed IPv4 and IPv6 blocks cannot be summarized together (${h.input})`);const i=t.map(h=>({start:h.networkBigInt,end:h.rangeEndBigInt})).sort((h,w)=>h.start!==w.start?h.start<w.start?-1:1:h.end!==w.end?h.end>w.end?-1:1:0),a=[];for(const h of i){const w=a[a.length-1];w?h.start<=w.end+1n?h.end>w.end&&(w.end=h.end):a.push({...h}):a.push({...h})}const f=[];let p=0n;for(const h of a)p+=h.end-h.start+1n,f.push(...fe(h.start,h.end,r));const n=a[0].start,y=a[a.length-1].end,$=n^y,A=te($),g=l-A,b=se(g,l),m=n&b,v=`${k(m,r)}/${g}`,d=R(v),o=d.totalAddresses-p,c=Number(p*10000n/d.totalAddresses)/100;return{version:r,inputCount:t.length,aggregatedCidrs:f,supernetCidr:v,supernetInfo:d,coveredAddresses:p,unusedInSupernet:o,supernetEfficiencyPct:c}}function oe(s){return s<=1n?0:te(s-1n)}function Te(s,e,t){if(s<=0n)throw new Error("Subnet host demand must be at least 1");const r=e===4?32:128;if(e===6){const i=oe(s);if(i>128)throw new Error(`Host count ${s.toString()} exceeds IPv6 address space`);return{hostBits:i,prefix:r-i,blockSize:1n<<BigInt(i)}}let l;if(t&&s===1n?l=0:t&&s===2n?l=1:l=oe(s+2n),l>32)throw new Error(`Host count ${s.toString()} exceeds 32-bit IPv4 address space`);return{hostBits:l,prefix:r-l,blockSize:1n<<BigInt(l)}}function _(s,e){return e===0n?0:Number(s*1000000n/e)/1e6}function H(s,e){return e===0n?0:Number(s*10000n/e)/100}function De(s,e,t={}){const r=R(s);if(e.length===0)throw new Error("Provide at least one subnet demand for VLSM allocation");const l=!!t.allowRfc3021,i=e.map((m,v)=>{const d=m.name.trim();if(!d)throw new Error(`Demand #${v+1} is missing a subnet name`);const o=m.hosts;let c;if(typeof o=="bigint")c=o;else{if(!Number.isFinite(o)||!Number.isInteger(o))throw new Error(`Demand "${d}" host count must be a whole integer`);c=BigInt(o)}if(c<=0n)throw new Error(`Demand "${d}" must request at least 1 host`);const h=m.allowPointToPoint??l,w=Te(c,r.version,h);return{originalIndex:v,name:d,requestedHosts:c,...w}});i.sort((m,v)=>m.blockSize!==v.blockSize?m.blockSize>v.blockSize?-1:1:m.requestedHosts!==v.requestedHosts?m.requestedHosts>v.requestedHosts?-1:1:m.originalIndex-v.originalIndex);const a=i.reduce((m,v)=>m+v.blockSize,0n),f=i.reduce((m,v)=>m+v.requestedHosts,0n);if(a>r.totalAddresses){const m=a-r.totalAddresses;return{ok:!1,overflow:!0,error:`VLSM overflow: requested blocks require ${I(a)} addresses, exceeding parent ${r.canonicalCidr} capacity of ${I(r.totalAddresses)} by ${I(m)} addresses.`,version:r.version,parent:r,allocations:[],freeBlocks:[],totalParentAddresses:r.totalAddresses,requiredAddresses:a,allocatedAddresses:0n,unallocatedAddresses:r.totalAddresses,deficitAddresses:m,allocationPct:0,requestedHostsTotal:f,usableAllocatedTotal:0n,hostEfficiencyPct:0,fragmentationCount:0}}let p=r.networkBigInt;const n=[];let y=0n;for(let m=0;m<i.length;m++){const v=i[m],d=p%v.blockSize;d!==0n&&(p+=v.blockSize-d);const o=p+v.blockSize-1n;if(o>r.rangeEndBigInt){const C=o-r.rangeEndBigInt;return{ok:!1,overflow:!0,error:`VLSM overflow allocating "${v.name}" (/${v.prefix}) inside ${r.canonicalCidr}.`,version:r.version,parent:r,allocations:[],freeBlocks:[],totalParentAddresses:r.totalAddresses,requiredAddresses:a,allocatedAddresses:0n,unallocatedAddresses:r.totalAddresses,deficitAddresses:C,allocationPct:0,requestedHostsTotal:f,usableAllocatedTotal:0n,hostEfficiencyPct:0,fragmentationCount:0}}const c=`${k(p,r.version)}/${v.prefix}`,h=R(c);y+=h.usableAddresses;const w=h.networkBigInt-r.networkBigInt;n.push({index:m+1,name:v.name,requestedHosts:v.requestedHosts,cidr:h.canonicalCidr,prefix:h.prefix,networkAddress:h.networkAddress,broadcastAddress:h.broadcastAddress,firstUsableAddress:h.firstUsableAddress,lastUsableAddress:h.lastUsableAddress,rangeEndAddress:h.rangeEndAddress,totalAddresses:h.totalAddresses,usableAddresses:h.usableAddresses,wastedUsableHosts:h.usableAddresses-v.requestedHosts,utilizationPct:H(v.requestedHosts,h.usableAddresses),networkBigInt:h.networkBigInt,rangeEndBigInt:h.rangeEndBigInt,startRatio:_(w,r.totalAddresses),widthRatio:_(h.totalAddresses,r.totalAddresses)}),p=o+1n}const A=(p<=r.rangeEndBigInt?fe(p,r.rangeEndBigInt,r.version):[]).map(m=>{const v=R(m),d=v.networkBigInt-r.networkBigInt;return{cidr:v.canonicalCidr,prefix:v.prefix,networkAddress:v.networkAddress,rangeEndAddress:v.rangeEndAddress,totalAddresses:v.totalAddresses,networkBigInt:v.networkBigInt,rangeEndBigInt:v.rangeEndBigInt,startRatio:_(d,r.totalAddresses),widthRatio:_(v.totalAddresses,r.totalAddresses)}}),g=a,b=r.totalAddresses-g;return{ok:!0,overflow:!1,error:null,version:r.version,parent:r,allocations:n,freeBlocks:A,totalParentAddresses:r.totalAddresses,requiredAddresses:a,allocatedAddresses:g,unallocatedAddresses:b,deficitAddresses:0n,allocationPct:H(g,r.totalAddresses),requestedHostsTotal:f,usableAllocatedTotal:y,hostEfficiencyPct:H(f,y),fragmentationCount:A.length}}function ie(s,e,t){let r=s.toLowerCase().replace(/[^a-z0-9]+/g,t).replace(new RegExp(`^${t}+|${t}+$`,"g"),"");(!r||/^[0-9]/.test(r))&&(r=`subnet${t}${r||"block"}`);let l=r,i=2;for(;e.has(l);)l=`${r}${t}${i}`,i++;return e.add(l),l}function Le(s,e){if(!s.ok)return`# Cannot export Terraform HCL: ${s.error??"VLSM plan failed"}`;const t=[`# Generated by NetLoom Studio v1.0.0 — VLSM Subnet Plan (${s.parent.canonicalCidr})`,`# Allocated: ${I(s.allocatedAddresses)} / ${I(s.totalParentAddresses)} addresses (${s.allocationPct.toFixed(2)}%)`,""],r=new Set;if(e==="aws"){t.push('variable "vpc_id" {',"  type        = string",'  description = "Target AWS VPC ID"',"}","");for(const l of s.allocations){const i=ie(l.name,r,"_"),a=l.name.replace(/"/g,'\\"'),f=s.version===4?"cidr_block":"ipv6_cidr_block";t.push(`resource "aws_subnet" "${i}" {`,"  vpc_id     = var.vpc_id",`  ${f} = "${l.cidr}"`,"","  tags = {",`    Name       = "${a}"`,'    ManagedBy  = "NetLoom Studio"',`    HostDemand = "${l.requestedHosts.toString()}"`,"  }","}","")}}else{t.push('variable "network_id" {',"  type        = string",'  description = "Target GCP VPC network self-link or name"',"}","",'variable "region" {',"  type        = string",'  description = "Target GCP region"',"}","");for(const l of s.allocations){const i=ie(l.name,r,"_"),a=i.replace(/_/g,"-");t.push(`resource "google_compute_subnetwork" "${i}" {`,`  name          = "${a}"`,`  ip_cidr_range = "${l.cidr}"`,"  region        = var.region","  network       = var.network_id","}","")}}return t.join(`
`).trimEnd()+`
`}function Me(s){if(!s.ok)return`# VLSM Plan Error

${s.error??"Allocation failed."}
`;const e=[`# VLSM Subnet Allocation Plan — \`${s.parent.canonicalCidr}\``,"",`- **Parent Block**: \`${s.parent.canonicalCidr}\` (${I(s.totalParentAddresses)} addresses)`,`- **Allocated Space**: ${I(s.allocatedAddresses)} addresses (${s.allocationPct.toFixed(2)}%)`,`- **Host Efficiency**: ${I(s.requestedHostsTotal)} requested / ${I(s.usableAllocatedTotal)} usable (${s.hostEfficiencyPct.toFixed(2)}%)`,`- **Unallocated Free Space**: ${I(s.unallocatedAddresses)} addresses across ${s.fragmentationCount} CIDR block(s)`,"","## Allocated Subnets","","| # | Subnet Name | CIDR | Network | First Usable | Last Usable | Broadcast | Requested | Usable | Utilization |","|---:|---|---|---|---|---|---|---:|---:|---:|"];for(const t of s.allocations)e.push(`| ${t.index} | ${t.name.replace(/\|/g,"\\|")} | \`${t.cidr}\` | \`${t.networkAddress}\` | \`${t.firstUsableAddress}\` | \`${t.lastUsableAddress}\` | ${t.broadcastAddress?`\`${t.broadcastAddress}\``:"N/A"} | ${I(t.requestedHosts)} | ${I(t.usableAddresses)} | ${t.utilizationPct.toFixed(2)}% |`);if(e.push("","## Unallocated Free Space"),s.freeBlocks.length===0)e.push("","_100% of parent address space is allocated; no free blocks remain._");else{e.push("","| CIDR | Network | Range End | Addresses |","|---|---|---|---:|");for(const t of s.freeBlocks)e.push(`| \`${t.cidr}\` | \`${t.networkAddress}\` | \`${t.rangeEndAddress}\` | ${I(t.totalAddresses)} |`)}return e.join(`
`)+`
`}const _e=(1n<<32n)-1n,me=(1n<<128n)-1n,Ne=[{port:22,service:"SSH",severity:"critical"},{port:23,service:"Telnet",severity:"critical"},{port:445,service:"SMB",severity:"critical"},{port:3306,service:"MySQL",severity:"critical"},{port:3389,service:"RDP",severity:"critical"},{port:5432,service:"PostgreSQL",severity:"critical"},{port:6379,service:"Redis",severity:"critical"},{port:27017,service:"MongoDB",severity:"critical"}];function ae(s){const e=s.trim().toLowerCase();if(!e||e==="any"||e==="*")return[{start:0,end:65535}];const t=e.split(",").map(i=>i.trim()).filter(i=>i.length>0);if(t.length===0)throw new Error(`Invalid port specification "${s}"`);const r=[];for(const i of t){if(i==="any"||i==="*")return[{start:0,end:65535}];if(i.includes("-")){const a=i.split("-");if(a.length!==2)throw new Error(`Invalid port range "${i}" in "${s}"`);const f=U(a[0].trim(),s),p=U(a[1].trim(),s);if(f>p)throw new Error(`Port range start (${f}) exceeds end (${p}) in "${s}"`);r.push({start:f,end:p})}else{const a=U(i,s);r.push({start:a,end:a})}}r.sort((i,a)=>i.start-a.start||i.end-a.end);const l=[];for(const i of r){const a=l[l.length-1];!a||i.start>a.end+1?l.push({...i}):i.end>a.end&&(a.end=i.end)}return l}function U(s,e){if(!/^(0|[1-9][0-9]*)$/.test(s))throw new Error(`Invalid port number "${s}" in "${e}"`);const t=Number(s);if(t<0||t>65535)throw new Error(`Port ${t} out of range (0-65535) in "${e}"`);return t}function ne(s){const e=s.trim().toLowerCase();if(!e||e==="any"||e==="*")return{isAny:!0,isWorldOpen:!0,version:"any",start:0n,end:me};const t=R(e);return{isAny:!1,isWorldOpen:t.prefix===0,version:t.version,start:t.networkBigInt,end:t.rangeEndBigInt}}function ve(s){return s.map((e,t)=>({ruleIndex:t+1,rule:e,enabled:e.enabled!==!1,src:ne(e.srcCidr),dst:ne(e.dstCidr),srcPorts:ae(e.srcPort),dstPorts:ae(e.dstPort)}))}function le(s,e,t){return t.isAny?!0:t.version!==e?!1:s>=t.start&&s<=t.end}function X(s,e){for(const t of e)if(s>=t.start&&s<=t.end)return!0;return!1}function he(s,e){return s==="any"||s===e}function Y(s,e){return s.isAny?!0:e.isAny||s.version!==e.version?!1:s.start<=e.start&&s.end>=e.end}function O(s,e){for(const t of e){let r=t.start;for(const l of s)if(!(l.end<r)){if(l.start>r)return!1;if(r=l.end+1,r>t.end)break}if(r<=t.end)return!1}return!0}function Oe(s,e){const t=[];for(const r of s){if(e.end<r.start||e.start>r.end){t.push(r);continue}e.start>r.start&&t.push({start:r.start,end:e.start-1n}),e.end<r.end&&t.push({start:e.end+1n,end:r.end})}return t}function Fe(s,e){return!he(s.rule.protocol,e.rule.protocol)||!Y(s.src,e.src)||!Y(s.dst,e.dst)?!1:e.rule.protocol==="icmp"?!0:O(s.srcPorts,e.srcPorts)&&O(s.dstPorts,e.dstPorts)}function qe(s,e){if(e.src.isAny)return null;const t=s.filter(i=>!(!he(i.rule.protocol,e.rule.protocol)||!Y(i.dst,e.dst)||e.rule.protocol!=="icmp"&&(!O(i.srcPorts,e.srcPorts)||!O(i.dstPorts,e.dstPorts))||!i.src.isAny&&i.src.version!==e.src.version));if(t.length<2)return null;let r=[{start:e.src.start,end:e.src.end}];const l=[];for(const i of t){const a=i.src.isAny?{start:0n,end:e.src.version===4?_e:me}:{start:i.src.start,end:i.src.end},f=Oe(r,a);if((f.length!==r.length||JSON.stringify(f.map(p=>[p.start.toString(),p.end.toString()]))!==JSON.stringify(r.map(p=>[p.start.toString(),p.end.toString()])))&&(l.push(i),r=f),r.length===0)return l}return null}function Be(s,e,t="deny"){const r=G(e.srcIp),l=G(e.dstIp);if(r!==l)throw new Error(`Packet source (IPv${r}) and destination (IPv${l}) must use the same IP version`);const i=r===4?T(e.srcIp):N(e.srcIp),a=l===4?T(e.dstIp):N(e.dstIp);if(e.protocol!=="icmp"){if(!Number.isInteger(e.srcPort)||e.srcPort<0||e.srcPort>65535)throw new Error(`Invalid packet source port: ${e.srcPort}`);if(!Number.isInteger(e.dstPort)||e.dstPort<0||e.dstPort>65535)throw new Error(`Invalid packet destination port: ${e.dstPort}`)}const f=ve(s),p=[];for(const n of f){const y=n.rule.name?.trim()||n.rule.id;if(!n.enabled){p.push({ruleIndex:n.ruleIndex,ruleId:n.rule.id,ruleName:y,action:n.rule.action,skippedDisabled:!0,protocolMatch:!1,srcIpMatch:!1,srcPortMatch:!1,dstIpMatch:!1,dstPortMatch:!1,matched:!1,reason:"Rule disabled (skipped)"});continue}const $=n.rule.protocol==="any"||n.rule.protocol===e.protocol,A=le(i,r,n.src),g=le(a,l,n.dst),b=e.protocol==="icmp"?!0:X(e.srcPort,n.srcPorts),m=e.protocol==="icmp"?!0:X(e.dstPort,n.dstPorts),v=$&&A&&g&&b&&m,d=[];if($||d.push("protocol"),A||d.push("srcIp"),b||d.push("srcPort"),g||d.push("dstIp"),m||d.push("dstPort"),p.push({ruleIndex:n.ruleIndex,ruleId:n.rule.id,ruleName:y,action:n.rule.action,skippedDisabled:!1,protocolMatch:$,srcIpMatch:A,srcPortMatch:b,dstIpMatch:g,dstPortMatch:m,matched:v,reason:v?`Matched Rule #${n.ruleIndex} (${n.rule.action.toUpperCase()})`:`No match (${d.join(", ")})`}),v)return{packet:e,decision:n.rule.action,matchedRule:n.rule,matchedRuleIndex:n.ruleIndex,implicitDefault:!1,defaultAction:t,trace:p}}return{packet:e,decision:t,matchedRule:null,matchedRuleIndex:null,implicitDefault:!0,defaultAction:t,trace:p}}function He(s){const t=ve(s).filter(a=>a.enabled),r=[],l=new Set,i=new Set;for(let a=0;a<t.length;a++){const f=t[a],p=t.slice(0,a);let n=null;for(const $ of p)if(Fe($,f)){n=$;break}if(n){l.add(f.rule.id);const $=n.rule.action!==f.rule.action;r.push({type:$?"shadowed-conflict":"shadowed-redundant",severity:$?"error":"warning",ruleIndex:f.ruleIndex,ruleId:f.rule.id,shadowedByRuleIndices:[n.ruleIndex],shadowedByRuleIds:[n.rule.id],message:$?`Rule #${f.ruleIndex} (${f.rule.id}, ${f.rule.action.toUpperCase()}) is unreachable — completely shadowed by conflicting Rule #${n.ruleIndex} (${n.rule.id}, ${n.rule.action.toUpperCase()}).`:`Rule #${f.ruleIndex} (${f.rule.id}) is redundant — completely shadowed by earlier Rule #${n.ruleIndex} (${n.rule.id}) with the same ${f.rule.action.toUpperCase()} action.`,remediation:$?`Move Rule #${f.ruleIndex} above Rule #${n.ruleIndex} if this exception is intended, or remove it.`:`Remove redundant Rule #${f.ruleIndex} to simplify the ACL.`});continue}const y=qe(p,f);if(y){l.add(f.rule.id);const $=y.some(b=>b.rule.action!==f.rule.action),A=y.map(b=>b.ruleIndex),g=y.map(b=>b.rule.id);r.push({type:$?"shadowed-conflict":"shadowed-redundant",severity:$?"error":"warning",ruleIndex:f.ruleIndex,ruleId:f.rule.id,shadowedByRuleIndices:A,shadowedByRuleIds:g,message:`Rule #${f.ruleIndex} (${f.rule.id}) is unreachable — its source CIDR is completely covered by the union of earlier rules #${A.join(", #")}.`,remediation:`Reorder Rule #${f.ruleIndex} above rules #${A.join(", #")} or remove the dead rule.`})}}for(const a of t){if(a.rule.action!=="allow"||!a.src.isWorldOpen)continue;const f=a.rule.protocol==="tcp"||a.rule.protocol==="udp"||a.rule.protocol==="any",p=a.dstPorts.length===1&&a.dstPorts[0].start===0&&a.dstPorts[0].end===65535;if(a.rule.protocol==="any"&&a.dst.isWorldOpen&&p&&(i.add(a.rule.id),r.push({type:"overly-permissive-wildcard",severity:"critical",ruleIndex:a.ruleIndex,ruleId:a.rule.id,message:`Rule #${a.ruleIndex} (${a.rule.id}) allows ANY protocol and ALL ports from ${a.rule.srcCidr} to ${a.rule.dstCidr}.`,remediation:"Restrict source CIDR, destination CIDR, protocol, and explicit destination ports."})),f){const n=Ne.filter(y=>X(y.port,a.dstPorts)).map(y=>({port:y.port,service:y.service}));if(n.length>0){i.add(a.rule.id);const y=n.map($=>`${$.port} (${$.service})`).join(", ");r.push({type:"risky-open-port",severity:"critical",ruleIndex:a.ruleIndex,ruleId:a.rule.id,exposedPorts:n,message:`Rule #${a.ruleIndex} (${a.rule.id}) exposes high-risk port(s) ${y} from open source "${a.rule.srcCidr}".`,remediation:`Restrict "${a.rule.srcCidr}" to a trusted management CIDR, bastion subnet, or VPN range instead of world-open ingress.`})}}}return{totalRules:s.length,enabledRules:t.length,shadowedRuleIds:Array.from(l),riskyRuleIds:Array.from(i),findings:r}}const z=new Set(["GET","HEAD","POST"]),ce=new Set(["accept","accept-language","content-language","content-type","range"]),V=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ue(s){const e=[],t=s.requestOrigin.trim(),r=(s.requestMethod.trim()||"GET").toUpperCase(),l=s.requestHeaders.map(C=>C.trim()).filter(C=>C.length>0),i=s.responseHeaders,a=i.accessControlAllowOrigin?.trim()??"",f=i.accessControlAllowMethods?.trim()??"",p=i.accessControlAllowHeaders?.trim()??"",n=i.accessControlAllowCredentials?.trim()??"",y=i.accessControlMaxAge?.trim()??"",$=i.vary?.trim()??"",A=[];z.has(r)||A.push(`Method ${r} is not CORS-safelisted (GET/HEAD/POST).`);const g=[];for(const C of l){const x=C.toLowerCase();if(!ce.has(x))g.push(C);else if(x==="content-type"&&s.requestContentType){const P=s.requestContentType.split(";")[0].trim().toLowerCase();P&&!V.has(P)&&g.push(`Content-Type: ${P}`)}}if(s.requestContentType){const C=s.requestContentType.split(";")[0].trim().toLowerCase(),x=l.some(P=>P.toLowerCase()==="content-type");C&&!V.has(C)&&!x&&g.push(`Content-Type: ${C}`)}g.length>0&&A.push(`Non-safelisted header(s): ${g.join(", ")}.`);const b=A.length>0;let m=!0;t||(e.push({code:"CORS_MISSING_REQUEST_ORIGIN",severity:"error",message:"Request Origin header is empty.",remediation:"Provide an origin such as https://app.example.com."}),m=!1);const v=n==="true";a?(a.includes(",")&&(m=!1,e.push({code:"CORS_MULTIPLE_ACAO",severity:"error",message:`Access-Control-Allow-Origin contains multiple comma-separated values ("${a}"), which violates the Fetch specification.`,remediation:"Echo a single validated origin per response and include Vary: Origin."})),a!=="*"&&a.endsWith("/")&&(m=!1,e.push({code:"CORS_TRAILING_SLASH_ACAO",severity:"error",message:`Access-Control-Allow-Origin ("${a}") has a trailing slash; origins never include a path or trailing "/".`,remediation:`Remove the trailing slash: "${a.replace(/\/+$/,"")}".`})),a==="null"&&e.push({code:"CORS_NULL_ORIGIN",severity:"warning",message:"Access-Control-Allow-Origin: null is dangerous — sandboxed iframes and local files can forge Origin: null.",remediation:'Use an explicit allowlisted https:// origin instead of "null".'}),a==="*"&&(v||s.withCredentials)?(m=!1,e.push({code:"CORS_CREDENTIAL_WILDCARD",severity:"error",message:'Fatal Fetch spec violation: Access-Control-Allow-Origin "*" CANNOT be combined with Access-Control-Allow-Credentials: true (or credentialed requests).',remediation:"Echo the validated request Origin explicitly (e.g., https://app.example.com) and add Vary: Origin."})):a!=="*"&&t&&a!==t&&(m=!1,e.push({code:"CORS_ORIGIN_MISMATCH",severity:"error",message:`Origin mismatch: request Origin "${t}" does not exactly match Access-Control-Allow-Origin "${a}".`,remediation:"Verify scheme (http vs https), hostname, and explicit port match byte-for-byte."})),a!=="*"&&a!=="null"&&($.split(",").map(x=>x.trim().toLowerCase()).filter(x=>x.length>0).includes("origin")||e.push({code:"CORS_MISSING_VARY_ORIGIN",severity:"warning",message:'Specific Access-Control-Allow-Origin returned without "Vary: Origin" — shared caches/CDNs may serve wrong CORS headers.',remediation:'Add "Vary: Origin" to all dynamic CORS responses.'}))):(m=!1,e.push({code:"CORS_MISSING_ACAO",severity:"error",message:"Missing Access-Control-Allow-Origin response header — browser will block cross-origin access.",remediation:`Return Access-Control-Allow-Origin: ${t||"https://app.example.com"} (or * for non-credentialed public APIs).`})),n&&n!=="true"&&(e.push({code:"CORS_INVALID_ACAC_VALUE",severity:"error",message:`Access-Control-Allow-Credentials must be exact lowercase "true" when present (got "${n}").`,remediation:'Either emit exact "Access-Control-Allow-Credentials: true" or omit the header completely.'}),s.withCredentials&&(m=!1)),s.withCredentials&&!v&&(m=!1,e.push({code:"CORS_MISSING_ACAC",severity:"error",message:"Credentialed request (cookies/Authorization) rejected: Access-Control-Allow-Credentials: true is missing.",remediation:"Return Access-Control-Allow-Credentials: true alongside an explicit non-wildcard Access-Control-Allow-Origin."})),s.withCredentials&&t.toLowerCase().startsWith("http://")&&!t.toLowerCase().startsWith("http://localhost")&&e.push({code:"CORS_INSECURE_CREDENTIAL_ORIGIN",severity:"warning",message:`Credentialed CORS over cleartext HTTP origin ("${t}") exposes session tokens in transit.`,remediation:"Enforce HTTPS for credentialed cross-origin requests."});const d=f.split(",").map(C=>C.trim().toUpperCase()).filter(C=>C.length>0),o=p.split(",").map(C=>C.trim().toLowerCase()).filter(C=>C.length>0);if(v&&d.includes("*")&&(e.push({code:"CORS_CREDENTIAL_WILDCARD_METHODS",severity:"error",message:'Access-Control-Allow-Methods: "*" does not act as a wildcard when Access-Control-Allow-Credentials: true.',remediation:"List allowed methods explicitly (e.g., GET, POST, PUT, DELETE)."}),b&&!z.has(r)&&(m=!1)),v&&o.includes("*")&&(e.push({code:"CORS_CREDENTIAL_WILDCARD_HEADERS",severity:"error",message:'Access-Control-Allow-Headers: "*" does not act as a wildcard when Access-Control-Allow-Credentials: true.',remediation:"List allowed request headers explicitly (e.g., Content-Type, Authorization, X-Requested-With)."}),g.length>0&&(m=!1)),b){z.has(r)||!(!v&&!s.withCredentials&&d.includes("*"))&&!d.includes(r)&&(m=!1,e.push({code:"CORS_METHOD_NOT_ALLOWED",severity:"error",message:`Preflight failed: method "${r}" is not listed in Access-Control-Allow-Methods ("${f||"missing"}").`,remediation:`Include "${r}" in Access-Control-Allow-Methods.`}));const C=!v&&!s.withCredentials&&o.includes("*");for(const x of l){const P=x.toLowerCase();if(P==="content-type"){const M=(s.requestContentType??"").split(";")[0].trim().toLowerCase();if(!M||V.has(M))continue}else if(ce.has(P))continue;P==="authorization"&&!o.includes("authorization")?(m=!1,e.push({code:"CORS_AUTHORIZATION_NOT_EXPLICIT",severity:"error",message:'Header "Authorization" is never covered by Access-Control-Allow-Headers: "*" per Fetch spec — it must be explicitly listed.',remediation:'Explicitly include "Authorization" in Access-Control-Allow-Headers.'})):!C&&!o.includes(P)&&(m=!1,e.push({code:"CORS_HEADER_NOT_ALLOWED",severity:"error",message:`Preflight failed: request header "${x}" is not listed in Access-Control-Allow-Headers ("${p||"missing"}").`,remediation:`Include "${x}" in Access-Control-Allow-Headers.`}))}}if(y)if(!/^-?[0-9]+$/.test(y))e.push({code:"CORS_INVALID_MAX_AGE",severity:"warning",message:`Access-Control-Max-Age ("${y}") is not a valid integer number of seconds.`,remediation:"Use an integer such as 600 or 7200."});else{const C=Number(y);C<0?e.push({code:"CORS_NEGATIVE_MAX_AGE",severity:"info",message:`Access-Control-Max-Age: ${C} disables preflight caching.`}):C>86400&&e.push({code:"CORS_EXCESSIVE_MAX_AGE",severity:"info",message:`Access-Control-Max-Age (${C}s) exceeds browser caps (Chromium caps at 7200s, Firefox at 86400s).`})}e.length===0&&e.push({code:"CORS_OK",severity:"info",message:b?"Preflight and CORS response headers pass Fetch specification checks.":"Simple CORS request headers pass Fetch specification checks."});const c=e.filter(C=>C.severity==="error").length,h=e.filter(C=>C.severity==="warning").length,w=Math.max(0,100-c*35-h*12);return{preflightRequired:b,preflightReasons:A,browserAllowed:m,score:w,diagnostics:e,summary:m?`Browser ALLOWS ${r} from ${t||"(unspecified)"}${b?" (after preflight)":" (simple request)"}.`:`Browser BLOCKS ${r} from ${t||"(unspecified)"} (${c} error${c===1?"":"s"}).`}}const ze=new Set(["include","a","mx","ptr","exists","redirect"]);function Ve(s){const e=s.trim().replace(/^"(.*)"$/,"$1").trim(),t=[],r=[],l=[];if(!e)return t.push({code:"SPF_EMPTY",severity:"error",message:"SPF record is empty.",remediation:'Start the TXT record with "v=spf1" followed by authorized mechanisms and "-all" or "~all".'}),{valid:!1,dnsLookupCount:0,maxLookups:10,lookupBreakdown:l,allPolicy:null,tokens:r,diagnostics:t};e.length>255&&t.push({code:"SPF_LONG_TXT",severity:"warning",message:`SPF record is ${e.length} characters (>255); DNS requires splitting into multiple quoted TXT strings.`,remediation:"Split the TXT record into quoted chunks of <=255 bytes or consolidate IP blocks."});const i=e.split(/\s+/).filter(g=>g.length>0),a=i[0]??"";a.toLowerCase()!=="v=spf1"?t.push({code:"SPF_MISSING_VERSION",severity:"error",message:`SPF record must begin with "v=spf1" (found "${a}").`,remediation:'Prefix the record with exact "v=spf1".'}):a!=="v=spf1"&&t.push({code:"SPF_VERSION_CASE",severity:"info",message:`Version tag "${a}" uses non-standard casing; prefer lowercase "v=spf1".`});let f=null,p=-1,n=0,y=0;for(let g=1;g<i.length;g++){const b=i[g];p!==-1&&t.push({code:"SPF_UNREACHABLE_AFTER_ALL",severity:"warning",message:`Token "${b}" appears after "${i[p]}" and will never be evaluated.`,remediation:'Place the "all" mechanism at the very end of the SPF record.'});const m=b.indexOf("=");if(m>0&&!b.startsWith("+")&&!b.startsWith("-")&&!b.startsWith("~")&&!b.startsWith("?")){const C=b.slice(0,m).toLowerCase(),x=b.slice(m+1);if(C==="redirect"){n++,n>1&&t.push({code:"SPF_DUPLICATE_REDIRECT",severity:"error",message:'Multiple "redirect=" modifiers are forbidden by RFC-7208.'}),x||t.push({code:"SPF_EMPTY_REDIRECT",severity:"error",message:'Modifier "redirect=" is missing a target domain.'}),r.push({raw:b,qualifier:null,mechanism:"redirect",value:x||null,countsAsLookup:!0}),l.push({token:b,mechanism:"redirect"});continue}if(C==="exp"){y++,y>1&&t.push({code:"SPF_DUPLICATE_EXP",severity:"error",message:'Multiple "exp=" modifiers are forbidden by RFC-7208.'}),r.push({raw:b,qualifier:null,mechanism:"exp",value:x||null,countsAsLookup:!1});continue}t.push({code:"SPF_UNKNOWN_MODIFIER",severity:"warning",message:`Unknown SPF modifier "${b}".`}),r.push({raw:b,qualifier:null,mechanism:C,value:x,countsAsLookup:!1});continue}let v="+",d=b;(b[0]==="+"||b[0]==="-"||b[0]==="~"||b[0]==="?")&&(v=b[0],d=b.slice(1));const o=/^([a-zA-Z0-9]+)(?::(.*))?$/.exec(d);let c="",h=null;if(o)c=o[1].toLowerCase(),h=o[2]??null;else if(/^(a|mx)\//i.test(d)){const C=d.indexOf("/");c=d.slice(0,C).toLowerCase(),h=d.slice(C)}else{t.push({code:"SPF_SYNTAX_ERROR",severity:"error",message:`Unrecognized SPF token syntax: "${b}".`}),r.push({raw:b,qualifier:v,mechanism:d.toLowerCase(),value:null,countsAsLookup:!1});continue}const w=ze.has(c);if(c==="all")h!==null&&t.push({code:"SPF_ALL_WITH_ARGUMENT",severity:"error",message:`Mechanism "all" does not accept an argument ("${b}").`}),p===-1&&(p=g,f=`${v}all`),v==="+"?t.push({code:"SPF_PERMISSIVE_PLUS_ALL",severity:"error",message:`CRITICAL: "${b}" (${v}all) authorizes EVERY IP address on the internet to send mail as your domain!`,remediation:'Replace "+all" (or bare "all") with "-all" (hardfail) or "~all" (softfail).'}):v==="?"&&t.push({code:"SPF_NEUTRAL_ALL",severity:"warning",message:'"?all" (neutral) provides no spoofing enforcement.',remediation:'Transition to "~all" or "-all" once all legitimate senders are listed.'});else if(c==="ip4"||c==="ip6")if(!h)t.push({code:"SPF_MISSING_IP_VALUE",severity:"error",message:`Mechanism "${b}" is missing an IP/CIDR value.`});else try{const C=R(h);(c==="ip4"&&C.version!==4||c==="ip6"&&C.version!==6)&&t.push({code:"SPF_IP_VERSION_MISMATCH",severity:"error",message:`Mechanism "${b}" expects IPv${c==="ip4"?4:6} but received IPv${C.version}.`})}catch(C){t.push({code:"SPF_INVALID_CIDR",severity:"error",message:`Invalid CIDR in "${b}": ${C.message}`})}else c==="include"||c==="exists"?h||t.push({code:"SPF_MISSING_DOMAIN",severity:"error",message:`Mechanism "${b}" requires a domain argument (e.g., ${c}:_spf.example.com).`}):c==="ptr"?t.push({code:"SPF_DEPRECATED_PTR",severity:"warning",message:'Mechanism "ptr" is deprecated by RFC-7208 Section 5.5 due to slow and unreliable reverse DNS lookups.',remediation:'Replace "ptr" with explicit ip4:, ip6:, a, or include: mechanisms.'}):c!=="a"&&c!=="mx"&&t.push({code:"SPF_UNKNOWN_MECHANISM",severity:"error",message:`Unknown SPF mechanism "${c}" in "${b}".`});r.push({raw:b,qualifier:v,mechanism:c,value:h,countsAsLookup:w}),w&&l.push({token:b,mechanism:c})}const $=l.length;$>10?t.push({code:"SPF_LOOKUP_LIMIT_EXCEEDED",severity:"error",message:`RFC-7208 PermError: SPF record triggers ${$} DNS lookups, exceeding the hard maximum of 10.`,remediation:"Flatten static includes into ip4:/ip6: ranges or remove unused include/mx/a mechanisms."}):$>=8&&t.push({code:"SPF_LOOKUP_NEAR_LIMIT",severity:"warning",message:`High DNS lookup budget (${$}/10): nested includes may push evaluation over the RFC-7208 limit of 10.`,remediation:"Audit nested include: targets to guarantee total recursive lookups stay <= 10."}),f===null&&n===0&&a.toLowerCase()==="v=spf1"&&t.push({code:"SPF_MISSING_ALL",severity:"warning",message:'SPF record has neither an "all" mechanism nor a "redirect=" modifier (defaults to neutral "?all").',remediation:'Append "-all" or "~all" at the end of the record.'}),f!==null&&n>0&&t.push({code:"SPF_REDIRECT_IGNORED_WITH_ALL",severity:"warning",message:'"redirect=" modifier is ignored when an "all" mechanism is present.'});const A=t.some(g=>g.severity==="error");return t.length===0&&t.push({code:"SPF_OK",severity:"info",message:`Valid SPF record using ${$}/10 DNS lookups with "${f??"redirect"}" policy.`}),{valid:!A,dnsLookupCount:$,maxLookups:10,lookupBreakdown:l,allPolicy:f,tokens:r,diagnostics:t}}const We=new Set(["v","p","sp","rua","ruf","pct","adkim","aspf","fo","rf","ri"]),de=new Set(["none","quarantine","reject"]);function je(s){const e=s.trim().replace(/^"(.*)"$/,"$1").trim(),t=[],r={};if(!e)return t.push({code:"DMARC_EMPTY",severity:"error",message:"DMARC record is empty.",remediation:'Start with "v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com".'}),{valid:!1,policy:null,subdomainPolicy:null,pct:100,rua:[],ruf:[],adkim:"r",aspf:"r",tags:r,diagnostics:t};const l=e.split(";").map(m=>m.trim()).filter(m=>m.length>0);let i="";for(let m=0;m<l.length;m++){const v=l[m],d=v.indexOf("=");if(d<=0){t.push({code:"DMARC_MALFORMED_TAG",severity:"error",message:`Malformed DMARC tag "${v}" (expected "tag=value").`});continue}const o=v.slice(0,d).trim().toLowerCase(),c=v.slice(d+1).trim();m===0&&(i=o),o in r&&t.push({code:"DMARC_DUPLICATE_TAG",severity:"error",message:`Duplicate DMARC tag "${o}=".`}),r[o]=c,We.has(o)||t.push({code:"DMARC_UNKNOWN_TAG",severity:"warning",message:`Unknown DMARC tag "${o}=${c}".`})}(i!=="v"||r.v!=="DMARC1")&&t.push({code:"DMARC_INVALID_VERSION",severity:"error",message:`DMARC record MUST start with exact "v=DMARC1" (found first tag "${l[0]??""}").`,remediation:'Ensure the very first tag is exact uppercase "v=DMARC1;".'});const a=r.p?.toLowerCase()??null;a?de.has(a)?a==="none"&&t.push({code:"DMARC_MONITOR_ONLY",severity:"warning",message:'Policy "p=none" is monitoring-only and does NOT block spoofed emails.',remediation:'After reviewing RUA reports, upgrade to "p=quarantine" and then "p=reject".'}):t.push({code:"DMARC_INVALID_POLICY",severity:"error",message:`Invalid policy "p=${r.p}": must be "none", "quarantine", or "reject".`}):t.push({code:"DMARC_MISSING_POLICY",severity:"error",message:'Required DMARC policy tag "p=" is missing.',remediation:'Add "p=quarantine" or "p=reject" (or "p=none" temporarily for monitoring).'});const f=r.sp?.toLowerCase()??null;f!==null&&!de.has(f)?t.push({code:"DMARC_INVALID_SUBDOMAIN_POLICY",severity:"error",message:`Invalid subdomain policy "sp=${r.sp}": must be "none", "quarantine", or "reject".`}):f==="none"&&(a==="quarantine"||a==="reject")&&t.push({code:"DMARC_WEAK_SUBDOMAIN_POLICY",severity:"warning",message:`Subdomain policy "sp=none" weakens your organizational policy "p=${a}", leaving subdomains spoofable.`});let p=100;r.pct!==void 0&&(/^(0|[1-9][0-9]*)$/.test(r.pct)?(p=Number(r.pct),p<0||p>100?t.push({code:"DMARC_OUT_OF_RANGE_PCT",severity:"error",message:`Percentage "pct=${p}" is out of range (0-100).`}):p===0?t.push({code:"DMARC_ZERO_PCT",severity:"warning",message:'"pct=0" applies enforcement to 0% of failing messages, effectively disabling the policy.',remediation:'Increase "pct=" toward 100 once rollout checks succeed.'}):p<100&&t.push({code:"DMARC_PARTIAL_PCT",severity:"warning",message:`Partial rollout active ("pct=${p}"): only ${p}% of failing messages receive "p=${a??"policy"}".`})):t.push({code:"DMARC_INVALID_PCT",severity:"error",message:`Invalid percentage "pct=${r.pct}": must be an integer between 0 and 100.`}));const n=m=>{const v=r[m];if(!v)return[];const d=v.split(",").map(o=>o.trim()).filter(o=>o.length>0);for(const o of d)/^mailto:[^\s@!]+@[^\s@!]+(![0-9]+[kmgt]?)?$/i.test(o)||t.push({code:`DMARC_INVALID_${m.toUpperCase()}_URI`,severity:"error",message:`Invalid ${m}= URI "${o}": must be a valid "mailto:address@domain" URI (optional !size suffix).`});return d},y=n("rua"),$=n("ruf");y.length===0&&t.push({code:"DMARC_MISSING_RUA",severity:"warning",message:'No aggregate report destination ("rua=") configured — you will not receive DMARC visibility reports.',remediation:'Add e.g. "rua=mailto:dmarc@example.com".'});const A=(r.adkim??"r").toLowerCase(),g=(r.aspf??"r").toLowerCase();A!=="r"&&A!=="s"&&t.push({code:"DMARC_INVALID_ADKIM",severity:"error",message:`Invalid DKIM alignment "adkim=${r.adkim}": must be "r" (relaxed) or "s" (strict).`}),g!=="r"&&g!=="s"&&t.push({code:"DMARC_INVALID_ASPF",severity:"error",message:`Invalid SPF alignment "aspf=${r.aspf}": must be "r" (relaxed) or "s" (strict).`}),r.fo!==void 0&&r.fo.split(":").map(v=>v.trim().toLowerCase()).some(v=>!["0","1","d","s"].includes(v))&&t.push({code:"DMARC_INVALID_FO",severity:"error",message:`Invalid failure reporting option "fo=${r.fo}": allowed values are colon-separated 0, 1, d, s.`}),r.ri!==void 0&&!/^[1-9][0-9]*$/.test(r.ri)&&t.push({code:"DMARC_INVALID_RI",severity:"error",message:`Invalid reporting interval "ri=${r.ri}": must be a positive integer in seconds.`});const b=t.some(m=>m.severity==="error");return t.length===0&&t.push({code:"DMARC_OK",severity:"info",message:`Strong DMARC policy ("p=${a}", pct=${p}%, ${y.length} RUA endpoint${y.length===1?"":"s"}).`}),{valid:!b,policy:a,subdomainPolicy:f,pct:p,rua:y,ruf:$,adkim:A,aspf:g,tags:r,diagnostics:t}}const Ge=[{label:"RFC-5737 /24",cidr:"192.0.2.0/24"},{label:"RFC-3021 /31 P2P",cidr:"198.51.100.0/31"},{label:"Host Route /32",cidr:"203.0.113.42/32"},{label:"RFC-1918 VPC /16",cidr:"10.20.0.0/16"},{label:"CGNAT /10",cidr:"100.64.0.0/10"},{label:"IPv6 Doc /64",cidr:"2001:0db8:0000:0000:0001::/64"},{label:"IPv6 Doc /32",cidr:"2001:db8::/32"}],K=[{id:"cloud-vpc",label:"Cloud VPC (10.20.0.0/22)",parentCidr:"10.20.0.0/22",allowRfc3021:!1,demands:[{name:"app-tier-az1",hosts:200},{name:"app-tier-az2",hosts:200},{name:"public-edge",hosts:50},{name:"database-private",hosts:28},{name:"bastion-mgmt",hosts:10}]},{id:"dmz-lab",label:"RFC-5737 DMZ (192.0.2.0/24)",parentCidr:"192.0.2.0/24",allowRfc3021:!0,demands:[{name:"web-ingress",hosts:100},{name:"api-workers",hosts:50},{name:"cache-nodes",hosts:20},{name:"transit-p2p",hosts:2,allowPointToPoint:!0}]},{id:"branch-office",label:"Branch LAN (172.16.10.0/24)",parentCidr:"172.16.10.0/24",allowRfc3021:!1,demands:[{name:"corp-wifi",hosts:110},{name:"voip-vlan",hosts:45},{name:"printers-iot",hosts:14},{name:"net-oob",hosts:6}]}],Z=[{id:"shadow-audit",label:"DMZ + Shadowed Rule Demo",defaultAction:"deny",rules:[{id:"R-100",name:"Allow HTTPS Ingress",action:"allow",protocol:"tcp",srcCidr:"0.0.0.0/0",srcPort:"any",dstCidr:"192.0.2.0/24",dstPort:"443",enabled:!0},{id:"R-110",name:"Deny Legacy Subnet",action:"deny",protocol:"any",srcCidr:"198.51.100.0/24",srcPort:"any",dstCidr:"10.0.0.0/16",dstPort:"any",enabled:!0},{id:"R-120",name:"Allow App API (Shadowed!)",action:"allow",protocol:"tcp",srcCidr:"198.51.100.16/28",srcPort:"any",dstCidr:"10.0.1.0/24",dstPort:"8000-8080",enabled:!0},{id:"R-130",name:"Risky Open SSH & Postgres",action:"allow",protocol:"tcp",srcCidr:"0.0.0.0/0",srcPort:"any",dstCidr:"10.0.2.0/24",dstPort:"22,5432",enabled:!0}],samplePacket:{protocol:"tcp",srcIp:"198.51.100.20",srcPort:52340,dstIp:"10.0.1.15",dstPort:8080}},{id:"zero-trust",label:"Clean Zero-Trust ACL",defaultAction:"deny",rules:[{id:"ZT-10",name:"Allow Bastion SSH",action:"allow",protocol:"tcp",srcCidr:"10.20.99.0/28",srcPort:"any",dstCidr:"10.20.1.0/24",dstPort:"22",enabled:!0},{id:"ZT-20",name:"Allow App to Postgres",action:"allow",protocol:"tcp",srcCidr:"10.20.1.0/24",srcPort:"1024-65535",dstCidr:"10.20.2.0/24",dstPort:"5432",enabled:!0},{id:"ZT-30",name:"Allow Edge HTTPS",action:"allow",protocol:"tcp",srcCidr:"0.0.0.0/0",srcPort:"any",dstCidr:"203.0.113.10/32",dstPort:"443",enabled:!0}],samplePacket:{protocol:"tcp",srcIp:"10.20.1.44",srcPort:49152,dstIp:"10.20.2.12",dstPort:5432}}],Q=[{label:"Credentials + Wildcard Trap",input:{requestOrigin:"https://app.example.com",requestMethod:"POST",requestHeaders:["Content-Type","Authorization"],requestContentType:"application/json",withCredentials:!0,responseHeaders:{accessControlAllowOrigin:"*",accessControlAllowMethods:"GET, POST, OPTIONS",accessControlAllowHeaders:"*",accessControlAllowCredentials:"true"}}},{label:"Strict Valid Preflight",input:{requestOrigin:"https://app.example.com",requestMethod:"PUT",requestHeaders:["Content-Type","Authorization","X-Trace-Id"],requestContentType:"application/json",withCredentials:!0,responseHeaders:{accessControlAllowOrigin:"https://app.example.com",accessControlAllowMethods:"GET, POST, PUT, DELETE",accessControlAllowHeaders:"Content-Type, Authorization, X-Trace-Id",accessControlAllowCredentials:"true",accessControlMaxAge:"3600",vary:"Origin"}}},{label:"Missing Vary: Origin",input:{requestOrigin:"https://portal.example.com",requestMethod:"GET",requestHeaders:[],withCredentials:!1,responseHeaders:{accessControlAllowOrigin:"https://portal.example.com"}}}],J=[{label:"Clean Strict SPF (2/10)",record:"v=spf1 ip4:192.0.2.0/24 ip6:2001:db8::/48 include:_spf.example.com mx -all"},{label:"11-Lookup PermError",record:"v=spf1 include:s1.example.com include:s2.example.com include:s3.example.com include:s4.example.com include:s5.example.com include:s6.example.com include:s7.example.com include:s8.example.com include:s9.example.com a mx -all"},{label:"Dangerous +all",record:"v=spf1 ip4:198.51.100.0/24 ptr +all"}],ee=[{label:"Strict p=reject",record:"v=DMARC1; p=reject; sp=reject; pct=100; adkim=s; aspf=s; rua=mailto:dmarc@example.com"},{label:"Weak p=none + pct=25",record:"v=DMARC1; p=none; pct=25; adkim=r; aspf=r"},{label:"Broken Tag Order",record:"p=quarantine; v=dmarc1; pct=120; rua=dmarc@example.com"}];function u(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ue=["#0ea5e9","#14b8a6","#6366f1","#f59e0b","#ec4899","#10b981","#8b5cf6","#06b6d4"];function Xe(s){const f=s.networkBits/s.bits*720,p=720-f,n=20+f,y=s.version===4?4:8,$=s.bits/y,A=[];for(let v=0;v<=y;v++){const d=v*$,o=20+d/s.bits*720;A.push(`<line x1="${o.toFixed(1)}" y1="66" x2="${o.toFixed(1)}" y2="74" stroke="#64748b" stroke-width="1"/>`,`<text x="${o.toFixed(1)}" y="88" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">${d}</text>`)}const g=f>=74?`<text x="${(20+f/2).toFixed(1)}" y="55" text-anchor="middle" fill="#071324" font-size="12" font-weight="700" font-family="ui-monospace, monospace">Network (${s.networkBits}b)</text>`:"",b=p>=74?`<text x="${(n+p/2).toFixed(1)}" y="55" text-anchor="middle" fill="#071324" font-size="12" font-weight="700" font-family="ui-monospace, monospace">Host (${s.hostBits}b)</text>`:"",m=n<80?"start":n>680?"end":"middle";return`<svg viewBox="0 0 760 112" role="img" aria-label="Bit boundary visualization for ${u(s.canonicalCidr)}: ${s.networkBits} network bits and ${s.hostBits} host bits">
    <rect x="20" y="34" width="720" height="32" rx="6" fill="#1e293b"/>
    ${f>0?`<rect x="20" y="34" width="${f.toFixed(2)}" height="32" rx="6" fill="#38bdf8"/>`:""}
    ${p>0?`<rect x="${n.toFixed(2)}" y="34" width="${p.toFixed(2)}" height="32" rx="6" fill="#f59e0b"/>`:""}
    ${f>0&&p>0?`<rect x="${(n-2).toFixed(2)}" y="34" width="4" height="32" fill="#0f172a"/>`:""}
    <line x1="${n.toFixed(2)}" y1="22" x2="${n.toFixed(2)}" y2="68" stroke="#f8fafc" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="${n.toFixed(2)}" y="17" text-anchor="${m}" fill="#e2e8f0" font-size="12" font-weight="700" font-family="ui-monospace, monospace">/${s.prefix} boundary</text>
    ${g}
    ${b}
    ${A.join("")}
    <text x="20" y="108" fill="#94a3b8" font-size="11" font-family="system-ui, sans-serif">IPv${s.version} (${s.bits} bits) — ${u(s.canonicalCidr)}</text>
    <text x="740" y="108" text-anchor="end" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">Total: ${u(I(s.totalAddresses))}</text>
  </svg>`}function Ye(s){const f=[];return s.allocations.forEach((p,n)=>{const y=16+p.startRatio*728,$=Math.max(2,p.widthRatio*728),A=ue[n%ue.length],g=$>=66;f.push(`<g>
        <title>${u(p.name)} — ${u(p.cidr)} (${p.utilizationPct.toFixed(1)}% host utilization)</title>
        <rect x="${y.toFixed(2)}" y="30" width="${$.toFixed(2)}" height="42" fill="${A}" stroke="#070c18" stroke-width="1.5"/>
        ${g?`<text x="${(y+$/2).toFixed(1)}" y="48" text-anchor="middle" fill="#071324" font-size="11" font-weight="700" font-family="system-ui, sans-serif">${u(p.name.slice(0,12))}</text>
               <text x="${(y+$/2).toFixed(1)}" y="63" text-anchor="middle" fill="#071324" font-size="10" font-family="ui-monospace, monospace">/${p.prefix}</text>`:""}
      </g>`)}),s.freeBlocks.forEach(p=>{const n=16+p.startRatio*728,y=Math.max(2,p.widthRatio*728);f.push(`<g>
        <title>Unallocated free block: ${u(p.cidr)} (${I(p.totalAddresses)} addresses)</title>
        <rect x="${n.toFixed(2)}" y="30" width="${y.toFixed(2)}" height="42" fill="url(#netloomFreeHatch)" stroke="#334155" stroke-width="1"/>
        ${y>=54?`<text x="${(n+y/2).toFixed(1)}" y="55" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="ui-monospace, monospace">Free /${p.prefix}</text>`:""}
      </g>`)}),`<svg viewBox="0 0 760 116" role="img" aria-label="VLSM subnet allocation bar for ${u(s.parent.canonicalCidr)}: ${s.allocationPct.toFixed(1)}% allocated">
    <defs>
      <pattern id="netloomFreeHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#0f172a"/>
        <line x1="0" y1="0" x2="0" y2="8" stroke="#334155" stroke-width="3"/>
      </pattern>
    </defs>
    <text x="16" y="18" fill="#e2e8f0" font-size="12" font-weight="700" font-family="ui-monospace, monospace">Parent ${u(s.parent.canonicalCidr)} — ${s.allocationPct.toFixed(2)}% Allocated (${s.allocations.length} subnets, ${s.freeBlocks.length} free block${s.freeBlocks.length===1?"":"s"})</text>
    <rect x="16" y="30" width="728" height="42" rx="4" fill="#0f172a" stroke="#334155" stroke-width="1"/>
    ${f.join("")}
    <text x="16" y="106" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">${u(s.parent.networkAddress)}</text>
    <text x="744" y="106" text-anchor="end" fill="#94a3b8" font-size="11" font-family="ui-monospace, monospace">${u(s.parent.rangeEndAddress)}</text>
  </svg>`}function Ke(s,e=10){const l=Math.min(1,s/e),i=s>e?"#f43f5e":s>=8?"#f59e0b":"#22c55e",a=428,f=l*a;return`<svg viewBox="0 0 460 52" role="img" aria-label="SPF DNS lookup budget: ${s} of ${e}">
    <text x="16" y="15" fill="#e2e8f0" font-size="12" font-weight="700" font-family="ui-monospace, monospace">RFC-7208 DNS Lookup Budget: ${s} / ${e}</text>
    <text x="${16+a}" y="15" text-anchor="end" fill="${i}" font-size="12" font-weight="700" font-family="system-ui, sans-serif">${s>e?"PERMERROR":s>=8?"NEAR LIMIT":"WITHIN BUDGET"}</text>
    <rect x="16" y="24" width="${a}" height="16" rx="8" fill="#1e293b"/>
    ${f>0?`<rect x="16" y="24" width="${f.toFixed(1)}" height="16" rx="8" fill="${i}"/>`:""}
  </svg>`}function Ze(){const s=K[0],e=Z[0],t=Q[0].input;return{activeTab:"cidr",cidrInput:"192.0.2.42/24",compareA:"10.20.0.0/16",compareB:"10.20.4.0/24",summarizeInput:`192.0.2.0/26
192.0.2.64/26
192.0.2.128/25`,vlsmParent:s.parentCidr,vlsmAllowRfc3021:s.allowRfc3021,vlsmDemands:s.demands.map(r=>({...r})),vlsmExportTab:"aws",fwDefaultAction:e.defaultAction,fwRules:e.rules.map(r=>({...r})),fwPacket:{...e.samplePacket},corsOrigin:t.requestOrigin,corsMethod:t.requestMethod,corsHeaders:t.requestHeaders.join(", "),corsContentType:t.requestContentType??"",corsWithCreds:t.withCredentials,corsAcao:t.responseHeaders.accessControlAllowOrigin??"",corsAcam:t.responseHeaders.accessControlAllowMethods??"",corsAcah:t.responseHeaders.accessControlAllowHeaders??"",corsAcac:t.responseHeaders.accessControlAllowCredentials??"",corsMaxAge:t.responseHeaders.accessControlMaxAge??"",corsVary:t.responseHeaders.vary??"",spfRecord:J[0].record,dmarcRecord:ee[0].record}}function W(s){return s.map(e=>{const t=e.severity==="error"?"alert-error":e.severity==="warning"?"alert-warning":"alert-info",r=e.severity==="error"?"badge-err":e.severity==="warning"?"badge-warn":"badge-info";return`<div class="alert ${t}">
        <div class="alert-title"><span class="badge ${r}">${u(e.severity.toUpperCase())}</span> <code>${u(e.code)}</code></div>
        <div>${u(e.message)}</div>
        ${e.remediation?`<div class="alert-fix">Fix: ${u(e.remediation)}</div>`:""}
      </div>`}).join("")}async function Qe(s,e){const t=e.textContent??"Copy";try{navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(s),e.textContent="Copied!"}catch{e.textContent="Copy unavailable"}setTimeout(()=>{e.textContent=t},1500)}function Je(s){const e=Ze();s.innerHTML=`
      <nav class="tab-bar" role="tablist" aria-label="NetLoom Studio Tools">
        <button type="button" class="tab-btn" role="tab" id="tab-cidr" aria-selected="true" aria-controls="panel-cidr" data-tab="cidr">CIDR Inspector</button>
        <button type="button" class="tab-btn" role="tab" id="tab-vlsm" aria-selected="false" aria-controls="panel-vlsm" data-tab="vlsm">VLSM Planner</button>
        <button type="button" class="tab-btn" role="tab" id="tab-firewall" aria-selected="false" aria-controls="panel-firewall" data-tab="firewall">Firewall Simulator</button>
        <button type="button" class="tab-btn" role="tab" id="tab-linter" aria-selected="false" aria-controls="panel-linter" data-tab="linter">CORS &amp; DNS Linter</button>
      </nav>

      <main>
        <section id="panel-cidr" class="tab-panel" role="tabpanel" aria-labelledby="tab-cidr"></section>
        <section id="panel-vlsm" class="tab-panel" role="tabpanel" aria-labelledby="tab-vlsm" hidden></section>
        <section id="panel-firewall" class="tab-panel" role="tabpanel" aria-labelledby="tab-firewall" hidden></section>
        <section id="panel-linter" class="tab-panel" role="tabpanel" aria-labelledby="tab-linter" hidden></section>
      </main>
  `;const t=s.querySelector("#panel-cidr"),r=s.querySelector("#panel-vlsm"),l=s.querySelector("#panel-firewall"),i=s.querySelector("#panel-linter"),a=Array.from(s.querySelectorAll(".tab-btn")),f=document.querySelector("#theme-toggle-btn");f&&!f.dataset.bound&&(f.dataset.bound="true",f.addEventListener("click",()=>{const g=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=g}));function p(g){e.activeTab=g;for(const b of a){const m=b.dataset.tab===g;b.setAttribute("aria-selected",m?"true":"false")}t.hidden=g!=="cidr",r.hidden=g!=="vlsm",l.hidden=g!=="firewall",i.hidden=g!=="linter"}for(const g of a)g.addEventListener("click",()=>{const b=g.dataset.tab;p(b)});function n(){let g="";try{const o=R(e.cidrInput);g=`
        <div class="viz-wrap">${Xe(o)}</div>
        <div class="grid-4">
          <div class="metric-tile">
            <div class="metric-label">Canonical CIDR</div>
            <div class="metric-value">${u(o.canonicalCidr)}</div>
            <div class="metric-sub">IPv${o.version} • /${o.prefix}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">IP Scope</div>
            <div class="metric-value">${u(o.scope.label)}</div>
            <div class="metric-sub">${u(o.scope.rfc)}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">Usable Hosts</div>
            <div class="metric-value">${u(I(o.usableAddresses))}</div>
            <div class="metric-sub">Total: ${u(I(o.totalAddresses))}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${o.version===4?"Broadcast Address":"/64 Subnets"}</div>
            <div class="metric-value">${o.version===4?u(o.broadcastAddress??"None (N/A)"):u(o.slash64Subnets!==null?I(o.slash64Subnets):"< 1 (/64+)")}</div>
            <div class="metric-sub">Range End: ${u(o.rangeEndAddress)}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">Network Address</div>
            <div class="metric-value">${u(o.networkAddress)}</div>
            <div class="metric-sub">${o.isNetworkAddress?"Exact network boundary":"Normalized from host IP"}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">First Usable</div>
            <div class="metric-value">${u(o.firstUsableAddress)}</div>
            <div class="metric-sub">Start of usable pool</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">Last Usable</div>
            <div class="metric-value">${u(o.lastUsableAddress)}</div>
            <div class="metric-sub">End of usable pool</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">Subnet / Wildcard Mask</div>
            <div class="metric-value">${u(o.subnetMask)}</div>
            <div class="metric-sub">Wildcard: ${u(o.wildcardMask)}</div>
          </div>
        </div>
        ${o.version===6?`<div class="grid-2" style="margin-top:12px;">
                 <div class="metric-tile"><div class="metric-label">RFC-5952 Canonical IPv6</div><div class="metric-value">${u(o.canonicalAddress)}</div></div>
                 <div class="metric-tile"><div class="metric-label">Full Expanded IPv6</div><div class="metric-value">${u(o.expandedAddress)}</div></div>
               </div>`:""}
        ${o.notes.length>0?`<div style="margin-top:12px;">${o.notes.map(c=>`<div class="alert alert-info">${u(c)}</div>`).join("")}</div>`:""}
        <div style="margin-top:12px;">
          <div class="metric-label">Binary &amp; Hex Bitmask Breakdown</div>
          <pre class="code-box">Address  BIN: ${u(o.binaryAddress)}  (${u(o.hexAddress)})
Network  BIN: ${u(o.binaryNetwork)}  (${u(o.hexNetwork)})
Netmask  BIN: ${u(o.binaryMask)}  (${u(o.hexMask)})</pre>
        </div>
      `}catch(o){g=`<div class="alert alert-error"><strong>Invalid CIDR:</strong> ${u(o.message)}</div>`}let b="";try{const o=ke(e.compareA,e.compareB),c=o.relation==="disjoint"?"badge-ok":o.relation==="version-mismatch"?"badge-err":"badge-warn";b=`
        <div class="alert ${o.overlaps?"alert-warning":"alert-info"}">
          <div class="alert-title"><span class="badge ${c}">${u(o.relation.toUpperCase())}</span></div>
          <div>${u(o.explanation)}</div>
        </div>
      `}catch(o){b=`<div class="alert alert-error">${u(o.message)}</div>`}let m="";try{const o=e.summarizeInput.split(/[\r\n,;]+/),c=Ee(o);m=`
        <div class="grid-2" style="margin-top:10px;">
          <div class="metric-tile">
            <div class="metric-label">Minimal Aggregated Routes (${c.aggregatedCidrs.length})</div>
            <div class="metric-value">${u(c.aggregatedCidrs.join(", "))}</div>
            <div class="metric-sub">Zero extra addresses introduced</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">Tightest Enclosing Supernet</div>
            <div class="metric-value">${u(c.supernetCidr)}</div>
            <div class="metric-sub">Coverage: ${c.supernetEfficiencyPct.toFixed(2)}% (${u(I(c.unusedInSupernet))} unused)</div>
          </div>
        </div>
      `}catch(o){m=`<div class="alert alert-error" style="margin-top:10px;">${u(o.message)}</div>`}t.innerHTML=`
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">IPv4 / IPv6 Exact BigInt CIDR Inspector</h2>
            <p class="card-desc">Supports IPv4 /0–/32 (including RFC-3021 /31 &amp; /32), IPv6 /0–/128, RFC-5952 compression, scope tagging, and bitmasks.</p>
          </div>
        </div>
        <div class="inline-row">
          <div class="field" style="flex:1 1 280px;">
            <label for="cidr-input">CIDR or IP Address</label>
            <input id="cidr-input" type="text" value="${u(e.cidrInput)}" placeholder="e.g. 192.0.2.0/24 or 2001:db8::/48" />
          </div>
          <button type="button" class="btn btn-primary" id="cidr-eval-btn">Inspect CIDR</button>
        </div>
        <div class="preset-strip" aria-label="CIDR quick presets">
          ${Ge.map(o=>`<button type="button" class="preset-chip" data-cidr-preset="${u(o.cidr)}">${u(o.label)}: ${u(o.cidr)}</button>`).join("")}
        </div>
        <div id="cidr-results">${g}</div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="card-title">Overlap &amp; Containment Check</h2>
          <p class="card-desc" style="margin-bottom:12px;">Verify whether two CIDR blocks overlap, match, or contain one another.</p>
          <div class="grid-2">
            <div class="field">
              <label for="compare-a">CIDR Block A</label>
              <input id="compare-a" type="text" value="${u(e.compareA)}" />
            </div>
            <div class="field">
              <label for="compare-b">CIDR Block B</label>
              <input id="compare-b" type="text" value="${u(e.compareB)}" />
            </div>
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-sm btn-primary" id="compare-run-btn">Compare Blocks</button>
          </div>
          <div style="margin-top:12px;">${b}</div>
        </div>

        <div class="card">
          <h2 class="card-title">CIDR Supernetting &amp; Route Summarization</h2>
          <p class="card-desc" style="margin-bottom:12px;">Coalesce sibling prefixes and compute the tightest supernet route.</p>
          <div class="field">
            <label for="summarize-input">CIDR List (one per line or comma-separated)</label>
            <textarea id="summarize-input" rows="3">${u(e.summarizeInput)}</textarea>
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-sm btn-primary" id="summarize-run-btn">Summarize Routes</button>
          </div>
          <div>${m}</div>
        </div>
      </div>
    `;const v=t.querySelector("#cidr-input"),d=()=>{e.cidrInput=v.value,n()};t.querySelector("#cidr-eval-btn").addEventListener("click",d),v.addEventListener("keydown",o=>{o.key==="Enter"&&d()}),t.querySelectorAll("[data-cidr-preset]").forEach(o=>{o.addEventListener("click",()=>{e.cidrInput=o.dataset.cidrPreset??"",n()})}),t.querySelector("#compare-run-btn").addEventListener("click",()=>{e.compareA=t.querySelector("#compare-a").value,e.compareB=t.querySelector("#compare-b").value,n()}),t.querySelector("#summarize-run-btn").addEventListener("click",()=>{e.summarizeInput=t.querySelector("#summarize-input").value,n()})}function y(){let g="",b="";try{const d=De(e.vlsmParent,e.vlsmDemands,{allowRfc3021:e.vlsmAllowRfc3021});d.ok?(b=e.vlsmExportTab==="markdown"?Me(d):Le(d,e.vlsmExportTab),g=`
          <div class="grid-4" style="margin-top:14px;">
            <div class="metric-tile">
              <div class="metric-label">Space Allocated</div>
              <div class="metric-value">${d.allocationPct.toFixed(2)}%</div>
              <div class="metric-sub">${u(I(d.allocatedAddresses))} / ${u(I(d.totalParentAddresses))}</div>
            </div>
            <div class="metric-tile">
              <div class="metric-label">Host Utilization</div>
              <div class="metric-value">${d.hostEfficiencyPct.toFixed(2)}%</div>
              <div class="metric-sub">${u(I(d.requestedHostsTotal))} req / ${u(I(d.usableAllocatedTotal))} usable</div>
            </div>
            <div class="metric-tile">
              <div class="metric-label">Allocated Subnets</div>
              <div class="metric-value">${d.allocations.length}</div>
              <div class="metric-sub">Optimal largest-first packing</div>
            </div>
            <div class="metric-tile">
              <div class="metric-label">Free Space Blocks</div>
              <div class="metric-value">${d.fragmentationCount}</div>
              <div class="metric-sub">${u(I(d.unallocatedAddresses))} unallocated addrs</div>
            </div>
          </div>

          <div class="viz-wrap">${Ye(d)}</div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Subnet</th>
                  <th>CIDR</th>
                  <th>Usable Range</th>
                  <th>Broadcast</th>
                  <th>Req / Usable</th>
                  <th>Utilization</th>
                </tr>
              </thead>
              <tbody>
                ${d.allocations.map(o=>`<tr>
                      <td>${o.index}</td>
                      <td><strong>${u(o.name)}</strong></td>
                      <td class="mono">${u(o.cidr)}</td>
                      <td class="mono">${u(o.firstUsableAddress)} – ${u(o.lastUsableAddress)}</td>
                      <td class="mono">${u(o.broadcastAddress??"N/A")}</td>
                      <td class="mono">${u(I(o.requestedHosts))} / ${u(I(o.usableAddresses))}</td>
                      <td><span class="badge ${o.utilizationPct>=65?"badge-ok":o.utilizationPct>=40?"badge-info":"badge-warn"}">${o.utilizationPct.toFixed(1)}%</span></td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div style="margin-top:16px;">
            <div class="metric-label">Unallocated Free-Space Fragmentation (${d.freeBlocks.length} block${d.freeBlocks.length===1?"":"s"})</div>
            ${d.freeBlocks.length===0?'<div class="alert alert-ok" style="margin-top:6px;">100% of parent block allocated — zero free-space fragmentation.</div>':`<div class="preset-strip">${d.freeBlocks.map(o=>`<span class="pill mono">${u(o.cidr)} (${u(I(o.totalAddresses))} addrs)</span>`).join("")}</div>`}
          </div>

          <div style="margin-top:18px;">
            <div class="card-header">
              <div class="inline-row">
                <button type="button" class="btn btn-sm ${e.vlsmExportTab==="aws"?"btn-primary":""}" data-vlsm-export="aws">Terraform AWS</button>
                <button type="button" class="btn btn-sm ${e.vlsmExportTab==="gcp"?"btn-primary":""}" data-vlsm-export="gcp">Terraform GCP</button>
                <button type="button" class="btn btn-sm ${e.vlsmExportTab==="markdown"?"btn-primary":""}" data-vlsm-export="markdown">Markdown Plan</button>
              </div>
              <button type="button" class="btn btn-sm" id="vlsm-copy-btn">Copy Export</button>
            </div>
            <pre class="code-box" id="vlsm-export-box">${u(b)}</pre>
          </div>
        `):(g=`<div class="alert alert-error"><div class="alert-title">Capacity Overflow Detected</div><div>${u(d.error??"Parent block too small")}</div></div>`,b=`# ${d.error??"Allocation overflow"}`)}catch(d){g=`<div class="alert alert-error">${u(d.message)}</div>`}r.innerHTML=`
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Optimal Largest-First VLSM Subnet Planner</h2>
            <p class="card-desc">Allocates aligned non-overlapping power-of-2 subnets with zero internal alignment waste and exports Terraform HCL or Markdown.</p>
          </div>
          <div class="preset-strip" style="margin-top:0;">
            ${K.map(d=>`<button type="button" class="preset-chip" data-vlsm-preset="${u(d.id)}">${u(d.label)}</button>`).join("")}
          </div>
        </div>

        <div class="inline-row" style="margin-bottom:14px;">
          <div class="field" style="flex:1 1 240px;">
            <label for="vlsm-parent">Parent CIDR Block</label>
            <input id="vlsm-parent" type="text" value="${u(e.vlsmParent)}" />
          </div>
          <label class="checkbox-row" style="padding-bottom:9px;">
            <input id="vlsm-rfc3021" type="checkbox" ${e.vlsmAllowRfc3021?"checked":""} />
            Allow RFC-3021 /31 (2-host P2P) &amp; /32 (1-host)
          </label>
          <button type="button" class="btn btn-sm" id="vlsm-add-row">+ Add Subnet</button>
          <button type="button" class="btn btn-primary" id="vlsm-calc-btn">Calculate Plan</button>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Subnet Name</th>
                <th style="width:180px;">Required Hosts</th>
                <th style="width:90px;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${e.vlsmDemands.map((d,o)=>`<tr>
                    <td><input type="text" data-demand-name="${o}" value="${u(d.name)}" aria-label="Subnet ${o+1} name" /></td>
                    <td><input type="number" min="1" step="1" data-demand-hosts="${o}" value="${u(String(d.hosts))}" aria-label="Subnet ${o+1} hosts" /></td>
                    <td><button type="button" class="btn btn-sm btn-danger" data-demand-del="${o}">Remove</button></td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div id="vlsm-results">${g}</div>
      </div>
    `;const m=()=>{e.vlsmParent=r.querySelector("#vlsm-parent").value,e.vlsmAllowRfc3021=r.querySelector("#vlsm-rfc3021").checked,e.vlsmDemands=e.vlsmDemands.map((d,o)=>{const c=r.querySelector(`[data-demand-name="${o}"]`),h=r.querySelector(`[data-demand-hosts="${o}"]`);return{name:c?.value??`subnet-${o+1}`,hosts:Number(h?.value??10)}})};r.querySelector("#vlsm-calc-btn").addEventListener("click",()=>{m(),y()}),r.querySelector("#vlsm-add-row").addEventListener("click",()=>{m(),e.vlsmDemands.push({name:`subnet-${e.vlsmDemands.length+1}`,hosts:14}),y()}),r.querySelectorAll("[data-demand-del]").forEach(d=>{d.addEventListener("click",()=>{m();const o=Number(d.dataset.demandDel);e.vlsmDemands.length>1&&(e.vlsmDemands.splice(o,1),y())})}),r.querySelectorAll("[data-vlsm-preset]").forEach(d=>{d.addEventListener("click",()=>{const o=K.find(c=>c.id===d.dataset.vlsmPreset);o&&(e.vlsmParent=o.parentCidr,e.vlsmAllowRfc3021=o.allowRfc3021,e.vlsmDemands=o.demands.map(c=>({...c})),y())})}),r.querySelectorAll("[data-vlsm-export]").forEach(d=>{d.addEventListener("click",()=>{m(),e.vlsmExportTab=d.dataset.vlsmExport,y()})});const v=r.querySelector("#vlsm-copy-btn");v&&v.addEventListener("click",()=>{Qe(b,v)})}function $(){let g="",b="",m=new Set,v=new Set;try{const o=He(e.fwRules);m=new Set(o.shadowedRuleIds),v=new Set(o.riskyRuleIds),o.findings.length===0?g='<div class="alert alert-ok"><div class="alert-title">Zero Shadowed Rules &amp; Zero Risky 0.0.0.0/0 Ports</div><div>All enabled ACL entries are reachable and free of world-open high-risk service exposures.</div></div>':g=o.findings.map(w=>{const C=w.severity==="warning"?"alert-warning":"alert-error",x=w.severity==="warning"?"badge-warn":"badge-err";return`<div class="alert ${C}">
              <div class="alert-title"><span class="badge ${x}">${u(w.severity.toUpperCase())}</span> ${u(w.type)}</div>
              <div>${u(w.message)}</div>
              <div class="alert-fix">Fix: ${u(w.remediation)}</div>
            </div>`}).join("");const c=Be(e.fwRules,e.fwPacket,e.fwDefaultAction);b=`
        <div class="verdict-banner ${c.decision==="allow"?"verdict-allow":"verdict-deny"}">
          <div>DECISION: ${c.decision.toUpperCase()}</div>
          <div class="mono" style="font-size:0.86rem;">${c.implicitDefault?`Implicit Default Policy (${c.defaultAction.toUpperCase()})`:`Matched Rule #${c.matchedRuleIndex} (${u(c.matchedRule.id)})`}</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Rule ID</th>
                <th>Action</th>
                <th>Proto</th>
                <th>Src IP</th>
                <th>Src Port</th>
                <th>Dst IP</th>
                <th>Dst Port</th>
                <th>Evaluation</th>
              </tr>
            </thead>
            <tbody>
              ${c.trace.map(w=>`<tr class="${w.matched?"row-matched":""}">
                    <td>${w.ruleIndex}</td>
                    <td class="mono">${u(w.ruleId)}</td>
                    <td><span class="badge ${w.action==="allow"?"badge-ok":"badge-err"}">${w.action.toUpperCase()}</span></td>
                    <td>${w.skippedDisabled?"–":w.protocolMatch?'<span class="chip-pass">✓</span>':'<span class="chip-fail">✗</span>'}</td>
                    <td>${w.skippedDisabled?"–":w.srcIpMatch?'<span class="chip-pass">✓</span>':'<span class="chip-fail">✗</span>'}</td>
                    <td>${w.skippedDisabled?"–":w.srcPortMatch?'<span class="chip-pass">✓</span>':'<span class="chip-fail">✗</span>'}</td>
                    <td>${w.skippedDisabled?"–":w.dstIpMatch?'<span class="chip-pass">✓</span>':'<span class="chip-fail">✗</span>'}</td>
                    <td>${w.skippedDisabled?"–":w.dstPortMatch?'<span class="chip-pass">✓</span>':'<span class="chip-fail">✗</span>'}</td>
                    <td>${u(w.reason)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      `}catch(o){g=`<div class="alert alert-error">${u(o.message)}</div>`}l.innerHTML=`
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Firewall / Security-Group ACL Rule Table</h2>
            <p class="card-desc">Ordered first-match evaluation with automatic shadowed-rule and world-open risky port (22, 3389, 5432, 27017) detection.</p>
          </div>
          <div class="preset-strip" style="margin-top:0;">
            ${Z.map(o=>`<button type="button" class="preset-chip" data-fw-preset="${u(o.id)}">${u(o.label)}</button>`).join("")}
          </div>
        </div>

        <div class="inline-row" style="margin-bottom:12px;">
          <div class="field" style="width:190px;">
            <label for="fw-default-action">Implicit Default Policy</label>
            <select id="fw-default-action">
              <option value="deny" ${e.fwDefaultAction==="deny"?"selected":""}>Implicit DENY</option>
              <option value="allow" ${e.fwDefaultAction==="allow"?"selected":""}>Implicit ALLOW</option>
            </select>
          </div>
          <button type="button" class="btn btn-sm" id="fw-add-rule">+ Add Rule</button>
          <button type="button" class="btn btn-primary" id="fw-eval-btn">Evaluate &amp; Audit</button>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>ID</th>
                <th>Action</th>
                <th>Proto</th>
                <th>Src CIDR</th>
                <th>Src Port</th>
                <th>Dst CIDR</th>
                <th>Dst Port</th>
                <th>Status</th>
                <th>Controls</th>
              </tr>
            </thead>
            <tbody>
              ${e.fwRules.map((o,c)=>{const h=m.has(o.id),w=v.has(o.id);return`<tr class="${w?"row-risky":h?"row-shadowed":""}">
                    <td>${c+1}</td>
                    <td><input type="text" data-fw-field="${c}:id" value="${u(o.id)}" style="width:76px;" /></td>
                    <td>
                      <select data-fw-field="${c}:action" style="width:86px;">
                        <option value="allow" ${o.action==="allow"?"selected":""}>allow</option>
                        <option value="deny" ${o.action==="deny"?"selected":""}>deny</option>
                      </select>
                    </td>
                    <td>
                      <select data-fw-field="${c}:protocol" style="width:80px;">
                        <option value="tcp" ${o.protocol==="tcp"?"selected":""}>tcp</option>
                        <option value="udp" ${o.protocol==="udp"?"selected":""}>udp</option>
                        <option value="icmp" ${o.protocol==="icmp"?"selected":""}>icmp</option>
                        <option value="any" ${o.protocol==="any"?"selected":""}>any</option>
                      </select>
                    </td>
                    <td><input type="text" data-fw-field="${c}:srcCidr" value="${u(o.srcCidr)}" /></td>
                    <td><input type="text" data-fw-field="${c}:srcPort" value="${u(o.srcPort)}" style="width:92px;" /></td>
                    <td><input type="text" data-fw-field="${c}:dstCidr" value="${u(o.dstCidr)}" /></td>
                    <td><input type="text" data-fw-field="${c}:dstPort" value="${u(o.dstPort)}" style="width:104px;" /></td>
                    <td>
                      ${w?'<span class="badge badge-err">RISKY</span> ':""}
                      ${h?'<span class="badge badge-warn">SHADOWED</span>':w?"":'<span class="badge badge-ok">OK</span>'}
                    </td>
                    <td>
                      <div style="display:flex;gap:4px;">
                        <button type="button" class="btn btn-sm" data-fw-up="${c}" title="Move up">↑</button>
                        <button type="button" class="btn btn-sm" data-fw-down="${c}" title="Move down">↓</button>
                        <button type="button" class="btn btn-sm btn-danger" data-fw-del="${c}" title="Delete rule">✕</button>
                      </div>
                    </td>
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="card-title">Static Security &amp; Shadow Audit</h2>
          <p class="card-desc" style="margin-bottom:12px;">Detects unreachable shadowed rules and exposed administrative/database ports from 0.0.0.0/0.</p>
          ${g}
        </div>

        <div class="card">
          <h2 class="card-title">5-Tuple Packet Simulator</h2>
          <p class="card-desc" style="margin-bottom:12px;">Test any packet against the ordered ACL and inspect the exact rule evaluation trace.</p>
          <div class="grid-3">
            <div class="field">
              <label for="pkt-proto">Protocol</label>
              <select id="pkt-proto">
                <option value="tcp" ${e.fwPacket.protocol==="tcp"?"selected":""}>TCP</option>
                <option value="udp" ${e.fwPacket.protocol==="udp"?"selected":""}>UDP</option>
                <option value="icmp" ${e.fwPacket.protocol==="icmp"?"selected":""}>ICMP</option>
              </select>
            </div>
            <div class="field">
              <label for="pkt-src-ip">Source IP</label>
              <input id="pkt-src-ip" type="text" value="${u(e.fwPacket.srcIp)}" />
            </div>
            <div class="field">
              <label for="pkt-src-port">Source Port</label>
              <input id="pkt-src-port" type="number" min="0" max="65535" value="${e.fwPacket.srcPort}" />
            </div>
            <div class="field">
              <label for="pkt-dst-ip">Destination IP</label>
              <input id="pkt-dst-ip" type="text" value="${u(e.fwPacket.dstIp)}" />
            </div>
            <div class="field">
              <label for="pkt-dst-port">Destination Port</label>
              <input id="pkt-dst-port" type="number" min="0" max="65535" value="${e.fwPacket.dstPort}" />
            </div>
            <div class="field" style="justify-content:flex-end;">
              <button type="button" class="btn btn-primary" id="fw-sim-btn">Simulate Packet</button>
            </div>
          </div>
          ${b}
        </div>
      </div>
    `;const d=()=>{e.fwDefaultAction=l.querySelector("#fw-default-action").value,e.fwRules=e.fwRules.map((o,c)=>{const h=w=>l.querySelector(`[data-fw-field="${c}:${w}"]`)?.value??"";return{...o,id:h("id")||`R-${(c+1)*10}`,action:h("action"),protocol:h("protocol"),srcCidr:h("srcCidr")||"any",srcPort:h("srcPort")||"any",dstCidr:h("dstCidr")||"any",dstPort:h("dstPort")||"any"}}),e.fwPacket={protocol:l.querySelector("#pkt-proto").value,srcIp:l.querySelector("#pkt-src-ip").value.trim(),srcPort:Number(l.querySelector("#pkt-src-port").value),dstIp:l.querySelector("#pkt-dst-ip").value.trim(),dstPort:Number(l.querySelector("#pkt-dst-port").value)}};l.querySelector("#fw-eval-btn").addEventListener("click",()=>{d(),$()}),l.querySelector("#fw-sim-btn").addEventListener("click",()=>{d(),$()}),l.querySelector("#fw-add-rule").addEventListener("click",()=>{d(),e.fwRules.push({id:`R-${(e.fwRules.length+1)*100}`,action:"allow",protocol:"tcp",srcCidr:"10.0.0.0/16",srcPort:"any",dstCidr:"10.0.1.0/24",dstPort:"443",enabled:!0}),$()}),l.querySelectorAll("[data-fw-up]").forEach(o=>{o.addEventListener("click",()=>{d();const c=Number(o.dataset.fwUp);if(c>0){const h=e.fwRules.splice(c,1)[0];e.fwRules.splice(c-1,0,h),$()}})}),l.querySelectorAll("[data-fw-down]").forEach(o=>{o.addEventListener("click",()=>{d();const c=Number(o.dataset.fwDown);if(c<e.fwRules.length-1){const h=e.fwRules.splice(c,1)[0];e.fwRules.splice(c+1,0,h),$()}})}),l.querySelectorAll("[data-fw-del]").forEach(o=>{o.addEventListener("click",()=>{d();const c=Number(o.dataset.fwDel);e.fwRules.splice(c,1),$()})}),l.querySelectorAll("[data-fw-preset]").forEach(o=>{o.addEventListener("click",()=>{const c=Z.find(h=>h.id===o.dataset.fwPreset);c&&(e.fwDefaultAction=c.defaultAction,e.fwRules=c.rules.map(h=>({...h})),e.fwPacket={...c.samplePacket},$())})})}function A(){const g=Ue({requestOrigin:e.corsOrigin,requestMethod:e.corsMethod,requestHeaders:e.corsHeaders.split(",").map(d=>d.trim()).filter(Boolean),requestContentType:e.corsContentType,withCredentials:e.corsWithCreds,responseHeaders:{accessControlAllowOrigin:e.corsAcao,accessControlAllowMethods:e.corsAcam,accessControlAllowHeaders:e.corsAcah,accessControlAllowCredentials:e.corsAcac,accessControlMaxAge:e.corsMaxAge,vary:e.corsVary}}),b=Ve(e.spfRecord),m=je(e.dmarcRecord);i.innerHTML=`
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">CORS Preflight &amp; Response Header Linter</h2>
            <p class="card-desc">Detects Fetch-spec traps including Access-Control-Allow-Origin: * with Credentials: true, Authorization wildcard bugs, and missing Vary: Origin.</p>
          </div>
          <div class="preset-strip" style="margin-top:0;">
            ${Q.map((d,o)=>`<button type="button" class="preset-chip" data-cors-preset="${o}">${u(d.label)}</button>`).join("")}
          </div>
        </div>

        <div class="grid-3">
          <div class="field">
            <label for="cors-origin">Request Origin</label>
            <input id="cors-origin" type="text" value="${u(e.corsOrigin)}" />
          </div>
          <div class="field">
            <label for="cors-method">Request Method</label>
            <input id="cors-method" type="text" value="${u(e.corsMethod)}" />
          </div>
          <div class="field">
            <label for="cors-headers">Request Headers (comma-separated)</label>
            <input id="cors-headers" type="text" value="${u(e.corsHeaders)}" />
          </div>
          <div class="field">
            <label for="cors-ct">Request Content-Type</label>
            <input id="cors-ct" type="text" value="${u(e.corsContentType)}" placeholder="application/json" />
          </div>
          <div class="field">
            <label for="cors-acao">Access-Control-Allow-Origin</label>
            <input id="cors-acao" type="text" value="${u(e.corsAcao)}" />
          </div>
          <div class="field">
            <label for="cors-acam">Access-Control-Allow-Methods</label>
            <input id="cors-acam" type="text" value="${u(e.corsAcam)}" />
          </div>
          <div class="field">
            <label for="cors-acah">Access-Control-Allow-Headers</label>
            <input id="cors-acah" type="text" value="${u(e.corsAcah)}" />
          </div>
          <div class="field">
            <label for="cors-acac">Access-Control-Allow-Credentials</label>
            <input id="cors-acac" type="text" value="${u(e.corsAcac)}" placeholder="true or empty" />
          </div>
          <div class="field">
            <label for="cors-vary">Vary Header</label>
            <input id="cors-vary" type="text" value="${u(e.corsVary)}" placeholder="Origin" />
          </div>
        </div>

        <div class="inline-row" style="margin-top:12px;">
          <label class="checkbox-row">
            <input id="cors-with-creds" type="checkbox" ${e.corsWithCreds?"checked":""} />
            Request includes credentials (cookies / fetch credentials: "include")
          </label>
          <div class="field" style="width:160px;">
            <label for="cors-max-age">Access-Control-Max-Age</label>
            <input id="cors-max-age" type="text" value="${u(e.corsMaxAge)}" placeholder="3600" />
          </div>
          <button type="button" class="btn btn-primary" id="cors-lint-btn">Lint CORS</button>
        </div>

        <div class="verdict-banner ${g.browserAllowed?"verdict-allow":"verdict-deny"}">
          <div>${u(g.summary)}</div>
          <div class="mono" style="font-size:0.84rem;">Preflight: ${g.preflightRequired?"REQUIRED":"SIMPLE"} • Score: ${g.score}/100</div>
        </div>
        ${W(g.diagnostics)}
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">DNS TXT SPF (v=spf1) Linter</h2>
              <p class="card-desc">Counts RFC-7208 10-DNS-lookup budget and flags +all, ptr, and invalid CIDR syntax.</p>
            </div>
          </div>
          <div class="preset-strip" style="margin-top:0;margin-bottom:10px;">
            ${J.map((d,o)=>`<button type="button" class="preset-chip" data-spf-preset="${o}">${u(d.label)}</button>`).join("")}
          </div>
          <div class="field">
            <label for="spf-input">SPF TXT Record</label>
            <textarea id="spf-input" rows="3">${u(e.spfRecord)}</textarea>
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-sm btn-primary" id="spf-lint-btn">Lint SPF</button>
          </div>
          <div class="viz-wrap">${Ke(b.dnsLookupCount,b.maxLookups)}</div>
          ${W(b.diagnostics)}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">DNS TXT DMARC (v=DMARC1) Linter</h2>
              <p class="card-desc">Validates RFC-7489 tag syntax, policy enforcement (none/quarantine/reject), rua URIs, and pct rollout.</p>
            </div>
          </div>
          <div class="preset-strip" style="margin-top:0;margin-bottom:10px;">
            ${ee.map((d,o)=>`<button type="button" class="preset-chip" data-dmarc-preset="${o}">${u(d.label)}</button>`).join("")}
          </div>
          <div class="field">
            <label for="dmarc-input">DMARC TXT Record</label>
            <textarea id="dmarc-input" rows="3">${u(e.dmarcRecord)}</textarea>
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-sm btn-primary" id="dmarc-lint-btn">Lint DMARC</button>
          </div>
          <div class="grid-3" style="margin:12px 0;">
            <div class="metric-tile">
              <div class="metric-label">Policy (p=)</div>
              <div class="metric-value">${u(m.policy??"missing")}</div>
            </div>
            <div class="metric-tile">
              <div class="metric-label">Coverage (pct=)</div>
              <div class="metric-value">${m.pct}%</div>
            </div>
            <div class="metric-tile">
              <div class="metric-label">RUA Endpoints</div>
              <div class="metric-value">${m.rua.length}</div>
            </div>
          </div>
          ${W(m.diagnostics)}
        </div>
      </div>
    `;const v=()=>{e.corsOrigin=i.querySelector("#cors-origin").value,e.corsMethod=i.querySelector("#cors-method").value,e.corsHeaders=i.querySelector("#cors-headers").value,e.corsContentType=i.querySelector("#cors-ct").value,e.corsWithCreds=i.querySelector("#cors-with-creds").checked,e.corsAcao=i.querySelector("#cors-acao").value,e.corsAcam=i.querySelector("#cors-acam").value,e.corsAcah=i.querySelector("#cors-acah").value,e.corsAcac=i.querySelector("#cors-acac").value,e.corsMaxAge=i.querySelector("#cors-max-age").value,e.corsVary=i.querySelector("#cors-vary").value};i.querySelector("#cors-lint-btn").addEventListener("click",()=>{v(),A()}),i.querySelector("#spf-lint-btn").addEventListener("click",()=>{e.spfRecord=i.querySelector("#spf-input").value,A()}),i.querySelector("#dmarc-lint-btn").addEventListener("click",()=>{e.dmarcRecord=i.querySelector("#dmarc-input").value,A()}),i.querySelectorAll("[data-cors-preset]").forEach(d=>{d.addEventListener("click",()=>{const o=Q[Number(d.dataset.corsPreset)];if(!o)return;const c=o.input;e.corsOrigin=c.requestOrigin,e.corsMethod=c.requestMethod,e.corsHeaders=c.requestHeaders.join(", "),e.corsContentType=c.requestContentType??"",e.corsWithCreds=c.withCredentials,e.corsAcao=c.responseHeaders.accessControlAllowOrigin??"",e.corsAcam=c.responseHeaders.accessControlAllowMethods??"",e.corsAcah=c.responseHeaders.accessControlAllowHeaders??"",e.corsAcac=c.responseHeaders.accessControlAllowCredentials??"",e.corsMaxAge=c.responseHeaders.accessControlMaxAge??"",e.corsVary=c.responseHeaders.vary??"",A()})}),i.querySelectorAll("[data-spf-preset]").forEach(d=>{d.addEventListener("click",()=>{const o=J[Number(d.dataset.spfPreset)];o&&(e.spfRecord=o.record,A())})}),i.querySelectorAll("[data-dmarc-preset]").forEach(d=>{d.addEventListener("click",()=>{const o=ee[Number(d.dataset.dmarcPreset)];o&&(e.dmarcRecord=o.record,A())})})}n(),y(),$(),A(),p("cidr")}const pe=document.getElementById("app");pe&&Je(pe);
