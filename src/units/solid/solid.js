// 数学：空間図形（中1）
{
const ko=n=>n<10?n+'つ':n+'個'; // 10以上は「つ」で数えない
const RC='#cf2438',BC='#1f6fd0',GC='#1f8a4c',OC='#e0782a',GY='#8a9aa3',SB='#55697a',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const seg=(p,q,c,w=3,e='')=>`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,dash='stroke-dasharray="2 8"';
const poly=(P,f,e='')=>`<path d="M${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="${f}" ${e}/>`,card='<rect width="620" height="450" rx="18" fill="#f3f8fa"/>';
const hint='';
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="kzst">${L.map((t,i)=>`<span${i===k?'':' class="kzh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const pick=(id,fn)=>{const L=[...$(id).children];L.forEach((b,i)=>b.onclick=()=>fn(i));return k=>L.forEach((b,i)=>press(b,i===k))};

/* ---- 立体の計算（x：右、y：奥、z：上） ---- */
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return[a[0]/l,a[1]/l,a[2]/l]};
const mid=L=>L.reduce((s,p)=>add(s,p,1/L.length),[0,0,0]);
// 点 p を、o を通り u の向きの軸のまわりに t だけ回す
const rot=(p,o,u,t)=>{const q=sub(p,o),c=Math.cos(t),s=Math.sin(t),k=crs(u,q),d=dot(u,q)*(1-c);return[0,1,2].map(i=>o[i]+q[i]*c+k[i]*s+u[i]*d)};
const ringP=(n,r,z,ph)=>Array.from({length:n},(_,i)=>{const a=ph+i*2*Math.PI/n;return[r*Math.cos(a),r*Math.sin(a),z]});
// 頂点 v と面 f から立体を作る。面は外から見て左回りにそろえ、辺 [端, 端, 面, 面] を調べておく
const solid=(v,f)=>{const o=mid(v);f=f.map(q=>{const P=q.map(i=>v[i]),n=crs(sub(P[1],P[0]),sub(P[2],P[1]));return dot(n,sub(mid(P),o))<0?[...q].reverse():q});
 const E={};f.forEach((q,i)=>q.forEach((a,j)=>{const b=q[(j+1)%q.length],k=Math.min(a,b)+'-'+Math.max(a,b);(E[k]??=[Math.min(a,b),Math.max(a,b)]).push(i)}));
 const n=f.map(q=>{let N=[0,0,0];q.forEach((i,j)=>N=add(N,crs(sub(v[i],v[q[0]]),sub(v[q[(j+1)%q.length]],v[q[0]]))));return unit(N)}),e=Object.values(E);e.forEach(x=>x[4]=dot(n[x[2]],n[x[3]])>.968);
 return{v,f,e,n}};
// 見る向き。y：左右に回した角度、e：上から見下ろす角度（度）。平行に写すので、平行な辺は図でも平行
const camera=(y,e)=>{const a=y*Math.PI/180,b=e*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);return p=>{const x=p[0]*ca-p[1]*sa,w=p[0]*sa+p[1]*ca;return[x,-(p[2]*cb+w*sb),p[2]*sb-w*cb]}};
// 画面で左回り＝おもてが見えている
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0),front=P=>area(P)<0;
// 指でなぞって回す。動かさずに離したら tap(x, y)
const orbit=(id,tap)=>{const v=$(id),o={y:0,e:0,vy:0,ve:0,lo:-90,hi:90,on:false,set(y,e){o.y=y;o.e=e;o.vy=o.ve=0;o.on=false},
  step(dt){if(!o.on&&(o.vy||o.ve)){o.y+=o.vy*dt;o.e=clamp(o.e+o.ve*dt,o.lo,o.hi);const k=Math.exp(-dt*5);o.vy*=k;o.ve*=k;if(Math.hypot(o.vy,o.ve)<2)o.vy=o.ve=0}return o.y.toFixed(2)+','+o.e.toFixed(2)}};
 const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());let s=null,l=null;
 v.addEventListener('pointerdown',e=>{if(s||e.target.closest('.grab'))return;e.preventDefault();s=l=pt(e);l.t=e.timeStamp;s.id=e.pointerId;s.mv=false;o.on=true;o.vy=o.ve=0;v.setPointerCapture(e.pointerId)});
 v.addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id)return;const p=pt(e);if(!s.mv&&Math.hypot(p.x-s.x,p.y-s.y)<8)return;if(!s.mv){s.mv=true;l=p;l.t=e.timeStamp;return}
  const dy=(p.x-l.x)*.5,de=(p.y-l.y)*.45,t=Math.max(8,e.timeStamp-l.t)/1000;o.y+=dy;o.e=clamp(o.e+de,o.lo,o.hi);if(!calm){o.vy=clamp(o.vy*.5+dy/t*.5,-240,240);o.ve=clamp(o.ve*.5+de/t*.5,-160,160)}l=p;l.t=e.timeStamp});
 const up=e=>{if(!s||e.pointerId!==s.id)return;if(!s.mv&&e.type==='pointerup')tap?.(s.x,s.y);if(e.timeStamp-l.t>80)o.vy=o.ve=0;s=null;o.on=false};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);return o};
const near=(x,y,p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],t=clamp(((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x-p[0]-dx*t,y-p[1]-dy*t)};
const inside=(x,y,P)=>{let c=false;P.forEach((p,i)=>{const q=P[(i+1)%P.length];if((p[1]>y)!==(q[1]>y)&&x<(q[0]-p[0])*(y-p[1])/(q[1]-p[1])+p[0])c=!c});return c};
const T4=-3*Math.PI/4,T3=-5*Math.PI/6,R2=Math.SQRT2;
/* ---- 丸い立体・切断・線のかき方 ---- */
// 回転体：prof は [半径, 高さ] を下の軸から上の軸まで並べたもの
const turnV=(prof,n=48)=>{const v=[],id=prof.map(([r,z])=>{const k=v.length;if(r<1e-9){v.push([0,0,z]);return[k]}v.push(...ringP(n,r,z,0));return Array.from({length:n},(_,i)=>k+i)}),f=[];
 for(let j=0;j<prof.length-1;j++){const a=id[j],b=id[j+1],fl=Math.abs(prof[j][1]-prof[j+1][1])<1e-9;if(fl&&(a.length===1||b.length===1))f.push(a.length===1?b:a);else for(let i=0;i<n;i++){const k=(i+1)%n;f.push(a.length===1?[a[0],b[i],b[k]]:b.length===1?[a[i],a[k],b[0]]:[a[i],a[k],b[k],b[i]])}}
 const m=new Map(),u=[],use=i=>{if(!m.has(i)){m.set(i,u.length);u.push(v[i])}return m.get(i)};const F=f.map(q=>q.map(use));return[u,F]},turned=(p,n)=>solid(...turnV(p,n)),halfArc=(R,m=18,z=0)=>Array.from({length:m+1},(_,i)=>{const a=-Math.PI/2+i*Math.PI/m;return[i%m?R*Math.cos(a):0,z+R*Math.sin(a)]});
// fn(p) ≧ 0 の側だけを残す
const clip=(P,fn)=>{const o=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=fn(p),b=fn(q);if(a>=-1e-7)o.push(p);if(a*b<0&&Math.abs(a)>1e-7&&Math.abs(b)>1e-7)o.push(add(p,sub(q,p),a/(a-b)))});return o};
// 平面 n・p＝c で切った切り口の点を、順に並べる
const section=(S,n,c)=>{const L=[];for(const[a,b]of S.e){const p=S.v[a],q=S.v[b],x=dot(n,p)-c,y=dot(n,q)-c;for(const w of Math.abs(x)<1e-7?[p]:Math.abs(y)<1e-7?[q]:x*y<0?[add(p,sub(q,p),x/(x-y))]:[])if(!L.some(z=>Math.hypot(...sub(z,w))<1e-5))L.push(w)}
 if(L.length<3)return L;const m=mid(L),u=unit(sub(L[0],m)),w=crs(unit(n),u);return L.map(p=>{const d=sub(p,m);return[Math.atan2(dot(d,w),dot(d,u)),p]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1])};
// 切って n・p≦c の側だけにした立体。cap は切り口の面の番号
const halve=(S,n,c)=>{const v=[],m=new Map(),id=p=>{const k=p.map(x=>Math.round(x*1e5)||0).join();if(!m.has(k)){m.set(k,v.length);v.push(p)}return m.get(k)},f=[];
 for(const q of S.f){const L=[...new Set(clip(q.map(i=>S.v[i]),p=>c-dot(n,p)).map(id))];if(L.length>2&&!L.every(i=>Math.abs(dot(n,v[i])-c)<1e-6))f.push(L)}const K=section(S,n,c).map(id);if(K.length>2)f.push(K);const o=solid(v,f);o.cap=f.length-1;return o};
// 辺をつないで、1本の線にする（点線の間がそろう）
const chain=L=>{const A=new Map(),put=(k,e)=>A.has(k)?A.get(k).push(e):A.set(k,[e]),used=new Set(),o=[];L.forEach(e=>{put(e[0],e);put(e[1],e)});
 const go=(s)=>{const l=[s];for(let c=s;;){const e=A.get(c).find(x=>!used.has(x));if(!e)break;used.add(e);c=e[0]===c?e[1]:e[0];l.push(c)}if(l.length>1)o.push(l)};for(const[k,l]of A)if(l.length%2)go(k);for(const k of A.keys())while(A.get(k).some(e=>!used.has(e)))go(k);return o};
const pathD=(L,z)=>`M${L.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}${z?'Z':''}`,wire=(D,c,w=3,e='')=>D?`<path d="${D}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`:'';
const edges=(S,fr)=>{const a=[],b=[];for(const e of S.e){const x=fr[e[2]],y=fr[e[3]];if(e[4]?x!==y:x||y)a.push(e);else if(!e[4])b.push(e)}return[a,b]};
// 立体をかく。c：カメラ、scr：画面への写し方、o.face(i)：面ごとの色、o.f／o.op：ふつうの面の色とこさ、o.hid：かくれた線をかくか
const paint=(S,c,scr,o={})=>{const P=S.v.map(p=>scr(c(p))),fr=S.n.map(n=>c(n)[2]>1e-4),D={},add1=(k,i)=>D[k]=(D[k]||'')+pathD(S.f[i].map(j=>P[j]),1),f=o.f||'#bfe3f5',op=o.op??.6;let s='';
 S.f.forEach((_,i)=>{if(!fr[i])add1(o.face?.(i)||f,i)});for(const k in D){s+=`<path d="${D[k]}" fill="${k}" opacity="${op*.6}"/>`;delete D[k]}
 const[a,b]=edges(S,fr),w=L=>chain(L).map(l=>pathD(l.map(i=>P[i]))).join('');if(o.hid!==false)s+=wire(w(b),o.lc||INK,2.6,dash);s+=o.mid||'';
 S.f.forEach((_,i)=>{if(fr[i])add1(o.face?.(i)||f,i)});for(const k in D)s+=`<path d="${D[k]}" fill="${k}" opacity="${op}"/>`;
 return s+(o.line===false?'':wire(w(a),o.lc||INK,o.lw||3))};
// 輪（円）を、手前は実線、奥は点線でかく。t：軸の高さ、r：半径
const hoop=(c,scr,r,z,col=INK,w=2.5)=>{const n=64,L=ringP(n,r,z,0),d=L.map(p=>c([p[0],p[1],0])[2]>0),a=[],b=[];for(let i=0;i<n;i++)(d[i]&&d[(i+1)%n]?a:b).push([i,(i+1)%n]);const P=L.map(p=>scr(c(p))),D=l=>chain(l).map(q=>pathD(q.map(i=>P[i]))).join('');return wire(D(b),col,w,dash)+wire(D(a),col,w)};
const place=(x,y,s)=>p=>[x+p[0]*s,y+p[1]*s,p[2]];
// 点の集まり A が、幅 w・高さ h の枠に収まるように置く（大きくても mx 倍まで）
const fit=(A,mx,w=540,h=350,x=310,y=216)=>{const X=A.map(p=>p[0]),Y=A.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),s=Math.min(mx,w/(x1-x0||1),h/(y1-y0||1)),r=p=>[x+(p[0]-(x0+x1)/2)*s,y+(p[1]-(y0+y1)/2)*s,p[2]];r.s=s;return r};
// 切り開く。par[i]：面 i がつながっている面（−1 は動かない面）。at(i, x, o)：開きぐあい o のときの、面 i の頂点 x の場所
const hinges=(S,par)=>{const h=S.f.map((q,i)=>{if(par[i]<0)return null;const g=S.f[par[i]],s=q.filter(x=>g.includes(x)),o=S.v[s[0]],u=unit(sub(S.v[s[1]],o)),a=S.n[i],b=S.n[par[i]];return{s,o,u,t:Math.atan2(dot(crs(a,b),u),dot(a,b))}});return{h,at:(i,x,o)=>{let p=S.v[x];for(let k=i;par[k]>=0;k=par[k])p=rot(p,h[k].o,h[k].u,h[k].t*o);return p}}};
const sm=q=>q*q*(3-2*q),mix=(a,b,q)=>a+(b-a)*q,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,atH=(h,p)=>{$(h).setAttribute('cx',f1(p?p[0]:-99));$(h).setAttribute('cy',f1(p?p[1]:-99))};
const knob=(p,c,r=13)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="#fff" stroke="${c}" stroke-width="5"/>`,spot=(p,c,r=9)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="3"/>`,frac=(a,b)=>`<span class="kzfr"><span>${a}</span><span>${b}</span></span>`;
// ボタンや向きの切りかえで、見る向きをなめらかに戻す
const swing=V=>{let g=null;return{go:(y,e)=>g=[y,e],stop:()=>g=null,step(dt){if(!g)return;if(V.on){g=null;return}V.vy=V.ve=0;V.y=calm?g[0]:ease(V.y,g[0],dt,6);V.e=calm?g[1]:ease(V.e,g[1],dt,6);if(Math.hypot(V.y-g[0],V.e-g[1])<.05)g=null}}};

/* ---- 1. 角柱と角錐 ---- */
{
// t：1 なら柱、0 なら錐（途中は上の面が小さくなっていく）
const KN=['','','','三','四','五','六','七','八','九','十','十一','十二'],R=1.35,Z=1.15,YL='#ffe08a';
const M={n:5,k:0,round:false,see:0,t:1,key:''},V=orbit('kza1'),mark=pick('kzas',i=>M.k=i),markS=pick('kzac',i=>M.see=M.see===i+1?0:i+1);
const make=(n,t)=>{const ph=-Math.PI/2-Math.PI/n,lo=ringP(n,R,-Z,ph),q=(i,k)=>(i+k)%n,I=Array.from({length:n},(_,i)=>i);return t<.004?solid([...lo,[0,0,Z]],[I,...I.map(i=>[i,q(i,1),n])]):solid([...lo,...ringP(n,R*t,Z,ph)],[I,I.map(i=>i+n),...I.map(i=>[i,q(i,1),q(i,1)+n,i+n])])};
const step=dt=>{const to=M.k?0:1;M.t=calm?to:Math.abs(M.t-to)<.004?to:ease(M.t,to,dt,7);const k=[V.step(dt),M.n,M.k,M.round,M.see,M.t.toFixed(4),M.t%1===0].join();if(k===M.key)return;M.key=k;
 const n=M.n,N=M.round?48:n,S=make(N,M.t),c=camera(V.y,V.e),scr=place(310,218,118),still=M.t===to,P=S.v.map(p=>scr(c(p))),caps=M.t<.004?1:2,fr=S.n.map(x=>c(x)[2]>1e-4);
 let o=card+paint(S,c,scr,{face:i=>i<caps?YL:'#bfe3f5',op:.72});
 // 数えているものに印をつける
 if(still&&!M.round&&M.see===1)S.f.forEach((q,i)=>{const m=mid(q.map(j=>P[j]));o+=`<g opacity="${fr[i]?1:.45}">${tx(m[0],m[1]+9,i+1,i<caps?OC:BC,26)}</g>`});
 if(still&&!M.round&&M.see===2)S.e.forEach(e=>{const side=e[2]>=caps&&e[3]>=caps;o+=seg(P[e[0]],P[e[1]],side?BC:Math.min(e[2],e[3])?GC:RC,7,fr[e[2]]||fr[e[3]]?'':'stroke-dasharray="1 12"')});
 if(still&&!M.round&&M.see===3)P.forEach((p,i)=>o+=spot(p,i<n?RC:GC,11));
 $('kza1').innerHTML=o+hint;mark(M.k);markS(M.see-1);const nm=(M.round?'円':KN[n]+'角')+(M.k?'錐':'柱');
 put('kzaeq',`<b>${nm}</b><br><small>底面：${M.round?'円':KN[n]+'角形'}が${M.k?1:2}つ<br>側面：${M.round?'曲面':(M.k?'三角形':'長方形')+`が${ko(n)}`}</small>`);
 const F=M.k?[`${n}＋1`,n+1]:[`${n}＋2`,n+2],E=M.k?[`${n}×2`,n*2]:[`${n}×3`,n*3],T=M.k?[`${n}＋1`,n+1]:[`${n}×2`,n*2];[F,E,T].forEach((x,i)=>{const b=$('kzac').children[i];b.innerHTML=`${['面','辺','頂点'][i]}<b>${M.round?'―':x[1]}</b><small>${M.round?'&nbsp;':x[0]}</small>`;b.disabled=M.round});
 $('kzano').textContent=M.round?'円':KN[n]+'角形';setv('kzan',n);$('kzar').textContent=M.round?'底面を多角形に戻す':'底面を円にする';press($('kzar'),M.round);
 stk('kzasay',['<b>角柱</b>は、合同な2つの底面（黄色）が平行で、側面はどれも<b>長方形</b>です。','<b>角錐</b>は、底面（黄色）が1つで、側面はどれも<b>三角形</b>です。側面は、上の1つの頂点に集まります。','底面が円の柱を<b>円柱</b>といいます。側面は<b>曲面</b>です。底面の角をふやすほど、角柱は円柱に近づきます。','底面が円の錐を<b>円錐</b>といいます。側面は<b>曲面</b>です。底面の角をふやすほど、角錐は円錐に近づきます。'],(M.round?2:0)+M.k)};
inp('kzan',v=>{M.n=v;M.round=false});$('kzar').onclick=()=>{M.round=!M.round;M.see=0};
animate($('kza1'),step);V.set(8,20);
parts.pillar={get:()=>({n:M.n,kind:M.k,round:M.round,see:M.see,view:[V.y,V.e]}),start:d=>{if(d){M.n=d.n;M.k=d.kind;M.round=d.round;M.see=d.see;V.set(...d.view)}M.t=M.k?0:1;M.key='';setv('kzan',M.n,1);step(0)}};
}

/* ---- 2. 正多面体 ---- */
{
const near3=(v,d)=>{const f=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)for(let k=j+1;k<v.length;k++)if([[i,j],[j,k],[i,k]].every(([a,b])=>Math.abs(Math.hypot(...sub(v[a],v[b]))-d)<1e-6))f.push([i,j,k]);return f};
// どの面も中心から同じ向きにふくらむように、頂点までの長さをそろえる
const size=(v,r)=>v.map(p=>p.map(x=>x*r/Math.hypot(...p))),g=(1+Math.sqrt(5))/2,ico=[];for(const a of[1,-1])for(const b of[g,-g])ico.push([0,a,b],[a,b,0],[b,0,a]);
const te=[...ringP(3,Math.sqrt(8)/3,-1/3,T3),[0,0,1]],oc=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],IF=near3(ico,2),dv=IF.map(q=>mid(q.map(i=>ico[i]))),
 df=ico.map((p,i)=>{const L=IF.map((q,j)=>j).filter(j=>IF[j].includes(i)),n=unit(p),u=unit(crs(n,sub(dv[L[0]],p))),w=crs(n,u);return L.sort((a,b)=>Math.atan2(dot(dv[a],w),dot(dv[a],u))-Math.atan2(dot(dv[b],w),dot(dv[b],u)))}),bp=[...ringP(3,1.15,0,T3),[0,0,1.15*R2],[0,0,-1.15*R2]];
const L=[['正四面体','正三角形',solid(size(te,1.75),near3(size(te,1.75),1.75*Math.sqrt(8/3))),[42,14]],['正六面体','正方形',solid([...ringP(4,1.02*R2,1.02,T4),...ringP(4,1.02*R2,-1.02,T4)],[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),[25,20]],['正八面体','正三角形',solid(size(oc,1.65),near3(oc,R2)),[20,16]],['正十二面体','正五角形',solid(size(dv,1.62),df),[10,12]],['正二十面体','正三角形',solid(size(ico,1.62),IF),[12,10]],['三角錐を2つ合わせた立体','正三角形',solid(bp,[0,1,2].flatMap(i=>[[i,(i+1)%3,3],[i,(i+1)%3,4]])),[20,14]]];
const NF=['','','','3','4','5'],M={s:0,v:3,key:''},V=orbit('kzb1',(x,y)=>{const S=L[M.s][2],c=camera(V.y,V.e);let k=-1,m=46;S.v.forEach((p,i)=>{const q=scr(c(p)),d=Math.hypot(q[0]-x,q[1]-y)+(q[2]<-.2?18:0);if(d<m){m=d;k=i}});if(k>=0)face(k)}),W=swing(V),scr=place(310,218,112);
// えらんだ頂点が手前に来る向きへ回す
const face=k=>{M.v=k;const p=L[M.s][2].v[k],r=Math.hypot(p[0],p[1]);let y=r<1e-6?V.y:Math.atan2(-p[0],-p[1])*180/Math.PI+9;y=V.y+((y-V.y)%360+540)%360-180;W.go(y,clamp(Math.atan2(p[2],r)*180/Math.PI-8,-80,80))};
const best=[3,1,4,0,0,0],mark=pick('kzbs',i=>{M.s=i;M.v=best[i];W.stop();V.set(...L[i][3])});
const step=dt=>{W.step(dt);const k=[V.step(dt),M.s,M.v].join();if(k===M.key)return;M.key=k;const[nm,fs,S]=L[M.s],c=camera(V.y,V.e),on=S.f.map(q=>q.includes(M.v)),num=on.filter(Boolean).length,P=S.v.map(p=>scr(c(p))),fr=S.n.map(n=>c(n)[2]>1e-4);
 let o=card+paint(S,c,scr,{face:i=>on[i]?'#ffd76a':'#bfe3f5',op:.8}),n=0;S.f.forEach((q,i)=>{if(on[i]){n++;const m=mid(q.map(j=>P[j]));o+=`<g opacity="${fr[i]?1:.4}">${tx(m[0],m[1]+10,n,OC,28)}</g>`}});
 $('kzb1').innerHTML=o+spot(P[M.v],RC,12)+hint;mark(M.s);const all=S.v.map((_,i)=>S.f.filter(q=>q.includes(i)).length),same=new Set(all).size===1;
 put('kzbeq',`${nm}<br><small>面：${fs}が${ko(S.f.length)}</small>`);put('kzbcell',[['赤い頂点に<br>集まる面',num],['辺の数',S.e.length],['頂点の数',S.v.length]].map(([a,b],i)=>`<div class="${i?'':'kzo'}">${a}<b>${b}</b></div>`).join(''));
 stk('kzbsay',[`どの面も合同な<b>${fs}</b>で、どの頂点にも面が<b>${num}つ</b>ずつ集まっています。へこみのないこのような立体が<b>正多面体</b>で、全部で<b>5種類</b>しかありません。`,`どの面も合同な正三角形ですが、面が<b>3つ</b>集まる頂点と、<b>4つ</b>集まる頂点があります。だから、これは正多面体では<b>ありません</b>。`],same?0:1)};
$('kzbn').onclick=()=>face((M.v+1)%L[M.s][2].v.length);animate($('kzb1'),step);V.set(...L[0][3]);
parts.regular={get:()=>({body:M.s,vert:M.v,view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.v=d.vert;V.set(...d.view)}W.stop();M.key='';step(0)}};
}

/* ---- 3. 直線と直線 ---- */
{
// 上の面の頂点から A、B、C… と名前をつける
const box=[[-1.35,-.95],[1.35,-.95],[1.35,.95],[-1.35,.95]],tri=[[-1.3,-.8],[1.3,-.8],[0,1.2]],lay=(L,z)=>L.map(p=>[...p,z]);
const SO=[solid([...lay(box,1),...lay(box,-1)],[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),solid([...lay(tri,1.1),...lay(tri,-1.1)],[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]),solid([[0,0,1.25],...ringP(4,1.25*R2,-.95,T4)],[[1,2,3,4],[0,1,2],[0,2,3],[0,3,4],[0,4,1]])];
const VI=[[24,20],[20,24],[28,18]],ST=[[0,1,2,6],[0,1,2,5],[1,2,0,4]],AB='ABCDEFGH',C=[RC,BC,GC,OC],CL=['kzr','kzb','kzg','kzo'],NM=['','平行','交わる','ねじれの位置'],SC=108;
const M={s:0,a:0,b:null,all:false,key:''},V=orbit('kzc1',(x,y)=>{const S=SO[M.s],P=pr(S);let k=-1,m=30;S.e.forEach(([p,q],i)=>{const d=near(x,y,P[p],P[q]);if(d<m-(d<m+3&&k>=0&&P[p][2]+P[q][2]<P[S.e[k][0]][2]+P[S.e[k][1]][2]?3:0)){m=d;k=i}});if(k<0)return;if(M.a===null)M.a=k;else if(k!==M.a)M.b=k});
const pr=S=>{const c=camera(V.y,V.e);return S.v.map(p=>{const q=c(p);return[310+q[0]*SC,222+q[1]*SC,q[2]]})};
// 1：平行　2：交わる　3：ねじれの位置
const rel=(S,i,j)=>{const[a,b]=S.e[i],[c,d]=S.e[j],u=sub(S.v[b],S.v[a]),w=sub(S.v[d],S.v[c]),n=crs(u,w);return Math.hypot(...n)<1e-6?1:Math.abs(dot(n,sub(S.v[c],S.v[a])))<1e-6?2:3};
const nm=(S,i)=>S.e[i].slice(0,2).map(k=>AB[k]).join('');const mark=pick('kzcs',i=>{M.s=i;first()});
const first=()=>{const S=SO[M.s],[a,b,c,d]=ST[M.s],id=(p,q)=>S.e.findIndex(e=>e[0]===Math.min(p,q)&&e[1]===Math.max(p,q));M.a=id(a,b);M.b=id(c,d);V.set(...VI[M.s])};
const step=dt=>{const k=[V.step(dt),M.s,M.a,M.b,M.all].join();if(k===M.key)return;M.key=k;const S=SO[M.s],P=pr(S),fr=S.f.map(q=>front(q.map(i=>P[i]))),has=M.a!==null,two=has&&M.b!==null,r=two?rel(S,M.a,M.b):0,R=S.e.map((_,i)=>has&&i!==M.a?rel(S,M.a,i):0);
 let o=card+'<clipPath id="kzccp"><rect width="620" height="450" rx="18"/></clipPath><g clip-path="url(#kzccp)">';
 S.f.forEach((q,i)=>{if(!fr[i])o+=poly(q.map(j=>P[j]),'#dceef7')});
 // 2本をふくむ平面（平行・交わるのとき）
 if(two&&r<3){const L=[...new Set([...S.e[M.a].slice(0,2),...S.e[M.b].slice(0,2)])].map(i=>S.v[i]),u=unit(sub(L[1],L[0])),n=unit(crs(u,sub(L[2],L[0]))),w=crs(n,u),c=mid(L),X=L.map(p=>dot(sub(p,c),u)),Y=L.map(p=>dot(sub(p,c),w)),g=.45,x0=Math.min(...X)-g,x1=Math.max(...X)+g,y0=Math.min(...Y)-g,y1=Math.max(...Y)+g,cm=camera(V.y,V.e);
  o+=poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([a,b])=>{const q=cm(add(add(c,u,a),w,b));return[310+q[0]*SC,222+q[1]*SC]}),'#ffd21f','opacity=".34"')}
 S.f.forEach((q,i)=>{if(fr[i])o+=poly(q.map(j=>P[j]),'#bfe3f5','opacity=".5"')});
 const cl=i=>i===M.a?RC:i===M.b||M.all&&has?C[R[i]]:null,hid=i=>!fr[S.e[i][2]]&&!fr[S.e[i][3]],ed=S.e.map((_,i)=>i).sort((a,b)=>!!cl(a)-!!cl(b)||(a===M.a||a===M.b)-(b===M.a||b===M.b));
 for(const i of ed){const[a,b]=S.e[i],c=cl(i),big=i===M.a||i===M.b,p=P[a],q=P[b],h=hid(i);
  if(big){const t=.6,x=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...x)||1,e=[x[0]/l*900,x[1]/l*900];if(l>4)o+=seg([p[0]-e[0],p[1]-e[1]],[q[0]+e[0],q[1]+e[1]],c,2.5,'opacity=".55"')}
  o+=seg(p,q,c||INK,big?9:c?6:3,h?(big?'stroke-dasharray="1 15"':c?'stroke-dasharray="1 11"':dash):'');if(big&&h)o+=seg(p,q,c,3)}
 const m=mid(P);P.forEach((p,i)=>{const x=p[0]-m[0],y=p[1]-m[1],l=Math.hypot(x,y)||1,g=l<12?0:24;o+=tx(p[0]+x/l*g,p[1]+y/l*g+8,AB[i],INK,24)});
 if(two&&r===2){const c=S.e[M.a].slice(0,2).find(i=>S.e[M.b].slice(0,2).includes(i));o+=`<circle cx="${f1(P[c][0])}" cy="${f1(P[c][1])}" r="9" fill="${GC}" stroke="#fff" stroke-width="3"/>`}
 $('kzc1').innerHTML=o+'</g>'+hint;mark(M.s);
 const A=has?`<span class="kzr">辺${nm(S,M.a)}</span>`:'',B=two?`<span class="${CL[r]}">辺${nm(S,M.b)}</span>`:'';
 put('kzceq',two?`${A} と ${B}<br><span class="${CL[r]}">${NM[r]}</span>`:has?`${A} と どの辺？<br>図の辺をタップ`:'1本目の辺を<br>図からタップ');
 $('kzcall').textContent=M.all?'色分けをやめる':'ほかの辺も全部色分けする';press($('kzcall'),M.all);$('kzcall').disabled=!has;
 put('kzccell',[1,2,3].map(i=>`<div class="${CL[i]}">${i<3?NM[i]:'ねじれ'}<b>${M.all&&has?R.filter(x=>x===i).length+'本':'？'}</b></div>`).join(''));
 const pp=two?[nm(S,M.a),nm(S,M.b)]:['AB','CD'],sq=two&&Math.abs(dot(sub(S.v[S.e[M.a][1]],S.v[S.e[M.a][0]]),sub(S.v[S.e[M.b][1]],S.v[S.e[M.b][0]])))<1e-6;
 stk('kzcsay',['調べたい辺を1本、図からタップしよう。その辺が赤くなります。',`赤い辺${has?nm(S,M.a):'AB'}と、どんな位置関係にあるかを調べます。もう1本、辺をタップしよう。`,`辺${pp[0]}と辺${pp[1]}は、<b>同じ平面の上</b>（黄色）にあって、どこまでのばしても交わりません。これが<b>平行</b>です。`,`辺${pp[0]}と辺${pp[1]}は、<b>同じ平面の上</b>（黄色）にあって、緑の点で<b>交わります</b>。${sq?'この2本は<b>垂直</b>です。':''}`,`辺${pp[0]}と辺${pp[1]}は、平行でなく、交わりもしません。交わって見えても、図を回すと離れています。これが<b>ねじれの位置</b>で、2本は<b>同じ平面の上にありません</b>。`],!has?0:!two?1:r+1)};
$('kzcre').onclick=()=>{M.a=M.b=null;M.all=false};$('kzcall').onclick=()=>M.all=!M.all;
animate($('kzc1'),step);first();
parts.skew={get:()=>({body:M.s,e1:M.a,e2:M.b,all:M.all,view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.a=d.e1;M.b=d.e2;M.all=d.all;V.set(...d.view)}M.key='';step(0)}};
}

/* ---- 4. 直線と平面 ---- */
{
// m：0 は直線と平面、1 は平面と平面。t：傾き（度）、h：平面Pからの高さ
const M={m:0,t:60,h:0,key:''},g=glide(),U=.3,A=2.2,B=1.45,Q=1.75,D=1.25,PC='#8fcdec';$('kzd1').innerHTML='<g></g>'+hit('kzdh',36);
const V=orbit('kzd1'),mark=pick('kzdm',i=>M.m=i),scr=place(310,262,104);V.lo=-80;V.hi=80;
const pos=(s,y,t,h)=>[s*Math.cos(t),y,h+s*Math.sin(t)],RA=Math.PI/180;
const step=dt=>{const gk=g.step({t:M.t,h:M.h},dt),k=[V.step(dt),gk,M.m,M.t,M.h].join();if(k===M.key)return;M.key=k;const t=g.V.t*RA,h=g.V.h*U,c=camera(V.y,V.e),sc=p=>scr(c(p)),up=V.e>=0?1:-1,W=x=>x.map(sc),s0=Math.sin(t)>1e-3?-h/Math.sin(t):null,fx=s0===null?null:s0*Math.cos(t),inP=fx!==null&&Math.abs(fx)<A-.15;
 const planeP=poly(W([[-A,-B,0],[A,-B,0],[A,B,0],[-A,B,0]]),PC,`opacity=".62" stroke="${INK}" stroke-width="2"`);let far='',nr='',top='';const pl=sc([-A+.22,-B+.18,0]);
 // 直角の印と、角度の弧。p：角の点、u・w：2つの向き
 const sq=(p,u,w,r=.26)=>wire(pathD(W([add(p,u,r),add(add(p,u,r),w,r),add(p,w,r)])),RC,3),arc=(p,u,w,a,r=.55)=>wire(pathD(W(Array.from({length:17},(_,i)=>{const x=a*i/16;return add(add(p,u,r*Math.cos(x)),w,r*Math.sin(x))}))),RC,3);
 const dir=[Math.cos(t),0,Math.sin(t)],foot=[fx,0,0],kn=pos(M.m?Q:2.05,0,t,h);
 if(!M.m){const E=2.9,a=pos(-E,0,t,h),b=pos(E,0,t,h),ln3=(p,q)=>seg(sc(p),sc(q),OC,7);
  if(s0!==null&&Math.abs(s0)<E){const lo=ln3(a,foot),hi=ln3(foot,b);if(up>0){far=lo;nr=hi}else{far=hi;nr=lo}}else if(h*up<-1e-3)far=ln3(a,b);else nr=ln3(a,b);
  if(inP&&M.t>0){nr=seg(sc([-A,0,0]),sc([A,0,0]),BC,3.5)+seg(sc([fx,-B,0]),sc([fx,B,0]),GC,3.5)+nr;const nEnd=sc([fx,-B,0]),mEnd=sc([A,0,0]);top+=(Math.cos(t)<.02?sq(foot,[1,0,0],[0,0,1]):arc(foot,[1,0,0],[0,0,1],t))+sq(foot,[0,-1,0],dir)+spot(sc(foot),RC,8)+tx(nEnd[0],nEnd[1]+24,'n',GC,22)+tx(mEnd[0]+16,mEnd[1]+7,'m',BC,22);if(M.t<90){const q=sc(add(add(foot,[Math.cos(t/2),0,0],.95),[0,0,Math.sin(t/2)],.95));top+=tx(q[0],q[1]+7,M.t+'°',RC,21)}}
  const l=sc(pos(2.5,0,t,h));top+=tx(l[0]+(M.t>45?24:0),l[1]-(M.t>45?-4:18),'ℓ',OC,28)}
 else{const q=[pos(-Q,-D,t,h),pos(Q,-D,t,h),pos(Q,D,t,h),pos(-Q,D,t,h)],pg=L=>L.length>2?poly(W(L),'#ffc98f',`opacity=".72" stroke="${INK}" stroke-width="2"`):'',hi=pg(clip(q,p=>p[2])),lo=pg(clip(q,p=>-p[2]));if(s0===null&&Math.abs(h)<1e-3)nr=pg(q);else if(up>0){far=lo;nr=hi}else{far=hi;nr=lo}
  if(s0!==null&&Math.abs(s0)<Q&&inP){top+=seg(sc([fx,-B,0]),sc([fx,B,0]),RC,6);const e=[fx,-D,0];top+=M.t===90&&Math.cos(t)<.02?sq(e,[1,0,0],[0,0,1]):arc(e,[1,0,0],[0,0,1],t,.45);if(M.t<90){const z=sc([fx+.8*Math.cos(t/2),-D,.8*Math.sin(t/2)]);top+=tx(z[0],z[1]+7,M.t+'°',RC,21)}}
  const l=sc(pos(Q-.25,-D+.25,t,h));top+=tx(l[0],l[1]+8,'Q',OC,26)}
 if(!M.t&&M.h)for(const x of[-1.5,0,1.5])top+=seg(sc([x,0,0]),sc([x,0,h]),RC,3,dash);const K=sc(kn);$('kzd1').firstChild.innerHTML=card+'<clipPath id="kzdcp"><rect width="620" height="450" rx="18"/></clipPath><g clip-path="url(#kzdcp)">'+far+planeP+tx(pl[0]+8,pl[1]+2,'P',BC,26)+nr+top+knob(K,OC)+'</g>'+hint;atH('kzdh',K);mark(M.m);
 const X=M.m?'平面Q':'直線ℓ',st=!M.t?(M.h?1:0):M.t===90?3:2,out=st===2&&!inP;put('kzdeq',`<span class="kzo">${X}</span> と <span class="kzb">平面P</span><br>${[M.m?'重なっている':'直線が平面の上にある','平行','交わる','垂直'][st]}${st===1?`<small>（${M.m?'Q':'ℓ'}//P）</small>`:st===3?`<small>（${M.m?'Q':'ℓ'}⊥P）</small>`:''}`);
 $('kzdto').textContent=M.t+'°';$('kzdho').textContent=M.h+' cm';setv('kzdt',M.t);setv('kzdh1',M.h);
 stk('kzdsay',['直線ℓの上のどの点も、平面Pの上にあります。直線が平面に<b>ふくまれて</b>います。','直線ℓと平面Pは、どこまでのばしても<b>交わりません</b>。','直線ℓは、緑の直線nとは垂直ですが、青い直線mとは垂直ではありません。<b>1本と垂直なだけ</b>では、平面と垂直とはいえません。','直線ℓは、交点を通る<b>2本の直線</b> m、n のどちらとも垂直です。このとき、直線ℓは<b>平面Pと垂直</b>です。','平面も直線も限りなく広がっているので、図の外で<b>交わります</b>。','2つの平面が重なって、1つの平面になっています。','平面Pと平面Qは、どこまで広げても<b>交わりません</b>。','2つの平面が交わる所は、<b>1本の直線</b>（赤）になります。これを<b>交線</b>といいます。','2つの平面のつくる角が90°なので、<b>垂直</b>です。平面Qは、平面Pに垂直な直線をふくんでいます。'],M.m?(out?4:5+st):out?4:st)};
inp('kzdt',v=>M.t=v,g.live('t'));inp('kzdh1',v=>M.h=v,g.live('h'));
dragOn('kzd1','kzdh',p=>{const c=camera(V.y,V.e);let b=0,m=1e9;for(let a=0;a<=90;a+=.5){const q=scr(c(pos(M.m?Q:2.05,0,a*RA,g.V.h*U))),d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<m){m=d;b=a}}g.hold('t',b);M.t=Math.round(b/5)*5;setv('kzdt',M.t,1)},null,()=>{g.free('t');setv('kzdt',M.t,1)});
animate($('kzd1'),step);V.set(28,24);
parts.lineplane={get:()=>({mode:M.m,tilt:M.t,high:M.h,view:[V.y,V.e]}),start:d=>{if(d){M.m=d.mode;M.t=d.tilt;M.h=d.high;V.set(...d.view)}g.clear();M.key='';setv('kzdt',M.t,1);setv('kzdh1',M.h,1);step(0)}};
}

/* ---- 動かしてできる立体 ---- */
{
// m：0 は面をまっすぐ引き上げる、1 は線分を立てたまま1周、2 は上のはしを止めて1周。q：動かした割合
const H=2.3,K=16,cor=[ringP(3,1.35,0,T3),ringP(4,1.2*R2,0,T4),null],BP=[...cor.slice(0,2).map(L=>L.flatMap((p,i)=>Array.from({length:K},(_,j)=>add(p,sub(L[(i+1)%L.length],p),j/K)))),ringP(48,1.25,0,-Math.PI/2)].map(L=>L.map(p=>[p[0],p[1],0])),BF=[cor[0],cor[1],BP[2]];
const M={m:0,b:0,q:.35,to:null,key:''},V=orbit('kzm1'),W=swing(V),OF=['#ffb45e','#ffe08a'],scr=place(310,322,108);$('kzm1').innerHTML='<g></g>'+hit('kzmh',36);
const zero=()=>{M.to=null;M.q=M.m?.3:.35},mark=pick('kzmm',i=>{M.m=i;zero()}),markB=pick('kzmb',i=>{M.b=i;zero()});V.lo=-10;V.hi=75;
// 底面のまわりを x（0〜1）だけ進んだ点
const on=x=>{const L=BP[M.b],n=L.length,k=clamp(x,0,1)*n,i=Math.min(n-1,Math.floor(k));return add(L[i],sub(L[(i+1)%n],L[i]),k-i)},top=p=>M.m===2?[0,0,H]:[p[0],p[1],H];
const step=dt=>{W.step(dt);if(M.to!==null){M.q=calm?1:Math.min(1,M.q+dt*(M.m?.38:.6));if(M.q>=1)M.to=null}
 const k=[V.step(dt),M.m,M.b,M.q.toFixed(4),M.q%1===0].join();if(k===M.key)return;M.key=k;const c=camera(V.y,V.e),sc=p=>scr(c(p)),F=BF[M.b],n=F.length,full=M.q>=.999,rd=M.b===2,nm=['三角','四角','円'][M.b],fig=['三角形','四角形','円'][M.b];let o=card,kn;
 if(!M.m){const h=M.q*H,up=F.map(p=>[p[0],p[1],h]),I=F.map((_,i)=>i);if(h>.02){const S=solid([...F.map(p=>[p[0],p[1],0]),...up],[I,I.map(i=>i+n),...I.map(i=>[i,(i+1)%n,(i+1)%n+n,i+n])]);o+=paint(S,c,scr,{face:i=>i?i===1?OF[0]:'#bfe3f5':OF[1],op:.78})}else o+=poly(F.map(sc),OF[0],`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`);
  // 頂点が動いたあとは、辺になる
  if(!rd&&h>.05)F.forEach((p,i)=>o+=seg(sc([p[0],p[1],0]),sc(up[i]),OC,3,'stroke-dasharray="1 9"'));const a=sc([0,0,h]),b=sc([0,0,h+.42]);o+=wire(`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`,RC,5)+poly([[b[0],b[1]-12],[b[0]-10,b[1]+4],[b[0]+10,b[1]+4]],RC);kn=a}
 else{const L=BP[M.b],N=L.length,cnt=Math.max(1,Math.ceil(M.q*N-1e-6)),Q=[];for(let i=0;i<cnt;i++){const p=on(i/N),q=on(Math.min(M.q,(i+1)/N)),P=[p,q,top(q),top(p)].map(sc);Q.push([P,mid(P)[2],i,p,q])}
  o+=poly(F.map(sc),OF[1],'opacity=".35"')+wire(pathD(F.map(sc),1),GY,2.5,dash);const D=P=>front(P[2][0]===P[3][0]&&P[2][1]===P[3][1]?P.slice(0,3):P);
  Q.sort((a,b)=>a[1]-b[1]);const fr=[];Q.forEach(q=>fr[q[2]]=D(q[0]));for(const[P,,i]of Q){const f=fr[i];o+=poly(P,f?'#bfe3f5':'#e2f2fa',`stroke="${f?'#bfe3f5':'#e2f2fa'}" stroke-width=".8" opacity=".85"`)+seg(P[0],P[1],INK,3)+(M.m===1?seg(P[3],P[2],INK,3):'');const pr=i?i-1:full?N-1:-1;if(!rd&&i%K===0&&i||!rd&&!i&&full||rd&&pr>=0&&fr[pr]!==f)o+=seg(P[0],P[3],INK,3)}
  const s=on(0);if(!full)o+=seg(sc(s),sc(top(s)),OC,4,'stroke-dasharray="1 9"');const p=on(M.q);o+=seg(sc(p),sc(top(p)),OC,9);if(M.m===2)o+=spot(sc([0,0,H]),RC,10);kn=sc(p)}
 $('kzm1').firstChild.innerHTML=o+knob(kn,OC)+hint;atH('kzmh',kn);mark(M.m);markB(M.b);setv('kzmq',Math.round(M.q*100));$('kzmgo').textContent=full?'はじめに戻す':M.m?'1周させる':'引き上げる';
 const re=nm+(M.m===2?'錐':'柱')+(M.m?'の側面':'');put('kzmeq',`${M.m?'線分を1周':fig+'を引き上げる'} → <span class="kzo">${full?re:'？'}</span>`);
 stk('kzmsay',[`<b>${fig}</b>を、その面に<b>垂直な方向</b>へまっすぐ引き上げると、どんな立体になるかな？`,`<b>${nm}柱</b>ができました。柱は、<b>底面を、それと垂直な方向に平行に動かして</b>できた立体とみることができます。動いた長さが<b>高さ</b>です。`,`底面に<b>垂直に立てた線分</b>を、${fig}のまわりにそって1周させます。線分が通ったあとは、どんな面になるかな？`,`<b>${nm}柱の側面</b>ができました。線が動くと、面ができます。${rd?'この動かした線分が、円柱の<b>母線</b>です。':''}`,`線分の上のはし（赤い点）を止めたまま、下のはしを${fig}のまわりにそって1周させます。どんな面になるかな？`,`<b>${nm}錐の側面</b>ができました。赤い点が錐の頂点になります。${rd?'この動かした線分が、円錐の<b>母線</b>です。':''}`],M.m*2+(full?1:0))};
inp('kzmq',v=>{M.to=null;M.q=v/100});$('kzmgo').onclick=()=>{if(M.q>=.999){M.to=null;M.q=0}else M.to=1};
dragOn('kzm1','kzmh',p=>{M.to=null;const c=camera(V.y,V.e),z=scr(c([0,0,0])),t=scr(c([0,0,H]));if(!M.m)M.q=clamp((z[1]-p.y)/Math.max(30,z[1]-t[1]),0,1);else{let b=M.q,m=1e9;for(let d=-.14;d<=.14;d+=.004){const v=clamp(M.q+d,0,1),q=scr(c(on(v))),e=Math.hypot(q[0]-p.x,q[1]-p.y)+Math.abs(d)*60;if(e<m){m=e;b=v}}M.q=b}if(M.q>.985)M.q=1});
animate($('kzm1'),step);V.set(20,24);
parts.sweep={get:()=>({mode:M.m,base:M.b,run:M.q,view:[V.y,V.e]}),start:d=>{if(d){M.m=d.mode;M.b=d.base;M.q=d.run;V.set(...d.view)}M.to=null;M.key='';setv('kzmq',M.q*100,1);step(0)}};
}

/* ---- 5. 回転体 ---- */
{
// p：回す図形（軸の右側）。[軸からの距離, 高さ]。k：つかむ所
const SH=[{p:[[0,-1.25],[1.2,-1.25],[1.2,1.25],[0,1.25]],k:[1.2,0],n:'長方形',r:'円柱',a:'長方形',b:'円'},{p:[[0,-1.25],[1.35,-1.25],[0,1.35]],k:[1.35,-1.25],n:'直角三角形',r:'円錐',a:'二等辺三角形',b:'円'},{p:halfArc(1.45),k:[1.45,0],n:'半円',r:'球',a:'円',b:'円'},{p:[[0,-1.3],[1.15,-1.3],[1.15,.15],[0,1.45]],k:[1.15,.15],n:'家の形',r:'円柱と円錐を合わせた立体',a:'もとの図形を2つ合わせた形',b:'円'}],SO=SH.map(s=>turned(s.p));
const M={s:0,c:0,v:[25,0,55],to:null,key:''},V=orbit('kze1'),scr=place(310,226,108),W=swing(V);$('kze1').innerHTML='<g></g>'+hit('kzeh',36);
const mark=pick('kzes',i=>{M.s=i;M.v[0]=25;M.c=0;M.to=null}),markC=pick('kzec',i=>{M.c=i;M.to=null;if(i){M.v[0]=100}W.go(i===2?25:20,i===2?32:18)}),th=()=>M.v[0]/100*2*Math.PI,at=(r,z,a)=>[r*Math.cos(a),-r*Math.sin(a),z];
const step=dt=>{W.step(dt);if(M.to!==null){M.v[0]=calm?100:Math.min(100,M.v[0]+dt*45);if(M.v[0]>=100)M.to=null}
 const k=[V.step(dt),M.s,M.c,M.v.map(x=>x.toFixed(2))].join();if(k===M.key)return;M.key=k;const H=SH[M.s],S=SO[M.s],c=camera(V.y,V.e),sc=p=>scr(c(p)),a=th(),full=M.v[0]>=99.9,p=H.p,sharp=M.s!==2;
 let o=card;const axis=(z0,z1)=>seg(sc([0,0,z0]),sc([0,0,z1]),RC,3,'stroke-dasharray="14 7 2 7"');o+=axis(-1.95,1.95);const lb=sc([0,0,1.95]);
 if(M.c){const n=M.c===1?(x=>[Math.sin(x),-Math.cos(x),0])(M.v[1]/100*Math.PI):[0,0,1],z=M.c===1?0:mix(p[0][1],p.at(-1)[1],clamp(M.v[2]/100,.04,.96)),T=halve(S,n,z);o+=paint(S,c,scr,{op:.13,hid:false,lw:1.5,lc:GY})+paint(T,c,scr,{face:i=>i===T.cap?'#ffc070':'#bfe3f5',op:.9});if(M.s===2)o+='';}
 else if(full){o+=paint(S,c,scr,{op:.7});if(M.s===2)o+=hoop(c,scr,1.45,0,INK,2.2);o+=poly(p.map(q=>sc(at(q[0],q[1],0))),'#ffb45e',`opacity=".55" stroke="${OC}" stroke-width="3"`)}
 else{// 途中まで回したようす
  const L=[],n=Math.max(1,Math.ceil(a/(Math.PI/20)));for(let j=0;j<p.length-1;j++)for(let i=0;i<n;i++){const x=a*i/n,y=a*(i+1)/n,q=[at(...p[j],x),at(...p[j],y),at(...p[j+1],y),at(...p[j+1],x)];L.push([q,0,sharp&&p[j][0],sharp&&p[j+1][0],i&&front(q.map(sc))!==front([at(...p[j],a*(i-1)/n),at(...p[j],x),at(...p[j+1],x),at(...p[j+1],a*(i-1)/n)].map(sc))&&Math.abs(p[j][1]-p[j+1][1])>1e-6])}
  L.push([p.map(q=>at(...q,0)),1],[p.map(q=>at(...q,a)),2]);const O=L.map(l=>{const P=l[0].map(sc);return[P,mid(P)[2]+(l[1]===2?.02:0),l]}).sort((x,y)=>x[1]-y[1]);
  for(const[P,,l]of O)o+=l[1]?poly(P,l[1]===2?'#ffb45e':'#ffe3bd',`opacity=".88" stroke="${OC}" stroke-width="3" stroke-linejoin="round"`):poly(P,'#bfe3f5','stroke="#bfe3f5" stroke-width=".7" opacity=".85"')+(l[2]?seg(P[0],P[1],INK,2.6):'')+(l[3]?seg(P[3],P[2],INK,2.6):'')+(l[4]?seg(P[0],P[3],INK,2.6):'')}
 o+=axis(p.at(-1)[1],1.95)+tx(lb[0]+16,lb[1]+14,'軸',RC,19,'start');const K=M.c?null:sc(at(...H.k,a));if(K)o+=knob(K,OC);$('kze1').firstChild.innerHTML=o+hint;atH('kzeh',K);mark(M.s);markC(M.c);
 $('kzego').textContent=full?'はじめに戻す':'1回転させる';$('kzego').disabled=M.c>0;put('kzel',['回した角度','切る向き','切る高さ'][M.c]);$('kzevo').textContent=M.c===0?Math.round(M.v[0]*3.6)+'°':'';setv('kzev',M.v[M.c]);
 put('kzeeq',M.c?`${H.r.length>4?'この立体':H.r}の切り口<br><span class="kzo">${M.c===1?H.a:H.b}</span>`:full?`${H.n} → <span class="kzo">${H.r}</span>`:`${H.n} → ？`);
 stk('kzesay',[`<b>${H.n}</b>を、赤い軸のまわりに1回転させると、どんな立体になるかな？オレンジの図形を、指で回してみよう。`,`<b>${H.r}</b>ができました。このように、平面図形を軸のまわりに1回転させてできる立体を<b>回転体</b>、側面をつくる線を<b>母線</b>といいます。`,'半円を1回転させると、<b>球</b>ができました。平面図形を軸のまわりに1回転させてできる立体を<b>回転体</b>といいます。',`軸を<b>ふくむ</b>平面で切ると、切り口は<b>${H.a}</b>です。どの向きに切っても合同で、軸について<b>線対称</b>になります。`,`軸に<b>垂直な</b>平面で切ると、切り口はいつも<b>円</b>です。${M.s===2?'球は、どの向きに切っても切り口が円になります。':''}`],M.c?M.c+2:!full?0:M.s===2?2:1)};
inp('kzev',v=>{M.to=null;M.v[M.c]=v});$('kzego').onclick=()=>{if(M.v[0]>=99.9)M.v[0]=0;else M.to=1};
dragOn('kze1','kzeh',p=>{M.to=null;const c=camera(V.y,V.e),K=SH[M.s].k;let b=M.v[0],m=1e9;for(let d=-14;d<=14;d+=.4){const v=clamp(M.v[0]+d,0,100),q=scr(c(at(...K,v/100*2*Math.PI))),e=Math.hypot(q[0]-p.x,q[1]-p.y)+Math.abs(d)*.6;if(e<m){m=e;b=v}}M.v[0]=b>99.2?100:b});
animate($('kze1'),step);V.set(20,20);
parts.revolve={get:()=>({body:M.s,cut:M.c,val:[...M.v],view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.c=d.cut;M.v=[...d.val];V.set(...d.view)}M.to=null;W.stop();M.key='';setv('kzev',M.v[M.c],1);step(0)}};
}

/* ---- 6. 展開図 ---- */
{
// par：それぞれの面が、どの面につながって開くか（−1 は机に置いたままの底面）。立方体は11種類、三角柱は9種類、四角錐は8種類、三角錐は2種類
const SO=[
 {s:solid([...ringP(4,R2,-1,T4),...ringP(4,R2,1,T4)],[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),par:['020000','020002','020004','020030','020001','020010','020032','020104','020031','020034','023004'],op:[1,0,4,5,2,3]},
 {s:solid([...ringP(3,1.15,-1.1,T3),...ringP(3,1.15,1.1,T3)],[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]),par:['02000','02002','02003','02001','02022','02300','02023','02303','02340']},
 {s:solid([...ringP(4,R2,-.9,T4),[0,0,1.1]],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]),par:['00000','00001','00021','00101','00103','00023','00121','00123']},
 {s:solid([...ringP(3,1.35,-.7,T3),[0,0,1.35*R2-.7]],[[0,1,2],[0,1,3],[1,2,3],[2,0,3]]),par:['0000','0001']}];
const KA='アイウエオカキクケコサシスセソタ',NF='ABCDEF';
// 展開図の下ごしらえ。cls：開いたときに同じ点になる所の番号、out：まわりの辺（ア、イ…の順）
const make=(B,ptxt)=>{const{v,f,n}=B.s,par=[...ptxt].map((c,i)=>i?+c:-1),hinge=f.map((q,i)=>{if(!i)return null;const g=f[par[i]],s=q.filter(x=>g.includes(x)),o=v[s[0]],u=unit(sub(v[s[1]],o));return{s,o,u,t:Math.atan2(dot(crs(n[i],n[par[i]]),u),dot(n[i],n[par[i]]))}});
 const up={},find=k=>up[k]===undefined?k:find(up[k]);f.forEach((_,i)=>{if(i)for(const x of hinge[i].s){const a=find(i+':'+x),b=find(par[i]+':'+x);if(a!==b)up[a]=b}});
 const cut=[];f.forEach((q,i)=>q.forEach((a,j)=>{const b=q[(j+1)%q.length],h=k=>hinge[k]&&hinge[k].s.includes(a)&&hinge[k].s.includes(b);const g=f.findIndex((r,k)=>k!==i&&r.includes(a)&&r.includes(b));if(!(h(i)&&par[i]===g||h(g)&&par[g]===i))cut.push({f:i,a,b,A:find(i+':'+a),B:find(i+':'+b),g})}));
 // 1周ぶん、順につなぐ。左上の点をアにして、時計回りに名前をつける
 const at=(i,x,o)=>{let p=v[x];for(let k=i;k;k=par[k])p=rot(p,hinge[k].o,hinge[k].u,hinge[k].t*o);return p};
 const ps=k=>{const[i,x]=k.split(':').map(Number);return at(i,x,1)};const flat=f.flatMap((q,i)=>q.map(x=>at(i,x,1))),W=i=>Math.max(...flat.map(p=>p[i]))-Math.min(...flat.map(p=>p[i])),turn=W(1)>W(0)?90:0,cm=camera(turn,90);
 const sc=e=>{const p=cm(ps(e.A));return p[1]*2+p[0]},out=[cut.reduce((m,e)=>sc(e)<sc(m)-1e-6?e:m)];while(out.length<cut.length)out.push(cut.find(e=>e.A===out.at(-1).B));
 return{par,hinge,out,turn,at,lab:Object.fromEntries(out.map((e,i)=>[e.A,KA[i]])),pt:out.map(e=>({k:e.A,x:+e.A.split(':')[1],f:+e.A.split(':')[0]})),fs:Object.fromEntries(out.map(e=>[e.A,f.map((q,i)=>i).filter(i=>f[i].some(x=>find(i+':'+x)===e.A))]))}};
const M={s:0,n:0,o:1,to:null,mode:0,sel:0,seen:false,key:''},NT={};let H=null;
const net=()=>NT[M.s+'/'+M.n]??=make(SO[M.s],SO[M.s].par[M.n]);
const V=orbit('kzf1',(x,y)=>{if(!H)return;let k=-1,m=M.mode===1?46:40;const N=net();if(M.mode===2){const L=[...H.ord].reverse().find(i=>inside(x,y,H.P[i]));if(L===undefined)return;k=L}
 else(M.mode?N.pt:N.out).forEach((e,i)=>{const d=M.mode?Math.hypot(x-H.q(e.f,e.x)[0],y-H.q(e.f,e.x)[1]):near(x,y,H.q(e.f,e.a),H.q(e.f,e.b));if(d<m){m=d;k=i}});if(k>=0&&k!==M.sel){M.sel=k;M.seen=M.o<.02}});
V.lo=-90;V.hi=25;
const newNet=()=>{M.sel=0;M.seen=false;M.o=1;M.to=null;V.set(0,0)};
const mark=pick('kzfs',i=>{M.s=i;M.n=0;if(i&&M.mode===2)M.mode=0;newNet()}),markM=pick('kzfm',i=>{if(i===M.mode)return;M.mode=i;M.sel=0;M.seen=M.o<.02});
const step=dt=>{if(M.to!==null){const d=M.to-M.o,w=dt*.75;M.o=calm||Math.abs(d)<=w?M.to:M.o+Math.sign(d)*w;if(!V.on){V.vy=V.ve=0;V.y=ease(V.y,0,dt,4);V.e=ease(V.e,0,dt,4)}if(M.o===M.to)M.to=null}
 if(M.o<.02)M.seen=true;const k=[V.step(dt),M.s,M.n,M.o.toFixed(4),M.o%1===0,M.to,M.mode,M.sel,M.seen].join();if(k===M.key)return;M.key=k;
 const B=SO[M.s],{v,f}=B.s,N=net(),q=sm(M.o),cm=camera(mix(24,N.turn,q)+V.y,mix(24,90,q)+V.e),R=f.map((g,i)=>Object.fromEntries(g.map(x=>[x,cm(N.at(i,x,sm(M.o)))]))),al=R.flatMap(r=>Object.values(r)),X=al.map(p=>p[0]),Y=al.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),S=Math.min(108,520/(x1-x0),350/(y1-y0)),cx=(x0+x1)/2,cy=(y0+y1)/2,scr=p=>[310+(p[0]-cx)*S,216+(p[1]-cy)*S,p[2]];
 for(const r of R)for(const x in r)r[x]=scr(r[x]);const P=f.map((g,i)=>g.map(x=>R[i][x])),ord=f.map((_,i)=>i).sort((a,b)=>mid(P[a])[2]-mid(P[b])[2]);H={P,ord,q:(i,x)=>R[i][x]};
 const op=B.op?.[M.sel],lab=1-clamp((.75-M.o)*4,0,1);let o=card;
 for(const i of ord){const fr=front(P[i]),c=M.mode===2&&i===M.sel?'#f6b3ba':M.mode===2&&M.seen&&i===op?'#a9cbf5':fr?'#bfe3f5':'#fff3cf',m=mid(P[i]);o+=poly(P[i],c,`stroke="${INK}" stroke-width="3" stroke-linejoin="round" fill-opacity=".86"`);
  if(M.mode===2)o+=tx(m[0],m[1]+10,NF[i],M.sel===i?RC:M.seen&&i===op?BC:SB,30)}
 let say=0,a='',b='',c='';
 if(M.mode===0){const e=N.out[M.sel],g=N.out.find(z=>z!==e&&(z.a===e.a&&z.b===e.b||z.a===e.b&&z.b===e.a)),L=(z,x)=>N.lab[z.a===x?z.A:z.B];a=L(e,e.a)+L(e,e.b);b=L(g,e.a)+L(g,e.b);say=M.seen?1:0;
  if(M.seen)o+=seg(H.q(g.f,g.a),H.q(g.f,g.b),BC,9);o+=seg(H.q(e.f,e.a),H.q(e.f,e.b),RC,M.o<.05?6:9)}
 const dotC=(z,cc,r=11)=>{const p=H.q(z.f,z.x);return`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${cc}" stroke="#fff" stroke-width="3"/>`};
 if(M.mode===1){const e=N.pt[M.sel],G=N.pt.filter(z=>z!==e&&z.x===e.x);a=N.lab[e.k];b=G.map(z=>'点'+N.lab[z.k]).join(' と ');say=M.seen?G.length?3:4:2;N.pt.forEach(z=>{if(z!==e&&!(M.seen&&G.includes(z))&&lab>0)o+=`<g opacity="${lab.toFixed(2)}">${dotC(z,INK,6)}</g>`});if(M.seen)G.forEach(z=>o+=dotC(z,BC,12));o+=dotC(e,RC,M.o<.05?8:12)}
 if(M.mode===2){a=NF[M.sel];b=NF[op];say=M.seen?6:5}
 // ア、イ…の名前。組み立てていくと消える
 if(M.mode<2&&lab>0)o+=`<g opacity="${lab.toFixed(2)}">`+N.pt.map(z=>{const p=H.q(z.f,z.x);let w=[0,0];for(const i of N.fs[z.k]){const m=mid(P[i]),l=Math.hypot(p[0]-m[0],p[1]-m[1])||1;w=[w[0]+(p[0]-m[0])/l,w[1]+(p[1]-m[1])/l]}const l=Math.hypot(...w)||1;return tx(p[0]+w[0]/l*24,p[1]+w[1]/l*24+7,N.lab[z.k],INK,19)}).join('')+'</g>';
 $('kzf1').innerHTML=o+hint;mark(M.s);markM(M.mode);$('kzfm').children[2].disabled=!!M.s;setv('kzfo',Math.round(M.o*100));
 const up=(M.to??M.o)>.5;$('kzfgo').textContent=up?'組み立てて確かめる':'開く';$('kzfn').textContent=`別の開き方にする（${M.n+1}／${B.par.length}）`;
 stk('kzfsay',[`赤い<b>辺${a}</b>は、どの辺と重なるかな？予想してから、組み立てよう。`,`<span class="kzr">辺${a}</span> と重なるのは、<span class="kzb"><b>辺${b}</b></span> です。重なる辺は、もともと立体の<b>1本の辺</b>を切り開いたものなので、<b>同じ長さ</b>です。`,`赤い<b>点${a}</b>は、どの点と重なるかな？予想してから、組み立てよう。`,`<span class="kzr">点${a}</span> と重なるのは、<span class="kzb"><b>${b}</b></span> です。もともと、立体の<b>同じ頂点</b>でした。`,`<span class="kzr">点${a}</span> は、ほかのどの点とも<b>重なりません</b>。`,`<b>面${a}</b>と向かい合う面は、どれかな？予想してから、組み立てよう。`,`<span class="kzr">面${a}</span> と向かい合うのは、<span class="kzb"><b>面${b}</b></span> です。となりどうしの面は、向かい合いません。まっすぐ並んだ面では、<b>1つとばした面</b>が向かい合います。`],say)};
$('kzfgo').onclick=()=>{M.to=(M.to??M.o)>.5?0:1};$('kzfn').onclick=()=>{M.n=(M.n+1)%SO[M.s].par.length;newNet()};inp('kzfo',v=>{M.to=null;M.o=v/100});
animate($('kzf1'),step);
parts.net={get:()=>({body:M.s,kind:M.n,open:M.o,mode:M.mode,sel:M.sel,seen:M.seen,view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.n=d.kind;M.o=d.open;M.mode=d.mode;M.sel=d.sel;M.seen=d.seen;V.set(...d.view)}M.to=null;M.key='';setv('kzfo',M.o*100,1);step(0)}};
}

/* ---- 7. 最短のひも ---- */
{
// 展開図の上の点（よこ, たて）と、立体の上の点を対応させる。ひもの通る点は、折り目の上だけを動く
const BX=[1.9,1.3,1.9],PS=1.6,PH=2.1,CL=2.5,CR=CL/3,CH=Math.sqrt(CL*CL-CR*CR),r60=Math.PI/3;
const box=solid([[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]].map(p=>p.map((x,i)=>x*[BX[0],BX[1],BX[2]][i]/2)),[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]);
const pr=PS/Math.sqrt(3),tri=ringP(3,pr,0,-Math.PI/2-2*Math.PI/3).map(p=>[p[0],p[1]]),pri=solid([...tri.map(p=>[...p,PH/2]),...tri.map(p=>[...p,-PH/2])],[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]),con=turned([[0,-CH/2],[CR,-CH/2],[0,CH/2]]);
const flat=(L,H)=>{let s=0;const X=[0,...L.slice(1).map((p,i)=>s+=Math.hypot(p[0]-L[i][0],p[1]-L[i][1]))];return{X,H,to3([x,y]){let i=0;while(i<X.length-2&&x>X[i+1]+1e-9)i++;const t=(x-X[i])/(X[i+1]-X[i]);return[mix(L[i][0],L[i+1][0],t),mix(L[i][1],L[i+1][1],t),y-H/2]}}};
const F0=flat([[-BX[0]/2,-BX[1]/2],[BX[0]/2,-BX[1]/2],[BX[0]/2,BX[1]/2]],BX[2]),F1=flat([...tri,tri[0]],PH);
const K=[{S:box,F:F0,best:[1-BX[0]/(BX[0]+BX[1])],v:[32,20],nm:[['A','B','C'],['E','F','G']],m:80},{S:pri,F:F1,best:[2/3,1/3],v:[20,16],nm:[['A','B','C','A'],['D','E','F','D']],m:84},{S:con,best:[.5],v:[62,14],m:80}],pol=(r,a)=>[r*Math.sin(a),-r*Math.cos(a)];
const M={s:0,p:[.88,.3],to:null,key:''},V=orbit('kzg1');$('kzg1').innerHTML='<g></g>'+hit('kzgh1')+hit('kzgh2');
const mark=pick('kzgs',i=>{M.s=i;M.to=null;M.p=i===1?[.25,.85]:[.88,.3];V.set(...K[i].v)});
const okay=()=>K[M.s].best.every((b,i)=>Math.abs(M.p[i]-b)<.012);let NP=null;
const step=dt=>{const k0=K[M.s];if(M.to){let d=0;M.p=M.p.map((x,i)=>{const b=k0.best[i];if(b===undefined)return x;const y=calm||Math.abs(b-x)<.003?b:ease(x,b,dt,5);d+=Math.abs(y-b);return y});if(!d)M.to=null}
 const k=[V.step(dt),M.s,M.p.map(x=>x.toFixed(4))].join();if(k===M.key)return;M.key=k;const S=k0.S,c=camera(V.y,V.e),scr=place(150,186,k0.m),sc=p=>scr(c(p)),fr=S.n.map(n=>c(n)[2]>1e-4);let o=card+paint(S,c,scr,{op:.55}),N,way,L3=[],lab='';
 if(M.s<2){const{X,H,to3}=k0.F,w=X.at(-1),s=Math.min(270/w,240/H),x0=458-w*s/2,y0=186-H*s/2;N=p=>[x0+p[0]*s,y0+(H-p[1])*s];for(let i=0;i<X.length-1;i++)o+=poly([[X[i],0],[X[i+1],0],[X[i+1],H],[X[i],H]].map(N),'#fff3cf',`stroke="${INK}" stroke-width="3"`);
  way=[[0,H],...X.slice(1,-1).map((x,i)=>[x,M.p[i]*H]),[w,0]];const nb=way.map(p=>to3(p));for(let i=0;i<nb.length-1;i++)L3.push([nb[i],nb[i+1],fr[S.f.findIndex(q=>[i,i+1].every(j=>{const a=M.s?j%3:j,b=a+(M.s?3:4);return q.includes(a)&&q.includes(b)}))]]);
  X.forEach((x,i)=>{const a=N([x,H]),b=N([x,0]);lab+=tx(a[0],a[1]-12,k0.nm[0][i],INK,21)+tx(b[0],b[1]+28,k0.nm[1][i],INK,21)});const n=M.s?3:4,ct=sc([0,0,0]);S.v.forEach((p,i)=>{const q=sc(p),x=q[0]-ct[0],y=q[1]-ct[1],l=Math.hypot(x,y)||1;lab+=tx(q[0]+x/l*20,q[1]+y/l*20+7,'ABCDEFGH'[i],INK,21)});NP={y:y0,s:H*s,n}}
 else{const s=62,x0=458,y0=108;N=p=>[x0+p[0]*s,y0-p[1]*s];const arc=Array.from({length:25},(_,i)=>N(pol(CL,-r60+2*r60*i/24)));o+=poly([N([0,0]),...arc],'#fff3cf',`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`)+seg(N([0,0]),N(pol(CL,0)),GY,2.5,dash);
  const md=pol(M.p[0]*CL,0);way=[pol(CL,-r60),md,pol(CL,r60)];const t3=p=>{const r=Math.hypot(...p),a=Math.atan2(p[0],-p[1])*3;return[Math.sin(a)*r/3,-Math.cos(a)*r/3,CH/2-r*CH/CL]},T=[];for(let j=0;j<2;j++)for(let i=0;i<24;i++)T.push([0,1].map(d=>mix(way[j][d],way[j+1][d],i/24)));T.push(way[2]);const nz=CR/CL,nr=CH/CL;
  for(let i=0;i<48;i++){const m=T[i].map((x,d)=>(x+T[i+1][d])/2),a=Math.atan2(m[0],-m[1])*3;L3.push([t3(T[i]),t3(T[i+1]),c([Math.sin(a)*nr,-Math.cos(a)*nr,nz])[2]>0])}
  const A=sc(t3(way[0])),O=sc([0,0,CH/2]),a=N(way[0]),b=N(way[2]),oo=N([0,0]);o+=seg(O,sc(t3(pol(CL,0))),GY,2.5,dash);lab+=tx(A[0]+(A[0]<150?-14:14),A[1]+24,'A',INK,21)+tx(O[0],O[1]-12,'O',INK,21)+tx(a[0]-2,a[1]+28,'A',INK,21)+tx(b[0]+2,b[1]+28,'A',INK,21)+tx(oo[0],oo[1]-12,'O',INK,21);NP={y:y0,s:s*CL}}
 const good=okay(),cc=good?GC:RC;const vis=[],hid=[];L3.forEach(([p,q,f])=>(f?vis:hid).push([sc(p),sc(q)]));const J=L=>{let d='',e=null;for(const[p,q]of L){d+=(e&&Math.hypot(e[0]-p[0],e[1]-p[1])<.01?'L':'M'+f1(p[0])+' '+f1(p[1])+'L')+(d&&e&&Math.hypot(e[0]-p[0],e[1]-p[1])<.01?'':'')+f1(q[0])+' '+f1(q[1]);e=q}return d};
 o+=wire(J(hid),cc,4,'stroke-dasharray="2 9"')+wire(J(vis),cc,6);const W=way.map(N);o+=wire(pathD(W),cc,6)+lab;
 // ひもを1本にのばした長さ
 const len=P=>P.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0),mn=Math.hypot(way.at(-1)[0]-way[0][0],way.at(-1)[1]-way[0][1]),u=350/mn,l=len(way)*u;o+=tx(40,382,'ひもをのばすと',SB,17,'start')+seg([190,376],[190+Math.min(l*.8,400),376],cc,10)+seg([190+mn*u*.8,358],[190+mn*u*.8,394],GC,3)+tx(190+mn*u*.8,416,good?'いちばん短い！':'ここが、いちばん短いとき',GC,16);
 const kn=W.slice(1,-1);kn.forEach((p,i)=>{o+=knob(p,cc)+tx(p[0]+27,p[1]+7,'PQ'[i],cc,21);if(M.s<2){const q=sc(way[i+1]&&K[M.s].F.to3(way[i+1]));o+=spot(q,cc,8)}});
 $('kzg1').firstChild.innerHTML=o;atH('kzgh1',kn[0]);atH('kzgh2',kn[1]);mark(M.s);['kzgp','kzgq'].forEach((id,i)=>{setv(id,Math.round(M.p[i]*100))});$('kzgqb').style.visibility=M.s===1?'':'hidden';$('kzggo').disabled=good;
 stk('kzgsay',['Aから辺BFを通ってGまで、ひもをかけます。赤いひもが<b>いちばん短くなる</b>のは、点Pがどこにあるときかな？','Aから側面を1周してDまで、ひもをかけます。赤いひもが<b>いちばん短くなる</b>のは、点PとQがどこにあるときかな？','底面のAから側面を1周してAにもどるように、ひもをかけます。<b>いちばん短くなる</b>のは、どんなときかな？','展開図の上で、ひもが<b>一直線</b>になりました。立体の表面にかけたひもは、展開図で<b>まっすぐ</b>になるときに、いちばん短くなります。'],good?3:M.s)};
[['kzgp',0],['kzgq',1]].forEach(([id,i])=>inp(id,v=>{M.to=null;M.p[i]=v/100;if(Math.abs(M.p[i]-(K[M.s].best[i]??9))<.006)M.p[i]=K[M.s].best[i]}));$('kzggo').onclick=()=>M.to=1;
['kzgh1','kzgh2'].forEach((h,i)=>dragOn('kzg1',h,p=>{M.to=null;const t=(p.y-NP.y)/NP.s;let v=clamp(M.s<2?1-t:t,M.s<2?0:.12,1);const b=K[M.s].best[i];if(Math.abs(v-b)<.02)v=b;M.p[i]=v}));
animate($('kzg1'),step);V.set(...K[0].v);
parts.string={get:()=>({body:M.s,pq:[...M.p],view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.p=[...d.pq];V.set(...d.view)}M.to=null;M.key='';setv('kzgp',M.p[0]*100,1);setv('kzgq',M.p[1]*100,1);step(0)}};
}

/* ---- 8. 投影図 ---- */
{
// 奥の画面 y＝D、床の画面 z＝−H、右の画面 x＝W
const D=1.45,H=1.45,W=1.55,r=.85,RA=Math.PI/2,T=[[0,-.85],[.85,.6],[-.85,.6]],lie=S=>S.map(p=>[p[2],p[0],p[1]]),cy=turnV([[0,-r],[.66,-r],[.66,r],[0,r]]),g=1.12,four=(q,z)=>[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b])=>[a*q,b*q,z]);
const bx=(a,b,h)=>solid([...[[-a,-b],[a,-b],[a,b],[-a,b]].map(p=>[...p,h]),...[[-a,-b],[a,-b],[a,b],[-a,b]].map(p=>[...p,-h])],[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),wd=[[-.7,-.7],[.7,-.7],[.7,.7]],pq=ringP(4,r*R2,-r,T4);
const L=[['円柱',solid(...cy),[...four(.66,r),...four(.66,-r)],'長方形','円','長方形'],['三角柱',solid([...T.map(p=>[...p,r]),...T.map(p=>[...p,-r])],[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]),null,'長方形','三角形','長方形'],['四角錐',solid([...pq,[0,0,r]],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]),null,'三角形','正方形','三角形'],['円錐',turned([[0,-r],[r,-r],[0,r]]),[...four(r,-r),[0,0,r]],'三角形','円','三角形'],['球',turned(halfArc(r,16)),[...four(r,0),[0,0,r],[0,0,-r]],'円','円','円'],['直方体',bx(g,.7,.7),null,'長方形','長方形','長方形'],['横の三角柱',solid([...wd.map(p=>[-g,...p]),...wd.map(p=>[g,...p])],[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]),null,'長方形','長方形','三角形'],['横の円柱',solid(lie(turnV([[0,-g],[.7,-g],[.7,g],[0,g]])[0]),turnV([[0,-g],[.7,-g],[.7,g],[0,g]])[1]),lie([...four(.7,g),...four(.7,-g)]),'長方形','長方形','円']];
// 向き d から見た図の線。かくれた線のうち、見えている線と重なるものはのぞく
const look=(S,d,ax)=>{const fr=S.n.map(n=>dot(n,d)>1e-4),[a,b]=edges(S,fr),q=i=>ax.map(j=>S.v[i][j]),Z=e=>Math.hypot(...sub([...q(e[0]),0],[...q(e[1]),0]))>1e-6,v=a.filter(Z),h=b.filter(Z).filter(e=>!v.some(g=>[0,1].every(i=>near(...q(e[i]),q(g[0]),q(g[1]))<1e-3)));return[v,h].map(l=>chain(l).map(c=>c.map(i=>S.v[i])))};
const DR=L.map(l=>[look(l[1],[0,-1,0],[0,2]),look(l[1],[0,0,1],[0,1]),look(l[1],[-1,0,0],[1,2])]);
const M={s:0,side:false,o:0,to:null,key:''},V=orbit('kzh1'),mark=pick('kzhs',i=>M.s=i);V.lo=-18;V.hi=50;
const step=dt=>{if(M.to!==null){const d=M.to-M.o,w=dt*.7;M.o=calm||Math.abs(d)<=w?M.to:M.o+Math.sign(d)*w;if(!V.on){V.y=ease(V.y,0,dt,5);V.e=ease(V.e,0,dt,5);V.vy=V.ve=0}if(M.o===M.to)M.to=null}V.y=clamp(V.y,-24,45);
 const k=[V.step(dt),M.s,M.side,M.o.toFixed(4),M.o%1===0].join();if(k===M.key)return;M.key=k;const q=sm(M.o),[nm,S,ky,n1,n2,n3]=L[M.s],key=ky||S.v,c=camera(mix(28,0,q)+V.y*(1-q*.6),mix(24,0,q)+V.e*(1-q*.6)),fl=p=>rot([p[0],p[1],-H],[0,D,-H],[1,0,0],RA*q),sd=p=>rot([W,p[1],p[2]],[W,D,0],[0,0,1],RA*q),wl=p=>[p[0],D,p[2]];
 const f=-1.45,P1=[[-W,D,-H],[W,D,-H],[W,D,H],[-W,D,H]],P2=[[-W,f],[W,f],[W,D],[-W,D]].map(p=>fl(p)),P3=[[W,f,-H],[W,D,-H],[W,D,H],[W,f,H]].map(p=>sd(p)),scr=fit([...P1,...P2,...(M.side?P3:[])].map(c),112,560,392,310,214),sc=p=>scr(c(p)),ED=`stroke="${GY}" stroke-width="2"`;
 let o=card+poly(P1.map(sc),'#e3f1fa',ED)+poly(P2.map(sc),'#eef6df',ED)+(M.side?poly(P3.map(sc),'#fdeee0',ED):'');
 const dr=(d,t,col)=>{const w=g=>g.map(l=>pathD(l.map(p=>sc(t(p))))).join('');return wire(w(d[1]),col,2.8,'stroke-dasharray="3 8"')+wire(w(d[0]),col,4)};
 const fade=clamp(1-M.o*2.2,0,1),ray=(t,col)=>{const u=new Set();return key.map(p=>{const a=sc(p),b=sc(t(p)),h=f1(b[0])+f1(b[1]);if(u.has(h))return'';u.add(h);return seg(a,b,col,2,'stroke-dasharray="1 7"')}).join('')};
 o+=dr(DR[M.s][0],wl,BC)+dr(DR[M.s][1],fl,GC)+(M.side?dr(DR[M.s][2],sd,OC):'');
 if(fade>0)o+=`<g opacity="${fade.toFixed(2)}">${ray(wl,BC)+ray(fl,GC)+(M.side?ray(sd,OC):'')+paint(S,c,scr,{op:.8})+(M.s===4?hoop(c,scr,r,0,INK,2):'')}</g>`;
 // 開いたあと、上下の図のはしがそろっていることを点線で示す
 const gg=clamp((M.o-.9)*10,0,1);if(gg>0){const xs=S.v.map(p=>p[0]),zs=S.v.map(p=>p[2]),e=[Math.min(...xs),Math.max(...xs)];o+=`<g opacity="${gg.toFixed(2)}">`+e.map(x=>seg(sc([x,D,Math.min(...zs)]),sc(fl([x,Math.max(...S.v.map(p=>p[1]))])),RC,2.5,'stroke-dasharray="2 8"')).join('')+(M.side?[Math.min(...zs),Math.max(...zs)].map(z=>seg(sc([e[1],D,z]),sc(sd([0,Math.max(...S.v.map(p=>p[1])),z])),RC,2.5,'stroke-dasharray="2 8"')).join(''):'')+'</g>'}
 const t1=sc([-W+.08,D,H-.2]),t2=sc(fl([-W+.08,f+.12])),t3=sc(sd([0,D-.08,H-.2]));o+=tx(t1[0]+4,t1[1]+6,'立面図',BC,20,'start')+tx(t2[0]+4,t2[1]-2,'平面図',GC,20,'start')+(M.side?tx(t3[0]+(M.o>.5?4:-4),t3[1]+6,'側面図',OC,20,M.o>.5?'start':'end'):'');
 $('kzh1').innerHTML=o+hint;mark(M.s);const up=(M.to??M.o)<.5;$('kzhgo').textContent=up?'画面を開いて平らにする':'画面をもとに戻す';$('kzhsd').textContent=M.side?'側面図をかくす':'側面図も見る';press($('kzhsd'),M.side);setv('kzho',Math.round(M.o*100));
 put('kzhcell',[['立面図<br>（真正面から）',n1,'kzb'],['平面図<br>（真上から）',n2,'kzg'],['側面図<br>（真横から）',M.side?n3:'？','kzo']].map(([a,b,x])=>`<div class="${x}">${a}<b style="font-size:20px">${b}</b></div>`).join(''));
 stk('kzhsay',['<b>立面図</b>は真正面から、<b>平面図</b>は真上から見た図です。画面を開いて平らにすると、2つを組にした<b>投影図</b>になります。','上に立面図、下に平面図がならびました。対応する点は、赤い点線のように<b>たてにそろいます</b>。見えない辺は、点線でかきます。','この立体は、<b>立面図も平面図も長方形</b>です。直方体・横の三角柱・横の円柱は、この2つだけでは区別できません。<b>側面図</b>も見てみよう。','直方体・横の三角柱・横の円柱は、立面図と平面図では区別できませんが、<b>側面図</b>を見ると、どの立体か分かります。'],M.s>4?(M.side?3:2):M.o>.9?1:0)};
$('kzhgo').onclick=()=>M.to=(M.to??M.o)<.5?1:0;$('kzhsd').onclick=()=>M.side=!M.side;inp('kzho',v=>{M.to=null;M.o=v/100});
animate($('kzh1'),step);V.set(0,0);
parts.projection={get:()=>({body:M.s,side:M.side,open:M.o,view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.side=d.side;M.o=d.open;V.set(...d.view)}M.to=null;M.key='';setv('kzho',M.o*100,1);step(0)}};
}

/* ---- 9. 角柱・円柱の表面積 ---- */
// 側面を1枚ずつ（円柱は細い帯を48枚）つなげて開く。面は 側面 0〜n−1、上の底面 n、下の底面 n＋1
const roll=(base,h)=>{const n=base.length,I=base.map((_,i)=>i),S=solid([...base.map(p=>[...p,h/2]),...base.map(p=>[...p,-h/2])],[...I.map(i=>[i,(i+1)%n,(i+1)%n+n,i+n]),I,I.map(i=>i+n)]),R=n>4?n/2:n===4?2:1;const par=[...I.map(i=>i?i<=R?i-1:(i+1)%n:-1),0,0];return{S,n,par,...hinges(S,par)}},joined=(B,i,g)=>B.par[i]===g||B.par[g]===i;
const openAt=(B,o)=>B.S.f.map((q,i)=>Object.fromEntries(q.map(x=>[x,B.at(i,x,o)])));
{
const M={s:2,h:6,b:3,o:0,to:null,key:'',bk:''},V=orbit('kzi1'),mark=pick('kzis',i=>{M.s=i;okH(0)});V.lo=-50;V.hi=60;let B=null;
// 四角錐では、側面の三角形の高さ h が、底面の1辺の半分より長くないと立体にならない
const okH=hs=>{if(M.s!==3||M.h>M.b/2)return;if(hs){M.b=2*M.h-1;setv('kzib',M.b,1)}else{M.h=Math.floor(M.b/2)+1;setv('kzih',M.h,1)}};
const tent=(b,l)=>{const a=b/2,z=Math.sqrt(l*l-a*a),S=solid([[-a,-a,0],[a,-a,0],[a,a,0],[-a,a,0],[0,0,z]],[[0,1,4],[1,2,4],[2,3,4],[3,0,4],[0,1,2,3]]),par=[4,4,4,4,-1];return{S,n:4,par,z,...hinges(S,par)}};
const pyLines=(c,scr,P,q)=>{const b=M.b,top=scr(c(B.at(0,4,q))),ft=scr(c([0,-b/2,0])),ce=scr(c([0,0,0])),ap=scr(c([0,0,B.z])),f=clamp(1-M.o*2.5,0,1),g=clamp((M.o-.85)*8,0,1);let o='';
 if(f>0)o+=`<g opacity="${f.toFixed(2)}">${seg(ap,ce,OC,5,'stroke-dasharray="10 8"')+seg(ce,ft,GY,2.5,dash)}</g>`;o+=seg(top,ft,GC,6);
 if(f>.9)o+=tx(ft[0]+(top[0]-ft[0])*.45+14,ft[1]+(top[1]-ft[1])*.45,'側面の三角形の高さ',GC,18,'start')+tx(ce[0]-12,ce[1]+(ap[1]-ce[1])*.42,'立体の高さ',OC,18,'end');
 if(g>0&&Math.abs(V.y)+Math.abs(V.e)<6){const m=mid(P[4]),s=mid(P[1]);o+=`<g opacity="${g.toFixed(2)}">${tx(top[0]+(ft[0]-top[0])*.6+12,top[1]+(ft[1]-top[1])*.35,M.h+' cm',GC,20,'start')+tx(m[0],m[1]+8,'底面',OC,20)+tx(s[0],s[1]+8,'側面',BC,20)+tx(Math.min(...P[4].map(p=>p[0]))-6,ft[1]+24,b+' cm',INK,18,'end')}</g>`}return o};
const step=dt=>{if(M.to!==null){const d=M.to-M.o,w=dt*.6;M.o=calm||Math.abs(d)<=w?M.to:M.o+Math.sign(d)*w;if(!V.on){V.y=ease(V.y,0,dt,5);V.e=ease(V.e,0,dt,5);V.vy=V.ve=0}if(M.o===M.to)M.to=null}
 const k=[V.step(dt),M.s,M.h,M.b,M.o.toFixed(4),M.o%1===0].join();if(k===M.key)return;M.key=k;const h=M.h,b=M.b,bk=[M.s,h,b].join(),rd=M.s===2;
 if(bk!==M.bk){M.bk=bk;B=M.s===3?tent(b,h):roll(M.s===0?[[-b/2,-b/2],[b/2,-b/2],[b/2,b/2],[-b/2,b/2]]:M.s===1?[[-2,-1.5],[2,-1.5],[2,1.5]]:ringP(48,b,0,-Math.PI/2-Math.PI/48).map(p=>[p[0],p[1]]),h)}
 const{S,n}=B,py=M.s===3,q=sm(M.o),c=camera(mix(24,0,q)+V.y,mix(22,py?90:0,q)+V.e),T=openAt(B,q),cr=T.map(r=>{const o={};for(const x in r)o[x]=c(r[x]);return o}),scr=fit(cr.flatMap(r=>Object.values(r)),250/Math.max(h,b*2),470,330,310,212),P=S.f.map((f,i)=>f.map(x=>scr(cr[i][x]))),fr=P.map(front),ord=S.f.map((_,i)=>i).sort((i,j)=>mid(P[i])[2]-mid(P[j])[2]);
 let o=card;
 for(const i of ord){const cap=i>=n,col=cap?(fr[i]?'#ffe08a':'#fff0bf'):fr[i]?'#bfe3f5':'#e2f2fa',f=S.f[i];o+=poly(P[i],col,`opacity=".93" stroke="${cap||!rd?'none':col}" stroke-width="1.2"`);
  f.forEach((x,j)=>{const y=f[(j+1)%f.length],rim=!py&&(cap||(x<n)===(y<n)),p=P[i][j],w=P[i][(j+1)%f.length];if(rim)o+=seg(p,w,RC,cap?4:4.5);else{const g=S.f.findIndex((r,m)=>m!==i&&m<n&&r.includes(x)&&r.includes(y)),jn=joined(B,i,g);if(!rd||!jn||fr[i]!==fr[g])o+=seg(p,w,INK,3)}})}
 if(py)o+=pyLines(c,scr,P,q);const pi=(v)=>v===1?'π':v+'π',L=M.s===0||py?b*4:M.s===1?12:2*b,A=M.s===0||py?b*b:M.s===1?6:b*b,u=rd?'π':'',L2=rd?pi(L):L,A2=rd?pi(A):A,SA=py?2*b*h:h*L,TT=SA+(py?1:2)*A,al=clamp((M.o-.85)*8,0,1);
 if(al>0&&!py){const all=P.slice(0,n).flat(),x0=Math.min(...all.map(p=>p[0])),x1=Math.max(...all.map(p=>p[0])),y0=Math.min(...all.map(p=>p[1])),y1=Math.max(...all.map(p=>p[1])),cx=P[n].map(p=>p[0]),R=Math.max(...cx);if(Math.abs(V.y)+Math.abs(V.e)<6)o+=`<g opacity="${al.toFixed(2)}">${tx(x1+8,(y0+y1)/2+7,h+' cm',INK,20,'start')}${tx(Math.min(R+14,440),y1+30,`底面の周 ${L2} cm`,RC,20,'start')}${tx(x0+(P[0][0][0]-x0)/2,(y0+y1)/2+8,'側面',BC,22)}${[n,n+1].map(i=>{const m=mid(P[i]);return tx(m[0],m[1]+8,'底面',OC,20)}).join('')}</g>`}
 $('kzi1').innerHTML=o+hint;mark(M.s);const up=(M.to??M.o)<.5;$('kzigo').textContent=up?'切り開く':'組み立てる';setv('kzio',Math.round(M.o*100));
 put('kzihl',`${py?'側面の三角形の高さ':'高さ'} <output>${h} cm</output>`);put('kzibl',M.s===1?'底面は、3辺が 3cm・4cm・5cm の直角三角形':`${rd?'底面の半径':'底面の正方形の1辺'} <output>${b} cm</output>`);$('kzib').disabled=M.s===1;$('kzib').style.opacity=M.s===1?.35:'';
 put('kzieq',`<span class="kzb">側面積</span>　${py?`${frac(1,2)} × ${b} × ${h} × 4`:`${h} × ${L2}`} ＝ <b>${rd?pi(SA):SA}</b><br><span class="kzo">底面積</span>　${M.s===0||py?`${b} × ${b}`:M.s===1?frac(1,2)+' × 3 × 4':`π × ${b}²`} ＝ <b>${A2}</b><br>表面積　${rd?pi(SA):SA} ＋ ${A2}${py?'':' × 2'} ＝ <b>${rd?pi(TT):TT}</b> <small>cm²</small>`);
 stk('kzisay',['赤い線は、<b>底面のまわりの長さ</b>です。切り開くと、側面はどんな形になるかな？','側面は<b>長方形</b>になりました。たては柱の<b>高さ</b>、横は<b>底面の周の長さ</b>（赤い線）と同じです。だから、<b>側面積 ＝ 高さ × 底面の周の長さ</b>。表面積は、底面2つ分もたします。','角錐の底面は<b>1つ</b>です。緑は<b>側面の三角形の高さ</b>、オレンジは<b>立体の高さ</b>。表面積に使うのは、どちらかな？','側面は、合同な<b>二等辺三角形が4つ</b>です。面積に使うのは、緑の<b>側面の三角形の高さ</b>。オレンジの立体の高さは、<b>体積</b>を求めるときに使います。'],(M.o>.5?1:0)+(py?2:0))};
$('kzigo').onclick=()=>M.to=(M.to??M.o)<.5?1:0;inp('kzio',v=>{M.to=null;M.o=v/100});inp('kzih',v=>{M.h=v;okH(1)});inp('kzib',v=>{M.b=v;okH(0)});
animate($('kzi1'),step);V.set(0,0);
parts.surface={get:()=>({body:M.s,high:M.h,base:M.b,open:M.o,view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.h=d.high;M.b=d.base;M.o=d.open;V.set(...d.view)}M.to=null;M.key='';setv('kzih',M.h,1);setv('kzib',M.b,1);setv('kzio',M.o*100,1);step(0)}};
}

/* ---- 10. 円錐の側面 ---- */
{
const N=48,M={l:6,r:2,o:0,to:null,key:'',bk:''},V=orbit('kzj1');V.lo=-60;V.hi=60;let B=null;
const step=dt=>{if(M.to!==null){const d=M.to-M.o,w=dt*.6;M.o=calm||Math.abs(d)<=w?M.to:M.o+Math.sign(d)*w;if(!V.on){V.y=ease(V.y,0,dt,5);V.e=ease(V.e,0,dt,5);V.vy=V.ve=0}if(M.o===M.to)M.to=null}
 const k=[V.step(dt),M.l,M.r,M.o.toFixed(4),M.o%1===0].join();if(k===M.key)return;M.key=k;const{l,r}=M,bk=l+'/'+r;
 if(bk!==M.bk){M.bk=bk;const h=Math.sqrt(l*l-r*r),I=Array.from({length:N},(_,i)=>i),S=solid([...ringP(N,r,-h/2,-Math.PI/2-Math.PI/N),[0,0,h/2]],[...I.map(i=>[i,(i+1)%N,N]),I]),par=[...I.map(i=>i?i<=N/2?i-1:(i+1)%N:-1),0];B={S,n:N,par,...hinges(S,par)}}
 const{S,n}=B,q=sm(M.o),e1=Math.asin(S.n[0][2])*180/Math.PI,c=camera(mix(20,0,q)+V.y,mix(16,e1,q)+V.e),cr=openAt(B,q).map(o=>{const z={};for(const x in o)z[x]=c(o[x]);return z}),scr=fit(cr.flatMap(o=>Object.values(o)),270/Math.max(l,r*2),470,366,310,212),P=S.f.map((f,i)=>f.map(x=>scr(cr[i][x]))),fr=P.map(front),ord=S.f.map((_,i)=>i).sort((i,j)=>mid(P[i])[2]-mid(P[j])[2]);
 let o=card;for(const i of ord){const cap=i===n,col=cap?(fr[i]?'#ffe08a':'#fff0bf'):fr[i]?'#bfe3f5':'#e2f2fa',f=S.f[i];o+=poly(P[i],col,`opacity=".93" stroke="${cap?'none':col}" stroke-width="1.2"`);
  f.forEach((x,j)=>{const y=f[(j+1)%f.length],p=P[i][j],w=P[i][(j+1)%f.length];if(cap||x!==N&&y!==N)o+=seg(p,w,RC,4.5);else{const g=S.f.findIndex((z,m)=>m!==i&&m<n&&z.includes(x)&&z.includes(y));if(!joined(B,i,g)||fr[i]!==fr[g])o+=seg(p,w,INK,3)}})}
 const a=360*r/l,al=clamp((M.o-.85)*8,0,1);
 if(al>0&&Math.abs(V.y)+Math.abs(V.e)<6){const ap=scr(cr[0][N]),s=scr.s,R=Math.min(46,l*s*.3),arc=Array.from({length:41},(_,i)=>{const t=(-a/2+a*i/40)*Math.PI/180;return[ap[0]+R*Math.sin(t),ap[1]+R*Math.cos(t)]}),h=a/2*Math.PI/180,m=mid(P[n]),lx=[ap[0]+l*s*.55*Math.sin(h),ap[1]+l*s*.55*Math.cos(h)];
  o+=`<g opacity="${al.toFixed(2)}">${wire(pathD(arc),GC,4)+tx(ap[0],ap[1]+R+24,a+'°',GC,24)+(a>180?tx(Math.min(500,ap[0]+l*s*Math.sin(h)+12),ap[1]+l*s*Math.cos(h)-4,`母線 ${l} cm`,INK,19,'start'):tx(lx[0]+Math.cos(h)*12+4,lx[1]-Math.sin(h)*16,`母線 ${l} cm`,INK,19,'start'))+seg(m,P[n][30],OC,3)+tx(m[0]+(P[n][30][0]-m[0])*.5,m[1]+(P[n][30][1]-m[1])*.5+(r*s>26?-8:-14),r+' cm',OC,18)}</g>`}
 $('kzj1').innerHTML=o+hint;const up=(M.to??M.o)<.5;$('kzjgo').textContent=up?'切り開く':'組み立てる';setv('kzjo',Math.round(M.o*100));$('kzjlo').textContent=l+' cm';$('kzjro').textContent=r+' cm';setv('kzjl',l);setv('kzjr',r);
 const p=v=>v===1?'π':v+'π';put('kzjeq',`<span class="kzg">中心角</span>　360° × ${frac(r,l)} ＝ <b class="kzg">${a}°</b><br><span class="kzb">側面積</span>　π × ${l}² × ${frac(r,l)} ＝ <b>${p(l*r)}</b><br>表面積　${p(l*r)} ＋ π × ${r}² ＝ <b>${p(l*r+r*r)}</b> <small>cm²</small>`);
 stk('kzjsay',['母線にそって切り開くと、円錐の側面はどんな形になるかな？赤い線は、<b>底面の円周</b>と重なる所です。',`側面は、半径が<b>母線の長さ</b>の<b>おうぎ形</b>です。おうぎ形の弧（赤）と底面の円周（赤）は同じ長さなので、半径${l}cmの円の ${frac(r,l)}、つまり ${frac('底面の半径','母線')} 倍になります。`],M.o>.5?1:0)};
$('kzjgo').onclick=()=>M.to=(M.to??M.o)<.5?1:0;inp('kzjo',v=>{M.to=null;M.o=v/100});inp('kzjl',v=>{M.l=v;if(M.r>v-1){M.r=v-1;setv('kzjr',M.r,1)}});inp('kzjr',v=>{M.r=v;if(M.l<v+1){M.l=Math.ceil((v+1)/2)*2;setv('kzjl',M.l,1)}});
animate($('kzj1'),step);V.set(0,0);
parts.conenet={get:()=>({gen:M.l,rad:M.r,open:M.o,view:[V.y,V.e]}),start:d=>{if(d){M.l=d.gen;M.r=d.rad;M.o=d.open;V.set(...d.view)}M.to=null;M.key='';setv('kzjl',M.l,1);setv('kzjr',M.r,1);setv('kzjo',M.o*100,1);step(0)}};
}

/* ---- 11. 錐と球の体積 ---- */
{
// n：注ぎ終わった回数、u：上の容器に残っている割合、ph：0 止まっている、1 水を入れている、2 注いでいる
const WC='#4fa9e8',M={s:0,r:3,h:6,n:0,u:1,ph:0,st:0,z:0,key:''},V=orbit('kzk1'),mark=pick('kzks',i=>{M.s=i;zero()});V.lo=0;V.hi=50;
const zero=()=>{M.n=0;M.u=1;M.ph=0;M.st=0;M.z=0},H=()=>M.s>1?2*M.r:M.h,cap=()=>M.s===2?1:3,part=()=>M.s===2?2/3:1/3;
const N=()=>M.s===1?4:48,PH=T4,pris=(r,a,b)=>{const n=N(),R=n===4?r/2*R2:r,I=Array.from({length:n},(_,i)=>i);return solid([...ringP(n,R,a,PH),...ringP(n,R,b,PH)],[I,I.map(i=>i+n),...I.map(i=>[i,(i+1)%n,(i+1)%n+n,i+n])])},tip=(r,a,b)=>{const n=N(),R=n===4?r/2*R2:r,I=Array.from({length:n},(_,i)=>i);return solid([...ringP(n,R,b,PH),[0,0,a]],[I,...I.map(i=>[i,(i+1)%n,n])])};
// 球の中の水の深さ（体積の割合 u から）
const deep=(u,r)=>{let a=0,b=2*r;for(let i=0;i<30;i++){const d=(a+b)/2;if(d*d*(3*r-d)/(4*r*r*r)<u)a=d;else b=d}return(a+b)/2};
const ballW=(r,z,u)=>{const d=deep(u,r),L=[[0,z]];for(let i=1;i<=14;i++){const y=d*i/14;L.push([Math.sqrt(Math.max(0,r*r-(y-r)**2)),z+y])}L.push([0,z+d]);return turned(L)};
// 球の表面を、同じ高さのまま円柱の側面へうつす（u：0〜1）→ 側面を切り開く（u：1〜2）。高さで6等分、まわりを20等分したますは、どれも面積が同じ
const BD=6,SU=4,LN=40,GR=[];for(let b=0;b<BD;b++){const a0=Math.asin(-1+2*b/BD),a1=Math.asin(-1+2*(b+1)/BD);for(let s=0;s<SU;s++)for(let l=0;l<LN;l++)GR.push([mix(a0,a1,s/SU),mix(a0,a1,(s+1)/SU),l,b,s])}
const skin=(f,l,u)=>{const t=Math.min(1,u),o=Math.max(0,u-1),z=Math.sin(f),R=mix(Math.cos(f),1,sm(t)),a=(l/LN*2-1)*Math.PI;if(o<=0)return[R*Math.sin(a),-R*Math.cos(a),z];const w=Math.max(1e-3,1-sm(o)),k=1/w;return[k*Math.sin(a*w),-k*Math.cos(a*w)+k-1,z]};
const HI=(b,l)=>(l>>1)===10&&(b===5||b===3);
const toSide=dt=>{if(M.z!==M.st){const d=M.st-M.z,w=dt*.55;M.z=calm||Math.abs(d)<=w?M.st:M.z+Math.sign(d)*w;if(M.z>1&&!V.on){V.y=ease(V.y,0,dt,4);V.e=ease(V.e,0,dt,4);V.vy=V.ve=0}}
 const k=['b',V.step(dt),M.r,M.st,M.z.toFixed(4),M.z%1===0].join();if(k===M.key)return;M.key=k;const r=M.r,u=M.z,o1=Math.max(0,u-1),c=camera(V.y,mix(16,0,sm(o1))+V.e),A=GR.map(g=>[[g[0],g[2]],[g[0],g[2]+1],[g[1],g[2]+1],[g[1],g[2]]].map(([f,l])=>c(skin(f,l,u)))),cyl=turned([[0,-1],[1,-1],[1,1],[0,1]]),scr=fit(o1>0?A.flat():cyl.v.map(c),130,470,300,310,205);
 let o=card;if(!o1)o+=paint(cyl,c,scr,{op:.12,lc:GY,lw:2});const L=A.map((q,i)=>[q.map(scr),q[0][2]+q[2][2],GR[i]]).sort((a,b)=>a[1]-b[1]);
 for(const[P,,[,,l,b,s]]of L){const f=front(P),h=HI(b,l),col=h?(f?'#ff9f43':'#ffd9b0'):(b+(l>>1))%2?(f?'#8fcdec':'#d5eaf5'):(f?'#c9e9f8':'#eaf5fb');o+=poly(P,col,`stroke="${col}" stroke-width="1"`);if(h){if(l%2===0)o+=seg(P[0],P[3],INK,2);else o+=seg(P[1],P[2],INK,2);if(!s)o+=seg(P[0],P[1],INK,2);if(s===SU-1)o+=seg(P[3],P[2],INK,2)}}
 if(u<.02)o+=paint(turned(halfArc(1,20)),c,scr,{op:0,hid:false});const g=clamp((u-1.85)*8,0,1);
 if(g>0&&Math.abs(V.y)+Math.abs(V.e)<6){const X=L.flatMap(q=>q[0]),x0=Math.min(...X.map(p=>p[0])),x1=Math.max(...X.map(p=>p[0])),y0=Math.min(...X.map(p=>p[1])),y1=Math.max(...X.map(p=>p[1]));o+=`<g opacity="${g.toFixed(2)}">${poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],'none',`stroke="${INK}" stroke-width="3"`)+tx(310,y1+32,`底面の円周 ${2*r}π cm`,RC,21)+tx(310,y0-16,`たては球の直径 ${2*r} cm`,INK,21)}</g>`}
 $('kzk1').innerHTML=o+hint;mark(3);$('kzkgo').disabled=u!==M.st;$('kzkgo').textContent=u!==M.st?'動いています…':['円柱の側面へうつす','側面を切り開く','球に戻す'][M.st];
 $('kzkro').textContent=r+' cm';$('kzkho').textContent=2*r+' cm';put('kzkrl','球の半径');$('kzkh').disabled=true;$('kzkh').style.opacity=.35;setv('kzkr',r);
 put('kzkeq',`円柱の側面積　${2*r} × ${2*r}π ＝ <b>${4*r*r}π</b><br><span class="kzb">球の表面積</span>　4 × π × ${r}² ＝ <b class="kzb">${4*r*r}π</b> <small>cm²</small>`);
 say([6,7,8][u>1.85?2:u>.95?1:0])};
const step=dt=>{if(M.s===3)return toSide(dt);if(M.ph===1){M.u=calm?1:Math.min(1,M.u+dt*2.2);if(M.u>=1)M.ph=2}else if(M.ph===2){M.u=calm?0:Math.max(0,M.u-dt*.42);if(M.u<=0){M.u=0;M.ph=0;M.n++}}
 const k=[V.step(dt),M.s,M.r,M.h,M.n,M.u.toFixed(4),M.u%1===0,M.ph].join();if(k===M.key)return;M.key=k;const h=H(),r=M.r,gp=h*.12,s=Math.min(178/h,130/r*(M.s===1?1.5:1)),f=(M.n+(M.ph===2?1-M.u:0))*part(),lv=f*h,c=camera((M.s===1?22:0)+V.y,12+V.e),off=gp/2+h,scr=p=>[330+p[0]*s,212+(p[1]+0)*s,p[2]],mv=p=>[p[0],p[1],p[2]-off],shift=S=>({...S,v:S.v.map(mv)}),ball=M.s===2;$('kzkh').disabled=ball;
 let o=card;const glass={f:'#d9edf7',op:.35,hid:false,lw:3},wat={f:WC,op:.62,hid:false,line:false};
 // 下の柱
 const tank=shift(pris(r,0,h));if(lv>1e-3)o+=paint(shift(pris(r,0,lv)),c,scr,{...wat,face:i=>i===1?'#8ccbf5':WC});
 const cup=ball?(()=>{const S=turned(halfArc(r,18,h+gp+r));return shift(S)})():shift(tip(r,h+gp,2*h+gp)),z0=h+gp;
 if(M.ph===2&&M.u>.002){const a=scr(c(mv([0,0,z0]))),b=scr(c(mv([0,0,lv])));o+=seg(a,b,WC,8,'opacity=".85"')}
 o+=paint(tank,c,scr,glass);
 // 1/3 ごとの目もり
 const mx=p=>scr(c(mv(p)));for(const[i,t]of[[1,'1/3'],[2,'2/3']]){const z=h*i/3,n=N(),L=ringP(n===4?4:64,n===4?r/2*R2:r,z,PH),fr=L.map(p=>p[0]*Math.sin(((M.s===1?22:0)+V.y)*Math.PI/180)+p[1]*Math.cos(((M.s===1?22:0)+V.y)*Math.PI/180)<=1e-6),Q=L.map(mx);let d='';L.forEach((_,j)=>{const g=(j+1)%L.length;if(fr[j]||fr[g])if(n>4?fr[j]&&fr[g]:1)d+=`M${f1(Q[j][0])} ${f1(Q[j][1])}L${f1(Q[g][0])} ${f1(Q[g][1])}`});o+=wire(d,GY,2,n>4?'':'stroke-dasharray="6 6"');const x=Math.max(...Q.map(q=>q[0])),y=Q.reduce((a,q)=>q[0]>x-1?q[1]:a,0);o+=tx(x+12,y+7,t,SB,19,'start')}
 if(M.u>.002)o+=paint(shift(ball?ballW(r,z0,M.u):tip(r*Math.cbrt(M.u),z0,z0+h*Math.cbrt(M.u))),c,scr,{...wat,face:i=>!ball&&i===0?'#8ccbf5':WC});o+=paint(cup,c,scr,glass);
 const nm=['円錐','四角錐','球'][M.s],cy=M.s===1?'四角柱':'円柱',lb=mx([0,0,z0+h*.6]),l2=mx([0,0,h*.5]);o+=tx(108,lb[1],nm,INK,24)+tx(108,l2[1],cy,INK,24)+tx(108,l2[1]+28,ball?'（高さは球の直径）':'（底面と高さが同じ）',SB,15);
 $('kzk1').innerHTML=o+hint;mark(M.s);const full=M.n>=cap();$('kzkgo').disabled=!!M.ph;$('kzkgo').textContent=full&&!M.ph?'はじめから':M.ph?'注いでいます…':M.n?`${M.n+1}杯目を注ぐ`:'水を注ぐ';
 $('kzkro').textContent=r+' cm';$('kzkho').textContent=h+' cm';put('kzkrl',['底面の半径','底面の1辺','球の半径'][M.s]);$('kzkh').disabled=ball;$('kzkh').style.opacity=ball?.35:'';setv('kzkr',r);if(!ball)setv('kzkh',M.h);
 const g=(a,b)=>a%b===0?a/b:frac(a,b),pi=M.s===1?'':'π',one=M.s===1?r*r*h:r*r*h,vA=ball?g(4*r**3,3):g(one,3),x1=v=>v===1&&pi?'':v;
 put('kzkeq',`${cy}　${M.s===1?`${r}² × ${h}`:`π × ${r}² × ${h}`} ＝ <b>${x1(one)}${pi}</b><br><span class="kzb">${nm}</span>　${ball?`${frac(4,3)} × π × ${r}³`:`${frac(1,3)} × ${M.s===1?'':'π × '}${r}² × ${h}`} ＝ <b class="kzb">${x1(vA)}${pi}</b> <small>cm³</small>`);
 M.txt=[`${nm}と、底面も高さも同じ${cy}です。${nm}いっぱいの水は、${cy}のどこまで入るかな？予想してから注ごう。`,`${nm}1杯で、${cy}の ${frac(1,3)} まで入りました。あと何杯でいっぱいになるかな？`,`${nm}2杯で、${cy}の ${frac(2,3)} まで入りました。`,`ちょうど3杯でいっぱいになりました。底面と高さが同じとき、錐の体積は<b>柱の体積の ${frac(1,3)}</b> です。`,'球がぴったり入る円柱です。球いっぱいの水は、円柱のどこまで入るかな？予想してから注ごう。',`円柱の ${frac(2,3)} まで入りました。球の体積は、<b>ぴったり入る円柱の体積の ${frac(2,3)}</b> です。球の表面積は 4πr² で、この円柱の<b>側面積と同じ</b>です。`];say(ball?(M.n?5:4):Math.min(3,M.n))};
const say=k=>stk('kzksay',[...(M.txt||['','','','','','']),'球の表面を、色のついた「ます」に分けました。どのますも<b>面積は同じ</b>です。ぴったり入る円柱の側面へ、横にまっすぐうつしてみよう。','上や下のほうのますは、横にのびた分だけ、たてがちぢみます。うつす前とあとで、どのますも<b>面積は変わりません</b>。球の表面が、円柱の側面をぴったりおおいました。',`切り開くと、たて <b>2r</b>、横 <b>2πr</b> の長方形です。だから、<b>球の表面積 ＝ 2r × 2πr ＝ 4πr²</b>。`],k);
$('kzkgo').onclick=()=>{if(M.s===3){if(M.z===M.st)M.st=(M.st+1)%3;return}if(M.ph)return;if(M.n>=cap())return zero();M.ph=M.u<1?1:2};inp('kzkr',v=>{if(v!==M.r){M.r=v;if(M.s!==3)zero()}});inp('kzkh',v=>{if(v!==M.h){M.h=v;zero()}});
animate($('kzk1'),step);V.set(0,0);
parts.volume={get:()=>({body:M.s,rad:M.r,high:M.h,stage:M.st,cups:M.n,left:M.ph?0:M.u,view:[V.y,V.e]}),start:d=>{if(d){M.s=d.body;M.r=d.rad;M.h=d.high;M.n=d.cups;M.u=d.left;M.st=M.z=d.stage||0;V.set(...d.view)}M.ph=0;M.key='';setv('kzkr',M.r,1);setv('kzkh',M.h,1);step(0)}};
}

/* ---- 12. 立体の切断（発展） ---- */
{
const S=solid([[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),E=(a,b)=>S.e.findIndex(e=>e[0]===a&&e[1]===b);
// 切り方の例：3つの点の [辺, その辺の上の場所（0〜1）]
const EX=[['三角形',[[0,1,.25],[1,2,.75],[1,5,.75]],[-38,24]],['長方形',[[0,3,.3],[1,2,.3],[5,6,.75]],[28,22]],['ひし形',[[0,1,0],[1,5,.5],[5,6,1]],[28,20]],['台形',[[0,1,.5],[0,3,.5],[1,5,1]],[38,24]],['五角形',[[0,1,.5],[0,3,.5],[5,6,1]],[38,26]],['六角形',[[1,2,.5],[3,7,.5],[4,5,.5]],[24,22]]].map(([n,p,v])=>[n,p.map(([a,b,t])=>[E(a,b),t]),v]);
const M={p:EX[0][1].map(x=>[...x]),x:0,see:false,cut:false,g:0,key:''},V=orbit('kzl1'),scr=p=>[310+p[0]*(104-15*M.g),218+p[1]*(104-15*M.g),p[2]],W=swing(V),AB='ABCDEFGH',NMP='PQR';$('kzl1').innerHTML='<g></g>'+hit('kzlh0')+hit('kzlh1')+hit('kzlh2');
const at=([e,t])=>{const[a,b]=S.e[e];return add(S.v[a],sub(S.v[b],S.v[a]),t)};
const faces=p=>S.n.map((n,i)=>Math.abs(dot(n,p)-1)<1e-6?i:-1).filter(i=>i>=0);
const mark=pick('kzlx',i=>{M.x=i;M.p=EX[i][1].map(x=>[...x]);W.go(...EX[i][2])});
// 切り口の形の名前
const name=L=>{const n=L.length,q=(a,b)=>Math.abs(a-b)<.012,s=L.map((p,i)=>sub(L[(i+1)%n],p)),l=s.map(v=>Math.hypot(...v)),pl=(i,j)=>Math.hypot(...crs(s[i],s[j]))<.02*l[i]*l[j],same=l.every(x=>q(x,l[0]));
 if(n===3)return same?'正三角形':q(l[0],l[1])||q(l[1],l[2])||q(l[0],l[2])?'二等辺三角形':'三角形';if(n===4){const a=pl(0,2),b=pl(1,3),R=Math.abs(dot(s[0],s[1]))<.012;return a&&b?(same?(R?'正方形':'ひし形'):R?'長方形':'平行四辺形'):a||b?'台形':'四角形'}
 if(n===5)return'五角形';const m=mid(L),d=L.map(p=>Math.hypot(...sub(p,m)));return n===6&&same&&d.every(x=>q(x,d[0]))?'正六角形':'六角形'};
const step=dt=>{W.step(dt);const to=M.cut&&M.see?1:0;M.g=calm?to:Math.abs(M.g-to)<.003?to:ease(M.g,to,dt,6);const k=[V.step(dt),M.g.toFixed(4),M.g%1===0,JSON.stringify(M.p),M.x,M.see,M.cut].join();if(k===M.key)return;M.key=k;
 const c=camera(V.y,V.e),X=M.p.map(at),n0=crs(sub(X[1],X[0]),sub(X[2],X[0])),ok=Math.hypot(...n0)>.03,n=ok?unit(n0):[0,0,1],d=dot(n,X[0]),L=ok?section(S,n,d):[],flat=ok&&S.n.some((m,i)=>S.f[i].every(j=>Math.abs(dot(n,S.v[j])-d)<1e-6)),good=ok&&L.length>2&&!flat,sc=p=>scr(c(p)),show=M.see&&good;let o=card;
 const lab=(off=()=>[0,0,0])=>S.v.map((p,i)=>{const q=sc(add(p,off(p))),w=sc(off(p)),x=q[0]-310,y=q[1]-218,l=Math.hypot(x,y)||1;let a=q[0]+x/l*(l<20?0:23),b=q[1]+y/l*23;if(M.g<.02)X.map(sc).forEach(k=>{const e=Math.hypot(a-k[0],b-k[1]);if(e<30){a=q[0]+(q[0]-k[0]>=0?20:-20);b=q[1]+(q[1]-k[1]>=0?18:-18)}});return tx(a,b+8,AB[i],INK,22)}).join('');
 if(show&&M.g>.01){// 2つに分ける
  const A=halve(S,n,d),B=halve(S,n.map(x=>-x),-d),z=M.g*.38,mv=(T,s)=>({...T,v:T.v.map(p=>add(p,n,s*z))}),P=[[A,-1],[B,1]].map(([T,s])=>[mv(T,s),s*c(n)[2]]).sort((a,b)=>a[1]-b[1]);
  for(const[T]of P)o+=paint(T,c,scr,{face:i=>i===T.cap?'#ffb45e':'#bfe3f5',op:.92});o+=lab(p=>{const w=dot(n,p)-d;return Math.abs(w)<1e-6?[0,0,0]:n.map(x=>x*Math.sign(w)*z)})}
 else{const sec=show?poly(L.map(sc),'#ffb45e','opacity=".85"'):'';o+=paint(S,c,scr,{op:.4,mid:sec});
  const fr=S.n.map(m=>c(m)[2]>1e-4),ln=(p,q,w=6)=>{const f=S.n.some((m,i)=>fr[i]&&Math.abs(dot(m,p)-1)<1e-6&&Math.abs(dot(m,q)-1)<1e-6);return seg(sc(p),sc(q),RC,w,f?'':'stroke-dasharray="1 11"')};
  if(show)L.forEach((p,i)=>o+=ln(p,L[(i+1)%L.length]));else[[0,1],[1,2],[0,2]].forEach(([i,j])=>{const a=faces(X[i]);if(faces(X[j]).some(f=>a.includes(f))&&Math.hypot(...sub(X[i],X[j]))>.02)o+=ln(X[i],X[j],5)});o+=lab()}
 const Y=X.map(sc);if(M.g<.02)Y.forEach((p,i)=>{const q=[p[0]<310?-1:1,1];o+=knob(p,RC,14)+`<text x="${f1(p[0])}" y="${f1(p[1]+6)}" text-anchor="middle" style="fill:${RC};font-size:16px;font-weight:900">${NMP[i]}</text>`});
 $('kzl1').firstChild.innerHTML=o+hint;Y.forEach((p,i)=>atH('kzlh'+i,M.g<.02?p:null));mark(M.x);const nm=good?name(L):'';
 $('kzlgo').textContent=M.see?'切り口をかくす':'切り口を見る';press($('kzlgo'),M.see);$('kzlcut').textContent=M.cut?'立体をもどす':'2つに切り分ける';$('kzlcut').disabled=!show;
 put('kzleq',!ok?'3点が一直線にならんでいる':flat?'立方体の面と重なっている':M.see?`切り口は <span class="kzo">${nm}</span><br><small>${L.length}つの面を通るので、辺は${L.length}本</small>`:'切り口は 何角形？<br><small>予想してから見てみよう</small>');
 stk('kzlsay',['P・Q・Rを通る平面で切ります。<b>同じ面の上にある2点</b>は、直線で結ぶと切り口の辺（赤い線）になります。','切り口の辺は、1つの面に1本までです。立方体の面は6つなので、切り口は<b>三角形から六角形まで</b>。七角形にはなりません。向かい合う面にできる辺は、<b>平行</b>です。','3点を少し動かして、1つの平面が決まるようにしよう。'],!good?2:M.see?1:0)};
$('kzlgo').onclick=()=>{M.see=!M.see;if(!M.see)M.cut=false};$('kzlcut').onclick=()=>{M.cut=!M.cut;if(!M.cut)return;
 // 切り口が見える向きのうち、今の向きにいちばん近いほうへ回す
 const X=M.p.map(at),n=unit(crs(sub(X[1],X[0]),sub(X[2],X[0])));let b=null,m=9;for(let y=-180;y<180;y+=6)for(let e=12;e<=36;e+=6){const d=Math.abs(Math.abs(camera(V.y+y,e)(n)[2])-.42)+Math.abs(y)*.0012+Math.abs(e-22)*.003;if(d<m){m=d;b=[V.y+y,e]}}W.go(...b)};
// 点は、立方体の辺の上ならどこへでも動く
[0,1,2].forEach(i=>dragOn('kzl1','kzlh'+i,p=>{const c=camera(V.y,V.e);let b=null,m=1e9;S.e.forEach(([a,q],e)=>{const A=scr(c(S.v[a])),B=scr(c(S.v[q])),x=B[0]-A[0],y=B[1]-A[1],t=clamp(((p.x-A[0])*x+(p.y-A[1])*y)/(x*x+y*y||1),0,1),d=Math.hypot(p.x-A[0]-x*t,p.y-A[1]-y*t)-(e===M.p[i][0]?14:0)-(A[2]+B[2])*2;if(d<m){m=d;b=[e,t]}});for(const w of[0,.25,.5,.75,1])if(Math.abs(b[1]-w)<.035)b[1]=w;M.p[i]=b;M.x=-1}));
animate($('kzl1'),step);V.set(...EX[0][2]);
parts.cutting={get:()=>({pts:M.p.map(x=>[...x]),ex:M.x,see:M.see,apart:M.cut,view:[V.y,V.e]}),start:d=>{if(d){M.p=d.pts.map(x=>[...x]);M.x=d.ex;M.see=d.see;M.cut=d.apart;V.set(...d.view)}W.stop();M.g=M.cut?1:0;M.key='';step(0)}};
}
}
