import{readFileSync as R,writeFileSync as W,mkdirSync as M,readdirSync as L}from'node:fs';
import{brotliDecompressSync as B}from'node:zlib';
const f=new Function(B(R(new URL('s.v3.c3.br',import.meta.url))).toString())();
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D=L(I).sort(),C=D.map(d=>R(I+'/'+d+'/cube.txt','utf8').trim()),S=C.map(c=>f(c,4e7,2)),n=s=>s.split(' ').length;
let p=1.2e9;
for(const i of D.map((_,i)=>i).sort((a,b)=>n(S[b])-n(S[a])||a-b))if(n(S[i])>18&&p>0){const b=Math.min(6e8,p);p-=b;const r=f(C[i],b,2);if(n(r)<n(S[i]))S[i]=r}
D.map((d,i)=>{M(O+'/'+d,{recursive:true});W(O+'/'+d+'/solution.txt',S[i]+'\n')})
