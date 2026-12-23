// 数学：正負の数（中1）
{
// 正の数は赤、負の数は青で、どのページもそろえる
const PC='#cf2438',NC='#1f6fd0',GY='#8a9aa3',SB='#55697a',GR='#1f8a4c',f1=v=>v.toFixed(1),col=v=>v>0?PC:v<0?NC:SB;
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const knob=(x,y,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="12" fill="#fff" stroke="${c}" stroke-width="5"/>`;
// 矢印の先につける、つかむ所
const ring=(x,y,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="21" fill="#fff" stroke="${c}" stroke-width="3.5"/>`;
const arrow=(x1,y1,x2,y2,c,w=9)=>{const d=Math.hypot(x2-x1,y2-y1);if(d<3)return'';const u=(x2-x1)/d,v=(y2-y1)/d,h=Math.min(22,d*.65),b=h*.6,bx=x2-u*h,by=y2-v*h;return(d>h?`<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" stroke="${c}" stroke-width="${w}"/>`:'')+`<path d="M${f1(x2)} ${f1(y2)}L${f1(bx-v*b)} ${f1(by+u*b)}L${f1(bx+v*b)} ${f1(by-u*b)}Z" fill="${c}"/>`};
// 数の書き方。sn：符号つき、mn：正の数は＋を省く、pn：かっこつき、cn：色つき
const sn=v=>v>0?'＋'+v:v<0?'−'+-v:'0',mn=v=>v<0?'−'+-v:''+v,pn=v=>v?`(${sn(v)})`:'0',cn=(v,s)=>`<span class="${v>0?'ngp':v<0?'ngn':''}">${s}</span>`;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="ngst">${L.map((t,i)=>`<span${i===k?'':' class="ngh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// 小数点の位置をそろえて書く（−5 と −5.5 で、数字が左右に動かないように）
const dc=(x,y,v,c,z,plus)=>{const[a,b]=(plus?sn(v):mn(v)).split('.');return tx(x+z*.3,y,a,c,z,'end')+(b?tx(x+z*.3,y,'.'+b,c,z,'start'):'')},od=(v,f=mn)=>f(v)+(Number.isInteger(v)?'<span style="visibility:hidden">.5</span>':'');
// くるっと反転する動き。f は反転した回数（途中は小数）
const sm=q=>q*q*(3-2*q),turn=f=>Math.PI*(Math.floor(f)+sm(f-Math.floor(f))),rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)),MK=(on,s='−')=>`<span class="ngm${on?' on':''}">${s}</span>`;
// 数直線：原点の x 座標 310、1めもり s、−n〜n。every おきに数を書く
const line=(y,s,n,every=1,z=17)=>{let o=ln(310-n*s-22,y,310+n*s+14,y,INK,3)+`<path d="M${310+n*s+26} ${y}l-14 -7v14Z" fill="${INK}"/>`;for(let i=-n;i<=n;i++){const x=310+i*s,b=i%every===0;o+=ln(x,y-(i?b?8:5:13),x,y+(i?b?8:5:13),INK,i?2.5:4);if(b)o+=tx(x,y+32,mn(i),i?SB:INK,i?z:z+4)}return o};

/* ---- 1. 符号と絶対値 ---- */
{
const M={v:-4,m:false,p:0,key:''},g=glide(),S=43,Y=280,X=v=>310+v*S;$('nga1').innerHTML='<g></g>'+hit('ngah',36);
const step=dt=>{const gk=g.step({v:M.v},dt);M.p=calm?+M.m:ease(M.p,+M.m,dt,9);const k=[gk,M.v,M.m,M.p>=1||M.p.toFixed(3)].join();if(k===M.key)return;M.key=k;const v=g.V.v,q=-v*M.p,c=col(M.v),c2=col(-M.v),A=Math.abs(M.v);
 let o=card()+`<rect x="24" y="${Y-150}" width="286" height="196" rx="14" fill="#e3effb"/><rect x="310" y="${Y-150}" width="286" height="196" rx="14" fill="#fce9eb"/>`+tx(40,Y-122,'← 負の数（−）',NC,18,'start')+tx(580,Y-122,'正の数（＋）→',PC,18,'end')+line(Y,S,6);
 // 0からの距離を帯で表す
 const band=(u,cc)=>Math.abs(u)<.04?'':`<rect x="${f1(Math.min(310,X(u)))}" y="${Y-46}" width="${f1(Math.abs(u)*S)}" height="24" fill="${cc}" opacity=".32"/>`+ln(310,Y-52,310,Y-16,cc,3)+ln(X(u),Y-52,X(u),Y-16,cc,3)+(Math.abs(u)>=.9?tx((310+X(u))/2,Y-62,`距離 ${A}`,cc,20):'');
 o+=(M.p>.02?band(q,c2)+`<circle cx="${f1(X(q))}" cy="${Y}" r="11" fill="${c2}" stroke="#fff" stroke-width="3"/>`:'')+band(v,c)+knob(X(v),Y,c);
 o+=dc(310,76,M.v,c,54,1)+(M.p>.95&&A?tx(X(-M.v),Y+72,sn(-M.v),c2,26)+tx(X(M.v),Y+72,sn(M.v),c,26)+tx(310,Y+122,'0からの距離が同じ',INK,22)+`<path d="M${f1(X(-A))} ${Y+82}V${Y+92}H${f1(X(A))}V${Y+82}" fill="none" stroke="${GY}" stroke-width="3"/>`:'');
 $('nga1').firstChild.innerHTML=o;at('ngah',X(v),Y);
 put('ngacell',[['数',cn(M.v,sn(M.v))],['符号',cn(M.v,M.v>0?'＋':M.v<0?'−':'なし')],['絶対値',A]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join(''));
 $('ngavo').innerHTML=od(M.v,sn);setv('ngav',M.v);$('ngam').textContent=M.m?'反対側の数をかくす':'絶対値が同じ数を見る';press($('ngam'),M.m);
 stk('ngasay',['0は、正の数でも負の数でもありません。0の絶対値は<b>0</b>です。',`絶対値が${A}の数は、<b>${sn(A)} と ${sn(-A)} の2つ</b>あります。`,`${sn(M.v)} は、0から<b>${A}</b>はなれています。だから、${sn(M.v)} の<b>絶対値は${A}</b>。数から符号をとったものと考えられます。`],!M.v?0:M.m?1:2)};
inp('ngav',v=>M.v=v,g.live('v'));$('ngam').onclick=()=>M.m=!M.m;
dragOn('nga1','ngah',p=>{const v=clamp((p.x-310)/S,-6,6);g.hold('v',v);M.v=Math.round(v*2)/2||0;setv('ngav',v,1)},null,()=>{g.free('v');setv('ngav',M.v,1)});
animate($('nga1'),step);
parts.abs={get:()=>({num:M.v,both:M.m}),start:d=>{if(d){M.v=d.num;M.m=d.both}g.clear();M.p=+M.m;M.key='';setv('ngav',M.v,1);step(0)}};
}

/* ---- 2. 数の大小 ---- */
{
const M={a:-5,b:-2,key:''},g=glide(),S=43,Y=236,X=v=>310+v*S,AC='#e0782a',BC='#7433c9',YA=Y-54,YB=Y-112;$('ngb1').innerHTML='<g></g>'+hit('ngbh1')+hit('ngbh2');
const step=dt=>{const gk=g.step({a:M.a,b:M.b},dt),k=[gk,M.a,M.b].join();if(k===M.key)return;M.key=k;const{a,b}=g.V,A=Math.abs(M.a),B=Math.abs(M.b),q=M.a<M.b?'＜':M.a>M.b?'＞':'＝';
 let o=card()+dc(196,64,M.a,AC,48)+tx(310,64,q,INK,48)+dc(430,64,M.b,BC,48)+line(Y,S,6);
 const pin=(v,y,c,n)=>ln(X(v),y,X(v),Y,c,4)+`<circle cx="${f1(X(v))}" cy="${Y}" r="7" fill="${c}"/><circle cx="${f1(X(v))}" cy="${y}" r="21" fill="#fff" stroke="${c}" stroke-width="5"/><text x="${f1(X(v))}" y="${y+7}" text-anchor="middle" style="fill:${c};font-size:21px;font-weight:900">${n}</text>`;
 o+=pin(b,YB,BC,'B')+pin(a,YA,AC,'A');
 o+=`<path d="M60 ${Y+62}H560" stroke="${GY}" stroke-width="5"/><path d="M584 ${Y+62}l-26 -12v24Z" fill="${GY}"/>`+tx(60,Y+92,'小さい',SB,20,'start')+tx(584,Y+92,'大きい',SB,20,'end');
 // 絶対値（0からの長さ）を下に並べる
 const bar=(v,y,c,n,t)=>`<rect x="${f1(Math.min(310,X(v)))}" y="${y}" width="${f1(Math.abs(v)*S)}" height="24" rx="4" fill="${c}" opacity=".45"/>`+(v>0?tx(298,y+19,`${n}の絶対値 ${t}`,c,19,'end'):tx(322,y+19,`${n}の絶対値 ${t}`,c,19,'start'));
 o+=ln(310,Y+112,310,Y+186,INK,3)+bar(a,Y+118,AC,'A',A)+bar(b,Y+156,BC,'B',B);
 $('ngb1').firstChild.innerHTML=o;at('ngbh1',X(a),YA);at('ngbh2',X(b),YB);
 $('ngbao').innerHTML=od(M.a);$('ngbbo').innerHTML=od(M.b);setv('ngba',M.a);setv('ngbb',M.b);const w=`右にある<b>${M.a>M.b?'A':'B'}</b>のほうが、大きい数です。<br>`;
 stk('ngbsay',['AとBは同じ場所にあるので、<b>等しい</b>数です。',w+'負の数どうしでは、<b>絶対値が大きいほど小さく</b>なります。',w+'正の数どうしでは、<b>絶対値が大きいほど大きく</b>なります。',w+'<b>負の数 ＜ 0 ＜ 正の数</b> なので、絶対値をくらべなくても分かります。',w+'0は、<b>負の数より大きく、正の数より小さい</b>数です。'],M.a===M.b?0:M.a<0&&M.b<0?1:M.a>0&&M.b>0?2:M.a*M.b<0?3:4)};
inp('ngba',v=>M.a=v,g.live('a'));inp('ngbb',v=>M.b=v,g.live('b'));
for(const[h,k]of[['ngbh1','a'],['ngbh2','b']])dragOn('ngb1',h,p=>{const v=clamp((p.x-310)/S,-6,6);g.hold(k,v);M[k]=Math.round(v*2)/2||0;setv('ngb'+k,v,1)},null,()=>{g.free(k);setv('ngb'+k,M[k],1)});
animate($('ngb1'),step);
parts.compare={get:()=>({na:M.a,nb:M.b}),start:d=>{if(d){M.a=d.na;M.b=d.nb}g.clear();M.key='';setv('ngba',M.a,1);setv('ngbb',M.b,1);step(0)}};
}

/* ---- 3. 加法 ---- */
{
const M={a:4,b:-6,key:''},g=glide(),S=22,X=v=>310+v*S,Y1=116,Y2=216,Y=324;$('ngc1').innerHTML='<g></g>'+hit('ngch1')+hit('ngch2');
const step=dt=>{const gk=g.step({a:M.a,b:M.b},dt),k=[gk,M.a,M.b].join();if(k===M.key)return;M.key=k;const{a,b}=g.V,r=M.a+M.b,x0=X(a),x2=X(a+b),ca=col(M.a),cb=col(M.b),A=Math.abs(M.a),B=Math.abs(M.b);
 let o=card()+line(Y,S,12,3,18)+ln(310,Y1,310,Y-16,GY,3,ds)+ln(x0,Y1,x0,Y2,GY,3,ds)+ln(x2,Y2+58,x2,Y-14,GR,3,ds);
 o+=ring(x0,Y1,ca)+ring(x2,Y2,cb)+arrow(310,Y1,x0,Y1,ca)+arrow(x0,Y2,x2,Y2,cb)+`<circle cx="310" cy="${Y1}" r="6" fill="${INK}"/><circle cx="${f1(x0)}" cy="${Y2}" r="6" fill="${INK}"/>`;
 const mid=(p,q)=>clamp((p+q)/2,130,490),go=v=>v?`${v>0?'右':'左'}へ${Math.abs(v)}`:'動かない';
 o+=tx(mid(310,x0),Y1-34,`${sn(M.a)}（${go(M.a)}）`,ca,23)+tx(mid(x0,x2),Y2+48,`${sn(M.b)}（${go(M.b)}）`,cb,23)+`<circle cx="${f1(x2)}" cy="${Y}" r="11" fill="${GR}" stroke="#fff" stroke-width="3"/>`+tx(clamp(x2,80,540),Y+78,`答え ${sn(r)}`,GR,30);
 $('ngc1').firstChild.innerHTML=o;at('ngch1',x0,Y1);at('ngch2',x2,Y2);
 put('ngceq',`<span>${cn(M.a,pn(M.a))} ＋ ${cn(M.b,pn(M.b))}</span> <span>＝ ${cn(r,sn(r))}</span>`);$('ngcao').textContent=sn(M.a);$('ngcbo').textContent=sn(M.b);setv('ngca',M.a);setv('ngcb',M.b);
 stk('ngcsay',['0をたしても、もとの数は変わりません。',`同じ符号なので、矢印は<b>同じ向き</b>にのびます。絶対値をたして（${A} ＋ ${B} ＝ ${A+B}）、共通の符号「${r>0?'＋':'−'}」をつけます。`,'絶対値が同じで符号がちがうので、ちょうどもどって<b>0</b>になります。',`ちがう符号なので、矢印は<b>反対向き</b>に打ち消し合います。絶対値の大きいほうから小さいほうをひいて（${Math.max(A,B)} − ${Math.min(A,B)} ＝ ${Math.abs(r)}）、絶対値の大きいほうの符号「${r>0?'＋':'−'}」をつけます。`],!M.a||!M.b?0:M.a*M.b>0?1:!r?2:3)};
inp('ngca',v=>M.a=v,g.live('a'));inp('ngcb',v=>M.b=v,g.live('b'));$('ngcsw').onclick=()=>{[M.a,M.b]=[M.b,M.a]};
dragOn('ngc1','ngch1',p=>{const v=clamp((p.x-310)/S,-6,6);g.hold('a',v);M.a=Math.round(v)||0;setv('ngca',v,1)},null,()=>{g.free('a');setv('ngca',M.a,1)});
dragOn('ngc1','ngch2',p=>{const v=clamp((p.x-X(g.V.a))/S,-6,6);g.hold('b',v);M.b=Math.round(v)||0;setv('ngcb',v,1)},null,()=>{g.free('b');setv('ngcb',M.b,1)});
animate($('ngc1'),step);
parts.plus={get:()=>({na:M.a,nb:M.b}),start:d=>{if(d){M.a=d.na;M.b=d.nb}g.clear();M.key='';setv('ngca',M.a,1);setv('ngcb',M.b,1);step(0)}};
}

/* ---- 4. 減法 ---- */
{
// 正の数は右向き、負の数は左向きの矢印。「ひく」で、その矢印を反転させる。k：反転させたか、f：動きの途中
const M={a:3,b:-4,k:0,f:0,key:''},g=glide(),S=27,X=v=>310+v*S,Y1=112,Y2=222,Y=330;$('ngd1').innerHTML='<g></g>'+hit('ngdh',36);
const need=()=>M.b?1:0,sp=v=>`${v>0?'右':'左'}へ${Math.abs(v)}`;
const step=dt=>{const gk=g.step({a:M.a,b:M.b},dt),K=need();M.f=calm?M.k:clamp(M.f+dt*1.1,0,M.k);const k=[gk,M.a,M.b,M.k,M.f===M.k||M.f.toFixed(3)].join();if(k===M.key)return;M.key=k;
 const{a,b}=g.V,n=Math.abs(b),N=Math.abs(M.b),still=M.f===M.k,done=still&&M.k===K,r=M.a-M.b,x0=X(a),th=turn(M.f),cs=Math.cos(th),x2=x0+b*S*cs,y2=Y2-Math.sin(th)*54*Math.min(1,n/2),d=cs>0?1:-1,cc=col(b*d);
 let o=card()+line(Y,S,10,5,18)+ln(310,Y1,310,Y-16,GY,3,ds)+ln(x0,Y1,x0,Y2,GY,3,ds)+(done?ln(X(r),Y2+(N?62:0),X(r),Y-16,GR,3,ds):'');
 if(M.k&&N)o+=arrow(x0,Y2,x0+b*S,Y2,'#cfd9de',8);
 o+=ring(x0,Y1,col(M.a))+arrow(310,Y1,x0,Y1,col(M.a))+`<circle cx="310" cy="${Y1}" r="6" fill="${INK}"/>`+arrow(x0,Y2,x2,y2,cc,11)+`<circle cx="${f1(x0)}" cy="${Y2}" r="7" fill="${INK}"/>`;
 o+=tx(clamp((310+x0)/2,130,490),Y1-34,`${sn(M.a)}`,col(M.a),25);
 // 今の矢印が表しているもの
 if(N&&still)o+=tx(clamp((x0+x2)/2,150,470),Y2+48,M.k?`反転して ${sp(-M.b)}`:`${sn(M.b)} は ${sp(M.b)}`,cc,25);
 if(done)o+=`<circle cx="${f1(X(r))}" cy="${Y}" r="11" fill="${GR}" stroke="#fff" stroke-width="3"/>`+tx(clamp(X(r),80,540),Y+82,`答え ${sn(r)}`,GR,32);
 $('ngd1').firstChild.innerHTML=o;at('ngdh',x0,Y1);
 const q=v=>cn(v,pn(v)),m1=MK(M.k);
 put('ngdeq',`<span>${q(M.a)} ${m1} ${q(M.b)}</span><br><span${done?'':' class="ngh"'}>＝ ${q(M.a)} ＋ ${q(-M.b||0)}</span> <span${done?'':' class="ngh"'}>＝ ${cn(r,sn(r))}</span>`);
 $('ngdgo').textContent=!K?'0をひくと、動かない':M.k?'ひく前に戻す':'ひく（矢印を反転する）';$('ngdgo').disabled=!K;
 $('ngdao').textContent=sn(M.a);$('ngdbo').textContent=sn(M.b);setv('ngda',M.a);setv('ngdb',M.b);
 stk('ngdsay',['0をひいても、もとの数は変わりません。',`まず ${sn(M.a)} の所へ進みます。${sn(M.b)} は、<b>${M.b>0?'正':'負'}の方向（${M.b>0?'右':'左'}）への矢印</b>です。これを「ひく」と、どうなるかな？`,`<b>ひく</b>と、矢印が<b>反転</b>して、${sp(-M.b)}進みます。だから、${sn(M.b)} をひくことは、<b>${sn(-M.b)} をたす</b>ことと同じです。`],!K?0:M.k?2:1)};
const z0=()=>{M.k=0;M.f=0};$('ngdgo').onclick=()=>{if(M.k<need())M.k++;else z0()};inp('ngda',v=>M.a=v,g.live('a'));inp('ngdb',v=>{if(v!==M.b){M.b=v;z0()}});
dragOn('ngd1','ngdh',p=>{const v=clamp((p.x-310)/S,-5,5);g.hold('a',v);M.a=Math.round(v)||0;setv('ngda',v,1)},null,()=>{g.free('a');setv('ngda',M.a,1)});
animate($('ngd1'),step);
parts.minus={get:()=>({from:M.a,sub:M.b,flip:M.k}),start:d=>{if(d){M.a=d.from;M.b=d.sub;M.k=d.flip}g.clear();M.f=M.k;M.key='';setv('ngda',M.a,1);setv('ngdb',M.b,1);step(0)}};
}

/* ---- 5. 項をまとめる ---- */
{
const M={L:[3,-5,2,-4],s:0,key:''},P=[],U=30,X0=112,Y0=[86,162,238,314];
const goal=()=>{let p=0,n=0;return M.L.map((v,i)=>{if(!M.s)return[0,Y0[i]];const u=v>0?p:n;if(v>0)p+=v;else n-=v;return[u,v>0?150:226]})};
const step=dt=>{const G=goal(),pos=M.L.filter(v=>v>0).reduce((a,b)=>a+b,0),neg=-M.L.filter(v=>v<0).reduce((a,b)=>a+b,0),r=pos-neg,mn2=Math.min(pos,neg);M.L.forEach((_,i)=>{const e=P[i]??=[...G[i],0];for(const j of[0,1])e[j]=calm?G[i][j]:ease(e[j],G[i][j],dt,7);e[2]=calm?+(M.s>2):ease(e[2],+(M.s>2),dt,5)});
 const k=[M.L,M.s,P.map(e=>e.map(v=>v.toFixed(2)))].join();if(k===M.key)return;M.key=k;let o=card();
 if(M.s)o+=tx(26,112,'正の項',PC,20,'start')+tx(26,304,'負の項',NC,20,'start');
 M.L.forEach((v,i)=>{const[u,y,f]=P[i],c=col(v);if(!M.s)o+=tx(92,y+28,sn(v),c,30,'end');for(let j=0;j<Math.abs(v);j++){const off=f*clamp(mn2-(u+j),0,1);o+=`<g opacity="${(1-off*.8).toFixed(2)}"><rect x="${f1(X0+(u+j)*U+1.5)}" y="${f1(y)}" width="${U-3}" height="38" rx="6" fill="${c}"/><path d="M${f1(X0+(u+j)*U+9)} ${f1(y+19)}h12${v>0?`m-6 -6v12`:''}" stroke="#fff" stroke-width="3"/></g>`}
  if(M.s===1)o+=tx(X0+(u+Math.abs(v)/2)*U,v>0?y-12:y+64,sn(v),c,24)});
 if(M.s>1)o+=tx(92,179,sn(pos),PC,30,'end')+tx(92,255,sn(-neg),NC,30,'end');
 if(M.s>2)o+=(mn2?`<rect x="${X0-6}" y="142" width="${mn2*U+12}" height="130" rx="12" fill="none" stroke="${GY}" stroke-width="3" stroke-dasharray="7 7"/>`+tx(X0+mn2*U/2,132,'打ち消し合って0',SB,19):'')+tx(310,390,r?`残りは ${sn(r)}`:'残りは 0',GR,34);
 $('nge1').innerHTML=o;
 const ex=L=>L.map((v,i)=>i?`${v<0?' − ':' ＋ '}${cn(v,Math.abs(v))}`:cn(v,mn(v))).join(''),so=[...M.L.filter(v=>v>0),...M.L.filter(v=>v<0)],E=[ex(M.L),'＝ '+ex(so),'＝ '+ex([pos,-neg]),'＝ '+cn(r,mn(r))];
 put('ngeeq',E.map((e,i)=>`<span style="display:block;visibility:${i<=M.s?'visible':'hidden'}">${e}</span>`).join(''));$('ngego').textContent=['① 正の項と負の項に分ける','② それぞれをまとめる','③ 打ち消し合わせる','もう一度、最初から'][M.s];
 put('ngesay',[`かっこを使わないこの式は、${M.L.map(v=>cn(v,pn(v))).join('＋')} と同じ意味です。${M.L.map(v=>`<b>${sn(v)}</b>`).join('、')} を、この式の<b>項</b>といいます。`,'たし算は順番を変えてもよいので、項を<b>符号ごと</b>動かして、正の項と負の項に集めます。',`正の項の和は <b>${sn(pos)}</b>、負の項の和は <b>${sn(-neg)}</b> です。`,`＋1と−1は、1つずつ打ち消し合います。${r?`残った <b>${mn(r)}</b> が答えです。`:'ちょうど全部なくなって、答えは<b>0</b>です。'}`][M.s])};
$('ngego').onclick=()=>M.s=(M.s+1)%4;$('ngerd').onclick=()=>{let L,t=JSON.stringify(M.L);do{L=[0,0,0,0].map(()=>(1+Math.floor(Math.random()*7))*(Math.random()<.5?-1:1))}while(L.filter(v=>v>0).length<1||L.filter(v=>v<0).length<1||JSON.stringify(L)===t||L.filter(v=>v>0).reduce((a,b)=>a+b,0)>15||L.filter(v=>v<0).reduce((a,b)=>a-b,0)>15);M.L=L;M.s=0;P.length=0};
animate($('nge1'),step);
parts.terms={get:()=>({list:[...M.L],stage:M.s}),start:d=>{if(d){M.L=[...d.list];M.s=d.stage}P.length=0;M.key='';step(0)}};
}

/* ---- 6. 乗法 ---- */
{
// まず符号を気にせず |かける数| つ分をつくり、かける数に「−」があれば反転させる。k：進んだ段階（1：つなげた、2：反転した）
const M={u:-2,n:-3,k:0,e:0,f:0,key:''},g=glide(),S=22,X=v=>310+v*S,Y1=104,Y2=214,Y=326,QD=[[1,1],[-1,1],[1,-1],[-1,-1]],sg=v=>v>0?'＋':'−',need=()=>!M.u||!M.n?0:M.n<0?2:1;
$('ngfq').innerHTML=QD.map(([a,b],i)=>`<button data-i="${i}">(${sg(a)}) × (${sg(b)})</button>`).join('');
const step=dt=>{const gk=g.step({u:M.u},dt),N=Math.abs(M.n),K=need(),te=M.k?1:0,tf=M.k>1?1:0;M.e=calm?te:clamp(M.e+dt/(.3+N*.3),0,te);if(M.e===te)M.f=calm?tf:clamp(M.f+dt*1.1,0,tf);
 const still=M.e===te&&M.f===tf,k=[gk,M.u,M.n,M.k,still||[M.e.toFixed(3),M.f.toFixed(3)]].join();if(k===M.key)return;M.key=k;
 const u=g.V.u,z=!K,done=z||still&&M.k===K,r=M.u*M.n||0,mid=M.u*N,th=turn(M.f),cs=Math.cos(th),lift=Math.sin(th)*54*Math.min(1,Math.abs(mid)/2),cu=col(M.u),cc=cs>0?cu:col(-M.u),len=N?1+(N-1)*M.e:0;
 let o=card()+line(Y,S,12,3,18)+ln(310,Y1,310,Y-16,GY,3,ds);
 o+=arrow(310,Y1,X(u),Y1,cu,11)+`<circle cx="310" cy="${Y1}" r="6" fill="${INK}"/>`+tx(clamp((310+X(u))/2,130,490),Y1-28,`1つ分 ${sn(M.u)}`,cu,24);
 if(M.k>1&&M.f>0)for(let i=0;i<N;i++)o+=arrow(X(u*i),Y2,X(u*(i+1)),Y2,'#cfd9de',8);
 if(M.k)for(let i=0;i<Math.ceil(len-1e-6);i++){const p=i,q=Math.min(i+1,len),P=v=>[310+u*v*S*cs,Y2-lift*v/N];o+=arrow(...P(p),...P(q),cc,11)}
 if(M.k)o+=`<circle cx="310" cy="${Y2}" r="7" fill="${INK}"/>`;
 if(M.k&&still)o+=tx(clamp((310+X(M.k>1?-mid:mid))/2,150,470),Y2+46,M.k>1?`反転して ${sn(r)}`:`${N}つ分で ${sn(mid)}`,cc,25);
 if(done)o+=(r?ln(X(r),Y2+60,X(r),Y-16,GR,3,ds):'')+`<circle cx="${f1(X(r))}" cy="${Y}" r="11" fill="${GR}" stroke="#fff" stroke-width="3"/>`+tx(clamp(X(r),80,540),Y+82,`答え ${sn(r)}`,GR,32);
 $('ngf1').innerHTML=o;const h=v=>v?'':' class="ngh"',s1=z||M.k&&(M.k>1||still);
 put('ngfeq',`<span>${cn(M.u,pn(M.u))} × ${M.n<0?`<span class="ngn">(${MK(M.k>1)}${N})</span>`:cn(M.n,pn(M.n))} ＝ ${done?cn(r,sn(r)):'？'}</span><span class="ngl"><span${h(s1&&K>1)}>${cn(M.u,pn(M.u))} × ${N} ＝ ${cn(mid,sn(mid))}</span><br><span${h(done&&K>1)}>「−」で反転 → ${cn(r,sn(r))}</span></span>`);
 $('ngfq').querySelectorAll('button').forEach((b,i)=>press(b,Math.sign(M.u)===QD[i][0]&&Math.sign(M.n)===QD[i][1]));
 $('ngfuo').textContent=sn(M.u);$('ngfno').textContent=sn(M.n);setv('ngfu',M.u);setv('ngfn',M.n);$('ngfgo').disabled=z;$('ngfgo').textContent=z?'0をかけると、いつも0':M.k===K?'最初に戻す':M.k?'② 「−」で反転する':`${K>1?'① まず、':''}${N}つ分にする`;
 stk('ngfsay',['どちらかが0のときは、進まないので、<b>積は0</b>です。',`${sn(M.n)} をかけます。まず、<b>${sn(M.u)} の矢印を${N}つ分</b>つなげよう。`,`${sn(M.u)} の${N}つ分で、答えは <b>${sn(mid)}</b>。＋の数をかけるときは、<b>向きは変わりません</b>。`,`「−」はまだ使わずに、${sn(M.u)} × ${N} ＝ <b>${sn(mid)}</b>。次に、かける数の「−」で向きを反転させます。`,`負の数をかけると、向き（符号）が<b>反転</b>します。${sn(mid)} が <b>${sn(r)}</b> になるので、${M.u<0?'負 × 負 は<b>正</b>':'正 × 負 は<b>負</b>'}です。`],z?0:!M.k?1:K===1?2:M.k===1?3:4)};
const z0=()=>{M.k=M.e=M.f=0};
$('ngfq').onclick=e=>{const b=e.target.closest('button');if(!b)return;const[p,q]=QD[b.dataset.i];M.u=p*(Math.abs(M.u)||2);M.n=q*(Math.abs(M.n)||3);z0();setv('ngfu',M.u,1);setv('ngfn',M.n,1)};
inp('ngfu',v=>{if(v!==M.u){M.u=v;z0()}},g.live('u'));inp('ngfn',v=>{if(v!==M.n){M.n=v;z0()}});$('ngfgo').onclick=()=>{if(M.k<need())M.k++;else z0()};
animate($('ngf1'),step);
parts.times={get:()=>({num:M.u,rep:M.n,stage:M.k}),start:d=>{if(d){M.u=d.num;M.n=d.rep;M.k=d.stage}g.clear();M.e=M.k?1:0;M.f=M.k>1?1:0;M.key='';setv('ngfu',M.u,1);setv('ngfn',M.n,1);step(0)}};
}

/* ---- 7. 積の符号 ---- */
{
const V=[2,3,1,2,5],M={m:[1,0,0,0,0],key:''},F=V.map(()=>0);
const step=dt=>{V.forEach((_,i)=>F[i]=calm?M.m[i]:ease(F[i],M.m[i],dt,8));const k=[M.m,F.map(v=>v.toFixed(3))].join();if(k===M.key)return;M.key=k;const n=M.m.filter(Boolean).length,c=n%2?NC:PC,ans=(n%2?-1:1)*60;
 let o=card();V.forEach((v,i)=>{const x=70+i*120,q=Math.max(.04,Math.abs(Math.cos(F[i]*Math.PI))),neg=F[i]>.5,cc=neg?NC:PC;o+=`<g data-i="${i}" style="cursor:pointer" transform="translate(${x} 112)"><g transform="scale(${q.toFixed(3)} 1)"><rect x="-44" y="-58" width="88" height="116" rx="14" fill="${neg?'#e3effb':'#fce9eb'}" stroke="${cc}" stroke-width="4"/>${tx(0,14,(neg?'−':'＋')+v,cc,36)}</g></g>`+(i<4?tx(x+60,122,'×',INK,26):'')});
 // −を2個ずつ組にする
 o+=tx(310,216,n?`− は ${n}個`:'− は 0個',INK,24);const pr=Math.floor(n/2),W=n*52+pr*26,sx=310-W/2;let x=sx;for(let i=0;i<n;i++){const paired=i<pr*2;if(paired&&i%2===0)o+=`<rect x="${x}" y="236" width="104" height="60" rx="16" fill="#fff" stroke="${PC}" stroke-width="3"/>`+tx(x+52,326,'元に戻る',PC,20);o+=`<circle cx="${x+26}" cy="266" r="19" fill="${NC}"/><path d="M${x+17} 266h18" stroke="#fff" stroke-width="5"/>`;if(!paired)o+=tx(x+26,326,'あまり',NC,20);x+=52+(paired&&i%2?26:0)}
 o+=tx(310,404,`積は ${sn(ans)}`,c,40);$('ngh1').innerHTML=o;
 put('ngheq',`<span>${V.map((v,i)=>cn(M.m[i]?-1:1,`(${M.m[i]?'−':'＋'}${v})`)).join('×')}</span><br><span>＝ ${cn(ans,sn(ans))}</span>`);$('nghp').disabled=n===5;$('nghm').disabled=!n;
 put('nghsay',!n?'負の数が1つもないので、積は<b>正</b>です。カードをタップして、−をふやしてみよう。':n%2?`負の数が<b>${n}個（奇数個）</b>。負の数を1つかけるごとに反転し、2つで元の向きに戻ります。<b>1個あまる</b>ので、積の符号は<b>−</b>です。`:`負の数が<b>${n}個（偶数個）</b>。負の数を1つかけるごとに反転し、2つで元の向きに戻ります。<b>あまりがない</b>ので、積の符号は<b>＋</b>です。`)};
$('ngh1').onclick=e=>{const b=e.target.closest('[data-i]');if(b)M.m[b.dataset.i]^=1};$('nghp').onclick=()=>{const i=M.m.indexOf(0);if(i>=0)M.m[i]=1};$('nghm').onclick=()=>{const i=M.m.lastIndexOf(1);if(i>=0)M.m[i]=0};
animate($('ngh1'),step);
parts.signs={get:()=>({neg:[...M.m]}),start:d=>{if(d)M.m=[...d.neg];M.m.forEach((v,i)=>F[i]=v);M.key='';step(0)}};
}

/* ---- 8. 累乗 ---- */
{
const M={v:3,e:2,key:''},UP=['','','²','³'];
const step=()=>{const k=[M.v,M.e].join();if(k===M.key)return;M.key=k;const v=M.v,e=M.e,p=v**e,r1=e%2?-p:p,sup=(s,x,y,c,z)=>`<text x="${x}" y="${y}" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`;
 let o=card('#fff')+`<rect x="1" y="1" width="618" height="448" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;
 const row=(y,neg)=>{const n=neg?120:58,x0=48,bg=neg?'#e3effb':'#fce9eb',cc=neg?NC:PC;let q='';
  q+=neg?`<rect x="${x0-8}" y="${y-46}" width="${n+6}" height="62" rx="12" fill="${bg}" stroke="${cc}" stroke-width="3"/>`+sup(`(−${v})`,x0+4,y,INK,44)+sup(e,x0+n+4,y-24,'#e0782a',28):sup('−',x0-4,y,INK,44)+`<rect x="${x0+46}" y="${y-46}" width="46" height="62" rx="12" fill="${bg}" stroke="${cc}" stroke-width="3"/>`+sup(v,x0+56,y,INK,44)+sup(e,x0+98,y-24,'#e0782a',28);
  q+=tx(212,y-4,'＝',INK,30);let x=240;if(!neg){q+=sup('−(',x,y,INK,38);x+=54}const w=neg?90:46;for(let i=0;i<e;i++){q+=`<rect x="${x}" y="${y-42}" width="${w}" height="56" rx="10" fill="${bg}" stroke="${cc}" stroke-width="2.5"/>`+tx(x+w/2,y-2,neg?`(−${v})`:v,cc,32);x+=w;if(i<e-1){q+=tx(x+15,y-4,'×',INK,24);x+=30}}if(!neg)q+=sup(')',x+4,y,INK,38);return q};
 o+=tx(28,44,`① −${v} を${e}個かける`,NC,24,'start')+row(120,true)+tx(48,192,`＝ ${sn(r1)}`,col(r1),38,'start')+`<path d="M24 222H596" stroke="#d6e2e8" stroke-width="3"/>`+tx(28,266,`② ${v} だけを${e}個かけて、最後に−をつける`,PC,24,'start')+row(342,false)+tx(48,414,`＝ ${sn(-p)}`,NC,38,'start');
 $('ngi1').innerHTML=o;$('ngivo').textContent=v;setv('ngiv',v);press($('ngi2'),e===2);press($('ngi3'),e===3);
 put('ngieq',`<span>(−${v})${UP[e]} ＝ ${cn(r1,sn(r1))}</span><br><span>−${v}${UP[e]} ＝ ${cn(-1,sn(-p))}</span>`);
 put('ngisay',`小さく書いた数（<b>指数</b>）は、<b>すぐ左にあるもの</b>を何個かけるかを表します。かっこがあれば、かっこの中ぜんぶです。${e===2?`<br>2乗では、かっこがあるかないかで、<b>答えの符号がちがいます</b>。`:`<br>3乗では、答えは同じになりますが、<b>計算の意味はちがいます</b>。`}`)};
inp('ngiv',v=>M.v=v);$('ngi2').onclick=()=>M.e=2;$('ngi3').onclick=()=>M.e=3;animate($('ngi1'),step);
parts.powers={get:()=>({num:M.v,ex:M.e}),start:d=>{if(d){M.v=d.num;M.e=d.ex}M.key='';setv('ngiv',M.v,1);step()}};
}

/* ---- 9. 仮平均 ---- */
{
const M={L:[72,85,78,90,75],k0:70,show:false,key:''},g=glide(),Y=v=>388-(v-50)*6.6,X=i=>112+i*92;$('ngj1').innerHTML='<g></g>'+hit('ngjh',34)+M.L.map((_,i)=>hit('ngjp'+i,30)).join('');
const step=dt=>{const T={k0:M.k0};M.L.forEach((v,i)=>T['v'+i]=v);const gk=g.step(T,dt),k=[gk,M.L,M.k0,M.show].join();if(k===M.key)return;M.key=k;const K=g.V.k0,D=M.L.map(v=>v-M.k0),sum=D.reduce((a,b)=>a+b,0),av=M.k0+sum/5;
 let o=card('#fff')+`<rect x="1" y="1" width="618" height="448" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let v=50;v<=100;v+=10)o+=ln(60,Y(v),560,Y(v),'#dbe5ea',1.5)+tx(50,Y(v)+6,v,SB,17,'end');o+=tx(16,32,'（点）',SB,16,'start');
 M.L.forEach((v,i)=>{const y=g.V['v'+i],d=y-K,c=col(D[i]);o+=`<rect x="${X(i)-20}" y="${f1(Math.min(Y(y),Y(K)))}" width="40" height="${f1(Math.abs(d)*6.6)}" fill="${c}" opacity=".35"/>`});
 o+=`<path d="M60 ${f1(Y(K))}H566" stroke="#e0782a" stroke-width="5"/>`;if(M.show)o+=ln(60,Y(av),560,Y(av),GR,4,'stroke-dasharray="3 9"')+tx(64,Y(av)+(av>=M.k0?-10:24),`平均 ${+av.toFixed(1)}`,GR,19,'start');
 M.L.forEach((v,i)=>{const y=g.V['v'+i],c=col(D[i]);o+=`<circle cx="${X(i)}" cy="${f1(Y(y))}" r="13" fill="#fff" stroke="${c}" stroke-width="5"/>`+tx(X(i),Y(y)+(y>=K?-22:36),sn(D[i]),c,23)+tx(X(i),422,`${i+1}回目`,SB,16)+tx(X(i),442,`${v}点`,INK,18)});
 o+=`<circle cx="584" cy="${f1(Y(K))}" r="23" fill="#ffe2cc" stroke="#e0782a" stroke-width="4"/><path d="M576 ${f1(Y(K)-5)}l8 -9l8 9M576 ${f1(Y(K)+5)}l8 9l8 -9" fill="none" stroke="#e0782a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
 $('ngj1').firstChild.innerHTML=o;at('ngjh',584,Y(K));M.L.forEach((_,i)=>at('ngjp'+i,X(i),Y(g.V['v'+i])));
 $('ngjko').textContent=M.k0+'点';setv('ngjk',M.k0);press($('ngjs'),M.show);$('ngjs').textContent=M.show?'平均の線をかくす':'平均の線を見る';
 put('ngjeq',`<small>差の合計</small><br><span>${D.map((d,i)=>i?(d<0?' − ':' ＋ ')+cn(d,Math.abs(d)):cn(d,mn(d))).join('')}</span> <span>＝ ${cn(sum,mn(sum))}</span><br><small>平均</small><br><span>${M.k0} ＋ ${sum<0?`(${mn(sum)})`:sum} ÷ 5</span> <span>＝ <b style="color:${GR}">${+av.toFixed(1)}</b></span>`);
 put('ngjsay','オレンジの線が<b>仮平均</b>です。仮平均をどこに決めても、<b>平均は変わりません</b>。差が小さくなる所に決めると、計算が楽になります。')};
inp('ngjk',v=>M.k0=v,g.live('k0'));$('ngjs').onclick=()=>M.show=!M.show;const val=p=>clamp(50+(388-p.y)/6.6,50,100);
dragOn('ngj1','ngjh',p=>{const v=clamp(val(p),55,95);g.hold('k0',v);M.k0=Math.round(v/5)*5;setv('ngjk',v,1)},null,()=>{g.free('k0');setv('ngjk',M.k0,1)});M.L.forEach((_,i)=>dragOn('ngj1','ngjp'+i,p=>{const v=clamp(val(p),55,97);g.hold('v'+i,v);M.L[i]=Math.round(v)},null,()=>g.free('v'+i)));
animate($('ngj1'),step);
parts.kmean={get:()=>({pts:[...M.L],kari:M.k0,show:M.show}),start:d=>{if(d){M.L=[...d.pts];M.k0=d.kari;M.show=d.show}g.clear();M.key='';setv('ngjk',M.k0,1);step(0)}};
}

/* ---- 10. 素数さがし ---- */
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
{
const ST=[1,2,3,5,7],CL={1:'#8a9aa3',2:'#1f6fd0',3:'#1f8a4c',5:'#7433c9',7:'#b5562b'},M={s:0,p:1,pick:0,key:''},killer=n=>n===1?1:[2,3,5,7].find(q=>n%q===0&&n!==q);
const step=dt=>{M.p=calm?1:Math.min(1,M.p+dt*.7);const k=[M.s,M.p>=1||M.p.toFixed(3),M.pick].join();if(k===M.key)return;M.key=k;let o=card();
 for(let n=1;n<=50;n++){const x=20+(n-1)%10*58,y=30+Math.floor((n-1)/10)*80,q=killer(n),i=ST.indexOf(q),t=i<0||i>=M.s?0:i===M.s-1?clamp(M.p*60-n+0,0,10)/10:1,end=M.s===5&&M.p>=1,pr=isP(n),c=CL[q],f=pr&&(end||ST.slice(0,M.s).includes(n));
  o+=`<g data-n="${n}" style="cursor:pointer"><rect x="${x+2}" y="${y}" width="54" height="66" rx="11" fill="${f?'#ffd21f':t>.5?'#e6ecef':'#fff'}" stroke="${M.pick===n?'#cf2438':f?INK:'#b9cbd5'}" stroke-width="${M.pick===n?5:2.5}"/><text x="${x+29}" y="${y+42}" text-anchor="middle" style="fill:${t>.5?'#7b8b94':INK};font-size:25px;font-weight:900">${n}</text>${t>0?ln(x+10,y+56,x+10+38*t,y+56-46*t,c,5):''}</g>`}
 $('ngk1').innerHTML=o;$('ngkgo').textContent=M.s===0?'① 1を消す':M.s<5?`${'①②③④⑤'[M.s]} ${ST[M.s]}を残して、${ST[M.s]}の倍数を消す`:'もう一度、最初から';
 const n=M.pick,dv=n?rep(n,i=>i+1).filter(i=>n%i===0):[];put('ngkdv',n?`<span>${n} の約数</span><br><span>${dv.map(d=>`<b>${d}</b>`).join('、')}（${dv.length}個）</span>`:'<span>数をタップすると、</span><span>約数が出ます</span>');
 put('ngksay',(n?`${n===1?'1は約数が1個だけなので、<b>素数ではありません</b>。':dv.length===2?`約数が<b>1とその数の2個だけ</b>なので、${n}は<b>素数</b>です。`:`1と${n}のほかにも約数があるので、${n}は素数ではありません。`}<br>`:'')+(M.s===0?'<b>素数</b>は、1とその数のほかに約数がない数です。素数でない数を、順に消していこう。':M.s===1?'1は、素数にはふくめません。次は、2の倍数を消します。':M.s<5?`${ST[M.s-1]}の倍数は、${ST[M.s-1]}で割り切れるので、${ST[M.s-1]}のほかは素数ではありません。`:'残った<b>15個</b>が、50までの素数です。次の11の倍数（22、33、44）は、もう全部消えています。'))};
$('ngkgo').onclick=()=>{M.s=(M.s+1)%6;M.p=0;M.pick=0};$('ngk1').onclick=e=>{const b=e.target.closest('[data-n]');if(b)M.pick=M.pick===+b.dataset.n?0:+b.dataset.n};
animate($('ngk1'),step);
parts.prime={get:()=>({stage:M.s,pick:M.pick}),start:d=>{if(d){M.s=d.stage;M.pick=d.pick}M.p=1;M.key='';step(0)}};
}

/* ---- 11. 素因数分解 ---- */
{
const M={n:60,L:[],hist:[],p:1,msg:'',key:''},ST=[2,3,5,7],rest=()=>M.L.reduce((a,b)=>a/b,M.n);
$('nglb').innerHTML=ST.map(q=>`<button data-q="${q}">${q}</button>`).join('');
const pw=L=>{const C={};[...L].sort((a,b)=>a-b).forEach(q=>C[q]=(C[q]||0)+1);return Object.entries(C).sort((a,b)=>a[0]-b[0])};
const step=dt=>{M.p=calm?1:Math.min(1,M.p+dt*2.4);const k=[M.n,M.L,M.p>=1||M.p.toFixed(3),M.msg,M.hist.length].join();if(k===M.key)return;M.key=k;const r=rest(),fin=isP(r),e=sm(M.p),n=M.L.length;let o=card(),lines='',nodes='';
 // 左に素数、右に商をのばす
 let x=n>4?150:180,y=48,v=M.n;const nd=(x,y,s,p)=>p?`<circle cx="${f1(x)}" cy="${f1(y)}" r="29" fill="#ffd21f" stroke="${INK}" stroke-width="4"/>`+tx(x,y+10,s,INK,28).replace('stroke:#fff','stroke:#ffd21f'):`<rect x="${f1(x-34)}" y="${f1(y-25)}" width="68" height="50" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>`+tx(x,y+10,s,INK,28);
 const SX=n>4?66:76,SY=n>4?64:76;nodes+=nd(x,y,v,isP(v));M.L.forEach((q,i)=>{const t=i===n-1?e:1,xl=x-58*t,yl=y+SY*t,xr=x+SX*t;v/=q;if(t>.02){lines+=ln(x,y+22,xl,yl,INK,4)+ln(x,y+22,xr,yl,INK,4);nodes=nd(xl,yl,q,true)+nd(xr,yl,v,isP(v))+nodes}x=xr;y=yl});
 o+=lines+nodes;if(M.p>=1&&n)o+=fin?tx(420,60,'全部が素数になった！',GR,23):'';$('ngl1').innerHTML=o;
 const all=[...M.L,r],P=pw(all);put('ngleq',fin?(n?`<span>${M.n} ＝ ${[...all].sort((a,b)=>a-b).join('×')}</span><br><span>＝ ${P.map(([q,c])=>q+(c>1?`<sup>${c}</sup>`:'')).join(' × ')}</span>`:`<span>${M.n} は素数</span><br><span>これ以上分けられない</span>`):`<span>${M.n} ＝ ${n?all.join('×'):'？'}</span><br><span>${r} をわろう</span>`);
 $('nglno').textContent=M.n;setv('ngln',M.n);$('nglb').querySelectorAll('button').forEach(b=>b.disabled=fin);$('nglre').disabled=!n;
 const H=M.hist;put('nglhi',H.length?H.map(h=>`<div>${h.join(' × ')}</div>`).join(''):'');$('nglhi').hidden=!H.length;
 put('nglsay',M.msg||(fin&&n?(H.length>1?'割る順番を変えても、最後に出てくる<b>素数の組み合わせは同じ</b>です。':`${M.n}を、素数だけのかけ算で表せました。これを<b>素因数分解</b>といいます。「割る前に戻す」を押して、<b>ちがう順番</b>でも割ってみよう。`):fin?'素数は、1とその数でしか割れません。ほかの数を選んでみよう。':`${r}を割り切れる素数を選ぼう。商が素数になったら終わりです。`))};
const clr=()=>{M.L=[];M.msg='';M.p=1};
$('nglb').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const q=+b.dataset.q,r=rest();if(r%q||r===q){M.msg=`${r}は、${q}では<b>割り切れません</b>。ほかの素数で割ってみよう。`;return}M.msg='';M.L.push(q);M.p=0;const s=rest();if(isP(s)){const h=[...M.L,s];if(!M.hist.some(x=>x.join()===h.join()))M.hist=[...M.hist,h].slice(-3)}};
inp('ngln',v=>{if(v!==M.n){M.n=v;M.hist=[];clr()}});$('nglre').onclick=clr;
animate($('ngl1'),step);
parts.factor={get:()=>({num:M.n,list:[...M.L],hist:M.hist.map(h=>[...h])}),start:d=>{if(d){M.n=d.num;M.L=[...d.list];M.hist=d.hist.map(h=>[...h])}M.msg='';M.p=1;M.key='';setv('ngln',M.n,1);step(0)}};
}
}
