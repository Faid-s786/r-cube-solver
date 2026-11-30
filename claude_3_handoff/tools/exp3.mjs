import{readFileSync as R}from'node:fs';
const f=new Function(R(process.argv[2],'utf8'))();
const bs=process.argv[3].split(',').map(Number);
console.log(process.argv[2],bs.join(' '));let tot=0;
for(let k=1;k<=10;k++){const d='i'+String(k).padStart(3,'0');const c=R('practice/input/'+d+'/cube.txt','utf8').trim();
const t=Date.now();const r=bs.map(b=>f(c,b).split(' ').length);console.log(d,r.join(' '),((Date.now()-t)/1000).toFixed(1)+'s')}
