// 数学：平行と合同（中2）
{
// 角の色：1つ目は赤、2つ目は青、3つ目は緑、求める角はオレンジ
const RE='#cf2438',BU='#1f6fd0',GR='#1f8a4c',OR='#e0782a',PU='#7433c9',GY='#8a9aa3',SB='#55697a',BL='#2b7da3',BF='#c9e9f8',OL='#ffdfbd',RD=Math.PI/180,f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(p,q,c=INK,w=3.5,e='')=>`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,p)=>{$(h).setAttribute('cx',f1(p[0]));$(h).setAttribute('cy',f1(p[1]))},hide=(h,v)=>$(h).style.display=v?'none':'';
const dot=(p,c=INK,r=6)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`,knob=(p,c=INK)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="12" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const pd=P=>'M'+P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',poly=(P,f,s='none',e='')=>`<path d="${pd(P)}" fill="${f}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round" ${e}/>`;
// 角度は度。右が0°、反時計回りが正
const pol=(o,r,a)=>[o[0]+r*Math.cos(a*RD),o[1]-r*Math.sin(a*RD)],dir=(o,p)=>Math.atan2(o[1]-p[1],p[0]-o[0])/RD,dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
// 点 o から見た p と q の間の角 [はじめ, おわり]（180°より小さいほう）
const btw=(o,p,q)=>{const a=dir(o,p),b=dir(o,q),d=((b-a)%360+360)%360;return d<=180?[a,a+d]:[b,b+360-d]},ang=(o,p,q)=>{const[a,b]=btw(o,p,q);return b-a};
// 角の印（おうぎ形）。a から b へ反時計回り
const sec=(o,r,a,b,c,op=.32,w=3.5)=>{if(b-a<.3)return'';if(b-a>359.5)b=a+359.5;const p=pol(o,r,a),q=pol(o,r,b),k=`A${r} ${r} 0 ${b-a>180?1:0} 0 ${f1(q[0])} ${f1(q[1])}`;return`<path d="M${f1(o[0])} ${f1(o[1])}L${f1(p[0])} ${f1(p[1])}${k}Z" fill="${c}" opacity="${op}"/><path d="M${f1(p[0])} ${f1(p[1])}${k}" fill="none" stroke="${c}" stroke-width="${w}"/>`};
// せまい角の文字は、辺に重ならないように頂点から遠くに置く
const lab=(o,r,a,b,s,c,z=20)=>{const w=b-a;if(w<60&&w>1)r=Math.max(r,Math.min(104,z*.62/Math.sin(w/2*RD)+13));const p=pol(o,r,(a+b)/2);return tx(p[0],p[1]+z*.36,s,c,z)};
// 角を動かす：mvT は平行移動、mvR は中点のまわりの180°回転。[中心, 足す角度]
const mvT=(o,q,t)=>[mix(o,q,t),0],mvR=(o,q,t,h=180)=>{const m=mix(o,q,.5);return[pol(m,dist(o,q)/2,dir(m,o)+h*t),h*t]};
const secM=([p,d],r,[a,b],c,op,w)=>sec(p,r,a+d,b+d,c,op,w),labM=([p,d],r,[a,b],s,c,z)=>lab(p,r,a+d,b+d,s,c,z);
const cross=(p,q,r,s)=>{const a=q[0]-p[0],b=q[1]-p[1],c=s[0]-r[0],d=s[1]-r[1],k=a*d-b*c,t=((r[0]-p[0])*d-(r[1]-p[1])*c)/k;return[p[0]+a*t,p[1]+b*t]};
// 平行の印、長さが等しい印
const chev=(p,a,c=GR,n=1)=>Array.from({length:n},(_,i)=>{const o=pol(p,i*9,a),u=pol(o,12,a+145),v=pol(o,12,a-145);return`<path d="M${f1(u[0])} ${f1(u[1])}L${f1(o[0])} ${f1(o[1])}L${f1(v[0])} ${f1(v[1])}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}).join('');
const tick=(p,q,n,c=OR,t=.5)=>{const m=mix(p,q,t),a=dir(p,q);return Array.from({length:n},(_,i)=>{const o=pol(m,(i-(n-1)/2)*8,a);return ln(pol(o,10,a+90),pol(o,10,a-90),c,4)}).join('')};
const cells=(id,L)=>put(id,L.map(([a,b,c])=>`<div>${a}<b class="${c||''}">${b}</b></div>`).join(''));
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="gkst">${L.map((t,i)=>`<span${i===k?'':' class="gkh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const sp=(c,s)=>`<span class="${c}">${s}</span>`,sm=q=>q*q*(3-2*q),walk=(v,to,dt,T=.9)=>calm||Math.abs(to-v)<=dt/T?to:v+Math.sign(to-v)*dt/T,part=(v,a)=>sm(clamp(v-a,0,1));
// 合計が変わらないように、整数にまるめる
const fix=(L,S)=>{const F=L.map(Math.floor);let r=S-F.reduce((a,b)=>a+b,0);L.map((v,i)=>[v-F[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(r-->0)F[i]++});return F};
// o を q へ動かす。q が動ける範囲の外にあるときは、範囲の中で q にいちばん近い所をさがす（端にそってすべるように動く）
const toward=(o,q,ok)=>{if(ok(q))return q;let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;ok(mix(o,q,m))?a=m:b=m}let r=mix(o,q,a),d=dist(r,q);
 for(let s=48,n=0;s>.2&&n<90;n++){let z=null;for(let i=0;i<16;i++){const p=pol(r,s,i*22.5),e=dist(p,q);if(e<d-.01&&ok(p)){z=p;d=e}}z?r=z:s/=2}return r};
// 画面に出す点 D を、目標の点 T へなめらかに近づける
const follow=(D,T,dt)=>{T.forEach((t,i)=>{const p=D[i]||(D[i]=[...t]);for(const j of[0,1])p[j]=calm||Math.abs(t[j]-p[j])<.1?t[j]:ease(p[j],t[j],dt,30)});D.length=T.length;return D};
const pick=(id,fn,k='k')=>$(id).onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)fn(+b.dataset[k])},picked=(id,v,k='k')=>[...$(id).querySelectorAll('button')].forEach(b=>press(b,+b.dataset[k]===v));
const NUM='〇一二三四五六七八九十';

/* ---- 1. 対頂角・同位角・錯角 ---- */
{
const M={l:8,m:-5,n:65,s:1,k:0,z:null,key:''},g=glide(),RN=['対頂角','同位角','錯角'],AN='abcdefgh';
// 角の番号：ℓの上が 0〜3（a〜d）、mの上が 4〜7（e〜h）。左上から反時計回り
const mate=(s,k)=>k===0?(s+2)%4+(s>3?4:0):k===1?(s+4)%8:{1:7,7:1,2:4,4:2}[s]??-1;
const geo=(l,m,n)=>{const d=85/Math.tan(n*RD),P=[310+d,140],Q=[310-d,310],A=(t,i)=>[[n,t+180],[t+180,n+180],[n+180,t+360],[t,n]][i];return{P,Q,sec:i=>A(i<4?l:m,i%4),o:i=>i<4?P:Q}};
$('gka1').innerHTML='<g></g>'+Array.from({length:8},(_,i)=>`<path data-i="${i}" fill="transparent" style="cursor:pointer"/>`).join('')+hit('gkahl')+hit('gkahm')+hit('gkahn');
const ask=()=>{let s,k,a;do{s=Math.floor(Math.random()*8);k=Math.floor(Math.random()*3);a=mate(s,k)}while(a<0||M.z&&M.z.s===s&&M.z.k===k);M.z={s,k,a,p:-1,ok:false}};
const step=dt=>{const gk=g.step({l:M.l,m:M.m,n:M.n},dt),z=M.z,k=[gk,M.s,M.k,z&&[z.s,z.k,z.p]].join();if(k===M.key)return;M.key=k;
 const{l,m,n}=g.V,G=geo(l,m,n),V=geo(M.l,M.m,M.n),s=z?z.s:M.s,rk=z?z.k:M.k,t=mate(s,rk),show=!z||z.ok,lp=(o,t,x)=>[x,o[1]-(x-o[0])*Math.tan(t*RD)],np=y=>[G.P[0]+(140-y)/Math.tan(n*RD),y],dg=i=>{const[a,b]=V.sec(i);return Math.round(b-a)};
 let o=card();
 // 角の組が作る形（X・F・Z）を太く見せる
 if(show&&t>=0){const W='#ffd98a',e='stroke-linejoin="round"',arm=(i,r)=>{const[a,b]=G.sec(i),lr=[180,180,0,0][i%4]+(i<4?l:m);return pol(G.o(i),r,lr)},up=i=>i%4===0||i%4===3;
  if(rk===0)o+=ln(pol(G.o(s),120,n),pol(G.o(s),-120,n),W,20,e)+ln(pol(G.o(s),130,s<4?l:m),pol(G.o(s),-130,s<4?l:m),W,20,e);
  else{const T=s<4?s:t,B=s<4?t:s;o+=ln(G.P,arm(T,130),W,20,e)+ln(G.Q,arm(B,130),W,20,e)+(rk===2?ln(G.P,G.Q,W,20,e):up(T)?ln(G.Q,np(66),W,20,e):ln(G.P,np(384),W,20,e))}}
 for(let i=0;i<8;i++)if(i===s||show&&i===t)o+=sec(G.o(i),40,...G.sec(i),i===s?RE:BU,.42,4);
 if(z&&z.p>=0&&!z.ok)o+=sec(G.o(z.p),40,...G.sec(z.p),GY,.35,4);
 const L=lp(G.P,l,560),R=lp(G.Q,m,560),N=np(36);
 o+=ln(lp(G.P,l,48),L)+ln(lp(G.Q,m,48),R)+ln(N,np(426));
 for(let i=0;i<8;i++){const[a,b]=G.sec(i),c=i===s?RE:show&&i===t?BU:z&&i===z.p?SB:'#6d828e';o+=lab(G.o(i),b-a<65?66:60,a,b,AN[i],c,i===s||show&&i===t?27:22)}
 o+=tx(30,lp(G.P,l,48)[1]+7,'ℓ',INK,26)+tx(28,lp(G.Q,m,48)[1]+7,'m',INK,26)+tx(np(426)[0]+(n>90?-22:22),432,'n',INK,26)+knob(L)+knob(R)+knob(N);
 $('gka1').firstChild.innerHTML=o;at('gkahl',L);at('gkahm',R);at('gkahn',N);
 all('#gka1 [data-i]').forEach((e,i)=>{const[a,b]=G.sec(i),O=G.o(i),P=[O];for(let j=0;j<=8;j++)P.push(pol(O,78,a+(b-a)*j/8));e.setAttribute('d',pd(P))});
 picked('gkak',rk);$('gkak').querySelectorAll('button').forEach(b=>b.disabled=!!z);
 const nm=i=>`∠${AN[i]}`,eq=t>=0&&dg(s)===dg(t);
 cells('gkacell',show?t<0?[[nm(s),dg(s)+'°','gkr'],[RN[rk],'なし','gkb'],['大きさ','—']]:[[nm(s),dg(s)+'°','gkr'],[RN[rk]+' '+nm(t),dg(t)+'°','gkb'],['大きさ',eq?'等しい':'ちがう',eq?'gkg':'']]:[[nm(s),'？','gkr'],[RN[rk],'？','gkb'],['大きさ','？']]);
 const T=['<b>対頂角</b>は、2直線が交わってできる、<b>向かい合った</b>角です。対頂角は、いつも<b>等しい</b>。','<b>同位角</b>は、2直線に対して<b>同じ位置</b>にある角です。太い線は、<b>F</b>か、Fを裏返した形になります。','<b>錯角</b>は、2直線の<b>内側</b>で、直線nをはさんで<b>反対側</b>にある角です。太い線は、<b>Z</b>か、Zを裏返した形になります。','この角は、2直線の<b>外側</b>にあります。中学校で錯角とよぶのは、<b>内側の4つの角</b>（b、c、e、h）だけです。'];
 stk('gkasay',T,rk===2&&(s===0||s===3||s===5||s===6)?3:rk);
 // 問題
 let Q='位置を覚えたら、問題に挑戦しよう';
 if(z){Q=`${sp('gkr',nm(z.s))} の ${sp('gkb',RN[z.k])} はどれ？`;if(z.ok)Q=`正解！ ${sp('gkb',nm(z.a))} です。`;else if(z.p>=0){const r=[0,1,2].find(k=>mate(z.s,k)===z.p);Q=z.p===z.s?'それは、もとの角です。':r!==undefined?`${nm(z.p)} は、${nm(z.s)} の${RN[r]}です。`:`${nm(z.p)} は、${nm(z.s)} の${RN[z.k]}ではありません。`}}
 put('gkaq',Q);$('gkago').textContent=!z?'問題に挑戦':z.ok?'次の問題':'別の問題';$('gkaend').disabled=!z;
 $('gkano').textContent=M.n+'°';setv('gkan',M.n)};
$('gka1').addEventListener('pointerdown',e=>{const i=e.target.dataset?.i;if(i===undefined)return;const z=M.z;if(!z)M.s=+i;else if(!z.ok){z.p=+i;z.ok=z.p===z.a}});
pick('gkak',k=>M.k=k);$('gkago').onclick=ask;$('gkaend').onclick=()=>M.z=null;inp('gkan',v=>M.n=v,g.live('n'));
for(const[h,k,y]of[['gkahl','l',140],['gkahm','m',310]])dragOn('gka1',h,p=>{const d=85/Math.tan(M.n*RD),x=k==='l'?310+d:310-d,v=clamp(Math.atan2(y-p.y,560-x)/RD,-15,15);g.hold(k,v);M[k]=Math.round(v)||0},null,()=>g.free(k));
dragOn('gka1','gkahn',p=>{const v=clamp(Math.atan2(189,p.x-310)/RD,35,145);g.hold('n',v);M.n=Math.round(v/5)*5},null,()=>g.free('n'));
animate($('gka1'),step);
parts.anglename={get:()=>({l:M.l,m:M.m,n:M.n,s:M.s,k:M.k}),start:d=>{if(d){M.l=d.l;M.m=d.m;M.n=d.n;M.s=d.s;M.k=d.k}M.z=null;g.clear();M.key='';setv('gkan',M.n,1);step(0)}};
}

/* ---- 2. 平行線と角 ---- */
{
const M={m:12,n:65,k:0,p:0,to:0,key:''},g=glide();$('gkb1').innerHTML='<g></g>'+hit('gkbhm',34)+hit('gkbhn');
const step=dt=>{M.p=walk(M.p,M.to,dt,1.1);const gk=g.step({m:M.m,n:M.n},dt),k=[gk,M.m,M.n,M.k,M.p].join();if(k===M.key)return;M.key=k;
 const{m,n}=g.V,d=85/Math.tan(n*RD),P=[310+d,140],Q=[310-d,310],np=y=>[P[0]+(140-y)/Math.tan(n*RD),y],mp=x=>[x,310-(x-Q[0])*Math.tan(m*RD)],pr=M.m===0&&Math.abs(m)<.3,q=sm(M.p),S=M.k?[180,n+180]:[0,n],v=M.k?mvR(P,Q,q):mvT(P,Q,q),A=M.n,B=M.n-M.m,done=M.p>=1,R=62;
 let o=card()+sec(Q,R,m,n,BU,.38,4)+(q>.02?sec(P,R,...S,RE,.1,2):'');
 // 重ねたときのすき間
 if(done&&Math.abs(m)>.6)o+=sec(Q,R+34,Math.min(m,0),Math.max(m,0),OR,.75,4);
 o+=ln([40,140],[580,140])+ln(mp(40),mp(556))+ln(np(36),np(426));
 if(pr)o+=chev([470,140],0)+chev([470,310],0);
 // 動かす角（辺つき）
 const[c,t]=v;o+=ln(c,pol(c,R+30,S[0]+t),RE,5)+ln(c,pol(c,R+30,S[1]+t),RE,5)+secM(v,R,S,RE,.38,5);
 o+=q<.5||!done?labM(v,R+26,S,A+'°',RE,23):'';if(!done)o+=q<.6?lab(Q,R+26,m,n,B+'°',BU,23):'';else o+=pr?lab(Q,R+30,m,n,A+'°',GR,26):lab(Q,R+54,Math.max(m,0),n,`${A}°と${B}°`,INK,21)+(Math.abs(M.m)>2?tx(Q[0]+R+58,310+(m>0?-1:1)*(R+64)*Math.abs(Math.sin(m*RD))/2+7,`差 ${Math.abs(M.m)}°`,'#b8560f',20,'start'):'');
 o+=tx(24,147,'ℓ',INK,26)+tx(22,mp(40)[1]+7,'m',INK,26)+tx(np(426)[0]+(n>90?-22:22),432,'n',INK,26)+knob(mp(556))+knob(np(36));
 $('gkb1').firstChild.innerHTML=o;at('gkbhm',mp(556));at('gkbhn',np(36));picked('gkbk',M.k);$('gkbgo').textContent=M.to?'もとの場所に戻す':'赤い角を、青い角に重ねる';
 cells('gkbcell',[['赤い角',A+'°','gkr'],['青い角',B+'°','gkb'],['ℓ と m',M.m?'平行でない':'平行',M.m?'gkt':'gkg']]);
 $('gkbmo').textContent=M.m?`${Math.abs(M.m)}°かたむく`:'平行';$('gkbno').textContent=M.n+'°';setv('gkbm',M.m);setv('gkbn',M.n);
 const w=k=>[`ℓ と m が平行でないので、${k}の大きさは<b>ちがいます</b>。mを動かして、ぴったり重なる所をさがそう。`,`<b>ℓ // m ならば、${k}は等しい</b>。<br>逆に、<b>${k}が等しければ、ℓ // m</b> といえます。`];stk('gkbsay',[...w('同位角'),...w('錯角')],M.k*2+(M.m?0:1))};
inp('gkbm',v=>M.m=v,g.live('m'));inp('gkbn',v=>M.n=v,g.live('n'));pick('gkbk',k=>{if(k!==M.k){M.k=k;M.p=M.to=0}});$('gkbgo').onclick=()=>M.to=+!M.to;
dragOn('gkb1','gkbhm',p=>{const x=310-85/Math.tan(M.n*RD),v=clamp(Math.atan2(310-p.y,556-x)/RD,-15,15);g.hold('m',v);M.m=Math.round(v)||0},null,()=>g.free('m'));
dragOn('gkb1','gkbhn',p=>{const v=clamp(Math.atan2(189,p.x-310)/RD,35,145);g.hold('n',v);M.n=Math.round(v/5)*5},null,()=>g.free('n'));
animate($('gkb1'),step);
parts.parangle={get:()=>({m:M.m,n:M.n,k:M.k}),start:d=>{if(d){M.m=d.m;M.n=d.n;M.k=d.k}M.p=M.to=0;g.clear();M.key='';setv('gkbm',M.m,1);setv('gkbn',M.n,1);step(0)}};
}

/* ---- 3. 折れ線の角 ---- */
{
const L=85,N=365,M={k:1,s:0,v:0,P:[345,210],Q:[240,285],D:[],key:''},A0={1:[150,L],2:[170,L]},B0={1:[150,N],2:[400,N]};$('gkc1').innerHTML='<g></g>'+hit('gkch1',36)+hit('gkch2',36);
const an=(P=M.P,Q=M.Q)=>M.k===1?{a:-dir(A0[1],P),b:dir(B0[1],P)}:{a:-dir(A0[2],P),m:dir(Q,P),b:-dir(Q,B0[2])};
const ok=(P,Q)=>{const r=an(P,Q);return Object.values(r).every(v=>v>=12&&v<=82)&&P[0]<=560&&(M.k===1||P[1]>=125&&Q[1]<=325&&Q[0]>=60)};
const step=dt=>{M.v=walk(M.v,M.s,dt,1);const[P,Q]=follow(M.D,[M.P,M.Q],dt),k=[M.k,M.s,M.v,...P,...Q].join();if(k===M.key)return;M.key=k;
 const A=A0[M.k],B=B0[M.k],r=an(P,Q),two=M.k===2,l=part(M.v,0),R=44,T=68,wh=x=>[x,0];let o=card();
 const a=Math.round(r.a),b=Math.round(r.b),m=two?Math.round(r.m):0,hl=(p,w)=>w>.01?ln([p[0]-(p[0]-40)*w,p[1]],[p[0]+(580-p[0])*w,p[1]],PU,3.5,'stroke-dasharray="10 9"'):'';
 o+=hl(P,l)+(two?hl(Q,l):'');
 if(!two){const t=part(M.v,1),v1=mvR(A,P,t),v2=mvR(B,P,t),S1=[-r.a,0],S2=[0,r.b];
  o+=t<1?sec(P,R+8,180-r.a,180+r.b,OR,.22,5)+(t?'':lab(P,R+30,180-r.a,180+r.b,'x',OR,30)):'';
  if(t>0)o+=sec(A,R,...S1,RE,.12,2)+sec(B,R,...S2,BU,.12,2);
  o+=secM(v1,R,S1,RE,.4,4)+secM(v2,R,S2,BU,.4,4)+labM(v1,T,S1,a+'°',RE,22)+labM(v2,T,S2,b+'°',BU,22)}
 else{const t=part(M.v,1),t2=part(M.v,2),v1=mvR(A,P,t),v2=mvR(P,Q,t2),v3=mvR(B,Q,t2),S1=[-r.a,0],S2=[180,180+r.m],S3=[180-r.b,180];
  o+=t2<1?sec(Q,R+8,-r.b,r.m,OR,.22,5)+(t2?'':lab(Q,R+30,-r.b,r.m,'x',OR,30)):'';
  if(t<1)o+=sec(P,R+8,180-r.a,180+r.m,GR,.2,4)+(t?'':lab(P,T+22,180-r.a,180+r.m,a+m+'°',GR,22));
  if(t>0)o+=sec(A,R,...S1,RE,.12,2);
  if(t>=1){if(t2>0)o+=sec(P,R,...S2,GR,.12,2)+sec(B,R,...S3,BU,.12,2);o+=secM(v2,R,S2,GR,.4,4)+labM(v2,T,S2,m+'°',GR,22)}
  o+=secM(v1,R,S1,RE,.4,4)+secM(v3,R,S3,BU,.4,4)+labM(v1,T,S1,a+'°',RE,22)+labM(v3,T,S3,b+'°',BU,22)}
 o+=ln([40,L],[580,L])+ln([40,N],[580,N])+chev([510,L],0)+chev([510,N],0)+tx(24,L+7,'ℓ',INK,26)+tx(22,N+7,'m',INK,26);
 o+=`<path d="M${(two?[A,P,Q,B]:[A,P,B]).map(p=>p.map(f1).join(' ')).join('L')}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`+knob(P)+(two?knob(Q):'');
 $('gkc1').firstChild.innerHTML=o;at('gkch1',P);at('gkch2',Q);hide('gkch2',!two);picked('gkck',M.k);
 const last=two?3:2,s=M.s,nx=['補助線を引く',two?'赤い角を移す':'錯角を移す',two?'緑と青の角を移す':'','∠x が求められた'];
 $('gkcgo').textContent=s>=last?nx[3]:nx[s];$('gkcgo').disabled=s>=last;$('gkcbk').disabled=!s;
 const ra=sp('gkr',a+'°'),rb=sp('gkb',b+'°'),rm=sp('gkg',m+'°');
 put('gkcq',s<last?two&&s===2?`${a+m}° − ${ra} ＝ ${rm}`:`${sp('gko','∠x')} は何度？`:two?`${sp('gko','∠x')} ＝ ${rm} ＋ ${rb} ＝ ${m+b}°`:`${sp('gko','∠x')} ＝ ${ra} ＋ ${rb} ＝ ${a+b}°`);
 const T1=['このままでは、同位角も錯角も見つかりません。折れた点を通って、ℓ、mに<b>平行な直線</b>を引こう。','∠x が、上と下の<b>2つの角</b>に分かれました。それぞれの<b>錯角</b>はどこかな。','<b>平行線の錯角は等しい</b>ので、赤と青の角が、そのまま∠xに集まります。折れた点を動かしても、同じように求められます。'],T2=['折れた点が2つあるときは、<b>それぞれの点</b>を通る平行線を引こう。','赤い角の<b>錯角</b>が、上の折れた点にあります。','上の折れた点の角から赤い角をひくと、<b>残りの角</b>が分かります。残りの角にも、錯角があります。','∠x は、<b>錯角を2回</b>使って求められました。'];
 stk('gkcsay',[...T1,...T2],two?3+s:s)};
pick('gkck',k=>{if(k===M.k)return;M.k=k;M.s=M.v=0;M.D=[];[M.P,M.Q]=k===1?[[345,210],[240,285]]:[[365,195],[215,285]]});
$('gkcgo').onclick=()=>M.s=Math.min(M.s+1,M.k+1);$('gkcbk').onclick=()=>M.s=Math.max(0,M.s-1);
dragOn('gkc1','gkch1',p=>M.P=toward(M.P,[p.x,p.y],q=>ok(q,M.Q)));dragOn('gkc1','gkch2',p=>M.Q=toward(M.Q,[p.x,p.y],q=>ok(M.P,q)));
animate($('gkc1'),step);
parts.zigzag={get:()=>({k:M.k,P:[...M.P],Q:[...M.Q]}),start:d=>{if(d){M.k=d.k;M.P=[...d.P];M.Q=[...d.Q]}M.D=[];M.s=M.v=0;M.key='';step(0)}};
}

/* ---- 4. 折った紙テープ ---- */
{
const T=232,B=380,F=[300,B],X=584,M={f:62,v:0,s:0,run:0,key:''},g=glide();$('gkd1').innerHTML='<g></g>'+hit('gkdh',34);
// 折り目 F→E で折る。a＝折った角（0〜180）。持ち上がった分だけ大きく見せる
const fold=(p,t,a)=>{const ux=Math.cos(t),uy=-Math.sin(t),x=p[0]-F[0],y=p[1]-F[1],l=x*ux+y*uy,n=x*-uy+y*ux,k=1+Math.abs(n)*Math.sin(a)/800,L=l*k,W=n*Math.cos(a)*k;return[F[0]+L*ux-W*uy,F[1]+L*uy+W*ux]};
const step=dt=>{if(M.run){M.v=calm?(M.run>0?180:0):clamp(M.v+M.run*dt*130,0,180);if(M.v===(M.run>0?180:0)){M.run=0}setv('gkdv',M.v)}if(M.v<179.5)M.s=0;else if(!M.s)M.s=1;
 const gk=g.step({f:M.f},dt),k=[gk,M.f,M.v,M.s,M.run].join();if(k===M.key)return;M.key=k;
 const f=g.V.f,t=f*RD,a=M.v*RD,E=[F[0]+(B-T)/Math.tan(t),T],W=[E,[X,T],[X,B],F],D=W.map(p=>fold(p,t,a)),done=M.v>179.5,s=M.s,G=[F[0]+(B-T)/Math.tan(2*t),T],r=46,back=M.v>90;
 let o=card()+poly([[36,T],E,F,[36,B]],BF,BL);
 if(M.v>1)o+=poly(W,'none',GY,'stroke-dasharray="8 8" opacity=".8"');
 if(M.v>1&&!done)o+=`<path d="${pd(D.map(p=>[p[0]+10*Math.sin(a),p[1]+14*Math.sin(a)]))}" fill="#233b47" opacity=".13"/>`;
 o+=poly(D,back?OL:BF,back?OR:BL,done?'fill-opacity=".82"':'');
 if(done)o+=ln(G,E,BL,3.5,'stroke-dasharray="8 7"');
 o+=ln(E,F,INK,done?4.5:3.5,done?'':'stroke-dasharray="10 8"');
 // 折り目と辺の角。紙といっしょに動く
 const S=[F];for(let i=0;i<=10;i++)S.push(pol(F,r,f*i/10));o+=M.v>1?sec(F,r,0,f,RE,.12,2.5):'';o+=`<path d="${pd(S.map(p=>fold(p,t,a)))}" fill="${RE}" fill-opacity=".4" stroke="${RE}" stroke-width="3.5"/>`;
 o+=lab(F,r+26,0,f,M.f+'°',RE,22);if(done)o+=lab(F,r+26,f,2*f,M.f+'°',RE,22);
 if(s>=2)o+=sec(E,r,180,180+f,BU,.4,4)+lab(E,r+24,180,180+f,M.f+'°',BU,22);
 if(done){const z=s>=3?180-2*M.f+'°':'x';o+=sec(G,38,2*f-180,0,OR,.45,4)+lab(G,62,2*f-180,0,z,'#c85a00',s>=3?22:28)}
 o+=knob(E);$('gkd1').firstChild.innerHTML=o;at('gkdh',E);
 $('gkdfo').textContent=M.f+'°';setv('gkdf',M.f);if(!M.run)setv('gkdv',M.v);
 $('gkdgo').textContent=['紙テープを折る','錯角を見つける','∠x を求める','紙テープを開く'][s];$('gkdgo').disabled=!!M.run;
 const F1=sp('gkr',M.f+'°'),F2=sp('gkb',M.f+'°');put('gkdq',s<3?`${sp('gko','∠x')} は何度？`:`${sp('gko','∠x')} ＝ 180° − ${F1} − ${F2} ＝ ${180-2*M.f}°`);
 stk('gkdsay',['バーかボタンで、紙テープを折ってみよう。赤い角が、紙といっしょに動きます。','折る前と折ったあとで、<b>赤い角の大きさは同じ</b>です。折ってできた図では、同じ大きさの角が2つ並びます。','紙テープの上の辺と下の辺は<b>平行</b>です。だから、赤い角の<b>錯角</b>（青い角）も、同じ大きさです。','三角形の<b>内角の和は180°</b>なので、∠x が求められます。折り目を動かして、∠x の変わり方も見てみよう。'],s)};
$('gkdv').oninput=()=>{M.run=0;M.v=+$('gkdv').value};inp('gkdf',v=>M.f=v,g.live('f'));$('gkdgo').onclick=()=>{if(M.s===0)M.run=1;else if(M.s===3)M.run=-1;else M.s++};
dragOn('gkd1','gkdh',p=>{const v=clamp(Math.atan2(B-T,p.x-F[0])/RD,30,75);g.hold('f',v);M.f=Math.round(v)},null,()=>g.free('f'));
animate($('gkd1'),step);
parts.foldtape={get:()=>({f:M.f}),start:d=>{if(d)M.f=d.f;M.v=M.s=M.run=0;g.clear();M.key='';setv('gkdv',0,1);setv('gkdf',M.f,1);step(0)}};
}

/* ---- 5. 三角形の内角と外角 ---- */
{
const Y=345,M={A:[215,110],bx:90,cx:330,k:0,p:0,to:null,D:[],key:''};$('gke1').innerHTML='<g></g>'+hit('gkeha',36)+hit('gkehb')+hit('gkehc');
const ok=(A,bx,cx)=>{const B=[bx,Y],C=[cx,Y];return cx-bx>90&&bx>=40&&cx<=430&&A[0]>=40&&A[0]<=580&&A[1]>=50&&Y-A[1]>=70&&[ang(A,B,C),ang(B,A,C),ang(C,A,B)].every(v=>v>=20)};
const step=dt=>{if(M.to!==null){M.p=walk(M.p,M.to,dt/2,.8);setv('gkep',M.p*200);if(M.p===M.to)M.to=null}const[A,B,C]=follow(M.D,[M.A,[M.bx,Y],[M.cx,Y]],dt),k=[...A,B[0],C[0],M.k,M.p,M.to].join();if(k===M.key)return;M.key=k;
 const D=[596,Y],[a,b,c]=fix([ang(A,B,C),ang(B,A,C),ang(C,A,B)],180),ta=sm(clamp(M.p*2,0,1)),tb=sm(clamp(M.p*2-1,0,1)),SA=btw(A,B,C),SB2=btw(B,A,C),SC=btw(C,A,B),va=mvR(A,C,ta,-180),vb=mvT(B,C,tb),e=dir(B,A),E=pol(C,170,e),ex=M.k===1,done=M.p>=1,R=46,T=70;
 let o=card()+poly([A,B,C],BF)+(ex||M.p>0?ln(C,D,INK,3.5)+tx(588,Y+34,'D',INK,24):'');
 if(M.p>0)o+=ln(C,mix(C,E,Math.min(1,M.p*6)),PU,3.5,'stroke-dasharray="10 9"')+(M.p>.17?chev(pol(C,120,e),e,PU)+chev(mix(B,A,.55),e,PU):'');
 if(ex)o+=sec(C,R+(done?46:8),0,SC[0],OR,done?.06:.25,5)+(done?'':M.p<.3?lab(C,T+10,0,SC[0],180-c+'°',"#c85a00",23):'');
 if(ta>0)o+=sec(A,R,...SA,RE,.12,2);if(tb>0)o+=sec(B,R,...SB2,BU,.12,2);
 o+=sec(C,R,...SC,GR,ex?.12:.4,ex?2:4)+(ex?'':lab(C,T,...SC,c+'°',GR,22))+poly([A,B,C],'none',INK);
 o+=secM(va,R,SA,RE,.42,4)+secM(vb,R,SB2,BU,.42,4)+labM(va,T,SA,a+'°',RE,22)+labM(vb,T,SB2,b+'°',BU,22);
 if(done&&!ex)o+=`<path d="M${f1(C[0]-104)} ${Y+18}H${f1(C[0]+104)}" stroke="${OR}" stroke-width="4"/>`+tx(C[0]+(C[0]>300?-70:70),Y+48,'一直線 180°','#c85a00',22);
 if(done&&ex)o+=lab(C,R+80,0,SB2[1],a+b+'°','#c85a00',26);
 o+=knob(A)+knob(B)+knob(C)+tx(A[0],A[1]-22,'A',INK,24)+tx(B[0],Y+38,'B',INK,24)+tx(C[0]+(done&&!ex?C[0]>300?26:-26:0),Y+38+(done&&!ex?10:0),'C',INK,24)+(M.p>.17?tx(E[0]+18,E[1]+4,'E',PU,22):'');
 $('gke1').firstChild.innerHTML=o;at('gkeha',A);at('gkehb',B);at('gkehc',C);picked('gkek',M.k);
 cells('gkecell',[['∠A',a+'°','gkr'],['∠B',b+'°','gkb'],ex?['外角 ∠ACD',180-c+'°','gko']:['∠C',c+'°','gkg']]);
 put('gkeq',ex?`${sp('gkr',a+'°')} ＋ ${sp('gkb',b+'°')} ＝ ${done?sp('gko',a+b+'°'):'？'}`:`${sp('gkr',a+'°')} ＋ ${sp('gkb',b+'°')} ＋ ${sp('gkg',c+'°')} ＝ ${done?'180°':'？'}`);
 $('gkego').textContent=done?'角をもとに戻す':'角Aと角Bを、Cに集める';$('gkego').disabled=M.to!==null;if(M.to===null)setv('gkep',M.p*200);
 stk('gkesay',['点Cを通って、辺ABに<b>平行な直線CE</b>を引き、赤と青の角を動かします。','赤い角は<b>錯角</b>、青い角は<b>同位角</b>なので、同じ大きさのままCに集まります。3つで一直線になるので、<b>三角形の内角の和は180°</b>です。','辺BCをのばしてできる∠ACDを、頂点Cの<b>外角</b>といいます。赤と青の角を動かして、くらべてみよう。','外角∠ACDに、赤と青の角がぴったり入ります。<b>三角形の外角は、それととなり合わない2つの内角の和に等しい</b>。'],M.k*2+(done?1:0))};
pick('gkek',k=>M.k=k);$('gkego').onclick=()=>M.to=M.p>=1?0:1;$('gkep').oninput=()=>{M.to=null;M.p=$('gkep').value/200};
dragOn('gke1','gkeha',p=>M.A=toward(M.A,[p.x,p.y],q=>ok(q,M.bx,M.cx)));dragOn('gke1','gkehb',p=>M.bx=toward([M.bx,0],[p.x,0],q=>q[1]===0&&ok(M.A,q[0],M.cx))[0]);dragOn('gke1','gkehc',p=>M.cx=toward([M.cx,0],[p.x,0],q=>q[1]===0&&ok(M.A,M.bx,q[0]))[0]);
animate($('gke1'),step);
parts.trisum={get:()=>({A:[...M.A],bx:M.bx,cx:M.cx,k:M.k}),start:d=>{if(d){M.A=[...d.A];M.bx=d.bx;M.cx=d.cx;M.k=d.k}M.D=[];M.p=0;M.to=null;M.key='';setv('gkep',0,1);step(0)}};
}

/* ---- 角の二等分線 ---- */
{
const Y=372,M={a:60,b:70,k:0,s:0,v:0,key:''},g=glide(),si=d=>Math.sin(d*RD),co=d=>Math.cos(d*RD);let off=[0,0],hold=null;$('gkl1').innerHTML='<g></g>'+hit('gklh',36);
// 底辺BCの長さを1としたときの、頂点Aと交点の場所（Bが原点、上が正）
const unit=(a,b,k)=>{const c=180-a-b,r=si(c)/si(a),t=k?co(c/2)/si(a/2):si(c/2)/si(90+a/2);return{A:[r*co(b),r*si(b)],I:[t*co(b/2),t*si(b/2)]}};
const lay=(a,b,k)=>{const{A,I}=unit(a,b,k),P=[A,...(k?[I]:[]),[0,0],[k?1.35:1,0]],x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),h=Math.max(...P.map(p=>p[1])),L=Math.min(400,500/(x1-x0),296/h);return{L,x:310-(x0+x1)/2*L}};
const ok=(a,b)=>a>=30&&a<=100&&b>=24&&180-a-b>=24;
const step=dt=>{M.v=walk(M.v,M.s,dt,.7);const l=hold||lay(M.a,M.b,M.k),gk=g.step({a:M.a,b:M.b,x:l.x,L:l.L},dt),k=[gk,M.a,M.b,M.k,M.s,M.v].join();if(k===M.key)return;M.key=k;
 const{a,b,x,L}=g.V,c=180-a-b,U=unit(a,b,M.k),pt=p=>[x+p[0]*L,Y-p[1]*L],A=pt(U.A),I=pt(U.I),B=[x,Y],C=[x+L,Y],ex=M.k===1,s=M.s,X=ex?a/2:90+a/2,R=40;let o=card();
 o+=poly([A,B,C],s===1?'#fff0b0':BF);if(s>=2)o+=poly([I,B,C],'#fff0b0');
 if(ex)o+=ln(C,[Math.min(598,C[0]+Math.max(110,I[0]-C[0])),Y]);
 o+=ln(B,mix(B,I,ex?1.04:1),BU,3.5)+ln(C,mix(C,I,ex?1.04:1),GR,3.5)+poly([A,B,C],'none',INK);
 const q=ex?[0,(180-c)/2,180-c]:[180-c,180-c/2,180];
 o+=sec(B,R,0,b/2,BU,.4,4)+sec(B,R+7,b/2,b,BU,.22,4)+sec(C,R,q[0],q[1],GR,.4,4)+sec(C,R+7,q[1],q[2],GR,.22,4);
 const mk=(O,u,v,f,c)=>{const p=pol(O,Math.max(R+20,11/Math.sin((v-u)/2*RD)+6),(u+v)/2);return`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="6.5" fill="${f}" stroke="${c}" stroke-width="3.5"/>`};
 for(const[u,v]of[[0,b/2],[b/2,b]])o+=mk(B,u,v,BU,BU);for(let i=0;i<2;i++)o+=mk(C,q[i],q[i+1],'#fff',GR);
 o+=sec(A,R-4,180+b,360-c,RE,.42,4)+lab(A,R+22,180+b,360-c,M.a+'°',RE,22);
 const w=btw(I,B,C);o+=sec(I,ex?46:28,...w,OR,.5,4)+lab(I,ex?72:52,...w,s>=2?(ex?M.a/2:90+M.a/2)+'°':'x','#c85a00',s>=2?22:28);
 o+=dot(I,OR,7)+knob(A)+tx(A[0],A[1]-22,'A',INK,24)+tx(B[0]-6,Y+34,'B',INK,24)+tx(C[0],Y+34,'C',INK,24)+tx(I[0]+(ex?26:-24),I[1]+(ex?14:-6),ex?'D':'I',INK,22);
 $('gkl1').firstChild.innerHTML=o;at('gklh',A);picked('gklk',M.k);
 const MB=sp('gkb','●'),MC=sp('gkg','○'),ra=sp('gkr',M.a+'°'),xx=sp('gko','∠x'),h=(180-M.a)/2;
 put('gklq',(ex?[`${xx} は何度？<br><small>●は∠Bの半分、○は∠Cの外角の半分</small>`,`${MC}${MC} ＝ ${ra} ＋ ${MB}${MB}<br>${MC} ＝ ${M.a/2}° ＋ ${MB}`,`${MC} ＝ ${xx} ＋ ${MB}<br>${xx} ＝ ${ra} ÷ 2 ＝ ${M.a/2}°`]:[`${xx} は何度？<br><small>●は∠Bの半分、○は∠Cの半分</small>`,`${MB}${MB} ＋ ${MC}${MC} ＝ 180° − ${ra}<br>${MB} ＋ ${MC} ＝ ${h}°`,`${xx} ＝ 180° − (${MB} ＋ ${MC})<br>＝ 180° − ${h}° ＝ ${180-h}°`])[s]);
 $('gklgo').textContent=['三角形ABCを見る',ex?'三角形DBCを見る':'三角形IBCを見る','∠x が求められた'][s];$('gklgo').disabled=s>1;$('gklbk').disabled=!s;
 $('gklao').textContent=M.a+'°';$('gklbo').textContent=M.b+'°';setv('gkla',M.a);setv('gklb',M.b);
 const t='<b>∠Bのバー</b>を動かしてみよう。∠Aが同じなら、三角形の形が変わっても、∠x は<b>変わりません</b>。';
 stk('gklsay',['∠Bと∠Cの二等分線をひきました。∠Bも∠Cも分からなくても、∠x は求められます。','三角形の<b>内角の和</b>から、●2つと○2つの和が分かります。半分にすると、<b>●＋○</b> です。','∠Bの二等分線と、∠Cの<b>外角</b>の二等分線をひきました。∠Bが分からなくても、∠x は求められます。','三角形ABCの<b>外角</b>は、∠Aと∠Bの和です。全体を半分にすると、○が表せます。',t],s===2?4:M.k*2+s)};
inp('gkla',v=>{M.a=v;M.b=clamp(M.b,24,156-v)},g.live('a'));inp('gklb',v=>{M.b=Math.min(v,156-M.a)},v=>g.live('b')(v===null?null:Math.min(v,156-M.a)));
pick('gklk',k=>{if(k!==M.k){M.k=k;M.s=M.v=0}});$('gklgo').onclick=()=>M.s=Math.min(2,M.s+1);$('gklbk').onclick=()=>M.s=Math.max(0,M.s-1);
// 点Aを動かしている間は、底辺BCを動かさない
dragOn('gkl1','gklh',p=>{const B=[hold.x,Y],C=[hold.x+hold.L,Y],an=q=>[ang(q,B,C),ang(B,q,C)],U=unit(g.V.a,g.V.b,0).A,now=[B[0]+U[0]*hold.L,Y-U[1]*hold.L],q=toward(now,[p.x,p.y],q=>{if(q[1]>Y-40||q[1]<44||q[0]<30||q[0]>590)return false;const[a,b]=an(q);if(M.k){const I=unit(a,b,1).I;if(B[0]+I[0]*hold.L>590||Y-I[1]*hold.L<24)return false}return ok(a,b)}),[a,b]=an(q);g.hold('a',a);g.hold('b',b);M.a=clamp(Math.round(a/2)*2,30,100);M.b=clamp(Math.round(b/2)*2,24,156-M.a)},()=>{hold={x:g.V.x,L:g.V.L}},()=>{hold=null;g.free('a','b')});
animate($('gkl1'),step);
parts.bisectang={get:()=>({a:M.a,b:M.b,k:M.k}),start:d=>{if(d){M.a=d.a;M.b=d.b;M.k=d.k}M.s=M.v=0;hold=null;g.clear();M.key='';setv('gkla',M.a,1);setv('gklb',M.b,1);step(0)}};
}

// 多角形の頂点。だ円の上に少しずらして並べる（必ずへこまない形になる）。reg は正多角形
const O0=[310,226],shape=(n,rx,ry,reg)=>Array.from({length:n},(_,i)=>{const a=90+(n%2?0:180/n)+360/n*(i+(reg?0:.2*Math.sin(i*2.3+n)));return[O0[0]+(reg?ry:rx)*Math.cos(a*RD),O0[1]-ry*Math.sin(a*RD)]});
const convex=(V,m,box)=>V.every((p,i)=>{const n=V.length,q=V[(i+1)%n],r=V[(i+n-1)%n],a=((dir(p,q)-dir(r,p))%360+360)%360;return a>m&&a<160&&dist(p,q)>40&&p[0]>=box[0]&&p[0]<=620-box[0]&&p[1]>=box[1]&&p[1]<=450-box[1]});
// 頂点の数が変わったときも、なめらかに形を変える
const morph=(W,V,dt,h)=>{while(W.length<V.length)W.push([...W[W.length-1]||V[0]]);W.length=V.length;W.forEach((p,i)=>{for(const j of[0,1])p[j]=calm?V[i][j]:Math.abs(V[i][j]-p[j])<.2?V[i][j]:ease(p[j],V[i][j],dt,h?30:14)});return W};
const deg=(s,n)=>Number.isInteger(s/n)?s/n+'°':'約'+(s/n).toFixed(1)+'°';

/* ---- 6. 多角形の内角の和 ---- */
{
const SH=n=>shape(n,205,172,false),M={n:5,V:SH(5),O:[...O0],k:0,p:0,on:false,reg:false,key:''};let W=[];const CO=['#bfe3f5','#ffdcb8','#cdebc0','#e2d3f7','#fbd0d6','#fff0b0','#c4ebe4','#f7d6ea','#d9e2ea','#e7edb9'],BOX=[28,28];
$('gkf1').innerHTML='<g></g>'+hit('gkfh0')+Array.from({length:10},(_,i)=>hit('gkfv'+i,28)).join('');
const inside=(q,V)=>V.every((p,i)=>{const r=V[(i+1)%V.length];return((r[0]-p[0])*(p[1]-q[1])-(p[1]-r[1])*(q[0]-p[0]))/dist(p,r)>26||((r[0]-p[0])*(q[1]-p[1])-(r[1]-p[1])*(q[0]-p[0]))/dist(p,r)<-26});
const step=dt=>{const T=M.k?M.n:M.n-2;M.p=M.on?calm?T:Math.min(T,M.p+dt*2.4):0;morph(W,M.V,dt,M.h);const k=[M.n,M.k,M.p,M.reg,...W.flat().map(f1),...M.O].join();if(k===M.key)return;M.key=k;
 const n=M.n,done=M.on&&M.p>=T,tri=i=>M.k?[M.O,W[i],W[(i+1)%n]]:[W[0],W[i+1],W[i+2]];let o=card()+poly(W,'#fff');
 for(let i=0;i<T;i++){const q=clamp(M.p-i,0,1);if(!q)continue;const P=tri(i),[a,b,c]=[dist(P[1],P[2]),dist(P[0],P[2]),dist(P[0],P[1])],s=a+b+c,I=[0,1].map(j=>(a*P[0][j]+b*P[1][j]+c*P[2][j])/s),r=Math.abs((P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[1][1]-P[0][1])*(P[2][0]-P[0][0]))/s;
  const G=[0,1].map(j=>(I[j]*2+P[0][j]+P[1][j]+P[2][j])/5);o+=poly(P,CO[i],'none',`opacity="${f1(q)}"`);M.p>i+.6&&(o+=r>18?tx(G[0],G[1]+7,'180°',SB,r>30?21:16):'')}
 // 対角線（中の点からのときは、点と頂点を結ぶ線）
 for(let i=0;i<(M.k?n:n-3);i++){const q=clamp(M.p-i,0,1);if(q)o+=ln(M.k?M.O:W[0],mix(M.k?M.O:W[0],W[M.k?i:i+2],sm(q)),BL,3.5,'stroke-dasharray="9 7"')}
 o+=poly(W,'none',INK);if(M.k){if(done)o+=sec(M.O,30,0,360,GY,.35,4)+(()=>{let a=0,w=0;W.forEach((p,i)=>{const[u,v]=btw(M.O,p,W[(i+1)%n]);if(v-u>w){w=v-u;a=(u+v)/2}});const p=pol(M.O,46,a);return tx(p[0],p[1]+6,'360°',RE,18)})();o+=knob(M.O,OR)}
 o+=W.map((p,i)=>knob(p,!M.k&&i===0?OR:INK)).join('');
 $('gkf1').firstChild.innerHTML=o;at('gkfh0',M.O);hide('gkfh0',!M.k);for(let i=0;i<10;i++){hide('gkfv'+i,i>=n);if(i<n)at('gkfv'+i,W[i])}
 picked('gkfk',M.k);const S=180*(n-2),K=NUM[n]+'角形';$('gkfno').textContent=K;setv('gkfn',n);
 cells('gkfcell',[['角の数',n],['三角形の数',done?T:'？','gkb'],['内角の和',done?S+'°':'？','gko']]);
 put('gkfq',!done?'内角の和は何度？':M.k?`180° × ${n} − ${sp('gkr','360°')} ＝ ${sp('gko',S+'°')}`:`180° × (${n} − 2) ＝ ${sp('gko',S+'°')}`);
 $('gkfgo').textContent=M.on?'分ける前に戻す':'三角形に分ける';$('gkfre').textContent=M.reg?'形をくずす':`正${n===4?'方形':K}にする`;
 const t0='1つの頂点から対角線を引くと、三角形の数は、角の数より<b>2つ少なく</b>なります。だから、<b>n角形の内角の和は 180°×(n−2)</b>。',t1='中の点に集まった角（1回転の360°）は、内角ではないので<b>ひきます</b>。180°×n−360° も、180°×(n−2) と同じ大きさです。',t2=`正${n===4?'方形':K}は、内角がすべて等しいので、1つの内角は<br>${S}°÷${n} ＝ <b>${deg(S,n)}</b>`;
 stk('gkfsay',['三角形の内角の和は<b>180°</b>でした。三角形がいくつできるか分かれば、内角の和も分かります。',t0,t1,t2],!done?0:M.reg?3:M.k?2:1)};
const go=(n,reg)=>{M.h=false;M.n=n;M.reg=reg;M.V=reg?shape(n,0,180,true):SH(n);M.O=[...O0];M.p=Math.min(M.p,M.k?n:n-2)};
inp('gkfn',v=>{if(v!==M.n)go(v,M.reg)});pick('gkfk',k=>{if(k!==M.k){M.k=k;M.p=0}});$('gkfgo').onclick=()=>M.on=!M.on;$('gkfre').onclick=()=>go(M.n,!M.reg);
dragOn('gkf1','gkfh0',p=>M.O=toward(M.O,[p.x,p.y],q=>inside(q,M.V)));
for(let i=0;i<10;i++)dragOn('gkf1','gkfv'+i,p=>{const ok=q=>{const V=M.V.map((v,j)=>j===i?q:v);return convex(V,7,BOX)&&inside(M.O,V)},q=toward(M.V[i],[p.x,p.y],ok);if(dist(q,M.V[i])>.5){M.reg=false;M.h=true;M.V=M.V.map((v,j)=>j===i?q:v)}});
animate($('gkf1'),step);
parts.polyin={get:()=>({n:M.n,k:M.k,V:M.V.map(p=>[...p]),O:[...M.O],reg:M.reg}),start:d=>{if(d){M.n=d.n;M.k=d.k;M.V=d.V.map(p=>[...p]);M.O=[...d.O];M.reg=d.reg}M.p=0;M.on=false;W=[];M.key='';setv('gkfn',M.n,1);step(0)}};
}

/* ---- 7. 多角形の外角の和 ---- */
{
const SH=n=>shape(n,172,132,false),M={n:5,V:SH(5),p:0,to:null,reg:false,key:''};let W=[];const CO=[RE,BU,GR,OR,PU,'#0e9aa7','#b0327f','#8a6d1b'];
$('gkg1').innerHTML='<g></g>'+Array.from({length:8},(_,i)=>hit('gkgv'+i)).join('');
const step=dt=>{if(M.to!==null){M.p=walk(M.p,M.to,dt,2.2);setv('gkgs',M.p*100);if(M.p===M.to)M.to=null}morph(W,M.V,dt,M.h);const k=[M.n,M.p,M.to,M.reg,...W.flat().map(f1)].join();if(k===M.key)return;M.key=k;
 const n=M.n,q=1-M.p,done=M.p>=1,P=W.map(p=>mix(O0,p,q)),ext=(V,i)=>{const p=V[i],a=dir(V[(i+n-1)%n],p),d=((dir(p,V[(i+1)%n])-a)%360+360)%360;return[a,a+d]},S=W.map((_,i)=>ext(W,i)),E=fix(M.V.map((_,i)=>{const[a,b]=ext(M.V,i);return b-a}),360),L=74+46*M.p,R=38+42*M.p,ny=(n-2)*180;
 let o=card()+poly(P,BF,INK);
 P.forEach((p,i)=>{o+=ln(p,pol(p,L,S[i][0]),GY,3.5)});P.forEach((p,i)=>{o+=sec(p,R,...S[i],CO[i],.42,4)});
 P.forEach((p,i)=>{o+=lab(p,R+27,...S[i],E[i]+'°',CO[i],21)});
 if(q>.35)o+=P.map(p=>knob(p)).join('');else if(done)o+=dot(O0,INK,7);
 $('gkg1').firstChild.innerHTML=o;for(let i=0;i<8;i++){hide('gkgv'+i,i>=n||q<=.35);if(i<n)at('gkgv'+i,P[i])}
 const K=NUM[n]+'角形';$('gkgno').textContent=K;setv('gkgn',n);if(M.to===null)setv('gkgs',M.p*100);$('gkggo').textContent=M.p>=1?'もとの大きさに戻す':'縮めて、外角を集める';$('gkggo').disabled=M.to!==null;$('gkgre').textContent=M.reg?'形をくずす':`正${n===4?'方形':K}にする`;
 const long=Array(8).fill('60°').join('＋')+' ＝ 360°';stk('gkgq',[E.map((v,i)=>`<span style="color:${CO[i]}">${v}°</span>`).join('＋')+` ＝ ${done?'<span>360°</span>':'？'}`,long],0);
 stk('gkgsay',['1つの辺と、となりの辺をのばした線の間の角が<b>外角</b>です。縮めても、角の大きさは変わりません。','外角が1点に集まり、ちょうど<b>1回転</b>になりました。角の数がいくつでも、<b>多角形の外角の和は360°</b>です。',`正${n===4?'方形':K}は、外角がすべて等しいので、1つの外角は<br>360°÷${n} ＝ <b>${deg(360,n)}</b>`],!done?0:M.reg?2:1)};
const go=(n,reg)=>{M.h=false;M.n=n;M.reg=reg;M.V=reg?shape(n,0,140,true):SH(n)};
inp('gkgn',v=>{if(v!==M.n)go(v,M.reg)});$('gkgre').onclick=()=>go(M.n,!M.reg);$('gkgs').oninput=()=>{M.to=null;M.p=$('gkgs').value/100};$('gkggo').onclick=()=>M.to=M.p>=1?0:1;
for(let i=0;i<8;i++)dragOn('gkg1','gkgv'+i,p=>{const q=1-M.p,z=[O0[0]+(p.x-O0[0])/q,O0[1]+(p.y-O0[1])/q],r=toward(M.V[i],z,u=>convex(M.V.map((v,j)=>j===i?u:v),12,[96,70]));if(dist(r,M.V[i])>.5){M.reg=false;M.h=true;M.V=M.V.map((v,j)=>j===i?r:v)}});
animate($('gkg1'),step);
parts.polyout={get:()=>({n:M.n,V:M.V.map(p=>[...p]),reg:M.reg}),start:d=>{if(d){M.n=d.n;M.V=d.V.map(p=>[...p]);M.reg=d.reg}M.p=0;M.to=null;W=[];M.key='';setv('gkgn',M.n,1);setv('gkgs',0,1);step(0)}};
}

/* ---- 8. 星形・ブーメラン形・ちょうちょ形 ---- */
{
const S0=[[325,46],[540,185],[455,392],[160,398],[84,170]],B0=[[300,60],[80,370],[545,350],[325,245]],T0=[[92,96],[138,384],[548,76],[484,388]],KS='SBT',M={k:0,s:0,v:0,S:S0,B:B0,T:T0,D:[],key:''},CO=[RE,BU,GR,PU,'#b8730a'],CC=['gkr','gkb','gkg','gkp','gko'],NM='ABCDE';$('gkh1').innerHTML='<g></g>'+[0,1,2,3,4].map(i=>hit('gkhp'+i,34)).join('');
const inbox=p=>p[0]>=44&&p[0]<=576&&p[1]>=44&&p[1]<=402;
const sa=P=>[ang(P[0],P[2],P[3]),ang(P[1],P[3],P[4]),ang(P[2],P[4],P[0]),ang(P[3],P[0],P[1]),ang(P[4],P[1],P[2])];
const ok=P=>{if(!P.every(inbox))return false;if(M.k===0){const V=[0,4,3,2,1].map(i=>P[i]);return V.every((p,i)=>{const a=((dir(p,V[(i+1)%5])-dir(V[(i+4)%5],p))%360+360)%360;return a>25&&a<150})&&sa(P).every(v=>v>=17&&v<=62)}
 // ちょうちょ形：線分ADとBCが、中の点Oで交わっていること
 if(M.k===2){const[A,B,C,D]=P,O=cross(A,D,B,C),on=(p,q)=>Math.abs(dist(p,O)+dist(O,q)-dist(p,q))<.01;return on(A,D)&&on(B,C)&&P.every(p=>dist(p,O)>=100)&&[ang(A,B,D),ang(B,A,C),ang(C,D,B),ang(D,C,A)].every(v=>v>=22&&v<=105)&&ang(O,A,C)<=150&&ang(O,A,C)>=50}
 const[A,B,C,D]=P,a=ang(A,B,C),b=ang(B,A,D),c=ang(C,A,D),x=ang(D,B,C),E=cross(B,D,A,C);return dir(D,B)*1<=999&&Math.abs(a+b+c-x)<.01&&a>=25&&b>=18&&c>=18&&x<=158&&dist(D,E)>=62&&dist(E,C)>=70&&dist(E,A)>=62};
const step=dt=>{M.v=walk(M.v,M.s,dt,1.3);const P=follow(M.D,M[KS[M.k]],dt),k=[M.k,M.s,M.v,...P.flat()].join();if(k===M.key)return;M.key=k;let o=card();const s=M.s,R=42;
 if(!M.k){const[A,B,C,D,E]=P,F=cross(E,B,A,D),G=cross(E,B,A,C),t1=part(M.v,0),t2=part(M.v,1),w=fix(sa(P),180),SS=[btw(A,C,D),btw(B,D,E),btw(C,E,A),btw(D,A,B),btw(E,B,C)],V=[[A,0],mvR(B,F,t1),mvT(C,G,t2),mvT(D,F,t1),mvR(E,G,t2)];
  o+=M.v>0&&M.v<=1?poly([F,B,D],'#fff0b0'):M.v>1&&M.v<=2?poly([G,C,E],'#fff0b0'):M.v>2?poly([A,F,G],'#fff0b0',OR):'';
  o+=`<path d="${pd([A,C,E,B,D])}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  [t2&&0,t1,t2,t1,t2].forEach((t,i)=>{if(t>0)o+=sec(P[i],R,...SS[i],CO[i],.1,2)});
  // 移ったあとは、重ならないように少し小さくする
  SS.forEach((q,i)=>{const t=[0,t1,t2,t1,t2][i],r=R-10*t;o+=secM(V[i],r,q,CO[i],.45,4)});SS.forEach((q,i)=>{const t=[0,t1,t2,t1,t2][i];if((i===1||i===4)&&t>.6){const c=i===1?pol(F,34,dir(F,G)-42):pol(G,34,dir(G,F)+42);o+=t>=1?tx(c[0],c[1]+7,w[i]+'°',CO[i],18):''}else if(i&&t>.6){const c=i===3?pol(F,34,dir(F,A)+48):pol(G,34,dir(G,A)-48);o+=t>=1?tx(c[0],c[1]+7,w[i]+'°',CO[i],18):''}else o+=labM(V[i],R+23,q,w[i]+'°',CO[i],20)});
  if(t1>=1){const c=pol(F,30,dir(B,E)+32);o+=tx(c[0],c[1]+7,'F',INK,19)}if(t2>=1){const c=pol(G,30,dir(E,B)-32);o+=tx(c[0],c[1]+7,'G',INK,19)}
  const c=[310,240];o+=P.map((p,i)=>{const d=dist(p,c);return knob(p)+tx(p[0]+(p[0]-c[0])/d*27,p[1]+(p[1]-c[1])/d*27+8,NM[i],INK,23)}).join('');
  const L=w.map((v,i)=>sp(CC[i],v+'°'));put('gkhq',s<3?'先の5つの角の和は何度？':`${L.join('＋')} ＝ 180°`)}
 else if(M.k===1){const[A,B,C,D]=P,E=cross(B,D,A,C),t0=part(M.v,0),t1=part(M.v,1),t2=part(M.v,2),w=[ang(A,B,C),ang(B,A,D),ang(C,A,D)],x=w[0]+w[1]+w[2],r3=fix([...w,360-x],360),SS=[btw(A,B,C),btw(B,A,D),btw(C,A,D)],XS=btw(D,B,C);
  const add=(u,v)=>[[u[0][0]+v[0][0]-E[0],u[0][1]+v[0][1]-E[1]],u[1]+v[1]],sl=mvT(E,D,t2),V=[add(mvT(A,E,t1),sl),add(mvR(B,E,t1),sl),mvR(C,D,t2)];
  o+=M.v>1&&M.v<=2?poly([A,B,E],'#fff0b0'):M.v>2?poly([E,D,C],'#fff0b0'):'';o+=poly([A,B,D,C],M.v>1?'none':BF,INK);
  if(t0>0)o+=ln(D,mix(D,E,t0),PU,4,'stroke-dasharray="9 8"');
  if(t2<1)o+=sec(D,R+8,...XS,OR,.25,5)+(t2?'':lab(D,R+32,...XS,'x','#c85a00',30));
  [t1,t1,t2].forEach((t,i)=>{if(t>0)o+=sec(P[i],R,...SS[i],CO[i],.1,2)});
  SS.forEach((q,i)=>o+=secM(V[i],R,q,CO[i],.45,4));SS.forEach((q,i)=>o+=labM(V[i],R+24,q,r3[i]+'°',CO[i],21));
  if(t0>=1)o+=dot(E,PU)+tx(E[0]+18,E[1]-10,'E',PU,22);
  o+=[A,B,C,D].map((p,i)=>knob(p)+tx(p[0]+[0,-26,28,-20][i],p[1]+[-20,24,24,-16][i],NM[i],INK,23)).join('');
  const L=r3.slice(0,3).map((v,i)=>sp(CC[i],v+'°')),sum=r3[0]+r3[1]+r3[2];put('gkhq',s<3?`${sp('gko','∠x')} は何度？`:`${sp('gko','∠x')} ＝ ${L.join('＋')} ＝ ${sum}°`)}
 // ちょうちょ形：∠AOCは三角形OABの外角、∠BODは三角形OCDの外角で、2つは対頂角
 else{const[A,B,C,D]=P,O=cross(A,D,B,C),t1=part(M.v,0),t2=part(M.v,1),a=Math.round(ang(A,B,D)),b=Math.round(ang(B,A,C)),c=Math.round(ang(C,D,B)),W=[a+'°',b+'°',c+'°',s>=3?a+b-c+'°':'x'],K=[RE,BU,GR,OR],SS=[btw(A,B,D),btw(B,A,C),btw(C,D,B),btw(D,C,A)],V=[mvR(A,O,t1),mvT(B,O,t1),mvT(C,O,t2),mvR(D,O,t2)];
  o+=poly([A,B,O],M.v>0&&M.v<=1?'#fff0b0':BF)+poly([C,D,O],M.v>1&&M.v<=2?'#fff0b0':OL);
  if(s>=3)o+=sec(O,R+14,...btw(O,A,C),PU,0,4)+sec(O,R+14,...btw(O,B,D),PU,0,4);
  o+=ln(A,D,INK,4)+ln(B,C,INK,4)+ln(A,B,INK,4)+ln(C,D,INK,4);
  [t1,t1,t2,t2].forEach((t,i)=>{if(t>0)o+=sec(P[i],R,...SS[i],K[i],.1,2)});
  SS.forEach((q,i)=>o+=secM(V[i],R,q,K[i],.45,4));SS.forEach((q,i)=>o+=labM(V[i],R+30+10*(i<2?t1:t2),q,W[i],i===3?'#c85a00':K[i],i===3&&s<3?28:21));
  // Oの名前は、三角形OABの中に置く
  {const[u,v]=btw(O,A,B),p=pol(O,30,(u+v)/2);o+=dot(O,INK,6)+tx(p[0],p[1]+8,'O',INK,22)}
  o+=P.map((p,i)=>{const d=dist(p,O);return knob(p)+tx(p[0]+(p[0]-O[0])/d*28,p[1]+(p[1]-O[1])/d*28+8,NM[i],INK,23)}).join('');
  const L=['gkr','gkb','gkg'].map((q,i)=>sp(q,W[i]));put('gkhq',s<3?`${sp('gko','∠x')} は何度？`:`${sp('gko','∠x')} ＝ ${L[0]}＋${L[1]}−${L[2]} ＝ ${W[3]}`)}
 $('gkh1').firstChild.innerHTML=o;for(let i=0;i<5;i++){hide('gkhp'+i,i>=P.length);if(i<P.length)at('gkhp'+i,P[i])}picked('gkhk',M.k);
 $('gkhgo').textContent=[['BとDの角を移す','CとEの角を移す','三角形AFGを見る'],['補助線を引く','赤と青の角を移す','全部を ∠x に集める'],['赤と青の角を移す','緑と ∠x の角を移す','2つの角をくらべる']][M.k][s]||(M.k===2?'∠x が求められた':'集まった！');$('gkhgo').disabled=s>2;$('gkhbk').disabled=!s;
 stk('gkhsay',['5つの角がばらばらの所にあります。<b>三角形の外角は、となり合わない2つの内角の和</b>。これを使って集めよう。','黄色い三角形FBDの外角が、<b>∠B＋∠D</b> です。','黄色い三角形GCEの外角が、<b>∠C＋∠E</b> です。','5つの角が、<b>1つの三角形AFG</b>に集まりました。だから、和は<b>180°</b>。星形を動かしても変わりません。','このままでは三角形がありません。<b>BDをのばす</b>と、三角形が2つできます。','辺AC上の点Eで、三角形が2つに分かれました。まず、三角形ABEを見よう。','三角形ABEの外角∠BECが、<b>∠A＋∠B</b> です。次は、三角形EDCを見よう。','三角形EDCの外角が ∠x なので、<b>∠x ＝ ∠A＋∠B＋∠C</b>。へこんだ所の角は、3つの角の和になります。','2つの三角形が、点Oでつながった形です。左の三角形の赤と青の角を、点Oに集めよう。','三角形OABの外角∠AOCが、<b>∠A＋∠B</b> です。右の三角形でも、同じようにできます。','三角形OCDの外角∠BODが、<b>∠C＋∠D</b> です。∠AOCと∠BODは、どんな関係かな。','<b>対頂角は等しい</b>ので、<b>∠A＋∠B ＝ ∠C＋∠D</b>。左の2つの角の和と、右の2つの角の和は、いつも同じです。'],M.k*4+s)};
pick('gkhk',k=>{if(k!==M.k){M.k=k;M.D=[];M.s=M.v=0}});$('gkhgo').onclick=()=>M.s=Math.min(3,M.s+1);$('gkhbk').onclick=()=>M.s=Math.max(0,M.s-1);
for(let i=0;i<5;i++)dragOn('gkh1','gkhp'+i,p=>{const n=KS[M.k],P=M[n];if(!P[i])return;const w=q=>P.map((v,j)=>j===i?q:v);M[n]=w(toward(P[i],[p.x,p.y],q=>ok(w(q))))});
animate($('gkh1'),step);
parts.starangle={get:()=>({k:M.k,S:M.S.map(p=>[...p]),V:M.B.map(p=>[...p]),Z:M.T.map(p=>[...p])}),start:d=>{if(d){M.k=d.k;M.S=d.S;M.B=d.V;M.T=d.Z}M.D=[];M.s=M.v=0;M.key='';step(0)}};
}

/* ---- 9. 三角形の合同条件 ---- */
{
// 辺 0:BC 1:CA 2:AB、角 3:A 4:B 5:C。辺 i は、頂点 i の向かい側
const CM=34,B=[52,188],C=[252,188],SN=['BC','CA','AB'],DN=['EF','FD','DE'],AN='ABC',EN='DEF',PC=[RE,BU,GR];
const M={A:[132,62],S:[],x:80,o:0,to:0,F:[0,0,0],alt:1,key:''},g=glide();
$('gki1').innerHTML='<g></g>'+hit('gkiha')+hit('gkihx',34);
const law=(p,q,t)=>Math.sqrt(p*p+q*q-2*p*q*Math.cos(t*RD)),target=()=>{const P=[M.A,B,C];return{s:[dist(B,C),dist(C,M.A),dist(M.A,B)],a:[ang(M.A,B,C),ang(B,M.A,C),ang(C,M.A,B)]}};
// 選んだものを満たす三角形の集まり。f(t) は3辺、t0 はもとの三角形になる値
const fam=(S,T)=>{const s=S.filter(i=>i<3),a=S.filter(i=>i>2).map(i=>i-3),oth=(i,j)=>3-i-j;
 const scale=t=>T.s.map(v=>v*t);
 if(S.length<2)return null;
 if(a.length===3)return{ty:'AAA',lo:.7,hi:1.3,t0:1,f:scale};
 if(s.length===3)return{ty:'SSS',f:()=>T.s};
 if(S.length===2){
  if(a.length===2)return{ty:'',lo:.7,hi:1.3,t0:1,f:scale};
  if(s.length===2){const i=oth(...s);return{ty:'',lo:28,hi:i?138:104,t0:T.a[i],f:t=>{const r=[...T.s];r[i]=law(T.s[s[0]],T.s[s[1]],t);return r}}}
  const j=s[0],i=a[0];if(i===j){const k=(i+1)%3,m=(i+2)%3,H=180-T.a[i];return{ty:'',lo:22,hi:H-22,t0:T.a[k],f:t=>{const r=[0,0,0],u=T.s[j]/Math.sin(T.a[i]*RD);r[i]=T.s[j];r[k]=u*Math.sin(t*RD);r[m]=u*Math.sin((H-t)*RD);return r}}}
  const m=oth(i,j);return{ty:'',lo:75,hi:m?235:265,t0:T.s[m],f:t=>{const r=[0,0,0];r[j]=T.s[j];r[m]=t;r[i]=law(T.s[j],t,T.a[i]);return r}}}
 if(s.length===2){const i=a[0],k=s.find(v=>v!==i);if(!s.includes(i))return{ty:'SAS',f:()=>T.s};
  // 2組の辺と、間ではない角
  const m=oth(i,k),b=T.s[k]*Math.cos(T.a[i]*RD),h=Math.sqrt(Math.max(0,T.s[i]**2-(T.s[k]*Math.sin(T.a[i]*RD))**2)),two=b-h>25&&h>9;
  return{ty:two?'SSA2':'SSA1',lo:b-h,hi:b+h,t0:T.s[m],i,k,m,f:t=>{const r=[...T.s];r[m]=t;return r}}}
 return{ty:a.includes(s[0])?'AAS':'ASA',f:()=>T.s}};
const place=([p,q,r])=>{const x=(p*p+r*r-q*q)/2/p,y=Math.sqrt(Math.max(0,r*r-x*x));let E=332;const mx=Math.max(p,x);if(E+mx>578)E=578-mx;return[[E+x,398-y],[E,398],[E+p,398]]};
const tv=(F,x)=>F.lo+(F.hi-F.lo)*x/100,swap=(F,T)=>Math.abs(F.lo-T.s[F.m])>Math.abs(F.hi-T.s[F.m])?F.lo:F.hi;
const step=dt=>{M.o=walk(M.o,M.to,dt,1);const T=target(),F=fam(M.S,T),free=F&&F.lo!==undefined&&F.ty!=='SSA1',ss=F?.ty==='SSA2',val=!F?0:ss?(M.alt?swap(F,T):T.s[F.m]):free?tv(F,M.x):0;
 const gk=g.step({t:val},dt),k=[gk,...M.A,M.S,M.x,M.o,M.to,M.F].join();if(k===M.key)return;M.key=k;
 const sd=F?F.f(free?g.V.t:F.t0):T.s,P=[M.A,B,C],Q=place(sd),has=i=>M.S.includes(i),same=F&&sd.every((v,i)=>Math.abs(v-T.s[i])<1.2),n=M.S.length,lk=F&&!free&&n===3;
 let o=card();
 const m1=free&&!ss?mv(F):-1;const draw=(P,sel,nm,base,kn)=>{let o='';for(let i=0;i<3;i++)if(sel(i+3)){const q=btw(P[i],P[(i+1)%3],P[(i+2)%3]);o+=sec(P[i],30,...q,PC[i],.42,3.5)+(q[1]-q[0]>16?lab(P[i],50,...q,Math.round(T.a[i])+'°',PC[i],17):'')}
  for(let i=0;i<3;i++){const p=P[(i+1)%3],q=P[(i+2)%3],on=sel(i);o+=ln(p,q,on?PC[i]:base,on?7:3.5,on||base===INK?'':'stroke-dasharray="8 8"');if(on){const m=mix(p,q,.5),e=dir(p,q)+90,u=[Math.cos(e*RD),-Math.sin(e*RD)],k=((P[i][0]-m[0])*u[0]+(P[i][1]-m[1])*u[1]>0?-1:1)*(15+18*Math.abs(u[0]));o+=tx(m[0]+u[0]*k,m[1]+u[1]*k+6,(T.s[i]/CM).toFixed(1)+'cm',PC[i],17)}}
  const c=mix(mix(P[0],P[1],.5),P[2],1/3);return o+P.map((p,i)=>{const d=dist(p,c)||1,z=i===kn?33:25;return tx(p[0]+(p[0]-c[0])/d*z,p[1]+(p[1]-c[1])/d*(z-2)+8,nm[i],INK,22)}).join('')};
 o+=poly(P,BF)+draw(P,has,AN,INK,0)+knob(M.A);
 if(!F)o+=`<rect x="306" y="226" width="280" height="190" rx="16" fill="none" stroke="${GY}" stroke-width="3" stroke-dasharray="8 9"/>`+tx(446,312,'△DEFを作る場所',SB,20)+tx(446,344,'まず、2つ選ぼう',SB,18);
 else{
  const ov=()=>{if(!M.o)return'';const q=sm(M.o),dx=Q[1][0]-B[0],dy=Q[1][1]-B[1];return poly(P.map(p=>[p[0]+dx*q,p[1]+dy*q]),'#8fd0ee',BL,'fill-opacity=".5" stroke-dasharray="3 7" stroke-linecap="round"')};
  // 角が辺の間にないとき：長さの決まった辺をふると、角の辺と2か所で交わる
  if(ss&&(F.k===0||F.m===0)){const pv=Q[F.m],r=T.s[F.i],e=[F.lo,F.hi].map(v=>rel(place(F.f(v)),F.m,F.k,pv)),q=btw(pv,...e);
   o+=ln(Q[F.i],pol(Q[F.i],F.hi+34,dir(Q[F.i],Q[F.k])),GY,3)+`<path d="M${pol(pv,r,q[0]-6).map(f1).join(' ')}A${f1(r)} ${f1(r)} 0 0 0 ${pol(pv,r,q[1]+6).map(f1).join(' ')}" fill="none" stroke="${GY}" stroke-width="3" ${ds} stroke-linecap="round"/>`+e.map(p=>dot(p,GY,8)).join('')}
  o+=poly(Q,OL,'none','fill-opacity=".75"')+ov()+draw(Q,has,EN,lk||ss||F.ty==='SSA1'?INK:GY,m1);
  if(free&&!ss)o+=knob(Q[m1],OR)}
 if(lk&&M.o>=1)o+=tx(446,48,'△ABC ≡ △DEF',GR,27);
 $('gki1').firstChild.innerHTML=o;at('gkiha',M.A);hide('gkihx',!(free&&!ss));if(free&&!ss)at('gkihx',Q[mv(F)]);
 $('gkik').querySelectorAll('button').forEach(b=>{press(b,has(+b.dataset.k));b.disabled=n===3&&!has(+b.dataset.k)});$('gkire').disabled=!n;
 const pairs=[...M.S].sort((a,b)=>a-b).map(i=>i<3?`${SN[i]}＝${DN[i]}`:`∠${AN[i-3]}＝∠${EN[i-3]}`).join('、');
 put('gkiq',n<3?`あと ${3-n} つ選ぼう`:`<small>${pairs}</small><br>${lk&&F.ty!=='SSA1'?sp('gkg','1つに決まる！'):F.ty==='SSA1'?'この形では1つに決まるが…':sp('gkr','1つに決まらない')}`);
 $('gkigo').textContent=M.to?'もとに戻す':'△ABCを重ねる';$('gkigo').disabled=!F;$('gkix').disabled=!free||ss;setv('gkix',M.x);
 const W=['3つ選ぶまでは、△DEFの形が<b>まだ動きます</b>。オレンジの○かバーで動かして、確かめよう。','<b>3組の辺</b>がそれぞれ等しいとき、三角形は1つに決まるので、2つの三角形は<b>合同</b>です。','<b>2組の辺とその間の角</b>がそれぞれ等しいとき、2つの三角形は<b>合同</b>です。','<b>1組の辺とその両端の角</b>がそれぞれ等しいとき、2つの三角形は<b>合同</b>です。','2つの角が決まると、<b>残りの角も決まります</b>。だから、「1組の辺とその両端の角」が等しいことになり、合同といえます。','角が3つとも等しくても、<b>大きさのちがう三角形</b>ができます。だから、合同条件にはなりません。','角が2つの辺の<b>間にない</b>と、<b>形のちがう三角形が2つ</b>できます。ボタンで切りかえて、くらべてみよう。','この△ABCでは決まりましたが、角が2つの辺の<b>間にない</b>と、2つできる場合があります。だから、合同条件には入りません。'];
 stk('gkisay',W,n<3?0:{SSS:1,SAS:2,ASA:3,AAS:4,AAA:5,SSA2:6,SSA1:7}[F.ty]);
 const c=['3組の辺','2組の辺と<br>その間の角','1組の辺と<br>その両端の角'];put('gkif',c.map((t,i)=>`<div class="${M.F[i]?'on':''}">${M.F[i]?t:'？'}</div>`).join(''));
 $('gkial').style.visibility=ss?'':'hidden';$('gkixb').style.visibility=ss?'hidden':'';$('gkixb').style.opacity=free?1:.45;$('gkixo').textContent=!F?'':lk?'もう動かない':free?'動く':''};
// 三角形 T の中で、頂点 m から見た頂点 k の場所を、pv を中心にした位置に直す
const rel=(T,m,k,pv)=>[T[k][0]-T[m][0]+pv[0],T[k][1]-T[m][1]+pv[1]];
// 動かせる頂点：いちばん大きく動くもの（Eは動かない）
const mv=F=>{const a=place(F.f(F.lo)),b=place(F.f(F.hi)),q=[0,2].map(i=>dist([a[i][0]-a[1][0],a[i][1]],[b[i][0]-b[1][0],b[i][1]]));return q[0]>=q[1]?0:2};
const chg=()=>{g.clear();M.o=M.to=0;M.alt=1;const T=target(),F=fam(M.S,T);if(F&&F.t0!==undefined&&!F.ty.startsWith('SSA')){const u=(F.t0-F.lo)/(F.hi-F.lo)*100;M.x=Math.round(u<50?Math.min(100,u+42):Math.max(0,u-42))}
 if(F){const i={SSS:0,SAS:1,ASA:2,AAS:2}[F.ty];if(i!==undefined&&!M.F[i])M.F=M.F.map((v,j)=>j===i?1:v)}};
pick('gkik',k=>{M.S=M.S.includes(k)?M.S.filter(v=>v!==k):[...M.S,k];chg()});$('gkigo').onclick=()=>M.to=+!M.to;
$('gkire').onclick=()=>{M.S=[];chg()};$('gkial').onclick=()=>M.alt=+!M.alt;
$('gkix').oninput=()=>{M.x=+$('gkix').value};
dragOn('gki1','gkiha',p=>{M.A=toward(M.A,[p.x,p.y],q=>q[1]>=44&&q[1]<=B[1]-56&&q[0]>=34&&q[0]<=250&&[ang(q,B,C),ang(B,q,C),ang(C,q,B)].every(v=>v>=30&&v<=112))});
dragOn('gki1','gkihx',p=>{const F=fam(M.S,target());if(!F||F.lo===undefined)return;const v=mv(F);let bx=M.x,bd=1e9;for(let x=0;x<=100;x++){const q=place(F.f(tv(F,x)))[v],d=dist(q,[p.x,p.y]);if(d<bd){bd=d;bx=x}}M.x=bx});
animate($('gki1'),step);
parts.congcond={get:()=>({A:[...M.A],S:[...M.S],x:M.x}),start:d=>{if(d){M.A=[...d.A];M.S=[...d.S];M.x=d.x}M.F=[0,0,0];M.o=M.to=0;M.alt=1;g.clear();M.key='';setv('gkix',M.x,1);step(0)}};
}

/* ---- 10. 仮定と結論 ---- */
{
const O=[310,226],R0={A:172,D:172,B:150,C:150},M={u:148,v:212,R:{...R0},a:true,b:true,key:''},g=glide(),PR={A:'D',D:'A',B:'C',C:'B'},DR={A:['u',0],D:['u',180],B:['v',0],C:['v',180]};
$('gkj1').innerHTML='<g></g>'+['A','B','C','D'].map(k=>hit('gkjh'+k,34)).join('');
const pts=(u,v,R)=>({A:pol(O,R.A,u),D:pol(O,R.D,u+180),B:pol(O,R.B,v),C:pol(O,R.C,v+180)}),ok=(u,v,R)=>v-u>=28&&v-u<=150&&Object.values(R).every(r=>r>=62&&r<=230)&&Object.values(pts(u,v,R)).every(p=>p[0]>=44&&p[0]<=576&&p[1]>=44&&p[1]<=408);
const step=dt=>{const gk=g.step(M.R,dt),k=[gk,M.u,M.v,M.a,M.b].join();if(k===M.key)return;M.key=k;const P=pts(M.u,M.v,g.V),T=pts(M.u,M.v,M.R),{A,B,C,D}=P,cm=v=>(v/30).toFixed(1),ab=dist(T.A,T.B),cd=dist(T.C,T.D),eq=cm(ab)===cm(cd),both=M.a&&M.b,c=both?GR:eq?GR:RE;
 let o=card()+poly([A,O,B],BF)+poly([D,O,C],OL)+ln(A,D)+ln(B,C)+ln(A,B,c,7)+ln(C,D,c,7);
 if(M.a)o+=tick(O,A,1)+tick(O,D,1);if(M.b)o+=tick(O,B,2,BU)+tick(O,C,2,BU);
 const mid=(p,q,s)=>{const m=mix(p,q,.5),d=dist(m,O)||1;return tx(m[0]+(m[0]-O[0])/d*44,m[1]+(m[1]-O[1])/d*26+7,s+'cm',c,21)};o+=mid(A,B,cm(ab))+mid(C,D,cm(cd))+dot(O,INK,7);
 // Oの名前は、2本の直線の間の広いほうに置く
 {const w=M.v-M.u,a=w>90?(M.u+M.v)/2:(M.u+M.v)/2+90,p=pol(O,30,Math.sin(a*RD)>0?a+180:a);o+=tx(p[0],p[1]+8,'O',INK,22)}
 for(const k of'ABCD'){const p=P[k],d=dist(p,O);o+=knob(p,k==='A'||k==='D'?OR:BU)+tx(p[0]+(p[0]-O[0])/d*27,p[1]+(p[1]-O[1])/d*27+8,k,INK,23);at('gkjh'+k,p)}
 $('gkj1').firstChild.innerHTML=o;const q=(on,s)=>on?s:`<s>${s}</s>`;
 put('gkjq',`<small>仮定</small> ${q(M.a,sp('gko','OA＝OD'))}、${q(M.b,sp('gkb','OB＝OC'))} <span>ならば</span><br><small>結論</small> ${sp('gkg','AB＝DC')}`);
 $('gkja').textContent=M.a?'OA＝OD をはずす':'OA＝OD を仮定する';$('gkjb').textContent=M.b?'OB＝OC をはずす':'OB＝OC を仮定する';press($('gkja'),!M.a);press($('gkjb'),!M.b);
 cells('gkjcell',[['OA','A','gko'],['OD','D','gko'],['OB','B','gkb'],['OC','C','gkb']].map(([n,k,c])=>[n,cm(M.R[k])+'<small>cm</small>',c]));
 put('gkjr',`AB ${cm(ab)}cm ${sp(eq?'gkg':'gkr',eq?'＝':'≠')} DC ${cm(cd)}cm`);
 stk('gkjsay',['「○○ならば□□」の、○○を<b>仮定</b>、□□を<b>結論</b>といいます。仮定を守ると、どう動かしても <b>AB＝DC</b> です。','仮定を1つでもはずすと、<b>AB＝DC とはいえなくなります</b>。たまたま等しくなることはあっても、「いつも」ではありません。'],both?0:1)};
const flip=(k,a,b)=>{M[k]=!M[k];if(M[k])M.R[b]=M.R[a];else M.R[b]=Math.max(66,M.R[a]*.6)};
$('gkja').onclick=()=>flip('a','A','D');$('gkjb').onclick=()=>flip('b','B','C');
for(const K of'ABCD')dragOn('gkj1','gkjh'+K,p=>{const[w,ad]=DR[K],oth=PR[K],lk=w==='u'?M.a:M.b,now=pol(O,M.R[K],M[w]+ad),mk=q=>{const r=dist(q,O);let a=dir(O,q)-ad;a=((a-M[w])%360+540)%360-180+M[w];const R={...M.R,[K]:r};if(lk)R[oth]=r;return{u:w==='u'?a:M.u,v:w==='v'?a:M.v,R}},q=toward(now,[p.x,p.y],q=>{const s=mk(q);return ok(s.u,s.v,s.R)}),s=mk(q);M.u=s.u;M.v=s.v;M.R=s.R;g.V={...s.R}});
animate($('gkj1'),step);
parts.assume={get:()=>({u:M.u,v:M.v,R:{...M.R},p:M.a,q:M.b}),start:d=>{if(d){M.u=d.u;M.v=d.v;M.R={...d.R};M.a=d.p;M.b=d.q}g.clear();M.key='';step(0)}};
}

/* ---- 11. 証明の組み立て ---- */
{
const M={q:0,s:0,u:50,o:0,to:0,msg:'',bad:-1,key:''},g=glide();$('gkk1').innerHTML='<g></g>';
const S3='3組の辺がそれぞれ等しい',SS='2組の辺とその間の角がそれぞれ等しい',AS='1組の辺とその両端の角がそれぞれ等しい',O=[310,226];
const wc={[S3]:'等しいと分かったのは、3組の辺ではありません。図の印を数えてみよう。',[SS]:'等しいと分かったのは、2組の辺とその間の角ではありません。図の印を数えてみよう。',[AS]:'等しいと分かったのは、1組の辺とその両端の角ではありません。図の印を数えてみよう。'};
const cond=(r)=>[S3,SS,AS].map(t=>t===r?[t,1]:[t,0,wc[t]]);
// 折り返しの動き（証明3）
const flipX=(p,y,a)=>[p[0],y+(p[1]-y)*Math.cos(a*RD)];
// 図：u は形（0〜100）。T1 と T2 は対応する頂点の順に並べる
const X=[
{t:'線分ADとBCが点Oで交わっている。<br>OA＝OD、OB＝OC ならば、AB＝DC であることを証明しなさい。',tr:['△AOB','△DOC'],
 geo:u=>{const a=162-u*.3,b=200+u*.28,P=pol(O,195-u*.2,a),Q=pol(O,150+u*.22,b);return{A:P,D:pol(O,dist(P,O),a+180),B:Q,C:pol(O,dist(Q,O),b+180),O}},T:['AOB','DOC'],L:['AD','BC'],G:['AB','CD'],mv:'r',
 st:[{q:'① 仮定から、いえることは？',op:[['AB＝DC',0,'それは、これから証明する<b>結論</b>です。結論を理由に使うことはできません。'],['OA＝OD',1],['OA＝OB',0,'図でそう見えても、<b>仮定には書かれていません</b>。']],w:'OA＝OD',r:'仮定',m:['s','OA','OD',1]},
  {q:'② 仮定から、もう1ついえることは？',op:[['OB＝OC',1],['∠OAB＝∠ODC',0,'これは<b>仮定に書かれていません</b>。合同を証明したあとなら、いえます。'],['AD＝BC',0,'<b>仮定には書かれていません</b>。形を変えると、等しくなくなります。']],w:'OB＝OC',r:'仮定',m:['s','OB','OC',2]},
  {q:'③ 2組の辺の間の角は？',op:[['∠OBA＝∠OCD',0,'①と②の辺の<b>間の角ではありません</b>。それに、等しい理由もまだありません。'],['∠AOC＝∠DOB',0,'対頂角ですが、△AOBと△DOCの<b>角ではありません</b>。'],['∠AOB＝∠DOC',1]],w:'∠AOB＝∠DOC',r:'対頂角は等しい',m:['a','AOB','DOC',1]},
  {q:'①、②、③から、使える合同条件は？',op:cond(SS),k:'c'},
  {q:'AB＝DC といえる理由は？',op:[['対応する角は等しい',0,'ABとDCは<b>辺</b>です。'],['対応する辺は等しい',1],['仮定だから',0,'AB＝DC は<b>結論</b>で、仮定ではありません。']],w:'AB＝DC',r:'対応する辺は等しい',m:['e','AB','DC']}]},
{t:'線分ADとBCが点Oで交わっている。<br>AB // CD、OA＝OD ならば、OB＝OC であることを証明しなさい。',tr:['△AOB','△DOC'],
 geo:u=>{const x=150+u*1.1,A=[x,84],B=[390+u*.9,84];return{A,B,O,D:[620-A[0],368],C:[620-B[0],368]}},T:['AOB','DOC'],L:['AD','BC'],G:['AB','CD'],mv:'r',par:['AB','CD'],
 st:[{q:'① 仮定から、いえることは？',op:[['OA＝OD',1],['OB＝OC',0,'それは、これから証明する<b>結論</b>です。結論を理由に使うことはできません。'],['AB＝CD',0,'仮定にあるのは <b>AB // CD</b>（平行）です。長さが等しいとは書かれていません。']],w:'OA＝OD',r:'仮定',m:['s','OA','OD',1]},
  {q:'② AB // CD から、いえることは？',op:[['∠OAB＝∠OCD',0,'<b>錯角の位置にありません</b>。Zの形をさがそう。'],['∠OAB＝∠OBA',0,'平行とは関係がありません。形を変えると、等しくなくなります。'],['∠OAB＝∠ODC',1]],w:'∠OAB＝∠ODC',r:'平行線の錯角は等しい',m:['a','OAB','ODC',1]},
  {q:'③ 辺OAのもう一方の端の角は？',op:[['∠AOC＝∠DOB',0,'対頂角ですが、△AOBと△DOCの<b>角ではありません</b>。'],['∠AOB＝∠DOC',1],['∠OBA＝∠OCD',0,'等しい角ですが、辺OAの<b>端の角ではありません</b>。']],w:'∠AOB＝∠DOC',r:'対頂角は等しい',m:['a','AOB','DOC',2]},
  {q:'①、②、③から、使える合同条件は？',op:cond(AS),k:'c'},
  {q:'OB＝OC といえる理由は？',op:[['対応する辺は等しい',1],['対応する角は等しい',0,'OBとOCは<b>辺</b>です。'],['平行線の錯角は等しい',0,'錯角は<b>角</b>の性質です。OBとOCは辺です。']],w:'OB＝OC',r:'対応する辺は等しい',m:['e','OB','OC']}]},
{t:'∠XOYの二等分線の作図で、OA＝OB、AP＝BP となる点Pをとった。<br>∠AOP＝∠BOP であることを証明しなさい。',tr:['△AOP','△BOP'],
 geo:u=>{const h=16+u*.26,O=[80,226],A=pol(O,230,h),B=pol(O,230,-h),r=150+u*.7,P=[A[0]+Math.sqrt(r*r-(226-A[1])**2),226];return{O,A,B,P,X:pol(O,Math.min(450,190/Math.sin(h*RD)),h),Y:pol(O,Math.min(450,190/Math.sin(h*RD)),-h)}},T:['AOP','BOP'],L:['OX','OY','OP'],G:['AP','BP'],mv:'f',
 st:[{q:'① 仮定から、いえることは？',op:[['∠AOP＝∠BOP',0,'それは、これから証明する<b>結論</b>です。結論を理由に使うことはできません。'],['OA＝AP',0,'図でそう見えても、<b>仮定には書かれていません</b>。'],['OA＝OB',1]],w:'OA＝OB',r:'仮定',m:['s','OA','OB',1]},
  {q:'② 仮定から、もう1ついえることは？',op:[['AP＝BP',1],['∠OAP＝∠OBP',0,'<b>仮定には書かれていません</b>。合同を証明したあとなら、いえます。'],['OA＝BP',0,'<b>仮定には書かれていません</b>。形を変えると、等しくなくなります。']],w:'AP＝BP',r:'仮定',m:['s','AP','BP',2]},
  {q:'③ 2つの三角形で、重なっている辺は？',op:[['OX＝OY',0,'OXとOYは、三角形の<b>辺ではありません</b>。'],['OP＝OP',1],['AB＝AB',0,'ABは、△AOPと△BOPの<b>辺ではありません</b>。']],w:'OP＝OP',r:'共通な辺',m:['c','OP']},
  {q:'①、②、③から、使える合同条件は？',op:cond(S3),k:'c'},
  {q:'∠AOP＝∠BOP といえる理由は？',op:[['対応する辺は等しい',0,'∠AOPと∠BOPは<b>角</b>です。'],['対頂角は等しい',0,'2つの角は<b>向かい合っていません</b>。となり合っています。'],['対応する角は等しい',1]],w:'∠AOP＝∠BOP',r:'対応する角は等しい',m:['ae','AOP','BOP']}]}];
const step=dt=>{M.o=walk(M.o,M.to,dt,1.4);const gk=g.step({u:M.u},dt),k=[gk,M.q,M.s,M.o,M.to,M.msg,M.bad].join();if(k===M.key)return;M.key=k;
 const Z=X[M.q],G=Z.geo(g.V.u),w=s=>[...s].map(c=>G[c]),done=M.s>=5,[t1,t2]=Z.T.map(w),a=M.o*180;let o=card();
 o+=poly(t1,BF)+poly(t2,OL)+Z.L.concat(Z.G).map(s=>ln(...w(s))).join('');
 if(Z.par){const[p,q]=Z.par.map(w);o+=chev(mix(...p,.42),0,GR)+chev(mix(...q,.58),0,GR)}
 // 分かったことに印をつける
 Z.st.slice(0,M.s).forEach(({m})=>{if(!m)return;const[k,p,q,n]=m;if(k==='s')o+=[p,q].map(s=>ln(...w(s),n===1?RE:BU,6)+tick(...w(s),n,n===1?RE:BU)).join('');
  if(k==='c')o+=ln(...w(p),GR,8);
  if(k==='e')o+=[p,q].map(s=>ln(...w(s),OR,8)).join('');
  if(k==='a'||k==='ae')o+=[p,q].map(s=>{const[x,y,z]=w(s),e=btw(y,x,z),c=k==='ae'?OR:n===1&&M.q===1?BU:GR,r=k==='ae'?58:36;return sec(y,r,...e,c,.45,4)+(n===2?sec(y,r-9,...e,c,0,3):'')}).join('')});
 // 重ねて確かめる
 if(M.o>0){const q=sm(M.o)*180,T=t1.map(p=>Z.mv==='r'?pol(O,dist(p,O),dir(O,p)+q):flipX(p,226,q));o+=poly(T,'#8fd0ee',BL,'fill-opacity=".6"')}
 const N=Object.keys(G),off=M.q===2?{O:[-24,8],A:[-4,-18],B:[-4,34],P:[24,8],X:[20,2],Y:[20,12]}:null;
 N.forEach(n=>{const p=G[n];if(!'XY'.includes(n))o+=dot(p,INK,6);if(off){o+=tx(p[0]+off[n][0],p[1]+off[n][1],n,INK,23);return}if(n==='O'){const a=dir(O,G.A),b=dir(O,G.B),d=((b-a)%360+360)%360,m=M.q?0:90,v=pol(O,M.q?34:32,M.q?(dir(O,G.D)+((dir(O,G.B)-dir(O,G.D))%360+360)%360/2):270);o+=tx(v[0],v[1]+8,'O',INK,23);return}const d=dist(p,O)||1;o+=tx(p[0]+(p[0]-O[0])/d*25,p[1]+(p[1]-O[1])/d*25+8,n,INK,23)});
 if(M.o>=1)o+=tx(310,34,`${Z.tr[0]} ≡ ${Z.tr[1]}`,GR,25);
 $('gkk1').firstChild.innerHTML=o;picked('gkkt',M.q,'q');put('gkkq',Z.t);
 // 証明の文
 const bl=(i,s)=>M.s>i?`<b>${s}</b>`:`<u class="${M.s===i?'on':''}">${s}</u>`,co=Z.st[3].op.find(p=>p[1])[0];
 put('gkkw',`<p class="n">${Z.tr[0]}と${Z.tr[1]}で、</p>`+Z.st.slice(0,3).map((s,i)=>`<p>${'①②③'[i]} ${bl(i,s.w)} <i>${M.s>i?`（${s.r}）`:''}</i></p>`).join('')+`<p class="n">①、②、③より、<br>${bl(3,co)}か\u2060ら、<br><span>${Z.tr[0]}≡${Z.tr[1]}</span></p><p class="n">合同な図形の、${bl(4,Z.st[4].r)}か\u2060ら、<br><span>${Z.st[4].w}</span></p>`);
 $('gkka').textContent=done?'証明が完成！':Z.st[M.s].q;
 put('gkko',done?`<button class="main" data-n="1">${M.q<2?'次の証明へ':'証明1に戻る'}</button>`:Z.st[M.s].op.map(([t],i)=>`<button data-j="${i}" ${i===M.bad?'style="opacity:.5;text-decoration:line-through"':''}>${t}</button>`).join(''));
 put('gkksay',done?'仮定から出発して、理由をつないで結論まで来ました。「図の形を変える」を動かしても、<b>同じ証明</b>が使えます。':M.msg||'「対応する頂点の順」にそろえて書くのが、証明のルールです。');
 $('gkkov').textContent=M.to?'もとに戻す':'重ねて確かめる';$('gkkov').disabled=!done;press($('gkkov'),!!M.to);$('gkkre').disabled=!M.s&&!M.msg;setv('gkku',M.u)};
const init=q=>{M.q=q;M.s=M.o=M.to=0;M.msg='';M.bad=-1};
pick('gkkt',q=>init(q),'q');$('gkko').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.n)return init((M.q+1)%3);if(!b||M.s>=5)return;const j=+b.dataset.j,[t,ok,no]=X[M.q].st[M.s].op[j];if(ok){M.s++;M.bad=-1;M.msg='<b>正解！</b> '+(M.s<4?'図に印がつきました。':'合同だと分かれば、対応する辺や角は等しいといえます。')}else{M.bad=j;M.msg=no}};
$('gkkov').onclick=()=>M.to=+!M.to;$('gkkre').onclick=()=>init(M.q);$('gkku').oninput=()=>M.u=+$('gkku').value;
animate($('gkk1'),step);
parts.proofcard={get:()=>({q:M.q,u:M.u}),start:d=>{if(d){M.u=d.u;M.q=d.q}init(M.q);g.clear();M.key='';setv('gkku',M.u,1);step(0)}};
}
}
