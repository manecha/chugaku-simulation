// 理科：科学技術と人間（中3）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#8a9aa3',OR='#e0782a',YE='#ffd21f',DEG=Math.PI/180,f1=v=>v.toFixed(1),rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t;
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const pt=(x,y,s,c=INK,z=15,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const rc=(x,y,w,h,f,s=INK,sw=3,r=0)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const ci=(x,y,r,f,s='none',sw=0,o=1)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${o.toFixed(2)}"/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" cx="-200" cy="-200" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};
// 折れ線の道にそって、0〜1の位置の点を返す
const along=(P,u)=>{let L=0;const S=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push(d);L+=d}let d=u*L;for(let i=0;i<S.length;i++){if(d<=S[i]||i===S.length-1){const t=S[i]?d/S[i]:0;return[lerp(P[i][0],P[i+1][0],t),lerp(P[i][1],P[i+1][1],t)]}d-=S[i]}};
const poly=P=>P.map((p,i)=>(i?'L':'M')+f1(p[0])+' '+f1(p[1])).join('');
// 管と、その中を流れる粒
const pipe=(P,f,w=18)=>`<path d="${poly(P)}" fill="none" stroke="${INK}" stroke-width="${w+5}" stroke-linejoin="round"/><path d="${poly(P)}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linejoin="round"/>`;
const flow=(P,n,ph,c,r,o)=>{let s='';if(o>.02)for(let i=0;i<n;i++){const[x,y]=along(P,(i/n+ph)%1);s+=ci(x,y,r,c,'none',0,Math.min(1,o))}return s};
const flame=(x,y,s)=>s<.03?'':`<path d="M${f1(x)} ${f1(y)}c${f1(-14*s)} ${f1(-10*s)} ${f1(-9*s)} ${f1(-30*s)} 0 ${f1(-46*s)}c${f1(9*s)} ${f1(16*s)} ${f1(14*s)} ${f1(36*s)} 0 ${f1(46*s)}Z" fill="#ff9a3d" stroke="${OR}" stroke-width="2"/><path d="M${f1(x)} ${f1(y)}c${f1(-6*s)} ${f1(-6*s)} ${f1(-4*s)} ${f1(-16*s)} 0 ${f1(-24*s)}c${f1(4*s)} ${f1(8*s)} ${f1(6*s)} ${f1(18*s)} 0 ${f1(24*s)}Z" fill="#ffe27a"/>`;
const slow=calm?.25:1;

/* ---- 1. 発電のしくみ ---- */
{
const EC={化学:GR,熱:RC,運動:OR,電気:'#c99700',位置:BL,核:'#7a48c9',光:'#e8a21a'};
const K={
fire:{n:'火力',v:'燃やす燃料の量',ch:['化学','熱','運動','電気'],by:['ボイラー','タービン','発電機'],src:'石油・石炭・天然ガス',co:'出る',s:'燃料を燃やした熱で水を<b>水蒸気</b>に変え、タービンを回します。<br><b>よい点</b>：発電量を調節しやすい。<b>課題</b>：燃料に限りがあり、二酸化炭素が出る。'},
water:{n:'水力',v:'ダムの水面の高さ',ch:['位置','運動','電気'],by:['流れ落ちる','発電機'],src:'高い所の水',co:'出ない',s:'高い所にある水が<b>流れ落ちる勢い</b>でタービン（水車）を回します。水面が高いほど、勢いが強くなります。<br><b>よい点</b>：くり返し使え、二酸化炭素が出ない。<b>課題</b>：ダムをつくれる場所が限られ、まわりの自然が変わる。'},
nuke:{n:'原子力',v:'核分裂で出す熱',ch:['核','熱','運動','電気'],by:['原子炉','タービン','発電機'],src:'ウランなど',co:'出ない',s:'ウランなどの<b>核分裂</b>で出た熱で水を<b>水蒸気</b>に変え、タービンを回します。熱のつくり方以外は火力と同じです。<br><b>よい点</b>：少ない燃料で大量に発電できる。<b>課題</b>：放射線を出す物質のきびしい管理と、使用済み燃料の処理が必要。'},
geo:{n:'地熱',v:'地下から出る水蒸気の量',ch:['熱','運動','電気'],by:['タービン','発電機'],src:'マグマの熱',co:'出ない',s:'地下の<b>マグマの熱</b>でできた水蒸気を取り出し、タービンを回します。<br><b>よい点</b>：天気や時刻に関係なく発電できる。<b>課題</b>：つくれる場所が限られる。'},
wind:{n:'風力',v:'風の強さ',ch:['運動','電気'],by:['風車と発電機'],src:'風',co:'出ない',s:'<b>風</b>が羽根（風車）を回し、つながった発電機を回します。<br><b>よい点</b>：くり返し使え、二酸化炭素が出ない。<b>課題</b>：風の強さで発電量が変わる。'},
sun:{n:'太陽光',v:'日光の強さ',ch:['光','電気'],by:['光電池'],src:'日光',co:'出ない',s:'<b>光電池（太陽電池）</b>が、光エネルギーを直接電気に変えます。6つの中でこれだけは<b>タービンも発電機も使いません</b>。<br><b>よい点</b>：くり返し使え、二酸化炭素が出ない。<b>課題</b>：夜や天気の悪い日は発電量が減る。'}};
const M={k:'fire',v:0,V:0,w:0,a:0,ph:0,key:''},WX=300,GX=440,GY0=300;
const kb=btns('gjpk',Object.entries(K).map(([k,o])=>[k,o.n]),()=>M.k,k=>{M.k=k;M.w=0;M.key=''});
inp('gjpv',v=>{M.v=v});
const wheel=(x,y,r,a,hub='#7d8b94')=>{let s=ci(x,y,r+7,'#e6edf1',INK,3);for(let i=0;i<10;i++)s+=`<path d="M0 -12Q${f1(r*.34)} ${f1(-r*.55)} ${f1(r*.12)} ${f1(-r)}L${f1(-r*.12)} ${f1(-r*.96)}Q${f1(r*.08)} ${f1(-r*.5)} -8 -8Z" transform="translate(${x} ${y}) rotate(${f1(a/DEG+i*36)})" fill="${i?'#b4c2ca':'#ff9a3d'}" stroke="${INK}" stroke-width="1.6"/>`;return s+ci(x,y,14,hub,INK,3)};
const gen=(x,y,a)=>rc(x-46,y-46,92,92,'#dfe7eb',INK,3,12)+rc(x-40,y-22,13,44,'#c8743c',INK,2,3)+rc(x+27,y-22,13,44,'#c8743c',INK,2,3)+[-12,-4,4,12].map(d=>ln(x-40,y+d,x-27,y+d,'#8a4a1f',1.5)+ln(x+27,y+d,x+40,y+d,'#8a4a1f',1.5)).join('')+`<g transform="translate(${x} ${y}) rotate(${f1(a/DEG)})"><rect x="-21" y="-9" width="21" height="18" fill="${RC}" stroke="${INK}" stroke-width="2"/><rect width="21" y="-9" height="18" fill="${BL}" stroke="${INK}" stroke-width="2"/></g>`;
const town=(x,p)=>{let s=rc(x-36,128,72,GY0-128,'#eef3f5',INK,3,4);for(let i=0;i<8;i++){const o=clamp(p*8.2-i,0,1),wx=x-25+(i%2)*28,wy=GY0-40-Math.floor(i/2)*36;s+=rc(wx,wy,22,22,'#5c6f7a',INK,2,2)+(o>0?`<rect x="${wx}" y="${wy}" width="22" height="22" rx="2" fill="${YE}" stroke="${INK}" stroke-width="2" opacity="${o.toFixed(2)}"/>`:'')}return s};
// 水蒸気でタービンを回す発電に共通の部分
const steam=(P,R,ph,v)=>pipe(P,'#f6dcd7')+flow(P,14,ph,'#fff',5.5,v*3)+pipe(R,'#cfe6f5',12)+flow(R,7,ph,BL,3.5,v*3)+rc(WX-48,262,96,34,'#cfe6f5',INK,3,6)+pt(WX,284,'冷やす',BL,14);
const step=dt=>{const o0=K[M.k],vt=M.v/100;M.V=ease(M.V,vt,dt,7);M.w=ease(M.w,M.V,dt,1.8);if(M.V<.003&&M.w<.004)M.w=0;
 M.a=(M.a+M.w*7*dt*slow)%(Math.PI*20);M.ph=(M.ph+(M.V>.01?.1+M.V*.32:0)*dt*slow)%1;
 const k=[M.k,M.v,M.V.toFixed(3),M.V%1===0,M.w.toFixed(3),M.w%1===0,M.a.toFixed(3),M.a%1===0,M.ph.toFixed(3),M.ph%1===0,M.V===vt,M.w===M.V].join();if(k===M.key)return;M.key=k;
 const v=M.V,p=M.k==='sun'?v:M.w,a=M.a,ph=M.ph,sky={wind:'#e9f4fa',sun:'#e9f4fa',water:'#e9f4fa'}[M.k]||'#f3f8fa',gy=M.k==='wind'?150:200;
 let o=card(sky);o+=`<rect x="0" y="${GY0}" width="620" height="22" fill="#c9b79a"/>`;
 const base=x=>rc(x-26,gy+40,52,GY0-gy-40,'#aebac1',INK,3);
 const shaft=ln(WX,gy,GX-30,gy,INK,13)+ln(WX,gy,GX-30,gy,'#9aa7b0',8);
 const wire=(x,y)=>`<path d="M${x} ${y}H512V176H524" fill="none" stroke="${INK}" stroke-width="4"/>`+flow([[x,y],[512,y],[512,176],[524,176]],4,ph*2%1,YE,5,p*4);
 if(M.k==='fire'){
  o+=rc(34,46,26,80,'#aebac1');
  if(v>.02)for(let i=0;i<5;i++){const u=(i/5+ph*2)%1;o+=ci(47+u*34+Math.sin(u*6+i)*4,40-u*30,6+u*9,'#9aa5ab','none',0,(1-u)*.75*Math.min(1,v*3))}
  o+=tx(112,32,'CO₂',GY,15);
  o+=rc(30,108,160,GY0-108,'#d5dde1',INK,3,8)+rc(44,232,132,62,'#5b3a30',INK,2.5,4);
  for(let i=0;i<4;i++)o+=flame(66+i*30,292,v*(1.05+.12*Math.sin(ph*Math.PI*20+i*2)));
  o+=rc(52,140,116,82,'#fff',INK,3,14)+`<path d="M53.5 172H166.5V206Q166.5 220 154 220H66Q53.5 220 53.5 206Z" fill="#a9d5ef"/>`;
  if(v>.05)for(let i=0;i<9;i++){const u=(i*.37+ph*3)%1;o+=ci(66+i*11,216-u*42,2+u*3.5,'#fff','#6fb0d6',1.2,Math.min(1,v*2))}
  o+=steam([[110,142],[110,84],[WX,84],[WX,146]],[[WX-48,280],[212,280],[212,205],[166,205]],ph,v);
  o+=pt(110,202,'水',BL,15)+tx(127,131,'ボイラー',INK,14,'start')}
 if(M.k==='nuke'){
  o+=`<path d="M26 ${GY0}V150Q26 98 112 98Q198 98 198 150V${GY0}Z" fill="#e3e9ec" stroke="${INK}" stroke-width="4"/>`;
  o+=rc(62,128,96,164,'#fff',INK,3.5,26)+`<path d="M64 176H156V264Q156 290 132 290H88Q64 290 64 264Z" fill="#a9d5ef"/>`;
  for(let i=0;i<4;i++){const x=78+i*18;if(v>.02)o+=`<rect x="${x-3}" y="197" width="15" height="66" rx="5" fill="#ff7a3d" opacity="${(v*.55).toFixed(2)}"/>`;o+=rc(x,200,9,60,`rgb(${Math.round(lerp(120,226,v))},${Math.round(lerp(134,64,v))},${Math.round(lerp(142,40,v))})`,INK,1.5,2)}
  if(v>.05)for(let i=0;i<9;i++){const u=(i*.37+ph*3)%1;o+=ci(76+i*8.5,200-u*24,2+u*3,'#fff','#6fb0d6',1.2,Math.min(1,v*2))}
  o+=steam([[110,130],[110,72],[WX,72],[WX,146]],[[WX-48,280],[212,280],[212,222],[158,222]],ph,v)+pt(110,280,'核燃料',INK,13)+tx(122,122,'原子炉',INK,15,'start')}
 if(M.k==='geo'){
  o+=`<path d="M0 170H206Q222 172 224 200L230 322H0Z" fill="#c9a878"/><path d="M0 170H206" stroke="#6ba04a" stroke-width="7"/><path d="M0 322V286Q50 262 110 268T222 288V322Z" fill="#e2502a"/><path d="M0 322V300Q50 282 110 288T222 304V322Z" fill="#ff9a3d"/>`;
  o+=`<path d="M48 236Q60 218 104 222T176 232Q184 250 150 254T70 254Q44 252 48 236Z" fill="#8ec7e6" stroke="${INK}" stroke-width="2.5"/>`;
  if(v>.03)for(let i=0;i<8;i++){const u=(i*.37+ph*3)%1;o+=ci(66+i*14,250-u*22,2+u*3,'#fff','none',0,Math.min(1,v*2))}
  const P=[[110,238],[110,84],[WX,84],[WX,146]],R=[[WX-48,280],[238,280],[238,196],[192,196],[192,236],[164,240]];
  o+=steam(P,R,ph,v)+tx(110,312,'マグマ','#a3260f',15)+tx(20,212,'熱い水',BL,14,'start')+tx(16,160,'地面',GY,13,'start')}
 if(M.k==='water'){
  const L=lerp(226,66,v);
  o+=`<path d="M0 ${f1(L)}H200V${GY0+22}H0Z" fill="#8ec7e6"/>`+ln(0,L,186,L,'#4c93bd',3)+`<path d="M182 44H206L246 ${GY0+22}H182Z" fill="#c3ccd1" stroke="${INK}" stroke-width="3.5"/>`;
  const P=[[176,238],[262,238]];o+=pipe(P,'#8ec7e6',20)+flow(P,5,ph*2.4%1,'#fff',4.5,v*4);
  o+=`<path d="M${WX-46} ${GY0}H620V${GY0+22}H${WX-46}Z" fill="#8ec7e6"/>`;
  if(v>.02){o+=`<path d="M${WX-34} 246Q${WX-30} 280 ${WX-24} ${GY0+4}H${WX+4}Q${WX-6} 270 ${WX-10} 250Z" fill="#8ec7e6" opacity="${Math.min(1,v*3).toFixed(2)}"/>`;for(let i=0;i<9;i++){const u=(i/9+ph)%1;o+=ln(WX-20+u*330,GY0+11,WX-8+u*330,GY0+11,'#fff',3,`opacity="${Math.min(.9,v*3).toFixed(2)}"`)}}
  o+=(v>.12?ln(26,L+4,26,238,INK,2.5)+`<path d="M20 ${f1(L+14)}L26 ${f1(L+3)}L32 ${f1(L+14)}M20 228L26 239L32 228" fill="none" stroke="${INK}" stroke-width="2.5"/>`+tx(38,(L+238)/2+5,'高さ',INK,15,'start'):'')+tx(214,36,'ダム',INK,16)+tx(90,GY0-6,'ためた水',BL,15)}
 if(M.k==='wind'){
  o+=`<rect x="0" y="${GY0}" width="620" height="22" fill="#9cc56b"/><path d="M${WX-34} ${gy}L${WX-42} ${GY0}H${WX-14}L${WX-22} ${gy}Z" fill="#f7fafb" stroke="${INK}" stroke-width="3"/>`;
  if(v>.02)for(let i=0;i<9;i++){const u=(i*.29+ph*3)%1,x=u*190-20,y=44+i*27;o+=`<path d="M${f1(x)} ${y}q14 -8 28 0t28 0" fill="none" stroke="#6fa8c8" stroke-width="3.5" stroke-linecap="round" opacity="${(Math.min(1,v*1.6)*Math.sin(u*Math.PI)).toFixed(2)}"/>`}
  o+=ln(WX-28,gy,GX-30,gy,INK,13)+ln(WX-28,gy,GX-30,gy,'#9aa7b0',8);
  for(let i=0;i<3;i++)o+=`<path d="M-6 -6Q-15 -40 -7 -122Q-2 -130 3 -122Q9 -50 7 -6Z" transform="translate(${WX-28} ${gy}) rotate(${f1(a/DEG*.7+i*120+18)})" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  o+=ci(WX-28,gy,12,'#7d8b94',INK,3)+tx(110,34,'風',BL,17)+tx(GX,88,'発電機',INK,15)+tx(GX,46,'実際は羽根の','#55697a',12)+tx(GX,62,'すぐ後ろにある','#55697a',12)}
 if(M.k==='sun'){
  o+=`<rect x="0" y="${GY0}" width="620" height="22" fill="#9cc56b"/>`+ci(92,84,62,'#fff0a8','none',0,v*.9)+ci(92,84,38,v<.02?'#e4e2cf':'#ffc93d',OR,3,.35+.65*v);
  if(v>.02)for(let i=0;i<5;i++){const dx=i*26-52,dy=-i*22+44;for(let j=0;j<3;j++){const u=(j/3+ph*2+i*.13)%1,x=lerp(140,292,u)+dx*.9,y=lerp(118,214,u)+dy*.9;if(u>.02)o+=ln(x,y,x+17,y+11,'#f2a01e',4,`opacity="${(Math.min(1,v*2)*(1-u*.2)).toFixed(2)}"`)}}
  const A=[222,276],B=[346,150],C=[392,176],D=[268,302-4],m=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
  o+=ln(340,232,340,GY0,INK,8)+`<path d="${poly([A,B,C,D])}Z" fill="#27519b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  for(let i=1;i<5;i++){const p=m(A,B,i/5),q=m(D,C,i/5);o+=ln(p[0],p[1],q[0],q[1],'#b9cdf0',2)}{const p=m(A,D,.5),q=m(B,C,.5);o+=ln(p[0],p[1],q[0],q[1],'#b9cdf0',2)}
  o+=wire(340,250)+tx(444,140,'光電池（太陽電池）',INK,15)+tx(448,284,'タービンなし',RC,15)}
 else{if(M.k!=='wind')o+=(M.k==='water'?'':'')+shaft+wheel(WX,gy,46,a)+tx(WX+60,136,'タービン',INK,15)+tx(GX+6,146,'発電機',INK,15);o+=base(GX)+gen(GX,gy,a)+wire(GX+46,gy)}
 o+=town(568,p)+tx(568,118,'町の明かり',INK,14);
 // エネルギーの移り変わり
 o+=`<path d="M0 322H620V432Q620 450 602 450H18Q0 450 0 432Z" fill="#f3f8fa"/><path d="M0 322H620" stroke="${INK}" stroke-width="2.5"/>`+pt(310,344,'エネルギーの移り変わり','#55697a',14);
 const n=o0.ch.length,bw=112,gp=n===4?46:92,x0=310-(n*bw+(n-1)*gp)/2;
 o0.ch.forEach((e,i)=>{const x=x0+i*(bw+gp),q=.42+.58*Math.min(1,(i===n-1?p:v)*2.2);o+=`<g opacity="${q.toFixed(2)}">${rc(x,356,bw,44,EC[e],INK,2.5,12)}${pt(x+bw/2,384,e+'エネルギー','#fff',e.length>1?13.5:14)}</g>`;
  if(i<n-1){const c=x+bw+gp/2;o+=ln(x+bw+6,378,x+bw+gp-12,378,INK,4)+`<path d="M${x+bw+gp-4} 378l-12 -8v16Z" fill="${INK}"/>`+pt(c,424,o0.by[i],INK,14)}});
 $('gjp1').innerHTML=o;kb();put('gjpn',o0.v);$('gjpo').textContent=M.v===0?'0':M.v<35?'小':M.v<70?'中':'大';
 cellsV('gjpc',[['もとになるもの',`<span style="font-size:${o0.src.length>8?15:18}px">${o0.src}</span>`],['発電するときのCO₂',o0.co]]);put('gjpsay',o0.s)};
animate($('gjp1'),step);
parts.powerplant={get:()=>({k:M.k,v:M.v}),start:d=>{if(d){M.k=d.k;M.v=d.v}M.V=M.v/100;M.w=M.V;M.key='';setv('gjpv',M.v,1);step(0)}};
}

/* ---- 2. コージェネレーション ---- */
{
const M={k:'off',d:100,D:100,q:0,ph:0,key:''},XN=372,XF=94,G=236;
const kb=btns('gjgk',[['off','海や空気に捨てる'],['on','管で町へ送る']],()=>M.k,k=>{M.k=k;M.on=true});
inp('gjgd',v=>{if(v!==M.d)M.on=true;M.d=v});
$('gjg1').innerHTML='<g></g>'+hit('gjgh',62);
dragOn('gjg1','gjgh',p=>{M.d=Math.round(clamp((XN-p.x)/(XN-XF)*100,0,100));M.on=true;setv('gjgd',M.d,1)});
const mix=t=>`rgb(${Math.round(lerp(96,226,t))},${Math.round(lerp(150,64,t))},${Math.round(lerp(196,48,t))})`;
const step=dt=>{M.D=ease(M.D,M.d,dt,14);M.q=ease(M.q,M.k==='on'?1:0,dt,6);if(M.on&&!(calm&&M.k==='off'))M.ph=(M.ph+dt*.25*slow)%1;
 const k=[M.k,M.D.toFixed(2),M.D%1===0,M.D===M.d,M.q.toFixed(3),M.q%1===0,M.ph.toFixed(3),M.ph%1===0].join();if(k===M.key)return;M.key=k;
 const f=M.D/100,x=lerp(XN,XF,f),el=40-2*f,tl=2*f,arr=Math.exp(-f*4.2),ht=45*M.q*arr,ds=60-ht,use=el+ht;
 let o=card('#e9f4fa')+`<rect y="${G}" width="620" height="60" fill="#d8c6a4"/><path d="M0 ${G}H620" stroke="${INK}" stroke-width="3"/>`;
 // 町（病院とおふろ）
 o+=rc(486,96,110,G-96,'#fff',INK,3,4)+rc(530,108,22,22,'#fff',RC,2,4)+ln(541,112,541,126,RC,5)+ln(534,119,548,119,RC,5);
 for(let i=0;i<4;i++)o+=rc(498+(i%4)*24,142,16,18,YE,INK,2,2);
 const warm=M.q*arr;o+=rc(496,184,90,44,'#f3f8fa',INK,2.5,4)+`<path d="M504 204H578V214Q578 222 568 222H514Q504 222 504 214Z" fill="${mix(warm)}" stroke="${INK}" stroke-width="2.5"/>`;
 if(warm>.15)for(let i=0;i<3;i++)o+=`<path d="M${524+i*17} 201q-5 -6 0 -11" fill="none" stroke="${RC}" stroke-width="2.5" stroke-linecap="round" opacity="${warm.toFixed(2)}"/>`;
 o+=tx(541,86,'町の病院',INK,15);
 // 電線
 const xs=x+46,n=Math.max(0,Math.floor((486-xs)/92)),P=[[xs,150]];for(let i=1;i<=n;i++)P.push([xs+(486-xs)*i/(n+1),128]);P.push([486,150]);
 P.slice(1,-1).forEach(([a,b])=>{o+=`<path d="M${f1(a-11)} ${G}L${f1(a)} ${b-8}L${f1(a+11)} ${G}M${f1(a-13)} ${b}H${f1(a+13)}M${f1(a-7)} 190H${f1(a+7)}" fill="none" stroke="#7d8b94" stroke-width="3" stroke-linejoin="round"/>`});
 o+=`<path d="${P.map((p,i)=>i?`Q${f1((p[0]+P[i-1][0])/2)} ${f1((p[1]+P[i-1][1])/2+16)} ${f1(p[0])} ${p[1]}`:`M${f1(p[0])} ${p[1]}`).join('')}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
 // 熱を送る管
 if(M.q>.01){const y=G+28;o+=`<defs><linearGradient id="gjgr" gradientUnits="userSpaceOnUse" x1="${f1(x)}" x2="541" y1="0" y2="0">${[0,.25,.5,.75,1].map(u=>`<stop offset="${u}" stop-color="${mix(Math.exp(-f*4.2*u))}"/>`).join('')}</linearGradient></defs><g opacity="${M.q.toFixed(2)}"><path d="M${f1(x)} ${G-4}V${y}H541V${G-10}" fill="none" stroke="${INK}" stroke-width="19" stroke-linejoin="round"/><path d="M${f1(x)} ${G-4}V${y}H541V${G-10}" fill="none" stroke="url(#gjgr)" stroke-width="13" stroke-linejoin="round"/>${flow([[x,G-4],[x,y],[541,y],[541,G-10]],Math.max(4,Math.round((541-x)/34)),M.ph,'#fff',3.5,.9)}</g>`+(f>.3?tx((x+541)/2,G+54,'とちゅうで冷めてしまう',BL,14):tx((x+541)/2+(f<.12?-60:0),G+54,'熱いお湯が届く',RC,14))}
 // 発電所
 o+=rc(x-44,118,20,52,'#aebac1')+rc(x-50,166,100,G-166,'#d5dde1',INK,3,6)+rc(x-38,192,34,G-194,'#5b3a30',INK,2,3)+flame(x-21,G-4,.72+.05*Math.sin(M.ph*Math.PI*20))+rc(x+6,184,34,26,'#fff',INK,2,3)+`<path d="M${f1(x+25)} 187l-9 12h7l-4 9l11 -13h-7l3 -8Z" fill="${YE}" stroke="${INK}" stroke-width="1.5"/>`;
 // 捨てる熱
 const z=ds/60;for(let i=0;i<3;i++){const u=(M.ph*2+i/3)%1,xx=x-8+i*20;o+=`<path d="M${f1(xx)} ${f1(160-u*34)}q-7 -8 0 -16t0 -16" fill="none" stroke="${RC}" stroke-width="${f1(2+4*z)}" stroke-linecap="round" opacity="${(Math.sin(u*Math.PI)*z).toFixed(2)}"/>`}
 o+=tx(x+18,72,'捨てる熱',RC,15)+tx(x-15,G+20,'火力発電所',INK,14,'end');
 // 帯グラフ
 const X=30,W=560,y=344,h=50;let c=X;o+=`<path d="M0 296H620V432Q620 450 602 450H18Q0 450 0 432Z" fill="#f3f8fa"/><path d="M0 296H620" stroke="${INK}" stroke-width="2.5"/>`+pt(X,334,'燃料のエネルギー 100 のゆくえ',INK,15,'start');
 for(const[v,col,t,tc]of[[el,YE,'電気',INK],[ht,OR,'使う熱','#fff'],[tl,GY,'',INK],[ds,'#f3c9c6','捨てる熱',INK]]){const w=W*v/100;if(v>.05)o+=`<rect x="${f1(c)}" y="${y}" width="${f1(w)}" height="${h}" fill="${col}"/>`;if(t&&w>62)o+=pt(c+w/2,y+22,t,tc,15)+pt(c+w/2,y+42,Math.round(v)+'',tc,17);c+=w}
 o+=rc(X,y,W,h,'none',INK,3);const ux=X+W*use/100;o+=`<path d="M${X+2} 402v10H${f1(ux-2)}v-10" fill="none" stroke="${GR}" stroke-width="4"/>`+pt(X+2,436,`使えるエネルギー ${Math.round(use)}%`,GR,18,'start');
 if(tl>.4)o+=ln(X+W*(use+tl/2)/100,396,X+W*(use+tl/2)/100+14,408,GY,2)+pt(X+W*(use+tl/2)/100+18,416,'電線で失う分 約'+Math.max(1,Math.round(tl)),'#55697a',13,'start');
 $('gjg1').firstChild.innerHTML=o;at('gjgh',x,186);kb();$('gjgdo').textContent=f<.04?'となり':f<.3?'近い':f<.7?'少し遠い':'遠い';
 cellsV('gjgc',[['使えるエネルギー',Math.round(use)+' %'],['むだになる',100-Math.round(use)+' %']]);
 put('gjgsay',M.k==='off'?'火力発電では、燃料のエネルギーのうち電気になるのは<b>約40%</b>で、残りの多くは<b>熱として捨てられ</b>ます。電線で送る間にも、少し失われます。':f>.3?'電気は遠くまで送れますが、<b>熱は送るとちゅうで冷めてしまいます</b>。発電所を町に近づけてみよう。':'使う場所の近くで発電し、出た<b>熱も給湯や暖房に使う</b>しくみを、<b>コージェネレーションシステム</b>といいます。エネルギーのむだが減ります。実際には、病院・ホテル・工場などの建物の中に、小さな発電設備を置いています。')
 +''};
animate($('gjg1'),step);
parts.cogen={get:()=>({k:M.k,d:M.d}),start:d=>{if(d){M.k=d.k;M.d=d.d}M.D=M.d;M.q=M.k==='on'?1:0;M.on=false;M.ph=.1;M.key='';setv('gjgd',M.d,1);step(0)}};
}

/* ---- 3. バイオマスとCO2 ---- */
{
const U=5,A0=10,PX=[262,356,450,544],G=292,OIL=6,CH=[104,112];
const M={T:[],oil:OIL,air:[],op:null,H:[A0],el:0,last:'',ph:0,key:''};
const slots=[];for(let j=0;j<5;j++)for(let i=0;i<12;i++)slots.push([190+i*35+(j%2)*10,28+j*27]);
const free=()=>{const s=slots.filter(s=>!M.air.some(a=>a.s===s));return s[Math.floor(Math.random()*s.length)]};
const add=(x,y)=>{const s=free();M.air.push({x,y,s})};
const init=()=>{M.T=[1,1,1,1];M.oil=OIL;M.air=[];for(let i=0;i<A0;i++){const s=slots[(i*7+3)%36];M.air.push({x:s[0],y:s[1],s})}M.op=null;M.H=[A0];M.el=0;M.last='';M.key=''};
const go=k=>{if(M.op)return;const i=k==='tree'?M.T.lastIndexOf(1):k==='grow'?M.T.indexOf(0):0;if(i<0||k==='oil'&&!M.oil)return;M.op={k,i,t:0,n:0};if(k==='oil')M.oil--;M.last=k};
$('gjbw').onclick=()=>go('tree');$('gjbo').onclick=()=>go('oil');$('gjbg').onclick=()=>go('grow');
const co=(x,y,o=1)=>`<g transform="translate(${f1(x)} ${f1(y)})" opacity="${o.toFixed(2)}"><circle cx="-9" r="6" fill="#e2564a" stroke="#fff" stroke-width="1.2"/><circle cx="9" r="6" fill="#e2564a" stroke="#fff" stroke-width="1.2"/><circle r="7" fill="#3f4b52" stroke="#fff" stroke-width="1.2"/></g>`;
const tree=(x,y,s,r=0)=>s<.02?'':`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s.toFixed(3)})"><path d="M-8 0L-5 -46H5L8 0Z" fill="#9a6a3c" stroke="${INK}" stroke-width="3"/><path d="M0 -122C26 -122 34 -100 30 -88C46 -82 44 -50 22 -46H-22C-44 -50 -46 -82 -30 -88C-34 -100 -26 -122 0 -122Z" fill="#5fae4e" stroke="${INK}" stroke-width="3"/></g>`;
const graph=()=>{const H=M.H,n=Math.max(8,H.length-1),mx=Math.max(30,...H)+4,x=i=>44+i*340/n,y=v=>104-v*88/mx;let o=`<rect width="400" height="130" rx="12" fill="#f3f8fa"/>`+pt(12,20,'空気中のCO₂',INK,14,'start')+ln(44,104,388,104,INK,2.5)+ln(44,y(A0),388,y(A0),GY,2,'stroke-dasharray="6 6"')+pt(38,y(A0)+5,'はじめ','#55697a',11,'end');
 o+=`<path d="${H.map((v,i)=>(i?'L':'M')+f1(x(i))+' '+f1(y(v))).join('')}" fill="none" stroke="${RC}" stroke-width="4" stroke-linejoin="round"/>`+H.map((v,i)=>ci(x(i),y(v),5,RC,'#fff',2)).join('')+pt(388,123,'操作の回数','#55697a',12,'end');put('gjb2',o)};
const step=dt=>{const q=M.op;M.ph+=dt;
 for(const a of M.air){a.x=ease(a.x,a.s[0],dt,2.6);a.y=ease(a.y,a.s[1],dt,2.6)}
 if(q){q.t+=dt*(calm?3:1);
  if(q.k!=='grow'){const n=Math.min(U,Math.floor((q.t-1.3)/.22)+1);while(q.n<n){add(CH[0],CH[1]-6);q.n++}if(q.k==='tree'&&q.t>.02)M.T[q.i]=0;if(q.t>3.1){M.el++;M.H.push(M.air.length);M.op=null}}
  else{const n=Math.min(U,Math.floor((q.t-.5)/.4)+1);while(q.n<n&&M.air.length){const X=PX[q.i];let b=0;M.air.forEach((a,i)=>{if(Math.hypot(a.x-X,a.y-200)<Math.hypot(M.air[b].x-X,M.air[b].y-200))b=i});const a=M.air.splice(b,1)[0];(q.g||(q.g=[])).push({x:a.x,y:a.y,u:0});q.n++}
   for(const g of q.g||[])g.u=Math.min(1,g.u+dt*1.5);M.T[q.i]=.12+.86*clamp(q.t/3,0,1);if(q.t>3.3){M.T[q.i]=1;M.H.push(M.air.length);M.op=null}}
  if(M.H.length>13)M.H.splice(1,1)}
 const mv=M.air.some(a=>a.x!==a.s[0]||a.y!==a.s[1]),k=[!!q,q?q.t:0,mv?M.ph:0,M.H.join(),M.oil,M.T.join()].join();if(k===M.key)return;M.key=k;
 const burn=q&&q.k!=='grow'?clamp((q.t-.9)*4,0,1)*clamp((3-q.t)*3,0,1):0;
 let o=card('#e3f1f9')+`<path d="M0 ${G}H620V432Q620 450 602 450H18Q0 450 0 432Z" fill="#cdb58c"/><path d="M0 ${G}H620" stroke="#6ba04a" stroke-width="9"/>`;
 // 地下の石油
 const lv=lerp(424,350,(M.oil+(q&&q.k==='oil'?1-clamp(q.t/1.2,0,1):0))/OIL);
 o+=`<defs><clipPath id="gjbk"><path d="M250 400Q240 352 330 350T520 352Q590 358 580 396Q570 428 460 424T300 424Q258 424 250 400Z"/></clipPath></defs><path d="M250 400Q240 352 330 350T520 352Q590 358 580 396Q570 428 460 424T300 424Q258 424 250 400Z" fill="#b79c70" stroke="${INK}" stroke-width="3"/><rect x="230" y="${f1(lv)}" width="370" height="90" fill="#3a3230" clip-path="url(#gjbk)"/>`+tx(415,338,'地下の石油',INK,15);
 const pp=[[270,398],[150,398],[150,G-24]];o+=pipe(pp,'#8d8078',9)+(q&&q.k==='oil'?flow(pp,8,q.t*.5%1,'#2a2422',4.5,clamp(3-q.t,0,1)):'');
 o+=tx(150,443,'大昔の生物の炭素が、地下にたまったもの','#6b4d22',12.5,'start');
 // 発電所
 o+=rc(CH[0]-13,CH[1],26,92,'#aebac1')+rc(36,196,140,G-198,'#d5dde1',INK,3.5,6)+rc(56,226,52,G-230,'#5b3a30',INK,2.5,4)+flame(82,G-6,burn*(1.05+.06*Math.sin(M.ph*30)))+rc(122,216,42,30,burn>.2?YE:'#8b979e',INK,2.5,4)+`<path d="M146 219l-10 13h7l-4 11l12 -15h-7l4 -9Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`+tx(60,186,'発電所',INK,15);
 // 森
 PX.forEach((x,i)=>{const s=M.T[i];if(s<.02)o+=`<path d="M${x-10} ${G-2}v-9h20v9Z" fill="#b98a55" stroke="${INK}" stroke-width="2.5"/>`;else o+=tree(x,G-2,s)});
 if(q&&q.k==='tree'&&q.t<1.25){const u=clamp((q.t-.35)/.8,0,1),r=-88*clamp(q.t/.35,0,1);o+=tree(lerp(PX[q.i],98,u),lerp(G-4,G-18,u),lerp(1,.3,u),r)}
 for(const a of M.air)o+=co(a.x,a.y);
 if(q&&q.g)for(const g of q.g)if(g.u<1){const e=g.u*g.u;o+=co(lerp(g.x,PX[q.i],e),lerp(g.y,G-20-86*M.T[q.i],e),1-e*.5)}
 o+=tx(14,30,'空気中のCO₂',INK,15,'start')+tx(14,54,M.air.length+' 個',M.air.length>A0?RC:M.air.length<A0?GR:INK,20,'start');
 $('gjb1').innerHTML=o;graph();
 const df=M.air.length-A0;cellsV('gjbc',[['空気中のCO₂',M.air.length+' 個'],['はじめとの差',(df>0?'＋':df<0?'−':'±')+Math.abs(df)],['発電した回数',M.el+' 回']]);
 $('gjbw').disabled=!!q||!M.T.includes(1);$('gjbo').disabled=!!q||!M.oil;$('gjbg').disabled=!!q||!M.T.includes(0);
 const cant=!M.T.includes(0);
 put('gjbsay',{'' :'木も石油も、燃やすとCO₂が出ます。では、どこがちがうのかな？<br>「木を燃やす → 植えて育てる」と「石油を燃やす」をくらべよう。',
 tree:'木を燃やすとCO₂が出ますが、それは木が育つときに<b>光合成で空気中から取り入れたもの</b>です。また植えて育ててみよう。',
 grow:q?'木が<b>光合成</b>をして、空気中のCO₂を取り入れながら育っていきます…':df<=0?'育つときに吸収した量と、燃やして出た量がつり合い、空気中のCO₂は<b>全体として増えていません</b>。この考え方を<b>カーボンニュートラル</b>といいます。木や作物の残りなど、生物からつくる燃料を<b>バイオマス</b>といいます。':'木の分のCO₂はもどりましたが、<b>石油から出た分は空気中に残っています</b>。',
 oil:'石油の炭素は、大昔から地下にあったものです。燃やすと、その分だけ空気中のCO₂が<b>新しく増えます</b>。'+(cant?'森はもういっぱいで、増えた分を吸収しきれません。':'')}[M.last]+(M.last==='grow'&&!q&&df<=0?'<br><small>実際には、木が育つには何十年もかかり、木を運ぶときなどにもCO₂が出ます。</small>':''))};
animate($('gjb1'),step);
parts.biomass={get:()=>({o:OIL}),start:()=>{init();step(0)}};
}

/* ---- 4. 1日の電気 ---- */
{
const X0=52,X1=486,Y0=392,Y1=76,MX=110,gx=h=>lerp(X0,X1,h/24),gy=v=>lerp(Y0,Y1,v/MX),BASE=15,DAY=36;
const cosI=(X,Y,h)=>{for(let i=1;i<X.length;i++)if(h<=X[i]){const t=(h-X[i-1])/(X[i]-X[i-1]);return lerp(Y[i-1],Y[i],(1-Math.cos(t*Math.PI))/2)}return Y.at(-1)};
const need=h=>cosI([0,3,6,9.5,12,14.5,18.5,21,24],[46,40,48,80,76,82,92,76,48],h);
const wind=h=>8+4*Math.sin(h*.55+1)+2*Math.sin(h*1.7);
const sunv=(h,k)=>h<=6||h>=18?0:46*Math.sin((h-6)/12*Math.PI)**1.2*(k==='fine'?1:k==='cloud'?.22:lerp(1,.15,clamp((h-12.5)/1.2,0,1)));
const M={k:'fine',v:20,f:20,t:0,run:false,done:false,S:[],good:0,key:''},DT=.2;
const kb=btns('gjdk',[['fine','晴れ'],['cloud','くもり'],['turn','晴れのち雨']],()=>M.k,k=>{M.k=k;back()});
const back=()=>{M.t=0;M.run=false;M.done=false;M.S=[];M.good=0;M.f=M.v;M.key=''};
const sup=h=>BASE+wind(h)+sunv(h,M.k)+M.f;
$('gjdgo').onclick=()=>{if(M.done)back();M.run=!M.run;M.key=''};
inp('gjdv',v=>{M.v=v},v=>{M.live=v});
const icon=(x,y,k,h)=>{const n=h<6||h>18,wet=k==='turn'&&h>13;let s='';if(n)s=`<path d="M${f1(x+5)} ${y-14}A14 14 0 1 0 ${f1(x+13)} ${y+6}A12 12 0 0 1 ${f1(x+5)} ${y-14}Z" fill="${YE}" stroke="${INK}" stroke-width="2"/>`;else if(k==='fine'||k==='turn'&&!wet)s=ci(x,y,12,'#ffb52e',INK,2)+[0,1,2,3,4,5,6,7].map(i=>ln(x+16*Math.cos(i*45*DEG),y+16*Math.sin(i*45*DEG),x+21*Math.cos(i*45*DEG),y+21*Math.sin(i*45*DEG),OR,3)).join('');
 if(!n&&(k==='cloud'||wet))s+=`<path d="M${f1(x-16)} ${y+8}a9 9 0 0 1 2 -17a13 13 0 0 1 24 -2a10 10 0 0 1 5 19Z" fill="${wet?'#9aa7b0':'#fff'}" stroke="${INK}" stroke-width="2"/>`+(wet?[-9,0,9].map(d=>ln(x+d,y+12,x+d-3,y+19,BL,3)).join(''):'');return s};
const step=dt=>{M.f=ease(M.f,M.live??M.v,dt,8);
 if(M.run){M.t=Math.min(24,M.t+dt*24/DAY);const h=M.t,s=sup(h);while(M.S.length*DT<=h+1e-6)M.S.push([BASE,wind(M.S.length*DT),sunv(M.S.length*DT,M.k),M.f]);if(Math.abs(s-need(h))<=6)M.good+=dt*24/DAY;if(h>=24){M.run=false;M.done=true}}
 const k=[M.k,M.v,M.f.toFixed(2),M.f%1===0,M.f===(M.live??M.v),M.t.toFixed(3),M.t%1===0,M.run,M.done].join();if(k===M.key)return;M.key=k;
 const h=M.t,nd=need(h),sp=sup(h),df=sp-nd,ok=Math.abs(df)<=6,CL=['#9fb0b8','#7fc4a0','#ffd84a','#ef9350'];
 let o=card();for(let v=0;v<=100;v+=20)o+=ln(X0,gy(v),X1,gy(v),'#dde7ec',1.5);for(let t=0;t<=24;t+=6)o+=ln(gx(t),Y0,gx(t),Y1,'#dde7ec',1.5)+tx(gx(t),Y0+22,t+'時',INK,14);
 if(M.S.length>1){const n=M.S.length,cum=M.S.map(s=>{let a=0;return[0,...s.map(v=>a+=v)]});for(let j=0;j<4;j++){let d='';for(let i=0;i<n;i++)d+=(i?'L':'M')+f1(gx(i*DT))+' '+f1(gy(cum[i][j+1]));for(let i=n-1;i>=0;i--)d+='L'+f1(gx(i*DT))+' '+f1(gy(cum[i][j]));o+=`<path d="${d}Z" fill="${CL[j]}" stroke="${CL[j]}" stroke-width=".6"/>`}}
 // これからの日光の予想
 let d='';for(let t=Math.max(6,h);t<=18;t+=.25)d+=(d?'L':'M')+f1(gx(t))+' '+f1(gy(sunv(t,M.k)));if(d.includes('L'))o+=`<path d="${d}" fill="none" stroke="#d99a00" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`+(h<7?tx(gx(12),gy(sunv(12,M.k))-10,'太陽光の予想','#a87400',13):'');
 d='';for(let t=0;t<=24.01;t+=.25)d+=(d?'L':'M')+f1(gx(t))+' '+f1(gy(need(Math.min(24,t))));o+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="8"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="4"/>`+tx(gx(3.2),gy(47)-14,'使う量',INK,16);
 o+=ln(X0,Y1-8,X0,Y0,INK,3)+ln(X0,Y0,X1,Y0,INK,3)+ln(gx(h),Y1-14,gx(h),Y0,RC,3)+icon(clamp(gx(h),X0+20,X1-20),40,M.k,h);
 o+=ci(gx(h),gy(nd),7,INK,'#fff',2.5);
 // いまのつり合い
 const bh=v=>Y0-gy(v);o+=rc(516,gy(nd),36,bh(nd),INK,INK,2);let y=Y0;[BASE,wind(h),sunv(h,M.k),M.f].forEach((v,j)=>{const e=bh(v);y-=e;o+=`<rect x="566" y="${f1(y)}" width="36" height="${f1(e)}" fill="${CL[j]}"/>`});o+=rc(566,y,36,Y0-y,'none',INK,2.5)+ln(510,gy(nd),608,gy(nd),RC,2.5,'stroke-dasharray="6 5"')+tx(533,Y0+22,'使う',INK,14)+tx(585,Y0+22,'つくる',INK,14);
 const col=ok?GR:df<0?RC:BL;o+=rc(504,14,106,42,col,INK,2.5,12)+pt(557,41,ok?'ちょうど':df<0?'足りない':'多すぎる','#fff',17);
 [['地熱・原子力など',0],['風力',1],['太陽光',2],['火力',3]].forEach(([t,j],i)=>{const x=[56,212,300,406][i];o+=rc(x,426,14,14,CL[j],INK,1.5,3)+pt(x+20,438,t,INK,14,'start')});
 $('gjd1').innerHTML=o;kb();$('gjdvo').textContent=Math.round(M.v);$('gjdgo').textContent=M.done?'もう一度':M.run?'止める':h>0?'続ける':'1日を始める';
 const hh=Math.min(24,M.good);cellsV('gjdc',[['時刻',Math.floor(h)+' 時'],['ちょうどだった時間',`${Math.min(Math.floor(hh+1e-6),Math.floor(h))} / ${Math.floor(h)} 時間`]]);
 put('gjdsay',M.done?`24時間のうち、<b>${hh.toFixed(0)}時間</b>がちょうどよい量でした。${hh>=20?'すばらしい！':hh>=13?'あと少し！':'もう一度やってみよう。'}<br>${M.k==='fine'?'昼は太陽光が増えるので火力を減らし、<b>日が沈む夕方には火力を急いで増やす</b>必要がありました。':M.k==='cloud'?'くもりの日は太陽光が少ないので、<b>昼も火力がたくさん必要</b>でした。':'天気が変わると<b>太陽光が急に減る</b>ので、すばやく補う必要がありました。'}`:
 h>0?(ok?'つくる量と使う量が、だいたい同じです。この調子！':df<0?'<b>足りません。</b>火力のバーを右へ動かそう。':'<b>つくりすぎです。</b>火力のバーを左へ動かそう。'):'電気は<b>大量にためておくのがむずかしい</b>ので、使う量に合わせてつくります。太陽光や風力は天気で変わるため、調節しやすい火力や水力などと<b>組み合わせて</b>使います。余った電気で水をくみ上げておく<b>揚水発電</b>や、蓄電池も使われています。')};
animate($('gjd1'),step);
parts.dayload={get:()=>({k:M.k,v:M.v}),start:d=>{if(d){M.k=d.k;M.v=d.v}M.live=null;back();setv('gjdv',M.v,1);step(0)}};
}

/* ---- 5. 放射線から身を守る ---- */
{
const S=[84,236],PXM=94,FL=342,T={no:['なし',1],thin:['うすい鉛',.5],thick:['厚い鉛',.1]},MIN=.7;
const M={d:1,D:1,t:4,k:'no',run:false,el:0,dose:0,P:[],R:[],e:0,fl:0,key:''},px=d=>S[0]+PXM*d;
const kb=btns('gjrk',Object.entries(T).map(([k,v])=>[k,v[0]]),()=>M.k,k=>{M.k=k;stop()});
const stop=()=>{M.run=false;M.el=0;M.dose=0;M.P=[];M.key=''};
inp('gjrd',v=>{if(v!==M.d){M.d=v;stop()}},v=>{M.live=v});inp('gjrt',v=>{M.t=v;stop()});
$('gjrgo').onclick=()=>{const on=M.run;stop();M.run=!on};
$('gjr1').innerHTML='<g></g>'+hit('gjrh',52);
dragOn('gjr1','gjrh',p=>{M.live=clamp((p.x-S[0])/PXM,1,5);const v=Math.round(M.live*2)/2;if(v!==M.d){M.d=v;stop()}setv('gjrd',M.live,1)},null,()=>{M.live=null;setv('gjrd',M.d,1)});
const man=(x,g)=>`<g transform="translate(${f1(x)} ${FL})"><path d="M-15 -4V-74H15V-4H3V-60H-3V-4Z" fill="#4a6c8c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-22 -72V-112Q-22 -128 -8 -128H8Q22 -128 22 -112V-72H12V-68H-12V-72Z" fill="#8fcf9f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cy="-146" r="18" fill="#ffe0c2" stroke="${INK}" stroke-width="3"/><path d="M-18 -149Q-16 -167 0 -167T18 -149Q6 -156 -18 -149Z" fill="#5b3a30"/><circle cx="-8" cy="-145" r="2.4" fill="${INK}"/><circle cx="1" cy="-145" r="2.4" fill="${INK}"/>${g>.02?`<rect x="-30" y="-172" width="60" height="172" rx="24" fill="${RC}" opacity="${(g*.28).toFixed(2)}"/>`:''}</g>`;
const logG=()=>{const R=M.R,mx=Math.max(10,...R.map(r=>r.v));let o=`<rect width="400" height="170" rx="12" fill="#f3f8fa"/>`+pt(12,21,'受けた量の記録',INK,14,'start')+ln(16,122,384,122,INK,2.5);if(!R.length)o+=pt(200,80,'はかると、ここに棒グラフで残ります','#55697a',14);
 R.forEach((r,i)=>{const x=50+i*75,h=Math.max(1.5,r.v/mx*74);o+=rc(x-20,122-h,40,h,i===R.length-1?RC:'#eda6a6',INK,2,2)+pt(x,122-h-6,r.v<1?r.v.toFixed(1):Math.round(r.v),INK,14)+pt(x,138,r.d+'m',INK,13)+pt(x,152,r.t+'分',INK,13)+pt(x,166,T[r.k][0],INK,11.5)});put('gjr2',o)};
const step=dt=>{M.D=ease(M.D,M.live??M.d,dt,M.live==null?10:30);M.fl=Math.max(0,M.fl-dt*4);const x=px(M.D),tr=T[M.k][1];
 if(M.run){const s=dt/MIN,left=M.t-M.el,q=Math.min(s,left);M.el+=q;M.dose+=q*100/(M.d*M.d)*tr;M.e+=dt*(calm?40:130);while(M.e>1){M.e--;const z=rnd(-1,1),a=rnd(0,2*Math.PI),r=Math.sqrt(1-z*z);M.P.push({x:S[0],y:S[1],z:0,u:r*Math.cos(a),v:r*Math.sin(a),w:z,l:0})}
  if(M.el>=M.t-1e-6){M.run=false;M.R.push({d:M.d,t:M.t,k:M.k,v:M.dose});if(M.R.length>5)M.R.shift()}}
 const PLX=S[0]+48;
 for(const p of M.P){const x0=p.x,s=430*dt;p.x+=p.u*s;p.y+=p.v*s;p.z+=p.w*s;p.l+=dt;if(M.k!=='no'&&x0<PLX&&p.x>=PLX&&Math.abs(p.y-S[1])<70&&Math.abs(p.z)<70&&Math.random()>tr)p.l=9;if(x0<x&&p.x>=x&&p.y>FL-164&&p.y<FL&&Math.abs(p.z)<24){p.l=9;M.fl=1}if(p.y>FL||p.y<78)p.l=9}
 M.P=M.P.filter(p=>p.l<2&&p.x>-10&&p.x<630&&p.y>-10);
 const k=[M.D.toFixed(3),M.D%1===0,M.D%.5===0,M.t,M.k,M.run,M.el,M.dose,M.fl,M.P.length?M.P[0].x:0,M.R.length].join();if(k===M.key)return;M.key=k;
 let o=card()+`<rect y="${FL}" width="620" height="14" fill="#c9b79a"/>`;
 for(const p of M.P)o+=ln(p.x-p.u*13,p.y-p.v*13,p.x,p.y,'#e8604a',3.4,`opacity="${(.85-Math.min(.45,Math.abs(p.z)/260)).toFixed(2)}"`);
 // 放射性物質（容器）
 o+=rc(S[0]-34,S[1]+24,68,FL-S[1]-24,'#e3e9ec',INK,3,4)+rc(S[0]-24,S[1]-24,48,48,YE,INK,3,8)+[0,120,240].map(a=>`<path d="M0 0L-8.5 -16A18 18 0 0 1 8.5 -16Z" transform="translate(${S[0]} ${S[1]}) rotate(${a+180})" fill="${INK}"/>`).join('')+ci(S[0],S[1],5,INK,YE,2)+tx(S[0],S[1]-40,'放射性物質',INK,15);
 if(M.k!=='no'){const w=M.k==='thin'?9:24;o+=rc(PLX-4,S[1]-68,w,FL-S[1]+68,'#717d86',INK,3,2)+tx(PLX+w/2,S[1]-78,'鉛の板',INK,14)}
 o+=man(x,M.fl);
 for(let d=1;d<=5;d++)o+=ln(px(d),FL+14,px(d),FL+24,INK,2.5)+tx(px(d),FL+42,d+'m',INK,14);o+=ln(S[0],FL+14,px(5),FL+14,INK,2.5)+tx(S[0],FL+42,'0',INK,14);
 const v=M.dose;o+=rc(20,14,580,52,'#fff',INK,2.5,12)+pt(36,47,'受けた量',INK,16,'start')+pt(172,49,v<10?v.toFixed(1):Math.round(v),RC,24,'end')+pt(590,46,`${M.el.toFixed(0)} / ${M.t} 分`,INK,16,'end')+ln(196,24,196,56,'#c8d6de',2)+pt(214,47,'時間',INK,16,'start')+rc(262,30,230,20,'#e6edf1',INK,2,10)+(M.el>0?`<rect x="263" y="31" width="${f1(228*M.el/M.t)}" height="18" rx="9" fill="${OR}"/>`:'')+tx(310,FL+84,'受けた量は、1m・1分・板なしを100とした、およその例','#55697a',13);
 $('gjr1').firstChild.innerHTML=o;at('gjrh',x,264);kb();logG();$('gjrdo').textContent=M.d+' m';$('gjrto').textContent=M.t+' 分';$('gjrgo').textContent=M.run?'止める':'はかる';
 const r=M.R,a=r.at(-1),b=r.at(-2);let s='';
 if(a&&b){const c=[a.d!==b.d&&'距離',a.t!==b.t&&'時間',a.k!==b.k&&'板'].filter(Boolean);if(c.length===1)s=c[0]==='距離'?`距離を${b.d}mから${a.d}mにすると、受けた量は<b>${a.v<b.v?'減り':'増え'}ました</b>。放射線は四方八方へ広がるので、遠いほど体に当たる量が少なくなります。<br>`:c[0]==='時間'?`時間を${b.t}分から${a.t}分にすると、受けた量も<b>同じ割合で${a.t<b.t?'減り':'増え'}ました</b>。<br>`:'板を変えると、板で止められる放射線の量が変わります。<br>';else if(c.length>1)s='2つ以上を一度に変えると、どれのはたらきか分かりません。<b>1つだけ変えて</b>くらべてみよう。<br>'}
 put('gjrsay',s+'放射線を受ける量を減らすには、<b>①離れる ②時間を短くする ③さえぎる</b>。放射線を受けることを<b>被ばく</b>といい、人体への影響の大きさは<b>シーベルト（Sv）</b>で表します。放射線は自然の中にもあり、医療や、物をこわさずに中を調べる検査などに役立っています。')};
animate($('gjr1'),step);
parts.protect={get:()=>({d:M.d,m:M.t,k:M.k}),start:d=>{if(d){M.d=d.d;M.t=d.m;M.k=d.k}M.D=M.d;M.live=null;M.R=[];M.fl=0;stop();setv('gjrd',M.d,1);setv('gjrt',M.t,1);step(0)}};
}

/* ---- 6. プラスチックの見分け ---- */
{
const PL={PP:['ポリプロピレン',.90,'食品の容器・ペットボトルのふた'],PE:['ポリエチレン',.95,'レジ袋・バケツ'],PS:['ポリスチレン',1.06,'CDケース・食品トレイ'],PET:['ポリエチレンテレフタラート',1.38,'ペットボトルの本体']},NM=Object.keys(PL);
const LQ=[['水',1.00,'#c3e5f7'],['こい食塩水',1.20,'#cfe3e6'],['エタノール水溶液',.91,'#e2ecf8']],BX=[[26,196],[225,395],[424,594]],TOP=92,SF=128,BT=296,TY=386,W=46,H=28,L=['A','B','C','D'];
const M={A:[],P:[],R:[],an:[,,,],chk:false,z:null,key:''};
const home=i=>[118+i*128,TY];
const fresh=(keep)=>{if(!keep){let a;do{a=[...NM].sort(()=>Math.random()-.5)}while(a.join()===M.A.join());M.A=a}M.P=L.map((_,i)=>({x:home(i)[0],y:TY,v:0,b:-1,in:-1,held:false}));M.R=L.map(()=>[null,null,null]);M.an=[null,null,null,null];M.chk=false;M.key=''};
$('gjs1').innerHTML='<g></g>'+L.map((_,i)=>hit('gjsh'+i,34)).join('');
const inB=x=>BX.findIndex(b=>x>b[0]&&x<b[1]);
// 破片は、水そうの上の口からだけ中に入る。横や下から動かすときは、水そうの手前を通る（q.in：入っている水そう）
L.forEach((_,i)=>dragOn('gjs1','gjsh'+i,p=>{const q=M.P[i];let x=clamp(p.x,W/2+6,614-W/2),y=clamp(p.y,30,TY);
 if(q.in>=0){if(y<TOP-10)q.in=-1;else{const b=BX[q.in];x=clamp(x,b[0]+W/2+5,b[1]-W/2-5);y=Math.min(y,BT-H/2-3)}}
 else if(q.y<=TOP-8&&y>TOP-8){const b=inB(x);if(b>=0){q.in=b;x=clamp(x,BX[b][0]+W/2+5,BX[b][1]-W/2-5);y=Math.min(y,BT-H/2-3)}}
 q.x=x;q.y=y},()=>{const q=M.P[i];q.in=q.b>=0?q.b:-1;q.held=true;q.b=-1;M.z=i},()=>{const q=M.P[i];q.held=false;q.v=0;q.b=q.in>=0?q.in:q.y<=TOP-8?inB(q.x):-1;q.in=q.b}));
const ans=()=>{$('gjsa').innerHTML=L.map((l,i)=>`<div class="gja"><b>${l}</b>${NM.map(n=>`<button data-i="${i}" data-n="${n}" aria-label="${l}は${n}">${n}</button>`).join('')}</div>`).join('')};ans();
$('gjsa').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,n=b.dataset.n;if(M.chk)M.chk=false;M.an.forEach((v,j)=>{if(v===n)M.an[j]=null});M.an[i]=n;M.key=''};
$('gjsok').onclick=()=>{M.chk=true;M.key=''};$('gjsnew').onclick=()=>fresh();
put('gjsd',`<table class="gjt"><tr>${NM.map(n=>`<th>${n}</th>`).join('')}</tr><tr>${NM.map(n=>`<td>${PL[n][1].toFixed(2)}</td>`).join('')}</tr></table><p style="font-size:14px;text-align:center">プラスチックの密度（g/cm³）</p>`);
const step=dt=>{
 M.P.forEach((q,i)=>{if(q.held)return;if(q.b<0){const[hx]=home(i);q.x=ease(q.x,hx,dt,8);q.y=ease(q.y,TY,dt,8);return}
  const b=BX[q.b],dn=PL[M.A[i]][1],r=LQ[q.b][1],fl=dn<r,ys=SF+H*(dn/r-.5),yb=BT-H/2-3;
  const n=4,h=dt/n;for(let s=0;s<n;s++){if(q.y<SF-H/2)q.v+=1500*h;else{const to=fl?ys:yb,vt=fl?clamp((ys-q.y)*4,-(70+500*(r-dn)),160):60+260*(dn-r);q.v+=(vt-q.v)*Math.min(1,h*7)}q.y+=q.v*h;if(q.y>yb){q.y=yb;q.v=0}}
  // 重ならないように、横へよける
  M.P.forEach((p,j)=>{if(j===i||p.b!==q.b||p.held||Math.abs(p.y-q.y)>H)return;const d=q.x-p.x||(i-j)*.1;if(Math.abs(d)<W+3)q.x+=Math.sign(d)*Math.min(60*dt,(W+3-Math.abs(d))/2)});
  q.x=clamp(q.x,b[0]+W/2+5,b[1]-W/2-5);
  if(M.R[i][q.b]===null&&(fl?Math.abs(q.y-ys)<1.5&&Math.abs(q.v)<12:q.y>=yb-.1)){M.R[i][q.b]=fl?1:0;M.key=''}});
 const k=[M.P.map(q=>[q.x.toFixed(2),q.y.toFixed(2),q.v===0,q.held,q.b,q.in]).join(),M.an.join(),M.chk].join();if(k===M.key)return;M.key=k;
 let o=card();
 LQ.forEach(([n,d,c],j)=>{const[a,b]=BX[j];o+=`<path d="M${a+3} ${SF}H${b-3}V${BT-10}Q${b-3} ${BT} ${b-13} ${BT}H${a+13}Q${a+3} ${BT} ${a+3} ${BT-10}Z" fill="${c}"/>`+ln(a+3,SF,b-3,SF,'#5a8fb0',2.5)+tx((a+b)/2,46,n,INK,n.length>6?16:18)+tx((a+b)/2,70,d.toFixed(2)+' g/cm³',BL,15)});
 o+=`<rect x="40" y="346" width="540" height="82" rx="14" fill="#e6dcc6" stroke="${INK}" stroke-width="3"/>`;
 const ord=[0,1,2,3];if(M.z!=null)ord.push(ord.splice(M.z,1)[0]);
 const chip=(i,k=1)=>{const q=M.P[i];return`<g transform="translate(${f1(q.x)} ${f1(q.y)}) scale(${k})">${k>1?'<path d="M-20 -6L25 -7L27 16L9 20L-18 18Z" fill="#233b47" opacity=".22"/>':''}<path d="M-23 -11L-15 -14L20 -13L23 10L6 14L-21 12Z" fill="#fdfefe" fill-opacity=".92" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M-15 -8L8 -8" stroke="#c9d7de" stroke-width="3" stroke-linecap="round"/>${pt(0,7,L[i],INK,18)}</g>`};
 for(const i of ord)if(M.P[i].in>=0)o+=chip(i);
 BX.forEach(([a,b],j)=>{const c=LQ[j][2];o+=`<rect x="${a+3}" y="${SF}" width="${b-a-6}" height="${BT-SF}" fill="${c}" opacity=".28"/><path d="M${a-5} ${TOP-4}Q${a} ${TOP-2} ${a} ${TOP+8}V${BT-10}Q${a} ${BT+3} ${a+13} ${BT+3}H${b-13}Q${b} ${BT+3} ${b} ${BT-10}V${TOP-4}" fill="none" stroke="#7d93a0" stroke-width="5" stroke-linecap="round"/>`});
 for(const i of ord)if(M.P[i].in<0)o+=chip(i,M.P[i].held?1.12:1);
 $('gjs1').firstChild.innerHTML=o;M.P.forEach((q,i)=>at('gjsh'+i,q.x,q.y));
 const sy=v=>v===null?'<span style="opacity:.45">？</span>':v?`<b style="color:var(--s)">浮く</b>`:`<b style="color:var(--n)">沈む</b>`;
 put('gjst',`<table class="gjt"><tr><th style="width:15%"></th><th>水</th><th>こい食塩水</th><th>エタノール<br>水溶液</th></tr>${L.map((l,i)=>`<tr><th>${l}</th>${M.R[i].map(v=>`<td>${sy(v)}</td>`).join('')}</tr>`).join('')}</table>`);
 $('gjsa').querySelectorAll('button').forEach(b=>{const i=+b.dataset.i,n=b.dataset.n,on=M.an[i]===n;press(b,on);b.classList.toggle('ok',M.chk&&M.A[i]===n&&on);b.classList.toggle('ng',M.chk&&on&&M.A[i]!==n)});
 const all=M.an.every(Boolean),c=M.an.filter((n,i)=>n===M.A[i]).length;$('gjsok').disabled=!all||M.chk;
 put('gjssay',M.chk?(c===4?`<b>全部正解！</b> ${L.map((l,i)=>`${l}は${PL[M.A[i]][0]}（${PL[M.A[i]][2]}）`).join('、')}です。`:`<b>4つのうち${c}つ正解。</b>線が引かれたものを、もう一度考えよう。`)+'<br>種類ごとに分けると、とかして<b>リサイクル</b>しやすくなります。':
 'プラスチックは、おもに<b>石油</b>からつくられる<b>有機物</b>です。軽くてさびず、電気を通しにくい性質があります。<br>物体の密度が液体より<b>小さいと浮き、大きいと沈み</b>ます。水だけで見分けられないときは、ほかの液体も使おう。')};
animate($('gjs1'),step);
parts.plastic={get:()=>({n:0}),start:()=>{fresh();step(0)}};
}

/* ---- 7. まざったプラスチックを分ける ---- */
{
const PL={PP:[.90,'#f7b0a8'],PE:[.95,'#a9d3f2'],PS:[1.06,'#ffe08a'],PET:[1.38,'#b8dfa6']},NM=Object.keys(PL),NUM=3;
const LQ={water:['水',1.00,'#c3e5f7'],salt:['こい食塩水',1.20,'#cfe3e6'],eth:['エタノール水溶液',.91,'#e2ecf8']};
const TX=[176,444],TT=50,SF=88,BT=238,TY=338,TW=144,PW=32,PH=22,PER=8;
const M={k:'water',P:[],G:[],op:null,n:0,tree:null,held:-1,msg:'',mv:false,key:''};
const kb=btns('gjmk',Object.entries(LQ).map(([k,v])=>[k,`${v[0].replace('ール水','ール<br>水')}<br><small>${v[1].toFixed(2)}</small>`]),()=>M.k,k=>{if(!M.op)M.k=k});
const init=()=>{const L=NM.flatMap(n=>Array(NUM).fill(n)).sort(()=>Math.random()-.5);M.tree={t:NM,kid:null};M.G=[{o:M.tree,x:310,dx:0,dy:0}];M.P=L.map(n=>({n,g:M.G[0],x:0,y:0}));M.op=null;M.n=0;M.held=-1;M.msg='';M.P.forEach(p=>{[p.x,p.y]=spot(p)});M.key=''};
const gx=i=>310+(i-(M.G.length-1)/2)*151;
const spot=p=>{const L=M.P.filter(q=>q.g===p.g),i=L.indexOf(p),c=L.length>6?4:3,rows=Math.ceil(L.length/c),row=Math.floor(i/c),inr=Math.min(c,L.length-row*c);return[p.g.x+p.g.dx+(i%c-(inr-1)/2)*(PW+2),TY+p.g.dy+(row-(rows-1)/2)*(PH+5)]};
const pour=i=>{const g=M.G[i];if(!g||M.op)return;const r=LQ[M.k][1],L=M.P.filter(p=>p.g===g),fl=L.filter(p=>PL[p.n][0]<r),sk=L.filter(p=>PL[p.n][0]>=r);M.n++;
 const put2=(A,f)=>A.forEach((p,j)=>{const c=j%PER,rw=Math.floor(j/PER),inr=Math.min(PER,A.length-rw*PER);p.tx=310+(c-(inr-1)/2)*(PW+1.5);p.ty=f?SF+PH*(PL[p.n][0]/r-.5)+rw*(PH+2):BT-PH/2-4-rw*(PH+2);p.my=rnd(140,178);p.st=0;p.fr=0;p.v=50+380*Math.abs(PL[p.n][0]-r)});
 put2(fl,true);put2(sk,false);M.op={g,fl,sk,k:M.k,t:0,hold:0}};
const finish=()=>{const{g,fl,sk,k}=M.op;fl.concat(sk).forEach(p=>p.fr=1);const i=M.G.indexOf(g),nm=A=>NM.filter(n=>A.some(p=>p.n===n));g.dx=g.dy=0;
 if(fl.length&&sk.length){const a={t:nm(fl),kid:null},b={t:nm(sk),kid:null};g.o.kid=[a,b];g.o.k=k;const A={o:a,x:g.x-20,dx:0,dy:0},B={o:b,x:g.x+20,dx:0,dy:0};fl.forEach(p=>p.g=A);sk.forEach(p=>p.g=B);M.G.splice(i,1,A,B);M.msg='ok'}else M.msg=g.o.t.length<2?'one':fl.length?'fl':'sk';
 M.last=g.o.t;M.lk=k;M.op=null};
$('gjmre').onclick=init;
$('gjm1').innerHTML='<g></g>'+[0,1,2,3].map(i=>hit('gjmh'+i,66)).join('');
[0,1,2,3].forEach(i=>dragOn('gjm1','gjmh'+i,p=>{const g=M.G[i];if(!g||M.held!==i)return;g.dx=clamp(p.x-M.px,TW/2-g.x,620-TW/2-g.x);g.dy=clamp(p.y-M.py,-250,30);M.far=Math.max(M.far,Math.hypot(p.x-M.px,p.y-M.py))},p=>{if(M.op||!M.G[i])return;M.held=i;M.px=p.x;M.py=p.y;M.far=0},()=>{if(M.held!==i)return;M.held=-1;const g=M.G[i];if(g.dy<-70||M.far<8)pour(i)}));
const node=(o,x,y,w)=>{const one=o.t.length===1,lab=o.t.length===4?'全部まざっている':o.t.join('・'),bw=Math.max(46,lab.length*(o.t.length===4?14.5:10)+16);let s='';
 if(o.kid){const lf=n=>n.kid?lf(n.kid[0])+lf(n.kid[1]):1,a=lf(o.kid[0]),b=lf(o.kid[1]),wa=w*a/(a+b),xa=x-w/2+wa/2,xb=x+w/2-(w-wa)/2,yy=y+66;
  s+=`<path d="M${f1(x)} ${y+13}V${y+36}M${f1(xa)} ${yy-13}V${y+36}H${f1(xb)}V${yy-13}" fill="none" stroke="${INK}" stroke-width="2.5"/>`+pt(xa-5,y+50,'浮く',BL,12,'end')+pt(xb+5,y+50,'沈む',RC,12,'start')+tx(x,y+30,LQ[o.k][0],INK,13)+node(o.kid[0],xa,yy,wa)+node(o.kid[1],xb,yy,w-wa)}
 return s+rc(x-bw/2,y-13,bw,26,one?PL[o.t[0]][1]:'#fff',INK,2.2,7)+pt(x,y+5,lab,INK,14)};
put('gjmd',`<table class="gjt"><tr>${NM.map(n=>`<th><span style="display:inline-block;width:14px;height:14px;border:1.5px solid var(--ink);border-radius:3px;vertical-align:-1px;background:${PL[n][1]}"></span> ${n}</th>`).join('')}</tr><tr>${NM.map(n=>`<td>${PL[n][0].toFixed(2)}</td>`).join('')}</tr></table><p style="font-size:14px;text-align:center">プラスチックの密度（g/cm³）</p>`);
const step=dt=>{const op=M.op;let still=true;
 M.G.forEach((g,i)=>{g.x=ease(g.x,gx(i),dt,9);if(M.held!==i&&!(op&&op.g===g)){g.dx=ease(g.dx,0,dt,10);g.dy=ease(g.dy,0,dt,10)}});
 if(op){op.t+=dt;op.g.dx=ease(op.g.dx,0,dt,8);op.g.dy=ease(op.g.dy,0,dt,8);let all=true;
  for(const p of op.fl.concat(op.sk)){
   if(p.st===0){// 水そうの上へ運んでから、落とす
    p.y=ease(p.y,TT-22,dt,9);if(p.y<TT+30||Math.abs(p.x-310)<TW)p.x=ease(p.x,p.tx,dt,9);if(Math.abs(p.x-p.tx)<2&&Math.abs(p.y-TT+22)<2){p.x=p.tx;p.st=1}}
   else if(p.st===1){p.y+=Math.min(p.my-p.y,(p.y<SF?420:Math.max(60,(p.my-p.y)*5))*dt);if(p.my-p.y<1)p.st=2}
   else if(p.st===2){const d=p.ty-p.y,m=Math.min(p.v,Math.abs(d)*7+4)*dt;if(Math.abs(d)<=m+.05){p.y=p.ty;p.st=3}else p.y+=Math.sign(d)*m}
   if(p.st<3)all=false}
  if(all)op.hold+=dt;if(op.hold>.9)finish()}
 for(const p of M.P){if(M.op&&p.g===M.op.g)continue;const[x,y]=spot(p),h=M.held>=0&&M.G[M.held]===p.g;if(h)p.fr=0;
  if(p.fr===1&&!calm){p.y=ease(p.y,TT-24,dt,9);still=false;if(p.y<TT-20)p.fr=2;continue}if(p.fr===2&&Math.abs(p.y-y)<3)p.fr=0;p.x=h?x:ease(p.x,x,dt,11);p.y=h?y:ease(p.y,y,dt,11);if(p.x!==x||p.y!==y)still=false}
 const k=[M.k,!!M.op,M.n,M.G.length,M.held,still,M.G.map(g=>[g.x.toFixed(2),g.dx.toFixed(2),g.dy.toFixed(2),g.dx===0&&g.dy===0]).join(),M.G.every((g,i)=>g.x===gx(i)),M.P.map(p=>[p.x.toFixed(2),p.y.toFixed(2),M.op?p.st:0]).join()].join();if(k===M.key)return;M.key=k;
 const lq=LQ[M.op?M.op.k:M.k],done=M.G.length===4;
 let o=card()+`<path d="M${TX[0]+3} ${SF}H${TX[1]-3}V${BT-10}Q${TX[1]-3} ${BT} ${TX[1]-13} ${BT}H${TX[0]+13}Q${TX[0]+3} ${BT} ${TX[0]+3} ${BT-10}Z" fill="${lq[2]}"/>`+ln(TX[0]+3,SF,TX[1]-3,SF,'#5a8fb0',2.5);
 o+=tx(TX[0]-12,128,lq[0],INK,lq[0].length>6?16:18,'end')+tx(TX[0]-12,152,lq[1].toFixed(2)+' g/cm³',BL,15,'end');
 const ord=M.G.map((_,i)=>i);if(M.held>=0)ord.push(ord.splice(M.held,1)[0]);
 const pc=p=>`<g transform="translate(${f1(p.x)} ${f1(p.y)})"><path d="M-15 -8L-9 -11L14 -10L16 7L5 11L-14 9Z" fill="${PL[p.n][1]}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>${pt(0,5,p.n,INK,12.5)}</g>`;
 let front='';
 for(const i of ord){const g=M.G[i],x=g.x+g.dx,y=TY+g.dy,one=g.o.t.length===1;let s=rc(x-TW/2,y-48,TW,96,one?'#eef8e2':'#e6dcc6',one?GR:INK,3.2,12);
  if(!(M.op&&M.op.g===g))s+=M.P.filter(p=>p.g===g&&!p.fr).map(pc).join('');s+=tx(x,y+72,one?g.o.t[0]+' だけ':'まざっている',one?GR:'#55697a',15);if(i===M.held)front=s;else o+=s}
 if(M.op)o+=M.P.filter(p=>p.g===M.op.g&&p.st>0).map(pc).join('');
 o+=M.P.filter(p=>p.fr===1).map(pc).join('');
 o+=`<rect x="${TX[0]+3}" y="${SF}" width="${TX[1]-TX[0]-6}" height="${BT-SF}" fill="${lq[2]}" opacity=".22"/><path d="M${TX[0]} ${TT}V${BT-10}Q${TX[0]} ${BT+3} ${TX[0]+13} ${BT+3}H${TX[1]-13}Q${TX[1]} ${BT+3} ${TX[1]} ${BT-10}V${TT}" fill="none" stroke="#7d93a0" stroke-width="5" stroke-linecap="round"/>`+(M.op?M.P.filter(p=>p.g===M.op.g&&!p.st).map(pc).join(''):'')+M.P.filter(p=>p.fr===2&&!(M.op&&p.g===M.op.g)).map(pc).join('')+front;
 if(done&&!M.op)o+=tx(310,278,M.n===3?'3回で成功！':M.n+'回で成功！',GR,22);
 $('gjm1').firstChild.innerHTML=o;for(let i=0;i<4;i++){const g=M.G[i];if(g&&!M.op)at('gjmh'+i,g.x+g.dx,TY+g.dy);else at('gjmh'+i,-200,-200)}
 kb();$('gjmk').querySelectorAll('button').forEach(b=>b.disabled=!!M.op);
 cellsV('gjmc',[['液体に入れた回数',M.n+' 回'],['分けられた種類',M.G.filter(g=>g.o.t.length===1).length+' / 4']]);
 put('gjm2',`<rect width="400" height="236" rx="12" fill="#f3f8fa"/>`+node(M.tree,200,20,384)+(M.tree.kid?'':pt(200,120,'分けると、ここに手順の図ができます','#55697a',14)));
 const nm=(M.last||[]).join('と'),l=M.lk?LQ[M.lk]:null;
 put('gjmsay',M.op?'浮くかな？沈むかな？':done?(M.n===3?'<b>3回で全部分けられました！</b>1回で増える組は1つなので、4つに分けるには3回が最少です。':`<b>全部分けられました！</b>最少は<b>3回</b>です。むだな回をなくせるかな？`)+'<br>この方法は、プラスチックを種類ごとに分けて<b>リサイクル</b>するときにも使われています。':
 M.msg==='ok'?`${l[0]}（${l[1].toFixed(2)}）より密度の<b>小さいものが浮き、大きいものが沈んで</b>、2つに分かれました。次は、まだまざっている組を分けよう。`:M.msg==='one'?'その組は、もう1種類だけに分かれています。<b>まざっている組</b>を入れよう。':M.msg?`${nm}は<b>全部${M.msg==='fl'?'浮いて':'沈んで'}しまい</b>、分けられませんでした。${nm}の密度の<b>間</b>にある液体はどれかな？`:'分けたいプラスチックの密度の<b>間</b>にある液体を使うと、一方は浮き、もう一方は沈みます。<br><small>色は、見やすいように付けたものです。</small>')};
animate($('gjm1'),step);
parts.plasort={get:()=>({k:M.k}),start:d=>{if(d)M.k=d.k;init();step(0)}};
}

/* ---- 8. 新しい素材 ---- */
{
const N=15,SG=30,TR=[[40,56,540,150],[40,252,540,150]],CX=310;
const M={k:'wire',hot:false,T:20,U:[],L:[],drag:-1,bent:false,rec:false,ph:0, V:200,al:0,AL:0,st:0,q:0,wl:0,fill:0,sp:0,pud:0,key:''};
const line=()=>Array.from({length:N},(_,i)=>[CX+(i-(N-1)/2)*SG,TR[0][1]+TR[0][3]/2]);
const kb=btns('gjnk',[['wire','形状記憶合金'],['gel','吸水性高分子']],()=>M.k,k=>{M.k=k;M.key=''});
$('gjnhot').onclick=()=>{M.hot=true;M.wet=true};$('gjncold').onclick=()=>{M.hot=false;M.wet=true};
$('gjn1').innerHTML=`<g></g><rect id="gjnh" x="${TR[0][0]}" y="${TR[0][1]}" width="${TR[0][2]}" height="${TR[0][3]}" fill="transparent" class="grab"/>`;
const pull=(P,k,p)=>{const[bx,by,bw,bh]=TR[0],cl=q=>[clamp(q[0],bx+14,bx+bw-14),clamp(q[1],by+14,by+bh-14)];P[k]=cl(p);const go=(i,s)=>{for(let j=i+s;j>=0&&j<N;j+=s){const a=P[j-s],b=P[j],z=P[j-2*s];let t=Math.atan2(b[1]-a[1],b[0]-a[0]);if(z){const w=Math.atan2(a[1]-z[1],a[0]-z[0]);let e=t-w;e-=2*Math.PI*Math.round(e/(2*Math.PI));t=w+clamp(e,-.62,.62)}   // 急に折れ曲がらないようにする
 P[j]=cl([a[0]+Math.cos(t)*SG,a[1]+Math.sin(t)*SG])}};if(k<N/2){go(k,-1);go(k,1)}else{go(k,1);go(k,-1)}};
dragOn('gjn1','gjnh',p=>{if(M.drag<0)return;const q=M.U[M.drag],d=Math.hypot(p.x-q[0],p.y-q[1]),n=Math.max(1,Math.ceil(d/8)),x0=q[0],y0=q[1];for(let i=1;i<=n;i++)pull(M.U,M.drag,[lerp(x0,p.x,i/n),lerp(y0,p.y,i/n)]);M.L=M.U.map(a=>[...a]);M.bent=true;M.rec=false;M.key=''},
 p=>{let b=-1,bd=70;M.U.forEach((q,i)=>{const d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<bd){bd=d;b=i}});M.drag=b},()=>{M.drag=-1});
inp('gjnw',v=>{M.V=v;if(M.st)refill()});inp('gjna',v=>{M.al=v});
const refill=()=>{M.st=0;M.q=0;M.fill=0;M.wl=0;M.pud=0;M.sp=0;M.al=0;M.AL=0;setv('gjna',0,1);M.key=''};
$('gjngo').onclick=()=>{const s=M.st;refill();if(!s)M.st=1};
const curve=P=>{let d=`M${f1(P[0][0])} ${f1(P[0][1])}`;for(let i=1;i<N-1;i++)d+=`Q${f1(P[i][0])} ${f1(P[i][1])} ${f1((P[i][0]+P[i+1][0])/2)} ${f1((P[i][1]+P[i+1][1])/2)}`;return d+`L${f1(P[N-1][0])} ${f1(P[N-1][1])}`};
const wireS=(P,dy,c,h)=>`<g transform="translate(0 ${dy})"><path d="${curve(P)}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="${curve(P)}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// ビーカー（幅BW・高さBH）をかたむけたときの水の形
const BW=160,BH=210,HV=.52,rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)],area=P=>{let s=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];s+=p[0]*q[1]-q[0]*p[1]});return Math.abs(s)/2};
const box=a=>[[-BW/2,-BH/2],[BW/2,-BH/2],[BW/2,BH/2],[-BW/2,BH/2]].map(p=>rot(p[0],p[1],a));
const below=(P,l)=>{const R=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=p[1]>=l,b=q[1]>=l;if(a)R.push(p);if(a!==b){const t=(l-p[1])/(q[1]-p[1]);R.push([lerp(p[0],q[0],t),l])}});return R};
const level=(P,A)=>{let a=-140,b=140;for(let i=0;i<26;i++){const m=(a+b)/2;if(area(below(P,m))>A)a=m;else b=m}return(a+b)/2};
const VA=v=>v*HV*BW;   // 水1mLあたり、高さ0.52
const step=dt=>{M.ph=(M.ph+dt*.4)%1;let k;
 if(M.k==='wire'){M.T=ease(M.T,M.hot?70:20,dt,2.5);
  if(M.T>50&&M.drag<0&&M.bent){// 角度を0へもどす
   const A=[];for(let i=1;i<N;i++)A.push(Math.atan2(M.U[i][1]-M.U[i-1][1],M.U[i][0]-M.U[i-1][0]));let cx=0,cy=0;for(const p of M.U){cx+=p[0]/N;cy+=p[1]/N}const e=1-Math.exp(-dt*3.2);cx+=(CX-cx)*e;cy+=(TR[0][1]+TR[0][3]/2-cy)*e;let P=[[0,0]],mx=0;A.forEach((a,i)=>{mx=Math.max(mx,Math.abs(a));a*=1-e;P.push([P[i][0]+SG*Math.cos(a),P[i][1]+SG*Math.sin(a)])});let gx=0,gy=0;for(const p of P){gx+=p[0]/N;gy+=p[1]/N}M.U=P.map(p=>[p[0]-gx+cx,p[1]-gy+cy]);M.rec=true;if(mx<.004){M.U=line();M.bent=false}M.key=''}
  k=['w',M.T.toFixed(2),M.T%10===0,M.hot,M.bent,M.rec,M.wet,M.drag,M.T>40&&!calm?M.ph.toFixed(2):0].join()}
 else{M.AL=ease(M.AL,M.st===3?M.al:0,dt,10);
  if(M.st===1){M.fill=Math.min(1,M.fill+dt/1.4);M.wl=M.V*M.fill;if(M.fill>=1)M.st=2}else if(M.st===2){M.q=Math.min(1,M.q+dt/2.2);if(M.q>=1)M.st=3}
  M.sp=0;if(M.st===3&&M.wl>0){const P=box(M.AL*DEG),lip=Math.max(P[0][1],P[1][1]),mx=area(below(P,lip));const ex=M.wl-mx/(HV*BW);if(ex>0){const s=Math.min(ex,ex*dt*7+dt*4);M.wl=Math.max(0,M.wl-s);M.pud+=s;M.sp=clamp(ex/12,.25,1)}}
  k=['g',M.st,M.V,M.fill.toFixed(3),M.fill%1===0,M.q.toFixed(3),M.q%1===0,M.wl.toFixed(2),M.al,M.AL.toFixed(2),M.AL===M.al,M.sp?M.ph:0].join()}
 if(k===M.key)return;M.key=k;
 let o=card();const wire=M.k==='wire';$('gjnA').hidden=!wire;$('gjnB').hidden=wire;$('gjnh').style.display=wire?'':'none';
 if(wire){const h=clamp((M.T-20)/50,0,1),wc=M.wet?`rgb(${Math.round(lerp(196,253,h))},${Math.round(lerp(228,228,h))},${Math.round(lerp(246,214,h))})`:'#fff';
  TR.forEach(([x,y,w,hh],j)=>{o+=rc(x,y,w,hh,wc,INK,3.5,18);if(M.wet)for(let i=0;i<3;i++)o+=`<path d="M${x+40+i*165} ${y+hh-18}q14 -7 28 0t28 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`;
   if(h>.35&&!calm)for(let i=0;i<5;i++){const u=(M.ph+i*.21)%1;o+=`<path d="M${x+215+i*56} ${f1(y+16-u*22)}q-7 -8 0 -16t0 -14" fill="none" stroke="#b9c7cf" stroke-width="4" stroke-linecap="round" opacity="${(Math.sin(u*Math.PI)*h).toFixed(2)}"/>`}});
  o+=ln(CX-SG*(N-1)/2,131,CX+SG*(N-1)/2,131,'#aebbc3',2.5,'stroke-dasharray="4 8"')+ln(CX-SG*(N-1)/2,327,CX+SG*(N-1)/2,327,'#aebbc3',2.5,'stroke-dasharray="4 8"');
  o+=wireS(M.U,0,'#e6eef2')+wireS(M.L,196,'#86939b');
  o+=tx(44,40,'形状記憶合金',INK,18,'start')+tx(44,240,'ふつうの針金（鉄）',INK,18,'start')+tx(576,40,M.wet?Math.round(M.T)+'℃':'',h>.5?RC:BL,18,'end');
  o+=tx(310,428,'点線は、もとの形（まっすぐ）。上を曲げると、下も同じ形に曲がります','#55697a',13);
  put('gjnp','上の針金を指でぐにゃぐにゃに曲げて、お湯をかけてみよう。ふつうの針金とくらべると、どうなるかな？');
  put('gjnsay',(M.hot&&M.rec?'お湯で温めると、形状記憶合金だけが<b>もとの形にもどりました</b>。お湯の中で曲げても、すぐにもどります。':M.bent?(M.hot?'温まってきました…':'どちらも曲がったままです。<b>お湯をかけて</b>みよう。'):'まず、上の針金を曲げてみよう。')+'<br><b>形状記憶合金</b>は、変形しても、ある温度以上にすると<b>もとの形にもどる</b>合金です。お湯の温度を自動で調節する水道のせんなどに使われています。')}
 else{const a=M.AL*DEG,CY=226;o+=`<rect y="392" width="620" height="16" fill="#c9b79a"/>`;
  [[165,'水だけ',0],[450,'水＋吸水性高分子 1g',1]].forEach(([cx,t,g])=>{const P=box(a),up=392-Math.max(...P.map(p=>p[1]))-2-CY,cy=CY+up-(Math.sin(a)*22);
   // 水
   const tr=p=>[p[0]+cx,p[1]+cy];
   if(!g||M.q<1){const w=g?M.V*M.fill*(1-M.q):M.wl;if(w>.3){const l=level(P,VA(w)),R=below(P,l).map(tr);o+=`<path d="${poly(R)}Z" fill="#a9d5ef" stroke="#5a9fc8" stroke-width="2"/>`}}
   if(g){const hh=M.st<2?0:M.V*HV*M.q;if(hh<8)o+=`<path d="M${cx-34} ${cy+BH/2-1}q34 -15 68 0Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    if(hh>1){let d=`M${-BW/2} ${BH/2}V${f1(BH/2-hh)}`;const n=7;for(let i=0;i<n;i++)d+=`q${f1(BW/n/2)} ${f1(-9*M.q)} ${f1(BW/n)} 0`;d+=`V${BH/2}Z`;let s=`<path d="${d}" fill="#cfeaf7" stroke="#6fb0d6" stroke-width="2.5"/>`;for(let y=BH/2-11,r=0;y>BH/2-hh+8;y-=17,r++)for(let i=0;i<9;i++){const xx=-BW/2+10+i*17.3+(r%2?4:0);s+=`<circle cx="${f1(xx)}" cy="${f1(y)}" r="8" fill="#e9f7fd" stroke="#8cc3e0" stroke-width="1.5"/>`}o+=`<g transform="translate(${cx} ${f1(cy)}) rotate(${f1(M.AL)})">${s}</g>`}}
   if(M.st===1)o+=`<rect x="${cx-5}" y="24" width="10" height="${f1(cy+BH/2-24-M.V*M.fill*HV)}" fill="#a9d5ef"/>`;
   // こぼれる水
   if(!g){const lip=tr(P[1]);if(M.sp){const w=4+10*M.sp;o+=`<path d="M${f1(lip[0]-3)} ${f1(lip[1]-2)}Q${f1(lip[0]+16)} ${f1(lip[1]+4)} ${f1(lip[0]+18)} ${f1(lip[1]+36)}V392h${f1(w)}V${f1(lip[1]+30)}Q${f1(lip[0]+16+w)} ${f1(lip[1]-8)} ${f1(lip[0]-3)} ${f1(lip[1]-8)}Z" fill="#a9d5ef"/>`}if(M.pud>1){const w=Math.min(118,14+M.pud*.55),c=Math.min(lip[0]+20,300-w*.3);o+=`<ellipse cx="${f1(c)}" cy="393" rx="${f1(w*.75)}" ry="${f1(3+M.pud*.018)}" fill="#8ec7e6"/>`}}
   o+=`<g transform="translate(${cx} ${f1(cy)}) rotate(${f1(M.AL)})"><path d="M${-BW/2-5} ${-BH/2-4}Q${-BW/2} ${-BH/2} ${-BW/2} ${-BH/2+8}V${BH/2-10}Q${-BW/2} ${BH/2+1} ${-BW/2+11} ${BH/2+1}H${BW/2-11}Q${BW/2} ${BH/2+1} ${BW/2} ${BH/2-10}V${-BH/2+8}Q${BW/2} ${-BH/2} ${BW/2+7} ${-BH/2-5}" fill="none" stroke="#7d93a0" stroke-width="5" stroke-linecap="round"/></g>`+tx(cx,436,t,INK,16)});
  if(M.st===3&&M.al<3&&!M.pud)o+=tx(310,40,'ビーカーをかたむけてみよう',OR,16);
  put('gjnp','水を注いで少し待ってから、ビーカーをかたむけよう。水はこぼれるかな？');
  put('gjnsay',(M.st===0?'右のビーカーの底には、<b>吸水性高分子</b>の白い粉が1gだけ入っています。':M.st<3?'右のビーカーでは、粉が水を吸ってふくらんでいきます…':M.pud>1?`左の水はこぼれましたが、右は<b>こぼれません</b>。わずか1gの粉が、<b>${M.V}g</b>の水を吸いこみました。`:`1gの粉が、<b>${M.V}g</b>の水を全部吸いこみました。かたむけるとどうなるかな？`)+'<br><b>吸水性高分子</b>は、自分の質量の<b>数百倍</b>もの水を吸い、ゼリーのようになってたくわえる物質です。紙おむつや、砂漠を緑にする取り組みなどに使われています。');
  $('gjngo').textContent=M.st?'はじめから':'水を注ぐ';$('gjna').disabled=M.st!==3;$('gjnwo').textContent=M.V+' g';$('gjnao').textContent=Math.round(M.al)+'°'}
 $('gjn1').firstChild.innerHTML=o;kb()};
animate($('gjn1'),step);
parts.newmat={get:()=>({k:M.k,m:M.V}),start:d=>{if(d){M.k=d.k;M.V=d.m}M.hot=false;M.wet=false;M.T=20;M.U=line();M.L=line();M.bent=false;M.rec=false;M.drag=-1;refill();setv('gjnw',M.V,1);step(0)}};
}
}
