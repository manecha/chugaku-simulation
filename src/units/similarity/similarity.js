// 数学：相似（中3）
{
// 点Aは赤、点Bは青、点Cは緑、点Dは紫、点Eはオレンジ、点Fは青緑。もとの図形は水色、大きさを変えた図形はオレンジ
const RC='#cf2438',BC='#1f6fd0',GC='#1f8a4c',PC='#7433c9',OR='#e0782a',GY='#8a9aa3',SB='#55697a',OL='#ffdfbd',BL='#2b7da3',BF='#c9e9f8',YF='#fff0b8',YL='#c99a1a',f1=v=>v.toFixed(1),RD=Math.PI/180;
const PT={A:RC,B:BC,C:GC,D:PC,E:'#c85a00',F:'#0f7f8c',H:'#a8447a',O:INK};
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(p,q,c,w=3.5,e='')=>`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="3 8"',dd='stroke-dasharray="10 8"';
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,p)=>{$(h).setAttribute('cx',f1(p[0]));$(h).setAttribute('cy',f1(p[1]))},showH=(h,v)=>$(h).style.display=v?'':'none';
const dot=(p,c,r=6)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`,knob=(p,c)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="12" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const pd=P=>'M'+P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',poly=(P,f,s,e='',w=3.5)=>`<path d="${pd(P)}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
const add=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k],sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],lerp=(a,b,t)=>a+(b-a)*t,lerp2=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),mid=(p,q)=>lerp2(p,q,.5),cen=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],crs=(a,b)=>a[0]*b[1]-a[1]*b[0];
// 直線 ab と直線 cd の交点
const meet=(a,b,c,d)=>{const u=sub(b,a),v=sub(d,c);return add(a,u,crs(sub(c,a),v)/crs(u,v))};
// 向き（度、反時計回り）と、近いほうへ回る差
const dir=(o,p)=>Math.atan2(o[1]-p[1],p[0]-o[0])/RD,w18=a=>((a%360)+540)%360-180,pt=(o,r,a)=>[o[0]+r*Math.cos(a*RD),o[1]-r*Math.sin(a*RD)],angv=(o,p,q)=>Math.abs(w18(dir(o,q)-dir(o,p)));
const rot=(p,o,a)=>{const c=Math.cos(a*RD),s=Math.sin(a*RD),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c+y*s,o[1]-x*s+y*c]}; // 反時計回りに a 度
// 点 p を、点 o を通り向き u（長さ1）の直線で折る。a＝折った角（度）。持ち上がった分だけ大きく見せる
const foldU=(p,o,u,a)=>{const d=sub(p,o),l=d[0]*u[0]+d[1]*u[1],n=d[0]*-u[1]+d[1]*u[0],k=1+Math.abs(n)*Math.sin(a*RD)/900,N=n*Math.cos(a*RD)*k;return[o[0]+l*u[0]-N*u[1],o[1]+l*u[1]+N*u[0]]};
// 点の名前を、中心 g から見て外側に置く
const nm=(p,g,s,c,d=23,z=22)=>{const r=dist(p,g)||1;return tx(p[0]+(p[0]-g[0])/r*d,p[1]+(p[1]-g[1])/r*d+8,s,c,z)};
// 線分 pq の長さなどを、点 g と反対の側に書く
const lab=(p,q,g,s,c=INK,d=20,t=.5,z=19)=>{const m=lerp2(p,q,t),l=dist(p,q)||1,n=[-(q[1]-p[1])/l,(q[0]-p[0])/l],k=(n[0]*(m[0]-g[0])+n[1]*(m[1]-g[1]))>=0?1:-1;return tx(m[0]+n[0]*k*(d+Math.abs(n[0])*8),m[1]+n[1]*k*d+7,s,c,z)};
const arc=(o,r,a,b,c,w=3,e='')=>{const p=pt(o,r,a),q=pt(o,r,b),d=b-a;return`<path d="M${f1(p[0])} ${f1(p[1])}A${f1(r)} ${f1(r)} 0 ${Math.abs(d)>180?1:0} ${d>0?0:1} ${f1(q[0])} ${f1(q[1])}" fill="none" stroke="${c}" stroke-width="${w}" ${e}/>`};
// 角のしるし。n＝弧の本数、s＝中に書く文字、td＝文字までの距離
const ang=(o,p,q,c,{r=34,n=1,s='',td=0,z=19,f=1}={})=>{const a=dir(o,p),v=w18(dir(o,q)-a),A=Math.abs(v);if(A<.5)return'';let h='';
 if(f){const e=pt(o,r,a),g=pt(o,r,a+v);h+=`<path d="M${f1(o[0])} ${f1(o[1])}L${f1(e[0])} ${f1(e[1])}A${r} ${r} 0 0 ${v>0?0:1} ${f1(g[0])} ${f1(g[1])}Z" fill="${c}" opacity=".2"/>`}
 for(let i=0;i<n;i++)h+=arc(o,r-i*6,a,a+v,c,3);
 if(s){const m=pt(o,td||Math.max(r+21,Math.min(96,17/Math.sin(Math.max(A,4)/2*RD))),a+v/2);h+=tx(m[0],m[1]+7,s,c,z)}return h};
// 直角のしるし
const sq=(o,p,q,c,z=15)=>{const u=pt([0,0],z,dir(o,p)),v=pt([0,0],z,dir(o,q)),a=add(o,u),b=add(a,v),d=add(o,v);return`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}L${f1(d[0])} ${f1(d[1])}" fill="none" stroke="${c}" stroke-width="3"/>`};
// 長さが等しいしるし（n本の短い線）と、平行のしるし（n個の矢印）
const tick=(p,q,n,c,t=.5)=>{const m=lerp2(p,q,t),d=dist(p,q)||1,u=[(q[0]-p[0])/d,(q[1]-p[1])/d];let h='';for(let i=0;i<n;i++){const k=(i-(n-1)/2)*8,a=add(m,u,k);h+=ln([a[0]-u[1]*10,a[1]+u[0]*10],[a[0]+u[1]*10,a[1]-u[0]*10],c,3.5)}return h};
const par=(p,q,n,c,t=.5)=>{const m=lerp2(p,q,t),d=dist(p,q)||1,u=[(q[0]-p[0])/d,(q[1]-p[1])/d];let h='';for(let i=0;i<n;i++){const a=add(m,u,(i-(n-1)/2)*11+5);h+=`<path d="M${f1(a[0]-u[0]*11-u[1]*9)} ${f1(a[1]-u[1]*11+u[0]*9)}L${f1(a[0])} ${f1(a[1])}L${f1(a[0]-u[0]*11+u[1]*9)} ${f1(a[1]-u[1]*11-u[0]*9)}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}return h};
const clipc=(id,h)=>`<defs><clipPath id="${id}"><rect width="620" height="450" rx="18"/></clipPath></defs><g clip-path="url(#${id})">${h}</g>`;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="sjst">${L.map((t,i)=>`<span${i===k?'':' class="sjh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// L：[名前, 値, 色のクラス, 目立たせるか]
const cells=(id,L)=>put(id,L.map(([a,b,c,o])=>`<div${o?' class="sjon"':''}>${a}<b class="${c||''}">${b}</b></div>`).join(''));
// 表。1行目が見出しのときは hd=1
const rows=(id,L,hd=1)=>put(id,L.map((r,i)=>`<p${hd&&!i?' class="sjhd"':''}>${r.map(x=>`<span>${x}</span>`).join('')}</p>`).join(''));
const sp=(c,s)=>`<b class="${c}">${s}</b>`,fr=(a,b)=>b===1?a:`<span class="sjf"><i>${a}</i><i>${b}</i></span>`,sm=q=>q*q*(3-2*q);
const gcd=(a,b)=>b?gcd(b,a%b):a,rat=(a,b)=>{const d=gcd(Math.round(a),Math.round(b))||1;return`${Math.round(a)/d}：${Math.round(b)/d}`},n1=v=>String(+v.toFixed(1)),n2=v=>String(+v.toFixed(2));
const segs=(id,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)fn(+(b.dataset.k??b.dataset.i))},segOn=(id,v)=>[...$(id).querySelectorAll('button')].forEach(b=>press(b,+(b.dataset.k??b.dataset.i)===v));
const paint=(id,h)=>$(id).firstChild.innerHTML=h,setup=(id,...h)=>$(id).innerHTML='<g></g>'+h.map(k=>hit(k)).join('');
// glide の値を進めて、描き直しの判定に使う文字を返す。丸めた値だけだと最後の1コマが抜けるので、着いたかどうかと、指で動かしているかどうかも入れる
const gs=(g,T,dt)=>g.step(T,dt)+'|'+Object.keys(T).map(i=>g.V[i]===T[i]?1:0).join('')+Object.keys(g.R).join('');
// 0〜1 などの値を、目標まで一定の速さで動かす（着いたら to を null にする）
const run=(M,k,t,sp,dt)=>{if(M[t]===null)return;M[k]=calm?M[t]:M[t]>M[k]?Math.min(M[t],M[k]+dt*sp):Math.max(M[t],M[k]-dt*sp);if(M[k]===M[t])M[t]=null};

/* ---- 1. 拡大・縮小と相似比 ---- */
{
const M={s:0,m:0,k:1.5,f:-1,key:''},U=28,g=glide(),O=[36,350],N=[250,350];setup('sja1','sjah');
// 1目盛り＝28px。もとの図形（左下がB）
const SH=[{n:['A','B','C'],p:[[2.25,3.307],[0,0],[6,0]],l:[4,6,5]},{n:['A','B','C','D'],p:[[0,4],[0,0],[6,0],[3,4]],l:[4,6,5,3]}];
const step=dt=>{const S=SH[M.s],n=S.n.length,kx=M.k,ky=M.m?1:M.k,at0=(o,[x,y],a,b)=>[o[0]+x*U*a,o[1]-y*U*b];
 const fT=M.f<0?[0,0]:sub(at0(N,S.p[M.f],kx,ky),at0(O,S.p[M.f],1,1)),gk=gs(g,{kx,ky,fx:fT[0],fy:fT[1]},dt),k=[gk,M.s,M.m,M.k,M.f].join();if(k===M.key)return;M.key=k;
 const v=g.V,P=S.p.map(p=>add(at0(O,p,1,1),[v.fx,v.fy])),Q=S.p.map(p=>at0(N,p,v.kx,v.ky)),CL=S.n.map(x=>PT[x]),gp=cen(P),gq=cen(Q),mv=Math.hypot(v.fx,v.fy)>3,A=(L,i)=>angv(L[i],L[(i+n-1)%n],L[(i+1)%n]);
 const T=S.p.map(p=>at0(N,p,kx,ky)),P0=S.p.map(p=>at0(O,p,1,1)),a0=S.p.map((p,i)=>Math.round(A(P0,i))),a1=S.p.map((p,i)=>Math.round(A(T,i))),L1=S.l.map((l,i)=>dist(T[i],T[(i+1)%n])/U),same=M.k===1,sim=!M.m||same;
 let o=card();if(!mv)o+=tx(118,40,'もとの図形',BL,19);o+=tx(425,40,'大きさを変えた図形',PT.E,19);
 if(mv)o+=poly(P0,'none',GY,dd,2.5);
 o+=poly(Q,OL,OR);
 for(let i=0;i<n;i++)o+=ang(Q[i],Q[(i+n-1)%n],Q[(i+1)%n],CL[i],{r:M.k<.8?22:30});
 o+=poly(P,mv?BF:BF,BL,mv?'fill-opacity=".75"':'');
 for(let i=0;i<n;i++)o+=ang(P[i],P[(i+n-1)%n],P[(i+1)%n],CL[i],{r:30});
 for(let i=0;i<n;i++){const j=(i+1)%n;if(!mv)o+=lab(P[i],P[j],gp,S.l[i],BL,18);if(!mv||M.f!==i&&M.f!==j||M.k>1.2)o+=lab(Q[i],Q[j],gq,n1(L1[i]),PT.E,20)}
 S.n.forEach((x,i)=>{const lo=i===1||i===2,s=i===1?-1:1;if(!mv)o+=lo?tx(P[i][0]+s*4,P[i][1]+30,x,CL[i],22):nm(P[i],gp,x,CL[i],22);o+=lo?tx(Q[i][0]+s*4,Q[i][1]+(i===2?38:30),x+'′',CL[i],22):nm(Q[i],gq,x+'′',CL[i],22)});
 const c=Q[2];o+=ln([c[0]+15,c[1]],[c[0]+22,c[1]],RC,0)+knob(c,OR)+`<path d="M${f1(c[0]-5)} ${f1(c[1]-4)}l-4 4l4 4M${f1(c[0]+5)} ${f1(c[1]-4)}l4 4l-4 4" fill="none" stroke="${OR}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 paint('sja1',o);at('sjah',c);segOn('sjam',M.m);segOn('sjas',M.s);
 rows('sjaw',[['辺','もと','のばした後','倍率'],...S.l.map((l,i)=>[S.n[i]+S.n[(i+1)%n],sp('sjb',l),sp('sjo',n1(L1[i])),sp(sim?'sjg':'',n2(+(L1[i]/l).toFixed(2))+'倍')])]);
 cells('sjac',S.n.map((x,i)=>[`∠${x} → ∠${x}′`,`<span style="font-size:${n>3?17:19}px">${a0[i]}°→${a1[i]}°</span>`,a0[i]===a1[i]?'sjg':'sjr',a0[i]===a1[i]]));$('sjac').className=`sj${n} sjc wide`;
 const fh=S.n.map((x,i)=>`<button data-k="${i}">${x}</button>`).join('')+'<button data-k="-1">もどす</button>';put('sjaf',fh);segOn('sjaf',M.f);$('sjaf').style.gridTemplateColumns=`repeat(${n},minmax(0,1fr)) minmax(0,1.6fr)`;
 $('sjakn').textContent=M.m?'横の長さ':'相似比 もと：のばした後';$('sjako').textContent=M.m?n1(M.k)+'倍':rat(10,M.k*10);setv('sjak',M.k);
 const nmS=S.n.join(''),nmT=S.n.map(x=>x+'′').join(''),tri=M.s?'四角形':'△';
 stk('sjasay',[`辺の比はどこも等しく、角の大きさは同じです。このような2つの図形を<b>相似</b>といい、${tri}${nmS}<b>∽</b>${tri}${nmT} と表します。対応する辺の比が<b>相似比</b>です。`,'ぴったり同じ大きさになりました。<b>合同</b>は、相似比が<b>1：1</b>の相似です。',`横だけのばすと、辺によって<b>倍率がちがいます</b>。角の大きさも変わるので、<b>相似ではありません</b>。`],same?1:M.m?2:0)};
inp('sjak',v=>M.k=v,v=>{if(v===null)g.free('kx','ky');else{g.hold('kx',v);if(!M.m)g.hold('ky',v)}});
let off=0;dragOn('sja1','sjah',p=>{const k=clamp((p.x-off-N[0])/(6*U),.5,2);g.hold('kx',k);if(!M.m)g.hold('ky',k);M.k=Math.round(k*10)/10},p=>off=p.x-(N[0]+6*U*g.V.kx),()=>g.free('kx','ky'));
segs('sjam',k=>M.m=k);segs('sjas',k=>{M.s=k;M.f=-1});segs('sjaf',k=>M.f=k);
animate($('sja1'),step);
parts.scaleup={get:()=>({shape:M.s,mode:M.m,k:M.k}),start:d=>{if(d){M.s=d.shape;M.m=d.mode;M.k=d.k}M.f=-1;g.clear();M.key='';setv('sjak',M.k,1);step(0)}};
}

/* ---- 2. 相似の位置 ---- */
{
const M={s:0,k:2,sg:1,o:[46,236],q:4,to:null,xy:{x:46,y:236},key:''},g=glide(),SH=[[[[205,175],[165,262],[262,250]],[[100,178],[62,256],[148,246]]],[[[190,168],[164,258],[232,246],[246,190]],[[84,168],[58,250],[126,258],[142,204]]]], // 三角形と四角形（Oの同じ側のとき、反対側のとき）
OD={1:[46,236],'-1':[226,214]},NS=['A','B','C','D'],C3=[RC,BC,GC,PC],CS=['sjr','sjb','sjg','sjp'];setup('sjb1','sjbh1','sjbh2');
// 倍率 k のとき、うつした図形がわくからはみ出さない O の範囲
const lim=(k,i,T)=>{const lo=i?52:34,hi=i?404:572,v=T.map(p=>p[i]);let a=i?46:28,b=i?424:592;for(const p of v){const c=1-k;if(Math.abs(c)<1e-6)continue;const x=(lo-k*p)/c,y=(hi-k*p)/c;a=Math.max(a,Math.min(x,y));b=Math.min(b,Math.max(x,y))}return a>b?[(a+b)/2,(a+b)/2]:[a,b]};
const fit=(o,k,T)=>[0,1].map(i=>clamp(o[i],...lim(k,i,T))),fig=()=>SH[M.s][0].map((p,i)=>lerp2(p,SH[M.s][1][i],g.V.z));
const step=dt=>{run(M,'q','to',1.1,dt);const K=M.k*M.sg,gk=gs(g,{k:K,z:M.sg<0?1:0,...M.xy},dt),T=fig(),oo=fit(M.o,g.V.k,T);M.xy={x:oo[0],y:oo[1]};const k=[gk,M.s,M.k,M.sg,M.q,M.to].join();if(k===M.key)return;M.key=k;
 const kv=g.V.k,O=fit([g.V.x,g.V.y],kv,T),I=T.map(p=>add(O,sub(p,O),kv)),q=M.q,G=cen(T),H=cen(I);
 let o='';
 // ①半直線　②点をうつす　③結ぶ
 const a=clamp(q,0,1),b=clamp(q-1,0,1.0),c=clamp(q-2.2,0,1);
 T.forEach((p,i)=>{const l=dist(O,p)||1,u=[(p[0]-O[0])/l,(p[1]-O[1])/l];o+=ln(add(O,u,kv<0?-700*sm(a):0),add(O,u,900*sm(a)),C3[i],2.5,dd+' opacity=".55"')});
 if(b>0)T.forEach((p,i)=>{o+=ln(O,p,C3[i],5,'opacity=".45"');});
 o+=poly(T,BF,BL);if(c>0)o+=poly(I,OL,OR,`fill-opacity="${f1(.75*c)}" stroke-opacity="${c.toFixed(2)}"`);
 if(kv>0&&kv<1)o+=poly(T,'none',BL);
 T.forEach((p,i)=>{o+=dot(p,C3[i],7)+nm(p,G,NS[i],C3[i],22)});
 if(b>0)I.forEach((p,i)=>{const z=add(O,sub(T[i],O),kv*sm(Math.min(1,b)));o+=dot(z,C3[i],7);if(b>=1)o+=nm(p,H,NS[i]+'′',C3[i],i?24:28)});
 o+=knob(O,INK)+tx(O[0],O[1]+(O[1]>395?-22:36),'O',INK,24);if(q>=2.2)o+=knob(I[0],RC);
 const live=q>=4-1e-6;paint('sjb1',card()+clipc('sjbcp',o));at('sjbh1',O);at('sjbh2',I[0]);showH('sjbh2',live);
 const R=rat(2,M.k*2),len=(p,q,k=1)=>n2(+(dist(p,q)/20).toFixed(1)*k);
 rows('sjbw',[['','長さ','比'],...T.map((_,i)=>[`O${NS[i]}：O${NS[i]}′`,`${sp(CS[i],len(O,T[i]))}：${sp(CS[i],len(O,T[i],M.k))}`,sp('',R)]),[`AB：A′B′`,`${sp('sjb',len(T[0],T[1]))}：${sp('sjo',len(T[0],T[1],M.k))}`,sp('',R)]]);
 segOn('sjbs',M.sg);segOn('sjbf',M.s);const vs=NS.slice(0,T.length);$('sjbko').textContent=n1(M.k)+'倍';setv('sjbk',M.k);$('sjbgo').disabled=M.to!==null;
 const st=M.to===null?3:q<1?0:q<2.2?1:2;
 stk('sjbsay',[`点Oから、${vs.join('・')}を通る線をひきます。`,`それぞれの線の上に、Oからの距離が<b>${n1(M.k)}倍</b>の点をとります。`,`${vs.map(x=>x+'′').join('・')} を結ぶと、できあがりです。`,'対応する点を通る線は、全部<b>点O</b>に集まります。Oからの距離の比は、どれも<b>相似比</b>と同じです。Oが図形の中にあっても、かけます。','点Oの<b>反対側</b>にも、相似な図形がかけます。向きは<b>180°</b>回った形になります。'],st===3?M.sg<0?4:3:st)};
segs('sjbf',k=>M.s=k);inp('sjbk',v=>M.k=v,v=>v===null?g.free('k'):g.hold('k',v*M.sg));segs('sjbs',k=>{if(k!==M.sg){M.sg=k;M.o=OD[k]}});
let off=[0,0];dragOn('sjb1','sjbh1',p=>{const o=fit([p.x-off[0],p.y-off[1]],g.V.k,fig());M.o=o;g.hold('x',o[0]);g.hold('y',o[1])},p=>off=[p.x-g.V.x,p.y-g.V.y],()=>g.free('x','y'));
dragOn('sjb1','sjbh2',p=>{const O=[g.V.x,g.V.y],u=sub(fig()[0],O),l=u[0]*u[0]+u[1]*u[1];if(l<200)return;const k=clamp(((p.x-O[0])*u[0]+(p.y-O[1])*u[1])/l*M.sg,.5,2.5);g.hold('k',k*M.sg);M.k=Math.round(k*2)/2},null,()=>g.free('k'));
$('sjbgo').onclick=()=>{M.q=0;M.to=4};
animate($('sjb1'),step);
parts.simcenter={get:()=>({shape:M.s,k:M.k,sg:M.sg,ox:M.o[0],oy:M.o[1]}),start:d=>{if(d){M.s=d.shape;M.k=d.k;M.sg=d.sg;M.o=[d.ox,d.oy]}M.xy={x:M.o[0],y:M.o[1]};g.clear();M.q=4;M.to=null;M.key='';setv('sjbk',M.k,1);step(0)}};
}

/* ---- 3. 三角形の相似条件 ---- */
{
const M={m:0,k:1.5,kd:1.5,kf:1.5,e:44.4,alt:0,q:0,to:null,mv:0,key:''},g=glide(),U=26,B0=[36,350],E0=[256,350],bA=Math.acos(60/84)/RD,F2=2*6*Math.cos(bA*RD)-7;setup('sjc1','sjch2','sjch1');
const tri=(o,d,f,a)=>[pt(o,d*U,a),o,[o[0]+f*U,o[1]]],A0=tri(B0,6,7,bA),A3=T=>[angv(T[0],T[1],T[2]),angv(T[1],T[0],T[2]),angv(T[2],T[0],T[1])],a0=A3(A0);
const goal=()=>M.m<3?{kd:M.k,kf:M.k,e:bA}:M.m===3?{kd:M.kd,kf:M.kf,e:bA}:M.m===4?{kd:M.k,kf:M.k,e:M.e}:{kd:M.k,kf:M.k*(M.alt?F2/7:1),e:bA};
const step=dt=>{run(M,'q','to',1.2,dt);const G=goal(),gk=gs(g,G,dt),k=[gk,M.m,M.k,M.kd,M.kf,M.e,M.alt,M.q,M.to,M.mv].join();if(k===M.key)return;M.key=k;
 const v=g.V,q=sm(M.q),s=lerp(1,1/v.kd,q),o1=lerp2(E0,B0,q),T=tri(o1,6*v.kd*s,7*v.kf*s,v.e),R=tri(E0,6*G.kd,7*G.kf,G.e),aR=A3(R),rr=[G.kd,G.kf,dist(R[0],R[2])/U/5],over=M.q>.5,flat=M.q<.02;
 const okA=aR.map((x,i)=>Math.abs(x-a0[i])<.6),sim=okA.every(Boolean),m=M.m,gA=[m===2,m===1||m===2||m===3||m===5,false],gS=[m===0||m===1||m>=4,m===0||m===1||m===4,m===0||m===5]; // 決めた角と辺（DE, EF, FD）
 let o=card();o+=tx(120,40,'もとの △ABC',BL,19)+(flat?tx(425,40,'決めたことだけ守る △DEF',PT.E,19):'');
 if(m===4&&flat)o+=arc(E0,6*v.kd*U,20,110,PC,2.5,ds);if(m===5&&flat)o+=arc(T[0],5*v.kd*U,-150,-30,PT.F,2.5,ds)+ln(E0,[600,350],GY,2.5,ds);if(m===5&&flat)o+=`<circle cx="${f1(E0[0]+(M.alt?7:F2)*v.kd*U)}" cy="350" r="10" fill="#fff" stroke="${PT.F}" stroke-width="3" stroke-dasharray="4 4"/>`;if(m===3&&flat)o+=ln(E0,pt(E0,330,bA),GY,2.5,ds)+ln(E0,[600,350],GY,2.5,ds);
 o+=poly(A0,BF,BL)+poly(T,OL,OR,flat?'':'fill-opacity=".6"');
 const mk=(P,s1)=>{let h='';[0,1,2].forEach(i=>{if(gA[i])h+=ang(P[i],P[(i+1)%3],P[(i+2)%3],[RC,BC,GC][i],{r:30,n:i+1})});[[0,1],[1,2],[2,0]].forEach(([i,j],n)=>{if(gS[n])h+=ln(P[i],P[j],s1?PT.E:BL,7)});return h};
 o+=mk(A0,0)+mk(T,1);
 const g0=cen(A0),g1=cen(T),nA=['A','B','C'],nD=['D','E','F'];
 if(flat||M.q>.98&&sim)[6,7,5].forEach((l,i)=>o+=lab(A0[i],A0[(i+1)%3],g0,l,BL,18));
 if(flat)[6*v.kd,7*v.kf,dist(T[0],T[2])/U].forEach((l,i)=>{const P=[[0,1],[1,2],[2,0]][i];o+=lab(T[P[0]],T[P[1]],g1,gS[i]||sim?n1(l):n1(l),gS[i]?PT.E:SB,20)});
 nA.forEach((x,i)=>{o+=i?tx(A0[i][0]+(i>1?4:-4),A0[i][1]+30,x,BL,22):nm(A0[i],g0,x,BL,22)});nD.forEach((x,i)=>{if(flat)o+=i?tx(T[i][0]+(i>1?6:-4),T[i][1]+(i>1?38:30),x,PT.E,22):nm(T[i],g1,x,PT.E,30)});
 if(flat)o+=knob(T[0],PC)+knob(T[2],PT.F);
 if(M.q===1)o+=tx(400,170,sim?'ぴったり重なる':'重ならない',sim?GC:RC,28);
 paint('sjc1',o);at('sjch1',T[0]);at('sjch2',T[2]);showH('sjch1',flat);showH('sjch2',flat);segOn('sjcm',m);
 const LA=['A','B','C'],LD=['D','E','F'];cells('sjca',LD.map((x,i)=>[`∠${LA[i]} と ∠${x}`,okA[i]?'等しい':'ちがう',okA[i]?'sjg':'sjr',okA[i]]));
 const S=['AB → DE','BC → EF','CA → FD'],rn=rr.map(x=>x.toFixed(2)),all=rn[0]===rn[1]&&rn[1]===rn[2];cells('sjcb',S.map((x,i)=>[x,n2(rr[i])+'<small>倍</small>',all?'sjg':'sjr',all]));
 $('sjcgo').textContent=M.q>.5&&M.to===null||M.to===0?'△DEFをもどす':'大きさをそろえて、重ねてみる';$('sjcgo').disabled=M.to!==null;
 const ok=['<b>3組の辺の比がすべて等しい</b>','<b>2組の辺の比とその間の角がそれぞれ等しい</b>','<b>2組の角がそれぞれ等しい</b>'];
 stk('sjcsay',['太い辺と、弧の角が、決めたことです。DとFの○を引っぱってみよう。',...ok.map(x=>`どちらを引っぱっても、<b>大きさが変わるだけ</b>で、形は同じです。${x}とき、2つの三角形は相似になります。`),'∠Eが等しくても、DEとEFの長さをばらばらに変えられます。<b>形は1つに決まりません</b>。','DE・EFの倍率が同じでも、∠Eが開いたり閉じたりします。<b>間の角</b>も決めないと、形は決まりません。','Dを動かすと大きさだけが変わりますが、Fには<b>2つの置き場所</b>があります。角は、2組の辺の<b>間</b>にないといけません。'],!M.mv?0:m+1)};
const free=()=>g.free('kd','kf','e'),kset=k=>{M.k=clamp(Math.round(k*10)/10,.6,1.6)},K=k=>clamp(k,.6,1.6);
let off=[0,0];
dragOn('sjc1','sjch1',p=>{const x=p.x-off[0]-E0[0],y=E0[1]-p.y+off[1];M.mv=1;if(M.m===4){const e=clamp(Math.atan2(y,x)/RD,22,108);g.hold('e',e);M.e=Math.round(e)===44?bA:Math.round(e);return}
 const k=K((x*Math.cos(bA*RD)+y*Math.sin(bA*RD))/(6*U));g.hold('kd',k);if(M.m===3){M.kd=Math.round(k*10)/10;return}kset(k);g.hold('kf',k*(M.m===5&&M.alt?F2/7:1))},p=>off=sub([p.x,p.y],pt(E0,6*g.V.kd*U,g.V.e)),free);
dragOn('sjc1','sjch2',p=>{const x=p.x-off[0]-E0[0],k=K(x/(7*U));M.mv=1;if(M.m===5){const a=Math.abs(x/U-7*M.k),b=Math.abs(x/U-F2*M.k);M.alt=b<a?1:0;return}g.hold('kf',k);if(M.m===3)M.kf=Math.round(k*10)/10;else{kset(k);g.hold('kd',k)}},p=>off=[p.x-(E0[0]+7*g.V.kf*U),0],free);
segs('sjcm',k=>{M.m=k;M.mv=0;M.alt=0;M.e=bA;M.kd=M.kf=M.k;if(M.q>0)M.to=0});$('sjcgo').onclick=()=>{M.to=M.q>.5?0:1;M.mv=1};
animate($('sjc1'),step);
parts.simcond={get:()=>({mode:M.m,k:M.k}),start:d=>{if(d){M.m=d.mode;M.k=d.k}M.kd=M.kf=M.k;M.e=bA;M.alt=0;M.q=0;M.to=null;M.mv=0;g.clear();M.key='';step(0)}};
}

/* ---- 4. 相似な三角形を見つける ---- */
{
// P：頂点（1目盛り単位、yは上向き）。S：図の線。T：相似な三角形の頂点（対応順）。L：長さの書き込み。Q：選択肢（正解は ok 番目）
const F=[
 {u:31,o:[52,336],P:{A:[1.5,5.81],B:[0,0],C:[9,0],D:[.5,1.937],E:[6.5,1.937]},S:['AB','BC','CA','DE'],T:['ABC','ADE'],L:[['AD','4'],['DB','2'],['BC','9'],['DE','<tspan font-style="italic">x</tspan>']],par:[['DE'],['BC']],Q:['ADE','AED','DAE'],ok:0,why:'DE // BC なので、同位角が等しくなります。∠Aは共通です。',eq:['AB：AD＝BC：DE','6：4＝9：<i class="v">x</i>','6'],an:[0,1]},
 {u:38,o:[62,360],P:{A:[2.015,6.35],B:[6.015,6.35],O:[3.609,3.81],C:[0,0],D:[6,0]},S:['AB','CD','AD','BC'],T:['OCD','OBA'],L:[['OA','3'],['OD','<tspan font-style="italic">x</tspan>'],['AB','4'],['CD','6']],par:[['AB'],['CD']],Q:['OAB','OBA','BOA'],ok:1,why:'AB // CD なので、錯角が等しくなります。対頂角も等しいです。',eq:['OD：OA＝CD：BA','<i class="v">x</i>：3＝6：4','4.5'],an:[0,1]},
 {u:29,o:[60,352],P:{A:[2.5,7.6],B:[0,0],C:[9,0],D:[.9375,2.85],E:[5.1,4.56]},S:['AB','BC','CA','DE'],T:['ABC','AED'],L:[['AD','5'],['DB','3'],['AE','4'],['EC','6'],['BC','9'],['DE','<tspan font-style="italic">x</tspan>']],Q:['ADE','DEA','AED'],ok:2,why:'∠ABC＝∠AED で、∠Aは共通です。図のしるしで、等しい角を確かめよう。',eq:['AB：AE＝BC：ED','8：4＝9：<i class="v">x</i>','4.5'],an:[0,1]},
 {u:30,o:[40,320],P:{A:[0,0],B:[3.375,4.96],C:[9,0],D:[4,0]},S:['AB','BC','CA','BD'],T:['ABC','ADB'],L:[['AB','6'],['AD','4'],['DC','5'],['BD','5'],['BC','<tspan font-style="italic">x</tspan>']],Q:['ADB','ABD','BDA'],ok:0,why:'AB：AD＝6：4、AC：AB＝9：6 で、どちらも3：2です。間の∠Aは共通です。',eq:['AB：AD＝BC：DB','6：4＝<i class="v">x</i>：5','7.5'],an:[0]},
 {u:29,o:[36,300],P:{A:[3.6,4.8],B:[0,0],C:[10,0],H:[3.6,0]},S:['AB','BC','CA','AH'],T:['ABC','HBA','HAC'],L:[['AB','6'],['AC','8'],['BC','10'],['AH','<tspan font-style="italic">x</tspan>']],sq:[['A','B','C'],['H','A','C']],Q:['HAB','HBA','AHB'],ok:1,why:'どちらにも直角があり、∠Bは共通です。△HAC も、△ABCと相似です。',eq:['BC：BA＝AC：HA','10：6＝8：<i class="v">x</i>','4.8'],an:[1,2]}];
const M={m:0,p:-1,q:0,to:null,key:''},SC=[RC,GC,BC],AC=[RC,BC,GC];setup('sjd1');
const step=dt=>{run(M,'q','to',.42,dt);if(M.to!==null||M.q>=1)setv('sjdt',M.q*100,1);const k=[M.m,M.p,M.q,M.to].join();if(k===M.key)return;M.key=k;
 const f=F[M.m],X={};for(const n in f.P)X[n]=[f.o[0]+f.P[n][0]*f.u,f.o[1]-f.P[n][1]*f.u];const V=s=>[...s].map(n=>X[n]),T0=V(f.T[0]),q=M.q,G=cen(Object.values(X)),lit=q>0;
 let o=card(),sides=(P,w=6)=>[[0,1],[1,2],[2,0]].map(([i,j],n)=>ln(P[i],P[j],SC[n],w)).join('');
 o+=poly(T0,lit?BF:'#fff','none');if(lit)for(const s of f.T.slice(1))o+=poly(V(s),OL,'none','fill-opacity=".7"');for(const s of f.S)o+=ln(...V(s),INK,3.5);
 (f.par||[]).forEach(([s])=>o+=par(...V(s),1,INK,M.m===0?.72:.3));(f.sq||[]).forEach(s=>o+=sq(X[s[0]],X[s[1]],X[s[2]],INK,16));
 if(M.m===2)o+=ang(X.B,X.A,X.C,BC,{r:26,n:2})+ang(X.E,X.A,X.D,BC,{r:26,n:2});
 if(lit)o+=sides(T0,5.5);
 // 長さ。線分の両がわのうち、書きやすい側に置く
 const side={0:{DE:[0,1],BC:[0,-1]},1:{OA:[-1,0],OD:[1,.4],AB:[0,1],CD:[0,-1]},2:{DE:[0,-1],BC:[0,-1]},3:{BD:[1,0],AD:[0,-1],DC:[0,-1]},4:{AH:[1,0],BC:[0,-1]}}[M.m]||{};
 for(const[s,t]of f.L){const[a,b]=V(s),d=side[s],m=mid(a,b);if(M.m===4&&s==='BC'){o+=ln(add(a,[0,34]),add(b,[0,34]),GY,2)+tx(m[0],m[1]+42,t,INK,21);continue}o+=d?tx(m[0]+d[0]*20,m[1]-d[1]*(d[1]>0?14:27)+(d[1]?0:7),t,t.length>9?RC:INK,t.length>9?27:21):lab(a,b,G,t,t.length>9?RC:INK,20,.5,t.length>9?27:21)}
 for(const n in X){const c=n==='O'?[24,6]:n==='D'&&M.m===3?[0,30]:n==='H'?[0,28]:n==='D'&&(M.m===0||M.m===2)?[-20,2]:n==='E'?[20,2]:null;o+=c&&!(M.m===3&&n==='D')?tx(X[n][0]+c[0],X[n][1]+c[1],n,PT[n],22):M.m===3&&n==='D'?tx(X[n][0]+2,X[n][1]+30,n,PT[n],22):nm(X[n],G,n,PT[n],24)}
 // 取り出した三角形：①右へ動かす ②回す ③裏返す
 const big=dist(T0[0],T0[1]);f.T.slice(1).forEach((s,i)=>{const P=V(s),r=dist(P[0],P[1])/big,two=f.T.length>2,g0=cen(T0),W=[two?464:M.m===0?464:480,two?(i?338:172):M.m===3?235:250],E=T0.map(p=>add(W,sub(p,g0),r)),c0=cen(P),c1=cen(E);
  const flip=crs(sub(P[1],P[0]),sub(P[2],P[0]))*crs(sub(E[1],E[0]),sub(E[2],E[0]))<0,E0=flip?E.map(p=>[2*c1[0]-p[0],p[1]]):E;let th=w18(dir(E0[0],E0[1])-dir(P[0],P[1]));if(Math.abs(Math.abs(th)-180)<.01)th=180;
  const q1=sm(clamp(q/.4,0,1)),q2=sm(clamp((q-.4)/(flip?.3:.6),0,1)),q3=flip?sm(clamp((q-.7)/.3,0,1)):0,ct=lerp2(c0,c1,q1),fx=flip?Math.cos(Math.PI*q3):1;
  const Z=P.map(p=>{const z=add(rot(p,c0,th*q2),sub(ct,c0));return[ct[0]+(z[0]-ct[0])*fx,z[1]]});
  if(!lit)return;o+=poly(Z,OL,OR,'fill-opacity=".92"',2)+sides(Z);
  const nl=(j)=>nm(Z[j],ct,s[j],PT[s[j]],22,20);if(q>.05)o+=[0,1,2].map(nl).join('');
  if(q>=.999){(f.an||[]).forEach((a,n)=>{if(f.sq&&a===0)return;if(i===0||f.sq)o+=ang(Z[a],Z[(a+1)%3],Z[(a+2)%3],AC[a],{r:26,n:n+1})});if(f.sq)o+=sq(Z[0],Z[1],Z[2],INK,13)}
 });
 if(q>=.999)(f.an||[]).forEach((a,n)=>{o+=ang(T0[a],T0[(a+1)%3],T0[(a+2)%3],AC[a],{r:26,n:n+1})});
 if(q>=.999)o+=tx(f.T.length>2?440:480,f.T.length>2?32:44,f.T.map(t=>'△'+t).join(' ∽ '),GC,f.T.length>2?20:22);
 else if(M.to!==null||q>0)o+=tx(480,40,q<.4?'取り出す':q<.7||M.m<2?'向きを回す':'裏返す',PT.E,22);
 paint('sjd1',o);segOn('sjdm',M.m);
 put('sjdq',`△${f.T[0]} と相似なのは、どれ？（対応する順）`);put('sjda',f.Q.map((x,i)=>`<button data-k="${i}">△${x}</button>`).join(''));segOn('sjda',M.p);
 const done=q>=.999,pr=[[0,1],[1,2],[2,0]],cl=['sjr','sjg','sjb'];
 $('sjdw').style.setProperty('--g','1.3fr 1fr 1fr 1fr');rows('sjdw',[['対応する辺','赤','緑','青'],...f.T.map(t=>['△'+t,...pr.map(([i,j],n)=>done?sp(cl[n],t[i]+t[j]):sp('sjn','？'))])]);
 const hint=M.p<0?0:M.p===f.ok?1:2;
 stk('sjdsay',['まず、相似な三角形を選んで予想しよう。バーを動かすと、三角形を取り出せます。','正解！ 対応する頂点の順に書けています。取り出して確かめよう。','頂点の順番がちがいます。取り出して、<b>対応する頂点</b>を確かめよう。',`${M.p<0?'':M.p===f.ok?'<b class="sjg">正解！</b> ':`<b class="sjr">おしい！</b> 正しくは△${f.Q[f.ok]}です。`}${f.why} <b>${f.eq[0]}</b> だから、${f.eq[1]}、<b><i class="v">x</i>＝${f.eq[2]}</b>`],done?3:hint)};
segs('sjdm',k=>{M.m=k;M.p=-1;M.q=0;M.to=null;setv('sjdt',0,1)});$('sjda').onclick=e=>{const b=e.target.closest('button');if(!b)return;M.p=+b.dataset.k;if(M.q<1)M.to=1};inp('sjdt',v=>{M.to=null;M.q=v/100});
animate($('sjd1'),step);
parts.simfind={get:()=>({fig:M.m}),start:d=>{if(d)M.m=d.fig;M.p=-1;M.q=0;M.to=null;M.key='';setv('sjdt',0,1);step(0)}};
}

/* ---- 5. 三角形と平行線 ---- */
{
const M={m:0,n:6,e:3,ax:270.71,ay:195.04,key:''},g=glide(),B=[135,405],C=[485,405],U=25;setup('sje1','sjeh3','sjeh2','sjeh1');
const step=dt=>{const gk=gs(g,{n:M.n,e:M.m===2?M.e:M.n,x:M.ax,y:M.ay},dt),k=[gk,M.m,M.n,M.e,M.ax,M.ay].join();if(k===M.key)return;M.key=k;
 const v=g.V,A=[v.x,v.y],D=lerp2(A,B,v.n/10),E=lerp2(A,C,v.e/10),m=M.m,n=M.n,e=M.e,neg=v.n<-.05,G=cen([A,B,C]),zero=Math.abs(v.n)<.05,ok=n===e,L=(p,q)=>n1(dist(p,q)/U),BB=lerp2(A,B,n/10),EE=lerp2(A,C,(m===2?e:n)/10),A1=[M.ax,M.ay];
 let o=card();if(neg)o+=ln(A,D,INK,3)+ln(A,E,INK,3);
 o+=poly([A,B,C],BF,BL);if(!zero&&m!==1)o+=poly([A,D,E],OL,OR,m===2&&!ok?'fill-opacity=".6"':'');
 if(!m&&!zero){const u=[1,0],x0=Math.min(D[0],E[0]),x1=Math.max(D[0],E[0]);o+=ln([Math.max(16,x0-46),D[1]],[Math.min(604,x1+66),D[1]],PT.E,3,dd)}
 if(m===1||m===2){o+=ln(A,D,RC,7)+ln(D,B,BC,7)+ln(A,E,RC,7)+ln(E,C,BC,7);}
 if(!zero){if(m!==2||ok)o+=par(D,E,1,PT.E,m===2?.5:.35)+par(B,C,1,PT.E,.35);o+=ln(D,E,PT.E,m===1?3.5:5)}
 // 長さ
 if(!zero){const cA=m?RC:PT.E,dA=neg?-1:1;o+=lab(A,D,neg?C:E,L(A1,BB),cA,m?22:20)+lab(A,E,neg?B:D,L(A1,EE),cA,m?22:20);
  if(m&&!neg)o+=lab(D,B,G,L(BB,B),BC,22)+lab(E,C,G,L(EE,C),BC,22);
  if(!m){const f=neg?26:0;o+=tx((B[0]+C[0])/2,432,L(B,C),BL,20);if(Math.abs(v.n)>1.6)o+=tx((D[0]+E[0])/2,D[1]+(neg?-14:28),L(BB,EE),PT.E,20);o+=neg?'':ln(add(A,[-46,0]),add(B,[-46,0]),GY,2)+tx(lerp(A[0],B[0],.25)-68,lerp(A[1],B[1],.25)+6,L(A1,B),BL,19)+ln(add(A,[46,0]),add(C,[46,0]),GY,2)+tx(lerp(A[0],C[0],.25)+70,lerp(A[1],C[1],.25)+6,L(A1,C),BL,19);if(neg)o+=lab(A,B,C,L(A1,B),BL,20)+lab(A,C,B,L(A1,C),BL,20)}
  if(m&&!neg&&m<2)o+=tx((B[0]+C[0])/2,432,L(B,C),SB,18)+(v.n>1.8?tx((D[0]+E[0])/2,D[1]+27,L(BB,EE),SB,18):'')}
 const up=neg?[0,-16]:[0,0];o+=tx(A[0]+(neg?30:0),A[1]+(neg?8:-20),'A',PT.A,24)+tx(B[0]-22,B[1]+22,'B',PT.B,24)+tx(C[0]+22,C[1]+22,'C',PT.C,24);
 if(!zero){const s=neg?-1:1;o+=tx(D[0]-(neg?-24:26),D[1]-(neg?14:10),'D',PT.D,23)+tx(E[0]+(neg?-24:26),E[1]-(neg?14:10),'E',PT.E,23)}
 o+=knob(D,PC)+knob(E,OR)+(neg||zero?'':knob(A,RC));
 paint('sje1',o);at('sjeh1',D);at('sjeh2',E);at('sjeh3',A);showH('sjeh3',!neg&&!zero);segOn('sjem',m);
 const N=Math.abs(n),tot=10,dn=neg||n<0?10+N:10-n,lr=(a,b,c1='sjr',c2='sjb')=>`${sp(c1,a)}：${sp(c2,b)}`,q=n===0;
 put('sjelead',m===2?'点Dと点Eを、別々に動かせます。DEとBCが平行になるのは、どんなときかな？':m?'DE // BC です。DかEの○を上下に動かして、上と下の長さをくらべよう。':'DE // BC です。DかEの○を上下に動かそう。点Aより上にも動かせます。');
 if(m===0)rows('sjew',[['辺','長さ','比'],['AD：AB',lr(L(A1,BB),L(A1,B),'sjo'),q?'−':sp('',rat(N,10))],['AE：AC',lr(L(A1,EE),L(A1,C),'sjo'),q?'−':sp('',rat(N,10))],['DE：BC',lr(L(BB,EE),L(B,C),'sjo'),q?'−':sp('',rat(N,10))]]);
 if(m===1)rows('sjew',[['辺','長さ','比'],['AD：DB',lr(L(A1,BB),L(BB,B)),q?'−':sp('',rat(N,dn))],['AE：EC',lr(L(A1,EE),L(EE,C)),q?'−':sp('',rat(N,dn))],['<span class="sjn">DE：BC</span>',`<span class="sjn">${L(BB,EE)}：${L(B,C)}</span>`,q?'−':`<b class="sjn">${rat(N,10)}</b>`]]);
 if(m===2)rows('sjew',[['辺','長さ','比'],['AD：DB',lr(L(A1,BB),L(BB,B)),sp(ok?'sjg':'',rat(n,10-n))],['AE：EC',lr(L(A1,EE),L(EE,C)),sp(ok?'sjg':'',rat(e,10-e))],['DE と BC','',sp(ok?'sjg':'sjr',ok?'平行':'平行でない')]]);
 $('sjenn').textContent=m===2?'点Dの場所':'直線DEの高さ';$('sjen').min=m?3:-7;put('sjeends',m?`<span>Aに近い</span><span>${m===2?'B':'BC'}に近い</span>`:'<span>Aより上</span><span>BCに近い</span>');setv('sjen',n);
 stk('sjesay',['<b>△ADE∽△ABC</b> なので、3組の辺の比がどれも等しくなります。','Aを通りこすと、<b>砂時計の形</b>になりました。錯角が等しいので、この形でも△ADE∽△ABCです。','上（赤）と下（青）に分けた比も、左右で等しくなります。ただし、<b>DE：BC は AD：DB と同じにはなりません</b>。DEとBCは、三角形どうし（AD：AB）でくらべます。','左右の比がちがうと、DEはBCに対してかたむきます。左右の比をそろえてみよう。','AD：DB＝AE：EC のとき、<b>DE // BC</b> になります。','DとEが、点Aに重なりました。三角形ができないので、上か下に動かそう。'],q&&m<2?5:m===2?ok?4:3:m===1?2:n<0?1:0)};
const setN=(y,k,w)=>{const A=[g.V.x,g.V.y],lo=M.m?3:-7,n=clamp((y-A[1])/(B[1]-A[1])*10,lo,8);g.hold(k,n);if(w!==2)g.hold('e',n);M[w===2?'e':'n']=Math.round(n)};
let off=0;for(const[h,w]of[['sjeh1',1],['sjeh2',2]])dragOn('sje1',h,p=>M.m===2?w===1?(()=>{const A=[g.V.x,g.V.y],n=clamp((p.y-off-A[1])/(B[1]-A[1])*10,3,8);g.hold('n',n);M.n=Math.round(n)})():setN(p.y-off,'e',2):setN(p.y-off,'n',1),p=>off=p.y-lerp(g.V.y,B[1],(w===2?g.V.e:g.V.n)/10),()=>g.free('n','e'));
let oa=[0,0];dragOn('sje1','sjeh3',p=>{const x=clamp(p.x-oa[0],215,405),y=clamp(p.y-oa[1],185,250),a=Math.round(dist([x,y],B)/U),b=Math.round(dist([x,y],C)/U),c=(a*a+196-b*b)/(28*a),z=[B[0]+a*c*U,B[1]-a*Math.sqrt(1-c*c)*U]; // ABとACが整数になる所に収める
 g.hold('x',x);g.hold('y',y);if(z[0]>=205&&z[0]<=415&&z[1]>=178&&z[1]<=262){M.ax=z[0];M.ay=z[1]}},p=>oa=[p.x-M.ax,p.y-M.ay],()=>g.free('x','y'));
inp('sjen',v=>{M.n=M.m?Math.max(3,v):v},v=>{if(v===null)g.free('n','e');else{const n=M.m?Math.max(3,v):v;g.hold('n',n);if(M.m!==2)g.hold('e',n)}});
segs('sjem',k=>{if(k){M.n=M.n?Math.max(3,Math.abs(M.n)):6;if(k===2)M.e=M.n>5?3:8}M.m=k});
animate($('sje1'),step);
parts.triratio={get:()=>({mode:M.m,n:M.n,e:M.e,ax:M.ax,ay:M.ay}),start:d=>{if(d){M.m=d.mode;M.n=d.n;M.e=d.e;M.ax=d.ax;M.ay=d.ay}g.clear();M.key='';setv('sjen',M.n,1);step(0)}};
}

/* ---- 6. 3本の平行線 ---- */
{
const M={n:4,c:80.8,f:526.7,s:0,to:null,key:''},g=glide(),Y0=76,Y1=380,AX=190,DX=370,U=38,SN=[0,109.2,156.7,194.7,228].flatMap(v=>[v,-v]),near=(o,x,lo,hi)=>SN.map(v=>o+v).filter(v=>v>=lo&&v<=hi).sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0]; // 線分の長さが0.5cmきざみになる場所
setup('sjg1','sjgh1','sjgh2','sjgh3');
const step=dt=>{run(M,'s','to',.8,dt);if(M.to!==null||M.s===0||M.s===1)setv('sjgs',M.s*100,M.to!==null);const gk=gs(g,{n:M.n,c:M.c,f:M.f},dt),k=[gk,M.n,M.c,M.f,M.s,M.to].join();if(k===M.key)return;M.key=k;
 const v=g.V,t=v.n/10,yq=lerp(Y0,Y1,t),A=[AX,Y0],C=[v.c,Y1],B=lerp2(A,C,t),sh=-(DX-AX)*sm(M.s),mv=(d)=>{const D=[DX+d,Y0],F=[v.f+d,Y1];return[D,lerp2(D,F,t),F]},[D,E,F]=mv(sh),[D0,E0,F0]=mv(0),on=M.s>.995;
 let o=card();if(on)o+=poly([A,C,F],BF,'none')+poly([A,B,E],OL,'none');
 [[Y0,'p'],[yq,'q'],[Y1,'r']].forEach(([y,s],i)=>{o+=ln([44,y],[i===1?560:596,y],i===1?PT.E:INK,i===1?4.5:3.5)+tx(26,y+7,`<tspan font-style="italic">${s}</tspan>`,i===1?PT.E:INK,24)});
 const ext=(p,q,c)=>ln(add(p,sub(p,q),.11),add(q,sub(q,p),.08),c,3);
 if(M.s>.02)o+=ln(D0,F0,GY,2.5,dd);
 o+=ext(A,C,INK)+ext(D,F,INK)+ln(A,B,RC,7)+ln(B,C,BC,7)+ln(D,E,RC,7)+ln(E,F,BC,7);
 const L=(x0,x1)=>Math.round(dist([x0,Y0],[x1,Y1])/U*2)/2,a=L(AX,M.c),b=L(DX,M.f),n=M.n/10;
 const sd=(p,q,s,c,w)=>{const m=mid(p,q);return tx(m[0]+w*30,m[1]+7,s,c,21)};
 o+=sd(A,B,n2(a*n),RC,-1)+sd(B,C,n2(a*(1-n)),BC,-1)+sd(D,E,n2(b*n),RC,1)+sd(E,F,n2(b*(1-n)),BC,1);
 const P=(p,s,c,w,dy=-12)=>dot(p,c,7)+tx(p[0]+w*19,p[1]+dy,s,c,22);
 o+=P(A,on?'':'A',PT.A,-1)+P(B,'B',PT.B,-1,v.n<3.5?26:-12)+P(D,on?'':'D',PT.D,1)+P(E,'E',PT.E,1,v.n<3.5?26:-12);if(on)o+=tx(AX-66,Y0-13,'AとD',RC,20);
 const kq=[578,yq];o+=tx(C[0]-28,C[1]+26,'C',PT.C,22)+tx(F[0]+28,F[1]+26,'F',PT.F,22)+knob(C,GC)+knob(F,PT.F)+knob(kq,PT.E)+tx(AX+(on?0:14)-(v.c-AX)*.11-(on?30:0),Y0-44+(on?-2:0),'ℓ',INK,24)+tx(D[0]+22-(v.f-DX)*.11+(on?30:0),Y0-44,'<tspan font-style="italic">m</tspan>',INK,24);
 paint('sjg1',clipc('sjgcp',o));at('sjgh1',C);at('sjgh2',F);at('sjgh3',kq);
 rows('sjgw',[['線分','長さ','比'],['AB：BC',`${sp('sjr',n2(a*n))}：${sp('sjb',n2(a*(1-n)))}`,sp('',rat(M.n,10-M.n))],['DE：EF',`${sp('sjr',n2(b*n))}：${sp('sjb',n2(b*(1-n)))}`,sp('',rat(M.n,10-M.n))]]);
 $('sjggo').textContent=M.s>.5&&M.to===null||M.to===0?'直線 m をもどす':'理由：直線 m を平行にずらす';$('sjggo').disabled=M.to!==null;setv('sjgn',M.n);
 stk('sjgsay',['p // q // r です。2本の直線のかたむきがちがっても、<b>AB：BC＝DE：EF</b> はいつも成り立ちます。直線 q を動かしても、同じです。','直線 m を<b>平行にずらしても、DE・EFの長さは変わりません</b>。','AとDが重なると、<b>三角形と平行線</b>の形になりました。だから、左右の比は等しくなります。'],on?2:M.s>.005?1:0)};
let off=0;const lift=()=>g.free('n','c','f');
dragOn('sjg1','sjgh3',p=>{const n=clamp((p.y-off-Y0)/(Y1-Y0)*10,2,8);g.hold('n',n);M.n=Math.round(n)},p=>off=p.y-lerp(Y0,Y1,g.V.n/10),lift);
dragOn('sjg1','sjgh1',p=>{const hi=Math.min(300,M.f-226),x=clamp(p.x-off,44,hi);g.hold('c',x);M.c=near(AX,x,44,hi)??M.c},p=>off=p.x-g.V.c,lift);
dragOn('sjg1','sjgh2',p=>{const d=(DX-AX)*sm(M.s);const lo=Math.max(300,M.c+226),x=clamp(p.x-off+d,lo,590);g.hold('f',x);M.f=near(DX,x,lo,590)??M.f},p=>off=p.x-(g.V.f-(DX-AX)*sm(M.s)),lift);
inp('sjgn',v=>M.n=v,g.live('n'));inp('sjgs',v=>{M.to=null;M.s=v/100});$('sjggo').onclick=()=>M.to=M.s>.5?0:1;
animate($('sjg1'),step);
parts.threepar={get:()=>({n:M.n,lx:M.c,mx:M.f}),start:d=>{if(d){M.n=d.n;M.c=d.lx;M.f=d.mx}M.s=0;M.to=null;g.clear();M.key='';setv('sjgn',M.n,1);setv('sjgs',0,1);step(0)}};
}

/* ---- 7. 中点連結定理 ---- */
{
const T0=[[250,64],[90,384],[530,384]],Q0=[[210,60],[70,290],[380,372],[550,130]];
const M={m:0,T:T0.map(p=>[...p]),Q:Q0.map(p=>[...p]),q:0,to:null,dg:1,got:[0,0,0],key:''},g=glide(),U=40,HS=['sjhh1','sjhh2','sjhh3','sjhh4'],NM=['A','B','C','D'],CL=[RC,BC,GC,PC];setup('sjh1',...HS.slice().reverse());
const goal=()=>{const G={};(M.m?M.Q:[...M.T,M.T[2]]).forEach((p,i)=>{G['x'+i]=p[0];G['y'+i]=p[1]});return G};
const step=dt=>{run(M,'q','to',.9,dt);const gk=gs(g,goal(),dt),k=[gk,M.m,M.q,M.to,M.dg,M.got,M.T,M.Q].join();if(k===M.key)return;M.key=k;
 const v=g.V,P=[0,1,2,3].map(i=>[v['x'+i],v['y'+i]]),q=sm(M.q);let o=card();
 if(!M.m){const[A,B,C]=P,m=mid(A,B),n=mid(A,C),D=mid(B,C),G=cen([A,B,C]),w=Math.round(dist(M.T[1],M.T[2])/U*5)/5,par1=Math.abs(crs(sub(A,B),sub(C,B)))/dist(B,C);
  o+=poly([A,B,C],BF,BL);if(M.q>0){const a=lerp2(m,B,q),b=lerp2(n,D,q),c=lerp2(m,D,q),d=lerp2(n,C,q);o+=poly([m,n,D,B],OL,'none',`opacity="${(.5*q).toFixed(2)}"`)+poly([m,n,C,D],YF,'none',`opacity="${(.7*q).toFixed(2)}"`)}
  o+=tick(A,m,1,INK)+tick(m,B,1,INK)+tick(A,n,2,INK)+tick(n,C,2,INK);
  o+=ln(m,n,PT.E,7)+par(m,n,1,INK,.5);
  if(M.q>0){const a=lerp2(m,B,q),b=lerp2(n,D,q),c=lerp2(m,D,q),d=lerp2(n,C,q);o+=ln(a,b,PT.E,8)+ln(c,d,YL,8);if(M.q===1)o+=dot(D,INK,7)}else o+=par(B,C,1,INK,.5);
  if(par1>70)o+=lab(m,n,D,n1(w/2),PT.E,20,.72,22);o+=lab(B,C,G,n1(w),BL,24,.5,22);
  o+=dot(m,PT.E,7)+dot(n,PT.E,7)+nm(m,G,'M',PT.E,26)+nm(n,G,'N',PT.E,26);[A,B,C].forEach((p,i)=>o+=nm(p,G,NM[i],CL[i],30,24)+knob(p,CL[i]));
  cells('sjhc',[['MN',n1(w/2)+'<small>cm</small>','sjo'],['BC',n1(w)+'<small>cm</small>','sjb'],['MNとBC','平行','sjg',1]])}
 else{const G=cen(P),mm=P.map((p,i)=>mid(p,P[(i+1)%4])),dg=M.dg;
  o+=poly(P,BF,BL);if(dg)o+=ln(P[0],P[2],PT.E,3.5,dd)+ln(P[1],P[3],PC,3.5,dd);
  o+=poly(mm,YF,'none','fill-opacity=".8"')+[0,1,2,3].map(i=>ln(mm[i],mm[(i+1)%4],i%2?PC:PT.E,6)).join('');
  const R=M.Q,ac=dist(R[0],R[2])/U,bd=dist(R[1],R[3])/U;let th=Math.abs(w18(dir(R[0],R[2])-dir(R[1],R[3])));th=Math.round(Math.min(th,180-th));const eq=n1(ac)===n1(bd),pp=th===90,st=[pp,eq,pp&&eq];if(Object.values(g.R).length===0)st.forEach((x,i)=>{if(x&&!(i<2&&st[2]))M.got[i]=1});
  P.forEach((p,i)=>o+=tick(p,mm[i],i+1>2?i+1:i+1,INK,.5)+tick(mm[i],P[(i+1)%4],i+1,INK,.5));
  const W=['P','Q','R','S'];mm.forEach((p,i)=>o+=dot(p,INK,7)+nm(p,G,W[i],INK,24,22));P.forEach((p,i)=>o+=nm(p,G,NM[i],CL[i],27,24)+knob(p,CL[i]));
  if(dg){o+=tx(...add(lerp2(P[0],P[2],.5),[0,7]),n1(ac),PT.E,20)+(dist(mid(P[0],P[2]),lerp2(P[1],P[3],.5))<44?tx(...add(lerp2(P[1],P[3],.3),[0,7]),n1(bd),PC,20):tx(...add(lerp2(P[1],P[3],.5),[0,7]),n1(bd),PC,20))}
  const flat=th<6,name=flat?'つぶれた形':st[2]?'正方形':pp?'長方形':eq?'ひし形':'平行四辺形';o+=tx(310,438,`PQRSは、${name}`,flat?SB:st[0]||st[1]?'#a87400':GC,24);
  cells('sjhc',[['AC',n1(ac)+'<small>cm</small>','sjo',eq],['BD',n1(bd)+'<small>cm</small>','sjp',eq],['交わる角',th+'°','',pp]]);cells('sjhf',['長方形','ひし形','正方形'].map((s,i)=>[s,M.got[i]?'○':'−',M.got[i]?'sjg':'sjn',M.got[i]]));M.st=st}
 paint('sjh1',o);HS.forEach((h,i)=>{at(h,P[i]);showH(h,i<3||!!M.m)});segOn('sjhm',M.m);$('sjhx').hidden=!M.m;
 $('sjhgo').textContent=M.m?M.dg?'対角線を消す':'対角線をひく':M.q>.5&&M.to===null||M.to===0?'MNをもどす':'MNを2本、BCの上に移す';$('sjhgo').disabled=M.to!==null;
 const s=M.st||[],i=!M.m?M.q===1?1:0:s[2]?5:s[0]?3:s[1]?4:2;
 stk('sjhsay',[`M・Nは、辺AB・ACの<b>中点</b>です。頂点をどこに動かしても、<b>MN // BC</b>、<b>MN＝${fr(1,2)}BC</b> になります。これを<b>中点連結定理</b>といいます。`,'MNをABとACにそって移すと、BCに<b>ちょうど2本</b>並びました。だから、MNはBCの半分です。','オレンジの対角線ACで切ると、PQとSRはどちらも<b>ACに平行で、長さは半分</b>です。だから、PQRSはいつも平行四辺形になります。','対角線が<b>垂直</b>に交わると、PQRSは<b>長方形</b>になります。','対角線の<b>長さが等しい</b>と、PQRSは<b>ひし形</b>になります。','対角線の長さが等しく、垂直に交わると、PQRSは<b>正方形</b>になります。'],i)};
let off=[0,0];HS.forEach((h,i)=>dragOn('sjh1',h,p=>{const L=M.m?M.Q:M.T,x=clamp(p.x-off[0],44,576),y=clamp(p.y-off[1],48,M.m?376:396);
 if(L.some((z,j)=>j!==i&&dist(z,[x,y])<74))return;if(!M.m){const[a,b]=[0,1,2].filter(j=>j!==i).map(j=>L[j]);if(Math.abs(crs(sub(a,b),sub([x,y],b)))/dist(a,b)<60)return}
 g.hold('x'+i,x);g.hold('y'+i,y);L[i]=[Math.round(x/10)*10,Math.round(y/10)*10]},p=>off=[p.x-g.V['x'+i],p.y-g.V['y'+i]],()=>g.free('x'+i,'y'+i)));
segs('sjhm',k=>{if(M.m!==k){M.m=k;M.q=0;M.to=null;g.clear()}});$('sjhgo').onclick=()=>{if(M.m)M.dg=M.dg?0:1;else M.to=M.q>.5?0:1};
animate($('sjh1'),step);
parts.midjoin={get:()=>({mode:M.m,T:M.T,Q:M.Q}),start:d=>{if(d){M.m=d.mode;M.T=d.T.map(p=>[...p]);M.Q=d.Q.map(p=>[...p])}M.q=0;M.to=null;M.dg=1;M.got=[0,0,0];g.clear();M.key='';step(0)}};
}

/* ---- 8. 角の二等分線と比 ---- */
{
const M={p:9,r:6,st:0,q:0,to:null,key:''},g=glide(),B=[46,398],C=[326,398],U=28,cB=(p,r)=>(p*p+100-r*r)/(20*p);setup('sji1','sjih');
const okk=(p,r)=>{if(p<4.5||r<2.5||p>10.5||r>9.5)return false;const c=cB(p,r);if(Math.abs(c)>.965)return false;const s=Math.sqrt(1-c*c),x=B[0]+U*p*c,y=B[1]-U*p*s,k=(p+r)/p,ex=B[0]+(x-B[0])*k,ey=B[1]-(B[1]-y)*k;return y<=330&&ey>=44&&ex<=576&&x>=40};
const fix=(p,r,keepP)=>{let i=0;while(!okk(p,r)&&i++<8){const T=[1,-1,2,-2,3,-3,4,-4][i-1];if(keepP?okk(p,r+T)&&r+T>=3&&r+T<=9:okk(p+T,r)&&p+T>=5&&p+T<=10){keepP?r+=T:p+=T;break}}if(okk(p,r)){M.p=p;M.r=r}};
const top=(p,r)=>{const c=cB(p,r);return[B[0]+U*p*c,B[1]-U*p*Math.sqrt(1-c*c)]};
const step=dt=>{run(M,'q','to',.8,dt);const gk=gs(g,{p:M.p,r:M.r},dt),k=[gk,M.p,M.r,M.st,M.q,M.to].join();if(k===M.key)return;M.key=k;
 const p=g.V.p,r=g.V.r,A=top(p,r),D=lerp2(B,C,p/(p+r)),E=lerp2(B,A,(p+r)/p),st=M.st,G=cen([A,B,C]),bd=10*M.p/(M.p+M.r),half=angv(A,B,C)/2;
 let o=card();if(st>0)o+=poly([A,C,E],st>1?'#dff3e4':'#fff','none');
 o+=poly([A,B,C],BF,BL);o+=ln(B,D,RC,8)+ln(D,C,BC,8);if(st>2||st<1)o+=ln(A,B,RC,6);
 if(st>0){o+=ln(A,E,st>2?BC:INK,st>2&&M.q===1?6:3.5,st>2?'':dd)+ln(C,E,PT.E,4.5)+par(A,D,1,PT.E,.5)+par(C,E,1,PT.E,.5)}
 if(st<1)o+=ln(A,C,BC,6);
 o+=ln(A,D,PT.E,4.5);
 o+=ang(A,B,D,GC,{r:34})+ang(A,D,C,GC,{r:40});
 if(st>1)o+=ang(E,B,C,GC,{r:36})+ang(C,A,E,GC,{r:36});
 if(st>1&&st<3)o+=tick(A,C,1,INK)+tick(A,E,1,INK);
 if(st===3){const a0=dir(A,C),d=w18(dir(A,E)-a0),z=sm(M.q);o+=arc(A,r*U,a0,a0+d*z,GY,2.5,ds);if(M.q<1)o+=ln(A,C,BC,3,dd);o+=ln(A,pt(A,r*U,a0+d*z),BC,7)}
 o+=lab(A,B,C,n1(M.p),RC,22,.5,22)+lab(A,C,st?B:B,n1(M.r),BC,st?20:20,.5,22);if(st===3&&M.q===1)o+=lab(A,E,C,n1(M.r),BC,22,.5,22);
 o+=tx((B[0]+D[0])/2,430,n1(bd),RC,22)+tx((C[0]+D[0])/2,430,n1(10-bd),BC,22);
 o+=tx(B[0]-18,B[1]+26,'B',PT.B,23)+tx(C[0]+20,C[1]+24,'C',PT.C,23)+tx(D[0],D[1]+30,'D',PT.D,22)+dot(D,PC,6);if(st>0)o+=tx(E[0]+20,E[1]-4,'E',PT.E,23)+dot(E,PT.E,6);
 o+=tx(A[0]-20,A[1]-16,'A',PT.A,24)+knob(A,RC);
 paint('sji1',o);at('sjih',A);
 rows('sjiw',[['','長さ','比'],['AB：AC',`${sp('sjr',M.p)}：${sp('sjb',M.r)}`,sp('',rat(M.p,M.r))],['BD：DC',`${sp('sjr',n1(bd))}：${sp('sjb',n1(10-bd))}`,sp('',rat(M.p,M.r))]]);
 $('sjibo').textContent=M.p+'cm';$('sjico').textContent=M.r+'cm';setv('sjib',M.p);setv('sjic',M.r);
 $('sjigo').textContent=['平行な線をひく','次へ：等しい角','次へ：ACを移す','できあがり'][st];$('sjigo').disabled=st===3||M.to!==null;$('sjibk').disabled=st===0||M.to!==null;
 stk('sjisay',['ADは∠Aの<b>二等分線</b>です。辺の長さを変えても、いつも <b>AB：AC＝BD：DC</b> になります。','点Cを通って、ADに平行な線をひきます。BAをのばした線との交点が<b>E</b>です。','AD // EC なので、<b>同位角</b>と<b>錯角</b>が等しくなり、緑の角は全部同じ大きさです。△ACEは二等辺三角形なので、<b>AC＝AE</b> です。','ACがAEに移りました。△BCEで AD // EC だから、BA：AE＝BD：DC、つまり <b>AB：AC＝BD：DC</b> です。'],st)};
inp('sjib',v=>fix(v,M.r,true),g.live('p'));inp('sjic',v=>fix(M.p,v,false),g.live('r'));
// 指の位置に、条件を守れる範囲でついていく
let off=[0,0];dragOn('sji1','sjih',p=>{const z=[p.x-off[0],Math.min(330,p.y-off[1])],a=dist(z,B)/U,b=dist(z,C)/U;if(!okk(a,b))return;g.hold('p',a);g.hold('r',b);const ra=Math.round(a),rb=Math.round(b);if(okk(ra,rb)&&ra>=5&&rb>=3&&ra<=10&&rb<=9){M.p=ra;M.r=rb}},p=>{const A=top(g.V.p,g.V.r);off=[p.x-A[0],p.y-A[1]]},()=>g.free('p','r'));
$('sjigo').onclick=()=>{if(M.st<3){M.st++;if(M.st===3){M.q=0;M.to=1}}};$('sjibk').onclick=()=>{if(M.st)M.st--;M.q=0;M.to=null};
animate($('sji1'),step);
parts.bisratio={get:()=>({p:M.p,r:M.r}),start:d=>{if(d){M.p=d.p;M.r=d.r}M.st=0;M.q=0;M.to=null;g.clear();M.key='';setv('sjib',M.p,1);setv('sjic',M.r,1);step(0)}};
}

/* ---- 9. 平行四辺形と線分の比 ---- */
{
const FR=[[1,4],[1,3],[1,2],[2,3],[3,4]],M={e:2,f:2,st:0,key:''},g=glide(),B=[56,276],C=[446,276],A=[164,62],D=[554,62],val=i=>FR[i][0]/FR[i][1];setup('sjj1','sjjh1','sjjh2');
const step=dt=>{const gk=gs(g,{e:val(M.e),f:val(M.f)},dt),k=[gk,M.e,M.f,M.st].join();if(k===M.key)return;M.key=k;
 const e=g.V.e,f=g.V.f,E=lerp2(B,C,e),F=lerp2(D,C,f),P=lerp2(B,D,e/(1+e)),Q=lerp2(D,B,f/(1+f)),st=M.st,[a,b]=FR[M.e],[c,d]=FR[M.f],G=cen([A,B,C,D]);
 // 比：BP：PD＝a：b、BQ：QD＝d：c。合計をそろえる
 const s1=a+b,s2=c+d,L=s1*s2/gcd(s1,s2),x=L/s1*a,z=L/s2*c,y=L-x-z,h=gcd(gcd(x,y),z),R=[x/h,y/h,z/h];
 let o=card()+poly([A,B,C,D],BF,BL);
 if(st===1)o+=poly([P,B,E],OL,OR)+poly([P,D,A],YF,YL);if(st===2)o+=poly([Q,D,F],OL,OR)+poly([Q,B,A],YF,YL);
 o+=ln(A,E,INK,3.5)+ln(A,F,INK,3.5)+ln(B,D,INK,4);
 if(st===1)o+=ln(B,P,RC,8)+ln(P,D,BC,8);if(st===2)o+=ln(B,Q,BC,8)+ln(Q,D,RC,8);if(st===3)o+=ln(B,P,RC,8)+ln(P,Q,GC,8)+ln(Q,D,PC,8);
 // 辺の比
 o+=tx((B[0]+E[0])/2,B[1]+28,a,st===1?RC:INK,20)+tx((E[0]+C[0])/2,B[1]+28,b-a,INK,20)+lab(D,F,G,c,st===2?RC:INK,20,.5,20)+lab(F,C,G,d-c,INK,20,.5,20);
 if(st===1)o+=tx((A[0]+D[0])/2,A[1]-12,b,BC,20)+par(A,D,1,INK,.35)+par(B,C,1,INK,e>.6?.35:.88);if(st===2)o+=lab(A,B,G,d,BC,20,.5,20)+par(A,B,1,INK,.72)+par(D,C,1,INK,f>.5?.2:.88);
 o+=tx(A[0]-18,A[1]-8,'A',PT.A,23)+tx(B[0]-20,B[1]+16,'B',PT.B,23)+tx(C[0]+20,C[1]+22,'C',PT.C,23)+tx(D[0]+20,D[1]-4,'D',PT.D,23);
 o+=dot(P,INK,7)+dot(Q,INK,7)+tx(P[0]-6,P[1]-16,'P',INK,21)+tx(Q[0]-4,Q[1]-16,'Q',INK,21)+tx(E[0],E[1]-20,'E',PT.E,22)+tx(F[0]-28,F[1]+14,'F',PT.F,22)+knob(E,PT.E)+knob(F,PT.F);
 // 対角線BDを横にのばした帯。目もりをそろえると、比が1つにまとまる
 const X0=86,X1=560,W=X1-X0,row=(y0,l,S)=>{let h=tx(46,y0+20,l,INK,18),u=0;const t=S.reduce((q,w)=>q+w[0],0);for(const[n,c1,c2,lb]of S){if(n<=0)continue;const xa=X0+W*u/t,wd=W*n/t;h+=`<rect x="${f1(xa)}" y="${y0}" width="${f1(wd)}" height="28" fill="${c1}" stroke="#fff" stroke-width="2"/>`;for(let i=1;i<n;i++)h+=`<path d="M${f1(xa+wd*i/n)} ${y0+1}v26" stroke="#fff" stroke-width="1.5" opacity=".75"/>`;h+=wd>24?`<text x="${f1(xa+wd/2)}" y="${y0+21}" text-anchor="middle" style="fill:#fff;font-size:19px;font-weight:900;paint-order:stroke;stroke:${c1};stroke-width:6px">${lb}</text>`:'';u+=n}return h};
 const m=st===3;if(st===0)o+=tx(310,384,'対角線BDは、どんな比に分かれる？',SB,21);
 const k1=m?L/s1/h:1,k2=m?L/s2/h:1;
 if(st>=1)o+=row(326,'①',[[a*k1,RC,0,m&&k1>1?`${a}→${a*k1}`:a],[b*k1,BC,0,m&&k1>1?`${b}→${b*k1}`:b]]);
 if(st>=2)o+=row(362,'②',[[d*k2,BC,0,m&&k2>1?`${d}→${d*k2}`:d],[c*k2,RC,0,m&&k2>1?`${c}→${c*k2}`:c]]);
 if(m)o+=row(402,'答え',[[R[0],RC,0,R[0]],[R[1],GC,0,R[1]],[R[2],PC,0,R[2]]]);
 if(st>=1)o+=tx(X0-4,318,'B',PT.B,17)+tx(X1+4,318,'D',PT.D,17);
 paint('sjj1',o);at('sjjh1',E);at('sjjh2',F);
 put('sjjq',st===3?`BP：PQ：QD＝<span class="sjr" style="color:#cf2438">${R[0]}</span>：<span style="color:#1f8a4c">${R[1]}</span>：<span style="color:#7433c9">${R[2]}</span>`:'BP：PQ：QD＝？');
 rows('sjjw',[['砂時計の形','分かる比'],['① △PBE∽△PDA',st>=1?`BP：PD＝${sp('sjr',a)}：${sp('sjb',b)}`:sp('sjn','？')],['② △QDF∽△QBA',st>=2?`BQ：QD＝${sp('sjb',d)}：${sp('sjr',c)}`:sp('sjn','？')]]);
 $('sjjeo').textContent=`${a}：${b-a}`;$('sjjfo').textContent=`${c}：${d-c}`;setv('sjje',M.e);setv('sjjf',M.f);
 $('sjjgo').textContent=['① 1つ目の砂時計','② 2つ目の砂時計','③ 2つの比をまとめる','できあがり'][st];$('sjjgo').disabled=st===3;$('sjjbk').disabled=st===0;
 stk('sjjsay',['対角線BDが、AEとAFで3つに分かれます。平行な辺がつくる<b>砂時計の形</b>を探そう。',`AD // BC なので、△PBE∽△PDA です。BE：DA＝${a}：${b} だから、<b>BP：PD＝${a}：${b}</b> になります。`,`AB // DC なので、△QDF∽△QBA です。DF：BA＝${c}：${d} だから、<b>BQ：QD＝${d}：${c}</b> になります。`,`BDの長さを、①では${s1}、②では${s2}と見ています。${s1===s2?'合計が同じなので、そのままくらべられます。':`合計を<b>${L/h}</b>にそろえると、1本の線の上でくらべられます。`}`],st)};
let off=0;const near=v=>FR.reduce((q,r,i)=>Math.abs(val(i)-v)<Math.abs(val(q)-v)?i:q,0);
dragOn('sjj1','sjjh1',p=>{const v=clamp((p.x-off-B[0])/(C[0]-B[0]),.25,.75);g.hold('e',v);M.e=near(v)},p=>off=p.x-lerp(B[0],C[0],g.V.e),()=>g.free('e'));
dragOn('sjj1','sjjh2',p=>{const v=clamp((p.y-off-D[1])/(C[1]-D[1]),.25,.75);g.hold('f',v);M.f=near(v)},p=>off=p.y-lerp(D[1],C[1],g.V.f),()=>g.free('f'));
const fv=v=>{const i=clamp(Math.floor(v),0,3);return lerp(val(i),val(i+1),v-i)},lv=k=>v=>v===null?g.free(k):g.hold(k,fv(v));
inp('sjje',v=>M.e=v,lv('e'));inp('sjjf',v=>M.f=v,lv('f'));$('sjjgo').onclick=()=>{if(M.st<3)M.st++};$('sjjbk').onclick=()=>{if(M.st)M.st--};
animate($('sjj1'),step);
parts.pararatio={get:()=>({ei:M.e,fi:M.f}),start:d=>{if(d){M.e=d.ei;M.f=d.fi}M.st=0;g.clear();M.key='';setv('sjje',M.e,1);setv('sjjf',M.f,1);step(0)}};
}

/* ---- 10. 2本の柱と交点の高さ ---- */
{
const M={p:6,r:12,w:9,st:0,mv:0,key:''},g=glide(),U=26,GY0=388,BX=88;setup('sjp1','sjph1','sjph2','sjph3');
const step=dt=>{const gk=gs(g,{p:M.p,r:M.r,w:M.w},dt),k=[gk,M.p,M.r,M.w,M.st,M.mv].join();if(k===M.key)return;M.key=k;
 const v=g.V,st=M.st,B=[BX,GY0],C=[BX+v.w*U,GY0],A=[BX,GY0-v.p*U],D=[C[0],GY0-v.r*U],E=meet(A,C,B,D),F=[E[0],GY0],a=M.p,b=M.r,N=a*b,S=a+b,dv=gcd(N,S),n=N/dv,d=S/dv,h=n/d,ex=Math.abs(h*100-Math.round(h*100))<1e-6,ht=(ex?n2(h):'約'+n1(h))+'m',hc=ex?n2(h):fr(n,d);
 let o=card()+`<path d="M0 ${GY0}H620V432a18 18 0 0 1 -18 18H18a18 18 0 0 1 -18 -18Z" fill="#dcecc0"/>`+ln([0,GY0],[620,GY0],'#8aa85a',3);
 if(st===1)o+=poly([E,A,B],OL,'none')+poly([E,C,D],YF,'none');if(st===2)o+=poly([C,A,B],BF,'none')+poly([C,E,F],OL,'none');
 if(M.mv)o+=ln([B[0],E[1]],[C[0],E[1]],GC,2.5,dd);
 const pole=(q,z,c)=>ln(q,z,'#7a5230',15)+ln(q,z,c,9);
 o+=ln(B,D,INK,3.5)+ln(A,C,INK,3.5);
 if(st===1)o+=ln(A,E,RC,8)+ln(E,C,BC,8);if(st===2)o+=ln(C,E,BC,8);
 o+=pole(A,B,'#e59aa3')+pole(D,C,'#93bdf0')+ln(E,F,GC,8)+sq(F,E,b>=a?C:B,GC,12);
 o+=tx(A[0]-36,(A[1]+GY0)/2+7,a+'m',RC,22)+tx(D[0]+36,(D[1]+GY0)/2+7,b+'m',BC,22);
 o+=tx(E[0]+(b>=a?1:-1)*(ex?40:46),(E[1]+GY0)/2+9,ht,GC,ex?23:20);
 o+=ln([B[0],GY0+22],[C[0]-20,GY0+22],SB,2.5)+tx((B[0]+C[0])/2,GY0+44,M.w+'m',SB,20);
 if(st===1){const m1=mid(A,E),m2=mid(E,C);o+=tx(m1[0]+10,m1[1]-14,rat(a,b).split('：')[0],RC,24)+tx(m2[0]+10,m2[1]-14,rat(a,b).split('：')[1],BC,24)}
 o+=tx(A[0]-24,A[1]-6,'A',PT.A,22)+tx(B[0]-22,GY0+22,'B',PT.B,22)+tx(D[0]+24,D[1]-6,'D',PT.D,22)+tx(C[0]+28,GY0+26,'C',PT.C,22)+dot(E,PT.E,7)+tx(E[0],E[1]-18,'E',PT.E,22)+tx(F[0],GY0+20,'F',PT.F,20);
 o+=knob(A,RC)+knob(D,PC)+knob(C,GC);
 paint('sjp1',o);at('sjph1',A);at('sjph2',D);at('sjph3',C);
 cells('sjpc',[['左の柱 AB',a+'<small>m</small>','sjr'],['右の柱 DC',b+'<small>m</small>','sjb'],['交点の高さ EF',hc+'<small>m</small>','sjg',1]]);
 const q=sp('sjn','？');rows('sjpw',[['相似な三角形','分かる比'],['① △EAB∽△ECD',st>=1?`AE：EC＝${sp('',rat(a,b))}`:q],['② △CEF∽△CAB',st>=2?`EF：AB＝${sp('',rat(b,S))}`:q]]);
 $('sjppo').textContent=a+'m';$('sjpro').textContent=b+'m';$('sjpwo').textContent=M.w+'m';setv('sjpp',a);setv('sjpr',b);setv('sjpd',M.w);
 $('sjpgo').textContent=['理由① 砂時計の形','理由② ピラミッドの形','できあがり'][st];$('sjpgo').disabled=st===2;$('sjpbk').disabled=st===0;
 stk('sjpsay',['柱のてっぺんと、もう1本の柱の根もとを、ロープで結びました。柱の間を広げると、交点Eの高さはどうなるかな？','柱の間を変えても、<b>交点の高さは変わりません</b>。どうしてだろう？ 下のボタンで、理由を見てみよう。','AB // DC なので、砂時計の形ができます。△EAB∽△ECD だから、<b>AE：EC は、柱の高さの比</b>と同じです。',`△CABで EF // AB です。EF：AB＝CE：CA＝${rat(b,S)} だから、EF＝${a}×${fr(b/gcd(b,S),S/gcd(b,S))}＝<b>${hc}m</b>。式に<b>柱の間の長さが出てこない</b>ので、高さは変わりません。`],st?st+1:M.mv?1:0)};
inp('sjpp',v=>M.p=v,g.live('p'));inp('sjpr',v=>M.r=v,g.live('r'));inp('sjpd',v=>{M.w=v;M.mv=1},g.live('w'));
let off=0;for(const[h,i]of[['sjph1','p'],['sjph2','r']])dragOn('sjp1',h,q=>{const v=clamp((GY0-q.y+off)/U,2,12);g.hold(i,v);M[i]=Math.round(v)},q=>off=q.y-(GY0-g.V[i]*U),()=>g.free(i));
dragOn('sjp1','sjph3',q=>{const v=clamp((q.x-off-BX)/U,6,17);g.hold('w',v);M.w=Math.round(v);M.mv=1},q=>off=q.x-(BX+g.V.w*U),()=>g.free('w'));
$('sjpgo').onclick=()=>{if(M.st<2)M.st++};$('sjpbk').onclick=()=>{if(M.st)M.st--};
animate($('sjp1'),step);
parts.poles={get:()=>({lh:M.p,rh:M.r,gap:M.w}),start:d=>{if(d){M.p=d.lh;M.r=d.rh;M.w=d.gap}M.st=0;M.mv=0;g.clear();M.key='';setv('sjpp',M.p,1);setv('sjpr',M.r,1);setv('sjpd',M.w,1);step(0)}};
}

/* ---- 11. 面積比 ---- */
{
const M={m:0,a:1,b:2,q:0,to:null,hl:1,key:''},g=glide();setup('sjk1');
const step=dt=>{const mx=Math.max(M.a,M.b)**2;if(M.to!==null){M.q=calm?1:Math.min(1,M.q+dt/Math.max(.9,Math.min(2.6,mx*.16)));if(M.q===1)M.to=null}
 const gk=gs(g,{a:M.a,b:M.b,u:440/Math.max(M.a,M.b),z:Math.min(1.9,M.m?500/(42*(M.a+M.b)+26*Math.max(M.a,M.b)):500/(58*(M.a+M.b)),270/((M.m?44:47)*Math.max(M.a,M.b)))},dt),k=[gk,M.m,M.a,M.b,M.q,M.to,M.hl].join();if(k===M.key)return;M.key=k;
 const a=M.a,b=M.b,done=M.q===1,sq2=n=>`${n}<tspan dy="-7" style="font-size:.65em">2</tspan>`;let o=card();
 if(M.m<2){const t=M.m===0,z=g.V.z,e1=t?[58*z,0]:[42*z,0],e2=t?[18*z,-47*z]:[13*z,-44*z],w=n=>n*e1[0]+(t?0:n*e2[0]),gap=46,X=(620-w(a)-w(b)-gap)/2,Y=388;
  [[X,a,BF,BL],[X+w(a)+gap,b,OL,OR]].forEach(([x,n,f,s],i)=>{const at0=(p,q)=>[x+p*e1[0]+q*e2[0],Y+p*e1[1]+q*e2[1]],cnt=Math.round(M.q*n*n+.0001),out=t?[at0(0,0),at0(n,0),at0(0,n)]:[at0(0,0),at0(n,0),at0(n,n),at0(0,n)];
   o+=poly(out,'#fff',s);let c=0;
   for(let r=n-1;r>=0&&M.q>0;r--){const m=t?n-r:n;for(let j=0;j<m;j++){if(c++<cnt)o+=poly(t?[at0(j,r),at0(j+1,r),at0(j,r+1)]:[at0(j,r),at0(j+1,r),at0(j+1,r+1),at0(j,r+1)],f,s,'',1.8);if(t&&j<m-1&&c++<cnt)o+=poly([at0(j+1,r),at0(j+1,r+1),at0(j,r+1)],i?'#f7bd86':'#9fd3ec',s,'',1.8)}}
   o+=poly(out,'none',s,'',4.5);for(let j=0;j<n;j++)o+=dot(at0(j,0),s,4)+dot(at0(j+1,0),s,4);
   o+=tx((out[0][0]+out[1][0])/2,Y+30,n,i?PT.E:BL,24)+tx((out[0][0]+out[1][0])/2+(t?0:n*e2[0]/2),out[out.length-1][1]-18,M.q>0?cnt+'枚':'',i?PT.E:BL,24)});
  o+=tx(310,36,M.q>0?'小さいタイルを、しきつめて数える':'面積は、何倍になる？',SB,21)}
 else{const v=g.V,A0=v.a*v.u,B0=v.b*v.u,Y1=86,Y2=372,xb=(620-B0)/2,xa=(620-A0)/2+(A0<B0?-14:A0>B0?14:20),A=[xa,Y1],D=[xa+A0,Y1],B=[xb-(A0>=B0?20:0),Y2],C=[B[0]+B0,Y2],O=lerp2(A,C,v.a/(v.a+v.b)),h=M.hl;
  const R=[[[O,A,D],BF,a*a],[[O,B,C],OL,b*b],[[O,A,B],'#dff3e4',a*b],[[O,C,D],YF,a*b]];
  R.forEach(([P,f],i)=>{const on=h===1?i<2:h===2?i===0||i===2:1;o+=poly(P,on?f:'#fff',INK,'',3)});
  if(h===1)o+=ln(A,D,BL,7)+ln(B,C,OR,7);if(h===2)o+=ln(O,D,BL,7)+ln(O,B,OR,7);
  o+=par(A,D,1,INK,.72)+par(B,C,1,INK,.72);
  R.forEach(([P,f,n],i)=>{const c=cen(P);o+=M.q>0||0?tx(c[0]+(i===2?-4:i===3?4:0),c[1]+10,n,[BL,PT.E,GC,'#a87400'][i],30):''});
  o+=tx((A[0]+D[0])/2,Y1-14,a,BL,23)+tx((B[0]+C[0])/2,Y2+30,b,PT.E,23);if(h===2)o+=tx((O[0]+D[0])/2+14,(O[1]+D[1])/2+22,a,BL,22)+tx((O[0]+B[0])/2+16,(O[1]+B[1])/2+22,b,PT.E,22);
  o+=tx(A[0]-20,A[1]-4,'A',PT.A,23)+tx(D[0]+20,D[1]-4,'D',PT.D,23)+tx(B[0]-20,B[1]+18,'B',PT.B,23)+tx(C[0]+20,C[1]+18,'C',PT.C,23)+dot(O,INK,6)+tx(O[0],O[1]-14,'O',INK,20)}
 paint('sjk1',o);segOn('sjkm',M.m);segOn('sjkp',M.hl);$('sjkp').hidden=M.m!==2;$('sjkgo').hidden=M.m===2;
 put('sjklead',M.m===2?'AD // BC の台形を、2本の対角線で4つに分けました。面積の比を調べよう。':'相似比を変えて、小さいタイルが何枚入るか数えよう。先に予想してみてね。');
 $('sjkan').textContent=M.m===2?'上の辺AD':'左の図形';$('sjkbn').textContent=M.m===2?'下の辺BC':'右の図形';$('sjkao').textContent=a;$('sjkbo').textContent=b;setv('sjka',a);setv('sjkb',b);
 $('sjkgo').textContent=M.q>0&&M.to===null?'もう一度数える':'しきつめて数える';$('sjkgo').disabled=M.to!==null;
 const rr=a===1&&0?'':rat(a,b),ra=rat(a*a,b*b),show=M.m===2||done;
 cells('sjkc',M.m===2?(M.hl===1?[['AD：BC',rr,'sjo'],['△OAD：△OCB',ra,'sjg',1]]:[['OD：OB',rr,'sjo'],['△OAD：△OAB',rr,'sjg',1]]):[['相似比',rr,'sjo'],['面積比',show?ra:'？','sjg',show]]);
 stk('sjksay',['しきつめる前に、面積が何倍になるか予想しよう。',`横に${b}倍、たてにも${b}倍になるので、面積は${b}×${b}で<b>${b*b}倍</b>です。相似比が <i class="v">a</i>：<i class="v">b</i> のとき、面積比は <b><i class="v">a</i>²：<i class="v">b</i>²</b> になります。`,`枚数は ${a}²＝${a*a} と ${b}²＝${b*b} です。相似比が <i class="v">a</i>：<i class="v">b</i> のとき、面積比は <b><i class="v">a</i>²：<i class="v">b</i>²</b> になります。`,'相似比が1：1（合同）なので、面積も等しくなります。',`△OAD∽△OCB で、相似比は ${rr} です。面積比は<b>2乗</b>して ${ra} になります。`,`△OADと△OABは、底辺をOD・OBと見ると、<b>高さが同じ</b>です。だから、面積比は底辺の比と同じ ${rr} です。<b>2乗しません</b>。`],M.m===2?M.hl===1?4:5:!done?0:a===b?3:a===1?1:2)};
const clr=()=>{M.q=M.m===2?1:0;M.to=null};inp('sjka',v=>{M.a=v;clr()});inp('sjkb',v=>{M.b=v;clr()});segs('sjkm',k=>{M.m=k;clr()});segs('sjkp',k=>M.hl=k);$('sjkgo').onclick=()=>{M.q=0;M.to=1};
animate($('sjk1'),step);
parts.arearatio={get:()=>({mode:M.m,sa:M.a,sb:M.b}),start:d=>{if(d){M.m=d.mode;M.a=d.sa;M.b=d.sb}M.hl=1;clr();g.clear();M.key='';setv('sjka',M.a,1);setv('sjkb',M.b,1);step(0)}};
}

/* ---- 12. 体積比 ---- */
{
const M={m:0,a:1,b:2,q:0,to:null,h:6,n:1,c:3,z:0,zt:null,pk:1,sn:[1],key:''},g=glide();setup('sjl1','sjlhd');
let S=36;const CX=Math.cos(RD*30),iso=(o,x,y,z)=>[o[0]+(x-y)*CX*S,o[1]+(x+y)*.5*S-z*S];
// 1辺 n の立方体の、下から z0 段目〜z1 段目。grid＝小さい立方体の線をかくか
const block=(o,n,z0,z1,col,grid)=>{const p=(x,y,z)=>iso(o,x,y,z),[c1,c2,c3,s]=col;let h=poly([p(0,n,z0),p(n,n,z0),p(n,n,z1),p(0,n,z1)],c2,s,'',2.5)+poly([p(n,0,z0),p(n,n,z0),p(n,n,z1),p(n,0,z1)],c3,s,'',2.5)+poly([p(0,0,z1),p(n,0,z1),p(n,n,z1),p(0,n,z1)],c1,s,'',2.5);
 if(grid){for(let i=1;i<n;i++)h+=ln(p(i,0,z1),p(i,n,z1),s,1.8)+ln(p(0,i,z1),p(n,i,z1),s,1.8)+ln(p(i,n,z0),p(i,n,z1),s,1.8)+ln(p(n,i,z0),p(n,i,z1),s,1.8);for(let z=Math.ceil(z0+.01);z<z1-.01;z++)h+=ln(p(0,n,z),p(n,n,z),s,1.8)+ln(p(n,n,z),p(n,0,z),s,1.8)}return h};
const CB=['#e3f4fc','#c9e9f8','#a5d6ee',BL],CO=['#ffeeda','#ffdfbd','#f7c691',OR];
const AX=[230,402],TY=72,HH=AX[1]-TY,RR=150; // 円錐の容器（深さ12cm）
// 円錐を、底面に平行な面で同じ高さずつ切る。上から i 段目は、i³−(i−1)³
const CN=['#e3f4fc','#dff3e4','#fff0b8','#ffdfbd'],CS=[BL,GC,YL,OR],NM=['ア','イ','ウ','エ'];
const frus=(x,y0,y1,r0,r1,f,s,e='',w=3)=>{const k=.2,b=y1-y0,sl=(r1-r0)/b,sn=clamp(sl*k,-.95,.95),cs=Math.sqrt(1-sn*sn);const p=(y,r,d)=>`${f1(x+d*r*cs)} ${f1(y-r*k*sn)}`;
 return`<path d="M${p(y0,r0,-1)}L${p(y1,r1,-1)}A${f1(r1)} ${f1(r1*k)} 0 1 0 ${p(y1,r1,1)}L${p(y0,r0,1)}Z" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`+(r0>1?`<ellipse cx="${f1(x)}" cy="${f1(y0)}" rx="${f1(r0)}" ry="${f1(r0*k)}" fill="#fff" stroke="${s}" stroke-width="${w}" ${e}/><ellipse cx="${f1(x)}" cy="${f1(y0)}" rx="${f1(r0)}" ry="${f1(r0*k)}" fill="${f}" stroke="none" fill-opacity=".55"/>`:'')};
const cutStep=dt=>{run(M,'z','zt',1.4,dt);const k=['cut',M.c,M.z,M.zt,M.pk,M.sn].join();if(k===M.key)return;M.key=k;const n=M.c,z=sm(M.z),X=182,T=56,HT=276,gp=z*(n>3?24:32),hh=HT/n,RB=132,i=M.pk;
 let o=card(),h='';for(let j=n;j>=1;j--){const y0=T+(j-1)*(hh+gp),y1=y0+hh,on=j===i;h+=frus(X,y0,y1,RB*(j-1)/n,RB*j/n,CN[j-1],on?RC:CS[j-1],'',on?5:3);}o+=h;
 for(let j=1;j<=n;j++){const y0=T+(j-1)*(hh+gp),m=y0+hh*(j===1?.68:.62)+RB*j/n*.1;o+=tx(X,m+8,NM[j-1],j===i?RC:CS[j-1],23)}
 for(let j=0;j<=n;j++)if(j<n){const y=T+j*(hh+gp);o+=ln([26,y],[26,y+hh],SB,2.5)+ln([20,y],[32,y],SB,2.5)+ln([20,y+hh],[32,y+hh],SB,2.5)+tx(42,y+hh/2+6,1,SB,18)}
 // 右：全体の円錐から、上の円錐をひく
 const CX2=428,W=[0,0,2.2,1.6,1.2][n]*22,mini=(y,a,b,col,s)=>frus(CX2,y,y+W*(b-a),a*W*.48,b*W*.48,col,s,'',2.5),r1=56,r2=r1+W*i+34,r3=r2+(i>1?W*(i-1)+34:0);
 o+=ln([328,30],[328,420],'#c9d8e0',2.5)+tx(478,34,`${NM[i-1]}の体積`,RC,20);
 o+=mini(r1,0,i,'#e8eef1',SB)+tx(548,r1+W*i/2+10,`${i}³＝${i**3}`,SB,23);
 if(i>1){o+=tx(352,r2+W*(i-1)/2+10,'−',INK,30)+mini(r2,0,i-1,'#fff',GY)+tx(548,r2+W*(i-1)/2+10,`${i-1}³＝${(i-1)**3}`,SB,23)}
 if(i>1)o+=tx(352,r3+W/2+10,'＝',INK,28)+mini(r3,i-1,i,CN[i-1],RC)+tx(548,r3+W/2+10,i**3-(i-1)**3,RC,30);
 paint('sjl1',o);showH('sjlhd',false);segOn('sjlm',2);$('sjls').hidden=$('sjlh1').hidden=$('sjlgb').hidden=true;$('sjlcb').hidden=false;
 put('sjllead','円錐を、底面に平行な面で、高さが同じになるように切ります。切った立体の体積をくらべよう。');
 put('sjlpk',[...Array(n)].map((_,j)=>`<button data-k="${j+1}">${NM[j]}</button>`).join(''));$('sjlpk').style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;segOn('sjlpk',i);
 $('sjlno').textContent=n+'つ';setv('sjln',n);if(M.zt!==null||M.z===0||M.z===1)setv('sjlz',M.z*100,M.zt!==null);
 $('sjlc').className=`sj${n} sjc wide`;cells('sjlc',[...Array(n)].map((_,j)=>[NM[j],M.sn.includes(j+1)?(j+1)**3-j**3:'？',j+1===i?'sjr':'',j+1===i]));
 const L=[...Array(n)].map((_,j)=>j+1);stk('sjlsay',[`${NM[0]}は、いちばん上の小さい円錐です。${NM[0]}の体積を<b>1</b>とすると、ほかの立体の体積はいくつかな？ 予想してからボタンを押そう。`,`頂点からの円錐どうしは相似で、相似比は ${L.join('：')}、体積比は ${L.map(j=>j**3).join('：')} です。大きい円錐から上の円錐をひくと、${NM[i-1]}は ${i**3}−${(i-1)**3}＝<b>${i**3-(i-1)**3}</b> です。${M.sn.length===n?`切った立体の体積比は、上から <b>${L.map(j=>j**3-(j-1)**3).join('：')}</b> になります。`:''}`],i===1?0:1)};
const step=dt=>{if(M.m===2)return cutStep(dt);const mx=Math.max(M.a,M.b);if(M.to!==null){M.q=calm?M.to:Math.min(M.to,M.q+dt*1.25);if(M.q===M.to)M.to=null}
 const vt=Math.min(1728,M.h**3*M.n),gk=M.m?gs(g,{v:Math.cbrt(vt)},dt):gs(g,{s:Math.min(66,520/(2*CX*(M.a+M.b)),165/Math.max(M.a,M.b))},dt),k=[gk,M.m,M.a,M.b,M.q,M.to,M.h,M.n].join();if(k===M.key)return;M.key=k;
 let o=card();const a=M.a,b=M.b,full=M.m&&vt>=1728,can=M.m&&M.h**3*(M.n+1)<=1728;
 if(!M.m){S=g.V.s;const w=n=>2*n*CX*S,gap=40,X=(620-w(a)-w(b)-gap)/2,by=398,done=M.q>=mx;
  [[X+w(a)/2,a,CB],[X+w(a)+gap+w(b)/2,b,CO]].forEach(([x,n,col],i)=>{const O=[x,by-n*S],p=(X,Y,Z)=>iso(O,X,Y,Z),q=Math.min(M.q,n),L=Math.floor(q+1e-6),fr0=q-L,c=col[3];
   if(M.q===0)o+=block(O,n,0,n,col,0);else{ // 下から1段ずつ積む
    const box=(z,e)=>[[p(0,0,0),p(n,0,0)],[p(0,0,0),p(0,n,0)],[p(0,0,0),p(0,0,n)]].map(([u,v])=>ln(u,v,c,2,ds)).join('');
    o+=box();if(L>0)o+=block(O,n,0,L,col,1);if(fr0>0&&L<n){const d=(1-sm(fr0))*.9;o+=`<g opacity="${Math.min(1,fr0*3).toFixed(2)}">${block(O,n,L+d,L+d+1,col,1)}</g>`}
    if(L<n)o+=ln(p(0,n,L),p(0,n,n),c,2,ds)+ln(p(n,0,L),p(n,0,n),c,2,ds)+ln(p(n,n,L),p(n,n,n),c,2,ds)+[[0,0],[n,0],[n,n],[0,n]].map((z,j,T)=>ln(p(...z,n),p(...T[(j+1)%4],n),c,2,ds)).join('')}
   const bl=p(0,n,0),bm=p(n,n,0);o+=tx((bl[0]+bm[0])/2-14,(bl[1]+bm[1])/2+20,n,i?PT.E:BL,24)+tx(x,by+36,M.q>0?L*n*n+'個':'',i?PT.E:BL,26)});
  o+=tx(310,40,M.q>0?`1段ずつ、小さい立方体を積む`:'小さい立方体が、何個ずつ入る？',SB,21)}
 else{const d=g.V.v,r=RR*d/12,y=AX[1]-HH*d/12,pouring=Math.abs(d-Math.cbrt(vt))>.03&&M.n>1,y0=AX[1]-HH*M.h/12,r0=RR*M.h/12;
  const ell=(y,r,f,s,w=3,e='')=>`<ellipse cx="${AX[0]}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r*.2)}" fill="${f}" stroke="${s}" stroke-width="${w}" ${e}/>`;
  // 接して見えるように、ふちの少し手前に接線の足をとる
  const side=(y,r)=>{const b=r*.2,H=AX[1]-y,s=Math.min(.95,b/H),c=Math.sqrt(1-s*s);return[[AX[0]-r*c,y+b*s],[AX[0]+r*c,y+b*s]]},cone=(y,r,f,s,w,e='')=>{const[p,q]=side(y,r);return`<path d="M${f1(p[0])} ${f1(p[1])}L${AX}L${f1(q[0])} ${f1(q[1])}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`};
  o+=ell(TY,RR,'#fff',SB,3)+cone(TY,RR,'#ffffff','none',0,'fill-opacity=".7"');
  if(pouring)o+=ln([AX[0],16],[AX[0],y],'#5db7e0',9);
  o+=cone(y,r,'#8fd0ec','none',0)+ell(y,r,'#b9e3f5','#2b8fc0',3);
  if(M.n>1)for(let i=1;i<M.n;i++){const di=M.h*Math.cbrt(i);if(di<d-.05){const yi=AX[1]-HH*di/12,ri=RR*di/12;o+=`<path d="M${f1(AX[0]-ri)} ${f1(yi)}A${f1(ri)} ${f1(ri*.2)} 0 0 0 ${f1(AX[0]+ri)} ${f1(yi)}" fill="none" stroke="#2b8fc0" stroke-width="2" opacity="${M.n>9?.35:.6}"/>`}}
  o+=cone(TY,RR,'none',SB,4);o+=`<path d="M${AX[0]-RR} ${TY}A${RR} ${RR*.2} 0 0 0 ${AX[0]+RR} ${TY}" fill="none" stroke="${SB}" stroke-width="4"/>`;
  const br=(x,y1,s,c)=>ln([x,y1],[x,AX[1]],c,3)+ln([x-7,y1],[x+7,y1],c,3)+ln([x-7,AX[1]],[x+7,AX[1]],c,3)+tx(x,(y1+AX[1])/2+7,s,c,21);
  o+=br(40,TY,'12cm',SB)+br(98,y,n1(d)+'cm',BC)+ln([98,y],[AX[0]-r,y],BC,2,ds);
  // 右の棒：満杯を1としたときの水の量
  const gx=478,gw=76,gh=HH,f=(d/12)**3;o+=`<rect x="${gx}" y="${TY}" width="${gw}" height="${gh}" rx="8" fill="#fff" stroke="${SB}" stroke-width="3"/><rect x="${gx+2}" y="${f1(AX[1]-gh*f)}" width="${gw-4}" height="${f1(gh*f)}" fill="#8fd0ec"/>`;
  const v0=(M.h/12)**3;if(1/v0<=30)for(let i=1;i*v0<1;i++)o+=ln([gx,AX[1]-gh*i*v0],[gx+(i<=M.n?gw:16),AX[1]-gh*i*v0],i<=M.n?'#2b8fc0':GY,i<=M.n?2.5:2);
  o+=tx(gx+gw/2,TY-16,'満杯',SB,19)+tx(gx+gw/2,430,'水の量',BC,19)+tx(gx+gw/2,AX[1]-gh*f/2+(f<.12?-gh*f/2-12:8),M.n+'回分',BC,20);
  if(M.n===1&&M.h<12)o+=knob([AX[0]+r,y],BC)+`<path d="M${f1(AX[0]+r-4)} ${f1(y-5)}l4 -4l4 4M${f1(AX[0]+r-4)} ${f1(y+5)}l4 4l4 -4" fill="none" stroke="${BC}" stroke-width="2.5" stroke-linecap="round"/>`;else if(M.n===1)o+=knob([AX[0]+r,y],BC);at('sjlhd',[AX[0]+r,y])}
 paint('sjl1',o);showH('sjlhd',M.m&&M.n===1);segOn('sjlm',M.m);$('sjls').hidden=!!M.m;$('sjlh1').hidden=!M.m;$('sjlgb').hidden=false;$('sjlcb').hidden=true;$('sjlc').className='sj3 sjc wide';
 put('sjllead',M.m?'円錐の形の容器に、水を入れます。水面の○を上下に動かして、はじめの深さを決めよう。':'1辺の長さを変えて、小さい立方体が何個ずつ入るか数えよう。');
 $('sjlao').textContent=a;$('sjlbo').textContent=b;$('sjlho').textContent=M.h+'cm';setv('sjla',a);setv('sjlb',b);setv('sjlh',M.h);$('sjlh').disabled=M.n>1;
 $('sjlgo').textContent=M.m?full?'満杯！':can?'同じ量をもう1回':'もう1回分は入らない':'積んで数える';$('sjlgo').disabled=M.m?!can:M.to!==null||M.q>=mx;$('sjlre').disabled=M.m?M.n===1:M.q===0;
 const dn=!M.m&&M.q>=mx,q='？',c3=gcd(M.h**3,1728),dd1=gcd(M.h,12);
 cells('sjlc',M.m?[['深さの比',rat(M.h,12),'sjo'],['水面の面積',rat(M.h**2,144),'sjb'],['1回分：満杯',M.h===12?'1：1':M.n>1||M.h!==6?rat(M.h**3,1728).replace(/(\d+)：(\d+)/,(s,x,y)=>s.length>7?`<span style="font-size:.82em">${s}</span>`:s):q,'sjg',M.n>1||M.h!==6]]:[['相似比',rat(a,b),'sjo'],['表面積の比',dn?rat(a*a,b*b):q,'sjb',dn],['体積比',dn?rat(a**3,b**3):q,'sjg',dn]]);
 const V=1728/M.h**3;
 stk('sjlsay',['右の立方体には、小さい立方体が何個入るかな？ 先に予想しよう。',`1段に ${b}×${b}＝${b*b}個、それが${b}段で <b>${b**3}個</b>です。相似比が <i class="v">a</i>：<i class="v">b</i> のとき、体積比は <b><i class="v">a</i>³：<i class="v">b</i>³</b> になります。`,`${a}³＝${a**3}個 と ${b}³＝${b**3}個 です。相似比が <i class="v">a</i>：<i class="v">b</i> のとき、表面積の比は2乗、体積比は<b>3乗</b>です。`,'深さが半分まで水が入っています。同じ量をあと何回入れると、満杯になるかな？',`水の形と容器は相似で、深さの比は ${rat(M.h,12)} です。体積比は3乗して、<b>${rat(M.h**3,1728)}</b> になります。`,`ぴったり<b>${M.n}回分</b>で満杯になりました。深さの比が ${rat(M.h,12)} だから、体積比は <b>${rat(M.h**3,1728)}</b> です。`,`${M.n}回分が入りました。同じ量を入れても、上に行くほど広いので、<b>水面の上がり方は小さく</b>なっていきます。`,'深さが12cmなので、はじめから満杯です。'],M.m?M.h===12?7:full?5:M.n>1?6:M.h===6?3:4:!dn?0:a===1?1:2)};
const clr=()=>{M.q=0;M.to=null;M.n=1};inp('sjla',v=>{M.a=v;clr()});inp('sjlb',v=>{M.b=v;clr()});inp('sjlh',v=>{M.h=v;M.n=1},g.live('v'));
segs('sjlm',k=>{M.m=k;clr();M.z=0;M.zt=null;M.key=''});inp('sjln',v=>{M.c=v;M.pk=1;M.sn=[1]});inp('sjlz',v=>{M.zt=null;M.z=v/100});segs('sjlpk',k=>{M.pk=k;if(!M.sn.includes(k))M.sn=[...M.sn,k];if(M.z<1)M.zt=1});$('sjlgo').onclick=()=>{if(M.m){if(M.h**3*(M.n+1)<=1728)M.n++}else{M.q=0;M.to=Math.max(M.a,M.b)}};$('sjlre').onclick=clr;
let off=0;dragOn('sjl1','sjlhd',p=>{const d=clamp((AX[1]-p.y+off)/HH*12,2,12);g.hold('v',d);M.h=Math.round(d)},p=>off=p.y-(AX[1]-HH*g.V.v/12),()=>g.free('v'));
animate($('sjl1'),step);
parts.volratio={get:()=>({mode:M.m,cuts:M.c,sa:M.a,sb:M.b,dep:M.h}),start:d=>{if(d){M.m=d.mode;M.a=d.sa;M.b=d.sb;M.h=d.dep;M.c=d.cuts??3}M.pk=1;M.sn=[1];M.z=0;M.zt=null;setv('sjln',M.c,1);setv('sjlz',0,1);clr();g.clear();M.key='';setv('sjla',M.a,1);setv('sjlb',M.b,1);setv('sjlh',M.h,1);step(0)}};
}

/* ---- 12.5 縦・横・奥行きをのばす ---- */
{
// もとの立体は、縦・横・奥行きが1の箱にぴったり入る大きさ。x：横、y：奥行き（手前がマイナス）、z：縦
const M={s:0,m:0,a:1,b:1,c:1,sq:null,yw:28,el:20,key:''},g=glide(),K=['a','b','c'],KC=[RC,BC,GC],NMV=['直方体','円柱','円錐','角錐','球'],HK=['sjvh0','sjvh1','sjvh2'],S=66;
setup('sjv1',...HK);
const cam=()=>{const a=M.yw*RD,b=M.el*RD,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);return{p:(o,x,y,z)=>{const w=x*sa+y*ca;return[o[0]+(x*ca-y*sa)*S,o[1]-(z*cb+w*sb)*S]},f:(x,y,z)=>z*sb-(x*sa+y*ca)*cb}}; // f：手前を向いているほど大きい
const hull=L=>{L=[...L].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=q=>{const o=[];for(const p of q){while(o.length>1&&crs(sub(o[o.length-1],o[o.length-2]),sub(p,o[o.length-2]))<=0)o.pop();o.push(p)}o.pop();return o};return h(L).concat(h([...L].reverse()))};
const ANG=[...Array(73)].map((_,i)=>i*Math.PI/36);
// 曲がった線を、見える所は実線、かくれる所は点線でかく
const curve=(P,see,c,w)=>{let a='',b='';for(let i=1;i<P.length;i++){const s=`M${f1(P[i-1][0])} ${f1(P[i-1][1])}L${f1(P[i][0])} ${f1(P[i][1])}`;if(see(ANG[i]-Math.PI/72))a+=s;else if(i%3)b+=s}return[`<path d="${a}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`,`<path d="${b}" stroke="${c}" stroke-width="2" fill="none" opacity=".55"/>`]};
// 平らな面だけの立体。V：頂点、F：面（外から見た順番はどちらでもよい）
const flatS=(C,o,V,F,col,mid0)=>{const P=V.map(v=>C.p(o,...v)),G=[0,1,2].map(i=>V.reduce((s,v)=>s+v[i],0)/V.length),E={},fr=F.map(q=>{const[a,b,c]=q.map(i=>V[i]),u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-b[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],d=n.reduce((s,x,i)=>s+x*(a[i]-G[i]),0);return C.f(...n)*Math.sign(d)>1e-6});
 F.forEach((q,i)=>q.forEach((a,j)=>{const b=q[(j+1)%q.length],k=Math.min(a,b)+'-'+Math.max(a,b);E[k]=(E[k]||false)||fr[i]}));const line=v=>Object.entries(E).filter(e=>e[1]===v).map(([k])=>{const[a,b]=k.split('-');return ln(P[a],P[b],col[1],v?3.5:2,v?'':'stroke-dasharray="3 7" opacity=".55"')}).join('');
 return line(false)+mid0+F.map((q,i)=>fr[i]?poly(q.map(j=>P[j]),col[0],'none','fill-opacity=".6"',0):'').join('')+line(true)};
const BX=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],boxV=(x0,x1,y0,y1,z0,z1)=>[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
// 立体 s を、縦a・横b・奥行きcでかく。o：底面のまん中
const body=(C,o,s,a,b,c,col,unit)=>{const x=b/2,y=c/2;
 if(s===0){let h=flatS(C,o,boxV(-x,x,-y,y,0,a),BX,col,'');if(unit){const L=(p,q)=>ln(C.p(o,...p),C.p(o,...q),col[1],1.8,'opacity=".8"'),sx=C.f(1,0,0)>0?x:-x,sy=C.f(0,1,0)>0?y:-y; // 見えている3つの面に、もとの大きさの区切りを入れる
   for(let i=1;i<b-.01;i++)h+=L([-x+i,sy,0],[-x+i,sy,a])+L([-x+i,-y,a],[-x+i,y,a]);for(let i=1;i<c-.01;i++)h+=L([sx,-y+i,0],[sx,-y+i,a])+L([-x,-y+i,a],[x,-y+i,a]);for(let i=1;i<a-.01;i++)h+=L([-x,sy,i],[x,sy,i])+L([sx,-y,i],[sx,y,i])}return h}
 if(s===3)return flatS(C,o,[[-x,-y,0],[x,-y,0],[x,y,0],[-x,y,0],[0,0,a]],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],col,'');
 const ring=z=>ANG.map(t=>C.p(o,Math.cos(t)*x,Math.sin(t)*y,z)),fill=H=>poly(H,col[0],col[1],'fill-opacity=".6"',3.5);
 if(s===4){const L=[];for(let i=0;i<=18;i++){const e=(i/18-.5)*Math.PI;ANG.forEach(t=>L.push(C.p(o,Math.cos(t)*Math.cos(e)*x,Math.sin(t)*Math.cos(e)*y,a/2+Math.sin(e)*a/2)))}const[p,q]=curve(ring(a/2),t=>C.f(Math.cos(t)/x,Math.sin(t)/y,0)>0,col[1],2.5);return q+fill(hull(L))+p}
 const B=ring(0),[p,q]=curve(B,t=>C.f(Math.cos(t)/x,Math.sin(t)/y,s===2?1/a:0)>0,col[1],3.5);
 if(s===2)return q+fill(hull([...B,C.p(o,0,0,a)]))+p;
 const T=ring(a);return q+fill(hull([...B,...T]))+poly(T,'#fff',col[1],'fill-opacity=".45"',3.5)+p};
let AX3=null;
const step=dt=>{if(M.sq!==null){M.sq+=dt;const n=M.sq<.5?0:M.sq<1.6?1:M.sq<2.7?2:3;K.forEach((k,i)=>M[k]=i<n?2:1);if(n===3)M.sq=null}
 const gk=gs(g,{a:M.a,b:M.b,c:M.c},dt),k=[gk,M.s,M.m,M.a,M.b,M.c,M.sq===null,M.yw,M.el].join();if(k===M.key)return;M.key=k;
 const{a,b,c}=g.V,C=cam(),dn=(b*Math.abs(Math.sin(M.yw*RD))+c*Math.cos(M.yw*RD))/2*Math.sin(M.el*RD)*S,O=[392,392-dn],Q=[88,392-(Math.abs(Math.sin(M.yw*RD))+Math.cos(M.yw*RD))/2*Math.sin(M.el*RD)*S];
 let o=card()+tx(88,36,'もとの立体',BL,19)+tx(392,36,'のばした立体',PT.E,19)+body(C,Q,M.s,1,1,1,[BF,BL])+tx(88,432,'体積 1',BL,20)+body(C,O,M.s,a,b,c,[OL,OR],true);
 const v=+(M.a*M.b*M.c).toFixed(3),same=M.a===M.b&&M.b===M.c,one=v===1;if(!one)o+=tx(88,150,'体積は',INK,20)+tx(88,196,v+'倍',PT.E,v%1?34:44)+(same?tx(88,226,`（${M.a}³）`,PT.E,20):'');
 // 矢印：横は手前、奥行きは手前に見える側、縦はその反対側
 const d=.24,x=b/2,y=c/2,sx=C.f(1,0,0)>=0?1:-1,far=C.p(O,x*sx,y,0),near=C.p(O,-x*sx,-y,0),V0=[-(x+d)*sx,-y,0];
 AX3=[[V0,[V0[0],V0[1],a]],[[-x,-y-d,0],[x,-y-d,0]],[[(x+d)*sx,-y,0],[(x+d)*sx,y,0]]].map(([p,q])=>[C.p(O,...p),C.p(O,...q)]);
 const N=['縦','横','奥行き'],Vv=[a,b,c];
 AX3.forEach(([p,q],i)=>{const m=lerp2(p,q,.5),l=dist(p,q)||1,u=[(q[0]-p[0])/l,(q[1]-p[1])/l],h=i<2?m:q,e=i===0?[-(sx*(40+(M.a%1?9:0))+(sx<0?14:0)),7]:i===1?[u[1]*Math.sign(u[0]||1)*-26,Math.abs(u[0])*24+9]:[(u[0]<0?-1:1)*30,36];o+=ln(p,q,KC[i],5)+dot(p,KC[i],5)+knob(q,KC[i])+tx(i===2?clamp(h[0]+e[0],0,562):h[0]+e[0],h[1]+e[1],`${N[i]}×${n1(Vv[i])}`,KC[i],18);at(HK[i],q)});
 paint('sjv1',o);segOn('sjvs',M.s);segOn('sjvm',M.m);K.forEach((k,i)=>{$('sjv'+k+'o').textContent=M[k]+'倍';setv('sjv'+k,M[k],M.sq!==null)});
 $('sjvgo').disabled=M.sq!==null;$('sjvre').disabled=M.sq===null&&one;
 put('sjvt',`縦×横×奥行き<b><span class="sjr">${M.a}</span>×<span class="sjb">${M.b}</span>×<span class="sjg">${M.c}</span>＝<span class="sjo">${v}倍</span></b>`);
 stk('sjvsay',['縦だけ2倍にすると、体積は何倍？ 横も、奥行きも2倍なら？ 予想してから動かそう。',M.s===0&&M.a%1+M.b%1+M.c%1===0?`もとの立体の<b>${v}個分</b>になったので、体積は<b>${v}倍</b>です。ほかの形でも試してみよう。`:`のばした分だけ、体積もかけ算で<b>${v}倍</b>になります。${M.s?'どんな形の立体でも同じです。':''}`,M.s===0&&M.a%1===0?`どれも${M.a}倍なので、もとと<b>相似</b>です。もとの立体の<b>${v}個分</b>で、体積は<b>${M.a}³＝${v}倍</b>です。`:`どれも${M.a}倍なので、もとの立体と<b>相似</b>です。だから、体積は<b>${M.a}³＝${v}倍</b>です。`],one?0:same?2:1)};
const set=(k,v)=>{M.sq=null;(M.m?K:[k]).forEach(i=>M[i]=v)},hold=(k,v)=>(M.m?K:[k]).forEach(i=>v===null?g.free(i):g.hold(i,v));
K.forEach((k,i)=>{inp('sjv'+k,v=>set(k,v),v=>hold(k,v));let s=null;
 // ○を、矢印の向きに引っぱる。横と奥行きは両側に広がるので、○の動きの2倍のびる
 dragOn('sjv1',HK[i],p=>{const u=s.u,L=u[0]*u[0]+u[1]*u[1],v=clamp(s.v+((p.x-s.x)*u[0]+(p.y-s.y)*u[1])/L*(i?2:1),1,3);hold(k,v);const w=Math.round(v*2)/2;if(w!==M[k])set(k,w)},p=>{const[a,b]=AX3[i],v=g.V[k],u=[(b[0]-a[0])/v,(b[1]-a[1])/v],l=Math.hypot(...u)||1,m=Math.max(1,22/l);s={x:p.x,y:p.y,v,u:[u[0]*m,u[1]*m]};M.sq=null},()=>hold(k,null))});
segs('sjvs',k=>M.s=k);segs('sjvm',k=>{M.m=k;M.sq=null;if(k){const v=Math.max(M.a,M.b,M.c);K.forEach(i=>M[i]=v)}});
const clr=()=>{M.sq=null;K.forEach(k=>M[k]=1);g.free(...K)};$('sjvre').onclick=clr;$('sjvgo').onclick=()=>{clr();M.m=0;M.sq=0};
// 何もない所をなぞると、見る向きが変わる
{const v=$('sjv1'),pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());let l=null;v.addEventListener('pointerdown',e=>{if(l||e.target.closest('.grab'))return;e.preventDefault();l=pt(e);l.id=e.pointerId;v.setPointerCapture(e.pointerId)});
 v.addEventListener('pointermove',e=>{if(!l||e.pointerId!==l.id)return;const p=pt(e);M.yw=clamp(M.yw-(p.x-l.x)*.4,-60,60);M.el=clamp(M.el+(p.y-l.y)*.35,4,38);l.x=p.x;l.y=p.y});const u=e=>{if(l&&e.pointerId===l.id)l=null};v.addEventListener('pointerup',u);v.addEventListener('pointercancel',u)}
animate($('sjv1'),step);
parts.stretch={get:()=>({shape:M.s,mode:M.m,ka:M.a,kb:M.b,kc:M.c}),start:d=>{if(d){M.s=d.shape;M.m=d.mode;M.a=d.ka;M.b=d.kb;M.c=d.kc}M.sq=null;M.yw=28;M.el=20;g.clear();M.key='';K.forEach(k=>setv('sjv'+k,M[k],1));step(0)}};
}

/* ---- 13. 影で高さを求める ---- */
{
// 影の長さ＝高さ×CO[s]。棒は2m。数字がきれいになる値だけを使う
const CO=[1.25,1,.8,.5],HT=[6,7,5,8],M={m:0,s:1,t:0,d:4,ans:0,key:''},g=glide(),U=36,GY0=392,SX=44,TX=222;setup('sjn1','sjnh2','sjnh1');
const el=c=>Math.atan(1/c)/RD,sunAt=c=>{const a=el(c);return[TX-20-172*Math.cos(a*RD)-10,GY0-140-250*Math.sin(a*RD)*.98]},wall=()=>M.m&&M.d<HT[M.t]*CO[M.s];
const step=dt=>{const gk=gs(g,{c:CO[M.s],h:HT[M.t],d:M.d},dt),k=[gk,M.m,M.s,M.t,M.d,M.ans].join();if(k===M.key)return;M.key=k;
 const c=g.V.c,H=g.V.h,m=M.m,wx=TX+g.V.d*U,GX=TX+H*c*U,W=m&&GX>wx+1,S=[SX,GY0-2*U],S0=[SX,GY0],S1=[SX+2*c*U,GY0],T=[TX,GY0-H*U],T0=[TX,GY0],X=W?[wx,GY0-(H-g.V.d/c)*U]:[GX,GY0],ans=M.ans;
 const c0=CO[M.s],H0=HT[M.t],w=H0-M.d/c0,hit1=m&&w>0,s1=2*c0,s2=H0*c0,sun=sunAt(c),u=[Math.cos(el(c)*RD),Math.sin(el(c)*RD)];
 let o=`<rect width="620" height="450" rx="18" fill="#e6f4fb"/><path d="M0 ${GY0}H620V432a18 18 0 0 1 -18 18H18a18 18 0 0 1 -18 -18Z" fill="#dcecc0"/>`+ln([0,GY0],[620,GY0],'#8aa85a',3);
 if(m)o+=`<rect x="${f1(wx)}" y="${GY0-7.2*U}" width="26" height="${7.2*U}" fill="#d9d3ca" stroke="#8d857a" stroke-width="3"/>`;
 // 光の当たらない所
 const sh='#233b47';o+=poly([S,S0,S1],sh,'none','opacity=".09"')+poly(W?[T,T0,[wx,GY0],X]:[T,T0,X],sh,'none','opacity=".09"');
 // 太陽と光
 const back=(p,l)=>add(p,[-u[0],-u[1]],l);for(const[p,q]of[[S,S1],[T,X]])o+=ln(back(p,64),q,'#f0a800',3,dd);
 for(let i=0;i<8;i++){const a=i*45;o+=ln(pt(sun,28,a),pt(sun,37,a),'#f0a800',4)}o+=`<circle cx="${f1(sun[0])}" cy="${f1(sun[1])}" r="22" fill="#ffd21f" stroke="#f0a800" stroke-width="3"/>`;
 // 木（てっぺんがちょうど H）
 const cr=[[0,.2,.2],[-.13,.4,.2],[.13,.4,.2],[0,.5,.23]],R=H*U;o+=`<path d="M${TX-8} ${GY0}L${TX-4} ${f1(GY0-R*.6)}H${TX+4}L${TX+8} ${GY0}Z" fill="#9a6b3f"/>`+`<path d="M${TX} ${f1(GY0-R)}C${f1(TX+R*.16)} ${f1(GY0-R*.86)} ${f1(TX+R*.2)} ${f1(GY0-R*.55)} ${f1(TX+R*.17)} ${f1(GY0-R*.36)}Q${TX} ${f1(GY0-R*.24)} ${f1(TX-R*.17)} ${f1(GY0-R*.36)}C${f1(TX-R*.2)} ${f1(GY0-R*.55)} ${f1(TX-R*.16)} ${f1(GY0-R*.86)} ${TX} ${f1(GY0-R)}Z" fill="#6fb35a" stroke="#4b8a3c" stroke-width="3" stroke-linejoin="round"/>`;
 // 影
 o+=ln(S0,S1,'#4a5a63',9)+(W?ln(T0,[wx,GY0],'#4a5a63',9)+ln([wx,GY0],X,'#4a5a63',9):ln(T0,X,'#4a5a63',9));
 o+=ln(S0,S,'#c0392b',7);
 if(ans){o+=poly([S,S0,S1],'none',RC,'',4);if(W){const K=[TX,X[1]];o+=poly([T,K,X],'#ffdfbd','none','opacity=".55"')+poly([T,K,X],'none',RC,'',4)+sq(K,T,X,RC,13)}else o+=poly([T,T0,X],'none',RC,'',4)+sq(T0,T,X,RC,13);o+=ang(S1,S,S0,GC,{r:22})+ang(X,T,W?[TX,X[1]]:T0,GC,{r:26})}
 // 長さ
 o+=tx(SX-22,GY0-U+7,'2m',RC,19)+tx((S0[0]+S1[0])/2,GY0+31,n2(s1)+'m',INK,20);
 if(hit1)o+=tx((TX+wx)/2,GY0+31,M.d+'m',INK,20)+tx(wx+(W?56:56),(GY0+X[1])/2+7,n2(w)+'m',INK,20);else o+=tx((TX+TX+s2*U)/2,GY0+31,n2(s2)+'m',INK,20);
 if(ans){const y1=W?X[1]:GY0;o+=W?tx(TX+34,(T[1]+X[1])/2+16,n2(M.d/c0)+'m',RC,21)+tx(TX+34,(GY0+X[1])/2+7,n2(w)+'m',INK,20):tx(TX+34,(T[1]+GY0)/2+30,H0+'m',RC,22)}else o+=tx(TX+2,(T[1]+GY0)/2+14,'？m',RC,26);
 if(ans&&W)o+=ln([TX-62,T[1]],[TX-62,GY0],RC,3)+ln([TX-70,T[1]],[TX-54,T[1]],RC,3)+tx(TX-62,(T[1]+GY0)/2+40,H0+'m',RC,24);
 if(m){const kp=[wx+13,GY0-7.2*U];o+=knob(kp,'#8d857a')+`<path d="M${f1(kp[0]-5)} ${f1(kp[1]-4)}l-4 4l4 4M${f1(kp[0]+5)} ${f1(kp[1]-4)}l4 4l-4 4" fill="none" stroke="#6b645a" stroke-width="2.5" stroke-linecap="round"/>`;at('sjnh2',kp)}
 paint('sjn1',clipc('sjncp',o));at('sjnh1',sun);showH('sjnh2',m);segOn('sjnm',m);$('sjnd1').style.visibility=m?'':'hidden';
 put('sjnlead',m?'木の影のとちゅうに、壁があります。太陽と壁は、指で動かせます。':'高さ2mの棒と、木の影の長さをくらべます。太陽は、指で動かせます。');
 const q='<b class="sjr">？</b>';rows('sjnw',hit1?[['','高さ','影の長さ'],['棒','<b>2m</b>',`<b>${n2(s1)}m</b>`],['木',ans?sp('sjr',H0+'m'):q,`<b>${M.d}m</b>＋壁<b>${n2(w)}m</b>`]]:[['','高さ','影の長さ'],['棒','<b>2m</b>',`<b>${n2(s1)}m</b>`],['木',ans?sp('sjr',H0+'m'):q,`<b>${n2(s2)}m</b>`]]);
 $('sjndo').textContent=M.d+'m';setv('sjns',M.s);setv('sjnd',M.d);$('sjngo').textContent=ans?'答えをかくす':'木の高さを求める';
 const x='<i class="v">x</i>';
 stk('sjnsay',['同じ時刻なら、太陽の光は<b>平行</b>に当たります。棒と木の影から、木の高さを予想しよう。',`2つの直角三角形は、<b>2組の角がそれぞれ等しい</b>ので相似です。2：${x}＝${n2(s1)}：${n2(s2)} だから、${x}＝<b>${H0}m</b> になります。`,'影が、地面と<b>壁</b>に分かれています。壁の影の分は、どう考えればいいかな？',`壁の影の上のはしから、<b>水平な線</b>をひきます。上の三角形で 2：${x}＝${n2(s1)}：${M.d}、${x}＝${n2(M.d/c0)}。壁の影の${n2(w)}mをたして、木は<b>${H0}m</b>です。`,'壁が遠いので、影は<b>地面だけ</b>にできています。壁を木に近づけてみよう。'],m?!hit1&&!ans?4:hit1?ans?3:2:1:ans?1:0)};
let off=[0,0];dragOn('sjn1','sjnh1',p=>{let b=0,z=1e9;const q=sub([p.x,p.y],off);for(let i=0;i<=60;i++){const c=.5+.75*i/60,s=dist(sunAt(c),q);if(s<z){z=s;b=c}}g.hold('c',b);M.s=CO.reduce((a,c,i)=>Math.abs(c-b)<Math.abs(CO[a]-b)?i:a,0)},p=>off=sub([p.x,p.y],sunAt(g.V.c)),()=>g.free('c'));
dragOn('sjn1','sjnh2',p=>{const d=clamp((p.x-off[0]-TX)/U,2,7);g.hold('d',d);M.d=Math.round(d)},p=>off=[p.x-(TX+g.V.d*U),0],()=>g.free('d'));
inp('sjns',v=>M.s=v,v=>{if(v===null)g.free('c');else{const i=clamp(Math.floor(v),0,2);g.hold('c',lerp(CO[i],CO[i+1],v-i))}});inp('sjnd',v=>M.d=v,g.live('d'));
segs('sjnm',k=>{M.m=k;M.ans=0});$('sjngo').onclick=()=>M.ans=M.ans?0:1;$('sjnre').onclick=()=>{M.t=(M.t+1)%HT.length;M.ans=0};
animate($('sjn1'),step);
parts.shadow={get:()=>({mode:M.m,sun:M.s,tree:M.t,dw:M.d}),start:d=>{if(d){M.m=d.mode;M.s=d.sun;M.t=d.tree;M.d=d.dw}M.ans=0;g.clear();M.key='';setv('sjns',M.s,1);setv('sjnd',M.d,1);step(0)}};
}
/* ---- 14. 折った図形と相似 ---- */
{
// 1辺15cmの正三角形。BD＝t のとき、AP＝PD＝(15²−15t＋t²)/(30−t)、AQ＝QD＝(15²−15t＋t²)/(15＋t)。長さがきれいになる t だけを使う
const TV=[3,5,7.5,10,12],M={i:1,f:0,to:null,st:0,q:0,qt:null,key:''},g=glide(),U=23,Y=376,H=15*U*Math.sin(60*RD),K=.62,PCL=[RC,GC,BC];setup('sjq1','sjqh');
const len=t=>{const n=225-15*t+t*t,ap=n/(30-t),aq=n/(15+t);return{bp:15-ap,pd:ap,bd:t,cd:15-t,cq:15-aq,dq:aq}};
const step=dt=>{run(M,'f','to',130,dt);run(M,'q','qt',.9,dt);const gk=gs(g,{t:TV[M.i],x:M.st===2?26:138},dt),k=[gk,M.i,M.f,M.to,M.st,M.q,M.qt].join();if(k===M.key)return;M.key=k;if(M.to!==null||M.f===0||M.f===180)setv('sjqf',M.f,M.to!==null);
 const x=g.V.x,L=len(g.V.t),E=len(TV[M.i]),B=[x,Y],C=[x+15*U,Y],A=[x+7.5*U,Y-H],D=[x+L.bd*U,Y],P=pt(B,L.bp*U,60),Q=pt(C,L.cq*U,120),w=dist(P,Q),u=[(Q[0]-P[0])/w,(Q[1]-P[1])/w],f=M.f,A1=foldU(A,P,u,f),done=f===180,st=M.st;
 let o=card();
 if(f>0)o+=poly([A,P,Q],'none',GY,dd,2.5);
 o+=poly([P,B,C,Q],BF,BL)+(f===0?poly([A,P,Q],BF,BL)+ln(P,Q,GY,3,dd):'');
 if(f>0&&!done)o+=`<path d="${pd([P,Q,add(A1,[8*Math.sin(f*RD),10*Math.sin(f*RD)])])}" fill="#233b47" opacity=".12"/>`;
 if(f>0)o+=poly([A1,P,Q],f>90?OL:BF,f>90?OR:BL,done?'fill-opacity=".9"':'');
 const T=[[[B,P,D],['B','P','D'],[E.bp,E.pd,E.bd]],[[C,D,Q],['C','D','Q'],[E.cd,E.dq,E.cq]]],sd=[[0,1,0],[1,2,2],[0,2,1]]; // 辺：赤（BPとCD）、青（PDとDQ）、緑（BDとCQ）
 const three=(Z,z=6)=>sd.map(([i,j,c])=>ln(Z[i],Z[j],PCL[c],z)).join('');
 if(st>0)T.forEach(([Z])=>o+=poly(Z,'#fff','none','fill-opacity=".55"')+three(Z));
 const mk=(Z,r=1)=>ang(Z[0],Z[1],Z[2],GC,{r:26*r,s:r===1?'60°':'',z:17})+ang(Z[1],Z[0],Z[2],RC,{r:26*r})+ang(Z[2],Z[0],Z[1],PC,{r:26*r,n:2});
 if(st>0){T.forEach(([Z])=>o+=mk(Z));o+=ang(D,P,Q,GC,{r:44,s:'60°',z:17})}
 else if(done)o+=ang(D,P,Q,GC,{r:44,s:'60°',z:17});else if(f<1)o+=ang(A,P,Q,GC,{r:40,s:'60°',z:17});
 if(done&&st===0)o+=tick(A,P,1,INK)+tick(P,D,1,INK)+tick(A,Q,2,INK)+tick(Q,D,2,INK);
 o+=tx(B[0]-14,Y+28,'B',PT.B,23)+tx(C[0]+14,Y+28,'C',PT.C,23)+nm(P,C,'P',PT.E,24)+nm(Q,B,'Q',PT.F,24)+dot(P,PT.E,6)+dot(Q,PT.F,6);
 if(f<90)o+=tx(A1[0],A1[1]-14,'A',PT.A,24);else if(!done)o+=tx(A1[0],A1[1]-16,'A',PT.A,24);else o+=tx(A[0],A[1]-14,'A',GY,22);
 o+=tx(D[0],Y+38,'D',PC,23)+knob(D,PC);
 // 2つの三角形を取り出し、向きと大きさをそろえて並べる
 if(st===2){const q=sm(M.q);T.forEach(([Z,N,l],i)=>{const o1=i?[424,392]:[424,176],th=i?-120*q:0,s=lerp(1,K,q),c=lerp2(Z[0],o1,q),W=Z.map(p=>{const z=rot(p,Z[0],th);return add(c,sub(z,Z[0]),s)});
   o+=poly(W,i?YF:OL,'none')+three(W,5);if(M.q===1){o+=mk(W,.75);const G=cen(W);sd.forEach(([a,b],j)=>o+=lab(W[a],W[b],G,n2(l[j]),PCL[sd[j][2]],17,.5,18));W.forEach((p,j)=>o+=j===0?tx(p[0]-10,p[1]+20,N[j],PT[N[j]]||INK,20):j===1?tx(p[0],p[1]-12,N[j],N[j]==='P'?PT.E:PC,20):tx(p[0]+15,p[1]+18,N[j],N[j]==='Q'?PT.F:PC,20))}})}
 paint('sjq1',o);at('sjqh',D);
 const rt=rat(E.pd*100,E.dq*100),z=done;rows('sjqw',[['','赤','緑','青'],['△BPD',...(z?[sp('sjr','BP '+n2(E.bp)),sp('sjg','BD '+n2(E.bd)),sp('sjb','PD '+n2(E.pd))]:[1,2,3].map(()=>sp('sjn','？')))],['△CDQ',...(z?[sp('sjr','CD '+n2(E.cd)),sp('sjg','CQ '+n2(E.cq)),sp('sjb','DQ '+n2(E.dq))]:[1,2,3].map(()=>sp('sjn','？')))],['比',...[1,2,3].map(()=>z&&st===2?sp('',rt):sp('sjn','？'))]]);
 $('sjqto').textContent=n2(TV[M.i])+'cm';setv('sjqt',M.i);
 $('sjqgo').textContent=!done?'AをDに重ねて折る':['次へ：等しい角を探す','次へ：取り出す','できあがり'][st];$('sjqgo').disabled=M.to!==null||M.qt!==null||done&&st===2;$('sjqbk').disabled=M.to!==null||M.qt!==null||f===0;$('sjqbk').textContent=st===0?'開く':'1つもどす';
 stk('sjqsay',['1辺15cmの正三角形の紙です。辺BCの上の点Dに、頂点Aが重なるように折ります。Dの場所は、指で変えられます。','折って重なる所は同じ大きさなので、∠PDQ＝∠A＝<b>60°</b>、AP＝PD、AQ＝QD です。両わきの2つの三角形は、どんな関係かな？','△BPDでは、赤＋紫＝180°−60°＝<b>120°</b>。点Dのまわりでも、赤＋紫＝180°−60°＝<b>120°</b>。だから、赤の角どうしが等しくなります。',`<b>2組の角がそれぞれ等しい</b>ので、△BPD∽△CDQ です。相似比は <b>${rt}</b>。Dをどこに動かしても、いつも相似です。`],!done?0:st+1)};
const fv=v=>{const i=clamp(Math.floor(v),0,3);return lerp(TV[i],TV[i+1],v-i)};
inp('sjqt',v=>M.i=v,v=>v===null?g.free('t'):g.hold('t',fv(v)));
inp('sjqf',v=>{M.to=null;M.f=v;if(v<180){M.st=0;M.q=0;M.qt=null}});
let off=0;dragOn('sjq1','sjqh',p=>{const t=clamp((p.x-off-g.V.x)/U,3,12);g.hold('t',t);M.i=TV.reduce((a,v,i)=>Math.abs(v-t)<Math.abs(TV[a]-t)?i:a,0)},p=>off=p.x-(g.V.x+g.V.t*U),()=>g.free('t'));
$('sjqgo').onclick=()=>{if(M.f<180)M.to=180;else if(M.st<2){M.st++;if(M.st===2){M.q=0;M.qt=1}}};$('sjqbk').onclick=()=>{if(M.st){M.st--;M.q=0}else M.to=0};
animate($('sjq1'),step);
parts.foldtri={get:()=>({di:M.i}),start:d=>{if(d)M.i=d.di;M.f=0;M.to=null;M.st=0;M.q=0;M.qt=null;g.clear();M.key='';setv('sjqt',M.i,1);setv('sjqf',0,1);step(0)}};
}
}
