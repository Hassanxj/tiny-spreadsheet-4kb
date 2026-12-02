import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Z={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},G={e:'#CIRC!'};
const j=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const F=Math.floor,Q=x=>Number.isFinite(x)?x:U;
const J=/^\s*([+-]?\d+(?:\.\d+)?)(%?)\s*$/;
const M=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(j(v))return v;if(typeof v==='boolean')return v?1:0;const m=J.exec(v);return m?+m[1]/(m[2]?100:1):V};
const S=v=>{if(typeof v==='string')return v;if(v===null)return'';if(j(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const B=v=>{if(typeof v==='boolean')return v;if(j(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const k=v.toUpperCase();return k==='TRUE'?true:k==='FALSE'?false:V};
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const P=(e,r)=>{if(e===null)e=r===null?0:[0,'',false][Y(r)];if(r===null)r=[0,'',false][Y(e)];const i=Y(e),k=Y(r);
if(i!==k)return i-k;if(i===1){e=e.toLowerCase();r=r.toLowerCase()}return(e>r)-(e<r)};
const X=/(?:([\d.]+)|"([^"]*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function t(s){const o=[];let i=0;while(i<s.length){X.lastIndex=i;const m=X.exec(s);if(!m)throw 0;i=X.lastIndex;o.push(m.slice(1))}return o}
function p(s){const f=t(s);let i=0;
const cc=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const n=v=>f[i]?.[4]===v;
const y=(g,o)=>()=>{let a=g();while(o.includes(f[i]?.[4])){const e=f[i++][4];a=['b',e,a,g()]}return a};
const k=()=>{const e=f[i++];if(e===undefined)throw 0;
if(e[0]!==undefined)return['l',+e[0]];
if(e[1]!==undefined)return['l',e[1]];
if(e[2]!==undefined){const a=e[2].replaceAll('$','').split(':'),g=a[1];if(g===undefined){const b=cc(a[0]);return['g',b[0],b[1],b[0],b[1],1]}
const b=cc(a[0]),c=cc(g);return['g',Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[0],c[0]),Math.max(b[1],c[1])]}
if(e[3]!==undefined){const q=e[3].toUpperCase();if(n('(')){i++;const d=[];if(!n(')')){d.push(cp());while(n(',')){i++;d.push(cp())}}if(!n(')'))throw 0;i++;return['f',q,...d]}
if(q==='TRUE'||q==='FALSE')return['l',q==='TRUE'];return['m',q]}
if(e[4]==='('){const d=cp();if(!n(')'))throw 0;i++;return d}throw 0};
const l=()=>n('-')?['n',f[i++][1],l()]:k();
const m=()=>{let a=l();while(n('%')){i++;a=['p',a]}return a};
let cp=m;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cp=y(cp,o);
const z=cp();if(f[i]!==undefined)throw 0;return z}
const C=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;
const u=v=>j(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
function w(e){const x=[];
for(const l of e.split('\n')){if(l==='')continue;const q=l.split('\t');x.push({ref:q[0],c:q[0].charCodeAt(0)-64,r:+q[0].slice(1),content:q[1]})}
const s={};
for(const f of x){const b=f.content[0]==='=';s[f.r*32+f.c]={...f,f:b,ast:b?p(f.content.slice(1)):null,v:b?undefined:C(f.content)}}
const a=Object.values(s).filter(f=>f.f);
for(const f of a){const o=new Set(),st=[f.ast];
while(st.length){const t=st.pop();
if(t[0]==='g'){for(const e of a)if(e.c>=t[1]&&e.c<=t[3]&&e.r>=t[2]&&e.r<=t[4])o.add(e)}
else for(const e of t.slice(1))if(typeof e==='object')st.push(e)}
f.d=[...o]}
for(const f of a){const r=[...f.d],o=new Set();
while(r.length){const e=r.pop();if(e===f){f.i=1;break}if(!o.has(e)){o.add(e);r.push(...e.d)}}}
const v=(e,r)=>{const t=s[r*32+e];if(!t)return null;if(!t.f)return t.v;if(t.i)return G;if(t.v===undefined)t.v=y(t.ast)??0;return t.v};
const C2=n=>{const r=[];for(let e=n[2];e<=n[4];e++)for(let t=n[1];t<=n[3];t++)r.push(v(t,e));return r};
const N2=e=>{const v=M(y(e));return j(v)?v:Math.trunc(v)};
function D(e){const r=[];for(const t of e){if(t[0]==='g'){for(const s of C2(t)){if(j(s))return s;if(typeof s==='number')r.push(s)}}else{const s=M(y(t));if(j(s))return s;r.push(s)}}return r}
function L(e,r,t){let n=-1;for(let s=0;s<r.length;s++){const o=r[s];if(o===null||j(o)||typeof o!==typeof e)continue;const a=P(o,e);
if(t===0){if(a===0)return s}else if(t*a<=0)n=s;else break}return n}
function c(e,r){const t=S(y(e[0]));if(j(t))return t;
const n=e.length===2?N2(e[1]):1;if(j(n))return n;if(n<0)return V;return r?t.slice(0,n):n===0?'':t.slice(-n)}
function E2(e,r){let n=M(y(e[0]));if(j(n))return n;n=F(n);
if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][r]}
function E3(e,r){const t=D(e);if(j(t))return t;let n=t.length?t[0]:0;for(const s of t)if(r?s>n:s<n)n=s;return n}
function S2(e,r){const t=D(e);if(j(t))return t;if(r&&!t.length)return Z;let n=0;for(const s of t)n+=s;return Q(r?n/t.length:n)}
const H={
SUM:e=>S2(e,0),AVERAGE:e=>S2(e,1),MIN:e=>E3(e,0),MAX:e=>E3(e,1),
COUNT:e=>{let r=0;for(const t of e){if(t[0]==='g'){for(const s of C2(t))if(typeof s==='number')r++}else{const o=y(t);if(typeof o==='number')r++;else if(typeof o==='boolean'||(typeof o==='string'&&!j(M(o))))r++}}return r},
IF:e=>{const r=B(y(e[0]));if(j(r))return r;return r?y(e[1]):y(e[2])},
VLOOKUP:e=>{const r=y(e[0]);if(j(r))return r;if(r===null)return A;
const n=e[1];if(n[0]!=='g')return V;const s=N2(e[2]);if(j(s))return s;
const t=e.length===4?B(y(e[3])):true;if(j(t))return t;
if(s<1)return V;if(s>n[3]-n[1]+1)return R;
const o=L(r,C2(['g',n[1],n[2],n[1],n[4]]),t?1:0);if(o<0)return A;return v(n[1]+s-1,n[2]+o)},
INDEX:e=>{const n=e[0];if(n[0]!=='g')return V;
let r=N2(e[1]);if(j(r))return r;let s=1;
if(e.length===3){s=N2(e[2]);if(j(s))return s}else if(n[2]===n[4]&&n[3]>n[1]){s=r;r=1}
if(r<1||s<1)return V;if(r>n[4]-n[2]+1||s>n[3]-n[1]+1)return R;return v(n[1]+s-1,n[2]+r-1)},
MATCH:e=>{const r=y(e[0]);if(j(r))return r;if(r===null)return A;
const n=e[1];if(n[0]!=='g')return V;let t=1;
if(e.length===3){t=N2(e[2]);if(j(t))return t;t=Math.sign(t)}
if(n[2]!==n[4]&&n[1]!==n[3])return A;const o=L(r,C2(n),t);return o<0?A:o+1},
CONCAT:e=>{let r='';for(const t of e){for(const s of t[0]==='g'?C2(t):[y(t)]){const o=S(s);if(j(o))return o;r+=o}}return r},
LEFT:e=>c(e,1),RIGHT:e=>c(e,0),
LEN:e=>{const r=S(y(e[0]));return j(r)?r:r.length},
DATE:e=>{const r=[];for(const t of e){const n=N2(t);if(j(n))return n;r.push(n)}
const[s,t,o]=r;if(s<1900||s>9999)return U;const n=s*12+(t-1),a=F(n/12);
const u=Date.UTC(a,n-a*12,1)/864e5+(o-1)+25569;
return u>=61&&u<=2958465?u:U},
YEAR:e=>E2(e,0),MONTH:e=>E2(e,1),DAY:e=>E2(e,2)};
function z(o,e,r){
if(o==='&'){const t=S(e);if(j(t))return t;const n=S(r);return j(n)?n:t+n}
if('+-*/^'.includes(o)){const t=M(e);if(j(t))return t;const n=M(r);if(j(n))return n;
if(o==='/')return n===0?Z:Q(t/n);
if(t===0&&o==='^'){if(n===0)return U;if(n<0)return Z}
const s={'+':t+n,'-':t-n,'*':t*n,'^':t**n}[o];return Q(s)}
if(j(e))return e;if(j(r))return r;const t=P(e,r);
return{'=':t===0,'<>':t!==0,'<':t<0,'>':t>0,'<=':t<=0,'>=':t>=0}[o]}
function y(e){switch(e[0]){
case'l':return e[1];
case'g':return e[5]?v(e[1],e[2]):V;
case'm':return N;
case'n':{const t=M(y(e[2]));return j(t)?t:-t||0}
case'p':{const t=M(y(e[1]));return j(t)?t:t/100}
case'f':return(H[e[1]]||(()=>N))(e.slice(2));
case'b':return z(e[1],y(e[2]),y(e[3]))}}
return x.filter(f=>f.content[0]==='=').map(f=>f.ref+'\t'+u(v(f.c,f.r))+'\n').join('')}
for(const e of f.readdirSync(I).sort()){const r=f.readFileSync(I+'/'+e+'/workbook.txt','utf8');let s;
try{s=w(r)}catch(t){s=r.split('\n').filter(l=>l.includes('=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}
f.mkdirSync(O+'/'+e,{recursive:true});f.writeFileSync(O+'/'+e+'/values.txt',s)}
