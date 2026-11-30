import{readFileSync as R,existsSync as E}from'node:fs';
const ld=f=>E(f)?R(f,'utf8').trim().split('\n').map(l=>JSON.parse(l)):[];
const S={off:ld('tl_off.jsonl'),p1:ld('tl5_p1.jsonl'),p2:ld('tl5_p2.jsonl')};
const L={i001:16,i002:17,i003:16,i004:16,i005:18,i006:16,i007:16,i008:17,i009:18,i010:17};
for(const d of Object.keys(L)){const row=[];for(const k of Object.keys(S)){const o=S[k].find(o=>o.d==d);if(!o){row.push(k+':-');continue}
 row.push(k+': '+o.log.filter(([w,b])=>b<=L[d]+1).map(([w,b])=>b+'@'+(w/1e6).toFixed(1)).join(' '))}
 console.log(d,'L='+L[d],row.join(' | '))}
