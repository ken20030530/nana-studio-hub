var oe=Object.defineProperty;var le=(n,t,e)=>t in n?oe(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var $=(n,t,e)=>le(n,typeof t!="symbol"?t+"":t,e);/* empty css               */(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=e(a);fetch(a.href,r)}})();const ce=17356896e5;function ne(n){if(typeof n=="number"){if(!Number.isFinite(n))return 2654435769;if(Number.isInteger(n)){let e=n>>>0;return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,e>>>0}return ne(String(n))}let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,t>>>0}function ue(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function v(n){return(n&255).toString(16).padStart(2,"0")}class D{constructor(t){$(this,"seedInput");$(this,"seedUint32");$(this,"rawNext");$(this,"spareGaussian",null);$(this,"uuidSeq",0);$(this,"zipfCdfCache",new Map);this.seedInput=t,this.seedUint32=ne(t),this.rawNext=ue(this.seedUint32)}fork(t){return new D(`${this.seedUint32.toString(16)}::${t}`)}next(){return this.rawNext()}int(t,e){const i=Math.ceil(t),a=Math.floor(e);if(i>a)throw new RangeError(`Invalid integer range [${t}, ${e}]`);return i===a?i:i+Math.floor(this.next()*(a-i+1))}float(t,e,i){if(t>e)throw new RangeError(`Invalid float range [${t}, ${e}]`);const a=t+this.next()*(e-t);if(i===void 0)return a;const r=10**Math.max(0,Math.min(10,Math.trunc(i)));return Math.round(a*r)/r}bool(t=.5){return t<=0?!1:t>=1?!0:this.next()<t}pick(t){if(t.length===0)throw new RangeError("Cannot pick from an empty array");const e=Math.floor(this.next()*t.length);return t[e]}shuffle(t){const e=[...t];for(let i=e.length-1;i>0;i-=1){const a=Math.floor(this.next()*(i+1)),r=e[i];e[i]=e[a],e[a]=r}return e}weighted(t){if(t.length===0)throw new RangeError("Cannot sample weighted entry from empty list");let e=0;for(const a of t){if(!Number.isFinite(a.weight)||a.weight<0)throw new RangeError(`Invalid weight: ${a.weight}`);e+=a.weight}if(e<=0)throw new RangeError("Total weight must be greater than zero");let i=this.next()*e;for(const a of t)if(i-=a.weight,i<0)return a.value;return t[t.length-1].value}zipfIndex(t,e=1.15){if(!Number.isInteger(t)||t<=0)throw new RangeError(`Zipf cardinality must be a positive integer, got ${t}`);if(t===1)return 0;const i=Number.isFinite(e)&&e>0?e:1.15,a=`${t}:${i.toFixed(4)}`;let r=this.zipfCdfCache.get(a);if(!r){r=new Float64Array(t);let u=0;for(let d=0;d<t;d+=1)u+=1/(d+1)**i,r[d]=u;for(let d=0;d<t;d+=1)r[d]=r[d]/u;r[t-1]=1,this.zipfCdfCache.set(a,r)}const s=this.next();let l=0,o=t-1;for(;l<o;){const u=l+o>>>1;r[u]<s?l=u+1:o=u}return l}pareto(t,e=1.5,i){if(!Number.isFinite(t)||t<=0)throw new RangeError(`Pareto minValue must be > 0, got ${t}`);const a=Number.isFinite(e)&&e>0?e:1.5,r=Math.min(1-1e-12,Math.max(1e-12,this.next())),s=t/(1-r)**(1/a);return i!==void 0&&s>i?i:s}gaussian(t=0,e=1){if(this.spareGaussian!==null){const l=this.spareGaussian;return this.spareGaussian=null,t+l*e}const i=Math.max(1e-12,this.next()),a=this.next(),r=Math.sqrt(-2*Math.log(i)),s=2*Math.PI*a;return this.spareGaussian=r*Math.sin(s),t+r*Math.cos(s)*e}uuidV7(t=ce){const e=this.uuidSeq;this.uuidSeq+=1;const i=Math.floor(e/4096),a=e&4095,r=BigInt(Math.trunc(t)+i*17+this.seedUint32%997),s=new Uint8Array(16);s[0]=Number(r>>40n&0xffn),s[1]=Number(r>>32n&0xffn),s[2]=Number(r>>24n&0xffn),s[3]=Number(r>>16n&0xffn),s[4]=Number(r>>8n&0xffn),s[5]=Number(r&0xffn),s[6]=112|a>>8&15,s[7]=a&255;const l=Math.floor(this.next()*4294967296)>>>0,o=Math.floor(this.next()*4294967296)>>>0;return s[8]=128|l>>>24&63,s[9]=l>>>16&255,s[10]=l>>>8&255,s[11]=l&255,s[12]=o>>>24&255,s[13]=o>>>16&255,s[14]=o>>>8&255,s[15]=o&255,`${v(s[0])}${v(s[1])}${v(s[2])}${v(s[3])}-${v(s[4])}${v(s[5])}-${v(s[6])}${v(s[7])}-${v(s[8])}${v(s[9])}-${v(s[10])}${v(s[11])}${v(s[12])}${v(s[13])}${v(s[14])}${v(s[15])}`}}const de=["uuid","serial_id","fk","name","first_name","last_name","company","email","username","ipv4_rfc5737","iso_date","iso_datetime","money_cents","enum","semver","slug","lat_lng","sku","bool","int_range","float_range","phone_555","url_example","country_code","text_sentence"];class S extends Error{constructor(e,i,a){super(i);$(this,"code");$(this,"cycle");this.name="SchemaValidationError",this.code=e,this.cycle=a}}const j=["Avery","Rowan","Quinn","Sora","Mina","Devon","Kieran","Nadia","Tessa","Liam","Hana","Corin","Elena","Jude","Rina","Callum","Maren","Tariq","Zara","Theo","Linnea","Cyrus","Noemi","Gideon","Clara","Orin","Yuki","Soren","Freya","Bram","Kaya","Dorian"],O=["Mercer","Vance","Solis","Kestrel","Hayashi","Bramwell","Lindholm","Okafor","Calder","Nolan","Takeda","Aldridge","Cordero","Voss","Alvarez","Prescott","Whitaker","Reyes","Harlow","Sato","Kowalski","Chen","Moreau","Sterling","Bauer","Kimura","Delgado","Sutton","Langley","Farrell","Marlowe","Houghton"],me=["Northwind","Cobalt","Helios","Kestrel","Verdant","Stratos","Boreal","Lumen","Cinder","Aether","Oakhaven","Meridian","Quartz","Trellis","Vanguard","Solstice"],pe=["Systems","Labs","Foundry","Logistics","Cloud","Analytics","Works","Dynamics","Robotics","Networks","Instruments","Commerce"],B=["amber","brisk","cedar","delta","ember","frost","granite","harbor","indigo","jasper","kelp","lunar","meadow","nimbus","onyx","prism"],V=["atlas","beacon","circuit","drift","engine","fabric","gateway","horizon","index","junction","kernel","loom","matrix","nexus","orbit","pipeline"],he=["US","CA","GB","DE","FR","JP","AU","NL","SE","SG","CH","IE","NZ","NO","FI","DK"],fe=["Automated migration","Batch import","Schema check","Replication job","Snapshot export","Audit hook","Cache warmup","Index rebuild"],be=["completed cleanly for","verified integrity on","processed queued records in","synchronized synthetic state across","validated constraints for"],ge=["primary staging partition.","sandbox tenant cluster.","offline QA fixture set.","deterministic test ledger.","ephemeral verification shard."],Q=["example.com","example.org"];function re(n){var e,i;const t=n.split(".");if(t.length!==2||!((e=t[0])!=null&&e.trim())||!((i=t[1])!=null&&i.trim()))throw new S("INVALID_REF_SYNTAX",`Invalid foreign key reference "${n}". Expected "table.column".`);return{toTable:t[0].trim(),toColumn:t[1].trim()}}function ye(n,t){const e=new Map,i=[],a=r=>{e.set(r,1),i.push(r);const s=t.get(r);if(s)for(const l of s){const o=e.get(l)??0;if(o===1){const u=i.indexOf(l);return[...i.slice(u),l]}if(o===0){const u=a(l);if(u)return u}}return i.pop(),e.set(r,2),null};for(const r of n)if((e.get(r)??0)===0){const s=a(r);if(s)return s}return[]}function ve(n){if(!n.tables||n.tables.length===0)throw new S("EMPTY_SCHEMA","Schema must contain at least one table.");const t=new Map,e=new Map;for(const c of n.tables){const m=c.name.trim();if(!m)throw new S("EMPTY_SCHEMA","Table name cannot be empty.");if(t.has(m))throw new S("DUPLICATE_TABLE",`Duplicate table name "${m}".`);if(!Number.isInteger(c.rows)||c.rows<0)throw new S("INVALID_ROW_COUNT",`Table "${m}" must have a non-negative integer row count.`);const h=new Set;for(const f of c.columns){const y=f.name.trim();if(!y||h.has(y))throw new S("DUPLICATE_COLUMN",`Invalid or duplicate column "${f.name}" in table "${m}".`);h.add(y)}t.set(m,c),e.set(m,h)}const i=[],a=new Map,r=new Map;for(const c of n.tables)a.set(c.name,new Set),r.set(c.name,new Set);for(const c of n.tables)for(const m of c.columns){if(!(m.type==="fk"||!!m.ref))continue;if(!m.ref)throw new S("INVALID_REF_SYNTAX",`Foreign key column "${c.name}.${m.name}" is missing "ref" ("parent_table.parent_column").`);const{toTable:f,toColumn:y}=re(m.ref);if(f===c.name)throw new S("SELF_REFERENCE",`Self-referencing FK detected on "${c.name}.${m.name}" -> "${f}.${y}".`,[c.name,c.name]);if(!t.has(f))throw new S("UNKNOWN_REF_TABLE",`Foreign key "${c.name}.${m.name}" references unknown table "${f}".`);const x=e.get(f);if(!x||!x.has(y))throw new S("UNKNOWN_REF_COLUMN",`Foreign key "${c.name}.${m.name}" references unknown column "${f}.${y}".`);i.push({fromTable:c.name,fromColumn:m.name,toTable:f,toColumn:y}),a.get(c.name).add(f),r.get(f).add(c.name)}const s=new Map,l=new Map;n.tables.forEach((c,m)=>{s.set(c.name,a.get(c.name).size),l.set(c.name,m)});const o=[],u=[];let d=n.tables.map(c=>c.name).filter(c=>(s.get(c)??0)===0);for(;d.length>0;){const c=[...d].sort((h,f)=>(l.get(h)??0)-(l.get(f)??0));u.push(c);const m=[];for(const h of c){o.push(h);for(const f of r.get(h)??[]){const y=(s.get(f)??1)-1;s.set(f,y),y===0&&m.push(f)}}d=m}if(o.length!==n.tables.length){const c=n.tables.map(h=>h.name).filter(h=>!o.includes(h)),m=ye(c,a);throw new S("FK_CYCLE",`Foreign-key cycle detected: ${m.join(" -> ")}`,m)}return{order:o,waves:u,edges:i}}function N(n){return String(n).padStart(2,"0")}function $e(n){return String(n).padStart(3,"0")}function Y(n,t=2023,e=2026){const i=Date.UTC(t,0,1,0,0,0),a=Date.UTC(e,11,31,23,59,59),r=Math.min(i,a),s=Math.max(i,a),l=r+Math.floor(n.next()*(s-r+1));return new Date(l)}function G(n,t,e,i){switch(n.type){case"uuid":return e.uuidV7();case"serial_id":return t+1+i;case"first_name":return e.pick(j);case"last_name":return e.pick(O);case"name":return`${e.pick(j)} ${e.pick(O)}`;case"company":return`${e.pick(me)} ${e.pick(pe)}`;case"username":{const a=`${e.pick(j).toLowerCase()}_${e.pick(O).toLowerCase()}`,r=e.int(10,999)+i*7;return`${a}${r}`}case"email":{const a=n.domain??e.pick(Q),r=`${e.pick(j).toLowerCase()}.${e.pick(O).toLowerCase()}`,s=i>0?`.${t+1+i}`:`.${e.int(1,999)}`;return`${r}${s}@${a}`}case"ipv4_rfc5737":return`192.0.2.${e.int(1,254)}`;case"iso_date":{const a=Y(e,n.minYear??2023,n.maxYear??2026);return`${a.getUTCFullYear()}-${N(a.getUTCMonth()+1)}-${N(a.getUTCDate())}`}case"iso_datetime":{const a=Y(e,n.minYear??2023,n.maxYear??2026);return`${a.getUTCFullYear()}-${N(a.getUTCMonth()+1)}-${N(a.getUTCDate())}T${N(a.getUTCHours())}:${N(a.getUTCMinutes())}:${N(a.getUTCSeconds())}.${$e(a.getUTCMilliseconds())}Z`}case"money_cents":{const a=n.min??499,r=n.max??49999;if(n.distribution==="pareto")return Math.round(e.pareto(Math.max(1,a),1.6,r));if(n.distribution==="gaussian"){const s=n.mean??(a+r)/2,l=n.stdDev??Math.max(1,(r-a)/6),o=Math.round(e.gaussian(s,l));return Math.max(a,Math.min(r,o))}return e.int(a,r)}case"enum":{const r=(n.values&&n.values.length>0?n.values:["alpha","beta","gamma"]).map(s=>typeof s=="string"?{value:s,weight:1}:s);return e.weighted(r)}case"semver":{const a=e.int(0,4),r=e.int(0,19),s=e.int(0,39);return`${a}.${r}.${s}`}case"slug":{const a=e.pick(B),r=e.pick(V),s=e.int(100,9999)+i*13;return`${a}-${r}-${s}`}case"lat_lng":{const a=e.float(-60,65,5),r=e.float(-140,145,5);return`${a.toFixed(5)},${r.toFixed(5)}`}case"sku":{const a=(n.prefix??"SKU").toUpperCase().replace(/[^A-Z0-9]/g,"")||"SKU",r="ABCDEFGHJKLMNPQRSTUVWXYZ",s=r[e.int(0,r.length-1)]+r[e.int(0,r.length-1)]+r[e.int(0,r.length-1)],l=String((e.int(1,9999)+i*17)%1e4).padStart(4,"0");return`${a}-${s}-${l}`}case"bool":return e.bool(n.trueProbability??.5);case"int_range":{const a=Math.trunc(n.min??1),r=Math.trunc(n.max??100);if(n.distribution==="zipf"){const s=Math.max(1,r-a+1);return a+e.zipfIndex(s,n.zipfExponent??1.2)}if(n.distribution==="gaussian"){const s=n.mean??(a+r)/2,l=n.stdDev??Math.max(1,(r-a)/6);return Math.max(a,Math.min(r,Math.round(e.gaussian(s,l))))}return e.int(a,r)}case"float_range":{const a=n.min??0,r=n.max??100,s=n.precision??2;if(n.distribution==="gaussian"){const l=n.mean??(a+r)/2,o=n.stdDev??Math.max(.01,(r-a)/6),u=Math.max(a,Math.min(r,e.gaussian(l,o))),d=10**s;return Math.round(u*d)/d}return e.float(a,r,s)}case"phone_555":return`+1-555-${String(e.int(100,199)).padStart(4,"0")}`;case"url_example":{const a=n.domain??e.pick(Q),r=e.pick(V),s=`${e.pick(B)}-${e.int(10,999)+i}`;return`https://${a}/${r}/${s}`}case"country_code":return e.pick(he);case"text_sentence":return`${e.pick(fe)} ${e.pick(be)} ${e.pick(ge)}`;case"fk":throw new Error("FK values are resolved via parent table lookup.")}}function Se(n,t){var u;const e=t.rowScale!==void 0&&t.rowScale>0?t.rowScale:1,i=ve(n),a=new D(t.seed),r={};for(const d of n.tables)r[d.name]=d;const s={};let l=0;for(const d of i.order){const c=r[d],m=a.fork(`table:${d}`),h=c.rows===0?0:Math.max(1,Math.round(c.rows*e)),f=new Map,y=new Map,x=new Map,E=new Map;for(const g of c.columns)if(y.set(g.name,m.fork(`col:${g.name}`)),(g.primaryKey||g.unique)&&f.set(g.name,new Set),g.type==="fk"||g.ref){const{toTable:_,toColumn:b}=re(g.ref),T=(s[_]??[]).map(L=>L[b]??null).filter(L=>L!==null);x.set(g.name,T),(g.unique||g.primaryKey)&&E.set(g.name,y.get(g.name).shuffle(T))}const F=[];for(let g=0;g<h;g+=1){const _={};for(const b of c.columns){const k=y.get(b.name),T=b.primaryKey?0:Math.max(0,Math.min(1,b.nullableRate??0));if(T>0&&k.bool(T)){_[b.name]=null;continue}if(b.type==="fk"||!!b.ref){const w=x.get(b.name)??[];if(w.length===0)throw new S("EMPTY_PARENT_TABLE",`Cannot satisfy non-null FK "${d}.${b.name}" -> "${b.ref}": parent column has 0 non-null values.`);if(b.unique||b.primaryKey){const C=E.get(b.name);if(C.length===0)throw new S("UNIQUE_EXHAUSTED",`Unique FK "${d}.${b.name}" exhausted available parent keys (${w.length}) on row ${g+1}.`);const K=C.pop();(u=f.get(b.name))==null||u.add(String(K)),_[b.name]=K;continue}let z;b.distribution==="zipf"?z=w[k.zipfIndex(w.length,b.zipfExponent??1.2)]:b.distribution==="sequential"?z=w[g%w.length]:z=k.pick(w),_[b.name]=z;continue}const q=f.get(b.name);if(!q){_[b.name]=G(b,g,k,0);continue}const J=64;let P;for(let w=0;w<J;w+=1){const z=G(b,g,k,w),C=`${typeof z}:${String(z)}`;if(!q.has(C)){q.add(C),P=z;break}}if(P===void 0)throw new S("UNIQUE_EXHAUSTED",`Could not satisfy unique constraint on "${d}.${b.name}" after ${J} attempts (row ${g+1}).`);_[b.name]=P}F.push(_)}s[d]=F,l+=F.length}const o=we(n,s);return{schemaName:n.name,seed:t.seed,seedUint32:a.seedUint32,rowScale:e,topologicalOrder:i.order,waves:i.waves,edges:i.edges,tables:s,tableSpecs:r,integrity:o,totalRows:l}}function we(n,t){const e=[];let i=0,a=0,r=0,s=0;const l=new Map;for(const o of n.tables){const u=t[o.name]??[];for(const d of o.columns){const c=new Set;for(const m of u){const h=m[d.name];h!=null&&c.add(`${typeof h}:${String(h)}`)}l.set(`${o.name}.${d.name}`,c)}}for(const o of n.tables){const u=t[o.name]??[];for(const d of o.columns){if(d.primaryKey||d.unique){const c=new Set;for(let m=0;m<u.length;m+=1){const h=u[m][d.name];if(h==null){d.primaryKey&&(s+=1,e.push(`NULL primary key at ${o.name}[${m}].${d.name}`));continue}const f=`${typeof h}:${String(h)}`;c.has(f)?(d.primaryKey?s+=1:r+=1,e.push(`Duplicate unique value "${String(h)}" at ${o.name}[${m}].${d.name}`)):c.add(f)}}if(d.type==="fk"||d.ref){if(!d.ref)continue;const c=l.get(d.ref);for(let m=0;m<u.length;m+=1){const h=u[m][d.name];if(h==null)continue;i+=1;const f=`${typeof h}:${String(h)}`;(!c||!c.has(f))&&(a+=1,e.push(`Orphan FK at ${o.name}[${m}].${d.name}=${String(h)} (missing in ${d.ref})`))}}}}return{valid:e.length===0,checkedFkValues:i,orphanCount:a,uniqueViolations:r,primaryKeyViolations:s,violations:e}}const M=["empty_whitespace","max_length","unicode_i18n","temporal_edge","sql_escape","numeric_boundary","nested_json","csv_rfc4180"],H={empty_whitespace:"Empty & Whitespace",max_length:"Max-Length Strings",unicode_i18n:"Unicode CJK / RTL / Emoji",temporal_edge:"Leap-Day & DST Timestamps",sql_escape:"SQL Quote & Escaping",numeric_boundary:"NaN & Extreme Numerics",nested_json:"Deeply Nested JSON",csv_rfc4180:"RFC-4180 CSV Edge Cases"},xe=new TextEncoder;function ie(n){return xe.encode(n).length}function _e(n,t){let e={leaf:t,depth:n,flag:!0,values:[0,-1,null]};for(let i=n-1;i>=1;i-=1)e={level:i,child:e};return e}function A(n,t){const e="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-",i=new Array(n);for(let a=0;a<n;a+=1)i[a]=e[t.int(0,e.length-1)];return i.join("")}function ze(n,t,e,i,a,r,s,l){let o;return typeof s=="string"?o=s:typeof s=="number"?o=Object.is(s,-0)?"-0":String(s):o=JSON.stringify(s),{id:`FUZZ-${String(n).padStart(3,"0")}`,category:t,label:e,risk:i,targetSurface:a,valueType:r,payload:s,serialized:o,charLength:o.length,byteLength:ie(o),expectation:l}}function Ne(n={}){const t=n.seed??"mockloom-fuzz-v1",e=new D(t),i=n.categories&&n.categories.length>0?[...new Set(n.categories)]:[...M],a=Math.max(64,Math.min(65535,Math.trunc(n.maxStringLength??1024))),r=Math.max(2,Math.min(64,Math.trunc(n.jsonNestingDepth??16))),s=[];let l=1;const o=(c,m,h,f,y,x,E)=>{s.push(ze(l,c,m,h,f,y,x,E)),l+=1},u=new Set(i);if(u.has("empty_whitespace")&&(o("empty_whitespace","Empty string","medium","Required Field Validator","string","","Reject on required fields or preserve as empty string (never coerce to NULL silently)."),o("empty_whitespace","Spaces, tabs & CRLF only","medium","Trim & Normalization","string",`   	\r
   `,"Trim or reject blank-only input consistently across client and server."),o("empty_whitespace","Zero-width & NBSP invisible chars","high","Unicode Whitespace Validator","string","​ \uFEFF","Detect invisible code points so blank identifiers cannot bypass validation.")),u.has("max_length")){const c=A(255,e.fork("max-255")),m=A(256,e.fork("max-256")),h=A(a,e.fork("max-custom")),f="測".repeat(Math.min(256,Math.max(64,Math.floor(a/4))));o("max_length","VARCHAR(255) exact upper boundary","medium","SQL Column Length","string",c,"Accept without truncation at exact 255-character limit."),o("max_length","VARCHAR(255) + 1 overflow (256 chars)","high","Off-by-One Truncation","string",m,"Return structured validation error rather than silent truncation."),o("max_length",`Configured stress length (${a} chars)`,"high","Buffer & Payload Limits","string",h,"Enforce request/field size cap without regex catastrophic backtracking."),o("max_length",`Multi-byte UTF-8 expansion (${f.length} chars / ${ie(f)} bytes)`,"high","Byte vs Code-Unit Quota","string",f,"Distinguish UTF-8 byte length from UTF-16 character length cleanly.")}if(u.has("unicode_i18n")&&(o("unicode_i18n","CJK multilingual sample (zh/ja/ko)","medium","UTF-8 Encoding & Collation","string","中文測試・日本語テスト・한국어검증","Round-trip identically without mojibake across JSON, CSV, and SQL."),o("unicode_i18n","RTL Arabic & Hebrew bidirectional text","high","BiDi Rendering & Storage","string","مرحبا بالعالم — שלום עולם 2026","Preserve logical code-point order without corrupting surrounding delimiters."),o("unicode_i18n","ZWJ family/flag emoji & surrogate pairs","high","UTF-16 Surrogate Slicing","string","👩‍💻 🏳️‍🌈 🧪 𝄞","Never split surrogate pairs or ZWJ grapheme clusters during truncation."),o("unicode_i18n","Combining diacritic NFD vs NFC","medium","Unicode Normalization","string","café vs café","Normalize or compare consistently for unique-key and search matching.")),u.has("temporal_edge")&&(o("temporal_edge","Leap day end-of-day UTC","medium","ISO-8601 Calendar Parser","timestamp","2024-02-29T23:59:59.999Z","Accept valid leap day and preserve millisecond precision in UTC."),o("temporal_edge","Invalid non-leap Feb 29 rejection probe","high","Strict Date Validation","timestamp","2025-02-29T12:00:00Z","Reject invalid calendar date rather than rolling over to March 1 silently."),o("temporal_edge","DST spring-forward local gap (America/New_York)","high","Timezone & DST Conversion","timestamp","2026-03-08T02:30:00-05:00","Handle nonexistent local wall-clock hour deterministically."),o("temporal_edge","Signed 32-bit Unix epoch overflow (Y2K38)","high","64-bit Timestamp Storage","timestamp","2038-01-19T03:14:08Z","Store using 64-bit timestamps without wrapping to 1901."),o("temporal_edge","Extreme ISO offset (+14:00 Kiribati)","low","Offset Parser","timestamp","2026-12-31T23:45:00+14:00","Convert offset accurately to UTC date rollover.")),u.has("sql_escape")){const c=e.fork("sql-tag").int(100,999);o("sql_escape","Apostrophe surname (classic quote break)","medium","SQL String Quoting","string","O'Reilly & D'Angelo","Double single quotes cleanly in SQL literals and preserve exact string via parameterized queries."),o("sql_escape","SQL comment & statement terminator probe","high","SQL Escaping & Parameterization","string",`fixture_${c}'); -- harmless_comment`,"Treat strictly as inert literal data, never as executable SQL syntax."),o("sql_escape","Backslash & LIKE wildcard characters","medium","MySQL Backslash & LIKE Escape","string","C:\\temp\\%_wildcard\\path","Escape backslashes in MySQL and escape %/_ in LIKE clauses."),o("sql_escape","Double quotes & multiline SQL string","medium","Identifier vs Literal Quoting","string",`line1 "quoted"
line2 'single'`,"Preserve embedded quotes and newlines cleanly across SQL dialects.")}if(u.has("numeric_boundary")&&(o("numeric_boundary","IEEE-754 NaN","high","JSON / SQL Numeric Coercion","number",Number.NaN,"Reject or serialize explicitly; never emit invalid bare NaN into JSON or SQL."),o("numeric_boundary","IEEE-754 +Infinity","high","Numeric Finite Guard","number",Number.POSITIVE_INFINITY,"Guard with Number.isFinite before persistence or division."),o("numeric_boundary","Negative zero (-0)","low","Equality & Serialization","number",-0,"Normalize -0 to 0 before hashing, formatting, or signing payloads."),o("numeric_boundary","JS MAX_SAFE_INTEGER (2^53 - 1)","high","64-bit Precision Boundary","number",Number.MAX_SAFE_INTEGER,"Preserve exact integer without float rounding; use string/BigInt for larger IDs."),o("numeric_boundary","JS MIN_SAFE_INTEGER (-(2^53 - 1))","high","64-bit Negative Boundary","number",Number.MIN_SAFE_INTEGER,"Preserve sign and full 53-bit mantissa without overflow."),o("numeric_boundary","Signed Int32 upper boundary (2147483647)","medium","32-bit Integer Column Overflow","number",2147483647,"Verify +1 increments do not wrap into negative Int32 values."),o("numeric_boundary","IEEE-754 decimal drift (0.1 + 0.2)","medium","Currency & Floating-Point Math","number",.1+.2,"Use integer minor units (cents) rather than binary float arithmetic for money.")),u.has("nested_json")){const c=`seed-${e.fork("json-leaf").int(1e3,9999)}`,m=_e(r,c);o("nested_json",`Deeply nested JSON object (depth=${r})`,"high","Recursive JSON Parser Depth Cap","json",m,"Parse safely within configured recursion depth limit without stack overflow."),o("nested_json","Reserved JS object property names","high","Prototype-Safe Key Lookup","json",{constructor:"safe-value",toString:"not-a-function",hasOwnProperty:!1,valueOf:42},"Use Map or Object.hasOwn so built-in Object.prototype names never collide."),o("nested_json","Mixed-type heterogeneous array payload","medium","Strict Schema Validator","json",{items:[null,!0,0,"",{nested:["a","b"]}]},"Validate element schemas explicitly instead of assuming homogeneous arrays.")}u.has("csv_rfc4180")&&(o("csv_rfc4180","Embedded comma, double quotes & CRLF","high","RFC-4180 CSV Quoting","string",`Acme, "North"\r
Division, West`,"Wrap field in double quotes and double internal quotes per RFC 4180."),o("csv_rfc4180","Spreadsheet formula prefix (=SUM test)","high","CSV Formula Neutralization","string","=SUM(A1:A2)","Prefix leading =/+/-/@ when exporting spreadsheets for untrusted CSV consumers."));const d={empty_whitespace:0,max_length:0,unicode_i18n:0,temporal_edge:0,sql_escape:0,numeric_boundary:0,nested_json:0,csv_rfc4180:0};for(const c of s)d[c.category]+=1;return{seed:t,seedUint32:e.seedUint32,categories:i,maxStringLength:a,jsonNestingDepth:r,fixtures:s,countsByCategory:d}}function Ee(n){return/[",\r\n]/.test(n)?`"${n.replace(/"/g,'""')}"`:n}function Z(n,t){if(t==="json"){const i=n.fixtures.map(a=>({id:a.id,category:a.category,label:a.label,risk:a.risk,targetSurface:a.targetSurface,valueType:a.valueType,serialized:a.serialized,charLength:a.charLength,byteLength:a.byteLength,expectation:a.expectation}));return JSON.stringify({generator:"MockLoom Studio Fuzz Matrix",version:"1.0.0",seed:n.seed,count:i.length,fixtures:i},null,2)}if(t==="ndjson")return n.fixtures.map(i=>JSON.stringify({id:i.id,category:i.category,label:i.label,risk:i.risk,valueType:i.valueType,serialized:i.serialized,charLength:i.charLength,byteLength:i.byteLength})).join(`
`);if(t==="csv"){const a=[["id","category","label","risk","targetSurface","valueType","charLength","byteLength","serialized"].join(",")];for(const r of n.fixtures)a.push([r.id,r.category,r.label,r.risk,r.targetSurface,r.valueType,String(r.charLength),String(r.byteLength),r.serialized].map(Ee).join(","));return a.join(`\r
`)}const e=n.fixtures.map(i=>{const a=typeof i.payload=="number"?Number.isNaN(i.payload)?"Number.NaN":i.payload===Number.POSITIVE_INFINITY?"Number.POSITIVE_INFINITY":Object.is(i.payload,-0)?"-0":String(i.payload):JSON.stringify(i.payload);return`  { id: ${JSON.stringify(i.id)}, category: ${JSON.stringify(i.category)}, label: ${JSON.stringify(i.label)}, value: ${a} },`});return[`// Generated by MockLoom Studio v1.0.0 (seed: ${String(n.seed)})`,"export interface FuzzCase {","  readonly id: string;","  readonly category: string;","  readonly label: string;","  readonly value: unknown;","}","","export const fuzzCases: readonly FuzzCase[] = [",...e,"];"].join(`
`)}function W(n,t){return t==="mysql"?`\`${n.replace(/`/g,"``")}\``:`"${n.replace(/"/g,'""')}"`}function ke(n,t){if(n==null)return"NULL";if(typeof n=="boolean")return t==="sqlite"?n?"1":"0":n?"TRUE":"FALSE";if(typeof n=="number")return Number.isFinite(n)?Object.is(n,-0)?"0":String(n):"NULL";if(t==="mysql")return`'${n.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\0/g,"\\0").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}'`;if(t==="postgresql"){const i=n.replace(/\0/g,"");return/[\r\n\t]/.test(i)?`E'${i.replace(/\\/g,"\\\\").replace(/'/g,"''").replace(/\r/g,"\\r").replace(/\n/g,"\\n").replace(/\t/g,"\\t")}'`:`'${i.replace(/'/g,"''")}'`}const e=n.replace(/\0/g,"");return/[\r\n]/.test(e)?e.split(/(\r|\n)/).filter(a=>a.length>0).map(a=>a===`
`?"char(10)":a==="\r"?"char(13)":`'${a.replace(/'/g,"''")}'`).join(" || "):`'${e.replace(/'/g,"''")}'`}function Te(n,t={}){const e=t.dialect??"postgresql",i=Math.max(1,Math.trunc(t.batchSize??25)),a=t.includeTransaction??!0,r=t.includeHeaderComment??!0,s=t.tableNames?n.topologicalOrder.filter(o=>t.tableNames.includes(o)):n.topologicalOrder,l=[];r&&(l.push(`-- MockLoom Studio v1.0.0 | Schema: ${n.schemaName} | Dialect: ${e} | Seed: ${String(n.seed)}`),l.push(`-- Topological FK order: ${s.join(" -> ")}`),l.push("")),a&&(e==="mysql"?l.push("START TRANSACTION;"):e==="sqlite"?l.push("BEGIN TRANSACTION;"):l.push("BEGIN;"),l.push(""));for(const o of s){const u=n.tableSpecs[o],d=n.tables[o]??[];if(!u||d.length===0)continue;const c=u.columns.map(f=>f.name),m=W(o,e),h=c.map(f=>W(f,e)).join(", ");l.push(`-- Table: ${o} (${d.length} rows)`);for(let f=0;f<d.length;f+=i){const x=d.slice(f,f+i).map(E=>`  (${c.map(g=>ke(E[g],e)).join(", ")})`);l.push(`INSERT INTO ${m} (${h}) VALUES`),l.push(`${x.join(`,
`)};`)}l.push("")}return a&&l.push("COMMIT;"),l.join(`
`).trimEnd()+`
`}const Ce=/^[=+\-@\t\r]/;function X(n,t=!1){if(n==null)return"";let e=typeof n=="string"?n:String(n);return t&&typeof n=="string"&&Ce.test(e)&&(e=`'${e}`),/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function Me(n,t,e){const i=n.columns.map(r=>r.name),a=[i.map(r=>X(r,!1)).join(",")];for(const r of t)a.push(i.map(s=>X(r[s],e)).join(","));return a.join(`\r
`)}function Fe(n,t={}){const e=t.neutralizeFormulas??!1,i=t.tableName??n.topologicalOrder[0];return!i||!n.tableSpecs[i]?"":Me(n.tableSpecs[i],n.tables[i]??[],e)}function Le(n,t={}){const e=t.pretty===!1?0:2;if(t.tableName)return JSON.stringify(n.tables[t.tableName]??[],null,e);const i={};for(const a of n.topologicalOrder)i[a]=n.tables[a]??[];return JSON.stringify({meta:{generator:"MockLoom Studio",version:"1.0.0",schema:n.schemaName,seed:n.seed,topologicalOrder:n.topologicalOrder,totalRows:n.totalRows,fkIntegrityValid:n.integrity.valid},tables:i},null,e)}function je(n,t={}){const e=[];if(t.tableName){for(const i of n.tables[t.tableName]??[])e.push(JSON.stringify(i));return e.join(`
`)}for(const i of n.topologicalOrder)for(const a of n.tables[i]??[])e.push(JSON.stringify({_table:i,...a}));return e.join(`
`)}function ee(n){return n.trim().replace(/[^a-zA-Z0-9_]/g,"_").replace(/_+([a-zA-Z0-9])/g,(t,e)=>e.toUpperCase()).replace(/^[A-Z]/,t=>t.toLowerCase())}function Oe(n,t){return n==null?"null":t==="iso_datetime"&&typeof n=="string"?`new Date(${JSON.stringify(n)})`:JSON.stringify(n)}function Re(n,t={}){const e=t.mode??"createMany",i=t.includeCleanup??!1,a=["// Generated by MockLoom Studio v1.0.0",`// Schema: ${n.schemaName} | Seed: ${String(n.seed)}`,`// Topological FK order: ${n.topologicalOrder.join(" -> ")}`,"import { PrismaClient } from '@prisma/client';","","const prisma = new PrismaClient();","","async function main(): Promise<void> {"];if(i){a.push("  // Clear child tables before parent tables (reverse topological order)");for(const r of[...n.topologicalOrder].reverse()){const s=ee(r);a.push(`  await prisma.${s}.deleteMany();`)}a.push("")}for(const r of n.topologicalOrder){const s=n.tableSpecs[r],l=n.tables[r]??[];if(!s||l.length===0)continue;const o=ee(r),u=new Map(s.columns.map(c=>[c.name,c.type])),d=l.map(c=>`    { ${s.columns.map(h=>{const f=Oe(c[h.name],u.get(h.name)??"text_sentence");return`${JSON.stringify(h.name)}: ${f}`}).join(", ")} }`);a.push(`  // Seed ${r} (${l.length} rows)`),e==="createMany"?(a.push(`  await prisma.${o}.createMany({`),a.push("    data: ["),a.push(`${d.join(`,
`)},`),a.push("    ],"),a.push("  });")):(a.push("  for (const record of ["),a.push(`${d.join(`,
`)},`),a.push("  ]) {"),a.push(`    await prisma.${o}.create({ data: record });`),a.push("  }")),a.push("")}return a.push("}"),a.push(""),a.push("main()"),a.push("  .catch((err: unknown) => {"),a.push('    console.error("Prisma seed failed:", err);'),a.push("    process.exitCode = 1;"),a.push("  })"),a.push("  .finally(async () => {"),a.push("    await prisma.$disconnect();"),a.push("  });"),a.join(`
`)+`
`}const I=[{id:"ecommerce-orders",label:"E-Commerce Orders",summary:"4-table retail graph (customers -> products -> orders -> order_items) with Zipf customer ordering and RFC-safe contacts.",defaultSeed:"ecom-loom-2026",schema:{id:"ecommerce-orders",name:"E-Commerce Orders",description:"Customers, catalog products, orders, and line items with strict FK referential integrity.",tables:[{name:"customers",rows:12,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"full_name",type:"name"},{name:"email",type:"email",unique:!0,domain:"example.com"},{name:"phone",type:"phone_555"},{name:"country",type:"country_code"},{name:"signup_ip",type:"ipv4_rfc5737"},{name:"tier",type:"enum",values:[{value:"standard",weight:65},{value:"pro",weight:25},{value:"vip",weight:10}]},{name:"created_at",type:"iso_datetime",minYear:2024,maxYear:2026}]},{name:"products",rows:10,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"sku",type:"sku",unique:!0,prefix:"PRD"},{name:"slug",type:"slug",unique:!0},{name:"category",type:"enum",values:["hardware","accessories","audio","storage","peripherals"]},{name:"unit_price_cents",type:"money_cents",min:999,max:39900,distribution:"pareto"},{name:"in_stock",type:"bool",trueProbability:.85},{name:"firmware_version",type:"semver"}]},{name:"orders",rows:20,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"customer_id",type:"fk",ref:"customers.id",distribution:"zipf",zipfExponent:1.25},{name:"status",type:"enum",values:[{value:"paid",weight:55},{value:"shipped",weight:25},{value:"pending",weight:12},{value:"refunded",weight:8}]},{name:"total_cents",type:"money_cents",min:1499,max:98e3,distribution:"gaussian"},{name:"shipping_coords",type:"lat_lng"},{name:"promo_code",type:"enum",values:["WELCOME10","LOOM15","SHIPFREE"],nullableRate:.55},{name:"ordered_at",type:"iso_datetime",minYear:2025,maxYear:2026}]},{name:"order_items",rows:32,columns:[{name:"id",type:"serial_id",primaryKey:!0},{name:"order_id",type:"fk",ref:"orders.id",distribution:"uniform"},{name:"product_id",type:"fk",ref:"products.id",distribution:"zipf",zipfExponent:1.15},{name:"quantity",type:"int_range",min:1,max:6,distribution:"zipf",zipfExponent:1.35},{name:"line_total_cents",type:"money_cents",min:999,max:89900}]}]}},{id:"saas-multi-tenant",label:"SaaS Multi-Tenant",summary:"Multi-tenant hierarchy (organizations -> users -> projects -> audit_events) with nullable FKs and RFC-5737 audit IPs.",defaultSeed:"saas-tenant-42",schema:{id:"saas-multi-tenant",name:"SaaS Multi-Tenant",description:"Organizations, members, workspaces/projects, and security audit trail events.",tables:[{name:"organizations",rows:8,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"org_name",type:"company"},{name:"slug",type:"slug",unique:!0},{name:"plan",type:"enum",values:[{value:"free",weight:50},{value:"team",weight:35},{value:"enterprise",weight:15}]},{name:"portal_url",type:"url_example",domain:"example.org"},{name:"created_on",type:"iso_date",minYear:2023,maxYear:2026}]},{name:"users",rows:20,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"org_id",type:"fk",ref:"organizations.id",distribution:"zipf"},{name:"username",type:"username",unique:!0},{name:"email",type:"email",unique:!0,domain:"example.org"},{name:"role",type:"enum",values:[{value:"member",weight:65},{value:"admin",weight:25},{value:"owner",weight:10}]},{name:"mfa_enabled",type:"bool",trueProbability:.75},{name:"last_login_ip",type:"ipv4_rfc5737",nullableRate:.15}]},{name:"projects",rows:14,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"org_id",type:"fk",ref:"organizations.id",distribution:"uniform"},{name:"owner_id",type:"fk",ref:"users.id",distribution:"uniform"},{name:"slug",type:"slug",unique:!0},{name:"api_version",type:"semver"},{name:"monthly_budget_cents",type:"money_cents",min:5e3,max:25e4,distribution:"gaussian"},{name:"archived",type:"bool",trueProbability:.15}]},{name:"audit_events",rows:28,columns:[{name:"id",type:"serial_id",primaryKey:!0},{name:"org_id",type:"fk",ref:"organizations.id",distribution:"zipf"},{name:"actor_user_id",type:"fk",ref:"users.id",nullableRate:.1},{name:"project_id",type:"fk",ref:"projects.id",nullableRate:.2},{name:"action",type:"enum",values:["project.created","member.invited","policy.updated","export.completed","key.rotated"]},{name:"source_ip",type:"ipv4_rfc5737"},{name:"summary",type:"text_sentence"},{name:"occurred_at",type:"iso_datetime",minYear:2025,maxYear:2026}]}]}},{id:"university-enrollment",label:"University Course Enrollment",summary:"5-table academic DAG (departments -> instructors, courses, students -> enrollments) with Gaussian GPA and Zipf course popularity.",defaultSeed:"campus-term-2026",schema:{id:"university-enrollment",name:"University Course Enrollment",description:"Academic departments, faculty instructors, course catalog, students, and term enrollments.",tables:[{name:"departments",rows:6,columns:[{name:"id",type:"serial_id",primaryKey:!0},{name:"dept_code",type:"sku",unique:!0,prefix:"DEPT"},{name:"faculty_group",type:"enum",values:["Computing","Mathematics","Engineering","Design","Sciences","Economics"]},{name:"campus_coords",type:"lat_lng"},{name:"founded_on",type:"iso_date",minYear:1990,maxYear:2020}]},{name:"instructors",rows:10,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"department_id",type:"fk",ref:"departments.id",distribution:"uniform"},{name:"full_name",type:"name"},{name:"email",type:"email",unique:!0,domain:"example.org"},{name:"tenured",type:"bool",trueProbability:.6}]},{name:"courses",rows:14,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"department_id",type:"fk",ref:"departments.id",distribution:"uniform"},{name:"instructor_id",type:"fk",ref:"instructors.id",distribution:"uniform"},{name:"course_code",type:"sku",unique:!0,prefix:"CRS"},{name:"credits",type:"int_range",min:2,max:4},{name:"syllabus_url",type:"url_example",domain:"example.org"}]},{name:"students",rows:24,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"major_department_id",type:"fk",ref:"departments.id",distribution:"zipf"},{name:"first_name",type:"first_name"},{name:"last_name",type:"last_name"},{name:"email",type:"email",unique:!0,domain:"example.com"},{name:"gpa",type:"float_range",min:2,max:4,precision:2,distribution:"gaussian",mean:3.35,stdDev:.42},{name:"grad_year",type:"int_range",min:2026,max:2030}]},{name:"enrollments",rows:36,columns:[{name:"id",type:"serial_id",primaryKey:!0},{name:"student_id",type:"fk",ref:"students.id",distribution:"uniform"},{name:"course_id",type:"fk",ref:"courses.id",distribution:"zipf",zipfExponent:1.2},{name:"term",type:"enum",values:["2026-Spring","2026-Fall","2027-Spring"]},{name:"grade_points",type:"float_range",min:1,max:4,precision:2,nullableRate:.2},{name:"enrolled_at",type:"iso_datetime",minYear:2025,maxYear:2026}]}]}}];function R(n){return JSON.parse(JSON.stringify(n))}function te(n){return I.find(t=>t.id===n)??I[0]}function p(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ie(n,t=96){const e=n.replace(/\r/g,"\\r").replace(/\n/g,"\\n").replace(/\t/g,"\\t").replace(/\u200B/g,"\\u200B").replace(/\u00A0/g,"\\u00A0").replace(/\uFEFF/g,"\\uFEFF");return e.length<=t?e:`${e.slice(0,t)}…`}function ae(n,t,e){const i=new Blob([t],{type:e}),a=URL.createObjectURL(i),r=document.createElement("a");r.href=a,r.download=n,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(a)}async function U(n){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(n),!0}catch{}return!1}class De{constructor(t){$(this,"root");$(this,"state");$(this,"dataset",null);$(this,"schemaError",null);$(this,"fuzzResult");$(this,"toastTimer",null);var r;this.root=t;const e=I[0],i=R(e.schema),a=((r=i.tables[0])==null?void 0:r.name)??"";this.state={activeTab:"relational",presetId:e.id,schema:i,seed:e.defaultSeed,seedLocked:!1,rowScale:1,selectedEditTable:a,selectedPreviewTable:a,showJsonEditor:!1,jsonDraft:JSON.stringify(i,null,2),jsonDraftError:null,exportFormat:"sql",sqlDialect:"postgresql",sqlBatchSize:25,sqlIncludeTransaction:!0,exportTableFilter:"__all__",csvNeutralizeFormulas:!0,jsonPretty:!0,prismaMode:"createMany",prismaIncludeCleanup:!1,fuzzSeed:"mockloom-fuzz-2026",fuzzCategories:[...M],fuzzMaxStringLength:1024,fuzzJsonDepth:16,fuzzExportFormat:"json",toastMessage:null},this.fuzzResult=this.computeFuzz(),this.recomputeDataset(),this.attachEvents(),this.render()}getState(){return this.state}getDataset(){return this.dataset}computeFuzz(){return Ne({seed:this.state.fuzzSeed,categories:this.state.fuzzCategories,maxStringLength:this.state.fuzzMaxStringLength,jsonNestingDepth:this.state.fuzzJsonDepth})}recomputeDataset(){var t;try{this.dataset=Se(this.state.schema,{seed:this.state.seed,rowScale:this.state.rowScale}),this.schemaError=null;const e=this.dataset.topologicalOrder;e.includes(this.state.selectedPreviewTable)||(this.state.selectedPreviewTable=e[0]??""),this.state.schema.tables.some(i=>i.name===this.state.selectedEditTable)||(this.state.selectedEditTable=((t=this.state.schema.tables[0])==null?void 0:t.name)??""),this.state.exportTableFilter!=="__all__"&&!e.includes(this.state.exportTableFilter)&&(this.state.exportTableFilter="__all__")}catch(e){this.dataset=null,e instanceof S?this.schemaError=`[${e.code}] ${e.message}`:e instanceof Error?this.schemaError=e.message:this.schemaError="Unknown schema error."}}showToast(t){this.state.toastMessage=t,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.state.toastMessage=null,this.render()},2200),this.render()}computeExportOutput(){if(!this.dataset)return{content:"-- Fix schema validation errors to generate export output.",filename:"mockloom-export.txt",mime:"text/plain;charset=utf-8"};const t=this.state.schema.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"mockloom",e=this.state.exportTableFilter==="__all__"?void 0:this.state.exportTableFilter;switch(this.state.exportFormat){case"sql":return{content:Te(this.dataset,{dialect:this.state.sqlDialect,batchSize:this.state.sqlBatchSize,includeTransaction:this.state.sqlIncludeTransaction,tableNames:e?[e]:void 0}),filename:`${t}-${this.state.sqlDialect}.sql`,mime:"application/sql;charset=utf-8"};case"csv":{const i=e??this.dataset.topologicalOrder[0]??"";return{content:Fe(this.dataset,{tableName:i,neutralizeFormulas:this.state.csvNeutralizeFormulas}),filename:`${t}-${i||"table"}.csv`,mime:"text/csv;charset=utf-8"}}case"json":return{content:Le(this.dataset,{pretty:this.state.jsonPretty,tableName:e}),filename:`${t}${e?`-${e}`:""}.json`,mime:"application/json;charset=utf-8"};case"ndjson":return{content:je(this.dataset,{tableName:e}),filename:`${t}${e?`-${e}`:""}.jsonl`,mime:"application/x-ndjson;charset=utf-8"};case"prisma":return{content:Re(this.dataset,{mode:this.state.prismaMode,includeCleanup:this.state.prismaIncludeCleanup}),filename:"seed.ts",mime:"text/typescript;charset=utf-8"}}}mutateSchema(t){const e=R(this.state.schema);t(e),this.state.schema=e,this.state.jsonDraft=JSON.stringify(e,null,2),this.state.jsonDraftError=null,this.recomputeDataset(),this.render()}attachEvents(){this.root.addEventListener("click",t=>{var a,r;const e=(a=t.target)==null?void 0:a.closest("[data-action]");if(!e)return;switch(e.dataset.action){case"switch-tab":{const s=e.dataset.tab;s&&(this.state.activeTab=s,this.render());break}case"toggle-seed-lock":{this.state.seedLocked=!this.state.seedLocked,this.render();break}case"reroll-seed":{if(this.state.seedLocked){this.showToast("Seed is locked — unlock to reroll.");return}const s=((Date.now()^Math.random()*1048575)>>>0).toString(36);this.state.seed=`loom-${s}`,this.recomputeDataset(),this.render();break}case"reset-preset":{const s=te(this.state.presetId);this.state.schema=R(s.schema),this.state.seedLocked||(this.state.seed=s.defaultSeed),this.state.selectedEditTable=((r=this.state.schema.tables[0])==null?void 0:r.name)??"",this.state.selectedPreviewTable=this.state.selectedEditTable,this.state.jsonDraft=JSON.stringify(this.state.schema,null,2),this.state.jsonDraftError=null,this.recomputeDataset(),this.showToast(`Reset preset: ${s.label}`);break}case"select-edit-table":{const s=e.dataset.table;s&&(this.state.selectedEditTable=s,this.render());break}case"select-preview-table":{const s=e.dataset.table;s&&(this.state.selectedPreviewTable=s,this.render());break}case"add-table":{this.mutateSchema(s=>{const o=`custom_table_${s.tables.length+1}`;s.tables.push({name:o,rows:10,columns:[{name:"id",type:"uuid",primaryKey:!0},{name:"label",type:"slug",unique:!0},{name:"created_at",type:"iso_datetime"}]}),this.state.selectedEditTable=o});break}case"remove-table":{const s=e.dataset.table;if(!s||this.state.schema.tables.length<=1)return;this.mutateSchema(l=>{l.tables=l.tables.filter(o=>o.name!==s)});break}case"add-column":{const s=e.dataset.table;if(!s)return;this.mutateSchema(l=>{const o=l.tables.find(d=>d.name===s);if(!o)return;const u=[...o.columns];u.push({name:`field_${u.length+1}`,type:"text_sentence"}),o.columns=u});break}case"remove-column":{const s=e.dataset.table,l=Number(e.dataset.colIndex);if(!s||!Number.isInteger(l))return;this.mutateSchema(o=>{const u=o.tables.find(d=>d.name===s);!u||u.columns.length<=1||(u.columns=u.columns.filter((d,c)=>c!==l))});break}case"toggle-json-editor":{this.state.showJsonEditor=!this.state.showJsonEditor,this.state.showJsonEditor&&(this.state.jsonDraft=JSON.stringify(this.state.schema,null,2),this.state.jsonDraftError=null),this.render();break}case"apply-json-schema":{const s=this.root.querySelector("#schema-json-textarea"),l=(s==null?void 0:s.value)??this.state.jsonDraft;this.state.jsonDraft=l;try{const o=JSON.parse(l);if(!o||typeof o!="object"||!Array.isArray(o.tables))throw new Error('Schema JSON must contain a "tables" array.');this.state.schema=o,this.state.jsonDraftError=null,this.recomputeDataset(),this.showToast("Schema JSON applied.")}catch(o){this.state.jsonDraftError=o instanceof Error?o.message:"Invalid JSON syntax.",this.render()}break}case"select-export-format":{const s=e.dataset.format;s&&(this.state.exportFormat=s,this.render());break}case"copy-export":{const{content:s}=this.computeExportOutput();U(s).then(l=>{this.showToast(l?"Export copied to clipboard.":"Clipboard unavailable in this context.")});break}case"download-export":{const{content:s,filename:l,mime:o}=this.computeExportOutput();ae(l,s,o),this.showToast(`Downloaded ${l}`);break}case"toggle-fuzz-category":{const s=e.dataset.category;if(!s)return;const l=new Set(this.state.fuzzCategories);l.has(s)?l.size>1&&l.delete(s):l.add(s),this.state.fuzzCategories=M.filter(o=>l.has(o)),this.fuzzResult=this.computeFuzz(),this.render();break}case"select-all-fuzz":{this.state.fuzzCategories=[...M],this.fuzzResult=this.computeFuzz(),this.render();break}case"copy-fuzz-item":{const s=e.dataset.fuzzId,l=this.fuzzResult.fixtures.find(o=>o.id===s);l&&U(l.serialized).then(o=>{this.showToast(o?`Copied ${l.id} payload.`:"Clipboard unavailable.")});break}case"copy-fuzz-export":{const s=Z(this.fuzzResult,this.state.fuzzExportFormat);U(s).then(l=>{this.showToast(l?"Fuzz suite copied.":"Clipboard unavailable.")});break}case"download-fuzz-export":{const s=this.state.fuzzExportFormat,l=Z(this.fuzzResult,s),u={json:{ext:"json",mime:"application/json;charset=utf-8"},ndjson:{ext:"jsonl",mime:"application/x-ndjson;charset=utf-8"},csv:{ext:"csv",mime:"text/csv;charset=utf-8"},vitest:{ext:"ts",mime:"text/typescript;charset=utf-8"}}[s],d=`mockloom-fuzz-matrix.${u.ext}`;ae(d,l,u.mime),this.showToast(`Downloaded ${d}`);break}}}),this.root.addEventListener("change",t=>{var a;const e=t.target;if(!e)return;const i=e.dataset.control;if(i==="preset-select"){const r=e.value,s=te(r);this.state.presetId=s.id,this.state.schema=R(s.schema),this.state.seedLocked||(this.state.seed=s.defaultSeed),this.state.selectedEditTable=((a=this.state.schema.tables[0])==null?void 0:a.name)??"",this.state.selectedPreviewTable=this.state.selectedEditTable,this.state.exportTableFilter="__all__",this.state.jsonDraft=JSON.stringify(this.state.schema,null,2),this.recomputeDataset(),this.render();return}if(i==="seed-input"){if(this.state.seedLocked){this.render();return}this.state.seed=e.value.trim()||"mockloom-seed",this.recomputeDataset(),this.render();return}if(i==="row-scale"){const r=Number(e.value);this.state.rowScale=Number.isFinite(r)&&r>0?r:1,this.recomputeDataset(),this.render();return}if(i==="table-rows"){const r=e.dataset.table,s=Math.max(0,Math.min(500,Math.trunc(Number(e.value)||0)));if(!r)return;this.mutateSchema(l=>{const o=l.tables.find(u=>u.name===r);o&&(o.rows=s)});return}if(i==="col-edit"){const r=e.dataset.table,s=Number(e.dataset.colIndex),l=e.dataset.prop;if(!r||!Number.isInteger(s)||!l)return;this.mutateSchema(o=>{const u=o.tables.find(m=>m.name===r);if(!u)return;const d=[...u.columns],c={...d[s]};if(l==="name")c.name=e.value.trim()||`col_${s+1}`;else if(l==="type"){const m=e.value;if(c.type=m,m!=="fk")delete c.ref;else if(!c.ref){const h=o.tables.find(f=>f.name!==r);h&&h.columns[0]&&(c.ref=`${h.name}.${h.columns[0].name}`)}}else if(l==="primaryKey")c.primaryKey=e.checked;else if(l==="unique")c.unique=e.checked;else if(l==="nullableRate"){const m=Math.max(0,Math.min(100,Number(e.value)||0));c.nullableRate=m/100}else if(l==="ref"){const m=e.value.trim();m?(c.ref=m,c.type="fk"):delete c.ref}d[s]=c,u.columns=d});return}if(i==="sql-dialect"){this.state.sqlDialect=e.value,this.render();return}if(i==="sql-batch-size"){this.state.sqlBatchSize=Math.max(1,Math.trunc(Number(e.value)||25)),this.render();return}if(i==="sql-transaction"){this.state.sqlIncludeTransaction=e.checked,this.render();return}if(i==="export-table-filter"){this.state.exportTableFilter=e.value,this.render();return}if(i==="csv-neutralize"){this.state.csvNeutralizeFormulas=e.checked,this.render();return}if(i==="json-pretty"){this.state.jsonPretty=e.checked,this.render();return}if(i==="prisma-mode"){this.state.prismaMode=e.value,this.render();return}if(i==="prisma-cleanup"){this.state.prismaIncludeCleanup=e.checked,this.render();return}if(i==="fuzz-seed"){this.state.fuzzSeed=e.value.trim()||"mockloom-fuzz-v1",this.fuzzResult=this.computeFuzz(),this.render();return}if(i==="fuzz-max-len"){this.state.fuzzMaxStringLength=Number(e.value)||1024,this.fuzzResult=this.computeFuzz(),this.render();return}if(i==="fuzz-json-depth"){this.state.fuzzJsonDepth=Number(e.value)||16,this.fuzzResult=this.computeFuzz(),this.render();return}i==="fuzz-export-format"&&(this.state.fuzzExportFormat=e.value,this.render())})}renderRelationalTab(){const t=this.state.schema.tables.find(r=>r.name===this.state.selectedEditTable)??this.state.schema.tables[0],e=this.schemaError?`<div class="alert-error" role="alert"><strong>Schema Validation Error:</strong> ${p(this.schemaError)}</div>`:this.dataset?`
          <div class="dag-strip" aria-label="Topological FK generation order">
            ${this.dataset.waves.map((r,s)=>`
                  ${s>0?'<span class="dag-arrow" aria-hidden="true">→</span>':""}
                  <div class="wave-box">
                    <span class="wave-label">W${s+1}</span>
                    <span>${r.map(l=>p(l)).join(", ")}</span>
                  </div>
                `).join("")}
          </div>
          ${this.dataset.edges.length>0?`<div class="edge-list">
                  ${this.dataset.edges.map(r=>`<span class="edge-pill">${p(r.fromTable)}.${p(r.fromColumn)} → ${p(r.toTable)}.${p(r.toColumn)}</span>`).join("")}
                </div>`:'<p class="muted">No foreign-key edges defined yet.</p>'}
        `:"",i=t?`
        <div class="options-row">
          <div class="field-group">
            <label for="edit-table-rows">Base Rows (${p(t.name)})</label>
            <input
              id="edit-table-rows"
              type="number"
              min="0"
              max="500"
              value="${t.rows}"
              data-control="table-rows"
              data-table="${p(t.name)}"
            />
          </div>
          <button class="btn btn-sm" type="button" data-action="add-column" data-table="${p(t.name)}">+ Add Column</button>
          <button
            class="btn btn-sm btn-danger"
            type="button"
            data-action="remove-table"
            data-table="${p(t.name)}"
            ${this.state.schema.tables.length<=1?"disabled":""}
          >Remove Table</button>
        </div>
        <div class="table-scroll">
          <table class="data-grid">
            <thead>
              <tr>
                <th>Column</th>
                <th>Field Type</th>
                <th>PK</th>
                <th>Unique</th>
                <th>Null %</th>
                <th>FK Ref (table.column)</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${t.columns.map((r,s)=>`
                    <tr>
                      <td>
                        <input
                          type="text"
                          value="${p(r.name)}"
                          aria-label="Column name"
                          data-control="col-edit"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          data-prop="name"
                        />
                      </td>
                      <td>
                        <select
                          aria-label="Column field type"
                          data-control="col-edit"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          data-prop="type"
                        >
                          ${de.map(l=>`<option value="${l}" ${r.type===l?"selected":""}>${l}</option>`).join("")}
                        </select>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          aria-label="Primary key"
                          ${r.primaryKey?"checked":""}
                          data-control="col-edit"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          data-prop="primaryKey"
                        />
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          aria-label="Unique"
                          ${r.unique?"checked":""}
                          data-control="col-edit"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          data-prop="unique"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          style="width: 68px"
                          aria-label="Nullable percentage"
                          value="${Math.round((r.nullableRate??0)*100)}"
                          ${r.primaryKey?"disabled":""}
                          data-control="col-edit"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          data-prop="nullableRate"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          placeholder="parent.id"
                          value="${p(r.ref??"")}"
                          aria-label="Foreign key reference"
                          data-control="col-edit"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          data-prop="ref"
                        />
                      </td>
                      <td>
                        <button
                          class="btn btn-sm btn-danger"
                          type="button"
                          data-action="remove-column"
                          data-table="${p(t.name)}"
                          data-col-index="${s}"
                          ${t.columns.length<=1?"disabled":""}
                        >×</button>
                      </td>
                    </tr>
                  `).join("")}
            </tbody>
          </table>
        </div>
      `:"",a=this.dataset?(()=>{const r=this.state.selectedPreviewTable||this.dataset.topologicalOrder[0]||"",s=this.dataset.tableSpecs[r],l=this.dataset.tables[r]??[],o=l.slice(0,25);return`
            <section class="panel">
              <div class="panel-header">
                <div>
                  <h2>Generated Relational Preview</h2>
                  <p class="muted">
                    Showing ${o.length} of ${l.length} rows in <code>${p(r)}</code> · Seed hash <code>0x${this.dataset.seedUint32.toString(16).padStart(8,"0")}</code>
                  </p>
                </div>
                <span class="badge ${this.dataset.integrity.valid?"badge-ok":"badge-danger"}">
                  ${this.dataset.integrity.valid?`100% FK Verified · ${this.dataset.integrity.checkedFkValues} refs · 0 orphans`:`${this.dataset.integrity.orphanCount} FK orphans`}
                </span>
              </div>
              <div class="pill-strip">
                ${this.dataset.topologicalOrder.map(u=>{var c,m;const d=((m=(c=this.dataset)==null?void 0:c.tables[u])==null?void 0:m.length)??0;return`<button type="button" class="pill-btn ${u===r?"active":""}" data-action="select-preview-table" data-table="${p(u)}">${p(u)} (${d})</button>`}).join("")}
              </div>
              <div class="table-scroll">
                <table class="data-grid">
                  <thead>
                    <tr>
                      ${((s==null?void 0:s.columns)??[]).map(u=>`<th>${p(u.name)}${u.primaryKey?" 🔑":""}${u.ref?" 🔗":""}</th>`).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    ${o.map(u=>`
                          <tr>
                            ${((s==null?void 0:s.columns)??[]).map(d=>{const c=u[d.name];return c==null?'<td><span class="cell-null">NULL</span></td>':`<td class="cell-mono">${p(String(c))}</td>`}).join("")}
                          </tr>
                        `).join("")}
                  </tbody>
                </table>
              </div>
            </section>
          `})():"";return`
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Schema Graph &amp; Topological FK Order</h2>
            <p class="muted">Parent tables always synthesize before children. Cycles and invalid FK references are rejected automatically.</p>
          </div>
          <div class="pill-strip">
            <button class="btn btn-sm" type="button" data-action="add-table">+ Add Table</button>
            <button class="btn btn-sm" type="button" data-action="toggle-json-editor">${this.state.showJsonEditor?"Hide JSON":"Edit Schema JSON"}</button>
            <button class="btn btn-sm" type="button" data-action="reset-preset">Reset Preset</button>
          </div>
        </div>
        ${e}
        ${this.state.showJsonEditor?`
              <div class="field-group">
                <label for="schema-json-textarea">Raw Relational Schema JSON</label>
                <textarea id="schema-json-textarea" class="schema-json-area">${p(this.state.jsonDraft)}</textarea>
                ${this.state.jsonDraftError?`<div class="alert-error">${p(this.state.jsonDraftError)}</div>`:""}
                <div class="options-row">
                  <button class="btn btn-primary btn-sm" type="button" data-action="apply-json-schema">Apply Schema JSON</button>
                </div>
              </div>
            `:""}
        <div class="pill-strip" aria-label="Schema tables">
          ${this.state.schema.tables.map(r=>`<button type="button" class="pill-btn ${r.name===(t==null?void 0:t.name)?"active":""}" data-action="select-edit-table" data-table="${p(r.name)}">${p(r.name)} (${r.columns.length} cols)</button>`).join("")}
        </div>
        ${i}
      </section>
      ${a}
    `}renderExportTab(){var l;const{content:t,filename:e}=this.computeExportOutput(),i=new TextEncoder().encode(t).length,a=t.split(`
`).length,r=((l=this.dataset)==null?void 0:l.topologicalOrder)??[],s=(()=>{switch(this.state.exportFormat){case"sql":return`
            <div class="field-group">
              <label for="sql-dialect">SQL Dialect</label>
              <select id="sql-dialect" data-control="sql-dialect">
                <option value="postgresql" ${this.state.sqlDialect==="postgresql"?"selected":""}>PostgreSQL</option>
                <option value="sqlite" ${this.state.sqlDialect==="sqlite"?"selected":""}>SQLite</option>
                <option value="mysql" ${this.state.sqlDialect==="mysql"?"selected":""}>MySQL</option>
              </select>
            </div>
            <div class="field-group">
              <label for="sql-batch-size">Batch Size</label>
              <select id="sql-batch-size" data-control="sql-batch-size">
                ${[1,10,25,100].map(o=>`<option value="${o}" ${this.state.sqlBatchSize===o?"selected":""}>${o} rows / INSERT</option>`).join("")}
              </select>
            </div>
            <label class="checkbox-label">
              <input type="checkbox" data-control="sql-transaction" ${this.state.sqlIncludeTransaction?"checked":""} />
              Wrap in Transaction
            </label>
          `;case"csv":return`
            <div class="field-group">
              <label for="export-table-filter">CSV Table</label>
              <select id="export-table-filter" data-control="export-table-filter">
                ${r.map(o=>`<option value="${p(o)}" ${(this.state.exportTableFilter==="__all__"?r[0]:this.state.exportTableFilter)===o?"selected":""}>${p(o)}</option>`).join("")}
              </select>
            </div>
            <label class="checkbox-label">
              <input type="checkbox" data-control="csv-neutralize" ${this.state.csvNeutralizeFormulas?"checked":""} />
              Neutralize Spreadsheet Formulas (= + - @)
            </label>
          `;case"json":return`
            <div class="field-group">
              <label for="export-table-filter">Scope</label>
              <select id="export-table-filter" data-control="export-table-filter">
                <option value="__all__" ${this.state.exportTableFilter==="__all__"?"selected":""}>All Tables (Bundle)</option>
                ${r.map(o=>`<option value="${p(o)}" ${this.state.exportTableFilter===o?"selected":""}>${p(o)} only</option>`).join("")}
              </select>
            </div>
            <label class="checkbox-label">
              <input type="checkbox" data-control="json-pretty" ${this.state.jsonPretty?"checked":""} />
              Pretty-Print JSON
            </label>
          `;case"ndjson":return`
            <div class="field-group">
              <label for="export-table-filter">Stream Scope</label>
              <select id="export-table-filter" data-control="export-table-filter">
                <option value="__all__" ${this.state.exportTableFilter==="__all__"?"selected":""}>All Tables (_table tagged)</option>
                ${r.map(o=>`<option value="${p(o)}" ${this.state.exportTableFilter===o?"selected":""}>${p(o)} only</option>`).join("")}
              </select>
            </div>
          `;case"prisma":return`
            <div class="field-group">
              <label for="prisma-mode">Insert Mode</label>
              <select id="prisma-mode" data-control="prisma-mode">
                <option value="createMany" ${this.state.prismaMode==="createMany"?"selected":""}>createMany() batch</option>
                <option value="create" ${this.state.prismaMode==="create"?"selected":""}>create() sequential loop</option>
              </select>
            </div>
            <label class="checkbox-label">
              <input type="checkbox" data-control="prisma-cleanup" ${this.state.prismaIncludeCleanup?"checked":""} />
              Include reverse-FK deleteMany() reset
            </label>
          `}})();return`
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Dialect-Safe SQL, CSV, JSONL &amp; Prisma Seed Export</h2>
            <p class="muted">Every multi-table export follows strict topological parent-first FK ordering.</p>
          </div>
          <div class="pill-strip">
            <span class="badge">${p(e)}</span>
            <span class="badge">${a} lines · ${(i/1024).toFixed(1)} KB</span>
          </div>
        </div>

        <div class="pill-strip" role="group" aria-label="Export format">
          ${[["sql","SQL INSERT"],["csv","RFC-4180 CSV"],["json","JSON"],["ndjson","NDJSON (JSONL)"],["prisma","Prisma seed.ts"]].map(([o,u])=>`<button type="button" class="pill-btn ${this.state.exportFormat===o?"active":""}" data-action="select-export-format" data-format="${o}">${u}</button>`).join("")}
        </div>

        <div class="options-row">
          ${s}
          <button class="btn btn-primary" type="button" data-action="copy-export">Copy Output</button>
          <button class="btn btn-secondary" type="button" data-action="download-export">Download ${p(e)}</button>
        </div>

        <pre class="code-preview" data-testid="export-preview"><code>${p(t)}</code></pre>
      </section>
    `}renderFuzzTab(){const t=new Set(this.state.fuzzCategories);return`
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>QA Edge-Case Fuzz Fixture Matrix</h2>
            <p class="muted">Deterministic boundary &amp; adversarial payloads for hardening parsers, SQL escaping, CSV exports, and date/JSON validators.</p>
          </div>
          <span class="badge badge-accent">${this.fuzzResult.fixtures.length} active fixtures</span>
        </div>

        <div class="options-row">
          <div class="field-group">
            <label for="fuzz-seed-input">Fuzz Seed</label>
            <input id="fuzz-seed-input" type="text" value="${p(this.state.fuzzSeed)}" data-control="fuzz-seed" />
          </div>
          <div class="field-group">
            <label for="fuzz-max-len">Max String Length</label>
            <select id="fuzz-max-len" data-control="fuzz-max-len">
              ${[256,1024,4096,8192].map(e=>`<option value="${e}" ${this.state.fuzzMaxStringLength===e?"selected":""}>${e} chars</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label for="fuzz-json-depth">JSON Nesting Depth</label>
            <select id="fuzz-json-depth" data-control="fuzz-json-depth">
              ${[8,16,32,48].map(e=>`<option value="${e}" ${this.state.fuzzJsonDepth===e?"selected":""}>Depth ${e}</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label for="fuzz-export-format">Export Suite As</label>
            <select id="fuzz-export-format" data-control="fuzz-export-format">
              <option value="json" ${this.state.fuzzExportFormat==="json"?"selected":""}>JSON</option>
              <option value="ndjson" ${this.state.fuzzExportFormat==="ndjson"?"selected":""}>NDJSON (JSONL)</option>
              <option value="csv" ${this.state.fuzzExportFormat==="csv"?"selected":""}>RFC-4180 CSV</option>
              <option value="vitest" ${this.state.fuzzExportFormat==="vitest"?"selected":""}>Vitest Fixture (.ts)</option>
            </select>
          </div>
          <button class="btn btn-primary" type="button" data-action="copy-fuzz-export">Copy Suite</button>
          <button class="btn btn-secondary" type="button" data-action="download-fuzz-export">Download Suite</button>
        </div>

        <div class="pill-strip" role="group" aria-label="Fuzz categories">
          <button type="button" class="btn btn-sm" data-action="select-all-fuzz">All Categories</button>
          ${M.map(e=>`<button type="button" class="pill-btn ${t.has(e)?"active":""}" data-action="toggle-fuzz-category" data-category="${e}">${p(H[e])}</button>`).join("")}
        </div>

        <div class="table-scroll">
          <table class="data-grid">
            <thead>
              <tr>
                <th>ID</th>
                <th>Category</th>
                <th>Case</th>
                <th>Risk</th>
                <th>Size (ch / B)</th>
                <th>Payload Preview</th>
                <th>Hardening Expectation</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${this.fuzzResult.fixtures.map(e=>{const i=e.risk==="high"?"badge-danger":e.risk==="medium"?"badge-warn":"badge-ok";return`
                    <tr>
                      <td class="cell-mono">${p(e.id)}</td>
                      <td>${p(H[e.category])}</td>
                      <td>${p(e.label)}</td>
                      <td><span class="badge ${i}">${p(e.risk)}</span></td>
                      <td class="cell-mono">${e.charLength} / ${e.byteLength}B</td>
                      <td class="cell-mono cell-wrap">${p(Ie(e.serialized))}</td>
                      <td class="cell-wrap muted">${p(e.expectation)}</td>
                      <td>
                        <button type="button" class="btn btn-sm" data-action="copy-fuzz-item" data-fuzz-id="${p(e.id)}">Copy</button>
                      </td>
                    </tr>
                  `}).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}render(){const t=this.schemaError?'<span class="badge badge-danger">Schema Error</span>':this.dataset?`<span class="badge badge-ok">100% FK Verified · ${this.dataset.totalRows} rows</span>`:"",e=this.state.activeTab==="relational"?this.renderRelationalTab():this.state.activeTab==="export"?this.renderExportTab():this.renderFuzzTab();this.root.innerHTML=`
      <div class="studio-shell">
        <header class="topbar">
          <div class="brand-wrap">
            <img src="./favicon.svg" alt="MockLoom Studio logo" width="38" height="38" />
            <div>
              <h1>MockLoom Studio <span class="badge badge-accent">v1.0.0</span></h1>
              <p class="brand-sub">100% Offline Seeded Relational Synthetic Data, FK-Consistent SQL / CSV / JSONL / Prisma &amp; QA Fuzz Fixtures</p>
            </div>
          </div>
          <div class="topbar-meta">
            ${t}
            <span class="badge">RFC 2606 &amp; RFC 5737 Safe</span>
            <a class="btn btn-sm btn-secondary" href="./privacy.html">Privacy</a>
          </div>
        </header>

        <section class="control-bar" aria-label="Preset and seed controls">
          <div class="field-group" style="min-width: 230px">
            <label for="preset-select">Starter Preset</label>
            <select id="preset-select" data-control="preset-select">
              ${I.map(i=>`<option value="${i.id}" ${i.id===this.state.presetId?"selected":""}>${p(i.label)}</option>`).join("")}
            </select>
          </div>

          <div class="field-group" style="min-width: 260px">
            <label for="seed-input">Deterministic Seed</label>
            <div class="seed-row">
              <input
                id="seed-input"
                type="text"
                value="${p(this.state.seed)}"
                ${this.state.seedLocked?"readonly":""}
                data-control="seed-input"
              />
              <button
                type="button"
                class="btn btn-sm ${this.state.seedLocked?"btn-locked":""}"
                data-action="toggle-seed-lock"
                aria-pressed="${this.state.seedLocked?"true":"false"}"
              >${this.state.seedLocked?"Locked":"Lock Seed"}</button>
              <button
                type="button"
                class="btn btn-sm"
                data-action="reroll-seed"
                ${this.state.seedLocked?"disabled":""}
              >Reroll</button>
            </div>
          </div>

          <div class="field-group">
            <label for="row-scale">Row Scale</label>
            <select id="row-scale" data-control="row-scale">
              ${[.5,1,2,4].map(i=>`<option value="${i}" ${this.state.rowScale===i?"selected":""}>${i}×</option>`).join("")}
            </select>
          </div>
        </section>

        <nav class="tabs-nav" role="tablist" aria-label="MockLoom Studio workspaces">
          <button
            type="button"
            class="tab-btn"
            role="tab"
            aria-selected="${this.state.activeTab==="relational"?"true":"false"}"
            data-action="switch-tab"
            data-tab="relational"
          >Relational Schema &amp; Seed</button>
          <button
            type="button"
            class="tab-btn"
            role="tab"
            aria-selected="${this.state.activeTab==="export"?"true":"false"}"
            data-action="switch-tab"
            data-tab="export"
          >SQL / CSV / JSONL / Prisma Export</button>
          <button
            type="button"
            class="tab-btn"
            role="tab"
            aria-selected="${this.state.activeTab==="fuzz"?"true":"false"}"
            data-action="switch-tab"
            data-tab="fuzz"
          >QA Edge-Case Fuzz Matrix</button>
        </nav>

        <main>${e}</main>

        <footer class="studio-footer">
          <span>MockLoom Studio v1.0.0 · Deterministic Mulberry32 Engine · Zero Cloud Calls</span>
          <a href="./privacy.html">Privacy Policy (100% Offline)</a>
        </footer>

        ${this.state.toastMessage?`<div class="toast" role="status">${p(this.state.toastMessage)}</div>`:""}
      </div>
    `}}function qe(n){return new De(n)}const se=document.getElementById("app");se&&qe(se);
