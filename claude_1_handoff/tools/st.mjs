import{readFileSync as R}from'node:fs';
const X=new Function(R('inst4.js','utf8'))();
const c=R('practice/input/'+process.argv[2]+'/cube.txt','utf8').trim();
X.run(c,+process.argv[3],1);
const rows={};for(const[k,v]of Object.entries(X.ST)){const[a,t]=k.split(':');(rows[a]??={})[t]=v}
for(const a of Object.keys(rows))console.log('a='+a,'base(6 trees)',((rows[a].off||0)/1e6).toFixed(2)+'M','premove(48 trees)',((rows[a].on||0)/1e6).toFixed(2)+'M');
