import{readFileSync as R}from'node:fs';import{brotliDecompressSync as B}from'node:zlib';
const f=new Function(B(R('ent/s.v1.c1.br')).toString())();
const b=+process.argv[3];
for(const d of process.argv[2].split(',')){const t=Date.now();const o=f(R('practice/input/'+d+'/cube.txt','utf8').trim(),b);console.log(d,o.split(' ').length,((Date.now()-t)/1000).toFixed(1)+'s')}
