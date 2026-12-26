// 数学：円（中3）
{
// 円周角は赤、中心角は青、弧はオレンジ。等しい角の組は緑と紫
const RE='#cf2438',BU='#1f6fd0',GR='#1f8a4c',OR='#e0782a',PU='#7433c9',GY='#8a9aa3',SB='#55697a',BL='#2b7da3',BF='#e3f3fb',RD=Math.PI/180,f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(p,q,c=INK,w=3.5,e='')=>`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,p)=>{$(h).setAttribute('cx',f1(p[0]));$(h).setAttribute('cy',f1(p[1]))},hide=(h,v)=>$(h).style.display=v?'none':'';
const dot=(p,c=INK,r=6)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`,knob=(p,c=INK)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="12" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const circ=(o,r,c=BL,w=4,f='none',e='')=>`<circle cx="${f1(o[0])}" cy="${f1(o[1])}" r="${f1(r)}" fill="${f}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const pd=P=>'M'+P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',poly=(P,f,s='none',e='')=>`<path d="${pd(P)}" fill="${f}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round" ${e}/>`;
// 角度は度。右が0°、反時計回りが正
const pol=(o,r,a)=>[o[0]+r*Math.cos(a*RD),o[1]-r*Math.sin(a*RD)],dir=(o,p)=>Math.atan2(o[1]-p[1],p[0]-o[0])/RD,dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],w18=v=>((v+180)%360+360)%360-180;
// 点 o から見た p と q の間の角 [はじめ, おわり]（180°より小さいほう）
const btw=(o,p,q)=>{const a=dir(o,p),b=dir(o,q),d=((b-a)%360+360)%360;return d<=180?[a,a+d]:[b,b+360-d]},ang=(o,p,q)=>{const[a,b]=btw(o,p,q);return b-a};
const arc=(o,r,a,b,c,w=4,e='')=>{if(b-a<.2)return'';const m=(a+b)/2,k=t=>pol(o,r,t).map(f1).join(' ');return`<path d="M${k(a)}A${f1(r)} ${f1(r)} 0 0 0 ${k(m)}A${f1(r)} ${f1(r)} 0 0 0 ${k(b)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`};
// 角の印（おうぎ形）。a から b へ反時計回り
const sec=(o,r,a,b,c,op=.32,w=3.5)=>{if(b-a<.4)return'';const m=(a+b)/2,k=t=>pol(o,r,t).map(f1).join(' '),d=`M${k(a)}A${r} ${r} 0 0 0 ${k(m)}A${r} ${r} 0 0 0 ${k(b)}`;return`<path d="${d}L${f1(o[0])} ${f1(o[1])}Z" fill="${c}" opacity="${op}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`};
const sign=(p,s,c)=>s==='●'?`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="8" fill="${c}" stroke="#fff" stroke-width="2.5"/>`:`<path d="M${f1(p[0])} ${f1(p[1]-9)}l9.5 16h-19Z" fill="${c}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`;
// せまい角の文字は、辺に重ならないように頂点から遠くに置く
const lab=(o,r,a,b,s,c,z=20)=>{const w=b-a;if(w<60&&w>1)r=Math.max(r,Math.min(112,z*.62/Math.sin(w/2*RD)+13));const p=pol(o,r,(a+b)/2);return s==='●'||s==='▲'?sign(p,s,c):tx(p[0],p[1]+z*.36,s,c,z)};
const right=(f,a,b,c,z=16)=>{const p=pol(f,z,a),q=pol(p,z,b),r=pol(f,z,b);return`<path d="M${p.map(f1).join(' ')}L${q.map(f1).join(' ')}L${r.map(f1).join(' ')}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`};
const tick=(p,q,n,c=OR,t=.5)=>{const m=mix(p,q,t),a=dir(p,q);return Array.from({length:n},(_,i)=>{const o=pol(m,(i-(n-1)/2)*8,a);return ln(pol(o,9,a+90),pol(o,9,a-90),c,3.5)}).join('')};
const cross=(p,q,r,s)=>{const a=q[0]-p[0],b=q[1]-p[1],c=s[0]-r[0],d=s[1]-r[1],k=a*d-b*c,t=((r[0]-p[0])*d-(r[1]-p[1])*c)/k;return[p[0]+a*t,p[1]+b*t]};
// 円周上の点の名前。円の外側に置く
const nm=(o,r,a,s,c=INK,e=27)=>{const p=pol(o,r+e,a);return tx(p[0],p[1]+8,s,c,23)};
// 点 o を通るかたむき t°の直線で折る。a＝折った角（0〜180°）。持ち上がった分だけ大きく見せる
const fold=(p,o,t,a)=>{const ux=Math.cos(t*RD),uy=-Math.sin(t*RD),x=p[0]-o[0],y=p[1]-o[1],l=x*ux+y*uy,n=x*-uy+y*ux,k=1+Math.abs(n)*Math.sin(a*RD)/900,L=l*k,N=n*Math.cos(a*RD)*k;return[o[0]+L*ux-N*uy,o[1]+L*uy+N*ux]};
const cm=d=>(d/30).toFixed(1)+'<small>cm</small>',cells=(id,L)=>put(id,L.map(([a,b,c])=>`<div>${a}<b class="${c||''}">${b}</b></div>`).join(''));
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="cqst">${L.map((t,i)=>`<span${i===k?'':' class="cqh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const sp=(c,s)=>`<span class="${c}">${s}</span>`,sm=q=>q*q*(3-2*q),walk=(v,to,dt,T=.9)=>calm||Math.abs(to-v)<=dt/T?to:v+Math.sign(to-v)*dt/T,part=(v,a)=>sm(clamp(v-a,0,1));
// o を q へ動かす。q が動ける範囲の外にあるときは、範囲の中で q にいちばん近い所をさがす
const toward=(o,q,ok)=>{if(ok(q))return q;let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;ok(mix(o,q,m))?a=m:b=m}let r=mix(o,q,a),d=dist(r,q);
 for(let s=48,n=0;s>.2&&n<90;n++){let z=null;for(let i=0;i<16;i++){const p=pol(r,s,i*22.5),e=dist(p,q);if(e<d-.01&&ok(p)){z=p;d=e}}z?r=z:s/=2}return r};
const follow=(D,T,dt)=>{T.forEach((t,i)=>{const p=D[i]||(D[i]=[...t]);for(const j of[0,1])p[j]=calm||Math.abs(t[j]-p[j])<.1?t[j]:ease(p[j],t[j],dt,30)});D.length=T.length;return D};
const pick=(id,fn,k='k')=>$(id).onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)fn(+b.dataset[k])},picked=(id,v,k='k')=>[...$(id).querySelectorAll('button')].forEach(b=>press(b,+b.dataset[k]===v));
// 今の角 v に近いほうの、点 p の向き
const near=(o,p,v)=>v+w18(dir(o,[p.x,p.y])-v);

/* ---- 1. 円周角と中心角 ---- */
{
const O=[310,224],R=164,M={c:100,n:1,U:[35,-15,-65],q:0,to:0,key:''},g=glide(),C=[RE,GR,PU],N='PQR';
$('cqa1').innerHTML='<g></g>'+hit('cqaha')+hit('cqahb')+[2,1,0].map(i=>hit('cqah'+i)).join('');
// 点の場所は、いちばん上から反時計回りに U°。弧ABの上に入らず、順番も入れかわらないようにする
const lim=()=>180-M.c/2-12,fit=()=>{const L=lim(),U=M.U;if(M.n===1){U[0]=clamp(U[0],-L,L);return}
 U[0]=Math.min(U[0],L);for(const i of[1,2])U[i]=Math.min(U[i],U[i-1]-16);U[2]=Math.max(U[2],-L);for(const i of[1,0])U[i]=Math.max(U[i],U[i+1]+16)};
const step=dt=>{M.q=walk(M.q,M.to,dt,1.5);const gk=g.step({c:M.c,u0:M.U[0],u1:M.U[1],u2:M.U[2]},dt),k=[gk,M.c,M.n,M.q,M.to].join();if(k===M.key)return;M.key=k;
 const c=g.V.c,A=pol(O,R,270-c/2),B=pol(O,R,270+c/2),U=[g.V.u0,g.V.u1,g.V.u2].slice(0,M.n),P=U.map(u=>pol(O,R,90+u)),v=M.c/2,on=M.q>0;
 let o=card()+circ(O,R,BL,4,BF)+arc(O,R,270-c/2,270+c/2,OR,9);
 o+=sec(O,on?70:46,270-c/2,270+c/2,BU,on?.12:.3,4)+ln(O,A,BU,4)+ln(O,B,BU,4);
 for(let i=M.n-1;i>=0;i--){const w=btw(P[i],A,B);o+=ln(P[i],A,C[i],4)+ln(P[i],B,C[i],4)+sec(P[i],42,...w,C[i],.34,4)}
 // 円周角の写しを2つ、中心角に重ねる
 for(const j of[0,1]){const t=sm(clamp(M.q*2-j,0,1));if(!t)continue;const a=dir(P[0],A),d=w18(270-c/2+j*c/2-a),s=a+d*t;o+=sec(mix(P[0],O,t),42+28*t,s,s+c/2,RE,.42,4);if(t>=1)o+=lab(O,48,s,s+c/2,v+'°',RE,19)}
 if(!on||M.q<.5)o+=lab(O,c>=180?72:74,270-c/2,270+c/2,M.c+'°',BU,24);else o+=lab(O,98,270-c/2,270+c/2,M.c+'°',BU,24);
 P.forEach((p,i)=>o+=lab(p,66,...btw(p,A,B),v+'°',C[i],M.n>1?20:24));
 o+=dot(O)+tx(O[0]+(c>205?0:0),O[1]-13,'O',INK,22)+knob(A,OR)+knob(B,OR)+nm(O,R,270-c/2,'A')+nm(O,R,270+c/2,'B');P.forEach((p,i)=>o+=knob(p,C[i])+nm(O,R,90+U[i],N[i],C[i]));
 $('cqa1').firstChild.innerHTML=o;at('cqaha',A);at('cqahb',B);[0,1,2].forEach(i=>{hide('cqah'+i,i>=M.n);if(i<M.n)at('cqah'+i,P[i])});
 picked('cqan',M.n);cells('cqacell',[['中心角 ∠AOB',M.c+'°','cqb'],[M.n>1?'円周角（3つとも）':'円周角 ∠APB',v+'°','cqr']]);
 $('cqago').textContent=M.to?'もとに戻す':'円周角2つを、中心角に重ねる';$('cqaco').textContent=M.c+'°';setv('cqac',M.c);
 stk('cqasay',['Pを動かしても、∠APBの大きさは<b>変わりません</b>。弧ABを動かすと、中心角と円周角がいっしょに変わります。','<b>1つの弧に対する円周角</b>は、P、Q、Rがどこにあっても、<b>すべて等しい</b>です。3つとも、オレンジの弧ABに対する円周角です。','円周角2つ分で、中心角にぴったり重なりました。<b>円周角は、同じ弧に対する中心角の半分</b>です。'],M.to&&M.q>=1?2:M.n>1?1:0)};
inp('cqac',v=>{M.c=v;fit()},g.live('c'));pick('cqan',k=>{M.n=k;fit()});$('cqago').onclick=()=>M.to=+!M.to;
for(const h of['cqaha','cqahb'])dragOn('cqa1',h,p=>{const v=clamp(2*Math.abs(w18(dir(O,[p.x,p.y])+90)),20,300);g.hold('c',v);M.c=Math.round(v/2)*2;fit()},null,()=>g.free('c'));
[0,1,2].forEach(i=>dragOn('cqa1','cqah'+i,p=>{const L=lim(),U=M.U,hi=M.n>1&&i>0?U[i-1]-16:L,lo=M.n>1&&i<2?U[i+1]+16:-L;const v=clamp(near(O,p,90+U[i])-90,lo,hi);g.hold('u'+i,v);U[i]=v},null,()=>g.free('u'+i)));
animate($('cqa1'),step);
parts.inscribed={get:()=>({ce:M.c,n:M.n,U:[...M.U]}),start:d=>{if(d){M.c=d.ce;M.n=d.n;M.U=[...d.U]}M.q=M.to=0;g.clear();M.key='';setv('cqac',M.c,1);step(0)}};
}

/* ---- 2. なぜ半分になる？ ---- */
{
const O=[310,224],R=164,c=100,M={u:14,s:0,v:0,key:''},g=glide();
$('cqb1').innerHTML='<g></g>'+hit('cqbh',34);
// ●＝∠OPA、▲＝∠OPB。どちらも整数になる場所に収める。中心が辺にのる所では、少し吸いつく
const snap=u=>{const s=Math.sign(u)||1;if(Math.abs(Math.abs(u)-c/2)<3.5)return s*c/2;return 2*Math.round((u+c/2)/2)-c/2},kind=()=>Math.abs(M.u)===c/2?1:Math.abs(M.u)<c/2?0:2;
const step=dt=>{M.v=walk(M.v,M.s,dt,1.1);const gk=g.step({u:M.u},dt),k=[gk,M.u,M.s,M.v].join();if(k===M.key)return;M.key=k;
 const u=g.V.u,A=pol(O,R,270-c/2),B=pol(O,R,270+c/2),P=pol(O,R,90+u),Q=pol(O,R,270+u),K=kind(),p1=part(M.v,0),p2=part(M.v,1),p3=part(M.v,2),a=Math.abs(M.u+c/2)/2,b=Math.abs(c/2-M.u)/2,big=a>b;
 const S=[{X:A,c:GR,f:'#d9f0e0',m:'●',v:a,big},{X:B,c:PU,f:'#e9defa',m:'▲',v:b,big:!big}];
 let o=card()+circ(O,R,BL,4,BF)+arc(O,R,270-c/2,270+c/2,OR,9);
 const near0=K===2?[S[big?0:1],S[big?1:0]]:S;
 if(p2>0)for(const s of near0)if(s.v)o+=poly([O,P,s.X],s.f,'none',`opacity="${f1(p2*.9)}"`);
 if(p2<1)o+=`<g opacity="${(1-p2).toFixed(2)}">`+sec(P,44,...btw(P,A,B),RE,.34,4)+sec(O,44,270-c/2,270+c/2,BU,.3,4)+`<g opacity="${K?1:(1-p1).toFixed(2)}">`+lab(P,68,...btw(P,A,B),c/2+'°',RE,22)+lab(O,70,270-c/2,270+c/2,c+'°',BU,22)+'</g></g>';
 o+=ln(P,A,RE,4)+ln(P,B,RE,4)+ln(O,A,BU,4)+ln(O,B,BU,4);
 if(p1>0)o+=ln(P,mix(P,Q,p1),INK,3.5,'stroke-dasharray="9 8"');
 if(p2>0)o+=`<g opacity="${p2.toFixed(2)}">`+tick(O,P,1,INK)+tick(O,A,1,INK,.62)+tick(O,B,1,INK,.62)+'</g>';
 for(const s of S){if(!s.v||!p2)continue;const r=K===2&&s.big?64:44,w=btw(P,Q,s.X),z=btw(s.X,O,P),op=K===2?.24:.36;
  o+=`<g opacity="${p2.toFixed(2)}">`+sec(P,r,...w,s.c,op,3.5)+sec(s.X,40,...z,s.c,op,3.5)+(s.v>7?lab(s.X,58,...z,s.m,s.c,17):'')+(s.v>7&&K!==2?lab(P,64,...w,s.m,s.c,17):'')+'</g>';
  // 2つの底角を、中心Oの外角のところへ集める
  if(p3>0){const m=mix(s.X,O,.5),h=pol(m,dist(s.X,O)/2,dir(m,s.X)+180*p3),d=mix(P,O,p3),z1=z.map(t=>t+180*p3);
   o+=sec(d,r,...w,s.c,op+.1,3.5)+sec(h,40+(r-40)*p3,...z1,s.c,op+.1,3.5);
   if(p3>=1&&K!==2&&s.v>7)o+=lab(O,64,...w,s.m,s.c,17)+lab(O,64,...z1,s.m,s.c,17)}}
 o+=dot(O)+(z=>tx(z[0],z[1]+8,'O',INK,22))(pol(O,22,u>=0?clamp(u,20,88):180-clamp(-u,20,88)))+(p1>=1&&K!==1?dot(Q,INK,5)+nm(O,R,270+u,'Q',INK,24):'')+dot(A)+dot(B)+nm(O,R,270-c/2,'A')+nm(O,R,270+c/2,'B')+knob(P,RE)+nm(O,R,90+u,'P',RE);
 $('cqb1').firstChild.innerHTML=o;at('cqbh',P);picked('cqbk',K);
 const G=sp('cqg','●'),V=sp('cqp','▲'),L=big?G:V,H=big?V:G,one=a?G:V,s=M.s;
 put('cqbq','<div>'+(s===0?`${sp('cqb','∠AOB')} は、${sp('cqr','∠APB')} の2倍？`:s===1?(K===1?'辺が、中心Oを通っている':'点Pから、中心Oを通る線をひく'):s===2?`OA＝OB＝OP だから、<br>${K===1?'二等辺三角形が1つ':'二等辺三角形が2つ'}`:K===0?`∠APB＝${G}＋${V}<br>∠AOB＝${G}${G}＋${V}${V}`:K===1?`∠APB＝${one}<br>∠AOB＝${one}${one}`:`∠APB＝${L}−${H}<br>∠AOB＝${L}${L}−${H}${H}`)+'</div>');
 $('cqbgo').textContent=['線をひく','二等辺三角形を見る','底角を中心Oに集める','はじめから'][s];$('cqbbk').disabled=!s;
 cells('cqbcell',[['●',s>1?a+'°':'？','cqg'],['▲',s>1?b+'°':'？','cqp'],['∠APB',c/2+'°','cqr'],['∠AOB',c+'°','cqb']]);
 const E=['中心Oが、∠APBの<b>内側</b>にあるときから考えよう。円の<b>半径はどれも等しい</b>ことを使います。','線をひくと、∠APBと∠AOBが、それぞれ<b>2つに分かれます</b>。','半径を2辺とする三角形は、<b>二等辺三角形</b>です。だから、2つの<b>底角は等しい</b>です。同じ印の角は、同じ大きさです。','三角形の<b>外角</b>は、となり合わない2つの内角の和と等しいので、中心Oの角は、底角の<b>2つ分</b>です。だから、∠AOBは∠APBの<b>2倍</b>になります。','辺が中心を通るときは、二等辺三角形は<b>1つ</b>です。外角は底角の<b>2つ分</b>なので、∠AOBは∠APBの<b>2倍</b>です。','中心が外側にあるときは、大きい角から小さい角を<b>ひきます</b>。どちらも2つ分なので、差も<b>2倍</b>になります。'];
 stk('cqbsay',E,s<3?s:K===0?3:K===1?4:5)};
pick('cqbk',k=>{const s=M.u<0?-1:1;M.u=k===0?s*16:k===1?s*c/2:s*88});
$('cqbgo').onclick=()=>{M.s=M.s>2?0:M.s+1;if(!M.s)M.v=0};$('cqbbk').onclick=()=>M.s=Math.max(0,M.s-1);
dragOn('cqb1','cqbh',p=>{const v=clamp(near(O,p,90+M.u)-90,-114,114);M.u=snap(v);g.hold('u',Math.abs(M.u)===c/2?M.u:v)},null,()=>g.free('u'));
animate($('cqb1'),step);
parts.whyhalf={get:()=>({u:M.u}),start:d=>{if(d)M.u=d.u;M.s=M.v=0;g.clear();M.key='';step(0)}};
}

/* ---- 3. 半円と直角 ---- */
{
const O=[310,224],R=164,r=134,LG=292,M={k:0,t:0,u:62,h:215,w:10,L:[],key:''},g=glide();
$('cqc1').innerHTML='<g></g>'+hit('cqchb')+hit('cqchp')+hit('cqchr',34)+hit('cqchv',34);
const two=(a,b)=>{const d=Math.abs(w18(2*(a-b)))/2;return d},now=()=>M.h+90+2*M.w,far=()=>M.L.every(l=>two(l.d,now())>=15);
const step=dt=>{let z='';for(const l of M.L){l.p=calm?1:Math.min(1,l.p+dt/.7);z+=(l.p===1)+l.p.toFixed(3)+','}const gk=g.step({t:M.t,u:M.u,h:M.h,w:M.w},dt),k=[gk,M.k,z].join();if(k===M.key)return;M.key=k;const V=g.V;let o=card();
 if(!M.k){const B=pol(O,R,V.t),A=pol(O,R,V.t+180),P=pol(O,R,V.t+V.u),up=V.u>0,w=btw(P,A,B);
  o+=circ(O,R,BL,4,BF)+arc(O,R,...(up?[V.t+180,V.t+360]:[V.t,V.t+180]),OR,9)+sec(O,40,...(up?[V.t+180,V.t+360]:[V.t,V.t+180]),BU,.26,4)+ln(A,B,BU,5)+ln(P,A,RE,4)+ln(P,B,RE,4)+right(P,...w,RE,22)+lab(P,58,...w,'90°',RE,24)+lab(O,64,...(up?[V.t+180,V.t+360]:[V.t,V.t+180]),'180°',BU,22);
  o+=dot(O)+tx(...(q=>[q[0],q[1]+8])(pol(O,20,V.t+(up?90:-90))),'O',INK,22)+dot(A)+nm(O,R,V.t+180,'A')+knob(B,BU)+nm(O,R,V.t,'B')+knob(P,RE)+nm(O,R,V.t+V.u,'P',RE);at('cqchb',B);at('cqchp',P)}
 else{const T=pol(O,r,V.h),d=V.h+180+V.w,a1=d+45,a2=d-45,A=pol(O,r,V.h+270+2*V.w),B=pol(O,r,V.h+90+2*V.w),E=pol(T,LG,a1),F=pol(T,LG,a2),I=pol(T,LG*(Math.SQRT2-1)*1.0,d),in3=[T,E,F].map(p=>mix(I,p,.36)),H=mix(E,F,.5),KN=H;
  // お皿
  o+=`<ellipse cx="${O[0]+4}" cy="${O[1]+9}" rx="${r+6}" ry="${r+4}" fill="#cfdde4"/>`+circ(O,r,'#7fa6ba',4,'#fff')+circ(O,r-9,'#9ccbe2',7)+circ(O,r-36,'#dbe8ee',2.5);
  for(const l of M.L){const p=pol(O,r,l.d),q=pol(O,r,l.d+180);o+=ln(p,mix(p,q,sm(l.p)),RE,4.5)}
  // 三角定規
  o+=`<path d="${pd([T,E,F])}${pd(in3)}" fill="#ffd97a" fill-opacity=".55" fill-rule="evenodd" stroke="#c79a28" stroke-width="3" stroke-linejoin="round"/>`+right(T,a2,a1,'#8a6410',24);
  if(M.L.length>1&&M.L.every(l=>l.p>=1))o+=circ(O,17,RE,3.5)+dot(O,RE,7)+tx(O[0],O[1]-26,'中心',RE,24);
  o+=dot(A,OR,8)+dot(B,OR,8)+nm(O,r,V.h+270+2*V.w,'A',OR)+nm(O,r,V.h+90+2*V.w,'B',OR)+knob(KN,'#8a6410')+knob(T,RE);at('cqchv',T);at('cqchr',KN)}
 $('cqc1').firstChild.innerHTML=o;for(const h of['cqchb','cqchp'])hide(h,M.k);for(const h of['cqchv','cqchr'])hide(h,!M.k);
 picked('cqck',M.k);$('cqccell').hidden=!!M.k;$('cqcq').hidden=$('cqcbt').hidden=$('cqcwb').hidden=!M.k;
 put('cqclead',M.k?'三角定規の直角の先を、お皿のふちに当てます。ふちにそって動かし、茶色の○でかたむけよう。':'点Pを、円にそって指で動かそう。Bを動かすと、直径の向きが変わります。');
 cells('cqccell',[['中心角 ∠AOB','180°','cqb'],['円周角 ∠APB','90°','cqr']]);
 const n=M.L.length;put('cqcq',n===0?'<small>1本目</small><br>定規の辺と、ふちが交わる点を結ぶ':n===1?(far()?'<small>2本目</small><br>もう1本、線をひく':'<small>2本目</small><br>定規を動かして、向きを変えよう'):`<small>完成</small><br>${sp('cqr','線の交わる点が、お皿の中心')}`);
 $('cqcgo').disabled=n>=3||!far();$('cqcgo').textContent=n===0?'AとBを結ぶ':n===1?'もう1本ひく':'3本目で確かめる';$('cqcre').disabled=!n;$('cqcwo').textContent=M.w?Math.abs(M.w)+'°':'まっすぐ';setv('cqcw',M.w);
 stk('cqcsay',['ABが<b>直径</b>のとき、中心角は180°です。円周角はその半分なので、Pがどこにあっても<b>90°</b>になります。','円周角が<b>90°</b>のとき、中心角は180°です。だから、弦ABは必ず<b>直径</b>になります。','直径は、必ず円の<b>中心</b>を通ります。だから、2本の直径が<b>交わる点</b>が中心です。3本目も、同じ点を通るかな？'],!M.k?0:n<2?1:2)};
pick('cqck',k=>{M.k=k});inp('cqcw',v=>M.w=v,g.live('w'));$('cqcgo').onclick=()=>{if(M.L.length<3&&far())M.L.push({d:now(),p:0})};$('cqcre').onclick=()=>{M.L=[];M.key=''};
dragOn('cqc1','cqchb',p=>{const v=near(O,p,M.t);g.hold('t',v);M.t=v},null,()=>g.free('t'));
dragOn('cqc1','cqchp',p=>{let v=w18(dir(O,[p.x,p.y])-M.t);v=(v<0?-1:1)*clamp(Math.abs(v),12,168);if(v*M.u<0){g.free('u');g.V.u=v}g.hold('u',v);M.u=v},null,()=>g.free('u'));
dragOn('cqc1','cqchv',p=>{const v=near(O,p,M.h);g.hold('h',v);M.h=v},null,()=>g.free('h'));
dragOn('cqc1','cqchr',p=>{const v=clamp(w18(dir(pol(O,r,M.h),[p.x,p.y])-M.h-180),-40,40);g.hold('w',v);M.w=Math.round(v/5)*5},null,()=>g.free('w'));
animate($('cqc1'),step);
parts.semicircle={get:()=>({k:M.k,di:M.t,pu:M.u,he:M.h,wi:M.w}),start:d=>{if(d){M.k=d.k;M.t=d.di;M.u=d.pu;M.h=d.he;M.w=d.wi}M.L=[];g.clear();M.key='';setv('cqcw',M.w,1);step(0)}};
}

/* ---- 4. 弧と円周角 ---- */
{
const O=[310,224],R=164,M={md:0,n:12,I:[4,7,12],m:3,T:[20,40,60],a:210,p:450,eq:true,key:''},g=glide(),D0={5:[2,3,5],6:[2,3,6],9:[3,5,9],10:[3,5,10],12:[4,7,12]};
$('cqd1').innerHTML='<g></g>'+hit('cqdh0')+hit('cqdh1')+hit('cqdh2')+[1,2,3,4,5].map(i=>hit('cqdt'+i,24)).join('')+hit('cqdta')+hit('cqdtp');
// 点の番号は、いちばん上が0で反時計回り。A＜B＜P＜A＋n の順をくずさない
const an=i=>90+360/M.n*i,rng=i=>{const[a,b,p]=M.I;return[[p-M.n+1,b-1],[a+1,p-1],[b+1,a+M.n-1]][i]};
// 弧ABを分ける：T は、Aから各点までの弧に対する円周角（最後がB）。a は点A、p は点Pの場所（度）。eq：等しく分けている
const gcd=(a,b)=>b?gcd(b,a%b):a,NM=['C','D','E','F'],SN=m=>[1,10,15,20,5][m-1],LO=m=>Math.max(10,5*m,SN(m)),MX=m=>Math.floor(150/SN(m))*SN(m),tot=()=>M.T[M.m-1],fitP=()=>{const l=M.a+2*tot()+14,h=M.a+346;M.p=clamp(M.p,l,h)};
const even=v=>{v=clamp(Math.round(v/SN(M.m))*SN(M.m),LO(M.m),MX(M.m));M.T=Array.from({length:M.m},(_,i)=>v*(i+1)/M.m);M.eq=true;fitP()};
const split=dt=>{const T0={sa:M.a,sp:M.p};M.T.forEach((v,i)=>T0['t'+(i+1)]=v);const gk=g.step(T0,dt),m=M.m,k=['B',gk,m,M.T,M.eq].join();if(k===M.key)return;M.key=k;
 const V=g.V,a=V.sa,ct=[0,...M.T.map((_,i)=>V['t'+(i+1)])],P=pol(O,R,V.sp),pt=ct.map(v=>pol(O,R,a+2*v)),pa=dir(P,pt[0]),D=M.T.map((v,i)=>v-(i?M.T[i-1]:0)),rt=M.eq?D.map(()=>1):(q=>D.map(v=>v/q))(D.reduce(gcd)),CO=[OR,'#f6b26b'],CP=['#f6c3c9','#fbe0e3'];let o=card()+circ(O,R,BL,4,BF);
 for(let i=0;i<m;i++)o+=poly([P,...Array.from({length:9},(_,j)=>pol(O,R,a+2*(ct[i]+(ct[i+1]-ct[i])*j/8)))],CP[i%2],'none','opacity=".75"');
 for(let i=0;i<m;i++)o+=arc(O,R,a+2*ct[i],a+2*ct[i+1],CO[i%2],11,'style="stroke-linecap:butt"');
 for(let i=1;i<m;i++)o+=ln(P,pt[i],RE,2.5,'stroke-dasharray="5 6"');o+=ln(P,pt[0],RE,4)+ln(P,pt[m],RE,4);
 for(let i=0;i<m;i++){const u=pa+ct[i],w=pa+ct[i+1];o+=sec(P,46,u,w,RE,i%2?.2:.45,4);if(D[i]>=12||m===1)o+=lab(P,70,u,w,D[i]+'°',RE,D[i]<20?17:21);
  if(m>1){const c=pol(O,R-22,a+ct[i]+ct[i+1]);o+=`<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="12" fill="#fff" stroke="${OR}" stroke-width="2.5"/>`+`<text x="${f1(c[0])}" y="${f1(c[1]+6)}" text-anchor="middle" style="fill:#a84a00;font-size:16px;font-weight:900">${rt[i]}</text>`}}
 for(let i=1;i<m;i++)o+=`<circle cx="${f1(pt[i][0])}" cy="${f1(pt[i][1])}" r="9" fill="#fff" stroke="${OR}" stroke-width="4"/>`+nm(O,R,a+2*ct[i],NM[i-1],INK,25);
 o+=dot(O,GY,4)+knob(pt[0],OR)+knob(pt[m],OR)+knob(P,RE)+nm(O,R,a,'A')+nm(O,R,a+2*ct[m],'B')+nm(O,R,V.sp,'P',RE);$('cqd1').firstChild.innerHTML=o;
 at('cqdta',pt[0]);at('cqdtp',P);for(let i=1;i<6;i++){hide('cqdt'+i,i>m);if(i<=m)at('cqdt'+i,pt[i])}
 picked('cqdm',M.eq?m:0);const all=tot();cells('cqdcell2',[['∠APB（全体）',all+'°','cqr'],[M.eq?'1つ分の円周角':'いちばん小さい角',Math.min(...D)+'°']]);
 put('cqdq',m===1?`弧ABに対する円周角 ${sp('cqr',all+'°')}`:M.eq?`${all}° ÷ ${m} ＝ ${sp('cqr',D[0]+'°')}`:`<small>弧の長さの比</small> ${sp('cqo',rt.join('：'))}<br><small>円周角</small> ${sp('cqr',D.map(v=>v+'°').join('：'))}`);
 stk('cqdsay',['弧ABを、いくつに分けるかをえらぼう。Pの角も、いっしょに分かれます。',`弧ABを<b>${m}等分</b>すると、∠APBも<b>${m}等分</b>されます。<b>等しい弧に対する円周角は等しい</b>からです。${m>1?'分けた点を動かして、長さを変えてみよう。':''}`,`弧の長さの比が <b>${rt.join('：')}</b> のとき、円周角の比も <b>${rt.join('：')}</b> になります。円周角は、<b>弧の長さに比例</b>します。`],m===1?0:M.eq?1:2)};
const face=()=>{picked('cqdk',M.md);$('cqdA').hidden=!!M.md;$('cqdA2').hidden=!!M.md;$('cqdcell').hidden=!!M.md;$('cqdB').hidden=!M.md;$('cqdcell2').hidden=!M.md;for(const h of['cqdh0','cqdh1','cqdh2'])hide(h,!!M.md);for(const h of[1,2,3,4,5,'a','p'])hide('cqdt'+h,!M.md);put('cqdlead',M.md?'弧ABを分けて、角の分かれ方を見よう。A、B、Pと、分けた点は指で動かせます。':'円周を同じ長さに分けました。A、B、Pを指で動かして、弧の長さと円周角をくらべよう。');g.clear();M.key=''};
const step=dt=>{if(M.md)return split(dt);const gk=g.step({a:an(M.I[0]),b:an(M.I[1]),p:an(M.I[2])},dt),k=[gk,M.n,M.I].join();if(k===M.key)return;M.key=k;
 const{a,b,p}=g.V,P=pol(O,R,p),A=pol(O,R,a),B=pol(O,R,b),st=360/M.n,n=M.I[1]-M.I[0],one=180/M.n;let o=card()+circ(O,R,BL,4,BF);
 // 弧と角を、1つ分ずつ色を変えて見せる
 const cut=[a];for(let i=Math.floor(a/st-90/st+.02)+1;90+i*st<b-1;i++)if(90+i*st>a+1)cut.push(90+i*st);cut.push(b);
 const pa=dir(P,A);for(let i=0;i+1<cut.length;i++){const c=i%2?'#f6b26b':OR;o+=poly([P,...Array.from({length:7},(_,j)=>pol(O,R,cut[i]+(cut[i+1]-cut[i])*j/6))],i%2?'#fbe0e3':'#f6c3c9','none','opacity=".75"')}
 for(let i=0;i+1<cut.length;i++)o+=arc(O,R,cut[i],cut[i+1],i%2?'#f6b26b':OR,11,'style="stroke-linecap:butt"');
 for(let i=1;i+1<cut.length;i++)o+=ln(P,pol(O,R,cut[i]),RE,2.5,'stroke-dasharray="5 6"');
 o+=ln(P,A,RE,4)+ln(P,B,RE,4);for(let i=0;i+1<cut.length;i++)o+=sec(P,50,pa+(cut[i]-a)/2,pa+(cut[i+1]-a)/2,RE,i%2?.2:.45,4);
 for(let i=0;i<M.n;i++)o+=dot(pol(O,R,an(i)),INK,5);
 o+=lab(P,78,pa,pa+(b-a)/2,n*one+'°',RE,25)+dot(O,GY,4)+knob(A,OR)+knob(B,OR)+knob(P,RE)+nm(O,R,a,'A')+nm(O,R,b,'B')+nm(O,R,p,'P',RE);
 $('cqd1').firstChild.innerHTML=o;at('cqdh0',A);at('cqdh1',B);at('cqdh2',P);picked('cqdn',M.n);
 cells('cqdcell',[['弧AB',n+`<small>${n<10?'つ':'個'}分</small>`,'cqo'],['1つ分の円周角',one+'°'],['∠APB',n*one+'°','cqr']]);put('cqdq',`${one}° × ${n} ＝ ${sp('cqr',n*one+'°')}`);
 $('cqdup').disabled=n>=M.n-2;$('cqddn').disabled=n<=1;
 stk('cqdsay',[`円周全体の中心角は360°なので、円周角で考えると<b>180°分</b>です。${M.n}等分した弧1つ分の円周角は、180°÷${M.n}＝<b>${one}°</b>です。`,`弧が<b>${n}倍</b>になると、円周角も<b>${n}倍</b>です。等しい弧に対する円周角は等しいので、小さい角はどれも<b>${one}°</b>です。`],n>1?1:0)};
pick('cqdn',k=>{M.n=k;M.I=[...D0[k]]});const len=d=>{const I=M.I,k=clamp(I[1]-I[0]+d,1,M.n-2);I[1]=I[0]+k;if(I[2]<=I[1]){if(d>0&&I[2]+1<=I[0]+M.n-1)I[2]=I[1]+1;else{I[0]--;I[1]--}}};$('cqdup').onclick=()=>len(1);$('cqddn').onclick=()=>len(-1);
['a','b','p'].forEach((k,i)=>dragOn('cqd1','cqdh'+i,p=>{const[lo,hi]=rng(i),v=clamp(near(O,p,an(M.I[i])),an(lo),an(hi));g.hold(k,v);M.I[i]=clamp(Math.round((v-90)*M.n/360),lo,hi)},null,()=>g.free(k)));
pick('cqdk',k=>{if(k!==M.md){M.md=k;face()}});pick('cqdm',k=>{const v=tot();M.m=k;even(v)});
const grid=()=>{if(!M.eq)return;M.eq=false;M.T=M.T.map(v=>Math.round(v/5)*5)};
[1,2,3,4,5].forEach(i=>dragOn('cqd1','cqdt'+i,p=>{const v=(near(O,p,M.a+2*(g.V['t'+i]??M.T[i-1]))-M.a)/2;if(i===M.m){if(M.eq){const w=clamp(v,LO(M.m),MX(M.m));even(w);for(let j=1;j<=M.m;j++)g.hold('t'+j,w*j/M.m)}else{const w=clamp(v,M.T[i-2]+5,150);g.hold('t'+i,w);M.T[i-1]=Math.round(w/5)*5;fitP()}return}
 grid();const w=clamp(v,(i>1?M.T[i-2]:0)+5,M.T[i]-5);g.hold('t'+i,w);M.T[i-1]=Math.round(w/5)*5},null,()=>{for(let j=1;j<6;j++)g.free('t'+j)}));
dragOn('cqd1','cqdta',p=>{const v=near(O,p,M.a);g.hold('sa',v);const d=v-M.a;M.a=v;M.p+=d;g.hold('sp',M.p)},null,()=>g.free('sa','sp'));
dragOn('cqd1','cqdtp',p=>{const v=clamp(near(O,p,M.p),M.a+2*tot()+14,M.a+346);g.hold('sp',v);M.p=v},null,()=>g.free('sp'));
animate($('cqd1'),step);
parts.arcratio={get:()=>({md:M.md,n:M.n,I:[...M.I],m:M.m,T:[...M.T],sa:M.a,sp:M.p,eq:M.eq}),start:d=>{if(d){M.md=d.md;M.n=d.n;M.I=[...d.I];M.m=d.m;M.T=[...d.T];M.a=d.sa;M.p=d.sp;M.eq=d.eq}face();step(0)}};
}

/* ---- 5. 角度を求める ---- */
{
const O=[310,224],R=164,M={k:0,T:[[130,220,320,400],[222,326,448],[118,250]],s:0,v:0,key:''},g=glide(),X='<tspan font-style="italic">x</tspan>';
$('cqe1').innerHTML='<g></g>'+[0,1,2,3].map(i=>hit('cqeh'+i)).join('');
// 点どうしの間の弧の、いちばん短い・長い角度
const RG=[[[44,150],[44,150],[44,150],[44,150]],[[44,156],[74,156],[74,156]]],NS=[2,3,3];
const lim=i=>{const T=M.T[M.k],n=T.length;if(M.k===2)return i?[204,336]:[30,150];const r=RG[M.k],pv=T[(i+n-1)%n]-(i?0:360),nx=T[(i+1)%n]+(i===n-1?360:0);return[Math.max(pv+r[(i+n-1)%n][0],nx-r[i][1]),Math.min(pv+r[(i+n-1)%n][1],nx-r[i][0])]};
const step=dt=>{M.v=walk(M.v,M.s,dt,.7);const S=M.T[M.k],T={};S.forEach((v,i)=>T['p'+i]=v);const gk=g.step(T,dt),k=[gk,M.k,S,M.s,M.v].join();if(k===M.key)return;M.key=k;
 const V=S.map((_,i)=>g.V['p'+i]),Z=V.map(v=>pol(O,R,v)),s=M.s,q=i=>part(M.v,i),op=(i,h)=>q(i)>0?`<g opacity="${q(i).toFixed(2)}">${h}</g>`:'',e=lab;let o=card()+circ(O,R,BL,4,BF),Q,L,x;const fin=s>=NS[M.k];
 if(M.k===0){const[A,B,C,D]=Z,E=cross(A,C,B,D),p=(S[2]-S[1])/2;x=(S[0]+360-S[3])/2;const t=p+x;
  o+=op(0,arc(O,R,V[1],V[2],OR,10))+op(1,poly([D,E,C],'#ffe9c9'));
  o+=ln(A,B)+ln(C,D)+ln(A,C)+ln(B,D)+sec(A,36,...btw(A,B,C),RE,.34)+e(A,60,...btw(A,B,C),p+'°',RE,22)+sec(E,26,...btw(E,B,C),BU,.3)+e(E,50,...btw(E,B,C),t+'°',BU,22)+sec(C,36,...btw(C,A,D),OR,.36)+e(C,60,...btw(C,A,D),fin?x+'°':X,OR,24)+op(0,sec(D,36,...btw(D,B,C),RE,.34)+e(D,60,...btw(D,B,C),p+'°',RE,22))+dot(E,INK,5);
  Q=['∠<i>x</i> は何度？',`${sp('cqr','∠BDC＝∠BAC＝'+p+'°')}`,`${sp('cqo',`∠<i>x</i>＝${t}°−${p}°＝${x}°`)}`];
  L=['赤い角と同じ大きさの角は、どこにあるかな？ <b>同じ弧に対する円周角</b>をさがそう。','∠BACと∠BDCは、どちらも<b>弧BC</b>に対する円周角なので、等しいです。','色のついた三角形で考えます。青い角は<b>外角</b>なので、∠<i>x</i> と赤い角の<b>和</b>に等しいです。'];
  Z.forEach((z,i)=>o+=knob(z)+nm(O,R,V[i],'ABCD'[i]))}
 else if(M.k===1){const[A,B,P]=Z,a=90-(S[0]+360-S[2])/2,b=90-(S[2]-S[1])/2;x=2*(a+b);const w=btw(P,A,B);
  o+=op(0,poly([O,A,P],'#d9f0e0')+poly([O,B,P],'#e9defa'))+op(2,arc(O,R,V[0],V[1],OR,10));
  o+=ln(P,A)+ln(P,B)+ln(O,A)+ln(O,B)+op(0,ln(P,O,INK,3.5,'stroke-dasharray="9 8"')+tick(O,A,1,INK)+tick(O,B,1,INK)+tick(O,P,1,INK));
  o+=sec(A,40,...btw(A,O,P),GR,.34)+e(A,64,...btw(A,O,P),a+'°',GR,22)+sec(B,40,...btw(B,O,P),PU,.3)+e(B,64,...btw(B,O,P),b+'°',PU,22)+sec(O,34,V[0],V[1],OR,.36)+e(O,60,V[0],V[1],fin?x+'°':X,OR,24);
  if(s<2||M.v<2)o+=op(0,sec(P,44,...btw(P,A,O),GR,.34)+e(P,68,...btw(P,A,O),a+'°',GR,19)+sec(P,44,...btw(P,O,B),PU,.3)+e(P,68,...btw(P,O,B),b+'°',PU,19));else o+=sec(P,44,...w,RE,.34)+e(P,70,...w,a+b+'°',RE,23);
  o+=dot(O)+tx(O[0]+20,O[1]-8,'O',INK,22);
  Q=['∠<i>x</i> は何度？','OA＝OP、OB＝OP',`${sp('cqr',`∠APB＝${a}°＋${b}°＝${a+b}°`)}`,`${sp('cqo',`∠<i>x</i>＝${a+b}°×2＝${x}°`)}`];
  L=['∠<i>x</i> は、弧ABに対する<b>中心角</b>です。円周角∠APBが分かれば求められます。どこに線をひけばいいかな？','<b>PとOを結ぶ</b>と、半径を2辺とする<b>二等辺三角形</b>が2つできます。底角が等しいので、Pの角が分かります。','2つの角をたすと、<b>円周角∠APB</b>の大きさになります。','中心角は、同じ弧に対する円周角の<b>2倍</b>です。'];
  Z.forEach((z,i)=>o+=knob(z)+nm(O,R,V[i],'ABP'[i]))}
 else{const[C,D]=Z,A=pol(O,R,180),B=pol(O,R,0),p=S[0]/2;x=90-p;
  o+=op(2,arc(O,R,V[0],180,OR,10))+op(0,poly([A,B,C],'#ffe9c9'));
  o+=ln(A,B)+ln(A,C)+ln(A,D)+ln(C,D)+op(0,ln(B,C,INK,3.5,'stroke-dasharray="9 8"')+right(C,...btw(C,A,B),GR,20)+(d=>{const p=pol(C,52,(dir(C,D)+btw(C,D,B)[1])/2);return tx(p[0],p[1]+7,'90°',GR,20)})());
  o+=sec(A,44,...btw(A,B,C),RE,.34)+e(A,70,...btw(A,B,C),p+'°',RE,22)+op(1,sec(B,40,...btw(B,A,C),PU,.3)+e(B,66,...btw(B,A,C),x+'°',PU,22))+sec(D,40,...btw(D,A,C),OR,.36)+e(D,64,...btw(D,A,C),fin?x+'°':X,OR,24)+dot(O)+tx(O[0]+4,O[1]+26,'O',INK,22)+dot(A)+dot(B)+nm(O,R,180,'A')+nm(O,R,0,'B')+knob(C)+knob(D)+nm(O,R,V[0],'C')+nm(O,R,V[1],'D');
  Q=['∠<i>x</i> は何度？<br><small>ABは円Oの直径</small>',sp('cqg','∠ACB＝90°'),sp('cqp',`∠ABC＝180°−90°−${p}°＝${x}°`),sp('cqo',`∠<i>x</i>＝∠ABC＝${x}°`)];
  L=['<b>直径</b>があるときは、<b>直角</b>をつくれないか考えよう。','<b>BとCを結ぶ</b>と、∠ACBは半円の弧に対する円周角なので、<b>90°</b>です。','三角形ABCの内角の和は<b>180°</b>なので、∠ABCが分かります。','∠ABCと∠<i>x</i> は、どちらも<b>弧AC</b>に対する円周角なので、等しいです。']}
 $('cqe1').firstChild.innerHTML=o;[0,1,2,3].forEach(i=>{hide('cqeh'+i,i>=Z.length);if(i<Z.length)at('cqeh'+i,Z[i])});picked('cqek',M.k);
 stk('cqeq',Q,s);stk('cqesay',L,s);$('cqego').textContent=s?fin?'はじめから':'次へ':'考え方を見る';$('cqebk').disabled=!s};
pick('cqek',k=>{if(k===M.k)return;M.k=k;M.s=M.v=0;g.clear()});$('cqego').onclick=()=>{M.s=M.s>=NS[M.k]?0:M.s+1;if(!M.s)M.v=0};$('cqebk').onclick=()=>M.s=Math.max(0,M.s-1);
$('cqenx').onclick=()=>{const T=M.T[M.k],was=T.join();do{for(let r=0;r<3;r++)T.forEach((_,i)=>{const[lo,hi]=lim(i);T[i]=2*Math.round((lo+Math.random()*(hi-lo))/2);T[i]=clamp(T[i],lo,hi)})}while(T.join()===was);M.s=M.v=0};
[0,1,2,3].forEach(i=>dragOn('cqe1','cqeh'+i,p=>{const T=M.T[M.k],[lo,hi]=lim(i),v=clamp(near(O,p,T[i]),lo,hi);g.hold('p'+i,v);T[i]=2*Math.round(v/2)},null,()=>g.free('p'+i)));
animate($('cqe1'),step);
parts.circang={get:()=>({k:M.k,T:M.T.map(v=>[...v])}),start:d=>{if(d){M.k=d.k;M.T=d.T.map(v=>[...v])}M.s=M.v=0;g.clear();M.key='';step(0)}};
}

/* ---- 6. 2本の弦がつくる角 ---- */
{
const O=[310,224],R=164,M={n:12,I:[2,5,9,11],s:0,v:0,key:''},g=glide(),D0={9:[2,4,7,8],10:[2,5,8,9],12:[2,5,9,11]},X='<tspan font-style="italic">x</tspan>';
$('cqk1').innerHTML='<g></g>'+[0,1,2,3].map(i=>hit('cqkh'+i)).join('');
// 点の番号は、いちばん上が0で反時計回り。A、B、C、D の順。弧BCと弧DAは2つ分より短くしない
const an=i=>90+360/M.n*i,GP=[1,2,1,2],rng=i=>{const I=M.I,n=M.n,pv=I[(i+3)%4]-(i?0:n),nx=I[(i+1)%4]+(i===3?n:0);return[pv+GP[(i+3)%4],nx-GP[i]]};
const step=dt=>{M.v=walk(M.v,M.s,dt,1);const T={};M.I.forEach((v,i)=>T['p'+i]=an(v));const gk=g.step(T,dt),k=[gk,M.n,M.I,M.s,M.v].join();if(k===M.key)return;M.key=k;
 const V=[0,1,2,3].map(i=>g.V['p'+i]),[A,B,C,D]=V.map(v=>pol(O,R,v)),Z=cross(A,C,B,D),one=180/M.n,k1=M.I[1]-M.I[0],k2=M.I[3]-M.I[2],a=k1*one,b=k2*one,s=M.s,q=i=>part(M.v,i),op=(t,h)=>t>0?`<g opacity="${t.toFixed(3)}">${h}</g>`:'',fin=s>=3;
 let o=card()+circ(O,R,BL,4,BF);
 // 使う弧だけ、1つ分ずつ色を変える
 const st=360/M.n,seg=(i,j,c1,c2)=>{let h='';const w=V[j]-V[i],n=Math.max(1,Math.round(w/st));for(let t=0;t<n;t++)h+=arc(O,R,V[i]+w*t/n,V[i]+w*(t+1)/n,t%2?c2:c1,11,'style="stroke-linecap:butt"');return h};
 o+=op(q(1),seg(0,1,GR,'#7cc79a')+seg(2,3,PU,'#b48fe6'));
 o+=op(q(0),poly([Z,B,C],'#ffe9c9')+ln(B,C,INK,3.5,'stroke-dasharray="9 8"'))+ln(A,C)+ln(B,D);
 const wc=btw(C,A,B),wb=btw(B,C,D),wx=btw(Z,A,B),t=q(2);
 o+=op(q(0),sec(C,44,...wc,GR,.36)+sec(B,44,...wb,PU,.32));
 o+=op(q(1),lab(C,70,...wc,a+'°',GR,21)+lab(B,70,...wb,b+'°',PU,21));
 // 2つの角を、交点のところへ集める。緑はそのまま動かし、紫は半回転させる
 if(t>0){const m=mix(B,Z,.5),h=pol(m,dist(B,Z)/2,dir(m,B)+180*t);o+=sec(mix(C,Z,t),44,...wc,GR,.45)+sec(h,44,...wb.map(w=>w+180*t),PU,.42)}
 if(M.v<2.02)o+=sec(Z,34,...wx,OR,.36,4);
 o+=lab(Z,fin&&M.v>=3?72:62,...wx,fin&&M.v>=3?a+b+'°':X,'#c85a00',26);
 for(let i=0;i<M.n;i++)o+=dot(pol(O,R,an(i)),INK,5);
 o+=dot(Z,INK,5);[A,B,C,D].forEach((p,i)=>o+=knob(p)+nm(O,R,V[i],'ABCD'[i]));
 $('cqk1').firstChild.innerHTML=o;[A,B,C,D].forEach((p,i)=>at('cqkh'+i,p));picked('cqkn',M.n);
 cells('cqkcell',[['弧AB',k1+`<small>${k1<10?'つ':'個'}分</small>`,'cqg'],['弧CD',k2+`<small>${k2<10?'つ':'個'}分</small>`,'cqp'],['1つ分の円周角',s>1?one+'°':'？']]);
 stk('cqkq',['∠<i>x</i> は何度？',`∠<i>x</i>＝${sp('cqg','∠ACB')}＋${sp('cqp','∠DBC')}`,`${sp('cqg',`${one}°×${k1}＝${a}°`)}、${sp('cqp',`${one}°×${k2}＝${b}°`)}`,`∠<i>x</i>＝${sp('cqg',a+'°')}＋${sp('cqp',b+'°')}＝${sp('cqo',a+b+'°')}`],s);
 stk('cqksay',[`円周を${M.n}等分した点です。∠<i>x</i> は、頂点が<b>円周上にない</b>ので、円周角ではありません。どこに線をひけば、円周角がつくれるかな？`,'<b>BとCを結ぶ</b>と、三角形ができます。∠<i>x</i> はその三角形の<b>外角</b>なので、はなれた2つの内角の和と等しいです。',`2つの内角は、どちらも<b>円周角</b>です。弧1つ分の円周角は180°÷${M.n}＝<b>${one}°</b>なので、弧の数から分かります。`,'2つの角を集めると、∠<i>x</i> になります。<b>弧ABと弧CDに対する円周角の和</b>です。点を動かして、ほかの場所でも確かめよう。'],s);
 $('cqkgo').textContent=['線をひく','弧の数から求める','2つの角を集める','はじめから'][s];$('cqkbk').disabled=!s};
pick('cqkn',k=>{if(k===M.n)return;M.n=k;M.I=[...D0[k]]});$('cqkgo').onclick=()=>{M.s=M.s>2?0:M.s+1;if(!M.s)M.v=0};$('cqkbk').onclick=()=>M.s=Math.max(0,M.s-1);
$('cqknx').onclick=()=>{const was=M.I.join();do{for(let r=0;r<4;r++)for(let i=0;i<4;i++){const[lo,hi]=rng(i);M.I[i]=lo+Math.floor(Math.random()*(hi-lo+1))}const m=Math.floor(M.I[0]/M.n)*M.n;M.I=M.I.map(v=>v-m)}while(M.I.join()===was);M.s=M.v=0};
[0,1,2,3].forEach(i=>dragOn('cqk1','cqkh'+i,p=>{const[lo,hi]=rng(i),v=clamp(near(O,p,an(M.I[i])),an(lo),an(hi));g.hold('p'+i,v);M.I[i]=clamp(Math.round((v-90)*M.n/360),lo,hi)},null,()=>g.free('p'+i)));
animate($('cqk1'),step);
parts.chordang={get:()=>({n:M.n,I:[...M.I]}),start:d=>{if(d){M.n=d.n;M.I=[...d.I]}M.s=M.v=0;g.clear();M.key='';step(0)}};
}

/* ---- 7. 同じ角の点を集める ---- */
{
const A=[225,362],B=[395,362],W={30:PU,45:BU,60:GR,90:RE},M={w:45,u:-45,ci:0,D:{},Q:[],n:0,key:''},g=glide();
$('cqf1').innerHTML='<g></g>'+hit('cqfh',36);
const geo=w=>{const r=85/Math.sin(w*RD);return{r,o:[310,362-85/Math.tan(w*RD)],L:180-w-9,st:Math.round(15/r/RD)}};
const mark=(w,a,b)=>{const G=geo(w),D=M.D[w]||(M.D[w]=new Set()),i=Math.round(a/G.st),j=Math.round(b/G.st),z=D.size;for(let k=Math.min(i,j);k<=Math.max(i,j);k++)if(Math.abs(k*G.st)<=G.L)D.add(k);if(D.size!==z)M.n++};
const cover=w=>{const G=geo(w);return(M.D[w]?.size||0)/(2*Math.floor(G.L/G.st)+1)};
let last=null;
const step=dt=>{if(M.Q.length){const t=M.Q[0],d=t-M.u,v=(calm?1e9:85)*dt;if(calm||Math.abs(d)<=v){M.u=t;M.Q.shift()}else M.u+=Math.sign(d)*v;g.hold('u',M.u);if(!M.Q.length)g.free('u')}
 const gk=g.step({u:M.u},dt),G=geo(M.w),u=g.V.u;if(last&&last[0]===M.w&&Math.abs(last[1]-u)>.01)mark(M.w,last[1],u);last=[M.w,u];
 const k=[gk,M.w,M.ci,M.n,M.Q.length].join();if(k===M.key)return;M.key=k;
 const T=pol(G.o,G.r,90+u),a=dir(T,A),c=W[M.w];let o=card();
 // 印（ほかの角で集めた分も残す）
 const ws=Object.keys(W).map(Number);if(M.ci)for(const w of ws)if(M.D[w]?.size||w===M.w){const H=geo(w);o+=circ(H.o,H.r,W[w],w===M.w?4:2.5,'none',w===M.w?'opacity=".75"':'opacity=".4"')}
 for(const w of ws)if(M.D[w]){const H=geo(w);for(const i of M.D[w])o+=dot(pol(H.o,H.r,90+i*H.st),W[w],w===M.w?6:4.5)}
 // 三角定規。30°と60°は同じ定規、45°と90°は同じ定規
 const s=M.w===30?[347,400]:M.w===60?[200,400]:M.w===45?[247,350]:[247,247],E=pol(T,s[0],a),F=pol(T,s[1],a+M.w),x=[dist(E,F),s[1],s[0]],sum=x[0]+x[1]+x[2],I=[0,1].map(i=>(T[i]*x[0]+E[i]*x[1]+F[i]*x[2])/sum);
 o+=`<path d="${pd([T,E,F])}${pd([T,E,F].map(p=>mix(I,p,.34)))}" fill="#ffd97a" fill-opacity=".5" fill-rule="evenodd" stroke="#c79a28" stroke-width="3" stroke-linejoin="round"/>`+sec(T,M.w===30?56:36,a,a+M.w,c,.35,4)+lab(T,M.w===30?84:64,a,a+M.w,M.w+'°',c,23);
 for(const[p,n,d]of[[A,'A',-26],[B,'B',26]])o+=ln([p[0],p[1]],[p[0],p[1]+4],'#6d828e',14)+`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${INK}" stroke="#fff" stroke-width="2.5"/>`+tx(p[0]+d,p[1]+34,n,INK,24);
 o+=knob(T,c);$('cqf1').firstChild.innerHTML=o;at('cqfh',T);picked('cqfk',M.w);
 const cv=cover(M.w),ok=cv>.75;$('cqfci').textContent=M.ci?'円をかくす':'円をかいて確かめる';$('cqfre').disabled=!Object.values(M.D).some(d=>d.size);$('cqfgo').disabled=M.Q.length>0;
 stk('cqfq',['角の先は、どんな線の上を動く？',sp('cqo','印は、円の弧の上に並ぶ')],ok||M.ci?1:0);
 const many=Object.values(M.D).filter(d=>d.size>5).length>1;
 stk('cqfsay',['角の先から見ると、AとBは、いつも<b>同じ角度</b>に見えています。角の先を、はしからはしまで動かしてみよう。','ABについて同じ側にあって、<b>∠APBが等しい点P</b>を集めると、AとBを通る<b>円の弧</b>になります。これが<b>円周角の定理の逆</b>です。','角が<b>大きい</b>ほど、弧は<b>ABの近く</b>にできます。90°のときは、ABを<b>直径</b>とする半円です。'],many?2:ok||M.ci?1:0)};
pick('cqfk',k=>{if(k===M.w)return;M.w=k;M.Q=[];last=null;const L=geo(k).L;M.u=clamp(M.u,-L,L);g.clear()});
$('cqfgo').onclick=()=>{const L=geo(M.w).L,s=M.u<0?-1:1;M.Q=[s*L,-s*L,s*30]};$('cqfci').onclick=()=>M.ci=+!M.ci;$('cqfre').onclick=()=>{M.D={};M.n++};
dragOn('cqf1','cqfh',p=>{const G=geo(M.w),v=clamp(near(G.o,p,90+M.u)-90,-G.L,G.L);g.hold('u',v);M.u=v},()=>M.Q=[],()=>g.free('u'));
animate($('cqf1'),step);
parts.sameangle={get:()=>({ag:M.w,u:M.u,ci:M.ci}),start:d=>{if(d){M.w=d.ag;M.u=d.u;M.ci=d.ci}M.D={};M.Q=[];M.n++;last=null;g.clear();M.key='';step(0)}};
}

/* ---- 8. 円の内側と外側 ---- */
{
const A=[210,340],B=[410,340],M={w:55,P:[262,232],on:false,sh:0,q:0,D:[],key:''},g=glide();
$('cqg1').innerHTML='<g></g>'+hit('cqgh',36);
const geo=w=>{const r=100/Math.sin(w*RD);return{r,o:[310,340-100/Math.tan(w*RD)]}},area=q=>q[0]>=34&&q[0]<=586&&q[1]>=40&&q[1]<=304;
// ∠APB が、1°の位までで ∠ACB と等しいときは、ちょうど円周上に置く
const put1=q=>{const G=geo(M.w),r=pol(G.o,G.r,dir(G.o,q));M.on=Math.round(ang(q,A,B))===M.w&&area(r);M.P=M.on?r:q};
const step=dt=>{M.q=walk(M.q,M.sh,dt,.5);const gk=g.step({w:M.w},dt),[P]=follow(M.D,[M.P],dt),k=[gk,M.w,...P,M.on,M.q].join();if(k===M.key)return;M.key=k;
 const w=g.V.w,G=geo(w),C=pol(G.o,G.r,90-Math.min(62,150-w)),v=M.on?M.w:Math.round(ang(M.P,A,B)),K=M.on?1:v>M.w?0:2,pc=[OR,GR,BU][K],pk=['cqo','cqg','cqb'][K];let o=card();
 if(M.q)o+=`<g opacity="${M.q.toFixed(2)}">`+circ(G.o,G.r,BL,4,BF)+'</g>';
 o+=ln(A,C,RE,3.5)+ln(B,C,RE,3.5)+sec(C,38,...btw(C,A,B),RE,.3,3.5);
 let en='B';
 // 円周上の点Qとくらべる
 if(M.q&&K!==1){let Q=null,S=null,E=null;for(const[a,b]of P[0]<310?[[B,A],[A,B]]:[[A,B],[B,A]]){const d=dir(a,P),t=2*G.r*Math.cos((dir(a,G.o)-d)*RD),q=pol(a,t,d);if(t>30&&q[1]<332&&(K===0)===(t>dist(a,P))){Q=q;S=a;E=b;en=b===A?'A':'B';break}}
  if(Q&&dist(Q,P)>14)o+=`<g opacity="${M.q.toFixed(2)}">`+ln(S,Q,GY,3,ds)+ln(Q,E,GY,3,ds)+sec(Q,28,...btw(Q,A,B),RE,.3,3)+dot(Q,INK,6)+(dist(Q,P)>44?(t=>{const r=pol(Q,25,Math.sin((t+90)*RD)>0?t+90:t-90);return tx(r[0],r[1]+8,'Q',INK,21)})(dir(S,P)):'')+'</g>'}
 o+=ln(A,B,INK,4)+ln(P,A,pc,4.5)+ln(P,B,pc,4.5)+sec(P,42,...btw(P,A,B),pc,.36,4)+lab(P,66,...btw(P,A,B),v+'°',pc,24)+dot(A)+dot(B)+tx(A[0]-22,A[1]+16,'A',INK,23)+tx(B[0]+22,B[1]+16,'B',INK,23)+dot(C,RE,7)+nm(G.o,G.r,90-Math.min(62,150-w),'C',RE)+knob(P,pc)+tx(P[0]+(P[0]<56?26:P[0]<310||P[0]>564?-26:26),P[1]-10,'P',pc,24);
 $('cqg1').firstChild.innerHTML=o;at('cqgh',P);
 cells('cqgcell',[['∠APB',v+'°',pk],['∠ACB',M.w+'°','cqr'],['Pの場所',M.sh?['内側','円周上','外側'][K]:'？',pk]]);
 stk('cqgq',[`${sp('cqo','∠APB ＞ ∠ACB')}`,`${sp('cqg','∠APB ＝ ∠ACB')}`,`${sp('cqb','∠APB ＜ ∠ACB')}`],K);$('cqggo').textContent=M.sh?'円をかくす':'A、B、Cを通る円を見る';$('cqgwo').textContent=M.w+'°';setv('cqgw',M.w);
 stk('cqgsay',['∠APBが大きすぎるときは、点Pを<b>ABから遠ざけよう</b>。','等しくなりました。同じ大きさになる場所は、ほかにもあるかな？ <b>円</b>も見てみよう。','∠APBが小さすぎるときは、点Pを<b>ABに近づけよう</b>。',`点Pは円の<b>内側</b>です。∠APBは三角形PQ${en}の<b>外角</b>なので、円周上の∠AQBより<b>大きく</b>なります。`,'<b>∠APB＝∠ACB</b> で、PとCがABの同じ側にあるので、4点<b>A、B、C、Pは1つの円周上</b>にあります。',`点Pは円の<b>外側</b>です。今度は∠AQBが三角形PQ${en}の<b>外角</b>なので、∠APBは<b>小さく</b>なります。`],K+(M.sh?3:0))};
inp('cqgw',v=>{const on=M.on;M.w=v;if(on){const G=geo(v),q=pol(G.o,G.r,dir(G.o,M.P));if(area(q)){M.P=q;return}}put1(M.P)},g.live('w'));$('cqggo').onclick=()=>M.sh=+!M.sh;
dragOn('cqg1','cqgh',p=>put1([clamp(p.x,34,586),clamp(p.y,40,304)]));
animate($('cqg1'),step);
parts.inout={get:()=>({ag:M.w,P:[...M.P],sh:M.sh}),start:d=>{if(d){M.w=d.ag;M.P=[...d.P];M.sh=d.sh}M.q=M.sh;M.D=[];g.clear();put1(M.P);M.key='';setv('cqgw',M.w,1);step(0)}};
}

/* ---- 9. かくれた円を見つける ---- */
{
const O=[310,228],R=162,B1=[165,288],C1=[455,288],M={k:0,T:[134,212,328,412],G:[62,56],s:0,v:0,key:''},g=glide(),X='<tspan font-style="italic">x</tspan>',NS=[2,3];
$('cql1').innerHTML='<g></g>'+[0,1,2,3].map(i=>hit('cqlh'+i)).join('')+hit('cqlha',34);
// 1つめの図：4点はかくれた円の上を動く。2つめの図：∠B と ∠C で頂点Aの場所を決める
const lim=i=>{const T=M.T,pv=T[(i+3)%4]-(i?0:360),nx=T[(i+1)%4]+(i===3?360:0);return[Math.max(pv+48,nx-150),Math.min(pv+150,nx-48)]};
const top=(b,c)=>{const l=dist(B1,C1)*Math.sin(c*RD)/Math.sin((b+c)*RD);return pol(B1,l,b)},okA=q=>{const b=ang(B1,q,C1),c=ang(C1,q,B1);return q[1]<250&&q[1]>=46&&b>=44&&b<=74&&c>=44&&c<=74&&b+c>=114},foot=(p,a,b)=>{const t=((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/dist(a,b)**2;return mix(a,b,t)};
const step=dt=>{M.v=walk(M.v,M.s,dt,.9);const T={b:M.G[0],c:M.G[1]};M.T.forEach((v,i)=>T['p'+i]=v);const gk=g.step(T,dt),k=[gk,M.k,M.T,M.G,M.s,M.v].join();if(k===M.key)return;M.key=k;
 const s=M.s,fin=s>=NS[M.k],q=i=>part(M.v,i),op=(t,h)=>t>0?`<g opacity="${t.toFixed(3)}">${h}</g>`:'',V=g.V;let o=card(),Q,L;
 if(!M.k){const a=[0,1,2,3].map(i=>V['p'+i]),[A,B,C,D]=a.map(v=>pol(O,R,v)),p=(M.T[2]-M.T[1])/2,x=(M.T[1]-M.T[0])/2;
  o+=op(q(0),circ(O,R,'none',0,BF))+arc(O,R,a[1],a[1]+360*q(0),BL,4)+op(q(1),arc(O,R,a[0],a[1],GR,10));
  o+=ln(A,B)+ln(B,C)+ln(C,D)+ln(D,A)+ln(A,C)+ln(B,D);
  o+=sec(A,40,...btw(A,B,C),RE,.36,4)+lab(A,64,...btw(A,B,C),p+'°',RE,22)+sec(D,40,...btw(D,B,C),RE,.36,4)+lab(D,64,...btw(D,B,C),p+'°',RE,22)+sec(D,52,...btw(D,A,B),GR,.3,4)+lab(D,76,...btw(D,A,B),x+'°',GR,22)+sec(C,44,...btw(C,A,B),OR,.36,4)+lab(C,70,...btw(C,A,B),fin?x+'°':X,'#c85a00',24);
  [A,B,C,D].forEach((z,i)=>{o+=knob(z)+nm(O,R,a[i],'ABCD'[i]);at('cqlh'+i,z)});
  Q=['∠<i>x</i> は何度？',sp('cqr','∠BAC＝∠BDC'),sp('cqo',`∠<i>x</i>＝∠ADB＝${x}°`)];
  L=['円がないので、このままでは円周角の定理は使えません。まず、<b>等しい角</b>をさがそう。','AとDは、直線BCの<b>同じ側</b>にあって、BCを見る角が<b>等しい</b>です。だから、4点A、B、C、Dは<b>1つの円周上</b>にあります。','円がかけたので、円周角の定理が使えます。∠<i>x</i> と∠ADBは、どちらも<b>弧AB</b>に対する円周角なので、等しいです。']}
 else{const B=B1,C=C1,A=top(V.b,V.c),D=foot(C,A,B),E=foot(B,A,C),N=mix(B,C,.5),r=dist(B,C)/2,p=M.G[0],x=90-p,ab=dir(N,D),ae=dir(N,E);
  o+=op(q(0),circ(N,r,'none',0,BF))+arc(N,r,180,180+360*q(0),BL,4)+op(q(2),arc(N,r,ab,180,PU,10));
  o+=op(q(1),poly([D,B,C],'#e9defa'));
  o+=ln(A,B)+ln(B,C)+ln(C,A)+ln(B,E)+ln(C,D)+ln(D,E);
  o+=right(D,dir(D,B),dir(D,C),RE,17)+right(E,dir(E,B),dir(E,C),RE,17)+sec(B,40,...btw(B,A,C),GR,.34,4)+lab(B,66,...btw(B,A,C),p+'°',GR,22)+op(q(1),sec(C,48,...btw(C,D,B),PU,.32,4)+lab(C,78,...btw(C,D,B),x+'°',PU,22))+sec(E,40,...btw(E,D,B),OR,.36,4)+lab(E,66,...btw(E,D,B),fin?x+'°':X,'#c85a00',24);
  o+=[B,C,D,E].map(z=>dot(z)).join('')+tx(B[0]-22,B[1]+12,'B',INK,23)+tx(C[0]+22,C[1]+12,'C',INK,23)+nm(N,r,ab,'D',INK,23)+nm(N,r,ae,'E',INK,23)+knob(A)+tx(A[0]+27,A[1]+2,'A',INK,23);at('cqlha',A);
  Q=['∠<i>x</i> は何度？',sp('cqr','∠BDC＝∠BEC＝90°'),sp('cqp',`∠DCB＝180°−90°−${p}°＝${x}°`),sp('cqo',`∠<i>x</i>＝∠DCB＝${x}°`)];
  L=['三角形ABCの頂点BとCから、向かいの辺に<b>垂線</b>をひきました。等しい角はどれかな？','DとEは、直線BCの<b>同じ側</b>にあって、BCを見る角がどちらも<b>90°</b>です。だから、4点B、C、E、Dは<b>BCを直径とする円</b>の上にあります。','三角形DBCの内角の和は<b>180°</b>なので、∠DCBが分かります。','∠<i>x</i> と∠DCBは、どちらも<b>弧BD</b>に対する円周角なので、等しいです。']}
 $('cql1').firstChild.innerHTML=o;[0,1,2,3].forEach(i=>hide('cqlh'+i,M.k));hide('cqlha',!M.k);picked('cqlk',M.k);
 stk('cqlq',Q,s);stk('cqlsay',L,s);$('cqlgo').textContent=s?fin?'はじめから':'次へ':'円をかいてみる';$('cqlbk').disabled=!s};
pick('cqlk',k=>{if(k===M.k)return;M.k=k;M.s=M.v=0});$('cqlgo').onclick=()=>{M.s=M.s>=NS[M.k]?0:M.s+1;if(!M.s)M.v=0};$('cqlbk').onclick=()=>M.s=Math.max(0,M.s-1);
$('cqlnx').onclick=()=>{const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));if(M.k){const w=M.G.join();do M.G=[rnd(44,74),rnd(44,74)];while(M.G.join()===w||!okA(top(...M.G)))}else{const T=M.T,w=T.join();do for(let r=0;r<3;r++)T.forEach((_,i)=>{const[lo,hi]=lim(i);T[i]=clamp(2*Math.round((lo+Math.random()*(hi-lo))/2),lo,hi)});while(T.join()===w)}M.s=M.v=0};
[0,1,2,3].forEach(i=>dragOn('cql1','cqlh'+i,p=>{const[lo,hi]=lim(i),v=clamp(near(O,p,M.T[i]),lo,hi);g.hold('p'+i,v);M.T[i]=2*Math.round(v/2)},null,()=>g.free('p'+i)));
let P0=null;dragOn('cql1','cqlha',p=>{P0=toward(P0||top(...M.G),[p.x,p.y],okA);const b=ang(B1,P0,C1),c=ang(C1,P0,B1);g.hold('b',b);g.hold('c',c);M.G=[Math.round(b),Math.round(c)]},()=>P0=null,()=>g.free('b','c'));
animate($('cql1'),step);
parts.hidcircle={get:()=>({k:M.k,T:[...M.T],G:[...M.G]}),start:d=>{if(d){M.k=d.k;M.T=[...d.T];M.G=[...d.G]}M.s=M.v=0;g.clear();M.key='';step(0)}};
}

/* ---- 作図の道具（単元「平面図形」の道具と同じ動き） ---- */
const PEN=SB;
const kit=(svg,hid,get)=>{const K={i:0,p:0,auto:false,T:null,held:false,lock:false};
 const tip=(s,p)=>s.k==='arc'?pol(s.o,s.r,s.a+(s.b-s.a)*p):mix(s.p,s.q,p),fin=()=>{K.i++;K.p=0;K.auto=false;K.lock=K.held};
 K.done=()=>K.i>=get().length;K.go=()=>{if(!K.done())K.auto=true};K.set=n=>{K.i=n;K.p=0;K.auto=false;K.T=null;K.lock=K.held};K.back=()=>{if(!(K.p>0||K.auto)&&K.i>0)K.i=Math.min(K.i,get().length)-1;K.auto=false;K.p=0};
 // 道具は、次の場所へすべるように動く
 K.tick=dt=>{const s=get()[K.i];$(hid).style.display=s?'':'none';if(!s){K.T=null;return'done'+K.i}
  let q=tip(s,K.p),o=s.k==='arc'?s.o:q;if(!K.T||K.T.k!==s.k||calm)K.T={k:s.k,o,q,i:K.i};
  else if(K.T.i!==K.i){const f=1-Math.exp(-dt*11);K.T.o=mix(K.T.o,o,f);K.T.q=mix(K.T.q,q,f);if(dist(K.T.o,o)<1.5&&dist(K.T.q,q)<1.5||K.p>0)K.T.i=K.i}
  if(K.T.i===K.i){if(K.auto){K.p=calm?1:Math.min(1,K.p+dt/(s.k==='arc'?Math.max(.9,Math.abs(s.b-s.a)/150):.9));q=tip(s,K.p)}K.T.o=s.k==='arc'?s.o:q;K.T.q=q;if(K.p>=1)fin()}
  at(hid,q);if(K.T.k==='arc'){const h=hinge(K.T.o,K.T.q,s.k==='arc'?s:{a:0,b:0});K.T.h=K.T.h&&!calm?mix(K.T.h,h,1-Math.exp(-dt*16)):h}
  return[K.i,K.p,K.T.o,K.T.q,K.T.h].join()};
 // コンパスの頭の位置（針と鉛筆のまん中から見た向き）
 const hinge=(o,q,s)=>{const r=dist(o,q),L=Math.max(122,r/2+34),m=mix(o,q,.5),h=Math.sqrt(L*L-r*r/4);let n=[.24*h,-.97*h];if(Math.abs(s.b-s.a)<128)n=pol([0,0],h,dir(o,q)+(Math.cos((s.a+s.b)/2*RD)>=0?90:-90));return m[1]+n[1]<42?[n[0],Math.min(-20,42-m[1])]:n};
 const ar=(s,a,b,c,w,e)=>b>=a?arc(s.o,s.r,a,b,c,w,e):arc(s.o,s.r,b,a,c,w,e);
 K.ink=()=>get().map((s,j)=>{if(j>K.i)return'';const n=j<K.i,p=n?1:K.p,c=s.c||PEN,w=s.w||3;return(n?'':s.k==='arc'?ar(s,s.a,s.b,GY,3,ds):ln(s.p,s.q,GY,3,ds))+(p<.004?'':s.k==='arc'?ar(s,s.a,s.a+(s.b-s.a)*p,c,w,''):ln(s.p,mix(s.p,s.q,p),c,w))}).join('');
 K.tool=()=>{const T=K.T,s=get()[K.i];if(!s||!T||T.k!==s.k)return'';const q=T.q,grip=`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="17" fill="#ffd21f" fill-opacity=".45" stroke="${OR}" stroke-width="4"/>`;
  if(T.k==='arc'){const o=T.o,m=mix(o,q,.5),H=[m[0]+T.h[0],m[1]+T.h[1]],leg=(p,a,b,c,w)=>ln(mix(H,p,a),mix(H,p,b),c,w),d=Math.max(1,dist(H,q)),e=Math.max(1,dist(H,o));
   return grip+leg(o,0,1,INK,3)+leg(o,0,1-18/e,GY,9)+leg(q,0,1-44/d,GY,9)+leg(q,1-46/d,1-14/d,'#f2b632',11)+leg(q,1-13/d,1,INK,4)+`<path d="M${f1(H[0])} ${f1(H[1])}v-26" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="10" fill="${GY}" stroke="${INK}" stroke-width="3"/><circle cx="${f1(o[0])}" cy="${f1(o[1])}" r="4.5" fill="${INK}"/>`}
  const l=dist(s.p,s.q),a=-dir(s.p,s.q);let t='';for(let x=0;x<=l+30;x+=15)t+=`M${x-15} 5v${x%75?8:15}`;
  return`<g transform="translate(${s.p.map(f1).join(' ')}) rotate(${f1(a)})"><rect x="-24" y="4" width="${f1(l+48)}" height="40" rx="5" fill="#ffe9a8" fill-opacity=".6" stroke="#d3ac3c" stroke-width="2"/><path d="${t}" stroke="#a98522" stroke-width="2"/></g>`+grip+`<g transform="translate(${q.map(f1).join(' ')}) rotate(28)"><path d="M0 0L-7 -17H7Z" fill="#f6dcb4"/><path d="M0 0L-3 -7H3Z" fill="${INK}"/><rect x="-7" y="-72" width="14" height="55" fill="#f2b632"/><rect x="-7" y="-82" width="14" height="11" rx="3" fill="${RE}"/></g>`};
 dragOn(svg,hid,p=>{const s=get()[K.i];if(!s||K.lock)return;const P=[p.x,p.y];let n;if(s.k==='arc'){const d=w18(dir(s.o,P)-(s.a+(s.b-s.a)*K.p));if(Math.abs(d)>100)return;n=K.p+d/(s.b-s.a)}else{const l=dist(s.p,s.q);n=((P[0]-s.p[0])*(s.q[0]-s.p[0])+(P[1]-s.p[1])*(s.q[1]-s.p[1]))/l/l}
  if(n>K.p)K.p=Math.min(1,n);if(K.p>.98)fin()},()=>{K.held=true;K.lock=false;K.auto=false},()=>{K.held=K.lock=false});
 return K};

/* ---- 10. 円外の点から引く接線 ---- */
{
const O=[185,232],M={r:3,P:[475,232],D:[],key:''},g=glide();let off=[0,0];$('cqh1').innerHTML='<g></g>'+hit('cqhp',32)+hit('cqhh',38);
const geo=()=>{const P=M.D[0]||M.P,r=(g.V.r??M.r)*30,d=dist(O,P),t=dir(O,P),h=Math.acos(r/d)/RD;return{P,r,d,t,m:mix(O,P,.5),A:pol(O,r,t+h),B:pol(O,r,t-h)}};
const steps=()=>{const{P,r,d,t,m,A,B}=geo(),R=d/2+36,h=Math.sqrt(R*R-d*d/4),al=Math.acos(d/2/R)/RD+12,ex=T=>pol(P,Math.sqrt(d*d-r*r)+52,dir(P,T));
 return[{k:'seg',p:O,q:P,t:'中心Oと点Pを結ぶ'},{k:'arc',o:O,r:R,a:t+al,b:t-al,t:'Oを中心に、弧をかく'},{k:'arc',o:P,r:R,a:t+180-al,b:t+180+al,t:'同じ開きのまま、Pを中心に弧をかく'},{k:'seg',p:pol(m,h+18,t+90),q:pol(m,h+18,t-90),t:'2つの交点を結び、OPの中点Mを決める'},{k:'arc',o:m,r:d/2,a:t+180,b:t+540,c:BU,w:4,t:'Mを中心に、OとPを通る円をかく'},{k:'seg',p:P,q:ex(A),c:OR,w:5,t:'Pから、2つの円の交点Aを通る直線をひく'},{k:'seg',p:P,q:ex(B),c:OR,w:5,t:'もう1つの交点Bを通る直線もひく'}]};
const K=kit('cqh1','cqhh',steps),ok=q=>{const d=dist(O,q)/2,y=(O[1]+q[1])/2;return q[0]>=350&&q[0]<=565&&d*2>=M.r*30+70&&d<=Math.min(y-22,428-y)};
const step=dt=>{const gk=g.step({r:M.r},dt);follow(M.D,[M.P],dt);const kk=K.tick(dt),k=[gk,...M.D[0],kk,K.auto,M.r].join();if(k===M.key)return;M.key=k;const{P,r,d,t,m,A,B}=geo(),fin=K.done(),i=K.i;
 let o=card()+circ(O,r,BL,4,BF);if(fin)o+=poly([O,A,P],'#ffe9c9','none','opacity=".8"')+poly([O,B,P],'#ffe9c9','none','opacity=".8"');o+=K.ink();
 if(i>=5)o+=ln(O,A,RE,4)+(i>=6?ln(O,B,RE,4):'');
 if(i>=6)o+=right(A,dir(A,O),dir(A,P),RE,18);if(fin)o+=right(B,dir(B,O),dir(B,P),RE,18);
 if(i>=4)o+=dot(m,INK,6)+tx(...(q=>[q[0],q[1]+8])(pol(m,24,t-55)),'M',INK,21);if(i>=5)o+=dot(A,RE,7)+dot(B,RE,7)+nm(O,r,dir(O,A),'A',RE,24)+nm(O,r,dir(O,B),'B',RE,24);
 o+=dot(O)+tx(O[0]-20,O[1]+8,'O',INK,23)+knob(P,GR)+tx(P[0]+29,P[1]+8,'P',GR,24)+K.tool();$('cqh1').firstChild.innerHTML=o;at('cqhp',P);
 const L=steps();stk('cqhq',[...L.map((s,j)=>`<small>${j+1}手目</small><br>${s.t}`),'<small>完成</small><br>PAとPBが、円Oの接線'],i);
 $('cqhgo').textContent=fin?'もう一度はじめから':'自動で1手かく';$('cqhgo').disabled=K.auto;$('cqhbk').disabled=!K.i&&!K.p;$('cqhro').textContent=M.r.toFixed(1)+'cm';setv('cqhr',M.r);
 stk('cqhsay',['接線は、接点を通る半径に<b>垂直</b>です。だから、<b>∠OAP＝90°</b>になる点Aを、円Oの上にさがします。','はじめに、OPの<b>垂直二等分線</b>をかいて、<b>中点M</b>を見つけます。','青い円では、OPが<b>直径</b>です。だから、青い円の上の点は、どこでもOとPを見る角が<b>90°</b>になります。','<b>半円の弧に対する円周角は90°</b>なので、OA⊥PA、OB⊥PBです。点Pを動かしても、同じ手順で接線がひけます。'],fin?3:i>=4?2:i>=1?1:0)};
inp('cqhr',v=>{M.r=v;if(!ok(M.P))M.P=toward([470,232],M.P,ok)},g.live('r'));$('cqhgo').onclick=()=>K.done()?K.set(0):K.go();$('cqhbk').onclick=()=>K.back();
dragOn('cqh1','cqhp',p=>M.P=toward(M.P,[p.x-off[0],p.y-off[1]],ok),p=>off=[p.x-M.P[0],p.y-M.P[1]]);
animate($('cqh1'),step);
parts.tandraw={get:()=>({rad:M.r,P:[...M.P],st:K.i}),start:d=>{if(d){M.r=d.rad;M.P=[...d.P]}M.D=[];g.clear();K.set(d?.st??0);M.key='';setv('cqhr',M.r,1);step(0)}};
}

/* ---- 11. 接線の長さ ---- */
{
const O=[200,224],R=105,M={k:0,P:[490,224],T:[[250,48],[95,306],[500,306]],f:0,s:0,v:0,D:[],E:[],key:''},g=glide();
$('cqi1').innerHTML='<g></g>'+hit('cqihp',34)+[0,1,2].map(i=>hit('cqih'+i,34)).join('');
const okP=q=>q[0]>=350&&q[0]<=565&&q[1]>=70&&q[1]<=380&&dist(O,q)>=175,okT=i=>q=>{const T=M.T.map((t,j)=>j===i?q:t);return q[0]>=40&&q[0]<=580&&q[1]>=44&&q[1]<=318&&(i?T[i][1]>=T[0][1]+90:q[1]<=Math.min(T[1][1],T[2][1])-90)&&T[2][0]-T[1][0]>150&&[0,1,2].every(j=>ang(T[j],T[(j+1)%3],T[(j+2)%3])>=30)};
const step=dt=>{M.v=walk(M.v,M.s,dt,1.3);const gk=g.step({f:M.f},dt),D=follow(M.D,[M.P],dt),E=follow(M.E,M.T,dt),k=[gk,M.k,M.f,...D[0],...E.flat(),M.v,M.s].join();if(k===M.key)return;M.key=k;let o=card();
 if(!M.k){const P=D[0],d=dist(O,P),t=dir(O,P),h=Math.acos(R/d)/RD,A=pol(O,R,t+h),B=pol(O,R,t-h),f=g.V.f,L=Math.sqrt(dist(O,M.P)**2-R*R),F=p=>fold(p,O,t,f),half=s=>Array.from({length:31},(_,i)=>pol(O,R,t+s*i*6)),ex=pol(P,46,t);
  o+=poly(half(-1),BF)+poly([O,B,P],'#d6e8fb')+arc(O,R,t-180,t,BL,4);
  if(f>1)o+=`<path d="${pd(half(1))}${pd([O,A,P])}" fill="none" stroke="${GY}" stroke-width="2.5" ${ds}/>`;
  o+=ln(O,B,BU,4)+ln(P,B,BU,6)+right(B,dir(B,O),dir(B,P),BU,18)+tick(O,B,1,INK);
  const Af=F(A),Hf=half(1).map(F);o+=`<g>${poly(Hf,'#fdeccb','none','opacity=".85"')}${poly([O,Af,P],'#ffd9ae','none','opacity=".85"')}<path d="M${Hf.map(p=>p.map(f1).join(' ')).join('L')}" fill="none" stroke="#c98a3a" stroke-width="4"/>`+ln(O,Af,OR,4)+ln(P,Af,OR,6)+(f<2||f>178?right(Af,dir(Af,O),dir(Af,P),OR,18)+tick(O,Af,1,INK):'')+'</g>';
  o+=ln(pol(O,Math.min(R+30,O[0]-24),t+180),ex,INK,3,'stroke-dasharray="9 8"');
  const lb=mix(B,P,.5);if(f<50){const u=pol(mix(A,P,.5),30,dir(P,A)-90),w=F(u);o+=tx(w[0],w[1]+7,(L/30).toFixed(1)+'cm','#b8560f',22)}
  const u=pol(lb,30,dir(P,B)+90);o+=tx(u[0],u[1]+7,(L/30).toFixed(1)+'cm',f>=179?GR:BU,22);
  o+=dot(O)+tx(O[0]-14,O[1]+(t>0?30:-14),'O',INK,22)+dot(B,BU,7)+nm(O,R,t-h,f>=179?'A、B':'B',f>=179?GR:BU,f>=179?32:26)+dot(Af,OR,7)+(f<179?(f<50?tx(...(q=>[q[0],q[1]+8])(F(pol(O,R+26,t+h))),'A','#b8560f',23):''):'')+knob(P,RE)+tx(...(q=>[q[0],q[1]+8])(pol(P,30,t+(t>=0?-70:70))),'P',RE,24);
  at('cqihp',P);
  cells('cqicell',[['PA',cm(L),'cqo'],['PB',cm(L),'cqb'],['∠OAP',90+'°']]);$('cqigo').textContent=M.f===180?'もとに戻す':'OPで折って重ねる';$('cqifo').textContent=M.f+'°';setv('cqif',M.f);
  stk('cqiq',[`${sp('cqo','PA')} と ${sp('cqb','PB')} の長さは？`,sp('cqg','PA ＝ PB')],M.f===180?1:0);
  stk('cqisay',['円の外の点Pからひいた接線で、Pから<b>接点までの長さ</b>を、<b>接線の長さ</b>といいます。折って重ねてみよう。','直角三角形OAPとOBPは、<b>斜辺OPが共通</b>で、<b>OA＝OB</b>（半径）です。直角三角形の合同条件から、2つは合同なので、<b>PA＝PB</b>です。'],M.f===180?1:0)}
 else{const[A,B,C]=E,a=dist(B,C),b=dist(C,A),c=dist(A,B),s=(a+b+c)/2,I=[0,1].map(i=>(A[i]*a+B[i]*b+C[i]*c)/2/s),x=s-a,y=s-b,z=s-c,r=Math.sqrt(x*y*z/s),Dd=mix(A,B,x/c),Ee=mix(B,C,y/a),Ff=mix(C,A,z/b),q=part(M.v,0),CL=[RE,BU,GR];
  // 数字は、合計が合うように、分けた長さをまるめてからたす
  const T=M.T,ra=dist(T[1],T[2]),rb=dist(T[2],T[0]),rc=dist(T[0],T[1]),X=[(rb+rc-ra)/2,(ra+rc-rb)/2,(ra+rb-rc)/2].map(v=>Math.round(v/3)),fx=v=>(v/10).toFixed(1),sd=[X[1]+X[2],X[0]+X[2],X[0]+X[1]];
  o+=poly([A,B,C],'#fff')+circ(I,r,BL,4,BF);
  for(const p of[Dd,Ee,Ff])o+=ln(I,p,GY,2.5,ds);
  const sg=[[B,Dd,1],[Dd,A,0],[A,Ff,0],[Ff,C,2],[B,Ee,1],[Ee,C,2]];sg.forEach(([p,q,i])=>o+=ln(p,q,CL[i],7,q&&M.v>0?'opacity=".35"':''));
  const g0=[0,1].map(i=>(A[i]+B[i]+C[i])/3);sg.forEach(([p,q,i])=>{const m=mix(p,q,.5),d=dir(p,q)+90,e=pol(m,1,d),w=dist(e,g0)>dist(m,g0)?1:-1,n=pol(m,w*25,d);if(M.v<=0)o+=tx(n[0],n[1]+7,fx(X[i]),CL[i],20)});
  o+=dot(I)+[[Dd,'D'],[Ee,'E'],[Ff,'F']].map(([p,n])=>dot(p,INK,6)+(k=>tx(k[0],k[1]+7,n,INK,18))(mix(p,I,Math.min(.5,20/r)))).join('')+[A,B,C].map((p,i)=>knob(p,CL[i])+(k=>tx(k[0],k[1]+8,'ABC'[i],CL[i],23))(pol(p,27,dir(I,p)))).join('');
  // 辺をまっすぐにならべる
  if(M.v>0){const w=b+c,sc=Math.min(1,500/w),x0=310-w*sc/2,at2=(p,y)=>[x0+p*sc,y],Y1=370,Y2=417,to=[[0,y,Y1],[y,y+x,Y1],[y+x,y+2*x,Y1],[y+2*x,w,Y1],[0,y,Y2],[y+2*x,w,Y2]];
   o+=`<rect x="14" y="334" width="592" height="106" rx="14" fill="#fff" opacity="${(q*.92).toFixed(2)}"/>`;
   sg.forEach(([p,r,i],j)=>{const u=mix(p,at2(to[j][0]+2,to[j][2]),q),v=mix(r,at2(to[j][1]-2,to[j][2]),q),m=mix(u,v,.5);o+=ln(u,v,CL[i],11);if(q>=1)o+=dot(u,CL[i],4)+dot(v,CL[i],4)+tx(m[0],m[1]-11,fx(X[i]),CL[i],18)});
   if(q>=1)o+=`<path d="M${f1(x0+y*sc)} ${Y2}H${f1(x0+(y+2*x)*sc)}" stroke="${RE}" stroke-width="3" ${ds}/>`+tx(x0+(y+x)*sc,Y2+7,'ちがい',RE,17)}
  E.forEach((p,i)=>at('cqih'+i,p));
  cells('cqicell',[['AD＝AF',fx(X[0])+'<small>cm</small>','cqr'],['BD＝BE',fx(X[1])+'<small>cm</small>','cqb'],['CE＝CF',fx(X[2])+'<small>cm</small>','cqg']]);$('cqigo').textContent=M.s?'三角形に戻す':'3つの辺を、まっすぐならべる';
  stk('cqiq',[`AB＝${fx(sd[2])}、BC＝${fx(sd[0])}、CA＝${fx(sd[1])}`,`<small>AB＋AC−BC＝${sp('cqr','AD')} 2つ分</small><br>(${fx(sd[2])}＋${fx(sd[1])}−${fx(sd[0])})÷2＝${sp('cqr',fx(X[0]))}`],M.s);
  stk('cqisay',['三角形の3つの辺に、円が接しています。頂点A、B、Cから見ると、<b>接線の長さが等しい</b>組が3組できます。頂点を動かして確かめよう。','上の段が<b>AB＋AC</b>、下の段が<b>BC</b>です。青と緑は同じ長さなので、ちがいは赤<b>2つ分</b>です。だから、<b>3辺の長さだけ</b>で、頂点から接点までの長さが求められます。'],M.s)}
 $('cqi1').firstChild.innerHTML=o;hide('cqihp',M.k);[0,1,2].forEach(i=>hide('cqih'+i,!M.k));picked('cqik',M.k);$('cqifb').hidden=!!M.k;
 put('cqilead',M.k?'頂点A、B、Cの○を指で動かして、いろいろな三角形で試そう。':'点Pを指で動かして、2本の接線の長さをくらべよう。')};
pick('cqik',k=>M.k=k);inp('cqif',v=>M.f=v,g.live('f'));$('cqigo').onclick=()=>{if(M.k)M.s=+!M.s;else M.f=M.f===180?0:180};
dragOn('cqi1','cqihp',p=>M.P=toward(M.P,[p.x,p.y],okP));[0,1,2].forEach(i=>dragOn('cqi1','cqih'+i,p=>M.T[i]=toward(M.T[i],[p.x,p.y],okT(i))));
animate($('cqi1'),step);
parts.tanlen={get:()=>({k:M.k,P:[...M.P],T:M.T.map(t=>[...t])}),start:d=>{if(d){M.k=d.k;M.P=[...d.P];M.T=d.T.map(t=>[...t])}M.f=M.s=M.v=0;M.D=[];M.E=[];g.clear();M.key='';setv('cqif',0,1);step(0)}};
}

/* ---- 12. 円と相似 ---- */
{
const O0=[310,224],R0=164,O1=[395,224],R1=148,M={k:0,T:[158,226,340,428],P:[70,252],H:[.62,-.42],to:0,v:0,D:[],key:''},g=glide();
$('cqj1').innerHTML='<g></g>'+hit('cqjhp',32)+[0,1,2,3].map(i=>hit('cqjh'+i)).join('');
// 円の中：A、C、B、D の順に並ぶ。円の外：P を通る直線のかたむきを、中心からのずれ H で表す
const lim=i=>{const T=M.T,pv=T[(i+3)%4]-(i?0:360),nx=T[(i+1)%4]+(i===3?360:0);return[Math.max(pv+44,nx-140),Math.min(pv+140,nx-44)]},okP=q=>q[0]>=40&&q[0]<=170&&q[1]>=60&&q[1]<=390&&dist(q,O1)>=R1+78;
const cut=(P,h)=>{const d=dist(P,O1),t=dir(P,O1)+Math.asin(h*R1/d)/RD,m=Math.sqrt(d*d-h*h*R1*R1),w=R1*Math.sqrt(1-h*h);return[pol(P,m-w,t),pol(P,m+w,t)]};
const step=dt=>{M.v=walk(M.v,M.to,dt,1.1);const T=M.T,gk=g.step({p0:T[0],p1:T[1],p2:T[2],p3:T[3],h0:M.H[0],h1:M.H[1]},dt),[Pd]=follow(M.D,[M.P],dt),k=[gk,M.k,...Pd,M.v,M.to].join();if(k===M.key)return;M.key=k;
 const V=g.V,O=M.k?O1:O0,R=M.k?R1:R0;let A,B,C,D,P;if(M.k){P=Pd;[A,B]=cut(P,V.h0);[C,D]=cut(P,V.h1)}else{[A,C,B,D]=[V.p0,V.p1,V.p2,V.p3].map(t=>pol(O,R,t));P=cross(A,B,C,D)}
 // もとの三角形 S（オレンジ）を、相手の三角形 E（青）に重ねる。頂点の順は対応の順
 const S=M.k?[P,A,D]:[P,A,C],E=M.k?[P,C,B]:[P,D,B],n1=M.k?'PAD':'PAC',n2=M.k?'PCB':'PDB',s=dist(P,E[1])/dist(P,S[1]),d1=dir(P,S[1]),ax=d1+w18(dir(P,E[1])-d1)/2,q1=part(M.v,0),q2=part(M.v,1),W=p=>{const f=fold(p,P,ax,180*q1);return mix(P,f,1+(s-1)*q2)},N=S.map(W),mv=M.v>0;
 let o=card()+circ(O,R,BL,4,BF);if(!M.k)o+=arc(O,R,V.p1,V.p2,GR,9)+arc(O,R,V.p3-360,V.p0,PU,9);
 o+=poly(E,'#bcd9f7','none','opacity=".75"')+poly(S,'#ffd3a4','none',`opacity="${mv?.3:.75}"`);
 if(M.k)o+=ln(P,B)+ln(P,D);else o+=ln(A,B)+ln(C,D);
 o+=ln(E[1],E[2],BU,4.5)+ln(S[1],S[2],OR,4.5,mv?'opacity=".4"':'');
 const an=(X,i,c,r=34)=>sec(X[i],r,...btw(X[i],X[(i+1)%3],X[(i+2)%3]),c,.42,3.5),mk=(X,i,s,c,r=52)=>lab(X[i],r,...btw(X[i],X[(i+1)%3],X[(i+2)%3]),s,c,17);
 if(M.k)o+=an(S,2,PU)+an(E,2,PU)+an(S,0,RE,40)+mk(S,2,'●',PU)+mk(E,2,'●',PU);else o+=an(S,1,GR)+an(E,1,GR)+an(S,2,PU)+an(E,2,PU)+mk(S,1,'●',GR)+mk(E,1,'●',GR)+mk(S,2,'▲',PU)+mk(E,2,'▲',PU)+an(S,0,RE,24)+an(E,0,RE,24);
 if(mv)o+=poly(N,'#ff9d3c',OR,'fill-opacity=".45"');
 if(M.k)o+=arc(O,R,...btw(O,A,C),PU,9);
 // 長さ
 const cm1=(p,q)=>(dist(p,q)/30).toFixed(1),sd=(p,q,z,c)=>{const m=mix(p,q,.5),d=dir(p,q)+90,u=pol(m,17,d),v=pol(m,-17,d),n=dist(u,z)>dist(v,z)?u:v;return tx(n[0],n[1]+6,cm1(p,q),c,17)};
 if(!mv){const c=X=>mix(mix(X[0],X[1],.5),X[2],1/3);if(M.k)o+=sd(P,A,c(S),'#b8560f')+sd(P,C,c(E),BU)+[[B,'PB',BU,A,1],[D,'PD','#b8560f',C,-1]].map(([q,n,k,a,g])=>{const m=pol(mix(a,q,.5),22,dir(P,q)+90*g);return tx(m[0],m[1]+6,`${n}＝${cm1(P,q)}`,k,17)}).join('');else o+=sd(P,S[1],c(S),'#b8560f')+sd(P,S[2],c(S),'#b8560f')+sd(P,E[1],c(E),BU)+sd(P,E[2],c(E),BU)}
 const L=[['A',A],['B',B],['C',C],['D',D]];for(const[n,p]of L){const nr=M.k&&(n==='A'||n==='C');o+=(nr?dot(p,INK,7):knob(p))+(nr?(q=>tx(q[0],q[1]+8,n,INK,22))(pol(p,25,dir(P,p)+(n==='A'?112:-112))):nm(O,R,dir(O,p),n))}
 o+=M.k?knob(P,RE)+tx(P[0]-4,P[1]-22,'P',RE,24):dot(P,INK,7)+(q=>tx(q[0],q[1]+8,'P',INK,22))(pol(P,30,ax+(M.k?0:90)*(Math.sin((ax+90)*RD)>0?1:-1)));
 $('cqj1').firstChild.innerHTML=o;hide('cqjhp',!M.k);at('cqjhp',P);[A,C,B,D].forEach((p,i)=>{hide('cqjh'+i,M.k&&i<2);at('cqjh'+i,p)});picked('cqjk',M.k);
 const x=s.toFixed(2)+'<small>倍</small>',done=M.v>=2;cells('cqjcell',[1,2].map(i=>[`P${n1[i]} → P${n2[i]}`,x]).concat([[`${n1.slice(1)} → ${n2.slice(1)}`,x]]));$('cqjgo').textContent=M.to?'もとに戻す':`裏返して、${s<1?'縮めて':'広げて'}重ねる`;
 put('cqjlead',M.k?'点PやB、Dを指で動かして、2つの三角形をくらべよう。':'A、B、C、Dを円にそって動かして、2つの三角形をくらべよう。');
 stk('cqjq',[`${sp('cqo','△'+n1)} ∽ ${sp('cqb','△'+n2)}`,`P${n1[1]}：P${n2[1]}＝P${n1[2]}：P${n2[2]}`],done?1:0);
 stk('cqjsay',M.k?['<b>弧AC</b>に対する円周角なので、∠ADP＝∠CBP（●）です。<b>∠Pは共通</b>なので、<b>2組の角</b>がそれぞれ等しく、2つの三角形は<b>相似</b>です。','ぴったり重なりました。対応する辺の比は<b>どれも等しい</b>ので、3つの長さが分かれば、残りの1つが求められます。']:['<b>弧BC</b>に対する円周角が等しく（●）、<b>弧AD</b>に対する円周角も等しい（▲）ので、<b>2組の角</b>がそれぞれ等しく、2つの三角形は<b>相似</b>です。','ぴったり重なりました。対応する辺の比は<b>どれも等しい</b>ので、3つの長さが分かれば、残りの1つが求められます。'],done?1:0)};
pick('cqjk',k=>{if(k===M.k)return;M.k=k;M.to=M.v=0});$('cqjgo').onclick=()=>M.to=M.to?0:2;
dragOn('cqj1','cqjhp',p=>M.P=toward(M.P,[p.x,p.y],okP));
[0,1,2,3].forEach(i=>dragOn('cqj1','cqjh'+i,p=>{if(!M.k){const[lo,hi]=lim(i),v=clamp(near(O0,p,M.T[i]),lo,hi);g.hold('p'+i,v);M.T[i]=v;return}
 const j=i-2,h=dist(M.P,O1)*Math.sin(w18(dir(M.P,[p.x,p.y])-dir(M.P,O1))*RD)/R1,v=j?clamp(h,-.88,M.H[0]-.5):clamp(h,M.H[1]+.5,.88);g.hold('h'+j,v);M.H[j]=v},null,()=>g.free('p'+i,'h'+(i-2))));
animate($('cqj1'),step);
parts.circsim={get:()=>({k:M.k,T:[...M.T],P:[...M.P],H:[...M.H]}),start:d=>{if(d){M.k=d.k;M.T=[...d.T];M.P=[...d.P];M.H=[...d.H]}M.to=M.v=0;M.D=[];g.clear();M.key='';step(0)}};
}
}
