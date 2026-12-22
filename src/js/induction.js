// 理科：電磁誘導・発電機・直流と交流
const mod1=v=>((v%1)+1)%1;
// 電流の向きに合わせて流れる矢じり。ph は流れた量で、電流が逆になると矢じりも戻る
const flowAC=(flow,a,b,n,ph,i)=>{const o=clamp(Math.abs(i)*2.5,0,1);return o<.06?'':`<g opacity="${o.toFixed(2)}">${i>0?flow(a,b,n,mod1(ph)):flow(b,a,n,mod1(1-ph))}</g>`};

/* ---- 7. 電磁誘導（コイルと検流計） ---- */
{
const CX=360,AY=132,R=54,LEN=124,HL=74,HH=23,HOME=118,IN=CX,G=[360,342];
$('is').innerHTML=`<clipPath id="icl"><rect width="640" height="272"/></clipPath><g clip-path="url(#icl)"><g id="il"></g></g><g id="ib"></g><g id="im" class="grab"><rect x="${-HL-14}" y="-44" width="${HL*2+28}" height="88" fill="transparent"/><g id="imb"></g></g><g id="if"></g><g id="ia"></g><g id="ig"></g>`;
const M={x:HOME,to:HOME,v:0,pole:1,auto:0,i:0,n:0,k:0,w:0,ph:0,max:0,still:9,lines:true,msg:''};
$('il').innerHTML=`<g id="ilm"></g>`;
const F=solenoid([...Array(16)].map((_,j)=>-70+j*140/15),22),L={1:F.lines(3.2,1),'-1':F.lines(3.2,-1)};
const N=()=>+$('in').value,B=()=>+$('ist').value;
// コイルをつらぬく磁界の量。磁石の中心が d だけ離れているとき（コイルの各部分の平均）
const flux=x=>{let s=0;for(let j=-2;j<=2;j++){const z=CX+j*LEN/5-x,f=u=>u/Math.hypot(u,R);s+=(f(z+HL)-f(z-HL))/2}return s/5};
const build=n=>{M.n=n;const p=LEN/n,x0=CX-LEN/2,t=AY-R,b=AY+R;let f='',k='';
 for(let j=0;j<n;j++){const x=x0+j*p;f+=`M${x} ${t}C${x-14} ${AY-R*.55} ${x+p/2-14} ${AY+R*.55} ${x+p/2} ${b}`;if(j<n-1)k+=`M${x+p/2} ${b}C${x+p/2+14} ${AY+R*.55} ${x+p+14} ${AY-R*.55} ${x+p} ${t}`}
 const e=x0+LEN-p/2;
 $('ib').innerHTML=`<path d="${k}" fill="none" stroke="color-mix(in srgb,var(--a) 55%,var(--bg))" stroke-width="6" stroke-linecap="round"/>`;
 $('if').innerHTML=`<path d="${f}" fill="none" stroke="var(--a)" stroke-width="7" stroke-linecap="round"/><path d="M${x0} ${t}C${x0-32} ${t} ${x0-32} ${t+10} ${x0-32} ${AY}V${G[1]+38}H${G[0]-80}M${e} ${b}V${b+26}H${CX+LEN/2+32}V${G[1]+38}H${G[0]+80}" fill="none" stroke="var(--a)" stroke-width="5" stroke-linejoin="round"/>`};
const pole=()=>{const n=M.pole>0;$('imb').innerHTML=`<rect x="${-HL}" y="${-HH}" width="${HL}" height="${HH*2}" fill="var(--${n?'s':'n'})"/><rect y="${-HH}" width="${HL}" height="${HH*2}" fill="var(--${n?'n':'s'})"/><text x="${-HL/2}" y="11" text-anchor="middle" class="pole" style="font-size:30px!important">${n?'S':'N'}</text><text x="${HL/2}" y="11" text-anchor="middle" class="pole" style="font-size:30px!important">${n?'N':'S'}</text>`;$('ilm').innerHTML=L[M.pole]};
const step=dt=>{if(!dt)dt=.001;if(N()!==M.n)build(N());
 if(M.auto){const s=M.auto*dt,d=M.goal-M.to;if(Math.abs(d)<=s){M.to=M.goal;M.auto=0}else M.to+=Math.sign(d)*s}
 const x0=M.x;M.x+=(M.to-M.x)*(1-Math.exp(-dt*28));if(Math.abs(M.to-M.x)<.05)M.x=M.to;
 // 電流は「つらぬく磁界の変化の速さ × 巻数」。変化をさまたげる向きに流れる
 const df=(flux(M.x)-flux(x0))/dt*M.pole*B();
 const cur=clamp(-df*N()/55,-1.15,1.15);M.i=ease(M.i,cur,dt,30);M.ph=(M.ph-0)+M.i*dt*2.2;
 // 検流計の針：ばねで0に戻る
 for(let n=0;n<4;n++){const h=dt/4;M.w+=(190*(-M.i-M.k)-(calm?28:22)*M.w)*h;M.k+=M.w*h}M.k=clamp(M.k,-1.2,1.2);
 const mv=Math.abs(M.x-x0)/dt>6;if(mv){if(M.still>.45)M.max=0;M.still=0}else M.still+=dt;
 if(Math.abs(M.k)>Math.abs(M.max)&&M.still<.35)M.max=M.k;
 $('im').setAttribute('transform',`translate(${M.x.toFixed(1)} ${AY})`);$('ilm').setAttribute('transform',`translate(${M.x.toFixed(1)} ${AY})`);$('il').style.opacity=M.lines?1:0;
 // コイルを流れる電流
 const p=LEN/M.n,o=clamp(Math.abs(M.i)*4,0,1);let a='';
 if(o>.08){const tt=.12+mod1(M.ph)*.76;for(let j=0;j<M.n;j++){const x=CX-LEN/2+j*p,u=1-tt,q=[x,x-14,x+p/2-14,x+p/2],y=AY+R*(-(u**3)-1.65*u*u*tt+1.65*u*tt*tt+tt**3),xx=u**3*q[0]+3*u*u*tt*q[1]+3*u*tt*tt*q[2]+tt**3*q[3];
   a+=`<path d="M0 ${M.i>0?9:-9}L7 ${M.i>0?-6:6}H-7Z" transform="translate(${xx.toFixed(1)} ${y.toFixed(1)})"/>`}
  const xl=CX-LEN/2-32,xr=CX+LEN/2+32;for(const[x,s]of[[xl,-1],[xr,1]])for(let n=0;n<2;n++){const y=236+mod1(M.ph*s+n/2)*110,d=M.i*s>0;a+=`<path d="M0 ${d?9:-9}L8 ${d?-7:7}H-8Z" transform="translate(${x} ${y.toFixed(1)})"/>`}}
 $('ia').innerHTML=`<g opacity="${o.toFixed(2)}" fill="var(--ink)" stroke="var(--bg)" stroke-width="1.5">${a}</g>`;
 const g=v=>v*48,tick=[-1,-.5,0,.5,1].map(v=>`<path d="M0 -74V${v%1?-66:-62}" transform="rotate(${g(v)})" stroke="var(--ink)" stroke-width="3"/>`).join('');
 $('ig').innerHTML=`<g transform="translate(${G})"><rect x="-82" y="-70" width="164" height="136" rx="14" fill="var(--soft)" stroke="var(--ink)" stroke-width="3"/><g transform="translate(0 34)">${tick}${Math.abs(M.max)>.04?`<circle cy="-82" r="6" transform="rotate(${g(M.max).toFixed(1)})" fill="var(--f)" stroke="#16181d" stroke-width="2"/>`:''}<path d="M0 8V-70" transform="rotate(${g(M.k).toFixed(2)})" stroke="var(--n)" stroke-width="4" stroke-linecap="round"/><circle r="7" fill="var(--ink)"/></g><text x="-66" y="54" text-anchor="middle">＋</text><text x="66" y="54" text-anchor="middle">−</text><text y="60" text-anchor="middle" style="font-size:14px">検流計</text></g>`;
 // 説明（動きが変わったときだけ書きかえる）
 const inC=Math.abs(M.x-CX)<HL+LEN/2-10,near=M.x<CX?(M.pole>0?'N':'S'):(M.pole>0?'S':'N');let s;
 if(M.still>.45)s=inC?'磁石はコイルの中にありますが、<b>止まっている</b>ので電流は流れません。':'磁石が止まっているので、電流は流れません。磁石を動かしてみよう。';
 else if(Math.abs(M.i)>.035)s=`${near}極を<b>${(M.x-x0)*(CX-M.x)>=0?'近づける':'遠ざける'}</b>と、針は<b>${M.i<0?'右（＋）':'左（−）'}</b>にふれます。`;
 if(s&&s!==M.msg)$('isay').innerHTML=M.msg=s};
const go=v=>()=>{M.goal=Math.abs(M.to-HOME)<30?IN:HOME;M.auto=v};
$('islow').onclick=go(110);$('ifast').onclick=go(420);
$('iflip').onclick=()=>{M.pole*=-1;M.x=M.to=HOME;M.auto=0;pole()};
const lab=()=>{$('ino').textContent=N()+'回';$('isto').textContent=B();$('iline').textContent=M.lines?'磁力線をかくす':'磁力線を見せる'};
$('iline').onclick=()=>{M.lines=!M.lines;lab()};$('in').oninput=$('ist').oninput=lab;
let dx=null;const sv=$('is'),px=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse()).x;
sv.addEventListener('pointerdown',v=>{if(!v.target.closest('#im'))return;v.preventDefault();M.auto=0;dx=M.to-px(v);sv.setPointerCapture(v.pointerId)});
sv.addEventListener('pointermove',v=>{if(dx!==null)M.to=clamp(px(v)+dx,82,562)});
const up=()=>dx=null;sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
animate(sv,step);
parts.induction={get:()=>({x:M.to,pole:M.pole,lines:M.lines,n:$('in').value,b:$('ist').value}),start:d=>{Object.assign(M,{auto:0,i:0,k:0,w:0,max:0,still:9});if(d){M.x=M.to=d.x;M.pole=d.pole;M.lines=d.lines;$('in').value=d.n;$('ist').value=d.b}pole();lab();step(0)}};
}

/* 電流と時間のグラフ。buf は [時刻, 電流] の列 */
function wave(buf,t,x,y,w,h,sec,c){
 let g='';for(let s=Math.ceil(t-sec);s<=t;s++){const u=x+w-(t-s)/sec*w;g+=`M${u.toFixed(1)} ${y-h}V${y+h}`}
 const p=buf.map(([s,v])=>`${(x+w-(t-s)/sec*w).toFixed(1)} ${(y-v*h).toFixed(1)}`).join('L');
 return`<rect x="${x}" y="${y-h}" width="${w}" height="${h*2}" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/><path d="${g}" stroke="var(--line)" stroke-width="1.5"/><path d="M${x} ${y}H${x+w}" stroke="var(--ink)" stroke-width="2"/>${p?`<path d="M${p}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`:''}<text x="${x-8}" y="${y-h+16}" text-anchor="end" style="font-size:15px">＋</text><text x="${x-8}" y="${y+6}" text-anchor="end" style="font-size:15px">0</text><text x="${x-8}" y="${y+h-3}" text-anchor="end" style="font-size:15px">−</text>`}
const record=(buf,t,v,sec)=>{buf.push([t,v]);while(buf.length>2&&buf[1][0]<t-sec)buf.shift()};

/* ---- 8. 発電機 ---- */
{
const M={th:.6,w:0,t:0,ph:0,buf:[],drag:null,i:0,dir:1,out:0,nd:0},SEC=6,ZH=2.75;
const{P,box,line,text,flow}=scene(.5,.3,78,235,160);
const V=()=>+$('gv').value*M.dir,B=()=>+$('gm').value;
const c0=P(0,0,ZH);
const step=dt=>{M.t+=dt;
 if(M.drag!==null&&dt){const d=Math.atan2(Math.sin(M.drag-M.th),Math.cos(M.drag-M.th)),w=clamp(d*14,-7.2,7.2);M.w=ease(M.w,w,dt,30)}
 else M.w=ease(M.w,V()*2.4,dt,V()?4:1.1);
 M.th+=M.w*dt;
 const ca=Math.cos(M.th),sa=Math.sin(M.th);
 // 辺Aに流れる電流（手前向きが＋）。磁界を速く横切るほど大きい
 const i=M.i=-M.w*B()*ca/22;M.ph+=clamp(i,-1.5,1.5)*dt*2.2;if(dt)record(M.buf,M.t,clamp(i,-1.05,1.05),SEC);
 const D=1.05,r=.2,z1=1.5,z2=1.95;
 let o=box(1.45,2.2,-.95,.95,-1,1,'var(--s)','S');
 for(const y of[.6,0,-.6])o+=line([[-1.35,y,-.5],[1.35,y,-.5]],'var(--field)',2,'stroke-dasharray="3 7"');
 const side=(s,cur,col,nm,zr)=>{const x=s*ca,y=s*sa,a=[x,y,D],b=[x,y,-D],k=[s*r*ca,s*r*sa,1.25],q=[s*r*ca,s*r*sa,zr];
  return line([q,k,[x*.3,y*.3,1.2],a,b,[0,0,-D]],col,7)+flowAC(flow,b,a,3,M.ph*s,cur)+text([x,y,D],nm,col,-18,y>=0?-10:22)};
 const ring=(z,col)=>{const p=[];for(let n=0;n<=24;n++){const t=n*Math.PI/12;p.push([.3*Math.cos(t),.3*Math.sin(t),z])}return line(p,col,9)};
 const dep=s=>-s*ca*.48+s*sa*.3,hs=[[1,i,'var(--a)','A',z1],[-1,-i,'var(--b)','B',z2]].sort((p,q)=>dep(p[0])-dep(q[0]));
 o+=side(...hs[0])+side(...hs[1])+box(-2.2,-1.45,-.95,.95,-1,1,'var(--n)','N',.6);
 // 2つの輪とブラシ、豆電球
 const l=[490,262],b1=P(.3,0,z1),b2=P(.3,0,z2),br=clamp(i*i*3,0,1);
 o+=ring(z1,'var(--a)')+ring(z2,'var(--b)');
 o+=`<path d="M${b1}H${l[0]+26}V${l[1]+34}H${l[0]+9}M${b2}H${l[0]-26}V${l[1]+34}H${l[0]-9}" fill="none" stroke="var(--sub)" stroke-width="4" stroke-linejoin="round"/>`;
 // 外の回路：電流の向きの矢印と、検流計
 M.out+=clamp(i,-1.5,1.5)*dt*95;M.nd=ease(M.nd,clamp(i,-1,1),dt,16);{const f=Math.abs(i)>.06,c=i>0?'#e07000':'#2b6fd6',go=p=>arrI(i>0?p:[...p].reverse(),i>0?M.out:-M.out,62,c,.85);
 o+=`<circle cx="${l[0]+26}" cy="190" r="27" fill="#fff" stroke="var(--ink)" stroke-width="3"/><path d="M${l[0]+10} 178A22 22 0 0 1 ${l[0]+42} 178" fill="none" stroke="#8aa0ac" stroke-width="2"/><path d="M${l[0]+26} 206L${l[0]+26+30*Math.sin(M.nd*.95)} ${206-30*Math.cos(M.nd*.95)}" stroke="#cf2438" stroke-width="3.5" stroke-linecap="round"/><circle cx="${l[0]+26}" cy="206" r="4" fill="#233b47"/><text x="${l[0]+26}" y="154" text-anchor="middle" style="font-size:15px">検流計</text>`;
 if(f)o+=go([b1,[l[0]+26,b1[1]],[l[0]+26,160]])+go([[l[0]+26,220],[l[0]+26,l[1]+34]])+go([[l[0]-26,l[1]+34],[l[0]-26,b2[1]],b2]);
 o+=`<rect x="196" y="278" width="236" height="32" rx="16" fill="${f?c:'#8a9aa3'}"/><text x="314" y="300" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:900">${f?(i>0?'電流の向き：A → 電球 → B':'電流の向き：B → 電球 → A'):'電流は、ほぼ0'}</text>`}
 for(const q of[b1,b2])o+=`<rect x="${q[0]-5}" y="${q[1]-9}" width="15" height="18" rx="2" fill="var(--ink)"/>`;
 o+=`<circle cx="${l[0]}" cy="${l[1]}" r="52" fill="url(#gw)" opacity="${br.toFixed(2)}"/><circle cx="${l[0]}" cy="${l[1]}" r="20" fill="color-mix(in srgb,#ffd21f ${Math.round(br*100)}%,var(--bg))" stroke="var(--ink)" stroke-width="3"/><path d="M${l[0]-8} ${l[1]+18}V${l[1]}l4 -7l4 7l4 -7l4 7V${l[1]+18}" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="${l[0]-10}" y="${l[1]+18}" width="20" height="20" rx="3" fill="#7c8894"/>`;
 // ハンドル
 const h=[.62*ca,.62*sa,ZH],hp=P(...h);
 o+=line([[0,0,1.25],[0,0,ZH]],'#7c8894',7)+line([[0,0,ZH],h],'var(--ink)',9)+`<circle cx="${hp[0]}" cy="${hp[1]}" r="17" fill="var(--c)" stroke="var(--ink)" stroke-width="4"/>`;
 $('gsg').innerHTML=o;$('gsw').innerHTML=wave(M.buf,M.t,52,386,480,52,SEC,'var(--a)')+'<text x="52" y="324" style="font-size:15px">辺Aの電流</text><text x="532" y="456" text-anchor="end" style="font-size:15px">時間（1目もり1秒）→</text><text x="532" y="328" text-anchor="end" style="font-size:14px">上：A→B　下：B→A</text>';
 const s=Math.abs(M.w)<.25?'コイルが止まっているので、電流は流れません。':`回っている間、電流の<b>向き</b>と<b>大きさ</b>が変わり続けます。これが<b>交流</b>です。半回転するごとに、向きが入れかわります。コイルが<b>同じ位置</b>のときでくらべると、逆回しにすると電流の向きも<b>逆</b>です。`;
 if(s!==M.msg)$('gsay').innerHTML=M.msg=s};
$('gens').innerHTML='<defs><radialGradient id="gw"><stop offset=".3" stop-color="#ffd21f" stop-opacity=".85"/><stop offset="1" stop-color="#ffd21f" stop-opacity="0"/></radialGradient></defs><g id="gsg"></g><circle id="ghit" r="78" fill="transparent" class="grab"/><g id="gsw"></g>';
$('ghit').setAttribute('cx',c0[0]);$('ghit').setAttribute('cy',c0[1]);
const sv=$('gens'),an=v=>{const p=new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2(c0[1]-p.y,(p.x-c0[0])/.88)};
sv.addEventListener('pointerdown',v=>{if(v.target.id!=='ghit')return;v.preventDefault();sv.setPointerCapture(v.pointerId);M.drag=an(v)});
sv.addEventListener('pointermove',v=>{if(M.drag!==null)M.drag=an(v)});
const up=()=>M.drag=null;sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
const lab=()=>{$('gvo').textContent=V()?Math.abs(V()):'止める';$('grev').textContent=M.dir>0?'逆回しにする':'はじめの回し方に戻す';press($('grev'),M.dir<0);$('gmo').textContent=B()};$('gv').oninput=$('gm').oninput=lab;
animate(sv,step);
$('grev').onclick=()=>{M.dir*=-1;M.drag=null;lab()};
parts.generator={get:()=>({v:$('gv').value,b:$('gm').value,dir:M.dir}),start:d=>{Object.assign(M,{th:.6,w:0,buf:[],drag:null});if(d){$('gv').value=d.v;$('gm').value=d.b;M.dir=d.dir}lab();step(0)}};
}

/* ---- 9. 直流と交流 ---- */
{
const M={ac:false,dir:1,t:0,a:0,i:0,ph:0,buf:[]},SEC=4,CA='#e5383b',CB='#2f7df6',X=[110,380,530],Y=[38,206];
const f=()=>+$('af').value;
const led=(x,up,c,on,nm)=>{const y=122,s=up?-1:1;return`<circle cx="${x}" cy="${y}" r="60" fill="${c}" opacity="${(on*.3).toFixed(2)}"/><circle cx="${x}" cy="${y}" r="27" fill="color-mix(in srgb,${c} ${Math.round(12+on*88)}%,var(--bg))" stroke="var(--ink)" stroke-width="3"/><path d="M-12 ${-9*s}H12L0 ${9*s}ZM-12 ${10*s}H12" transform="translate(${x} ${y})" fill="var(--ink)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><text x="${x+38}" y="${y+6}">${nm}</text>`};
const step=dt=>{M.t+=dt;M.a=(M.a+dt*f())%1;M.i=M.ac?Math.sin(M.a*Math.PI*2):ease(M.i,M.dir*.8,dt,20);const i=M.i;M.ph+=i*dt*1.6;if(dt)record(M.buf,M.t,i,SEC);
 const lit=v=>clamp((v-.15)*2.2,0,1),x=i>0?X[1]:X[2];
 let o=`<path d="M${X[0]} ${Y[0]}H${X[2]}V${Y[1]}H${X[0]}ZM${X[1]} ${Y[0]}V${Y[1]}" fill="none" stroke="var(--sub)" stroke-width="4"/>`;
 // 光るほうの発光ダイオードを通る道すじ
 const pt=[[X[0],Y[0]],[x,Y[0]],[x,Y[1]],[X[0],Y[1]]],sg=pt.map((p,n)=>{const q=pt[(n+1)%4];return[p,q,Math.hypot(q[0]-p[0],q[1]-p[1])]}),len=sg.reduce((s,q)=>s+q[2],0),n=Math.round(len/75),op=clamp(Math.abs(i)*2-.2,0,1);
 if(op>.05){o+=`<g opacity="${op.toFixed(2)}" fill="var(--ink)" stroke="var(--bg)" stroke-width="2">`;for(let k=0;k<n;k++){let d=mod1((k+mod1(M.ph))/n)*len,j=0;while(d>sg[j][2])d-=sg[j++][2];const[p,q,l]=sg[j],g=Math.atan2(q[1]-p[1],q[0]-p[0])*57.2958+(i>0?0:180);o+=`<path d="M10 0L-7 8V-8Z" transform="translate(${p[0]+(q[0]-p[0])*d/l} ${p[1]+(q[1]-p[1])*d/l}) rotate(${g})"/>`}o+='</g>'}
 o+=led(X[1],false,CA,lit(i),'赤')+led(X[2],true,CB,lit(-i),'青');
 if(M.ac)o+=`<circle cx="${X[0]}" cy="122" r="34" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/><path d="M-18 0C-10 -20 -6 -20 0 0S10 20 18 0" transform="translate(${X[0]} 122)" fill="none" stroke="var(--a)" stroke-width="5" stroke-linecap="round"/><text x="${X[0]-46}" y="128" text-anchor="end">交流</text>`;
 else{const u=M.dir>0;o+=`<rect x="${X[0]-21}" y="78" width="42" height="88" rx="6" fill="#3a3f49"/><rect x="${X[0]-21}" y="${u?78:136}" width="42" height="30" rx="6" fill="#e08a2e"/><text x="${X[0]}" y="100" text-anchor="middle" style="fill:#fff;font-size:20px">${u?'＋':'−'}</text><text x="${X[0]}" y="158" text-anchor="middle" style="fill:#fff;font-size:20px">${u?'−':'＋'}</text><text x="${X[0]-32}" y="128" text-anchor="end">直流</text>`}
 o+=wave(M.buf,M.t,56,318,560,58,SEC,'var(--a)')+'<text x="56" y="250" style="font-size:15px">電流</text><text x="616" y="250" text-anchor="end" style="font-size:15px">時間（1目もり1秒）→</text>';
 // 光ったあと：光っていた時間だけ色をぬる
 [[1,CA,'赤',392],[-1,CB,'青',426]].forEach(([s,c,nm,y])=>{o+=`<rect x="56" y="${y}" width="560" height="26" rx="4" fill="var(--soft)"/>`;let a=null;const e=M.buf.length;M.buf.forEach(([t,v],n)=>{const on=v*s>.15,u=clamp(616-(M.t-t)/SEC*560,56,616);if(on&&a===null)a=u;if(a!==null&&(!on||n===e-1)){o+=`<rect x="${a.toFixed(1)}" y="${y+3}" width="${Math.max(0,u-a).toFixed(1)}" height="20" fill="${c}"/>`;a=null}});o+=`<text x="46" y="${y+19}" text-anchor="end">${nm}</text>`});
 $('as').innerHTML=o};
const say=()=>{press($('adc'),!M.ac);press($('aac'),M.ac);$('arev').disabled=M.ac;$('af').disabled=!M.ac;$('afo').textContent=f()+' Hz';
 $('asay').innerHTML=M.ac?'<b>交流</b>：電流の向きと大きさが周期的に変わります。赤と青の発光ダイオードが<b>交互に</b>光ります。':`<b>直流</b>：電流の向きが一定です。<b>${M.dir>0?'赤':'青'}だけ</b>が光り続けます。`};
$('adc').onclick=()=>{M.ac=false;say()};$('aac').onclick=()=>{if(!M.ac)M.a=M.dir>0?.15:.65;M.ac=true;say()};$('arev').onclick=()=>{M.dir*=-1;say()};$('af').oninput=say;
animate($('as'),step);
parts.acdc={get:()=>({ac:M.ac,dir:M.dir,f:$('af').value}),start:d=>{Object.assign(M,{buf:[],i:0});if(d){M.ac=d.ac;M.dir=d.dir;$('af').value=d.f}say();step(0)}};
}
