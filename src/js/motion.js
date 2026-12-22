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
const S=24,X=310,Y=350,M={a:4,c:3,same:false,key:''},g=glide();
$('ja1').innerHTML='<g id="jag"></g>'+hitC('jah1')+hitC('jah2');
const step=dt=>{const gk=g.step({a:M.a,c:M.c,e:M.same?1:-1},dt),{a,c,e}=g.V,t=(e+1)/2,ya=lerp(Y-42,Y-62,t),yb=lerp(Y-42,Y-24,t),xa=X+45,xb=X+e*45,ta=xa+a*S,tb=xb+e*c*S,sd=e>0?1:-1;setC('jah1',ta,ya-10*t);setC('jah2',tb,yb+10*t);
 const k=[gk,M.a,M.c,M.same].join();if(k===M.key)return;M.key=k;const R=M.same?M.a+M.c:M.a-M.c,r=a+e*c;
 let o=cardM()+`<path d="M20 ${Y+3}H600" stroke="#8a9aa3" stroke-width="6"/>`;const B=vA(xb,yb,tb,yb,F2C,10)+(c>.1?`<circle cx="${xb}" cy="${yb}" r="6" fill="${INK}"/>`+oT(tb+sd*12,yb+7,`B ${M.c}N`,F2C,20,sd>0?'start':'end'):'');
 o+=(Math.abs(e)<.98?B:'')+`<rect x="${X-45}" y="${Y-84}" width="90" height="84" rx="9" fill="#f3d9a8" stroke="${INK}" stroke-width="3.5"/>`+dkT(X,Y-34,'箱',24);
 o+=vA(xa,ya,ta,ya,F1C,10)+(a>.1?`<circle cx="${xa}" cy="${ya}" r="6" fill="${INK}"/>`+oT(ta+12,ya+7,`A ${M.a}N`,F1C,20,'start'):'')+(Math.abs(e)<.98?'':B);
 const z=Math.abs(r)<.08;o+=(z?'':vA(X,236,X+r*S,236,FRC,15))+`<circle cx="${X}" cy="236" r="${z?11:7}" fill="${z?FRC:INK}"/>`+oT(X+r*S/2,206,`合力 ${Math.abs(R)}N`,FRC,28);
 o+=dkT(X,90,!M.a&&!M.c?'力がはたらいていない':R?`箱は${R>0?'右':'左'}へ動き出す`:'つり合っていて、動かない',24,'middle','font-weight:900');$('jag').innerHTML=o;
 $('jaao').textContent=M.a+' N';$('jabo').textContent=M.c+' N';press($('jas0'),M.same);press($('jas1'),!M.same);
 $('jaeqn').innerHTML=M.same?`${M.a} ＋ ${M.c} ＝ <b>${R}N</b>`:`${Math.max(M.a,M.c)} − ${Math.min(M.a,M.c)} ＝ <b>${Math.abs(R)}N</b>`;
 put('jasay',M.same?'<b>同じ向き</b>の2つの力は、<b>たし算</b>。':R||!M.a?'<b>反対向き</b>の2つの力は、<b>ひき算</b>。合力は、大きいほうの力の向きになります。':'大きさが同じで、向きが反対なら、合力は0。2つの力は<b>つり合って</b>います。')};
inp('jaa',v=>M.a=v,g.live('a'));inp('jab',v=>M.c=v,g.live('c'));$('jas0').onclick=()=>M.same=true;$('jas1').onclick=()=>M.same=false;
const dr=(h,k,id,f)=>dragOn('ja1',h,p=>{const v=clamp(f(p),0,6);g.hold(k,v);M[k]=Math.round(v);setv(id,v,1)},null,()=>{g.free(k);setv(id,M[k],1)});
dr('jah1','a','jaa',p=>(p.x-X-45)/S);dr('jah2','c','jab',p=>((p.x-X)*(M.same?1:-1)-45)/S);
animate($('ja1'),step);
parts.fline={get:()=>({fa:M.a,fb:M.c,same:M.same}),start:d=>{if(d){M.a=d.fa;M.c=d.fb;M.same=d.same}g.clear();M.key='';setv('jaa',M.a,1);setv('jab',M.c,1);step(0)}};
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
const S=28,OX=208,OY=320,LR=216,M={F:[6,6],p:0,q:90,n:3,key:''},g=glide();
$('jc1').innerHTML='<g id="jcg"></g>'+hitC('jch2',32)+hitC('jch3',32)+hitC('jch1');
const cut=(F,p,q)=>{const c1=cosD(p),s1=sinD(p),c2=cosD(q),s2=sinD(q),D=c1*s2-s1*c2;return[(F[0]*s2-F[1]*c2)/D,(c1*F[1]-s1*F[0])/D]},mid=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const step=dt=>{const gk=g.step({fx:M.F[0],fy:M.F[1],p:M.p,q:M.q,n:M.n},dt),k=[gk,M.F,M.p,M.q,M.n].join();if(k===M.key)return;M.key=k;
 const{fx,fy,p,q}=g.V,c1=cosD(p),s1=sinD(p),c2=cosD(q),s2=sinD(q),[a,b]=cut([fx,fy],p,q),pt=(x,y)=>[OX+x*S,OY-y*S],O=[OX,OY],f=pt(fx,fy),A=pt(a*c1,a*s1),B=pt(b*c2,b*s2),n=M.n,p1=clamp(g.V.n,0,1),p2=clamp(g.V.n-1,0,1),p3=clamp(g.V.n-2,0,1),[ra,rb]=cut(M.F,M.p,M.q),ok=ra>-.001&&rb>-.001;
 let o=cardW()+gridG(S,OX,OY);const ln=(d,c)=>{const x=cosD(d),y=sinD(d);return`<path d="M${OX-90*x} ${OY+90*y}L${OX+LR*x*1.12} ${OY-LR*y*1.12}" stroke="${c}" stroke-width="3" opacity=".45"/><circle cx="${OX+LR*x}" cy="${OY-LR*y}" r="11" fill="#fff" stroke="${c}" stroke-width="5"/>`};o+=ln(p,F1C)+ln(q,F2C);
 if(p1>0)o+=dsh(...f,...mid(f,A,p1),F2C,3);if(p2>0)o+=dsh(...f,...mid(f,B,p2),F1C,3);o+=vA(OX,OY,...f,FRC,11);if(p3>0)o+=vA(OX,OY,...mid(O,A,p3),F1C,9)+vA(OX,OY,...mid(O,B,p3),F2C,9);o+=`<circle cx="${OX}" cy="${OY}" r="7" fill="${INK}"/>`+oT(clamp(f[0]+34,56,560),clamp(f[1]-16,32,432),'もとの力',FRC,20)+(p3>.9?oT(clamp((OX+A[0])/2+16*s1,50,570),clamp((OY+A[1])/2+30*Math.abs(c1),36,432),'分力1',F1C,19)+oT(clamp((OX+B[0])/2-44*Math.abs(s2),50,570),clamp((OY+B[1])/2-8,36,432),'分力2',F2C,19):'');$('jcg').innerHTML=o;
 setC('jch1',...f);setC('jch2',OX+LR*c1,OY-LR*s1);setC('jch3',OX+LR*c2,OY-LR*s2);
 $('jcn').textContent=['① 緑の線に平行な線を引く','② 青の線に平行な線を引く','③ 分力の矢印をかく','作図を最初から見る'][n];press($('jcr0'),M.p===0&&M.q===90);press($('jcr1'),M.p===30&&M.q===120);
 cells('jccell',[['もとの力',abn(Math.hypot(...M.F))+'N'],['青の分力',n>2?abn(Math.abs(ra))+'N':'？'],['緑の分力',n>2?abn(Math.abs(rb))+'N':'？']]);
 put('jcsay',n<3?'もとの力を<b>対角線</b>とする、平行四辺形をかきます。':ok?'1つの力は、<b>2つの向きの力（分力）</b>に分けられます。分ける向きを変えると、分力の大きさも変わります。':'もとの力が2本の線の間にないので、片方の分力は<b>線の反対向き</b>になります。')};
dragOn('jc1','jch1',p=>{const a=clamp((p.x-OX)/S,-5,9),b=clamp((OY-p.y)/S,-3,9),v=[Math.round(a)||0,Math.round(b)||0];g.hold('fx',a);g.hold('fy',b);if(v[0]||v[1])M.F=v},null,()=>g.free('fx','fy'));
const dir=p=>Math.atan2(OY-p.y,p.x-OX)/RAD,r5=v=>Math.round(v/5)*5;dragOn('jc1','jch2',p=>{const v=clamp(dir(p),-25,M.q-20);g.hold('p',v);M.p=r5(v)},null,()=>g.free('p'));dragOn('jc1','jch3',p=>{const d=dir(p),v=clamp(d<-90?d+360:d,M.p+20,150);g.hold('q',v);M.q=r5(v)},null,()=>g.free('q'));
$('jcn').onclick=()=>{M.n=(M.n+1)%4;if(!M.n)g.V.n=0};[[0,90],[30,120]].forEach(([p,q],i)=>$('jcr'+i).onclick=()=>{M.p=p;M.q=q});
animate($('jc1'),step);
parts.fsplit={get:()=>({F:[...M.F],d1:M.p,d2:M.q,num:M.n}),start:d=>{if(d){M.F=d.F;M.p=d.d1;M.q=d.d2;M.n=d.num}g.clear();M.key='';step(0)}};
}

/* ---- 4. 斜面の上の物体にはたらく力 ---- */
{
const M={q:30,sq:30,W:10,sw:10,rq:null,rw:null,u:.45,su:.45,nf:false,key:''},BY=334,K=11,XB=q=>510-Math.max(0,q-30)*2.6,LN=q=>Math.min(440,295/Math.max(sinD(q),.01));
$('jd1').innerHTML='<g id="jdg"></g>'+hitC('jdh2',46)+hitC('jdh1',34);
const step=dt=>{M.sq=ease(M.sq,M.rq??M.q,dt,M.rq===null?12:32);M.su=ease(M.su,M.u,dt,28);M.sw=ease(M.sw,M.rw??M.W,dt,M.rw===null?12:32);const k=[M.sw.toFixed(2),M.sq.toFixed(2),M.su.toFixed(3),M.W,M.nf,M.q].join();if(k===M.key)return;M.key=k;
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
const step=dt=>{const te=TE(M.q);if(M.play){M.sec+=dt*SLOW;if(M.sec>=te){M.sec=te;M.play=false}}M.sq=ease(M.sq??M.q,M.q,dt,12);const k=[M.q,M.sq.toFixed(2),M.sec.toFixed(4),M.play,M.hz,M.old&&M.old.q].join();if(k===M.key)return;M.key=k;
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
const step=dt=>{const te=end();if(M.play){M.sec+=dt*SLOW;if(M.sec>=te){M.sec=te;M.play=false}}M.sq=ease(M.sq??M.q,M.q,dt,12);const k=[M.q,M.sq.toFixed(2),M.fr,M.sec.toFixed(4),M.play].join();if(k===M.key)return;M.key=k;const q=M.sq,c=cosD(q),s=sinD(q),[x,v]=at(M.sec),on=x<L1-1e-9,P=d=>d<L1?[JX-(L1-d)*PM*c,JY-(L1-d)*PM*s]:[JX+(d-L1)*PM,JY],p=P(x);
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
