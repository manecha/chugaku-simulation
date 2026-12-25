// 数学：平面図形（中1）
{
// 点Aは赤、点Bは青、点Cは緑。もとの図形は水色、動かした図形はオレンジで、どのページもそろえる
const ko=n=>n<10?n+'つ':n+'個'; // 10以上は「つ」で数えない
const PT=['#cf2438','#1f6fd0','#1f8a4c'],PN=['A','B','C'],PC=['hzr','hzb','hzg'],GY='#8a9aa3',SB='#55697a',OR='#e0782a',OL='#ffdfbd',BL='#2b7da3',BF='#c9e9f8',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=20,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const card=()=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const dot=(p,c,r=6)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`,knob=(p,c)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="12" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const pd=P=>'M'+P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',poly=(P,f,s,e='')=>`<path d="${pd(P)}" fill="${f}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round" ${e}/>`;
const arrow=(p,q,c,w=4)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<5)return'';const u=(q[0]-p[0])/d,v=(q[1]-p[1])/d,h=Math.min(16,d*.6),b=h*.5,x=q[0]-u*h,y=q[1]-v*h;return ln(p[0],p[1],x,y,c,w)+`<path d="M${f1(q[0])} ${f1(q[1])}L${f1(x-v*b)} ${f1(y+u*b)}L${f1(x+v*b)} ${f1(y-u*b)}Z" fill="${c}"/>`};
const mid=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
// 頂点の名前。図形の外側に置く
const names=(P,s='',only=-1)=>{const g=mid(P);return P.map((p,i)=>{if(only>=0&&i!==only)return'';const d=dist(p,g)||1;return tx(p[0]+(p[0]-g[0])/d*21,p[1]+(p[1]-g[1])/d*21+7,PN[i]+s,PT[i],21)}).join('')};
// 1cm＝30。長さは小数第1位まで
const cm=d=>(d/30).toFixed(1)+'<small>cm</small>',cells=(id,L)=>put(id,L.map(([a,b,c])=>`<div>${a}<b class="${c||''}">${b}</b></div>`).join(''));
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="hzst">${L.map((t,i)=>`<span${i===k?'':' class="hzh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const rot=(p,o,a)=>{const c=Math.cos(a),s=Math.sin(a),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c+y*s,o[1]-x*s+y*c]}; // 反時計回りに a（ラジアン）
// 点 p を、点 o を通るかたむき t の直線で折る。a＝折った角（0〜π）。持ち上がった分だけ大きく見せる
const fold=(p,o,t,a)=>{const ux=Math.cos(t),uy=-Math.sin(t),x=p[0]-o[0],y=p[1]-o[1],l=x*ux+y*uy,n=x*-uy+y*ux,k=1+Math.abs(n)*Math.sin(a)/800,L=l*k,N=n*Math.cos(a)*k;return[o[0]+L*ux-N*uy,o[1]+L*uy+N*ux]};
const sm=q=>q*q*(3-2*q),RD=Math.PI/180;
// 点 o を中心に回したり折り返したりしても、三角形が図からはみ出さないか
const fits=(o,P)=>P.every(p=>dist(p,o)<=Math.min(o[0]-34,586-o[0],o[1]-32,420-o[1]));
// o を q へ動かす。はみ出すときは、その手前で止める
const toward=(o,q,P)=>{if(fits(q,P))return q;let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;fits([o[0]+(q[0]-o[0])*m,o[1]+(q[1]-o[1])*m],P)?a=m:b=m}
 const r=[o[0]+(q[0]-o[0])*a,o[1]+(q[1]-o[1])*a];for(const s of[[q[0],r[1]],[r[0],q[1]]])if(fits(s,P))return s;return r};
// 「調べる点」のボタン
const picks=(id,fn)=>{$(id).innerHTML=['点A','点B','点C','全部'].map((s,i)=>`<button data-i="${i}">${s}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(+b.dataset.i)}},picked=(id,s)=>[...$(id).children].forEach((b,i)=>press(b,i===s));

/* ---- 1. 平行移動 ---- */
{
const M={x:9,y:-3,p:1,run:false,key:''},g=glide(),U=30,P=[[4,4],[2,8],[7,10]].map(([x,y])=>[10+U*x,15+U*y]);let gx=0,gy=0;
$('hza1').innerHTML='<g></g><path id="hzah" fill="transparent" class="grab" stroke="transparent" stroke-width="30"/>';
const nm=(P,s)=>P.map((p,i)=>tx(p[0]+[0,-8,8][i],p[1]+[-14,31,31][i],PN[i]+s,PT[i],21)).join('');let grid='';for(let i=0;i<=20;i++)grid+=`M${10+U*i} 15V435`;for(let i=0;i<=14;i++)grid+=`M10 ${15+U*i}H610`;
const step=dt=>{if(M.run){M.p=calm?1:Math.min(1,M.p+dt/1.4);if(M.p>=1)M.run=false}
 const gk=g.step({x:M.x,y:M.y},dt),k=[gk,M.x,M.y,M.p].join();if(k===M.key)return;M.key=k;
 const q=sm(M.p),dx=g.V.x*U*q,dy=g.V.y*U*q,Q=P.map(p=>[p[0]+dx,p[1]+dy]),L=Math.hypot(M.x,M.y),on=Math.hypot(dx,dy)>14;
 $('hza1').firstChild.innerHTML=card()+`<path d="${grid}" stroke="#d3e0e7" stroke-width="1.5"/>`+poly(P,BF,BL)+poly(Q,OL,OR,'fill-opacity=".85"')+P.map((p,i)=>arrow(p,Q[i],PT[i])).join('')+P.map((p,i)=>dot(p,PT[i])).join('')+nm(P,'')+(on?nm(Q,'′'):'')+tx(604,430,'1目もり 1cm',SB,16,'end');
 $('hzah').setAttribute('d',pd(Q));
 cells('hzacell',PN.map((n,i)=>[n+n+'′',L?L.toFixed(1)+'<small>cm</small>':'0<small>cm</small>',PC[i]]));
 $('hzaxo').textContent=M.x?`右へ${M.x}cm`:'0cm';$('hzayo').textContent=M.y<0?`上へ${-M.y}cm`:M.y>0?`下へ${M.y}cm`:'0cm';setv('hzax',M.x);setv('hzay',-M.y);$('hzago').disabled=M.run||!L;
 stk('hzasay',['まだ動いていません。オレンジの三角形を動かすと、矢印が出ます。','対応する点を結んだ線分は、どれも<b>平行</b>で、<b>長さが等しい</b>。<br>AA′ // BB′ // CC′、AA′＝BB′＝CC′'],L?1:0)};
const go=()=>{M.p=1;M.run=false};
inp('hzax',v=>{go();M.x=v},g.live('x'));inp('hzay',v=>{go();M.y=-v||0},v=>g.live('y')(v===null?null:-v));$('hzago').onclick=()=>{M.p=0;M.run=true};
dragOn('hza1','hzah',p=>{const x=clamp((p.x-gx)/U,0,12),y=clamp((p.y-gy)/U,-3,3);g.hold('x',x);g.hold('y',y);M.x=Math.round(x);M.y=Math.round(y)||0},p=>{go();gx=p.x-M.x*U;gy=p.y-M.y*U},()=>g.free('x','y'));
animate($('hza1'),step);
parts.shift={get:()=>({dx:M.x,dy:M.y}),start:d=>{if(d){M.x=d.dx;M.y=d.dy}g.clear();go();M.key='';setv('hzax',M.x,1);setv('hzay',-M.y,1);step(0)}};
}

/* ---- 2. 回転移動 ---- */
{
const M={x:300,y:226,r:90,s:0,p:1,run:false,key:''},g=glide(),P=[[372,62],[392,196],[452,118]];let last=0,raw=0,off=[0,0];picks('hzbs',i=>M.s=i);
$('hzb1').innerHTML='<g></g><path id="hzbh" fill="transparent" class="grab" stroke="transparent" stroke-width="30"/>'+hit('hzbo');
const step=dt=>{if(M.run){M.p=calm?1:Math.min(1,M.p+dt/1.8);if(M.p>=1)M.run=false}
 const gk=g.step({r:M.r},dt),k=[gk,M.x,M.y,M.r,M.s,M.p].join();if(k===M.key)return;M.key=k;
 const r=g.V.r*sm(M.p),O=[M.x,M.y],Q=P.map(p=>rot(p,O,r*RD)),R=P.map(p=>dist(p,O)),A=Math.abs(M.r),al=M.s===3,on=Math.abs(r)>4;
 const arc=(R,a,b,w,c,e='')=>{if(R<2||Math.abs(b-a)<.5)return'';const p=t=>`${f1(O[0]+R*Math.cos(t*RD))} ${f1(O[1]-R*Math.sin(t*RD))}`,m=(a+b)/2,s=b>a?0:1;return`<path d="M${p(a)}A${R} ${R} 0 0 ${s} ${p(m)}A${R} ${R} 0 0 ${s} ${p(b)}" fill="none" stroke="${c}" stroke-width="${w}" ${e}/>`};
 let o=card()+poly(P,BF,BL)+poly(Q,OL,OR,'fill-opacity=".85"');
 P.forEach((p,i)=>{const a=Math.atan2(O[1]-p[1],p[0]-O[0])/RD,h=al||i===M.s;
  o+=arc(R[i],a,a+r,h?4:2.5,PT[i],(h?'':'opacity=".45" ')+ds+' stroke-linecap="round"');
  if(h&&R[i]>20){o+=ln(...O,...p,PT[i],3.5)+ln(...O,...Q[i],PT[i],3.5);const w=al?26+i*13:36;if(R[i]>w+8)o+=arc(w,a,a+r,al?4:5,PT[i]);
   if(!al&&on&&R[i]>70){const m=(a+r/2)*RD,e=Math.abs(r)<50?104:66;o+=tx(O[0]+e*Math.cos(m),O[1]-e*Math.sin(m)+7,Math.round(Math.abs(r))+'°',PT[i],22)}}});
 o+=P.map((p,i)=>dot(p,PT[i])+dot(Q[i],PT[i])).join('')+names(P)+(on?names(Q,'′'):'')+knob(O,INK);
 // Oの名前は、線や角のじゃまにならない向きに置く
 {const D=[];(al?[0,1,2]:[M.s]).forEach(i=>{for(const q of[P[i],Q[i]])if(dist(q,O)>20)D.push(Math.atan2(O[1]-q[1],q[0]-O[0]))});if(!al){const p=P[M.s];D.push(Math.atan2(O[1]-p[1],p[0]-O[0])+r*RD/2)}let bt=-1.57,bv=-9;for(let t=0;t<24;t++){const a=t*15*RD,v=Math.min(9,...D.map(d=>Math.acos(clamp(Math.cos(a-d),-1,1))));if(v>bv+.01){bv=v;bt=a}}o+=tx(O[0]+30*Math.cos(bt),O[1]-30*Math.sin(bt)+8,'O',INK,24)}
 $('hzb1').firstChild.innerHTML=o;$('hzbh').setAttribute('d',pd(Q));at('hzbo',...O);picked('hzbs',M.s);
 const n=PN[M.s];cells('hzbcell',al?PN.map((n,i)=>[`∠${n}O${n}′`,A+'°',PC[i]]):[['O'+n,cm(R[M.s]),PC[M.s]],[`O${n}′`,cm(R[M.s]),PC[M.s]],[`∠${n}O${n}′`,A+'°',PC[M.s]]]);
 $('hzbro').textContent=!M.r?'0°':A===180?'180°':(M.r<0?'時計回りに':'反時計回りに')+A+'°';setv('hzbr',M.r);$('hzbgo').disabled=M.run||!M.r;
 stk('hzbsay',['まだ回っていません。オレンジの三角形を回してみよう。','対応する点は、<b>回転の中心Oから等しい距離</b>にあります。また、対応する点とOを結んでできる角は、<b>どれも回した角と同じ大きさ</b>です。','180°の回転移動を、とくに<b>点対称移動</b>といいます。対応する点とOは、<b>一直線に並び</b>ます。'],!M.r?0:A===180?2:1)};
const go=()=>{M.p=1;M.run=false},ang=p=>Math.atan2(M.y-p.y,p.x-M.x)/RD,w180=v=>v>180?v-360:v<-180?v+360:v;
inp('hzbr',v=>{go();M.r=v},g.live('r'));$('hzbgo').onclick=()=>{M.p=0;M.run=true};
dragOn('hzb1','hzbh',p=>{const a=ang(p);raw+=w180(a-last);last=a;const w=w180(raw);if(w!==raw){raw=w;g.V.r=w}g.hold('r',raw);M.r=Math.round(raw/15)*15||0},p=>{go();last=ang(p);raw=M.r},()=>{g.free('r')});
dragOn('hzb1','hzbo',p=>{const q=toward([M.x,M.y],[p.x-off[0],p.y-off[1]],P);M.x=q[0];M.y=q[1]},p=>{go();off=[p.x-M.x,p.y-M.y]});
animate($('hzb1'),step);
parts.rotate={get:()=>({ox:M.x,oy:M.y,deg:M.r,pt:M.s}),start:d=>{if(d){M.x=d.ox;M.y=d.oy;M.r=d.deg;M.s=d.pt}g.clear();go();M.key='';setv('hzbr',M.r,1);step(0)}};
}

/* ---- 3. 対称移動 ---- */
{
const M={x:318,y:226,t:75,s:0,f:180,run:false,key:''},g=glide(),P=[[232,104],[170,238],[236,318]],H=150;let off=[0,0];picks('hzcs',i=>M.s=i);
$('hzc1').innerHTML='<g></g>'+hit('hzch1')+hit('hzch2')+hit('hzcm');
const step=dt=>{if(M.run){M.f=calm?180:Math.min(180,M.f+dt*110);g.V.f=M.f;if(M.f>=180)M.run=false;setv('hzcf',M.f)}
 const gk=g.step({t:M.t,f:M.f},dt),k=[gk,M.x,M.y,M.t,M.s,M.f].join();if(k===M.key)return;M.key=k;
 const O=[M.x,M.y],t=g.V.t*RD,f=g.V.f,ux=Math.cos(t),uy=-Math.sin(t),Q=P.map(p=>fold(p,O,t,f*RD)),al=M.s===3,done=f>179.5,L=P.map(p=>Math.abs((p[0]-M.x)*-uy+(p[1]-M.y)*ux)),F=P.map(p=>fold(p,O,t,Math.PI/2).map((v,j)=>{const l=(p[0]-M.x)*ux+(p[1]-M.y)*uy;return O[j]+l*[ux,uy][j]}));
 let o=card()+poly(P,BF,BL)+ln(M.x-ux*900,M.y-uy*900,M.x+ux*900,M.y+uy*900,INK,4);
 // 持ち上がっている間は、かげを付ける
 if(f>1&&!done)o+=`<path d="${pd(P.map((p,i)=>[F[i][0]+(p[0]-F[i][0])*Math.cos(f*RD)+8*Math.sin(f*RD),F[i][1]+(p[1]-F[i][1])*Math.cos(f*RD)+12*Math.sin(f*RD)]))}" fill="#233b47" opacity=".14"/>`;
 o+=f>1?poly(Q,f>90?OL:BF,f>90?OR:BL,'fill-opacity=".88"'):'';
 if(done)P.forEach((p,i)=>{if(!al&&i!==M.s||L[i]<4)return;const c=PT[i],m=F[i],q=Q[i],vx=(q[0]-p[0])/2/L[i],vy=(q[1]-p[1])/2/L[i],z=13;
  o+=ln(...p,...q,c,3.5)+(L[i]>20?`<path d="M${f1(m[0]+vx*z)} ${f1(m[1]+vy*z)}l${f1(ux*z)} ${f1(uy*z)}l${f1(-vx*z)} ${f1(-vy*z)}" fill="none" stroke="${c}" stroke-width="3"/>`:'');
  // 長さが等しいしるし
  if(L[i]>34)for(const a of[p,q]){const x=(a[0]+m[0])/2,y=(a[1]+m[1])/2;for(const s of al?[[0],[-4,4],[-7,0,7]][i]:[0])o+=ln(x+vx*s-ux*9,y+vy*s-uy*9,x+vx*s+ux*9,y+vy*s+uy*9,c,3)}
  o+=dot(m,c,5);if(!al&&L[i]>20&&dist(m,O)>32)o+=tx(m[0]-ux*20-vx*17,m[1]-uy*20-vy*17+7,'M',c,20)});
 o+=P.map((p,i)=>dot(p,PT[i])+(f>1?dot(Q[i],PT[i]):'')).join('')+names(P)+(done?names(Q,'′'):'');
 {const s=[1,-1].flatMap(k=>[1,-1].map(z=>[M.x+k*ux*(H+34)-z*uy*18,M.y+k*uy*(H+34)+z*ux*18])).filter(q=>q[0]>18&&q[0]<602&&q[1]>18&&q[1]<430).map((q,i)=>[q,Math.min(60,...[...P,...Q].map(z=>dist(z,q)))-q[1]/40]).sort((a,b)=>b[1]-a[1])[0];if(s)o+=tx(s[0][0],s[0][1]+7,'ℓ',INK,28)} // ほかの文字と重ならない側に書く
 const E=[[M.x+ux*H,M.y+uy*H],[M.x-ux*H,M.y-uy*H]];o+=knob(E[0],INK)+knob(E[1],INK)+`<circle cx="${f1(M.x)}" cy="${f1(M.y)}" r="15" fill="${INK}" stroke="#fff" stroke-width="4"/>`;
 $('hzc1').firstChild.innerHTML=o;at('hzch1',...E[0]);at('hzch2',...E[1]);at('hzcm',...O);picked('hzcs',M.s);
 const n=PN[M.s],ax=!al&&L[M.s]<4;cells('hzccell',al?PN.map((n,i)=>[`${n}、${n}′からℓ`,cm(L[i]),PC[i]]):[[n+'M',cm(L[M.s]),PC[M.s]],[n+'′M',done?cm(L[M.s]):'—',PC[M.s]],[`${n}${n}′とℓ`,done&&!ax?'90°':'—',PC[M.s]]]);
 $('hzcto').textContent=M.t+'°';$('hzcfo').textContent=Math.round(M.f)+'°';setv('hzct',M.t);setv('hzcf',M.f);$('hzcgo').disabled=M.run;
 const nn=al?'A':n,T=n=>`ℓは、線分${n}${n}′を<b>垂直に2等分</b>しています。つまり、対称の軸は、対応する点を結ぶ線分の<b>垂直二等分線</b>です。`;
 stk('hzcsay',['直線ℓを折り目にして、紙を折るように三角形を<b>裏返し</b>ます。',T(nn),`点${nn}は軸ℓの上にあるので、折り返しても<b>動きません</b>。`],!done?0:ax?2:1)};
const go=()=>{M.f=180;M.run=false;g.free('f')},turn=(p,s)=>{let a=Math.atan2(-(p.y-M.y)*s,(p.x-M.x)*s)/RD;a=((a%180)+180)%180;if(Math.abs(a-(g.V.t??a))>90)g.V.t=a;g.hold('t',a);M.t=Math.round(a/5)*5};
inp('hzct',v=>{M.t=v},g.live('t'));inp('hzcf',v=>{M.run=false;M.f=v},g.live('f'));$('hzcgo').onclick=()=>{g.free('f');M.f=0;g.V.f=0;M.run=true};
dragOn('hzc1','hzch1',p=>turn(p,1),go,()=>g.free('t'));dragOn('hzc1','hzch2',p=>turn(p,-1),go,()=>g.free('t'));
dragOn('hzc1','hzcm',p=>{const q=toward([M.x,M.y],[p.x-off[0],p.y-off[1]],P);M.x=q[0];M.y=q[1]},p=>{go();off=[p.x-M.x,p.y-M.y]});
animate($('hzc1'),step);
parts.mirror={get:()=>({ox:M.x,oy:M.y,deg:M.t,pt:M.s}),start:d=>{if(d){M.x=d.ox;M.y=d.oy;M.t=d.deg;M.s=d.pt}g.clear();go();M.key='';setv('hzct',M.t,1);setv('hzcf',180,1);step(0)}};
}

/* ---- 4. どの移動？ ---- */
{
// 横4・たて2の長方形を、1本ずつの対角線で直角三角形に分ける。となりどうしは対角線の向きが逆
const W=132,HH=156,X0=46,Y0=100,KN='アイウエオカキクケコサシスセソタ',vx=(i,j)=>[X0+W*i,Y0+HH*j],TR=[];
for(let j=0;j<2;j++)for(let i=0;i<4;i++){const a=vx(i,j),b=vx(i+1,j),c=vx(i+1,j+1),d=vx(i,j+1);if((i+j)%2)TR.push([a,b,c],[d,c,a]);else TR.push([b,a,d],[c,d,b])}
// 頂点の場所から三角形をさがす（頂点の順は関係ない）
const kk=P=>P.map(p=>p.map(Math.round).join('-')).sort().join('/'),ID=new Map(TR.map((P,i)=>[kk(P),i])),find=P=>ID.get(kk(P))??-1;
// 回転の中心（内側の頂点と、対角線のまん中）と、対称の軸
const CE=[];for(let i=1;i<4;i++)CE.push(vx(i,1));for(let j=0;j<2;j++)for(let i=0;i<4;i++)CE.push([X0+W*(i+.5),Y0+HH*(j+.5)]);
const AX=[1,2,3].map(i=>({o:vx(i,1),t:Math.PI/2,h:[X0+W*i,Y0-26]})).concat({o:vx(2,1),t:0,h:[X0-24,Y0+HH]});
const mv={t:(P,d)=>P.map(p=>[p[0]+d[0],p[1]+d[1]]),r:(P,o)=>P.map(p=>rot(p,o,Math.PI)),m:(P,a)=>P.map(p=>fold(p,a.o,a.t,Math.PI))};
// 1回の移動で行ける先（t：平行移動、r：回転移動、m：対称移動）
const reach=(i,k)=>k==='t'?TR.map((Q,j)=>{const g=mid(TR[i]),h=mid(Q),d=[h[0]-g[0],h[1]-g[1]];return find(mv.t(TR[i],d))===j&&j!==i?{to:j,d}:null}).filter(Boolean):(k==='r'?CE:AX).map((c,n)=>({to:find(mv[k](TR[i],c)),n})).filter(m=>m.to>=0);
// 問題：はじめ、目標、最少の回数
const Q=[[0,14,'t',1],[2,9,'r',1],[3,10,'m',1],[4,5,'r',1],[6,4,'m',1],[0,7,'',2],[9,10,'',2]];
const KJ={t:'平行移動',r:'回転移動',m:'対称移動'},M={q:0,at:0,k:'t',n:0,mo:null,p:0,used:[],msg:0,key:''};let D=[0,0],G=[0,0],drag=false;
$('hzd1').innerHTML='<g></g><path id="hzdh" fill="transparent" class="grab" stroke="transparent" stroke-width="20"/><g id="hzdt"></g>';
const start=()=>{M.at=Q[M.q][0];M.n=0;M.used=[];M.mo=null;D=[0,0];M.msg=0;M.key=''};
const land=(to,k)=>{M.at=to;M.n++;M.used.push(k);M.mo=null;M.p=0;D=[0,0]};
const step=dt=>{const g=Q[M.q],goal=TR[g[1]];
 if(M.mo){M.p=calm?1:Math.min(1,M.p+dt/(M.mo.k==='t'?.35:1.3));if(M.p>=1)land(M.mo.to,M.mo.k)}
 else if(!drag&&(D[0]||D[1])){D=[ease(D[0],0,dt,12),ease(D[1],0,dt,12)].map(v=>Math.abs(v)<.3?0:v)}
 const ok=M.at===g[1]&&!M.mo,key=[M.q,M.at,M.k,M.n,M.p,D,!!M.mo,ok].join();if(key===M.key)return;M.key=key;
 const mo=M.mo,q=sm(M.p),P0=TR[M.at],P=mo?mo.k==='t'?mv.t(P0,[mo.f[0]+(mo.d[0]-mo.f[0])*q,mo.f[1]+(mo.d[1]-mo.f[1])*q]):mo.k==='r'?P0.map(p=>rot(p,CE[mo.n],Math.PI*q)):P0.map(p=>fold(p,AX[mo.n].o,AX[mo.n].t,Math.PI*q)):mv.t(P0,D);
 let o=card()+TR.map((T,i)=>poly(T,i===g[0]?BF:'#fff','#9db4c0','style="stroke-width:2.5px"')).join('')+poly(goal,ok?'#fff':'#fff3c0',PT[0],'stroke-dasharray="9 7" style="stroke-width:5px"');
 const lab=TR.map((T,i)=>{const m=mid(T);return tx(m[0],m[1]+8,KN[i],i===g[1]?PT[0]:i===g[0]?BL:SB,22)}).join('');
 o+=poly(P,ok?'#bfe8cc':OL,ok?PT[2]:OR,`fill-opacity="${ok?.95:.82}" style="stroke-width:5px"`)+lab;
 if(ok){const m=mid(P);o+=`<circle cx="${f1(m[0])}" cy="${f1(m[1])}" r="25" fill="none" stroke="${PT[2]}" stroke-width="6"/>`}
 // 選べる中心・軸
 const R=!ok&&!mo&&M.k!=='t'?reach(M.at,M.k):[];
 if(mo&&mo.k==='r')o+=knob(CE[mo.n],INK);if(mo&&mo.k==='m'){const a=AX[mo.n],u=[Math.cos(a.t)*400,-Math.sin(a.t)*400];o+=ln(a.o[0]-(a.t?0:300),a.t?Y0-26:a.o[1],a.o[0]+(a.t?0:300),a.t?Y0+HH*2+22:a.o[1],INK,6)}
 o+=R.map(m=>{if(M.k==='r')return`<circle cx="${CE[m.n][0]}" cy="${CE[m.n][1]}" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/>`;const a=AX[m.n];return ln(a.t?a.o[0]:X0-14,a.t?Y0-14:a.o[1],a.t?a.o[0]:X0+W*4+18,a.t?Y0+HH*2+22:a.o[1],INK,5,'stroke-dasharray="14 8"')+`<circle cx="${a.h[0]}" cy="${a.h[1]}" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/>`}).join('');
 $('hzd1').firstChild.innerHTML=o+tx(310,48,ok?'重なった！':`${KN[g[0]]} → ${KN[g[1]]}`,ok?PT[2]:INK,28);
 const T=R.map(m=>{const s=`class="hzdc" data-n="${m.n}" fill="transparent" style="cursor:pointer"`;if(M.k==='r')return`<circle cx="${CE[m.n][0]}" cy="${CE[m.n][1]}" r="31" ${s}/>`;const a=AX[m.n];return a.t?`<rect x="${a.o[0]-30}" y="${Y0-52}" width="60" height="${HH*2+80}" ${s}/>`:`<rect x="${X0-46}" y="${a.o[1]-30}" width="${W*4+72}" height="60" ${s}/>`}).join('');
 if($('hzdt').dataset.h!==T){$('hzdt').innerHTML=T;$('hzdt').dataset.h=T}
 $('hzdh').setAttribute('d',pd(P));$('hzdh').style.display=M.k==='t'&&!ok&&!mo?'':'none';
 put('hzdq',`問${M.q+1}　${KN[g[0]]}を<b>${g[3]}回の移動</b>で${KN[g[1]]}に重ねよう`);
 [...$('hzdk').children].forEach(b=>{press(b,b.dataset.k===M.k);b.disabled=ok||!!mo});$('hzdre').disabled=!M.n||!!mo;$('hzdnx').disabled=!!mo;$('hzdnx').classList.toggle('main',ok);$('hzdnx').textContent=M.q<Q.length-1?'次の問題':'はじめの問題へ';
 const u=M.used.map(k=>KJ[k]).join(' → '),HOW={t:'オレンジの三角形を、指でずらして運ぼう。',r:'回転の中心にする○を選ぼう。180°回ります。',m:'対称の軸にする点線を選ぼう。'},WHY={t:'ずらすだけなので、<b>向きは変わりません</b>。',r:'180°回すと、<b>上下も左右も逆</b>になります。',m:'<b>裏返し</b>になるので、ずらしたり回したりするだけでは重なりません。'};
 stk('hzdsay',[HOW.t,HOW.r,HOW.m,ok&&M.n<=g[3]?(M.n===1?`<b>${u}</b>で重なりました。${WHY[M.used[0]]}`:`<b>${u}</b>で重なりました。ほかの組み合わせもさがしてみよう。`):`${M.n}回で重なりました。<b>${g[3]}回</b>でもできます。「はじめの場所に戻す」でもう一度やってみよう。`,`いまは${KN[M.at]}の場所です（${M.n}回）。ここから続けても、はじめの場所に戻してもかまいません。${HOW[M.k]}`],ok?3:M.n?4:'trm'.indexOf(M.k))};
$('hzdk').onclick=e=>{const b=e.target.closest('button');if(b)M.k=b.dataset.k};
$('hzdre').onclick=start;$('hzdnx').onclick=()=>{M.q=(M.q+1)%Q.length;start()};
$('hzdt').addEventListener('click',e=>{const n=e.target.dataset.n;if(n===undefined||M.mo)return;const m=reach(M.at,M.k).find(m=>m.n===+n);if(m){M.p=0;M.mo={k:M.k,n:m.n,to:m.to}}});
dragOn('hzd1','hzdh',p=>{const c=mid(TR[M.at]);D=[clamp(p.x-G[0],40-c[0],580-c[0]),clamp(p.y-G[1],80-c[1],420-c[1])]},p=>{drag=true;G=[p.x-D[0],p.y-D[1]]},()=>{drag=false;const L=[{to:M.at,d:[0,0]},...reach(M.at,'t')].sort((a,b)=>dist(a.d,D)-dist(b.d,D))[0];if(L.to!==M.at){M.p=0;M.mo={k:'t',to:L.to,d:L.d,f:D}}});
animate($('hzd1'),step);
parts.whichmove={get:()=>({q:M.q,kind:M.k}),start:d=>{if(d){M.q=d.q;M.k=d.kind}drag=false;start();step(0)},reach,Q,TR};
}

/* ---- 作図の道具（5〜10で使う） ---- */
// 角度は、右が0°、反時計回りが＋
const pt=(o,r,d)=>[o[0]+r*Math.cos(d*RD),o[1]-r*Math.sin(d*RD)],an=(o,p)=>Math.atan2(o[1]-p[1],p[0]-o[0])/RD,w18=v=>((v+180)%360+360)%360-180,lp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
const arcd=(o,r,a,b)=>{const m=(a+b)/2,s=b>a?0:1,q=t=>pt(o,r,t).map(f1).join(' ');return`M${q(a)}A${f1(r)} ${f1(r)} 0 0 ${s} ${q(m)}A${f1(r)} ${f1(r)} 0 0 ${s} ${q(b)}`},arc=(o,r,a,b,c,w=3,e='')=>`<path d="${arcd(o,r,a,b)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
// 直角のしるし（点 f で、a° と b° の向きの間）と、長さが等しいしるし
const right=(f,a,b,c,z=14)=>{const p=pt(f,z,a),q=pt(p,z,b),r=pt(f,z,b);return`<path d="M${p.map(f1).join(' ')}L${q.map(f1).join(' ')}L${r.map(f1).join(' ')}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`},tick=(p,q,c)=>{const m=lp(p,q,.5),a=an(p,q)+90;return ln(...pt(m,9,a),...pt(m,9,a+180),c,3)};
const PEN='#55697a',LC='#e0782a',BC='#1f6fd0',RC='#cf2438';
// 1手ずつの手順。arc：弧（中心 o・半径 r・a°からb°まで）、seg：直線（p から q まで）
const kit=(svg,hid,get)=>{const K={i:0,p:0,auto:false,T:null,held:false,lock:false};
 const tip=(s,p)=>s.k==='arc'?pt(s.o,s.r,s.a+(s.b-s.a)*p):lp(s.p,s.q,p),fin=()=>{K.i++;K.p=0;K.auto=false;K.lock=K.held};
 K.S=get;K.done=()=>K.i>=get().length;K.go=()=>{if(!K.done())K.auto=true};K.set=n=>{K.i=n;K.p=0;K.auto=false;K.T=null;K.lock=K.held};K.back=()=>{if(K.p>0||K.auto)K.p=0;else if(K.i>0)K.i=Math.min(K.i,get().length)-1;K.auto=false;K.p=0};
 // 道具は、次の場所へすべるように動く
 K.tick=dt=>{const s=get()[K.i];$(hid).style.display=s?'':'none';if(!s){K.T=null;return'done'+K.i}
  let q=tip(s,K.p),o=s.k==='arc'?s.o:q;if(!K.T||K.T.k!==s.k||calm)K.T={k:s.k,o,q,i:K.i};
  else if(K.T.i!==K.i){const f=1-Math.exp(-dt*11);K.T.o=lp(K.T.o,o,f);K.T.q=lp(K.T.q,q,f);if(dist(K.T.o,o)<1.5&&dist(K.T.q,q)<1.5||K.p>0)K.T.i=K.i}
  if(K.T.i===K.i){if(K.auto){K.p=calm?1:Math.min(1,K.p+dt/(s.k==='arc'?Math.max(.9,Math.abs(s.b-s.a)/150):.9));q=tip(s,K.p)}K.T.o=s.k==='arc'?s.o:q;K.T.q=q;if(K.p>=1)fin()}
  at(hid,...q);if(K.T.k==='arc'){const h=hinge(K.T.o,K.T.q,s.k==='arc'?s:{a:0,b:0});K.T.h=K.T.h&&!calm?lp(K.T.h,h,1-Math.exp(-dt*16)):h}
  return[K.i,K.p.toFixed(4),K.T.o.map(f1),K.T.q.map(f1),K.T.h?.map(f1)].join()};
 // コンパスの頭の位置（針と鉛筆のまん中から見た向き）。小さい弧は左右の足を同じ長さに、大きい弧は上に立てる
 const hinge=(o,q,s)=>{const r=dist(o,q),L=Math.max(122,r/2+34),m=lp(o,q,.5),h=Math.sqrt(L*L-r*r/4);let n=[.24*h,-.97*h];if(Math.abs(s.b-s.a)<128)n=pt([0,0],h,an(o,q)+(Math.cos((s.a+s.b)/2*RD)>=0?90:-90));return m[1]+n[1]<42?[n[0],Math.min(-20,42-m[1])]:n};
 // かいた線
 K.ink=()=>get().map((s,j)=>{if(j>K.i)return'';const n=j<K.i,p=n?1:K.p,c=s.c||PEN,w=s.w||3;return(n?'':s.k==='arc'?arc(s.o,s.r,s.a,s.b,GY,3,ds):ln(...s.p,...s.q,GY,3,ds))+(p<.004?'':s.k==='arc'?arc(s.o,s.r,s.a,s.a+(s.b-s.a)*p,c,w,n&&s.f?'opacity=".45"':''):ln(...s.p,...lp(s.p,s.q,p),c,w))}).join('');
 // 道具の絵。コンパスは針と鉛筆、直線は定規と鉛筆
 K.tool=()=>{const T=K.T,s=get()[K.i];if(!s||!T||T.k!==s.k)return'';const q=T.q,grip=`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="17" fill="#ffd21f" fill-opacity=".45" stroke="${LC}" stroke-width="4"/>`;
  if(T.k==='arc'){const o=T.o,m=lp(o,q,.5),H=[m[0]+T.h[0],m[1]+T.h[1]],leg=(p,a,b,c,w)=>ln(...lp(H,p,a),...lp(H,p,b),c,w),d=Math.max(1,dist(H,q)),e=Math.max(1,dist(H,o));
   return grip+leg(o,0,1,INK,3)+leg(o,0,1-18/e,GY,9)+leg(q,0,1-44/d,GY,9)+leg(q,1-46/d,1-14/d,'#f2b632',11)+leg(q,1-13/d,1,INK,4)+`<path d="M${f1(H[0])} ${f1(H[1])}v-26" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="10" fill="${GY}" stroke="${INK}" stroke-width="3"/><circle cx="${f1(o[0])}" cy="${f1(o[1])}" r="4.5" fill="${INK}"/>`}
  const l=dist(s.p,s.q),a=-an(s.p,s.q);let t='';for(let x=0;x<=l+30;x+=15)t+=`M${x-15} 5v${x%75?8:15}`;
  return`<g transform="translate(${s.p.map(f1).join(' ')}) rotate(${f1(a)})"><rect x="-24" y="4" width="${f1(l+48)}" height="40" rx="5" fill="#ffe9a8" fill-opacity=".6" stroke="#d3ac3c" stroke-width="2"/><path d="${t}" stroke="#a98522" stroke-width="2"/></g>`+grip+`<g transform="translate(${q.map(f1).join(' ')}) rotate(28)"><path d="M0 0L-7 -17H7Z" fill="#f6dcb4"/><path d="M0 0L-3 -7H3Z" fill="${INK}"/><rect x="-7" y="-72" width="14" height="55" fill="#f2b632"/><rect x="-7" y="-82" width="14" height="11" rx="3" fill="${RC}"/></g>`};
 K.say=()=>{const L=get(),s=L[K.i];return s?`<small>${K.i+1}手目</small><br>${s.t}`:''};
 dragOn(svg,hid,p=>{const s=get()[K.i];if(!s||K.lock)return;const P=[p.x,p.y];let n;if(s.k==='arc'){const d=w18(an(s.o,P)-(s.a+(s.b-s.a)*K.p));if(Math.abs(d)>100)return;n=K.p+d/(s.b-s.a)}else{const l=dist(s.p,s.q);n=((P[0]-s.p[0])*(s.q[0]-s.p[0])+(P[1]-s.p[1])*(s.q[1]-s.p[1]))/l/l}
  if(n>K.p)K.p=Math.min(1,n);if(K.p>.98)fin()},()=>{K.held=true;K.lock=false;K.auto=false},()=>{K.held=K.lock=false});
 return K};
// 垂直二等分線：2点A・Bと開き r。u、d は、まん中から上下に直線をのばす長さ
const pbis=(A,B,r,u,d,n=['A','B'],x={})=>{const h=dist(A,B)/2,m=lp(A,B,.5),t=an(A,B),al=r>h?Math.acos(h/r)/RD+14:38,L=[{k:'arc',o:A,r,a:t+al,b:t-al,t:`点${n[0]}を中心に、弧をかく`},{k:'arc',o:B,r,a:t+180-al,b:t+180+al,t:`同じ開きのまま、点${n[1]}を中心に、弧をかく`}];if(r>h+.5)L.push({k:'seg',p:pt(m,u,t+90),q:pt(m,d,t-90),c:LC,w:5,t:'2つの交点を通る直線をひく',...x});return L};
// 角の二等分線：頂点O、2辺の向き a1・a2
const abis=(O,a1,a2,r1,r2,l,n='O')=>{const q=(a2-a1)/2,e=r1*Math.cos(q*RD)+Math.sqrt(Math.max(0,r2*r2-(r1*Math.sin(q*RD))**2)),E=pt(O,e,a1+q),C=pt(O,r1,a2),D=pt(O,r1,a1),c=an(C,E),d=an(D,E);return[{k:'arc',o:O,r:r1,a:a1-8,b:a2+8,t:`点${n}を中心に、2辺と交わる弧をかく`},{k:'arc',o:C,r:r2,a:c+17,b:c-17,t:'辺との交点の1つを中心に、弧をかく'},{k:'arc',o:D,r:r2,a:d-17,b:d+17,t:'同じ開きのまま、もう1つの交点から弧をかく'},{k:'seg',p:O,q:pt(O,l,a1+q),c:LC,w:5,t:`点${n}から、弧の交点を通る半直線をひく`}]};
// 垂線：点P、直線の向き t、直線までの距離 d（Pが直線の左側＝上にあるとき＋、0なら直線の上）
const pver=(P,t,d,w,r2,u,l,n='P')=>{const s=d<-.5?-1:1,on=Math.abs(d)<=.5,H=pt(P,d,t-90),A=pt(H,w,t+180),B=pt(H,w,t),h=Math.sqrt(r2*r2-w*w),Q=pt(H,h,on?t+90:t-90*s),a=an(A,Q),b=an(B,Q),g=Math.atan2(Math.abs(d),w)/RD,r=Math.hypot(d,w);
 return[{k:'arc',o:P,r,a:on?t+192:s>0?t-180+g-10:t+180-g+10,b:on?t-12:s>0?t-g+10:t+g-10,t:`点${n}を中心に、直線と2点で交わる弧をかく`},{k:'arc',o:A,r:r2,a:a-17,b:a+17,t:'交点の1つを中心に、弧をかく'},{k:'arc',o:B,r:r2,a:b+17,b:b-17,t:'同じ開きのまま、もう1つの交点から弧をかく'},{k:'seg',p:pt(P,u,t+90*s),q:pt(P,l,t-90*s),c:LC,w:5,t:`点${n}と、弧の交点を通る直線をひく`}]};
const pdot=(p,n,dx,dy,c=INK,r=6)=>dot(p,c,r)+tx(p[0]+dx,p[1]+dy,n,c,22);
// 「自動で1手かく」「1手もどす」
const pens=(k,K,redo)=>{$(k+'go').onclick=()=>K.done()?redo():K.go();$(k+'bk').onclick=()=>K.back()},penb=(k,K)=>{$(k+'go').textContent=K.done()?'もう一度はじめから':'自動で1手かく';$(k+'go').disabled=K.auto;$(k+'bk').disabled=!K.i&&!K.p};

/* ---- 5. 垂直二等分線 ---- */
{
const M={r:5.5,y:62,key:''},g=glide(),A=[190,225],B=[430,225],X=310;$('hze1').innerHTML='<g></g>'+hit('hzep',30)+hit('hzeh',38);
const K=kit('hze1','hzeh',()=>pbis(A,B,(g.V.r??M.r)*30,197,197));
const step=dt=>{const gk=g.step({r:M.r},dt),kk=K.tick(dt),k=[gk,kk,M.r,M.y,K.auto].join();if(k===M.key)return;M.key=k;const R=g.V.r*30,h=R>120.5?Math.sqrt(R*R-14400):0,ok=K.i>=3&&h>0,no=K.i>=2&&!h,P=[X,M.y];
 let o=card()+ln(...A,...B,INK,4)+K.ink();
 if(K.i>=2&&h)o+=pdot([X,225-h],'C',-24,8)+pdot([X,225+h],'D',-24,8);
 if(ok)o+=right([X,225],0,90,LC)+tick(A,[X,225],LC)+tick([X,225],B,LC)+ln(...P,...A,BC,4)+ln(...P,...B,BC,4)+knob(P,BC)+tx(X+28,M.y+8,'P',BC,24);
 o+=pdot(A,'A',-20,30)+pdot(B,'B',20,30)+K.tool();
 $('hze1').firstChild.innerHTML=o;at('hzep',...P);$('hzep').style.display=ok?'':'none';
 put('hzeq',ok?'<small>完成</small><br>線分ABの垂直二等分線':no?'<small>あれ？</small><br>弧が交わらない':K.say());penb('hze',K);
 const l=cm(dist(P,A));cells('hzecell',[['PA',ok?l:'—','hzb'],['PB',ok?l:'—','hzb'],['直線とABの角',ok?'90°':'—']]);$('hzero').textContent=M.r.toFixed(1)+'cm';setv('hzer',M.r);
 stk('hzesay',['コンパスの開きは、Aを中心にするときも、Bを中心にするときも<b>同じ</b>にします。','コンパスの開きが、<b>ABの半分（4cm）より大きく</b>ないと、2つの弧が交わる点が2つできません。バーで開きを大きくしよう。','点Pを、直線にそって動かしてみよう。どこでも<b>PA＝PB</b>です。コンパスの開きを変えても、できる直線は同じです。'],ok?2:no?1:0)};
inp('hzer',v=>M.r=v,g.live('r'));pens('hze',K,()=>K.set(0));dragOn('hze1','hzep',p=>M.y=clamp(p.y,36,414));
animate($('hze1'),step);
parts.perpbis={get:()=>({rad:M.r,py:M.y,st:K.i}),start:d=>{if(d){M.r=d.rad;M.y=d.py}g.clear();K.set(d?.st??0);M.key='';setv('hzer',M.r,1);step(0)}};
}

/* ---- 6. 角の二等分線 ---- */
{
const M={q:80,d:235,key:''},g=glide(),O=[290,335],BD=70;$('hzf1').innerHTML='<g></g>'+hit('hzfp',30)+hit('hzfh',38);
const K=kit('hzf1','hzfh',()=>{const q=(g.V.q??M.q)/2;return abis(O,BD-q,BD+q,120,150,300)});
const step=dt=>{const gk=g.step({q:M.q},dt),kk=K.tick(dt),k=[gk,kk,M.q,M.d,K.auto].join();if(k===M.key)return;M.key=k;const q=g.V.q/2,a1=BD-q,a2=BD+q,ok=K.done(),X=pt(O,232,a2),Y=pt(O,232,a1),P=pt(O,M.d,BD),F=M.d*Math.cos(q*RD),f2=pt(O,F,a2),f1_=pt(O,F,a1),S=K.S();
 let o=card()+ln(...O,...X,INK,4)+ln(...O,...Y,INK,4)+tx(...pt(X,20,a2).map((v,i)=>v+i*8),'X',INK,22)+tx(...pt(Y,20,a1).map((v,i)=>v+i*8),'Y',INK,22)+K.ink();
 if(K.i>=1)o+=dot(S[1].o,PEN)+dot(S[2].o,PEN);
 if(ok){o+=arc(O,44,a1,BD,LC,4)+arc(O,52,BD,a2,LC,4);for(const v of[a1+q/2,BD+q/2]){const p=v<BD?44:52;o+=ln(...pt(O,p-7,v),...pt(O,p+7,v),LC,3)}
  const n1=an(f1_,P),n2=an(f2,P);o+=ln(...P,...f1_,BC,4)+ln(...P,...f2,BC,4)+(q<89?right(f1_,n1,a1+180,BC,12)+right(f2,n2,a2+180,BC,12)+tick(P,f1_,BC)+tick(P,f2,BC):'')+knob(P,BC)+tx(P[0]+(q<30?0:26),P[1]+(q<30?-22:4),'P',BC,24)}
 o+=dot(O,INK)+tx(...pt(O,28,BD+180).map((v,i)=>v+i*8),'O',INK,22)+K.tool();
 $('hzf1').firstChild.innerHTML=o;at('hzfp',...P);$('hzfp').style.display=ok?'':'none';
 put('hzfq',ok?'<small>完成</small><br>∠XOYの二等分線':K.say());penb('hzf',K);const h=M.q/2+'°',l=cm(M.d*Math.sin(M.q/2*RD));
 cells('hzfcell',[['∠XOP',ok?h:'—'],['∠YOP',ok?h:'—'],['PとOX',ok?l:'—','hzb'],['PとOY',ok?l:'—','hzb']]);$('hzfao').textContent=M.q+'°';setv('hzfa',M.q);
 stk('hzfsay',['2つ目と3つ目の弧は、コンパスを<b>同じ開き</b>にしてかきます。','点Pを、直線にそって動かしてみよう。どこにあっても、2つの辺OX、OYまでの<b>距離が等しい</b>です。','180°の角を二等分すると、<b>90°</b>になります。これは、直線XYに<b>垂線</b>をかいたのと同じです。'],!ok?0:M.q===180?2:1)};
inp('hzfa',v=>M.q=v,g.live('q'));pens('hzf',K,()=>K.set(0));dragOn('hzf1','hzfp',p=>{const u=pt([0,0],1,BD);M.d=clamp((p.x-O[0])*u[0]+(p.y-O[1])*u[1],70,285)});
animate($('hzf1'),step);
parts.anglebis={get:()=>({ang:M.q,pd:M.d,st:K.i}),start:d=>{if(d){M.q=d.ang;M.d=d.pd}g.clear();K.set(d?.st??0);M.key='';setv('hzfa',M.q,1);step(0)}};
}

/* ---- 7. 垂線 ---- */
{
const M={x:310,d:140,key:''},g=glide(),Y=228;let off=[0,0];$('hzg1').innerHTML='<g></g>'+hit('hzgp',30)+hit('hzgh',38);
const K=kit('hzg1','hzgh',()=>{const d=g.V.d??M.d,x=g.V.x??M.x,a=Math.abs(d);return pver([x,Y-d],0,d,100,132,a<=.5?150:44,a<=.5?120:a+128)});
const step=dt=>{const gk=g.step({x:M.x,d:M.d},dt),kk=K.tick(dt),k=[gk,kk,M.x,M.d,K.auto].join();if(k===M.key)return;M.key=k;const{x,d}=g.V,on=Math.abs(d)<=.5,s=d<0?-1:1,P=[x,Y-d],H=[x,Y],A=[x-100,Y],B=[x+100,Y],Q=[x,Y+(on?-1:s)*86],ok=K.done();
 let o=card()+ln(26,Y,594,Y,INK,4)+tx(582,Y-14,'ℓ',INK,26)+K.ink();
 if(K.i>=1)o+=pdot(A,'A',-16,s>0&&!on?-12:30)+pdot(B,'B',16,s>0&&!on?-12:30);if(K.i>=3)o+=pdot(Q,'Q',26,8);
 if(ok){o+=right(H,0,on?90:90*s,LC);if(!on)o+=ln(...P,...H,BC,5)+pdot(H,'H',-20,s>0?28:-12,BC)}
 o+=knob(P,RC)+tx(P[0]-28,P[1]+(on?34:8),'P',RC,24)+K.tool();
 $('hzg1').firstChild.innerHTML=o;at('hzgp',...P);
 put('hzgq',ok?'<small>完成</small><br>点Pを通るℓの垂線':K.say());penb('hzg',K);const l=cm(Math.hypot(M.d,100));
 cells('hzgcell',[['PA',K.i>=1?l:'—'],['PB',K.i>=1?l:'—'],['Pとℓの距離',ok?M.d?cm(Math.abs(M.d)):'0<small>cm</small>':'—','hzb']]);[...$('hzgk').children].forEach(b=>press(b,!!+b.dataset.d===!!M.d));
 stk('hzgsay',['はじめの弧で、Pから<b>等しい距離</b>にある2点A、Bをℓの上にとります。','PA＝PB、QA＝QBなので、直線PQは線分ABの<b>垂直二等分線</b>です。だから、ℓに垂直になります。PHの長さが、<b>点Pと直線ℓとの距離</b>です。','∠APBは180°です。これは、<b>180°の角の二等分線</b>をかいたのと同じです。だから、90°になります。'],!ok?0:M.d?1:2)};
$('hzgk').onclick=e=>{const b=e.target.closest('button');if(b&&!!+b.dataset.d!==!!M.d){M.d=+b.dataset.d;K.set(0)}};pens('hzg',K,()=>K.set(0));
dragOn('hzg1','hzgp',p=>{const x=clamp(p.x-off[0],150,470);let d=clamp(Y-p.y+off[1],-150,150);if(Math.abs(d)<20)d=0;g.hold('x',x);g.hold('d',d);M.x=x;M.d=d},p=>off=[p.x-M.x,p.y-(Y-M.d)],()=>g.free('x','d'));
animate($('hzg1'),step);
parts.perpline={get:()=>({px:M.x,pd:M.d,st:K.i}),start:d=>{if(d){M.x=d.px;M.d=d.pd}g.clear();K.set(d?.st??0);M.key='';step(0)}};
}

/* ---- 8. 円と接線 ---- */
{
const M={d:2.5,r:4,key:''},g=glide(),O=[310,178],U=30;$('hzh1').innerHTML='<g></g><rect id="hzhh" x="0" width="620" height="76" fill="transparent" class="grab"/>';let off=0;
const step=dt=>{const gk=g.step({d:M.d,r:M.r},dt),k=[gk,M.d,M.r].join();if(k===M.key)return;M.key=k;const d=g.V.d*U,r=g.V.r*U,y=O[1]+d,H=[310,y],df=d-r,on=Math.abs(df)<.6,n=on?1:df<0?2:0,N=M.d===M.r?1:M.d<M.r?2:0,c=n===1?RC:LC;
 let o=card()+`<circle cx="310" cy="178" r="${f1(r)}" fill="#e3f3fb" stroke="${BL}" stroke-width="4"/>`+ln(20,y,600,y,c,5)+tx(582,y-14,'ℓ',c,26);
 if(n===2){const w=Math.sqrt(r*r-d*d),A=[310-w,y],B=[310+w,y];o+=(d>3?ln(...O,...A,BL,3.5)+ln(...O,...B,BL,3.5)+ln(...O,...H,BC,4):'')+(d>24?right(H,0,90,BC):'')+(w>30&&d>3?tick(A,H,BC)+tick(H,B,BC):'')+pdot(A,'A',-20,30,INK,7)+pdot(B,'B',20,30,INK,7)}
 else o+=ln(...O,...H,n?RC:BC,n?6:4)+right(H,0,90,n?RC:BC,n?20:14)+(n?dot(H,RC,9)+tx(310,y+36,'接点',RC,22):dot(pt(O,r,-90),BL)+dot(H,BC)+tx(310,y+30,'H',BC,22));
 o+=dot(O,INK)+tx(310,164,'O',INK,24)+(d>26?tx(310+(n===2?16:18),178+(n===0&&d-r>50?(d+r)/2:Math.min(d,r)/2)+8,M.d.toFixed(1)+'cm',n===1?RC:BC,20,'start')+(n===1?tx(294,178+d/2+8,'半径',RC,20,'end'):''):'');
 $('hzh1').firstChild.innerHTML=o;$('hzhh').setAttribute('y',f1(y-38));
 cells('hzhcell',[['交わる点の数',N+'個',N===1?'hzr':''],['半径',cm(M.r*30)],['Oからℓまで',cm(M.d*30),N===1?'hzr':'hzb']]);$('hzhdo').textContent=M.d.toFixed(1)+'cm';$('hzhro').textContent=M.r.toFixed(1)+'cm';setv('hzhd',M.d);setv('hzhr',M.r);$('hzhgo').disabled=N===1;
 stk('hzhsay',['直線と円が<b>2点で交わって</b>います。Oからℓまでの距離は、半径より<b>短い</b>です。','直線と円が<b>1点だけで</b>出会うとき、直線は円に<b>接する</b>といいます。この直線が<b>接線</b>、出会う点が<b>接点</b>です。接線は、接点を通る<b>半径に垂直</b>です。','直線は、円と<b>交わりません</b>。Oからℓまでの距離は、半径より<b>長い</b>です。','ℓが中心Oを通っています。このときのABは、円の<b>直径</b>です。'],!M.d?3:N===2?0:N===1?1:2)};
inp('hzhd',v=>M.d=v,g.live('d'));inp('hzhr',v=>M.r=v,g.live('r'));$('hzhgo').onclick=()=>M.d=M.r;
dragOn('hzh1','hzhh',p=>{let v=clamp((p.y-off-O[1])/U,0,6);if(Math.abs(v-M.r)<.12)v=M.r;g.hold('d',v);M.d=Math.round(v*2)/2;setv('hzhd',v,1)},p=>off=p.y-O[1]-M.d*U,()=>{g.free('d');setv('hzhd',M.d,1)});
animate($('hzh1'),step);
parts.tangent={get:()=>({dis:M.d,rad:M.r}),start:d=>{if(d){M.d=d.dis;M.r=d.rad}g.clear();M.key='';setv('hzhd',M.d,1);setv('hzhr',M.r,1);step(0)}};
}

/* ---- 9. 作図の利用 ---- */
{
const NM={p:'垂直二等分線',a:'角の二等分線',v:'垂線'},V=(p,n,dx,dy)=>pdot(p,n,dx,dy),fd=L=>L.map(s=>({...s,f:1,...(s.k==='seg'?{c:'#e8b184',w:4}:{})}));
const line=(p,q,w=4)=>ln(...p,...q,INK,w),eq=(p,...Q)=>Q.map(q=>ln(...p,...q,BC,4)+tick(p,q,BC)).join('');
// 問題：q 問題文（[ ] の中が手がかりの言葉）、a 使う作図の順、s それぞれの手順、b はじめの図、e かき終わったときの図、w 理由
const Q=[];
{const A=[170,120],B=[370,200],m=lp(A,B,.5),P=[m[0]-(370-m[1])*80/200,370];
 Q.push({q:'直線ℓの上にあって、[2点A、Bから等しい距離]にある点Pは？',a:'p',s:[pbis(A,B,150,140,262)],b:()=>line([26,370],[594,370])+tx(582,356,'ℓ',INK,26)+V(A,'A',-18,-10)+V(B,'B',20,-8),e:()=>eq(P,A,B)+knob(P,RC)+tx(P[0]-26,P[1]+30,'P',RC,24),w:'2点から等しい距離にある点は、<b>垂直二等分線</b>の上にあります。ℓとの交点がPです。'})}
{const O=[90,372],A=[330,112],B=[470,322],P=pt(O,344.7,30);
 Q.push({q:'線分ABの上にあって、[2辺OX、OYから等しい距離]にある点Pは？',a:'a',s:[abis(O,0,60,130,120,420)],b:()=>line(O,[570,372])+line(O,pt(O,375,60))+line(A,B)+tx(582,366,'Y',INK,22)+tx(302,60,'X',INK,22)+V(A,'A',14,-12)+V(B,'B',20,8)+V(O,'O',-20,20),e:()=>{const f=[P[0],372],h=pt(O,344.7*Math.cos(30*RD),60);return ln(...P,...f,BC,4)+ln(...P,...h,BC,4)+right(f,90,180,BC)+right(h,an(h,P),240,BC)+tick(P,f,BC)+tick(P,h,BC)+knob(P,RC)+tx(P[0]+30,P[1]+4,'P',RC,24)},w:'2辺から等しい距離にある点は、<b>角の二等分線</b>の上にあります。ABとの交点がPです。'})}
{const A=[255,105],B=[110,318],C=[510,318],H=[255,318];
 Q.push({q:'△ABCで、[辺BCを底辺とするときの高さ]AHは？',a:'v',s:[pver(A,0,213,100,132,30,322,'A')],b:()=>poly([A,B,C],BF,BL)+V(A,'A',-22,2)+V(B,'B',-20,20)+V(C,'C',20,20),e:()=>ln(...A,...H,BC,6)+right(H,0,90,BC)+dot(H,RC,8)+tx(278,344,'H',RC,24),w:'高さは、底辺に<b>垂直</b>です。だから、頂点Aから辺BCに<b>垂線</b>をひきます。'})}
{const S=280,BB=[170,350],CC=[170+S,350],AA=pt(BB,S,60);
 Q.push({q:'正三角形ABCの角を使って、[30°の角]をかくには？',a:'a',s:[abis(BB,0,60,115,105,300,'B')],b:()=>poly([AA,BB,CC],BF,BL)+V(AA,'A',0,-16)+V(BB,'B',-20,18)+V(CC,'C',20,18),e:()=>arc(BB,62,0,30,RC,5)+arc(BB,70,30,60,RC,5)+tx(...pt(BB,104,14),'30°',RC,21)+tx(...pt(BB,108,46).map((v,i)=>v+i*4),'30°',RC,21),w:'正三角形の角は60°です。<b>60°を二等分</b>すると、30°になります。'})}
{const A=[130,350],P=[340,110],m=lp(A,P,.5),t=an(A,P)-90,R=[[130,110],[490,110],[490,350],[130,350]],u=pt([0,0],1,t),L=[130,m[1]+(130-m[0])*u[1]/u[0]],D=[m[0]+(350-m[1])*u[0]/u[1],350];
 Q.push({q:'長方形の紙を、[頂点Aが点Pに重なる]ように折るとき、折り目の直線は？',a:'p',s:[pbis(A,P,190,158,204,['A','P'])],fold:1,b:()=>poly(R,'#fff',INK)+V(A,'A',-20,20)+V(P,'P',4,-14),
  e:f=>{const T=[L,A,D].map(p=>fold(p,m,t*RD,f*Math.PI));return(f>.02?poly([L,A,D],'#e4ebef',GY,'stroke-dasharray="8 7"'):'')+poly(T,f>.5?OL:'#fff',f>.5?OR:INK,'fill-opacity=".9"')+ln(...L,...D,LC,5)+dot(T[1],RC,8)+(f>.98?tx(P[0]+34,P[1]-14,'（A）',RC,20):'')},w:'折って重なるので、<b>対称移動</b>です。折り目は対称の軸だから、線分APの<b>垂直二等分線</b>になります。'})}
{const O=[310,222],r=160,A=pt(O,r,141),B=pt(O,r,216),C=pt(O,r,329),d1=dist(lp(A,B,.5),O),d2=dist(lp(B,C,.5),O);
 Q.push({q:'[3点A、B、Cから等しい距離]にある点Oは？',a:'p',s:[[...pbis(A,B,130,d1+60,95).map((s,i)=>i===2?{...s,p:s.q,q:s.p}:s),...pbis(B,C,165,d2+80,110,['B','C'],{t:'2つの交点を通る直線をひく。2本の交点がO'}),{k:'arc',o:O,r,a:141,b:141-360,c:BC,w:4,t:'点Oを中心に、Aを通る円をかいて確かめる'}]],b:()=>V(A,'A',-20,-6)+V(B,'B',-22,18)+V(C,'C',22,18),e:()=>eq(O,A,B,C)+knob(O,RC)+tx(O[0]+30,O[1]-10,'O',RC,24),w:'「AとBから等しい」「BとCから等しい」の<b>垂直二等分線を2本</b>ひくと、交点がOです。3点を通る円の中心になります。'})}
{const O=[215,235],r=120,A=pt(O,r,20);
 Q.push({q:'円Oの周上の点Aで、[円に接する直線]は？',a:'v',s:[[{k:'seg',p:O,q:pt(O,r+150,20),t:'半径OAを、Aの先までのばす'},...pver(A,20,0,95,125,170,150,'A')]],b:()=>`<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="#e3f3fb" stroke="${BL}" stroke-width="4"/>`+line(O,A,3)+V(O,'O',-18,20)+V(A,'A',-20,32),e:()=>ln(...O,...A,RC,6)+right(A,110,200,RC,16)+dot(A,RC,8),w:'接線は、接点を通る<b>半径に垂直</b>です。だから、Aを通る<b>OAの垂線</b>をひきます。'})}
{const O=[270,345];
 Q.push({q:'直線ℓの上の点Oを頂点として、[45°の角]をかくには？ 2つの作図を使います。',a:'va',s:[pver(O,0,0,100,132,270,50,'O'),abis(O,0,90,150,125,320)],b:()=>line([26,345],[594,345])+tx(582,331,'ℓ',INK,26)+V(O,'O',-20,28),e:()=>arc(O,58,0,45,RC,6)+tx(...pt(O,94,20),'45°',RC,23),w:'まず<b>垂線</b>で90°をつくり、次にその<b>角の二等分線</b>をひくと、45°になります。'})}
const M={q:0,n:0,bad:'',f:0,key:''};$('hzi1').innerHTML='<g></g>'+hit('hzih',38);
const steps=()=>{const q=Q[M.q];return q.s.slice(0,M.n).flatMap((L,i)=>i<M.n-1?fd(L):L)},K=kit('hzi1','hzih',steps);
const start=()=>{M.n=0;M.bad='';M.f=0;K.set(0);M.key=''};
const HINT={p:'<b>垂直二等分線</b>は、「2点から等しい距離」や「2点が重なるように折る」ときに使います。',a:'<b>角の二等分線</b>は、「2辺から等しい距離」や「角を半分にする」ときに使います。',v:'<b>垂線</b>は、「高さ」や「直線との距離」、「90°」がほしいときに使います。'};
const step=dt=>{const q=Q[M.q],kk=K.tick(dt),dn=M.n>0&&K.done(),ok=dn&&M.n===q.a.length;M.f=!ok||!q.fold?0:calm?1:Math.min(1,M.f+dt/1.6);const k=[kk,M.q,M.n,M.bad,M.f,K.auto].join();if(k===M.key)return;M.key=k;
 $('hzi1').firstChild.innerHTML=card()+q.b()+K.ink()+(ok?q.e(sm(M.f)):'')+K.tool();
 put('hziq',`<small>問${M.q+1}</small><br>`+q.q.replace(/\[(.*?)\]/,(m,a)=>M.n?`<u>${a}</u>`:a));
 const ask=!M.n||dn&&!ok;[...$('hzik').children].forEach(b=>{press(b,M.n>0&&!ask&&b.dataset.k===q.a[M.n-1]);b.disabled=!ask});
 $('hzigo').textContent=ok?'もう一度かく':'自動で1手かく';$('hzigo').disabled=ask||K.auto;$('hzigo').classList.toggle('go',!ask&&!ok);$('hzinx').classList.toggle('main',ok);$('hzinx').textContent=M.q<Q.length-1?'次の問題':'はじめの問題へ';
 const s=K.S()[K.i];stk('hzisay',[M.n?'90°ができました。次に使う作図はどれかな？':'問題文の中に、手がかりの言葉があります。使う作図を選ぼう。',HINT.p+'問題文にあてはまるかな？',HINT.a+'問題文にあてはまるかな？',HINT.v+'問題文にあてはまるかな？',`<b>${NM[q.a[Math.max(0,M.n-1)]]}</b>を使います。${s?s.t+'。':''}`,q.w],ok?5:ask?M.bad?1+'pav'.indexOf(M.bad):0:4)};
$('hzik').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k===Q[M.q].a[M.n]){M.bad='';M.n++}else M.bad=b.dataset.k;M.key=''};
$('hzigo').onclick=()=>{if(K.done()){K.set(0);M.f=0}else K.go()};$('hzinx').onclick=()=>{M.q=(M.q+1)%Q.length;start()};
animate($('hzi1'),step);
parts.usecons={get:()=>({q:M.q}),start:d=>{if(d)M.q=d.q;start();step(0)},Q};
}

/* ---- 10. 最短の道すじ ---- */
{
const Y=250,M={x:200,ax:130,ay:90,bx:480,by:130,f:0,on:false,best:99,go:false,key:''};let off=[0,0];$('hzl1').innerHTML='<g></g>'+hit('hzla',30)+hit('hzlb',30)+hit('hzlp',36);
const bx=()=>M.ax+(M.bx-M.ax)*(Y-M.ay)/((Y-M.ay)+(Y-M.by)),sum=()=>+((dist([M.ax,M.ay],[M.x,Y])+dist([M.x,Y],[M.bx,M.by]))/30).toFixed(1);
const step=dt=>{M.f=M.on?calm?1:Math.min(1,M.f+dt/1.5):0;if(M.go){M.x=calm?bx():ease(M.x,bx(),dt,6);if(Math.abs(M.x-bx())<.6){M.x=bx();M.go=false}}
 const k=[M.x,M.ax,M.ay,M.bx,M.by,M.f,M.go,M.best].join();if(k===M.key)return;M.key=k;const A=[M.ax,M.ay],B=[M.bx,M.by],P=[M.x,Y],B2=[M.bx,2*Y-M.by],F=[M.bx,Y],fd=M.f>=1,ok=fd&&Math.abs(M.x-bx())<1;
 const T=sum();M.best=Math.min(M.best,T);
 let o=card()+ln(24,Y,596,Y,INK,4)+tx(580,Y-14,'ℓ',INK,26)+ln(...A,...P,BC,5);
 if(M.f>0){const q=fold(B,P,0,sm(M.f)*Math.PI);o+=ln(...P,...B,LC,4,'opacity=".45"')+(fd?ln(...B,...B2,GY,3,ds)+right(F,0,90,GY,12)+tick(B,F,GY)+tick(F,B2,GY):'')+ln(...P,...q,LC,5)+dot(q,LC,8)+(fd?tx(B2[0]+26,B2[1]+8,'B′',LC,24):'')}
 else o+=ln(...P,...B,LC,5);
 o+=pdot(A,'A',-22,-8,BC,8)+pdot(B,'B',22,-8,LC,8)+knob(P,ok?RC:INK)+tx(M.x+(fd?-24:0),Y+(fd?36:40),'P',ok?RC:INK,24);
 $('hzl1').firstChild.innerHTML=o;at('hzlp',...P);at('hzla',...A);at('hzlb',...B);
 const u=v=>v.toFixed(1)+'<small>cm</small>',a=(dist(A,P)/30).toFixed(1);
 cells('hzlcell',[['AP',u(+a),'hzb'],[fd?'PB′（＝PB）':'PB',u(T-a),'hzo'],['最短の記録',u(M.best)]]);
 put('hzlq',`AP＋PB${fd?'′':''}＝<b${ok?' style="color:#cf2438"':''}>${T.toFixed(1)}cm</b>${ok?'　最短！':''}`);
 $('hzlgo').textContent=M.on?'折り返しをもどす':'Bをℓで折り返す';$('hzlgo').disabled=M.on&&!fd;$('hzlbt').disabled=!fd||M.go||ok;
 stk('hzlsay',['Pを動かして、「最短の記録」をできるだけ小さくしてみよう。点Aと点Bも動かせます。','B′は、ℓを対称の軸としてBを<b>対称移動</b>した点です。<b>PB＝PB′</b>だから、AP＋PBはAP＋PB′と同じ長さです。AからB′まで、いちばん短いのはどんなときかな？','A、P、B′が<b>一直線に並ぶ</b>ときが最短です。作図では、まずBからℓに<b>垂線</b>をひいてB′をとり、次に直線AB′をひきます。ℓとの交点がPです。'],ok?2:fd?1:0)};
$('hzlgo').onclick=()=>{M.on=!M.on;M.go=false};$('hzlbt').onclick=()=>M.go=true;
const down=(x,y)=>p=>{M.go=false;off=[p.x-M[x],p.y-(y?M[y]:Y)]};
dragOn('hzl1','hzlp',p=>{let x=clamp(p.x-off[0],40,560);if(M.f>=1&&Math.abs(x-bx())<6)x=bx();M.x=x},down('x'));
for(const[h,x,y]of[['hzla','ax','ay'],['hzlb','bx','by']])dragOn('hzl1',h,p=>{M[x]=clamp(p.x-off[0],60,550);M[y]=clamp(p.y-off[1],70,195);M.best=99},down(x,y));
animate($('hzl1'),step);
parts.shortest={get:()=>({px:M.x,ax:M.ax,ay:M.ay,bx:M.bx,by:M.by}),start:d=>{if(d){M.x=d.px;M.ax=d.ax;M.ay=d.ay;M.bx=d.bx;M.by=d.by}M.on=M.go=false;M.f=0;M.best=99;M.key='';step(0)}};
}

/* ---- 11. おうぎ形の弧の長さと面積 ---- */
const gcd=(a,b)=>b?gcd(b,a%b):a,fr=(n,d)=>`<span class="hzfr"><span>${n}</span><span>${d}</span></span>`,red=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]},rf=(n,d)=>{[n,d]=red(n,d);return d===1?''+n:fr(n,d)},pi=(n,d)=>{[n,d]=red(n,d);return d===1?(n===1?'':n)+'π':fr(n,d)+'π'};
{
const M={a:90,r:6,n:1,run:false,m:false,q:0,key:''},g=glide(),O=[310,225];$('hzj1').innerHTML='<g></g>'+hit('hzjh',36);
const pie=(r,a,b,f,e='')=>b-a>359.9?`<circle cx="310" cy="225" r="${f1(r)}" fill="${f}" ${e}/>`:`<path d="${arcd(O,r,a,b)}L310 225Z" fill="${f}" stroke-linejoin="round" ${e}/>`;
const step=dt=>{const mx=360/M.a;if(M.run){M.n=calm?mx:Math.min(mx,M.n+dt*Math.max(1.2,mx/3.5));if(M.n>=mx)M.run=false}
 M.q=!M.m?0:calm?1:Math.min(1,M.q+dt/2.2);
 const gk=g.step({a:M.a,r:M.r},dt),k=[gk,M.a,M.r,M.n,M.run,M.m,M.q].join();if(k===M.key)return;M.key=k;const a=g.V.a,r=g.V.r*30,sp=M.n>1.001;
 let o=card()+`<circle cx="310" cy="225" r="${f1(r)}" fill="#fff" stroke="${GY}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`;
 // 同じおうぎ形を並べる。最後の1枚が入りきらないときは、入る分だけ
 if(sp)for(let i=1;i<M.n;i++){const s=i*a,e=Math.min(360,s+a*Math.min(1,M.n-i));if(e>s)o+=pie(r,s,e,i%2?'#ffeccf':'#ffdfbd',`stroke="${OR}" stroke-width="2.5"`)}
 o+=pie(r,0,a,BF,`stroke="${BL}" stroke-width="4"`)+arc(O,r,0,a,RC,7)+(a>14?arc(O,a>170?Math.min(46,r*.7):34,0,a,INK,3.5):'');
 const E=pt(O,r,a);
 // まわりを、半径 → 弧 → 半径 の順になぞる
 if(M.m){const l=r*a*RD,t=M.q*(2*r+l),R0=[310+r,225];o+=ln(...O,...lp(O,R0,Math.min(1,t/r)),LC,8)+(t>r?arc(O,r,0,a*Math.min(1,(t-r)/l),LC,8):'')+(t>r+l?ln(...E,...lp(E,O,Math.min(1,(t-r-l)/r)),LC,8):'');const m=pt(O,r/2,a),w=pt(m,30,a<180?a+90:a+90);o+=tx(w[0],w[1]+8,`${M.r}cm`,LC,21)}
 const L=pt(O,r<100||a<40?r+34:a>170?84:62,a/2);o+=tx(L[0],L[1]+8,M.a+'°',INK,24)+tx(310+r/2,225+28,`${M.r}cm`,M.m?LC:BL,21)+dot(O,INK)+tx(292,250,'O',INK,22)+knob(E,RC);
 $('hzj1').firstChild.innerHTML=o;at('hzjh',...E);
 const R=M.r,A=M.a,q=rf(A,360),full=A===360;
 put('hzjw',`<p><span>円全体の</span>${fr(A,360)}${full||red(A,360)[1]===360?'':`＝&nbsp;<b>${q}</b>`}${full?'＝&nbsp;<b>1</b>':''}</p><p><span class="hzr">弧の長さ</span><span>2π×${R}×${fr(A,360)}＝&nbsp;<b class="hzr">${pi(2*R*A,360)} cm</b></span></p>`+(M.m?`<p><span class="hzo">まわり</span><span>弧＋${R}×2＝&nbsp;<b class="hzo">${pi(2*R*A,360)}＋${2*R} cm</b></span></p>`:`<p><span class="hzb">面積</span><span>π×${R}²×${fr(A,360)}＝&nbsp;<b class="hzb">${pi(R*R*A,360)} cm²</b></span></p>`));press($('hzjm'),M.m);$('hzjm').disabled=full;$('hzjgo').classList.toggle('main',!M.m);
 $('hzjao').textContent=A+'°';$('hzjro').textContent=R+'cm';setv('hzja',A);setv('hzjr',R);$('hzjgo').textContent=sp&&!M.run?'おうぎ形1つに戻す':'円になるまで並べる';$('hzjgo').disabled=M.run||full;
 const w=360%A===0;stk('hzjsay',['半径が同じなら、弧の長さも面積も<b>中心角に比例</b>します。だから、円の<b>何分のいくつか</b>で求められます。<br>面積は、'+fr(1,2)+'×弧の長さ×半径 でも求められます。',w?`${A}°のおうぎ形を<b>${ko(360/A)}</b>並べると、円になりました。だから、1つ分は円の<b>${fr(1,360/A)}</b>です。`:`${ko(Math.floor(360/A))}並べても、すき間が${360%A}°残ります。こういうときも、円の${fr(A,360)}と考えれば求められます。`,'中心角が360°になると、<b>円</b>になります。','まわりの長さは、弧の長さに<b>半径2本分</b>をたします。弧だけを答えないように気をつけよう。'],full?2:M.m?3:sp?1:0)};
const one=()=>{M.n=1;M.run=false;if(M.a===360)M.m=false};
inp('hzja',v=>{M.a=v;one()});inp('hzjr',v=>M.r=v,g.live('r'));$('hzjgo').onclick=()=>{M.m=false;if(M.n>1.001)one();else M.run=true};$('hzjm').onclick=()=>{one();M.m=!M.m;M.q=0};
dragOn('hzj1','hzjh',p=>{const v=((an(O,[p.x,p.y])%360)+360)%360,c=g.V.a;let a=c+w18(v-c);a=clamp(a,10,360);g.hold('a',a);M.a=clamp(Math.round(a/5)*5,10,360);if(M.a===360)M.m=false},one,()=>g.free('a'));
animate($('hzj1'),step);
parts.sector={get:()=>({ang:M.a,rad:M.r}),start:d=>{if(d){M.a=d.ang;M.r=d.rad}g.clear();M.m=false;one();M.key='';setv('hzja',M.a,1);setv('hzjr',M.r,1);step(0)}};
}

/* ---- 12. 中心角を求める ---- */
{
// 円全体を N 等分した目もりで考える。面積のときは、1目もりが U[r]π cm²（中心角が整数になるように選んだ）
const M={k:4,r:6,m:0,s:0,q:0,key:''},g=glide(),O=[310,215],U={2:1,3:1,4:2,5:5,6:3},N=()=>M.m?M.r*M.r/U[M.r]:2*M.r,un=()=>M.m?U[M.r]:1,pn=n=>(n===1?'':n)+'π';$('hzm1').innerHTML='<g></g>'+hit('hzmh',36);
const step=dt=>{M.q=M.s<1?0:calm?1:Math.min(1,M.q+dt/1.4);const n=N(),D=360/n,gk=g.step({a:M.k*D,r:M.r},dt),k=[gk,M.k,M.r,M.m,M.s,M.q].join();if(k===M.key)return;M.key=k;
 const a=clamp(g.V.a,3,357),r=g.V.r*28,A=M.k*D,u=un(),al=n*u,v=M.k*u,E=pt(O,r,a),C=M.m?BC:RC,cl=M.m?'hzb':'hzr';
 let o=card()+`<circle cx="310" cy="215" r="${f1(r)}" fill="#fff" stroke="${GY}" stroke-width="3" ${M.s?'':ds}/><path d="${arcd(O,r,0,a)}L310 215Z" fill="${M.m?'#a9d2f7':BF}" stroke="${BL}" stroke-width="4" stroke-linejoin="round"/>`;
 // 円全体を等分する線を、1本ずつ出す
 if(M.s)for(let i=1;i<=Math.floor(M.q*n+.001);i++)o+=ln(...(M.m?O:pt(O,r-13,i*D)),...pt(O,M.m?r:r+9,i*D),i<=M.k?C:GY,M.m?2.5:4);
 if(M.s&&M.q>=1&&!M.m)o+=arc(O,r,a,360,GY,5);
 if(!M.m)o+=arc(O,r,0,a,RC,8);
 const lb=pt(O,M.m?r*.68:r+30,a/2),wd=(M.m?Math.sin(Math.min(90,a/2)*RD)*r*.68:99)>32&&(!M.m||r>100);
 o+=(a>14?arc(O,30,0,a,INK,3.5):'')+dot(O,INK);
 {const p=wd?lb:pt(O,r+38,a/2);o+=tx(p[0]+(M.m&&wd?0:Math.cos(a/2*RD)*14),p[1]+8,pn(v)+(M.m?'cm²':'cm'),C,22)}
 {const p=pt(O,r>100&&a>50?58:r>100?Math.max(58,34/Math.sin(a/2*RD)):0,a/2);if(r>100&&a>24)o+=tx(p[0],p[1]+8,M.s>1?A+'°':'？',INK,24);else o+=tx(310-Math.cos(a/2*RD)*30,215+Math.sin(a/2*RD)*30+8,M.s>1?A+'°':'？',INK,22)}
 if(r>100)o+=tx(310+r*.62,215+(a>345?-10:26),`${M.r}cm`,BL,20);
 if(M.s&&M.q>=1)o+=tx(310,433,`${M.m?`円の面積は π×${M.r}²`:`円周は 2π×${M.r}`}＝${pn(al)}${M.m?'cm²':'cm'}　（1目もり ${pn(u)}${M.m?'cm²':'cm'}）`,SB,19);
 o+=knob(E,C);$('hzm1').firstChild.innerHTML=o;at('hzmh',...E);
 put('hzmq',`半径${M.r}cm、${M.m?'面積':'弧の長さ'}が${pn(v)}${M.m?'cm²':'cm'}の<br>おうぎ形の中心角は？`);
 const q='<b>？</b>',W=M.m?'円の面積':'円周';
 put('hzmw',`<p><span class="${cl}">${W}の</span><span>${M.s?`${fr(pn(v),pn(al))}＝&nbsp;<b class="${cl}">${rf(v,al)}</b>`:q}</span></p><p><span>中心角</span><span>${M.s>1?`360°×${rf(v,al)}＝&nbsp;<b>${A}°</b>`:q}</span></p>`);
 [...$('hzmk').children].forEach(b=>press(b,+b.dataset.k===M.m));$('hzmgo').textContent=['円全体とくらべる','中心角を求める','答えをかくす'][M.s];
 $('hzmro').textContent=M.r+'cm';$('hzmvn').textContent=M.m?'面積':'弧の長さ';$('hzmvo').textContent=pn(v)+(M.m?'cm²':'cm');setv('hzmr',M.r);$('hzmv').max=n-1;setv('hzmv',M.k);
 stk('hzmsay',['中心角は何度くらいか、予想してみよう。',`${W}を${n}等分すると、おうぎ形は<b>${ko(M.k)}分</b>です。`,'弧の長さも面積も<b>中心角に比例</b>するので、中心角も360°の同じ割合になります。'],M.s)};
const fix=()=>M.k=clamp(M.k,1,N()-1);
inp('hzmr',v=>{const w=M.k/N();M.r=v;M.k=Math.round(w*N());fix()},g.live('r'));
$('hzmk').onclick=e=>{const b=e.target.closest('button');if(!b||+b.dataset.k===M.m)return;const w=M.k/N();M.m=+b.dataset.k;M.k=Math.round(w*N());fix();M.s=0};
$('hzmgo').onclick=()=>M.s=(M.s+1)%3;
// 目もりの数が変わるバー（指についてきて、放すと目もりに収まる）
{const e=$('hzmv');e.oninput=()=>{e.held=true;g.hold('a',+e.value*360/N());M.k=Math.round(+e.value);fix()};e.onchange=()=>{e.held=false;g.free('a');e.value=M.k};
 e.addEventListener('keydown',k=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[k.key];if(!d)return;k.preventDefault();M.k+=d;fix();e.value=M.k})}
dragOn('hzm1','hzmh',p=>{const D=360/N(),c=g.V.a,a=clamp(c+w18(an(O,[p.x,p.y])-c),D*.6,360-D*.6);g.hold('a',a);M.k=Math.round(a/D);fix()},null,()=>g.free('a'));
animate($('hzm1'),step);
parts.angleof={get:()=>({k:M.k,rad:M.r,kind:M.m}),start:d=>{if(d){M.k=d.k;M.r=d.rad;M.m=d.kind}g.clear();M.s=0;M.q=0;$('hzmv').held=false;M.key='';setv('hzmr',M.r,1);$('hzmv').max=N()-1;setv('hzmv',M.k,1);step(0)}};
}

/* ---- 13. 葉っぱの形の面積 ---- */
{
const M={p:0,a:10,run:false,key:''},g=glide();
const step=dt=>{if(M.run){M.p=calm?200:Math.min(200,M.p+dt*(M.p<100?70:55));setv('hzkp',M.p,1);if(M.p>=200)M.run=false}
 const gk=g.step({a:M.a},dt),k=[gk,M.p,M.a,M.run].join();if(k===M.key)return;M.key=k;const s=g.V.a*16,y=220-s/2,X=310-s/2,q1=sm(Math.min(1,M.p/100)),q2=sm(clamp((M.p-100)/100,0,1)),u=f1(s),D=202;
 // どちらも左上と右下を結ぶ弧。1：中心は左下、2：中心は右上
 const s1=`M0 ${u}V0A${u} ${u} 0 0 1 ${u} ${u}Z`,s2=`M${u} 0V${u}A${u} ${u} 0 0 1 0 0Z`,lf=`M0 0A${u} ${u} 0 0 1 ${u} ${u}A${u} ${u} 0 0 1 0 0Z`,mv=(x,h)=>`<g transform="translate(${f1(x)} ${f1(y)})">${h}</g>`,pa=(d,f,c,e='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="3.5" stroke-linejoin="round" ${e}/>`;
 const x1=X-D*(1-q1),x2=X+D*(1-q1),x3=X+D*q2,LF='#8ed08f',G='#1f8a4c',hit2=M.p>=99.5,yb=y+s;
 let o=card()+mv(X,pa(`M0 0H${u}V${u}H0Z`,'#fff',GY,'stroke-dasharray="8 7"'));
 o+=mv(x1,pa(s1,BF,BL))+mv(x2,pa(s2,'#ffe2a6',OR,'fill-opacity="1"'));
 if(q1>.01){// 重なっている部分だけを、こい色にする
  o+=`<defs><clipPath id="hzkc"><path d="${s1}" transform="translate(${f1(x1)} ${f1(y)})"/></clipPath></defs><g clip-path="url(#hzkc)">${mv(x2,`<path d="${s2}" fill="${q2>.01?'#cfe6c4':LF}"/>`)}</g>`+mv(x1,pa(s1,'none',BL))+mv(x2,pa(s2,'none',OR))}
 if(hit2&&q2>.002)o+=mv(x3,pa(lf,LF,G));
 const lab=(x,t,c)=>tx(x+s/2,yb+34,t,c,20);
 o+=q1<.6?lab(x1,'おうぎ形',BL)+lab(x2,'おうぎ形',OR)+tx(310,yb+34,'正方形',SB,20):hit2?(q2>.6?tx(310,yb+34,'正方形',SB,20)+lab(x3,'葉っぱの形',G)+(x3>X+s+30?tx((X+s+x3)/2,y+s/2+10,'＋',INK,28):''):lab(X,'重なった所は2重',G)):'';
 o+=tx(310,y-14,M.a+'cm',SB,20)+tx(310,64,q2>.98?'おうぎ形2つ ＝ 正方形 ＋ 葉っぱの形':q1<.02?'おうぎ形2つを、正方形に入れると…':hit2&&q2<.02?'まん中が、2重になった！':'',INK,24);
 $('hzk1').innerHTML=o;const a=M.a,f=a*a/4;
 put('hzkw',`<p><span class="hzb">おうぎ形</span><span>π×${a}²×${fr(90,360)}＝&nbsp;<b>${f}π</b></span></p><p><span>正方形</span><span>${a}×${a}＝&nbsp;<b>${a*a}</b></span></p><p><span class="hzg">葉っぱの形</span><span>${f}π×2−${a*a}＝&nbsp;<b class="hzg">${2*f}π−${a*a}</b>&nbsp;(cm²)</span></p>`);
 $('hzkao').textContent=a+'cm';setv('hzka',a);if(!M.run)setv('hzkp',M.p);$('hzkgo').disabled=M.run;
 stk('hzksay',['中心角90°のおうぎ形が2つあります。まん中の点線の正方形に、向かい合わせに入れてみよう。','緑の部分は、おうぎ形が<b>2重</b>になっています。この部分が、求めたい<b>葉っぱの形</b>です。','2重になった1枚分を取り出すと、残りは<b>ちょうど正方形</b>です。だから、葉っぱの形の面積は<b>おうぎ形2つ分−正方形</b>で求められます。'],q2>.6?2:hit2?1:0)};
inp('hzkp',v=>{M.run=false;M.p=v});inp('hzka',v=>M.a=v,g.live('a'));$('hzkgo').onclick=()=>{M.p=0;M.run=true};
animate($('hzk1'),step);
parts.leaf={get:()=>({side:M.a,mv:M.p}),start:d=>{if(d){M.a=d.side;M.p=d.mv}g.clear();M.run=false;M.key='';setv('hzkp',M.p,1);setv('hzka',M.a,1);step(0)}};
}
}
