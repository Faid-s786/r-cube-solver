import{readFileSync as R,writeFileSync as W,mkdirSync as M,readdirSync as L}from'node:fs';
import{brotliDecompressSync as B}from'node:zlib';
const f=new Function(B(R(new URL('s.v1.c1.br',import.meta.url))).toString())();
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const d of L(I).sort()){const o=f(R(I+'/'+d+'/cube.txt','utf8').trim(),1e8);M(O+'/'+d,{recursive:true});W(O+'/'+d+'/solution.txt',o+'\n')}
