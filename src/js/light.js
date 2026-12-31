// 理科：光と音（光の反射・屈折、凸レンズ、音の大小と高低）
{
const RC='#e0480f',BL='#1f6fd0',GR='#1f8a4c',PU='#7a3fd0',GY='#8a9aa3',DEG=Math.PI/180,f1=v=>v.toFixed(1),rd=v=>Math.round(v);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const dl=(x1,y1,x2,y2,c=GY,w=2.5)=>ln(x1,y1,x2,y2,c,w,'stroke-dasharray="8 7"');
// 光の線と、進む向きの矢じり
const ah=(x1,y1,x2,y2,c,f=.55)=>{const d=Math.hypot(x2-x1,y2-y1);if(d<24)return'';const u=(x2-x1)/d,v=(y2-y1)/d,x=x1+(x2-x1)*f,y=y1+(y2-y1)*f;return`<path d="M${f1(x+u*10)} ${f1(y+v*10)}L${f1(x-u*8-v*8)} ${f1(y-v*8+u*8)}L${f1(x-u*8+v*8)} ${f1(y-v*8-u*8)}Z" fill="${c}"/>`};
const ray=(x1,y1,x2,y2,c=RC,w=5,o=1)=>`<g opacity="${o}">${ln(x1,y1,x2,y2,c,w)}${ah(x1,y1,x2,y2,c)}</g>`;
// 法線からの角の弧（a0, a1 は画面の角度、度）
const arc=(cx,cy,r,a0,a1,c)=>{const p=a=>[cx+r*Math.cos(a*DEG),cy+r*Math.sin(a*DEG)],[x0,y0]=p(a0),[x1,y1]=p(a1);return Math.abs(a1-a0)<.5?'':`<path d="M${f1(x0)} ${f1(y0)}A${r} ${r} 0 0 ${a1>a0?1:0} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${c}" stroke-width="4"/>`};
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=h=>`<circle id="${h}" r="30" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('')),rows=(id,a)=>put(id,a.map(([k,v,s])=>`<div${s?` style="${s}"`:''}><span>${k}</span><b>${v}</b></div>`).join(''));
const tx2=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};
// 懐中電灯（x, y の先から、向き deg へ光を出す）
const torch=(x,y,deg)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})"><rect x="-46" y="-12" width="34" height="24" rx="5" fill="#ff9a3d" stroke="${INK}" stroke-width="3"/><path d="M-12 -12L2 -19V19L-12 12Z" fill="#ffd27a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;

/* ---- 1. 光の反射 ---- */
{
const M={m:0,an:40,ox:240,oy:240,ex:100,ey:120,key:''},g=glide(),P=[310,330],R=230,MX=380,M0=120,M1=330,U=20;
$('vqa1').innerHTML='<g></g>'+['vqah1','vqah2','vqah3'].map(hit).join('');
const eye=(x,y)=>`<g transform="translate(${f1(x)} ${f1(y)})"><path d="M-20 0Q0 -16 20 0Q0 16 -20 0Z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="4" r="7" fill="${INK}"/></g>`;
const step=dt=>{const gk=g.step({an:M.an,ox:M.ox,oy:M.oy,ex:M.ex,ey:M.ey},dt),k=[gk,M.m].join();if(k===M.key)return;M.key=k;const V=g.V;let o=card();
 [0,1].forEach(i=>press($('vqam'+i),M.m===i));put('vqap',M.m?'物体（赤い○）と目を、指で動かしてみよう。':'光源（オレンジの○）を、指で動かしてみよう。');
 if(M.m===0){const th=V.an,s=Math.sin(th*DEG),c=Math.cos(th*DEG),S=[P[0]-R*s,P[1]-R*c],E=[P[0]+R*s,P[1]-R*c],n=rd(th);
  o+=`<rect x="40" y="${P[1]}" width="540" height="14" fill="#cfe6f2" stroke="${INK}" stroke-width="3"/>`;for(let x=50;x<580;x+=18)o+=ln(x,P[1]+14,x-12,P[1]+30,'#7f97a4',2.5);o+=tx(560,P[1]+52,'鏡','#55697a',17,'end');
  o+=dl(P[0],P[1],P[0],62)+tx(P[0],52,'法線','#55697a',16);
  o+=arc(P[0],P[1],78,-90,-90-th,BL)+arc(P[0],P[1],92,-90,-90+th,GR);
  const L=(a,r)=>[P[0]+r*Math.cos(a*DEG),P[1]+r*Math.sin(a*DEG)],[lx,ly]=L(-90-th/2,118),[qx,qy]=L(-90+th/2,132);
  o+=ray(S[0],S[1],P[0],P[1])+ray(P[0],P[1],E[0],E[1])+torch(S[0],S[1],Math.atan2(P[1]-S[1],P[0]-S[0])/DEG)+tx(lx,ly+6,`${n}°`,BL,19)+tx(qx,qy+6,`${n}°`,GR,19)+`<circle cx="${f1(S[0])}" cy="${f1(S[1])}" r="12" fill="#fff" stroke="#ff9a3d" stroke-width="5"/>`;
  at('vqah1',S[0],S[1]);at('vqah2',-99,-99);at('vqah3',-99,-99);
  cellsV('vqacell',[[`<span style="color:${BL}">入射角</span>`,n+'°'],[`<span style="color:${GR}">反射角</span>`,n+'°']]);
  put('vqasay','入射角と反射角は、いつも<b>等しく</b>なります（<b>反射の法則</b>）。角は鏡の面からではなく、鏡に垂直な線（<b>法線</b>）からはかります。')}
 else{const A=[V.ox,V.oy],A2=[2*MX-V.ox,V.oy],E=[V.ex,V.ey],t=(MX-E[0])/(A2[0]-E[0]),py=E[1]+t*(A2[1]-E[1]),ok=py>=M0&&py<=M1,d=rd((MX-M.ox)/U);
  let gd='';for(let x=MX-U*16;x<=600;x+=U)gd+=`M${x} 20V430`;for(let y=40;y<=430;y+=U)gd+=`M20 ${y}H600`;o+=`<path d="${gd}" stroke="#dfe8ed" stroke-width="1.2"/>`;
  o+=`<rect x="${MX}" y="${M0}" width="12" height="${M1-M0}" fill="#cfe6f2" stroke="${INK}" stroke-width="3"/>`;for(let y=M0+6;y<M1;y+=18)o+=ln(MX+12,y,MX+26,y+12,'#7f97a4',2.5);o+=tx(MX+6,M0-14,'鏡','#55697a',17);
  o+=dl(A[0],A[1],A2[0],A2[1],'#b9c7cf',2);
  o+=`<circle cx="${f1(A2[0])}" cy="${f1(A2[1])}" r="15" fill="#f6c9c3" stroke="#d24b3a" stroke-width="3" stroke-dasharray="5 4" opacity=".85"/>`+tx(A2[0],A2[1]+38,'像','#d24b3a',17);
  if(ok)o+=dl(MX,py,A2[0],A2[1],'#d24b3a',2.5)+dl(MX-60,py,MX,py,'#b9c7cf',2)+ray(A[0],A[1],MX,py)+ray(MX,py,E[0],E[1]);else o+=dl(E[0],E[1],A2[0],A2[1],GY,2)+tx(E[0],E[1]+46,'鏡にうつって見えない',GY,16);
  o+=`<circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="15" fill="#f08070" stroke="${INK}" stroke-width="3"/>`+tx(A[0],A[1]+38,'物体',INK,17)+eye(E[0],E[1])+tx(E[0],E[1]-26,'目',INK,16);
  at('vqah1',-99,-99);at('vqah2',A[0],A[1]);at('vqah3',E[0],E[1]);
  cellsV('vqacell',[['物体から鏡まで',d+'目盛り'],['鏡から像まで',d+'目盛り']]);
  put('vqasay',ok?'像は、鏡をはさんで物体と<b>線対称</b>の位置にできます。鏡で反射した光は、<b>像から一直線に</b>目に届いたように見えます。':'目と像を結ぶ線が、鏡を通りません。この位置からは、物体は<b>鏡にうつって見えません</b>。目や物体を動かしてみよう。')}
 $('vqa1').firstChild.innerHTML=o};
[0,1].forEach(i=>$('vqam'+i).onclick=()=>{M.m=i;M.key=''});
dragOn('vqa1','vqah1',p=>{const t=clamp(Math.atan2(P[0]-p.x,P[1]-p.y)/DEG,5,80);g.hold('an',t);M.an=Math.round(t/5)*5},null,()=>g.free('an'));
const mv=(h,kx,ky,x0)=>dragOn('vqa1',h,p=>{const x=clamp(p.x,x0,MX-30),y=clamp(p.y,50,410);g.hold(kx,x);g.hold(ky,y);M[kx]=MX-Math.max(1,rd((MX-x)/U))*U;M[ky]=clamp(rd((y-40)/U)*U+40,60,400)},null,()=>g.free(kx,ky));
mv('vqah2','ox','oy',MX-U*10);mv('vqah3','ex','ey',40);
animate($('vqa1'),step);
parts.reflect={get:()=>({m:M.m,an:M.an,ox:M.ox,oy:M.oy,ex:M.ex,ey:M.ey}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- 2. 光の屈折 ---- */
{
const M={d:0,k:0,an:40,key:''},g=glide(),P=[310,225],R=200,NM=['水','ガラス'],NV=[1.33,1.5];
$('vqb1').innerHTML='<g></g>'+hit('vqbh1');
const step=dt=>{const gk=g.step({an:M.an},dt),k=[gk,M.d,M.k].join();if(k===M.key)return;M.key=k;const th=g.V.an,n=NV[M.k],X=NM[M.k],s1=Math.sin(th*DEG),c1=Math.cos(th*DEG),sg=M.d?1:-1;
 // sg：光源のある側（−1 は上の空気、1 は下の水・ガラス）
 const s2=M.d?s1*n:s1/n,tot=s2>1,t2=tot?0:Math.asin(s2)/DEG,S=[P[0]-R*s1,P[1]+sg*R*c1],RF=[P[0]+R*s1,P[1]+sg*R*c1],T=[P[0]+215*Math.sin(t2*DEG),P[1]-sg*215*Math.cos(t2*DEG)];
 let o=card()+`<rect x="0" y="${P[1]}" width="620" height="${450-P[1]}" fill="${M.k?'#dde5f0':'#cfe9f6'}"/><rect y="${P[1]}" width="620" height="225" rx="18" fill="${M.k?'#dde5f0':'#cfe9f6'}"/>`+ln(0,P[1],620,P[1],INK,3)+tx(24,P[1]-16,'空気','#55697a',19,'start')+tx(24,P[1]+34,X,'#3b6f8f',19,'start');
 o+=dl(P[0],18,P[0],432)+tx(P[0]+8,34,'法線','#55697a',15,'start');
 const up=-90,dn=90,inA=M.d?dn:up,outA=M.d?up:dn,n1=rd(th),n2=rd(t2);
 o+=arc(P[0],P[1],74,inA,inA+(M.d?th:-th),BL);if(!tot)o+=arc(P[0],P[1],88,outA,outA+(M.d?t2:-t2),GR);
 o+=ray(P[0],P[1],RF[0],RF[1],RC,tot?5:2.5,tot?1:.45)+(tot?'':ray(P[0],P[1],T[0],T[1]))+ray(S[0],S[1],P[0],P[1]);
 o+=torch(S[0],S[1],Math.atan2(P[1]-S[1],P[0]-S[0])/DEG)+`<circle cx="${f1(S[0])}" cy="${f1(S[1])}" r="12" fill="#fff" stroke="#ff9a3d" stroke-width="5"/>`;
 const L=(a,r)=>[P[0]+r*Math.cos(a*DEG),P[1]+r*Math.sin(a*DEG)];if(n1>=4){const[x,y]=L(inA+(M.d?th:-th)/2,112);o+=tx(x,y+6,n1+'°',BL,18)}if(!tot&&n2>=4){const[x,y]=L(outA+(M.d?t2:-t2)/2,126);o+=tx(x,y+6,n2+'°',GR,18)}
 if(tot)o+=tx(470,M.d?400:60,'全反射',RC,24);
 $('vqb1').firstChild.innerHTML=o;at('vqbh1',S[0],S[1]);
 [0,1].forEach(i=>{press($('vqbd'+i),M.d===i);press($('vqbk'+i),M.k===i);tx2('vqbn'+i,X)});
 cellsV('vqbcell',[[`<span style="color:${BL}">入射角</span>`,n1+'°'],[`<span style="color:${GR}">屈折角</span>`,tot?'—':n2+'°']]);
 put('vqbsay',n1<1?'境界の面に<b>垂直に</b>入る光は、曲がらずにまっすぐ進みます。':!M.d?`空気から${X}へ進むとき、<b>屈折角は入射角より小さく</b>なります。境界の面で、一部の光は反射もします。`:tot?`入射角が大きいと、光は空気へ出られず、境界の面で<b>すべて反射</b>します。これを<b>全反射</b>といいます。`:`${X}から空気へ進むとき、<b>屈折角は入射角より大きく</b>なります。入射角をもっと大きくすると、どうなるかな？`)};
[0,1].forEach(i=>{$('vqbd'+i).onclick=()=>M.d=i;$('vqbk'+i).onclick=()=>M.k=i});
dragOn('vqb1','vqbh1',p=>{const t=clamp(Math.atan2(P[0]-p.x,M.d?p.y-P[1]:P[1]-p.y)/DEG,0,80);g.hold('an',t);M.an=rd(t)},null,()=>g.free('an'));
animate($('vqb1'),step);
parts.refract={get:()=>({d:M.d,k:M.k,an:M.an}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- 光の直進と影 ---- */
{
const M={lx:110,ly:150,bx:330,by:230,key:''},g=glide(),WX=560,BW=40,BH=70;
$('vqf1').innerHTML='<g></g>'+hit('vqfh1')+hit('vqfh2');
// 光源 (x0,y0) から 向き (u,v) に出た光が、箱に当たるまでの長さ（当たらなければ Infinity）
const boxHit=(x0,y0,u,v,X1,Y1)=>{let lo=-Infinity,hi=Infinity;for(const[p,d,a,b]of[[x0,u,X1,X1+BW],[y0,v,Y1,Y1+BH]]){if(Math.abs(d)<1e-9){if(p<a||p>b)return Infinity;continue}let t1=(a-p)/d,t2=(b-p)/d;if(t1>t2)[t1,t2]=[t2,t1];lo=Math.max(lo,t1);hi=Math.min(hi,t2)}return lo<=hi&&lo>0?lo:Infinity};
// 光源から向き (u,v) に出た光が、かべ（x＝WX）か図のふちに届くまでの長さ
const edge=(x0,y0,u,v)=>{let t=Infinity;if(u>1e-9)t=Math.min(t,(WX-x0)/u);if(u<-1e-9)t=Math.min(t,(4-x0)/u);if(v>1e-9)t=Math.min(t,(446-y0)/v);if(v<-1e-9)t=Math.min(t,(4-y0)/v);return t};
const step=dt=>{const gk=g.step({lx:M.lx,ly:M.ly,bx:M.bx,by:M.by},dt);if(gk===M.key)return;M.key=gk;const{lx,ly,bx,by}=g.V,X1=bx-BW/2,Y1=by-BH/2;
 let o=card()+`<rect x="${WX}" y="4" width="22" height="442" fill="#fffbe8" stroke="${INK}" stroke-width="2.5"/>`+tx(WX-6,24,'かべ','#55697a',14,'end');
 // 影：箱のはしをかすめる2本の光（いちばん上向きと、いちばん下向き）の間
 const Cn=[[X1,Y1],[X1+BW,Y1],[X1,Y1+BH],[X1+BW,Y1+BH]],ang=Cn.map(([x,y])=>Math.atan2(y-ly,x-lx)),i0=ang.indexOf(Math.min(...ang)),i1=ang.indexOf(Math.max(...ang));
 const end=i=>{const u=Math.cos(ang[i]),v=Math.sin(ang[i]),t=edge(lx,ly,u,v);return[lx+u*t,ly+v*t]},E0=end(i0),E1=end(i1),onW=p=>Math.abs(p[0]-WX)<.5;
 let mid='';if(!onW(E0)&&onW(E1))mid=`L${WX} 4`;if(onW(E0)&&!onW(E1))mid=`L${WX} 446`;if(!onW(E0)&&!onW(E1)&&E0[1]<10&&E1[1]>440)mid=`L${WX} 4L${WX} 446`;
 o+=`<path d="M${f1(Cn[i0][0])} ${f1(Cn[i0][1])}L${f1(E0[0])} ${f1(E0[1])}${mid}L${f1(E1[0])} ${f1(E1[1])}L${f1(Cn[i1][0])} ${f1(Cn[i1][1])}Z" fill="#6b7f8a" opacity=".22"/>`;
 const s0=onW(E0)?E0[1]:mid.includes(`${WX} 4`)?4:null,s1=onW(E1)?E1[1]:mid.includes(`${WX} 446`)?446:null,full=onW(E0)&&onW(E1);
 if(s0!==null&&s1!==null)o+=`<rect x="${WX}" y="${f1(s0)}" width="22" height="${f1(s1-s0)}" fill="#55697a"/>`+tx(WX-8,(s0+s1)/2+6,'影','#33475a',18,'end');
 // 電球からは、あらゆる向きに光が出る（箱に当たると止まる）
 for(let k=0;k<48;k++){const q=k*7.5*DEG+.06,u=Math.cos(q),v=Math.sin(q),t=Math.min(edge(lx,ly,u,v),boxHit(lx,ly,u,v,X1,Y1));o+=ln(lx+u*20,ly+v*20,lx+u*t,ly+v*t,'#f5a623',2,'opacity=".55"')}
 o+=ln(lx,ly,...E0,RC,3)+ln(lx,ly,...E1,RC,3);
 o+=`<rect x="${f1(X1)}" y="${f1(Y1)}" width="${BW}" height="${BH}" rx="4" fill="#c99a63" stroke="${INK}" stroke-width="3"/>`+tx(bx,Y1-10,'箱','#55697a',15);
 o+=`<circle cx="${f1(lx)}" cy="${f1(ly)}" r="17" fill="#ffe27a" stroke="${INK}" stroke-width="3"/>`+tx(lx,ly+40,'電球','#55697a',15);
 $('vqf1').firstChild.innerHTML=o;at('vqfh1',lx,ly);at('vqfh2',bx,by);
 cellsV('vqfcell',[['かべにできる影',full?`箱の約${((s1-s0)/BH).toFixed(1)}倍`:s0===null&&s1===null?'できない':'かべからはみ出す'],['電球から箱まで',`${rd((X1-lx)/20)}目盛り`]]);
 put('vqfsay','電球からは、あらゆる向きに光が<b>まっすぐ</b>進みます（<b>光の直進</b>）。箱にさえぎられて、光が届かない所に<b>影</b>ができます。影のはしは、箱のはしをかすめる光（赤い線）で決まります。電球を箱に<b>近づける</b>と、影は<b>大きく</b>なります。')};
dragOn('vqf1','vqfh1',p=>{const x=clamp(p.x,40,M.bx-BW/2-40),y=clamp(p.y,40,410);g.hold('lx',x);g.hold('ly',y);M.lx=x;M.ly=y},null,()=>g.free('lx','ly'));
dragOn('vqf1','vqfh2',p=>{const x=clamp(p.x,M.lx+BW/2+40,WX-60),y=clamp(p.y,70,380);g.hold('bx',x);g.hold('by',y);M.bx=x;M.by=y},null,()=>g.free('bx','by'));
animate($('vqf1'),step);
parts.straight={get:()=>({lx:M.lx,ly:M.ly,bx:M.bx,by:M.by}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- 水の中の物が浮いて見える ---- */
{
const M={ex:500,ey:80,cy:330,key:''},g=glide(),W0=190,CX=230,NW=1.33,U=20;
$('vqg1').innerHTML='<g></g>'+hit('vqgh1')+hit('vqgh2');
// コインから目へ届く光が、水面を通る点（屈折の法則を満たす点を、はさみうちで求める）
const sur=(cy,ex,ey)=>{let a=CX,b=ex;for(let k=0;k<60;k++){const s=(a+b)/2,q=NW*(s-CX)/Math.hypot(s-CX,cy-W0)-(ex-s)/Math.hypot(ex-s,W0-ey);if(q>0)b=s;else a=s}return(a+b)/2};
const step=dt=>{const gk=g.step({ex:M.ex,ey:M.ey,cy:M.cy},dt);if(gk===M.key)return;M.key=gk;const{ex,ey,cy}=g.V,sx=sur(cy,ex,ey),ay=W0+(W0-ey)*(CX-sx)/(sx-ex);
 let o=card()+`<rect x="120" y="${W0}" width="360" height="${410-W0}" fill="#cfe9f6"/>`+`<path d="M120 110V410H480V110" fill="none" stroke="${INK}" stroke-width="4"/>`+ln(120,W0,480,W0,'#3b7fa6',3)+tx(132,W0+28,'水','#3b6f8f',18,'start')+tx(132,W0-12,'空気','#55697a',18,'start');
 o+=dl(sx,W0-70,sx,W0+70)+dl(CX,W0,CX,410,'#b9c7cf',2);
 o+=dl(sx,W0,CX,ay,'#d24b3a',2.5)+ray(CX,cy,sx,W0)+ray(sx,W0,ex,ey);
 o+=`<ellipse cx="${CX}" cy="${f1(ay)}" rx="22" ry="7" fill="#f2d48a" stroke="#d24b3a" stroke-width="2.5" stroke-dasharray="5 4" opacity=".9"/>`+tx(CX-30,ay+6,'見える位置','#d24b3a',15,'end');
 o+=`<ellipse cx="${CX}" cy="${f1(cy)}" rx="22" ry="7" fill="#e0b448" stroke="${INK}" stroke-width="3"/>`+tx(CX-30,cy+6,'コイン','#7a5a1a',15,'end');
 o+=`<g transform="translate(${f1(ex)} ${f1(ey)}) rotate(${f1(Math.atan2(W0-ey,sx-ex)/DEG+180)})"><path d="M-20 0Q0 -16 20 0Q0 16 -20 0Z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-4" r="7" fill="${INK}"/></g>`+tx(ex,ey-24,'目',INK,16);
 $('vqg1').firstChild.innerHTML=o;at('vqgh1',ex,ey);at('vqgh2',CX,cy);
 const D=(M.cy-W0)/U,sx2=sur(M.cy,M.ex,M.ey),A=(W0-M.ey)*(CX-sx2)/(sx2-M.ex)/U;
 cellsV('vqgcell',[['実際の深さ',`${n1(D)}目盛り`],['見える深さ',`約${n1(A)}目盛り`]]);
 put('vqgsay','水から空気へ出る光は、水面で曲がります。目は、光が<b>まっすぐ来た</b>と感じるので、コインは点線の先、<b>実際より浅い</b>位置に浮いて見えます。目を低くする（ななめから見る）ほど、浮いて見えます。')};
dragOn('vqg1','vqgh1',p=>{const x=clamp(p.x,CX+60,600),y=clamp(p.y,30,W0-30);g.hold('ex',x);g.hold('ey',y);M.ex=x;M.ey=y},null,()=>g.free('ex','ey'));
dragOn('vqg1','vqgh2',p=>{const y=clamp(p.y,W0+40,395);g.hold('cy',y);M.cy=W0+rd((y-W0)/U)*U},null,()=>g.free('cy'));
animate($('vqg1'),step);
parts.floaty={get:()=>({ex:M.ex,ey:M.ey,cy:M.cy}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- プリズム ---- */
{
const M={an:45,wh:0,key:''},g=glide(),A=[300,80],B=[170,330],C=[430,330],T=.55,P1=[A[0]+(B[0]-A[0])*T,A[1]+(B[1]-A[1])*T],R=190;
// 色ごとの屈折率（色の分かれ方は、見やすいように実際より大きくしている）
const COL=[['赤','#e0302a',1.48],['だいだい','#f07a1a',1.495],['黄','#e8c20f',1.51],['緑','#2aa84a',1.525],['青','#2a6fe0',1.545],['紫','#8a3fd0',1.565]];
const nrm=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return[(q[1]-p[1])/d,-(q[0]-p[0])/d]},dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
// 各面の外向きの法線（A→B→C は時計回りではないので向きを確かめる）
const cen=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],face=[[A,B],[B,C],[C,A]].map(([p,q])=>{let n=nrm(p,q);if(dot(n,[p[0]-cen[0],p[1]-cen[1]])<0)n=[-n[0],-n[1]];return[p,q,n]});
const refr=(d,n,eta)=>{let N=n,ci=-dot(N,d);if(ci<0){N=[-n[0],-n[1]];ci=-ci}const k=1-eta*eta*(1-ci*ci);if(k<0)return null;const c=eta*ci-Math.sqrt(k);return[eta*d[0]+c*N[0],eta*d[1]+c*N[1]]};
const hitF=(p,d,skip)=>{let best=null;face.forEach(([a,b,n],i)=>{if(i===skip)return;const e=[b[0]-a[0],b[1]-a[1]],den=d[0]*e[1]-d[1]*e[0];if(Math.abs(den)<1e-9)return;const t=((a[0]-p[0])*e[1]-(a[1]-p[1])*e[0])/den,u=((a[0]-p[0])*d[1]-(a[1]-p[1])*d[0])/den;if(t>1e-6&&u>=0&&u<=1&&(!best||t<best[0]))best=[t,i]});return best};
// 光の道すじ：入る点、プリズムの中、出たあと
const trace=(S,nI)=>{let d=[P1[0]-S[0],P1[1]-S[1]];const L=Math.hypot(...d);d=[d[0]/L,d[1]/L];const pts=[S,P1];let p=P1,dd=refr(d,face[0][2],1/nI),skip=0,out=null;if(!dd)return{pts,out:null};
 for(let k=0;k<4;k++){const h=hitF(p,dd,skip);if(!h)break;const q=[p[0]+dd[0]*h[0],p[1]+dd[1]*h[0]];pts.push(q);const r=refr(dd,face[h[1]][2],nI);if(r){out=[q,r];break}const n=face[h[1]][2];dd=[dd[0]-2*dot(dd,n)*n[0],dd[1]-2*dot(dd,n)*n[1]];p=q;skip=h[1]}return{pts,out}};
$('vqh1').innerHTML='<defs><clipPath id="vqhclip"><rect x="2" y="2" width="616" height="446" rx="18"/></clipPath></defs><g clip-path="url(#vqhclip)"></g>'+hit('vqhh1');
const n0=face[0][2],tg=[-n0[1],n0[0]];
const src=th=>{const c=Math.cos(th*DEG),s=Math.sin(th*DEG);return[P1[0]+R*(n0[0]*c-tg[0]*s),P1[1]+R*(n0[1]*c-tg[1]*s)]};
const step=dt=>{const gk=g.step({an:M.an},dt),k=[gk,M.wh].join();if(k===M.key)return;M.key=k;const th=g.V.an,S=src(th);
 let o=card()+`<path d="M${A.join(' ')}L${B.join(' ')}L${C.join(' ')}Z" fill="#dbeef7" fill-opacity=".8" stroke="#3b7fa6" stroke-width="3" stroke-linejoin="round"/>`+tx(300,300,'ガラス','#3b6f8f',16);
 o+=dl(P1[0]-n0[0]*60,P1[1]-n0[1]*60,P1[0]+n0[0]*80,P1[1]+n0[1]*80);
 const L=M.wh?COL:[['','#e0480f',1.5]];let turns=0,tir=false;
 for(const[nm,c,nI]of L){const{pts,out}=trace(S,nI);if(!out)tir=true;let d='M'+pts.map(p=>p.map(f1).join(' ')).join('L');if(out){d+=`L${f1(out[0][0]+out[1][0]*420)} ${f1(out[0][1]+out[1][1]*420)}`}
  o+=`<path d="${d}" fill="none" stroke="${M.wh&&pts.length<3?'#f6f2e0':c}" stroke-width="${M.wh?3:5}" stroke-linejoin="round" opacity="${M.wh?.95:1}"/>`;
  if(!M.wh){o+=ah(...S,...P1,c);if(out){o+=ah(...out[0],out[0][0]+out[1][0]*150,out[0][1]+out[1][1]*150,c,.6);o+=`<circle cx="${f1(P1[0])}" cy="${f1(P1[1])}" r="7" fill="#fff" stroke="${c}" stroke-width="3"/><circle cx="${f1(out[0][0])}" cy="${f1(out[0][1])}" r="7" fill="#fff" stroke="${c}" stroke-width="3"/>`;turns=pts.length-2+1}}
  else if(out&&(nm==='赤'||nm==='紫')){const[ux,uy]=out[1],w=(ux>0?1:-1)*(nm==='赤'?20:-20);o+=tx(out[0][0]+ux*140+uy*w,out[0][1]+uy*140-ux*w+6,nm,c,17)}}
 if(M.wh)o+=ln(S[0],S[1],P1[0],P1[1],'#f0e6c8',7)+ln(S[0],S[1],P1[0],P1[1],'#fff',3)+tx(S[0],S[1]+40,'白色光','#55697a',15);
 o+=torch(S[0],S[1],Math.atan2(P1[1]-S[1],P1[0]-S[0])/DEG)+`<circle cx="${f1(S[0])}" cy="${f1(S[1])}" r="12" fill="#fff" stroke="#ff9a3d" stroke-width="5"/>`;
 $('vqh1').children[1].innerHTML=o;at('vqhh1',S[0],S[1]);[0,1].forEach(i=>press($('vqhw'+i),M.wh===i));
 cellsV('vqhcell',[['入射角',rd(th)+'°'],['光が曲がる所',tir?'中で反射':'入るとき・出るとき']]);
 put('vqhsay',M.wh?'<b>白色光</b>（太陽や電球の光）は、いろいろな色の光が混ざっています。色によって曲がり方が少しちがうので、プリズムを通ると<b>色が分かれます</b>。虹も同じしくみです。（色の分かれ方は、見やすいように大きくしています）':tir?'光が出る面への入射角が大きすぎて、プリズムの中で<b>全反射</b>しています。光源を動かしてみよう。':'光はプリズムに<b>入るとき</b>と<b>出るとき</b>の<b>2回</b>、境界の面で屈折します。どちらも、プリズムの厚いほう（下の底面のほう）へ曲がります。')};
$('vqhw0').onclick=()=>M.wh=0;$('vqhw1').onclick=()=>M.wh=1;
dragOn('vqh1','vqhh1',p=>{const v=[p.x-P1[0],p.y-P1[1]],t=clamp(Math.atan2(-dot(v,tg),dot(v,n0))/DEG,-20,75);g.hold('an',t);M.an=rd(t)},null,()=>g.free('an'));
animate($('vqh1'),step);
parts.prism={get:()=>({an:M.an,wh:M.wh}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- 凸レンズの共通部分。長さは cm、1cm ＝ 7px ---- */
const CM=7,lensG=(X,Y)=>`<path d="M${X} ${Y-112}Q${X+26} ${Y} ${X} ${Y+112}Q${X-26} ${Y} ${X} ${Y-112}Z" fill="#d6eefa" fill-opacity=".85" stroke="#3b7fa6" stroke-width="3"/>`;
const axisG=(X,Y,lo,hi,fl)=>{let o=ln(14,Y,606,Y,'#55697a',2.5);for(let c=lo;c<=hi;c+=5){const x=X+c*CM;o+=ln(x,Y,x,Y+(c%10?6:11),'#55697a',2)+(c%10||!c?'':tx(x,Y+30,Math.abs(c),'#6b7f8a',13))}
 for(const s of[-1,1]){o+=`<circle cx="${f1(X+s*fl*CM)}" cy="${Y}" r="${s>0?9:6}" fill="${INK}"/>`+tx(X+s*fl*CM,Y-14,'焦点',INK,14)}return o+tx(606,Y-10,'(cm)','#6b7f8a',13,'end')};
const arrowG=(x,y0,y1,c,w=7,dash=false)=>{const d=y1-y0,s=Math.sign(d)||1;return Math.abs(d)<4?'':`<path d="M${f1(x)} ${f1(y0)}L${f1(x)} ${f1(y1-s*12)}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="7 5"':''}/><path d="M${f1(x-11)} ${f1(y1-s*16)}L${f1(x)} ${f1(y1)}L${f1(x+11)} ${f1(y1-s*16)}Z" fill="${c}"/>`};
const eyeG=(x,y,deg=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})"><path d="M-20 0Q0 -16 20 0Q0 16 -20 0Z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-4" r="7" fill="${INK}"/></g>`;

/* ---- 凸レンズの像（実像とスクリーン。見る向きを変えられる） ---- */
{
// 3次元の位置（x：光軸、y：上、z：手前）を、見る向き yaw で図に写す
const M={dist:30,fl:10,yaw:0,key:''},g=glide(),LX=290,Y=225,H=8,amin=f=>Math.max(38*f/(38-f),1.3*f); // 像とスクリーンが、図の中に収まる所まで
$('vqc1').innerHTML='<rect id="vqch0" width="620" height="450" rx="18" fill="#f3f8fa" style="cursor:grab;touch-action:none"/><g style="pointer-events:none"></g>'+hit('vqch1')+hit('vqch2');
let V0=null;const pj=(x,y,z)=>{const p=V0.yaw*DEG,c=Math.cos(p),s=Math.sin(p),q=p*.3;return[LX+(x*c+z*s)*CM,Y-(y*Math.cos(q)+(x*s-z*c)*Math.sin(q))*CM]};
const P=(...a)=>pj(...a).map(f1).join(' '),poly=(L,fill,st='none',w=2,e='')=>`<path d="M${L.map(p=>P(...p)).join('L')}Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`,sg3=(a,b,c,w,e='')=>`<path d="M${P(...a)}L${P(...b)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`;
// 物体の形：横から見るときは矢印、ななめや後ろから見るときは「F」の字（y-z の面）。像は y と z の向きが逆になり、m 倍になる
const FP=[[0,-1.9],[H,-1.9],[H,3.3],[H-1.7,3.3],[H-1.7,-.1],[H-3.4,-.1],[H-3.4,2.4],[H-5.1,2.4],[H-5.1,-.1],[0,-.1]];
const shape=(x,m,c,fo)=>{const Y_=y=>y*m;return(fo<1?`<g opacity="${1-fo}">${sg3([x,0,0],[x,Y_(H-1.4),0],c,7)+poly([[x-1.3*Math.abs(m),Y_(H-2),0],[x,Y_(H),0],[x+1.3*Math.abs(m),Y_(H-2),0]],c)}</g>`:'')+(fo>0?`<g opacity="${fo}">${poly(FP.map(([y,z])=>[x,y*m,z*m]),c,'#fff',1.5)}</g>`:'')};
const step=dt=>{const gk=g.step({dist:M.dist,fl:M.fl,yaw:M.yaw},dt);if(gk===M.key)return;M.key=gk;V0=g.V;const f=g.V.fl,a=Math.max(g.V.dist,amin(f)),b=f*a/(a-f),m=-b/a,yw=g.V.yaw,fo=clamp((yw-4)/10,0,1),side=clamp(1-yw/25,0,1);
 let o=sg3([-41,0,0],[45,0,0],'#55697a',2.5);
 if(side>0){let t='';for(let c=-40;c<=40;c+=5){t+=sg3([c,0,0],[c,c%10?-.9:-1.6,0],'#55697a',2);if(c%10===0&&c){const[x,y]=pj(c,-4.3,0);t+=tx(x,y,Math.abs(c),'#6b7f8a',13)}}o+=`<g opacity="${side}">${t}${tx(606,Y-10,'(cm)','#6b7f8a',13,'end')}</g>`}
 for(const s of[-2,2]){const[x,y]=pj(s*f,0,0);o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+(side>.5?tx(x,y-12,'2倍','#55697a',13):'')}
 // レンズ：横から見た形と、ななめから見た円
 if(side>0){const[x0,y0]=pj(0,16,0),[x1,y1]=pj(0,-16,0),[a1,b1]=pj(3.7,0,0),[a2,b2]=pj(-3.7,0,0);o+=`<path d="M${f1(x0)} ${f1(y0)}Q${f1(a1)} ${f1(b1)} ${f1(x1)} ${f1(y1)}Q${f1(a2)} ${f1(b2)} ${f1(x0)} ${f1(y0)}Z" fill="#d6eefa" fill-opacity="${.85*side}" stroke="#3b7fa6" stroke-width="3" stroke-opacity="${side}"/>`}
 if(yw>.5){const C=[];for(let k=0;k<36;k++)C.push([0,16*Math.cos(k*10*DEG),16*Math.sin(k*10*DEG)]);o+=poly(C,'#d6eefa','#3b7fa6',3,`fill-opacity="${.6*(1-side)}" stroke-opacity="${1-side}"`)}
 // スクリーン
 const sh=Math.abs(m)*H+2.5,sz=Math.abs(m)*4.5+2.5;o+=poly([[b,3,-sz],[b,3,3],[b,-sh,3],[b,-sh,-sz]],'#fffbe8',INK,2.5,'fill-opacity=".8"');{const[x,y]=pj(b,3,0);o+=tx(x,y-12,'スクリーン','#55697a',14)}
 // 光：物体の先から出て、像の先に集まる。①光軸に平行→焦点を通る、②レンズの中心→まっすぐ
 const tip=[-a,H,0],it=[b,m*H,0];if(yw<15)for(const s of[-12,-6,6,12])o+=`<path d="M${P(...tip)}L${P(0,s,0)}L${P(...it)}" fill="none" stroke="${RC}" stroke-width="2" opacity=".3"/>`;
 const r2=(p,q,r,c)=>{const[a1,b1]=pj(...p),[a2,b2]=pj(...q),[a3,b3]=pj(...r);return`<path d="M${f1(a1)} ${f1(b1)}L${f1(a2)} ${f1(b2)}L${f1(a3)} ${f1(b3)}" fill="none" stroke="${c}" stroke-width="4.5" stroke-linejoin="round"/>`+ah(a1,b1,a2,b2,c)+ah(a2,b2,a3,b3,c,.4)};
 o+=r2(tip,[0,H,0],it,RC)+r2(tip,[0,0,0],it,GR);
 for(const s of[-1,1]){const[x,y]=pj(s*f,0,0);o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${s>0?9:6}" fill="${INK}"/>`+(side>.5?tx(x,y-14,'焦点',INK,14):'')}
 o+=shape(-a,1,BL,fo)+shape(b,m,RC,fo);{const[x,y]=pj(-a,-3.2,0);o+=tx(x,y+16,'物体',BL,17)}{const[x,y]=pj(b,m*H,0);o+=tx(x,y+26,'像',RC,17)}
 if(yw>15){const[x,y]=pj(-a-6,H+3,0);o+=eyeG(x-6,y-6,20)+tx(x-6,y-28,'ここから見る','#55697a',14)}
 $('vqc1').children[1].innerHTML=o;{const[x,y]=pj(-a,H/2,0);at('vqch1',x,y)}{const[x,y]=pj(f,0,0);at('vqch2',x,y)}
 const F=M.fl,A=M.dist,B=F*A/(A-F),z=A>2*F?0:A===2*F?1:2,nb=Math.abs(B-rd(B))<1e-9?B:'約'+(Math.round(B*10+1e-7)/10).toFixed(1);$('vqcvo').textContent=yw<1?'横から':yw<40?'ななめから':'物体の後ろから';setv('vqcv',M.yaw);
 rows('vqctab',[['焦点距離',`${F}cm`],['物体の位置',['焦点距離の2倍より遠い','焦点距離の2倍','焦点と、焦点距離の2倍の間'][z]],['像の位置',['焦点と、焦点距離の2倍の間','焦点距離の2倍','焦点距離の2倍より遠い'][z]],['像の大きさ',['物体より小さい','物体と同じ','物体より大きい'][z]],['像の向き','上下も左右も逆'],['レンズから',`物体 ${A}cm　像 ${nb}cm`]]);
 put('vqcsay',yw>=15?'物体と像を、同じ向き（光の進む向き）から見くらべると、像は物体と<b>上下も左右も逆</b>になっています。「F」の字の向きを見くらべてみよう。':z===1?'物体が焦点距離の<b>2倍</b>の位置にあるとき、像も2倍の位置にでき、大きさは物体と<b>同じ</b>です。':'光軸に平行な光は、レンズを通ると<b>焦点</b>を通ります。物体を焦点に<b>近づける</b>ほど、像はレンズから<b>遠く</b>なり、<b>大きく</b>なります。スクリーンにうつる像を<b>実像</b>といいます。')};
const cw=()=>Math.cos(M.yaw*DEG);
dragOn('vqc1','vqch1',p=>{const a=clamp((LX-p.x)/CM/cw(),amin(M.fl),40);g.hold('dist',a);M.dist=Math.max(Math.ceil(amin(M.fl)),rd(a))},null,()=>g.free('dist'));
dragOn('vqc1','vqch2',p=>{const f=clamp((p.x-LX)/CM/cw(),6,14);g.hold('fl',f);M.fl=rd(f);const lo=Math.ceil(amin(M.fl));if(M.dist<lo)M.dist=lo},null,()=>g.free('fl'));
let x0=0,y0=0;dragOn('vqc1','vqch0',p=>{M.yaw=clamp(y0+(p.x-x0)/4,0,65)},p=>{x0=p.x;y0=M.yaw});
inp('vqcv',v=>M.yaw=v);
animate($('vqc1'),step);
parts.lens={get:()=>({dist:M.dist,fl:M.fl,yaw:M.yaw}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- 凸レンズの作図（実像・虚像） ---- */
{
const M={dist:25,fl:10,r:0,key:''},g=glide(),LX=300,Y=250,H=7,RCs=[RC,GR,PU],UR=(606-LX)/CM;
$('vqd1').innerHTML='<defs><clipPath id="vqdclip"><rect x="2" y="2" width="616" height="446" rx="18"/></clipPath></defs><g clip-path="url(#vqdclip)"></g>'+hit('vqdh1')+hit('vqdh2');
const X=u=>LX+u*CM,Yp=v=>Y-v*CM;
// 折れ線の先頭から fr の割合だけかく
const part=(P,fr,c,w=4)=>{if(fr<=0)return'';let L=0;const d=[];for(let i=1;i<P.length;i++){d.push(Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));L+=d.at(-1)}let rest=L*fr,s=`M${f1(X(P[0][0]))} ${f1(Yp(P[0][1]))}`;
 for(let i=1;i<P.length&&rest>0;i++){const t=Math.min(1,rest/d[i-1]),x=P[i-1][0]+(P[i][0]-P[i-1][0])*t,y=P[i-1][1]+(P[i][1]-P[i-1][1])*t;s+=`L${f1(X(x))} ${f1(Yp(y))}`;rest-=d[i-1]}
 let o=`<path d="${s}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;for(let i=1;i<P.length;i++)if(fr>=1)o+=ah(X(P[i-1][0]),Yp(P[i-1][1]),X(P[i][0]),Yp(P[i][1]),c,.5);return o};
const ext=(p,q,u)=>[u,p[1]+(q[1]-p[1])*(u-p[0])/(q[0]-p[0])]; // p→q の直線上で、横が u の点
const step=dt=>{const gk=g.step({dist:M.dist,fl:M.fl,r:M.r},dt);if(gk===M.key)return;M.key=gk;const a=g.V.dist,FL=g.V.fl,r=g.V.r,T=[-a,H],near=Math.abs(a-FL)<.05;
 const L1=[T,[0,H],ext([0,H],[FL,0],UR)],L2=[T,[0,0],ext(T,[0,0],UR)],y3=near?0:-H*FL/(a-FL),L3=near?null:[T,[0,y3],[UR,y3]];
 let o=card()+axisG(LX,Y,-40,40,FL)+lensG(LX,Y)+arrowG(X(-a),Y,Yp(H),BL,8)+tx(X(-a),Y+54,'物体',BL,17);
 o+=part(L1,clamp(r,0,1),RCs[0])+part(L2,clamp(r-1,0,1),RCs[1])+(L3?part(L3,clamp(r-2,0,1),RCs[2]):'');
 if(L3&&a<FL&&r>2.3)o+=dl(X(-FL),Y,X(T[0]),Yp(T[1]),PU,2);
 let img='';const inF=(x,y)=>x>16&&x<604&&y>8&&y<442;
 if(!near&&a>FL){const b=FL*a/(a-FL),hi=-H*b/a;if(inF(X(b),Yp(hi)))img=arrowG(X(b),Y,Yp(hi),RC,7)+tx(X(b),Yp(hi)+30,'実像',RC,17)}
 if(!near&&a<FL){const b=FL*a/(FL-a),hi=H*b/a;o+=r>1.9?dl(X(0),Yp(H),X(-b),Yp(hi),RC,2)+dl(X(0),Y,X(-b),Yp(hi),GR,2):'';if(r>2.9&&L3)o+=dl(X(0),Yp(y3),X(-b),Yp(hi),PU,2);
  if(inF(X(-b),Yp(hi)))img=arrowG(X(-b),Y,Yp(hi),RC,7,true)+tx(X(-b),Yp(hi)-12,'虚像',RC,17);
  o+=eyeG(X(36),Yp(-6))+tx(X(36),Yp(-6)+34,'ここからのぞく','#55697a',14)}
 if(r>1.9)o+=img;
 $('vqd1').children[1].innerHTML=o;at('vqdh1',X(-a),Yp(H/2));at('vqdh2',X(FL),Y);
 const F=M.fl,A=M.dist,nr=M.r,kind=A>F?0:A===F?1:2,B=kind===1?0:F*A/Math.abs(A-F),off=kind!==1&&(kind===0?!inF(X(B),Yp(-H*B/A)):!inF(X(-B),Yp(H*B/A)));
 tx2('vqdgo',['1本目の光をかく','2本目の光をかく','3本目の光をかく','はじめから'][nr]);
 const R3=[['①','光軸に平行な光は、レンズで曲がって<b>焦点を通る</b>'],['②','レンズの<b>中心</b>を通る光は、<b>まっすぐ</b>進む'],['③','<b>焦点</b>を通る光は、レンズで曲がって<b>光軸に平行</b>に進む']];
 rows('vqdtab',[...R3.map(([n,s],i)=>[n,s,'grid-template-columns:1.6em 1fr;'+(i<nr?`border-left:6px solid ${RCs[i]}`:'opacity:.45')]),['焦点距離',`${F}cm`],['物体の位置',kind===0?`焦点の外側（${A}cm）`:kind===1?`焦点の上（${A}cm）`:`焦点の内側（${A}cm）`],['できる像',nr<2?'2本かくと分かる':kind===0?'実像（上下左右が逆）':kind===1?'できない':'虚像（同じ向きで大きい）']]);
 put('vqdsay',nr<2?'物体の先から出る光のうち、進み方が決まっている<b>3本</b>を使います。2本かけば、像の先の位置が決まります。':kind===1?'物体が<b>焦点の上</b>にあると、レンズを通った光は平行に進み、<b>像はできません</b>。':kind===0?`レンズを通った光が<b>集まる点</b>に、<b>実像</b>ができます。スクリーンにうつすことができます。${off?'今は、像が図の外にできています。':''}`:`光は集まらずに広がります。レンズをのぞくと、光が来たように見える点に<b>虚像</b>が見えます（スクリーンにはうつりません）。${off?'今は、像が図の外にできています。':''}`)};
$('vqdgo').onclick=()=>{M.r=M.r>=3?0:M.r+1;if(!M.r)g.clear()};
dragOn('vqd1','vqdh1',p=>{const a=clamp((LX-p.x)/CM,3,38);g.hold('dist',a);M.dist=rd(a)},null,()=>g.free('dist'));
dragOn('vqd1','vqdh2',p=>{const f=clamp((p.x-LX)/CM,6,14);g.hold('fl',f);M.fl=rd(f)},null,()=>g.free('fl'));
animate($('vqd1'),step);
parts.lensdraw={get:()=>({dist:M.dist,fl:M.fl,r:M.r}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- 虚像とは ---- */
{
const M={dist:6,ey:2,scr:false,n:0,re:false,rd:22,key:''},g=glide(),LX=330,Y=235,H=5,FL=10,EX=34;
$('vqi1').innerHTML='<defs><clipPath id="vqiclip"><rect x="2" y="2" width="616" height="446" rx="18"/></clipPath></defs><g clip-path="url(#vqiclip)"></g>'+hit('vqih1')+hit('vqih2');
const X=u=>LX+u*CM,Yp=v=>Y-v*CM;
const see=(cap,o)=>`<circle cx="525" cy="112" r="68" fill="#fff" stroke="#3b7fa6" stroke-width="3"/>`+tx(525,34,cap,'#55697a',14)+o;
const step=dt=>{const gk=g.step({dist:M.dist,ey:M.ey,n:M.n,re:+M.re,rd:M.rd},dt),k=[gk,M.scr,M.n,M.re].join();if(k===M.key)return;M.key=k;const n=g.V.n,o1=u=>`opacity="${clamp(u,0,1).toFixed(2)}"`;segV();
 if(M.re){const a=g.V.rd,b=FL*a/(a-FL),hi=-H*b/a,I=[b,hi];let o=card()+axisG(LX,Y,-45,40,FL)+lensG(LX,Y);
  if(n>.02)for(const v of[H,0,-6]){const q=[X(0)+(X(b)-X(0))*clamp(n,0,1),Yp(v)+(Yp(hi)-Yp(v))*clamp(n,0,1)];o+=ray(X(-a),Yp(H),X(0),Yp(v),RC,3.5)+ray(X(0),Yp(v),q[0],q[1],RC,3.5)}
  if(n>1.02)o+=`<g ${o1(n-1)}><rect x="${f1(X(b)-1)}" y="${f1(Yp(4))}" width="10" height="${f1((4-hi+3)*CM)}" fill="#fffbe8" stroke="${INK}" stroke-width="2.5"/>${tx(X(b)+5,Yp(4)-10,'スクリーン','#55697a',14)}${arrowG(X(b),Y,Yp(hi),RC,7)}${tx(X(b)+5,Yp(hi)+48,'実像',RC,17)}</g>`+see('スクリーンにうつるもの',`<g ${o1(n-1)}>${arrowG(525,84,84+Math.min(62,32*b/a),RC,8)}</g>`);
  o+=arrowG(X(-a),Y,Yp(H),BL,8)+tx(X(-a),Y+52,'物体',BL,17);$('vqi1').children[1].innerHTML=o;at('vqih1',X(-a),Yp(H/2));at('vqih2',-99,-99);
  tx2('vqigo',['光の道すじを見る','光が集まる所にスクリーンを置く','はじめから'][Math.min(2,M.n)]);$('vqis').hidden=true;
  rows('vqitab',[['物体の位置',`焦点の外側（${M.rd}cm）`],['光',M.n?'本当に1点に集まる':'？'],['スクリーン',M.n>1?'うつる（上下左右が逆）':'？']]);
  put('vqisay',['物体を、焦点の<b>外側</b>に置きました。物体から出た光は、レンズを通ったあとどうなるかな？','レンズを通った光が、<b>本当に1点に集まって</b>います。','光が本当に集まっているので、スクリーンに<b>うつります</b>。これが<b>実像</b>です。虚像とくらべてみよう。'][Math.min(2,M.n)]);return}
 const a=g.V.dist,ey=g.V.ey,b=FL*a/(FL-a),hv=H*b/a,Vt=[-b,hv];
 let o=card()+axisG(LX,Y,-45,40,FL)+lensG(LX,Y);
 // 目に入る光：虚像の先と目を結ぶ線が、レンズを通る点で曲がって目に届く
 const Ly=e=>Vt[1]+(e-Vt[1])*(0-Vt[0])/(EX-Vt[0]),L=[Ly(ey+.7),Ly(ey-.7)],ok=L.every(v=>Math.abs(v)<15),u1=clamp(n,0,1),u2=clamp(n-1,0,1),u3=clamp(n-2,0,1);
 if(ok&&u1>0){const go=(x0,y0,x1,y1,t)=>t<=0?'':ray(x0,y0,x0+(x1-x0)*t,y0+(y1-y0)*t,RC,3.5),ta=clamp(u1*2,0,1),tb=clamp(u1*2-1,0,1);
  if(u1>.98)o+=`<path d="M${X(-a)} ${Yp(H)}L${X(0)} ${f1(Yp(L[0]))}L${X(EX)} ${f1(Yp(ey+.7))}L${X(EX)} ${f1(Yp(ey-.7))}L${X(0)} ${f1(Yp(L[1]))}Z" fill="#ffb27a" opacity=".35"/>`;
  for(const[l,e]of[[L[0],ey+.7],[L[1],ey-.7]])o+=(u2>0?dl(X(0),Yp(l),X(0)+(X(Vt[0])-X(0))*u2,Yp(l)+(Yp(Vt[1])-Yp(l))*u2,'#d24b3a',2.5):'')+go(X(-a),Yp(H),X(0),Yp(l),ta)+go(X(0),Yp(l),X(EX),Yp(e),tb)}
 if(!ok)o+=tx(X(EX)-10,Yp(ey)+44,'レンズを通して見えない',GY,15,'end');
 if(M.scr)o+=`<rect x="${f1(X(-b)-5)}" y="${f1(Yp(hv+6))}" width="10" height="${f1((hv+12)*CM)}" fill="#fffbe8" stroke="${INK}" stroke-width="2.5"/>`+tx(X(-b),Yp(-6)+22,'何もうつらない','#55697a',15);
 if(u3>0)o+=`<g ${o1(u3)}>${arrowG(X(-b),Y,Yp(hv),RC,6,true)+tx(X(-b),Yp(hv)-12,'虚像',RC,17)}</g>`;
 o+=arrowG(X(-a),Y,Yp(H),BL,8)+tx(X(-a),Y+52,'物体',BL,17)+eyeG(X(EX)+16,Yp(ey),0)+tx(X(EX)+16,Yp(ey)-24,'目',INK,16);
 // 目に見えるもの
 {const mm=b/a,h=Math.min(74,16*mm),yb=150;o+=see('レンズをのぞくと見えるもの',ok?`<g opacity=".4">${arrowG(491,yb,yb-16,BL,6)}</g>`+tx(491,yb+18,'もとの大きさ','#8a9aa3',11)+arrowG(553,yb,yb-h,BL,8)+tx(553,yb+18,`${n1(mm)}倍`,BL,14):tx(525,118,'見えない',GY,16))}
 $('vqi1').children[1].innerHTML=o;at('vqih1',X(-a),Yp(H/2));at('vqih2',X(EX)+16,Yp(ey));
 const A=M.dist,B=FL*A/(FL-A),fm=v=>Math.abs(v-rd(v))<1e-9?v:'約'+(Math.round(v*10+1e-7)/10).toFixed(1);tx2('vqis',M.scr?'スクリーンをどける':'虚像の位置にスクリーンを置く');$('vqis').hidden=M.n<3;
 tx2('vqigo',['光の道すじを見る','目が「光が来た」と感じる向きへのばす','大きな物体が見える場所をさがす','はじめから'][M.n]);
 rows('vqitab',[['物体の位置',`焦点の内側（${A}cm）`],['見える大きさ',`物体の${fm(B/A)}倍・同じ向き`],['虚像の位置',M.n>2?`レンズの左 ${fm(B)}cm`:'？']]);
 put('vqisay',!ok?'目の位置が高すぎるか低すぎて、レンズを通った光が目に入りません。目を動かしてみよう。':M.scr?'虚像の位置にスクリーンを置いても、<b>何もうつりません</b>。光は、そこを通っていないからです。「実像」に切りかえて、くらべてみよう。':['虫めがねをのぞくと、物体が<b>大きく</b>見えます。でも、その大きな物体は、どこにあるのでしょう？','物体から出た光は、レンズで<b>曲がって</b>から目に入ります。','でも目は、光が<b>まっすぐ来た</b>と感じます。だから、点線の先から光が来たように見えます。','点線が集まる所に、大きな物体が<b>あるように見えます</b>。これが<b>虚像</b>です。実際には、そこに物体も光もありません。鏡にうつる像も虚像です。'][M.n])};
const segV=()=>{press($('vqim0'),!M.re);press($('vqim1'),M.re)};
const go0=()=>{M.n=0;M.scr=false;delete g.V.n;M.key=''};
$('vqigo').onclick=()=>{if(M.n>=(M.re?2:3))go0();else M.n++;M.scr=false};[0,1].forEach(i=>$('vqim'+i).onclick=()=>{M.re=!!i;go0()});
$('vqis').onclick=()=>M.scr=!M.scr;
dragOn('vqi1','vqih1',p=>{const v=(LX-p.x)/CM;if(M.re){const a=clamp(v,16,38);g.hold('rd',a);M.rd=rd(a);return}const a=clamp(v,2,8);g.hold('dist',a);M.dist=rd(a)},null,()=>g.free('dist','rd'));
dragOn('vqi1','vqih2',p=>{const e=clamp((Y-p.y)/CM,-12,16);g.hold('ey',e);M.ey=rd(e)},null,()=>g.free('ey'));
animate($('vqi1'),step);
parts.virtual={get:()=>({dist:M.dist,ey:M.ey,scr:M.scr,n:M.n,re:M.re,rd:M.rd}),start:d=>{if(d)Object.assign(M,d);g.clear();M.key='';step(0)}};
}

/* ---- レンズをのぞく（立体の実験台。スクリーンにうつる像と、のぞいて見える像） ---- */
{
// 位置は cm（x：光軸の右向き、0がレンズ、y：上、z：手前）。v は見る向き（0＝横から、100＝レンズをのぞく）。auto：スクリーンを像の所へ自動で合わせる
const M={u:24,sx:28,v:0,auto:false,w:0,key:'',q:1,v0:0,v1:0},g=glide(),F=10,RL=11,FX=640,FY=-10.5,SX=[12,46],mix=(a,b,u)=>a+(b-a)*u,e3=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
// 像のできる所（レンズからの距離）。焦点の内側では、スクリーンにうつる像はないので、いちばん遠くに置いておく
const foc=u=>u>F?clamp(u*F/(u-F),...SX):SX[1];
// ろうそく（まん中が光軸。先の高さ TP）
const TP=4.8,candle='<circle cy="3.1" r="4" fill="url(#vqpgw)"/><rect x="-1.5" y="-4.7" width="3" height="6" rx=".3" fill="#fffdf6" stroke="#233b47" stroke-width=".22"/><path d="M0 1.3V2.1" stroke="#233b47" stroke-width=".24"/><path d="M0 1.7C-1.5 2.2 -1.2 3.5 0 4.8C1.2 3.5 1.5 2.2 0 1.7Z" fill="#ff8a1f" stroke="#c65a00" stroke-width=".14"/><path d="M0 1.9C-.8 2.3 -.6 3 0 3.7C.6 3 .8 2.3 0 1.9Z" fill="#ffe25a"/>';
/* ぼやけた像。SVGのぼかし（filter）は毎回計算し直すので重い。ぼかした絵を7段階、はじめに1回だけ作っておき、となりの2枚を重ねて間の値を出す */
const LV=[.18,.3,.5,.8,1.3,2.1,3.4],PIC=[];
const pic=i=>{if(PIC[i])return;const s=LV[i],n=s<.4?256:s<1?160:96,k=n/32,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(k,0,0,-k,n/2,n/2);
 const gl=x.createRadialGradient(0,3.1,0,0,3.1,4);gl.addColorStop(0,'rgba(255,215,106,.8)');gl.addColorStop(1,'rgba(255,215,106,0)');x.fillStyle=gl;x.beginPath();x.arc(0,3.1,4,0,7);x.fill();
 const sh=(d,f,l,w)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(l){x.strokeStyle=l;x.lineWidth=w;x.stroke(p)}};
 sh('M-1.5 -4.7H1.5V1.3H-1.5Z','#fffdf6','#233b47',.22);sh('M0 1.3V2.1',0,'#233b47',.24);sh('M0 1.7C-1.5 2.2 -1.2 3.5 0 4.8C1.2 3.5 1.5 2.2 0 1.7Z','#ff8a1f','#c65a00',.14);sh('M0 1.9C-.8 2.3 -.6 3 0 3.7C.6 3 .8 2.3 0 1.9Z','#ffe25a');
 const im=x.getImageData(0,0,n,n),d=im.data,N=n*n;let a=new Float32Array(N*4),b=new Float32Array(N*4);for(let j=0;j<N*4;j+=4){const t=d[j+3]/255;a[j]=d[j]*t;a[j+1]=d[j+1]*t;a[j+2]=d[j+2]*t;a[j+3]=d[j+3]}
 // ガウス形の重みで、横・縦の順にならす
 const R=Math.ceil(s*k*2.6),W=[];let sum=0;for(let j=-R;j<=R;j++){const w=Math.exp(-j*j/(2*s*s*k*k));W.push(w);sum+=w}
 for(const[p,q]of[[1,n],[n,1]]){b.fill(0);for(let o=0;o<n;o++)for(let e=0;e<n;e++){const at=(o*q+e*p)*4;for(let j=Math.max(-R,-e);j<=Math.min(R,n-1-e);j++){const w=W[j+R]/sum,f=at+j*p*4;if(a[f+3])for(let c=0;c<4;c++)b[at+c]+=a[f+c]*w}}[a,b]=[b,a]}
 for(let j=0;j<N*4;j+=4){const t=a[j+3]/255||1;d[j]=a[j]/t;d[j+1]=a[j+1]/t;d[j+2]=a[j+2]/t;d[j+3]=a[j+3]}x.putImageData(im,0,0);PIC[i]=c.toDataURL()};
// 図の部品は最初に全部作っておき、動かすときは、変わった所だけを書きかえる
const im7=LV.map(()=>'<image x="-16" y="-16" width="32" height="32" transform="scale(1 -1)" preserveAspectRatio="none" display="none"/>').join(''),fz=c=>`<g class="${c}"><g>${candle}</g>${im7}</g>`,stand=c=>`<path class="${c}l" stroke="#7b8d97" stroke-linecap="round"/><ellipse class="${c}b" fill="#5c6f7a"/>`,lb=(c,s,f,z)=>tx(0,0,s,f,z).replace('<text',`<text class="${c}"`);
$('vqp1').innerHTML='<defs><clipPath id="vqpcl"><rect width="620" height="450" rx="18"/></clipPath><clipPath id="vqpsc"><path/></clipPath><clipPath id="vqplc"><path/></clipPath><radialGradient id="vqpgw"><stop offset="0" stop-color="#ffd76a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs><rect id="vqph0" width="620" height="450" rx="18" fill="#f3f8fa" style="cursor:grab;touch-action:none"/><g clip-path="url(#vqpcl)" style="pointer-events:none">'
 +'<path class="bd" fill="#dfeaf0" stroke="#b9ccd6" stroke-width="2"/><path class="tk" stroke="#c5d6df" stroke-width="1.5"/><path class="ax" stroke="#55697a" stroke-width="2.5" stroke-linecap="round"/>'
 +`<g class="Lsc">${stand('sp')}<path class="sb" fill="#fffef6" stroke="${INK}" stroke-width="3"/><g clip-path="url(#vqpsc)">${fz('si')}</g>${lb('st','スクリーン','#55697a',15)}</g>`
 +`<g class="Lle">${stand('lp')}<path class="lg"/><path class="lh" fill="#f1efe8"/><g clip-path="url(#vqplc)">${fz('li')}</g><path class="lr" stroke="#3b7fa6"/></g>`
 +`<g class="Lcd">${stand('cp')}<g class="cn">${candle}</g></g>`
 +`<g class="Lmk"><path class="md" stroke="${INK}" stroke-width="2" stroke-dasharray="3 5"/><circle class="m0" r="7" fill="${INK}"/><circle class="m1" r="7" fill="${INK}"/>${lb('t0','焦点',INK,16)}${lb('t1','焦点',INK,16)}${lb('t2','物体',BL,17)}</g>`
 +`<g class="Lry" fill="none" stroke-linejoin="round"><path class="r0" stroke="${RC}" stroke-width="2" opacity=".3"/><path class="r1" stroke="${RC}" stroke-width="4.5"/><path class="r2" stroke="${GR}" stroke-width="4.5"/><g class="ra"></g></g></g>`+hit('vqph1')+hit('vqph2');
const E={},top=$('vqp1').children[2];for(const e of top.querySelectorAll('[class]'))E[e.getAttribute('class')]=e;const csc=$('vqpsc').firstChild,clc=$('vqplc').firstChild;
const set=(e,a)=>{const c=e.c0??={};for(const k in a){const v=''+a[k];if(c[k]!==v){c[k]=v;e.setAttribute(k,v)}}},show=(e,o)=>{set(e,o>.004?{display:'inline',opacity:o.toFixed(2)}:{display:'none'});return o>.004};
// ぼやけ方 s（ろうそくを描いた目もりでの広がり）に合わせて、くっきりした絵と、ぼかした絵を重ねる
const fuzz=(e,s)=>{const L=[0,...LV],o=[0,0,0,0,0,0,0,0];s=Math.min(s,LV[6]);let i=0;while(i<6&&s>L[i+1])i++;const t=i?Math.log(s/L[i])/Math.log(L[i+1]/L[i]):clamp((s-.03)/(L[1]-.03),0,1);o[i]=1-t*t*t;o[i+1]=t;
 o.forEach((v,j)=>{const n=e.children[j];if(show(n,v)&&j){pic(j-1);set(n,{href:PIC[j-1]})}})};
let C=null;
const cam=v=>{const e=v/100,a=mix(-24,90,e)*DEG,t=mix(10,1.5,e)*DEG,R=mix(84,34,e),X=mix(6,0,e),Y=mix(-.5,0,e),d=[Math.cos(t)*Math.sin(a),Math.sin(t),Math.cos(t)*Math.cos(a)],r=[Math.cos(a),0,-Math.sin(a)],u=[-Math.sin(t)*Math.sin(a),Math.cos(t),-Math.sin(t)*Math.cos(a)],c=[X+R*d[0],Y+R*d[1],R*d[2]],dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
 return{c,P(x,y,z){const p=[x-c[0],y-c[1],z-c[2]],k=FX/Math.max(.5,-dot(p,d));return[310+k*dot(p,r),225-k*dot(p,u),k]},
 // レンズの中に見える像の、中心と大きさ（正なら物体と同じ向き、負なら逆）。像の位置 uF/(u−F) に (u−F) をかけた形で計算するので、焦点の所でも途切れない
 I(o){const n=o-F,q=[o*F-n*c[0],-n*c[1],-n*c[2]],w=-dot(q,d)||1e-6,s=-FX*F/w,z=1/(1+(s/110)**4)**.25;return[310+FX*dot(q,r)/w*z,225-FX*dot(q,u)/w*z,s*z,s]}}};
const pt=p=>f1(p[0])+' '+f1(p[1]),path=L=>'M'+L.map(pt).join('L')+'Z',sg=(a,b)=>`M${pt(a)}L${pt(b)}`;
const hull=L=>{L=[...L].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=q=>{const o=[];for(const p of q){while(o.length>1){const a=o[o.length-2],b=o[o.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>0)break;o.pop()}o.push(p)}o.pop();return o};return h(L).concat(h([...L].reverse()))};
const RIM=[...Array(72)].map((_,i)=>[Math.cos(i*5*DEG),Math.sin(i*5*DEG)]);
const post=(c,x,y)=>{const p=C.P(x,y,0),q=C.P(x,FY,0);set(E[c+'l'],{d:sg(p,q),'stroke-width':f1(Math.max(2,.55*q[2]))});set(E[c+'b'],{cx:f1(q[0]),cy:f1(q[1]),rx:f1(2.2*q[2]),ry:f1(.7*q[2])})};
const mx=(x,y,a,b=-a)=>`translate(${f1(x)} ${f1(y)}) scale(${a.toFixed(3)} ${b.toFixed(3)})`,txt=(e,x,y)=>set(e,{x:f1(x),y:f1(y)});
// のぞいたときのぼやけ方。焦点の内側ではくっきり。外側では、像が目に近いほどぼやける
const haze=u=>{if(u<=F)return .85*e3((u-9.1)/.9);const b=u*F/(u-F);return clamp((b-18.4)*.13*u/b,0,.85)};
let made=0,ord=null;
const step=dt=>{
 if(made<7)pic(made++);
 if(M.q<1){M.q=Math.min(1,M.q+dt/1.4);const t=M.q;M.v=mix(M.v0,M.v1,t*t*t*(t*(6*t-15)+10));if(M.q===1)M.v=M.v1}
 M.w=clamp(M.w+(M.auto?dt:-dt)/.5,0,1);
 const gk=g.step({u:M.u,sx:M.sx},dt),k=[gk,M.v.toFixed(2),M.q===1,M.w,M.auto].join();if(k===M.key)return;M.key=k;
 const u=g.V.u,sx=mix(g.V.sx,foc(u),e3(M.w)),v=M.v,b=Math.abs(u-F)<.02?1e6:u*F/(u-F);C=cam(v);const P=C.P,side=1-e3((v-26)/22),eye=C.c[0],back=eye>0;
 if(ord!==back){ord=back;top.append(...(back?['Lcd','Lmk','Lle','Lsc','Lry']:['Lsc','Lle','Lcd','Lmk','Lry']).map(n=>E[n]))}
 // 台・目盛り・光軸
 const xr=Math.min(50,v>45?eye-4:50);let d='';for(let x=-30;x<=xr;x+=5)d+=sg(P(x,FY,-7),P(x,FY,7));
 set(E.bd,{d:path([P(-34,FY,-7),P(xr,FY,-7),P(xr,FY,7),P(-34,FY,7)])});set(E.tk,{d});set(E.ax,{d:sg(P(-34,0,0),P(xr,0,0)),opacity:(.25+.75*side).toFixed(2)});
 // スクリーン：物体とスクリーンの位置から、像のぼやけ方を計算する
 if(show(E.Lsc,side)){const h=11,q=path([P(sx,h,-h),P(sx,h,h),P(sx,-9.6,h),P(sx,-9.6,-h)]),rad=6*Math.abs(1-sx/b),m=-sx/u,o=P(sx,0,0),y=P(sx,1,0),z=P(sx,0,1),t=P(sx,h+1.6,0);post('sp',sx,-9.6);set(E.sb,{d:q});set(csc,{d:q});
  set(E.si,{transform:`matrix(${[(z[0]-o[0])*m,(z[1]-o[1])*m,(y[0]-o[0])*m,(y[1]-o[1])*m,o[0],o[1]].map(n=>n.toFixed(3)).join(' ')})`,opacity:clamp(1.15-rad/7,.12,1).toFixed(2)});fuzz(E.si,rad*.42*u/sx);txt(E.st,t[0],t[1])}
 // 光の線：ろうそくの先から出て、レンズで曲がる
 if(show(E.Lry,side)){let ar='';const go=(y0,c)=>{const sl=-(TP-y0)/u-y0/F,x1=Math.min(48,Math.abs(sl)>.01?Math.max(4,((sl>0?15:-15)-y0)/sl):48),a=P(-u,TP,0),q=P(0,y0,0),z=P(x1,y0+sl*x1,0);if(c)ar+=ah(a[0],a[1],q[0],q[1],c)+ah(q[0],q[1],z[0],z[1],c,.35);return`M${pt(a)}L${pt(q)}L${pt(z)}`};
  set(E.r0,{d:go(-8)+go(-4)+go(8)});set(E.r1,{d:go(TP,RC)});set(E.r2,{d:go(0,GR)});E.ra.innerHTML=ar}
 if(show(E.Lmk,side)){let l='';[-F,F].forEach((x,i)=>{const p=P(x,0,0),q=P(x,-7.6,0);set(E['m'+i],{cx:f1(p[0]),cy:f1(p[1])});l+=`M${pt(p)}V${f1(q[1]-15)}`;txt(E['t'+i],q[0],q[1])});set(E.md,{d:l});const q=P(-u,TP+3,0);txt(E.t2,q[0],q[1])}
 const cp=P(-u,0,0);post('cp',-u,-4.6);set(E.cn,{transform:mx(cp[0],cp[1],cp[2])});
 // レンズと、その中に見えるもの
 const rim=[];for(const[c,s]of RIM){rim.push(P(0,c*RL,s*RL));for(const x of[-1.3,1.3])rim.push(P(x,c*5.6,s*5.6))}const hp=path(hull(rim)),th=back?e3((v-14)/14):0;post('lp',0,-RL);
 set(E.lg,{d:hp,fill:back?'#e3f4fb':'#d6eefa','fill-opacity':back?(.5+.5*th).toFixed(2):.7});set(E.lr,{d:hp,fill:'#bfe6f7','fill-opacity':back?.14:0,'stroke-width':f1(3.5+6*e3((v-55)/40))});
 // 目が像のちょうど上にくる所では、向きが入れかわる。ぼやけた光だけを残して、なめらかにつなぐ
 const I=C.I(u),far=e3(444/Math.abs(I[3])),hz=(1-far)*e3((v-75)/20);if(show(E.lh,hz))set(E.lh,{d:hp});
 if(show(E.li,th*far)){set(clc,{d:hp});set(E.li,{transform:mx(I[0],I[1],I[2])});fuzz(E.li,haze(u))}
 const on=v<30,h2=P(sx,2,0);at('vqph1',on?cp[0]:-99,cp[1]);at('vqph2',on?h2[0]:-99,h2[1]);
 // 右の表と説明
 const U=M.u,B=U*F/(U-F),S=M.auto?foc(U):M.sx,pk=(M.q<1?M.v1:M.v)>60,ok=U>F&&Math.abs(1-S/B)<.06,nm=x=>{const y=Math.round(x*10)/10;return Math.abs(x-y)<1e-9?y:'約'+y.toFixed(1)};
 tx2('vqpgo',pk?'横から見る':'レンズをのぞく');press($('vqpaf'),M.auto);tx2('vqpvo',v<8?'横から':v<75?'ななめから':'レンズをのぞく');tx2('vqpuo',`レンズから ${U}cm`);setv('vqpv',M.v);setv('vqpu',M.u);
 const see=U<F?`同じ向きで、大きい（${nm(F/(F-U))}倍）`:U===F?'ぼやけて、像はできない':U<17?'ぼやけて、よく見えない':U<21?'ぼやけているが、上下も左右も逆':'上下も左右も逆';
 rows('vqptab',[['物体の位置',U<F?'焦点の内側':U===F?'ちょうど焦点':'焦点の外側'],['スクリーン',ok?'はっきりうつる（逆向き）':U<=F?'どこに置いてもうつらない':'ぼやけている'],['のぞくと',pk?see:'？']]);
 put('vqpsay',U<F?(pk?'レンズを通して、物体と<b>同じ向き</b>で、物体より<b>大きい</b>像が見えます。スクリーンにはうつらない、この像を<b>虚像</b>といいます。虫めがねは、このしくみです。':'物体が焦点の<b>内側</b>にあると、レンズを通った光が<b>広がる</b>ので、スクリーンをどこに置いても像はうつりません。では、レンズをのぞくと？'):U===F?'物体が<b>ちょうど焦点</b>にあると、レンズを通った光は<b>平行</b>に進み、像はできません。':pk?(U<17?'目の近くに光が集まるので、ぼやけて見えます。物体を遠ざけるか、焦点の内側に入れてみよう。':U<21?'<b>上下も左右も逆</b>に見えますが、まだぼやけています。物体をもう少し遠ざけると、はっきり見えます。':'物体が焦点の外側にあると、のぞいた物体は<b>上下も左右も逆</b>に見えます。物体を焦点の<b>内側</b>まで近づけてみよう。'):ok?(M.auto?'物体を動かすと、スクリーンが<b>実像</b>のできる所へついていきます。物体を焦点に近づけるほど、像は<b>遠く</b>にでき、<b>大きく</b>なります。':'光が1点に集まる所にスクリーンがあるので、<b>実像</b>がはっきりうつっています。物体を、焦点に近づけてみよう。'):B>46?'像ができる所が遠すぎて、図の外にあります。':'スクリーンを左右に動かして、像がはっきりうつる所をさがそう。')};
const inv=(px)=>{let a=-34,z=50;for(let i=0;i<30;i++){const c=(a+z)/2;C.P(c,0,0)[0]<px?a=c:z=c}return a};
// 自動を切るときは、スクリーンを今の場所に置いたままにする
const hand=()=>{if(M.auto||M.w){M.sx=mix(g.V.sx,foc(g.V.u),e3(M.w));g.V.sx=M.sx;M.auto=false;M.w=0}};
dragOn('vqp1','vqph1',p=>{const a=clamp(-inv(p.x),4,30);g.hold('u',a);M.u=rd(a)},null,()=>g.free('u'));
dragOn('vqp1','vqph2',p=>{const a=clamp(inv(p.x),...SX);g.hold('sx',a);M.sx=rd(a)},hand,()=>g.free('sx'));
let x0=0,y0=0;dragOn('vqp1','vqph0',p=>{M.q=1;M.v=clamp(y0-(p.x-x0)/3,0,100)},p=>{x0=p.x;y0=M.v});
inp('vqpu',v=>M.u=v,g.live('u'));inp('vqpv',v=>{M.q=1;M.v=v});
$('vqpgo').onclick=()=>{const t=(M.q<1?M.v1:M.v)>60?0:100;M.v0=M.v;M.v1=t;M.q=0};
$('vqpaf').onclick=()=>{if(M.auto)hand();else M.auto=true};
animate($('vqp1'),step);
parts.peek={get:()=>({u:M.u,sx:M.sx,v:M.q<1?M.v1:M.v,auto:M.auto}),start:d=>{if(d){M.u=d.u;M.sx=d.sx;M.v=d.v;M.auto=!!d.auto;M.w=M.auto?1:0}M.q=1;g.clear();M.key='';step(0)}};
}

/* ---- 音の伝わり方（容器の空気をぬく） ---- */
{
// 空気の粒を、ブザーから耳までならべる。ブザーの板がふるえると、ふるえが少しずつとなりの粒へ伝わる
const M={air:100,on:false,ph:0,run:0,amp:0,key:''},g=glide(),PX0=116,JW=300,EX=574,ROWS=[150,178,206,234,262,290,318],SP=13,LAM=96,FQ=1.1,C=LAM*FQ;
const P=[];{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;ROWS.forEach((y,j)=>{for(let x=PX0+(j%2)*6;x<EX-26;x+=SP)P.push([x,y,r(),x<JW])})}
const RED=[[PX0+SP*5,ROWS[3]],[PX0+SP*25,ROWS[3]]];
$('vqk1').innerHTML='<g></g>';
const step=dt=>{if(M.on){M.ph+=dt*2*Math.PI*FQ;M.run+=dt;M.amp=Math.min(1,M.amp+dt*3)}else{M.amp=Math.max(0,M.amp-dt*2);if(M.amp>0)M.ph+=dt*2*Math.PI*FQ;else M.run=0}
 const gk=g.step({air:M.air},dt),k=[gk,M.on,M.amp?M.ph.toFixed(2):0].join();if(k===M.key)return;M.key=k;const a=g.V.air/100,A=8*M.amp,front=PX0+M.run*C;
 // 位置 x の粒のずれ（波の先頭より先の粒は、まだ動かない）
 const u=x=>x>front?0:A*(x<JW?Math.sqrt(a):a)*Math.sin(M.ph-2*Math.PI*(x-PX0)/LAM)*clamp((front-x)/30,0,1);
 let o=card();
 o+=`<path d="M40 372V120A130 52 0 0 1 300 120V372" fill="#e6f3fa" fill-opacity=".45" stroke="#3b7fa6" stroke-width="4"/>`+`<rect x="26" y="372" width="288" height="16" rx="4" fill="#8a9aa3"/>`+tx(170,410,'容器','#55697a',15);
 o+=`<rect x="330" y="364" width="40" height="44" rx="6" fill="#b8c4cc" stroke="${INK}" stroke-width="2.5"/>`+ln(314,380,330,380,'#8a9aa3',8)+tx(350,428,'ポンプ','#55697a',14);
 for(const[x,y,r,inJar]of P){if(inJar&&r>a)continue;o+=`<circle cx="${f1(x+u(x))}" cy="${y}" r="4.6" fill="#7fa6c0"/>`}
 RED.forEach(([x,y])=>{if(x<JW&&a<.05)return;const w=A*(x<JW?Math.sqrt(a):a);o+=(w>.5?ln(x-w,y-13,x+w,y-13,'#d24b3a',2.5)+ln(x-w,y-17,x-w,y-9,'#d24b3a',2.5)+ln(x+w,y-17,x+w,y-9,'#d24b3a',2.5):'')+`<circle cx="${f1(x+u(x))}" cy="${y}" r="6" fill="#d24b3a" stroke="#fff" stroke-width="2"/>`});
 // ブザー（ふるえる板）
 const bp=M.on||M.amp?A*Math.sin(M.ph+Math.PI/2)*.9:0;o+=`<rect x="56" y="196" width="38" height="76" rx="6" fill="#ffb347" stroke="${INK}" stroke-width="3"/>`+`<rect x="${f1(98+bp)}" y="${150}" width="8" height="168" rx="3" fill="#ff8a1f" stroke="${INK}" stroke-width="2.5"/>`+tx(75,296,'ブザー',INK,14)+tx(102,136,'ふるえる板','#55697a',13);
 o+=`<path d="M${EX+6} 200q30 -6 32 26q2 30 -24 34q-10 2 -10 16" fill="#ffe0c2" stroke="${INK}" stroke-width="3"/>`+tx(EX+18,300,'耳','#55697a',15);
 const reach=front>=EX-26&&M.on,lv=reach?a:0;o+=`<rect x="${EX-24}" y="330" width="60" height="16" rx="8" fill="#e3eaee"/><rect x="${EX-24}" y="330" width="${f1(60*lv)}" height="16" rx="8" fill="#ff9a3d"/>`+tx(EX+6,370,'聞こえる音','#55697a',13);
 o+=tx(310,50,'赤い粒は、前後にふるえるだけで、耳まで動いてはいかない','#d24b3a',14);
 $('vqk1').firstChild.innerHTML=o;
 tx2('vqkgo',M.on?'ブザーを止める':'ブザーを鳴らす');$('vqkao').textContent=rd(M.air)+'%';setv('vqka',M.air);
 cellsV('vqkcell',[['容器の中の空気',M.air?`${M.air}%`:'ほぼ真空'],['聞こえる音',!M.on?'鳴っていない':!reach?'まだ届かない':M.air>=80?'大きい':M.air>0?'小さくなった':'聞こえない']]);
 put('vqksay',!M.on?'音を出している物は<b>振動</b>しています。ブザーを鳴らして、空気の粒の動きを見よう。':M.air?'ブザーの板がふるえて、となりの空気の粒を<b>押したり引いたり</b>します。押された粒は次の粒を押し…と、<b>ふるえが次々にとなりへ</b>伝わって、耳に届きます。粒がこみ合った所が、波のように進んでいくのが見えるかな。':'空気がほとんどない（<b>真空</b>に近い）と、ふるえを受けわたす粒がないので、<b>音は伝わりません</b>。音は空気のほか、水や金属の中も伝わります。光は真空でも伝わります。')};
$('vqkgo').onclick=()=>{M.on=!M.on;if(M.on&&!M.amp){M.run=0;M.ph=0}};inp('vqka',v=>M.air=v,g.live('air'));
animate($('vqk1'),step);
parts.soundair={get:()=>({air:M.air,on:M.on}),start:d=>{if(d){M.air=d.air;M.on=d.on}M.ph=0;M.run=0;M.amp=0;g.clear();M.key='';setv('vqka',M.air,1);step(0)}};
}

/* ---- 音の速さ（雷の光と音） ---- */
{
// 音の速さは秒速340m。光はほぼ一瞬で届く
const VS=340,M={dist:1360,t:-1,play:false,done:false,key:''},g=glide(),GX=60,GY=372,K=500/3400;
$('vqj1').innerHTML='<g></g>'+hit('vqjh1');
const man=(x,c)=>`<g transform="translate(${f1(x)} ${GY})"><circle cy="-58" r="11" fill="#ffe0c2" stroke="${INK}" stroke-width="3"/><path d="M0 -47V-20M0 -20L-10 0M0 -20L10 0M-13 -38H13" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
const step=dt=>{if(M.play){M.t+=dt;if(M.t*VS>=M.dist&&!M.done){M.done=true}if(M.t*VS>M.dist+600){M.play=false}}const gk=g.step({dist:M.dist},dt),k=[gk,M.t.toFixed(3),M.play,M.done].join();if(k===M.key)return;M.key=k;
 const d=g.V.dist,PXp=GX+d*K,t=M.t,r=Math.max(0,t)*VS*K;
 let o=`<rect width="620" height="450" rx="18" fill="${t>=0&&t<.25?'#fffbe0':'#eef3f7'}"/><rect x="0" y="${GY}" width="620" height="78" fill="#cfe3b8"/><rect y="${GY}" width="620" height="78" rx="18" fill="#cfe3b8"/>`;
 for(let m=0;m<=3400;m+=340){const x=GX+m*K;o+=ln(x,GY,x,GY+(m%680?7:12),'#5f7a30',2)+(m%680?'':tx(x,GY+32,m+'m','#4f6a25',12))}
 o+=`<path d="M${GX-30} 70q20 -30 50 -10q30 -26 58 6q26 6 10 30h-118q-20 -8 0 -26z" fill="#9aa7b2"/>`;
 if(t>=0&&t<.35)o+=`<path d="M${GX+8} 90L${GX-14} 180L${GX+6} 182L${GX-18} 290L${GX+2} 292L${GX-6} ${GY}" fill="none" stroke="#ffd21f" stroke-width="7" stroke-linejoin="round"/>`+ln(GX,200,PXp,GY-58,'#ffd21f',3,'opacity=".8"');
 // 音の波面
 if(t>=0)for(let n=0;n<4;n++){const rr=r-n*18;if(rr>0&&rr<900)o+=`<path d="M${f1(GX-rr)} ${GY}A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(GX+rr)} ${GY}" fill="none" stroke="#e0480f" stroke-width="${n?2:3.5}" opacity="${f1(1-n*.25)}"/>`}
 o+=man(PXp)+tx(PXp,GY-84,M.done?'ゴロゴロ！':t>=0&&t<.6?'ピカッ':'',M.done?RC:'#c9a000',18)+ln(GX,GY-6,PXp,GY-6,'#55697a',2,'stroke-dasharray="5 5"')+tx((GX+PXp)/2,GY-14,`${rd(d)}m`,'#55697a',14);
 const sw=t<0?0:M.done?M.dist/VS:t;o+=`<rect x="440" y="22" width="160" height="58" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+tx(520,46,'光ってから','#55697a',13)+tx(520,72,`${sw.toFixed(1)}秒`,INK,22);
 $('vqj1').firstChild.innerHTML=o;at('vqjh1',PXp,GY-40);
 const T=M.dist/VS;tx2('vqjgo',M.done?'もう一度':M.play?'止める':'雷を落とす');
 put('vqjeq',M.done?`${VS} × ${n1(T)} ＝ <b>${M.dist}m</b>`:`距離 ＝ ${VS} × 時間`);
 cellsV('vqjcell',[['光が届くまで','ほぼ0秒'],['音が届くまで',M.done?`${n1(T)}秒`:'？']]);
 put('vqjsay',M.done?`音は空気中を<b>秒速約340m</b>で進むので、${n1(T)}秒かかりました。光は<b>秒速約30万km</b>で、ほぼ一瞬で届きます。光ってから音が聞こえるまでの時間から、<b>距離 ＝ 音の速さ × 時間</b> で雷までの距離が分かります。`:'雷が光ると、<b>光</b>はすぐに目に届きます。<b>音</b>はどうかな？ ボタンを押してみよう。')};
$('vqjgo').onclick=()=>{if(M.play&&!M.done){M.play=false;M.t=-1}else{M.t=0;M.play=true;M.done=false}};
dragOn('vqj1','vqjh1',p=>{const d=clamp((p.x-GX)/K,340,3400);g.hold('dist',d);M.dist=rd(d/170)*170;M.t=-1;M.play=false;M.done=false},null,()=>g.free('dist'));
animate($('vqj1'),step);
parts.soundspeed={get:()=>({dist:M.dist}),start:d=>{if(d)M.dist=d.dist;M.t=-1;M.play=false;M.done=false;g.clear();M.key='';step(0)}};
}

/* ---- はね返る音（直接届く音と、壁ではね返って届く音） ---- */
{
// 距離はすべて、壁からの長さ（m）。音は秒速340m。画面の時間は、実際の時間と同じ速さで進む
// m：0 自分で聞く　1 はなれた人が聞く　2 船の汽笛（音が往復する間に、船も進む。n 秒後に聞こえる所から鳴らす）
const VS=340,VL=[0,10,20],M={m:1,a:680,b:170,n:3,v:1,t:-1,play:false,done:false,snd:false,log:[],h:0,key:''},g=glide(),WX=572,K=.59,GY=236,X=d=>WX-d*K,Y1=298,Y2=324,TX=t=>62+t*98,TY=411,YC='#fff0a8';
const D0=()=>(VS+VL[M.v])*M.n/2,src=()=>M.m===2?D0():M.a;
// 1回目（直接）と2回目（はね返り）が聞こえる時刻
const T1=()=>M.m===1?Math.abs(M.a-M.b)/VS:0,T2=()=>M.m===0?2*M.a/VS:M.m===1?(M.a+M.b)/VS:M.n;
let AC=null;const wakeA=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume?.()}catch(e){}};
const beep=q=>{if(!M.snd||!AC)return;try{const t=AC.currentTime,v=AC.createGain();v.connect(AC.destination);
 if(M.m===2){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=700;f.connect(v);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.22*q,t+.06);v.gain.setValueAtTime(.22*q,t+.45);v.gain.exponentialRampToValueAtTime(.0001,t+.7);[146,185].forEach(h=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start(t);o.stop(t+.72)})}
 else{const n=AC.sampleRate*.12|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*9);const s=AC.createBufferSource(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.8;s.buffer=b;v.gain.value=.9*q;s.connect(f);f.connect(v);s.start(t)}}catch(e){}};
$('vqq1').innerHTML=`<defs><clipPath id="vqqc"><rect width="${WX}" height="${GY}"/></clipPath><clipPath id="vqqk"><rect width="620" height="450" rx="18"/></clipPath></defs><g></g>`+['vqqh1','vqqh2'].map(h=>`<circle id="${h}" r="36" fill="transparent" class="grab"/>`).join('');
const L=$('vqq1').querySelector(':scope>g');
const man=(d,c,n,f,cl,dx)=>`<g transform="translate(${f1(X(d))} ${GY})"><path d="M0 -24L-9 0M0 -24L9 0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-8 -50H8L6 -22H-6Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="${cl?`M${f*6} -46L${f*17} -40M${f*6} -36L${f*17} -39`:`M${f*7} -47L${f*12} -30M${f*-7} -47L${f*-12} -30`}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cy="-61" r="11" fill="#ffe0c2" stroke="${INK}" stroke-width="2.5"/></g>`+(n?tx(X(d)+dx,GY-80,n,c,18):'');
const ship=(x,o=1)=>`<g transform="translate(${f1(x)} ${GY})" opacity="${o}"><path d="M-34 -14H36L26 8H-26Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-22 -14V-30H12V-14" fill="#dfeaf0" stroke="${INK}" stroke-width="3"/><rect x="-12" y="-48" width="12" height="18" fill="${RC}" stroke="${INK}" stroke-width="3"/><circle cx="-12" cy="-22" r="3" fill="${INK}"/><circle cx="0" cy="-22" r="3" fill="${INK}"/></g>`;
const say=(x,s,c,z)=>{const w=s.length*z+18,q=clamp(x,w/2+8,WX-w/2);return`<rect x="${f1(q-w/2)}" y="${GY-134}" width="${w}" height="30" rx="15" fill="#fff" stroke="${c}" stroke-width="2.5"/><path d="M${f1(clamp(x,q-w/2+16,q+w/2-16)-6)} ${GY-105}h12l-6 9z" fill="${c}"/>`+tx(q,GY-119+z*.36,s,c,z)};
const stop=()=>{M.t=-1;M.play=false;M.done=false;M.h=0};
const step=dt=>{const t1=T1(),t2=T2(),v=M.m===2?VL[M.v]:0;
 if(M.play){M.t+=dt;if(M.h<1&&M.m===1&&M.t>=t1){M.h=1;beep(.9)}if(M.h<2&&M.t>=t2){M.h=2;M.done=true;beep(.35);if(M.m===1){const r=[M.a,M.b,t1,t2],s=r.join();M.log=M.log.filter(q=>q.join()!==s).slice(-3);M.log.push(r)}}if(M.t>t2+.9)M.play=false}
 const gk=g.step({a:M.a,b:M.b,s:D0()},dt),k=[gk,M.t.toFixed(3),M.play,M.done,M.m,M.v,M.n,M.log.length,M.snd].join();if(k===M.key)return;M.key=k;
 const t=M.t,run=t>=0,te=run?Math.min(t,t2):0,A=M.m===2?g.V.s:g.V.a,B=g.V.b,now=A-v*te,xs=X(A),R=Math.max(0,t)*VS*K,lis=M.m===1?B:now;
 let o=`<g clip-path="url(#vqqk)"><rect width="620" height="450" fill="#eef5f9"/>`;
 // 音の波：もとの波（オレンジ）と、壁ではね返った波（青。壁の向こうの同じ距離の所から広がるように進む）
 if(run&&M.play){let w='';for(let n=0;n<3;n++){const r=R-n*11;if(r>4)w+=`<circle cx="${f1(xs)}" cy="${GY-46}" r="${f1(r)}" fill="none" stroke="${RC}" stroke-width="${n?2:4}" opacity="${f1(1-n*.3)}"/>`;if(r>WX-xs)w+=`<circle cx="${f1(2*WX-xs)}" cy="${GY-46}" r="${f1(r)}" fill="none" stroke="${BL}" stroke-width="${n?2:4}" opacity="${f1(1-n*.3)}"/>`}o+=`<g clip-path="url(#vqqc)">${w}</g>`}
 // 地面・海・壁
 if(M.m===2)o+=`<rect y="${GY}" width="${WX}" height="40" fill="#9fd3ec"/><rect x="${WX}" y="${GY-84}" width="48" height="124" fill="#c3ccd2" stroke="${INK}" stroke-width="3"/>`+tx(596,GY-94,'岸壁','#55697a',16);
 else{o+=`<rect y="${GY}" width="620" height="40" fill="#cfe3b8"/><rect x="${WX}" y="56" width="34" height="${GY-56}" fill="#e2b48c" stroke="${INK}" stroke-width="3"/>`;for(let y=76,i=0;y<GY;y+=20,i++)o+=ln(WX+2,y,WX+32,y,'#b98a62',2)+ln(WX+(i%2?11:22),y-20,WX+(i%2?11:22),y,'#b98a62',2);o+=tx(WX+17,46,'壁','#55697a',17)}
 const tk=M.m===2?100:170;for(let m=tk;m<=(M.m===2?800:850);m+=tk)o+=ln(X(m),GY,X(m),GY+9,'#4f6a75',2.5)+tx(X(m),GY+28,m+'m','#4f6a75',13);
 if(M.m===2){if(run&&v)o+=ship(xs,.3);o+=ship(X(now))}else{o+=man(A,'#e0782a',M.m?'A':'',1,true,M.m&&Math.abs(A-B)<40?(A>=B?-14:14):0);if(M.m)o+=man(B,BL,'B',1,false,Math.abs(A-B)<40?(A>=B?14:-14):0)}
 const wd=M.m===2?'ボー':'パン！';
 if(M.play){if(t<.5)o+=say(xs,wd,RC,18);if(M.m===1&&t1>.02&&t>=t1&&t<t1+.55&&t<t2)o+=say(X(B),wd,RC,18);if(t>=t2)o+=say(X(lis),M.m===2?'…ボー':'…パン',BL,16)}
 o+=`<rect y="${GY+40}" width="620" height="174" fill="#fff"/>`;
 // 音が進んだ道のり
 if(run){const s=te*VS,di=M.m===1?Math.min(s,Math.abs(A-B)):0,go=Math.min(s,A),bk=Math.max(0,s-A),N=M.m===1?Math.min(A,B):0;
  if(M.done&&M.m===1)o+=`<rect x="${f1(X(N))}" y="${Y1-13}" width="${f1(N*K)}" height="${Y2-Y1+26}" rx="8" fill="${YC}"/>`;
  if(di>0)o+=ln(xs,Y1-9,xs+(A>B?1:-1)*di*K,Y1-9,RC,5);
  o+=ln(xs,Y1,xs+go*K,Y1,BL,5)+(bk>0?ln(WX,Y2,WX-bk*K,Y2,BL,5)+ln(WX,Y1,WX,Y2,BL,5):'');
  if(M.m===2&&v&&te>0)o+=ln(xs,Y2,X(now),Y2,GR,5);
  if(M.done){o+=M.m===1?tx(X(N/2),(Y1+Y2)/2+5,N<130?`${rd(N)}m`:`${rd(N)}mの往復`,INK,15):tx((xs+WX)/2,(Y1+Y2)/2+5,M.m?`${rd(A)}mの往復 ＝ ${rd(2*A)}m`:`${rd(A)}mの往復`,INK,15)}}
 else o+=tx(310,(Y1+Y2)/2+5,'鳴らすと、音が進んだ道のりが出ます','#8a9aa3',15);
 // 時間の線
 o+=ln(20,344,600,344,'#dbe6ec',2)+tx(24,361,M.m===1?'Bに聞こえた時刻':'聞こえた時刻','#55697a',14,'start')+ln(TX(0),TY,TX(5.2),TY,INK,3);for(let i=0;i<=5;i++)o+=ln(TX(i),TY-6,TX(i),TY+6,INK,2.5)+tx(TX(i),TY+25,i+'秒',INK,14);
 if(run){const mk=(q,c,r)=>`<circle cx="${f1(TX(q))}" cy="${TY}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;
  if(M.done){o+=ln(TX(t1),TY-16,TX(t2),TY-16,'#7433c9',4)+ln(TX(t1),TY-23,TX(t1),TY-9,'#7433c9',4)+ln(TX(t2),TY-23,TX(t2),TY-9,'#7433c9',4)+tx((TX(t1)+TX(t2))/2,TY-25,`${n1(t2-t1).toFixed(1)}秒`,'#7433c9',18)}
  else o+=ln(TX(te),TY-20,TX(te),TY+8,'#8a9aa3',3)+tx(TX(te),TY-25,te.toFixed(1)+'秒','#55697a',15);
  if(t>=t1)o+=mk(t1,RC,10);if(M.done)o+=mk(t2,BL,8)}
 L.innerHTML=o+'</g>';at('vqqh1',X(now),GY-36);at('vqqh2',M.m===1?X(B):-99,M.m===1?GY-36:-99);
 for(let i=0;i<3;i++){press($('vqqm'+i),M.m===i);press($('vqqv'+i),M.v===i)}$('vqqvb').hidden=M.m!==2;press($('vqqau'),M.snd);tx2('vqqau',M.snd?'音を消す':'音も出す');
 tx2('vqqgo',M.play&&!M.done?'止める':M.done?'もう一度':M.m===2?'汽笛を鳴らす':M.m?'Aが手をたたく':'手をたたく');
 put('vqqp',['壁の前で手をたたくと、少しおくれて、はね返った音が聞こえます。人を指で動かして、距離を変えよう。','Aが手をたたくと、Bには音が2回聞こえます。AとBを指で動かして、2回の間かくをくらべよう。','船が岸壁に向かって進みながら、汽笛を鳴らします。船を指で動かして、鳴らす場所を変えよう。'][M.m]);
 const N=Math.min(M.a,M.b),s1=t1.toFixed(2).replace(/0$/,''),s2=t2.toFixed(2).replace(/0$/,''),gap=(t2-t1).toFixed(1),d=M.done;
 put('vqqeq',M.m===0?(d?`340 × ${s2} ÷ 2 ＝ <b>${M.a}m</b>`:'壁までの距離 ＝ 340 × 時間 ÷ 2'):M.m===1?(d?`340 × ${gap} ÷ 2 ＝ <b>${N}m</b>`:'間かくは、何で決まる？'):d?(v?`340×${M.n} ＋ ${v}×${M.n} ＝ ${D0()}×2`:`340×${M.n} ＝ ${D0()}×2`):v?'音の道のり ＋ 船の道のり ＝ 往復':'音の道のり ＝ 往復');
 $('vqqcell').classList.toggle('n3',M.m===1);
 cellsV('vqqcell',M.m===0?[['壁までの距離',M.a+'m'],['聞こえるまで',d?s2+'秒':'？']]:M.m===1?[[`<span style="color:${RC}">●</span> 直接の音`,M.h>0||d?s1+'秒':'？'],[`<span style="color:${BL}">●</span> はね返った音`,d?s2+'秒':'？'],['2回の間かく',d?gap+'秒':'？']]:[['岸壁まで（鳴らした所）',D0()+'m'],['聞こえるまで',d?M.n+'秒':'？']]);
 put('vqqsay',M.m===0?(d?`音は壁まで行って、もどってきます。進んだ道のりは <b>340 × ${s2} ＝ ${2*M.a}m</b>。これは<b>往復</b>の長さなので、壁までの距離は、<b>2でわって</b> ${M.a}m です。`:'はね返って聞こえる音を、<b>反射した音</b>（やまびこも同じ）といいます。聞こえるまでの時間から、壁までの距離が分かるかな？'):
  M.m===1?(d?(M.a===M.b?`AとBが同じ所にいるので、1回目はすぐ聞こえます。2回目は、壁までの<b>${N}mを往復</b>した分だけおくれます。`:M.a>M.b?`はね返った音は、直接の音より、<b>Bと壁の間を往復した分</b>だけ長い道のりを進みます。だから間かくは ${gap}秒。<b>Aだけを遠ざけたら</b>、間かくは変わるかな？`:`Aのほうが壁に近いときは、<b>Aと壁の間を往復した分</b>だけおくれます。間かくは ${gap}秒。<b>Bだけを遠ざけたら</b>、間かくは変わるかな？`):'Bには、<b>直接届く音</b>と、<b>壁ではね返って届く音</b>の2つが聞こえます。Aをもっと壁から遠ざけると、2回の間かくはどうなるか、予想してから鳴らそう。'):
  d?(v?`音が進んだ道のり（${340*M.n}m）と、船が進んだ道のり（${v*M.n}m）を<b>たすと、ちょうど往復</b>になります。はじめの距離を <i>x</i> m とすると、<b>2<i>x</i> ＝ 340×${M.n} ＋ ${v}×${M.n}</b> から、<i>x</i> ＝ ${D0()} です。`:`船が止まっていれば、音だけが往復します。船が進むと、式はどう変わるかな？`):'音が岸壁まで行ってもどる間に、<b>船も前へ進みます</b>。音が進む道のりは、往復より長い？ 短い？');

 put('vqqlog',M.m===1&&M.log.length?`<p><b>記録</b>（下がいちばん新しい）</p><table><tr><th>Aと壁</th><th>Bと壁</th><th>1回目</th><th>2回目</th><th>間かく</th></tr>${M.log.map(q=>`<tr><td>${q[0]}m</td><td>${q[1]}m</td><td>${q[2].toFixed(2).replace(/0$/,"")}秒</td><td>${q[3].toFixed(2).replace(/0$/,"")}秒</td><td>${(q[3]-q[2]).toFixed(1)}秒</td></tr>`).join('')}</table>`:'')};

$('vqqgo').onclick=()=>{if(M.play&&!M.done)return stop();wakeA();stop();M.t=0;M.play=true;beep(M.m===1&&T1()>.02?.5:.9);if(M.m!==1||T1()<=.02)M.h=1};
for(let i=0;i<3;i++){$('vqqm'+i).onclick=()=>{if(M.m===i)return;M.m=i;stop();g.clear()};$('vqqv'+i).onclick=()=>{M.v=i;stop()}}
$('vqqau').onclick=()=>{M.snd=!M.snd;wakeA()};
const sn=d=>clamp(rd(d/85)*85,85,850);
dragOn('vqq1','vqqh1',p=>{const d=(WX-p.x)/K;stop();if(M.m===2){const u=(VS+VL[M.v])/2;g.hold('s',clamp(d,u,u*4));M.n=clamp(rd(d/u),1,4)}else{g.hold('a',clamp(d,85,850));M.a=sn(d)}},null,()=>g.free('a','s'));
dragOn('vqq1','vqqh2',p=>{const d=(WX-p.x)/K;stop();g.hold('b',clamp(d,85,850));M.b=sn(d)},null,()=>g.free('b'));
animate($('vqq1'),step);
parts.echo={get:()=>({m:M.m,da:M.a,db:M.b,sec:M.n,v:M.v}),start:d=>{if(d){M.m=d.m;M.a=d.da;M.b=d.db;M.n=d.sec;M.v=d.v}M.log=[];stop();g.clear();M.key='';step(0)}};
}

/* ---- 音の大小と高低（モノコードとオシロスコープ） ---- */
{
const LS=[40,30,20],M={len:30,ten:0,str:1,ref:null,snd:false,env:0,ph:0,pl:null,key:''},g=glide(),X0=70,PX=10.5,OY=318,BR=512;
$('vqe1').innerHTML='<g></g><rect id="vqeh0" x="60" y="50" height="60" fill="transparent" class="grab"/>'+hit('vqeh1');
// 振動数：弦が短いほど、強くはるほど多い（おもり2個で √2 倍）
const fq=(L,T)=>220*40/L*(T?Math.SQRT2:1);
const wave=(f,A,c,w,e='')=>{let d='';for(let i=0;i<=540;i+=2)d+=(i?'L':'M')+(40+i)+' '+f1(OY-A*Math.sin(2*Math.PI*f*i/540*.01));return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`};
let AC=null;const play=(f,s)=>{if(!M.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain(),t0=AC.currentTime;o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.0001,t0);v.gain.exponentialRampToValueAtTime([.05,.1,.2][s],t0+.01);v.gain.exponentialRampToValueAtTime(.0001,t0+2.4);o.connect(v).connect(AC.destination);o.start(t0);o.stop(t0+2.5)}catch(e){}};
const dk=s=>s.replace('stroke:#fff','stroke:#183a2f');
const step=dt=>{if(M.env>0){M.env=Math.max(0,M.env-dt*.4);M.ph+=dt*2*Math.PI*fq(M.len,M.ten)/45}const gk=g.step({len:M.len,ten:M.ten},dt),k=[gk,M.str,M.env.toFixed(3),M.env?M.ph.toFixed(2):0,M.ref&&M.ref.join(),M.snd,M.pl&&M.pl.map(v=>v.toFixed(1)).join()].join();if(k===M.key)return;M.key=k;
 const L=g.V.len,BX=X0+L*PX,f=fq(M.len,M.ten),amp=(M.str+1)*.33*M.env,nw=g.V.ten+1;
 let o=`<rect width="620" height="450" rx="18" fill="#f3f8fa"/><rect x="40" y="96" width="${BR-40}" height="58" rx="8" fill="#e8c48f" stroke="${INK}" stroke-width="3"/>`+ln(56,96,56,74,INK,4);
 // 右はしは滑車。弦は滑車にかかって、おもりで引っぱられている
 o+=`<circle cx="${BR+12}" cy="92" r="12" fill="#fff" stroke="${INK}" stroke-width="3"/>`+ln(BR+24,92,BR+24,112,'#4a5866',2.5);
 for(let i=0;i<2;i++){const op=clamp(nw-i,0,1),y=112+i*34;o+=`<rect x="${BR+9}" y="${f1(y)}" width="30" height="28" rx="4" fill="#8d99a6" stroke="${INK}" stroke-width="2.5" opacity="${f1(op)}"/>`}
 o+=tx(BR+46,132,'おもり','#55697a',14,'start');
 let d='';if(M.pl)d=`M${X0} 80L${f1(M.pl[0])} ${f1(80+M.pl[1])}L${f1(BX)} 80`;else for(let i=0;i<=40;i++){const x=X0+(BX-X0)*i/40;d+=(i?'L':'M')+f1(x)+' '+f1(80-amp*22*Math.sin(Math.PI*i/40)*Math.cos(M.ph))}
 o+=`<path d="${d}" fill="none" stroke="#4a5866" stroke-width="${2.5+g.V.ten*1.5}"/>`+ln(BX,80,BR+12,80,'#8a96a1',2.5)+ln(X0-14,80,X0,80,'#8a96a1',2.5);
 o+=`<path d="M${f1(BX)} 80L${f1(BX-14)} 96H${f1(BX+14)}Z" fill="#fff7e0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`+tx((X0+BX)/2,58,`振動する部分 ${M.len}cm`,'#55697a',15)+tx(300,140,'モノコード','#7a5a2a',15);
 let gd='';for(let x=40;x<=580;x+=54)gd+=`M${x} 196V440`;for(let y=OY-108;y<=OY+108;y+=36)gd+=`M40 ${y}H580`;
 o+=`<rect x="34" y="186" width="552" height="258" rx="12" fill="#183a2f"/><path d="${gd}" stroke="#2f5d4c" stroke-width="1.2"/>`+ln(40,OY,580,OY,'#3f7a63',2)+dk(tx(46,210,'オシロスコープ（横は時間）','#9fe3c4',14,'start'));
 if(M.ref)o+=wave(M.ref[0],(M.ref[1]+1)*33,'#9fb8ad',3,'stroke-dasharray="7 6" opacity=".8"');
 o+=wave(f,amp*100,'#7dffb6',4);
 if(M.env>.05){const A=amp*100,P=540/(f*.01),x1=40+P/4;o+=`<path d="M${f1(x1)} ${OY}V${f1(OY-A)}" stroke="#ffd166" stroke-width="3"/>`+dk(tx(x1+8,OY-A/2+5,'振幅','#ffd166',15,'start'))+`<path d="M${f1(40+P*1.25)} ${OY+A+16}H${f1(40+P*2.25)}" stroke="#ffd166" stroke-width="3"/>`+dk(tx(40+P*1.75,OY+A+38,'1回の振動','#ffd166',14))}
 $('vqe1').firstChild.innerHTML=o;at('vqeh1',BX,90);$('vqeh0').setAttribute('width',f1(BX-60));
 LS.forEach((v,i)=>press($('vqel'+i),M.len===v));[0,1].forEach(i=>press($('vqet'+i),M.ten===i));[0,1,2].forEach(i=>press($('vqes'+i),M.str===i));press($('vqeau'),M.snd);tx2('vqek',M.ref?'残した波形を消す':'今の波形を残してくらべる');
 cellsV('vqecell',[['振動数（音の高さ）',`${rd(f)}Hz`],['振幅（音の大きさ）',['小さい','ふつう','大きい'][M.str]]]);
 put('vqesay',`1秒間に振動する回数を<b>振動数</b>（単位はHz）といいます。弦を<b>短く</b>したり、おもりを重くして<b>強くはったり</b>すると、振動数が多くなり、<b>高い音</b>になります。<b>強くはじく</b>と<b>振幅</b>が大きくなり、<b>大きい音</b>になります。`)};
$('vqego').onclick=()=>{M.env=1;M.ph=0;play(fq(M.len,M.ten),M.str)};
// 弦をつまんで上下に引き、はなすとはじける。大きく引くほど、強くはじく
const pull=p=>{M.env=0;M.pl=[clamp(p.x,X0+20,X0+M.len*PX-20),clamp(p.y-80,-24,24)]};
dragOn('vqe1','vqeh0',pull,pull,()=>{const a=Math.abs(M.pl[1]);M.pl=null;if(a<3)return;M.str=a<10?0:a<18?1:2;M.env=1;M.ph=0;play(fq(M.len,M.ten),M.str)});
LS.forEach((v,i)=>$('vqel'+i).onclick=()=>M.len=v);[0,1].forEach(i=>$('vqet'+i).onclick=()=>M.ten=i);[0,1,2].forEach(i=>$('vqes'+i).onclick=()=>M.str=i);
$('vqek').onclick=()=>M.ref=M.ref?null:[fq(M.len,M.ten),M.str];$('vqeau').onclick=()=>M.snd=!M.snd;
dragOn('vqe1','vqeh1',p=>{const L=clamp((p.x-X0)/PX,18,42);g.hold('len',L);M.len=LS.reduce((b,v)=>Math.abs(v-L)<Math.abs(b-L)?v:b)},null,()=>g.free('len'));
animate($('vqe1'),step);
parts.sound={get:()=>({len:M.len,ten:M.ten,str:M.str,ref:M.ref,snd:M.snd}),start:d=>{if(d)Object.assign(M,{len:d.len,ten:d.ten,str:d.str,ref:d.ref,snd:d.snd});M.env=0;M.ph=0;M.pl=null;g.clear();M.key='';step(0)}};
}
}
