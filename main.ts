import fs from'node:fs';
const I='/input',O='/output';
const[E1,E2,E3,E4,E5,E6,E7]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>[c]);
const X=v=>v instanceof Array&&typeof v[0]==='string';
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]{1,2}|[-+*/^&%(),]))/gy;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const W=v=>X(v)?v:Math.trunc(v),G=x=>isFinite(x)?x:E6;
const N=v=>typeof v==='number'?v:v===null?0:X(v)?v:typeof v==='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):E2)(NR.exec(v));
const S=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:X(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E2;
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const BL=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;
const C=(a,b)=>{
a=BL(a,b);b=BL(b,a);
const x=R(a),y=R(b);
if(x!==y)return-(x<y)||1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:+(a>b);}
return Math.sign(+a-+b);};
const Y=(o,a,b)=>{
if(o==='&')return((s,t)=>X(s)?s:X(t)?t:s+t)(S(a),S(b));
if('=<>'.includes(o[0]))return X(a)?a:X(b)?b:((r)=>[r===0,r!==0,r<0,r>0,r<=0,r>=0]['= <> < > <= >='.split(' ').indexOf(o)])(C(a,b));
const x=N(a),y=N(b);if(X(x))return x;if(X(y))return y;
if(o==='^'){const p=x**y;return x===0&&y===0||p!==p?E6:x===0&&y<0?E1:G(p);}
if(o==='/')return y===0?E1:G(x/y);
return G(o==='+'?x+y:o==='-'?x-y:x*y);};
function P(s){
const t=[...s.matchAll(TK)];
let i=0;
const o=v=>t[i]?.[5]===v;
const b=(n,os)=>()=>{let a=n();while(os.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a;};
const p=()=>{
const q=t[i++];
if(q[1])return['l',+q[1]];
if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){const a=q[3].replace(/\$/g,'').split(':'),x=at(a[0]),y=a[1]?at(a[1]):x;return a[1]?['R',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])]:['r',x[0],x[1]];}
if(q[4]){const w=q[4].toUpperCase();
if(o('(')){i++;const a=[];if(!o(')'))do{a.push(c());}while(o(',')&&i++);i++;return['f',w,a];}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['l',E4];}
const z=c();i++;return z;};
const u=()=>{let a=o('-')||o('+')?['u',t[i++][5],u()]:p();while(o('%')){i++;a=['u','%',a];}return a;};
const c=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'=<> <= >=');
return c();}
function K(x){
const M=[],L=[];
for(const l of x.trim().split('\n')){
const[r,s]=l.split('\t'),[c,d]=at(r),q={c,r:d,ref:r};
if(s[0]==='='){q.a=P(s.slice(1));L.push(q);}
else q.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[d*32+c]=q;}
const Z=new Set(),sk=[];
const g=(c,r)=>{const q=M[r*32+c];
if(q===undefined)return null;
if(!q.a||q.v!==undefined)return q.v;
const i=sk.indexOf(q);
if(i>=0){sk.slice(i).map(x=>Z.add(x));return E7;}
sk.push(q);
const v=ev(q.a)??0;
sk.pop();
q.v=Z.has(q)?E7:v;return q.v;}
const rc=n=>n[0]==='r'?[n[1],n[2],n[1],n[2]]:n[0]==='R'?n.slice(1):null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;};
const ns=a=>{const o=[];
for(const x of a){const q=rc(x);
if(q){for(const v of co(q)){if(X(v))return v;typeof v==='number'&&o.push(v);}}
else{const v=N(ev(x));if(X(v))return v;o.push(v);}}
return o;};
const ag=(a,f)=>{const s=ns(a);return X(s)?s:f(s);};
const oc=(a,l,h)=>a.length<l||a.length>h;
const WN=x=>W(N(ev(x)));
const lk=(v,l,t)=>{let f=-1;if(v===null||X(v))return -1;const w=R(v);
for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||X(x)||R(x)!==w)continue;
const o=C(x,v);
if(t===0){if(o===0)return k;}
else if(t===1?o<=0:o>=0)f=k;
else break;}
return f;};
const sd=(a,left)=>{
if(oc(a,1,2))return E2;
const t=S(ev(a[0]));if(X(t))return t;
const n=WN(a[1]||['l',1]);if(X(n))return n;
if(n<0)return E2;
return left?t.slice(0,n):n===0?'':t.slice(-n);};
const dp=(a,k)=>{
if(oc(a,1,1))return E2;
let n=N(ev(a[0]));if(X(n))return n;
n|=0;if(n<61||n>2958465)return E6;
const p=new Date((n-25569)*864e5).toISOString().split(/[-T]/);
return+p[k];};
const lu=a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return E5;const q=rc(a[1]);if(!q)return E2;return{q,v,f:[q[0],q[1],q[0],q[3]]};};
const LV=(a,l,h)=>oc(a,l,h)?E2:lu(a);
const H={
SUM:a=>ag(a,s=>G(s.reduce((t,x)=>t+x,0))),
AVERAGE:a=>ag(a,s=>s.length?G(s.reduce((t,x)=>t+x,0)/s.length):E1),
MIN:a=>ag(a,s=>s.length?Math.min(...s):0),
MAX:a=>ag(a,s=>s.length?Math.max(...s):0),
COUNT:a=>{let n=0;
for(const x of a){const q=rc(x);
if(q){for(const v of co(q))n+=typeof v==='number';continue;}
const v=ev(x);n+=v===+v||typeof v==='boolean'||(typeof v==='string'&&!X(N(v)));}
return n;},
IF:a=>{if(oc(a,2,3))return E2;
const c=B(ev(a[0]));return X(c)?c:c?ev(a[1]):ev(a[2]||['l',false]);},
VLOOKUP:a=>{const r=LV(a,3,4);if(X(r))return r;
const c=WN(a[2]);if(X(c))return c;
const p=B(ev(a[3]||['l',true]));if(X(p))return p;
if(c<1)return E2;
if(c+r.q[0]-1>r.q[2])return E3;
const k=lk(r.v,co(r.f),p?1:0);
return k<0?E5:g(r.q[0]+c-1,r.q[1]+k);},
INDEX:a=>{if(oc(a,2,3))return E2;
const q=rc(a[0]);if(!q)return E2;
let row=WN(a[1]);if(X(row))return row;
let col=1;
if(a.length===3){col=WN(a[2]);if(X(col))return col;}
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
if(row<1||col<1)return E2;
if(row+q[1]-1>q[3]||col+q[0]-1>q[2])return E3;
return g(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const r=LV(a,2,3);if(X(r))return r;
let t=WN(a[2]||['l',1]);if(X(t))return t;t=Math.sign(t);
if(r.q[1]!==r.q[3]&&r.q[0]!==r.q[2])return E5;
const k=lk(r.v,co(r.q),t);
return k<0?E5:k+1;},
CONCAT:a=>{let s='';
for(const x of a){const q=rc(x);
for(const v of q?co(q):[ev(x)]){const t=S(v);if(X(t))return t;s+=t;}}
return s;},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(oc(a,1,1))return E2;
const t=S(ev(a[0]));return X(t)?t:t.length;},
DATE:a=>{if(oc(a,3,3))return E2;
const p=a.map(WN),bad=p.find(X);
if(bad)return bad;
if(p[0]<1900||p[0]>9999)return E6;
const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;
return s<61||s>2958465?E6:s;},
YEAR:a=>dp(a,0),
MONTH:a=>dp(a,1),
DAY:a=>dp(a,2)};
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='r')return g(n[1],n[2]);
if(k==='R')return E2;
if(k==='u'){const v=ev(n[2]),x=N(v);return n[1]==='+'?v:X(x)?x:n[1]==='%'?x/100:-x;}
if(k==='f')return Object.hasOwn(H,n[1])?H[n[1]](n[2]):E4;
return Y(n[1],ev(n[2]),ev(n[3]));}
const fm=v=>X(v)?v[0]:typeof v==='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+(v||0);
return L.map(x=>`${x.ref}\t${fm(g(x.c,x.r))}\n`).join('');}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(`${O}/${id}`,{recursive:true});
fs.writeFileSync(`${O}/${id}/values.txt`,K(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));}
