// 数学：標本調査（中3）
{
// 母集団の本当の値は赤、いま調べた標本はオレンジ。どのページもそろえる
const RC='#cf2438',BC='#1f6fd0',GR='#1f8a4c',OR='#e0782a',OD='#b04f00',GY='#8a9aa3',SB='#55697a',PU='#7433c9',LN='#d3dfe6',f1=v=>(+v).toFixed(1);
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const tn=(x,y,s,c=INK,z=18)=>`<text x="${f1(x)}" y="${f1(y+z*.36)}" text-anchor="middle" style="fill:${c};font-size:${z}px;font-weight:900">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,ds='stroke-dasharray="3 8"';
const box=(x,y,w,h,f,s='none',r=10,q=3,e='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${q}" ${e}/>`;
const card=()=>'<rect width="620" height="450" rx="18" fill="#f3f8fa"/>',sum=a=>a.reduce((p,q)=>p+q,0),mean=a=>sum(a)/a.length,mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
const fr=(a,b)=>`<span class="hyf" role="img" aria-label="${b}分の${a}"><i>${a}</i><i>${b}</i></span>`;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="hys">${L.map((t,i)=>`<span${i===k?'':' class="hyh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
const tap=(id,fn)=>{const v=$(id);v.addEventListener('click',e=>fn(new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse())))};
// いつも同じ並びになる乱数（データを作る用）と、0〜n-1 から k 個を選ぶくじ引き
const seed=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lot=(n,k,r=Math.random)=>{const a=Array.from({length:n},(_,i)=>i);for(let i=0;i<k;i++){const j=i+Math.floor(r()*(n-i));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k)};

// 全校300人の1日の読書時間（分）。図書室30人の平均48分、運動部120人の平均12分、全体の平均はちょうど20分
const R0=seed(11),nd=()=>(R0()+R0()+R0()+R0()-2)*1.73;
const G=[[30,48,7,30,60],[120,12,6,0,30],[150,20.8,8,2,46]],PV=[],PG=[];
G.forEach(([n,m,s,a,b],g)=>{const V=Array.from({length:n},()=>clamp(Math.round(m+s*nd()),a,b));for(let d=Math.round(n*m)-sum(V),i=0;d;i=(i+7)%n){const q=Math.sign(d);if(V[i]+q>=a&&V[i]+q<=b){V[i]+=q;d-=q}}for(const v of V){PV.push(v);PG.push(g)}});
const TRUE=mean(PV);

/* ---- 1. 標本の選び方 ---- */
{
const K=20,MC=[PU,GR,BC,OR],M={m:-1,sel:[],t:1,all:false,H:[],p:0,key:''},CW=18.4,g=glide();
// 部屋：左から 図書室3列、運動部12列、そのほか15列
const RM=[[13,3,'図書室'],[13+3*CW+16,12,'運動部（120人）'],[13+15*CW+32,15,'そのほか（150人）']],PX=[],PY=[];
{let i=0;RM.forEach(([x,c])=>{for(let r=0;r<10;r++)for(let k=0;k<c;k++){PX[i]=x+5+CW*(k+.5);PY[i]=91+r*22.6;i++}})}
const col=v=>{const t=Math.pow(v/60,.8),a=[255,240,190],b=[138,48,0];return`rgb(${a.map((q,i)=>Math.round(mix(q,b[i],t))).join()})`};
const X=v=>42+v*9,Y=414;
const man=(i,on,seen)=>{const s=on?1.18:1;return`<g transform="translate(${f1(PX[i])} ${f1(PY[i])}) scale(${s})"><path d="M-6.2 9.5V4.5a6.2 6.2 0 0 1 12.4 0V9.5Z" fill="${seen?col(PV[i]):'#fff'}" stroke="${on?INK:seen?'#a58a72':'#a9bac4'}" stroke-width="${on?2:1.3}" stroke-linejoin="round"/><circle cy="-6" r="4.4" fill="${seen?col(PV[i]):'#fff'}" stroke="${on?INK:seen?'#a58a72':'#a9bac4'}" stroke-width="${on?2:1.3}"/></g>`};
const pick=m=>{const pool=PV.map((_,i)=>i).filter(i=>m===2||PG[i]===m);M.m=m;M.sel=lot(pool.length,K).map(j=>pool[j]);M.t=0};
const add=()=>{M.H.push([M.m,mean(M.sel.map(i=>PV[i]))]);if(M.H.length>120)M.H.shift()};
const step=dt=>{if(M.t<1){M.t=calm?1:Math.min(1,M.t+dt/1.1);if(M.t>=1)add()}
 M.p=calm?+M.all:ease(M.p,+M.all,dt,8);
 const n=M.t<1?Math.floor(M.t*K):M.sel.length,S=M.sel.slice(0,n),av=n?mean(S.map(i=>PV[i])):null,busy=M.t<1,done=!busy&&n===K;
 const T=av===null?{}:{av};if(av===null)delete g.V.av;const k=[g.step(T,dt),M.sel.join(),n,M.t%1===0,M.all,M.p.toFixed(3),M.p%1===0,M.H.length,M.m].join('|');if(k===M.key)return;M.key=k;
 let o=card()+tx(16,31,'全校300人',INK,20,'start');
 // 色の見本
 o+=tx(424,30,'読書時間　短い',SB,15,'end');for(let i=0;i<8;i++)o+=`<rect x="${432+i*15}" y="16" width="15.5" height="18" fill="${col(i*60/7)}"/>`;o+=tx(558,30,'長い',SB,15,'start');
 RM.forEach(([x,c,s],i)=>{const on=M.m===i||M.m>=2;o+=box(x,44,c*CW+10,268,on?'#dcedf8':'#e9f1f5','#b9cfdb',10,1.5)+tx(x+(c*CW+10)/2,66,s,INK,16)});
 const st=new Set(S);PV.forEach((_,i)=>{if(!st.has(i))o+=man(i,false,M.p>.01&&PX[i]<M.p*640)});S.forEach(i=>o+=man(i,true,true));
 // 数直線：これまでの標本の平均を、選び方の色の点で積む
 o+=ln(X(0)-10,Y,X(60)+16,Y,INK,3);for(let v=0;v<=60;v+=10)o+=ln(X(v),Y,X(v),Y+6,INK,2.5)+tx(X(v),Y+25,v,INK,16);o+=tx(612,Y+25,'分',SB,15,'end');
 const C={},H=done?M.H.slice(0,-1):M.H;H.forEach(([,v])=>{const b=Math.round(v);C[b]=(C[b]||0)+1});const sp=Math.min(9,54/Math.max(1,...Object.values(C))),D={};
 H.forEach(([m,v])=>{const b=Math.round(v);D[b]=(D[b]||0)+1;o+=`<circle cx="${X(b)}" cy="${f1(Y-7-(D[b]-1)*sp)}" r="4.3" fill="${MC[m]}" opacity=".75"/>`});
 if(M.p>.5)o+=ln(X(TRUE),326,X(TRUE),Y,RC,3.5,'stroke-dasharray="2 7"')+tx(X(TRUE)+(av!==null&&av<TRUE?8:-8),334,`母集団の平均 ${TRUE}分`,RC,17,av!==null&&av<TRUE?'start':'end');
 if(av!==null){const x=X(g.V.av),c=MC[M.m],r=av>=TRUE&&av<42;o+=ln(x,342,x,Y,c,4)+`<path d="M${f1(x)} ${Y-1}l-8 -13h16Z" fill="${c}"/>`+tx(x+(r?9:-9),358,`${av<12.5?'':'標本の'}平均 ${f1(av)}分`,M.m===3?OD:c,17,r?'start':'end')}
 else if(!M.all)o+=tx(310,366,'選んだ人の平均が、ここに出ます',SB,17);
 $('hya1').innerHTML=o;
 for(let i=0;i<4;i++){press($('hyam'+i),M.m===i);$('hyam'+i).disabled=busy}
 const go=$('hyago');go.disabled=busy||M.m<0||M.m===3&&!M.sel.length;put('hyago',M.m===3?'選んだ人を全部もどす':'同じ選び方で、もう一度');
 press($('hyaall'),M.all);put('hyaall',M.all?'全員の結果をかくす':'300人全員を調べる');
 put('hyak',`<span>標本の平均 <b>${av===null?'？':f1(av)}分</b></span>　<span>母集団の平均 <b class="r">${M.all?TRUE:'？'}分</b></span>`);
 stk('hyasay',['知りたい全体（300人）を<b>母集団</b>、そこから取り出した一部を<b>標本</b>といいます。まず、20人の選び方を決めよう。',
  '図書室には、本をよく読む人が集まっています。平均は、全校の平均より<b>大きくなりやすい</b>です。もう一度選んでも、同じようにずれます。',
  '運動部の人は、練習があるので、読書時間が短い人が多いようです。平均は、全校の平均より<b>小さくなりやすい</b>です。',
  'くじ引きなら、300人のだれもが同じように選ばれます。このように、かたよりなく選ぶことを<b>無作為に抽出する</b>といいます。何回か選んで、点の集まる所を見よう。',
  `図の中の人をタップして、20人選ぼう（いま${M.m===3?M.sel.length:0}人）。全校の縮図になるように選べるかな？`,
  '自分で選ぶと、知らないうちに、かたよることがあります。「300人全員を調べる」を押して、くらべてみよう。'],M.m<0?0:M.m<3?M.m+1:M.sel.length<K?4:5);$('hyasay2').hidden=$('hyasay3').hidden=!M.all};
const clr=()=>{M.sel=[];M.t=1};
for(let i=0;i<3;i++)$('hyam'+i).onclick=()=>pick(i);$('hyam3').onclick=()=>{M.m=3;clr()};
$('hyago').onclick=()=>M.m===3?clr():pick(M.m);$('hyaall').onclick=()=>{M.all=!M.all};
tap('hya1',p=>{if(M.m!==3)return;let b=-1,d=15;PX.forEach((x,i)=>{const q=Math.hypot(x-p.x,PY[i]-p.y);if(q<d){d=q;b=i}});if(b<0)return;
 const j=M.sel.indexOf(b);if(j>=0){if(M.sel.length===K)M.H.pop();M.sel.splice(j,1)}else if(M.sel.length<K){M.sel.push(b);if(M.sel.length===K)add()}});
animate($('hya1'),step);
parts.samplepick={get:()=>({m:M.m,all:M.all}),start:d=>{M.m=-1;M.all=!!d?.all;M.p=+M.all;M.H=[];clr();g.clear();M.key='';step(0)}};
}

/* ---- 2. 標本の大きさ ---- */
{
const NS=[5,10,20,50,100],MAX=200,M={i:0,L:NS.map(()=>[]),Q:[],acc:0,fl:null,bx:false,p:0,key:''},X=v=>94+v*8.4,Y0=50,H=66,YB=Y0+5*H+4;
const draw=n=>lot(300,n).map(i=>PV[i]),med=a=>{const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
const five=a=>{const s=[...a].sort((p,q)=>p-q),h=s.length>>1;return[s[0],med(s.slice(0,h)),med(s),med(s.slice(-h)),s.at(-1)]};
const step=dt=>{
 if(M.fl){M.fl.t+=calm?1:dt/1.5;if(M.fl.t>=1){M.L[M.fl.i].push(mean(M.fl.S));M.fl=null}}
 if(M.Q.length){M.acc+=calm?1e3:dt*70;while(M.acc>=1&&M.Q.length){M.acc--;const q=M.Q[0];M.L[q[0]].push(mean(draw(NS[q[0]])));if(--q[1]<=0)M.Q.shift()}}
 M.p=calm?+M.bx:ease(M.p,+M.bx,dt,8);const busy=!!M.fl||M.Q.length>0;
 const k=[M.i,M.L.map(a=>a.length),M.fl?M.fl.t.toFixed(3):'',M.p.toFixed(3),M.p%1===0,M.bx,busy].join('|');if(k===M.key)return;M.key=k;
 let o=card();
 NS.forEach((n,i)=>{const y=Y0+i*H,b=y+H-7,on=i===M.i,L=M.L[i];o+=box(10,y,600,H-4,on?'#d3eaf8':'#e9f1f5',on?'#7fb4d3':'none',10,2)+tx(50,y+39,n+'人',on?INK:SB,on?23:19);
  // 点（0.5分きざみで積む）
  if(M.p<.99&&L.length){const C={},D={};L.forEach(v=>{const q=Math.round(v*2)/2;C[q]=(C[q]||0)+1});const mx=Math.max(...Object.values(C)),sp=Math.min(7.5,48/mx),r=Math.min(4,Math.max(2.3,sp*.62));let s='';
   L.forEach((v,j)=>{const q=Math.round(v*2)/2;D[q]=(D[q]||0)+1;const lt=j===L.length-1&&!busy&&on;s+=`<circle cx="${f1(X(q))}" cy="${f1(b-r-(D[q]-1)*sp)}" r="${f1(lt?r+1.6:r)}" fill="${lt?OR:BC}"/>`});o+=`<g opacity="${(1-M.p).toFixed(2)}">${s}</g>`}
  if(M.p>.01&&L.length>=5){const q=five(L).map(X),c=y+31;o+=`<g opacity="${M.p.toFixed(2)}">${ln(q[0],c,q[1],c,BC,3)+ln(q[3],c,q[4],c,BC,3)+ln(q[0],c-9,q[0],c+9,BC,3)+ln(q[4],c-9,q[4],c+9,BC,3)+box(q[1],c-15,Math.max(2,q[3]-q[1]),30,'#fff',BC,3,3)+ln(q[2],c-14,q[2],c+14,BC,4)}</g>`}});
 // 1回だけ選ぶとき：選ばれた人の値が並び、平均の1点に集まる
 if(M.fl){const{i,S,t}=M.fl,y=Y0+i*H,m=mean(S),u=sm(clamp((t-.5)/.42,0,1)),C={};S.forEach((v,j)=>{const e=clamp(t*2.6-j/S.length,0,1);if(e<=0)return;C[v]=(C[v]||0)+1;o+=`<circle cx="${f1(mix(X(v),X(m),u))}" cy="${f1(mix(y+H-13-Math.min(6,C[v]-1)*7,y+H-13,u))}" r="${f1(5*e)}" fill="${OR}" stroke="#fff" stroke-width="1"/>`})}
 o+=ln(X(TRUE),40,X(TRUE),YB,RC,3,'stroke-dasharray="2 7"')+tx(X(TRUE),32,`母集団の平均 ${TRUE}分`,RC,18)+tx(50,34,'標本の大きさ',SB,14)+ln(X(0),YB,X(60)+8,YB,INK,3);
 for(let v=0;v<=60;v+=10)o+=ln(X(v),YB,X(v),YB+6,INK,2.5)+tx(X(v),YB+25,v,INK,16);o+=tx(604,YB+47,'標本の平均（分）',SB,15,'end');
 $('hyb1').innerHTML=o;$('hybno').textContent=NS[M.i]+'人';setv('hybn',M.i);
 const L=M.L[M.i],l=L.length;[1,10,50].forEach((v,i)=>$('hybg'+i).disabled=busy||l+v>MAX);$('hyball').disabled=busy||M.L.some(a=>a.length+50>MAX);
 press($('hybbox'),M.bx);$('hybbox').disabled=!M.L.some(a=>a.length>=5);put('hybbox',M.bx?'点の図にもどす':'箱ひげ図で見る');
 put('hybk',l?`<small>${NS[M.i]}人の標本を${l}回選んだとき、標本の平均は</small><span><b>${f1(Math.min(...L))}分</b> 〜 <b>${f1(Math.max(...L))}分</b></span>`:`<small>${NS[M.i]}人の標本</small><span>まだ選んでいません</span>`);
 const many=M.L.filter(a=>a.length>=20).length;
 stk('hybsay',['「1回選ぶ」を押すと、選ばれた人の読書時間がオレンジの点で並び、<b>平均の1点</b>に集まります。',
  '選ぶたびに、平均は少しずつちがいます。回数をふやして、散らばり方を見よう。ほかの大きさでも試そう。',
  '標本が<b>大きいほど</b>、標本の平均は、母集団の平均の近くに集まります。小さい標本では、大きくはずれることもあります。',
  '箱ひげ図でも、標本が大きいほど、<b>範囲も四分位範囲も小さく</b>なる傾向が見えます。つまり、平均の散らばりが小さくなっています。'],many>=2?M.bx?3:2:sum(M.L.map(a=>a.length))?1:0)};
const run=v=>{if(v===1)M.fl={i:M.i,S:draw(NS[M.i]),t:0};else M.Q=[[M.i,v]];M.acc=0};
[1,10,50].forEach((v,i)=>$('hybg'+i).onclick=()=>run(v));$('hyball').onclick=()=>{M.Q=NS.map((_,i)=>[i,50]);M.acc=0};$('hybbox').onclick=()=>{M.bx=!M.bx};
const free=()=>!M.fl&&!M.Q.length;inp('hybn',v=>{M.i=v});tap('hyb1',p=>{const i=Math.floor((p.y-Y0)/H);if(free()&&i>=0&&i<5){M.i=i;setv('hybn',i,1)}});
animate($('hyb1'),step);
parts.samplesize={get:()=>({i:M.i,bx:M.bx}),start:d=>{if(d){M.i=d.i;M.bx=false}M.L=NS.map(()=>[]);M.Q=[];M.fl=null;M.p=0;M.key='';setv('hybn',M.i,1);step(0)}};
}

/* ---- 3. 袋の玉 ---- */
{
const N=400,M={red:152,n:40,C:[],t:1,op:false,p:0,H:[],key:'',mix:[]},DR=2.1,XB=30,WB=560;
const SX=j=>272+(j%10)*34,SY=j=>94+Math.floor(j/10)*36;
// 袋の内側に、400個の玉をすき間なく並べる場所
const HW=y=>y<235?mix(56,99,sm(clamp((y-66)/169,0,1))):99-Math.pow(clamp((y-235)/32,0,1),2)*26,BP=[];
for(let y=259,r=0;BP.length<N;y-=7.7,r++){const w=HW(y)-8,n=Math.min(Math.floor(2*w/8.6),N-BP.length-1);for(let i=0;i<=n;i++)BP.push([122+(i-n/2)*8.6,y])}
const shuf=()=>{M.mix=lot(N,N).map(i=>i<M.red)};
const ball=(x,y,r,red)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${red?RC:'#fff'}" stroke="${red?'#8f1323':'#7f929d'}" stroke-width="${r>8?2.5:1}"/>`;
const est=()=>N*sum(M.C)/M.C.length;
const go=()=>{if(M.t<1)return;M.C=lot(N,M.n).map(i=>i<M.red?1:0);M.t=0};
const step=dt=>{if(M.t<1){M.t=calm?1:Math.min(1,M.t+dt/DR);if(M.t>=1){M.H.push(est());if(M.H.length>30)M.H.shift()}}
 M.p=calm?+M.op:ease(M.p,+M.op,dt,7);
 const k=[M.t.toFixed(3),M.t%1===0,M.p.toFixed(3),M.p%1===0,M.op,M.n,M.H.length,M.red].join('|');if(k===M.key)return;M.key=k;
 const t=M.t*DR,busy=M.t<1,n=M.C.length,r=sum(M.C),E=n?est():0,wig=busy&&t<.45?Math.sin(t*42)*4*(1-t/.45):0;
 let o=card()+tx(122,34,'赤玉と白玉　400個',INK,18)+box(250,42,356,222,'#e3eff6','none',14)+tx(262,66,n?`取り出した${n}個`:'取り出した玉',SB,16,'start');
 // 袋
 let bg='<path d="M66 66C40 120 20 180 22 232Q24 268 58 268H186Q220 268 222 232C224 180 204 120 178 66Z" fill="#e8dcc4" stroke="#a58757" stroke-width="4" stroke-linejoin="round"/>';
 if(M.p>.01)bg+=`<g opacity="${M.p.toFixed(2)}"><path d="M66 66C40 120 20 180 22 232Q24 268 58 268H186Q220 268 222 232C224 180 204 120 178 66Z" fill="#fbf7ee"/>${BP.map(([x,y],i)=>ball(x,y,3.7,M.mix[i])).join('')}</g><path d="M66 66C40 120 20 180 22 232Q24 268 58 268H186Q220 268 222 232C224 180 204 120 178 66Z" fill="none" stroke="#a58757" stroke-width="4"/>`;
 bg+='<ellipse cx="122" cy="66" rx="57" ry="11" fill="#c9b48c" stroke="#a58757" stroke-width="4"/>';
 if(M.p<.5)bg+=tn(122,176,'？','#a58757',64);
 o+=`<g transform="rotate(${f1(wig)} 122 268)">${bg}</g>`;
 // 玉：袋の口から飛び出し、そのあと赤玉を先に並べ直す
 const u=sm(clamp((t-1.55)/.45,0,1));let a=0,b=r;M.C.forEach((c,j)=>{const s=c?a++:b++,e=clamp((t-.3-j/n*.6)/.45,0,1);if(e<=0)return;const f=1-(1-e)*(1-e),x=mix(122,SX(j),f),y=mix(60,SY(j),e)-Math.sin(e*Math.PI)*46;o+=ball(mix(x,SX(s),u),mix(y,SY(s),u),14,c)});
 // 帯：標本の割合を、そのまま全体に写す
 const show=n&&!busy,xr=XB+WB*(show?r/n:0),xt=XB+WB*M.red/N;
 o+=tx(XB,292,'標本',SB,16,'start')+box(XB,300,WB,28,'#fff',INK,0,2.5);if(show){if(r)o+=box(XB,300,xr-XB,28,RC,INK,0,2.5);if(xr-XB>34)o+=tn((XB+xr)/2,314,`赤 ${r}個`.slice(xr-XB>70?0:2),'#fff',17);if(XB+WB-xr>70)o+=tn((XB+WB+xr)/2,314,`白 ${n-r}個`,INK,17)}
 o+=box(XB,366,WB,28,'#fff',INK,0,2.5);
 if(show){if(r)o+=box(XB,366,xr-XB,28,'#f3a6ae',INK,0,2.5);o+=ln(xr,331,xr,363,OR,3,ds);if(xr-XB>120)o+=tn((XB+xr)/2,380,`赤 ${show&&E%1?'約':''}${Math.round(E)}個？`,INK,17)}
 const lf=(M.op?xt:xr)>300;o+=tx(lf?XB:XB+WB,358,'袋全体（400個）',SB,16,lf?'start':'end');
 M.H.forEach((v,i)=>{const x=XB+WB*v/N,l=i===M.H.length-1;o+=`<path d="M${f1(x)} 397l-6 11h12Z" fill="${l?OR:'#f0b98e'}" stroke="#fff" stroke-width="1"/>`});
 if(M.p>.5)o+=ln(xt,356,xt,398,'#fff',8)+ln(xt,356,xt,398,RC,5)+tx(xt+(xt>480?-8:xt<140?8:0),347,`本当は${M.red}個`,RC,17,xt>480?'end':xt<140?'start':'middle');
 for(let v=0;v<=N;v+=100)o+=tx(XB+WB*v/N,430,v,SB,15);
 $('hyc1').innerHTML=o;$('hycno').textContent=M.n+'個';
 $('hycgo').disabled=busy;put('hycgo',M.H.length||busy?'玉をもどして、もう一度取り出す':'玉を取り出す');press($('hycop'),M.op);put('hycop',M.op?'袋を閉じる':'袋の中を見る');$('hycop').disabled=busy;$('hycnew').disabled=busy;
 put('hyck',show?`<small>赤玉の割合が、袋全体でも同じだと考えると</small><span>400 × ${fr(r,n)} ＝ <b>${E%1?'約':''}${Math.round(E)}個</b></span>`:'<small>赤玉は、およそ何個？</small><span>400 × <b>？</b></span>');
 const h=M.H.length;stk('hycsay',['袋の中を全部数えるのは大変です。そこで、よくかき混ぜて一部だけ取り出し、<b>赤玉の割合</b>を調べます。',
  `比例式でも求められます。赤玉を <i class="hyx">x</i> 個とすると、<br><b>${n||40}：${show?r:15} ＝ 400：<i class="hyx">x</i></b><br>オレンジの三角が、推定した数です。`,
  `${h}回の推定の平均は、<b>約${h?Math.round(mean(M.H)):0}個</b>です。推定した数は、毎回少しずつちがいます。取り出す数を変えると、ずれ方はどうなるかな？`,
  `本当の数は<b>${M.red}個</b>でした。標本調査で分かるのは、<b>およその数</b>です。ぴったり同じになるとはかぎりません。`],M.op?3:!show?0:h<3?1:2)};
$('hycgo').onclick=go;tap('hyc1',p=>{if(p.x<232&&p.y>50&&p.y<275)go()});
$('hycop').onclick=()=>{M.op=!M.op};const clr=()=>{M.C=[];M.H=[];M.t=1;M.op=false;shuf()};
$('hycnew').onclick=()=>{let r;do r=60+Math.floor(Math.random()*281);while(Math.abs(r-M.red)<25);M.red=r;clr()};
inp('hycn',v=>{if(v!==M.n){M.n=v;M.H=[];if(M.t>=1)M.C=[]}});
animate($('hyc1'),step);
parts.bagballs={get:()=>({n:M.n,red:M.red}),start:d=>{if(d){M.n=d.n;M.red=d.red}clr();M.p=0;M.key='';setv('hycn',M.n,1);step(0)}};
}

/* ---- 4. 池の魚 ---- */
{
// st：0 はじめ　1 つかまえている(1回目)　2 印をつけた　3 池で泳ぐ　4 つかまえている(2回目)　5 結果
const M={N:300,m:50,n:60,st:0,t:0,sw:0,hit:0,op:false,H:[],early:false,key:''},CX=310,CY=162,RX=290,RY=124,NX=128,NY=162,NR=86;let F=[],E=[];
// はじめの場所（e=.5 で池全体に均等）と、次に向かう場所（岸の近くを多めにして、真ん中に集まりすぎないようにする）
const rp=(e=.27)=>{const a=Math.random()*2*Math.PI,r=Math.pow(Math.random(),e)*.95;return[CX+Math.cos(a)*r*RX,CY+Math.sin(a)*r*(RY-4)]};
$('hyd1').innerHTML=`${card()}<ellipse cx="${CX}" cy="${CY}" rx="${RX+9}" ry="${RY+9}" fill="#b9d59a"/><ellipse cx="${CX}" cy="${CY}" rx="${RX+2}" ry="${RY+2}" fill="#c4e4f4" stroke="#7fb4d3" stroke-width="3"/><g id="hydnet"></g>${box(12,302,596,140,'#e3eff6','none',14)}<g id="hydfs"></g><g id="hydtx" style="pointer-events:none"></g>`;
const make=()=>{F=Array.from({length:M.N},()=>{const[x,y]=rp(.5);return{x,y,a:Math.random()*6.283,to:rp(),mk:false,s:-1}});
 $('hydfs').innerHTML=F.map(()=>`<g><path d="M9 0C5 -5.5 -3 -5 -7 0L-12.5 -5V5L-7 0C-3 5 5 5.5 9 0Z" fill="#4f7186"/><circle cx="5" cy="-1.2" r="1.1" fill="#fff"/><circle class="k" cx="-1" r="4.4" fill="${OR}" stroke="#fff" stroke-width="1.5" display="none"/></g>`).join('');E=[...$('hydfs').children]};
const slot=j=>[44+(j%20)*28,346+Math.floor(j/20)*25];
const place=()=>F.forEach((f,i)=>{const z=f.s>=0?mix(1,1.15,f.e??1):1;E[i].setAttribute('transform',`translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(f.a*57.2958)}) scale(${f1(z)})`)});
const paint=()=>F.forEach((f,i)=>E[i].lastChild.setAttribute('display',f.mk?'inline':'none'));
// あみに近い魚から k 匹。印のある魚を先に並べる
const grab=k=>{const L=F.map((f,i)=>[Math.hypot(f.x-NX,(f.y-NY)*1.05),i]).sort((a,b)=>a[0]-b[0]).slice(0,k).map(v=>F[v[1]]);L.sort((a,b)=>b.mk-a.mk);L.forEach((f,j)=>{f.s=j;f.x0=f.x;f.y0=f.y;f.a0=f.a});M.hit=L.filter(f=>f.mk).length;M.r=Math.max(...L.map(f=>Math.hypot(f.x-NX,f.y-NY)))+8;M.t=0};
// もどした魚は、しばらく近くを泳いでから広がる
const near=()=>{const a=Math.random()*6.283,r=Math.sqrt(Math.random())*NR;return[NX+20+Math.cos(a)*r,NY+Math.sin(a)*r]};
const back=()=>{F.forEach(f=>{if(f.s<0)return;f.s=-1;const a=Math.random()*6.283,r=Math.sqrt(Math.random())*(NR-12);f.x=NX+Math.cos(a)*r;f.y=NY+Math.sin(a)*r;f.nr=1+Math.floor(Math.random()*3);f.to=near();if(calm)[f.x,f.y]=rp(.5)});M.st=3;M.sw=calm?99:0};
const est=()=>M.m*M.n/M.hit,OKT=8;
const main=()=>{if(M.st===0){M.st=1;grab(M.m)}else if(M.st===2)back();else if(M.st===3){M.early=M.sw<OKT;M.st=4;grab(M.n)}else if(M.st===5)back()};
const step=dt=>{let mv=false;
 if(M.st===1||M.st===4){mv=true;M.t=calm?1:Math.min(1,M.t+dt/1.3);const L=F.filter(f=>f.s>=0),n=L.length;for(const f of L){const e=sm(clamp((M.t*1.3-.35-f.s/n*.45)/.5,0,1)),[X,Y]=slot(f.s);f.e=e;f.x=mix(f.x0,X,e);f.y=mix(f.y0,Y,e);f.a=f.a0*(1-e)}
  if(M.t>=1){if(M.st===1){L.forEach(f=>f.mk=true);M.st=2}else{M.st=5;if(M.hit&&!M.early)M.H.push(est())}paint()}}
 if(M.st===3&&!calm){mv=true;M.sw+=dt;for(const f of F){const dx=f.to[0]-f.x,dy=f.to[1]-f.y,d=Math.hypot(dx,dy);if(d<14){f.to=f.nr>0&&--f.nr?near():rp();continue}let q=Math.atan2(dy,dx)-f.a;q=Math.atan2(Math.sin(q),Math.cos(q));f.a+=clamp(q,-7*dt,7*dt);const v=(f.v??=80+Math.random()*100)*dt;f.x+=Math.cos(f.a)*v;f.y+=Math.sin(f.a)*v;const ex=(f.x-CX)/RX,ey=(f.y-CY)/RY,R=Math.hypot(ex,ey);if(R>.97){f.x=CX+ex/R*.97*RX;f.y=CY+ey/R*.97*RY;f.to=rp()}}}
 const wt=M.sw<2.5?0:M.sw<OKT?1:2,k=[M.st,M.op,M.m,M.n,M.N,M.H.length,M.hit,M.st===3?wt:'',mv&&M.st!==3?M.t.toFixed(3):'',M.t%1===0].join('|');if(mv||M.key==='')place();if(k===M.key)return;M.key=k;
 const nt=M.st===1||M.st===4,z=nt?1:0,nr=nt?M.r:NR;let g=`<circle cx="${NX}" cy="${NY}" r="${f1(nr)}" fill="${nt?'#ffffff':'none'}" fill-opacity=".45" stroke="${nt?'#8a6a3c':'#6f9fb9'}" stroke-width="${nt?6:2.5}" ${nt?'':ds}/>`;if(z)for(let i=-Math.floor(nr/22);i<=nr/22;i++){const h=Math.sqrt(nr*nr-(i*22)**2);g+=ln(NX+i*22,NY-h,NX+i*22,NY+h,'#8fa4ae',1.2)+ln(NX-h,NY+i*22,NX+h,NY+i*22,'#8fa4ae',1.2)}$('hydnet').innerHTML=g;
 const r=M.st===5;let o=tx(26,328,M.st===0||M.st===3?'つかまえた魚は、ここに並びます':M.st<=2?`1回目　${M.m}匹${M.st===2?'に印をつけた':''}`:`2回目　${M.n}匹${r?`のうち、印のある魚は${M.hit}匹`:''}`,r||M.st===2?OD:SB,17,'start');
 if(M.st===0)o+=tx(16,30,'点線の所に、あみを入れる',SB,16,'start');
 if(M.op)o+=box(CX-70,CY-28,300,54,'#fff',RC,14,3)+tn(CX+80,CY,`池の魚は、全部で${M.N}匹`,RC,24);$('hydtx').innerHTML=o;
 $('hydmo').textContent=M.m+'匹';$('hydno').textContent=M.n+'匹';$('hydm').disabled=M.st!==0;$('hydn').disabled=nt;
 $('hydgo').disabled=nt;put('hydgo',[`あみで${M.m}匹つかまえる`,'つかまえています','印をつけた魚を、池にもどす',`もう一度、${M.n}匹つかまえる`,'つかまえています','池にもどして、もう一度つかまえる'][M.st]);
 press($('hydop'),M.op);$('hydop').disabled=!r&&!M.op;put('hydop',M.op?'答えをかくす':'答えを見る');$('hydnew').disabled=nt;
 put('hydk',r?M.hit?`<small>池全体の魚を <i class="hyx">x</i> 匹とすると</small><span><i class="hyx">x</i>：${M.m} ＝ ${M.n}：${M.hit}</span><br><span><i class="hyx">x</i> ＝ <b>${est()%1?'約':''}${Math.round(est())}匹</b></span>`:'<small>印のある魚が0匹</small><span>これでは求められません</span><br><span>もう一度つかまえよう</span>':`<small>池全体：印をつけた魚 ＝ 2回目の魚：その中の印</small><span><i class="hyx">x</i>：${M.st>=2||M.H.length?M.m:'？'} ＝ ？：？</span><br><span><i class="hyx">x</i> ＝ <b>？匹</b></span>`);
 const h=M.H.length;stk('hydsay',['まず、あみで何匹かつかまえて、印をつけます。オレンジの丸が印です。',
  `${M.m}匹に印をつけました。池にもどすと、印のある魚は、全体の中に散らばっていきます。`,
  'まだ、印のある魚が左に固まっています。いま、つかまえたらどうなるかな？　よく混ざるまで待ってからと、くらべてみよう。',
  'だんだん散らばってきましたが、まだ混ざっているとちゅうです。もう少し待ってみよう。',
  '印のある魚が、池全体に散らばりました。もう一度、つかまえてみよう。',
  '混ざる前につかまえると、標本が<b>かたよって</b>、印のある魚が多すぎたり、少なすぎたりします。よく混ざるまで待って、もう一度。',
  '<b>印のある魚の割合</b>は、つかまえた魚の中でも、池全体でも、だいたい同じと考えます。白玉だけの袋に黒玉を混ぜて、白玉の数を推定する問題も、同じ考え方です。',
  `よく混ぜて${h}回推定した平均は、<b>約${h?Math.round(mean(M.H)):0}匹</b>です。1回だけだと、ずれが大きいこともあります。`],
  M.st<=1?0:M.st===2?1:M.st===3?2+wt:M.st===4?M.early?3:4:M.early?5:h<3?6:7)};
$('hydgo').onclick=main;$('hydop').onclick=()=>{M.op=!M.op};const clr=()=>{M.st=0;M.t=0;M.H=[];M.op=false;M.early=false;M.hit=0;M.key='';make();paint()};
$('hydnew').onclick=()=>{let n;do n=200+Math.floor(Math.random()*21)*10;while(n===M.N);M.N=n;clr()};
inp('hydm',v=>{M.m=v});inp('hydn',v=>{if(v===M.n)return;M.n=v;M.H=[];if(M.st===5)back()});tap('hyd1',p=>{if(M.st<4&&M.st!==1&&Math.hypot(p.x-NX,p.y-NY)<NR)main()});
animate($('hyd1'),step);
parts.fishpond={get:()=>({m:M.m,n:M.n,N:M.N}),start:d=>{if(d){M.m=d.m;M.n=d.n;M.N=d.N}clr();setv('hydm',M.m,1);setv('hydn',M.n,1);step(0)}};
}

/* ---- 5. 辞典の見出し語 ---- */
{
const PG=900,MAX=60,W=Array.from({length:PG+1},(_,p)=>{const r=seed(p*7919+5);return clamp(Math.round(26+5.4*(r()+r()+r()+r()-2)*1.73),13,41)});W[0]=0;const ALL=sum(W);
// 乱数さいを振る → ページを開く → 数える。d は今の3つの数字、ph は 0 止まっている・1 振っている・2 開いて数えている
const M={L:[],d:[0,0,0],pg:0,ph:0,t:0,left:0,fast:false,miss:'',op:false,key:''},X=v=>40+(v-10)*16.8,Y=412,g=glide();
const roll=()=>{M.nx=Math.floor(Math.random()*1000);M.ph=1;M.t=0;M.miss=''};
const page=(p,x,on,cnt)=>{let o=box(x,48,150,222,on?'#fffdf6':'#f1eee6','#b5a88c',3,1.5);if(p<1||p>PG)return o;const n=W[p],r=seed(p*31+7);o+=`<text x="${x+(p%2?140:10)}" y="66" text-anchor="${p%2?'end':'start'}" style="fill:${on?OD:GY};font-size:15px;font-weight:900">${p}</text>`;
 let i=0;for(let c=0;c<2;c++){const k=c?n>>1:n-(n>>1),x0=x+10+c*68,U=190/k;if(c)o+=ln(x0-5,76,x0-5,262,'#d8cfba',1);for(let j=0;j<k;j++,i++){const y=76+j*U,w=16+r()*18,L=Math.max(1,Math.round((U-2)/5.2)),lit=on&&i<cnt;o+=`<rect x="${x0-(lit?2:0)}" y="${f1(y-(lit?1:0))}" width="${f1(w+(lit?4:0))}" height="${lit?6.4:4.4}" rx="1.5" fill="${lit?OR:on?'#2f4a59':'#a9b2b5'}"/>`;for(let q=0;q<L;q++){const a=q?3:w+4,b=q===L-1&&q?20+r()*34:58;if(b>a+3)o+=`<rect x="${f1(x0+a)}" y="${f1(y+1+q*5.2)}" width="${f1(b-a)}" height="2" fill="${on?'#c3cbce':'#d5d6d2'}"/>`}}}return o};
const step=dt=>{
 if(M.ph){const D1=M.fast?.1:.7,D2=M.fast?.14:1.1;M.t+=calm?9:dt;
  if(M.ph===1){if(M.t>=D1){M.d=[...String(M.nx).padStart(3,'0')].map(Number);const p=M.nx;if(p<1||p>PG||M.L.includes(p)){M.miss=p<1||p>PG?`${String(p).padStart(3,'0')}ページはないので、もう一度`:`${p}ページは調べたので、もう一度`;if(M.t>=D1+(M.fast?.15:1.1)){roll();M.t=0}}else{M.miss='';M.pg=p;M.ph=2;M.t=0}}else M.d=[0,1,2].map(i=>(M.nx*7+Math.floor(M.t*24)*(3+i*2)+i)%10)}
  else if(M.t>=D2){M.L.push(M.pg);M.ph=0;M.t=0;if(--M.left>0)roll()}}
 const n=M.L.length,busy=M.ph>0,cnt=M.pg?M.ph===2?Math.floor(clamp(M.t/((M.fast?.14:1.1)*.8),0,1)*W[M.pg]):W[M.pg]:0,av=n?mean(M.L.map(p=>W[p])):null;if(av===null)delete g.V.av;
 const k=[g.step(av===null?{}:{av},dt),n,M.ph,M.ph===1?M.t.toFixed(3):'',M.d,cnt,M.miss,M.op,M.left].join('|');if(k===M.key)return;M.key=k;
 const p=M.pg,l=p%2?p-1:p;let o=card();
 // 開いた辞典（左が偶数、右が奇数のページ）
 o+=box(16,40,316,240,'#2f5d86','#1d3f5e',8,2)+page(p?l:0,24,p&&!(p%2),cnt)+page(p?l+1:0,174,p&&p%2,cnt)+ln(174,48,174,270,'#9c8f72',2);
 if(p&&M.ph!==1)o+=box(p%2?175:25,49,148,220,'none',OR,3,3.5);
 if(!p)o+=tx(174,150,'英和辞典',INK,24)+tx(174,184,'全部で900ページ',SB,17);
 // 乱数さい（0〜9 の目）
 o+=tx(474,34,'乱数さい',SB,16);M.d.forEach((v,i)=>{const x=394+i*80,j=M.ph===1&&!M.miss?Math.sin(M.t*30+i*2)*9:0;o+=`<g transform="rotate(${f1(j)} ${x} 84)"><path d="M${x} 48L${x+32} 66V102L${x} 120L${x-32} 102V66Z" fill="${['#ffd9dc','#d6e8fb','#fff1b5'][i]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${x} 58L${x+24} 98H${x-24}Z" fill="#fff" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>${p||M.ph?tn(x,85,v,INK,25):tn(x,85,'？',GY,22)}</g>`});
 o+=tx(474,150,M.miss||(M.ph===1?'さいを振っています':p?`${p}ページを開く`:''),M.miss?RC:INK,M.miss?16:19);
 if(p&&M.ph!==1)o+=box(372,168,204,100,'#fff','#e8b58e',14,2.5)+tx(474,196,'このページの見出し語',SB,16)+tx(474,244,cnt+'語',OD,38);
 // ページごとの語数
 const C={},Q={};M.L.forEach(q=>C[W[q]]=(C[W[q]]||0)+1);const sp=Math.min(14,74/Math.max(1,...Object.values(C)));
 o+=ln(28,Y,596,Y,INK,3);for(let v=10;v<=40;v+=5)o+=ln(X(v),Y,X(v),Y+6,INK,2.5)+tx(X(v),Y+25,v,INK,16);o+=tx(610,Y+25,'（語）',SB,15,'end');
 M.L.forEach((q,i)=>{const v=W[q];Q[v]=(Q[v]||0)+1;o+=`<circle cx="${f1(X(v))}" cy="${f1(Y-9-(Q[v]-1)*sp)}" r="6.5" fill="${i===n-1&&!busy?OR:BC}" stroke="#fff" stroke-width="1.5"/>`});
 if(av!==null)o+=ln(X(g.V.av),318,X(g.V.av),Y,OR,3.5,ds)+tx(X(g.V.av),312,`1ページの平均 ${f1(av)}語`,OD,18);else o+=tx(310,362,'調べたページの語数が、点で並びます',SB,17);
 $('hye1').innerHTML=o;$('hyeg0').disabled=busy||n+1>MAX;$('hyeg1').disabled=busy||n+10>MAX;$('hyere').disabled=busy||!n;$('hyeop').disabled=busy||!n;press($('hyeop'),M.op);put('hyeop',M.op?'答えをかくす':'答えを見る');
 const E=av===null?0:Math.round(+av.toFixed(1)*PG/100)*100;
 put('hyek',(n?`<small>調べた${n}ページの平均 × 全部のページ数</small><span>${f1(av)} × 900</span> <span>→ <b>約${E}語</b></span>`:'<small>1ページの平均 × 全部のページ数</small><span>？ × 900</span> <span>→ <b>？語</b></span>')+(M.op?`<br><span class="r">本当は${ALL}語</span>`:''));
 stk('hyesay',['900ページ全部を数えるのは大変です。好きなページばかり選ぶと、かたよるので、<b>乱数</b>を使って無作為に選びます。',
  `${n}ページだけでは、たまたま語数の多いページや少ないページに、平均が引っぱられます。もっとページをふやそう。`,
  'ページをふやすと、平均が動きにくくなります。標本が大きいほど、推定は本当の値に近づきやすくなります。',
  '推定した数は、本当の数に近い値になりましたか？　全部数えなくても、一部のページから<b>およその数</b>が分かります。'],!n?0:M.op?3:n<10?1:2)};
const start=(k,f)=>{M.left=k;M.fast=f;roll()};$('hyeg0').onclick=()=>start(1,false);$('hyeg1').onclick=()=>start(10,true);
const clr=()=>{M.L=[];M.pg=0;M.ph=0;M.left=0;M.d=[0,0,0];M.miss='';M.op=false;g.clear();M.key=''};$('hyere').onclick=clr;$('hyeop').onclick=()=>{M.op=!M.op};
animate($('hye1'),step);
parts.dictwords={get:()=>({op:M.op,n:M.L.length}),start:()=>{clr();step(0)}};
}
}
