'use strict';
const args=process.argv.slice(process.argv[1]?.endsWith('.js')?2:1),n=+(args[0]||7),d=n, perms=[], enc=new Map;
function all(u,rem){if(!rem){let bits=u.reduce((s,v,i)=>s|(v<<(3*i)),0); enc.set(bits,perms.length);perms.push(u);return}for(let i=0;i<n;i++)if(rem>>i&1)all(u.concat(i),rem^(1<<i))}
all([],(1<<n)-1);let N=perms.length;console.error('N',N);
const m=new Uint16Array(N*N), iv=new Uint16Array(N);
for(let i=0;i<N;i++)for(let j=0;j<N;j++){let v=0;const a=perms[i],b=perms[j];for(let k=0;k<n;k++)v|=a[b[k]]<<(3*k);let h=enc.get(v);m[i*N+j]=h;if(!h)iv[i]=j}
const M=(a,b)=>m[a*N+b],C=(a,z)=>M(z,M(a,iv[z])),comm=(a,b)=>M(iv[M(b,a)],M(a,b)); // a^-1 b^-1 a b
const cl=new Int32Array(N).fill(-1),trans=new Uint16Array(N),classes=[],valid=new Uint8Array(N);
for(let c=0;c<N;c++)if(cl[c]<0){let Z=[];for(let z=0;z<N;z++){let h=C(c,z);cl[h]=c;trans[h]=iv[z];if(h===c)Z.push(z)}classes.push([c,Z]);valid[c]=valid[iv[c]]=1}
const tag=new Int32Array(N*N),q=[],orbs=[null],list=Array.from({length:N},()=>[]); // g0 omitted below
for(let a=0;a<N;a++)for(let b=0;b<N;b++){let code=a*N+b;if(tag[code])continue;let h=comm(a,b);if(!valid[h])continue;let id=orbs.length,v=[code];tag[code]=id;for(let k=0;k<v.length;k++){let u=(v[k]/N)|0,w=v[k]%N;for(let z of [M(w,u)*N+w,u*N+M(u,w)])if(!tag[z]){v.push(z);tag[z]=id;}}
  list[h].push(id);orbs.push(v)}
console.error('pairs/orbits',orbs.slice(1).reduce((s,v)=>s+v.length,0),orbs.length-1);
const rep=o=>orbs[o][0],oC=(o,z)=>{let p=rep(o);return tag[C((p/N)|0,z)*N+C(p%N,z)]},trO=new Uint16Array(orbs.length),rootO=new Int32Array(orbs.length),mapCell=new Map(),cell=[],DS=[],samples=[],classId=new Int32Array(N).fill(-1);
for(const [c,Z] of classes){let ic=iv[c];let v1=list[c],v2=list[ic];if(!v1.length)continue;let norm=new Set;for(const o of v1)if(!rootO[o]){let stab=[],friends=new Set;for(const z of Z){let u=oC(o,z);friends.add(u);rootO[u]=o;trO[u]=iv[z];if(u===o)stab.push(z)}
let second=new Map;mapCell.set(o,second);
for(const v of v2)if(!second.has(v)){let s2=new Set(stab.map(z=>oC(v,z)));let idx=cell.length;for(let f of s2)second.set(f,idx);let raw=friends.size*orbs[o].length*s2.size*orbs[v].length;
cell.push({o,v,c,raw,numZ:Z.length});DS.push(idx);}
}console.error('class',c,'pairsOrbits',v1.length,'cumulativeCells',cell.length);}
function cellid(a,b,j,k){let h=comm(a,b),z=trans[h];let o=tag[C(a,z)*N+C(b,z)];let w=M(trO[o],z);let v=tag[C(j,w)*N+C(k,w)];let i=mapCell.get(rootO[o]).get(v);if(i===undefined||M(h,comm(j,k))!==0)throw Error('invalid image');return i}
const f=x=>{while(DS[x]!==x){DS[x]=DS[DS[x]];x=DS[x]}return x}, link=(a,b)=>{a=f(a);b=f(b);if(a===b)return;DS[Math.max(a,b)]=Math.min(a,b)};
// d^g=g^-1 d g. alpha1=a, beta1=b, alpha2=c, beta2=d; MapClass action.gi:82-88.
function bridge(a,b,c,d){let t=M(iv[c],M(d,c)),h=M(t,iv[b]);return [M(b,M(iv[t],a)),C(b,iv[h]),M(d,M(c,iv[b])),d]}
let rnd=123456789;function rand(k){rnd^=rnd<<13;rnd^=rnd>>>17;rnd^=rnd<<5;return (rnd>>>0)%k}
function summary(){const r=new Map;for(let i=0;i<cell.length;i++){let c=cell[i],h=f(i);let s=r.get(h);if(!s){s={cs:0,w:0,best:10,spin:null,idx:h};r.set(h,s)}s.cs++;s.w+=c.raw*(N/c.numZ);if(!Number.isSafeInteger(s.w))throw Error('size overflow');if(c.c===0){let check=u=>{let a=(u/N)|0,b=u%N;let vis=new Int8Array(n),co=0,num=0;for(let k=0;k<n;k++)if(!vis[k]){co++;let Q=[k],ok=true;vis[k]=1;for(let l=0;l<Q.length;l++)for(let g of [a,b]){let p=perms[g][Q[l]];if(!vis[p]){vis[p]=-vis[Q[l]];Q.push(p)}else if(vis[p]===vis[Q[l]])ok=false}if(ok)num++}return [co,num%2]};
let [pa,pb]=[check(rep(c.o)),check(rep(c.v))];let b=Math.min(pa[0],pb[0]);if(b<s.best){s.best=b;s.cert=[rep(c.o),rep(c.v)];s.spin=pa[1]^pb[1]}}
}
let big=[];for(let [h,s] of r){let cs=cell[h],gens=[rep(cs.o),rep(cs.v)].flatMap(p=>[(p/N)|0,p%N]);let bits=new Uint8Array(N),R=[0];bits[0]=1;for(let i=0;i<R.length;i++)for(let g of gens){let j=M(R[i],g);if(!bits[j]){bits[j]=1;R.push(j)}}let g=R.length;let aut=0;for(let z=0;z<N;z++)if(gens.every(e=>M(e,z)===M(z,e)))aut++;s.w=s.w*aut/N;if(!Number.isSafeInteger(s.w))throw Error('bad orbit mass');let tr=new Set(R.map(x=>perms[x][0])).size;if(tr===n&&s.best>2){let double=new Set(R.map(x=>perms[x][0]*n+perms[x][1])).size===n*(n-1);let oriented=gens.every(x=>perms[x].reduce((sum,a,i,p)=>sum+p.slice(i+1).filter(b=>a>b).length,0)%2===0);if(!(n===7&&s.best===3&&s.spin===0&&double&&oriented))throw Error('no closure certificate');}if(tr===n)big.push([g,s.w,s.best,s.spin,s.cs,s.cert,s.idx]);}
console.log(JSON.stringify({n,cellCount:cell.length,comps:r.size,big}));}
let R=+(args[1]||12);for(let it=0;it<R;it++){let e=0;for(let i=0;i<cell.length;i++){let u=cell[i],x=orbs[u.o],y=orbs[u.v];let p=x[it?rand(x.length):0],t=y[it?rand(y.length):0];let a=(p/N)|0,b=p%N,c=(t/N)|0,d=t%N;let j=cellid(...bridge(a,b,c,d));if(f(i)!==f(j)){link(i,j);e++}}
 console.error('round',it,'joins',e);if(it===R-1)summary();}
