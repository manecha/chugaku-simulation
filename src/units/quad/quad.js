// 数学：三角形と四角形（中2）
{
// 点Aは赤、点Bは青、点Cは緑、点Dは紫、点Eはオレンジ。もとの図形は水色、動かした図形はオレンジ
const RC='#cf2438',BC='#1f6fd0',GC='#1f8a4c',PC='#7433c9',OR='#e0782a',GY='#8a9aa3',SB='#55697a',OL='#ffdfbd',BL='#2b7da3',BF='#c9e9f8',YF='#fff0b8',YL='#c99a1a',f1=v=>v.toFixed(1),RD=Math.PI/180;
const PT={A:RC,B:BC,C:GC,D:PC,E:'#c85a00',F:'#0f7f8c'};
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(p,q,c,w=3.5,e='')=>`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="3 8"',dd='stroke-dasharray="10 8"';
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,p)=>{$(h).setAttribute('cx',f1(p[0]));$(h).setAttribute('cy',f1(p[1]))},showH=(h,v)=>$(h).style.display=v?'':'none';
const dot=(p,c,r=6)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`,knob=(p,c)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="12" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const pd=P=>'M'+P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',poly=(P,f,s,e='',w=3.5)=>`<path d="${pd(P)}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
const add=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k],sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],lerp2=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),mid=(p,q)=>lerp2(p,q,.5),cen=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],crs=(a,b)=>a[0]*b[1]-a[1]*b[0],area=P=>Math.abs(P.reduce((s,p,i)=>s+crs(p,P[(i+1)%P.length]),0))/2;
// 向き（度、反時計回り）と、近いほうへ回る差
const dir=(o,p)=>Math.atan2(o[1]-p[1],p[0]-o[0])/RD,w18=a=>((a%360)+540)%360-180,pt=(o,r,a)=>[o[0]+r*Math.cos(a*RD),o[1]-r*Math.sin(a*RD)],angv=(o,p,q)=>Math.abs(w18(dir(o,q)-dir(o,p)));
const rot=(p,o,a)=>{const c=Math.cos(a*RD),s=Math.sin(a*RD),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c+y*s,o[1]-x*s+y*c]}; // 反時計回りに a 度
// 点 p を、点 o を通るたての線で折る。a＝折った角（度）。持ち上がった分だけ大きく見せる
const foldX=(p,o,a)=>{const n=p[0]-o[0],l=p[1]-o[1],k=1+Math.abs(n)*Math.sin(a*RD)/800;return[o[0]+n*Math.cos(a*RD)*k,o[1]+l*k]};
// 点 p を、点 o を通り向き u（長さ1）の直線で折る。a＝折った角（度）
const foldU=(p,o,u,a)=>{const d=sub(p,o),l=d[0]*u[0]+d[1]*u[1],n=d[0]*-u[1]+d[1]*u[0],k=1+Math.abs(n)*Math.sin(a*RD)/900,N=n*Math.cos(a*RD)*k;return[o[0]+l*u[0]-N*u[1],o[1]+l*u[1]+N*u[0]]};
// 図形を、点 o を通り向き u の直線で切って、sg の側だけ残す
const cutU=(P,o,u,sg)=>{const v=p=>sg*crs(u,sub(p,o)),R=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=v(p),b=v(q);if(a>=-1e-6)R.push(p);if(a*b<-1e-6)R.push(lerp2(p,q,a/(a-b)))});return R};
// 0°か180°まで、ひとりでに折れる（折り終わったら to を null にする）
const turnTo=(M,k,t,sp,dt)=>{if(M[t]===null)return;M[k]=calm?M[t]:M[t]>M[k]?Math.min(M[t],M[k]+dt*sp):Math.max(M[t],M[k]-dt*sp);if(M[k]===M[t])M[t]=null};
// 点の名前を、中心 g から見て外側に置く
const nm=(p,g,s,c,d=23)=>{const r=dist(p,g)||1;return tx(p[0]+(p[0]-g[0])/r*d,p[1]+(p[1]-g[1])/r*d+8,s,c,22)};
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
const arrow=(p,q,c,w=5)=>{const d=dist(p,q);if(d<6)return'';const u=(q[0]-p[0])/d,v=(q[1]-p[1])/d,h=Math.min(18,d*.6),b=h*.5,x=q[0]-u*h,y=q[1]-v*h;return ln(p,[x,y],c,w)+`<path d="M${f1(q[0])} ${f1(q[1])}L${f1(x-v*b)} ${f1(y+u*b)}L${f1(x+v*b)} ${f1(y-u*b)}Z" fill="${c}"/>`};
// 直線 pq を、図のはしまでのばす
const full=(p,q)=>{const u=sub(q,p),d=dist(p,q)||1,k=900/d;return[add(p,u,-k),add(p,u,k)]};
const clipc=(id,h)=>`<defs><clipPath id="${id}"><rect width="620" height="450" rx="18"/></clipPath></defs><g clip-path="url(#${id})">${h}</g>`;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="qdst">${L.map((t,i)=>`<span${i===k?'':' class="qdh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// L：[名前, 値, 色のクラス, 目立たせるか]
const cells=(id,L)=>put(id,L.map(([a,b,c,o])=>`<div${o?' class="qdon"':''}>${a}<b class="${c||''}">${b}</b></div>`).join(''));
const rows=(id,L)=>put(id,L.map(([a,b,c])=>`<p><span class="${c||''}">${a}</span><span>${b}</span></p>`).join(''));
const cm=v=>v.toFixed(1)+'<small>cm</small>',sm=q=>q*q*(3-2*q),av='<i class="v">a</i>';
const segs=(id,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)fn(+(b.dataset.k??b.dataset.i))},segOn=(id,v)=>[...$(id).querySelectorAll('button')].forEach(b=>press(b,+(b.dataset.k??b.dataset.i)===v));
const paint=(id,h)=>$(id).firstChild.innerHTML=h,setup=(id,...h)=>$(id).innerHTML='<g></g>'+h.map(k=>hit(k)).join('');

/* ---- 1. 二等辺三角形の性質 ---- */
{
const M={t:50,f:0,to:null,seen:false,key:''},g=glide(),L=300,X=310,Y=374;setup('qda1','qdah3','qdah2','qdah1');
const step=dt=>{if(M.to!==null){const d=dt*120;M.f=calm?M.to:M.to>M.f?Math.min(M.to,M.f+d):Math.max(M.to,M.f-d);if(M.f===M.to)M.to=null;setv('qdaf',M.f,1)}if(M.f>=179.5)M.seen=true;
 const gk=g.step({t:M.t},dt),k=[gk,M.t,M.f,M.to,M.seen].join();if(k===M.key)return;M.key=k;
 const t=g.V.t/2*RD,h=L*Math.cos(t),w=L*Math.sin(t),A=[X,Y-h],D=[X,Y],B=[X-w,Y],C=[X+w,Y],f=M.f,G=[X,Y-h/3],bs=(180-M.t)/2,done=f>=179.5,flat=f<.5;
 let o=card();
 if(flat)o+=poly([A,B,C],BF,BL);
 else{o+=poly([A,D,C],'#fff',GY,dd,2.5)+poly([A,B,D],BF,BL);const C2=foldX(C,D,f),A2=foldX(A,D,f);
  if(!done)o+=`<path d="${pd([A,D,[X+w*Math.cos(f*RD)+8*Math.sin(f*RD),Y+12*Math.sin(f*RD)]])}" fill="#233b47" opacity=".14"/>`;
  o+=poly([A2,D,C2],f>90?OL:BF,f>90?OR:BL,'fill-opacity=".9"')}
 o+=tick(A,B,1,INK,.42);if(flat)o+=tick(A,C,1,INK,.42);
 if(!flat||M.seen)o+=ln([X,Y-h-(flat?0:18)],[X,Y+(flat?0:18)],INK,3.5,dd);
 if(M.seen&&(flat||done)){o+=ang(B,D,A,BC,{r:40,s:bs+'°'});if(flat)o+=ang(C,D,A,BC,{r:40,s:bs+'°'});
  o+=ang(A,B,D,GC,{r:46,n:2,s:flat&&M.t<40?'':M.t/2+'°',z:17})+(flat?ang(A,D,C,GC,{r:46,n:2,s:M.t<40?'':M.t/2+'°',z:17})+sq(D,C,A,INK,16)+tick(B,D,2,RC)+tick(D,C,2,RC):sq(D,B,A,INK,16)+tick(B,D,2,RC))}
 else if(flat)o+=ang(A,B,C,GC,{r:40,s:M.t+'°'});
 o+=tx(A[0]+30,A[1]-8,'A',PT.A,24)+tx(done?Math.max(B[0]-22,42):B[0]-22,B[1]+22,done?'BとC':'B',done?INK:PT.B,24)+(flat?tx(C[0]+22,C[1]+22,'C',PT.C,24):'')+(!flat||M.seen?tx(X,Y+(flat?28:44),'D',PT.D,22):'');
 o+=knob(A,RC);if(flat)o+=knob(B,BC)+knob(C,GC);
 paint('qda1',o);at('qdah1',A);at('qdah2',B);at('qdah3',C);showH('qdah2',flat);showH('qdah3',flat);
 $('qdago').textContent=f>90&&M.to===null||M.to===0?'開いて、くわしく見る':'まん中の線で折る';$('qdago').disabled=M.to!==null;$('qdato').textContent=M.t+'°';$('qdafo').textContent=Math.round(f)+'°';setv('qdat',M.t);
 const q='<b>？</b>';rows('qdaw',[['底角',M.seen?`(180°−${M.t}°)÷2＝&nbsp;<b class="qdb">${bs}°</b>`:q,'qdb'],['頂角',M.seen?`ADで<b class="qdg">&nbsp;${M.t/2}°&nbsp;</b>ずつに分かれる`:q,'qdg'],['底辺',M.seen?'BD＝CD、AD⊥BC':q,'qdr']]);
 stk('qdasay',['<b>AB＝AC</b>の二等辺三角形です。まん中の線で折ると、BとCはどうなるか予想してみよう。','<b>ぴったり重なりました。</b>だから、∠Bと∠C、BDとCDは等しいといえます。','<b>底角は等しい</b>。頂角の二等分線ADは、<b>底辺を垂直に2等分</b>します。頂角を変えても、いつも同じです。'],done?1:M.seen?2:0)};
const go=()=>{M.to=null},lift=()=>g.free('t'),turn=t=>{t=clamp(t,20,120);g.hold('t',t);M.t=Math.round(t/10)*10};
inp('qdat',v=>M.t=v,g.live('t'));inp('qdaf',v=>{go();M.f=v});$('qdago').onclick=()=>M.to=M.f>90?0:180;
dragOn('qda1','qdah1',p=>turn(2*Math.acos(clamp((Y-p.y)/L,0,1))/RD),go,lift);for(const h of['qdah2','qdah3'])dragOn('qda1',h,p=>turn(2*Math.asin(clamp(Math.abs(p.x-X)/L,0,1))/RD),go,lift);
animate($('qda1'),step);
parts.isofold={get:()=>({top:M.t}),start:d=>{if(d)M.t=d.top;g.clear();go();M.f=0;M.seen=false;M.key='';setv('qdat',M.t,1);setv('qdaf',0,1);step(0)}};
}

/* ---- 2. 二等辺三角形になる条件 ---- */
{
const M={b:45,c:65,got:[0,0,0,0],f:0,to:null,key:''},g=glide(),B=[200,378],C=[420,378],U=220/6,cot=a=>1/Math.tan(a*RD),NMS=['∠B＝∠C','∠A＝∠B','∠A＝∠C','正三角形'];setup('qdb1','qdbh');
const top=(b,c)=>{const h=220/(cot(b)+cot(c));return[B[0]+h*cot(b),B[1]-h]},okk=(b,c)=>{if(b<20||c<20||b>120||c>120||b+c>160)return false;const p=top(b,c);return p[1]>=48&&p[0]>=36&&p[0]<=584};
const flat=()=>{M.f=0;M.to=null},fix=(b,c,keepB)=>{flat();while(!okk(b,c)&&(keepB?c:b)>20)keepB?c-=5:b-=5;while(!okk(b,c)&&(keepB?b:c)>20)keepB?b-=5:c-=5;M.b=b;M.c=c};
const step=dt=>{turnTo(M,'f','to',130,dt);const gk=g.step({b:M.b,c:M.c},dt),a=180-M.b-M.c,b=M.b,c=M.c,e=[b===c,a===b,a===c,a===60&&b===60];
 if(!('b'in g.R)&&!('c'in g.R)&&Math.abs(g.V.b-b)+Math.abs(g.V.c-c)<1.2)if(e[3])M.got[3]=1;else for(let i=0;i<3;i++)if(e[i])M.got[i]=1;
 const k=[gk,b,c,M.got,M.f,M.to].join();if(k===M.key)return;M.key=k;
 const A=top(g.V.b,g.V.c),G=cen([A,B,C]),any=e[0]||e[1]||e[2],eq=e[3],ca=e[1]||e[2],cb=e[0]||e[1],cc=e[0]||e[2],AC=GC,NC=SB,co=v=>v?AC:NC;
 // 等しい角の向かいの辺が等しい
 const sA=e[1]||e[2],sB=e[0]||e[1],sC=e[0]||e[2],sc=v=>v?AC:BL;
 let o=card()+poly([A,B,C],eq?'#fff0b8':any?'#dff3e4':BF,BL,'',3);
 o+=ln(B,C,sc(sA),sA?7:4)+ln(A,C,sc(sB),sB?7:4)+ln(A,B,sc(sC),sC?7:4);
 if(sA)o+=tick(B,C,1,INK);if(sB)o+=tick(A,C,1,INK);if(sC)o+=tick(A,B,1,INK);
 o+=ang(A,B,C,co(ca),{r:32,s:a+'°'})+ang(B,C,A,co(cb),{r:32,s:b+'°'})+ang(C,B,A,co(cc),{r:32,s:c+'°'});
 // 折って確かめる：底辺のまん中の垂線で折る
 const fo=M.f>.5,done=M.f>=179.5,bp=e[1]&&!eq?[B,A,'B','A']:e[2]&&!eq?[C,A,'C','A']:[B,C,'B','C'],[p,q2]=bp;
 if(fo){const m=mid(p,q2),d=dist(p,q2),u=[-(q2[1]-p[1])/d,(q2[0]-p[0])/d],sg=crs(u,sub(q2,m))>0?1:-1,T=[A,B,C],H=cutU(T,m,u,sg).map(v=>foldU(v,m,u,M.f)),K=cutU(T,m,u,-sg);
  o=card()+poly(T,'none',GY,dd,2.5)+poly(K,BF,BL,'',4)+poly(H,M.f>90?OL:BF,M.f>90?OR:BL,'fill-opacity=".85"',4)+ln(add(m,u,-26),add(m,u,26),INK,3,dd)+ln(add(m,u,-9),add(m,u,9),INK,4);
  if(done){const nx=T.find(v=>v!==p&&v!==q2);o+=ang(p,q2,nx,any?GC:BC,{r:44,s:any?(p===B?b:c)+'°':''})}}
 o+=nm(A,G,'A',PT.A,32)+tx(B[0]-22,B[1]+20,'B',PT.B,24)+tx(C[0]+22,C[1]+20,'C',PT.C,24)+dot(B,BC,7)+dot(C,GC,7)+knob(A,RC);
 o+=tx(310,432,done?any?'ぴったり重なった！':'重ならない':fo?'':eq?'正三角形':any?'二等辺三角形':'',done&&!any?SB:eq?'#a87400':GC,26);
 paint('qdb1',o);at('qdbh',A);
 const P=top(b,c),ab=dist(P,B)/U,ac=dist(P,C)/U;cells('qdbang',[['∠A',a+'°',ca?'qdg':'',ca],['∠B',b+'°',cb?'qdg':'',cb],['∠C',c+'°',cc?'qdg':'',cc]]);cells('qdblen',[['BC',cm(6),sA?'qdg':'',sA],['CA',cm(ac),sB?'qdg':'',sB],['AB',cm(ab),sC?'qdg':'',sC]]);
 $('qdbbo').textContent=b+'°';$('qdbco').textContent=c+'°';setv('qdbb',b);setv('qdbc',c);cells('qdbf',NMS.map((s,i)=>[s,M.got[i]?'○':'−',M.got[i]?'qdg':'qdn',M.got[i]]));
 $('qdbgo').textContent=M.f>90&&M.to===null||M.to===0?'開く':`${bp[2]}が${bp[3]}に重なるように折ってみる`;$('qdbgo').disabled=M.to!==null;const all=M.got.every(Boolean),T=(p,q,r,s)=>`${p}＝${q}になると、向かい合う辺も<b>${r}＝${s}</b>になりました。`;
 stk('qdbsay',['角を2つ選んで、大きさをそろえてみよう。角がそろうと、辺の長さはどうなるかな？',T('∠B','∠C','CA','AB'),T('∠A','∠B','BC','CA'),T('∠A','∠C','BC','AB'),'3つの角が全部60°になると、3つの辺も等しくなります。<b>正三角形</b>は、二等辺三角形の特別な形です。','全部見つけました！ <b>2つの角が等しい三角形は、二等辺三角形</b>です。','<b>角の大きさが等しい</b>ので、折ると辺の向きがぴったり重なります。だから、辺の長さも等しくなります。','角の大きさがちがうので、折っても<b>辺が重なりません</b>。角をそろえてから、もう一度折ってみよう。'],done?any?6:7:eq&&!all?4:all?5:e[0]?1:e[1]?2:e[2]?3:0)};
inp('qdbb',v=>fix(v,M.c,true),g.live('b'));inp('qdbc',v=>fix(M.b,v,false),g.live('c'));
let off=[0,0];dragOn('qdb1','qdbh',p=>{const x=clamp(p.x-off[0],36,584),y=clamp(p.y-off[1],48,334),b=dir(B,[x,y]),c=180-dir(C,[x,y]);if(b<20||c<20||b>120||c>120)return;g.hold('b',b);g.hold('c',c);const rb=Math.round(b/5)*5,rc=Math.round(c/5)*5;if(okk(rb,rc)){M.b=rb;M.c=rc}},p=>{flat();const A=top(g.V.b,g.V.c);off=[p.x-A[0],p.y-A[1]]},()=>g.free('b','c'));
$('qdbgo').onclick=()=>M.to=M.f>90?0:180;
animate($('qdb1'),step);
parts.isocond={get:()=>({bb:M.b,cc:M.c}),start:d=>{if(d){M.b=d.bb;M.c=d.cc}g.clear();flat();M.got=[0,0,0,0];M.key='';setv('qdbb',M.b,1);setv('qdbc',M.c,1);step(0)}};
}

/* ---- 3. 二等辺三角形をつなぐ ---- */
{
// P[0]=A。P[k] は、奇数なら上の辺、偶数なら下の辺の上。AP[k] の長さは L·sin(ka)/sin(a)
const M={a:20,n:1,q:1,key:''},g=glide(),L=160,A=[40,352],K=[RC,BC,GC,OR],KN=['A','B','C','D','E'],KC=['qdr','qdb','qdg','qdo'];setup('qdc1','qdch');
const can=(n,a)=>n<4&&n*a<90;
const step=dt=>{if(M.q<1)M.q=calm?1:Math.min(1,M.q+dt/1.1);const gk=g.step({a:M.a},dt),k=[gk,M.a,M.n,M.q].join();if(k===M.key)return;M.key=k;
 const a=g.V.a,P=[A];for(let i=1;i<=5;i++)P.push(pt(A,L*Math.sin(i*a*RD)/Math.sin(a*RD),i%2?a:0));
 const R=Math.min(555,318/Math.sin(a*RD)),E=pt(A,R,a),out=i=>i%2?E:[600,352],n=M.q<1?M.n-1:M.n;
 let o=card()+ln(A,[606,352],INK,4)+ln(A,E,INK,4);
 for(let j=1;j<n;j++)o+=poly([P[j-1],P[j],P[j+1]],[BF,'#dceafc','#dff3e4'][j-1],'none','opacity=".75"');
 o+=ln(A,[606,352],INK,4)+ln(A,E,INK,4);
 // 棒（長さはどれも同じ）
 const rod=(p,q)=>ln(p,q,'#a8732f',11)+ln(p,q,'#f2c179',6);
 for(let j=1;j<=n;j++)o+=rod(P[j-1],P[j]);
 if(M.q<1&&M.n>1){const c=P[n],a0=dir(c,P[n-1]),d=w18(dir(c,P[n+1])-a0),z=sm(M.q);o+=arc(c,L,a0,a0+d*z,GY,2.5,ds)+rod(c,pt(c,L,a0+d*z))}
 // 2つの底角が近いときは、数字が重ならないように、片方を外側に書く
 for(let j=1;j<=n;j++){const w=j<n?dist(P[j-1],P[j+1]):999;o+=ang(P[j-1],P[j],out(j-1),K[j-1],{r:Math.min(j===1?44:30,w*.45),s:w<96?'':j*M.a+'°',z:18})}
 for(let j=1;j<n;j++){const w=dist(P[j-1],P[j+1]),q=P[j+1];o+=ang(q,P[j],P[j-1],K[j-1],{r:Math.min(36,w*.45),s:w<120?'':j*M.a+'°',z:18});if(w<120)o+=tx(q[0]+38,q[1]+(j%2?-14:14),j*M.a+'°',K[j-1],18)}
 for(let i=0;i<=n;i++)o+=dot(P[i],PT[KN[i]],7)+tx(P[i][0]-(i%2?8:i?0:14),P[i][1]+(i%2?-18:32),KN[i],PT[KN[i]],23);
 o+=knob(E,INK);paint('qdc1',o);at('qdch',E);
 const t=M.a,W=['∠A','Bの外角','Cの外角','Dの外角'];rows('qdcw',W.map((s,i)=>[s,i>=n?'':i===0?`${av}＝&nbsp;<b class="qdr">${t}°</b>`:`${av}＋${i>1?i:''}${av}＝${i+1}${av}＝&nbsp;<b class="${KC[i]}">${(i+1)*t}°</b>`,KC[i]]));
 $('qdcao').textContent=t+'°';setv('qdca',t);const c=can(M.n,t);$('qdcgo').disabled=M.q<1||!c;$('qdcbk').disabled=M.q<1||M.n<2;
 const sp=t===36&&n===3;
 stk('qdcsay',['∠Aの辺の上に、棒ABを置きました。同じ長さの棒BCを、下の辺にとどくように足してみよう。',
  'BA＝BCなので、△BACの<b>底角</b>は等しく、∠Cも'+av+'。Bの外角は、となり合わない2つの内角の和で、'+av+'＋'+av+'＝<b>2'+av+'</b>です。',
  'CB＝CDなので、∠Dも2'+av+'。△ACDで見ると、Cの外角は'+av+'＋2'+av+'＝<b>3'+av+'</b>です。',
  'DC＝DEなので、∠Eも3'+av+'。△ADEで見ると、Dの外角は'+av+'＋3'+av+'＝<b>4'+av+'</b>です。',
  '∠A＝36°のときは、∠ACDと∠ADCがどちらも72°になるので、<b>△ACDも二等辺三角形</b>になります。角度の問題でよく見る形です。',
  `次の棒は、はしの角が${M.n}${av}＝${M.n*t}°の二等辺三角形になります。底角は<b>90°より小さい</b>ので、もう入りません。`],sp?4:!c&&M.n<4&&M.q>=1?5:n-1)};
const setA=v=>{M.a=v;while(M.n>1&&(M.n-1)*v>=90)M.n--;M.q=1};
inp('qdca',setA,g.live('a'));$('qdcgo').onclick=()=>{if(can(M.n,M.a)){M.n++;M.q=0}};$('qdcbk').onclick=()=>{if(M.n>1){M.n--;M.q=1}};
dragOn('qdc1','qdch',p=>{const v=clamp(dir(A,[p.x,p.y]),15,40);g.hold('a',v);setA(Math.round(v))},null,()=>g.free('a'));
animate($('qdc1'),step);
parts.isochain={get:()=>({deg:M.a,rods:M.n}),start:d=>{if(d){M.a=d.deg;M.n=d.rods}g.clear();M.q=1;M.key='';setv('qdca',M.a,1);step(0)}};
}

/* ---- 4. 正三角形を2つ並べる ---- */
{
const M={c:12,r:0,to:null,s:0,seen:false,key:''},g=glide(),A=[50,382],B=[570,382],U=26;setup('qdd1','qddh');
const step=dt=>{if(M.to!==null){const d=dt*38;M.r=calm?M.to:M.to>M.r?Math.min(M.to,M.r+d):Math.max(M.to,M.r-d);if(M.r===M.to)M.to=null;setv('qddr',M.r,1)}if(M.r>=59.5)M.seen=true;
 const gk=g.step({c:M.c},dt),k=[gk,M.c,M.r,M.s,M.to,M.seen].join();if(k===M.key)return;M.key=k;
 const C=[A[0]+g.V.c*U,382],D=rot(A,C,-60),E=rot(B,C,60),r=M.r,done=r>=59.5,flat=r<.5,s=M.s,T1=[A,C,E].map(p=>rot(p,C,-r));
 let o=card()+poly([A,C,D],'#fff',GY,'',3)+poly([C,B,E],'#fff',GY,'',3);
 o+=poly([D,C,B],BF,BL,'fill-opacity=".75"',4);
 if(!flat&&!done)o+=poly([A,C,E],'none',OR,dd,2.5);
 o+=poly(T1,OL,OR,`fill-opacity="${done?.55:.7}"`,4);
 if(!flat&&!done){for(const[p,q]of[[A,D],[E,B]]){const a=dir(C,p);o+=arc(C,dist(C,p),a,a-r,OR,3,ds)}o+=ang(C,A,T1[0],OR,{r:52,s:Math.round(r)+'°'})}
 if(s===1)o+=ln(A,C,RC,8)+ln(D,C,RC,8)+tick(A,C,1,INK)+tick(D,C,1,INK);
 if(s===2)o+=ln(C,E,GC,8)+ln(C,B,GC,8)+tick(C,E,2,INK)+tick(C,B,2,INK);
 if(s===3)o+=ang(C,A,D,RC,{r:62,s:'60°',td:84})+ang(C,D,E,PC,{r:44,s:'60°',td:66})+ang(C,E,B,BC,{r:62,s:'60°',td:84});
 if(done&&!s)o+=ang(C,B,D,INK,{r:40,s:'120°'});
 o+=tx(A[0]-14,A[1]+32,'A',PT.A,24)+tx(B[0]+14,B[1]+32,'B',PT.B,24)+tx(D[0]-24,D[1]-6,'D',PT.D,24)+tx(E[0]+24,E[1]-6,'E',PT.E,24)+tx(C[0],C[1]+42,'C',PT.C,24);
 o+=[[A,'A'],[B,'B'],[D,'D'],[E,'E']].map(([p,n])=>dot(p,PT[n],7)).join('')+knob(C,GC);
 paint('qdd1',clipc('qddcp',o));at('qddh',C);segOn('qdds',s);
 $('qddgo').textContent=r>30&&M.to===null||M.to===0?'もとにもどす':'△ACEを、点Cを中心に60°回す';$('qddgo').disabled=M.to!==null;$('qddco').textContent=M.c+'cm';$('qddro').textContent=Math.round(r)+'°';setv('qddc',M.c);
 stk('qddsay',['オレンジの△ACEと、青の△DCBは、合同に見えるかな？ 予想してから回してみよう。',
  '△ACDは<b>正三角形</b>なので、AC＝DCです。','△CBEは<b>正三角形</b>なので、CE＝CBです。','∠ACE＝60°＋∠DCE、∠DCB＝60°＋∠DCE。どちらも<b>同じ角∠DCEに60°をたした角</b>なので、等しくなります。',
  'ぴったり重なりました。AC＝DC、CE＝CB、∠ACE＝∠DCBで、<b>2組の辺とその間の角がそれぞれ等しい</b>から合同です。だから、<b>AE＝DB</b>もいえます。',
  '点Cを動かして大きさを変えても、いつも<b>△ACE≡△DCB</b>になります。'],s?s:done?4:M.seen?5:0)};
inp('qddc',v=>M.c=v,g.live('c'));inp('qddr',v=>{M.to=null;M.s=0;M.r=v});$('qddgo').onclick=()=>{M.s=0;M.to=M.r>30?0:60};
segs('qdds',i=>{M.s=M.s===i?0:i;if(M.s&&M.r>0)M.to=0});
dragOn('qdd1','qddh',p=>{const v=clamp((p.x-A[0])/U,5,15);g.hold('c',v);M.c=Math.round(v)},null,()=>g.free('c'));
animate($('qdd1'),step);
parts.twinequi={get:()=>({ac:M.c}),start:d=>{if(d)M.c=d.ac;g.clear();M.r=0;M.to=null;M.s=0;M.seen=false;M.key='';setv('qddc',M.c,1);setv('qddr',0,1);step(0)}};
}

/* ---- 5. 直角三角形の合同条件 ---- */
{
// k：0＝斜辺と他の1辺、1＝斜辺と1つの鋭角、2＝直角でないとき（∠C＝40°）
const DEF=[{b:6,c:8},{a:40,c:8},{b:8,c:6}],M={k:0,S:structuredClone(DEF),p:62,run:0,lo:62,hi:62,got:[0,0],x:9,fd:0,ft:null,key:''},g=glide(),U=34,Y=356;setup('qde1','qdeh');
const LEAD=['点Aから斜辺の棒を下ろして、直線ℓにとどく所をさがそう。棒のはしの○を指で動かします。','点Cを指で動かして、∠Cが直角になる所をさがそう。','∠Cが40°のとき、同じように棒を下ろすと、とどく所はいくつあるかな？'];
// 直線ℓにとどく角（まっすぐ下からの角。右が＋）
const sols=(k,b,c)=>{const h=k===2?b*Math.sin(40*RD):b;if(c<=h+.01)return[];const f=Math.acos(h/c)/RD;return k===2?(b*Math.cos(40*RD)-c*Math.sin(f*RD)>.05?[f,-f]:[f]):[f,-f]};
const clr=()=>{M.p=62;M.lo=M.hi=62;M.run=0;M.got=[0,0];M.x=9;M.fd=0;M.ft=null};
const swing=v=>{v=clamp(v,-62,62);const s=M.S[M.k];sols(M.k,s.b,s.c).forEach((f,i)=>{if((M.p-f)*(v-f)<=0&&M.p!==v)M.got[i]=1});M.p=v;M.lo=Math.min(M.lo,v);M.hi=Math.max(M.hi,v)};
const right=()=>{const s=M.S[1];return s.c*Math.cos(s.a*RD)};
const step=dt=>{const s=M.S[M.k],K=M.k;
 if(M.run){if(K===1){const to=right();M.x=calm?to:M.x+clamp(to-M.x,-dt*4,dt*4);if(Math.abs(M.x-to)<.001){M.x=to;M.run=0;M.got[0]=1}}else{swing(calm?-62:M.p-dt*48);if(M.p<=-62)M.run=0}}
 if(M.ft!==null){M.fd=calm?M.ft:M.ft>M.fd?Math.min(M.ft,M.fd+dt*130):Math.max(M.ft,M.fd-dt*130);if(M.fd===M.ft)M.ft=null}
 const gk=g.step({b:s.b??6,c:s.c,a:s.a??40,p:M.p,x:M.x},M.run?9:dt),k=[gk,K,s.b,s.c,s.a,M.run,M.got,M.fd,M.ft,M.lo,M.hi].join();if(k===M.key)return;M.key=k;
 const v=g.V;let o=card()+ln([16,Y],[604,Y],INK,4),H=[0,0],say=0;
 if(K!==1){const C=K?[104,Y]:[310,Y],A=K?pt(C,v.b*U,40):[310,Y-v.b*U],R=v.c*U,sl=sols(K,v.b,v.c),Bs=sl.map(f=>[A[0]+R*Math.sin(f*RD),A[1]+R*Math.cos(f*RD)]),n=sols(K,s.b,s.c).length,G=M.got,both=n===2&&G[0]&&G[1],e=[A[0]+R*Math.sin(M.p*RD),A[1]+R*Math.cos(M.p*RD)];
  o+=tx(596,Y-12,'ℓ',INK,26);
  if(!K&&both&&M.fd>.5){const f=M.fd,B2=foldX(Bs[1],C,f),A2=foldX(A,C,f);o+=poly([A,C,Bs[0]],BF,BL)+poly([A,C,Bs[1]],'none',GY,dd,2.5)+poly([A2,C,B2],OL,OR,'fill-opacity=".85"')}
  else Bs.forEach((B,i)=>{if(G[i])o+=poly([A,C,B],K?'none':i?OL:BF,i?OR:BL,'',4)});
  if(K&&G[0]&&Bs[0]){o+=poly([A,C,Bs[0]],BF,BL,'fill-opacity=".8"',4);if(G[1]&&Bs[1])o+=poly([A,C,Bs[1]],OL,OR,'fill-opacity=".8"',4)}
  else if(K&&G[1]&&Bs[1])o+=poly([A,C,Bs[1]],OL,OR,'',4);
  // コンパスのように、棒のはしが通ったあと
  if(!K||!both)o+=arc(A,R,M.lo-90,M.hi-90,GY,3,ds);
  // 重なって見えにくいので、2つの三角形を別々にもかく
  if(K&&both)Bs.forEach((B,i)=>{const z=Math.min(.42,140/Math.max(1,Bs[0][0]-C[0])),y=i?232:118,T=[A,C,B].map(p=>[452+(p[0]-C[0])*z,y+(p[1]-Y)*z]);o+=poly(T,i?OL:BF,i?OR:BL,'',3)+tx(T[2][0]+18,y+6,i?'B′':'B',PT.B,18)+tx(T[1][0]-13,y+6,'C',PT.C,18)+tx(T[0][0],T[0][1]-8,'A',PT.A,18)});
  o+=ln(A,C,GC,7)+(K?ang(C,[600,Y],A,GC,{r:36,s:'40°'}):sq(C,[600,Y],A,INK,18));
  Bs.forEach((B,i)=>{if(!G[i]||M.fd>.5&&i)return;o+=ln(A,B,'#a8732f',5)+dot(B,BC,8)+tx(B[0],Y+34,i?'B′':'B',PT.B,24)});
  if(!K&&both&&M.fd<.5)o+=ang(Bs[0],C,A,BC,{r:40,n:1})+ang(Bs[1],C,A,BC,{r:40,n:1})+tick(A,Bs[0],2,INK)+tick(A,Bs[1],2,INK);
  const fin=both&&!M.run;
  if(!fin){o+=ln(A,e,'#a8732f',11)+ln(A,e,'#f2c179',6)+knob(e,BC)}
  o+=dot(A,RC,8)+dot(C,GC,8)+tx(A[0]+(K?0:-24),A[1]+(K?-18:4),'A',PT.A,24)+tx(C[0]-(K?14:0),Y+34,'C',PT.C,24);
  {const m=mid(A,C);o+=tx(m[0]-(K?30:-34),m[1]+(K?-6:30),s.b+'cm',GC,19)}{const q=fin?Bs[0]:e,m=lerp2(A,q,.6);o+=tx(m[0]+26,m[1]-14,s.c+'cm','#8a5a1c',19)}
  H=e;showH('qdeh',!fin);
  say=K?(n===2?(both?8:G[0]||G[1]?7:6):n?(G[0]?9:6):10):(!n?5:both?(M.fd>90?3:2):G[0]||G[1]?1:0);
  const L=both&&!K;$('qdego').textContent=fin?L?M.fd>90&&M.ft===null||M.ft===0?'もとにもどす':'左の三角形を、折って重ねる':'もう一度下ろす':'棒を、右から左まで振る';$('qdego').disabled=!!M.run||M.ft!==null}
 else{const B=[84,Y],A=pt(B,v.c*U,v.a),C=[B[0]+v.x*U,Y],r=M.got[0]&&Math.abs(M.x-right())<.02,an=Math.abs(w18(dir(C,A)-180)),ai=r?90:Math.round(an)===90?an>90?91:89:Math.round(an);
  o+=tx(596,Y-12,'ℓ',INK,26)+poly([A,B,C],r?BF:'#fff',r?BL:GY,'',4)+ln(A,B,'#a8732f',11)+ln(A,B,'#f2c179',6)+ang(B,C,A,BC,{r:44,s:s.a+'°'});
  o+=r?sq(C,B,A,INK,18)+ang(A,B,C,RC,{r:36,s:90-s.a+'°'}):ang(C,B,A,GC,{r:34,s:ai+'°'});if(r)o+=tx(C[0]+34,Y-14,'90°',GC,20);
  o+=dot(A,RC,8)+dot(B,BC,8)+tx(A[0],A[1]-18,'A',PT.A,24)+tx(B[0]-14,Y+34,'B',PT.B,24)+knob(C,GC)+tx(C[0],Y+42,'C',PT.C,24);{const m=mid(A,B);o+=tx(m[0]-30,m[1]-14,s.c+'cm','#8a5a1c',19)}
  H=C;showH('qdeh',true);say=r?12:M.got[0]?13:11;$('qdego').textContent='直角になる所まで動かす';$('qdego').disabled=!!M.run||r}
 paint('qde1',clipc('qdecp',o));at('qdeh',H);segOn('qdek',K);put('qdelead',LEAD[K]);
 $('qdeb1').hidden=K===1;$('qdea1').hidden=K!==1;$('qdecn').textContent=K===2?'AB':'斜辺AB';$('qdeco').textContent=s.c+'cm';if(s.b)$('qdebo').textContent=s.b+'cm';if(s.a)$('qdeao').textContent=s.a+'°';setv('qdec',s.c);if(s.b)setv('qdeb',s.b);if(s.a)setv('qdea',s.a);
 stk('qdesay',['ACと斜辺ABの長さは、決まっています。棒がℓにとどく所に、Bができます。','1か所見つかりました。ほかにもあるかな？ 反対側まで振ってみよう。',
  '左と右に1つずつできました。AB＝AB′なので<b>△ABB′は二等辺三角形</b>で、∠B＝∠B′です。','折ると重なるので、2つは同じ形です。<b>斜辺と他の1辺がそれぞれ等しい</b>直角三角形は、合同になります。','',
  '棒がℓにとどきません。直角三角形では、<b>斜辺がいちばん長い辺</b>です。','AC、AB、∠Cの大きさは決まっています。とどく所はいくつあるかな？','1か所見つかりました。そのまま、もっと左まで振ってみよう。',
  '<b>形のちがう三角形が2つ</b>できました。直角でないときは、2組の辺と「間にない角」が等しくても、合同とはかぎりません。','この長さでは1つだけです。ABをACより少し短くすると、どうなるかな？','棒がℓにとどきません。ABをもう少し長くしてみよう。',
  '斜辺ABと∠Bは、決まっています。∠Cが90°になる所をさがそう。','直角になるのは<b>1か所だけ</b>です。だから、<b>斜辺と1つの鋭角がそれぞれ等しい</b>直角三角形は、合同になります。','行きすぎました。直角になる所は、1か所だけです。'],say)};
segs('qdek',i=>{if(i===M.k)return;M.k=i;clr();g.clear();M.key='';for(const[id,q]of[['qdeb','b'],['qdea','a'],['qdec','c']])if(M.S[i][q])setv(id,M.S[i][q],1)});
const ch=(q,v)=>{M.S[M.k][q]=v;const sw=M.k!==1&&M.got[0]&&M.got[1];clr();if(sw){const s=M.S[M.k];if(sols(M.k,s.b,s.c).length===2){M.got=[1,1];M.lo=M.p=-62}}};
inp('qdeb',v=>ch('b',v),g.live('b'));inp('qdea',v=>ch('a',v),g.live('a'));inp('qdec',v=>ch('c',v),g.live('c'));
$('qdego').onclick=()=>{if(M.k===1){M.run=1;return}if(M.got[0]&&M.got[1]){if(M.k===0){M.ft=M.fd>90?0:180;return}}clr();g.clear();M.run=1};
dragOn('qde1','qdeh',p=>{if(M.k===1){const to=right();let x=clamp((p.x-84)/U,1,15);if(Math.abs(x-to)<.22){x=to;M.got[0]=1}M.x=x;g.hold('x',x);return}
 const s=M.S[M.k],C=M.k?[104,Y]:[310,Y],A=M.k?pt(C,s.b*U,40):[310,Y-s.b*U];let v=Math.atan2(p.x-A[0],p.y-A[1])/RD;swing(v)},()=>{M.run=0},()=>g.free('x'));
animate($('qde1'),step);
parts.rightcong={get:()=>({kind:M.k,S:structuredClone(M.S)}),start:d=>{if(d){M.k=d.kind;M.S=structuredClone(d.S)}g.clear();clr();M.key='';const s=M.S[M.k];if(s.b)setv('qdeb',s.b,1);if(s.a)setv('qdea',s.a,1);setv('qdec',s.c,1);step(0)}};
}

/* ---- 直角二等辺三角形と垂線 ---- */
{
// f＝∠BADの大きさ（90°をこえると、ℓが三角形の中を通る）。1cm＝19
const M={f:35,p:0,to:null,s:0,key:''},g=glide(),A=[310,225],L=172,VB='#1f6fd0',VC='#e0782a';setup('qdm1','qdmh2','qdmh1');
const step=dt=>{turnTo(M,'p','to',1/1.3,dt);const gk=g.step({f:M.f},dt),k=[gk,M.f,M.p,M.to,M.s].join();if(k===M.key)return;M.key=k;
 const f=g.V.f,B=pt(A,L,180-f),C=pt(A,L,90-f),D=[B[0],A[1]],E=[C[0],A[1]],s=M.s,on=M.f===90,ins=f>90.5,q=sm(M.p),mv=q>.002,bd=+(10*Math.sin(M.f*RD)).toFixed(1),ce=+(10*Math.abs(Math.cos(M.f*RD))).toFixed(1),de=Math.abs(M.f>90?bd-ce:bd+ce);
 let o=card()+ln([14,A[1]],[606,A[1]],INK,3.5)+tx(596,A[1]-12,'ℓ',INK,26);
 o+=poly([A,B,C],'#fff','none','fill-opacity=".9"')+poly([A,B,D],BF,'none','fill-opacity=".9"')+poly([C,A,E],OL,'none','fill-opacity=".8"');
 o+=poly([A,B,C],'none',INK,'',4);
 if(Math.abs(f-90)>4)o+=sq(D,A,B,INK,13)+sq(E,A,C,INK,13);
 o+=sq(A,B,C,INK,15);
 o+=ln(B,D,VB,mv?3:7,mv?dd:'')+ln(C,E,VC,mv?3:7,mv?dd:'');
 if(s===1||s===3)o+=ln(A,B,RC,6)+ln(A,C,RC,6)+tick(A,B,1,INK)+tick(A,C,1,INK);
 if((s===2||s===3)&&!on)o+=ang(B,A,D,GC,{r:38,n:1,s:s===2?Math.abs(90-M.f)+'°':''})+ang(A,C,E,GC,{r:42,n:1,s:s===2?Math.abs(90-M.f)+'°':''});
 if(s===2&&!on)o+=ang(A,B,D,PC,{r:30,n:2,s:M.f<90?M.f+'°':180-M.f+'°'});
 // BDはAEへ、CEはADへ移る
 if(mv){const go=(p0,p1,q0,q1,c,dy)=>{const m=lerp2(mid(p0,p1),mid(q0,q1),q),l=dist(p0,p1)/2,a=dir(p0,p1),d=w18(dir(q0,q1)-a),t=a+(Math.abs(d)>90.5?w18(d+180):d)*q,y=[0,dy*q];return ln(add(pt(m,l,t),y),add(pt(m,l,t+180),y),c,8)};const dy=ins?11:0;o+=go(D,B,E,A,VB,-dy)+go(E,C,D,A,VC,dy)}
 if(q>.98){const y=A[1],z=(p,r,t,c,dy)=>dist(p,r)>44?tx((p[0]+r[0])/2,y+dy,t,c,19):'';o+=ins?'':z(A,E,'BDと同じ',VB,-14)+z(D,A,'CEと同じ','#c85a00',-14);if(ins){if(dist(D,E)>8)o+=ln([D[0],y],[E[0],y],GC,9);o+=tx(A[0]-14,y-6,'BD',VB,19,'end')+tx(A[0]-14,y+22,'CE','#c85a00',19,'end')}}
 o+=dot(A,RC,8)+dot(D,PC,7)+dot(E,PT.E,7)+knob(B,BC)+knob(C,GC);
 o+=tx(A[0]-(ins?mv?66:22:0),A[1]+(ins?mv?8:-12:34),'A',PT.A,24)+nm(B,A,'B',PT.B,30)+(on?tx(C[0],C[1]-20,'C',PT.C,24):nm(C,A,'C',PT.C,30));
 if(!on)o+=tx(D[0]-(ins?0:14),A[1]+(ins&&mv?44:34),'D',PT.D,24);o+=tx(E[0]+(ins?0:14),A[1]+(ins?mv?-28:-16:34),'E',PT.E,24);
 paint('qdm1',o);at('qdmh1',B);at('qdmh2',C);segOn('qdms',s);setv('qdmf',M.f);
 const c1=(v,h)=>v.toFixed(1)+'<small>cm</small>';cells('qdmcell',[['BD',c1(bd),'qdb'],['CE',c1(ce),'qdo'],['DE',c1(de),'qdg',M.p>=1]]);
 $('qdmgo').textContent=M.p>.5&&M.to===null||M.to===0?'もとにもどす':'BDとCEを、ℓの上に移す';$('qdmgo').disabled=M.to!==null;
 stk('qdmsay',['頂点Aを通る直線ℓに、BとCから<b>垂線</b>BD、CEをひきました。BD、CEとDEの長さには、どんな関係があるかな？',
  '△ABCは直角二等辺三角形なので、<b>AB＝CA</b>。どちらも、直角三角形の<b>斜辺</b>です。','∠ABDも∠CAEも、<b>90°から∠BADをひいた大きさ</b>です。だから、∠ABD＝∠CAEです。','直角三角形の<b>斜辺と1つの鋭角</b>がそれぞれ等しいので、<b>△ABD≡△CAE</b>。だから、BD＝AE、AD＝CEです。',
  'BD＝AE、CE＝ADなので、<b>DE＝BD＋CE</b>です。三角形をもっと回して、ℓが三角形の中を通ると、どうなるかな？','ℓが三角形の中を通っても、BD＝AE、CE＝ADは変わりません。DEは、2つの長さの<b>差</b>になります。','ちょうど、点Cがℓの上に来ました。もう少し回すと、ℓは三角形の中を通ります。'],s?s:on?6:M.p>=.98?ins?5:4:0)};
const turn=v=>{v=clamp(v,10,170);g.hold('f',v);M.f=Math.round(v/5)*5},up=()=>g.free('f');
inp('qdmf',v=>M.f=v,g.live('f'));$('qdmgo').onclick=()=>{M.s=0;M.to=M.p>.5?0:1};segs('qdms',i=>{M.s=M.s===i?0:i;if(M.s&&M.p>0)M.to=0});
dragOn('qdm1','qdmh1',p=>{const d=dir(A,[p.x,p.y]);turn(d<-90?10:180-Math.max(d,0))},null,up);dragOn('qdm1','qdmh2',p=>{const d=dir(A,[p.x,p.y]);turn(d>90?10:d<-90?170:90-d)},null,up);
animate($('qdm1'),step);
parts.rightiso={get:()=>({deg:M.f}),start:d=>{if(d)M.f=d.deg;g.clear();M.p=0;M.to=null;M.s=0;M.key='';setv('qdmf',M.f,1);step(0)}};
}

/* ---- 6. 平行四辺形の性質 ---- */
{
const O=[310,222],N='ABCD',M={A:[-150,-120],B:[-230,120],s:0,r:0,to:null,seen:false,key:''};setup('qdf1','qdfh3','qdfh2','qdfh1','qdfh0');let off=[0,0];
const good=(A,B)=>Math.hypot(A[0]-B[0],A[1]-B[1])>=100&&Math.hypot(A[0]+B[0],A[1]+B[1])>=130&&A[1]<=-45&&B[1]>=45&&crs(A,B)<-9000;
const step=dt=>{if(M.to!==null){const d=dt*95;M.r=calm?M.to:M.to>M.r?Math.min(M.to,M.r+d):Math.max(M.to,M.r-d);if(M.r===M.to)M.to=null;setv('qdfr',M.r,1)}if(M.r>=179.5)M.seen=true;
 const k=[M.A,M.B,M.s,M.r,M.to,M.seen].join();if(k===M.key)return;M.key=k;
 const P=[add(O,M.A),add(O,M.B),add(O,M.A,-1),add(O,M.B,-1)],r=M.r,flat=r<.5,done=r>=179.5,s=M.s,sh=M.seen&&(flat||done);
 const aA=Math.round(angv(P[0],P[1],P[3])),aB=180-aA;
 let o=card()+poly(P,BF,BL,'',4);
 if(!flat){const Q=P.map(p=>rot(p,O,r));o+=poly(Q,OL,OR,'fill-opacity=".72"',4);if(!done)o+=arc(O,dist(P[0],O),dir(O,P[0]),dir(O,P[0])+r,PT.A,3,ds)+Q.map((q,i)=>dot(q,PT[N[i]],7)).join('')}
 o+=ln(P[0],P[2],s===2&&sh?GC:GY,s===2&&sh?5:2.5,s===2&&sh?'':dd)+ln(P[1],P[3],s===2&&sh?PC:GY,s===2&&sh?5:2.5,s===2&&sh?'':dd);
 if(sh&&s===0)o+=ln(P[0],P[1],RC,7)+ln(P[2],P[3],RC,7)+ln(P[0],P[3],BC,7)+ln(P[1],P[2],BC,7)+tick(P[0],P[1],1,INK)+tick(P[3],P[2],1,INK)+tick(P[0],P[3],2,INK)+tick(P[1],P[2],2,INK);
 if(sh&&s===1)o+=ang(P[0],P[1],P[3],RC,{r:36,s:aA+'°'})+ang(P[2],P[1],P[3],RC,{r:36,s:aA+'°'})+ang(P[1],P[0],P[2],BC,{r:36,n:2,s:aB+'°'})+ang(P[3],P[0],P[2],BC,{r:36,n:2,s:aB+'°'});
 if(sh&&s===2)o+=tick(P[0],O,1,INK)+tick(P[2],O,1,INK)+tick(P[1],O,2,INK)+tick(P[3],O,2,INK);
 if(!sh&&flat)o+=par(P[0],P[1],1,BL)+par(P[3],P[2],1,BL)+par(P[0],P[3],2,BL)+par(P[1],P[2],2,BL);
 o+=dot(O,INK,8);{const b=pt(O,30,dir(O,P[1])+w18(dir(O,P[2])-dir(O,P[1]))/2);o+=tx(b[0],b[1]+8,'O',INK,23)}
 o+=P.map((p,i)=>knob(p,PT[N[i]])+nm(p,O,done?N[i]+'・'+N[(i+2)%4]:N[i],done?INK:PT[N[i]],done?46:28)).join('');
 paint('qdf1',o);P.forEach((p,i)=>at('qdfh'+i,p));segOn('qdfs',s);
 const l=(i,j)=>cm(dist(P[i],P[j])/36),h=(i)=>cm(dist(P[i],O)/36),q='？';
 cells('qdfcell',(s===0?[['AB',l(0,1),'qdr'],['DC',l(3,2),'qdr'],['AD',l(0,3),'qdb'],['BC',l(1,2),'qdb']]:s===1?[['∠A',aA+'°','qdr'],['∠C',aA+'°','qdr'],['∠B',aB+'°','qdb'],['∠D',aB+'°','qdb']]:[['OA',h(0),'qdg'],['OC',h(2),'qdg'],['OB',h(1),'qdp'],['OD',h(3),'qdp']]).map(c=>M.seen?c:[c[0],q,'qdn']));
 $('qdfgo').textContent=r>90&&M.to===null||M.to===0?'もとにもどす':'点Oを中心に180°回す';$('qdfgo').disabled=M.to!==null;$('qdfro').textContent=Math.round(r)+'°';
 stk('qdfsay',['<b>2組の対辺が平行</b>な四角形が、平行四辺形です。対角線の交点Oを中心に180°回すと、どうなるか予想してみよう。','AがCに、BがDに重なりました。重なった所は、<b>長さも角も等しい</b>といえます。',
  '<b>2組の対辺は、それぞれ等しい</b>。AB＝DC、AD＝BCです。','<b>2組の対角は、それぞれ等しい</b>。また、となり合う角の和は、いつも180°です。','<b>対角線は、それぞれの中点で交わる</b>。ただし、ACとBDの長さが等しいとはかぎりません。'],done?1:M.seen?2+s:0)};
for(let i=0;i<4;i++)dragOn('qdf1','qdfh'+i,p=>{const sg=i>1?-1:1,k=i%2?'B':'A',w=[clamp((p.x-off[0]-O[0])*sg,-262,30),clamp((p.y-off[1]-O[1])*sg,-174,174)],o=M[k],t=q=>k==='A'?good(q,M.B):good(M.A,q);if(t(w))M[k]=w;else if(t([w[0],o[1]]))M[k]=[w[0],o[1]];else if(t([o[0],w[1]]))M[k]=[o[0],w[1]]},p=>{const v=M[i%2?'B':'A'],sg=i>1?-1:1;off=[p.x-O[0]-v[0]*sg,p.y-O[1]-v[1]*sg]});
inp('qdfr',v=>{M.to=null;M.r=v});$('qdfgo').onclick=()=>M.to=M.r>90?0:180;segs('qdfs',i=>M.s=i);
animate($('qdf1'),step);
parts.paraprop={get:()=>({pa:[...M.A],pb:[...M.B],pick:M.s}),start:d=>{if(d){M.A=[...d.pa];M.B=[...d.pb];M.s=d.pick}M.r=0;M.to=null;M.seen=false;M.key='';setv('qdfr',0,1);step(0)}};
}

/* ---- 7. 平行四辺形になる条件 ---- */
{
const B=[110,372],C=[410,372],U=30,M={k:0,A:[190,170],D:[500,262],to:null,got:[0,0],key:''};setup('qdg1','qdgha','qdghd');let off=[0,0];
const sol=()=>{const S=[[M.A[0]+300,M.A[1]]];if(M.k===5)S.push([520-M.A[0],M.A[1]]);return S};
const inside=p=>[clamp(p[0],M.A[0]+50,592),clamp(p[1],40,345)];
// 4つの角。四捨五入しても、合計がちょうど360°になるようにする
const four=(A,D)=>{const v=[angv(A,B,D),angv(B,A,C),angv(C,B,D),angv(D,A,C)],n=v.map(Math.floor);let r=360-n.reduce((a,b)=>a+b);v.map((x,i)=>[x-n[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(r-->0)n[i]++});return n};
const chk=(k,A,D)=>{const pr=(p,q,r,s)=>{const d=Math.abs(w18(dir(p,q)-dir(r,s)));return d<1},eq=(a,b)=>(a/U).toFixed(1)===(b/U).toFixed(1),ab=dist(A,B),cd=dist(C,D),ad=dist(A,D),bc=300,O=mid(A,C);
 if(k===0)return[pr(A,D,B,C),pr(B,A,C,D)];if(k===1)return[eq(ad,bc),eq(ab,cd)];if(k===2){const n=four(A,D);return[n[0]===n[2],n[1]===n[3]]}
 if(k===3){const q=mid(B,D),u=sub(D,B),v=sub(C,A),z=crs(u,v),t=crs(sub(A,B),v)/z,X=add(B,u,t);return[eq(dist(X,A),dist(X,C)),eq(dist(X,B),dist(X,D))]}
 return[pr(A,D,B,C),k===4?eq(ad,bc):eq(ab,cd)]};
const step=dt=>{const S=sol();if(M.to!==null){const t=S[M.to]||S[0];M.D=calm?[...t]:[ease(M.D[0],t[0],dt,6),ease(M.D[1],t[1],dt,6)];if(dist(M.D,t)<.6){M.D=[...t];M.to=null}}
 const k=[M.k,M.A,M.D,M.to].join();if(k===M.key)return;M.key=k;
 const A=M.A,D=M.D,K=M.k,i=S.findIndex(s=>dist(s,D)<.01),ok=i>=0;if(ok)M.got[i]=1;let c=ok?[true,true]:chk(K,A,D);if(!ok&&c[0]&&c[1]){M.D=[...S.reduce((a,b)=>dist(a,D)<=dist(b,D)?a:b)];M.key='';return step(0)}
 const O1=RC,O2=BC,LF=(p,q,cc)=>ln(...full(p,q),cc,3,ds),all=S.every((_,j)=>M.got[j]),P=[A,B,C,D],G=cen(P);let o=card();
 // 手がかりの線
 if(K===0||K>3)o+=LF(A,add(A,[100,0]),O1);if(K===0)o+=LF(C,add(C,sub(A,B)),O2);
 if(K===1||K===4)o+=arc(A,300,-55,40,K===1?O1:O2,3,ds);if(K===1||K===5)o+=arc(C,dist(A,B),5,175,O2,3,ds);
 o+=poly(P,ok?i?YF:'#dff3e4':'#fff',ok?i?YL:GC:BL,'',4);
 if(K===3){const u=sub(D,B),v=sub(C,A),t=crs(sub(A,B),v)/crs(u,v),X=add(B,u,t);o+=ln(A,C,O1,4)+ln(B,D,O2,4)+(c[0]?tick(A,X,1,INK)+tick(X,C,1,INK):'')+(c[1]?tick(B,X,2,INK)+tick(X,D,2,INK):'')+dot(X,INK,7);const b=pt(X,30,dir(X,B)+w18(dir(X,C)-dir(X,B))/2);o+=tx(b[0],b[1]+8,'O',INK,22)}
 if(K===0||K>3){o+=ln(A,D,O1,6)+ln(B,C,O1,6);if(c[0])o+=par(A,D,1,O1,.62)+par(B,C,1,O1,.62)}
 if(K===0){o+=ln(A,B,O2,6)+ln(D,C,O2,6);if(c[1])o+=par(B,A,2,O2)+par(C,D,2,O2)}
 if(K===1){o+=ln(A,D,O1,6)+ln(B,C,O1,6)+ln(A,B,O2,6)+ln(D,C,O2,6);if(c[0])o+=tick(A,D,2,INK)+tick(B,C,2,INK);if(c[1])o+=tick(A,B,1,INK)+tick(D,C,1,INK)}
 if(K===4&&c[1])o+=tick(A,D,2,INK,.4)+tick(B,C,2,INK,.4);if(K===5){o+=ln(A,B,O2,6)+ln(D,C,O2,6);if(c[1])o+=tick(A,B,1,INK)+tick(D,C,1,INK)}
 const an=four(A,D);if(ok&&!i){an[0]=an[2]=Math.round(angv(A,B,D));an[1]=an[3]=180-an[0]}
 if(K===2)o+=ang(A,B,D,O1,{r:34,s:an[0]+'°'})+ang(C,B,D,O1,{r:34,s:an[2]+'°'})+ang(B,A,C,O2,{r:34,n:2,s:an[1]+'°'})+ang(D,A,C,O2,{r:34,n:2,s:an[3]+'°'});
 o+=dot(B,BC,8)+dot(C,GC,8)+knob(A,RC)+`<circle cx="${f1(D[0])}" cy="${f1(D[1])}" r="15" fill="${YF}" stroke="${PC}" stroke-width="6"/>`+tx(A[0]-12,A[1]-20,'A',PT.A,24)+tx(B[0]-22,B[1]+16,'B',PT.B,24)+tx(C[0]+22,C[1]+20,'C',PT.C,24)+tx(D[0]+(D[0]>560?-30:26),D[1]-20,'D',PT.D,24);
 o+=tx(310,428,ok?i?'台形':'平行四辺形':'',i?'#a87400':GC,28);paint('qdg1',clipc('qdgcp',o));at('qdgha',A);at('qdghd',D);segOn('qdgk',K);
 const m=(b,s)=>(b?'○':'×')+`<small>　${s}</small>`,u=(a,b)=>{let x=(a/U).toFixed(1),y=(b/U).toFixed(1);return[x,y]},L=[dist(A,D),300,dist(A,B),dist(D,C)];
 const len=(p,q,b)=>{const[x,y]=u(p,q);return m(b,`${x}と${y}cm`)},dg=(p,q,b)=>m(b,`${p}°と${q}°`),pl=b=>m(b,b?'平行':'平行でない');
 let Z;if(K===0)Z=[['AD // BC',pl(c[0])],['AB // DC',pl(c[1])]];if(K===1)Z=[['AD＝BC',len(L[0],L[1],c[0])],['AB＝DC',len(L[2],L[3],c[1])]];if(K===2)Z=[['∠A＝∠C',dg(an[0],an[2],c[0])],['∠B＝∠D',dg(an[1],an[3],c[1])]];
 if(K===3){const u1=sub(D,B),v1=sub(C,A),t=crs(sub(A,B),v1)/crs(u1,v1),X=add(B,u1,t);Z=[['OA＝OC',len(dist(X,A),dist(X,C),c[0])],['OB＝OD',len(dist(X,B),dist(X,D),c[1])]]}
 if(K===4)Z=[['AD // BC',pl(c[0])],['AD＝BC',len(L[0],L[1],c[1])]];if(K===5)Z=[['AD // BC',pl(c[0])],['AB＝DC',len(L[2],L[3],c[1])]];
 cells('qdgcell',Z.map((z,j)=>[z[0],z[1],j?'qdb':'qdr',c[j]]));$('qdggo').disabled=M.to!==null;$('qdggo').textContent=K===5&&M.got[0]&&(i!==1)?'もう1つの場所を見る':'合う場所を見る';
 stk('qdgsay',['点線は手がかりです。赤と青の点線が交わる所まで、Dを動かそう。','手がかりの点線はありません。○×の横の数字を見ながら、Dを動かそう。',
  '2つとも○になる場所は、<b>ここだけ</b>です。Aを動かして形を変えても、この条件なら<b>必ず平行四辺形</b>になります。',
  '平行四辺形になりました。でも、点線が交わる所は<b>もう1つ</b>あります。そこにもDを動かしてみよう。','2つとも○なのに、平行四辺形ではなく<b>台形</b>です。もう1つの場所にも、Dを動かしてみよう。',
  '同じ条件で、平行四辺形と<b>台形</b>の2通りができました。だから、これは平行四辺形になる条件には<b>なりません</b>。'],K===5&&all?5:ok?K===5?i?4:3:2:K===2||K===3?1:0)};
const place=q=>{const S=sol(),s=S.find(s=>dist(s,q)<15);M.D=s?[...s]:inside(q)};
const newA=q=>{const S=sol(),i=S.findIndex(s=>dist(s,M.D)<.01);M.A=q;if(i>=0)M.D=[...sol()[i]];else M.D=inside(M.D)};
dragOn('qdg1','qdghd',p=>place([p.x-off[0],p.y-off[1]]),p=>{M.to=null;off=[p.x-M.D[0],p.y-M.D[1]]});dragOn('qdg1','qdgha',p=>newA([clamp(p.x-off[0],140,235),clamp(p.y-off[1],70,260)]),p=>{M.to=null;off=[p.x-M.A[0],p.y-M.A[1]]});
segs('qdgk',i=>{M.k=i;M.got=[0,0];M.to=null;M.D=[500,262];if(sol().some(s=>dist(s,M.D)<40))M.D=[480,320]});
$('qdggo').onclick=()=>{M.to=M.k===5&&M.got[0]&&dist(sol()[1],M.D)>1?1:0};
animate($('qdg1'),step);
parts.paracond={get:()=>({cond:M.k,pa:[...M.A]}),start:d=>{if(d){M.k=d.cond;M.A=[...d.pa]}M.D=[500,262];M.to=null;M.got=[0,0];M.key='';step(0)}};
}

/* ---- 8. 特別な平行四辺形 ---- */
{
// k：0＝辺と角（AB、BC、∠B）、1＝対角線（AC、BD、交わる角）
const DEF=[[6,9,65],[12,9,55]],R=[[[4,8],[4,10],[40,140]],[[5,12],[5,12],[30,150]]],M={k:0,S:structuredClone(DEF),key:''},g=glide(),O=[310,212],U=32;setup('qdh1','qdhh2','qdhh1');
const NAME=['平行四辺形','長方形','ひし形','正方形'],COL=[BL,'#1f6fd0','#c85a00','#1f8a4c'],FIL=[BF,'#d5e4fb','#ffe3c6','#d3efdb'];
const rng=()=>['qdhp','qdhq','qdhr'].forEach((id,i)=>{const e=$(id);e.min=R[M.k][i][0];e.max=R[M.k][i][1]});
const step=dt=>{const s=M.S[M.k],gk=g.step({p:s[0],q:s[1],r:s[2]},dt),k=[gk,M.k,s].join();if(k===M.key)return;M.key=k;
 const{p,q,r}=g.V,K=M.k;let P;
 if(K){const a=pt([0,0],p*U/2,180-r/2),b=pt([0,0],q*U/2,180+r/2);P=[add(O,a),add(O,b),add(O,a,-1),add(O,b,-1)]}else{const v=pt([0,0],p*U,r),w=[q*U,0],a=[(v[0]-w[0])/2,(v[1]-w[1])/2],b=[-(v[0]+w[0])/2,-(v[1]+w[1])/2];P=[add(O,a),add(O,b),add(O,a,-1),add(O,b,-1)]}
 const eq=s[0]===s[1],rt=s[2]===90,t=K?(eq?1:0)+(rt?2:0):(rt?1:0)+(eq?2:0),c=COL[t],still=Math.abs(p-s[0])+Math.abs(q-s[1])+Math.abs(r-s[2])<.4;
 let o=card()+poly(P,FIL[t],c,'',5);
 if(K){o+=ln(P[0],P[2],RC,5)+ln(P[1],P[3],PC,5);o+=tick(P[0],O,eq?2:1,INK)+tick(O,P[2],eq?2:1,INK)+tick(P[1],O,2,INK)+tick(O,P[3],2,INK);o+=rt?sq(O,P[0],P[1],INK,18)+tx(O[0]-52,O[1]+8,'90°',INK,19):ang(O,P[0],P[1],INK,{r:30,s:s[2]+'°'})}
 else{o+=ln(P[0],P[2],GY,2.5,dd)+ln(P[1],P[3],GY,2.5,dd);o+=tick(P[0],P[1],1,INK)+tick(P[3],P[2],1,INK)+tick(P[0],P[3],eq?1:2,INK)+tick(P[1],P[2],eq?1:2,INK);o+=rt?P.map((v,i)=>sq(v,P[(i+3)%4],P[(i+1)%4],INK,18)).join(''):ang(P[1],P[0],P[2],BC,{r:36,s:s[2]+'°'})}
 o+=P.map((v,i)=>nm(v,O,'ABCD'[i],PT['ABCD'[i]],30)).join('')+dot(P[2],GC,7)+dot(P[3],PC,7);
 const h2=K?P[1]:P[2];o+=(K?dot(P[2],GC,7):dot(P[1],BC,7))+knob(P[0],RC)+knob(h2,K?BC:GC);
 o+=tx(310,434,NAME[t],c,28);paint('qdh1',clipc('qdhcp',o));at('qdhh1',P[0]);at('qdhh2',h2);segOn('qdhk',K);
 // まとめの図：平行四辺形の中に、長方形とひし形があり、重なった所が正方形
 const on=i=>t===i,el=(x,f,c,w)=>`<ellipse cx="${x}" cy="78" rx="112" ry="42" fill="${f}" stroke="${c}" stroke-width="${w}"/>`,ed=(x,i)=>el(x,'none',on(3)?COL[3]:COL[i],on(i)?5:on(3)?4:2.5),lb=(x,y,i,z)=>tx(x,y,NAME[i],on(i)?COL[i]:SB,on(i)?z+2:z),fl=i=>on(i)?FIL[i]:'#fff';
 put('qdhv',`<rect x="3" y="3" width="434" height="126" rx="16" fill="${on(0)?BF:'#f3f8fa'}" stroke="${BL}" stroke-width="${on(0)?5:2.5}"/><defs><clipPath id="qdhvc"><ellipse cx="156" cy="78" rx="112" ry="42"/></clipPath></defs>${el(156,fl(1),'none',0)+el(284,fl(2),'none',0)}<g clip-path="url(#qdhvc)">${el(284,on(3)?FIL[3]:on(1)?FIL[1]:on(2)?FIL[2]:'#fff','none',0)}</g>${on(1)?ed(284,2)+ed(156,1):ed(156,1)+ed(284,2)}${lb(220,28,0,18)+lb(108,85,1,18)+lb(332,85,2,18)+lb(220,85,3,18)}`);
 const LB=K?['対角線AC','対角線BD','交わる角']:['AB','BC','∠B'];['qdhp','qdhq','qdhr'].forEach((id,i)=>{put(id+'n',LB[i]);$(id+'o').textContent=s[i]+(i<2?'cm':'°');setv(id,s[i])});
 stk('qdhsay',['平行四辺形です。<b>1つの角を90°</b>にしたり、<b>となり合う辺を等しく</b>したりすると、どうなるかな？','∠B＝90°なので、4つの角が全部90°の<b>長方形</b>です。対角線（点線）の<b>長さが等しく</b>なっています。','AB＝BCなので、4つの辺が全部等しい<b>ひし形</b>です。対角線（点線）が<b>垂直</b>に交わっています。','角も辺も全部等しい<b>正方形</b>です。正方形は、<b>長方形でもあり、ひし形でもあります</b>。',
  '対角線が中点で交わるので、平行四辺形です。<b>長さをそろえる</b>と？ <b>90°で交わる</b>と？','平行四辺形で<b>対角線の長さが等しい</b>と、長方形になります。','平行四辺形で<b>対角線が垂直に交わる</b>と、ひし形になります。','対角線の<b>長さが等しく、垂直に交わる</b>ので、正方形になります。'],K*4+t)};
segs('qdhk',i=>{if(i===M.k)return;M.k=i;g.clear();rng();['qdhp','qdhq','qdhr'].forEach((id,j)=>setv(id,M.S[i][j],1))});
const LK=['p','q','r'];['qdhp','qdhq','qdhr'].forEach((id,i)=>{ // 範囲がモードで変わるバー（指についてきて、放すと目盛りに収まる）
 const e=$(id),st=+e.step,sn=v=>clamp(Math.round(v/st)*st,...R[M.k][i]);e.step=st/100;const end=()=>{if(!e.held)return;e.held=false;g.free(LK[i]);e.value=M.S[M.k][i]};
 e.oninput=()=>{e.held=true;g.hold(LK[i],+e.value);M.S[M.k][i]=sn(+e.value)};e.addEventListener('change',end);e.addEventListener('touchend',end,{passive:true});
 e.addEventListener('keydown',k=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[k.key];if(!d)return;k.preventDefault();M.S[M.k][i]=sn(M.S[M.k][i]+d*st);e.value=M.S[M.k][i]})});
const put3=(i,v)=>{const[a,b]=R[M.k][i],st=i===2?5:1;v=clamp(v,a,b);g.hold(LK[i],v);M.S[M.k][i]=clamp(Math.round(v/st)*st,a,b)},up=()=>g.free('p','q','r');
dragOn('qdh1','qdhh1',p=>{const d=[p.x-O[0],p.y-O[1]];if(M.k){put3(0,Math.hypot(...d)*2/U);if(d[0]<-4)put3(2,2*Math.abs(w18(180-Math.atan2(-d[1],d[0])/RD)))}else{const v=[2*d[0]+g.V.q*U,2*d[1]];if(v[1]<-10){put3(0,Math.hypot(...v)/U);put3(2,Math.atan2(-v[1],v[0])/RD)}}},null,up);
dragOn('qdh1','qdhh2',p=>{const d=[p.x-O[0],p.y-O[1]];if(M.k){put3(1,Math.hypot(...d)*2/U);if(d[0]<-4)put3(2,2*Math.abs(w18(180-Math.atan2(-d[1],d[0])/RD)))}else put3(1,(2*d[0]+g.V.p*U*Math.cos(g.V.r*RD))/U)},null,up);
animate($('qdh1'),step);
parts.specialp={get:()=>({kind:M.k,S:structuredClone(M.S)}),start:d=>{if(d){M.k=d.kind;M.S=structuredClone(d.S)}g.clear();rng();M.key='';['qdhp','qdhq','qdhr'].forEach((id,j)=>{$(id).held=false;setv(id,M.S[M.k][j],1)});step(0)}};
}

/* ---- 平行線と二等辺三角形（折り返し・角の二等分線） ---- */
{
// k：0＝長方形を対角線BDで折る（h たて、w 横）、1＝平行四辺形の∠Aの二等分線（a＝AB、b＝BC、c＝∠B）
const M={k:0,h:6,w:12,a:6,b:10,c:70,f:0,to:null,s:0,key:''},g=glide(),U=28,Z1=32;setup('qdl1','qdlh1','qdlh2');let off=[0,0];
const LEAD=['○を指でつまんで、対角線BDで折ってみよう。紙の大きさも変えられます。','平行四辺形ABCDの∠Aを2等分する線をひいて、辺BCと交わる点をEとします。'];
const rect=(w,h)=>{const x=310-w*U/2,y=408;return[[x,y-h*U],[x,y],[x+w*U,y],[x+w*U,y-h*U]]},axis=(B,D)=>{const d=dist(B,D);return[(D[0]-B[0])/d,(D[1]-B[1])/d]};
const step=dt=>{turnTo(M,'f','to',M.k?180:130,dt);const gk=g.step({h:M.h,w:M.w,a:M.a,b:M.b,c:M.c},dt),k=[gk,M.k,M.f,M.to,M.s].join();if(k===M.key)return;M.key=k;
 const v=g.V,done=M.f>=179.5,s=done?M.s:0;let o=card(),H=[0,0],Z,say;
 if(!M.k){const[A,B,C,D]=rect(v.w,v.h),u=axis(B,D),F=[B,C,D].map(p=>foldU(p,B,u,M.f)),t=(v.w**2+v.h**2)/(2*v.w)*U,E=[D[0]-t,D[1]],C2=F[1],deg=Math.round(Math.atan(M.h/M.w)/RD);
  if(M.f<.5)o+=poly([A,B,C,D],BF,BL,'',4)+ln(B,D,GY,3,dd);
  else{o+=poly([B,C,D],'#fff',GY,dd,3)+poly([A,B,D],BF,BL,'',4);if(!done)o+=`<path d="${pd([B,add(C2,[8,12]),D])}" fill="#233b47" opacity=".12"/>`;o+=poly(F,M.f>90?OL:BF,M.f>90?OR:BL,'fill-opacity=".85"',4)}
  if(done){o+=poly([E,B,D],'#ffe48a',YL,'',4)+tx(E[0],E[1]-16,'E',PT.E,24);
   if(s===1)o+=ang(B,D,C,BC,{r:62,s:deg+'°'})+ang(B,D,E,BC,{r:62,s:deg+'°'});
   if(s===2)o+=ln(A,D,RC,5)+ln(B,C,RC,5)+par(A,D,1,RC,.25)+par(B,C,1,RC,.55)+ang(B,D,C,BC,{r:62,s:deg+'°'})+ang(D,B,E,BC,{r:62,s:deg+'°'});
   if(s===3)o+=ang(B,D,E,BC,{r:62,s:deg+'°'})+ang(D,B,E,BC,{r:62,s:deg+'°'})+ln(E,B,GC,7)+ln(E,D,GC,7)+tick(E,B,1,INK)+tick(E,D,1,INK)}
  o+=dot(A,RC,7)+dot(B,BC,7)+dot(D,PC,7)+tx(A[0]-18,A[1]-12,'A',PT.A,24)+tx(B[0]-18,B[1]+22,'B',PT.B,24)+tx(D[0]+20,D[1]-10,'D',PT.D,24)+(M.f>.5?tx(C[0]+18,C[1]+22,'C',GY,24):'')+knob(C2,GC)+(M.f<.5||M.f>40?tx(C2[0]+(M.f<.5?22:0),C2[1]+(M.f<.5?24:-22),M.f<.5?'C':'C′',PT.C,24):'');
  H=C2;const tt=((M.w**2+M.h**2)/(2*M.w)).toFixed(1)+'<small>cm</small>';Z=[['EB',tt,'qdg'],['ED',tt,'qdg'],['∠EBD、∠EDB',deg+'°','qdb']];
  $('qdlgo').textContent=M.f>90&&M.to===null||M.to===0?'紙を開く':'対角線BDで折る'}
 else{const V=pt([0,0],v.a*Z1,v.c),W=[v.b*Z1,0],O=[310,222],A=add(O,[(V[0]-W[0])/2,V[1]/2]),B=sub(A,V),C=add(B,W),D=add(A,W),E=[B[0]+v.a*Z1,B[1]],q=M.f/180,X=lerp2(A,E,q),hf=(180-M.c)/2;
  o+=poly([A,B,C,D],BF,BL,'',4);if(done)o+=poly([A,B,E],'#ffe48a',YL,'',4);
  if(q>.002)o+=ln(A,X,INK,4.5);
  if(M.f<.5)o+=ang(A,B,D,BC,{r:36,s:180-M.c+'°'});else if(!done||!s||s===1)o+=ang(A,B,E,BC,{r:44,s:hf+'°'})+ang(A,E,D,BC,{r:44,s:hf+'°'});
  if(s===2)o+=ln(A,D,RC,5)+ln(B,C,RC,5)+par(A,D,1,RC,.7)+par(B,C,1,RC,.85)+ang(A,E,D,BC,{r:44,s:hf+'°'})+ang(E,B,A,BC,{r:44,s:hf+'°'});
  if(s===3)o+=ang(A,B,E,BC,{r:44,s:hf+'°'})+ang(E,B,A,BC,{r:44,s:hf+'°'})+ln(B,A,GC,7)+ln(B,E,GC,7)+tick(A,B,1,INK)+tick(B,E,1,INK);
  o+=dot(B,BC,7)+dot(C,GC,7)+dot(D,PC,7)+(done?dot(E,PT.E,7)+tx(E[0],E[1]+34,'E',PT.E,24):'')+knob(A,RC)+tx(A[0]-10,A[1]-22,'A',PT.A,24)+tx(B[0]-18,B[1]+26,'B',PT.B,24)+tx(C[0]+16,C[1]+26,'C',PT.C,24)+tx(D[0]+18,D[1]-12,'D',PT.D,24);
  H=A;Z=[['AB',M.a+'<small>cm</small>','qdg'],['BE',M.a+'<small>cm</small>','qdg'],['EC',M.b-M.a+'<small>cm</small>','qdo']];$('qdlgo').textContent=M.f>90&&M.to===null||M.to===0?'線を消す':'∠Aの二等分線をひく'}
 paint('qdl1',clipc('qdlcp',o));at(M.k?'qdlh2':'qdlh1',H);showH('qdlh1',!M.k);showH('qdlh2',!!M.k);segOn('qdlk',M.k);segOn('qdls',s);put('qdllead',LEAD[M.k]);
 const b=$('qdls').children;b[0].textContent=M.k?'2等分した角':'折った角';for(const x of b)x.disabled=!done;$('qdlgo').disabled=M.to!==null;$('qdlr0').hidden=!!M.k;$('qdlr1').hidden=!M.k;
 cells('qdlcell',Z.map(z=>done?z:[z[0],'？','qdn']));
 for(const[id,q,t]of[['qdlh','h','cm'],['qdlw','w','cm'],['qdla','a','cm'],['qdlb','b','cm'],['qdlc','c','°']]){$(id+'o').textContent=M[q]+t;setv(id,M[q])}
 stk('qdlsay',M.k?['∠Aの二等分線をひくと、左にできる△ABEは、どんな三角形になるかな？','△ABEは、<b>AB＝BE</b>の二等辺三角形になりました。上の3つのボタンで、理由を調べよう。','AEは∠Aの<b>二等分線</b>なので、∠BAE＝∠DAEです。','<b>AD // BC</b>なので、錯角が等しくなります。∠DAE＝∠BEAです。','∠BAE＝∠BEAで、2つの角が等しいので、<b>AB＝BE</b>です。だから、ECの長さは<b>BC−AB</b>で求められます。']
  :['長方形の紙を、対角線BDで折ります。紙が重なった所は、どんな形になるかな？','重なった△EBDは、<b>EB＝ED</b>の二等辺三角形になりました。上の3つのボタンで、理由を調べよう。','折る前と後で、角の大きさは変わりません。だから、∠CBD＝∠EBDです。','<b>AD // BC</b>なので、錯角が等しくなります。∠CBD＝∠EDBです。','∠EBD＝∠EDBで、2つの角が等しいので、<b>EB＝ED</b>です。紙のたてや横を変えても、いつも二等辺三角形になります。'],done?1+s:0)};
segs('qdlk',i=>{if(i===M.k)return;M.k=i;M.f=0;M.to=null;M.s=0});segs('qdls',i=>M.s=M.s===i?0:i);$('qdlgo').onclick=()=>M.to=M.f>90?0:180;
for(const[id,q]of[['qdlh','h'],['qdlw','w'],['qdla','a'],['qdlb','b'],['qdlc','c']])inp(id,v=>M[q]=v,g.live(q));
// つまんだ角を、折り目からの距離で折る
const nd=p=>{const[,B,C,D]=rect(g.V.w,g.V.h),u=axis(B,D),n=q=>crs(u,sub(q,B));return n(p)/n(C)};
dragOn('qdl1','qdlh1',p=>{M.f=Math.acos(clamp(nd([p.x-off[0],p.y-off[1]]),-1,1))/RD},p=>{M.to=null;const[,B,C,D]=rect(g.V.w,g.V.h),q=foldU(C,B,axis(B,D),M.f);off=[p.x-q[0],p.y-q[1]]},()=>M.to=M.f>90?180:0);
dragOn('qdl1','qdlh2',p=>{const v=[2*(p.x-310)+g.V.b*Z1,2*(p.y-222)];if(v[1]>-10)return;const a=clamp(Math.hypot(...v)/Z1,4,7),c=clamp(Math.atan2(-v[1],v[0])/RD,50,130);g.hold('a',a);g.hold('c',c);M.a=Math.round(a);M.c=Math.round(c/10)*10},null,()=>g.free('a','c'));
animate($('qdl1'),step);
parts.paperfold={get:()=>({kind:M.k,h:M.h,w:M.w,ab:M.a,bc:M.b,deg:M.c}),start:d=>{if(d){M.k=d.kind;M.h=d.h;M.w=d.w;M.a=d.ab;M.b=d.bc;M.c=d.deg}g.clear();M.f=0;M.to=null;M.s=0;M.key='';for(const[id,q]of[['qdlh','h'],['qdlw','w'],['qdla','a'],['qdlb','b'],['qdlc','c']])setv(id,M[q],1);step(0)}};
}

/* ---- 9. 平行線と面積 ---- */
{
// 1cm＝30。k：0＝ℓの上を動かす、1＝同じ面積の点をさがす
const M={k:0,b:6,h:6,x:0,y:3,run:0,pts:[],key:''},g=glide(),U=30,Y=370;setup('qdi1','qdih1');let off=[0,0];
const LEAD=['ℓは、底辺BCに平行な直線です。点Aを、指でℓの上を左右に動かしてみよう。','点Aは自由に動かせます。はじめの三角形（点線）と面積が同じになる所には、緑の点が残ります。'],bx=b=>[310-b*U/2,310+b*U/2];
const clr=()=>{M.x=M.k?430:220;M.y=3;M.run=0;M.pts=[]};
const step=dt=>{if(M.run){M.run+=dt;const T=calm?9:M.run,w=[60,560];if(T>=4.2){M.run=0;M.x=220}else{const u=T/4.2;M.x=u<.25?220+(w[0]-220)*sm(u/.25):u<.75?w[0]+(w[1]-w[0])*sm((u-.25)/.5):w[1]+(220-w[1])*sm((u-.75)/.25)}}
 const gk=g.step({b:M.b,h:M.h},dt),k=[gk,M.b,M.h,M.x,M.y,M.k,M.run>0,M.pts.length].join();if(k===M.key)return;M.key=k;
 const h=g.V.h*U,[bl,br]=bx(g.V.b),B=[bl,Y],C=[br,Y],ly=Y-h,A=[M.x,M.k?Y-M.y*U:ly],hh=M.k?M.y:M.h,same=!M.k||Math.abs(M.y-M.h)<.001,S0=M.b*M.h/2,S=M.b*hh/2,A0=[M.k?(bl+br)/2:220,ly];
 let gd='';for(let x=10;x<=610;x+=U)gd+=`M${x} 10V440`;for(let y=10;y<=440;y+=U)gd+=`M10 ${y}H610`;
 let o=card()+`<path d="${gd}" stroke="#d9e5eb" stroke-width="1.5"/>`+ln([14,Y],[606,Y],INK,3);
 if(!M.k)o+=ln([14,ly],[606,ly],RC,4)+tx(592,ly-12,'ℓ',RC,26)+par([14,ly],[606,ly],1,RC,.94)+par([14,Y],[606,Y],1,INK,.94);
 if(M.k&&M.pts.length>7){o+=ln([14,ly],[606,ly],GC,3,dd)}
 o+=poly([A,B,C],same&&M.k?'#dff3e4':BF,same&&M.k?GC:BL,'fill-opacity=".85"',4);
 if(!M.k&&Math.abs(M.x-220)>12||M.k)o+=poly([A0,B,C],'none',GY,dd,3);
 o+=ln(B,C,BC,7);
 // 高さ
 const F=[A[0],Y];o+=ln(A,F,OR,4,dd)+(hh>.6?sq(F,[A[0]+(A[0]>560?-9:9),Y],A,OR,13):'')+tx(A[0]+(A[0]>540?-12:12),(A[1]+Y)/2+8,(M.k?hh.toFixed(1):M.h)+'cm',"#c85a00",20,A[0]>540?'end':'start');
 o+=M.pts.map(x=>dot([x,ly],GC,7)).join('');o+=dot(B,BC,7)+dot(C,GC,7)+tx(B[0]-8,Y+32,'B',PT.B,24)+tx(C[0]+8,Y+32,'C',PT.C,24)+tx(310,Y+32,M.b+'cm',BC,20);
 o+=knob(A,RC)+tx(A[0]+(A[0]>580?-22:0),A[1]-22,'A',PT.A,24);paint('qdi1',o);at('qdih1',A);segOn('qdik',M.k);put('qdilead',LEAD[M.k]);
 cells('qdicell',[['底辺',M.b+'<small>cm</small>','qdb'],['高さ',(M.k?hh.toFixed(1):M.h)+'<small>cm</small>','qdo'],['面積',(M.k?S.toFixed(1):S)+'<small>cm²</small>',same?'qdg':'',same]]);
 $('qdigo').textContent=M.k?'緑の点を消す':'Aをはしからはしまで動かす';$('qdigo').disabled=M.k?!M.pts.length:!!M.run;$('qdibo').textContent=M.b+'cm';put('qdihn',M.k?'はじめの高さ':'ℓまでの高さ');$('qdiho').textContent=M.h+'cm';setv('qdib',M.b);setv('qdih',M.h);
 stk('qdisay',['形は変わっても、<b>底辺BCと高さが同じ</b>なので、面積は変わりません。<b>BC // ℓ</b>なら、Aがℓのどこにあっても高さは等しいからです。',`はじめの面積は<b>${S0}cm²</b>です。Aを動かして、同じ面積になる所をさがそう。`,'同じ面積です。ほかの場所もさがして、緑の点をふやそう。','緑の点は、<b>BCに平行な直線</b>の上に並びました。面積が等しい三角形の頂点は、底辺に平行な直線の上にあります。'],!M.k?0:M.pts.length>7?3:M.pts.length?2:1)};
const stop=()=>M.run=0;inp('qdib',v=>{stop();M.b=v;if(M.k)M.pts=[]},g.live('b'));inp('qdih',v=>{stop();M.h=v;if(M.k){M.pts=[]}},g.live('h'));
segs('qdik',i=>{if(i===M.k)return;M.k=i;clr()});$('qdigo').onclick=()=>{if(M.k)M.pts=[];else{M.run=.001}};
dragOn('qdi1','qdih1',p=>{M.x=clamp(p.x-off[0],30,590);if(!M.k)return;const y=clamp((Y-p.y+off[1])/U,.5,11);if(Math.abs(y-M.h)<.22){M.y=M.h;if(M.pts.every(x=>Math.abs(x-M.x)>=26))M.pts=[...M.pts,M.x]}else M.y=Math.round(y*10)/10===M.h?M.h+(y>M.h?.1:-.1):y},p=>{stop();off=[p.x-M.x,p.y-(M.k?Y-M.y*U:Y-M.h*U)]});
animate($('qdi1'),step);
parts.eqarea={get:()=>({kind:M.k,base:M.b,high:M.h}),start:d=>{if(d){M.k=d.kind;M.b=d.base;M.h=d.high}g.clear();clr();M.key='';setv('qdib',M.b,1);setv('qdih',M.h,1);step(0)}};
}

/* ---- 10. 面積を変えずに変形 ---- */
{
// どちらも「底辺 u-v に平行な直線の上で、頂点 w を、直線 y=Y までずらす」。s：0＝はじめ、1＝底辺をひいた、2＝平行線をひいた
const U=30,M={k:0,s:0,q:0,p1:0,V:[[[230,80],[440,160]],[[330,74],[400,220],[230,376]]],run:0,key:''},DEF=structuredClone(M.V),B=[70,350],C=[330,350],T=74,W=376,LX=40,RX=580;setup('qdj1','qdjh2','qdjh1','qdjh0','qdjhs');let off=[0,0];
const geo=()=>{if(!M.k){const[A,D]=M.V[0],k=(C[1]-D[1])/(C[1]-A[1]);return{u:A,v:C,w:D,e:add(D,sub(C,A),k)}}const[P,Q,R]=M.V[1],k=(W-Q[1])/(W-T);return{u:P,v:R,w:Q,e:add(Q,sub(R,P),k)}};
const valid=()=>{const{u,v,w,e}=geo();if(!M.k)return e[0]<=590&&crs(sub(C,u),sub(w,u))<-9000&&crs(sub(w,u),sub(B,u))>4000;return e[0]>=70&&e[0]<=550};
const step=dt=>{if(M.run){M.q=calm?1:clamp(M.q+dt/1.8,0,1);setv('qdjs',M.q*100,1);if(M.q>=1)M.run=0}const an=M.s?1:0;M.p1=an;
 const k=[M.k,M.s,M.q,M.V.flat(2),M.run].join();if(k===M.key)return;M.key=k;const{u,v,w,e}=geo(),K=M.k,s=M.s,q=M.q,Z=lerp2(w,e,q),end=q>=.999,ar=P=>area(P)/U/U;let o=card();
 if(!K){o+=ln([14,350],[606,350],s>1?INK:'#c5d3da',3);o+=s?poly([u,B,C],BF,'none')+poly([u,C,Z],OL,'none'):poly([u,B,C,Z],BF,'none');if(q>.002)o+=poly([u,B,C,w],'none',GY,dd,3);
  if(s>1)o+=ln(...full(w,e),GC,3.5,dd);o+=`<path d="M${[u,B,C,Z].map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="none" stroke="${BL}" stroke-width="5" stroke-linejoin="round"/>`;if(s)o+=ln(u,C,RC,5);
  if(s>1)o+=par(u,C,1,RC,.55)+par(w,e,1,GC,.5);if(s>1)o+=tx(e[0]-12,e[1]+34,'E',PT.E,24);
  o+=tx(u[0]-6,u[1]-22,'A',PT.A,24)+tx(B[0]-10,B[1]+34,'B',PT.B,24)+tx(C[0],C[1]+34,'C',PT.C,24)+tx(w[0]+28,w[1]-8,'D',PT.D,24)+dot(B,BC,7)+dot(C,GC,7)}
 else{const L=[[LX,T],u,Z,v,[LX,W]],R=[[RX,T],u,Z,v,[RX,W]];o+=poly(L,'#d9efc2','none')+poly(R,'#fbe6b4','none');o+=`<path d="M${LX} ${T}H${RX}V${W}H${LX}Z" fill="none" stroke="${INK}" stroke-width="4"/>`;
  if(q>.002)o+=ln(u,w,GY,3,dd)+ln(w,v,GY,3,dd);if(s>1)o+=ln(...full(w,e),GC,3.5,dd);if(s)o+=ln(u,v,RC,5);if(s>1)o+=par(u,v,1,RC,.4)+par(w,e,1,GC,.55);
  o+=ln(u,Z,INK,6)+(end?'':ln(Z,v,INK,6));o+=tx((LX+Math.min(u[0],w[0],e[0],v[0]))/2,232,'畑ア','#4c7a1c',24)+tx((RX+Math.max(u[0],w[0]+36,v[0]))/2,232,'畑イ','#96690a',24);
  o+=tx(u[0],u[1]-20,'P',RC,24)+tx(v[0],v[1]+38,'R',RC,24)+tx(w[0]+(w[0]>u[0]?26:-26),w[1]-10,'Q',PC,24);if(s>1)o+=tx(e[0]+18,e[1]+38,'S',PT.E,24);if(end)o+=dot(v,RC,7)}
 if(s<2)o+=(K?[u,w,v]:[u,w]).map((p,i)=>knob(p,i===1?PC:RC)).join('');else o+=dot(u,RC,7)+dot(e,PT.E,7)+dot(w,PC,7)+knob(Z,PC);
 paint('qdj1',clipc('qdjcp',o));at('qdjh0',u);at('qdjh1',w);at('qdjh2',v);at('qdjhs',Z);showH('qdjhs',s>1);showH('qdjh0',!s);showH('qdjh1',!s);showH('qdjh2',!s&&K);segOn('qdjk',K);
 put('qdjq',K?'広さを変えずに、境界線をまっすぐにしよう':'四角形ABCDと同じ面積の三角形を作ろう');
 $('qdjgo').textContent=(K?['① PとRを結ぶ','② Qを通り、PRに平行な線をひく','③ Qをすべらせる']:['① 対角線ACをひく','② Dを通り、ACに平行な線をひく','③ Dをすべらせる'])[s];$('qdjgo').disabled=!!M.run||s===2&&end;$('qdjbk').disabled=!!M.run||!s;$('qdjs').disabled=s<2;$('qdjs1').style.opacity=s<2?.4:1;
 const x1=(K?ar([[LX,T],u,w,v,[LX,W]]):ar([u,B,C])),x2=K?ar([[RX,T],u,w,v,[RX,W]]):ar([u,C,w]),r1=+x1.toFixed(1),r2=K?+((RX-LX)*(W-T)/900-r1).toFixed(1):+x2.toFixed(1),mv=q>.002,a2='<small>cm²</small>';
 cells('qdjcell',K?[['畑ア',r1.toFixed(1)+'<small>m²</small>','qdg'],['畑イ',r2.toFixed(1)+'<small>m²</small>','qdo'],['全体',(r1+r2).toFixed(1)+'<small>m²</small>']]:[['△ABC',s?r1.toFixed(1)+a2:'−','qdb'],[mv?end?'△ACE':'オレンジ':'△ACD',s?r2.toFixed(1)+a2:'−','qdo'],[end?'△ABE':s?'合計':'四角形ABCD',(r1+r2).toFixed(1)+a2]]);
 stk('qdjsay',K?['2つの畑の境界線が、Qで折れています。まっすぐにしても、広さが変わらないようにするには？','△PQRの<b>底辺PRはそのまま</b>にして、頂点Qだけを動かします。どんな線の上を動かせばよいかな？','PRに平行な線の上なら、Qを動かしても△PQRの面積は変わりません。Sまですべらせよう。','<b>△PQR＝△PSR</b>なので、広さは同じです。境界線を<b>まっすぐなPS</b>に変えられました。']
  :['四角形を、対角線で2つの三角形に分けて考えます。','△ABCはそのままにして、△ACDの<b>頂点Dだけ</b>を動かします。どんな線の上を動かせばよいかな？','ACに平行な線の上なら、Dを動かしても△ACDの面積は変わりません。BCの延長とぶつかる<b>点E</b>まですべらせよう。','<b>△ACD＝△ACE</b>なので、四角形ABCDと<b>△ABEの面積は同じ</b>です。'],s===2&&end?3:s)};
const zero=()=>{M.q=0;M.run=0;setv('qdjs',0,1)};
$('qdjgo').onclick=()=>{if(M.s<2)M.s++;else{M.run=1}};$('qdjbk').onclick=()=>{if(M.q>.002)zero();else M.s--};segs('qdjk',i=>{if(i===M.k)return;M.k=i;M.s=0;zero()});
inp('qdjs',v=>{if(M.s<2)return;M.run=0;M.q=v/100});
dragOn('qdj1','qdjhs',p=>{const{w,e}=geo(),d=sub(e,w),l=d[0]**2+d[1]**2;M.q=clamp(((p.x-off[0]-w[0])*d[0]+(p.y-off[1]-w[1])*d[1])/l,0,1);if(M.q>.985)M.q=1;setv('qdjs',M.q*100,1)},p=>{M.run=0;const{w,e}=geo(),Z=lerp2(w,e,M.q);off=[p.x-Z[0],p.y-Z[1]]});
const LIM=[[[[130,300],[64,170]],[[380,480],[100,280]]],[[[150,470],[T,T]],[[130,490],[130,320]],[[150,470],[W,W]]]];
for(let i=0;i<3;i++)dragOn('qdj1','qdjh'+i,p=>{const V=M.V[M.k],l=LIM[M.k][i];if(!V[i])return;const old=V[i],n=[clamp(p.x-off[0],...l[0]),clamp(p.y-off[1],...l[1])];for(const c of[n,[n[0],old[1]],[old[0],n[1]]]){V[i]=c;if(valid())return}V[i]=old},p=>{const v=M.V[M.k][i];if(v)off=[p.x-v[0],p.y-v[1]]});
animate($('qdj1'),step);
parts.reshape={get:()=>({kind:M.k,V:structuredClone(M.V)}),start:d=>{if(d){M.k=d.kind;M.V=structuredClone(d.V)}M.s=0;zero();M.key='';step(0)}};
}

/* ---- 11. 同じ面積の三角形 ---- */
{
const A=[176,84],B=[66,370],C=[444,370],D=[554,84],NT=['△ACE','△ACF','△CDF','△ADE'],TR=['ACE','ACF','CDF','ADE'];
// 今の三角形から、すべらせられる頂点：[動く点, 行き先, 次の三角形, 底辺]
const MV=[[['E','F',1,'AC'],['C','D',3,'AE']],[['F','E',0,'AC'],['A','D',2,'CF']],[['D','A',1,'CF']],[['D','C',0,'AE']]];
const M={t:45,i:0,j:-1,q:0,run:0,got:[1,0,0,0],key:''},g=glide();setup('qdk1','qdkh1','qdkh0');let last=0;
const pts=t=>{const e=t/100,E=lerp2(A,B,e),F=lerp2(C,B,e);return{A,B,C,D,E,F}};
const land=()=>{M.i=MV[M.i][M.j][2];M.got[M.i]=1;M.j=-1;M.q=0;M.run=0};
const step=dt=>{if(M.run){const d=dt/(1.2);M.q=calm?M.run>0?1:0:clamp(M.q+d*M.run,0,1);if(M.run>0&&M.q>=1)land();else if(M.run<0&&M.q<=0){M.j=-1;M.run=0}}
 const gk=g.step({t:M.t},dt),k=[gk,M.t,M.i,M.j,M.q,M.run,M.got].join();if(k===M.key)return;M.key=k;const P=pts(g.V.t),V=MV[M.i],mv=M.j>=0?V[M.j]:null,all=M.got.every(Boolean);
 const T=[...TR[M.i]].map(n=>mv&&n===mv[0]?lerp2(P[n],P[mv[1]],M.q):P[n]);
 let o=card()+poly([A,B,C,D],'#fff',INK,'',4)+ln(A,C,GY,3)+ln(P.E,P.F,GY,3)+ln(D,P.F,GY,2,'opacity=".6"')+ln(D,P.E,GY,2,'opacity=".6"')+ln(A,P.F,GY,2,'opacity=".6"')+ln(C,P.E,GY,2,'opacity=".6"');
 if(mv){const G=TR[M.i];o+=poly([...G].map(n=>P[n]),'none',GY,dd,3)}
 o+=poly(T,OL,OR,'fill-opacity=".8"',5);
 // すべらせる道と、それに平行な底辺
 V.forEach((m,j)=>{if(mv&&j!==M.j)return;const c=j?BC:GC,p=P[m[0]],q=P[m[1]],b=[P[m[3][0]],P[m[3][1]]];if(mv)o+=ln(...b,c,7);const w=(q[0]-p[0])*(b[1][0]-b[0][0])+(q[1]-p[1])*(b[1][1]-b[0][1])>0;o+=par(w?b[0]:b[1],w?b[1]:b[0],1,c,.5);const d=dist(p,q);o+=arrow(lerp2(p,q,mv?M.q:0),lerp2(p,q,1-10/d),c,6)});
 for(const n in P)o+=dot(P[n],PT[n],7);
 o+=tx(A[0]-14,A[1]-18,'A',PT.A,24)+tx(B[0]-20,B[1]+22,'B',PT.B,24)+tx(C[0]+14,C[1]+34,'C',PT.C,24)+tx(D[0]+18,D[1]-14,'D',PT.D,24)+tx(P.E[0]-24,P.E[1]+4,'E',PT.E,24)+tx(P.F[0],P.F[1]+36,'F',PT.F,24);
 V.forEach((m,j)=>{if(mv&&j!==M.j)return;const p=mv?lerp2(P[m[0]],P[m[1]],M.q):P[m[0]];o+=knob(p,j?BC:GC);at('qdkh'+j,p)});showH('qdkh0',!mv||M.j===0);showH('qdkh1',V.length>1&&(!mv||M.j===1));
 paint('qdk1',o);const S=area([A,C,pts(M.t).E])/900;
 put('qdkq',mv?'面積はそのまま　'+S.toFixed(1)+'cm²':`今は <b>${NT[M.i]}</b>　${S.toFixed(1)}cm²`);
 cells('qdkcell',NT.map((n,i)=>[i&&!M.got[i]?'まだ':'発見',M.got[i]?n:'？',M.got[i]?'':'qdn',i===M.i&&!mv]));
 put('qdkgo',[0,1].map(j=>V[j]?`<button data-i="${j}"${mv?' disabled':''}>${V[j][0]}を${V[j][1]}まで<br>すべらせる</button>`:'<button disabled style="visibility:hidden">　<br>　</button>').join(''));setv('qdkt',M.t);
 stk('qdksay',['オレンジの△ACEと同じ面積の三角形を、あと3つ見つけよう。底辺に平行な線にそって頂点をすべらせると、面積は変わりません。',...[['AC','EF'],['AE','DC'],['CF','AD']].map(([a,b])=>`底辺は<b>${a}</b>です。<b>${a} // ${b}</b>なので、すべらせても高さが変わりません。`),M.i?`<b>${NT[M.i]}</b>も、△ACEと同じ面積です。ほかの頂点も、すべらせてみよう。`:`はじめの<b>△ACE</b>にもどりました。ほかの頂点も、すべらせてみよう。`,'全部見つけました！ <b>△ADE＝△ACE＝△ACF＝△CDF</b>。平行線は、AB // DC、AC // EF、AD // BCの3組を使いました。'],mv?{AC:1,AE:2,CF:3}[mv[3]]:all?5:M.i||M.got.filter(Boolean).length>1?4:0)};
const prog=(j,p)=>{const P=pts(M.t),m=MV[M.i][j],a=P[m[0]],d=sub(P[m[1]],a);return((p.x-a[0])*d[0]+(p.y-a[1])*d[1])/(d[0]**2+d[1]**2)};
for(const j of[0,1])dragOn('qdk1','qdkh'+j,p=>{if(M.j<0)return;M.q=clamp(prog(M.j,p)-last,0,1)},p=>{if(!MV[M.i][j]&&M.j<0)return;if(M.j<0){M.j=j;M.q=0}M.run=0;last=prog(M.j,p)-M.q},()=>{if(M.j>=0)M.run=M.q>.5?1:-1});
$('qdkgo').onclick=e=>{const b=e.target.closest('button[data-i]');if(!b||M.j>=0)return;M.j=+b.dataset.i;M.q=0;M.run=1};inp('qdkt',v=>M.t=v,g.live('t'));
animate($('qdk1'),step);
parts.samearea={get:()=>({et:M.t}),start:d=>{if(d)M.t=d.et;g.clear();M.i=0;M.j=-1;M.q=0;M.run=0;M.got=[1,0,0,0];M.key='';setv('qdkt',M.t,1);step(0)}};
}
}
