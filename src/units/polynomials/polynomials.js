// 数学：式の計算（中2）
{
// 文字はオレンジ、正の項は赤、負の項は青で、「文字と式」（中1）とそろえる
const PC='#cf2438',NC='#1f6fd0',GY='#8a9aa3',SB='#55697a',GR='#1f7a44',VI='#7433c9',LT='#c85a00',OR='#e0782a',f1=v=>(+v).toFixed(1);
// 式の中の a〜z と S を、教科書と同じななめの文字にする（~ をつけた文字はそのまま。hL：HTML用、sL：SVG用）
const hL=s=>(''+s).replace(/~?[a-zS]/g,m=>m[0]==='~'?m[1]:`<i class="tkx">${m}</i>`),it=(s,c)=>(''+s).replace(/~?[a-zS]/g,m=>m[0]==='~'?m[1]:`<tspan style="font-family:'Times New Roman',serif;font-style:italic;font-size:1.13em${c?';fill:'+c:''}">${m}</tspan>`);
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${it(s,c===INK?LT:'')}</text>`;
// 色のついた面の上の文字（ふちどりなし）
const tw=(x,y,s,z=18,c='#fff')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900">${it(s)}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const rc=(x,y,w,h,f,e='',r=6)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" rx="${r}" fill="${f}" ${e}/>`;
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,G=(o,s)=>o<.02?'':`<g opacity="${o.toFixed(2)}">${s}</g>`;
const hit=(h,r=34)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const knob=(x,y,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="20" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M${f1(x-5)} ${f1(y-7)}l-7 7l7 7M${f1(x+5)} ${f1(y-7)}l7 7l-7 7" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
// 長さを示すかっこ（brk：横、d=1 で上　brv：たて、左側）
const brk=(x1,x2,y,d,c=GY)=>`<path d="M${f1(x1)} ${f1(y+10*d)}v${-10*d}H${f1(x2)}v${10*d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,brv=(y1,y2,x,c=GY)=>`<path d="M${f1(x+10)} ${f1(y1)}h-10V${f1(y2)}h10" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const mn=v=>v<0?'−'+-v:''+v,frac=(a,b)=>`<span class="tkf"><span>${a}</span><span>${b}</span></span>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sm=q=>q*q*(3-2*q),mix=(a,b,t)=>a+(b-a)*t,win=(q,a,b)=>sm(clamp((q-a)/(b-a),0,1));
// 目標の段まで、一定の速さで進める（戻すときは速く）
const mv=(v,t,dt,s=1)=>calm?t:v<t?Math.min(t,v+dt*s):Math.max(t,v-dt*3);
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="tkst">${L.map((t,i)=>`<span${i===k?'':' class="tkh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// 式の行。[文, 見せるか] の一覧。見せない行も場所はとっておく
const eqs=(id,L)=>put(id,L.map(([s,on=true])=>`<span${on?'':' class="tkh"'}>${s}</span>`).join('<br>'));
const pick=(id,L,fn)=>{$(id).innerHTML=L.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},sel=(id,k)=>$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===k));
const term=(c,l,first)=>!c?'':(c<0?'−':first?'':'＋')+(l&&Math.abs(c)===1?'':Math.abs(c))+l;

/* ---- 1. 同類項 ---- */
{
// はじめは x＝1（または x＝y）なので、ちがう種類の項も同じ大きさに見える。長さを変えると、いっしょに変わる仲間が分かる
const T=[[[[2,'x²'],[3,'x'],[1,'x²'],[-1,'x']],[[3,'x²'],[-2,'x'],[-1,'x²'],[4,'x']],[[1,'x²'],[-4,'x'],[-3,'x²'],[1,'x']]],
 [[[3,'x'],[2,'y'],[2,'x'],[-1,'y']],[[4,'x'],[-3,'y'],[-2,'x'],[4,'y']],[[2,'x'],[-4,'y'],[-4,'x'],[1,'y']]]];
// U：長さ1の大きさ　ROW：今かいてある段（図を直接のばすときに使う）
const M={m:0,i:0,s:0,f:0,x:1,y:1,key:''},U=48,X0=112,g=glide();let ROW=[],pull=null;
const base=m=>m?1.4:1,d2=v=>(+v.toFixed(2)).toString();
$('tka1').innerHTML=`<g></g><rect id="tkah" x="${X0-6}" y="0" width="400" height="390" fill="transparent" class="grab" style="cursor:ew-resize"/>`;
const tile=(x,y,w,h,s,l,a=1)=>a<.02?'':`<g opacity="${a.toFixed(2)}">${rc(x+1,y-h/2,w-2,h,s>0?PC:NC,'',5)}${tw(x+w/2,y+8,(s<0?'−':'')+l,23)}</g>`;
const step=dt=>{M.f=mv(M.f,M.s,dt,1.1);const gk=g.step({x:M.x,y:M.y},dt),k=[gk,M.m,M.i,M.s,M.f.toFixed(3),M.f%1===0,M.x,M.y].join();if(k===M.key)return;M.key=k;
 const lx=g.V.x,ly=g.V.y,L=T[M.m][M.i],A=M.m?['x','y']:['x²','x'],sz={x:[lx*U,U],y:[ly*U,U],'x²':[lx*U,lx*U]},val={x:M.x,y:M.y,'x²':M.x*M.x},q1=sm(clamp(M.f,0,1)),q2=sm(clamp(M.f-1,0,1)),c={};
 const P=l=>L.filter(t=>t[1]===l&&t[0]>0).reduce((a,t)=>a+t[0],0),N=l=>L.filter(t=>t[1]===l&&t[0]<0).reduce((a,t)=>a-t[0],0),sum=l=>P(l)-N(l);
 // はじめ：式の順に1行ずつ
 const hs=L.map(t=>sz[t[1]][1]+14),H0=hs.reduce((a,b)=>a+b,0);let y=196-H0/2;const R=hs.map(h=>{const v=y+h/2;y+=h;return v});
 // 種類ごとの枠
 const bh=A.map(l=>(P(l)&&N(l)?2:1)*(sz[l][1]+6)+20),B0=190-(bh[0]+bh[1]+14)/2,C=[B0+bh[0]/2,B0+bh[0]+14+bh[1]/2];
 const siz=(l,y,o)=>G(o,tx(594,y-5,'1つ分',SB,16,'end')+tx(594,y+20,d2(val[l]),INK,24,'end'));
 let o=card()+G(q1,A.map((l,j)=>rc(12,C[j]-bh[j]/2,596,bh[j],'#fff','stroke="#d6e2e8" stroke-width="3"',14)+tx(60,C[j]+8,l+' の項',INK,21)).join(''));ROW=q1<.5?L.map((t,r)=>[R[r],hs[r]/2,t[1]]):A.map((l,j)=>[C[j],bh[j]/2,l]);
 L.forEach(([n,l],r)=>{const[w,h]=sz[l],sg=Math.sign(n),both=P(l)&&N(l),cy=C[A.indexOf(l)],pr=Math.min(P(l),N(l));o+=G(1-q1,tx(X0-16,R[r]+10,term(n,l,false),sg>0?PC:NC,30,'end'))+siz(l,R[r],1-q1);
  for(let j=0;j<Math.abs(n);j++){const id=l+sg,m=c[id]=(c[id]??-1)+1,y1=cy+(both?sg*-(h/2+3):0),x1=X0+m*(w+3),gone=m<pr;o+=tile(mix(mix(X0+j*(w+3),x1,q1),gone?x1:X0+(m-pr)*(w+3),q2),mix(mix(R[r],y1,q1),cy,q2),w,h,sg,l,gone?1-q2:1)}});
 A.forEach((l,j)=>o+=siz(l,C[j],q1));
 const ans=term(sum(A[0]),A[0],true)+term(sum(A[1]),A[1],false),same=Math.abs(val[A[0]]-val[A[1]])<.005;
 o+=M.f===2?tx(310,430,`答え ${ans}`,INK,38):M.f===1?tx(310,424,'赤と青は、1つずつ打ち消し合う',SB,23):M.f===0?tx(310,424,same?'全部、同じ大きさに見えるけれど…':'大きさがちがう！',same?SB:LT,24):'';
 $('tka1').firstChild.innerHTML=o;const S=[...L.filter(t=>t[1]===A[0]),...L.filter(t=>t[1]===A[1])],ex=L=>hL(L.map((t,i)=>term(...t,!i)).join(''));
 eqs('tkaeq',[[ex(L)],['＝ '+ex(S),M.s>0],['＝ '+hL(ans),M.s>1]]);sel('tkab',M.m);$('tkayb').style.visibility=M.m?'':'hidden';$('tkaxo').textContent=d2(M.x);$('tkayo').textContent=d2(M.y);setv('tkax',M.x);setv('tkay',M.y);
 $('tkago').textContent=['① 同じ種類を集める','② まとめる','もとの式に戻す'][M.s];const X='<i class="tkx">x</i>',Y='<i class="tkx">y</i>';
 stk('tkasay',[M.m?`今は、棒の長さが全部同じです。1つにまとめてもいいのかな？ ${X} や ${Y} の長さを変えてみよう。`:`今は、${X} の長さが1なので、全部同じ大きさです。1つにまとめてもいいのかな？ ${X} の長さを変えてみよう。`,
  M.m?`${X} と ${Y} の長さは、べつべつに変わります。いつでも同じ大きさなのは、${X} どうし、${Y} どうしだけ。文字の部分が同じ項を<b>同類項</b>といい、まとめられるのは同類項だけです。`:`${X}² は<b>正方形の面積</b>なので、縦と横の両方が変わります。いつでも同じ大きさなのは、${X}² どうし、${X} どうしだけ。文字の部分が同じ項を<b>同類項</b>といい、まとめられるのは同類項だけです。`,
  '項を動かすときは、<b>前についている符号もいっしょに</b>動かします。',
  `<b>${hL(ans)} は、これ以上まとめられません</b>。長さを変えると、${hL(A[0])} と ${hL(A[1])} の大きさがちがってくるからです。`,
  `今は同じ大きさに見えますが、<b>たまたま</b>です。長さを変えると、またちがってきます。<b>${hL(ans)}</b> を1つにまとめてはいけません。`],M.s===1?2:M.s===2?(same?4:3):same?0:1)};
const len=(k,v)=>M[k]=v;
pick('tkab',['<i class="tkx">x</i>² と <i class="tkx">x</i> の式','<i class="tkx">x</i> と <i class="tkx">y</i> の式'],i=>{if(i===M.m)return;M.m=i;M.i=0;M.s=M.f=0;M.x=M.y=base(i);g.free('x','y');setv('tkax',M.x,1);setv('tkay',M.y,1)});
// 図の棒や正方形を横に引っぱると、同じ文字の長さが全部いっしょに変わる
dragOn('tka1','tkah',p=>{if(!pull)return;const v=clamp((p.x-X0-pull.j*3)/(pull.j+pull.r)/U,1,1.9);g.hold(pull.k,v);len(pull.k,Math.round(v*20)/20);setv('tka'+pull.k,v,1)},p=>{const r=ROW.find(r=>Math.abs(p.y-r[0])<r[1]);pull=null;if(!r)return;const k=r[2][0],w=M[k]*U+3,q=Math.max(0,p.x-X0),j=Math.min(4,Math.floor(q/w));pull={k,j,r:clamp((p.x-X0-j*3)/U/M[k]-j,.4,1)}},()=>{if(pull){g.free(pull.k);setv('tka'+pull.k,M[pull.k],1)}pull=null});
$('tkago').onclick=()=>M.s=(M.s+1)%3;$('tkare').onclick=()=>{M.i=(M.i+1)%3;M.s=M.f=0};inp('tkax',v=>len('x',v),g.live('x'));inp('tkay',v=>len('y',v),g.live('y'));animate($('tka1'),step);
parts.sameterm={get:()=>({mode:M.m,ex:M.i,stage:M.s,lx:M.x,ly:M.y}),start:d=>{if(d){M.m=d.mode;M.i=d.ex;M.s=d.stage;M.x=d.lx;M.y=d.ly}g.clear();M.f=M.s;M.key='';setv('tkax',M.x,1);setv('tkay',M.y,1);step(0)}};
}

/* ---- 2. 単項式の乗法・除法 ---- */
{
const M={m:0,p:2,n:3,u:76,v:100,open:false,q:0,P:null,key:''},g=glide(),K=12;
const pt=i=>[Math.floor(i/M.p),i%M.p],nm=(k,l)=>(k===1?'':k)+l;
const step=dt=>{const D=M.m===2,bl=M.m===1?'a':'b',a=M.u,b=M.m===1?M.u:M.v,n=D?K/M.p:M.n;M.q=mv(M.q,+M.open,dt,2.5);
 const am=86,bm=M.m===1?86:110,s=Math.min(1,470/(n*bm),272/(M.p*am)),k1=g.step({p:M.p,n,s},dt);M.P??=rep(K,pt);rep(K,i=>{const t=pt(i);M.P[i]=M.P[i].map((v,j)=>calm?t[j]:ease(v,t[j],dt,9))});
 const k=[k1,M.m,M.p,M.n,a,b,M.open,M.q.toFixed(3),M.q%1===0,D?M.P.flat().map(v=>v.toFixed(2)).join():''].join();if(k===M.key)return;M.key=k;
 const V=g.V,ca=a*V.s,cb=b*V.s,h=V.p*ca,w=V.n*cb,X0=334-w/2,Y0=216-h/2,sp=D?1:sm(M.q),gp=2.5*sp;let o=card();
 if(D)M.P.forEach(([c,r])=>o+=rc(X0+c*cb+1.2,Y0+r*ca+1.2,cb-2.4,ca-2.4,'#ffe2cc',`stroke="${OR}" stroke-width="3"`,4)+tw(X0+(c+.5)*cb,Y0+(r+.5)*ca+8,'ab',clamp(cb*.36,14,30),LT));
 else{if(sp<1)o+=G(1-sp,rc(X0,Y0,w,h,'#ffe2cc',`stroke="${OR}" stroke-width="4"`,4));
  if(sp>0)o+=G(sp,rep(Math.ceil(V.p-.01),r=>rep(Math.ceil(V.n-.01),c=>{const cw=cb*Math.min(1,V.n-c),ch=ca*Math.min(1,V.p-r);return rc(X0+c*cb+gp/2,Y0+r*ca+gp/2,cw-gp,ch-gp,'#ffe2cc',`stroke="${OR}" stroke-width="3"`,4)+(cw>30&&ch>24?tw(X0+c*cb+cw/2,Y0+r*ca+ch/2+8,M.m?'a²':'ab',clamp(cb*.36,18,30),LT):'')}).join('')).join(''))}
 // 辺の長さ
 const T=nm(M.p,'a'),Y=nm(n,bl);o+=brv(Y0,Y0+h,X0-16)+tx(X0-28,Y0+h/2+10,T,INK,30,'end')+brk(X0,X0+w,Y0-14,1)+tx(X0+w/2,Y0-26,D&&!M.open?'？':Y,INK,30);
 const all=D?'12ab':nm(M.p*M.n,M.m?'a²':'ab');o+=tx(310,422,D?M.open?`よこ 12ab÷${T} ＝ ${Y}`:`面積 12ab　　たて ${T}`:M.open?`面積 ${T}×${Y} ＝ ${all}`:`面積 ${T}×${Y}`,INK,32);
 $('tkc1').innerHTML=o;sel('tkcb',M.m);$('tkcnb').style.visibility=D?'hidden':'';$('tkcvb').style.visibility=M.m===1?'hidden':'';$('tkcmo').textContent=M.p;$('tkcno').textContent=M.n;setv('tkcm',M.p);setv('tkcn',M.n);
 put('tkcp',D?`面積が 12<i class="tkx">ab</i> の長方形です。たての長さを変えて、よこの長さを求めよう。`:'たてとよこの長さから、面積を求めます。係数や文字の長さを、バーで変えてみよう。');
 put('tkcgo',D?M.open?'よこの長さをかくす':'よこの長さを見る':M.open?'分ける前に戻す':M.m?hL('1辺が a の正方形に分ける'):hL('たて a、よこ b の長方形に分ける'));
 eqs('tkceq',D?[[`${hL('12ab')} ÷ ${hL(T)}`],[`＝ ${frac(hL('12ab'),hL(T))}`,M.open],[`＝ ${hL(Y)}`,M.open]]:[[`${hL(T)} × ${hL(Y)}`],[`＝ ${M.p}×${M.n}×${hL('a')}×${hL(bl)}`,M.open],[`＝ ${hL(all)}`,M.open]]);
 stk('tkcsay',['面積は「たて×よこ」です。小さい長方形は、いくつできるかな。',`<i class="tkx">ab</i> の長方形が、たてに${M.p}個、よこに${M.n}個で、全部で${M.p*M.n}個。だから<b>係数は係数どうし、文字は文字どうし</b>をかけます。`,
  '同じ文字どうしをかけると、どうなるかな。正方形に分けてたしかめよう。',`<i class="tkx">a</i>×<i class="tkx">a</i> は <i class="tkx">a</i>² です。${hL(nm(M.p*M.n,'a'))} や ${hL(nm(M.p+M.n,'a'))} とするのは<b>まちがい</b>です。`,
  '長方形の面積がわかっていて、よこを求めるときは「面積÷たて」です。',`係数は 12÷${M.p}＝${K/M.p}。文字は、<i class="tkx">ab</i> の中の <i class="tkx">a</i> が約分されて消え、<i class="tkx">b</i> だけが残ります。<b>${hL(T)}×${hL(Y)}＝${hL('12ab')}</b> で、たしかめられます。`],M.m*2+ +M.open)};
pick('tkcb',[`<i class="tkx">a</i> × <i class="tkx">b</i>`,`<i class="tkx">a</i> × <i class="tkx">a</i>`,'わり算'],i=>{M.m=i;M.open=false;M.q=0;M.P=null});
$('tkcgo').onclick=()=>M.open=!M.open;inp('tkcm',v=>M.p=v,v=>M.m<2&&g.live('p')(v));inp('tkcn',v=>M.n=v,v=>M.m<2&&g.live('n')(v));inp('tkcu',v=>M.u=v);inp('tkcv',v=>M.v=v);animate($('tkc1'),step);
parts.monomial={get:()=>({mode:M.m,p:M.p,n:M.n,lu:M.u,lv:M.v,open:M.open}),start:d=>{if(d){M.m=d.mode;M.p=d.p;M.n=d.n;M.u=d.lu;M.v=d.lv;M.open=d.open}M.q=+M.open;M.P=null;g.clear();M.key='';setv('tkcm',M.p,1);setv('tkcn',M.n,1);setv('tkcu',M.u,1);setv('tkcv',M.v,1);step(0)}};
}

/* ---- 3. 偶数と奇数 ---- */
{
const M={a:7,b:5,join:false,L:false,q:0,hand:false,q0:0,x0:0,kx:0,key:''},S=43,R=17,Y1=182,GAP=46;$('tkd1').innerHTML='<g></g>'+hit('tkdh',40);
const step=dt=>{if(!M.hand)M.q=mv(M.q,+M.join,dt,1.6);const{a,b}=M,k=[a,b,M.L,M.join,M.q.toFixed(3)].join();if(k===M.key)return;M.key=k;
 const pa=a>>1,pb=b>>1,oa=a%2,ob=b%2,both=oa&&ob,ca=pa+oa,cb=pb+ob,t=M.hand?M.q:sm(M.q),W=(ca+cb)*S+mix(GAP,both?-S:0,t),xa=310-W/2,xb=xa+ca*S+mix(GAP,both?-S:0,t);let o=card();
 const dot=(x,r,c)=>`<circle cx="${f1(x)}" cy="${Y1+r*S}" r="${R}" fill="${c}"/>`,box=(x,n,c)=>n?rc(x+1,Y1-S/2+1,n*S-2,2*S-2,'none',`stroke="${c}" stroke-width="3"`,14):'';
 for(let i=0;i<pa;i++)o+=dot(xa+(i+.5)*S,0,VI)+dot(xa+(i+.5)*S,1,VI);for(let i=0;i<pb;i++)o+=dot(xb+(ob+i+.5)*S,0,GR)+dot(xb+(ob+i+.5)*S,1,GR);
 o+=box(xa,pa,VI)+box(xb+ob*S,pb,GR);
 if(oa)o+=dot(xa+(pa+.5)*S,0,OR);if(ob)o+=dot(xb+.5*S,1,OR);if(both&&t===1)o+=box(xa+pa*S,1,OR);
 const T=(n,l,p,od)=>M.L?`2${l}${od?'＋1':''}`:n,ma=xa+ca*S/2,mb=xb+cb*S/2,ap=t<.6;
 const br=(x,n,l,c)=>n?brk(x+3,x+n*S-3,Y1-S/2-14,1,c)+tx(x+n*S/2,Y1-S/2-26,M.L?l+'組':n+'組',c,22):'';o+=br(xa,pa,'m',VI)+br(xb+ob*S,pb,'n',GR);
 o+=tx(Math.max(ma-(ap?0:t*14),90),68,T(a,'m',pa,oa),VI,38)+tx(Math.min(mb+(ap?0:t*14),530),68,T(b,'n',pb,ob),GR,38);
 const ky=Y1+S*1.5+44;M.kx=mb;o+=knob(mb,ky,GR);at('tkdh',mb,ky);
 const ev=!((a+b)%2),done=t===1;o+=done?tx(310,346,both?'余りの1個どうしが、ペアになった！':ev?'全部ペアのまま':'1個だけ、余ってしまう',both?LT:SB,25)+tx(310,404,M.L?`${ev?'2(m＋n'+(both?'＋1':'')+')':'2(m＋n)＋1'} は ${ev?'偶数':'奇数'}`:`${a}＋${b} ＝ ${a+b}（${ev?'偶数':'奇数'}）`,INK,36):tx(310,380,`${oa?'奇数':'偶数'} ＋ ${ob?'奇数':'偶数'} ＝ ？`,INK,34);
 $('tkd1').firstChild.innerHTML=o;$('tkdao').textContent=a;$('tkdbo').textContent=b;setv('tkda',a);setv('tkdb',b);$('tkdgo').textContent=M.join?'はなす':'合体させる';$('tkdl').textContent=M.L?'数に戻す':'文字で表す';press($('tkdl'),M.L);
 const p1=od=>od?'＋1':'',s=both?2:oa+ob;
 eqs('tkdeq',M.L?[[hL(oa?'(2m＋1)':'2m')+' ＋ '+hL(ob?'(2n＋1)':'2n')],[`＝ ${hL('2m＋2n')}${s?'＋'+s:''}`,M.join],[`＝ ${hL(both?'2(m＋n＋1)':'2(m＋n)')}${s===1?'＋1':''}`,M.join]]:[[`${a} ＋ ${b}`],[`＝ ${oa?`(2×${pa}＋1)`:'2×'+pa} ＋ ${ob?`(2×${pb}＋1)`:'2×'+pb}`,M.join],[both?`＝ 2×(${pa}＋${pb}＋1)`:`＝ 2×(${pa}＋${pb})${p1(s)}`,M.join]]);
 stk('tkdsay',['2個ずつの組にすると、<b>偶数は余りなし</b>、<b>奇数は1個余ります</b>。バーで数を変えて、偶数と奇数の形をくらべよう。','いくつかの数で、ためしてみよう。ただし、数でためすだけでは「<b>いつでも</b>そうなる」とは言いきれません。「文字で表す」をおしてみよう。',
  '<i class="tkx">m</i>、<i class="tkx">n</i> を整数とすると、偶数は 2<i class="tkx">m</i>、奇数は 2<i class="tkx">m</i>＋1 と表せます。左右で文字を変えるのは、<b>別々の数</b>だからです。どちらも <i class="tkx">m</i> にすると、組の数が同じ場合しか表せません。',
  '<i class="tkx">m</i>＋<i class="tkx">n</i>＋1 は整数なので、2(<i class="tkx">m</i>＋<i class="tkx">n</i>＋1) は<b>2の倍数、つまり偶数</b>です。数を変えても式は同じ。だから、いつでもなりたちます。',
  '<i class="tkx">m</i>＋<i class="tkx">n</i> は整数なので、2(<i class="tkx">m</i>＋<i class="tkx">n</i>) は<b>2の倍数、つまり偶数</b>です。','<i class="tkx">m</i>＋<i class="tkx">n</i> は整数なので、2(<i class="tkx">m</i>＋<i class="tkx">n</i>)＋1 は<b>奇数</b>です。'],M.L?M.join?both?3:ev?4:5:2:+M.join)};
inp('tkda',v=>M.a=v);inp('tkdb',v=>M.b=v);$('tkdgo').onclick=()=>M.join=!M.join;$('tkdl').onclick=()=>M.L=!M.L;
dragOn('tkd1','tkdh',p=>{M.q=clamp(M.q0+(M.x0-p.x)/(GAP*.75),0,1);M.join=M.q>.5},p=>{M.hand=true;M.q0=M.q;M.x0=p.x},()=>M.hand=false);animate($('tkd1'),step);
parts.oddeven={get:()=>({na:M.a,nb:M.b,join:M.join,let:M.L}),start:d=>{if(d){M.a=d.na;M.b=d.nb;M.join=d.join;M.L=d.let}M.hand=false;M.q=+M.join;M.key='';setv('tkda',M.a,1);setv('tkdb',M.b,1);step(0)}};
}

/* ---- 4. 連続する整数 ---- */
{
const M={k:3,n:3,flat:false,L:false,q:0,key:''},g=glide(),B=28,W=68,S=92,YB=348;
// 動かすブロック：[もとの列, 段] → [行き先の列, 段]
const MV={3:[[2,1,0,0]],4:[[3,2,0,0]],5:[[4,3,0,0],[3,2,1,1],[4,2,0,1]]};
const step=dt=>{M.q=mv(M.q,+M.flat,dt,1);const{k,n}=M,ky=[g.step({n},dt),k,n,M.flat,M.L,M.q.toFixed(3)].join();if(ky===M.key)return;M.key=ky;
 const v=g.V.n,X=i=>310+(i-(k-1)/2)*S-W/2,top=l=>YB-(v+l+1)*B,ev=k===4,fl=k===4?1:(k-1)/2,done=M.q===1,mid=n+fl;let o=card();
 for(let i=0;i<k;i++){o+=rc(X(i),YB-v*B,W,v*B,'#a98be0','',5);if(!M.L)for(let j=1;j<v-.01;j++)o+=ln(X(i),YB-j*B,X(i)+W,YB-j*B,'#fff',2.5);else o+=tw(X(i)+W/2,YB-v*B/2+9,'n',v<1.5?22:30);
  for(let l=0;l<i;l++)if(!MV[k].some(m=>m[0]===i&&m[1]===l)){const r=ev&&l===1&&done;o+=rc(X(i)+1,top(l)+1,W-2,B-2,r?'#cf2438':OR,'',4)+(M.L?tw(X(i)+W/2,top(l)+21,'1',18):'')}
  o+=tx(X(i)+W/2,YB+38,M.L?i?`n＋${i}`:'n':n+i,INK,M.L?25:30)}
 MV[k].forEach(([c,l,c2,l2],i)=>{const m=MV[k].length,t=win(M.q,i/m*.6,i/m*.6+(m>1?.6:1)),x=mix(X(c),X(c2),t),y=mix(top(l),top(l2),t)-42*Math.sin(Math.PI*t);o+=rc(x+1,y+1,W-2,B-2,OR,`stroke="${INK}" stroke-width="${t>0&&t<1?3:0}"`,4)+(M.L?tw(x+W/2,y+21,'1',18):'')});
 o+=ln(24,YB,596,YB,INK,3);if(done){const y=top(fl-1);o+=ln(X(0)-24,y,X(k-1)+W+24,y,GR,4,'stroke-dasharray="3 9"')}
 const sum=k*n+k*(k-1)/2;o+=tx(310,430,done?ev?M.L?'高さ n＋1 が4つと、余り2個':`高さ${mid}が4つと、余り2個`:M.L?`高さ n＋${fl} が${k}つ`:`高さ${mid}が${k}つ。真ん中の数と同じ！`:M.L?'ならすと、どんな高さになる？':'ならすと、平らになる？',done?ev?PC:GR:SB,26);
 $('tke1').innerHTML=o;sel('tkeb',k-3);$('tkeno').textContent=n;setv('tken',n);$('tkego').textContent=M.flat?'もとに戻す':'平らにならす';$('tkel').textContent=M.L?'数に戻す':'文字で表す';press($('tkel'),M.L);
 const nw=s=>`<span>${s}</span>`,L=rep(k,i=>M.L?hL(i?`(n＋${i})`:'n'):n+i),head=k===5&&M.L?nw(L.slice(0,3).join('＋'))+nw('＋'+L.slice(3).join('＋')):nw(L.join('＋'));
 put('tkeeq',`${head}<br><span${M.flat?'':' class="tkh"'}>＝ ${M.L?hL(`${k}n＋${k*(k-1)/2}`):sum}</span><br><span${M.flat?'':' class="tkh"'}>＝ ${M.L?hL(ev?'4(n＋1)＋2':`${k}(n＋${fl})`):ev?`4×${mid}＋2`:`${k}×${mid}`}</span>`);
 stk('tkesay',['高いところの出っぱりを、低いところへ移します。ならしても、<b>ブロックの数（和）は変わりません</b>。',
  '3つなら、いつも<b>真ん中の数と同じ高さ</b>に平らになります。だから和は、真ん中の数の3倍です。','4つだと、どうしても2個余って<b>平らになりません</b>。連続する4つの整数の和は、4の倍数にはなりません。','5つでも平らになります。和は、真ん中の数の5倍です。3つや5つのように、真ん中の数があるのがポイントです。',
  'いちばん小さい数を <i class="tkx">n</i> とすると、1ずつ大きい数は <i class="tkx">n</i>＋1、<i class="tkx">n</i>＋2 です。高さ <i class="tkx">n</i> の部分は、どの列も同じです。',
  '<i class="tkx">n</i>＋1 は整数なので、3(<i class="tkx">n</i>＋1) は<b>3の倍数</b>です。しかも <i class="tkx">n</i>＋1 は、<b>真ん中の数</b>を表しています。','4(<i class="tkx">n</i>＋1)＋2 は、<b>4でわると2余る数</b>です。どんな <i class="tkx">n</i> でも、4の倍数にはなりません。','<i class="tkx">n</i>＋2 は整数なので、5(<i class="tkx">n</i>＋2) は<b>5の倍数</b>です。<i class="tkx">n</i>＋2 は、真ん中の数を表しています。'],(M.L?4:0)+(M.flat?k-2:0))};
pick('tkeb',['3つの和','4つの和','5つの和'],i=>{M.k=i+3;M.flat=false;M.q=0});$('tkego').onclick=()=>M.flat=!M.flat;$('tkel').onclick=()=>M.L=!M.L;inp('tken',v=>M.n=v,g.live('n'));animate($('tke1'),step);
parts.consec={get:()=>({k:M.k,num:M.n,flat:M.flat,let:M.L}),start:d=>{if(d){M.k=d.k;M.n=d.num;M.flat=d.flat;M.L=d.let}M.q=+M.flat;g.clear();M.key='';setv('tken',M.n,1);step(0)}};
}

/* ---- 5. 2けたの数 ---- */
{
const M={m:0,a:5,b:2,s:0,L:false,f:0,key:''},C=17,S=26,YB=298,XA=28,XB=338;
const step=dt=>{M.f=mv(M.f,M.s,dt,.9);const{a,b,m}=M,k=[m,a,b,M.s,M.L,M.f.toFixed(3)].join();if(k===M.key)return;M.key=k;
 const q1=clamp(M.f,0,1),q2=sm(clamp(M.f-1,0,1)),A=OR,V=VI,A2=10*a+b,B2=10*b+a;let o=card();
 // hol：引く数（白ぬき）
 const cell=(x,y,c,hol,al=1,one)=>al<.02?'':rc(x+1,y+1,C-2,C-2,hol?'#fff':c,`${hol?`stroke="${c}" stroke-width="2.6"`:one?`stroke="${INK}" stroke-width="2.6"`:''} ${al<1?`opacity="${al.toFixed(2)}"`:''}`,3);
 const n9=m?1-win(q1,.75,1):1,pr=Math.min(a,b);
 const stick=(x,c,hol,al=1)=>al<.02?'':G(al,rep(10,j=>cell(x,YB-(j+1)*C,c,hol,j===9?n9:1)).join(''));
 // 棒の行き先
 const tot=a+b,x1=i=>mix(XA+i*S,m?310-(Math.max(a,b)*S)/2+i*S:310-tot*S/2+i*S,q2),x2=i=>mix(XB+i*S,m?310-(Math.max(a,b)*S)/2+i*S:310-tot*S/2+(a+i)*S,q2);
 const gone=m?1-win(M.f,1.7,2):1;
 for(let i=0;i<a;i++)o+=stick(x1(i),A,false,m&&i<pr?gone:1);for(let i=0;i<b;i++)o+=stick(x2(i),V,!!m,m&&i<pr?gone:1);
 // 一の位の四角は、相手の棒の上へ飛んでいく
 const fly=(i,n,xs,xe,c,hol)=>{const t=win(q1,i/n*.4,i/n*.4+.4),y=mix(YB-(i+1)*C,YB-(m?10:11)*C,t)-Math.sin(Math.PI*t)*36;o+=cell(mix(xs,xe,t),y,c,hol,m?n9:1,true)};
 for(let i=0;i<b;i++)fly(i,b,XA+a*S+10,x2(i),V,false);for(let i=0;i<a;i++)fly(i,a,XB+b*S+10,x1(i),A,!!m);
 const N=(x,p,q,c1,c2)=>M.L?`<text x="${x}" y="66" text-anchor="middle" style="font-size:38px;font-weight:900">10${it(p,c1)}＋${it(q,c2)}</text>`:`<text x="${x}" y="68" text-anchor="middle" style="font-size:48px;font-weight:900"><tspan style="fill:${c1}">${p}</tspan><tspan style="fill:${c2}">${q}</tspan></text>`;
 o+=N(150,M.L?'a':a,M.L?'b':b,A,V)+tx(310,64,m?'−':'＋',INK,38)+N(470,M.L?'b':b,M.L?'a':a,V,A);
 o+=ln(24,YB+2,596,YB+2,INK,3);const u=m?9:11,la=M.L?'a':a,lb=M.L?'b':b;
 if(M.f<1)o+=G(1-q1*2>0?1-q1*2:0,tx(XA+a*S/2,YB+34,`10が${la}本`,A,21)+tx(XB+b*S/2+(b<3?14:0),YB+34,`10が${lb}本`,V,21));
 const d=a-b,ans=m?A2-B2:A2+B2;
 if(M.f>=1&&M.f<=1.001)o+=tx(XA+a*S/2+(a<3?16:0),YB+34,`${u}が${la}本`,A,24)+tx(XB+b*S/2+(b<3?16:0),YB+34,`${u}が${lb}本`,V,24);
 if(M.s===2&&M.f===2)o+=tx(310,YB+38,m?M.L?'9が (a−b)本':d>0?`9が${d}本、残った`:d<0?`引く9が${-d}本、残った`:'全部、打ち消し合った':M.L?'11が (a＋b)本':`11が${a+b}本`,SB,25);
 o+=tx(310,410,M.s===2&&M.f===2?m?M.L?'9(a−b)　9の倍数':`${A2}−${B2} ＝ ${mn(ans)}　9の倍数`:M.L?'11(a＋b)　11の倍数':`${A2}＋${B2} ＝ ${ans}　11の倍数`:m?'白ぬきは、引く数':'',M.s===2?INK:SB,M.s===2?34:23);
 $('tkf1').innerHTML=o;press($('tkfA'),!m);press($('tkfB'),!!m);$('tkfao').textContent=a;$('tkfbo').textContent=b;setv('tkfa',a);setv('tkfb',b);
 $('tkfgo').textContent=M.s===0?m?'① 1の四角を消し合う':'① 1の四角をのせる':M.s===1?m?'② 棒を消し合う':'② 1つにまとめる':'もとに戻す';$('tkfl').textContent=M.L?'数に戻す':'文字で表す';press($('tkfl'),M.L);
 eqs('tkfeq',M.L?[[hL(`(10a＋b)${m?'−':'＋'}(10b＋a)`)],[`＝ ${hL(`${u}a${m?'−':'＋'}${u}b`)}`,M.s>0],[`＝ ${hL(`${u}(a${m?'−':'＋'}b)`)}`,M.s>1]]:[[`${A2} ${m?'−':'＋'} ${B2}`],[`＝ ${u}×${a} ${m?'−':'＋'} ${u}×${b}`,M.s>0],[`＝ ${u}×${m?d<0?`(${mn(d)})`:d:a+b} ＝ ${mn(ans)}`,M.s>1]]);
 stk('tkfsay',['一の位の数だけある四角と、相手の数の棒の本数は<b>同じ</b>です。1つずつのせると、どうなるかな。','どの棒も、10＋1で<b>高さ11</b>になりました。','11の棒だけになりました。だから和は、いつも<b>11の倍数</b>です。',
  '白ぬきは引く数です。同じ色の「たす」と「引く」は、打ち消し合います。','どの棒も、10−1で<b>高さ9</b>になりました。','9の棒だけになりました。だから差は、いつも<b>9の倍数</b>です。一の位のほうが大きいと、差は負の数になります。',
  '十の位が <i class="tkx">a</i>、一の位が <i class="tkx">b</i> の数は、<b>10<i class="tkx">a</i>＋<i class="tkx">b</i></b> です。<i class="tkx">ab</i> と書くと <i class="tkx">a</i>×<i class="tkx">b</i> の意味になるので、まちがいです。'],M.L&&!M.s?6:m*3+M.s)};
$('tkfA').onclick=()=>{M.m=0;M.s=M.f=0};$('tkfB').onclick=()=>{M.m=1;M.s=M.f=0};$('tkfgo').onclick=()=>{M.s=(M.s+1)%3};$('tkfl').onclick=()=>M.L=!M.L;inp('tkfa',v=>M.a=v);inp('tkfb',v=>M.b=v);animate($('tkf1'),step);
parts.twodigit={get:()=>({mode:M.m,ten:M.a,one:M.b,stage:M.s,let:M.L}),start:d=>{if(d){M.m=d.mode;M.a=d.ten;M.b=d.one;M.s=d.stage;M.L=d.let}M.f=M.s;M.key='';setv('tkfa',M.a,1);setv('tkfb',M.b,1);step(0)}};
}

/* ---- 6. カレンダー ---- */
{
const F=[['よこ3つ',[-1,0,1]],['たて3つ',[-7,0,7]],['十字',[-7,-1,0,1,7]],['3×3',[-8,-7,-6,-1,0,1,6,7,8]]],WD='日月火水木金土';
const M={k:0,n:16,w:2,L:false,see:false,dx:0,dy:0,key:''},g=glide(),CW=80,CH=54,X0=30,Y0=54;
$('tkg1').innerHTML='<g></g><rect id="tkgh" fill="transparent" class="grab"/>';
const col=n=>(n-1+M.w)%7,row=n=>Math.floor((n-1+M.w)/7),cx=c=>X0+(c+.5)*CW,cy=r=>Y0+(r+.5)*CH;
const ok=n=>n>=1&&n<=31&&F[M.k][1].every(d=>{const v=n+d,c=col(n)+(((d+1)%7+7)%7-1);return v>=1&&v<=31&&c>=0&&c<=6}),near=(x,y)=>{let b=null,bd=1e9;for(let n=1;n<=31;n++)if(ok(n)){const d=(cx(col(n))-x)**2+(cy(row(n))-y)**2;if(d<bd){bd=d;b=n}}return b};
const lb=d=>'n'+(d?d<0?'−'+-d:'＋'+d:''),PR={1:NC,7:GR,6:OR,8:VI};
const step=dt=>{const n=M.n,k=[g.step({x:cx(col(n)),y:cy(row(n))},dt),M.k,n,M.w,M.L,M.see].join();if(k===M.key)return;M.key=k;const D=F[M.k][1],{x,y}=g.V,W=M.k===1?1:3,H=M.k?3:1;let o=card()+rc(X0-10,14,580,Y0+6*CH-6,'#fff','stroke="#d6e2e8" stroke-width="3"',14);
 rep(7,i=>o+=tw(cx(i),42,WD[i],19,i?i===6?NC:SB:PC));
 // 枠：形に合わせてぬる
 const fr=M.k===2?[[1,3],[3,1]]:[[W,H]];o+=fr.map(([a,b])=>rc(x-a*CW/2+3,y-b*CH/2+3,a*CW-6,b*CH-6,'#ffd21f',`stroke="${INK}" stroke-width="7"`,12)).join('')+fr.map(([a,b])=>rc(x-a*CW/2+5,y-b*CH/2+5,a*CW-10,b*CH-10,'#ffeeb0','',10)).join('');
 for(let i=1;i<=31;i++){const d=i-n,inn=D.includes(d),c=col(i);o+=M.L&&inn?tw(cx(c),cy(row(i))+9,lb(d),d?25:32,d?PR[Math.abs(d)]:PC):tw(cx(c),cy(row(i))+9,i,inn&&!d?32:25,inn?d?PR[Math.abs(d)]:PC:c?c===6?NC:INK:'#b01c30')}
 const s=D.length*n;o+=tx(310,426,M.L?`枠の中の和　${D.length}n`:`枠の中の和　${s}`,INK,32);
 $('tkg1').firstChild.innerHTML=o;const h=$('tkgh');h.setAttribute('x',f1(x-W*CW/2));h.setAttribute('y',f1(y-H*CH/2));h.setAttribute('width',W*CW);h.setAttribute('height',H*CH);
 sel('tkgb',M.k);$('tkgwo').textContent=WD[M.w]+'曜日';setv('tkgw',M.w);$('tkgs').textContent=M.see?'きまりをかくす':'きまりを見る';$('tkgl').textContent=M.L?'数に戻す':'文字で表す';press($('tkgl'),M.L);
 const pc=(d,t)=>`<b style="color:${d?PR[Math.abs(d)]:PC}">${t}</b>`,T=D.map(d=>M.L?pc(d,d?`(<i class="tkx" style="color:inherit">n</i>${lb(d).slice(1)})`:'<i class="tkx" style="color:inherit">n</i>'):pc(d,n+d)),cut=M.L?3:9;let hd='';for(let i=0;i<T.length;i+=cut)hd+=(i?M.L?'<br>':' ':'')+`<span>${i?'＋':''}${T.slice(i,i+cut).join('＋')}</span>`;
 put('tkgeq',`${hd}<br><span>＝ ${M.L?`${D.length}<i class="tkx">n</i>`:`${s}<span${M.see?'':' class="tkh"'}> ＝ ${D.length}×${pc(0,n)}</span>`}</span>`);
 stk('tkgsay',['どこに置いても、和は<b>真ん中の数の3倍</b>です。1日の曜日を変えても、なりたつかな。','たてに並べても、和は<b>真ん中の数の3倍</b>です。上は7小さく、下は7大きいからです。','十字に5つなら、和は<b>真ん中の数の5倍</b>です。','9つなら、和は<b>真ん中の数の9倍</b>です。真ん中の数を見るだけで、すぐに計算できます。',
  '真ん中の数を <i class="tkx">n</i> とします。となりの日は1ちがいなので、<b>−1 と ＋1 が打ち消し合って</b>、3<i class="tkx">n</i> だけが残ります。','1週間は7日なので、たてのとなりは7ちがいです。<b>−7 と ＋7 が打ち消し合って</b>、3<i class="tkx">n</i> だけが残ります。','同じ色の2つが、打ち消し合います。残るのは <i class="tkx">n</i> が5つ分です。','真ん中をはさんで向かい合う2つ（同じ色）が、打ち消し合います。残るのは <i class="tkx">n</i> が9つ分です。','枠をいろいろな所へ動かして、<b>和</b>と<b>真ん中の数</b>（赤）をくらべよう。きまりを予想できたら、「きまりを見る」をおしてたしかめよう。'],M.L?M.k+4:M.see?M.k:8)};
const fit=()=>{if(!ok(M.n))M.n=near(cx(col(M.n)),cy(row(M.n)))};
pick('tkgb',F.map(f=>f[0]),i=>{if(i!==M.k&&!M.L)M.see=false;M.k=i;fit()});$('tkgl').onclick=()=>{M.L=!M.L;M.see=true};$('tkgs').onclick=()=>{M.see=!M.see;M.L=false};inp('tkgw',v=>{M.w=v;fit()});
dragOn('tkg1','tkgh',p=>{const W=M.k===1?.5:1.5,H=M.k?1.5:.5,x=clamp(p.x-M.dx,X0+W*CW,X0+(7-W)*CW),y=clamp(p.y-M.dy,Y0+H*CH,Y0+(6-H)*CH);g.hold('x',x);g.hold('y',y);M.n=near(x,y)},p=>{M.dx=p.x-g.V.x;M.dy=p.y-g.V.y},()=>g.free('x','y'));animate($('tkg1'),step);
parts.calendar={get:()=>({shape:M.k,num:M.n,wd:M.w,let:M.L,see:M.see}),start:d=>{if(d){M.k=d.shape;M.n=d.num;M.w=d.wd;M.L=d.let;M.see=d.see}g.clear();M.key='';setv('tkgw',M.w,1);step(0)}};
}

/* ---- 7. 円周の差 ---- */
{
const M={r:4,h:2,L:false,d:0,run:false,done:false,key:''},g=glide(),LS=16,P=9.7,CX=310,CY=136,PI=Math.PI,X0=92,Q=4.6;
// 下の直線の真ん中から左まわりに d m 進んだ点（R：カーブの半径）
const pos=(d,R)=>{const h=LS/2,c=PI*R;d=clamp(d,0,2*LS+2*c);if(d<h)return[d,R];d-=h;if(d<c){const t=d/R;return[h+R*Math.sin(t),R*Math.cos(t)]}d-=c;if(d<LS)return[h-d,-R];d-=LS;if(d<c){const t=d/R;return[-h-R*Math.sin(t),-R*Math.cos(t)]}d-=c;return[-h+d,R]},XY=(d,R)=>{const[x,y]=pos(d,R);return[CX+x*P,CY+y*P]};
const loop=(R,f,s,w)=>{const l=LS/2*P,q=R*P;return`<path d="M${CX-l} ${f1(CY-q)}H${CX+l}A${f1(q)} ${f1(q)} 0 0 1 ${CX+l} ${f1(CY+q)}H${CX-l}A${f1(q)} ${f1(q)} 0 0 1 ${CX-l} ${f1(CY-q)}Z" fill="${f}" stroke="${s}" stroke-width="${w}"/>`};
const step=dt=>{const lap=R=>2*LS+2*PI*R,e=lap(M.r);if(M.run){M.d+=dt*e/(calm?.01:4.5);if(M.d>=e){M.run=false;M.done=true}}
 const k0=g.step({r:M.r,h:M.h},dt),{r,h}=g.V,L1=lap(r),L2=lap(r+h),d=M.done?L1:Math.min(M.d,L1),k=[k0,M.r,M.h,M.L,M.run,M.done,d.toFixed(2)].join();if(k===M.key)return;M.key=k;
 let o=card()+loop(r+h,'#e9a27c','#fff',4)+loop(r,'#cfe6b0','#fff',4)+loop(r+h,'none',NC,3)+loop(r,'none',PC,3);
 const by=CY+r*P;o+=ln(CX,by-4,CX,CY+(r+h)*P+4,'#fff',7)+ln(CX,by-4,CX,CY+(r+h)*P+4,INK,3.5);
 // 半径と幅
 const rx=CX-LS/2*P;o+=`<circle cx="${rx}" cy="${CY}" r="5" fill="${INK}"/>`+ln(rx,CY,rx-r*P,CY,INK,3)+ln(rx-r*P,CY,rx-(r+h)*P,CY,OR,6);
 const wl=rx-(r+h)*P-10;o+=tx(wl,CY+8,M.L?'h':`${M.h}~m`,LT,24,'end');o+=r>4.6?tx(rx-r*P/2,CY-10,M.L?'r':`${M.r}~m`,INK,22):tx(rx+16,CY+8,M.L?'r':`${M.r}~m`,INK,20,'start');
 if(M.done){const a=rep(41,i=>XY(L1+(L2-L1)*i/40,r+h).map(f1).join(' '));o+=`<path d="M${a.join('L')}" fill="none" stroke="#ffd21f" stroke-width="9" stroke-linecap="round"/><path d="M${a.join('L')}" fill="none" stroke="${LT}" stroke-width="4" stroke-linecap="round"/>`}
 const run=(R,c,t)=>{const[x,y]=XY(d,R);return`<circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="${c}" stroke="#fff" stroke-width="2.5"/>`+tw(x,y+5,t,13)};o+=run(r+h,NC,'外')+run(r,PC,'内');
 // 1周の長さの帯
 const bar=(y,L,c,t)=>tx(X0-14,y+22,t,c,21,'end')+rc(X0,y,L*Q,30,'#fff',`stroke="${c}" stroke-width="3"`,5)+rc(X0,y,d*Q,30,c,'',5);o+=bar(296,L1,PC,'内側')+bar(346,L2,NC,'外側');
 if(M.done){const a=X0+L1*Q,b=X0+L2*Q;o+=rc(a,346,b-a,30,'#ffd9b8',`stroke="${LT}" stroke-width="3"`,3)+brk(a,b,393,-1,LT)+tx(clamp((a+b)/2,170,450),428,M.L?'差 2πh':`差 ${2*M.h}π~m（約${(2*M.h*PI).toFixed(1)}~m）`,LT,25)}
 else o+=tx(X0+L1*Q/2,428,'1周の長さをくらべよう',SB,21);
 $('tki1').innerHTML=o;$('tkiro').textContent=M.r+'m';$('tkiho').textContent=M.h+'m';setv('tkir',M.r);setv('tkih',M.h);$('tkigo').textContent=M.run?'走っています…':M.done?'もう一度走る':'内側の人が1周するまで走る';$('tkigo').disabled=M.run;$('tkil').textContent=M.L?'数に戻す':'文字で表す';press($('tkil'),M.L);
 eqs('tkieq',M.L?[[hL('2π(r＋h) − 2πr')],[`＝ ${hL('2πr＋2πh−2πr')}`,M.done],[`＝ ${hL('2πh')}`,M.done]]:[[`2π×(${M.r}＋${M.h}) − 2π×${M.r}`],[`＝ ${2*(M.r+M.h)}π − ${2*M.r}π`,M.done],[`＝ ${2*M.h}π（m）`,M.done]]);
 stk('tkisay',['まっすぐな部分は、内側も外側も同じ長さです。差が出るのは、<b>カーブの部分（合わせて円1つ分）</b>だけです。','半径のバーを動かしてみよう。1周の長さは変わるのに、<b>差は変わりません</b>。差を決めているのは、何だろう。',
  'カーブの半径を <i class="tkx">r</i>、道の幅を <i class="tkx">h</i> とします。2つのカーブを合わせると、半径 <i class="tkx">r</i> の円と、半径 <i class="tkx">r</i>＋<i class="tkx">h</i> の円になります。','<b><i class="tkx">r</i> が消えました</b>。だから、差は幅だけで決まります。運動会のトラックで、外側の人が前からスタートするのは、この差をなくすためです。'],(M.L?2:0)+ +M.done)};
$('tkigo').onclick=()=>{M.d=0;M.done=false;M.run=true};$('tkil').onclick=()=>M.L=!M.L;const chg=()=>{if(!M.done){M.run=false;M.d=0}};
inp('tkir',v=>{M.r=v;chg()},g.live('r'));inp('tkih',v=>{M.h=v;chg()},g.live('h'));animate($('tki1'),step);
parts.lanes={get:()=>({rad:M.r,wid:M.h,let:M.L,done:M.done}),start:d=>{if(d){M.r=d.rad;M.h=d.wid;M.L=d.let;M.done=d.done}M.run=false;M.d=0;g.clear();M.key='';setv('tkir',M.r,1);setv('tkih',M.h,1);step(0)}};
}

/* ---- 8. 円柱の体積 ---- */
{
// 半径と高さの倍率 [分子, 分母]
const KR=[[1,2],[1,1],[2,1],[3,1]],KH=[[1,3],[1,2],[1,1],[2,1],[3,1]],R=36,H=64,TL=.2,YF=326,X1=128,X2=428;
const M={i:2,j:1,T:0,run:false,done:false,key:''},g=glide(),gcd=(a,b)=>b?gcd(b,a%b):a,red=(n,d)=>[n/gcd(n,d),d/gcd(n,d)];
const at2=(A,v)=>{const i=clamp(Math.floor(v),0,A.length-2),f=q=>q[0]/q[1];return mix(f(A[i]),f(A[i+1]),v-i)},vol=()=>{const[a,b]=KR[M.i],[c,d]=KH[M.j];return red(a*a*c,b*b*d)};
const q1=([n,d])=>d===1?''+n:frac(n,d),nm=(q,l)=>q[0]===q[1]?l:q1(q)+l;
// 図の中の分数。[文, [分子,分母], 文] をまん中（または左）そろえでかく
const wd=(s,z)=>[...(''+s).replace(/~/g,'')].reduce((a,c)=>a+(c>'\u2fff'?1:.56),0)*z,ftx=(x,y,L,c,z,left)=>{const W=L.map(p=>Array.isArray(p)?p[1]===1?wd(p[0],z)+(L.length>2?10:0):Math.max(wd(p[0],z*.8),wd(p[1],z*.8))+8:wd(p,z));let u=left?x:x-W.reduce((a,b)=>a+b,0)/2,o='';L.forEach((p,i)=>{const m=u+W[i]/2;if(!Array.isArray(p))o+=tx(u,y,p,c,z,'start');else if(p[1]===1)o+=tx(m,y,p[0],c,z);else o+=tx(m,y-z*.48,p[0],c,z*.8)+tx(m,y+z*.42,p[1],c,z*.8)+ln(m-W[i]/2+3,y-z*.34,m+W[i]/2-3,y-z*.34,c===INK?INK:c,2.5);u+=W[i]});return o};
// まっすぐ立った円柱。f：水の高さの割合
const cyl=(x,rx,h,f,dash)=>{const ry=rx*TL,t=YF-h,w=YF-h*f,b=(a,z)=>`M${f1(x-rx)} ${f1(a)}V${f1(z)}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(x+rx)} ${f1(z)}V${f1(a)}`,el=(y,fl,e)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${fl}" ${e}/>`,st=`stroke="${dash?GY:INK}" stroke-width="3" ${dash?'stroke-dasharray="6 6"':''}`;
 return(dash?'':`<path d="${b(t,YF)}Z" fill="#fff" opacity=".7"/>`+el(t,'#fff','opacity=".7"'))+(f>.001?`<path d="${b(w,YF)}Z" fill="#7cc0ee"/>`+el(w,'#b5dcf6','stroke="#4d9fd8" stroke-width="2"'):'')+`<path d="${b(t,YF)}" fill="none" ${st}/>`+el(t,'none',st)};
// かたむけたコップ。原点は注ぎ口（右上のかど）。水面はいつも水平で、水の量は断面の面積で決める
const cor=th=>{const c=Math.cos(th),s=Math.sin(th);return[[0,0],[-2*R,0],[-2*R,H],[0,H]].map(([x,y])=>[x*c-y*s,x*s+y*c])};
const below=(P,L)=>{const Q=[];P.forEach((p,i)=>{const q=P[(i+1)%4],a=p[1]>=L,b=q[1]>=L;if(a)Q.push(p);if(a!==b){const t=(L-p[1])/(q[1]-p[1]);Q.push([mix(p[0],q[0],t),L])}});let s=0;Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];s+=p[0]*q[1]-q[0]*p[1]});return Math.abs(s)/2/(2*R*H)};
const bis=(a,b,up)=>{for(let i=0;i<24;i++){const m=(a+b)/2;if(up(m))a=m;else b=m}return(a+b)/2};
const angOf=w=>w<.001?Math.PI/2:bis(0,Math.PI/2,t=>below(cor(t),0)>w),lev=(th,w)=>{const P=cor(th),y=P.map(p=>p[1]);return bis(Math.min(...y),Math.max(...y),L=>below(P,L)>w)};
const cup=(px,py,th,w)=>{const ry=R*TL,d=`M${-2*R} 0V${H}A${R} ${f1(ry)} 0 0 0 0 ${H}V0`,tr=`transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(th*180/Math.PI)})"`,L=lev(th,w);
 return`<clipPath id="tkkc"><path d="${d}Z" ${tr}/></clipPath><g ${tr}><path d="${d}Z" fill="#fff" opacity=".7"/></g>`+(w>.002?`<rect x="${f1(px-130)}" y="${f1(py+L)}" width="160" height="200" fill="#7cc0ee" clip-path="url(#tkkc)"/>`:'')+`<g ${tr}><path d="${d}" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="${-R}" cy="0" rx="${R}" ry="${f1(ry)}" fill="${th<.02&&w>.999?'#b5dcf6':'none'}" stroke="${INK}" stroke-width="3"/></g>`};
const step=dt=>{const[vn,vd]=vol(),V=vn/vd,N=Math.ceil(V-1e-9),du=Math.min(2.8,10/N);if(M.run){M.T=calm?N:M.T+dt/du;if(M.T>=N){M.T=N;M.run=false;M.done=true}}
 const k=[g.step({i:M.i,j:M.j},dt),M.i,M.j,M.run,M.done,M.T.toFixed(4),M.T%1===0].join();if(k===M.key)return;M.key=k;
 const kr=at2(KR,g.V.i),kh=at2(KH,g.V.j),rx=R*kr,h=H*kh,top=YF-h,A=KR[M.i],B=KH[M.j];let o=card(),n=Math.min(Math.floor(M.T),N-1),t=M.T-n,am=Math.min(1,V-n),got=M.done?V:n,cp='';
 if(M.run){const th1=angOf(1-am),th=t<.28?0:t<.72?th1*sm((t-.28)/.44):th1*(1-win(t,.72,.84)),w=t<.28?1:t<.72?below(cor(th),0):1-am,mvq=t<.72?win(t,0,.28):1-win(t,.8,1);got=n+(1-w);
  const px=X2-rx-4+16*Math.sin(th),py=Math.min(top-10,YF-H*Math.cos(th)-4),x=mix(X1+R,px,mvq),y=mix(YF-H,py,mvq)-34*Math.sin(Math.PI*mvq)*(mvq<1?1:0),pour=t>.29&&t<.72&&w>.001;
  if(pour)cp+=`<path d="M${f1(x)} ${f1(y+1)}Q${f1(X2-rx+18)} ${f1(y+2)} ${f1(X2-rx+20-Math.max(0,20-rx*.7))} ${f1(Math.max(y+14,YF-h*Math.min(1,got/V)))}" fill="none" stroke="#7cc0ee" stroke-width="7" stroke-linecap="round"/>`;
  cp+=cup(x,y,th,w)}
 o+=cyl(X1,R,H,M.run?0:1,M.run)+cyl(X2,rx,h,Math.min(1,got/V))+cp;
 // 半径と高さ
 const rad=(x,r,L,c)=>{const y=YF+r*TL+16;return`<circle cx="${x}" cy="${f1(y)}" r="4.5" fill="${c}"/>`+ln(x,y,x+r,y,c,3.5)+ln(x+r,y-7,x+r,y+7,c,3.5)+ftx(x+r/2,y+(L.length>1&&L[0][1]>1?34:28),L,INK,25)},lb=(q,l)=>q[0]===q[1]?[l]:[q,l];
 o+=rad(X1,R,['r'],GY)+brv(YF-H,YF,X1-R-14)+tx(X1-R-22,YF-H/2+9,'h',INK,26,'end')+rad(X2,rx,lb(A,'r'),LT)+`<path d="M${f1(X2+rx+8)} ${f1(top)}h10V${YF}h-10" fill="none" stroke="${LT}" stroke-width="3.5" stroke-linejoin="round"/>`+ftx(X2+rx+26,YF-h/2+9,lb(B,'h'),INK,25,true);
 o+=tx(X1,46,'もとの円柱',SB,21)+(M.run?tx(X2,46,`${n+1}杯目`,NC,28):M.done?ftx(X2,46,['もとの円柱の',[vn,vd],'杯分'],NC,25):tx(X2,46,'大きさを変えた円柱',SB,21));
 o+=ftx(310,430,M.done?['体積は',[vn,vd],'倍']:['体積は何倍？'],M.done?INK:SB,M.done?32:26);
 $('tkk1').innerHTML=o;const nmq=q=>q[0]===q[1]?'そのまま':q[1]===1?q[0]+'倍':`${q[1]}分の${q[0]}倍`;$('tkkro').textContent=nmq(A);$('tkkho').textContent=nmq(B);setv('tkkr',M.i);setv('tkkh',M.j);
 $('tkkgo').textContent=M.run?'注いでいます…':M.done?'もう一度注ぐ':'水を注ぐ';$('tkkgo').disabled=M.run;
 const same=A[0]===A[1],r2=same?hL('r²'):`(${q1(A)}${hL('r')})²`;
 eqs('tkkeq',[[`もと　π${hL('r²h')}`],[`π × ${r2} × ${nm(B,hL('h'))}`,M.done],[`＝ ${vn===vd?'':q1([vn,vd])}π${hL('r²h')}`,M.done]]);
 const s2=red(A[0]*A[0],A[1]*A[1]),bi=q=>`<b>${q1(q)}倍</b>`;
 stk('tkksay',['もとの円柱で<b>何杯分</b>入るかが、体積が<b>何倍</b>になったかを表します。',
  same?`半径がそのままなら、体積は<b>高さと同じ倍率</b>になります。半径も変えてみよう。`:`体積の式では、半径は <i class="tkx">r</i>² で<b>2回</b>かけます。だから半径を${q1(A)}倍にすると、体積は ${q1(A)}×${q1(A)}で${bi(s2)}。高さは1回だけなので${q1(B)}倍。合わせて${bi([vn,vd])}です。`],+M.done)};
const chg=()=>{M.run=false;M.done=false;M.T=0};$('tkkgo').onclick=()=>{M.T=0;M.done=false;M.run=true};
inp('tkkr',v=>{M.i=v;chg()},g.live('i'));inp('tkkh',v=>{M.j=v;chg()},g.live('j'));animate($('tkk1'),step);
parts.cylvol={get:()=>({ri:M.i,hi:M.j,done:M.done}),start:d=>{if(d){M.i=d.ri;M.j=d.hi;M.done=d.done}M.run=false;M.T=0;g.clear();M.key='';setv('tkkr',M.i,1);setv('tkkh',M.j,1);step(0)}};
}
}
