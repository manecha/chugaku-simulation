// 数学：連立方程式（中2）
{
// x は紫、y はオレンジ、合ったとき・答えは緑
const ko=n=>n<10?n+'つ':n+'個'; // 10以上は「つ」で数えない
const XC='#7433c9',YC='#e0782a',GR='#1f8a4c',GY='#8a9aa3',SB='#55697a',RE='#cf2438',BU='#1f6fd0',LN='#b9cbd5',f1=v=>v.toFixed(1),f2=v=>v.toFixed(2);
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const tw=(x,y,s,z=18)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:#fff;font-size:${z}px;font-weight:900">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"',dh='stroke-dasharray="8 7"';
const box=(x,y,w,h,f,s='none',r=8,e='')=>w<.5||h<.5?'':`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3" ${e}/>`;
const card=()=>'<rect width="620" height="450" rx="18" fill="#f3f8fa"/>',grab=(id,w=44,h=60)=>`<rect id="${id}" width="${w}" height="${h}" fill="transparent" class="grab"/>`,at=(id,x,y)=>{const e=$(id);e.setAttribute('x',f1(x-e.getAttribute('width')/2));e.setAttribute('y',f1(y-e.getAttribute('height')/2))};
const ok=(x,y,s,c=GR)=>`<rect x="${f1(x-s.length*10-16)}" y="${f1(y-25)}" width="${s.length*20+32}" height="36" rx="18" fill="${c}"/><text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:#fff;font-size:19px;font-weight:900">${s}</text>`;
// 両はしに矢じりのある長さの線
const span=(a,b,y,c,s)=>b-a<4?'':ln(a,y,b,y,c,3)+ln(a,y-7,a,y+7,c,3)+ln(b,y-7,b,y+7,c,3)+(s?tx((a+b)/2,y-9,s,c,17):'');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mn=v=>v<0?'−'+-v:''+v;
// 式の文字列。T：1つの項　E：ax＋by
const T=(v,l,f)=>(v<0?'−':f?'':'＋')+(Math.abs(v)===1&&l?'':Math.abs(v))+l,E=(a,b)=>(a?T(a,'x',1):'')+(b?T(b,'y',!a):'');
const C=s=>String(s).replace(/x/g,'\u0001').replace(/y/g,'\u0002').replace(/\u0001/g,'<b class="rzx">x</b>').replace(/\u0002/g,'<b class="rzy">y</b>');
const S=s=>String(s).replace(/x/g,'\u0001').replace(/y/g,'\u0002').replace(/\u0001/g,`<tspan style="fill:${XC}">x</tspan>`).replace(/\u0002/g,`<tspan style="fill:${YC}">y</tspan>`);
const fr=(a,b)=>`<span class="rzf"><i>${a}</i><i>${b}</i></span>`,sm=s=>`<small>${s}</small>`;
const stk=(id,L,k)=>put(id,`<span class="rzst">${L.map((t,i)=>`<span${i===k?'':' class="rzh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const lines=(id,L,n)=>put(id,(n<0?[sm('文字を1つ消せると、続きが解けます'),...L.slice(1)]:L).map((e,i)=>`<span${i<=Math.max(n,0)?'':' class="rzh" aria-hidden="true"'}>${e}</span>`).join(''));
const golab=(id,s,n)=>$(id).textContent=s<n?'1行ずつ解く':'解き方をかくす';
const pics=(id,L,f)=>{$(id).innerHTML=L.map((s,i)=>`<button id="${id}${i}">${s}</button>`).join('');L.forEach((_,i)=>$(id+i).onclick=()=>f(i))},sel=(id,n,k)=>{for(let i=0;i<n;i++)press($(id+i),i===k)};
// ① x＋y＝t と ② ax＋by＝c を加減法で解いた行
const solve=(t,a,b,c)=>{const g=gcd(gcd(a,b),c),L=[];if(g>1){a/=g;b/=g;c/=g;L.push(sm('②を'+g+'でわる')+C(`${E(a,b)}＝${c}`))}const n=Math.abs(b);if(n>1)L.push(sm('①×'+n)+C(`${E(n,n)}＝${n*t}`));let k,v,w;
 if(b<0){k=a+n;v=c+n*t;w='たす'}else if(a>b){k=a-b;v=c-b*t;w='ひく'}else{k=b-a;v=b*t-c;w='ひく'}
 const x=v/k;if(k!==1)L.push(sm(w)+C(`${k}x＝${v}`));L.push(C(`x＝${x}、y＝${t-x}`));return L};

/* ---- 1. 解をさがす ---- */
{
const Q=[[8,22],[10,28],[7,20]],X0=84,W=480,M={q:0,x:1,y:1,seen:[],key:''},g=glide();
pics('rzaq',Q.map(q=>`頭${q[0]}・足${q[1]}`),i=>{M.q=i;M.seen=[];see()});
const see=()=>{if(M.x+M.y===Q[M.q][0]&&!M.seen.includes(M.x))M.seen=[...M.seen,M.x]};
const crane=(x,y,s)=>`<g transform="translate(${f1(x)} ${y}) scale(${f2(s)})"><path d="M-2 8L-4 30M6 8L6 30" stroke="${SB}" stroke-width="3" stroke-linecap="round"/><path d="M8 -6Q24 -6 24 8Q14 10 6 6Z" fill="${INK}"/><ellipse cx="2" cy="0" rx="15" ry="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-9 -4Q-17 -13 -9 -23" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-13 -27L-25 -24L-12 -22Z" fill="#8f8f52"/><circle cx="-9" cy="-26" r="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-13 -30Q-9 -35 -5 -30Z" fill="${RE}"/><circle cx="-11" cy="-26" r="1.5" fill="${INK}"/></g>`;
const turtle=(x,y,s)=>`<g transform="translate(${f1(x)} ${y}) scale(${f2(s)})"><path d="M-14 4V15M-5 4V15M7 4V15M15 4V15" stroke="#5f9a4a" stroke-width="6" stroke-linecap="round"/><circle cx="-23" cy="-3" r="6.5" fill="#8cc474" stroke="${INK}" stroke-width="2.5"/><circle cx="-25" cy="-4" r="1.5" fill="${INK}"/><path d="M-19 6Q-17 -17 1 -17Q19 -17 21 6Z" fill="#5f9a4a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-6 -15L-9 5M8 -15L11 5M-17 -4H19" stroke="#3f7331" stroke-width="2"/></g>`;
const step=dt=>{const gk=g.step({x:M.x,y:M.y},dt),k=[gk,M.q,M.x,M.y,M.seen].join();if(k===M.key)return;M.key=k;const[H,F]=Q[M.q],{x,y}=M,h=x+y,f=2*x+4*y,oh=h===H,of=f===F,u=g.V.x,v=g.V.y;
 let o=card()+tx(12,58,'つる',XC,18,'start')+tx(12,134,'かめ',YC,18,'start');for(let i=0;i<10;i++){const p=clamp(u-i,0,1),r=clamp(v-i,0,1);if(p>.02)o+=crane(108+i*52,54,p);if(r>.02)o+=turtle(108+i*52,126,r*.82)}
 const bar=(yy,n,a,b,z,G,good,un)=>{const s=W/z;o+=tx(12,yy+22,n,good?GR:INK,18,'start')+box(X0,yy,a*s,30,XC,'none',3)+box(X0+a*s,yy,b*s,30,YC,'none',3)+ln(X0+G*s,yy-6,X0+G*s,yy+36,good?GR:RE,4)+tx(X0+G*s,yy-11,`${G}${un}`,good?GR:RE,17)};
 bar(178,'頭 '+h,u,v,20,H,oh,'個');bar(252,'足 '+f,2*u,4*v,60,F,of,'本');
 // 頭の数が合う組の表
 const n=H+1,cw=520/n,cx=i=>84+(i+.5)*cw;o+=box(12,316,596,122,'#fff',LN,12);
 for(let i=0;i<n;i++){const on=M.seen.includes(i),y2=H-i,ff=2*i+4*y2,go=on&&ff===F;if(go||oh&&i===x)o+=box(cx(i)-cw/2+2,319,cw-4,116,go?'#d3f0dd':'#e3f3fb','none',7);o+=tx(cx(i),343,i,XC,19)+(on?tx(cx(i),382,y2,YC,19)+tx(cx(i),423,ff,go?GR:INK,19):'')}
 o+=ln(14,354,606,354,LN,2)+ln(14,394,606,394,LN,2)+ln(80,318,80,436,LN,2)+tx(46,343,'つる',XC,16)+tx(46,381,'かめ',YC,16)+tx(46,421,'足',INK,16);
 $('rza1').innerHTML=o;$('rzaxo').textContent=x+'羽';$('rzayo').textContent=y+'匹';sel('rzaq',3,M.q);
 const mk=(b,s)=>`<span style="color:${b?GR:'#233b47'}">${s}</span>`;put('rzaeq',`<span>${sm('頭')}${C(`x＋y＝${H}`)} ${mk(oh,oh?'<small style="color:inherit">合った</small>':sm('まだ'))}</span><span>${sm('足')}${C(`2x＋4y＝${F}`)} ${mk(of,of?'<small style="color:inherit">合った</small>':sm('まだ'))}</span>`);
 stk('rzasay',['まず、頭の数を合わせよう。頭が合う組は<b>いくつもある</b>ので、見つけた組は下の表に残ります。','頭の数は合いました。でも足の数が合いません。<b>頭の数を変えないで</b>、つるとかめを入れかえてみよう。','足の数は合いましたが、頭の数が合いません。',`両方の式に合う組は1つだけ。<b>${C(`x＝${x}、y＝${y}`)}</b> が、この<b>連立方程式の解</b>です。`],oh&&of?3:oh?1:of?2:0)};
inp('rzax',v=>{M.x=v;see()},g.live('x'));inp('rzay',v=>{M.y=v;see()},g.live('y'));
animate($('rza1'),step);
parts.simtry={get:()=>({q:M.q,vx:M.x,vy:M.y,seen:[...M.seen]}),start:d=>{if(d){M.q=d.q;M.x=d.vx;M.y=d.vy;M.seen=[...d.seen]}g.clear();M.key='';setv('rzax',M.x,1);setv('rzay',M.y,1);step(0)}};
}

// 文字の札。＋は色つき、−は白ぬき
const tile=(l,x,y,s=1,o=1,r=16)=>{const c=l==='x'?XC:YC,n=s<0;return`<g opacity="${f2(o)}" transform="translate(${f1(x)} ${f1(y)})"><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" rx="${r*.45}" fill="${n?'#fff':c}" stroke="${c}" stroke-width="3"/><text y="${f1(r*.36)}" text-anchor="middle" style="fill:${n?c:'#fff'};font-size:${f1(r*(n?1.05:1.25))}px;font-weight:900">${n?'−':''}${l}</text></g>`};
const fruit=(l,x,y,s=1,o=1)=>{const n=s<0,t=`<text y="7" text-anchor="middle" style="fill:${n?(l==='x'?XC:YC):'#fff'};font-size:18px;font-weight:900">${n?'−':''}${l}</text>`;
 if(l==='y')return`<g opacity="${f2(o)}" transform="translate(${f1(x)} ${f1(y)})"><circle r="16" cy="1" fill="${n?'#fff':YC}" stroke="${YC}" stroke-width="3"/><path d="M0 -15Q8 -23 13 -17Q7 -11 0 -15Z" fill="${GR}"/>${t}</g>`;
 return`<g opacity="${f2(o)}" transform="translate(${f1(x)} ${f1(y)})"><path d="M0 -14V-22" stroke="#7a5a35" stroke-width="3.5" stroke-linecap="round"/>${[[-9,-8],[9,-8],[0,-9],[-11,1],[11,1],[0,1],[-6,9],[6,9],[0,14]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6.5" fill="${n?'#fff':XC}" ${n?`stroke="${XC}" stroke-width="2"`:''}/>`).join('')}${n?'<circle r="10" fill="#fff"/>':''}${t}</g>`};

/* ---- 2. 加減法 ---- */
{
// [a,b,c, a2,b2,c2, x, y, くだものか]　m,n：①と②を何倍するか　op：1 たす、−1 ひく
const Q=[[3,2,460,1,2,220,120,50,1],[2,3,16,4,-3,14,5,2],[3,-2,11,1,-2,1,5,2],[2,1,11,3,2,18,4,3],[3,2,16,2,3,14,4,2],[2,3,12,1,-1,1,3,2]],M={q:0,m:1,n:1,op:0,t:0,s:0,key:''},P={},g=glide(),XS=66,YS=296,WD=204,Y=[84,192,318];
const z0=()=>{M.op=M.t=M.s=0};pics('rzbq',Q.map(q=>`${E(q[0],q[1])}＝${q[2]}<br>${E(q[3],q[4])}＝${q[5]}`),i=>{if(i!==M.q)for(const k in P)delete P[k];M.q=i;M.m=M.n=1;z0();setv('rzbx',1,1);setv('rzby',1,1)});
const st=()=>{const q=Q[M.q],A=[0,1,2].map(i=>q[i]*M.m),B=[3,4,5].map(i=>q[i]*M.n),p=M.op||1,e=Math.abs(A[1])===Math.abs(B[1])?1:Math.abs(A[0])===Math.abs(B[0])?0:-1;return{q,A,B,R:A.map((v,i)=>v+p*B[i]),e}},good=R=>!!M.op&&!R[0]!==!R[1];
const sol=({q,R})=>{const l=R[0]?'x':'y',k=R[0]||R[1],v=l==='x'?q[6]:q[7],w=l==='x'?q[7]:q[6],m=l==='x'?'y':'x',i=l==='x'?1:0,b=Math.abs(q[3+i])<=Math.abs(q[i])?3:0,e=[q[b],q[b+1],q[b+2]],kn=e[1-i]*v,km=e[i];
 return[C(`${E(R[0],R[1])}＝${mn(R[2])}`),...(k===1?[]:[C(`${l}＝${v}`)]),sm(b?'②に入れる':'①に入れる')+(l==='x'?`${mn(kn)}${C(T(km,'y'))}`:`${C(T(km,'x',1))}${kn<0?'−':'＋'}${Math.abs(kn)}`)+`＝${e[2]}`,C(`${m}＝${w}`)]};
const step=dt=>{const S0=st(),{q,A,B,R,e}=S0;if(M.op&&M.t<1)M.t=calm?1:Math.min(1,M.t+dt/2.8);
 // 段ごとの札の間かく。数が多いときは小さくしてつめる
 const D=n=>Math.min(36,WD/Math.max(1,n)),gk=g.step({a:D(Math.max(Math.abs(A[0]),Math.abs(B[0]))),b:D(Math.max(Math.abs(A[1]),Math.abs(B[1])))},dt);let mvk='';
 [[0,q[0],q[1],M.m],[1,q[3],q[4],M.n]].forEach(([r,a,b,m])=>[a,b].forEach((n,c)=>{for(let j=0;j<Math.abs(n)*3;j++){const id=r+'_'+c+'_'+j,on=+(j<Math.abs(n)*m);P[id]=calm?on:ease(P[id]??+(j<Math.abs(n)),on,dt,9);mvk+=P[id].toFixed(2)}}));
 const k=[gk,mvk,M.q,M.m,M.n,M.op,M.t.toFixed(3),M.t===1,M.s].join();if(k===M.key)return;M.key=k;
 const pic=(l,x,y,s,o,d)=>{const z=Math.min(1,d/36*1.02);return o<.02?'':q[8]?`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f2(z)})">${fruit(l,0,0,s,o)}</g>`:tile(l,x,y,s,o,16*z)},fin=M.op&&M.t===1,ok1=good(R),sp=(a,b)=>clamp((M.t-a)/(b-a),0,1),em=v=>v*v*(3-2*v),u=q[8]?'円':'',dd=[g.V.a,g.V.b],ss=[XS,YS],lt=['x','y'],at0=(s,j,d)=>s+(j+.5)*d-16;
 let o=card();if(e>=0&&!M.op)o+=[0,1].map(r=>box(ss[e]-24,Y[r]-24,WD+12,50,'#d3f0dd',GR,12)).join('');
 [[0,A,M.m,[q[0],q[1]]],[1,B,M.n,[q[3],q[4]]]].forEach(([r,V,m,b])=>{o+=tx(14,Y[r]-35,(r?'②':'①')+(m>1?`×${m}`:''),INK,24,'start')+tx(300,Y[r]-35,S(`${E(V[0],V[1])}＝${V[2]}`),INK,24);
  b.forEach((n,c)=>{const N=Math.abs(n);for(let j=0;j<N*3;j++){const p=P[r+'_'+c+'_'+j],x1=at0(ss[c],j,dd[c]),x0=at0(ss[c],j%N,dd[c]);o+=pic(lt[c],x0+(x1-x0)*p,Y[r],Math.sign(n),p,dd[c])}});o+=tx(514,Y[r]+8,'＝',INK,24)+tx(566,Y[r]+8,V[2]+u,INK,22)});
 o+=ln(16,236,604,236,INK,3)+(M.op?tx(27,227,M.op>0?'＋':'−',RE,32):'');
 if(M.op){const m=em(sp(0,.4)),c=em(sp(.45,.68)),z=em(sp(.7,1));
  [0,1].forEach(h=>{const a=A[h],b0=B[h],b=M.op*b0,na=Math.abs(a),nb=Math.abs(b),kk=a*b<0?Math.min(na,nb):0,s=ss[h],d1=D(na+nb),d2=D(na+nb-2*kk);let w=0;
   for(let i=0;i<na+nb;i++){const up=i<na,j=up?i:i-na,sg=up?Math.sign(a):m>.5?Math.sign(b):Math.sign(b0),dead=j<kk,sl=dead?i:w++,p1=at0(s,i,d1),p2=dead?p1:at0(s,sl,d2),mid=dead?at0(s,j+na/2,d1):p1,d=dead?d1:d1+(d2-d1)*z,xx=dead?p1+(mid-p1)*c:p1+(p2-p1)*z,x=at0(s,j,dd[h]);
    o+=pic(lt[h],x+(xx-x)*m,(up?Y[0]:Y[1])+(Y[2]-(up?Y[0]:Y[1]))*m,sg,dead?1-c:1,dd[h]+(d-dd[h])*m)}});
  if(M.t>.4)o+=tx(514,Y[2]+8,'＝',INK,24)+tx(566,Y[2]+8,mn(R[2])+u,INK,22);
  if(fin)o+=tx(300,282,S(`${E(R[0],R[1])}＝${mn(R[2])}`),INK,24)+(ok1?ok(310,410,`${R[0]?'y':'x'} が消えた`):ok(310,410,'どちらも残った',SB))}
 else o+=tx(300,336,'？',GY,40);
 $('rzb1').innerHTML=o;sel('rzbq',Q.length,M.q);press($('rzbp'),M.op>0);press($('rzbm'),M.op<0);$('rzbxo').textContent=M.m+'倍';$('rzbyo').textContent=M.n+'倍';const L=sol(ok1?S0:{q,R:[2,0,2]}),y=fin&&ok1;M.l=L.length-1;while(L.length<4)L.push('　');lines('rzbeq',y?L:L.map(()=>'　'),y?M.s:-1);$('rzbgo').disabled=!y;golab('rzbgo',M.s,M.l);
 const l=C(e?'y':'x'),w=q[8]?'ぶどう1房が x 円、みかん1個が y 円の買い物です。':A[1]<0||B[1]<0?'白い札は、−y を表します。':'';
 stk('rzbsay',['どちらの文字の数もそろっていないので、このままたしても、ひいても消えません。<b>①や②を何倍かして、数をそろえよう</b>。右辺も同じ数だけ倍になります。',`${C(w)}緑のわくの ${l} は、数がそろっています。たすか、ひくかして、${l} を消そう。`,'左辺どうし、右辺どうしを計算しています。',`${C(R[0]?'y':'x')} の数が同じで、${M.op>0?'符号が反対なので<b>たす</b>':'符号も同じなので<b>ひく</b>'}と消えます。この解き方を<b>加減法</b>といいます。`,e<0?'文字の数がそろっていないので、2種類とも残りました。先に①や②を何倍かして、数をそろえよう。':'文字が2種類とも残ったので、まだ解けません。もう一方もためしてみよう。'],!M.op?e<0?0:1:!fin?2:ok1?3:4)};
const go=p=>{M.op=p;M.t=0;M.s=0},set=(k,v)=>{if(M[k]!==v){M[k]=v;z0()}};$('rzbp').onclick=()=>go(1);$('rzbm').onclick=()=>go(-1);$('rzbgo').onclick=()=>M.s=M.s<M.l?M.s+1:0;inp('rzbx',v=>set('m',v));inp('rzby',v=>set('n',v));
animate($('rzb1'),step);
parts.elimsub={get:()=>({q:M.q,vm:M.m,vn:M.n,op:M.op,stage:M.s}),start:d=>{if(d){M.q=d.q;M.m=d.vm;M.n=d.vn;M.op=d.op;M.s=d.stage}for(const k in P)delete P[k];g.clear();M.t=M.op?1:0;M.key='';setv('rzbx',M.m,1);setv('rzby',M.n,1);step(0)}};
}

/* ---- 3. 代入法 ---- */
{
// r：入れかえる文字　k,c：r＝k×もう一方＋c　R,O：②の中の数　v：右辺
const Q=[{r:'x',k:1,c:2,R:2,O:1,v:13},{r:'y',k:2,c:0,R:1,O:1,v:9},{r:'y',k:1,c:1,R:2,O:3,v:17}],oth=q=>q.r==='x'?'y':'x',ex=(q,l=oth(q))=>T(q.k,l,1)+(q.c?'＋'+q.c:''),two=q=>q.r==='x'?E(q.R,q.O):E(q.O,q.R);
const M={q:0,n:0,s:0,key:''},P={};$('rzd1').innerHTML='<g></g>'+[0,1].map(i=>`<rect id="rzdh${i}" width="48" height="62" fill="transparent" style="cursor:pointer"/>`).join('');
pics('rzdq',Q.map(q=>`${q.r}＝${ex(q)}<br>${two(q)}＝${q.v}`),i=>{M.q=i;M.n=M.s=0;for(const k in P)delete P[k]});
const bag=(l,x,y,s,o)=>`<g opacity="${f2(o)}" transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-10 -14Q-25 6 -18 24H18Q25 6 10 -14Z" fill="${l==='x'?XC:YC}"/><path d="M-9 -15h18l5 -8h-28Z" fill="${l==='x'?XC:YC}"/><text y="15" text-anchor="middle" style="fill:#fff;font-size:24px;font-weight:900">${l}</text></g>`;
const unit=(x,y,o)=>`<g opacity="${f2(o)}"><rect x="${f1(x-11)}" y="${f1(y-11)}" width="22" height="22" rx="5" fill="${SB}"/><text x="${f1(x)}" y="${f1(y+6)}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:900">1</text></g>`;
const step=dt=>{const q=Q[M.q],O=oth(q),full=M.n===q.R,N=q.O+q.R*q.k,cu=q.R*q.c,ans=(q.v-cu)/N,val=q.k*ans+q.c;let nb=q.O+M.n*q.k,u=M.n*q.c,rt=q.v;if(M.s>=1){u=0;rt-=cu}if(M.s>=2){nb=1;rt=ans}
 // 左の皿：残った文字、1のおもり、入れかえる文字
 const L=[],put1=(id,t,x,y)=>L.push([id,t,x,y]);const uw=Math.ceil(u/2)*25,w=nb*45+uw+(q.R-M.n)*45,x0=158-w/2;for(let i=0;i<nb;i++)put1('o'+i,O,x0+(i+.5)*45,-26);for(let i=0;i<u;i++)put1('u'+i,'1',x0+nb*45+(Math.floor(i/2)+.5)*25,-14-(i%2)*25);for(let i=0;i<q.R-M.n;i++)put1('r'+i,q.r,x0+nb*45+uw+(i+.5)*45,-26);
 const cw=Math.min(6,rt)*25;for(let i=0;i<rt;i++)put1('v'+i,'1',462-cw/2+(i%6+.5)*25,-14-Math.floor(i/6)*25);
 const on={};let mv='';for(const[id,t,x,y]of L){on[id]=1;const e=P[id]??=M.key&&!calm&&M.n?{t,x:id[0]==='o'||id[0]==='u'?400:x,y:id[0]==='o'||id[0]==='u'?-250:y,o:0}:{t,x,y,o:1};e.t=t;e.x=calm?x:ease(e.x,x,dt,7);e.y=calm?y:ease(e.y,y,dt,7);e.o=calm?1:ease(e.o,1,dt,7)}
 for(const id in P){const e=P[id];if(!on[id]){e.o=calm?0:ease(e.o,0,dt,9);e.y-=dt*70;if(e.o<.03){delete P[id];continue}}mv+=[e.x,e.y,e.o].map(v=>v.toFixed(1)).join()+(e.o===1)}
 const k=[mv,M.q,M.n,M.s].join();if(k===M.key)return;M.key=k;const Y=352,bE=l=>l;
 const sub=q.c||q.k>1&&q.R>1?`(${ex(q)})`:ex(q),co=(n,s)=>(n>1?n:'')+s,part=n=>co(n,n>1&&!q.c?`×${ex(q)}`:sub),oS=T(q.O,O,1);
 const left=M.n===0?two(q):!full?`${q.r}＋${sub}＋${oS}`:q.r==='x'?`${part(q.R)}＋${oS}`:`${oS}＋${part(q.R)}`,f=`${T(N,O,1)}${cu?'＋'+cu:''}`,now=M.s>=2?`${O}＝${ans}`:M.s>=1?`${T(N,O,1)}＝${q.v-cu}`:full?`${f}＝${q.v}`:`${left}＝${q.v}`;
 let o=card()+tx(310,42,S(now),M.s>=2?GR:INK,30);
 // ①の札
 const kw=q.k*34+q.c*20+(q.c?6:0),cx=330-(kw+66)/2;o+=box(160,66,300,66,'#fff',LN,14)+tx(186,107,'①',INK,22)+bag(q.r,cx+4,103,.72,1)+tx(cx+44,108,'＝',INK,22);for(let i=0;i<q.k;i++)o+=bag(O,cx+82+i*34,103,.72,1);for(let i=0;i<q.c;i++)o+=unit(cx+82+q.k*34-4+i*24,104,1);
 o+=`<path d="M310 ${Y+20}L346 432H274Z" fill="#c4d2da"/>`+ln(236,434,384,434,GY,8)+ln(158,Y+34,462,Y+34,INK,9)+`<circle cx="310" cy="${Y+34}" r="10" fill="#fff" stroke="${INK}" stroke-width="5"/>`+tx(26,284,'②',INK,22);
 for(const x of[158,462])o+=ln(x,Y+4,x,Y+34,INK,7)+ln(x-134,Y+3,x+134,Y+3,INK,8);
 for(const id in P){const e=P[id];o+=e.t==='1'?unit(e.x,Y+e.y,e.o):bag(e.t,e.x,Y+e.y,1,e.o)}
 $('rzd1').firstChild.innerHTML=o;for(const i of[0,1]){const e=L.find(v=>v[0]==='r'+i);$('rzdh'+i).setAttribute('visibility',e?'visible':'hidden');if(e)at('rzdh'+i,e[2],Y+e[3]+2)}
 sel('rzdq',3,M.q);const T1=[C(`${two(q)}＝${q.v}`),sm('①を代入')+C(`${left.length&&full?left:q.r==='x'?`${part(q.R)}＋${oS}`:`${oS}＋${part(q.R)}`}＝${q.v}`),C(`${f}＝${q.v}`),...(cu?[C(`${T(N,O,1)}＝${q.v-cu}`)]:[]),C(`${O}＝${ans}`),sm('①に入れる')+C(`${q.r}＝${q.k>1?q.k+'×'+ans:ans}${q.c?'＋'+q.c:''}＝${val}`)],p=cu?0:1;
 lines('rzdeq',T1,!full?0:M.s===0?2:M.s===1?3-p+(p?0:0):M.s===2?4-p:5-p);
 $('rzdgo').textContent=!full?`${q.r} を1つ入れかえる`:M.s===0&&cu?`両側から${ko(cu)}取る`:M.s<2?`両側を${N}等分する`:M.s===2?`①に入れて ${q.r} を求める`:'最初から';
 put('rzdp',C(q.k>1?`${q.r} の袋1つは、${O} の袋${q.k}つと同じ重さです。`:`${q.r} の袋1つは、${O} の袋1つとおもり${ko(q.c)}を合わせた重さと同じです。`)+'てんびんの上で入れかえて、袋を1種類にしよう。');
 stk('rzdsay',[`袋が2種類あると、重さが分かりません。①を見ると、${C(q.r)} は <b>${C(ex(q))}</b> と入れかえられます。`,`同じ重さどうしの入れかえなので、つり合ったままです。${C(q.r)} は${q.R}つあるので、<b>全部入れかえよう</b>。`,`袋が ${C(O)} だけになりました。文字を式に置きかえて消す解き方を、<b>代入法</b>といいます。${q.R>1&&q.c?`${q.R}倍は、<b>かっこの中の全部</b>にかけます。`:''}`,`両側に同じことをしたので、つり合ったままです。`,`${C(O)}＝${ans} が分かりました。①に入れると、もう一方も分かります。`,`<b>${C(q.r==='x'?`x＝${val}、y＝${ans}`:`x＝${ans}、y＝${val}`)}</b> が解です。`],!M.n?0:!full?1:M.s===0?2:M.s===1?3:M.s===2?4:5)};
const swap=()=>{if(M.n<Q[M.q].R)M.n++};for(const i of[0,1])$('rzdh'+i).onclick=swap;
$('rzdgo').onclick=()=>{const q=Q[M.q];if(M.n<q.R)swap();else if(M.s===0)M.s=q.c?1:2;else if(M.s<3)M.s++;else{M.n=M.s=0;for(const k in P)delete P[k]}};
animate($('rzd1'),step);
parts.substit={get:()=>({q:M.q,num:M.n,stage:M.s}),start:d=>{if(d){M.q=d.q;M.n=d.num;M.s=d.stage}for(const k in P)delete P[k];M.key='';step(0)}};
}

/* ---- 4. 食塩水をまぜる ---- */
{
const M={a:200,p:5,b:300,q:10,on:false,m:0,key:''},g=glide(),n1=v=>v%1?(+v.toFixed(1)).toString():''+v,mix=c=>`rgb(${Math.round(214-c*3.2)},${Math.round(238-c*2)},${Math.round(250-c*.6)})`;
// 食塩の粒の置き場所（0〜1）
const R=[...Array(60)].map((_,i)=>[(i*.618034+.13)%1,(i*.754878+.31)%1]);
const step=dt=>{const gk=g.step({a:M.a,p:M.p,b:M.b,q:M.q},dt),to=+M.on;M.m=calm?to:Math.abs(to-M.m)<.004?to:M.m+clamp(to-M.m,-dt/1.6,dt/1.6);const k=[gk,M.on,M.m.toFixed(3),M.m%1===0,M.a,M.b,M.p,M.q].join();if(k===M.key)return;M.key=k;
 const{a,p,b,q}=g.V,m=M.m*M.m*(3-2*M.m),avg=(a*p+b*q)/(a+b),sa=M.a*M.p/100,sb=M.b*M.q/100,A=(sa+sb)/(M.a+M.b)*100;let o=card();
 // ビーカー：左右から、中央の大きいビーカーへ
 const cup=(x,w,op)=>`<path d="M${x-w/2-6} 34H${x-w/2}V162Q${x-w/2} 170 ${x-w/2+8} 170H${x+w/2-8}Q${x+w/2} 170 ${x+w/2} 162V34" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" opacity="${op}"/>`;
 const wa=100,H=v=>v*.38,ha=H(a)*(1-m),hb=H(b)*(1-m),W=190,hc=(H(a)+H(b))*wa/W*m;
 o+=box(100-wa/2+2,168-ha,wa-4,ha,mix(p),'none',3)+box(520-wa/2+2,168-hb,wa-4,hb,mix(q),'none',3)+box(310-W/2+2,168-hc,W-4,hc,mix(avg),'none',3);
 // 食塩の粒は、水といっしょに管の中を通って移る
 const dots=(n,off,x,w,h)=>{const d=x<310?1:-1,T=[[x+d*36,160],[x+d*36,14],[310-d*60,14],[310-d*60,60],[310-d*60,Math.max(64,166-hc)]],Ln=T.slice(1).map((q,k)=>Math.hypot(q[0]-T[k][0],q[1]-T[k][1])),LT=Ln.reduce((a,b)=>a+b),at_=t=>{let s=t*LT;for(let k=0;k<4;k++){if(s<=Ln[k]||k===3){const e=Math.min(1,s/(Ln[k]||1));return[T[k][0]+(T[k+1][0]-T[k][0])*e,T[k][1]+(T[k+1][1]-T[k][1])*e]}s-=Ln[k]}};
  if(m>0&&m<1){const op=Math.min(1,m*14,(1-m)*14),D=`M${T[0]}V14H${T[2][0]}`;o+=`<g opacity="${f2(op)}" fill="none" stroke-linejoin="round"><path d="${D}V60" stroke="${INK}" stroke-width="15"/><path d="${D}V61" stroke="#fff" stroke-width="10"/><path d="${D}V${f1(168-hc)}" stroke="${mix(off?q:p)}" stroke-width="10"/></g>`}
  for(let i=0;i<n;i++){const[u,v]=R[(i+off)%60],hs=x<310?ha:hb,ax=x-w/2+10+u*(w-20),ay=164-v*Math.max(0,hs-8),bx=310-W/2+10+((i*2+(off?1:0))*.618034%1)*(W-20),by=164-R[(i*7+off)%60][1]*Math.max(0,hc-8),t=clamp((m-(i+.5)/n*.72)/.26,0,1);let X=ax,Y=ay;
   if(t>=1){X=bx;Y=by}else if(t>.72){const e=(t-.72)/.28,z=at_(1);X=z[0]+(bx-z[0])*e;Y=z[1]+4+(by-z[1]-4)*e}else if(t>.15)[X,Y]=at_((t-.15)/.57);else if(t>0){const e=t/.15;X=ax+(T[0][0]-ax)*e;Y=ay+(T[0][1]-ay)*e}
   o+=`<rect x="${f1(X-3)}" y="${f1(Y-3)}" width="6" height="6" fill="#fff" stroke="${SB}" stroke-width="1.5"/>`}};
 dots(Math.round(sa/2),0,100,wa,H(a));dots(Math.round(sb/2),30,520,wa,H(b));o+=cup(100,wa,1)+cup(520,wa,1)+(m>.01?cup(310,W,f2(m)):'')+tx(100,24,'A',XC,20)+tx(520,24,'B',YC,20);if(m<.02)o+=tx(310,112,'＋',INK,36);
 // 面積図：横が食塩水の量、縦が濃度
 const X0=70,s=.86,B0=408,z=8.6,x1=X0+a*s,x2=x1+b*s,hA=(p+(avg-p)*m)*z,hB=(q+(avg-q)*m)*z;o+=ln(X0,B0,X0,B0-20*z-8,GY,2)+tx(12,226,'濃度',SB,15,'start');for(const v of[0,10,20])o+=tx(X0-8,B0-v*z+6,v+'%',SB,14,'end')+(v?ln(X0,B0-v*z,600,B0-v*z,'#dbe5ea',2):'');
 o+=box(X0,B0-hA,x1-X0,hA,m>.98?GR:XC,'none',0,'opacity=".85"')+box(x1,B0-hB,x2-x1,hB,m>.98?GR:YC,'none',0,'opacity=".85"')+ln(X0,B0,600,B0,INK,3);
 if(m>.02)o+=`<path d="M${f1(X0)} ${f1(B0-p*z)}H${f1(x1)}V${f1(B0-q*z)}H${f1(x2)}" fill="none" stroke="${INK}" stroke-width="3" ${dh}/>`;
 o+=tx((X0+x1)/2,B0+24,M.a+'g',XC,18)+tx((x1+x2)/2,B0+24,M.b+'g',YC,18);
 if(m<.02){o+=tx((X0+x1)/2,B0-hA-9,M.p+'%',XC,20)+tx((x1+x2)/2,B0-hB-9,M.q+'%',YC,20);if(hA>24)o+=tw((X0+x1)/2,B0-hA/2+6,(x1-X0>90?'食塩 ':'')+n1(sa)+'g',16);if(hB>24)o+=tw((x1+x2)/2,B0-hB/2+6,(x2-x1>90?'食塩 ':'')+n1(sb)+'g',16)}
 else if(m>.98){if(hA>24)o+=tw((X0+x2)/2,B0-hA/2+6,`食塩 ${n1(sa+sb)}g`,17);o+=tx(x2+8>560?x2-4:x2+8,B0-hA+(x2+8>560?-9:6),(A%1&&Math.abs(A*10-Math.round(A*10))>1e-9?'約':'')+n1(A)+'%',GR,20,x2+8>560?'end':'start')}
 $('rze1').innerHTML=o;$('rzeao').textContent=M.a+'g';$('rzebo').textContent=M.b+'g';$('rzepo').textContent=M.p+'%';$('rzeqo').textContent=M.q+'%';$('rzego').textContent=M.on?'まぜる前にもどす':'まぜる';
 put('rzec',`<div>Aの食塩<b class="rzx">${n1(sa)}g</b></div><div>Bの食塩<b class="rzy">${n1(sb)}g</b></div><div>合計<b>${n1(sa+sb)}g</b></div>`);
 stk('rzesay',['<b>食塩の量＝食塩水の量×濃度</b>。図では、横×縦の<b>面積</b>が食塩の量です。まぜると、高さはどこにそろうかな？',`食塩水は ${M.a+M.b}g、食塩は ${n1(sa+sb)}g になりました。面積は変わらず、高さが平らになっています。濃度はたし算できませんが、<b>食塩水の量と食塩の量はたし算できます</b>。`],+M.on)};
for(const[i,k]of[['rzea','a'],['rzep','p'],['rzeb','b'],['rzeq','q']])inp(i,v=>M[k]=v,g.live(k));$('rzego').onclick=()=>M.on=!M.on;
animate($('rze1'),step);
parts.saltmix={get:()=>({va:M.a,vp:M.p,vb:M.b,vq:M.q,on:M.on}),start:d=>{if(d){M.a=d.va;M.p=d.vp;M.b=d.vb;M.q=d.vq;M.on=d.on}M.m=+M.on;g.clear();M.key='';setv('rzea',M.a,1);setv('rzep',M.p,1);setv('rzeb',M.b,1);setv('rzeq',M.q,1);step(0)}};
}

/* ---- 5. 歩きと走り ---- */
{
// [歩く分速, 走る分速, 道のり, 時間, 歩いた時間]
const Q=[[60,160,1400,15,10],[50,200,1300,17,14],[80,180,1380,11,6]],M={q:0,x:4,kd:0,s:0,t:0,run:false,key:''},g=glide(),X0=60,W=500;$('rzg1').innerHTML='<g></g>'+grab('rzgh',60,110);
const lim=()=>{$('rzgx').max=Math.floor(Q[M.q][2]/Q[M.q][0]);setv('rzgx',M.x,1)},n1=v=>''+ +v.toFixed(1),hm=v=>(Math.abs(v*10-Math.round(v*10))>1e-6?'約':'')+n1(v);pics('rzgq',Q.map(q=>`${q[2]}mを<br>${q[3]}分`),i=>{M.q=i;M.x=4;M.s=0;M.t=0;M.run=false;g.clear();lim()});
const step=dt=>{const[a,b,D,N,r]=Q[M.q],x=M.x,y=(D-a*x)/b,all=x+y;if(M.run){M.t+=dt*(calm?20:all/5);if(M.t>=all){M.t=all;M.run=false}}const gk=g.step({x},dt),k=[gk,M.q,x,M.kd,M.s,M.t.toFixed(2),M.run].join();if(k===M.key)return;M.key=k;
 const v=g.V.x,w=(D-a*v)/b,sx=X0+a*v/D*W,win=x===r,t=M.t,moving=M.run||t>0,d=t<=v?a*t:a*v+b*(t-v),px=moving?X0+Math.min(d,D)/D*W:sx;let o=card();
 o+=`<path d="M${X0-26} 168H${X0+W+26}" stroke="#c9d5db" stroke-width="14" stroke-linecap="round"/>`+ln(X0,168,sx,168,BU,7)+ln(sx,168,X0+W,168,RE,7);
 // 家と駅
 o+=`<path d="M12 128L34 108L56 128V160H12Z" fill="#ffe9c9" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M28 160V142H40V160" fill="#b98352" stroke="${INK}" stroke-width="2.5"/><path d="M6 131L34 104L62 131" fill="none" stroke="#b5542f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="566" y="116" width="46" height="44" fill="#e3ebef" stroke="${INK}" stroke-width="3"/><rect x="560" y="106" width="58" height="14" rx="3" fill="#5d8fb8" stroke="${INK}" stroke-width="3"/><rect x="580" y="136" width="18" height="24" fill="#7fa6bd"/>`+tx(34,94,'家',INK,17)+tx(589,96,'駅',INK,17);
 o+=ln(sx,168,sx,116,INK,4)+`<path d="M${f1(sx)} 112H${f1(sx+(sx>480?-30:30))}L${f1(sx+(sx>480?-22:22))} 122L${f1(sx+(sx>480?-30:30))} 132H${f1(sx)}Z" fill="#ffd21f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 if(moving)o+=LNF.man(px,166,t<=v?BU:RE,t<=v?'歩く':'走る',M.run,t*(t<=v?1:1.6));else o+=tx(clamp(sx,110,510),84,'ここから走る',INK,17);
 const L1=Math.round(a*v);o+=span(X0,sx,212,BU,sx-X0>70?`${a}×${n1(x)}＝${a*x}m`.replace(/^.*＝/,sx-X0>150?'$&':''):'')+span(sx,X0+W,212,RE,X0+W-sx>70?`${D-a*x}m`:'')+tx(310,246,`全部で ${D}m`,INK,18);
 // 時間の棒
 const z=W/Math.max(D/a,N);o+=tx(20,300,'かかる時間',INK,18,'start')+box(X0,316,v*z,38,BU,'none',3)+box(X0+v*z,316,w*z,38,RE,'none',3)+ln(X0+N*z,306,X0+N*z,366,win?GR:INK,4,win?'':dh)+tx(X0+N*z,300,N+'分',win?GR:INK,18);
 if(v*z>74)o+=tw(X0+v*z/2,342,`歩き${x}分`,16);if(w*z>90)o+=tw(X0+(v+w/2)*z,342,`走り${n1(y)}分`,16);o+=tx(310,404,`${x}分 ＋ ${hm(y)}分 ＝ ${hm(all)}分`,win?GR:INK,24);if(moving)o+=`<path d="M${f1(X0+Math.min(t,all)*z)} 357l-9 15h18Z" fill="${INK}"/>`;
 $('rzg1').firstChild.innerHTML=o;at('rzgh',sx,130);$('rzgxo').textContent=x+'分';sel('rzgq',3,M.q);press($('rzgk0'),!M.kd);press($('rzgk1'),!!M.kd);$('rzgpl').textContent=M.run?'止める':'家から出発する';
 put('rzgp',`家から駅まで${D}m。はじめは分速${a}mで歩き、とちゅうから分速${b}mで走って、${N}分で着きました。旗を動かして、走り始めた所を見つけよう。`);
 const m=a*b/gcd(a,b),L=M.kd?[sm('道のり')+C(`x＋y＝${D}`),sm('時間')+fr(C('x'),a)+'＋'+fr(C('y'),b)+`＝${N}`,sm('②×'+m)+C(`${E(m/a,m/b)}＝${N*m}`),...solve(D,m/a,m/b,N*m)]:[sm('時間')+C(`x＋y＝${N}`),sm('道のり')+C(`${E(a,b)}＝${D}`),...solve(N,a,b,D)];M.n=L.length-2;lines('rzgeq',L,Math.min(M.s,M.n)+1);golab('rzggo',M.s,M.n);
 stk('rzgsay',[(M.kd?'歩いた<b>道のり</b>を x m、走った道のりを y m とします。時間＝道のり÷速さ なので、時間の式は分数になります。':'歩いた<b>時間</b>を x 分、走った時間を y 分とします。道のり＝速さ×時間 です。').replace('x m',C('x')+'m').replace('y m',C('y')+'m').replace('x 分',C('x')+'分').replace('y 分',C('y')+'分'),`歩いたのは${r}分で${a*r}m、走ったのは${N-r}分で${D-a*r}m。道のりの合計も時間の合計も合いました。`],+win)};
const set=v=>{M.x=v;M.t=0;M.run=false};inp('rzgx',set,g.live('x'));dragOn('rzg1','rzgh',p=>{const[a,,D]=Q[M.q],v=clamp((p.x-X0)/W*D/a,0,+$('rzgx').max);g.hold('x',v);M.x=Math.round(v);setv('rzgx',v,1)},()=>{M.t=0;M.run=false},()=>{g.free('x');setv('rzgx',M.x,1)});
$('rzgpl').onclick=()=>{const all=M.x+(Q[M.q][2]-Q[M.q][0]*M.x)/Q[M.q][1];if(!M.run&&M.t>=all-1e-6)M.t=0;M.run=!M.run};for(const i of[0,1])$('rzgk'+i).onclick=()=>{M.kd=i;M.s=0};$('rzggo').onclick=()=>M.s=M.s<M.n?M.s+1:0;animate($('rzg1'),step);
parts.twowalk={get:()=>({q:M.q,vx:M.x,kd:M.kd,stage:M.s}),start:d=>{if(d){M.q=d.q;M.x=d.vx;M.kd=d.kd;M.s=d.stage}M.t=0;M.run=false;g.clear();M.key='';lim();step(0)}};
}

/* ---- 6. 池のまわり ---- */
{
// [1周, 出会うまで, 追いつくまで]
const Q=[[1800,10,30],[2400,10,40],[3000,12,60]],M={q:0,x:100,y:80,d:0,t:0,run:false,rec:[null,null],s:0,key:''},CX=176,CY=160,RX=128,RY=98;
const end=()=>{const w=M.d?Math.abs(M.x-M.y):M.x+M.y;return w?Q[M.q][0]/w:Infinity},cap=()=>Math.min(end(),120);
pics('rzhq',Q.map(q=>`1周<br>${q[0]}m`),i=>{M.q=i;clr();M.s=0});const clr=()=>{M.t=0;M.run=false;M.rec=[null,null]};
const step=dt=>{const[N,ta,tb]=Q[M.q],{x,y,d}=M,e=end(),c=cap();if(M.run){M.t+=dt*(calm?c:c/6);if(M.t>=c){M.t=c;M.run=false;const r=[...M.rec];r[d]=isFinite(e)?e:-1;M.rec=r}}
 const k=[M.q,x,y,d,M.t.toFixed(3),M.t%1===0,M.run,M.s,M.rec].join();if(k===M.key)return;M.key=k;const t=M.t,A=x*t,B=y*t,met=t>0&&t===e,want=[ta,tb],fin=M.rec.map((v,i)=>v!==null&&Math.abs(v-want[i])<1e-9);let o=card();
 o+=`<ellipse cx="${CX}" cy="${CY}" rx="${RX+16}" ry="${RY+16}" fill="#d9c9a6"/><ellipse cx="${CX}" cy="${CY}" rx="${RX-14}" ry="${RY-14}" fill="#9ed2ee" stroke="#6fb0d3" stroke-width="3"/>`+tx(CX,CY+7,`1周 ${N}m`,INK,18);
 const pt=m=>{const a=Math.PI/2-m/N*2*Math.PI;return[CX+RX*Math.cos(a),CY+RY*Math.sin(a)]},arc=(m,c,off)=>{const n=Math.min(Math.abs(m),N),L=[];for(let i=0;i<=40;i++){const[u,v]=pt(Math.sign(m)*n*i/40);L.push(f1(u+(CX-u)*off)+' '+f1(v+(CY-v)*off))}return n<1?'':`<path d="M${L.join('L')}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`};
 o+=arc(A,XC,d?-.05:0)+arc(d?B:-B,YC,d?.06:0);const[s1,s2]=pt(0);o+=ln(s1,s2-18,s1,s2+22,INK,3)+tx(s1,s2-40,'スタート',INK,15);
 const who=(m,c,n,k)=>{const[u,v]=pt(m),X=u+(u-CX)*k,Y=v+(v-CY)*k;return`<circle cx="${f1(X)}" cy="${f1(Y)}" r="17" fill="${c}" stroke="#fff" stroke-width="3"/>`+tw(X,Y+6,n,18)};o+=who(d?B:-B,YC,'弟',-.13)+who(A,XC,'兄',.13);
 // 右：結果
 o+=tx(476,44,`${d&&!met?'':''}${+t.toFixed(t===c&&c%1?1:0)}分`,met?GR:INK,34);const row=(i,yy,n)=>{const v=M.rec[i];o+=box(344,yy,262,66,'#fff',fin[i]?GR:i===d?INK:LN,12)+tx(358,yy+26,n,INK,16,'start')+tx(358,yy+52,`めざす ${want[i]}分`,RE,17,'start')+tx(592,yy+(v!==null&&v<0?52:42),v===null?'？':v<0?'会わない':(v%1?'約':'')+ +v.toFixed(1)+'分',fin[i]?GR:INK,v<0&&v!==null?17:22,'end')};row(0,66,'反対向き：出会うまで');row(1,146,'同じ向き：追いつくまで');if(fin[0]&&fin[1])o+=ok(476,250,'両方合った');
 // 下：進んだ道のりの棒
 const X0=66,mx=Math.max(N*1.25,Math.max(d?Math.max(x,y)*(isFinite(e)?Math.min(e,120):120):N,0)),z=524/mx;o+=tx(12,322,'兄',XC,20,'start');
 if(d){const lo=Math.min(A,B);o+=tx(12,372,'弟',YC,20,'start')+box(X0,302,A*z,28,XC,'none',3)+box(X0,352,B*z,28,YC,'none',3)+(A!==B?span(X0+lo*z,X0+Math.max(A,B)*z,405,met?GR:SB,''):'')+(t&&A!==B?tx(X0+lo*z+(Math.abs(A-B)*z)/2,434,met?`差が1周 ${N}m`:'差',met?GR:SB,17,'middle').replace(/x="([\d.]+)"/,(_,v)=>`x="${clamp(+v,80,530)}"`):'')}
 else o+=tx(12,372,'弟',YC,20,'start')+box(X0,302,A*z,28,XC,'none',3)+box(X0+N*z-B*z,352,B*z,28,YC,'none',3)+span(X0,X0+N*z,410,met?GR:SB,'')+tx(X0+N*z/2,436,`1周 ${N}m`,met?GR:SB,17)+(met?ln(X0+A*z,292,X0+A*z,392,GR,4,dh):'');
 $('rzh1').innerHTML=o;$('rzhxo').textContent=x+'m';$('rzhyo').textContent=y+'m';sel('rzhq',3,M.q);press($('rzhd0'),!d);press($('rzhd1'),!!d);$('rzhpl').textContent=M.run?'止める':t>=c?'もう一度':'出発する';
 put('rzhp',`1周${N}mの池を、兄と弟が同時に出発します。反対向きなら${ta}分で出会い、同じ向きなら${tb}分で兄が弟に追いつきます。2人の速さは？`);
 const su=N/ta,di=N/tb,X=(su+di)/2,L=[sm('反対')+C(`${E(ta,ta)}＝${N}`),sm('同じ')+C(`${E(tb,-tb)}＝${N}`),sm(`①÷${ta}`)+C(`x＋y＝${su}`),sm(`②÷${tb}`)+C(`x−y＝${di}`),sm('たす')+C(`2x＝${su+di}`),C(`x＝${X}、y＝${su-X}`)];M.n=4;lines('rzheq',L,M.s+1);golab('rzhgo',M.s,4);
 stk('rzhsay',['向きを選んで出発しよう。「めざす」時間に合うように、2人の速さを変えます。','2人が進んだ道のりを<b>たすと、ちょうど1周</b>になったときに出会います。',x===y?'同じ速さなので、いつまでも追いつきません。':`${x>y?'兄が弟':'弟が兄'}より<b>ちょうど1周多く</b>進んだときに追いつきます。差が1周です。`,`兄は分速${x}m、弟は分速${y}m。出会う時間も、追いつく時間も合いました。`],fin[0]&&fin[1]?3:t>=c?(d?2:1):0)};
inp('rzhx',v=>{if(v!==M.x){M.x=v;clr()}});inp('rzhy',v=>{if(v!==M.y){M.y=v;clr()}});for(const i of[0,1])$('rzhd'+i).onclick=()=>{M.d=i;M.t=0;M.run=false};$('rzhpl').onclick=()=>{if(!M.run&&M.t>=cap())M.t=0;M.run=!M.run};$('rzhgo').onclick=()=>M.s=M.s<4?M.s+1:0;animate($('rzh1'),step);
parts.pondlap={get:()=>({q:M.q,vx:M.x,vy:M.y,dir:M.d,stage:M.s}),start:d=>{if(d){M.q=d.q;M.x=d.vx;M.y=d.vy;M.d=d.dir;M.s=d.stage}clr();M.key='';setv('rzhx',M.x,1);setv('rzhy',M.y,1);step(0)}};
}

/* ---- 7. 列車とトンネル ---- */
{
// [鉄橋, 秒, トンネル, 秒, 列車の長さ, 秒速]
const Q=[[900,50,1500,70,100,20],[840,40,1660,60,160,25],[700,30,1400,40,200,30]],M={q:0,d:0,t:0,run:false,done:[0,0],s:0,key:''};let hold=false;$('rzi1').innerHTML='<g></g>'+grab('rzih',130,70);
const X0=[165,150],LW=[270,390],TL=110,end=()=>Q[M.q][M.d?3:1],hx=t=>M.d?X0[1]+TL+(LW[1]-TL)*t/end():X0[0]+(LW[0]+TL)*t/end();
pics('rziq',Q.map((q,i)=>'問題'+(i+1)),i=>{M.q=i;zero();M.done=[0,0];M.s=0});const zero=()=>{M.t=0;M.run=false;$('rzix').max=end();setv('rzix',0,1)};
const train=(x,y,o=1)=>{const l=x-TL;return`<g opacity="${o}"><path d="M${f1(l+4)} ${y-38}H${f1(x-24)}Q${f1(x-4)} ${y-36} ${f1(x)} ${y-10}V${y-8}H${f1(l)}V${y-34}Q${f1(l)} ${y-38} ${f1(l+4)} ${y-38}Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${f1(l+1.5)} ${y-17}H${f1(x-2)}V${y-10}H${f1(l+1.5)}Z" fill="${XC}"/>${[0,1,2,3].map(i=>`<rect x="${f1(l+9+i*18)}" y="${y-32}" width="12" height="11" rx="2" fill="#8fc6e6" stroke="${INK}" stroke-width="1.5"/>`).join('')}<path d="M${f1(x-24)} ${y-32}Q${f1(x-10)} ${y-31} ${f1(x-6)} ${y-21}H${f1(x-24)}Z" fill="#8fc6e6" stroke="${INK}" stroke-width="1.5"/>${[16,34,76,94].map(i=>`<circle cx="${f1(l+i)}" cy="${y-5}" r="5" fill="${INK}"/>`).join('')}</g>`};
const step=dt=>{const e=end(),q=Q[M.q],d=M.d;if(M.run){M.t+=dt*(calm?e:e/5);if(M.t>=e){M.t=e;M.run=false}}if(M.t>=e&&!M.done[d]){const v=[...M.done];v[d]=1;M.done=v}const k=[M.q,d,M.t.toFixed(3),M.t%1===0,M.run,M.done,M.s].join();if(k===M.key)return;M.key=k;
 const t=M.t,x=hx(t),h0=hx(0),fin=t>=e,Y=190,a=X0[d],b=a+LW[d],len=q[d?2:0];let o=card();o+=box(0,0,620,Y-0,'#e3f2fa','none',0).replace('rx="0"','rx="18"');
 if(!d){// 鉄橋と川
  o+=`<path d="M0 ${Y+4}H${a}L${a+26} 262H${b-26}L${b} ${Y+4}H620V262H0Z" fill="#a9c98a"/><path d="M${a+20} 246H${b-20}L${b-26} 262H${a+26}Z" fill="#7fc0e4"/>`+ln(0,Y+2,620,Y+2,SB,5);const n=6,w=LW[0]/n;let tr='';for(let i=0;i<n;i++)tr+=`M${a+i*w} ${Y+2}L${a+(i+.5)*w} ${Y-62}L${a+(i+1)*w} ${Y+2}`;o+=train(x,Y)+`<path d="${tr}M${a+w/2} ${Y-62}H${b-w/2}" fill="none" stroke="#c2503a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".75"/>`+ln(a,Y+4,b,Y+4,'#a33d2a',8)+[a+LW[0]/3,b-LW[0]/3].map(u=>box(u-8,Y+8,16,54,'#b9c4ca',INK,2)).join('')}
 else{o+=`<path d="M0 ${Y+4}H620V262H0Z" fill="#a9c98a"/>`+ln(0,Y+2,620,Y+2,SB,5);o+=train(x,Y)+`<path d="M${a} ${Y+2}V${Y-52}Q${a+60} 74 ${a+150} 62Q${b-90} 44 ${b-50} 96L${b} ${Y-52}V${Y+2}Z" fill="#7fa868" stroke="#5c8248" stroke-width="3" opacity=".72"/><path d="M${a} ${Y+2}V${Y-50}H${a+10}V${Y+2}ZM${b} ${Y+2}V${Y-50}H${b-10}V${Y+2}Z" fill="#8f979c" stroke="${INK}" stroke-width="2.5"/>`}
 o+=tx(310,36,`${Math.round(t)}秒`,fin?GR:INK,30);
 // 先頭の動いた道のり
 for(const u of[h0,x])o+=ln(u,Y+8,u,306,RE,3,ds);o+=span(h0,x,306,RE,'')+tx(clamp((h0+x)/2,110,510),296,x-h0>185?'先頭が進んだ道のり':'',RE,17);
 // くらべる棒
 const by=338;o+=box(a,by,LW[d],28,d?'#8f979c':'#c2503a','none',3)+tw(a+LW[d]/2,by+20,`${d?'トンネル':'鉄橋'} ${len}m`,16);if(d)o+=box(a,by+42,TL,28,XC,'none',3)+tw(a+TL/2,by+62,'列車 xm',15)+(fin?span(a+TL,b,by+56,GR,''):'')+(fin?tx((a+TL+b)/2,by+92,S(`${len}−x`)+' (m)',GR,20):'');else o+=box(a+LW[0],by,TL,28,XC,'none',3)+tw(a+LW[0]+TL/2,by+20,'列車 xm',15)+(fin?span(a,a+LW[0]+TL,by+50,GR,'')+tx(a+(LW[0]+TL)/2,by+82,S(`${len}＋x`)+' (m)',GR,20):'');
 $('rzi1').firstChild.innerHTML=o;at('rzih',x-TL/2,Y-20);$('rzixo').textContent=Math.round(t)+'秒';setv('rzix',t,1);sel('rziq',3,M.q);press($('rzid0'),!d);press($('rzid1'),!!d);$('rzipl').textContent=M.run?'止める':fin?'最初から':'走らせる';
 put('rzip',`${q[0]}mの鉄橋を、わたり始めてからわたり終わるまでに${q[1]}秒。${q[2]}mのトンネルに、全部かくれていたのは${q[3]}秒。列車の長さと速さは？`);
 const all=M.done[0]&&M.done[1],[A,t1,B,t2,l,v]=q,G=['　','　','　','　','　'],L=[M.done[0]?sm('鉄橋')+C(`${t1}y＝${A}＋x`):sm('鉄橋')+'？',M.done[1]?sm('トンネル')+C(`${t2}y＝${B}−x`):sm('トンネル')+'？',...(all?[sm('たす')+C(`${t1+t2}y＝${A+B}`),C(`y＝${v}`),sm('①に入れる')+C(`x＝${t1*v}−${A}＝${l}`)]:['　','　','　'])];lines('rzieq',L,all?M.s+1:1);$('rzigo').disabled=!all;golab('rzigo',M.s,3);
 stk('rzisay',[C('列車の長さを x m、速さを秒速 y m とします。')+(d?'トンネルに全部かくれた時から、先頭が出る時までを見よう。':'先頭が鉄橋に入る時から、最後の車両が出る時までを見よう。'),C(`わたり終わるまでに、先頭は<b>鉄橋＋列車</b>の長さを進みます。だから ${t1}y＝${A}＋x です。`),C(`かくれている間に先頭が進むのは、<b>トンネル−列車</b>の長さです。だから ${t2}y＝${B}−x です。`)],fin?1+d:0)};
inp('rzix',v=>{M.run=false;if(!hold)M.t=v},v=>{hold=v!==null;if(hold){M.run=false;M.t=v}});dragOn('rzi1','rzih',p=>{const e=end(),s=(hx(e)-hx(0))/e;M.t=clamp(M.g0+(p.x-M.px)/s,0,e);if(e-M.t<e*.01)M.t=e},p=>{M.run=false;M.g0=M.t;M.px=p.x},()=>{M.t=Math.round(M.t)});
$('rzipl').onclick=()=>{if(!M.run&&M.t>=end())M.t=0;M.run=!M.run};for(const i of[0,1])$('rzid'+i).onclick=()=>{M.d=i;zero()};$('rzigo').onclick=()=>M.s=M.s<3?M.s+1:0;animate($('rzi1'),step);
parts.traintun={get:()=>({q:M.q,dir:M.d,val:Math.round(M.t),done:[...M.done],stage:M.s}),start:d=>{if(d){M.q=d.q;M.d=d.dir;M.t=d.val;M.done=[...d.done];M.s=d.stage}M.run=false;hold=false;M.key='';$('rzix').max=end();setv('rzix',M.t,1);step(0)}};
}

}
