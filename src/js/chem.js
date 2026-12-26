// 理科：化学変化とイオン
// イオンの見た目　[元素記号, 電気, 色]
const ION={H:['H','+','#cf2438'],OH:['OH','−','#1f6fd0'],Na:['Na','+','#7a48c9'],Cl:['Cl','−','#23824a'],Cu:['Cu','2+','#0f7f9c'],Zn:['Zn','2+','#5d6b76'],Mg:['Mg','2+','#a85f00'],SO:['SO4','2−','#7d6500'],Ba:['Ba','2+','#a03d92']};
const ATOM={Cu:'#b5562b',Zn:'#8794a0',Mg:'#b9bec4',Cl:'#8fcf9f',H:'#f3b3ba'},INK='#233b47',EC='#ffd21f';
const cMix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
// 化学式の文字。^2+^ は右上、数字だけの _4_ は右下に小さく書く
function fm(s){let y=0,o='';for(const p of s.split(/(\^[^^]+\^|_[^_]+_)/)){if(!p)continue;const c=p[0],to=c==='^'?-.42:c==='_'?.22:0;o+=`<tspan dy="${(to-y).toFixed(2)}em"${to?' style="font-size:1em"':''}>${to?`<tspan style="font-size:.68em">${p.slice(1,-1)}</tspan>`:p}</tspan>`;y=to}return o}
const hm2=s=>s.replace(/\^([^^]+)\^/g,'<sup>$1</sup>').replace(/_([^_]+)_/g,'<sub>$1</sub>'); // ページの文章用
const dkT=(x,y,s,z=16,a='middle',o='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="dk" style="font-size:${z}px;${o}">${s}</text>`;
const ionG=(k,x,y,r=17,op=1)=>{const[n,q,c]=ION[k],z=r*(k==='SO'?.66:n.length>1?.8:.95);return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${op}"><circle r="${r}" fill="${c}" stroke="#fff" stroke-width="1.5"/><text y="${z*.36}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:${z}px">${fm(n.replace('4','_4_')+`^${q}^`)}</text></g>`};
const atomG=(n,x,y,r=12,op=1)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${op}"><circle r="${r}" fill="${ATOM[n]}" stroke="#fff" stroke-width="1.2"/><text y="${r*.33}" text-anchor="middle" style="fill:${n==='Cu'?'#fff':INK};font-weight:900;font-size:${r*.95}px">${n}</text></g>`;
const molG=(n,x,y,r=12)=>atomG(n,x-r*.8,y,r)+atomG(n,x+r*.8,y,r);
const eG=(x,y,r=8)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${EC}" stroke="${INK}" stroke-width="${r>10?2.5:1.8}"/><path d="M${(x-r*.5).toFixed(1)} ${y.toFixed(1)}h${r}" stroke="${INK}" stroke-width="${r>10?3.5:2.4}"/>`;
const card=(title,fill='#f3f8fa')=>`<rect width="520" height="430" rx="18" fill="${fill}"/>${dkT(16,28,title,17,'start')}`;
// 折れ線の上を、電子の列が動く
const flowE=(P,ph,gap=34)=>{let L=0,o='';const S=P.slice(1).map((p,i)=>{const d=Math.hypot(p[0]-P[i][0],p[1]-P[i][1]);L+=d;return d});for(let s=((ph%gap)+gap)%gap;s<L;s+=gap){let u=s,i=0;while(u>S[i])u-=S[i++];const k=u/S[i];o+=eG(P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k)}return o};
const wireP=P=>`<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#5c6f7a" stroke-width="6" stroke-linejoin="round"/>`;
// 式を絵で表す。'i:Cu' イオン、'a:Cu' 原子、'm:Cl' 分子、'e' 電子、ほかは記号
const picEq=(cx,y,T)=>{const w=t=>/^[A-Z]{2}|^[A-Z][a-z][A-Z]/.test(t)?t.length*17+6:t==='e'?32:t[1]===':'?(t[0]==='m'?76:54):34;let x=cx-T.reduce((s,t)=>s+w(t),0)/2,o='';for(const t of T){const c=x+w(t)/2;o+=t==='e'?eG(c,y,13):t[1]===':'?(t[0]==='i'?ionG(t.slice(2),c,y,24):t[0]==='a'?atomG(t.slice(2),c,y,22):molG(t.slice(2),c,y,19)):dkT(c,y+9,t,26);x+=w(t)}return o};
// 水の中を動く粒
const ga=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
// soft：ちがう種類の粒どうしは、少し重なってすれちがえる
// 何もしていない粒は、IDLE（1秒に動く長さの目安）でゆっくり漂う
const IDLE=calm?1.5:3;
function swim(L,dt,box,force,soft){const s=IDLE*Math.sqrt(2*dt/1.6)*2;
 for(const p of L){const b=box(p),f=force?.(p)||[0,0];p.vx+=(f[0]-p.vx)*2*dt;p.vy+=(f[1]-p.vy)*2*dt;p.nx=(p.nx||0)*(1-dt/1.6)+ga()*s;p.ny=(p.ny||0)*(1-dt/1.6)+ga()*s;const w=f[0]||f[1]?3.3:1;p.x+=(p.vx+p.nx*w)*dt;p.y+=(p.vy+p.ny*w)*dt;if(!b)continue;
  if(p.x<b[0]+p.r){p.x+=(b[0]+p.r-p.x)*Math.min(1,dt*14);p.vx=Math.abs(p.vx);p.nx=Math.abs(p.nx)}if(p.x>b[2]-p.r){p.x+=(b[2]-p.r-p.x)*Math.min(1,dt*14);p.vx=-Math.abs(p.vx);p.nx=-Math.abs(p.nx)}
  if(p.y<b[1]+p.r){p.y+=(b[1]+p.r-p.y)*Math.min(1,dt*14);p.vy=Math.abs(p.vy);p.ny=Math.abs(p.ny)}if(p.y>b[3]-p.r){p.y+=(b[3]-p.r-p.y)*Math.min(1,dt*14);p.vy=-Math.abs(p.vy);p.ny=-Math.abs(p.ny)}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const p=L[i],q=L[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,m=(p.r+q.r)*(soft&&p.k!==q.k?.55:1)+1-d;if(m>0){const u=m/d*Math.min(.5,dt*7);p.x-=dx*u;p.y-=dy*u;q.x+=dx*u;q.y+=dy*u}}}
const mk=(k,x,y,o)=>({k,x,y,vx:0,vy:0,nx:ga()*IDLE,ny:ga()*IDLE,r:k==='SO'?18:16,...o});
// 重ならないように、四角の中へ散らす
const scatter=(ks,[a,b,c,d])=>{const L=[];for(const k of ks){let best,bd=-1;for(let n=0;n<14;n++){const x=a+20+Math.random()*(c-a-40),y=b+20+Math.random()*(d-b-40),m=Math.min(999,...L.map(p=>Math.hypot(p.x-x,p.y-y)));if(m>bd){bd=m;best=[x,y]}}L.push(mk(k,...best))}return L};
const rep=(k,n)=>Array(n).fill(k),cnt=(L,k)=>L.filter(p=>p.k===k).length;
const near=(L,f)=>L.reduce((m,p)=>{const d=f(p);return d<m[1]?[p,d]:m},[null,1e9]);

// 電極 X へ引き寄せる。電極の下に入りこんだ粒は、横へ出してから上げる
const pull=(p,X,v)=>{const d=X-p.x,a=Math.abs(d),s=Math.sign(d)||1;return p.y>345?[a<34?-s*40:s*v*.5,-45]:[a>30?s*v:s*12,0]};

const lerp=(a,b,t)=>a+(b-a)*t,sg=(u,a,b)=>{const t=clamp((u-a)/(b-a),0,1);return t*t*(3-2*t)};
// 折れ線 P の上を、はじめから d だけ進んだ所
const along=(P,d)=>{for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=l){const k=l?d/l:0;return[lerp(P[i-1][0],P[i][0],k),lerp(P[i-1][1],P[i][1],k)]}d-=l}return null};
/* 電極の表面の拡大図。u は 0〜1 で、1回の電子の受けわたし
   get：イオンが電子を受け取る　give：陰イオンが電子をわたす　melt：金属が電子を残してとける */
function zoomG(y,u,z){const n=z.n||1,ys=n>1?[y-24,y+24]:[y],out=1-sg(u,.92,1);let o=`<rect x="30" y="${y-50}" width="48" height="100" rx="5" fill="${z.bar}"/>`,e='';
 const flash=(x,yy,t)=>t>0&&t<1?`<circle cx="${x}" cy="${yy}" r="${24+t*18}" fill="none" stroke="#ffb400" stroke-width="6" opacity="${1-t}"/>`:'';
 const E=(x,yy,op=1)=>e+=`<g opacity="${op}">${eG(x,yy,11)}</g>`;
 ys.forEach((yy,i)=>{
  if(z.t==='melt'){const on=u>.34,x=lerp(80,244,sg(u,.42,.86));o+=(on?ionG(z.k,x,yy,25,out):atomG(z.k,x,yy,23))+flash(x,yy,sg(u,.34,.5));for(const s of[-1,1])E(lerp(80,54,sg(u,.16,.4)),lerp(yy+s*13,y-40+s*12,sg(u,.5,.86)),u<.14?sg(u,.04,.14):out);return}
  const c=u>(z.t==='get'?.56:.44),x=lerp(246,106,sg(u,0,.32)),m=n>1?sg(u,.62,.74):0,dr=n>1?sg(u,.74,1)*110:0,px=lerp(x,114+(i?15:-15),m)+dr,py=lerp(yy,y,m);
  o+=(c?atomG(z.a,px-(n>1?0:sg(u,.6,.7)*8),py,lerp(23,19,m),out):ionG(z.k,x,yy,25))+flash(x,yy,sg(u,z.t==='get'?.56:.44,z.t==='get'?.72:.6));
  for(let j=0;j<z.e;j++){const oy=z.e>1?(j?11:-11):0;
   if(z.t==='get'){if(u<.56)E(lerp(54,x-12,sg(u,.38,.56)),lerp(y-70,yy+oy,sg(u,0,.34)),sg(u,0,.1))}
   else E(u<.36?x-23:lerp(83,54,sg(u,.36,.54)),lerp(yy,y-70,sg(u,.58,.88)),out)}});
 const hot=z.t==='get'?u>.38&&u<.74:z.t==='give'?u>.34&&u<.66:u>.16&&u<.5;
 return`<g>${o}${e}</g>`+dkT(386,y-26,z.h,17,'middle',`fill:${z.c}!important`)+`<rect x="276" y="${y-13}" width="220" height="31" rx="15" fill="${hot?'#ffd21f':'#e6ecef'}"/>`+dkT(386,y+8,z.w,16,'middle','font-weight:900')+dkT(386,y+46,fm(z.f),19)}
const sumBox=(t,f)=>`<path d="M30 166H490" stroke="#b9cbd5" stroke-width="2"/><rect x="36" y="318" width="448" height="92" rx="14" fill="#fff6dc" stroke="#f0a400" stroke-width="2.5"/>`+dkT(260,348,t,16)+dkT(260,386,fm(f),26);

/* ---- 1. 原子のつくりとイオン ---- */
{
// [記号, 名前, 中性子の数, イオンの電気, イオンの名前]
const EL=[,['H','水素',0,1,'水素イオン'],['He','ヘリウム',2],['Li','リチウム',4,1,'リチウムイオン'],['Be','ベリリウム',5,2,'ベリリウムイオン'],['B','ホウ素',6],['C','炭素',6],['N','窒素',7],['O','酸素',8,-2,'酸化物イオン'],['F','フッ素',10,-1,'フッ化物イオン'],['Ne','ネオン',10],['Na','ナトリウム',12,1,'ナトリウムイオン'],['Mg','マグネシウム',12,2,'マグネシウムイオン'],['Al','アルミニウム',14,3,'アルミニウムイオン'],['Si','ケイ素',14],['P','リン',16],['S','硫黄',16,-2,'硫化物イオン'],['Cl','塩素',18,-1,'塩化物イオン'],['Ar','アルゴン',22],['K','カリウム',20,1,'カリウムイオン'],['Ca','カルシウム',20,2,'カルシウムイオン']];
// h：いま指で持っている電子（in は原子の中に入っているか）
const M={p:11,n:12,e:11,rot:0,E:[],fly:[],h:null},BX=[408,356,106,66],BC=[461,394],X=260,Y=226,CAP=[2,8,8,2],RS=[84,122,160,194],PR=[1,2,6,8,11,12,17,20];
const sup=q=>q?`^${Math.abs(q)>1?Math.abs(q):''}${q>0?'+':'−'}^`:'';
$('xa1').innerHTML='<g id="xag"></g><rect width="520" height="430" fill="transparent"/>';
$('xapre').innerHTML=PR.map(z=>`<button data-z="${z}">${EL[z][0]}<br><small>${EL[z][1]}</small></button>`).join('');
const seat=i=>{let s=0;while(i>=CAP[s])i-=CAP[s++];const left=M.e-CAP.slice(0,s).reduce((a,b)=>a+b,0);return[RS[s],360*i/Math.min(CAP[s],left)+s*40-90]};
const polar=(x,y)=>({r:Math.hypot(x-X,y-Y),d:Math.atan2(y-Y,x-X)/RAD-M.rot,x,y});
const set=(p,n,e)=>{M.h=null;M.p=p;M.n=n;while(M.E.length>e)drop(M.E.length-1);while(M.E.length<e)M.E.push(polar(BC[0]+Math.random()*40-20,BC[1]));M.e=e;lab()};
const drop=i=>{const q=M.E.splice(i,1)[0];M.fly.push({x:q.x??X,y:q.y??Y})};
const rings=()=>Math.max(M.e>18?4:M.e>10?3:M.e>2?2:1,M.p>18?4:M.p>10?3:M.p>2?2:1),edge=()=>RS[rings()-1]+20;
const ion=()=>{const el=EL[M.p];return el[3]?M.p-el[3]:null};
const lab=()=>{const el=EL[M.p],q=M.p-M.e,o=q===0?el[1]+'原子':q===el[3]?el[4]:'';
 setv('xap',M.p,1);setv('xan',M.n,1);setv('xae',M.e,1);$('xapo').textContent=M.p+'個';$('xano').textContent=M.n+'個';$('xaeo').textContent=M.e+'個';
 all('#xapre button').forEach(b=>press(b,+b.dataset.z===M.p));$('xaion').disabled=ion()===null;$('xaion').textContent=q===0||ion()===null?'イオンにする':'原子に戻す';
 let g=card('＋と−の電気をくらべる'),mx=Math.max(M.p,M.e);
 for(let i=0;i<mx;i++){const x=42+(i%10)*48.5,y=62+(i>9?112:0),a=i<M.p,b=i<M.e;g+=`<rect x="${x-21}" y="${y-20}" width="42" height="84" rx="12" fill="${a&&b?'#e6ecef':'#fff0b8'}" stroke="${a&&b?'none':'#f0a400'}" stroke-width="3"/>`+(a?`<circle cx="${x}" cy="${y}" r="13" fill="#cf2438"/><path d="M${x-7} ${y}h14M${x} ${y-7}v14" stroke="#fff" stroke-width="3.5"/>`:'')+(b?eG(x,y+42,13):'')}
 g+=dkT(260,290,q===0?'＋と−が同じ数なので、全体では電気を帯びない':`${q>0?'＋':'−'}が${Math.abs(q)}個多いので、全体では${q>0?'＋':'−'}の電気を帯びる`,18);
 g+=dkT(150,362,fm(el[0]+sup(q)),58)+dkT(350,352,o||'中学では出てこない形',o.length>8?19:22)+dkT(150,398,q>0?'陽イオン':q<0?'陰イオン':'原子',17);
 if(o&&q)g+=dkT(350,390,fm(q>0?`${el[0]} → ${el[0]}${sup(q)} ＋ ${q>1?q:''}e^−^`:`${el[0]} ＋ ${q<-1?-q:''}e^−^ → ${el[0]}${sup(q)}`),21);$('xa2').innerHTML=g;
 cells('xacell',[['陽子（＋）',M.p+'個'],['中性子',M.n+'個'],['電子（−）',M.e+'個'],['全体の電気',q?`${q>0?'＋':'−'}${Math.abs(q)}`:'0']]);
 put('xasay',q===0?`原子では、<b>陽子の数と電子の数が同じ</b>です。陽子の＋と電子の−が打ち消し合い、全体では電気を帯びません。${el[3]?`${el[1]}原子は、電子を${Math.abs(el[3])}個${el[3]>0?'失う':'受け取る'}とイオンになります。`:''}`:q>0?`電子を<b>失う</b>と、＋の電気が多くなり<b>陽イオン</b>になります。陽子の数は変わりません。`:`電子を<b>受け取る</b>と、−の電気が多くなり<b>陰イオン</b>になります。陽子の数は変わりません。`)};
const step=dt=>{M.rot+=calm?0:dt*9;let o=card('原子のつくり（模型）');const shells=M.e>18?4:M.e>10?3:M.e>2?2:1;
 if(M.h)o+=`<circle cx="${X}" cy="${Y}" r="${edge()}" fill="#fff3c4" opacity="${M.h.in?.9:.45}"/>`;
 for(let i=0;i<rings();i++)o+=`<circle cx="${X}" cy="${Y}" r="${RS[i]}" fill="none" stroke="#b9cbd5" stroke-width="2" stroke-dasharray="${i<shells?'':'3 7'}"/>`;
 const N=M.p+M.n;let np=0;for(let i=0;i<N;i++){const isP=Math.floor((i+1)*M.p/N)>np;if(isP)np++;const r=N===1?0:8.6*Math.sqrt(i+.5),a=i*137.5,x=X+r*cosD(a),y=Y+r*sinD(a);o+=`<circle cx="${x}" cy="${y}" r="9" fill="${isP?'#cf2438':'#a9b4bb'}" stroke="#fff" stroke-width="1.2"/>`+(isP?`<path d="M${x-4.5} ${y}h9M${x} ${y-4.5}v9" stroke="#fff" stroke-width="2.2"/>`:'')}
 M.E.forEach((q,i)=>{const[r,d]=seat(i);q.r=ease(q.r,r,dt,5);q.d+=near180(d-q.d)*(1-Math.exp(-dt*5));q.x=X+q.r*cosD(q.d+M.rot);q.y=Y+q.r*sinD(q.d+M.rot);o+=eG(q.x,q.y,11)});
 o+=`<rect x="${BX[0]}" y="${BX[1]}" width="${BX[2]}" height="${BX[3]}" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(BC[0],BX[1]-8,'電子の箱',15);for(let i=0;i<6;i++)o+=eG(BC[0]-30+i%3*30,BX[1]+19+(i>2?28:0),11);
 M.fly=M.fly.filter(q=>Math.hypot(q.x-BC[0],q.y-BC[1])>6);for(const q of M.fly){const k=1-Math.exp(-dt*6);q.x+=(BC[0]-q.x)*k;q.y+=(BC[1]-q.y)*k;o+=eG(q.x,q.y,11)}
 o+=`<circle cx="26" cy="366" r="9" fill="#cf2438"/>`+dkT(42,372,'陽子',15,'start')+`<circle cx="26" cy="390" r="9" fill="#a9b4bb"/>`+dkT(42,396,'中性子',15,'start')+eG(26,414,9)+dkT(42,420,'電子',15,'start')+dkT(504,52,EL[M.p][0],44,'end')+(M.h?eG(clamp(M.h.x,16,504),clamp(M.h.y,16,414),15):'');$('xag').innerHTML=o};
$('xapre').onclick=e=>{const b=e.target.closest('button');if(b){const z=+b.dataset.z;set(z,EL[z][2],z)}};
$('xaion').onclick=()=>set(M.p,M.n,M.p===M.e?ion():M.p);$('xam').onclick=()=>{if(M.e>0)set(M.p,M.n,M.e-1)};$('xapl').onclick=()=>{if(M.e<20)set(M.p,M.n,M.e+1)};
inp('xap',v=>set(v,EL[v][2],v));inp('xan',v=>set(M.p,v,M.e));inp('xae',v=>set(M.p,M.n,v));
// 電子を指でつかむ。原子の中と外の境目をこえたときに、電子の数が変わる
{const v=$('xa1'),box=p=>p.x>BX[0]-8&&p.x<BX[0]+BX[2]+8&&p.y>BX[1]-26&&p.y<BX[1]+BX[3]+8,grab=p=>{if(box(p))return-2;const[q,d]=near(M.E,c=>Math.hypot(c.x-p.x,c.y-p.y));return q&&d<32?M.E.indexOf(q):-1};
v.addEventListener('touchstart',e=>{if(M.h||grab(svgPt(v,e.touches[0]))!==-1)e.preventDefault()},{passive:false}); // つかんだときは、ページを動かさない
v.addEventListener('pointerdown',e=>{if(M.h)return;const p=svgPt(v,e),g=grab(p);if(g===-1)return;e.preventDefault();v.setPointerCapture(e.pointerId);if(g>=0)M.E.splice(g,1);M.h={id:e.pointerId,x:p.x,y:p.y,sx:p.x,sy:p.y,in:g>=0,tap:g>=0}});
v.addEventListener('pointermove',e=>{const h=M.h;if(!h||h.id!==e.pointerId)return;const p=svgPt(v,e);h.x=p.x;h.y=p.y;if(Math.hypot(p.x-h.sx,p.y-h.sy)>9)h.tap=false;const n=Math.hypot(p.x-X,p.y-Y)<edge()&&!box(p);if(n!==h.in&&(h.in||M.e<20)){h.in=n;M.e+=n?1:-1;lab()}});
const up=e=>{const h=M.h;if(!h||h.id!==e.pointerId)return;M.h=null;if(h.in&&h.tap){M.e--;lab();h.in=false}if(h.in)M.E.push(polar(h.x,h.y));else M.fly.push({x:clamp(h.x,16,504),y:clamp(h.y,16,414)})};
v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)}
animate($('xa1'),step);
parts.atom={get:()=>({P:M.p,N:M.n,E:M.e}),start:d=>{M.h=null;if(d){M.E=[];M.fly=[];set(d.P,d.N,d.E)}else set(M.p,M.n,M.e);M.fly=[];M.E.forEach((q,i)=>[q.r,q.d]=seat(i));step(0)}};
}

/* ---- 1-2. 電離：水に入れるとどうなるか ---- */
{
// n 名前　k 陽イオン　a 陰イオン　m 陰イオンの数　eq 電離の式　t 入れる前の説明
const S={nacl:{n:'塩化ナトリウム（食塩）',c:'Na',a:'Cl',m:1,q:1,eq:'NaCl → Na^+^ ＋ Cl^−^'},cucl:{n:'塩化銅',c:'Cu',a:'Cl',m:2,q:2,eq:'CuCl_2_ → Cu^2+^ ＋ 2Cl^−^'},naoh:{n:'水酸化ナトリウム',c:'Na',a:'OH',m:1,q:1,eq:'NaOH → Na^+^ ＋ OH^−^'},hcl:{n:'塩化水素（気体）',c:'H',a:'Cl',m:1,q:1,mol:1,eq:'HCl → H^+^ ＋ Cl^−^'},sugar:{n:'砂糖'}};
const NM={Na:'ナトリウムイオン',Cu:'銅イオン',H:'水素イオン',Cl:'塩化物イオン',OH:'水酸化物イオン'};
const TOP=196,BOT=396,B=[64,TOP,456,BOT],Y0=112,M={sol:'nacl',n:6,st:0,L:[],x:260,y:Y0,h:0,wt:0,z:0,hand:false,water:true,key:''};
const sugG=(x,y,k=1)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><path d="M-17 0L-9 -15H9L17 0L9 15H-9Z" fill="#fff" stroke="#9a7b4f" stroke-width="2.5"/>${dkT(0,5,'砂糖',12)}</g>`;
const build=()=>{const s=S[M.sol],L=[],D=27,add=(k,i,j,w,h,u,dx=D,dy=D,ex=0)=>L.push({...mk(k,0,0),r:14,u,ox:(i-(w-1)/2)*dx+ex,oy:(j-(h-1)/2)*dy,on:false});
 if(s.m===2){const h=M.n/2;for(let j=0;j<h;j++)[...(j%2?['Cl','Cl','Cu','Cl','Cl','Cu']:['Cl','Cu','Cl','Cl','Cu','Cl'])].forEach((k,i)=>add(k,i,j,6,h,j*2+(i>2)))}
 else if(s.mol){const w=M.n/2;for(let i=0;i<M.n;i++){const ex=(i%w+i)%2?-10:10;add('H',i%w,i/w|0,w,2,i,72,44,-11);add('Cl',i%w,i/w|0,w,2,i,72,44,11)}}
 else if(s.m){const h=M.n/2;for(let j=0;j<h;j++)for(let i=0;i<4;i++)add((i+j)%2?s.a:s.c,i,j,4,h,j*2+(i>1))}
 else{const w=M.n/2;for(let i=0;i<M.n;i++)add('sugar',i%w,i/w|0,w,2,i,36,32)}
 M.L=L;M.h=Math.max(...L.map(p=>p.oy))+16;M.x=260;M.y=Y0;M.st=0;M.wt=0;M.u=0;M.z=0;M.hand=false;M.key='';
 const T=scatter(L.map(p=>p.k),B);L.forEach((p,i)=>p.to=[T[i].x,T[i].y])};
const into=()=>{if(!M.st){M.st=1;M.wt=.5;M.hand=false;M.z=0}};
// 水の分子。d は、イオンの中心から見た向き。o=1 なら酸素側をイオンに向ける
const h2o=(x,y,d,o,op)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${o?d:d+180})" opacity="${op.toFixed(2)}"><circle cx="8" cy="-9" r="7" fill="#fff" stroke="#6aa9c4" stroke-width="2"/><circle cx="8" cy="9" r="7" fill="#fff" stroke="#6aa9c4" stroke-width="2"/><circle r="11" fill="#9fd3ea" stroke="#6aa9c4" stroke-width="2"/></g>`;
const zoom=()=>{const s=S[M.sol],u=M.z,Y=140;let o=card(s.m?'1つ分を拡大':'砂糖の分子を拡大','#eaf6fb'),w='';const W=(x,y,r,D,o1,a,b)=>{if(M.water)for(const d of D){const k=sg(u,a,b),R=r+16+(1-k)*60;w+=h2o(x+R*cosD(d),y+R*sinD(d),d,o1,k)}};
 const fly=sg(u,.45,1);
 if(!s.m){[[-1,0],[1,0],[0,-1]].forEach(([i,j],n)=>{const x=260+i*(26+fly*92),y=Y+14+j*(44+fly*4);W(x,y,26,n===2?[-150,-30]:n?[40,-40]:[140,220],n%2,0,.35);o+=sugG(x,y,1.5)})}
 else if(s.m===2){const d=56+fly*96;W(260,Y,30,[-90,90],1,0,.35);W(260,Y,30,[180,0],1,.7,1);for(const g of[-1,1]){W(260+g*d,Y,26,g<0?[140,220]:[40,-40],0,0,.35);o+=ionG('Cl',260+g*d,Y,26)}o+=ionG('Cu',260,Y,30)}
 else{const mol=s.mol&&u<.42,r1=s.mol?22:26,d=(s.mol?lerp(20,26,sg(u,.36,.45)):26)+fly*74,x1=260-d,x2=260+d;W(x1,Y,r1,[130,180,230],1,0,.35);W(x2,Y,26,[50,0,-50],0,0,.35);W(x1,Y,r1,[50,-50],1,.8,1);W(x2,Y,26,[130,-130],0,.8,1);
  o+=mol?atomG('Cl',x2,Y,27)+atomG('H',x1,Y,21):ionG(s.a,x2,Y,26)+ionG(s.c,x1,Y,r1);if(s.mol&&u<.6)o+=eG(lerp(260-4,x2+4,sg(u,.22,.42)),Y-lerp(22,27,sg(u,.22,.42)),9)}
 o+=w;if(M.water)o+=h2o(30,232,-90,1,1)+dkT(52,238,'水の分子',14,'start');
 o+=`<path d="M0 252H520V412A18 18 0 0 1 502 430H18A18 18 0 0 1 0 412Z" fill="#fff6dc"/>`;
 if(s.m){o+=dkT(260,290,fm(s.eq),28,'middle','font-weight:900')+dkT(260,322,`${NM[s.c]} と ${NM[s.a]}${s.m>1?' 2個':''}`,16);
  const q=s.q,pl=`＋が${q}個分`,mi=`−が${q}個分`;o+=`<rect x="96" y="344" width="150" height="34" rx="17" fill="${ION[s.c][2]}"/><rect x="274" y="344" width="150" height="34" rx="17" fill="${ION[s.a][2]}"/><text x="171" y="367" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">${pl}</text><text x="349" y="367" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">${mi}</text>`+dkT(260,405,'＋と−が同じ量なので、全体では電気を帯びない',16)}
 else o+=dkT(260,302,'分子のまま、ばらばらになる',24,'middle','font-weight:900')+dkT(260,340,'イオンはできない（電離しない）',18)+dkT(260,384,'電気を帯びた粒は、1つもない',17);
 $('xs2').innerHTML=o};
const step=dt=>{const s=S[M.sol],held=M.L.filter(p=>!p.on);
 if(!M.st&&M.y>TOP+12)into();
 if(M.st){const yt=s.mol?292:BOT-4-M.h;M.y+=clamp(yt-M.y,-160*dt,160*dt);M.x=clamp(M.x,64+100,456-100);
  if(Math.abs(yt-M.y)<2&&M.u<M.n){M.wt-=dt;if(M.wt<=0){M.wt=.5;for(const p of M.L)if(p.u===M.u){p.on=true;p.x=M.x+p.ox;p.y=M.y+p.oy;p.f=0}M.u++}}
  if(!M.hand&&M.z<1)M.z=Math.min(1,M.z+dt/5)}
 const fr=M.L.filter(p=>p.on);swim(fr,dt,()=>B,p=>{p.f+=dt;const dx=p.to[0]-p.x,dy=p.to[1]-p.y,d=Math.hypot(dx,dy);if(p.f>6||d<12){p.f=9;return[0,0]}return[dx/d*52,dy/d*52]},1);
 const blue=s.c==='Cu'?fr.length/M.L.length*.8:0;let o=card(s.n+'を水に入れる')+`<rect x="60" y="${TOP}" width="400" height="${BOT-TOP+4}" fill="${cMix('#eaf6fb','#7fcfe6',blue)}"/><path d="M56 150V384Q56 404 76 404H444Q464 404 464 384V150" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
 if(!M.st)o+=dkT(260,290,'指で、水の中へ入れよう',19)+`<path d="M260 ${TOP+18}v40m-13 -14l13 15l13 -15" fill="none" stroke="#6b7f8a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
 const dr=(p,x,y)=>p.k==='sugar'?sugG(x,y):s.mol&&!p.on?atomG(p.k,x,y,p.k==='H'?12:15):ionG(p.k,x,y,14);
 for(const p of held)o+=dr(p,M.x+p.ox,M.y+p.oy);for(const p of fr){o+=dr(p,p.x,p.y);if(p.f<.5&&s.m)o+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${15+p.f*26}" fill="none" stroke="#ffb400" stroke-width="4" opacity="${1-p.f*2}"/>`}
 $('xsg').innerHTML=o;const H=$('xsh');H.setAttribute('cx',M.x);H.setAttribute('cy',M.st?-200:M.y);
 const k=[M.sol,M.n,M.st,M.u,M.z.toFixed(3),M.z%1===0,M.water].join();if(k===M.key)return;M.key=k;zoom();
 const c=s.m?cnt(fr,s.c):0,a=s.m?cnt(fr,s.a):0;for(const z in S)press($('xs_'+z),z===M.sol);press($('xsw'),M.water);$('xsw').textContent=M.water?'水の分子をかくす':'水の分子を見る';$('xsgo').textContent=M.st?'水に入れる前に戻す':'水に入れる';$('xsno').textContent={4:'少ない',6:'ふつう',8:'多い'}[M.n];setv('xsn',M.n);setv('xsz',M.z*100,!M.hand&&M.st&&M.z<1);$('xszo').textContent=M.z<.02?'とける前':M.z<.98?'とけている途中':'とけたあと';
 cells('xscell',s.m?[[fm2(s.c),c+'個'],[fm2(s.a),a+'個'],['＋の電気の合計',c?'＋'+c*s.q:'0'],['−の電気の合計',a?'−'+a:'0']]:[['砂糖の分子',fr.length+'個'],['イオン','0個'],['＋の電気','0'],['−の電気','0']]);
 const done=M.u>=M.n;put('xssay',!M.st?(s.mol?'塩化水素は、水素原子と塩素原子が結びついた<b>分子</b>です。水にとけると、どうなるかな？':s.m?`${s.n.replace(/（.*/,'')}の結晶は、＋の${NM[s.c]}と−の${NM[s.a]}が、引き合ってきれいに<b>ならんだもの</b>です。水に入れると、どうなるかな？`:'砂糖は、電気を帯びていない<b>分子</b>が集まったものです。水に入れると、どうなるかな？'):!done?(s.m?'＋と−のイオンが、<b>1つずつはなれて</b>水の中へ散らばっていきます。':'砂糖の分子が、水の中へ散らばっていきます。'):s.m?`水にとけて、陽イオンと陰イオンに<b>分かれること</b>を<b>電離</b>といいます。${s.m===2?'塩化物イオンは、銅イオンの<b>2倍の数</b>になります。数はちがっても、＋と−の電気の合計は同じです。':'電離する物質を<b>電解質</b>といいます。'}`:'砂糖は分子のまま散らばるだけで、<b>電離しません</b>。このような物質を<b>非電解質</b>といいます。')};
const fm2=k=>hm2(ION[k][0]+`^${ION[k][1]}^`);
$('xs1').innerHTML='<g id="xsg"></g><circle id="xsh" r="72" fill="transparent" class="grab"/>';
dragOn('xs1','xsh',p=>{if(!M.st){M.x=clamp(p.x,150,370);M.y=clamp(p.y,100,TOP+30)}});
for(const z in S)$('xs_'+z).onclick=()=>{M.sol=z;build()};$('xsgo').onclick=()=>M.st?build():into();$('xsw').onclick=()=>M.water=!M.water;inp('xsn',v=>{M.n=v;build()});inp('xsz',v=>{M.hand=true;M.z=v/100});
animate($('xs1'),step);
parts.dissolve={get:()=>({sol:M.sol,num:M.n,wat:M.water}),start:d=>{if(d){M.sol=d.sol;M.n=d.num;M.water=d.wat}build();setv('xsn',M.n,1);setv('xsz',0,1);step(0)}};
}

/* ---- 1-3. 電解質の水溶液に電流が流れるわけ ---- */
{
const S={solid:'食塩（固体のまま）',salt:'食塩水',sugar:'砂糖水',water:'精製水'},M={sol:'salt',a:3,on:false,i:0,ph:0,L:[],bub:[],bt:0,key:''},W=[58,44,462,284];
const XC=129,XA=391,TOP=210,BOT=396,W1=[[214,62],[XC,62],[XC,118]],W2=[[XA,118],[XA,62],[306,62]];
const amt=()=>M.sol==='water'?0:M.a,build=()=>{const a=amt();M.L=M.sol==='salt'?scatter([...rep('Na',a),...rep('Cl',a)],W):M.sol==='sugar'?scatter(rep('sugar',a),W):[];for(const p of M.L)p.r=21;M.bub=[];if(!goal())M.i=0;M.key=''};
const goal=()=>M.on&&M.sol==='salt'?M.a/5:0;
const step=dt=>{M.i=ease(M.i,goal(),dt,5);M.ph+=dt*(M.i>.02?16+M.i*50:0);const run=M.i>.02,move=M.on&&M.sol==='salt';
 swim(M.L,dt,()=>move?[W[0]-60,W[1],W[2]+60,W[3]]:W,p=>move?[p.k==='Na'?-42:42,0]:[0,0],1);
 // 拡大しているのは水溶液の一部なので、はしから出たイオンの代わりに、反対のはしから別のイオンが入ってくる
 if(move)for(const p of M.L){if(p.k==='Na'&&p.x<W[0]-24){p.x=W[2]+24}else if(p.k==='Cl'&&p.x>W[2]+24){p.x=W[0]-24}}
 M.bt-=dt;if(run&&M.bt<0){M.bt=.5/M.i**.7;for(const x of[XC,XA])M.bub.push({x:x+(Math.random()<.5?-1:1)*(17+Math.random()*8),y:250+Math.random()*110,r:3+Math.random()*2.5})}for(const b of M.bub)b.y-=dt*45;M.bub=M.bub.filter(b=>b.y>TOP+5);
 const sol=M.sol==='solid';let o=card(S[M.sol]+'に電流は流れる？')+(sol?'':`<rect x="60" y="${TOP}" width="400" height="${BOT-TOP+4}" fill="#dff1f9"/>`)+`<path d="M56 150V384Q56 404 76 404H444Q464 404 464 384V150" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`+wireP(W1)+wireP(W2);
 if(run)o+=flowE(W1,M.ph,48)+flowE(W2,M.ph,48);
 o+=`<circle cx="391" cy="92" r="${22+M.i*22}" fill="#ffd21f" opacity="${M.i*.6}"/><circle cx="391" cy="92" r="19" fill="${cMix('#ffffff','#ffd21f',clamp(M.i*1.2,0,1))}" stroke="${INK}" stroke-width="3"/><path d="M378 79l26 26m0 -26l-26 26" stroke="${INK}" stroke-width="2.5"/>`+dkT(424,98,'豆電球',14,'start');
 o+=`<rect x="206" y="38" width="108" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(222,69,'−',22)+dkT(298,69,'＋',20)+dkT(260,58,'電源',15)+dkT(260,77,M.on?'入':'切',15);
 for(const x of[XC,XA])o+=`<rect x="${x-11}" y="122" width="22" height="250" rx="4" fill="#55636d"/>`;if(sol){o+=`<path d="M60 296Q160 268 260 272T460 290V384Q460 400 444 400H76Q60 400 60 384Z" fill="#fff" stroke="#b9cbd5" stroke-width="3"/>`;for(const x of[XC,XA])o+=`<path d="M${x-11} 290V372H${x+11}V290" fill="none" stroke="#9fb0ba" stroke-width="2.5" stroke-dasharray="6 5"/>`;o+=dkT(260,296,'食塩のつぶ',14)}
 for(const b of M.bub)o+=`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="#fff" stroke="#8aa0ac" stroke-width="1.3"/>`;
 o+=`<rect x="196" y="300" width="128" height="72" rx="8" fill="#fff" fill-opacity=".6" stroke="#f0a400" stroke-width="3.5" stroke-dasharray="8 6"/>`+dkT(260,342,'ここを拡大 →',15);
 if(run)o+=eG(150,186,8)+dkT(164,191,'電子',14,'start');$('xc1').innerHTML=o;
 const on=M.on;let g=card('粒で見ると',sol?'#fff':'#dff1f9')+`<g clip-path="url(#xcclip)">`;
 if(sol)for(let j=0;j<5;j++)for(let i=0;i<9;i++){const k=(i+j)%2?'Cl':'Na';g+=ionG(k,68+i*48,68+j*48,23)}
 for(const p of M.L){g+=p.k==='sugar'?`<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(1.35)"><path d="M-17 0L-9 -15H9L17 0L9 15H-9Z" fill="#fff" stroke="#9a7b4f" stroke-width="2.5"/>${dkT(0,5,'砂糖',12)}</g>`:ionG(p.k,p.x,p.y,21);if(move){const d=p.k==='Na'?-1:1,x=p.x+d*25;g+=`<path d="M${x.toFixed(1)} ${p.y.toFixed(1)}h${d*16}m${-d*8} -7l${d*8} 7l${-d*8} 7" fill="none" stroke="${ION[p.k][2]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}}
 g+='</g>';if(!amt()&&!sol)g+=dkT(260,160,'イオンが、ほとんどない',20);
 g+=`<path d="M0 44H46V292H0Z" fill="${on?'#1f5fc4':'#a9b4bb'}"/><path d="M474 44H520V292H474Z" fill="${on?'#cf2438':'#a9b4bb'}"/>`+[[23,'−'],[497,'＋']].map(([x,t])=>`<text x="${x}" y="150" text-anchor="middle" style="fill:#fff;font-size:34px;font-weight:900">${t}</text><text x="${x}" y="190" text-anchor="middle" style="fill:#fff;font-size:15px;font-weight:900">極側</text>`).join('');
 const ion=sol||M.sol==='salt'&&M.a>0,mv=ion&&!sol,row=(x,t,ok,a)=>`<rect x="${x}" y="304" width="238" height="46" rx="14" fill="${ok?'#e0f3df':'#fde3e6'}"/>`+dkT(x+16,333,t,16,'start')+dkT(x+222,333,a,17,'end',`fill:${ok?'#1c6b33':'#b3172b'}!important;font-weight:900`);
 g+=`<path d="M0 292H520V412A18 18 0 0 1 502 430H18A18 18 0 0 1 0 412Z" fill="#fff"/>`+row(16,'イオンが',ion,ion?'ある ○':'ない ×')+row(266,'イオンは',mv,mv?'動ける ○':sol?'動けない ×':'—')+dkT(260,396,mv?(on?'イオンが電気を運ぶので、電流が流れる！':'電源を入れると…？'):on?(sol?'イオンが動けないので、電流は流れない':'電気を運ぶものがなく、電流は流れない'):'電源を入れると…？',21,'middle','font-weight:900');$('xc2g').innerHTML=g;
 const k=[M.sol,M.a,M.on].join();if(k===M.key)return;M.key=k;for(const z in S)press($('xc_'+z),z===M.sol);press($('xcpw'),on);$('xcpw').textContent=on?'電源を切る':'電源を入れる';setv('xca',M.a);const dis=sol||M.sol==='water';$('xca').disabled=dis;$('xcao').textContent=dis?'—':['0（入れない）','とても少ない','少ない','ふつう','多い','とても多い'][M.a];
 put('xcsay',sol?'食塩の固体にも＋と−のイオンがありますが、ならんだまま<b>動けない</b>ので、電流は流れません。水にとかすと、どうなるかな？':M.sol==='sugar'?'砂糖は水にとけても<b>分子のまま</b>です。電気を帯びていないので、電極に引かれず、電流は流れません。':!amt()?'精製水にはイオンがほとんどないので、電流はほとんど流れません。':!on?'食塩水には、電離してできた<b>ナトリウムイオン（＋）</b>と<b>塩化物イオン（−）</b>があります。電源を入れて、動く向きを見よう。':'＋のイオンは−極側へ、−のイオンは＋極側へ引かれて<b>動きます</b>。イオンが電気を運ぶので、電流が流れます。とかす量をふやすと、運ぶイオンがふえて<b>電流は大きく</b>なります。')};
$('xc2').innerHTML='<defs><clipPath id="xcclip"><rect x="46" y="44" width="428" height="248"/></clipPath></defs><g id="xc2g"></g>';
for(const z in S)$('xc_'+z).onclick=()=>{M.sol=z;build()};$('xcpw').onclick=()=>{M.on=!M.on};inp('xca',v=>{M.a=v;build()});
animate($('xc1'),step);
parts.conduct={get:()=>({sol:M.sol,amt:M.a,on:M.on}),start:d=>{if(d){M.sol=d.sol;M.a=d.amt;M.on=d.on}M.i=0;build();setv('xca',M.a,1);step(0)}};
}

/* ---- 2. 電解質と電気分解 ---- */
{
const SOL={cucl:['塩化銅水溶液','Cu',2],hcl:['塩酸','H',1],sugar:['砂糖水'],water:['精製水']};
const M={sol:'cucl',on:false,v:2,n:8,L:[],dep:[],bub:[],wait:[null,null],q:[0,0],cd:[0,0],i:0,out:[0,0],ev:[],el:[],z:.2,key:''};
const XC=129,XA=391,TOP=196,BOT=396,B=[64,TOP,456,BOT],W1=[[214,62],[XC,62],[XC,118]],W2=[[XA,118],[XA,62],[306,62]];
const build=()=>{const s=SOL[M.sol],n=M.n;M.L=s[1]?scatter([...rep(s[1],s[2]===2?n:2*n),...rep('Cl',2*n)],B):M.sol==='sugar'?scatter(rep('sugar',n),B):[];M.dep=[];M.bub=[];for(const p of M.L)if(p.k!=='sugar')p.r=14;M.ev=[];M.el=[];M.z=.2;M.wait=[null,null];M.q=[0,0];M.cd=[0,0];M.out=[0,0];M.i=0;M.key=''};
const push=p=>{for(const x of[XC,XA])if(p.y<372+p.r&&!(M.i>.05&&(p.k==='Cl')===(x===XC))){const d=p.x-x,m=11+p.r-Math.abs(d);if(m>0)p.x+=(d<0?-1:1)*m}};
const gas=(s,n,p)=>{const w=M.wait[s];if(!w){M.wait[s]={n,x:p.x,y:p.y};return}M.wait[s]=null;M.out[s]++;M.bub.push({n,x:(w.x+p.x)/2<(s?XA:XC)?(s?XA:XC)-30:(s?XA:XC)+30,y:Math.max((w.y+p.y)/2,TOP+30),s:Math.random()*6})};
const step=dt=>{const s=SOL[M.sol],ok=!!s[1],left=ok?cnt(M.L,'Cl')+M.ev.filter(v=>v.s&&!v.done).length:0,more=ok?M.L.length+M.ev.filter(v=>!v.done).length:0,run=M.on&&more>0,V=[.6,1,1.7][M.v-1];
 M.i=ease(M.i,run?V*(.45+.55*Math.min(1,more/(3*M.n))):0,dt,5);if(M.i>.03)M.z=(M.z+dt*.26)%1;
 swim(M.L,dt,()=>B,p=>{if(!run||p.k==='sugar')return[0,0];return pull(p,p.k==='Cl'?XA:XC,40*V)},1);M.L.forEach(push);
 if(run)for(const c of[0,1]){M.cd[c]-=dt;if(M.cd[c]>0||(c?M.q[1]>=M.q[0]+2:M.q[0]>M.q[1]))continue;const x=c?XA:XC,[p,d]=near(M.L.filter(p=>(p.k==='Cl')===!!c&&p.y<368),p=>Math.abs(p.x-x)-11-p.r);if(!p||d>4)continue;const sd=p.x<x?-1:1;if(M.ev.some(v=>v.s===c&&v.sd===sd&&Math.abs(v.y-p.y)<32)){M.cd[c]=.1;continue}
  // 電極にふれたイオンは、そこで電子の受けわたしをする
  M.L.splice(M.L.indexOf(p),1);M.cd[c]=.42/V;const v={s:c,sd,k:p.k,x:x+sd*(11+p.r),y:p.y,got:0,need:c?1:s[2]===2?2:1,t:0};M.ev.push(v);M.q[c]+=v.need;
  if(!c)for(let n=0;n<v.need;n++)M.el.push({v,d:-n*24,P:[...W1,[XC,v.y+(v.need>1?n*14-7:0)],[v.x,v.y+(v.need>1?n*14-7:0)]]})}
 for(const v of M.ev){v.t+=dt;if(v.s&&!v.done&&v.t>.35){v.done=1;v.t=0;M.el.push({d:0,P:[[v.x-v.sd*12,v.y],[XA,v.y],...W2.slice(1)]})}if(!v.s&&!v.done&&v.got>=v.need){v.done=1;v.t=0}
  if(v.done&&v.t>.45){v.end=1;if(v.k==='Cu'){M.out[0]++;const n=M.dep.filter(a=>a.s===v.sd).length;M.dep.push({s:v.sd,px:v.x,py:v.y,x:XC+v.sd*18,y:356-(n%7)*22+(n>6?11:0)})}else gas(v.s,v.k,v)}}
 M.ev=M.ev.filter(v=>!v.end);for(const q of M.el){q.d+=dt*(110+70*V);q.p=q.d<0?null:along(q.P,q.d);if(q.d>0&&!q.p){q.end=1;if(q.v)q.v.got++}}M.el=M.el.filter(q=>!q.end);
 for(const b of M.bub){b.y-=dt*62;b.s+=dt*5}M.bub=M.bub.filter(b=>b.y>TOP+6);
 const fade=s[1]==='Cu'?cnt(M.L,'Cu')/10:0;let o=card(s[0])+`<rect x="60" y="${TOP}" width="400" height="${BOT-TOP+4}" fill="${cMix('#eaf6fb','#7fcfe6',clamp(fade,0,1))}"/><path d="M56 150V384Q56 404 76 404H444Q464 404 464 384V150" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
 o+=wireP(W1)+wireP(W2);
 o+=`<g><circle cx="350" cy="62" r="${17+M.i*9}" fill="#ffd21f" opacity="${clamp(M.i*.5,0,.6)}"/><circle cx="350" cy="62" r="15" fill="${cMix('#ffffff','#ffd21f',clamp(M.i,0,1))}" stroke="${INK}" stroke-width="3"/><path d="M340 52l20 20m0 -20l-20 20" stroke="${INK}" stroke-width="2.5"/></g>`;
 o+=`<rect x="206" y="38" width="108" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(222,69,'−',22)+dkT(298,69,'＋',20)+dkT(260,58,'電源',15)+dkT(260,77,M.on?'入':'切',15);
 for(const[x,n,c]of[[XC,'陰極','#1f5fc4'],[XA,'陽極','#cf2438']])o+=`<rect x="${x-11}" y="112" width="22" height="260" rx="4" fill="#55636d"/><rect x="${x<260?x+18:x-72}" y="118" width="54" height="28" rx="14" fill="${c}"/><text x="${x<260?x+45:x-45}" y="138" text-anchor="middle" style="fill:#fff;font-size:16px">${n}</text>`;
 
  for(const p of M.L)o+=p.k==='sugar'?`<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><path d="M-17 0L-9 -15H9L17 0L9 15H-9Z" fill="#fff" stroke="#9a7b4f" stroke-width="2.5"/>${dkT(0,5,'砂糖',12)}</g>`:ionG(p.k,p.x,p.y,p.r);
 for(const a of M.dep){a.px=ease(a.px,a.x,dt,4);a.py=ease(a.py,a.y,dt,4);o+=atomG('Cu',a.px,a.py,11)}for(const w of M.wait)if(w)o+=atomG(w.n,w.x,w.y,12);
 for(const v of M.ev){o+=v.done?atomG(v.k,v.x,v.y,14):ionG(v.k,v.x,v.y,15);if(v.s&&!v.done)o+=eG(v.x-v.sd*12,v.y,8);if(v.done)o+=`<circle cx="${v.x}" cy="${v.y}" r="${15+v.t*26}" fill="none" stroke="#ffb400" stroke-width="5" opacity="${clamp(1-v.t*2.2,0,1)}"/>`}
 for(const q of M.el)if(q.p)o+=eG(q.p[0],q.p[1],8);
 for(const b of M.bub)o+=`<g><circle cx="${b.x+Math.sin(b.s)*4}" cy="${b.y}" r="22" fill="#fff" opacity=".75" stroke="#8aa0ac"/>${molG(b.n,b.x+Math.sin(b.s)*4,b.y,10)}</g>`;
 $('xe1').innerHTML=o;$('xepw').textContent=M.on?'電源を切る':'電源を入れる';press($('xepw'),M.on);
 const cu=s[1]==='Cu';if(ok){const bar='#55636d';$('xe2').innerHTML=card('電極の表面を拡大')+zoomG(104,M.z,cu?{t:'get',k:'Cu',a:'Cu',e:2,bar,c:'#1f5fc4',h:'陰極：銅イオンが',w:'電子を2個受け取る',f:'Cu^2+^ ＋ 2e^−^ → Cu'}:{t:'get',k:'H',a:'H',n:2,e:1,bar,c:'#1f5fc4',h:'陰極：水素イオンが',w:'電子を1個ずつ受け取る',f:'2H^+^ ＋ 2e^−^ → H_2_'})+zoomG(236,M.z,{t:'give',k:'Cl',a:'Cl',n:2,e:1,bar,c:'#cf2438',h:'陽極：塩化物イオンが',w:'電子を1個ずつわたす',f:'2Cl^−^ → Cl_2_ ＋ 2e^−^'})+sumBox('全体の化学反応式',cu?'CuCl_2_ → Cu ＋ Cl_2_':'2HCl → H_2_ ＋ Cl_2_')}
 const ionL=cnt(M.L,s[1]||'')+M.ev.filter(v=>!v.s&&!v.done).length,end=ok&&left===0&&ionL===0&&!M.ev.length,k=[M.sol,M.on,M.v,M.n,M.out,end,ionL,left].join();if(k===M.key)return;M.key=k;
 for(const z in SOL)press($('xe_'+z),z===M.sol);$('xevo').textContent=['小さい','ふつう','大きい'][M.v-1];$('xeno').textContent=M.sol==='water'?'—':M.n<7?'うすい':M.n<9?'ふつう':'こい';setv('xev',M.v);setv('xen',M.n);$('xen').disabled=M.sol==='water';
 if(!ok){let g=card('電流が流れない理由')+dkT(260,110,M.sol==='sugar'?'砂糖は、分子のまま水に散らばる':'精製水には、イオンがほとんどない',21)+dkT(260,150,'電気を帯びた粒（イオン）がないので、',18)+dkT(260,178,'電流を運ぶものがありません。',18)+dkT(260,252,'電解質',22,'middle','fill:#cf2438!important')+dkT(260,282,'とかすと電流が流れる：塩化銅、塩化水素、食塩',17)+dkT(260,334,'非電解質',22,'middle','fill:#1f5fc4!important')+dkT(260,364,'とかしても流れない：砂糖、エタノール',17);
$('xe2').innerHTML=g}
 if(ok)cells('xecell',[[hm2(cu?'残りの Cu^2+^':'残りの H^+^'),ionL+'個'],[hm2('残りの Cl^−^'),left+'個'],cu?['陰極に付いた銅',M.out[0]+'個']:['陰極の水素分子',M.out[0]+'個'],['陽極の塩素分子',M.out[1]+'個']]);else cells('xecell',[['イオン','0個'],['電流','流れない'],['陰極','変化なし'],['陽極','変化なし']]);
 put('xesay',!ok?(M.sol==='sugar'?'砂糖のように、水にとかしても電流が流れない物質を<b>非電解質</b>といいます。':'精製水は、電流がほとんど流れません。'):end?`とけていたイオンがなくなり、電流が流れなくなりました。${cu?'銅イオンが減ったので、<b>青色も消えて</b>います。':''}`:!M.on?`${cu?'塩化銅は、水にとけると銅イオンと塩化物イオンに':'塩化水素は、水にとけると水素イオンと塩化物イオンに'}<b>電離</b>します。電源を入れて、イオンの動く向きを見よう。`:`＋の${cu?'銅':'水素'}イオンは<b>陰極</b>へ、−の塩化物イオンは<b>陽極</b>へ動きます。${cu?'陰極には<b>赤かっ色の銅</b>が付き、陽極からは':'陰極からは<b>水素</b>、陽極からは'}<b>塩素</b>が発生します。黄色い<b>電子</b>が、陽極でイオンからはなれ、導線を通り、陰極でイオンにわたるようすを追ってみよう。`)};
for(const z in SOL)$('xe_'+z).onclick=()=>{M.sol=z;M.on=false;build()};
$('xepw').onclick=()=>{M.on=!M.on};$('xere').onclick=()=>{M.on=false;build()};inp('xev',v=>M.v=v);inp('xen',v=>{M.n=v;M.on=false;build()});
animate($('xe1'),step);
parts.elysis={get:()=>({sol:M.sol,on:M.on,v:M.v,num:M.n}),start:d=>{if(d){M.sol=d.sol;M.on=d.on;M.v=d.v;M.n=d.num}build();setv('xev',M.v,1);setv('xen',M.n,1);step(0)}};
}

/* ---- 3. 酸性・アルカリ性のもとになるイオン ---- */
{
const PAPER={ph:['pH試験紙','#9fcf7c','#e0402f','#3559ae'],blue:['青色リトマス紙','#8fa9dc','#e58a9b',null],red:['赤色リトマス紙','#eba3af',null,'#7f9bdc'],none:['ろ紙','#f7f7f2','#4fb3dc','#4fb3dc']};
const M={liq:'hcl',pap:'ph',on:false,dir:1,v:2,L:[],key:'',k2:''},CX=260,YA=184,YB=308;
const build=()=>{M.L=[];const a={hcl:['H','Cl'],naoh:['Na','OH'],cucl:['Cu','Cl']}[M.liq];for(let i=0;i<5;i++)for(const j of[0,1])M.L.push(mk(a[j],CX+(Math.random()-.5)*8,YA+14+i*23.5+j*9));if(M.liq==='cucl')for(let i=0;i<5;i++)M.L.push(mk('Cl',CX+6,YA+24+i*19));M.ps=0;M.key=''};
const step=dt=>{const V=[.6,1,1.6][M.v-1],cu=M.liq==='cucl',ac=M.liq!=='naoh',key=cu?'Cu':ac?'H':'OH',LQ={hcl:'塩酸',naoh:'水酸化ナトリウム水溶液',cucl:'塩化銅水溶液'}[M.liq];
 for(const p of M.L){const c=ION[p.k][1].includes('+')?-1:1,tv=M.on?c*M.dir*26*V:(calm?0:ga()*4);p.vx+=(tv-p.vx)*Math.min(1,dt*3);p.x=clamp(p.x+p.vx*dt,M.on?104:CX-16,M.on?416:CX+16)}
 if(!M.on&&M.L.some(p=>Math.abs(p.x-CX)>17))for(const p of M.L)p.x=p.x0??p.x;else for(const p of M.L)p.x0=p.x;
 const xs=M.L.filter(p=>p.k===key).map(p=>p.x),xa=Math.min(CX-9,...xs.map(x=>x-14)),xb=Math.max(CX+9,...xs.map(x=>x+14)),[pn,base,acC,alC]=PAPER[cu?'none':M.pap],col=ac?acC:alC,L0=M.dir>0;
 let o=card(`${pn}に、${LQ}をしみこませた糸`)+`<rect x="34" y="154" width="452" height="190" rx="10" fill="#dcebf2" stroke="#9db3bf" stroke-width="2.5"/>`+dkT(260,338,'ガラス板（ろ紙と試験紙を、硝酸カリウム水溶液でしめらせておく）',13)+`<rect x="64" y="${YA-14}" width="392" height="${YB-YA+26}" fill="#fff" stroke="#cbd6dc"/><rect x="90" y="${YA}" width="340" height="${YB-YA}" fill="${base}"/>`;
 if(col)o+=`<rect x="${xa}" y="${YA}" width="${xb-xa}" height="${YB-YA}" rx="8" fill="${col}"/>`;
 o+=`<path d="M${CX} ${YA-14}V${YB+8}" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".85"/><path d="M${CX} ${YA-14}V${YB+8}" stroke="#9aa9b2" stroke-width="2" stroke-dasharray="5 4"/>`;
 const wl=[[226,84],[72,84],[72,YA+6]],wr=[[294,84],[448,84],[448,YA+6]];o+=wireP(wl)+wireP(wr)+`<rect x="206" y="60" width="108" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(222,91,L0?'−':'＋',21)+dkT(298,91,L0?'＋':'−',21)+dkT(260,80,'電源',15)+dkT(260,99,M.on?'入':'切',15);
 for(const[x,q]of[[72,L0],[448,!L0]])o+=`<rect x="${x-13}" y="${YA-10}" width="26" height="${YB-YA+18}" rx="5" fill="#55636d"/><rect x="${x-27+(x<260?10:-10)}" y="118" width="54" height="28" rx="14" fill="${q?'#1f5fc4':'#cf2438'}"/><text x="${x+(x<260?10:-10)}" y="138" text-anchor="middle" style="fill:#fff;font-size:16px">${q?'陰極':'陽極'}</text>`;
 if(M.on)M.ps+=dt*30*V;
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,12,p.k===key?1:.8);
 const toC=(L0?1:-1),aw=(x,d,c,s)=>`<path d="M${x} 366h${d*70}m${-d*13} -10l${d*13} 10l${-d*13} 10" fill="none" stroke="${c}" stroke-width="5"/>`+dkT(x+d*35,398,s,16);
 const KC=cu?'Cu':ac?'H':'Na',kc=ION[KC][2],ka=ION[ac?'Cl':'OH'][2];o+=aw(CX-28*toC,-toC,kc,fm(`${KC}^${ION[KC][1]}^は陰極へ`))+aw(CX+28*toC,toC,ka,fm(`${ac?'Cl':'OH'}^−^は陽極へ`));$('xh1').innerHTML=o;
 const far=Math.max(CX-xa,xb-CX)>60,k=[M.liq,M.pap,M.on,M.dir,M.v,far].join();if(k!==M.key){M.key=k;
  press($('xhh'),M.liq==='hcl');press($('xho'),!ac);press($('xhc'),cu);for(const z of['ph','blue','red']){press($('xh_'+z),!cu&&z===M.pap);$('xh_'+z).disabled=cu}press($('xhpw'),M.on);$('xhpw').textContent=M.on?'電圧を加えるのをやめる':'電圧を加える';$('xhvo').textContent=['小さい','ふつう','大きい'][M.v-1];setv('xhv',M.v);
  const who=ac?hm2('水素イオン H^+^'):hm2('水酸化物イオン OH^−^');
  put('xhsay',cu?(!M.on?'塩化銅水溶液は<b>青色</b>です。この青色は、どのイオンの色でしょう。電圧を加えて、青色のしみが動く向きを見よう。':far?`青色のしみは<b>陰極（−）</b>のほうへ動きました。だから、青色のもとは<b>＋の電気を帯びた</b>${hm2('銅イオン Cu^2+^')} です。塩化物イオンは色がなく、陽極（＋）のほうへ動いています。`:`${hm2('銅イオン Cu^2+^')} が、陰極（−）のほうへ動いています。`):!col?`${pn}は、${ac?'酸性':'アルカリ性'}では色が変わりません。${ac?'青色リトマス紙':'赤色リトマス紙'}かpH試験紙に変えて、もう一度調べよう。`:!M.on?`糸のところだけ、${ac?'赤色':'青色'}に変わっています。電圧を加えて、色がどちらへ広がるかを見よう。`:far?`色は<b>${ac?'陰極（−）':'陽極（＋）'}</b>のほうへ広がりました。だから、${ac?'酸性':'アルカリ性'}のもとは<b>${ac?'＋':'−'}の電気を帯びた</b>${who} です。`:`${who} が、${ac?'陰極（−）':'陽極（＋）'}のほうへ動いています。`)}
 const kk=cu?'Cu':ac?'H':'OH',g2=[M.liq,far,M.dir,!!col].join();if(g2===M.k2)return;M.k2=g2;
 let g=card('液の中のイオンと、動く向き')+dkT(260,62,`${cu?'塩化銅':ac?'塩化水素':'水酸化ナトリウム'}は、水にとけると電離する`,17)+(cu?dkT(128,117,'塩化銅',25):'')+picEq(cu?292:260,108,cu?['→','i:Cu','＋','i:Cl','i:Cl']:ac?['HCl','→','i:H','＋','i:Cl']:['NaOH','→','i:Na','＋','i:OH'])+`<path d="M40 148H480" stroke="#b9cbd5" stroke-width="2"/>`;
 for(const[y,k,q]of[[190,KC,'＋'],[246,ac?'Cl':'OH','−']]){const neg=q==='＋';g+=ionG(k,70,y,23)+dkT(106,y+6,`${q}の電気を帯びる`,16,'start')+dkT(262,y+6,'→',22)+`<rect x="292" y="${y-19}" width="194" height="38" rx="19" fill="${neg?'#1f5fc4':'#cf2438'}"/><text x="389" y="${y+6}" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">${neg?'陰極（−）':'陽極（＋）'}へ引かれる</text>`}
 const show=far&&col;g+=`<rect x="36" y="290" width="448" height="116" rx="14" fill="#fff6dc" stroke="#f0a400" stroke-width="2.5"/>`+(show?dkT(260,322,`色が広がった向き：${ac?'陰極（−）':'陽極（＋）'}`,17)+dkT(166,372,`${cu?'青色':ac?'酸性':'アルカリ性'}のもと ＝`,21)+ionG(kk,274,366,24)+dkT(312,372,cu?'銅イオン':ac?'水素イオン':'水酸化物イオン',19,'start'):dkT(260,342,`${cu?'青色':ac?'酸性':'アルカリ性'}のもとは、どちらのイオン？`,20)+dkT(260,374,'電圧を加えて、色の広がる向きから考えよう',16));$('xh2').innerHTML=g};
$('xhh').onclick=()=>{M.liq='hcl';M.on=false;build()};$('xho').onclick=()=>{M.liq='naoh';M.on=false;build()};$('xhc').onclick=()=>{M.liq='cucl';M.on=false;build()};for(const z of['ph','blue','red'])$('xh_'+z).onclick=()=>{M.pap=z;M.on=false;build()};
$('xhpw').onclick=()=>{M.on=!M.on;if(!M.on)build()};$('xhfl').onclick=()=>{M.dir*=-1;M.key=''};inp('xhv',v=>M.v=v);
animate($('xh1'),step);
parts.acid={get:()=>({liq:M.liq,pap:M.pap,on:M.on,dir:M.dir,v:M.v}),start:d=>{if(d){M.liq=d.liq;M.pap=d.pap;M.on=d.on;M.dir=d.dir;M.v=d.v;}build();M.k2='';setv('xhv',M.v,1);step(0)}};
}

/* ---- 4. pHと指示薬 ---- */
{
const PH=['#d9203a','#e23a2e','#ea5a2a','#f07f28','#f5a52a','#f7cb3c','#cfd450','#7dbb57','#4ea878','#3590a0','#2f74b5','#3559ae','#42449f','#503892','#5c2f85'];
const phc=v=>{const i=Math.min(13,Math.floor(v));return cMix(PH[i],PH[i+1],v-i)};
const SB=[['レモン',2],['食酢',3],['水',7],['石けん水',10],['石灰水',12]],M={p:3,sp:3,L:[],nn:'',key:''},B=[64,196,456,396];
// 粒の数は、H+ と OH- の多い少ないを比べるための目安
const num=v=>[v<7?Math.round(2+(7-v)*1.7):v>7?1:2,v>7?Math.round(2+(v-7)*1.7):v<7?1:2];
const fit=()=>{const[a,b]=num(M.p);for(const[k,n]of[['H',a],['OH',b]]){let c=cnt(M.L,k);while(c>n){M.L.splice(M.L.findIndex(p=>p.k===k),1);c--}while(c<n){M.L.push({...scatter([k],B)[0],r:17});c++}}};
$('xi1').innerHTML='<g id="xi1g"></g><rect x="20" y="40" width="480" height="100" fill="transparent" style="cursor:ew-resize;touch-action:pan-y"/>';
$('xisb').innerHTML=SB.map(([n,v])=>`<button data-v="${v}">${n}</button>`).join('');
const x=t=>40+t*440/14,step=dt=>{M.sp=ease(M.sp,M.p,dt,9);const v=M.sp;fit();swim(M.L,dt,()=>B,()=>null);let g=card('pHのものさし');
 for(let i=0;i<14;i++)for(let j=0;j<4;j++)g+=`<rect x="${x(i+j/4)}" y="76" width="${440/56+.6}" height="34" fill="${phc(i+j/4)}"/>`;for(let i=0;i<15;i++)g+=dkT(x(i),130,i,15);
 g+=`<path d="M${x(v)} 106l-11 -56h22Z" fill="${INK}" stroke="#fff" stroke-width="2"/>`+dkT(x(2.4),158,'← 酸性が強い',15)+dkT(x(7),158,'中性',15)+dkT(x(11.4),158,'アルカリ性が強い →',15);
 g+=`<rect x="60" y="${B[1]}" width="400" height="204" fill="#eaf6fb"/><path d="M56 176V384Q56 404 76 404H444Q464 404 464 384V176" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;for(const p of M.L)g+=ionG(p.k,p.x,p.y,p.r);$('xi1g').innerHTML=g;
 const q=v.toFixed(2);if(q===M.key)return;M.key=q;
 const btb=v<5.8?'#f6d93b':v<6.6?cMix('#f6d93b','#54b558',(v-5.8)/.8):v<7.4?'#54b558':v<8?cMix('#54b558','#2f6fd0',(v-7.4)/.6):'#2f6fd0',pp=v<8?'#eef6fa':v<10?cMix('#eef6fa','#e0297b',(v-8)/2):'#e0297b',lit=v<4.5?'#e58a9b':v>8.3?'#7f9bdc':null,mg=v<3.5?1:v<5?.4:0;let o=card('指示薬と、マグネシウムの変化');
 const name=(X,a,b,t)=>dkT(X,b?278:288,a,15)+(b?dkT(X,297,b,15):'')+`<rect x="${X-46}" y="308" width="92" height="30" rx="15" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+dkT(X,329,t,15,'middle','font-weight:900');
 const tube=(i,a,b,c,t)=>{const X=56+i*102;return`<path d="M${X-29} 92V222a29 29 0 0 0 58 0V92" fill="${c}"/><path d="M${X-29} 62V222a29 29 0 0 0 58 0V62" fill="none" stroke="#8aa0ac" stroke-width="4.5" stroke-linecap="round"/>`+name(X,a,b,t)};
 o+=tube(0,'BTB溶液','',btb,v<5.9?'黄色':v<6.6?'黄緑色':v<=7.5?'緑色':'青色')+tube(1,'フェノール','フタレイン溶液',pp,v<8.2?'無色':v<9.5?'うすい赤':'赤色');
 for(const[i,n,b]of[[2,'青色','#7f9bdc'],[3,'赤色','#e58a9b']]){const X=56+i*102,c=lit||b;o+=`<rect x="${X-19}" y="62" width="38" height="190" rx="4" fill="${b}"/><rect x="${X-19}" y="156" width="38" height="96" rx="4" fill="${c}"/><path d="M${X-30} 156h60" stroke="#8aa0ac" stroke-width="2.5" stroke-dasharray="4 4"/>`+name(X,n,'リトマス紙',c===b?'変化なし':i===2?'赤色に':'青色に')}
 o+=tube(4,'マグネシウム','リボン','#eef6fa',mg?'水素が発生':'変化なし')+`<rect x="458" y="150" width="12" height="92" rx="2" fill="#9aa6af"/>`;if(mg)for(let i=0;i<11*mg;i++)o+=`<circle cx="${444+(i*17)%40}" cy="${104+(i*37)%126}" r="${3.5+i%3}" fill="#fff" stroke="#8aa0ac" stroke-width="1.5"/>`;
 const st=v<6.8?'酸性':v>7.2?'アルカリ性':'中性';o+=`<rect x="60" y="358" width="400" height="48" rx="24" fill="${phc(v)}"/><text x="260" y="389" text-anchor="middle" style="fill:${v>3.5&&v<8?INK:'#fff'};font-size:20px;font-weight:900">pH試験紙の色　pH ${f1(v)}・${st}</text>`;$('xi2').innerHTML=o;
 $('xipo').textContent=`pH ${f1(M.p)}`;setv('xip',M.p);all('#xisb button').forEach(b=>press(b,+b.dataset.v===M.p));
 put('xisay',M.p<7?`<b>酸性</b>です。${hm2('H^+^')} が ${hm2('OH^−^')} より多くあります。BTB溶液は${M.p>6.5?'緑色':M.p>5.8?'黄緑色':'黄色'}、フェノールフタレイン溶液は無色のままです。`:M.p>7?`<b>アルカリ性</b>です。${hm2('OH^−^')} が ${hm2('H^+^')} より多くあります。${M.p>8.2?'BTB溶液は青色、フェノールフタレイン溶液は赤色になります。':'中性に近いので、フェノールフタレイン溶液はまだ無色です。'}`:`<b>中性</b>です。${hm2('H^+^')} と ${hm2('OH^−^')} の数が同じです。BTB溶液は緑色、フェノールフタレイン溶液は無色です。`)};
inp('xip',v=>M.p=v);$('xisb').onclick=e=>{const b=e.target.closest('button');if(b)setv('xip',M.p=+b.dataset.v,1)};
{let on=false;const v=$('xi1'),mv=e=>setv('xip',M.p=clamp(Math.round((svgPt(v,e).x-40)/440*28)/2,0,14),1);v.addEventListener('pointerdown',e=>{if(e.target.tagName!=='rect'||svgPt(v,e).y>140)return;on=true;v.setPointerCapture(e.pointerId);mv(e)});v.addEventListener('pointermove',e=>{if(on)mv(e)});const up=()=>on=false;v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)}
animate($('xi1'),step);
parts.indicator={get:()=>({ph7:M.p}),start:d=>{if(d)M.p=d.ph7;M.sp=M.p;M.L=[];M.key='';setv('xip',M.p,1);step(0)}};
}

/* ---- 5. 中和 ---- */
{
const MD={na:{ac:'塩酸',al:'水酸化ナトリウム水溶液',c:'Na',a:'Cl',salt:'塩化ナトリウム',f:'HCl ＋ NaOH → NaCl ＋ H_2_O'},ba:{ac:'硫酸',al:'水酸化バリウム水溶液',c:'Ba',a:'SO',salt:'硫酸バリウム',f:'H_2_SO_4_ ＋ Ba(OH)_2_ → BaSO_4_ ＋ 2H_2_O'}};
const IND={btb:['BTB溶液',['#f6d93b','#63bf66','#4f8be0'],['黄色','緑色','青色']],pp:['フェノールフタレイン溶液',['#e8f2f7','#e8f2f7','#ee4f97'],['無色','無色','赤色']]};
// dir 0：酸にアルカリを加える　1：アルカリに酸を加える
const M={md:'na',dir:0,ind:'btb',ac:6,k:1,add:0,tot:false,L:[],wat:[],sed:[],drops:[],todo:0,cd:0,col:[246,217,59],op:.42,key:''},MAX=()=>M.k>1?8:12;
// 加えた回数 n のときの、イオンの数
const num=n=>{const b=M.md==='ba',z=b?2:1,u=n*M.k,A=M.ac,rest=Math.max(0,A-u),over=Math.max(0,u-A),m=Math.min(u,A),d=M.dir;return{H:z*(d?over:rest),OH:z*(d?rest:over),c:b?(d?rest:over):d?A:u,a:b?(d?over:rest):d?u:A,w:z*m,s:b?m:0}};
// 混ざりきる前も、多いほうのイオンで液の性質を決める
const tone=(H,OH)=>H>OH?0:OH>H?2:1,rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const top=()=>258-M.vol*9,box=()=>[76,top(),444,396];
const build=()=>{const d=MD[M.md],q=num(M.add);M.vol=M.add;M.L=scatter([...rep('H',q.H),...rep('OH',q.OH),...rep(d.c,q.c),...rep(d.a,q.a)],box());M.wat=[];M.drops=[];M.todo=0;M.sed=[...Array(q.s)].map((_,i)=>sedAt(i));M.key=''};
const sedAt=i=>{const r=i<8?0:1;return{x:118+(i%8)*41+(r?20:0),y:384-r*17}};
const set=n=>{n=clamp(n,0,MAX());if(n<M.add){M.add=n;build();tint()}else{M.todo+=n-M.add;M.add=n}M.key=''};
const step=dt=>{const d=MD[M.md];M.vol=ease(M.vol,M.add-M.todo,dt,5);M.cd-=dt;if(M.todo>0&&M.cd<=0){M.todo--;M.cd=.28;M.drops.push({y:112,v:60})}
 const ty=top();for(const p of M.drops){p.v+=520*dt;p.y+=p.v*dt;if(p.y>ty){p.done=1;for(let i=0;i<M.k;i++){M.L.push(mk(M.dir?d.a:d.c,250+i*26,ty+26));for(let j=0;j<(M.md==='ba'?2:1);j++)M.L.push(mk(M.dir?'H':'OH',276+i*26-j*50,ty+44))}}}M.drops=M.drops.filter(p=>!p.done);
 // 水素イオンと水酸化物イオンは、引き合って水になる（バリウムイオンと硫酸イオンも同じように結びつく）
 const pair=(a,b,fn)=>{for(const p of M.L.filter(p=>p.k===b)){if(p.gone)continue;const[q,r]=near(M.L.filter(q=>q.k===a&&!q.gone),q=>Math.hypot(q.x-p.x,q.y-p.y));if(!q)break;if(r<38){p.gone=q.gone=1;fn((p.x+q.x)/2,(p.y+q.y)/2)}else{p.f=[(q.x-p.x)/r*120,(q.y-p.y)/r*120];q.f=[(p.x-q.x)/r*60,(p.y-q.y)/r*60]}}};
 for(const p of M.L)p.f=null;pair('H','OH',(x,y)=>M.wat.push({x,y,life:2.4}));if(M.md==='ba')pair('SO','Ba',(x,y)=>M.sed.push({...sedAt(M.sed.length),px:x,py:y}));M.L=M.L.filter(p=>!p.gone);
 swim(M.L,dt,box,p=>p.f);for(const w of M.wat)w.life-=dt;M.wat=M.wat.filter(w=>w.life>0);
 const h=cnt(M.L,'H'),oh=cnt(M.L,'OH'),to=IND[M.ind][1][tone(h,oh)];{const k=1-Math.exp(-dt*5),op=M.ind==='pp'&&tone(h,oh)<2?.75:.42;M.col=M.col.map((v,i)=>v+(rgb(to)[i]-v)*k);M.op+=(op-M.op)*k}
 let o=card('')+`<rect x="72" y="${ty}" width="376" height="${400-ty}" fill="rgb(${M.col.map(Math.round)})" opacity="${M.op.toFixed(3)}"/><path d="M68 148V384Q68 404 88 404H432Q452 404 452 384V148" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
 o+=`<path d="M246 14h28v12h-28Z" fill="#e58a9b"/><path d="M250 26h20V88L264 108H256L250 88Z" fill="#cfe3fb" stroke="#5c6f7a" stroke-width="2.5"/>`+dkT(284,44,M.dir?d.ac:d.al,16,'start')+dkT(284,68,`1回に2cm³ずつ（${M.k>1?'こい':'うすい'}）`,14,'start')+dkT(16,46,'ビーカー',14,'start')+dkT(16,68,M.dir?d.al:d.ac,16,'start')+dkT(16,91,'＋'+IND[M.ind][0],M.ind==='pp'?13:14,'start');
 for(const p of M.drops)o+=`<path d="M260 ${p.y-12}q9 12 0 18q-9 -6 0 -18" fill="#6fa4ea" stroke="#fff"/>`;
 for(const p of M.sed){p.px=ease(p.px??p.x,p.x,dt,3);p.py=ease(p.py??p.y,p.y,dt,2);o+=`<rect x="${p.px-19}" y="${p.py-9}" width="38" height="18" rx="5" fill="#fff" stroke="#8aa0ac" stroke-width="1.8"/><text x="${p.px}" y="${p.py+4}" text-anchor="middle" class="dk" style="font-size:10px">${fm('BaSO_4_')}</text>`}
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,p.r);for(const w of M.wat)o+=`<g opacity="${clamp(w.life,0,1)}"><ellipse cx="${w.x}" cy="${w.y}" rx="28" ry="17" fill="#fff" stroke="#1f6fd0" stroke-width="2"/><text x="${w.x}" y="${w.y+6}" text-anchor="middle" class="dk" style="font-size:16px;font-weight:900">${fm('H_2_O')}</text></g>`;
 $('xn1').innerHTML=o;
 const n=M.add-M.todo-M.drops.length,k=[M.md,M.ac,M.k,M.add,n,M.tot,M.dir,M.ind].join();if(k===M.key)return;M.key=k;
 for(const i of[0,1])press($('xnd'+i),M.dir===i);for(const z in IND)press($('xni_'+z),z===M.ind);press($('xnna'),M.md==='na');press($('xnba'),M.md==='ba');$('xnv').max=MAX()*2;setv('xnv',M.add*2);$('xnvo').textContent=M.add*2+' cm³';setv('xna',M.ac);$('xnao').textContent={4:'うすい',6:'ふつう',8:'こい'}[M.ac];press($('xnk1'),M.k===1);press($('xnk2'),M.k===2);press($('xntot'),M.tot);$('xnadd').disabled=M.add>=MAX();
 const q=num(n),cI=ION[d.c],aI=ION[d.a],lab=I=>I[0].replace('4','_4_')+`^${I[1]}^`,LN=[['H',ION.H],['OH',ION.OH],['c',cI],['a',aI]],nx=MAX(),sum=r=>r.H+r.OH+r.c+r.a;
 let ym=0;for(let i=0;i<=nx;i++){const r=num(i);ym=Math.max(ym,M.tot?sum(r):Math.max(r.H,r.OH,r.c,r.a))}ym=Math.ceil(ym/4)*4;const gx=i=>64+i/nx*420,gy=v=>356-v/ym*270,sy=ym>24?8:ym>12?4:2;
 let g=card('イオンの数の変わり方','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let v=0;v<=ym;v+=sy)g+=`<path d="M64 ${gy(v)}H484" stroke="#dbe5ea" stroke-width="1.5"/>`+dkT(54,gy(v)+5,v,14,'end');for(let i=0;i<=nx;i+=2)g+=dkT(gx(i),378,i*2,14);
 const nn=M.ac/M.k;if(n>=nn)g+=`<path d="M${gx(nn)} 356V72" stroke="#3f9a46" stroke-width="2.5" stroke-dasharray="6 5"/>`+dkT(gx(nn),64,'ちょうど中性',15,'middle','fill:#2c7a33!important');
 g+=`<path d="M64 70V356H484" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(484,404,`加えた${M.dir?d.ac:d.al}の体積（cm³）`,15,'end');
 const ends=[];const line=(f,c,t,dash='')=>{const P=[];for(let i=0;i<=n;i+=.5)P.push(`${gx(i).toFixed(1)} ${gy(f(num(i))).toFixed(1)}`);const y=gy(f(q));g+=`<path d="M${P.join('L')}" fill="none" stroke="${c}" stroke-width="${dash?3:5}" stroke-dasharray="${dash}" stroke-linejoin="round" opacity=".9"/><circle cx="${gx(n)}" cy="${y}" r="6" fill="${c}"/>`;ends.push([y,c,t])};
 if(M.tot)line(sum,'#55697a','合計','8 5');for(const[key,I]of[LN[3],LN[2],LN[0],LN[1]])line(r=>r[key],I[2],lab(I));
 ends.sort((a,b)=>a[0]-b[0]);ends.forEach((e,i)=>e[3]=i?Math.max(e[0],ends[i-1][3]+20):e[0]);const ov=Math.max(0,ends.at(-1)[3]-352);if(ov)for(let i=ends.length-1,l=352;i>=0;i--){ends[i][3]=Math.min(ends[i][3],l);l=ends[i][3]-20}
 const rt=gx(n)<430;for(const[,c,t,y]of ends)g+=`<text x="${gx(n)+(rt?12:-12)}" y="${y+6}" text-anchor="${rt?'start':'end'}" style="fill:${c};font-size:18px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px">${fm(t)}</text>`;$('xn2').innerHTML=g;
 const t=tone(q.H,q.OH),cn=IND[M.ind][2][t];cells('xncell',[[hm2('H^+^ の数'),q.H+'個'],[hm2('OH^−^ の数'),q.OH+'個'],['できた水',q.w+'個'],['液の性質',['酸性','中性','アルカリ性'][t]+`（${cn}）`]]);put('xneq',`<b>${hm2(d.f)}</b>`);
 const ba=M.md==='ba',D=M.dir,X=hm2(D?'OH^−^':'H^+^'),Y=hm2(D?'H^+^':'OH^−^'),S0=D?'アルカリ性':'酸性',S1=D?'酸性':'アルカリ性',be=D?d.al:d.ac,ad=D?d.ac:d.al,rest=D?q.OH:q.H,over=D?q.H:q.OH;
 const pn=M.ind!=='pp'?'':D?'フェノールフタレイン溶液の赤色は、ちょうど中性になると消えます。':'フェノールフタレイン溶液は中性でも無色なので、色だけでは、ちょうど中性になったことが分かりません。';
 put('xnsay',n===0?`${be}には${D?'水酸化物イオン':'水素イオン'}があるので${S0}です。${ad}を加えていこう。`:rest?`${hm2('H^+^ と OH^−^')} が結びついて<b>水</b>になり（<b>中和</b>）、${X} が減っていきます。まだ ${X} が残っているので<b>${S0}</b>ですが、中和はもう起きています。`:over?`${X} がなくなったので、加えた ${Y} は<b>そのまま残り</b>、${S1}になります。新しい中和は起きません。`:ba?`ちょうど中性です。硫酸バリウムは水にとけない<b>白い沈殿</b>なので、イオンがほとんどなくなり、<b>電流もほとんど流れません</b>。${pn}`:`ちょうど中性です。塩化ナトリウムは水の中で<b>電離したまま</b>なので、イオンは残っています。水を蒸発させると、食塩の結晶が出てきます。${pn}`)};
const tint=()=>{const q=num(M.add),t=tone(q.H,q.OH);M.col=rgb(IND[M.ind][1][t]);M.op=M.ind==='pp'&&t<2?.75:.42;M.key=''};
for(const i of[0,1])$('xnd'+i).onclick=()=>{M.dir=i;M.add=0;build();tint()};for(const z in IND)$('xni_'+z).onclick=()=>{M.ind=z;tint()};
$('xnna').onclick=()=>{M.md='na';M.add=0;build();tint()};$('xnba').onclick=()=>{M.md='ba';M.add=0;build();tint()};$('xnk1').onclick=()=>{M.k=1;M.add=0;build();tint()};$('xnk2').onclick=()=>{M.k=2;M.add=0;build();tint()};
$('xnadd').onclick=()=>set(M.add+1);$('xnre').onclick=()=>set(0);$('xntot').onclick=()=>{M.tot=!M.tot};inp('xnv',v=>set(Math.round(v/2)));inp('xna',v=>{M.ac=v;M.add=0;build();tint()});
animate($('xn1'),step);
parts.neutral={get:()=>({md:M.md,acid:M.ac,dir:M.dir,ind:M.ind,k:M.k,add:M.add,tot:M.tot}),start:d=>{if(d){M.md=d.md;M.ac=d.acid;M.dir=d.dir;M.ind=d.ind;M.k=d.k;M.add=d.add;M.tot=d.tot}build();tint();setv('xnv',M.add*2,1);setv('xna',M.ac,1);step(0)}};
}

/* ---- 6. 金属のイオンへのなりやすさ ---- */
const MT={Mg:['マグネシウム',3,'#c3c8cc'],Zn:['亜鉛',2,'#97a3ad'],Cu:['銅',1,'#c8693a']},MK=['Mg','Zn','Cu'];
{
const SN={Mg:'硫酸マグネシウム水溶液',Zn:'硫酸亜鉛水溶液',Cu:'硫酸銅水溶液'},DC={Cu:'#a9492a',Zn:'#4d5963'};
const M={m:'Zn',s:'Cu',seen:{},L:[],at:[],dep:[],fx:[],cd:0,dn:0,go:false,key:''},N=10,PL=212,PR=308,LY=132,bb=(s,d)=>{const g=d>.25?0:48;return s?[PR+6-g,LY,502,322]:[18,LY,PL-6+g,322]},gX=i=>118+i*134,gY=j=>84+j*112;
const rx=(m,s)=>MT[m][1]>MT[s][1];
const build=()=>{M.dn=0;M.L=[bb(0,1),bb(1,1)].flatMap((b,s)=>scatter([...rep(M.s,N/2),...rep('SO',N/2)],b).map(p=>({...p,s,r:p.r-1})));M.at=[0,1].flatMap(s=>[...Array(6)].map((_,i)=>({s,y:151+i*30.5})));M.sd=0;M.dep=[];M.fx=[];M.cd=.5;M.key=''};
$('xm1').innerHTML='<g id="xmg"></g><rect width="520" height="430" fill="transparent" style="cursor:pointer"/>';
const step=dt=>{const r=rx(M.m,M.s);if(M.go)M.dn=Math.min(1,M.dn+dt/(calm?.1:1.1));const up=(1-sg(M.dn,0,1))*-214;if(M.go&&M.dn>=1){M.cd-=dt;if(r&&M.cd<=0&&M.dep.length<N){const sd=M.sd^=1,i=M.at.map((a,i)=>a.out||a.s!==sd?-1:i).filter(i=>i>=0),c=M.L.filter(p=>p.k===M.s&&p.s===sd&&!p.tk);if(i.length&&c.length){const face=sd?PR:PL,[p]=near(c,p=>Math.abs(p.x-face)),j=i.reduce((a,b)=>Math.abs(M.at[b].y-p.y)<Math.abs(M.at[a].y-p.y)?b:a),y=M.at[j].y;M.at[j].out=1;p.tk=1;p.ty=y;p.tx=face+(sd?16:-16);M.cd=.5;M.L.push(mk(M.m,face+(sd?14:-14),y-2,{vx:sd?120:-120,s:sd,r:15}));M.fx.push({y,p,x:face+(sd?-14:14),t:0})}}}
 swim(M.L.filter(p=>!p.tk),dt,p=>bb(p.s,M.dn),()=>null,1);for(const p of M.L)if(p.tk){const d=Math.hypot(p.tx-p.x,p.ty-p.y);if(d<8){p.end=1;M.dep.push({x:p.s?PR+2:PL-2,y:p.ty})}else{const v=Math.min(d,170*dt);p.x+=(p.tx-p.x)/d*v;p.y+=(p.ty-p.y)/d*v}}M.L=M.L.filter(p=>!p.end);
 const blue=cnt(M.L,'Cu')/N;let o=card(`${MT[M.m][0]}の板を、${SN[M.s]}に入れる`)+`<path d="M14 ${LY}H506V320Q506 332 494 332H26Q14 332 14 320Z" fill="${cMix('#eef6fa','#9bd8ea',clamp(blue,0,1))}"/><clipPath id="xmc"><rect y="36" width="520" height="300"/></clipPath><g clip-path="url(#xmc)"><g transform="translate(0 ${up.toFixed(1)})"><path d="M260 -60V112" stroke="#5c6f7a" stroke-width="7"/><rect x="${PL}" y="106" width="${PR-PL}" height="218" rx="6" fill="${MT[M.m][2]}"/>`;
 for(let j=0;j<6;j++)for(const i of[0,1])o+=atomG(M.m,246+i*28,151+j*30.5,13,.9);for(const a of M.at)if(!a.out)o+=atomG(M.m,a.s?PR-12:PL+12,a.y,14);
 o+=`</g></g><path d="M14 ${LY}H506" stroke="#6fb6cf" stroke-width="2.5"/><path d="M12 84V318Q12 334 28 334H492Q508 334 508 318V84" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
for(const d of M.dep)o+=`<circle cx="${d.x}" cy="${d.y}" r="15" fill="${DC[M.s]}" stroke="#fff" stroke-width="1.5"/><text x="${d.x}" y="${d.y+5}" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:900">${M.s}</text>`;
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,p.r);M.fx=M.fx.filter(f=>!f.p.end);for(const f of M.fx){f.t=Math.min(1,f.t+dt*1.6);for(const s of[-9,9])o+=eG(f.x+(f.p.x-f.x)*f.t*.8,f.y+(f.p.y-f.y)*f.t*.8+s,7)}
 o+=M.dn<1?dkT(260,382,M.go?'水溶液に入れると…':'板を水溶液に入れると、どうなるかな？',20):r?dkT(260,362,fm(`板：${M.m} → ${M.m}^2+^ ＋ 2e^−^　　水溶液：${M.s}^2+^ ＋ 2e^−^ → ${M.s}`),17)+dkT(260,396,`${MT[M.m][0]}がイオンになり、${MT[M.s][0]}が原子になって付く`,19):dkT(260,372,M.m===M.s?'同じ金属どうしなので、見た目の変化はない':`${MT[M.m][0]}は、${MT[M.s][0]}よりイオンになりにくい`,19)+(M.m===M.s?'':dkT(260,402,'電子の受け渡しは起こらない',17));$('xm2').innerHTML=o;
 if(M.go&&(!r&&M.cd<-1||M.dep.length>1))M.seen[M.m+M.s]=1;
 const k=[M.m,M.s,M.go,M.dn>=1,Object.keys(M.seen),M.dep.length].join();if(k===M.key)return;M.key=k;
 let g=card('');MK.forEach((s,i)=>g+=dkT(gX(i)+62,38,fm(`${s}^2+^の水溶液`),16)+dkT(gX(i)+62,60,`（${SN[s].replace('水溶液','')}）`,12));
 MK.forEach((m,j)=>{g+=dkT(60,gY(j)+46,m,26)+dkT(60,gY(j)+70,MT[m][0],14);MK.forEach((s,i)=>{const x=gX(i),y=gY(j),se=M.seen[m+s],r=rx(m,s),on=m===M.m&&s===M.s,pin=se||on&&M.dn>=1;g+=`<rect x="${x}" y="${y}" width="124" height="104" rx="14" fill="#fff" stroke="${on?INK:'#b9cbd5'}" stroke-width="${on?5:2}"/><circle cx="${x+62}" cy="${y+40}" r="31" fill="${s==='Cu'?(se&&r?'#d3eef6':'#9bd8ea'):'#eaf4f8'}" stroke="#8aa0ac" stroke-width="2"/>${pin?`<rect x="${x+52}" y="${y+16}" width="20" height="48" rx="3" fill="${MT[m][2]}"/>`:''}`+(se&&r?`<path d="M${x+50} ${y+36}h24v26q-12 7 -24 0Z" fill="${DC[s]}"/>`:'')+dkT(x+62,y+93,se?r?`${MT[s][0]}が付いた`:'変化なし':'？',14,'middle',se&&r?'font-weight:900;fill:#a3361a!important':'')})});$('xmg').innerHTML=g;
 for(const z of MK){press($('xmm'+z),z===M.m);press($('xms'+z),z===M.s)}$('xmgo').textContent=M.go?'もう一度入れる':'金属の板を入れる';const all9=Object.keys(M.seen).length===9;press($('xmall'),all9);$('xmall').textContent=all9?'結果をかくす':'全部の結果を見る';
 put('xmsay',!M.go?`「金属の板を入れる」をおして、変化を見よう。図のマスをおしても、組み合わせを選べます。`:r?`${MT[M.m][0]}が<b>電子を失って</b>イオンになり、その電子を${MT[M.s][0]}イオンが<b>受け取って</b>${MT[M.s][0]}になります。だから、${MT[M.m][0]}は${MT[M.s][0]}より<b>イオンになりやすい</b>といえます。${M.s==='Cu'?'銅イオンが減るので、水溶液の青色がうすくなります。':''}`:M.m===M.s?'同じ金属の組み合わせでは、なりやすさをくらべられません。':`変化しません。${MT[M.m][0]}は${MT[M.s][0]}よりイオンになりにくく、電子をわたせないからです。`);
 const kn=[['Mg','Cu'],['Mg','Zn'],['Zn','Cu']].filter(([a,b])=>M.seen[a+b]||M.seen[b+a]).length;put('xmrank',kn===3?'イオンになりやすい順：<b>Mg ＞ Zn ＞ Cu</b>':`イオンになりやすい順：<b>？ ＞ ？ ＞ ？</b>　（ちがう金属の組み合わせを調べると分かります）`)};
const pick=(m,s)=>{M.m=m;M.s=s;M.go=false;build()};for(const z of MK){$('xmm'+z).onclick=()=>pick(z,M.s);$('xms'+z).onclick=()=>pick(M.m,z)}
$('xmgo').onclick=()=>{build();M.go=true};$('xmall').onclick=()=>{if(Object.keys(M.seen).length===9)M.seen={};else for(const a of MK)for(const b of MK)M.seen[a+b]=1;M.key=''};
$('xm1').addEventListener('click',e=>{const p=svgPt($('xm1'),e),i=Math.floor((p.x-114)/134),j=Math.floor((p.y-80)/112);if(i>=0&&i<3&&j>=0&&j<3){pick(MK[j],MK[i]);M.go=true}});
animate($('xm1'),step);
parts.ionrank={get:()=>({m:M.m,s:M.s,go:M.go,seen:{...M.seen}}),start:d=>{if(d){M.m=d.m;M.s=d.s;M.go=d.go;M.seen=d.seen}build();step(0)}};
}

/* ---- 7. ダニエル電池 ---- */
{
const CB={zc:['Zn','Cu',1],mc:['Mg','Cu',1.6],mz:['Mg','Zn',.6]},SF={Mg:'硫酸マグネシウム',Zn:'硫酸亜鉛',Cu:'硫酸銅'};
const M={cb:'zc',on:false,sep:true,L:[],dep:[],bad:[],eat:0,i:0,ph:0,z:.1,rot:0,cd:0,cb2:0,alt:0,n:0,key:''},NP=8,RI=13,XN=104,XP=416,TOP=196,BOT=396,MID=260;
const build=()=>{const[a,b]=CB[M.cb];M.L=[...scatter([...rep(a,3),...rep('SO',3)],[130,TOP,MID-6,BOT]).map(p=>({...p,s:0})),...scatter([...rep(b,NP),...rep('SO',NP)],[MID+6,TOP,478,BOT]).map((p,i)=>({...p,s:1,z:i%3>0}))];for(const p of M.L)p.r=p.k==='SO'?14:RI;M.z=.1;M.dep=[];M.bad=[];M.eat=M.n=M.i=M.cd=0;M.cb2=1;M.alt=0;M.key=''};
// p.cr：セロハンを通っている途中。左右はビーカー全体、上下はいつも TOP〜BOT
const bx=p=>p.cr?[42,TOP,478,BOT]:M.sep?(p.s?[MID+4,TOP,478,BOT]:[42,TOP,MID-4,BOT]):[42,TOP,478,BOT];
const wall=p=>{const to=p.k!==CB[M.cb][1]?0:!M.sep&&(p.z||!M.on)?XN:XP;for(const x of[XN,XP])if(p.y<372+p.r&&(!to||x===to)){const d=p.x-x,m=13+p.r-Math.abs(d);if(m>0)p.x+=(d<0?-1:1)*m}};
const step=dt=>{const[a,b,pw]=CB[M.cb],left=cnt(M.L,b),cov=M.sep?0:M.bad.length/3,P=left>0?pw*Math.max(0,1-cov):0;M.i=ease(M.i,M.on?P:0,dt,4);M.ph+=M.i*dt*60;M.rot+=M.i*dt*420;if(M.i>.04)M.z=(M.z+dt*.26)%1;
 swim(M.L,dt,bx,p=>{if(p.cr)return[p.cr*75,0];if(p.k!==b)return[0,0];if(!M.sep&&(p.z||P<.05))return pull(p,XN,55);return M.on&&P>.05?pull(p,XP,26*Math.sqrt(pw)):[0,0]},1);
 for(const p of M.L)if(p.cr&&(p.cr<0?p.x<MID-26:p.x>MID+26)){p.s=p.cr<0?0:1;p.cr=0}M.L.forEach(wall);for(const p of M.L)p.y=clamp(p.y,TOP+p.r,BOT-p.r);
 const born=()=>{M.eat++;const y=215+(M.eat*67)%140;M.L.push(mk(a,XN+32,y,{s:0,vx:60,r:RI}));M.fl=.6};
 M.cd-=dt;if(M.on&&P>.05&&M.cd<=0){const[p,d]=near(M.L.filter(p=>p.k===b&&p.y<368&&!p.cr&&(M.sep||!p.z)),p=>Math.abs(p.x-XP)-13-p.r);if(p&&d<4){M.L.splice(M.L.indexOf(p),1);const sd=p.x<XP?-1:1,n=M.dep.filter(q=>q.s===sd).length;M.dep.push({s:sd,x:XP+sd*20,y:356-(n%7)*22});M.n++;M.cd=1.5/P;born();
  // 電気のかたよりをなくすように、セロハンを通ってイオンが動く
  if(M.sep){M.alt^=1;const[q]=near(M.L.filter(q=>!q.cr&&(M.alt?q.k==='SO'&&q.s===1:q.k===a&&q.s===0)),q=>Math.abs(q.x-MID));if(q)q.cr=M.alt?-1:1}}}
 if(!M.sep){M.cb2-=dt;if(M.cb2<=0&&M.bad.length<12){const[p,d]=near(M.L.filter(p=>p.k===b&&p.y<368),p=>Math.abs(p.x-XN)-13-p.r);if(p&&d<24){M.L.splice(M.L.indexOf(p),1);const sd=p.x<XN?-1:1,n=M.bad.filter(q=>q.s===sd).length;M.bad.push({s:sd,x:XN+sd*20,y:356-(n%7)*22+(n>6?11:0)});M.cb2=.6;born()}}}
 const cl=k=>k==='Cu'?'#a6dcec':'#eaf4f8';let o=card('')+(M.sep?`<rect x="40" y="${TOP}" width="220" height="${BOT+4-TOP}" fill="${cl(a)}"/><rect x="260" y="${TOP}" width="220" height="${BOT+4-TOP}" fill="${cMix('#eaf4f8',cl(b),clamp(left/NP,0,1))}"/>`:`<rect x="40" y="${TOP}" width="440" height="${BOT+4-TOP}" fill="${cMix('#eaf4f8',cl(b),clamp(left/NP,0,1)*.7)}"/>`)+`<path d="M36 170V384Q36 404 56 404H464Q484 404 484 384V170" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`+(M.sep?`<path d="M260 172V402" stroke="#b36b00" stroke-width="5" stroke-dasharray="9 6"/>`+dkT(260,166,'セロハン',15):'');
 const W1=[[XN,112],[XN,60],[226,60]],W2=M.on?[[294,60],[XP,60],[XP,112]]:[[350,60],[XP,60],[XP,112]];o+=wireP(W1)+wireP(W2)+(M.on?'':`<path d="M294 60L340 34" stroke="#5c6f7a" stroke-width="6" stroke-linecap="round"/><circle cx="350" cy="60" r="6" fill="#5c6f7a"/>`);
 o+=`<circle cx="260" cy="60" r="35" fill="#fff" stroke="${INK}" stroke-width="3"/><g transform="translate(260 60) rotate(${M.rot})"><path d="M0 0C-12 -10 -10 -28 0 -28S12 -10 0 0C12 10 10 28 0 28S-12 10 0 0" fill="#ff9a3d" stroke="${INK}" stroke-width="2"/><circle r="5" fill="${INK}"/></g>`+dkT(260,112,'モーター',14);
 const th=Math.max(12,26-M.eat*1.3);o+=`<rect x="${XN-13}" y="108" width="26" height="92" rx="4" fill="${MT[a][2]}"/><rect x="${XN-th/2}" y="196" width="${th}" height="176" rx="4" fill="${MT[a][2]}" stroke="#fff"/><rect x="${XP-13}" y="108" width="26" height="264" rx="4" fill="${MT[b][2]}" stroke="#fff"/>`;
 o+=`<rect x="14" y="76" width="66" height="30" rx="15" fill="#1f5fc4"/><text x="47" y="97" text-anchor="middle" style="fill:#fff;font-size:17px">−極</text><rect x="440" y="76" width="66" height="30" rx="15" fill="#cf2438"/><text x="473" y="97" text-anchor="middle" style="fill:#fff;font-size:17px">＋極</text>`+dkT(47,128,MT[a][0],MT[a][0].length>3?12:16)+dkT(473,128,MT[b][0],16);
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,p.r);for(const d of M.dep)o+=atomG(b,d.x,d.y,11);for(const d of M.bad)o+=atomG(b,d.x,d.y,11);
 if(M.i>.04)o+=flowE(W1,M.ph)+flowE(W2,M.ph)+`<path d="M134 34h64m-12 -8l12 8l-12 8" fill="none" stroke="#b38600" stroke-width="4"/>`+dkT(166,20,'電子の向き',14)+`<path d="M386 34h-64m12 -8l-12 8l12 8" fill="none" stroke="#cf2438" stroke-width="4"/>`+dkT(354,20,'電流の向き',14);$('xd1').innerHTML=o;
 $('xd2').innerHTML=card('金属の板の表面を拡大')+zoomG(104,M.z,{t:'melt',k:a,bar:MT[a][2],c:'#1f5fc4',h:`−極：${MT[a][0]}が`,w:'電子を2個残してとける',f:`${a} → ${a}^2+^ ＋ 2e^−^`})+zoomG(236,M.z,{t:'get',k:b,a:b,e:2,bar:MT[b][2],c:'#cf2438',h:`＋極：${MT[b][0]}イオンが`,w:'電子を2個受け取る',f:`${b}^2+^ ＋ 2e^−^ → ${b}`})+sumBox('全体で起こる変化',`${a} ＋ ${b}^2+^ → ${a}^2+^ ＋ ${b}`);
 $('xdn').textContent=M.on?'スイッチを切る':'スイッチを入れる';press($('xdn'),M.on);
 const dead=M.on&&P<=.05,k=[M.cb,M.on,M.sep,M.n,M.bad.length,left,dead].join();if(k===M.key)return;M.key=k;for(const z in CB)press($('xd_'+z),z===M.cb);$('xds').textContent=M.sep?'セロハンをはずす':'セロハンを入れる';
 cells('xdcell',[[hm2(`${a}^2+^ の数`),cnt(M.L,a)+'個'],[hm2(`${b}^2+^ の数`),left+'個'],['−極の板','軽くなる'],['＋極の板','重くなる']]);
 put('xdsay',!M.sep&&M.bad.length?`${MT[b][0]}イオンが−極の${MT[a][0]}に<b>直接ふれて</b>、その場で${MT[b][0]}になって付いています。電子が導線を通らないので、<b>電流が弱くなり、すぐに止まって</b>しまいます。`:dead?`${MT[b][0]}イオンがなくなり、電流が流れなくなりました。「はじめから」で、もう一度動かせます。`:!M.on?`イオンになりやすい<b>${MT[a][0]}</b>が−極、なりにくい<b>${MT[b][0]}</b>が＋極になります。スイッチを入れて、電子の動きを見よう。`:`${MT[a][0]}がイオンになって残した電子が、<b>導線を通って${MT[b][0]}板へ</b>動きます。その電子を${MT[b][0]}イオンが受け取ります。電流の向きは、電子の動く向きと<b>逆</b>です。`)};
for(const z in CB)$('xd_'+z).onclick=()=>{M.cb=z;M.on=false;build()};$('xdn').onclick=()=>{M.on=!M.on};$('xds').onclick=()=>{M.sep=!M.sep;build()};$('xdre').onclick=()=>{M.on=false;build()};
animate($('xd1'),step);
parts.daniell={get:()=>({cb:M.cb,on:M.on,sep:M.sep}),start:d=>{if(d){M.cb=d.cb;M.on=d.on;M.sep=d.sep}build();step(0)}};
}
