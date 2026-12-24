// 数学：データの比較（中2）
{
// 中央値は青（中1「データの活用」と同じ）、第1四分位数は緑、第3四分位数は紫、最小値・最大値はこい灰。オレンジは、いま動かしているもの
const BC='#1f6fd0',Q1C='#1f8a4c',Q3C='#7433c9',EC='#44596a',RC='#cf2438',OR='#e0782a',OT='#b04f00',GY='#8a9aa3',SB='#55697a',C5=[EC,Q1C,BC,Q3C,EC],N5=['最小値','第1四分位数','中央値','第3四分位数','最大値'],f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="2 8"';
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,sum=a=>a.reduce((p,q)=>p+q,0),num=v=>Number.isInteger(v)?v:v.toFixed(1);
const dot=(x,y,r,c,e='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" stroke="#fff" stroke-width="2.5" ${e}/>`;
// つかむ所。左右の矢じりで、横に動かせることを示す
const grip=(x,y,r)=>dot(x,y,r+3,OR)+[-1,1].map(s=>`<path d="M${f1(x+s*(r+9))} ${f1(y-7)}l${s*8} 7l${-s*8} 7Z" fill="${OR}"/>`).join('');
const inT=(x,y,s,c='#fff',z=16)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`;
// 両向きの矢印
const both=(a,b,y,c,w=5)=>ln(a,y,b,y,c,w)+(b-a>24?`<path d="M${f1(a-1)} ${y}l13 -8v16ZM${f1(b+1)} ${y}l-13 -8v16Z" fill="${c}"/>`:'')+ln(a,y-11,a,y+11,c,3)+ln(b,y-11,b,y+11,c,3);
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="bxs">${L.map((t,i)=>`<span${i===k?'':' class="bxh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const hit0=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at0=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
// 真ん中の値。人数が奇数のときの四分位数は、真ん中の1人をのぞいて前半と後半に分ける（中学の教科書の決め方）
const md=a=>(a[(a.length-1)>>1]+a[a.length>>1])/2,five=D=>{const s=[...D].sort((a,b)=>a-b),h=s.length>>1;return[s[0],md(s.slice(0,h)),md(s),md(s.slice(-h)),s.at(-1)]};
// 箱ひげ図。q は5つの値の x 座標、o は 箱・中央値の線・ひげ の出ぐあい（0〜1）
const box=(y,h,q,f='#bfe0f2',o=[1,1,1])=>{const[a,b,m,c,d]=q,u=h/2,w=o[2];let s='';
 if(w>.01)s+=ln(b,y,b+(a-b)*w,y,INK,3)+ln(c,y,c+(d-c)*w,y,INK,3)+(w>.95?ln(a,y-u*.55,a,y+u*.55,INK,3)+ln(d,y-u*.55,d,y+u*.55,INK,3):'');
 if(o[0]>.01)s+=`<rect x="${f1(b)}" y="${f1(y-u)}" width="${f1(Math.max(0,(c-b)*o[0]))}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 if(o[1]>.01)s+=ln(m,y-u,m,y-u+h*o[1],BC,5);return s};

/* 点を積み上げた図（中1「データの活用」と同じ部品）。M.D が値、M.sel が選んでいる点の番号。
   指で触れた所にいちばん近い点を選んで、左右に動かす（目盛りに合わせた値が M.D に入る） */
const stack=(svg,M,o)=>{
 const g=glide(),v=$(svg),n=M.D.length,P=[];let sp=o.sp,off=0,on=false;
 v.innerHTML='<g></g>'+M.D.map(()=>'<circle fill="transparent" class="grab"/>').join('');
 const hs=[...v.querySelectorAll('.grab')],pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());
 const S={g,P,clear:()=>g.clear(),
  step(dt){const h={},T={},mx=Math.max(...M.D.map(a=>M.D.filter(b=>b===a).length));T.sp=Math.min(o.sp,o.h/mx);
   for(const i of[...M.D.keys()].sort((a,b)=>(a===M.sel)-(b===M.sel))){const d=M.D[i];h[d]=(h[d]??-1)+1;T['x'+i]=d;T['y'+i]=h[d]}
   const k=g.step(T,dt);sp=g.V.sp;M.D.forEach((_,i)=>P[i]=[o.X(g.V['x'+i]),o.Y-o.r-3-g.V['y'+i]*sp]);
   hs.forEach((c,i)=>{c.setAttribute('cx',f1(P[i][0]));c.setAttribute('cy',f1(P[i][1]));c.setAttribute('r',i===M.sel?30:20)});return k}};
 v.addEventListener('pointerdown',e=>{if(!hs.includes(e.target))return;e.preventDefault();const p=pt(e),dd=i=>Math.hypot(P[i][0]-p.x,P[i][1]-p.y)-(i===M.sel?8:0);let b=0;for(let i=1;i<n;i++)if(dd(i)<dd(b))b=i;
  M.sel=b;on=true;off=P[b][0]-p.x;v.setPointerCapture(e.pointerId);setv(o.bar,M.D[b],1)});
 v.addEventListener('pointermove',e=>{if(!on)return;const x=clamp(o.inv(pt(e).x+off),o.min,o.max);g.hold('x'+M.sel,x);M.D[M.sel]=Math.round(x)||0;setv(o.bar,x,1)});
 const up=()=>{if(!on)return;on=false;g.free('x'+M.sel);setv(o.bar,M.D[M.sel],1)};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
 inp(o.bar,x=>{M.D[M.sel]=x},x=>x===null?g.free('x'+M.sel):g.hold('x'+M.sel,x));
 return S};
// 小さい順の番号（同じ値のときは、選んでいる点をあとにする）
const order=M=>[...M.D.keys()].sort((a,b)=>M.D[a]-M.D[b]||(a===M.sel)-(b===M.sel)||a-b);
// 11人のとき、5つの値を決めている人（0から数えて）
const KEY11=[0,2,5,8,10];

/* ---- 1. 四分位数 ---- */
{
// V は12人分の点数。はじめの n 人を使う
const B=[3,8,5,9,2,6,8,4,10,7,1,9],M={V:[...B],n:8,st:0,key:''},g=glide(),Y=196,wd=n=>Math.min(56,520/n);
$('bxa1').innerHTML='<g></g>';
const step=dt=>{const n=M.n,h=n>>1,odd=n%2,ids=[...Array(n).keys()].sort((a,b)=>M.V[a]-M.V[b]||a-b),s=ids.map(i=>M.V[i]),W=wd(n),T={w:W,sp:M.st?1:0,q:M.st>1?1:0};
 ids.forEach((c,j)=>{T['x'+c]=310+(j-(n-1)/2)*W;T['s'+c]=j<h?-1:j>=n-h?1:0});
 for(const q in g.V)if(!(q in T))delete g.V[q];for(const c of ids)if(!('x'+c in g.V)&&'w'in g.V){g.V['x'+c]=640;g.V['s'+c]=0}
 const k=[g.step(T,dt),M.V,n,M.st].join();if(k===M.key)return;M.key=k;
 const w=g.V.w,sp=g.V.sp,G=26,xs=ids.map(c=>g.V['x'+c]+g.V['s'+c]*G*sp),q=w*.43,F=five(s),e2=h%2===0,m1=e2?[h/2-1,h/2]:[(h-1)/2],m3=m1.map(j=>j+n-h),mm=odd?[h]:[h-1,h];
 let o=card()+tx(24,36,`${n}人の小テストの点数（小さい順）`,INK,20,'start');
 const cx1=(xs[0]+xs[h-1])/2,cx3=(xs[n-h]+xs[n-1])/2,op=(v,t)=>`<g opacity="${v.toFixed(2)}">${t}</g>`;
 if(!odd&&sp>.02)o+=op(sp,ln(310,Y-62,310,Y+58,BC,4,'stroke-dasharray="1 9"'));
 ids.forEach((c,j)=>{const up=odd&&j===h?sp*74:0,x=xs[j],y=Y-up,col=M.st&&mm.includes(j)?BC:M.st>1&&m1.includes(j)?Q1C:M.st>1&&m3.includes(j)?Q3C:null,full=col&&(j===h&&odd||(!e2&&(m1.includes(j)||m3.includes(j))));
  o+=`<rect x="${f1(x-q)}" y="${f1(y-38)}" width="${f1(q*2)}" height="76" rx="11" fill="${full?col:'#fff'}" stroke="${col||INK}" stroke-width="${col?4:2.5}"/>`+inT(x,y+11,M.V[c],full?'#fff':col&&!(mm.includes(j)&&!odd&&M.st>1&&!m1.includes(j)&&!m3.includes(j))?col:INK,f1(19+12*w/56))});
 if(M.st)o+=op(sp,(odd?tx(310,72,`真ん中の1人は、前半にも後半にも入れない`,BC,17):tx(310,Y-78,`真ん中の2つの平均　(${s[h-1]}＋${s[h]})÷2＝${num(F[2])}`,BC,18))+[[cx1,xs[0],xs[h-1],'前半'],[cx3,xs[n-h],xs[n-1],'後半']].map(([c,a,b,t])=>`<path d="M${f1(a-q)} ${Y+52}v10H${f1(b+q)}v-10" fill="none" stroke="${SB}" stroke-width="3" stroke-linejoin="round"/>`+tx(c,Y+86,`${t} ${h}人`,SB,18)).join(''));
 if(M.st>1)o+=op(g.V.q,[[cx1,m1,Q1C],[cx3,m3,Q3C]].map(([c,m,col])=>tx(c,Y+122,e2?`(${s[m[0]]}＋${s[m[1]]})÷2`:`真ん中は${m[0]-(m===m3?n-h:0)+1}人目`,col,18)).join(''));
 // 3つの値
 o+=[[116,Q1C,'第1四分位数',1,2],[310,BC,'中央値',2,1],[504,Q3C,'第3四分位数',3,2]].map(([x,c,t,i,a])=>{const on=M.st>=a;return`<rect x="${x-90}" y="342" width="180" height="88" rx="14" fill="#fff" stroke="${on?c:'#cfdae0'}" stroke-width="${on?3:2}"/>`+tx(x,369,t,on?c:GY,19)+(on?tx(x,412,num(F[i])+'点',c,34):tx(x,410,'？',GY,30))}).join('');
 $('bxa1').firstChild.innerHTML=o;
 setv('bxan',n);$('bxano').textContent=`${n}人（${odd?'奇数':'偶数'}）`;put('bxago',['真ん中で2つに分ける','前半と後半の、真ん中を見る','はじめに戻す'][M.st]);
 stk('bxasay',['小さい順に並べたデータを、<b>人数が同じ</b>になるように4つに分けます。まず、真ん中で2つに分けよう。','真ん中の値が<b class="bxme">中央値</b>です。人数が<b>偶数</b>のときは、ちょうど半分ずつに分かれます。','真ん中の値が<b class="bxme">中央値</b>です。人数が<b>奇数</b>のときは、<b>真ん中の1人をのぞいて</b>、前半と後半に分けます。','前半の真ん中が<b class="bx1st">第1四分位数</b>、後半の真ん中が<b class="bx3rd">第3四分位数</b>です。中央値は第2四分位数ともいい、3つ合わせて<b>四分位数</b>といいます。人数を変えて、分け方を確かめよう。'],M.st===0?0:M.st===2?3:odd?2:1)};
$('bxago').onclick=()=>M.st=(M.st+1)%3;inp('bxan',v=>M.n=v);
$('bxard').onclick=()=>{let F;do{M.V=B.map(()=>1+Math.floor(Math.random()*10));F=five(M.V.slice(0,M.n))}while(F[1]===F[2]||F[2]===F[3]||F[3]-F[1]<2)};
animate($('bxa1'),step);
parts.quartile={get:()=>({V:[...M.V],n:M.n,st:M.st}),start:d=>{if(d){M.V=[...d.V];M.n=d.n;M.st=d.st}g.clear();M.key='';setv('bxan',M.n,1);step(0)}};
}

/* ---- 2. 箱ひげ図のつくり ---- */
{
const D0=[1,3,4,4,5,6,7,7,8,9,10],TG=[[2,3,5,8,9],[1,6,8,9,10],[2,3,4,6,10],[1,5,6,7,10]],M={D:[...D0],sel:10,st:3,md:0,tg:0,key:''},Y=184,X=v=>60+v*50,SX=[67,188.5,310,431.5,553],YB=262,g=glide();
const S=stack('bxb1',M,{sp:28,h:138,r:13,X,inv:x=>(x-60)/50,Y,min:0,max:10,bar:'bxbv'});
const step=dt=>{const od=order(M),F=KEY11.map(i=>M.D[od[i]]),tg=TG[M.tg],qz=M.md===1,T={b:+(M.st>0),m:+(M.st>1),w:+(M.st>2)};tg.forEach((v,i)=>T['t'+i]=v);const gk=g.step(T,dt),k=[S.step(dt),gk,M.D,M.sel,M.st,M.md,M.tg].join();if(k===M.key)return;M.key=k;
 const q=KEY11.map(i=>S.P[od[i]][0]),hit=F.map((v,i)=>v===tg[i]),win=qz&&hit.every(Boolean);let o=card()+tx(24,34,'11人の小テストの点数（10点満点）',INK,20,'start');
 // 点から箱へ、箱から名前へ
 q.forEach((x,i)=>{o+=ln(x,S.P[od[KEY11[i]]][1],x,Y,C5[i],3,ds)+(qz?'':ln(x,Y+36,x,YB-26,C5[i],3,ds))});
 o+=ln(40,Y,582,Y,INK,3);for(let v=0;v<=10;v++)o+=ln(X(v),Y-5,X(v),Y+5,INK,2.5)+tx(X(v),Y+28,v,INK,18);o+=tx(4,Y+28,'（点）',SB,16,'start');
 od.forEach((i,j)=>{const[x,y]=S.P[i],n=KEY11.indexOf(j);if(i===M.sel)return;o+=dot(x,y,14.5,n<0?'#a9b8c1':C5[n])+inT(x,y+6,j+1)});
 {const[x,y]=S.P[M.sel],j=od.indexOf(M.sel),n=KEY11.indexOf(j);o+=grip(x,y,12)+(n<0?'':`<circle cx="${f1(x)}" cy="${f1(y)}" r="15.5" fill="none" stroke="${C5[n]}" stroke-width="4"/>`)+inT(x,y+6,j+1)}
 // お手本に合わせる：上がお手本、下が自分の図。点線は、お手本の5つの値の位置
 if(qz){const t=tg.map((_,i)=>X(g.V['t'+i]));if(win)o+=`<rect x="4" y="222" width="612" height="104" rx="14" fill="#d5efdf"/>`;o+=tx(4,251,'お手本',OT,17,'start')+tx(4,307,'自分',INK,17,'start')+box(245,34,t,'#ffe2a8');t.forEach((x,i)=>o+=ln(x,i%4?266:258,x,322,OR,2.5,'stroke-dasharray="2 6"'));
  o+=box(301,34,q);SX.forEach((x,i)=>o+=`<rect x="${x-57}" y="346" width="114" height="92" rx="12" fill="${hit[i]?'#d5efdf':'#fff'}" stroke="${hit[i]?Q1C:'#c3ced4'}" stroke-width="2.5"/>`+tx(x,370,N5[i],C5[i],i%2?17:18)+tx(x-14,416,F[i]+'点',INK,26)+(hit[i]?`<circle cx="${x+36}" cy="407" r="10" fill="none" stroke="${Q1C}" stroke-width="4.5"/>`:`<path d="M${x+28} 399l16 16M${x+44} 399l-16 16" stroke="${RC}" stroke-width="4.5" stroke-linecap="round"/>`))}
 else{
 q.forEach((x,i)=>o+=ln(x,YB+(i%4?25:14),SX[i],352,C5[i],2.5,'opacity=".55"'));
 o+=box(YB,48,q,'#bfe0f2',[g.V.b,g.V.m,g.V.w]);
 q.forEach((x,i)=>{if(M.st<3&&!(M.st>1&&i===2)&&!(M.st>0&&(i===1||i===3)))o+=ln(x,YB-12,x,YB+12,C5[i],5)});
 SX.forEach((x,i)=>o+=`<rect x="${x-57}" y="352" width="114" height="80" rx="12" fill="#fff" stroke="${C5[i]}" stroke-width="2.5"/>`+tx(x,378,N5[i],C5[i],i%2?17:18)+tx(x,418,F[i]+'点',C5[i],29))}
 $('bxb1').firstChild.innerHTML=o;
 const v=M.D[M.sel];setv('bxbv',v);$('bxbvo').textContent=v+'点';press($('bxbm0'),!qz);press($('bxbm1'),qz);put('bxbgo',qz?'別のお手本にする':['箱をかく','中央値の線をひく','ひげをのばす','かき方を1つずつ見る'][M.st]);
 const ng=hit.indexOf(false);
 if(qz)stk('bxbsay',[`お手本と合っていないのは、<b>${ng<0?N5[1]:N5[ng]}</b>です。小さいほうから何番目の人を動かせばよいかな？　<b>どの点も指で動かせます</b>。○が5つそろえば完成です。`,`<b>完成！　お手本と同じ図になりました。</b> 同じ図になる点の並べ方は、ほかにもあります。図を変えずに、灰色の点を動かせるかな？`],win?1:0);
 else stk('bxbsay',['点の中の数は、小さいほうからの順番です。まず、<b>5つの値</b>に印をつけます。','<b class="bx1st">第1四分位数</b>から<b class="bx3rd">第3四分位数</b>までを<b>箱</b>にします。','箱の中に、<b class="bxme">中央値</b>の線をひきます。箱の真ん中になるとはかぎりません。','箱の左右から、最小値と最大値まで<b>ひげ</b>をのばして完成です。灰色の点を少し動かしても、図は変わりません。<b>順番が入れかわる</b>まで動かすと、どうなるかな？'],M.st)};
$('bxbgo').onclick=()=>{if(M.md)M.tg=(M.tg+1)%TG.length;else M.st=(M.st+1)%4};[0,1].forEach(i=>$('bxbm'+i).onclick=()=>{M.md=i;M.st=3});
animate($('bxb1'),step);
parts.boxmake={get:()=>({D:[...M.D],sel:M.sel,st:M.st,md:M.md,tg:M.tg}),start:d=>{if(d){M.D=[...d.D];M.sel=d.sel;M.st=d.st;M.md=d.md;M.tg=d.tg}S.clear();g.clear();M.key='';setv('bxbv',M.D[M.sel],1);step(0)}};
}

/* ---- 3. 範囲と四分位範囲 ---- */
{
const D0=[2,3,4,4,5,6,6,7,8,8,10],M={D:[...D0],sel:10,key:''},Y=176,X=v=>50+v*26,YB=248,G=glide(),A0=[2,4,6,8,10];
const S=stack('bxc1',M,{sp:25,h:128,r:11,X,inv:x=>(x-50)/26,Y,min:0,max:20,bar:'bxcv'});
const step=dt=>{const F=five(M.D),T={};F.forEach((v,i)=>T['f'+i]=v);const gk=G.step(T,dt),k=[S.step(dt),gk,M.D,M.sel].join();if(k===M.key)return;M.key=k;
 const q=KEY11.map((_,i)=>X(G.V['f'+i])),r=F[4]-F[0],ir=F[3]-F[1];let o=card()+tx(24,34,'11人が1か月に読んだ本の冊数',INK,20,'start');
 o+=`<rect x="${f1(q[1])}" y="52" width="${f1(q[3]-q[1])}" height="${388-52}" fill="#ffe9c9"/>`;
 o+=ln(30,Y,586,Y,INK,3);for(let v=0;v<=20;v++)o+=ln(X(v),Y-4,X(v),Y+4,INK,2)+(v%2?'':tx(X(v),Y+26,v,INK,17));o+=tx(614,Y+48,'（冊）',SB,16,'end');
 M.D.forEach((d,i)=>{if(i!==M.sel)o+=dot(...S.P[i],12.5,d>=F[1]&&d<=F[3]?'#c98a2b':'#8fa1ac')});o+=grip(...S.P[M.sel],11);
 o+=box(YB,44,q);
 // 2つの矢印。点線は、はじめの長さ
 const ar=(a,b,y,c,s,w,p)=>ln(X(a),y-17,X(b),y-17,c,2.5,'stroke-dasharray="3 6" opacity=".6"')+both(p[0],p[1],y,c)+(p[1]<400?tx(p[1]+16,y+7,`${s} ${w}冊`,c,21,'start'):tx(p[1]-4,y+31,`${s} ${w}冊`,c,21,'end'));
 o+=ln(q[0],YB+14,q[0],308,RC,2,ds)+ln(q[4],YB+14,q[4],308,RC,2,ds)+ar(A0[0],A0[4],320,RC,'範囲',r,[q[0],q[4]])+ar(A0[1],A0[3],388,OT,'四分位範囲',ir,[q[1],q[3]])+tx(24,434,'点線は、はじめの長さ',SB,16,'start');
 $('bxc1').firstChild.innerHTML=o;
 put('bxccell',`<div>範囲<br>最大値−最小値<b class="bxr">${F[4]}−${F[0]}＝${r}</b></div><div>四分位範囲<br>第3−第1四分位数<b style="color:light-dark(#b04f00,#ff9a3d)">${F[3]}−${F[1]}＝${ir}</b></div>`);
 const v=M.D[M.sel];setv('bxcv',v);$('bxcvo').textContent=v+'冊';$('bxcgo').textContent=v===20?'オレンジの人を10冊に戻す':'オレンジの人を20冊にする';
 stk('bxcsay',['<b>四分位範囲</b>は、箱の長さです。真ん中あたりに集まる<b>約半分の人</b>が、どれくらい散らばっているかを表します。','<b class="bxr">範囲</b>は大きくのびたのに、<b>四分位範囲は変わっていません</b>。はしの1人が離れても、真ん中あたりの人は動かないからです。','四分位範囲も少し変わりました。順番が入れかわって、第1・第3四分位数になる人が変わったからです。'],ir!==4||F[1]!==4?2:r>=12?1:0)};
$('bxcgo').onclick=()=>{M.D[M.sel]=M.D[M.sel]===20?10:20;setv('bxcv',M.D[M.sel],1)};
animate($('bxc1'),step);
parts.iqr={get:()=>({D:[...M.D],sel:M.sel}),start:d=>{if(d){M.D=[...d.D];M.sel=d.sel}S.clear();G.clear();M.key='';setv('bxcv',M.D[M.sel],1);step(0)}};
}

/* ---- 4. 箱の長さと人数 ---- */
{
const PR=[[3,8,13,28,56],[4,25,30,35,56],[4,32,47,52,57]],M={F:[5,14,20,44,56],on:false,key:''},g=glide(),X=v=>46+v*8.8,DC=['#4f9fd3','#e0982f','#3f9f68','#a06bd6'],LC=['#d6eaf7','#fdecc9','#d8f0e0','#eadffa'],NM=['左のひげ','箱の左側','箱の右側','右のひげ'],YD=262,YB=312;
$('bxd1').innerHTML='<g></g>'+[0,1,2,3,4].map(i=>hit0('bxdh'+i,24)).join('');
// 40人の位置。境目の両どなりの人を同じだけ離すので、四分位数がちょうど境目の値になる
const place=F=>{const w=[0,1,2,3].map(i=>F[i+1]-F[i]),e=[0,...[1,2,3].map(i=>.06*Math.min(w[i-1],w[i])),0],P=[];for(let s=0;s<4;s++){const a=F[s]+e[s],b=F[s+1]-e[s+1];for(let i=0;i<10;i++)P.push(a+(b-a)*i/9)}return P};
const lev=P=>{const L=[];P.forEach((x,i)=>{let l=0;while(P.some((z,j)=>j<i&&L[j]===l&&(x-z)*8.8<14.5))l++;L.push(l)});return L};
const step=dt=>{const T={on:+M.on};M.F.forEach((v,i)=>T['f'+i]=v);lev(place(M.F)).forEach((l,i)=>T['l'+i]=l);const k=[g.step(T,dt),M.F,M.on].join();if(k===M.key)return;M.key=k;
 const F=M.F.map((_,i)=>g.V['f'+i]),q=F.map(X),on=g.V.on;let o=card()+tx(24,34,'40人の通学時間',INK,20,'start');
 // 上の4つのマスは同じ幅。下の区間とつなぐ
 for(let s=0;s<4;s++){const a=46+s*132,b=a+132;o+=`<path d="M${a+3} 96H${b-3}L${f1(q[s+1])} 152V${YB+30}H${f1(q[s])}V152Z" fill="${LC[s]}"/><rect x="${a+3}" y="50" width="126" height="46" rx="10" fill="${DC[s]}"/>`+inT(a+66,81,M.on?'10人':'？人','#fff',24)}
 if(on>.02)o+=`<g opacity="${on.toFixed(2)}">${place(F).map((v,i)=>dot(X(v),YD-g.V['l'+i]*14.5,7.5,DC[Math.floor(i/10)],'style="stroke-width:1.5"')).join('')}</g>`;
 o+=box(YB,46,q,'#fff');
 o+=ln(30,366,586,366,INK,3);for(let v=0;v<=60;v+=10)o+=ln(X(v),366,X(v),373,INK,2.5)+tx(X(v),394,v,INK,17);o+=tx(612,352,'（分）',SB,16,'end');
 q.forEach((x,i)=>{o+=dot(x,YB,9,OR)+[-1,1].map(s=>`<path d="M${f1(x+s*11)} ${YB-5}l${s*6} 5l${-s*6} 5Z" fill="${OR}"/>`).join('');at0('bxdh'+i,x,YB)});
 o+=tx(310,430,'オレンジの丸を左右に動かすと、箱とひげがのびちぢみする',SB,17);
 $('bxd1').firstChild.innerHTML=o;$('bxdgo').textContent=M.on?'中の人をかくす':'中の40人を見る';press($('bxdgo'),M.on);
 PR.forEach((p,i)=>press($('bxdp'+i),p.join()===M.F.join()));
 const w=[0,1,2,3].map(i=>M.F[i+1]-M.F[i]),mx=w.indexOf(Math.max(...w)),mn=w.indexOf(Math.min(...w));
 stk('bxdsay',['箱やひげの<b>長さ</b>は、4つともちがいます。長い所ほど、人が多いのかな？　予想してから、ボタンを押そう。',`いちばん長いのは「${NM[mx]}」、いちばん短いのは「${NM[mn]}」です。でも、人数はどちらも<b>10人</b>（25%）です。長い所は<b>まばら</b>で、短い所は<b>こみ合って</b>います。`,'4つの長さが同じときも、人数は<b>10人</b>ずつです。オレンジの丸を動かして、長さを変えてみよう。'],!M.on?0:w[mx]===w[mn]?2:1)};
$('bxdgo').onclick=()=>M.on=!M.on;PR.forEach((p,i)=>$('bxdp'+i).onclick=()=>M.F=[...p]);
M.F.forEach((_,i)=>{let off=0;dragOn('bxd1','bxdh'+i,p=>{const v=clamp((p.x+off-46)/8.8,i?M.F[i-1]+5:0,i<4?M.F[i+1]-5:60);g.hold('f'+i,v);M.F[i]=Math.round(v)},p=>off=X(M.F[i])-p.x,()=>g.free('f'+i))});
animate($('bxd1'),step);
parts.boxcount={get:()=>({F:[...M.F],on:M.on}),start:d=>{if(d){M.F=[...d.F];M.on=d.on}g.clear();M.key='';step(0)}};
}

/* ---- 5. ヒストグラムと箱ひげ図 ---- */
{
// 山の頂上の位置 p、広がり s（0.5〜1）から40人分のデータを作る。頂上から遠いほうのすそが長くなる
const nq=u=>{let a=-4,b=4;for(let i=0;i<40;i++){const m=(a+b)/2,t=1/(1+.2316419*Math.abs(m)),d=.3989423*Math.exp(-m*m/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));(m>0?1-d:d)<u?a=m:b=m}return a};
const Z=Array.from({length:801},(_,i)=>nq(clamp(i/800,.0005,.9995))),z=u=>{const i=clamp(u,0,1)*800,j=Math.min(799,Math.floor(i));return Z[j]+(Z[j+1]-Z[j])*(i-j)};
const make=(p,s,two)=>Array.from({length:40},(_,i)=>{if(two){const h=i<20;return(h?12.5:37.5)+z(((i%20)+.5)/20)*4.6*s}const a=s*(p-1)/2.55,b=s*(49-p)/2.55,u=(i+.5)/40,w=a/(a+b);return u<w?p+a*z(u/w/2):p+b*z(.5+(u-w)/(1-w)/2)});
const cnt=D=>{const F=Array(10).fill(0);D.forEach(v=>F[clamp(Math.floor(v/5),0,9)]++);return F};
const QS=[{L:[[38,.9],[12,.9],[25,.9]],a:1,t:'山が<b>左</b>にあるので、箱も左に寄ります。右のすそが長いので、<b>右のひげが長く</b>なります。'},{L:[[25,.5],[13,1],[25,1]],a:0,t:'山が<b>せまい所に集まっている</b>ので、箱もひげも<b>短く</b>なります。'},{L:[[12,.9],[25,.6],[25,1,1]],a:2,t:'左右の2つの山に人が分かれているので、<b>箱が長く</b>なります。'},{L:[[13,.6],[25,1],[37,.6]],a:2,t:'山が<b>右</b>にあるので、箱も右に寄ります。左のすそが長いので、<b>左のひげが長く</b>なります。'}];
const M={p:14,s:9,two:false,md:0,i:0,ch:-1,key:''},g=glide(),X=v=>60+v*10.4;
$('bxe1').innerHTML='<g></g>'+hit0('bxeh',34);
const step=dt=>{const Q=QS[M.i],qz=M.md===1,D=qz?make(...Q.L[Q.a]):make(g.R.p??M.p,M.s/10,M.two),C=cnt(D),F=five(D),mx=Math.max(...C),top=mx<=10?10:20,T={top,Y:qz?188:236,H:qz?130:178,p:M.two||qz?25:M.p};C.forEach((v,i)=>T['c'+i]=v);F.forEach((v,i)=>T['f'+i]=v);
 const k=[g.step(T,dt),M.p,M.s,M.two,M.md,M.i,M.ch].join();if(k===M.key)return;M.key=k;
 const Y=g.V.Y,U=g.V.H/g.V.top,h=i=>g.V['c'+i]*U,q=F.map((_,i)=>X(g.V['f'+i]));let o=card()+tx(24,34,'40人の通学時間',INK,20,'start')+tx(600,34,'たては人数（人）',SB,16,'end');
 for(let v=0;v<=top;v+=5)if(Y-v*U>48)o+=ln(60,Y-v*U,580,Y-v*U,'#d3dfe6',1.5)+tx(50,Y-v*U+6,v,SB,16,'end');
 for(let i=0;i<10;i++)if(h(i)>.3)o+=`<rect x="${X(i*5)}" y="${f1(Y-h(i))}" width="52" height="${f1(h(i))}" fill="#a9d5ef" stroke="${INK}" stroke-width="2.5"/>`;
 o+=ln(50,Y,590,Y,INK,3);for(let v=0;v<=50;v+=10)o+=ln(X(v),Y,X(v),Y+7,INK,2.5)+tx(X(v),Y+27,v,INK,17);o+=tx(4,Y+27,'（分）',SB,16,'start');
 if(!qz){[1,2,3].forEach(i=>o+=ln(q[i],Y+36,q[i],298,C5[i],3,ds)+ln(q[i],Y-4,q[i],Y-g.V.H*.92,C5[i],3,'stroke-dasharray="2 8" opacity=".75"'));o+=box(328,54,q);
  o+=tx((q[1]+q[3])/2,384,'この箱の中に、約半分の人',SB,17);
  if(!M.two){const x=X(g.V.p),c=Math.floor(g.V.p/5),yy=Y-Math.max(...[-1,0,1].map(j=>c+j<0||c+j>9||Math.abs(g.V.p-(c+j+.5)*5)>4.6?0:h(c+j)),20)-21;o+=grip(x,yy,11);at0('bxeh',x,yy)}
  o+=tx(310,428,M.two?'山が2つある':`${F[2]-F[0]>1.35*(F[4]-F[2])?'左のすそが長い → 左のひげが長い':F[4]-F[2]>1.35*(F[2]-F[0])?'右のすそが長い → 右のひげが長い':'左右が同じような形 → ひげも同じくらい'}`,OT,19)}
 else Q.L.forEach((l,i)=>{const y=264+i*62,ok=M.ch>=0&&i===Q.a;o+=ok?`<rect x="10" y="${y-28}" width="600" height="56" rx="12" fill="#d5efdf"/>`:'';o+=tx(32,y+8,'アイウ'[i],ok?Q1C:INK,24)+box(y,36,five(make(...l)).map(X))});
 $('bxe1').firstChild.innerHTML=o;$('bxeh').style.display=qz||M.two?'none':'';
 press($('bxem0'),!qz);press($('bxem1'),qz);for(const e of['bxea','bxeb','bxe2'])$(e).hidden=qz;for(const e of['bxeq','bxec','bxenx'])$(e).hidden=!qz;
 $('bxep').disabled=M.two;setv('bxep',M.p);setv('bxes',M.s);$('bxepo').textContent=M.two?'―':M.p<20?'左より':M.p>30?'右より':'真ん中あたり';$('bxeso').textContent=M.s<7?'せまい':M.s>8?'広い':'ふつう';
 put('bxe2',M.two?'山を1つに戻す':'山を2つにする');put('bxeq',`<small>問題 ${M.i+1}／${QS.length}</small>このヒストグラムと同じデータの箱ひげ図は、どれ？`);
 [0,1,2].forEach(i=>{const e=$('bxec'+i);e.classList.toggle('ok',M.ch>=0&&i===Q.a);e.classList.toggle('ng',i===M.ch&&i!==Q.a);e.disabled=M.ch>=0});$('bxenx').disabled=M.ch<0;$('bxenx').textContent=M.i<QS.length-1?'次の問題':'もう一度、はじめから';
 if(qz)put('bxesay',M.ch<0?'山の<b>位置</b>と<b>広がり</b>を見て、箱の位置と長さを考えよう。':`<b>${M.ch===Q.a?'正解！':'おしい！　正解は「'+'アイウ'[Q.a]+'」です。'}</b> ${Q.t}`);
 else put('bxesay',M.two?'人が左右に分かれているので、箱が長くなります。でも、<b>箱ひげ図だけを見ても、山が2つあることは分かりません</b>。':'山が高い所には人が集まっているので、<b>箱はその近く</b>にきます。山の<b>広がり</b>をせまくすると、箱はどうなるかな？')};
inp('bxep',v=>M.p=v,g.live('p'));inp('bxes',v=>M.s=v);$('bxe2').onclick=()=>{M.two=!M.two;g.free('p')};
$('bxem0').onclick=()=>M.md=0;$('bxem1').onclick=()=>{M.md=1;M.ch=-1;g.free('p')};[0,1,2].forEach(i=>$('bxec'+i).onclick=()=>{if(M.ch<0)M.ch=i});$('bxenx').onclick=()=>{M.i=(M.i+1)%QS.length;M.ch=-1};
{let off=0;dragOn('bxe1','bxeh',p=>{const v=clamp((p.x+off-60)/10.4,8,42);g.hold('p',v);M.p=Math.round(v);setv('bxep',v,1)},p=>off=X(M.p)-p.x,()=>g.free('p'))}
animate($('bxe1'),step);
parts.boxhist={get:()=>({p:M.p,s:M.s,two:M.two,md:M.md,q:M.i}),start:d=>{if(d){M.p=d.p;M.s=d.s;M.two=d.two;M.md=d.md;M.i=d.q}M.ch=-1;g.clear();M.key='';setv('bxep',M.p,1);setv('bxes',M.s,1);step(0)}};
}

/* ---- 6. くらべる ---- */
{
// どのクラスも40人。10人ずつ4つに分かれる
const K=[[25,40,55,60,95],[30,50,65,75,85],[10,35,50,80,100]],NM='ABC',FC=['#bfe0f2','#fbd9b8','#cfeabf'];
const QS=[
 {q:'60点以上の人が<b>20人以上</b>いるのは？',a:1,t:60,y:'B組の<b class="bxme">中央値</b>は65点です。線を60点に合わせると、中央値が線より右にあるので、60点以上の人は半分（20人）以上います。',h:'線を60点に合わせて、<b class="bxme">中央値</b>が線より右にあるクラスを探そう。'},
 {q:'80点以上の人が<b>10人以上</b>いるのは？',a:2,t:80,y:'C組の<b class="bx3rd">第3四分位数</b>は80点です。80点以上の人は、4分の1（10人）以上います。A組は最大値が95点でも、80点以上の人は10人以下です。',h:'線を80点に合わせよう。最大値ではなく、<b>箱の右はし</b>（第3四分位数）とくらべます。'},
 {q:'50点以上の人が<b>30人以上</b>いるのは？',a:1,t:50,y:'B組の<b class="bx1st">第1四分位数</b>は50点です。50点以上の人は、4分の3（30人）以上います。',h:'線を50点に合わせて、<b>箱の左はし</b>（第1四分位数）とくらべよう。'},
 {q:'真ん中あたりの半分の人の点数が、いちばん<b>集まっている</b>のは？',a:0,t:null,y:'A組の四分位範囲は 60−40＝20（点）で、いちばん小さくなっています。範囲がいちばん小さいのはB組ですが、真ん中あたりの散らばりは<b>四分位範囲</b>でくらべます。',h:'「真ん中あたりの半分」は、箱の部分です。<b>箱の長さ</b>（四分位範囲）をくらべよう。'}];
const M={t:30,i:0,ch:-1,key:''},g=glide(),X=v=>58+v*4.25,YR=i=>122+i*92,YA=358;
$('bxf1').innerHTML='<g></g>'+`<rect id="bxfh" y="40" width="64" height="330" fill="transparent" class="grab"/>`;
const many=(F,t)=>t<=F[0]?'40人':t<=F[1]?'30人以上':t<=F[2]?'20〜30人':t<=F[3]?'10〜20人':t<=F[4]?'10人以下':'0人';
const step=dt=>{const k=[g.step({t:M.t},dt),M.t,M.i,M.ch].join();if(k===M.key)return;M.key=k;const Q=QS[M.i],ok=M.ch===Q.a,x=X(g.V.t);
 let o=card()+`<rect x="${f1(x)}" y="70" width="${f1(X(100)+8-x)}" height="${YA-70}" fill="#fff0b8"/>`+tx(24,34,'テストの点数（どの組も40人）',INK,19,'start')+tx(610,60,`${M.t}点以上の人`,SB,17,'end');
 for(let v=0;v<=100;v+=10)o+=ln(X(v),74,X(v),YA,'#dbe5ea',1.5)+ln(X(v),YA,X(v),YA+7,INK,2.5)+'';o+=ln(46,YA,496,YA,INK,3)+tx(4,YA+28,'（点）',SB,16,'start');
 K.forEach((F,i)=>{const y=YR(i);o+=(ok&&i===Q.a?`<rect x="8" y="${y-36}" width="604" height="72" rx="12" fill="none" stroke="${Q1C}" stroke-width="4"/>`:'')+tx(28,y+8,NM[i],INK,25)+box(y,42,F.map(X),FC[i])+tx(606,y+7,many(F,M.t),OT,19,'end')});
 o+=ln(x,76,x,YA+54,OR,5);for(let v=0;v<=100;v+=20)o+=tx(X(v),YA+28,v,INK,17);o+=grip(x,YA+58,13)+tx(x+36,YA+66,`${M.t}点`,OT,23,'start');
 $('bxf1').firstChild.innerHTML=o;$('bxfh').setAttribute('x',f1(x-32));$('bxfh').setAttribute('height',390);
 setv('bxft',M.t);$('bxfto').textContent=M.t+'点';put('bxfq',`<small>問題 ${M.i+1}／${QS.length}</small>${Q.q}`);
 [0,1,2].forEach(i=>{const e=$('bxfc'+i);e.classList.toggle('ok',ok&&i===Q.a);e.classList.toggle('ng',!ok&&i===M.ch)});$('bxfnx').disabled=!ok;$('bxfnx').textContent=M.i<QS.length-1?'次の問題':'もう一度、はじめから';
 stk('bxfsay',['箱ひげ図は、人数を<b>4分の1ずつ</b>に区切っています。線を動かすと、右に何人いるか、だいたい分かります。',`<b>おしい！</b> ${Q.h}`,`<b>正解！</b> ${Q.y}`],M.ch<0?0:ok?2:1)};
inp('bxft',v=>M.t=v,g.live('t'));
[0,1,2].forEach(i=>$('bxfc'+i).onclick=()=>{const Q=QS[M.i];if(M.ch===Q.a)return;M.ch=i;if(i===Q.a&&Q.t!==null){M.t=Q.t;setv('bxft',M.t,1)}});$('bxfnx').onclick=()=>{M.i=(M.i+1)%QS.length;M.ch=-1};
{let off=0;dragOn('bxf1','bxfh',p=>{const v=clamp((p.x+off-58)/4.25,0,100);g.hold('t',v);M.t=Math.round(v/5)*5;setv('bxft',v,1)},p=>off=X(M.t)-p.x,()=>g.free('t'))}
animate($('bxf1'),step);
parts.boxcompare={get:()=>({t0:M.t,q:M.i}),start:d=>{if(d){M.t=d.t0;M.i=d.q}M.ch=-1;g.clear();M.key='';setv('bxft',M.t,1);step(0)}};
}

/* ---- 7. 読み取れること・読み取れないこと ---- */
{
// 20人。5つの値が同じになるように、中のデータだけを作りかえる（点数は5点きざみ）
const F=[20,50,60,75,90],CH=['正しい','正しくない','分からない'],rnd=(a,b)=>a+5*Math.floor(Math.random()*((b-a)/5+1)),avg=a=>sum(a)/a.length;
const gen=()=>{const e=()=>Math.random()<.35?0:Math.random()<.7?5:10,p=e(),q=Math.min(e(),5),r=e(),D=[20,50-p,50+p,60-q,60+q,75-r,75+r,90];if(D[2]>D[3]||D[4]>D[5])return gen();
 for(let i=0;i<3;i++)D.push(rnd(20,D[1]),rnd(D[2],D[3]),rnd(D[4],D[5]),rnd(D[6],90));return D.sort((a,b)=>a-b)};
const n=(D,f)=>D.filter(f).length;
const QS=[
 {q:'60点以上の人は、10人以上いる。',a:0,f:D=>n(D,v=>v>=60)>=10,h:v=>v>=60,s:D=>`60点以上は ${n(D,v=>v>=60)}人`,y:'<b class="bxme">中央値</b>が60点なので、大きいほうの半分（10人）は、必ず60点以上です。どのデータでも○になります。'},
 {q:'平均点は、60点である。',a:2,f:D=>avg(D)===60,av:1,s:D=>`平均点は ${num(+avg(D).toFixed(1))}点`,y:'箱の中の線は<b class="bxme">中央値</b>で、平均値ではありません。同じ箱ひげ図でも、<b>平均点はデータによって変わる</b>ので、この図だけでは分かりません。'},
 {q:'点数の範囲は、25点である。',a:1,f:()=>false,s:()=>'範囲は 90−20＝70点',rg:1,y:'<b>範囲</b>は 90−20＝70（点）です。75−50＝25（点）は、<b>四分位範囲</b>（箱の長さ）です。'},
 {q:'75点の人がいる。',a:2,f:D=>D.includes(75),h:v=>v===75,s:D=>`75点は ${n(D,v=>v===75)}人`,y:'第3四分位数は、15番目と16番目の人の平均です。(70＋80)÷2＝75 のように、<b>75点の人がいなくても</b>75点になることがあります。'},
 {q:'90点の人がいる。',a:0,f:D=>D.includes(90),h:v=>v===90,s:D=>`90点は ${n(D,v=>v===90)}人`,y:'<b>最大値</b>が90点なので、90点の人が必ず1人はいます。でも、何人いるかは分かりません。'},
 {q:'50点未満の人は、10人いる。',a:1,f:D=>n(D,v=>v<50)===10,h:v=>v<50,s:D=>`50点未満は ${n(D,v=>v<50)}人`,y:'<b class="bx1st">第1四分位数</b>が50点なので、50点未満の人は多くても4分の1（5人）です。箱の左はしは、半分ではなく<b>4分の1</b>の区切りです。'}];
const M={i:0,D:null,H:[],ch:-1,key:''},g=glide(),X=v=>40+v*5.4,YD=240,YB=316;$('bxg1').innerHTML='<g></g>';
// 「分からない」の文では、○のデータと×のデータが早めに両方出るようにする
const swap=()=>{const Q=QS[M.i],L=M.H,want=Q.a===2&&L.length?(L.length===1?!L[0]:!L.includes(true)?true:!L.includes(false)?false:null):null;let D,c=0;do D=gen();while(c++<20000&&(want!==null&&Q.f(D)!==want||M.D&&D.join()===M.D.join()));M.D=D;L.push(Q.f(D));if(L.length>7)L.shift()};
const step=dt=>{const Q=QS[M.i],T={on:+!!M.D};if(M.D){const h={};M.D.forEach((v,i)=>{h[v]=(h[v]??-1)+1;T['x'+i]=v;T['y'+i]=h[v]});T.av=avg(M.D);T.sp=Math.min(24,148/Math.max(...Object.values(h).map(v=>v+1)))}
 const k=[g.step(T,dt),M.i,M.D,M.H,M.ch].join();if(k===M.key)return;M.key=k;const ok=M.ch===Q.a;
 let o=card()+tx(24,36,'20人のテストの点数',INK,20,'start');
 F.forEach((v,i)=>o+=ln(X(v),YD+6,X(v),YB-46,C5[i],2.5,'stroke-dasharray="2 7" opacity=".7"'));
 o+=ln(30,YD,590,YD,GY,2);
 if(M.D){M.D.forEach((v,i)=>{const hi=Q.h?.(v);o+=dot(X(g.V['x'+i]),YD-14-g.V['y'+i]*g.V.sp,12,hi?OR:'#8fa9b8')});
  if(Q.av){const x=X(g.V.av);o+=`<path d="M${f1(x)} ${YD+3}l12 20h-24Z" fill="${RC}"/>`}
  o+=tx(24,66,'このデータでは、'+Q.s(M.D),OT,19,'start')}
 else o+=`<rect x="${X(20)}" y="100" width="${X(90)-X(20)}" height="126" rx="14" fill="#fff" stroke="${GY}" stroke-width="2.5" stroke-dasharray="8 7"/>`+tx(X(55),158,'どんなデータかは、',SB,19)+tx(X(55),186,'箱ひげ図からは見えない',SB,19);
 o+=box(YB,50,F.map(X));F.forEach((v,i)=>o+=tx(X(v),YB-34,v,C5[i],20));
 o+=ln(30,366,590,366,INK,3);for(let v=0;v<=100;v+=10)o+=ln(X(v),366,X(v),373,INK,2.5)+tx(X(v),394,v,INK,17);o+=tx(606,350,'（点）',SB,16,'end');
 // 試した結果
 o+=tx(24,434,'文に合うか：',SB,18,'start');for(let i=0;i<7;i++){const r=M.H[i],x=160+i*48;o+=r===undefined?`<circle cx="${x}" cy="428" r="4" fill="#c3ced4"/>`:r?`<circle cx="${x}" cy="428" r="12" fill="none" stroke="${Q1C}" stroke-width="5"/>`:`<path d="M${x-10} 418l20 20M${x+10} 418l-20 20" stroke="${RC}" stroke-width="5" stroke-linecap="round"/>`}
 $('bxg1').firstChild.innerHTML=o;
 put('bxgq',`<small>問題 ${M.i+1}／${QS.length}　次の文は、正しいといえる？</small>${Q.q}`);$('bxggo').textContent=M.D?'別のデータに入れかえる':'中のデータを見る';
 [0,1,2].forEach(i=>{const e=$('bxgc'+i);e.classList.toggle('ok',ok&&i===Q.a);e.classList.toggle('ng',!ok&&i===M.ch)});$('bxgnx').textContent=M.i<QS.length-1?'次の問題':'もう一度、はじめから';
 stk('bxgsay',['データを入れかえると、文に合えば<b>○</b>、合わなければ<b>×</b>がつきます。○と×の<b>両方が出る</b>文は、この図からは分からない文です。','<b>おしい！</b> データを何度か入れかえて、○と×の出方を見てみよう。',`<b>正解は「${CH[Q.a]}」！</b> ${Q.y}`],M.ch<0?0:ok?2:1)};
$('bxggo').onclick=swap;[0,1,2].forEach(i=>$('bxgc'+i).onclick=()=>{if(M.ch!==QS[M.i].a)M.ch=i});$('bxgnx').onclick=()=>{M.i=(M.i+1)%QS.length;M.ch=-1;M.H=[];if(M.D)M.H.push(QS[M.i].f(M.D))};
animate($('bxg1'),step);
parts.boxread={get:()=>({q:M.i}),start:d=>{if(d)M.i=d.q;M.D=null;M.H=[];M.ch=-1;g.clear();M.key='';step(0)}};
}
}
