// 数学：文字と式（中1）
{
// 文字はオレンジ、正の数は赤、負の数は青で、どのページもそろえる
const PC='#cf2438',NC='#1f6fd0',GY='#8a9aa3',SB='#55697a',GR='#1f7a44',VI='#7433c9',LT='#c85a00',f1=v=>v.toFixed(1),col=v=>v>0?PC:v<0?NC:SB;
// 式の中の a〜z を、教科書と同じななめの文字にする（hL：HTML用、sL：SVG用）
const hL=s=>(''+s).replace(/[a-z]/g,m=>`<i class="mjx">${m}</i>`),sL=s=>(''+s).replace(/[a-z]/g,m=>`<tspan style="font-family:'Times New Roman',serif;font-style:italic;font-size:1.12em;fill:${LT}">${m}</tspan>`);
const tx=(x,y,s,c=INK,z=20,a='middle',e='')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" ${e} style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${sL(s)}</text>`;
// 色のついた面の上の文字（ふちどりなし、文字も同じ色）
const tw=(x,y,s,z=18,c='#fff')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900">${(''+s).replace(/[a-z]/g,m=>`<tspan style="font-family:'Times New Roman',serif;font-style:italic;font-size:1.15em">${m}</tspan>`)}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const rc=(x,y,w,h,f,e='',r=6)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" rx="${r}" fill="${f}" ${e}/>`;
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=32)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
// 左右に動かせるつまみ
const knob=(x,y,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="20" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M${f1(x-5)} ${f1(y-7)}l-7 7l7 7M${f1(x+5)} ${f1(y-7)}l7 7l-7 7" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
// 長さを示すかっこ（d=-1：上、1：下）
const brk=(x1,x2,y,d,c=GY)=>`<path d="M${f1(x1)} ${y}v${10*d}H${f1(x2)}v${-10*d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const sn=v=>v>0?'＋'+v:v<0?'−'+-v:'0',mn=v=>v<0?'−'+-v:''+v,pv=v=>v<0?`(${mn(v)})`:''+v,cn=(v,s)=>`<b class="${v>0?'mjp':v<0?'mjn':''}">${s}</b>`,cl=(k,s)=>`<span class="mj${k}">${s}</span>`;
const frac=(a,b)=>`<span class="mjf"><span>${a}</span><span>${b}</span></span>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sm=q=>q*q*(3-2*q),mix=(a,b,t)=>a+(b-a)*t;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="mjst">${L.map((t,i)=>`<span${i===k?'':' class="mjh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// えらぶボタンを並べる
const pick=(id,L,fn)=>{$(id).innerHTML=L.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},sel=(id,k)=>$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===k));
// 係数つきの項。first：式の先頭（＋を省く）
const term=(c,l,first)=>!c?'':(c<0?'−':first?'':'＋')+(l&&Math.abs(c)===1?'':Math.abs(c))+l;

/* ---- 1. 文字で表す ---- */
{
const M={n:3,w:0,key:''},g=glide(),S=56,X0=44,Y0=74,X=v=>X0+v*S;$('mja1').innerHTML='<g></g>'+hit('mjah',36);
const W=[{t:'1＋3×□',f:n=>`${cl('g','1')} ＋ ${cl('v','3')}×${n}`,s:n=>`1＋3×${n}`,c:n=>1+3*n,e:'左はしの<b class="mjg">1本</b>と、<b class="mjv">コの字の3本</b>が正方形の数だけあります。'},
 {t:'4＋3×(□−1)',f:n=>`${cl('g','4')} ＋ ${cl('v','3')}×(${n}−1)`,s:n=>`4＋3×(${n}−1)`,c:n=>1+3*n,e:'はじめの正方形が<b class="mjg">4本</b>。残りの正方形は、<b class="mjv">3本ずつ</b>ふえます。残りの数は、全体より1つ少なくなります。'},
 {t:'2×□＋(□＋1)',f:n=>`${cl('v','2')}×${n} ＋ ${cl('g',`(${n}＋1)`)}`,s:n=>`2×${n}＋(${n}＋1)`,c:n=>1+3*n,e:'<b class="mjv">横の棒</b>は、上下に2本ずつ。<b class="mjg">たての棒</b>は、正方形の数より1本多くなります。'}];
pick('mjab',W.map((w,i)=>['1本と3本','4本と3本','横とたて'][i]),i=>M.w=i);
const step=dt=>{const k=[g.step({n:M.n},dt),M.n,M.w].join();if(k===M.key)return;M.key=k;const v=g.V.n,w=W[M.w];let o=card();
 const st=(x1,y1,x2,y2,c)=>{const h=Math.abs(x2-x1)>1,L=h?x2-x1:y2-y1;if(L<7)return'';return h?ln(x1+5,y1,x2-5,y2,c,8)+`<circle cx="${f1(x2-6)}" cy="${y1}" r="6" fill="#cf2438"/>`:ln(x1,y1+5,x2,y2-5,c,8)+`<circle cx="${f1(x1)}" cy="${y1+6}" r="6" fill="#cf2438"/>`};
 o+=st(X0,Y0,X0,Y0+S,GR);
 for(let i=0;i<Math.ceil(v-.001);i++){const q=Math.min(1,v-i),x=X(i),x2=x+q*S,gr=M.w===1&&i===0,h=gr?GR:VI,t=gr||M.w===2?GR:VI;o+=st(x,Y0,x2,Y0,h)+st(x,Y0+S,x2,Y0+S,h)+(q>.15?st(x2,Y0,x2,Y0+S,t):'')}
 o+=knob(X(v)+44,Y0+S/2,LT)+ln(24,170,596,170,'#d6e2e8',3)+tx(36,208,'本数を求める式をならべると…',SB,19,'start');
 for(let i=1;i<=8;i++){const on=i<=M.n,now=i===M.n,x=i<5?36:326,y=248+(i-1)%4*46;if(now)o+=rc(x-10,y-28,270,42,'#ffe9d6','',10);
  const s=[`1＋3×${N(i)}`,`4＋3×(${N(i)}−1)`,`2×${N(i)}＋(${N(i)}＋1)`][M.w];o+=`<g opacity="${on?1:.22}">`+raw(x,y,`${N(i)}個`,19)+raw(x+52,y,s,19)+tx(x+250,y,`${1+3*i}本`,INK,19,'end')+'</g>'}
 $('mja1').firstChild.innerHTML=o;at('mjah',X(v)+44,Y0+S/2);sel('mjab',M.w);$('mjano').textContent=M.n+'個';setv('mjan',M.n);
 put('mjaeq',`<small>正方形が ${cl('o',M.n)}個のとき</small><br><span>${w.f(cl('o',M.n))} ＝ ${w.c(M.n)}（本）</span><br><small>正方形が ${hL('n')}個のとき</small><br><span>${w.f(hL('n'))}（本）</span>`);
 stk('mjasay',W.map(w=>w.e+'<br>変わるのは<b class="mjo">正方形の数</b>だけ。そこを <i class="mjx">n</i> にすると、<b>何個のときでも</b>使える式になります。'),M.w)};
// 変わる数だけオレンジにする
const N=i=>`<tspan style="fill:${LT}">${i}</tspan>`,raw=(x,y,s,z)=>`<text x="${x}" y="${y}" style="fill:${INK};font-size:${z}px;font-weight:900">${s}</text>`;
inp('mjan',v=>M.n=v,g.live('n'));
dragOn('mja1','mjah',p=>{const v=clamp((p.x-44-X0)/S,1,8);g.hold('n',v);M.n=Math.round(v);setv('mjan',v,1)},null,()=>{g.free('n');setv('mjan',M.n,1)});
animate($('mja1'),step);
parts.letters={get:()=>({num:M.n,way:M.w}),start:d=>{if(d){M.n=d.num;M.w=d.way}g.clear();M.key='';setv('mjan',M.n,1);step(0)}};
}

/* ---- 2. 数量を表す ---- */
{
const X0=50,W=520;
// 帯の上の、幅に合わせた文字
const lab=(x1,x2,y,s,c,z=22)=>tx(clamp((x1+x2)/2,110,510),y,s,c,z);
const man=(x,y)=>`<g transform="translate(${f1(x)} ${y})" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cy="-52" r="9" fill="${INK}"/><path d="M0 -40V-20L-9 0M0 -20L10 -2M0 -36L-11 -25M0 -36L11 -27"/></g>`;
// a, b：2つの数。A, B：図に書く文字（数のままか、文字）
const Q=[
 {n:'かかる時間',q:(a,b)=>`${a}kmの道のりを、時速${b}kmで歩いたときにかかる時間`,r:[['道のり',6,24,1,12,'km','x'],['時速',3,6,1,4,'km','a']],w:'時間 ＝ 道のり ÷ 速さ',num:(a,b)=>`${a}÷${b} ＝ ${a%b?fr(a,b):a/b}（時間）`,
  e:'道のりの中に、<b>1時間に進む道のりが何個分</b>あるかを考えます。だから、わり算です。',
  d:(a,b,A,B,n)=>{const u=W/24,x=X0+a*u,c=a/b;let o=brk(X0,x,178,-1)+lab(X0,x,158,`道のり ${km(A)}`,INK,26)+ln(X0-14,250,X0+W+14,250,'#c3d2d9',14);for(let i=0;i<Math.ceil(c-.001);i++){const q=Math.min(1,c-i),x1=X0+i*b*u,x2=x1+q*b*u;o+=`<path d="M${f1(x1)} 250H${f1(x2)}" stroke="${q<.999?'#c9b3ea':i%2?'#7433c9':'#9a68dc'}" stroke-width="14"/>`+ln(x1,238,x1,262,INK,4)+(q>.999?tx((x1+x2)/2,294,km(B),LT,20)+tx((x1+x2)/2,320,'1時間',VI,17):'')}
   return o+ln(x,238,x,262,INK,4)+man(x,240)+(n?tx(310,390,n[0]%n[1]?`${Math.floor(n[0]/n[1])}時間と、あと少し`:`1時間が ${n[0]/n[1]}個分`,VI,26):tx(282,396,'かかる時間',VI,26,'end')+tx(310,378,'x',VI,30)+ln(292,388,328,388,VI,3.5)+tx(310,414,'a',VI,30)+tx(338,396,'時間',VI,26,'start'))}},
 {n:'割引',q:(a,b)=>`定価${a}円の品物を、${b}割引で買ったときの代金`,r:[['定価',1000,3000,100,2000,'円','x'],['割引',1,9,1,3,'割',null]],w:'代金 ＝ 定価 × 残りの割合',num:(a,b)=>`${a}×${dz(10-b)} ＝ ${a*(10-b)/10}（円）`,
  e:'1割は、全体を10に分けた1つ分です。ひくのではなく、<b>残りが何割か</b>を先に考えます。',
  d:(a,b,A,B,n)=>{const w=a*W/3000,r=X0+w*(10-b)/10,c=w/10;let o=brk(X0,X0+w,152,-1)+lab(X0,X0+w,130,`定価 ${A}円`,INK,26);for(let i=0;i<10;i++){const off=clamp(i+1-(10-b),0,1);o+=rc(X0+i*c,164,c,76,off>.5?'#fff':'#ffe2cc',`stroke="${off>.5?'#b9cbd5':'#e0782a'}" stroke-width="2.5" ${off>.5?'stroke-dasharray="6 5"':''}`,3)}
   const m=Math.round(b);return o+brk(X0,r,252,1,LT)+tx(clamp((X0+r)/2,190,430),292,n?`代金　残りは ${10-m}割（${dz(10-m)}）`:`代金 ${dz(10-m)}x円（${10-m}割）`,LT,24)+brk(r,X0+w,318,1,SB)+lab(r,X0+w,358,`${m}割引`,SB,22)+(n?tx(310,412,`代金 ${n[0]*(10-n[1])/10}円`,INK,28):'')}}];
const dz=k=>`0.${k}`,gcd=(a,b)=>b?gcd(b,a%b):a,fr=(a,b)=>frac(a/gcd(a,b),b/gcd(a,b)),km=s=>`${s}㎞`;
const M={q:0,L:false,v:Q.map(q=>q.r.map(r=>r[4])),key:''},g=glide();
pick('mjcb',Q.map(q=>q.n),i=>{M.q=i;M.L=false;g.clear()});
$('mjcr').innerHTML=Q.map((q,i)=>`<div class="mj2" id="mjcr${i}" style="column-gap:20px">${q.r.map((r,j)=>`<div><label for="mjc${i}${j}">${r[0]} <output id="mjc${i}${j}o"></output></label><input type="range" id="mjc${i}${j}" min="${r[1]}" max="${r[2]}" step="${r[3]}" value="${r[4]}"></div>`).join('')}</div>`).join('');
const step=dt=>{const q=Q[M.q],[a,b]=M.v[M.q],k=[g.step({a,b},dt),M.q,M.L,a,b].join();if(k===M.key)return;M.key=k;const A=M.L?q.r[0][6]:a,B=M.L&&q.r[1][6]||b;
 const qs=q.q(A,B),cut=qs.length>24?qs.indexOf('、')>8?qs.indexOf('、')+1:0:0;
 const kk=s=>s.replace(/km/g,'㎞');$('mjc1').innerHTML=card()+(cut?tx(310,44,kk(qs.slice(0,cut)),INK,21)+tx(310,76,kk(qs.slice(cut)),INK,21):tx(310,56,kk(qs),INK,21))+q.d(g.V.a,g.V.b,A,B,M.L?null:[a,b]);
 sel('mjcb',M.q);Q.forEach((_,i)=>$('mjcr'+i).hidden=i!==M.q);q.r.forEach((r,j)=>{const id=`mjc${M.q}${j}`;setv(id,M.v[M.q][j]);$(id+'o').textContent=M.v[M.q][j]+r[5]});
 $('mjcgo').textContent=M.L?'数に戻す':'数を文字に置きかえる';
 const lt=M.q===0?`${hL('x÷a')} ＝ ${frac(hL('x'),hL('a'))}（時間）`:`${hL('x')}×${dz(10-b)} ＝ ${dz(10-b)}${hL('x')}（円）`;
 put('mjceq',`<small>${q.w}</small><br><span>${M.L?lt:q.num(a,b)}</span>`);
 stk('mjcsay',Q.flatMap(q=>[q.e,`数を文字にしても、<b>式の作り方は同じ</b>です。バーを動かすと図は変わりますが、式は変わりません。文字の式では、${q===Q[0]?'<b>÷ は分数の形</b>で書きます。':'<b>× をはぶいて</b>書きます。'}${q===Q[1]?`${frac(10-b,10)}<i class="mjx">x</i> のように、分数で書いても正解です。`:''}`]),M.q*2+ +M.L)};
Q.forEach((q,i)=>q.r.forEach((r,j)=>inp(`mjc${i}${j}`,v=>M.v[i][j]=v,v=>M.q===i&&g.live('ab'[j])(v))));
$('mjcgo').onclick=()=>M.L=!M.L;animate($('mjc1'),step);
parts.amounts={get:()=>({scene:M.q,let:M.L,vals:M.v.map(v=>[...v])}),start:d=>{if(d){M.q=d.scene;M.L=d.let;M.v=d.vals.map(v=>[...v])}g.clear();M.key='';Q.forEach((q,i)=>q.r.forEach((r,j)=>setv(`mjc${i}${j}`,M.v[i][j],1)));step(0)}};
}

/* ---- 3. 代入と式の値 ---- */
{
const M={v:-3,r:2,key:''},g=glide(),CX=428,U=7.8,S=56,Y=396,X=v=>310+v*S;
const E=[{t:'−x',f:v=>-v,s:v=>`−${pv(v)}`,h:v=>`−${pv(v)}`,e:'<i class="mjx">x</i> の<b>符号を反対</b>にした数です。<i class="mjx">x</i> が負の数のとき、−<i class="mjx">x</i> は<b>正の数</b>になります。'},
 {t:'x²',f:v=>v*v,s:v=>`${pv(v)}²`,h:v=>`${pv(v)}×${pv(v)}`,e:'<i class="mjx">x</i> を2個かけます。負の数を2個かけると正の数なので、<b>負の数にはなりません</b>。'},
 {t:'−x²',f:v=>-v*v||0,s:v=>`−${pv(v)}²`,h:v=>`−{${pv(v)}×${pv(v)}}`,e:'2乗するのは <i class="mjx">x</i> だけです。<b>先に2乗して、最後に − をつけます</b>。だから、正の数にはなりません。'},
 {t:'(−x)²',f:v=>v*v,s:v=>`{−${pv(v)}}²`,h:v=>`${pv(-v||0)}×${pv(-v||0)}`,e:'かっこの中の −<i class="mjx">x</i> を先に求めて、<b>それを2個かけます</b>。いつでも <i class="mjx">x</i>² と同じ値になります。'}];
$('mje1').innerHTML='<g></g>'+hit('mjeh',36);pick('mjeb',E.map(e=>hL(e.t)),i=>M.r=i);
const step=dt=>{const k=[g.step({v:M.v},dt),M.v,M.r].join();if(k===M.key)return;M.key=k;const v=g.V.v;let o=card()+tx(66,34,'式',SB,17)+tx(192,34,'代入すると',SB,17)+tx(CX,34,'式の値',SB,17);
 E.forEach((e,i)=>{const y=76+i*68,q=e.f(v),n=e.f(M.v),c=col(n);if(i===M.r)o+=rc(14,y-30,592,60,'#fff',`stroke="${INK}" stroke-width="3"`,12);
  o+=tx(66,y+10,e.t,INK,29)+tx(192,y+9,e.s(M.v),INK,24)+rc(Math.min(CX,CX+q*U),y-14,Math.abs(q)*U,28,c,'opacity=".55"',3)+ln(CX,y-22,CX,y+22,INK,3)+tx(CX+q*U+(n<0?-24:24),y+9,mn(n),c,25)});
 o+=ln(X(-4)-24,Y,X(4)+24,Y,INK,3);for(let i=-4;i<=4;i++)o+=ln(X(i),Y-(i?8:13),X(i),Y+(i?8:13),INK,i?2.5:4)+tx(X(i),Y+36,mn(i),i?SB:INK,18);
 o+=knob(X(v),Y,LT)+tx(clamp(X(v),60,560),Y-28,`x ＝ ${mn(M.v)}`,INK,22);$('mje1').firstChild.innerHTML=o;at('mjeh',X(v),Y);
 $('mjevo').textContent=mn(M.v);setv('mjev',M.v);sel('mjeb',M.r);const e=E[M.r],n=e.f(M.v);
 put('mjeeq',`<span>${hL('x')} ＝ ${cn(M.v,mn(M.v))} のとき</span><br><span>${hL(e.t)} ＝ ${e.h(M.v)} ＝ ${cn(n,mn(n))}</span>`);stk('mjesay',E.map(e=>e.e),M.r)};
inp('mjev',v=>M.v=v||0,g.live('v'));dragOn('mje1','mjeh',p=>{const v=clamp((p.x-310)/S,-4,4);g.hold('v',v);M.v=Math.round(v)||0;setv('mjev',v,1)},null,()=>{g.free('v');setv('mjev',M.v,1)});
animate($('mje1'),step);
parts.subsign={get:()=>({num:M.v,row:M.r}),start:d=>{if(d){M.v=d.num;M.r=d.row}g.clear();M.key='';setv('mjev',M.v,1);step(0)}};
}

// 棒（x）と小さい四角（1）。負の項は青
const U1=25,tile=(x,y,w,s,l,a=1,sx=1)=>a<.02?'':`<g opacity="${a.toFixed(2)}" transform="translate(${f1(x+w/2)} ${f1(y)}) scale(${sx.toFixed(3)} 1)">${rc(-w/2+1,-17,w-2,34,s>0?PC:NC,'',5)}${tw(0,7,(s<0?'−':'')+(l||1),l?21:s<0?14:16)}</g>`;

/* ---- 4. 項をまとめる ---- */
{
// 項を1つずつ指で動かして、仲間の項に重ねる。種類がちがう項に重ねると、はね返る
const T=[[[3,'x'],[2,''],[2,'x'],[1,'']],[[5,'x'],[-3,''],[-2,'x'],[4,'']],[[4,'x'],[1,''],[-1,'x'],[-5,'']],[[2,'x'],[3,''],[-5,'x'],[-1,'']]];
// C：今ある項（n：係数　l：文字　x：左はし　y：中心）　log：式の移り変わり　say：0 はじめ、1 仲間、2 打ち消し、3 ちがう種類
const M={i:0,C:[],log:[],say:0,len:2.6,key:''},LB=74,GP=3,HH=58;let an=null,hold=null,back=null;
$('mjf1').innerHTML='<g></g>'+rep(4,i=>`<rect id="mjfh${i}" height="${HH}" fill="transparent" class="grab"/>`).join('');
const W=l=>(l?M.len*U1:U1)+GP,wide=c=>LB+Math.abs(c.n)*W(c.l)+12,fit=c=>{c.x=clamp(c.x,8,Math.max(8,612-wide(c)));c.y=clamp(c.y,40,344);return c};
const fresh=()=>{M.C=T[M.i].map(([n,l],r)=>fit({n,l,x:r%2?150:24,y:54+r*82}));M.log=[T[M.i].map(t=>[...t])];M.say=0;an=hold=back=null};
const frame=(c,s,o=1,up=0,bad=0)=>o<.02?'':`<g opacity="${o.toFixed(2)}">${up?rc(c.x+3,c.y-HH/2+7,wide(c),HH,INK,'opacity=".16"',13):''}${rc(c.x,c.y-HH/2,wide(c),HH,'#fff',`stroke="${bad?'#e0782a':'#b9cbd5'}" stroke-width="${bad?4:3}"`,13)}${s?tx(c.x+LB-8,c.y+9,s,col(c.n),28,'end'):''}</g>`;
const at1=(c,k)=>[c.x+LB+k*W(c.l),c.y],TP=.2,T0=.2;
const end=()=>M.C.length<=2&&!an&&new Set(M.C.map(c=>c.l)).size===M.C.length;
const join=(p,q)=>{const n=p.n*q.n<0?Math.min(Math.abs(p.n),Math.abs(q.n)):0,m=fit({n:p.n+q.n,l:q.l,x:q.x,y:q.y}),dy=p.y<q.y?-1:1;let y=q.y+dy*(HH+4);if(y<40||y>344)y=q.y-dy*(HH+4);an={p,q,n,m,from:[p.x,p.y],to:[Math.min(q.x,612-wide(p)),y],qx:q.x,t:0,t1:T0+(n?n*TP+.25:.1)};hold=null;M.say=n?2:1;if(calm)done()};
const done=()=>{const{p,q,m}=an;an=null;const i=Math.min(M.C.indexOf(p),M.C.indexOf(q)),L=M.C.filter(c=>c!==p&&c!==q);L.splice(i,0,m);M.C=L;M.log.push(L.map(c=>[c.n,c.l]))};
const over=c=>{let b=null,a0=0;for(const q of M.C){if(q===c)continue;const w=Math.min(c.x+wide(c),q.x+wide(q))-Math.max(c.x,q.x),h=HH-Math.abs(c.y-q.y);if(w>20&&h>16&&w*h>a0){a0=w*h;b=q}}return b};
const step=dt=>{if(an){an.t+=dt;if(an.t>=an.t1+.45)done()}if(back){back.t=Math.min(1,back.t+dt/.45);const q=calm?1:back.t,e=1-(1-q)**3;back.c.x=mix(back.x0,back.x1,e);back.c.y=mix(back.y0,back.y1,e);if(q>=1)back=null}
 const k=[M.i,M.log.length,M.len,M.say,M.C.map(c=>[c.n,f1(c.x),f1(c.y)]),an?an.t.toFixed(3):'',!!hold,back?back.t:''].join();if(k===M.key)return;M.key=k;let o=card();
 const row=(c,up,bad)=>frame(c,term(c.n,c.l,false),1,up,bad)+rep(Math.abs(c.n),j=>tile(...at1(c,j),W(c.l)-GP,Math.sign(c.n),c.l,1)).join(''),near=hold&&over(hold.c);
 for(const c of M.C){if(an&&(c===an.p||c===an.q)||hold?.c===c||back?.c===c)continue;fit(c);o+=row(c,0,near===c&&near.l!==hold.c.l||back?.q===c)}
 if(back)o+=row(back.c,1,1);if(hold)o+=row(hold.c,1,near&&near.l!==hold.c.l);
 if(an){const{p,q,n,m,t}=an,e=sm(clamp(t/T0,0,1));p.x=mix(an.from[0],an.to[0],e);p.y=mix(an.from[1],an.to[1],e);q.x=mix(an.qx,an.to[0],e);const gone=i=>clamp((t-T0-i*TP)/.3,0,1),z=sm(clamp((t-an.t1)/.4,0,1)),cut=rep(n,i=>gone(i)>=1?1:0).reduce((a,b)=>a+b,0),left=c=>term(Math.sign(c.n)*(Math.abs(c.n)-cut),c.l,false);
  o+=frame(q,left(q),1-z)+frame(p,left(p),1-z)+(m.n?frame(m,term(m.n,m.l,false),z):'');let pop='';
  for(const c of[q,p]){const N=Math.abs(c.n),w=W(c.l)-GP,sg=Math.sign(c.n);for(let j=0;j<N;j++){const[x,y]=at1(c,j);
   if(j<n){const g=gone(j),u=sm(Math.min(1,g*1.25));o+=tile(x,mix(y,(p.y+q.y)/2,u),w,sg,c.l,1-clamp((g-.75)/.25,0,1))}else{const[X,Y]=at1(m,n?j-n:c===q?j:Math.abs(q.n)+j);o+=tile(mix(x,X,z),mix(y,Y,z),w,sg,c.l,1)}}
   if(c===q)for(let j=0;j<n;j++){const g=clamp((t-T0-j*TP-.22)/.25,0,1);if(g>0&&g<1)pop+=`<circle cx="${f1(at1(q,j)[0]+w/2)}" cy="${f1((p.y+q.y)/2)}" r="${f1(12+g*24)}" fill="none" stroke="#e0a52a" stroke-width="${f1(6*(1-g))}"/>`}}o+=pop}
 const E=L=>hL(L.map((t,i)=>term(...t,!i)).join('')),fin=end(),a=M.C.map((c,i)=>term(c.n,c.l,!i)).join('');if(fin)o+=tx(310,420,`答え ${a}`,INK,40);
 $('mjf1').firstChild.innerHTML=o;for(let i=0;i<4;i++){const c=M.C[i],h=$('mjfh'+i);h.setAttribute('width',c&&!an&&!back?f1(wide(c)):0);if(c){h.setAttribute('x',f1(c.x));h.setAttribute('y',f1(c.y-HH/2))}}
 put('mjfeq',rep(3,i=>`<span${M.log[i]?'':' class="mjh"'}>${i?'＝ ':''}${E(M.log[i]||M.log[0])}</span>`).join('<br>'));$('mjfre').disabled=M.log.length<2;
 stk('mjfsay',['文字の部分が同じ項を、<b>同類項</b>といいます。項は、前についている<b>符号もいっしょに</b>動きます。どれとどれが仲間かな？','同じ種類で符号も同じなので、<b>そのまま集まって</b>1つの項になりました。','同じ種類で符号が反対なので、赤と青が<b>1つずつ打ち消し合って</b>、残りが1つの項になりました。','<b>はね返りました</b>。棒 <i class="mjx">x</i> と小さい四角 1 は、大きさがちがいます。種類のちがう項は、1つにまとめられません。',`<b>${hL(a)} は、これ以上まとめられません</b>。棒の長さを変えても、小さい四角は変わらないからです。<b>3<i class="mjx">x</i>＋2 を 5<i class="mjx">x</i> とするのはまちがい</b>です。`],M.say===3?3:fin?4:M.say)};
rep(4,i=>dragOn('mjf1','mjfh'+i,p=>{if(!hold||an)return;const c=hold.c;c.x=p.x-hold.dx;c.y=p.y-hold.dy;fit(c);const q=M.C.find(q=>q!==c&&q.l===c.l);
 if(q&&HH-Math.abs(c.y-q.y)>18&&Math.min(c.x+wide(c),q.x+wide(q))-Math.max(c.x,q.x)>40)join(c,q)},p=>{const c=M.C[i];if(c&&!an&&!back){hold={c,dx:p.x-c.x,dy:p.y-c.y,x:c.x,y:c.y};if(M.say===3)M.say=0}},()=>{if(hold){const{c,x,y}=hold,q=over(c);if(q){M.say=3;back={c,q,x0:c.x,y0:c.y,x1:x,y1:y,t:0}}}hold=null;M.key=''}));
$('mjfre').onclick=fresh;$('mjfrd').onclick=()=>{M.i=(M.i+1)%T.length;fresh()};inp('mjfl',v=>M.len=v);fresh();animate($('mjf1'),step);
parts.liketerm={get:()=>({ex:M.i,len:M.len,say:M.say,list:M.C.map(c=>[c.n,c.l,c.x,c.y]),log:M.log.map(L=>L.map(t=>[...t]))}),start:d=>{if(d){M.i=d.ex;M.len=d.len;fresh();M.say=d.say;M.C=d.list.map(([n,l,x,y])=>({n,l,x,y}));M.log=d.log.map(L=>L.map(t=>[...t]))}M.key='';setv('mjfl',M.len,1);step(0)}};
}

/* ---- 5. かっこをはずす ---- */
{
const M={m:0,a:2,b:3,c:2,d:-3,cut:false,flip:false,p:0,q:0,key:''},g=glide(),U=40,WX=196,X0=84,Y0=100;$('mjg1').innerHTML='<g></g>'+hit('mjgh',36);
const area=(o,v)=>{const h=v.a*U,wb=v.b*U,gap=30*sm(M.p),x2=X0+WX+gap;
 o+=rc(X0,Y0,WX,h,'#ffe2cc','stroke="#e0782a" stroke-width="4"',4)+rc(x2,Y0,wb,h,'#dff3e6',`stroke="${GR}" stroke-width="4"`,4);for(let i=1;i<v.a;i++)o+=ln(x2,Y0+i*U,x2+wb,Y0+i*U,GR,1.5,'opacity=".5"')+ln(X0,Y0+i*U,X0+WX,Y0+i*U,'#e0782a',1.5,'opacity=".5"');for(let i=1;i<v.b;i++)o+=ln(x2+i*U,Y0,x2+i*U,Y0+h,GR,1.5,'opacity=".5"');
 o+=brk(X0,X0+WX,Y0-12,-1)+tx(X0+WX/2,Y0-32,'x',INK,32)+brk(x2,x2+wb,Y0-12,-1)+tx(x2+wb/2,Y0-32,M.b,GR,27)+`<path d="M${X0-12} ${Y0}h-10V${f1(Y0+h)}h10" fill="none" stroke="${GY}" stroke-width="3"/>`+tx(X0-44,Y0+h/2+10,M.a,INK,29);
 const y=Math.max(Y0+h+48,Y0+h+48);if(M.p>.6)o+=tx(X0+WX/2,y,`${M.a}×x ＝ ${M.a}x`,INK,25)+tx(Math.max(x2+wb/2,X0+WX+gap+66),y,`${M.a}×${M.b} ＝ ${M.a*M.b}`,GR,25)+tx(310,y+62,`面積の合計 ${M.a}x＋${M.a*M.b}`,INK,32);else o+=tx(X0+(WX+wb)/2+20,y+12,`面積 ${M.a}×(x＋${M.b})`,INK,30);
 return o+knob(x2+wb+30,Y0+h/2,GR)};
const flip=o=>{const w=62,L=[...rep(M.c,()=>[1,'x']),...rep(Math.abs(M.d),()=>[Math.sign(M.d),''])],tot=M.c*(w+3)+Math.abs(M.d)*(U1+3)+(M.d?22:0);let x=340-tot/2;const A=[],B=[];x=Math.max(x,120);
 L.forEach(([s,l],i)=>{const W=l?w:U1;if(i===M.c)x+=22;const q=clamp(M.q*1.9-i*.9/Math.max(1,L.length-1),0,1),cs=Math.cos(Math.PI*sm(q));A.push(tile(x,140,W,s,l));B.push(tile(x,292,W,cs>=0?s:-s,l,1,Math.max(.04,Math.abs(cs))));x+=W+3});
 const inn=term(M.c,'x',true)+term(M.d,'',false),out=term(-M.c,'x',true)+term(-M.d,'',false);
 return o+rc(16,50,588,132,'#fff','stroke="#d6e2e8" stroke-width="3"',14)+tx(32,88,`かっこの中　${inn}`,INK,24,'start')+A.join('')+rc(16,202,588,132,'#fff','stroke="#d6e2e8" stroke-width="3"',14)+tx(32,240,M.q===1?`反転したあと　${out}`:'これを反転させると…',INK,24,'start')+B.join('')+(M.q===1?tx(310,398,`−(${inn}) ＝ ${out}`,INK,34):'')};
const step=dt=>{const mv=(v,t,s)=>calm?t:v<t?Math.min(t,v+dt*s):Math.max(t,v-dt*s);M.p=mv(M.p,+M.cut,2.2);M.q=M.flip?mv(M.q,1,.75):0;const k=[g.step({a:M.a,b:M.b},dt),M.m,M.a,M.b,M.c,M.d,M.cut,M.flip,M.p.toFixed(3),M.p%1===0,M.q.toFixed(3),M.q%1===0].join();if(k===M.key)return;M.key=k;
 const h=$('mjgh');h.style.display=M.m?'none':'';$('mjg1').firstChild.innerHTML=M.m?flip(card()):area(card(),g.V);at('mjgh',X0+WX+30*sm(M.p)+g.V.b*U+30,Y0+g.V.a*U/2);
 press($('mjgA'),!M.m);press($('mjgB'),!!M.m);$('mjgra').hidden=!!M.m;$('mjgrb').hidden=!M.m;put('mjgp',M.m?'− は「反転」のしるしです。ボタンを押して、どの項が反転するか見てみよう。':'たてが外の数、横がかっこの中の長方形です。右の○やバーで、大きさを変えてみよう。');
 $('mjgao').textContent=M.a;$('mjgbo').textContent=M.b;$('mjgco').textContent=M.c;$('mjgdo').textContent=sn(M.d);setv('mjga',M.a);setv('mjgb',M.b);setv('mjgc',M.c);setv('mjgd',M.d);
 const inn=term(M.c,'x',true)+term(M.d,'',false),out=term(-M.c,'x',true)+term(-M.d,'',false),hid=on=>on?'':' class="mjh"';
 $('mjggo').textContent=M.m?M.flip?'反転する前に戻す':'− をつける（反転する）':M.cut?'くっつける':'2つに切り分ける';
 put('mjgeq',M.m?`<span>−(${hL(inn)})</span><br><span${hid(M.flip)}>＝ ${hL(out)}</span>`:`<span>${M.a}(${hL('x')}＋${M.b})</span><br><span${hid(M.cut)}>＝ ${M.a}×${hL('x')} ＋ ${M.a}×${M.b}</span><br><span${hid(M.cut)}>＝ ${M.a}${hL('x')}＋${M.a*M.b}</span>`);
 stk('mjgsay',['長方形を2つに切り分けても、<b>面積の合計は変わりません</b>。切り分けて、それぞれの面積を求めてみよう。',`<b>${M.a}${hL('x')}＋${M.b} はまちがい</b>です。それでは、右の長方形の面積に ${M.a} をかけていません。後ろの項にも、忘れずにかけます。`,'−( ) は、<b>(−1)×( )</b> のことです。負の数をかけると、符号が反転します。',M.d?`−(${hL(inn)}) を ${hL(term(-M.c,'x',true)+term(M.d,'',false))} とするのは<b>まちがい</b>です。<b>全部の項の符号が反対</b>になります。`:'かっこの中の項が、すべて反転します。数の項も入れて、ためしてみよう。'],M.m?M.flip?3:2:M.cut?1:0)};
$('mjgA').onclick=()=>M.m=0;$('mjgB').onclick=()=>M.m=1;$('mjggo').onclick=()=>{if(M.m){M.flip=!M.flip;M.q=0}else M.cut=!M.cut};
inp('mjga',v=>M.a=v,g.live('a'));inp('mjgb',v=>M.b=v,g.live('b'));inp('mjgc',v=>M.c=v);inp('mjgd',v=>M.d=v||0);
dragOn('mjg1','mjgh',p=>{const v=clamp((p.x-30-X0-WX-30*sm(M.p))/U,1,5);g.hold('b',v);M.b=Math.round(v);setv('mjgb',v,1)},null,()=>{g.free('b');setv('mjgb',M.b,1)});
animate($('mjg1'),step);
parts.expand={get:()=>({mode:M.m,va:M.a,vb:M.b,vc:M.c,vd:M.d,cut:M.cut,flip:M.flip}),start:d=>{if(d){M.m=d.mode;M.a=d.va;M.b=d.vb;M.c=d.vc;M.d=d.vd;M.cut=d.cut;M.flip=d.flip}M.p=+M.cut;M.q=+M.flip;g.clear();M.key='';for(const i of'abcd')setv('mjg'+i,M[i],1);step(0)}};
}

/* ---- 6. 等式 ---- */
{
const M={a:11,b:4,w:0,key:''},g=glide(),X0=36,U=25,X=v=>X0+v*U,Y1=248,Y2=340,H=42;$('mjh1').innerHTML='<g></g>'+hit('mjhh',34);
const F=[['a','3b＋2','あめ全部','配った分と、あまり'],['a−3b','2','あめから、配った分をひく','あまり'],['a−2','3b','あめから、あまりをひく','配った分']];
pick('mjhb',F.map(f=>`<span style="white-space:nowrap">${hL(f[0]+'＝'+f[1])}</span>`),i=>M.w=i);
const candy=(x,y,on)=>`<circle cx="${f1(x)}" cy="${y}" r="9" ${on?`fill="#e0782a" stroke="#fff" stroke-width="2"`:`fill="#fff" stroke="${GY}" stroke-width="2.5" stroke-dasharray="4 4"`}/>`;
const step=dt=>{const k=[g.step({a:M.a,b:M.b},dt),M.a,M.b,M.w].join();if(k===M.key)return;M.key=k;const{a,b}=g.V,D=3*M.b,R=M.a-D,ok=R===2,w=M.w;let o=card();
 for(let i=0;i<M.b;i++){const x=70+i*96;o+=`<circle cx="${x}" cy="40" r="15" fill="#9fc6da"/><path d="M${x-25} 84a25 25 0 0 1 50 0Z" fill="#9fc6da"/>`+rep(3,j=>candy(x-23+j*23,106,i*3+j<M.a)).join('')}
 o+=tx(30,157,'あまり',SB,20,'start')+(R>0?rep(R,j=>candy(112+j*(R>16?26:27),150,1)).join(''):tx(104,157,R<0?`なし（${-R}個たりない）`:'なし',R<0?PC:SB,20,'start'));
 o+=ln(20,182,600,182,'#d6e2e8',3);const [l,r,lt,rt]=F[w],seg=(x1,x2,y,f,s,t,c,gh)=>x2-x1<2?'':rc(x1,y,x2-x1,H,gh?'#fff':f,`stroke="${gh?'#b9cbd5':s}" stroke-width="3" ${gh?'stroke-dasharray="6 5"':''}`,5)+(x2-x1>30&&t?tx((x1+x2)/2,y+29,t,gh?GY:c,22):'');
 o+=tx(X0,Y1-14,`左辺　${lt}`,INK,19,'start')+tx(X0,Y2-14,`右辺　${rt}`,INK,19,'start');
 // 左辺：あめ全部から、ひく分を白くぬく
 const m=w===1?Math.min(3*b,a):w===2?Math.max(a-2,0):a;o+=w===1?seg(X0,X(m),Y1,'','','3b','',1)+seg(X(m),X(a),Y1,'#ffd9b8','#e0782a','',LT):seg(X0,X(m),Y1,'#ffd9b8','#e0782a',w?'a−2':'a',LT)+(w===2?seg(X(m),X(a),Y1,'','','2','',1):'');
 for(let i=0;i<Math.ceil(b-.001);i++)o+=seg(X(3*i),X(3*Math.min(b,i+1)),Y2,'#e6d8f7',VI,'3',VI,w===1);
 o+=seg(X(3*b),X(3*b+2),Y2,'#cdebd8',GR,'2',GR,w===2);
 o+=ln(X(a),Y1-4,X(a),Y2+H+6,ok?GR:PC,3,ds)+(ok?'':ln(X(3*b+2),Y1+H+6,X(3*b+2),Y2+H+6,GY,3,ds))+knob(X(a)+24,Y1+H/2,LT)+tx(310,426,ok?'長さがぴったり同じ → ＝ でつなげる':`右はしがそろっていない（${Math.abs(R-2)}個ちがう）`,ok?GR:PC,24);
 $('mjh1').firstChild.innerHTML=o;at('mjhh',X(a)+24,Y1+H/2);sel('mjhb',w);$('mjhao').textContent=M.a+'個';$('mjhpo').textContent=M.b+'人';setv('mjha',M.a);setv('mjhp',M.b);
 const lv=[M.a,R,M.a-2][w],rv=[D+2,2,D][w];put('mjheq',`<span>${hL(l)} ＝ ${hL(r)}</span><br><small>${hL('a')}＝${M.a}、${hL('b')}＝${M.b} のとき</small><br><span>左辺 ${mn(lv)}、右辺 ${rv}</span> <span>${cl(ok?'g':'p',ok?'等しい':'等しくない')}</span>`);
 stk('mjhsay',['＝ を使って、2つの数量が<b>等しい関係</b>を表した式を<b>等式</b>といいます。＝の左が<b>左辺</b>、右が<b>右辺</b>、合わせて<b>両辺</b>です。どの作り方でも、同じ関係を表しています。',R>2?'まだ、あまりが多すぎます。あめをへらすか、人数をふやして、<b>あまりを2個</b>にしよう。':'あめが少なすぎます。あめをふやすか、人数をへらして、<b>あまりを2個</b>にしよう。'],ok?0:1)};
inp('mjha',v=>M.a=v,g.live('a'));inp('mjhp',v=>M.b=v,g.live('b'));let off=0;
dragOn('mjh1','mjhh',p=>{const v=clamp((p.x-off-X0)/U,1,20);g.hold('a',v);M.a=Math.round(v);setv('mjha',v,1)},p=>off=p.x-X(g.V.a),()=>{g.free('a');setv('mjha',M.a,1)});
animate($('mjh1'),step);
parts.equal={get:()=>({na:M.a,nb:M.b,way:M.w}),start:d=>{if(d){M.a=d.na;M.b=d.nb;M.w=d.way}g.clear();M.key='';setv('mjha',M.a,1);setv('mjhp',M.b,1);step(0)}};
}

/* ---- 7. 不等式 ---- */
{
const O=[{t:'以上',s:'≧',d:1,q:1,f:c=>`${c}以上`,x:'1本 x 円のペン5本の代金は、1000円<b>以上</b>',y:'5x ≧ 1000'},{t:'以下',s:'≦',d:-1,q:1,f:c=>`${c}以下`,x:'1個 x kgの荷物2個の重さは、30kg<b>以下</b>',y:'2x ≦ 30'},{t:'より大きい',s:'＞',d:1,q:0,f:c=>`${c}より大きい`,x:'1冊 x 円のノート3冊の代金は、500円<b>より高い</b>',y:'3x ＞ 500'},{t:'未満',s:'＜',d:-1,q:0,f:c=>`${c}未満`,x:'x mのひもから3m切ると、残りは10m<b>未満</b>',y:'x−3 ＜ 10'}];
const M={o:0,c:2,v:4,key:''},g=glide(),S=43,Y=252,X=v=>310+v*S,PY=346;$('mji1').innerHTML='<g></g>'+hit('mjih1',34)+hit('mjih2',34);pick('mjib',O.map(q=>`${q.t}（${q.s}）`),i=>M.o=i);
const step=dt=>{const k=[g.step({c:M.c,v:M.v},dt),M.o,M.c,M.v].join();if(k===M.key)return;M.key=k;const q=O[M.o],{c,v}=g.V,e=q.d>0?606:14,inn=M.v===M.c?!!q.q:(M.v-M.c)*q.d>0,cc=inn?GR:PC,V=mn(M.v),C=mn(M.c);
 let o=card()+tx(310,74,`x ${q.s} ${C}`,INK,54)+tx(310,116,`x は ${q.f(C)}`,SB,24)+rc(Math.min(X(c),e),Y-56,Math.abs(e-X(c)),56,'#cdebd8','opacity=".75"',0)+`<path d="M${f1(X(c))} ${Y}V${Y-56}H${e}" fill="none" stroke="${GR}" stroke-width="5"/><path d="M${e+q.d*4} ${Y-56}l${-q.d*18} -11v22Z" fill="${GR}"/>`;
 o+=ln(24,Y,596,Y,INK,3);for(let i=-6;i<=6;i++)o+=ln(X(i),Y-(i?7:12),X(i),Y+(i?7:12),INK,i?2.5:4)+tx(X(i),Y+36,mn(i),i===M.c?GR:i?SB:INK,i===M.c?23:18);
 o+=`<circle cx="${f1(X(c))}" cy="${Y}" r="14" fill="${q.q?GR:'#fff'}" stroke="${GR}" stroke-width="5"/>`+ln(X(v),Y+48,X(v),PY-24,cc,4)+`<path d="M${f1(X(v))} ${Y+42}l-9 14h18Z" fill="${cc}"/><circle cx="${f1(X(v))}" cy="${PY}" r="22" fill="#fff" stroke="${cc}" stroke-width="5"/>`+tx(X(v),PY+8,'x',LT,28);
 o+=tx(310,412,`${V} は、範囲に${inn?'ふくまれる':'ふくまれない'}`,cc,26);
 $('mji1').firstChild.innerHTML=o;at('mjih1',X(c),Y);at('mjih2',X(v),PY);sel('mjib',M.o);$('mjico').textContent=C;$('mjivo').textContent=V;setv('mjic',M.c);setv('mjiv',M.v);
 put('mjieq',`<small>例　${q.x.replace(/ x /,' <i class="mjx">x</i> ').replace(/^x /,'<i class="mjx">x</i> ')}</small><br><span>${hL(q.y)}</span>`);
 stk('mjisay',['<b>以上・以下</b>は、その数を<b>ふくみます</b>。図では、さかいめを<b>●</b>でかきます。不等号の開いているほうが、大きい数です。','<b>より大きい・未満</b>は、その数を<b>ふくみません</b>。図では、さかいめを<b>○</b>でかきます。不等号の開いているほうが、大きい数です。',`<i class="mjx">x</i> が<b>ちょうど${C}</b>のとき。「${q.t}」は、その数を<b>${q.q?'ふくみます':'ふくみません'}</b>。ほかのことばともくらべてみよう。`],M.v===M.c?2:q.q?0:1)};
inp('mjic',v=>M.c=v||0,g.live('c'));inp('mjiv',v=>M.v=v||0,g.live('v'));
dragOn('mji1','mjih1',p=>{const v=clamp((p.x-310)/S,-5,5);g.hold('c',v);M.c=Math.round(v)||0;setv('mjic',v,1)},null,()=>{g.free('c');setv('mjic',M.c,1)});
dragOn('mji1','mjih2',p=>{const v=clamp((p.x-310)/S,-6,6);g.hold('v',v);M.v=Math.round(v*2)/2||0;setv('mjiv',v,1)},null,()=>{g.free('v');setv('mjiv',M.v,1)});
animate($('mji1'),step);
parts.inequal={get:()=>({op:M.o,bd:M.c,num:M.v}),start:d=>{if(d){M.o=d.op;M.c=d.bd;M.v=d.num}g.clear();M.key='';setv('mjic',M.c,1);setv('mjiv',M.v,1);step(0)}};
}
}
