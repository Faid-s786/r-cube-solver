import{readFileSync as R,appendFileSync as A}from'node:fs';
const X=new Function(R('inst5.js','utf8'))();
const [,, ids, bud, prem, out]=process.argv;
for(const d of ids.split(',')){const c=R('practice/input/'+d+'/cube.txt','utf8').trim();const t=Date.now();const [r,log]=X.run(c,+bud,+prem);
A(out,JSON.stringify({d,prem:+prem,len:r.split(' ').length,log,sec:(Date.now()-t)/1000})+'\n')}
