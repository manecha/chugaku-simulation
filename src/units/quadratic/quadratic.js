// 数学：二次方程式（中3）
{
// x² は紫、x はオレンジ、数・右辺は青、解は緑、注意は赤。どのページもそろえる
const PC='#cf2438',NC='#1f6fd0',GY='#8a9aa3',SB='#55697a',GR='#1f7a44',VI='#7433c9',LT='#c85a00',OR='#e0782a',f1=v=>(+v).toFixed(1);
/* 式の書き方：√{12}＝根号、@x＝ななめの文字、[1/2]＝分数、co(k,文)＝色つき（1紫 2オレンジ 3青 4緑 5赤）。HTML 用が H、図（SVG）用が tx */
const CO=[,VI,LT,NC,GR,PC],E0='\uE000',co=(k,s)=>String.fromCharCode(0xE000+k)+s+E0;
const plain=s=>s.replace(/<[^>]*>|[@\uE000-\uE005]/g,''),RP='<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.8 11.6L2.8 10.4L5.4 18.6L9.8 .6"/></svg>';
const H=s=>(''+s).replace(/\[([^\/\]]*)\/([^\]]*)\]/g,'<span class="njf"><span>$1</span><span>$2</span></span>')
 .replace(/√\{([^}]*)\}/g,(_,a)=>`<span class="njr" role="img" aria-label="ルート${plain(a)}">${RP}<span>${a}</span></span>`)
 .replace(/@([a-z])/g,'<i class="njx">$1</i>').replace(/[\uE001-\uE005]/g,m=>`<b class="njc${m.charCodeAt(0)-0xE000}">`).replace(/\uE000/g,'</b>');
// 文字の幅。文字の読みこみが終わったら測り直して、図をかき直す（FV が変わる）
let FV=0,CC=null;const FF='"Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',cv=document.createElement('canvas').getContext('2d'),WD={};
document.fonts?.addEventListener?.('loadingdone',()=>{for(const k in WD)delete WD[k];FV++});
const mw=(s,z,it)=>{const k=(it?'i':'n')+s;if(!(k in WD)){cv.font=it?'italic 900 100px "Times New Roman",serif':'900 100px '+FF;WD[k]=cv.measureText(s).width/100}return WD[k]*z};
const TK=/\[([^\/\]]*)\/([^\]]*)\]|√\{([^}]*)\}|@([a-z])|([\uE000-\uE005])|([^√@[\uE000-\uE005]+|.)/g;
const lay=(s,x,y,z,c)=>{let u=x,h='',f='';const T=(t,q,e='')=>{const p=`<text xml:space="preserve" x="${f1(u)}" y="${f1(y)}" style="font-size:${f1(q)}px;font-weight:900;${e}`;h+=p+`fill:#fff;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${t}</text>`;f+=p+`fill:${CC||c}">${t}</text>`};
 const P=(d,w)=>{h+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="${f1(w+5)}" stroke-linejoin="round" stroke-linecap="round"/>`;f+=`<path d="${d}" fill="none" stroke="${CC||c}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round"/>`},add=r=>{h+=r.h;f+=r.f};
 for(const m of (''+s).matchAll(TK)){
  if(m[1]!==undefined){const q=z*.8,a=lay(m[1],0,0,q,c).w,b=lay(m[2],0,0,q,c).w,w=Math.max(a,b)+z*.2;add(lay(m[1],u+(w-a)/2,y-z*.5,q,c));add(lay(m[2],u+(w-b)/2,y+z*.46,q,c));P(`M${f1(u)} ${f1(y-z*.34)}h${f1(w)}`,z*.09);u+=w+z*.08}
  else if(m[3]!==undefined){const r=lay(m[3],u+z*.56,y,z,c);P(`M${f1(u+z*.05)} ${f1(y-z*.29)}l${f1(z*.12)} ${f1(-z*.07)}l${f1(z*.16)} ${f1(z*.42)}L${f1(u+z*.5)} ${f1(y-z*.93)}H${f1(u+z*.62+r.w)}`,z*.09);add(r);u+=z*.7+r.w}
  else if(m[4]){T(m[4],z*1.15,`font-family:'Times New Roman',serif;font-style:italic;`);u+=mw(m[4],z*1.15,1)+z*.05}
  else if(m[5]){const k=m[5].charCodeAt(0)-0xE000;CC=k?CO[k]:null}
  else{T(m[6],z);u+=mw(m[6],z)}}
 return{w:u-x,h,f}};
// 図の文字。白いふちどりつき（ed=0 なら、ふちどりなし）
const tx=(x,y,s,c=INK,z=20,a='middle',ed=1)=>{s=''+s;if(!/[√@[\uE000-\uE005]/.test(s))return`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900${ed?';paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round':''}">${s}</text>`;
 const w=a==='start'?0:lay(s,0,0,z,c).w,r=lay(s,x-(a==='end'?w:w/2),y,z,c);return(ed?r.h:'')+r.f};
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="3 8"';
const rc=(x,y,w,h,f,e='',r=3)=>w<.3||h<.3?'':`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" ${e}/>`,sk=(c,w=3)=>`stroke="${c}" stroke-width="${w}"`,pg=(P,f,e='')=>`<path d="M${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="${f}" stroke-linejoin="round" ${e}/>`;
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,panel=(x,y,w,h)=>rc(x,y,w,h,'#fff',sk('#d6e2e8'),14),hit=(h,r=34)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
// 動かせるつまみ。r：0＝左右、90＝上下、45＝ななめ
const knob=(x,y,c=INK,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)})"><circle r="19" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M-5 -6l-6 6l6 6M5 -6l6 6l-6 6" transform="rotate(${r})" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const arr=(x1,x2,y,c,w=6)=>{const d=Math.sign(x2-x1),l=Math.abs(x2-x1),h=Math.min(13,l);return l<1?'':(l>h?ln(x1,y,x2-d*h,y,c,w):'')+`<path d="M${f1(x2)} ${f1(y)}l${f1(-d*h)} ${f1(-h*.7)}v${f1(h*1.4)}Z" fill="${c}"/>`};
const brk=(x1,x2,y,d,c=GY)=>x2-x1<1?'':`<path d="M${f1(x1)} ${f1(y)}v${9*d}H${f1(x2)}v${-9*d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,brv=(y1,y2,x,c=GY)=>y2-y1<1?'':`<path d="M${f1(x)} ${f1(y1)}h-9V${f1(y2)}h9" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const pill=(x,y,s,c=GR,z=20)=>{const w=mw(plain(s),z)+34;return`<rect x="${f1(x-w/2)}" y="${f1(y-z*1.25)}" width="${f1(w)}" height="${f1(z*1.8)}" rx="${f1(z*.9)}" fill="${c}"/>`+tx(x,y,s,'#fff',z,'middle',0)};
// 解の旗（数直線の上の緑の点と、下の数）
const flag=(x,y,s,h=60,z=26)=>ln(x,y,x,y+h-z,GR,4)+`<circle cx="${f1(x)}" cy="${y}" r="8" fill="${GR}"/>`+tx(clamp(x,50,570),y+h,s,GR,z);
const mn=v=>v<0?'−'+-v:''+(v||0),pn=v=>v<0?`(${mn(v)})`:''+(v||0),sg=v=>v<0?'−'+-v:'＋'+(v||0),nu=v=>mn(+v.toFixed(2));
const rep=(n,f)=>Array.from({length:Math.max(0,n)},(_,i)=>f(i)),sm=q=>q*q*(3-2*q),mix=(a,b,t)=>a+(b-a)*t,to1=(v,to,dt,s)=>calm?to:v<to?Math.min(to,v+dt*s):Math.max(to,v-dt*s);
const par=v=>v?`(@x${sg(v)})`:'@x';
// √n を、外に出せる数 k と中の数 r に分ける
const root=n=>{if(!n)return[0,1];let k=1;for(let i=Math.floor(Math.sqrt(n));i>1;i--)if(n%(i*i)===0){k=i;break}return[k,n/k/k]},rs=n=>{const[k,r]=root(n);return r===1?''+k:(k>1?k:'')+`√{${r}}`};
const row=(s,on=true)=>`<span${on?'':' class="njh" aria-hidden="true"'}>${H(s)}</span>`,row2=(s,on)=>on?row(s):'',bad=s=>`<span class="njno">${s}<small>（合わない）</small></span>`;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="njst">${L.map((t,i)=>`<span${i===k?'':' class="njh" aria-hidden="true"'}>${H(t)}</span>`).join('')}</span>`);
const pick=(id,L,fn)=>{$(id).innerHTML=L.map((t,i)=>`<button data-i="${i}">${H(t)}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},sel=(id,k)=>$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===k));
// 問題によって範囲が変わるバー（inp は範囲を最初に1回だけ読むので、別に作る）。r()：[最小, 最大]、段は1
const flex=(id,r,fn,live)=>{const e=$(id),sn=v=>clamp(Math.round(v),...r()),end=()=>{if(!e.held)return;e.held=false;live(null);e.value=sn(+e.value)};e.step=.01;
 e.addEventListener('pointerdown',()=>e.held=true);e.oninput=()=>{const v=+e.value;if(e.held)live(v);fn(sn(v))};for(const n of['change','pointerup','touchend','touchcancel'])e.addEventListener(n,end);
 e.addEventListener('keydown',k=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[k.key];if(!d)return;k.preventDefault();e.value=sn(sn(+e.value)+d);fn(+e.value)})};
const show2=(id,on)=>$(id).textContent=on?'式をかくす':'方程式で求める';
all('[data-view=quadratic] h2,[data-view=quadratic] section>p,[data-view=quadratic] label,[data-view=quadratic] .tabs a').forEach(e=>{if(/[@√]/.test(e.innerHTML))e.innerHTML=H(e.innerHTML)});

/* ---- 1. 積が0になるとき ---- */
{
// (x＋p)(x＋q)＝0　fd：見つけた解
const M={p:3,q:-2,x:1,fd:[],key:''},g=glide(),S=43,X=v=>310+v*S,Y=292,xp=v=>v?`@x${sg(v)}`:'@x';
$('njb1').innerHTML='<g></g>'+hit('njbh');
const sol=()=>M.p===M.q?[-M.p||0]:[-M.p||0,-M.q||0].sort((a,b)=>a-b),see=()=>{if(sol().includes(M.x)&&!M.fd.includes(M.x))M.fd=[...M.fd,M.x]};
const step=dt=>{const k=[g.step({x:M.x,p:M.p,q:M.q},dt),M.x,M.p,M.q,M.fd,FV].join();if(k===M.key)return;M.key=k;const L=sol(),al=L.every(v=>M.fd.includes(v)),V=g.V,A=M.x+M.p,B=M.x+M.q,C=A*B||0,hx=X(V.x);let o=card();
 o+=tx(310,50,(M.p||!M.q?co(1,par(M.p))+co(2,M.p||M.q?par(M.q):'×@x'):co(1,'@x')+co(2,par(M.q)))+' ＝ 0',INK,34);
 const ar=(y,p,P,v,c)=>{const s=X(-p),z=Math.abs(V.x+p)<.05;return ln(s,y,s,Y,c,3,ds)+ln(hx,y,hx,Y,GY,2.5,ds)+`<circle cx="${f1(s)}" cy="${y}" r="7" fill="${c}"/>`+arr(s,hx,y,c)+tx(clamp((s+hx)/2,95,525),y-16,`${xp(P)} ＝ ${mn(v)}`,z?GR:c,22)};
 o+=ar(130,V.p,M.p,A,VI)+ar(212,V.q,M.q,B,LT)+ln(X(-6)-14,Y,X(6)+10,Y,INK,3)+`<path d="M${X(6)+24} ${Y}l-15 -8v16Z" fill="${INK}"/>`;
 for(let i=-6;i<=6;i++)o+=ln(X(i),Y-7,X(i),Y+7,INK,2.5)+tx(X(i),Y+40,mn(i),M.fd.includes(i)?GR:SB,M.fd.includes(i)?26:18);for(const v of M.fd)o+=`<circle cx="${X(v)}" cy="${Y}" r="9" fill="${GR}"/>`;
 o+=knob(hx,Y,C?INK:GR)+panel(120,356,380,74)+tx(310,404,`${co(A?1:4,pn(A))} × ${co(B?2:4,pn(B))} ＝ ${co(C?3:4,mn(C))}`,INK,34);
 $('njb1').firstChild.innerHTML=o;at('njbh',hx,Y);$('njbfo').textContent=sg(M.p);$('njbgo').textContent=sg(M.q);setv('njbf',M.p);setv('njbg',M.q);
 const a=v=>M.fd.includes(v)?mn(v):'？',on=!A?M.p:M.q,sp=M.p||M.q;put('njbeq',row(L.length>1?`${co(1,`${xp(M.p)}＝0`)} または ${co(2,`${xp(M.q)}＝0`)}`:`${xp(M.p)} ＝ 0`)+row(`@x ＝ ${co(4,L.length>1?a(-M.p||0)+'、'+a(-M.q||0):a(L[0]))}`));
 stk('njbsay',['2つのかっこの<b>積が0</b>になるのは、どちらかの矢印の長さが <b>0</b> になったときだけです。',`${xp(on)} が 0 なので、もう片方がいくつでも<b>積は0</b>です。`,'かけて0になる所が、もう1つあります。もう1本の矢印も 0 にしてみよう。',`<b>二次方程式</b>の解は、2つあることが多いです。解は、かっこの中を <b>0 にする数</b>。@x${sg(sp)}＝0 だから @x＝${mn(-sp)} で、かっこの中の数と<b>符号が逆</b>になります。`,`2つのかっこが同じなので、0になる所は1か所だけ。解は<b>1つ</b>です。${M.p?`(${xp(M.p)})`:'@x'}²＝0 と同じです。`],al?L.length>1?3:4:M.fd.length?C?2:1:0)};
const chg=k=>v=>{if(M[k]===(v||0))return;M[k]=v||0;M.fd=[];see()};inp('njbf',chg('p'),g.live('p'));inp('njbg',chg('q'),g.live('q'));
dragOn('njb1','njbh',p=>{const v=clamp((p.x-310)/S,-6,6);g.hold('x',v);M.x=Math.round(v)||0;see()},null,()=>g.free('x'));
animate($('njb1'),step);
parts.zeroprod={get:()=>({one:M.p,two:M.q,num:M.x,got:[...M.fd]}),start:d=>{if(d){M.p=d.one;M.q=d.two;M.x=d.num;M.fd=[...d.got]}g.clear();M.key='';setv('njbf',M.p,1);setv('njbg',M.q,1);step(0)}};
}

/* ---- 2. x でわると？ ---- */
{
// 横がどちらも x の、正方形（縦 x）と長方形（縦 k）。x²＝kx
const M={k:5,x:2,fd:[],key:''},g=glide(),U=32,x1=62,x2=354,b=304;$('nja1').innerHTML='<g></g>'+hit('njah');
const see=()=>{if((M.x===0||M.x===M.k)&&!M.fd.includes(M.x))M.fd=[...M.fd,M.x]};
const step=dt=>{const key=[g.step({x:M.x,k:M.k},dt),M.x,M.k,M.fd,FV].join();if(key===M.key)return;M.key=key;const{x:z,k:h}=g.V,n=M.k,w=z*U,hh=h*U,ok=!M.x||M.x===n,al=M.fd.length>1,hx=x1+w,hy=b+34,kx=n>1?n+'@x':'@x';let o=card();
 o+=tx(310,46,`@x² ＝ ${kx}`,INK,34)+rc(x1,b-w,w,w,'#e6d8f7',sk(VI,4))+rc(x2,b-hh,w,hh,'#ffe2cc',sk(OR,4))+ln(x1-16,b,x1+7*U+16,b,INK,3)+ln(x2-16,b,x2+7*U+8,b,INK,3)+ln(x1,b-hh,x2+w,b-hh,GY,2.5,ds);
 if(z>1.6)o+=tx(x1+w/2,b-w/2+9,'@x²',VI,28)+(hh>38?tx(x2+w/2,b-hh/2+9,kx,LT,28):'');
 o+=brv(b-hh,b,x2-8,OR)+tx(x2-34,b-hh/2+8,n,LT,24)+(z>.6?brv(b-w,b,x1-8,VI):'')+tx(26,b-w/2+8,M.x,VI,24)+(M.x?tx(x2+w/2,b+34,M.x,INK,22):tx(x2+20,b+34,'横 0',GR,22,'start'))+knob(hx,hy,ok?GR:INK)+panel(120,378,380,62)+tx(310,420,`${co(1,M.x*M.x)} ${ok?'＝':M.x<n?'＜':'＞'} ${co(2,n*M.x)}`,ok?GR:INK,34);
 $('nja1').firstChild.innerHTML=o;at('njah',hx,hy);$('njaxo').textContent=M.x;$('njako').textContent=n;setv('njax',M.x);setv('njak',n);
 put('njap',H(`紫の正方形とオレンジの長方形は、横の長さがどちらも @x です。面積が等しくなる @x は、いくつある？ 全部さがそう。`));
 const a=v=>M.fd.includes(v)?v:'？';put('njaeq',row2(`@x²−${kx} ＝ 0`,al)+row2(`@x(@x−${n}) ＝ 0`,al)+row(`@x ＝ ${co(4,a(0)+'、'+a(n))}`));
 stk('njasay',[`まず、縦の長さが ${n} にそろう所をさがそう。面積が等しくなるのは、そこだけかな？`,`縦がそろって、面積も等しくなりました。でも、等しくなる所は<b>もう1つ</b>あります。`,`横の長さが 0 なら、どちらの面積も <b>0</b> で等しくなります。もう1つもさがそう。`,`両辺を @x でわると「縦がそろう」@x＝${n} だけになり、<b>@x＝0 が消えて</b>しまいます。@x は 0 かもしれないので、@x でわってはいけません。<b>右辺を 0 にして、因数分解</b>します。`],al?3:M.fd.includes(n)?1:M.fd.length?2:0)};
inp('njax',v=>{M.x=v;see()},g.live('x'));inp('njak',v=>{if(v===M.k)return;M.k=v;M.fd=[];see()},g.live('k'));
dragOn('nja1','njah',p=>{const v=clamp((p.x-x1)/U,0,7);g.hold('x',v);M.x=Math.round(v);setv('njax',v,1);see()},null,()=>{g.free('x');setv('njax',M.x,1)});
animate($('nja1'),step);
parts.divx={get:()=>({tall:M.k,num:M.x,got:[...M.fd]}),start:d=>{if(d){M.k=d.tall;M.x=d.num;M.fd=[...d.got]}g.clear();M.key='';setv('njax',M.x,1);setv('njak',M.k,1);step(0)}};
}

/* ---- 3. (x＋m)²＝n ---- */
{
const M={m:1,n:5,key:''},g=glide(),S=34,Y=276,X=v=>310+v*S;$('njc1').innerHTML='<g></g>'+hit('njch',30)+hit('njck',30);
const step=dt=>{const k=[g.step({c:-M.m,r:Math.sqrt(M.n)},dt),M.m,M.n,FV].join();if(k===M.key)return;M.key=k;const{c,r}=g.V,w=r*S,cx=X(c),m=M.m,n=M.n,R=rs(n),it=root(n)[1]===1;let o=card();
 if(n)for(const d of[-1,1])o+=rc(d<0?cx-w:cx,Y-w,w,w,'#cfe1fa',sk(NC,4),2)+(w>58?tx(cx+d*w/2,Y-w/2+(w>90?9:7),w>90?`面積 ${n}`:n,NC,w>90?21:20):w>30?tx(cx+d*w/2,Y-w/2+7,n,NC,18):'')+(d<0||w>75?tx(cx+d*Math.max(w/2,34)-(d>0?6:0),Y-w-14,R,PC,26):'')+arr(cx,cx+d*w,Y,PC,6);
 o+=ln(X(-8)-12,Y,X(8)+12,Y,INK,2.5);for(let i=-8;i<=8;i++)o+=ln(X(i),Y-(i?5:9),X(i),Y+(i?5:9),INK,2.5)+(i%2?'':tx(X(i),Y+28,mn(i),SB,16));
 if(n)for(const d of[-1,1])o+=arr(cx,cx+d*w,Y,PC,6);
 o+=ln(cx,76,cx,Y+46,VI,3.5,'stroke-dasharray="9 7"')+tx(clamp(cx,90,530),60,`真ん中 ${mn(-m)}`,VI,23)+`<circle cx="${f1(cx)}" cy="${Y}" r="6" fill="${VI}"/>`;
 if(n)for(const d of[-1,1])o+=flag(cx+d*w,Y,it?mn(-m+d*+R):`${m?mn(-m):''}${d<0?'−':m?'＋':''}${R}`,136,25);else o+=flag(cx,Y,mn(-m),136,25);
 const kx=cx+w+15,ky=Y-w-15;o+=knob(cx,Y+62,VI)+knob(kx,ky,NC,-45);
 $('njc1').firstChild.innerHTML=o;at('njch',cx,Y+62);at('njck',kx,ky);$('njcmo').textContent=sg(m);$('njcno').textContent=n;setv('njcm',m);setv('njcn',n);
 const L=m?`@x${sg(m)}`:'@x',ps=(n?'±':'')+(n?`√{${n}}`:'0');
 put('njceq',row(`${m?`(${L})`:L}² ＝ ${co(3,n)}`)+row(`${L} ＝ ${co(5,n?(it?'±'+R:`±${R}`):'0')}`)+row(`@x ＝ ${n?(m?co(1,mn(-m)):'')+co(4,'±'+R):co(4,mn(-m))}`)+row(it?`@x ＝ ${co(4,`${mn(-m+ +R)}、${mn(-m-R)}`)}`:`<small>（約${mn(+(Math.sqrt(n)-m).toFixed(1))}、約${mn(+(-Math.sqrt(n)-m).toFixed(1))}）</small>`,n>0&&(m!==0||!it)));
 stk('njcsay',[`${L} をひとまとまりに見ると、「2乗して${n}になる数」なので ±${R}。解は、<b>真ん中の ${mn(-m)}</b> から右と左へ <b>${R}</b> ずつ離れた2か所です。`,`正方形の1辺が整数の ${R} なので、解も<b>整数</b>になります。真ん中から ${R} ずつ離れた、${mn(-m-R)} と ${mn(-m+ +R)} です。`,`右辺が 0 だと、幅も 0。右と左の解が<b>1つに重なります</b>。`],!n?2:it?1:0)};
inp('njcm',v=>M.m=v||0,v=>v===null?g.free('c'):g.hold('c',-v));inp('njcn',v=>M.n=v,v=>v===null?g.free('r'):g.hold('r',Math.sqrt(v)));
dragOn('njc1','njch',p=>{const v=clamp((p.x-310)/S,-4,4);g.hold('c',v);M.m=-Math.round(v)||0;setv('njcm',-v,1)},null,()=>{g.free('c');setv('njcm',M.m,1)});
dragOn('njc1','njck',p=>{const v=clamp(((p.x-X(g.V.c))+(Y-p.y)-30)/2/S,0,4);g.hold('r',v);M.n=Math.round(v*v);setv('njcn',v*v,1)},null,()=>{g.free('r');setv('njcn',M.n,1)});
animate($('njc1'),step);
parts.midroot={get:()=>({mid:M.m,area:M.n}),start:d=>{if(d){M.m=d.mid;M.n=d.area}g.clear();M.key='';setv('njcm',M.m,1);setv('njcn',M.n,1);step(0)}};
}

/* ---- 4. 正方形を作る ---- */
{
// k：下へ移した棒の数　s：0＝角があいている、1＝角をうめた、2＝解まで求めた
const Q=[[6,7],[4,3],[8,9],[2,4]],M={q:0,k:0,s:0,f:0,key:''},g=glide(),X0=96,Y0=62,XX=176,U=22,max=()=>{$('njdk').max=Q[M.q][0]};
$('njd1').innerHTML='<g></g>'+hit('njdh');pick('njdb',Q.map(([p,q])=>`@x²＋${p}@x＝${q}`),i=>{M.q=i;M.k=M.s=M.f=0;g.clear();max();setv('njdk',0,1)});
const step=dt=>{M.f=to1(M.f,+(M.s>0),dt,1.6);const k=[g.step({k:M.k},dt),M.q,M.k,M.s,M.f,FV].join();if(k===M.key)return;M.key=k;const[p,q]=Q[M.q],h=p/2,v=g.V.k,r=(p-v)*U,b=v*U,x1=X0+XX,y1=Y0+XX,eq=M.k===h&&Math.abs(v-h)<.02,n=M.k;let o=card();
 o+=rc(x1,Y0,r,XX,'#ffe2cc',sk(OR))+rep(Math.ceil(r/U-.02)-1,i=>ln(x1+(i+1)*U,Y0,x1+(i+1)*U,y1,OR,2)).join('')+rc(X0,y1,XX,b,'#ffe2cc',sk(OR))+rep(Math.ceil(b/U-.02)-1,i=>ln(X0,y1+(i+1)*U,x1,y1+(i+1)*U,OR,2)).join('')+rc(X0,Y0,XX,XX,'#e6d8f7',sk(VI,4))+tx(X0+XX/2,Y0+XX/2+12,'@x²',VI,38);
 if(p-n)o+=tx(x1+r/2,Y0+XX/2+8,`${p-n>1?p-n:''}@x`,LT,25);if(n)o+=tx(X0+XX/2,y1+b/2+8,`${n>1?n:''}@x`,LT,25);
 if(r>2&&b>2){if(M.f<1)o+=rc(x1,y1,r,b,'#fff',`stroke="${eq?PC:GY}" stroke-width="3" stroke-dasharray="7 6"`)+(M.f?'':tx(x1+r/2,y1+b/2+(b<40?6:8),eq?'？':'',PC,b<40?18:26));
  if(M.f)o+=rep(h*h,i=>{const t=sm(clamp(M.f*2-i/(h*h),0,1));return rc(x1+(i%h)*U+1,y1+Math.floor(i/h)*U+1+(1-t)*60,U-2,U-2,'#cdebd8',`stroke="${GR}" stroke-width="2" opacity="${t.toFixed(2)}"`)}).join('')+(M.f===1?tx(x1+r/2,y1+b/2+(b<40?6:9),h*h,GR,b<40?18:28):'')}
 if(M.f===1)o+=`<rect x="${X0}" y="${Y0}" width="${f1(XX+r)}" height="${f1(XX+b)}" fill="none" stroke="${GR}" stroke-width="6"/>`;
 const lb=j=>j?`@x＋${j}`:'@x',c=eq?GR:INK;o+=brk(X0,x1+r,Y0-10,-1,c)+tx((X0+x1+r)/2,Y0-28,lb(p-n),c,25)+brv(Y0,y1+b,X0-10,c)+tx(44,(Y0+y1+b)/2+8,lb(n),c,23);
 o+=panel(478,62,126,150)+tx(541,92,'縦と横',SB,17)+tx(541,130,eq?'等しい':'ちがう',eq?GR:PC,25)+tx(541,162,M.s?'正方形':eq?'角があいている':'',M.s?GR:PC,M.s?25:15)+(M.s?tx(541,197,`面積 ${q+h*h}`,NC,20):eq?tx(541,192,`角は ${h}×${h}`,PC,19):'');
 const ky=y1+b+(b>150?14:24);o+=M.s?'':knob(X0+XX/2,ky,LT,90);
 $('njd1').firstChild.innerHTML=o;at('njdh',M.s?-99:X0+XX/2,ky);$('njdko').textContent=`${n}本`;setv('njdk',n);$('njdk').disabled=M.s>0;sel('njdb',M.q);
 $('njdgo').textContent=['空いた角をうめる','解を求める','はじめから'][M.s];$('njdgo').disabled=!M.s&&!eq;
 const N=q+h*h,R=rs(N),I=root(N)[1]===1;put('njdeq',row(`@x²＋${p}@x ＝ ${q}`)+row2(`@x²＋${p}@x${co(4,`＋${h*h}`)} ＝ ${q}${co(4,`＋${h*h}`)}`,M.s>0)+row2(`(@x＋${h})² ＝ ${N}`,M.s>0)+row2(`@x＋${h} ＝ ±${R}`,M.s>1)+row2(`@x ＝ ${co(4,I?`${mn(R-h)}、${mn(-R-h)}`:`−${h}±${R}`)}`,M.s>1));
 stk('njdsay',[`はじめは、正方形 @x² の右に、幅が 1 の棒が ${p}本ついています。縦と横が<b>同じ長さ</b>になるように、棒を下へ移そう。`,`棒を<b>半分ずつ</b>（${h}本と${h}本）に分けると、縦と横がそろいました。右下の角だけ、${h}×${h} の分が足りません。`,`角に ${h}²＝${h*h} をたすと、1辺が @x＋${h} の正方形になりました。左辺にたしたので、<b>右辺にも ${h*h} をたします</b>。`,`(@x＋${h})²＝${N} の形になれば、平方根を使って解けます。図の @x は長さなので正の数ですが、式では負の解も出てきます。@x の係数が負でも奇数でも、たすのは<b>半分の2乗</b>です。`],M.s===2?3:M.s?2:eq?1:0)};
$('njdgo').onclick=()=>{if(M.s===2){M.s=M.k=0;setv('njdk',0,1)}else M.s++};flex('njdk',()=>[0,Q[M.q][0]],v=>M.k=v,g.live('k'));
dragOn('njd1','njdh',p=>{if(M.s)return;const v=clamp((p.y-24-Y0-XX)/U,0,Q[M.q][0]);g.hold('k',v);M.k=Math.round(v);setv('njdk',v,1)},null,()=>{g.free('k');setv('njdk',M.k,1)});
animate($('njd1'),step);
parts.makesq={get:()=>({eq:M.q,down:M.k,stage:M.s}),start:d=>{if(d){M.q=d.eq;M.k=d.down;M.s=d.stage}M.f=+(M.s>0);g.clear();max();M.key='';setv('njdk',M.k,1);step(0)}};
}

/* ---- 5. 道はば ---- */
{
// [縦, 横, 目標の畑の面積, 合う解, 合わない解, 1m の長さ]
const Q=[[10,14,96,2,22,29],[12,18,135,3,27,25],[15,20,150,5,30,20]],M={q:0,x:4,on:false,s:false,t:0,key:''},g=glide(),Y0=62;
$('njf1').innerHTML='<g></g>'+hit('njfh');pick('njfb',Q.map(q=>`${q[0]}×${q[1]}m`),i=>{M.q=i;M.s=false;M.x=1;g.clear();setv('njfx',1,1)});
const step=dt=>{M.t=to1(M.t,+M.on,dt,1.3);const k=[g.step({x:M.x},dt),M.q,M.x,M.on,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;const[h,w,T,A,B,S]=Q[M.q],x=g.V.x,q=sm(M.t),X0=316-w*S/2,ar=(h-M.x)*(w-M.x),ok=ar===T,vx=mix((w-x)*.42,w-x,q),hy=mix((h-x)*.45,h-x,q),PX=v=>X0+v*S,PY=v=>Y0+v*S;let o=card();
 o+=rc(X0,Y0,w*S,h*S,'#e6cfa6','',2);
 // 畑（うねの線つき）
 const fld=(a,b,c,d)=>{const W=(c-a)*S,L=(d-b)*S;if(W<1||L<1)return'';let s=rc(PX(a),PY(b),W,L,'#a9d68a',sk('#4f8f3a',2.5),2);for(let y=9;y<L-4;y+=13)s+=ln(PX(a)+6,PY(b)+y,PX(c)-6,PY(b)+y,'#7fb562',W>16?3:0);return s};
 o+=fld(0,0,vx,hy)+fld(vx+x,0,w,hy)+fld(0,hy+x,vx,h)+fld(vx+x,hy+x,w,h)+`<rect x="${f1(X0)}" y="${Y0}" width="${w*S}" height="${h*S}" fill="none" stroke="${INK}" stroke-width="4"/>`;
 o+=tx(310,30,`畑の面積　${M.t===1?`${nu(h-M.x)}×${nu(w-M.x)} ＝ `:''}${co(ok?4:2,nu(ar)+'㎡')}`,INK,23);
 o+=brv(Y0,PY(h),X0-10)+tx(X0-40,PY(h/2)+8,h+'m',SB,20)+brk(X0,PX(w),PY(h)+10,1)+tx(PX(w/2),PY(h)+44,w+'m',SB,20);
 if(M.t===1&&x>.2){const c=ok?GR:PC;if(h-x>1.5)o+=tx(PX((w-x)/2),PY((h-x)/2)-6,`縦 ${h}−@x`,c,24)+tx(PX((w-x)/2),PY((h-x)/2)+26,`横 ${w}−@x`,c,24)}
 if(x*S>24)o+=tx(PX(vx+x/2),PY(hy+x/2)+8,'@x',LT,25);
 const kx=PX(M.on?vx:vx+x),ky=PY(h)-2;o+=ok&&M.t===1?pill(PX((w-x)/2),PY(h-x)-16>PY((h-x)/2)+60?PY(h-x)-18:PY((h-x)/2)+62,`ちょうど ${T}㎡`):'';o+=knob(kx,ky,LT);
 $('njf1').firstChild.innerHTML=o;at('njfh',kx,ky);$('njfxo').textContent=nu(M.x)+'m';setv('njfx',M.x);sel('njfb',M.q);$('njfgo').textContent=M.on?'道をもとの場所に戻す':'道を端に寄せる';show2('njfs',M.s);
 put('njfp',H(`同じ幅の道を、縦と横に1本ずつ作ります。残りの畑を <b>${T}㎡</b> にするには、道はばを何mにすればいい？`));
 put('njfeq',row(M.on||M.s?`(${h}−@x)(${w}−@x) ＝ ${T}`:`<small>畑の縦 × 畑の横</small> ＝ ${T}`)+(M.s?row(`@x²−${h+w}@x＋${h*w-T} ＝ 0`)+row(`(@x−${A})(@x−${B}) ＝ 0`)+row(`@x ＝ ${co(4,A)}、${bad(B)}`):''));
 stk('njfsay',['道をどこに作っても、畑の面積は同じです。<b>端に寄せる</b>と、4つに分かれた畑が1つにまとまります。',`畑が1つの長方形になったので、面積は<b>1つの式</b>で表せます。ちょうど ${T}㎡ になる道はばをさがそう。`,`道はばが ${A}m のとき、ちょうど <b>${T}㎡</b> です。`,`方程式の解は ${A} と ${B} の2つ。でも、縦 ${h}m の土地に、幅 ${B}m の道は作れません。0＜@x＜${h} に合う <b>${A}m だけが答え</b>です。`],M.s?3:!M.on?0:ok?2:1)};
$('njfgo').onclick=()=>M.on=!M.on;$('njfs').onclick=()=>M.s=!M.s;inp('njfx',v=>M.x=v,g.live('x'));
dragOn('njf1','njfh',p=>{const[,w,,,,S]=Q[M.q],e=(p.x-316)/S+w/2,v=clamp(M.on?w-e:(e-.42*w)/.58,0,8);g.hold('x',v);M.x=Math.round(v*2)/2;setv('njfx',v,1)},null,()=>{g.free('x');setv('njfx',M.x,1)});
animate($('njf1'),step);
parts.crossroad={get:()=>({land:M.q,road:M.x,edge:M.on,solve:M.s}),start:d=>{if(d){M.q=d.land;M.x=d.road;M.on=d.edge;M.s=d.solve}M.t=+M.on;g.clear();M.key='';setv('njfx',M.x,1);step(0)}};
}

/* ---- 6. 箱を作る ---- */
{
// n：紙の形　w(x)：横　c：切り取る長さ　T：容積　r：x の範囲　e：式の変形　A・B：合う解・合わない解
const Q=[{n:'横が4cm長い',w:x=>x+4,ws:'@x＋4',ps:'縦より 4cm 長い紙',c:3,T:96,r:[7,14],a:['@x−6','@x−2'],e:['(@x−6)(@x−2) ＝ 32','@x²−8@x−20 ＝ 0'],A:10,B:-2,inv:w=>w-4},{n:'正方形',w:x=>x,ws:'@x',ps:'縦と同じ長さの紙',c:2,T:98,r:[5,14],a:['@x−4','@x−4'],e:['(@x−4)² ＝ 49','@x−4 ＝ ±7'],A:11,B:-3,inv:w=>w},{n:'横が2倍',w:x=>2*x,ws:'2@x',ps:'縦の 2倍の長さの紙',c:2,T:96,r:[5,10],a:['@x−4','2@x−4'],e:['(@x−4)(2@x−4) ＝ 48','@x²−6@x−16 ＝ 0'],A:8,B:-2,inv:w=>w/2}];
const M={q:0,x:8,f:0,s:false,key:''},g=glide(),S=21,CX=318,CY=238,rng=()=>{$('njgx').min=Q[M.q].r[0];$('njgx').max=Q[M.q].r[1]};$('njg1').innerHTML='<g></g>'+hit('njgh');
pick('njgb',Q.map(q=>q.n),i=>{M.q=i;M.s=false;M.f=0;M.x=Q[i].r[0]+1;g.clear();rng();setv('njgx',M.x,1);setv('njgf',0,1)});
const step=dt=>{const k=[g.step({x:M.x,f:M.f},dt),M.q,M.x,M.s,FV].join();if(k===M.key)return;M.key=k;const Z=Q[M.q],x=g.V.x,th=g.V.f*Math.PI/180,t=sm(g.V.f/90),W=Z.w(x),c=Z.c,iw=W-2*c,ih=x-2*c,X=M.x,V=c*(X-2*c)*(Z.w(X)-2*c),ok=V===Z.T;let o=card();
 // 上から見た図（t＝0）から、ななめ上から見た図（t＝1）へ
 const pi=t*1.0,ya=t*.42,zm=1+.38*t,cy=CY+t*34,P=([a,b,z])=>{const u=a*Math.cos(ya)-b*Math.sin(ya),v=a*Math.sin(ya)+b*Math.cos(ya);return[CX+u*S*zm,cy+(v*Math.cos(pi)-z*Math.sin(pi))*S*zm]};
 const hw=iw/2,hh=ih/2,d=c*Math.cos(th),z=c*Math.sin(th),F={back:[[-hw,-hh,0],[hw,-hh,0],[hw,-hh-d,z],[-hw,-hh-d,z]],left:[[-hw,-hh,0],[-hw,hh,0],[-hw-d,hh,z],[-hw-d,-hh,z]],right:[[hw,-hh,0],[hw,hh,0],[hw+d,hh,z],[hw+d,-hh,z]],front:[[-hw,hh,0],[hw,hh,0],[hw,hh+d,z],[-hw,hh+d,z]]};
 const sh={back:'#f3d9a8',left:'#ecca8e',right:'#e6c080',front:'#f0d29b'},face=(p,f,e='')=>pg(p.map(P),f,sk('#9a6b2c',3)+e);
 // 切り取る四すみ
 if(t<.35){const op=1-t/.35;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const m=t*8,x0=a*hw+a*m,y0=b*hh+b*m,q=[[x0,y0,0],[x0+a*c,y0,0],[x0+a*c,y0+b*c,0],[x0,y0+b*c,0]];o+=`<g opacity="${op.toFixed(2)}">`+pg(q.map(P),'#fff',`stroke="${PC}" stroke-width="3" stroke-dasharray="7 5"`)+'</g>'}}
 o+=face([[-hw,-hh,0],[hw,-hh,0],[hw,hh,0],[-hw,hh,0]],'#f9e7c4')+face(F.back,sh.back)+face(F.left,sh.left);o+=t>.5?face(F.right,sh.right,' fill-opacity=".8"')+face(F.front,sh.front,' fill-opacity=".8"'):face(F.right,sh.right)+face(F.front,sh.front);
 o+=tx(310,32,`容積　${c}×${nu(X-2*c)}×${nu(Z.w(X)-2*c)} ＝ ${co(ok?4:2,V+'cm³')}`,INK,23);
 if(t<.02){const l=CX-W/2*S,r=CX+W/2*S,u=CY-x/2*S,b=CY+x/2*S;o+=brv(u,b,l-8,INK)+tx(l-34,CY+8,'@x',LT,26)+brk(l,r,b+8,1,INK)+tx(CX,b+44,Z.ws,LT,25);
  const ax=CX-hw*S,ay=CY-hh*S;o+=ln(ax+4,ay,ax+iw*S-4,ay,VI,7)+ln(ax,ay+4,ax,ay+ih*S-4,VI,7)+tx(CX,ay-10,Z.a[1],VI,19)+tx(ax-6,CY+7,Z.a[0],VI,17,'end');o+=tx(l+c*S/2,u+c*S/2+7,c,PC,19)+tx(r-c*S/2,u+c*S/2+7,c,PC,19);o+=knob(r+22,CY,LT);at('njgh',r+22,CY)}
 else at('njgh',-99,-99);
 if(t>.98){const a=P([hw,0,0]),b=P([0,hh,c]),e=P([-hw,hh,c/2]);o+=tx(a[0]+18,a[1]+16,Z.a[0],VI,22,'start')+tx(b[0],P([0,hh,0])[1]+34,Z.a[1],VI,22)+tx(e[0]-12,e[1]+8,`${c}cm`,PC,22,'end')}
 if(ok)o+=pill(310,76,`ちょうど ${Z.T}cm³`,GR,19);
 $('njg1').firstChild.innerHTML=o;$('njgxo').textContent=X+'cm';$('njgfo').textContent=M.f?M.f===90?'箱':'':'紙';setv('njgx',X);setv('njgf',M.f);sel('njgb',M.q);show2('njgs',M.s);
 put('njgp',H(`横が、${Z.ps}です。四すみから1辺 ${c}cm の正方形を切り取って折り、容積 <b>${Z.T}cm³</b> の箱を作るには、紙の縦を何cmにすればいい？`));
 put('njgeq',row(`${c}${Z.a[0]===Z.a[1]?`(${Z.a[0]})²`:`(${Z.a[0]})(${Z.a[1]})`} ＝ ${Z.T}`)+(M.s?row(Z.e[0])+row(Z.e[1])+row(`@x ＝ ${co(4,Z.A)}、${bad(mn(Z.B))}`):''));
 stk('njgsay',[`左右から ${c}cm ずつ、合わせて <b>${2*c}cm 短く</b>なります。「折る」のバーを右へ動かすと、箱になります。`,`箱の<b>高さは、切り取った長さと同じ ${c}cm</b> です。底の縦は ${Z.a[0]}、横は ${Z.a[1]}。紙の大きさを変えて、容積を ${Z.T}cm³ に合わせよう。`,`紙の縦が ${Z.A}cm のとき、容積がちょうど <b>${Z.T}cm³</b> になりました。`,`方程式の解は ${Z.A} と ${mn(Z.B)}。でも、切り取って箱にするには、縦が ${2*c}cm より長くないといけません。@x＞${2*c} に合う <b>${Z.A}cm だけが答え</b>です。`],M.s?3:ok?2:M.f>45?1:0)};
const setX=v=>{const r=Q[M.q].r;M.x=clamp(Math.round(v),...r)};$('njgs').onclick=()=>M.s=!M.s;flex('njgx',()=>Q[M.q].r,v=>M.x=v,g.live('x'));inp('njgf',v=>M.f=v);dragOn('njg1','njgh',p=>{const z=Q[M.q],v=clamp(z.inv((p.x-22-CX)*2/S),...z.r);g.hold('x',v);setX(v);setv('njgx',v,1)},null,()=>{g.free('x');setv('njgx',M.x,1)});
animate($('njg1'),step);
parts.foldbox={get:()=>({kind:M.q,len:M.x,fold:M.f,solve:M.s}),start:d=>{if(d){M.q=d.kind;M.x=d.len;M.f=d.fold;M.s=d.solve}rng();g.clear();M.key='';setv('njgx',M.x,1);setv('njgf',M.f,1);step(0)}};
}

/* ---- 7. 石の三角形 ---- */
{
// [石の数, 段の数（0＝ちょうどにならない）]　t：さかさにした石の回りぐあい（0〜1）
const Q=[[45,9],[28,7],[66,11],[40,0]],M={q:0,x:4,on:false,s:false,t:0,key:''},g=glide(),S=26,X0=92,Y0=74;$('nje1').innerHTML='<g></g>'+hit('njeh');
pick('njeb',Q.map(q=>q[0]+'個'),i=>{M.q=i;M.s=false});
const stone=(x,y,w)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="11.6" fill="${w?'#fff':'#2b2f36'}" stroke="${w?'#7d8c95':'#15181c'}" stroke-width="2"/><circle cx="${f1(x-3.6)}" cy="${f1(y-4)}" r="2.6" fill="${w?'#dfe7eb':'#7b838d'}"/>`;
const step=dt=>{M.t=to1(M.t,+M.on,dt,.9);const k=[g.step({x:M.x},dt),M.x,M.q,M.on,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;const[T,A]=Q[M.q],n=M.x,N=n*(n+1)/2,ok=N===T,t=sm(M.t),an=Math.PI*t,cx=X0+(n+1)*S/2,cy=Y0+n*S/2,fin=M.t===1;let o=card();
 if(fin)o+=rc(X0-3,Y0-3,(n+1)*S+6,n*S+6,'#e3eef4',sk(ok?GR:NC,3),8);
 for(let r=0;r<n;r++)for(let c=0;c<=r;c++)o+=stone(X0+(c+.5)*S,Y0+(r+.5)*S,0);
 // さかさの石は、長方形の真ん中を中心に180°回すと、ちょうどすき間に入る
 if(M.t>0)for(let r=0;r<n;r++)for(let c=0;c<=r;c++){const x=X0+(c+.5)*S-cx,y=Y0+(r+.5)*S-cy;o+=stone(cx+x*Math.cos(an)-y*Math.sin(an),cy+x*Math.sin(an)+y*Math.cos(an),1)}
 const e=Y0+n*S;o+=brv(Y0,e,X0-10,LT)+tx(X0-46,(Y0+e)/2+8,fin?'@x':n+'段',LT,fin?27:20);if(fin)o+=brk(X0,X0+(n+1)*S,Y0-9,-1,LT)+tx(cx,Y0-26,'@x＋1',LT,25);
 o+=panel(456,62,148,166)+tx(530,94,'黒い石の数',SB,17)+tx(530,138,N+'個',ok?GR:LT,34)+tx(530,172,`めざす ${T}個`,GR,18)+(ok?tx(530,210,'ちょうど！',GR,22):N>T?tx(530,210,`${N-T}個 多い`,PC,19):tx(530,210,`あと ${T-N}個`,SB,19));
 if(fin)o+=panel(456,244,148,92)+tx(530,274,'長方形の半分',SB,17)+tx(530,316,`[1/2]×${n}×${n+1}`,INK,23);
 const ky=Y0+g.V.x*S+22;o+=knob(X0+S/2,ky,LT,90);$('nje1').firstChild.innerHTML=o;at('njeh',X0+S/2,ky);$('njexo').textContent=n+'段';setv('njex',n);sel('njeb',M.q);$('njego').textContent=M.on?'黒い石だけに戻す':'同じ三角形を、さかさにして合わせる';show2('njes',M.s);
 put('njep',H(`1段目に1個、2段目に2個、…と石を並べます。石を <b>${T}個</b> 使うとき、${A?'何段できる？':'ちょうどの段数で終わる？'}`));
 put('njeeq',row(M.on||M.s?`[1/2]@x(@x＋1) ＝ ${T}`:`<small>黒い石の数</small> ＝ ${T}`)+(M.s?row(`@x²＋@x−${2*T} ＝ 0`)+(A?row(`(@x−${A})(@x＋${A+1}) ＝ 0`)+row(`@x ＝ ${co(4,A)}、${bad(mn(-A-1))}`):row(`@x ＝ [−1±√{${8*T+1}}/2]`)+row(`<small>（約8.5、約−9.5）</small>`)):''));
 stk('njesay',['段を増やしながら1個ずつ数えるのは大変です。同じ三角形を<b>さかさにして合わせて</b>みよう。','縦に @x 個、横に @x＋1 個の<b>長方形</b>になりました。黒い石は、その<b>ちょうど半分</b>です。',A?`${A}段で、ちょうど <b>${T}個</b> になりました。`:'8段だと36個、9段だと45個。40個は、その<b>間</b>になってしまいます。',A?`方程式の解は ${A} と ${mn(-A-1)}。段の数は<b>自然数</b>なので、<b>${A}段だけが答え</b>です。`:'方程式の解は、どちらも<b>自然数ではありません</b>。だから、40個でちょうど終わる並べ方は<b>ない</b>と分かります。'],M.s?3:ok||!A&&(n===8||n===9)?2:M.on?1:0)};
$('njego').onclick=()=>M.on=!M.on;$('njes').onclick=()=>M.s=!M.s;inp('njex',v=>M.x=v,g.live('x'));
dragOn('nje1','njeh',p=>{const v=clamp((p.y-22-Y0)/S,1,12);g.hold('x',v);M.x=Math.round(v);setv('njex',v,1)},null,()=>{g.free('x');setv('njex',M.x,1)});
animate($('nje1'),step);
parts.stones={get:()=>({aim:M.q,rows:M.x,flip:M.on,solve:M.s}),start:d=>{if(d){M.q=d.aim;M.x=d.rows;M.on=d.flip;M.s=d.solve}M.t=+M.on;g.clear();M.key='';setv('njex',M.x,1);step(0)}};
}

/* ---- 8. 直線上の点 ---- */
{
// 直線 y＝ax＋b　T：長方形の面積　L：解（小さい順）　r：P を動かせる範囲
const Q=[{a:1,b:4,T:12,L:[-6,2],r:[-7,5],e:['@x²＋4@x−12 ＝ 0','(@x−2)(@x＋6) ＝ 0']},{a:1,b:2,T:15,L:[-5,3],r:[-6,7],e:['@x²＋2@x−15 ＝ 0','(@x−3)(@x＋5) ＝ 0']},{a:-1,b:8,T:12,L:[2,6],r:[0,8],e:['@x²−8@x＋12 ＝ 0','(@x−2)(@x−6) ＝ 0']}],M={q:0,x:1,fd:[],s:false,key:''},g=glide(),S=30,OX=286,OY=310,X=v=>OX+v*S,Y=v=>OY-v*S,yt=q=>q.a>0?`@x＋${q.b}`:`−@x＋${q.b}`,rng=()=>{[$('njjx').min,$('njjx').max]=Q[M.q].r};
$('njj1').innerHTML='<g></g>'+hit('njjh');pick('njjb',Q.map(q=>'@y＝'+yt(q)),i=>{M.q=i;M.x=1;M.fd=[];M.s=false;g.clear();rng();setv('njjx',1,1)});
const see=()=>{if(Q[M.q].L.includes(M.x)&&!M.fd.includes(M.x))M.fd=[...M.fd,M.x]};
const step=dt=>{const k=[g.step({x:M.x},dt),M.q,M.x,M.fd,M.s,FV].join();if(k===M.key)return;M.key=k;const Z=Q[M.q],f=v=>Z.a*v+Z.b,x=g.V.x,y=f(x),n=M.x,m=f(n),A=Math.abs(n*m),hitT=Z.L.includes(n),okx=n>0&&m>0,neg=Z.L[0]<0,al=M.fd.length>1,c=hitT?okx?GR:PC:OR,fl=hitT?okx?'#bfe5cb':'#fbd9dd':'#ffe2cc';let o=card();
 for(let i=-8;i<=9;i++)o+=ln(X(i),Y(-4)-6,X(i),Y(9)-6,'#d9e6ec',1.5);for(let i=-4;i<=9;i++)o+=ln(X(-8)-6,Y(i),X(9)+6,Y(i),'#d9e6ec',1.5);
 o+=rc(Math.min(OX,X(x)),Math.min(OY,Y(y)),Math.abs(x)*S,Math.abs(y)*S,fl,sk(c,3.5),0);
 o+=ln(X(-8)-10,OY,X(9)+16,OY,INK,3)+`<path d="M${X(9)+28} ${OY}l-14 -7v14Z" fill="${INK}"/>`+ln(OX,Y(-4),OX,28,INK,3)+`<path d="M${OX} 16l-7 14h14Z" fill="${INK}"/>`+tx(X(9)+26,OY+28,'@x',INK,22)+tx(OX+20,28,'@y',INK,22)+tx(OX-13,OY+22,'O',INK,18);
 for(const i of[-6,-4,-2,2,4,6,8])o+=ln(X(i),OY-5,X(i),OY+5,INK,2.5)+(i<9&&i>-5||i===-6?tx(X(i),OY+22,mn(i),SB,15):'')+(i>-5&&i!==-6?ln(OX-5,Y(i),OX+5,Y(i),INK,2.5):'');
 const yy=v=>clamp(v,-4,9.2),xa=(yy(f(-8.3))-Z.b)/Z.a,xb=(yy(f(9.3))-Z.b)/Z.a;o+=ln(X(xa),Y(f(xa)),X(xb),Y(f(xb)),NC,4.5)+tx(Z.a>0?X(xb)+(Z.b>2?22:16):566,Z.a>0?Y(8)+2:Y(-2.7),`@y＝${yt(Z)}`,NC,21,Z.a>0?'start':'end');
 for(const v of M.fd)o+=`<circle cx="${X(v)}" cy="${Y(f(v))}" r="8" fill="${v>0?GR:PC}"/>`;
 // 横と縦の長さ。x 座標が正のときは文字の式、負のときは数で書く
 if(okx)o+=brk(OX,X(x),OY+28,1,LT)+tx(X(x/2),OY+62,'@x',LT,26)+brv(Y(y),OY,OX-8,VI)+tx(OX-24,Y(y/2)+8,yt(Z),VI,22,'end');
 else if(hitT)o+=brk(X(x),OX,OY-8,-1,LT)+tx(X(x/2),OY-26,-n,LT,24)+brv(OY,Y(y),X(x)-24,VI)+tx(X(x)-46,Y(y/2)+8,-m,VI,24,'end');
 const px=X(x),py=Y(y),lf=Z.a>0?m>=1:m>8||m<1;o+=knob(px,py,hitT?okx?GR:PC:INK,Z.a>0?-45:45)+tx(px+(lf?-26:m<1?26:30),clamp(py+(m<1?34:-24),24,440),`P(${mn(n)}，${mn(m)})`,hitT?okx?GR:PC:INK,21,lf?'end':'start');
 o+=panel(24,24,166,86)+tx(107,54,'長方形の面積',SB,17)+tx(107,94,A,c===OR?LT:c,32);
 if(hitT)o+=pill(107,146,okx?`ちょうど ${Z.T}`:'条件に合わない',okx?GR:PC,18);
 $('njj1').firstChild.innerHTML=o;at('njjh',px,py);$('njjxo').textContent=mn(n);setv('njjx',n);sel('njjb',M.q);show2('njjs',M.s);
 put('njjp',H(`直線 @y＝${yt(Z)} の上に、${neg?'<b>@x 座標が正</b>の':'@x 座標も @y 座標も<b>正</b>の'}点Pをとり、両方の軸に垂線をひいて長方形を作ります。面積が <b>${Z.T}</b> になる @x 座標は？`));
 put('njjeq',row(`@x(${yt(Z)}) ＝ ${Z.T}`)+(M.s?Z.e.map(e=>row(e)).join('')+row(neg?`@x ＝ ${co(4,Z.L[1])}、${bad(mn(Z.L[0]))}`:`@x ＝ ${co(4,Z.L.join('、'))}`):''));
 const[p,q]=Z.L;stk('njjsay',[`Pの @x 座標を @x とすると、@y 座標は ${yt(Z)}。長方形の横が <b>@x</b>、縦が <b>${yt(Z)}</b> です。`,neg?`Pが (${q}，${f(q)}) のとき、面積は ${Z.T} です。直線を<b>左下</b>の方までたどると、もう1か所あるかな？`:`面積が ${Z.T} になりました。直線の上に、もう1か所あるかな？`,`ここでも面積は ${Z.T} です。でも、@x 座標が<b>負</b>なので、問題の条件に合いません。`,
  neg?`解の ${mn(p)} は計算まちがいではなく、点 (${mn(p)}，${mn(f(p))}) を表しています。条件は「@x 座標が正」なので、<b>答えは ${q} だけ</b>です。`:`${p} と ${q} は、どちらも 0＜@x＜8 に入っているので、<b>2つとも答え</b>です。横長と縦長で、面積が同じになります。`],M.s||al?3:hitT&&!okx?2:M.fd.length?1:0)};
$('njjs').onclick=()=>M.s=!M.s;flex('njjx',()=>Q[M.q].r,v=>{M.x=v||0;see()},g.live('x'));
dragOn('njj1','njjh',p=>{const Z=Q[M.q],v=clamp(((p.x-OX)/S+Z.a*((OY-p.y)/S-Z.b))/2,...Z.r);g.hold('x',v);M.x=Math.round(v)||0;see();setv('njjx',v,1)},null,()=>{g.free('x');setv('njjx',M.x,1)});
animate($('njj1'),step);
parts.linept={get:()=>({line:M.q,num:M.x,got:[...M.fd],solve:M.s}),start:d=>{if(d){M.q=d.line;M.x=d.num;M.fd=[...d.got];M.s=d.solve}rng();g.clear();M.key='';setv('njjx',M.x,1);step(0)}};
}

/* 9・10 で使う、時間のバー（下の線）と、解でひと息とまる動き */
// L：[時間, 書き方] の一覧　M.x：時間　M.fd：見つけた解の番号　M.w：とまっている残り時間
const clockT=(M,L,max,speed)=>({near:(v,d)=>{for(let i=0;i<L().length;i++)if(Math.abs(v-L()[i][0])<d){if(!M.fd.includes(i))M.fd=[...M.fd,i];return L()[i][0]}return v},
 run(dt){if(!M.run)return;if(M.w>0){M.w-=dt;return}const a=M.x,b=Math.min(max,a+dt*speed);let to=b;for(let i=0;i<L().length;i++){const r=L()[i][0];if(a<r-1e-9&&b>=r){to=r;M.w=1.1;if(!M.fd.includes(i))M.fd=[...M.fd,i];break}}M.x=to;if(to>=max&&M.w<=0)M.run=false}});
const tline=(x0,x1,y,max,M,L,x,c)=>{const X=v=>x0+(x1-x0)*v/max;let o=ln(x0,y,x1,y,INK,4)+tx(x1+26,y+7,'秒',SB,18,'start');for(let i=0;i<=max;i++)o+=ln(X(i),y-7,X(i),y+7,INK,3)+tx(X(i),y+41,i,SB,17);
 L.forEach(([v,s],i)=>{if(M.fd.includes(i))o+=`<circle cx="${f1(X(v))}" cy="${y}" r="9" fill="${GR}"/>`+tx(X(v),y+(Number.isInteger(v)?43:59),s,GR,Number.isInteger(v)?25:22)});return o+knob(X(x),y,c)};

/* ---- 9. 動く点 ---- */
{
const R2=Math.SQRT2,Q=[{T:6,L:[[2,'2'],[6,'6']],e:['@x²−8@x＋12 ＝ 0','(@x−2)(@x−6) ＝ 0'],a:'2、6'},{T:3.5,L:[[1,'1'],[7,'7']],e:['@x²−8@x＋7 ＝ 0','(@x−1)(@x−7) ＝ 0'],a:'1、7'},{T:7,L:[[4-R2,'4−√{2}'],[4+R2,'4＋√{2}']],e:['@x²−8@x＋14 ＝ 0','(@x−4)² ＝ 2'],a:'4±√{2}'},{T:8,L:[[4,'4']],e:['@x²−8@x＋16 ＝ 0','(@x−4)² ＝ 0'],a:'4'}];
const M={q:0,x:0,run:false,w:0,fd:[],s:false,key:''},S=33,X0=88,Y0=52,TX=v=>70+470*v/8,K=clockT(M,()=>Q[M.q].L,8,1);let raw=0;$('njh1').innerHTML='<g></g>'+hit('njhh')+hit('njhk');
pick('njhb',Q.map(q=>`${q.T}cm²`),i=>{M.q=i;M.x=0;M.run=false;M.w=0;M.fd=[];M.s=false;setv('njhx',0,1)});
const step=dt=>{K.run(dt);const k=[M.q,M.x,M.run,M.w>0,M.fd,M.s,FV].join();if(k===M.key)return;M.key=k;const Z=Q[M.q],x=M.x,A=x*(8-x)/2,ok=Z.L.some(l=>Math.abs(l[0]-x)<1e-6),al=M.fd.length===Z.L.length,e=X0+8*S,b=Y0+8*S,px=X0,py=Y0+x*S,qx=X0+x*S,nm=ok?Z.L.find(l=>Math.abs(l[0]-x)<1e-6)[1]:nu(+x.toFixed(1));let o=card();
 o+=rc(X0,Y0,8*S,8*S,'#fff','',0)+pg([[px,py],[X0,b],[qx,b]],ok?'#bfe5cb':'#ffe2cc',sk(ok?GR:OR,4))+`<path d="M${X0+14} ${b}v-14h-14" fill="none" stroke="${GY}" stroke-width="2.5"/><rect x="${X0}" y="${Y0}" width="${8*S}" height="${8*S}" fill="none" stroke="${INK}" stroke-width="4"/>`;
 o+=tx(X0,26,'A',INK,22)+tx(X0-4,b+32,'B',INK,22)+tx(e+18,b+20,'C',INK,22)+tx(e+18,Y0-6,'D',INK,22)+tx((X0+e)/2,Y0-14,'8cm',SB,19)+ln(X0,Y0,px,py,VI,8)+ln(X0,b,qx,b,NC,8);
 if(x>1.5)o+=tx(X0+30,(Y0+py)/2+8,'@x',VI,24)+tx((X0+qx)/2,b+28,'@x',NC,24);if(8-x>2.6)o+=brv(py+24,b-2,X0-8,LT)+tx(X0-44,(py+b)/2+20,'8−@x',LT,21);
 o+=`<circle cx="${f1(qx)}" cy="${b}" r="11" fill="${NC}"/>`+tx(clamp(qx,X0+16,e-16),b-20,'Q',NC,24)+knob(px,py,VI,90)+tx(px-34,py+8,'P',VI,24);
 // 面積のめもり
 const PX=382,gx=v=>PX+16+v*24;o+=panel(PX,52,226,238)+tx(PX+16,82,'三角形PBQ',SB,18,'start')+tx(PX+16,116,`底辺 ${co(3,nm)}　`,INK,19,'start')+tx(PX+16,146,`高さ ${co(2,ok&&!Number.isInteger(x)?(x<4?'4＋√{2}':'4−√{2}'):nu(8-+x.toFixed(1)))}`,INK,19,'start')+tx(PX+16,188,`面積 ${co(ok?4:2,(ok?Z.T:nu(+A.toFixed(1)))+'cm²')}`,INK,24,'start');
 o+=rc(gx(0),228,192,20,'#eef3f6','',4)+rc(gx(0),228,A*24,20,ok?GR:OR,'',4)+ln(gx(Z.T),216,gx(Z.T),254,GR,4)+tx(clamp(gx(Z.T),PX+30,PX+190),276,`めざす ${Z.T}`,GR,17);
 o+=tline(70,540,384,8,M,Z.L,x,ok?GR:INK);$('njh1').firstChild.innerHTML=o;at('njhh',px,py);at('njhk',TX(x),384);
 put('njhxo',H(`${ok?nm:nu(+x.toFixed(1))}秒`));setv('njhx',x,M.run);sel('njhb',M.q);$('njhgo').textContent=M.run?'止める':x>=8?'はじめから動かす':'点を動かす';show2('njhs',M.s);
 put('njhp',H(`1辺 8cm の正方形で、点Pは A から B へ、点Qは B から C へ、どちらも毎秒 1cm で動きます。三角形PBQが <b>${Z.T}cm²</b> になるのは、何秒後？`));
 put('njheq',row(`[1/2]×${co(3,'@x')}×${co(2,'(8−@x)')} ＝ ${Z.T}`)+row2(Z.e[0],M.s)+row2(Z.e[1],M.s)+row2(`@x ＝ ${co(4,Z.a)}`,M.s));
 stk('njhsay',['底辺 BQ は @x cm。P は A から @x cm 進むので、高さ PB は <b>8−@x</b> cm です。底辺はのび、高さはちぢみます。',`ちょうど ${Z.T}cm² になりました。`+(Z.L.length>1?'このあとも、同じ面積になる時間があるかな？':'この1回だけです。'),Z.L.length>1?`どちらの解も 0≦@x≦8 に入っているので、<b>2つとも答え</b>です。底辺と高さの長さが、ちょうど<b>入れかわって</b>います。`:'8cm² は、この三角形のいちばん大きい面積です。底辺と高さが等しくなる 4秒後の1回だけなので、解も<b>1つ</b>です。'],al||M.s?2:M.fd.length?1:0)};
const set=v=>{M.run=false;M.w=0;M.x=K.near(clamp(v,0,8),.09)};$('njhgo').onclick=()=>{if(M.run){M.run=false;M.w=0;return}if(M.x>=8)M.x=0;M.run=true};$('njhs').onclick=()=>M.s=!M.s;inp('njhx',set);
dragOn('njh1','njhh',p=>{set((p.y-Y0)/S);setv('njhx',M.x,1)});dragOn('njh1','njhk',p=>{set((p.x-70)/470*8);setv('njhx',M.x,1)});
animate($('njh1'),step);
parts.movept={get:()=>({aim:M.q,sec:M.x,got:[...M.fd],solve:M.s}),start:d=>{if(d){M.q=d.aim;M.x=d.sec;M.fd=[...d.got];M.s=d.solve}M.run=false;M.w=0;M.key='';setv('njhx',M.x,1);step(0)}};
}

/* ---- 10. 打ち上げたボール ---- */
{
const R2=Math.SQRT2,Q=[{T:15,L:[[1,'1'],[3,'3']],e:['@x²−4@x＋3 ＝ 0','(@x−1)(@x−3) ＝ 0'],a:'1、3'},{T:10,L:[[2-R2,'2−√{2}'],[2+R2,'2＋√{2}']],e:['@x²−4@x＋2 ＝ 0','(@x−2)² ＝ 2'],a:'2±√{2}'},{T:20,L:[[2,'2']],e:['@x²−4@x＋4 ＝ 0','(@x−2)² ＝ 0'],a:'2'},{T:0,L:[[4,'4']],e:['@x²−4@x ＝ 0','@x(@x−4) ＝ 0'],a:'4'}];
const M={q:0,x:0,run:false,w:0,fd:[],s:false,key:''},S=15,G=342,HY=v=>G-v*S,BX=250,K=clockT(M,()=>Q[M.q].L,4,1),h=x=>20*x-5*x*x;$('nji1').innerHTML='<g></g>'+hit('njih');
pick('njib',Q.map(q=>q.T?`${q.T}m`:'地面'),i=>{M.q=i;M.x=0;M.run=false;M.w=0;M.fd=[];M.s=false;setv('njix',0,1)});
const ball=(x,y,r,op=1,a=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})" opacity="${op}"><circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${-r*.75} ${-r*.6}Q${-r*.15} 0 ${-r*.75} ${r*.6}M${r*.75} ${-r*.6}Q${r*.15} 0 ${r*.75} ${r*.6}" fill="none" stroke="${PC}" stroke-width="2.4"/></g>`;
const step=dt=>{K.run(dt);const k=[M.q,M.x,M.run,M.w>0,M.fd,M.s,FV].join();if(k===M.key)return;M.key=k;const Z=Q[M.q],x=M.x,y=h(x),hitL=Z.L.find(l=>Math.abs(l[0]-x)<1e-6),ok=!!hitL,al=M.fd.length===Z.L.length;
 let o=card()+`<path d="M18 0H602A18 18 0 0 1 620 18V${G}H0V18A18 18 0 0 1 18 0Z" fill="#dff1fb"/><rect y="${G}" width="620" height="14" fill="#8fc46a"/>`;
 // 5階建ての建物（1階が3mで、高さ15m）
 o+=rc(456,HY(15),120,15*S,'#e9e3d8',sk('#a79c89'),2)+rep(5,f=>rep(3,i=>rc(470+i*34,HY(15)+12+f*45,24,22,'#b9dcf0','stroke="#8aa9ba" stroke-width="2"',2)).join('')).join('')+rc(504,G-32,24,32,'#a07a50','',2)+tx(516,HY(15)-10,'5階建て（15m）',SB,16);
 // 高さのめもり
 o+=ln(92,G,92,HY(20)-8,INK,4);for(let i=0;i<=20;i+=5)o+=ln(84,HY(i),100,HY(i),INK,3)+tx(74,HY(i)+6,i+'m',Z.T===i?GR:SB,Z.T===i?21:17,'end');
 if(Z.T)o+=ln(100,HY(Z.T),440,HY(Z.T),GR,4,'stroke-dasharray="10 8"');
 // 上りは左、下りは右に、見つけた時間を書く
 M.fd.forEach(i=>{const[v,s]=Z.L[i],up=v<2,one=Z.L.length<2;o+=(Z.T?ball(BX,HY(h(v)),13,.35):'')+(Z.T?tx(BX+(up?-26:26),HY(Z.T)+(Z.T>18?34:-12),`${one?'いちばん上':up?'上り':'下り'} ${s}秒`,GR,21,up?'end':'start'):tx(BX+30,G-14,`地面に戻る ${s}秒`,GR,21,'start'))});
 // 打ち上げ台とボール
 o+=`<path d="M${BX-24} ${G}l8 -18h32l8 18Z" fill="${INK}"/>`;if(y>.4&&x>0&&x<4&&!M.w)o+=x<1.95?arr2(BX,HY(y)-20,-1):x>2.05?arr2(BX,HY(y)+20,1):'';
 o+=ball(BX,Math.min(HY(y),G-0)-(y<.9&&x<2?14*(1-y/.9):0)-(y<.9&&x>=2?13*(1-y/.9):0),14,1,x*200);
 o+=tx(BX+(Z.T&&M.fd.length&&Math.abs(y-Z.T)<4?0:0),30,`高さ ${ok?Z.T:nu(+y.toFixed(1))}m`,ok?GR:INK,23);
 o+=tline(80,540,392,4,M,Z.L,x,ok?GR:INK);$('nji1').firstChild.innerHTML=o;at('njih',80+460*x/4,392);
 put('njixo',H(`${ok?hitL[1]:nu(+x.toFixed(2))}秒`));setv('njix',x,M.run);sel('njib',M.q);$('njigo').textContent=M.run?'止める':x>=4?'もう一度打ち上げる':x?'つづきを見る':'打ち上げる';show2('njis',M.s);
 put('njip',H(`地面からボールを真上に打ち上げると、@x 秒後の高さが (20@x−5@x²)m になりました。${Z.T?`高さ <b>${Z.T}m</b> を通るのは、`:'地面に<b>戻ってくる</b>のは、'}何秒後？`));
 put('njieq',row(`20@x−5@x² ＝ ${Z.T}`)+row2(Z.e[0],M.s)+row2(Z.e[1],M.s)+row2(`@x ＝ ${Z.T?co(4,Z.a):`${bad('0')}、${co(4,4)}`}`,M.s));
 stk('njisay',[Z.T?`打ち上げる前に予想しよう。高さ ${Z.T}m を通るのは、<b>何回</b>かな？`:'打ち上げてから地面に戻るまで、何秒かかるか予想しよう。',`上りで ${Z.T}m を通りました。このあと、<b>下り</b>でも通るかな？`,Z.T===20?'20m は、ボールがいちばん高く上がったときの高さです。通るのは<b>1回だけ</b>なので、解も<b>1つ</b>です。':Z.T?`上りと下りで、同じ高さを<b>2回</b>通ります。どちらも 0≦@x≦4 に入っているので、<b>2つとも答え</b>です。`:'方程式の解は 0 と 4。@x＝0 は<b>打ち上げた瞬間</b>なので、「戻ってくる」時間に合うのは <b>4秒後だけ</b>です。'],al||M.s?2:M.fd.length?1:0)};
function arr2(x,y,d){return ln(x+34,y-d*18,x+34,y+d*6,LT,5)+`<path d="M${x+34} ${f1(y+d*20)}l-9 ${-d*15}h18Z" fill="${LT}"/>`}
const set=v=>{M.run=false;M.w=0;M.x=K.near(clamp(v,0,4),.05)};$('njigo').onclick=()=>{if(M.run){M.run=false;M.w=0;return}if(M.x>=4)M.x=0;M.run=true};$('njis').onclick=()=>M.s=!M.s;inp('njix',set);
dragOn('nji1','njih',p=>{set((p.x-80)/460*4);setv('njix',M.x,1)});
animate($('nji1'),step);
parts.throwup={get:()=>({aim:M.q,sec:M.x,got:[...M.fd],solve:M.s}),start:d=>{if(d){M.q=d.aim;M.x=d.sec;M.fd=[...d.got];M.s=d.solve}M.run=false;M.w=0;M.key='';setv('njix',M.x,1);step(0)}};
}
}
