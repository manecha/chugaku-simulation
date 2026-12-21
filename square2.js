// 数学：関数 y = ax² の利用
{
const{L1C,L2C,SLC,ITC,PTC,Q,qa,qs,qm,qd,qv,qh,nh,XV,YV,hits,paint,frame,now,txt,segs,spot,splane,arc,para,dot,bar,da,eqS,q4,scale}=LNF,f1=v=>v.toFixed(1),CC=[L1C,'#8a6a00',L2C,'#7433c9','#0f7f86','#b3472b','#55697a'];
// 2次式 [a, b, c] ＝ ax² ＋ bx ＋ c（係数は分数）
const pa=(p,q)=>p.map((v,i)=>qa(v,q[i])),ps=(p,q)=>p.map((v,i)=>qs(v,q[i])),pat=(p,x)=>(qv(p[0])*x+qv(p[1]))*x+qv(p[2]),Z=[Q(0),Q(0),Q(0)],same=(p,q)=>p.every((v,i)=>v[0]===q[i][0]&&v[1]===q[i][1]);
const pe=p=>{let o='';p.forEach((v,i)=>{if(!v[0])return;const n=Math.abs(v[0])===v[1]&&i<2?'':qh([Math.abs(v[0]),v[1]]);o+=(v[0]<0?(o?' − ':'−'):o?' ＋ ':'')+n+['<i class="v">x</i>²',XV,''][i]});return`${YV} ＝ ${o||0}`},ran=(a,b)=>`${qh(a)} ≦ ${XV} ≦ ${qh(b)}`;
const mrg=L=>{const o=[];for(const[a,b,p]of L)if(o.length&&same(o.at(-1)[2],p))o.at(-1)[1]=b;else o.push([a,b,p]);return o},uniq=(L,e)=>{const o=[];for(const v of L.filter(v=>v[0]>=0&&qv(v)<=qv(e)+1e-9).sort((a,b)=>qv(a)-qv(b)))if(!o.length||qv(v)-qv(o.at(-1))>1e-9)o.push(v);return o};
const YM=[8,12,16,20,24,32,40,48,64],axis=v=>YM.find(m=>m>=v-1e-9)||64;
const plot=(F,f,e,t)=>{const N=160,P=u=>{const L=[];for(let i=0;i<=N;i++){const x=u*i/N;L.push(`${f1(F.X(x))} ${f1(F.Y(f(x)))}`)}return'M'+L.join('L')};return`<path d="${P(e)}" fill="none" stroke="${L1C}" stroke-width="3" opacity=".28"/>`+(t>0?`<path d="${P(t)}" fill="none" stroke="${L1C}" stroke-width="6" stroke-linejoin="round"/>`:'')+dsh(F.X(t),F.Y(f(t)),F.X(t),372,'#8a9aa3',2)+dsh(F.X(t),F.Y(f(t)),70,F.Y(f(t)),'#8a9aa3',2)+now(F.X(t),F.Y(f(t)))};
// 中学で扱う式は y = ax²、y = ax + b、y = 一定 だけ。それ以外の区間が始まる所で止める
const inJH=p=>!p[0][0]||!p[1][0]&&!p[2][0],capOf=L=>{for(const s of L)if(!inJH(s[2]))return qv(s[0]);return qv(L.at(-1)[1])},upto=(L,e)=>L.filter(s=>qv(s[0])<e-1e-9),stopMsg='この先は、式が中学の範囲をこえるので、ここで止まります。';
const idx=(L,t)=>{const i=L.findIndex(s=>t<qv(s[1])-1e-9);return i<0?L.length-1:i};

/* ---- 1. 重なる図形 ---- */
{
// 動く図形：底辺 b、高さ h、上の辺は左はしから c1〜c2（三角形なら c1＝c2）。長方形：横 W、たて H
const M={k:0,b:6,h:6,c1:0,c2:0,W:8,H:6,thru:false,m:0,play:false,key:''},g=glide();
$('zqa1').innerHTML='<g></g><path id="zqah0" class="grab" fill="transparent" d=""/>'+['zqah1','zqah2','zqah3','zqah4'].map(h=>hitC(h,26)).join('');
const full=()=>M.thru?M.W+M.b:M.W,ekA=()=>[M.b,M.h,M.c1,M.c2,M.W,M.H,M.thru].join(),exA=()=>{const k=ekA();if(k!==EK){EK=k;EX=exact()}return EX},end=()=>capOf(exA());
// 右はしから u だけ左の所の高さ
const hgt=(u,G)=>{const r=G.b-G.c2,l=G.c1;if(u<0||u>G.b)return 0;return u<r?G.h*u/r:u<=G.b-l?G.h:l>1e-6?G.h*(G.b-u)/l:0};
const cuts=G=>{const r=G.b-G.c2,l=G.c1,o=[0,r,G.b-l,G.b];if(G.h>G.H){if(r>1e-6)o.push(r*G.H/G.h);if(l>1e-6)o.push(G.b-l*G.H/G.h)}return o.sort((a,b)=>a-b)};
// 重なりの形（左右のはしを u で表した点の列）と面積
const prof=(x,G)=>{const lo=Math.max(0,x-G.W),hi=Math.min(x,G.b);if(hi-lo<1e-9)return[];const e=1e-7,U=[lo,...cuts(G).filter(u=>u>lo+1e-6&&u<hi-1e-6),hi],o=[];U.forEach((u,i)=>{const a=Math.min(G.H,hgt(Math.max(0,u-e),G)),b=Math.min(G.H,hgt(Math.min(G.b,u+e),G));if(i)o.push([u,a]);if(i<U.length-1)o.push([u,b])});return o};
const area=(x,G)=>{const P=prof(x,G);let s=0;for(let i=1;i<P.length;i++)s+=(P[i][0]-P[i-1][0])*(P[i][1]+P[i-1][1])/2;return s};
// 式を分数で正確に求める：面積 ＝ F(x) − F(x−W)、F は右はしから測った面積
const exact=()=>{const b=M.b,h=Q(M.h),H=Q(M.H),r=b-M.c2,l=M.c1,R=[],put3=(u0,u1,k,e)=>{if(qv(u1)-qv(u0)>1e-9)R.push([u0,u1,k,e])},over=M.h>M.H;
 if(r){const k=qd(h,Q(r)),u=qd(qm(Q(r),H),h);if(over){put3(Q(0),u,k,Q(0));put3(u,Q(r),Q(0),H)}else put3(Q(0),Q(r),k,Q(0))}
 put3(Q(r),Q(b-l),Q(0),over?H:h);
 if(l){const k=qd(qs(Q(0),h),Q(l)),e=qd(qm(h,Q(b)),Q(l)),u=qs(Q(b),qd(qm(Q(l),H),h));if(over){put3(Q(b-l),u,Q(0),H);put3(u,Q(b),k,e)}else put3(Q(b-l),Q(b),k,e)}
 let S=Q(0);const P=R.map(([u,v,k,e])=>{const k2=qd(k,Q(2)),p=[k2,e,qs(S,qa(qm(k2,qm(u,u)),qm(e,u)))];S=qa(qa(qm(k2,qm(v,v)),qm(e,v)),p[2]);return[u,v,p]}),
 F=x=>x<=0?Z:x>=b?[Q(0),Q(0),S]:P.find(s=>x<=qv(s[1]))[2],sh=p=>{const w=Q(M.W);return[p[0],qs(p[1],qm(Q(2),qm(p[0],w))),qa(qs(qm(p[0],qm(w,w)),qm(p[1],w)),p[2])]},
 B=uniq([Q(0),...R.map(s=>s[1]),...[Q(0),...R.map(s=>s[1])].map(v=>qa(v,Q(M.W))),Q(full())],Q(full())),o=[];
 for(let i=1;i<B.length;i++){const x=(qv(B[i])+qv(B[i-1]))/2;o.push([B[i-1],B[i],ps(F(x),sh(F(x-M.W)))])}return mrg(o)};
let EX=null,EK='';
const step=dt=>{if(M.thru&&M.c2!==M.b)M.thru=false;const E=end();if(M.play){M.m+=dt*1.6;if(M.m>=E){M.m=E;M.play=false}}M.m=Math.min(M.m,E);const gk=g.step({b:M.b,h:M.h,c1:M.c1,c2:M.c2,W:M.W,H:M.H,s:M.thru?19:27},dt),ek=[M.b,M.h,M.c1,M.c2,M.W,M.H,M.thru].join(),k=[gk,ek,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;exA();
 const G=g.V,S=G.s,x=M.m,X=v=>40+(8+v)*S,Y0=318,Y=v=>Y0-v*S,ar=area(x,G),P=prof(x,G),pt=(u,y)=>`${f1(X(u))} ${f1(Y(y))}`,L0=x-G.b,body=`M${pt(L0,0)}L${pt(L0+G.c1,G.h)}L${pt(L0+G.c2,G.h)}L${pt(x,0)}Z`;
 let d='';for(let i=-8;X(i)<506;i++)d+=`M${f1(X(i))} 60V${Y0}`;for(let i=0;Y(i)>60;i++)d+=`M18 ${f1(Y(i))}H502`;
 let o=card(`図形が右へ動く（毎秒1cm）`)+`<path d="${d}" stroke="#d9e4ea" stroke-width="1"/><path d="M14 ${Y0}H506" stroke="${INK}" stroke-width="3"/><rect x="${f1(X(0))}" y="${f1(Y(G.H))}" width="${f1(G.W*S)}" height="${f1(G.H*S)}" fill="#fff" fill-opacity=".7"/><path d="${body}" fill="#bfe0f2" fill-opacity=".75"/>`;
 if(P.length)o+=`<path d="M${pt(x-P[0][0],0)}L${P.map(p=>pt(x-p[0],p[1])).join('L')}L${pt(x-P.at(-1)[0],0)}Z" fill="#ffb84d" stroke="${SLC}" stroke-width="3" stroke-linejoin="round"/>`;
 o+=`<path d="${body}" fill="none" stroke="${L1C}" stroke-width="4" stroke-linejoin="round"/><rect x="${f1(X(0))}" y="${f1(Y(G.H))}" width="${f1(G.W*S)}" height="${f1(G.H*S)}" fill="none" stroke="${INK}" stroke-width="4"/>`;
 if(x>.05&&x<=G.W+.01)o+=`<path d="M${X(0)} ${Y0+13}H${f1(X(x))}" stroke="${PTC}" stroke-width="4"/>`+(x>.9?oT(X(x/2),Y0+31,`${n1(x)}cm`,PTC,17):'');
 o+=`<path d="M${f1(X(L0))} ${Y0+45}H${f1(X(x))}" stroke="${L1C}" stroke-width="2.5"/>`+oT(X(L0+G.b/2),Y0+51,`${M.b}cm`,L1C,17)+oT(X(L0)-8,Y(G.h/2)+6,`${M.h}cm`,L1C,17,'end')+oT(X(G.W/2),Y(G.H)-(Math.abs(G.H-G.h)<1.2?24:10),`${M.W}cm`,INK,17)+oT(Math.min(512,X(G.W)+10),Y(G.H/2)+6,`${M.H}cm`,INK,17,X(G.W)>462?'end':'start');
 const rc=M.k===3,tz=M.k===4;o+=spot(X(L0+G.c2),Y(G.h),L1C,11)+spot(X(L0),Y0,L1C,11)+spot(X(G.W),Y(G.H),INK,11);
 o+=dkT(260,410,`重なった部分の面積 ${n1(ar)}cm²`,21,'middle','font-weight:900')+dkT(504,28,`${n1(x)}秒後`,22,'end','font-weight:900');paint('zqa1',o);
 $('zqah0').setAttribute('d',body);setC('zqah1',X(L0+G.c2),Y(G.h));setC('zqah2',-99,-99);setC('zqah3',X(L0),Y0);setC('zqah4',X(G.W),Y(G.H));
 const ss={b:M.b,h:M.h,c1:M.c1,c2:M.c2,W:M.W,H:M.H};let mx=0;for(let i=0;i<=64;i++)mx=Math.max(mx,area(E*i/64,ss));const ym=axis(mx),F=frame('時間と、重なった面積',E>8?16:8,E>8?2:1,ym,ym/4,'x（秒）','y（cm²）');$('zqa2').innerHTML=F.g+plot(F,v=>area(v,G),E,x);
 const on=x>.01&&x<E-.01,ci=idx(EX,x);segs('zqaeq',upto(EX,E).map(([a,b,p],i)=>[ran(a,b),pe(p),CC[i%7]]),on?ci:-1);
 [0,3,4].forEach(i=>press($('zqak'+i),i===M.k));press($('zqat0'),!M.thru);press($('zqat1'),M.thru);$('zqat1').disabled=M.c2!==M.b;txt('zqago',x>=E?'もう一度はじめから':M.play?'止める':x>0?'続きを動かす':'図形を動かす');setv('zqam',x/E*100,M.play);$('zqamo').textContent=n1(x)+'秒';
 const p=EX[on?ci:0][2],A=qv(p[0]),Bq=qv(p[1]),D=2*A*x+Bq;
 put('zqasay',x>=E-.01&&E<full()-.01?stopMsg:!on?'重なりの形が変わるたびに、式も変わります。頂点の○を動かして、図形の形を変えてみよう。':A>0&&!p[1][0]&&!p[2][0]?`重なりは<b>三角形</b>です。底辺は ${XV} cm、高さは ${(v=>v[0]===v[1]?XV:qh(v)+XV)(qm(p[0],Q(2)))} cm。どちらも${XV}に比例するので、面積は<b>${XV}の2乗に比例</b>します。`:!A&&!Bq?(p[2][0]?'重なりの形が<b>変わらない</b>ので、面積は一定です。':'重なりは、もうありません。'):!A?`高さが一定のまま、横の長さだけが変わるので、面積は<b>一定の割合</b>で${Bq>0?'ふえ':'へり'}ます（一次関数）。`:D>=0?(A>0?'面積は<b>ふえて</b>いき、ふえ方はだんだん<b>大きく</b>なります。':'面積は<b>ふえて</b>いきますが、ふえ方はだんだん<b>小さく</b>なります。'):'面積は<b>へって</b>いきます。')};
// 形は「前の辺がななめ（または垂直）、うしろの辺が垂直」だけ（c1 はいつも 0）
const sh=k=>{M.k=k;M.c1=0;if(k===0)M.c2=0;if(k===3)M.c2=M.b;if(k===4){M.b=Math.max(4,M.b);M.c2=Math.max(1,M.b-Math.min(4,M.b-1))}};
[0,3,4].forEach(k=>$('zqak'+k).onclick=()=>sh(k));[0,1].forEach(i=>$('zqat'+i).onclick=()=>{M.thru=!!i;M.play=false});
const cx=p=>(p.x-40)/g.V.s-8,cy=p=>(318-p.y)/g.V.s,R=Math.round,kind=()=>{M.k=M.c2===0?0:M.c2===M.b?3:4},fr=()=>g.free('b','h','c1','c2','W','H');
// 上の頂点：高さと左右の位置
dragOn('zqa1','zqah1',p=>{const L=M.m-M.b,h=clamp(cy(p),2,8);g.hold('h',h);M.h=R(h);const c=clamp(cx(p)-L,0,M.b);g.hold('c2',c);M.c2=R(c);kind()},()=>M.play=false,fr);
dragOn('zqa1','zqah2',p=>{const h=clamp(cy(p),2,8),c=clamp(cx(p)-(M.m-M.b),0,M.c2-1);g.hold('h',h);g.hold('c1',c);M.h=R(h);M.c1=R(c)},()=>M.play=false,fr);
let was=null;dragOn('zqa1','zqah3',p=>{const b=clamp(M.m-cx(p),was.k===4?3:2,8),B=R(b);g.hold('b',b);M.b=B;if(was.k===3){g.hold('c2',b);M.c2=B}else if(was.k===4)M.c2=clamp(R(was.c2*b/was.b),1,B-1)},()=>{M.play=false;was={b:M.b,k:M.k,c1:M.c1,c2:M.c2}},fr);
dragOn('zqa1','zqah4',p=>{const w=clamp(cx(p),3,8),h=clamp(cy(p),2,8);g.hold('W',w);g.hold('H',h);M.W=R(w);M.H=R(h)},()=>M.play=false,fr);
let gx0=0,mm=0;dragOn('zqa1','zqah0',p=>{M.m=clamp(mm+cx(p)-gx0,0,end())},p=>{M.play=false;gx0=cx(p);mm=M.m});
$('zqago').onclick=()=>{if(M.m>=end())M.m=0;M.play=!M.play;M.key=''};inp('zqam',v=>{M.play=false;M.m=v/100*end();M.key=''});
animate($('zqa1'),step);
parts.overlap={get:()=>({ki:M.k,bs:M.b,h:M.h,c1:M.c1,c2:M.c2,W:M.W,H:M.H,thru:M.thru,m:M.play?0:M.m}),start:d=>{if(d)Object.assign(M,{k:d.ki,b:d.bs,h:d.h,c1:d.c1,c2:d.c2,W:d.W,H:d.H,thru:d.thru,m:d.m});M.c1=0;if(M.c2>M.b)M.c2=M.b;M.k=M.c2===0?0:M.c2===M.b?3:4;if(M.c2!==M.b)M.thru=false;M.play=false;g.clear();M.key='';setv('zqam',M.m/end()*100,1);step(0)}};
}

/* ---- 2. 動く2点 ---- */
{
// A 左上、B 左下、C 右下、D 右上。座標は A を原点に、右へ w、下へ h
const M={w:6,h:6,sp:1,sq:1,mode:0,v:0,m:0,play:false,key:''},g=glide(),NM='ABCD',cor=(w,h)=>[[0,0],[0,h],[w,h],[w,0]],path=(w,h)=>{const[A,B,C,D]=cor(w,h);return M.mode?[[A,B],[B,C,D]]:[[A,B,C],[A,D,C]]};hits('zqb1',['zqbh3','zqbh2','zqbh1']);
const len=L=>{let s=0;for(let i=1;i<L.length;i++)s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);return s},pos=(L,s)=>{for(let i=1;i<L.length;i++){const d=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(s<=d+1e-9)return[L[i-1][0]+(L[i][0]-L[i-1][0])*s/d,L[i-1][1]+(L[i][1]-L[i-1][1])*s/d];s-=d}return L.at(-1)};
const full=(w=M.w,h=M.h)=>{const[a,b]=path(w,h);return Math.max(len(a)/M.sp,len(b)/M.sq)},exB=()=>{const k=[M.w,M.h,M.sp,M.sq,M.mode,M.v].join();if(k!==EK){EK=k;EX=exact()}return EX},end=()=>capOf(exB()),tri=(x,w,h)=>{const[a,b]=path(w,h),V=cor(w,h)[M.v],P=pos(a,M.sp*x),R=pos(b,M.sq*x);return[V,P,R]},area=(x,w,h)=>{const[V,P,R]=tri(x,w,h);return Math.abs((P[0]-V[0])*(R[1]-V[1])-(P[1]-V[1])*(R[0]-V[0]))/2};
// 点の座標を「a x ＋ b」の形で正確に表す
const lin=(L,sp,x)=>{let s0=0;for(let i=1;i<L.length;i++){const d=Math.abs(L[i][0]-L[i-1][0])+Math.abs(L[i][1]-L[i-1][1]);if(sp*x<s0+d){const u=[(L[i][0]-L[i-1][0])/d,(L[i][1]-L[i-1][1])/d];return[0,1].map(j=>[u[j]*sp,L[i-1][j]-u[j]*s0])}s0+=d}return L.at(-1).map(v=>[0,v])};
const exact=()=>{const[a,b]=path(M.w,M.h),V=cor(M.w,M.h)[M.v],br=(L,sp)=>{const o=[];let s=0;for(let i=1;i<L.length;i++){s+=Math.abs(L[i][0]-L[i-1][0])+Math.abs(L[i][1]-L[i-1][1]);o.push(Q(s,sp))}return o},ea=br(a,M.sp),eb=br(b,M.sq),E=qv(ea.at(-1))>qv(eb.at(-1))?ea.at(-1):eb.at(-1),B=uniq([Q(0),...ea,...eb],E),o=[];
 for(let i=1;i<B.length;i++){const x=(qv(B[i])+qv(B[i-1]))/2,P=lin(a,M.sp,x),R=lin(b,M.sq,x),d=(p,j)=>[p[j][0],p[j][1]-V[j]],mul=(p,q)=>[p[0]*q[0],p[0]*q[1]+p[1]*q[0],p[1]*q[1]],u=mul(d(P,0),d(R,1)),w=mul(d(P,1),d(R,0)),c=u.map((v,n)=>v-w[n]),sg=c[0]*x*x+c[1]*x+c[2]<0?-1:1;o.push([B[i-1],B[i],c.map(v=>Q(Math.round(v*sg),2))])}return mrg(o)};
let EX=null,EK='';
const step=dt=>{const E=end();if(M.play){M.m+=dt*1.5;if(M.m>=E){M.m=E;M.play=false}}M.m=Math.min(M.m,E);const gk=g.step({w:M.w,h:M.h},dt),ek=[M.w,M.h,M.sp,M.sq,M.mode,M.v].join(),k=[gk,ek,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;exB();
 const{w,h}=g.V,S=34,x0=260-w*S/2,y0=212-h*S/2,X=p=>x0+p[0]*S,Y=p=>y0+p[1]*S,x=M.m,[V,P,R]=tri(x,w,h),ar=area(x,w,h),C=cor(w,h),pl1=L=>'M'+L.map(p=>`${f1(X(p))} ${f1(Y(p))}`).join('L'),[a,b]=path(w,h);
 let o=card('2つの点が、同時に出発する')+`<path d="${pl1(C)}Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="${pl1([V,P,R])}Z" fill="#ffb84d" fill-opacity=".85" stroke="${SLC}" stroke-width="3" stroke-linejoin="round"/>`;
 // 通った道
 const go=(L,s,c)=>{const o=[L[0]];let u=0;for(let i=1;i<L.length;i++){const d=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(u+d<s)o.push(L[i]);u+=d}o.push(pos(L,s));return`<path d="${pl1(o)}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`};if(x>0)o+=go(a,M.sp*x,L1C)+go(b,M.sq*x,L2C);
 C.forEach((c,i)=>{const l=i<2?-1:1,u=i===0||i===3?-1:1;o+=(i===M.v?`<circle cx="${f1(X(c)+l*20)}" cy="${f1(Y(c)+u*16)}" r="16" fill="${SLC}"/><text x="${f1(X(c)+l*20)}" y="${f1(Y(c)+u*16+7)}" text-anchor="middle" style="fill:#fff;font-size:19px;font-weight:900">${NM[i]}</text>`:dkT(X(c)+l*20,Y(c)+u*16+7,NM[i],21))});
 o+=oT(X([0,0])-16,Y([0,h/2])+6,`${M.h}cm`,INK,17,'end')+dkT(X([w/2,0]),Y([0,h])+28,`${M.w}cm`,17);const pt=(p,s,c)=>`<circle cx="${f1(X(p))}" cy="${f1(Y(p))}" r="14" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${f1(X(p))}" y="${f1(Y(p)+6)}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:900">${s}</text>`;
 const hx=X([w,0])+44,hy=Y([0,h])+40;o+=`<g transform="translate(${f1(hx)} ${f1(hy)})"><circle r="15" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M-6 -6L6 6M6 -1V6H-1M-6 1V-6H1" fill="none" stroke="${INK}" stroke-width="2.5"/></g>`+pt(R,'Q',L2C)+pt(P,'P',L1C);
 o+=dkT(260,410,`三角形${NM[M.v]}PQの面積 ${n1(ar)}cm²`,21,'middle','font-weight:900')+dkT(504,28,`${n1(x)}秒後`,22,'end','font-weight:900');paint('zqb1',o);setC('zqbh1',X(P),Y(P));setC('zqbh2',X(R),Y(R));setC('zqbh3',hx,hy);
 let mx=0;for(let i=0;i<=64;i++)mx=Math.max(mx,area(E*i/64,M.w,M.h));const ym=axis(mx),F=frame('時間と面積',E>8?16:8,E>8?2:1,ym,ym/4,'x（秒）','y（cm²）');$('zqb2').innerHTML=F.g+plot(F,v=>area(v,w,h),E,x);
 const on=x>.01&&x<E-.01,ci=idx(EX,x);segs('zqbeq',upto(EX,E).map(([a,b,p],i)=>[ran(a,b),pe(p),CC[i%7]]),on?ci:-1);
 [0,1].forEach(i=>press($('zqbm'+i),M.mode===i));[1,2].forEach(i=>{press($('zqbp'+i),M.sp===i);press($('zqbq'+i),M.sq===i)});txt('zqbgo',x>=E?'もう一度はじめから':M.play?'止める':x>0?'続きを動かす':'2点を動かす');setv('zqbt',x/E*100,M.play);$('zqbto').textContent=n1(x)+'秒';
 const p=EX[ci][2];put('zqbsay',x>=E-.01&&E<full()-.01?stopMsg:!on?'点が<b>角を曲がる</b>か<b>止まる</b>と、式が変わります。進み方や速さを変えてみよう。':p.every(v=>!v[0])?'3つの点が一直線にならぶので、三角形は<b>できません</b>。':p[0][0]?`底辺と高さの<b>両方</b>が変わるので、<b>${XV}²</b>のある式になります。`:p[1][0]?'底辺と高さの<b>どちらか一方だけ</b>が変わると見られるので、<b>一次関数</b>になります。':'底辺も高さも変わらないので、面積は<b>一定</b>です。')};
const z=()=>{M.m=0;M.play=false;M.key=''};[0,1].forEach(i=>$('zqbm'+i).onclick=()=>{if(M.mode!==i){M.mode=i;z()}});[1,2].forEach(i=>{$('zqbp'+i).onclick=()=>{if(M.sp!==i){M.sp=i;z()}};$('zqbq'+i).onclick=()=>{if(M.sq!==i){M.sq=i;z()}}});
// P・Q：指にいちばん近い辺の上へ動かす
const dr=(h,i)=>dragOn('zqb1',h,p=>{const L=path(M.w,M.h)[i],sp=i?M.sq:M.sp,x=(p.x-(260-M.w*17))/34,y=(p.y-(212-M.h*17))/34;let best=null,s0=0;for(let j=1;j<L.length;j++){const a=L[j-1],b=L[j],d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=clamp(((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/d,0,d),q=[a[0]+(b[0]-a[0])*u/d,a[1]+(b[1]-a[1])*u/d],c=Math.hypot(q[0]-x,q[1]-y)+Math.abs(s0+u-Math.min(len(L),M.m*sp))*.02;if(!best||c<best[0])best=[c,s0+u];s0+=d}M.m=Math.min(end(),best[1]/sp)},()=>M.play=false);dr('zqbh1',0);dr('zqbh2',1);
let o0=null;dragOn('zqb1','zqbh3',p=>{const w=clamp(o0.w+(p.x-o0.x)/17,3,8),h=clamp(o0.h+(p.y-o0.y)/17,3,8);g.hold('w',w);g.hold('h',h);M.w=Math.round(w);M.h=Math.round(h)},p=>{M.play=false;o0={x:p.x,y:p.y,w:M.w,h:M.h}},()=>g.free('w','h'));
$('zqbgo').onclick=()=>{if(M.m>=end())M.m=0;M.play=!M.play;M.key=''};inp('zqbt',v=>{M.play=false;M.m=v/100*end();M.key=''});
animate($('zqb1'),step);
parts.twomove={get:()=>({w2:M.w,h2:M.h,sp:M.sp,sq:M.sq,mode:M.mode,v:M.v,m:M.play?0:M.m}),start:d=>{if(d)Object.assign(M,{w:d.w2,h:d.h2,sp:d.sp,sq:d.sq,mode:d.mode,v:0,m:d.m});M.play=false;g.clear();M.key='';setv('zqbt',M.m/end()*100,1);step(0)}};
}

/* ---- 3. 放物線と正方形 ---- */
{
const M={a:.5,t:2.5,cal:false,key:''},g=glide(),O=405,AV=[.5,1,2],lim=a=>Math.floor(Math.sqrt(12.6/a)*2)/2;hits('zqc1',['zqch1','zqch2']);
const step=dt=>{const gk=g.step({a:M.a,t:M.t},dt),k=[gk,M.a,M.t,M.cal].join();if(k===M.key)return;M.key=k;scale(30,30);const{a,t}=g.V,y=a*t*t,X=v=>310+v*30,Y=v=>O-v*30,A=q4(M.a),T=Q(Math.round(M.t*2),2),W=qm(Q(2),T),H=qm(A,qm(T,T)),eq=W[0]===H[0]&&W[1]===H[1],s=2/M.a;
 let o=splane(O)+para(a,O,L1C,6,13)+`<rect x="${f1(X(-t))}" y="${f1(Y(y))}" width="${f1(2*t*30)}" height="${f1(y*30)}" fill="${eq?'#ffd21f':'#ffe9c2'}" fill-opacity="${eq?.75:.65}" stroke="${eq?PTC:INK}" stroke-width="${eq?5:3}"/>`+bar(-t,y,t,y,O,ITC,6)+bar(t,0,t,y,O,SLC,6);
 const fs=r=>(r[1]>1?`${r[0]}/${r[1]}`:r[0]);o+=oT(310,Y(y)+(y>1.6?24:-12),fs(W),ITC,20)+oT(X(t)+(t>7?-12:12),Y(y/2)+7,fs(H),SLC,20,t>7?'end':'start')+dot(t,y,O,PTC)+dot(-t,y,O,PTC,9)+oT(X(t)+20,Y(y)-8,'A',PTC,21)+oT(X(-t)-18,Y(y)-8,'B',PTC,21)+oT(X(-t)-4,O+24,'C',INK,19)+oT(X(t)+4,O+24,'D',INK,19)+(eq?oT(310,Y(y/2)+(y>3?14:60),'正方形！',PTC,26):'');paint('zqc1',o);setC('zqch1',X(t),Y(y));setC('zqch2',X(-t),Y(y));
 $('zqceq').innerHTML=eqS(A);AV.forEach((v,i)=>press($('zqca'+i),v===M.a));cells('zqccell',[['Aの<i class="v">x</i>座標',qh(T)],['横 AB',`<span style="color:light-dark(${ITC},#b98aff)">${qh(W)}</span>`],['たて AD',`<span style="color:light-dark(${SLC},#ff9a3d)">${qh(H)}</span>`]]);press($('zqck'),M.cal);txt('zqck',M.cal?'計算をかくす':'計算で求める');$('zqcw').hidden=!M.cal;
 const p='<i class="v">p</i>',c=M.a===1?'':qh(A);$('zqcw').innerHTML=`Aの${XV}座標を ${p} とすると<br>横 ＝ 2${p}、たて ＝ ${c}${p}²<br>2${p} ＝ ${c}${p}²　→　${p}² − ${s===1?'':s}${p} ＝ 0<br>${p}（${p} − ${s}）＝ 0　→　${p} ＞ 0 だから <b>${p} ＝ ${s}</b>`;
 put('zqcsay',eq?`横もたても <b>${qh(W)}</b> で、<b>正方形</b>になりました。`:qv(W)>qv(H)?'今は<b>横のほうが長い</b>長方形です。点Aをどちらへ動かせば、正方形になるかな？':'今は<b>たてのほうが長い</b>長方形です。点Aをどちらへ動かせば、正方形になるかな？')};
for(const[h,s]of[['zqch1',1],['zqch2',-1]])dragOn('zqc1',h,p=>{const v=clamp((p.x-310)/30*s,.5,lim(M.a));g.hold('t',v);M.t=Math.round(v*2)/2},null,()=>g.free('t'));
AV.forEach((v,i)=>$('zqca'+i).onclick=()=>{M.a=v;M.t=Math.min(M.t,lim(v))});$('zqck').onclick=()=>M.cal=!M.cal;
animate($('zqc1'),step);
parts.insquare={get:()=>({k:M.a,t:M.t,cal:M.cal}),start:d=>{if(d){M.a=d.k;M.t=d.t;M.cal=d.cal}g.clear();M.key='';step(0)}};
}

/* ---- 4. バスと自転車 ---- */
{
const M={a:.25,v:5,m:0,play:false,key:''},g=glide(),D=144,TM=24,AV=[.25,.5],end=()=>Math.min(TM,Math.sqrt(D/M.a));
const step=dt=>{const E=end();if(M.play){M.m+=dt*(M.a>.3?2.2:3);if(M.m>=E){M.m=E;M.play=false}}const gk=g.step({a:M.a,v:M.v},dt),k=[gk,M.a,M.v,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;const{a,v}=g.V,t=M.m,bus=a*t*t,bk=v*t,tc=M.v/M.a,dc=M.v*tc,met=t>=tc-1e-6,RX=d=>82+d/D*366;
 let o=card('バスの出発と同時に、自転車が通りすぎる');for(const y of[200,320])o+=`<path d="M20 ${y}H504" stroke="#b9c6cd" stroke-width="12" stroke-linecap="round"/>`;for(let i=0;i<=D;i+=36)o+=`<path d="M${RX(i)} 208v10M${RX(i)} 328v10" stroke="${INK}" stroke-width="2"/>`+dkT(RX(i),356,i+'m',14);
 if(met)o+=`<path d="M${f1(RX(dc))} 92V340" stroke="${PTC}" stroke-width="3" stroke-dasharray="7 6"/>`+oT(clamp(RX(dc),70,440),84,'追いついた所',PTC,16);
 const bx=RX(bus),kx=RX(bk),w=x=>Math.cos(x),u=x=>Math.sin(x),rt=t*3;o+=`<g transform="translate(${f1(bx)} 194)"><rect x="-62" y="-48" width="70" height="40" rx="7" fill="#ff9a3d" stroke="${INK}" stroke-width="3"/><path d="M-54 -40h14v14h-14zM-36 -40h14v14h-14zM-18 -40h20v14h-20z" fill="#e8f6ff" stroke="${INK}" stroke-width="2"/><circle cx="-46" cy="-6" r="9" fill="${INK}"/><circle cx="-8" cy="-6" r="9" fill="${INK}"/></g>`+oT(bx-27,134,'バス',SLC,17);
 const wh=x=>`<g transform="translate(${x} -13)"><circle r="13" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${f1(-12*w(rt*2))} ${f1(-12*u(rt*2))}L${f1(12*w(rt*2))} ${f1(12*u(rt*2))}" stroke="${INK}" stroke-width="1.5"/></g>`;if(kx<530)o+=`<g transform="translate(${f1(kx)} 314)">${wh(-38)}${wh(-2)}<path d="M-38 -13L-26 -32H-8L-2 -13M-26 -32L-20 -13L-8 -32" fill="none" stroke="${L2C}" stroke-width="4" stroke-linejoin="round"/><path d="M-26 -36L-16 -56L-6 -38" fill="none" stroke="${L2C}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-13" cy="-68" r="9" fill="#ffe0c2" stroke="${INK}" stroke-width="2.5"/></g>`+oT(kx-18,230,'自転車',L2C,17);
 o+=dkT(504,60,`${n1(t)}秒後`,24,'end','font-weight:900')+dkT(260,400,`バス ${Math.round(bus)}m　　自転車 ${Math.round(bk)}m`,18,'middle','font-weight:900');$('zqd1').innerHTML=o;
 const F=frame('時間と、進んだ道のり',TM,4,D,36,'x（秒）','y（m）'),X=F.X,Y=F.Y,cv=(T)=>`<path d="M${X(0)} ${Y(0)}Q${f1(X(T/2))} ${Y(0)} ${f1(X(T))} ${f1(Y(a*T*T))}" fill="none" stroke="${SLC}" `,te=Math.min(TM,Math.sqrt(D/a)),ts=Math.min(t,D/v);let q=F.g+cv(te)+'stroke-width="3" opacity=".28"/>'+`<path d="M${X(0)} ${Y(0)}L${f1(X(Math.min(TM,D/v)))} ${f1(Y(Math.min(v*TM,D)))}" stroke="${L2C}" stroke-width="3" opacity=".28"/>`;
 if(t>0)q+=cv(Math.min(t,te))+'stroke-width="6"/>'+`<path d="M${X(0)} ${Y(0)}L${f1(X(ts))} ${f1(Y(v*ts))}" stroke="${L2C}" stroke-width="6"/>`;if(met)q+=dsh(X(tc),Y(dc),X(tc),372,PTC,2.5)+dsh(X(tc),Y(dc),70,Y(dc),PTC,2.5)+`<circle cx="${f1(X(tc))}" cy="${f1(Y(dc))}" r="11" fill="#ffd21f" stroke="${PTC}" stroke-width="5"/>`;
 q+=`<circle cx="${f1(X(ts))}" cy="${f1(Y(v*ts))}" r="7" fill="${L2C}" stroke="#fff" stroke-width="2"/><circle cx="${f1(X(t))}" cy="${f1(Y(Math.min(D,bus)))}" r="7" fill="${SLC}" stroke="#fff" stroke-width="2"/>`;$('zqd2').innerHTML=q;
 const A=q4(M.a);$('zqdeq').innerHTML=`<span style="color:${SLC}">バス　${eqS(A)}</span><br><span style="color:${L2C}">自転車　${YV} ＝ ${M.v}${XV}</span>`;AV.forEach((v,i)=>press($('zqda'+i),v===M.a));$('zqdvo').textContent=`秒速${M.v}m`;txt('zqdgo',t>=E?'もう一度はじめから':M.play?'止める':t>0?'続きを動かす':'出発する');setv('zqdt',t/E*100,M.play);$('zqdto').textContent=n1(t)+'秒';
 put('zqdsay',met?`追いつくのは、道のりが等しくなるとき。${qh(A)}${XV}² ＝ ${M.v}${XV} を解くと、${XV} ＝ 0、<b>${tc}</b>。出発のとき（0）をのぞいて、<b>${tc}秒後</b>、${dc}m の所です。`:'自転車は<b>一定の速さ</b>なので直線、バスは<b>だんだん速くなる</b>ので放物線です。バスが追いつくのは、グラフのどこかな？')};
const z=()=>{M.m=0;M.play=false;M.key=''};AV.forEach((v,i)=>$('zqda'+i).onclick=()=>{if(M.a!==v){M.a=v;z()}});inp('zqdv',v=>{if(v!==M.v){M.v=v;z()}},g.live('v'));$('zqdgo').onclick=()=>{if(M.m>=end())M.m=0;M.play=!M.play;M.key=''};inp('zqdt',v=>{M.play=false;M.m=v/100*end();M.key=''});
animate($('zqd1'),step);
parts.buschase={get:()=>({k:M.a,v:M.v,m:M.play?0:M.m}),start:d=>{if(d){M.a=d.k;M.v=d.v;M.m=d.m}M.play=false;g.clear();M.key='';setv('zqdv',M.v,1);setv('zqdt',M.m/end()*100,1);step(0)}};
}
}
