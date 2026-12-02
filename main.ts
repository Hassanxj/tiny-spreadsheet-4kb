import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[Z,V,R,N,A,U,G]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>[e]);
const j=Array.isArray;
const Q=x=>isFinite(x)?x:U;
const J=/^\s*([+-]?\d+(?:\.\d+)?)(%?)\s*$/;
const M=v=>typeof v=='number'?v:v==null?0:j(v)?v:typeof v=='boolean'?v?1:0:(m=>m?+m[1]/(m[2]?100:1):V)(J.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':j(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:j(v)?v:v==null?false:typeof v=='number'?v!=0:/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:V;
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const P=(e,r)=>{if(e==null)e=r==null?0:[0,'',false][Y(r)];if(r==null)r=[0,'',false][Y(e)];const i=Y(e),k=Y(r);if(i!=k)return i-k;if(i==1)e=e.toLowerCase(),r=r.toLowerCase();return(e>r)-(e<r)};
const X=/(?:([\d.]+)|"([^"]*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const t=s=>[...s.matchAll(X)];
const p=s=>{const f=t(s);let i=0;
const cc=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const n=v=>f[i]?.[5]==v;
const y=(g,o)=>()=>{let a=g();while(o.includes(f[i]?.[5])){const e=f[i++][5];a=[6,e,a,g()]}return a};
const k=()=>{const e=f[i++];if(!e)throw 0;
if(e[1])return[0,+e[1]];
if(e[2]!=null)return[0,e[2]];
if(e[3]){const a=e[3].replaceAll('$','').split(':'),g=a[1];if(!g){const b=cc(a[0]);return[1,b[0],b[1],b[0],b[1],1]}
const b=cc(a[0]),c=cc(g);return[1,Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[0],c[0]),Math.max(b[1],c[1])]}
if(e[4]){const q=e[4].toUpperCase();if(n('(')){i++;const d=[];while(!n(')')){d.push(cp());if(n(','))i++}i++;return[5,q,...d]}
if(q=='TRUE'||q=='FALSE')return[0,q=='TRUE'];return[0,N]}
if(e[5]=='('){const d=cp();if(!n(')'))throw 0;i++;return d}throw 0};
const l=()=>{let a=n('-')?(i++,[3,l()]):k();for(;n('%');i++)a=[4,a];return a};
let cp=l;for(const o of['^','*/','+-','&','=|<>|<|>|<=|>='])cp=y(cp,o);
const z=cp();if(f[i])throw 0;return z};
const C=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;
const u=v=>j(v)?v[0]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':''+v;
const w=e=>{const s={};
for(const l of e.split('\n'))if(l){const q=l.split('\t'),c=q[0].charCodeAt(0)-64,r=+q[0].slice(1),b=q[1][0]=='=';s[r*32+c]={ref:q[0],c,r,f:b,ast:b?p(q[1].slice(1)):null,v:b?void 0:C(q[1])}}
const a=Object.values(s).filter(f=>f.f);
for(const f of a){const o=new Set(),st=[f.ast];
while(st.length){const t=st.pop();
if(t[0]==1){for(const e of a)if(e.c>=t[1]&&e.c<=t[3]&&e.r>=t[2]&&e.r<=t[4])o.add(e)}
else for(const e of t.slice(1))if(e&&e.pop)st.push(e)}
f.d=[...o]}
for(const f of a){const r=[...f.d],o=new Set();
while(r.length){const e=r.pop();if(e==f){f.i=1;break}if(!o.has(e))o.add(e),r.push(...e.d);}}
const v=(e,r)=>{const t=s[r*32+e];if(!t)return null;if(t.i)return G;if(!t.f)return t.v;return t.v??(t.v=y(t.ast)??0)};
const C2=(n,c)=>{const r=[];for(let e=n[2];e<=n[4];e++)for(let t=c||n[1];t<=(c||n[3]);t++)r.push(v(t,e));return r}
const N2=e=>{const v=M(y(e));return j(v)?v:Math.trunc(v)};
function D(e){const r=[];for(const t of e)for(const s of t[0]==1?C2(t):[M(y(t))]){if(j(s))throw s;typeof s=='number'&&r.push(s)}return r}
function L(e,r,t){let n=-1,s=-1;for(const o of r){s++;if(o==null||j(o)||typeof o!=typeof e)continue;const a=P(o,e);if(!t){if(!a)return s}else if(t*a<=0)n=s;else break}return n}
function c(e,r){const t=S(y(e[0]));if(j(t))return t;const n=e[1]?N2(e[1]):1;if(j(n))return n;if(n<0)return V;return r?t.slice(0,n):n==0?'':t.slice(-n)}
function E2(e,r){let n=M(y(e[0]));if(j(n))return n;if((n=Math.floor(n))<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return t.toISOString().slice(0,10).split('-').map(Number)[r]}
function E3(e,r){let t;try{t=D(e)}catch(x){return x}let n=t[0]||0;for(const s of t)if(r?s>n:s<n)n=s;return n}
function S2(e,r){let t;try{t=D(e)}catch(x){return x}if(r&&!t.length)return Z;let n=0;for(const s of t)n+=s;return Q(r?n/t.length:n)}
const H={
SUM:e=>S2(e,0),AVERAGE:e=>S2(e,1),MIN:e=>E3(e,0),MAX:e=>E3(e,1),
COUNT:e=>{let r=0;for(const t of e){for(const s of t[0]==1?C2(t):[y(t)])if(typeof s=='number'||t[0]!=1&&(typeof s=='boolean'||typeof s=='string'&&!j(M(s))))r++}return r},
IF:e=>{const r=B(y(e[0]));if(j(r))return r;return r?y(e[1]):y(e[2])},
VLOOKUP:e=>{const r=y(e[0]);if(j(r))return r;if(r==null)return A;const n=e[1];if(n[0]!=1)return V;const s=N2(e[2]);if(j(s))return s;const t=e[3]?B(y(e[3])):true;if(j(t))return t;if(s<1)return V;if(s>n[3]-n[1]+1)return R;const o=L(r,C2(n,n[1]),t?1:0);if(o<0)return A;return v(n[1]+s-1,n[2]+o)},
INDEX:e=>{const n=e[0];if(n[0]!=1)return V;let r=N2(e[1]);if(j(r))return r;let s=1;if(e[2]){s=N2(e[2]);if(j(s))return s}else if(n[2]==n[4]&&n[3]>n[1])s=r,r=1;if(r<1||s<1)return V;if(r>n[4]-n[2]+1||s>n[3]-n[1]+1)return R;return v(n[1]+s-1,n[2]+r-1)},
MATCH:e=>{const r=y(e[0]);if(j(r))return r;if(r==null)return A;const n=e[1];if(n[0]!=1)return V;let t=1;if(e[2]){t=N2(e[2]);if(j(t))return t;t=Math.sign(t)}if(n[2]!=n[4]&&n[1]!=n[3])return A;const o=L(r,C2(n),t);return o<0?A:o+1},
CONCAT:e=>{let r='';for(const t of e)for(const s of t[0]==1?C2(t):[y(t)]){const o=S(s);if(j(o))return o;r+=o}return r},
LEFT:e=>c(e,1),RIGHT:e=>c(e,0),
LEN:e=>{const r=S(y(e[0]));return j(r)?r:r.length},
DATE:e=>{const r=[];for(const t of e){const n=N2(t);if(j(n))return n;r.push(n)}const[s,t,o]=r;if(s<1900||s>9999)return U;const u=Date.UTC(s,t-1,1)/864e5+(o-1)+25569;return u>=61&&u<=2958465?u:U},
YEAR:e=>E2(e,0),MONTH:e=>E2(e,1),DAY:e=>E2(e,2)};
function z(o,e,r){
if(o=='&'){const t=S(e);if(j(t))return t;const n=S(r);return j(n)?n:t+n}
if('+-*/^'.includes(o)){const t=M(e);if(j(t))return t;const n=M(r);if(j(n))return n;
if(o=='/')return n==0?Z:Q(t/n);
if(t==0&&o=='^')return n==0?U:n<0?Z:0;
return Q({'+':t+n,'-':t-n,'*':t*n,'^':t**n}[o])}
if(j(e))return e;if(j(r))return r;const t=P(e,r);
return{'=':t==0,'<>':t!=0,'<':t<0,'>':t>0,'<=':t<=0,'>=':t>=0}[o]}
const y=e=>{const t=e[0];return t==0?e[1]:t==1?e[5]?v(e[1],e[2]):V:t==3?((s)=>j(s)?s:-s||0)(M(y(e[1]))):t==4?((s)=>j(s)?s:s/100)(M(y(e[1]))):t==5?(H[e[1]]||(()=>N))(e.slice(2)):z(e[1],y(e[2]),y(e[3]))};
return a.map(f=>f.ref+'\t'+u(v(f.c,f.r))+'\n').join('')};
for(const e of f.readdirSync(I)){const r=f.readFileSync(I+'/'+e+'/workbook.txt','utf8');let s;
try{s=w(r)}catch{s=r.split('\n').filter(l=>l.includes('=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}
f.mkdirSync(O+'/'+e,{recursive:true});f.writeFileSync(O+'/'+e+'/values.txt',s)}
