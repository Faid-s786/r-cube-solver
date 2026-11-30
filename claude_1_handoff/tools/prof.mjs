import{readFileSync as R}from'node:fs';
let src=R(process.argv[2],'utf8');
const f=new Function(src)();
const b=+process.argv[3],p=+process.argv[4];
for(const d of process.argv[5].split(',')){const c=R('practice/input/'+d+'/cube.txt','utf8').trim();const t=Date.now();const r=f(c,b,p);console.log(d,r.split(' ').length,((Date.now()-t)/1000).toFixed(2)+'s')}
