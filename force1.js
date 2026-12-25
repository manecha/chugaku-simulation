// 理科：力のはたらき（中1）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#8a9aa3',DEG=Math.PI/180,f1=v=>v.toFixed(1),rd=v=>Math.round(v);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
// 力の矢印
const arw=(x1,y1,x2,y2,c,w=8)=>{const d=Math.hypot(x2-x1,y2-y1);if(d<3)return'';const u=(x2-x1)/d,v=(y2-y1)/d,h=Math.min(22,d*.6),b=h*.55,bx=x2-u*h,by=y2-v*h;return ln(x1,y1,bx,by,c,w)+`<path d="M${f1(x2)} ${f1(y2)}L${f1(bx-v*b)} ${f1(by+u*b)}L${f1(bx+v*b)} ${f1(by-u*b)}Z" fill="${c}"/>`};
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=28)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const grid=(s,x0=10,y0=10,x1=610,y1=440,c='#dde7ec')=>{let d='';for(let x=x0;x<=x1;x+=s)d+=`M${x} ${y0}V${y1}`;for(let y=y0;y<=y1;y+=s)d+=`M${x0} ${y}H${x1}`;return`<path d="${d}" stroke="${c}" stroke-width="1.2"/>`};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('')),rows=(id,a)=>put(id,a.map(([k,v,s])=>`<div${s?` style="${s}"`:''}><span>${k}</span><b>${v}</b></div>`).join(''));
const n2=v=>+v.toFixed(2),ok=b=>b?'<span style="color:#1f8a4c">○</span>':'<span style="color:#cf2438">×</span>',tw=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};
const dirW=(dx,dy)=>{if(Math.hypot(dx,dy)<1e-6)return'—';const a=(Math.atan2(-dy,dx)/DEG+360)%360;return['右向き','右上向き','上向き','左上向き','左向き','左下向き','下向き','右下向き'][rd(a/45)%8]};
const hand=(x,y)=>`<g transform="translate(${f1(x)} ${f1(y)})"><circle r="15" fill="#ffe0c2" stroke="${INK}" stroke-width="3"/><path d="M-9 -4h18M-9 3h18" stroke="#d9a77a" stroke-width="2.5"/></g>`;

// 箱の動き（2次元の剛体）。長さは px、力は N、100px ＝ 1m
const rigid=o=>Object.assign({x:0,y:0,a:0,vx:0,vy:0,w:0},o,{I:o.m*(o.W*o.W+o.H*o.H)/12});
const toW=(b,lx,ly)=>{const c=Math.cos(b.a),s=Math.sin(b.a);return[b.x+lx*c-ly*s,b.y+lx*s+ly*c]},toL=(b,x,y)=>{const c=Math.cos(b.a),s=Math.sin(b.a),dx=x-b.x,dy=y-b.y;return[dx*c+dy*s,-dx*s+dy*c]};
const velAt=(b,x,y)=>[b.vx-b.w*(y-b.y),b.vy+b.w*(x-b.x)];
const push=(f,b,x,y,fx,fy)=>{f[0]+=fx;f[1]+=fy;f[2]+=(x-b.x)*fy-(y-b.y)*fx};
const move=(b,f,h,dl=.4,da=.8)=>{b.vx+=f[0]/b.m*100*h;b.vy+=f[1]/b.m*100*h;b.w+=100*f[2]/b.I*h;b.vx*=1-dl*h;b.vy*=1-dl*h;b.w*=1-da*h;b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.w*h};
// 床とかべ：めりこんだ角を押し返す（まさつもつける）
const walls=(b,f,L,R,T,B)=>{for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const[x,y]=toW(b,sx*b.W/2,sy*b.H/2),[vx,vy]=velAt(b,x,y);
 for(const[p,nx,ny]of[[y-B,0,-1],[T-y,0,1],[x-R,-1,0],[L-x,1,0]]){if(p<=0)continue;const vn=vx*nx+vy*ny,Fn=Math.max(0,4*p-.08*vn),vt=-vx*ny+vy*nx,Ft=-clamp(vt*.05,-.6*Fn,.6*Fn);push(f,b,x,y,Fn*nx-Ft*ny,Fn*ny+Ft*nx)}}};

/* ---- 1. 力の表し方（ひもで箱を動かす） ---- */
{
const FL=400,M={lx:0,ly:-40,hx:310,hy:130,L0:150,gv:true},B=rigid({m:.3,W:110,H:80,x:310,y:FL-40});
$('wqa1').innerHTML='<g></g><path id="wqabox" class="grab" fill="transparent"/>'+hit('wqah1',30);
let T=0;
const reset=()=>{Object.assign(B,{x:310,y:FL-40,a:0,vx:0,vy:0,w:0});Object.assign(M,{lx:0,ly:-40,hx:310,hy:FL-80-150,L0:150})};
const place=(lx,ly)=>{const e=[[Math.abs(ly+40),'上の面'],[Math.abs(ly-40),'下の面'],[Math.abs(lx+55),'左の面'],[Math.abs(lx-55),'右の面']].sort((a,b)=>a[0]-b[0])[0][1],s=e==='上の面'||e==='下の面'?(Math.abs(lx)<8?'のまん中':lx<0?'の左より':'の右より'):(Math.abs(ly)<8?'のまん中':ly<0?'の上より':'の下より');return'箱の'+e+s};
const step=dt=>{const n=20,h=dt/n;for(let k=0;k<n;k++){const f=[0,B.m*9.8,0],[px,py]=toW(B,M.lx,M.ly),dx=M.hx-px,dy=M.hy-py,L=Math.hypot(dx,dy);
  const[vx,vy]=velAt(B,px,py),vl=-(vx*dx+vy*dy)/(L||1);T=L>M.L0?clamp(.3*(L-M.L0)+.03*vl,0,40):0;if(T>0)push(f,B,px,py,T*dx/L,T*dy/L);walls(B,f,10,610,10,FL);move(B,f,h)}
 const[px,py]=toW(B,M.lx,M.ly),L=Math.hypot(M.hx-px,M.hy-py);let o=card()+grid(30)+`<rect x="10" y="${FL}" width="600" height="40" fill="#e6dccb"/>`+ln(10,FL,610,FL,'#8a7a5a',3);
 const C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sy])=>toW(B,sx*B.W/2,sy*B.H/2)),pth='M'+C.map(p=>p.map(f1).join(' ')).join('L')+'Z';$('wqabox').setAttribute('d',pth);
 o+=`<path d="${pth}" fill="#f3d9a8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;{const[x,y]=toW(B,-26,-8);o+=tx(x,y+6,'箱','#7a5a2a',17)}
 // ひも：のびていなければ、たるませてかく
 if(L>M.L0-1)o+=ln(px,py,M.hx,M.hy,'#8a6a3a',3);else{const sag=Math.sqrt(Math.max(0,M.L0*M.L0-L*L))*.5;o+=`<path d="M${f1(px)} ${f1(py)}Q${f1((px+M.hx)/2)} ${f1((py+M.hy)/2+sag)} ${f1(M.hx)} ${f1(M.hy)}" fill="none" stroke="#8a6a3a" stroke-width="3"/>`}
 if(M.gv)o+=arw(B.x,B.y,B.x,B.y+2.94*14,BL,6)+`<circle cx="${f1(B.x)}" cy="${f1(B.y)}" r="5" fill="${BL}"/>`+tx(B.x+10,B.y+2.94*14+4,'重力 約3N',BL,14,'start');
 if(T>.05){const u=(M.hx-px)/L,v=(M.hy-py)/L,len=Math.min(160,T*14);o+=arw(px,py,px+u*len,py+v*len,RC,8)+tx(px+u*len+(u>0?10:-10),py+v*len+5,`${n1(T)}N`,RC,16,u>0?'start':'end')}
 o+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="7" fill="${INK}" stroke="#fff" stroke-width="2"/>`+hand(M.hx,M.hy);
 $('wqa1').firstChild.innerHTML=o;at('wqah1',M.hx,M.hy);press($('wqag'),M.gv);
 rows('wqatab',[['作用点',place(M.lx,M.ly)],['向き',T>.05?dirW(M.hx-px,M.hy-py):'ひもがたるんでいる'],['大きさ',T>.05?`引く力 ${n1(T)}N（重力は約3N）`:'0N']]);
 put('wqasay','赤い矢印が、ひもが箱を引く力です。力は、<b>作用点</b>（力がはたらく点）・<b>向き</b>・<b>大きさ</b>（矢印の長さ）の3つで表します。引く力が<b>重力</b>（約3N）より大きくなると、箱は持ち上がります。作用点を箱の角にすると、箱はかたむいてぶら下がります。')};
dragOn('wqa1','wqah1',p=>{M.hx=clamp(p.x,20,600);M.hy=clamp(p.y,20,FL-10)});
// 箱をタップした所を、新しい作用点にする（いちばん近い面の上）
dragOn('wqa1','wqabox',()=>{},p=>{let[lx,ly]=toL(B,p.x,p.y);const dx=55-Math.abs(lx),dy=40-Math.abs(ly);if(dx<dy)lx=Math.sign(lx||1)*55;else ly=Math.sign(ly||1)*40;M.lx=clamp(rd(lx),-55,55);M.ly=clamp(rd(ly),-40,40);const[px,py]=toW(B,M.lx,M.ly);M.L0=Math.max(40,Math.hypot(M.hx-px,M.hy-py))});
$('wqar').onclick=reset;$('wqag').onclick=()=>M.gv=!M.gv;
animate($('wqa1'),step);reset();
parts.farrow={get:()=>({gv:M.gv}),start:d=>{if(d)M.gv=d.gv;reset();step(0)}};
}

/* ---- 2. 重さと質量（地球と月）。ボールを投げて遊ぶこともできる ---- */
{
const M={pl:0,ms:300,v:0,key:''},g=glide(),PN=15,GD=392,BR=22;
const ball={x:200,y:GD-BR,vx:0,vy:0,hold:false,tr:[],tt:0,peak:GD-BR},vt=[];
$('wqb1').innerHTML='<g></g>'+hit('wqbh1',34);
const sky=moon=>{let o=card(moon?'#26324a':'#e6f2fb');if(moon)for(let k=0;k<26;k++){const x=(k*137)%600+10,y=(k*71)%180+14;o+=`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".7"/>`}
 return o+`<rect x="0" y="${GD}" width="620" height="58" fill="${moon?'#9aa0a8':'#bfdc9c'}"/><rect y="${GD}" width="620" height="58" rx="18" fill="${moon?'#9aa0a8':'#bfdc9c'}"/>`+tx(600,422,moon?'月':'地球',moon?'#fff':'#3f6a1e',20,'end').replace('stroke:#fff',`stroke:${moon?'#555b63':'#bfdc9c'}`)};
const lab=(moon,s)=>s.replace('stroke:#fff',moon?'stroke:#26324a':'stroke:#fff');
const step=dt=>{const moon=M.pl===1,G=9.8*(moon?1/6:1)*100;[0,1].forEach(i=>{press($('wqbp'+i),M.pl===i);press($('wqbv'+i),M.v===i)});
 if(M.v===1){if(!ball.hold){const n=8,h=dt/n;for(let k=0;k<n;k++){ball.vy+=G*h;ball.x+=ball.vx*h;ball.y+=ball.vy*h;if(ball.y>GD-BR){ball.y=GD-BR;if(Math.abs(ball.vy)<40)ball.vy=0;else ball.vy*=-.6;ball.vx*=.985}if(ball.x<10+BR){ball.x=10+BR;ball.vx*=-.6}if(ball.x>610-BR){ball.x=610-BR;ball.vx*=-.6}if(ball.y<10+BR){ball.y=10+BR;ball.vy*=-.5}}
  ball.peak=Math.min(ball.peak,ball.y);ball.tt+=dt;if(ball.tt>.05){ball.tt=0;if(Math.hypot(ball.vx,ball.vy)>5){ball.tr.push([ball.x,ball.y]);if(ball.tr.length>70)ball.tr.shift()}}}
  let o=sky(moon);ball.tr.forEach(([x,y],i)=>o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="${moon?'#ffd166':'#e0802a'}" opacity="${f1(.15+.85*i/ball.tr.length)}"/>`);
  o+=`<circle cx="${f1(ball.x)}" cy="${f1(ball.y)}" r="${BR}" fill="#ff7a4a" stroke="${INK}" stroke-width="3"/><path d="M${f1(ball.x-BR)} ${f1(ball.y)}Q${f1(ball.x)} ${f1(ball.y-10)} ${f1(ball.x+BR)} ${f1(ball.y)}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  o+=lab(moon,tx(24,40,`いちばん高い所 ${n1((GD-BR-ball.peak)/100)}m`,moon?'#fff':INK,16,'start'));
  $('wqb1').firstChild.innerHTML=o;at('wqbh1',ball.x,ball.y);M.key='';$('wqbmw').style.display='none';
  cellsV('wqbcell',[['重力の大きさ',moon?'地球の約6分の1':'地球'],['ボールの質量','どこでも同じ']]);
  put('wqbsay',`ボールを指でつかんで、投げてみよう。${moon?'月では重力が地球の約<b>6分の1</b>なので、ボールはゆっくり落ち、高く遠くまで飛びます。':'地球と月で、飛び方をくらべてみよう。'}重さ（重力の大きさ）は場所で変わりますが、ボールの<b>質量は変わりません</b>。`);return}
 at('wqbh1',-99,-99);$('wqbmw').style.display='';
 const gk=g.step({gf:moon?1/6:1,ms:M.ms},dt);if(gk+M.v===M.key)return;M.key=gk+M.v;const{gf,ms}=g.V,W=ms/100*gf,ln0=40,ext=W*PN;
 let o=sky(moon);
 // ばねばかり：目もりの板は動かず、ばねと指針とフックがいっしょにのびる
 const X=150,T=50,PB=T+ln0+6*PN+14,ptr=T+ln0-10+ext;o+=`<rect x="${X-60}" y="${T-16}" width="120" height="14" rx="4" fill="#8a96a1"/>`+`<rect x="${X-30}" y="${T}" width="60" height="${PB-T}" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
 for(let n=0;n<=6;n++){const y=T+ln0-10+n*PN;o+=ln(X+4,y,X+14,y,'#55697a',2)+`<text x="${X+17}" y="${y+5}" style="fill:#55697a;font-size:12px;font-weight:700">${n}</text>`}
 let z=`M${X-6} ${T}V${T+5}`;for(let i=1;i<12;i++)z+=`L${X-6+(i%2?-10:10)} ${f1(T+5+(ptr-T-11)*i/12)}`;z+=`L${X-6} ${f1(ptr-6)}V${f1(ptr)}`;o+=`<path d="${z}" fill="none" stroke="#55697a" stroke-width="2.5"/>`+ln(X-18,ptr,X+14,ptr,RC,3)+ln(X-6,PB,X-6,PB+14+ext,moon?'#e6edf2':INK,3)+ln(X-6,ptr,X-6,PB,INK,2.5);
 const bot=PB+14+ext;o+=`<rect x="${X-40}" y="${f1(bot)}" width="68" height="${f1(30+ms/30)}" rx="6" fill="#f3d9a8" stroke="${INK}" stroke-width="3"/>`+tx(X-6,bot+26+ms/60,`${M.ms}g`,'#7a5a2a',16)+tx(X+20,PB-4,'N','#55697a',12);
 o+=lab(moon,tx(X,T-26,'ばねばかり',moon?'#fff':INK,16));
 // 上皿てんびん（いつもつり合う）
 const C=440,BY=250;o+=`<path d="M${C-20} ${GD}L${C} ${BY+10}L${C+20} ${GD}Z" fill="#b8c4cc" stroke="${INK}" stroke-width="2.5"/>`+`<rect x="${C-120}" y="${BY}" width="240" height="10" rx="4" fill="#8a96a1" stroke="${INK}" stroke-width="2"/>`;
 for(const s of[-1,1]){const px=C+s*100;o+=ln(px,BY,px,BY-40,moon?'#e6edf2':INK,moon?4:3)+`<ellipse cx="${px}" cy="${BY-42}" rx="44" ry="8" fill="#dfe5ea" stroke="${INK}" stroke-width="2.5"/>`}
 o+=`<rect x="${C-130}" y="${f1(BY-48-(30+ms/30))}" width="60" height="${f1(30+ms/30)}" rx="6" fill="#f3d9a8" stroke="${INK}" stroke-width="3"/>`;
 const ws=[];let r=M.ms;for(const w of[500,200,100]){while(r>=w){ws.push(w);r-=w}}ws.forEach((w,i)=>{const hh=w>=500?30:w>=200?22:16;o+=`<rect x="${C+78+i*14-(ws.length-1)*7}" y="${BY-48-hh}" width="14" height="${hh}" rx="3" fill="#c9a43a" stroke="${INK}" stroke-width="2"/>`});
 o+=lab(moon,tx(C-100,BY-108-ms/30,'物体',moon?'#ffdf9e':'#7a5a2a',15))+lab(moon,tx(C+100,BY-108,'分銅',moon?'#e8d07a':'#7a5a1a',15))+lab(moon,tx(C,BY+48,'上皿てんびん',moon?'#fff':INK,16));
 $('wqb1').firstChild.innerHTML=o;$('wqbmo').textContent=M.ms+'g';
 const Wn=M.ms/100/(M.pl?6:1);cellsV('wqbcell',[['重さ（ばねばかり）',`${M.pl&&M.ms%600?'約':''}${n2(Wn)}N`],['質量（てんびん）',`${M.ms}g`]]);
 put('wqbsay',`<b>重さ</b>は、物体にはたらく<b>重力</b>の大きさで、単位はN（ニュートン）です。地球では、100gの物体の重さが約1Nです。${M.pl?'月の重力は地球の約<b>6分の1</b>なので、ばねばかりの値も6分の1になります。':''}<b>質量</b>は物体そのものの量で、単位はgやkg。てんびんは分銅とくらべてはかるので、<b>どこでも同じ</b>です。`)};
const rb=()=>Object.assign(ball,{x:200,y:GD-BR,vx:0,vy:0,hold:false,tr:[],peak:GD-BR});
[0,1].forEach(i=>{$('wqbp'+i).onclick=()=>{M.pl=i;rb()};$('wqbv'+i).onclick=()=>{M.v=i;M.key='';rb()}});inp('wqbm',v=>M.ms=v,g.live('ms'));
dragOn('wqb1','wqbh1',p=>{vt.push([p.x,p.y,performance.now()]);while(vt.length>5)vt.shift();ball.x=clamp(p.x,10+BR,610-BR);ball.y=clamp(p.y,10+BR,GD-BR)},p=>{ball.hold=true;ball.tr=[];vt.length=0;vt.push([p.x,p.y,performance.now()])},()=>{ball.hold=false;if(vt.length>1){const a=vt[0],b=vt.at(-1),d=Math.max(.016,(b[2]-a[2])/1000);ball.vx=clamp((b[0]-a[0])/d,-1400,1400);ball.vy=clamp((b[1]-a[1])/d,-1400,1400)}else{ball.vx=0;ball.vy=0}ball.peak=ball.y});
animate($('wqb1'),step);
parts.fweight={get:()=>({pl:M.pl,ms:M.ms,v:M.v}),start:d=>{if(d)Object.assign(M,d);rb();g.clear();M.key='';setv('wqbm',M.ms,1);step(0)}};
}

/* ---- 3. ばねののび（おもり・手で引く） ---- */
{
// おもり1個は20g（0.2N）。ばねA：1Nで10cmのびる、もとの長さ10cm。ばねB：1Nで5cm、もとの長さ12cm
const SP=[{c:BL,k:10,L0:10,nm:'A'},{c:GR,k:5,L0:12,nm:'B'}],M={n:0,s:0,gy:0,hd:0,hf:0,rec:[[0],[0]],key:''},g=glide(),PC=12,TX=110,TY=46;
$('wqc1').innerHTML='<g></g>'+hit('wqch',30);
const add=(s,F)=>{F=n2(F);if(!M.rec[s].includes(F))M.rec[s]=[...M.rec[s],F].sort((a,b)=>a-b)};
const step=dt=>{const gk=g.step({n:M.n,hf:M.hf},dt),k=[gk,M.s,M.gy,M.hd,M.rec.join('|')].join();if(k===M.key)return;M.key=k;const sp=SP[M.s],F=M.hd?g.V.hf:g.V.n*.2,L=sp.L0+sp.k*F,bot=TY+L*PC;
 let o=card()+`<rect x="${TX-70}" y="${TY-16}" width="140" height="14" rx="4" fill="#8a96a1"/>`+ln(TX-60,TY-16,TX-60,420,'#8a96a1',6);
 o+=`<rect x="${TX+40}" y="${TY}" width="34" height="${26*PC}" fill="#fff6d8" stroke="${INK}" stroke-width="2"/>`;for(let c=0;c<=26;c++){const y=TY+c*PC;o+=ln(TX+40,y,TX+40+(c%5?7:13),y,'#55697a',1.6)+(c%5?'':`<text x="${TX+56}" y="${y+4}" style="fill:#55697a;font-size:11px;font-weight:700">${c}</text>`)}o+=tx(TX+57,TY+26*PC+20,'cm','#55697a',12);
 let z=`M${TX} ${TY}L${TX} ${TY+10}`;const Lc=L*PC-24;for(let i=1;i<=16;i++)z+=`L${TX+(i%2?-12:12)} ${f1(TY+10+Lc*i/16.5)}`;z+=`L${TX} ${f1(bot-14)}L${TX} ${f1(bot)}`;o+=`<path d="${z}" fill="none" stroke="${sp.c}" stroke-width="3" stroke-linejoin="round"/>`+ln(TX+12,bot,TX+40,bot,RC,2.5,'stroke-dasharray="4 3"');
 o+=ln(TX+10,TY+sp.L0*PC,TX+40,TY+sp.L0*PC,GY,2,'stroke-dasharray="4 3"')+tx(TX-20,TY+sp.L0*PC+5,'もとの長さ','#6b7f8a',11,'end');
 if(M.hd){o+=`<path d="M${TX} ${f1(bot)}q-8 6 0 12" fill="none" stroke="${INK}" stroke-width="2.5"/>`+hand(TX,bot+22)+(F>.01?arw(TX+26,bot+10,TX+26,bot+10+F*60,RC,5)+tx(TX+34,bot+20+F*30,`${n2(F)}N`,RC,13,'start'):'');at('wqch',TX,bot+22)}
 else{for(let i=0;i<M.n;i++)o+=`<rect x="${TX-16}" y="${f1(bot+i*18)}" width="32" height="16" rx="3" fill="#8d99a6" stroke="${INK}" stroke-width="2"/>`;at('wqch',-99,-99)}
 o+=tx(TX,24,`ばね${sp.nm}`,sp.c,16);
 const G0=300,G1=380,GW=290,GH=320,ym=M.gy?24:10,X=v=>G0+v*GW,Y=v=>G1-v/ym*GH;let q='';
 for(let i=0;i<=5;i++){q+=ln(X(i*.2),G1,X(i*.2),Y(ym),'#e3eaee',1.2)+tx(X(i*.2),G1+20,n2(i*.2),'#55697a',12)}for(let v=0;v<=ym;v+=M.gy?4:2){q+=ln(G0,Y(v),X(1),Y(v),'#e3eaee',1.2)+tx(G0-8,Y(v)+4,v,'#55697a',12,'end')}
 q+=ln(G0,G1,X(1)+8,G1,INK,2.5)+ln(G0,G1,G0,Y(ym)-8,INK,2.5)+tx(X(1),G1+40,'ばねを引く力（N）','#55697a',13,'end')+tx(G0,Y(ym)-16,M.gy?'ばね全体の長さ（cm）':'ばねののび（cm）','#55697a',13,'start');
 SP.forEach((p,j)=>{const R=M.rec[j],val=f=>M.gy?p.L0+p.k*f:p.k*f,op=j===M.s?'':'opacity=".45"';if(R.length>1){const mx=Math.max(...R);q+=ln(X(0),Y(val(0)),X(mx),Y(val(mx)),p.c,3,op)+tx(X(mx)+10,Y(val(mx))+5,p.nm,p.c,15,'start')}R.forEach(f=>q+=`<circle cx="${f1(X(f))}" cy="${f1(Y(val(f)))}" r="6" fill="#fff" stroke="${p.c}" stroke-width="3" ${op}/>`)});
 q+=`<circle cx="${f1(X(F))}" cy="${f1(Y(M.gy?L:sp.k*F))}" r="7" fill="${RC}"/>`;
 o+=q;$('wqc1').firstChild.innerHTML=o;
 [0,1].forEach(i=>{press($('wqcs'+i),M.s===i);press($('wqcg'+i),M.gy===i);press($('wqch'+i),M.hd===i)});$('wqcno').textContent=M.n+'個';$('wqcnw').style.display=M.hd?'none':'';
 const ext=sp.k*F;cellsV('wqccell',[[M.hd?'手が引く力':'ばねを引く力',`${M.hd?'約':''}${n2(F)}N`],[M.gy?'ばね全体の長さ':'ばねののび',`${n1(M.gy?sp.L0+ext:ext)}cm`]]);
 put('wqcsay',M.gy?'ばね全体の長さは、力に<b>比例しません</b>。グラフは原点を通らず、0Nのときの<b>もとの長さ</b>から始まります。「のび」と「長さ」のちがいに注意しよう（のび ＝ 長さ − もとの長さ）。':`${M.hd?'手（○）を下に引くと、強く引くほど大きくのびます。手をはなした所がグラフに記録されます。':''}ばねののびは、ばねを引く力の大きさに<b>比例</b>します（<b>フックの法則</b>）。グラフは<b>原点を通る直線</b>になります。${M.rec[0].length>1&&M.rec[1].length>1?'のびにくいばねBは、グラフのかたむきが小さくなります。':'ばねを変えてくらべてみよう。'}`)};
inp('wqcn',v=>{M.n=v;add(M.s,v*.2)},g.live('n'));
[0,1].forEach(i=>{$('wqcs'+i).onclick=()=>{M.s=i;add(i,M.hd?M.hf:M.n*.2)};$('wqcg'+i).onclick=()=>M.gy=i;$('wqch'+i).onclick=()=>{M.hd=i;M.hf=0;g.clear()}});
dragOn('wqc1','wqch',p=>{const sp=SP[M.s],F=clamp((p.y-22-TY-sp.L0*PC)/PC/sp.k,0,1);g.hold('hf',F);M.hf=rd(F*10)/10},null,()=>{g.free('hf');add(M.s,M.hf)});
animate($('wqc1'),step);
parts.hooke={get:()=>({n:M.n,s:M.s,gy:M.gy,hd:M.hd,hf:M.hf,rec:M.rec.map(r=>[...r])}),start:d=>{if(d){Object.assign(M,d);M.rec=d.rec.map(r=>[...r])}g.clear();M.key='';setv('wqcn',M.n,1);step(0)}};
}

/* ---- 4. 2力のつり合い ---- */
{
// 机の上の厚紙（上から見た図）。ばねばかりは、持ち手と穴の間の長さから60pxを引いた長さ、30pxごとに1N
const CW=150,CH=110,HA=[-48,-24],HB=[48,24],M={m:0,h1x:90,h1y:170,h2x:530,h2y:290,hold:false,w:300,key:''},g=glide();
const P=rigid({m:.08,W:CW,H:CH,x:310,y:225}),sF=d=>Math.max(0,(d-60)/30);
const status=()=>{const A=toW(P,...HA),B=toW(P,...HB),F1=[M.h1x-A[0],M.h1y-A[1]],F2=[M.h2x-B[0],M.h2y-B[1]],d1=Math.hypot(...F1),d2=Math.hypot(...F2),a1=sF(d1),a2=sF(d2),c=(F1[0]*F2[0]+F1[1]*F2[1])/(d1*d2),ang=Math.acos(clamp(c,-1,1))/DEG,u=[F1[0]/d1,F1[1]/d1],dist=Math.abs((B[0]-A[0])*u[1]-(B[1]-A[1])*u[0]);
 return{A,B,F1,F2,f1:a1,f2:a2,eq:Math.abs(a1-a2)<.05,op:ang>178,line:dist<2.5}};
const scale=(p,h,c,F)=>{const d=Math.hypot(h[0]-p[0],h[1]-p[1]),u=(h[0]-p[0])/d,v=(h[1]-p[1])/d,a=Math.atan2(v,u)/DEG,mx=h[0]-u*46,my=h[1]-v*46;return ln(...p,mx,my,'#7a6a4a',2.5)+`<g transform="translate(${f1(mx)} ${f1(my)}) rotate(${f1(a)})"><rect x="-4" y="-12" width="50" height="24" rx="6" fill="#fff" stroke="${c}" stroke-width="3"/></g><circle cx="${f1(h[0])}" cy="${f1(h[1])}" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/>`+tx(h[0],h[1]-22,`${n1(F)}N`,c,17)};
$('wqd1').innerHTML='<g></g>'+hit('wqdh1')+hit('wqdh2');
const step=dt=>{$('wqdmw').style.display=M.m?'':'none';$('wqdk').style.display=M.m?'none':'';put('wqdp',M.m?'物体の質量を変えてみよう。':'ばねばかりの持ち手（○）を動かすと、厚紙が動いて、つり合う所で止まります。');[0,1].forEach(i=>press($('wqdm'+i),M.m===i));press($('wqdk'),M.hold);tw('wqdk',M.hold?'厚紙から指をはなす':'厚紙を指で押さえる');
 if(!M.m){if(!M.hold){const n=10,h=dt/n;for(let k=0;k<n;k++){const f=[0,0,0],A=toW(P,...HA),B=toW(P,...HB);for(const[p,hx,hy]of[[A,M.h1x,M.h1y],[B,M.h2x,M.h2y]]){const dx=hx-p[0],dy=hy-p[1],d=Math.hypot(dx,dy),F=sF(d);if(F>0)push(f,P,p[0],p[1],F*dx/d,F*dy/d)}move(P,f,h,6,6);P.x=clamp(P.x,90,530);P.y=clamp(P.y,80,370)}}else{P.vx=P.vy=P.w=0}
  const S=status(),all=S.eq&&S.op&&S.line,moving=Math.hypot(P.vx,P.vy)>2||Math.abs(P.w)>.02;
  let o=card()+grid(20,10,10,610,440,'#edf2f5');const C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sy])=>toW(P,sx*CW/2,sy*CH/2));
  if(all){const u=[S.B[0]-S.A[0],S.B[1]-S.A[1]],L=Math.hypot(...u);o+=ln(S.A[0]-u[0]/L*600,S.A[1]-u[1]/L*600,S.A[0]+u[0]/L*600,S.A[1]+u[1]/L*600,GR,2,'stroke-dasharray="8 6" opacity=".7"')}
  o+=`<path d="M${C.map(p=>p.map(f1).join(' ')).join('L')}Z" fill="#fdf3dd" stroke="${M.hold?RC:INK}" stroke-width="3" stroke-linejoin="round"/>`;{const[x,y]=toW(P,0,38);o+=tx(x,y,'厚紙','#8a6a3a',15)}
  if(M.hold)o+=`<circle cx="${f1(P.x)}" cy="${f1(P.y)}" r="16" fill="#ffe0c2" stroke="${INK}" stroke-width="2.5" opacity=".9"/>`;
  o+=scale(S.A,[M.h1x,M.h1y],BL,S.f1)+scale(S.B,[M.h2x,M.h2y],GR,S.f2);
  // 穴にはたらく力の矢印（20pxで1N）
  for(const[p,F,f,c]of[[S.A,S.F1,S.f1,BL],[S.B,S.F2,S.f2,GR]]){const d=Math.hypot(...F);if(f>.03)o+=arw(p[0],p[1],p[0]+F[0]/d*f*20,p[1]+F[1]/d*f*20,c,6)}
  for(const p of[S.A,S.B])o+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="5" fill="${INK}"/>`;
  o+=tx(310,40,all?'つり合っている（動かない）':M.hold?'押さえているので止まっている':moving?'厚紙が動いている…':'',all?GR:M.hold?RC:'#55697a',18);
  $('wqd1').firstChild.innerHTML=o;at('wqdh1',M.h1x,M.h1y);at('wqdh2',M.h2x,M.h2y);
  rows('wqdtab',[['大きさ',`${ok(S.eq)} 2つの力の大きさが等しい（${n1(S.f1)}N と ${n1(S.f2)}N）`],['向き',`${ok(S.op)} 2つの力の向きが反対`],['一直線上',`${ok(S.line)} 2つの力が一直線上にある`]]);
  put('wqdsay',all?'厚紙は、2本の糸が<b>一直線</b>にならぶ所まで動いて止まりました。このとき、2つの力は<b>大きさが等しく</b>、<b>向きが反対</b>で、<b>一直線上</b>にあります。この3つがそろうと、2つの力はつり合います。':M.hold?'押さえたまま、×の条件を見てみよう。指をはなすと、厚紙は力の大きいほうへ動いたり、回ったりします。':'厚紙は、3つの条件がそろう所に向かって動いています。持ち手を動かして、いろいろ試してみよう。')}
 else{const gk=g.step({w:M.w},dt);if(gk===M.key)return;M.key=gk;const W=g.V.w/100,Wn=M.w/100,T=300,bx=310,h=70+g.V.w/10;
  let o=card()+`<rect x="60" y="${T}" width="500" height="20" rx="4" fill="#c99a63" stroke="${INK}" stroke-width="3"/>`+ln(90,T+20,90,420,INK,6)+ln(530,T+20,530,420,INK,6)+tx(580,T+15,'机','#7a5a2a',15,'end');
  o+=`<rect x="${bx-60}" y="${f1(T-h)}" width="120" height="${f1(h)}" rx="6" fill="#f3d9a8" stroke="${INK}" stroke-width="3"/>`;
  const cy=T-h/2;o+=arw(bx-18,cy,bx-18,cy+W*40,RC,8)+`<circle cx="${bx-18}" cy="${f1(cy)}" r="6" fill="${INK}"/>`+tx(bx-30,cy+W*40+4,'重力',RC,16,'end');
  o+=arw(bx+18,T,bx+18,T-W*40,BL,8)+`<circle cx="${bx+18}" cy="${T}" r="6" fill="${INK}"/>`+tx(bx+30,T-W*40+8,'垂直抗力',BL,16,'start');
  $('wqd1').firstChild.innerHTML=o;at('wqdh1',-99,-99);at('wqdh2',-99,-99);$('wqdwo').textContent=M.w+'g';
  rows('wqdtab',[['重力',`${n1(Wn)}N　下向き（作用点は物体の中心）`],['垂直抗力',`${n1(Wn)}N　上向き（作用点は机とふれる面）`],['結果','<span style="color:#1f8a4c">つり合って、物体は動かない</span>']]);
  put('wqdsay','机の上の物体には、下向きの<b>重力</b>と、机が物体を押し返す上向きの<b>垂直抗力</b>がはたらき、<b>つり合って</b>います。物体を重くすると、垂直抗力も同じだけ大きくなります。作用点のちがいに注意しよう。')}};
const dr=(h,kx,ky)=>dragOn('wqd1',h,p=>{M[kx]=clamp(p.x,20,600);M[ky]=clamp(p.y,20,430)});
dr('wqdh1','h1x','h1y');dr('wqdh2','h2x','h2y');[0,1].forEach(i=>$('wqdm'+i).onclick=()=>{M.m=i;M.key=''});$('wqdk').onclick=()=>M.hold=!M.hold;inp('wqdw',v=>M.w=v,g.live('w'));
animate($('wqd1'),step);
parts.balance2={get:()=>({m:M.m,h1x:M.h1x,h1y:M.h1y,h2x:M.h2x,h2y:M.h2y,hold:M.hold,w:M.w}),start:d=>{if(d)Object.assign(M,d);Object.assign(P,{x:310,y:225,a:0,vx:0,vy:0,w:0});g.clear();M.key='';setv('wqdw',M.w,1);step(0)}};
}

/* ---- 5. 摩擦力 ---- */
{
// 箱は1kg（重さ約10N）。止まっている間は、押す力と同じ大きさの摩擦力（最大は μs×10N）。動くと μk×10N
const FS=[{nm:'氷',s:.06,k:.04,c:'#dff3fb'},{nm:'木',s:.4,k:.3,c:'#e8c99a'},{nm:'じゅうたん',s:.75,k:.6,c:'#c98a8a'}],M={f:1,hx:170},FL=360,BW=110,BH=90,N=9.8;
const B={x:310,v:0};let P=0,Fr=0,mv=false;M.hy=FL-BH/2;
$('wqe1').innerHTML='<g></g>'+hit('wqeh1',32);
const reset=()=>{B.x=310;B.v=0;M.hx=170;M.hy=FL-BH/2;D.x=170;D.y=M.hy};
// 手は自由に動かせる。箱の左右の面に当たった分だけ、箱を押す（右から押すと P は負）
// D は画面に出す手の位置。箱の中には入らず、反対側へは箱の上をこえないと行けない
const D={x:170,y:FL-BH/2},TOP=FL-BH-16;
const touch=()=>{const L=B.x-BW/2,R=B.x+BW/2,up=D.y<=TOP+.5;if(M.hy<=TOP){D.x=M.hx;D.y=M.hy;return 0}if(up&&Math.abs(M.hx-B.x)<BW/2+14){D.x=M.hx;D.y=TOP;return 0}
 const lt=up?M.hx<B.x:D.x<B.x,p=lt?M.hx+16-L:R-(M.hx-16);D.y=M.hy;D.x=lt?Math.min(M.hx,L-16):Math.max(M.hx,R+16);return p>0?(lt?1:-1)*Math.min(8,.12*p):0};
const step=dt=>{const S=FS[M.f],n=10,h=dt/n;for(let k=0;k<n;k++){P=touch();
  if(Math.abs(B.v)<.5&&Math.abs(P)<=S.s*N){B.v=0;Fr=-P;mv=false}else{Fr=-S.k*N*Math.sign(B.v||P);mv=true;const v0=B.v;B.v+=(P+Fr)*100*h;if(v0>0&&B.v<0||v0<0&&B.v>0)B.v=0;B.x+=B.v*h}
  if(B.x<10+BW/2){B.x=10+BW/2;B.v=0}if(B.x>610-BW/2){B.x=610-BW/2;B.v=0}}
 const L=B.x-BW/2,R=B.x+BW/2,y0=FL-BH/2,hx=D.x,hy=D.y;
 let o=card()+`<rect x="10" y="${FL}" width="600" height="80" fill="${S.c}"/>`+ln(10,FL,610,FL,INK,3)+tx(596,FL+30,S.nm,'#55697a',16,'end');
 if(M.f===2)for(let x=16;x<610;x+=10)o+=ln(x,FL+2,x+3,FL+10,'#a86a6a',2);if(M.f===1)for(let x=30;x<600;x+=80)o+=ln(x,FL+18,Math.min(x+50,604),FL+22,'#c9a36a',2);
 o+=`<rect x="${f1(L)}" y="${FL-BH}" width="${BW}" height="${BH}" rx="6" fill="#f3d9a8" stroke="${INK}" stroke-width="3"/>`+tx(B.x,y0-14,'箱 1kg','#7a5a2a',15);
 if(Math.abs(P)>.05){const e=P>0?L:R;o+=arw(e-P*14,FL-BH-16,e,FL-BH-16,RC,8)+tx(e-P*14+(P>0?-6:6),FL-BH-10,`押す力 ${n1(Math.abs(P))}N`,RC,15,P>0?'end':'start')}
 if(Math.abs(Fr)>.05)o+=arw(B.x,FL,B.x+Fr*12,FL,BL,8)+tx(B.x+Fr*12+(Fr<0?-6:6),FL+48,`摩擦力 ${n1(Math.abs(Fr))}N`,BL,15,Fr<0?'end':'start');
 if(mv&&Math.abs(B.v)>.5){const bx=B.v>0?L-12:R+12,d=B.v>0?-1:1;for(let i=0;i<3;i++)o+=ln(bx,y0-20+i*20,bx+d*16,y0-20+i*20,GY,2.5)}
 const ad=hx<B.x?-1:1;o+=ln(hx+ad*15,hy,hx+ad*60,hy+30,'#ffe0c2',12)+hand(hx,hy);
 $('wqe1').firstChild.innerHTML=o;at('wqeh1',hx,hy);[0,1,2].forEach(i=>press($('wqef'+i),M.f===i));
 cellsV('wqecell',[['押す力',`${n1(Math.abs(P))}N`],['摩擦力',`${n1(Math.abs(Fr))}N`]]);
 put('wqesay',Math.abs(P)<.05&&!mv?'手を箱の横に当てて、押してみよう。左からでも右からでも押せます。':!mv?`押しても動かないのは、押す力と<b>同じ大きさ</b>の摩擦力が<b>反対向き</b>にはたらいて、<b>つり合っている</b>からです。${S.nm}では、約${n1(S.s*N)}Nより強く押すと動き出します。`:Math.abs(P)>.05?'動いている間も、摩擦力は<b>動きと反対向き</b>にはたらきます。床を変えると、摩擦力の大きさが変わります。':'手をはなすと、摩擦力だけがはたらいて、箱はだんだんおそくなり、止まります。')};
dragOn('wqe1','wqeh1',p=>{M.hx=clamp(p.x,26,594);M.hy=clamp(p.y,30,FL-6)});
[0,1,2].forEach(i=>$('wqef'+i).onclick=()=>M.f=i);$('wqer').onclick=reset;
animate($('wqe1'),step);
parts.friction={get:()=>({f:M.f}),start:d=>{if(d)M.f=d.f;reset();step(0)}};
}

/* ---- 6. 磁石の力 ---- */
{
// 磁石は、両はしの極（N は +1、S は −1）の間の力の合計で考える
const M={hx:160,hy:250,fa:1,fb:1},TY=300,C={x:430,v:0},HL=70;let FX=0;
$('wqf1').innerHTML='<g></g>'+hit('wqfh1',36);
const reset=()=>{C.x=430;C.v=0};
const poles=(x,y,f)=>[[x-HL/2,y,f],[x+HL/2,y,-f]]; // f=1：右はしがS、左はしがN（左向きのN）
const force=()=>{let fx=0;for(const[ax,ay,qa]of poles(M.hx,M.hy,M.fa))for(const[bx,by,qb]of poles(C.x,TY-46,M.fb)){const dx=bx-ax,dy=by-ay,r=Math.max(18,Math.hypot(dx,dy));fx+=6e4*qa*qb*dx/(r*r*r)}return clamp(fx,-25,25)};
const mag=(x,y,f,lab)=>{const L=x-HL/2,R=x+HL/2,cN=RC,cS=BL,lc=f>0?cN:cS,rc=f>0?cS:cN;return`<rect x="${f1(L)}" y="${f1(y-14)}" width="${HL/2}" height="28" fill="${lc}" stroke="${INK}" stroke-width="2.5"/><rect x="${f1(x)}" y="${f1(y-14)}" width="${HL/2}" height="28" fill="${rc}" stroke="${INK}" stroke-width="2.5"/>`+tx(L+HL/4,y+6,f>0?'N':'S','#fff',17).replace('stroke:#fff','stroke:none')+tx(x+HL/4,y+6,f>0?'S':'N','#fff',17).replace('stroke:#fff','stroke:none')+(lab?tx(x+30,y+34,lab,'#55697a',14,'start'):'')};
const step=dt=>{const n=8,h=dt/n;for(let k=0;k<n;k++){FX=force();const fr=Math.abs(C.v)>1?-.3*Math.sign(C.v):(Math.abs(FX)<.3?-FX:-.3*Math.sign(FX));C.v+=(FX+fr)*100/.5*h;if(Math.abs(C.v)<1&&Math.abs(FX)<.3)C.v=0;C.x+=C.v*h;if(C.x<60){C.x=60;C.v=0}if(C.x>570){C.x=570;C.v=0}if(Math.abs(C.x-M.hx)<HL+4&&Math.abs(M.hy-(TY-46))<30){C.x=M.hx+Math.sign(C.x-M.hx||1)*(HL+4);C.v=0}}
 let o=card()+`<rect x="10" y="${TY+22}" width="600" height="20" fill="#c99a63"/>`+ln(10,TY+22,610,TY+22,INK,3)+tx(596,TY+60,'机','#7a5a2a',15,'end');
 o+=`<rect x="${f1(C.x-48)}" y="${TY-30}" width="96" height="36" rx="6" fill="#9fb8c8" stroke="${INK}" stroke-width="2.5"/><circle cx="${f1(C.x-28)}" cy="${TY+12}" r="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${f1(C.x+28)}" cy="${TY+12}" r="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+mag(C.x,TY-46,M.fb,'')+tx(C.x,TY-6,'台車','#33475a',13).replace('stroke:#fff','stroke:none');
 o+=ln(M.hx-10,M.hy+14,M.hx-24,M.hy+60,'#ffe0c2',12)+mag(M.hx,M.hy,M.fa,'手の磁石');
 if(Math.abs(FX)>.15){const len=clamp(Math.abs(FX)*10,14,140)*Math.sign(FX);o+=arw(C.x,TY-80,C.x+len,TY-80,'#8a3fd0',8)+tx(clamp(C.x+len/2,70,550),TY-96,FX*(M.hx<C.x?1:-1)<0?'引きよせられる':'おしのけられる','#8a3fd0',15)}
 $('wqf1').firstChild.innerHTML=o;at('wqfh1',M.hx,M.hy);
 const same=M.fa===M.fb,near=Math.hypot(C.x-M.hx,TY-46-M.hy);
 cellsV('wqfcell',[['向かい合う極',same?(M.hx<C.x?'S と N':'N と S'):(M.hx<C.x?'S と S':'N と N')],['台車の磁石が受ける力',Math.abs(FX)<.15?'ほとんどない':Math.abs(FX)>5?'強い':'弱い']]);
 put('wqfsay',`${same?'<b>ちがう極</b>（NとS）どうしは<b>引き合い</b>':'<b>同じ極</b>（NとN、SとS）どうしは<b>しりぞけ合い</b>'}ます。磁石の力は、ふれていなくても、<b>はなれていてもはたらく力</b>です。近づけるほど強くなります。磁石の向きを変えてみよう。`)};
dragOn('wqf1','wqfh1',p=>{M.hx=clamp(p.x,50,560);M.hy=clamp(p.y,60,TY-46)});
$('wqff0').onclick=()=>M.fa*=-1;$('wqff1').onclick=()=>M.fb*=-1;$('wqfr').onclick=reset;
animate($('wqf1'),step);
parts.magforce={get:()=>({fa:M.fa,fb:M.fb}),start:d=>{if(d){M.fa=d.fa;M.fb=d.fb}M.hx=160;M.hy=250;reset();step(0)}};
}

/* ---- 7. 電気の力（ストローと布） ---- */
{
// こすると、布からストローへ電子（−）が移る。ストロー −n、布 +n。つるしたストローは、はじめからこすってある（−6）
const M={sx:150,sy:330,cx:300,cy:380,n:0,rub:0},PV=[460,40],LEN=230,HB=-6;const B={a:0,w:0};let lx=0,ly=0;
$('wqg1').innerHTML='<g></g><rect id="wqgh1" width="176" height="40" fill="transparent" class="grab"/>'+hit('wqgh2',30);
const reset=()=>{Object.assign(M,{sx:150,sy:330,cx:300,cy:380,n:0,rub:0});B.a=0;B.w=0};
const tip=()=>[PV[0]+LEN*Math.sin(B.a),PV[1]+LEN*Math.cos(B.a)];
const sym=(x,y,q,s=1)=>{let o='';const c=q<0?BL:RC,k=Math.min(10,Math.abs(q));for(let i=0;i<k;i++){const px=x+((i%5)-2)*13*s,py=y+(i<5?-6:8);o+=`<text x="${f1(px)}" y="${f1(py+5)}" text-anchor="middle" style="fill:${c};font-size:16px;font-weight:900">${q<0?'−':'+'}</text>`}return o};
const step=dt=>{const n=10,h=dt/n,T=tip();for(let k=0;k<n;k++){const[bx,by]=tip();let fx=0;for(const[x,y,q]of[[M.sx,M.sy,-M.n],[M.cx,M.cy,M.n]]){if(!q)continue;const dx=bx-x,dy=by-y,r=Math.max(30,Math.hypot(dx,dy));fx+=1500*HB*q*dx/(r*r*r)}
  const tq=fx*Math.cos(B.a)-9.8*.6*Math.sin(B.a);B.w+=tq*h*3.2;B.w*=1-2.2*h;B.a=clamp(B.a+B.w*h,-1.1,1.1)}
 let o=card()+ln(PV[0]-60,PV[1],PV[0]+60,PV[1],'#8a96a1',8)+ln(...PV,...T,'#8a7a6a',2);
 const[bx,by]=T;o+=`<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${f1(-B.a/DEG)})"><rect x="-8" y="-4" width="16" height="90" rx="7" fill="#e8f4ff" stroke="${INK}" stroke-width="2.5"/>${[0,1,2,3,4,5].map(i=>`<text x="0" y="${12+i*13}" text-anchor="middle" style="fill:${BL};font-size:14px;font-weight:900">−</text>`).join('')}</g>`;
 o+=tx(PV[0]-70,PV[1]+7,'つるしたストロー（−の電気）','#55697a',14,'end');
 // 手に持つストローと布
 o+=`<rect x="${f1(M.sx-80)}" y="${f1(M.sy-9)}" width="160" height="18" rx="9" fill="#fff3a8" stroke="${INK}" stroke-width="2.5"/>`+sym(M.sx,M.sy,-M.n)+tx(M.sx,M.sy+34,'ストロー','#55697a',13);
 o+=`<rect x="${f1(M.cx-42)}" y="${f1(M.cy-22)}" width="84" height="44" rx="10" fill="#f6d2e0" stroke="${INK}" stroke-width="2.5" opacity=".92"/>`+sym(M.cx,M.cy,M.n,.8)+tx(M.cx,M.cy+40,'布','#55697a',13);
 $('wqg1').firstChild.innerHTML=o;$('wqgh1').setAttribute('x',f1(M.sx-88));$('wqgh1').setAttribute('y',f1(M.sy-20));at('wqgh2',M.cx,M.cy);
 const dS=Math.hypot(bx-M.sx,by-M.sy),dC=Math.hypot(bx-M.cx,by-M.cy),near=dS<dC?['ストロー',dS]:['布',dC];
 cellsV('wqgcell',[['ストロー',M.n?`−の電気（${M.n}）`:'電気なし'],['布',M.n?`＋の電気（${M.n}）`:'電気なし']]);
 put('wqgsay',!M.n?'布をストローの上で何度も動かして、<b>こすって</b>みよう。':`こすると、布から<b>電子</b>（−の電気）がストローに移り、ストローは<b>−</b>、布は<b>＋</b>の電気をおびます。つるしたストローは−なので、${near[1]<220?(near[0]==='ストロー'?'近づけたストロー（−）とは、<b>同じ種類</b>の電気なので<b>しりぞけ合い</b>ます。':'近づけた布（＋）とは、<b>ちがう種類</b>の電気なので<b>引き合い</b>ます。'):'ストローや布を近づけてみよう。'}電気の力も、<b>はなれていてもはたらく力</b>です。`)};
dragOn('wqg1','wqgh1',p=>{M.sx=clamp(p.x,90,530);M.sy=clamp(p.y,40,420)});
dragOn('wqg1','wqgh2',p=>{const x=clamp(p.x,50,570),y=clamp(p.y,30,420),dd=Math.hypot(x-M.cx,y-M.cy);if(Math.abs(y-M.sy)<30&&Math.abs(x-M.sx)<90){M.rub+=dd;while(M.rub>90&&M.n<10){M.rub-=90;M.n++}}M.cx=x;M.cy=y});
$('wqgr').onclick=reset;
animate($('wqg1'),step);
parts.elecforce={get:()=>({}),start:()=>{reset();step(0)}};
}
}
