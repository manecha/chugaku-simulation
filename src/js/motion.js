// 理科：力と運動（力の合成・分解、斜面の運動）
const F1C='#1f6fd0',F2C='#23824a',FRC='#cf2438',FWC='#4a3f9e',GV=9.8;
// 力の矢印
const vA=(x1,y1,x2,y2,c,w=7,dash='')=>{const d=Math.hypot(x2-x1,y2-y1);if(d<2)return'';const u=(x2-x1)/d,v=(y2-y1)/d,h=Math.min(19,d*.6),b=h*.52,bx=x2-u*h,by=y2-v*h,f=n=>n.toFixed(1);return`<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''}/><path d="M${f(x2)} ${f(y2)}L${f(bx-v*b)} ${f(by+u*b)}L${f(bx+v*b)} ${f(by-u*b)}Z" fill="${c}"/>`};
const oT=(x,y,s,c,z=17,a='middle')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const dsh=(x1,y1,x2,y2,c='#6b7f8a',w=2.5)=>`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-dasharray="7 6"/>`;
const gridG=(s,ox,oy,x0=12,y0=12,x1=608,y1=438)=>{let d='';for(let x=ox-Math.floor((ox-x0)/s)*s;x<=x1;x+=s)d+=`M${x} ${y0}V${y1}`;for(let y=oy-Math.floor((oy-y0)/s)*s;y<=y1;y+=s)d+=`M${x0} ${y}H${x1}`;return`<path d="${d}" stroke="#d6e2e8" stroke-width="1.3"/>`};
const n1=v=>+v.toFixed(1),abn=v=>(Math.abs(n1(v)-v)>1e-6?'約':'')+n1(v);
const hitC=(id,r=34)=>`<circle id="${id}" r="${r}" fill="transparent" class="grab"/>`,setC=(id,x,y)=>{$(id).setAttribute('cx',x);$(id).setAttribute('cy',y)};
// 台車（x, y は斜面の上の点、a は傾き）
const cartG=(x,y,a)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"><rect x="-27" y="-29" width="54" height="17" rx="5" fill="#ff9a3d" stroke="${INK}" stroke-width="3"/><circle cx="-15" cy="-8" r="7.5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="15" cy="-8" r="7.5" fill="#fff" stroke="${INK}" stroke-width="3"/></g>`;

// 1〜4のページは、図1つ（620×450）と右側の操作。5と6は、図を2つ並べる
const cardM=(fill='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${fill}"/>`,cardW=()=>`<rect x="1" y="1" width="618" height="448" rx="18" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`;

/* ---- 1. 力の矢印（一直線上の2力） ---- */
{
const S=24,X=310,Y=350,M={a:4,c:3,same:false,v:0,x:0,key:''},g=glide();
$('ja1').innerHTML='<g id="jag"></g>'+hitC('jah1')+hitC('jah2');
// 動いているように見せる景色（木と電柱と床の目もり）。箱が進んだ分だけ、反対向きに流れる
const view=x=>{const m=(v,n)=>((v%n)+n)%n;let o='';for(let i=0;i<5;i++){const u=m(i*160-x*.45,800)-90;o+=`<g opacity=".55"><path d="M${f1_(u)} ${Y}v-34" stroke="#a08a68" stroke-width="8"/><circle cx="${f1_(u)}" cy="${Y-54}" r="${26+i%2*7}" fill="#b9d98f"/></g>`}
 for(let i=0;i<13;i++){const u=m(i*60-x,780)-80;o+=`<path d="M${f1_(u)} ${Y+6}l-14 22" stroke="#8a9aa3" stroke-width="4" stroke-linecap="round"/>`}return`<g>${o}</g>`},f1_=v=>v.toFixed(1);
$('ja1').insertAdjacentHTML('afterbegin','<defs><clipPath id="jaclip"><rect width="620" height="450" rx="18"/></clipPath></defs>');
const step=dt=>{{const R=M.same?M.a+M.c:M.a-M.c,to=clamp(R*32,-260,260);M.v+=clamp(to-M.v,-(R?Math.abs(R)*45:320)*dt,(R?Math.abs(R)*45:320)*dt);if(Math.abs(to)<1&&Math.abs(M.v)<1)M.v=0;M.x+=calm?0:M.v*dt}
 const gk=g.step({a:M.a,c:M.c,e:M.same?1:-1},dt),{a,c,e}=g.V,t=(e+1)/2,ya=lerp(Y-42,Y-62,t),yb=lerp(Y-42,Y-24,t),xa=X+45,xb=X+e*45,ta=xa+a*S,tb=xb+e*c*S,sd=e>0?1:-1;setC('jah1',ta,ya-10*t);setC('jah2',tb,yb+10*t);
 const k=[gk,M.a,M.c,M.same,M.x.toFixed(1),M.v.toFixed(0)].join();if(k===M.key)return;M.key=k;const R=M.same?M.a+M.c:M.a-M.c,r=a+e*c;
 let o=cardM()+`<g clip-path="url(#jaclip)">${view(M.x)}</g><path d="M0 ${Y+3}H620" stroke="#8a9aa3" stroke-width="6"/>`;if(Math.abs(M.v)>25){const d=M.v>0?-1:1,w=Math.min(34,Math.abs(M.v)*.2);for(let i=0;i<3;i++)o+=`<path d="M${X+d*56} ${Y-68+i*18}h${d*w}" stroke="#8a9aa3" stroke-width="3.5" stroke-linecap="round"/>`}const B=vA(xb,yb,tb,yb,F2C,10)+(c>.1?`<circle cx="${xb}" cy="${yb}" r="6" fill="${INK}"/>`+oT(tb+sd*12,yb+7,`B ${M.c}N`,F2C,20,sd>0?'start':'end'):'');
 o+=(Math.abs(e)<.98?B:'')+`<rect x="${X-45}" y="${Y-84}" width="90" height="84" rx="9" fill="#f3d9a8" stroke="${INK}" stroke-width="3.5"/>`+dkT(X,Y-34,'箱',24);
 o+=vA(xa,ya,ta,ya,F1C,10)+(a>.1?`<circle cx="${xa}" cy="${ya}" r="6" fill="${INK}"/>`+oT(ta+12,ya+7,`A ${M.a}N`,F1C,20,'start'):'')+(Math.abs(e)<.98?'':B);
 const z=Math.abs(r)<.08;o+=(z?'':vA(X,236,X+r*S,236,FRC,15))+`<circle cx="${X}" cy="236" r="${z?11:7}" fill="${z?FRC:INK}"/>`+oT(X+r*S/2,206,`合力 ${Math.abs(R)}N`,FRC,28);
 o+=dkT(X,90,!M.a&&!M.c?'力がはたらいていない':R?`箱は${R>0?'右':'左'}へ動く`:'つり合っていて、動かない',24,'middle','font-weight:900');$('jag').innerHTML=o;
 $('jaao').textContent=M.a+' N';$('jabo').textContent=M.c+' N';press($('jas0'),M.same);press($('jas1'),!M.same);
 $('jaeqn').innerHTML=M.same?`${M.a} ＋ ${M.c} ＝ <b>${R}N</b>`:`${Math.max(M.a,M.c)} − ${Math.min(M.a,M.c)} ＝ <b>${Math.abs(R)}N</b>`;
 put('jasay',M.same?'<b>同じ向き</b>の2つの力は、<b>たし算</b>。':R||!M.a?'<b>反対向き</b>の2つの力は、<b>ひき算</b>。合力は、大きいほうの力の向きになります。':'大きさが同じで、向きが反対なら、合力は0。2つの力は<b>つり合って</b>います。')};
inp('jaa',v=>M.a=v,g.live('a'));inp('jab',v=>M.c=v,g.live('c'));$('jas0').onclick=()=>M.same=true;$('jas1').onclick=()=>M.same=false;
const dr=(h,k,id,f)=>dragOn('ja1',h,p=>{const v=clamp(f(p),0,6);g.hold(k,v);M[k]=Math.round(v);setv(id,v,1)},null,()=>{g.free(k);setv(id,M[k],1)});
dr('jah1','a','jaa',p=>(p.x-X-45)/S);dr('jah2','c','jab',p=>((p.x-X)*(M.same?1:-1)-45)/S);
animate($('ja1'),step);
parts.fline={get:()=>({fa:M.a,fb:M.c,same:M.same}),start:d=>{if(d){M.a=d.fa;M.c=d.fb;M.same=d.same}M.v=0;M.x=0;g.clear();M.key='';setv('jaa',M.a,1);setv('jab',M.c,1);step(0)}};
}

/* ---- 2. 力の合成（平行四辺形） ---- */
{
const S=28,OX=180,OY=292,M={A:[6,1],B:[2,5],n:3,key:''},P=v=>[OX+v[0]*S,OY-v[1]*S],g=glide(),mid=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
$('jb1').innerHTML='<g id="jbg"></g>'+hitC('jbh1')+hitC('jbh2');
const step=dt=>{const gk=g.step({ax:M.A[0],ay:M.A[1],bx:M.B[0],by:M.B[1],n:M.n},dt),k=[gk,M.A,M.B,M.n].join();if(k===M.key)return;M.key=k;const V=g.V,A=[V.ax,V.ay],B=[V.bx,V.by],p1=clamp(V.n,0,1),p2=clamp(V.n-1,0,1),p3=clamp(V.n-2,0,1),R=[A[0]+B[0],A[1]+B[1]],a=P(A),b=P(B),r=P(R),L=v=>Math.hypot(v[0],v[1]),n=M.n,U=M.A,W=M.B,Z=[U[0]+W[0],U[1]+W[1]],cross=U[0]*W[1]-U[1]*W[0];
 let o=cardW()+gridG(S,OX,OY);o+=`<path d="M${OX} ${OY}L${a}L${r}L${b}Z" fill="#ffd9dd" opacity="${.55*p3}"/>`;
 if(p1>0)o+=dsh(...b,...mid(b,r,p1),F1C,3);if(p2>0)o+=dsh(...a,...mid(a,r,p2),F2C,3);o+=vA(OX,OY,...a,F1C,9)+vA(OX,OY,...b,F2C,9);if(p3>0)o+=L(R)>.08?vA(OX,OY,...mid([OX,OY],r,p3),FRC,12):`<circle cx="${OX}" cy="${OY}" r="14" fill="none" stroke="${FRC}" stroke-width="4"/>`;o+=`<circle cx="${OX}" cy="${OY}" r="7" fill="${INK}"/>`;
 const lb=(v,q,s,c)=>{const l=L(v)||1;return oT(clamp(q[0]+v[0]/l*34,50,570),clamp(q[1]-v[1]/l*26+6,32,432),s,c,20)};o+=lb(A,a,'力A',F1C)+lb(B,b,'力B',F2C)+(p3>.9&&L(R)>.08?lb(R,r,'合力',FRC):'');$('jbg').innerHTML=o;setC('jbh1',...a);setC('jbh2',...b);
 $('jbn').textContent=['① 力Aに平行な線を引く','② 力Bに平行な線を引く','③ 対角線をかく','作図を最初から見る'][n];
 cells('jbcell',[['力A',abn(L(U))+'N'],['力B',abn(L(W))+'N'],['合力',n>2?abn(L(Z))+'N':'？']]);
 put('jbsay',n<3?'2つの力を<b>となり合う2辺</b>とする、平行四辺形をかきます。':cross?'合力は、平行四辺形の<b>対角線</b>です。':`2つの力が一直線上にあるときは、${U[0]*W[0]+U[1]*W[1]>0?'<b>たし算</b>':'<b>ひき算</b>'}です。`)};
const mv=(h,k,x,y)=>dragOn('jb1',h,p=>{const a=clamp((p.x-OX)/S,-5,9),b=clamp((OY-p.y)/S,-4,8);g.hold(x,a);g.hold(y,b);M[k]=[Math.round(a)||0,Math.round(b)||0]},null,()=>g.free(x,y));mv('jbh1','A','ax','ay');mv('jbh2','B','bx','by');
$('jbn').onclick=()=>{M.n=(M.n+1)%4;if(!M.n)g.V.n=0};
animate($('jb1'),step);
parts.fsum={get:()=>({A:[...M.A],B:[...M.B],num:M.n}),start:d=>{if(d){M.A=d.A;M.B=d.B;M.n=d.num}g.clear();M.key='';step(0)}};
}

/* ---- 3. 力の分解 ---- */
{
const S=28,OX=208,OY=320,LR=216,M={F:[6,6],p:0,q:90,r1:LR,r2:LR,n:3,key:''},g=glide();
$('jc1').innerHTML='<g id="jcg"></g>'+hitC('jch1',30)+hitC('jch2',28)+hitC('jch3',28);
const cut=(F,p,q)=>{const c1=cosD(p),s1=sinD(p),c2=cosD(q),s2=sinD(q),D=c1*s2-s1*c2;return[(F[0]*s2-F[1]*c2)/D,(c1*F[1]-s1*F[0])/D]},mid=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const step=dt=>{const gk=g.step({fx:M.F[0],fy:M.F[1],p:M.p,q:M.q,r1:M.r1,r2:M.r2,n:M.n},dt),k=[gk,M.F,M.p,M.q,M.n].join();if(k===M.key)return;M.key=k;
 const{fx,fy,p,q}=g.V,c1=cosD(p),s1=sinD(p),c2=cosD(q),s2=sinD(q),[a,b]=cut([fx,fy],p,q),pt=(x,y)=>[OX+x*S,OY-y*S],O=[OX,OY],f=pt(fx,fy),A=pt(a*c1,a*s1),B=pt(b*c2,b*s2),n=M.n,p1=clamp(g.V.n,0,1),p2=clamp(g.V.n-1,0,1),p3=clamp(g.V.n-2,0,1),[ra,rb]=cut(M.F,M.p,M.q),ok=ra>-.001&&rb>-.001;
 let o=cardW()+gridG(S,OX,OY);const ln=(d,c,LR)=>{const x=cosD(d),y=sinD(d),e=Math.max(LR,216)+26;return`<path d="M${OX-90*x} ${OY+90*y}L${OX+e*x} ${OY-e*y}" stroke="${c}" stroke-width="3" opacity=".45"/><circle cx="${OX+LR*x}" cy="${OY-LR*y}" r="11" fill="#fff" stroke="${c}" stroke-width="5"/>`};o+=ln(p,F1C,g.V.r1)+ln(q,F2C,g.V.r2);
 if(p1>0)o+=dsh(...f,...mid(f,A,p1),F2C,3);if(p2>0)o+=dsh(...f,...mid(f,B,p2),F1C,3);o+=vA(OX,OY,...f,FRC,11);if(p3>0)o+=vA(OX,OY,...mid(O,A,p3),F1C,9)+vA(OX,OY,...mid(O,B,p3),F2C,9);o+=`<circle cx="${OX}" cy="${OY}" r="7" fill="${INK}"/>`+oT(clamp(f[0]+34,56,560),clamp(f[1]-16,32,432),'もとの力',FRC,20)+(p3>.9?oT(clamp((OX+A[0])/2+16*s1,50,570),clamp((OY+A[1])/2+30*Math.abs(c1),36,432),'分力1',F1C,19)+oT(clamp((OX+B[0])/2-44*Math.abs(s2),50,570),clamp((OY+B[1])/2-8,36,432),'分力2',F2C,19):'');$('jcg').innerHTML=o;
 setC('jch1',...f);setC('jch2',OX+g.V.r1*c1,OY-g.V.r1*s1);setC('jch3',OX+g.V.r2*c2,OY-g.V.r2*s2);
 $('jcn').textContent=['① 緑の線に平行な線を引く','② 青の線に平行な線を引く','③ 分力の矢印をかく','作図を最初から見る'][n];press($('jcr0'),M.p===0&&M.q===90);press($('jcr1'),M.p===30&&M.q===120);
 cells('jccell',[['もとの力',abn(Math.hypot(...M.F))+'N'],['青の分力',n>2?abn(Math.abs(ra))+'N':'？'],['緑の分力',n>2?abn(Math.abs(rb))+'N':'？']]);
 put('jcsay',n<3?'もとの力を<b>対角線</b>とする、平行四辺形をかきます。':ok?'1つの力は、<b>2つの向きの力（分力）</b>に分けられます。分ける向きを変えると、分力の大きさも変わります。':'もとの力が2本の線の間にないので、片方の分力は<b>線の反対向き</b>になります。')};
dragOn('jc1','jch1',p=>{const a=clamp((p.x-OX)/S,-5,9),b=clamp((OY-p.y)/S,-3,9),v=[Math.round(a)||0,Math.round(b)||0];g.hold('fx',a);g.hold('fy',b);if(v[0]||v[1])M.F=v},null,()=>g.free('fx','fy'));
// ○は指についてくる。線の向きは指の方向で決まり（5°ごとに止まる）、2本の線は20°より近づかない
const dir=(p,now)=>{const d=Math.atan2(OY-p.y,p.x-OX)/RAD;return now+((d-now+540)%360+360)%360-180},r5=v=>Math.round(v/5)*5,far=p=>clamp(Math.hypot(p.x-OX,p.y-OY),70,290);
const hold=(h,k,rk,lo,hi)=>dragOn('jc1',h,p=>{const r=far(p);g.hold(rk,r);M[rk]=r;if(Math.hypot(p.x-OX,p.y-OY)<40)return;const v=clamp(dir(p,M[k]),lo(),hi());g.hold(k,v);M[k]=r5(v)},null,()=>g.free(k,rk));
hold('jch2','p','r1',()=>-60,()=>M.q-20);hold('jch3','q','r2',()=>M.p+20,()=>180);
$('jcn').onclick=()=>{M.n=(M.n+1)%4;if(!M.n)g.V.n=0};[[0,90],[30,120]].forEach(([p,q],i)=>$('jcr'+i).onclick=()=>{M.p=p;M.q=q;M.r1=M.r2=LR});
animate($('jc1'),step);
parts.fsplit={get:()=>({F:[...M.F],d1:M.p,d2:M.q,num:M.n}),start:d=>{if(d){M.F=d.F;M.p=d.d1;M.q=d.d2;M.n=d.num}M.r1=M.r2=LR;g.clear();M.key='';step(0)}};
}

/* ---- 3-2. 2本の糸でつるす（3力のつり合い） ---- */
{
// a・b：左と右の糸の、真上からの角度　W：おもりの重さ（N）　f：合力の図の出ぐあい　cut：切れた糸（1左 2右 3両方）　y・vy：落ちるおもり
const M={a:30,b:30,W:10,sep:false,sum:false,f:0,cut:0,y:0,vy:0,key:''},g=glide(),O=[310,236],S=8,LEN=192,LIM=20,GC='#4a3f9e',r3=v=>Math.round(v*1000)/1000;
// 左右の糸が引く力。2つの合力が、真上に重さと同じ大きさになる
const ten=(a,b,W)=>a+b<.01?[W/2,W/2]:[W*Math.sin(b*RAD)/Math.sin((a+b)*RAD),W*Math.sin(a*RAD)/Math.sin((a+b)*RAD)];
$('kst1').innerHTML='<defs><clipPath id="kstc"><rect width="620" height="450" rx="18"/></clipPath></defs><g></g>'+hitC('ksth1',40)+hitC('ksth2',40);const G=$('kst1').querySelector(':scope>g');
$('kstq').innerHTML=[0,60,90,120,150].map(v=>`<button data-v="${v}">${v}°</button>`).join('');
const fix=()=>{M.cut=0;M.y=0;M.vy=0};
$('kstq').onclick=e=>{const b=e.target.closest('button');if(b){fix();M.a=M.b=+b.dataset.v/2}};
// ばねばかりと手
const hand=(x,y,a,t,c)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><rect x="-9" y="-4" width="18" height="44" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-4 ${(4+clamp(t/LIM,0,1)*28).toFixed(1)}h8" stroke="${c}" stroke-width="5"/><circle cy="-12" r="15" fill="#ffe0c2" stroke="${INK}" stroke-width="3"/><path d="M-9 -15q9 -7 18 0M-9 -9q9 -7 18 0" fill="none" stroke="${INK}" stroke-width="2"/></g>`;
const step=dt=>{M.f=ease(M.f,M.sum&&!M.cut?1:0,dt,8);if(M.cut&&M.y<150){M.vy+=900*dt;M.y=Math.min(150,M.y+M.vy*dt)}
 const gk=g.step({a:M.a,b:M.b,W:M.W},dt),V=g.V,T=ten(V.a,V.b,V.W),big=T[0]>LIM+1e-6||T[1]>LIM+1e-6;
 if(!M.cut&&big){M.cut=(T[0]>LIM?1:0)+(T[1]>LIM?2:0);M.y=0;M.vy=0}
 const k=[gk,M.a,M.b,M.W,M.sep,M.sum,M.f.toFixed(3),M.cut,M.y.toFixed(1)].join();if(k===M.key)return;M.key=k;
 const{a,b,W}=V,sa=Math.sin(a*RAD),ca=Math.cos(a*RAD),sb=Math.sin(b*RAD),cb=Math.cos(b*RAD),near=clamp(1-(a+b)/34,0,1)*13;
 const H1=[O[0]-LEN*sa-near,O[1]-LEN*ca],H2=[O[0]+LEN*sb+near,O[1]-LEN*cb],P1=[O[0]-T[0]*S*sa-near*.6,O[1]-T[0]*S*ca],P2=[O[0]+T[1]*S*sb+near*.6,O[1]-T[1]*S*cb],bw=44+W*4,bh=30+W*3,by=O[1]+116;
 let o=cardW()+'<g clip-path="url(#kstc)"><rect y="430" width="620" height="20" fill="#d9c7a4"/>';
 // 切れた糸：両方の端がたれる
 const str=(H,s,c)=>c?`<path d="M${H[0].toFixed(1)} ${H[1].toFixed(1)}q${s*14} 34 ${s*4} 66" fill="none" stroke="#6b5a45" stroke-width="4" stroke-linecap="round"/>`:'';
 const yo=M.cut?M.y:0;
 if(M.cut){o+=str([H1[0]+38*sa,H1[1]+38*ca],-1,1)+str([H2[0]-38*sb,H2[1]+38*cb],1,1)}else o+=`<path d="M${H1[0].toFixed(1)} ${H1[1].toFixed(1)}L${O[0]} ${O[1]}L${H2[0].toFixed(1)} ${H2[1].toFixed(1)}" fill="none" stroke="#6b5a45" stroke-width="4" stroke-linejoin="round"/>`;
 const yb=Math.min(by+yo,430-bh);o+=`<path d="M${O[0]} ${O[1]+yo*(yb-by)/(yo||1)}V${yb.toFixed(1)}" stroke="#6b5a45" stroke-width="4"/><path d="M${O[0]-bw/2} ${(yb+bh).toFixed(1)}L${O[0]-bw/2+6} ${yb.toFixed(1)}H${O[0]+bw/2-6}L${O[0]+bw/2} ${(yb+bh).toFixed(1)}Z" fill="#8a9aa3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`+oT(O[0],yb+bh/2+7,n1(M.W)+'N',INK,18);
 const t1=M.cut?0:T[0],t2=M.cut?0:T[1];o+=hand(...H1,-a,t1,F1C)+hand(...H2,b,t2,F2C);
 if(!M.cut){
  const f=M.f,R=[O[0],O[1]-W*S];
  if(f>.01)o+=`<g opacity="${f.toFixed(2)}"><path d="M${O[0]} ${O[1]}L${P1.map(v=>v.toFixed(1))}L${R[0]} ${R[1].toFixed(1)}L${P2.map(v=>v.toFixed(1))}Z" fill="#ffd9dd" opacity=".65"/>`+dsh(...P1,...R,F2C,3)+dsh(...P2,...R,F1C,3)+'</g>';
  if(a+b>12){const q=38;o+=`<path d="M${(O[0]-q*sa).toFixed(1)} ${(O[1]-q*ca).toFixed(1)}A${q} ${q} 0 0 1 ${(O[0]+q*sb).toFixed(1)} ${(O[1]-q*cb).toFixed(1)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`}
  o+=vA(O[0]-near*.6,O[1],...P1,F1C,9)+vA(O[0]+near*.6,O[1],...P2,F2C,9)+vA(...O,O[0],O[1]+W*S,GC,9);
  if(f>.01)o+=`<g opacity="${f.toFixed(2)}">${vA(...O,...R,FRC,9)}</g>`;
  o+=`<circle cx="${O[0]}" cy="${O[1]}" r="7" fill="${INK}"/>`;
  o+=oT(H1[0]-54*ca-14,H1[1]+4-42*sa,abn(r3(T[0]))+'N',F1C,19)+oT(H2[0]+54*cb+14,H2[1]+4-42*sb,abn(r3(T[1]))+'N',F2C,19)+oT(O[0]+16,O[1]+W*S*.62+8,`おもりが引く力 ${n1(M.W)}N`,GC,15,'start');
  if(f>.6){const q=Math.min(a,b)<14?a<=b?-1:1:0;o+=oT(O[0]+q*18,R[1]+(q?6:-12),`合力 ${n1(M.W)}N`,FRC,17,q<0?'end':q?'start':'middle')}}
 else o+=oT(310,150,'糸が切れた！',FRC,34);
 o+=`<rect x="16" y="${M.sep?342:366}" width="150" height="${M.sep?76:52}" rx="12" fill="#f3f8fa" stroke="#b9cbd5" stroke-width="2"/>`+oT(91,M.sep?361:385,'糸の間の角','#55697a',14)+oT(91,M.sep?385:409,Math.round(a+b)+'°',INK,21)+(M.sep?oT(91,408,`左 ${Math.round(a)}°　右 ${Math.round(b)}°`,'#55697a',14):'');
 G.innerHTML=o+'</g>';setC('ksth1',...H1);setC('ksth2',...H2);
 [0,1].forEach(i=>press($('kstm'+i),+M.sep===i));$('kstqb').hidden=M.sep;$('kstq').querySelectorAll('button').forEach(e=>press(e,!M.cut&&M.a*2===+e.dataset.v));
 $('kstgo').hidden=!!M.cut;$('kstnew').hidden=!M.cut;$('kstgo').textContent=M.sum?'合力を消す':'合力を見る';$('kstwo').textContent=M.W+'N';
 const U=ten(M.a,M.b,M.W).map(r3),s=M.a+M.b,w=M.W,c=M.cut;
 cells('kstcell',[['左の糸の力',c?'？':abn(U[0])+'N'],['右の糸の力',c?'？':abn(U[1])+'N'],['2つの合力',c?'？':M.sum?w+'N':'？']]);
 put('kstp',M.sep?'左右の手を、指で動かしてみよう。どちらの糸に、大きな力がかかるかな？':'手を指で動かして、2本の糸を広げてみよう。おもりの重さは変えていないのに、力はどうなるかな？');
 put('kstsay',c?`1本の糸にかかる力が、糸がたえられる<b>${LIM}N</b>をこえました。おもりは${w}Nなのに、広げすぎると切れてしまいます。ぴんと<b>一直線（180°）にしてつるすことはできません</b>。`:
  M.sep?(M.a===M.b?'左右の角度が同じなら、2本の糸にかかる力も<b>同じ大きさ</b>です。片方だけ動かしてみよう。':Math.min(M.a,M.b)===0?'まっすぐ上に向いた糸が、おもりの重さを<b>全部</b>ささえています。ななめの糸の力は0です。':`<b>真上に近い（${M.a<M.b?'左':'右'}の）糸</b>のほうに、大きな力がかかります。2つの力の合力は、いつも<b>真上に${w}N</b>で、おもりが引く力とつり合います。`):
  s===0?`2本の糸が平行なら、重さを<b>半分ずつ</b>ささえます。1本に ${n1(w/2)}N ずつです。`:
  s===120?`120°では、1本の糸の力が、おもりの重さと<b>ちょうど同じ</b> ${w}N になります。合力を見ると、<b>正三角形が2つ</b>できています。`:
  s>120?`120°より広げると、<b>1本の糸の力が、おもりの重さより大きく</b>なります。真上に${w}N分ささえるには、ななめの力を大きくしないと足りないからです。もっと広げると…？`:
  `糸を広げるほど、力の向きが横にねるので、同じ<b>真上に${w}N</b>の合力をつくるのに、大きな力がいります。120°まで広げると、1本の力は何Nかな？`)};
const mv=(h,k,o,sg)=>dragOn('kst1',h,p=>{if(M.cut)return;const v=clamp(Math.atan2(sg*(p.x-O[0]),Math.max(4,O[1]-p.y))/RAD,0,80),q=Math.round(v/5)*5;g.hold(k,v);M[k]=q;if(!M.sep){g.hold(o,v);M[o]=q}},null,()=>g.free('a','b'));mv('ksth1','a','b',-1);mv('ksth2','b','a',1);
$('kstm0').onclick=()=>{M.sep=false;fix();M.a=M.b=Math.round((M.a+M.b)/10)*5;if(ten(M.a,M.b,M.W)[0]>LIM)M.a=M.b=60};$('kstm1').onclick=()=>{M.sep=true};
$('kstgo').onclick=()=>{M.sum=!M.sum};$('kstnew').onclick=()=>{fix();M.a=M.b=60;g.clear()};
inp('kstw',v=>{M.W=v;if(M.cut){fix();M.a=M.b=60}},g.live('W'));
animate($('kst1'),step);
parts.twostring={get:()=>({q1:M.a,q2:M.b,W:M.W,sep:M.sep,sum:M.sum}),start:d=>{if(d){M.a=d.q1;M.b=d.q2;M.W=d.W;M.sep=d.sep;M.sum=d.sum}fix();M.f=+M.sum;g.clear();M.key='';setv('kstw',M.W,1);step(0)}};
}

/* ---- 4. 斜面の上の物体にはたらく力 ---- */
{
const M={q:30,sq:30,W:10,sw:10,rq:null,rw:null,u:.45,su:.45,nf:false,key:''},BY=334,K=11,XB=q=>510-Math.max(0,q-30)*2.6,LN=q=>Math.min(440,295/Math.max(sinD(q),.01));
$('jd1').innerHTML='<g id="jdg"></g>'+hitC('jdh2',46)+hitC('jdh1',34);
const step=dt=>{M.sq=ease(M.sq,M.rq??M.q,dt,M.rq===null?12:32);M.su=ease(M.su,M.u,dt,28);M.sw=ease(M.sw,M.rw??M.W,dt,M.rw===null?12:32);const k=[M.sw.toFixed(2),M.sw%1===0,M.sq.toFixed(2),M.sq%1===0,M.su.toFixed(3),M.su%1===0,M.W,M.nf,M.q].join();if(k===M.key)return;M.key=k;
 const q=M.sq,BX=XB(q),c=cosD(q),s=sinD(q),W=M.sw,hL=LN(q),tx=BX-hL*c,ty=BY-hL*s,d=hL*(.16+.6*M.su),px=tx+d*c,py=ty+d*s,gx=px+26*s,gy=py-26*c,w=W*K,pa=w*s,pe=w*c,eP=[gx+pa*c,gy+pa*s],eN=[gx-pe*s,gy+pe*c],PA=M.W*sinD(M.q),PE=M.W*cosD(M.q);
 let o=cardM()+`<path d="M${tx} ${ty}L${BX} ${BY}H${tx}Z" fill="#dfe9c4" stroke="#7c9a45" stroke-width="4" stroke-linejoin="round"/><path d="M${BX-62} ${BY}A62 62 0 0 1 ${BX-62*c} ${BY-62*s}" fill="none" stroke="${INK}" stroke-width="2.5"/>`+(q>3?oT(BX-92,BY-12,Math.round(q)+'°',INK,20):'')+`<circle cx="${tx}" cy="${ty}" r="12" fill="#fff" stroke="#7c9a45" stroke-width="5"/>`;
 o+=`<rect x="-36" y="-52" width="72" height="52" rx="7" fill="#f3d9a8" stroke="${INK}" stroke-width="3" opacity=".92" transform="translate(${px} ${py}) rotate(${q})"/>`;
 if(q>.5)o+=dsh(...eP,gx,gy+w)+dsh(...eN,gx,gy+w);o+=vA(gx,gy,...eN,F1C,8)+vA(gx,gy,gx,gy+w,FWC,10)+(pa>1?vA(gx,gy,...eP,FRC,10):'')+(M.nf?vA(px,py,px+pe*s,py-pe*c,F2C,8):'')+`<circle cx="${gx}" cy="${gy}" r="6" fill="${INK}"/>`;
 o+=oT(gx+(q>8?14:0),gy+w+24,`重力 ${M.W}N`,FWC,18)+(q>2?oT(Math.min(440,eP[0]+12),eP[1]+(q>38?20:-10),`斜面に平行 ${abn(PA)}N`,FRC,18,'start'):'')+(q>8?oT(eN[0]-10,eN[1]+14,`垂直 ${abn(PE)}N`,F1C,18,'end'):'')+(M.nf?oT(px+pe*s+(q>8?12:0),py-pe*c-12,`垂直抗力 ${abn(PE)}N`,F2C,18,q>8?'start':'middle'):'');$('jdg').innerHTML=o;setC('jdh1',tx,ty);setC('jdh2',gx,gy);
 $('jdqo').textContent=M.q+'°';$('jdwo').textContent=M.W+' N';setv('jdq',M.q);press($('jdn'),M.nf);$('jdn').textContent=M.nf?'垂直抗力をかくす':'垂直抗力を見る';
 put('jdsay',M.nf?'斜面に<b>垂直な分力</b>は、<b>垂直抗力</b>とつり合います。残った<b>平行な分力</b>が、物体を下へ動かします。':M.q===0?'水平な面では、物体を動かす向きの力は<b>0</b>です。':`角度が<b>大きいほど</b>、物体を下へ動かす力（<b>赤</b>）は大きくなります。重力の大きさは変わりません。`)};
inp('jdq',v=>M.q=v,v=>M.rq=v);inp('jdw',v=>M.W=v,v=>M.rw=v);$('jdn').onclick=()=>M.nf=!M.nf;
dragOn('jd1','jdh1',p=>{const v=clamp(Math.atan2(BY-p.y,XB(M.sq)-p.x)/RAD,0,60);M.rq=v;M.q=Math.round(v/5)*5;setv('jdq',v,1)},null,()=>{M.rq=null;setv('jdq',M.q,1)});dragOn('jd1','jdh2',p=>{const q=M.q,h=LN(q),d=h-(XB(q)-p.x)*cosD(q)-(BY-p.y)*sinD(q);M.u=clamp((d/h-.16)/.6,0,1)});
animate($('jd1'),step);
parts.slopef={get:()=>({q:M.q,W:M.W,u:M.u,nf:M.nf}),start:d=>{if(d){M.q=d.q;M.W=d.W;M.u=d.u;M.nf=d.nf}M.sq=M.q;M.su=M.u;M.sw=M.W;M.rq=M.rw=null;M.key='';setv('jdq',M.q,1);setv('jdw',M.W,1);step(0)}};
}

/* ---- 5. 斜面を下る運動と記録タイマー ---- */
{
const SLOW=.22,M={q:10,sec:0,play:false,hz:50,old:null,key:''},TE=q=>Math.sqrt(2/(GV*sinD(q))),pos=(t,q=M.q)=>Math.min(1,GV*sinD(q)*t*t/2),BX=486,BY=372,PX=400;
// 0.1秒ごとのテープの長さ（cm）。最後まで0.1秒分あるものだけ
const tape=(q,t)=>{const o=[],n=Math.floor(Math.min(t,TE(q))*10+1e-6);for(let i=1;i<=n;i++)o.push((pos(i/10,q)-pos((i-1)/10,q))*100);return o};
const step=dt=>{const te=TE(M.q);if(M.play){M.sec+=dt*SLOW;if(M.sec>=te){M.sec=te;M.play=false}}M.sq=ease(M.sq??M.q,M.q,dt,12);const k=[M.q,M.sq.toFixed(2),M.sq%1===0,M.sec.toFixed(4),M.sec%1===0,M.play,M.hz,M.old&&M.old.q].join();if(k===M.key)return;M.key=k;
 const q=M.q,vq=M.sq,c=cosD(vq),s=sinD(vq),x=pos(M.sec),tx=BX-PX*c,ty=BY-PX*s,at=d=>[tx+d*PX*c,ty+d*PX*s],v=GV*s*M.sec,[cx,cy]=at(x*.66+.12);
 let o=card('台車が、記録タイマーのテープを引く')+`<path d="M${tx-30*c} ${ty-30*s}L${BX} ${BY}H${tx-30*c}Z" fill="#dfe9c4" stroke="#7c9a45" stroke-width="4" stroke-linejoin="round"/>`;
 const up=(p,h)=>[p[0]+h*s,p[1]-h*c],t0=up(at(-.02),21),t1=up([cx,cy],21);o+=`<path d="M${t0}L${t1}" stroke="#fff" stroke-width="9"/><path d="M${t0}L${t1}" stroke="#b9cbd5" stroke-width="1.5"/>`;
 for(let i=0;i/M.hz<=M.sec+1e-9;i++){const w=up(at((x-pos(i/M.hz))*.66),21),big=i%(M.hz/10)===0;o+=`<circle cx="${w[0].toFixed(1)}" cy="${w[1].toFixed(1)}" r="${big?3.6:2}" fill="${big?FRC:INK}"/>`}
 const b0=up(at(-.02),21);o+=`<rect x="-20" y="-24" width="40" height="36" rx="5" fill="#55636d" stroke="${INK}" stroke-width="3" transform="translate(${b0}) rotate(${vq})"/>`+cartG(cx+27*c,cy+27*s,vq);
 const g0=up([cx+27*c,cy+27*s],22);o+=vA(...g0,g0[0]+(24+s*110)*c,g0[1]+(24+s*110)*s,FRC,7)+oT(BX-96,BY+30,`斜面の角度 ${q}°`,INK,17);
 o+=dkT(20,66,`${M.sec.toFixed(2)}秒`,26,'start','font-weight:900')+dkT(20,92,`（ゆっくり再生）`,13,'start')+dkT(504,66,`速さ ${(v*100).toFixed(0)}cm/s`,19,'end','font-weight:900')+dkT(504,92,`進んだ距離 ${(x*100).toFixed(1)}cm`,15,'end');$('je1').innerHTML=o;
 // テープを切ってならべる
 const H=v=>352-v/28*270,T=tape(q,M.sec),N=tape(q,9).length,full=Math.max(N,M.old?M.old.n:0),bw=Math.min(40,412/Math.max(full,6)),X=i=>66+i*bw;let g=card('0.1秒ごとに切って、ならべたテープ','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let i=0;i<=25;i+=5)g+=`<path d="M62 ${H(i)}H496" stroke="#dbe5ea" stroke-width="1.5"/>`+dkT(54,H(i)+5,i,15,'end');
 T.forEach((h,i)=>{g+=`<rect x="${X(i)+1.5}" y="${H(h)}" width="${bw-3}" height="${352-H(h)}" fill="#fff6dc" stroke="#d09a2a" stroke-width="2"/>`;const m=M.hz/10;for(let j=0;j<=m;j++){const d=(pos((i+j/m)/10)-pos(i/10))*100;g+=`<circle cx="${X(i)+bw/2}" cy="${H(d).toFixed(1)}" r="${j%m?2:2.8}" fill="${j%m?INK:FRC}"/>`}if(h>1.5&&bw>26)g+=oT(X(i)+bw/2,H(h)-8,n1(h),INK,13)});
 if(M.old){const P=tape(M.old.q,9);g+=`<path d="M${P.map((h,i)=>`${(X(i)+bw/2).toFixed(1)} ${H(h).toFixed(1)}`).join('L')}" fill="none" stroke="${F1C}" stroke-width="3" stroke-dasharray="3 6"/>`;const e=P.length-1;g+=oT(Math.min(X(e)+bw/2,470),H(P[e])-12,`前の ${M.old.q}°`,F1C,14)}
 g+=`<path d="M62 66V352H500" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(20,58,'0.1秒間に進んだ距離（cm）',14,'start')+dkT(498,402,'時間 →（1本 ＝ 0.1秒）',15,'end');for(let i=0;i<T.length;i++)if(bw>26||i%2)g+=dkT(X(i)+bw/2,372,i+1,13);if(!T.length&&!M.old)g+=dkT(280,210,'台車を走らせると、ここにテープがならぶ',17);$('je2').innerHTML=g;
 $('jeq0o').textContent=q+'°';setv('jeq0',q);$('jego').textContent=M.sec>=te?'もう一度走らせる':M.play?'止める':M.sec>0?'続きを動かす':'台車をはなす';press($('jeh0'),M.hz===50);press($('jeh1'),M.hz===60);setv('jet',M.sec/te*100,M.play);$('jeto').textContent=M.sec.toFixed(2)+'秒';
 put('jesay',T.length<2?`点と点の間が<b>広い</b>ほど、台車は<b>速く</b>動いています。赤い点から赤い点までが0.1秒（${M.hz/10}打点）です。`:M.old?'角度が<b>大きいほど</b>、テープの長さのふえ方（<b>速さのふえ方</b>）が大きくなります。':'テープは、<b>同じ長さずつ</b>長くなります。速さが<b>一定の割合でふえて</b>いるからです。')};
const stop0=()=>{M.sec=0;M.play=false;M.key='';setv('jet',0,1)};
$('jego').onclick=()=>{if(M.sec>=TE(M.q))M.sec=0;M.play=!M.play;M.key=''};inp('jeq0',v=>{if(v!==M.q){M.old={q:M.q,n:tape(M.q,9).length};M.q=v;stop0()}});inp('jet',v=>{M.play=false;M.sec=v/100*TE(M.q);M.key=''});$('jeh0').onclick=()=>{M.hz=50};$('jeh1').onclick=()=>{M.hz=60};
animate($('je1'),step);
parts.slopem={get:()=>({q:M.q,sec:M.play?0:M.sec,hz:M.hz}),start:d=>{if(d){M.q=d.q;M.hz=d.hz;M.sec=d.sec}M.old=null;M.sq=M.q;M.play=false;M.key='';setv('jeq0',M.q,1);setv('jet',M.sec/TE(M.q)*100,1);step(0)}};
}

/* ---- 6. 斜面を下りたあとの運動 ---- */
{
const L1=.7,L2=1.2,PM=210,SLOW=.3,MU=1.3,TM=2.5,JX=196,JY=316,M={q:15,fr:false,sec:0,play:false,key:''};
// 時刻 t での [進んだ距離, 速さ]
const at=(t,q=M.q,fr=M.fr)=>{const a=GV*sinD(q),t1=Math.sqrt(2*L1/a),v1=a*t1;if(t<=t1)return[a*t*t/2,a*t];let u=t-t1;if(!fr)return[L1+v1*u,v1];u=Math.min(u,v1/MU);return[L1+v1*u-MU*u*u/2,v1-MU*u]};
const end=()=>{const a=GV*sinD(M.q),t1=Math.sqrt(2*L1/a),v=a*t1;if(!M.fr)return t1+L2/v;const st=v*v/2/MU;return st<=L2?t1+v/MU:t1+(v-Math.sqrt(v*v-2*MU*L2))/MU};
const step=dt=>{const te=end();if(M.play){M.sec+=dt*SLOW;if(M.sec>=te){M.sec=te;M.play=false}}M.sq=ease(M.sq??M.q,M.q,dt,12);const k=[M.q,M.sq.toFixed(2),M.sq%1===0,M.fr,M.sec.toFixed(4),M.sec%1===0,M.play].join();if(k===M.key)return;M.key=k;const q=M.sq,c=cosD(q),s=sinD(q),[x,v]=at(M.sec),on=x<L1-1e-9,P=d=>d<L1?[JX-(L1-d)*PM*c,JY-(L1-d)*PM*s]:[JX+(d-L1)*PM,JY],p=P(x);
 let o=card('斜面から、水平な面へ')+`<path d="M${P(-.12)}L${JX} ${JY}H508V${JY+16}H${P(-.12)[0]}Z" fill="${M.fr?'#e9d7b8':'#dfe9c4'}" stroke="${M.fr?'#a9824a':'#7c9a45'}" stroke-width="4" stroke-linejoin="round"/>`;if(M.fr)for(let i=0;i<18;i++)o+=`<path d="M${JX+10+i*17} ${JY+2}l6 8" stroke="#a9824a" stroke-width="2"/>`;
 for(let i=0;i/10<=M.sec+1e-9;i++){const z=P(at(i/10)[0]);o+=`<circle cx="${z[0].toFixed(1)}" cy="${(z[1]-40).toFixed(1)}" r="5" fill="#ff9a3d" stroke="#fff" stroke-width="1.5"/>`}
 o+=cartG(p[0],p[1],on?q:0);const gx=p[0]+(on?21*s:0),gy=p[1]-(on?21*c:21);if(v>.02){const e=on?c:1,h=on?s:0,X=p[0]+58*h-30*e,Y=p[1]-58*e-30*h;o+=vA(X,Y,X+v*34*e,Y+v*34*h,F2C,6)};
 if(on)o+=vA(gx,gy,gx+(22+s*90)*c,gy+(22+s*90)*s,FRC,7);else if(M.fr&&v>.005)o+=vA(gx-27,gy+8,gx-27-46,gy+8,FRC,7);
 o+=dkT(20,66,`${M.sec.toFixed(2)}秒`,26,'start','font-weight:900')+dkT(504,66,`速さ ${v.toFixed(2)}m/s`,20,'end','font-weight:900')+`<path d="M24 366h26" stroke="${FRC}" stroke-width="7"/>`+dkT(58,372,'運動の向きにかかわる力',14,'start')+`<path d="M250 366h26" stroke="${F2C}" stroke-width="7"/>`+dkT(284,372,'速さ',14,'start')+`<circle cx="350" cy="366" r="5" fill="#ff9a3d"/>`+dkT(362,372,'0.1秒ごとの位置',14,'start');
 o+=dkT(260,408,on?'斜面：進む向きに力がはたらき続ける':M.fr?(v>.005?'水平な面：まさつ力が、進む向きと逆にはたらく':'まさつ力のため、止まった'):'水平な面：進む向きの力は0',18,'middle','font-weight:900');$('jf1').innerHTML=o;
 const gr=(y0,h,mx,t,f,col,tk,u)=>{const X=t=>70+t/TM*424,Y=v=>y0-v/mx*h;let g=`<path d="M70 ${y0-h}V${y0}H498" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(70,y0-h-10,t,14,'start','font-weight:900');for(const i of tk)g+=`<path d="M70 ${Y(i)}H494" stroke="#e3ebef" stroke-width="1.3"/>`+dkT(62,Y(i)+5,i,13,'end');for(let i=0;i<=5;i++)g+=`<path d="M${X(i/2)} ${y0}v5" stroke="${INK}" stroke-width="2"/>`+dkT(X(i/2),y0+20,i/2,13);const t1=Math.sqrt(2*L1/GV/s);if(M.sec>=t1)g+=dsh(X(t1),y0-h,X(t1),y0,'#a9b8c0',2);
  const L=[];for(let i=0;i<=80;i++)L.push(`${X(M.sec*i/80).toFixed(1)} ${Y(f(at(M.sec*i/80))).toFixed(1)}`);return g+`<path d="M${L.join('L')}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round"/><circle cx="${X(M.sec)}" cy="${Y(f(at(M.sec)))}" r="7" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`+(M.sec>=t1?dkT(X(t1)+6,y0-8,'ここから水平',12,'start'):'')};
 $('jf2').innerHTML=card('時間とのグラフ','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`+gr(206,134,3,'速さ（m/s）',z=>z[1],F2C,[1,2,3])+gr(392,134,2,'進んだ距離（m）',z=>z[0],F1C,[1,2])+dkT(504,28,'横軸：時間（秒）',14,'end');
 $('jfqo').textContent=M.q+'°';setv('jfq',M.q);press($('jff0'),!M.fr);press($('jff1'),M.fr);$('jfgo').textContent=M.sec>=te?'もう一度はじめから':M.play?'止める':M.sec>0?'続きを動かす':'台車をはなす';setv('jft',M.sec/te*100,M.play);$('jfto').textContent=M.sec.toFixed(2)+'秒';
 put('jfsay',on?'斜面では、<b>一定の力</b>がはたらき続けるので、<b>速さがふえて</b>いきます。':M.fr?'進む向きと<b>逆向き</b>の力がはたらくと、だんだん<b>おそく</b>なります。':'進む向きに力がはたらかないと、<b>同じ速さ</b>でまっすぐ進み続けます（<b>等速直線運動</b>）。進んだ距離は<b>時間に比例</b>します。')};
const z0=()=>{M.sec=0;M.play=false;M.key='';setv('jft',0,1)};$('jfgo').onclick=()=>{if(M.sec>=end())M.sec=0;M.play=!M.play;M.key=''};inp('jfq',v=>{if(v!==M.q){M.q=v;z0()}});inp('jft',v=>{M.play=false;M.sec=v/100*end();M.key=''});$('jff0').onclick=()=>{M.fr=false;z0()};$('jff1').onclick=()=>{M.fr=true;z0()};
animate($('jf1'),step);
parts.inertia={get:()=>({q:M.q,fr:M.fr,sec:M.play?0:M.sec}),start:d=>{if(d){M.q=d.q;M.fr=d.fr;M.sec=d.sec}M.sq=M.q;M.play=false;M.key='';setv('jfq',M.q,1);setv('jft',M.sec/end()*100,1);step(0)}};
}

/* ==== 水中の力・作用反作用・仕事・エネルギー（7〜15） ==== */
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#6b7a83',OR='#e0782a',PU='#4a3f9e',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>oT(x,y,s,c,z,a);
const pt=(x,y,s,c=INK,z=15,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`;
const ln=(x1,y1,x2,y2,c=INK,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const rc=(x,y,w,h,f,s=INK,sw=3,r=4)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const arrow=(x1,y1,x2,y2,c,w=6)=>vA(x1,y1,x2,y2,c,w);
const pick=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===String(get())))};
const cel=(id,L)=>put(id,L.map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join(''));
const hand=(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="#ffd9b3" stroke="${INK}" stroke-width="3"/><path d="M${f1(x-7)} ${f1(y-4)}h14M${f1(x-7)} ${f1(y+3)}h14" stroke="${INK}" stroke-width="2"/>`;
const lay=(id,h='')=>{$(id).innerHTML='<g></g>'+h},drw=(id,o)=>{$(id).firstChild.innerHTML=o};
const rh=(id,w,h)=>`<rect id="${id}" width="${w}" height="${h}" fill="transparent" class="grab"/>`,ra=(id,x,y)=>{$(id).setAttribute('x',f1(x));$(id).setAttribute('y',f1(y))};
const n2=v=>+v.toFixed(2);

/* ---- 7. 水圧 ---- */
{
// 筒は画面の上から下へ少しずつ動き、まわりの水が大きく流れる（深さ100cmまで行ける）
const LO=8,HI=95,M={d:12,D:12,v:false,t:0,key:''},S=8.4,X=220,ys=d=>140+(d-LO)*1.6;
lay('kwp1',rh('kwph',170,130));$('kwp1').insertAdjacentHTML('beforeend','<defs><clipPath id="kwpclip"><rect x="0" y="0" width="450" height="450" rx="18"/></clipPath></defs>');
let q=0;dragOn('kwp1','kwph',p=>{M.D=M.d=clamp(LO+(p.y-q-140)/1.6,LO,HI);setv('kwpd',Math.round(M.d),1)},p=>q=p.y-ys(M.d),()=>M.d=Math.round(M.d));
inp('kwpd',v=>{M.d=v});const vb=pick('kwpv',[['0','横に向ける'],['1','たてに向ける']],()=>+M.v,k=>{M.v=k==='1'});
const step=dt=>{M.D=ease(M.D,M.d,dt,10);M.t=ease(M.t,M.v?1:0,dt,8);const k=[M.D.toFixed(2),M.D%1===0,M.t.toFixed(3),M.t%1===0,M.v].join();if(k===M.key)return;M.key=k;
 const y=ys(M.D),top=y-M.D*S,yd=d=>top+d*S,bot=yd(112),a=M.t*90,R=44,H=30;
 let w=`<rect x="44" y="${f1(Math.max(top,-20))}" width="352" height="480" fill="${mixW(M.D)}"/>`;if(top>-10)w+=ln(43,top,397,top,'#4aa3df',3);
 // 水の中の景色（どれだけもぐったかが分かるように）
 for(const[d,x,c,f]of[[24,330,'#ff9a3d',1],[46,96,'#e0607a',-1],[68,336,'#f2c230',-1],[88,100,'#7a8fe0',1]]){const Yf=yd(d);if(Yf>-30&&Yf<480)w+=`<g transform="translate(${x} ${f1(Yf)}) scale(${f} 1)"><path d="M-20 0Q0 -15 20 0Q0 15 -20 0ZM-17 0L-31 -10V10Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="10" cy="-3" r="2.4" fill="${INK}"/></g>`}
 if(bot<470)w+=`<rect x="40" y="${f1(bot)}" width="360" height="80" fill="#d9c7a0"/>`+ln(40,bot,400,bot,'#a08a68',4);
 let o=cardM()+`<g clip-path="url(#kwpclip)">${w}${ln(41,Math.max(-10,top-30),41,460,'#7d93a0',6)}${ln(399,Math.max(-10,top-30),399,460,'#7d93a0',6)}`;
 for(let d=0;d<=110;d+=10){const Yt=yd(d);if(Yt>6&&Yt<446)o+=ln(402,Yt,412,Yt,GY,2.5)+pt(416,Yt+5,d,GY,13,'start')}o+='</g>'+pt(430,22,'cm',GY,12);
 const th=a*Math.PI/180,ux=Math.cos(th),uy=Math.sin(th);
 // 膜は左右（または上下）の2まい。深いほど大きくへこむ
 const de=s=>M.D+s*uy*R/S,di=s=>2+20*(1-Math.exp(-de(s)/38));
 o+=`<path d="M${f1(X+M.t*78)} -10V${f1(y)}H${X}" fill="none" stroke="#9aa7b0" stroke-width="9" stroke-linejoin="round"/>`+`<g transform="translate(${X} ${f1(y)}) rotate(${f1(a)})"><path d="M${-R} ${-H}H${R}Q${f1(R-di(1)*1.6)} 0 ${R} ${H}H${-R}Q${f1(-R+di(-1)*1.6)} 0 ${-R} ${-H}Z" fill="#f4fbff" stroke="none"/><path d="M${-R} ${-H}H${R}M${-R} ${H}H${R}" stroke="${INK}" stroke-width="5"/>${[1,-1].map(s=>`<path d="M${s*R} ${-H}Q${f1(s*(R-di(s)*1.6))} 0 ${s*R} ${H}" fill="none" stroke="${RC}" stroke-width="6"/>`).join('')}</g>`;
 for(const s of[1,-1]){const L=10+de(s)*.95;for(const g of[-17,0,17]){const bx=X+s*ux*(R+8)-uy*g,by=y+s*uy*(R+8)+ux*g;o+=arrow(bx+s*ux*L,by+s*uy*L,bx,by,BL,5)}}
 // 深さと水圧のグラフ
 const gy=d=>62+d*3.5,gx=d=>478+d*1.12;o+=`<rect x="458" y="22" width="152" height="406" rx="12" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+pt(534,44,'水圧（Pa）',INK,13)+ln(478,62,600,62,INK,2.5)+ln(478,62,478,gy(100),INK,2.5)+ln(478,62,gx(100),gy(100),'#9cc3ee',4)+ln(478,gy(M.D),gx(M.D),gy(M.D),BL,2.5,'stroke-dasharray="6 5"')+`<circle cx="${f1(gx(M.D))}" cy="${f1(gy(M.D))}" r="8" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`;
 drw('kwp1',o);ra('kwph',X-85,y-65);vb();$('kwpo').textContent=Math.round(M.D)+' cm';
 const U=d=>(Math.round(d)*100).toLocaleString('en-US');cel('kwpc',M.v?[['上の膜の水圧','約'+U(de(-1))+' Pa'],['下の膜の水圧','約'+U(de(1))+' Pa']]:[['左の膜の水圧','約'+U(M.D)+' Pa'],['右の膜の水圧','約'+U(M.D)+' Pa']]);
 put('kwpsay',M.v?'<b>下の膜</b>のほうが深いので、水圧が大きく、へこみも大きくなります。この<b>上下の水圧の差</b>が、次のページの<b>浮力</b>のもとです。':'水の重さによって生じる圧力を<b>水圧</b>といいます。水圧は<b>深いほど大きく</b>、同じ深さなら<b>あらゆる向きに同じ大きさ</b>ではたらきます。左右の膜は、同じだけへこみます。')};
const mixW=d=>cMix('#c9e6f6','#7fb6dc',clamp((d-10)/90,0,1));
animate($('kwp1'),step);
parts.wpress={get:()=>({d:M.d,v:M.v}),start:d=>{if(d){M.d=d.d;M.v=d.v}M.D=M.d;M.t=+M.v;M.key='';setv('kwpd',M.d,1);step(0)}};
}

/* ---- 8. 浮力 ---- */
{
const M={W:3,V:100,z:0,Z:0,h:60,w:3,vw:'f',key:''},SF=236,TOP=216,X=200,mx=()=>M.V>100?154:120,UN=22; // ばねばかりが水に入らない深さまで
 // z：手で下げた長さ（px）。1cm＝12px、底面積20cm²
lay('kbu1',rh('kbuh',150,250));let q=0;dragOn('kbu1','kbuh',p=>{M.z=clamp(p.y-q,0,mx());setv('kbuz',M.z/mx()*100,1)},p=>q=p.y-M.z);
inp('kbuz',v=>{M.z=v/100*mx()});inp('kbuw',v=>{M.W=v});
const vb=pick('kbuv',[['100','100cm³'],['200','200cm³']],()=>M.V,k=>{M.V=+k;M.z=Math.min(M.z,mx());setv('kbuz',M.z/mx()*100,1)}),wb=pick('kbus',[['f','力'],['p','水圧']],()=>M.vw,k=>{M.vw=k});
const step=dt=>{M.Z=ease(M.Z,M.z,dt,16);M.h=ease(M.h,M.V/20*12,dt,10);M.w=ease(M.w,M.W,dt,10);const k=[M.Z.toFixed(1),M.h.toFixed(1),M.w.toFixed(3),M.w%1===0,M.V,M.W,M.vw].join();if(k===M.key)return;M.key=k;
 const h=M.h,Fm=h/60,W=M.w,dr=Math.min(1,W/Fm)*h,want=TOP+M.Z,bot=W<Fm?Math.min(want,SF+dr):want,sub=clamp(bot-SF,0,h),F=sub/60,T=Math.max(0,W-F),flo=T<.004&&sub>0,top=bot-h,sy=Math.min(want-h,top+10)-(100-h*.5)+32;
 let o=cardM()+`<path d="M64 ${SF}V432H336V${SF}Z" fill="#c9e6f6"/>`;
 // ばねばかり
 o+=ln(X,-10,X,sy-86,INK,3)+rc(X-15,sy-88,30,56,'#fff')+ln(X-9,sy-80+Math.min(1,T/4)*40,X+9,sy-80+Math.min(1,T/4)*40,RC,4)+(flo&&want>bot+2?`<path d="M${X} ${f1(sy-32)}q22 ${f1((top-sy+32)/2)} 0 ${f1(top-sy+32)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`:ln(X,sy-32,X,top,INK,2.5))+tx(X+62,sy-55,n2(T)+' N',RC,21);
 o+=rc(X-42,top,84,h,'#d9a86c')+`<path d="M64 ${SF}V432H336V${SF}Z" fill="#7cc0ea" opacity=".28"/><path d="M60 200V434H340V200" fill="none" stroke="#7d93a0" stroke-width="6"/>`+ln(63,SF,337,SF,'#4aa3df',3);
 if(M.vw==='f'){o+=arrow(X-14,bot-h/2,X-14,bot-h/2+W*UN,PU,7)+tx(X-54,bot-h/2+W*UN-4,'重力',PU,15);if(F>.02)o+=arrow(X+14,bot-h/2,X+14,bot-h/2-F*UN,GR,7)+tx(X+70,bot-h/2-F*UN+10,'浮力',GR,15)}
 else{const dt_=Math.max(0,top-SF),db=Math.max(0,bot-SF);for(const g of[-28,0,28]){if(dt_>2)o+=arrow(X+g,top-dt_*.42,X+g,top,BL,5);if(db>2)o+=arrow(X+g,bot+Math.min(db*.42,60),X+g,bot,BL,5)}for(let i=1;i<4;i++){const y=top+h*i/4,d=y-SF;if(d>6)o+=arrow(X-42-d*.42,y,X-42,y,'#8fbbe8',4)+arrow(X+42+d*.42,y,X+42,y,'#8fbbe8',4)}}
 // 棒でくらべる
 const bx=372,u=49,row=(y,n,v,c,x=0)=>pt(bx,y-8,n,INK,14,'start')+rc(bx+x*u,y,v*u,26,c,INK,2)+pt(bx+(x+v)*u+8,y+19,n2(v)+'N',c,17,'start');
 o+=row(80,'重力（空気中のばねばかりの値）',W,PU)+row(168,'浮力',F,GR,W-F)+row(256,'ばねばかりの値',T,RC)+ln(bx+W*u,80,bx+W*u,282,GY,2,'stroke-dasharray="5 5"')+ln(bx+T*u,168,bx+T*u,282,GY,2,'stroke-dasharray="5 5"')+rc(362,318,244,50,'#fff',GR,2.5,12)+pt(484,349,`${n2(W)} − ${n2(F)} ＝ ${n2(T)} N`,INK,18)+pt(484,392,flo?'浮いている（重力と浮力がつり合う）':sub>=h-.5?'全部しずんでいる':sub>.5?`水中の体積 約${Math.round(sub/h*M.V)}cm³`:'まだ水に入っていない',GY,14);
 drw('kbu1',o);ra('kbuh',X-75,Math.max(0,bot-230));vb();wb();$('kbuwo').textContent=n2(M.W)+' N';
 put('kbusay',M.vw==='p'?'物体の<b>下の面</b>にはたらく水圧は、<b>上の面</b>より大きくなります。この差によって生じる上向きの力が<b>浮力</b>です。深くしずめても<b>差は変わらない</b>ので、浮力も変わりません。左右の水圧は打ち消し合います。':flo?'浮力が重力と<b>同じ大きさ</b>になったところで浮きます。このとき、ばねばかりは0Nです。':sub>=h-.5?'全部しずむと、それ以上深くしても<b>浮力は変わりません</b>。浮力の大きさは、<b>水中にある部分の体積</b>で決まり、物体の重さには関係しません。':'<b>浮力 ＝ 空気中での値 − 水中での値</b>。物体を下ろしていくと、水に入った分だけ、ばねばかりの値が小さくなります。')};
animate($('kbu1'),step);
parts.buoy={get:()=>({W:M.W,V:M.V,z:M.z,vw:M.vw}),start:d=>{if(d){M.W=d.W;M.V=d.V;M.z=d.z;M.vw=d.vw}M.Z=M.z;M.h=M.V/20*12;M.w=M.W;M.key='';setv('kbuz',M.z/mx()*100,1);setv('kbuw',M.W,1);step(0)}};
}

/* ---- 9. 作用・反作用 ---- */
{
const PB={40:'軽い人（40kg）',60:'同じ人（60kg）',90:'重い人（90kg）',wall:'かべ'},M={b:'60',who:'a',f:2,sec:-1,key:''},PT=.3,SC=m=>.86+m/60*.14+(m-60)*.002;
const bb=pick('kacb',Object.entries(PB).map(([k,n])=>[k,n]),()=>M.b,k=>{M.b=k;M.sec=-1}),wb=pick('kacw',[['a','Aだけ'],['b','Bだけ'],['ab','両方']],()=>M.who,k=>{M.who=k;M.sec=-1});
inp('kacf',v=>{M.f=v;M.sec=-1});$('kacgo').onclick=()=>{M.sec=M.sec<0?0:-1};
const man=(x,m,dir,arm,c,n)=>{const s=SC(m),Y=338;return`<g transform="translate(${f1(x)} ${Y}) scale(${dir*s} ${s})"><path d="M-14 0L-6 -52L10 0" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M-26 6H0M0 6H24" stroke="#7d8b94" stroke-width="5" stroke-linecap="round"/><rect x="-19" y="-116" width="${f1(28+(m-60)*.25)}" height="68" rx="13" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M-2 -98L${f1(18+arm*20)} -90L${f1(22+arm*28)} -92" fill="none" stroke="#ffd9b3" stroke-width="10" stroke-linecap="round"/><circle cx="-4" cy="-137" r="20" fill="#ffd9b3" stroke="${INK}" stroke-width="3"/></g>`+pt(x-dir*4,Y-72,n,'#fff',22)};
const step=dt=>{if(M.sec>=0)M.sec=Math.min(5,M.sec+dt*(M.sec<PT?.22:1)); // 押している間は、ゆっくり見せる
 const k=[M.b,M.who,M.f,M.sec.toFixed(3),M.sec%1===0].join();if(k===M.key)return;M.key=k;
 const wl=M.b==='wall',mb=wl?60:+M.b,t=M.sec,go=t>=0,pu=go&&t<PT,u=Math.max(0,t),J=M.f*62,xs=m=>{const a=J*60/m/PT;return u<PT?a*u*u/2:a*PT*PT/2+a*PT*(u-PT)*Math.exp(-.12*(u-PT))};
 const c0=310,g=34,xa=Math.max(44,c0-g-xs(60)),xb=wl?c0+g:Math.min(576,c0+g+xs(mb)),// 押している間は、手のひらどうし（またはかべ）がふれているように、うでの長さを決める
  arm=m=>clamp(((g+(u<PT?xs(m):J*60/m*PT/2)-5)/SC(m)-22)/28,0,2)*(t<PT+.4?1:Math.max(0,1-(t-PT-.4)*2));
 let o=cardM()+`<rect x="0" y="346" width="620" height="104" fill="#dcebf3"/>`+ln(0,346,620,346,'#a9c3d1',4)+pt(310,382,'つるつるの氷の上',GY,14);
 if(wl)o+=`<rect x="${c0+2}" y="176" width="60" height="170" fill="#c9b79a" stroke="${INK}" stroke-width="3"/>`+pt(c0+32,290,'B',INK,22);
 o+=man(xa,60,1,arm(60),BL,'A')+(wl?'':man(xb,mb,-1,arm(mb),GR,'B'));
 const L=30+M.f*34;if(!go||pu){const op=go?1:.35;o+=`<g opacity="${op}">`+arrow(c0-6,150,c0-6-L,150,RC,9)+arrow(c0+6,150,c0+6+L,150,OR,9)+'</g>'+tx(c0-14-L/2,126,'BがAを押す力',RC,15,'end').replace('text-anchor="end"','text-anchor="middle"')+tx(c0+34+L/2,126,'AがBを押す力',OR,15)}else o+=tx(c0,126,'はなれたあとは、押し合う力ははたらかない',GY,15);
 o+=tx(310,48,!go?(M.who==='ab'?'おたがいに押し合うと？':(M.who==='a'?'A':wl?'かべ':'B')+'だけが押すと？'):pu?'2つの力は、同じ大きさで、向きが反対':wl?'Aだけが動いた':mb===60?'同じ速さで、反対向きに動く':mb<60?'軽いBのほうが、速く動く':'軽いAのほうが、速く動く',go?RC:GY,20);
 $('kac1').innerHTML=o;bb();wb();$('kacgo').textContent=go?'はじめから':'押す';$('kacfo').textContent=['','弱い','ふつう','強い'][M.f];
 put('kacsay','物体Aが物体Bに力（<b>作用</b>）を加えると、同時にBからAへ、<b>同じ大きさで反対向き</b>の力（<b>反作用</b>）がはたらきます。どちらが押しても、相手がかべでも同じです。<br><b>つり合いとのちがい</b>：つり合う2力は<b>1つの物体</b>にはたらき、作用・反作用は<b>2つの物体</b>に別々にはたらきます。')};
animate($('kac1'),step);
parts.action={get:()=>({who:M.who,p:M.b,f:M.f}),start:d=>{if(d){M.who=d.who;M.b=d.p;M.f=d.f}M.sec=-1;M.key='';setv('kacf',M.f,1);step(0)}};
}

/* ---- 10. 仕事と仕事の原理 ---- */
{
const TL={d:['そのまま',40,.5],p:['動滑車',20,1],s:['斜面',16,1.25],l:['てこ',20,1]},M={k:'d',pr:0,P:0,done:{},key:''},PX=260;
const path=k=>({d:[[300,236],[300,106]],p:[[322,316],[322,56]],s:[[222,340],[520,210]],l:[[497,168],[497,432]]}[k]);
lay('kwk1',rh('kwkh',84,84));let q=[0,0];const kb=pick('kwkk',Object.entries(TL).map(([k,v])=>[k,v[0]]),()=>M.k,k=>{M.k=k;M.pr=M.P=0;setv('kwkp',0,1)});
const setP=v=>{M.pr=clamp(v,0,1);setv('kwkp',M.pr*100,1);if(M.pr>=.995)M.done[M.k]=1};
dragOn('kwk1','kwkh',p=>{const[a,b]=path(M.k),dx=b[0]-a[0],dy=b[1]-a[1];setP(((p.x-q[0]-a[0])*dx+(p.y-q[1]-a[1])*dy)/(dx*dx+dy*dy))},p=>{const[a,b]=path(M.k);q=[p.x-lerp(a[0],b[0],M.pr),p.y-lerp(a[1],b[1],M.pr)]});
inp('kwkp',v=>{M.pr=v/100;if(v>=99.5)M.done[M.k]=1});
const load=(x,y,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><rect x="-32" y="-52" width="64" height="52" rx="5" fill="#d9a86c" stroke="${INK}" stroke-width="3"/>`+pt(0,-19,'40N',INK,18)+'</g>';
const step=dt=>{M.P=ease(M.P,M.pr,dt,18);const k=[M.k,M.P.toFixed(4),M.P%1===0,Object.keys(M.done).join('')].join();if(k===M.key)return;M.key=k;
 const p=M.P,[nm,F,s]=TL[M.k],up=p*130,[A,B]=path(M.k),hx=lerp(A[0],B[0],p),hy=lerp(A[1],B[1],p);let o=cardM(),fx=0,fy=-1;
 const lift=(x,y0)=>ln(x,y0,x,y0-130,GY,2,'stroke-dasharray="5 5"')+ln(x-8,y0,x+8,y0,GY,2.5)+ln(x-8,y0-130,x+8,y0-130,GY,2.5)+tx(x-10,y0-60,'0.5m',GY,15,'end');
 if(M.k==='d'){o+=ln(150,404,450,404,'#a08a68',5)+lift(210,404)+load(300,402-up)+ln(300,350-up,hx,hy,INK,3)}
 if(M.k==='p'){const c=320-up;o+=rc(200,16,220,14,'#c9b79a')+ln(278,30,278,c,INK,3)+ln(322,hy,322,c,INK,3)+`<circle cx="300" cy="${f1(c)}" r="22" fill="#e3ebef" stroke="${INK}" stroke-width="4"/><path d="M278 ${f1(c)}A22 22 0 0 0 322 ${f1(c)}" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="300" cy="${f1(c)}" r="4" fill="${INK}"/>`+ln(300,c,300,c+30,INK,3)+load(300,c+82)+lift(200,404)+tx(412,c+6,'動滑車',GY,14)}
 if(M.k==='s'){const a=-Math.atan2(130,298)*180/Math.PI,x=150+298*p,y=404-130*p;fx=298/325;fy=-130/325;o+=`<path d="M100 426L500 251.5V426Z" fill="#e8dcc6" stroke="#a08a68" stroke-width="4" stroke-linejoin="round"/>`+load(x,y,a)+ln(x+32*fx-10,y+32*fy-24,hx,hy,INK,3)+ln(556,404,556,274,GY,2,'stroke-dasharray="5 5"')+tx(566,344,'0.5m',GY,15,'start')}
 if(M.k==='l'){const th=Math.asin(clamp((300-(365.7-up))/140,-1,1)),c=Math.cos(th),s2=Math.sin(th),lx=250-140*c,ly=300+140*-s2,rx=250+280*c,ry=300+280*s2;fy=1;o+=ln(60,426,560,426,'#a08a68',5)+`<path d="M250 306L214 424H286Z" fill="#c9b79a" stroke="${INK}" stroke-width="3"/>`+ln(lx,ly,rx,ry,INK,10)+load(lx,ly-4,0)+ln(56,372,56,242,GY,2,'stroke-dasharray="5 5"')+tx(46,300,'0.5m',GY,14,'middle')+tx(250-70*c,336-70*s2,'1',RC,19)+tx(250+140*c,336+140*s2,'2',RC,19);o+='';return fin(o,rx-0,ry-(fy>0?18:0),0,1,F,s,p,nm)}
 fin(o,hx,hy,fx,fy,F,s,p,nm)};
const fin=(o,hx,hy,fx,fy,F,s,p,nm)=>{o+=hand(hx,hy)+(fy>.5?arrow(hx,hy-20-F*2,hx,hy-18,RC,8)+tx(hx+36,hy-30,F+'N',RC,20):arrow(hx+fx*18,hy+fy*18,hx+fx*(18+F*1.5),hy+fy*(18+F*1.5),RC,8)+tx(hx+(fx>.1?-6:58),hy+(fx>.1?-44:fy*20),F+'N',RC,20));drw('kwk1',o);ra('kwkh',hx-42,hy-42);kb();
 cel('kwkc',[['加える力',F+' N'],['引いた距離',(s*p).toFixed(2)+' m'],['した仕事',(F*s*p).toFixed(1)+' J']]);
 {const gx=v=>44+v*176,gy=v=>132-v*2.7,on=Object.keys(TL).filter(j=>M.done[j]&&j!==M.k);let h=`<path d="M44 14V132H286" fill="none" stroke="${INK}" stroke-width="2.5"/>`+pt(38,gy(40)+5,'40N',INK,12,'end')+pt(38,gy(20)+5,'20N',INK,12,'end')+[.5,1].map(v=>ln(gx(v),132,gx(v),137,INK,2)+pt(gx(v),150,v+'m',INK,12)).join('')+pt(12,10,'力',INK,12,'start')+pt(292,136,'距離',INK,12,'start');
  for(const j of on)h+=`<rect x="44" y="${gy(TL[j][1])}" width="${TL[j][2]*176}" height="${132-gy(TL[j][1])}" fill="none" stroke="${GY}" stroke-width="2" stroke-dasharray="5 4"/>`;
  h+=`<rect x="44" y="${gy(F)}" width="${s*176}" height="${132-gy(F)}" fill="#fff" stroke="${OR}" stroke-width="2.5"/><rect x="44" y="${gy(F)}" width="${f1(s*p*176)}" height="${132-gy(F)}" fill="${OR}" opacity=".75"/>`+(s*p>.25?pt(44+s*p*88,(gy(F)+132)/2+5,`${(F*s*p).toFixed(0)}J`,INK,15):'');$('kwkg').innerHTML=h}
 put('kwkt','<table><tr><th></th><th>力</th><th>距離</th><th>仕事</th></tr>'+Object.entries(TL).map(([j,v])=>`<tr><td>${v[0]}</td>`+(M.done[j]?`<td>${v[1]}N</td><td>${v[2]}m</td><td><b>20J</b></td>`:'<td>？</td><td>？</td><td>？</td>')+'</tr>').join('')+'</table>');
 const all4=Object.keys(M.done).length===4;put('kwksay',`<b>仕事（J）＝ 力（N）× 力の向きに動かした距離（m）</b><br>`+(all4||M.done[M.k]?`道具を使うと、力は小さくなりますが、動かす距離は長くなります。だから、長方形の形は変わっても面積は同じで、<b>仕事の大きさは変わりません</b>。これを<b>仕事の原理</b>といいます。`:'手を動かして、荷物を0.5m持ち上げよう。オレンジの長方形（<b>力 × 距離</b>）の面積が、仕事の大きさです。4つの方法でくらべてみよう。')+'<br><small>道具の重さと摩擦は、考えないことにします。</small>')};
animate($('kwk1'),step);
parts.work={get:()=>({tl:M.k,pr:M.pr}),start:d=>{if(d){M.k=d.tl;M.pr=d.pr}M.done={};M.P=M.pr;M.key='';setv('kwkp',M.pr*100,1);step(0)}};
}

/* ---- 11. 仕事率（自分の手で持ち上げて、はかる） ---- */
{
const M={w:30,cs:4,h:0,t:0,mode:'',log:[],key:''},Hm=2,X=150,Y0=404,PX=140,REF=[[8,'LED電球'],[40,'扇風機'],[100,'テレビ']];let q=0;
const pw=(w,t)=>w*Hm/t,wd=()=>46+M.w*.5,yb=()=>Y0-M.h*PX;
lay('kpr1',rh('kprh',120,110));
const stop=()=>{M.mode='';M.h=0;M.t=0;M.key=''};
dragOn('kpr1','kprh',p=>{if(M.mode==='crane'||M.mode==='done')return;const h=clamp((Y0-(p.y-q))/PX,0,Hm);if(!M.mode&&h>.03){M.mode='hand';M.t=0}if(M.mode==='hand')M.h=h},p=>{if(M.mode==='done')stop();q=p.y-yb()},()=>{if(M.mode==='hand')M.mode='fall'});
const fin=who=>{M.mode='done';M.h=Hm;M.t=Math.max(.1,Math.round(M.t*10)/10);M.log.unshift({who,w:M.w,t:M.t});M.log.length=Math.min(4,M.log.length)};
$('kpgo').onclick=()=>{if(M.mode==='crane'){stop();return}stop();M.mode='crane'};
inp('kpwa',v=>{M.w=v;stop()});inp('kpta',v=>{M.cs=v;if(M.mode==='crane')stop()});$('kprx').onclick=()=>{M.log=[];stop()};
const step=dt=>{if(M.mode==='hand'){M.t+=dt;if(M.h>=Hm-.02)fin('手')}if(M.mode==='crane'){M.t=Math.min(M.cs,M.t+dt);M.h=Hm*M.t/M.cs;if(M.t>=M.cs)fin('クレーン')}
 if(M.mode==='fall'){M.h=Math.max(0,M.h-dt*3.2);if(!M.h)stop()}
 const k=[M.w,M.cs,M.h.toFixed(3),M.t.toFixed(2),M.mode,M.log.length&&M.log.map(l=>l.w+'/'+l.t+l.who).join()].join();if(k===M.key)return;M.key=k;
 const y=yb(),w=wd(),hh=w*.8;let o=cardM()+ln(16,Y0+4,300,Y0+4,'#a08a68',6)+ln(48,Y0,48,Y0-Hm*PX,GY,2,'stroke-dasharray="5 5"')+ln(38,Y0,58,Y0,GY,2.5)+ln(38,Y0-Hm*PX,262,Y0-Hm*PX,RC,2.5,'stroke-dasharray="8 6"')+tx(48,Y0-PX,'2m',GY,16);
 o+=rc(X-w/2,y-hh,w,hh,'#d9a86c')+pt(X,y-hh/2+6,M.w+'N',INK,18);
 if(M.mode==='crane')o+=ln(X,14,X,y-hh,INK,3)+rc(X-30,4,60,22,BL);else o+=`<path d="M${X-20} ${f1(y-hh)}q20 -26 40 0" fill="none" stroke="${INK}" stroke-width="4"/>`+hand(X,y-hh-18);
 o+=rc(206,24,96,42,'#fff')+pt(254,52,`${M.t.toFixed(1)}秒`,INK,20);
 // 記録の棒（1秒あたりの仕事）
 const P=M.log.map(l=>pw(l.w,l.t)),mx=[50,100,200,400,800,1600].find(v=>v>=Math.max(0,...P))||3200,bx=v=>330+v/mx*250;
 o+=`<rect x="312" y="14" width="296" height="424" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+pt(460,40,'仕事率（1秒あたりの仕事）',INK,15);
 for(let i=0;i<4;i++){const l=M.log[i],yy=62+i*62;if(!l){if(!i)o+=pt(460,yy+34,'持ち上げると、ここに記録されます',GY,14);continue}const p=P[i],c=l.who==='手'?OR:BL;o+=pt(330,yy+12,`${l.who}　${l.w}N×2m÷${l.t.toFixed(1)}秒`,INK,14,'start')+`<rect x="330" y="${yy+20}" width="${f1(Math.max(3,p/mx*250))}" height="22" rx="5" fill="${c}"/>`+oT(Math.min(bx(p)+8,540),yy+37,`${ab_(p)}W`,c,17,'start')}
 o+=ln(330,316,590,316,'#d3e0e6',2)+pt(330,340,'くらべてみよう（およその値）',GY,13,'start');REF.forEach(([v,n],i)=>{const yy=352+i*27;o+=`<rect x="330" y="${yy}" width="${f1(Math.max(2,Math.min(250,v/mx*250)))}" height="14" rx="4" fill="#c5d2da"/>`+oT(Math.min(330+v/mx*250+8,470),yy+12,`${n} ${v}W`,'#55697a',13,'start')});
 drw('kpr1',o);ra('kprh',X-60,y-hh-50);$('kpwao').textContent=M.w+' N';$('kptao').textContent=M.cs+' 秒';$('kpgo').textContent=M.mode==='crane'?'止める':'クレーンで持ち上げる';$('kprx').disabled=!M.log.length;
 const l=M.log[0],b=M.log[1];cel('kprc',[['仕事',M.w*Hm+' J'],['かかった時間',l?l.t.toFixed(1)+' 秒':'？'],['仕事率',l?ab_(pw(l.w,l.t))+' W':'？']]);
 put('kprsay','<b>仕事率（W）＝ 仕事（J）÷ かかった時間（秒）</b><br>'+(!l?'荷物を指で上の赤い線まで持ち上げよう。すばやく上げたときと、ゆっくり上げたときで、くらべてみよう。':b&&b.w===l.w&&b.t!==l.t?`同じ仕事（${l.w*Hm}J）でも、時間が<b>短い</b>ほど、仕事率は<b>大きく</b>なります。`:b&&b.w!==l.w?'荷物の重さが2倍になると、仕事も2倍です。同じ時間で持ち上げれば、仕事率も2倍になります。':'荷物をもう一度持ち上げて、時間を変えてくらべてみよう。'))};
const ab_=v=>(Math.abs(Math.round(v)-v)>1e-6?'約':'')+Math.round(v);
animate($('kpr1'),step);
parts.wrate={get:()=>({w:M.w,cs:M.cs,log:M.log.map(l=>({...l}))}),start:d=>{if(d){M.w=d.w;M.cs=d.cs;M.log=d.log}stop();setv('kpwa',M.w,1);setv('kpta',M.cs,1);step(0)}};
}

/* ---- 12. 位置エネルギーと運動エネルギー（木片に当てる） ---- */
{
const M={h:20,m:40,ax:'h',st:'set',x:0,v:0,b:0,H:20,pts:[],key:''},G=520,YB=196,BX=292,xh=h=>200-h*5,yx=x=>x<200?YB-(200-x)*.9:YB,D=(h,m)=>h*m/100,CM=13,CO={20:'#e0a93a',40:'#1f6fd0',60:'#cf2438'},RR={20:10,40:13,60:16};
lay('kmh1',rh('kmhh',70,70));
const redo=()=>{M.st='set';M.b=0;M.v=0};
dragOn('kmh1','kmhh',p=>{redo();M.h=clamp(Math.round((200-p.x)/25)*5,5,30);setv('kmhs',M.h,1)});
inp('kmhs',v=>{M.h=v;redo()});const mb=pick('kmhm',[[20,'20g'],[40,'40g'],[60,'60g']],()=>M.m,k=>{M.m=+k;redo()}),ab_=pick('kmha',[['h','高さ'],['m','質量']],()=>M.ax,k=>{M.ax=k});
$('kmhgo').onclick=()=>{if(M.st==='set'){M.st='run';M.x=xh(M.h);M.v=0}else redo()};$('kmhc').onclick=()=>{M.pts=[];M.key='';redo()};
const step=dt=>{M.H=ease(M.H,M.h,dt,14);const R=RR[M.m],dd=D(M.h,M.m)*CM;
 if(M.st==='run'){for(let i=0;i<4;i++){const h=dt/4;if(M.x<200){M.v+=G*.6*h;M.x+=M.v*h*.74}else if(M.x<BX-R)M.x+=M.v*h;else{const v0=Math.sqrt(2*G*M.h*4.5)*.9;if(!M.v0){M.v0=v0;M.v=v0}M.v-=v0*v0/2/dd*h;if(M.v<=2||M.b>=dd){M.b=dd;M.st='end';M.v=0;const q=[M.h,M.m];if(!M.pts.some(p=>p[0]===q[0]&&p[1]===q[1]))M.pts.push(q);break}M.b=Math.min(dd,M.b+M.v*h);M.x=BX-R+M.b}}}else M.v0=0;
 const k=[M.H.toFixed(2),M.H%1===0,M.m,M.ax,M.st,M.x.toFixed(1),M.b.toFixed(1),M.pts.length].join();if(k===M.key)return;M.key=k;
 const x=M.st==='set'?xh(M.H):M.x,y=yx(x),nx=x<200?.67:0,ny=x<200?-.74:-1;let o=cardM()+`<path d="M30 ${yx(30)}L200 ${YB}H600V${YB+12}H196L20 ${yx(30)+10}Z" fill="#c9b79a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
 o+=ln(xh(M.H),yx(xh(M.H)),246,yx(xh(M.H)),GY,2,'stroke-dasharray="5 5"')+vA(238,YB,238,yx(xh(M.H)),GY,3)+tx(250,(YB+yx(xh(M.H)))/2+6,M.h+'cm',GY,16,'start');
 o+=rc(BX+M.b,YB-38,58,38,'#d9a86c')+pt(BX+M.b+29,YB-13,'木片',INK,14);if(M.b>1)o+=ln(BX,YB+24,BX+M.b,YB+24,RC,4)+ln(BX,YB+16,BX,YB+32,RC,3)+ln(BX+M.b,YB+16,BX+M.b,YB+32,RC,3)+tx(BX+M.b+10,YB+30,(M.b/CM).toFixed(1)+'cm',RC,17,'start');
 o+=`<circle cx="${f1(x+nx*R)}" cy="${f1(y+ny*R)}" r="${R}" fill="${CO[M.m]}" stroke="${INK}" stroke-width="3"/>`;
 // グラフ
 const gx0=90,gy0=424,gw=430,gh=150,hx=M.ax==='h',mx=hx?30:60,X=v=>gx0+v/mx*gw*.94,Y=v=>gy0-v/18*gh*.94;o+=`<rect x="20" y="240" width="580" height="204" rx="12" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+ln(gx0,gy0,gx0+gw,gy0,INK,3)+ln(gx0,gy0,gx0,gy0-gh,INK,3);
 for(let v=6;v<=18;v+=6)o+=ln(gx0,Y(v),gx0+gw,Y(v),'#e3ebef',1.5)+pt(gx0-8,Y(v)+5,v,GY,13,'end');for(let v=mx/3;v<=mx;v+=mx/3)o+=pt(X(v),gy0+16,v,GY,13);o+=pt(gx0+gw+6,gy0-2,hx?'高さ(cm)':'質量(g)',INK,13,'start')+pt(gx0-6,gy0-gh-8,'木片が動いた距離(cm)',INK,13,'start');
 const gr={};for(const[h,m]of M.pts)(gr[hx?m:h]??=[]).push(hx?h:m);Object.entries(gr).forEach(([g,L],i)=>{const c=hx?CO[g]:['#7a48c9','#1f8a4c','#e0782a','#1f6fd0','#cf2438','#6b7a83'][g/5-1],mm=hx?mx:mx,yv=v=>D(hx?v:+g,hx?+g:v);if(L.length>1)o+=ln(gx0,gy0,X(mm),Y(yv(mm)),c,2.5,'opacity=".5"');for(const v of L)o+=`<circle cx="${f1(X(v))}" cy="${f1(Y(yv(v)))}" r="7" fill="${c}" stroke="#fff" stroke-width="2"/>`;o+=pt(540,300+i*19,hx?g+'g':g+'cm',c,14,'start')});
 if(!M.pts.length)o+=tx(310,350,'球を転がすと、結果がここに記録される',GY,15);
 drw('kmh1',o);ra('kmhh',x-35,y-46);mb();ab_();$('kmhgo').textContent=M.st==='set'?'転がす':'もう一度';$('kmhso').textContent=M.h+' cm';$('kmhc').disabled=!M.pts.length;
 put('kmhsay','高い所にある物体がもつエネルギーを<b>位置エネルギー</b>、動いている物体がもつエネルギーを<b>運動エネルギー</b>といいます。球の位置エネルギーが運動エネルギーに変わり、木片に<b>仕事</b>をします。'+(M.pts.length>2?'<br>グラフは原点を通る直線です。位置エネルギーは、<b>高さにも質量にも比例</b>します。':'<br>高さや質量を変えて、何回か転がしてみよう。'))};
animate($('kmh1'),step);
parts.enehit={get:()=>({h:M.h,m:M.m,ax:M.ax}),start:d=>{if(d){M.h=d.h;M.m=d.m;M.ax=d.ax}M.pts=[];redo();M.H=M.h;M.key='';setv('kmhs',M.h,1);step(0)}};
}

/* ---- 13. 力学的エネルギーの保存 ---- */
{
const M={md:'pen',a0:-45,x0:70,nail:false,loss:false,run:false,held:false,s:-45*RAD,v:0,x:70,E:0,E0:0,key:''},GP=640,GC=230,PX=205,PY=70,L=230,L2=115,NY=PY+L-L2,HM=L*(1-cosD(55));
// ジェットコースターの線路（xから高さ）
const TR=[[20,330],[60,306],[150,96],[215,22],[285,96],[345,176],[405,110],[465,24],[515,60],[572,250],[600,352]],yb=372,G=()=>pen()?GP:GC;
// 線路にそった長さ（車両をつなげて走らせるため）
const AL=[0];
const hx=x=>{let i=0;while(i<TR.length-2&&x>TR[i+1][0])i++;const[a,b]=TR[i],[c,d]=TR[i+1],sl=j=>j<=0||j>=TR.length-1?0:(TR[j+1][1]-TR[j-1][1])/(TR[j+1][0]-TR[j-1][0]),h=c-a,t=clamp((x-a)/h,0,1),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b+(t3-2*t2+t)*h*sl(i)+(-2*t3+3*t2)*d+(t3-t2)*h*sl(i+1)};
for(let i=1;i<=600;i++)AL.push(AL[i-1]+Math.hypot(1,hx(i)-hx(i-1)));const alo=(x,d)=>{const s0=AL[Math.floor(x)]+(x%1)*(AL[Math.ceil(x)]-AL[Math.floor(x)])+d;let i=1;while(i<600&&AL[i]<s0)i++;return i-1+(s0-AL[i-1])/(AL[i]-AL[i-1])};
const pen=()=>M.md==='pen',HT=()=>pen()?(M.s>0&&M.nail?L2*(1-Math.cos(M.s)):L*(1-Math.cos(M.s))):hx(M.x),top=()=>pen()?HM:306;
const pos=()=>{if(!pen())return[M.x,yb-hx(M.x)-18];return M.s>0&&M.nail?[PX+Math.sin(M.s)*L2,NY+Math.cos(M.s)*L2]:[PX+Math.sin(M.s)*L,PY+Math.cos(M.s)*L]};
const back=()=>{M.run=false;M.done=false;M.v=0;M.s=M.a0*RAD;M.x=M.x0;M.E0=M.E=G()*HT();M.key=''};
lay('kec1',rh('kech',90,90));
dragOn('kec1','kech',p=>{M.v=0;M.run=M.done=false;if(pen()){M.a0=clamp(Math.atan2(p.x-PX,Math.max(10,p.y-PY))/RAD,-55,M.nail?-5:55);M.s=M.a0*RAD}else{M.x0=M.x=clamp(p.x,62,190)}M.E0=M.E=G()*HT()},()=>{M.held=true},()=>{M.held=false;if(M.E0>G()*2)M.run=true});
const db=pick('kecm',[['pen','ふりこ'],['car','ジェットコースター']],()=>M.md,k=>{M.md=k;back()}),lb=pick('kecl',[['0','ない'],['1','ある']],()=>+M.loss,k=>{M.loss=k==='1';M.key=''});
$('kecgo').onclick=()=>{if(M.run)M.run=false;else{if(M.done||Math.abs(M.v)<1&&HT()<1)back();M.run=true}M.key=''};$('kecre').onclick=back;$('kecn').onclick=()=>{M.nail=!M.nail;if(M.a0>0)M.a0=-M.a0;back()};
// 進む向きの加速度（C：空気の抵抗などで、速さに比例してブレーキがかかる）
const C=.2,slope=()=>(hx(M.x+.5)-hx(M.x-.5)),acc=()=>{const q=slope();return-G()*(pen()?Math.sin(M.s):q/Math.hypot(1,q))-(M.loss?C*M.v:0)};
const step=dt=>{if(M.run&&!M.held){const n=12,h=dt/n;for(let i=0;i<n&&M.run;i++){
  M.v+=acc()*h/2;if(pen())M.s+=M.v/(M.s>0&&M.nail?L2:L)*h;else M.x+=M.v/Math.hypot(1,slope())*h;M.v+=acc()*h/2;
  if(!pen()){if(M.x>592){M.x=592;M.v=-Math.abs(M.v)}if(M.x<30){M.x=30;M.v=Math.abs(M.v)}}
  if(M.loss)M.E=Math.min(M.E,G()*HT()+M.v*M.v/2);else{const ke=M.E-G()*HT();if(ke>30)M.v=Math.sign(M.v||1)*Math.sqrt(2*ke)}
  // ほとんど止まったら、いちばん低い所で静かに止める
  if(M.loss&&Math.abs(M.v)<5&&(pen()?HT()<.03:Math.abs(slope())<.012)){M.run=false;M.done=true;M.v=0;if(pen())M.s=0;M.E=G()*HT()}}}
 const h=HT(),pe=G()*h,ke=M.run||Math.abs(M.v)>1?Math.max(0,M.E-pe):0,ht=M.E0-pe-ke>M.E0*.002?M.E0-pe-ke:0,k=[M.md,M.s.toFixed(4),M.x.toFixed(2),M.nail,M.loss,M.run,M.E.toFixed(0),M.E0.toFixed(0)].join();if(k===M.key)return;M.key=k;
 const[x,y]=pos();let o=cardM();
 if(pen()){const y0=PY+L-L*(1-cosD(M.a0));o+=ln(30,y0,390,y0,GY,2,'stroke-dasharray="6 6"')+pt(388,y0-8,'はなした高さ',GY,13,'end')+rc(110,40,190,14,'#c9b79a')+ln(30,PY+L+16,390,PY+L+16,'#d3e0e6',3);
  o+=M.nail&&M.s>0?ln(PX,54,PX,NY,INK,3)+ln(PX,NY,x,y,INK,3):ln(PX,54,x,y,INK,3);if(M.nail)o+=`<circle cx="${PX}" cy="${NY}" r="7" fill="${RC}" stroke="${INK}" stroke-width="2.5"/>`+pt(PX+14,NY-8,'くぎ',RC,14,'start')}
 else{let d='';for(let q=24;q<=598;q+=4)d+=`${d?'L':'M'}${q} ${f1(yb-hx(q))}`;for(let q=40;q<=590;q+=38)o+=ln(q,yb-hx(q)+4,q,404,'#c3cfd6',4);
  o+=ln(16,404,604,404,'#a9c178',6)+`<path d="${d}" fill="none" stroke="#8a96a1" stroke-width="11" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-dasharray="3 7"/>`+ln(30,yb-hx(M.x0),596,yb-hx(M.x0),GY,2,'stroke-dasharray="6 6"')+tx(330,yb-hx(M.x0)-10,'はなした高さ',GY,13);
  // 3両の車両。線路の向きにかたむく
  for(const[k,c]of[[-1,'#1f6fd0'],[0,'#d7263d'],[1,'#ff9a3d']]){const q=clamp(alo(clamp(M.x,24,598),k*33),4,599),sl=(hx(Math.min(600,q+2))-hx(q-2))/4;o+=`<g transform="translate(${f1(q)} ${f1(yb-hx(q)-5)}) rotate(${f1(-Math.atan(sl)/RAD)})"><path d="M-15 -8H15V-19Q15 -23 11 -23H8L5 -15H-15Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-4" cy="-23" r="6" fill="#ffe0c2" stroke="${INK}" stroke-width="2.2"/><circle cx="-9" cy="-5" r="4.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="9" cy="-5" r="4.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/></g>`}}
 if(pen())o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="18" fill="#ffd21f" stroke="${INK}" stroke-width="3.5"/>`;
 // エネルギーの棒
 const HC='#9b78c2',E=G()*top(),bar=(bx,by,bh,bw)=>{const hp=pe/E*bh,hk=ke/E*bh,hh=ht/E*bh;const H=M.E0/E*bh;let g='',yy=by+bh;for(const[v,c]of[[hh,HC],[hp,BL],[hk,OR]]){yy-=v;if(v>.3)g+=`<rect x="${bx}" y="${f1(yy)}" width="${bw}" height="${f1(v)}" fill="${c}"/>`}return g+rc(bx,by+bh-H,bw,H,'none',INK,2.5)};
 if(pen()){o+=bar(440,60,270,64);const L=(y,c,t,v)=>`<rect x="520" y="${y}" width="18" height="18" rx="4" fill="${c}"/>`+pt(520,y+38,t,INK,13,'start')+pt(520,y+58,v,c,17,'start');const pc=v=>M.E0>1?Math.round(v/M.E0*100)+'%':'0%';o+=L(70,OR,'運動エネルギー',pc(ke))+L(160,BL,'位置エネルギー',pc(pe))+(M.loss||ht?L(250,HC,'熱など',pc(ht)):'')+tx(205,388,M.loss?'':'2つの和は、いつも同じ',INK,17)}
 else{const w=520/E,yy=414;let bx=50;for(const[v,c,t]of[[pe,BL,'位置'],[ke,OR,'運動'],[ht,HC,'熱など']]){const q=v*w;if(q>.5)o+=`<rect x="${f1(bx)}" y="${yy}" width="${f1(q)}" height="24" fill="${c}"/>`+(q>44?pt(bx+q/2,yy+18,t,'#fff',14):'');bx+=q}o+=rc(50,yy,M.E0*w,24,'none',INK,2.5)}
 drw('kec1',o);ra('kech',x-45,y-45);db();lb();$('kecn').hidden=!pen();press($('kecn'),M.nail);$('kecn').textContent=M.nail?'くぎをぬく':'とちゅうに、くぎを打つ';$('kecgo').textContent=M.run?'止める':'はなす';
 put('kecsay',M.loss?'摩擦や空気の抵抗があると、力学的エネルギーの一部が<b>熱や音</b>などに変わるので、だんだん低い所までしか上がれなくなります。それでも、熱などもふくめた<b>エネルギー全体の量は変わりません</b>（エネルギーの保存）。':'低い所ほど速くなり、<b>位置エネルギーが運動エネルギー</b>に変わります。上がるときは、その逆です。2つの和を<b>力学的エネルギー</b>といい、摩擦などがなければ<b>一定</b>です（力学的エネルギーの保存）。'+(pen()?(M.nail?'<br>くぎで糸の長さが変わっても、<b>同じ高さ</b>まで上がります。':''):'<br>まん中の車両は、はなした高さと同じ高さまで上がって、もどってきます。はなした高さより高い山は、こえられません。'))};
animate($('kec1'),step);
parts.enecons={get:()=>({md:M.md,ang:M.a0,sx:M.x0,nail:M.nail,loss:M.loss}),start:d=>{if(d)Object.assign(M,{md:d.md,a0:d.ang,x0:d.sx,nail:d.nail,loss:d.loss});M.held=false;back();step(0)}};
}

/* ---- 14. エネルギーの変換と効率 ---- */
{
const C={電気:'#e0a800',光:'#f2a01e',熱:'#cf2438',運動:'#e0782a',化学:'#1f8a4c',音:'#7a48c9'};
const DV={bulb:['白熱電球','電気',[['光',10,1],['熱',90]]],led:['LED電球','電気',[['光',30,1],['熱',70]]],motor:['モーター','電気',[['運動',80,1],['熱',17],['音',3]]],gen:['手回し発電機','運動',[['電気',70,1],['熱',27],['音',3]]],sun:['光電池','光',[['電気',20,1],['熱',80]]],gas:['ガスコンロ','化学',[['熱',93,1],['光',7]]]};
const IC={bulb:`<circle r="34" cy="-8" fill="#fff6c9" stroke="${INK}" stroke-width="4"/><path d="M-12 6L-6 -14L0 4L6 -14L12 6" fill="none" stroke="${OR}" stroke-width="3"/><rect x="-14" y="24" width="28" height="22" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="3"/>`,led:`<path d="M-30 4A30 30 0 1 1 30 4Z" fill="#fffbe6" stroke="${INK}" stroke-width="4"/><path d="M-30 4L-16 28H16L30 4Z" fill="#e3ebef" stroke="${INK}" stroke-width="4"/><rect x="-13" y="28" width="26" height="18" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="3"/>`,motor:`<rect x="-36" y="-24" width="60" height="48" rx="8" fill="#9aa7b0" stroke="${INK}" stroke-width="4"/><path d="M24 0H42" stroke="${INK}" stroke-width="7"/><path d="M42 -30V30" stroke="${BL}" stroke-width="9" stroke-linecap="round"/>`,gen:`<rect x="-24" y="-30" width="48" height="60" rx="8" fill="#bcd9f0" stroke="${INK}" stroke-width="4"/><path d="M0 0L34 -18V-34" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle r="7" fill="${INK}"/>`,sun:`<path d="M-30 -26H42L30 28H-42Z" fill="#2a4f8f" stroke="${INK}" stroke-width="4"/><path d="M-6 -26L-18 28M18 -26L6 28M-36 1H36" stroke="#9cc3ee" stroke-width="2.5"/>`,gas:`<rect x="-40" y="14" width="80" height="24" rx="6" fill="#9aa7b0" stroke="${INK}" stroke-width="4"/>${[-22,0,22].map(x=>`<path d="M${x-9} 12Q${x-9} -4 ${x} -24Q${x+9} -4 ${x+9} 12Z" fill="#5aa9e6" stroke="#2f7fc4" stroke-width="2"/>`).join('')}`};
const M={k:'bulb',on:false,T:0,g:0,key:''},kb=pick('ketk',Object.entries(DV).map(([k,v])=>[k,v[0]]),()=>M.k,k=>{M.k=k});$('ketgo').onclick=()=>{M.on=!M.on};
const step=dt=>{M.T+=dt;M.g=ease(M.g,M.on?1:0,dt,4);const k=[M.k,M.on,M.g.toFixed(3),M.g%1===0,M.g>.01&&!calm?Math.floor(M.T*40):0].join();if(k===M.key)return;M.key=k;
 const[nm,inn,out]=DV[M.k],H=170,cy=226;let o=cardM()+`<path d="M20 ${cy-H/2}H232V${cy+H/2}H20Z" fill="${C[inn]}" opacity="${(.22+.63*M.g).toFixed(2)}"/>`,acc=cy-H/2,oy=cy-H/2-26*(out.length-1);
 out.forEach(([n,p,ok],i)=>{const h=H*p/100,y1=acc,y2=oy,c=C[n];o+=`<path d="M348 ${f1(y1)}C420 ${f1(y1)} 420 ${f1(y2)} 490 ${f1(y2)}H498V${f1(y2+h)}H490C420 ${f1(y2+h)} 420 ${f1(y1+h)} 348 ${f1(y1+h)}Z" fill="${c}" opacity="${(.22+.63*M.g).toFixed(2)}"/>`;
  if(M.g>.05&&!calm)for(let j=0;j<Math.max(1,Math.round(p/12));j++){const u=(M.T*.5+j*.37)%1,yy=((j*.618+.3)%1);const x=348+u*150,t=clamp((x-348)/142,0,1),e=t*t*(3-2*t);o+=`<circle cx="${f1(x)}" cy="${f1(lerp(y1,y2,e)+h*yy)}" r="4" fill="#fff" opacity="${(M.g*.9).toFixed(2)}"/>`}
  o+=pt(508,y2+h/2+(h<24?5:0),`${n}`,INK,17,'start')+pt(h<24?546:508,y2+h/2+(h<24?5:22),p+'%',c,17,'start');acc+=h;oy+=h+52*(1)});
 if(M.g>.05&&!calm)for(let j=0;j<9;j++){const u=(M.T*.5+j*.31)%1;o+=`<circle cx="${f1(20+u*212)}" cy="${f1(cy-H/2+H*((j*.618+.2)%1))}" r="4" fill="#fff" opacity="${(M.g*.9).toFixed(2)}"/>`}
 o+=`<rect x="228" y="${cy-H/2-14}" width="124" height="${H+28}" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/><g transform="translate(290 ${cy})">${IC[M.k]}</g>`+tx(290,cy-H/2-26,nm,INK,19)+tx(110,cy+6,`${inn}エネルギー`,INK,18)+pt(110,cy+32,'100%',INK,17);
 $('ket1').innerHTML=o;kb();$('ketgo').textContent=M.on?'止める':'使ってみる';const ok=out.find(q=>q[2]);
 cel('ketc',[['目的のエネルギー',ok[0]],['変換効率（およその例）',ok[1]+' %']]);
 put('ketsay',`${nm}は、<b>${inn}エネルギー</b>を<b>${ok[0]}エネルギー</b>に変える道具です。残りは、おもに<b>${out.find(q=>!q[2])[0]}</b>になってしまいます。もとのエネルギーのうち、目的のエネルギーに変えられた割合を<b>変換効率</b>といいます。${M.k==='bulb'||M.k==='led'?'白熱電球よりLED電球のほうが、効率がよいことをくらべてみよう。':''}<br>形は変わっても、エネルギーの<b>合計はいつも100%</b>です（<b>エネルギーの保存</b>）。`)};
animate($('ket1'),step);
parts.enetrans={get:()=>({dv:M.k}),start:d=>{if(d)M.k=d.dv;M.on=false;M.g=0;M.key='';step(0)}};
}

/* ---- 15. 熱の伝わり方 ---- */
{
const MT={cu:['銅',1,'#d98a52'],fe:['鉄',.24,'#8d979e'],gl:['ガラス',.015,'#cdeaf3']},NB=40,WX=[8,17,26,35],M={md:'con',mt:'cu',on:false,T:0,t:new Array(NB).fill(0),w:0,q:[0,0,0,0],P:[0,0],key:''};
const hot=v=>v<.5?cMix('#5b9bd8','#f2c14e',v*2):cMix('#f2c14e','#d1331f',v*2-1);
const cool=()=>{M.t.fill(0);M.q.fill(0);M.w=0;M.P=[0,0];M.key=''},db=pick('khtm',[['con','伝導'],['cnv','対流'],['rad','放射']],()=>M.md,k=>{M.md=k;M.on=false;cool()}),mb=pick('khtk',Object.entries(MT).map(([k,v])=>[k,v[0]]),()=>M.mt,k=>{M.mt=k;cool()});
$('khtgo').onclick=()=>{M.on=!M.on};$('khtre').onclick=()=>{M.on=false;cool()};
// ろう1つ分（q：とけ始めてからの秒数）。しずくが3つ、のびて、落ちて、下にたまる
const wax=(X,q)=>{const sf=clamp(q/.5,0,1),lf=1-clamp((q-.4)/2,0,1),w=9+sf*3-(1-lf)*3,h=4+20*lf,col=cMix('#fff3c4','#f6d877',sf),st=`fill="${col}" stroke="${INK}" stroke-width="2"`;let o='',pool=0,tip=0;
 for(const t0 of[.7,1.4,2.1]){const u=clamp((q-t0+.5)/.5,0,1),f=q-t0;if(u>0&&f<0)tip=u;if(f>=0){const y=204+h+20+450*f*f;if(y<392)o+=`<path d="M${f1(X)} ${f1(y-13)}Q${f1(X+6)} ${f1(y-3)} ${f1(X+6)} ${f1(y+1)}A6 6 0 0 1 ${f1(X-6)} ${f1(y+1)}Q${f1(X-6)} ${f1(y-3)} ${f1(X)} ${f1(y-13)}Z" ${st}/>`;else pool+=clamp((f-.62)/.35,0,1)}}
 const e=204+h+tip*18,n=lerp(w*.8,5,tip),g=f1(204+h*.75),L=f1(X-w),R=f1(X+w);
 if(pool>0){const k=Math.sqrt(pool/3);o+=`<ellipse cx="${f1(X)}" cy="396" rx="${f1(24*k)}" ry="${f1(3+3*k)}" ${st}/>`}
 return o+`<path d="M${L} 204C${L} ${g} ${f1(X-n)} ${f1(e)} ${f1(X)} ${f1(e)}C${f1(X+n)} ${f1(e)} ${R} ${g} ${R} 204Z" ${st}/>`};
const fire=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0Q-24 -26 0 -62Q24 -26 20 0Z" fill="#ff9a3d"/><path d="M-10 0Q-12 -16 0 -36Q12 -16 10 0Z" fill="#ffe27a"/></g>`;
const step=dt=>{if(M.on)M.T+=dt;const kk=MT[M.mt][1];
 if(M.md==='con'){const n=6,h=dt/n;for(let j=0;j<n;j++){const a=M.t,b=a.slice();for(let i=0;i<NB;i++){const l=i?b[i-1]:b[i],r=i<NB-1?b[i+1]:b[i];a[i]=b[i]+kk*150*h*(l+r-2*b[i])-b[i]*.012*h}if(M.on)for(let i=0;i<4;i++)a[i]+=(1-a[i])*Math.min(1,3*h)}
  WX.forEach((i,j)=>{if(M.t[i]>.28||M.q[j])M.q[j]=calm?9:Math.min(9,M.q[j]+dt)})}
 if(M.md==='cnv')M.w=clamp(M.w+(M.on?dt*.07:-dt*.03),0,1);
 if(M.md==='rad')[0,1].forEach(i=>{M.P[i]+=((M.on?(i?.34:.92):0)-M.P[i])*Math.min(1,dt*.45)});
 const k=[M.md,M.mt,M.on,M.on&&!calm?Math.floor(M.T*40):0,M.t.reduce((a,b)=>a+b,0).toFixed(2),M.w.toFixed(3),M.w%1===0,M.q.map(v=>Math.min(v,4).toFixed(3)),M.P.map(v=>v.toFixed(3))].join();if(k===M.key)return;M.key=k;let o=cardM();
 if(M.md==='con'){const x0=90,w=480/NB,y=150,H=54;o+=ln(60,402,590,402,'#c3d0d7',4)+ln(560,206,560,400,'#7d8b94',10)+ln(530,402,592,402,'#7d8b94',10);for(let i=0;i<NB;i++)o+=`<rect x="${f1(x0+i*w)}" y="${y}" width="${w+.6}" height="${H}" fill="${cMix(MT[M.mt][2],'#e2361c',clamp(M.t[i],0,1)*.9)}"/>`;o+=rc(x0,y,480,H,'none');
  for(let i=0;i<20;i++)for(let j=0;j<2;j++){const v=M.t[i*2],a=calm?0:v*6,X=x0+12+i*24+Math.sin(M.T*31+i*2.1+j)*a,Y=y+16+j*22+Math.cos(M.T*27+i*1.3+j*2)*a;o+=`<circle cx="${f1(X)}" cy="${f1(Y)}" r="6.5" fill="#fff" opacity=".85" stroke="${INK}" stroke-width="1.5"/>`}
  WX.forEach((i,j)=>{o+=wax(x0+i*w+6,M.q[j])});
  if(M.on)o+=fire(112,276);o+=rc(88,282,48,118,'#9aa7b0')+tx(330,126,`${MT[M.mt][0]}の棒（白い○は粒）`,INK,16)+(M.q[0]?'':pt(354,226,'ろう',GY,14))+tx(330,48,M.on||M.t[5]>.1?`とけたろう ${M.q.filter(v=>v).length}個`:'熱すると、ろうはどの順に落ちる？',GY,18)}
 if(M.md==='cnv'){const bx=170,by=90,bw=280,bh=250;o+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${hot(M.w*.75)}" opacity=".32"/>`;
  for(let i=0;i<44;i++){const s=i%2?1:-1,rr=.3+.65*((i*.618)%1),ph=(calm?0:M.T*(1.1))*1+i*1.37,a=ph*1,cx=310+s*70,x=cx-s*Math.cos(a)*62*rr,y=215-Math.sin(a)*112*rr,cen=1-Math.abs(x-310)/140,v=clamp(M.w*.6+(M.on?cen*.55*(.4+(y-by)/bh*.6):0),0,1);o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="${hot(v)}" stroke="#fff" stroke-width="1.5"/>`}
  if(M.on)o+=arrow(310,300,310,140,RC,8)+arrow(200,140,200,300,BL,8)+arrow(420,140,420,300,BL,8)+tx(310,122,'あたたまって上へ',RC,15)+tx(236,326,'冷たい水が下へ',BL,15);
  o+=`<path d="M${bx} 66V${by+bh}H${bx+bw}V66" fill="none" stroke="#7d93a0" stroke-width="6"/>`+ln(140,346,480,346,'#7d8b94',7)+(M.on?fire(310,410,.95):'')+rc(290,412,40,30,'#9aa7b0')+ln(150,346,130,440,'#7d8b94',7)+ln(470,346,490,440,'#7d8b94',7)}
 if(M.md==='rad'){const sx=104,sy=225;o+=rc(66,120,60,214,'#e3ebef')+[0,1,2,3].map(i=>ln(76,150+i*50,116,150+i*50,M.on?'#ff5a2e':'#9aa7b0',9)).join('')+tx(96,366,'ヒーター',INK,15);
  if(M.on)for(let j=0;j<4;j++)for(let i=0;i<3;i++){const u=((calm?.4:M.T*.45)+i/3+j*.13)%1,X=140+u*280,Y=lerp(150+j*50,132+j*62,u);o+=`<path d="M${f1(X-26)} ${f1(Y)}q6.5 -11 13 0t13 0t13 0" fill="none" stroke="#ff7a3d" stroke-width="3.5" opacity="${f1(Math.min(1,(1-u)*3))}"/>`}
  [['黒い板','#2b3338',112,0],['白い板','#fff',250,1]].forEach(([n,c,y,i])=>{const v=M.P[i],T=Math.round(20+v*40);o+=rc(436,y,22,104,c)+`<rect x="486" y="${y+4}" width="16" height="78" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="490" y="${f1(y+78-v*66)}" width="8" height="${f1(v*66+8)}" fill="${RC}"/><circle cx="494" cy="${y+90}" r="12" fill="${RC}" stroke="${INK}" stroke-width="2.5"/>`+tx(512,y+38,n,INK,15,'start')+tx(512,y+64,T+'℃',RC,19,'start')});o+=tx(290,76,'間に何もなくても、熱が伝わる',GY,16)}
 $('kht1').innerHTML=o;db();mb();$('khtA').hidden=M.md!=='con';$('khtgo').textContent=M.on?'火を消す':'熱する';if(M.md==='rad')$('khtgo').textContent=M.on?'ヒーターを切る':'ヒーターをつける';
 put('khtsay',{con:'<b>伝導（熱伝導）</b>：物体の中を、温度の高いほうから低いほうへ、熱が伝わります。粒の激しい動きが、となりへ順に伝わっていきます。金属は伝わりやすく、ガラスは伝わりにくい物質です。',cnv:'<b>対流</b>：あたためられた水や空気が<b>上へ</b>動き、冷たい水や空気が下りてきて、ぐるぐる回りながら全体に熱が伝わります。液体や気体で起こります。',rad:'<b>放射（熱放射）</b>：高温の物体が出す<b>赤外線</b>などの光が当たって、はなれた物体に熱が伝わります。太陽の熱が、何もない宇宙を通って地球に届くのも放射です。黒い物は光を吸収しやすいので、早くあたたまります。'}[M.md])};
animate($('kht1'),step);
parts.heatway={get:()=>({md:M.md,mt:M.mt}),start:d=>{if(d){M.md=d.md;M.mt=d.mt}M.on=false;cool();step(0)}};
}
}
