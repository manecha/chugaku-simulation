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

/* ---- 5. 項をぶつけて消す ---- */
{
// 項を札にして、指で動かしてほかの札にぶつける。符号がちがえば1つずつ打ち消し合い、同じならくっつく
// L：もとの式　C：今ある札（v：数　x,y：中心）　log：式の移り変わり　last：最後にぶつけた2枚
const M={L:[3,-5,2,-4],C:[],log:[],last:null,key:''},U=32,HD=42,PL=[[158,104],[462,104],[158,262],[462,262]];let an=null,hold=null;
$('nge1').innerHTML='<g></g>'+rep(4,i=>`<rect id="ngeh${i}" fill="transparent" class="grab"/>`).join('');
const size=v=>{const n=Math.abs(v);return[Math.max(3,Math.min(5,n))*U+24,Math.max(1,Math.ceil(n/5))*U+HD+14]},fit=c=>{const[w,h]=size(c.v);c.x=clamp(c.x,w/2+10,610-w/2);c.y=clamp(c.y,h/2+10,366-h/2);return c};
const slot=(c,k)=>{const n=Math.abs(c.v),h=size(c.v)[1];return[c.x-Math.min(5,n)*U/2+U/2+k%5*U,c.y-h/2+HD+U/2+Math.floor(k/5)*U]};
const fresh=()=>{M.C=M.L.map((v,i)=>({v,x:PL[i][0],y:PL[i][1]}));M.log=[[...M.L]];M.last=null;an=hold=null};
const unit=(x,y,v,o=1,z=1)=>o<.02?'':`<g opacity="${o.toFixed(2)}" transform="translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(2)})"><rect x="${2-U/2}" y="${2-U/2}" width="${U-4}" height="${U-4}" rx="6" fill="${v>0?PC:NC}"/><path d="M-6 0h12${v>0?'m-6 -6v12':''}" stroke="#fff" stroke-width="3"/></g>`;
const frame=(c,s,o=1,up=0)=>{const[w,h]=size(c.v),x=c.x-w/2,y=c.y-h/2;return o<.02?'':`<g opacity="${o.toFixed(2)}">${up?`<rect x="${f1(x+3)}" y="${f1(y+7)}" width="${w}" height="${h}" rx="14" fill="${INK}" opacity=".16"/>`:''}<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${h}" rx="14" fill="${c.v>0?'#fce9eb':'#e3effb'}" stroke="${col(c.v)}" stroke-width="3.5"/>${s===''?'':tx(c.x,y+30,s,col(c.v),27)}</g>`};
// ぶつかった：動かしていた札 p を、相手 q のとなりにそろえる
const T0=.22,TP=.17,crash=(i,j)=>{const p=M.C[i],q=M.C[j],[w1,h1]=size(p.v),[w2,h2]=size(q.v),dx=p.x-q.x,dy=p.y-q.y,sd=Math.abs(dx)/(w1+w2)>=Math.abs(dy)/(h1+h2),n=p.v*q.v<0?Math.min(Math.abs(p.v),Math.abs(q.v)):0;
 const a=sd?{x:q.x+Math.sign(dx||1)*(w1+w2)/2,y:clamp(p.y,q.y-20,q.y+20)}:{x:clamp(p.x,q.x-30,q.x+30),y:q.y+Math.sign(dy||1)*(h1+h2)/2},m=fit({v:p.v+q.v,x:q.x,y:q.y});
 M.last=[q.v,p.v];hold=null;an={p,q,n,m,from:[p.x,p.y],to:[a.x,a.y],hit:[(a.x*w2+q.x*w1)/(w1+w2),(a.y*h2+q.y*h1)/(h1+h2)],t:0,t1:T0+(n?n*TP+.3:.05)};if(sd)an.hit[1]=(a.y+q.y)/2+12;else an.hit[0]=(a.x+q.x)/2;if(calm)done()};
const done=()=>{const{p,q,m}=an;an=null;M.C=M.C.flatMap(c=>c===q?(m.v?[m]:[]):c===p?[]:[c]);M.log.push(M.C.map(c=>c.v))};
const step=dt=>{if(an){an.t+=dt;if(an.t>=an.t1+.45)done()}
 const k=[M.L,M.log.length,M.C.map(c=>[c.v,f1(c.x),f1(c.y)]),an?an.t.toFixed(3):'',hold?.c.x,!!hold].join();if(k===M.key)return;M.key=k;let o=card();
 M.C.forEach(c=>{if(an&&(c===an.p||c===an.q)||hold?.c===c)return;o+=frame(c,sn(c.v))+rep(Math.abs(c.v),j=>unit(...slot(c,j),c.v)).join('')});
 if(hold){const c=hold.c;o+=frame(c,sn(c.v),1,1)+rep(Math.abs(c.v),j=>unit(...slot(c,j),c.v)).join('')}
 if(an){const{p,q,n,m,t}=an,e=sm(clamp(t/T0,0,1));p.x=an.from[0]+(an.to[0]-an.from[0])*e;p.y=an.from[1]+(an.to[1]-an.from[1])*e;
  const gone=j=>clamp((t-T0-j*TP)/.3,0,1),z=sm(clamp((t-an.t1)/.4,0,1)),cut=n?rep(n,j=>gone(j)>=1?1:0).reduce((a,b)=>a+b,0):0,left=c=>{const r=Math.abs(c.v)-cut;return r?(c.v>0?'＋':'−')+r:'0'};
  o+=frame(q,left(q),1-z)+frame(p,left(p),1-z)+(m.v?frame(m,sn(m.v),z):'');let pop='';
  for(const c of[q,p]){const N=Math.abs(c.v),r=N-n;for(let j=0;j<N;j++){const[x,y]=slot(c,j);if(j>=r){const i=N-1-j,g=gone(i),u=sm(Math.min(1,g*1.25)),w=clamp((g-.8)/.2,0,1);o+=unit(x+(an.hit[0]+(c===p?6:-6)*(1-u)-x)*u,y+(an.hit[1]-y)*u,c.v,1-w,1+w*.3)}
    else{const b=slot(m,n?j:c===q?j:Math.abs(q.v)+j);o+=unit(x+(b[0]-x)*z,y+(b[1]-y)*z,c.v)}}}
  for(let i=0;i<n;i++){const g=clamp((t-T0-i*TP-.25)/.25,0,1);if(g>0&&g<1)pop+=`<circle cx="${f1(an.hit[0])}" cy="${f1(an.hit[1])}" r="${f1(12+g*26)}" fill="none" stroke="#e0a52a" stroke-width="${f1(6*(1-g))}"/>`}o+=pop}
 const end=!an&&M.C.length<2,r=M.L.reduce((a,b)=>a+b,0);if(end&&!M.C.length)o+=tx(310,200,'全部消えた',SB,26);if(end)o+=tx(310,420,`答え ${sn(r)}`,GR,38);
 $('nge1').firstChild.innerHTML=o;for(let i=0;i<4;i++){const c=M.C[i],h=$('ngeh'+i),[w,g]=c&&!an?size(c.v):[0,0];h.setAttribute('width',w);h.setAttribute('height',g);if(c){h.setAttribute('x',f1(c.x-w/2));h.setAttribute('y',f1(c.y-g/2))}}
 const ex=L=>L.length?L.map((v,i)=>i?`${v<0?' − ':' ＋ '}${cn(v,Math.abs(v))}`:cn(v,mn(v))).join(''):'0';
 put('ngeeq',rep(4,i=>`<span style="display:block;visibility:${M.log[i]?'visible':'hidden'}">${i?'＝ ':''}${ex(M.log[i]||[0])}</span>`).join(''));
 const[a,b]=M.last||[],w=M.last?(a*b<0?`<b>${sn(b)}</b> と <b>${sn(a)}</b> は符号がちがうので、＋1と−1が<b>1つずつ打ち消し合い</b>、${Math.min(Math.abs(a),Math.abs(b))}組消えました。${a+b?`残りは <b>${sn(a+b)}</b> です。`:'ちょうど全部消えて、<b>0</b>です。'}`:`<b>${sn(b)}</b> と <b>${sn(a)}</b> は同じ符号なので、消えずに集まって <b>${sn(a+b)}</b> になりました。`):'';
 put('ngesay',!M.last?`この式は、${M.L.map(v=>cn(v,pn(v))).join('＋')} と同じ意味です。札の ${M.L.map(v=>`<b>${sn(v)}</b>`).join('、')} を、この式の<b>項</b>といいます。`:an?'＋1と−1が出会うと、0になって消えます。':w+(end?'<br>式に戻して、<b>ちがう順番</b>でもぶつけてみよう。答えは変わるかな？':''));$('ngere').disabled=!M.last};
rep(4,i=>dragOn('nge1','ngeh'+i,p=>{if(!hold||an)return;const c=hold.c;c.x=p.x-hold.dx;c.y=p.y-hold.dy;fit(c);const[w,h]=size(c.v);
 const j=M.C.findIndex(q=>{if(q===c)return false;const[W,H]=size(q.v);return(w+W)/2-Math.abs(c.x-q.x)>16&&(h+H)/2-Math.abs(c.y-q.y)>16});if(j>=0)crash(M.C.indexOf(c),j)},p=>{const c=M.C[i];if(c&&!an)hold={c,dx:p.x-c.x,dy:p.y-c.y}},()=>{hold=null;M.key=''}));
$('ngere').onclick=fresh;
$('ngerd').onclick=()=>{let L,t=JSON.stringify(M.L);const S=(L,g)=>L.filter(v=>v*g>0).reduce((a,b)=>a+Math.abs(b),0);do{L=[0,0,0,0].map(()=>(1+Math.floor(Math.random()*7))*(Math.random()<.5?-1:1))}while(!S(L,1)||!S(L,-1)||JSON.stringify(L)===t||S(L,1)>15||S(L,-1)>15);M.L=L;fresh()};
fresh();animate($('nge1'),step);
parts.terms={get:()=>({list:[...M.L],cards:M.C.map(c=>[c.v,c.x,c.y]),log:M.log.map(l=>[...l]),last:M.last&&[...M.last]}),start:d=>{if(d){M.L=[...d.list];fresh();M.C=d.cards.map(([v,x,y])=>({v,x,y}));M.log=d.log.map(l=>[...l]);M.last=d.last}M.key='';step(0)}};
}

/* ---- 6. 乗法 ---- */
{
// まず符号を気にせず |かける数| つ分をつくり、かける数に「−」があれば反転させる。k：進んだ段階（1：つなげた、2：反転した）
// md 1：3つ以上の数。m：−にした札　F：札の裏返り　r：矢印が反転した回数（動きの途中は小数）
const M={md:0,m:[1,1,0,0],r:2,u:-2,n:-3,k:0,e:0,f:0,key:''},V=[2,3,1,5],F=[1,1,0,0],g=glide(),S=22,X=v=>310+v*S,Y1=104,Y2=214,Y=326,QD=[[1,1],[-1,1],[1,-1],[-1,-1]],sg=v=>v>0?'＋':'−',need=()=>!M.u||!M.n?0:M.n<0?2:1;
$('ngfq').innerHTML=QD.map(([a,b],i)=>`<button data-i="${i}">(${sg(a)}) × (${sg(b)})</button>`).join('');
const many=dt=>{const n=M.m.filter(Boolean).length;V.forEach((_,i)=>F[i]=calm?M.m[i]:ease(F[i],M.m[i],dt,8));M.r=calm?n:M.r<n?Math.min(n,M.r+dt*1.5):Math.max(n,M.r-dt*1.5);const k=['B',M.m,F.map(v=>v.toFixed(3)),M.r===n||M.r.toFixed(3)].join();if(k===M.key)return;M.key=k;
 const th=turn(M.r),cs=Math.cos(th),still=M.r===n,c=cs>0?PC:NC,r=(n%2?-1:1)*V.reduce((a,b)=>a*b,1),y0=292,L=212;
 let o=card()+V.map((v,i)=>{const x=94+i*144,q=Math.max(.04,Math.abs(Math.cos(F[i]*Math.PI))),neg=F[i]>.5,cc=neg?NC:PC;return`<g data-i="${i}" style="cursor:pointer" transform="translate(${x} 88)"><rect x="-56" y="-62" width="112" height="124" fill="transparent"/><g transform="scale(${q.toFixed(3)} 1)"><rect x="-48" y="-54" width="96" height="108" rx="14" fill="${neg?'#e3effb':'#fce9eb'}" stroke="${cc}" stroke-width="4"/>${tx(0,14,(neg?'−':'＋')+v,cc,38)}</g></g>`+(i<3?tx(x+72,98,'×',INK,26):'')}).join('');
 o+=`<rect x="24" y="${y0-52}" width="286" height="104" rx="14" fill="#e3effb"/><rect x="310" y="${y0-52}" width="286" height="104" rx="14" fill="#fce9eb"/>`+tx(40,y0+80,'負の向き',NC,20,'start')+tx(580,y0+80,'正の向き',PC,20,'end')+tx(310,196,n?`− が${n}個 → ${n}回反転`:'− がない → 反転しない',INK,26);
 o+=arrow(310,y0,310+L*cs,y0-Math.sin(th)*62,c,16)+`<circle cx="310" cy="${y0}" r="10" fill="${INK}"/>`+(still?tx(310,422,`答え ${sn(r)}`,GR,38):'');
 $('ngf1').innerHTML=o;put('ngfeq',`<span>${V.map((v,i)=>cn(M.m[i]?-1:1,`(${M.m[i]?'−':'＋'}${v})`)).join('×')}</span><br><span>＝ ${cn(r,sn(r))}</span>`);
 stk('ngfsay',['負の数が1つもないので、矢印は<b>正の向き</b>のままです。札をタップして、−をふやしてみよう。',`負の数が<b>${n}個（奇数個）</b>。1つかけるごとに反転するので、矢印は<b>負の向き</b>で止まります。積の符号は<b>−</b>です。`,`負の数が<b>${n}個（偶数個）</b>。2回反転するともとの向きに戻るので、矢印は<b>正の向き</b>です。積の符号は<b>＋</b>です。`],!n?0:n%2?1:2)};
const face=()=>{press($('ngfA'),!M.md);press($('ngfB'),!!M.md);for(const e of['ngfgo','ngfq','ngfs'])$(e).hidden=!!M.md;put('ngfp',M.md?'札をタップすると、＋と−が入れかわります。矢印の向きに注目しよう。':'先に「−」をのぞいてかけ算をして、最後に矢印をひっくり返そう。');M.key=''};
const step=dt=>{if(M.md)return many(dt);const gk=g.step({u:M.u},dt),N=Math.abs(M.n),K=need(),te=M.k?1:0,tf=M.k>1?1:0;M.e=calm?te:clamp(M.e+dt/(.3+N*.3),0,te);if(M.e===te)M.f=calm?tf:clamp(M.f+dt*1.1,0,tf);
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
$('ngfA').onclick=()=>{M.md=0;face()};$('ngfB').onclick=()=>{M.md=1;face()};$('ngf1').onclick=e=>{const b=M.md&&e.target.closest('[data-i]');if(b)M.m[b.dataset.i]^=1};
animate($('ngf1'),step);
parts.times={get:()=>({many:M.md,neg:[...M.m],num:M.u,rep:M.n,stage:M.k}),start:d=>{if(d){M.u=d.num;M.n=d.rep;M.k=d.stage;M.md=d.many;M.m=[...d.neg]}M.m.forEach((v,i)=>F[i]=v);M.r=M.m.filter(Boolean).length;face();g.clear();M.e=M.k?1:0;M.f=M.k>1?1:0;M.key='';setv('ngfu',M.u,1);setv('ngfn',M.n,1);step(0)}};
}

/* ---- 7. 仮平均 ---- */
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

/* ---- 8. 素数さがし ---- */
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

/* ---- 9. 素因数分解 ---- */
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
