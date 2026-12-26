// 数学：三平方の定理（中3）
{
// 直角をはさむ辺 a は青、b は緑、斜辺 c は赤、求める長さはオレンジで、どのページもそろえる
const AC='#1f6fd0',BC='#1f8a4c',CC='#cf2438',XC='#c85a00',OC='#e0782a',GY='#8a9aa3',SB='#55697a',YL='#ffe08a',f1=v=>(+v).toFixed(1);
const AL='#b9dcf5',BL='#bfe6cd',CL='#ffd3d6',OL='#ffd9b0';
/* 式の書き方：√{12}＝根号、@a＝ななめの文字、[1/2]＝分数、^{3}＝指数。HTML 用が H、図（SVG）用が tx */
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/@/g,'');
const RP='<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.8 11.6L2.8 10.4L5.4 18.6L9.8 .6"/></svg>',R0=`<span class="pyrt pyrt0" role="img" aria-label="ルート">${RP}<span>&nbsp;</span></span>`;
const H=s=>(''+s).replace(/（([^（）]*)）²/g,'($1)²').replace(/√(?!\{)/g,'\u0001').replace(/\[([^\/\]]*)\/([^\]]*)\]/g,'<span class="pyfr"><span>$1</span><span>$2</span></span>')
 .replace(/√\{([^}]*)\}/g,(_,a)=>`<span class="pyrt" role="img" aria-label="ルート${plain(a)}">${RP}<span>${a}</span></span>`)
 .replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/@([a-z])/g,'<i class="pyit">$1</i>').replace(/\u0001/g,R0);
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
const chev=(x,y,a)=>`<path d="M-4 -6l7 6l-7 6" transform="translate(${f1(x)} ${f1(y)}) rotate(${a}) translate(8 0)"/>`,kn=A=>(x,y,c=OC,r=19)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="4"/><g fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${A.map(a=>chev(x,y,a)).join('')}</g>`;
const knob=kn([0,180]),knobV=kn([90,270]),knob4=(x,y,c=OC)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="19" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M${f1(x-11)} ${f1(y)}h22m-4 -4l4 4l-4 4m-14 -8l-4 4l4 4M${f1(x)} ${f1(y-11)}v22m-4 -4l4 4l4 -4m-8 -14l4 -4l4 4" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const ln=(p,q,c,w=3,e='')=>`<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,dash='stroke-dasharray="2 8"';
const pg=(P,f,e='')=>`<path d="M${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="${f}" stroke-linejoin="round" ${e}/>`,st=(c,w=3.5)=>`stroke="${c}" stroke-width="${w}"`;
const card='<rect width="620" height="450" rx="18" fill="#f3f8fa"/>',hit=(h,r=36)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,p)=>{$(h).setAttribute('cx',f1(p?p[0]:-99));$(h).setAttribute('cy',f1(p?p[1]:-99))};
const spot=(p,c=INK,r=6)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`,mp=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
// 点 p の直角の印。q と r の向きにかく
const sq=(p,q,r,s=15,c=INK)=>{const u=dist(p,q)||1,v=dist(p,r)||1;s=Math.min(s,u*.4,v*.4);const a=[(q[0]-p[0])/u*s,(q[1]-p[1])/u*s],b=[(r[0]-p[0])/v*s,(r[1]-p[1])/v*s];return`<path d="M${f1(p[0]+a[0])} ${f1(p[1]+a[1])}l${f1(b[0])} ${f1(b[1])}L${f1(p[0]+b[0])} ${f1(p[1]+b[1])}" fill="none" stroke="${c}" stroke-width="2.5"/>`};
// 辺 pq の名前。点 o と反対の側に、文字の幅を考えて置く
const wd=(s,z)=>lay(s,0,0,z,INK).w,lab=(p,q,o,s,c,z=22,d=17,t=.5)=>{const m=mp(p,q,t),l=dist(p,q)||1;let n=[-(q[1]-p[1])/l,(q[0]-p[0])/l];if((m[0]-o[0])*n[0]+(m[1]-o[1])*n[1]<0)n=[-n[0],-n[1]];return tx(m[0]+n[0]*(d+wd(s,z)/2*Math.abs(n[0])),m[1]+n[1]*d+z*.35,s,c,z)};
const mix=(a,b,t)=>a+(b-a)*t,sm=q=>q*q*(3-2*q),to1=(v,to,dt,s=1.4)=>calm?to:v<to?Math.min(to,v+dt*s):Math.max(to,v-dt*s),mn=v=>v<0?'−'+-v:''+v,RD=Math.PI/180;
/* √n を k√m の形にする。rs：√n　rq：n/d×√m を、約分して分数の形にする */
const sim=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return[k,n]},gcd=(a,b)=>b?gcd(b,a%b):a;
const km=(k,m)=>m===1?''+k:(k===1?'':k)+`√{${m}}`,rs=n=>n===0?'0':km(...sim(n)),rq=(n,d,m=1)=>{const g=gcd(n,d);return d/g===1?km(n/g,m):`[${km(n/g,m)}/${d/g}]`},isq=n=>sim(n)[1]===1;
const cl=(k,s)=>`<b class="pyc${k}">${s}</b>`,put2=(id,s)=>put(id,H(s)),ap=(v,k=1)=>v.toFixed(k);
const cel=(id,L)=>put2(id,L.map(([a,b,c])=>`<div>${a}<b class="${c?'pyc'+c:''}">${b}</b></div>`).join(''));
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="pyst">${L.map((t,i)=>`<span${i===k?'':' class="pyh" aria-hidden="true"'}>${H(t)}</span>`).join('')}</span>`);
const pick=(id,L,fn)=>{$(id).innerHTML=L.map((t,i)=>`<button data-i="${i}">${H(t)}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},sel=(id,k)=>$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===k));
all('[data-view=pythagorean] h2,[data-view=pythagorean] section>p').forEach(e=>e.innerHTML=H(e.innerHTML));

/* ---- 立体の計算（x：右、y：奥、z：上） ---- */
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return[a[0]/l,a[1]/l,a[2]/l]};
const mid=L=>L.reduce((s,p)=>add(s,p,1/L.length),[0,0,0]);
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
// 回転体：prof は [半径, 高さ] を下の軸から上の軸まで並べたもの
const turnV=(prof,n=48)=>{const v=[],id=prof.map(([r,z])=>{const k=v.length;if(r<1e-9){v.push([0,0,z]);return[k]}v.push(...ringP(n,r,z,0));return Array.from({length:n},(_,i)=>k+i)}),f=[];
 for(let j=0;j<prof.length-1;j++){const a=id[j],b=id[j+1],fl=Math.abs(prof[j][1]-prof[j+1][1])<1e-9;if(fl&&(a.length===1||b.length===1))f.push(a.length===1?b:a);else for(let i=0;i<n;i++){const k=(i+1)%n;f.push(a.length===1?[a[0],b[i],b[k]]:b.length===1?[a[i],a[k],b[0]]:[a[i],a[k],b[k],b[i]])}}
 const m=new Map(),u=[],use=i=>{if(!m.has(i)){m.set(i,u.length);u.push(v[i])}return m.get(i)};const F=f.map(q=>q.map(use));return[u,F]},turned=(p,n)=>solid(...turnV(p,n)),halfArc=(R,m=18,z=0)=>Array.from({length:m+1},(_,i)=>{const a=-Math.PI/2+i*Math.PI/m;return[i%m?R*Math.cos(a):0,z+R*Math.sin(a)]});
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
const place=(x,y,s)=>p=>[x+p[0]*s,y+p[1]*s,p[2]];
// ボタンや向きの切りかえで、見る向きをなめらかに戻す
const swing=V=>{let g=null;return{go:(y,e)=>g=[y,e],stop:()=>g=null,step(dt){if(!g)return;if(V.on){g=null;return}V.vy=V.ve=0;V.y=calm?g[0]:ease(V.y,g[0],dt,6);V.e=calm?g[1]:ease(V.e,g[1],dt,6);if(Math.hypot(V.y-g[0],V.e-g[1])<.05)g=null}}};

/* ---- 1. 3つの正方形 ---- */
{
const M={a:4,b:3,s:false,t:0,key:''},g=glide(),U=28,P=(x,y)=>[240+U*x,295-U*y];let grid='';
for(let i=-5;i<=10;i++)grid+=`M${P(i,0)[0]} 15V435`;for(let i=-5;i<=10;i++)grid+=`M100 ${P(0,i)[1]}H520`;
$('pya1').innerHTML='<g></g>'+hit('pyah1')+hit('pyah2');
const step=dt=>{const gk=g.step({a:M.a,b:M.b},dt);M.t=to1(M.t,+M.s,dt,3);const k=[gk,M.a,M.b,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;
 const{a,b}=g.V,C=P(0,0),A=P(a,0),B=P(0,b),n=M.a**2+M.b**2,s=a+b;let o=card+`<path d="${grid}" stroke="#d9e5ec" stroke-width="1.5"/>`;
 o+=pg([C,A,P(a,-a),P(0,-a)],AL,st(AC,3))+pg([C,B,P(-b,b),P(-b,0)],BL,st(BC,3));
 if(M.t>0)o+=`<g opacity="${sm(M.t).toFixed(2)}">`+[[B,P(0,s),P(b,s)],[P(b,s),P(s,s),P(s,a)],[P(s,a),P(s,0),A]].map(T=>pg(T,OL,st(OC,2.5))).join('')+'</g>';
 o+=pg([A,P(s,a),P(b,s),B],CL,st(CC,3)+' fill-opacity=".9"')+pg([C,A,B],YL,st(INK,4))+(s>4.8?sq(C,A,B,13):'');
 o+=ln(C,A,AC,6)+ln(C,B,BC,6)+ln(A,B,CC,6);
 const T=(p,v,c)=>tx(p[0],p[1]+11,v,c,30);o+=T(P(a/2,-a/2),M.a**2,AC)+T(P(-b/2,b/2),M.b**2,BC)+T(P(s/2,s/2),n,CC);
 {const z=clamp((Math.min(a,b)-2.2)*2,0,1);o+=tx(P(mix(.8,a*.46,z),0)[0],P(0,mix(-.05,.18,z))[1]+mix(4,0,z),'@a',AC,22)+tx(P(mix(0,.42,z),0)[0],P(0,mix(1,b*.42,z))[1]+8,'@b',BC,22)}
 const m=mp(A,B);if(s>5.5)o+=tx(m[0]+9,m[1]-3,'@c',CC,22);
 o+=knob(...A)+knobV(...B);$('pya1').firstChild.innerHTML=o;at('pyah1',A);at('pyah2',B);
 cel('pyacell',[['青の面積',M.a**2,'a'],['緑の面積',M.b**2,'b'],['赤の面積',n,'c']]);
 put2('pyaeq',`<span>${cl('a','@a²')} ＋ ${cl('b','@b²')} ＝ ${cl('c','@c²')}</span><br><span>${cl('a',M.a**2)} ＋ ${cl('b',M.b**2)} ＝ ${cl('c',n)}</span><br><span>${cl('c','@c')} ＝ ${isq(n)?`√{${n}} ＝ ${cl('c',rs(n))}`:cl('c',`√{${n}}`)+(rs(n)!==`√{${n}}`?` ＝ ${cl('c',rs(n))}`:'')}</span>`);
 $('pyao').textContent=M.a+'cm';$('pybo').textContent=M.b+'cm';setv('pyaa',M.a);setv('pyab',M.b);$('pyas').textContent=M.s?'求め方をかくす':'赤の面積の求め方を見る';press($('pyas'),M.s);
 const S=M.a+M.b,h=M.a*M.b;
 stk('pyasay',['直角三角形では、直角をはさむ2辺の2乗の和が、<b>斜辺</b>（直角の向かいの辺）の2乗に等しくなります。これが<b>三平方の定理</b>です。',`外側の大きな正方形は ${S}×${S}＝${S*S}。まわりの三角形は1つ ${M.a}×${M.b}÷2 で、4つ合わせて ${2*h}。だから赤い正方形は ${S*S}−${2*h}＝<b>${n}</b> です。`],+M.s)};
$('pyas').onclick=()=>M.s=!M.s;
inp('pyaa',v=>M.a=v,g.live('a'));inp('pyab',v=>M.b=v,g.live('b'));
dragOn('pya1','pyah1',p=>{const v=clamp((p.x-240)/U,2,5);g.hold('a',v);M.a=Math.round(v)},null,()=>g.free('a'));
dragOn('pya1','pyah2',p=>{const v=clamp((295-p.y)/U,2,5);g.hold('b',v);M.b=Math.round(v)},null,()=>g.free('b'));
animate($('pya1'),step);
parts.threesq={get:()=>({la:M.a,lb:M.b,how:M.s}),start:d=>{if(d){M.a=d.la;M.b=d.lb;M.s=d.how}g.clear();M.t=+M.s;M.key='';setv('pyaa',M.a,1);setv('pyab',M.b,1);step(0)}};
}

/* ---- 2. なぜ成り立つ？ ---- */
{
// 三角形は 0：右上　1：右下　2：左上　（左下は動かない）。p は 0（はじめ）〜1（すべらせたあと）
const M={a:3,p:[0,0,0],to:null,ex:false,key:''},g=glide(),U=54,S=7,X=30,Y=414,P=(x,y)=>[X+U*x,Y-U*y];let dr=-1,p0=0,s0=null;
$('pyb1').innerHTML='<g></g>'+[0,1,2].map(i=>`<path id="pybh${i}" fill="transparent" class="grab"/>`).join('');
const free=i=>i===0?!M.p[1]&&!M.p[2]:M.p[0]===1,vec=(i,a)=>{const b=S-a;return[[-b,-a],[0,b],[a,0]][i]};
const step=dt=>{
 if(dr<0){if(M.to!==null){const L=M.to?[0,1,2]:[2,1,0],i=L.find(i=>M.p[i]!==M.to);if(i===undefined)M.to=null;else M.p[i]=to1(M.p[i],M.to,dt,1.1)}
  else M.p=M.p.map(v=>v===0||v===1?v:to1(v,Math.round(v),dt,3))}
 const gk=g.step({a:M.a},dt),k=[gk,M.a,M.p.map(v=>v.toFixed(4)),M.p.map(v=>v%1===0),M.to,M.ex,dr,FV].join();if(k===M.key)return;M.key=k;
 const a=g.V.a,b=S-a,all0=M.p.every(v=>!v),all1=M.p.every(v=>v===1),q=M.p.map(v=>M.to===null?v:sm(v));
 const T0=[[[S,a],[S,S],[b,S]],[[a,0],[S,0],[S,a]],[[b,S],[0,S],[0,b]]],T=T0.map((t,i)=>{const v=vec(i,a);return t.map(([x,y])=>P(x+v[0]*q[i],y+v[1]*q[i]))}),F=[P(0,0),P(a,0),P(0,b)];
 let o=card+pg([P(0,0),P(S,0),P(S,S),P(0,S)],all0?CL:'#fff',st(INK,4));
 if(all1)o+=pg([P(0,b),P(a,b),P(a,S),P(0,S)],AL)+pg([P(a,0),P(S,0),P(S,b),P(a,b)],BL);
 o+=[F,...T].map(t=>pg(t,YL,st(INK,3))).join('')+pg([P(0,0),P(S,0),P(S,S),P(0,S)],'none',st(INK,4));
 const c=P(S/2,S/2);
 if(all0){o+=tx(c[0],c[1]+13,'@c²',CC,44);[[P(a,0),P(S,a)],[P(S,a),P(b,S)],[P(b,S),P(0,b)],[P(0,b),P(a,0)]].forEach(([u,v])=>{const m=mp(u,v),d=dist(m,c);o+=ln(u,v,CC,5)+tx(m[0]+(c[0]-m[0])/d*22,m[1]+(c[1]-m[1])/d*22+7,'@c',CC,24)})}
 if(all1){const u=P(a/2,b+a/2),v=P(a+b/2,b/2);o+=tx(u[0],u[1]+13,'@a²',AC,a<2.5?34:44)+tx(v[0],v[1]+13,'@b²',BC,b<2.5?34:44)+ln(P(0,b),P(0,S),AC,6)+ln(P(0,S),P(a,S),AC,6)+ln(P(a,0),P(S,0),BC,6)+ln(P(S,0),P(S,b),BC,6)}
 // いま動かせる三角形に、動く向きの矢印をつける
 if(M.to===null)T.forEach((t,i)=>{if(!free(i)||M.p[i]>.02&&dr!==i)return;if(M.p[i]>.5)return;const v=vec(i,a),l=Math.hypot(...v),m=[(t[0][0]+t[1][0]+t[2][0])/3,(t[0][1]+t[1][1]+t[2][1])/3],u=[v[0]/l,-v[1]/l],w=20,A=[m[0]-u[0]*w,m[1]-u[1]*w],B=[m[0]+u[0]*w,m[1]+u[1]*w];o+=ln(A,[m[0]+u[0]*8,m[1]+u[1]*8],OC,7)+pg([B,[m[0]+u[0]*4-u[1]*13,m[1]+u[1]*4+u[0]*13],[m[0]+u[0]*4+u[1]*13,m[1]+u[1]*4-u[0]*13]],OC)});
 // 右：三角形の辺の名前
 const z=24,x0=462,y0=244,R=[[x0,y0],[x0+a*z,y0],[x0,y0-b*z]];o+=tx(518,84,'三角形は',SB,18)+tx(518,108,'4枚とも合同',SB,18)+pg(R,YL,st(INK,3))+ln(R[0],R[1],AC,6)+ln(R[0],R[2],BC,6)+ln(R[1],R[2],CC,6)+sq(R[0],R[1],R[2],12)+lab(R[0],R[1],R[2],'@a',AC,26)+lab(R[0],R[2],R[1],'@b',BC,26)+lab(R[1],R[2],R[0],'@c',CC,26);
 o+=tx(518,330,'すき間の面積',SB,18)+(all0?tx(518,372,'@c²',CC,38):all1?tx(480,372,'@a²',AC,38)+tx(518,370,'＋',INK,28)+tx(558,372,'@b²',BC,38):tx(518,368,'変わらない',INK,24));
 $('pyb1').firstChild.innerHTML=o;T.forEach((t,i)=>{$('pybh'+i).setAttribute('d','M'+t.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z');$('pybh'+i).style.pointerEvents=free(i)?'':'none'});
 put2('pybeq',all0?`大きな正方形 − 三角形4枚<br>＝ すき間 ＝ ${cl('c','@c²')}`:all1?`すき間 ＝ ${cl('a','@a²')} ＋ ${cl('b','@b²')}<br>だから　${cl('a','@a²')} ＋ ${cl('b','@b²')} ＝ ${cl('c','@c²')}`:'大きな正方形 − 三角形4枚<br>＝ すき間（変わらない）');
 $('pybgo').textContent=M.to===null?(all1?'もとにもどす':'三角形をすべらせる'):'動いています';$('pybgo').disabled=M.to!==null;put2('pybao',M.a<S-M.a?'@aのほうが短い':'@aのほうが長い');setv('pyba',M.a);press($('pybex'),M.ex);
 stk('pybsay',['すき間は、4つの辺がどれも@cで、4つの角がどれも90°なので、1辺が@cの<b>正方形</b>です。三角形をすべらせると、どうなるかな？','三角形を動かしても、大きな正方形も、4枚の三角形も、大きさは変わりません。だから、<b>すき間の面積も変わりません</b>。','すき間が、1辺が@aの正方形と、1辺が@bの正方形に分かれました。面積は変わっていないので、<b>@a²＋@b²＝@c²</b> です。','すき間は「大きな正方形−三角形4枚」。<br>（@a＋@b）²−@a@b÷2×4<br>＝@a²＋2@a@b＋@b²−2@a@b<br>＝<b>@a²＋@b²</b><br>これが@c²と等しいので、@a²＋@b²＝@c² です。'],M.ex?3:all0?0:all1?2:1)};
$('pybgo').onclick=()=>M.to=M.p.every(v=>v===1)?0:1;$('pybex').onclick=()=>M.ex=!M.ex;inp('pyba',v=>M.a=v,g.live('a'));
[0,1,2].forEach(i=>dragOn('pyb1','pybh'+i,p=>{const v=vec(i,g.V.a),d=[(p.x-s0.x)/U,-(p.y-s0.y)/U];if(dr!==i)return;M.p[i]=clamp(p0+(d[0]*v[0]+d[1]*v[1])/(v[0]**2+v[1]**2),0,1)},p=>{if(!free(i)||M.to!==null)return;dr=i;p0=M.p[i];s0=p},()=>{dr=-1}));
animate($('pyb1'),step);
parts.pyproof={get:()=>({la:M.a,pos:M.p.map(Math.round),ex:M.ex}),start:d=>{if(d){M.a=d.la;M.p=[...d.pos];M.ex=d.ex}M.to=null;dr=-1;g.clear();M.key='';setv('pyba',M.a,1);step(0)}};
}

/* ---- 3. 直角になるのはいつ？ ---- */
{
// m：0 角を開く　1 3辺から見分ける
const M={m:0,a:4,b:3,th:60,q:0,an:null,key:''},g=glide(),Q=[[4,5,6,'4','5','6'],[5,12,13,'5','12','13'],[7,8,11,'7','8','11'],[2,Math.sqrt(5),3,'2','√{5}','3'],[6,7,9,'6','7','9'],[8,15,17,'8','15','17']];
$('pyc1').innerHTML='<g></g>'+hit('pych',40);pick('pycm',['角を開く','3辺から見分ける'],i=>{M.m=i});pick('pycan',['鋭角三角形','直角三角形','鈍角三角形'],i=>M.an??=i);
const step=dt=>{const q=Q[M.q],T=M.m?{a:q[1],b:q[0],th:Math.acos((q[0]**2+q[1]**2-q[2]**2)/(2*q[0]*q[1]))/RD}:{a:M.a,b:M.b,th:M.th},gk=g.step(T,dt),k=[gk,M.m,M.a,M.b,M.th,M.q,M.an,FV].join();if(k===M.key)return;M.key=k;
 const{a,b,th}=g.V,show=!M.m||M.an!==null,u=Math.min(222/Math.max(b,a*.6),470/(a+b*.94)),C=[62+b*u*(M.m?.35:.94),276],A=[C[0]+a*u,C[1]],B=[C[0]+b*u*Math.cos(th*RD),C[1]-b*u*Math.sin(th*RD)],G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],s2=a*a+b*b,c2=s2-2*a*b*Math.cos(th*RD);
 const r90=Math.abs(th-90)<.3,c0=M.m?q[2]**2:M.a**2+M.b**2-2*M.a*M.b*Math.cos(M.th*RD),d=M.m?Math.sign(Math.round((c0-T.a**2-T.b**2)*1e6)):Math.sign(M.th-90);let o=card;
 if(!M.m){const R=b*u;o+=`<path d="M${f1(C[0]+R*Math.cos(10*RD))} ${f1(C[1]-R*Math.sin(10*RD))}A${f1(R)} ${f1(R)} 0 0 0 ${f1(C[0]+R*Math.cos(170*RD))} ${f1(C[1]-R*Math.sin(170*RD))}" fill="none" stroke="${GY}" stroke-width="2.5" ${dash}/>`}
 o+=pg([C,A,B],r90&&show?YL:'#fff')+ln(A,B,CC,6)+ln(C,A,AC,8)+ln(C,B,BC,8)+spot(C,INK,7);
 if(show){if(r90)o+=sq(C,A,B,22,CC);else{const w=30,e=[C[0]+w*Math.cos(th*RD),C[1]-w*Math.sin(th*RD)];o+=`<path d="M${C[0]+w} ${C[1]}A${w} ${w} 0 0 0 ${f1(e[0])} ${f1(e[1])}" fill="none" stroke="${INK}" stroke-width="3"/>`}
  const w=r90?46:52,h=th/2*RD;o+=tx(...(th<28?[C[0]-32,C[1]+6]:[C[0]+(w+10)*Math.cos(h),C[1]-w*Math.sin(h)+8]),Math.round(th)+'°',r90?CC:INK,22)}
 o+=lab(C,A,G,M.m?q[4]:'@a',AC,24,18)+lab(C,B,G,M.m?q[3]:'@b',BC,24,16)+lab(A,B,G,M.m?q[5]:'@c',CC,24,16);
 // 下：2乗の大きさを帯でくらべる
 const X=112,W=478,K=W/(M.m?Math.max(s2,c2)*1.08:s2+2*a*b*Math.cos(10*RD)),bar=(x,y,w,c,s,f)=>`<rect x="${f1(x)}" y="${y}" width="${f1(Math.max(0,w))}" height="38" rx="5" fill="${f}" stroke="${c}" stroke-width="3"/>`+(w>34?tx(x+w/2,y+27,s,c,21):'');
 if(show){o+=tx(X-10,348,M.m?'短い2辺':'@a²＋@b²',INK,M.m?18:20,'end')+bar(X,322,a*a*K,AC,M.m?Math.round(a*a):M.a**2,AL)+bar(X+a*a*K,322,b*b*K,BC,M.m?Math.round(b*b):M.b**2,BL)+tx(X-10,402,M.m?'長い辺':'@c²',CC,M.m?18:20,'end')+bar(X,376,c2*K,CC,M.m?Math.round(q[2]**2):r90?M.a**2+M.b**2:'約'+ap(c2),CL)+ln([X+s2*K,314],[X+s2*K,424],INK,2.5,'stroke-dasharray="5 6"')}
 else o+=tx(310,376,'この三角形は、直角三角形かな？',SB,21);
 if(!M.m)o+=knob4(...B);$('pyc1').firstChild.innerHTML=o;at('pych',M.m?null:B);sel('pycm',M.m);
 $('pycA').hidden=!!M.m;$('pycB').hidden=!M.m;$('pyctho').textContent=M.th+'°';$('pycao').textContent=M.a+'cm';$('pycbo').textContent=M.b+'cm';setv('pycth',M.th);setv('pyca',M.a);setv('pycb',M.b);
 const S=['＜','＝','＞'][1-Math.sign(d)],TN=['鋭角','直角','鈍角'],sg=d>0?'＜':d<0?'＞':'＝';
 if(M.m){const ss=`${q[3]}`,sx=[q[0],q[1],q[2]].map(v=>Math.round(v*v)),pw=v=>/√/.test(v)?`（${v}）²`:v+'²';put2('pyceq',M.an===null?`3辺が ${cl('b',q[3])}、${cl('a',q[4])}、${cl('c',q[5])} の三角形`:`${cl('b',pw(q[3]))}＋${cl('a',pw(q[4]))} ＝ ${sx[0]+sx[1]}<br>${cl('c',pw(q[5]))} ＝ ${sx[2]}`);$('pycan').querySelectorAll('button').forEach((b,i)=>{press(b,M.an!==null&&i===d+1);b.disabled=M.an!==null&&i!==d+1})}
 else put2('pyceq',`${cl('a','@a²')} ＋ ${cl('b','@b²')} ${sg} ${cl('c','@c²')}`);
 const ok=M.an===d+1;
 stk('pycsay',['角が90°より小さいと、@c²は@a²＋@b²より<b>小さく</b>なります（鋭角）。角を開いていくと、@c²が大きくなって…？','ちょうど<b>90°</b>のとき、@a²＋@b²＝@c² になりました。逆に、3辺の長さが <b>@a²＋@b²＝@c²</b> になる三角形は、@cを斜辺とする<b>直角三角形</b>です。','角が90°より大きいと、@c²は@a²＋@b²より<b>大きく</b>なります（鈍角三角形）。',
  '見た目では、なかなか分かりません。<b>いちばん長い辺の2乗</b>と、残りの2辺の2乗の和をくらべてみよう。まず、予想を選ぼう。',...[0,1,2].map(i=>`${ok?'正解！':'おしい！'}　2乗の和とくらべて、いちばん長い辺の2乗は${['<b>小さい</b>ので、鋭角三角形','<b>等しい</b>ので、直角三角形','<b>大きい</b>ので、鈍角三角形'][i]}です。いちばん大きい角は、約${Math.round(T.th)}°です。`.replace(i===1?'約':'\u0000',''))],M.m?(M.an===null?3:5+d):1+d)};
$('pyc90').onclick=()=>M.th=90;$('pycnx').onclick=()=>{M.q=(M.q+1)%Q.length;M.an=null};
inp('pycth',v=>{M.th=v},g.live('th'));inp('pyca',v=>M.a=v,g.live('a'));inp('pycb',v=>M.b=v,g.live('b'));
dragOn('pyc1','pych',p=>{const{a,b}=g.V,u=Math.min(222/Math.max(b,a*.6),470/(a+b*.94)),x=p.x-62-b*u*.94,y=276-p.y;let t=clamp(Math.atan2(y,x)/RD,10,170);if(y<0)t=x<0?170:10;if(Math.abs(t-90)<3)t=90;g.hold('th',t);M.th=Math.round(t/5)*5},null,()=>g.free('th'));
animate($('pyc1'),step);
parts.pyconv={get:()=>({mode:M.m,la:M.a,lb:M.b,deg:M.th,q:M.q,an:M.an}),start:d=>{if(d){M.m=d.mode;M.a=d.la;M.b=d.lb;M.th=d.deg;M.q=d.q;M.an=d.an}g.clear();M.key='';setv('pycth',M.th,1);setv('pyca',M.a,1);setv('pycb',M.b,1);step(0)}};
}

/* ---- 4. 三角定規の比 ---- */
{
// k：0 45°　1 30°と60°　　w：分かっている辺　　t：1 なら、もとの図形が見えている
const K=[{r:[1,1,2],n:['底辺','高さ','斜辺'],rt:['1','1','√{2}'],mx:[1,1,1.4143],nm:'正方形'},{r:[1,3,4],n:['短い辺','長い辺','斜辺'],rt:['1','√{3}','2'],nm:'正三角形'}];
const M={k:0,w:0,n:4,o:true,t:1,key:''},g=glide(),CO=[AC,BC,CC];$('pyd1').innerHTML='<g></g>'+hit('pydh',40);
pick('pydk',['45°・45°・90°','30°・60°・90°'],i=>{M.k=i});pick('pydw',['','',''],i=>M.w=i);
// 分かっている辺が n のときの、辺 i の長さ（n×√(r_i/r_w)）
const len=(k,w,n,i)=>{const a=K[k].r[i],b=K[k].r[w];const[p,m]=sim(a*b);return rq(n*p,b,m)},U=()=>332/(6*Math.sqrt(K[M.k].r[1]/K[M.k].r[M.w]));
const step=dt=>{M.t=to1(M.t,+M.o,dt,2);const gk=g.step({n:M.n,u:U(),k:M.k},dt),k=[gk,M.k,M.w,M.n,M.t,M.o,FV].join();if(k===M.key)return;M.key=k;
 const e=g.V.k,L=i=>Math.sqrt(mix(K[0].r[i],K[1].r[i],e)/mix(K[0].r[M.w],K[1].r[M.w],e))*g.V.n*g.V.u,w=L(0),h=L(1),s=sm(M.t),ox=M.k?mix(190,300,s):mix(190,150,s),C=[ox,392],A=[C[0]+w,392],B=[C[0],392-h],G=[C[0]+w/3,392-h/3];let o=card;
 // もとの図形の残り半分。切ると、はなれながら消える
 if(M.t>0){const off=(1-s)*90,D=M.k?[[C[0]-w,392],C,B].map(p=>[p[0]-off,p[1]]):[A,[A[0],B[1]],B].map(p=>[p[0]+off*.7,p[1]-off*.7]);o+=`<g opacity="${s.toFixed(2)}">`+pg(D,'#dcebf3',st(GY,3)+' stroke-dasharray="7 7"')+'</g>'}
 o+=pg([C,A,B],YL)+ln(C,A,AC,6)+ln(C,B,BC,6)+ln(A,B,CC,6)+sq(C,A,B,18);
 // 角
 const ar=(p,a0,a1,r,t)=>{const z=a=>[p[0]+r*Math.cos(a*RD),p[1]-r*Math.sin(a*RD)],m=(a0+a1)/2*RD;return`<path d="M${z(a0).map(f1).join(' ')}A${r} ${r} 0 0 0 ${z(a1).map(f1).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.5"/>`+tx(p[0]+(r+24)*Math.cos(m),p[1]-(r+20)*Math.sin(m)+7,t,INK,18)},tl=Math.atan2(h,w)/RD,still=Math.abs(e-M.k)<.01;
 if(still&&h>90)o+=ar(A,180-tl,180,26,M.k?'60°':'45°')+ar(B,270,360-tl,M.k?38:28,M.k?'30°':'45°');
 // 長さと、比（丸の中）
 const S=[0,1,2].map(i=>len(M.k,M.w,M.n,i)),lb=(p,q,i)=>{const m=mp(p,q),z=24,t=S[i]+'cm',W=wd(t,z),l=dist(p,q)||1;let n=[-(q[1]-p[1])/l,(q[0]-p[0])/l];if((m[0]-G[0])*n[0]+(m[1]-G[1])*n[1]<0)n=n.map(v=>-v);
  if(i===0)return tx(m[0]+22,m[1]+37,t,CO[i],z)+rt(m[0]-W/2-6,m[1]+30,i);const x=m[0]+n[0]*18+(i===1?-W:0),y=m[1]+n[1]*14+8;const Z=/\//.test(t)?56:44;return i===1?tx(x+W,y,t,CO[i],z,'end')+rt(x+W-20,y-Z,i):tx(x,y,t,CO[i],z,'start')+rt(x+26,y-Z,i)},rt=(x,y,i)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="20" fill="#fff6dc" stroke="${OC}" stroke-width="3"/>`+tx(x,y+7,K[M.k].rt[i],XC,i&&/√/.test(K[M.k].rt[i])?18:21,'middle',0);
 if(still)o+=lb(C,A,0)+lb(C,B,1)+lb(A,B,2);
 o+=tx(604,34,'丸の中は、辺の比',XC,17,'end')+knob4(...B);$('pyd1').firstChild.innerHTML=o;at('pydh',B);sel('pydk',M.k);sel('pydw',M.w);
 [...$('pydw').children].forEach((b,i)=>{if(b.dataset.t!==K[M.k].n[i])b.textContent=b.dataset.t=K[M.k].n[i]});
 $('pydgo').textContent=M.o?`${K[M.k].nm}を半分に切る`:`もとの${K[M.k].nm}にもどす`;$('pydno').textContent=M.n+'cm';put('pydnl',K[M.k].n[M.w]);setv('pydn',M.n);
 put2('pydeq',M.k?`${cl('a','1')}：${cl('c','2')}：${cl('b','√{3}')}<br><small>短い辺：斜辺：長い辺</small>`:`${cl('a','1')}：${cl('b','1')}：${cl('c','√{2}')}<br><small>底辺：高さ：斜辺</small>`);
 cel('pydcell',(M.k?[0,2,1]:[0,1,2]).map(i=>[K[M.k].n[i],S[i],'abc'[i]]));
 stk('pydsay',['正方形を対角線で半分に切ると、直角二等辺三角形ができます。1辺を1とすると、斜辺は √{1²＋1²}＝<b>√{2}</b> です。大きさを変えても、<b>比は同じ</b>です。','正三角形を半分に切ると、斜辺は短い辺の<b>2倍</b>になります。短い辺を1とすると、残りの辺は √{2²−1²}＝<b>√{3}</b> です。大きさを変えても、<b>比は同じ</b>です。'],M.k)};
$('pydgo').onclick=()=>M.o=!M.o;inp('pydn',v=>M.n=v,g.live('n'));
dragOn('pyd1','pydh',p=>{const v=clamp((392-p.y)/(332/6),2,6);g.hold('n',v);M.n=Math.round(v)},null,()=>g.free('n'));
animate($('pyd1'),step);
parts.setsquare={get:()=>({kind:M.k,known:M.w,n:M.n,whole:M.o}),start:d=>{if(d){M.k=d.kind;M.w=d.known;M.n=d.n;M.o=d.whole}M.t=+M.o;g.clear();M.key='';setv('pydn',M.n,1);step(0)}};
}

/* ---- 5. 三角定規の組み合わせ ---- */
{
// k：0 45°と60°　1 30°と45°　2 2辺と、間の角60°　3 2辺と、間の角120°　　v：垂線をひく頂点（-1 はまだ）
const M={k:0,v:-1,n:6,m:8,t:0,key:''},g=glide(),NM='ABC',UU=[40,43,40,31],S3=Math.sqrt(3),GF='#e3ebef',ANG=[[75,45,60],[105,30,45],[null,60,null],[null,120,null]];
$('pyn1').innerHTML='<g></g>'+[0,1,2].map(i=>hit('pynh'+i,38)).join('');
pick('pynk',['45°と60°','30°と45°','2辺と60°','2辺と120°'],i=>{M.k=i;set(-1)});pick('pynv',['Aから','Bから','Cから'],i=>set(i));
const set=v=>{M.v=v;M.t=0},vs=(k,n,m)=>k===0?[[n*S3/2,n*S3/2],[0,0],[n/2+n*S3/2,0]]:k===1?[[n*S3/2,n/2],[0,0],[n/2+n*S3/2,0]]:[[k===2?n/2:-n/2,n*S3/2],[0,0],[m,0]];
const foot=(p,a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],t=((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2);return[[a[0]+d[0]*t,a[1]+d[1]*t],t]};
// 角の印と大きさ。頂点 p、辺の向き q・r（画面の座標）
const ang=(p,q,r,R,s,c=INK)=>{let a=Math.atan2(q[1]-p[1],q[0]-p[0]),b=Math.atan2(r[1]-p[1],r[0]-p[0]);let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const z=t=>[p[0]+R*Math.cos(t),p[1]+R*Math.sin(t)],m=a+d/2,L=R+(Math.abs(d)<.7?26:19),u=z(a),v=z(b);return`<path d="M${f1(u[0])} ${f1(u[1])}A${R} ${R} 0 0 ${d>0?1:0} ${f1(v[0])} ${f1(v[1])}" fill="none" stroke="${c}" stroke-width="2.5"/>`+tx(p[0]+L*Math.cos(m)+3,p[1]+L*Math.sin(m)+6,s,c,16)};
const step=dt=>{M.t=to1(M.t,M.v<0?0:1,dt,1.6);
 // 図が枠のまん中に来るように、置く場所を決める
 const W=vs(M.k,M.n,M.m),op=i=>[[1,2],[0,2],[0,1]][i],F0=M.v<0?null:foot(W[M.v],W[op(M.v)[0]],W[op(M.v)[1]])[0],B=[...W,...(F0?[F0]:[])],mm=j=>{const L=B.map(p=>p[j]);return(Math.min(...L)+Math.max(...L))/2},u0=UU[M.k];
 const gk=g.step({n:M.n,m:M.m,u:u0,x:310-mm(0)*u0,y:228+mm(1)*u0},dt),k=[gk,M.k,M.v,M.n,M.m,M.t,FV].join();if(k===M.key)return;M.key=k;
 const G=g.V,Q=vs(M.k,G.n,G.m),S=p=>[G.x+p[0]*G.u,G.y-p[1]*G.u],P=Q.map(S),ct=[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3],v=M.v,sas=M.k>1,ok=v>=0&&(sas?v!==1:v===0),done=v>=0&&M.t===1,j=M.n/2,A=ANG[M.k];let o=card,H=null,b=null,c=null;
 if(v>=0){const[e,f]=op(v),r=foot(Q[v],Q[e],Q[f]);H=S(r[0]);b=e;c=f;
  if(done){const spec=i=>{const a=A[i];if(a===null)return null;const w=a>90?180-a:a;return[30,45,60].includes(w)?w:null},col=i=>{const w=spec(i);return ok?(w?(w===45?'#cfe3fb':YL):BL):w?'#fff3cc':GF};
   // 外側に垂線をひいたときは、もとの三角形をうすくかく
   const out=r[1]<-1e-6||r[1]>1+1e-6;if(out)o+=pg(P,'#fff');const L=[e,f];if(out){const near=r[1]<0?e:f,far=r[1]<0?f:e;o+=pg([P[v],H,P[far]],col(far),'fill-opacity=".55"')+pg([P[v],H,P[near]],col(near))}else L.forEach(i=>o+=pg([P[v],H,P[i]],col(i)))}
  else o+=pg(P,'#fff');
  const E=r[1]<0?P[e]:r[1]>1?P[f]:null;if(E)o+=ln(E,H,GY,3.5,dash)}
 else o+=pg(P,'#fff');
 // 辺。長さの分かっている辺は青
 const known=M.k===0?[[0,2]]:M.k===1?[[0,1]]:[[0,1],[1,2]],isK=(a,z)=>known.some(q=>q[0]===a&&q[1]===z);[[0,1],[1,2],[0,2]].forEach(([a,z])=>{o+=ln(P[a],P[z],isK(a,z)?AC:INK,isK(a,z)?6:4)});
 if(H){const q=mp(P[v],H,sm(M.t));o+=ln(P[v],q,XC,5);if(done&&dist(H,P[b])>3&&dist(H,P[c])>3)o+=sq(H,P[v],dist(H,P[b])>dist(H,P[c])?P[b]:P[c],14)}
 // 角の大きさ
 if(!done||!ok&&sas){[1,2,0].forEach(i=>{const a=A[i];if(a&&(a!==75&&a!==105)&&!(done&&i===v)){const[e,f]=op(i);o+=ang(P[i],P[e],P[f],24,a+'°')}})}
 else [b,c].forEach(i=>{const a=A[i];let w=a===null?null:a>90?180-a:a;if(w===null&&!sas)w=75;if(w!==null&&dist(H,P[i])>14){o+=ang(P[i],P[v],H,24,w+'°',w===75?CC:INK);o+=ang(P[v],P[i],H,w>=60?34:28,(90-w)+'°',w===75?CC:INK)}});
 // 長さ
 const kl=(a,z)=>{const w=3-a-z,s=(M.k<2?M.n:a===0?M.n:M.m)+'cm';const mi=mp(P[a],P[z]),side=(v===0?1:0)===a&&z===a+1&&ok&&done&&sas,flip=M.k===3&&ok&&done&&a===(v===0?0:1);return lab(P[a],P[z],flip?[2*mi[0]-P[w][0],2*mi[1]-P[w][1]]:P[w],s,AC,23,M.k===2&&side?47:19)};known.forEach(q=>o+=kl(...q));
 if(done&&ok){const f=(p,q,x,s,c=INK,d=17)=>dist(p,q)>26?lab(p,q,x,s,c,22,d):'';
  if(!sas){const h=M.k===0?km(j,3):''+j,bh=km(j,3),ch=''+j;o+=f(P[1],H,P[0],bh)+f(P[2],H,P[0],ch)+f(P[0],H,M.k===0?P[2]:P[1],h,XC,14)}
  else{const s=v===0?M.n:M.m,h=km(s/2,3),far=v===0?2:0,rest=Math.abs((v===0?M.m:M.n)+(M.k===3?s/2:-s/2));o+=f(P[v],H,P[1],h,XC,16)+(M.k===3?f(P[1],H,P[v],''+s/2):v===0?f(P[1],H,P[0],''+s/2):f(P[1],H,P[2],''+s/2))+(M.k===3?'':rest&&dist(H,P[far])>55?f(H,P[far],P[v],''+rest):'')}}
 // 頂点の名前（オレンジの○を押すと、そこから垂線をひく）
 P.forEach((p,i)=>{const l=dist(p,ct)||1,x=(p[0]-ct[0])/l,y=(p[1]-ct[1])/l;o+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${i===v?12:10}" fill="${i===v?OC:'#fff'}" stroke="${OC}" stroke-width="5"/>`+tx(p[0]+x*31,p[1]+y*29+8,NM[i],INK,24);at('pynh'+i,p)});
 if(H&&done){const l=dist(H,ct)||1;const near=P.some(p=>dist(p,H)<14);if(!near)o+=tx(H[0]+(H[0]-P[v][0])/(dist(H,P[v])||1)*22+(v===0?0:4),H[1]+(H[1]-P[v][1])/(dist(H,P[v])||1)*22+7,'H',INK,20)}
 $('pyn1').firstChild.innerHTML=o;sel('pynk',M.k);sel('pynv',v);$('pynM').hidden=!sas;put2('pynnl',M.k===0?'ACの長さ':'ABの長さ');$('pynno').textContent=M.n+'cm';$('pynmo').textContent=M.m+'cm';setv('pynn',M.n);setv('pynm',M.m);
 const J=j*j,ar=(a,b)=>J%2?`[${a*J}＋${b*J===1?'':b*J}√{3}/2]`:`${a*J/2}＋${km(b*J/2,3)}`;let e;
 if(!done||!ok)e=v<0||!done?'どの頂点から垂線をひくと、<br>三角定規の形ができる？':sas?`${M.k===2?60:120}°の角が<br>2つに分かれてしまう`:`15°・75°の三角形が<br>残ってしまう`;
 else if(!sas)e=M.k===0?`BC ＝ BH＋CH ＝ ${cl('c',km(j,3)+'＋'+j)}<br>AB ＝ AH×√{2} ＝ ${cl('c',km(j,6))}<br>面積 ＝ BC×AH÷2 ＝ ${cl('c',ar(3,1))}`:`BC ＝ BH＋CH ＝ ${cl('c',km(j,3)+'＋'+j)}<br>AC ＝ AH×√{2} ＝ ${cl('c',km(j,2))}<br>面積 ＝ BC×AH÷2 ＝ ${cl('c',ar(1,1))}`;
 else{const s=v===0?M.n:M.m,w=v===0?M.m:M.n,rest=Math.abs(w+(M.k===3?s/2:-s/2)),h2=3*s*s/4,L=h2+rest*rest,a=v===0?'AH':'CH',r=v===0?'CH':'AH';e=(rest?`AC² ＝ ${a}²＋${r}² ＝ ${h2}＋${rest*rest}<br>AC ＝ √{${L}}${rs(L)!==`√{${L}}`?' ＝ '+cl('c',rs(L)):''}`:`HとAが重なる（∠A＝90°）<br>AC ＝ CH ＝ ${cl('c',rs(L))}`)+`<br>面積 ＝ ${v===0?'BC':'AB'}×${a}÷2 ＝ ${cl('c',rq(M.n*M.m,4,3))}`}
 put('pyneq',`<div>${H_(e)}</div>`);
 stk('pynsay',['三角形の頂点（オレンジの○）を指でタップすると、そこから向かいの辺に<b>垂線</b>をひけます。三角定規の形（30°・60°・90° や 45°・45°・90°）ができる頂点をさがそう。','正解！　2つとも<b>三角定規の形</b>になりました。青い辺の長さと辺の比を使えば、ほかの長さがすべて求められます。','おしい！　片方は三角定規の形ですが、もう片方に<b>15°と75°</b>の三角形ができました。これでは辺の比が使えません。45°・60°・30°の角を<b>残す</b>ように、ひいてみよう。',M.k===2&&(v===0?M.m*2===M.n:M.n*2===M.m)?`正解！　この長さのときは、ちょうど角${v===0?'C':'A'}が90°です。三角形ABCがそのまま、<b>30°・60°・90°</b>の三角定規の形になります。`:`正解！　分かっている角を残すと、<b>30°・60°・90°</b>の三角形（黄色）ができます。もう1つの直角三角形で、三平方の定理を使えばACが求められます。${M.k===3?'角が90°より大きいので、垂線は三角形の<b>外側</b>に出ます。':''}`,'おしい！　分かっている角Bが、2つに分かれてしまいました。角Bを<b>残す</b>ように、ほかの頂点からひいてみよう。'],v<0||!done?0:ok?(sas?3:1):sas?4:2)};
const H_=s=>H(s);
inp('pynn',v=>M.n=v,g.live('n'));inp('pynm',v=>M.m=v,g.live('m'));[0,1,2].forEach(i=>dragOn('pyn1','pynh'+i,()=>{},()=>set(i)));
animate($('pyn1'),step);
parts.twosetsq={get:()=>({kind:M.k,from:M.v,n:M.n,m:M.m}),start:d=>{if(d){M.k=d.kind;M.v=d.from;M.n=d.n;M.m=d.m}M.t=M.v<0?0:1;g.clear();M.key='';setv('pynn',M.n,1);setv('pynm',M.m,1);step(0)}};
}

/* ---- 6. 三角形の高さ ---- */
{
// [AB, BC, CA の長さ, x の答え, 高さの2乗, はじめの x]
const Q=[[13,14,15,5,144,9],[10,21,17,6,64,8.5],[5,6,7,1,24,3.5],[5,8,7,2.5,18.75,4.5]],M={q:0,x:9,s:false,run:false,key:''},g=glide(),Y=360;
$('pye1').innerHTML='<g></g>'+hit('pyeh',40);pick('pyek',Q.map(q=>`${q[0]}・${q[1]}・${q[2]}`),i=>{M.q=i;M.x=Q[i][5];M.s=false;M.run=false;const[l,h]=lim();$('pyex').min=l;$('pyex').max=h});
const lim=()=>{const[c,a,b]=Q[M.q];return[Math.max(0,a-b),Math.min(c,a)]},fr=v=>Number.isInteger(v)?''+v:rq(Math.round(v*4),4);
const step=dt=>{const gk=g.step({x:M.x},dt),k=[gk,M.x,M.q,M.s,FV].join();if(k===M.key)return;M.key=k;
 const[c,a,b,X,h2]=Q[M.q],x=g.V.x,ok=Math.abs(M.x-X)<1e-6&&Math.abs(x-X)<.012,U=Math.min(500/a,284/Math.sqrt(Math.max(c*c-lim()[0]**2,b*b-(a-lim()[1])**2))),x0=310-a*U/2,B=[x0,Y],C=[x0+a*U,Y],Hh=[x0+x*U,Y],h1=Math.sqrt(Math.max(0,c*c-x*x)),h3=Math.sqrt(Math.max(0,b*b-(a-x)**2)),P=[Hh[0],Y-h1*U],R=[Hh[0],Y-h3*U],top=Math.max(h1,h3)*U;let o=card;
 o+=ln([Hh[0],Y],[Hh[0],Y-top-14],GY,2.5,dash);
 o+=pg([B,Hh,P],AL,'fill-opacity=".75"')+pg([C,Hh,R],BL,'fill-opacity=".75"')+ln(B,C,INK,5)+ln(B,P,AC,6)+ln(C,R,BC,6);
 if(ok)o+=ln(Hh,P,XC,6);else o+=ln(Hh,P,AC,3.5,'opacity=".8" transform="translate(-4 0)"')+ln(Hh,R,BC,3.5,'opacity=".8" transform="translate(4 0)"');
 o+=sq(Hh,C,P,32)+tx(B[0]-16,Y+8,'B',INK,22)+tx(C[0]+16,Y+8,'C',INK,22);
 o+=lab(B,P,C,c,AC,24,18)+lab(C,R,B,b,BC,24,18);
 if(ok)o+=spot(P,INK,8)+tx(P[0],P[1]-14,'A',INK,24)+tx(Hh[0]+(x<a/2?12:-12),Y-h1*U*.42,h2===18.75?'[5√{3}/2]':rs(h2),XC,26,x<a/2?'start':'end');
 else o+=spot(P,AC,9)+spot(R,BC,9);
 // x と 14−x
 const y=Y+34,br=(p,q,c)=>`<path d="M${f1(p)} ${y-9}v9H${f1(q)}v-9" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;if(x*U>8)o+=br(B[0],Hh[0]-3,AC);o+=br(Hh[0]+3,C[0],BC);
 o+=tx(Math.max(B[0]+x*U/2,x0+8),y+27,ok?`@x＝${fr(X)}`:'@x',AC,22)+tx((Hh[0]+C[0])/2,y+27,ok?fr(a-X):`${a}−@x`,BC,22)+tx(604,34,`BC＝${a}cm`,INK,19,'end')+tx(Hh[0]+26,Y+26,'H',INK,20)+knob(...Hh);
 $('pye1').firstChild.innerHTML=o;at('pyeh',Hh);sel('pyek',M.q);setv('pyex',M.x);$('pyexo').textContent=(Math.round(M.x*10)/10)+'cm';
 const v1=c*c-M.x**2,v2=b*b-(a-M.x)**2,n2=v=>Math.abs(v-Math.round(v))<1e-9?''+Math.round(v):v.toFixed(2).replace(/0$/,'');
 cel('pyecell',[['左の三角形から<br>高さ²',n2(v1),'a'],['右の三角形から<br>高さ²',n2(v2),'b']]);
 put2('pyeeq',`<span>${cl('a',`${c}²−@x²`)} ＝ ${cl('b',`${b}²−（${a}−@x）²`)}</span>`);
 $('pyego').textContent=ok?'もう一度さがす':'高さをそろえる';$('pyes').textContent=M.s?'計算をかくす':'計算で求める';press($('pyes'),M.s);
 const HT=['12','8','2√{6}','[5√{3}/2]'][M.q],AR=['14×12÷2＝84','21×8÷2＝84','6×2√{6}÷2＝6√{6}','8×[5√{3}/2]÷2＝10√{3}'][M.q];
 stk('pyesay',['棒ABと棒ACの先は、まだ別の高さにあります。Hを動かして、<b>先がぴったり重なる所</b>をさがそう。',`2本の棒の先が重なり、三角形ABCができました。高さが等しいので、2つの式も等しくなります。高さは <b>${HT}cm</b>、面積は ${AR}（cm²）です。`,
  `${c*c}−@x² ＝ ${b*b}−（${a*a}−${2*a}@x＋@x²）<br>${c*c} ＝ ${b*b-a*a<0?mn(b*b-a*a):b*b-a*a}＋${2*a}@x<br>@x ＝ <b>${fr(X)}</b><br>高さ ＝ √{${c}²−${X===2.5?'2.5':X}²} ＝ <b>${HT}</b>（cm）<br>面積 ＝ ${AR}（cm²）`],M.s?2:ok?1:0)};
$('pyego').onclick=()=>{const q=Q[M.q];M.x=M.x===q[3]?q[5]:q[3]};$('pyes').onclick=()=>M.s=!M.s;
const snap=v=>{const X=Q[M.q][3];return Math.abs(v-X)<.3?X:Math.round(v*10)/10};
$('pyex').oninput=e=>{M.x=snap(+e.target.value);g.free('x')};
dragOn('pye1','pyeh',p=>{const[c,a]=Q[M.q],[l,h]=lim(),b=Q[M.q][2],U=Math.min(500/a,284/Math.sqrt(Math.max(c*c-l*l,b*b-(a-h)**2)));let v=clamp((p.x-310+a*U/2)/U,l,h);v=snap(v);g.hold('x',v);M.x=v},null,()=>g.free('x'));
animate($('pye1'),step);
parts.triheight={get:()=>({q:M.q,px:M.x,sol:M.s}),start:d=>{if(d){M.q=d.q;M.x=d.px;M.s=d.sol}const[l,h]=lim();$('pyex').min=l;$('pyex').max=h;g.clear();M.key='';setv('pyex',M.x,1);step(0)}};
}

/* ---- 7. 2点の距離 ---- */
{
const M={m:0,p:[[-3,-1],[3,3],[-1,-4]],key:''},g=glide(),U=40,P=(x,y)=>[310+U*x,225-U*y],NM='ABC',PC=[INK,INK,INK];let ax='';
for(let i=-7;i<=7;i++)ax+=ln(P(i,-5),P(i,5),i?'#d9e5ec':INK,i?1.5:2.5);for(let j=-5;j<=5;j++)ax+=ln(P(-7,j),P(7,j),j?'#d9e5ec':INK,j?1.5:2.5);
ax+=tx(600,217,'@x',INK,20)+tx(328,28,'@y',INK,20)+tx(298,244,'O',INK,17);[-5,5].forEach(v=>ax+=tx(P(v,0)[0],244,mn(v),SB,15)+tx(300,P(0,v)[1]+(v>0?16:-4),mn(v),SB,15,'end'));
$('pyf1').innerHTML='<g></g>'+[0,1,2].map(i=>hit('pyfh'+i,34)).join('');pick('pyfm',['2点の距離','3点の三角形'],i=>M.m=i);
const ring=p=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="11" fill="#fff" stroke="${OC}" stroke-width="5"/>`,d2=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2;
const step=dt=>{const T={};M.p.forEach((p,i)=>{T['x'+i]=p[0];T['y'+i]=p[1]});const gk=g.step(T,dt),k=[gk,M.m,M.p,FV].join();if(k===M.key)return;M.key=k;
 const V=[0,1,2].map(i=>[g.V['x'+i],g.V['y'+i]]),S=V.map(p=>P(...p)),[A,B,C]=M.p;let o=card+ax;
 const nm=(i,G)=>{const s=`${NM[i]}(${mn(M.p[i][0])}, ${mn(M.p[i][1])})`,w=wd(s,18)/2,dx=S[i][0]-G[0],dy=S[i][1]-G[1],sx=S[i][0]+Math.sign(dx)*(w+20);return Math.abs(dx)>Math.abs(dy)*1.2&&sx-w>10&&sx+w<610?tx(sx,S[i][1]+6,s,INK,18):tx(clamp(S[i][0],w+8,612-w),clamp(S[i][1]+(dy>=0?38:-26),20,442),s,INK,18)};
 const w=Math.abs(A[0]-B[0]),h=Math.abs(A[1]-B[1]),n=w*w+h*h;
 if(!M.m){const H0=[S[1][0],S[0][1]],G=[(S[0][0]+S[1][0]+H0[0])/3,(S[0][1]+S[1][1]+H0[1])/3];
  if(w&&h)o+=pg([S[0],H0,S[1]],YL,'fill-opacity=".6"')+sq(H0,S[0],S[1],14);o+=ln(S[0],H0,AC,5)+ln(H0,S[1],BC,5)+ln(S[0],S[1],CC,6);
  if(w)o+=lab(S[0],H0,h?G:[G[0],G[1]-9],w,AC,24,18);if(h)o+=lab(H0,S[1],w?G:[G[0]-9,G[1]],h,BC,24,16);if(w&&h)o+=lab(S[0],S[1],G,rs(n),CC,25,20);
  o+=ring(S[0])+ring(S[1])+[0,1].map(i=>nm(i,mp(S[0],S[1]))).join('');
  cel('pyfcell',[['横の差',w,'a'],['縦の差',h,'b'],['AB',n?rs(n):'0','c']]);
  put2('pyfeq',n?`AB ＝ √{${w}²＋${h}²}<br>＝ √{${n}}${rs(n)!==`√{${n}}`?` ＝ ${cl('c',rs(n))}`:''}`:'AB ＝ 0<br>&nbsp;')}
 else{const G=[(S[0][0]+S[1][0]+S[2][0])/3,(S[0][1]+S[1][1]+S[2][1])/3],L=[d2(A,B),d2(B,C),d2(C,A)],cr=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]),sL=[...L].sort((a,b)=>a-b),r=cr&&sL[0]+sL[1]===sL[2],is=cr&&(L[0]===L[1]||L[1]===L[2]||L[2]===L[0]),E=[[0,1],[1,2],[2,0]],EC=[CC,AC,BC];
  o+=pg(S,cr?YL:'none','fill-opacity=".6"')+E.map(([i,j],e)=>ln(S[i],S[j],EC[e],5)).join('');if(r){const e=L.indexOf(sL[2]),v=3-E[e][0]-E[e][1];o+=sq(S[v],S[E[e][0]],S[E[e][1]],20)}
  if(cr)o+=E.map(([i,j],e)=>lab(S[i],S[j],G,rs(L[e]),EC[e],22,18)).join('');o+=S.map(ring).join('')+[0,1,2].map(i=>nm(i,G)).join('');
  cel('pyfcell',[['AB²',L[0],'c'],['BC²',L[1],'a'],['CA²',L[2],'b']]);const N=!cr?'三角形ができません':r&&is?'直角二等辺三角形':r?'直角三角形':is?'二等辺三角形':'等しい辺も直角もない三角形',NL=['AB','BC','CA'],o3=[0,1,2].sort((a,b)=>L[a]-L[b]);
  put2('pyfeq',`${N}<br><small>${!cr?'3点が一直線に並んでいます':r?`${NL[o3[0]]}²＋${NL[o3[1]]}² ＝ ${NL[o3[2]]}²`:`${NL[o3[0]]}²＋${NL[o3[1]]}² ${sL[0]+sL[1]>sL[2]?'＞':'＜'} ${NL[o3[2]]}²`}</small>`)}
 $('pyf1').firstChild.innerHTML=o;S.forEach((p,i)=>at('pyfh'+i,i<2||M.m?p:null));sel('pyfm',M.m);
 stk('pyfsay',['点Aと点Bを結ぶ線分を<b>斜辺</b>とする直角三角形を、座標の線にそってかきます。横の差と縦の差が分かれば、三平方の定理で<b>AB</b>が求められます。','AとBの一方の座標が同じときは、三平方の定理を使わなくても、<b>差がそのまま距離</b>になります。','3辺の長さを求めると、どんな三角形かが分かります。2辺の2乗の和が、残りの辺の2乗と<b>等しければ直角三角形</b>です。点を動かして、直角二等辺三角形も作ってみよう。'],M.m?2:w&&h?0:1)};
[0,1,2].forEach(i=>dragOn('pyf1','pyfh'+i,p=>{const x=clamp((p.x-310)/U,-6,6),y=clamp((225-p.y)/U,-4,4),q=[Math.round(x)||0,Math.round(y)||0];if(M.p.some((r,j)=>j!==i&&(j<2||M.m)&&r[0]===q[0]&&r[1]===q[1]))return;g.hold('x'+i,x);g.hold('y'+i,y);M.p[i]=q},null,()=>g.free('x'+i,'y'+i)));
animate($('pyf1'),step);
parts.ptdist={get:()=>({mode:M.m,pts:M.p.map(p=>[...p])}),start:d=>{if(d){M.m=d.mode;M.p=d.pts.map(p=>[...p])}g.clear();M.key='';step(0)}};
}

/* ---- 8. 円の弦と接線 ---- */
{
const M={m:0,r:5,d:3,L:13,rt:5,key:''},g=glide(),U=33,W=26;$('pyg1').innerHTML='<g></g>'+hit('pygh',42);pick('pygm',['弦の長さ','接線の長さ'],i=>M.m=i);
const step=dt=>{const gk=g.step({r:M.r,d:M.d,L:M.L,rt:M.rt},dt),k=[gk,M.m,M.r,M.d,M.L,M.rt,FV].join();if(k===M.key)return;M.key=k;const V=g.V;let o=card,H0;
 if(!M.m){const O=[310,232],R=V.r*U,y=O[1]-V.d*U,x=Math.sqrt(Math.max(0,V.r**2-V.d**2))*U,A=[O[0]-x,y],B=[O[0]+x,y],m=[O[0],y],n=M.r**2-M.d**2;H0=m;
  o+=`<circle cx="${O[0]}" cy="${O[1]}" r="${f1(R)}" fill="#fff" stroke="${INK}" stroke-width="4"/>`;if(V.d>.05)o+=pg([O,m,B],YL)+ln(O,m,AC,5)+ln(O,B,CC,5);
  o+=ln(A,B,INK,4)+ln(m,B,BC,6)+(V.d>.4?sq(m,O,B,14):'')+spot(O)+tx(O[0]-(V.d<1?28:6),O[1]+30,'O',INK,22)+tx(A[0]-20,A[1]+2,'A',INK,22)+tx(B[0]+20,B[1]+2,'B',INK,22);
  if(M.d){o+=tx(m[0]-12,(O[1]+y)/2+8,M.d,AC,24,'end')+lab(O,B,m,M.r,CC,24,17)+tx((m[0]+B[0])/2+10,y-13,rs(n),BC,24)}else o+=tx((m[0]+B[0])/2+10,y-13,M.r,CC,24);
  o+=tx(m[0]-(M.d?32:0),y-28,'M',INK,20)+knobV(...m);
  cel('pygcell',[['OMの長さ',M.d,'a'],['半径',M.r,'c'],['弦AB',n?rs(4*n):'0','b']]);
  put2('pygeq',M.d?`BM ＝ √{${M.r}²−${M.d}²} ＝ ${cl('b',rs(n))}<br>AB ＝ 2 × BM ＝ ${cl('b',rs(4*n))}`:`弦が中心Oを通るとき<br>AB ＝ 直径 ＝ ${cl('b',2*M.r)}`)}
 else{const r=V.rt*W,O=[26+6*W,220],P=[O[0]+V.L*W,O[1]],f=Math.acos(V.rt/V.L),T=[O[0]+r*Math.cos(f),O[1]-r*Math.sin(f)],T2=[T[0],2*O[1]-T[1]],n=M.L**2-M.rt**2,e=(p,k)=>[p[0]+(p[0]-P[0])*k,p[1]+(p[1]-P[1])*k];H0=P;
  o+=`<circle cx="${O[0]}" cy="${O[1]}" r="${f1(r)}" fill="#fff" stroke="${INK}" stroke-width="4"/>`+pg([O,T,P],YL)+ln(P,e(T2,.1),GY,4)+ln(O,T2,GY,3,dash)+ln(P,e(T,.1),BC,3)+ln(P,T,BC,6)+ln(O,T,AC,5)+ln(O,P,CC,5)+sq(T,O,P,16)+sq(T2,O,P,14,GY)+spot(O)+spot(T,INK,7)+spot(T2,GY,7);
  o+=tx(O[0]-18,O[1]+8,'O',INK,22)+tx(T[0]+6,T[1]-20,'A',INK,22)+tx(T2[0]+6,T2[1]+34,'B',INK,22)+tx(P[0]+32,P[1]+8,'P',INK,22)+lab(O,T,P,M.rt,AC,24,15)+lab(T,P,O,rs(n),BC,24,18)+tx((O[0]+P[0])/2+6,O[1]+31,M.L,CC,24)+knob(...P);
  cel('pygcell',[['半径OA',M.rt,'a'],['OP',M.L,'c'],['接線PA',rs(n),'b']]);put2('pygeq',`PA ＝ √{${M.L}²−${M.rt}²}<br>＝ √{${n}}${rs(n)!==`√{${n}}`?` ＝ ${cl('b',rs(n))}`:''}`)}
 $('pyg1').firstChild.innerHTML=o;at('pygh',H0);sel('pygm',M.m);$('pygA').hidden=!!M.m;$('pygB').hidden=!M.m;
 $('pygro').textContent=M.r+'cm';$('pygdo').textContent=M.d+'cm';$('pygqo').textContent=M.rt+'cm';$('pyglo').textContent=M.L+'cm';setv('pygr',M.r);setv('pygd',M.d);setv('pygq',M.rt);setv('pygl',M.L);
 stk('pygsay',['中心Oから弦に<b>垂線</b>をひくと、弦のまん中Mを通ります。半径OBをひけば、<b>直角三角形OMB</b>が見えます。弦が中心に近いほど、弦は長くなります。','弦が中心を通ると、<b>直径</b>になります。これがいちばん長い弦です。','円の接線は、接点を通る<b>半径に垂直</b>です。だから、OPを<b>斜辺</b>とする直角三角形ができます。もう1本の接線PBも、PAと同じ長さです。'],M.m?2:M.d?0:1)};
const sr=v=>{M.r=v;M.d=Math.min(M.d,v-1)},sq2=v=>{M.rt=v;M.L=Math.max(M.L,v+1)};
inp('pygr',sr,g.live('r'));inp('pygd',v=>{M.d=Math.min(v,M.r-1)},v=>g.live('d')(v===null?null:Math.min(v,M.r-1)));inp('pygq',sq2,g.live('rt'));inp('pygl',v=>M.L=Math.max(v,M.rt+1),v=>g.live('L')(v===null?null:Math.max(v,M.rt+1)));
['pygd','pygl'].forEach(i=>$(i).addEventListener('change',()=>{M.key=''}));
dragOn('pyg1','pygh',p=>{if(M.m){const v=clamp((p.x-26-6*W)/W,M.rt+1,14);g.hold('L',v);M.L=Math.round(v)}else{const v=clamp((232-p.y)/U,0,M.r-1);g.hold('d',v);M.d=Math.round(v)}},null,()=>g.free('d','L'));
animate($('pyg1'),step);
parts.chordtan={get:()=>({mode:M.m,r:M.r,d:M.d,len:M.L,r2:M.rt}),start:d=>{if(d){M.m=d.mode;M.r=d.r;M.d=d.d;M.L=d.len;M.rt=d.r2}g.clear();M.key='';setv('pygr',M.r,1);setv('pygd',M.d,1);setv('pygq',M.rt,1);setv('pygl',M.L,1);step(0)}};
}

/* ---- 9. 折り返した長方形 ---- */
{
// 紙の角 A(左上) B(左下) C(右下) D(右上)。u：1cm の大きさ、o：B の場所
const K=[{nm:'角を辺へ',w:12,h:8,u:38,o:[82,398]},{nm:'対角線で',w:8,h:4,u:56,o:[86,404]},{nm:'頂点から',w:10,h:8,u:41,o:[105,388]}];
const M={m:0,p:4,f:false,q:[0,0],t:0,s:false,dr:false,key:''},g=glide();$('pyh1').innerHTML='<g></g>'+hit('pyhh',42);
pick('pyhk',K.map(k=>k.nm),i=>{M.m=i;M.f=M.s=false;M.q=[0,0];M.t=0});
const refl=(p,o,n)=>{const d=2*((p[0]-o[0])*n[0]+(p[1]-o[1])*n[1])/(n[0]**2+n[1]**2);return[p[0]-n[0]*d,p[1]-n[1]*d]};
const cut=(P,fn)=>{const o=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=fn(p),b=fn(q);if(a>=-1e-9)o.push(p);if(a*b<0&&Math.abs(a)>1e-9&&Math.abs(b)>1e-9)o.push(mp(p,q,a/(a-b)))});return o};
// 折り目の線で、t（0〜1）だけ持ち上げて折った点。持ち上がった分だけ、少し大きく見せる
const fold=(p,o,n,t)=>{const l=Math.hypot(...n),d=((p[0]-o[0])*n[0]+(p[1]-o[1])*n[1])/l,a=t*Math.PI,z=Math.abs(d)*Math.sin(a)*.05,k=d*(Math.cos(a)-1)/l,q=[p[0]+n[0]*k,p[1]+n[1]*k];return[q[0]+(q[0]-5)*z*.25,q[1]+(q[1]-3)*z*.25]};
const E2=()=>[[0,8],[10,3]];
const step=dt=>{if(!M.dr){const to=M.f?[M.p,8]:[0,0];if(M.m===0)M.q=M.q.map((v,i)=>calm?to[i]:Math.abs(v-to[i])<.004?to[i]:ease(v,to[i],dt,5));else M.t=calm?+M.f:to1(M.t,+M.f,dt,.9)}
 const done=!M.dr&&M.f&&(M.m?M.t===1:M.q[0]===M.p&&M.q[1]===8),k=[M.m,M.p,M.f,M.q,M.t,M.s,M.dr,FV].join();if(k===M.key)return;M.key=k;
 const c=K[M.m],S=p=>[c.o[0]+p[0]*c.u,c.o[1]-p[1]*c.u],{w,h}=c,A=[0,h],B=[0,0],C=[w,0],D=[w,h],R=[A,B,C,D],hid=(P)=>pg(P.map(S),'#fff',st(INK,3.5)),back=P=>pg(P.map(S),OL,st(OC,3));let o=card,kn,F,X=M.p,x=(64+X*X)/16;
 const nm=(p,s,dx,dy)=>{const q=S(p);return tx(q[0]+dx,q[1]+dy+7,s,INK,21)};
 o+=pg(R.map(S),'none',st(GY,2.5)+' stroke-dasharray="3 8"');
 if(M.m===0){const q=M.q,l=q[0]**2+q[1]**2;if(l<.02){o+=hid(R)}else{const m=[q[0]/2,q[1]/2],fn=p=>(p[0]-m[0])*q[0]+(p[1]-m[1])*q[1],fl=cut(R,p=>-fn(p)).map(p=>refl(p,m,q));o+=hid(cut(R,fn));
   if(done){o+=pg([A,[0,x],[X,8]].map(S),YL,st(INK,3.5))}o+=back(fl)}
  kn=q;if(l>.02&&!done)o+='';
  if(done){const e=[0,x],a=S(A),b=S(e),p=S([X,8]),G=mp(a,p);o+=ln(a,p,AC,6)+ln(a,b,BC,6)+ln(b,p,CC,6)+ln(b,S(B),CC,4,dash)+sq(a,b,p,15)+tx(...[mp(a,p)[0],a[1]-16],X+'cm',AC,22)+tx(a[0]-12,mp(a,b)[1]+8,'8−@x',BC,22,'end')+tx(b[0]-12,mp(b,S(B))[1]+8,'@x',CC,24,'end')+(X>2?lab(b,p,a,'@x',CC,26,18):lab(b,p,a,'@x',CC,24,16))+nm(e,'E',-20,0)+tx(p[0]+24,p[1]-14,'P',INK,21,'start')}
  o+=nm(A,'A',-18,-12)+(done?nm(B,'B',-18,10):'')+nm(C,'C',18,10)+nm(D,'D',18,-12)}
 else{const o0=M.m===1?[0,0]:[0,8],n=M.m===1?[4,-8]:[5,10],t=M.t,tri=M.m===1?[B,C,D]:[A,D,E2()[1]],rest=M.m===1?[A,B,D]:[A,B,C,E2()[1]],pt=M.m===1?C:D,q=fold(pt,o0,n,t),fp=refl(pt,o0,n);kn=q;F=M.m===1?[3,4]:[6,0];
  o+=hid(rest);if(done)o+=pg((M.m===1?[A,B,F]:[F,C,E2()[1]]).map(S),YL,st(INK,3.5));
  const P=tri.map(p=>fold(p,o0,n,t));o+=t===0?pg(P.map(S),'#fff',st(INK,3.5))+ln(S(tri[0]),S(tri[2]),OC,3,dash):t<.5?pg(P.map(S),'#fff',st(INK,3.5)):back(P);if(t===0&&M.m===1)o+='';
  if(done){const f=S(F);if(M.m===1){const a=S(A),b=S(B);o+=ln(a,b,AC,6)+ln(a,f,BC,6)+ln(b,f,CC,6)+ln(f,S(D),CC,4,dash)+sq(a,b,f,15)+tx(a[0]-12,mp(a,b)[1]+8,'4cm',AC,22,'end')+tx(mp(a,f)[0],a[1]-15,'@x',BC,24)+lab(b,f,a,'8−@x',CC,24,16,.45)+tx(mp(f,S(D),.62)[0],a[1]-15,'8−@x',CC,22)+tx(f[0]+4,f[1]-18,'F',INK,21)}
   else{const e=S(E2()[1]),cc=S(C),b=S(B);o+=ln(f,cc,AC,6)+ln(cc,e,BC,6)+ln(f,e,CC,6)+ln(e,S(D),CC,4,dash)+sq(cc,f,e,15)+tx(mp(f,cc)[0],cc[1]+32,'4cm',AC,22)+tx(mp(b,f)[0],cc[1]+32,'6cm',SB,20)+tx(cc[0]+12,mp(cc,e)[1]+8,'8−@x',BC,22,'start')+tx(cc[0]+12,mp(e,S(D))[1]+8,'@x',CC,24,'start')+lab(f,e,cc,'@x',CC,26,16)+tx(mp(S(A),f)[0]-14,mp(S(A),f)[1]+16,'10cm',SB,20,'end')+nm(E2()[1],'E',20,0)+tx(f[0]-28,f[1]-9,'F',INK,21)}}
  o+=nm(A,'A',-18,M.m===1?-12:-12)+nm(B,'B',-18,10)+(M.m===1?(t===0?'':nm(C,'C',18,10))+(done?tx(S(q)[0]+34,S(q)[1]+2,'C',INK,21):''):nm(C,'C',18,12))+(M.m===2&&!(done||M.t>0)?'':nm(D,'D',18,-12))}
 if(!done){const cx=S([w/2,0]);o+=tx(cx[0],cx[1]+33,w+'cm',SB,20)+tx(S(A)[0]-14,S([0,h/2])[1]+7,h+'cm',SB,20,'end')}
 const kp=S(kn),kc=M.m===0?'B':M.m===1?'C':'D';o+=(done?knob4(...kp):`<circle cx="${f1(kp[0])}" cy="${f1(kp[1])}" r="30" fill="${OC}" opacity=".18"/>`+knob4(...kp))+(done||M.m===0&&M.q[0]+M.q[1]>.1||M.t>0?'':tx(kp[0]+(M.m===2?0:M.m?38:34),kp[1]+(M.m===2?-32:M.m?9:-26),kc,OC,24));
 $('pyh1').firstChild.innerHTML=o;at('pyhh',kp);sel('pyhk',M.m);$('pyhP').hidden=M.m!==0;$('pyhpo').textContent=M.p+'cm';setv('pyhp',M.p);
 $('pyhgo').textContent=M.f?'もとにもどす':'折る';put2('pyhs',M.s?'計算をかくす':'@xを求める');press($('pyhs'),M.s);$('pyhs').disabled=!done;
 put2('pyheq',!done?'折ると、直角三角形ができる':M.m===0?`${cl('a',X+'²')} ＋ ${cl('b','（8−@x）²')} ＝ ${cl('c','@x²')}`:M.m===1?`${cl('a','4²')} ＋ ${cl('b','@x²')} ＝ ${cl('c','（8−@x）²')}`:`${cl('a','4²')} ＋ ${cl('b','（8−@x）²')} ＝ ${cl('c','@x²')}`);
 const s0=`${X*X}＋64−16@x＋@x² ＝ @x²<br>16@x ＝ ${X*X+64}<br>@x ＝ <b>${rq(X*X+64,16)}</b>（cm）`;
 stk('pyhsay',[['角Bを、辺ADの上に重ねるように折ります。角Bを指でつかんで、紙を折ってみよう。','対角線BDを折り目にして折ります。角Cを指でつかんで、紙を折ってみよう。','頂点Aを通る線を折り目にして、角Dを辺BCの上に重ねます。角Dを指でつかんで、紙を折ってみよう。'][M.m],
  ['折っても長さは変わらないので、<b>EB＝EP＝@x</b>。残りの AE は 8−@x です。黄色い直角三角形AEPで、三平方の定理を使います。','折った角と、平行線の錯角から、三角形FBDは<b>二等辺三角形</b>。FB＝FD＝8−@x です。黄色い直角三角形ABFで、三平方の定理を使います。','AF＝AD＝10cm なので、直角三角形ABFから BF＝6cm、FC＝4cm。<b>DE＝FE＝@x</b> とすると EC＝8−@x です。黄色い直角三角形FCEで、三平方の定理を使います。'][M.m],
  [s0,'16＋@x² ＝ 64−16@x＋@x²<br>16@x ＝ 48<br>@x ＝ <b>3</b>（cm）','16＋64−16@x＋@x² ＝ @x²<br>16@x ＝ 80<br>@x ＝ <b>5</b>（cm）'][M.m]],!done?0:M.s?2:1)};
$('pyhgo').onclick=()=>{M.f=!M.f;if(!M.f)M.s=false};$('pyhs').onclick=()=>M.s=!M.s;inp('pyhp',v=>M.p=v);
dragOn('pyh1','pyhh',p=>{const c=K[M.m],x=(p.x-c.o[0])/c.u,y=(c.o[1]-p.y)/c.u;if(M.m===0){M.q=[clamp(x,0,8),clamp(y,0,8)];if(M.q[1]>7.3){M.q=[clamp(x,1.6,6.4),8];M.p=clamp(Math.round(M.q[0]/2)*2,2,6);M.f=true}else M.f=false}
 else{const a=M.m===1?[8,0]:[10,8],b=M.m===1?[4.8,6.4]:[6,0],s=clamp(((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/((b[0]-a[0])**2+(b[1]-a[1])**2),0,1);M.t=Math.acos(1-2*s)/Math.PI;M.f=M.t>.5}},()=>{M.dr=true},()=>{M.dr=false;if(!M.f)M.s=false});
animate($('pyh1'),step);
parts.foldrect={get:()=>({kind:M.m,ap:M.p,on:M.f,sol:M.s}),start:d=>{if(d){M.m=d.kind;M.p=d.ap;M.f=d.on;M.s=d.sol}M.q=M.f?[M.p,8]:[0,0];M.t=M.m?+M.f:0;M.dr=false;M.key='';setv('pyhp',M.p,1);step(0)}};
}

/* ---- 10. 直方体の対角線 ---- */
const R2=Math.SQRT2,T4=-3*Math.PI/4,boxV=(a,b,c)=>[[-a,-b,c],[a,-b,c],[a,b,c],[-a,b,c],[-a,-b,-c],[a,-b,-c],[a,b,-c],[-a,b,-c]].map(p=>p.map(x=>x/2)),boxF=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
// 立体の頂点の名前を、立体の外側に置く
const tag=(P,ct,s,i,z=20,d=19)=>{const x=P[0]-ct[0],y=P[1]-ct[1],l=Math.hypot(x,y)||1;return tx(P[0]+x/l*d,P[1]+y/l*d+7,s,INK,z)};
{
const M={a:6,b:3,c:2,k:0,t:0,key:''},g=glide(),V=orbit('pyi1'),W=swing(V);pick('pyik',['底面の対角線EG','立体の対角線AG'],i=>M.k=i);
const step=dt=>{W.step(dt);M.t=to1(M.t,M.k,dt,2);const gk=g.step({a:M.a,b:M.b,c:M.c},dt),k=[V.step(dt),gk,M.a,M.b,M.c,M.k,M.t,FV].join();if(k===M.key)return;M.key=k;
 const{a,b,c}=g.V,S=solid(boxV(a,b,c),boxF),cm=camera(V.y,V.e),scr=place(186,222,292/Math.hypot(a,b,c)),P=boxV(a,b,c).map(p=>scr(cm(p))),[A,,,,E,F,G]=P,ct=[186,222],n=M.a**2+M.b**2,m=n+M.c**2,s=sm(M.t);
 const t1=pg([E,F,G],YL,'fill-opacity=".9"'),t2=pg([A,E,G],'#ffc9a3',`fill-opacity="${(.85*s).toFixed(2)}"`);
 let o=card+paint(S,cm,scr,{op:.42,mid:t1+t2});
 o+=ln(E,G,XC,6)+ln(F,G,BC,6)+ln(E,F,AC,6)+(s?`<g opacity="${s.toFixed(2)}">`+ln(A,E,'#7433c9',6)+ln(A,G,CC,6)+'</g>':'')+sq(F,mp(F,E,1),G,12)+(s>.9?sq(E,A,G,12):'');P.forEach((p,i)=>o+=tag(p,ct,'ABCDEFGH'[i],i));
 // 右：直角三角形を、本当の形でかく
 const u=Math.min(150/Math.max(a,Math.hypot(a,b)),118/Math.max(b,c)),x0=410,f=(y0,w,h,L,NM,col,bg)=>{const p=[x0,y0],q=[x0+w*u,y0],r=[NM[3]?x0:x0+w*u,y0-h*u],rr=NM[3]?p:q,ot=NM[3]?q:p;return pg([p,q,r],bg)+ln(p,q,col[0],5)+ln(rr,r,col[1],5)+ln(ot,r,col[2],5)+sq(rr,ot,r,12)+lab(p,q,r,L[0],col[0],21,17)+lab(rr,r,ot,L[1],col[1],21,12)+lab(ot,r,rr,L[2],col[2],22,14)+tx(p[0]-13,p[1]+16,NM[0],INK,18)+tx(q[0]+14,q[1]+16,NM[1],INK,18)+tx(r[0]+(NM[3]?-14:14),r[1]-3,NM[2],INK,18)};
 o+=f(188,a,b,[M.a,M.b,rs(n)],['E','F','G',0],[AC,BC,XC],YL);if(s)o+=`<g opacity="${s.toFixed(2)}">`+f(398,Math.hypot(a,b),c,[rs(n),M.c,rs(m)],['E','G','A',1],[XC,'#7433c9',CC],'#ffc9a3')+'</g>';
 $('pyi1').innerHTML=o;sel('pyik',M.k);
 put2('pyieq',M.k?`AG² ＝ ${cl('x','EG²')} ＋ ${cl('v','AE²')}<br>＝ ${cl('x',n)} ＋ ${cl('v',M.c**2)} ＝ ${m}<br>AG ＝ ${cl('c',rs(m))}`:`EG² ＝ ${cl('a','EF²')} ＋ ${cl('b','FG²')}<br>＝ ${cl('a',M.a**2)} ＋ ${cl('b',M.b**2)} ＝ ${n}<br>EG ＝ ${cl('x',rs(n))}`);
 [['a',M.a],['b',M.b],['c',M.c]].forEach(([q,v])=>{$('pyi'+q+'o').textContent=v+'cm';setv('pyi'+q,v)});
 stk('pyisay',['まず底面を見ます。黄色い<b>直角三角形EFG</b>で三平方の定理を使うと、底面の対角線EGが分かります。','次に、EGを1辺とする<b>直角三角形AEG</b>を見ます。もう一度、三平方の定理を使えば、AGが分かります。まとめると <b>AG＝√{縦²＋横²＋高さ²}</b> です。'],M.k)};
['a','b','c'].forEach(q=>inp('pyi'+q,v=>M[q]=v,g.live(q)));animate($('pyi1'),step);V.set(-28,24);
parts.boxdiag={get:()=>({la:M.a,lb:M.b,lc:M.c,which:M.k,view:[V.y,V.e]}),start:d=>{if(d){M.a=d.la;M.b=d.lb;M.c=d.lc;M.k=d.which;V.set(...d.view)}W.stop();M.t=M.k;g.clear();M.key='';['a','b','c'].forEach(q=>setv('pyi'+q,M[q],1));step(0)}};
}

/* ---- 11. 円錐と角錐の高さ ---- */
{
const M={k:0,r:6,l:10,a:8,s:9,o:false,t:0,key:''},g=glide(),V=orbit('pyj1');pick('pyjk',['円錐','正四角錐'],i=>{M.k=i;V.set(...(i?[30,18]:[0,18]))});
const step=dt=>{M.t=to1(M.t,+M.o,dt,1.1);const gk=g.step({r:M.r,l:M.l,a:M.a,s:M.s},dt),k=[V.step(dt),gk,M.k,M.r,M.l,M.a,M.s,M.t,FV].join();if(k===M.key)return;M.key=k;
 const v=g.V,r=M.k?v.a/R2:v.r,L=M.k?v.s:v.l,h=Math.sqrt(L*L-r*r),u=Math.min(296/h,300/(2*r)),cm=camera(V.y,V.e),scr=place(172,226,u),q=p=>scr(cm(p)),O=[0,0,-h/2],T=[0,0,h/2],yy=-V.y*RD,B=M.k?ringP(4,r,-h/2,T4)[1]:[r*Math.cos(yy),r*Math.sin(yy),-h/2];
 const S=M.k?solid([...ringP(4,r,-h/2,T4),T],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]):turned([[0,-h/2],[r,-h/2],[0,h/2]]),so=q(O),sa=q(T),sb=q(B);
 const h2=M.k?2*M.s**2-M.a**2:M.l**2-M.r**2,H1=rs(M.k?h2/2:h2),half=rq(M.a,2,2),HN=M.k?h2/2:h2;
 let md='';if(M.k){const R=ringP(4,r,-h/2,T4).map(q);md=ln(R[0],R[2],GY,2.5,dash)+ln(R[1],R[3],GY,2.5,dash)}
 md+=pg([sa,so,sb],YL,'fill-opacity=".95"');let o=card+paint(S,cm,scr,{op:.42,mid:md})+ln(so,sa,XC,5)+ln(so,sb,AC,5)+ln(sa,sb,CC,5)+sq(so,sb,sa,13);
 o+=tag(sa,so,'A',0)+tx(so[0]-14,so[1]+20,'O',INK,20)+tag(sb,so,'B',0);
 if(M.k){const R=ringP(4,r,-h/2,T4).map(q),fr=mp(R[0],R[1]);o+=lab(R[0],R[1],so,M.a+'cm',BC,20,16)}
 // 取り出した直角三角形。立体の中から右へ動きながら、正面を向く
 if(M.t>0){const s=sm(M.t),x0=428,y0=226+h*u/2-6,w=Math.min(1,150/(r*u)),F=[[x0,y0-h*u*w],[x0,y0],[x0+r*u*w,y0]],[a,c,b]=[sa,so,sb].map((p,i)=>[mix(p[0],F[i][0],s),mix(p[1],F[i][1],s)]);o+=pg([a,c,b],YL)+ln(c,a,XC,6)+ln(c,b,AC,6)+ln(a,b,CC,6)+sq(c,b,a,16);
  if(M.t===1)o+=tx(a[0],a[1]-14,'A',INK,21)+tx(c[0]-15,c[1]+18,'O',INK,21)+tx(b[0]+12,b[1]+20,'B',INK,21)+lab(c,b,a,(M.k?half:M.r)+'',AC,24,22)+lab(a,b,c,(M.k?M.s:M.l)+'',CC,24,15)+tx(c[0]-12,(a[1]+c[1])/2+8,H1,XC,26,'end')}
 $('pyj1').innerHTML=o;sel('pyjk',M.k);$('pyjA').hidden=!!M.k;$('pyjB').hidden=!M.k;$('pyjro').textContent=M.r+'cm';$('pyjlo').textContent=M.l+'cm';$('pyjao').textContent=M.a+'cm';$('pyjso').textContent=M.s+'cm';setv('pyjr',M.r);setv('pyjl',M.l);setv('pyja',M.a);setv('pyjs',M.s);
 $('pyjgo').textContent=M.o?'立体の中にもどす':'直角三角形を取り出す';const[c0,m0]=sim(HN),vol=M.k?rq(M.a**2*c0,3,m0):(()=>{const s=rq(M.r**2*c0,3,m0);return s==='1'?'π':s[0]==='['?s.replace('/','π/'):s+'π'})();
 put2('pyjeq',M.k?`OB ＝ 対角線の半分 ＝ ${cl('a',half)}<br>AO² ＝ ${M.s}²−（${half}）² ＝ ${HN}<br>AO ＝ ${cl('x',H1)}`:`AO ＝ √{${M.l}²−${M.r}²}<br>＝ √{${h2}}${rs(h2)!==`√{${h2}}`?` ＝ ${cl('x',H1)}`:''}`);
 cel('pyjcell',[['高さ（cm）',H1,'x'],['体積（cm³）',vol,'']]);
 stk('pyjsay',['円錐を、頂点Aと底面の中心Oを通る平面で切ると、<b>直角三角形AOB</b>が見えます。半径と母線（赤）から、高さが分かります。','正四角錐の高さAOは、底面の<b>対角線の交点O</b>に立っています。直角三角形AOBを使えば、高さが分かります。OBは、底面の対角線の半分です。'],M.k)};
$('pyjgo').onclick=()=>M.o=!M.o;inp('pyjr',v=>M.r=v,g.live('r'));inp('pyjl',v=>M.l=v,g.live('l'));inp('pyja',v=>M.a=v,g.live('a'));inp('pyjs',v=>M.s=v,g.live('s'));
animate($('pyj1'),step);V.set(0,18);
parts.coneheight={get:()=>({kind:M.k,r:M.r,l:M.l,side:M.a,edge:M.s,out:M.o,view:[V.y,V.e]}),start:d=>{if(d){M.k=d.kind;M.r=d.r;M.l=d.l;M.a=d.side;M.s=d.edge;M.o=d.out;V.set(...d.view)}M.t=+M.o;g.clear();M.key='';setv('pyjr',M.r,1);setv('pyjl',M.l,1);setv('pyja',M.a,1);setv('pyjs',M.s,1);step(0)}};
}

/* ---- 12. 最短の糸（直方体） ---- */
{
// 直方体の頂点Aから、向かいの頂点Gまで。通る2つの面の組み合わせは3通り
// f：1つめの面　g：2つめの面　h：間の辺　（頂点は、上 ABCD・下 EFGH ではなく、下 ABCD・上 EFGH）
const RT=[{n:'正面 → 右',f:[0,1,5,4],g:[1,2,6,5],h:[1,5],v:[-34,22],fc:0},{n:'正面 → 上',f:[0,1,5,4],g:[4,5,6,7],h:[4,5],v:[-26,30],fc:0},{n:'左 → 上',f:[3,0,4,7],g:[4,5,6,7],h:[7,4],v:[40,30],fc:90}];
const M={a:4,b:2,c:3,k:0,t:1,seen:[1,0,0],key:''},g=glide(),V=orbit('pyk1'),W=swing(V),C3=['#e0782a','#7433c9','#1f8a4c'];
$('pykcell').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
const go=i=>{M.k=i;M.t=0;M.run=true;M.seen[i]=1;W.go(...RT[i].v)};
const vs=(a,b,c)=>[[-a,-b,-c],[a,-b,-c],[a,b,-c],[-a,b,-c],[-a,-b,c],[a,-b,c],[a,b,c],[-a,b,c]].map(p=>p.map(x=>x/2)),leg=(k,a,b,c)=>[[a+b,c],[a,b+c],[b,a+c]][k];
// 点 p を、辺 uv のまわりに、2つめの面が1つめの面と同じ平面になるまで回す（o：0〜1）
const open=(p,S,R,o)=>{const O=S[R.h[0]],n=sub(S[R.h[1]],O),l=Math.hypot(...n),u=n.map(x=>x/l),q=sub(p,O),rot=t=>{const c=Math.cos(t),s=Math.sin(t),x=crs(u,q),d=dot(u,q)*(1-c);return[0,1,2].map(i=>O[i]+q[i]*c+x[i]*s+u[i]*d)},m=mid(R.f.map(i=>S[i])),far=t=>Math.hypot(...sub(rot(t),m)),z=Math.PI/2*o;return far(.3)>far(-.3)?rot(z):rot(-z)};
const step=dt=>{W.step(dt);if(M.run){M.t=calm?1:Math.min(1,M.t+dt/1.5);if(M.t===1)M.run=false}const gk=g.step({a:M.a,b:M.b,c:M.c},dt),k=[V.step(dt),gk,M.a,M.b,M.c,M.k,M.t,M.seen,FV].join();if(k===M.key)return;M.key=k;
 const{a,b,c}=g.V,S0=vs(a,b,c),R=RT[M.k],S=solid(S0,[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),cm=camera(V.y,V.e),scr=place(150,182,Math.min(214/Math.hypot(a,b,c),60)),P=S0.map(p=>scr(cm(p))),is=(q,f)=>f.every(i=>q.includes(i)),ct=[150,182];
 const[p,q]=leg(M.k,a,b,c),[p1,q1]=leg(M.k,M.a,M.b,M.c),L=[0,1,2].map(i=>{const[x,y]=leg(i,M.a,M.b,M.c);return x*x+y*y}),mnL=Math.min(...L),done=M.seen.every(Boolean);
 // 糸が、間の辺を通る点（展開図で一直線になる所）
 const E0=S0[R.h[0]],E1=S0[R.h[1]],w1=[a,c,b][M.k===0?0:M.k===1?1:1],w2=[b,b,a][M.k],fw=w1/(w1+w2);
 // 正面→右：高さが fw×c。上へ行くとき：Aから見た横の割合が fw
 const X=M.k===0?[E0[0],E0[1],mix(E0[2],E1[2],fw)]:M.k===1?[mix(-a/2,a/2,fw),-b/2,c/2]:[-a/2,mix(-b/2,b/2,fw),c/2],col=C3[M.k];
 let o=card;const vis=i=>cm(S.n[i])[2]>1e-4,fi=S.f.findIndex(f=>is(f,R.f)),gi=S.f.findIndex(f=>is(f,R.g));
 const s1=[scr(cm(S0[0])),scr(cm(X))],s2=[scr(cm(X)),scr(cm(S0[6]))],str=(v,s)=>v?ln(...s,CC,6):ln(...s,CC,4,'stroke-dasharray="2 9"');
 o+=paint(S,cm,scr,{op:.6,face:i=>i===fi?'#fff0c2':i===gi?'#ffdfbd':null,mid:(vis(fi)?'':str(0,s1))+(vis(gi)?'':str(0,s2))})+(vis(fi)?str(1,s1):'')+(vis(gi)?str(1,s2):'')+spot(P[0],CC,8)+spot(P[6],CC,8);P.forEach((x,i)=>o+=tag(x,ct,'ABCDEFGH'[i],i));
 // 展開図：立体の中の2つの面が、開きながら右へ動く
 const s=sm(M.t),z=Math.min(226/p,256/q,56),c2=camera(mix(V.y,R.fc,s),mix(V.e,0,s)),F=R.f.map(i=>S0[i]),G=R.g.map(i=>open(S0[i],S0,R,s)),end=camera(R.fc,0),all_=[...F,...R.g.map(i=>open(S0[i],S0,R,1))].map(end),mx=(Math.min(...all_.map(v=>v[0]))+Math.max(...all_.map(v=>v[0])))/2,my=(Math.min(...all_.map(v=>v[1]))+Math.max(...all_.map(v=>v[1])))/2,sc=mix(scr([1,0,0])[0]-150,z,s),to=v=>[mix(150,450-mx*z,s)+v[0]*sc,mix(182,196-my*z,s)+v[1]*sc],f2=F.map(v=>to(c2(v))),g2=G.map(v=>to(c2(v))),A=f2[R.f.indexOf(0)],Gg=g2[R.g.indexOf(6)],xx=to(c2(X)),NM='ABCDEFGH';
 if(M.t>0){o+=pg(f2,'#fff0c2',st(INK,3))+pg(g2,'#ffdfbd',st(INK,3))+ln(...R.h.map(i=>f2[R.f.indexOf(i)]),GY,3,dash);
  if(M.t===1){const K=[Gg[0],A[1]],cc=[(A[0]+Gg[0]+K[0])/3,(A[1]+Gg[1]+K[1])/3];o+=pg([A,K,Gg],YL,'fill-opacity=".55"')+ln(A,K,AC,5)+ln(K,Gg,BC,5)+sq(K,A,Gg,15)+ln(A,Gg,CC,6);
   const ex=[[M.a,M.b],[M.b,M.c],[M.a,M.c]];o+=lab(A,K,Gg,M.k===0?`${M.a}＋${M.b}`:`${p1}`,AC,22,M.k===0?20:22)+lab(K,Gg,A,M.k===0?`${q1}`:M.k===1?`${M.c}＋${M.b}`:`${M.c}＋${M.a}`,BC,22,14)}
  else o+=ln(A,xx,CC,5)+ln(xx,Gg,CC,5);
  o+=spot(A,CC,8)+spot(Gg,CC,8);if(M.t===1){const gx=Gg[0]>A[0]?1:-1;o+=tx(A[0]-gx*15,A[1]+20,'A',INK,21)+tx(Gg[0]+gx*15,Gg[1]-8,'G',INK,21)}}
 // 下：糸をのばして、長さをくらべる
 const K=430/Math.sqrt(Math.max(...L));o+=[0,1,2].map(i=>{const y=386+i*21,on=M.seen[i]&&(i!==M.k||M.t===1);return tx(118,y+6,RT[i].n,i===M.k?INK:SB,15,'end')+(on?ln([132,y],[132+Math.sqrt(L[i])*K,y],done&&L[i]===mnL?BC:CC,9):ln([132,y],[560,y],'#cfdbe2',3,dash))}).join('');
 $('pyk1').innerHTML=o;
 put2('pykcell',RT.map((r,i)=>`<button data-i="${i}" aria-pressed="${i===M.k}">${r.n}<b class="${M.seen[i]?done&&L[i]===mnL?'pycb':'pycc':''}">${M.seen[i]?rs(L[i]):'？'}</b></button>`).join(''));
 put2('pykeq',`AG ＝ √{${M.k===0?`（${M.a}＋${M.b}）²＋${M.c}²`:M.k===1?`${M.a}²＋（${M.c}＋${M.b}）²`:`${M.b}²＋（${M.c}＋${M.a}）²`}}<br>＝ √{${L[M.k]}}${rs(L[M.k])!==`√{${L[M.k]}}`?` ＝ ${cl('c',rs(L[M.k]))}`:''}`);
 [['a',M.a],['b',M.b],['c',M.c]].forEach(([q,v])=>{$('pyk'+q+'o').textContent=v+'cm';setv('pyk'+q,v)});const ws=[0,1,2].filter(i=>L[i]===mnL);
 stk('pyksay',['AからGまで、2つの面を通って糸をかけます。展開図で<b>一直線</b>にすると、その開き方での最短になります。ほかの通り道も調べて、3つをくらべよう。',ws.length===3?`3つとも <b>${rs(mnL)}cm</b> で、同じ長さです。立方体では、どの面を通っても変わりません。直方体の形を変えて、くらべてみよう。`:`いちばん短いのは「${ws.map(i=>RT[i].n).join('」と「')}」で <b>${rs(mnL)}cm</b>。通る面によって長さが変わるので、開き方をくらべることが大切です。`],done&&M.t===1?1:0)};
const ch=(q,v)=>{if(M[q]===v)return;M[q]=v;M.seen=[0,0,0];M.seen[M.k]=1};['a','b','c'].forEach(q=>inp('pyk'+q,v=>ch(q,v),g.live(q)));$('pykgo').onclick=()=>go(M.k);
animate($('pyk1'),step);V.set(...RT[0].v);
parts.shortthread={get:()=>({la:M.a,lb:M.b,lc:M.c,route:M.k,seen:[...M.seen],view:[V.y,V.e]}),start:d=>{if(d){M.a=d.la;M.b=d.lb;M.c=d.lc;M.k=d.route;M.seen=[...d.seen];V.set(...d.view)}W.stop();M.run=false;M.t=1;g.clear();M.key='';['a','b','c'].forEach(q=>setv('pyk'+q,M[q],1));step(0)}};
}

/* ---- 13. 最短の糸（円錐） ---- */
{
// 母線は12cm。底面の半径 r が 2・3・4cm のとき、側面の中心角は 60°・90°・120°
// 点Aから側面を1周して、母線OA上の点P（OP＝p）まで糸をかける
const LL=12,M={r:3,p:12,t:1,run:false,key:''},g=glide(),V=orbit('pym1');$('pym1').innerHTML='<g></g>'+hit('pymh',40);const top_=$('pym1').firstChild;
const go=()=>{M.t=0;M.run=true};
// 側面の点（頂点から ρ、開いたおうぎ形での角 φ）。k＝r/12 で円錐、k＝1 で平らなおうぎ形。途中も長さは変わらない
const skin=(q,f,th,k)=>{const a=-Math.PI/2+(f-th/2)/k;return[q*k*Math.cos(a),q*k*Math.sin(a),-q*Math.sqrt(Math.max(0,1-k*k))]};
const step=dt=>{if(M.run){M.t=calm?1:Math.min(1,M.t+dt/1.9);if(M.t===1)M.run=false}
 const gk=g.step({r:M.r,p:M.p},dt),k=[V.step(dt),gk,M.r,M.p,M.t,FV].join();if(k===M.key)return;M.key=k;
 const{r,p}=g.V,k0=r/LL,th=2*Math.PI*k0,h=Math.sqrt(LL*LL-r*r),s=sm(M.t),done=M.t===1,u0=18,cm=camera(V.y,V.e),scr=place(146,228,u0),O3=[0,0,h/2],up=q=>[q[0],q[1],q[2]+h/2],sp=(q,f)=>scr(cm(up(skin(q,f,th,k0)))),see=f=>{const a=-Math.PI/2+(f-th/2)/k0,w=Math.sqrt(1-k0*k0);return cm([w*Math.cos(a),w*Math.sin(a),k0])[2]>0};
 // 糸：おうぎ形の上で A(12, 0) と P(p, θ) をむすぶ線分を、頂点からの長さと角になおす
 const N=72,PX=p*Math.cos(th),PY=p*Math.sin(th),T=[...Array(N+1)].map((_,i)=>{const x=mix(LL,PX,i/N),y=mix(0,PY,i/N);return[Math.hypot(x,y),Math.atan2(y,x)]}),rim=[...Array(N+1)].map((_,i)=>[LL,th*i/N]);
 const runs=(L,c,w)=>{let hid='',vis='';for(let i=0;i<N;i++){const a=sp(...L[i]),b=sp(...L[i+1]),d=`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`;if(see((L[i][1]+L[i+1][1])/2))vis+=d;else if(i%3<2)hid+=d}return`<path d="${hid}" fill="none" stroke="${c}" stroke-width="${w*.62}" opacity=".75"/><path d="${vis}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};
 let o=card+paint(turned([[0,-h/2],[r,-h/2],[0,h/2]]),cm,scr,{op:.6});const O=scr(cm(O3)),A=sp(LL,0),P=sp(p,th),fr=see(0);
 o+=runs(rim,OC,4.5)+ln(O,A,INK,2.5,fr?'':dash)+runs(T,CC,6)+spot(P,CC,8)+spot(A,CC,8)+tx(O[0],O[1]-12,'O',INK,21)+tx(A[0]+(A[0]>=146?18:-18),A[1]+20,'A',INK,21);if(p<11.5)o+=tx(P[0]+(P[0]>=146?20:-20),P[1]+2,'P',INK,21);
 // 側面：円錐の形から、平らなおうぎ形になるまで開きながら右へ動く
 const z=Math.min(240/(2*LL*Math.sin(th/2)),18.5),kk=mix(k0,1,s),c2=camera(mix(V.y,0,s),mix(V.e,90,s)),sc=mix(u0,z,s),ax=mix(O[0],450,s),ay=mix(O[1],226-6*z,s),to=(q,f)=>{const v=c2(skin(q,f,th,kk));return[ax+v[0]*sc,ay+v[1]*sc,v[2]]},ap=[ax,ay];
 if(M.t>0){const n=48,F=[...Array(n)].map((_,i)=>[to(LL,th*i/n),to(LL,th*(i+1)/n)]).sort((a,b)=>a[0][2]+a[1][2]-b[0][2]-b[1][2]);o+=F.map(([a,b])=>pg([ap,a,b],'#fff0c2','stroke="#fff0c2" stroke-width="1"')).join('');
  const line=(L,c,w)=>`<path d="M${L.map(q=>{const v=to(...q);return f1(v[0])+' '+f1(v[1])}).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,a=to(LL,0),b=to(LL,th),q=to(p,th);
  if(done){const oh=p*Math.cos(th),dA=[(a[0]-ax)/LL,(a[1]-ay)/LL],H=[ax+dA[0]*oh,ay+dA[1]*oh],D=Math.round(M.r*30),l1=M.p/2;
   o+=pg([q,H,a],YL,'fill-opacity=".75"')+line(rim,OC,5)+ln(ap,a,INK,3)+ln(ap,b,INK,3);if(oh<-.05)o+=ln(ap,H,GY,3,dash);
   o+=ln(a,H,AC,5)+ln(q,H,BC,5)+sq(H,q,a,15)+ln(a,q,CC,6)+spot(ap,INK,6);
   const ar=28;o+=`<path d="M${f1(ax+dA[0]/Math.hypot(...dA)*ar)} ${f1(ay+dA[1]/Math.hypot(...dA)*ar)}A${ar} ${ar} 0 0 0 ${f1(ax-dA[0]/Math.hypot(...dA)*ar)} ${f1(ay+dA[1]/Math.hypot(...dA)*ar)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`+tx(ax,ay+LL*z+27,'中心角 '+D+'°',XC,20);
   const PH=M.r===3?''+M.p:rq(M.p,2,3),AH=M.r===2?12-l1:M.r===3?12:12+l1;o+=lab(a,H,q,AH,AC,22,17)+lab(q,H,a,PH,BC,22,17)+lab(a,q,ap,rs(M.r===2?M.p**2-12*M.p+144:M.r===3?M.p**2+144:M.p**2+12*M.p+144),CC,24,18);
   if(M.r!==3)o+=spot(H,GY,6)+tx(H[0]+(M.r===2?-15:16),H[1]-8,'H',INK,20);
   o+=tx(ax-(M.r===4?14:0),ay-14,'O',INK,21)+tx(a[0]-14,a[1]+20,'A',INK,21)+(p<11.5?spot(b,GY,6)+tx(b[0]+16,b[1]+18,"A'",SB,20)+(M.r===4?tx(q[0]+2,q[1]+40,'P',INK,21):tx(q[0]+30,q[1]-6,'P',INK,21)):tx(b[0]+10,b[1]+43,"P(A')",INK,20))+spot(a,CC,8)+knob4(q[0],q[1]);at('pymh',q)}
  else o+=line(rim,OC,5)+ln(ap,a,INK,3)+ln(ap,b,INK,3)+line(T,CC,5)+spot(a,CC,7)+spot(q,CC,7)}
 if(!done)at('pymh');
 o+=tx(16,30,'母線は12cm',SB,17,'start');top_.innerHTML=o;$('pymro').textContent=M.r+'cm';$('pympo').textContent=M.p+'cm';setv('pymr',M.r);setv('pymp',M.p);
 const oh=M.p/2,ph=M.r===3?''+M.p:rq(M.p,2,3),ah=M.r===2?12-oh:12+oh,b2=M.r===3?M.p**2:M.p**2*3/4,a2=M.r===3?144:ah*ah,L2=a2+b2;
 put2('pymeq',`中心角 ＝ 360°×[${M.r}/12] ＝ ${cl('x',M.r*30+'°')}<br>AP² ＝ ${M.r===3?`${cl('b','OP²')}＋${cl('a','OA²')}`:`${cl('b','PH²')}＋${cl('a','AH²')}`} ＝ ${L2}<br>AP ＝ ${cl('c',rs(L2)+'cm')}`);
 stk('pymsay',[`中心角が60°なので、PからOAに<b>垂線PH</b>をひくと、30°・60°・90°の直角三角形OPHができます。OH＝${oh}cm、PH＝${ph}cm、AH＝12−${oh}＝${ah}cm です。`,`中心角が90°なので、三角形OAPがそのまま<b>直角三角形</b>になります。OA＝12cm、OP＝${M.p}cm から、糸の長さが求められます。`,`中心角が120°なので、AOをのばした線にPから<b>垂線PH</b>をひくと、角POHは60°です。OH＝${oh}cm、PH＝${ph}cm、AH＝12＋${oh}＝${ah}cm です。`],M.r-2)};
$('pymgo').onclick=go;inp('pymr',v=>M.r=v,g.live('r'));inp('pymp',v=>M.p=v,g.live('p'));
dragOn('pym1','pymh',e=>{const th=2*Math.PI*g.V.r/LL,z=Math.min(240/(2*LL*Math.sin(th/2)),18.5),v=clamp(((e.x-450)*Math.sin(th/2)+(e.y-226+6*z)*Math.cos(th/2))/z,4,12);g.hold('p',v);M.p=Math.round(v/2)*2},null,()=>g.free('p'));
animate($('pym1'),step);V.set(-150,20);
parts.conethread={get:()=>({rad:M.r,op:M.p,view:[V.y,V.e]}),start:d=>{if(d){M.r=d.rad;M.p=d.op;V.set(...d.view)}M.run=false;M.t=1;g.clear();M.key='';setv('pymr',M.r,1);setv('pymp',M.p,1);step(0)}};
}

/* ---- 14. 切り口と垂線 ---- */
{
// 1辺6cmの立方体。頂点Bに集まる3つの辺の上に P（BA上）、Q（BC上）、R（BF上）をとって切る。BP＝BQ＝p、BR＝r
const VL=[2,3,4,6],M={p:3,r:3,k:0,t:0,key:''},g=glide(),V=orbit('pyo1'),va=i=>{const a=Math.floor(i),b=Math.min(3,a+1);return mix(VL[a],VL[b],i-a)};
$('pyo1').innerHTML='<g></g>'+hit('pyoh1',38)+hit('pyoh2',38);pick('pyok',['切り口の辺','切り口の面積','Bからの垂線'],i=>{if(i===2)M.t=0;M.k=i});
const CX=150,CY=216,U=23.5;
const step=dt=>{M.t=to1(M.t,M.k===2?1:0,dt,M.k===2?.6:3);const gk=g.step({p:va(M.p),r:va(M.r)},dt),key=[V.step(dt),gk,M.p,M.r,M.k,M.t,FV].join();if(key===M.key)return;M.key=key;
 const p=g.V.p,r=g.V.r,a=VL[M.p],b=VL[M.r],cm=camera(V.y,V.e),scr=place(CX,CY,U),[A,B,C,D,E,F,G,HH]=boxV(6,6,6),P=[B[0]-p,B[1],B[2]],Q=[B[0],B[1]+p,B[2]],R=[B[0],B[1],B[2]-r],q=v=>scr(cm(v)),ct=[CX,CY];
 // かどを切り取った残りの立体（重なった点は1つにまとめる）
 const pts=[],id=v=>{let i=pts.findIndex(w=>Math.hypot(...sub(v,w))<.03);if(i<0){pts.push(v);i=pts.length-1}return i},fc=[[A,P,Q,C,D],[A,P,R,F,E],[Q,C,G,F,R],[E,F,G,HH],[C,D,HH,G],[D,A,E,HH],[P,Q,R]].map(L=>L.map(id).filter((v,i,s)=>v!==s[(i+1)%s.length])).map(L=>L.length>2?L:null),keep=fc.map((f,i)=>f?i:-1).filter(i=>i>=0),S=solid(pts,keep.map(i=>fc[i])),cut=keep.indexOf(6);
 let o=card;const qp=q(P),qq=q(Q),qr=q(R),qb=q(B);
 o+=paint(S,cm,scr,{op:.62,face:i=>i===cut?'#ffd45e':null})+[qp,qq,qr].map(x=>ln(qb,x,GY,3,dash)).join('')+ln(qp,qq,CC,5)+ln(qp,qr,CC,5)+ln(qq,qr,CC,5);
 [A,B,C,D,E,F,G,HH].forEach((v,i)=>{const w=q(v);o+=(i===0&&p>5.9||i===2&&p>5.9||i===5&&r>5.9)?'':tag(w,ct,'ABCDEFGH'[i],i,18,16)});
 const nm=(w,s,dx,dy)=>tx(w[0]+dx,w[1]+dy,s,INK,20);o+=nm(qp,p>5.9?'P(A)':'P',-6,-25)+nm(qq,p>5.9?'Q(C)':'Q',p>5.9?18:-8,p>5.9?-10:-14)+nm(qr,r>5.9?'R(F)':'R',r>5.9?4:-26,r>5.9?42:16)+spot(qq,CC,6)+knob4(...qp.slice(0,2))+knob4(...qr.slice(0,2));at('pyoh1',qp);at('pyoh2',qr);
 const n=2*b*b+a*a,PQ=km(a,2),PR=rs(a*a+b*b),RM=rq(1,2,2*n),[c0,m0]=sim(2*n),RMs=rq(c0,2,m0),[c1,m1]=sim(n),AR=rq(a*c1,2,m1),VO=rq(a*a*b,6),BK=rq(a*b*c1,n,m1);
 // 右：切り口の三角形を、本当の形でかく
 if(M.k<2){const w=p*Math.SQRT2,h=Math.sqrt(r*r+p*p/2),z=Math.min(200/w,235/h,40),x=462,y=226-h*z/2,p1=[x-w*z/2,y],q1=[x+w*z/2,y],r1=[x,y+h*z],m=[x,y],cc=[x,y+h*z/3];o+=pg([p1,q1,r1],'#ffe9a8')+ln(p1,q1,CC,5)+ln(p1,r1,CC,5)+ln(q1,r1,CC,5);
  if(M.k===1)o+=ln(m,r1,XC,5)+sq(m,r1,q1,15)+tx(m[0],m[1]-14,'M',INK,20)+tx(x+12,y+h*z*.36,RMs,XC,23,'start');
  o+=tx(p1[0]-15,p1[1]+2,'P',INK,21)+tx(q1[0]+16,q1[1]+2,'Q',INK,21)+tx(r1[0],r1[1]+27,'R',INK,21)+(M.k===0?lab(p1,q1,r1,PQ,CC,23,16):tx((p1[0]+m[0])/2-4,y-13,rq(a,2,2),CC,22))+lab(p1,r1,q1,PR,CC,23,15)+(M.k===0?lab(q1,r1,p1,PR,CC,23,15):'')}
 // 右：切り取った三角錐を、切り口が下になるまでたおす
 else{const L=Math.hypot(1/p,1/p,1/r),u=[1/p/L,-1/p/L,1/r/L],an=Math.acos(u[2])*sm(M.t),ax=[-Math.SQRT1_2,-Math.SQRT1_2,0],rot=v=>{const c=Math.cos(an),d=Math.sin(an),x=crs(ax,v),e=dot(ax,v)*(1-c);return[0,1,2].map(i=>v[i]*c+x[i]*d+ax[i]*e)},d0=1/L,T=[[0,0,0],[-p,0,0],[0,p,0],[0,0,-r]].map(rot),K=rot(u.map(x=>-x*d0)),z=Math.min(150/p,190/r,36),cs=T.map(cm),mx=(Math.min(...cs.map(v=>v[0]))+Math.max(...cs.map(v=>v[0])))/2,my=(Math.min(...cs.map(v=>v[1]))+Math.max(...cs.map(v=>v[1])))/2,s2=v=>[465+(v[0]-mx)*z,216+(v[1]-my)*z,v[2]],X=T.map(v=>s2(cm(v))),kk=s2(cm(K)),mm=s2(cm(mid([T[1],T[2]]))),cc=[(X[0][0]+X[1][0]+X[2][0]+X[3][0])/4,(X[0][1]+X[1][1]+X[2][1]+X[3][1])/4],Z=solid(T,[[1,2,3],[0,1,2],[0,1,3],[0,2,3]]),end=M.t===1;
  o+=paint(Z,cm,s2,{op:.55,f:'#e2f2fb',face:i=>i===0?'#ffd45e':null,mid:end?ln(X[0],kk,XC,5)+ln(kk,mm,GY,2.5,dash)+(()=>{const m3=mid([T[1],T[2]]),w=sub(m3,K),l=Math.hypot(...w)||1,e=9/z*1.5,q=w.map(x=>x/l*Math.min(e,l*.6)),up=[0,0,e],pt=(...L)=>s2(cm(L.reduce((a,b)=>a.map((x,i)=>x+b[i]),K)));return`<path d="M${[pt(q),pt(q,up),pt(up)].map(v=>f1(v[0])+' '+f1(v[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="2.2"/>`})():''})+(end?ln(X[0],kk,XC,5)+spot(kk,XC,6):'');
  o+=['B','P','Q','R'].map((s,i)=>tag(X[i],cc,s,i,21,19)).join('');if(end)o+=(dist(kk,X[3])>32?tx(kk[0]+13,kk[1]+21,'K',INK,19):tx(kk[0]-15,kk[1]+4,'K',INK,19))+tx((X[0][0]+kk[0])/2+(mm[0]>kk[0]?-11:11),(X[0][1]+kk[1])/2+8,BK,XC,24,mm[0]>kk[0]?'end':'start');
  o+=tx(465,424,end?'切り口を底面にすると、高さはBK':'切り取った三角錐をたおします',SB,16)}
 $('pyo1').firstChild.innerHTML=o;sel('pyok',M.k);$('pyopo').textContent=a+'cm';$('pyoro').textContent=b+'cm';setv('pyop',M.p);setv('pyor',M.r);
 put('pyoeq',`<div>${H([`PQ ＝ √{${a}²＋${a}²} ＝ ${cl('c',PQ)}<br>PR ＝ QR ＝ √{${a}²＋${b}²} ＝ ${cl('c',PR)}<br>切り口は${a===b?'正三角形':'二等辺三角形'}`,`RM² ＝ PR²−PM² ＝ ${a*a+b*b}−${rq(a*a,2)}<br>RM ＝ ${cl('x',RMs)}<br>面積 ＝ PQ×RM÷2 ＝ ${cl('c',AR)}`,`体積 ＝ △BPQ×BR÷3 ＝ ${VO}<br>体積 ＝ △PQR×BK÷3 ＝ ${VO}<br>BK ＝ ${VO}×3÷${AR} ＝ ${cl('x',BK)}`][M.k])}</div>`);
 stk('pyosay',['切り口の3つの辺は、どれも立方体の面の上にあります。面の上の<b>直角三角形</b>BPQ、BPR、BQRで、三平方の定理を使います。','三角形PQRは、PR＝QRの<b>二等辺三角形</b>です。Rから垂線RMをひくと、MはPQのまん中。もう一度、三平方の定理を使えば高さが分かります。','同じ三角錐の体積を、<b>2通り</b>に表します。△BPQを底面にすると、高さはBR。切り口△PQRを底面にすると、高さは<b>BK</b>（Bから切り口までの距離）です。'],M.k)};
inp('pyop',v=>M.p=v,v=>g.live('p')(v===null?null:va(v)));inp('pyor',v=>M.r=v,v=>g.live('r')(v===null?null:va(v)));
// つまみは、立方体の辺の上だけを動く
const slide=(w,dir)=>e=>{const cm=camera(V.y,V.e),b=cm([3,-3,3]),d=cm(dir),n=(d[0]**2+d[1]**2);if(n<.02)return;const v=clamp(((e.x-CX-b[0]*U)*d[0]+(e.y-CY-b[1]*U)*d[1])/n/U,2,6);g.hold(w,v);M[w]=VL.reduce((k,x,i)=>Math.abs(x-v)<Math.abs(VL[k]-v)?i:k,0)};
dragOn('pyo1','pyoh1',slide('p',[-1,0,0]),null,()=>g.free('p'));dragOn('pyo1','pyoh2',slide('r',[0,0,-1]),null,()=>g.free('r'));
animate($('pyo1'),step);V.set(-28,22);
parts.cubecut={get:()=>({ip:M.p,ir:M.r,which:M.k,view:[V.y,V.e]}),start:d=>{if(d){M.p=d.ip;M.r=d.ir;M.k=d.which;V.set(...d.view)}M.t=M.k===2?1:0;g.clear();M.key='';setv('pyop',M.p,1);setv('pyor',M.r,1);step(0)}};
}

/* ---- 15. どこまで見える？ ---- */
{
// 高さは m。図は、高さを大げさにかいている
const Q=[['目の高さ',1.5],['東京タワー',333],['スカイツリー',634],['富士山',3776],['飛行機',10000],['国際宇宙<br>ステーション',400000]],R=6400,M={h:634,key:''},g=glide(),lo=0,hi=Math.log10(400000),O=[310,640],RR=400;
$('pyl1').innerHTML='<g></g>'+hit('pylh',42);pick('pylk',Q.map(q=>q[0]),i=>{M.h=Q[i][1];setv('pylv',Math.log10(M.h)*100,1)});
const far=h=>Math.sqrt((R+h/1000)**2-R*R),nice=h=>h<10?Math.round(h*2)/2:h<100?Math.round(h):h<1000?Math.round(h/10)*10:h<10000?Math.round(h/100)*100:h<1e5?Math.round(h/1000)*1000:Math.round(h/1e4)*1e4,hs=h=>h>=10000?h/1000+'km':h+'m',ds=v=>v<10?v.toFixed(1):''+Math.round(v),ang=l=>mix(9,40,clamp(l/hi,0,1))*RD;
const step=dt=>{const gk=g.step({l:Math.log10(M.h)},dt),k=[gk,M.h,FV].join();if(k===M.key)return;M.key=k;const f=ang(g.V.l),P=[O[0],O[1]-RR/Math.cos(f)],at_=a=>[O[0]+RR*Math.sin(a),O[1]-RR*Math.cos(a)],T=at_(f),T2=at_(-f),N=[O[0],O[1]-RR],e=(p,k)=>[p[0]+(p[0]-P[0])*k,p[1]+(p[1]-P[1])*k],d=far(M.h),i0=Q.findIndex(q=>q[1]===M.h);
 let o=`<defs><clipPath id="pylcp"><rect width="620" height="450" rx="18"/></clipPath></defs><g clip-path="url(#pylcp)">${card}<circle cx="${O[0]}" cy="${O[1]}" r="${RR}" fill="#d5ecd0" stroke="#6aa583" stroke-width="4"/>`;
 o+=`<path d="M${T2.map(f1).join(' ')}A${RR} ${RR} 0 0 1 ${T.map(f1).join(' ')}" fill="none" stroke="${OC}" stroke-width="11" stroke-linecap="round" opacity=".75"/>`;
 o+=pg([O,T,P],YL,'fill-opacity=".55"')+ln(P,e(T2,.25),GY,3)+ln(P,e(T,.25),BC,2.5)+ln(P,T,BC,6)+ln(O,T,AC,5)+ln(O,N,CC,5)+ln(N,P,CC,8)+sq(T,O,P,17)+'</g>';
 o+=spot(T,INK,7)+tx(T[0]+22,T[1]-8,'T',INK,22)+(f<.3?tx(P[0]+34,P[1]-26,'見える距離',BC,20,'start'):lab(P,T,O,'見える距離',BC,20,30,.6))+tx(mix(O[0],T[0],.42)+14,mix(O[1],T[1],.42)+12,'6400km',AC,20,'start')+tx(O[0]-12,430,'O（地球の中心）へ',SB,17,'end')+tx(P[0]-22,(N[1]+P[1])/2+(P[1]>210?-14:8),hs(M.h),CC,24,'end')+tx(P[0],P[1]-28,'P',INK,22);
 o+=tx(16,30,'高さは、大げさにかいています',SB,16,'start')+knobV(...P);$('pyl1').firstChild.innerHTML=o;at('pylh',P);sel('pylk',i0);setv('pylv',Math.log10(M.h)*100);
 $('pylo').textContent=hs(M.h);cel('pylcell',[['高さ',hs(M.h),'c'],['見える距離','約'+ds(d)+'km','b']]);
 put2('pyleq',`PT ＝ √{OP²−OT²}<br><small>＝ √{（6400＋${+(M.h/1000).toFixed(4)}）²−6400²}</small><br>＝ 約${cl('b',ds(d)+'km')}`);
 stk('pylsay',['地球を半径6400kmの球と考えます。見えるいちばん遠い所Tは、Pからひいた<b>接線の接点</b>です。半径OTと接線PTは垂直なので、直角三角形OTPで三平方の定理が使えます。計算には電卓を使いましょう。<br><small>山などのじゃまなものや、空気による光の曲がりは考えていません。</small>'],0)};
$('pylv').oninput=e=>{g.free('l');M.h=nice(10**(e.target.value/100))};
dragOn('pyl1','pylh',p=>{const c=clamp(RR/(O[1]-p.y),Math.cos(40*RD),Math.cos(9*RD)),l=clamp((Math.acos(c)/RD-9)/31*hi,0,hi);g.hold('l',l);M.h=nice(10**l)},null,()=>g.free('l'));
animate($('pyl1'),step);
parts.horizon={get:()=>({hm:M.h}),start:d=>{if(d)M.h=d.hm;g.clear();M.key='';setv('pylv',Math.log10(M.h)*100,1);step(0)}};
}
}
