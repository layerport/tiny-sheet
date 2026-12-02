import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),X=v=>v?.e;
const[y0,y1,y2,y3,y4,y5,y6]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const Tn=v=>v===+v,Ts=v=>v?.charAt,Tb=v=>v===!0||v===!1;
const WH=v=>X(v)?v:Math.trunc(v),CN=(a,l,h)=>a.length<l|a.length>h,fin=x=>x-x==0?x:y5;
const T=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d?\d?)(?::\$?([A-Z])\$?([1-9]\d?\d?))?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const CC=s=>s.charCodeAt(0)-64;
const P=s=>{
const t=[...s.matchAll(T)];
let i=0;
const o=v=>t[i]?.[9]===v;
const b=(n,a)=>()=>{let x=n();while(t[i]&&~a.indexOf(t[i][9]))x=['b',t[i++][9],x,n()];return x;};
const r=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const a=CC(x[4]),b=+x[5],e=x[6],c=e?CC(e):a,d=e?+x[7]:b;return['g',a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d,e?0:1];}
if(x[8]){const w=x[8].toUpperCase();if(o('(')){i++;const A=[];if(!o(')')){A.push(c());while(o(','))i++,A.push(c());}i++;return['f',w,A];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w];}
const z=c();i++;return z;
};
const u=()=>{let x=o('-')||o('+')?['u',t[i++][9],u()]:r();while(o('%'))x=['u','%',x],i++;return x;};
const c=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<>=<=>');
return c();
}
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const TN=v=>{
if(Tn(v)||X(v))return v;
if(v==null)return 0;
if(Tb(v))return+v;
const m=NR.exec(v);
return m?m[3]?m[1]/100:+m[1]:y0;
};
const TT=v=>{
if(Ts(v)||X(v))return v;
if(v==null)return'';
if(Tb(v))return v?'TRUE':'FALSE';
return v?''+ +v.toPrecision(15):'0';
};
const TB=v=>{
if(Tb(v)||X(v))return v;
if(v==null)return!1;
if(Tn(v))return!!v;
const u=v.toUpperCase();
return u=='TRUE'?!0:u=='FALSE'?!1:y0;
};
const RK=v=>Tn(v)?0:Ts(v)?1:2;
const OR=(a,b)=>{
if(a==null||b==null){
if(a==null&&b==null)return 0;
a??=[0,'',!1][RK(b)];b??=[0,'',!1][RK(a)];
}
const x=RK(a),y=RK(b);
if(x!==y)return x<y?-1:1;
if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0;
};
const WB=text=>{
const C=new Map(),L=[];
for(const l of text.split('\n')){
if(!l)continue;
const t=l.indexOf('\t'),r=l.slice(0,t),s=l.slice(t+1),x={c:CC(r),r:+r.slice(1),ref:r};
if(s[0]=='='){x.a=P(s.slice(1));x.f=1;L.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+\.?\d*$/.test(s)?+s:s;
C.set(x.r*32+x.c,x);
}
const WC=a=>WH(TN(V(a)));
const nm=(n,o)=>{
if(n[0]=='g'){
if(n[5]){const x=C.get(n[2]*32+n[1]);if(x&&x.f)o.add(x);}
else for(const g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);
}else for(const a of n[0]=='f'?n[2]:[n[2],n[3]])if(a)nm(a,o);
};
const cc=new Set();
for(const f of L){const s=new Set([f]),q=[f];let h=0;while(q[0]&&!h){const x=q.pop();const d=new Set();nm(x.a,d);for(const y of d)if(y==f)h=1;else if(!s.has(y)){s.add(y);q.push(y);}}if(h)cc.add(f);}
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return y6;if(!('v'in x))x.v=V(x.a);return x.v??0;};
const Q=(a,b,c,d)=>{const o=[];for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)o.push(G(x,y));return o;};
const EX=x=>x[0]=='g'?Q(x[1],x[2],x[3],x[4]):[V(x)];
const NS=a=>{const o=[];for(const x of a){const q=x[0]=='g'?Q(x[1],x[2],x[3],x[4]):[TN(V(x))];for(const v of q){if(X(v))return v;if(x[0]!='g'||Tn(v))o.push(v);}}return o;};
const LK=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||X(x)||RK(x)-RK(v))continue;const o=OR(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const SD=(a,l)=>{
if(CN(a,1,2))return y0;
const t=TT(V(a[0]));if(X(t))return t;
const n=a[1]?WC(a[1]):1;if(X(n))return n;
if(n<0)return y0;
return l?t.slice(0,n):!n?'':t.slice(-n);
};
const PT=(a,k)=>{
if(CN(a,1,1))return y0;
let n=TN(V(a[0]));if(X(n))return n;
n|=0;
return n<61||n>2958465?y5:+new Date((n-25569)*864e5).toJSON().slice(k?k*3+2:0,k?k*3+4:4);
};
const AG=(a,f)=>{const x=NS(a);return X(x)?x:f(x);};
const FN={
SUM:a=>AG(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>AG(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):y1),
MIN:a=>AG(a,x=>x.length?Math.min(...x):0),
MAX:a=>AG(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=EX(x);for(const v of q)if(Tn(v)||x[0]!='g'&&(Tb(v)||Ts(v)&&!X(TN(v))))n++;}return n;},
IF:a=>{if(CN(a,2,3))return y0;const c=TB(V(a[0]));if(X(c))return c;return c?V(a[1]):a[2]?V(a[2]):!1;},
VLOOKUP:a=>{
if(CN(a,3,4))return y0;
const v=V(a[0]);if(X(v))return v;if(v==null)return y4;
const q=a[1];if(q[0]!='g')return y0;
const col=WC(a[2]);if(X(col))return col;
const ap=a[3]?TB(V(a[3])):!0;if(X(ap))return ap;
if(col<1)return y0;
if(col>q[3]-q[1]+1)return y2;
const k=LK(v,Q(q[1],q[2],q[1],q[4]),ap?1:0);
return k<0?y4:G(q[1]+col-1,q[2]+k);
},
INDEX:a=>{
if(CN(a,2,3))return y0;
const q=a[0];if(q[0]!='g')return y0;
let r=WC(a[1]),c=a[2]?WC(a[2]):1;if(X(r)||X(c))return X(r)?r:c;
if(!a[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return y0;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return y2;
return G(q[1]+c-1,q[2]+r-1);
},
MATCH:a=>{
if(CN(a,2,3))return y0;
const v=V(a[0]);if(X(v))return v;if(v==null)return y4;
const q=a[1];if(q[0]!='g')return y0;
let t=a[2]?WC(a[2]):1;if(X(t))return t;t=Math.sign(t);
if(q[2]!=q[4]&&q[1]!=q[3])return y4;
const k=LK(v,Q(q[1],q[2],q[3],q[4]),t);
return k<0?y4:k+1;
},
CONCAT:a=>{let s='';for(const x of a)for(const v of EX(x)){const t=TT(v);if(X(t))return t;s+=t;}return s;},
LEFT:a=>SD(a,1),
RIGHT:a=>SD(a,0),
LEN:a=>{if(CN(a,1,1))return y0;const t=TT(V(a[0]));return X(t)?t:t.length;},
DATE:a=>{
if(CN(a,3,3))return y0;
const p=a.map(WC),e=p.find(X);if(e)return e;
if(p[0]<1900||p[0]>9999)return y5;
const s=Date.UTC(p[0],p[1]-1,1)/864e5+25568+p[2];
return s>=61&&s<=2958465?s:y5;
},
YEAR:a=>PT(a,0),
MONTH:a=>PT(a,1),
DAY:a=>PT(a,2),
};
const V=n=>{
const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[5]?G(n[1],n[2]):y0;
if(k=='w')return y3;
if(k=='u'){
const v=V(n[2]);
if(n[1]=='+')return v;
const x=TN(v);if(X(x))return x;
return n[1]=='-'?-x:x/100;
}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):y3;}
const a=V(n[2]),b=V(n[3]),o=n[1];
if(o=='&'){const s=TT(a),t=TT(b);return X(s)?s:X(t)?t:s+t;}
if(o[1]||o=='='||o=='<'||o=='>'){
if(X(a))return a;if(X(b))return b;
const r=OR(a,b);
return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];
}
const x=TN(a),y=TN(b);if(X(x))return x;if(X(y))return y;
if(o=='/')return y?fin(x/y):y1;
if(o!='^')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(!x)return y?y<0?y1:0:y5;
const p=x**y;
return p!=p?y5:fin(p);
}
const FM=v=>X(v)?v.e:Tb(v)?v?'TRUE':'FALSE':Ts(v)?JSON.stringify(v):''+v;
return L.map(x=>x.ref+'\t'+FM(G(x.c,x.r))+'\n').join``;
}
for(const id of fs.readdirSync(I).sort()){const d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',WB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
