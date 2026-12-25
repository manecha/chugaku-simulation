// 理科：電流と回路
const CI='#d1480a',CV='#1f5fc4',WR='#5c6f7a';
const r2=v=>+v.toFixed(Math.abs(v)<.1?3:2),ab=v=>(Math.abs(r2(v)-v)>1e-6?'約':'')+r2(v); // 割り切れないときは「約」をつける
const wr=(...P)=>`<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${WR}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
// 電流の向き（＋から−）に動く矢印。数は少なめで、電流が大きいほど速い
const arrI=(P,ph,gap=84,c='#ff8a1f',z=1)=>{let L=0,o='';for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);for(let s=((ph%gap)+gap)%gap;s<L-1;s+=gap){const q=along(P,s),n=along(P,Math.min(L,s+1));if(q&&n)o+=`<path d="M11 0L-8 -10L-3 0L-8 10Z" fill="${c}" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" transform="translate(${q.map(v=>v.toFixed(1))}) rotate(${(Math.atan2(n[1]-q[1],n[0]-q[0])/RAD).toFixed(0)}) scale(${z})"/>`}return o};
const flowI=(P,ph,gap,c)=>arrI(P,ph,gap,c);
const ballI=(P,ph,gap=100)=>{let L=0,o='';for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);for(let s=((ph%gap)+gap)%gap;s<L;s+=gap){const q=along(P,s);if(q)o+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="8" fill="#ff8a1f" stroke="#fff" stroke-width="2"/>`}return o};
const resi=(x,y,n,c='#fff',w=76)=>`<rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="4" fill="${c}" stroke="${INK}" stroke-width="3.5"/>`+dkT(x,y+6,n,16);
const batt=(x,y)=>`<rect x="${x-11}" y="${y-8}" width="22" height="16" fill="#f3f8fa"/><path d="M${x-9} ${y-24}V${y+24}" stroke="${INK}" stroke-width="4"/><path d="M${x+9} ${y-13}V${y+13}" stroke="${INK}" stroke-width="9"/>`+dkT(x-24,y-12,'＋',17,'middle','fill:#cf2438!important')+dkT(x+26,y-12,'−',19,'middle','fill:#1f5fc4!important');
const bulbG=(x,y,p,n)=>{const k=clamp(p,0,1);return`<circle cx="${x}" cy="${y}" r="${26+k*26}" fill="#ffd21f" opacity="${k*.45}"/><circle cx="${x}" cy="${y}" r="24" fill="${cMix('#ffffff','#ffd21f',k)}" stroke="${INK}" stroke-width="3.5"/><path d="M${x-17} ${y-17}L${x+17} ${y+17}M${x+17} ${y-17}L${x-17} ${y+17}" stroke="${INK}" stroke-width="3"/>`+(n?`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${INK}" stroke-width="2"/>`+dkT(x,y+5.5,n,15):'')};
const pill=(x,y,s,c,w=78)=>`<rect x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="15" fill="${c}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:900">${s}</text>`;
const metG=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${k==='A'?CI:CV}" stroke-width="4"/><text x="${x}" y="${y+6.5}" text-anchor="middle" style="fill:${k==='A'?CI:CV};font-size:18px;font-weight:900">${k}</text>`;
const brace=(x1,x2,y,u=1)=>`<path d="M${x1} ${y}v${-8*u}H${x2}v${8*u}" fill="none" stroke="${CV}" stroke-width="3"/>`;

/* ---- 小学校の復習：豆電球と乾電池の絵 ---- */
// 豆電球（x, y は導線の高さ）。k：明るさ　out：はずした
const bulbP=(x,y,k,out)=>out?`<rect x="${x-13}" y="${y-5}" width="26" height="10" fill="#f3f8fa"/><path d="M${x-13} ${y-14}V${y+8}M${x+13} ${y-14}V${y+8}" stroke="#7c8894" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y-38}" r="22" fill="none" stroke="#a9b8c0" stroke-width="2.5" stroke-dasharray="5 6"/>`
 :`<circle cx="${x}" cy="${y-38}" r="${24+clamp(k,0,2.2)*24}" fill="#ffd21f" opacity="${clamp(k*.42,0,.6)}"/><circle cx="${x}" cy="${y-38}" r="23" fill="${cMix('#ffffff','#ffd21f',clamp(k,0,1))}" stroke="${INK}" stroke-width="3"/><path d="M${x-7} ${y-17}V${y-36}l3.5 -8l3.5 8l3.5 -8l3.5 8V${y-17}" fill="none" stroke="${k>.02?'#d1480a':INK}" stroke-width="2.5"/><rect x="${x-13}" y="${y-17}" width="26" height="25" rx="4" fill="#8794a0" stroke="${INK}" stroke-width="2.5"/>`;
// 乾電池（左が＋）
const cellP=(x,y,w=76)=>`<rect x="${x-w/2-6}" y="${y-7}" width="8" height="14" rx="2" fill="#8794a0" stroke="${INK}" stroke-width="2"/><rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="6" fill="#2f3f49" stroke="${INK}" stroke-width="2.5"/><path d="M${x-w/2+3} ${y-14}h${w*.34}v28h${-w*.34}Z" fill="#e0822a"/><text x="${x-w*.31}" y="${y+7}" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:900">＋</text><text x="${x+w*.28}" y="${y+7}" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:900">−</text>`;
// 1個のときとくらべる図。lit：明るさ　word：その言葉　cur：電流　life：電池のもち（どちらも1個のときが1）
const cmpG=(q)=>{const x0=150,w=96,fr=v=>Math.abs(v-1/2)<.01?'半分':Math.abs(v-1/3)<.01?'3分の1':v===1?'同じ':v?r2(v)+'倍':'0';let g=card('1個のときと、くらべよう')+dkT(20,66,q.t1,16,'start','font-weight:900')+bulbP(74,160,1)+dkT(74,192,'1個のとき',14)+dkT(140,132,'→',26)+bulbP(214,160,q.lit)+dkT(214,192,'いま',14)+`<rect x="286" y="102" width="214" height="46" rx="23" fill="${q.lit>1.05?'#ffe27a':q.lit>.95?'#e6f2cb':q.lit?'#dbe5ea':'#f7d5d9'}"/>`+dkT(393,132,q.word,20,'middle','font-weight:900');
 const row=(y,t,v,c,s,u)=>`<path d="M20 ${y-28}H500" stroke="#d3e0e6" stroke-width="2"/>`+dkT(20,y,t,16,'start','font-weight:900')+`<rect x="20" y="${y+14}" width="${Math.max(3,v*w)}" height="30" rx="8" fill="${c}"/><path d="M${20+w} ${y+8}v42" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 4"/>`+dkT(20+w,y+66,'1個のとき',12)+dkT(500,y+37,v===1?u[1]:v>1?`${fr(v)}${u[0]}`:v?`${fr(v)}${u[2]}`:u[3],20,'end','font-weight:900');
 return g+row(240,'電池から出る電流'.replace('電池から出る',q.t2),q.cur,'#ff8a1f','',['','同じ','','流れない'])+row(342,'電池のもち（使える時間）',q.life,'#7db84a','',['長もち','同じ','','へらない'])};

/* ---- 1. 豆電球を増やす ---- */
{
const M={n:1,par:false,out:[0,0,0],k:[0,0,0],ph:[0,0,0],pt:0,key:'',at:[]};
$('zb1').innerHTML='<g id="zbg"></g><rect width="520" height="430" fill="transparent" style="cursor:pointer"/>';
const st=()=>{const on=[0,1,2].map(i=>i<M.n&&!M.out[i]),dead=!M.par&&on.filter(Boolean).length<M.n;const I=on.map((v,i)=>!v||dead?0:M.par?1:1/M.n);return{I,T:M.par?I.reduce((a,b)=>a+b,0):I[0]||I[1]||I[2],dead}};
const step=dt=>{const{n,par}=M,c=st();M.pt+=c.T*70*dt;c.I.forEach((v,i)=>{M.ph[i]+=v*70*dt;M.k[i]=ease(M.k[i],v*v,dt,7)});let o=card(n===1?'豆電球1個':`豆電球${n}個：${par?'並列':'直列'}つなぎ`),f='';
 if(!par||n===1){const Y=160,P=[[216,350],[70,350],[70,Y],[450,Y],[450,350],[300,350]];M.at=[...Array(n)].map((_,i)=>[260+(i-(n-1)/2)*115,Y]);o+=wr(...P)+(c.T?arrI(P,M.pt):'')}
 else{const ys=n===2?[135,250]:[112,197,282],mid=ys.at(-1);M.at=ys.map(y=>[260,y]);const L=[[216,350],[70,350],[70,mid]],R=[[450,mid],[450,350],[300,350]];o+=wr(...L)+wr(...R);ys.forEach((y,i)=>{const P=[[70,mid],[70,y],[450,y],[450,mid]];o+=wr(...P)});if(c.T){f+=arrI(L,M.pt)+arrI(R,M.pt);ys.forEach((y,i)=>{if(c.I[i])f+=arrI([[70,y],[450,y]],M.ph[i])})}o+=f}
 M.at.forEach((p,i)=>o+=bulbP(p[0],p[1],M.k[i],M.out[i]));o+=cellP(260,350)+dkT(260,398,c.T?(par&&n>1?`電流の道が${n}本`:n>1?'電流の道は1本':'電流は、＋極から−極へ流れる'):'道が切れて、電流が流れない',17);$('zbg').innerHTML=o;
 const k=[n,par,M.out].join();if(k===M.key)return;M.key=k;const lit=c.I.find(Boolean)||0,off=M.out.some((v,i)=>v&&i<n);
 $('zb2').innerHTML=cmpG({t1:'豆電球1個の明るさ',t2:'電池から出る',lit:lit*lit,word:!lit?'つかない':lit===1?'同じ明るさ':n===3?'とても暗い':'暗い',cur:c.T,life:c.T?1/c.T:0});
 [1,2,3].forEach(v=>press($('zbn'+v),v===n));press($('zbs'),!par&&n>1);press($('zbp'),par&&n>1);$('zbs').disabled=$('zbp').disabled=n===1;
 put('zbsay',n===1?(off?'豆電球をはずすと道が切れて、電流は流れません。もう一度おすと、もどせます。':'豆電球を2個、3個に増やして、つなぎ方をくらべよう。'):off?(par?'並列つなぎでは、1個をはずしても、<b>ほかの道はつながったまま</b>なので、残りの豆電球は同じ明るさで光ります。':'直列つなぎは道が1本なので、1個をはずすと<b>全部消えます</b>。'):par?`<b>並列つなぎ</b>：豆電球1個ずつに、別の道があります。だから、明るさは<b>1個のときと同じ</b>です。そのかわり、電池から出る電流が${n}倍になり、電池は早くなくなります。`:`<b>直列つなぎ</b>：1本の道に豆電球が${n}個あるので、電流が流れにくくなります。だから、どの豆電球も<b>暗く</b>なります。電池は長もちします。`)};
[1,2,3].forEach(v=>$('zbn'+v).onclick=()=>{M.n=v;M.out=[0,0,0]});$('zbs').onclick=()=>{M.par=false;M.out=[0,0,0]};$('zbp').onclick=()=>{M.par=true;M.out=[0,0,0]};
$('zb1').addEventListener('click',e=>{const p=svgPt($('zb1'),e),[q,d]=near(M.at,a=>Math.hypot(a[0]-p.x,a[1]-30-p.y));if(q&&d<50){const i=M.at.indexOf(q);M.out[i]^=1}});
animate($('zb1'),step);
parts.bulbs={get:()=>({num:M.n,par:M.par,out:[...M.out]}),start:d=>{if(d){M.n=d.num;M.par=d.par;M.out=d.out}M.key='';step(0)}};
}

/* ---- 2. 電池を増やす ---- */
{
const M={n:1,par:false,k:0,pt:0,key:''};
const step=dt=>{const{n,par}=M,V=par?1:n;M.pt+=V*70*dt;M.k=ease(M.k,V===1?1:V===2?1.6:2.2,dt,7);let o=card(n===1?'電池1個':`電池${n}個：${par?'並列':'直列'}つなぎ`);const Y=140;
 if(!par||n===1){const w=n*88,P=[[260-w/2,330],[70,330],[70,Y],[450,Y],[450,330],[260+w/2,330]];o+=wr(...P)+arrI(P,M.pt);for(let i=0;i<n;i++)o+=cellP(260+(i-(n-1)/2)*86,330)}
 else{const ys=n===2?[285,345]:[245,300,355],t=ys[0];const A=[[150,t],[70,t],[70,Y],[450,Y],[450,t],[370,t]];o+=wr(...A)+wr([150,t],[150,ys.at(-1)])+wr([370,t],[370,ys.at(-1)]);ys.forEach(y=>o+=wr([150,y],[370,y])+cellP(260,y));o+=arrI(A,M.pt)}
 o+=bulbP(260,Y,M.k)+dkT(260,403,par&&n>1?`${n}個で、仕事を分けあう`:n>1?'＋と−を順につないで、力を合わせる':'電池1個の力で、電流を流す',17);$('zk1').innerHTML=o;
 const k=[n,par].join();if(k===M.key)return;M.key=k;$('zk2').innerHTML=cmpG({t1:'豆電球の明るさ',t2:'豆電球に流れる',lit:V===1?1:V===2?1.6:2.2,word:V===1?'同じ明るさ':V===2?'明るい':'とても明るい',cur:V,life:par?n:1/n});
 [1,2,3].forEach(v=>press($('zkn'+v),v===n));press($('zks'),!par&&n>1);press($('zkp'),par&&n>1);$('zks').disabled=$('zkp').disabled=n===1;
 put('zksay',n===1?'電池を2個、3個に増やして、つなぎ方をくらべよう。':par?`<b>並列つなぎ</b>：電流を流そうとする力は、電池1個のときと<b>同じ</b>なので、明るさも同じです。${n}個で分けあうので、電池は<b>長もち</b>します。`:`<b>直列つなぎ</b>：電流を流そうとする力が<b>${n}倍</b>になり、電流も大きくなるので、豆電球は<b>明るく</b>なります。そのかわり、電池は早くなくなります。`)};
[1,2,3].forEach(v=>$('zkn'+v).onclick=()=>M.n=v);$('zks').onclick=()=>M.par=false;$('zkp').onclick=()=>M.par=true;
animate($('zk1'),step);
parts.cells={get:()=>({num:M.n,par:M.par}),start:d=>{if(d){M.n=d.num;M.par=d.par}M.key='';step(0)}};
}

/* ---- 3. 電圧とは（水の高さでたとえる） ---- */
{
const M={n:2,sn:2,on:true,f:1,ph:0,rot:0,pt:0,k:0,key:''},BY=356;
const step=dt=>{M.sn=ease(M.sn,M.n,dt,5);M.f=ease(M.f,M.on?1:0,dt,8);const n=M.sn,v=n*M.f;M.ph+=v*60*dt;M.rot+=v*70*dt;M.pt+=v*48*dt;M.k=ease(M.k,M.on?[0,.55,1,1.5,2][M.n]:0,dt,7);
 const top=BY-n*64,w=7+n*3.2,wy=(top+BY)/2+12,dash=`stroke-dasharray="16 22" stroke-dashoffset="${(-M.ph).toFixed(1)}"`;let o=card('水でたとえると');
 o+=`<rect x="34" y="${top-26}" width="66" height="${BY-top+50}" rx="8" fill="#dfe6ea" stroke="${INK}" stroke-width="3"/>`+dkT(67,top-36,'ポンプ',16)+`<path d="M67 ${BY}V${top+8}" stroke="#5bb7ea" stroke-width="18"/><path d="M67 ${BY-6}V${top+10}" stroke="#fff" stroke-width="4" ${dash} opacity=".9"/><path d="M67 ${top-12}l14 18h-28Z" fill="#cf2438"/>`;
 o+=`<path d="M100 ${top+w+5}H262M100 ${BY+22}H420V${BY-18}" fill="none" stroke="#7c8894" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M98 ${top+2}H${M.f>.05||M.on?'':''}254" stroke="#5bb7ea" stroke-width="${w}"/><path d="M100 ${BY+6}H414" stroke="#5bb7ea" stroke-width="24"/>`;
 if(M.f>.04)o+=`<g opacity="${M.f.toFixed(2)}"><path d="M98 ${top+2}H262Q282 ${top+2} 282 ${top+26}V${BY}" fill="none" stroke="#5bb7ea" stroke-width="${w}"/><path d="M98 ${top+2}H262Q282 ${top+2} 282 ${top+26}V${BY}" fill="none" stroke="#fff" stroke-width="3.5" ${dash}/></g>`;
 if(!M.on)o+=`<path d="M256 ${top-24}V${top+w+4}" stroke="#cf2438" stroke-width="8" stroke-linecap="round"/>`+dkT(292,top-12,'せき止めた',15,'start');
 let wh='';for(let i=0;i<8;i++)wh+=`<path d="M0 0V-34h9" fill="none" stroke="#8a5f2e" stroke-width="5" transform="rotate(${i*45+M.rot})"/>`;o+=`<g transform="translate(312 ${wy})"><circle r="27" fill="none" stroke="#b98a55" stroke-width="5"/>${wh}<circle r="7" fill="${INK}"/></g>`+dkT(352,wy+5,'水車',15,'start');
 o+=`<path d="M404 ${top}H470M424 ${BY-6}H470" stroke="${CV}" stroke-width="2" stroke-dasharray="4 5"/><path d="M448 ${BY-10}V${top+6}m-9 12l9 -12l9 12M439 ${BY-22}l9 12l9 -12" fill="none" stroke="${CV}" stroke-width="5"/><text x="466" y="${(top+BY)/2}" style="fill:${CV};font-size:18px;font-weight:900">高さ</text>`+dkT(250,414,'水の高さの差が大きいほど、いきおいよく流れる',16);$('zv1').innerHTML=o;
 const N=M.n,bw=N*76,P=[[262-bw/2,322],[60,322],[60,150],[460,150],[460,322],[258+bw/2,322]];let g=card('電気の回路では')+wr(...P)+(M.on?'':`<path d="M112 150H156" stroke="#f3f8fa" stroke-width="10"/><path d="M112 150L152 122" stroke="${WR}" stroke-width="5" stroke-linecap="round"/><circle cx="112" cy="150" r="5" fill="${INK}"/><circle cx="156" cy="150" r="5" fill="${INK}"/>`)+(M.f>.1?arrI(P,M.pt):'');for(let i=0;i<N;i++)g+=cellP(262+(i-(N-1)/2)*75,322,64);
 g+=bulbP(260,150,M.k)+brace(262-bw/2,258+bw/2,350,-1)+pill(260,374,`電圧 ${r2(N*1.5)}V`,CV,130)+dkT(260,414,`1.5Vの電池が${N}個 → ${r2(N*1.5)}V`,16);$('zv2').innerHTML=g;
 const k=[N,M.on].join();if(k===M.key)return;M.key=k;$('zvno').textContent=N+'個（'+r2(N*1.5)+'V）';setv('zvn',N);$('zvs').textContent=M.on?'スイッチを切る':'スイッチを入れる';press($('zvs'),M.on);
 put('zvsay',M.on?`<b>電圧</b>は、電流を<b>流そうとするはたらき</b>の大きさで、単位は<b>V（ボルト）</b>です。水の高さの差と同じで、電圧が大きいほど、電流が大きくなります。`:'スイッチを切ると、電流は流れません。でも、<b>電池の電圧はなくなりません</b>。せき止めた水にも、高さの差があるのと同じです。')};
inp('zvn',v=>M.n=v);$('zvs').onclick=()=>M.on=!M.on;
animate($('zv1'),step);
parts.volt={get:()=>({num:M.n,on:M.on}),start:d=>{if(d){M.n=d.num;M.on=d.on}M.sn=M.n;M.f=M.on?1:0;M.key='';setv('zvn',M.n,1);step(0)}};
}

/* ---- 4. オームの法則（V・R・I を自由に変える） ---- */
{
const Q={V:['電圧','V',CV,24,1],R:['抵抗','Ω','#8a5f2e',12,1],I:['電流','A',CI,8,.5]},NM='VRI',M={V:12,R:4,I:3,ask:'I',hide:false,old:null,msg:'',pt:0,key:'',d:{V:12,R:4,I:3}};
const BX=112,BW=390,by={V:292,R:342,I:392},inn=()=>[...NM].filter(k=>k!==M.ask);
// 目もりのいちばん右の値。求める値は、残り2つをどう変えてもはみ出さない大きさにする
const MX={V:96,R:48,I:24},top=k=>k===M.ask?MX[k]:Q[k][3],lim=k=>[Q[k][4],Q[k][3]];
const solve=()=>{if(M.ask==='I')M.I=M.V/M.R;if(M.ask==='V')M.V=M.R*M.I;if(M.ask==='R')M.R=M.V/M.I};
const setQ=(k,v,keep)=>{if(k===M.ask)return;const[a,b]=lim(k),s=Q[k][4];M[k]=clamp(Math.round(v/s)*s,a,b);solve();if(!keep){M.old=null;M.msg=''}};
const sync=()=>{for(const k of NM)setv('ze'+k,M[k],1)};
$('ze1').innerHTML='<g></g>'+[...NM].map(k=>`<rect id="zeh${k}" x="${BX-20}" y="${by[k]-22}" width="${BW+60}" height="44" fill="transparent" class="grab"/>`).join('');
for(const k of NM){inp('ze'+k,v=>{setQ(k,v)});
 const f=p=>{setQ(k,(p.x-BX)/BW*Q[k][3]);sync()};dragOn('ze1','zeh'+k,f,f);
 $('zeq'+k).onclick=()=>{M.ask=k;M.old=null;M.msg='';for(const j of inn()){const s=Q[j][4];M[j]=Math.max(s,Math.round(M[j]/s)*s)}for(const j of inn())setQ(j,M[j]);sync()}}
const dbl=(n,m)=>()=>{const k=inn()[n],a=M.ask,o={V:M.V,R:M.R,I:M.I};setQ(k,M[k]*m,1);M.old=o;const t=M[a]/o[a],w=v=>Math.abs(v-2)<.01?'2倍':Math.abs(v-.5)<.01?'半分':r2(v)+'倍';M.msg=`<b>${Q[k][0]}を${w(m)}</b>にすると、${Q[a][0]}は<b>${w(t)}</b>になりました（${ab(o[a])}${Q[a][1]} → ${ab(M[a])}${Q[a][1]}）。`;sync()};
for(const n of[0,1]){$('zeu'+n).onclick=dbl(n,2);$('zed'+n).onclick=dbl(n,.5)}
$('zesee').onclick=()=>{M.hide=!M.hide;M.old=null;M.msg=''};
$('zenew').onclick=()=>{const o=[M.V,M.R].join();let R,I;do{R=1+Math.floor(Math.random()*12);I=1+Math.floor(Math.random()*8)}while(R*I>24||[R*I,R].join()===o);M.R=R;M.I=I;M.V=R*I;M.hide=true;M.old=null;M.msg='';sync()};
const step=dt=>{for(const k of NM)M.d[k]=ease(M.d[k],M[k],dt,9);const V=Math.min(24,M.d.V),R=Math.min(12,M.d.R),I=Math.min(10,M.d.I);M.pt+=(12+I*26)*dt;const hid=k=>M.hide&&k===M.ask,val=k=>hid(k)?'？':r2(M[k])+'';
 const P=[[264,212],[70,212],[70,96],[550,96],[550,212],[356,212]],gp=62-(R-1)/11*52;
 let o=`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`+wr(...P)+arrI(P,M.pt,80,'#ff8a1f',.75+I*.06);
 o+=`<rect x="215" y="52" width="190" height="88" rx="10" fill="#ffe9d2" stroke="${INK}" stroke-width="3"/><rect x="213.5" y="${96-gp/2}" width="193" height="${gp}" fill="#fff"/><path d="M215 ${96-gp/2}H405M215 ${96+gp/2}H405" stroke="#b98a55" stroke-width="4"/>`+arrI([[222,96],[402,96]],M.pt,60,'#ff8a1f',clamp(gp/26,.45,1.3));
 o+=dkT(310,38,M.R<=2.5?'通り道が広い（流れやすい）':M.R>=8?'通り道がせまい（流れにくい）':'抵抗：電流の通り道',15)+cellP(310,212,92);
 // 電池が電流を押し出す強さ
 const L=14+V/24*70;o+=`<path d="M246 238H${246-L}" stroke="${CV}" stroke-width="${5+V/24*9}"/><path d="M${246-L-18} 238l20 ${-(9+V/3)}v${18+V/1.5}Z" fill="${CV}"/>`+dkT(330,254,'電圧：電流を押し出すはたらき',15,'start')+pill(118,150,`電流 ${val('I')}A`,CI,120)+pill(480,138,`抵抗 ${val('R')}Ω`,'#8a5f2e',116)+pill(430,212,`電圧 ${val('V')}V`,CV,116);
 for(const k of NM){const[n,u,c]=Q[k],mx=top(k),y=by[k],w=M.d[k]/mx*BW,h=hid(k),on=k!==M.ask;o+=dkT(BX-14,y+6,n,17,'end','font-weight:900')+`<rect x="${BX}" y="${y-15}" width="${BW}" height="30" rx="8" fill="#e3ebef"/>`+(h?dkT(BX+BW/2,y+7,'？',20):`<rect x="${BX}" y="${y-15}" width="${Math.max(6,w).toFixed(1)}" height="30" rx="8" fill="${c}" opacity="${on?1:.75}"/>`);
  if(M.old)o+=`<path d="M${BX+M.old[k]/mx*BW} ${y-21}v42" stroke="${INK}" stroke-width="3" stroke-dasharray="5 4"/>`;
  o+=`<text x="606" y="${y+7}" text-anchor="end" style="fill:${c};font-size:21px;font-weight:900">${val(k)}${u}</text>`}
 o+=(M.old?dkT(310,436,'点線は、変える前の値',14):'');$('ze1').firstChild.innerHTML=o;
 const k=[M.V,M.R,M.I,M.ask,M.hide,M.msg].join();if(k===M.key)return;M.key=k;const a=M.ask,[p,q]=inn();
 for(const j of NM){press($('zeq'+j),j===a);$('ze'+j).disabled=j===a;$('ze'+j+'w').hidden=j===a;$(`ze${j}o`).textContent=r2(M[j])+' '+Q[j][1];$('zeh'+j).style.display=j===a?'none':''}
 [p,q].forEach((j,n)=>{const[lo,hi]=lim(j),s=Q[j][4],ok=v=>v<=hi+1e-9&&v>=lo-1e-9&&Math.abs(v/s-Math.round(v/s))<1e-6;$('zeu'+n).textContent=Q[j][0]+'を2倍';$('zed'+n).textContent=Q[j][0]+'を半分';$('zeu'+n).disabled=!ok(M[j]*2);$('zed'+n).disabled=!ok(M[j]/2)});
 $('zesee').textContent=M.hide?'答えを見る':Q[a][0]+'をかくす';
 const ans=M.hide?'？':ab(M[a])+Q[a][1],T=j=>`<span style="color:${Q[j][2]}">`,b=(j,v)=>`${T(j)}<b>${v}</b></span>`;
 const fr=(u,d)=>`<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.15"><span style="display:block;border-bottom:2.5px solid;padding:0 5px">${u}</span><span style="display:block">${d}</span></span>`,sy=j=>`<b><i style="color:${Q[j][2]};font-family:Georgia,serif">${j}</i></b>`;
 put('zeeq',`<span style="font-size:1.25em">${{I:`${sy('I')} ＝ ${fr(sy('V'),sy('R'))}`,V:`${sy('V')} ＝ ${sy('R')}${sy('I')}`,R:`${sy('R')} ＝ ${fr(sy('V'),sy('I'))}`}[a]}</span><br>`+{I:`${b('I','電流')} ＝ ${b('V','電圧')} ÷ ${b('R','抵抗')}<br>${b('I',ans)} ＝ ${b('V',r2(M.V)+'V')} ÷ ${b('R',r2(M.R)+'Ω')}`,V:`${b('V','電圧')} ＝ ${b('R','抵抗')} × ${b('I','電流')}<br>${b('V',ans)} ＝ ${b('R',r2(M.R)+'Ω')} × ${b('I',r2(M.I)+'A')}`,R:`${b('R','抵抗')} ＝ ${b('V','電圧')} ÷ ${b('I','電流')}<br>${b('R',ans)} ＝ ${b('V',r2(M.V)+'V')} ÷ ${b('I',r2(M.I)+'A')}`}[a]);
 put('zesay',M.msg||(M.hide?`${Q[a][0]}は何${Q[a][1]}かな？　計算してから「答えを見る」をおそう。`:{I:'電圧を大きくすると、押し出すはたらきが強くなって、電流は<b>大きく</b>なります。抵抗を大きくすると、通りにくくなって、電流は<b>小さく</b>なります。',V:'同じ電流を流すとき、抵抗が大きいほど、大きな電圧が必要です。',R:'同じ電圧をかけたとき、電流が小さいほど、抵抗は大きいといえます。'}[a]+'これが<b>オームの法則</b>です。'))};
animate($('ze1'),step);
parts.easyohm={get:()=>({V:M.V,R:M.R,I:M.I,ask:M.ask,hide:M.hide}),start:d=>{if(d)Object.assign(M,{V:d.V,R:d.R,I:d.I??d.V/d.R,ask:d.ask,hide:!!d.hide});M.old=null;M.msg='';M.d={V:M.V,R:M.R,I:M.I};M.key='';sync();step(0)}};
}

/* ---- 5. 直列と並列（2つを並べてくらべる） ---- */
{
const num=v=>String(r2(v)),M={vw:'I',V:6,r1:10,r2:20,out:false,hide:false,see:{},ph:[0,0,0,0],k:[0,0,0,0],key:'',hit:[[],[]]};
const calc=par=>{const{V,r1,r2,out}=M;if(par){const a=V/r1,c=out?0:V/r2;return{i1:a,i2:c,it:a+c,v1:V,v2:out?0:V}}const a=out?0:V/(r1+r2);return{i1:a,i2:a,it:a,v1:a*r1,v2:a*r2}};
for(const s of['za1','za2'])$(s).innerHTML='<g></g><rect width="520" height="430" fill="transparent" class="zatap"/>';
const band=(P,w,c)=>`<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w.toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`;
const step=dt=>{const S=calc(false),Pl=calc(true),{V,r1,r2,out}=M,cur=M.vw==='I',tot=V/r1+V/r2,C=[S,Pl];
 [S.it,Pl.it,Pl.i1,Pl.i2].forEach((v,i)=>M.ph[i]+=v*110*dt);[S.i1*S.v1,S.i2*S.v2,Pl.i1*Pl.v1,Pl.i2*Pl.v2].forEach((v,i)=>M.k[i]=ease(M.k[i],v/5,dt,8));
 const W=i=>Math.max(3,i/tot*28),vc=v=>cMix('#c3d2de',CV,v/V),wi=(P,i,v)=>cur?band(P,W(i),i>1e-9?'#ffb469':'#c3d2de'):band(P,8,vc(v)),fl=(P,n,i)=>i>1e-9?arrI(P,M.ph[n],86,cur?'#d1480a':'#ff8a1f',cur?.9:.7):'';
 const show=(f,id,x,y,s,c,w=78)=>{M.hit[f].push([id,x,y]);return pill(x,y,M.hide&&!M.see[id]?'？':s,c,w)},A=v=>num(v)+'A',U=v=>num(v)+'V';M.hit=[[],[]];
 // 下の棒：長さで大きさをくらべる
 const rows=(f,L)=>{let g=`<path d="M18 292H502" stroke="#d3e0e6" stroke-width="2"/>`;const c=cur?'#ff8a1f':'#5b8fdc',mx=cur?tot:V;L.forEach(([n,ps],j)=>{const y=314+j*38;g+=dkT(96,y+6,n,15,'end');let x=108;ps.forEach(([v,id,t],m)=>{const w=v/mx*318,h=M.hide&&!M.see[id];if(!h)g+=`<rect x="${x.toFixed(1)}" y="${y-14}" width="${Math.max(3,w-(ps.length>1?2:0)).toFixed(1)}" height="28" rx="6" fill="${m%2?cur?'#ffc48a':'#a9c6f0':c}"/>`;const s=h?'？':(ps.length>1?t+' ':'')+(cur?A(v):U(v));const fit=ps.length>1;g+=fit?dkT(x+w/2,y+6,w>74||h?s:cur?A(v):U(v),14):dkT(x+(h?0:w)+8,y+6,s,16,'start','font-weight:900');M.hit[f].push([id,x+w/2,y]);x+=w})});return g};
 const lab=(x,y,n,r,o)=>dkT(x,y,o?'はずした':`電球${n} ${r}Ω`,14);
 // 直列
 {const c=S,P=[[238,252],[56,252],[56,118],[464,118],[464,252],[282,252]];let o=card('直列回路')+`<text x="112" y="29" style="fill:${cur?CI:CV};font-size:17px;font-weight:900">${cur?'電流は、どこも同じ':'電圧は、分かれる'}</text>`;
  if(cur)o+=out?band(P.slice(0,3).concat([[312,118]]),3,'#c3d2de')+band([[378,118],...P.slice(3)],3,'#c3d2de'):band(P,W(c.it),'#ffb469')+fl(P,0,c.it);
  else o+=wi([...P.slice(0,3),[170,118]],0,V)+wi([[170,118],[out?312:345,118]],0,V-c.v1)+wi([[out?378:345,118],...P.slice(3)],0,0)+(out?'':fl(P,0,c.it));
  o+=bulbG(170,118,M.k[0],'1')+(out?'':bulbG(345,118,M.k[1],'2'))+batt(260,252)+lab(170,166,1,r1)+lab(345,out?124:166,2,r2,out);
  o+=cur?show(0,'sa',56,190,A(c.it),CI)+show(0,'sb',258,118,A(c.it),CI,70)+show(0,'sc',464,190,A(c.it),CI):brace(134,206,84)+show(0,'sv1',170,62,U(c.v1),CV)+(out?'':brace(309,381,84)+show(0,'sv2',345,62,U(c.v2),CV));o+=pill(356,252,'電源 '+V+'V',cur?'#7d8b94':CV,112);
  o+=rows(0,cur?[['電球1の前',[[c.it,'sa']]],['電球の間',[[c.it,'sb']]],['電球2の後',[[c.it,'sc']]]]:[['電源',[[V,'src']]],['電球',out?[[0,'sv1','']]:[[c.v1,'sv1','電球1'],[c.v2,'sv2','電球2']]]]);if(!cur)M.hit[0]=M.hit[0].filter(h=>h[0]!=='src');
  $('za1').firstChild.innerHTML=o}
 // 並列
 {const c=Pl,L=[[238,248],[56,248],[56,124],[100,124]],R=[[420,124],[464,124],[464,248],[282,248]],B1=[[100,124],[100,76],[420,76],[420,124]],B2=[[100,124],[100,172],[420,172],[420,124]];let o=card('並列回路')+`<text x="112" y="29" style="fill:${cur?CI:CV};font-size:17px;font-weight:900">${cur?'電流は、分かれる':'電圧は、どこも同じ'}</text>`;
  if(cur){o+=band(L,W(c.it),'#ffb469')+band(R,W(c.it),'#ffb469')+(out?band([[100,124],[100,172],[228,172]],3,'#c3d2de')+band([[294,172],[420,172],[420,124]],3,'#c3d2de'):band(B2,W(c.i2),'#ffb469'))+band(B1,W(c.i1),'#ffb469')}
  else o+=wi(L,0,V)+wi([[100,124],[100,76],[260,76]],0,V)+wi([[100,124],[100,172],[out?228:260,172]],0,V)+wi(R,0,0)+wi([[260,76],[420,76],[420,124]],0,0)+wi([[out?294:260,172],[420,172],[420,124]],0,0);
  o+=fl(L,1,c.it)+fl(R,1,c.it)+fl(B1,2,c.i1)+(out?'':fl(B2,3,c.i2))+bulbG(260,76,M.k[2],'1')+(out?'':bulbG(260,172,M.k[3],'2'))+batt(260,248);
  o+=cur?lab(345,52,1,r1)+lab(out?260:345,out?178:150,2,r2,out)+show(1,'pa',56,190,A(c.it),CI)+show(1,'pb',166,76,A(c.i1),CI)+(out?'':show(1,'pc',166,172,A(c.i2),CI))+show(1,'pd',464,190,A(c.it),CI):lab(345,58,1,r1)+lab(out?260:345,out?178:154,2,r2,out)+show(1,'pv1',345,100,U(V),CV)+(out?'':show(1,'pv2',345,198,U(V),CV));o+=pill(356,248,'電源 '+V+'V',cur?'#7d8b94':CV,104);
  o+=rows(1,cur?[['分かれる前',[[c.it,'pa']]],['分かれた後',out?[[c.i1,'pb','電球1']]:[[c.i1,'pb','電球1'],[c.i2,'pc','電球2']]],['合流した後',[[c.it,'pd']]]]:[['電源',[[V,'src']]],['電球1',[[V,'pv1']]],['電球2',[[out?0:V,'pv2']]]]);if(!cur)M.hit[1]=M.hit[1].filter(h=>h[0]!=='src');
  $('za2').firstChild.innerHTML=o}
 const k=[M.vw,V,r1,r2,out,M.hide,Object.keys(M.see)].join();if(k===M.key)return;M.key=k;
 press($('zavI'),cur);press($('zavV'),!cur);press($('zaout'),out);$('zaout').textContent=out?'電球2をつける':'電球2をはずす';press($('zahide'),M.hide);$('zahide').textContent=M.hide?'数値を全部見る':'数値をかくす（問題にする）';$('zavo').textContent=V+' V';$('zr1o').textContent=r1+' Ω';$('zr2o').textContent=r2+' Ω';
 all('.zatap').forEach(e=>e.style.cursor=M.hide?'pointer':'');
 put('zasay',M.hide?'図の「？」をおすと、1つずつ答えが見えます。':out?'<b>直列</b>：1本道が切れるので、電球1も<b>消えます</b>。　<b>並列</b>：電球1の道はつながったままなので、<b>同じ明るさ</b>で光り続けます。':cur?`<b>直列</b>：1本道なので、どこも同じ<b>${ab(S.it)}A</b>。電球を通っても減りません。<br><b>並列</b>：分かれた電流をたすと、もとにもどります。<b>${ab(Pl.i1)}A ＋ ${ab(Pl.i2)}A ＝ ${ab(Pl.it)}A</b>`:`<b>直列</b>：2つの電球で電源の電圧を分け合います。<b>${ab(S.v1)}V ＋ ${ab(S.v2)}V ＝ ${V}V</b><br><b>並列</b>：どちらの電球にも、電源と同じ<b>${V}V</b>がかかります。`)};
const vw=k=>()=>{M.vw=k;M.see={}};$('zavI').onclick=vw('I');$('zavV').onclick=vw('V');$('zaout').onclick=()=>{M.out=!M.out};$('zahide').onclick=()=>{M.hide=!M.hide;M.see={}};
inp('zav',v=>M.V=v);inp('zr1',v=>M.r1=v);inp('zr2',v=>M.r2=v);
['za1','za2'].forEach((s,f)=>$(s).addEventListener('click',e=>{if(!M.hide)return;const p=svgPt($(s),e),[q,d]=near(M.hit[f],h=>Math.hypot(h[1]-p.x,h[2]-p.y));if(q&&d<60)M.see[q[0]]=1}));
animate($('za1'),step);
parts.series={get:()=>({vw:M.vw,V:M.V,ra:M.r1,rb:M.r2,out:M.out,hide:M.hide}),start:d=>{if(d){M.vw=d.vw||'I';M.V=d.V;M.r1=d.ra;M.r2=d.rb;M.out=d.out;M.hide=d.hide}M.see={};M.key='';setv('zav',M.V,1);setv('zr1',M.r1,1);setv('zr2',M.r2,1);step(0)}};
}

/* ---- 6. 電流計と電圧計 ---- */
{
const K={A:{n:'電流計',R:[[5,'5A','A',.1,50],[.5,'500mA','mA',.01,50],[.05,'50mA','mA',.001,50]],top:5,c:CI},V:{n:'電圧計',R:[[300,'300V','V',10,30],[15,'15V','V',.5,30],[3,'3V','V',.1,30]],top:300,c:CV}};
const M={k:'A',r:0,s:40,bad:false,ask:false,ang:0,w:0,ph:0,key:''},real=()=>{const x=K[M.k].top*(M.s/100)**3;const[a,b]=M.k==='A'?[[.05,.001],[.5,.01]]:[[3,.1],[15,.5]],q=x<=a[0]?a[1]:x<=b[0]?b[1]:M.k==='A'?.1:10;return Math.round(x/q)*q};
const unit=(x,r)=>r[2]==='mA'?r2(x*1000)+'mA':r2(x)+r[2];
$('zm1').innerHTML='<g id="zmg"></g><rect y="300" width="520" height="130" fill="transparent" style="cursor:pointer"/>';
const CX=260,CY=268,at=(f,R)=>{const a=(-50+100*f)*RAD;return[CX+R*Math.sin(a),CY-R*Math.cos(a)]};
const step=dt=>{const m=K[M.k],r=m.R[M.r],x=real(),to=clamp(x/r[0],0,1.07),over=x>r[0]*1.0001;if(calm||!dt){M.ang=to;M.w=0}else{M.w+=((to-M.ang)*90-M.w*11)*dt;M.ang=clamp(M.ang+M.w*dt,-.02,1.09)}
 let o=`<rect width="520" height="430" rx="18" fill="#e9eff2"/><rect x="26" y="20" width="468" height="272" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/>`,d=r[4];
 const arc=(R,a=0,b=1)=>{const p=at(a,R),q=at(b,R);return`M${p.join(' ')}A${R} ${R} 0 0 1 ${q.join(' ')}`};o+=`<path d="${arc(190)}" fill="none" stroke="${INK}" stroke-width="3"/>`;
 for(let i=0;i<=d;i++){const big=M.k==='A'?i%10===0:i%10===0,mid=i%5===0,p=at(i/d,190),q=at(i/d,big?172:mid?177:181);o+=`<path d="M${p.join(' ')}L${q.join(' ')}" stroke="${INK}" stroke-width="${big?3.5:mid?2.5:1.5}"/>`}
 const rows=M.k==='A'?[[[0,10,20,30,40,50],206,M.r>0],[[0,1,2,3,4,5],154,M.r===0]]:[[[0,5,10,15],206,M.r===1],[[0,1,2,3],154,M.r!==1]];
 for(const[a,R,on]of rows)a.forEach((v,i)=>{const p=at(i/(a.length-1),R);o+=dkT(p[0],p[1]+6,v,on?20:15,'middle',on?`font-weight:900;fill:${m.c}!important`:'opacity:.45')});
 const tip=at(M.ang,184);o+=`<path d="M${CX} ${CY}L${tip.join(' ')}" stroke="#cf2438" stroke-width="3.5" stroke-linecap="round"/><circle cx="${CX}" cy="${CY}" r="11" fill="${INK}"/>`+dkT(CX,232,M.k,40,'middle',`font-weight:900;fill:${m.c}!important`)+dkT(40,46,m.n,17,'start');if(over)o+=`<rect x="170" y="112" width="180" height="40" rx="20" fill="#cf2438"/><text x="260" y="139" text-anchor="middle" style="fill:#fff;font-size:19px;font-weight:900">針がふりきれる！</text>`;
 o+=dkT(260,320,'−端子（おして選ぶ）',15)+`<circle cx="72" cy="362" r="19" fill="#cf2438" stroke="${INK}" stroke-width="3.5"/>`+dkT(72,406,'＋端子',16);
 m.R.forEach((q,i)=>{const X=190+i*118,on=i===M.r;o+=(on?`<circle cx="${X}" cy="362" r="28" fill="none" stroke="${m.c}" stroke-width="5"/>`:'')+`<circle cx="${X}" cy="362" r="19" fill="${INK}" stroke="#fff" stroke-width="3"/>`+dkT(X,408,q[1],19,'middle',on?`font-weight:900;fill:${m.c}!important`:'')});$('zmg').innerHTML=o;
 // つなぎ方
 const A=M.k==='A',bad=M.bad;M.ph+=dt*(A?(bad?420:62):bad?0:62);const c='#ff8a1f';let g=card(`${m.n}のつなぎ方`);const base=[[242,330],[70,330],[70,120],[450,120],[450,330],[278,330]];
 if(A&&!bad)g+=wr(...base)+flowI(base,M.ph)+resi(300,120,'抵抗',undefined,90)+metG(150,120,'A')+batt(260,330)+dkT(150,86,'はかりたい道の途中へ',16)+dkT(260,208,'直列につなぐ',26,'middle',`font-weight:900;fill:${CI}!important`);
 else if(A){const P=[[242,330],[70,330],[70,120],[170,120],[170,200],[430,200],[430,120],[450,120],[450,330],[278,330]];g+=wr(...base)+wr([170,120],[170,200],[430,200],[430,120])+flowI(P,M.ph,64,'#cf2438')+resi(300,120,'抵抗',undefined,90)+metG(300,200,'A')+batt(260,330)+dkT(260,258,'並列につなぐと…',18)+dkT(260,288,'大きな電流が流れて、こわれる！',21,'middle','font-weight:900;fill:#cf2438!important')}
 else if(!bad)g+=wr(...base)+wr([200,120],[200,210],[400,210],[400,120])+flowI(base,M.ph)+resi(300,120,'抵抗',undefined,90)+metG(300,210,'V')+batt(260,330)+dkT(300,86,'はかりたい部分の両はしへ',16)+dkT(260,272,'並列につなぐ',26,'middle',`font-weight:900;fill:${CV}!important`);
 else g+=wr(...base)+resi(300,120,'抵抗',undefined,90)+metG(150,120,'V')+batt(260,330)+dkT(260,206,'直列につなぐと…',18)+dkT(260,238,'電流がほとんど流れない',21,'middle','font-weight:900;fill:#cf2438!important');
 g+=dkT(260,396,A?'＋端子は電源の＋側、−端子は電源の−側へ':'＋端子は電源の＋側、−端子は電源の−側へ',16);$('zm2').innerHTML=g;
 const k=[M.k,M.r,M.s,bad,M.ask].join();if(k===M.key)return;M.key=k;press($('zma'),A);press($('zmv'),!A);m.R.forEach((q,i)=>{const b=$('zmr'+i);b.textContent=q[1];press(b,i===M.r)});press($('zmok'),!bad);press($('zmng'),bad);$('zmso').textContent=M.ask?'？':unit(x,M.k==='A'?(x<.5001?m.R[1]:m.R[0]):m.R[1]);$('zmask').textContent=M.ask?'答えを見る':'読み取り問題を出す';
 const one=unit(r[3],r),ans=unit(x,r),fit=m.R.findLastIndex(q=>x<=q[0]*1.0001);
 put('zmsay',over?`${r[1]}の端子には大きすぎて、針が<b>ふりきれて</b>います。もっと大きい端子につなぎかえよう。大きさが予想できないときは、<b>いちばん大きい${m.R[0][1]}の端子</b>から始めます。`:M.ask?`${r[1]}の端子につないでいます。針はいくらを指している？　<b>いちばん右の目盛りが${r[1]}</b>です。`:`${r[1]}の端子では、いちばん右が${r[1]}、<b>目盛り1つが${one}</b>です。読みは<b>${ans}</b>${r[2]==='mA'?`（${r2(x*1000)/1000}A）`:''}です。${fit>M.r&&x>0?`針のふれが小さいので、${m.R[fit][1]}の端子のほうが読み取りやすくなります。`:''}`)};
$('zma').onclick=()=>{M.k='A';M.r=0;M.ask=false};$('zmv').onclick=()=>{M.k='V';M.r=0;M.ask=false};for(const i of[0,1,2])$('zmr'+i).onclick=()=>{M.r=i};$('zmok').onclick=()=>{M.bad=false};$('zmng').onclick=()=>{M.bad=true};
inp('zms',v=>{M.s=v;M.ask=false});$('zmask').onclick=()=>{if(M.ask){M.ask=false;return}M.r=Math.floor(Math.random()*3);const r=K[M.k].R[M.r];M.s=Math.round(1000*Math.cbrt(r[0]*(.3+Math.random()*.65)/K[M.k].top))/10;setv('zms',M.s,1);M.ask=true};
$('zm1').addEventListener('click',e=>{const p=svgPt($('zm1'),e),i=Math.round((p.x-190)/118);if(p.y>325&&i>=0&&i<3&&Math.abs(p.x-190-i*118)<54)M.r=i});
animate($('zm1'),step);
parts.meters={get:()=>({k:M.k,r:M.r,s:M.s,bad:M.bad,ask:M.ask}),start:d=>{if(d){M.k=d.k;M.r=d.r;M.s=d.s;M.bad=d.bad;M.ask=d.ask}M.key='';setv('zms',M.s,1);step(0)}};
}

/* ---- 7. オームの法則 ---- */
{
const COL=['#7a48c9','#12806f','#b3005e'],M={V:6,R:20,keep:[],ph:0,key:''},g_=glide(),gx=v=>70+v/10*420,gy=i=>356-i*280;
$('zo2').innerHTML='<g id="zog"></g><rect width="520" height="430" fill="transparent"/>';
const step=dt=>{const gk=g_.step({V:M.V,R:M.R},dt),I=M.V/M.R,vV=g_.V.V,vR=g_.V.R,vI=vV/vR;M.ph+=vI*170*dt;const P=[[242,340],[70,340],[70,130],[450,130],[450,340],[278,340]],th=14+150/M.R;
 $('zo1').innerHTML=card('電圧を変えて、電流をはかる')+wr(...P)+wr([206,130],[206,214],[394,214],[394,130])+flowI(P,M.ph)+resi(300,130,M.R+'Ω','#ffe9d2',100)+metG(130,130,'A')+pill(130,92,r2(I)+'A',CI,86)+metG(300,214,'V')+pill(300,252,M.V+'V',CV,86)+batt(260,340)+dkT(260,392,`電源 ${M.V}V`,18)+dkT(300,92,'電熱線',16);
 const k=[gk,M.V,M.R,M.keep].join();if(k===M.key)return;M.key=k;
 let g=card('電圧と電流のグラフ','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let v=0;v<=10;v++)g+=`<path d="M${gx(v)} 356V76" stroke="#e3ebef" stroke-width="1.5"/>`+(v%2?'':dkT(gx(v),378,v,15));for(let i=0;i<=10;i++)g+=`<path d="M70 ${gy(i/10)}H490" stroke="#e3ebef" stroke-width="1.5"/>`+(i%2?'':dkT(60,gy(i/10)+5,(i/10).toFixed(1),15,'end'));
 g+=`<path d="M70 70V356H494" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(490,408,'電圧（V）',16,'end')+dkT(70,58,'電流（A）',16);
 const line=(R,c,w,lb)=>{g+=`<path d="M70 356L${gx(10)} ${gy(10/R)}" stroke="${c}" stroke-width="${w}"/>`+`<text x="${gx(lb)}" y="${gy(lb/R)-12}" text-anchor="middle" style="fill:${c};font-size:17px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px">${Math.round(R)}Ω</text>`};
 M.keep.forEach((R,i)=>line(R,COL[i],4,7.4+i*.7));line(vR,CI,6,9.4);g+=`<path d="M${gx(vV)} 356V${gy(vI)}H70" fill="none" stroke="${CV}" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="${gx(vV)}" cy="${gy(vI)}" r="10" fill="#ffd21f" stroke="${INK}" stroke-width="3.5"/>`;$('zog').innerHTML=g;
 $('zovo').textContent=M.V+' V';$('zoro').textContent=M.R+' Ω';setv('zov',M.V);setv('zor',M.R);[10,20,40].forEach((v,i)=>press($('zob'+i),v===M.R));$('zokeep').disabled=M.keep.includes(M.R)||M.keep.length>2;$('zoclr').disabled=!M.keep.length;
 cells('zocell',[['電圧',M.V+'V'],['電流',ab(I)+'A'],['電流（mA）',(Math.abs(I*1000-Math.round(I*1000))>1e-6?'約':'')+Math.round(I*1000)+'mA'],['抵抗',M.R+'Ω']]);
 put('zosay',M.V?`電流 ＝ 電圧 ÷ 抵抗 ＝ <b>${M.V} ÷ ${M.R} ＝ ${ab(I)}A</b>。電圧を2倍、3倍にすると、電流も2倍、3倍になります（<b>オームの法則</b>）。${M.keep.length?'抵抗が<b>大きい</b>ほど、グラフの傾きは<b>小さく</b>なります。':''}`:'電圧が0Vのとき、電流は流れません。グラフは<b>原点を通る直線</b>（比例）です。')};
inp('zov',v=>M.V=v,g_.live('V'));inp('zor',v=>M.R=v,g_.live('R'));[10,20,40].forEach((v,i)=>$('zob'+i).onclick=()=>M.R=v);$('zokeep').onclick=()=>M.keep.push(M.R);$('zoclr').onclick=()=>M.keep=[];
{let on=false;const v=$('zo2'),mv=e=>{const q=clamp((svgPt(v,e).x-70)/42,0,10);g_.hold('V',q);M.V=Math.round(q*2)/2};v.style.touchAction='pan-y';v.style.cursor='ew-resize';v.addEventListener('pointerdown',e=>{on=true;v.setPointerCapture(e.pointerId);mv(e)});v.addEventListener('pointermove',e=>{if(on)mv(e)});const up=()=>{on=false;g_.free('V')};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)}
animate($('zo1'),step);
parts.ohm={get:()=>({V:M.V,R:M.R,keep:[...M.keep]}),start:d=>{if(d){M.V=d.V;M.R=d.R;M.keep=d.keep}g_.clear();M.key='';setv('zov',M.V,1);setv('zor',M.R,1);step(0)}};
}

/* ---- 8. 合成抵抗と計算の順番 ---- */
{
const gcd=(a,b)=>b?gcd(b,a%b):a,M={ty:'ser',V:6,R:[10,20,20],n:0,ph:[0,0,0],key:''};
const solve=()=>{const[a,b,c]=M.R,V=M.V;if(M.ty==='ser'){const R=a+b,I=V/R;return{R,I:[I,I],U:[a*I,b*I],T:I}}if(M.ty==='par'){const R=a*b/(a+b);return{R,I:[V/a,V/b],U:[V,V],T:V/R}}const r=b*c/(b+c),R=a+r,I=V/R;return{R,r,I:[I,r*I/b,r*I/c],U:[a*I,r*I,r*I],T:I}};
const frac=(a,b)=>{const n=a+b,d=a*b,g=gcd(n,d);return[n/g,d/g]};
// 計算の手順　[見出し, 式の行…, 図で光らせる部分]
const steps=()=>{const[a,b,c]=M.R,V=M.V,s=solve(),pr=(x,y,nm,n1,n2)=>{const[p,q]=frac(x,y);return[`1/${nm} ＝ 1/${x} ＋ 1/${y} ＝ ${p}/${q}`,p===1?`${nm} ＝ ${q}Ω`:`${nm} ＝ ${q}/${p}Ω（${ab(q/p)}Ω）`]};
 if(M.ty==='ser')return[['合成抵抗を求める',[`R ＝ ${a} ＋ ${b} ＝ ${s.R}Ω`],'R'],['全体の電流を求める',[`I ＝ ${V} ÷ ${s.R} ＝ ${ab(s.T)}A`,'直列なので、どこも同じ電流'],'I'],['それぞれの電圧を求める',[`V1 ＝ ${a} × I ＝ ${ab(s.U[0])}V`,`V2 ＝ ${b} × I ＝ ${ab(s.U[1])}V`],'U']];
 if(M.ty==='par')return[['それぞれの電圧を考える',[`並列なので、どちらも電源と同じ ${V}V`],'U'],['それぞれの電流を求める',[`I1 ＝ ${V} ÷ ${a} ＝ ${ab(s.I[0])}A`,`I2 ＝ ${V} ÷ ${b} ＝ ${ab(s.I[1])}A`],'I'],['全体の電流と合成抵抗',[`I ＝ I1 ＋ I2 ＝ ${ab(s.T)}A`,...pr(a,b,'R')],'T']];
 return[['並列の部分をまとめる',pr(b,c,'R23'),'r'],['回路全体の合成抵抗',[`R ＝ ${a} ＋ ${r2(s.r)} ＝ ${ab(s.R)}Ω`],'R'],['全体の電流を求める',[`I ＝ ${V} ÷ ${r2(s.R)} ＝ ${ab(s.T)}A`],'I'],['それぞれの電圧を求める',[`V1 ＝ ${a} × I ＝ ${ab(s.U[0])}V`,`V2 ＝ V3 ＝ ${V} − ${r2(s.U[0])} ＝ ${ab(s.U[1])}V`],'U'],['枝分かれした電流',[`I2 ＝ ${r2(s.U[1])} ÷ ${b} ＝ ${ab(s.I[1])}A`,`I3 ＝ ${r2(s.U[2])} ÷ ${c} ＝ ${ab(s.I[2])}A`],'J']]};
const step=dt=>{const s=solve(),S=steps(),n=M.n,ty=M.ty,done=S.slice(0,n).map(x=>x[2]),has=t=>done.includes(t),now=n?S[n-1][2]:'';s.I.forEach((v,i)=>M.ph[i]+=v*140*dt);M.pt=(M.pt||0)+s.T*140*dt;
 let o=card('回路図')+dkT(504,28,'わかったことが書きこまれる',14,'end');const hl=(on,x,y,w,h)=>on?`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#fff0b8" stroke="#f0a400" stroke-width="3"/>`:'';
 const lab=(x,y,i,yi,yu)=>resi(x,y,`R${i+1} ${M.R[i]}Ω`,'#ffe9d2',100)+((ty==='mix'?i?has('J'):has('I'):has('I'))?pill(x,yi,`I${i+1}＝${r2(s.I[i])}A`,CI,118):'')+(has('U')?pill(x,yu,`V${i+1}＝${r2(s.U[i])}V`,CV,118):'');
 if(ty==='ser'){const P=[[242,340],[60,340],[60,160],[460,160],[460,340],[278,340]];o+=hl(now==='R',92,130,336,60)+wr(...P)+flowI(P,M.pt)+lab(165,160,0,208,112)+lab(355,160,1,208,112)}
 else if(ty==='par'){const L=[[242,340],[60,340],[60,235]],R=[[460,235],[460,340],[278,340]],A=[[60,235],[60,110],[460,110],[460,235]],B=[[60,235],[460,235]];o+=hl(now==='T',190,76,140,196)+wr(...L)+wr(...R)+wr(...A)+wr(...B)+flowI(L,M.pt)+flowI(R,M.pt)+flowI(A,M.ph[0])+flowI(B,M.ph[1])+`<circle cx="60" cy="235" r="7" fill="${INK}"/><circle cx="460" cy="235" r="7" fill="${INK}"/>`+lab(260,110,0,156,66)+lab(260,235,1,281,191).replace(/$/,'')}
 else{const L=[[242,340],[40,340],[40,180],[220,180]],R=[[468,180],[490,180],[490,340],[278,340]],A=[[220,180],[220,118],[468,118],[468,180]],B=[[220,180],[220,242],[468,242],[468,180]];o+=hl(now==='r',208,66,272,236)+hl(now==='R',56,66,424,236)+wr(...L)+wr(...R)+wr(...A)+wr(...B)+flowI(L,M.pt)+flowI(R,M.pt)+flowI(A,M.ph[1])+flowI(B,M.ph[2])+`<circle cx="220" cy="180" r="7" fill="${INK}"/><circle cx="468" cy="180" r="7" fill="${INK}"/>`+lab(125,180,0,226,134)+lab(344,118,1,160,76)+lab(344,242,2,284,200)}
 o+=batt(260,340)+pill(260,388,`電源 ${M.V}V`,CV,120)+((ty==='ser'?has('R'):ty==='par'?has('T'):has('R'))?`<rect x="336" y="372" width="168" height="36" rx="18" fill="#fff6dc" stroke="#f0a400" stroke-width="3"/>`+dkT(420,396,`合成抵抗 ${ab(s.R)}Ω`,16):'')+((ty==='par'?has('T'):has('I'))?pill(96,390,`I＝${r2(s.T)}A`,CI,120):'');$('zc1').innerHTML=o;
 const k=[ty,M.V,M.R,n].join();if(k===M.key)return;M.key=k;let g=card('計算の順番'),y=46;const hh=S.length>3?72:108;
 S.forEach((q,i)=>{const on=i<n,cur=i===n-1;g+=`<rect x="18" y="${y}" width="484" height="${hh-8}" rx="14" fill="${cur?'#fff0b8':on?'#fff':'#e9eff2'}" stroke="${cur?'#f0a400':'#b9cbd5'}" stroke-width="${cur?3:1.5}"/><circle cx="44" cy="${y+24}" r="15" fill="${on?INK:'#a9b8c0'}"/><text x="44" y="${y+30}" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">${i+1}</text>`+dkT(68,y+(S.length>3?22:30),q[0],S.length>3?15:17,'start',on?'':'opacity:.55');if(on){const l=q[1];if(S.length>3)g+=dkT(68,y+49,l.join('　'),l.join('').length>34?14.5:17,'start','font-weight:900');else l.forEach((t,j)=>g+=dkT(68,y+(l.length>2?50:58)+j*(l.length>2?19:26),t,l.length>2?16:19,'start','font-weight:900'))}y+=hh});$('zc2').innerHTML=g;
 for(const z of['ser','par','mix'])press($('zct_'+z),z===ty);$('zcnext').textContent=n>=S.length?'はじめからもう一度':n?'次の計算へ':'計算を始める';$('zcall').disabled=n>=S.length;$('zcvo').textContent=M.V+' V';[1,2,3].forEach(i=>{$(`zcr${i}o`).textContent=M.R[i-1]+' Ω'});$('zcr3').closest('div').style.visibility=ty==='mix'?'':'hidden';
 const mn=Math.min(M.R[0],M.R[1]);put('zcsay',ty==='ser'?`直列につなぐと、抵抗が<b>長くなる</b>のと同じなので、合成抵抗（${s.R}Ω）は<b>どちらの抵抗よりも大きく</b>なります。`:ty==='par'?`並列につなぐと、電流の<b>通り道がふえる</b>ので、合成抵抗（${ab(s.R)}Ω）は<b>いちばん小さい抵抗（${mn}Ω）よりも小さく</b>なります。`:'組み合わせの回路は、<b>並列の部分を1つの抵抗にまとめて</b>から、直列として考えます。上から順に計算していこう。')};
for(const z of['ser','par','mix'])$('zct_'+z).onclick=()=>{M.ty=z;M.n=0};$('zcnext').onclick=()=>{M.n=M.n>=steps().length?0:M.n+1};$('zcall').onclick=()=>{M.n=steps().length};
inp('zcv',v=>M.V=v);[1,2,3].forEach(i=>inp('zcr'+i,v=>M.R[i-1]=v));
animate($('zc1'),step);
parts.combine={get:()=>({ty:M.ty,V:M.V,R:[...M.R],num:M.n}),start:d=>{if(d){M.ty=d.ty;M.V=d.V;M.R=d.R;M.n=d.num}M.key='';setv('zcv',M.V,1);[1,2,3].forEach(i=>setv('zcr'+i,M.R[i-1],1));step(0)}};
}

/* ---- 9. 電力と発熱（3本の電熱線を同時に使ってくらべる） ---- */
{
const TM=300,COL=['#7a48c9','#12806f','#d1480a'],W0=[3,6,9],M={V:6,g:100,t:0,play:false,bub:0,key:'',gk:''},gl=glide(),pw=i=>W0[i]*(M.V/6)**2,rise=(t,p,g=M.g)=>p*t/4.2/g;
const ms=t=>`${Math.floor(t/60)}分${String(Math.floor(t%60)).padStart(2,'0')}秒`;
const step=dt=>{if(M.play){M.t+=dt*25;if(M.t>=TM){M.t=TM;M.play=false}}M.bub+=dt*(M.play?1:0);
 const lv=M.g===100?300:262;let o=card('3本の電熱線で、同時にあたためる')+dkT(504,28,ms(M.t),20,'end','font-weight:900');
 for(const i of[0,1,2]){const x=22+i*166,c=COL[i],p=pw(i),I=p/M.V,d=rise(M.t,p),hot=M.play?clamp(p/20,.2,1):0;
  o+=`<path d="M${x+6} ${lv}V372Q${x+6} 384 ${x+18} 384H${x+92}Q${x+104} 384 ${x+104} 372V${lv}Z" fill="${cMix('#cfe8f5','#ffd9c4',clamp(d/40,0,1))}"/><path d="M${x+3} 236V374Q${x+3} 388 ${x+17} 388H${x+93}Q${x+107} 388 ${x+107} 374V236" fill="none" stroke="#8aa0ac" stroke-width="4.5" stroke-linecap="round"/>`;
  let coil=`M${x+25} 358`;for(let k=0;k<6;k++)coil+='q5 -20 10 0';o+=wr([x+36,130],[x+25,130],[x+25,358])+wr([x+74,130],[x+85,130],[x+85,358])+`<path d="${coil}" fill="none" stroke="${cMix('#7d8b94','#ff5a1f',hot)}" stroke-width="6" stroke-linecap="round"/>`;
  if(M.play){for(let k=0;k<Math.min(7,Math.ceil(p/2.5));k++){const u=(M.bub*(.4+p/12)+k*.37)%1;o+=`<path d="M${x+32+k*8} ${344-u*(344-lv-10)}q5 -7 0 -14t0 -14" fill="none" stroke="#ff7a3d" stroke-width="2.5" opacity="${((1-u)*.8).toFixed(2)}"/>`}}
  o+=`<rect x="${x+22}" y="112" width="66" height="36" rx="9" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(x+55,136,M.V+'V',18)+`<rect x="${x+2}" y="50" width="150" height="48" rx="12" fill="${c}"/><text x="${x+77}" y="70" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:700">6V−${W0[i]}W の電熱線</text><text x="${x+77}" y="90" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">電力 ${r2(p)}W</text>`+dkT(x+55,408,`水 ${M.g}g`,14);
  const tt=gl.V.top||10,ty=360-clamp(d/tt/1.1,0,1)*200;o+=`<rect x="${x+122}" y="148" width="16" height="222" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${x+130}" cy="372" r="13" fill="#cf2438" stroke="${INK}" stroke-width="2.5"/><path d="M${x+130} 368V${ty.toFixed(1)}" stroke="#cf2438" stroke-width="7"/>`;for(let t=0;t<=5;t++)o+=`<path d="M${x+139} ${360-t/5.5*200}h5" stroke="${INK}" stroke-width="2"/>`;
  o+=`<text x="${x+130}" y="408" text-anchor="middle" style="fill:#cf2438;font-size:16px;font-weight:900">${(20+d).toFixed(1)}℃</text>`}
 $('zp1').innerHTML=o;
 const tp=[5,10,15,20,30,40,60,90].find(v=>v>=rise(TM,pw(2))-1e-9)||90,gk=gl.step({top:tp},dt),ky=[gk,M.V,M.g,M.t.toFixed(1),M.play].join();if(ky===M.key)return;M.key=ky;
 const top=gl.V.top,gx=t=>66+t/TM*400,gy=v=>350-v/top*270;let g=card('時間と、水の上昇温度','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;
 for(let i=0;i<=5;i++)g+=`<path d="M${gx(i*60)} 350V80M66 ${gy(top*i/5)}H466" stroke="#e3ebef" stroke-width="1.5"/>`+dkT(gx(i*60),372,i,15)+dkT(56,gy(top*i/5)+5,r2(Math.round(tp*i/5*10)/10),15,'end');g+=`<path d="M66 74V350H472" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(470,402,'時間（分）',16,'end')+dkT(66,60,'上昇温度（℃）',16,'start');
 [0,1,2].forEach(i=>{const p=pw(i),x=gx(M.t),y=gy(rise(M.t,p));g+=`<path d="M66 350L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${COL[i]}" stroke-width="5" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${COL[i]}" stroke="#fff" stroke-width="2"/>`+(M.t>40?`<text x="${(x+11).toFixed(1)}" y="${(y+5).toFixed(1)}" style="fill:${COL[i]};font-size:15px;font-weight:900">${r2(p)}W</text>`:'')});$('zp2').innerHTML=g;
 setv('zpt',M.t,M.play);$('zpto').textContent=ms(M.t);$('zpvo').textContent=M.V+' V';$('zpgo').textContent=M.t>=TM?'もう一度はじめから':M.play?'止める':'電流を流す';press($('zpg0'),M.g===100);press($('zpg1'),M.g===200);
 cells('zpcell',[0,1,2].map(i=>[`<span style="color:${COL[i]};font-weight:900">6V−${W0[i]}W</span>`,`${r2(pw(i))}W → ＋${rise(M.t,pw(i)).toFixed(1)}℃`]));
 const s=Math.floor(M.t);put('zpsay',M.t<1?'同じ時間あたためたとき、どの水がいちばん熱くなるかな？ 予想してから、電流を流そう。':`同じ時間なら、電力が2倍、3倍になると、上昇温度も<b>2倍、3倍</b>になります。熱量（J）＝ 電力（W）× 時間（秒）：<b style="color:${COL[1]}">${r2(pw(1))} × ${s} ＝ ${ab(pw(1)*s)}J</b>。`+(M.V!==6?`電圧が6Vの${r2(M.V/6)}倍になると、電流も${r2(M.V/6)}倍になるので、電力は<b>${r2((M.V/6)**2)}倍</b>です。`:''))};
const reset0=()=>{M.t=0;M.play=false;M.key='';setv('zpt',0,1)};$('zpg0').onclick=()=>{M.g=100;reset0()};$('zpg1').onclick=()=>{M.g=200;reset0()};
$('zpgo').onclick=()=>{if(M.t>=TM)M.t=0;M.play=!M.play;M.key=''};inp('zpt',v=>{M.play=false;M.t=v});inp('zpv',v=>{M.V=v;reset0()});
animate($('zp1'),step);
parts.power={get:()=>({V:M.V,g:M.g,sec:M.play?0:M.t}),start:d=>{if(d){M.V=d.V;M.g=d.g;M.t=d.sec}M.play=false;gl.clear();M.key='';setv('zpv',M.V,1);setv('zpt',M.t,1);step(0)}};
}

/* ==== 静電気と電流（10〜15） ==== */
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#6b7a83',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const pt=(x,y,s,c=INK,z=15,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const bg=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`;
const plus=(x,y,r=9)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${RC}"/><path d="M${f1(x-r*.55)} ${f1(y)}h${f1(r*1.1)}M${f1(x)} ${f1(y-r*.55)}v${f1(r*1.1)}" stroke="#fff" stroke-width="2.4"/>`;
const minus=(x,y,r=9)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${BL}"/><path d="M${f1(x-r*.55)} ${f1(y)}h${f1(r*1.1)}" stroke="#fff" stroke-width="2.4"/>`;
const arrow=(x1,y1,x2,y2,c,w=6)=>{const L=Math.hypot(x2-x1,y2-y1)||1,u=(x2-x1)/L,v=(y2-y1)/L,h=w*2.2,bx=x2-u*h,by=y2-v*h;return ln(x1,y1,bx,by,c,w)+`<path d="M${f1(x2)} ${f1(y2)}L${f1(bx-v*h*.7)} ${f1(by+u*h*.7)}L${f1(bx+v*h*.7)} ${f1(by-u*h*.7)}Z" fill="${c}"/>`};
const pick=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===String(get())))};

/* ---- 10. こすると電子が移る ---- */
{
// [棒, 布, 棒が受け取るか, 棒の色, 布の色]
const K={straw:['ストロー','ティッシュ',1,'#cfeaf6','#fff8e6'],glass:['ガラス棒','絹の布',0,'#e3f3f4','#f3e3f4']};
const N=8,M={k:'straw',x:310,q:0,way:0,e:Array(N).fill(0),key:''},CX0=130,CX1=490;
$('esr1').innerHTML='<g></g><rect id="esrh" y="120" width="180" height="190" rx="14" fill="transparent" class="grab"/>';
const clear=()=>{M.q=0;M.way=0;M.key=''};
const kb=pick('esrk',Object.entries(K).map(([k,v])=>[k,v[0]+'と'+v[1]]),()=>M.k,k=>{M.k=k;clear();M.e.fill(0)});
let off=0;dragOn('esr1','esrh',p=>{const x=clamp(p.x-off,CX0,CX1);M.way+=Math.abs(x-M.x);M.x=x;M.q=Math.min(N,Math.floor(M.way/170))},p=>off=p.x-M.x);
$('esrc').onclick=clear;
const step=dt=>{const[a,b,take,ca,cb]=K[M.k];let mv=false;for(let i=0;i<N;i++){const to=i<M.q?1:0;if(M.e[i]!==to){M.e[i]=ease(M.e[i],to,dt,6);mv=true}}
 const k=[M.k,M.x.toFixed(1),M.q].join();if(k===M.key&&!mv)return;M.key=k;
 const x0=M.x-90,col=i=>i%4,row=i=>Math.floor(i/4),cl=i=>[x0+33+col(i)*38,235+row(i)*50],rod=i=>[92+i*62,172];
 let o=bg()+`<rect x="60" y="125" width="500" height="64" rx="32" fill="${ca}" stroke="${INK}" stroke-width="3"/>`;
 o+=`<rect x="${f1(x0)}" y="112" width="180" height="198" rx="14" fill="${cb}" fill-opacity=".72" stroke="${INK}" stroke-width="3"/>`;
 for(let i=0;i<N;i++){const[rx,ry]=rod(i),[cx,cy]=cl(i);o+=plus(rx,145)+plus(cx,cy-13);
  const s=M.e[i];if(take){const d=[rx+26,ry];o+=minus(rx,ry)+minus(cx+(d[0]-cx)*s,cy+12+(d[1]-cy-12)*s)}else{const d=[cx+19,cy+12];o+=minus(cx,cy+12)+minus(rx+(d[0]-rx)*s,ry+(d[1]-ry)*s)}}
 o+=tx(84,108,a,INK,18)+tx(M.x,334,b,INK,18);
 const s1=M.q?(take?'−の電気を帯びた':'＋の電気を帯びた'):'電気を帯びていない',s2=M.q?(take?'＋の電気を帯びた':'−の電気を帯びた'):'電気を帯びていない';
 const c1=M.q?(take?BL:RC):GY,c2=M.q?(take?RC:BL):GY;
 o+=`<rect x="40" y="366" width="260" height="62" rx="12" fill="#fff" stroke="${c1}" stroke-width="3"/>`+pt(170,391,a,INK,15)+pt(170,415,s1,c1,16)+`<rect x="320" y="366" width="260" height="62" rx="12" fill="#fff" stroke="${c2}" stroke-width="3"/>`+pt(450,391,b,INK,15)+pt(450,415,s2,c2,16);
 if(!M.way)o+=tx(310,60,'布を左右に動かして、こすってみよう',GY,18);else if(M.q)o+=tx(310,60,`電子が ${M.q}個 移った`,BL,20);
 o+=plus(462,88)+pt(476,93,'＋の電気',INK,13,'start')+minus(544,88)+pt(556,93,'電子',INK,13,'start');
 $('esr1').firstChild.innerHTML=o;$('esrh').setAttribute('x',f1(x0));kb();
 put('esrsay',M.q?`<b>−の電気をもつ電子</b>が、${take?b+'から'+a:a+'から'+b}へ移りました。電子を受け取ったほうが<b>−</b>、失ったほうが<b>＋</b>の電気を帯びます。このように、こすり合わせてたまった電気を<b>静電気</b>といいます。＋の電気は動きません。`:'こする前は、＋と−の電気が同じ数だけあるので、打ち消し合って電気を帯びていません。')};
animate($('esr1'),step);
parts.rub={get:()=>({k:M.k}),start:d=>{if(d)M.k=d.k;clear();M.x=310;M.e.fill(0);step(0)}};
}

/* ---- 11. 引き合う・しりぞけ合う ---- */
{
const M={a:-1,b:-1,x:170,y:290,t:0,w:0,key:''},PX=390,PY=60,L=230,R=26,pos=t=>[PX+Math.sin(t)*L,PY+Math.cos(t)*L];
$('esc1').innerHTML='<g></g><circle id="esch" r="48" fill="transparent" class="grab"/>';
let ox=0,oy=0;dragOn('esc1','esch',p=>{M.x=clamp(p.x-ox,50,570);M.y=clamp(p.y-oy,110,400)},p=>{ox=p.x-M.x;oy=p.y-M.y});
const sg=[['1','＋'],['-1','−']],ab_=pick('esca',sg,()=>M.a,k=>{M.a=+k}),bb=pick('escb',sg,()=>M.b,k=>{M.b=+k});
const force=()=>{const[x,y]=pos(M.t),dx=x-M.x,dy=y-M.y,r=Math.hypot(dx,dy)||1,F=M.a*M.b*7e6/Math.max(r,2*R)**2;return{x,y,dx:dx/r,dy:dy/r,r,F}};
const step=dt=>{const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;
 for(let i=0;i<n;i++){const f=force();M.w+=(-900*Math.sin(M.t)+f.F*(f.dx*Math.cos(M.t)-f.dy*Math.sin(M.t)))/L*h*4;M.w*=Math.exp(-2.2*h);M.t=clamp(M.t+M.w*h,-1.35,1.35);
  let q=force();if(q.r<2*R){const s=q.x>=M.x?1:-1;for(let j=0;j<300&&force().r<2*R;j++)M.t+=s*.01;M.w=0}}
 const k=[M.a,M.b,M.x.toFixed(1),M.y.toFixed(1),M.t.toFixed(4),M.t%1===0].join();if(k===M.key)return;M.key=k;
 const f=force(),{x,y}=f,rep=M.a===M.b,len=clamp(Math.abs(f.F)/7,0,110),c=rep?'#e0782a':GR;
 const ball=(X,Y,s)=>`<circle cx="${f1(X)}" cy="${f1(Y)}" r="${R}" fill="${s>0?'#fbd9de':'#d6e6fa'}" stroke="${INK}" stroke-width="3"/>`+(s>0?plus(X,Y,15):minus(X,Y,15));
 let o=bg()+`<rect x="250" y="36" width="280" height="16" rx="6" fill="#c9b79a"/>`+ln(PX,52,PX,300,'#b9cbd5',2,'stroke-dasharray="6 6"')+ln(PX,52,x,y,INK,2.5)+ln(M.x,M.y,M.x,444,'#c9b79a',9);
 if(len>26){const d=rep?1:-1;const e=(X,Y,s)=>{const a=R+4;return arrow(X+f.dx*s*d*a,Y+f.dy*s*d*a,X+f.dx*s*d*(a+len),Y+f.dy*s*d*(a+len),c,7)};if(rep||f.r>2*(R+4+len))o+=e(x,y,1)+e(M.x,M.y,-1)}
 o+=ball(x,y,M.b)+ball(M.x,M.y,M.a)+tx(M.x,M.y-R-12,'A',INK,17)+tx(x,y+R+24,'B',INK,17);
 o+=tx(125,70,len<26?'はなれていて、力は弱い':rep?'しりぞけ合う':'引き合う',len<26?GY:c,len<26?14:22);
 $('esc1').firstChild.innerHTML=o;$('esch').setAttribute('cx',f1(M.x));$('esch').setAttribute('cy',f1(M.y));ab_();bb();
 put('escsay',(rep?`<b>同じ種類</b>の電気（${M.a>0?'＋と＋':'−と−'}）は、<b>しりぞけ合い</b>ます。`:'<b>ちがう種類</b>の電気（＋と−）は、<b>引き合い</b>ます。')+'AをBに近づけるほど、力は強くなります。この力を<b>電気の力（電気力）</b>といい、はなれていてもはたらきます。')};
animate($('esc1'),step);
parts.charge={get:()=>({q1:M.a,q2:M.b}),start:d=>{if(d){M.a=d.q1;M.b=d.q2}M.x=170;M.y=290;M.t=0;M.w=0;M.key='';step(0)}};
}

/* ---- 12. 放電 ---- */
{
const M={x:440,q:0,on:false,fl:0,n:0,last:0,seed:0,key:''},R=52,LX=140,Y=200,gap=()=>M.x-LX-2*R,need=()=>10+gap()*.36;
$('esp1').innerHTML='<g></g><circle id="esph" r="60" cy="200" fill="transparent" class="grab"/>';
let off=0;dragOn('esp1','esph',p=>{M.x=clamp(p.x-off,264,500)},p=>off=p.x-M.x);
$('espgo').onclick=()=>{M.on=!M.on};
const zig=(s)=>{let d=`M${LX+R} ${Y}`;const n=9,g=gap();for(let i=1;i<n;i++)d+=`L${f1(LX+R+g*i/n)} ${f1(Y+(i%2?1:-1)*(.35+.65*Math.abs(Math.sin(i*37.7+s*5.3)))*Math.min(26,g*.16))}`;return d+`L${f1(M.x-R)} ${Y}`};
const step=dt=>{if(M.on&&M.fl<=0)M.q=Math.min(100,M.q+dt*26);if(M.fl>0)M.fl=Math.max(0,M.fl-dt);
 if(M.q>=need()){M.last=M.q;M.q=0;M.fl=.55;M.n++;M.seed=M.n;M.on=false}
 const k=[M.x.toFixed(1),M.q.toFixed(1),M.on,M.fl.toFixed(2),M.fl%1===0,M.n].join();if(k===M.key)return;M.key=k;
 const sp=M.fl>0;let o=bg(sp?'#e6ebf5':'#f3f8fa')+`<rect x="30" y="404" width="560" height="14" rx="5" fill="#c9b79a"/>`+ln(LX,Y+R,LX,404,'#7d8b94',14)+ln(M.x,Y+R,M.x,404,'#7d8b94',14);
 for(const X of[LX,M.x])o+=`<circle cx="${f1(X)}" cy="${Y}" r="${R}" fill="#d5dde2" stroke="${INK}" stroke-width="3"/>`;
 const c=Math.floor(M.q/7);for(let i=0;i<c;i++){const a=i*2.4,r=9+Math.sqrt(i)*9.2;o+=minus(LX+Math.cos(a)*r,Y+Math.sin(a)*r,8)+plus(M.x+Math.cos(a)*r,Y+Math.sin(a)*r,8)}
 if(sp){const w=calm?1:.6+.4*Math.abs(Math.sin(M.fl*18));o+=`<path d="${zig(M.seed)}" fill="none" stroke="#b98aff" stroke-width="16" opacity="${f1(.4*w)}" stroke-linejoin="round"/><path d="${zig(M.seed)}" fill="none" stroke="#ffd21f" stroke-width="7" stroke-linejoin="round"/><path d="${zig(M.seed)}" fill="none" stroke="#fff" stroke-width="2.5"/>`+tx((LX+M.x)/2,110,'バチッ！',RC,28)}
 o+=tx((LX+M.x)/2,Y+R+40,'すきま '+(gap()/20).toFixed(1)+' cm',GY,15)+pt(LX,436,'−の電気',BL,15)+pt(M.x,436,'＋の電気',RC,15);
 o+=`<rect x="150" y="28" width="320" height="20" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="152" y="30" width="${f1(316*M.q/100)}" height="16" rx="8" fill="${BL}"/>`+ln(152+316*need()/100,22,152+316*need()/100,54,RC,3)+pt(138,44,'たまった電気',INK,14,'end')+pt(152+316*need()/100,70,'ここで放電',RC,13);
 $('esp1').firstChild.innerHTML=o;$('esph').setAttribute('cx',f1(M.x));$('espgo').textContent=M.on?'止める':'電気をためる';
 put('espsay',(M.n&&!M.on&&M.q<1?'たまっていた−の電気（電子）が、空気の中を<b>一気に流れました</b>。':'電気をためながら、右の球を近づけたり、遠ざけたりしてみよう。')+'このように、たまった電気が空間を移動する現象を<b>放電</b>といいます。すきまが広いほど、たくさんの電気が必要です。<b>雷</b>は、雲にたまった静電気が一気に放電したものです。')};
animate($('esp1'),step);
parts.spark={get:()=>({x:M.x}),start:d=>{M.x=d?d.x:440;M.q=0;M.on=false;M.fl=0;M.n=0;M.key='';step(0)}};
}

/* ---- 13. 電流の正体は電子の流れ ---- */
{
const M={on:false,v:2,s:0,T:0,key:'',e:Array.from({length:18},(_,i)=>({x:(i*61.8)%460,y:18+(i*37)%104,p:i*1.7}))};
$('esegs').onclick=()=>{M.on=!M.on};inp('esev',v=>M.v=v);
const step=dt=>{M.T+=dt;M.s=ease(M.s,M.on?M.v:0,dt,6);for(const e of M.e){e.x+=M.s*34*dt;if(e.x>460)e.x-=460}
 const k=[M.on,M.v,Math.floor(M.T*(calm?0:60)),M.s.toFixed(3),M.s%1===0].join();if(k===M.key)return;M.key=k;
 const I=M.s/3;const n=M.v,W=84,bx=305-n*W/2;let o=bg()+`<path d="M80 150H40V370H${bx}M${bx+n*W} 370H580V150H540" fill="none" stroke="${INK}" stroke-width="5"/>`;
 // 電池（＋が右）。数だけ直列に並べる
 for(let i=0;i<n;i++){const x=bx+i*W;o+=`<rect x="${x}" y="344" width="50" height="52" rx="6" fill="#3d4a52"/><rect x="${x+46}" y="344" width="29" height="52" rx="4" fill="#e0a93a"/><rect x="${x+75}" y="358" width="9" height="24" fill="#9aa7b0"/>`+pt(x+20,378,'−','#fff',22)+pt(x+60,377,'＋',INK,20)}
 o+=pt(305,420,'電池 '+n+'個'+(n>1?'（直列）':''),INK,14);
 // 豆電球
 if(I>.02)o+=`<circle cx="40" cy="270" r="${f1(25+I*14)}" fill="#ffe27a" opacity="${f1(.25+I*.5)}"/>`;o+=`<circle cx="40" cy="270" r="21" fill="${I>.05?'#ffe27a':'#fff'}" stroke="${INK}" stroke-width="3"/><path d="M27 257L53 283M53 257L27 283" stroke="${INK}" stroke-width="2.5"/>`;
 // スイッチ
 o+=`<rect x="556" y="244" width="48" height="56" fill="#f3f8fa"/>`+(M.s>.01||M.on?ln(580,244,580,300,INK,5):ln(580,300,556,252,INK,5))+`<circle cx="580" cy="244" r="6" fill="${INK}"/><circle cx="580" cy="300" r="6" fill="${INK}"/>`;
 // 導線の拡大
 o+=`<rect x="80" y="80" width="460" height="140" rx="26" fill="#f6dcc4" stroke="${INK}" stroke-width="3"/>`;
 for(let i=0;i<8;i++)for(let j=0;j<2;j++)o+=`<circle cx="${112+i*57}" cy="${118+j*62}" r="19" fill="#f0b98c" opacity=".7"/>`+pt(112+i*57,125+j*62,'＋',RC,17);
 for(const e of M.e){const jx=calm?0:Math.sin(M.T*7+e.p)*5+Math.sin(M.T*4.3+e.p*3)*4,jy=calm?0:Math.cos(M.T*6+e.p*2)*6;o+=minus(clamp(80+e.x+jx,92,528),80+e.y+jy,9)}
 o+=pt(310,66,'導線の中を拡大',GY,14);
 if(M.on)o+=arrow(170,252,310,252,BL,7)+tx(240,284,'電子の動く向き',BL,16)+arrow(490,252,350,252,RC,7)+tx(420,284,'電流の向き',RC,16);else o+=tx(310,264,'電子は、ばらばらの向きに動いている',GY,16);
 $('ese1').innerHTML=o;$('esegs').textContent=M.on?'スイッチを切る':'スイッチを入れる';$('esevo').textContent=M.v+' 個';
 put('esesay',M.on?'電圧をかけると、電子がいっせいに<b>−極から＋極へ</b>動きます。この<b>電子の流れ</b>が電流の正体です。ただし<b>電流の向きは「＋極から−極」</b>と決められているので、<b>電子の動く向きとは逆</b>になります。電子が発見される前に、電流の向きが決められていたためです。':'金属の中には、自由に動ける電子がたくさんあります。スイッチを入れて、電子の動きがどう変わるか見よう。')};
animate($('ese1'),step);
parts.electron={get:()=>({on:M.on,v:M.v}),start:d=>{if(d){M.on=d.on;M.v=d.v}M.s=0;M.key='';setv('esev',M.v,1);step(0)}};
}

/* ---- 14. 陰極線 ---- */
{
const M={tb:'plate',on:false,pl:0,rev:0,g:0,d:0,T:0,key:''};
const tb=pick('esttb',[['plate','蛍光板入り'],['cross','十字板入り']],()=>M.tb,k=>{M.tb=k;M.key=''});
const pb=pick('estpl',[['0','なし'],['1','上が＋極'],['-1','下が＋極']],()=>M.pl,k=>{M.pl=+k});
const rb=pick('estrv',[['0','左が−極'],['1','右が−極']],()=>M.rev,k=>{M.rev=+k});
$('estgo').onclick=()=>{M.on=!M.on};
const step=dt=>{M.T+=dt;M.g=ease(M.g,M.on?1:0,dt,7);const to=M.pl;M.d=ease(M.d,to,dt,6); // 電子は−なので、＋の電極板へ
 const k=[M.tb,M.on,M.pl,M.rev,M.g.toFixed(3),M.g%1===0,M.d.toFixed(3),M.d%1===0,M.g>.01&&!calm?Math.floor(M.T*40):0].join();if(k===M.key)return;M.key=k;
 const cr=M.tb==='cross',rev=cr&&M.rev,g=M.g;let o=bg()+(cr?`<path d="M90 200Q90 160 130 160H250Q330 95 480 95Q545 95 545 215Q545 335 480 335Q330 335 250 270H130Q90 270 90 230Z" fill="#26343d" stroke="#7d93a0" stroke-width="6"/>`:`<rect x="70" y="120" width="480" height="190" rx="80" fill="#26343d" stroke="#7d93a0" stroke-width="6"/>`);
 const elL=[70,110],pole=(x,neg)=>`<circle cx="${x}" cy="215" r="17" fill="${neg?BL:RC}" stroke="${INK}" stroke-width="2.5"/>`+pt(x,222,neg?'−':'＋','#fff',22);
 if(cr){
  // 十字板（少し横から見た形）と、右のガラス面の光
  if(g>.01&&!rev){o+=`<path d="M120 200L500 119V311L120 230Z" fill="#b6f07a" opacity="${f1(.16*g)}"/><ellipse cx="500" cy="215" rx="30" ry="98" fill="#b6f07a" opacity="${(.85*g).toFixed(2)}"/><path d="M494 158h12v40h14v34h-14v40h-12v-40h-14v-34h14Z" fill="#26343d" opacity="${(.95*g).toFixed(2)}"/>`;for(let i=0;i<9;i++){const u=(M.T*.9+i/9)%1,a=((i*5)%9-4)/4;o+=`<circle cx="${f1(120+u*(Math.abs(a)<.3?222:360))}" cy="${f1(215+a*(12+u*72))}" r="4" fill="#9fd0ff" opacity="${g.toFixed(2)}"/>`}}
  if(g>.01&&rev)o+=`<ellipse cx="112" cy="215" rx="10" ry="34" fill="#b6f07a" opacity="${(.6*g).toFixed(2)}"/>`;
  o+=`<path d="M350 178h14v24h16v26h-16v24h-14v-24h-16v-26h16Z" fill="#c6d0d6" stroke="#fff" stroke-width="2"/><path d="M357 252V306" stroke="#c6d0d6" stroke-width="5"/>`;
  o+=`<rect x="112" y="192" width="8" height="46" fill="#c6d0d6"/>`+ln(74,215,112,215,'#c6d0d6',5)+pole(58,!rev)+ln(357,306,357,366,INK,5)+`<circle cx="357" cy="376" r="17" fill="${rev?BL:RC}" stroke="${INK}" stroke-width="2.5"/>`+pt(357,383,rev?'−':'＋','#fff',22);
  o+=tx(400,410,'十字形の金属板',GY,14)+tx(500,76,g>.5&&!rev?'十字の影ができた':g>.5?'影はできない':'',g>.5&&!rev?RC:GY,18);
 }else{
  o+=`<rect x="190" y="150" width="330" height="130" rx="6" fill="#3a4c3c" stroke="#7d93a0" stroke-width="1.5"/>`;
  const yy=x=>{const u=clamp((x-240)/280,0,1);return 215-M.d*u*u*58};
  if(g>.01){let d=`M112 215H200`;for(let x=210;x<=520;x+=10)d+=`L${x} ${f1(yy(x))}`;o+=`<path d="${d}" fill="none" stroke="#b6f07a" stroke-width="12" opacity="${(.3*g).toFixed(2)}"/><path d="${d}" fill="none" stroke="#e9ffc9" stroke-width="4" opacity="${g.toFixed(2)}"/>`;for(let i=0;i<8;i++){const x=112+((M.T*160+i*51)%408);o+=`<g opacity="${g.toFixed(2)}">`+minus(x,yy(x),7)+'</g>'}}
  o+=`<path d="M182 132V206M182 224V298" stroke="#c6d0d6" stroke-width="7"/>`+pt(182,340,'すきま',GY,13)+`<rect x="104" y="190" width="8" height="50" fill="#c6d0d6"/>`+ln(66,215,104,215,'#c6d0d6',5)+ln(536,215,560,215,'#c6d0d6',5)+pole(48,true)+pole(576,false);
  for(const s of[1,-1]){const y=s>0?144:286,c=M.pl?(M.pl===s?RC:BL):'#9aa7b0';o+=`<rect x="250" y="${y-5}" width="180" height="10" rx="3" fill="${c}"/>`+ln(340,y,340,s>0?96:334,c,4);if(M.pl)o+=`<circle cx="340" cy="${s>0?84:346}" r="16" fill="${c}" stroke="${INK}" stroke-width="2"/>`+pt(340,s>0?91:353,M.pl===s?'＋':'−','#fff',20)}
  o+=pt(366,106,'電極板',GY,13,'start');
  if(g>.5)o+=tx(310,48,M.d>.4?'上に曲がった':M.d<-.4?'下に曲がった':'まっすぐ進む',M.d*M.d>.16?RC:GR,20);
 }
 $('est1').innerHTML=o;tb();pb();rb();$('estA').hidden=cr;$('estB').hidden=!cr;$('estgo').textContent=M.on?'電圧を切る':'大きな電圧をかける';
 put('estsay',cr?(!M.on?'<b>クルックス管</b>（中の空気をほとんどぬいた管）に大きな電圧をかけると、どこに影ができるかな？':M.rev?'右側を−極にすると、十字板の<b>うしろに影ができません</b>。':'−極から出たものが十字板に当たり、<b>＋極側に影</b>ができました。何かが<b>−極からまっすぐ飛び出している</b>ことが分かります。これを<b>陰極線（電子線）</b>といいます。'):!M.on?'管の中の空気をほとんどぬいて、大きな電圧をかけます。蛍光板に何が見えるかな？':M.pl?'陰極線は、電極板の<b>＋極のほうに曲がり</b>ました。−の電気は＋に引かれるので、陰極線は<b>−の電気をもつもの（電子）の流れ</b>だと分かります。':'蛍光板に、−極から＋極へまっすぐのびる明るい線（<b>陰極線</b>）が見えます。電極板で曲げてみよう。')};
animate($('est1'),step);
parts.cathode={get:()=>({tb:M.tb,on:M.on,pl:M.pl,rev:M.rev}),start:d=>{if(d)Object.assign(M,{tb:d.tb,on:d.on,pl:d.pl,rev:d.rev});M.g=0;M.d=0;M.key='';step(0)}};
}

/* ---- 14b. 陰極線と磁石（立体の図） ---- */
{
// x：管の長さの向き（右が＋極）、y：上、z：手前。yaw・pit は見る向き（度）
const M={on:true,n:1,dist:80,yaw:-35,pit:22,ty:-35,tp:22,ds:80,bend:0,pol:1,g:0,T:0,key:''},D=Math.PI/180;
let ca,sa,cp,sp,S=1.22;const cam=()=>{ca=Math.cos(M.yaw*D);sa=Math.sin(M.yaw*D);cp=Math.cos(M.pit*D);sp=Math.sin(M.pit*D);S=1.22-.3*Math.max(0,sp)};
const P=(x,y,z)=>{const X=x*ca+z*sa,Z=-x*sa+z*ca;return[300+X*S,212-40*Math.max(0,sp)-(y*cp-Z*sp)*S,y*sp+Z*cp]};
const poly=(L,fill,e='')=>`<path d="${L.map((q,i)=>{const p=P(...q);return(i?'L':'M')+f1(p[0])+' '+f1(p[1])}).join('')}Z" fill="${fill}" ${e}/>`;
const line=(L,c,w,e='')=>`<path d="${L.map((q,i)=>{const p=P(...q);return(i?'L':'M')+f1(p[0])+' '+f1(p[1])}).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const ring=(x,r)=>Array.from({length:37},(_,i)=>[x,Math.cos(i*Math.PI/18)*r,Math.sin(i*Math.PI/18)*r]);
const hull=L=>{const p=L.map(q=>P(...q)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),h=(A)=>{const o=[];for(const q of A){while(o.length>1&&(o.at(-1)[0]-o.at(-2)[0])*(q[1]-o.at(-2)[1])-(o.at(-1)[1]-o.at(-2)[1])*(q[0]-o.at(-2)[0])<=0)o.pop();o.push(q)}o.pop();return o};return[...h(p),...h([...p].reverse())].map((q,i)=>(i?'L':'M')+f1(q[0])+' '+f1(q[1])).join('')+'Z'};
const ar3=(a,b,c,w)=>{const p=P(...a),q=P(...b);return Math.hypot(q[0]-p[0],q[1]-p[1])<24?`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="7" fill="${c}"/>`:arrow(p[0],p[1],q[0],q[1],c,w)};
const box=(x0,x1,y0,y1,z0,z1,c,lab,skip)=>{const F=[[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1]],[[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0],[0,0,-1]],[[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[0,1,0]],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0]],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0]],[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1],[1,0,0]]];
 let o='',best=0,bc=null;for(const f of F){const[a,b,c2]=f[4],d=b*sp+(-a*sa+c2*ca)*cp;if(d>.02){o+=poly(f.slice(0,4),c,`stroke="${INK}" stroke-width="2" stroke-linejoin="round"`)+poly(f.slice(0,4),b>0?'#fff':'#000',`opacity="${b>0?.18:a?.12:0}"`);if(d>best&&d>.28&&c2!==skip){best=d;bc=f}}}
 if(!bc)return o;const m=[0,1,2].map(i=>(bc[0][i]+bc[2][i])/2),p=P(...m);return o+pt(p[0],p[1]+8,lab,'#fff',20)};
$('esm1').innerHTML='<g></g><rect id="esmr" width="620" height="450" fill="transparent" class="grab"/><path id="esmh" fill="transparent" class="grab"/>';
let q0,y0,p0,d0;
dragOn('esm1','esmr',p=>{M.yaw=M.ty=clamp(y0+(p.x-q0.x)*.4,-80,100);M.pit=M.tp=clamp(p0+(p.y-q0.y)*.3,-10,80)},p=>{q0=p;y0=M.yaw;p0=M.pit});
dragOn('esm1','esmh',p=>{const a=P(0,0,0),b=P(0,0,1),u=b[0]-a[0],v=b[1]-a[1],l=u*u+v*v;M.dist=l>.08?clamp(d0+((p.x-q0.x)*u+(p.y-q0.y)*v)/l,80,200):clamp(d0+(p.y-q0.y),80,200);setv('esmd',M.dist,1)},p=>{q0=p;d0=M.dist});
const nb=pick('esmn',[['1','N極を向ける'],['-1','S極を向ける']],()=>M.n,k=>{M.n=+k});
$('esmgo').onclick=()=>{M.on=!M.on};inp('esmd',v=>{M.dist=v});
const VW=[['ななめ',-35,22],['正面',0,4],['−極のうしろ',82,10],['真上',0,80]];
$('esmv').innerHTML=VW.map((v,i)=>`<button data-i="${i}">${v[0]}</button>`).join('');$('esmv').onclick=e=>{const b=e.target.closest('button');if(b)[,M.ty,M.tp]=VW[+b.dataset.i]};
const step=dt=>{M.T+=dt;M.g=ease(M.g,M.on?1:0,dt,7);M.yaw=ease(M.yaw,M.ty,dt,6);M.pit=ease(M.pit,M.tp,dt,6);M.ds=ease(M.ds,M.dist,dt,9);M.pol=ease(M.pol,M.n,dt,6);
 const st=(80/M.ds)**2.2;M.bend=-M.pol*st*46; // 手前がN極：磁界は奥向き → 陰極線は下へ
 const k=[M.on,M.n,M.g.toFixed(3),M.g%1===0,M.yaw.toFixed(2),M.yaw%1===0,M.pit.toFixed(2),M.pit%1===0,M.ds.toFixed(1),M.pol.toFixed(3),M.pol%1===0,M.g>.01&&!calm?Math.floor(M.T*40):0].join();if(k===M.key)return;M.key=k;cam();
 const by=x=>{const u=clamp((x+90)/260,0,1);return M.bend*u*u},g=M.g,f=M.ds,near=P(20,0,120)[2]>=P(20,0,0)[2];
 const mag=box(-6,46,-26,26,f,f+48,M.n>0?RC:BL,M.n>0?'N':'S',1),far=box(-6,46,-26,26,f+48,f+96,M.n>0?BL:RC,M.n>0?'S':'N',-1);
 let tube=`<path d="${hull([...ring(-190,62),...ring(190,62)])}" fill="#26343d" opacity=".88" stroke="#7d93a0" stroke-width="4"/>`+line(ring(-190,62),'#a9bdc8',2.5)+line(ring(190,62),'#a9bdc8',2.5);
 tube+=poly([[-80,-50,0],[172,-50,0],[172,50,0],[-80,50,0]],'#45604a','opacity=".85" stroke="#9fb8a5" stroke-width="1.5"');
 tube+=poly([[-160,-18,-18],[-160,18,-18],[-160,18,18],[-160,-18,18]],'#c6d0d6','stroke="#fff" stroke-width="1"')+line([[-215,0,0],[-160,0,0]],'#c6d0d6',5)+line([[185,0,0],[215,0,0]],'#c6d0d6',5);
 if(g>.01){const L=[];for(let x=-158;x<=172;x+=10)L.push([x,by(x),0]);tube+=line(L,'#b6f07a',13,`opacity="${(.3*g).toFixed(2)}"`)+line(L,'#e9ffc9',4.5,`opacity="${g.toFixed(2)}"`);for(let i=0;i<7;i++){const x=-158+((M.T*130+i*47)%330),p=P(x,by(x),0);tube+=`<g opacity="${g.toFixed(2)}">${minus(p[0],p[1],7)}</g>`}}
 const a=P(-226,0,0),b=P(226,0,0);tube+=`<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="15" fill="${BL}" stroke="${INK}" stroke-width="2"/>`+pt(a[0],a[1]+7,'−','#fff',21)+`<circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="15" fill="${RC}" stroke="${INK}" stroke-width="2"/>`+pt(b[0],b[1]+7,'＋','#fff',19);
 // 3つの向き
 const s=Math.min(1,st),fa=M.n>0?[[20,0,f-4],[20,0,-120]]:[[20,0,-120],[20,0,f-4]];
 let v=`<g opacity="${(.45+.55*s).toFixed(2)}">`+ar3(...fa,GR,6)+'</g>';
 if(g>.5){v+=ar3([120,84,0],[-100,84,0],RC,6);const y=by(20),d=-Math.sign(M.pol)*(28+62*s);v+=ar3([20,y,0],[20,y+d,0],'#f08a1c',9)}
 $('esm1').firstChild.innerHTML=bg()+(near?tube+v+(P(0,0,f)[2]<P(0,0,f+48)[2]?mag+far:far+mag):far+mag+tube+v)
  +`<rect x="20" y="394" width="580" height="40" rx="12" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+[['電流の向き',RC,44],['磁界の向き',GR,236],['陰極線が受ける力',"#e0782a",420]].map(q=>arrow(q[2],414,q[2]+34,414,q[1],5)+pt(q[2]+42,419,q[0],INK,15,'start')).join('')
  +tx(310,36,!M.on?'':M.bend<-6?'下に曲がった':M.bend>6?'上に曲がった':'ほとんど曲がらない',Math.abs(M.bend)>6?RC:GY,20);
 $('esmh').setAttribute('d',hull([-6,46].flatMap(x=>[-26,26].flatMap(y=>[f,f+96].map(z=>[x,y,z])))));nb();$('esmgo').textContent=M.on?'電圧を切る':'大きな電圧をかける';$('esmdo').textContent=M.dist<110?'近い':M.dist<160?'中くらい':'遠い';
 $('esmv').querySelectorAll('button').forEach((e,i)=>press(e,M.ty===VW[i][1]&&M.tp===VW[i][2]));
 put('esmsay',`磁石の${M.n>0?'N':'S'}極を手前から近づけると、陰極線は<b>${M.n>0?'下':'上'}</b>に曲がります。磁石を近づけるほど、大きく曲がります。<br>これは、<b>電流が磁界から力を受ける</b>のと同じしくみです。電子は−極から＋極へ動くので、<b>電流の向きは陰極線と逆</b>（＋極から−極）として考えます。`)};
animate($('esm1'),step);
parts.cathmag={get:()=>({on:M.on,n:M.n,dist:M.dist,yaw:M.ty,pit:M.tp}),start:d=>{if(d)Object.assign(M,{on:d.on,n:d.n,dist:d.dist,ty:d.yaw,tp:d.pit});M.yaw=M.ty;M.pit=M.tp;M.ds=M.dist;M.pol=M.n;M.key='';setv('esmd',M.dist,1);step(0)}};
}

/* ---- 15. 放射線 ---- */
{
const RY={a:['α線','#cf2438',7],b:['β線','#1f6fd0',4.5],g:['γ線・X線','#7a48c9',0]},PL=[['紙',220,8,'#fff'],['アルミニウム板',330,12,'#cdd5da'],['鉛の板',440,34,'#6c7a84']];
// 止まる割合：[紙, アルミ, 鉛]
const ST={a:[1,1,1],b:[0,1,1],g:[0,.05,.85]};
const M={r:'a',on:false,p:[1,1,1],ps:[],em:0,key:''};
// 粒が次にどの板で止まるかを決める（板を変えたときは、先にある板だけを見直す）
const aim=e=>{e.end=640;for(let i=0;i<3;i++)if(M.p[i]&&e.x<PL[i][1]+1&&e.u[i]<ST[e.r][i]){e.end=PL[i][1]+e.w*Math.min(PL[i][2],18)*.6;break}};
const kb=pick('esxr',Object.entries(RY).map(([k,v])=>[k,v[0]]),()=>M.r,k=>{M.r=k;M.key=''});
$('esxp').innerHTML=PL.map((q,i)=>`<button data-i="${i}">${q[0]}</button>`).join('');$('esxp').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;M.p[i]^=1;for(const e of M.ps)if(e.x<e.end)aim(e);M.key=''}};
$('esxgo').onclick=()=>{M.on=!M.on;M.key=''};
const step=dt=>{if(M.on){M.em+=dt*9;while(M.em>1){M.em--;const e={r:M.r,x:112,y:215,vy:(Math.random()-.5)*62,t:0,w:Math.random(),u:[Math.random(),Math.random(),Math.random()]};aim(e);M.ps.push(e)}}
 for(const e of M.ps){if(e.x<e.end){e.x=Math.min(e.end,e.x+dt*230);e.y=215+e.vy*(e.x-112)/230}else e.t+=dt}M.ps=M.ps.filter(e=>e.x<612&&e.t<.35);
 const k=[M.r,M.on,M.p.join('')].join();if(k===M.key&&!M.ps.length)return;M.key=M.ps.length?'':k;
 const nm=RY[M.r][0];let o=bg()+`<rect x="24" y="172" width="88" height="86" rx="10" fill="#4d5a62" stroke="${INK}" stroke-width="3"/><rect x="100" y="203" width="16" height="24" fill="#26343d"/>`+pt(66,211,'放射性','#fff',15)+pt(66,232,'物質','#fff',15);
 PL.forEach((q,i)=>{if(M.p[i])o+=`<rect x="${q[1]}" y="90" width="${q[2]}" height="250" rx="2" fill="${q[3]}" stroke="${INK}" stroke-width="2.5"/>`;o+=tx(q[1]+q[2]/2,i===1?72:372,q[0],M.p[i]?INK:'#b3bfc6',15)});
 for(const e of M.ps){const[,c,rr]=RY[e.r];if(rr)o+=`<circle cx="${f1(e.x)}" cy="${f1(e.y)}" r="${rr}" fill="${c}" opacity="${f1(1-e.t*2.8)}"/>`;else{const w=[0,1,2,3,4,5,6].map(i=>`${i?'L':'M'}${f1(e.x-24+i*4)} ${f1(e.y+(i%2?5:-5))}`).join('');o+=`<path d="${w}" fill="none" stroke="${c}" stroke-width="2.5" opacity="${f1(1-e.t*2.8)}"/>`}}
 // どこまで届くか
 let left=1,at=null;for(let i=0;i<3;i++)if(M.p[i]){left*=1-ST[M.r][i];if(left<.001&&at==null)at=PL[i][0]}
 o+=`<rect x="110" y="394" width="400" height="38" rx="12" fill="#fff" stroke="${at?GR:left<.5?'#e0782a':RC}" stroke-width="2.5"/>`+pt(310,419,at?`${nm}は、${at}で止まる`:left<.5?`${nm}は、鉛の板で大きく弱まる`:`${nm}は、通りぬける`,INK,17);
 $('esx1').innerHTML=o;kb();$('esxp').querySelectorAll('button').forEach((b,i)=>press(b,!!M.p[i]));$('esxgo').textContent=M.on?'止める':'放射線を出す';
 put('esxsay',{a:'<b>α線</b>は<b>紙1枚</b>で止まります。ヘリウムの原子核の流れです。',b:'<b>β線</b>は紙を通りぬけますが、<b>アルミニウムなどのうすい金属板</b>で止まります。電子の流れです。',g:'<b>γ線</b>や<b>X線</b>は物を通りぬける力が強く、<b>鉛などの厚い板</b>で弱めることができます。光のなかまです。'}[M.r]+'<br>放射線を出す物質を<b>放射性物質</b>、放射線を出す能力を<b>放射能</b>といいます。放射線は自然の中にもあり、レントゲン検査やがんの治療、物の内部の検査などに使われています。一度に多く受けると体に害があります。')};
animate($('esx1'),step);
parts.radiation={get:()=>({r:M.r,p:[...M.p]}),start:d=>{if(d){M.r=d.r;M.p=[...d.p]}M.on=false;M.ps=[];M.em=0;M.key='';step(0)}};
}
}
