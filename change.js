// 理科：化学変化と原子・分子（中2）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#8a9aa3',OR='#e0782a',GL='#7d93a0',WT='#d6eef9',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y,r)=>{const e=$(h);e.setAttribute('cx',f1(x));e.setAttribute('cy',f1(y));if(r!==undefined)e.setAttribute('r',r)};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return(dis=()=>false)=>$(id).querySelectorAll('button').forEach(b=>{press(b,b.dataset.k===String(get()));b.disabled=!!dis(b.dataset.k)})};
const sm=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const flame=(x,y,s=1)=>`<path d="M${f1(x)} ${f1(y)}c${-10*s} ${-12*s} ${-6*s} ${-26*s} 0 ${-38*s}c${6*s} ${12*s} ${10*s} ${26*s} 0 ${38*s}Z" fill="#ffb13d" stroke="${OR}" stroke-width="2"/><path d="M${f1(x)} ${f1(y)}c${-4*s} ${-6*s} ${-3*s} ${-14*s} 0 ${-20*s}c${3*s} ${6*s} ${4*s} ${14*s} 0 ${20*s}Z" fill="#fff0b0"/>`;
// ガスバーナー。青い炎
const burner=(x,y,on,t=0)=>(on?`<path d="M${x} ${y}c-14 -14 -8 -34 0 ${f1(-50+Math.sin(t*17)*2)}c8 16 14 36 0 50Z" fill="#7cc4f2" stroke="#3b8fd0" stroke-width="2"/><path d="M${x} ${y}c-6 -8 -4 -18 0 -26c4 8 6 18 0 26Z" fill="#e6f6ff"/>`:'')+`<rect x="${x-9}" y="${y}" width="18" height="70" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/><rect x="${x-14}" y="${y+34}" width="28" height="12" rx="3" fill="#c3ccd3" stroke="${INK}" stroke-width="2"/><rect x="${x-14}" y="${y+50}" width="28" height="12" rx="3" fill="#c3ccd3" stroke="${INK}" stroke-width="2"/><rect x="${x-34}" y="${y+70}" width="68" height="12" rx="5" fill="#7d8b94" stroke="${INK}" stroke-width="2"/>`;
const block=`<rect x="52" y="346" width="96" height="84" rx="5" fill="#d9c3a3" stroke="${INK}" stroke-width="2"/>`;
const pipe=d=>`<path d="${d}" fill="none" stroke="${GL}" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/>`;
const crack=(x,y)=>`<path d="M${x-18} ${y-16}l10 9l-5 8l13 4l-3 9l14 5" fill="none" stroke="${RC}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
// 上が開いた試験管（中心x、上y、下y、半径）
const tubeV=(x,y0,y1,r)=>`<path d="M${x-r} ${f1(y0)}V${f1(y1-r)}A${r} ${r} 0 0 0 ${x+r} ${f1(y1-r)}V${f1(y0)}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
const liqV=(x,y,y1,r,c)=>`<path d="M${x-r} ${f1(y)}V${f1(y1-r)}A${r} ${r} 0 0 0 ${x+r} ${f1(y1-r)}V${f1(y)}Z" fill="${c}"/>`;
const pill=(x,y,s,c=INK,z=16)=>{const w=[...s].length*z+24;return`<rect x="${f1(x-w/2)}" y="${y-z-4}" width="${w}" height="${z+18}" rx="${(z+18)/2}" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y+1}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`};
const incense=(x,y,f,t)=>ln(x,y,x-70,y-88,'#8a6a45',6)+(f>.05?flame(x,y+6,.5+f*.8+Math.sin(t*20)*.05):'')+`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="#ff6a2b"/>`;

// 気体の粒が、折れ線 P にそって流れる（n：数、t：時計、sp：広がり）
const flow=(P,n,t,c,sp=9)=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L.at(-1);let o='';for(let j=0;j<n;j++){const p=(t*110/T+j/n+hs(j)*.04)%1,d=p*T;let i=1;while(i<P.length-1&&L[i]<d)i++;const q=(d-L[i-1])/(L[i]-L[i-1]||1),w=i<=2?sp*(i===1?q:1)*(hs(j+9)*2-1):0;o+=`<circle cx="${f1(P[i-1][0]+(P[i][0]-P[i-1][0])*q)}" cy="${f1(P[i-1][1]+(P[i][1]-P[i-1][1])*q+w)}" r="${i<=2?4.5:3}" fill="#fff" stroke="${c}" stroke-width="2.2" opacity="${f1(Math.min(1,p*14))}"/>`}return o};
/* 原子の色と記号。単元の中の全ページで同じにする */
const hs=i=>{const v=Math.sin(i*127.1+11.7)*43758.5;return v-Math.floor(v)};  // 粒をばらばらに置くための数
const AT={H:['水素','#ffffff',INK,20],O:['酸素','#e8505f','#fff',29],C:['炭素','#56636c','#fff',28],N:['窒素','#4f83e6','#fff',28],Cl:['塩素','#5db56a','#fff',32],Cu:['銅','#dc9158',INK,30],Ag:['銀','#c8d0d6',INK,31],Fe:['鉄','#b39c8c',INK,30],S:['硫黄','#f4d644',INK,29],Mg:['マグネシウム','#b5d6ab',INK,30],Na:['ナトリウム','#bfa5e6',INK,30],Ba:['バリウム','#8fd0c4',INK,32]};
const atom=(s,x,y,k=1,op=1)=>{const a=AT[s],r=a[3]*k;return`<g opacity="${op}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${a[1]}" stroke="${INK}" stroke-width="2.5"/><text x="${f1(x)}" y="${f1(y+7*k)}" text-anchor="middle" style="fill:${a[2]};font-size:${f1((s.length>1?20:21)*k)}px;font-weight:900">${s}</text></g>`};
// 化学式。図の中用（fs）と、文の中用（fh）
const fs=s=>{let o='',d=0;for(const c of s){const n=c>='0'&&c<='9';o+=n?`<tspan ${d?'':'dy="5"'} style="font-size:70%">${c}</tspan>`:d?`<tspan dy="-5">${c}</tspan>`:c;d=n}return o};
const fh=s=>s.replace(/\d/g,'<sub>$&</sub>');
// 原子の組みかえ：A は [記号, はじめx, y, おわりx, y] の一覧、p は 0〜1
const morph=(A,p)=>A.map(([s,x0,y0,x1,y1],i)=>{const q=sm(.1,.9,p),b=Math.sin(q*Math.PI)*(i%2?-14:14);return atom(s,x0+(x1-x0)*q,y0+(y1-y0)*q+b)}).join('');

/* ---- 1. 炭酸水素ナトリウムの熱分解 ---- */
{
const M={up:0,fire:false,heat:0,ly:0,lt:null,v:'app',bad:'',b:0,t:0,an:0,px:90,py:120,pa:false,wet:0,dx:310,dy:70,da:0,c0:0,c1:0,key:''};
const LQ=284,TIP=318;                       // 石灰水の液面と、ガラス管の先（試験管を動かしていないとき）
const inn=()=>LQ+M.ly<TIP-2,done=()=>M.heat>=1&&!M.fire&&!M.bad;
const home=()=>Object.assign(M,{fire:false,heat:0,ly:0,lt:null,v:'app',bad:'',b:0,px:90,py:120,pa:false,wet:0,dx:310,dy:70,da:0,c0:0,c1:0,key:''});
const sup=btns('kgam',[[0,'少し下げる'],[1,'少し上げる']],()=>M.up,k=>{const ly=M.ly,lt=M.lt;if(M.bad||M.heat>0)home();M.ly=ly;M.lt=lt;M.up=+k;M.key=''}); // 口の向きを変えても、ガラス管はそのまま
const sv=btns('kgav',[['app','装置'],['liq','液体<small>試験管の口</small>'],['sol','固体<small>残った物</small>']],()=>M.v,k=>{M.v=k;M.key='';if(k==='liq'){M.px=90;M.py=120;M.wet=0;M.pa=false}if(k==='sol'){M.dx=310;M.dy=70;M.c0=M.c1=0;M.da=0}});
$('kgago').onclick=()=>{if(M.bad)return;if(M.fire){M.fire=false;if(inn()&&M.heat>.12){M.bad='back';M.b=0}}else M.fire=true;M.key=''};
$('kgapp').onclick=()=>{M.lt=inn()?78:0;M.key=''};
$('kgare').onclick=home;
$('kga1').innerHTML='<g></g>'+hit('kgah',44)+hit('kgap',46)+hit('kgad',46);
dragOn('kga1','kgah',p=>{M.ly=clamp(p.y-M.gy,0,78)},p=>{M.lt=null;M.gy=p.y-M.ly});
let mv=0;
dragOn('kga1','kgap',p=>{mv++;M.px=clamp(p.x,60,560);M.py=clamp(p.y,60,390)},()=>{mv=0;M.pa=false},()=>{if(mv<3)M.pa=true});
dragOn('kga1','kgad',p=>{mv++;M.dx=clamp(p.x,60,560);M.dy=clamp(p.y,60,110)},()=>{mv=0;M.da=0},()=>{if(mv<3)M.da=1});
const app=()=>{
 const a=M.an*Math.PI/180,R=(x,y)=>[100+(x-100)*Math.cos(a)-(y-170)*Math.sin(a),170+(x-100)*Math.sin(a)+(y-170)*Math.cos(a)],h=M.heat,gas=M.fire&&h>.1&&h<1&&!M.bad;
 let o=card()+`<rect x="20" y="430" width="580" height="8" rx="4" fill="#c9b79a"/>`+block;
 o+=`<rect x="258" y="70" width="10" height="352" fill="#b7c2c9"/><rect x="215" y="420" width="96" height="11" rx="4" fill="#8a98a1"/>`;
 o+=burner(100,264,M.fire,M.t);
 // 石灰水の試験管
 const cl=sm(.2,.75,M.cl||0),y=M.ly,suck=M.bad==='back'?sm(0,.7,M.b):0;
 o+=liqV(470,LQ+y+suck*24,343+y,26,mix('#cfe7f3','#e6ebed',cl));
 if(cl>.1)for(let i=0;i<16;i++)o+=`<circle cx="${450+(i*37)%40}" cy="${f1(294+y+suck*20+(i*23)%(42-suck*18))}" r="2.6" fill="#a9b5bc" opacity="${f1(cl)}"/>`;
 const mp=R(326,170),HY=172,pd=`M${f1(mp[0])} ${f1(mp[1])}C${f1(mp[0]+18)} ${f1(mp[1]+18*Math.tan(a))} 356 ${HY} 378 ${HY}H470V${TIP}`; // 栓の先は曲がる管。右の部分は動かない
 o+=pipe(pd);
 if(suck>0)o+=`<path d="M470 ${TIP}V${HY}H378L${f1(mp[0])} ${f1(mp[1])}" pathLength="100" stroke-dasharray="${f1(suck*100)} 200" fill="none" stroke="#8fcbe8" stroke-width="5"/>`;
 if(gas&&inn())for(let i=0;i<4;i++){const p=(M.t*1.4+i*.25)%1;o+=`<circle cx="${470+(i%2?9:-9)}" cy="${f1(TIP-p*(TIP-LQ-y))}" r="5" fill="#fff" stroke="${GY}" stroke-width="2"/>`}
 if(gas&&!inn())for(let i=0;i<3;i++){const p=(M.t*.9+i/3)%1;o+=`<circle cx="${f1(470+Math.sin(p*6+i)*8)}" cy="${f1(TIP+4+p*20)}" r="4" fill="#fff" stroke="${GY}" stroke-width="2" opacity="${f1(1-p)}"/>`}
 o+=tubeV(470,240+y,345+y,27)+`<path d="M432 ${f1(256+y)}l8 -9M432 ${f1(256+y)}l-8 -9M432 ${f1(236+y)}v20" stroke="${OR}" stroke-width="3.5" fill="none" stroke-linecap="round" ${M.ly>40?`transform="rotate(180 432 ${f1(246+y)})"`:''}/>`;
 o+=tx(506,306+y,'石灰水',BL,16,'start')+(cl>.6?tx(506,330+y,'白くにごった',RC,15,'start'):'');
 // 加熱する試験管
 o+=`<g transform="rotate(${f1(M.an)} 100 170)"><path d="M300 143H85A27 27 0 0 0 85 197H300Z" fill="#fff" opacity=".85"/><path d="M64 190Q98 156 150 197H85Q74 197 64 190Z" fill="#dfe8ee" stroke="#7f909b" stroke-width="2.5"/>`;
 const n=Math.floor(sm(.15,.9,h)*9),run=M.up?sm(.3,.5,h):0;
 for(let i=0;i<n;i++){const x0=292-i*9,x=x0-run*(x0-(100+i*7));o+=`<ellipse cx="${f1(x)}" cy="191" rx="5.5" ry="4.5" fill="#6bb9e6" stroke="#2f86bd" stroke-width="1.2"/>`}
 if(suck>.9||M.b>.7)o+=`<path d="M300 186H70Q80 197 85 197H300Z" fill="#8fcbe8" opacity=".9"/>`;
 o+=`<path d="M304 143H85A27 27 0 0 0 85 197H304" fill="none" stroke="${INK}" stroke-width="3.5"/><rect x="300" y="139" width="26" height="62" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2.5"/><rect x="250" y="135" width="24" height="70" rx="5" fill="none" stroke="#8a98a1" stroke-width="6"/>`;
 if(M.bad&&(M.bad==='up'||M.b>=.8))o+=crack(92,182);
 o+='</g>';
 if(gas)o+=[0,1,2].map(i=>flow([R(82+i*22,186-(i===1?10:0)),R(94+i*20,163),R(294,163),R(328,170),[378,HY],[470,HY],[470,TIP]],9,M.t+i*1.7,'#5f7885')).join('')+tx(...R(190,133),'気体','#5f7885',15);
 o+=tx(130,112,h<1?'炭酸水素ナトリウム':'白い固体が残った',INK,16);
 if(n>3&&!M.bad&&!M.up){const q=R(272,197);o+=tx(q[0]+12,q[1]+34,'液体がついた',BL,15,'start')}
 if(M.bad)o+=`<rect x="40" y="20" width="540" height="52" rx="14" fill="#fde8eb" stroke="${RC}" stroke-width="2.5"/>`+`<text x="310" y="53" text-anchor="middle" style="fill:${RC};font-size:19px;font-weight:900">${M.bad==='up'?'液体が熱い所へ流れて、試験管が割れた！':M.b<.8?'石灰水が逆流している！':'石灰水が逆流して、試験管が割れた！'}</text>`;
 else if(M.fire||h>0){o+=`<rect x="330" y="28" width="250" height="16" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="332" y="30" width="${f1(246*h)}" height="12" rx="6" fill="${OR}"/>`+tx(455,66,h<1?'反応の進み':'気体が出なくなった',INK,14)}
 return o};
const liq=()=>{const w=M.wet;let o=card();
 o+=`<path d="M620 170H330V380H620Z" fill="#fff"/><path d="M620 170H330M620 380H330" stroke="${INK}" stroke-width="5" fill="none"/>`+tx(480,140,'試験管の口（拡大）',INK,17);
 [[372,362,18],[418,364,14],[462,358,20],[512,364,14],[560,361,17]].forEach(([x,y,r])=>o+=`<ellipse cx="${x}" cy="${y}" rx="${r*1.25}" ry="${r}" fill="#6bb9e6" stroke="#2f86bd" stroke-width="2"/><ellipse cx="${x-r*.4}" cy="${y-r*.4}" rx="${r*.25}" ry="${r*.18}" fill="#fff"/>`);
 o+=`<g transform="translate(${f1(M.px)} ${f1(M.py)}) rotate(-18)"><rect x="-15" y="-52" width="30" height="104" rx="3" fill="#4e8fd9" stroke="${INK}" stroke-width="2.5"/><rect x="-13" y="${f1(50-74*w)}" width="26" height="${f1(74*w)}" fill="#f08aa6"/></g>`;
 o+=tx(120,206,'塩化コバルト紙',INK,16)+(w>.9?pill(180,300,'青色 → 赤色',RC,19):tx(150,300,'紙を水滴につけてみよう',OR,17));return o};
const sol=()=>{let o=card();[[190,M.c0,'炭酸水素ナトリウム','加熱する前','#f7cfdd'],[430,M.c1,'炭酸ナトリウム','加熱したあとの固体','#df2a62']].forEach(([x,c,n,m,k],i)=>{
 o+=liqV(x,190,378,38,mix('#d9edf7',k,sm(0,1,c)));if(!i)o+=`<path d="M${x-30} 362Q${x} 336 ${x+30} 362A38 38 0 0 1 ${x-30} 362Z" fill="#fff" stroke="#7f909b" stroke-width="2.5"/>`;
 o+=tubeV(x,150,380,39)+tx(x,408,n,INK,17)+tx(x,430,m,GY,14);
 o+=tx(x+(i?52:-52),340,i?'よくとける':'少しだけとける',BL,15,i?'start':'end')+(c>=1?tx(x+(i?52:-52),236,i?'濃い赤色':'うすい赤色',RC,18,i?'start':'end'):'')});
 const x=M.dx,y=M.dy;o+=`<path d="M${f1(x-9)} ${f1(y-14)}h18v34l-5 22h-8l-5 -22Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="${f1(x-11)}" y="${f1(y-46)}" width="22" height="34" rx="9" fill="#e58a9b" stroke="${INK}" stroke-width="2.5"/>`;
 if(M.drop)o+=`<circle cx="${f1(x)}" cy="${f1(y+50+(M.t*3%1)*50)}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
 if(M.c0<1&&M.c1<1&&!M.drop)o+=tx(x,y+68,'試験管の上へ動かそう',OR,15);
 return o+tx(x>380?x-20:x+20,y-24,'フェノールフタレイン溶液',INK,14,x>380?'end':'start')};
const step=dt=>{M.t+=dt;
 const an0=M.up?-7:7;M.an=calm?an0:ease(M.an,an0,dt,7);
 if(M.lt!==null){M.ly=ease(M.ly,M.lt,dt,7);if(Math.abs(M.ly-M.lt)<.3){M.ly=M.lt;M.lt=null}}
 if(M.fire&&!M.bad&&M.heat<1){M.heat=Math.min(1,M.heat+dt/9);if(inn()&&M.heat>.1)M.cl=Math.min(1,(M.cl||0)+dt/8)}
 if(M.heat===0)M.cl=0;
 if(M.up&&M.heat>.55&&!M.bad){M.bad='up';M.fire=false}
 if(M.bad==='back')M.b=Math.min(1,M.b+dt/2.4);
 if(M.v==='liq'){if(M.pa){M.px=ease(M.px,366,dt,5);M.py=ease(M.py,306,dt,5)}const sx=M.px+16,sy=M.py+49;if(sx>345&&sy>338)M.wet=Math.min(1,M.wet+dt/1.2)}
 M.drop=false;
 if(M.v==='sol'){if(M.da){const to=M.da===1?190:430;M.dx=ease(M.dx,to,dt,6);M.dy=ease(M.dy,80,dt,6)}
  if(Math.abs(M.dx-190)<26&&M.c0<1){M.drop=true;M.c0=Math.min(1,M.c0+dt/1.4)}if(Math.abs(M.dx-430)<26&&M.c1<1){M.drop=true;M.c1=Math.min(1,M.c1+dt/1.4)}
  if(M.da===1&&M.c0>=1)M.da=2;if(M.da===2&&M.c1>=1)M.da=0}
 const mov=M.fire||M.drop||M.bad==='back'&&M.b<1;
 const k=[M.up,M.fire,M.heat,f1(M.ly),M.v,M.bad,f1(M.px),f1(M.py),M.wet,f1(M.dx),f1(M.dy),M.c0,M.c1,M.an.toFixed(2),M.an%1===0,mov?M.t:0].join();if(k===M.key)return;M.key=k;
 $('kga1').firstChild.innerHTML=M.v==='app'?app():M.v==='liq'?liq():sol();
 at('kgah',470,296+M.ly,M.v==='app'?46:0);at('kgap',M.px,M.py,M.v==='liq'?50:0);at('kgad',M.dx,M.dy,M.v==='sol'?46:0);
 const d=done();sup(()=>M.fire);sv(v=>v!=='app'&&!d);
 $('kgago').textContent=M.fire?'火を消す':'火をつける';$('kgago').disabled=!!M.bad||d||M.v!=='app';
 $('kgapp').textContent=inn()?'ガラス管を抜く':'ガラス管を入れる';$('kgapp').disabled=!!M.bad||M.v!=='app';
 put('kgaeq',d?'炭酸水素ナトリウム<br>→ 炭酸ナトリウム ＋ 二酸化炭素 ＋ 水':'炭酸水素ナトリウム → ？ ＋ ？ ＋ ？');
 put('kgasay',M.bad==='up'?'加熱でできた<b>水</b>が、熱くなった底のほうへ流れました。急に冷やされた試験管は割れてしまいます。だから、試験管の<b>口は少し下げて</b>加熱します。「はじめから」を押してやり直そう。':
  M.bad==='back'?'ガラス管を入れたまま火を消すと、試験管の中の気体が冷えて縮み、<b>石灰水を吸いこみます</b>。だから、火を消す前に<b>先にガラス管を抜きます</b>。「はじめから」を押してやり直そう。':
  M.v==='liq'?(M.wet>=1?'青色の<b>塩化コバルト紙が赤色（桃色）に変わった</b>ので、この液体は<b>水</b>です。':'青い塩化コバルト紙は、<b>水</b>にふれると赤色に変わります。指で動かして、水滴につけよう。'):
  M.v==='sol'?(M.c0>=1&&M.c1>=1?'加熱したあとの固体は、<b>水によくとけ</b>、フェノールフタレイン溶液が<b>濃い赤色</b>になりました。<b>強いアルカリ性</b>です。もとの物質とは別の、<b>炭酸ナトリウム</b>に変わっています。':'同じ量の固体を、同じ量の水に入れてあります。フェノールフタレイン溶液は、アルカリ性が強いほど濃い赤色になります。2本の色をくらべよう。'):
  d?'安全に終わりました。石灰水が白くにごったので、出てきた気体は<b>二酸化炭素</b>です。次は「<b>液体</b>」と「<b>固体</b>」を調べよう。加熱して1つの物質が2つ以上の物質に分かれる変化を、<b>熱分解</b>といいます。':
  M.heat>=1?(inn()?'気体が出なくなりました。火を消したいけれど、<b>その前にすること</b>は何かな？':'ガラス管が石灰水から出ています。これで<b>火を消しても安全</b>です。'):
  M.fire?(M.heat<.1?'加熱しています。':inn()?'気体が出て、石灰水が<b>白くにごって</b>きました。試験管の口のほうにも注目しよう。':'ガラス管が石灰水に入っていないので、出てきた気体を調べられません。'):
  M.heat>0?'まだ反応の途中です。もう一度火をつけよう。':'試験管の口の向きを選んで、「火をつける」を押そう。どちらの向きが正しいか、予想してから試そう。');
};
animate($('kga1'),step);
parts.bakesoda={get:()=>({up:M.up}),start:d=>{if(d)M.up=d.up;home();M.cl=0;M.an=M.up?-7:7;step(0)}};
}

/* ---- 2. 酸化銀の熱分解 ---- */
{
const M={h:0,on:false,v:'app',s:'rub',p:0,sp:0,sx:120,sy:150,sa:false,fl:0,t:0,rp:0,key:''};
const home=()=>Object.assign(M,{h:0,on:false,v:'app',s:'rub',p:0,sx:120,sy:150,sa:false,fl:0,rp:0,key:''});
const sv=btns('kgbv',[['app','装置'],['gas','気体を調べる'],['sol','固体を調べる'],['atom','原子で見る']],()=>M.v,k=>{M.v=k;M.p=0;M.sx=120;M.sy=150;M.sa=false;M.fl=0;M.key=''});
const st=btns('kgbt',[['rub','みがく'],['hit','たたく'],['cur','電流']],()=>M.s,k=>{M.s=k;M.p=0;M.key=''});
$('kgbgo').onclick=()=>{M.v='app';M.on=true;M.key=''};$('kgbre').onclick=()=>{home();setv('kgbp',0,1)};
inp('kgbp',v=>{M.rp=v});
$('kgb1').innerHTML='<g></g>'+hit('kgbh',46);let mv=0;
dragOn('kgb1','kgbh',p=>{mv++;M.sx=clamp(p.x,90,560);M.sy=clamp(p.y,100,300);if(M.sy>170&&Math.abs(M.sx-400)>34)M.sy=170;if(M.sy>172)M.sx=clamp(M.sx,382,418)},()=>{mv=0;M.sa=false},()=>{if(mv<3)M.sa=true});
const app=()=>{const h=M.h,c=mix('#33302f','#dfe5e9',sm(.15,.95,h)),gas=M.on&&h>.12&&h<1,g=sm(.1,1,h)*118;let o=card()+`<rect x="20" y="430" width="580" height="8" rx="4" fill="#c9b79a"/><rect x="248" y="70" width="10" height="352" fill="#b7c2c9"/><rect x="205" y="420" width="96" height="11" rx="4" fill="#8a98a1"/>`+block+burner(100,264,M.on,M.t);
 o+=`<rect x="350" y="300" width="230" height="122" fill="${WT}"/>`+`<path d="M452 390V206A26 26 0 0 1 504 206V390Z" fill="${WT}"/>`+(g>1?`<path d="M452 ${f1(180+g)}V206A26 26 0 0 1 504 206V${f1(180+g)}Z" fill="#fff"/>`:'');
 const y=178;o+=pipe(`M322 ${y+20}H384V404H478V384`);
 if(gas)for(let i=0;i<4;i++){const p=(M.t*1.2+i*.25)%1;o+=`<circle cx="${478+(i%2?7:-7)}" cy="${f1(378-p*(198-g))}" r="5" fill="#fff" stroke="${OR}" stroke-width="2"/>`}
 for(let i=0;i<Math.floor(g/9);i++)o+=`<circle cx="${f1(463+hs(i)*30+Math.sin(M.t*1.3+i)*2)}" cy="${f1(190+hs(i+50)*Math.max(4,g-18))}" r="3.6" fill="${OR}"/>`;
 o+=`<path d="M452 390V206A26 26 0 0 1 504 206V390" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M350 262V422H580V262" fill="none" stroke="${GL}" stroke-width="5"/>`+ln(350,300,580,300,'#5a8fb0',2);
 o+=`<g transform="rotate(7 100 170)"><path d="M300 143H85A27 27 0 0 0 85 197H300Z" fill="#fff" opacity=".85"/><path d="M64 190Q98 156 150 197H85Q74 197 64 190Z" fill="${c}" stroke="#6b767d" stroke-width="2"/><path d="M304 143H85A27 27 0 0 0 85 197H304" fill="none" stroke="${INK}" stroke-width="3.5"/><rect x="300" y="139" width="26" height="62" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2.5"/><rect x="240" y="135" width="24" height="70" rx="5" fill="none" stroke="#8a98a1" stroke-width="6"/></g>`;
 if(gas){const a=7*Math.PI/180,R=(x,y)=>[100+(x-100)*Math.cos(a)-(y-170)*Math.sin(a),170+(x-100)*Math.sin(a)+(y-170)*Math.cos(a)];o+=[0,1,2].map(i=>flow([R(82+i*22,186-(i===1?10:0)),R(94+i*20,163),R(294,163),R(328,170),[384,198],[384,404],[478,404],[478,384]],10,M.t+i*1.7,OR)).join('')+tx(...R(190,133),'気体',OR,15)}
 return o+tx(120,112,h<.3?'黒い酸化銀':h<1?'色が変わってきた':'白い固体が残った',INK,17)+(g>20?tx(514,220,'気体',OR,16,'start'):'')};
const gasv=()=>{const f=M.fl;let o=card()+`<path d="M360 400V190H440V400Z" fill="#fff"/>`;for(let i=0;i<26;i++)o+=`<circle cx="${f1(372+hs(i)*56+Math.sin(M.t*1.2+i)*2)}" cy="${f1(196+hs(i+50)*180+Math.cos(M.t+i*2)*2)}" r="4" fill="${OR}" opacity=".75"/>`;
 return o+tubeV(400,180,410,41)+incense(M.sx,M.sy,f,M.t)+tx(490,300,'集めた気体',OR,17,'start')+(f>.8?pill(180,340,'炎を上げて燃えた！',RC,18):tx(M.sx+16,M.sy-34,'線香を中へ入れよう',OR,16,'start'))};
const solv=()=>{const p=M.p;let o=card()+ln(310,30,310,420,'#c8d6de',2);[[155,0,'加熱する前（酸化銀）'],[465,1,'加熱したあとの固体']].forEach(([x,a,n])=>{o+=tx(x,46,n,INK,17);const c=a?'#dfe5e9':'#33302f';
 if(M.s==='rub'){const s=a?sm(.2,1,p):0,u=x+Math.sin(p*22)*40*(p<1?1:0);o+=`<ellipse cx="${x}" cy="260" rx="82" ry="34" fill="${a?mix('#dfe5e9','#f4f9fc',s):c}" stroke="#6b767d" stroke-width="2.5"/>`;if(s>.1)for(const[dx,dy,r]of[[-36,-10,15],[26,4,20],[2,-18,11]])o+=`<path d="M${x+dx} ${260+dy-r*s}l${r*.22} ${r*.78*s}l${r*.78*s} ${r*.22}l${-r*.78*s} ${r*.22}l${-r*.22} ${r*.78*s}l${-r*.22} ${-r*.78*s}l${-r*.78*s} ${-r*.22}l${r*.78*s} ${-r*.22}Z" fill="#ffd21f" stroke="${OR}" stroke-width="1"/>`;
  o+=`<path d="M${f1(u)} ${p<1?236:200}q-10 -14 0 -26l34 -84" fill="none" stroke="#9aa7b0" stroke-width="13" stroke-linecap="round"/>`+tx(x,350,p<1?'こすっている…':a?'ピカピカ光る':'光らない',p<1?GY:a?GR:RC,20)}
 if(M.s==='hit'){const n=Math.min(3,Math.floor(p*3.01)),ph=p*3%1,hy=p<1?-Math.abs(Math.cos(ph*Math.PI))*70:-80,w=a?44+n*18:44,h=a?34-n*8:34;o+=`<rect x="${x-105}" y="290" width="210" height="24" rx="5" fill="#8a98a1"/>`;
  if(a||n===0)o+=`<ellipse cx="${x}" cy="${290-h/2}" rx="${w}" ry="${h/2}" fill="${c}" stroke="#6b767d" stroke-width="2.5"/>`;else for(let i=0;i<14;i++)o+=`<circle cx="${x-80+(i*47)%160}" cy="${284-(i%3)*4}" r="${4+i%3*2}" fill="${c}"/>`;
  o+=`<g transform="translate(${x} ${f1(290-h-26+hy*.9)})"><rect x="-22" y="-26" width="44" height="50" rx="6" fill="#6d7a83" stroke="${INK}" stroke-width="2.5"/><rect x="22" y="-9" width="84" height="14" rx="5" fill="#c9a37a" stroke="${INK}" stroke-width="2"/></g>`+tx(x,360,p<1?'たたいている…':a?'うすく広がる':'くだけて粉になる',p<1?GY:a?GR:RC,20)}
 if(M.s==='cur'){const L=a?sm(.4,.7,p):0;o+=`<path d="M${x-90} 250V130H${x-20}M${x+20} 130H${x+90}V250" fill="none" stroke="${INK}" stroke-width="3.5"/>`+(L>0?`<circle cx="${x}" cy="118" r="${f1(46*L)}" fill="#ffd21f" opacity=".35"/>`:'')+`<circle cx="${x}" cy="118" r="22" fill="${L>.3?'#ffe45c':'#fff'}" stroke="${INK}" stroke-width="3"/><path d="M${x-9} 126l5 -16l4 12l4 -12l5 16" fill="none" stroke="${INK}" stroke-width="2"/><rect x="${x-12}" y="138" width="24" height="10" rx="2" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`;
  o+=`<rect x="${x-108}" y="196" width="36" height="58" rx="5" fill="#dfe8b8" stroke="${INK}" stroke-width="2.5"/>`+tx(x-90,231,'電池',INK,13)+`<ellipse cx="${x}" cy="300" rx="62" ry="22" fill="${c}" stroke="#6b767d" stroke-width="2.5"/><path d="M${x-90} 250L${x-40} 292M${x+90} 250L${x+40} 292" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`+tx(x,360,p<.6?'つないでいる…':a?'電流が流れる':'電流は流れない',p<.6?GY:a?GR:RC,20)}});return o};
const A=[['Ag',118,130,120,175],['O',176,130,440,215],['Ag',234,130,182,175],['Ag',118,290,120,237],['O',176,290,496,215],['Ag',234,290,182,237]];
const atomv=()=>{const p=M.rp/100;let o=card()+morph(A,p);if(p<.06)o+=tx(176,190,'酸化銀 '+fs('Ag2O'),INK,17)+tx(176,350,'酸化銀 '+fs('Ag2O'),INK,17);if(p>.92)o+=tx(151,302,'銀 Ag が4個',INK,18)+tx(468,274,'酸素分子が1個 '+fs('O2'),OR,18);return o+tx(310,410,p<.06?'バーを右へ動かそう':p>.92?'原子の種類と数は、変わっていない':'原子の組み合わせが変わる',OR,17)};
const step=dt=>{M.t+=dt;if(M.on){M.h=Math.min(1,M.h+dt/7);if(M.h>=1)M.on=false}
 if(M.v==='sol'&&M.p<1)M.p=Math.min(1,M.p+dt/2.2);
 if(M.v==='gas'){if(M.sa){if(M.sy<=172||Math.abs(M.sx-400)<34){M.sx=ease(M.sx,400,dt,5)}if(Math.abs(M.sx-400)<12)M.sy=ease(M.sy,270,dt,5);else M.sy=ease(M.sy,150,dt,5)}M.fl=ease(M.fl,M.sy>215?1:0,dt,5)}
 const k=[M.h,M.on,M.v,M.s,M.p,f1(M.sx),f1(M.sy),M.fl.toFixed(2),M.fl%1===0,M.rp,(M.on||M.v==='gas')&&!calm?M.t:0].join();if(k===M.key)return;M.key=k;
 $('kgb1').firstChild.innerHTML=M.v==='app'?app():M.v==='gas'?gasv():M.v==='sol'?solv():atomv();
 at('kgbh',M.sx-14,M.sy-18,M.v==='gas'?50:0);const d=M.h>=1;sv(v=>(v==='gas'||v==='sol')&&!d);st();
 $('kgbgo').disabled=M.on||d;$('kgbtw').hidden=M.v!=='sol';$('kgbpw').hidden=M.v!=='atom';$('kgbpo').textContent=M.rp+'%';
 put('kgbeq',M.v==='atom'?fh('2Ag')+'<sub>2</sub>O → 4Ag ＋ O<sub>2</sub>':d?'酸化銀 → 銀 ＋ 酸素':'酸化銀 → ？ ＋ ？');
 put('kgbsay',M.v==='app'?(d?'黒色の酸化銀が<b>白っぽい固体</b>になり、気体が集まりました。「気体を調べる」「固体を調べる」で、正体を確かめよう。（実際の実験では、ガラス管を水から抜いたあとで火を消します。）':M.on?'黒色から、だんだん<b>白っぽく</b>なっていきます。同時に、気体が出ています。':'「加熱する」を押そう。'):
 M.v==='gas'?(M.fl>.8?'火のついた線香が<b>炎を上げて燃えた</b>ので、この気体は<b>酸素</b>です。':'火のついた線香を、指で試験管の中へ入れよう。酸素なら、どうなるかな？'):
 M.v==='sol'?(M.p<1?'左右のちがいをくらべよう。':'加熱したあとの固体は、<b>みがくと光り、たたくとうすく広がり、電流が流れます</b>。これは<b>金属の性質</b>なので、残った固体は<b>銀</b>です。もとの酸化銀には、この性質がありません。'):
 '酸化銀が分かれると、<b>銀原子</b>と、酸素原子が2個結びついた<b>酸素分子</b>になります。原子は<b>なくなったり、新しくできたりしません</b>。式の書き方は、あとの「化学反応式」で学びます。');
};
animate($('kgb1'),step);
parts.silver={get:()=>({z:0}),start:()=>{home();setv('kgbp',0,1);step(0)}};
}

/* ---- 3. 水の電気分解 ---- */
{
const M={u:6,on:false,g:0,v:'app',test:0,tp:0,rp:0,t:0,key:''},MAX=40;  // g：水素の体積（cm³）
const home=()=>Object.assign(M,{on:false,g:0,v:'app',test:0,tp:0,rp:0,key:''});
const sv=btns('kgdv',[['app','装置'],['atom','原子で見る']],()=>M.v,k=>{M.v=k;M.key=''});
$('kgdgo').onclick=()=>{M.on=!M.on;M.test=0;M.key=''};$('kgdre').onclick=()=>{home();setv('kgdp',0,1)};
$('kgdta').onclick=()=>{M.on=false;M.test=1;M.tp=0};$('kgdtb').onclick=()=>{M.on=false;M.test=2;M.tp=0};
inp('kgdu',v=>{M.u=v});inp('kgdp',v=>{M.rp=v});
const X1=150,X2=390,TP=84,BT=330,PX=5;
const app=()=>{const h=M.g*PX,o2=h/2;let o=card()+'<g transform="translate(40 0)">';
 // 管と水
 const out=`M${X1-26} ${TP}V${BT}Q${X1-26} 366 ${X1+10} 366H${X2-10}Q${X2+26} 366 ${X2+26} ${BT}V${TP}H${X2-26}V318H290V150H250V318H${X1+26}V${TP}Z`;
 o+=`<path d="${out}" fill="${WT}"/><rect x="${X1-26}" y="${TP}" width="52" height="${f1(h)}" fill="#fff"/><rect x="${X2-26}" y="${TP}" width="52" height="${f1(o2)}" fill="#fff"/><rect x="250" y="148" width="40" height="${f1(50-M.g*.9)}" fill="#fff"/>`;
 const dots=(x,H,c)=>{let s='';for(let i=0;i<Math.floor(H/8);i++)s+=`<circle cx="${f1(x-17+hs(i)*34+Math.sin(M.t*1.2+i)*2)}" cy="${f1(TP+8+hs(i+50)*Math.max(2,H-16))}" r="3.6" fill="${c}"/>`;return s};
 o+=dots(X1,h,BL)+dots(X2,o2,OR);
 for(let c=0;c<=MAX;c+=5)o+=ln(X1-26,TP+c*PX,X1-(c%10?17:12),TP+c*PX,GY,2)+ln(X2+26,TP+c*PX,X2+(c%10?17:12),TP+c*PX,GY,2)+(c%10||!c?'':tx(X1-34,TP+c*PX+5,c,GY,13,'end')+tx(X2+34,TP+c*PX+5,c,GY,13,'start'));
 // 電極とあわ
 const el=x=>`<rect x="${x-7}" y="296" width="14" height="82" rx="3" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`;
 if(M.on)for(let i=0;i<12;i++){const p=(M.t*(.5+M.u*.07)+i/12)%1;o+=`<circle cx="${f1(X1+((i*17)%34-17))}" cy="${f1(322-p*(322-TP-h))}" r="4" fill="#fff" stroke="${BL}" stroke-width="2"/>`;if(i%2)o+=`<circle cx="${f1(X2+((i*17)%34-17))}" cy="${f1(322-p*(322-TP-o2))}" r="4" fill="#fff" stroke="${OR}" stroke-width="2"/>`}
 o+=el(X1)+el(X2)+`<path d="M${X1-26} ${TP}V${BT}Q${X1-26} 366 ${X1+10} 366H${X2-10}Q${X2+26} 366 ${X2+26} ${BT}V${TP}H${X2-26}V318H290V130M250 130V318H${X1+26}V${TP}H${X1-26}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
 for(const x of[X1,X2])o+=`<path d="M${x-6} ${TP}V62H${x+6}V${TP}" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="${x-18}" y="68" width="36" height="8" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2"/>`;
 // 電源
 o+=`<path d="M${X1} 378V412H215M${X2} 378V412H325" fill="none" stroke="${INK}" stroke-width="3.5"/><rect x="215" y="390" width="110" height="46" rx="8" fill="${M.on?'#dff0b4':'#fff'}" stroke="${INK}" stroke-width="3"/>`+tx(270,419,M.on?M.u+' V':'電源',INK,17)+tx(203,404,'−',BL,24)+tx(337,404,'＋',RC,20);
 o+=tx(X1-34,346,'陰極',BL,18,'end')+tx(X2+34,346,'陽極',RC,18,'start');
 if(M.test){const x=M.test===1?X1:X2,p=M.tp,ax=x+70-sm(0,.45,p)*64,ay=52;
  if(M.test===1){o+=ln(ax,ay,ax+58,ay-22,'#c9a37a',6)+flame(ax,ay+4,.7);if(p>.45&&p<.8)o+=`<circle cx="${x}" cy="54" r="${f1(sm(.45,.7,p)*50)}" fill="#ffd21f" opacity="${f1(1-sm(.5,.8,p))}"/>`;if(p>.5)o+=pill(270,104,'ポン！と燃えた',RC,17)}
  else{o+=ln(ax,ay,ax+60,ay-24,'#8a6a45',6)+`<circle cx="${f1(ax)}" cy="${ay}" r="5" fill="#ff6a2b"/>`+(p>.45?flame(ax,ay+5,.4+sm(.45,.7,p)*.7+Math.sin(M.t*20)*.04):'');if(p>.5)o+=pill(270,104,'炎を上げて燃えた',RC,17)}}
 return o+'</g>'};
const A=[['O',310,118,440,206],['H',280,146,130,130],['H',340,146,164,130],['O',310,268,492,206],['H',280,296,130,290],['H',340,296,164,290]];
const atomv=()=>{const p=M.rp/100;let o=card()+morph(A,p);if(p<.06)o+=tx(310,188,'水分子 '+fs('H2O'),INK,17)+tx(310,338,'水分子 '+fs('H2O'),INK,17);if(p>.92)o+=tx(147,178,'水素分子 '+fs('H2'),BL,17)+tx(147,338,'水素分子 '+fs('H2'),BL,17)+tx(466,264,'酸素分子 '+fs('O2'),OR,17)+tx(147,60,'陰極側',BL,18)+tx(466,60,'陽極側',RC,18);
 return o+tx(310,410,p<.06?'バーを右へ動かそう':p>.92?'水素分子が2個、酸素分子が1個できた':'原子の組み合わせが変わる',OR,17)};
const step=dt=>{M.t+=dt;if(M.on&&M.v==='app'){M.g=Math.min(MAX,M.g+dt*M.u*.6);if(M.g>=MAX)M.on=false}if(M.test&&M.tp<1)M.tp=Math.min(1,M.tp+dt/2);
 const k=[M.u,M.on,M.g,M.v,M.test,M.tp,M.rp,(M.on||M.test===2)&&!calm?M.t:0].join();if(k===M.key)return;M.key=k;
 $('kgd1').innerHTML=M.v==='app'?app():atomv();sv();const ok=M.g>=16;
 $('kgdgo').textContent=M.on?'電源を切る':'電源を入れる';$('kgdgo').disabled=M.g>=MAX||M.v!=='app';$('kgdaw').hidden=M.v!=='app';$('kgdpw').hidden=M.v!=='atom';$('kgdcell').hidden=M.v!=='app';
 $('kgdta').disabled=$('kgdtb').disabled=!ok;press($('kgdta'),M.test===1);press($('kgdtb'),M.test===2);
 $('kgduo').textContent=M.u+' V';$('kgdpo').textContent=M.rp+'%';
 cellsV('kgdcell',[['陰極の気体',f1(M.g)+' cm³'],['陽極の気体',f1(M.g/2)+' cm³']]);
 put('kgdeq',M.v==='atom'?'2H<sub>2</sub>O → 2H<sub>2</sub> ＋ O<sub>2</sub>':'水 → 水素 ＋ 酸素');
 put('kgdsay',M.v==='atom'?'水分子2個から、<b>水素分子2個</b>と<b>酸素分子1個</b>ができます。気体の体積の比が<b>2：1</b>になるのは、できる分子の数の比が2：1だからです。':
 M.test===1&&M.tp>.5?'マッチの火を近づけると、<b>気体が音を立てて燃えた</b>ので、陰極の気体は<b>水素</b>です。':M.test===2&&M.tp>.5?'火のついた線香が<b>炎を上げて燃えた</b>ので、陽極の気体は<b>酸素</b>です。':
 M.g===0&&!M.on?'電源を入れると、どちらの極に気体が多くたまるかな？ 純粋な水は電流が流れにくいので、<b>水酸化ナトリウムを少しとかして</b>あります。':
 ok?'いつ見ても、体積の比は <b>陰極：陽極＝2：1</b> です。電圧を変えると、たまる速さは変わりますが、比は変わりません。火を近づけて、気体の正体を調べよう。':'電源の<b>−極につないだ陰極</b>と、<b>＋極につないだ陽極</b>から、それぞれ気体が出ています。電流を流して物質を分けることを、<b>電気分解</b>といいます。');
};
animate($('kgd1'),step);
parts.watersplit={get:()=>({u:M.u}),start:d=>{if(d)M.u=d.u;home();setv('kgdu',M.u,1);setv('kgdp',0,1);step(0)}};
}

/* ---- 4. 原子・分子と化学式 ---- */
{
// 分子：[名前, 原子の並び [記号,x,y]]
const ML={H2:['水素',[['H',-18,0],['H',18,0]]],O2:['酸素',[['O',-26,0],['O',26,0]]],N2:['窒素',[['N',-25,0],['N',25,0]]],Cl2:['塩素',[['Cl',-29,0],['Cl',29,0]]],H2O:['水',[['O',0,-8],['H',-30,20],['H',30,20]]],CO2:['二酸化炭素',[['C',0,0],['O',-50,0],['O',50,0]]],NH3:['アンモニア',[['N',0,-8],['H',-36,12],['H',36,12],['H',0,34]]],CH4:['メタン',[['C',0,0],['H',-42,0],['H',42,0],['H',0,-42],['H',0,42]]],HCl:['塩化水素',[['Cl',10,0],['H',-34,0]]]};
const cnt=a=>{const c={};for(const s of a)c[s]=(c[s]||0)+1;return c},KY=Object.keys(ML),MC=Object.fromEntries(KY.map(k=>[k,cnt(ML[k][1].map(v=>v[0]))]));
const sub=(a,b)=>Object.keys(a).every(k=>a[k]<=(b[k]||0));
const parent=syms=>{const c=cnt(syms),L=KY.filter(k=>sub(c,MC[k])).sort((a,b)=>ML[a][1].length-ML[b][1].length);return L[0]};
const full=g=>{const k=parent(g.a.map(v=>v.s));return k&&ML[k][1].length===g.a.length?k:''};
const PAL=['H','O','C','N','Cl'],PX=i=>90+i*110,PY=384,N=18;
const SL={Cu:['銅',['Cu'],'Cu'],Ag:['銀',['Ag'],'Ag'],Fe:['鉄',['Fe'],'Fe'],C:['炭素',['C'],'C'],NaCl:['塩化ナトリウム',['Na','Cl'],'NaCl'],CuO:['酸化銅',['Cu','O'],'CuO'],Ag2O:['酸化銀',['Ag','O','Ag'],'Ag2O'],Mg:['マグネシウム',['Mg'],'Mg']};
const M={v:'mol',G:[],d:null,last:null,done:{},no:0,s:'NaCl',n:1,key:''};

/* 発展：原子の「手」の数（H 1、O 2、N 3、C 4、Cl 1）だけ、ほかの原子とつなげる */
const VL={H:1,O:2,N:3,C:4,Cl:1},NA=22;
// [名前, 示し方, H以外の原子, 手のつなぎ方 [i,j,本数], 説明]。Hは、あまった手の数だけ自動でつく
const AD=[['メタノール','CH3OH','CO',[[0,1,1]],'アルコールランプの燃料。飲むと毒です'],['エタノール','C2H5OH','CCO',[[0,1,1],[1,2,1]],'お酒や消毒液にふくまれるアルコール'],['ジメチルエーテル','CH3OCH3','COC',[[0,1,1],[1,2,1]],'エタノールと原子の数は同じなのに、つながり方がちがう別の物質'],['エタン','C2H6','CC',[[0,1,1]],'天然ガスにふくまれる'],['エチレン','C2H4','CC',[[0,1,2]],'ポリエチレンの原料。2本の手でつながる（二重結合）'],['アセチレン','C2H2','CC',[[0,1,3]],'燃えると高温になり、溶接に使う。3本の手でつながる（三重結合）'],['プロパン','C3H8','CCC',[[0,1,1],[1,2,1]],'ガスボンベの燃料'],['ホルムアルデヒド','HCHO','CO',[[0,1,2]],'水にとかしたものがホルマリン'],['酢酸','CH3COOH','CCOO',[[0,1,1],[1,2,2],[1,3,1]],'食酢のすっぱい成分'],['アセトン','CH3COCH3','CCCO',[[0,1,1],[1,2,1],[1,3,2]],'マニキュアを落とす液の成分'],['過酸化水素','H2O2','OO',[[0,1,1]],'うすい水溶液がオキシドール'],['尿素','CO(NH2)2','CNNO',[[0,1,1],[0,2,1],[0,3,2]],'肝臓でつくられ、尿で出される。肥料にも使う'],['クロロホルム','CHCl3','CClClCl',[[0,1,1],[0,2,1],[0,3,1]],'物をとかす液体。昔は麻酔に使われた'],['ベンゼン','C6H6','CCCCCC',[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1]],'炭素が輪になった分子。多くの薬品やプラスチックの原料']];
const el=t=>t.match(/Cl|[HCON]/g),fillH=(E,B)=>{const S=[...E],L=B.map(b=>[...b]),u=S.map(()=>0);L.forEach(([i,j,n])=>{u[i]+=n;u[j]+=n});E.forEach((e,i)=>{for(let k=u[i];k<VL[e];k++){L.push([i,S.length,1]);S.push('H')}});return[S,L]};
// つながり方の目印（同じ形の分子なら同じ文字になる）
const sig=(S,L)=>{let c=S.slice();for(let r=0;r<6;r++){const q=c.map((v,i)=>v+'('+L.filter(b=>b[0]===i||b[1]===i).map(b=>b[2]+c[b[0]===i?b[1]:b[0]]).sort().join()+')'),u=[...new Set(q)].sort();if(r<5)c=q.map((v,i)=>S[i]+u.indexOf(v));else return S.slice().sort().join('')+'|'+q.map((v,i)=>v).sort().join()}};
const LIB={};for(const v of AD){const[S,L]=fillH(el(v[2]),v[3]);LIB[sig(S,L)]=v}
for(const[n,f,e,b]of[['水素','H2','HH',[[0,1,1]]],['酸素','O2','OO',[[0,1,2]]],['窒素','N2','NN',[[0,1,3]]],['塩素','Cl2','ClCl',[[0,1,1]]],['水','H2O','O',[]],['二酸化炭素','CO2','COO',[[0,1,2],[0,2,2]]],['アンモニア','NH3','N',[]],['メタン','CH4','C',[]],['塩化水素','HCl','ClH',[[0,1,1]]]]){const[S,L]=fillH(el(e),b);LIB[sig(S,L)]=[n,f,e,b,'中学で習う分子です']}
// [名前|示性式|H以外の原子|手のつなぎ方（ijn の3文字ずつ。ベンゼンの輪は、二重結合の位置が2通りある）|説明]。表には出さず、できたときに名前と説明を出す
const MR=`ブタン|CH3CH2CH2CH3|CCCC|011121231|ライターやカセットコンロの燃料
2-メチルプロパン|(CH3)3CH|CCCC|011121131|ブタンと原子の数は同じで、枝分かれした形。冷蔵庫を冷やすのに使う
ペンタン|CH3(CH2)3CH3|CCCCC|011121231341|ガソリンにふくまれる、蒸発しやすい液体
2-メチルブタン|(CH3)2CHCH2CH3|CCCCC|011121231241|ペンタンと原子の数は同じで、枝分かれが1つある
2,2-ジメチルプロパン|C(CH3)4|CCCCC|011121131141|ペンタンと原子の数は同じで、まん中の炭素から4つに枝分かれしている
ヘキサン|CH3(CH2)4CH3|CCCCCC|011121231341451|ガソリンにふくまれる。油をよくとかす
シクロプロパン|C3H6|CCC|011121201|炭素3個が、三角形の輪になった分子
シクロブタン|C4H8|CCCC|011121231301|炭素4個が、輪になった分子
シクロペンタン|C5H10|CCCCC|011121231341401|炭素5個が、輪になった分子
シクロヘキサン|C6H12|CCCCCC|011121231341451501|炭素6個が、輪になった分子。ナイロンの原料を作るのに使う
プロピレン|CH2=CHCH3|CCC|011122|ポリプロピレンの原料
1-ブテン|CH2=CHCH2CH3|CCCC|011121232|ブテンの仲間。二重結合が、はしにある
2-ブテン|CH3CH=CHCH3|CCCC|011122231|ブテンの仲間。二重結合が、まん中にある。本物には、シス形とトランス形の2種類がある
2-メチルプロペン|CH2=C(CH3)2|CCCC|011121132|枝分かれした、ブテンの仲間。ゴムの原料
1,3-ブタジエン|CH2=CHCH=CH2|CCCC|012121232|タイヤなどに使う、合成ゴムの原料
イソプレン|CH2=C(CH3)CH=CH2|CCCCC|011122131342|天然ゴムは、この分子がたくさんつながった形をしている
アレン|CH2=C=CH2|CCC|012122|二重結合が2つ続いている。プロピンと原子の数は同じ
プロピン|CH3C≡CH|CCC|011123|三重結合が1つある
シクロヘキセン|C6H10|CCCCCC|011121231341452501|炭素6個の輪に、二重結合が1つある
ビニルアセチレン|CH2=CHC≡CH|CCCC|012121233|二重結合と三重結合を、1つずつもつ
トルエン|C6H5CH3|CCCCCCC|011121232341452561612/011122231342451562611|塗料をうすめる液の成分
o-キシレン|C6H4(CH3)2|CCCCCCCC|011121232341452561671612/011122231342451562671611|ベンゼンの輪に、炭素の枝が2つ、となりどうしについた形
m-キシレン|C6H4(CH3)2|CCCCCCCC|011121232341452561571712/011122231342451561572711|ベンゼンの輪に、炭素の枝が2つ、1つおきについた形
p-キシレン|C6H4(CH3)2|CCCCCCCC|011121232341451462671712/011122231342451461672711|ベンゼンの輪に、炭素の枝が2つ、向かい合わせについた形。ペットボトルの原料を作るのに使う
エチルベンゼン|C6H5C2H5|CCCCCCCC|011121231342451562671722/011121232341452561672721|スチレンの原料
スチレン|C6H5CH=CH2|CCCCCCCC|012121231342451562671722/012121232341452561672721|発泡スチロールなどに使う、ポリスチレンの原料
ナフタレン|C10H8|CCCCCCCCCC|011122231341452561672781891902832/011122231342451562671782891902831/012121232341452561672781892901831|ベンゼンの輪が、2つくっついた形。防虫剤に使われてきた
フェノール|C6H5OH|OCCCCCC|011121232341452561612/011122231342451562611|プラスチックや薬の原料。昔は消毒に使われた
o-クレゾール|C6H4(OH)CH3|CCCCCCCO|011121232341452561671612/011122231342451562671611|消毒液に使われるクレゾールの1つ。枝が、となりどうしについた形
m-クレゾール|C6H4(OH)CH3|CCCCCCOC|011121232341452561571712/011122231342451561572711|消毒液に使われるクレゾールの1つ。枝が、1つおきについた形
p-クレゾール|C6H4(OH)CH3|CCCCCOCC|011121232341451462671712/011122231342451461672711|消毒液に使われるクレゾールの1つ。枝が、向かい合わせについた形
ベンジルアルコール|C6H5CH2OH|OCCCCCCC|011121231342451562671722/011121232341452561672721|ジャスミンなどの、花の香りにふくまれる
ベンズアルデヒド|C6H5CHO|OCCCCCCC|012121231342451562671722/012121232341452561672721|アーモンドのような香りの成分
安息香酸|C6H5COOH|OCOCCCCCC|012121131341452561672781832/012121131342451562671782831|食品の保存料に使われる
サリチル酸|C6H4(OH)COOH|OCOCCCCCCO|012121131341452561672781891832/012121131342451562671782891831|アスピリンや湿布薬の原料
フタル酸|C6H4(COOH)2|OCOCCCCCCCOO|0121211313414525616727818919a29b1832/0121211313424515626717828919a29b1831|プラスチックをやわらかくする材料の原料
テレフタル酸|C6H4(COOH)2|OCOCCCCCOOCC|0121211313414525616717827916a2ab1b32/0121211313424515626717827916a1ab2b31|ペットボトルの原料
サリチル酸メチル|C6H4(OH)COOCH3|COCOCCCCCCO|0111212322414515626717828919a1942/0111212322414525616727818929a1941|湿布薬の、スーッとするにおいの成分
アセチルサリチル酸（アスピリン）|C6H4(OCOCH3)COOH|CCOOCCCCCCCOO|0111221313414515626717828919a1ab2ac1942/0111221313414525616727818929a1ab2ac1941|熱や痛みをおさえる薬
アニリン|C6H5NH2|NCCCCCC|011121232341452561612/011122231342451562611|染料の原料
アセトアニリド|C6H5NHCOCH3|CCONCCCCCC|011122131341451562671782891942/011122131341452561672781892941|昔、熱を下げる薬に使われた
アセトアミノフェン|C6H4(OH)NHCOCH3|CCONCCCCOCC|0111221313414515626717817929a1a42/0111221313414525616727817919a2a41|熱や痛みをおさえる薬
クロロベンゼン|C6H5Cl|ClCCCCCC|011121232341452561612/011122231342451562611|薬品や染料の原料
p-ジクロロベンゼン|C6H4Cl2|ClCCCCClCC|011121232341451462671712/011122231342451461672711|衣類の防虫剤
バニリン|C8H8O3|COCCCCOCCCO|0111212313424515624717828919a1922/0111212323414515624727818929a1921|バニラの香りの成分
1-プロパノール|CH3CH2CH2OH|CCCO|011121231|インクや塗料をとかす液体
2-プロパノール|CH3CH(OH)CH3|CCCO|011121131|消毒液に使うアルコール。飲むと毒です
1-ブタノール|CH3(CH2)3OH|CCCCO|011121231341|塗料などをとかす液体。ブタノールの仲間は4種類ある
2-ブタノール|CH3CH2CH(OH)CH3|CCCCO|011121231241|ブタノールの仲間。OHが、はしから2番目の炭素についている
2-メチル-1-プロパノール|(CH3)2CHCH2OH|CCCCO|011121131341|枝分かれした、ブタノールの仲間
2-メチル-2-プロパノール|(CH3)3COH|CCCCO|011121131141|枝分かれした、ブタノールの仲間。約25℃より冷やすと固まる
エチレングリコール|HOCH2CH2OH|OCCO|011121231|車の冷却水をこおりにくくする液や、ペットボトルの原料。飲むと毒です
プロピレングリコール|CH3CH(OH)CH2OH|CCOCO|011121131341|食品や化粧品の、うるおいを保つのに使う
グリセリン|CH2(OH)CH(OH)CH2OH|OCCOCO|011121231241451|脂肪をつくる材料の1つ。化粧品や薬に使う
キシリトール|C5H12O5|OCCOCOCOCO|011121231241451461671681891|ガムなどに使う甘味料
エチルメチルエーテル|CH3OC2H5|CCOC|011121231|プロパノールと原子の数は同じで、つながり方がちがう
ジエチルエーテル|C2H5OC2H5|CCOCC|011121231341|とても燃えやすい液体。昔は麻酔に使われた
エチレンオキシド|C2H4O|CCO|011121201|医療器具の殺菌に使う気体。毒がある
アセトアルデヒド|CH3CHO|CCO|011122|お酒を飲んだとき、体の中でエタノールからできる
プロピオンアルデヒド|C2H5CHO|CCCO|011121232|1-プロパノールを酸化させるとできる
エチルメチルケトン|C2H5COCH3|CCCCO|011121231242|接着剤や塗料をとかす液体
アクロレイン|CH2=CHCHO|CCCO|012121232|油を熱しすぎたときの、いやなにおいのもと。毒がある
グリオキサール|(CHO)2|OCCO|012121232|アルデヒドの形（CHO）を2つもつ、いちばん小さい分子
ジヒドロキシアセトン|HOCH2COCH2OH|OCCOCO|012121231141451|日焼けしたような色をつける化粧品に使う
ギ酸|HCOOH|OCO|012121|アリの毒から見つかった酸
プロピオン酸|C2H5COOH|CCCOO|011121232241|チーズにふくまれる。食品の保存料にも使う
酪酸|C3H7COOH|CCCCOO|011121231342351|古くなったバターのにおいのもと
シュウ酸|(COOH)2|OCOCOO|012121131342351|ホウレンソウなどの、あくの成分
マロン酸|CH2(COOH)2|OCOCCOO|012121131341452461|炭素3個の両はしが、酸の部分（COOH）になっている
コハク酸|HOOC(CH2)2COOH|OCOCCCOO|012121131341451562571|貝のうま味の成分
マレイン酸・フマル酸|HOOCCH=CHCOOH|OCOCCCOO|012121131342451562571|シス形がマレイン酸、トランス形がフマル酸。この図では、区別できません
アジピン酸|HOOC(CH2)4COOH|OCOCCCCCOO|012121131341451561671782791|ナイロンの原料
乳酸|CH3CH(OH)COOH|CCOCOO|011121131342351|ヨーグルトのすっぱい成分
ピルビン酸|CH3COCOOH|CCOCOO|011122131342351|細胞の呼吸で、ブドウ糖を分解するとちゅうにできる
リンゴ酸|HOOCCH(OH)CH2COOH|OCOCCOCOO|012121131341451461672681|リンゴやブドウのすっぱい成分
酒石酸|HOOCCH(OH)CH(OH)COOH|OCOCOCOCOO|012121131341351561571782791|ブドウにふくまれる、すっぱい成分
クエン酸|C6H8O7|OCOCCOCCOOCOO|0121211313414514616717827914a1ab2ac1|レモンや梅干しのすっぱい成分
アクリル酸|CH2=CHCOOH|CCCOO|012121232241|紙おむつに使う、水を吸う材料の原料
メタクリル酸メチル|CH2=C(CH3)COOCH3|COCOCCC|011121232241451462|水そうなどに使う、アクリル樹脂の原料
無水酢酸|(CH3CO)2O|CCOOCCO|011122131341451462|酢酸2個から、水1個がとれた形
無水マレイン酸|C4H2O3|OCCCCOO|012121232341452461611|マレイン酸から水1個がとれて、輪になった形
ギ酸メチル|HCOOCH3|COCO|011121232|酢酸と原子の数は同じで、つながり方がちがう
ギ酸エチル|HCOOC2H5|CCOCO|011121231342|ラム酒のような香りがする
酢酸メチル|CH3COOCH3|COCCO|011121231242|接着剤などをとかす液体
酢酸エチル|CH3COOC2H5|CCOCCO|011121231341352|果物のような香りがする。接着剤や塗料をとかす
酢酸ビニル|CH3COOCH=CH2|CCOCCO|012121231341352|木工用ボンドの原料
酪酸エチル|C3H7COOC2H5|CCCCOOCC|011121231342351561671|パイナップルのような香り。食品の香りづけに使う
ビタミンC（アスコルビン酸）|C6H8O6|OCCOCOCOCOCO|0111212312414515616726818918a2ab1a41|果物や野菜にふくまれるビタミン
炭酸|H2CO3|OCOO|012121131|炭酸水の中にある酸。取り出そうとすると、水と二酸化炭素に分かれる
メチルアミン|CH3NH2|CN|011|アンモニアのHが1個、炭素の枝にかわった形
ジメチルアミン|(CH3)2NH|CNC|011121|アンモニアのHが2個、炭素の枝にかわった形
トリメチルアミン|(CH3)3N|CNCC|011121131|古くなった魚のにおいのもと
エチルアミン|C2H5NH2|CCN|011121|アンモニアに似たにおいがする
エチレンジアミン|H2N(CH2)2NH2|NCCN|011121231|両はしに窒素がある。薬品の原料
アセトアミド|CH3CONH2|CCNO|011121132|酢酸とアンモニアから作れる
ホルムアミド|HCONH2|NCO|011122|ギ酸とアンモニアから作れる
ジメチルホルムアミド|HCON(CH3)2|CNCCO|011121131342|いろいろな物をよくとかす液体
アセトニトリル|CH3CN|CCN|011123|物の成分を調べるときに使う液体。毒がある
アクリロニトリル|CH2=CHCN|CCCN|012121233|セーターなどに使う、アクリル繊維の原料
カプロラクタム|C6H11NO|OCCCCCCN|012121231341451561671711|ナイロンの原料。7個の原子が輪になっている
ヒドラジン|N2H4|NN|011|ロケットの燃料に使われる。毒がある
ヒドロキシルアミン|NH2OH|NO|011|こわれやすい物質。ナイロンの原料を作るのに使う
亜硝酸|HNO2|ONO|012121|水溶液の中にある、こわれやすい酸
ピリジン|C5H5N|CCCNCC|011122231342451502/012121232341452501|ベンゼンの輪の炭素1個が、窒素にかわった形
ピロール|C4H5N|CCCNC|011122231341402|5個の原子の輪。血液のヘモグロビンの中にも、この形がある
イミダゾール|C3H4N2|CCNCN|012121231342401|5個の原子の輪に、窒素が2個ある
メラミン|C3H6N6|NCNCNNCNN|011121232341351562671681812/011122231341352561671682811|かたいプラスチックの食器の原料
ウラシル|C4H4N2O2|OCCCNCON|012121232341451562571711|RNAにふくまれる、遺伝の情報を表す部品の1つ
シトシン|C4H5N3O|NCCCNCON|011121232341451562571712|DNAの情報を表す、4つの部品の1つ（記号はC）
チミン|C5H6N2O2|CCCNCONCO|011122231341452461671782711|DNAの情報を表す、4つの部品の1つ（記号はT）
アデニン|C5H5N5|NCNCNCNCNC|011121232341452561672781891912951/011122231342451561672781891911952|DNAの情報を表す、4つの部品の1つ（記号はA）
グアニン|C5H5N5O|NCNCNCNCCON|0111222313414525616717818928a1a11732|DNAの情報を表す、4つの部品の1つ（記号はG）
グリシン|H2NCH2COOH|NCCOO|011121232241|いちばん小さいアミノ酸。タンパク質をつくる部品
アラニン|CH3CH(NH2)COOH|CCNCOO|011121131342351|タンパク質をつくるアミノ酸の1つ。あまい味がする
セリン|HOCH2CH(NH2)COOH|NCCOCOO|011121231141452461|タンパク質をつくるアミノ酸の1つ。絹から見つかった
トレオニン|C4H9NO3|CCOCNCOO|011121131341351562571|タンパク質をつくるアミノ酸の1つ。体の中で作れないので、食べ物からとる
バリン|(CH3)2CHCH(NH2)COOH|CCCCNCOO|011121131341351562571|タンパク質をつくるアミノ酸の1つ。体の中で作れないので、食べ物からとる
ロイシン|(CH3)2CHCH2CH(NH2)COOH|CCCCCNCOO|011121131341451461672681|タンパク質をつくるアミノ酸の1つ。肉や牛乳に多い
イソロイシン|C6H13NO2|CCCCCNCOO|011121231241451461672681|ロイシンと原子の数は同じで、枝分かれの場所がちがうアミノ酸
アスパラギン酸|C4H7NO4|NCCCOOCOO|011121231342351161672681|タンパク質をつくるアミノ酸の1つ。すっぱい味がする
グルタミン酸|C5H9NO4|NCCCCOOCOO|011121231341452461171782791|こんぶのうま味の成分
アスパラギン|C4H8N2O3|NCOCCNCOO|011122131341451461672681|アスパラガスから見つかったアミノ酸
グルタミン|C5H10N2O3|NCOCCCNCOO|011122131341451561571782791|体の中にたくさんあるアミノ酸
プロリン|C5H9NO2|OCOCCCCN|012121131341451561671731|輪の形をもつアミノ酸。皮ふのコラーゲンに多い
GABA（γ-アミノ酪酸）|H2N(CH2)3COOH|NCCCCOO|011121231341452461|脳の中で、興奮をしずめるはたらきをする
クロロメタン|CH3Cl|CCl|011|メタンのHが1個、塩素にかわった形
ジクロロメタン|CH2Cl2|ClCCl|011121|メタンのHが2個、塩素にかわった形。物をよくとかす液体
四塩化炭素|CCl4|ClCClClCl|011121131141|メタンのHが4個とも、塩素にかわった形。昔は消火器に使われた。毒がある
クロロエタン|C2H5Cl|CCCl|011121|エタンのHが1個、塩素にかわった形
1,2-ジクロロエタン|CH2ClCH2Cl|ClCCCl|011121231|塩化ビニルの原料
塩化ビニル|CH2=CHCl|CCCl|012121|水道管などに使う、ポリ塩化ビニルの原料
塩化ビニリデン|CH2=CCl2|CCClCl|012121131|食品用ラップの原料
トリクロロエチレン|CHCl=CCl2|ClCCClCl|011122231241|金属の油よごれを落とす液体。毒があり、地下水の汚染が問題になった
テトラクロロエチレン|CCl2=CCl2|ClCClCClCl|011121132341351|ドライクリーニングに使う液体
次亜塩素酸|HClO|OCl|011|塩素が水にとけるとできる。殺菌のはたらきがある
クロロ酢酸|CH2ClCOOH|OCOCCl|012121131341|酢酸のHが1個、塩素にかわった形。酢酸より強い酸
シアン化水素|HCN|CN|013|とても強い毒がある。青酸ともよばれる
ホスゲン|COCl2|OCClCl|012121131|とても強い毒がある気体。工場で、プラスチックの原料に使う
クロラミン|NH2Cl|NCl|011|塩素系の洗剤にアンモニアが混ざるとできる、毒のある物質。洗剤は、混ぜてはいけません`;
for(const l of MR.split('\n')){const[n,f,e,b,t]=l.split('|');for(const k of b.split('/')){const[S,L]=fillH(el(e),(k.match(/.../g)||[]).map(q=>[parseInt(q[0],36),parseInt(q[1],36),+q[2]]));LIB[sig(S,L)]??=[n,f,e,b,t]}}
const Z={A:[],B:[],d:-1,sel:null,bs:null,done:{},msg:'',ms:0},used=i=>Z.B.reduce((n,b)=>n+(b[0]===i||b[1]===i?b[2]:0),0),left=i=>VL[Z.A[i].s]-used(i);
// 名前のない分子の化学式（C、H、あとはアルファベット順）
const hill=S=>{const c=cnt(S),K=Object.keys(c).sort();return(c.C?['C','H',...K.filter(k=>k!=='C'&&k!=='H')]:K).filter(k=>c[k]).map(k=>k+(c[k]>1?c[k]:'')).join('')};
const comp=i=>{const q=[i],h=new Set(q);while(q.length){const a=q.pop();for(const b of Z.B)for(const[p,r]of[[b[0],b[1]],[b[1],b[0]]])if(p===a&&!h.has(r)){h.add(r);q.push(r)}}return[...h]};
const info=i=>{const I=comp(i),m=new Map(I.map((v,k)=>[v,k])),S=I.map(v=>Z.A[v].s),L=Z.B.filter(b=>m.has(b[0])).map(b=>[m.get(b[0]),m.get(b[1]),b[2]]),full=I.length>1&&I.every(v=>left(v)===0);return{I,S,full,lib:full?LIB[sig(S,L)]:null,fm:full?hill(S):''}};
// 選んでいる線（両はしの原子で覚える）。cap は、その線で手を何本までつなげるか
const zsel=()=>Z.bs?Z.B.find(b=>Z.bs.includes(Z.A[b[0]])&&Z.bs.includes(Z.A[b[1]])):null,pick=b=>{Z.bs=b?[Z.A[b[0]],Z.A[b[1]]]:null},cap=b=>Math.min(3,b[2]+Math.min(left(b[0]),left(b[1])));
const say=t=>{Z.msg=t;Z.ms=3.2;M.key=''};
const zap=i=>{Z.A.splice(i,1);Z.B=Z.B.filter(b=>b[0]!==i&&b[1]!==i).map(b=>[b[0]-(b[0]>i),b[1]-(b[1]>i),b[2]])};
const zadd=(s,x,y,fx,fy)=>{Z.A.push({s,x:fx??x,y:fy??y,vx:0,vy:0,gx:0,gy:-1,hx:x,hy:y});return Z.A.length-1};
const zdemo=n=>{const v=AD[n],[S,L]=fillH(el(v[2]),v[3]),ring=n===13;Z.A=[];Z.B=L.map(b=>[...b]);const P=S.map(()=>null);
 if(ring)S.forEach((s,i)=>{const p=i<6?i:L.find(b=>b[1]===i)[0],t=p*Math.PI/3,r=i<6?72:132;P[i]=[310+r*Math.cos(t),170+r*Math.sin(t)]});
 else{let c=0;S.forEach((s,i)=>{const h=k=>L.filter(b=>(b[0]===k||b[1]===k)&&S[b[0]===k?b[1]:b[0]]!=='H').length;if(s!=='H'&&h(i)>h(c))c=i});P[c]=[310,170];const q=[[c,Math.PI*.92]];
  while(q.length){const[i,back]=q.shift(),nb=L.filter(b=>b[0]===i||b[1]===i).map(b=>b[0]===i?b[1]:b[0]),kid=nb.filter(k=>!P[k]).sort((x,y)=>(S[x]==='H')-(S[y]==='H')),m=i===c?kid.length:kid.length+1,st=S[i]==='O'&&m===2?1.85:2*Math.PI/m;
   kid.forEach((k,j)=>{const t=i===c?back+j*st:back+(j+1)*st*(q.length%2?-1:1),r=S[k]==='H'?52:68;P[k]=[P[i][0]+r*Math.cos(t),P[i][1]+r*Math.sin(t)];q.push([k,t+Math.PI])})}}
 S.forEach((s,i)=>zadd(s,...P[i]));for(let k=0;k<900;k++)relax(.012);const X=Z.A.map(a=>a.x),Y=Z.A.map(a=>a.y),dx=310-(Math.min(...X)+Math.max(...X))/2,dy=178-(Math.min(...Y)+Math.max(...Y))/2;Z.A.forEach(a=>{a.x+=dx;a.y+=dy});Z.d=-1;Z.sel=0;Z.ms=0;pick(Z.B.find(b=>b[2]>1));M.key=''};
const zr=s=>AT[s][3]*.78;
// 結合の長さを保ち、原子どうしが重ならないように動かす。酸素に2つの原子がつくときは、折れ線の形にする
const relax=dt=>{const A=Z.A,F=A.map(()=>[0,0]),ad=(i,x,y)=>{F[i][0]+=x;F[i][1]+=y},bd=new Set(Z.B.map(b=>b[0]*99+b[1]));
 for(const[i,j,n]of Z.B){const a=A[i],b=A[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-(zr(a.s)+zr(b.s)+(n>1?23:18)))*9;ad(i,dx/d*f,dy/d*f);ad(j,-dx/d*f,-dy/d*f)}
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){if(bd.has(i*99+j)||bd.has(j*99+i)||(i===Z.d||j===Z.d)&&left(i)>0&&left(j)>0)continue;const a=A[i],b=A[j],dx=b.x-a.x||.1,dy=b.y-a.y||.1,d=Math.hypot(dx,dy),R=zr(a.s)+zr(b.s)+46;if(d<R){const f=(R-d)*4.2;ad(i,-dx/d*f,-dy/d*f);ad(j,dx/d*f,dy/d*f)}}
 for(let i=0;i<A.length;i++){const nb=Z.B.filter(b=>b[0]===i||b[1]===i).map(b=>b[0]===i?b[1]:b[0]);if(A[i].s==='O'&&nb.length===2){const[p,q]=nb.map(k=>A[k]),mx=(p.x+q.x)/2-A[i].x,my=(p.y+q.y)/2-A[i].y,m=Math.hypot(mx,my);let ux=m>4?mx/m:-(q.y-p.y),uy=m>4?my/m:q.x-p.x;const l=Math.hypot(ux,uy)||1;const f=Math.max(0,34-m)*6;for(const k of nb)ad(k,ux/l*f,uy/l*f);ad(i,-ux/l*f*2,-uy/l*f*2)}
  if(A[i].s!=='O'&&nb.length===2&&Z.B.some(b=>(b[0]===i||b[1]===i)&&b[2]===3)||A[i].s==='C'&&nb.length===2&&left(i)===0){const[p,q]=nb.map(k=>A[k]),x=((p.x+q.x)/2-A[i].x)*9,y=((p.y+q.y)/2-A[i].y)*9;ad(i,x,y);for(const k of nb)ad(k,-x/2,-y/2)}
  if(A[i].y>292)ad(i,0,(292-A[i].y)*9);if(A[i].y<82)ad(i,0,(82-A[i].y)*12);if(A[i].x<34)ad(i,(34-A[i].x)*9,0);if(A[i].x>586)ad(i,(586-A[i].x)*9,0)}
 let mv=0;A.forEach((a,i)=>{if(i===Z.d)return;const x=clamp(F[i][0],-620,620)*dt,y=clamp(F[i][1],-620,620)*dt;if(Math.hypot(x,y)>.02){a.x+=x;a.y+=y;mv+=Math.abs(x)+Math.abs(y)}});return mv};
const near2=i=>{const a=Z.A[i];return Z.A.map((b,j)=>[Math.hypot(b.x-a.x,b.y-a.y)-zr(b.s)-zr(a.s),j]).filter(([d,j])=>j!==i&&d<40&&!Z.B.some(b=>b[0]===i&&b[1]===j||b[1]===i&&b[0]===j)).sort((p,q)=>p[0]-q[0])};
const zdrop=()=>{const i=Z.d;Z.d=-1;M.key='';if(i<0)return;const a=Z.A[i];if(a.y>318){if(!a.mv&&a.nw){a.y=170+((Z.A.length*37)%80)-40;a.x=clamp(a.x,80,540)}else{zap(i);Z.sel=null;return}}
 // 動かさずに放した（タップした）ら、いちばん近い線の本数を変える
 if(!a.nw&&Math.hypot(a.ex,a.ey)<8){const D=Z.B.map((b,k)=>[Math.hypot((Z.A[b[0]].x+Z.A[b[1]].x)/2-a.px,(Z.A[b[0]].y+Z.A[b[1]].y)/2-a.py),k]).sort((p,q)=>p[0]-q[0])[0];if(D&&D[0]<36&&D[0]<Math.hypot(a.x-a.px,a.y-a.py)+5)zbond(D[1]);return}a.nw=0;
 let L=near2(i);if(!L.length)return;
 const ok=L.find(([,j])=>left(j)>0);if(left(i)>0&&ok){Z.B.push([i,ok[1],1]);Z.sel=i;if(cap(Z.B.at(-1))>1)pick(Z.B.at(-1))}else{const j=L[0][1],k=left(i)>0?j:i;say(`${AT[Z.A[k].s][0]}原子の手は${VL[Z.A[k].s]}本。もう全部つながっています`)}};
const zbond=k=>{const b=Z.B[k];if(!b)return;Z.sel=b[0];const w=zsel()===b;pick(b);if(b[2]<cap(b))b[2]++;else if(b[2]>1)b[2]=1;else if(w)say('手があまっていないので、2本でつなげません');M.key=''};
const zinf=()=>{const i=Z.sel;return i!=null&&Z.A[i]?info(i):null};
const C2=a=>`<circle cx="${f1(a.x)}" cy="${f1(a.y)}" r="${f1(zr(a.s)+20)}" fill="#dff0b4"/>`;
const adv=()=>{let o=card()+`<rect x="24" y="330" width="572" height="106" rx="16" fill="#fff" stroke="#c8d6de" stroke-width="2.5"/>`;
 PAL.forEach((s,i)=>o+=atom(s,PX(i),PY-10,.85)+tx(PX(i),PY+40,`手は${VL[s]}本`,INK,14));
 if(!Z.A.length)o+=tx(310,150,'下の箱から、原子を引っぱり出そう',OR,19)+tx(310,182,'近づけて放すと、手がつながります',GY,15)+tx(310,206,'つないだあと、線をタップすると2本・3本になります',GY,15);
 const f=zinf();if(f&&f.full){const X=f.I.map(i=>Z.A[i].x),Y=f.I.map(i=>Z.A[i].y);o+=`<rect x="${f1(Math.min(...X)-38)}" y="${f1(Math.min(...Y)-38)}" width="${f1(Math.max(...X)-Math.min(...X)+76)}" height="${f1(Math.max(...Y)-Math.min(...Y)+76)}" rx="34" fill="#dff0b4" opacity=".75"/>`}
 if(Z.d>=0&&left(Z.d)>0&&Z.A[Z.d].y<=318){const q=near2(Z.d).find(([,j])=>left(j)>0);if(q)o+=C2(Z.A[q[1]])}
 const sb=zsel();if(sb){const a=Z.A[sb[0]],b=Z.A[sb[1]];o+=ln(a.x,a.y,b.x,b.y,'#ffd9a8',sb[2]*9+13)}
 for(const[i,j,n]of Z.B){const a=Z.A[i],b=Z.A[j],d=Math.hypot(b.x-a.x,b.y-a.y)||1,u=-(b.y-a.y)/d,v=(b.x-a.x)/d;for(let k=0;k<n;k++){const q=(k-(n-1)/2)*9;o+=ln(a.x+u*q,a.y+v*q,b.x+u*q,b.y+v*q,INK,4.5)}}
 // あまっている手
 Z.A.forEach((a,i)=>{const m=left(i);if(!m)return;const used_=Z.B.filter(b=>b[0]===i||b[1]===i).map(b=>{const c=Z.A[b[0]===i?b[1]:b[0]];return Math.atan2(c.y-a.y,c.x-a.x)});const pick=[];for(let k=0;k<m;k++){let best=0,bd=-1;for(let q=0;q<24;q++){const t=-Math.PI/2+q*Math.PI/12,d=Math.min(9,...[...used_,...pick].map(z=>Math.abs(Math.atan2(Math.sin(t-z),Math.cos(t-z)))));if(d>bd+.01){bd=d;best=t}}pick.push(best)}
  for(const t of pick){const r=zr(a.s);o+=ln(a.x+Math.cos(t)*r,a.y+Math.sin(t)*r,a.x+Math.cos(t)*(r+13),a.y+Math.sin(t)*(r+13),OR,5)+`<circle cx="${f1(a.x+Math.cos(t)*(r+15))}" cy="${f1(a.y+Math.sin(t)*(r+15))}" r="4" fill="${OR}"/>`}});
 Z.A.forEach(a=>o+=atom(a.s,a.x,a.y,.78));
 if(Z.ms>0)o+=pill(310,40,Z.msg,RC,15);else if(f&&f.lib)o+=pill(310,40,f.lib[0]+' ができた！',GR,18);else if(f&&f.full){const w=(f.fm.length+9)*17+24;o+=`<rect x="${310-w/2}" y="18" width="${w}" height="36" rx="18" fill="#fff" stroke="${GR}" stroke-width="2.5"/>`+tx(310,42,fs(f.fm+' の分子ができた！'),GR,18)}
 return o};

// 1つの集まりの中で、それぞれの原子が入る場所を決める
const place=g=>{const k=parent(g.a.map(v=>v.s)),S=ML[k][1].map(v=>[...v]),one=g.a.length===1;g.miss=[];for(const v of g.a){const i=S.findIndex(q=>q[0]===v.s);const q=S.splice(i,1)[0];v.ox=one?0:q[1];v.oy=one?0:q[2]}if(!one)g.miss=S};
const add=(syms,x,y,fx,fy)=>{const g={x,y,a:syms.map((s,i)=>({s,x:fx?fx(s):x,y:fy??y,ox:0,oy:0}))};place(g);M.G.push(g);return g};
const total=()=>M.G.reduce((n,g)=>n+g.a.length,0);
const free=()=>{for(const[x,y]of[[310,160],[130,86],[490,86],[130,224],[490,224],[310,226],[310,80]])if(M.G.every(g=>Math.hypot(g.x-x,g.y-y)>115))return[x,y];return null};
const sv=btns('kgmv',[['mol','分子を作る'],['sol','分子をつくらない物質'],['adv','発展：高校の分子']],()=>M.v,k=>{M.v=k;M.key=''});
const demo=k=>{let p=free();if(!p||total()+ML[k][1].length>N){M.G=[];p=[310,170]}const g=add(ML[k][1].map(v=>v[0]),p[0],p[1],s=>PX(PAL.indexOf(s)),PY);M.last=g;M.key=''};
const sl=btns('kgml',KY.map(k=>[k,`${fh(k)}<small>${ML[k][0]}</small>`]),()=>M.last&&M.G.includes(M.last)?full(M.last):'',demo);
const ss=btns('kgms',Object.entries(SL).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.key=''});
$('kgmre').onclick=()=>{Z.A=[];Z.B=[];Z.sel=Z.bs=null;Z.ms=0;M.G=[];M.last=null;M.no=0;M.key=''};
inp('kgmn',v=>{M.n=v});
const V=$('kgm1');V.innerHTML='<g></g>'+PAL.map((s,i)=>hit('kgmp'+i,42)).join('')+Array.from({length:N},(_,i)=>hit('kgmq'+i,0)).join('')+Array.from({length:NA+4},(_,i)=>hit('kgmx'+i,0)).join('')+Array.from({length:NA},(_,i)=>hit('kgmw'+i,0)).join('');
PAL.forEach((s,i)=>at('kgmp'+i,PX(i),PY));
const grab=(g,p)=>{M.d=g;M.last=g;M.no=0;g.gx=g.x-p.x;g.gy=g.y-p.y;M.G.splice(M.G.indexOf(g),1);M.G.push(g)};
const move=p=>{const g=M.d;if(!g)return;g.x=clamp(p.x+g.gx,40,580);g.y=clamp(p.y+g.gy,40,PY);g.mv=1};
const near=g=>{let b=null,bd=26;for(const h of M.G)if(h!==g)for(const u of g.a)for(const v of h.a){const d=Math.hypot(g.x+u.ox-h.x-v.ox,g.y+u.oy-h.y-v.oy)-AT[u.s][3]-AT[v.s][3];if(d<bd){bd=d;b=h}}return b};
const drop=()=>{const g=M.d;M.d=null;if(!g)return;
 if(!g.mv&&g.nw){const p=free();if(p){g.x=p[0];g.y=p[1]}}
 g.nw=0;if(g.y>318){M.G=M.G.filter(h=>h!==g);if(M.last===g)M.last=null;return}
 const h=near(g);if(h){const s=[...h.a,...g.a].map(v=>v.s);if(parent(s)){h.a.push(...g.a);M.G=M.G.filter(q=>q!==g);place(h);M.last=h;h.y=Math.min(h.y,290)}else{M.no=1;const a=Math.atan2(g.y-h.y,g.x-h.x);g.x=clamp(h.x+Math.cos(a)*150,60,560);g.y=clamp(h.y+Math.sin(a)*150,50,290)}}};
const zmove=p=>{const a=Z.A[Z.d];if(!a)return;if(Math.hypot(p.x-a.px,p.y-a.py)>Math.hypot(a.ex,a.ey)){a.ex=p.x-a.px;a.ey=p.y-a.py}if(!a.nw&&Math.hypot(a.ex,a.ey)<8)return;a.x=clamp(p.x+a.gx,30,590);a.y=clamp(p.y+a.gy,30,PY);a.mv=1;M.key='';
 // さっと引くと、手がはなれる
 Z.B=Z.B.filter(b=>{if(b[0]!==Z.d&&b[1]!==Z.d)return true;const c=Z.A[b[0]===Z.d?b[1]:b[0]];return Math.hypot(c.x-a.x,c.y-a.y)<150})};
const zgrab=(i,p)=>{const a=Z.A[i];Z.d=i;Z.sel=i;a.gx=a.x-p.x;a.gy=a.y-p.y;a.px=p.x;a.py=p.y;a.ex=a.ey=0;a.mv=0;Z.ms=0};
for(let i=0;i<NA;i++)dragOn('kgm1','kgmw'+i,zmove,p=>{if(Z.A[i])zgrab(i,p)},zdrop);
for(let i=0;i<NA+4;i++)dragOn('kgm1','kgmx'+i,()=>{},()=>zbond(i));
const sn=btns('kgmbn',[[1,'1本<small>単結合</small>'],[2,'2本<small>二重結合</small>'],[3,'3本<small>三重結合</small>']],()=>zsel()?.[2],k=>{const b=zsel();if(b&&+k<=cap(b)){b[2]=+k;Z.sel=b[0];Z.ms=0;M.key=''}});
const sa=btns('kgma',AD.map((v,i)=>[i,`${v[0]}<small>${fh(v[1])}</small>`]),()=>{const f=zinf();return f&&f.lib?String(AD.indexOf(f.lib)):''},k=>zdemo(+k));
PAL.forEach((s,i)=>dragOn('kgm1','kgmp'+i,p=>M.v==='adv'?zmove(p):move(p),p=>{if(M.v==='adv'){if(Z.A.length>=NA){say('作業台がいっぱいです');return}const n=zadd(s,PX(i),PY);Z.A[n].nw=1;zgrab(n,p);return}if(M.v!=='mol'||total()>=N)return;const g=add([s],PX(i),PY);g.nw=1;g.mv=0;grab(g,p)},()=>M.v==='adv'?zdrop():drop()));
for(let i=0;i<N;i++)dragOn('kgm1','kgmq'+i,move,p=>{let n=i;for(const g of M.G){if(n<g.a.length){g.mv=0;grab(g,p);return}n-=g.a.length}},drop);
const mol=()=>{let o=card()+`<rect x="24" y="330" width="572" height="106" rx="16" fill="#fff" stroke="#c8d6de" stroke-width="2.5"/>`;
 PAL.forEach((s,i)=>o+=atom(s,PX(i),PY-6,.95)+tx(PX(i),PY+42,AT[s][0],INK,14));
 const nb=M.d&&near(M.d);if(nb&&parent([...nb.a,...M.d.a].map(v=>v.s)))o+=`<circle cx="${f1(nb.x)}" cy="${f1(nb.y)}" r="72" fill="#dff0b4" opacity=".7"/>`;
 if(!M.G.length)o+=tx(310,170,'下の箱から、原子を引っぱり出そう',OR,19)+tx(310,200,'近づけて放すと、くっつきます',GY,15);
 for(const g of M.G){const f=full(g);for(const q of g.miss)o+=`<circle cx="${f1(g.x+q[1])}" cy="${f1(g.y+q[2])}" r="${AT[q[0]][3]}" fill="#fff" stroke="${GY}" stroke-width="2.5" stroke-dasharray="5 5"/>`+`<text x="${f1(g.x+q[1])}" y="${f1(g.y+q[2]+6)}" text-anchor="middle" style="fill:${GY};font-size:17px;font-weight:900">${q[0]}</text>`;
  for(const v of g.a)o+=atom(v.s,v.x,v.y);if(f&&g.y<=318)o+=tx(g.x,g.y+(f==='CH4'?82:f==='NH3'?76:f==='H2O'?64:58),ML[f][0]+' '+fs(f),INK,17)}
 return o};
const sol=()=>{const S=SL[M.s],u=S[1].length,C=6;let o=card(),L='';for(let r=0;r<4;r++)for(let c=0;c<C;c++){const i=Math.floor(c/u)+r*(C/u),sh=u===2&&r%2?1:0,s=S[1][(c+sh)%u],on=i<M.n,x=130+c*72,y=80+r*74;L+=(on?`<circle cx="${x}" cy="${y}" r="35" fill="none" stroke="${RC}" stroke-width="5"/>`:'')+atom(s,x,y,1,on?1:.45)}
 o+=L;const k=cnt(S[1]);return o+tx(310,400,Object.entries(k).map(([s,n])=>`${s} が ${n*M.n}個`).join('　')+(u>1?`　→　${Object.keys(k).join('：')} ＝ ${Object.values(k).join('：')}`:''),RC,19)+tx(310,430,'赤い丸をつけた原子を数えている',GY,14)};
const step=dt=>{let mv=0;for(const g of M.G)for(const v of g.a){const X=g.x+v.ox,Y=g.y+v.oy,s=g===M.d?40:9;v.x=calm?X:ease(v.x,X,dt,s);v.y=calm?Y:ease(v.y,Y,dt,s)}
 let zk='';if(M.v==='adv'){const m=relax(Math.min(.03,dt)*.7)+relax(Math.min(.03,dt)*.7);if(Z.ms>0){Z.ms-=dt;if(Z.ms<=0)M.key=''}zk=m>.05||Z.d>=0?Z.A.map(a=>f1(a.x)+f1(a.y)).join():M.zk||'';M.zk=zk;zk+=Z.A.length+'/'+Z.B.join()+Z.sel+(Z.ms>0)+(Z.bs?Z.B.indexOf(zsel()):'')}
 const k=[zk,M.v,M.s,M.n,M.no,!!M.d,M.G.map(g=>f1(g.x)+g.a.map(v=>v.s+f1(v.x)+f1(v.y)).join()).join('|')].join();if(k===M.key)return;M.key=k;
 const mo=M.v==='mol',av=M.v==='adv';V.firstChild.innerHTML=mo?mol():av?adv():sol();
 let i=0;if(mo)for(const g of M.G)for(const v of g.a)at('kgmq'+i++,g.x+v.ox,g.y+v.oy,AT[v.s][3]+8);for(;i<N;i++)$('kgmq'+i).setAttribute('r',0);PAL.forEach((s,j)=>$('kgmp'+j).setAttribute('r',mo||av?42:0));
 for(let j=0;j<NA;j++){const a=av&&Z.A[j];if(a)at('kgmw'+j,a.x,a.y,zr(a.s)+4);else $('kgmw'+j).setAttribute('r',0)}for(let j=0;j<NA+4;j++){const b=av&&Z.B[j];if(b)at('kgmx'+j,(Z.A[b[0]].x+Z.A[b[1]].x)/2,(Z.A[b[0]].y+Z.A[b[1]].y)/2,17);else $('kgmx'+j).setAttribute('r',0)}
 for(const g of M.G){const f=full(g);if(f&&g!==M.d)M.done[f]=1}
 sv();sl();ss();sa();$('kgmdw').hidden=$('kgmbo').hidden=!av;if(av){const b=zsel();sn(k=>!b||+k>cap(b));$('kgmbt').textContent=b?`${AT[Z.A[b[0]].s][0]}と${AT[Z.A[b[1]].s][0]}の線`+(cap(b)<2?'（手があまっていない）':''):'図の線をタップして選ぼう'}$('kgml').querySelectorAll('button').forEach(b=>b.classList.toggle('done',!!M.done[b.dataset.k]));
 $('kgmaw').hidden=!mo;$('kgmre').hidden=!mo&&!av;$('kgmbw').hidden=mo||av;$('kgmno').textContent=M.n+(SL[M.s][1].length>1?'組':'個');
 put('kgmlead',av?'原子には、決まった数の<b>手</b>（オレンジの棒）があります。手が全部つながると、分子の完成です。高校で習う分子も作ってみよう。':mo?'箱から原子を<b>指で引っぱり出し</b>、近づけて分子を作ろう。いらないものは、箱へ戻せます。':'金属や塩化ナトリウムは、原子が<b>たくさん規則正しく並んで</b>できています。バーを動かして、原子の数の比を調べよう。');
 if(av){const f=zinf(),l=f&&f.lib;if(l)Z.done[l[1]]=1;$('kgma').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('done',!!Z.done[AD[i][1]]));cellsV('kgmcell',[['化学式',l?fh(l[1]):f&&f.full?fh(f.fm):'—'],['あまっている手',f?f.I.reduce((n,i)=>n+left(i),0)+' 本':'—']]);
  put('kgmsay',l?`<b>${l[0]}</b>：${l[4]}。`:f&&f.full?`手が全部つながって、<b>${fh(f.fm)}</b> の分子ができました。この分子の名前は、登録していません。組み合わせの中には、こわれやすくて、実際には取り出せないものもあります。`:'手の数は、<b>水素1・塩素1・酸素2・窒素3・炭素4</b>。二重結合や三重結合を作るときは、つないだあとに<b>「2本」「3本」</b>を押すか、線をタップします。いらない原子は、さっと引いてはなし、箱へ戻そう。');return}
 if(mo){const g=M.last&&M.G.includes(M.last)?M.last:null,f=g?full(g):'',nk=f?Object.keys(MC[f]).length:0;
  cellsV('kgmcell',[['化学式',f?fh(f):'—'],['種類',f?(nk>1?'化合物':'単体'):'—']]);
  put('kgmsay',M.no?'その組み合わせの分子は、この一覧にはありません。ほかの原子で試そう。':f?`<b>${ML[f][0]}</b>の分子は、${Object.entries(MC[f]).map(([s,n])=>`${AT[s][0]}原子<b>${n}個</b>`).join('と')}でできています。だから化学式は <b>${fh(f)}</b>。右下の小さい数字は<b>原子の数</b>で、1は書きません。`+(nk>1?'2種類以上の元素でできた物質を<b>化合物</b>といいます。':'1種類の元素でできた物質を<b>単体</b>といいます。'):g&&g.a.length>1?'まだ途中です。<b>点線の丸</b>の所に、その原子を持ってこよう。':'<b>原子</b>は、化学変化でそれ以上分けられない、最も小さい粒です。原子がいくつか結びつき、物質の性質を示す最小の粒になったものを<b>分子</b>といいます。')}
 else{const S=SL[M.s],k=cnt(S[1]),n=Object.keys(k).length;cellsV('kgmcell',[['化学式',fh(S[2])],['種類',n>1?'化合物':'単体']]);
  put('kgmsay',n>1?`${S[0]}は、${Object.keys(k).map(s=>AT[s][0]).join('と')}の原子が、いつも <b>${Object.values(k).join('：')}</b> の数の割合で並んでいます。分子というまとまりはないので、<b>いちばん簡単な数の比</b>を使って <b>${fh(S[2])}</b> と表します。`:`${S[0]}は、${AT[S[2]][0]}原子だけがたくさん集まってできています。分子というまとまりはないので、原子1個で代表させて <b>${S[2]}</b> と表します。`)}
};
animate(V,step);
parts.molecule={get:()=>({v:M.v,s:M.s,n:M.n}),start:d=>{if(d){M.v=d.v;M.s=d.s;M.n=d.n}M.G=[];Z.A=[];Z.B=[];Z.d=-1;Z.sel=Z.bs=null;Z.ms=0;Z.done={};M.d=M.last=null;M.done={};M.no=0;M.key='';setv('kgmn',M.n,1);step(0)}};
}

const card2=()=>`<rect width="520" height="430" rx="18" fill="#f3f8fa"/>`;
const arr=(x0,y0,x1,y1,c,w=6)=>{const a=Math.atan2(y1-y0,x1-x0),h=w*2.4,p=(d,s)=>`${f1(x1-Math.cos(a)*d-Math.sin(a)*s)} ${f1(y1-Math.sin(a)*d+Math.cos(a)*s)}`;return ln(x0,y0,x1-Math.cos(a)*h*.8,y1-Math.sin(a)*h*.8,c,w)+`<path d="M${f1(x1)} ${f1(y1)}L${p(h*1.2,h*.75)}L${p(h*1.2,-h*.75)}Z" fill="${c}"/>`};
// グラフの枠。g.X・g.Y で、値を図の位置に直す
const axes=(x,y,w,h,mx,my,sx,sy,lx,ly,y0=0,d=1)=>{const X=v=>x+v/mx*w,Y=v=>y+h-(v-y0)/(my-y0)*h;let o=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`;for(let v=0;v<=mx+1e-6;v+=sx)o+=ln(X(v),y,X(v),y+h,'#dbe5ea',1.5)+tx(X(v),y+h+20,+v.toFixed(2),INK,13);for(let v=y0;v<=my+1e-6;v+=sy)o+=ln(x,Y(v),x+w,Y(v),'#dbe5ea',1.5)+tx(x-8,Y(v)+5,v.toFixed(d),INK,13,'end');return{X,Y,o:o+`<path d="M${x} ${y}V${y+h}H${x+w}" fill="none" stroke="${INK}" stroke-width="3"/>`+tx(x+w/2,y+h+42,lx,INK,14)+tx(x-38,y-14,ly,INK,14,'start')}};

/* ---- 5. 化学反応式 ---- */
{
const MO={C:[['C',0,0]],Cu:[['Cu',0,0]],Mg:[['Mg',0,0]],Ag:[['Ag',0,0]],O2:[['O',-26,0],['O',26,0]],H2:[['H',-18,0],['H',18,0]],H2O:[['O',0,-8],['H',-30,18],['H',30,18]],CO2:[['C',0,0],['O',-50,0],['O',50,0]],CuO:[['Cu',-27,0],['O',27,0]],MgO:[['Mg',-27,0],['O',27,0]],Ag2O:[['Ag',-36,14],['Ag',36,14],['O',0,-14]],CH4:[['C',0,0],['H',-40,0],['H',40,0],['H',0,-40],['H',0,40]],NaHCO3:[['Na',-66,20],['C',14,0],['O',-14,30],['O',14,-44],['O',52,20],['H',84,0]],Na2CO3:[['Na',-76,16],['Na',76,16],['C',0,0],['O',-34,24],['O',34,24],['O',0,-44]]};
const NM={C:'炭素',Cu:'銅',Mg:'マグネシウム',Ag:'銀',O2:'酸素',H2:'水素',H2O:'水',CO2:'二酸化炭素',CuO:'酸化銅',MgO:'酸化マグネシウム',Ag2O:'酸化銀',CH4:'メタン',NaHCO3:'炭酸水素ナトリウム',Na2CO3:'炭酸ナトリウム'};
const RX=[['炭素の燃焼',['C','O2'],['CO2'],[1,1,1]],['水素の燃焼',['H2','O2'],['H2O'],[2,1,2]],['銅の酸化',['Cu','O2'],['CuO'],[2,1,2]],['マグネシウムの燃焼',['Mg','O2'],['MgO'],[2,1,2]],['水の電気分解',['H2O'],['H2','O2'],[2,2,1]],['酸化銀の熱分解',['Ag2O'],['Ag','O2'],[2,4,1]],['酸化銅の還元',['CuO','C'],['Cu','CO2'],[2,1,2,1]],['メタンの燃焼',['CH4','O2'],['CO2','H2O'],[1,2,1,2]],['炭酸水素ナトリウムの熱分解',['NaHCO3'],['Na2CO3','CO2','H2O'],[2,1,1,1]]];
const M={r:1,k:[1,1,1],ans:false,key:''};
const all1=()=>{M.k=RX[M.r][3].map(()=>1);M.ans=false};
const sb=btns('kgqr',RX.map((v,i)=>[i,v[0].replace('ウムの熱','ウムの<br>熱')]),()=>M.r,k=>{M.r=+k;all1()});
$('kgqans').onclick=()=>{M.k=[...RX[M.r][3]];M.ans=true};$('kgqre').onclick=all1;
$('kgq1').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=+b.dataset.i;M.k[i]=clamp(M.k[i]+ +b.dataset.d,1,4);M.ans=false};
const step=()=>{const k=[M.r,M.k,M.ans].join();if(k===M.key)return;M.key=k;
 const[nm,L,R,A]=RX[M.r],T=[...L,...R],n=T.length,cw=536/n,cx=i=>20+cw*(i+.5)+(i>=L.length?44:0),cn={};let o=card();
 T.forEach((f,i)=>{const side=i<L.length?0:1,c=M.k[i],x=cx(i),big=f.length>4,kk=big?(n>3?.44:.6):n>3?.5:c>=3?.52:.66,gap=Math.min(86,236/c);
  for(let j=0;j<c;j++)for(const[s,a,b]of MO[f])o+=atom(s,x+a*kk,150+(j-(c-1)/2)*gap+b*kk,kk);
  for(const[s]of MO[f]){cn[s]=cn[s]||[0,0];cn[s][side]+=c}
  o+=tx(x,304,`<tspan style="fill:${RC};font-size:28px">${c}</tspan> `+fs(f),INK,big?19:23);
  o+=[[-1,-28],[1,28]].map(([d,dx])=>{const off=d<0?c<=1:c>=4;return`<g data-i="${i}" data-d="${d}" opacity="${off?.35:1}"><rect x="${f1(x+dx-28)}" y="312" width="56" height="62" fill="transparent"/><circle cx="${f1(x+dx)}" cy="341" r="23" fill="#dff0b4" stroke="${INK}" stroke-width="2.5"/><path d="M${f1(x+dx-8)} 341h16${d>0?'m-8 -8v16':''}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>`}).join('');
  if(i&&i!==L.length)o+=tx(20+cw*i+(i>L.length?44:0),158,'＋',INK,26)});
 const ax=20+cw*L.length;o+=arr(ax+2,150,ax+42,150,INK,6);
 const E=Object.keys(cn),ok=E.every(s=>cn[s][0]===cn[s][1]),w=580/E.length;
 E.forEach((s,i)=>{const x=20+w*(i+.5),g=cn[s][0]===cn[s][1];o+=`<rect x="${f1(x-w/2+4)}" y="378" width="${f1(w-8)}" height="58" rx="12" fill="${g?'#e6f5ec':'#fde8eb'}" stroke="${g?GR:RC}" stroke-width="2.5"/>`+atom(s,x-(E.length>3?48:64),407,E.length>3?.52:.62)+`<text x="${f1(x+(E.length>3?20:14))}" y="402" text-anchor="middle" style="fill:${INK};font-size:15px;font-weight:900">左 ${cn[s][0]}・右 ${cn[s][1]}</text><text x="${f1(x+(E.length>3?20:14))}" y="426" text-anchor="middle" style="fill:${g?GR:RC};font-size:15px;font-weight:900">${g?'そろった':'ちがう'}</text>`});
 $('kgq1').innerHTML=o;sb();
 const q=(a,b)=>b?q(b,a%b):a,min=M.k.reduce((a,b)=>q(a,b))===1,t=a=>a.map(f=>{const c=M.k[T.indexOf(f)];return(c>1?`<span style="color:${RC}">${c}</span>`:'')+fh(f)}).join(' ＋ ');
 put('kgqeq',`${L.map(f=>NM[f]).join(' ＋ ')} → ${R.map(f=>NM[f]).join(' ＋ ')}<br><span style="font-size:21px">${t(L)} ${ok&&min?'→':'<span style="color:'+RC+'">→？</span>'} ${t(R)}</span>`);
 put('kgqsay',ok&&min?`${M.ans?'これが答えです。':'<b>正解！</b>'}左と右で、どの原子の数も同じになりました。係数の<b>1は書きません</b>。`:ok?'原子の数はそろっています。でも、係数は<b>いちばん簡単な整数の比</b>にします。もっと小さくできないかな？':`<b>${E.filter(s=>cn[s][0]!==cn[s][1]).map(s=>AT[s][0]).join('・')}</b>の数がちがいます。変えてよいのは、前につける<b>係数だけ</b>。${T.includes('H2O')?'H<sub>2</sub>O':T.includes('CO2')?'CO<sub>2</sub>':'O<sub>2</sub>'} の右下の数字を変えると、<b>別の物質</b>になってしまいます。`)};
animate($('kgq1'),step);
parts.equation={get:()=>({r:M.r}),start:d=>{if(d)M.r=d.r;all1();M.key='';step(0)}};
}

/* ---- 6. 鉄と硫黄 ---- */
{
const M={h:0,fire:false,v:'app',mx:310,my:150,ma:false,dx:310,dy:70,da:0,c0:0,c1:0,rp:0,t:0,pull:0,p1:0,key:''};
const home=()=>Object.assign(M,{h:0,fire:false,v:'app',mx:310,my:150,ma:false,dx:310,dy:70,da:0,c0:0,c1:0,rp:0,pull:0,key:''});
const sv=btns('kgiv',[['app','装置'],['mag','磁石を近づける'],['hcl','うすい塩酸を加える'],['atom','原子で見る']],()=>M.v,k=>{M.v=k;Object.assign(M,{mx:310,ma:false,dx:310,dy:70,da:0,c0:0,c1:0,key:''})});
$('kgigo').onclick=()=>{M.fire=!M.fire;M.key=''};$('kgire').onclick=()=>{home();setv('kgip',0,1)};inp('kgip',v=>{M.rp=v});
$('kgi1').innerHTML='<g></g>'+hit('kgih',56)+hit('kgid',46);let mv=0;
dragOn('kgi1','kgih',p=>{mv++;M.mx=clamp(p.x,214,406)},()=>{mv=0;M.ma=false},()=>{if(mv<3)M.ma=1});
dragOn('kgi1','kgid',p=>{mv++;M.dx=clamp(p.x,60,560);M.dy=clamp(p.y,60,110)},()=>{mv=0;M.da=0},()=>{if(mv<3)M.da=1});
const grain=(x,y,i)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="4.6" fill="${i%2?'#f4d644':'#5d666c'}" stroke="#4b545a" stroke-width=".8"/>`;
const lbl=o=>o+tx(150,424,'加熱していない混合物',INK,16)+tx(470,424,'加熱したあとの物質',INK,16);
const app=()=>{const h=M.h,X=350,y0=190,y1=388,f=y0+(y1-y0)*h;let o=card();
 o+=liqV(X,y0,y1,34,'#a9a37d');for(let i=0;i<150;i++){const y=y0+6+hs(i+70)*(y1-y0-14),w=y>354?Math.sqrt(Math.max(0,34*34-(y-354)**2))-5:28;o+=grain(X+(hs(i)*2-1)*w,y,i)}
 if(h>0){o+=`<clipPath id="kgicp"><rect x="${X-40}" y="${y0-4}" width="80" height="${f1(f-y0+4)}"/></clipPath><g clip-path="url(#kgicp)">${liqV(X,y0,y1,33,'#3b3a3c')}</g>`;if(h<1){const g=.7+Math.sin(M.t*9)*.15;o+=`<rect x="${X-32}" y="${f1(f-26)}" width="64" height="34" rx="12" fill="#ff5a24" opacity="${f1(g)}"/><rect x="${X-26}" y="${f1(f-14)}" width="52" height="16" rx="8" fill="#ffd04a" opacity="${f1(g)}"/>`}}
 o+=tubeV(X,92,390,36)+`<path d="M${X-33} 96q8 -14 18 -6q14 -12 26 0q14 -6 22 8v28q-33 10 -66 0Z" fill="#fff" stroke="#aebbc3" stroke-width="2"/>`+tx(X+48,116,'だっし綿',GY,14,'start');
 o+=`<g transform="translate(272 214) rotate(52)">${burner(0,0,M.fire,M.t)}</g>`;
 if(h>0&&h<1)o+=arr(X+58,f-10,X+58,f+44,RC,6)+tx(X+76,f+22,'反応が進む',RC,17,'start');
 o+=tx(X+48,h>.95?300:y1-14,h>=1?'黒い物質になった':'鉄粉と硫黄の混合物',INK,17,'start');
 if(!M.fire&&h>.2&&h<1)o+=pill(180,60,'火を消しても、反応は進む！',RC,18);
 return o};
const mag=()=>{const near=x=>Math.max(0,1-Math.abs(M.mx-x)/110);let o=card();[150,470].forEach((X,n)=>{const a=n?0:sm(.1,.42,near(X+58)),sd=n?-1:1;
 if(n)o+=liqV(X,210,380,38,'#3b3a3c');else{for(let i=0;i<130;i++){const y=216+hs(i+70)*150,w=y>342?Math.sqrt(Math.max(0,38*38-(y-342)**2))-5:32,x0=X+(hs(i)*2-1)*w,iron=!(i%2),q=iron?a*(.5+.5*hs(i+5)):0,x=x0+(X+33-hs(i+3)*10-x0)*q,Y=y+(262+(hs(i+4)-.5)*96-y)*q;o+=grain(x,Y,i)}}
 o+=tubeV(X,130,382,40);if(near(X-sd*-58)>.42||n&&Math.abs(M.mx-412)<14)o+=tx(X,112,n?'引きつけられない':'鉄粉が引きつけられた',n?INK:RC,18)});
 const x=M.mx,y=262;o+=`<rect x="${f1(x-44)}" y="${y-20}" width="44" height="40" fill="#1f5fc4" stroke="${INK}" stroke-width="2.5"/><rect x="${f1(x)}" y="${y-20}" width="44" height="40" fill="#d7263d" stroke="${INK}" stroke-width="2.5"/><text x="${f1(x-22)}" y="${y+7}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:19px">S</text><text x="${f1(x+22)}" y="${y+7}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:19px">N</text>`;
 if(Math.abs(x-310)<30)o+=tx(310,320,'← 左右へ動かそう →',OR,16);return lbl(o)};
const hcl=()=>{let o=card();[150,470].forEach((X,n)=>{const c=n?M.c1:M.c0,lv=364-60*c;o+=c>0?liqV(X,lv,388,38,'#dcecf4'):'';o+=n?`<path d="M${X-36} 356Q${X} 326 ${X+36} 356A38 38 0 0 1 ${X-36} 356Z" fill="#3b3a3c"/>`:'';if(!n)for(let i=0;i<60;i++){const y=352+hs(i+20)*28,w=Math.sqrt(Math.max(0,38*38-(y-350)**2))-5;o+=grain(X+(hs(i)*2-1)*w,y,i)}
 if(c>=1)for(let i=0;i<14;i++){const p=(M.t*.7+hs(i))%1;o+=`<circle cx="${f1(X+(hs(i+8)*2-1)*24+Math.sin(p*9+i)*3)}" cy="${f1(350-p*250)}" r="4.5" fill="#fff" stroke="${n?'#a08a12':BL}" stroke-width="2" opacity="${f1(1-p*.7)}"/>`}
 o+=tubeV(X,150,390,40);if(c>=1)o+=pill(X,132,n?'くさった卵のにおい':'においはない',n?'#8a7400':BL,16)+tx(X+(n?-52:52),260,n?'硫化水素':'水素',n?'#8a7400':BL,18,n?'end':'start')});
 const x=M.dx,y=M.dy;o+=`<path d="M${f1(x-9)} ${f1(y-14)}h18v34l-5 22h-8l-5 -22Z" fill="#dcecf4" stroke="${INK}" stroke-width="2.5"/><rect x="${f1(x-11)}" y="${f1(y-46)}" width="22" height="34" rx="9" fill="#e58a9b" stroke="${INK}" stroke-width="2.5"/>`;if(M.drop)o+=`<circle cx="${f1(x)}" cy="${f1(y+50+(M.t*3%1)*60)}" r="4.5" fill="#dcecf4" stroke="${INK}" stroke-width="1.5"/>`;
 if(!M.c0&&!M.c1)o+=tx(x,y+68,'試験管の上へ動かそう',OR,15);return lbl(o+tx(x>380?x-20:x+20,y-24,'うすい塩酸',INK,14,x>380?'end':'start'))};
const A=[];for(let i=0;i<6;i++){const r=i%3,c=Math.floor(i/3);A.push(['Fe',110+c*62,120+r*70,220+(c*2+r%2)*62-0,120+r*70],['S',450+c*62,120+r*70,220+(c*2+1-r%2)*62,120+r*70])}
const atomv=()=>{const p=M.rp/100;let o=card()+morph(A,p);if(p<.06)o+=tx(141,330,'鉄 Fe',INK,18)+tx(481,330,'硫黄 S',INK,18);if(p>.92)o+=tx(313,330,'硫化鉄 FeS',INK,19);return o+tx(310,400,p<.06?'バーを右へ動かそう':p>.92?'Fe と S が 1：1 で並んでいる':'原子の組み合わせが変わる',OR,17)};
const step=dt=>{M.t+=dt;const pre=M.h;if(M.fire&&M.h<1||M.h>.2&&M.h<1)M.h=Math.min(1,M.h+dt/(M.h<.2?12:7));if(M.h>=1)M.fire=false;
 if(M.v==='mag'&&M.ma){M.mx=ease(M.mx,M.ma===1?210:410,dt,4);if(M.ma===1&&M.mx<214){M.w=(M.w||0)+dt;if(M.w>1){M.ma=2;M.w=0}}if(M.ma===2&&M.mx>407)M.ma=false}
 M.drop=false;if(M.v==='hcl'){if(M.da){M.dx=ease(M.dx,M.da===1?150:470,dt,6);M.dy=ease(M.dy,70,dt,6)}if(Math.abs(M.dx-150)<26&&M.c0<1){M.drop=true;M.c0=Math.min(1,M.c0+dt/1.2)}if(Math.abs(M.dx-470)<26&&M.c1<1){M.drop=true;M.c1=Math.min(1,M.c1+dt/1.2)}if(M.da===1&&M.c0>=1)M.da=2;if(M.da===2&&M.c1>=1)M.da=0}
 const mov=!calm&&(M.fire||M.h>0&&M.h<1||M.v==='hcl'&&(M.c0>0||M.c1>0))||M.drop,k=[M.h,M.fire,M.v,f1(M.mx),f1(M.dx),f1(M.dy),M.c0,M.c1,M.rp,mov?M.t:0].join();if(k===M.key)return;M.key=k;
 $('kgi1').firstChild.innerHTML=M.v==='app'?app():M.v==='mag'?mag():M.v==='hcl'?hcl():atomv();
 at('kgih',M.mx,262,M.v==='mag'?58:0);at('kgid',M.dx,M.dy,M.v==='hcl'?46:0);const d=M.h>=1;sv(v=>(v==='mag'||v==='hcl')&&!d);
 $('kgigo').textContent=M.fire?'火を消す':'火をつける';$('kgigo').disabled=d||M.v!=='app';$('kgipw').hidden=M.v!=='atom';$('kgipo').textContent=M.rp+'%';
 put('kgieq',M.v==='atom'||d?'鉄 ＋ 硫黄 → 硫化鉄<br>Fe ＋ S → FeS':'鉄 ＋ 硫黄 → ？');
 put('kgisay',M.v==='app'?(d?'鉄と硫黄が結びついて、黒い<b>硫化鉄</b>ができました。もとの鉄や硫黄と性質が同じかどうか、磁石と塩酸で調べよう。':M.fire?(M.h<.2?'混合物の<b>上のほう</b>を加熱しています。':'赤くなって反応が始まりました。ここで<b>火を消す</b>と、どうなるかな？'):M.h>.2?'火を消したのに、反応が続いています。この反応で<b>熱が出て</b>、その熱で次の部分が反応するからです。':M.h>0?'まだ反応が始まっていないので、火を消すと止まってしまいます。もう一度火をつけよう。':'「火をつける」を押して、混合物の上のほうを加熱しよう。'):
 M.v==='mag'?'加熱していない混合物は、中の<b>鉄が磁石に引きつけられます</b>。硫化鉄は引きつけられません。鉄の性質が<b>なくなった</b>ということです。':
 M.v==='hcl'?(M.c0>=1&&M.c1>=1?'混合物からは、鉄と塩酸の反応で<b>においのない水素</b>が出ます。硫化鉄からは、くさった卵のようなにおいの<b>硫化水素</b>が出ます。硫化水素は<b>有毒</b>なので、必ず換気をして、においは手であおいでかぎます。':'スポイトを指で動かして、両方の試験管に塩酸を加えよう。'):
 '鉄原子と硫黄原子が <b>1：1</b> の割合で結びついて、硫化鉄になります。混ざっただけの<b>混合物</b>とはちがい、硫化鉄は<b>化合物</b>です。');
};
animate($('kgi1'),step);
parts.ironsulfur={get:()=>({z:0}),start:()=>{home();setv('kgip',0,1);step(0)}};
}

/* ---- 7. 酸化と燃焼 ---- */
{
const MT={Fe:['スチールウール','鉄',1.38,'#8f9ba3','#33363a','酸化鉄','鉄 ＋ 酸素 → 酸化鉄','黒色','赤く光って燃える'],Mg:['マグネシウム','マグネシウム',1.67,'#cfd6da','#fbfcfd','酸化マグネシウム','2Mg ＋ O<sub>2</sub> → 2MgO','白色','まぶしい光を出して燃える'],Cu:['銅','銅',1.25,'#c9743c','#302b29','酸化銅','2Cu ＋ O<sub>2</sub> → 2CuO','黒色','光は出さず、ゆっくり変わる']};
const M={m:'Fe',on:false,p:0,t:0,key:''};
const home=()=>{M.on=false;M.p=0;M.key=''};
const sb=btns('kgom',[['Fe','スチール<br>ウール'],['Mg','マグネ<br>シウム'],['Cu','銅']],()=>M.m,k=>{M.m=k;home()});
$('kgogo').onclick=()=>{M.on=true};$('kgore').onclick=home;
const step=dt=>{M.t+=dt;if(M.on){M.p=Math.min(1,M.p+dt/(M.m==='Mg'?4:6));if(M.p>=1)M.on=false}
 const k=[M.m,M.on,M.p,M.on&&!calm?M.t:0].join();if(k===M.key)return;M.key=k;const[n,el,ra,c0,c1,ox,eq,cl,how]=MT[M.m],p=M.p,q=sm(.12,.95,p),w=1+(ra-1)*q,X=160;let o=card();
 // はかりと皿
 o+=`<rect x="50" y="330" width="220" height="92" rx="12" fill="#e3eaee" stroke="${INK}" stroke-width="3"/><rect x="84" y="318" width="152" height="12" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2.5"/><rect x="92" y="350" width="136" height="50" rx="8" fill="#23343c"/><text x="160" y="385" text-anchor="middle" style="fill:#c9f27a;font-size:29px;font-weight:900">${w.toFixed(2)} g</text><path d="M74 296H246Q236 317 210 317H110Q84 317 74 296Z" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
 const c=mix(c0,c1,q),fr=clamp(p*1.15,0,1);
 if(M.on&&M.m==='Mg'){const g=Math.sin(p*Math.PI);o+=`<circle cx="${X}" cy="262" r="${f1(110*g+Math.sin(M.t*30)*5)}" fill="#fff" opacity=".95"/><circle cx="${X}" cy="262" r="${f1(76*g)}" fill="#fff6b8"/>`;for(let i=0;i<12;i++){const a=i*Math.PI/6;o+=ln(X+Math.cos(a)*84*g,262+Math.sin(a)*70*g,X+Math.cos(a)*(118*g+4),262+Math.sin(a)*(98*g+3),'#ffd21f',5)}}
 if(M.m==='Fe')for(let i=0;i<46;i++){const x=88+hs(i)*144,y=292-hs(i+9)*46*Math.sin((x-80)/160*Math.PI),d=(x-88)/144,b=clamp((fr-d)*6,0,1),hot=M.on&&fr-d>0&&fr-d<.22;o+=`<path d="M${f1(x-15)} ${f1(y)}q8 ${f1(-14+hs(i+3)*22)} 16 0t15 ${f1(hs(i+6)*8-4)}" fill="none" stroke="${hot?'#ff5a24':mix(c0,c1,b)}" stroke-width="${hot?4:2.6}" stroke-linecap="round"/>`}
 if(M.m==='Mg')o+=p>.5?`<path d="M92 296Q126 268 160 276Q200 262 228 296Z" fill="${c1}" stroke="#8c9aa3" stroke-width="2.5"/>`:`<path d="M96 288q16 -20 32 -4t32 -4t32 0t32 -4" fill="none" stroke="#8c9aa3" stroke-width="13" stroke-linecap="round"/><path d="M96 288q16 -20 32 -4t32 -4t32 0t32 -4" fill="none" stroke="${c0}" stroke-width="8" stroke-linecap="round"/>`;
 if(M.m==='Cu')o+=`<path d="M92 296Q160 252 228 296Z" fill="${c}" stroke="#5f5148" stroke-width="2.5"/>`;
 if(M.on&&(M.m==='Cu'||p<.18))o+=`<g transform="translate(66 236) rotate(118)">${`<rect x="-9" y="0" width="18" height="62" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`}<path d="M0 0c-14 -14 -8 -34 0 -52c8 18 14 38 0 52Z" fill="#7cc4f2" stroke="#3b8fd0" stroke-width="2"/></g>`;
 o+=tx(X,44,p>=1?ox+'（'+cl+'）':n,INK,18)+(M.on?tx(X,72,how,RC,17):p>=1?tx(X,72,`${(ra-1).toFixed(2)} g 重くなった`,RC,17):'');
 // 原子の拡大図
 const CX=462,CY=206;o+=`<circle cx="${CX}" cy="${CY}" r="142" fill="#fff" stroke="#9fb3be" stroke-width="4"/>`+ln(236,276,330,254,'#9fb3be',3,'stroke-dasharray="6 7"');
 const K=.62,xs=[-66,-22,22,66],Q=[];xs.forEach((x,i)=>{Q.push([M.m,CX+x,CY+20,CX+x,CY-14],[M.m,CX+x,CY+64,CX+x,CY+66])});
 [[-76,-50],[0,-108],[76,-50],[0,-62]].forEach(([x,y],i)=>{const row=i<2?-1:1,a=i%2?2:0;Q.push(['O',CX+x-16+(M.on?Math.sin(M.t*2+i)*4:0),CY+y,CX+xs[a],row<0?CY-54:CY+26],['O',CX+x+16+(M.on?Math.sin(M.t*2+i)*4:0),CY+y,CX+xs[a+1],row<0?CY-54:CY+26])});
 Q.forEach(([s,x0,y0,x1,y1],i)=>{const z=s==='O'?sm(.12+Math.floor((i-8)/2)*.18,.4+Math.floor((i-8)/2)*.18,p):sm(.1,.8,p);o+=atom(s,x0+(x1-x0)*z,y0+(y1-y0)*z,K)});
 o+=tx(CX,374,p>=1?`${el}と酸素が結びついた`:p>0?'空気中の酸素が結びつく':'金属と、空気中の酸素分子',INK,17)+tx(CX,400,'（原子の模式図）',GY,14);
 $('kgo1').innerHTML=o;sb();$('kgogo').disabled=M.on||p>=1;
 cellsV('kgocell',[['はじめの金属','1.00 g'],['結びついた酸素',(w-1).toFixed(2)+' g']]);put('kgoeq',p>=1?eq:el+' ＋ 酸素 → ？');
 put('kgosay',p>=1?(M.m==='Cu'?'銅は<b>光を出さずに</b>酸化されて、黒い<b>酸化銅</b>になりました。燃焼ではありませんが、これも酸化です。鉄が<b>さびる</b>のも、おだやかな酸化のなかまです。':`${n}が燃えて、${cl==='白色'?'白い':'黒い'}<b>${ox}</b>になりました。${M.m==='Fe'?'もろくなり、<b>電流が流れにくく</b>なります。塩酸に入れても、ほとんど気体が出ません。':'金属の光沢がなくなります。'}このように、<b>熱と光を出しながら激しく酸化する</b>ことを<b>燃焼</b>といいます。`)+'重くなったのは、結びついた<b>酸素の質量</b>の分です。':M.on?'右の図で、酸素の原子が金属に結びついていくようすを見よう。はかりの値も増えていきます。':'物質が酸素と結びつくことを<b>酸化</b>、できた物質を<b>酸化物</b>といいます。燃えると軽くなる？ 重くなる？ 予想してから加熱しよう。')};
animate($('kgo1'),step);
parts.oxidation={get:()=>({m:M.m}),start:d=>{if(d)M.m=d.m;home();step(0)}};
}

/* ---- 8. 酸化銅の還元 ---- */
{
const M={w:'C',on:false,p:0,t:0,key:''};
const home=()=>{M.on=false;M.p=0;M.key='';setv('kgrp',0,1)};
const sb=btns('kgrw',[['C','炭素（活性炭）'],['H2','水素']],()=>M.w,k=>{M.w=k;home()});
$('kgrgo').onclick=()=>{if(M.p>=1)M.p=0;M.on=!M.on;M.key=''};$('kgrre').onclick=home;inp('kgrp',v=>{M.on=false;M.p=v/100});
const QC=[['Cu',90,130,90,250],['O',146,130,388,300],['Cu',90,240,146,250],['O',146,240,276,300],['C',388,180,332,300]];
const QH=[['Cu',90,120,90,250],['O',146,120,350,232],['Cu',90,240,146,250],['O',146,240,350,322],['H',330,130,318,258],['H',366,130,382,258],['H',330,240,318,348],['H',366,240,382,348]];
const step=dt=>{M.t+=dt;if(M.on){M.p=Math.min(1,M.p+dt/8);setv('kgrp',M.p*100,1);if(M.p>=1)M.on=false}
 const k=[M.w,M.on,M.p,M.on&&!calm?M.t:0].join();if(k===M.key)return;M.key=k;const p=M.p,cb=M.w==='C',q=sm(.1,.95,p),col=mix('#262322','#d07a42',q);let o=card2()+`<rect x="16" y="410" width="488" height="8" rx="4" fill="#c9b79a"/>`+`<rect x="62" y="336" width="96" height="74" rx="5" fill="#d9c3a3" stroke="${INK}" stroke-width="2"/>`+burner(110,254,M.on,M.t);
 if(cb){const a=6*Math.PI/180,R=(x,y)=>[90+(x-90)*Math.cos(a)-(y-160)*Math.sin(a),160+(x-90)*Math.sin(a)+(y-160)*Math.cos(a)],mp=R(296,160),cl=sm(.25,.75,p);
  o+=`<rect x="232" y="60" width="9" height="342" fill="#b7c2c9"/><rect x="192" y="400" width="90" height="10" rx="4" fill="#8a98a1"/>`+liqV(420,296,362,27,mix('#cfe7f3','#e6ebed',cl));if(cl>.1)for(let i=0;i<16;i++)o+=`<circle cx="${f1(400+hs(i)*40)}" cy="${f1(302+hs(i+30)*48)}" r="2.6" fill="#a9b5bc" opacity="${f1(cl)}"/>`;
  o+=pipe(`M${f1(mp[0])} ${f1(mp[1])}H420V334`)+tubeV(420,250,364,28)+tx(456,316,'石灰水',BL,15,'start')+(cl>.7?tx(420,392,'白くにごった',RC,15):'');
  o+=`<g transform="rotate(6 90 160)"><path d="M270 133H75A27 27 0 0 0 75 187H270Z" fill="#fff" opacity=".85"/><path d="M54 180Q104 142 172 187H75Q64 187 54 180Z" fill="${col}" stroke="#5f5148" stroke-width="2"/>${q<.8?Array.from({length:12},(_,i)=>`<circle cx="${f1(76+hs(i)*76)}" cy="${f1(176+hs(i+4)*8)}" r="2.6" fill="#0c0c0c" opacity="${f1(1-q)}"/>`).join(''):''}<path d="M274 133H75A27 27 0 0 0 75 187H274" fill="none" stroke="${INK}" stroke-width="3.5"/><rect x="270" y="129" width="26" height="62" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2.5"/><rect x="222" y="125" width="24" height="70" rx="5" fill="none" stroke="#8a98a1" stroke-width="6"/></g>`;
  if(M.on&&p>.08)o+=[0,1].map(i=>flow([R(88+i*32,170),R(100+i*30,150),R(264,152),mp,[420,mp[1]],[420,334]],8,M.t+i*1.6,'#5f7885')).join('')+tx(...R(180,122),'二酸化炭素','#5f7885',14);
  o+=tx(130,88,p<.1?'酸化銅と炭素の混合物（黒）':p<.95?'赤くなってきた':'赤い銅ができた',INK,16)}
 else{o+=`<path d="M40 140H480V196H40Z" fill="#fff"/><path d="M70 194Q116 160 176 194Z" fill="${col}" stroke="#5f5148" stroke-width="2"/>`;const n=Math.floor(sm(.2,.95,p)*13);for(let i=0;i<n;i++)o+=`<ellipse cx="${f1(330+hs(i)*120)}" cy="${i%3?190:146}" rx="6" ry="4.5" fill="#6bb9e6" stroke="#2f86bd" stroke-width="1.2"/>`;
  for(let i=0;i<16;i++){const u=(M.t*.16+hs(i))%1;o+=`<circle cx="${f1(26+u*460)}" cy="${f1(152+hs(i+5)*28)}" r="4" fill="#fff" stroke="${BL}" stroke-width="2"/>`}
  o+=`<path d="M40 138H480M40 198H480" stroke="${INK}" stroke-width="3.5"/>`+arr(14,120,64,120,BL,5)+tx(74,126,'水素を通す',BL,16,'start')+tx(130,88,p<.1?'酸化銅（黒）':p<.95?'赤くなってきた':'赤い銅ができた',INK,16)+(n>3?tx(400,226,'水滴がついた',BL,16):'')}
 $('kgr1').innerHTML=o;
 let a=card2()+morph(cb?QC:QH,p);const lt=(x,y,s,c)=>tx(x,y,s,c,16);
 if(p<.06)a+=lt(118,180,'酸化銅 CuO',INK)+lt(118,290,'酸化銅 CuO',INK)+(cb?lt(388,228,'炭素 C',INK):lt(348,170,'水素 '+fs('H2'),INK)+lt(348,280,'水素 '+fs('H2'),INK));
 if(p>.92)a+=lt(118,302,'銅 Cu が2個',INK)+(cb?lt(332,352,'二酸化炭素 '+fs('CO2'),INK):lt(436,250,'水 '+fs('H2O'),INK)+lt(436,340,'水 '+fs('H2O'),INK));
 a+=`<rect x="24" y="20" width="216" height="46" rx="12" fill="#e4eefb" stroke="${BL}" stroke-width="2.5"/><text x="132" y="50" text-anchor="middle" style="fill:${BL};font-size:17px;font-weight:900">酸素を失う ＝ 還元</text><rect x="272" y="20" width="226" height="46" rx="12" fill="#fde8eb" stroke="${RC}" stroke-width="2.5"/><text x="385" y="50" text-anchor="middle" style="fill:${RC};font-size:17px;font-weight:900">酸素と結びつく ＝ 酸化</text>`+(p>.06&&p<.92?arr(200,392,320,392,RC,6)+tx(260,376,'酸素が移る',RC,16):tx(260,400,p<=.06?'酸素 O の動きに注目しよう':'還元と酸化は、同時に起こる',OR,17));
 $('kgr2').innerHTML=a;sb();$('kgrgo').textContent=M.on?'止める':p>=1?'もう一度':'加熱する';$('kgrpo').textContent=Math.round(p*100)+'%';
 put('kgreq',(cb?'酸化銅 ＋ 炭素 → 銅 ＋ 二酸化炭素<br>2CuO ＋ C → 2Cu ＋ CO<sub>2</sub>':'酸化銅 ＋ 水素 → 銅 ＋ 水<br>CuO ＋ H<sub>2</sub> → Cu ＋ H<sub>2</sub>O'));
 put('kgrsay',p>=1?(cb?'黒い酸化銅が、赤い<b>銅</b>になりました。酸化銅は酸素をうばわれて<b>還元</b>され、炭素はその酸素と結びついて<b>酸化</b>され、二酸化炭素になりました。加熱後は、ゴム管をピンチコックで閉じます。空気が入って、<b>銅がまた酸化される</b>のを防ぐためです。':'黒い酸化銅が、赤い<b>銅</b>になりました。酸化銅は<b>還元</b>され、水素は<b>酸化</b>されて水になりました。右の図は、酸化銅2個分で表しています。'):`酸化物から<b>酸素をうばう</b>変化を<b>還元</b>といいます。銅よりも酸素と結びつきやすい${cb?'炭素':'水素'}が、酸化銅から酸素をうばいます。「加熱する」を押すか、バーを動かそう。`)};
animate($('kgr1'),step);
parts.reduction={get:()=>({w:M.w}),start:d=>{if(d)M.w=d.w;home();step(0)}};
}

/* ---- 9. 発熱と吸熱 ---- */
{
// [ボタン名, 変化のグラフ（分→温度差）, 発熱か, 式, 使われる所, 色]
const HX={kairo:['鉄粉＋活性炭＋食塩水',t=>48*(1-Math.exp(-t/2.2)),1,'鉄 ＋ 酸素 → 酸化鉄 など','<b>化学かいろ</b>のしくみです。鉄が空気中の酸素で酸化されるときの熱を使います。活性炭は酸素を集め、食塩水は反応を進みやすくします。','#cf2438'],lime:['酸化カルシウム＋水',t=>62*(1-Math.exp(-t/.8))*Math.exp(-t/34),1,'酸化カルシウム ＋ 水 → 水酸化カルシウム','<b>火を使わずに温める弁当</b>などに使われています。','#e0782a'],nh:['水酸化バリウム＋塩化アンモニウム',t=>-17*(1-Math.exp(-t/1.1))*Math.exp(-t/50),0,'水酸化バリウム ＋ 塩化アンモニウム<br>→ 塩化バリウム ＋ アンモニア ＋ 水','<b>アンモニア</b>が出るので、水でぬらしたろ紙をかぶせて吸着させます。','#1f6fd0'],cit:['炭酸水素ナトリウム＋クエン酸',t=>-9*(1-Math.exp(-t/1))*Math.exp(-t/50),0,'炭酸水素ナトリウム ＋ クエン酸<br>→ 二酸化炭素 ＋ 水 ＋ クエン酸ナトリウム','水を加えると、<b>二酸化炭素</b>のあわを出しながら冷たくなります。<b>簡易冷却パック</b>と同じ吸熱の反応です。','#1f8a4c']};
const M={x:'kairo',T:20,on:false,s:0,S:{},t:0,key:''},END=10;
const sb=btns('kghx',Object.entries(HX).map(([k,v])=>[k,v[0]]),()=>M.x,k=>{M.x=k;M.on=false;M.s=0;M.key=''});
$('kghgo').onclick=()=>{M.s=0;M.on=true;delete M.S[M.x]};$('kghre').onclick=()=>{M.S={};M.s=0;M.on=false;M.key=''};inp('kght',v=>{M.T=v;M.S={};M.s=0;M.on=false});
const step=dt=>{M.t+=dt;if(M.on){M.s=Math.min(END,M.s+dt*1.5);if(M.s>=END){M.on=false;M.S[M.x]=1}}
 const k=[M.x,M.T,M.on,M.s,Object.keys(M.S),M.on&&!calm?M.t:0].join();if(k===M.key)return;M.key=k;const[n,f,ex,eq,us]=HX[M.x],T=M.T+f(M.s),act=M.on,dn=M.s>=END,hc=ex?RC:BL;let o=card2();
 o+=`<path d="M120 200V330Q120 356 146 356H304Q330 356 330 330V200" fill="#fff"/><path d="M122 282H328V330Q328 354 304 354H146Q122 354 122 330Z" fill="${ex?mix('#d8d2c6','#ff9a6b',sm(0,45,f(M.s))):mix('#e2e8ea','#8cc4f5',sm(0,16,-f(M.s)))}"/>`;
 for(let i=0;i<40;i++)o+=`<circle cx="${f1(134+hs(i)*182)}" cy="${f1(290+hs(i+40)*56)}" r="4" fill="${M.x==='kairo'?i%2?'#4b545a':'#222':i%2?'#fff':'#eef0ea'}" stroke="#8c9aa3" stroke-width=".8"/>`;
 if(act&&(M.x==='nh'||M.x==='cit'))for(let i=0;i<12;i++){const u=(M.t*.7+hs(i))%1;o+=`<circle cx="${f1(140+hs(i+7)*170)}" cy="${f1(290-u*110)}" r="5" fill="#fff" stroke="${GY}" stroke-width="2" opacity="${f1(1-u)}"/>`}
 if(act&&M.x==='lime')for(let i=0;i<6;i++){const u=(M.t*.5+i/6)%1;o+=`<path d="M${140+i*32} ${f1(270-u*100)}q10 -14 0 -28t0 -28" fill="none" stroke="#c3d2da" stroke-width="5" stroke-linecap="round" opacity="${f1(1-u)}"/>`}
 o+=`<path d="M120 196V330Q120 356 146 356H304Q330 356 330 330V196" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`+(M.x==='nh'?`<path d="M108 192Q225 172 342 192L336 206Q225 188 114 206Z" fill="#dff0fa" stroke="${INK}" stroke-width="2"/>`+tx(118,176,'ぬらしたろ紙',GY,14):'');
 // 温度計
 const tt=v=>310-(v+10)/110*210;o+=`<rect x="236" y="76" width="22" height="250" rx="11" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="247" cy="322" r="17" fill="${RC}" stroke="${INK}" stroke-width="3"/><rect x="243" y="${f1(tt(T))}" width="8" height="${f1(320-tt(T))}" fill="${RC}"/>`+pill(247,52,T.toFixed(0)+'℃',hc,24);
 if(M.s>0){const g=act?Math.sin(M.t*4)*5:0;for(const[x,s]of[[352,1],[98,-1]])for(const y of[236,276,316])o+=ex?arr(x,y,x+s*(52+g),y,RC,7):arr(x+s*(56+g),y,x+s*4,y,BL,7);o+=tx(437,384,ex?'まわりへ熱を出す':'まわりから熱をうばう',hc,16)}
 $('kgh1').innerHTML=o+tx(225,392,n,INK,n.length>13?14:16);
 const g=axes(66,46,424,320,10,100,2,20,'時間（分）','温度（℃）',-20,0);let a=card2()+g.o;a+=ln(66,g.Y(M.T),490,g.Y(M.T),GY,2,'stroke-dasharray="7 7"');
 const cv=(h,e)=>{let d='';for(let i=0;i<=60;i++){const x=e*i/60;d+=(i?'L':'M')+f1(g.X(x))+' '+f1(g.Y(M.T+HX[h][1](x)))}return`<path d="${d}" fill="none" stroke="${HX[h][5]}" stroke-width="5" stroke-linejoin="round" ${h===M.x?'':'opacity=".45"'}/>`};
 for(const h in M.S)if(h!==M.x||!M.on)a+=cv(h,END);if(M.s>0){a+=cv(M.x,M.s)+`<circle cx="${f1(g.X(M.s))}" cy="${f1(g.Y(T))}" r="8" fill="${HX[M.x][5]}" stroke="#fff" stroke-width="2.5"/>`}
 $('kgh2').innerHTML=a+tx(484,g.Y(M.T)-9,'はじめの温度',GY,13,'end');sb();$('kghgo').disabled=M.on;$('kghto').textContent=M.T+'℃';
 put('kgheq',eq);put('kghsay',(dn||M.S[M.x]?`温度が<b>${ex?'上がった':'下がった'}</b>ので、${ex?'熱を出す<b>発熱反応</b>':'まわりから熱をうばう<b>吸熱反応</b>'}です。`:act?'温度計とグラフを見よう。':'温度は上がる？ 下がる？ 予想できたら「混ぜる」を押そう。')+(dn||M.S[M.x]?us+'ほかの組み合わせも試して、グラフをくらべよう。（温度は目安です）':''))};
animate($('kgh1'),step);
parts.heatchem={get:()=>({x:M.x,T:M.T}),start:d=>{if(d){M.x=d.x;M.T=d.T}M.S={};M.s=0;M.on=false;M.key='';setv('kght',M.T,1);step(0)}};
}

/* ---- 10. 質量保存の法則 ---- */
{
const WX={gas:['気体が<br>できる',-.52,'炭酸水素ナトリウム ＋ 塩酸<br>→ 塩化ナトリウム ＋ 水 ＋ 二酸化炭素'],ppt:['沈殿が<br>できる',0,'硫酸 ＋ 水酸化バリウム → 硫酸バリウム ＋ 水'],burn:['密閉して<br>燃やす',.38,'鉄 ＋ 酸素 → 酸化鉄']};
const M={x:'gas',cy:0,ct:0,r:0,go:false,p:0,e:0,v:'app',rp:0,t:0,key:''},W0=90;
const home=()=>{Object.assign(M,{cy:0,ct:0,r:0,go:false,p:0,e:0,rp:0,key:''});setv('kgwp',0,1)};
const sb=btns('kgwx',Object.entries(WX).map(([k,v])=>[k,v[0]]),()=>M.x,k=>{M.x=k;home()}),sv=btns('kgwv',[['app','装置'],['atom','原子で見る']],()=>M.v,k=>{M.v=k;M.key=''});
const open=()=>M.cy<-22;
$('kgwgo').onclick=()=>{M.go=true};$('kgwlid').onclick=()=>{M.ct=open()?0:-76};$('kgwre').onclick=home;inp('kgwp',v=>{M.rp=v});
$('kgw1').innerHTML='<g></g>'+hit('kgwh',48);
// 開けたふたは、はかりの上に置く（r：0＝びんの上、1＝はかりの上）
let back=false;const LX=404,LY=311,lid=()=>{const u=M.r*M.r*(3-2*M.r);return[X+(LX-X)*u,110+M.cy+(LY-110-M.cy)*u-Math.sin(u*Math.PI)*34]};
dragOn('kgw1','kgwh',p=>{if(back)return;M.ct=null;M.cy=clamp(p.y-M.gy,-90,0)},p=>{back=M.r>.02;if(back)M.ct=0;M.gy=p.y-M.cy},()=>{if(!back)M.ct=M.cy<-38?-76:0});
const X=260,app=()=>{const p=M.p,m=W0+WX[M.x][1]*M.e;let o=card();
 o+=`<rect x="130" y="350" width="312" height="84" rx="14" fill="#e3eaee" stroke="${INK}" stroke-width="3"/><rect x="160" y="337" width="282" height="13" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2.5"/><rect x="176" y="364" width="168" height="56" rx="8" fill="#23343c"/><text x="260" y="403" text-anchor="middle" style="fill:#c9f27a;font-size:32px;font-weight:900">${m.toFixed(2)} g</text>`;
 o+=`<path d="M${X-24} 116V150Q${X-74} 160 ${X-74} 206V318Q${X-74} 336 ${X-56} 336H${X+56}Q${X+74} 336 ${X+74} 318V206Q${X+74} 160 ${X+24} 150V116" fill="#fff"/>`;
 if(M.x!=='burn'){const mxd=sm(.05,.3,p),tl=mxd*62,lv=286-10*mxd;
  o+=`<path d="M${X-72} ${lv}H${X+72}V318Q${X+72} 334 ${X+56} 334H${X-56}Q${X-72} 334 ${X-72} 318Z" fill="${M.x==='ppt'?mix('#dcecf4','#f7f5ef',sm(.2,.6,p)):'#dcecf4'}"/>`;
  if(M.x==='ppt'&&p>.2)for(let i=0;i<60;i++){const u=sm(.2+hs(i)*.3,.7+hs(i)*.3,p);o+=`<circle cx="${f1(X-64+hs(i+3)*128)}" cy="${f1(292+hs(i+8)*18+u*(30-hs(i+8)*18-hs(i+13)*14))}" r="3.6" fill="#fff" stroke="#9aa9b2" stroke-width="1.2" opacity="${f1(sm(.2,.4,p))}"/>`}
  o+=`<g transform="translate(-22 0) rotate(${f1(tl)} ${X-6} 326)"><path d="M${X-18} 246V318a12 12 0 0 0 24 0V246" fill="#fff" fill-opacity=".6" stroke="${INK}" stroke-width="2.5"/>${mxd<.6?M.x==='gas'?`<path d="M${X-16} 296q10 -10 20 0V318a10 10 0 0 1 -20 0Z" fill="#fff" stroke="#8c9aa3" stroke-width="2"/>`:`<path d="M${X-16} 264H${X+4}V318a10 10 0 0 1 -20 0Z" fill="#cfe0ea"/>`:''}</g>`;
  if(M.x==='gas'&&p>.12){const n=p<1?18:0;for(let i=0;i<n;i++){const u=(M.t*.9+hs(i))%1;o+=`<circle cx="${f1(X-60+hs(i+6)*120)}" cy="${f1(326-u*44)}" r="4" fill="#fff" stroke="#5f7885" stroke-width="2"/>`}
   const N=Math.round(sm(.12,1,p)*26);for(let i=0;i<N;i++){const out=hs(i+2)<M.e*.98,x=X-62+hs(i+11)*124,y=182+hs(i+17)*84;if(!out)o+=`<circle cx="${f1(clamp(x+Math.sin(M.t*1.3+i)*4,X-64,X+64))}" cy="${f1(y+Math.cos(M.t*1.1+i)*4)}" r="4.5" fill="#5f7885"/>`;else if(M.e<.99){const u=(M.t*.6+hs(i+5))%1;o+=`<circle cx="${f1(X+(hs(i+4)-.5)*(30+u*90))}" cy="${f1(150-u*110)}" r="4.5" fill="#5f7885" opacity="${f1(1-u)}"/>`}}}}
 else{const c=sm(.15,.9,p),hot=p>.1&&p<.95,g=.6+Math.sin(M.t*20)*.2;if(hot)o+=`<circle cx="${X}" cy="280" r="50" fill="#ffb13d" opacity="${f1(g*.6)}"/>`;for(let i=0;i<30;i++)o+=`<path d="M${f1(X-50+hs(i)*80)} ${f1(270+hs(i+9)*42)}q8 ${f1(-12+hs(i+3)*20)} 14 0t13 ${f1(hs(i+6)*8-4)}" fill="none" stroke="${hot&&hs(i+2)<g?'#ff5a24':mix('#8f9ba3','#33363a',c)}" stroke-width="2.8" stroke-linecap="round"/>`;
  const N=22,left=Math.round(N*(1-c));for(let i=0;i<N;i++){const inside=i<left;if(inside||M.e>0&&(i-left)/(N-left||1)<M.e){const nw=!inside&&M.e<1,u=nw?(M.t*.7+hs(i))%1:1;const x=X-60+hs(i+21)*120,y=180+hs(i+31)*74;o+=`<circle cx="${f1(nw?X+(x-X)*u:x+Math.sin(M.t*1.3+i)*4)}" cy="${f1(nw?96+(y-96)*u:y)}" r="4.5" fill="${inside?'#e8505f':'#8fb4c8'}"/>`}}
  o+=ln(X-10,150,X-10,262,'#8a98a1',4)+ln(X+10,150,X+10,262,'#8a98a1',4)}
 o+=`<path d="M${X-24} 116V150Q${X-74} 160 ${X-74} 206V318Q${X-74} 336 ${X-56} 336H${X+56}Q${X+74} 336 ${X+74} 318V206Q${X+74} 160 ${X+24} 150V116" fill="none" stroke="${INK}" stroke-width="4"/>`;
 const[lx,cy]=lid();o+=`<rect x="${f1(lx-32)}" y="${f1(cy)}" width="64" height="26" rx="6" fill="${OR}" stroke="${INK}" stroke-width="3"/>`+(M.cy===0&&!M.go?`<path d="M${X+48} 128v-32m-9 9l9 -10l9 10" stroke="${OR}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:'')+(M.r>.5?tx(lx,cy+19,'ふた',OR,14):tx(lx+40,cy+20,'ふた',OR,15,'start'));
 const T=(y,s,c)=>tx(478,y,s,c,16);
 if(M.x==='gas')o+=p>=1?(M.e>.5?T(230,'気体が外へ',RC)+T(252,'出ていった',RC):T(230,'気体は容器の',INK)+T(252,'中にある',INK)):T(318,'うすい塩酸',BL)+(p<.1?T(258,'炭酸水素',INK)+T(278,'ナトリウム',INK):'');
 if(M.x==='ppt')o+=p>=1?T(310,'白い沈殿',INK):T(300,'水酸化バリウム水溶液',BL)+(p<.1?T(262,'うすい硫酸',INK):'');
 if(M.x==='burn')o+=p>=1?(M.e>.5?T(230,'空気が中へ',RC)+T(252,'入ってきた',RC):T(230,'酸素が減った分、',INK)+T(252,'鉄が重くなった',INK)):T(230,'酸素',RC)+T(290,'スチールウール',INK);
 return o};
const AG={gas:[['Na',70,140,90,120],['H',230,198,310,308],['C',160,150,480,170],['O',124,162,344,284],['O',160,104,532,170],['O',198,170,428,170],['H',420,150,378,308],['Cl',462,150,150,120]],
 ppt:[['S',110,150,140,200],['O',64,150,94,200],['O',156,150,186,200],['O',110,104,140,154],['O',110,196,140,246],['H',50,112,356,128],['H',170,112,416,128],['Ba',420,150,206,146],['O',366,150,386,100],['H',330,150,356,284],['O',474,150,386,256],['H',510,150,416,284]],
 burn:[['Fe',90,130,250,140],['Fe',90,200,310,196],['Fe',152,165,370,140],['O',400,130,250,200],['O',456,130,310,136],['O',400,230,370,200],['O',456,230,310,256]]};
const LB={gas:[[[130,250,'炭酸水素ナトリウム'],[440,210,'塩酸']],[[120,182,'塩化ナトリウム'],[344,350,'水'],[480,220,'二酸化炭素']]],ppt:[[[110,250,'硫酸'],[420,210,'水酸化バリウム']],[[160,300,'硫酸バリウム（沈殿）'],[386,170,'水'],[386,326,'水']]],burn:[[[120,256,'鉄'],[428,184,'酸素'],[428,284,'酸素']],[[310,312,'酸化鉄']]]};
const atomv=()=>{const p=M.rp/100;let o=card()+morph(AG[M.x],p);if(p<.06)LB[M.x][0].forEach(([x,y,s])=>o+=tx(x,y,s,INK,17));if(p>.92)LB[M.x][1].forEach(([x,y,s])=>o+=tx(x,y,s,INK,17));return o+tx(310,404,p<.06?'バーを右へ動かそう':p>.92?'原子の種類と数は同じ → 質量も同じ':'原子の組み合わせだけが変わる',OR,18)};
const step=dt=>{M.t+=dt;{const rt=M.ct===-76&&M.cy<=-75.6?1:0;M.r=calm?rt:rt?Math.min(1,M.r+dt/.7):M.ct===0||M.ct===null?Math.max(0,M.r-dt/.5):M.r}if(M.ct!==null&&!(M.ct===0&&M.r>0)){M.cy=calm?M.ct:ease(M.cy,M.ct,dt,8);if(Math.abs(M.cy-M.ct)<.4)M.cy=M.ct}if(M.go&&M.p<1)M.p=Math.min(1,M.p+dt/4);if(open()&&M.p>.15&&M.e<sm(.15,1,M.p)&&M.v==='app')M.e=Math.min(sm(.15,1,M.p),M.e+dt/2);
 const mov=!calm&&M.v==='app'&&(M.x!=='ppt'||M.go&&M.p<1),k=[M.x,f1(M.cy),M.r,M.p,M.e,M.v,M.rp,M.go,mov?M.t:0].join();if(k===M.key)return;M.key=k;const ap=M.v==='app',d=M.p>=1,m=W0+WX[M.x][1]*M.e;
 $('kgw1').firstChild.innerHTML=ap?app():atomv();at('kgwh',lid()[0],lid()[1]+12,ap?50:0);sb();sv();$('kgwgo').disabled=M.go||!ap;$('kgwlid').disabled=!ap;$('kgwlid').textContent=open()?'ふたを閉める':'ふたを開ける';$('kgwpw').hidden=ap;$('kgwcell').hidden=!ap;$('kgwpo').textContent=M.rp+'%';
 cellsV('kgwcell',[['反応前',W0.toFixed(2)+' g'],['今',m.toFixed(2)+' g']]);put('kgweq',WX[M.x][2]);
 put('kgwsay',!ap?'化学変化では、原子の<b>組み合わせ</b>は変わりますが、原子の<b>種類と数</b>は変わりません。だから、反応の前後で全体の質量は変わりません。これを<b>質量保存の法則</b>といいます。':
 !d?(M.go?'反応しています。はかりの値に注目しよう。':'反応させると、はかりの値は増える？ 減る？ 変わらない？ 予想してから「反応させる」を押そう。'):
 M.x==='ppt'?'水にとけない白い<b>沈殿</b>ができましたが、質量は同じです。出入りする物質がないので、<b>ふたを開けていても</b>変わりません。':
 M.x==='gas'?(M.e>.3?`発生した<b>二酸化炭素が空気中へ出ていった</b>ので、その分だけ軽くなりました。出ていった気体もふくめると、全体の質量は変わっていません。${open()?'':'ふたを閉めても、出ていった気体はもどりません。'}`:'<b>密閉</b>してあるので、気体ができても質量は変わりません。では、<b>ふたを開ける</b>と、どうなるかな？'):
 M.e>.3?'使われた酸素の分だけ、<b>外の空気が入ってきて</b>重くなりました。はじめからふたを開けて燃やしたときも、結びついた酸素の分だけ重くなります。':'<b>密閉</b>してあるので、燃えても質量は変わりません。鉄は重くなりましたが、その分、中の酸素が減っています。<b>ふたを開ける</b>と、どうなるかな？')};
animate($('kgw1'),step);
parts.massconserve={get:()=>({x:M.x}),start:d=>{if(d)M.x=d.x;M.v='app';home();step(0)}};
}

/* ---- 11. 結びつく質量の割合 ---- */
{
const SM={Cu:['銅','酸化銅',.4,1/4,'#d07a42','#2d2826','4：1',OR],Mg:['マグネシウム','酸化マグネシウム',.3,2/3,'#aab5bc','#ffffff','3：2',BL]},FR=[0,.6,.86,1,1];
const M={m:'Cu',a:2,n:0,p:1,y:'ox',P:{Cu:{},Mg:{}},t:0,key:''};
const again=()=>{M.n=0;M.p=1;M.key=''};
const sb=btns('kgsm',[['Cu','銅'],['Mg','マグネシウム']],()=>M.m,k=>{M.m=k;again()}),sy=btns('kgsy',[['ox','縦：結びついた酸素'],['pr','縦：できた酸化物']],()=>M.y,k=>{M.y=k;M.key=''});
$('kgsgo').onclick=()=>{if(M.p<1)return;if(M.n>=4)again();else{M.n++;M.p=0}};$('kgsre').onclick=()=>{M.P={Cu:{},Mg:{}};again()};inp('kgsa',v=>{M.a=v;again()});
const step=dt=>{M.t+=dt;if(M.p<1){M.p=Math.min(1,M.p+dt/1.6);if(M.p>=1&&M.n===4)M.P[M.m][M.a]=1}
 const k=[M.m,M.a,M.n,M.p,M.y,JSON.stringify(M.P),M.p<1&&!calm?M.t:0].join();if(k===M.key)return;M.key=k;const[n,on,st,ra,c0,c1,rt,lc]=SM[M.m],w=st*M.a,full=w*ra,fr=M.n?FR[M.n-1]+(FR[M.n]-FR[M.n-1])*sm(0,1,M.p):0,ox=full*fr,X=120;let o=card2();
 o+=`<path d="M52 226H188M66 226L44 408M174 226L196 408" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`+burner(X,300,M.p<1,M.t)+(M.p<1?`<circle cx="${X}" cy="196" r="56" fill="#ff8a3d" opacity=".22"/>`:'')+`<path d="M58 202H182Q174 224 156 224H84Q66 224 58 202Z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${X-34-M.a*3} 203Q${X} ${184-M.a*5} ${X+34+M.a*3} 203Z" fill="${mix(c0,c1,fr)}" stroke="#5f5148" stroke-width="2"/>`;
 o+=`<rect x="40" y="84" width="160" height="54" rx="10" fill="#23343c"/><text x="120" y="121" text-anchor="middle" style="fill:#c9f27a;font-size:28px;font-weight:900">${(w+ox).toFixed(2)} g</text>`+tx(120,70,'皿の上の物質の質量',INK,14);
 // 加熱の回数と質量
 const g1=axes(286,84,210,270,4,+(w+full*1.15).toFixed(3),1,99,'加熱した回数（回）','',w-full*.12);o+=g1.o+tx(391,60,'質量の変わり方',INK,16);o+=ln(286,g1.Y(w),496,g1.Y(w),GY,2,'stroke-dasharray="6 6"')+tx(490,g1.Y(w)-8,w.toFixed(2)+' g',GY,14,'end');let d='';for(let i=0;i<=M.n;i++){const v=i===M.n?fr:FR[i];d+=(i?'L':'M')+f1(g1.X(i<M.n||M.p>=1?i:i-1+M.p))+' '+f1(g1.Y(w+full*v))}o+=`<path d="${d}" fill="none" stroke="${lc}" stroke-width="4"/>`;for(let i=0;i<=M.n;i++)if(i<M.n||M.p>=1)o+=`<circle cx="${f1(g1.X(i))}" cy="${f1(g1.Y(w+full*FR[i]))}" r="7" fill="${lc}" stroke="#fff" stroke-width="2"/>`;
 if(M.n===4&&M.p>=1)o+=tx(490,g1.Y(w)-36,'もう増えない（'+(w+full).toFixed(2)+' g）',RC,15,'end');
 $('kgs1').innerHTML=o.replace(/<text[^>]*>[\d.]+<\/text>(?=<path d="M286 84V)/,'');
 const pr=M.y==='pr',g=axes(70,50,420,300,2,pr?2.5:1.2,.4,pr?.5:.2,'金属の質量（g）',pr?'できた酸化物の質量（g）':'結びついた酸素の質量（g）');let a=card2()+g.o,tot=0;
 for(const q of['Mg','Cu']){const S=SM[q],I=Object.keys(M.P[q]).map(Number);tot+=I.length;const v=x=>pr?x*(1+S[3]):x*S[3],mx=S[2]*5;if(I.length>=2)a+=ln(g.X(0),g.Y(0),g.X(mx),g.Y(v(mx)),S[7],4)+(I.length?tx(g.X(mx)-(q==='Cu'&&pr?2:12),g.Y(v(mx))-(q==='Cu'&&pr?-48:14),S[0],S[7],16,q==='Cu'?'end':'end'):'');for(const i of I)a+=`<circle cx="${f1(g.X(S[2]*i))}" cy="${f1(g.Y(v(S[2]*i)))}" r="9" fill="${S[7]}" stroke="#fff" stroke-width="2.5"/>`}
 if(!tot)a+=tx(280,200,'質量が増えなくなると、点が打たれます',OR,17);
 $('kgs2').innerHTML=a;sb();sy();const dn=M.n===4&&M.p>=1;$('kgsgo').disabled=M.p<1;$('kgsgo').textContent=dn?'新しい金属でやり直す':`加熱する（${Math.min(4,M.p<1?M.n:M.n+1)}回目）`;$('kgsao').textContent=w.toFixed(1)+' g';
 cells('kgscell',[[n,w.toFixed(2)+' g'],['結びついた酸素',ox.toFixed(2)+' g'],[M.m==='Mg'?'酸化Mg':on,dn?(w+full).toFixed(2)+' g':'—'],['金属：酸素',dn?rt:'？']]);
 const np=Object.keys(M.P[M.m]).length;
 put('kgssay',dn?`${n} ${w.toFixed(1)} g には、酸素が <b>${full.toFixed(2)} g</b> までしか結びつきません。比は <b>${n}：酸素＝${rt}</b> です。${np<2?'金属の質量を変えて、もう1つ点を打とう。':`点は<b>原点を通る直線</b>にのります。結びつく酸素の質量は、金属の質量に<b>比例</b>しています。${Object.keys(M.P[M.m==='Cu'?'Mg':'Cu']).length?'':'もう1つの金属でも試そう。'}`}`:M.n?'まだ酸素と結びついていない金属が残っているかもしれません。質量が<b>増えなくなるまで</b>、くり返し加熱しよう。':'金属の質量を決めて、「加熱する」を押そう。加熱するたびに、結びついた酸素の分だけ質量が増えます。')};
animate($('kgs1'),step);
parts.massratio={get:()=>({m:M.m,q:M.a,v:M.y}),start:d=>{if(d){M.m=d.m;M.a=d.q;M.y=d.v}M.P={Cu:{},Mg:{}};again();setv('kgsa',M.a,1);step(0)}};
}

/* ---- 12. 反応で余る物質 ---- */
{
// [Aの名前, Bの名前, Aの1組の質量, Bの1組の質量, 式, できる物]
const LM={Cu:['銅','酸素',.4,.1,'2Cu ＋ O<sub>2</sub> → 2CuO','酸化銅'],Mg:['マグネシウム','酸素',.3,.2,'2Mg ＋ O<sub>2</sub> → 2MgO','酸化マグネシウム'],C:['酸化銅','炭素',2,.15,'2CuO ＋ C → 2Cu ＋ CO<sub>2</sub>','銅']};
// g：グラフを一度出したか、ga・gb：グラフで使う量（なめらかに追いかける）
const M={m:'Cu',a:2,b:3,on:false,p:0,g:false,ga:2,gb:3,key:''};
const back=()=>{M.on=false;M.p=0;M.g=false};
const sb=btns('kglm',[['Cu','銅と酸素'],['Mg','マグネシウムと酸素'],['C','酸化銅と炭素']],()=>M.m,k=>{M.m=k;back()});
$('kglgo').onclick=()=>{M.on=!M.on};inp('kgla',v=>{M.a=v});inp('kglb',v=>{M.b=v});
const calc=(m,a,b)=>{const[,,wa,wb]=LM[m],u=Math.min(a,b),co=u*.55,A=(a-u)*wa,B=(b-u)*wb;return{u,A,B,pr:m==='C'?u*1.6:u*(wa+wb),co,solid:m==='C'?A+B+u*1.6:0}};
const step=dt=>{const to=M.on?1:0;if(M.p!==to)M.p=calm?to:clamp(M.p+(to?dt:-dt*2)/1.8,0,1);if(M.p>=1)M.g=true;for(const[u,v]of[['ga','a'],['gb','b']]){M[u]=calm||!M.g?M[v]:ease(M[u],M[v],dt,10);if(Math.abs(M[u]-M[v])<.004)M[u]=M[v]}const k=[M.m,M.a,M.b,M.p,M.on,M.g,M.ga,M.gb].join();if(k===M.key)return;M.key=k;const[an,bn,wa,wb,eq,pn]=LM[M.m],R=calc(M.m,M.a,M.b),cm=M.m==='C',p=M.p,dn=p>=1,K=.68;let o=card2();
 const yy=i=>88+i*52,mv=(s,x0,x1,y)=>{const q=sm(.1,.9,p);o+=atom(s,x0+(x1-x0)*q,y-Math.sin(q*Math.PI)*(s==='O'?10:0),K)};
 for(let i=0;i<6;i++){const y=yy(i),r=i<R.u,y1=y;
  if(i>=R.u&&dn&&(i<M.a||i<M.b)){const A=i<M.a;o+=`<rect x="${A?18:cm?322:308}" y="${y-25}" width="${A?cm?188:112:cm?56:112}" height="50" rx="14" fill="#fff3d6" stroke="${OR}" stroke-width="3" stroke-dasharray="7 5"/>`+tx(A?cm?224:148:cm?392:434,y+6,'余り',OR,17,'start')}
  if(cm){if(i<M.a){mv('Cu',42,r?52:42,y);mv('O',82,r?300:82,y);mv('Cu',138,r?94:138,y);mv('O',178,r?372:178,y)}if(i<M.b)mv('C',350,r?336:350,y)}
  else{if(i<M.a){mv(M.m,48,r?150:48,y);mv(M.m,94,r?238:94,y)}if(i<M.b){mv('O',344,r?189:344,y);mv('O',384,r?277:384,y)}}}
 o+=tx(cm?110:72,46,p<.5?an:cm?'銅':'',INK,17)+tx(cm?350:364,46,p<.5?bn:cm?'二酸化炭素':'',INK,17)+(p>=.5&&!cm?tx(214,46,pn,INK,17):'')+tx(260,410,dn?R.A>1e-6?`${an}が余った`:R.B>1e-6?`${bn}が余った`:'ちょうど反応した！':'反応させると、何が余るかな？',dn&&Math.abs(R.A)+Math.abs(R.B)<1e-6?GR:OR,18);
 $('kgl1').innerHTML=o;
 // グラフ
 const N=6,A0=M.a*wa,G0=M.ga*wa,mxB=wb*6,Yv=b=>{const c=calc(M.m,M.ga,b);return cm?c.solid:c.pr},top=cm?G0*1.1:4*(wa+wb)*1.05,bot=cm?G0*.7:0,g=axes(74,54,410,290,mxB,top,wb,cm?99:.5,`加えた${bn}の質量（g）`,cm?'加熱後に残った固体の質量（g）※0からではない':`できた${pn}の質量（g）`,bot);let a=card2()+(cm?g.o.replace(/<text x="66\.0"[^>]*>[\d.]+<\/text>/,''):g.o);
 let d='';for(let i=0;i<=60;i++){const b=i/10;d+=(i?'L':'M')+f1(g.X(b*wb))+' '+f1(g.Y(Yv(b)))}if(M.g)a+=`<path d="${d}" fill="none" stroke="${cm?RC:BL}" stroke-width="5" stroke-linejoin="round"/>`;
 if(M.g){const x=g.X(M.ga*wb),y=g.Y(Yv(M.ga));a+=ln(x,y,x,344,OR,3,'stroke-dasharray="7 6"')+ln(74,y,x,y,OR,3,'stroke-dasharray="7 6"')+tx(cm?x+(x>370?-10:10):x,cm?y+26:y-16,'ちょうど反応',OR,16,cm?(x>370?'end':'start'):undefined);if(cm)a+=tx(66,y+5,(G0*.8).toFixed(1),INK,13,'end')+tx(66,g.Y(G0)+5,G0.toFixed(1),INK,13,'end')}
 if(M.g)a+=`<circle cx="${f1(g.X(M.gb*wb))}" cy="${f1(g.Y(Yv(M.gb)))}" r="10" fill="${INK}" stroke="#fff" stroke-width="3"/>`;else a+=tx(280,200,'反応させると、グラフが出ます',OR,17);
 $('kgl2').innerHTML=a;sb();$('kglgo').textContent=M.on?'反応の前にもどす':'反応させる';$('kglan').textContent=an+'の質量';$('kglbn').textContent=bn+'の質量';const F=v=>v.toFixed(cm?2:1);$('kglao').textContent=F(A0)+' g';$('kglbo').textContent=F(M.b*wb)+' g';
 cells('kglcell',cm?[['できた銅',dn?R.pr.toFixed(2)+' g':'？'],['二酸化炭素',dn?R.co.toFixed(2)+' g':'？'],['余った酸化銅',dn?R.A.toFixed(2)+' g':'？'],['余った炭素',dn?R.B.toFixed(2)+' g':'？']]:[[M.m==='Mg'?'酸化Mg':pn,dn?R.pr.toFixed(1)+' g':'？'],['余った'+(M.m==='Mg'?'Mg':an),dn?R.A.toFixed(1)+' g':'？'],['余った酸素',dn?R.B.toFixed(1)+' g':'？'],['反応前の合計',(A0+M.b*wb).toFixed(1)+' g']]);
 put('kgleq',eq);
 put('kglsay',!dn?(cm?'酸化銅 4.0 g とちょうど反応する炭素は <b>0.30 g</b> です。酸化銅が6.0 g なら、炭素は何g必要かな？':`${an}と酸素は、いつも <b>${M.m==='Cu'?'4：1':'3：2'}</b> の質量の比で結びつきます。何が何g余るか、計算してから反応させよう。`):M.a===M.b?`どちらも余りません。${an} ${F(A0)} g と${bn} ${F(M.b*wb)} g が、<b>ちょうど反応する量</b>です。グラフでは、折れ曲がる点になります。`:M.a>M.b?`${bn}が<b>先になくなった</b>ので、反応が止まり、${an}が <b>${R.A.toFixed(cm?2:1)} g</b> 余りました。${bn}を増やすと、もっと反応します。`:`${an}が<b>先になくなった</b>ので、反応が止まり、${bn}が <b>${R.B.toFixed(cm?2:1)} g</b> 余りました。これ以上${bn}を増やしても、できる${pn}の質量は<b>増えません</b>。`)};
animate($('kgl1'),step);
parts.leftover={get:()=>({m:M.m,q:M.a,r:M.b}),start:d=>{if(d){M.m=d.m;M.a=d.q;M.b=d.r}back();M.key='';setv('kgla',M.a,1);setv('kglb',M.b,1);step(0)}};
}
}
