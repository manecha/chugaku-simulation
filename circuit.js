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

/* ---- 4. オームの法則（かんたんな数で） ---- */
{
const VS=[6,12,18],RS=[2,3,6],M={V:12,R:3,ask:'I',see:false,pt:0,key:''};
const step=dt=>{const{V,R}=M,I=V/R,hid=q=>M.ask===q&&!M.see,tv=hid('V')?'？':V,tr=hid('R')?'？':R,ti=hid('I')?'？':I;M.pt+=(18+I*16)*dt;
 const P=[[216,330],[60,330],[60,150],[460,150],[460,330],[304,330]],gp=R===2?30:R===3?20:9;let o=card('電圧・抵抗・電流の関係')+wr(...P)+arrI(P,M.pt,84,'#ff8a1f',.75+I*.09);
 o+=`<rect x="190" y="104" width="140" height="92" rx="10" fill="#ffe9d2" stroke="${INK}" stroke-width="3"/><path d="M190 150H330" stroke="#fff" stroke-width="${gp+8}"/><path d="M190 ${150-gp/2-4}H330M190 ${150+gp/2+4}H330" stroke="#b98a55" stroke-width="4"/>`+arrI([[196,150],[326,150]],M.pt,66,'#ff8a1f',Math.min(.9,gp/22));
 o+=dkT(260,90,R===2?'通りやすい':R===3?'ふつう':'通りにくい',15)+cellP(260,330,88)+pill(260,226,`抵抗 ${tr}Ω`,'#8a5f2e',130)+pill(260,378,`電圧 ${tv}V`,CV,130)+pill(112,240,`電流 ${ti}A`,CI,130)+dkT(260,414,'電圧が電流を押し、抵抗がじゃまをする',15);$('ze1').innerHTML=o;
 const k=[V,R,M.ask,M.see].join();if(k===M.key)return;M.key=k;const cw=46,ch=30,x0=260-R*cw/2+20,yb=338;let g=card('マスの数で考えよう');for(let j=0;j<I;j++)for(let i=0;i<R;i++)g+=`<rect x="${x0+i*cw+1.5}" y="${yb-(j+1)*ch+1.5}" width="${cw-3}" height="${ch-3}" rx="5" fill="${j%2?'#cfe3fb':'#b6d3f6'}" stroke="#7fa9dd" stroke-width="1.5"/>`;
 const xm=x0+R*cw/2,ym=yb-I*ch/2;g+=`<path d="M${x0} ${yb+8}v8H${x0+R*cw}v-8" fill="none" stroke="#8a5f2e" stroke-width="3"/><path d="M${x0-8} ${yb}h-8V${yb-I*ch}h8" fill="none" stroke="${CI}" stroke-width="3"/>`+pill(xm,yb+36,`抵抗 ${tr}Ω`,'#8a5f2e',124)+pill(x0-84,ym,`電流 ${ti}A`,CI,124)+pill(xm,ym,`電圧 ${tv}V`,CV,118)+dkT(260,420,'横 × たて ＝ 全部のマス　（抵抗 × 電流 ＝ 電圧）',16)+dkT(504,28,'1マス ＝ 1V',15,'end');$('ze2').innerHTML=g;
 VS.forEach((v,i)=>press($('zev'+i),v===V&&!hid('V')));RS.forEach((v,i)=>press($('zer'+i),v===R&&!hid('R')));for(const q of'IVR')press($('zeq'+q),M.ask===q);$('zesee').textContent=M.see?'答えをかくす':'答えを見る';
 const a=M.see;put('zeeq',M.ask==='I'?`電流 ＝ 電圧 ÷ 抵抗 ＝ ${V} ÷ ${R} ＝ <b>${a?I+'A':'？'}</b>`:M.ask==='V'?`電圧 ＝ 抵抗 × 電流 ＝ ${R} × ${I} ＝ <b>${a?V+'V':'？'}</b>`:`抵抗 ＝ 電圧 ÷ 電流 ＝ ${V} ÷ ${I} ＝ <b>${a?R+'Ω':'？'}</b>`);
 put('zesay',!a?{I:`${V}個のマスを、1段に${R}個ずつならべると、何段できるかな？　段の数が<b>電流</b>です。`,V:`1段に${R}個のマスが、${I}段あります。全部で何個かな？　マスの数が<b>電圧</b>です。`,R:`${V}個のマスが、${I}段にならんでいます。1段に何個かな？　1段の数が<b>抵抗</b>です。`}[M.ask]:'<b>抵抗</b>は、電流の流れにくさです（単位はΩ：オーム）。電圧を大きくすると電流は<b>大きく</b>なり、抵抗を大きくすると電流は<b>小さく</b>なります。これが<b>オームの法則</b>です。')};
VS.forEach((v,i)=>$('zev'+i).onclick=()=>M.V=v);RS.forEach((v,i)=>$('zer'+i).onclick=()=>M.R=v);for(const q of'IVR')$('zeq'+q).onclick=()=>{M.ask=q;M.see=false};$('zesee').onclick=()=>M.see=!M.see;
$('zenew').onclick=()=>{const o=M.V+'/'+M.R;do{M.V=VS[Math.floor(Math.random()*3)];M.R=RS[Math.floor(Math.random()*3)]}while(M.V+'/'+M.R===o);M.see=false};
animate($('ze1'),step);
parts.easyohm={get:()=>({V:M.V,R:M.R,ask:M.ask,see:M.see}),start:d=>{if(d){M.V=d.V;M.R=d.R;M.ask=d.ask;M.see=d.see}M.key='';step(0)}};
}

/* ---- 5. 直列と並列 ---- */
{
const M={par:false,V:6,r1:10,r2:20,out:false,hide:false,see:{},ph:[0,0,0],k1:0,k2:0,key:'',hit:[]};
const calc=()=>{const{V,r1,r2,out}=M;if(M.par){const a=V/r1,c=out?0:V/r2;return{i1:a,i2:c,it:a+c,v1:V,v2:out?0:V}}const a=out?0:V/(r1+r2);return{i1:a,i2:a,it:a,v1:a*r1,v2:a*r2}};
$('za1').innerHTML='<g id="zag"></g><rect width="520" height="430" fill="transparent" style="cursor:pointer"/>';
const step=dt=>{const c=calc(),{V,r1,r2,out,par}=M;[c.it,c.i1,c.i2].forEach((v,i)=>M.ph[i]+=v*150*dt);M.k1=ease(M.k1,c.i1*c.v1/7,dt,8);M.k2=ease(M.k2,c.i2*c.v2/7,dt,8);M.hit=[];
 const show=(id,x,y,s,col,w)=>{M.hit.push([id,x,y]);return pill(x,y,M.hide&&!M.see[id]?'？':s,col,w)},A=v=>r2n(v)+'A',U=v=>r2n(v)+'V';
 let o=card(par?'並列回路（道が分かれる）':'直列回路（1本の道）'),w='',f='';
 if(!par){const P=[[242,340],[60,340],[60,120],[460,120],[460,340],[278,340]];w=wr(P[0],P[1],P[2],[156,120])+wr([204,120],[316,120])+(out?'':wr([364,120],[460,120]))+wr([out?385:460,120],P[3],P[4],P[5]);if(!out)f=flowI(P,M.ph[0]);
  o+=w+f+bulbG(180,120,M.k1,'1')+(out?'':bulbG(340,120,M.k2,'2'))+batt(260,340)+metG(60,230,'A')+metG(260,120,'A')+metG(460,230,'A')+show('a',112,230,A(c.it),CI)+show('b',260,158,A(c.it),CI)+show('c',408,230,A(c.it),CI)+brace(146,214,86)+brace(306,374,86)+show('d',180,62,U(c.v1),CV)+show('e',340,62,out?'—':U(c.v2),CV)+dkT(180,168,r1+'Ω',16)+dkT(340,168,out?'はずした':r2+'Ω',16)}
 else{const L=[[242,340],[60,340],[60,215]],R=[[460,215],[460,340],[278,340]],P1=[[60,215],[60,100],[460,100],[460,215]],P2=[[60,215],[460,215]];w=wr(...L)+wr(...R)+wr(...P1)+(out?wr([60,215],[236,215])+wr([290,215],[460,215]):wr(...P2));f=flowI(L,M.ph[0])+flowI(R,M.ph[0])+flowI(P1,M.ph[1])+(out?'':flowI(P2,M.ph[2]));
  o+=w+f+`<circle cx="60" cy="215" r="7" fill="${INK}"/><circle cx="460" cy="215" r="7" fill="${INK}"/>`+bulbG(260,100,M.k1,'1')+(out?dkT(263,221,'はずした',14):bulbG(260,215,M.k2,'2'))+batt(260,340)+metG(60,288,'A')+metG(140,100,'A')+metG(140,215,'A')+metG(460,288,'A')+show('a',112,288,A(c.it),CI)+show('b',140,134,A(c.i1),CI)+show('f',140,249,A(c.i2),CI)+show('c',408,288,A(c.it),CI)+brace(226,294,68)+show('d',260,46,U(c.v1),CV)+brace(226,294,248,-1)+show('e',260,272,out?'—':U(c.v2),CV)+dkT(330,90,r1+'Ω',16)+(out?'':dkT(330,205,r2+'Ω',16))}
 o+=brace(226,294,370,-1)+pill(260,394,U(V),CV)+arrI([[26,407],[60,407]],0,84)+dkT(44,418,'電流の向き',14,'start');$('zag').innerHTML=o;
 // 電圧を「高さ」で表した図
 const y0=350,H=v=>y0-v/12*240,yv=H(V);let g=card('電圧を「高さ」で見ると');for(const v of[0,3,6,9,12])g+=`<path d="M58 ${H(v)}H500" stroke="#d3e0e6" stroke-width="1.5"/>`+dkT(50,H(v)+5,v+'V',14,'end');
 const lift=`<rect x="64" y="${yv}" width="34" height="${y0-yv}" fill="#dfe9ee" stroke="${WR}" stroke-width="2"/><path d="M81 ${y0-8}V${yv+10}m-8 10l8 -10l8 10" fill="none" stroke="#cf2438" stroke-width="4"/>`+dkT(81,y0+22,'電源',14),ball=(P,ph)=>ballI(P.map(p=>[p[0],p[1]-11]),ph);
 const road=P=>`<path d="M${P.map(p=>p.join(' ')).join('L')}V${y0}H${P[0][0]}Z" fill="#e6f2cb"/><path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#7c9a45" stroke-width="5" stroke-linejoin="round"/>`;
 const drop=(x,a,b,s)=>Math.abs(a-b)<1?'':`<path d="M${x} ${H(a)}V${H(b)}m-6 -8l6 8l6 -8" fill="none" stroke="${CV}" stroke-width="3"/>`+(Math.abs(H(a)-H(b))>14?dkT(x+8,(H(a)+H(b))/2+6,M.hide&&!M.see[s[0]]?'？':s[1],16,'start',`fill:${CV}!important;paint-order:stroke;stroke:#fff;stroke-width:5px`):'');
 if(!par){const m=out?V:c.v2,P=out?[[98,yv],[150,yv],[220,yv],[290,yv],[300,yv]]:[[98,yv],[140,yv],[230,H(m)],[300,H(m)],[390,y0],[500,y0]];g+=road(P)+lift+(out?`<path d="M300 ${yv-30}V${y0}" stroke="#cf2438" stroke-width="6" stroke-dasharray="10 7"/>`+dkT(400,y0-60,'道が切れているので',16)+dkT(400,y0-36,'電流は流れない',16):ball(P,M.ph[0])+drop(240,V,m,['d',r2n(c.v1)+'V'])+drop(400,m,0,['e',r2n(c.v2)+'V'])+dkT(186,y0+22,'電球1',15)+dkT(346,y0+22,'電球2',15));
  g+=dkT(260,410,out?'':'2回に分けて下りる → 電圧は分かれる',17)}
 else{const P=x=>[[x,yv],[x+36,yv],[x+116,y0],[x+176,y0]],a=P(104),e=P(312);g+=road(a)+(out?`<path d="M${e[0].join(' ')}H388V${y0}H${e[0][0]}Z" fill="#eef2f4"/>`+dkT(404,y0-40,'はずした',15,'start'):road(e))+lift+ball(a,M.ph[1])+(out?'':ball(e,M.ph[2]))+drop(226,V,0,['d',r2n(V)+'V'])+(out?'':drop(434,V,0,['e',r2n(V)+'V']))+dkT(184,y0+22,'電球1の道',15)+dkT(392,y0+22,'電球2の道',15)+dkT(260,410,'どちらの道も、同じ高さから下りる → 電圧は同じ',17)}
 $('za2').innerHTML=g;
 const k=[par,V,r1,r2,out,M.hide,Object.keys(M.see)].join();if(k===M.key)return;M.key=k;
 press($('zas'),!par);press($('zap'),par);press($('zaout'),out);$('zaout').textContent=out?'電球2をつける':'電球2をはずす';press($('zahide'),M.hide);$('zahide').textContent=M.hide?'数値を全部見る':'数値をかくす（問題にする）';$('zavo').textContent=V+' V';$('zr1o').textContent=r1+' Ω';$('zr2o').textContent=r2+' Ω';
 const hid=M.hide?'図の「？」をおすと、1つずつ答えが見えます。':'';
 put('zasay',hid||(out?(par?'並列回路では、電球2をはずしても、電球1の道は<b>つながったまま</b>です。電球1は同じ明るさで光り続けます。':'直列回路は1本道なので、電球2をはずすと<b>全部に電流が流れなくなり</b>、電球1も消えます。'):par?`分かれた電流をたすと、もとの電流になります：<b>${ab(c.i1)}A ＋ ${ab(c.i2)}A ＝ ${ab(c.it)}A</b>。電圧は、どこも電源と同じ<b>${V}V</b>です。`:`電流は、どこではかっても同じ<b>${ab(c.it)}A</b>です。電球を通っても<b>減りません</b>。電圧は分かれて、<b>${ab(c.v1)}V ＋ ${ab(c.v2)}V ＝ ${V}V</b> です。`));
 const bt=out?'':c.i1*c.v1===c.i2*c.v2?'2つは同じ明るさです。':`いま明るいのは<b>電球${c.i1*c.v1>c.i2*c.v2?1:2}</b>（抵抗が${(c.i1*c.v1>c.i2*c.v2)===(r1>r2)?'大きい':'小さい'}ほう）です。${par?'並列では、抵抗が小さいほうに大きな電流が流れます。':'直列では電流が同じなので、電圧が大きくかかるほうが明るくなります。'}`;put('zabr',M.hide?'':bt)};
const r2n=v=>String(r2(v));
const mode=p=>()=>{M.par=p;M.see={}};$('zas').onclick=mode(false);$('zap').onclick=mode(true);$('zaout').onclick=()=>{M.out=!M.out};$('zahide').onclick=()=>{M.hide=!M.hide;M.see={}};
inp('zav',v=>M.V=v);inp('zr1',v=>M.r1=v);inp('zr2',v=>M.r2=v);
$('za1').addEventListener('click',e=>{if(!M.hide)return;const p=svgPt($('za1'),e),[q,d]=near(M.hit,h=>Math.hypot(h[1]-p.x,h[2]-p.y));if(q&&d<44)M.see[q[0]]=1});
animate($('za1'),step);
parts.series={get:()=>({par:M.par,V:M.V,ra:M.r1,rb:M.r2,out:M.out,hide:M.hide}),start:d=>{if(d){M.par=d.par;M.V=d.V;M.r1=d.ra;M.r2=d.rb;M.out=d.out;M.hide=d.hide}M.see={};M.key='';setv('zav',M.V,1);setv('zr1',M.r1,1);setv('zr2',M.r2,1);step(0)}};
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
const COL=['#7a48c9','#12806f','#b3005e'],M={V:6,R:20,keep:[],ph:0,key:''},gx=v=>70+v/10*420,gy=i=>356-i*280;
$('zo2').innerHTML='<g id="zog"></g><rect width="520" height="430" fill="transparent"/>';
const step=dt=>{const I=M.V/M.R;M.ph+=I*170*dt;const P=[[242,340],[70,340],[70,130],[450,130],[450,340],[278,340]],th=14+150/M.R;
 $('zo1').innerHTML=card('電圧を変えて、電流をはかる')+wr(...P)+wr([206,130],[206,214],[394,214],[394,130])+flowI(P,M.ph)+resi(300,130,M.R+'Ω','#ffe9d2',100)+metG(130,130,'A')+pill(130,92,r2(I)+'A',CI,86)+metG(300,214,'V')+pill(300,252,M.V+'V',CV,86)+batt(260,340)+dkT(260,392,`電源 ${M.V}V`,18)+dkT(300,92,'電熱線',16);
 const k=[M.V,M.R,M.keep].join();if(k===M.key)return;M.key=k;
 let g=card('電圧と電流のグラフ','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let v=0;v<=10;v++)g+=`<path d="M${gx(v)} 356V76" stroke="#e3ebef" stroke-width="1.5"/>`+(v%2?'':dkT(gx(v),378,v,15));for(let i=0;i<=10;i++)g+=`<path d="M70 ${gy(i/10)}H490" stroke="#e3ebef" stroke-width="1.5"/>`+(i%2?'':dkT(60,gy(i/10)+5,(i/10).toFixed(1),15,'end'));
 g+=`<path d="M70 70V356H494" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(490,408,'電圧（V）',16,'end')+dkT(70,58,'電流（A）',16);
 const line=(R,c,w,lb)=>{g+=`<path d="M70 356L${gx(10)} ${gy(10/R)}" stroke="${c}" stroke-width="${w}"/>`+`<text x="${gx(lb)}" y="${gy(lb/R)-12}" text-anchor="middle" style="fill:${c};font-size:17px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px">${R}Ω</text>`};
 M.keep.forEach((R,i)=>line(R,COL[i],4,7.4+i*.7));line(M.R,CI,6,9.4);g+=`<path d="M${gx(M.V)} 356V${gy(I)}H70" fill="none" stroke="${CV}" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="${gx(M.V)}" cy="${gy(I)}" r="10" fill="#ffd21f" stroke="${INK}" stroke-width="3.5"/>`;$('zog').innerHTML=g;
 $('zovo').textContent=M.V+' V';$('zoro').textContent=M.R+' Ω';setv('zov',M.V);setv('zor',M.R);[10,20,40].forEach((v,i)=>press($('zob'+i),v===M.R));$('zokeep').disabled=M.keep.includes(M.R)||M.keep.length>2;$('zoclr').disabled=!M.keep.length;
 cells('zocell',[['電圧',M.V+'V'],['電流',ab(I)+'A'],['電流（mA）',(Math.abs(I*1000-Math.round(I*1000))>1e-6?'約':'')+Math.round(I*1000)+'mA'],['抵抗',M.R+'Ω']]);
 put('zosay',M.V?`電流 ＝ 電圧 ÷ 抵抗 ＝ <b>${M.V} ÷ ${M.R} ＝ ${ab(I)}A</b>。電圧を2倍、3倍にすると、電流も2倍、3倍になります（<b>オームの法則</b>）。${M.keep.length?'抵抗が<b>大きい</b>ほど、グラフの傾きは<b>小さく</b>なります。':''}`:'電圧が0Vのとき、電流は流れません。グラフは<b>原点を通る直線</b>（比例）です。')};
inp('zov',v=>M.V=v);inp('zor',v=>M.R=v);[10,20,40].forEach((v,i)=>$('zob'+i).onclick=()=>M.R=v);$('zokeep').onclick=()=>M.keep.push(M.R);$('zoclr').onclick=()=>M.keep=[];
{let on=false;const v=$('zo2'),mv=e=>M.V=clamp(Math.round((svgPt(v,e).x-70)/420*20)/2,0,10);v.style.touchAction='pan-y';v.style.cursor='ew-resize';v.addEventListener('pointerdown',e=>{on=true;v.setPointerCapture(e.pointerId);mv(e)});v.addEventListener('pointermove',e=>{if(on)mv(e)});const up=()=>on=false;v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)}
animate($('zo1'),step);
parts.ohm={get:()=>({V:M.V,R:M.R,keep:[...M.keep]}),start:d=>{if(d){M.V=d.V;M.R=d.R;M.keep=d.keep}M.key='';setv('zov',M.V,1);setv('zor',M.R,1);step(0)}};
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
 else if(ty==='par'){const L=[[242,340],[60,340],[60,190]],R=[[460,190],[460,340],[278,340]],A=[[60,190],[60,110],[460,110],[460,190]],B=[[60,190],[60,235],[460,235],[460,190]];o+=hl(now==='T',190,76,140,196)+wr(...L)+wr(...R)+wr(...A)+wr(...B)+flowI(L,M.pt)+flowI(R,M.pt)+flowI(A,M.ph[0])+flowI(B,M.ph[1])+lab(260,110,0,156,66)+lab(260,235,1,281,191).replace(/$/,'')}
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

/* ---- 9. 電力と発熱 ---- */
{
const TM=300,COL=['#7a48c9','#12806f','#1f5fc4'],M={P:6,V:6,g:100,t:0,play:false,keep:[],bub:0,key:'',gk:''},pw=()=>M.P*(M.V/6)**2,rise=(t,p=pw(),g=M.g)=>p*t/4.2/g;
const step=dt=>{if(M.play){M.t+=dt*25;if(M.t>=TM){M.t=TM;M.play=false}}const p=pw(),I=p/M.V,q=p*M.t,d=rise(M.t);M.bub+=dt*(M.play?p/9:0);M.ph=(M.ph||0)+(M.play?I*dt*70:0);
 const lv=M.g===100?240:190;let o=card('電熱線で水をあたためる')+`<path d="M96 ${lv}V376Q96 396 116 396H324Q344 396 344 376V${lv}Z" fill="#cfe8f5"/><path d="M92 160V380Q92 400 112 400H328Q348 400 348 380V160" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
 const W1=[[186,62],[150,62],[150,330]],W2=[[290,330],[290,62],[254,62]];let coil='M150 330';for(let i=0;i<8;i++)coil+=`q8.75 -26 17.5 0`;o+=wr(...W1)+wr(...W2)+`<path d="${coil}" fill="none" stroke="${cMix('#7d8b94','#ff5a1f',M.play?clamp(p/16,.25,1):0)}" stroke-width="7" stroke-linecap="round"/>`+(M.play?flowI(W1,M.ph)+flowI(W2,M.ph):'');
 if(M.play)for(let i=0;i<Math.min(9,Math.ceil(p/2));i++){const u=(M.bub+i*.37)%1;o+=`<path d="M${166+i*13} ${316-u*(316-lv-20)}q6 -8 0 -16t0 -16" fill="none" stroke="#ff7a3d" stroke-width="3" opacity="${(1-u)*.8}"/>`}
 o+=`<rect x="186" y="38" width="68" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(220,58,'電源',15)+dkT(220,78,M.V+'V',17)+dkT(220,384,`水 ${M.g}g`,17)+dkT(220,356,`6V−${M.P}W の電熱線`,15);
 const ty=350-clamp(d/35,0,1)*230;o+=`<rect x="408" y="92" width="22" height="278" rx="11" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="419" cy="376" r="18" fill="#cf2438" stroke="${INK}" stroke-width="3"/><path d="M419 370V${ty}" stroke="#cf2438" stroke-width="10"/>`;for(let i=0;i<=35;i+=5)o+=`<path d="M432 ${350-i/35*230}h8" stroke="${INK}" stroke-width="2"/>`+dkT(446,355-i/35*230,20+i,14,'start');o+=dkT(419,78,'水温（℃）',15)+pill(462,406,(20+d).toFixed(1)+'℃','#cf2438',84)+dkT(220,122,`${Math.floor(M.t/60)}分${String(Math.floor(M.t%60)).padStart(2,'0')}秒`,24,'middle','font-weight:900');$('zp1').innerHTML=o;
 const ky=[M.P,M.V,M.g,M.t.toFixed(1),M.play,M.keep.length].join();if(ky===M.key)return;M.key=ky;
 const mx=Math.max(5,...M.keep.map(c=>rise(TM,c.p,c.g)),rise(TM)),top=[5,10,15,20,30,40,60].find(v=>v>=mx-1e-9)||80,gx=t=>66+t/TM*420,gy=v=>350-v/top*270;let g=card('時間と、水の上昇温度','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;
 for(let i=0;i<=5;i++)g+=`<path d="M${gx(i*60)} 350V80M66 ${gy(top*i/5)}H486" stroke="#e3ebef" stroke-width="1.5"/>`+dkT(gx(i*60),372,i,15)+dkT(56,gy(top*i/5)+5,r2(top*i/5),15,'end');g+=`<path d="M66 74V350H490" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(488,402,'時間（分）',16,'end')+dkT(66,60,'上昇温度（℃）',16,'start');
 const tag=(x,y,s,c)=>`<text x="${x}" y="${y}" text-anchor="end" style="fill:${c};font-size:15px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px">${s}</text>`;
 M.keep.forEach((c,i)=>{g+=`<path d="M66 350L${gx(TM)} ${gy(rise(TM,c.p,c.g))}" stroke="${COL[i]}" stroke-width="4"/>`+tag(gx(TM)-4,gy(rise(TM,c.p,c.g))-9,`${r2(c.p)}W・${c.g}g`,COL[i])});g+=`<path d="M66 350L${gx(TM)} ${gy(rise(TM))}" stroke="${CI}" stroke-width="2.5" stroke-dasharray="4 7" opacity=".55"/><path d="M66 350L${gx(M.t)} ${gy(d)}" stroke="${CI}" stroke-width="6" stroke-linecap="round"/><circle cx="${gx(M.t)}" cy="${gy(d)}" r="9" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`;$('zp2').innerHTML=g;
 setv('zpt',M.t,M.play);$('zpto').textContent=`${Math.floor(M.t/60)}分${String(Math.floor(M.t%60)).padStart(2,'0')}秒`;$('zpvo').textContent=M.V+' V';$('zpgo').textContent=M.t>=TM?'もう一度はじめから':M.play?'止める':'電流を流す';[3,6,9].forEach((v,i)=>press($('zpw'+i),v===M.P));press($('zpg0'),M.g===100);press($('zpg1'),M.g===200);$('zpkeep').disabled=M.keep.length>2||M.keep.some(c=>c.p===p&&c.g===M.g);$('zpclr').disabled=!M.keep.length;
 cells('zpcell',[['電流',ab(I)+'A'],['電力',ab(p)+'W'],['発生した熱量',Math.round(q)+'J'],['上昇温度',d.toFixed(1)+'℃']]);
 put('zpsay',`電力 ＝ 電圧 × 電流 ＝ ${M.V} × ${r2(I)} ＝ <b>${ab(p)}W</b>。熱量 ＝ 電力 × 時間（秒） ＝ ${r2(p)} × ${Math.floor(M.t)} ＝ <b>${ab(p*Math.floor(M.t))}J</b>。${M.V!==6?`電圧が6Vの${r2(M.V/6)}倍になると電流も${r2(M.V/6)}倍になるので、電力は<b>${r2((M.V/6)**2)}倍</b>です。`:'「6V−'+M.P+'W」は、6Vの電圧をかけると'+M.P+'Wの電力を使う、という意味です。'}`)};
const reset0=()=>{M.t=0;M.play=false;M.key='';setv('zpt',0,1)};[3,6,9].forEach((v,i)=>$('zpw'+i).onclick=()=>{M.P=v;reset0()});$('zpg0').onclick=()=>{M.g=100;reset0()};$('zpg1').onclick=()=>{M.g=200;reset0()};
$('zpgo').onclick=()=>{if(M.t>=TM)M.t=0;M.play=!M.play;M.key=''};inp('zpt',v=>{M.play=false;M.t=v});inp('zpv',v=>{M.V=v;reset0()});$('zpkeep').onclick=()=>M.keep.push({p:pw(),g:M.g});$('zpclr').onclick=()=>M.keep=[];
animate($('zp1'),step);
parts.power={get:()=>({P:M.P,V:M.V,g:M.g,sec:M.play?0:M.t,keep:M.keep.map(c=>({...c}))}),start:d=>{if(d){M.P=d.P;M.V=d.V;M.g=d.g;M.t=d.sec;M.keep=d.keep}M.play=false;M.key='';setv('zpv',M.V,1);setv('zpt',M.t,1);step(0)}};
}
