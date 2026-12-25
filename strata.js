// 理科：大地の変化（地層・柱状図・断層としゅう曲）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#8a9aa3',f1=v=>v.toFixed(1),rd=v=>Math.round(v);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const arw=(x1,y1,x2,y2,c,w=8)=>{const d=Math.hypot(x2-x1,y2-y1);if(d<3)return'';const u=(x2-x1)/d,v=(y2-y1)/d,h=Math.min(22,d*.6),b=h*.55,bx=x2-u*h,by=y2-v*h;return ln(x1,y1,bx,by,c,w)+`<path d="M${f1(x2)} ${f1(y2)}L${f1(bx-v*b)} ${f1(by+u*b)}L${f1(bx+v*b)} ${f1(by-u*b)}Z" fill="${c}"/>`};
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=28)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('')),tw=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};
const PT0=0,PT={れき:'url(#yqpR)',砂:'url(#yqpS)',泥:'url(#yqpD)',火山灰:'url(#yqpA)'},hand=(x,y)=>`<g transform="translate(${f1(x)} ${f1(y)})"><circle r="15" fill="#ffe0c2" stroke="${INK}" stroke-width="3"/><path d="M-9 -4h18M-9 3h18" stroke="#d9a77a" stroke-width="2.5"/></g>`;
const mark=(x,y,c,s)=>`<path d="M${f1(x-11)} ${f1(y-22)}H${f1(x+11)}L${f1(x)} ${f1(y-2)}Z" fill="${c}" stroke="${INK}" stroke-width="2"/>`+tx(x,y-28,s,c,16);

/* ---- 1. 地層のでき方 ---- */
{
// 海底は y＝120＋0.3x。海水面の高さで海岸線の位置が決まる。海岸からの距離で、れき・砂・泥に分かれて積もる
const SL=[189,168,147],SH=[230,160,90],TH=12,MAXL=8,M={lv:1,px:330,L:[],an:-1,key:''},g=glide();
const kind=(x,s)=>{const d=x-s;return d<0?null:d<110?'れき':d<260?'砂':'泥'},fl=x=>120+.3*x;
$('yqa1').innerHTML='<g></g>'+hit('yqah1',26);
let pts=[];
// 各層の上の面の高さ（y）を、古い層から順に求める。1層の厚さは TH、海水面より上には積もらない
const XS=Array.from({length:63},(_,i)=>i*10),tops=(L,an)=>{const T=[XS.map(fl)];L.forEach(([lv,s0],i)=>{const prev=T.at(-1),k=i===L.length-1&&an>=0?clamp((an-.35)/.65,0,1):1;T.push(prev.map((y,j)=>XS[j]>s0?y-Math.max(0,Math.min(TH,y-SL[lv]))*k:y))});return T};
// 今の地面で、海水面 sl と交わる所（海岸線）。積もった土砂が海面より高くなっていれば、海岸線は沖へ動く
const shoreOf=(cur,sl)=>{for(let j=0;j<62;j++){if(cur[j+1]>=sl){if(cur[j]>=sl)return XS[j];return XS[j]+10*(sl-cur[j])/(cur[j+1]-cur[j])}}return 620};
const step=dt=>{if(M.an>=0){M.an+=dt/1.6;for(const p of pts)p.t=Math.min(1,M.an*p.sp*1.6);if(M.an>=1){M.an=-1;pts=[]}}
 const gk=g.step({px:M.px,sl:SL[M.lv]},dt),k=[gk,M.L.join(),M.an.toFixed(3)].join();if(k===M.key)return;M.key=k;const sl=g.V.sl,px=g.V.px;
 const T=tops(M.L,M.an),cur=T.at(-1),sh=shoreOf(cur,sl),topAt=x=>{const j=clamp(Math.floor(x/10),0,61),t=x/10-j;return cur[j]*(1-t)+cur[j+1]*t};
 let o=card('#eaf5fb')+`<path d="M0 ${fl(0)}L620 ${fl(620)}V450H0Z" fill="#9c8a73"/>`;
 // 積もった地層（古いものが下）。場所ごとに、その時の海岸からの距離で粒が決まる
 M.L.forEach(([lv,s0],i)=>{const lo=T[i],hi=T[i+1];for(const[a,b,nm]of[[s0,s0+110,'れき'],[s0+110,s0+260,'砂'],[s0+260,700,'泥']]){const J=XS.map((x,j)=>j).filter(j=>XS[j]>=a-10&&XS[j]<=b+10&&lo[j]-hi[j]>.3).filter(j=>XS[j]>=Math.max(a,s0)-0&&XS[j]<=b);if(J.length<2)continue;
  o+=`<path d="M${J.map(j=>`${XS[j]} ${f1(lo[j])}`).join('L')}L${[...J].reverse().map(j=>`${XS[j]} ${f1(hi[j])}`).join('L')}Z" fill="${PT[nm]}" stroke="#6b5a45" stroke-width=".8"/>`}});
 o+=`<path d="M${f1(sh)} ${f1(sl)}H620V${f1(Math.max(sl,cur[62]))}${XS.filter(x=>x>sh).reverse().map(x=>`L${x} ${f1(Math.max(sl,cur[x/10]))}`).join('')}Z" fill="#7cc4e8" opacity=".45"/>`+ln(sh,sl,620,sl,'#3b8fc0',2.5)+tx(600,sl-10,'海水面','#3b6f8f',14,'end');
 {o+=`<path d="M0 ${f1(cur[0]-2)}${XS.filter(x=>x<sh).map(x=>`L${x} ${f1(cur[x/10]-2)}`).join('')}L${f1(sh)} ${f1(sl-2)}" fill="none" stroke="#7aa35a" stroke-width="6" stroke-linejoin="round"/>`+`<path d="M0 ${f1(cur[0]-6)}${XS.filter(x=>x>0&&x<sh).map(x=>`L${x} ${f1(cur[x/10]-6)}`).join('')}L${f1(sh)} ${f1(sl)}" fill="none" stroke="#3b8fc0" stroke-width="6" stroke-linejoin="round"/>`+tx(Math.min(sh*.45,70),topAt(Math.min(sh*.45,70))-20,'川','#3b6f8f',15)}
 for(const p of pts){const x=sh+p.d*p.t,y=sl+(topAt(sh+p.d)-4-sl)*p.t*p.t;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${p.r}" fill="${p.c}" stroke="#6b5a45" stroke-width=".8"/>`}
 // 調べる場所と、その場所の地層
 const ty=topAt(px);o+=mark(px,ty-2,RC,'ここ');const jp=clamp(rd(M.px/10),0,62),col=M.L.map(([lv,s0],i)=>T[i][jp]-T[i+1][jp]>.3?kind(M.px,s0):null).filter(Boolean);
 o+=`<rect x="16" y="232" width="136" height="${50+MAXL*22}" rx="10" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(84,252,'「ここ」の地層','#55697a',13);col.forEach((nm,i)=>{const y=262+(MAXL-1-i)*22;o+=`<rect x="36" y="${y}" width="60" height="22" fill="${PT[nm]}" stroke="#6b5a45" stroke-width="1"/>`+`<text x="102" y="${y+15}" style="fill:#55697a;font-size:12px;font-weight:700">${nm}</text>`});
 o+=`<text x="24" y="270" style="fill:#8a9aa3;font-size:10px">新</text><text x="24" y="${258+MAXL*22}" style="fill:#8a9aa3;font-size:10px">古</text>`;if(!col.length)o+=tx(84,350,'まだない','#8a9aa3',13);
 $('yqa1').firstChild.innerHTML=o;at('yqah1',px,ty-12);
 [0,1,2].forEach(i=>press($('yqal'+i),M.lv===i));tw('yqago',M.L.length>=MAXL?'もういっぱいです':'土砂を積もらせる');
 const here=kind(M.px,sh);cellsV('yqacell',[['今ここに積もる粒',here||'（陸）'],['ここの地層の数',col.length+'層']]);
 const up=col.length>=2?col.at(-1):null,dn=col.length>=2?col[0]:null,ord={れき:0,砂:1,泥:2};
 put('yqasay',col.length<2?'川が運んだ土砂は、<b>粒が大きいもの</b>（れき）ほど河口の<b>近く</b>に、<b>小さいもの</b>（泥）ほど<b>沖</b>に積もります。海水面の高さを変えながら、何回か積もらせてみよう。':ord[up]>ord[dn]?'下の層より上の層のほうが、粒が<b>小さく</b>なっています。この場所は、海水面が上がって（海が深くなって）<b>岸から遠く</b>なったと考えられます。地層は、ふつう<b>下の層ほど古い</b>です。':ord[up]<ord[dn]?'下の層より上の層のほうが、粒が<b>大きく</b>なっています。海水面が下がって（海が浅くなって）<b>岸に近く</b>なったと考えられます。地層は、ふつう<b>下の層ほど古い</b>です。':'同じ粒の層が重なっています。海水面の高さを変えて、積もり方をくらべてみよう。')};
$('yqago').onclick=()=>{if(M.an>=0||M.L.length>=MAXL)return;const sl=SL[M.lv],sh=shoreOf(tops(M.L,-1).at(-1),sl);M.L.push([M.lv,sh]);pts=Array.from({length:30},(_,i)=>{const nm=['れき','砂','泥'][i%3],d=nm==='れき'?15+Math.random()*85:nm==='砂'?120+Math.random()*130:270+Math.random()*Math.max(20,600-sh-270);return{d,yf:fl(sh+d)-4,r:nm==='れき'?5:nm==='砂'?3:2,c:nm==='れき'?'#b88a52':nm==='砂'?'#e8c860':'#9a8f84',sp:.9+Math.random()*.4}});M.an=0};
[0,1,2].forEach(i=>$('yqal'+i).onclick=()=>{if(M.an<0)M.lv=i});$('yqar').onclick=()=>{M.L=[];M.an=-1;pts=[]};
dragOn('yqa1','yqah1',p=>{M.px=clamp(p.x,100,460)});
animate($('yqa1'),step);
parts.deposit={get:()=>({lv:M.lv,px:M.px,L:M.L.map(l=>[...l])}),start:d=>{if(d){M.lv=d.lv;M.px=d.px;M.L=d.L.map(l=>[...l])}M.an=-1;pts=[];g.clear();M.key='';step(0)}};
}

/* ---- 2. 柱状図をつなぐ ---- */
{
// 地層（上から）。厚さは m。地層の境目は、かたむき t に合わせて東（右）へ下がる
const LY=[['砂',18],['泥',4],['砂',5],['火山灰',2],['れき',5],['砂',4],['泥',5],['れき',6],['砂',8],['泥',10]],M={xs:[110,310,510],t:1,sec:true,kg:false,key:''},g=glide(),NM=['A','B','C'],CL=[RC,BL,GR];
const surf=x=>66+12*Math.sin((x-40)/540*Math.PI)+4*Math.sin(x/60),Y=a=>250-(a-30)*4.2,YC=a=>440-(a-20)*2.9,Z0=x=>90-M_t*.03*(x-310);let M_t=1;
$('yqb1').innerHTML='<defs><clipPath id="yqbG"><path id="yqbGp"/></clipPath></defs><g></g>'+[0,1,2].map(i=>hit('yqbh'+i,24)).join('');
// 標高 a の所は、何の層か
const layerAt=(x,a)=>{let z=Z0(x);for(const[nm,th]of LY){if(a<=z&&a>z-th)return nm;z-=th}return'泥'};
const ashTop=x=>{let z=Z0(x);for(const[nm,th]of LY){if(nm==='火山灰')return z;z-=th}};
const step=dt=>{const gk=g.step({t:M.t,x0:M.xs[0],x1:M.xs[1],x2:M.xs[2]},dt),k=[gk,M.sec,M.kg].join();if(k===M.key)return;M.key=k;M_t=g.V.t;const xs=[g.V.x0,g.V.x1,g.V.x2];
 let o=card('#eaf5fb');
 // 断面：1mごとに区切って色をぬる（上の図）
 const SP=Array.from({length:59},(_,i)=>20+i*10),gp=`M20 250L${SP.map(x=>`${x} ${f1(Y(surf(x)))}`).join('L')}L600 ${f1(Y(surf(600)))}L600 250Z`;$('yqbGp').setAttribute('d',gp);
 if(M.sec){let q=`<rect x="20" y="20" width="580" height="230" fill="${PT['泥']}"/>`,c=0;for(const[nm,th]of LY){const zt=x=>Z0(x)-c,zb=x=>Z0(x)-c-th;q+=`<path d="M20 ${f1(Y(zt(20)))}L600 ${f1(Y(zt(600)))}L600 ${f1(Y(zb(600)))}L20 ${f1(Y(zb(20)))}Z" fill="${PT[nm]}" stroke="#6b5a45" stroke-width=".6"/>`;c+=th}o+=`<g clip-path="url(#yqbG)">${q}</g>`}
 else o+=`<path d="M20 ${f1(Y(surf(20)))}${Array.from({length:59},(_,i)=>`L${20+i*10} ${f1(Y(surf(20+i*10)))}`).join('')}L600 ${f1(Y(surf(600)))}V250H20Z" fill="#b8b0a5"/>`+tx(310,200,'地下は見えない…柱状図から考えよう','#fff',16).replace('stroke:#fff','stroke:#8a7f74');
 o+=`<path d="M20 ${f1(Y(surf(20)))}${Array.from({length:59},(_,i)=>`L${20+i*10} ${f1(Y(surf(20+i*10)))}`).join('')}L600 ${f1(Y(surf(600)))}" fill="none" stroke="#5f8a3a" stroke-width="5"/>`+tx(28,22,'西',INK,15,'start')+tx(592,22,'東',INK,15,'end');
 xs.forEach((x,i)=>{o+=ln(x,Y(surf(x)),x,Y(surf(x)-30),CL[i],3,'stroke-dasharray="5 4"')+mark(x,Y(surf(x)),CL[i],NM[i])});
 // 柱状図（下の図）：標高をそろえてならべる
 o+=`<rect x="10" y="262" width="600" height="182" rx="10" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`;for(let a=30;a<=80;a+=10)o+=ln(56,YC(a),590,YC(a),'#e3eaee',1.2)+tx(50,YC(a)+4,a+'m','#6b7f8a',11,'end');o+=tx(50,434,'標高','#6b7f8a',12,'end');
 const cx=[150,320,490],ash=[];xs.forEach((x,i)=>{const s=surf(x);let z=Z0(x);for(const[nm,th]of[...LY,['泥',99]]){const t=Math.min(z,s),b=Math.max(z-th,s-30);if(t>b)o+=`<rect x="${cx[i]-26}" y="${f1(YC(t))}" width="52" height="${f1((t-b)*2.9)}" fill="${PT[nm]}" stroke="#6b5a45" stroke-width=".6"/>`;z-=th}
  o+=`<rect x="${cx[i]-26}" y="${f1(YC(s))}" width="52" height="${f1(30*2.9)}" fill="none" stroke="${CL[i]}" stroke-width="2.5"/>`+tx(cx[i],YC(s)-8,NM[i],CL[i],16);const at_=ashTop(x);if(at_<=s&&at_>s-30)ash.push([cx[i]+26,YC(at_),at_,cx[i]-26]);else ash.push(null)});
 if(M.kg){const A=ash.filter(Boolean);for(let i=1;i<A.length;i++)o+=ln(A[i-1][0],A[i-1][1],A[i][3],A[i][1],RC,3,'stroke-dasharray="7 5"')}
 $('yqb1').children[1].innerHTML=o;xs.forEach((x,i)=>at('yqbh'+i,x,Y(surf(x))-14));
 press($('yqbs'),!M.sec);tw('yqbs',M.sec?'断面をかくす':'断面を見る');press($('yqbk'),M.kg);$('yqbto').textContent=['西が低い（急）','西が低い','水平','東が低い','東が低い（急）'][M.t+2];
 const at2=M.xs.map(x=>ashTop(x)),vis=M.xs.map((x,i)=>at2[i]<=surf(x)&&at2[i]>surf(x)-30);
 cellsV('yqbcell',[['火山灰の層の上の標高',M.xs.map((x,i)=>vis[i]?`${NM[i]} ${rd(at2[i])}m`:`${NM[i]} —`).join('　')],['地層のかたむき',M.t?(M.t>0?'東が低い':'西が低い'):'水平']]);
 put('yqbsay',`<b>火山灰の層</b>は、同じ時期に広い範囲に積もるので、はなれた地点の地層をくらべる目印（<b>かぎ層</b>）になります。地面の高さは地点ごとにちがうので、深さではなく<b>標高</b>でくらべます。${M.t?`火山灰の層の標高は、${M.t>0?'東':'西'}の地点ほど低いので、地層は<b>${M.t>0?'東':'西'}に向かって低く</b>かたむいています。`:'火山灰の層の標高がどこも同じなので、地層は<b>水平</b>です。'}`)};
$('yqbs').onclick=()=>M.sec=!M.sec;$('yqbk').onclick=()=>M.kg=!M.kg;inp('yqbt',v=>M.t=v,g.live('t'));
[0,1,2].forEach(i=>dragOn('yqb1','yqbh'+i,p=>{const x=clamp(p.x,40,580);g.hold('x'+i,x);M.xs[i]=rd(x/10)*10},null,()=>g.free('x'+i)));
animate($('yqb1'),step);
parts.column={get:()=>({xs:[...M.xs],t:M.t,sec:M.sec,kg:M.kg}),start:d=>{if(d){M.xs=[...d.xs];M.t=d.t;M.sec=d.sec;M.kg=d.kg}g.clear();M.key='';setv('yqbt',M.t,1);step(0)}};
}

/* ---- 3. 断層としゅう曲 ---- */
{
// 手を左へ動かすと押す力（f＞0）、右へ動かすと引く力（f＜0）
const X0=90,X1=530,T0=130,T1=370,NL=6,LH=(T1-T0)/NL,FT=[250,T0],FB=[370,T1],M={f:0,fold:0,key:''},g=glide(),KND=['砂','泥','れき','砂','火山灰','泥','砂','れき'];
$('yqc1').innerHTML='<defs><clipPath id="yqcL"><path d="M0 0H185L410 450H0Z"/></clipPath><clipPath id="yqcR"><path d="M185 0H620V450H410Z"/></clipPath><clipPath id="yqcB"><rect x="0" y="0" width="620" height="370"/></clipPath></defs><g></g>'+hit('yqch1',30);
const step=dt=>{const gk=g.step({f:M.f,fold:M.fold},dt);if(gk===M.key)return;M.key=gk;const f=g.V.f,fd=g.V.fold,push=f>.02,pull=f<-.02;
 let o=card('#eaf5fb')+`<rect x="10" y="${T1}" width="600" height="70" fill="#8a7a6a" opacity=".25"/>`;
 const band=(i,dx,dy)=>`<rect x="${X0-40+dx}" y="${f1(T0+i*LH+dy)}" width="${X1-X0+80}" height="${f1(LH+.5)}" fill="${PT[KND[i]]}" stroke="#6b5a45" stroke-width=".8"/>`;
 const sF=Math.max(0,f)*(1-fd),sN=Math.max(0,-f),sh=sF*70-sN*70,u=[(FT[0]-FB[0]),(FT[1]-FB[1])],L=Math.hypot(...u),dx=u[0]/L*sh,dy=u[1]/L*sh;
 if(fd>.01&&f>0){// しゅう曲：層を波の形に曲げ、横に縮める
  const A=f*fd*46,w=1-f*fd*.14,cx=310,X=x=>cx+(x-cx)*w;for(let i=0;i<NL;i++){let d='';const y0=T0+i*LH;for(let x=X0;x<=X1;x+=8)d+=(x===X0?'M':'L')+f1(X(x))+' '+f1(y0-A*Math.sin((x-X0)/(X1-X0)*Math.PI*2));for(let x=X1;x>=X0;x-=8)d+='L'+f1(X(x))+' '+f1(y0+LH-A*Math.sin((x-X0)/(X1-X0)*Math.PI*2));o+=`<path d="${d}Z" fill="${PT[KND[i]]}" stroke="#6b5a45" stroke-width=".8"/>`}
  o+=`<path d="M${f1(X(X0))} ${T0-60}V${T1}H${f1(X(X1))}V${T0-60}" fill="none" stroke="none"/>`}
 if(!(fd>.01&&f>0)||fd<.99){const op=f>0?1-fd:1;o+=`<g opacity="${f1(op)}"><g clip-path="url(#yqcB)"><g clip-path="url(#yqcL)">${Array.from({length:NL},(_,i)=>band(i,0,0)).join('')}</g><g transform="translate(${f1(dx)} ${f1(dy)})"><g clip-path="url(#yqcR)">${Array.from({length:NL+2},(_,i)=>band(i,0,0)).join('')}</g></g></g>`+(Math.abs(sh)>1?ln(FT[0]-20,FT[1]-40,FB[0],FB[1],RC,3.5):'')+`</g>`}
 // 両側の手と力の矢印
 const hx=560-f*60,lx=60+f*60;o+=hand(hx,250)+hand(lx,250);if(Math.abs(f)>.05){const L2=Math.abs(f)*60+20;if(push)o+=arw(X1+48+L2,200,X1+48,200,RC,7)+arw(X0-48-L2,200,X0-48,200,RC,7);else o+=arw(X1+28,200,X1+28+L2,200,BL,7)+arw(X0-28,200,X0-28-L2,200,BL,7)}
 o+=tx(310,60,push?(fd>.5?'押す力で、地層が曲がった（しゅう曲）':'押す力で、ずれ目の上の地層がずり上がった'):pull?'引く力で、ずれ目の上の地層がずり下がった':'力を加えてみよう',push?RC:pull?BL:'#55697a',18)+(Math.abs(sh)>8?tx(320,100,'断層',RC,16):'');
 $('yqc1').children[1].innerHTML=o;at('yqch1',hx,250);[0,1].forEach(i=>press($('yqcm'+i),M.fold===i));
 cellsV('yqccell',[['加えた力',push?'押す力':pull?'引く力':'なし'],['できたもの',push?(M.fold?'しゅう曲':'断層（逆断層）'):pull?'断層（正断層）':'なし']]);
 put('yqcsay',push?(M.fold?'地層が押されて、波のように<b>曲がる</b>ことがあります。これを<b>しゅう曲</b>といいます。':'押す力がはたらくと、ずれ目（<b>断層</b>）にそって、上側の地層が<b>ずり上がり</b>ます（逆断層）。'):pull?'引く力がはたらくと、断層にそって、上側の地層が<b>ずり下がり</b>ます（正断層）。':'地層に大きな力が長い時間はたらくと、地層がずれて<b>断層</b>ができたり、曲がって<b>しゅう曲</b>ができたりします。大きな地震は、断層がずれて起こります。')};
dragOn('yqc1','yqch1',p=>{const f=clamp((560-p.x)/60,-1,1);g.hold('f',f);M.f=f},null,()=>g.free('f'));
[0,1].forEach(i=>$('yqcm'+i).onclick=()=>M.fold=i);
animate($('yqc1'),step);
parts.fault={get:()=>({f:M.f,fold:M.fold}),start:d=>{if(d){M.f=d.f;M.fold=d.fold}g.clear();M.key='';step(0)}};
}

/* ---- 火山の形と噴火 ---- */
{
// ねばりけ v＝0（弱い）〜2（強い）。形は、たて状・円すい形・ドーム形をなめらかにつなぐ
const M={v:0,an:-1,key:''},g=glide(),CX=310,GY=330,EX=[['たてをふせたような形（かたむきがゆるやか）','比較的おだやかに、溶岩を流し出す','黒っぽい','マウナロア（ハワイ）'],['円すいの形','溶岩を流したり、爆発したりをくり返す','中間','桜島、浅間山'],['おわんをふせたような形（溶岩ドーム）','激しく爆発する（火山灰や火山弾をふき出す）','白っぽい','昭和新山、雲仙普賢岳']];
const P=[d=>80*Math.max(0,1-(d/270)**1.6),d=>200*Math.max(0,1-d/215)**1.7,d=>125*Math.sqrt(Math.max(0,1-(d/95)**2))];
const hgt=(v,d)=>{const i=Math.min(1,Math.floor(v)),t=v-i;return P[i](d)*(1-t)+P[i+1](d)*t},mixC=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((x,i)=>Math.round(x+(B[i]-x)*t).toString(16).padStart(2,'0')).join('')};
let ash=[],bombs=[];
$('yqd1').innerHTML='<g></g>';
const step=dt=>{if(M.an>=0){M.an+=dt/4;if(M.an>=1)M.an=-1}const gk=g.step({v:M.v},dt),k=[gk,M.an.toFixed(3)].join();if(k===M.key)return;M.key=k;const v=g.V.v,t=v/2,an=M.an,H=hgt(v,0);
 let o=card('#eaf5fb')+`<rect x="0" y="${GY}" width="620" height="120" fill="#a8977f"/><rect y="${GY}" width="620" height="120" rx="18" fill="#a8977f"/>`;
 // マグマだまりと通り道
 const mc=mixC('#c4301a','#f0a040',t);o+=`<ellipse cx="${CX}" cy="410" rx="120" ry="28" fill="${mc}" opacity=".9"/>`+`<path d="M${CX-7} 400V${f1(GY-H+6)}H${CX+7}V400Z" fill="${mc}"/>`+tx(CX+130,420,'マグマ','#fff',14,'start').replace('stroke:#fff','stroke:#7a3a1a');
 // 山の形
 let d=`M10 ${GY}`;for(let x=10;x<=610;x+=5)d+=`L${x} ${f1(GY-hgt(v,Math.abs(x-CX)))}`;o+=`<path d="${d}L610 ${GY}Z" fill="${mixC('#4a4440','#c9c0b2',t)}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`+`<path d="M${CX-7} 400V${f1(GY-hgt(v,7)-1)}H${CX+7}V400Z" fill="${mc}"/>`;
 if(an>=0){const w0=Math.max(0,1-v),w2=Math.max(0,v-1),flow=1-w2*.85;
  // 溶岩が流れる（ねばりけが弱いほど遠くまで）
  if(flow>.1){const R=(v<1?250:200)*flow*Math.min(1,an*1.6);for(const s of[-1,1]){let q=`M${CX} ${f1(GY-H)}`;for(let dd=0;dd<=R;dd+=6){const x=CX+s*dd;q+=`L${f1(x)} ${f1(GY-hgt(v,dd)+3)}`}o+=`<path d="${q}" fill="none" stroke="#ff6a1a" stroke-width="${f1(9*flow+3)}" stroke-linecap="round" opacity=".95"/><path d="${q}" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`}}
  // 火山灰と火山弾（ねばりけが強いほど激しい）
  const ex=Math.min(1,.15+v*.45);ash.forEach(p=>{const tt=an-p.t0;if(tt<0)return;const r=p.r*(.4+tt*2.2)*ex,y=GY-H-tt*p.v*ex*260;o+=`<circle cx="${f1(CX+p.dx*tt*ex*160)}" cy="${f1(y)}" r="${f1(r)}" fill="${p.c}" opacity="${f1(Math.max(0,.85-tt*.5)*ex)}"/>`});
  if(v>.6)bombs.forEach(b=>{const tt=an*2.4-b.t0;if(tt<0||tt>1.4)return;const x=CX+b.vx*tt*(v/2),y=GY-H-(b.vy*tt-160*tt*tt)*(v/2);o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="#5a4a40"/>`})}
 o+=tx(CX,40,an>=0?(v<.6?'溶岩が、山の斜面を流れていく':v<1.4?'溶岩を流しながら、爆発もする':'激しく爆発して、火山灰や火山弾がふき出す'):'','#7a3a1a',17);
 $('yqd1').firstChild.innerHTML=o;[0,1,2].forEach(i=>press($('yqdv'+i),M.v===i));tw('yqdgo',an>=0?'噴火中…':'噴火させる');
 const E=EX[M.v];put('yqdtab',[['火山の形',E[0]],['噴火のようす',E[1]],['溶岩・岩石の色',E[2]],['例',E[3]]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join(''));
 put('yqdsay',`マグマの<b>ねばりけ</b>が${['弱い','中くらいの','強い'][M.v]}火山です。ねばりけが<b>弱い</b>マグマは流れやすく、溶岩が広がって<b>なだらか</b>な形に、<b>強い</b>マグマは流れにくく、盛り上がった形になり、ガスがぬけにくいので<b>激しく爆発</b>します。ねばりけが強いほど、溶岩や岩石は<b>白っぽく</b>なります。`)};
$('yqdgo').onclick=()=>{if(M.an>=0)return;M.an=0;ash=Array.from({length:26},(_,i)=>({t0:i*.02,r:10+Math.random()*16,dx:(Math.random()-.5)*1.4,v:.6+Math.random()*.6,c:['#6b6460','#8a8480','#a39d98'][i%3]}));bombs=Array.from({length:14},(_,i)=>({t0:Math.random()*.6,vx:(Math.random()-.5)*420,vy:220+Math.random()*160}))};
[0,1,2].forEach(i=>$('yqdv'+i).onclick=()=>{if(M.an<0)M.v=i});
animate($('yqd1'),step);
parts.volcano={get:()=>({v:M.v}),start:d=>{if(d)M.v=d.v;M.an=-1;g.clear();M.key='';step(0)}};
}

/* ---- 火成岩のでき方 ---- */
{
// 見える範囲（顕微鏡で見たようす）の中に結晶の種をまき、ボロノイ分割の形で結晶を育てる
const VX=30,VY=56,VS=340,M={p:0,c:0,an:0,key:''},RN=[['花こう岩','閃緑岩','はんれい岩'],['流紋岩','安山岩','玄武岩']],DK=[.15,.4,.7];
// 石基の色（白っぽい・中間・黒っぽい）と、有色の鉱物の色（緑は黒っぽい岩石だけ）
const GM=[['#efebe2','#e3ddd2','#f6f3ec'],['#a8a39b','#98938b','#b6b0a7'],['#56514c','#484340','#625c56']],GB=['#e2dcd0','#989289','#4c4743'],DKC=[['#2e2a28','#3a3533','#252220'],['#2e2a28','#3a3533','#4a4642'],['#2e2a28','#3d4a35','#4c5a3a']];
let rs=1;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const cell=(S,i)=>{let P=[[VX,VY],[VX+VS,VY],[VX+VS,VY+VS],[VX,VY+VS]];const[a,b]=S[i];for(let j=0;j<S.length&&P.length;j++){if(j===i)continue;const[c,d]=S[j];if(Math.abs(c-a)>160||Math.abs(d-b)>160)continue;const nx=c-a,ny=d-b,mx=(a+c)/2,my=(b+d)/2,f=([x,y])=>(x-mx)*nx+(y-my)*ny,Q=[];
 for(let k=0;k<P.length;k++){const p=P[k],q=P[(k+1)%P.length],fp=f(p),fq=f(q);if(fp<=0)Q.push(p);if(fp*fq<0){const t=fp/(fp-fq);Q.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}P=Q}return P};
// 結晶のデータを作る：mode 0 は大きな結晶だけ、mode 1 は斑晶と小さな結晶
const build=(p,c)=>{rs=7+p*13+c*101;const X=[];if(!p){for(let i=0;i<24;i++)X.push({s:[VX+rnd()*VS,VY+rnd()*VS],t0:rnd()*.35,max:1})}
 else{for(let i=0;i<170;i++)X.push({s:[VX+rnd()*VS,VY+rnd()*VS],t0:.05+rnd()*.15,max:.42+rnd()*.12})}
 const S=X.map(x=>x.s);X.forEach((x,i)=>{x.P=cell(S,i);x.dark=rnd()<DK[c];const i3=Math.floor(rnd()*3);x.col=p?GM[c][i3]:x.dark?DKC[c][i3]:['#f4f1ea','#dcd8d2','#efe2d6'][i3]});
 let ph=[];if(p){for(let i=0;i<8;i++){const cx=VX+30+rnd()*(VS-60),cy=VY+30+rnd()*(VS-60),r=20+rnd()*16,n=6,a0=rnd();const dark=rnd()<DK[c];ph.push({P:Array.from({length:n},(_,k)=>{const a=a0+k/n*Math.PI*2;return[cx+Math.cos(a)*r*(k%2?.8:1.15),cy+Math.sin(a)*r*(k%2?.85:1)]}),col:dark?(c===2?'#1d1a18':'#2e2a28'):(c===0?'#c9d3d8':'#f4f1ea'),dark,cx,cy})}}return{X,ph}};
let D=build(0,0);
$('yqe1').innerHTML='<defs><clipPath id="yqeV"><rect x="30" y="56" width="340" height="340" rx="12"/></clipPath></defs><g></g>';
const step=dt=>{if(M.an>0&&M.an<1)M.an=Math.min(1,M.an+dt/(M.p?1.6:3.2));const k=[M.p,M.c,M.an.toFixed(3),M.an%1===0].join();if(k===M.key)return;M.key=k;const an=M.an;
 let o=card('#eaf5fb')+`<rect x="${VX}" y="${VY}" width="${VS}" height="${VS}" rx="12" fill="${an>0&&M.p?GB[M.c]:'#e85a2a'}"/>`;
 if(M.p&&an>0)o+=`<rect x="${VX}" y="${VY}" width="${VS}" height="${VS}" rx="12" fill="#e85a2a" opacity="${f1(Math.max(0,1-an*1.4))}"/>`;
 let q='';D.X.forEach(x=>{const f=clamp((an-x.t0)/(M.p?.35:.6),0,1)*x.max;if(f<=0)return;const[a,b]=x.s;q+=`<path d="M${x.P.map(([u,w])=>`${f1(a+(u-a)*f)} ${f1(b+(w-b)*f)}`).join('L')}Z" fill="${x.col}" stroke="#6b6460" stroke-width=".8"/>`});
 if(M.p)D.ph.forEach(p=>q+=`<path d="M${p.P.map(v=>v.map(f1).join(' ')).join('L')}Z" fill="${p.col}" stroke="#4a4440" stroke-width="1.6"/>`);
 o+=`<g clip-path="url(#yqeV)">${q}</g><rect x="${VX}" y="${VY}" width="${VS}" height="${VS}" rx="12" fill="none" stroke="${INK}" stroke-width="3"/>`+tx(VX+VS/2,40,'岩石を拡大したようす',INK,15);
 if(M.p&&an>=1){const h=D.ph.reduce((a,b)=>b.cx-Math.abs(b.cy-110)*.8>a.cx-Math.abs(a.cy-110)*.8?b:a);const hi=h.cy<112,lh=hi?VY+14:VY+88,lg=hi?VY+88:VY+14;let gy=lg;for(let y=hi?VY+70:VY+16;y<VY+200;y+=6)if(D.ph.every(q=>Math.hypot(q.cx-(VX+VS-14),q.cy-y)>48)){gy=y;break}const pt=(x,y,ty,s)=>`<path d="M${f1(x)} ${f1(y)}L${VX+VS+28} ${ty}" stroke="#fff" stroke-width="5"/>`+ln(x,y,VX+VS+28,ty,'#33475a',2.5)+`<circle cx="${f1(x)}" cy="${f1(y)}" r="4.5" fill="#33475a" stroke="#fff" stroke-width="1.5"/>`+tx(VX+VS+32,ty+5,s,'#33475a',15,'start');o+=pt(h.cx,h.cy,lh,'斑晶')+pt(VX+VS-14,gy,lg,'石基')}
 // 右：冷える場所
 const RX=430;o+=`<rect x="${RX-30}" y="250" width="200" height="150" fill="#a8977f"/>`+`<path d="M${RX-30} 250L${RX+50} 190L${RX+80} 186L${RX+170} 250Z" fill="#6b625a"/>`+`<ellipse cx="${RX+65}" cy="376" rx="60" ry="16" fill="#e85a2a"/>`+`<path d="M${RX+60} 370V188H${RX+70}V370Z" fill="#e85a2a"/>`;
 const my=M.p?205:372;o+=`<circle cx="${RX+65}" cy="${my}" r="15" fill="none" stroke="${RC}" stroke-width="4"/>`+tx(RX+92,my+5,M.p?'地表付近':'地下深く',RC,14,'start')+tx(RX+70,170,'冷える場所','#55697a',13);
 $('yqe1').children[1].innerHTML=o;[0,1].forEach(i=>press($('yqep'+i),M.p===i));[0,1,2].forEach(i=>press($('yqec'+i),M.c===i));tw('yqego',an>0&&an<1?'冷えている…':an>=1?'もう一度':'冷やす');
 put('yqetab',[['でき方',M.p?'地表付近で、急に冷えた':'地下深くで、ゆっくり冷えた'],['つくり',an<1?'（冷やしてみよう）':M.p?'斑状組織（斑晶と石基）':'等粒状組織'],['岩石の名前',an<1?'—':`${M.p?'火山岩':'深成岩'}：${RN[M.p][M.c]}`]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join(''));
 put('yqesay',an<1?'マグマが冷えて固まると、鉱物の<b>結晶</b>ができます。冷える場所によって、結晶の大きさがどう変わるかな？':M.p?'マグマが地表付近で<b>急に</b>冷えると、結晶が大きく育つ時間がありません。地下でできていた大きな結晶（<b>斑晶</b>）のまわりを、小さな結晶やガラス（<b>石基</b>）がうめた<b>斑状組織</b>になります。このような岩石を<b>火山岩</b>といいます。':'マグマが地下深くで<b>ゆっくり</b>冷えると、結晶が大きく育ち、同じくらいの大きさの結晶がならんだ<b>等粒状組織</b>になります。このような岩石を<b>深成岩</b>といいます。')};
$('yqego').onclick=()=>{if(M.an>0&&M.an<1)return;M.an=.0001};
[0,1].forEach(i=>$('yqep'+i).onclick=()=>{if(M.p!==i){M.p=i;D=build(M.p,M.c);M.an=0}});[0,1,2].forEach(i=>$('yqec'+i).onclick=()=>{if(M.c!==i){M.c=i;D=build(M.p,M.c);M.an=0}});
animate($('yqe1'),step);
parts.igneous={get:()=>({p:M.p,cm:M.c}),start:d=>{if(d){M.p=d.p;M.c=d.cm}D=build(M.p,M.c);M.an=0;M.key='';step(0)}};
}

/* ---- 化石の分類 ---- */
{
const IC={
 サンゴ:`<path d="M0 22V4M0 10L-14 -8M0 4L12 -14M-14 -8L-20 -18M-14 -8L-6 -20M12 -14L20 -22M12 -14L4 -22" stroke="#e8846a" stroke-width="5" stroke-linecap="round" fill="none"/>`,
 シジミ:`<path d="M-22 10Q0 -26 22 10Q0 18 -22 10Z" fill="#7a6248" stroke="${INK}" stroke-width="2"/><path d="M-14 6Q0 -14 14 6M-8 8Q0 -4 8 8" fill="none" stroke="#b49a7a" stroke-width="1.6"/>`,
 ホタテガイ:`<path d="M0 16L-24 -8Q0 -26 24 -8Z" fill="#e8c8a0" stroke="${INK}" stroke-width="2"/><path d="M0 16L-14 -16M0 16L-5 -20M0 16L5 -20M0 16L14 -16" stroke="#b08860" stroke-width="1.6"/><rect x="-8" y="14" width="16" height="6" fill="#e8c8a0" stroke="${INK}" stroke-width="1.6"/>`,
 ブナ:`<path d="M-24 4Q-4 -20 24 -2Q2 22 -24 4Z" fill="#8fbf6a" stroke="${INK}" stroke-width="2"/><path d="M-24 4L24 -2M-12 2L-6 -8M-2 0L4 -10M8 -1L14 -9M-12 4L-6 12M-2 2L4 12M8 1L13 9" stroke="#4f7a32" stroke-width="1.5"/>`,
 三葉虫:`<ellipse rx="16" ry="22" fill="#8a8078" stroke="${INK}" stroke-width="2"/><path d="M-6 -20V20M6 -20V20M-15 -10H15M-16 -2H16M-15 6H15M-12 14H12" stroke="#5a524a" stroke-width="1.6"/><path d="M-16 -14Q0 -30 16 -14" fill="#a39a90" stroke="${INK}" stroke-width="2"/>`,
 フズリナ:`<ellipse rx="25" ry="9" fill="#d8cfc0" stroke="${INK}" stroke-width="2"/><path d="M-16 -7V7M-8 -9V9M0 -9V9M8 -9V9M16 -7V7" stroke="#9a8f80" stroke-width="1.4"/>`,
 アンモナイト:`<circle r="22" fill="#c9a77a" stroke="${INK}" stroke-width="2"/><path d="M0 0m-14 0a14 14 0 1 1 14 14a9 9 0 1 1 -9 -9a5 5 0 1 1 5 5" fill="none" stroke="#7a5a3a" stroke-width="2.2"/>`,
 恐竜:`<path d="M-24 -6a7 7 0 1 1 8 -8L16 -8a7 7 0 1 1 8 8a7 7 0 1 1 -8 8L-16 8a7 7 0 1 1 -8 -8Z" fill="#f0e6d2" stroke="${INK}" stroke-width="2"/>`,
 ビカリア:`<path d="M-8 22L0 -24L8 22Z" fill="#a8906e" stroke="${INK}" stroke-width="2"/><path d="M-6 14L6 10M-5 6L5 2M-3 -2L4 -6M-2 -10L2 -13" stroke="#6b5440" stroke-width="1.6"/>`,
 ナウマンゾウ:`<path d="M-24 14Q-6 -22 22 -16Q6 -12 -12 16Z" fill="#f2ead8" stroke="${INK}" stroke-width="2"/>`};
const CD=[{nm:'サンゴ',k:0,env:0,info:'あたたかくて浅い海だった'},{nm:'シジミ',k:0,env:1,info:'河口や湖だった'},{nm:'ホタテガイ',k:0,env:2,info:'冷たい海だった'},{nm:'ブナ',k:0,env:3,info:'やや寒い地方の陸地だった'},
 {nm:'三葉虫',k:1,era:0,info:'古生代の地層'},{nm:'フズリナ',k:1,era:0,info:'古生代の地層'},{nm:'アンモナイト',k:1,era:1,info:'中生代の地層'},{nm:'恐竜',k:1,era:1,info:'中生代の地層'},{nm:'ビカリア',k:1,era:2,info:'新生代の地層'},{nm:'ナウマンゾウ',k:1,era:2,info:'新生代の地層'}];
const MODES=[{bins:['示相化石','示準化石'],sub:['環境が分かる','時代が分かる'],cards:CD.map((c,i)=>i),ans:c=>c.k},{bins:['古生代','中生代','新生代'],sub:['約5億4千万〜2億5千万年前','約2億5千万〜6600万年前','約6600万年前〜'],cards:[4,5,6,7,8,9],ans:c=>c.era},{bins:['あたたかく浅い海','河口や湖','冷たい海','やや寒い陸地'],sub:['','','',''],cards:[0,1,2,3],ans:c=>c.env}];
const M={m:0,pl:{},dr:-1,dx:0,dy:0,msg:'',last:-1,ord:[],key:''},CW=104,CH=84,BY=268;
const mix=()=>{const a=[...MODES[M.m].cards];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}M.ord=a};
$('yqf1').innerHTML='<g></g>'+CD.map((c,i)=>`<rect id="yqfc${i}" width="${CW}" height="${CH}" rx="10" fill="transparent" class="grab"/>`).join('');
const home=j=>{const L=MODES[M.m].cards,n=L.length,row=n>5?2:1,per=Math.ceil(n/row),r=Math.floor(j/per),c=j%per,w=per*(CW+12)-12;return[310-w/2+c*(CW+12),22+r*(CH+12)]};
const binR=b=>{const n=MODES[M.m].bins.length,w=(600-(n-1)*10)/n;return[10+b*(w+10),BY,w,172]};
const cardG=(i,x,y,s=1,op=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" opacity="${op}"><rect width="${CW}" height="${CH}" rx="10" fill="#fffdf6" stroke="${INK}" stroke-width="2.5"/><g transform="translate(${CW/2} 34)">${IC[CD[i].nm]}</g>${tx(CW/2,74,CD[i].nm,INK,13)}</g>`;
const step=dt=>{if(!M.ord.length||!M.ord.every(i=>MODES[M.m].cards.includes(i)))mix();const k=[M.m,M.ord.join(),JSON.stringify(M.pl),M.dr,M.dx.toFixed(0),M.dy.toFixed(0),M.msg].join();if(k===M.key)return;M.key=k;const Md=MODES[M.m];
 let o=card('#f6f3ea');Md.bins.forEach((b,j)=>{const[x,y,w,h]=binR(j);o+=`<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${h}" rx="12" fill="#fff" stroke="#b9cbd5" stroke-width="2.5" stroke-dasharray="7 5"/>`+tx(x+w/2,y+24,b,'#33475a',Md.bins.length>3?14:17)+(Md.sub[j]?tx(x+w/2,y+44,Md.sub[j],'#6b7f8a',11):'')});
 // 箱に入った化石
 const inBin={};Md.cards.forEach(i=>{if(M.pl[i]!==undefined){(inBin[M.pl[i]]=inBin[M.pl[i]]||[]).push(i)}});
 Object.entries(inBin).forEach(([b,L])=>{const[x,y,w]=binR(+b),s=.62,per=Math.max(1,Math.floor((w-8)/(CW*s+6)));L.forEach((i,n)=>{o+=cardG(i,x+6+(n%per)*(CW*s+6),y+52+Math.floor(n/per)*(CH*s+6),s)})});
 M.ord.forEach((i,j)=>{if(M.pl[i]!==undefined||i===M.dr)return;const[x,y]=home(j);o+=cardG(i,x,y)});
 if(M.dr>=0)o+=cardG(M.dr,M.dx-CW/2,M.dy-CH/2,1.05);
 $('yqf1').firstChild.innerHTML=o;
 CD.forEach((c,i)=>{const e=$('yqfc'+i),j=M.ord.indexOf(i);if(j<0||M.pl[i]!==undefined){e.setAttribute('x',-999);return}const[x,y]=i===M.dr?[M.dx-CW/2,M.dy-CH/2]:home(j);e.setAttribute('x',f1(x));e.setAttribute('y',f1(y))});
 [0,1,2].forEach(i=>press($('yqfm'+i),M.m===i));const ok=Md.cards.filter(i=>M.pl[i]!==undefined).length;
 put('yqfcell',`<div>入れた数<b>${ok} / ${Md.cards.length}</b></div><div>${M.last>=0?CD[M.last].nm:'化石'}から分かること<b>${M.last>=0?CD[M.last].info:'—'}</b></div>`);
 put('yqfsay',M.msg||(ok===Md.cards.length?'全部できました！ 分け方を変えてみよう。':M.m===0?'<b>示相化石</b>は、限られた環境にしか住めない生物の化石で、地層ができた当時の<b>環境</b>が分かります。<b>示準化石</b>は、広い範囲で短い期間だけ栄えた生物の化石で、地層ができた<b>時代</b>が分かります。':M.m===1?'示準化石を、その生物が栄えた<b>時代</b>（地質年代）に分けよう。':'示相化石を、その生物が住んでいた<b>環境</b>に分けよう。'))};
CD.forEach((c,i)=>dragOn('yqf1','yqfc'+i,p=>{M.dx=p.x;M.dy=p.y},p=>{M.dr=i;M.dx=p.x;M.dy=p.y;M.msg=''},()=>{const Md=MODES[M.m],b=Md.bins.findIndex((_,j)=>{const[x,y,w,h]=binR(j);return M.dx>x&&M.dx<x+w&&M.dy>y-30&&M.dy<y+h});
 if(b>=0){if(Md.ans(CD[i])===b){M.pl[i]=b;M.last=i;M.msg=`<b>正解！</b> ${CD[i].nm}の化石があると、${CD[i].info}ことが分かります。`}else M.msg=`<b>ちがうよ。</b> ${M.m===0?(CD[i].k?'この化石は、生物が生きていた時代が分かる化石です。':'この化石は、当時の環境が分かる化石です。'):M.m===1?'その生物が栄えた時代を考えてみよう。':'その生物が住んでいる場所を考えてみよう。'}`}M.dr=-1}));
[0,1,2].forEach(i=>$('yqfm'+i).onclick=()=>{M.m=i;M.pl={};M.msg='';M.last=-1;mix()});$('yqfr').onclick=()=>{M.pl={};M.msg='';M.last=-1;mix()};
animate($('yqf1'),step);
parts.fossil={get:()=>({m:M.m,pl:{...M.pl}}),start:d=>{if(d){M.m=d.m;M.pl={...d.pl}}mix();M.dr=-1;M.msg='';M.last=-1;M.key='';step(0)}};
}

/* ---- 流れる水のはたらき ---- */
{
// v＝0：上から見た地形（時間 T で、扇状地・曲流・三日月湖・三角州ができる）。v＝1：横から見た、けずる・運ぶ・積もらせる
const M={v:0,r:1,on:false,T:0,play:false,key:''},FR=[.6,1,1.6],MOUTH=470,SEA=332,CR={れき:.8,砂:.3,泥:.08},PC={れき:'#b88a52',砂:'#e8c860',泥:'#8f857a'},PR={れき:5,砂:3,泥:2},g=glide();
const bed0=x=>x<230?120+(x-20)*.86:x<MOUTH?300.6+(x-230)*.17:341+(x-MOUTH)*.35;
let P=[],pile={},cut=0,acc=0,t0=0;
const spd=(x,F)=>x<230?F:x<MOUTH?F*.45:F*.45*Math.exp(-(x-MOUTH)/60);
const bed=x=>{const k=Math.round(x/6);return bed0(x)+(x<200&&x>30?cut*Math.sin((x-30)/170*Math.PI):0)-(pile[k]||0)};
$('yqg1').innerHTML='<g></g>';
const reset=()=>{P=[];pile={};cut=0;acc=0;M.on=false;M.T=0;M.play=false;setv('yqgt',0,1)};
// 上から見た川の中心線（s：0＝山のふもと、1＝海岸）。曲がり方は時間とともに大きくなる
const FY=118,CY=372,NP=300,MY=FY+92; // 曲流は、扇状地より下の平野で
// 曲流の形（サイン曲線で向きが変わる川）。w は曲がり方の大きさ（ラジアン）
const meander=w=>{let x=0,y=0;const P=[[0,0]];for(let i=1;i<=NP;i++){const t=w*Math.sin(2*Math.PI*i/NP*3);x+=Math.sin(t)/NP;y+=Math.cos(t)/NP;P.push([x,y])}const f=(CY-MY)/P[NP][1],xm=Math.max(...P.map(p=>p[0]))/2;
 return[[310,FY],...P.map(([x,y],i)=>{const s=i/NP,b=Math.min(1,s*6,(1-s)*6);return[310+(x-xm*b)*f*2.6,MY+y*f]})]};
const neck=P=>{const L=Math.round(NP/3)+1;let best=[1e9,0,0];for(let a=L;a<L+L/2;a++)for(let b=a+Math.round(L/4);b<2*L;b++){const d=Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1]);if(d<best[0])best=[d,a,b]}return best};
const cl=(s,A)=>meander(A)[Math.round(s*NP)];
const birds=T=>{const W=(15+55*clamp(T/.5,0,1))*Math.PI/180,P=meander(W),fa=clamp((T-.5)/.2,0,1),cutoff=T>=.7,fan=clamp(T/.35,0,1)*105,del=clamp((T-.15)/.85,0,1)*78,path=L=>'M'+L.map(p=>p.map(f1).join(' ')).join('L');
 let o=`<rect width="620" height="450" rx="18" fill="#cfe9f6"/>`+`<path d="M0 ${CY}H620V450H0Z" fill="#7cc4e8"/>`+`<path d="M0 0H620V${CY}H0Z" fill="#bfdc9c"/>`;
 const end=P[NP];if(del>1){o+=`<path d="M${f1(end[0]-del*1.3)} ${CY}Q${f1(end[0])} ${f1(CY+del*1.25)} ${f1(end[0]+del*1.3)} ${CY}Z" fill="#e6d49a" stroke="#c9b070" stroke-width="2"/>`;for(const k of[-1,0,1])o+=`<path d="M${f1(end[0])} ${CY}Q${f1(end[0]+k*del*.5)} ${f1(CY+del*.5)} ${f1(end[0]+k*del*.9)} ${f1(CY+del*1.05)}" fill="none" stroke="#3b8fc0" stroke-width="3"/>`}
 o+=`<path d="M0 0H620V${FY-14}Q470 ${FY+10} 330 ${FY-6}L310 ${FY}L290 ${FY-6}Q150 ${FY+10} 0 ${FY-14}Z" fill="#8fa77a"/>`;for(let i=0;i<9;i++){const x=40+i*68;o+=`<path d="M${x-30} ${FY-18}L${x} ${30+(i%3)*14}L${x+30} ${FY-18}" fill="none" stroke="#6f8a5a" stroke-width="3"/>`}
 o+=`<path d="M300 6Q306 60 310 ${FY}" fill="none" stroke="#3b8fc0" stroke-width="5"/>`+tx(250,30,'山地（V字谷）','#33475a',14,'end');
 if(fan>1){o+=`<path d="M310 ${FY}L${f1(310-fan)} ${f1(FY+fan*.55)}Q310 ${f1(FY+fan*1.05)} ${f1(310+fan)} ${f1(FY+fan*.55)}Z" fill="#e0c58e" stroke="#c9a86a" stroke-width="2"/>`;for(const k of[-.6,-.2,.25,.6])o+=`<path d="M310 ${FY}Q${f1(310+k*fan*.5)} ${f1(FY+fan*.35)} ${f1(310+k*fan*.85)} ${f1(FY+fan*.75)}" fill="none" stroke="#7fb6d6" stroke-width="2"/>`}
 // 川。大雨で川があふれ、曲がった所をまっすぐつらぬく新しい流れができる。とり残された曲がりが三日月湖になる
 const X=[];for(let i=2;i<P.length-2;i++)if((P[i][0]-310)*(P[i+1][0]-310)<0)X.push(i);const i0=X[0],i1=X.at(-1);
 if(fa>0&&fa<1){const fl=Math.sin(fa*Math.PI);o+=`<path d="${path(P.slice(1))}" fill="none" stroke="#5aa8d8" stroke-width="${f1(9+fl*40)}" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(.2+fl*.35)}"/>`;for(let i=0;i<40;i++){const x=(i*97+fa*900)%620,y=(i*53+fa*1400)%440;o+=ln(x,y,x-5,y+14,'#6aa0c8',1.6,'opacity=".7"')}}
 if(cutoff){const OX=9;const age=clamp((T-.7)/.3,0,1);for(let k=0;k+1<X.length;k++){const L=P.slice(X[k]+3,X[k+1]-2).filter((p,i,a)=>{const m=Math.max(...a.map(q=>Math.abs(q[0]-310)));return m>16&&Math.abs(p[0]-310)>m*.42}).map(p=>[p[0]+Math.sign(p[0]-310)*OX,p[1]]);if(L.length>4)o+=`<path d="${path(L)}" fill="none" stroke="${age>.4?'#6aa8c8':'#3b8fc0'}" stroke-width="${f1(9-age*3)}" stroke-linecap="round"/>`}
  o+=`<path d="${path([...P.slice(0,i0+1),...P.slice(i1)])}" fill="none" stroke="#3b8fc0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;{let best=null;for(let k=0;k+1<X.length;k++){const m=P[Math.round((X[k]+X[k+1])/2)];if(m[0]>310&&(!best||Math.abs(m[1]-250)<Math.abs(best[1]-250)))best=m}if(best)o+=ln(best[0]+OX+7,best[1],best[0]+OX+46,best[1]-18,BL,1.8)+tx(best[0]+OX+50,best[1]-14,'三日月湖',BL,16,'start')}}
 else{o+=`<path d="${path(P)}" fill="none" stroke="#3b8fc0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(fa>.3){const k=clamp((fa-.3)/.6,0,1),A=P[i0],B=P[i1];o+=ln(A[0],A[1],A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,'#2f7fb0',10)+tx(A[0]+14,A[1]+(B[1]-A[1])*k*.5,'新しい流れ',BL,14,'start')}}
 if(fa>0&&fa<1)o+=tx(310,60,'大雨で川があふれた！','#1f5f9a',20);
 if(W>.7&&!cutoff){const i=Math.round(NP/12)+NP/3*2,[x,y]=P[i],r=x>310?1:-1;o+=tx(x+r*14,y-16,'外側：速い→けずる',RC,12,r>0?'start':'end')+tx(x-r*22,y+26,'内側：おそい→積もる','#8a6a3a',12,r>0?'end':'start')}
 if(fan>40)o+=tx(310-fan-8,FY+fan*.5,'扇状地','#7a5a2a',15,'end');if(del>20)o+=tx(end[0]+del*1.3+10,CY+20,'三角州','#7a5a2a',15,'start');o+=tx(600,CY+60,'海',BL,15,'end')+tx(24,250,'平野','#4f7a32',15,'start');
 return o};
const step=dt=>{const F=FR[M.r];
 if(M.v===0){if(M.play){M.T=Math.min(1,M.T+dt/14);if(M.T>=1)M.play=false}const gk=g.step({T:M.T},dt),k=['b',gk,M.play].join();if(k===M.key)return;M.key=k;const T=g.V.T;
  $('yqg1').firstChild.innerHTML=birds(T);setv('yqgt',M.T*100,M.play);$('yqgto').textContent=T<.02?'はじめ':T>.98?'長い年月のあと':'時間がたつ…';
  [0,1].forEach(i=>press($('yqgv'+i),M.v===i));tw('yqggo',M.play?'止める':M.T>=1?'もう一度はじめから':'時間を進める');$('yqgtw').style.display='';$('yqgrw').style.display='none';$('yqgc').style.display='none';
  put('yqgp','時間を進めて、川のまわりの地形がどう変わるか見よう。');
  cellsV('yqgcell',[['できた地形',[T>.12?'扇状地':'',T>.3?'曲流':'',T>=.7?'三日月湖':'',T>.3?'三角州':''].filter(Boolean).join('・')||'まだない'],['川のようす',T<.15?'ほぼまっすぐ':T<.5?'曲がってきた':T<.7?'大雨であふれている':'新しい流れ（まっすぐ）']]);
  put('yqgsay',T>=.5&&T<.7?'大雨で水がふえると、川があふれます。曲がった首の部分がけずられて、<b>新しい流れ</b>ができていきます。':T>=.7?'大雨のとき、あふれた水が曲がった所をまっすぐつらぬいて<b>新しい流れ</b>ができました。とり残された曲がりの部分が<b>三日月湖</b>です。流れる水は、<b>けずる（侵食）・運ぶ（運搬）・積もらせる（堆積）</b>のはたらきで、地形をつくります。':T<.15?'山から平野に出る所では、流れが急にゆるやかになり、土砂が積もり始めます。':T<.5?'山のふもとには、土砂が扇のように積もった<b>扇状地</b>ができます。平野では、川の曲がった所の<b>外側</b>は流れが速くてけずられ、<b>内側</b>には土砂が積もるので、川はだんだん大きく曲がっていきます。河口には<b>三角州</b>ができます。':'');return}
 if(M.on){acc+=dt*F*10;while(acc>1){acc--;const nm=['れき','砂','泥'][Math.floor(Math.random()*3)];P.push({x:40+Math.random()*150,nm,mv:true})}cut=Math.min(26,cut+dt*F*F*.5);
  for(const p of P){if(!p.mv)continue;const v=spd(p.x,F);if(v<CR[p.nm]&&p.x>60){p.mv=false;const kk=Math.round(p.x/6),sea=p.x>MOUTH,w=sea?9:3,cap=sea?6:9;for(let j=-w;j<=w;j++){const q=kk+j;pile[q]=Math.min(cap,(pile[q]||0)+PR[p.nm]*(sea?.022:.06)*(1-Math.abs(j)/(w+1)))}p.y=bed(p.x)}else p.x+=Math.max(24,v*170)*dt;if(p.x>610){p.mv=false;p.gone=true}}
  P=P.filter(p=>!p.gone);if(P.length>700)P=P.filter((p,i)=>p.mv||i>150);t0+=dt}
 const k=['s',M.r,M.on,P.length,cut.toFixed(1),M.on?t0.toFixed(2):0].join();if(k===M.key)return;M.key=k;
 let o=card('#eaf5fb');let d='M0 450L0 '+f1(bed(1));for(let x=0;x<=620;x+=6)d+=`L${x} ${f1(bed(x))}`;o+=`<path d="${d}L620 450Z" fill="#9c8a73"/>`;
 {let u='',l='';for(let x=0;x<=620;x+=6){const b0=bed0(x)+(x<200&&x>30?cut*Math.sin((x-30)/170*Math.PI):0);u+=(u?'L':'M')+x+' '+f1(bed(x));l='L'+x+' '+f1(b0)+l}o+=`<path d="${u}${l}Z" fill="#d9c08a" stroke="#b09a6a" stroke-width="1"/>`}
 o+=`<path d="M${MOUTH} ${SEA}H620V450H${MOUTH}Z" fill="#7cc4e8" opacity=".5"/>`+ln(MOUTH,SEA,620,SEA,'#3b8fc0',2.5)+tx(604,SEA-10,'海','#3b6f8f',15,'end');
 if(M.on){let w='';for(let x=20;x<=MOUTH;x+=6)w+=(x===20?'M':'L')+x+' '+f1(bed(x)-3-FR[M.r]*3);o+=`<path d="${w}" fill="none" stroke="#3b8fc0" stroke-width="${f1(4+FR[M.r]*4)}" stroke-linecap="round" opacity=".75"/>`}
 for(const p of P){const y=p.mv?bed(p.x)-4:p.y-2;o+=`<circle cx="${f1(p.x)}" cy="${f1(y)}" r="${PR[p.nm]}" fill="${PC[p.nm]}" stroke="#5a4a3a" stroke-width=".6"/>`}
 o+=tx(110,90,'上流：流れが速い',INK,14)+tx(110,108,'けずる（侵食）',RC,15)+tx(350,265,'中流〜下流：運ぶ（運搬）',BL,15)+tx(605,420,'河口・海：積もらせる（堆積）',GR,14,'end');
 if(cut>4)o+=tx(120,bed(115)+24,`川底が ${n1(cut/4)}m けずられた`,'#7a3a1a',12);
 $('yqg1').firstChild.innerHTML=o;[0,1,2].forEach(i=>press($('yqgr'+i),M.r===i));[0,1].forEach(i=>press($('yqgv'+i),M.v===i));tw('yqggo',M.on?'水を止める':'水を流す');$('yqgtw').style.display='none';$('yqgrw').style.display='';$('yqgc').style.display='';
 put('yqgp','水を流して、土砂がどこへ運ばれるか見よう。');
 const cnt=nm=>P.filter(p=>!p.mv&&p.nm===nm),where=L=>L.length?(L.reduce((a,p)=>a+p.x,0)/L.length<MOUTH?'陸の上（扇状地・平野）':'海の中（河口の近く）'):'—';
 cellsV('yqgcell',[['れきが積もった所',where(cnt('れき'))],['泥が積もった所',cnt('泥').length?(cnt('泥').reduce((a,p)=>a+p.x,0)/cnt('泥').length>MOUTH+40?'海の沖のほう':'河口の近く'):'—']]);
 put('yqgsay',`流れる水には、<b>侵食</b>（けずる）・<b>運搬</b>（運ぶ）・<b>堆積</b>（積もらせる）の3つのはたらきがあります。流れが<b>速い</b>上流ではけずるはたらきが大きく、流れが<b>ゆるやか</b>になると、<b>粒の大きいもの</b>から順に積もります。${M.r===2?'雨が多いと流れが速くなり、大きな粒まで遠くへ運ばれます。':M.r===0?'水が少ないと流れがおそく、れきはあまり運ばれません。':''}`)};
$('yqggo').onclick=()=>{if(M.v===0){if(M.T>=1){M.T=0;g.clear()}M.play=!M.play}else M.on=!M.on};
[0,1].forEach(i=>$('yqgv'+i).onclick=()=>{M.v=i;M.play=false;M.key=''});[0,1,2].forEach(i=>$('yqgr'+i).onclick=()=>M.r=i);$('yqgc').onclick=()=>{P=[];pile={};cut=0;acc=0;M.on=false};
inp('yqgt',v=>{M.play=false;M.T=v/100},g.live('T'));
animate($('yqg1'),step);
parts.river={get:()=>({v:M.v,r:M.r}),start:d=>{if(d){M.v=d.v;M.r=d.r}reset();g.clear();M.key='';step(0)}};
}

/* ---- 堆積岩の見分け ---- */
{
// 粒：ルーペで見た粒のようす。塩酸：あわが出るか。くぎ：傷がつくか
const RK=[{nm:'れき岩',c:'#b8a080',g:'big',acid:0,hard:0,lupe:'2mm以上の、丸みのある大きな粒（れき）が見える'},{nm:'砂岩',c:'#d9c48e',g:'mid',acid:0,hard:0,lupe:'0.06〜2mmの、丸みのある粒（砂）が見える'},{nm:'泥岩',c:'#8f8a80',g:'fine',acid:0,hard:0,lupe:'粒がとても小さくて、ほとんど見えない'},{nm:'石灰岩',c:'#e6e2d8',g:'none',acid:1,hard:0,lupe:'粒は見えない。生物の殻が見えることもある'},{nm:'チャート',c:'#b65a4a',g:'none',acid:0,hard:1,lupe:'粒は見えない。とてもかたそう'},{nm:'凝灰岩',c:'#f0ead8',g:'ang',acid:0,hard:0,lupe:'角ばった粒（火山灰）が見える'}];
const M={q:0,done:[0,0,0],ans:-1,ok:0,tries:0,key:'',an:0,seq:[]};
const rnd=s=>{let r=s;return()=>(r=(r*16807)%2147483647)/2147483647};
const newSeq=()=>{const a=[0,1,2,3,4,5];for(let i=5;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}M.seq=a;M.q=0};
const grains=(R,cx,cy,rad,seed)=>{const r=rnd(seed);let o='';const n=R.g==='big'?14:R.g==='mid'?90:R.g==='fine'?400:R.g==='ang'?60:0;for(let i=0;i<n;i++){const a=r()*Math.PI*2,d=Math.sqrt(r())*rad*.92,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d,s=R.g==='big'?10+r()*12:R.g==='mid'?3+r()*3:R.g==='fine'?1:3+r()*5;
 if(R.g==='ang'){const k=r()*6;o+=`<path d="M${f1(x)} ${f1(y-s)}L${f1(x+s*.9)} ${f1(y+s*.4)}L${f1(x-s*.7)} ${f1(y+s*.8)}Z" fill="${k<2?'#3a3430':k<4?'#fff':'#d8cfb8'}" stroke="#8a8070" stroke-width=".6"/>`}else o+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(s)}" ry="${f1(s*(.7+r()*.3))}" fill="${['#9a8468','#c9b48a','#7a6a58','#b0a088'][Math.floor(r()*4)]}" stroke="#6b5a45" stroke-width=".6"/>`}
 if(R.nm==='石灰岩')o+=`<path d="M${cx-30} ${cy+10}q12 -22 26 0q-13 8 -26 0Z" fill="none" stroke="#b0a890" stroke-width="2"/><circle cx="${cx+24}" cy="${cy-20}" r="9" fill="none" stroke="#b0a890" stroke-width="2"/>`;return o};
$('yqh1').innerHTML='<defs><clipPath id="yqhL"><circle cx="470" cy="150" r="104"/></clipPath></defs><g></g>';
const step=dt=>{if(M.an>0)M.an=Math.max(0,M.an-dt*.5);const i=M.seq[M.q],R=RK[i],k=[M.q,M.seq.join(),M.done.join(),M.ans,M.ok,(M.an*20|0)].join();if(k===M.key)return;M.key=k;
 let o=card('#f6f3ea')+tx(170,40,`なぞの岩石（${M.q+1} / 6）`,INK,17);
 // 岩石
 o+=`<path d="M70 230Q60 150 140 130Q230 105 270 170Q300 240 240 290Q140 320 90 280Z" fill="${R.c}" stroke="${INK}" stroke-width="3"/>`;
 const r=rnd(i+5);if(R.g==='big')for(const[x,y,a,b]of[[108,190,14,11],[148,162,17,12],[196,150,13,10],[236,172,17,13],[140,206,12,9],[184,194,19,14],[228,214,14,11],[112,234,15,12],[156,246,18,13],[202,252,15,12],[240,250,14,11],[134,280,11,8],[180,284,14,9],[262,208,9,11]])o+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${['#9a8468','#c9b48a','#7a6a58'][x%3]}" stroke="#6b5a45" stroke-width="1"/>`;
 if(R.g==='mid')for(let n=0;n<120;n++)o+=`<circle cx="${f1(100+r()*160)}" cy="${f1(150+r()*130)}" r="1.4" fill="#9a8468"/>`;
 // 塩酸のあわ・くぎの傷
 if(M.done[1]){o+=`<path d="M230 150q10 -40 30 -60" fill="none" stroke="#8ac" stroke-width="3"/>`+tx(280,80,'うすい塩酸','#3b6f8f',13);if(R.acid){for(let n=0;n<14;n++){const a=n*2.3,y=170+((n*17+(1-M.an)*60)%60);o+=`<circle cx="${f1(210+Math.sin(a)*28)}" cy="${f1(y)}" r="${3+n%3}" fill="#fff" stroke="#6aa0c0" stroke-width="1.5"/>`}o+=tx(200,320,'あわ（二酸化炭素）が出た！',BL,15)}else o+=tx(200,320,'あわは出ない',GY,15)}
 if(M.done[2]){o+=ln(110,250,190,222,R.hard?'#f6f0b0':'#5a4a3a',R.hard?2:4)+`<path d="M190 222l40 -18l4 6l-40 18Z" fill="#9aa4ac" stroke="${INK}" stroke-width="2"/>`;o+=tx(200,350,R.hard?'くぎで傷がつかない（とてもかたい）':'くぎで傷がついた',R.hard?RC:'#55697a',14)}
 // ルーペ
 o+=`<circle cx="470" cy="150" r="108" fill="#fff" stroke="${INK}" stroke-width="6"/>`+ln(548,228,590,282,INK,12)+tx(470,282,'ルーペで見たようす','#55697a',13);
 if(M.done[0])o+=`<g clip-path="url(#yqhL)"><rect x="360" y="40" width="220" height="220" fill="${R.c}"/>${grains(R,470,150,104,i*7+3)}</g>`;else o+=tx(470,156,'？',GY,40);
 if(M.ans>=0)o+=tx(310,420,M.ans===i?`正解！ ${R.nm}`:`ざんねん。正解は ${R.nm}`,M.ans===i?GR:RC,20);
 $('yqh1').children[1].innerHTML=o;[0,1,2].forEach(n=>press($('yqht'+n),!!M.done[n]));RK.forEach((_,n)=>press($('yqha'+n),M.ans===n));tw('yqhn',M.q>=5&&M.ans>=0?'はじめから':'次の岩石');
 cellsV('yqhcell',[['正解した数',`${M.ok} / ${M.tries}`],['調べた結果',[M.done[0]?'粒：'+(R.g==='big'?'大':R.g==='mid'?'中':R.g==='fine'?'小':R.g==='ang'?'角ばった':'見えない'):'',M.done[1]?(R.acid?'塩酸：あわ':'塩酸：なし'):'',M.done[2]?(R.hard?'くぎ：傷なし':'くぎ：傷あり'):''].filter(Boolean).join('・')||'—']]);
 put('yqhsay',M.ans>=0?`${R.nm}：${R.lupe}。${R.acid?'石灰岩は、うすい塩酸をかけると<b>二酸化炭素</b>のあわが出ます。':R.hard?'チャートはとてもかたく、くぎで傷がつきません。塩酸をかけてもあわは出ません。':R.g==='ang'?'凝灰岩は、火山灰が積もって固まった岩石です。':'れき岩・砂岩・泥岩は、<b>粒の大きさ</b>で分けます（れき2mm以上、砂0.06〜2mm、泥0.06mm以下）。流れる水で運ばれたので、粒は<b>丸み</b>をおびています。'}`:M.done[0]?`ルーペで見ると、${R.lupe}。`:'まず、ルーペで粒を見てみよう。粒が見えないときは、塩酸やくぎで調べよう。')};
[0,1,2].forEach(n=>$('yqht'+n).onclick=()=>{M.done[n]=1;if(n===1)M.an=1});
RK.forEach((_,n)=>$('yqha'+n).onclick=()=>{if(M.ans>=0)return;M.ans=n;M.tries++;if(n===M.seq[M.q])M.ok++});
$('yqhn').onclick=()=>{if(M.q>=5&&M.ans>=0){newSeq();M.ok=0;M.tries=0}else if(M.ans>=0||1)M.q=Math.min(5,M.q+1);M.done=[0,0,0];M.ans=-1};
animate($('yqh1'),step);newSeq();
parts.sedrock={get:()=>({}),start:()=>{newSeq();M.done=[0,0,0];M.ans=-1;M.ok=0;M.tries=0;M.key='';step(0)}};
}

/* ---- 隆起と沈降（海岸段丘） ---- */
{
// 土地の表面の高さを5pxごとに持つ（土地の座標）。画面では U だけ上に動かす。海面は y＝300
const SEA=300,N=125,M={on:false,U:0,uT:0,key:''};let Yl=[],shells=[],acc=0,ev=[];
const reset=()=>{Yl=Array.from({length:N},(_,i)=>{const x=i*5;return x<330?140+x*.12:Math.min(440,180+(x-330)*1.6)});shells=[];M.U=0;M.uT=0;M.on=false;ev=[]};
const step=dt=>{M.U+=(M.uT-M.U)*Math.min(1,dt*3);
 if(M.on&&Math.abs(M.uT-M.U)<1){acc+=dt;// 波が、海面の高さの陸地を少しずつけずって平らにする
  const sl=SEA+M.U;let c=-1;for(let i=N-1;i>=0;i--){if(Yl[i]<sl-1){c=i;break}}if(c>=0){let w=0;for(let i=c+1;i<N&&Math.abs(Yl[i]-sl)<2;i++)w++;const need=.06+w*.004;if(acc>need){acc=0;Yl[c]=sl;shells=shells.filter(([x,y])=>Yl[Math.floor(x/5)]<=y+1);if(Math.random()<.3)shells.push([c*5+2,sl])}}}
 const k=[M.on,M.U.toFixed(2),M.U%1===0,Yl.join()].join();if(k===M.key)return;M.key=k;const U=M.U;
 let o=card('#eaf5fb')+`<rect x="0" y="${SEA}" width="620" height="150" fill="#a5d6ef"/>`,shore=Yl.findIndex(y=>y-U>=SEA-.5);if(shore<0)shore=N;let d=`M0 450`;for(let i=0;i<N;i++)d+=`L${i*5} ${f1(Yl[i]-U)}`;o+=`<path d="${d}L620 ${f1(Yl[N-1]-U)}L620 450Z" fill="#a8977f" stroke="#5f8a3a" stroke-width="4" stroke-linejoin="round"/>`;
 // 海は、地面より上にだけある。陸の中には、海面と同じ高さを点線で示す
 o+=ln(0,SEA,shore*5,SEA,'#3b8fc0',2,'stroke-dasharray="3 8"')+ln(shore*5,SEA,620,SEA,'#3b8fc0',3)+tx(604,SEA-10,'海面','#3b6f8f',14,'end');
 for(const[x,y]of shells)o+=`<path d="M${x-5} ${f1(y-U)}q5 -9 10 0Z" fill="#f2e2c8" stroke="#8a6a4a" stroke-width="1.2"/>`;
 // 平らな所（段）を数える
 let flats=0,run=0,lvls=[];for(let i=1;i<N;i++){if(Math.abs(Yl[i]-Yl[i-1])<.5){run++}else{if(run>=6)lvls.push(Yl[i-1]);run=0}}if(run>=6)lvls.push(Yl[N-1]);flats=lvls.filter(y=>y-U<SEA-6).length;
 if(flats>=1)o+=tx(150,60,flats>=2?'海岸段丘（階段のような地形）':'海岸段丘',RC,17);
 if(M.on)for(let i=0;i<3;i++){const x=(Date.now()/12+i*90)%300+300;o+=`<path d="M${f1(x)} ${SEA-2}q8 -8 16 0" fill="none" stroke="#fff" stroke-width="2.5"/>`}
 $('yqi1').firstChild.innerHTML=o;tw('yqigo',M.on?'時間を止める':'時間を進める');
 cellsV('yqicell',[['陸の上の平らな段',flats+'段'],['陸の上にある貝の化石',shells.filter(s=>s[1]-U<SEA-6).length+'個']]);
 put('yqisay',`海岸では、波が陸地をけずって、海面の高さに平らな所（波食台）をつくります。そのあと土地が<b>隆起</b>する（持ち上がる）と、平らな所は陸になり、くり返すと階段のような<b>海岸段丘</b>ができます。高い所で<b>海の生物の化石</b>が見つかるのは、土地が隆起したしょうこです。${ev.at(-1)==='d'?'土地が<b>沈降</b>する（しずむ）と、海が陸に入りこみます（入り組んだリアス海岸などができます）。':''}`)};
$('yqigo').onclick=()=>M.on=!M.on;$('yqiu').onclick=()=>{M.uT+=40;ev.push('u')};$('yqid').onclick=()=>{M.uT-=40;ev.push('d')};$('yqic').onclick=reset;
$('yqi1').innerHTML='<g></g>';animate($('yqi1'),step);reset();
parts.uplift={get:()=>({}),start:()=>{reset();M.key='';step(0)}};
}

/* ---- プレートと地震（地震の単元） ---- */
{
// 海洋プレートは、右から海溝（x＝440）まで進み、そこから大陸側（左）へななめにしずみこむ
const TRX=440,SY=150,TH=30,ANG=34*Math.PI/180,M={on:false,s:0,eq:0,q:-1,t:0,key:''};let hyp=[],acc=0;
// しずみこむプレートの上の面（中心線より TH/2 上）を、海溝からの長さ u で表す
const top=u=>u<=0?[TRX-u,SY]:[TRX-u*Math.cos(ANG),SY+u*Math.sin(ANG)],kmY=y=>(y-SY)/1.25; // 1.25px ＝ 1km
const slab=()=>{const U=[],L=[];for(let u=-200;u<=460;u+=10){const[x,y]=top(u),nx=u<=0?0:-Math.sin(ANG),ny=u<=0?1:Math.cos(ANG);U.push([x,y]);L.push([x-(u<=0?0:Math.sin(ANG))*TH,y+(u<=0?TH:Math.cos(ANG)*TH)])}return'M'+U.map(p=>p.map(f1).join(' ')).join('L')+'L'+L.reverse().map(p=>p.map(f1).join(' ')).join('L')+'Z'};
$('yqj1').innerHTML='<g></g>';
const step=dt=>{if(M.on){M.t+=dt;if(M.q<0)M.s=Math.min(1,M.s+dt/7);acc+=dt;if(acc>.3&&hyp.length<180){acc=0;if(Math.random()<.7){const u=20+Math.random()*330,[x,y]=top(u);hyp.push([x+(Math.random()-.5)*10,y+4+Math.random()*12])}else hyp.push([60+Math.random()*320,SY+6+Math.random()*28])}
  if(M.s>=1&&M.q<0){M.q=0;M.eq++;const[x,y]=top(40);hyp.push([x,y+6])}}
 if(M.q>=0){M.q+=dt;M.s=M.q<.2?1-M.q/.2:0;if(M.q>3)M.q=-1}
 const k=[M.on,M.s.toFixed(3),M.s%1===0,M.q.toFixed(2),M.q%1===0,hyp.length,M.on?(M.t*30|0):0].join();if(k===M.key)return;M.key=k;
 const sh=M.q>=0&&M.q<.9?Math.sin(M.q*55)*5*(1-M.q/.9):0,tip=M.s*16;
 let o=card('#f4ecdf')+`<g transform="translate(${f1(sh)} 0)">`+`<rect x="0" y="${SY}" width="620" height="300" fill="#e9c9a3" opacity=".55"/>`;
 for(let km=0;km<=200;km+=50)o+=ln(0,SY+km*1.25,14,SY+km*1.25,'#8a7a6a',1.5)+`<text x="18" y="${f1(SY+km*1.25+4)}" style="fill:#8a7a6a;font-size:11px;font-weight:700">${km}km</text>`;
 // 海
 o+=`<path d="M340 ${SY}H620V122H340ZM0 ${SY-10}H90V122H0Z" fill="#a9d8ef"/><path d="M340 122H620M0 122H90" stroke="#3b8fc0" stroke-width="2.5"/>`;
 if(M.q>=0&&M.q<2.5){const r=M.q*140;for(const s of[-1,1]){const x=TRX-20+s*r;if(x>TRX-64&&x<600)o+=`<path d="M${f1(x-18)} 123q18 -16 36 0" fill="#7cc4e8" stroke="#3b8fc0" stroke-width="3"/>`}o+=tx(560,98,'津波',BL,14)}
 // 海洋プレート（しずみこむ）
 o+=`<path d="${slab()}" fill="#6f8fa8" stroke="${INK}" stroke-width="2"/>`;
 let dd='';for(let u=-200;u<=450;u+=6){const[x,y]=top(u);dd+=(dd?'L':'M')+f1(x-(u<=0?0:Math.sin(ANG))*TH/2)+' '+f1(y+(u<=0?TH/2:Math.cos(ANG)*TH/2))}
 o+=`<path d="${dd}" fill="none" stroke="#dfe9f0" stroke-width="5" stroke-dasharray="4 26" stroke-dashoffset="${f1(-M.t*28)}" stroke-linecap="round"/>`;
 o+=arw(600,SY+TH+22,540,SY+TH+22,'#3b5a70',5)+tx(560,SY+TH+46,'海洋プレート','#2f4a60',14);
 // 大陸プレート：下の面は、しずみこむプレートの上の面にそう。先はゆがみで引きずりこまれる
 const cb=[];for(let u=200;u>=0;u-=10){const[x,y]=top(u);cb.push([x,y-1])}const tipx=TRX-6,tipy=SY+tip;
 o+=`<path d="M0 ${SY-10}H${TRX-40}Q${TRX-14} ${f1(SY-8+tip*.3)} ${f1(tipx)} ${f1(tipy)}L${cb.slice(-6).reverse().map(p=>`${f1(p[0])} ${f1(p[1]+tip*Math.max(0,1-(TRX-p[0])/60))}`).join('L')}L${cb.map(p=>p.map(f1).join(' ')).join('L')}L0 ${f1(top(200)[1]-1)}Z" fill="#c9b48a" stroke="${INK}" stroke-width="2"/>`.replace(/L\s*L/g,'L');
 o+=`<path d="M40 ${SY-10}Q140 ${SY-58} 240 ${SY-48}Q320 ${SY-56} ${TRX-50} ${SY-10}Z" fill="#7aa35a"/>`+tx(160,SY-60,'日本列島',INK,15)+tx(110,SY+40,'大陸プレート','#6b5a3a',14);
 // 火山：しずみこんだプレートが深さ100kmくらいの所で、マグマができる
 const[vx,vy]=top(100/Math.sin(ANG)*1.25);o+=`<path d="M${f1(vx-24)} ${SY-44}L${f1(vx)} ${SY-78}L${f1(vx+24)} ${SY-44}Z" fill="#8a5a3a" stroke="${INK}" stroke-width="2"/>`+tx(vx+22,SY-66,'火山',RC,13,'start');
 if(M.on||M.t>0)for(let i=0;i<5;i++){const f=((M.t*.25+i/5)%1),y=vy-8-f*(vy-8-(SY-50));o+=`<circle cx="${f1(vx+Math.sin(f*9+i)*4)}" cy="${f1(y)}" r="4" fill="#e85a2a" opacity="${f1(.9-f*.4)}"/>`}
 o+=tx(TRX-4,SY-16,'海溝',BL,13,'start');
 for(const[x,y]of hyp)o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="3.6" fill="${RC}" opacity=".8"/>`;
 if(M.q>=0&&M.q<1.8){const[x,y]=top(40);o+=`<path d="M${f1(x)} ${f1(y-8)}l5 -13l4 10l9 -6l-3 11l11 3l-11 5l4 11l-10 -5l-5 12l-3 -12l-12 3l8 -9l-10 -7Z" fill="#ffd21f" stroke="${RC}" stroke-width="2"/>`+tx(TRX-40,60,'大きな地震（海溝型地震）！',RC,17)}
 o+=`</g>`+tx(600,440,'赤い点：震源　東 →',INK,13,'end');
 $('yqj1').firstChild.innerHTML=o;tw('yqjgo',M.on?'時間を止める':'時間を進める');
 cellsV('yqjcell',[['大陸プレートのゆがみ',`${Math.round(M.s*100)}%`],['大きな地震の回数',`${M.eq}回`]]);
 put('yqjsay','日本付近では、<b>海洋プレート</b>が<b>大陸プレート</b>の下にしずみこんでいます。大陸プレートの先は引きずりこまれてゆがみ、たえきれなくなると、はね上がって<b>大きな地震</b>が起こります（<b>津波</b>が起こることもあります）。震源は、太平洋側では<b>浅く</b>、日本海側（大陸側）へいくほど<b>深く</b>なります。しずみこんだプレートが深さ100kmくらいの所でマグマができ、その上に<b>火山</b>がならびます。')};
$('yqjgo').onclick=()=>M.on=!M.on;$('yqjs').onclick=()=>{hyp=[];M.eq=0};
animate($('yqj1'),step);
parts.plate={get:()=>({}),start:()=>{hyp=[];M.eq=0;M.s=0;M.q=-1;M.t=0;M.on=false;M.key='';step(0)}};
}

/* ---- 震度とマグニチュード（地震の単元） ---- */
{
// 震度は、マグニチュード M と震源からの距離 R（km）でおおよそ決まる（見やすくした近似）
const CX=300,CY=225,KM=1.15,M={m:6,d:0,P:[[360,190],[430,280],[560,120]],key:''},g=glide(),SC=[[.5,'0'],[1.5,'1'],[2.5,'2'],[3.5,'3'],[4.5,'4'],[5,'5弱'],[5.5,'5強'],[6,'6弱'],[6.5,'6強'],[99,'7']],COL=['#f4f8fb','#e3f1fa','#c6e6f4','#a7dcc4','#f6e58a','#f7c25a','#f39a3d','#e8623a','#cf3a3a','#8f1f4f'];
const I=(m,r,dp)=>1.6*m-3.5*Math.log10(Math.hypot(r,dp))-.5,cls=v=>SC.findIndex(([t])=>v<t),R=(m,v,dp)=>{const h=10**((1.6*m-.5-v)/3.5);return h>dp?Math.sqrt(h*h-dp*dp):0};
$('yqk1').innerHTML='<g></g>'+[0,1,2].map(i=>hit('yqkh'+i,24)).join('');
const step=dt=>{const dp=M.d?60:10,gk=g.step({m:M.m,dp},dt),k=[gk,M.P.flat().join()].join();if(k===M.key)return;M.key=k;const m=g.V.m,DP=g.V.dp;
 let o=`<rect width="620" height="450" rx="18" fill="${COL[0]}"/><clipPath id="yqkc"><rect width="620" height="450" rx="18"/></clipPath><g clip-path="url(#yqkc)">`;
 for(let c=1;c<SC.length;c++){const r=R(m,SC[c-1][0],DP)/KM;if(r>2)o+=`<circle cx="${CX}" cy="${CY}" r="${f1(r)}" fill="${COL[c]}"/>`}
 o+=`</g>`;for(let km=50;km<=300;km+=50)o+=`<circle cx="${CX}" cy="${CY}" r="${f1(km/KM)}" fill="none" stroke="#55697a" stroke-width="1" stroke-dasharray="4 5" opacity=".5"/>`+`<text x="${f1(CX+km/KM+3)}" y="${CY-3}" style="fill:#55697a;font-size:11px;font-weight:700">${km}km</text>`;
 o+=`<path d="M${CX} ${CY-14}l4 9l10 1l-8 6l3 10l-9 -5l-9 5l3 -10l-8 -6l10 -1Z" fill="${RC}" stroke="#fff" stroke-width="1.5"/>`+tx(CX,CY+30,'震央',RC,14);
 M.P.forEach(([x,y],i)=>{const r=Math.hypot(x-CX,y-CY)*KM,c=cls(I(m,r,DP));o+=`<rect x="${x-14}" y="${y-12}" width="28" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M${x-17} ${y-11}L${x} ${y-24}L${x+17} ${y-11}Z" fill="#c9a06b" stroke="${INK}" stroke-width="2"/>`+tx(x,y+5,'ABC'[i],INK,14)+tx(x,y+32,`震度${SC[c][1]}`,c>=5?RC:INK,14)});
 // 震度の目もり
 for(let c=0;c<SC.length;c++){const x=18+c*30;o+=`<rect x="${x}" y="410" width="28" height="22" rx="4" fill="${COL[c]}" stroke="#8a9aa3" stroke-width="1"/><text x="${x+14}" y="426" text-anchor="middle" style="fill:${c>=8?'#fff':INK};font-size:11px;font-weight:800">${SC[c][1]}</text>`}o+=`<text x="18" y="404" style="fill:#55697a;font-size:11px;font-weight:700">震度</text>`;
 $('yqk1').firstChild.innerHTML=o;M.P.forEach((p,i)=>at('yqkh'+i,p[0],p[1]-4));[0,1].forEach(i=>press($('yqkd'+i),M.d===i));$('yqkmo').textContent='M'+M.m.toFixed(1);
 const mx=cls(I(M.m,0,M.d?60:10));cellsV('yqkcell',[['マグニチュード（1つだけ）','M'+M.m.toFixed(1)],['いちばん大きな震度',SC[mx][1]]]);
 put('yqksay',`<b>マグニチュード</b>（M）は、地震そのものの<b>規模</b>（エネルギーの大きさ）で、1つの地震に1つだけです。Mが1大きいとエネルギーは約<b>32倍</b>、2大きいと約<b>1000倍</b>になります。<b>震度</b>は、それぞれの場所の<b>ゆれの大きさ</b>で、0〜7の10段階です。ふつう、震央から<b>遠いほど小さく</b>なります。${M.d?'震源が深いと、真上でもゆれは少し小さくなり、広い範囲がゆれます。':''}`)};
inp('yqkm',v=>M.m=v,g.live('m'));[0,1].forEach(i=>$('yqkd'+i).onclick=()=>M.d=i);
[0,1,2].forEach(i=>dragOn('yqk1','yqkh'+i,p=>{M.P[i]=[clamp(p.x,30,590),clamp(p.y,30,390)]}));
animate($('yqk1'),step);
parts.magnitude={get:()=>({mg:M.m,d:M.d,P:M.P.map(p=>[...p])}),start:d=>{if(d){M.m=d.mg;M.d=d.d;M.P=d.P.map(p=>[...p])}g.clear();M.key='';setv('yqkm',M.m,1);step(0)}};
}
}
