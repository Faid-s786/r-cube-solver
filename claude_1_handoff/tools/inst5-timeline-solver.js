const F='URFDLB',N=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]],
EC=[[1,0,0],[0,0,-1],[1,0,0],[1,0,0],[0,0,1],[-1,0,0]],ER=[[0,0,1],[0,-1,0],[0,-1,0],[0,0,-1],[0,-1,0],[0,-1,0]],
K=(f,p)=>f*27+(p[0]+1)*9+(p[1]+1)*3+p[2]+1,P=[],Q=[],X={};
for(let i=0;i<54;i++){let f=i/9|0,r=i%9/3|0,c=i%3,p=[0,1,2].map(k=>N[f][k]+(c-1)*EC[f][k]+(r-1)*ER[f][k]);P[i]=p;Q[i]=f;X[K(f,p)]=i}
const CN=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],EN=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'],
pl=n=>{let p=[0,0,0];for(let h of n)N[F.indexOf(h)].map((v,k)=>p[k]+=v);return[...n].map(h=>X[K(F.indexOf(h),p)])},CF=CN.map(pl),EF=EN.map(pl),
D=s=>[...s].map(c=>parseInt(c,36)),
mul=(a,b)=>({cp:b.cp.map((x,i)=>a.cp[x]),co:b.cp.map((x,i)=>(a.co[x]+b.co[i])%3),ep:b.ep.map(x=>a.ep[x]),eo:b.ep.map((x,i)=>(a.eo[x]+b.eo[i])%2)}),
inv=a=>{let cp=[],co=[],ep=[],eo=[];a.cp.map((x,i)=>{cp[x]=i;co[x]=(3-a.co[i])%3});a.ep.map((x,i)=>{ep[x]=i;eo[x]=a.eo[i]});return{cp,co,ep,eo}},
MV=[];
["30124567 00000000 3012456789ab 000000000000","41207563 20011002 8123b56749a0 000000000000","15230467 12002100 0923486715ab 010001001100","01235674 00000000 0123567489ab 000000000000","02634157 01200210 01a34597826b 000000000000","01374526 00120021 012b456a8937 000100010011"].map((s,f)=>{let[a,b,c,d]=s.split(' ').map(D),B={cp:a,co:b,ep:c,eo:d},m=B;for(let k=0;k<3;k++){MV[3*f+k]=m;m=mul(m,B)}});
const fact=[1,1,2,6,24,120,720,5040,40320],
rank=(a,n,o=0)=>{let r=0;for(let i=0;i<n;i++){let c=0;for(let j=i+1;j<n;j++)if(a[o+j]<a[o+i])c++;r+=c*fact[n-1-i]}return r},
unrank=(r,n)=>{let a=[],u=[];for(let i=0;i<n;i++){let c=Math.floor(r/fact[n-1-i]);r%=fact[n-1-i];for(let j=0;j<n;j++)if(!u[j]&&c--==0){a[i]=j;u[j]=1;break}}return a},
bin=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return Math.round(r)},
tw=o=>{let t=0;for(let i=0;i<7;i++)t=t*3+o[i];return t},fl=o=>{let t=0;for(let i=0;i<11;i++)t=t*2+o[i];return t},
sl=m=>{let a=0,x=0;for(let j=11;j>=0;j--)if(m[j]){a+=bin(11-j,x+1);x++}return a},
SM_=[];for(let m=0;m<4096;m++){let c=0,k=[];for(let j=0;j<12;j++)c+=k[j]=m>>j&1;if(c==4)SM_[sl(k)]=k}
const TT=new Uint16Array(2187*18),FM=new Uint16Array(2048*18),SM=new Uint16Array(495*18),CPM=new Uint16Array(40320*18),EPM=new Uint16Array(40320*10),SPM=new Uint16Array(240),P2=[0,1,2,9,10,11,4,13,7,16];
for(let t=0;t<2187;t++){let o=[],x=t,s=0;for(let i=6;i>=0;i--){s+=o[i]=x%3;x=x/3|0}o[7]=(3-s%3)%3;for(let m=0;m<18;m++){let q=MV[m];TT[t*18+m]=tw(q.cp.map((c,i)=>(o[c]+q.co[i])%3))}}
for(let t=0;t<2048;t++){let o=[],x=t,s=0;for(let i=10;i>=0;i--){s+=o[i]=x&1;x>>=1}o[11]=s&1;for(let m=0;m<18;m++){let q=MV[m];FM[t*18+m]=fl(q.ep.map((e,i)=>(o[e]+q.eo[i])%2))}}
for(let s=0;s<495;s++)for(let m=0;m<18;m++)SM[s*18+m]=sl(MV[m].ep.map(e=>SM_[s][e]));
for(let r=0;r<40320;r++){let c=unrank(r,8);for(let m=0;m<18;m++)CPM[r*18+m]=rank(MV[m].cp.map(x=>c[x]),8);for(let j=0;j<10;j++)EPM[r*10+j]=rank(MV[P2[j]].ep.slice(0,8).map(x=>c[x]),8)}
for(let r=0;r<24;r++){let c=unrank(r,4);for(let j=0;j<10;j++)SPM[r*10+j]=rank(MV[P2[j]].ep.slice(8).map(x=>c[x-8]),4)}
const pr=(n1,n2,a,w1,c1,b,w2,c2)=>{let n=n1*n2,T=new Uint8Array(n).fill(255),Z=new Int32Array(n),h=0,t=1;T[0]=0;while(h<t){let i=Z[h++],d=T[i]+1,x=i/n2|0,y=i-x*n2;for(let j=0;j<c1.length;j++){let q=a[x*w1+c1[j]]*n2+b[y*w2+c2[j]];if(T[q]==255){T[q]=d;Z[t++]=q}}}return T},
I18=[...Array(18).keys()],I10=[...Array(10).keys()],
PT=pr(2187,495,TT,18,I18,SM,18,I18),PF=pr(2048,495,FM,18,I18,SM,18,I18),PTF=pr(2187,2048,TT,18,I18,FM,18,I18),PC=pr(40320,24,CPM,18,P2,SPM,10,I10),PE=pr(40320,24,EPM,10,I10,SPM,10,I10),
PCo=new Uint8Array(40320).fill(255);
{PCo[0]=0;let f=[0],d=0;while(f.length){let n=[];for(let c of f)for(let j=0;j<10;j++){let q=CPM[c*18+P2[j]];if(PCo[q]==255){PCo[q]=d+1;n.push(q)}}f=n;d++}}
const N1=[],N2=[],LS=[],NG=[3,5,6,8,12,14,15,17],TC=[],FC=[],SC=[];
for(let l=0;l<7;l++){N1[l]=[];N2[l]=[];LS[l]=[];for(let m=0;m<18;m++){let f=m/3|0;if(f!=l&&f+3!=l)N1[l].push(m)}for(let j=0;j<10;j++){let f=P2[j]/3|0;if(f!=l&&f+3!=l)N2[l].push(j)}for(let m of NG){let f=m/3|0;if(f!=l&&f+3!=l)LS[l].push(m)}}
for(let m of NG){let i=3*(m/3|0)+2-m%3;TC[m]=TT[i];FC[m]=FM[i];SC[m]=SM[i]}
const LOG=[];let CB=0;let PL=0,work=0,cap=0,ab=0,m1=new Int8Array(32),m2=new Int8Array(32),D1=0,Tm=0,E0,best=0,bm=null,bv=null;
const d2=(rem,c,e,s,l,d)=>{for(let j of N2[l]){let nc=CPM[c*18+P2[j]],ne=EPM[e*10+j],ns=SPM[s*10+j];work++;let r=rem-1;if(PC[nc*24+ns]>r||PE[ne*24+ns]>r)continue;m2[d]=P2[j];if(!r)return d+1;let z=d2(r,nc,ne,ns,P2[j]/3|0,d+1);if(z)return z}return 0},
leaf=(c,l)=>{let B=Math.min(Tm-D1-PL,12);if(B<0||PCo[c]>B)return;let ep=E0;for(let i=0;i<D1;i++){let q=MV[m1[i]].ep;ep=q.map(x=>ep[x])}
let e=rank(ep,8),s=rank([ep[8]-8,ep[9]-8,ep[10]-8,ep[11]-8],4),h=Math.max(PC[c*24+s],PE[e*24+s]);if(h>B)return;
for(let b=h;b<=B;b++){if(!b){if(!c&&!e&&!s){rec(0);return}continue}let r=d2(b,c,e,s,l,0);if(r){rec(r);return}}},
rec=r=>{best=D1+r+PL;LOG.push([work-(cap-CB),best]);Tm=best-1;bm=[...m1.subarray(0,D1),...m2.subarray(0,r)]},
d1=(rem,t,f,s,c,l,d)=>{if(rem==1){for(let m of LS[l])if(t==TC[m]&&s==SC[m]&&f==FC[m]){m1[d]=m;leaf(CPM[c*18+m],m/3|0)}return}
let r=rem-1;for(let m of N1[l]){let nt=TT[t*18+m],ns=SM[s*18+m],nf=FM[f*18+m];work++;if(PT[nt*495+ns]>r||PF[nf*495+ns]>r||PTF[nt*2048+nf]>r)continue;m1[d]=m;d1(r,nt,nf,ns,CPM[c*18+m],m/3|0,d+1);if(work>cap)ab=1;if(ab)return}};
const sol=(vs,budget)=>{CB=budget;cap=work+budget;ab=0;best=0;Tm=24;bv=null;
let pp=vs.map(v=>{let C=v.C;return{v,t:tw(C.co),f:fl(C.eo),s:sl(C.ep.map(x=>x>=8?1:0)),c:rank(C.cp,8),ep:C.ep}});
for(let lv=0;lv<=Tm&&!ab;lv++)for(let p of pp){if(ab)break;PL=p.v.pre.length;let a=lv-PL;if(a<0)continue;D1=a;E0=p.ep;let ob=best;
if(!a){if(!p.t&&!p.f&&!p.s){let e=rank(p.ep,8),s=rank([p.ep[8]-8,p.ep[9]-8,p.ep[10]-8,p.ep[11]-8],4);for(let b=Math.max(PC[p.c*24+s],PE[e*24+s]);b<=Math.min(Tm-PL,12);b++){if(!b){if(!p.c&&!e&&!s)rec(0);continue}let r=d2(b,p.c,e,s,6,0);if(r){rec(r);break}}}}
else if(PT[p.t*495+p.s]<=a&&PF[p.f*495+p.s]<=a&&PTF[p.t*2048+p.f]<=a)d1(a,p.t,p.f,p.s,p.c,6,0);
if(best!=ob){p.v.sol=bm;bv=p.v}}
return bv};
const ROT=[v=>v,v=>[-v[1],v[0],v[2]],v=>[v[0],-v[2],v[1]]],
rf=r=>N.map(n=>{let w=r(n);return N.findIndex(q=>q[0]==w[0]&&q[1]==w[1]&&q[2]==w[2])}),
fromL=L=>{let cp=[],co=[],ep=[],eo=[];for(let i=0;i<8;i++){let o=0;while(L[CF[i][o]]%3)o++;cp[i]=CN.indexOf([0,1,2].map(n=>F[L[CF[i][(o+n)%3]]]).join(''));co[i]=o}
for(let i=0;i<12;i++){let a=F[L[EF[i][0]]],b=F[L[EF[i][1]]],j=EN.indexOf(a+b),o=0;if(j<0){j=EN.indexOf(b+a);o=1}ep[i]=j;eo[i]=o}return{cp,co,ep,eo}},
variants=(s,p)=>{let L=[...s].map(c=>F.indexOf(c)),o=[];for(let ax=0;ax<3;ax++){let r=ROT[ax],fm=rf(r),back=[];fm.map((n,f)=>back[n]=f);let M=[];for(let i=0;i<54;i++)M[X[K(fm[Q[i]],r(P[i]))]]=fm[L[i]];let C=fromL(M);
for(let iv=0;iv<2;iv++){let c=iv?inv(C):C,v={iv,back,C:c,pre:[]};o.push(v);}}
let cur=o.slice();for(let k=0;k<p;k++){let nx=[];for(let v of cur)for(let y of NG){let q=v.pre[0];if(q!==undefined){let f=y/3|0,g=q/3|0;if(f==g||g+3==f)continue;}nx.push({...v,pre:[y,...v.pre],C:mul(MV[y],v.C)})}for(let v of nx)o.push(v);cur=nx}return o},
out=v=>{let m=[...v.sol,...v.pre];if(v.iv)m=m.map(x=>3*(x/3|0)+2-x%3).reverse();return m.map(x=>F[v.back[x/3|0]]+['',2,"'"][x%3]).join(' ')};
return {run:(s,b,p)=>{LOG.length=0;const r=out(sol(variants(s,p),b));return [r,LOG.slice()]}};
