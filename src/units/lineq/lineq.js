// 数学：一次方程式（中1）
{
// 正の項は赤、負の項は青（「正負の数」と同じ）。x は紫、数はオレンジ、答えは緑
const PC='#cf2438',NC='#1f6fd0',XC='#7433c9',OR='#e0782a',GR='#1f8a4c',GY='#8a9aa3',SB='#55697a',f1=v=>v.toFixed(1),col=v=>v>0?PC:v<0?NC:SB;
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const box=(x,y,w,h,f,s='none',r=8,e='')=>w<.5||h<.5?'':`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3" ${e}/>`;
const card=()=>'<rect width="620" height="450" rx="18" fill="#f3f8fa"/>',hit=(h,r=32)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
// つかむ所（左右に動かす印つき）
const knob=(x,y,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="19" fill="#fff" stroke="${c}" stroke-width="5"/><path d="M${f1(x-5)} ${f1(y-6)}l-6 6l6 6M${f1(x+5)} ${f1(y-6)}l6 6l-6 6" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
// 数と項の書き方。mn：正の数は＋を省く　tm：項（first なら先頭なので＋を省く）　side：項の一覧を式にする
const mn=v=>v<0?'−'+-v:''+v;
const tm=(v,x,first,sp='')=>(v<0?'−'+(first?'':sp):first?'':'＋'+sp)+(x&&Math.abs(v)===1?'x':Math.abs(v)+(x?'x':''));
const side=L=>L.length?L.map((t,i)=>(i?' ':'')+tm(t[0],t[1],!i,' ')).join(''):'0';
const stk=(id,L,k)=>put(id,`<span class="hest">${L.map((t,i)=>`<span${i===k?'':' class="heh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// 解き方を1行ずつ出す（まだの行も場所をとっておく）
const lines=(id,L,n)=>put(id,L.map((e,i)=>`<span${i<=n?'':' class="heh" aria-hidden="true"'}>${e}</span>`).join(''));
const golab=(id,s,n)=>$(id).textContent=s<n?'1行ずつ解く':'解き方をかくす';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=L=>L[rnd(0,L.length-1)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const ok=(x,y,s,c=GR)=>`<rect x="${f1(x-s.length*11-16)}" y="${f1(y-25)}" width="${s.length*22+32}" height="36" rx="18" fill="${c}"/><text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:900">${s}</text>`;

/* ---- 1. 方程式と解 ---- */
{
const Q=[[3,2,1,8],[2,1,1,5],[2,6,4,2]],S=20,X0=66,M={q:0,x:0,seen:[0],key:''},g=glide();$('hea1').innerHTML='<g></g>'+hit('heah');
$('heaq').innerHTML=Q.map((q,i)=>`<button id="heaq${i}" style="white-space:nowrap;padding-inline:2px;font-size:clamp(13px,3.6vw,16px)">${side([[q[0],1],[q[1],0]]).replace(/ /g,'')}＝${side([[q[2],1],[q[3],0]]).replace(/ /g,'')}</button>`).join('');
const see=v=>{M.x=v;if(!M.seen.includes(v))M.seen=[...M.seen,v]};
const step=dt=>{const gk=g.step({x:M.x},dt),k=[gk,M.q,M.x,M.seen].join();if(k===M.key)return;M.key=k;const[a,b,c,d]=Q[M.q],v=g.V.x,L=a*M.x+b,R=c*M.x+d,eq=L===R;
 let o=card()+tx(310,48,`${side([[a,1],[b,0]])} ＝ ${side([[c,1],[d,0]])}`,INK,32);
 // 棒：x のかたまりを個数分ならべて、その後ろに数をならべる
 const bar=(y,n,m)=>{let s='';for(let i=0;i<n;i++)s+=box(X0+i*v*S+1.5,y,v*S-3,38,XC)+(v>.9?`<text x="${f1(X0+(i+.5)*v*S)}" y="${y+26}" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:900">x</text>`:'');for(let j=0;j<m;j++)s+=box(X0+n*v*S+j*S+1.5,y,S-3,38,OR,'none',5);return s};
 const ex=(n,m)=>`${n>1?n+'×':''}${M.x}＋${m}`;
 if(v>.05)o+=ln(X0+v*S,100,X0+v*S,238,XC,3,ds);
 if(eq)o+=ln(X0+(a*v+b)*S+3,96,X0+(a*v+b)*S+3,240,GR,4);
 o+=tx(24,128,'左辺',INK,17,'start').replace('x="24.0"','x="14"')+tx(14,226,'右辺',INK,17,'start')+bar(102,a,b)+bar(200,c,d)+tx(X0,92,`${ex(a,b)} ＝ ${L}`,eq?GR:INK,20,'start')+tx(X0,262,`${ex(c,d)} ＝ ${R}`,eq?GR:INK,20,'start')+knob(X0+v*S,170,XC);
 // 代入した結果の表
 const TX=i=>118+i*70,on=i=>M.seen.includes(i);o+=box(20,284,580,142,'#fff','#b9cbd5',12);
 for(let i=0;i<7;i++){const l=a*i+b,r=c*i+d;if(i===M.x)o+=box(TX(i)-31,289,62,132,l===r?'#d3f0dd':'#e3f3fb','none',8)}
 o+=ln(20,331,600,331,'#b9cbd5',2)+ln(83,284,83,426,'#b9cbd5',2)+tx(51,315,'x',XC,22)+tx(51,362,'左辺',INK,17)+tx(51,407,'右辺',INK,17);
 for(let i=0;i<7;i++){const l=a*i+b,r=c*i+d,cc=l===r?GR:INK;o+=tx(TX(i),315,i,XC,22)+(on(i)?tx(TX(i),362,l,cc,22)+tx(TX(i),407,r,cc,22):'')}
 $('hea1').firstChild.innerHTML=o;at('heah',X0+v*S,170);$('heaxo').textContent=M.x;setv('heax',M.x);Q.forEach((_,i)=>press($('heaq'+i),i===M.q));
 stk('heasay',[`x＝${M.x} のとき、左辺は<b>${L}</b>、右辺は<b>${R}</b>。等しくないので、${M.x} はこの方程式の解ではありません。`,`x＝${M.x} のとき、左辺も右辺も<b>${L}</b>。等式が成り立つので、<b>x＝${M.x} がこの方程式の解</b>です。x の値によって成り立ったり成り立たなかったりする等式を<b>方程式</b>といいます。`],eq?1:0)};
inp('heax',see,g.live('x'));Q.forEach((_,i)=>$('heaq'+i).onclick=()=>{M.q=i;M.x=0;M.seen=[0];setv('heax',0,1)});
dragOn('hea1','heah',p=>{const v=clamp((p.x-X0)/S,0,6);g.hold('x',v);if(Math.round(v)!==M.x)see(Math.round(v));setv('heax',v,1)},null,()=>{g.free('x');setv('heax',M.x,1)});
animate($('hea1'),step);
parts.eqsol={get:()=>({q:M.q,val:M.x,seen:[...M.seen]}),start:d=>{if(d){M.q=d.q;M.x=d.val;M.seen=[...d.seen]}g.clear();M.key='';setv('heax',M.x,1);step(0)}};
}

/* ---- 2. 等式の性質 ---- */
{
// [左の x, 左のおもり, 右の x, 右のおもり, x の重さ]
const Q=[[1,3,0,8,5],[3,0,0,12,4],[.5,0,0,3,6],[3,2,1,8,3]],M={q:0,s:[1,3,0,8],h:[],an:0,key:'',f:null},P={},CX=[150,470],U=28,B=46;$('heb1').innerHTML='<g></g>'+[0,1].map(j=>`<rect id="hebz${j}" x="${CX[j]-125}" width="250" height="190" fill="transparent" class="grab"/>`).join('');
const ex=(x,n)=>(x===.5?'½x':x?tm(x,1,1):'')+(n?(x?' ＋ ':'')+n:x?'':'0'),df=()=>{const s=M.s,w=Q[M.q][4];return s[0]*w+s[1]-s[2]*w-s[3]};
$('hebq').innerHTML=Q.map((q,i)=>`<button id="hebq${i}">${(ex(q[0],q[1])+'＝'+ex(q[2],q[3])).replace(/ /g,'')}</button>`).join('');
const go=n=>{M.h=[...M.h,M.s];M.s=n},can={m:()=>M.s[1]>0&&M.s[3]>0,x:()=>M.s[0]>=1&&M.s[2]>=1,p:()=>M.s[1]<12&&M.s[3]<12};
// わる数。両側がちょうど分けられるときだけ。x が半分の袋のときは 2倍
const dv=()=>{const[a,b,c,d]=M.s;if(a===.5)return b*2<=12&&d*2<=12?-2:0;const n=[a,b,c,d].reduce((p,q)=>gcd(p,q),0);return n>1&&a+c>0?n:0};
const won=()=>!df()&&M.s[0]===1&&!M.s[1]&&!M.s[2];
const step=dt=>{if(M.f&&!M.f.on){M.f.o=calm?0:ease(M.f.o,0,dt,9);M.f.y-=dt*150;if(M.f.o<.04)M.f=null}const D=df();M.an=calm?clamp(D*7,-34,34):ease(M.an,clamp(D*7,-34,34),dt,5);
 const pos=[];let mv='';for(const j of[0,1]){const x=M.s[j*2],n=M.s[j*2+1],nb=Math.ceil(x),w=nb*B+Math.min(4,n)*U,l=CX[j]-w/2;
  for(let i=0;i<3;i++)pos.push([j,'x',i,l+(i+.5)*B,-25,i<nb]);for(let i=0;i<12;i++)pos.push([j,'n',i,l+nb*B+(i%4+.5)*U,-15-Math.floor(i/4)*U,i<n])}
 for(const q of pos){const id=q.slice(0,3).join(''),e=P[id]??=[q[3],q[4],+q[5]];if(calm){e[0]=q[3];e[1]=q[4];e[2]=+q[5]}else{if(q[5]&&e[2]<.05){e[0]=q[3];e[1]=q[4]}if(q[5]){e[0]=ease(e[0],q[3],dt,9);e[1]=ease(e[1],q[4],dt,9)}e[2]=ease(e[2],+q[5],dt,7)}q.push(e);mv+=e.map(v=>v.toFixed(2)).join()}
 const k=[M.an.toFixed(2),M.an%1===0,M.s,M.q,M.h.length,mv,M.f&&[M.f.x,M.f.y,M.f.o].map(v=>v.toFixed(2))].join();if(k===M.key)return;M.key=k;const w=won(),PY=[300+M.an,300-M.an];
 let o=card()+tx(280,56,ex(M.s[0],M.s[1]),w?GR:INK,34,'end')+tx(340,56,ex(M.s[2],M.s[3]),w?GR:INK,34,'start')+tx(310,56,D>0?'＞':D<0?'＜':'＝',D?OR:w?GR:INK,34).replace('x="310.0"','x="310"');
 o+=`<path d="M310 338L352 414H268Z" fill="#c4d2da"/>`+ln(230,416,390,416,GY,8)+ln(CX[0],PY[0]+46,CX[1],PY[1]+46,INK,9)+`<circle cx="310" cy="346" r="11" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
 for(const j of[0,1])o+=ln(CX[j],PY[j]+4,CX[j],PY[j]+46,INK,7)+ln(CX[j]-104,PY[j]+3,CX[j]+104,PY[j]+3,INK,8);
 const thing=(t,x,y,hf,op)=>`<g opacity="${op.toFixed(2)}">`+(t==='x'?(hf?`<path d="M${f1(x)} ${f1(y-14)}H${f1(x-10)}Q${f1(x-24)} ${f1(y+6)} ${f1(x-18)} ${f1(y+24)}H${f1(x)}Z" fill="${XC}"/>`+tx(x+20,y+8,'½x',XC,20):`<path d="M${f1(x-10)} ${f1(y-14)}Q${f1(x-25)} ${f1(y+6)} ${f1(x-18)} ${f1(y+24)}H${f1(x+18)}Q${f1(x+25)} ${f1(y+6)} ${f1(x+10)} ${f1(y-14)}Z" fill="${XC}"/><path d="M${f1(x-9)} ${f1(y-15)}h18l5 -8h-28Z" fill="${XC}"/><text x="${f1(x)}" y="${f1(y+16)}" text-anchor="middle" style="fill:#fff;font-size:24px;font-weight:900">x</text>`):`<rect x="${f1(x-12)}" y="${f1(y-12)}" width="24" height="24" rx="6" fill="${OR}"/><text x="${f1(x)}" y="${f1(y+6)}" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">1</text>`)+'</g>';
 for(const[j,t,i,,,,e]of pos)if(e[2]>.03)o+=thing(t,e[0],PY[j]+e[1]-(1-e[2])*70,M.s[j*2]===.5&&t==='x',e[2]);
 if(M.f)o+=thing(M.f.t,M.f.x,M.f.y,M.f.hf,M.f.o);for(const j of[0,1])$('hebz'+j).setAttribute('y',f1(PY[j]-168));
 if(w)o+=ok(310,112,'解けた');$('heb1').firstChild.innerHTML=o;
 const n=dv();$('hebm').disabled=!can.m();$('hebx').disabled=!can.x();$('hebp').disabled=!can.p();$('hebd').disabled=!n;$('hebd').textContent=n<0||M.s[0]===.5?'2倍にする':n>1?`${n}等分する`:'等分する';$('hebu').disabled=!M.h.length;Q.forEach((_,i)=>press($('hebq'+i),i===M.q));
 stk('hebsay',['等式の両辺に<b>同じ数をたしても、ひいても、かけても、わっても</b>、等式は成り立ちます。これを使って、片方を x 1つだけにしよう。',`${D<0?'左':'右'}が軽くなって、かたむきました。片側だけを変えると<b>つり合いません</b>。${D<0?'右':'左'}からも同じ重さを取るか、1つ前に戻そう。`,`x 1つと、おもり${M.s[3]}つがつり合いました。だから<b>x＝${M.s[3]}</b> です。`],D?1:w?2:0)};
// さわった物をすぐ1つ取る（連打できる）。そのまま動かすと指についてきて、皿の上で放すと元に戻る
const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform($('heb1').getScreenCTM().inverse());let last=null;
const over=(j,p)=>Math.abs(p.x-CX[j])<118&&p.y>PY0(j)-150&&p.y<PY0(j)+24,PY0=j=>300+(j?-M.an:M.an),undo=()=>{if(M.h.length){M.s=M.h.at(-1);M.h=M.h.slice(0,-1)}};
const drop=back=>{const f=M.f;if(!f?.on)return;f.on=false;if(back){undo();M.f=null}};
$('heb1').addEventListener('pointerdown',e=>{const j=['hebz0','hebz1'].indexOf(e.target.id);if(j<0)return;e.preventDefault();drop();const p=pt(e),T=e.timeStamp,quick=last&&last.j===j&&T-last.T<700;let b=null,bd=1e9;
 for(const t of['x','n'])if(!quick||t===last.t)for(let i=0;i<(t==='x'?Math.ceil(M.s[j*2]):M.s[j*2+1]);i++){const q=P[j+t+i];if(!q)continue;const d=Math.hypot(q[0]-p.x,PY0(j)+q[1]-p.y);if(d<bd){bd=d;b=[t,q[0],PY0(j)+q[1]]}}
 if(quick&&!b){last.T=T;return}if(!b)return;const t=b[0],n=[...M.s],k=j*2+(t==='n'?1:0),hf=n[k]===.5;n[k]=Math.max(0,n[k]-1);if(!n.some(v=>v))return;
 last={j,t,T};P[j+t+Math.ceil(n[k])][2]=0;go(n);M.f={on:true,id:e.pointerId,j,t,hf,x:b[1],y:b[2],dx:b[1]-p.x,dy:b[2]-p.y,x0:p.x,y0:p.y,o:1,mv:false};$('heb1').setPointerCapture(e.pointerId)});
$('heb1').addEventListener('pointermove',e=>{const f=M.f;if(!f?.on||f.id!==e.pointerId)return;const p=pt(e);if(Math.hypot(p.x-f.x0,p.y-f.y0)>14)f.mv=true;if(f.mv){f.x=p.x+f.dx;f.y=p.y+f.dy}});
$('heb1').addEventListener('pointerup',e=>{const f=M.f;if(f?.on&&f.id===e.pointerId)drop(f.mv&&over(f.j,pt(e)))});$('heb1').addEventListener('pointercancel',e=>{if(M.f?.id===e.pointerId)drop(true)});
// 押しつづけると、くり返す
const rep=(id,fn)=>{const b=$(id);let t=0,did=false;const stop=()=>clearTimeout(t);b.onclick=()=>{if(did)did=false;else fn()};b.addEventListener('pointerdown',()=>{did=false;stop();const go2=()=>{if(b.disabled)return;did=true;fn();t=setTimeout(go2,170)};t=setTimeout(go2,450)});for(const n of['pointerup','pointercancel'])addEventListener(n,stop);b.oncontextmenu=e=>e.preventDefault()};
const both=f=>()=>go(f(M.s));
for(const[id,q,f]of[['hebm','m',([a,b,c,d])=>[a,b-1,c,d-1]],['hebp','p',([a,b,c,d])=>[a,b+1,c,d+1]],['hebx','x',([a,b,c,d])=>[a-1,b,c-1,d]]])rep(id,()=>{if(can[q]())both(f)()});$('hebd').onclick=()=>{const n=dv();if(n)go(M.s.map(v=>n<0?v*2:v/n))};
rep('hebu',undo);Q.forEach((q,i)=>$('hebq'+i).onclick=()=>{M.q=i;M.s=q.slice(0,4);M.h=[];M.f=null});
animate($('heb1'),step);
parts.eqbal={get:()=>({q:M.q,now:[...M.s],hist:M.h.map(v=>[...v])}),start:d=>{if(d){M.q=d.q;M.s=[...d.now];M.h=d.hist.map(v=>[...v])}M.f=null;for(const k in P)delete P[k];M.an=clamp(df()*7,-34,34);M.key='';step(0)}};
}

/* ---- 3. 移項 ---- */
{
// 項は [もとの値, x の項か, もとの辺]
const Q=[[[1,1,0],[3,0,0],[8,0,1]],[[1,1,0],[-4,0,0],[6,0,1]],[[4,1,0],[1,1,1],[9,0,1]],[[5,1,0],[-3,0,0],[2,1,1],[9,0,1]]];
const M={q:0,T:[],n:0,last:null,why:false,dr:-1,px:0,py:0,key:''},P=[],Y=128;
const eqs=T=>[0,1].map(j=>T.filter(t=>t.s===j).sort((a,b)=>a.o-b.o).map(t=>[t.s===t.h?t.v:-t.v,t.x,t.i]));
const init=()=>{M.T=Q[M.q].map(([v,x,h],i)=>({v,x,h,s:h,o:i,i}));M.n=0;M.last=null;M.dr=-1;P.length=0};init();
$('hec1').innerHTML='<g></g>'+[0,1,2,3].map(i=>`<rect id="heth${i}" rx="14" fill="transparent" class="grab"/>`).join('');
$('hecq').innerHTML=Q.map((_,i)=>{M.q=i;init();const[a,b]=eqs(M.T);return`<button id="hecq${i}">${(side(a)+'＝'+side(b)).replace(/ /g,'')}</button>`}).join('');M.q=0;init();
const flip=(i,s)=>{const t=M.T[i];if(t.s===s)return;M.last={i,b:eqs(M.T),from:t.s};t.s=s;t.o=s===t.h?i:10+M.n;M.n++};
const span=(L,hi)=>L.length?L.map((t,i)=>`<tspan${hi(t)?` style="fill:${OR}"`:''}>${(i?' ':'')+tm(t[0],t[1],!i,' ')}</tspan>`).join(''):'0';
const row=(y,A,B,hi=()=>0,c=INK,z=25)=>tx(290,y,span(A,hi),c,z,'end').replace(/ </g,' <')+tx(310,y,'＝',c,z)+tx(330,y,span(B,hi),c,z,'start');
const step=dt=>{const E=eqs(M.T),W=[0,1].map(j=>Math.min(112,258/Math.max(1,E[j].length)-8)),goal=[];
 for(const j of[0,1])E[j].forEach((t,m)=>{const w=W[j]+8,n=E[j].length;goal[t[2]]=[j?346+(m+.5)*w:274-(n-m-.5)*w,Y,W[j],+(M.T[t[2]].s!==M.T[t[2]].h),m]});
 M.T.forEach((t,i)=>{const G=goal[i],e=P[i]??=G.slice(0,4),D=M.dr===i;[D?M.px:G[0],D?M.py:G[1],G[2],G[3]].forEach((v,j)=>e[j]=calm?v:ease(e[j],v,dt,D&&j<2?30:10))});
 const k=[P.map(e=>e.map(v=>v.toFixed(2))),M.q,M.why,M.dr,M.n].join('|');if(k===M.key)return;M.key=k;
 const good=M.dr<0&&M.T.every(t=>t.s===(t.x?0:1));
 let o=card()+box(14,54,274,138,M.dr>=0?'#e3f3fb':'#fff','#b9cbd5',16)+box(332,54,274,138,M.dr>=0?'#e3f3fb':'#fff','#b9cbd5',16)+tx(151,38,'左辺（x の項を集める）',SB,18)+tx(469,38,'右辺（数の項を集める）',SB,18)+tx(310,Y+13,'＝',INK,36);
 for(const j of[0,1])if(!E[j].length)o+=tx(j?469:151,Y+12,'0',GY,34);
 M.T.map((t,i)=>i).sort((a,b)=>(a===M.dr)-(b===M.dr)).forEach(i=>{const t=M.T[i],[x,y,w,f]=P[i],v=f<.5?t.v:-t.v,sc=Math.max(.04,Math.abs(Math.cos(Math.PI*f))),first=goal[i][4]===0&&M.dr!==i,z=Math.min(33,w*.36),c=col(v);
  o+=`<g transform="translate(${f1(x)} ${f1(y)}) scale(${sc.toFixed(3)} 1)"><rect x="${f1(-w/2)}" y="-42" width="${f1(w)}" height="84" rx="14" fill="${v>0?'#fce3e6':'#dcebfb'}" stroke="${c}" stroke-width="${M.dr===i?5:3.5}"/><text y="${f1(z*.36)}" text-anchor="middle" style="fill:${c};font-size:${f1(z)}px;font-weight:900">${tm(v,t.x,first)}</text></g>`});
 // 下の段：移項の前と後。理由を見るときは、両辺に同じことをした行を間にはさむ
 const q0=Q[M.q].map(([v,x,h],i)=>({v,x,h,s:h,o:i,i})),b=M.last?M.last.b:eqs(q0),L=M.last?.i,tag=(y,s)=>tx(20,y,s,SB,16,'start'),hi=t=>t[2]===L;
 if(!M.last)o+=tag(236,'もとの式')+row(262,...b)+tx(310,340,'カードをつまんで、＝をまたいでみよう',SB,20);
 else if(M.why){const t=M.T[L],nv=t.s===t.h?t.v:-t.v,op=[nv,t.x,'op'],A=[b[0].concat([op]),b[1].concat([op])],fr=M.last.from;
  o+=tag(232,'移項する前')+row(256,...b,hi)+tag(296,`両辺に ${tm(nv,t.x,0)} をつける`)+row(322,...A,t=>t[2]===L||t[2]==='op')+tx(310,358,`${fr?'右辺':'左辺'}の ${tm(-nv,t.x,0)} と ${tm(nv,t.x,0)} は、合わせて0になって消える`,SB,18)+tag(396,'移項した後')+row(424,...eqs(M.T),hi)}
 else o+=tag(236,'移項する前')+row(262,...b,hi)+`<path d="M310 286v28" stroke="${GY}" stroke-width="6"/><path d="M310 332l-13 -20h26Z" fill="${GY}"/>`+tag(350,'移項した後')+row(378,...eqs(M.T),hi);
 $('hec1').firstChild.innerHTML=o;for(let i=0;i<4;i++){const h=$('heth'+i),e=P[i],on=i<M.T.length;h.setAttribute('width',on?f1(e[2]):0);h.setAttribute('height',on?84:0);if(on){h.setAttribute('x',f1(e[0]-e[2]/2));h.setAttribute('y',f1(e[1]-42))}}
 $('hecw').textContent=M.why?'理由をかくす':'なぜ反転するのか、理由を見る';press($('hecw'),M.why);Q.forEach((_,i)=>press($('hecq'+i),i===M.q));
 const sum=(j,x)=>eqs(M.T)[j].filter(t=>t[1]===x).reduce((a,t)=>a+t[0],0);
 stk('hecsay',['カードが「＝」をまたぐと、くるっとひっくり返って<b>＋は−に、−は＋に</b>変わります。',M.last?`項を反対側の辺へ、<b>符号を変えて</b>動かすことを<b>移項</b>といいます。実は、両辺に ${tm(M.T[L].s===M.T[L].h?M.T[L].v:-M.T[L].v,M.T[L].x,0)} をつけて、片方を消したのと同じです。`:'',good?`左辺は x の項、右辺は数の項だけになりました。まとめると <b>${tm(sum(0,1),1,1)} ＝ ${mn(sum(1,0))}</b> です。`:''],good?2:M.last?1:0)};
for(let i=0;i<4;i++)dragOn('hec1','heth'+i,p=>{M.px=clamp(p.x,40,580);M.py=clamp(p.y,70,200);flip(i,M.px<310?0:1)},p=>{M.dr=i;M.px=P[i][0];M.py=P[i][1]},()=>{M.dr=-1});
$('hecw').onclick=()=>M.why=!M.why;Q.forEach((_,i)=>$('hecq'+i).onclick=()=>{M.q=i;init()});
animate($('hec1'),step);
parts.eqmove={get:()=>({q:M.q,why:M.why,T:structuredClone(M.T),n:M.n,last:structuredClone(M.last)}),start:d=>{if(d){M.q=d.q;M.why=d.why;M.T=structuredClone(d.T);M.n=d.n;M.last=structuredClone(d.last)}M.dr=-1;P.length=0;M.key='';step(0)}};
}

/* ---- 4. かっこ・小数・分数 ---- */
{
// 左辺 [xの係数, 数]、右辺 [xの係数, 数] を分数 [分子, 分母] で表す。最後は解
const D=[[[[3,10],[1,1],[1,10],[2,1]],5],[[[4,10],[-1,1],[2,10],[1,1]],10],[[[7,10],[2,1],[4,10],[5,1]],10]],F=[[[[1,2],[-1,1],[1,3],[1,1]],12],[[[3,4],[-2,1],[1,2],[1,1]],12],[[[1,2],[3,1],[1,5],[6,1]],10]],BR=[[2,4],[1,5],[3,2]];
const M={ty:0,k:3,m:1,fg:false,n:0,key:''},g=glide(),BX=[88,226,394,532],red=([n,d])=>{const q=gcd(n,d);return[n/q,d/q]};
// 分数・小数の項をかく
const num=(x,y,[n,d],isx,first,c,z=30)=>{const s=n<0?'−':first?'':'＋',a=Math.abs(n);if(d===1||M.ty===1){const v=+(a/d).toFixed(2);return tx(x,y+z*.36,(s?s+' ':'')+(isx&&v===1?'x':v+(isx?'x':'')),c,z)}
 const w=Math.max((''+a).length,(''+d).length)*z*.56+6,W=(s?z*1.05:0)+w+(isx?z*.6:0),l=x-W/2,m=l+(s?z*1.05:0)+w/2;return(s?tx(l+z*.45,y+z*.36,s,c,z):'')+tx(m,y-7,a,c,z*.86)+ln(m-w/2,y,m+w/2,y,c,3.5)+tx(m,y+z*.8,d,c,z*.86)+(isx?tx(m+w/2+z*.32,y+z*.36,'x',c,z):'')};
const step=dt=>{const gk=g.step({k:M.k,f:M.fg?1:0},dt),k=[gk,M.ty,M.k,M.m,M.fg,M.n].join();if(k===M.key)return;M.key=k;let o=card(),s=0,S=['','','','',''];
 if(!M.ty){const[p,sol]=BR[M.n],K=M.k,q=K*p+(K-1)*sol,H=g.V.k*30,WX=230,WP=70+p*18,X0=150,Y0=126,f=g.V.f,ph=H+(30-H)*f;
  o+=tx(310,58,`${K}(x ＋ ${p}) ＝ x ＋ ${q}`,INK,34)+box(X0,Y0,WX,H,'#e9dcfa',XC,4)+(f>.02?box(X0+WX,Y0,WP,H,'none',GY,4,'stroke-dasharray="6 7"'):'')+box(X0+WX,Y0,WP,ph,'#ffe2cc',OR,4)+tx(X0+WX/2,Y0-12,'x',XC,26)+tx(X0+WX+WP/2,Y0-12,p,OR,26)+tx(X0-26,Y0+H/2+9,K,INK,28);
  o+=tx(X0+WX/2,Y0+H/2+8,`${K}×x ＝ ${K}x`,XC,22)+tx(X0+WX+WP/2,Y0+(M.fg?22:H/2+8),M.fg?p:`${K}×${p}＝${K*p}`,'#b85410',M.fg?22:19);
  const pp=M.fg?p:K*p,xx=(q-pp)/(K-1);o+=tx(310,340,`${K}x ＋ ${pp} ＝ x ＋ ${q}`,M.fg?PC:INK,32)+(M.fg?tx(310,400,`x ＝ ${xx} になって、正しい解とちがう`,PC,23):ok(310,400,`x ＝ ${sol}`));
  S=[`かっこの外の ${K} は、x にも ${p} にもかけます。長方形の面積で見ると、<b>左と右の両方</b>をたさないと全体になりません。`,`${p} に ${K} をかけ忘れると、点線の部分がぬけてしまいます。答えが <b>x＝${xx}</b> になり、正しい解 x＝${sol} と合いません。`,'','',''];s=+M.fg}
 else{const[E,sol]=(M.ty===1?D:F)[M.n],K=M.m,R=E.map(([n,d])=>M.fg&&d===1?[n,d]:red([n*K,d])),allint=R.every(r=>r[1]===1),nm=M.ty===1?'小数':'分数',best=M.ty===1?10:E.reduce((a,[,d])=>a*d/gcd(a,d),1);
  o+=tx(310,102,'＝',INK,34)+tx(310,284,'＝',INK,34);
  E.forEach((e,i)=>{const x=BX[i],r=R[i],it=r[1]===1,sk=M.fg&&e[1]===1&&K>1,isx=i%2===0;o+=box(x-62,48,124,88,'#fff','#b9cbd5',14)+num(x,92,e,isx,isx,INK)+`<path d="M${x} 146v48" stroke="${sk?PC:GY}" stroke-width="5" ${sk?'stroke-dasharray="5 7"':''}/><path d="M${x} 214l-12 -20h24Z" fill="${sk?PC:GY}"/>`+(sk?tx(x+12,178,'かけ忘れ',PC,16,'start'):tx(x+12,180,`×${K}`,INK,23,'start'))+box(x-62,230,124,88,it?sk?'#fce3e6':'#e4f6ea':'#ffeedd',it?sk?PC:GR:OR,14)+num(x,274,r,isx,isx,it?sk?PC:GR:'#b85410')});
  o+=!allint?tx(310,386,`まだ${nm}がのこっている`,'#b85410',26):M.fg&&K>1?tx(310,386,`x ＝ ${sol} が解ではなくなってしまう`,PC,24):ok(310,384,`x ＝ ${sol}`);
  S=[`${nm}がなくなるように、<b>両辺に同じ数</b>をかけます。バーを動かして、4つの項がすべて整数になる数をさがそう。`,`${K} をかけると、<b>4つの項がすべて整数</b>になりました。あとは、いつもの手順で解けます。解はもとの方程式と同じです。`,`整数にはなりますが、数が大きくなります。分母の<b>最小公倍数の ${best}</b> をかけると、計算が楽です。`,'整数の項に<b>かけ忘れる</b>と、両辺に同じことをしていないので、別の方程式になってしまいます。よくあるまちがいです。'];s=M.fg&&K>1?3:!allint?0:K<=best?1:2}
 $('hee1').innerHTML=o;stk('heesay',S,s);$('heew0').hidden=!!M.ty;$('heew1').hidden=!M.ty;[0,1,2].forEach(i=>press($('heet'+i),i===M.ty));press($('heef'),M.fg);$('heef').textContent=M.fg?'正しくかける':'かけ忘れると、どうなる？';$('heeko').textContent=M.k;$('heemo').textContent='×'+M.m;setv('heek',M.k);setv('heem',M.m)};
inp('heek',v=>M.k=v,g.live('k'));inp('heem',v=>M.m=v);[0,1,2].forEach(i=>$('heet'+i).onclick=()=>{M.ty=i;M.n=0;M.m=1;M.fg=false;setv('heem',1,1)});$('heef').onclick=()=>{M.fg=!M.fg;if(M.fg&&M.ty&&M.m===1){M.m=M.ty===1?10:F[M.n][0].reduce((a,[,d])=>a*d/gcd(a,d),1);setv('heem',M.m,1)}};$('heerd').onclick=()=>{M.n=(M.n+1)%3;M.fg=false;if(M.ty){M.m=1;setv('heem',1,1)}};
animate($('hee1'),step);
parts.eqfrac={get:()=>({ty:M.ty,kk:M.k,mm:M.m,fg:M.fg,no:M.n}),start:d=>{if(d){M.ty=d.ty;M.k=d.kk;M.m=d.mm;M.fg=d.fg;M.n=d.no}g.clear();M.key='';setv('heek',M.k,1);setv('heem',M.m,1);step(0)}};
}

/* ---- 5. 過不足 ---- */
{
// [1つ目の配り方, 余り, 2つ目の配り方, 不足, 人数]
const M={p:[4,9,6,5,7],x:3,s:0,key:''},g=glide(),X0=40;$('heg1').innerHTML='<g></g>'+hit('hegh');
const step=dt=>{const gk=g.step({x:M.x},dt),k=[gk,M.p,M.x,M.s].join();if(k===M.key)return;M.key=k;const[a,m,b,l,r]=M.p,x=M.x,v=g.V.x,S=545/Math.max(b*10,a*10+m),A=a*x+m,B=b*x-l,eq=A===B;let o=card();
 const cd=(u,y,c,op=1,em)=>op<.03?'':`<rect x="${f1(X0+u*S+1)}" y="${y}" width="${f1(S-2)}" height="34" rx="3.5" fill="${em?'#fff':c}" ${em?`stroke="#b9a3dd" stroke-width="2"`:''} opacity="${op.toFixed(2)}"/>`;
 const kid=(X,y,op)=>op<.03?'':`<g opacity="${op.toFixed(2)}" fill="${INK}"><circle cx="${f1(X)}" cy="${y}" r="7"/><path d="M${f1(X-10)} ${y+20}q0 -12 10 -12t10 12Z"/></g>`;
 const strip=(y,n,c)=>{let s='';for(let i=0;i<10;i++){const op=clamp(v-i,0,1);s+=kid(X0+(i+.5)*n*S,y-34,op);for(let j=0;j<n;j++){const u=i*n+j,em=n===b&&u>=b*x-l;s+=cd(u,y,c,op,em)}if(op>.03)s+=`<path d="M${f1(X0+i*n*S+2)} ${y+39}v6H${f1(X0+(i+1)*n*S-2)}v-6" fill="none" stroke="${GY}" stroke-width="2.5" opacity="${op.toFixed(2)}"/>`}return s};
 const e1=X0+(a*v+m)*S,e2=X0+Math.max(0,b*v-l)*S;
 const de=eq?'':ds,ce=eq?GR:OR;o+=(e1<372?ln(e1,136,e1,196,ce,3.5,de)+ln(e1,234,e1,340,ce,3.5,de):ln(e1,136,e1,340,ce,3.5,de))+ln(e2,272,e2,340,eq?GR:XC,3.5,eq?'':ds);
 o+=tx(20,38,`1人に${a}個ずつ配ると、${m}個余る`,XC,21,'start')+strip(96,a,XC);for(let j=0;j<m;j++)o+=cd(a*v+j,96,OR);if(m*S>50)o+=tx(X0+(a*v+m/2)*S,86,`余り${m}`,'#b85410',18);
 o+=tx(20,222,`1人に${b}個ずつ配ると、${l}個足りない`,XC,21,'start')+strip(280,b,XC);
 o+=knob(X0+a*v*S,164,INK)+tx(X0+a*v*S+(v>7?-28:28),171,`${x}人`,INK,19,v>7?'end':'start');
 o+=tx(40,380,`あめの数　${a}×${x}＋${m} ＝ ${A}個`,eq?GR:'#b85410',22,'start')+tx(40,418,`あめの数　${b}×${x}−${l} ＝ ${B}個`,eq?GR:XC,22,'start')+(eq?ok(500,400,'同じ数'):'');
 $('heg1').firstChild.innerHTML=o;at('hegh',X0+a*v*S,164);$('hegxo').textContent=x+'人';setv('hegx',x);
 put('hegp',`あめを子どもに配ります。1人に${a}個ずつだと${m}個余り、${b}個ずつだと${l}個足りません。子どもは何人？`);
 lines('hegeq',[`${a}x ＋ ${m} ＝ ${b}x − ${l}`,`${a}x − ${b}x ＝ −${l} − ${m}`,`${tm(a-b,1,1)} ＝ −${l+m}`,`x ＝ ${r}`],M.s);golab('heggo',M.s,3);
 stk('hegsay',['子どもが x 人のとき、あめの数を2通りの式で表します。配り方がちがっても<b>あめの数は同じ</b>なので、2つの式は等しくなります。いまは、まだ合っていません。',`子どもが<b>${r}人</b>のとき、どちらの式でも、あめは<b>${a*r+m}個</b>になりました。`,`解は x＝${r}。子どもは<b>${r}人</b>、あめは ${a}×${r}＋${m}＝<b>${a*r+m}個</b>です。x が何を表すかを、最後に確かめよう。`],M.s===3?2:+eq)};
inp('hegx',v=>M.x=v,g.live('x'));dragOn('heg1','hegh',p=>{const[a,m,b]=M.p,S=545/Math.max(b*10,a*10+m),v=clamp((p.x-X0)/S/a,2,10);g.hold('x',v);M.x=Math.round(v);setv('hegx',v,1)},null,()=>{g.free('x');setv('hegx',M.x,1)});
$('heggo').onclick=()=>M.s=M.s<3?M.s+1:0;$('hegrd').onclick=()=>{const old=M.p.join();let q;do{const a=rnd(3,5),b=a+rnd(1,2),r=rnd(4,9),t=(b-a)*r,l=rnd(1,Math.min(b*2-1,t-1));q=[a,t-l,b,l,r]}while(q[1]>14||q.join()===old);M.p=q;M.x=q[4]>6?3:9;M.s=0;setv('hegx',M.x,1)};
animate($('heg1'),step);
parts.eqshare={get:()=>({pr:[...M.p],val:M.x,stage:M.s}),start:d=>{if(d){M.p=[...d.pr];M.x=d.val;M.s=d.stage}g.clear();M.key='';setv('hegx',M.x,1);step(0)}};
}

/* ---- 6. 速さ ---- */
{
// 追いつく：[弟の分速, 兄の分速, 何分後に出発, 答え]　出会う：[弟の分速, 兄の分速, 道のり, 答え]
const M={ty:0,p:[[60,100,8,12],[70,90,2400,15]],x:0,t:0,run:false,s:0,key:''},X0=92,W=480,LC=LNF.L1C,HC=LNF.L2C,MC=PC;let hold=false;$('heh1').innerHTML='<g></g>'+hit('hehh',36);
const mx=()=>M.p[M.ty][3]+(M.ty?3:6),sc=()=>{const[a,b,d]=M.p[M.ty],t=mx();return M.ty?W/d:W/Math.max(b*t,a*(t+d))};
const man=(x,y,c,n,z=.85)=>`<g transform="translate(${f1(x)} ${y}) scale(${z})">${LNF.man(0,0,c,n,M.run,M.t*.55)}</g>`;
const road=(y)=>`<path d="M${X0-22} ${y+4}H${X0+W+22}" stroke="#c9d5db" stroke-width="12" stroke-linecap="round"/>`,tick=(x,y)=>ln(x,y-4,x,y+12,INK,3);
const step=dt=>{const T=mx(),[a,b,d,r]=M.p[M.ty];if(M.run){const o=M.t;M.t+=dt*(calm?8:3.2);if(o<r&&M.t>=r){M.t=r;M.run=false}if(M.t>=T){M.t=T;M.run=false}M.x=Math.round(M.t)}else if(!hold)M.t=calm?M.x:ease(M.t,M.x,dt,12);
 const k=[M.ty,M.p[M.ty],M.x,M.t.toFixed(3),M.t%1===0,M.run,M.s].join();if(k===M.key)return;M.key=k;const t=M.t,x=M.x,S=sc(),eq=x===r&&Math.abs(t-r)<.02;let o=card()+tx(310,26,M.ty?`出発してから ${x}分後`:`兄が出発してから ${x}分後`,INK,21);
 const seg=(u,v,y,c,op=1)=>v-u<.5?'':`<rect x="${f1(u)}" y="${y}" width="${f1(v-u)}" height="24" rx="3" fill="${c}" opacity="${op}"/>`,lb=(u,v,y,s,c)=>v-u>s.length*9?tx((u+v)/2,y,s,c,18):'';let hx,hy;
 if(!M.ty){const p=X0+a*(d+t)*S,p0=X0+a*d*S,q=X0+b*t*S;
  o+=road(122)+road(214)+tick(X0,214)+tx(X0,244,'家',INK,17)+man(p,122,LC,'弟')+man(q,214,HC,'兄');
  o+=tx(20,283,'弟',LC,22,'start')+tx(20,341,'兄',HC,22,'start')+seg(X0,p0,264,LC,.45)+seg(p0,p,264,LC)+seg(X0,q,322,HC)+lb(X0,p0,257,`${a}×${d}`,LC)+lb(p0,p,257,`${a}×${x}`,LC)+lb(X0,q,315,`${b}×${x}`,HC);
  if(eq)o+=ln(q,230,q,356,MC,4,'stroke-dasharray="7 7"');
  o+=tx(20,404,`弟　${a}×(${x}＋${d}) ＝ ${a*(x+d)}m`,eq?MC:LC,21,'start')+tx(20,436,`兄　${b}×${x} ＝ ${b*x}m`,eq?MC:HC,21,'start')+(eq?ok(500,420,'追いついた',MC):'');hx=q;hy=180}
 else{const p=X0+a*t*S,q=X0+W-b*t*S,e=X0+W;
  o+=road(148)+tick(X0,148)+tick(e,148)+tx(X0,180,'家',INK,17)+tx(e,180,'駅',INK,17)+man(p-11,148,LC,'弟',.95)+man(q+11,148,HC,'兄',.95);
  o+=ln(X0,212,e,212,INK,3)+ln(X0,203,X0,221,INK,3)+ln(e,203,e,221,INK,3)+tx(310,219,`${d}m`,INK,20)+seg(X0,p,262,LC)+seg(q,e,310,HC)+lb(X0,p,252,`${a}×${x}`,LC)+lb(q,e,354,`${b}×${x}`,HC);
  if(eq)o+=ln(p,238,p,348,MC,4,'stroke-dasharray="7 7"');
  o+=tx(20,404,`弟　${a}×${x} ＝ ${a*x}m`,eq?MC:LC,21,'start')+tx(20,436,`兄　${b}×${x} ＝ ${b*x}m`,eq?MC:HC,21,'start')+(eq?ok(480,420,`合わせて${d}m`,MC):tx(600,420,`合わせて ${(a+b)*x}m`,INK,20,'end'));hx=p;hy=112}
 $('heh1').firstChild.innerHTML=o;at('hehh',hx,hy);
 put('hehp',M.ty?`家から駅までは${d}mです。弟は家から分速${a}m、兄は駅から分速${b}mで、向かい合って同時に出発しました。何分後に出会う？`:`弟が分速${a}mで家を出ました。その${d}分後に、兄が分速${b}mで同じ道を追いかけます。兄は何分後に追いつく？`);
 $('hehxl').textContent=M.ty?'出発してからの時間 x':'兄が出発してからの時間 x';$('hehxo').textContent=x+'分';$('hehx').max=T;setv('hehx',M.run?M.t:x);[0,1].forEach(i=>press($('heht'+i),i===M.ty));$('hehpl').textContent=M.run?'止める':t>=T-.01?'最初から':'進める';
 lines('heheq',M.ty?[`${a}x ＋ ${b}x ＝ ${d}`,`${a+b}x ＝ ${d}`,`x ＝ ${r}`]:[`${b}x ＝ ${a}(x ＋ ${d})`,`${b}x ＝ ${a}x ＋ ${a*d}`,`${b-a}x ＝ ${a*d}`,`x ＝ ${r}`],M.s);const n=M.ty?2:3;$('hehgo').textContent=M.s<n?'1行ずつ解く':'解き方をかくす';
 stk('hehsay',M.ty?[`<b>弟の道のり ＋ 兄の道のり</b>が、全体の ${d}m になったときに出会います。道のり＝速さ×時間 です。`,`${r}分後に、2人の道のりを合わせるとちょうど ${d}m。<b>家から ${a*r}m の所で出会い</b>ました。`,`出会ったあとなので、2人の道のりの合計は ${d}m より長くなっています。`]:[`追いつくのは、<b>兄と弟の進んだ道のりが等しくなる</b>とき。弟は ${d}分早く出たので、歩いた時間は <b>(x＋${d}) 分</b>です。`,`${r}分後に、2人とも家から<b>${b*r}m</b> 進みました。道のりが等しいので、ここで<b>追いつき</b>ます。`,'兄が弟を追いこして、兄の道のりのほうが長くなりました。'],eq?1:x>r?2:0)};
const set=v=>{M.run=false;M.x=v};inp('hehx',set,v=>{hold=v!==null;if(hold){M.run=false;M.t=v}});
dragOn('heh1','hehh',p=>{const v=clamp((p.x-X0)/sc()/M.p[M.ty][+!M.ty],0,mx());hold=true;M.t=v;M.x=Math.round(v)},()=>{M.run=false;hold=true},()=>{hold=false});
$('hehpl').onclick=()=>{if(!M.run&&M.t>=mx()-.01){M.t=0;M.x=0}else if(M.run)M.x=Math.round(M.t);M.run=!M.run};
const zero=()=>{M.x=0;M.t=0;M.run=false;M.s=0;$('hehx').max=mx();setv('hehx',0,1)};[0,1].forEach(i=>$('heht'+i).onclick=()=>{M.ty=i;zero()});$('hehgo').onclick=()=>{const n=M.ty?2:3;M.s=M.s<n?M.s+1:0};
$('hehrd').onclick=()=>{const old=M.p[M.ty].join();let q;do{const a=rnd(5,8)*10;if(M.ty){const b=rnd(6,12)*10,r=rnd(6,20);q=[a,b,(a+b)*r,r]}else{const b=a+rnd(2,14)*10,d=rnd(4,12);q=[a,b,d,a*d/(b-a)]}}while(!Number.isInteger(q[3])||q[3]<4||q[3]>20||q[0]===q[1]||q.join()===old);M.p[M.ty]=q;zero()};
animate($('heh1'),step);
parts.eqspeed={get:()=>({ty:M.ty,pr:M.p.map(v=>[...v]),val:M.x,stage:M.s}),start:d=>{if(d){M.ty=d.ty;M.p=d.pr.map(v=>[...v]);M.x=d.val;M.s=d.stage}M.run=false;hold=false;M.t=M.x;M.key='';$('hehx').max=mx();setv('hehx',M.x,1);step(0)}};
}

/* ---- 7. 比例式 ---- */
{
// 縦 a : 横 b ＝ 縦 p : 横 x
const M={p:[3,4,9],x:6,s:0,key:''},g=glide(),U=20,X0=70,YB=330;$('hei1').innerHTML='<g></g>'+hit('heih',36);
const step=dt=>{const gk=g.step({x:M.x},dt),k=[gk,M.p,M.x,M.s].join();if(k===M.key)return;M.key=k;const[a,b,c]=M.p,r=b*c/a,x=M.x,v=g.V.x,eq=x===r,Y=YB-c*U,OC=NC;let o=card();
 // 比例式と、外側・内側のつながり
 const R=[190,264,356,430];[a,b,c,x].forEach((q,i)=>o+=tx(R[i],64,q,i===3?XC:INK,32));o+=tx(227,62,':',INK,30)+tx(310,64,eq?'＝':'≠',eq?GR:PC,30)+tx(393,62,':',INK,30);
 o+=`<path d="M190 34V20H430V34" fill="none" stroke="${OC}" stroke-width="4"/><path d="M264 76V92H356V76" fill="none" stroke="${OR}" stroke-width="4"/>`+tx(446,28,'外側',OC,18,'start')+tx(310,114,'内側',OR,18);
 // 長方形。左下の角をそろえて重ね、対角線でくらべる
 const X=X0+v*U;o+=box(X0,Y,v*U,c*U,'#e9dcfa',XC,2)+box(X0,YB-a*U,b*U,a*U,'#c9e9f8',NC,2);const q=Math.min(20/b,c*1.02/a);o+=ln(X0,YB,X0+b*q*U,YB-a*q*U,eq?GR:GY,4,eq?'':ds);
 o+=tx(X0-10,YB-a*U/2+7,a,NC,20,'end')+tx(X0+b*U/2,YB-8,b,NC,20)+tx(X0-36,Y+c*U*.3,c,XC,22,'end').replace('x="34.0"','x="46"')+tx(X0+v*U/2,Y+24,x,XC,22)+knob(X,Y,XC);
 const S=490/Math.max(a*20,b*c);o+=box(100,356,a*v*S,28,OC,'none',4)+box(100,404,b*c*S,28,OR,'none',4)+tx(16,377,'外側の積',OC,18,'start')+tx(16,425,'内側の積',OR,18,'start');
 const wh=(w,y,s,cc)=>w>110?`<text x="${f1(100+w/2)}" y="${y}" text-anchor="middle" style="fill:#fff;font-size:18px;font-weight:900">${s}</text>`:tx(108+w,y,s,cc,18,'start');
 o+=wh(a*v*S,377,`${a}×${x}＝${a*x}`,OC)+wh(b*c*S,425,`${b}×${c}＝${b*c}`,OR);if(eq)o+=ln(100+b*c*S,348,100+b*c*S,440,GR,4)+ok(530,316,'同じ形');
 $('hei1').firstChild.innerHTML=o;at('heih',X,Y);$('heixo').textContent=x;setv('heix',x);
 lines('heieq',[`${a} : ${b} ＝ ${c} : x`,`${a}×x ＝ ${b}×${c}`,`${a}x ＝ ${b*c}`,`x ＝ ${r}`],M.s);golab('heigo',M.s,3);
 stk('heisay',[`いまは縦と横の比がちがうので、形もちがいます。外側の積 ${a*x} と内側の積 ${b*c} も<b>等しくありません</b>。`,`同じ形になりました。このとき、<b>外側の積 ＝ 内側の積</b> です。どちらも ${b*c} になっています。`,`a : b ＝ c : d ならば、<b>ad ＝ bc</b>。これを使うと、比例式をふつうの方程式に直して解けます。解は <b>x＝${r}</b> です。`],M.s===3?2:+eq)};
inp('heix',v=>M.x=v,g.live('x'));dragOn('hei1','heih',p=>{const v=clamp((p.x-X0)/U,1,20);g.hold('x',v);M.x=Math.round(v);setv('heix',v,1)},null,()=>{g.free('x');setv('heix',M.x,1)});
$('heigo').onclick=()=>M.s=M.s<3?M.s+1:0;$('heird').onclick=()=>{const old=M.p.join();let q;do{const a=rnd(2,5),b=rnd(2,8),n=rnd(2,4);q=[a,b,a*n]}while(q[0]===q[1]||gcd(q[0],q[1])>1||q[2]>10||q[1]*q[2]/q[0]>18||q.join()===old);M.p=q;M.x=q[1]*q[2]/q[0]>9?4:16;M.s=0;setv('heix',M.x,1)};
animate($('hei1'),step);
parts.eqratio={get:()=>({pr:[...M.p],val:M.x,stage:M.s}),start:d=>{if(d){M.p=[...d.pr];M.x=d.val;M.s=d.stage}g.clear();M.key='';setv('heix',M.x,1);step(0)}};
}
}
