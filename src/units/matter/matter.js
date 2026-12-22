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
const so=btns('pqdo',Object.entries(OB).map(([k,v])=>[k,v[0]]),()=>M.o,k=>{M.o=k;home()});
const sl=btns('pqdl',Object.entries(LQ).map(([k,v])=>[k,v[0]]),()=>M.l,k=>{M.l=k;home()});
const inTank=()=>M.x>TX0&&M.x<TX1;
const step=dt=>{const s=side(),ro=OB[M.o][1],rl=LQ[M.l][1];
 if(!M.drag){const n=Math.ceil(dt/.008),h=dt/n;for(let i=0;i<n;i++){const f=inTank()?Math.max(0,Math.min(s,M.y-SURF))/s:0;let a=900*(1-rl*f/ro)-M.vy*f*6;M.vy+=a*h;M.y+=M.vy*h;if(M.y>=BOT){M.y=BOT;if(M.vy>0)M.vy=0}}}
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
dragOn('pqd1','pqdh',p=>{const s=side();let x=Math.max(20+s/2,Math.min(600-s/2,p.x)),y=Math.max(s+10,Math.min(BOT,p.y+s/2));const low=y>TOP;if(low){const wasIn=M.x>TX0&&M.x<TX1;if(wasIn)x=Math.max(TX0+s/2+3,Math.min(TX1-s/2-3,x));else x=Math.min(TX0-s/2-3,x)}M.x=x;M.y=y;M.vy=0},()=>{M.drag=true},()=>{M.drag=false});
inp('pqdv',v=>{M.v=v;M.key=''});
animate($('pqd1'),step);
parts.density={get:()=>({o:M.o,l:M.l,v:M.v}),start:d=>{if(d){M.o=d.o;M.l=d.l;M.v=d.v}home();M.drag=false;M.key='';setv('pqdv',M.v,1);step(0)}};
}

/* ---- 2. 水溶液と濃度 ---- */
{
const M={w:100,m:25,ph:0,t:0,P:[],key:''},BX0=170,BX1=450,BB=400;
const top=()=>BB-M.w*1.25-10;
const scatter=()=>{M.P=[];for(let i=0;i<M.m;i++)M.P.push({x:rnd(BX0+10,BX1-10),y:rnd(top()+10,BB-10),vx:rnd(-40,40),vy:rnd(-40,40)})};
const add=()=>{M.ph=1;M.t=0;M.P=[]};
$('pqsgo').onclick=()=>{if(M.ph===0)add()};$('pqsre').onclick=()=>{M.ph=0;M.t=0;M.P=[]};
inp('pqsw',v=>{M.w=v;if(M.ph===2)scatter();else{M.ph=0;M.P=[]}});inp('pqsm',v=>{M.m=v;if(M.ph===2)scatter();else{M.ph=0;M.P=[]}});
const step=dt=>{const T=top();
 if(M.ph===1){M.t+=dt;const fall=Math.min(1,M.t/.6),left=M.m-M.P.length,want=M.t<.6?0:Math.min(M.m,Math.floor((M.t-.6)/2.4*M.m));for(let i=M.P.length;i<want;i++)M.P.push({x:310+rnd(-14,14),y:BB-18+rnd(-10,8),vx:rnd(-30,30),vy:rnd(-60,-10)});if(M.t>9&&M.P.length===M.m)M.ph=2}
 for(const p of M.P){p.vx+=(-p.vx*1.5+rnd(-1,1)*260)*dt;p.vy+=(-p.vy*1.5+rnd(-1,1)*260)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<BX0+8){p.x=BX0+8;p.vx=Math.abs(p.vx)}if(p.x>BX1-8){p.x=BX1-8;p.vx=-Math.abs(p.vx)}if(p.y<T+8){p.y=T+8;p.vy=Math.abs(p.vy)}if(p.y>BB-8){p.y=BB-8;p.vy=-Math.abs(p.vy)}}
 const k=[M.w,M.m,M.ph,M.P.length,M.P.map(p=>p.x.toFixed(0)+p.y.toFixed(0)).join(),M.t.toFixed(2)].join();if(k===M.key)return;M.key=k;
 let o=card()+`<rect x="${BX0}" y="${f1(T)}" width="${BX1-BX0}" height="${f1(BB-T)}" fill="#d6eef9"/>`;
 for(const p of M.P)o+=`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="6" fill="${OR}" stroke="#fff" stroke-width="1.5"/>`;
 if(M.ph<2){const left=M.ph===0?1:Math.max(0,1-Math.max(0,M.t-.6)/2.4),cy=M.ph===0?70:Math.min(BB-22,70+(BB-92)*Math.min(1,M.t/.6)**2),s=44*Math.sqrt(left)+(left>0?6:0);if(left>0)o+=`<rect x="${f1(310-s/2)}" y="${f1(cy-s/2)}" width="${f1(s)}" height="${f1(s)}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+(M.ph===0?tx(310,cy-34,'砂糖 '+M.m+'g',INK,16):'')}
 o+=`<path d="M${BX0} 120V${BB}Q${BX0} ${BB+14} ${BX0+14} ${BB+14}H${BX1-14}Q${BX1} ${BB+14} ${BX1} ${BB}V120" fill="none" stroke="#7d93a0" stroke-width="5"/>`+tx(BX0-10,T+6,'水 '+M.w+'g','#3b6f8f',15,'end');
 o+=`<g transform="translate(500 140)"><rect x="-10" y="-30" width="110" height="140" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/><circle cx="20" cy="0" r="6" fill="${OR}" stroke="#fff" stroke-width="1.5"/>${tx(36,5,'砂糖の粒',INK,13,'start')}<circle cx="20" cy="30" r="6" fill="#d6eef9" stroke="#7d93a0" stroke-width="1.5"/>${tx(36,35,'水',INK,13,'start')}${tx(45,74,'粒は本当は',GY,12)}${tx(45,92,'見えない大きさ',GY,12)}</g>`;
 $('pqs1').innerHTML=o;$('pqswo').textContent=M.w+' g';$('pqsmo').textContent=M.m+' g';$('pqsgo').disabled=M.ph!==0;
 const c=M.m/(M.w+M.m)*100;cellsV('pqscell',[['溶液の質量',(M.w+M.m)+' g'],['質量パーセント濃度',c.toFixed(1)+' %']]);
 put('pqssay',M.ph===0?'「砂糖を入れる」で、水の中に砂糖を入れます。':M.ph===1?'砂糖の粒が、水の粒の間に入りこんで広がっていきます。':`砂糖の粒は液全体に<b>均一に</b>広がり、時間がたっても下にたまりません。液は<b>すき通って</b>います。<br><b>質量パーセント濃度</b>＝溶質の質量÷溶液の質量×100＝${M.m}÷${M.w+M.m}×100＝<b>${c.toFixed(1)}%</b>`)};
animate($('pqs1'),step);
parts.solution={get:()=>({w:M.w,m:M.m}),start:d=>{if(d){M.w=d.w;M.m=d.m}M.ph=0;M.t=0;M.P=[];M.key='';setv('pqsw',M.w,1);setv('pqsm',M.m,1);step(0)}};
}

/* ---- 3. 溶解度と再結晶 ---- */
{
const TT=[0,10,20,30,40,50,60,70,80];
const SB={kno:['硝酸カリウム',[13.3,22.0,31.6,45.6,63.9,85.5,109,138,169],'#c0392b'],nacl:['塩化ナトリウム',[35.7,35.8,35.9,36.1,36.3,36.7,37.1,37.5,38.0],BL],boric:['ホウ酸',[2.8,3.7,4.9,6.8,8.9,11.4,14.9,18.7,23.5],GR]};
const M={s:'kno',t:60,m:60,key:''},GX0=60,GX1=330,GY0=400,GY1=50,gx=t=>GX0+(GX1-GX0)*t/80,gy=v=>GY0-(GY0-GY1)*v/180;
const S=(k,t)=>lerpT(t,TT,SB[k][1]);
const sb=btns('pqkb',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.key=''});
inp('pqkt',v=>{M.t=v;M.key=''});inp('pqkm',v=>{M.m=v;M.key=''});
const CR=[...Array(34)].map((_,i)=>[460+((i*37)%110),392-((i*13)%26)-Math.floor(i/12)*8,(i*47)%180]);
const step=()=>{const k=[M.s,M.t,M.m].join();if(k===M.key)return;M.key=k;
 const sv=S(M.s,M.t),dis=Math.min(M.m,sv),cr=Math.max(0,M.m-sv),c=SB[M.s][2];
 let o=card();
 for(let v=0;v<=180;v+=20)o+=ln(GX0,gy(v),GX1,gy(v),'#dde7ec',1.2)+tx(GX0-8,gy(v)+5,v,GY,12,'end');for(let t=0;t<=80;t+=10)o+=ln(gx(t),GY0,gx(t),GY1,'#dde7ec',1.2)+tx(gx(t),GY0+20,t,GY,12);
 o+=tx(GX0-6,GY1-14,'g（水100gに）',GY,12,'start')+tx(GX1,GY0+38,'温度（℃）',GY,12,'end');
 for(const[kk,[n,Y,cc]]of Object.entries(SB)){const d=TT.map((t,i)=>`${i?'L':'M'}${f1(gx(t))} ${f1(gy(Y[i]))}`).join('');o+=`<path d="${d}" fill="none" stroke="${cc}" stroke-width="${kk===M.s?5:2.5}" opacity="${kk===M.s?1:.35}" stroke-linejoin="round"/>`}
 const px=gx(M.t),py=gy(Math.min(M.m,180));
 if(cr>0)o+=ln(px,py,px,gy(sv),RC,3,'stroke-dasharray="6 5"')+tx(px+8,(py+gy(sv))/2+5,'結晶 '+f1(cr)+'g',RC,14,px>250?'end':'start');
 o+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="9" fill="${cr>0?RC:'#fff'}" stroke="${INK}" stroke-width="3"/>`;
 // ビーカー
 const sh=Math.min(.55,dis/200);o+=`<rect x="450" y="250" width="130" height="150" fill="${c}" opacity="${f1(.08+sh)}"/><rect x="450" y="250" width="130" height="150" fill="#d6eef9" opacity=".6"/>`;
 const n=Math.min(CR.length,Math.round(cr/4));for(let i=0;i<n;i++){const[x,y,a]=CR[i];o+=M.s==='kno'?`<rect x="${x-14}" y="${y-2.5}" width="28" height="5" rx="1" fill="#fff" stroke="${INK}" stroke-width="1.5" transform="rotate(${a/6-15} ${x} ${y})"/>`:M.s==='nacl'?`<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="#fff" stroke="${INK}" stroke-width="1.5" transform="rotate(${a/8} ${x} ${y})"/>`:`<path d="M${x-10} ${y}l5 -6h10l5 6l-5 6h-10Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`}
 o+=`<path d="M450 200V400Q450 412 462 412H568Q580 412 580 400V200" fill="none" stroke="#7d93a0" stroke-width="5"/>`+tx(515,186,'水100g・'+M.t+'℃',INK,15)+tx(515,236,SB[M.s][0],c,14);
 $('pqk1').innerHTML=o;sb();$('pqkto').textContent=M.t+' ℃';$('pqkmo').textContent=M.m+' g';
 cellsV('pqkcell',[['この温度で、とける最大の量',f1(sv)+' g'],['出てくる結晶',f1(cr)+' g']]);
 put('pqksay',`水100gにとける最大の量を<b>溶解度</b>といいます。${cr>0?`いまは溶解度より ${f1(cr)}g 多いので、とけきれない分が<b>結晶</b>になって出ています。`:'いまはすべてとけています。'}一度とかしてから冷やして結晶を取り出すことを<b>再結晶</b>といいます。${M.s==='nacl'?'塩化ナトリウムは温度で溶解度がほとんど変わらないので、冷やしてもあまり出てきません。水を<b>蒸発</b>させて取り出します。':''}`)};
animate($('pqk1'),step);
parts.solubility={get:()=>({s:M.s,t:M.t,m:M.m}),start:d=>{if(d){M.s=d.s;M.t=d.t;M.m=d.m}M.key='';setv('pqkt',M.t,1);setv('pqkm',M.m,1);step()}};
}

/* ---- 4. 状態変化と粒子 ---- */
{
const SB={w:['水',0,100,1.1],wax:['ロウ',55,999,.88]};
const M={s:'w',t:-10,h:0,P:[],key:''},N=30,X0=180,X1=440,YB=400,R=11;
const st=()=>{const[n,mp,bp]=SB[M.s];return M.t<mp?0:M.t<bp?1:2};
const H=()=>[120*SB[M.s][3],120,330][st()];
M.P=[...Array(N)].map((_,i)=>({x:X0+20+(i%6)*44,y:YB-15-Math.floor(i/6)*24,vx:0,vy:0}));
const sb=btns('pqpb',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.key=''});
inp('pqpt',v=>{M.t=v});
const step=dt=>{const s=st();M.h=ease(M.h||H(),H(),dt,4);const top=YB-M.h;
 if(s===0){const cols=6,rows=5,dx=(X1-X0)/cols,dy=M.h/rows,amp=1+(M.t+30)/12;M.P.forEach((p,i)=>{const tx0=X0+dx*(i%cols+.5),ty0=YB-dy*(Math.floor(i/cols)+.5);p.x=ease(p.x,tx0+rnd(-amp,amp),dt,10);p.y=ease(p.y,ty0+rnd(-amp,amp),dt,10);p.vx=p.vy=0})}
 else{const sp=s===1?50+M.t*.6:220+M.t;for(const p of M.P){p.vx+=rnd(-1,1)*sp*4*dt;p.vy+=rnd(-1,1)*sp*4*dt+(s===1?60*dt:0);const v=Math.hypot(p.vx,p.vy)||1;p.vx*=sp/v;p.vy*=sp/v;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<X0+R){p.x=X0+R;p.vx=Math.abs(p.vx)}if(p.x>X1-R){p.x=X1-R;p.vx=-Math.abs(p.vx)}if(p.y<top+R){p.y=top+R;p.vy=Math.abs(p.vy)}if(p.y>YB-R){p.y=YB-R;p.vy=-Math.abs(p.vy)}}
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=M.P[i],b=M.P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<2*R){const m=(2*R-d)/2,ux=dx/d,uy=dy/d;a.x-=ux*m;a.y-=uy*m;b.x+=ux*m;b.y+=uy*m}}}
 const c=M.s==='w'?'#4aa3df':'#e8b04a';
 let o=card()+`<rect x="${X0}" y="${f1(top)}" width="${X1-X0}" height="${f1(M.h)}" fill="${c}" opacity=".08"/>`;
 for(const p of M.P)o+=`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${R}" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
 o+=`<rect x="${X0-6}" y="${f1(top-14)}" width="${X1-X0+12}" height="14" rx="3" fill="#9aa7b0" stroke="${INK}" stroke-width="2"/><rect x="${(X0+X1)/2-6}" y="40" width="12" height="${f1(Math.max(0,top-54))}" fill="#9aa7b0"/>`;
 o+=`<path d="M${X0-6} 40V${YB+6}H${X1+6}V40" fill="none" stroke="#7d93a0" stroke-width="5"/>`+ln(X1+30,YB,X1+30,YB-M.h,RC,3)+ln(X1+22,YB,X1+38,YB,RC,3)+ln(X1+22,YB-M.h,X1+38,YB-M.h,RC,3)+tx(X1+46,YB-M.h/2+5,'体積',RC,15,'start');
 o+=tx(110,80,['固体','液体','気体'][s],INK,30)+tx(110,112,SB[M.s][0]+' '+M.t+'℃',GY,15);
 $('pqp1').innerHTML=o;sb();$('pqpto').textContent=M.t+' ℃';
 const[n,mp,bp,vs]=SB[M.s];cellsV('pqpcell',[['状態',['固体','液体','気体'][s]],['体積（液体を1として）',s===0?vs.toFixed(2)+'くらい':s===1?'1':'約1700倍'],['粒の数',N+'個（同じ）'],['質量','変わらない']]);
 put('pqpsay',s===0?`<b>固体</b>：粒は決まった位置で、その場でふるえています。${M.s==='w'?'水は例外で、<b>氷になると体積が大きくなります</b>（氷が水に浮くのはこのため）。':'ふつうの物質は、液体より固体のほうが体積が小さくなります。'}`:s===1?`<b>液体</b>：粒は位置を変えながら動きまわりますが、たがいに引き合っています。${M.s==='wax'?'ロウの沸点はもっと高いので、この温度では気体になりません。':''}`:'<b>気体</b>：粒は自由に飛びまわり、間がとても広くなります。体積は液体のときの約1700倍（水の場合）。図では分かりやすく小さくかいています。');
};
animate($('pqp1'),step);
parts.statechg={get:()=>({s:M.s,t:M.t}),start:d=>{if(d){M.s=d.s;M.t=d.t}M.h=0;setv('pqpt',M.t,1);step(0)}};
}

/* ---- 5. 融点と沸点（加熱のグラフ） ---- */
{
const SB={w:['水',-20,0,100,[1,4,5],20],eth:['エタノール',0,-115,78,[0,0,2.2],35.5]};
const M={s:'w',q:1,t:0,run:false,L:[],key:''},GX0=60,GX1=420,GY0=400,GY1=50,gx=t=>GX0+(GX1-GX0)*t/20,gy=v=>GY0-(GY0-GY1)*(v+30)/140;
const temp=(s,q,t)=>{const[n,T0,mp,bp,[a,b,c]]=SB[s];t/=q;if(s==='eth')return Math.min(bp,T0+(bp-T0)*t/c);if(t<a)return T0+(0-T0)*t/a;if(t<a+b)return mp;if(t<a+b+c)return mp+(bp-mp)*(t-a-b)/c;return bp};
const phase=(s,q,t)=>{const[n,T0,mp,bp,[a,b,c]]=SB[s];t/=q;if(s==='eth')return t<c?'液体':'液体と気体（ふっとう中）';return t<a?'固体':t<a+b?'固体と液体（とけている途中）':t<a+b+c?'液体':'液体と気体（ふっとう中）'};
const ss=btns('pqhs',Object.entries(SB).map(([k,v])=>[k,v[0]]),()=>M.s,k=>{M.s=k;M.t=0;M.run=false;M.key=''});
$('pqhgo').onclick=()=>{if(M.t>=20)return;M.run=!M.run};$('pqhre').onclick=()=>{M.t=0;M.run=false;M.L=[];M.key=''};
for(const q of[1,2])$('pqhq'+q).onclick=()=>{if(M.t>0)M.L.push({s:M.s,q:M.q,t:M.t});M.L=M.L.slice(-2);M.q=q;M.t=0;M.run=false;M.key=''};
const path=(s,q,T)=>{let d='';for(let t=0;t<=T+1e-9;t+=.1)d+=`${d?'L':'M'}${f1(gx(t))} ${f1(gy(temp(s,q,t)))}`;return d};
const step=dt=>{if(M.run){M.t=Math.min(20,M.t+dt*1.6);if(M.t>=20)M.run=false}
 const k=[M.s,M.q,M.t.toFixed(2),M.run,M.L.length].join();if(k===M.key)return;M.key=k;
 let o=card();for(let v=-20;v<=100;v+=20)o+=ln(GX0,gy(v),GX1,gy(v),v===0?'#b8c7cf':'#dde7ec',1.2)+tx(GX0-8,gy(v)+5,v,GY,12,'end');for(let t=0;t<=20;t+=4)o+=ln(gx(t),GY0,gx(t),GY1,'#dde7ec',1.2)+tx(gx(t),GY0+20,t,GY,12);
 o+=tx(GX0-4,GY1-16,'温度（℃）',GY,12,'start')+tx(GX1,GY0+38,'加熱した時間（分）',GY,12,'end');
 for(const r of M.L)o+=`<path d="${path(r.s,r.q,r.t)}" fill="none" stroke="#9aa7b0" stroke-width="3" stroke-dasharray="7 6"/>`+tx(gx(Math.min(r.t,19))-4,gy(temp(r.s,r.q,r.t))-10,SB[r.s][0]+(r.q>1?'・2倍':''),GY,12,'end');
 if(M.t>0)o+=`<path d="${path(M.s,M.q,M.t)}" fill="none" stroke="${RC}" stroke-width="5" stroke-linejoin="round"/>`;
 const T=temp(M.s,M.q,M.t),ph=phase(M.s,M.q,M.t);o+=`<circle cx="${f1(gx(M.t))}" cy="${f1(gy(T))}" r="7" fill="${RC}" stroke="#fff" stroke-width="2"/>`;
 const[n,T0,mp,bp]=SB[M.s];o+=tx(GX1-4,gy(bp)-8,'沸点 '+bp+'℃',BL,13,'end');if(M.s==='w')o+=tx(GX1-4,gy(mp)-8,'融点 '+mp+'℃',BL,13,'end');
 // ビーカー
 const ice=M.s==='w'?Math.max(0,Math.min(1,1-(M.t/M.q-1)/4)):0,boil=ph.includes('ふっとう');
 o+=`<rect x="462" y="230" width="116" height="110" fill="${M.s==='w'?'#bfe3f5':'#e3f1f7'}"/>`;for(let i=0;i<Math.ceil(ice*5);i++)o+=`<rect x="${470+i*20}" y="${300-((i*17)%30)}" width="24" height="24" rx="4" fill="#fff" stroke="#7d93a0" stroke-width="2" transform="rotate(${i*11} ${482+i*20} ${312})"/>`;
 if(boil)for(let i=0;i<8;i++){const y=330-((M.t*90+i*37)%100);o+=`<circle cx="${476+i*13}" cy="${f1(y)}" r="${3+i%3}" fill="#fff" stroke="#7d93a0" stroke-width="1.5"/>`}
 o+=`<path d="M462 200V340Q462 348 470 348H570Q578 348 578 340V200" fill="none" stroke="#7d93a0" stroke-width="5"/>`+ln(560,150,560,320,INK,4)+`<circle cx="560" cy="324" r="6" fill="${RC}"/>`+burner(520,368,M.run)+tx(520,186,Math.round(T)+'℃',RC,22);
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
 const k=[M.t.toFixed(2),M.run,M.sel].join();if(k===M.key)return;M.key=k;
 const T=temp(M.t),boil=M.t>3&&M.t<10,cur=TB.findIndex(b=>M.t>=b[1]&&M.t<b[2]);
 let o=card();
 // フラスコ
 o+=`<defs><clipPath id="pqrcl"><circle cx="120" cy="190" r="48"/></clipPath></defs><circle cx="120" cy="190" r="50" fill="#e9f3f6"/><rect x="70" y="196" width="100" height="50" fill="#efe1f0" clip-path="url(#pqrcl)"/>`;
 if(boil)for(let i=0;i<6;i++)o+=`<circle cx="${92+i*11}" cy="${f1(228-((M.t*60+i*23)%34))}" r="${2+i%3}" fill="#fff" stroke="#9aa7b0"/>`;
 o+=`<path d="M108 30V142A50 50 0 1 0 132 142V30" fill="none" stroke="#7d93a0" stroke-width="4"/><path d="M132 70L300 120" stroke="#7d93a0" stroke-width="8" stroke-linecap="round"/><path d="M132 70L300 120" stroke="#f3f8fa" stroke-width="3" stroke-linecap="round"/>`+ln(120,20,120,82,INK,3)+`<circle cx="120" cy="84" r="5" fill="${RC}"/>`+tx(120,14,Math.round(T)+'℃',RC,18)+tx(140,34,'温度計の球は枝の高さに',GY,12,'start');
 o+=`<circle cx="98" cy="226" r="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`+tx(178,226,'水＋エタノール',INK,13,'start')+burner(120,286,M.run);
 // 試験管と氷水
 o+=`<rect x="290" y="150" width="290" height="110" rx="8" fill="#d6eef9" stroke="#7d93a0" stroke-width="3"/>`+tx(560,276,'氷水',GY,12,'end');
 TB.forEach(([n],i)=>{const x=330+i*90,f=fill(i);o+=`<path d="M${x-14} 110V230a14 14 0 0 0 28 0V110" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+(f>0?`<path d="M${x-12} ${f1(244-f*60)}V230a12 12 0 0 0 24 0V${f1(244-f*60)}Z" fill="${['#f6d8f1','#ecdcf2','#dfe9f2'][i]}"/>`:'')+tx(x,100,n,i===cur?RC:INK,16)+(i===cur&&M.t<9?ln(300,120,x,118,'#7d93a0',3)+(M.run||boil?`<circle cx="${x}" cy="${f1(130+((M.t*120)%40))}" r="3" fill="#9fd3ef"/>`:''):'')});
 // グラフ
 for(let v=20;v<=100;v+=20)o+=ln(GX0,gy(v),GX1,gy(v),'#dde7ec',1)+tx(GX0-6,gy(v)+4,v,GY,11,'end');
 TB.forEach(([n,a,b],i)=>{o+=`<rect x="${f1(gx(a))}" y="${GY1}" width="${f1(gx(b)-gx(a))}" height="${GY0-GY1}" fill="${['#f6d8f1','#ecdcf2','#dfe9f2'][i]}" opacity=".5"/>`+tx((gx(a)+gx(b))/2,GY1+14,n,GY,12)});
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
const M={g:'o2',m:0,t:0,key:''};
const gb=btns('pqgb',Object.entries(GS).map(([k,v])=>[k,v[0]]),()=>M.g,k=>{M.g=k;M.t=0;M.key=''});
for(let i=0;i<3;i++)$('pqgm'+i).onclick=()=>{M.m=i;M.t=0;M.key=''};
const step=dt=>{M.t=(M.t+dt)%5;const k=[M.g,M.m,Math.floor(M.t*30)].join();if(k===M.key)return;M.key=k;
 const G=GS[M.g],r=G[5][M.m],u=Math.min(1,M.t/3.5),c=G[4];
 let o=card();
 // 発生装置
 if(M.g==='nh3')o+=`<g transform="rotate(-12 120 230)"><path d="M60 230H190a18 18 0 0 1 0 36H60Z" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="120" y="244" width="66" height="18" rx="6" fill="#eee6d6"/></g>`+burner(150,300,true);
 else o+=`<path d="M105 156V200L66 300a12 12 0 0 0 11 18H183a12 12 0 0 0 11-18L155 200V156" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M84 262H176L194 300a12 12 0 0 1-11 18H77a12 12 0 0 1-11-18Z" fill="#e3f1f7"/>`+[0,1,2,3,4].map(i=>`<circle cx="${95+i*18}" cy="${f1(306-((M.t*70+i*19)%40))}" r="4" fill="#fff" stroke="${c}" stroke-width="2"/>`).join('')+`<rect x="118" y="80" width="8" height="215" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M104 50H140L126 80H118Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="98" y="140" width="64" height="18" rx="4" fill="#c9a37a" stroke="${INK}" stroke-width="2"/>`;
 const S0=M.g==='nh3'?'M62 238V120':'M150 140V120';o+=tx(130,30,G[0]+'を発生',c,16)+tx(130,420,G[1].length>16?G[1].slice(0,15)+'…':G[1],GY,12);
 // 集める側
 const dots=(n,x0,x1,y0,y1)=>{let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f1(x0+((i*53)%100)/100*(x1-x0))}" cy="${f1(y0+((i*37)%100)/100*(y1-y0))}" r="4" fill="${c}"/>`;return s};
 if(M.m===0){o+=`<rect x="330" y="260" width="250" height="140" rx="10" fill="#d6eef9" stroke="#7d93a0" stroke-width="3"/>`;const ok=r>0,gas=ok?u*120:0;o+=`<rect x="430" y="${f1(150)}" width="60" height="${f1(gas)}" fill="#fff"/>`+dots(ok?Math.round(u*16):0,438,482,156,150+gas-6)+`<rect x="430" y="${f1(150+gas)}" width="60" height="${f1(Math.max(0,140-gas))}" fill="#d6eef9"/><path d="M430 140V340H490V140" fill="none" stroke="${INK}" stroke-width="3"/><path d="${S0}H300V360H440V330" fill="none" stroke="#7d93a0" stroke-width="5"/>`;
  if(!ok)o+=[0,1,2].map(i=>`<circle cx="${440}" cy="${f1(330-((M.t*60+i*12)%30))}" r="${4-((M.t*60+i*12)%30)/10}" fill="${c}" opacity=".6"/>`).join('')+tx(460,240,'水にとけてしまう',RC,15)}
 else{const down=M.m===1,lighter=G[3].includes('軽'),ok=down?!lighter:lighter,bx=420,by0=down?190:160,by1=down?400:370;
  o+=down?`<path d="M${bx} ${by0}V${by1}H${bx+90}V${by0}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="${S0}H${bx+45}V${by1-14}" fill="none" stroke="#7d93a0" stroke-width="5"/>`:`<path d="M${bx} ${by1}V${by0}H${bx+90}V${by1}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="${S0}H300V${by1+30}H${bx+45}V${by0+14}" fill="none" stroke="#7d93a0" stroke-width="5"/>`;
  if(ok){const h=u*(by1-by0);o+=down?dots(Math.round(u*18),bx+8,bx+82,by1-h+6,by1-8):dots(Math.round(u*18),bx+8,bx+82,by0+8,by0+h-6)}
  else{o+=[0,1,2,3,4].map(i=>{const p=((M.t*.8+i*.2)%1);return`<circle cx="${bx+20+i*12}" cy="${f1(down?by1-20-p*(by1-by0+40):by0+20+p*(by1-by0+40))}" r="4" fill="${c}" opacity="${f1(1-p)}"/>`}).join('')+tx(bx+45,down?by0-12:by1+24,down?'軽いので外へにげる':'重いので下へ出ていく',RC,15)}}
 o+=tx(465,60,MN[M.m],INK,20)+tx(465,86,['○ 集められる','△ 集められるが向かない','× 集められない'][[2,1,0].indexOf(r)],r===2?GR:r===1?OR:RC,16);
 $('pqg1').innerHTML=o;gb();for(let i=0;i<3;i++)press($('pqgm'+i),M.m===i);
 cellsV('pqgcell',[['水へのとけやすさ',G[2]],['空気とくらべた重さ',G[3]]]);
 const why=r===2?'この集め方でよい。':M.m===0?'水にとけやすいので、水上置換では集められません。':M.m===1?(G[3].includes('軽')?'空気より軽いので、下方置換では集められません。':'集められますが、空気がまざりやすいので水上置換のほうが向いています。'):(G[3].includes('重')?'空気より重いので、上方置換では集められません。':'集められますが、水にとけにくいので水上置換のほうが向いています。');
 put('pqgsay',`<b>${G[0]}</b>（${G[1]}）：${why}<br>水にとけにくい気体は<b>水上置換</b>。とけやすく空気より重い気体は<b>下方置換</b>、とけやすく空気より軽い気体は<b>上方置換</b>で集めます。<br>確かめ方：${G[6]}。`)};
animate($('pqg1'),step);
parts.gasmake={get:()=>({g:M.g,m:M.m}),start:d=>{if(d){M.g=d.g;M.m=d.m}M.t=0;M.key='';step(0)}};
}
}
