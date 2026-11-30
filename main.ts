import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v!==null&&typeof v==='object';
const D=E('#DIV/0!'),V=E('#VALUE!'),R=E('#REF!'),M=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),G=E('#CIRC!');
const f=x=>Number.isFinite(x)?x:U;
const T=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?(v?1:0):((m=>m?m[2]?+m[1]/100:+m[1]:V)(T.exec(v)));
const s=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const q=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:((u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase()));
const k=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const o=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof a==='string'?'':false;}const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x===1){const c=a.toLowerCase(),d=b.toLowerCase();return c<d?-1:c>d?1:0;}return a<b?-1:a>b?1:0;};
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function L(z){const o=[];let i=0;for(;;){while(i<z.length&&z[i]<=' ')i++;if(i>=z.length)return o;K.lastIndex=i;const m=K.exec(z);if(!m)throw new Error('t');i=K.lastIndex;
if(m[1]!==undefined)o.push(['n',+m[1]]);else if(m[2]!==undefined)o.push(['n',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)o.push(['r',m[3].replaceAll('$','')]);else if(m[4]!==undefined)o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]]);}}
function P(z){const t=L(z);let i=0;const O=v=>t[i]!==undefined&&t[i][0]==='o'&&t[i][1]===v;const j=v=>{if(!O(v))throw new Error('w'+v);i++;};
const B=(N,X)=>()=>{let a=N();while(t[i]!==undefined&&t[i][0]==='o'&&X.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,N()];}return a;};
const Y=()=>{const x=t[i++];if(x===undefined)throw new Error('e');
if(x[0]==='n')return['n',x[1]];
if(x[0]==='r'){const p=x[1].split(':'),a=p[0].charCodeAt(0)-64,b=+p[0].slice(1);if(p.length===1)return['r',a,b];const c=p[1].charCodeAt(0)-64,d=+p[1].slice(1);return['R',Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];}
if(x[0]==='w'){if(O('(')){i++;const a=[];if(!O(')')){a.push(C());while(O(',')){i++;a.push(C());}}j(')');return['f',x[1],a];}if(x[1]==='TRUE')return['n',true];if(x[1]==='FALSE')return['n',false];return['w',x[1]];}
if(x[0]==='o'&&x[1]==='('){const g=C();j(')');return g;}throw new Error('u');};
const H=()=>{if(O('-')||O('+')){const p=t[i++][1];return['u',p,H()];}return Y();};
const Z=()=>{let a=H();while(O('%')){i++;a=['p',a];}return a;};
const W=B(Z,['^']),S=B(W,['*','/']),T2=B(S,['+','-']),Q=B(T2,['&']),C=B(Q,['=','<>','<','>','<=','>=']);
const g=C();if(i<t.length)throw new Error('x');return g;}
const F2=Math.floor;
const J=(y,m,d)=>{m<=2&&y--;const a=F2(y/400),b=y-a*400;return a*146097+b*365+F2(b/4)-F2(b/100)+F2((153*(m+(m>2?-3:9))+2)/5)+d-719469;};
const H2=z=>{z+=719468;const e=F2(z/146097),w=z-e*146097,y=F2((w-F2(w/1460)+F2(w/36524)-F2(w/146096))/365),v=w-(365*y+F2(y/4)-F2(y/100)),p=F2((5*v+2)/153),m=p+(p<10?3:-9);return[y+e*400+(m<=2?1:0),m,v-F2((153*p+2)/5)+1];};
const EP=J(1899,12,30);
function wb(z){
const at=new Map();
for(const l of z.split('\n')){if(!l)continue;const b=l.indexOf('\t'),r=l.slice(0,b),c=l.slice(b+1),x=r.charCodeAt(0)-64,y=+r.slice(1),g=c[0]==='=';
at.set(y*32+x,{c:x,r:y,f:g,a:g?P(c.slice(1)):null,v:g?undefined:c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c});}
const fs=[...at.values()].filter(v=>v.f);
const vs=new Set();
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(vs.has(x))return G;vs.add(x);const v=ev(x.a);vs.delete(x);x.v=v===null?0:v;return x.v;};
const rc=a=>a[0]==='R'?{c1:a[1],r1:a[2],c2:a[3],r2:a[4]}:a[0]==='r'?{c1:a[1],r1:a[2],c2:a[1],r2:a[2]}:null;
const cl=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o;};
const nu=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cl(q)){if(e(v))return v;if(typeof v==='number')o.push(v);}}else{const v=n(ev(x));if(e(v))return v;o.push(v);}}return o;};
const sm=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&k(a)===k(b);
const lk=(v,l,t)=>{let g=-1;for(let m=0;m<l.length;m++){const x=l[m];if(!sm(x,v))continue;const p=o(x,v);if(t===0){if(p===0)return m;}else if(t===1?p<=0:p>=0)g=m;else break;}return g;};
const wh=v=>e(v)?v:Math.trunc(v),ct=(a,x,y)=>a.length>=x&&a.length<=y;
const ag=(a,g)=>{const x=nu(a);return Array.isArray(x)?g(x):x;};
const D2={
SUM:a=>ag(a,x=>f(x.reduce((p,v)=>p+v,0))),
AVERAGE:a=>ag(a,x=>x.length?f(x.reduce((p,v)=>p+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let g=0;for(const x of a){const y=rc(x);if(y){for(const v of cl(y))if(typeof v==='number')g++;continue;}const v=ev(x);g+=typeof v==='number'?1:typeof v==='boolean'||typeof v==='string'&&!e(n(v))?1:0;}return g;},
IF:a=>{if(!ct(a,2,3))return V;const c=q(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!ct(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const y=rc(a[1]);if(!y)return V;const c=wh(n(ev(a[2])));if(e(c))return c;const p=a.length===4?q(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>y.c2-y.c1+1)return R;const g=lk(v,cl({c1:y.c1,r1:y.r1,c2:y.c1,r2:y.r2}),p?1:0);if(g<0)return A;return cv(y.c1+c-1,y.r1+g);},
INDEX:a=>{if(!ct(a,2,3))return V;const y=rc(a[0]);if(!y)return V;let r=wh(n(ev(a[1])));if(e(r))return r;let c=1;if(a.length===3){c=wh(n(ev(a[2])));if(e(c))return c;}else if(y.r1===y.r2&&y.c2>y.c1){c=r;r=1;}if(r<1||c<1)return V;if(r>y.r2-y.r1+1||c>y.c2-y.c1+1)return R;return cv(y.c1+c-1,y.r1+r-1);},
MATCH:a=>{if(!ct(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const y=rc(a[1]);if(!y)return V;let t=1;if(a.length===3){t=wh(n(ev(a[2])));if(e(t))return t;t=Math.sign(t);}if(y.r1!==y.r2&&y.c1!==y.c2)return A;const g=lk(v,cl(y),t);return g<0?A:g+1;},
CONCAT:a=>{let g='';for(const x of a){const y=rc(x);for(const v of y?cl(y):[ev(x)]){const w=s(v);if(e(w))return w;g+=w;}}return g;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return V;const g=s(ev(a[0]));return e(g)?g:g.length;},
DATE:a=>{if(!ct(a,3,3))return V;const p=[];for(const x of a){const v=wh(n(ev(x)));if(e(v))return v;p.push(v);}if(p[0]<1900||p[0]>9999)return U;const m=p[0]*12+(p[1]-1),y=F2(m/12),g=J(y,m-y*12+1,1)+(p[2]-1)-EP;if(g<61||g>2958465)return U;return g;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!ct(a,1,2))return V;const t=s(ev(a[0]));if(e(t))return t;const g=a.length===2?wh(n(ev(a[1]))):1;if(e(g))return g;if(g<0)return V;return l?t.slice(0,g):g===0?'':t.slice(-g);}
function pt(a,w){if(!ct(a,1,1))return V;let g=n(ev(a[0]));if(e(g))return g;g=F2(g);if(g<61||g>2958465)return U;return H2(g+EP)[w];}
function ev(a){
const t=a[0];
if(t==='n')return a[1];
if(t==='r')return cv(a[1],a[2]);
if(t==='R')return V;
if(t==='w')return M;
if(t==='u'){const v=ev(a[2]);if(a[1]==='+')return v;const x=n(v);return e(x)?x:-x||0;}
if(t==='p'){const x=n(ev(a[1]));return e(x)?x:x/100;}
if(t==='f'){const g=D2[a[1]];return g?g(a[2]):M;}
return bn(a[1],ev(a[2]),ev(a[3]));}
function bn(op,a,b){
if(op==='&'){const x=s(a);if(e(x))return x;const y=s(b);return e(y)?y:x+y;}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(e(a))return a;if(e(b))return b;const p=o(a,b);return op==='='?p===0:op==='<>'?p!==0:op==='<'?p<0:op==='>'?p>0:op==='<='?p<=0:p>=0;}
const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;
if(op==='+')return f(x+y);if(op==='-')return f(x-y);if(op==='*')return f(x*y);
if(op==='/')return y===0?D:f(x/y);
if(x===0)return y===0?U:y<0?D:0;return f(x**y);}
const fm=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
return fs.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+fm(cv(x.c,x.r))+'\n').join('');}
for(const id of readdirSync(I).sort()){mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),wb(readFileSync(join(I,id,'workbook.txt'),'utf8')));}
