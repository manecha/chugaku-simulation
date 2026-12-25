// 理科：身のまわりの物質（中1）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#8a9aa3',OR='#e0782a',f1=v=>v.toFixed(1),rnd=(a,b)=>a+Math.random()*(b-a);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};
const lerpT=(T,X,Y)=>{if(T<=X[0])return Y[0];for(let i=1;i<X.length;i++)if(T<=X[i])return Y[i-1]+(Y[i]-Y[i-1])*(T-X[i-1])/(X[i]-X[i-1]);return Y.at(-1)};
const flame=(x,y,s=1,on=true)=>on?`<path d="M${x} ${y}c${-10*s} ${-12*s} ${-6*s} ${-26*s} 0 ${-38*s}c${6*s} ${12*s} ${10*s} ${26*s} 0 ${38*s}Z" fill="#ffb13d" stroke="${OR}" stroke-width="2"/><path d="M${x} ${y}c${-4*s} ${-6*s} ${-3*s} ${-14*s} 0 ${-20*s}c${3*s} ${6*s} ${4*s} ${14*s} 0 ${20*s}Z" fill="#4aa3df"/>`:'';
const burner=(x,y,on)=>`<rect x="${x-16}" y="${y}" width="32" height="40" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/><rect x="${x-26}" y="${y+40}" width="52" height="8" rx="3" fill="#7d8b94"/>`+flame(x,y-2,1,on);

/* ---- 1. 密度：浮くか沈むか ---- */
{
const OB={fe:['鉄',7.87,'#8c9aa5'],al:['アルミニウム',2.70,'#cdd5da'],au:['金',19.3,'#e7c24a'],ice:['氷',0.92,'#e4f5fc'],wood:['木',0.50,'#d9a86c'],ps:['ポリスチレン',1.05,'#fbfbfb']};
const LQ={w:['水',1.00,'#bfe3f5'],salt:['こい食塩水',1.20,'#cbe6ef'],eth:['エタノール',0.79,'#e3f1f7'],hg:['水銀',13.6,'#b9c1c6']};
const M={o:'fe',l:'w',v:20,x:110,y:420,vy:0,drag:false,key:''},TX0=230,TX1=590,SURF=190,BOT=420,TOP=150;
const side=()=>26*Math.cbrt(M.v);
const home=()=>{M.x=110;M.y=BOT;M.vy=0};
$('pqd1').innerHTML='<g></g>'+hit('pqdh',40);
const so=btns('pqdo',Object.entries(OB).map(([k,v])=>[k,v[0]]),()=>M.o,k=>{M.o=k;M.key=''});
const sl=btns('pqdl',Object.entries(LQ).map(([k,v])=>[k,v[0]]),()=>M.l,k=>{M.l=k;M.key=''});
const inTank=()=>M.x>TX0&&M.x<TX1;
const step=dt=>{const s=side(),ro=OB[M.o][1],rl=LQ[M.l][1];
 if(!M.drag){const n=Math.ceil(dt/.008),h=dt/n;for(let i=0;i<n;i++){const f=inTank()?Math.max(0,Math.min(s,M.y-SURF))/s:0;let a=2400*(1-rl*f/ro)-M.vy*f*1.6;M.vy+=a*h;M.y+=M.vy*h;if(M.y>=BOT){M.y=BOT;if(M.vy>0)M.vy=0}}}
 const k=[M.o,M.l,M.v,M.x.toFixed(1),M.y.toFixed(1),M.drag].join();if(k===M.key)return;M.key=k;
 let o=card()+`<rect x="20" y="${BOT}" width="580" height="12" rx="4" fill="#c9b79a"/>`+tx(110,BOT+27,'台',GY,13);
 o+=`<rect x="${TX0}" y="${SURF}" width="${TX1-TX0}" height="${BOT-SURF}" fill="${LQ[M.l][2]}" opacity=".85"/>`;
 const x0=M.x-s/2,y0=M.y-s,c=OB[M.o][2];
 o+=`<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(s)}" height="${f1(s)}" rx="6" fill="${c}" stroke="${INK}" stroke-width="3"/>`+(M.o==='ice'?`<path d="M${f1(x0+10)} ${f1(y0+14)}l14 -6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`:'')+tx(M.x,y0+s/2+6,OB[M.o][0].length>3?OB[M.o][0].slice(0,3)+'…':OB[M.o][0],INK,14);
 o+=`<rect x="${TX0}" y="${SURF}" width="${TX1-TX0}" height="${BOT-SURF}" fill="${LQ[M.l][2]}" opacity=".35"/><path d="M${TX0} ${TOP}V${BOT}H${TX1}V${TOP}" fill="none" stroke="#7d93a0" stroke-width="5" stroke-linejoin="round"/>`+ln(TX0,SURF,TX1,SURF,'#5a8fb0',2)+tx((TX0+TX1)/2,TOP-14,LQ[M.l][0]+'（'+LQ[M.l][1].toFixed(2)+' g/cm³）',INK,16);
 $('pqd1').firstChild.innerHTML=o;at('pqdh',M.x,M.y-s/2);$('pqdh').setAttribute('r',f1(Math.max(32,s*.7)));
 so();sl();$('pqdvo').textContent=M.v+' cm³';
 const ro2=ro,mass=ro2*M.v,fl=ro2<rl,inn=inTank()&&!M.drag&&M.y-s<SURF+2;
 cellsV('pqdcell',[['質量',f1(mass)+' g'],['体積',M.v+' cm³'],['物体の密度',ro2.toFixed(2)+' g/cm³'],['結果',inTank()?(fl?'浮く':'しずむ'):'—']]);
 put('pqdsay',`<b>密度＝質量÷体積</b>（1cm³あたりの質量）。${OB[M.o][0]}は ${f1(mass)}g÷${M.v}cm³＝<b>${ro2.toFixed(2)}g/cm³</b>です。物体の密度が液体より<b>小さいと浮き</b>、<b>大きいとしずみ</b>ます。${fl?`浮いているときは、体積のおよそ${Math.round(ro2/rl*100)}%が液面の下に入ります。`:''}大きさを変えても密度は同じなので、結果は変わりません。${M.l==='hg'?'（水銀は有毒なので、学校の実験では使いません。）':''}`)};
dragOn('pqd1','pqdh',p=>{const s=side();let x=Math.max(20+s/2,Math.min(600-s/2,p.x)),y=Math.max(s+10,Math.min(BOT,p.y+s/2));const wasIn=M.x>TX0&&M.x<TX1,goIn=x>TX0&&x<TX1;if(y>TOP&&wasIn!==goIn)y=TOP;if(goIn)x=Math.max(TX0+s/2+3,Math.min(TX1-s/2-3,x));else if(y>TOP)x=Math.min(TX0-s/2-3,x);M.x=x;M.y=y;M.vy=0},()=>{M.drag=true},()=>{M.drag=false});
inp('pqdv',v=>{M.v=v;M.key=''});
animate($('pqd1'),step);
parts.density={get:()=>({o:M.o,l:M.l,v:M.v}),start:d=>{if(d){M.o=d.o;M.l=d.l;M.v=d.v}home();M.drag=false;M.key='';setv('pqdv',M.v,1);step(0)}};
}

/* ---- 2. 水溶液と濃度 ---- */
{
const M={w:100,m:25,ph:0,dis:0,t:0,P:[],rx:400,prx:400,E:0,cx:310,cy:62,cy0:62,key:''},BX0=170,BX1=450,BB=400;
const top=()=>BB-M.w*1.2;
const scatter=()=>{M.P=[];for(let i=0;i<M.m;i++)M.P.push({x:rnd(BX0+10,BX1-10),y:rnd(top()+10,BB-10),vx:rnd(-40,40),vy:rnd(-40,40)})};
const drop=()=>{M.ph=1;M.dis=0;M.t=0;M.P=[];M.cy0=M.cy},home=()=>{M.cx=310;M.cy=M.cy0=62};
$('pqsgo').onclick=()=>{if(M.ph===0){home();drop()}};$('pqsre').onclick=()=>{M.ph=0;M.dis=0;M.P=[];home()};
const chg=()=>{if(M.ph===2)scatter();else{M.ph=0;M.P=[]}};
inp('pqsw',v=>{M.w=v;chg()});inp('pqsm',v=>{M.m=v;chg()});
$('pqs1').innerHTML='<g></g>'+hit('pqsh',30)+hit('pqsc',36);
dragOn('pqs1','pqsc',p=>{if(M.ph===0){M.cx=Math.max(40,Math.min(580,p.x));M.cy=Math.max(30,Math.min(BB-30,p.y))}},null,()=>{if(M.ph!==0)return;if(M.cx>BX0+20&&M.cx<BX1-20&&M.cy>90)drop();else home()});
dragOn('pqs1','pqsh',p=>{M.rx=Math.max(BX0+16,Math.min(BX1-16,p.x))});
const step=dt=>{const T=top(),vr=dt>0?(M.rx-M.prx)/dt:0;M.prx=M.rx;M.E=M.E*Math.exp(-dt*1.2)+Math.min(400,Math.abs(vr))*dt*1.5;const kick=200+M.E*6;
 if(M.ph===1){M.t+=dt;if(M.t>.6){M.dis=Math.min(1,M.dis+dt*(.12+M.E/150));const want=Math.floor(M.dis*M.m);for(let i=M.P.length;i<want;i++)M.P.push({x:M.cx+rnd(-14,14),y:BB-18+rnd(-10,8),vx:rnd(-30,30),vy:rnd(-60,-10)});if(M.dis>=1&&M.P.length>=M.m)M.ph=2}}
 for(const p of M.P){if(Math.abs(p.x-M.rx)<46&&Math.abs(vr)>5){p.vx+=(vr-p.vx)*Math.min(1,dt*8);p.vy+=rnd(-1,1)*Math.abs(vr)*dt*6}
  p.vx+=(-p.vx*1.5+rnd(-1,1)*kick)*dt;p.vy+=(-p.vy*1.5+rnd(-1,1)*kick)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.x<BX0+8){p.x=BX0+8;p.vx=Math.abs(p.vx)}if(p.x>BX1-8){p.x=BX1-8;p.vx=-Math.abs(p.vx)}if(p.y<T+8){p.y=T+8;p.vy=Math.abs(p.vy)}if(p.y>BB-8){p.y=BB-8;p.vy=-Math.abs(p.vy)}}
 const k=[M.w,M.m,M.ph,M.cx.toFixed(1),M.cy.toFixed(1),M.rx.toFixed(1),M.P.map(p=>p.x.toFixed(0)+p.y.toFixed(0)).join(),M.t.toFixed(2),M.t%1===0].join();if(k===M.key)return;M.key=k;
 let o=card()+`<rect x="${BX0}" y="${f1(T)}" width="${BX1-BX0}" height="${f1(BB-T)}" fill="#d6eef9"/>`;
 for(const p of M.P)o+=`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="6" fill="${OR}" stroke="#fff" stroke-width="1.5"/>`;
 if(M.ph<2){const left=M.ph===0?1:1-M.dis,cy=M.ph===0?M.cy:Math.min(BB-22,M.cy0+(BB-22-M.cy0)*Math.min(1,M.t/.6)**2),cx=M.cx,s=24*Math.cbrt(M.m/5)*Math.cbrt(left)+(left>0?4:0);if(left>.02)o+=`<rect x="${f1(cx-s/2)}" y="${f1(cy-s/2)}" width="${f1(s)}" height="${f1(s)}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+(M.ph===0?tx(cx,cy-34,'砂糖 '+M.m+'g',INK,16):'')}
 // ガラス棒
 o+=`<rect x="${f1(M.rx-5)}" y="${f1(T-90)}" width="10" height="${f1(BB-14-(T-90))}" rx="5" fill="#eef7fb" stroke="#7d93a0" stroke-width="2.5"/>`;
 o+=`<path d="M${BX0} 100V${BB}Q${BX0} ${BB+14} ${BX0+14} ${BB+14}H${BX1-14}Q${BX1} ${BB+14} ${BX1} ${BB}V100" fill="none" stroke="#7d93a0" stroke-width="5"/>`+tx(BX0-10,T+6,'液面',`#3b6f8f`,14,'end')+tx(M.rx,T-100,'ガラス棒',GY,13);
 o+=`<g transform="translate(500 150)"><rect x="-10" y="-30" width="110" height="140" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/><circle cx="20" cy="0" r="6" fill="${OR}" stroke="#fff" stroke-width="1.5"/>${tx(36,5,'砂糖の粒',INK,13,'start')}<circle cx="20" cy="30" r="6" fill="#d6eef9" stroke="#7d93a0" stroke-width="1.5"/>${tx(36,35,'水',INK,13,'start')}${tx(45,74,'粒は本当は',GY,12)}${tx(45,92,'見えない大きさ',GY,12)}</g>`;
 $('pqs1').firstChild.innerHTML=o;at('pqsh',M.rx,T-50);if(M.ph===0)at('pqsc',M.cx,M.cy);else at('pqsc',-200,-200);$('pqswo').textContent=M.w+' g';$('pqsmo').textContent=M.m+' g';$('pqsgo').disabled=M.ph!==0;
 const c=M.m/(M.w+M.m)*100;cellsV('pqscell',[['溶液の質量',(M.w+M.m)+' g'],['質量パーセント濃度',c.toFixed(1)+' %']]);
 put('pqssay',M.ph===0?'砂糖のかたまりを指でつかんで、ビーカーに入れよう（「砂糖を入れる」でもよい）。ガラス棒は指で左右に動かせます。':M.ph===1?'砂糖の粒が、水の粒の間に入りこんで広がっていきます。<b>ガラス棒でかき混ぜる</b>と、早くとけて早く広がります。':`砂糖の粒は液全体に<b>均一に</b>広がり、時間がたっても下にたまりません。液は<b>すき通って</b>います。<br><b>質量パーセント濃度</b>＝溶質の質量÷溶液の質量×100＝${M.m}÷${M.w+M.m}×100＝<b>${c.toFixed(1)}%</b>`)};
animate($('pqs1'),step);
parts.solution={get:()=>({w:M.w,m:M.m}),start:d=>{if(d){M.w=d.w;M.m=d.m}M.ph=0;M.dis=0;M.t=0;M.P=[];M.rx=M.prx=400;M.E=0;home();M.key='';setv('pqsw',M.w,1);setv('pqsm',M.m,1);step(0)}};
}

/* ---- 3. 溶解度と再結晶 ---- */
const TT=[0,10,20,30,40,50,60,70,80];
const SB={kno:['硝酸カリウム',[13.3,22.0,31.6,45.6,63.9,85.5,109,138,169],'#c0392b','#f2c4bd'],nacl:['塩化ナトリウム',[35.7,35.8,35.9,36.1,36.3,36.7,37.1,37.5,38.0],BL,'#c3d6f2'],boric:['ホウ酸',[2.8,3.7,4.9,6.8,8.9,11.4,14.9,18.7,23.5],GR,'#c2e3cd']};
const SOL=(k,t)=>lerpT(t,TT,SB[k][1]);
// 結晶の形（硝酸カリウムは針、塩化ナトリウムは立方体、ホウ酸はうろこ状）
const crys=(k,x,y,a)=>k==='kno'?`<rect x="${x-14}" y="${y-2.5}" width="28" height="5" rx="1" fill="#fff" stroke="${INK}" stroke-width="1.5" transform="rotate(${a/6-15} ${x} ${y})"/>`:k==='nacl'?`<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="#fff" stroke="${INK}" stroke-width="1.5" transform="rotate(${a/8} ${x} ${y})"/>`:`<path d="M${x-10} ${y}l5 -6h10l5 6l-5 6h-10Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
{
// 溶解度曲線（目もりは固定）の上に、入れた量の棒を1本立てる。温度を変えると棒が曲線にそって動き、曲線より上に出た分が結晶になる
const M={s:'kno',t:60,m:80,T:60,Mm:80,key:''},GX0=60,GX1=570,GY0=330,GY1=40,YM=180,gx=t=>GX0+(GX1-GX0)*t/80,gy=v=>GY0-(GY0-GY1)*v/YM;
const sb=btns('pqkb',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.key=''});
inp('pqkt',v=>{M.t=v});inp('pqkm',v=>{M.m=v});
$('pqk1').innerHTML='<g></g><rect id="pqkh" fill="transparent" class="grab"/>';
dragOn('pqk1','pqkh',p=>{M.t=Math.round(Math.max(0,Math.min(80,(p.x-GX0)/(GX1-GX0)*80)));setv('pqkt',M.t,1);M.key=''});
const box=(x,y,w,lines,col=INK)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${lines.length*18+10}" rx="8" fill="#fff" stroke="${col}" stroke-width="2"/>`+lines.map((l,i)=>tx(x+9,y+20+i*18,l,col,13,'start')).join('');
const step=dt=>{M.T=ease(M.T,M.t,dt,7);M.Mm=ease(M.Mm,M.m,dt,7);if(Math.abs(M.T-M.t)<.05)M.T=M.t;if(Math.abs(M.Mm-M.m)<.05)M.Mm=M.m;
 const k=[M.s,M.T.toFixed(2),M.T%1===0,M.Mm.toFixed(2),M.Mm%1===0].join();if(k===M.key)return;M.key=k;
 const[nm,Y,c,cl]=SB[M.s],T=M.T,m=M.Mm,S=SOL(M.s,T),dis=Math.min(m,S),cr=Math.max(0,m-S);
 let o=card();
 for(let v=0;v<=YM;v+=20)o+=ln(GX0,gy(v),GX1,gy(v),'#dde7ec',1.2,'stroke-dasharray="4 4"')+tx(GX0-8,gy(v)+5,v,GY,12,'end');
 for(let t=0;t<=80;t+=10)o+=ln(gx(t),GY0,gx(t),GY1,'#dde7ec',1.2,'stroke-dasharray="4 4"')+tx(gx(t),GY0+20,t,GY,12);
 o+=tx(GX0+10,GY1-14,'水100gにとける量（g）',GY,12,'start')+tx(GX1,GY0+39,'水の温度（℃）',GY,12,'end');
 // 曲線（ほかの物質はうすく）
 for(const[kk,[n,YY,cc]]of Object.entries(SB)){const d=TT.map((t,i)=>`${i?'L':'M'}${f1(gx(t))} ${f1(gy(YY[i]))}`).join('');o+=`<path d="${d}" fill="none" stroke="${cc}" stroke-width="${kk===M.s?4:2}" opacity="${kk===M.s?1:.25}" clip-path="url(#pqkc)"/>`}
 o=o.replace('<rect width="620"',`<clipPath id="pqkc"><rect x="${GX0}" y="${GY1-6}" width="${GX1-GX0+10}" height="${GY0-GY1+6}"/></clipPath><rect width="620"`);
 // 棒（灰色＝とけている、白＝結晶）
 const x=gx(T),w=32,mm=Math.min(m,YM);
 o+=`<rect x="${f1(x-w/2)}" y="${f1(gy(dis))}" width="${w}" height="${f1(GY0-gy(dis))}" fill="${cl}"/>`;
 if(cr>0){o+=`<rect x="${f1(x-w/2)}" y="${f1(gy(mm))}" width="${w}" height="${f1(gy(dis)-gy(mm))}" fill="#fff"/>`+ln(x-w/2,gy(dis),x+w/2,gy(dis),INK,2);const h=gy(dis)-gy(mm),n=Math.min(12,Math.floor(h/15));for(let i=0;i<n;i++)o+=crys(M.s,x+(i%2?6:-6),gy(mm)+9+i*(h-10)/Math.max(1,n),i*53)}
 o+=`<rect x="${f1(x-w/2)}" y="${f1(gy(mm))}" width="${w}" height="${f1(GY0-gy(mm))}" fill="none" stroke="${INK}" stroke-width="2.5"/><circle cx="${f1(x)}" cy="${f1(gy(Math.min(S,YM)))}" r="5" fill="${c}" stroke="#fff" stroke-width="2"/>`;
 o+=`<path d="M${GX0} ${GY1-20}V${GY0}H${GX1+16}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
 // 吹き出し
 const R=x<GX0+190,bx=R?x+w/2+12:x-w/2-12-112;   // 左が狭いときは、両方とも右に出す
 let yc=Math.max(GY1,gy(mm)),yd=Math.min(GY0-46,Math.max(GY1+50,gy(dis)+6));if(cr>0)yd=Math.max(yd,yc+52);
 if(cr>0)o+=box(bx,yc,112,[f1(cr)+'gは','結晶になる'],RC);
 o+=box(bx,yd,112,[Math.round(T)+'℃：'+f1(dis)+'g','はとけている']);
 // 式
 o+=`<rect x="40" y="382" width="540" height="60" rx="12" fill="#eaf4fb" stroke="#1f6fd0" stroke-width="2.5"/>`;
 o+=cr>0?tx(310,411,`${Math.round(m)}g − ${f1(S)}g ＝ ${f1(cr)}g`,'#1f6fd0',24)+tx(310,428,`${Math.round(T)}℃では、${f1(cr)}gが結晶として出てくる。`,INK,14).replace('y="428.0"','y="433.0"'):tx(310,411,`${Math.round(m)}g ≦ ${f1(S)}g`,'#1f6fd0',22)+tx(310,428,`${Math.round(T)}℃では全部とける。結晶は出てこない。`,INK,14).replace('y="428.0"','y="433.0"');

 $('pqk1').firstChild.innerHTML=o;{const h=$('pqkh'),top=Math.min(gy(mm),GY0-40);h.setAttribute('x',f1(x-w/2-14));h.setAttribute('y',f1(top-10));h.setAttribute('width',w+28);h.setAttribute('height',f1(GY0-top+10))}sb();$('pqkto').textContent=M.t+' ℃';$('pqkmo').textContent=M.m+' g';
 cellsV('pqkcell',[[Math.round(T)+'℃でとける最大の量',f1(S)+' g'],['出てくる結晶',f1(cr)+' g']]);
 put('pqksay',`水100gにとける最大の量を<b>溶解度</b>といい、曲線で表したものを<b>溶解度曲線</b>といいます。棒が曲線より上に出た分は、とけきれずに<b>結晶</b>になります。一度とかしてから冷やして結晶を取り出すことを<b>再結晶</b>といいます。棒グラフを指で左右に動かしても、温度を変えられます。${M.s==='nacl'?'塩化ナトリウムは温度で溶解度がほとんど変わらないので、冷やしてもほとんど出てきません。水を<b>蒸発</b>させて取り出します（となりのページ）。':''}`)};
animate($('pqk1'),step);
parts.solubility={get:()=>({s:M.s,t:M.t,m:M.m}),start:d=>{if(d){M.s=d.s;M.t=d.t;M.m=d.m}M.T=M.t;M.Mm=M.m;M.key='';setv('pqkt',M.t,1);setv('pqkm',M.m,1);step(0)}};
}

/* ---- 3b. 水を蒸発させて取り出す ---- */
{
const M={s:'nacl',m:30,w:100,run:false,key:''},T60=60;
const sb=btns('pqeb',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.w=100;M.run=false;M.key=''});
inp('pqem',v=>{M.m=v;M.w=100;M.run=false;M.key=''});
$('pqego').onclick=()=>{if(M.w<=0)return;M.run=!M.run;M.key=''};$('pqere').onclick=()=>{M.w=100;M.run=false;M.key=''};
const CR=[...Array(40)].map((_,i)=>[300+((i*41)%150)-75,330-((i*7)%10),(i*47)%180]);
const step=dt=>{if(M.run){M.w=Math.max(0,M.w-dt*9);if(M.w<=0)M.run=false}
 const k=[M.s,M.m,M.w.toFixed(1),M.run].join();if(k===M.key)return;M.key=k;
 const[nm,Y,c,cl]=SB[M.s],cap=SOL(M.s,T60)*M.w/100,cr=Math.max(0,M.m-cap);
 let o=card();
 // 時計皿（金網の上）。液はしだいに浅くなり、結晶は皿の上に残る
 const cy=x=>270+30*(1-((x-300)/110)**2),d=M.w/100;
 o+=`<path d="M190 270Q300 330 410 270" fill="#fff" stroke="#7d93a0" stroke-width="4"/>`;
 if(M.w>0){const y=300-26*d,hw=110*Math.sqrt(Math.max(0,1-(y-270)/30));o+=`<path d="M${f1(300-hw)} ${f1(y)}Q300 ${f1(600-y)} ${f1(300+hw)} ${f1(y)}Z" fill="#cfe9f7"/>`}
 const n=Math.min(CR.length,Math.round(cr/1.5));for(let i=0;i<n;i++){const[x0,,a]=CR[i],x=300+(x0-300)*.9;o+=crys(M.s,x,cy(x)-5,a)}
 o+=`<path d="M190 270Q300 330 410 270" fill="none" stroke="#7d93a0" stroke-width="4"/>`;
 if(M.run)for(let i=0;i<4;i++){const p=(M.w*.3+i*.25)%1;o+=`<path d="M${270+i*20} ${f1(250-p*80)}q8 -10 0 -20q-8 -10 0 -20" fill="none" stroke="#b8c7cf" stroke-width="3" opacity="${f1(1-p)}"/>`}
 o+=ln(170,302,430,302,'#5c6f7a',4)+`<path d="M180 302h240" stroke="#9aa7b0" stroke-width="8" stroke-dasharray="2 4"/>`+ln(200,302,185,392,'#5c6f7a',4)+ln(400,302,415,392,'#5c6f7a',4)+ln(300,302,300,312,'#5c6f7a',4)+burner(300,350,M.run)+tx(420,262,'時計皿',GY,13,'start')+tx(436,306,'金網',GY,12,'start');
 o+=tx(300,40,nm+' '+M.m+'g をとかした水溶液',INK,17)+tx(300,64,'温度は'+T60+'℃のまま、水だけを蒸発させる',GY,13);
 // 右：入れた量ととける最大量の棒
 const by=400,sc=1.6,bar=(x,v,col,lab)=>`<rect x="${x}" y="${f1(by-Math.min(v,160)*sc)}" width="40" height="${f1(Math.min(v,160)*sc)}" rx="3" fill="${col}"/>`+tx(x+20,by+18,lab,INK,12)+tx(x+20,by-Math.min(v,160)*sc-8,f1(v)+'g',INK,13);
 o+=bar(480,cap,cl,'とける量')+bar(540,M.m,c,'入れた量')+ln(470,by,600,by,INK,2);
 $('pqe1').innerHTML=o;sb();$('pqemo').textContent=M.m+' g';$('pqego').textContent=M.run?'止める':M.w<=0?'水がなくなった':'加熱する';
 cellsV('pqecell',[['残りの水',f1(M.w)+' g'],['この水にとける最大の量',f1(cap)+' g'],['出てきた結晶',f1(cr)+' g'],['',' ']]);
 put('pqesay',`水が減ると、とけることのできる量も減ります（水${f1(M.w)}gには最大 ${f1(cap)}g）。入れた量より少なくなると、その差が<b>結晶</b>になって出てきます。${M.s==='nacl'?'塩化ナトリウムのように、温度で溶解度があまり変わらない物質は、この方法で結晶を取り出します。':''}`)};
animate($('pqe1'),step);
parts.solevap={get:()=>({s:M.s,m:M.m}),start:d=>{if(d){M.s=d.s;M.m=d.m}M.w=100;M.run=false;M.key='';setv('pqem',M.m,1);step(0)}};
}

/* ---- 4. 状態変化と粒子 ---- */
{
const SB={w:['水',0,100],wax:['ロウ',55,999]},N=48,R=11,X0=178,X1=442,YB=400;
// 固体の並び方：ロウはすき間なくきれいに並ぶ。水（氷）はすき間の多い六角形の並び方をする
const lat={};
lat.wax=[...Array(N)].map((_,i)=>[X0+R+1+(i%12)*22,YB-R-1-Math.floor(i/12)*22]);
{const b=24.5,P=[];for(let j=0;j<12;j++)for(let i=-2;i<14;i++){const x0=X0+R+2+i*b*Math.sqrt(3)+(j%2)*b*Math.sqrt(3)/2,y0=YB-R-2-j*1.5*b;for(const[dx,dy]of[[0,0],[0,-b]])P.push([x0+dx,y0+dy])}
 lat.w=P.filter(([x,y])=>x>=X0+R&&x<=X1-R&&y<=YB-R).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,N)}
const solidH=k=>YB-Math.min(...lat[k].map(p=>p[1]))+R+2;
const Hs={w:solidH('w'),wax:solidH('wax')},Hl={w:solidH('w')/1.1,wax:solidH('wax')/.88};
const M={s:'w',t:-10,h:0,P:[],key:''};
M.P=lat.w.map(([x,y])=>({x,y,vx:0,vy:0}));
const st=()=>{const[n,mp,bp]=SB[M.s];return M.t<mp?0:M.t<bp?1:2};
const H=()=>[Hs[M.s],Hl[M.s],330][st()];
const sb=btns('pqpb',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.key=''});
inp('pqpt',v=>{M.t=v});
const step=dt=>{const s=st();M.h=ease(M.h||H(),H(),dt,4);const top=YB-M.h;
 if(s===0){const L=lat[M.s],amp=.6+(M.t+30)/40;M.P.forEach((p,i)=>{p.x=ease(p.x,L[i][0]+rnd(-amp,amp),dt,8);p.y=ease(p.y,L[i][1]+rnd(-amp,amp),dt,8);p.vx=p.vy=0})}
 else{const sp=s===1?70+M.t*.4:220+M.t,n=Math.max(1,Math.ceil(dt/.01)),h=dt/n;
  for(let q=0;q<n;q++){for(const p of M.P){p.vx+=rnd(-1,1)*sp*5*h;p.vy+=rnd(-1,1)*sp*5*h;const v=Math.hypot(p.vx,p.vy)||1;if(v>sp){p.vx*=sp/v;p.vy*=sp/v}p.x+=p.vx*h;p.y+=p.vy*h;if(p.x<X0+R){p.x=X0+R;p.vx=Math.abs(p.vx)}if(p.x>X1-R){p.x=X1-R;p.vx=-Math.abs(p.vx)}if(p.y<top+R){p.y=top+R;p.vy=Math.abs(p.vy)}if(p.y>YB-R){p.y=YB-R;p.vy=-Math.abs(p.vy)}}
   const D=2*R*(s===1?1.04:1);for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=M.P[i],b=M.P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<D){const m=(D-d)/2,ux=dx/d,uy=dy/d;a.x-=ux*m;a.y-=uy*m;b.x+=ux*m;b.y+=uy*m}}}}
 const c=M.s==='w'?'#4aa3df':'#e8b04a';
 let o=card()+`<rect x="${X0}" y="${f1(top)}" width="${X1-X0}" height="${f1(M.h)}" fill="${c}" opacity=".08"/>`;
 for(const p of M.P)o+=`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${R}" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
 o+=`<rect x="${X0-6}" y="${f1(top-14)}" width="${X1-X0+12}" height="14" rx="3" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/><rect x="${(X0+X1)/2-6}" y="40" width="12" height="${f1(Math.max(0,top-54))}" fill="#9aa7b0"/>`;
 o+=`<path d="M${X0-6} 40V${YB+6}H${X1+6}V40" fill="none" stroke="#7d93a0" stroke-width="5"/>`+ln(X1+30,YB,X1+30,YB-M.h,RC,3)+ln(X1+22,YB,X1+38,YB,RC,3)+ln(X1+22,YB-M.h,X1+38,YB-M.h,RC,3)+tx(X1+46,YB-M.h/2+5,'体積',RC,15,'start');
 o+=tx(95,80,['固体','液体','気体'][s],INK,30)+tx(95,112,SB[M.s][0]+' '+M.t+'℃',GY,15);
 $('pqp1').innerHTML=o;sb();$('pqpto').textContent=M.t+' ℃';
 const vol=s===2?'約1700倍':s===1?'1':(M.s==='w'?'1.1くらい（大きい）':'0.9くらい（小さい）');
 cellsV('pqpcell',[['状態',['固体','液体','気体'][s]],['体積（液体を1として）',vol],['粒の数',N+'個（同じ）'],['質量','変わらない']]);
 put('pqpsay',s===0?(M.s==='w'?'<b>固体（氷）</b>：粒は決まった位置で、その場でふるえています。ふつうの物質は粒がすき間なく並びますが、<b>水は特別な並び方（すき間の多い六角形）をする</b>ので、<b>氷のほうが水より体積が大きく</b>なります。氷が水に浮くのはこのためです。':'<b>固体</b>：粒が<b>きれいに整列</b>していて、<b>すき間が小さい</b>。粒は決まった位置で、その場でふるえています。だから、液体より体積が小さくなります。'):s===1?`<b>液体</b>：粒どうしは<b>ふれ合っています</b>が、<b>自由に動き回り</b>、固体より<b>すき間が大きい</b>状態です。${M.s==='wax'?'ロウの沸点はもっと高いので、この温度では気体になりません。':''}`:'<b>気体</b>：粒は自由に飛びまわり、間がとても広くなります。体積は液体のときの約1700倍（水の場合）。図では分かりやすく小さくかいています。')};
animate($('pqp1'),step);
parts.statechg={get:()=>({s:M.s,t:M.t}),start:d=>{if(d){M.s=d.s;M.t=d.t}M.h=0;M.P=lat[M.s].map(([x,y])=>({x,y,vx:0,vy:0}));setv('pqpt',M.t,1);step(0)}};
}

/* ---- 5. 融点と沸点（加熱のグラフ） ---- */
{
const SB={w:['水',-20,0,100,[1,4,5],20],eth:['エタノール',0,-115,78,[0,0,2.2],35.5]};
const M={s:'w',q:1,t:0,run:false,L:[],key:''},GX0=60,GX1=420,GY0=400,GY1=50,gx=t=>GX0+(GX1-GX0)*t/20,gy=v=>GY0-(GY0-GY1)*(v+30)/140;
const therm=(x,T)=>{const yt=v=>290-(v+30)/140*190;let s=`<rect x="${x-6}" y="90" width="12" height="204" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`;for(let v=-20;v<=100;v+=20)s+=ln(x+6,yt(v),x+12,yt(v),INK,1.5)+tx(x+16,yt(v)+4,v,GY,10,'start');return s+`<rect x="${x-3}" y="${f1(yt(T))}" width="6" height="${f1(298-yt(T))}" fill="${RC}"/><circle cx="${x}" cy="300" r="9" fill="${RC}" stroke="${INK}" stroke-width="2"/>`};
const temp=(s,q,t)=>{const[n,T0,mp,bp,[a,b,c]]=SB[s];t/=q;if(s==='eth')return Math.min(bp,T0+(bp-T0)*t/c);if(t<a)return T0+(0-T0)*t/a;if(t<a+b)return mp;if(t<a+b+c)return mp+(bp-mp)*(t-a-b)/c;return bp};
const phase=(s,q,t)=>{const[n,T0,mp,bp,[a,b,c]]=SB[s];t/=q;if(s==='eth')return t<c?'液体':'液体と気体（ふっとう中）';return t<a?'固体':t<a+b?'固体と液体（とけている途中）':t<a+b+c?'液体':'液体と気体（ふっとう中）'};
const ss=btns('pqhs',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.t=0;M.run=false;M.key=''});
$('pqhgo').onclick=()=>{if(M.t>=20)return;M.run=!M.run};$('pqhre').onclick=()=>{M.t=0;M.run=false;M.L=[];M.key=''};
for(const q of[1,2])$('pqhq'+q).onclick=()=>{if(M.t>0)M.L.push({s:M.s,q:M.q,t:M.t});M.L=M.L.slice(-2);M.q=q;M.t=0;M.run=false;M.key=''};
const path=(s,q,T)=>{let d='';for(let t=0;t<=T+1e-9;t+=.1)d+=`${d?'L':'M'}${f1(gx(t))} ${f1(gy(temp(s,q,t)))}`;return d};
const step=dt=>{if(M.run){M.t=Math.min(20,M.t+dt*1.6);if(M.t>=20)M.run=false}
 const k=[M.s,M.q,M.t.toFixed(2),M.t%1===0,M.run,M.L.length].join();if(k===M.key)return;M.key=k;
 let o=card();for(let v=-20;v<=100;v+=20)o+=ln(GX0,gy(v),GX1,gy(v),v===0?'#b8c7cf':'#dde7ec',1.2)+tx(GX0-8,gy(v)+5,v,GY,12,'end');for(let t=0;t<=20;t+=4)o+=ln(gx(t),GY0,gx(t),GY1,'#dde7ec',1.2)+tx(gx(t),GY0+20,t,GY,12);
 o+=tx(GX0-4,GY1-16,'温度（℃）',GY,12,'start')+tx(GX1,GY0+38,'加熱した時間（分）',GY,12,'end');
 for(const r of M.L)o+=`<path d="${path(r.s,r.q,r.t)}" fill="none" stroke="#9aa7b0" stroke-width="3" stroke-dasharray="7 6"/>`+tx(gx(Math.min(r.t,19))-4,gy(temp(r.s,r.q,r.t))-10,SB[r.s][0]+(r.q>1?'・2倍':''),GY,12,'end');
 if(M.t>0)o+=`<path d="${path(M.s,M.q,M.t)}" fill="none" stroke="${RC}" stroke-width="5" stroke-linejoin="round"/>`;
 const T=temp(M.s,M.q,M.t),ph=phase(M.s,M.q,M.t);o+=`<circle cx="${f1(gx(M.t))}" cy="${f1(gy(T))}" r="7" fill="${RC}" stroke="#fff" stroke-width="2"/>`;
 const[n,T0,mp,bp]=SB[M.s];o+=tx(GX1-4,gy(bp)-8,'沸点 '+bp+'℃',BL,13,'end');if(M.s==='w')o+=tx(GX1-4,gy(mp)-8,'融点 '+mp+'℃',BL,13,'end');
 // ビーカー
 const ice=M.s==='w'?Math.max(0,Math.min(1,1-(M.t/M.q-1)/4)):0,boil=ph.includes('ふっとう');
 const big=M.q>1,BXL=big?444:462,BR=big?596:578,LT=big?198:230,RIM=big?166:200;o+=`<rect x="${BXL}" y="${LT}" width="${BR-BXL}" height="${340-LT}" fill="${M.s==='w'?'#bfe3f5':'#e3f1f7'}"/>`;if(ice>0){const sol=ice>=1&&M.t/M.q<1,r=Math.sqrt(ice),W=BR-BXL-6,H=344-LT,w=sol?BR-BXL:W*(.35+.6*r),h=sol?H:Math.max(16,(H-14)*r),x=(BXL+BR)/2-w/2,y=sol?LT-9:LT-Math.max(4,h*.09);o+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h+(sol?6:0))}" rx="${sol?2:9}" fill="#f7fcfe" stroke="#8fb6c9" stroke-width="2.5"/>`+[[.18,.2,.4,.12],[.6,.3,.82,.18],[.25,.62,.5,.5],[.62,.8,.8,.66]].map(([a,b,c,d])=>ln(x+w*a,y+h*b,x+w*c,y+h*d,'#c4dde8',2.5)).join('')}
 if(boil)for(let i=0;i<8;i++){const y=330-((M.t*90+i*37)%100);o+=`<circle cx="${476+i*13}" cy="${f1(y)}" r="${3+i%3}" fill="#fff" stroke="#7d93a0" stroke-width="1.5"/>`}
 o+=`<path d="M${BXL} ${RIM}V340Q${BXL} 348 ${BXL+8} 348H${BR-8}Q${BR} 348 ${BR} 340V${RIM}" fill="none" stroke="#7d93a0" stroke-width="5"/>`+therm(big?578:560,T)+burner(520,368,M.run)+tx(500,72,Math.round(T)+'℃',RC,22);
 $('pqh1').innerHTML=o;ss();press($('pqhq1'),M.q===1);press($('pqhq2'),M.q===2);$('pqhgo').textContent=M.run?'止める':M.t>=20?'加熱しおわり':'加熱する';
 cellsV('pqhcell',[['時間',f1(M.t)+' 分'],['温度',Math.round(T)+' ℃'],['ようす',ph.replace(/（.*/,'')],['量',M.q===1?'ふつう':'2倍']]);
 put('pqhsay',`固体がとけて液体になる温度を<b>融点</b>、液体がふっとうする温度を<b>沸点</b>といいます。とけている間・ふっとうしている間は、加えた熱が状態を変えるのに使われるので、<b>温度が上がりません</b>（グラフが平らになる）。量を2倍にすると<b>時間は長くなりますが、融点・沸点は変わりません</b>。融点・沸点は物質によって決まっています。`)};
animate($('pqh1'),step);
parts.heatcurve={get:()=>({s:M.s,q:M.q}),start:d=>{if(d){M.s=d.s;M.q=d.q}M.t=0;M.run=false;M.L=[];M.key='';step(0)}};
}

/* ---- 6. 蒸留 ---- */
{
const M={t:0,run:false,sel:-1,key:''},GX0=250,GX1=596,GY0=420,GY1=300,gx=t=>GX0+(GX1-GX0)*t/10,gy=v=>GY0-(GY0-GY1)*(v-20)/80;
const temp=t=>t<3?20+60*(t/3)**1.3:t<9?80+19*((t-3)/6)**1.6:99+(t-9)*.5;
const TB=[['A',3,5,'強いエタノールのにおい','よく燃える'],['B',5,7,'少しエタノールのにおい','少し燃える'],['C',7,9,'ほとんどにおわない','燃えない']];
const fill=i=>Math.max(0,Math.min(1,(M.t-TB[i][1])/2));
$('pqrgo').onclick=()=>{if(M.t>=10)return;M.run=!M.run};$('pqrre').onclick=()=>{M.t=0;M.run=false;M.sel=-1;M.key=''};
for(let i=0;i<3;i++)$('pqrt'+i).onclick=()=>{M.sel=i;M.key=''};
const step=dt=>{if(M.run){M.t=Math.min(10,M.t+dt*.8);if(M.t>=10)M.run=false}
 const k=[M.t.toFixed(2),M.t%1===0,M.run,M.sel].join();if(k===M.key)return;M.key=k;
 const T=temp(M.t),boil=M.t>3&&M.t<10,cur=TB.findIndex(b=>M.t>=b[1]&&M.t<b[2]);
 const LV=190+24*(fill(0)+fill(1)+fill(2))/3;let o=card();
 // フラスコ
 o+=`<defs><clipPath id="pqrcl"><circle cx="120" cy="190" r="48"/></clipPath></defs><circle cx="120" cy="190" r="50" fill="#e9f3f6"/><rect x="70" y="${f1(LV)}" width="100" height="60" fill="#e6cfe9" clip-path="url(#pqrcl)"/>`+ln(120-Math.sqrt(2300-(LV-190)**2),LV,120+Math.sqrt(2300-(LV-190)**2),LV,'#a98bb0',1.8);
 if(boil)for(let i=0;i<6;i++)o+=`<circle cx="${92+i*11}" cy="${f1(228-((M.t*60+i*23)%34))}" r="${2+i%3}" fill="#fff" stroke="#9aa7b0"/>`;
 o+=`<path d="M108 30V142A50 50 0 1 0 132 142V30" fill="none" stroke="#7d93a0" stroke-width="4"/><path d="M132 70L300 120" stroke="#7d93a0" stroke-width="8" stroke-linecap="round"/><path d="M132 70L300 120" stroke="#f3f8fa" stroke-width="3" stroke-linecap="round"/>`+`<path d="M103 22H137L131 46H109Z" fill="#7a5a48" stroke="${INK}" stroke-width="2"/>`+ln(120,18,120,82,INK,3)+`<circle cx="120" cy="84" r="5" fill="${RC}"/>`+tx(120,16,Math.round(T)+'℃',RC,16)+tx(146,40,'温度計の球は枝の高さに',GY,12,'start')+tx(98,40,'ゴム栓',GY,12,'end');
 o+=`<circle cx="98" cy="226" r="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`+tx(178,226,'水＋エタノール',INK,13,'start')+burner(120,286,M.run);
 // 試験管と氷水
 o+=`<rect x="290" y="150" width="290" height="110" rx="8" fill="#d6eef9" stroke="#7d93a0" stroke-width="3"/>`+tx(560,276,'氷水',GY,12,'end');
 TB.forEach(([n],i)=>{const x=330+i*90,f=fill(i);o+=`<path d="M${x-14} 110V230a14 14 0 0 0 28 0V110" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+(f>0?`<path d="M${x-12} ${f1(244-f*60)}V230a12 12 0 0 0 24 0V${f1(244-f*60)}Z" fill="${['#f6d8f1','#ecdcf2','#dfe9f2'][i]}"/>`:'')+tx(x,100,n,i===cur?RC:INK,16)+(i===cur&&M.t<9?ln(300,120,x,118,'#7d93a0',3)+(M.run||boil?`<circle cx="${x}" cy="${f1(130+((M.t*120)%40))}" r="3" fill="#9fd3ef"/>`:''):'')});
 // グラフ
 for(let v=20;v<=100;v+=20)o+=ln(GX0,gy(v),GX1,gy(v),'#dde7ec',1)+tx(GX0-6,gy(v)+4,v,GY,11,'end');
 TB.forEach(([n,a,b],i)=>{o+=`<rect x="${f1(gx(a))}" y="${GY1}" width="${f1(gx(b)-gx(a))}" height="${GY0-GY1}" fill="${['#f6d8f1','#ecdcf2','#dfe9f2'][i]}" opacity=".5"/>`+tx((gx(a)+gx(b))/2,GY0-8,n,GY,13)});
 let d='';for(let t=0;t<=M.t+1e-9;t+=.05)d+=`${d?'L':'M'}${f1(gx(t))} ${f1(gy(temp(t)))}`;if(M.t>0)o+=`<path d="${d}" fill="none" stroke="${RC}" stroke-width="4"/>`;
 o+=tx(GX1,GY0+20,'時間（分）',GY,11,'end')+tx(GX0-6,GY1-8,'℃',GY,11,'end');
 $('pqr1').innerHTML=o;$('pqrgo').textContent=M.run?'止める':M.t>=10?'加熱しおわり':'加熱する';for(let i=0;i<3;i++)press($('pqrt'+i),M.sel===i);
 cellsV('pqrcell',[['温度',Math.round(T)+' ℃'],['集めている試験管',cur>=0?TB[cur][0]:M.t<3?'まだ出てこない':'—']]);
 let s='エタノールの沸点は約78℃、水は100℃です。沸点の低い<b>エタノールが先に多く出てきます</b>。液体を加熱して気体にし、それを冷やして再び液体として取り出す方法を<b>蒸留</b>といいます。';
 if(M.sel>=0){const[n,a,b,sm,fi]=TB[M.sel];s=fill(M.sel)<1?`試験管${n}には、まだ液体が集まりきっていません。加熱を続けよう。`:`<b>試験管${n}</b>：においは「${sm}」、火をつけると「<b>${fi}</b>」。${M.sel===0?'エタノールを多くふくんでいます。':M.sel===2?'ほとんどが水です。':'エタノールと水が混ざっています。'}`}
 put('pqrsay',s)};
animate($('pqr1'),step);
parts.distill={get:()=>({}),start:()=>{M.t=0;M.run=false;M.sel=-1;M.key='';step(0)}};
}

/* ---- 7. 気体の集め方 ---- */
{
const GS={o2:['酸素','二酸化マンガン＋うすい過酸化水素水','とけにくい','少し重い','#e0782a',[2,1,0],'火のついた線香を入れると、<b>炎を上げて燃える</b>'],co2:['二酸化炭素','石灰石＋うすい塩酸','少しとける','重い',GY,[2,2,0],'石灰水に通すと、<b>白くにごる</b>'],h2:['水素','亜鉛＋うすい塩酸','とけにくい','とても軽い',BL,[2,0,1],'マッチの火を近づけると、<b>ポンと音を立てて燃える</b>'],nh3:['アンモニア','塩化アンモニウム＋水酸化カルシウムを加熱','とてもとけやすい','軽い',GR,[0,0,2],'水でぬらした赤色リトマス紙が<b>青くなる</b>。鼻をさすにおい']};
const MN=['水上置換','下方置換','上方置換'];
const M={g:'o2',m:0,on:false,t:0,T:0,key:''};  // t：集め始めてからの時間（5秒でいっぱい）、T：動きの時計
const gb=btns('pqgb',Object.entries(GS).map(([k,v])=>[k,v[0]]),()=>M.g,k=>{M.g=k;M.on=false;M.t=0;M.key=''});
for(let i=0;i<3;i++)$('pqgm'+i).onclick=()=>{M.m=i;M.on=false;M.t=0;M.key=''};
$('pqggo').onclick=()=>{M.on=true;M.key=''};$('pqgre').onclick=()=>{M.on=false;M.t=0;M.key=''};
const W='#d6eef9',GL='#7d93a0';
const step=dt=>{if(M.on){M.t=Math.min(6,M.t+dt);M.T+=dt}const k=[M.g,M.m,M.on,Math.floor(M.T*40),Math.floor(M.t*40)].join();if(k===M.key)return;M.key=k;
 const G=GS[M.g],r=G[5][M.m],u=Math.min(1,M.t/5),c=G[4],nh=M.g==='nh3';
 let o=card();
 // 気体を発生させる装置
 if(nh)o+=`<g transform="rotate(-12 120 230)"><path d="M60 230H190a18 18 0 0 1 0 36H60Z" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="120" y="244" width="66" height="18" rx="6" fill="#eee6d6"/></g>`+burner(150,300,M.on);
 else o+=`<path d="M105 156V200L66 300a12 12 0 0 0 11 18H183a12 12 0 0 0 11-18L155 200V156" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M84 262H176L194 300a12 12 0 0 1-11 18H77a12 12 0 0 1-11-18Z" fill="#e3f1f7"/>`+(M.on?[0,1,2,3,4].map(i=>`<circle cx="${95+i*18}" cy="${f1(306-((M.T*70+i*19)%40))}" r="4" fill="#fff" stroke="${c}" stroke-width="2"/>`).join(''):'')+({o2:[...Array(34)].map((_,i)=>`<circle cx="${f1(82+i*2.85)}" cy="${f1(314-(i*13)%9)}" r="${2.4+i%3*.5}" fill="#2f2b2a"/>`).join(''),co2:[[86,307,11],[106,309,9],[124,306,11],[145,309,9],[164,307,11],[114,298,7],[152,299,7]].map(([x,y,r])=>`<path d="M${x-r} ${y+r*.7}L${x-r*.8} ${y-r*.4}L${x-r*.1} ${y-r*.8}L${x+r*.8} ${y-r*.3}L${x+r} ${y+r*.7}Z" fill="#e9e4d8" stroke="#8d8676" stroke-width="1.8" stroke-linejoin="round"/>`).join(''),h2:[[88,309,0],[108,311,12],[128,308,-10],[148,311,8],[168,309,-6],[118,301,20],[144,301,-18]].map(([x,y,a])=>`<rect x="${x-10}" y="${y-4}" width="20" height="8" rx="2" fill="#a9b5bd" stroke="#55656f" stroke-width="1.8" transform="rotate(${a} ${x} ${y})"/>`).join('')}[M.g]||'')+`<rect x="118" y="80" width="8" height="215" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M104 50H140L126 80H118Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="98" y="140" width="64" height="18" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2"/>`;
 const S0=nh?'M62 238V110':'M150 140V110';const rg=G[1].split('＋');o+=tx(130,30,G[0]+'を発生',c,16)+tx(130,408,rg[0]+'＋',GY,12)+tx(130,426,rg.slice(1).join('＋'),GY,12);
 const tube=d=>`<path d="${d}" fill="none" stroke="${GL}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f3f8fa" stroke-width="2.5" stroke-linejoin="round"/>`;
 const dots=(n,x0,x1,y0,y1)=>{let s='';if(y1<y0+4)return s;for(let i=0;i<n;i++){const fx=((i*53)%100)/100,fy=((i*37)%100)/100,x=x0+fx*(x1-x0)+Math.sin(M.T*(1.1+(i%5)*.37)+i)*7,y=y0+fy*(y1-y0)+Math.cos(M.T*(1.3+(i%4)*.41)+i*2)*6;s+=`<circle cx="${f1(Math.max(x0,Math.min(x1,x)))}" cy="${f1(Math.max(y0,Math.min(y1,y)))}" r="4" fill="${c}"/>`}return s};  // 集めた気体の粒は、その場でゆらゆら動く
 const BX=410,BW=90;
 if(M.m===0){
  // 水そうに水を入れ、水を満たした集気びんを逆さに立てる。ガラス管の先をびんの口の下に入れる
  const ok=r>0,top=140,mouth=340,gas=ok?u*(mouth-top-30):0;
  o+=`<rect x="320" y="290" width="270" height="120" fill="${W}"/>`;
  o+=`<rect x="${BX+3}" y="${top+3}" width="${BW-6}" height="${mouth-top-3}" fill="${W}"/><rect x="${BX+3}" y="${top+3}" width="${BW-6}" height="${f1(gas)}" fill="#fff"/>`+dots(ok?Math.round(u*16):0,BX+10,BX+BW-10,top+12,top+gas-4);
  o+=tube(S0+`H350V395H${BX+BW/2}V${mouth+8}`);
  const bub=[0,1,2,3].map(i=>{const p=(M.T*1.3+i*.25)%1;return ok?`<circle cx="${BX+BW/2+((i%2)*8-4)}" cy="${f1(mouth+4-p*(mouth-top-gas-10))}" r="${f1(5-2*p)}" fill="#fff" stroke="${c}" stroke-width="1.8"/>`:`<circle cx="${BX+BW/2+((i%2)*8-4)}" cy="${f1(mouth+4-p*26)}" r="${f1(5*(1-p))}" fill="#fff" stroke="${c}" stroke-width="1.8" opacity="${f1(1-p)}"/>`}).join('');
  o+=(M.on?bub:'')+`<path d="M${BX} ${mouth}V${top+12}Q${BX} ${top} ${BX+12} ${top}H${BX+BW-12}Q${BX+BW} ${top} ${BX+BW} ${top+12}V${mouth}" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
  o+=`<path d="M320 250V410H590V250" fill="none" stroke="${GL}" stroke-width="5"/>`+ln(320,290,590,290,'#5a8fb0',2)+tx(560,282,'水そう',GY,12,'end')+tx(BX+BW+8,top+20,'集気びん',GY,12,'start');
  if(!ok&&M.on)o+=tx(BX+BW/2,top-14,'水にとけてしまい、たまらない',RC,15)}
 else{const down=M.m===1,lighter=G[3].includes('軽'),ok=down?!lighter:lighter;
  if(down){const top=190,bot=400;o+=tube(S0+`H${BX+BW/2}V${bot-18}`)+`<path d="M${BX} ${top}V${bot-12}Q${BX} ${bot} ${BX+12} ${bot}H${BX+BW-12}Q${BX+BW} ${bot} ${BX+BW} ${bot-12}V${top}" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
   if(ok){const h=u*(bot-top-10);o+=dots(Math.round(u*18),BX+8,BX+BW-8,bot-h+6,bot-8)}}
  else{const top=140,bot=350;o+=`<path d="M${BX} ${bot}V${top+12}Q${BX} ${top} ${BX+12} ${top}H${BX+BW-12}Q${BX+BW} ${top} ${BX+BW} ${top+12}V${bot}" fill="none" stroke="${INK}" stroke-width="3.5"/>`+tube(S0+`H300V390H${BX+BW/2}V${top+18}`);
   if(ok){const h=u*(bot-top-10);o+=dots(Math.round(u*18),BX+8,BX+BW-8,top+8,top+h-6)}}
  if(!ok&&M.on){const top=down?190:140,bot=down?400:350;o+=[0,1,2,3,4].map(i=>{const p=((M.T*.8+i*.2)%1);return`<circle cx="${BX+20+i*12}" cy="${f1(down?bot-20-p*(bot-top+40):top+20+p*(bot-top+40))}" r="4" fill="${c}" opacity="${f1(1-p)}"/>`}).join('')+tx(BX+BW/2,down?top-12:bot+24,down?'軽いので外へにげる':'重いので下へ出ていく',RC,15)}}
 o+=tx(465,60,MN[M.m],INK,20)+tx(465,86,['○ 集められる','△ 集められるが向かない','× 集められない'][[2,1,0].indexOf(r)],r===2?GR:r===1?OR:RC,16);
 $('pqg1').innerHTML=o;gb();$('pqggo').disabled=M.on;for(let i=0;i<3;i++)press($('pqgm'+i),M.m===i);
 cellsV('pqgcell',[['水へのとけやすさ',G[2]],['空気とくらべた重さ',G[3]]]);
 const why=r===2?'この集め方でよい。':M.m===0?'水にとけやすいので、水上置換では集められません。':M.m===1?(G[3].includes('軽')?'空気より軽いので、下方置換では集められません。':'集められますが、空気がまざりやすいので水上置換のほうが向いています。'):(G[3].includes('重')?'空気より重いので、上方置換では集められません。':'集められますが、水にとけにくいので水上置換のほうが向いています。');
 put('pqgsay',`<b>${G[0]}</b>（${G[1]}）：${why}<br>水にとけにくい気体は<b>水上置換</b>（水を満たした集気びんを水そうに逆さに立て、ガラス管から気体を入れる）。とけやすく空気より重い気体は<b>下方置換</b>、とけやすく空気より軽い気体は<b>上方置換</b>で集めます。<br>確かめ方：${G[6]}。`)};
animate($('pqg1'),step);
parts.gasmake={get:()=>({g:M.g,m:M.m}),start:d=>{if(d){M.g=d.g;M.m=d.m}M.on=false;M.t=0;M.T=0;M.key='';step(0)}};
}

/* ---- 8. アンモニアの噴水 ---- */
{
// 流れ：①スポイトの水を入れる → ②アンモニアが水にとける → ③フラスコの中の気圧が下がる → ④水が吸い上げられる → ⑤噴水（指示薬の色が変わる）
const IND={pp:['フェノールフタレイン液','#e6f4fb','#9fd0ea','#f48fb8','#e8559b','無色','赤（ピンク）','アルカリ性なので、フェノールフタレイン液が<b>赤く</b>なります'],btb:['BTB液','#b9dfa0','#8fcf6a','#6f9fe6','#3d74d1','緑','青','アルカリ性なので、BTB液が<b>青く</b>なります（中性では緑）'],no:['何も入れない','#e6f4fb','#9fd0ea','#b8def3','#7ec3e6','無色','無色','色は変わりません。指示薬を入れると、アルカリ性かどうかが分かります']};
const M={t:-1,ind:'pp',key:''},CX=360,CY=150,RR=92,TIP=CY-30,WB=372;
const ST=[[0,'スポイトの水を入れる'],[.7,'アンモニアが水にとける'],[2.6,'フラスコの中の気圧が下がる'],[3.8,'水が吸い上げられる'],[5.2,'噴水になり、色が変わる']];
const go=()=>{if(M.t<0)M.t=0};
$('pqfgo').onclick=go;$('pqfre').onclick=()=>{M.t=-1;M.key=''};
const ib=btns('pqfi',Object.entries(IND).map(([k,v])=>[k,v[0]]),()=>M.ind,k=>{M.ind=k;M.t=-1;M.key=''});
const NH=[...Array(26)].map((_,i)=>{const a=i*2.4,r=18+(i*37)%66;return[CX+Math.cos(a)*r,CY-8+Math.sin(a)*r*.9,i]});
$('pqf1').innerHTML='<g></g>'+hit('pqfh',30);
dragOn('pqf1','pqfh',()=>{},go);
const step=dt=>{if(M.t>=0)M.t=Math.min(13,M.t+dt);const k=M.ind+Math.floor(M.t*40);if(k===M.key)return;M.key=k;const I=IND[M.ind];
 const t=M.t,stage=t<0?-1:ST.filter(s=>t>=s[0]).length-1,sq=t>=0&&t<.6;
 const dis=t<.7?0:Math.min(1,(t-.7)/1.9),suck=t<3.8?0:Math.min(1,(t-3.8)/1.4),fill=t<5.2?0:Math.min(.8,(t-5.2)/7*.8);
 let o=card();
 // 手順の一覧
 o+=`<rect x="12" y="20" width="228" height="200" rx="12" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+ST.map(([,s],i)=>{const on=i===stage,done=i<stage;return`<circle cx="34" cy="${48+i*38}" r="12" fill="${on?RC:done?'#7d8b94':'#fff'}" stroke="${on?RC:'#9aa7b0'}" stroke-width="2"/><text x="34" y="${53+i*38}" text-anchor="middle" style="fill:${on||done?'#fff':'#6b7a83'};font-size:14px;font-weight:900">${i+1}</text>`+`<text x="52" y="${53+i*38}" style="fill:${on?RC:done?INK:GY};font-size:12.5px;font-weight:900">${s}</text>`}).join('');
 // ビーカーの水（フェノールフタレイン液入り、無色）
 const lv=WB+fill*26;o+=`<rect x="260" y="${f1(lv)}" width="200" height="${f1(430-lv)}" fill="${I[1]}"/><path d="M260 340V430H460V340" fill="none" stroke="#7d93a0" stroke-width="4"/>`;
 if(stage===2)for(const x of[290,330,390,430])o+=`<path d="M${x} ${WB-34}v22" stroke="#1f6fd0" stroke-width="4"/><path d="M${x-7} ${WB-14}l7 10l7 -10Z" fill="#1f6fd0"/>`;
 if(stage===2)o+=tx(470,WB-30,'まわりの空気が',`#1f6fd0`,12,'start')+tx(470,WB-14,'水面をおす',`#1f6fd0`,12,'start');
 // 丸底フラスコ（逆さ）。たまった水は下（口のほう）からたまる
 o+=`<defs><clipPath id="pqfcl"><circle cx="${CX}" cy="${CY}" r="${RR-3}"/><rect x="${CX-17}" y="${CY+RR-20}" width="34" height="50"/></clipPath></defs><circle cx="${CX}" cy="${CY}" r="${RR}" fill="#fff"/><rect x="${CX-20}" y="${CY+RR-20}" width="40" height="52" fill="#fff"/>`;
 if(fill>0){const y=CY+RR+30-fill*(2*RR+30);o+=`<rect x="${CX-RR}" y="${f1(y)}" width="${2*RR}" height="${f1(CY+RR+40-y)}" fill="${I[3]}" opacity=".85" clip-path="url(#pqfcl)"/>`}
 // アンモニアの粒（水にとけて減っていく）と、スポイトから入った水
 const drop=t>=.3&&fill===0;if(drop){const r=Math.min(14,4+t*10);o+=`<circle cx="${CX+14}" cy="${CY+RR-22}" r="${f1(r)}" fill="#9fd3ef"/>`}
 NH.forEach(([x,y,i])=>{const gone=i/NH.length<dis*.92;if(gone&&fill>0)return;const f=gone?Math.min(1,(dis*.92-i/NH.length)*6):0,px=x+(CX+14-x)*f+Math.sin((t+i)*2)*3,py=y+(CY+RR-22-y)*f+Math.cos((t+i)*1.7)*3;if(f<1)o+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="6" fill="#5fbf8a" stroke="#fff" stroke-width="1.5" opacity="${f1(1-f)}"/>`});
 // 噴水（吹き出す瞬間に赤くなる）
 if(t>=5.2&&fill<.8)for(let i=0;i<16;i++){const p=(t*1.8+i/16)%1,a=(i%8-3.5)*.3,x=CX+Math.sin(a)*p*70,y=TIP-p*80+p*p*120;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5-2*p)}" fill="${I[4]}" opacity="${f1(1-p*.6)}"/>`}
 o+=`<path d="M${CX-20} ${CY+RR+32}V${CY+RR-8}A${RR} ${RR} 0 1 1 ${CX+20} ${CY+RR-8}V${CY+RR+32}" fill="none" stroke="${INK}" stroke-width="3.5"/><rect x="${CX-26}" y="${CY+RR+26}" width="52" height="22" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2"/>`;
 // ガラス管：吸い上げられている途中の水は透明（うす青）
 o+=`<rect x="${CX-4}" y="${TIP}" width="8" height="${410-TIP}" fill="#f8fbfc" stroke="#7d93a0" stroke-width="2"/>`;
 if(suck>0){const top=410-(410-TIP)*suck;o+=`<rect x="${CX-2}" y="${f1(top)}" width="4" height="${f1(410-top)}" fill="${I[2]}"/>`}
 // スポイト（ゴム球を指で押す）
 const bx=CX+14,bw=sq?7:13;o+=`<rect x="${bx-2}" y="${CY+RR-24}" width="5" height="76" fill="#f3f8fa" stroke="#7d93a0" stroke-width="1.5"/><ellipse cx="${bx}" cy="${CY+RR+66}" rx="${bw}" ry="17" fill="#d9534f" stroke="${INK}" stroke-width="2"/>`;
 if(t<0)o+=`<circle cx="${bx}" cy="${CY+RR+66}" r="24" fill="none" stroke="${RC}" stroke-width="2.5" stroke-dasharray="5 4"/>`+tx(bx+30,CY+RR+56,'ここを押す',RC,13,'start');
 o+=tx(CX,CY-RR-12,'アンモニアを満たした丸底フラスコ',INK,14)+tx(470,412,M.ind==='no'?'水':I[0],GY,11,'start')+tx(470,426,M.ind==='no'?'':'を入れた水',GY,11,'start');
 $('pqf1').firstChild.innerHTML=o;ib();at('pqfh',bx,CY+RR+66);$('pqfgo').disabled=M.t>=0;
 cellsV('pqfcell',[['いまの段階',stage<0?'—':ST[stage][1]],['水の色',fill>0?I[6]:I[5]]]);
 const tx2=['スポイトのゴム球を押して、フラスコの中に少しだけ水を入れます。','アンモニアは<b>水に非常にとけやすい</b>ので、少しの水にどんどんとけていきます。','フラスコの中の気体（アンモニア）が減り、<b>フラスコの中の気圧が下がり</b>ます。まわりの空気がビーカーの水面をおしています。',`気圧の差で、ビーカーの水がガラス管を<b>吸い上げられて</b>いきます。この時点では、まだ<b>${I[5]}</b>です。`,`フラスコの中に<b>噴水</b>のように吹き出します。アンモニアがとけた水は${I[7]}。`];
 put('pqfsay',stage<0?'スポイトのゴム球（赤い部分）を指で押してみよう。':tx2[stage])};
animate($('pqf1'),step);
parts.fountain={get:()=>({}),start:()=>{M.t=-1;M.key='';step(0)}};
}
/* ==== 追加：白い粉・有機物・金属・ろ過・ガスバーナー・メスシリンダー・気体の見分け ==== */
const pt=(x,y,s,c=INK,z=13,a='middle',w=800)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:${w}">${s}</text>`;
const sm=(a,b,p)=>Math.max(0,Math.min(1,(p-a)/(b-a))); // p が a→b の間で 0→1
// 結果の表（行＝試料、列＝調べ方）
const table=(y0,y1,rows,cols,cell,sel)=>{const X0=16,X1=604,LW=104,cw=(X1-X0-LW)/cols.length,rh=(y1-y0)/(rows.length+1);
 let o=`<rect x="${X0}" y="${y0}" width="${X1-X0}" height="${y1-y0}" rx="10" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`;
 if(sel!=null)o+=`<rect x="${X0+2}" y="${f1(y0+rh*(sel+1))}" width="${X1-X0-4}" height="${f1(rh)}" fill="#fff3c4"/>`;
 cols.forEach((c,j)=>o+=pt(X0+LW+cw*(j+.5),y0+rh/2+5,c,GY,14));
 rows.forEach((r,i)=>{const y=y0+rh*(i+1);o+=ln(X0+6,y,X1-6,y,'#e3ebef',1.5)+pt(X0+LW/2,y+rh/2+6,r,INK,15,'middle',900);
  cols.forEach((_,j)=>{const v=cell(i,j);o+=pt(X0+LW+cw*(j+.5),y+rh/2+5,v?v[0]:'？',v?v[1]:'#c3cdd3',v?14.5:15)})});
 return o};

// 見分けゲーム（白い粉・気体で共通）：試料を選ぶ→調べる→表にたまる→何かを当てる
const idGame=(P,cfg)=>{
 const N=cfg.items.length,LET='ABCDE',M={ord:[],sel:0,test:null,p:1,res:{},ans:{},chk:false,key:''};
 const shuffle=()=>{const a=cfg.items.map((_,i)=>i);for(let i=N-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}M.ord=a;M.res={};M.ans={};M.chk=false;M.test=null;M.p=1;M.key=''};
 $(P+'s').innerHTML=cfg.items.map((_,i)=>`<button data-i="${i}">${cfg.word}${LET[i]}</button>`).join('');
 $(P+'s').onclick=e=>{const b=e.target.closest('button');if(b){M.sel=+b.dataset.i;M.test=null;M.p=1;M.key=''}};
 $(P+'t').innerHTML=cfg.tests.map(([n],j)=>`<button data-j="${j}">${n}</button>`).join('');
 $(P+'t').onclick=e=>{const b=e.target.closest('button');if(b){M.test=+b.dataset.j;M.p=0;M.key=''}};
 $(P+'a').innerHTML=cfg.items.map((_,i)=>`<div class="pqa" style="--n:${N}"><b>${LET[i]}</b>${cfg.items.map((it,k)=>`<button data-i="${i}" data-k="${k}">${it}</button>`).join('')}</div>`).join('');
 $(P+'a').onclick=e=>{const b=e.target.closest('button');if(b&&!M.chk){M.ans[b.dataset.i]=+b.dataset.k;M.key=''}};
 $(P+'ok').onclick=()=>{M.chk=true;M.key=''};$(P+'new').onclick=()=>shuffle();
 shuffle();
 const step=dt=>{if(M.p<1){M.p=Math.min(1,M.p+dt/cfg.dur);if(M.p>=1)M.res[M.sel+'_'+M.test]=1}
  const k=[M.sel,M.test,M.p.toFixed(3)+(M.p>=1),M.chk,JSON.stringify(M.ans),M.ord].join();if(k===M.key)return;M.key=k;
  const it=M.ord[M.sel],L=LET[M.sel];
  let o=card()+cfg.scene(it,M.test,M.p,L);
  o+=table(cfg.ty,440,cfg.items.map((_,i)=>cfg.word+LET[i]),cfg.tests.map(t=>t[1]),(i,j)=>M.res[i+'_'+j]?cfg.cell(M.ord[i],j):null,M.sel);
  $(P+'1').innerHTML=o;
  $(P+'s').querySelectorAll('button').forEach(b=>press(b,+b.dataset.i===M.sel));
  $(P+'t').querySelectorAll('button').forEach(b=>press(b,+b.dataset.j===M.test));
  $(P+'a').querySelectorAll('button').forEach(b=>{const i=+b.dataset.i,kk=+b.dataset.k,on=M.ans[i]===kk;press(b,on);b.classList.toggle('ok',M.chk&&kk===M.ord[i]);b.classList.toggle('ng',M.chk&&on&&kk!==M.ord[i])});
  $(P+'ok').disabled=M.chk||Object.keys(M.ans).length<N;
  let s;
  if(M.chk){const n=cfg.items.filter((_,i)=>M.ans[i]===M.ord[i]).length;s=`<b>${N}つ中${n}つ正解${n===N?'！':''}</b>　`+cfg.items.map((_,i)=>`${LET[i]}＝${cfg.items[M.ord[i]]}`).join('、')+'。<br>'+cfg.explain+'<br>「別の問題にする」で、もう一度遊べます。'}
  else if(M.test!=null&&M.p>=1)s=`${cfg.word}${L}に「${cfg.tests[M.test][0]}」→ <b>${cfg.cell(it,M.test)[0]}</b>。`+cfg.hint2;
  else s=cfg.hint;
  put(P+'say',s)};
 animate($(P+'1'),step);
 return{get:()=>({sel:M.sel}),start:d=>{shuffle();M.sel=d?d.sel:0;step(0)}};
};

/* ---- 白い粉の見分け ---- */
{
const R=[[['とける',INK],['とけてこげる',RC],['変化なし',INK]],[['とける',INK],['変化なし',INK],['変化なし',INK]],[['白くにごる',RC],['こげる',RC],['青紫色になる',RC]]];
const powderC=(it,p)=>it===1?'#fff':p<.3?'#fff':p<.6?'#c98a3a':'#2b2b2b';
const heap=(x,y,c,w=30)=>`<path d="M${x-w} ${y}Q${x} ${y-w*.7} ${x+w} ${y}Z" fill="${c}" stroke="#9aa7b0" stroke-width="2"/>`;
const scene=(it,j,p,L)=>{let o=`<rect x="24" y="20" width="98" height="38" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>`+tx(73,46,'粉'+L,INK,19)+`<ellipse cx="73" cy="170" rx="44" ry="10" fill="#e7eef2" stroke="#9aa7b0" stroke-width="2"/>`+heap(73,168,'#fff',26)+pt(73,200,'白い粉',GY,12);
 if(j==null)return o+tx(330,140,'「調べ方」を選ぼう',GY,18);
 if(j===0){const sh=p>.35&&p<.8?Math.sin(p*70)*14*Math.sin((p-.35)/.45*Math.PI):0,cl=it===2?sm(.4,.9,p)*.85:0,dis=it===2?0:sm(.35,.85,p);
  o+=`<g transform="rotate(${f1(sh)} 330 230)"><path d="M308 40V215Q308 238 330 238Q352 238 352 215V40" fill="none" stroke="#7d93a0" stroke-width="4"/><path d="M310 110V215Q310 236 330 236Q350 236 350 215V110Z" fill="#cfe8f5"/>`;
  if(cl>0)o+=`<path d="M310 110V215Q310 236 330 236Q350 236 350 215V110Z" fill="#fff" opacity="${f1(cl)}"/>`;
  for(let i=0;i<10;i++){const fy=40+sm(0,.3,p)*(150+(i*37)%60);if(1-dis>.02)o+=`<circle cx="${318+(i*7)%26}" cy="${f1(p<.3?fy:190+(i*37)%40)}" r="3" fill="#fff" stroke="#9aa7b0" stroke-width="1" opacity="${f1(1-dis)}"/>`}
  o+='</g>';if(p>=.85)o+=tx(450,150,it===2?'白くにごった':'すきとおった',RC,18)+tx(450,176,it===2?'（とけにくい）':'（とけた）',GY,14)}
 if(j===1){const c=powderC(it,p);o+=burner(330,190,true)+ln(170,100,316,138,'#7d8b94',5)+`<path d="M306 132Q330 156 354 132Z" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`+heap(330,135,c,18);
  if(it!==1&&p>.45)for(let i=0;i<3;i++){const t=(p*3+i/3)%1;o+=`<path d="M${330+i*8-8} ${f1(120-t*60)}q8 -10 0 -20" fill="none" stroke="#9aa7b0" stroke-width="3" opacity="${f1(1-t)}"/>`}
  if(it===1&&p>.3)for(let i=0;i<5;i++)o+=`<circle cx="${f1(320+Math.sin(p*40+i*2)*16)}" cy="${f1(122+Math.cos(p*33+i)*8)}" r="2.5" fill="#ffb13d"/>`;
  if(p>=.85)o+=tx(470,130,it===1?'パチパチはねるが、':'こげて',RC,17)+tx(470,156,it===1?'こげない':'黒くなった（炭）',RC,17)}
 if(j===2){const dy=60+sm(.15,.4,p)*95,col=it===2?'#3b2f7a':'#b5651d',sp=sm(.4,.7,p);
  o+=`<ellipse cx="330" cy="190" rx="70" ry="16" fill="#e7eef2" stroke="#9aa7b0" stroke-width="2"/>`+heap(330,188,'#fff',40);
  if(sp>0)o+=`<ellipse cx="330" cy="176" rx="${f1(10+sp*16)}" ry="${f1(4+sp*6)}" fill="${col}" opacity=".9"/>`;
  o+=`<path d="M322 20H338V70L330 84L322 70Z" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="318" y="6" width="24" height="16" rx="6" fill="${RC}"/>`;if(p>.15&&p<.4)o+=`<circle cx="330" cy="${f1(dy)}" r="5" fill="#b5651d"/>`;
  if(p>=.85)o+=tx(470,150,it===2?'青紫色になった':'変化なし',RC,18)+tx(470,176,it===2?'（デンプンがある）':'（ヨウ素液の色のまま）',GY,14)}
 return o};
parts.powder=idGame('pqw',{word:'粉',items:['砂糖','食塩','デンプン'],tests:[['水に入れてふる','水に入れる'],['加熱する','加熱する'],['ヨウ素液をかける','ヨウ素液']],dur:2.6,ty:262,scene,cell:(it,j)=>R[it][j],
 hint:'3つの白い粉は、砂糖・食塩・デンプンのどれかです。粉を選んで、調べ方を試そう。結果は下の表にたまっていきます。',hint2:'ほかの調べ方も試して、何の粉か考えよう。',
 explain:'砂糖は水にとけ、加熱するとこげて炭になる（有機物）。食塩は水にとけ、加熱してもこげない（無機物）。デンプンは水にとけにくく、加熱するとこげ、ヨウ素液で青紫色になる（有機物）。'});
}

/* ---- 有機物と無機物 ---- */
{
// [名前, 有機物か, 燃え方(0:燃えない 1:炎 2:火花), 色, 燃えたあとの色]
const OS=[['砂糖',1,1,'#fff','#2b2b2b'],['デンプン',1,1,'#fff','#2b2b2b'],['ろう',1,1,'#f4ecd2',''],['エタノール',1,1,'#d5ecf6',''],['木',1,1,'#d9a86c','#2b2b2b'],['食塩',0,0,'#fff','#fff'],['スチールウール',0,2,'#9aa5ad','#4d555b'],['ガラス',0,0,'#dff0f5','#dff0f5']];
const M={s:0,ph:0,p:1,sort:{},key:''};
const sb=btns('pqob',OS.map((v,i)=>[i,v[0]]),()=>String(M.s),k=>{M.s=+k;M.ph=0;M.p=1;M.key=''});
$('pqogo').onclick=()=>{M.ph=1;M.p=0;M.key=''};
$('pqolm').onclick=()=>{if(M.ph>=1&&M.p>=1||M.ph===2){M.ph=2;M.p=0;M.key=''}};
$('pqoy').onclick=()=>{M.sort[M.s]=1;M.key=''};$('pqon').onclick=()=>{M.sort[M.s]=0;M.key=''};
const step=dt=>{if(M.p<1)M.p=Math.min(1,M.p+dt/(M.ph===1?3.4:2.6));
 const k=[M.s,M.ph,M.p.toFixed(3)+(M.p>=1),JSON.stringify(M.sort)].join();if(k===M.key)return;M.key=k;
 const[nm,org,bn,c0,c1]=OS[M.s],p=M.p;let o=card();
 // 集気びん
 const wob=M.ph===2&&p>.3&&p<.8?Math.sin(p*60)*10*Math.sin((p-.3)/.5*Math.PI):0;
 o+=`<g transform="rotate(${f1(wob)} 160 400)">`;
 if(M.ph===2){const lv=sm(.05,.3,p)*36,ml=org?sm(.35,.85,p)*.9:0;o+=`<rect x="94" y="${f1(398-lv)}" width="132" height="${f1(lv)}" fill="#d6edf8"/>`+(ml>0?`<rect x="94" y="${f1(398-lv)}" width="132" height="${f1(lv)}" fill="#efede4" opacity="${f1(ml)}"/>`:'')}
 o+=`<path d="M112 110V128Q90 136 90 160V392Q90 402 100 402H220Q230 402 230 392V160Q230 136 208 128V110" fill="none" stroke="#7d93a0" stroke-width="5"/>`;
 if(M.ph===1){const y=40+sm(0,.25,p)*190,fl=bn===1?(1-sm(.35,1,p)):0,sp=bn===2?(1-sm(.4,1,p)):0,col=sm(.3,.8,p);
  o+=ln(160,20,160,y,'#7d8b94',5)+`<path d="M140 ${f1(y)}Q160 ${f1(y+18)} 180 ${f1(y)}Z" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`;
  if(c1||!col)o+=`<path d="M146 ${f1(y)}Q160 ${f1(y-14)} 174 ${f1(y)}Z" fill="${col>.5&&c1?c1:c0}" stroke="#9aa7b0" stroke-width="1.5"/>`;
  if(fl>.05)o+=flame(160,y-4,.6+fl*.6,true);
  if(sp>.05)for(let i=0;i<7;i++)o+=`<circle cx="${f1(160+Math.sin(p*50+i*1.7)*18*sp)}" cy="${f1(y-8+Math.cos(p*41+i)*10*sp)}" r="2.5" fill="#ffb13d"/>`;
  o+=`<rect x="104" y="104" width="112" height="8" rx="3" fill="#e3f1f7" stroke="#7d93a0" stroke-width="2"/>`}
 if(M.ph===2&&p<.3)o+=`<path d="M200 ${f1(40+p*30)}L180 100" stroke="#e8f4fa" stroke-width="8" stroke-linecap="round" opacity="${f1(1-sm(.2,.3,p))}"/>`;
 o+='</g>';
 o+=tx(160,430,M.ph===0?'「燃やす」を押そう':M.ph===1?(p<1?'燃やしている…':bn===0?'燃えなかった':'燃えた'):(p<1?'石灰水を入れてふる…':org?'石灰水が白くにごった！':'石灰水は変化なし'),M.ph===2&&p>=1&&org?RC:INK,16);
 o+=`<rect x="20" y="20" width="${nm.length*19+24}" height="36" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>`+tx(32,45,nm,INK,18,'start');
 // 分類の箱
 const box=(y,t,v)=>{let s=`<rect x="290" y="${y}" width="314" height="196" rx="12" fill="#fff" stroke="${v?'#1f8a4c':'#1f6fd0'}" stroke-width="2.5"/>`+tx(306,y+26,t,v?GR:BL,16,'start');
  const L=Object.keys(M.sort).filter(i=>M.sort[i]===v);L.forEach((i,n)=>{const ok=OS[i][1]===v,x=306+(n%2)*148,yy=y+44+Math.floor(n/2)*34;s+=`<rect x="${x}" y="${yy}" width="140" height="28" rx="8" fill="${ok?'#e6f5ec':'#fde8eb'}"/>`+pt(x+10,yy+19,(ok?'○ ':'× ')+OS[i][0],ok?GR:RC,13,'start')});return s};
 o+=box(24,'有機物（炭素をふくむ）',1)+box(232,'無機物',0);
 $('pqo1').innerHTML=o;sb();
 {const go=M.ph===0,lm=M.ph===1&&p>=1,a=$('pqogo'),b=$('pqolm');a.disabled=!go;b.disabled=!lm;a.classList.toggle('go',go);b.classList.toggle('go',lm);a.textContent=go?'燃やす':M.ph===1&&p<1?'燃やしている…':'燃やした';b.textContent=M.ph===2?(p<1?'ふっている…':'石灰水で調べた'):'石灰水を入れてふる'}const can=M.ph===2&&p>=1;$('pqoy').disabled=!can;$('pqon').disabled=!can;press($('pqoy'),M.sort[M.s]===1);press($('pqon'),M.sort[M.s]===0);
 const all=OS.every((_,i)=>M.sort[i]!==undefined),ok=OS.filter((v,i)=>M.sort[i]===v[1]).length;
 put('pqosay',M.ph===2&&p>=1?(org?`<b>二酸化炭素ができた</b>ので、${nm}は炭素をふくんでいます。`:bn===2?'スチールウール（鉄）は燃えたのに、石灰水はにごりません。燃えても<b>二酸化炭素はできない</b>ので、無機物です。':`${nm}からは二酸化炭素ができませんでした。`)+(M.sort[M.s]===undefined?'<b>③</b> 有機物か無機物か、分けてみよう。':'<b>①</b> に戻って、ほかの物質も調べよう。'):all?`<b>8つ中${ok}つ正解</b>。炭素をふくむ物質を<b>有機物</b>といい、燃えると<b>二酸化炭素</b>ができます（多くは水もできる）。それ以外を<b>無機物</b>といいます。ただし、炭素そのものや二酸化炭素は無機物です。`:M.ph===0?'<b>①</b> 調べる物質を選んで、<b>②</b>「燃やして集気びんに入れる」を押そう。':M.ph===1&&p>=1?'火が消えました。次は「石灰水を入れてふる」を押そう。白くにごれば、二酸化炭素ができた証拠です。':'燃えるようすを見よう。')};
animate($('pqo1'),step);
parts.organic={get:()=>({s:M.s}),start:d=>{M.s=d?d.s:0;M.ph=0;M.p=1;M.sort={};M.key='';step(0)}};
}

/* ---- 金属の性質 ---- */
{
const MT=[['鉄くぎ',1,1,'#8c9aa5'],['アルミニウムはく',1,0,'#cfd6db'],['銅線',1,0,'#c8743c'],['ガラス棒',0,0,'#dff0f5'],['プラスチック',0,0,'#7fc6e8'],['木の棒',0,0,'#d9a86c']];
const TS=[['電気を通すか','電気'],['磁石につくか','磁石'],['みがくと光るか','みがく']];
const res=(i,j)=>{const[,m,g]=MT[i];return j===0?(m?['通す',RC]:['通さない',INK]):j===1?(g?['つく',RC]:['つかない',INK]):(m?['光る',RC]:['光らない',INK])};
const M={s:0,t:null,p:1,res:{},key:''};
const sb=btns('pqmb',MT.map((v,i)=>[i,v[0]]),()=>String(M.s),k=>{M.s=+k;M.t=null;M.p=1;M.key=''});
const tb=btns('pqmt',TS.map((v,j)=>[j,v[0]]),()=>String(M.t),k=>{M.t=+k;M.p=0;M.key=''});
const step=dt=>{if(M.p<1){M.p=Math.min(1,M.p+dt/2.4);if(M.p>=1)M.res[M.s+'_'+M.t]=1}
 const k=[M.s,M.t,M.p.toFixed(3)+(M.p>=1),Object.keys(M.res).length].join();if(k===M.key)return;M.key=k;
 const[nm,met,mag,c]=MT[M.s],p=M.p,j=M.t;let o=card();
 let ox=0;if(j===1&&mag)ox=sm(.4,.7,p)*58;
 const X0=240+ox,X1=380+ox,Y=150;
 const shp=(f,op=1,e=1)=>{const st=e?`stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`:'';
  if(M.s===0)return`<path d="M${X0} ${Y-17}H${X0+8}V${Y-6}H${X1-22}L${X1} ${Y-4}L${X1-22} ${Y+6}H${X0+8}V${Y+17}H${X0}Z" fill="${f}" ${st} opacity="${f1(op)}"/>`;
  if(M.s===1)return`<path d="M${X0} ${Y-22}L${X0+38} ${Y-27}L${X0+76} ${Y-23}L${X0+108} ${Y-28}L${X1} ${Y-23}V${Y+20}L${X0+104} ${Y+25}L${X0+66} ${Y+20}L${X0+30} ${Y+26}L${X0} ${Y+21}Z" fill="${f}" ${st} opacity="${f1(op)}"/>`+(e?`<path d="M${X0+14} ${Y-18}L${X0+34} ${Y+4}L${X0+22} ${Y+20}M${X0+52} ${Y-20}L${X0+64} ${Y}L${X0+56} ${Y+16}M${X0+90} ${Y-21}L${X0+82} ${Y-2}L${X0+100} ${Y+18}M${X0+126} ${Y-18}L${X0+114} ${Y+6}" fill="none" stroke="#8b979f" stroke-width="1.6"/>`:'');
  if(M.s===2){const d=`M${X0} ${Y-6}C${X0+30} ${Y-6} ${X0+62} ${Y+18} ${X0+86} ${Y+8}C${X0+108} ${Y-4} ${X0+84} ${Y-28} ${X0+62} ${Y-16}C${X0+42} ${Y-2} ${X0+92} ${Y+16} ${X1} ${Y-6}`;return(e?`<path d="${d}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`:'')+`<path d="${d}" fill="none" stroke="${f}" stroke-width="5.5" stroke-linecap="round" opacity="${f1(op)}"/>`}
  return`<rect x="${X0}" y="${Y-9}" width="${X1-X0}" height="18" rx="9" fill="${f}" ${st} opacity="${f1(op)}"/>`};
 const obj=()=>{let s=shp(c);
  if(met&&j===2&&p<.55)s+=shp('#6b5a4a',.45*(1-sm(.15,.55,p)),0);
  if(met&&j===2&&p>.55){const g=sm(.55,.8,p);s+=(M.s===2?shp('#ffd2ad',.8*g,0):M.s===1?`<path d="M${X0+20} ${Y+18}L${X0+58} ${Y-20}H${X0+74}L${X0+36} ${Y+18}Z" fill="#fff" opacity="${f1(.9*g)}"/>`:`<rect x="${X0+12}" y="${Y-4}" width="${X1-X0-38}" height="3.6" rx="1.8" fill="#fff" opacity="${f1(.9*g)}"/>`)+[0,1,2].map(i=>`<path d="M${X0+30+i*40} ${Y-(M.s===1?46:34)}l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3Z" fill="#ffd21f" opacity="${f1(g)}"/>`).join('')}
  return s};
 o+=tx(310,Y+50,nm,INK,17);
 if(j===0){const a=sm(0,.3,p),lit=met&&p>.35;
  o+=`<rect x="80" y="${Y-26}" width="70" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="150" y="${Y-14}" width="8" height="16" fill="${INK}"/>`+pt(115,Y,'電池',INK,13);
  o+=`<path d="M115 ${Y-26}V60H500V${Y-60}" fill="none" stroke="${RC}" stroke-width="3"/>`;
  o+=`<path d="M158 ${Y-6}H${f1(158+(X0-158)*a)}" stroke="${INK}" stroke-width="3"/><path d="M${f1(500-(500-X1)*a)} ${Y-6}H500V${Y-34}" stroke="${INK}" stroke-width="3" fill="none"/>`;
  o+=obj();
  o+=`<circle cx="500" cy="${Y-62}" r="22" fill="${lit?'#ffe27a':'#fff'}" stroke="${INK}" stroke-width="2.5"/><rect x="490" y="${Y-42}" width="20" height="10" fill="#9aa7b0"/>`;
  if(lit)for(let i=0;i<8;i++){const a2=i*Math.PI/4;o+=ln(500+Math.cos(a2)*28,Y-62+Math.sin(a2)*28,500+Math.cos(a2)*38,Y-62+Math.sin(a2)*38,'#e0a800',3)}
  if(p>=.5)o+=tx(310,228,met?'豆電球がついた！':'豆電球はつかない',met?RC:INK,18)}
 else if(j===1){const mx=600-sm(0,.4,p)*120;o+=obj()+`<rect x="${f1(mx)}" y="${Y-16}" width="50" height="32" fill="${RC}"/><rect x="${f1(mx+50)}" y="${Y-16}" width="50" height="32" fill="${BL}"/>`+pt(mx+25,Y+6,'N','#fff',16,'middle',600)+pt(mx+75,Y+6,'S','#fff',16,'middle',600);
  if(p>=.75)o+=tx(310,228,mag?'磁石に引きつけられた！':'磁石につかない',mag?RC:INK,18)}
 else if(j===2){o+=obj();if(p<.6){const sx=310+Math.sin(p*40)*50;o+=`<rect x="${f1(sx-26)}" y="${Y-30}" width="52" height="22" rx="4" fill="#c9a26a" stroke="${INK}" stroke-width="2"/>`+pt(sx,Y-14,'紙やすり',INK,11)}
  if(p>=.8)o+=tx(310,228,met?'みがくと光った！':'光らない',met?RC:INK,18)}
 else o+=obj()+tx(310,228,'「調べ方」を選ぼう',GY,17);
 o+=table(262,440,['鉄くぎ','アルミはく','銅線','ガラス棒','プラスチック','木の棒'],TS.map(v=>v[1]),(i,jj)=>M.res[i+'_'+jj]?res(i,jj):null,M.s);
 $('pqm1').innerHTML=o;sb();tb();
 const done=Object.keys(M.res).length;
 put('pqmsay',done>=18?'<b>金属に共通する性質</b>：①電気をよく通す ②熱をよく伝える ③みがくと光る（<b>金属光沢</b>） ④たたくと広がり（展性）、引っぱるとのびる（延性）。<br>磁石につくのは<b>鉄など一部の金属だけ</b>。アルミニウムや銅はつかないので、磁石につくことは金属に共通の性質ではありません。':j!=null&&p>=1?`${nm}：${res(M.s,j)[0]}。いろいろな物で試して、表を全部うめてみよう。`:'物を選んで、調べ方を試そう。金属に共通する性質はどれかな？')};
animate($('pqm1'),step);
parts.metal={get:()=>({s:M.s}),start:d=>{M.s=d?d.s:0;M.t=null;M.p=1;M.res={};M.key='';step(0)}};
}

/* ---- ろ過 ---- */
{
const M={rod:1,wall:1,p:-1,T:0,key:''};
const rb=btns('pqzr',[['1','使う'],['0','使わない']],()=>String(M.rod),k=>{M.rod=+k;M.p=-1;M.key=''});
const wb=btns('pqzw',[['1','壁につける'],['0','はなす']],()=>String(M.wall),k=>{M.wall=+k;M.p=-1;M.key=''});
$('pqzgo').onclick=()=>{M.p=0;M.key=''};$('pqzre').onclick=()=>{M.p=-1;M.key=''};
const step=dt=>{M.T+=dt;if(M.p>=0&&M.p<1)M.p=Math.min(1,M.p+dt/6);
 const run=M.p>0&&M.p<1,k=[M.rod,M.wall,M.p.toFixed(3)+(M.p>=1),run?Math.floor(M.T*30):0].join();if(k===M.key)return;M.key=k;
 const p=Math.max(0,M.p),cx=M.wall?318:252,BX0=196,BX1=326,BT=410;let o=card();
 // スタンド
 o+=`<rect x="40" y="412" width="140" height="12" rx="4" fill="#7d8b94"/><rect x="66" y="70" width="8" height="344" fill="#9aa7b0"/><path d="M74 152H${cx-44}" stroke="#9aa7b0" stroke-width="6"/><rect x="60" y="144" width="20" height="16" rx="3" fill="#7d8b94"/><path d="M${cx-42} 152A42 7 0 0 1 ${cx+42} 152" fill="none" stroke="#7d8b94" stroke-width="5"/>`;
 // ビーカー（ろ液）
 const fl=sm(.25,1,p)*46;o+=`<rect x="${BX0+3}" y="${f1(BT-fl)}" width="${BX1-BX0-6}" height="${f1(fl)}" fill="#cfe8f5"/><path d="M${BX0} 250V${BT-6}Q${BX0} ${BT} ${BX0+6} ${BT}H${BX1-6}Q${BX1} ${BT} ${BX1} ${BT-6}V250" fill="none" stroke="#7d93a0" stroke-width="4"/>`;
 // ろうととろ紙
 const lv=Math.sin(sm(.1,.95,p)*Math.PI)*28,cr=sm(.15,.8,p);
 o+=`<path d="M${cx-58} 118L${cx-4} 196V308L${cx+4} 322V196L${cx+58} 118" fill="#eef6fa" stroke="#7d93a0" stroke-width="3.5"/><path d="M${cx-50} 120L${cx} 190L${cx+50} 120" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`;
 if(lv>1){const y=184-lv*2.2;o+=`<path d="M${f1(cx-(190-y)*.72)} ${f1(y)}L${cx} 190L${f1(cx+(190-y)*.72)} ${f1(y)}Z" fill="#cfe8f5"/>`}
 for(let i=0;i<Math.round(cr*9);i++)o+=`<rect x="${cx-14+(i%5)*6}" y="${180-Math.floor(i/5)*6-(i%2)*2}" width="6" height="6" fill="#fff" stroke="#8a9aa3" stroke-width="1" transform="rotate(${i*23} ${cx-11+(i%5)*6} ${183-Math.floor(i/5)*6})"/>`;
 o+=`<path d="M${cx-42} 152A42 7 0 0 0 ${cx+42} 152" fill="none" stroke="#7d8b94" stroke-width="5"/>`+pt(cx-56,176,'リング',GY,11,'end');
 // ろ液が落ちる
 if(p>.2&&p<.96){const tipY=322;if(M.wall)o+=ln(BX1-3,tipY,BX1-3,BT-fl,'#9fd0ea',3.5);
  else for(let i=0;i<3;i++){const t=(M.T*1.6+i/3)%1;o+=`<circle cx="${cx+3}" cy="${f1(tipY+6+t*(BT-fl-tipY-6))}" r="3.5" fill="#9fd0ea"/>`;}
  if(!M.wall){const t=(M.T*1.6)%1;o+=`<circle cx="${cx-10-t*18}" cy="${f1(BT-fl-6-Math.sin(t*Math.PI)*24)}" r="2.5" fill="#9fd0ea"/><circle cx="${cx+10+t*18}" cy="${f1(BT-fl-6-Math.sin(t*Math.PI)*20)}" r="2.5" fill="#9fd0ea"/>`}}
 // 注ぐビーカーとガラス棒
 const pour=p>0&&p<.7,ang=pour?-55*sm(0,.12,p):0;
 o+=`<g transform="rotate(${f1(ang)} ${cx+92} 80)"><rect x="${cx+70}" y="40" width="44" height="58" fill="none" stroke="#7d93a0" stroke-width="3"/><rect x="${cx+72}" y="${f1(60+sm(.1,.7,p)*36)}" width="40" height="${f1(36-sm(.1,.7,p)*36)}" fill="#cfe8f5"/></g>`;
 if(M.rod)o+=ln(cx+70,34,cx+24,150,'#b9d3df',6)+(pour&&p>.1?ln(cx+64,48,cx+26,146,'#9fd0ea',4):'');
 else if(pour&&p>.1){o+=`<path d="M${cx+66} 50Q${cx+40} 70 ${cx+18} 140" fill="none" stroke="#9fd0ea" stroke-width="5"/>`;for(let i=0;i<5;i++){const t=(M.T*1.3+i/5)%1,dx=(i%2?1:-1)*(30+i*12)*t;o+=`<circle cx="${f1(cx+18+dx)}" cy="${f1(140-Math.sin(t*Math.PI)*40+t*t*160)}" r="3" fill="#9fd0ea"/>`}}
 // 拡大図
 const ZX=512,ZY=242,ZR=90;o+=`<clipPath id="pqzz"><circle cx="${ZX}" cy="${ZY}" r="${ZR}"/></clipPath><circle cx="${ZX}" cy="${ZY}" r="${ZR}" fill="#fff" stroke="${INK}" stroke-width="2.5"/><g clip-path="url(#pqzz)">`;
 for(let x=ZX-ZR;x<ZX+ZR;x+=34)o+=`<rect x="${x}" y="${ZY-8}" width="24" height="16" rx="5" fill="#d8c8a8"/>`;
 const mv=M.p>0?M.T:0;
 for(let i=0;i<10;i++){const sx=ZX-ZR+6+((i*29)%(2*ZR-12)),gap=Math.round((sx-(ZX-ZR))/34)*34+(ZX-ZR)+29,y=ZY-ZR+((mv*40+i*37)%(2*ZR));o+=`<circle cx="${gap}" cy="${f1(y)}" r="${i%3?3.5:3}" fill="${i%3?'#4aa3df':RC}"/>`}
 for(let i=0;i<5;i++)o+=`<rect x="${ZX-80+i*34}" y="${ZY-34-(i%2)*14}" width="22" height="22" fill="#fff" stroke="#8a9aa3" stroke-width="2" transform="rotate(${i*17} ${ZX-69+i*34} ${ZY-23-(i%2)*14})"/>`;
 o+=`</g>`+pt(ZX,ZY+ZR+22,'ろ紙を拡大すると…',GY,12)+pt(ZX-92,ZY+ZR+44,'□ 結晶',INK,12,'start')+`<circle cx="${ZX-14}" cy="${ZY+ZR+40}" r="4" fill="#4aa3df"/>`+pt(ZX-6,ZY+ZR+44,'水',INK,12,'start')+`<circle cx="${ZX+30}" cy="${ZY+ZR+40}" r="4" fill="${RC}"/>`+pt(ZX+38,ZY+ZR+44,'とけた粒',INK,12,'start');
 o+=pt(cx,108,'ろ紙',GY,12)+pt(BX0+20,BT+24,'ろ液',GY,12,'start');
 if(M.p>=1)o+=tx(260,40,M.rod&&M.wall?'うまくろ過できた！':!M.rod?'液がはねて、こぼれた':'ろ液がはねた',M.rod&&M.wall?GR:RC,18);
 $('pqz1').innerHTML=o;rb();wb();$('pqzgo').disabled=M.p>=0&&M.p<1;
 cellsV('pqzcell',[['ガラス棒',M.rod?'○ 使う':'× 使わない'],['ろうとの先',M.wall?'○ 壁につける':'× はなす']]);
 put('pqzsay',M.p<1?'ろうとにろ紙をはめて、結晶がまじった液をろ過しよう。<b>ガラス棒</b>を使うか、<b>ろうとの先</b>をどうするか決めて「注ぐ」を押そう。':(M.rod&&M.wall?'液を<b>ガラス棒に伝わらせて</b>注ぎ、<b>ろうとの先の長いほうをビーカーの壁につける</b>と、液がはねずにろ過できます。':(!M.rod?'ガラス棒を使わないと、液がはねたり、ろ紙からあふれたりします。':'')+(!M.wall?'ろうとの先が壁からはなれていると、ろ液がはねてしまいます。':''))+'<br>ろ紙の穴より大きい<b>結晶</b>はろ紙に残り、水や、水にとけている粒は穴を通りぬけます。')};
animate($('pqz1'),step);
parts.filter={get:()=>({rod:M.rod,wall:M.wall}),start:d=>{if(d){M.rod=d.rod;M.wall=d.wall}M.p=-1;M.key='';step(0)}};
}

/* ---- ガスバーナーの使い方 ---- */
{
const M={v:false,c:false,match:false,g:0,a:0,G:0,A:0,lit:false,warn:0,done:[0,0,0,0,0],out:'',T:0,key:''};
inp('pqbg',v=>{M.g=v});inp('pqba',v=>{M.a=v});
$('pqbv').onclick=()=>{M.v=!M.v;M.key=''};$('pqbc').onclick=()=>{M.c=!M.c;M.key=''};$('pqbm').onclick=()=>{M.match=!M.match;M.key=''};
const hr=(id,x,y,w,h)=>`<rect id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="transparent" class="grab"/>`;
$('pqb1').innerHTML='<g></g>'+hr('pqbhv',14,340,70,76)+hr('pqbhc',172,336,68,76)+hr('pqbhm',440,372,120,58)+hr('pqbha',256,284,88,36)+hr('pqbhg',248,324,104,40);
dragOn('pqb1','pqbhv',()=>{},()=>{M.v=!M.v;M.key=''});
dragOn('pqb1','pqbhc',()=>{},()=>{M.c=!M.c;M.key=''});
dragOn('pqb1','pqbhm',()=>{},()=>{M.match=!M.match;M.key=''});
{let x0=0,v0=0;const turn=(k,id)=>dragOn('pqb1',id,p=>{M[k]=Math.round(Math.max(0,Math.min(100,v0+(p.x-x0)*.9)));setv(id==='pqbhg'?'pqbg':'pqba',M[k],1)},p=>{x0=p.x;v0=M[k]});turn('g','pqbhg');turn('a','pqbha')}
const SP=['元栓とコックを開ける','マッチに火をつける','ガス調節ねじを開けて火をつける','ガスの量で炎の大きさを調節','空気調節ねじを開けて青い炎に'];
const step=dt=>{M.T+=dt;M.G=ease(M.G,M.g,dt,6);M.A=ease(M.A,M.a,dt,6);
 const op=M.v&&M.c,flow=op?M.G/100:0,air=M.A/100;
 if(op)M.done[0]=1;if(M.match&&M.done[0])M.done[1]=1;
 if(flow>.04&&M.match&&!M.lit){M.lit=true;M.out='';M.done[2]=1}
 if(flow<.04)M.lit=false;
 if(M.lit&&air>flow*1.5+.12){M.lit=false;M.out='空気が多すぎて、火が消えた！'}
 const q=air/Math.max(flow,.05);
 if(M.lit&&M.done[2]&&flow>.3&&flow<.75)M.done[3]=1;
 if(M.lit&&M.done[3]&&q>.55&&q<1.5)M.done[4]=1;
 M.warn=!M.lit&&flow>.04?M.warn+dt:0;
 const k=[M.v,M.c,M.match,M.G.toFixed(1),M.A.toFixed(1),M.lit,M.warn>1.2,M.done.join(''),Math.floor(M.T*12)].join();if(k===M.key)return;M.key=k;
 let o=card();
 // 元栓・ホース
 o+=`<rect x="448" y="380" width="104" height="42" rx="6" fill="#f4e4c8" stroke="${INK}" stroke-width="2"/><rect x="456" y="388" width="88" height="8" fill="#8a5a3a"/>`+pt(500,414,M.match?'マッチを消す':'マッチをする',INK,12);
 o+='';
 o+=`<path d="M60 392H120Q160 392 170 376H246" fill="none" stroke="#e0782a" stroke-width="10" stroke-linecap="round"/><rect x="30" y="378" width="36" height="28" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`+`<rect x="${M.v?24:42}" y="${M.v?366:352}" width="${M.v?48:12}" height="${M.v?12:40}" rx="5" fill="${RC}"/>`+pt(48,430,'元栓',INK,13)+`<rect x="190" y="365" width="30" height="22" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/><rect x="${M.c?186:200}" y="${M.c?371:353}" width="${M.c?38:10}" height="${M.c?10:34}" rx="5" fill="${RC}"/>`+pt(205,406,'コック',INK,13);
 // バーナー
 o+=`<rect x="240" y="368" width="120" height="18" rx="6" fill="#7d8b94"/><rect x="288" y="200" width="24" height="170" fill="#b8c3ca" stroke="${INK}" stroke-width="2"/>`;
 const ring=(y,h,w,v,lab,ly)=>{let s=`<rect x="${300-w/2}" y="${y}" width="${w}" height="${h}" rx="4" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/>`;for(let i=0;i<4;i++){const ph=(v*0.06+i/4)%1,x=300-w/2+4+ph*(w-8);s+=ln(x,y+3,x,y+h-3,INK,1.5)}return s+ln(300+w/2+4,y+h/2,420,ly,GY,1.5)+pt(424,ly+5,lab,INK,13,'start')};
 o+=ring(296,18,40,M.A,'空気調節ねじ（上）',290)+ring(336,16,52,M.G,'ガス調節ねじ（下）',346);
 if(M.A>2)o+=`<path d="M276 305h-14M276 300l-8 -6" stroke="#4aa3df" stroke-width="2"/>`;
 // 炎
 if(M.lit){const h=34+120*flow,bl=Math.max(0,Math.min(1,(q-.25)/.4)),fk=(1-bl)*Math.sin(M.T*17)*5,w=12+10*flow;
  const outC=bl>.5?'#5aa9e6':'#ffb13d',inC=bl>.5?'#9fd8ff':'#ffd84a';
  o+=`<path d="M${300-w} 200C${300-w} ${f1(200-h*.4)} ${f1(300+fk)} ${f1(200-h*.8)} ${f1(300+fk)} ${f1(200-h*(1.15-.3*bl))}C${f1(300+fk)} ${f1(200-h*.8)} ${300+w} ${f1(200-h*.4)} ${300+w} 200Z" fill="${outC}" opacity="${f1(.55+.4*(1-bl))}"/>`;
  if(bl>.4)o+=`<path d="M${300-w*.55} 200Q300 ${f1(200-h*.55)} ${300+w*.55} 200Z" fill="${inC}"/>`}
 else if(flow>.04)for(let i=0;i<4;i++){const t=(M.T*.8+i/4)%1;o+=`<path d="M${300+Math.sin(t*9+i)*10} ${f1(196-t*80)}q6 -8 0 -16" fill="none" stroke="#b8c3ca" stroke-width="3" opacity="${f1(1-t)}"/>`}
 // マッチ
 if(M.match)o+=ln(430,120,322,190,'#d9a86c',5)+`<circle cx="322" cy="190" r="5" fill="${RC}"/>`+flame(318,188,.55,true);
 // 手順
 o+=`<rect x="16" y="20" width="230" height="168" rx="12" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+pt(30,42,'火のつけ方',GY,12,'start');
 SP.forEach((s,i)=>{const d=M.done[i];o+=`<circle cx="36" cy="${62+i*26}" r="9" fill="${d?GR:'#fff'}" stroke="${d?GR:'#9aa7b0'}" stroke-width="2"/>`+pt(36,67+i*26,d?'✓':i+1,d?'#fff':'#6b7a83',12,'middle',900)+pt(52,67+i*26,s,d?INK:GY,12,'start')});
 if(M.warn>1.2)o+=tx(440,80,'ガスが出たまま！',RC,18)+tx(440,104,'火をつけるか、ねじを閉める',RC,14);
 else if(M.out)o+=tx(440,80,M.out,RC,15);
 $('pqb1').firstChild.innerHTML=o;press($('pqbv'),M.v);press($('pqbc'),M.c);press($('pqbm'),M.match);$('pqbv').textContent=M.v?'元栓を閉める':'元栓を開ける';$('pqbc').textContent=M.c?'コックを閉める':'コックを開ける';$('pqbm').textContent=M.match?'マッチを消す':'マッチに火をつける';
 $('pqbgo').textContent=M.g+'';$('pqbao').textContent=M.a+'';
 const col=!M.lit?'—':q<.45?'オレンジ（空気が足りない）':q<1.5?'青い炎':'青い（消えそう）';
 cellsV('pqbcell',[['炎',M.lit?'ついている':'ついていない'],['炎の色',col]]);
 let s;
 if(!op&&!M.lit)s=M.v?'元栓が開きました。次に、バーナーの近くの<b>コック</b>も開けよう。':M.c?'コックだけ開いていても、<b>元栓</b>が閉まっているので、ガスは来ません。':'まず、2つのねじが閉まっていることを確かめてから、<b>元栓</b>、<b>コック</b>の順に開けよう。';
 else if(!M.match&&!M.lit&&flow>.04)s='火のないままガスを出すのは危険です。<b>先にマッチに火をつけてから</b>、ガス調節ねじを開けよう。';
 else if(!M.lit&&M.A>5)s='空気調節ねじは、<b>火がついてから</b>開けます。いったん閉めよう。';
 else if(!M.lit)s='マッチの火を近づけながら、<b>ガス調節ねじ（下）</b>を少しずつ開けよう。ねじは<b>上から見て反時計回り</b>に回すと開きます。';
 else if(q<.45)s='オレンジ色の炎は<b>空気が足りない</b>しるしです。ガス調節ねじを動かさないように押さえて、<b>空気調節ねじ（上）</b>を開けよう。';
 else s='<b>青い炎</b>になりました。火を消すときは、つけるときと<b>逆の順</b>（空気調節ねじ → ガス調節ねじ → コック → 元栓）に閉めます。';
 if(M.lit&&M.match)s+='　火がついたら、マッチは消そう。';
 put('pqbsay',s)};
animate($('pqb1'),step);
parts.burner={get:()=>({g:M.g,a:M.a,v:M.v,c:M.c}),start:d=>{if(d){M.g=d.g;M.a=d.a;M.v=d.v;M.c=!!d.c}M.G=M.g;M.A=M.a;M.match=false;M.lit=false;M.warn=0;M.out='';M.done=[0,0,0,0,0];setv('pqbg',M.g,1);setv('pqba',M.a,1);M.key='';step(0)}};
}

/* ---- メスシリンダーの読み方 ---- */
{
const M={V:45.3,e:85,E:85,ch:null,opt:[],key:''},W0=250,W1=370,CX=310,EX=560,y=v=>380-(v-40)*30;
const pick=()=>{M.V=Math.round((41+Math.random()*8)*10)/10;M.ch=null;const a=[M.V,Math.round((M.V+.4)*10)/10,M.V+1,M.V-1].map(v=>v.toFixed(1));for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}M.opt=a;
 $('pqyq').innerHTML=a.map(v=>`<button data-v="${v}">${v} mL</button>`).join('');M.key=''};
$('pqyq').onclick=e=>{const b=e.target.closest('button');if(b&&M.ch==null){M.ch=b.dataset.v;M.key=''}};
$('pqynew').onclick=pick;
inp('pqye',v=>{M.e=v});
const ey=v=>430-v*4;
$('pqy1').innerHTML='<g></g>'+hit('pqyh',34);
dragOn('pqy1','pqyh',p=>{M.e=Math.round(Math.max(0,Math.min(100,(430-p.y)/4)));setv('pqye',M.e,1)});
const step=dt=>{M.E=ease(M.E,M.e,dt,10);
 const k=[M.V,M.E.toFixed(2),M.E%1===0,M.ch].join();if(k===M.key)return;M.key=k;
 const e=ey(M.E),y0=y(M.V),ys=e+(y0-e)*(EX-W1)/(EX-CX),R=40+(380-ys)/30,ok=Math.abs(e-y0)<3;
 let o=card()+`<rect x="${W0+3}" y="${f1(y0-12)}" width="${W1-W0-6}" height="${f1(440-y0+12)}" fill="#cfe8f5"/><path d="M${W0+3} ${f1(y0-12)}Q${CX} ${f1(y0+12)} ${W1-3} ${f1(y0-12)}V${f1(y0-14)}H${W0+3}Z" fill="#f3f8fa"/>`;
 o+=`<path d="M${W0+3} ${f1(y0-12)}Q${CX} ${f1(y0+12)} ${W1-3} ${f1(y0-12)}" fill="none" stroke="#4aa3df" stroke-width="2.5"/>`;
 o+=`<path d="M${W0} 20V440M${W1} 20V440" stroke="#7d93a0" stroke-width="5"/>`;
 for(let v=40;v<=51;v+=.2){const yy=y(v),mj=Math.abs(v-Math.round(v))<.01;if(yy<20)continue;o+=ln(W1-(mj?26:12),yy,W1,yy,INK,mj?2.5:1.2);if(mj)o+=pt(W1-32,yy+5,Math.round(v),INK,14,'end',900)}
 o+=pt(W0-10,40,'メスシリンダー',GY,12,'end')+pt(W0-10,56,'（横から見た断面）',GY,11,'end')+pt(W0-10,y0+5,'液面',BL,13,'end');
 // 視線
 o+=ln(EX,e,CX,y0,ok?GR:RC,2.5,'stroke-dasharray="7 5"')+`<circle cx="${CX}" cy="${f1(y0)}" r="4" fill="${BL}"/><circle cx="${W1}" cy="${f1(ys)}" r="6" fill="${ok?GR:RC}"/>`;
 // 目
 o+=`<path d="M${EX-24} ${f1(e)}Q${EX} ${f1(e-18)} ${EX+24} ${f1(e)}Q${EX} ${f1(e+18)} ${EX-24} ${f1(e)}Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${EX-6}" cy="${f1(e)}" r="7" fill="${INK}"/>`;
 o+=tx(EX-6,e<54?e+42:e-28,R.toFixed(1)+' mL',ok?GR:RC,18)+(ok?tx(EX-6,e<54?e+64:e+42,'正しい高さ',GR,14):tx(EX-6,e<54?e+64:e+42,e<y0?'上から見ている':'下から見ている',RC,14));
 $('pqy1').firstChild.innerHTML=o;at('pqyh',EX,e);$('pqyeo').textContent=ok?'液面と同じ':e<y0?'高い':'低い';
 $('pqyq').querySelectorAll('button').forEach(b=>{const on=b.dataset.v===M.ch;press(b,on);b.classList.toggle('ok',M.ch!=null&&+b.dataset.v===M.V);b.classList.toggle('ng',M.ch!=null&&on&&+b.dataset.v!==M.V)});
 put('pqysay',M.ch==null?'目の高さを変えて、目もりを読んでみよう。液面は真ん中がへこんでいます。正しい値はどれかな？':(+M.ch===M.V?'<b>正解！</b>':`<b>おしい！</b>正しくは ${M.V.toFixed(1)} mL です。`)+'目の高さを<b>液面と同じ</b>にして、<b>液面のいちばん低いところ</b>を読みます。最小目もりの<b>10分の1</b>まで目分量で読みましょう。上から見ると大きく、下から見ると小さく読んでしまいます。')};
animate($('pqy1'),step);
parts.cylinder={get:()=>({e:M.e}),start:d=>{M.e=d?d.e:85;M.E=M.e;setv('pqye',M.e,1);pick();step(0)}};
}

/* ---- 気体の見分け ---- */
{
const R=[[['激しく燃える',RC],['変化なし',INK],['なし',INK],['変化なし',INK]],[['火が消える',INK],['白くにごる',RC],['なし',INK],['変化なし',INK]],[['音を立てて燃える',RC],['変化なし',INK],['なし',INK],['変化なし',INK]],[['火が消える',INK],['変化なし',INK],['鼻をさすにおい',RC],['青くなる',RC]],[['火が消える',INK],['変化なし',INK],['なし',INK],['変化なし',INK]]];
const bottle=`<path d="M298 60V74Q262 82 262 104V236Q262 244 270 244H370Q378 244 378 236V104Q378 82 342 74V60" fill="#f7fbfd" stroke="#7d93a0" stroke-width="4"/>`;
const scene=(it,j,p,L)=>{let o=`<rect x="24" y="20" width="110" height="38" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>`+tx(79,46,'気体'+L,INK,19);
 if(j==null)return o+bottle+tx(470,160,'「調べ方」を選ぼう',GY,17);
 const wob=j===1&&p>.3&&p<.8?Math.sin(p*60)*9*Math.sin((p-.3)/.5*Math.PI):0;
 o+=`<g transform="rotate(${f1(wob)} 320 244)">`;
 if(j===1){const lv=sm(.05,.3,p)*28,ml=it===1?sm(.35,.85,p)*.9:0;o+=bottle+`<rect x="265" y="${f1(241-lv)}" width="110" height="${f1(lv)}" fill="#d6edf8"/>`+(ml>0?`<rect x="265" y="${f1(241-lv)}" width="110" height="${f1(lv)}" fill="#efede4" opacity="${f1(ml)}"/>`:'')}
 else o+=bottle;
 o+='</g>';
 if(j===0){const ty=20+sm(0,.3,p)*130,res=p>.35;
  o+=ln(330,0,320,ty,'#b07a4a',5);
  if(!res)o+=`<circle cx="320" cy="${f1(ty)}" r="5" fill="${OR}"/>`;
  else if(it===0)o+=flame(320,ty+4,1.1,true);
  else if(it===2){const b=sm(.35,.55,p);o+=`<path d="M320 70l10 -22l4 20l20 -10l-12 18l22 6l-22 6l10 18l-22 -8l-10 20l-6 -20l-20 10l10 -18l-22 -6l22 -6l-12 -18l20 10Z" transform="translate(320 70) scale(${f1(Math.max(b,.01))}) translate(-320 -70)" fill="#ffd21f" opacity="${f1(1-sm(.7,1,p)*.6)}"/>`+tx(420,60,'ポン！',RC,22)+`<circle cx="320" cy="${f1(ty)}" r="4" fill="${OR}"/>`}
  else o+=`<circle cx="320" cy="${f1(ty)}" r="4" fill="#7d8b94"/><path d="M320 ${f1(ty-6)}q6 -10 0 -20q-6 -10 0 -20" fill="none" stroke="#b8c3ca" stroke-width="2.5"/>`;
  if(p>=.8)o+=tx(480,150,R[it][0][0],R[it][0][1],17)}
 if(j===1&&p<.3)o+=`<path d="M372 ${f1(20+p*30)}L340 70" stroke="#e8f4fa" stroke-width="8" stroke-linecap="round"/>`;
 if(j===1&&p>=.85)o+=tx(480,150,R[it][1][0]==='白くにごる'?'白くにごった！':'変化なし',R[it][1][1],18);
 if(j===2){const hx=380+Math.sin(p*30)*16;o+=`<ellipse cx="${f1(hx)}" cy="50" rx="22" ry="10" fill="#f2c9a5" stroke="${INK}" stroke-width="2"/>`+`<path d="M410 52q30 -6 52 4" fill="none" stroke="${GY}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  o+=`<path d="M500 30Q480 30 478 56L468 72L480 76Q480 100 510 104" fill="none" stroke="${INK}" stroke-width="3"/>`+pt(470,128,'手であおいで、',GY,12)+pt(470,144,'においをかぐ',GY,12);
  if(p>=.6)o+=tx(500,186,it===3?'つんとくる！':'においはしない',it===3?RC:INK,18)}
 if(j===3){const yy=10+sm(0,.3,p)*50,b=it===3?sm(.4,.7,p):0;o+=`<rect x="312" y="${f1(yy)}" width="16" height="52" rx="3" fill="${b>.5?'#5a8fe0':'#e8737f'}" stroke="${INK}" stroke-width="2"/>`+pt(350,yy+20,'水でぬらした',GY,11,'start')+pt(350,yy+34,'赤色リトマス紙',GY,11,'start');
  if(p>=.8)o+=tx(480,170,it===3?'青くなった！':'変化なし',it===3?RC:INK,18)}
 return o};
parts.gasquiz=idGame('pqx',{word:'気体',items:['酸素','二酸化炭素','水素','アンモニア','窒素'],tests:[['火のついた線香を入れる','線香'],['石灰水を入れてふる','石灰水'],['手であおいでにおいをかぐ','におい'],['ぬらした赤色リトマス紙','リトマス紙']],dur:2.6,ty:258,scene,cell:(it,j)=>R[it][j],
 hint:'5本の集気びんには、酸素・二酸化炭素・水素・アンモニア・窒素のどれかが入っています。気体を選んで調べよう。',hint2:'ほかの調べ方も試して、何の気体か考えよう。',
 explain:'酸素：ものを燃やすはたらき（線香が激しく燃える）。二酸化炭素：石灰水を白くにごらせる。水素：火を近づけると音を立てて燃える。アンモニア：鼻をさすにおい、水にとけるとアルカリ性。窒素：空気の約78％をしめ、ほかの物質と反応しにくい。'});
}

}
