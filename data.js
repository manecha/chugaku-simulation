// 数学：データの活用（中1）
{
// 平均値は赤、中央値は青、最頻値は緑で、どのページもそろえる。オレンジは、いま選んでいるもの
const RC='#cf2438',BC='#1f6fd0',GR='#1f8a4c',OR='#e0782a',GY='#8a9aa3',SB='#55697a',PU='#7433c9',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="3 8"';
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,sum=a=>a.reduce((p,q)=>p+q,0);
const dot=(x,y,r,c,e='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" stroke="#fff" stroke-width="2.5" ${e}/>`;
// 選んでいる点。左右の矢じりで、横に動かせることを示す
const grip=(x,y,r)=>dot(x,y,r+3,OR)+[-1,1].map(s=>`<path d="M${f1(x+s*(r+9))} ${f1(y-7)}l${s*8} 7l${-s*8} 7Z" fill="${OR}"/>`).join('');
// 小数第 d 位までに四捨五入。ぴったりでないときだけ「約」をつける
const ab=(v,d)=>(Math.abs(+v.toFixed(d)-v)>1e-9?'約':'')+(+v.toFixed(d));
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="dts">${L.map((t,i)=>`<span${i===k?'':' class="dth" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// 「正」の字（n 画目まで）
const SEI=['M4 4H20','M12 4V20','M12 12H19','M6.5 11V20','M3 20H21'],sei=n=>{let o='';for(let i=0;i<n;i+=5)o+=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SEI.slice(0,n-i).join('')}" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>`;return o};

const hit0=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at0=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};

/* 点を積み上げた図。M.D が値、M.sel が選んでいる点の番号。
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
  o.down?.();M.sel=b;on=true;off=P[b][0]-p.x;v.setPointerCapture(e.pointerId);setv(o.bar,M.D[b],1)});
 v.addEventListener('pointermove',e=>{if(!on)return;const x=clamp(o.inv(pt(e).x+off),o.min,o.max);g.hold('x'+M.sel,x);M.D[M.sel]=Math.round(x)||0;setv(o.bar,x,1)});
 const up=()=>{if(!on)return;on=false;g.free('x'+M.sel);setv(o.bar,M.D[M.sel],1)};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
 inp(o.bar,x=>{o.down?.();M.D[M.sel]=x},x=>x===null?g.free('x'+M.sel):g.hold('x'+M.sel,x));
 return S};

/* ---- 1. 階級と度数 ---- */
{
const D0=[12,18,8,22,15,10,27,16,13,19,6,17,24,14,20,11,16,9,21,17],N=D0.length,M={D:[...D0],sel:0,n:N,run:false,tm:0,key:''},Y=246,X=v=>60+(v-5)*20,DC=[BC,'#55a5d9'],kl=v=>Math.floor(v/5)-1;
const S=stack('dta1',M,{sp:23,h:182,r:9,X,inv:x=>5+(x-60)/20,Y,min:5,max:29,bar:'dtav',down:()=>{M.n=N;M.run=false}});
const step=dt=>{if(M.run){M.tm+=dt;if(M.tm>.42){M.tm=0;M.n++;if(M.n>=N)M.run=false}}
 const cnt=M.n<N||M.run,now=cnt?M.n-1:M.sel,k=[S.step(dt),M.D,M.sel,M.n,M.run].join();if(k===M.key)return;M.key=k;
 const v=M.D[M.sel],K=now<0?-1:kl(M.D[now]);let o=card()+tx(24,36,'20人の通学時間',INK,20,'start');
 for(let i=0;i<5;i++){const x=X(5+i*5);o+=`<rect x="${x}" y="52" width="100" height="${Y-52}" fill="${i===K?'#ffe3cd':i%2?'#eef6fb':'#dcedf8'}"/>`}
 for(let i=0;i<6;i++)o+=ln(X(5+i*5),52,X(5+i*5),Y+9,GY,2)+tx(X(5+i*5),Y+32,5+i*5,INK,18);
 o+=ln(44,Y,582,Y,INK,3)+`<path d="M596 ${Y}l-14 -7v14Z" fill="${INK}"/>`+tx(612,Y-14,'（分）',SB,16,'end');
 // それぞれの階級：●はその数をふくむ、○はふくまない
 for(let i=0;i<5;i++){const a=X(5+i*5),b=a+100,c=i===K?OR:DC[i%2],y=Y+62;o+=ln(a+4,y,b-11,y,c,5)+`<circle cx="${a+4}" cy="${y}" r="6.5" fill="${c}"/><circle cx="${b-10}" cy="${y}" r="5.5" fill="#fff" stroke="${c}" stroke-width="3"/>`+tx(a+50,y+33,`${5+i*5}分以上`,i===K?'#b04f00':INK,18)+tx(a+50,y+57,`${10+i*5}分未満`,i===K?'#b04f00':INK,18)}
 o+=ln(X(5)+6,Y+146,X(10)-6,Y+146,SB,2.5)+`<path d="M${X(5)+1} ${Y+146}l11 -6v12ZM${X(10)-1} ${Y+146}l-11 -6v12Z" fill="${SB}"/>`+tx(X(5)+50,Y+173,'階級の幅 5分',SB,17);
 M.D.forEach((d,i)=>{if(i===now)return;o+=dot(...S.P[i],10,cnt&&i>=M.n?'#c3ced4':DC[kl(d)%2])});
 if(now>=0){const[x,y]=S.P[now];const s=M.D[now]+'分',q=s.length>2?30:24;o+=dot(x,y,13,OR)+tx(x,y-21,s,'#c85a00',21)+(cnt?'':[-1,1].map(j=>`<path d="M${f1(x+j*q)} ${f1(y-37)}l${j*12} 9l${-j*12} 9Z" fill="${OR}" stroke="#fff" stroke-width="3" paint-order="stroke"/>`).join(''))}
 $('dta1').firstChild.innerHTML=o;
 const F=[0,0,0,0,0];M.D.forEach((d,i)=>{if(i<M.n)F[kl(d)]++});
 put('dtatb',`<table class="dtt"><tr><th>階級（分）</th><th>人数を数える</th><th>度数（人）</th></tr>${F.map((n,i)=>`<tr${i===K?' class="on"':''}><td>${5+i*5}以上 ${10+i*5}未満</td><td>${sei(n)}</td><td>${n}</td></tr>`).join('')}<tr><td>計</td><td></td><td>${sum(F)}</td></tr></table>`);
 setv('dtav',v);$('dtavo').textContent=v+'分';$('dtago').textContent=cnt?'数え終わった表を見る':'1人ずつ数える';
 const a=Math.floor(v/5)*5,kk=`<b>${a}分以上${a+5}分未満</b>`;
 stk('dtasay',[`ちょうど${v}分の人は、${kk}の階級に入ります。「以上」はその数をふくみ、「未満」はふくみません。`,`${v}分の人は、${kk}の<b>階級</b>に入ります。それぞれの階級に入る人数を<b>度数</b>といいます。`,'1人ずつ、どの階級に入るかを調べます。数え終わったら、合計が20人になるか確かめましょう。'],cnt?2:v%5?1:0)};
$('dtago').onclick=()=>{if(M.n<N||M.run){M.n=N;M.run=false}else{M.n=0;M.tm=0;M.run=true}};
animate($('dta1'),step);
parts.bins={get:()=>({D:[...M.D],sel:M.sel}),start:d=>{if(d){M.D=[...d.D];M.sel=d.sel}M.n=N;M.run=false;S.clear();M.key='';setv('dtav',M.D[M.sel],1);step(0)}};
}

/* ---- 2. ヒストグラム ---- */
{
// 40人の通学時間（1分ごとの人数）。幅2でこぼこ、幅4〜8で山が2つ、幅10で山が1つに見える
const C1=[0,0,0,1,1, 1,0,1,2,0, 1,2,1,1,4, 2,0,0,2,1, 0,0,2,1,1, 1,3,3,0,2, 2,0,1,2,0, 1,0,0,1,0],WS=[2,4,5,8,10],M={wi:2,line:false,at:12,p:0,key:''},g=glide(),Y=386,H=300,X=v=>62+(v+5)*10.6;
$('dtb1').innerHTML=`<g></g><rect x="${X(0)}" y="60" width="${X(40)-X(0)}" height="${Y-60}" fill="transparent" style="cursor:pointer" id="dtbh"/>`;
const step=dt=>{const w=WS[M.wi],n=40/w,F=Array.from({length:n},(_,i)=>sum(C1.slice(i*w,i*w+w))),mx=Math.max(...F),top=mx<7?7:mx<=10?10:15,T={top};for(let i=0;i<40;i++)T['h'+i]=F[Math.floor(i/w)];
 const gk=g.step(T,dt);M.p=calm?+M.line:ease(M.p,+M.line,dt,9);const k=[gk,M.wi,M.at,M.line,M.p.toFixed(3),M.p%1===0].join();if(k===M.key)return;M.key=k;
 const U=H/g.V.top,h=i=>g.V['h'+i]*U,K=Math.floor(M.at/w),st=top>10?5:top>7?2:1;let o=card()+tx(24,34,'40人の通学時間',INK,20,'start')+tx(8,62,'（人）',SB,16,'start');
 for(let v=0;v<=top;v+=st){const y=Y-v*U;if(y>70)o+=ln(62,y,604,y,'#d3dfe6',1.5)+tx(52,y+6,v,SB,17,'end')}
 for(let i=0;i<40;i++){const s=Math.floor(i/w)===K;o+=`<rect x="${f1(X(i)-.3)}" y="${f1(Y-h(i))}" width="11.2" height="${f1(h(i))}" fill="${s?'#f7b78a':'#a9d5ef'}"/>`}
 // 柱のりんかく
 let p=`M${f1(X(0))} ${Y}`;for(let i=0;i<40;i++)p+=`V${f1(Y-h(i))}H${f1(X(i+1))}`;o+=`<path d="${p}V${Y}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;for(let i=1;i<n;i++)o+=ln(X(i*w),Y,X(i*w),Y-Math.min(h(i*w-1),h(i*w)),INK,2.5);
 o+=ln(62,Y,604,Y,INK,3);const ev=w===2?4:w;for(let v=0;v<=40;v+=ev)o+=ln(X(v),Y,X(v),Y+7,INK,2.5)+tx(X(v),Y+29,v,INK,17);o+=tx(612,Y+29,'（分）',SB,16,'end');
 const mid=i=>{const c=(i+.5)*w;return(h(Math.floor(c-.01))+h(Math.floor(c+.01)))/2};
 if(M.p>.01){const L=[[X(-w/2),Y],...F.map((_,i)=>[X((i+.5)*w),Y-mid(i)]),[X(40+w/2),Y]];o+=`<g opacity="${f1(M.p)}"><path d="M${L.map(a=>a.map(f1).join(' ')).join('L')}" fill="none" stroke="${PU}" stroke-width="4" stroke-linejoin="round"/>${L.map(([x,y])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${w<4?5:6.5}" fill="#fff" stroke="${PU}" stroke-width="3.5"/>`).join('')}</g>`}
 if(w>2)o+=tx(X((K+.5)*w),Y-mid(K)-14,F[K]+'人','#b04f00',22);
 // 階級の幅
 const a=X(K*w),b=X(K*w+w);o+=ln(a,Y+45,b,Y+45,OR,5)+ln(a,Y+39,a,Y+51,OR,3)+ln(b,Y+39,b,Y+51,OR,3)+(b<430?tx(b+12,Y+52,`階級の幅 ${w}分`,'#b04f00',17,'start'):tx(a-12,Y+52,`階級の幅 ${w}分`,'#b04f00',17,'end'));
 $('dtb1').firstChild.innerHTML=o;
 $('dtbwo').textContent=w+'分';setv('dtbw',M.wi);press($('dtbl'),M.line);$('dtbl').textContent=M.line?'度数折れ線をかくす':'度数折れ線を重ねる';$('dtbsay2').hidden=!M.line;
 put('dtbk',`<span>${K*w}分以上${K*w+w}分未満</span> <span>度数 <b>${F[K]}人</b></span>`);
 const two='山が<b>2つ</b>あることが分かります。',tap='柱をタップすると、その階級の度数が見られます。';
 stk('dtbsay',['幅がせまいと、<b>でこぼこが多く</b>て、全体の特徴が分かりにくくなります。',two+tap,two+'柱どうしは、間をあけずにかきます。'+tap,two+'幅を10分にすると、どう見えるかな？','同じデータなのに、山が<b>1つ</b>に見えます。幅が広すぎると、細かい特徴がかくれてしまいます。'],M.wi)};
inp('dtbw',v=>M.wi=v);$('dtbl').onclick=()=>M.line=!M.line;
{const v=$('dtb1'),pt=e=>{const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse()).x;M.at=clamp(Math.floor((x-X(0))/10.6),0,39)};$('dtbh').addEventListener('click',pt)}
animate($('dtb1'),step);
parts.histogram={get:()=>({wi:M.wi,line:M.line,at:M.at}),start:d=>{if(d){M.wi=d.wi;M.line=d.line;M.at=d.at}g.clear();M.p=+M.line;M.key='';setv('dtbw',M.wi,1);step(0)}};
}

/* ---- 3. 3つの代表値 ---- */
{
const D0=[6,7,7,8,8,8,9,9,10],N=9,M={D:[...D0],sel:8,key:''},Y=252,X=v=>112+v*47,md=D=>[...D].sort((a,b)=>a-b)[4];
const modes=D=>{const n=Array(11).fill(0);D.forEach(v=>n[v]++);const m=Math.max(...n);return m<2?[]:n.flatMap((q,i)=>q===m?[i]:[])};
const S=stack('dtc1',M,{sp:35,h:206,r:15,X,inv:x=>(x-112)/47,Y,min:0,max:10,bar:'dtcv'}),g=glide();
const step=dt=>{const av=sum(M.D)/N,me=md(M.D),mo=modes(M.D),gk=g.step({av,me},dt),k=[S.step(dt),gk,M.D,M.sel].join();if(k===M.key)return;M.key=k;
 // 中央値の人：小さい順に並べて5番目
 const ord=[...M.D.keys()].sort((a,b)=>M.D[a]-M.D[b]||(a===M.sel)-(b===M.sel)||a-b),mi=ord[4];let o=card();
 for(const m of mo)o+=`<rect x="${X(m)-21}" y="24" width="42" height="${Y-24}" rx="10" fill="#d5efdf"/>`;
 o+=ln(92,Y,602,Y,INK,3);for(let v=0;v<=10;v++)o+=ln(X(v),Y-6,X(v),Y+6,INK,2.5)+tx(X(v),Y+29,v,INK,18);o+=tx(20,Y+29,'点数（点）',SB,16,'start')+tx(24,36,'9人の点数',INK,20,'start')+tx(24,60,'中の数は、小さいほうからの順番',SB,16,'start');
 M.D.forEach((d,i)=>{if(i!==M.sel)o+=dot(...S.P[i],16.5,i===mi?BC:'#7f939f')});o+=grip(...S.P[M.sel],14);
 // 点の中の数は、小さいほうから何番目か
 if(mi===M.sel){const[x,y]=S.P[mi];o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="17.5" fill="none" stroke="${BC}" stroke-width="4.5"/>`}
 ord.forEach((i,j)=>{const[x,y]=S.P[i];o+=`<text x="${f1(x)}" y="${f1(y+6.5)}" text-anchor="middle" style="fill:#fff;font-size:18px;font-weight:900">${j+1}</text>`});
 // 3つの値の位置。△は最初の位置
 const lane=(y,n,c,v0,V,s)=>{let q=ln(112,y,582,y,'#cfdae0',2)+tx(20,y+6,n,c,19,'start');const tri=(x,f)=>`<path d="M${f1(x)} ${y-13}l12 21h-24Z" fill="${f}" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if(V.length===1&&Math.abs(V[0]-v0)>.08)q+=tri(X(v0),'#fff')+ln(X(v0)+(V[0]>v0?15:-15),y,X(V[0])+(V[0]>v0?-15:15),y,c,Math.abs(V[0]-v0)*47>32?5:0);
  for(const v of V)q+=tri(X(v),c);return q+(V.length?tx(X(V.at(-1))+(V.at(-1)>=v0||V.length>1?20:-20),y+7,s,c,20,V.at(-1)>=v0||V.length>1?'start':'end'):tx(347,y+7,s,c,18))};
 const a1=Number.isInteger(av)?av:+av.toFixed(1),ap=(Math.abs(a1-av)>1e-9?'約':'')+a1,ms=mo.length&&mo.length<4?mo.join('・')+'点':'1つに決まらない';
 o+=lane(318,'平均値',RC,8,[g.V.av],ap+'点')+lane(364,'中央値',BC,8,[g.V.me],me+'点')+lane(410,'最頻値',GR,8,mo.length<4?mo:[],ms);
 $('dtc1').firstChild.innerHTML=o;
 const mxv=Math.max(...M.D),mn=Math.min(...M.D);
 put('dtccell',[['平均値','dtr',ap+'点'],['中央値','dtb',me+'点'],['最頻値','dtg',mo.length&&mo.length<4?ms:`<small>${ms}</small>`],['範囲（最大−最小）','',`${mxv}−${mn}＝${mxv-mn}`]].map(([t,c,v])=>`<div>${t}<b class="${c}">${v}</b></div>`).join(''));
 const v=M.D[M.sel];setv('dtcv',v);$('dtcvo').textContent=v+'点';$('dtcgo').textContent=v?'オレンジの人を0点にする':'オレンジの人を10点にする';
 const up=M.D.filter(q=>q>av).length,far=Math.abs(av-8)-Math.abs(me-8)>.45;
 stk('dtcsay',[`離れた点数があると、<b class="dtr">平均値</b>は引っぱられて大きく動きます。今は、9人のうち${up}人が平均値より高い点数です。<b class="dtb">中央値</b>は、${me===8?'動いていません':'あまり動きません'}。`,'<b class="dtr">平均値</b>＝合計÷人数。<b class="dtb">中央値</b>＝小さい順に並べたときの真ん中（5番目の青い点）の値。<b class="dtg">最頻値</b>＝いちばん多く出てくる値。△は最初の位置です。'],far?0:1)};
$('dtcgo').onclick=()=>{M.D[M.sel]=M.D[M.sel]?0:10;setv('dtcv',M.D[M.sel],1)};
animate($('dtc1'),step);
parts.averages={get:()=>({D:[...M.D],sel:M.sel}),start:d=>{if(d){M.D=[...d.D];M.sel=d.sel}S.clear();g.clear();M.key='';setv('dtcv',M.D[M.sel],1);step(0)}};
}

/* ---- 4. 中央値の求め方 ---- */
{
// V は11人分の点数。はじめの n 人を使う。o はカードの並び（V の番号）
const B=[7,3,9,10,8,5,4,8,2,9,6],MX=B.length,M={V:[...B],n:7,o:[0,1,2,3,4,5,6],cut:0,held:-1,key:''},g=glide(),Y=176,wd=n=>Math.min(67,574/n),X=(j,n)=>310+(j-(n-1)/2)*wd(n),num=v=>Number.isInteger(v)?v:v.toFixed(1);
$('dtd1').innerHTML='<g></g>'+B.map((_,i)=>`<rect id="dtdh${i}" height="104" y="${Y-52}" fill="transparent" class="grab"/>`).join('');
const mids=n=>n%2?[(n-1)/2]:[n/2-1,n/2],avg=a=>sum(a)/a.length,done=()=>M.o.every((c,j)=>!j||M.V[M.o[j-1]]<=M.V[c]),seq=n=>Array.from({length:n},(_,i)=>i);
const set=(V,n,o)=>{M.V=[...V];M.n=n;M.o=o?[...o]:seq(n);M.cut=0;M.held=-1;g.clear();M.key=''};
// 人数を変える。今の並びはそのままで、ふえた人は右はしに入り、へるときは最後に入った人からぬける
const size=n=>{M.cut=0;M.held=-1;while(M.n<n){g.V['x'+M.n]=660;M.o.push(M.n++)}if(M.n>n){M.n=n;M.o=M.o.filter(c=>c<n)}};
const step=dt=>{const n=M.n,T={w:wd(n)};M.o.forEach((c,j)=>{T['x'+c]=X(j,n);T['d'+c]=j<M.cut||j>=n-M.cut?1:0;T['u'+c]=c===M.held?1:0});for(const q in g.V)if(!(q in T))delete g.V[q];
 const k=[g.step(T,dt),M.V,M.o,M.cut].join();if(k===M.key)return;M.key=k;
 const w=g.V.w,z=w/67,ok=done(),cm=Math.floor((n-1)/2),end=ok&&M.cut===cm,m=mids(n),mv=m.map(j=>M.V[M.o[j]]),av=avg(mv);let o=card()+tx(24,36,`${n}人の小テストの点数`,INK,20,'start');
 // 真ん中の位置
 if(!end)o+=m.map(j=>`<path d="M${f1(X(j,n))} ${Y-60}l-10 -15h20Z" fill="${ok?BC:GY}"/>`).join('')+tx(310,Y-84,ok?'真ん中はどこかな？':'今の真ん中',ok?BC:SB,18);
 for(const c of[...M.o].sort((a,b)=>(a===M.held)-(b===M.held))){const j=M.o.indexOf(c),x=g.V['x'+c],d=g.V['d'+c],y=Y+d*14-g.V['u'+c]*12,me=end&&m.includes(j),q=w*.433;
  o+=`<g opacity="${(1-.62*d).toFixed(2)}"><rect x="${f1(x-q)}" y="${f1(y-42)}" width="${f1(q*2)}" height="84" rx="12" fill="${me?BC:'#fff'}" stroke="${c===M.held?OR:me?BC:INK}" stroke-width="${c===M.held?4:2.5}"/><text x="${f1(x)}" y="${f1(y+12)}" text-anchor="middle" style="fill:${me?'#fff':INK};font-size:${f1(20+14*z)}px;font-weight:900">${M.V[c]}</text></g>`;
  if(d>.05)o+=ln(x-q*.86,y+36,x-q*.86+q*1.72*d,y+36-72*d,RC,4);
  if(ok)o+=tx(X(j,n),Y+74,n>8?j+1:`${j+1}番目`,me?BC:SB,n>8?18:16)}
 if(ok&&n>8)o+=tx(310,Y+(end&&n%2===0?118:98),'小さいほうから何番目か',SB,16);
 const u=ok&&n>8?18:0;
 if(end){if(n%2)o+=tx(310,328+u,`真ん中は ${m[0]+1}番目`,SB,20)+tx(310,386+u,`中央値 ${mv[0]}点`,BC,42);
  else o+=`<path d="M${f1(X(m[0],n))} ${Y+86}v12H${f1(X(m[1],n))}v-12" fill="none" stroke="${BC}" stroke-width="3"/>`+tx(310,328+u,`真ん中の2つの平均　(${mv[0]}＋${mv[1]})÷2＝${num(av)}`,SB,20)+tx(310,386+u,`中央値 ${num(av)}点`,BC,42)}
 else o+=tx(310,350,ok?`残り ${n-2*M.cut}枚`:'小さい順に並んでいないので、まだ中央値は分からない',ok?INK:SB,ok?26:19);
 $('dtd1').firstChild.innerHTML=o;for(let i=0;i<MX;i++){const h=$('dtdh'+i);h.style.display=i<n?'':'none';if(i<n){h.setAttribute('width',f1(w));h.setAttribute('x',f1(g.V['x'+i]-w/2))}}
 setv('dtdn',n);$('dtdno').textContent=`${n}人（${n%2?'奇数':'偶数'}）`;$('dtdgo').textContent=!ok?'小さい順に並べる':end?'はじめの並びに戻す':'両端から1枚ずつ消す';
 stk('dtdsay',['並べかえる前の真ん中のカードが、中央値になるとはかぎりません。まず、<b>小さい順</b>に並べます。','小さい順に並びました。両端から1枚ずつ、同じ数だけ消していくと、真ん中が残ります。','人数が<b>奇数</b>のときは、真ん中に1枚だけ残ります。その値が<b class="dtb">中央値</b>です。人数を1人だけ変えると、どうなるかな？','人数が<b>偶数</b>のときは、真ん中に2枚残ります。その<b>2つの平均</b>を<b class="dtb">中央値</b>とします。'],!ok?0:!end?1:n%2?2:3)};
inp('dtdn',size);
$('dtdgo').onclick=()=>{if(!done())M.o.sort((a,b)=>M.V[a]-M.V[b]);else if(M.cut<Math.floor((M.n-1)/2))M.cut++;else{M.o=seq(M.n);M.cut=0}};
$('dtdrd').onclick=()=>{const n=M.n,m=mids(n);for(let q=0;q<300;q++){const V=B.map(()=>1+Math.floor(Math.random()*10)),U=V.slice(0,n),S=[...U].sort((a,b)=>a-b);if(avg(m.map(j=>U[j]))!==avg(m.map(j=>S[j]))&&(n%2||S[m[0]]!==S[m[1]])){set(V,n);return}}};
for(let i=0;i<MX;i++){let off=0;dragOn('dtd1','dtdh'+i,p=>{if(M.held!==i)return;const n=M.n,x=clamp(p.x+off,X(0,n),X(n-1,n)),j=Math.round((x-X(0,n))/wd(n));g.hold('x'+i,x);if(M.o[j]!==i){M.o.splice(M.o.indexOf(i),1);M.o.splice(j,0,i)}},p=>{if(M.cut)return;M.held=i;off=g.V['x'+i]-p.x;g.hold('x'+i,g.V['x'+i])},()=>{M.held=-1;g.free('x'+i)})}
animate($('dtd1'),step);
parts.median={get:()=>({V:[...M.V],n:M.n,o:[...M.o]}),start:d=>{if(d)set(d.V,d.n,d.o);else set(M.V,M.n,M.o);setv('dtdn',M.n,1);step(0)}};
}

/* ---- 5. 度数分布表と代表値 ---- */
{
const M={F:[2,6,7,4,1],m:0,key:''},g=glide(),Y=362,U=32,W=98,X=v=>78+v*W/10,cv=i=>i*10+5,MC=[GR,BC,RC];
$('dte1').innerHTML='<g></g>'+M.F.map((_,i)=>hit0('dteh'+i,34)).join('');
const step=dt=>{const T={};M.F.forEach((v,i)=>T['f'+i]=v);const N=sum(M.F),S=sum(M.F.map((f,i)=>f*cv(i))),av=S/N;T.av=av;const k=[g.step(T,dt),M.F,M.m].join();if(k===M.key)return;M.key=k;
 const mx=Math.max(...M.F),mo=M.F.flatMap((f,i)=>f===mx?[i]:[]),r=N%2?[(N+1)/2]:[N/2,N/2+1],cls=q=>{let a=0;for(let i=0;i<5;i++){a+=M.F[i];if(q<=a)return i}},mc=[...new Set(r.map(cls))],on=i=>M.m===0?mo.includes(i):M.m===1?mc.includes(i):false;
 let o=card()+tx(24,34,`${N}人の通学時間`,INK,20,'start')+tx(16,64,'（人）',SB,16,'start');for(let v=0;v<=8;v+=2)o+=ln(78,Y-v*U,574,Y-v*U,'#d3dfe6',1.5)+tx(66,Y-v*U+6,v,SB,17,'end');
 let q=0,L='';for(let i=0;i<5;i++){const h=g.V['f'+i],x=X(i*10),c=on(i)?['#a9dcbc','#bcd8f6'][M.m]:'#cfe6f3';
  o+=`<rect x="${x}" y="${f1(Y-h*U)}" width="${W}" height="${f1(h*U)}" fill="${c}"/>`;
  for(let j=0;j<Math.ceil(h-.02);j++){const y=Y-j*U,no=q+j+1,mid=M.m===1&&j<M.F[i]&&r.includes(no);if(j)o+=ln(x,y,x+W,y,'#8fb7cc',1.5);if(mid)o+=`<rect x="${x+2}" y="${y-U+2}" width="${W-4}" height="${U-4}" rx="6" fill="${BC}"/>`;
   if(M.m&&j+.6<h)L+=M.m===1?`<text x="${x+W/2}" y="${y-9}" text-anchor="middle" style="fill:${mid?'#fff':SB};font-size:18px;font-weight:900">${no}</text>`:`<text x="${x+W/2}" y="${y-9}" text-anchor="middle" style="fill:${SB};font-size:18px;font-weight:900;paint-order:stroke;stroke:#cfe6f3;stroke-width:6px;stroke-linejoin:round">${cv(i)}分</text>`}
  q+=M.F[i];if(h>.02)o+=`<rect x="${x}" y="${f1(Y-h*U)}" width="${W}" height="${f1(h*U)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`}
 if(M.m===2){const x=X(g.V.av);o+=ln(x,64,x,Y-1,RC,4,'stroke-dasharray="3 9"')+tx(clamp(x,120,500),54,`平均値 ${ab(av,1)}分`,RC,20)}
 o+=L+ln(66,Y,586,Y,INK,3);for(let v=0;v<=50;v+=10)o+=ln(X(v),Y,X(v),Y+7,INK,2.5)+tx(X(v),Y+28,v,INK,17);o+=tx(616,Y-12,'（分）',SB,16,'end');
 // 階級値
 o+=tx(8,Y+64,'階級値',SB,17,'start');for(let i=0;i<5;i++){const e=M.m===0&&mo.includes(i),c=e?GR:M.m===2?INK:SB;o+=`<rect x="${X(cv(i))-27}" y="${Y+42}" width="54" height="32" rx="10" fill="${e?GR:'#fff'}" stroke="${c}" stroke-width="2"/><text x="${X(cv(i))}" y="${Y+64}" text-anchor="middle" style="fill:${e?'#fff':c};font-size:18px;font-weight:900">${cv(i)}</text>`}
 M.F.forEach((_,i)=>{const x=X(cv(i))+(M.m===2?30:0),y=Y-g.V['f'+i]*U-19;o+=`<circle cx="${x}" cy="${f1(y)}" r="14" fill="#ffe2cc" stroke="${OR}" stroke-width="3"/><path d="M${x-5} ${f1(y-3)}l5 -5l5 5M${x-5} ${f1(y+3)}l5 5l5 -5" fill="none" stroke="${OR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;const h=$('dteh'+i);h.setAttribute('cx',x);h.setAttribute('cy',f1(y))});
 $('dte1').firstChild.innerHTML=o;[0,1,2].forEach(i=>press($('dtem'+i),i===M.m));
 const ks=i=>`${i*10}分以上${i*10+10}分未満`,ap=ab(av,1),mt=mo.length<4?mo.map(cv).join('・')+'分':'1つに決まらない';
 put('dtek',M.m===0?`<span>最頻値</span> <span class="dtgl">${mt}</span>`:M.m===1?`<span>${r.join('番目と')}番目の人</span> <span>→ ${mc.map(ks).join('、')}</span>`:`<span>${S} ÷ ${N} ＝ ${ap}（分）</span>`);
 put('dtetb',`<table class="dtt f"><tr><th>階級（分）</th><th>階級値</th><th>度数</th>${M.m===2?'<th>階級値×度数</th>':''}</tr>${M.F.map((f,i)=>`<tr${on(i)?' class="on"':''}><td>${i*10}以上 ${i*10+10}未満</td><td>${cv(i)}</td><td>${f}</td>${M.m===2?`<td>${cv(i)*f}</td>`:''}</tr>`).join('')}<tr><td>計</td><td></td><td>${N}</td>${M.m===2?`<td>${S}</td>`:''}</tr></table>`);
 stk('dtesay',[`度数がいちばん大きい階級の<b>階級値</b>が<b class="dtg">最頻値</b>です。いちばん大きい度数の「${mx}人」と答えないように注意しよう。`,`小さいほうから順に番号をつけると、真ん中は${r.join('番目と')}番目です。度数分布表からは、<b class="dtb">中央値</b>が<b>どの階級に入るか</b>が分かります。`,`同じ階級の人は、全員が<b>階級値</b>（階級の真ん中の値）だったと考えます。（階級値×度数）の合計を、人数でわると<b class="dtr">平均値</b>が求められます。`],M.m)};
[0,1,2].forEach(i=>$('dtem'+i).onclick=()=>M.m=i);
M.F.forEach((_,i)=>{let off=0;dragOn('dte1','dteh'+i,p=>{const lo=sum(M.F)-M.F[i]?0:1,v=clamp((Y-19-p.y-off)/U,lo,8);g.hold('f'+i,v);M.F[i]=Math.round(v)},p=>off=Y-19-p.y-g.V['f'+i]*U,()=>g.free('f'+i))});
animate($('dte1'),step);
parts.classmean={get:()=>({F:[...M.F],m:M.m}),start:d=>{if(d){M.F=[...d.F];M.m=d.m}g.clear();M.key='';step(0)}};
}

/* ---- 6. 代表値の使い分け ---- */
{
// 場面1：売れたくつ（サイズと足数）　場面2：自分以外の20人の点数　場面3：2つの班の、1人ずつの冊数
const SH=[[23,5],[23.5,9],[24,6],[24.5,2],[25,1],[25.5,3],[26,6],[26.5,5],[27,3]],TS=[10,20,30,40,60,65,65,75,75,75,75,80,80,85,90,90,90,90,90,90],BK=[[0,1,2,8,9],[1,2,3,3,3,3,4,5]];
const M={sc:0,ch:-1,me:70,key:''},g=glide(),Y=372,NM=['平均値','中央値','最頻値'],CL=[RC,BC,GR],avg=a=>sum(a)/a.length,med=a=>{const s=[...a].sort((p,q)=>p-q),n=s.length;return(s[(n-1)>>1]+s[n>>1])/2};
const mode=a=>{const c={};for(const v of a)c[v]=(c[v]||0)+1;return+Object.keys(c).sort((p,q)=>c[q]-c[p])[0]},S1=SH.flatMap(([v,n])=>Array(n).fill(v)),val=a=>[avg(a),med(a),mode(a)];
const XS=v=>62+(v-22.5)*99,XT=v=>50+v*5.2;$('dti1').innerHTML='<g></g>'+hit0('dtih',32);
// 選んだ代表値の線と名前
const mark=(x,s,y2=Y)=>{const c=CL[M.ch],lx=clamp(x,120,500);return ln(x,96,x,y2,c,5,'stroke-dasharray="1 10"')+tx(lx,84,`${NM[M.ch]} ${s}`,c,24)};
const step=dt=>{const all=[...TS,M.me],T={me:M.me,lv:M.sc===2&&M.ch===0?1:0};if(M.ch>=0&&M.sc<2)T.v=val(M.sc?all:S1)[M.ch];else delete g.V.v;
 const k=[g.step(T,dt),M.sc,M.ch,M.me].join();if(k===M.key)return;M.key=k;let o=card(),L,q;const ch=M.ch;
 if(M.sc===0){
  o+=tx(24,36,'先月売れた40足のサイズ（1つの箱が1足）',INK,19,'start');const near=v=>ch===0&&v===25||ch===2&&v===23.5;
  for(const[v,n]of SH)for(let j=0;j<n;j++)o+=`<rect x="${f1(XS(v)-20)}" y="${Y-26-j*27}" width="40" height="23" rx="5" fill="${near(v)?ch?GR:OR:'#a9d5ef'}" stroke="${near(v)?'#fff':'#5f9dc0'}" stroke-width="2"/>`;
  o+=ln(40,Y,590,Y,INK,3);for(let v=22.5;v<=27.5;v+=.5)o+=tx(XS(v),Y+28,v.toFixed(1),near(v)?ch?GR:'#b04f00':INK,near(v)?19:16);o+=tx(604,Y+54,'サイズ（cm）',SB,16,'end');
  if(ch>=0)o+=mark(XS(g.V.v),['約24.8cm','24.25cm','23.5cm'][ch],ch===2?Y-252:Y);
  q='くつ屋の店長です。<b>いちばん多く仕入れる</b>サイズを決めたい。';
  L=['先月売れたくつのサイズを見て決めます。どの代表値を見ればよいかな？','平均値は約24.8cmです。でも、近いサイズの25.0cmは<b>1足しか売れていません</b>。平均値が、よく売れるサイズとはかぎりません。','中央値は24.25cmです。小さい順に並べたときの真ん中ですが、<b>そのサイズのくつはありません</b>。','<b class="dtg">正解！</b> 最頻値は23.5cmで、9足売れています。<b>いちばん多い値</b>を知りたいときは、最頻値を使います。'];
 }else if(M.sc===1){
  const V=val(all),me=M.me,rk=1+all.filter(v=>v>me).length,h={};o+=tx(24,36,'21人のテストの点数',INK,19,'start');
  if(ch===1){const x=XT(g.V.v);o+=`<rect x="${f1(x)}" y="104" width="${f1(588-x)}" height="${Y-104}" fill="#d6e6fa"/>`+tx((x+588)/2,128,'上位半分',BC,18)}
  for(const v of TS){h[v]=(h[v]??-1)+1;o+=dot(XT(v),Y-15-h[v]*25,12.5,ch===2&&v===V[2]?GR:'#7f939f')}
  const x=XT(g.V.me),y=Y-15-((h[me]??-1)+1)*25;o+=ln(40,Y,588,Y,INK,3);for(let v=0;v<=100;v+=10)o+=ln(XT(v),Y,XT(v),Y+7,INK,2.5)+tx(XT(v),Y+28,v,INK,17);o+=tx(604,Y+54,'点数（点）',SB,16,'end');
  if(ch>=0)o+=mark(XT(g.V.v),ab(V[ch],1)+'点',ch===2?Y-160:Y);
  {const lx=clamp(x,84,536),tp=Math.max(...[-10,-5,0,5,10].map(d=>(h[me+d]??-1)+1)),ly=Math.min(y-34,Y-24-tp*25);o+=ln(x,ly+8,x,y-12,OR,4)+dot(x,y,14,OR)+tx(lx,ly,`自分 ${me}点`,'#c85a00',20)+[-1,1].map(j=>`<path d="M${f1(lx+j*56)} ${f1(ly-16)}l${j*12} 9l${-j*12} 9Z" fill="${OR}" stroke="#fff" stroke-width="3" paint-order="stroke"/>`).join('')}at0('dtih',x,y);
  q='21人のクラスです。自分の点数が<b>上位半分</b>に入るか知りたい。';const a=ab(V[0],1),up=me>V[1],eq=me===V[1];
  L=['オレンジの点が自分です。指で左右に動かせます。どの代表値とくらべればよいかな？',me>V[0]&&me<V[1]?`平均値は${a}点です。自分は<b>平均値より高い</b>のに、上から${rk}番目で、上位半分に入っていません。低い点数の人が、平均値を引き下げています。`:`平均値は${a}点、自分は上から${rk}番目です。自分を70点にすると、平均値より高いのに上位半分に入りません。平均値では、はっきり分かりません。`,`<b class="dtg">正解！</b> 中央値は${V[1]}点です。自分は${me}点なので、${eq?'<b>ちょうど真ん中</b>の人と同じ点数です':`上位半分に<b>入って${up?'います':'いません'}</b>`}（上から${rk}番目）。<b>真ん中より上か下か</b>を知りたいときは、中央値を使います。`,`最頻値は${V[2]}点です。いちばん多い点数ですが、そこが<b>真ん中とはかぎりません</b>。上位半分に入るかどうかは分かりません。`];
 }else{
  const U=25,lv=g.V.lv,s=lv*lv*(3-2*lv);o+=tx(24,36,'1か月に読んだ本の冊数（1本の柱が1人）',INK,19,'start');
  BK.forEach((B,b)=>{const x0=b?286:36,n=B.length,m=avg(B),N=n*40;B.forEach((v,i)=>{const h=(v+(m-v)*s)*U,x=x0+i*40+3,hi=ch===1&&(b?i===3||i===4:i===2)||ch===2&&b&&v===3,c=hi?CL[ch]:b?'#f3bf98':'#c3a9ea';
    if(h>.5){o+=`<rect x="${x}" y="${f1(Y-h)}" width="34" height="${f1(h)}" fill="${c}"/>`;for(let j=1;j*U<h-1;j++)o+=ln(x+1,Y-j*U,x+33,Y-j*U,'#fff',2)}
    o+=tx(x+17,Y-h-8,Math.abs(s-Math.round(s))<.01?(s>.5?m:v):'',hi?CL[ch]:INK,19)});
   o+=ln(x0-4,Y,x0+N+4,Y,INK,3)+tx(x0+N/2,Y+28,`${b?'B':'A'}班（${n}人）`,b?'#c85a00':PU,20)+tx(x0+N/2,Y+54,`合計 ${sum(B)}冊`,INK,18);
   if(ch>=0)o+=tx(x0+N/2,84,ch===2&&!b?'最頻値 決まらない':`${NM[ch]} ${[m,med(B),3][ch]}冊`,CL[ch],b||ch<2?24:20)});
  q='A班とB班で、<b>1人あたり</b>の冊数が多いのはどちらか、くらべたい。';
  L=['合計はA班が20冊、B班が24冊です。でも、人数がちがいます。どの代表値でくらべればよいかな？','<b class="dtg">正解！</b> 合計を全員に<b>同じ数ずつ分ける</b>と、A班は4冊、B班は3冊で、A班のほうが多いと分かります。<b>1人あたり</b>をくらべたいときは、平均値を使います。','中央値はA班が2冊、B班が3冊です。真ん中の人だけの冊数なので、8冊や9冊読んだ人の<b>多さが入っていません</b>。','A班は、同じ冊数の人が1人もいないので、最頻値が<b>1つに決まりません</b>。これではくらべられません。'];
 }
 $('dti1').firstChild.innerHTML=o;$('dtih').style.display=M.sc===1?'':'none';[0,1,2].forEach(i=>{press($('dtis'+i),i===M.sc);press($('dtic'+i),i===ch)});
 put('dtiq',q);stk('dtisay',L,ch+1)};
[0,1,2].forEach(i=>{$('dtis'+i).onclick=()=>{if(i===M.sc)return;M.sc=i;M.ch=-1;M.me=70;g.clear()};$('dtic'+i).onclick=()=>M.ch=i});
{let off=0;dragOn('dti1','dtih',p=>{const v=clamp((p.x+off-50)/5.2,0,100);g.hold('me',v);M.me=Math.round(v/5)*5},p=>off=XT(M.me)-p.x,()=>g.free('me'))}
animate($('dti1'),step);
parts.whichavg={get:()=>({sc:M.sc,ch:M.ch,me:M.me}),start:d=>{if(d){M.sc=d.sc;M.ch=d.ch;M.me=d.me}g.clear();M.key='';step(0)}};
}

/* ---- 7. 相対度数 ---- */
{
const A=[2,8,6,3,1],B1=[5,10,15,13,7],AC=PU,BB='#c85a00',M={m:0,n:50,k:1,key:''},g=glide(),Y=386,H=290,X=v=>66+(v+5)*9;
$('dtf1').innerHTML=`<g></g><rect x="${X(0)}" y="80" width="450" height="${Y-80}" fill="transparent" style="cursor:pointer" id="dtfh"/>`;
const step=dt=>{const q=M.n/50,Bn=B1.map(b=>b*q),top=M.m?.5:16*q,T={};for(let i=0;i<5;i++){T['a'+i]=(M.m?A[i]/20:A[i])/top;T['b'+i]=(M.m?Bn[i]/M.n:Bn[i])/top}T.k=M.k;const k=[g.step(T,dt),M.m,M.n,M.k].join();if(k===M.key)return;M.key=k;
 const K=M.k,y=v=>Y-v*H;let o=card()+`<rect x="${f1(X(g.V.k*10))}" y="80" width="90" height="${Y-80}" fill="#fff0b8"/>`+tx(16,64,M.m?'相対度数':'度数（人）',SB,17,'start');
 const nt=M.m?5:4;for(let i=0;i<=nt;i++)o+=ln(66,y(i/nt),606,y(i/nt),'#d3dfe6',1.5)+tx(56,y(i/nt)+6,M.m?(i/10).toFixed(1):top*i/nt,SB,17,'end');
 const gr=(c,s)=>{const v=i=>y(g.V[s+i]);let z='';for(let i=0;i<5;i++)z+=`<rect x="${X(i*10)}" y="${f1(v(i))}" width="90" height="${f1(Y-v(i))}" fill="${c}" opacity=".16"/>`;return z+`<path d="M${X(-5)} ${Y}${[0,1,2,3,4].map(i=>`L${X(i*10+5)} ${f1(v(i))}`).join('')}L${X(55)} ${Y}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`+[-1,0,1,2,3,4,5].map(i=>`<circle cx="${X(i*10+5)}" cy="${f1(i<0||i>4?Y:v(i))}" r="${i===K?9:6.5}" fill="#fff" stroke="${c}" stroke-width="4"/>`).join('')};
 o+=gr(BB,'b')+gr(AC,'a')+ln(66,Y,606,Y,INK,3);for(let v=0;v<=50;v+=10)o+=ln(X(v),Y,X(v),Y+7,INK,2.5)+tx(X(v),Y+29,v,INK,17);o+=tx(612,Y+52,'通学時間（分）',SB,16,'end');
 const ya=y(g.V['a'+K]),yb=y(g.V['b'+K]),xk=X(K*10+5),la=M.m?(A[K]/20).toFixed(2):A[K]+'人',lb=M.m?(Bn[K]/M.n).toFixed(2):Bn[K]+'人';{const pv=K?g.V['a'+(K-1)]:0,nx=K<4?g.V['b'+(K+1)]:0;o+=tx(xk-14,pv>g.V['a'+K]?ya+28:ya-12,la,AC,21,'end')+tx(xk+14,nx>g.V['b'+K]?yb+28:yb-12,lb,BB,21,'start')}
 o+=`<circle cx="230" cy="32" r="8" fill="${AC}"/>`+tx(246,39,'A中（20人）',AC,20,'start')+`<circle cx="410" cy="32" r="8" fill="${BB}"/>`+tx(426,39,`B中（${M.n}人）`,BB,20,'start');
 $('dtf1').firstChild.innerHTML=o;press($('dtfm0'),!M.m);press($('dtfm1'),!!M.m);setv('dtfn',M.n);$('dtfno').textContent=M.n+'人';
 const ks=`${K*10}分以上${K*10+10}分未満`,ra=A[K]/20,rb=Bn[K]/M.n;
 put('dtfc',[['A中',A[K],20,'dta'],['B中',Bn[K],M.n,'dto']].map(([t,f,n,c])=>`<div>${t}　${K*10}〜${K*10+10}分<b class="${c}">${M.m?`${f}÷${n}＝${(f/n).toFixed(2)}`:f+'人'}</b></div>`).join(''));
 stk('dtfsay',[`<b>${ks}</b>の人数は、A中が${A[K]}人、B中が${Bn[K]}人です。でも、全体の人数がちがうので、このままでは割合をくらべられません。`,`<b>${ks}</b>の割合は、${ra===rb?'A中とB中で<b>同じ</b>':`<b>${ra>rb?'A中':'B中'}のほうが大きい`+'</b>'}です。<b>相対度数＝その階級の度数÷度数の合計</b>。すべての階級の相対度数をたすと、1になります。`,'B中の人数がふえても、それぞれの階級の割合が同じなら、<b>相対度数のグラフは変わりません</b>。だから、人数がちがってもくらべられます。'],!M.m?0:M.n>50?2:1)};
$('dtfm0').onclick=()=>M.m=0;$('dtfm1').onclick=()=>M.m=1;inp('dtfn',v=>M.n=v);
$('dtfh').addEventListener('click',e=>{const x=new DOMPoint(e.clientX,e.clientY).matrixTransform($('dtf1').getScreenCTM().inverse()).x;M.k=clamp(Math.floor((x-X(0))/90),0,4)});
animate($('dtf1'),step);
parts.relfreq={get:()=>({m:M.m,n:M.n,k:M.k}),start:d=>{if(d){M.m=d.m;M.n=d.n;M.k=d.k}g.clear();M.key='';setv('dtfn',M.n,1);step(0)}};
}

/* ---- 8. 累積度数 ---- */
{
const F=[4,10,14,8,4],N=40,CU=F.map((_,i)=>sum(F.slice(0,i+1))),M={k:2,run:false,kf:0,key:''},g=glide(),Y=392,U=7.4,W=90,X=i=>74+i*W;
$('dtg1').innerHTML='<g></g>'+hit0('dtgh',36);
const step=dt=>{if(M.run){M.kf=calm?5:Math.min(5,M.kf+dt*.85);g.hold('k',M.kf);M.k=Math.max(1,Math.floor(M.kf+1e-6));if(M.kf>=5){M.run=false;g.free('k')}}
 const key=[g.step({k:M.k},dt),M.k,M.run].join();if(key===M.key)return;M.key=key;const kv=g.V.k,sh=M.run?Math.floor(M.kf+1e-6):M.k;
 let o=card()+tx(24,34,'40人の通学時間',INK,20,'start')+tx(12,66,'（人）',SB,16,'start')+tx(612,66,'（割合）',SB,16,'end');for(let v=0;v<=40;v+=10)o+=ln(74,Y-v*U,X(5)+16,Y-v*U,'#d3dfe6',1.5)+tx(62,Y-v*U+6,v,SB,17,'end')+tx(X(5)+24,Y-v*U+6,(v/40).toFixed(2),SB,16,'start');
 // 自分の階級の度数（こい色）が、前の階級までの合計（うすい色）の上に乗る
 for(let i=0;i<5;i++){const L=clamp(kv-i,0,1),s=L*L*(3-2*L),b=(i?CU[i-1]:0)*s*U,h=F[i]*U,x=X(i),lit=L>.5;if(b>.5)o+=`<rect x="${x}" y="${f1(Y-b)}" width="${W}" height="${f1(b)}" fill="#d9ecf8" stroke="#a9c9da" stroke-width="2"/>`;
  o+=`<rect x="${x}" y="${f1(Y-b-h)}" width="${W}" height="${h}" fill="${lit?'#7fbfe6':'#e4eaee'}" stroke="${lit?INK:GY}" stroke-width="2.5"/>`+tx(x+W-10,Y-b-8,`${lit&&i?'＋':''}${F[i]}`,lit?INK:SB,19,'end')}
 // 累積度数の折れ線（階級の右はしの点を結ぶ）
 {const kk=Math.floor(kv+1e-6),fr=kv-kk,c=i=>i?CU[i-1]:0;let p=`M${X(0)} ${Y}`;for(let i=1;i<=kk;i++)p+=`L${X(i)} ${f1(Y-c(i)*U)}`;const xe=X(kv),ye=Y-(c(kk)+(kk<5?F[kk]*fr:0))*U;if(fr>.01)p+=`L${f1(xe)} ${f1(ye)}`;o+=ln(74,ye,X(5)+16,ye,OR,3,'stroke-dasharray="3 8"')+ln(xe,86,xe,Y,OR,4)+`<path d="${p}" fill="none" stroke="${PU}" stroke-width="4.5" stroke-linejoin="round"/>`;for(let i=0;i<=kk;i++)o+=`<circle cx="${X(i)}" cy="${f1(Y-c(i)*U)}" r="6.5" fill="#fff" stroke="${PU}" stroke-width="3.5"/>`;
  o+=`<circle cx="${f1(xe)}" cy="66" r="21" fill="#ffe2cc" stroke="${OR}" stroke-width="4"/><path d="M${f1(xe-5)} 58l-9 8l9 8M${f1(xe+5)} 58l9 8l-9 8" fill="none" stroke="${OR}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;at0('dtgh',xe,66)}
 o+=ln(62,Y,X(5)+16,Y,INK,3);for(let i=0;i<=5;i++)o+=ln(X(i),Y,X(i),Y+7,INK,2.5)+tx(X(i),Y+29,i*10,i===M.k&&!M.run?'#b04f00':INK,i===M.k&&!M.run?21:17);o+=tx(612,Y+29,'（分）',SB,16,'end');
 $('dtg1').firstChild.innerHTML=o;const C=sh?CU[sh-1]:0;
 put('dtgk',`<span>${sh*10}分未満の人は <b>${C}人</b></span> <span>（全体の <b>${Math.round(C/N*100)}％</b>）</span>`);
 put('dtgtb',`<table class="dtt f"><tr><th>階級（分）</th><th>度数</th><th>累積<br>度数</th><th>累積<br>相対度数</th></tr>${F.map((f,i)=>`<tr${i===sh-1?' class="on"':''}><td>${i*10}以上 ${i*10+10}未満</td><td>${f}</td><td>${i<sh?CU[i]:'・'}</td><td>${i<sh?(CU[i]/N).toFixed(2):'・'}</td></tr>`).join('')}</table>`);
 $('dtggo').textContent=M.run?'最後まで進める':'最初から積み上げる';
 stk('dtgsay',['小さい階級からの度数の合計を<b>累積度数</b>、それを全体の人数でわった値を<b>累積相対度数</b>といいます。','累積相対度数が<b>0.5</b>をこえました。真ん中の人（20番目と21番目）がいるので、<b class="dtb">中央値</b>は20分以上30分未満の階級に入ります。','最後の階級まで積み上げると、累積度数は<b>全体の40人</b>、累積相対度数は<b>1</b>になります。'],sh===3?1:sh===5?2:0)};
const stop=()=>{M.run=false;g.free('k')};
$('dtggo').onclick=()=>{if(M.run){stop();M.k=5}else{M.run=true;M.kf=0;g.V.k=0}};
dragOn('dtg1','dtgh',p=>{const v=clamp((p.x-X(0))/W,1,5);g.hold('k',v);M.k=Math.round(v)},()=>M.run=false,()=>g.free('k'));
animate($('dtg1'),step);
parts.cumfreq={get:()=>({k:M.k}),start:d=>{if(d)M.k=d.k;M.run=false;g.clear();M.key='';step(0)}};
}

/* ---- 9. 相対度数と確率 ---- */
{
// p は当たりの割合。画びょうの 0.6 は、この図のために決めた値（本物は形によってちがう）
const IT=[{n:'画びょう',e:'上向き',s:'上向きになる',p:.6},{n:'コイン',e:'表',s:'表が出る',p:.5},{n:'さいころ',e:'1の目',s:'1の目が出る',p:1/6}],MAX=5000,M={it:0,C:[0],L:[],left:0,rate:0,acc:0,fly:-1,next:null,old:[],key:''},g=glide(),X0=70,X1=590,Y=394,H=206;
const PIP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
// 物の絵。f：1 が当たり（さいころは目の数）
const pic=(f,x,y,s,r=0)=>{const t=`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`;
 if(M.it===0)return`<g transform="${t}"><g transform="${f===1?'translate(0 17)':'translate(12 5) rotate(-120)'}"><path d="M-2.2 -8L0 -38L2.2 -8Z" fill="#6d7f8a" stroke="#6d7f8a" stroke-width="1.5" stroke-linejoin="round"/><path d="M-8 -9H8L10 -3H-10Z" fill="#c9631c"/><rect x="-21" y="-4" width="42" height="9" rx="4.5" fill="${OR}"/></g></g>`;
 if(M.it===1)return`<g transform="${t}"><circle r="25" fill="${f===1?'#ffd21f':'#cdd6db'}" stroke="${f===1?'#b98a00':'#7f8f99'}" stroke-width="3"/><text y="9" text-anchor="middle" style="fill:${INK};font-size:25px;font-weight:900">${f===1?'表':'裏'}</text></g>`;
 return`<g transform="${t}"><rect x="-24" y="-24" width="48" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>${PIP[f].map(([a,b])=>`<circle cx="${a*12}" cy="${b*12}" r="${f===1?8:4.6}" fill="${f===1?RC:INK}"/>`).join('')}</g>`};
const roll=()=>M.it===2?1+Math.floor(Math.random()*6):Math.random()<IT[M.it].p?1:0,add=f=>{M.C.push(M.C.at(-1)+(f===1?1:0));M.L.push(f);if(M.L.length>9)M.L.shift()};
const nice=n=>[10,20,50,100,200,500,1000,2000,5000].find(v=>n<=v)||5000,clear=()=>{M.C=[0];M.L=[];M.left=0;M.acc=0;M.fly=-1;M.key=''};
const step=dt=>{if(M.fly>=0){M.fly+=dt/.75;if(M.fly>=1||calm){M.fly=-1;add(M.next)}}
 if(M.left>0){M.acc+=calm?M.left:M.rate*dt;const a=Math.min(M.left,Math.floor(M.acc));M.acc-=a;M.left-=a;for(let i=0;i<a;i++)add(roll())}
 const n=M.C.length-1,h=M.C[n],big=Math.max(n,...M.old.map(c=>c.length-1)),xm=nice(big),I=IT[M.it],k=[g.step({xm},dt),n,M.it,M.fly.toFixed(3),M.old.length,M.left>0].join();if(k===M.key)return;M.key=k;
 let o=card()+`<rect x="14" y="14" width="592" height="126" rx="14" fill="#e3eff6"/>`;
 // 今投げている物と、最近の結果
 {const u=M.fly,y=u>=0?98-u*(1-u)*170:98;o+=ln(30,124,130,124,'#a9bcc7',3);o+=n||u>=0?pic(u>=0?M.next:M.L.at(-1),80,y,1,u>=0?u*720:0):pic(1,80,98,1);
  o+=tx(158,44,n?'最近の結果':`「${I.e}」になる割合は？`,SB,17,'start');M.L.slice(0,-1).concat(M.L.slice(-1)).forEach((f,i)=>{const x=180+i*47;if(f===1)o+=`<rect x="${x-22}" y="60" width="44" height="58" rx="10" fill="#fff" stroke="${OR}" stroke-width="3"/>`;o+=pic(f,x,90,.68)})}
 const X=v=>X0+(X1-X0)*v/g.V.xm,yy=v=>Y-v*H;o+=tx(14,168,`「${I.e}」の相対度数`,SB,17,'start');for(let v=0;v<=10;v+=2)o+=ln(X0,yy(v/10),X1,yy(v/10),'#d3dfe6',1.5)+tx(X0-10,yy(v/10)+6,(v/10).toFixed(1),SB,16,'end');
 for(let i=1;i<=5;i++){const v=xm*i/5;if(X(v)<X1+4)o+=ln(X(v),Y,X(v),Y+6,INK,2.5)+tx(X(v),Y+26,v,INK,16)}o+=tx(X0,Y+26,0,INK,16)+tx(X1+16,Y+44,'投げた回数（回）',SB,15,'end');
 const line=(C,c,w)=>{const m=Math.min(C.length-1,Math.floor(g.V.xm)),d=Math.max(1,Math.ceil(m/420));let p='';for(let i=1;i<=m;i+=d)p+=`${p?'L':'M'}${f1(X(i))} ${f1(yy(C[i]/i))}`;if(m)p+=`L${f1(X(m))} ${f1(yy(C[m]/m))}`;return`<path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`};
 for(const C of M.old)o+=line(C,'#b3c1ca',2.5);const fin=n>=1000&&!M.left;
 if(fin)o+=ln(X0,yy(I.p),X1,yy(I.p),RC,3,'stroke-dasharray="3 9"');
 if(n){o+=line(M.C,BC,4)+`<circle cx="${f1(X(n))}" cy="${f1(yy(h/n))}" r="7" fill="#fff" stroke="${BC}" stroke-width="4"/>`}if(fin)o+=tx(X1-6,yy(I.p)-16,`約${I.p.toFixed(2)}に近づく`,RC,20,'end');
 o+=ln(X0,Y,X1,Y,INK,3)+ln(X0,Y,X0,yy(1),INK,3);$('dth1').firstChild.innerHTML=o;
 IT.forEach((_,i)=>press($('dthi'+i),i===M.it));const busy=M.left>0||M.fly>=0;[1,10,100,1000].forEach((v,i)=>$('dthn'+i).disabled=busy||n+v>MAX);$('dthre').disabled=!n&&!busy;
 put('dthk',`<small>「${I.e}」の回数 ÷ 投げた回数</small><br><span>${n?`${h} ÷ ${n} ＝ <b>${Math.abs(+(h/n).toFixed(3)-h/n)>1e-9?'約':''}${(h/n).toFixed(3)}</b>`:'まだ投げていません'}</span>`);
 const set=M.it?'':'（この図の画びょうは、上向きになる割合をこちらで決めています。本物は、形によってちがいます。）';
 stk('dthsay',[`まず1回ずつ、次に10回、100回とふやして、グラフの動きを見てみよう。${set}`,`投げた回数が少ないうちは、相対度数は<b>大きく変わります</b>。もっと回数をふやしてみよう。`,`グラフのゆれが、だんだん小さくなってきました。1000回投げると、どうなるかな？`,`相対度数は、約${I.p.toFixed(2)}に近づきます。この値を、${I.s}<b>確率</b>といいます。確率は、起こりやすさを表す数です。${set}`],!n?0:n<100?1:n<1000?2:3)};
$('dth1').innerHTML='<g></g>';IT.forEach((_,i)=>$('dthi'+i).onclick=()=>{if(i===M.it)return;M.it=i;M.old=[];clear();g.clear()});
$('dthn0').onclick=()=>{M.next=roll();M.fly=0};[[10,12],[100,85],[1000,480]].forEach(([v,r],i)=>$('dthn'+(i+1)).onclick=()=>{M.left=v;M.rate=r;M.acc=0});
$('dthre').onclick=()=>{if(M.C.length>1)M.old=[...M.old,M.C].slice(-3);clear()};
animate($('dth1'),step);
parts.toss={get:()=>({it:M.it}),start:d=>{if(d)M.it=d.it;M.old=[];clear();g.clear();step(0)}};
}
}
