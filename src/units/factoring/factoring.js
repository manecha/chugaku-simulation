// 数学：展開と因数分解（中3）
{
// 面積の色：x² は紫、x の棒はオレンジ、数は緑、ひく面積は青、たりない所は赤の点線。どのページもそろえる
const PC='#cf2438',NC='#1f6fd0',GY='#8a9aa3',SB='#55697a',GR='#1f7a44',VI='#7433c9',LT='#c85a00',f1=v=>v.toFixed(1);
const K={x2:['#e6d8f7',VI],x:['#ffe2cc','#e0782a'],n:['#cdebd8',GR],m:['#cfe1fa',NC],lack:['#fff',PC,'stroke-dasharray="7 6"'],gone:['none','#b9cbd5','stroke-dasharray="7 6"']};
// 式の中の a〜z を、教科書と同じななめの文字にする（hL：HTML用、sL：SVG用）
const hL=s=>(''+s).replace(/[a-zℓ]/g,m=>`<i class="ibx">${m}</i>`),sL=(s,c)=>(''+s).replace(/[a-zℓ]/g,m=>`<tspan style="font-family:'Times New Roman',serif;font-style:italic;font-size:1.12em;fill:${c}">${m}</tspan>`);
const tx=(x,y,s,c=INK,z=20,a='middle',lc=LT)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${sL(s,lc)}</text>`;
// 色のついた面の上の文字（ふちどりなし、文字も同じ色）
const tw=(x,y,s,z=22,c=INK)=>`<text x="${f1(x)}" y="${f1(y+z*.36)}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900">${sL(s,c)}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const box=(x,y,w,h,k,e='')=>w<.5||h<.5?'':`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="${K[k][0]}" stroke="${K[k][1]}" stroke-width="3" ${K[k][2]||''} ${e}/>`;
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=34)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
// 動かせるつまみ。r：0＝左右、90＝上下、2＝両方
const knob=(x,y,c=INK,r=0)=>{const a=d=>`<path d="M-5 -6l-6 6l6 6M5 -6l6 6l-6 6" transform="rotate(${d})" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;return`<g transform="translate(${f1(x)} ${f1(y)})"><circle r="19" fill="#fff" stroke="${c}" stroke-width="4"/>${r===2?`<g transform="scale(.9)">${a(0)+a(90)}</g>`:a(r)}</g>`};
// 長さを示すかっこ。brk：横（d=-1 上、1 下）、brv：たて（左）
const brk=(x1,x2,y,d,c=GY)=>`<path d="M${f1(x1)} ${f1(y)}v${9*d}H${f1(x2)}v${-9*d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,brv=(y1,y2,x,c=GY)=>`<path d="M${f1(x)} ${f1(y1)}h-9V${f1(y2)}h9" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const sn=v=>v>0?'＋'+v:v<0?'−'+-v:'＋0',mn=v=>v<0?'−'+-v:''+v,pv=v=>v<0?`(${mn(v)})`:''+v;
const rep=(n,f)=>Array.from({length:Math.max(0,n)},(_,i)=>f(i)),sm=q=>q*q*(3-2*q),mix=(a,b,t)=>a+(b-a)*t,run=(v,to,dt,s=1.5)=>calm||to<v&&to===0&&s<0?to:v<to?Math.min(to,v+dt*s):Math.max(to,v-dt*s);
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="ibst">${L.map((t,i)=>`<span${i===k?'':' class="ibh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const pick=(id,L,fn)=>{$(id).innerHTML=L.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},sel=(id,k)=>$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===k));
// 係数つきの項。first：式の先頭（＋を省く）　gap：係数を省かない
const term=(c,l,first)=>!c?'':(c<0?'−':first?'':'＋')+(l&&Math.abs(c)===1?'':Math.abs(c))+l;
const par=v=>v?`(x${sn(v)})`:'x',quad=(b,c)=>`x²${term(b,'x')}${term(c,'')}`,prod=(p,q)=>p===q?p?`${par(p)}²`:'x²':!p?par(p)+par(q):!q?par(q)+par(p):par(p)+par(q);
const row=(s,on=true)=>`<span${on?'':' class="ibh" aria-hidden="true"'}>${s}</span>`,br='<br>';

/* ---- (x+a)(x+b) ---- */
{
const X0=106,Y0=84,X=170,U=26,M={a:3,b:2,see:true,key:''},g=glide();$('ibb1').innerHTML='<g></g>'+hit('ibbh')+hit('ibbk');
const step=dt=>{const k=[g.step({a:M.a,b:M.b},dt),M.a,M.b,M.see].join();if(k===M.key)return;M.key=k;const a=g.V.a*U,b=g.V.b*U,{a:A,b:B}=M,x1=X0+X,y1=Y0+X,cl=Math.min(x1,x1+a),rt=Math.min(y1,y1+b),aw=Math.abs(a),bh=Math.abs(b),sg=a*b>0?'n':'m';let o=card();
 o+=box(X0,Y0,X,X,'x2');if(aw>.5)o+=box(cl,Y0,aw,X,a>0?'x':'m');if(bh>.5)o+=box(X0,rt,X,bh,b>0?'x':'m');
 if(aw>.5&&bh>.5)o+=box(cl,rt,aw,bh,sg)+(aw>8&&bh>8?rep(Math.round(aw/U)-1,i=>ln(cl+(i+1)*U,rt,cl+(i+1)*U,rt+bh,K[sg][1],1.3)).join('')+rep(Math.round(bh/U)-1,i=>ln(cl,rt+(i+1)*U,cl+aw,rt+(i+1)*U,K[sg][1],1.3)).join(''):'');
 const mx=(X0+(a<0?cl:x1))/2,my=(Y0+(b<0?rt:y1))/2,lab=(x,y,s,c,z)=>tx(x,y+z*.36,s,c,z,'middle',c);
 const neg=a<-.5||b<-.5;o+=lab(mx,my,neg?'残り':'x²',VI,neg?20:30)+(A?lab(cl+aw/2,my,term(A,'x',true),A>0?LT:NC,21):'')+(B?lab(mx,rt+bh/2,term(B,'x',true),B>0?LT:NC,21):'')+(A&&B?lab(cl+aw/2,rt+bh/2,!M.see?'？':(A*B<0||A<0?A*B>0?'＋':'−':'')+Math.abs(A*B),A*B>0?GR:NC,21):'');
 if(neg)o+=`<rect x="${X0}" y="${Y0}" width="${X}" height="${X}" fill="none" stroke="${VI}" stroke-width="4" stroke-dasharray="10 7"/>`+tx(250,434,'紫の点線のわくが x²',VI,19,'middle',VI);
 const xe=x1+a,ye=y1+b;o+=`<rect x="${X0}" y="${Y0}" width="${f1(xe-X0)}" height="${f1(ye-Y0)}" fill="none" stroke="${INK}" stroke-width="5"/>`;
 o+=ln(X0,44,xe,44,GY,4)+ln(X0,34,X0,54,GY,4)+ln(56,Y0,56,ye,GY,4)+ln(46,Y0,66,Y0,GY,4)+tx((X0+xe)/2,53,A?`x${sn(A)}`:'x',INK,25)+`<rect x="50" y="${f1((Y0+ye)/2-17)}" width="12" height="34" fill="#f2f8fb"/>`+tx(50,(Y0+ye)/2+9,B?`x${sn(B)}`:'x',INK,25)+knob(xe+22,44,LT)+knob(56,ye+22,LT,90);
 const cd=(y,t,s,v,e)=>`<rect x="454" y="${y}" width="152" height="138" rx="14" fill="#fff" stroke="#d6e2e8" stroke-width="3"/>`+tx(530,y+30,t,SB,18)+tx(530,y+62,s,INK,20)+tx(530,y+100,M.see?`＝ ${mn(v)}`:'＝ ？',M.see?v>0?PC:v<0?NC:SB:GY,30)+tx(530,y+127,e,INK,17);
 o+=cd(84,'たすと',`${mn(A)}＋${pv(B)}`,A+B,'x の係数')+cd(238,'かけると',`${pv(A)}×${pv(B)}`,A*B||0,'数の項');
 $('ibb1').firstChild.innerHTML=o;at('ibbh',xe+22,44);at('ibbk',56,ye+22);
 $('ibbao').textContent=mn(A);$('ibbbo').textContent=mn(B);setv('ibba',A);setv('ibbb',B);$('ibbgo').textContent=M.see?'答えをかくして、自分で考える':'答えを見る';
 put('ibbeq',row(hL(A===B&&A?`${par(A)}${par(B)}`:A&&B?par(A)+par(B):A?`x${par(A)}`:B?`x${par(B)}`:'x×x'))+br+row(`＝ ${hL(`x²${term(A,'x')}${term(B,'x')}${term(A*B,'')}`)}`,M.see)+br+row(M.see?`＝ ${hL(quad(A+B,A*B))}`:'＝ ？'));
 stk('ibbsay',[`<b>${hL('(x＋a)(x＋b) ＝ x²＋(a＋b)x＋ab')}</b><br>オレンジの棒2組を合わせて ${hL('x')} の項、緑が数の項です。`,'短くした分は、<b>青い面積をひきます</b>。長くした辺と短くした辺があると、角の部分もひくことになり、数の項は<b>負の数</b>です。','両方を短くすると、<b>角の部分は2回ひいてしまいます</b>。1回分をもどすので、数の項は<b>正の数</b>になります。',`片方が 0 のとき、数の項はありません。${hL('x')} と、もう片方の項だけの式になります。`],!A||!B?3:A<0&&B<0?2:A*B<0?1:0)};
$('ibbgo').onclick=()=>M.see=!M.see;inp('ibba',v=>M.a=v||0,g.live('a'));inp('ibbb',v=>M.b=v||0,g.live('b'));
dragOn('ibb1','ibbh',p=>{const v=clamp((p.x-22-X0-X)/U,-4,5);g.hold('a',v);M.a=Math.round(v)||0;setv('ibba',v,1)},null,()=>{g.free('a');setv('ibba',M.a,1)});
dragOn('ibb1','ibbk',p=>{const v=clamp((p.y-22-Y0-X)/U,-4,5);g.hold('b',v);M.b=Math.round(v)||0;setv('ibbb',v,1)},null,()=>{g.free('b');setv('ibbb',M.b,1)});
animate($('ibb1'),step);
parts.sumprod={get:()=>({yoko:M.a,tate:M.b,see:M.see}),start:d=>{if(d){M.a=d.yoko;M.b=d.tate;M.see=d.see}g.clear();M.key='';setv('ibba',M.a,1);setv('ibbb',M.b,1);step(0)}};
}

/* ---- 平方の公式 ---- */
{
const M={m:0,a:3,s:0,f:0,key:''},g=glide(),X0=130,Y0=84;$('ibc1').innerHTML='<g></g>'+hit('ibch');
pick('ibcb',['(x＋a)²','(x−a)²'].map(hL),i=>{M.m=i;M.s=M.f=0;g.clear()});
const plus=(o,v,A)=>{const X=180,U=28,a=v*U,q1=sm(clamp(M.f,0,1)),q2=sm(clamp(M.f-1,0,1)),E=X0+X+a;
 o+=box(X0+X,Y0,a,X,'lack')+box(X0,Y0+X,X,a,'lack')+(q1<.5?tw(X0+X+a/2,Y0+X/2,A>1?'すき間':'',18,PC):'')+(q2<.5?tw(X0+X/2,Y0+X+a/2,'すき間',18,PC):'')+box(X0,Y0,X,X,'x2')+tw(X0+X/2,Y0+X/2,'x²',34,VI)+box(X0+X,Y0+X,a,a,'n')+rep(A-1,i=>ln(X0+X+(i+1)*a/A,Y0+X,X0+X+(i+1)*a/A,E-X0+Y0,GR,1.3)+ln(X0+X,Y0+X+(i+1)*a/A,E,Y0+X+(i+1)*a/A,GR,1.3)).join('')+tx(X0+X+a/2,Y0+X+a/2+8,A*A,GR,22);
 if(q1>0)o+=`<g opacity="${q1.toFixed(2)}" transform="translate(${f1((1-q1)*120)} 0)">${box(X0+X,Y0,a,X,'x')+tx(X0+X+a/2,Y0+X/2+8,term(A,'x',true),LT,22)}</g>`;
 if(q2>0)o+=`<g opacity="${q2.toFixed(2)}" transform="translate(${f1((1-q2)*120)} 0)">${box(X0,Y0+X,X,a,'x')+tx(X0+X/2,Y0+X+a/2+8,term(A,'x',true),LT,22)}</g>`;
 o+=`<rect x="${X0}" y="${Y0}" width="${f1(X+a)}" height="${f1(X+a)}" fill="none" stroke="${INK}" stroke-width="5"/>`;
 return[o+ln(X0,44,E,44,GY,4)+ln(X0,34,X0,54,GY,4)+brv(Y0,Y0+X+a,X0-14)+tx((X0+E)/2,53,`x＋${A}`,INK,26)+tx(X0-34,Y0+(X+a)/2+9,`x＋${A}`,INK,26,'end'),E]};
const minus=(o,v,A)=>{const X=230,U=24,a=v*U,q=[0,1,2].map(i=>sm(clamp(M.f-i,0,1))),r=X-a,dx=q[0]*(a+24),dy=q[1]*34,yb=Y0+r+dy;
 // もとの正方形のあと
 o+=box(X0,Y0,X,X,'gone')+box(X0,Y0,r,r,'x2');
 if(q[1]===0)o+=box(X0,Y0+r,r,a,'x2').replace(`stroke="${VI}"`,'stroke="none"')+`<path d="M${X0} ${f1(Y0+r-2)}V${Y0+X}H${f1(X0+r)}V${f1(Y0+r-2)}" fill="#e6d8f7" stroke="${VI}" stroke-width="3"/>`;
 else o+=box(X0,yb,r,a,'m')+box(X0+r,yb,a,a,'lack')+(q[2]>0?`<g opacity="${q[2].toFixed(2)}" transform="translate(${f1((1-q[2])*70)} ${f1((q[2]-1)*70)})">${box(X0+r,yb,a,a,'n')}</g>`:'')+tx(X0+r/2+6,yb+a/2+8,`−${term(A,'x',true)}`,NC,22,'middle',NC);
 if(q[1]===1)o+=q[2]===1?tx(X0+r+a/2,yb+a/2+8,`＋${A*A}`,GR,21):tx(X0+r+a/2,yb+a+28,`${A*A} たりない`,PC,21);
 o+=q[0]>0?box(X0+r+dx,Y0,a,X,'m')+tx(X0+r+dx+a/2,Y0+X/2+8,`−${term(A,'x',true)}`,NC,22,'middle',NC):`<path d="M${f1(X0+r-2)} ${Y0}H${X0+X}V${Y0+X}H${f1(X0+r-2)}" fill="#e6d8f7" stroke="${VI}" stroke-width="3"/>`+ln(X0+r,Y0+4,X0+r,Y0+X-4,NC,3,'stroke-dasharray="7 8"')+ln(X0+4,Y0+r,X0+X-4,Y0+r,NC,3,'stroke-dasharray="7 8"');
 if(q[0]>0&&q[1]===0)o+=ln(X0+4,Y0+r,X0+r-4,Y0+r,NC,3,'stroke-dasharray="7 8"');
 o+=M.f===0||M.f>1.99?tw(X0+r/2,Y0+r/2,M.f?`(x−${A})²`:'x²',M.f?r<130?22:26:34,VI):'';
 return[o+ln(X0,44,X0+r,44,GY,4)+ln(X0,34,X0,54,GY,4)+ln(X0+r,44,X0+X,44,GY,3,ds)+brv(Y0,Y0+X,X0-14)+tx((X0+X0+r)/2,53,`x−${A}`,INK,26)+tx(X0-34,Y0+X/2+9,'x',INK,30,'end'),X0+r]};
const step=dt=>{M.f=M.s<M.f?M.s:run(M.f,M.s,dt,1.4);const k=[g.step({a:M.a},dt),M.a,M.m,M.s,M.f.toFixed(3),M.f%1===0].join();if(k===M.key)return;M.key=k;const A=M.a,m=M.m,N=m?3:2,[o,e]=(m?minus:plus)(card(),g.V.a,A);
 $('ibc1').firstChild.innerHTML=o+knob(e+22,44,LT);at('ibch',e+22,44);sel('ibcb',m);$('ibcao').textContent=A;setv('ibca',A);
 put('ibcgo',M.s===N?'はじめから':m?[`右から ${hL(term(A,'x',true))} をひく`,`下から ${hL(term(A,'x',true))} をひく`,`たりない ${A*A} をもどす`][M.s]:[`すき間に ${hL(term(A,'x',true))} を入れる`,`もう1つ ${hL(term(A,'x',true))} を入れる`][M.s]);
 const T=term(A,'x',true),h=(on,s)=>`<span${on?'':' class="ibh"'}>${s}</span>`,s=M.s;
 put('ibceq',m?row(`(${hL('x')}−${A})²`)+br+row(`＝ ${hL('x²')}${h(s>0,`<span class="ibn">−${hL(T)}</span>`)}${h(s>1,`<span class="ibn">−${hL(T)}</span>`)}${h(s>2,`<span class="ibr">＋${A*A}</span>`)}`,s>0)+br+row(`＝ ${hL(quad(-2*A,A*A))}`,s===3):row(`(${hL('x')}＋${A})²`)+br+row(`＝ ${hL('x²')}＋${s>0?hL(T):'<b class="ibp">□</b>'}＋${s>1?hL(T):'<b class="ibp">□</b>'}＋<span class="ibr">${A*A}</span>`)+br+row(`＝ ${hL(quad(2*A,A*A))}`,s===2));
 put('ibcp',m?'1辺が <i class="ibx">x</i> の正方形から、右と下を <i class="ibx">a</i> ずつ切り取ります。ボタンで進めよう。':'黒いわくが、1辺 <i class="ibx">x</i>＋<i class="ibx">a</i> の正方形です。紫と緑だけで、うまるかな？');
 stk('ibcsay',[`<b>${hL('x²')} と ${hL('a²')} だけでは、2つのすき間が残ります</b>。${hL('(x＋a)²')} を ${hL('x²＋a²')} とするのはまちがいです。`,`すき間は、たて ${hL('x')}、横 ${hL('a')} の長方形です。もう1つ残っています。`,`同じ長方形が2つ入るので、まん中の項は <b>2${hL('ax')}</b> です。<br><b>${hL('(x＋a)² ＝ x²＋2ax＋a²')}</b>`,`もとの正方形は ${hL('x²')}。点線の所で切って、${hL('(x−a)²')} を残します。`,`右の ${hL('ax')} をひきました。次は、下からも同じ ${hL('ax')} をひきます。`,`角の部分は、もう右でひいています。${hL('ax')} をちょうど2回ひくには、<b>角の ${hL('a²')} がたりません</b>。`,`ひきすぎた ${hL('a²')} をもどすので、最後の項は<b>＋</b>です。<br><b>${hL('(x−a)² ＝ x²−2ax＋a²')}</b>`],m?3+s:s)};
$('ibcgo').onclick=()=>M.s=(M.s+1)%(M.m?4:3);inp('ibca',v=>M.a=v,g.live('a'));
dragOn('ibc1','ibch',p=>{const v=clamp(M.m?(X0+252-p.x)/24:(p.x-X0-202)/28,1,5);g.hold('a',v);M.a=Math.round(v);setv('ibca',v,1)},null,()=>{g.free('a');setv('ibca',M.a,1)});
animate($('ibc1'),step);
parts.squareof={get:()=>({mode:M.m,val:M.a,stage:M.s}),start:d=>{if(d){M.m=d.mode;M.a=d.val;M.s=d.stage}M.f=M.s;g.clear();M.key='';setv('ibca',M.a,1);step(0)}};
}

// 横 x＋a、たて x−a の長方形の右はし（オレンジ）を切って、下に移す。p：0〜1
const cut=(X0,Y0,x,a,p)=>{const h=x-a,q=sm(p),cx=mix(X0+x+a/2,X0+h/2,q)+Math.sin(Math.PI*q)*30,cy=mix(Y0+h/2,Y0+h+a/2,q)+Math.sin(Math.PI*q)*70;
 return box(X0,Y0,x,h,'x2')+(p>0&&p<1?box(X0+x,Y0,a,h,'gone'):'')+(p===1?box(X0+h,Y0+h,a,a,'lack'):'')+`<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(90*q)})">${box(-a/2,-h/2,a,h,'x')}</g>`};

/* ---- 和と差の積 ---- */
{
const X0=112,Y0=88,X=240,U=26,M={a:3,on:false,p:0,key:''},g=glide();$('ibd1').innerHTML='<g></g>'+hit('ibdh');
const step=dt=>{M.p=run(M.p,+M.on,dt,.8);const k=[g.step({a:M.a},dt),M.a,M.on,M.p.toFixed(3),M.p%1===0].join();if(k===M.key)return;M.key=k;const A=M.a,a=g.V.a*U,h=X-a,p=M.p,E=X0+X+a;let o=card()+(p===1?box(X0+X,Y0,a,h,'gone'):'')+cut(X0,Y0,X,a,p);
 o+=brk(X0+2,X0+X-3,Y0-12,-1)+tx(X0+X/2,Y0-34,'x',INK,30)+brk(X0+X+3,E-2,Y0-12,-1)+tx(X0+X+a/2,Y0-34,A,INK,26);
 o+=brv(Y0+2,Y0+h-3,X0-12)+tx(X0-32,Y0+h/2+9,`x−${A}`,INK,26,'end')+(p===1?brv(Y0+h+3,Y0+X-2,X0-12)+tx(X0-32,Y0+h+a/2+9,A,INK,26,'end'):'');
 if(p===0||p===1)o+=tw(X0+X/2,Y0+h/2,p?'':`(x＋${A})(x−${A})`,26,VI);
 o+=p===1?tx(X0+X+12,Y0+h+a/2+(A>1?8:12),`${A}² ＝ ${A*A} がたりない`,PC,21,'start')+tx(310,412,`1辺 x の正方形 − 1辺 ${A} の正方形`,INK,25):tx(310,412,p?'':'面積を変えずに、形だけ変えてみよう',SB,22);
 $('ibd1').firstChild.innerHTML=o+knob(E+30,Y0+h/2,LT);at('ibdh',E+30,Y0+h/2);$('ibdao').textContent=A;setv('ibda',A);$('ibdgo').textContent=M.on?'もとの長方形に戻す':'右のはしを切って、下に移す';
 const T=term(A,'x',true);put('ibdeq',row(`(${hL('x')}＋${A})(${hL('x')}−${A})`)+br+row(`＝ ${hL('x²')}−${A}²`,M.on)+br+row(`＝ ${hL('x²')}−${A*A}`,M.on));
 stk('ibdsay',[`${hL('(x＋a)(x＋b)')} の公式でも考えてみよう。${A} と −${A} をたすと 0 になるので、<b>${hL('x')} の項が消えます</b>。`,`正方形になるには、右下の角がたりません。<br><b>${hL('(x＋a)(x−a) ＝ x²−a²')}</b><br>−${hL(T)} と ＋${hL(T)} が打ち消し合うので、${hL('x')} の項はありません。${hL('x')} が 50 なら、<b>${50+A}×${50-A}＝2500−${A*A}</b> と楽に計算できます。`],+M.on)};
$('ibdgo').onclick=()=>M.on=!M.on;inp('ibda',v=>M.a=v,g.live('a'));
dragOn('ibd1','ibdh',p=>{const v=clamp((p.x-30-X0-X)/U,1,5);g.hold('a',v);M.a=Math.round(v);setv('ibda',v,1)},null,()=>{g.free('a');setv('ibda',M.a,1)});
animate($('ibd1'),step);
parts.sumdiff={get:()=>({val:M.a,on:M.on}),start:d=>{if(d){M.a=d.val;M.on=d.on}M.p=+M.on;g.clear();M.key='';setv('ibda',M.a,1);step(0)}};
}

/* ---- タイルで因数分解 ---- */
{
const X0=92,Y0=84,X=140,U=26,LX=472,E=[[5,6],[6,8],[7,12],[4,4],[6,5],[8,12],[8,15],[8,16]],M={b:5,c:6,p:5,i:0,key:''},g=glide();let B=[],O=[],tried=new Set;
$('ibf1').innerHTML='<g></g>'+hit('ibfh');
const solv=(b,c)=>rep(b+1,i=>i).some(i=>i*(b-i)===c);
const step=dt=>{const{b,c,p}=M,q=b-p,cap=p*q,rs=g.R.p!==undefined;g.step({p},dt);let mv=false;
 const go=(L,i,T)=>{const s=L[i];if(!s||calm){L[i]=T;return}for(const j of[0,1,2]){if(Math.abs(s[j]-T[j])>.05){mv=true;s[j]+=(T[j]-s[j])*(1-Math.exp(-dt*9))}else s[j]=T[j]}};
 B.length=Math.min(B.length,b);O.length=Math.min(O.length,c);
 for(let i=0;i<b;i++)go(B,i,i<p?[X0+X+(i+.5)*U,Y0+X/2,90]:[X0+X/2,Y0+X+(i-p+.5)*U,0]);
 for(let i=0;i<c;i++)go(O,i,i<cap?[X0+X+(i%p+.5)*U,Y0+X+(Math.floor(i/p)+.5)*U,0]:[LX+((i-cap)%5+.5)*27,128+(Math.floor((i-cap)/5)+.5)*27,0]);
 const k=[b,c,p,rs,g.V.p.toFixed(3),mv?M.z=(M.z||0)+1:0].join();if(k===M.key)return;M.key=k;tried.add(Math.min(p,q));const ok=cap===c,left=c-cap,no=!solv(b,c)&&tried.size>=Math.floor(b/2)+1;let o=card();
 if(left<0)for(let i=c;i<cap;i++)o+=box(X0+X+(i%p)*U+2,Y0+X+Math.floor(i/p)*U+2,U-4,U-4,'lack').replace('7 6','4 4');
 o+=box(X0,Y0,X,X,'x2')+tw(X0+X/2,Y0+X/2,'x²',34,VI);
 B.forEach(s=>o+=`<g transform="translate(${f1(s[0])} ${f1(s[1])}) rotate(${f1(s[2])})">${box(-X/2+1,-U/2+1,X-2,U-2,'x')}</g>`+tw(s[0],s[1],'x',20,LT));O.forEach(s=>o+=box(s[0]-U/2+1.5,s[1]-U/2+1.5,U-3,U-3,'n')+tw(s[0],s[1],1,15,GR));
 const xe=X0+X+g.V.p*U,ye=Y0+X+q*U;if(ok&&!mv)o+=`<rect x="${X0}" y="${Y0}" width="${X+p*U}" height="${X+q*U}" fill="none" stroke="${INK}" stroke-width="5"/>`;
 o+=ln(X0,44,xe,44,GY,4)+ln(X0,34,X0,54,GY,4)+brv(Y0,ye,X0-12)+tx((X0+xe)/2,53,p?`x＋${p}`:'x',INK,26)+tx(X0-28,Y0+(X+q*U)/2+9,q?`x＋${q}`:'x',INK,26,'end')+knob(xe+22,44,LT);
 o+=ok?tx(539,150,'ぴったり！',GR,26):left>0?tx(539,112,`${left}個あまる`,GR,22):tx(539,150,`${-left}個たりない`,PC,22);
 $('ibf1').firstChild.innerHTML=o;at('ibfh',xe+22,44);$('ibfp').max=b;$('ibfpo').textContent=`${p}本`;$('ibfno').textContent=b;$('ibfco').textContent=c;setv('ibfp',p);setv('ibfn',b);setv('ibfc',c);
 put('ibfeq',row(hL(quad(b,c)))+br+row(ok?`＝ ${hL(prod(p,q))}`:'<small>まだ、1つの長方形になっていない</small>'));
 stk('ibfsay',[`右に${p}本、下に${q}本。角に入る緑は ${p}×${q} ＝ ${cap}個です。${left>0?'あまらないように':'すき間ができないように'}、棒の分け方を変えよう。`,`右と下の棒の数は、<b>たすと ${b}、かけると ${c}</b> です。長方形のたてと横が、そのまま因数分解の答えになります。${p===q?'<b>正方形</b>になったので、2乗の形で書けます。':''}`,`どの分け方でも、長方形になりません。この式は、整数を使って因数分解できない式です。緑の数を変えてためしてみよう。`],ok?1:no?2:0)};
const fresh=()=>{tried=new Set;M.p=Math.min(M.p,M.b)};
inp('ibfp',v=>M.p=Math.min(v,M.b),g.live('p'));inp('ibfn',v=>{M.b=v;fresh()});inp('ibfc',v=>{M.c=v;fresh()});$('ibfgo').onclick=()=>{M.i=(M.i+1)%E.length;[M.b,M.c]=E[M.i];M.p=M.b;tried=new Set};
dragOn('ibf1','ibfh',p=>{const v=clamp((p.x-22-X0-X)/U,0,M.b);g.hold('p',v);M.p=Math.round(v);setv('ibfp',v,1)},null,()=>{g.free('p');setv('ibfp',M.p,1)});
animate($('ibf1'),step);
parts.tilefact={get:()=>({bars:M.b,ones:M.c,right:M.p,ex:M.i}),start:d=>{if(d){M.b=d.bars;M.c=d.ones;M.p=d.right;M.i=d.ex}B=[];O=[];tried=new Set;g.clear();M.key='';$('ibfp').max=M.b;setv('ibfp',M.p,1);setv('ibfn',M.b,1);setv('ibfc',M.c,1);step(0)}};
}

/* ---- 数さがし ---- */
{
const E=[[3,4],[-3,-4],[4,-3],[3,-4],[-2,-6],[6,-2],[3,3],[3,-3]],S=22.5,X=v=>310+v*S,M={i:0,p:1,q:5,got:[],key:''},g=glide();$('ibg1').innerHTML='<g></g>'+hit('ibgh',30)+hit('ibgk',30);
const pairs=c=>{const L=[];for(let i=1;i<=Math.abs(c);i++)if(c%i===0){if(c<0)L.push([i,c/i]);else if(i*i<=c)L.push([i,c/i])}return c>0?[...L,...L.map(([a,b])=>[-a,-b])]:L},id=(p,q)=>[p,q].sort((a,b)=>a-b).join();
const step=dt=>{const[u,v]=E[M.i],b=u+v,c=u*v,s=M.p+M.q,t=M.p*M.q||0;if(t===c&&!M.got.includes(id(M.p,M.q)))M.got=[...M.got,id(M.p,M.q)];
 const k=[g.step({p:M.p,q:M.q},dt),M.p,M.q,M.i,M.got.length].join();if(k===M.key)return;M.key=k;const okT=t===c,okS=s===b,ok=okT&&okS,xp=X(g.V.p),xq=X(g.V.q),Y=126;let o=card();
 o+=ln(X(-12)-16,Y,X(12)+16,Y,INK,3);for(let i=-12;i<=12;i++)o+=i%5?ln(X(i),Y-5,X(i),Y+5,INK,2):tx(X(i),Y+6,mn(i),i?SB:INK,16);
 const kn=(x,d,v,cl)=>`<path d="M${f1(x-9)} ${Y+d*24}L${f1(x)} ${Y+d*10}L${f1(x+9)} ${Y+d*24}Z" fill="${cl}"/><circle cx="${f1(x)}" cy="${Y+d*44}" r="24" fill="#fff" stroke="${cl}" stroke-width="5"/>`+tw(x,Y+d*44,mn(v),21,cl);o+=kn(xp,-1,M.p,LT)+kn(xq,1,M.q,VI);
 const cd=(x,n,f,v,to,yes)=>`<rect x="${x}" y="212" width="280" height="90" rx="14" fill="${yes?'#dff3e6':'#fff'}" stroke="${yes?GR:'#d6e2e8'}" stroke-width="3"/>`+tx(x+16,240,n,SB,18,'start')+tx(x+264,240,`目標 ${mn(to)}`,INK,20,'end')+tx(x+140,284,`${f} ＝ ${mn(v)}${yes?'　○':''}`,yes?GR:INK,25);
 o+=cd(22,'かけると',`${pv(M.p)}×${pv(M.q)}`,t,c,okT)+cd(318,'たすと',`${pv(M.p)}＋${pv(M.q)}`,s,b,okS);
 const L=pairs(c);o+=tx(24,334,`かけて ${mn(c)} になる整数の組（見つけると出てくる）`,SB,18,'start')+L.map(([a,d],i)=>{const x=22+i%3*196,y=346+Math.floor(i/3)*48,h=M.got.includes(id(a,d)),w=h&&a+d===b;return`<rect x="${x}" y="${y}" width="184" height="40" rx="10" fill="${w?'#dff3e6':'#fff'}" stroke="${w?GR:h?'#8a9aa3':'#b9cbd5'}" stroke-width="${w?4:2.5}" ${h?'':'stroke-dasharray="6 6"'}/>`+(h?tx(x+92,y+27,`${mn(a)} と ${mn(d)}　和 ${mn(a+d)}`,w?GR:INK,18):tx(x+92,y+28,'？',GY,20))}).join('');
 $('ibg1').firstChild.innerHTML=o;at('ibgh',xp,Y-44);at('ibgk',xq,Y+44);$('ibgpo').textContent=mn(M.p);$('ibgqo').textContent=mn(M.q);setv('ibgp',M.p);setv('ibgq',M.q);
 put('ibgeq',row(hL(quad(b,c)))+br+row(ok?`＝ ${hL(prod(M.p,M.q))}`:`＝ (${hL('x')}　？ )(${hL('x')}　？ )`)+br+(ok?'<small class="ibr">見つけた！</small>':`<small>かけて ${mn(c)}、たして ${mn(b)}</small>`));
 const H=[`数の項が<b>正</b>だから、2つの数は<b>同じ符号</b>。${hL('x')} の係数も正だから、どちらも正の数です。`,`数の項が<b>正</b>だから、2つの数は<b>同じ符号</b>。${hL('x')} の係数が負だから、<b>どちらも負の数</b>です。`,`数の項が<b>負</b>だから、2つの数は<b>ちがう符号</b>です。0 をはさんで、左右に1つずつ置いてみよう。`,`${hL('x')} の項がない式は、たして 0 と考えます。答えは<b>和と差の積</b>の形です。`];
 stk('ibgsay',[...H.map(h=>h+'<br>先に<b>かけ算が合う組</b>を探して、その中から<b>たし算も合う組</b>をえらぼう。'),`2つの数を ${hL('x')} につけて、因数分解できました。${M.p===M.q?'同じ数が2つなので、2乗の形で書きます。':'かっこの順番は、逆でも正解です。'}展開して、もとの式に戻るかたしかめよう。`],ok?4:!b?3:c<0?2:b>0?0:1)};
inp('ibgp',v=>M.p=v||0,g.live('p'));inp('ibgq',v=>M.q=v||0,g.live('q'));$('ibggo').onclick=()=>{M.i=(M.i+1)%E.length;M.p=1;M.q=5;M.got=[]};
for(const[h,n]of[['ibgh','p'],['ibgk','q']])dragOn('ibg1',h,p=>{const v=clamp((p.x-310)/S,-12,12);g.hold(n,v);M[n]=Math.round(v)||0;setv('ibg'+n,v,1)},null,()=>{g.free(n);setv('ibg'+n,M[n],1)});
animate($('ibg1'),step);
parts.numhunt={get:()=>({ex:M.i,up:M.p,low:M.q,got:[...M.got]}),start:d=>{if(d){M.i=d.ex;M.p=d.up;M.q=d.low;M.got=[...d.got]}g.clear();M.key='';setv('ibgp',M.p,1);setv('ibgq',M.q,1);step(0)}};
}

/* ---- 整数の性質 ---- */
{
const S=30,M={m:0,n:3,s:0,f:0,key:''};pick('ibib',['奇数×奇数＋1','2乗の差'],i=>{M.m=i;M.s=M.f=0});
const dot=(x,y,c,o=1)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="${c}" opacity="${o.toFixed(2)}"/>`,OR='#e0782a',PU='#9a68dc',GN='#2f9a5a';
const step=dt=>{M.f=M.s<M.f?M.s:run(M.f,M.s,dt,1);const k=[M.m,M.n,M.s,M.f.toFixed(3),M.f%1===0].join();if(k===M.key)return;M.key=k;const n=M.n,m=M.m,q=[sm(clamp(M.f,0,1)),sm(clamp(M.f-1,0,1))],s=M.s;let o=card(),L;
 if(!m){const e=2*n,R=e-1,C=e+1,X0=310-(C-1)*S/2,Y0=70,px=c=>X0+c*S,py=r=>Y0+r*S;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++)if(c<C-1)o+=dot(px(c),py(r),PU);
  if(M.f>=1&&q[1]<1)o+=`<circle cx="${px(e-1)}" cy="${py(e-1)}" r="11" fill="#fff" stroke="${PC}" stroke-width="3" stroke-dasharray="5 4"/>`;
  for(let r=0;r<R;r++)o+=dot(mix(px(C-1),px(r),q[0])+Math.sin(Math.PI*q[0])*20,mix(py(r),py(e-1),q[0])+Math.sin(Math.PI*q[0])*20,OR);
  if(q[1]>0)o+=dot(px(e-1)+(1-q[1])*90,py(e-1)-(1-q[1])*60,PC,q[1]);
  const wd=M.f>=1?e:C,ht=M.f>=1?e:R;if(M.f===0||M.f>=1)o+=brk(X0-12,px(wd-1)+12,Y0-18,-1)+tx((X0+px(wd-1))/2,Y0-38,M.f>=1?`偶数 ${e}`:`奇数 ${C}`,INK,23)+brv(Y0-12,py(ht-1)+12,X0-18)+tx(X0-36,(Y0+py(ht-1))/2+8,M.f>=1?e:R,INK,25,'end');
  o+=tx(310,424,M.f===2?`${R}×${C}＋1 ＝ ${e}×${e}`:M.f===1?'あと1個で、正方形になる':M.f===0?`${R}×${C} ＝ ${R*C}個`:'',M.f===2?GR:M.f===1?PC:INK,27);
  L=[`${R}×${C}${s>1?`＋1 ＝ ${e*e} ＝ ${e}²`:` ＝ ${R*C}`}`,`(2n−1)(2n＋1)＋1`,`＝ 4n²−1＋1`,`＝ 4n² ＝ (2n)²`]}
 else{const N=n+1,X0=310-(N-1)*S/2,Y0=62,px=c=>X0+c*S,py=r=>Y0+r*S,LX=310-n*S,LY=352;
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)o+=dot(px(c),py(r),PU,1-.85*q[0]);
  for(let r=0;r<N;r++)o+=dot(mix(px(n),LX+r*S,q[1]),mix(py(r),LY,q[1]),OR);for(let c=0;c<n;c++)o+=dot(mix(px(c),LX+(N+c)*S,q[1]),mix(py(n),LY,q[1]),GN);
  if(M.f<=1)o+=brk(X0-12,px(n)+12,Y0-18,-1)+tx(310,Y0-34,N,INK,24)+brv(Y0-12,py(n)+12,X0-18)+tx(X0-36,(Y0+py(n))/2+8,N,INK,24,'end');
  if(M.f===2)o+=brk(LX-10,LX+n*S+10,LY+18,1)+tx(LX+n*S/2,LY+50,N,LT,24)+brk(LX+N*S-10,LX+2*n*S+10,LY+18,1)+tx(LX+(N+(n-1)/2)*S,LY+50,n,GR,24);
  o+=tx(310,M.f===2?434:404,M.f===2?`${N}²−${n}² ＝ ${N}＋${n} ＝ ${2*n+1}`:M.f===1?`${N}²−${n}² ＝ ${2*n+1}個`:M.f===0?`1辺 ${N}個の正方形から、1辺 ${n}個の正方形をひく`:'',M.f===2?GR:INK,M.f?27:23);
  L=[`${N}²−${n}² ＝ ${2*n+1}${s>1?` ＝ ${N}＋${n}`:''}`,`(n＋1)²−n²`,`＝ n²＋2n＋1−n²`,`＝ 2n＋1 ＝ (n＋1)＋n`]}
 $('ibi1').innerHTML=o;sel('ibib',m);$('ibino').textContent=n;setv('ibin',n);$('ibigo').textContent=[['右の1列を、下に移す','1個たす','はじめから'],['紫の正方形をひく','残りをまっすぐに並べる','はじめから']][m][s];
 put('ibip',m?'連続する2つの整数の、2乗の差を考えます。まず、点の並べかえで確かめよう。':'連続する2つの奇数をかけて、1をたします。どんな数になるか、点の並べかえで確かめよう。');
 put('ibieq',row(L[0])+br+(s>1?L.slice(1).map(e=>row(hL(e))).join(br):`<small>最後まで進めると、文字の式が出ます</small>${br}${row('　',false)}${br}${row('　',false)}`));
 stk('ibisay',[`連続する2つの奇数は、間にある偶数 2${hL('n')} を使って <b>2${hL('n')}−1、2${hL('n')}＋1</b> と表せます。`,`連続する2つの奇数の積に1をたすと、<b>間にある偶数の2乗</b>になります。図は1つの例ですが、${hL('n')} を使った式なら、<b>いつでも成り立つ</b>と説明できます。`,`連続する2つの整数は、<b>${hL('n')}、${hL('n')}＋1</b> と表せます。`,`連続する2つの整数の2乗の差は、<b>もとの2つの整数の和</b>と等しくなります。${hL('n')} の値を変えても、並べ方は同じです。`],m*2+ +(s>1))};
$('ibigo').onclick=()=>M.s=(M.s+1)%3;inp('ibin',v=>M.n=v);animate($('ibi1'),step);
parts.intproof={get:()=>({mode:M.m,num:M.n,stage:M.s}),start:d=>{if(d){M.m=d.mode;M.n=d.num;M.s=d.stage}M.f=M.s;M.key='';setv('ibin',M.n,1);step(0)}};
}

/* ---- 数の表：ななめの積の差 ---- */
{
const CW=52,CH=46,Y0=16,N=6,M={w:7,c:1,r:1,see:false,key:''},g=glide();$('ibl1').innerHTML='<g></g>'+hit('iblh',50);
const X0=()=>310-M.w*CW/2,OR=['#ffe2cc',LT],PU=['#e6d8f7',VI];
const step=dt=>{const k=[g.step({c:M.c,r:M.r},dt),M.w,M.c,M.r,M.see].join();if(k===M.key)return;M.key=k;const{w,c,r}=M,x0=X0(),n=r*w+c+1,fx=x0+g.V.c*CW,fy=Y0+g.V.r*CH;let o=card()+`<rect x="${x0}" y="${Y0}" width="${w*CW}" height="${N*CH}" fill="#fff"/>`;
 for(let i=0;i<w*N;i++){const x=x0+i%w*CW,y=Y0+Math.floor(i/w)*CH,v=i+1,K2=v===n||v===n+w+1?PU:v===n+1||v===n+w?OR:null;o+=`<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="${K2?K2[0]:'none'}" stroke="#d6e2e8" stroke-width="2"/>`+tw(x+CW/2+(K2?i%w===c?-7:7:0),y+CH/2+(K2?v<n+2?-5:5:0),v,K2?22:19,K2?K2[1]:SB)}
 const cx=fx+CW,cy=fy+CH;o+=`<rect x="${f1(fx)}" y="${f1(fy)}" width="${2*CW}" height="${2*CH}" rx="6" fill="none" stroke="${INK}" stroke-width="5"/>`+knob(cx,cy,INK,2);
 const p=(n+1)*(n+w),q=n*(n+w+1);o+=tx(150,336,'右上 × 左下',LT,19)+tx(150,370,`${n+1}×${n+w} ＝ ${p}`,LT,25)+tx(470,336,'左上 × 右下',VI,19)+tx(470,370,`${n}×${n+w+1} ＝ ${q}`,VI,25)+tx(310,424,M.see?`差　${p}−${q} ＝ ${p-q}`:'差は　？',M.see?PC:INK,30);
 $('ibl1').firstChild.innerHTML=o;at('iblh',cx,cy);$('iblwo').textContent=`${w}列`;setv('iblw',w);$('iblgo').textContent=M.see?'差をかくす':'差を見る';
 put('ibleq',[`(n＋1)(n＋${w})−n(n＋${w+1})`,`＝ n²＋${w+1}n＋${w}−n²−${w+1}n`,`＝ ${w}`].map((e,i)=>row(hL(e),!i||M.see)).join(br));
 stk('iblsay',['枠をいろいろな場所に動かして、差を予想しよう。予想できたら、ボタンで確かめます。',`<b>どこに置いても、差は列の数と同じ ${w}</b> です。左上を ${hL('n')} とすると、右上は ${hL('n')}＋1、左下は ${hL('n')}＋${w}、右下は ${hL('n')}＋${w+1}。展開すると、${hL('n²')} と ${hL('n')} の項が消えます。列の数を変えたら、差はどうなるかな？`],+M.see)};
inp('iblw',v=>{if(v===M.w)return;M.w=v;M.c=Math.min(M.c,v-2);M.see=false});$('iblgo').onclick=()=>M.see=!M.see;
dragOn('ibl1','iblh',p=>{const c=clamp((p.x-X0())/CW-1,0,M.w-2),r=clamp((p.y-Y0)/CH-1,0,N-2);g.hold('c',c);g.hold('r',r);M.c=Math.round(c);M.r=Math.round(r)},null,()=>g.free('c','r'));
animate($('ibl1'),step);
parts.crossdiff={get:()=>({cols:M.w,yoko:M.c,tate:M.r,see:M.see}),start:d=>{if(d){M.w=d.cols;M.c=d.yoko;M.r=d.tate;M.see=d.see}g.clear();M.key='';setv('iblw',M.w,1);step(0)}};
}

/* ---- 道の面積 ---- */
{
const S=15.5,CX=200,CY=134,SY=330,M={m:0,a:2,P:6,r:3,on:false,q:0,key:''},g=glide(),RD='fill="#ecd6b4" stroke="#a9743a" stroke-width="3"',WT='fill="#bfe3f5" stroke="#3b8fbf" stroke-width="3"',nu=v=>''+ +v.toFixed(2);
$('ibj1').innerHTML='<g></g>'+hit('ibjh');pick('ibjb',['正方形の池','円の池'],i=>{M.m=i;M.on=false;M.q=0;g.clear()});
const step=dt=>{M.q=run(M.q,+M.on,dt,.6);const k=[g.step({a:M.a,P:M.P,r:M.r},dt),M.a,M.P,M.r,M.m,M.on,M.q.toFixed(3),M.q%1===0].join();if(k===M.key)return;M.key=k;const c=M.m===1,a=g.V.a*S,h=(c?g.V.r:g.V.P/2)*S,q=sm(M.q),A=M.a,Rc=h+a/2,Ln=c?2*Math.PI*Rc:4*(2*h+a),fd=(1-q).toFixed(2);let o=card();
 // 池と、もとの道のあと
 const sq=(d,e)=>`<rect x="${f1(CX-d)}" y="${f1(CY-d)}" width="${f1(2*d)}" height="${f1(2*d)}" ${e}/>`,ci=(d,e)=>`<circle cx="${CX}" cy="${CY}" r="${f1(d)}" ${e}/>`,sh=c?ci:sq;
 if(q>0)o+=sh(h+a,`fill="none" stroke="#b9a184" stroke-width="2.5" stroke-dasharray="6 6"`);o+=sh(h,WT)+tw(CX,CY,'池',h<24?16:22,'#1d5f86');
 if(c){const pts=[],in2=[],mid=[],cur=(1-q)/Rc,py=mix(CY+Rc,SY,q),px=mix(CX,310,q),pt=(s,d)=>{if(cur<1e-5)return[px+s,py+d];const R=1/cur,t=s*cur;return[px+(R+d)*Math.sin(t),py-R+(R+d)*Math.cos(t)]},J=p=>p.map(v=>v.map(f1).join(' ')).join('L');
  for(let i=0;i<=96;i++){const s=Ln*(i/96-.5);pts.push(pt(s,a/2));in2.unshift(pt(s,-a/2));mid.push(pt(s,0))}
  o+=q===0?`<path fill-rule="evenodd" d="M${J(pts)}ZM${J(in2)}Z" ${RD}/>`:`<path d="M${J(pts)}L${J(in2)}Z" ${RD} stroke-linejoin="round"/>`;o+=`<path d="M${J(mid)}" fill="none" stroke="${PC}" stroke-width="4" stroke-dasharray="9 6"/>`}
 else{const l=2*h+a,m=h+a/2,R=[[-a/2,-m,0],[m,-a/2,90],[a/2,m,180],[-m,a/2,270]];
  R.forEach(([x,y,r],i)=>{const e=(i-1.5)*l;o+=`<g transform="translate(${f1(mix(CX+x,310+e,q))} ${f1(mix(CY+y,SY,q)+0)}) rotate(${f1(r*(1-q))})"><rect x="${f1(-l/2)}" y="${f1(-a/2)}" width="${f1(l)}" height="${f1(a)}" ${RD}/>${q===1?ln(-l/2,0,l/2,0,PC,4,'stroke-dasharray="9 6"'):''}</g>`});if(q<1)o+=sq(m,`fill="none" stroke="${PC}" stroke-width="4" stroke-dasharray="9 6" opacity="${fd}"`)}
 // 長さ
 const V=c?M.r:M.P,out=c?V+A:V+2*A,lt=c?`${nu(2*V+A)}π`:nu(4*(V+A)),sr=c?`${nu(out*out-V*V)}π`:nu(out*out-V*V);
 if(q===0)o+=brk(CX+h+1,CX+h+a-1,CY+h+a+8,1,INK)+tx(CX+h+a/2,CY+h+a+40,'a',INK,27);
 o+=tx(392,56,'道の面積 S（外側−池）',SB,18,'start')+tx(392,88,c?`${nu(out*out)}π − ${V*V}π`:`${nu(out)}² − ${V}²`,INK,23,'start')+tx(392,120,`＝ ${sr} ㎡`,LT,25,'start');
 if(q===1){const x0=310-Ln/2;o+=brk(x0,x0+Ln,SY+a/2+10,1,PC)+tx(310,SY+a/2+44,`ℓ ＝ ${lt} ｍ`,PC,25,'middle',PC)+tx(clamp(x0,30,300),SY-a/2-14,`幅 a ＝ ${nu(A)} ｍ`,INK,22,'start')+tx(392,176,'a × ℓ',SB,20,'start')+tx(392,208,`${nu(A)}×${lt}`,INK,23,'start')+tx(392,240,`＝ ${sr} ㎡`,LT,25,'start')}
 else if(q===0)o+=tx(310,330,'赤い点線が、道のまん中を通る線 ℓ',PC,22,'middle',PC)+tx(310,372,'道をのばすと、どんな形になる？',SB,22);
 const kx=CX+h+a+28;$('ibj1').firstChild.innerHTML=o+knob(kx,CY,INK);at('ibjh',kx,CY);sel('ibjb',M.m);$('ibjrp').hidden=c;$('ibjrr').hidden=!c;
 $('ibjao').textContent=nu(A)+'m';$('ibjpo').textContent=M.P+'m';$('ibjro').textContent=M.r+'m';setv('ibja',A);setv('ibjp',M.P);setv('ibjr',M.r);$('ibjgo').textContent=M.on?'もとの道に戻す':'道をまっすぐにのばす';
 put('ibjeq',c?row(`S ＝ ${hL('π(r＋a)²−πr²')}`)+br+row(`＝ ${hL('2πar＋πa²')}`)+br+row(`${hL('aℓ')} ＝ ${hL('a')}×2π(${hL('r')}＋${hL('a')}/2)`)+br+row(`＝ ${hL('2πar＋πa²')}`):row(`S ＝ ${hL('(p＋2a)²−p²')}`)+br+row(`＝ ${hL('4ap＋4a²')}`)+br+row(`${hL('aℓ')} ＝ ${hL('a')}×4(${hL('p')}＋${hL('a')})`)+br+row(`＝ ${hL('4ap＋4a²')}`));
 stk('ibjsay',[`道の面積は、<b>外側の正方形から池をひいた面積</b>です。展開すると、${hL('p²')} が消えます。`,`道は、同じ長方形4つに分けられます。1つの長さは <span style="white-space:nowrap">${hL('p＋a')}</span>。つなぐと、たて ${hL('a')}、横 ${hL('ℓ')} の長方形になるので、<b>S＝${hL('aℓ')}</b> です。`,`道の面積は、<b>外側の円から池をひいた面積</b>です。展開すると、π${hL('r²')} が消えます。`,`まん中の線は、半径が ${hL('r')} と、${hL('a')} の半分を合わせた長さの円です。外側はちぢみ、内側はのびて、面積は変わりません。円でも <b>S＝${hL('aℓ')}</b> になります。`],M.m*2+ +M.on)};
$('ibjgo').onclick=()=>M.on=!M.on;inp('ibja',v=>M.a=v,g.live('a'));inp('ibjp',v=>M.P=v,g.live('P'));inp('ibjr',v=>M.r=v,g.live('r'));
dragOn('ibj1','ibjh',p=>{const h=(M.m?M.r:M.P/2)*S,v=clamp((p.x-28-CX-h)/S,1,3);g.hold('a',v);M.a=Math.round(v*2)/2;setv('ibja',v,1)},null,()=>{g.free('a');setv('ibja',M.a,1)});
animate($('ibj1'),step);
parts.roadarea={get:()=>({shape:M.m,wide:M.a,side:M.P,rad:M.r,on:M.on}),start:d=>{if(d){M.m=d.shape;M.a=d.wide;M.P=d.side;M.r=d.rad;M.on=d.on}M.q=+M.on;g.clear();M.key='';setv('ibja',M.a,1);setv('ibjp',M.P,1);setv('ibjr',M.r,1);step(0)}};
}
}
