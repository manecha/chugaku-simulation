// 数学：平方根（中3）
{
// 1辺の長さ（√）は赤、面積は青、できあがりは緑で、どのページもそろえる
const PC='#cf2438',NC='#1f6fd0',GY='#8a9aa3',SB='#55697a',GR='#1f7a44',VI='#7433c9',LT='#c85a00',f1=v=>(+v).toFixed(1);
/* 式の書き方：√{12}＝根号、@a＝ななめの文字、[1/2]＝分数、^{3}＝指数。HTML 用が H、図（SVG）用が tx */
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/@/g,'');
const RP='<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.8 11.6L2.8 10.4L5.4 18.6L9.8 .6"/></svg>',R0=`<span class="rtr rt0" role="img" aria-label="ルート">${RP}<span>&nbsp;</span></span>`;
const H=s=>(''+s).replace(/√(?!\{)/g,'\u0001').replace(/\[([^\/\]]*)\/([^\]]*)\]/g,'<span class="rtf"><span>$1</span><span>$2</span></span>')
 .replace(/√\{([^}]*)\}/g,(_,a)=>`<span class="rtr" role="img" aria-label="ルート${plain(a)}">${RP}<span>${a}</span></span>`)
 .replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/@([a-z])/g,'<i class="rtx">$1</i>').replace(/\u0001/g,R0);
// 文字の幅。文字の読みこみが終わったら測り直して、図をかき直す（FV が変わる）
let FV=0;const FF='"Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',cv=document.createElement('canvas').getContext('2d'),WD={};
document.fonts?.addEventListener?.('loadingdone',()=>{for(const k in WD)delete WD[k];FV++});
const mw=(s,z,it)=>{const k=(it?'i':'n')+s;if(!(k in WD)){cv.font=it?'italic 900 100px "Times New Roman",serif':'900 100px '+FF;WD[k]=cv.measureText(s).width/100}return WD[k]*z};
const TK=/\[([^\/\]]*)\/([^\]]*)\]|√\{([^}]*)\}|@([a-z])|\^\{([^}]*)\}|([^√@^[]+|.)/g;
const lay=(s,x,y,z,c)=>{let u=x,h='',f='';const st=(q,e='')=>`font-size:${f1(q)}px;font-weight:900;${e}`,T=(t,q,e)=>{const p=`<text xml:space="preserve" x="${f1(u)}" y="${f1(y)}" style="${st(q,e)}`;h+=p+`fill:#fff;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${t}</text>`;f+=p+`fill:${c}">${t}</text>`};
 const P=(d,w)=>{h+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="${f1(w+5)}" stroke-linejoin="round" stroke-linecap="round"/>`;f+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round"/>`},add=r=>{h+=r.h;f+=r.f};
 for(const m of (''+s).matchAll(TK)){
  if(m[1]!==undefined){const q=z*.78,a=lay(m[1],0,0,q,c).w,b=lay(m[2],0,0,q,c).w,w=Math.max(a,b)+z*.2;add(lay(m[1],u+(w-a)/2,y-z*.5,q,c));add(lay(m[2],u+(w-b)/2,y+z*.42,q,c));P(`M${f1(u)} ${f1(y-z*.34)}h${f1(w)}`,z*.09);u+=w+z*.08}
  else if(m[3]!==undefined){const r=lay(m[3],u+z*.56,y,z,c);P(`M${f1(u+z*.05)} ${f1(y-z*.29)}l${f1(z*.12)} ${f1(-z*.07)}l${f1(z*.16)} ${f1(z*.42)}L${f1(u+z*.5)} ${f1(y-z*.93)}H${f1(u+z*.62+r.w)}`,z*.09);add(r);u+=z*.7+r.w}
  else if(m[4]){T(m[4],z*1.15,`font-family:'Times New Roman',serif;font-style:italic;`);u+=mw(m[4],z*1.15,1)+z*.05}
  else if(m[5]!==undefined){const r=lay(m[5],u+z*.04,y-z*.4,z*.62,c);add(r);u+=r.w+z*.08}
  else{T(m[6],z,'');u+=mw(m[6],z)}}
 return{w:u-x,h,f}};
// 図の文字。白いふちどりつき（ed=0 なら、ふちどりなし）
const tx=(x,y,s,c=INK,z=20,a='middle',ed=1)=>{if(!/[√@^[]/.test(s))return`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900${ed?';paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round':''}">${s}</text>`;
 const w=a==='start'?0:lay(s,0,0,z,c).w,r=lay(s,x-(a==='end'?w:w/2),y,z,c);return(ed?r.h:'')+r.f};
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="3 8"';
const rc=(x,y,w,h,f,e='',r=6)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" rx="${r}" fill="${f}" ${e}/>`,pg=(P,f,e='')=>`<path d="M${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="${f}" ${e}/>`;
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=34)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
// つまみ。knob：左右、knobV：上下、knob4：どの向きにも動く
const chev=(x,y,a)=>`<path d="M-4 -6l7 6l-7 6" transform="translate(${f1(x)} ${f1(y)}) rotate(${a}) translate(8 0)"/>`,kn=A=>(x,y,c=PC,r=19)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="4"/><g fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${A.map(a=>chev(x,y,a)).join('')}</g>`;
const knob=kn([0,180]),knobV=kn([90,270]),knob4=(x,y,c=PC)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="19" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M${f1(x-11)} ${f1(y)}h22m-4 -4l4 4l-4 4m-14 -8l-4 4l4 4M${f1(x)} ${f1(y-11)}v22m-4 -4l4 4l4 -4m-8 -14l4 -4l4 4" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const brk=(x1,x2,y,d,c=GY)=>`<path d="M${f1(x1)} ${y}v${10*d}H${f1(x2)}v${-10*d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const mn=v=>v<0?'−'+-v:''+v,cl=(k,s)=>`<b class="rt${k}">${s}</b>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sm=q=>q*q*(3-2*q),mix=(a,b,t)=>a+(b-a)*t,sqi=v=>Number.isInteger(Math.sqrt(v)),to1=(v,to,dt,s)=>calm?to:v<to?Math.min(to,v+dt*s):Math.max(to,v-dt*s);
const put2=(id,s)=>put(id,H(s));
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="rtst">${L.map((t,i)=>`<span${i===k?'':' class="rth" aria-hidden="true"'}>${H(t)}</span>`).join('')}</span>`);
const pick=(id,L,fn)=>{$(id).innerHTML=L.map((t,i)=>`<button data-i="${i}">${H(t)}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},sel=(id,k)=>$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===k));
all('[data-view=roots] h2,[data-view=roots] section>p').forEach(e=>e.innerHTML=H(e.innerHTML));

/* ---- 1. 平方根とは ---- */
{
// 正方形の1辺を、方眼の (p, q) の向きにとる。面積は p²＋q²
const M={p:1,q:1,s:false,t:0,key:''},g=glide(),S=66,X=v=>244+v*S,Y=v=>398-v*S,AR=[[1,0],[1,1],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2]],OK=[];
for(let p=1;p<5;p++)for(let q=0;q<3;q++)if(p+q<6)OK.push([p,q]);
$('rta1').innerHTML='<g></g>'+hit('rtah',38);pick('rtab',AR.map(([p,q])=>p*p+q*q),i=>[M.p,M.q]=AR[i]);
const step=dt=>{const gk=g.step({p:M.p,q:M.q},dt);M.t=to1(M.t,+M.s,dt,3);const k=[gk,M.p,M.q,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;
 const{p,q}=g.V,n=M.p**2+M.q**2,A=[0,0],B=[p,q],C=[p-q,p+q],D=[-q,p],P=([x,y])=>[X(x),Y(y)],L=Math.hypot(p,q),w=p+q;let o=card();
 for(let i=-3;i<6;i++)o+=ln(X(i),Y(0),X(i),Y(5),'#dbe6ec',1.5);for(let j=0;j<6;j++)o+=ln(X(-3),Y(j),X(5),Y(j),'#dbe6ec',1.5);
 for(let i=-3;i<6;i++)for(let j=0;j<6;j++)o+=`<circle cx="${X(i)}" cy="${Y(j)}" r="4" fill="#9fb4bf"/>`;
 // 面積の求め方：外側の正方形から、直角三角形4つをひく
 if(M.t>0&&q>.02){const E=[p,0],F=[p,w],G=[-q,w],I=[-q,0];o+=`<g opacity="${sm(M.t).toFixed(2)}">`+[[A,E,B],[B,F,C],[C,G,D],[D,I,A]].map(t=>pg(t.map(P),'#ffd9b0','stroke="#e0782a" stroke-width="2.5" stroke-linejoin="round"')).join('')+'</g>'}
 o+=pg([A,B,C,D].map(P),'#b9dcf5',`stroke="${NC}" stroke-width="4" stroke-linejoin="round" fill-opacity=".85"`)+ln(...P(A),...P(B),PC,7);
 const m=P([(A[0]+C[0])/2,(A[1]+C[1])/2]),r=Math.sqrt(n);o+=tx(m[0],m[1]+9,n===1?'1':`面積 ${n}`,NC,n===1?26:n<5?22:28);
 const e=P([p/2,q/2]),z=sqi(n)?r:`√{${n}}`;o+=`<circle cx="${X(0)}" cy="${Y(0)}" r="8" fill="${PC}"/>`+tx(e[0]+q/L*(q>.4?34:0),e[1]+p/L*38+4,z,PC,30)+knob4(...P(B));
 $('rta1').firstChild.innerHTML=o;at('rtah',...P(B));sel('rtab',AR.findIndex(([a,b])=>a*a+b*b===n));
 put2('rtaeq',`<span>1辺 × 1辺 ＝ ${cl('blu',n)}</span><br><span>1辺 ＝ ${cl('red',`√{${n}}`)}${sqi(n)?` ＝ ${cl('red',r)}`:''}</span>`);
 $('rtas').textContent=M.s?'求め方をかくす':'面積の求め方を見る';press($('rtas'),M.s);const a=M.p+M.q,h=M.p*M.q/2;
 stk('rtasay',[`2乗すると${n}になる正の数は ${cl('',r)} です。だから、√{${n}} ＝ ${r}。√の中がちょうど何かの2乗のときは、<b>√を使わずに</b>表せます。`,
  `1辺は、2乗すると${n}になる正の数です。これは整数では表せないので、<b style="white-space:nowrap">根号（√）</b>を使って <b>√{${n}}</b> と書き、「ルート${n}」と読みます。`,
  M.q?`外側の正方形は ${a}×${a}＝${a*a}。オレンジの直角三角形は1つ ${M.p}×${M.q}÷2＝${h} で、4つ分だと ${h*4}。だから、面積は ${a*a}−${h*4}＝<b>${n}</b> です。`:`たて ${M.p}、横 ${M.p} なので、面積は ${M.p}×${M.p}＝<b>${n}</b> です。`],M.s?2:sqi(n)?0:1)};
$('rtas').onclick=()=>M.s=!M.s;
dragOn('rta1','rtah',p=>{const a=clamp((p.x-244)/S,.8,4.2),b=clamp((398-p.y)/S,0,Math.min(2.2,5.2-a));g.hold('p',a);g.hold('q',b);[M.p,M.q]=OK.reduce((m,o)=>Math.hypot(o[0]-a,o[1]-b)<Math.hypot(m[0]-a,m[1]-b)?o:m)},null,()=>g.free('p','q'));
animate($('rta1'),step);
parts.sqroot={get:()=>({px:M.p,py:M.q,how:M.s}),start:d=>{if(d){M.p=d.px;M.q=d.py;M.s=d.how}g.clear();M.t=+M.s;M.key='';step(0)}};
}

/* ---- 2. 平方根は2つ ---- */
{
// x：ためしている数。n：2乗してなりたい数。f：見つけた［負, 正］
const M={x:1,n:9,f:[0,0],key:''},g=glide(),S=48,Y=316,X=v=>310+v*S,NS=[9,16,2,5,0,-4];
$('rtb1').innerHTML='<g></g>'+hit('rtbh',38);
const set=v=>{v=clamp(v,-4.5,4.5);const r=M.n<0?NaN:Math.sqrt(M.n);let x=Math.round(v*10)/10||0;for(const s of[1,-1])if(Math.abs(v-s*r)<.1)x=s*r||0;M.x=x;if(M.n>=0&&Math.abs(Math.abs(x)-r)<1e-9)M.f[x<0?0:1]=1};
const go=i=>{M.n=NS[i];M.f=[0,0];M.x=1;setv('rtbx',1,1)};pick('rtbb',NS.map(mn),go);
const step=dt=>{const gk=g.step({x:M.x},dt),k=[gk,M.x,M.n,M.f,FV].join();if(k===M.key)return;M.key=k;
 const x=g.V.x,n=M.n,r=n<0?NaN:Math.sqrt(n),hitN=n>=0&&Math.abs(Math.abs(M.x)-r)<1e-9,R=sqi(Math.max(0,n))?''+r:`√{${n}}`,xs=hitN?(M.x<0?'−':'')+R:mn(M.x),x2=hitN?n:+(M.x*M.x).toFixed(2),w=Math.abs(x)*S,all2=n===0?M.f[1]:M.f[0]&&M.f[1],cc=hitN?GR:x2<n?NC:LT;
 let o=card()+rc(Math.min(310,X(x)),Y-w,w,w,hitN?'#bfe5cb':x2<n?'#cfe6f7':'#ffe0c2',`stroke="${cc}" stroke-width="4"`,2);
 o+=ln(66,Y,548,Y,INK,3)+`<path d="M564 ${Y}l-16 -8v16Z" fill="${INK}"/>`;for(let i=-4;i<=4;i++)o+=ln(X(i),Y-(i?7:12),X(i),Y+(i?7:12),INK,i?2.5:4)+(M.f[i<0?0:1]&&Math.abs(i)===r?'':tx(X(i),Y+48,mn(i),SB,18));
 o+=tx(310,60,`${M.x<0?`(${xs})`:hitN&&!sqi(n)?`(${xs})`:xs}² ＝ ${x2}`,cc,38);
 if(w>62)o+=tx((310+X(x))/2,Y-w/2+8,`面積 ${x2}`,cc,w>90?22:18);
 // 見つけた数に旗を立てる
 for(const s of[0,1])if(M.f[s]){const v=s?r:-r;const I=sqi(n);o+=(I?'':ln(X(v),Y,X(v),Y+74,GR,4))+`<circle cx="${f1(X(v))}" cy="${Y}" r="8" fill="${GR}"/>`+tx(X(v),I?Y+54:Y+106,(s&&n?'':n?'−':'')+R,GR,32)}
 o+=knob(X(x),Y);
 $('rtb1').firstChild.innerHTML=o;at('rtbh',X(x),Y);sel('rtbb',NS.indexOf(n));
 put2('rtbp',`数直線の○を左右に動かして、<b>2乗すると${mn(n)}になる数</b>を${n>0?'2つ':''}さがそう。`);put2('rtbxo',xs);setv('rtbx',M.x);
 const q='？';put2('rtbeq',`<span>${mn(n)}の平方根は ${n<0?cl('grn','ない'):!n?cl('grn',all2?'0':q):`${cl('grn',M.f[1]?R:q)} と ${cl('grn',M.f[0]?'−'+R:q)}`}</span>${n>0?`<br><span${all2?'':' class="rth"'}><small>まとめて</small> ${cl('grn','±'+R)}</span>`:''}`);
 stk('rtbsay',[`2乗すると${mn(n)}になる数を、<b>${mn(n)}の平方根</b>といいます。右側だけでなく、<b>左側（負の数）</b>もさがしてみよう。`,
  `見つけた！　負の数も、2乗すると正の数になります。平方根は、0の<b>反対側</b>にもう1つあります。`,
  sqi(Math.max(n,0))?`<b>${n}の平方根</b>は ${R} と −${R} の<b>2つ</b>。でも、<b>√{${n}}</b> と書いたら、正のほうだけを表すので <b>${R}</b> です。`:`<b>${n}の平方根</b>は √{${n}} と −√{${n}} の<b>2つ</b>。<b>√{${n}}</b> は正のほう、<b>−√{${n}}</b> は負のほうを表します。`,
  '2乗して0になる数は0だけなので、<b>0の平方根は0</b>の1つだけです。','正の数も負の数も、2乗すると正の数になります。どこへ動かしても負の数にはならないので、<b>負の数の平方根はありません</b>。'],n<0?4:!n?3:all2?2:M.f[0]||M.f[1]?1:0)};
inp('rtbx',set);dragOn('rtb1','rtbh',p=>{const v=(p.x-310)/S;set(v);setv('rtbx',v,1)},null,()=>setv('rtbx',M.x,1));
animate($('rtb1'),step);
parts.plusminus={get:()=>({num:M.x,goal:M.n,got:[...M.f]}),start:d=>{if(d){M.x=d.num;M.n=d.goal;M.f=[...d.got]}g.clear();M.key='';setv('rtbx',M.x,1);step(0)}};
}

/* ---- 3. 大小 ---- */
{
const M={w:0,a:7,b:9,m:2,n:3,key:''},g=glide(),S=75,X0=60,Y=376,X=v=>X0+v*S,AC=LT,BC=VI;
$('rtc1').innerHTML='<g></g>'+hit('rtch1')+hit('rtch2');pick('rtcb',['2つをくらべる','間にある √{@a}'],i=>M.w=i);
const step=dt=>{const gk=g.step({a:Math.sqrt(M.a),b:Math.sqrt(M.b),m:M.m,n:M.n},dt),k=[gk,M.w,M.a,M.b,M.m,M.n,FV].join();if(k===M.key)return;M.key=k;const V=g.V;let o=card();
 const box=(v,f,c,e='')=>rc(X0,Y-v*S,v*S,v*S,f,`stroke="${c}" stroke-width="4" ${e}`,2),axis=()=>{let s=ln(X0-14,Y,X(5)+6,Y,INK,3)+`<path d="M${X(5)+22} ${Y}l-16 -8v16Z" fill="${INK}"/>`;for(let i=0;i<=4;i++)s+=ln(X(i),Y-7,X(i),Y+7,INK,3)+tx(X(i),Y+48,i,SB,20);return s};
 const nm=v=>sqi(v)?`√{${v}} ＝ ${Math.sqrt(v)}`:`√{${v}}`;
 if(!M.w){const A=()=>box(V.a,'#ffe0c2',AC,'fill-opacity=".75"'),B=()=>box(V.b,'#e4d5f8',BC,'fill-opacity=".75"');o+=V.a>V.b?A()+B():B()+A();
  o+=axis()+`<circle cx="${f1(X(V.b))}" cy="${Y}" r="7" fill="${BC}"/>`+knob(X(V.a),Y,AC)+knob4(X(V.b),Y-V.b*S,BC);
  const T=(y,n,v,c)=>rc(436,y,164,96,'#fff',`stroke="${c}" stroke-width="3"`,14)+tx(518,y+38,`${n}　面積 ${v}`,c,20)+tx(518,y+76,`1辺 ${nm(v)}`,c,sqi(v)?19:22);
  o+=T(70,'A',M.a,AC)+T(190,'B',M.b,BC);at('rtch1',X(V.a),Y);at('rtch2',X(V.b),Y-V.b*S)}
 else{o+=box(V.n,'#d3ecdb',BC)+box(V.m,'#f3f8fa',AC)+axis()+ln(X(V.m),Y,X(V.n),Y,GR,8);const L=[];for(let i=M.m**2+1;i<M.n**2;i++)L.push(i);
  L.forEach(i=>{const s=Math.sqrt(i);if(s>V.m&&s<V.n)o+=`<circle cx="${f1(X(s))}" cy="${Y}" r="6" fill="${GR}" stroke="#fff" stroke-width="2"/>`});
  o+=knob(X(V.m),Y,AC)+knob(X(V.n),Y,BC)+(M.m?tx(X0+V.m*S/2,Y-V.m*S/2+8,M.m**2,AC,26):'')+tx(X0+V.n*S-(V.n-V.m)*S/2,Y-V.n*S+(V.n-V.m)*S/2+9,M.n**2,BC,26);
  o+=tx(518,64,'あてはまる @a',GR,21);L.forEach((i,j)=>o+=rc(441+j%4*40,82+Math.floor(j/4)*42,35,35,'#fff',`stroke="${GR}" stroke-width="2.5"`,9)+tx(458.5+j%4*40,106+Math.floor(j/4)*42,i,GR,18));at('rtch1',X(V.m),Y);at('rtch2',X(V.n),Y)}
 $('rtc1').firstChild.innerHTML=o;sel('rtcb',M.w);$('rtcr0').hidden=!!M.w;$('rtcr1').hidden=!M.w;
 $('rtcao').textContent=M.a;$('rtcco').textContent=M.b;$('rtcmo').textContent=M.m;$('rtcno').textContent=M.n;setv('rtca',M.a);setv('rtcc',M.b);setv('rtcm',M.m);setv('rtcn',M.n);
 put2('rtcp',M.w?'緑の範囲に入る √{@a} をさがします。○を左右に動かして、範囲を変えよう。':'AとBの○を動かして、正方形の面積と1辺の長さをくらべよう。');
 const q=M.a<M.b?'＜':M.a>M.b?'＞':'＝',q2={'＜':'＞','＞':'＜','＝':'＝'}[q],s=v=>sqi(v)?Math.sqrt(v):`√{${v}}`,any=sqi(M.a)||sqi(M.b);
 put2('rtceq',M.w?`<span>${cl('org',M.m)} ＜ √{@a} ＜ ${cl('vio',M.n)}</span><br><span><small>それぞれ2乗して</small></span><br><span>${cl('org',M.m**2)} ＜ @a ＜ ${cl('vio',M.n**2)}</span>`:`<span>${cl('org',`√{${M.a}}`)} ${q} ${cl('vio',`√{${M.b}}`)}</span><br><span${any?'':' class="rth"'}><small>つまり</small> ${cl('org',s(M.a))} ${q} ${cl('vio',s(M.b))}</span>`);
 const N=M.n**2-M.m**2-1;
 stk('rtcsay',['面積が同じなら、1辺も同じ長さです。',`整数は、√の形に直すとくらべられます。${[M.a,M.b].filter(sqi).slice(0,1).map(v=>`${Math.sqrt(v)} ＝ √{${v}} です。`).join('')}√の中の数が大きいほど、大きい数です。`,`√の中の数が大きいほど、大きい数です。負の数では逆になって、<b>−√{${M.a}} ${q2} −√{${M.b}}</b> です。`,
  `全部を<b>2乗</b>すると、√がなくなります。あてはまる自然数 @a は、${M.m**2+1}から${M.n**2-1}までの <b>${N}個</b>です。両はしの${M.m?M.m**2+'と':''}${M.n**2}は、ふくみません。`],M.w?3:M.a===M.b?0:any?1:2)};
inp('rtca',v=>M.a=v);inp('rtcc',v=>M.b=v);const mm=v=>{M.m=clamp(v,0,M.n-1)},nn=v=>{M.n=clamp(v,M.m+1,4)};inp('rtcm',v=>{M.m=v;if(M.n<=v)M.n=v+1});inp('rtcn',v=>{M.n=v;if(M.m>=v)M.m=v-1});
const sd=(k,v)=>{v=clamp(v,1,Math.sqrt(20));g.hold(k,v);M[k]=Math.round(v*v)},fr=()=>{g.free('a','b','m','n');for(const[i,k]of[['rtca','a'],['rtcc','b'],['rtcm','m'],['rtcn','n']])setv(i,M[k],1)};
dragOn('rtc1','rtch1',p=>{const v=(p.x-X0)/S;if(M.w){const u=clamp(v,0,M.n-1);g.hold('m',u);mm(Math.round(u))}else sd('a',v)},null,fr);
dragOn('rtc1','rtch2',p=>{const v=(p.x-X0)/S;if(M.w){const u=clamp(v,M.m+1,4);g.hold('n',u);nn(Math.round(u))}else sd('b',(v+(Y-p.y)/S)/2)},null,fr);
animate($('rtc1'),step);
parts.rootsize={get:()=>({way:M.w,na:M.a,nb:M.b,lo:M.m,hi:M.n}),start:d=>{if(d){M.w=d.way;M.a=d.na;M.b=d.nb;M.m=d.lo;M.n=d.hi}g.clear();M.key='';for(const[i,k]of[['rtca','a'],['rtcc','b'],['rtcm','m'],['rtcn','n']])setv(i,M[k],1);step(0)}};
}

/* ---- 4. 整数部分と小数部分 ---- */
{
// a：√の中。c：切り取った本数。E：切った棒が下へ動いた割合（最後の1つは、残った小数部分）
const M={a:7,c:0,E:[],key:''},g=glide(),S=108,X0=40,Y=100,YB=262,HB=52,X=v=>X0+v*S;
$('rtk1').innerHTML='<g></g>'+hit('rtkh',36);
const fl=()=>Math.floor(Math.sqrt(M.a)),cut=()=>{if(M.c<fl())M.c++},rs=()=>{M.c=0;M.E=[]};
const step=dt=>{const n=fl(),all2=M.c===n,per=n*n===M.a;for(let i=0;i<=n;i++){const on=i<n?i<M.c:all2&&!per&&(M.E[n-1]||0)>=1;M.E[i]=to1(M.E[i]||0,+on,dt,1.7)}
 const gk=g.step({r:Math.sqrt(M.a)},dt),k=[gk,M.a,M.c,M.E,FV].join();if(k===M.key)return;M.key=k;const r=g.V.r,E=i=>sm(M.E[i]||0),dn=all2&&(M.E[per?n-1:n]||0)>=1,R=`√{${M.a}}`;let o=card();
 // もとの棒の形（点線）と、目もり
 o+=rc(X0,Y,r*S,HB,'#fff','stroke="#b9cbd5" stroke-width="2.5" stroke-dasharray="7 6"',6)+ln(X0-10,Y+HB+12,X(5)+6,Y+HB+12,INK,3);for(let i=0;i<=5;i++)o+=ln(X(i),Y+HB+4,X(i),Y+HB+20,INK,3)+tx(X(i),Y+HB+42,i,SB,19);
 o+=tx(X0,Y-26,`${R} の棒`,PC,23,'start')+ln(X(r),Y-30,X(r),Y+HB,PC,3);
 // まだ切っていない部分。次に切る場所に点線
 const u=Math.min(M.c,r);if(!(all2&&M.E[n]>0)&&r-u>.004)o+=rc(X(u),Y,(r-u)*S,HB,'#f6b6bd',`stroke="${PC}" stroke-width="3.5"`,6);
 for(let i=M.c+1;i<=n;i++)if(i<r-.004)o+=ln(X(i),Y-8,X(i),Y+HB+4,PC,3,'stroke-dasharray="5 7"');
 if(!M.c&&r-1>.2)o+=tx(X(.5),Y+34,'1',PC,24,'middle',0);
 // 下：切り取った棒
 for(let i=0;i<n;i++)if(M.E[i]>0){const y=mix(Y,YB,E(i));o+=rc(X(i)+1.5,y,S-3,HB,'#b9dcf5',`stroke="${NC}" stroke-width="3.5"`,6)+tx(X(i+.5),y+35,'1',NC,25,'middle',0)}
 if(M.E[n]>0){const y=mix(Y,YB,E(n));o+=rc(X(n)+E(n)*10,y,(r-n)*S,HB,'#f6b6bd',`stroke="${PC}" stroke-width="3.5"`,6)}
 if(!M.c)o+=rc(X0,YB,S*n,HB,'none','stroke="#b9cbd5" stroke-width="2.5" stroke-dasharray="7 7"',8)+tx(X0+S*n/2,YB+33,'切り取った分',GY,n>1?18:15);
 if(dn){o+=brk(X0+2,X(n)-2,YB+HB+8,1,NC)+tx(X(n/2),YB+HB+46,'整数部分',NC,19)+tx(X(n/2),YB+HB+88,n,NC,36);if(!per){const m=X(n)+10+(r-n)*S/2,z=clamp(m,X(n)+44,560);o+=brk(X(n)+11,X(n)+9+(r-n)*S,YB+HB+8,1,PC)+tx(z,YB+HB+46,'小数部分',PC,19)+tx(z,YB+HB+88,`${R}−${n}`,PC,30)}}
 o+=knob(X(r),Y-40,PC,18);
 $('rtk1').firstChild.innerHTML=o;at('rtkh',X(r),Y-40);setv('rtka',M.a);$('rtkao').innerHTML=H(R);
 put2('rtkp',`棒から、長さ1の分を切れるだけ切り取ろう。○を左右に動かすと、棒の長さが変わります。`);
 put2('rtkeq',`<span>${cl('red',R)} の整数部分は ${dn?cl('blu',n):'？'}</span><br><span>小数部分は ${dn?per?0:cl('red',`${R} − ${n}`):'？'}</span>`);
 const b=$('rtkgo');b.textContent=all2?'最初に戻す':'長さ1を切り取る';const L=n*n,U=(n+1)**2,dc=(Math.floor((Math.sqrt(M.a)-n)*1000)/1000).toFixed(3);
 stk('rtksay',[`${R} の棒から、長さ1の分は何本取れるかな？　取れた本数が<b>整数部分</b>、残りの長さが<b>小数部分</b>です。`,
  `${R} ＝ ${n} なので、ちょうど${n}本で取りきれました。整数なので、小数部分は0です。`,`${L} ＜ ${M.a} ＜ ${U} だから、${n} ＜ ${R} ＜ ${n+1}。取れるのは <b>${n}本</b>です。残りの長さは ${dc}… と終わりなく続くので、小数では書ききれません。だから、<b>${R} − ${n}</b> と、ひき算の形で表します。`],dn?per?1:2:0)};
$('rtkgo').onclick=()=>M.c===fl()?rs():cut();inp('rtka',v=>{if(v!==M.a){M.a=v;rs()}});
dragOn('rtk1','rtkh',p=>{const v=clamp((p.x-X0)/S,Math.sqrt(2),Math.sqrt(24)),n=Math.round(v*v);g.hold('r',v);if(n!==M.a){M.a=n;rs()}setv('rtka',n,1)},null,()=>g.free('r'));
animate($('rtk1'),step);
parts.intpart={get:()=>({inside:M.a,cuts:M.c}),start:d=>{if(d){M.a=d.inside;M.c=d.cuts}g.clear();const n=fl();M.E=rep(n+1,i=>+(i<n?i<M.c:M.c===n&&n*n!==M.a));M.key='';setv('rtka',M.a,1);step(0)}};
}

/* ---- 5. √2 の値 ---- */
{
// n：√の中。k：拡大した回数。N：今の数直線の左はし（10^k 倍した整数）。i：わくの場所。z：拡大の動き（0〜1）
const M={n:2,k:0,N:1,i:0,z:0,go:false,f:1,key:''},g=glide(),X0=50,W=520,Y=206,NS=[2,3,5],MX=4;
$('rtd1').innerHTML='<g></g>'+hit('rtdh',40);
const dec=(v,k)=>{let s=(''+v).padStart(k+1,'0');return k?s.slice(0,-k)+'.'+s.slice(-k):s},L=()=>M.N*10+M.i,T=()=>M.n*10**(2*M.k+2),side=()=>L()**2>T()?1:(L()+1)**2<T()?-1:0;
const first=()=>{const d=Math.floor(Math.sqrt(M.n)*10**(M.k+1))%10;M.i=d>4?1:8};
const init=n=>{M.n=n;M.k=0;M.N=Math.floor(Math.sqrt(n));M.z=0;M.go=false;M.f=1;first();g.clear();setv('rtdi',M.i,1)};pick('rtdb',NS.map(n=>`√{${n}}`),i=>init(NS[i]));init(2);
const step=dt=>{if(M.go){M.z=calm?1:Math.min(1,M.z+dt/.9);if(M.z>=1){M.N=L();M.k++;M.z=0;M.go=false;M.f=0;first();g.clear();setv('rtdi',M.i,1)}}M.f=to1(M.f,1,dt,4);
 const gk=g.step({i:M.i},dt),k=[gk,M.n,M.k,M.N,M.i,M.z,M.f,FV].join();if(k===M.key)return;M.key=k;
 const l=L(),e=M.k+1,s=side(),ok=!s,t=M.z,z=sm(t),R=`√{${M.n}}`,i=g.V.i;let o=card();
 // 上：1つ前の数直線。今の数直線が、そのどこを拡大したものかを示す
 const P=Math.floor(M.N/10),pi=M.N%10,U=X=>170+X*28,al=((1-Math.min(1,t*2))*M.f).toFixed(2);
 o+=`<g opacity="${al}">`+pg([[U(pi),60],[U(pi+1),60],[X0+W,Y-20],[X0,Y-20]],'#d9edf8')+ln(U(0),52,U(10),52,GY,3)+rep(11,j=>ln(U(j),45,U(j),59,GY,2.5)).join('')+ln(U(pi),52,U(pi+1),52,PC,7)+tx(U(0)-12,59,dec(P*10,M.k),SB,18,'end')+tx(U(10)+12,59,dec(P*10+10,M.k),SB,18,'start')+'</g>'+tx(310,108,M.k?`${10**M.k}倍に拡大`:'1と2の間を拡大'.replace('1と2',`${M.N}と${M.N+1}`),SB,18);
 // 今の数直線（拡大中は、わくの中が全体に広がる）
 const vw=10**(1-z),lf=M.i*(10-vw)/9,X=v=>X0+(v-lf)/vw*W,cl2=x=>x>X0-2&&x<X0+W+2;
 o+=ln(X0,Y,X0+W,Y,INK,3.5);
 if(t>0){const a=Math.max(X0,X(M.i)),b=Math.min(X0+W,X(M.i+1));o+=rc(a,Y-22,b-a,44,'#8fd0a5',`fill-opacity="${(.6*(1-z)).toFixed(2)}" stroke="${GR}" stroke-width="4"`,4)+tx(a,Y+44,dec(l,e),GR,18)+tx(b,Y+44,dec(l+1,e),GR,18)}
 if(t>0)for(let j=0;j<=100;j++){const x=X(j/10);if(cl2(x)&&j%10)o+=`<path d="M${f1(x)} ${Y-9}v18" stroke="${INK}" stroke-width="2" opacity="${z.toFixed(2)}"/>`}
 for(let j=0;j<=10;j++){const x=X(j);if(cl2(x))o+=ln(x,Y-(j%10?10:16),x,Y+(j%10?10:16),INK,j%10?2.5:4)}
 if(t===0){
  const xa=X(i),xb=X(i+1),c=ok?GR:GY;o+=rc(xa,Y-22,xb-xa,44,ok?'#8fd0a5':'#dfe7eb',`fill-opacity=".6" stroke="${c}" stroke-width="4"`,4)+knob((xa+xb)/2,Y-52,ok?GR:PC);
  // 下：わくの両はしの数を、2乗してくらべる
  const cd=(x,v,p,f)=>{const q=v**2,big=q>T(),cc=big?LT:NC,m=x+132,D=dec(v,e),S2=dec(q,2*e),zz=e<3?26:e<4?22:e<5?19:17;return pg([[p,Y+26],[clamp(m-24,x+20,x+244),288],[clamp(m+24,x+20,x+244),288]],big?'#ffe0c2':'#cfe6f7')+rc(x,286,264,112,'#fff',`stroke="${cc}" stroke-width="3.5"`,14)+tx(m,330,`${D}² ＝ ${S2}`,cc,zz)+tx(m,376,`${M.n}より${big?'大きい':'小さい'}`,cc,24)};
  o+=cd(38,l,xa)+cd(318,l+1,xb)+tx(X0,Y+44,dec(M.N,M.k),SB,18)+tx(X0+W,Y+44,dec(M.N+1,M.k),SB,18)+tx(310,432,ok?`${R} は、この間にある！`:s>0?'もっと左にある':'もっと右にある',ok?GR:SB,ok?24:21);at('rtdh',(xa+xb)/2,Y-40)}
 $('rtd1').firstChild.innerHTML=o;sel('rtdb',NS.indexOf(M.n));setv('rtdi',M.i);
 const end=M.k===MX&&ok;put2('rtdeq',`<span>${R} ＝ ${cl('red',ok&&!M.go?dec(l,e):dec(M.N,M.k))}…</span><br><span>${ok||M.go?`${dec(l,e)} ＜ ${R} ＜ ${dec(l+1,e)}`:`${dec(M.N,M.k)} ＜ ${R} ＜ ${dec(M.N+1,M.k)}`}</span>`);
 const b=$('rtdgo');b.disabled=!ok||M.go||end;b.textContent=end?'小数第5位まで分かった！':ok?'わくの中を10倍に拡大する':'わくを正しい場所へ動かそう';
 put2('rtdp',`わくを左右に動かして、${R} がある場所をさがそう。左はしの2乗が${M.n}より小さく、右はしの2乗が${M.n}より大きければ、その間にあります。`);
 const G={2:'√{2} ＝ 1.41421356…（一夜一夜に人見ごろ）',3:'√{3} ＝ 1.7320508…（人並みにおごれや）',5:'√{5} ＝ 2.2360679…（富士山ろくオウム鳴く）'}[M.n];
 stk('rtdsay',[`正の数では、大きい数ほど2乗も大きくなります。${dec(l,e)} と ${dec(l+1,e)} を2乗して、${M.n} とくらべよう。`,`${dec(l,e)}² は${M.n}より小さく、${dec(l+1,e)}² は${M.n}より大きいので、${R} は<b>その間</b>にあります。小数第${e}位まで決まりました。`,`どこまで拡大しても、ちょうど${M.n}にはならず、小数は<b>終わりなく</b>続きます。<br>${G}`],end?2:ok?1:0)};
$('rtdgo').onclick=()=>{if(!side()&&M.k<MX)M.go=true};inp('rtdi',v=>{if(!M.go)M.i=v},g.live('i'));
dragOn('rtd1','rtdh',p=>{if(M.go)return;const v=clamp((p.x-X0)/W*10-.5,0,9);g.hold('i',v);M.i=Math.round(v);setv('rtdi',v,1)},null,()=>{g.free('i');setv('rtdi',M.i,1)});
animate($('rtd1'),step);
parts.roottwo={get:()=>({root:M.n,zoom:M.k,left:M.N,box:M.i}),start:d=>{if(d){M.n=d.root;M.k=d.zoom;M.N=d.left;M.i=d.box}M.z=0;M.go=false;M.f=1;g.clear();M.key='';setv('rtdi',M.i,1);step(0)}};
}

/* ---- 6. 有理数と無理数 ---- */
{
// w=0：わり算（a÷d を s けた進めた）、w=1：なかま分け
const M={w:0,a:3,d:7,s:0,e:0,set:[0,1,2,3,4,5],bin:[0,0,0,0,0,0],msg:-1,key:''},CX=190,CY=262,RR=124,P=[];let drag=-1,dx=0,dy=0;
// [数, 有理数か, 理由]
const Q=[['√{7}',0,'√{7} は、√を使わないと表せず、分数にもできません。'],['0.25',1,'0.25 ＝ [1/4] と、分数で表せます。'],['√{9}',1,'√{9} ＝ 3 ＝ [3/1] です。√がついていても、はずせるなら有理数です。'],['π',0,'円周率 π ＝ 3.14159… は、くり返しのないまま、終わりなく続きます。'],['−3',1,'−3 ＝ −[3/1] と、分数で表せます。整数は、みんな有理数です。'],['0.333…',1,'0.333… ＝ [1/3] です。同じ数字がくり返す小数は、分数で表せます。'],
 ['−√{5}',0,'−√{5} の√は、はずせません。分数にもできません。'],['[2/7]',1,'分数で表されているので、有理数です。'],['√{0.25}',1,'0.5 × 0.5 ＝ 0.25 なので、√{0.25} ＝ 0.5 ＝ [1/2] です。'],['√{10}',0,'10は、どんな分数の2乗にもなりません。√ははずせません。'],['0',1,'0 ＝ [0/1] と、分数で表せます。'],['√{8}',0,'√{8} ＝ 2√{2} で、√が残ります。分数にはできません。'],['−√{16}',1,'−√{16} ＝ −4 です。√をはずせるので、有理数です。'],['√{2}',0,'√{2} ＝ 1.41421… は、くり返しのないまま、終わりなく続きます。'],['1.7',1,'1.7 ＝ [17/10] と、分数で表せます。'],['√{3}',0,'√{3} ＝ 1.73205… は、くり返しのないまま、終わりなく続きます。']];
$('rte1').innerHTML='<g></g>'+rep(6,i=>`<rect id="rtec${i}" width="96" height="56" rx="12" fill="transparent" class="grab"/>`).join('');
pick('rteb',['わり算で調べる','なかま分け'],i=>M.w=i);
// わり算を進める。あまりが0になるか、前と同じあまりが出たら終わり
const run=()=>{const q=Math.floor(M.a/M.d),R=[M.a%M.d],D=[];let lp=-1;while(R.at(-1)&&lp<0){const t=R.at(-1)*10;D.push(Math.floor(t/M.d));const r=t%M.d;lp=r?R.indexOf(r):-1;R.push(r)}return{q,R,D,lp}};
const home=i=>[74+i%3*166+4,46+Math.floor(i/3)*72],slot=i=>{const b=M.bin[i],j=M.bin.slice(0,i).filter(v=>v===b).length;return[(b===1?24:322)+26+j%2*122,262+Math.floor(j/2)*66]};
const step=dt=>{let k;
 if(!M.w){const C=run(),n=C.D.length;M.e=to1(M.e,M.s,dt,1.6);k=['a',M.a,M.d,M.s,M.e,FV].join();if(k===M.key)return;M.key=k;
  const done=M.s===n,mv=M.e<M.s,sh=Math.floor(M.e+1e-6),lp=C.lp,pt=(r,R=RR)=>{const t=r/M.d*2*Math.PI-Math.PI/2;return[CX+R*Math.cos(t),CY+R*Math.sin(t)]},nr=M.d>10?17:20,loop=done&&!mv&&lp>=0;
  let o=card();
  for(let j=0;j<Math.ceil(M.e-1e-6);j++){const a=C.R[j],b=C.R[j+1],q=Math.min(1,M.e-j),c=loop&&j>=lp?GR:LT,A=pt(a),B=pt(b);let d;
   if(a===b){const u=pt(a,RR+1),v=[u[0]-CX,u[1]-CY].map(t=>t/RR),w=[-v[1],v[0]],s=[A[0]+v[0]*14+w[0]*16,A[1]+v[1]*14+w[1]*16],f=[A[0]+v[0]*18-w[0]*15,A[1]+v[1]*18-w[1]*15];d=`M${f1(s[0])} ${f1(s[1])}C${f1(s[0]+v[0]*44+w[0]*22)} ${f1(s[1]+v[1]*44+w[1]*22)} ${f1(f[0]+v[0]*44-w[0]*22)} ${f1(f[1]+v[1]*44-w[1]*22)} ${f1(f[0])} ${f1(f[1])}`}
   else{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/L,(B[1]-A[1])/L],m=[(A[0]+B[0])/2-u[1]*L*.13,(A[1]+B[1])/2+u[0]*L*.13],cut=(p,to,r)=>{const l=Math.hypot(to[0]-p[0],to[1]-p[1]);return[p[0]+(to[0]-p[0])/l*r,p[1]+(to[1]-p[1])/l*r]},s=cut(A,m,nr+4),f=cut(B,m,nr+9);d=`M${f1(s[0])} ${f1(s[1])}Q${f1(m[0])} ${f1(m[1])} ${f1(f[0])} ${f1(f[1])}`}
   o+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="5" pathLength="1" stroke-dasharray="${q.toFixed(3)} 2" ${q>=1?`marker-end="url(#rtem${c===GR?1:0})"`:''}/>`}
  const cur=C.R[sh],seen=new Set(C.R.slice(0,sh+1));for(let r=0;r<M.d;r++){const[x,y]=pt(r),on=seen.has(r),nw=r===cur,in2=loop&&C.R.indexOf(r)>=lp&&on;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${nr}" fill="${in2?GR:nw?LT:on?'#ffe0c2':'#fff'}" stroke="${in2?GR:on?LT:'#b9cbd5'}" stroke-width="3"/>`+tx(x,y+6.5,r,in2||nw?'#fff':on?LT:GY,18,'middle',0)}
  o+=tx(26,112,'今のあまり',SB,17,'start')+tx(66,148,cur,loop?GR:LT,32);
  // 右：計算の記録
  o+=tx(490,118,'計算の記録',SB,18)+rep(sh,j=>{const y=152+j*37,c=loop&&(C.R[j+1]===C.R[lp]&&j===n-1)?GR:INK;return tx(366,y,`${C.R[j]*10} ÷ ${M.d} ＝ `,INK,20,'start')+tx(492,y,C.D[j],PC,23,'middle')+tx(606,y,`あまり ${C.R[j+1]}`,c,19,'end')}).join('');
  if(!sh)o+=tx(490,170,`あまり ${C.R[0]} に0をつけて`,SB,18)+tx(490,200,`${C.R[0]*10} ÷ ${M.d} を計算しよう`,SB,18);
  // 上：小数。くり返す部分には線を引く
  const dg=C.D.slice(0,sh).join(''),hd=`${M.a} ÷ ${M.d} ＝ `,z=32,mid=dg.length?`${C.q}.`:`${C.q}`,rp=loop?dg.slice(lp):'',pr=loop?dg.slice(0,lp):dg,w=[hd,mid,pr,rp,loop?rp:'','…'].map(s=>mw(s,z)),fin=done&&!mv&&lp<0,tot=w[0]+w[1]+w[2]+w[3]+w[4]+(fin?0:w[5]);let x=310-Math.min(tot,580)/2;const sz=z*Math.min(1,580/tot),kk=sz/z,put1=(s,c,q)=>{const r=tx(x,58,s,c,f1(sz),'start');x+=q*kk;return r};
  o+=put1(hd,INK,w[0])+put1(mid,PC,w[1])+(pr?put1(pr,PC,w[2]):'');if(loop){const a=x;o+=put1(rp,GR,w[3]);o+=ln(a+3,70,x-3,70,GR,4);const b=x;o+=put1(rp,GR,w[4])+ln(b+3,70,x-3,70,GR,4)}if(!fin)o+=put1('…',SB,w[5]);
  $('rte1').firstChild.innerHTML=`<defs>${[LT,GR].map((c,i)=>`<marker id="rtem${i}" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="8" refY="8" orient="auto"><path d="M1 1L15 8L1 15Z" fill="${c}"/></marker>`).join('')}</defs>`+o;
  $('rteeq').hidden=false;put2('rteeq',`<span>[${M.a}/${M.d}] ＝ ${C.R[0]===0?C.q:done?lp<0?`${C.q}.${C.D.join('')}`:`${C.q}.${C.D.slice(0,lp).join('')}${cl('grn',C.D.slice(lp).join('').repeat(n-lp<3?3:1))}…`:'？'}</span>`);
  $('rtego').textContent=done&&n?'もう一度、最初から':!n?'整数になる（わり切れた）':'わり算を1けた進める';$('rtego').disabled=!n;
  stk('rtesay',[`前のあまりに0をつけて、また${M.d}でわる。これをくり返すのが、わり算の筆算です。あまりがどう変わるか、追いかけてみよう。`,`あまりが<b>0</b>になったので、ここで終わりです。このように終わりのある小数を<b>有限小数</b>といいます。`,`あまり<b>${C.R[Math.max(lp,0)]}</b>が、また出ました。ここから先は、同じ計算の<b>くり返し</b>です（<b>循環小数</b>）。${M.d}でわったあまりは${M.d}種類しかないので、いつかは必ず0になるか、同じあまりにもどります。`],mv||!done?0:lp<0?1:2)}
 else{rep(6,i=>{const T=i===drag?[dx,dy]:M.bin[i]?slot(i):home(i),e=P[i]??=[...T];for(const j of[0,1])e[j]=calm?T[j]:ease(e[j],T[j],dt,i===drag?32:11)});k=['b',M.set,M.bin,M.msg,drag,P.map(p=>p.map(f1)),FV].join();if(k===M.key)return;M.key=k;
  const left=M.bin.filter(v=>!v).length;let o=card();
  if(!left)o+=tx(310,112,'全部できた！',GR,34);else rep(6,i=>{if(M.bin[i]||i===drag){const[x,y]=home(i);o+=rc(x,y,96,56,'none','stroke="#b9cbd5" stroke-width="2.5" stroke-dasharray="6 6"',12)}});
  [[1,24,'有理数','分数で表せる数',NC,'#e3effb'],[2,322,'無理数','分数で表せない数',VI,'#efe6fb']].forEach(([b,x,n,s,c,f])=>o+=rc(x,190,274,244,f,`stroke="${c}" stroke-width="3.5"`,16)+tx(x+137,220,n,c,25)+tx(x+137,244,s,SB,16));
  const od=[0,1,2,3,4,5].sort((a,b)=>(a===drag)-(b===drag));for(const i of od){const[x,y]=P[i],q=Q[M.set[i]],c=M.bin[i]===1?NC:M.bin[i]?VI:INK;o+=(i===drag?rc(x+3,y+6,96,56,'#233b47','opacity=".18"',12):'')+rc(x,y,96,56,'#fff',`stroke="${c}" stroke-width="${M.bin[i]?3:3.5}"`,12)+tx(x+48,y+(q[0][0]==='['?37:37),q[0],c,q[0][0]==='['?24:q[0].length>8?21:25,'middle',0)}
  $('rte1').firstChild.innerHTML=o;$('rteeq').hidden=true;$('rtego').disabled=false;$('rtego').textContent='別の数にする';
  const m=M.msg,q=m<0?0:Q[M.set[Math.abs(m)%10]];put2('rtesay',m<0?'整数 @a と、0でない整数 @b を使って、分数 [@a/@b] の形に表せる数が<b>有理数</b>、表せない数が<b>無理数</b>です。無理数を小数にすると、くり返しのないまま、終わりなく続きます。':`<b>${m>=10?'おしい！':'正解！'}</b>　${q[2]}`)}
 rep(6,i=>{const e=$('rtec'+i);e.style.display=M.w&&!M.bin[i]?'':'none';if(M.w){e.setAttribute('x',f1(P[i][0]));e.setAttribute('y',f1(P[i][1]))}});
 sel('rteb',M.w);$('rter0').hidden=!!M.w;put2('rtep',M.w?'数のカードを指で動かして、有理数と無理数に分けよう。':`${M.a} ÷ ${M.d} を小数にします。ボタンを押して、あまりがどう変わるかを見よう。`);
 $('rteao').textContent=M.a;$('rteco').textContent=M.d;setv('rtea',M.a);setv('rtec',M.d)};
let ox=0,oy=0;rep(6,i=>dragOn('rte1','rtec'+i,p=>{dx=clamp(p.x-ox,4,520);dy=clamp(p.y-oy,4,390)},p=>{drag=i;ox=p.x-P[i][0];oy=p.y-P[i][1];dx=P[i][0];dy=P[i][1]},()=>{const x=dx+48,y=dy+28;drag=-1;if(y>180){const b=x<310?1:2;if((b===1)===!!Q[M.set[i]][1]){M.bin[i]=b;M.msg=i}else M.msg=10+i}}));
$('rtego').onclick=()=>{if(!M.w){const n=run().D.length;if(M.s>=n){M.s=0;M.e=0}else M.s++}else{const t=JSON.stringify(M.set);let L;do{L=rep(Q.length,i=>i).sort(()=>Math.random()-.5).slice(0,6)}while(![3,4].includes(L.filter(i=>Q[i][1]).length)||JSON.stringify(L)===t);M.set=L;M.bin=rep(6,()=>0);M.msg=-1;P.length=0}};
const z0=()=>{M.s=0;M.e=0};inp('rtea',v=>{if(v!==M.a){M.a=v;z0()}});inp('rtec',v=>{if(v!==M.d){M.d=v;z0()}});
animate($('rte1'),step);
parts.rational={get:()=>({way:M.w,top:M.a,bottom:M.d,steps:M.s,cards:[...M.set],bins:[...M.bin]}),start:d=>{if(d){M.w=d.way;M.a=d.top;M.d=d.bottom;M.s=d.steps;M.set=[...d.cards];M.bin=[...d.bins]}M.e=M.s;M.msg=-1;drag=-1;P.length=0;M.key='';setv('rtea',M.a,1);setv('rtec',M.d,1);step(0)}};
}

/* ---- 7. 近似値と誤差 ---- */
{
// L：本当の長さ cm、u：1目もり cm
const M={L:12.37,u:.1,key:''},g=glide(),S=37,X0=34,X=v=>X0+v*S,US=[1,.1];
$('rtf1').innerHTML='<g></g>'+hit('rtfh1',36)+hit('rtfh2',36);
pick('rtfu',['1cmの目もり','1mmの目もり'],i=>M.u=US[i]);
const setL=v=>{M.L=Math.round(clamp(v,5,13.6)*100)/100},rd=()=>Math.round(+(M.L/M.u).toFixed(6)),fx=(n,u=M.u)=>u===1?''+n:(n/10).toFixed(1);
const step=dt=>{const n=rd(),m=n*M.u,gk=g.step({L:M.L,m},dt),k=[gk,M.L,M.u,FV].join();if(k===M.key)return;M.key=k;const L=g.V.L,mm=M.u<1;let o=card();
  // 鉛筆（左はしが0、しんの先が長さ）
  const y=62,x=X(L);o+=rc(X0,y-15,16,30,'#f09aa8','stroke="#b9596a" stroke-width="2"',4)+rc(X0+14,y-15,14,30,'#c9d2d8','stroke="#7f8f99" stroke-width="2"',1)+rc(X0+28,y-15,x-48-X0-28,30,'#2f9e6e','stroke="#1b6b48" stroke-width="2"',0)+ln(X0+29,y-5,x-49,y-5,'#56bd90',3)+pg([[x-48,y-15],[x-14,y-4.5],[x-14,y+4.5],[x-48,y+15]],'#f3d3a2','stroke="#b98a4a" stroke-width="2" stroke-linejoin="round"')+pg([[x-15,y-4.8],[x,y],[x-15,y+4.8]],'#3b3f45');
  // ものさし
  o+=rc(X0-14,92,S*15+26,58,'#fff3c4','stroke="#c9a94a" stroke-width="2.5"',6);for(let i=0;i<=150;i++){const cm=i%10===0,h=cm?20:i%5===0?15:10;if(cm||mm)o+=`<path d="M${f1(X(i/10))} 93v${h}" stroke="${INK}" stroke-width="${cm?2.4:1.1}"/>`}for(let i=0;i<=15;i++)o+=tx(X(i),139,i,INK,17,'middle',0);
  o+=ln(x,y+8,x,92,PC,2.5)+knob(x+36,y,PC);
  // 拡大図：となりの目もりまで
  const c=g.V.m,W=200,U=v=>310+(v-c)/M.u*W,Y=318;o+=pg([[x-6,150],[x+6,150],[590,206],[30,206]],'#d9edf8')+rc(24,204,572,226,'#fff',`stroke="#a9c8d8" stroke-width="3"`,16)+tx(44,234,'先のところを拡大',SB,17,'start');
  o+=rc(U(m-M.u/2),Y-20,W,40,'#8fd0a5','fill-opacity=".55"',0)+ln(44,Y,576,Y,INK,3.5);
  for(let i=-2;i<=2;i++){const v=m+i*M.u,p=U(v);if(p>50&&p<570)o+=ln(p,Y-16,p,Y+16,INK,4)+tx(p,Y+52,fx(n+i),i?SB:GR,i?22:30)}
  for(const s of[-1,1]){const p=U(m+s*M.u/2);if(p>50&&p<570)o+=`<circle cx="${f1(p)}" cy="${Y}" r="8" fill="${s<0?GR:'#fff'}" stroke="${GR}" stroke-width="4"/>`+tx(p,Y+48,(m+s*M.u/2).toFixed(mm?2:1),GR,18)}
  o+=tx(310,Y+92,`緑の範囲なら、どこでも「${fx(n)}cm」と読む`,GR,20);const q=clamp(U(L),40,580);o+=ln(q,Y-44,q,Y,PC,4)+knob(q,Y-60,PC)+tx(q+(q>400?-30:30),Y-54,'本当の長さ',PC,18,q>400?'end':'start');
  $('rtf1').firstChild.innerHTML=o;at('rtfh1',x+36,y);at('rtfh2',q,Y-60);
  const er=+(m-M.L).toFixed(2);put2('rtfeq',`<span>近似値 ${cl('grn',fx(n)+'cm')}</span><br><span>${(m-M.u/2).toFixed(mm?2:1)} ≦ @a ＜ ${(m+M.u/2).toFixed(mm?2:1)}</span>`);
  put2('rtfsay',`いちばん近い目もりで読んだ値が<b>近似値</b>、真の値とのずれが<b>誤差</b>です。<br>誤差 ＝ ${fx(n)} − ${M.L.toFixed(2)} ＝ <b>${er<0?'−':''}${Math.abs(er).toFixed(2)}</b>（cm）<br>目もりが細かいほど、真の値 @a の範囲は<b>せまく</b>なります。`);$('rtflo').textContent=M.L.toFixed(2)+'cm';sel('rtfu',US.indexOf(M.u));setv('rtfl',M.L)};
inp('rtfl',setL);
let of=0,m0=0;dragOn('rtf1','rtfh1',p=>setL((p.x-of-X0)/S),p=>of=p.x-X(M.L));dragOn('rtf1','rtfh2',p=>setL(m0+(p.x-of)/200*M.u),p=>{of=p.x;m0=M.L});
animate($('rtf1'),step);
parts.approx={get:()=>({len:M.L,unit:M.u}),start:d=>{if(d){M.L=d.len;M.u=d.unit}g.clear();M.key='';setv('rtfl',M.L,1);step(0)}};
}

/* ---- 8. √の中を簡単に ---- */
{
// n：大きい正方形の面積、k：1辺を何等分するか
const M={n:12,k:1,t:0,key:''},g=glide(),S=280,X0=170,Y0=88,NS=[8,12,18,20,48,72],best=n=>{let b=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)b=i;return b};
$('rtg1').innerHTML='<g></g>'+hit('rtgh',38);pick('rtgb',NS,i=>{M.n=NS[i];M.k=1;setv('rtgk',1,1)});
const step=dt=>{const k=M.k,n=M.n,c=n/(k*k),ok=Number.isInteger(c),fin=ok&&k>1&&k===best(n);M.t=to1(M.t,+(ok&&k>1),dt,4);const gk=g.step({e:1/k},dt),kk=[gk,n,k,M.t,FV].join();if(kk===M.key)return;M.key=kk;const e=g.V.e,t=sm(M.t);let o=card();
 o+=rc(X0,Y0,S,S,ok&&k>1?fin?'#bfe5cb':'#cfe6f7':k===1?'#b9dcf5':'#dfe7eb','',2);
 const cuts=[];for(let i=1;i*e<.999&&i<14;i++)cuts.push(i*e*S);for(const p of cuts)o+=`<path d="M${f1(X0+p)} ${Y0}v${S}M${X0} ${f1(Y0+p)}h${S}" stroke="#f3f8fa" stroke-width="${f1(3+t*7)}"/><path d="M${f1(X0+p)} ${Y0}v${S}M${X0} ${f1(Y0+p)}h${S}" stroke="${ok?NC:GY}" stroke-width="${f1(2.5*(1-t)+.01)}" stroke-dasharray="7 6"/>`;
 o+=rc(X0,Y0,S,S,'none',`stroke="${ok?NC:GY}" stroke-width="3.5"`,2)+ln(X0,Y0+S,X0+S,Y0+S,PC,7);
 const w=S/k,z=Math.min(30,w*.46);
 if(k===1)o+=tx(X0+S/2,Y0+S/2+12,`面積 ${n}`,NC,36);else if(ok)for(let i=0;i<k;i++)for(let j=0;j<k;j++)o+=tx(X0+(i+.5)*w,Y0+(j+.5)*w+z*.36,c,fin?GR:NC,z,'middle',0);else o+=tx(X0+S/2,Y0+S/2+2,`1つ分 ${n}÷${k*k}`,SB,26)+tx(X0+S/2,Y0+S/2+38,'整数にならない',SB,24);
 // 上の辺：小さい正方形の1辺ずつ
 if(ok&&k>1)for(let i=0;i<k;i++)o+=ln(X0+i*w+6,Y0,X0+(i+1)*w-6,Y0,PC,7);
 if(ok&&k>1)for(let i=0;i<k;i++)o+=tx(X0+(i+.5)*w,Y0-34,c===1?'1':`√{${c}}`,PC,Math.min(27,w*.44));
 o+=brk(X0,X0+S,Y0+S+12,1,PC)+tx(X0+S/2,Y0+S+58,`1辺 √{${n}}`,PC,27)+knob(X0+e*S,Y0,PC);
 $('rtg1').firstChild.innerHTML=o;at('rtgh',X0+e*S,Y0);sel('rtgb',NS.indexOf(n));$('rtgko').textContent=k===1?'分けない':k+'等分';setv('rtgk',k);
 put2('rtgeq',k===1?`<span>√{${n}}</span><br><span class="rth">√</span>`:ok?`<span>√{${n}} ＝ √{${k}²×${c}}</span><br><span>＝ ${cl(fin?'grn':'red',c===1?k:`${k}√{${c}}`)}</span>`:`<span>${n} ÷ ${k}² ＝ ${n%(k*k)*1000%(k*k)?(Math.floor(c*100)/100).toFixed(2)+'…':+c.toFixed(3)}</span><br><span class="rth">√</span>`);
 stk('rtgsay',[`面積${n}の正方形の1辺は √{${n}} です。1辺を @k 等分すると、小さい正方形が @k² 個できます。`,`1つ分の面積が整数にならないので、この分け方では√の中を簡単にできません。${n} を<b>わり切れる「2乗の数」</b>（4、9、16、25、36）をさがそう。`,`面積${ok?c:0}の小さい正方形に分かれて、1辺は √{${ok?c:0}} の${k}つ分。だから √{${n}} ＝ ${k}√{${ok?c:0}} です。でも、${ok?c:0} はまだ2乗の数でわり切れるので、<b>もっと簡単に</b>できます。`,`面積${ok?c:0}の小さい正方形に分かれました。1辺は √{${ok?c:0}} の${k}つ分なので、<b>√{${n}} ＝ ${k}√{${ok?c:0}}</b>。√の中の ${k}² が、外に出て ${k} になりました。`],k===1?0:!ok?1:fin?3:2)};
inp('rtgk',v=>M.k=v,v=>v===null?g.free('e'):g.hold('e',1/v));dragOn('rtg1','rtgh',p=>{const e=clamp((p.x-X0)/S,1/6,1);g.hold('e',e);M.k=rep(6,i=>i+1).reduce((b,i)=>Math.abs(1/i-e)<Math.abs(1/b-e)?i:b);setv('rtgk',M.k,1)},null,()=>g.free('e'));
animate($('rtg1'),step);
parts.rootinside={get:()=>({area:M.n,cut:M.k}),start:d=>{if(d){M.n=d.area;M.k=d.cut}g.clear();const c=M.n/M.k**2;M.t=+(M.k>1&&Number.isInteger(c));M.key='';setv('rtgk',M.k,1);step(0)}};
}

/* ---- 9. たし算 ---- */
{
const M={a:0,b:1,s:false,t:0,key:''},g=glide(),S=60,X0=36,X=v=>X0+v*S,NS=[2,3,5,8,12,18,20],BC=VI,sp=n=>{let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return[k,n/(k*k)]},tr=v=>{const r=Math.sqrt(v[0])+(v[1]?Math.sqrt(v[1]):0);return Number.isInteger(r)?''+r:(Math.floor(r*1000)/1000).toFixed(3)+'…'};
$('rth1').innerHTML='<g></g>'+hit('rthh1',32)+hit('rthh2',32);
const nm=([k,m])=>`${k>1?k:''}√{${m}}`;
const step=dt=>{const A=NS[M.a],B=NS[M.b];M.t=to1(M.t,+M.s,dt,1.3);const gk=g.step({a:Math.sqrt(A),b:Math.sqrt(B),r:Math.sqrt(A+B)},dt),k=[gk,A,B,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;const{a,b,r}=g.V,[p,m]=sp(A),[q,n]=sp(B),same=m===n,H1=36,Y1=92,Y2=212,Y3=322;let o=card();
 const bar=(x,w,y,f,s,z=22)=>rc(x+1,y,w-2,H1,f,`stroke="#fff" stroke-width="2"`,7)+(s&&w>30?tx(x+w/2,y+26,s,'#fff',z,'middle',0):'');
 o+=bar(X0,a*S,Y1,LT,`√{${A}}`)+bar(X(a),b*S,Y1,BC,`√{${B}}`)+ln(X(a),Y1-8,X(a),Y1+H1,LT,3)+ln(X(a+b),Y1-8,X(a+b),Y1+H1,BC,3)+knob(X(a),Y1-26,LT,17)+knob(X(a+b),Y1-26,BC,17);
 o+=tx(X0,Y1-20,'つなぐ',SB,18,'start');
 // √(a+b) の棒とくらべる
 o+=ln(X(a+b),Y1+H1+6,X(a+b),Y2-38,GY,3,ds)+ln(X(a+b),Y2-4,X(a+b),Y2+H1,GY,3,ds)+(X(a+b)<470?tx(X(a+b)+16,Y1+26,tr([A,B]),SB,20,'start')+tx(X(a+b)+16,Y2+26,tr([A+B]),SB,20,'start'):'')+bar(X0,r*S,Y2,'#7d8f9a',`√{${A+B}}`)+brk(X(r)+2,X(a+b)-2,Y2+H1+2,1,PC)+tx((X(r)+X(a+b))/2,Y2+27,'たりない',PC,Math.min(20,(a+b-r)*S/4.3))+tx(X0,Y2-14,`根号の中どうしをたした √{${A}＋${B}} ＝ ${sqi(A+B)?`√{${A+B}} ＝ ${Math.sqrt(A+B)}`:`√{${A+B}}`}`,SB,18,'start');
 // 同じ長さの棒に分ける
 if(M.t>0){const t=M.t,d=sm(clamp(t/.45,0,1)),u=sm(clamp((t-.5)/.4,0,1)),y=mix(Y1,Y3,d),gp=u*7,L=[...rep(p,()=>[m,same?GR:LT]),...rep(q,()=>[n,same?GR:BC])];let x=0;
  if(d<1)o+=bar(X0,a*S,y,LT,`√{${A}}`)+bar(X(a),b*S,y,BC,`√{${B}}`);else{o+=tx(X0,Y3-14,same?'同じ長さの棒にそろった':'棒の長さがちがう',same?GR:SB,18,'start');for(const[v,c]of L){const w=Math.sqrt(v)*S;o+=bar(X0+x+gp/2,w-gp,Y3,c,`√{${v}}`,21);x+=w}
   if(u>=1)o+=brk(X0+2,X0+x-2,Y3+H1+6,1,same?GR:GY)+tx(clamp(X0+x/2,200,420),Y3+H1+54,same?`√{${m}} が ${p+q}本で　${p+q}√{${m}}`:`${nm([p,m])} と ${nm([q,n])} は、まとめられない`,same?GR:SB,same?30:23)}}
 else o+=rc(X0,Y3,548,H1,'none','stroke="#b9cbd5" stroke-width="2.5" stroke-dasharray="7 7"',8)+tx(310,Y3+25,'ボタンを押すと、ここで棒を分けます',GY,17);
 $('rth1').firstChild.innerHTML=o;at('rthh1',X(a),Y1-26);at('rthh2',X(a+b),Y1-26);
 const D=M.t>=1,mid=p>1||q>1,ex=`${nm([p,m])} ＋ ${nm([q,n])}`;put2('rtheq',`<span>${cl('org',`√{${A}}`)} ＋ ${cl('vio',`√{${B}}`)}${D?mid?` ＝ ${ex}`:'':' ＝ ？'}</span><br><span${D?'':' class="rth"'}>${same?`＝ ${cl('grn',`${p+q}√{${m}}`)}`:'<small>これ以上まとめられない</small>'}</span>`);
 $('rthao').innerHTML=H(`√{${A}}`);$('rthbo').innerHTML=H(`√{${B}}`);setv('rtha',M.a);setv('rthb',M.b);$('rthgo').textContent=M.s?'分ける前に戻す':'同じ長さの棒に分けてみる';
 stk('rthsay',[`√{${A}} ＋ √{${B}} の長さは ${tr([A,B])}、√{${A+B}} の長さは ${tr([A+B])} です。<b>√の中の数どうしをたしてはいけません</b>。`,`${mid?`√の中を簡単にすると、どちらも √{${m}} の棒でできています。`:'どちらも同じ長さの棒です。'}文字式の ${p>1?p:''}@x＋${q>1?q:''}@x ＝ ${p+q}@x と同じように、<b>√の中が同じ</b>なら、本数をたしてまとめられます。`,`√{${m}} と √{${n}} は、長さがちがう棒です。文字式の @x＋@y と同じで、<b>まとめられません</b>。√{2} と √{8}、√{3} と √{12} の組み合わせも試してみよう。`],M.s?same?1:2:0)};
const rs=()=>{M.s=false;M.t=0};$('rthgo').onclick=()=>{M.s=!M.s;if(!M.s)M.t=0};inp('rtha',v=>{if(v!==M.a){M.a=v;rs()}});inp('rthb',v=>{if(v!==M.b){M.b=v;rs()}});
const nr=v=>NS.reduce((b,n,i)=>Math.abs(Math.sqrt(n)-v)<Math.abs(Math.sqrt(NS[b])-v)?i:b,0),mv=(k,v)=>{v=clamp(v,Math.sqrt(2),Math.sqrt(20));g.hold(k,v);const i=nr(v);if(i!==M[k]){M[k]=i;rs()}},fr=()=>{g.free('a','b');setv('rtha',M.a,1);setv('rthb',M.b,1)};
dragOn('rth1','rthh1',p=>mv('a',(p.x-X0)/S),null,fr);dragOn('rth1','rthh2',p=>mv('b',(p.x-X0)/S-g.V.a),null,fr);
animate($('rth1'),step);
parts.rootadd={get:()=>({left:M.a,right:M.b,split:M.s}),start:d=>{if(d){M.a=d.left;M.b=d.right;M.s=d.split}g.clear();M.t=+M.s;M.key='';setv('rtha',M.a,1);setv('rthb',M.b,1);step(0)}};
}

/* ---- 10. √が自然数になる数 ---- */
{
// w=0：かける、w=1：わる。N：もとの数。x：かけた（わった）素数の一覧
const M={w:0,N:12,x:[],key:''},P={},PR=[2,3,5,7],NS=[12,18,24,45,54,60],CW=46;
const ex=(n,p)=>{let c=0;while(n%p===0){n/=p;c++}return c},num=p=>M.x.filter(v=>v===p).length,prod=()=>M.x.reduce((a,b)=>a*b,1);
pick('rtib',['@n をかける','@n でわる'],i=>{M.w=i;M.x=[]});pick('rtin',NS,i=>{M.N=NS[i];M.x=[]});$('rtic').innerHTML=PR.map(p=>`<button data-p="${p}"></button>`).join('');
const can=p=>M.w?num(p)<ex(M.N,p):M.x.length<4&&ex(M.N,p)+num(p)<6,add=p=>{if(can(p))M.x.push(p)},del=p=>{const i=M.x.lastIndexOf(p);if(i>=0)M.x.splice(i,1)};
// カードの位置。同じ素数は同じ行に並べ、2枚ずつ組にする
const lay9=()=>{const L=[],rows=PR.filter(p=>ex(M.N,p)+(M.w?0:num(p))>0),st=rows.length>3?66:82,y0=rows.length>3?76:88;rows.forEach((p,r)=>{const e=ex(M.N,p),c=num(p),y=y0+r*st;for(let i=0;i<e+(M.w?0:c);i++){const out=M.w&&i>=e-c,j=i-(e-c);L.push({id:p+'-'+i,p,y,out,add:!M.w&&i>=e,x:out?540-(c-1-j)*52:92+Math.floor(i/2)*118+i%2*(CW+4)})}});return{L,rows,st,y0}};
const step=dt=>{const{L,rows,st,y0}=lay9(),ids=new Set(L.map(c=>c.id));for(const i in P)if(!ids.has(i))delete P[i];for(const c of L){const e=P[c.id]??=[c.add?590:c.x,c.y];e[0]=calm?c.x:ease(e[0],c.x,dt,10);e[1]=calm?c.y:ease(e[1],c.y,dt,10)}
 const k=[M.w,M.N,M.x,L.map(c=>P[c.id].map(f1)),FV].join();if(k===M.key)return;M.key=k;
 const n=prod(),V=M.w?M.N/n:M.N*n,ok=sqi(V),R=Math.sqrt(V),mnn=PR.reduce((a,p)=>a*(ex(M.N,p)%2?p:1),1),odd=rows.filter(p=>(ex(M.N,p)+(M.w?-num(p):num(p)))%2);
 let o=card()+tx(310,48,M.w?`${M.N} ÷ @n　（@n ＝ ${n}）`:`${M.N} × @n　（@n ＝ ${n}）`,INK,28);
 rows.forEach((p,r)=>{const c=ex(M.N,p)+(M.w?-num(p):num(p)),y=y0+r*st;for(let j=0;j<Math.ceil(c/2);j++){const f=c>=j*2+2;o+=rc(86+j*118,y-4,CW*2+16,CW+14,f?'#cdebd6':'#fdeeda',`stroke="${f?GR:LT}" stroke-width="3" ${f?'':'stroke-dasharray="7 6"'}`,13)}
  const h=Math.floor(c/2);if(h&&c%2===0)o+=tx(80+h*118+16,y+36,`→ 外に ${rep(h,()=>p).join('×')}`,GR,23,'start')});
 for(const c of L){const[x,y]=P[c.id];o+=`<g ${c.add||M.w?'data-c="1" style="cursor:pointer"':''} opacity="${c.out?.75:1}">`+rc(x,y,CW,CW+6,c.add||c.out?'#ffd9b0':'#fff',`stroke="${c.add||c.out?LT:INK}" stroke-width="3"`,9)+tx(x+CW/2,y+36,c.p,c.add||c.out?LT:INK,29,'middle',0)+'</g>'}
 o+=rc(60,346,500,82,ok?'#e2f4e7':'#fff',`stroke="${ok?GR:'#b9cbd5'}" stroke-width="3"`,16)+(ok?tx(310,398,`√{${V}} ＝ ${R}${R>1?`　（${(()=>{const F=[];let v=R;for(const p of PR)while(v%p===0){F.push(p);v/=p}return F.length>1?F.join('×'):'全部ペア'})()}）`:''}`,GR,32):tx(310,395,`${odd.join(' と ')} が、1枚${odd.length>1?'ずつ':''}あまっている`,LT,26));
 $('rti1').innerHTML=o;sel('rtib',M.w);sel('rtin',NS.indexOf(M.N));$('rtic').querySelectorAll('button').forEach(b=>{const p=+b.dataset.p;b.textContent=(M.w?'÷':'×')+p;b.disabled=!can(p)});
 put2('rtip',M.w?'もとの数を素因数分解したカードです。カードをタップして取りのぞき、残りを全部ペアにしよう。':'もとの数を素因数分解したカードです。素数のカードを足して、全部ペアにしよう。足したカードは、タップするともどせます。');put2('rtiq',M.w?'わる素数をえらぶ':'かける素数をえらぶ');
 put2('rtieq',M.w?`<span>√{[${M.N}/@n]} <small>が自然数になる</small> @n</span><br><span>√{[${M.N}/${n}]} ＝ ${ok?cl('grn',`√{${V}} ＝ ${R}`):`√{${V}}`}</span>`:`<span>√{${M.N}@n} <small>が自然数になる</small> @n</span><br><span>√{${M.N}×${n}} ＝ ${ok?cl('grn',`√{${V}} ＝ ${R}`):`√{${V}}`}</span>`);
 stk('rtisay',[`√は、中が<b>何かの2乗</b>になるとはずれます。同じ素数2枚の組から、1つが√の外に出ます。あまったカード${M.w?'を、取りのぞいて':'に、相手を足して'}みよう。`,`全部ペアになって、√がはずれました！　あてはまる自然数のうち、<b>最も小さい @n は ${mnn}</b> です。`,`√ははずれましたが、@n ＝ ${n} は最小ではありません。${M.w?'必要のないカード':'もともとペアだったカードに足した分'}をもどして、<b>最も小さい @n</b> をさがそう。`],!ok?0:n===mnn?1:2)};
$('rtic').onclick=e=>{const b=e.target.closest('button');if(b)add(+b.dataset.p)};// カードのタップ。動いている途中でも取りこぼさないように、押した場所で調べる
$('rti1').addEventListener('click',e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform($('rti1').getScreenCTM().inverse()),c=lay9().L.find(c=>{const q=P[c.id];return q&&p.x>q[0]-3&&p.x<q[0]+CW+3&&p.y>q[1]-3&&p.y<q[1]+CW+9});if(c&&(M.w||c.add))(M.w&&!c.out?add:del)(c.p)});
animate($('rti1'),step);
parts.rootint={get:()=>({way:M.w,num:M.N,list:[...M.x]}),start:d=>{if(d){M.w=d.way;M.N=d.num;M.x=[...d.list]}for(const i in P)delete P[i];M.key='';step(0)}};
}

/* ---- 11. 面積を2倍にするには ---- */
{
// w=0：もとのピザの何倍か（k：半径の倍率、m：めざす面積の倍率）、w=1：A と B をあわせた面積（r：半径 cm）
const M={w:0,k:1.2,m:2,a:2,b:3,r:2.5,key:''},g=glide(),K0=1,K1=2.2,R1=6,U0=72,U1=23,CX=430,CY=222,TS=[2,3,4];
$('rtm1').innerHTML='<g></g>'+hit('rtmh',38);
pick('rtmb',['面積を何倍かにする','2枚分を1枚にする'],i=>{M.w=i;sl(1)});pick('rtmt',TS.map(t=>t+'倍'),i=>M.m=TS[i]);
const goal=()=>Math.sqrt(M.w?M.a**2+M.b**2:M.m),cur=()=>M.w?M.r:M.k,lo=()=>M.w?2:1,hi=()=>M.w?R1:K1,sl=f=>setv('rtmk',(cur()-lo())/(hi()-lo()),f);
// 答えの近くでは、ぴったりの値に吸いつく
const setK=v=>{v=clamp(v,lo(),hi());const G=goal(),x=Math.abs(v-G)<(M.w?.06:.018)?G:M.w?Math.round(v*10)/10:Math.round(v*100)/100;if(M.w)M.r=x;else M.k=x};
// ピザ。同じ絵を、半径 R に合わせて大きさだけ変える
const PP=[[0,-.08],[.44,-.3],[.42,.27],[-.05,.52],[-.5,.22],[-.42,-.32],[.02,-.62]],BS=[[.2,.1],[-.22,-.02],[.22,-.52],[-.28,.55],[.2,.62],[-.66,-.04],[.66,.02]];
const pizza=(x,y,R)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${(R/100).toFixed(4)})"><circle r="100" fill="#d99a4e"/><circle r="97" fill="#e8b468"/><circle r="86" fill="#d4512a"/><circle r="82" fill="#ffd66e"/>${PP.map(([a,b])=>`<circle cx="${a*100}" cy="${b*100}" r="14" fill="#c23b2a"/><circle cx="${a*100-3}" cy="${b*100-4}" r="8" fill="#d6574a"/>`).join('')}${BS.map(([a,b],i)=>`<ellipse cx="${a*100}" cy="${b*100}" rx="8" ry="4" fill="#4d9a4a" transform="rotate(${i*50} ${a*100} ${b*100})"/>`).join('')}</g>`;
const rad=(x,y,R,t,z=22,h=0)=>ln(x,y,x+R,y,PC,5)+`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="${PC}"/>`+(()=>{const w=lay(''+t,0,0,z,PC).w+14;return rc(x+R/2-w/2-h,y-z-12,w,z+8,'#fff','fill-opacity=".93"',8)})()+tx(x+R/2-h,y-10,t,PC,z);
const step=dt=>{const w=M.w,G=goal(),v0=cur(),ok=Math.abs(v0-G)<1e-9,gk=g.step(w?{r:M.r,a:M.a,b:M.b}:{k:M.k},dt),k=[w,gk,M.k,M.r,M.m,M.a,M.b,FV].join();if(k===M.key)return;M.key=k;
 const V=g.V,n=w?M.a**2+M.b**2:M.m,area=ok?''+n:(v0*v0).toFixed(w?2:2).replace(/\.?0+$/,''),nm=ok?sqi(n)?''+Math.sqrt(n):`√{${n}}`:w?mn(+v0.toFixed(1)):''+ +v0.toFixed(2),c=ok?GR:SB;let o=card(),R;
 if(!w){R=V.k*U0;const bx=196,bw=34,by=372,un=62;
  o+=tx(98,72,'もとのピザ',INK,20)+pizza(98,178,U0)+rad(98,178,U0,'1',24)+tx(98,292,'面積 1',NC,24);
  // 面積の棒。もとのピザ1枚分ずつ目もりをつける
  o+=rc(bx,by-un*4.84,bw,un*4.84,'#fff',`stroke="#a9c8d8" stroke-width="3"`,4)+rc(bx+2,by-un*V.k**2,bw-4,un*V.k**2,ok?'#6cc08a':'#7db9e8','',2);for(let i=1;i<5;i++)o+=ln(bx,by-un*i,bx+bw,by-un*i,INK,2)+(i===M.m?'':tx(bx+bw+8,by-un*i+7,i,SB,18,'start'));o+=ln(bx-6,by-un*M.m,bx+bw+6,by-un*M.m,GR,6)+tx(bx+bw+10,by-un*M.m+8,M.m,GR,25,'start')+tx(bx+bw/2,by+30,'面積',NC,18)}
 else{R=V.r*U1;const xa=126,ra=V.a*U1,rb=V.b*U1,ya=207-(ra+rb+15)+ra,yb=ya+ra+rb+30;o+=pizza(xa,ya,ra)+rad(xa,ya,ra,M.a,19)+tx(xa-ra-14,ya+7,'A',INK,22)+pizza(xa,yb,rb)+rad(xa,yb,rb,M.b,19)+tx(xa-rb-14,yb+7,'B',INK,22)+tx(xa,ya+ra+25,'＋',INK,26);
  o+=tx(xa,438,`${M.a**2}π＋${M.b**2}π ＝ ${n}π`,NC,22)}
 o+=(ok?`<circle cx="${CX}" cy="${CY}" r="${f1(R+7)}" fill="none" stroke="${GR}" stroke-width="7"/>`:'')+pizza(CX,CY,R)+rad(CX,CY,R,nm,28,Math.max(0,58-R/2))+knob(CX+R,CY,PC)+tx(CX,Math.min(436,CY+R+48),`面積 ${area}${w?'π':''}${ok?'　ぴったり！':''}`,ok?GR:NC,27);
 $('rtm1').firstChild.innerHTML=o;at('rtmh',CX+R,CY);sel('rtmb',w);sel('rtmt',TS.indexOf(M.m));$('rtmr0').hidden=!!w;$('rtmr1').hidden=!w;sl();
 $('rtmao').textContent=M.a+'cm';$('rtmco').textContent=M.b+'cm';setv('rtma',M.a);setv('rtmc',M.b);put('rtmkl',w?'1枚のピザの半径':'新しいピザの半径');$('rtmko').innerHTML=H(nm+(w?'cm':'倍'));
 put2('rtmp',w?'AとBの2枚分と、面積が同じになる1枚のピザを作ろう。○を左右に動かして、半径を変えます。':`○を左右に動かして、面積がもとのピザの<b>${M.m}倍</b>になる半径をさがそう。`);
 put2('rtmeq',w?`<span>π×${M.a}²＋π×${M.b}² ＝ ${cl('blu',n+'π')}</span><br><span>π×${ok&&!sqi(n)?`(${cl('red',nm)})`:cl('red',nm)}² ＝ ${cl(ok?'grn':'blu',area+'π')}</span>`:`<span><small>半径</small> ${cl('red',nm)}倍</span><br><span><small>面積</small> ${ok&&!sqi(n)?`(${nm})`:nm}² ＝ ${cl(ok?'grn':'blu',area)}倍</span>`);
 const sp2=(()=>{let q=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)q=i;return q>1&&!sqi(n)?` ＝ ${q}√{${n/(q*q)}}`:''})(),sg=v0<G?'まだ<b>小さい</b>ので、半径を長くしよう。':'もう<b>大きすぎる</b>ので、半径を短くしよう。';
 stk('rtmsay',w?[`円の面積は π×半径² です。1枚のピザの面積が ${n}π になる半径をさがします。${sg}`,`半径を @r とすると、π@r² ＝ ${n}π なので、@r² ＝ ${n}。半径は正の数だから、<b>${sqi(n)?Math.sqrt(n):`√{${n}}${sp2}`} cm</b> です。${M.a}＋${M.b} ＝ ${M.a+M.b}（cm）では、大きくなりすぎます。`]
  :[`半径を @k 倍にすると、面積は @k² 倍になります。${sg}`,`面積が${M.m}倍になるのは、@k² ＝ ${M.m} のとき。だから、半径は <b>${sqi(M.m)?Math.sqrt(M.m):`√{${M.m}}`}倍</b>です。${M.m===2?'半径を2倍にしてしまうと、面積は4倍にもなります。':M.m===3?'√{3} ＝ 1.732… なので、2倍より短くてすみます。':'半径が2倍なら、面積は2倍ではなく4倍です。'}`],ok?1:0)};
inp('rtma',v=>M.a=v);inp('rtmc',v=>M.b=v);
const nk=()=>M.w?'r':'k',hd=v=>g.hold(nk(),Math.abs(v-goal())<(M.w?.06:.018)?goal():v);inp('rtmk',v=>setK(lo()+v*(hi()-lo())));
let ox=0;dragOn('rtm1','rtmh',p=>{const u=M.w?U1:U0,v=clamp((p.x-ox-CX)/u,lo(),hi());hd(v);setK(v);sl(1)},p=>ox=p.x-CX-cur()*(M.w?U1:U0),()=>g.free('k','r'));
animate($('rtm1'),step);
parts.doublearea={get:()=>({way:M.w,times:M.k,want:M.m,ra:M.a,rb:M.b,rr:M.r}),start:d=>{if(d){M.w=d.way;M.k=d.times;M.m=d.want;M.a=d.ra;M.b=d.rb;M.r=d.rr}g.clear();M.key='';setv('rtma',M.a,1);setv('rtmc',M.b,1);sl(1);step(0)}};
}

/* ---- 12. コピー用紙の√2 ---- */
{
// r：短い辺を1としたときの長い辺。t：半分を切って回し、拡大する動き
const M={r:1.2,s:false,t:0,key:''},g=glide(),U=180,XA=84,XB=366,Y=70,Q=Math.SQRT2;$('rtj1').innerHTML='<g></g>'+hit('rtjh',38);
const setR=v=>{v=clamp(v,1,1.8);M.r=Math.abs(v-Q)<.022?Q:Math.round(v*100)/100};
const step=dt=>{M.t=to1(M.t,+M.s,dt,.75);const gk=g.step({r:M.r},dt),k=[gk,M.r,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;const r=g.V.r,t=M.t,hit2=M.r===Q,okk=hit2&&t>=1,N=v=>v.toFixed(2),R=hit2?'√{2}':N(M.r),R2=hit2?'√{2}':N(2/M.r);let o=card();
 const sheet=(x,y,w,h,f,c,e='')=>rc(x+4,y+5,w,h,'#233b47','opacity=".13"',2)+rc(x,y,w,h,f,`stroke="${c}" stroke-width="3" ${e}`,2);
 // 左：元の紙
 o+=tx(XA+U/2,30,'元の紙',INK,21)+tx(XA+U/2,Y-10,'1',SB,20)+sheet(XA,Y,U,U*r,'#fff',NC)+rc(XA,Y+U*r/2,U,U*r/2,'#ffe0c2',t>0?'opacity=".35"':'',0)+ln(XA,Y+U*r/2,XA+U,Y+U*r/2,LT,3,'stroke-dasharray="8 7"')+rc(XA,Y,U,U*r,'none',`stroke="${NC}" stroke-width="3"`,2)+tx(XA+U/2,Y+U*r*.75+8,'半分',LT,22);
 o+=tx(XA-12,Y+U*r/2+7,R,PC,24,'end')+knobV(XA+U/2,Y+U*r,PC);
 // 右：元の紙の形（点線）に、回して拡大した半分を重ねる
 o+=tx(XB+U/2,30,'形をくらべる',INK,21);const a=sm(clamp(t/.4,0,1)),b=sm(clamp((t-.35)/.35,0,1)),c=sm(clamp((t-.7)/.3,0,1)),sc=mix(1,2/r,c),x=mix(XA+U/2,XB+U/2,a),y=mix(Y+U*r*.75,Y+U/2*2/r,c*1+(1-c)*a),w=U,h=U*r/2;
 if(t>0)o+=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(90*b)}) scale(${sc.toFixed(4)})">`+rc(-w/2,-h/2,w,h,okk?'#bfe5cb':'#ffe0c2',`stroke="${okk?GR:LT}" stroke-width="${f1(3.5/sc)}"`,2)+'</g>';
 o+=rc(XB,Y,U,U*r,'none',`stroke="${NC}" stroke-width="4" stroke-dasharray="10 8"`,2);
 if(t>=1)o+=tx(XB+U+14,Y+U/r+7,R2,okk?GR:LT,24,'start')+tx(XB+U/2,Y-10,'1',SB,20)+tx(XB+U/2,Y+44,okk?'ぴったり！':'半分の形',okk?GR:LT,okk?26:20);else if(!t)o+=tx(XB+U/2,Y+U*r/2+8,'元の紙の形',NC,20);
 $('rtj1').firstChild.innerHTML=o;at('rtjh',XA+U/2,Y+U*r);$('rtjro').innerHTML=H(hit2?'√{2}（1.41…）':N(M.r));setv('rtjr',M.r);
 $('rtjgo').textContent=M.s?'半分をもとに戻す':'半分を切って、回して、重ねる';
 put2('rtjeq',`<span><small>短い辺：長い辺</small></span><br><span><small>元の紙</small> 1：${cl('red',R)}</span><br><span${t>=1?'':' class="rth"'}><small>半分</small> 1：${cl(okk?'grn':'org',R2)}</span>`);
 stk('rtjsay',[`紙の長い辺を半分に切ります。その半分を90°回して、短い辺が同じ長さになるように拡大すると、元の紙と同じ形になるかな？`,`半分の紙は、元の紙より<b>細長い</b>形です。長い辺を<b>のばして</b>みよう。`,`半分の紙は、元の紙より<b>ずんぐり</b>した形です。長い辺を<b>ちぢめて</b>みよう。`,`同じ形になりました！　長い辺を @x とすると、半分の紙は [@x/2]：1 ＝ 1：[2/@x]。同じ形なら @x ＝ [2/@x]、つまり <b>@x² ＝ 2</b> なので、@x は √{2} です。A4は 210mm×297mm で、297÷210 ＝ 1.414…。だから、A4の半分のA5も同じ形です。`],t<1?0:okk?3:M.r<Q?1:2)};
$('rtjgo').onclick=()=>M.s=!M.s;inp('rtjr',setR);let oy=0;dragOn('rtj1','rtjh',p=>{const v=(p.y-oy-Y)/U;g.hold('r',clamp(Math.abs(v-Q)<.022?Q:v,1,1.8));setR(v);setv('rtjr',M.r,1)},p=>oy=p.y-Y-U*M.r,()=>g.free('r'));
animate($('rtj1'),step);
parts.paper={get:()=>({ratio:M.r,over:M.s}),start:d=>{if(d){M.r=d.ratio;M.s=d.over}g.clear();M.t=+M.s;M.key='';setv('rtjr',M.r,1);step(0)}};
}
}
