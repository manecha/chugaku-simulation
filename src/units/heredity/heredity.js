// 理科：生命の連続性（中3）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#6f808a',OR='#e0782a',YE='#ffd21f',CH='#a8175c',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round;pointer-events:none">${s}</text>`;
const tb=(x,y,s,c=INK,z=17)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900;pointer-events:none">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`;
const P=(d,f='none',c=INK,w=2,e='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const C=(x,y,r,f,c=INK,w=2,e='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0,r))}" fill="${f}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const EL=(x,y,rx,ry,f,c=INK,w=2,e='')=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(Math.max(0,rx))}" ry="${f1(Math.max(0,ry))}" fill="${f}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const G=(x,y,s,h,e='')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" ${e}>${h}</g>`;
const op=(o,h)=>o<=.01?'':o>=.99?h:`<g opacity="${o.toFixed(2)}">${h}</g>`;
// 矢印：(x1,y1)から(x2,y2)へ
const arr=(x1,y1,x2,y2,c=GY,w=5)=>{const L=Math.hypot(x2-x1,y2-y1)||1,u=(x2-x1)/L,v=(y2-y1)/L,h=w*2.6;return ln(x1,y1,x2-u*h,y2-v*h,c,w)+`<path d="M${f1(x2)} ${f1(y2)}L${f1(x2-u*h-v*h*.62)} ${f1(y2-v*h+u*h*.62)}L${f1(x2-u*h+v*h*.62)} ${f1(y2-v*h-u*h*.62)}Z" fill="${c}"/>`};
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const name=(id,s)=>{const b=$(id);if(b.textContent!==s)b.textContent=s};
const lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,t)=>{const x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),clamp(t,0,1))).toString(16).padStart(2,'0')).join('');
const rand=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};   // 毎回同じ並びになる乱数
// data-属性のついた物を、どれでもつかんで動かす
const grabAny=(id,at,dn,mv,up)=>{const v=$(id),pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());let k=null;
 v.addEventListener('pointerdown',e=>{const h=e.target.closest(`[data-${at}]`);if(!h||k!==null)return;e.preventDefault();k=h.dataset[at];v.setPointerCapture(e.pointerId);if(dn(k,pt(e))===false)k=null});
 v.addEventListener('pointermove',e=>{if(k!==null)mv(k,pt(e))});const u=e=>{if(k!==null){const q=k;k=null;up?.(q,pt(e))}};v.addEventListener('pointerup',u);v.addEventListener('pointercancel',u)};

/* 小さい細胞の核と染色体。k：0 核　1 染色体が見える　2 中央に並ぶ　3 両端へ分かれる　4 2つの核 */
const mini=(k,c=CH,s=1)=>{let o='';const r=(x,y,a,L=5,w=2.6)=>`<path d="M${f1(x-L*Math.cos(a))} ${f1(y-L*Math.sin(a))}Q${f1(x+2*Math.sin(a))} ${f1(y-2*Math.cos(a))} ${f1(x+L*Math.cos(a))} ${f1(y+L*Math.sin(a))}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 if(k===0)o=`<circle r="8.5" fill="${c}" opacity=".78"/><circle cx="-2" cy="1" r="2.4" fill="${c}"/>`;
 if(k===1)o=[[-5,-4,.4],[4,-6,2],[0,1,1.1],[6,3,.2],[-6,5,2.4],[1,8,.1]].map(p=>r(...p)).join('');
 if(k===2)o=[-10,-6,-2,2,6,10].map(x=>r(x,0,1.57,4.5,2.8)).join('');
 if(k===3)o=[-1,1].map(d=>[-7,-3.5,0,3.5,7].map(x=>`<path d="M${x-1.6} ${d*7}L${x} ${d*12}L${x+1.6} ${d*7}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join('')).join('');
 if(k===4)o=[-1,1].map(d=>`<ellipse cy="${d*12}" rx="8" ry="4.6" fill="${c}" opacity=".85"/>`).join('');
 return s===1?o:`<g transform="scale(${s})">${o}</g>`};

/* ---- 1. 根の成長 ---- */
{
// 先端からの長さ d（図の1目もり 7＝1mm）。細胞の大きさと、先端から遠ざかる速さは d だけで決まる
const N=10,GAP=14,L0=N*GAP,V=98/48,TOP=96,X=150,K=7.6,RL=20,CX=440,CY=205,RR=150;
const S=d=>.1*clamp(d/20,0,1)+.9*ss(14,60,d),H=d=>32+118*ss(16,60,d);
const POS=[];{const d=[...Array(N+1).keys()].map(i=>i*GAP);for(let k=0;k<=480;k++){POS.push(d.slice());for(let i=0;i<=N;i++)d[i]+=V*S(d[i])*.1}}
const markAt=t=>{const k=clamp(t*10,0,480),a=Math.floor(k),b=Math.min(480,a+1);return POS[a].map((v,i)=>lerp(v,POS[b][i],k-a))};
const B=[1];while(B.at(-1)<270)B.push(B.at(-1)+H(B.at(-1))/K);
const R=rand(77),KIND=B.map(b=>Array.from({length:9},()=>b<24&&R()<.42?1+Math.floor(R()*4):0));
const AT={tip:9,mid:42,base:112};
const M={t:0,d:9,to:null,free:false,key:''},tip=()=>TOP+markAt(M.t)[N];
inp('hrat',v=>{M.t=v});
const sb=btns('hrap',[['tip','先端の近く'],['mid','少し上'],['base','もっと上']],()=>M.d<24?'tip':M.d<66?'mid':'base',k=>{M.to=AT[k]});
let gy=0;dragOn('hra1','hralh',p=>{M.d=clamp(tip()-(p.y-gy),4,tip()-TOP-8)},p=>{M.to=null;gy=p.y-(tip()-M.d)});
const step=dt=>{if(M.to!==null){M.d=calm?M.to:ease(M.d,M.to,dt,7);if(Math.abs(M.d-M.to)<.1){M.d=M.to;M.to=null}}
 const T=tip();M.d=Math.min(M.d,T-TOP-8);const k=[M.t,M.d.toFixed(2),M.to===null].join();if(k===M.key)return;M.key=k;
 const D=markAt(M.t),ly=T-M.d;let o=card();
 // 種子と根
 o+=`<path d="M${X-11} ${TOP-14}V${f1(T-16)}Q${X-10} ${f1(T-2)} ${X} ${f1(T)}Q${X+10} ${f1(T-2)} ${X+11} ${f1(T-16)}V${TOP-14}Z" fill="#fbf6e2" stroke="#a8935a" stroke-width="2.5"/>`;
 o+=P(`M${X-50} 58C${X-56} 26 ${X-14} 12 ${X+24} 22C${X+60} 32 ${X+58} 78 ${X+24} 86C${X+4} 90 ${X-2} 76 ${X-16} 82C${X-34} 88 ${X-48} 76 ${X-50} 58Z`,'#b98d5e','#6b4a2a',3)+tx(X+2,56,'ソラマメ','#5a3d20',15);
 // 印。はじめの間かく（2mm）からのびた分を赤くぬる
 for(let i=0;i<N;i++){const g=D[i+1]-D[i]-GAP;if(g>1.2)o+=`<path d="${i?`M${X-9.5} ${f1(T-D[i+1])}h19V${f1(T-D[i])}h-19Z`:`M${X-9.5} ${f1(T-D[1])}h19V${f1(T-16)}Q${X+9} ${f1(T-3)} ${X} ${f1(T-1.5)}Q${X-9} ${f1(T-3)} ${X-9.5} ${f1(T-16)}Z`}" fill="${RC}" opacity="${Math.min(.5,g/50+.08).toFixed(2)}"/>`}
 for(let i=1;i<=N;i++)o+=ln(X-11,T-D[i],X+11,T-D[i],INK,3);
 for(let i=0;i<N;i++){const w=D[i+1]-D[i];if(w>GAP*1.35)o+=tx(X-22,T-(D[i]+D[i+1])/2+6,(w/7).toFixed(1)+'mm',RC,15,'end')}
 if(M.t<8)o+=tx(X-22,T-GAP*6.5+6,'2mmごとの印',INK,15,'end');
 // 虫めがね
 o+=`<path d="M${X+RL} ${f1(ly-6)}L${CX-RR*.93} ${CY-RR*.36}M${X+RL} ${f1(ly+6)}L${CX-RR*.93} ${CY+RR*.36}" stroke="#8a9aa3" stroke-width="2" stroke-dasharray="5 5"/>`;
 o+=`<circle cx="${X}" cy="${f1(ly)}" r="${RL}" fill="#fff" fill-opacity=".25" stroke="${BL}" stroke-width="5"/>${ln(X+RL*.72,ly+RL*.72,X+RL*.72+22,ly+RL*.72+22,BL,8)}<circle id="hralh" class="grab" cx="${X}" cy="${f1(ly)}" r="36" fill="transparent"/>`;
 let z=`<circle cx="${CX}" cy="${CY}" r="${RR}" fill="#fffdf4"/>`;
 for(let n=0;n<B.length-1;n++){const y1=CY-(B[n+1]-M.d)*K,y2=CY-(B[n]-M.d)*K;if(y2<CY-RR-4||y1>CY+RR+4)continue;
  for(let c=-4;c<5;c++){const x=CX+c*44,q=KIND[n][c+4];z+=`<rect x="${x-22}" y="${f1(y1)}" width="44" height="${f1(y2-y1)}" rx="5" fill="#f4f7d6" stroke="#8fa653" stroke-width="2.5"/><g transform="translate(${x} ${f1((y1+y2)/2)})">${mini(q,CH,q>2?.92:1)}</g>${q===4?ln(x-19,(y1+y2)/2,x+19,(y1+y2)/2,'#8fa653',2):''}`}}
 const ty=CY+M.d*K;if(ty<CY+RR)z+=`<rect x="${CX-RR}" y="${f1(ty)}" width="${2*RR}" height="${RR}" fill="#e8f1f5"/>`+ln(CX-RR,ty,CX+RR,ty,'#a8935a',4);
 o+=`<clipPath id="hracp"><circle cx="${CX}" cy="${CY}" r="${RR}"/></clipPath><g clip-path="url(#hracp)">${z}</g><circle cx="${CX}" cy="${CY}" r="${RR}" fill="none" stroke="${BL}" stroke-width="6"/>`;
 const w=M.d<24?0:M.d<66?1:2;
 o+=tx(CX,392,['先端の近く：小さい細胞がたくさん','少し上：細胞が大きくなる途中','もっと上：大きくなった細胞'][w],INK,18)+tx(CX,418,['赤い糸のようなものが染色体（分裂中）','分裂中の細胞は見えない','分裂中の細胞は見えない'][w],w?GY:CH,16);
 $('hra1').innerHTML=o;sb();$('hrato').textContent=M.t.toFixed(0)+'時間後';
 cellsV('hrac',[['根の長さ',(D[N]/7).toFixed(1)+' mm'],['のびた長さ',((D[N]-L0)/7).toFixed(1)+' mm']]);
 put('hrasay',(M.t<4?'時間を進めると、どの印の間が広がるでしょうか。先に<b>予想</b>してみよう。<br>':'広がったのは、<b>先端に近い印の間</b>だけです。上のほうの印の間は、ほとんど変わっていません。<br>')+['先端の近くでは、<b>細胞分裂</b>がさかんで、細胞の数がふえています。','分裂した細胞の1つ1つが、縦に<b>大きくなって</b>います。根がよくのびるのは、このあたりです。','細胞はもう大きくなり終わっています。先端の細胞とくらべると、何倍も長くなっています。'][w]+'<br>生物は、<b>細胞の数がふえること</b>と、<b>それぞれの細胞が大きくなること</b>で成長します。')};
animate($('hra1'),step);
parts.rootgrow={get:()=>({h:M.t,d:M.d}),start:d=>{if(d){M.t=d.h;M.d=d.d}M.to=null;M.key='';setv('hrat',M.t,1);step(0)}};
}

/* ---- 2. 体細胞分裂 ---- */
// 染色分体1本。まん中が (0,0)、両はしが横へ b だけずれる
const rod=(x,y,L,b,c,w)=>{const d=`M${f1(x+b)} ${f1(y-L)}Q${f1(x-b)} ${f1(y)} ${f1(x+b)} ${f1(y+L)}`;return`<path d="${d}" stroke="${mix(c,'#000000',.45)}" stroke-width="${f1(w+2.5)}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${f1(w)}" fill="none" stroke-linecap="round"/>`};
const CR=[[20,RC,-20,-14,38,-70],[20,BL,22,8,-42,-13],[12,RC,-10,24,80,37],[12,BL,12,-26,25,78]];
// 進みぐあい t（0〜100）の細胞。中心が (0,0)、横の半分は 150〜220
const cellFig=(t,plant)=>{const co=ss(9,24,t),al=ss(27,42,t),se=ss(48,68,t),de=ss(72,86,t),cut=ss(70,87,t),gr=ss(88,100,t),W=150+22*se+46*gr,HH=108,xp=W/2;let o='';
 if(plant){o+=`<rect x="${f1(-W)}" y="${-HH}" width="${f1(2*W)}" height="${2*HH}" rx="16" fill="#eef7d8" stroke="#5b8f3a" stroke-width="9"/>`;if(cut>0)o+=ln(0,-HH*cut,0,HH*cut,'#5b8f3a',9)}
 else{const y=x=>{const a=Math.sqrt(Math.max(0,1-(x/W)**2))*HH,b=Math.sqrt(Math.max(0,1-((Math.abs(x)-W/2)/(W/2))**2))*HH*.94;return lerp(a,b,cut)},n=120,U=[],D=[];for(let i=0;i<=n;i++){const x=W*(2*i/n-1),e=1;U.push(`${f1(x)} ${f1(-y(x))}`);D.unshift(`${f1(x)} ${f1(y(x))}`)}o+=P('M'+U.join('L')+'L'+D.join('L')+'Z','#fdeadb','#c98a2b',5)}
 const nu=(x,r,q)=>op(q,C(x,0,r,'#f6d3e3','#b0547f',3)+P(`M${f1(x-r*.55)} ${f1(-r*.2)}q${f1(r*.3)} ${f1(-r*.5)} ${f1(r*.55)} 0t${f1(r*.5)} ${f1(-r*.1)}M${f1(x-r*.5)} ${f1(r*.35)}q${f1(r*.3)} ${f1(-r*.45)} ${f1(r*.5)} 0t${f1(r*.5)} ${f1(-r*.1)}`,'none','#c97aa0',2.5));
 o+=nu(0,46,1-ss(11,24,t));if(de>0)o+=nu(-xp,lerp(30,42,gr),de)+nu(xp,lerp(30,42,gr),de);
 const q=co*(1-de);if(q>.01){let c='';const w=lerp(3,8,co),off=lerp(4,xp,se),b=lerp(4,-19,ss(48,58,t));
  for(const[L,col,rx,ry,a,py]of CR){const y=lerp(ry,py*lerp(1,.36,ss(62,78,t)),al);c+=`<g transform="translate(${f1(lerp(rx,0,al))} ${f1(y)}) rotate(${f1(lerp(a,0,al))})">${[-1,1].map(d=>rod(d*off,0,L,d*b*(L<15?.6:1),col,w)).join('')}</g>`}o+=op(q,c)}
 return o};
{
const ST=[[9,'分裂前','核の中で、それぞれの<b>染色体が複製</b>されて、同じものが2本ずつできます。染色体はまだ細くて、見えません。','4本分 → 複製'],
 [27,'染色体が見えてくる','核の形が見えなくなり、太く短くなった<b>染色体</b>が見えてきます。複製された2本は、くっついたままです。','2本ずつ × 4組'],
 [48,'中央に並ぶ','染色体が、細胞の<b>中央</b>に並びます。','2本ずつ × 4組'],
 [70,'両端へ分かれる','くっついていた2本が分かれ、1本ずつ細胞の<b>両端</b>へ移動します。どちらの端にも、同じ組み合わせがそろいます。','4本 と 4本'],
 [89,'2つの核ができる','',  '4本 と 4本'],[101,'2つの細胞になる','2つの細胞ができました。染色体の数も種類も、<b>もとの細胞とまったく同じ</b>です。このあと、それぞれの細胞が大きくなります。','4本 と 4本']];
const TS=[0,24,46,62,80,100],SX=i=>112+198*(i%3),SY=i=>132+196*Math.floor(i/3);
const M={t:0,k:'plant',run:false,q:false,ord:[0,1,2,3,4,5],pos:[],hold:-1,hx:0,hy:0,ok:null,key:''};
inp('hrbt',v=>{M.t=v;M.run=false});
const sk=btns('hrbk',[['plant','植物の細胞'],['animal','動物の細胞']],()=>M.k,k=>{M.k=k});
$('hrbgo').onclick=()=>{if(M.run)M.run=false;else{if(M.t>=100)M.t=0;if(calm)M.t=(ST.find(s=>s[0]>M.t)||[0])[0]%101;else M.run=true}};
const shuffle=()=>{do{for(let i=5;i>1;i--){const j=1+Math.floor(Math.random()*i);[M.ord[i],M.ord[j]]=[M.ord[j],M.ord[i]]}}while(M.ord.filter((v,i)=>v===i).length>2)};
$('hrbq').onclick=()=>{M.q=!M.q;M.run=false;M.ok=null;M.key='';if(M.q){shuffle();M.pos=[];M.ord.forEach((c,i)=>M.pos[c]=[SX(i),SY(i)])}};
$('hrbok').onclick=()=>{M.ok=M.ord.map((c,i)=>c===i)};
grabAny('hrb1','c',(k,p)=>{k=+k;M.hold=k;M.gx=p.x-M.pos[k][0];M.gy=p.y-M.pos[k][1];M.ok=null},(k,p)=>{M.pos[k]=[clamp(p.x-M.gx,90,530),clamp(p.y-M.gy,90,370)];
  const a=M.ord.indexOf(+k);let b=a,m=1e9;for(let i=1;i<6;i++){const d=Math.hypot(SX(i)-M.pos[k][0],SY(i)-M.pos[k][1]);if(d<m){m=d;b=i}}if(b!==a&&m<80)[M.ord[a],M.ord[b]]=[M.ord[b],M.ord[a]]},()=>{M.hold=-1});
const step=dt=>{if(M.run){M.t=Math.min(100,M.t+dt*10);setv('hrbt',M.t);if(M.t>=100)M.run=false}
 if(M.q)M.ord.forEach((c,i)=>{if(c!==M.hold)M.pos[c]=[ease(M.pos[c][0],SX(i),dt,12),ease(M.pos[c][1],SY(i),dt,12)]});
 const k=[M.t,M.k,M.run,M.q,M.hold,M.ok,M.q&&M.pos.map(p=>p.map(v=>[v.toFixed(1),v%1===0])),M.ord].join();if(k===M.key)return;M.key=k;
 $('hrbv').hidden=M.q;$('hrbok').hidden=!M.q;name('hrbq',M.q?'分裂のようすにもどる':'並べかえに挑戦');press($('hrbq'),M.q);
 let o=card();
 if(M.q){
  o+=tx(310,36,'カードを指で動かして、分裂の順に並べよう',INK,18);
  for(let i=0;i<6;i++){o+=`<rect x="${SX(i)-92}" y="${SY(i)-80}" width="184" height="176" rx="14" fill="#e4edf1"/>`;if(i%3<2)o+=''}
  const L=M.ord.map((c,i)=>[c,i]).sort((a,b)=>(a[0]===M.hold)-(b[0]===M.hold));
  for(const[c,i]of L){const[x,y]=M.pos[c],f=M.ok&&M.ok[i];o+=`<g transform="translate(${f1(x)} ${f1(y)})" ${c?`data-c="${c}" class="grab"`:''}><rect x="-90" y="-78" width="180" height="172" rx="13" fill="#fff" stroke="${M.ok?(f?GR:RC):c===M.hold?BL:'#b9cbd5'}" stroke-width="${M.ok||c===M.hold?4:2.5}"/><g transform="translate(0 20) scale(.36)">${cellFig(TS[c],M.k==='plant')}</g></g>`}
  M.ord.forEach((c,i)=>{o+=C(SX(i)-72,SY(i)-60,14,M.ok?(M.ok[i]?GR:RC):i?'#fff':INK,INK,2.5)+tb(SX(i)-72,SY(i)-54,i+1,M.ok||!i?'#fff':INK,17)});
  $('hrb1').innerHTML=o;const n=M.ok?.filter(Boolean).length;
  cellsV('hrbc',[['はじめ','①は決まっている'],['並べた数',M.ok?`${n} / 6 正しい`:'？']]);
  put('hrbsay',!M.ok?'①は分裂前の細胞です。<b>染色体がどこにあるか</b>に注目して、②〜⑥を並べかえよう。できたら「答え合わせ」。':n===6?'<b>全部正解！</b> 染色体が見える → 中央に並ぶ → 両端へ分かれる → 2つの核ができる → 2つの細胞、の順です。':'赤いわくのカードが、ちがう場所にあります。染色体は、<b>中央に並んでから、両端へ分かれます</b>。もう一度動かしてみよう。');return}
 const t=M.t,s=ST.find(s=>t<s[0]),i=ST.indexOf(s),pl=M.k==='plant';
 o+=tx(310,44,s[1],INK,22)+`<g transform="translate(310 226)">${cellFig(t,pl)}</g>`;
 if(i===4||i===3&&t>66)o+=tx(310,372,pl?'仕切りができる':'外側からくびれる',pl?'#3f6f22':'#8a5a10',17);
 if(i===5)o+=tx(200,372,'4本',INK,18)+tx(420,372,'4本',INK,18);
 ST.forEach((_,j)=>{const x=110+80*j;if(j<5)o+=ln(x+16,410,x+64,410,j<i?GR:'#b9cbd5',4);o+=C(x,410,13,j===i?GR:j<i?'#bfe0c8':'#fff',j<=i?GR:'#b9cbd5',2.5)+tb(x,416,j+1,j===i?'#fff':INK,16)});
 $('hrb1').innerHTML=o;sk();name('hrbgo',M.run?'止める':t>=100?'はじめから進める':'分裂を進める');
 cellsV('hrbc',[['もとの細胞','染色体 4本'],['いま',s[3]]]);
 put('hrbsay',(i===4?(pl?'両端に核ができ、まん中に<b>仕切り</b>ができて、細胞質が2つに分かれます。':'両端に核ができ、細胞質が<b>外側からくびれて</b>、2つに分かれます。'):s[2])+(i===0?'<br>赤と青は、両親から1本ずつもらった、同じ形・同じ大きさの染色体です。染色体には、形質を決める<b>遺伝子</b>があり、その本体は<b>DNA</b>という物質です。':''))};
animate($('hrb1'),step);
parts.mitosis={get:()=>({p:M.t,k:M.k,q:M.q}),start:d=>{if(d){M.t=d.p;M.k=d.k;M.q=d.q}M.run=false;M.ok=null;M.hold=-1;if(M.q){M.ord=[0,1,2,3,4,5];shuffle();M.pos=[];M.ord.forEach((c,i)=>M.pos[c]=[SX(i),SY(i)])}M.key='';setv('hrbt',M.t,1);step(0)}};
}

/* ---- 3. 分裂の観察 ---- */
{
const OP=[['a','塩酸','うすい塩酸に入れて、あたためる'],['s','染色','染色液（酢酸オルセイン液など）をたらす'],['p','押しつぶす','カバーガラスとろ紙をのせて、押しつぶす']];
const M={a:false,s:false,p:false,at:'tip',V:{a:0,s:0,p:0},found:[],pick:-1,key:''};
const CX=425,CY=222,RV=186,KN=['','染色体が見えはじめた細胞','染色体が中央に並んだ細胞','染色体が両端へ分かれる細胞','核が2つできた細胞'];
// 細胞の置き方。3枚重なっていて、うまく押しつぶせると1枚に広がる
const make=(seed,dx,dy,tip)=>{const r=rand(seed),L=[];for(let j=-6;j<7;j++)for(let i=-7;i<8;i++)L.push({x:(i+(j%2?.5:0))*dx,y:j*dy,ox:(r()-.5)*dx*.36,oy:(r()-.5)*dy*.3,rot:(r()-.5)*26,k:tip&&r()<.27?1+Math.floor(r()*4):0});return L};
const LAY={tip:[make(41,38,42,1),make(97,38,42,1),make(15,38,42,1)],base:[make(23,46,128,0),make(67,46,128,0),make(88,46,128,0)]};
{const g=i=>LAY.tip[0].find(c=>Math.abs(c.x-i[0])<20&&Math.abs(c.y-i[1])<22);[[[0,0],0],[[-57,-42],2],[[57,42],3],[[38,-84],1],[[-76,84],4]].forEach(([p,k])=>{const c=g(p);if(c)c.k=k})}
$('hrcs').innerHTML=OP.map(([k,n,s])=>`<button data-k="${k}">${s}</button>`).join('');
const tog=k=>{M[k]=!M[k];M.pick=-1;M.found=[]};
$('hrcs').onclick=e=>{const b=e.target.closest('button');if(b)tog(b.dataset.k)};
const sp=btns('hrcp',[['tip','根の先端の近く'],['base','先端からはなれた所']],()=>M.at,k=>{M.at=k;M.pick=-1;M.found=[]});
$('hrc1').onclick=e=>{const s=e.target.closest('[data-s]'),c=e.target.closest('[data-c]');if(s)return tog(s.dataset.s);if(c){M.pick=+c.dataset.c;if(!M.found.includes(M.pick))M.found.push(M.pick)}};
const icon=(k,on)=>{const c=on?1:.45;return{a:`<path d="M-22 -26V16Q-22 24 -14 24H14Q22 24 22 16V-26" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-20 -8H20V15Q20 22 13 22H-13Q-20 22 -20 15Z" fill="#cfe9f7"/><path d="M-3 -4C-5 6 -3 12 0 17C3 12 5 6 3 -4Z" fill="#fbf6e2" stroke="#a8935a" stroke-width="2"/><path d="M-10 33q4 -6 0 -9M0 34q4 -7 0 -10M10 33q4 -6 0 -9" stroke="${RC}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 s:`<rect x="-34" y="18" width="68" height="7" rx="2" fill="#e3f0f6" stroke="${INK}" stroke-width="2"/><path d="M-3 18C-5 12 5 12 3 18Z" fill="#fbf6e2" stroke="#a8935a" stroke-width="1.5"/><g transform="rotate(28 4 -14)"><rect x="0" y="-34" width="8" height="26" rx="3" fill="${CH}" opacity=".55" stroke="${INK}" stroke-width="2"/><path d="M1 -8H7L5 3H3Z" fill="${CH}" stroke="${INK}" stroke-width="1.5"/></g><path d="M0 -1c4 6 5 9 0 11c-5 -2 -4 -5 0 -11Z" fill="${CH}"/>`,
 p:`<rect x="-36" y="20" width="72" height="7" rx="2" fill="#e3f0f6" stroke="${INK}" stroke-width="2"/><rect x="-20" y="14" width="40" height="4" fill="#d6ecf7" stroke="${INK}" stroke-width="1.5"/><rect x="-26" y="5" width="52" height="8" rx="2" fill="#fff" stroke="${GY}" stroke-width="2"/><path d="M-10 -34V-6Q-10 4 0 4Q10 4 10 -6V-34" fill="#f6cfae" stroke="${INK}" stroke-width="2.5"/><path d="M-6 -3Q0 3 6 -3V-9Q0 -13 -6 -9Z" fill="#fde9da" stroke="#c08a62" stroke-width="1.5"/>`}[k].replace(/^/,`<g opacity="${c}">`)+'</g>'};
const step=dt=>{for(const k in M.V)M.V[k]=calm?+M[k]:ease(M.V[k],+M[k],dt,5);
 const k=[M.at,M.pick,M.found,M.a,M.s,M.p,...Object.values(M.V).map(v=>[v.toFixed(3),v%1===0])].join();if(k===M.key)return;M.key=k;
 const{a,s,p}=M.V,sep=a*p,un=1-sep,half=Math.max(a,p)*.35,good=M.a&&M.s&&M.p,tip=M.at==='tip';let o=card();
 OP.forEach(([q,n],i)=>{const y=88+126*i,on=M[q];o+=`<g data-s="${q}" style="cursor:pointer"><rect x="18" y="${y-62}" width="186" height="114" rx="14" fill="${on?'#dff0b4':'#fff'}" stroke="${on?INK:'#b9cbd5'}" stroke-width="2.5"/><g transform="translate(66 ${y-4})">${icon(q,on)}</g>${tb(150,y-14,n,INK,n.length>3?16:19)}${tb(150,y+18,on?'した':'していない',on?GR:GY,16)}</g>`});
 // 顕微鏡の視野
 let z=`<circle cx="${CX}" cy="${CY}" r="${RV}" fill="${mix('#f4f3e6','#fdf3f6',s)}"/>`;
 const nc=mix('#dcd8bb',CH,s),wc=mix('#a9ad84','#9a8f80',s),spd=1+.42*sep,w=tip?17:20,h=tip?19:61;
 for(let l=2;l>=0;l--){const vis=l===0?1:un*(1-half*.4);if(vis<.02)continue;let g='';LAY[M.at][l].forEach((c,n)=>{const x=CX+(c.x+c.ox*un+[0,14,-11][l]*un)*(tip?spd:1+.22*sep)+c.ox*sep*.7,y=CY+(c.y+c.oy*un+[0,-16,12][l]*un)*(tip?spd:1+.12*sep)+c.oy*sep*.5;if(Math.hypot(x-CX,y-CY)>RV+(tip?26:70))return;
   const ro=c.rot*(tip?.25+sep*.75:.12),hot=good&&l===0&&c.k&&sep>.9;g+=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ro)})" ${hot?`data-c="${n}" style="cursor:pointer"`:''}><rect x="${-w}" y="${-h}" width="${2*w}" height="${2*h}" rx="6" fill="${mix('#f0eecd','#fbe9ef',s)}" fill-opacity="${(.55+.35*sep).toFixed(2)}" stroke="${wc}" stroke-width="2"/>${mini(c.k,nc)}${c.k===4?ln(-w+2,0,w-2,0,wc,2):''}${hot&&M.found.includes(n)?`<circle r="27" fill="none" stroke="${n===M.pick?OR:GR}" stroke-width="4.5"/>`:''}${hot?'<circle r="24" fill="transparent"/>':''}</g>`});z+=op(vis,g)}
 if(un>.02)z+=`<circle cx="${CX}" cy="${CY}" r="${RV}" fill="#8f8a68" opacity="${(un*(.3-half*.25)).toFixed(3)}"/>`;
 o+=`<clipPath id="hrccp"><circle cx="${CX}" cy="${CY}" r="${RV}"/></clipPath><g clip-path="url(#hrccp)">${z}</g><circle cx="${CX}" cy="${CY}" r="${RV}" fill="none" stroke="${INK}" stroke-width="7"/>`+tx(CX,440,'顕微鏡で見たようす',INK,17);
 $('hrc1').innerHTML=o;sp();$('hrcs').querySelectorAll('button').forEach(b=>press(b,M[b.dataset.k]));
 const c=M.pick>=0&&LAY.tip[0][M.pick],W=[];
 if(!M.a)W.push('<b>塩酸であたためていない</b>：細胞どうしがくっついたままなので、押しても広がらず、重なって見えます。');
 if(!M.s)W.push('<b>染色していない</b>：核や染色体がすき通っていて、ほとんど見えません。');
 if(!M.p)W.push('<b>押しつぶしていない</b>：細胞が何重にも重なって、1つ1つが見分けられません。');
 put('hrcsay',good?(tip?(c?`<b>${KN[c.k]}</b>です。（見つけた数：${M.found.length}個）<br>ほかの細胞もさがしてみよう。`:'細胞が1枚に広がり、核や染色体がはっきり見えます。<b>染色体が見える細胞をさがして、押してみよう。</b>'):'細胞は大きく、どれも<b>丸い核</b>が1つ見えるだけです。先端からはなれた所では、細胞分裂がほとんど行われていません。'):W.length===3?'まだ何もしていないので、何が見えているのか分かりません。左の絵か、操作のボタンを押してみよう。':W.join('<br>'))};
animate($('hrc1'),step);
parts.rootslide={get:()=>({ac:M.a,s:M.s,p:M.p,at:M.at}),start:d=>{if(d){M.a=d.ac;M.s=d.s;M.p=d.p;M.at=d.at}M.V={a:+M.a,s:+M.s,p:+M.p};M.found=[];M.pick=-1;M.key='';step(0)}};
}

/* ---- 4. 無性生殖と有性生殖 ---- */
{
// 遺伝子は4か所。1＝形質が現れやすいほう。皮の色（1赤 0黄）・形（1丸 0長い）・大きさ（1大 0小）・病気（1強い 0弱い）
const A=[[0,0],[1,0],[1,0],[0,0]],B=[[1,0],[0,0],[1,0],[1,0]],BC=[['#c2453d','#f3c0b4'],['#1f6fd0','#b7d3f2'],['#1f8a4c','#b9dfc2'],['#7a4bb0','#d9c8ec']];
const ph=g=>g.map(p=>+(p[0]||p[1]));
const M={k:'as',kids:[],n:0,sick:0,ill:false,key:''};
const sk=btns('hrdk',[['as','いもを植える<br>（無性生殖）'],['se','受粉させて種子をまく<br>（有性生殖）']],()=>M.k,k=>{if(k!==M.k){M.k=k;clear()}});
const clear=()=>{M.kids=[];M.n=0;M.sick=0;M.ill=false};
const pick=p=>p[Math.random()<.5?0:1];
$('hrdgo').onclick=()=>{clear();if(M.k==='as')M.kids=Array.from({length:6},()=>A.map(p=>[...p]));else{let s,v;do{M.kids=Array.from({length:6},()=>A.map((p,i)=>[pick(p),pick(B[i])]));s=M.kids.filter(g=>ph(g)[3]).length;v=new Set(M.kids.map(g=>ph(g).slice(0,3).join())).size}while(s<2||s>4||v<3)}if(calm)M.n=6};
$('hrdil').onclick=()=>{if(M.n>=6)M.ill=true};
const pot=(g,sick,lab)=>{const[c,r,z,st]=ph(g),bad=st?0:sick,s=z?1:.74,rx=(r?25:35)*s,ry=(r?22:16)*s,f=mix(c?'#c9716c':'#e8cd8c','#7d6a4c',bad),e=mix(c?'#7d3230':'#a07b34','#4a3a24',bad),lf=mix('#7db648','#a58a52',bad),dr=bad*16;let o='';
 o+=P(`M0 ${f1(-ry+2)}C2 -34 -2 -40 0 -52`,'none',mix('#5f8f2c','#8a6f3c',bad),4);
 for(const[x,y,a]of[[-3,-40,-62],[3,-38,62],[0,-50,0]])o+=`<g transform="translate(${x} ${y+dr*.3}) rotate(${f1(a+Math.sign(a||.4)*dr*4)})">${P('M0 0C-10 -8 -9 -22 0 -29C9 -22 10 -8 0 0Z',lf,mix('#4f7a24','#6b5528',bad),2)}</g>`;
 o+=EL(0,6,rx,ry,f,e,2.5);for(const[x,y]of[[-.5,-.2],[.15,.35],[.45,-.25],[-.1,-.55]])o+=P(`M${f1(x*rx-3)} ${f1(6+y*ry)}q3 3 6 0`,'none',e,2);
 if(bad>.2)for(const[x,y,q]of[[-.3,.3,5],[.35,.1,6],[0,-.3,4]])o+=C(x*rx,6+y*ry,q*bad,'#3f3020','none',0);return o};
const bar=g=>[0,1].map(j=>`<rect x="${j*17-15}" y="-37" width="13" height="74" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`+g.map((p,i)=>`<rect x="${j*17-13.5}" y="${-31+i*16}" width="10" height="13" rx="2" fill="${BC[i][p[j]?0:1]}"/>`).join('')).join('');
const XY=[[112,262],[312,262],[512,262],[112,376],[312,376],[512,376]];
const step=dt=>{if(M.kids.length&&M.n<6)M.n=Math.min(6,M.n+dt*3.2);if(M.ill&&M.sick<1)M.sick=calm?1:Math.min(1,M.sick+dt/1.6);
 const k=[M.k,M.n,M.sick,M.kids.join()].join('|');if(k===M.key)return;M.key=k;
 const se=M.k==='se',full=M.n>=6;let o=card();
 const par=(x,g,s,q)=>op(q,G(x-32,97,1.1,pot(g,0))+G(x+42,84,1.05,bar(g))+tx(x,150,s,INK,16));
 o+=par(se?170:310,A,se?'親ア':'親',1);if(se)o+=par(450,B,'親イ',1)+tx(310,100,'×',INK,30);
 o+=tx(se?170+72:382,34,'遺伝子',GY,14,'middle');
 o+=`<rect x="14" y="184" width="592" height="252" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(44,207,'子',INK,17);
 o+=arr(310,158,310,181,GY,5);
 if(!M.kids.length)o+=tx(310,315,'「子をつくる」を押そう',GY,18);
 M.kids.forEach((g,i)=>{const s=ss(i*.9,i*.9+1.1,M.n);if(s<.02)return;const[x,y]=XY[i],dead=M.sick>.9&&!ph(g)[3];o+=G(x-34,y+6,.95*s,pot(g,M.sick))+G(x+42,y,.92*s,bar(g));if(M.sick>.9)o+=tx(x+42,y+50,dead?'かれた':'残った',dead?RC:GR,15)});
 $('hrd1').innerHTML=o;sk();$('hrdil').disabled=!full||M.ill;name('hrdgo',M.kids.length?'もう一度つくる':'子をつくる');
 const live=M.kids.filter(g=>ph(g)[3]).length;
 cellsV('hrdc',[['子の遺伝子',!full?'？':se?'いろいろ':'全部、親と同じ'],['病気のあと',M.sick<1?'？':`${live}個が残った`]]);
 put('hrdsay',M.sick>=1?(se?`子によって遺伝子がちがうので、病気に強いものが<b>${live}個</b>残りました。形質がいろいろあると、環境が変わっても<b>生き残るものが出やすい</b>のが、有性生殖の利点です。`:'親が病気に弱いと、子も全部弱いので、<b>すべてかれて</b>しまいました。環境が変わったときに弱いのが、無性生殖の弱点です。')
 :full?(se?'子は、両親から<b>遺伝子を半分ずつ</b>受けつぎます。組み合わせがちがうので、色や形がいろいろになりました。<br>次は、病気をはやらせてみよう。':'右のしまもよう（遺伝子）は、<b>全部親と同じ</b>です。だから、色も形も大きさもそろいます。よい品種を、そのままふやしたいときに便利です。<br>次は、病気をはやらせてみよう。')
 :(se?'<b>有性生殖</b>：両親の生殖細胞が<b>受精</b>して、子ができるふえ方です。花をさかせてできた種子をまきます。':'<b>無性生殖</b>：受精しないで、体の一部が分かれて新しい個体になるふえ方です。植物が体の一部からふえることを<b>栄養生殖</b>といいます。<br>ほかに、イチゴのほふく茎や、ゾウリムシの分裂などがあります。')+'<br>※ 図のしまもようは<b>遺伝子</b>です。しま1つが1つの遺伝子で、対になっています。')};
animate($('hrd1'),step);
parts.asexual={get:()=>({k:M.k}),start:d=>{if(d)M.k=d.k;clear();M.key='';step(0)}};
}

/* ---- 5. 減数分裂と受精 ---- */
{
// 染色体は {k:形の番号, c:色}。母の細胞・父の細胞は、同じ k が2本ずつ
const GN=['親','子','孫','ひ孫'],F1='#1f6fd0',F2='#86b9ee';
const M={n:4,m:'ok',p:0,run:false,g:0,mo:[],fa:[],pk:[],hist:[],key:''};
const init=()=>{M.g=0;M.p=0;M.run=false;M.hist=[M.n];M.mo=mk(M.n,'#cf2438','#f59aa6');M.fa=mk(M.n,F1,F2);roll()};
const mk=(n,a,b)=>Array.from({length:n},(_,i)=>({k:Math.floor(i*M.n/n/2),c:i%2?b:a}));
const roll=()=>{M.pk=[0,1].map(()=>M.mo.map((_,i)=>i%2?null:Math.random()<.5).map((v,i,a)=>i%2?!a[i-1]:v))};
const zyg=()=>{const s=(L,q)=>L.filter((_,i)=>M.m==='no'||q[i]);return[...s(M.mo,M.pk[0]),...s(M.fa,M.pk[1])].sort((a,b)=>a.k-b.k)};
inp('hren',v=>{M.n=v;init();setv('hret',0,1)});
inp('hret',v=>{M.p=v/100;M.run=false});
const sm=btns('hrem',[['ok','減数分裂をする'],['no','もし、しなかったら']],()=>M.m,k=>{if(k!==M.m){M.m=k;init();setv('hret',0,1)}});
$('hrego').onclick=()=>{if(M.run){M.run=false;return}if(M.p>=1){if(M.g>=2)init();else{const z=zyg();M.g++;M.hist.push(z.length);M.mo=z;M.fa=mk(z.length,F1,F2);M.p=0;roll()}setv('hret',0,1);if(calm)M.p=1;else M.run=true}else if(calm){M.p=1;setv('hret',100,1)}else M.run=true};
// 細胞の中の置き場所（m 本を半径 r の中に）
const slot=(i,m,r)=>{const c=m<=2?m:Math.min(m,2*Math.ceil(Math.sqrt(m*1.5)/2)),row=Math.ceil(m/c),y=Math.floor(i/c),n=y===row-1?m-c*(row-1):c,q=m>8?1.24:1.45,dx=Math.min(q*r/c,20),dy=q*r/row;return{x:(i%c-(n-1)/2)*dx,y:(y-(row-1)/2)*dy,l:Math.min(dy*.4,r*.36),w:Math.min(8,dx*.5)}};
const bar=(x,y,l,w,k,c)=>{const L=Math.max(1.5,l*(1-.19*k));return ln(x,y-L,x,y+L,mix(c,'#000000',.5),w+2.4)+ln(x,y-L,x,y+L,c,w)};
const step=dt=>{if(M.run){M.p=Math.min(1,M.p+dt/4.2);setv('hret',M.p*100);if(M.p>=1)M.run=false}
 const k=[M.n,M.m,M.p,M.g,M.run,M.pk].join();if(k===M.key)return;M.key=k;
 const p=M.p,ok=M.m==='ok',N=M.mo.length,GA=ok?N/2:N,a=ss(.08,.45,p),b=ss(.55,.9,p),PR=60,GRr=40,ZR=56,Z=[310,322];let o=card();
 const side=[{x:150,L:M.mo,e:[232,214],w:[78,214],n:'卵',f:'#fdeadb',s:'#c98a2b'},{x:470,L:M.fa,e:[388,214],w:[542,214],n:'精子',f:'#e6f0fa',s:'#5b86b5'}];
 const who=M.g?['その子','別の相手']:['母','父'];let rods='';
 side.forEach((s,j)=>{const cy=80;o+=C(s.x,cy,PR,s.f,s.s,4)+tx(j?s.x+72:s.x-72,46,who[j],INK,17,j?'start':'end');
  o+=tx(j?s.x+72:s.x-72,72,N+'本',INK,20,j?'start':'end');
  if(a>.01){const gx=lerp(s.e[0],Z[0]+(j?20:-20),b),gy=lerp(s.e[1],Z[1],b);
   if(b<.99){let cell='';if(j){const t=b*18;cell+=P(`M${f1(gx+GRr*.8)} ${f1(gy+6)}q14 ${f1(-12+Math.sin(t)*8)} 26 0t26 ${f1(4-Math.sin(t)*8)}`,'none','#5b86b5',4)}cell+=C(gx,gy,j?GRr*.92:GRr*1.06,s.f,s.s,4);o+=op(a*(1-ss(.7,.95,b)),cell)}
   if(ok)o+=op(a*.45*(1-b*.6),C(s.w[0],s.w[1],GRr,s.f,s.s,3));
   if(b<.15)o+=op(a,arr(s.x+(j?-20:20),144,s.e[0]+(j?8:-8),170,GY,4)+(ok?arr(s.x+(j?22:-22),142,s.w[0]+(j?-12:12),170,'#b9cbd5',4):''))+op(a*(1-b*6),tx(s.e[0],274,`${s.n}：${GA}本`,INK,17)+(ok?tx(s.w[0],274,'もう一方',GY,14):''))}
  let gi=0,wi=0;const z=zyg();
  s.L.forEach((r,i)=>{const q=slot(i,N,PR),x0=s.x+q.x,y0=cy+q.y,go=!ok||M.pk[j][i];rods+=op(a>.02?.28:1,bar(x0,y0,q.l,q.w,r.k,r.c));if(a<=.01)return;
   if(go){const u=slot(gi++,GA,GRr),zi=z.indexOf(r),v=slot(zi,z.length,ZR),x1=lerp(x0,s.e[0]+u.x,a),y1=lerp(y0,s.e[1]+u.y,a);rods+=bar(lerp(x1,Z[0]+v.x,b),lerp(y1,Z[1]+v.y,b),lerp(lerp(q.l,u.l,a),v.l,b),lerp(lerp(q.w,u.w,a),v.w,b),r.k,r.c)}
   else{const u=slot(wi++,GA,GRr);rods+=op(.4*(1-b*.6),bar(lerp(x0,s.w[0]+u.x,a),lerp(y0,s.w[1]+u.y,a),lerp(q.l,u.l,a),lerp(q.w,u.w,a),r.k,r.c))}})});
 {const gh=(x,y,r,s,q)=>op(q,C(x,y,r,'none','#a9bac4',2.5,'stroke-dasharray="6 7"')+tx(x,y+6,s,GY,15));o+=gh(232,214,GRr,'卵',1-a*2)+gh(388,214,GRr,'精子',1-a*2)+gh(Z[0],Z[1],ZR,'受精卵',1-ss(.3,.7,b))}
 if(b>.4)o+=op(ss(.4,.9,b),C(Z[0],Z[1],ZR,'#f2f6d8','#6f8f3a',5)+tx(Z[0]+ZR+14,Z[1]-6,'受精卵',INK,17,'start')+tx(Z[0]+ZR+14,Z[1]+20,2*GA+'本',M.m==='no'?RC:GR,22,'start'));
 o+=rods;
 // 世代ごとの数
 const H=[...M.hist,...(p>=1?[2*GA]:[])];o+=`<rect x="60" y="390" width="500" height="46" rx="12" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`;
 for(let i=0;i<4;i++){const x=122+125*i,v=H[i];o+=tb(x,420,`${GN[i]} ${v?v+'本':'？'}`,v?(i&&v!==H[0]?RC:INK):'#a5b4bd',18);if(i<3)o+=arr(x+50,413,x+74,413,'#8a9aa3',3.5)}
 $('hre1').innerHTML=o;sm();$('hreno').textContent=M.n+'本';
 name('hrego',M.run?'止める':p>=1?(M.g>=2?'はじめの親にもどる':'受精卵が育って、次の親になる'):p>0?'続きを進める':'生殖細胞をつくって受精');
 cellsV('hrec',[['体の細胞',N+'本'],['生殖細胞',a>.9?GA+'本':'？'],['受精卵',b>.9?2*GA+'本':'？']]);
 put('hresay',b>.9?(ok?`${GA}本 ＋ ${GA}本 ＝ <b>${N}本</b>。親と同じ数にもどりました。子は、両親から<b>染色体を半分ずつ</b>受けつぎます。<br>何度もくり返すと、受けつぐ染色体の<b>組み合わせ</b>が変わります。`:`${N}本 ＋ ${N}本 ＝ <b>${2*N}本</b>。染色体の数が2倍になってしまいました。これでは、代を重ねるたびにふえ続けます。だから、<b>減数分裂が必要</b>です。`)
  :a>.5?(ok?`対になっている2本が分かれて、別々の生殖細胞に入ります。生殖細胞の染色体の数は、体の細胞の<b>半分</b>です。この分裂を<b>減数分裂</b>といいます。`:'これは、<b>実際には起こらない</b>「もしも」の場合です。生殖細胞にも、体の細胞と同じ数の染色体が入っています。')
  :'体の細胞には、同じ形・同じ大きさの染色体が<b>2本ずつ</b>（対になって）あります。卵や精子などの<b>生殖細胞</b>には、何本入るでしょうか。')};
animate($('hre1'),step);
parts.meiosis={get:()=>({n:M.n,m:M.m}),start:d=>{if(d){M.n=d.n;M.m=d.m}init();M.key='';setv('hren',M.n,1);setv('hret',0,1);step(0)}};
}

/* ---- 6. 花粉管と受精 ---- */
{
const bez=(a,b,c,d,n)=>Array.from({length:n},(_,i)=>{const t=(i+1)/n,u=1-t;return[0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])});
const PT=[[170,84]];for(let i=1;i<=40;i++)PT.push([170,84+i*3.6]);
PT.push(...bez([170,228],[168,252],[112,262],[112,308],36),...bez([112,308],[112,362],[150,396],[182,356],36));
const LEN=[0];for(let i=1;i<PT.length;i++)LEN.push(LEN[i-1]+Math.hypot(PT[i][0]-PT[i-1][0],PT[i][1]-PT[i-1][1]));const TL=LEN.at(-1);
const at=u=>{const l=clamp(u,0,1)*TL;let i=1;while(i<PT.length-1&&LEN[i]<l)i++;const q=(l-LEN[i-1])/(LEN[i]-LEN[i-1]);return[lerp(PT[i-1][0],PT[i][0],q),lerp(PT[i-1][1],PT[i][1],q)]};
const tube=u=>{const l=u*TL;let d=`M${PT[0]}`;for(let i=1;i<PT.length&&LEN[i]<l;i++)d+=`L${f1(PT[i][0])} ${f1(PT[i][1])}`;return d+'L'+at(u).map(f1).join(' ')};
const M={u:0,run:false,f:0,t:0,key:''};
dragOn('hrf1','hrfh',p=>{if(M.f>0)return;let b=0,m=1e9;const l=M.u*TL;for(let i=0;i<PT.length;i++){if(Math.abs(LEN[i]-l)>70)continue;const d=Math.hypot(PT[i][0]-p.x,PT[i][1]-p.y);if(d<m){m=d;b=i}}M.u=lerp(M.u,LEN[b]/TL,.6)},()=>{M.run=false},()=>{if(M.u>.985)M.u=1});
$('hrfgo').onclick=()=>{if(M.u>=1&&M.f>=1){M.u=0;M.f=0;M.t=0;setv('hrft',0,1)}else if(calm){M.u=1;M.f=1}else M.run=!M.run};
inp('hrft',v=>{M.t=v});
const step=dt=>{if(M.run&&M.u<1)M.u=Math.min(1,M.u+dt/4.5);if(M.u>=1&&M.f<1){M.run=false;M.f=calm?1:Math.min(1,M.f+dt/2.6)}
 const k=[M.u,M.f,M.t,M.run].join();if(k===M.key)return;M.key=k;
 const{u,f,t}=M,gw=ss(35,100,t),wi=ss(5,45,t),CX=456,CY=206,R=142;let o=card();
 // めしべ（断面）
 const ov=lerp(1,1.13,gw),stc=mix('#a8c96a','#a58a5c',wi),fl=mix('#cfe3a0','#f0b36a',gw),fs=mix('#5f8128','#b0641e',gw);
 o+=op(1-wi*.55,P('M154 96C156 140 156 190 150 236H190C184 190 184 140 186 96Z','#dcebb4','#5f8128',2.5)+P('M140 96C136 74 154 78 170 82C186 78 204 74 200 96C190 106 150 106 140 96Z',stc,'#5f8128',2.5));
 o+=`<g transform="translate(170 312) scale(${ov.toFixed(3)}) translate(-170 -312)">${EL(170,312,86,86,fl,fs,3)}${EL(170,312,70,72,mix('#eef6d6','#fbe0b8',gw),fs,1.5)}</g>`;
 const ovc=mix('#fff7d8','#8a5a32',gw);o+=ln(196,268,206,248,mix('#7d9a3f',fs,gw),6)+EL(186,308,34,44,ovc,mix('#a88a3a','#5a3818',gw),3);
 o+=op(1-gw,C(182,336,9,'#fbd0d8',RC,2)+C(182,336,3,RC,'none',0));if(t>20)o+=op(ss(20,60,t),EL(184,312,8+6*gw,14+10*gw,'#8fc05a','#4f7a24',2));
 // 花粉と花粉管
 const pl=1-ss(30,75,t);if(u>0)o+=op(pl,`<path d="${tube(u)}" fill="none" stroke="#b0761a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${tube(u)}" fill="none" stroke="#ffe08a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);
 o+=op(1-wi*.6,C(170,72,17,'#ffcf3f','#b0761a',3)+[[-7,-5],[6,-7],[0,3],[8,5],[-8,7]].map(([x,y])=>C(170+x,72+y,1.8,'#b0761a','none',0)).join(''));
 const[hx,hy]=at(u),[sx,sy]=at(Math.max(0,u-.035));if(f<.3)o+=C(sx,u<.02?72:sy,5.5,BL,'#fff',1.8);
 if(f===0)o+=`<circle cx="${f1(hx)}" cy="${f1(hy+(u<.03?8:0))}" r="11" fill="none" stroke="${RC}" stroke-width="4"/><circle id="hrfh" class="grab" cx="${f1(hx)}" cy="${f1(hy)}" r="34" fill="transparent"/>`;
 const lab=(x,y,x2,y2,s,c=INK)=>ln(x,y,x2,y2,'#5b6f7a',2)+C(x,y,3,'#5b6f7a','none',0)+tx(x2+(x2<x?-5:5),y2+6,s,c,16,x2<x?'end':'start');
 if(t<30){o+=lab(158,68,96,48,'花粉')+lab(196,94,236,82,'柱頭')+(u>.12?lab(167,150,96,140,'花粉管','#8a5a10'):'')}
 o+=tx(170,424,gw>.5?'子房 → 果実':'子房',gw>.5?'#9a4d10':INK,17);
 if(f<1||t<30)o+=lab(208,292,268,238,'胚珠');else if(gw>.4)o+=lab(208,292,268,238,'種子','#5a3818');
 // 右：胚珠の拡大
 o+=`<path d="M212 330L${CX-R*.94} ${CY+48}" stroke="#8a9aa3" stroke-width="2" stroke-dasharray="5 5"/>`;
 let z=`<circle cx="${CX}" cy="${CY}" r="${R}" fill="${mix('#eef6d6','#fbe0b8',gw)}"/>`;
 z+=P(`M${CX-14} ${CY+116}C${CX-150} ${CY+96} ${CX-128} ${CY-128} ${CX} ${CY-128}C${CX+128} ${CY-128} ${CX+150} ${CY+96} ${CX+14} ${CY+116}`,'#fff7d8',mix('#c0a04a','#6b4420',gw),lerp(7,15,gw));
 const ap=ss(.86,1,u);if(ap>0&&t<75){const ty=lerp(CY+190,CY+98,ap);z+=op(pl,P(`M${CX-9} ${CY+200}V${f1(ty)}Q${CX} ${f1(ty-14)} ${CX+9} ${f1(ty)}V${CY+200}`,'#ffe08a','#b0761a',3))}
 const EY=CY+40,rods=(x,y,L,s=1)=>L.map(([dx,l,c])=>ln(x+dx*s,y-l*s,x+dx*s,y+l*s,mix(c,'#000000',.45),7*s)+ln(x+dx*s,y-l*s,x+dx*s,y+l*s,c,4.6*s)).join(''),EG=[[-6,11,RC],[6,7,RC]],SP=[[-6,11,BL],[6,7,BL]];
 if(t<14){const m=ss(.1,.55,f),j=ss(.55,.95,f),sy2=lerp(lerp(CY+184,CY+96,ap),EY,m);z+=C(CX,EY,40,'#fbe3e6',RC,3.5)+C(CX+lerp(0,0,j),EY,lerp(21,27,j),'#fff',RC,2);
  const ex=lerp(0,-13,Math.max(m*.9,j)),px=lerp(0,14,m);z+=rods(CX+ex,EY,EG);if(ap>.2)z+=op(1-j,C(CX+px,sy2,15,'#dceafa',BL,3))+rods(CX+px,sy2,SP,lerp(.85,1,j))}
 else{const n=t<24?2:t<34?4:0,q=ss(14,18,t),gx=ss(34,100,t);
  if(n===2)z+=[-1,1].map(d=>EL(CX,EY+d*lerp(6,17,q),32,18,'#dcefc0','#5f8f2c',3)+C(CX,EY+d*17,6.5,'#b0547f','none',0)).join('');
  if(n===4)z+=[-1,1].flatMap(d=>[-1,1].map(e=>EL(CX+e*17,EY+d*17,17,17,'#dcefc0','#5f8f2c',3)+C(CX+e*17,EY+d*17,5.5,'#b0547f','none',0))).join('');
  if(!n){const s=lerp(.42,1,gx),c=ss(50,80,t),y=lerp(EY,CY+4,gx);z+=`<g transform="translate(${CX} ${f1(y)}) scale(${s.toFixed(3)})">${P(`M-26 30C-40 ${f1(10)} ${f1(lerp(-40,-62,c))} ${f1(lerp(-30,-74,c))} ${f1(lerp(-18,-34,c))} ${f1(lerp(-42,-92,c))}C${f1(lerp(-8,-12,c))} ${f1(lerp(-46,-92,c))} -3 ${f1(lerp(-46,-60,c))} 0 ${f1(lerp(-44,-22,c))}C3 ${f1(lerp(-46,-60,c))} ${f1(lerp(8,12,c))} ${f1(lerp(-46,-92,c))} ${f1(lerp(18,34,c))} ${f1(lerp(-42,-92,c))}C${f1(lerp(40,62,c))} ${f1(lerp(-30,-74,c))} 40 10 26 30C20 ${f1(lerp(44,82,c))} -20 ${f1(lerp(44,82,c))} -26 30Z`,'#c5e39a','#5f8f2c',4)}${op(1-c,[[-14,-18],[12,-20],[0,0],[-18,8],[18,8],[-6,26],[9,24]].map(([x,y])=>C(x,y,9,'#dcefc0','#7fae48',1.6)).join(''))}</g>`}}
 o+=`<clipPath id="hrfcp"><circle cx="${CX}" cy="${CY}" r="${R}"/></clipPath><g clip-path="url(#hrfcp)">${z}</g><circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${BL}" stroke-width="6"/>`+tx(CX,42,'胚珠の中',INK,17);
 if(t<14){if(f<.5)o+=tx(CX,EY-52,'卵細胞',RC,17);else if(f>.9)o+=tx(CX,EY-52,'受精卵',GR,19);if(ap>.8&&f<.6)o+=tx(CX+28,lerp(CY+96,EY,ss(.1,.55,f))+8,'精細胞',BL,17,'start')}else o+=tx(CX,CY+R+28,t<34?'体細胞分裂をくり返す':'胚（将来、植物の体になる）',GR,17);
 $('hrf1').innerHTML=o;$('hrft').disabled=f<1;
 name('hrfgo',f>=1?'はじめからやり直す':M.run?'止める':u>0?'花粉管をさらにのばす':'花粉管をのばす');$('hrfto').textContent=f<1?'（受精すると動かせます）':t<14?'受精した':t<34?'分裂中':t<70?'胚ができる':'種子ができる';
 cellsV('hrfc',[['精細胞の染色体','半分'],['卵細胞の染色体','半分'],['受精卵の染色体',f>=1?'もとの数':'？']]);
 put('hrfsay',f<1?(u<1?'花粉が柱頭につくことを<b>受粉</b>といいます。花粉から<b>花粉管</b>がのび、その中を<b>精細胞</b>（青）が運ばれます。':'精細胞の核と、卵細胞の核が合体します。これが<b>受精</b>です。'):t<14?'<b>受精卵</b>ができました。染色体は、精細胞から半分、卵細胞から半分です。バーで時間を進めてみよう。':t<34?'受精卵は、<b>体細胞分裂</b>をくり返して、細胞の数をふやします。':t<70?'受精卵は<b>胚</b>になります。胚は、将来、植物の体になる部分です。':'<b>受精卵は胚に、胚珠は種子に、子房は果実に</b>なりました。種子が発芽すると、胚が育って新しい個体になります。このように、受精卵から体ができていく過程を<b>発生</b>といいます。')};
animate($('hrf1'),step);
parts.polltube={get:()=>({u:M.u,f:M.f,h:M.t}),start:d=>{if(d){M.u=d.u;M.f=d.f;M.t=d.h}M.run=false;M.key='';setv('hrft',M.t,1);step(0)}};
}

/* ---- 7. カエルの発生 ---- */
{
const DK='#5a4434',PA='#eadfb8',R=112;
const ST=[[8,'受精卵','1個','1','受精卵です。黒っぽいほうが上になります。ここから、体細胞分裂がくり返されます。'],[19,'2細胞','2個','1/2','縦に割れて、2つの細胞になりました。染色体の数は、どちらも受精卵と同じです。'],[30,'4細胞','4個','1/4','もう一度縦に割れて、4つになりました。指で回して、反対側も見てみよう。'],[41,'8細胞','8個','1/8','こんどは横に割れました。上の細胞は小さく、下の細胞は大きくなっています。'],[53,'16〜32細胞','16〜32個','およそ 1/20','細胞の数はふえたのに、<b>全体の大きさは受精卵とほとんど同じ</b>です。1つ1つの細胞は、どんどん小さくなります。'],[63,'細胞がさらにふえる','100個以上','とても小さい','クワの実のような形になりました。まだ全体の大きさは変わりません。'],[73,'さらに小さな細胞に','数千個以上','とても小さい','1つ1つの細胞が、見分けられないほど小さくなりました。'],[84,'体の形ができ始める','とても多い','—','全体が細長くなり、背中側に、神経のもとになるみぞができてきました。細胞が集まって、<b>組織や器官</b>をつくり始めます。'],[94,'頭と尾ができる','とても多い','—','頭と尾が区別できるようになりました。'],[101,'おたまじゃくし','とても多い','—','おたまじゃくしになりました。自分で食物をとり始める前までを、<b>胚</b>といいます。このあと、あしが生えて尾がなくなり、親と同じ体になります。']];
const M={t:0,yaw:25,run:false,key:''};
const TI=.38,rot=([x,y,z],a)=>{const c=Math.cos(a),s=Math.sin(a),X=x*c+z*s,Z=-x*s+z*c;return[X,y*Math.cos(TI)-Z*Math.sin(TI),y*Math.sin(TI)+Z*Math.cos(TI)]};
const fib=n=>Array.from({length:n},(_,i)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996;return[r*Math.cos(a),y,r*Math.sin(a)]}),F64=fib(76),F3=fib(420);
inp('hrgt',v=>{M.t=v;M.run=false});
$('hrggo').onclick=()=>{if(M.run)M.run=false;else{if(M.t>=100)M.t=0;if(calm){M.t=Math.min(100,(ST.find(s=>s[0]>M.t)||[0])[0]);setv('hrgt',M.t,1)}else M.run=true}};
let gx=0;dragOn('hrg1','hrgh',p=>{M.yaw+=(p.x-gx)*.55;gx=p.x},p=>{gx=p.x});
const crack=(pt,a,q)=>{let d='',on=false;const n=72;for(let i=0;i<=n;i++){const v=rot(pt((i/n*2-1)*q),a);if(v[2]>0){d+=`${on?'L':'M'}${f1(v[0]*R)} ${f1(-v[1]*R)}`;on=true}else on=false}return d?`<path d="${d}" fill="none" stroke="#2f2118" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`:''};
const mer=f=>w=>{const l=Math.PI/2+w*Math.PI;return[Math.cos(l)*Math.cos(f),Math.sin(l),Math.cos(l)*Math.sin(f)]},lat=y0=>w=>{const r=Math.sqrt(1-y0*y0);return[r*Math.sin(w*Math.PI),y0,r*Math.cos(w*Math.PI)]};
const berry=(F,a,h)=>{const L=F.map(p=>({v:rot(p,a),y:p[1]})).filter(p=>p.v[2]>-.05).sort((p,q)=>p.v[2]-q.v[2]),r=2.05/Math.sqrt(F.length)*R;return L.map(({v,y})=>{const c=mix(mix(PA,DK,ss(-.25,.35,y)),'#000000',(1-v[2])*.28);return`<circle cx="${f1(v[0]*(R-r*.92))}" cy="${f1(-v[1]*(R-r*.92))}" r="${f1(r)}" fill="${c}" stroke="#2f2118" stroke-opacity="${h}" stroke-width="${h>.5?2:1}"/>`}).join('')};
const step=dt=>{if(M.run){M.t=Math.min(100,M.t+dt*6.5);setv('hrgt',M.t);if(M.t>=100)M.run=false}
 const k=[M.t,M.yaw,M.run].join();if(k===M.key)return;M.key=k;
 const t=M.t,s=ST.find(s=>t<s[0]),a=M.yaw*Math.PI/180,q=(x,y)=>ss(x,y,t),mv=ss(71,78,t),cam=lerp(1,.84,mv),CX=lerp(310,370,mv),CY=lerp(222,178,mv);let o=card()+tx(310,42,s[1],INK,22),g='';
 g+=`<defs><linearGradient id="hrgg" x1="0" y1="0" x2="0" y2="1"><stop offset=".42" stop-color="${DK}"/><stop offset=".72" stop-color="${PA}"/></linearGradient><radialGradient id="hrgs" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs>`;
 const b1=q(53,57),b2=q(63,67),b3=q(73,79),b4=q(84,88),b5=q(93,97);
 if(b1<1){g+=C(0,0,R,'url(#hrgg)','#2f2118',4);if(t>8)g+=crack(mer(0),a,q(8,16));if(t>19)g+=crack(mer(Math.PI/2),a,q(19,27));if(t>30)g+=crack(lat(.32),a,q(30,38));if(t>41)g+=crack(mer(Math.PI/4),a,q(41,46))+crack(mer(-Math.PI/4),a,q(41,46));if(t>47)g+=crack(lat(.72),a,q(47,52))+crack(lat(-.3),a,q(47,52));g+=C(0,0,R,'url(#hrgs)','none',0)}
 if(b1>0&&b2<1)g+=op(b1,berry(F64,a,.9)+C(0,0,R,'url(#hrgs)','none',0));
 if(b2>0&&b3<1)g+=op(b2,C(0,0,R,'url(#hrgg)','#2f2118',3)+berry(F3,a,.35)+C(0,0,R,'url(#hrgs)','none',0));
 const sc=lerp(1,1.12,q(75,84));
 if(b3>0&&b4<1)g+=op(b3*(1-b4),`<g transform="scale(${sc.toFixed(3)} ${(2-sc).toFixed(3)})">${EL(0,0,R*1.22,R*.86,DK,'#2f2118',4)}${P('M-122 0C-122 -20 -104 -26 -84 -24C-40 -17 40 -17 88 -19C108 -20 122 -12 122 0C122 12 108 20 88 19C40 17 -40 17 -84 24C-104 26 -122 20 -122 0Z','#7b5f4f','#2f2118',3)}${P('M-108 0H110','none','#1f140e',8)}</g>`);
 if(b4>0&&b5<1)g+=op(b4*(1-b5),P('M-168 -4C-172 -44 -138 -66 -98 -60C-50 -72 20 -74 74 -52C120 -36 158 -30 196 -34C206 -32 206 -14 196 -8C160 12 122 12 96 28C52 62 -40 66 -84 40C-128 44 -162 32 -168 -4Z',DK,'#2f2118',4)+P('M-74 32C-34 52 44 48 82 22C44 14 -30 12 -74 32Z','#cdb98c','none',0)+C(-134,-18,9,'#2b1c12','#8a6f58',2.5)+P('M-94 8C-103 -4 -101 -18 -91 -26M-77 11C-86 -1 -84 -17 -74 -25','none','#1f140e',3.5)+P('M-40 -52C20 -58 80 -36 124 -24C150 -18 172 -19 188 -21','none','#8a6f58',2.5));
 if(b5>0)g+=op(b5,P('M10 -34C70 -78 200 -86 296 -10C300 -4 298 2 292 4C210 50 90 58 20 36Z','#8b7663','#4a382b',3)+P('M20 -20C90 -34 200 -30 284 -2C200 18 90 26 20 22Z',DK,'none',0)+[60,100,140,180,220].map(x=>P(`M${x} ${f1(-26+x*.05)}l12 ${f1(24-x*.04)}l-12 ${f1(22-x*.05)}`,'none','#8b7663',2)).join('')+EL(-68,0,104,66,DK,'#2f2118',4)+P('M-150 30C-120 62 -30 70 12 40C-20 36 -100 22 -150 30Z','#b9a57e','none',0)+C(-128,-22,12,'#f2e6c4','#2f2118',3)+C(-130,-22,6.5,'#15100c','none',0)+P('M-169 14C-160 22 -150 24 -142 22','none','#15100c',4)+P('M-52 16C-40 6 -40 -10 -50 -18','none','#2f2118',3)+EL(-80,-34,34,12,'#7a6250','none',0));
 o+=`<g transform="translate(${CX-lerp(0,58,ss(90,97,t))} ${CY}) scale(${cam.toFixed(3)})">${g}</g>`;
 if(t>8){const rr=(R+5)*cam,x=lerp(310,116,mv),y=lerp(222,332,mv);o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="none" stroke="${OR}" stroke-width="3" stroke-dasharray="7 7"/>`+(mv<.02||mv>.98?ln(x+rr*.7,y+rr*.7,x+rr*.7+22,y+rr*.7+(mv?8:22),OR,2.5)+tx(x+rr*.7+26,y+rr*.7+(mv?16:34),mv?'受精卵の大きさ（同じ倍率）':'受精卵の大きさ',OR,16,'start'):'')}
 if(t<73)o+=`<rect id="hrgh" class="grab" x="${CX-150}" y="${CY-125}" width="300" height="250" fill="transparent"/>`+P('M232 372Q310 398 388 372','none',GY,3)+`<path d="M226 370l14 -5l-3 13Z M394 370l-14 -5l3 13Z" fill="${GY}" stroke="${GY}"/>`+tx(310,412,'指で左右に回せる',GY,15);
 $('hrg1').innerHTML=o;$('hrgto').textContent=s[1];name('hrggo',M.run?'止める':t>=100?'はじめから進める':'時間を進める');
 cellsV('hrgc',[['細胞の数',s[2]],['細胞1個の大きさ（体積）',s[3]==='1'?'受精卵':s[3].includes('/')?'受精卵の '+s[3]:s[3]]]);put('hrgsay',s[4]+(t<8?'<br>受精卵から、体ができていく過程を<b>発生</b>といいます。':''))};
animate($('hrg1'),step);
parts.frogdev={get:()=>({h:M.t,q:M.yaw}),start:d=>{if(d){M.t=d.h;M.yaw=d.q}M.run=false;M.key='';setv('hrgt',M.t,1);step(0)}};
}

/* エンドウの形質。d：顕性か。中心が (0,0)、半径およそ r */
const WR=(()=>{let d='';for(let i=0;i<=60;i++){const a=i/60*2*Math.PI,q=.9+.075*Math.cos(a*7+.6)+.05*Math.cos(a*4+1.8);d+=(i?'L':'M')+(q*Math.cos(a)).toFixed(3)+' '+(q*Math.sin(a)).toFixed(3)}return d+'Z'})();
const pea=(x,y,r,d,kind='seed')=>{let h='';if(kind==='flower'){const f=d?'#b0509a':'#ffffff',g=d?'#8c3478':'#e9eef2',s=d?'#5f1f52':'#8a9aa3';h=`<path d="M0 .1C-.98 .05 -1.02 -.82 -.3 -.92L0 -.78L.3 -.92C1.02 -.82 .98 .05 0 .1Z" fill="${f}" stroke="${s}" stroke-width=".1"/><path d="M0 .78C-.62 .62 -.6 -.28 0 -.3C.6 -.28 .62 .62 0 .78Z" fill="${g}" stroke="${s}" stroke-width=".1"/><path d="M0 .72V.98" stroke="#5f8128" stroke-width=".18" stroke-linecap="round"/>`}
 else{const y1=kind==='seed'||d,f=y1?'#f2cf4a':'#8fc05a',s=y1?'#a07a14':'#4f7a24';h=kind==='seed'&&!d?`<path d="${WR}" fill="${f}" stroke="${s}" stroke-width=".11" stroke-linejoin="round"/><path d="M-.55 -.3Q-.2 -.05 -.35 .35M-.05 -.6Q.15 -.25 .5 -.4M0 .1Q.25 .3 .1 .62M.38 .02Q.5 .15 .62 .1" fill="none" stroke="${s}" stroke-width=".1" stroke-linecap="round"/>`:`<circle r=".95" fill="${f}" stroke="${s}" stroke-width=".11"/><ellipse cx="-.32" cy="-.38" rx=".26" ry=".16" fill="#fff" opacity=".65" transform="rotate(-35 -.32 -.38)"/>`}
 return`<g transform="translate(${f1(x)} ${f1(y)}) scale(${r})">${h}</g>`};
const gene=(x,y,g,z=17)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round;pointer-events:none">${[...g].map(c=>`<tspan style="fill:${c==='A'?RC:BL}">${c}</tspan>`).join('')}</text>`;
const srt=(a,b)=>a<=b?a+b:b+a;const half=g=>g[Math.random()<.5?0:1],child=(p,q)=>srt(half(p),half(q));
// 遺伝子の入った生殖細胞
const gam=(x,y,c,r=19,e='')=>`<g transform="translate(${f1(x)} ${f1(y)})" ${e}><circle r="${r}" fill="${c==='A'?'#fde3e6':'#e0ebf9'}" stroke="${c==='A'?RC:BL}" stroke-width="3"/><text y="${f1(r*.38)}" text-anchor="middle" style="fill:${c==='A'?RC:BL};font-size:${f1(r*1.15)}px;font-weight:900;pointer-events:none">${c}</text></g>`;

/* ---- 8. 親・子・孫 ---- */
{
const K={seed:['丸い種子','しわのある種子','丸','しわ','5474','1850','2.96'],color:['子葉が黄色','子葉が緑色','黄色','緑色','6022','2001','3.01'],flower:['赤い花','白い花','赤','白','705','224','3.15']};
const M={k:'seed',g:0,n:0,m:0,gs:[],ge:false,guess:['',''],key:''},N=40;
const sk=btns('hrhk',[['seed','種子の形'],['color','子葉の色'],['flower','花の色']],()=>M.k,k=>{if(k!==M.k){M.k=k;clear()}});
const clear=()=>{M.g=0;M.n=0;M.m=0;M.gs=[];M.guess=['','']};
$('hrhgo').onclick=()=>{if(M.g===0){M.g=1;M.n=calm?8:0}else if(M.g===1&&M.n>=8){do M.gs=Array.from({length:N},()=>child('Aa','Aa'));while(Math.abs(M.gs.filter(g=>g!=='aa').length-30)>4);M.g=2;M.m=calm?N:0}else if(M.g===2)clear()};
$('hrhv').onclick=()=>{M.ge=!M.ge};
$('hrhg').onclick=e=>{const b=e.target.closest('button');if(b)M.guess[M.g]=b.dataset.k};
const step=dt=>{if(M.g>=1&&M.n<8)M.n=Math.min(8,M.n+dt*7);if(M.g===2&&M.m<N)M.m=Math.min(N,M.m+dt*22);
 const k=[M.k,M.g,M.n,M.m,M.ge,M.guess].join();if(k===M.key)return;M.key=k;
 const q=K[M.k];let o=card();
 o+=`<rect x="14" y="14" width="592" height="112" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(48,76,'親',INK,20);
 o+=pea(200,62,30,1,M.k)+pea(440,62,30,0,M.k)+tx(320,72,'×',INK,30)+tx(200,115,q[0]+'の純系',INK,15)+tx(440,115,q[1]+'の純系',INK,15);
 if(M.ge)o+=gene(256,70,'AA',22)+gene(496,70,'aa',22);
 o+=arr(320,129,320,151,GY,5)+`<rect x="14" y="154" width="592" height="92" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(48,207,'子',INK,20);
 if(M.g>=1)for(let i=0;i<8;i++){const s=ss(i,i+1.2,M.n+.2);if(s>.02)o+=pea(116+62*i,M.ge?188:200,24*s,1,M.k)+(M.ge&&s>.8?gene(116+62*i,234,'Aa',17):'')}else o+=tx(330,207,'？',GY,30);
 o+=arr(320,249,320,271,GY,5)+(M.g>=1?tx(334,268,'自家受粉（同じ個体の花粉で受精）',GY,14,'start'):'')+`<rect x="14" y="274" width="592" height="162" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(48,362,'孫',INK,20);
 if(M.g===2)M.gs.forEach((g,i)=>{const s=clamp(M.m-i,0,1);if(s<=0)return;const x=(M.ge?96:104)+(M.ge?51.5:53)*(i%10),y=(M.ge?291:297)+37*Math.floor(i/10);o+=pea(x-(M.ge?9:0),y+2,(M.ge?12:14.5)*s,g!=='aa',M.k)+(M.ge?gene(x+16,y+8,g,14):'')});else o+=tx(330,364,'？',GY,30);
 $('hrh1').innerHTML=o;sk();press($('hrhv'),M.ge);
 const done=M.g===2&&M.m>=N,D=M.gs.filter(g=>g!=='aa').length;
 name('hrhgo',M.g===0?'子をつくる':M.g===1?'孫をつくる':'はじめにもどる');
 $('hrhp').hidden=M.g===2;put('hrhpt',M.g===0?'子の形質を予想しよう':'孫の形質を予想しよう');put('hrhg',[['a',`全部 ${q[2]}`],['b',`全部 ${q[3]}`],['c','両方出る']].map(([k,n])=>`<button data-k="${k}">${n}</button>`).join(''));
 $('hrhg').querySelectorAll('button').forEach(b=>press(b,b.dataset.k===M.guess[Math.min(1,M.g)]));
 cellsV('hrhc',[['子',M.g>=1&&M.n>=8?`全部 ${q[2]}`:'？'],['孫',done?`${q[2]} ${D}：${q[3]} ${N-D}`:'？']]);
 const ok=(i,a)=>M.guess[i]?(M.guess[i]===a?'<b>予想どおり！</b> ':'予想とちがいましたか？ '):'';
 put('hrhsay',M.g===0||M.n<8?`${q[2]}と${q[3]}のように、どちらか一方しか現れない形質を<b>対立形質</b>といいます。何代かけ合わせても同じ形質しか出ないものが<b>純系</b>です。`
  :M.g===1?ok(0,'a')+`子は全部「${q[2]}」になりました。子に現れるほうを<b>顕性形質</b>、かくれるほうを<b>潜性形質</b>といいます。<br>「${q[3]}」は、消えてしまったのでしょうか。`
  :!done?'孫ができています…':ok(1,'c')+`「${q[3]}」が、およそ<b>4分の1</b>の割合でまた現れました。${M.ge?'子は、見た目に出ない <b>a</b> をもっていたからです。<b>aa</b> になった孫だけが「'+q[3]+'」になります。':'「遺伝子を見る」を押して、理由を考えよう。'}<br>メンデルの実験では、${q[2]} ${q[4]}：${q[3]} ${q[5]}で、およそ ${q[6]}：1 でした。`)};
animate($('hrh1'),step);
parts.mendel={get:()=>({k:M.k,e:M.ge}),start:d=>{if(d){M.k=d.k;M.ge=d.e}clear();M.key='';step(0)}};
}

/* ---- 9. 遺伝子の組み合わせ ---- */
{
const X0=214,Y0=146,W=150,HH=138,GS=['AA','Aa','aa'];
const M={a:'Aa',b:'Aa',top:[0,0],lef:[0,0],sp:0,T:[0,0],L:[0,0],key:''};
const wipe=()=>{M.top=[0,0];M.lef=[0,0];M.sp=0;M.T=[0,0];M.L=[0,0];M.auto=false};
const sa=btns('hria',GS.map(g=>[g,g]),()=>M.a,k=>{M.a=k;wipe()}),sb2=btns('hrib',GS.map(g=>[g,g]),()=>M.b,k=>{M.b=k;wipe()});
// top/lef：生殖細胞を引っぱった割合（0〜1）。T/L は画面に出す値
let q0=0;grabAny('hri1','g',(k,p)=>{M.hold=k;M.auto=false;q0=k[0]==='t'?p.y-M.top[+k[1]]*2*HH:p.x-M.lef[+k[1]]*2*W},(k,p)=>{const i=+k[1];if(k[0]==='t')M.top[i]=clamp((p.y-q0)/(2*HH),0,1);else M.lef[i]=clamp((p.x-q0)/(2*W),0,1)},k=>{const L=k[0]==='t'?M.top:M.lef,i=+k[1];L[i]=L[i]>.8?1:L[i]>.3?.5:0;M.hold=''});
$('hrigo').onclick=()=>{const f=M.top.every(v=>v>=1)&&M.lef.every(v=>v>=1);if(f)wipe();else{M.top=[1,1];M.lef=[1,1]}};
const step=dt=>{M.sp=calm?1:ease(M.sp,1,dt,4);for(const[V,T]of[[M.T,M.top],[M.L,M.lef]])for(let i=0;i<2;i++)V[i]=calm?T[i]:ease(V[i],T[i],dt,M.hold?26:6);
 const k=[M.a,M.b,M.sp,M.T,M.L].join();if(k===M.key)return;M.key=k;let o=card();
 const cx=i=>X0+W*(i+.5),cy=j=>Y0+HH*(j+.5),ha=g=>g!=='aa',MX=X0+W,MY=Y0+HH,full=[...M.T,...M.L].every(v=>v>.98);
 o+=tx(MX-86,38,'親1',INK,17)+pea(MX-44,32,18,ha(M.a))+gene(MX+4,40,M.a,24)+tx(48,MY-52,'親2',INK,17)+pea(48,MY-18,18,ha(M.b))+gene(48,MY+32,M.b,24);
 // 表
 for(let j=0;j<2;j++)for(let i=0;i<2;i++){const t=M.T[i]*2>=j+.45,l=M.L[j]*2>=i+.45;o+=`<rect x="${X0+W*i}" y="${Y0+HH*j}" width="${W}" height="${HH}" fill="${t&&l?'#fffbe6':'#fff'}" stroke="${INK}" stroke-width="3"/>`}
 for(let j=0;j<2;j++)for(let i=0;i<2;i++){const t=M.T[i]*2>=j+.45,l=M.L[j]*2>=i+.45,x=cx(i),y=cy(j);if(t&&l){const g=srt(M.a[i],M.b[j]);o+=pea(x,y-16,31,ha(g))+gene(x,y+52,g,28)}else if(t)o+=gene(x-14,y+52,M.a[i],28);else if(l)o+=gene(x+14,y+52,M.b[j],28)}
 // 生殖細胞（分かれて、表の上と左に並ぶ）
 const s=ss(0,1,M.sp);
 for(let i=0;i<2;i++){const x=lerp(MX+4,cx(i),s),y=lerp(40,108,s),X=lerp(48,166,s),Y=lerp(MY+26,cy(i),s);
  if(s>.95)o+=ln(cx(i),130,cx(i),Y0+6,'#8a9aa3',3,'stroke-dasharray="2 6"')+ln(188,cy(i),X0-6,cy(i),'#8a9aa3',3,'stroke-dasharray="2 6"');
  const dy=M.T[i]*2*HH,dx=M.L[i]*2*W,mt=M.T[i]>.02&&M.T[i]<.98,ml=M.L[i]>.02&&M.L[i]<.98;
  o+=gam(x,y,M.a[i],22)+gam(X,Y,M.b[i],22);
  if(mt)o+=op(.85,gam(x,y+dy,M.a[i],22));if(ml)o+=op(.85,gam(X+dx,Y,M.b[i],22));
  if(s>.95){if(M.T[i]<.02)o+=arr(x+32,y-10,x+32,y+18,OR,4);if(M.L[i]<.02)o+=arr(X-12,Y+34,X+16,Y+34,OR,4)}
  o+=`<circle data-g="t${i}" class="grab" cx="${f1(x)}" cy="${f1(y+(M.T[i]<.98?dy:0))}" r="34" fill="transparent"/><circle data-g="l${i}" class="grab" cx="${f1(X+(M.L[i]<.98?dx:0))}" cy="${f1(Y)}" r="34" fill="transparent"/>`}
 o+=tx(X0+2*W+12,100,'生殖細胞',GY,15,'start')+tx(X0+2*W+12,120,'（1つずつ）',GY,14,'start')+tx(X0+2*W+12,MY+6,'子',INK,20,'start');
 $('hri1').innerHTML=o;sa();sb2();name('hrigo',full?'表を空にする':'表を全部うめる');
 const Z=[0,1].flatMap(j=>[0,1].map(i=>srt(M.a[i],M.b[j]))),c=g=>Z.filter(z=>z===g).length,red=L=>{L=L.filter(([,n])=>n);const d=L.every(([,n])=>n%2===0)?2:1,e=L.length===1?4:d;return L.length===1?`全部 ${L[0][0]}`:L.map(l=>l[0]).join('：')+'<br>＝ '+L.map(l=>l[1]/e).join('：')};
 const r=Z.filter(ha).length;
 cellsV('hric',[['子の遺伝子',full?red([['AA',c('AA')],['Aa',c('Aa')],['aa',c('aa')]]):'？'],['子の形質',full?red([['丸',r],['しわ',4-r]]):'？']]);
 put('hrisay',!full?'対になっている遺伝子は、<b>減数分裂</b>のときに分かれて、別々の生殖細胞に入ります。これを<b>分離の法則</b>といいます。<br>上の丸は<b>下へ</b>、左の丸は<b>右へ</b>引っぱろう。'
 :`表の4つのマスは、どれも<b>同じ起こりやすさ</b>です。`+(r===4?'<b>A</b> を1つでももっていれば「丸」なので、子は全部「丸」です。':r===0?'A をもつ子がいないので、子は全部「しわ」です。':r===3?'「しわ」になるのは <b>aa</b> だけなので、丸：しわ＝<b>3：1</b> です。':'丸：しわ＝<b>1：1</b> です。片方の親が aa のとき、この比になります。')+'<br>両親の遺伝子を変えて、比がどう変わるか調べよう。')};
animate($('hri1'),step);
parts.punnett={get:()=>({f:M.a,m:M.b}),start:d=>{if(d){M.a=d.f;M.b=d.m}wipe();M.sp=1;M.hold='';M.key='';step(0)}};
}

/* ---- 10. 3：1を確かめる ---- */
{
const MAX=1000,GX=360,GW=232,GY0=62,GH=296;
const M={L:[],q:0,old:[],key:'',last:null,t:1};
const add=n=>{if(M.q)return;M.q=Math.min(n,MAX-M.L.length);if(calm)while(M.q)one()};
const one=()=>{const a=half('Aa'),b=half('Aa');M.last=[a,b];M.L.push(a==='A'||b==='A'?1:0);M.q--;M.t=0};
$('hrj1b').onclick=()=>add(1);$('hrj10').onclick=()=>add(10);$('hrj100').onclick=()=>add(100);
$('hrjre').onclick=()=>{if(M.L.length>1){M.old.push(M.L);if(M.old.length>6)M.old.shift()}M.L=[];M.q=0;M.last=null};
const px=n=>GX+GW*Math.log10(n)/3,py=r=>GY0+GH*(1-r),path=L=>{let s=0,d='',lx=-9;L.forEach((v,i)=>{s+=v;const x=px(i+1);if(x-lx>.7||i===L.length-1){d+=(d?'L':'M')+f1(x)+' '+f1(py(s/(i+1)));lx=x}});return d};
const step=dt=>{if(M.q){M.a=(M.a||0)+dt;const n=M.q>60?Math.ceil(M.q/14):M.q>8?1:M.a>.09?1:0;if(n||M.q>60){for(let i=0;i<Math.max(1,n)&&M.q;i++)one();M.a=0}}if(M.t<1)M.t=calm?1:Math.min(1,M.t+dt*3.5);
 const k=[M.L.length,M.old.length,M.q,M.q?1:M.t,M.old.at(-1)?.length].join();if(k===M.key)return;M.key=k;
 const n=M.L.length,r=M.L.reduce((a,b)=>a+b,0);let o=card();
 // 両親と、いま選ばれた生殖細胞
 o+=gene(62,42,'Aa',22)+tx(62,64,'親1',GY,14)+gene(262,42,'Aa',22)+tx(262,64,'親2',GY,14);
 if(M.last){const e=M.q?1:ss(0,1,M.t);o+=gam(lerp(62,138,e),lerp(36,44,e),M.last[0],18)+gam(lerp(262,186,e),lerp(36,44,e),M.last[1],18)+(e>.9?tx(162,94,'→ '+(M.last.includes('A')?'丸':'しわ'),M.last.includes('A')?'#8a6a08':'#4a5a8a',18):'')}else o+=tx(162,50,'×',INK,26);
 // 子。10個ずつの列で並べる
 o+=`<rect x="16" y="106" width="300" height="298" rx="12" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`;
 const cn=n<=40?8:n<=160?16:n<=420?25:32,g=284/cn,s=Math.min(g*.42,14);let a='',b='';
 M.L.forEach((v,i)=>{const x=24+g*(i%cn+.5),y=113+g*(Math.floor(i/cn)+.5);if(n<=160)a+=pea(x,y,s,v);else{const h=`M${f1(x-s)} ${f1(y)}a${f1(s)} ${f1(s)} 0 1 0 ${f1(2*s)} 0a${f1(s)} ${f1(s)} 0 1 0 ${f1(-2*s)} 0Z`;if(v)a+=h;else b+=h}});
 o+=n<=160?a:`<path d="${a}" fill="#f2cf4a" stroke="#a07a14" stroke-width=".8"/><path d="${b}" fill="#5f6fae" stroke="#38447a" stroke-width=".8"/>`;
 o+=n>160?C(52,426,7,'#f2cf4a','#a07a14',1)+tx(64,432,'丸',INK,16,'start')+C(112,426,7,'#5f6fae','#38447a',1)+tx(124,432,'しわ（青色でかいてあります）',INK,15,'start'):tx(166,432,n?`子 ${n}個`:'ボタンを押して、子をつくろう',n?INK:GY,16);
 // グラフ
 o+=`<rect x="${GX}" y="${GY0}" width="${GW}" height="${GH}" fill="#fff" stroke="${INK}" stroke-width="2"/>`+tx(GX+GW/2,30,'丸の割合',INK,17)+tx(GX+GW/2,51,'赤い点線が 3：1',RC,14);
 for(const v of[0,.25,.5,.75,1])o+=(v%1?ln(GX,py(v),GX+GW,py(v),v===.75?RC:'#d5e0e6',v===.75?3:1.5,v===.75?'stroke-dasharray="8 6"':''):'')+tx(GX-6,py(v)+5,v*100+'%',v===.75?RC:GY,13,'end');
 for(const v of[1,10,100,1000])o+=(v>1&&v<1000?ln(px(v),GY0,px(v),GY0+GH,'#d5e0e6',1.5):'')+tx(px(v)-(v===1000?8:0),GY0+GH+20,v+'個',GY,13);
 o+=tx(GX+GW/2,GY0+GH+42,'子の数（右ほど多い）',INK,15);
 M.old.forEach(L=>{o+=`<path d="${path(L)}" fill="none" stroke="#9fb3bf" stroke-width="2.5" stroke-linejoin="round"/>`});
 if(n)o+=`<path d="${path(M.L)}" fill="none" stroke="${GR}" stroke-width="4" stroke-linejoin="round"/>`+C(px(n),py(r/n),7,GR,'#fff',2.5);
 $('hrj1').innerHTML=o;const w=n-r;
 cellsV('hrjc',[['丸',r+'個'],['しわ',w+'個'],['丸：しわ',w?`${(r/w).toFixed(2)}：1`:n?`${r}：0`:'？']]);
 const mx=n>=MAX;['hrj1b','hrj10','hrj100'].forEach(i=>$(i).disabled=mx);
 put('hrjsay',!n?'1個の子がどちらになるかは、<b>やってみるまで分かりません</b>。Aa の親からは、A と a が同じ確率で選ばれます。'+(M.old.length?'<br>灰色は、前にやったときの線です。':''):n<20?'子が少ないうちは、3：1から<b>大きくずれる</b>ことがあります。4個つくれば必ず3個と1個、というわけではありません。':n<200?'線が上下にゆれながら、<b>75％</b>（3：1）の近くに集まってきました。もっとふやしてみよう。':'子の数が多くなると、<b>3：1にとても近く</b>なります。メンデルは、何千個もの種子を数えて、この規則に気づきました。<br>「0個からもう一度」で、別の線もかいてくらべよう。')};
animate($('hrj1'),step);
parts.ratio31={get:()=>({}),start:()=>{M.L=[];M.old=[];M.q=0;M.last=null;M.t=1;M.key='';step(0)}};
}

/* ---- 11. 親の遺伝子を当てる ---- */
{
const PN={aa:'しわ',Aa:'丸',AA:'丸'};
const M={g:'Aa',w:'aa',kids:[],n:0,ans:'',ok:0,no:0,key:''};
const next=()=>{M.g=Math.random()<.5?'AA':'Aa';M.kids=[];M.n=0;M.ans=''};
const sp=btns('hrkp',[['aa','しわ（aa）'],['Aa','丸（Aa）'],['AA','丸（AA）']],()=>M.w,k=>{if(k!==M.w&&!M.ans){M.w=k;M.kids=[];M.n=0}});
const sa=btns('hrka',[['AA','AA だ！'],['Aa','Aa だ！']],()=>M.ans,k=>{if(M.ans||!M.kids.length)return;M.ans=k;M.ok+=k===M.g;M.no++});
$('hrkgo').onclick=()=>{if(M.kids.length<32&&!M.ans){for(let i=0;i<8;i++)M.kids.push(child(M.g,M.w));if(calm)M.n=M.kids.length}};
$('hrknx').onclick=next;
const step=dt=>{if(M.n<M.kids.length)M.n=Math.min(M.kids.length,M.n+dt*12);
 const k=[M.g,M.w,M.n,M.kids.length,M.ans,M.no].join();if(k===M.key)return;M.key=k;
 const n=M.kids.length,sh=M.kids.filter(g=>g==='aa').length,done=M.n>=n&&n>0;let o=card();
 o+=`<rect x="14" y="14" width="592" height="146" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`;
 o+=pea(190,72,40,1)+(M.ans?gene(190,142,M.g,26):tx(190,143,'？',RC,28))+tx(310,84,'×',INK,34)+pea(430,72,40,M.w!=='aa')+gene(430,142,M.w,26);
 if(!M.ans)o+=tb(190,84,'？','#7a5a08',34);
 o+=tx(74,82,'正体不明',INK,16)+tx(536,82,'相手',INK,16)+arr(310,163,310,187,GY,5);
 o+=`<rect x="14" y="190" width="592" height="246" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(48,218,'子',INK,19);
 if(!n)o+=tx(310,322,'「かけ合わせて子を8個つくる」を押そう',GY,17);
 M.kids.forEach((g,i)=>{const s=clamp(M.n-i,0,1);if(s>0)o+=pea(100+62*(i%8),232+52*Math.floor(i/8)+2,21*s,g!=='aa')});
 $('hrk1').innerHTML=o;sp();sa();$('hrkp').querySelectorAll('button').forEach(b=>b.disabled=!!M.ans);$('hrka').querySelectorAll('button').forEach(b=>b.disabled=!done||!!M.ans);$('hrkgo').disabled=n>=32||!!M.ans;$('hrknx').hidden=!M.ans;
 name('hrkgo',n>=32?'これ以上はつくれません':n?'さらに8個つくる':'かけ合わせて子を8個つくる');
 cellsV('hrkc',[['子',done?`丸 ${n-sh}：しわ ${sh}`:'？'],['正解した数',`${M.ok} / ${M.no}問`]]);
 const why=M.w==='AA'?'相手が AA だと、？ が AA でも Aa でも、子は<b>全部「丸」</b>です。これでは見分けられないので、相手は <b>aa</b> がよいです。':M.g==='Aa'?(M.w==='aa'?'Aa × aa からは、丸：しわ＝<b>1：1</b> でできます。':'Aa × Aa からは、丸：しわ＝<b>3：1</b> でできます。')+(sh?' 「しわ」が1個でも出れば、？ は <b>a</b> をもっています。':'今回は、たまたま「しわ」が出ませんでした。子をふやすと、たしかめられます。'):`AA × ${M.w} からできる子は、必ず A をもつので、<b>全部「丸」</b>です。`;
 put('hrksay',M.ans?(M.ans===M.g?'<b>正解！</b> ':'<b>ざんねん。</b> ')+`？ は <b>${M.g}</b> でした。${why}`:!n?'見た目は同じ「丸」でも、遺伝子は <b>AA</b> と <b>Aa</b> の2通りあります。どの相手を選べば、見分けられるかな？':!done?'子ができています…':sh?'「しわ」の子が出ました。「しわ」は <b>aa</b> です。？ の親からも <b>a</b> を1つもらったことになります。？ の遺伝子は？':M.w==='AA'?'全部「丸」でした。でも、相手が AA のとき、？ が Aa だったら、子はどうなるはずですか。<b>相手を変える</b>ことも考えよう。':n<16?'全部「丸」です。でも、まだ8個だけです。<b>たまたま</b>かもしれないので、子をふやしてみよう。':`${n}個とも「丸」でした。？ が Aa だったら、「しわ」も出るはずです。？ の遺伝子は？`)};
animate($('hrk1'),step);
parts.testpea={get:()=>({q:M.w}),start:d=>{if(d)M.w=d.q;M.ok=0;M.no=0;next();M.key='';step(0)}};
}

/* ---- 12. 自家受粉をくり返す ---- */
{
// 1代分は {v:[AA,Aa,aa] の整数の比, w:次の代へまいた種子（all 全部／rd 丸だけ）}
const X0=88,BW=420,BH=44,Y=i=>54+104*i,NM=['孫','ひ孫','その次','さらに次'],FC=['#fbd0d5','#e6d9f2','#cfe0f6'],GN=['AA','Aa','aa'];
const M={w:'all',L:[],p:1,key:''};
const gcd=(a,b)=>b?gcd(b,a%b):a,sum=v=>v[0]+v[1]+v[2],red=v=>{const g=v.reduce(gcd);return v.map(x=>x/g)},frac=(a,b)=>{const g=gcd(a,b);return a?`${a/g}/${b/g}`:'0'};
const self=(v,w)=>red([4*v[0]+v[1],2*v[1],(w==='all'?4*v[2]:0)+v[1]]);   // AA→AA、Aa→AA・Aa・aa が1：2：1、aa→aa
const init=()=>{M.L=[{v:[1,2,1]}];M.p=1};
const sw=btns('hrns',[['all','全部まく'],['rd','「丸」だけまく']],()=>M.w,k=>{if(M.p>=1)M.w=k});
$('hrngo').onclick=()=>{if(M.p<1)return;if(M.L.length>3)return init();const c=M.L.at(-1);c.w=M.w;M.L.push({v:self(c.v,M.w)});M.p=calm?1:0};
$('hrnbk').onclick=()=>{if(M.p>=1&&M.L.length>1){M.L.pop();M.w=M.L.at(-1).w}};
const step=dt=>{if(M.p<1)M.p=Math.min(1,M.p+dt/2.2);
 const n=M.L.length,k=[M.w,n,M.p,M.L.map(c=>c.v+'/'+c.w)].join();if(k===M.key)return;M.key=k;let o=card()+tx(566,36,'丸：しわ',INK,15);
 // 帯から次の帯への流れ
 for(let i=0;i<n-1;i++){const{v,w}=M.L[i],S=sum(v),T=S-(w==='rd'?v[2]:0),last=i===n-2,q=last?ss(0,.7,M.p):1,y1=Y(i)+BH,y2=Y(i+1);if(q<=0)continue;let f='',a=0;
  const W=[[v[0],0],[v[1]/4,0],[v[1]/2,1],[v[1]/4,2],...(w==='rd'?[]:[[v[2],2]])];let b=0;for(const[u,c]of W){const x1=X0+BW*a/S,x2=X0+BW*(a+u)/S,z1=X0+BW*b/T,z2=X0+BW*(b+u)/T,m=(y1+y2)/2;f+=`<path d="M${f1(x1)} ${y1}C${f1(x1)} ${m} ${f1(z1)} ${m} ${f1(z1)} ${y2}H${f1(z2)}C${f1(z2)} ${m} ${f1(x2)} ${m} ${f1(x2)} ${y1}Z" fill="${FC[c]}" stroke="#fff" stroke-width="1.5"/>`;a+=u;b+=u}
  o+=`<clipPath id="hrncp${i}"><rect x="0" y="${y1}" width="620" height="${f1((y2-y1)*q)}"/></clipPath><g clip-path="url(#hrncp${i})">${f}</g>`}
 M.L.forEach(({v,w},i)=>{const S=sum(v),y=Y(i),last=i===n-1,sow=last?(n<4?M.w:'all'):w;let r=tx(44,y+29,NM[i],INK,18),a=0;
  v.forEach((u,j)=>{const x=X0+BW*a/S,wd=BW*u/S,off=j===2&&sow==='rd',cx=x+wd/2;a+=u;r+=`<rect x="${f1(x)}" y="${y}" width="${f1(wd)}" height="${BH}" fill="${off?'#e4e9ec':FC[j]}" stroke="${INK}" stroke-width="2.5" ${off?'stroke-dasharray="6 5"':''}/>`;
   const g=wd>=84?pea(cx-22,y+22,14,j<2)+gene(cx+16,y+29,GN[j],20):wd>=30?gene(cx,y+28,GN[j],wd<40?15:18):'';r+=off?op(.45,g):g;if(off&&wd>=60)r+=tx(cx,y+BH+16,'まかない',GY,14)});
  const t=red([v[0]+v[1],v[2],0]);r+=tx(566,y+30,`${t[0]}：${t[1]}`,i?RC:INK,22);
  o+=op(last&&n>1?ss(.62,1,M.p):1,r)});
 if(n===1)o+=tx(298,196,'まく種子を選んで、次の代へ進めよう',GY,17);
 $('hrn1').innerHTML=o;sw();const run=M.p<1,end=n>3,c=M.L.at(-1),pv=M.L.at(-2),v=c.v,S=sum(v),h=frac(v[1],S);
 name('hrngo',end?'孫にもどる':'まいて次の代へ');$('hrngo').disabled=run;$('hrnbk').disabled=run||n<2;$('hrns').querySelectorAll('button').forEach(b=>b.disabled=run||end);
 const d=red([v[0],v[1],0]);
 cellsV('hrnc',[['「丸」の中の AA：Aa',run?'？':`${d[0]}：${d[1]}`],['全体での Aa の割合',run?'？':h]]);
 put('hrnsay',run?'次の代ができています…'
  :n===1?'孫の「丸」は、見た目は同じでも、中身は <b>AA：Aa＝1：2</b> です。<br>全部まくときと、「丸」だけをまくときで、ひ孫の「しわ」の割合はどうなるか、<b>予想</b>してみよう。'
  :n===2?(pv.w==='all'?'AA からは AA だけ、aa からは aa だけができます。Aa からは <b>AA：Aa：aa＝1：2：1</b> でできます。<br>「しわ」は、aa からの 1/4 と、Aa からの 1/2×1/4＝1/8 を合わせて <b>3/8</b>。だから、丸：しわ＝<b>5：3</b> です。':'まいた「丸」のうち、<b>2/3 が Aa</b> です。Aa からは 1/4 の割合で「しわ」ができるので、「しわ」は 2/3×1/4＝<b>1/6</b>。だから、丸：しわ＝<b>5：1</b> です。')+'<br>「1代もどす」で、もう一方の場合ともくらべよう。'
  :`Aa の割合は、${M.L.map(c=>frac(c.v[1],sum(c.v))).join(' → ')} と減ってきました。AA や aa からは同じものしかできませんが、Aa からは AA や aa もできるからです。<br>自家受粉を何代もくり返すと、<b>純系</b>に近づきます。`)};
animate($('hrn1'),step);
parts.selfing={get:()=>({w:M.w}),start:d=>{if(d)M.w=d.w;init();M.key='';step(0)}};
}

/* ---- 13. 前あしの骨 ---- */
{
const CO={h:'#f2a07f',f:'#7fb2ee',w:'#ffd21f',d:'#a5d36a'},NM={h:'ひじから上の骨',f:'ひじから先の2本の骨',w:'手首の骨',d:'手と指の骨'};
/* S 肩、E ひじ、W 手首、hw 上の骨の太さ、f1 f2 ひじから先の2本の太さ、g 2本の間かく、cw 手首の骨の半径、cs 広がり、
   F 指5本：[根もとのずれ, 向き(度。下が90), 長さ4つ, 太さ, 1節ごとの曲がり] */
const SP={
 human:{S:[0,36],E:[4,160],W:[0,272],hw:15,ra:10,ul:9,g:9,cw:6.5,cs:[17,7],F:[[-19,142,[24,20,15,0],7,-6],[-13,104,[42,24,16,11],7,-2],[-4,94,[42,28,18,12],7,-1],[5,84,[39,26,17,11],7,0],[14,73,[35,20,13,10],6,2]]},
 bat:{S:[118,150],E:[86,226],W:[-10,98],hw:9,ra:8,ul:3,g:4,cw:4,cs:[7,4],F:[[2,252,[8,12,8,0],4,-14],[-4,188,[78,16,8,0],3.5,2],[-4,166,[72,50,38,20],4,-9],[-2,130,[72,46,34,4],4,-6],[2,98,[68,40,28,4],4,-3]]},
 whale:{S:[10,60],E:[2,128],W:[-6,190],hw:30,ra:18,ul:16,g:14,cw:8,cs:[24,8],F:[[-24,112,[20,14,10,0],9,-2],[-13,102,[34,28,24,18],10,1],[-2,95,[36,30,24,18],10,2],[10,86,[28,20,14,8],9,3],[21,74,[20,12,8,4],8,5]]},
 bird:{S:[116,112],E:[40,214],W:[-34,118],hw:14,ra:7,ul:11,g:9,cw:6,cs:[8,5],F:[[2,232,[4,16,0,0],6,0],[-6,170,[56,30,20,0],8,-3],[-4,162,[50,12,0,0],6,0],[0,150,[0,0,0,0],0,0],[0,140,[0,0,0,0],0,0]]}};
const AN={bat:['コウモリ','つばさ','飛ぶ'],whale:['クジラ','ひれ','泳ぐ'],bird:['ハト','つばさ','飛ぶ']};
const mixS=(a,b,t)=>typeof a==='number'?lerp(a,b,t):Array.isArray(a)?a.map((v,i)=>mixS(v,b[i],t)):Object.fromEntries(Object.keys(a).map(k=>[k,mixS(a[k],b[k],t)]));
const bone=(x1,y1,x2,y2,w,c)=>{const L=Math.hypot(x2-x1,y2-y1);if(w<.8||L<2)return'';const k=Math.min(w*.72,L*.32),u=(x2-x1)/L*k*.7,v=(y2-y1)/L*k*.7,d=(e,col)=>`<path d="M${f1(x1+u)} ${f1(y1+v)}L${f1(x2-u)} ${f1(y2-v)}" stroke="${col}" stroke-width="${f1(w*.78+e)}" stroke-linecap="round"/>`+[[x1+u,y1+v],[x2-u,y2-v]].map(([x,y])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(k+e/2)}" fill="${col}"/>`).join('');return d(3.4,'#4a3c28')+d(0,c)};
const limb=(s,sel)=>{const c=k=>!sel||sel===k?CO[k]:'#e9e4d6',g=(k,h)=>`<g data-b="${k}" style="cursor:pointer" ${sel&&sel!==k?'opacity=".5"':''}>${h}</g>`,[ex,ey]=s.E,[wx,wy]=s.W,L=Math.hypot(wx-ex,wy-ey),nx=(wy-ey)/L,ny=-(wx-ex)/L,ux=(wx-ex)/L,uy=(wy-ey)/L;
 let d='',w='';for(const[ox,a,len,th,cv]of s.F){const px=wx+nx*ox+ux*(s.cs[1]+s.cw*1.6),py=wy+ny*ox+uy*(s.cs[1]+s.cw*1.6);let x=px,y=py,q=a;for(const l of len){const X=x+Math.cos(q*Math.PI/180)*l,Y=y+Math.sin(q*Math.PI/180)*l;if(l>1.5)d+=bone(x,y,X,Y,th*(l<6?l/6:1),c('d'));x=X;y=Y;q+=cv}}
 for(const[i,j]of[[-1,0],[0,0],[1,0],[-.5,1],[.5,1]])w+=C(wx+nx*i*s.cs[0]*.72+ux*(s.cw*.4+j*s.cs[1]*1.5),wy+ny*i*s.cs[0]*.72+uy*(s.cw*.4+j*s.cs[1]*1.5),s.cw,c('w'),'#4a3c28',1.7);
 const o=s.g/2;return g('d',d)+g('f',bone(ex+nx*o,ey+ny*o,wx+nx*o,wy+ny*o,s.ul,c('f'))+bone(ex-nx*o,ey-ny*o,wx-nx*o,wy-ny*o,s.ra,c('f')))+g('w',w)+g('h',bone(...s.S,ex,ey,s.hw,c('h')))};
const SK='#fbe3cf',SS='#d9ab86';
const SKIN={human:P('M-26 14C-32 60 -26 120 -24 160C-24 200 -26 240 -30 272C-52 292 -64 314 -66 330C-60 338 -50 334 -34 316C-36 350 -34 384 -28 398C-22 402 -18 398 -17 392C-16 404 -8 412 0 410C6 410 8 404 9 398C14 404 24 400 25 392C32 392 38 382 38 366C38 330 32 300 26 272C24 240 32 200 32 160C32 120 34 60 28 14Z',SK,SS,2.5),
 bat:(()=>{const s=SP.bat,[wx,wy]=s.W,T=s.F.map(([,a,L,,cv])=>{let x=wx,y=wy-6,q=a;for(const l of L){x+=Math.cos(q*Math.PI/180)*l;y+=Math.sin(q*Math.PI/180)*l;q+=cv}return[x,y]}),pull=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;return`${f1(lerp(mx,wx,.24))} ${f1(lerp(my,wy,.24))}`},p=a=>a.map(f1).join(' '),B=[136,316];
  return P(`M136 120C126 122 116 134 108 156C92 178 62 160 34 128L${wx+8} ${wy-10}L${wx-6} ${wy-12}Q${f1((wx+T[1][0])/2)} ${f1((wy+T[1][1])/2-10)} ${p(T[1])}Q${f1(lerp(T[1][0],T[2][0],.5)-14)} ${f1((T[1][1]+T[2][1])/2-8)} ${p(T[2])}Q${pull(T[2],T[3])} ${p(T[3])}Q${pull(T[3],T[4])} ${p(T[4])}Q${f1((T[4][0]+136)/2)} ${f1((T[4][1]+316)/2-34)} ${B.join(' ')}Z`,'#c9b8c6','#7c6a78',2.5)})(),
 whale:P('M52 34C-6 22 -34 60 -44 110C-54 160 -58 230 -52 280C-46 322 -28 348 -14 346C6 330 34 280 42 230C48 190 62 120 66 70Z','#a9c3d9','#5f83a3',2.5),
 bird:(()=>{let o='';const Q=[[-134,122,178,60],[-126,130,166,74],[-112,134,154,82],[-94,134,142,88],[-76,132,131,92],[-58,130,121,94],[-38,136,112,96],[-18,158,106,88],[2,184,102,74],[22,206,98,62],[44,212,94,58],[66,190,90,74],[88,164,88,86]];for(const[x,y,a,l]of Q)o+=`<g transform="translate(${x} ${y}) rotate(${a})">${P(`M-8 -9C${l*.5} -13 ${l*.9} -11 ${l} 0C${l*.9} 11 ${l*.5} 13 -8 9Z`,'#d3dbe1','#8a9aa3',2)}${ln(0,0,l*.92,0,'#8a9aa3',1.4)}</g>`;return o+P('M134 92C112 88 92 120 62 170C48 190 34 190 22 172C0 138 -14 108 -34 98C-70 88 -118 96 -146 112C-150 124 -140 134 -122 134C-88 134 -62 136 -46 146C-20 178 6 224 38 236C62 236 82 200 128 146Z','#e8edf0','#8a9aa3',2.5)})()};
const M={k:'bat',t:0,b:'',run:0,key:''};
const sk=btns('hrlk',Object.entries(AN).map(([k,v])=>[k,v[0]]),()=>M.k,k=>{M.k=k});
const sb=btns('hrlb',Object.entries(NM),()=>M.b,k=>{M.b=M.b===k?'':k});
inp('hrlt',v=>{M.t=v});
$('hrl1').onclick=e=>{const b=e.target.closest('[data-b]');M.b=b&&b.dataset.b!==M.b?b.dataset.b:''};
const step=()=>{const k=[M.k,M.t,M.b].join();if(k===M.key)return;M.key=k;const t=ss(0,100,M.t),q=AN[M.k];let o=card();
 o+=`<rect x="16" y="14" width="196" height="422" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/><rect x="224" y="14" width="380" height="422" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`;
 o+=`<g transform="translate(118 20) scale(.93)">${SKIN.human}${limb(SP.human,M.b)}</g>`+tx(48,42,'ヒト',INK,18);
 const S=mixS(SP.human,SP[M.k],t),dx=lerp(0,M.k==='whale'?0:32,t);o+=`<g transform="translate(${f1(414+dx)} ${f1(lerp(20,M.k==='whale'?30:26,t))}) scale(${lerp(.93,M.k==='whale'?1.08:1,t).toFixed(3)})">${op(1-ss(0,40,M.t),SKIN.human)}${op(ss(55,100,M.t),SKIN[M.k])}${limb(S,M.b)}</g>`;
 o+=tx(240,42,M.t<5?'ヒトと同じ形':M.t>95?q[0]:'形を変えている途中',INK,18,'start');
 $('hrl1').innerHTML=o;sk();sb();put('hrle',q[0]);
 cellsV('hrlc',[['ヒトのうで','物をつかむ'],[`${q[0]}の${q[1]}`,q[2]]]);
 const BD={bat:{h:'うでのつけ根からひじまでの、短い骨です。',f:'とても長くのびています。2本のうち1本は、細くなっています。',w:'小さな骨が集まっています。',d:'<b>指の骨がとても長く</b>のびて、その間に膜がはっています。親指だけは短く、つめがあります。'},whale:{h:'<b>太く短く</b>なっていて、ひれの中にかくれています。',f:'平たく短い2本の骨です。',w:'平たい骨が並んでいます。',d:'外からは見えませんが、ひれの中に<b>指の骨</b>があります。'},bird:{h:'つばさを動かす筋肉がつく、じょうぶな骨です。',f:'2本ならんでいて、羽毛がつきます。',w:'小さくなり、一部は手の骨とくっついています。',d:'<b>指の数が減り</b>、手の骨もくっついて、つばさの先を支えています。'}};
 put('hrlsay',M.b?`<b>${NM[M.b]}</b>：${q[0]}では、${BD[M.k][M.b]}`:M.t>95?`${q[0]}の${q[1]}も、骨の<b>並び方はヒトのうでと同じ</b>です。形やはたらきはちがっても、もとは同じだったと考えられる器官を<b>相同器官</b>といい、<b>進化</b>の証拠の1つです。`:'バーを右へ動かすと、骨の長さや太さが変わります。骨の<b>並ぶ順番</b>は変わるかな？<br>※ ヒトのうでが変化したのではありません。<b>共通の祖先</b>の前あしが、それぞれの生活に合うように変化したと考えられています。')};
animate($('hrl1'),step);
parts.homolog={get:()=>({k:M.k,h:M.t,s:M.b}),start:d=>{if(d){M.k=d.k;M.t=d.h;M.b=d.s}M.key='';setv('hrlt',M.t,1);step(0)}};
}

/* ---- 14. 進化の年表 ---- */
{
const eye=(x,y,r=2.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const IC={fish:P('M-20 0L-35 -11V11Z','#f0a45c')+P('M-17 -5L-21 -16L-6 -9Z','#f0a45c')+P('M-24 0C-12 -16 14 -14 28 0C14 14 -12 16 -24 0Z','#f7c48d')+P('M7 3L-1 9L8 8Z','#f0a45c',INK,1.6)+eye(17,-3,3),
 amph:P('M-26 20C-30 0 -8 -14 6 -14C22 -16 30 -6 27 4C24 11 16 13 11 13L15 21H-1L-3 14L-9 21Z','#8cc152')+EL(13,-15,6,6,'#8cc152')+eye(14,-16,2.6)+P('M12 3C18 5 23 3 27 1')+P('M-22 18C-20 6 -10 4 -7 14'),
 rept:P('M-10 5L-17 17M14 4L20 16M-6 -5L-14 -15M16 -7L12 -18','none',INK,8)+P('M-10 5L-17 17M14 4L20 16M-6 -5L-14 -15M16 -7L12 -18','none','#b59a5a',4.5)+P('M-37 11C-24 8 -18 -7 0 -7C10 -7 15 -13 26 -10C36 -7 36 3 27 6C14 10 -8 10 -37 11Z','#c9ae6c')+eye(27,-4),
 mamm:P('M-22 14C-40 10 -36 -12 -28 -10','none',INK,8)+P('M-22 14C-40 10 -36 -12 -28 -10','none','#d99a55',4.5)+P('M-26 22C-28 0 -8 -4 6 0C14 4 13 14 12 20Z','#f0b874')+P('M0 8V21C-1 25 7 25 7 22V10M7 10V21C6 25 14 25 14 22V6','#f0b874')+P('M4 -8L4 -23L12 -16H20L28 -23L28 -8C28 8 4 8 4 -8Z','#f0b874')+eye(11,-7)+eye(21,-7)+P('M14 -2L16 0L18 -2'),
 bird:P('M3 12L2 21M10 11L11 21','none','#6b4a3a',2)+P('M-14 6L-38 2L-26 9L-38 18L-10 12Z','#2f4d78')+P('M-18 6C-8 -12 10 -14 16 -10C22 -20 34 -14 32 -6L39 -3L31 0C24 16 -4 18 -18 6Z','#fff')+P('M-18 6C-8 -12 10 -14 16 -10C22 -20 34 -14 32 -6C24 -6 17 0 13 6C4 11 -10 11 -18 6Z','#3b5f92')+eye(25,-8)};
const GP=[['fish','魚類',500,118,'#1f6fd0','水中で<b>えら呼吸</b>をし、ひれで泳ぎます。はじめの脊椎動物は、魚のなかまでした。'],['amph','両生類',380,180,'#1f8a4c','魚類のあるなかまが、あしと肺をもち、<b>陸上へ</b>進出しました。でも、卵には殻がなく、水中にうみます。'],['rept','は虫類',310,304,'#a07b34','体はうろこでおおわれ、<b>殻のある卵</b>を陸上にうみます。乾燥した所でも生活できるようになりました。'],['mamm','哺乳類',220,242,'#cf5a42','体に<b>毛</b>があり、<b>胎生</b>で、乳で子を育てるなかまです。'],['bird','鳥類',150,366,'#7a4bb0','は虫類の<b>恐竜</b>のなかまから進化したと考えられています。体は<b>羽毛</b>でおおわれています。']];
const X=m=>50+510*(550-m)/550,ERA=[[541,252,'古生代','#cfe3ee'],[252,66,'中生代','#dff0b4'],[66,0,'新生代','#ffe9b0']];
// 始祖鳥の特徴。r：は虫類の特徴　b：鳥類の特徴。x,y は図の中の場所
const FT=[['口に歯がある','r',[[140,86,24]]],['羽毛がある','b',[[318,62,36]]],['つばさの先につめがある','r',[[196,30,22]]],['前あしがつばさになっている','b',[[262,66,48]]],['尾に骨がある','r',[[470,166,60]]]];
const HOME=i=>i<3?[112+198*i,250]:[211+198*(i-3),292],BOX={r:[160,390],b:[460,390]};
const M={m:'time',h:0,run:false,pl:[],pos:[],hold:-1,miss:-1,key:''};
const sk=btns('hrmk',[['time','年表をたどる'],['arch','始祖鳥を調べる']],()=>M.m,k=>{M.m=k;M.run=false});
inp('hrmt',v=>{M.h=v;M.run=false});
$('hrmgo').onclick=()=>{if(M.run)M.run=false;else{if(M.h>=550)M.h=0;if(calm){const g=GP.map(g=>550-g[2]).sort((a,b)=>a-b).find(v=>v>M.h);M.h=g??550;setv('hrmt',M.h,1)}else M.run=true}};
const spot=i=>{const s=M.pl[i];if(!s)return HOME(i);const L=FT.map((_,j)=>j).filter(j=>M.pl[j]===s),j=L.indexOf(i);return[BOX[s][0],361+30*j]};
grabAny('hrm1','f',(k,p)=>{k=+k;M.hold=k;M.miss=-1;M.gx=p.x-M.pos[k][0];M.gy=p.y-M.pos[k][1];M.pl[k]=''},(k,p)=>{M.pos[+k]=[clamp(p.x-M.gx,90,530),clamp(p.y-M.gy,30,430)]},k=>{k=+k;const[x,y]=M.pos[k];if(y>322){const s=x<310?'r':'b';if(s===FT[k][1])M.pl[k]=s;else M.miss=k}M.hold=-1;M.last=k});
const sauria=()=>{ // 始祖鳥（左向き）
 let o='';const fe=(x,y,a,l,w,c='#6f86a6')=>`<g transform="translate(${x} ${y}) rotate(${a})">${P(`M0 ${-w*.5}C${l*.5} ${-w} ${l*.95} ${-w*.7} ${l} 0C${l*.95} ${w*.7} ${l*.5} ${w} 0 ${w*.5}Z`,c,'#3c4f6b',1.6)}${ln(3,0,l*.9,0,'#3c4f6b',1.1)}</g>`;
 // 尾：骨の両側に羽毛
 for(let i=0;i<9;i++){const x=372+i*20,y=140+i*6.2;o+=fe(x,y,48,46-i*1.2,8,'#8ea3bf')+fe(x,y,-14,48-i*1.2,8,'#8ea3bf')}o+=fe(548,194,17,46,8,'#8ea3bf');
 o+=P('M350 132L552 196','none',INK,8)+P('M350 132L552 196','none','#f3e6c4',4.5)+[0,1,2,3,4,5,6,7,8,9].map(i=>ln(362+i*20,131+i*6.4,359+i*20,141+i*6.4,INK,1.6)).join('');
 // あし
 o+=P('M322 158L340 190L322 216M322 216L302 220M322 216L308 226M322 216L334 226M292 160L300 192L280 214M280 214L260 218M280 214L266 224M280 214L292 224','none',INK,7)+P('M322 158L340 190L322 216M322 216L302 220M322 216L308 226M322 216L334 226M292 160L300 192L280 214M280 214L260 218M280 214L266 224M280 214L292 224','none','#d9a066',3.6);
 // 体・首・頭
 o+=P('M372 138C352 172 288 182 254 158C232 142 224 122 206 110C196 104 186 104 176 102L128 100C120 98 120 92 128 90L156 82C166 66 194 64 208 78C226 88 240 98 262 100C300 92 350 104 372 138Z','#8ea3bf',INK,3);
 o+=P('M126 95L172 95','none',INK,2)+[0,1,2,3,4,5].map(i=>P(`M${131+i*7} 95l2.6 6l2.6 -6Z`,'#fff',INK,1.1)).join('')+C(178,81,5,'#fff',INK,2)+eye(177,81,2.4);
 // つばさ（上げたところ）。先に3本のつめ
 for(let i=0;i<9;i++)o+=fe(212+i*13,34+i*5.5,-12+i*7.5,lerp(120,74,i/8),11,i%2?'#6f86a6':'#7b93b4');
 o+=P('M296 128C290 100 262 74 214 36','none',INK,17)+P('M296 128C290 100 262 74 214 36','none','#8ea3bf',12);
 for(const[a,b]of[[-24,-6],[-22,-19],[-8,-22]])o+=P(`M214 36l${a} ${b}`,'none',INK,6.5)+P(`M214 36l${a} ${b}`,'none','#d9a066',3.2)+P(`M${214+a} ${36+b}q${a*.35} ${b*.2-1} ${a*.35-1} ${b*.2+7}`,'none',INK,3);
 return o};
const ARCH=sauria();
const step=dt=>{if(M.run){M.h=Math.min(550,M.h+dt*46);setv('hrmt',M.h);if(M.h>=550)M.run=false}
 if(M.m==='arch')for(let i=0;i<5;i++)if(i!==M.hold){const[x,y]=spot(i),s=M.pl[i]?1:1;M.pos[i]=calm?[x,y]:[ease(M.pos[i][0],x,dt,10),ease(M.pos[i][1],y,dt,10)]}
 const k=[M.m,M.h,M.run,M.hold,M.miss,M.pl,M.m==='arch'&&M.pos.map(p=>p.map(v=>[v.toFixed(1),v%1===0]))].join();if(k===M.key)return;M.key=k;
 const T=M.m==='time';$('hrmv').hidden=!T;put('hrmp',T?'バーで時代を進めて、5つのグループが現れる順番を見つけよう。':'始祖鳥の特徴のカードを、<b>は虫類</b>と<b>鳥類</b>のどちらの特徴か考えて、指で動かして分けよう。');let o=card();
 if(T){const now=550-M.h;
  for(const[a,b,n,c]of ERA){const x=X(a),w=X(b)-x;o+=`<rect x="${f1(x)}" y="20" width="${f1(w)}" height="386" fill="${c}" opacity=".45"/><rect x="${f1(x)}" y="20" width="${f1(w)}" height="32" fill="${c}"/>`+tb(x+w/2,42,n,INK,w<70?14:17)}
  for(const v of[500,400,300,200,100])o+=ln(X(v),52,X(v),406,'#fff',2)+tx(X(v),427,v/100+'億年前',GY,14);o+=tx(X(0)+4,427,'現在',INK,15);
  const nx=X(now);for(const[id,n,a,y,c]of GP){if(now>a+(id==='fish'?0:12))continue;const x=X(a),fr={amph:0,rept:1,bird:2}[id];
   if(id==='mamm')o+=P(`M${f1(X(318))} 180C${f1(X(300))} 236 ${f1(X(270))} 242 ${f1(Math.min(x,nx))} 242`,'none',c,4,'stroke-dasharray="3 9"');
   else if(fr!==undefined){const y0=GP[fr][3];o+=P(`M${f1(x-26)} ${y0}C${f1(x-10)} ${y0} ${f1(x-14)} ${y} ${f1(x)} ${y}`,'none',c,7)}
   if(now<=a){o+=ln(x,y,Math.max(x,nx),y,c,11)}}
  o+=ln(nx,20,nx,406,RC,2.5,'stroke-dasharray="6 6"');
  for(const[id,n,a,y,c]of GP){if(now>a)continue;const x=X(a),s=ss(0,14,a-now),ix=Math.min(nx,566),lb=`${n}　約${(a/100).toFixed(1).replace('.0','')}億年前`,nr=nx-x<195;o+=id==='bird'?tx(x-26,y+16,lb,c,15,'end'):nr?tx(Math.max(ix,x)+38,y+6,lb,c,15,'start'):tx(x+4,y-12,lb,c,15,'start');o+=G(Math.max(ix,x)+2,y,(.84*s).toFixed(2),`<circle r="35" fill="#fff" stroke="${c}" stroke-width="3"/>`+G(0,1,.82,IC[id]))}
  if(M.h<50)o+=tx(330,230,'脊椎動物は、まだほとんどいない',GY,17);
  $('hrm1').innerHTML=o;const L=GP.filter(g=>now<=g[2]),g=L.length&&L.reduce((a,b)=>b[2]<a[2]?b:a);$('hrmto').textContent=now<1?'現在':now>=100?`約${(now/100).toFixed(1)}億年前`:`約${Math.round(now)*100}万年前`;name('hrmgo',M.run?'止める':M.h>=550?'はじめから進める':'時代を進める');
  cellsV('hrmc',[['現れたグループ',`${L.length} / 5`],['いちばん新しい',g?g[1]:'—']]);
  put('hrmsay',M.h>=549?'<b>魚類 → 両生類 → は虫類 → 哺乳類 → 鳥類</b>の順に現れました。水中の生活から、陸上の生活に合うように体のつくりが変わってきたことが分かります。<br>長い年月をかけて、代を重ねる間に、生物の形質が変化することを<b>進化</b>といいます。':g?`<b>${g[1]}</b>：${g[5]}`:'はじめの生物は、海の中で生活していました。最初に現れる脊椎動物は、どのグループでしょうか。');}
 else{
  const hl=M.hold>=0?M.hold:-1;o+=`<g transform="translate(24 10) scale(.93)">${ARCH}</g>`;
  if(hl>=0)for(const[x,y,r]of FT[hl][2])o+=`<circle cx="${f1(24+x*.93)}" cy="${f1(10+y*.93)}" r="${r}" fill="${YE}" fill-opacity=".28" stroke="${OR}" stroke-width="4"/>`;
  o+=tx(84,176,'始祖鳥',INK,19)+tx(90,200,'約1億5000万年前',GY,14);
  for(const[s,n,c]of[['r','は虫類の特徴','#a07b34'],['b','鳥類の特徴','#7a4bb0']]){const[x]=BOX[s];o+=`<rect x="${x-142}" y="330" width="284" height="112" rx="14" fill="#fff" stroke="${c}" stroke-width="3" stroke-dasharray="${M.pl.includes(s)?'':'8 6'}"/><rect x="${x-62}" y="318" width="124" height="25" rx="12" fill="${c}"/>`+tb(x,336,n,'#fff',15)}
  FT.map((_,i)=>i).sort((a,b)=>(a===M.hold)-(b===M.hold)).forEach(i=>{const[x,y]=M.pos[i],w=M.pl[i]?252:192,f=M.pl[i],h=f?26:36,c=f?GR:i===M.miss?RC:i===M.hold?BL:INK;o+=`<g data-f="${i}" class="grab" transform="translate(${f1(x)} ${f1(y)})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="10" fill="${f?'#e4f4e8':'#fff'}" stroke="${c}" stroke-width="3"/>${tb(0,5.5,FT[i][0],INK,f?15:14)}</g>`});
  $('hrm1').innerHTML=o;const n=M.pl.filter(Boolean).length;
  cellsV('hrmc',[['は虫類の特徴',M.pl.filter(s=>s==='r').length+'つ'],['鳥類の特徴',M.pl.filter(s=>s==='b').length+'つ']]);
  const HN=['今の鳥には、くちばしはありますが歯はありません。','は虫類の体は、羽毛ではなくうろこでおおわれています。','今の鳥の多くは、つばさにつめがありません。','つばさで飛ぶのは、どちらのグループの特徴でしょうか。','今の鳥の尾は、ほとんどが羽毛だけで、長い骨はありません。'];
  put('hrmsay',n===5?'<b>全部分けられました！</b> 始祖鳥は、<b>は虫類と鳥類の両方の特徴</b>をもっています。このことから、鳥類は、は虫類のなかまから進化したと考えられています。':M.miss>=0?'おしい！ '+HN[M.miss]:n?'その通りです。残りのカードも分けてみよう。':'カードを持つと、図のどこのことかが光ります。今の鳥やトカゲの体と、くらべてみよう。')}
 sk()};
animate($('hrm1'),step);
parts.evolution={get:()=>({m:M.m,h:M.h}),start:d=>{if(d){M.m=d.m;M.h=d.h}M.run=false;M.pl=['','','','',''];M.pos=FT.map((_,i)=>[...HOME(i)]);M.hold=-1;M.miss=-1;M.key='';setv('hrmt',M.h,1);step(0)}};
}
}
