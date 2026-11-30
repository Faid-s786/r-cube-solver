import{readFileSync as R}from'node:fs';import{brotliDecompressSync as B}from'node:zlib';
const f=new Function(B(R('ent/s.v1.c1.br')).toString())();
const bs=[3e7,6e7,1e8,3e8];
console.log('cube L  '+bs.join(' '));
for(let k=1;k<=10;k++){const d='i'+String(k).padStart(3,'0');const c=R('practice/input/'+d+'/cube.txt','utf8').trim();
console.log(d,bs.map(b=>f(c,b).split(' ').length).join(' '))}
