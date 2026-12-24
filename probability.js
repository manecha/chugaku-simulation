// 数学：確率（中2）
{
// 当たり・大きいさいころは赤、小さいさいころは青、数えている場合はオレンジでそろえる
const RC='#cf2438',BC='#1f6fd0',GR='#1f8a4c',OR='#e0782a',GY='#8a9aa3',SB='#55697a',PU='#7433c9',OL='#ffd3b0',LN='#c3d2db',f1=v=>(+v).toFixed(1);
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
// 色のついた丸や四角の中の文字（ふちどりなし、上下の真ん中にそろえる）
const tn=(x,y,s,c=INK,z=18)=>`<text x="${f1(x)}" y="${f1(y+z*.36)}" text-anchor="middle" style="fill:${c};font-size:${f1(z)}px;font-weight:900">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,box=(x,y,w,h,f,s='none',r=10,q=3)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${q}"/>`;
const op=(o,s)=>o<=.01?'':o>=.99?s:`<g opacity="${o.toFixed(2)}">${s}</g>`,R6=[1,2,3,4,5,6],rnd=n=>Math.floor(Math.random()*n),mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
// 分数。frH は説明文の中、frS は図の中
const gcd=(a,b)=>b?gcd(b,a%b):a,frH=(a,b)=>`<span class="kkf" role="img" aria-label="${b}分の${a}"><i>${a}</i><i>${b}</i></span>`;
const pH=(a,b)=>{const g=gcd(a,b);return a===0||a===b?`${frH(a,b)} ＝ <b>${a?1:0}</b>`:g>1?`${frH(a,b)} ＝ <b>${frH(a/g,b/g)}</b>`:`<b>${frH(a,b)}</b>`};
const sH=(a,b)=>{const g=gcd(a,b);return a===0?'0':a===b?'1':frH(a/g,b/g)};
const frS=(x,y,a,b,c=INK,z=22)=>{const w=Math.max(String(a).length,String(b).length)*z*.33+5;return tx(x,y-z*.28,a,c,z)+ln(x-w,y,x+w,y,c,3)+tx(x,y+z*1,b,c,z)};
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="kks">${L.map((t,i)=>`<span${i===k?'':' class="kkh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// 図をタップしたとき（座標で調べる）
const tap=(id,fn)=>{const v=$(id);v.addEventListener('click',e=>fn(new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse())))};
// さいころ。1 の目だけ赤。tum は転がっている間に見せる目
const PIP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
const die=(x,y,s,f,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})"><rect x="-24" y="-24" width="48" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>${PIP[f].map(([a,b])=>`<circle cx="${a*12}" cy="${b*12}" r="${f===1?8:4.6}" fill="${f===1?RC:INK}"/>`).join('')}</g>`;
/* 立体のさいころとコイン。右が x、奥が y、上が z。ななめ上（約65°）から見た図にする。
   tray(種類, [{x,y,s}], 高さ)：x,y は床の上の位置、s は大きさ。go(目, 秒) で投げ、止まると必ずその目が上になる */
const CE=Math.cos(1.12),SE=Math.sin(1.12),pj=v=>[v[0],-v[1]*SE-v[2]*CE],see=v=>v[2]*SE-v[1]*CE;
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]],qa=(x,y,z,t)=>{const q=Math.sin(t/2);return[Math.cos(t/2),x*q,y*q,z*q]};
const qr=(q,v)=>{const p=qm(qm(q,[0,...v]),[q[0],-q[1],-q[2],-q[3]]);return[p[1],p[2],p[3]]},qs=(a,b,t)=>{let d=a.reduce((p,v,i)=>p+v*b[i],0);if(d<0){b=b.map(v=>-v);d=-d}const w=Math.acos(Math.min(1,d)),k=Math.sin(w);return k<1e-4?b:a.map((v,i)=>(v*Math.sin((1-t)*w)+b[i]*Math.sin(t*w))/k)};
const H9=Math.PI/2,UP={1:[1,0,0,0],6:qa(1,0,0,2*H9),2:qa(1,0,0,-H9),5:qa(1,0,0,H9),3:qa(0,1,0,-H9),4:qa(0,1,0,H9)},FC={1:[[0,0,1],[1,0,0],[0,1,0]],6:[[0,0,-1],[1,0,0],[0,1,0]],2:[[0,-1,0],[1,0,0],[0,0,1]],5:[[0,1,0],[1,0,0],[0,0,1]],3:[[1,0,0],[0,1,0],[0,0,1]],4:[[-1,0,0],[0,1,0],[0,0,1]]};
const f2=v=>v.toFixed(2),shade=(x,y,r,h)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r*(1+h/260))}" ry="${f1(r*SE*(1+h/260))}" fill="${INK}" opacity="${f2(.2*(1-Math.min(.75,h/170)))}"/>`;
const cube=(x,y,s,q,h)=>{const V=v=>qr(q,v),z=h+s*[[1,0,0],[0,1,0],[0,0,1]].reduce((a,v)=>a+Math.abs(V(v)[2]),0),cy=y-z*CE;let a='',b='';
 for(const f of R6){const[n,u,w]=FC[f].map(V);if(see(n)<.03)continue;const c=pj(n),U=pj(u),W=pj(w),g=clamp(.84+.13*n[2]-.05*n[0]-.03*n[1],.6,1),m=`<g transform="matrix(${[...U,...W].map(v=>f2(v*s)).join(' ')} ${f2(x+c[0]*s)} ${f2(cy+c[1]*s)})">`;
  a+=`${m}<rect x="-1" y="-1" width="2" height="2" fill="#cdd8df" stroke="${INK}" stroke-width="${f2(3.4/s)}" stroke-linejoin="round"/></g>`;b+=`${m}<rect x="-.97" y="-.97" width="1.94" height="1.94" rx=".3" fill="rgb(${[255,255,255].map((v,i)=>Math.round(v*Math.min(1,g+.03+i*.008))).join()})"/>${PIP[f].map(([i,j])=>`<circle cx="${i*.5}" cy="${j*.5}" r="${f===1?.34:.19}" fill="${f===1?RC:INK}"/>`).join('')}</g>`}
 return a+b};
// n は「表」の面の向き
const disc=(x,y,r,n,h,k)=>{const f=see(n)>=0,m=f?n:n.map(v=>-v),z=h+r*Math.sqrt(Math.max(0,1-n[2]*n[2])),l=Math.hypot(1-m[0]*m[0],m[0]*m[1],m[0]*m[2])||1,u=[(1-m[0]*m[0])/l,-m[0]*m[1]/l,-m[0]*m[2]/l];let w=[m[1]*u[2]-m[2]*u[1],m[2]*u[0]-m[0]*u[2],m[0]*u[1]-m[1]*u[0]];if(pj(w)[1]<0)w=w.map(v=>-v);
 const U=pj(u),W=pj(w),d=pj(m),cy=y-z*CE,g=e=>`<g transform="matrix(${[...U,...W].map(v=>v.toFixed(3)).join(' ')} ${f1(x-d[0]*e)} ${f1(cy-d[1]*e)})">`,E=k?'#7d4a28':'#6d7f8a',C=k?(f?'#e0a070':'#c98556'):(f?'#e9eef1':'#bcc7ce');let o='';
 for(const e of[7,5,3,1])o+=`${g(e)}<circle r="${r}" fill="${k?'#9a5f38':'#8c9aa4'}" stroke="${E}" stroke-width="2.5"/></g>`;return o+`${g(0)}<circle r="${r}" fill="${C}" stroke="${E}" stroke-width="2.5"/><circle r="${f1(r*.82)}" fill="none" stroke="${E}" stroke-width="1.5" opacity=".55"/>${tn(0,0,f?'表':'裏',INK,r*.98)}</g>`};
const tray=(kind,S,H)=>{const rs=()=>(Math.random()-.5)*2,P=S.map(q=>({...q,k:0}));let u=-1,D=1,hh=H;const yaw=()=>rs()*.3+.3;
 const T={n:0,busy:()=>u>=0,
  set(v){u=-1;T.n++;P.forEach((p,i)=>{p.f=v[i];p.X=p.x0=p.x;p.Y=p.y0=p.y;p.w=.35;p.q1=p.q0=qm(qa(0,0,1,p.w),UP[v[i]]||UP[1]);p.a0=p.a1=v[i]?0:2*H9})},
  // 今ある場所から投げ上げ、少しちがう場所に落とす
  go(v,sec){P.forEach((p,i)=>{p.x0=p.X;p.y0=p.Y;p.X=p.x+rs()*11;p.Y=p.y+rs()*6;p.q0=p.q1;p.w=yaw();p.k=kind?3:sec>.6?2:1;const t=rs()*Math.PI;p.ax=[Math.cos(t),Math.sin(t)];p.a0=p.a1%(4*H9);p.a1=p.a0+4*H9*(sec>.6?3:1)+(p.f===v[i]?0:2*H9);p.f=v[i];p.h=.85+Math.random()*.3;if(!kind)p.q1=qm(qa(0,0,1,p.w),UP[v[i]])});if(calm){T.set(v);return}D=sec;hh=H*Math.min(1,sec*1.05);u=0;T.n++},
  step(dt){if(u<0)return;u+=dt/D;if(u>=1)u=-1;T.n++},
  draw(){const t=u<0?1:u,b=kind?[[0,.62,1],[.62,.76,.06]]:[[0,.5,1],[.5,.76,.24],[.76,.9,.06]];let h=0;for(const[a,c,z]of b)if(t>=a&&t<c){const k=(t-a)/(c-a);h=4*k*(1-k)*z*hh}
   const p=1.4*t-.4*t*t,O=P.map((q,i)=>({q,i,x:mix(q.x0,q.X,p),y:mix(q.y0,q.Y,p),h:h*(q.h||1)})).sort((a,c)=>a.y-c.y);let o='';for(const e of O)o+=shade(e.x+2,e.y+2,e.q.s*(kind?1:1.25),e.h);
   for(const{q,i,x,y,h}of O){if(kind){const k=Math.min(1,t/.62),a=mix(q.a0,q.a1,k),w=t<.62?0:(t-.62)/.38,e=t<1?.3*(1-w)*(1-w)*(t<.62?0:1):0;let n=[0,-Math.sin(a),Math.cos(a)];if(e){const g=q.f?1:-1;n=[Math.sin(e)*Math.cos(w*15)*g,Math.sin(e)*Math.sin(w*15)*g,Math.cos(e)*g]}o+=disc(x,y-5,q.s,n,h,q.c??i)}
    else{const Q=t>=1?q.q1:qm(qa(q.ax[0],q.ax[1],0,-q.k*4*H9*(1-p)),qs(q.q0,q.q1,Math.min(1,p/.72)));o+=cube(x,y,q.s,Q,h)}}return o}};
 T.set(S.map(()=>1));return T};
// 1回投げる・まとめて投げるの進行。まとめて投げている間は、短く何度も投げる。one は1回投げ終わったとき
const drive=(M,T,dt,add,rv,one)=>{burst(M,dt,add);if(M.left>0){M.land=1;if(!T.busy())T.go(rv(),.38)}else if(M.land&&!T.busy()){M.land=0;T.go(M.R||[M.a,M.b],.75)}T.step(dt);if(M.pend&&!T.busy()){M.pend=0;one()}return M.left>0||!!M.land||T.busy()};
// 指で押せるところ
const hot=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="transparent" style="cursor:pointer"/>`,inb=(p,x,y,w,h)=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h;
const twoLayer=id=>{$(id).innerHTML='<g></g><g style="pointer-events:none"></g>'},HT='#b04f00',d6=()=>1+rnd(6);
// 縦が大きいさいころ、横が小さいさいころの 6×6 の表。f(a,b) は [地の色, 文字, 文字の色]
const grid=(x,y,c,f,hs=.62)=>{let o='';for(const a of R6){o+=die(x-c*.55,y+(a-.5)*c,hs,a)+die(x+(a-.5)*c,y-c*.55,hs*.86,a);for(const b of R6){const[q,s,k,z]=f(a,b);o+=`<rect x="${f1(x+(b-1)*c)}" y="${f1(y+(a-1)*c)}" width="${c}" height="${c}" fill="${q}" stroke="${LN}" stroke-width="1.5"/>`+(s===''?'':tn(x+(b-.5)*c,y+(a-.5)*c,s,k,z||c*.42))}}return o+`<rect x="${x}" y="${y}" width="${c*6}" height="${c*6}" fill="none" stroke="${INK}" stroke-width="3"/>`};
const ring=(x,y,c,a,b)=>`<rect x="${f1(x+(b-1)*c+1)}" y="${f1(y+(a-1)*c+1)}" width="${c-2}" height="${c-2}" rx="6" fill="none" stroke="${RC}" stroke-width="5"/>`;
// 樹形図の行の高さ：n 本の枝が、それぞれ m 本に分かれる
const rows=(n,m,a,b,mx)=>{const q=n*m+(n-1)*.7,h=Math.min(mx,(b-a)/q),t=(a+b-h*q)/2;return{h,y:(i,j)=>t+h*(i*(m+.7)+j+.5),r:i=>t+h*(i*(m+.7)+m/2)}};
// まとめて何回も試す。add を1回分ずつ呼ぶ
const NS=[10,100,1000],RT=[14,110,700],MAX=9000,burst=(M,dt,add)=>{if(M.left<=0)return;M.acc+=calm?M.left:M.rate*dt;const a=Math.min(M.left,Math.floor(M.acc));M.acc-=a;M.left-=a;for(let i=0;i<a;i++)add()};
const many=(M,p,n)=>NS.forEach((v,i)=>{$(p+(i+1)).onclick=()=>{M.left=v;M.rate=RT[i];M.acc=0;n?.()}}),lock=(p,busy,n)=>[1,...NS].forEach((v,i)=>$(p+i).disabled=busy||n+v>MAX);
const pc=v=>v.toFixed(2);

/* ---- 1. 樹形図 ---- */
{
const M={n:4,z:false,f:0,o:[],run:-1,tm:0,key:''},g=glide(),dg=()=>Array.from({length:M.n},(_,i)=>M.z?i:i+1),NF=['','偶数','3の倍数'],hit=v=>M.f===1?v%2===0:M.f===2?v%3===0:false;
const step=dt=>{if(M.run>=0){M.tm+=dt;if(M.tm>.32||calm){M.tm=0;M.o[M.run++]=1;if(M.run>=M.n)M.run=-1}}
 const D=dg(),n=M.n,L=rows(n,n-1,96,436,30),T={h:L.h};D.forEach((_,i)=>{T['r'+i]=L.r(i);T['o'+i]=M.o[i]?1:0;for(let j=0;j<n-1;j++)T[`y${i}_${j}`]=L.y(i,j)});
 const k=[g.step(T,dt),n,M.z,M.f].join();if(k===M.key)return;M.key=k;const V=g.V,z=Math.min(20,V.h*.98),all=D.every((_,i)=>M.o[i]);
 let o=card()+box(14,12,592,52,'#e3eff6')+tx(28,45,'カード',SB,17,'start');D.forEach((d,i)=>o+=box(104+i*50,17,38,42,'#fff',INK,7)+tn(123+i*50,38,d,INK,25));
 o+=tx(120,88,'十の位',SB,16)+tx(290,88,'一の位',SB,16)+tx(420,88,'できる整数',SB,16);let cnt=0,ok=0,fi=0;
 D.forEach((d,i)=>{const no=d===0,y=V['r'+i],p=V['o'+i],S=D.filter(q=>q!==d);
  S.forEach((e,j)=>{const yy=V[`y${i}_${j}`],q=clamp(p*1.6-.1*j,0,1),v=d*10+e,h=hit(v)&&!no;if(M.o[i]&&!no){cnt++;if(hit(v))fi++}if(q<=.01)return;
   o+=ln(142,y,mix(142,272,q),mix(y,yy,q),no?GY:h?OR:'#6b93ab',h?4:3,no?'stroke-dasharray="4 7"':'');
   const b=clamp(q*3-2,0,1);o+=op(b,tn(290,yy,e,no?GY:INK,z)+ln(312,yy,372,yy,no?LN:'#a9bcc7',2)+(h?box(392,yy-V.h*.46,56,V.h*.92,OL,OR,6,2):'')+tn(420,yy,no?`0${e}`:v,no?GY:h?'#a84500':INK,z)+(no?ln(402,yy,438,yy,RC,3):''))});
  o+=`<rect x="98" y="${f1(y-22)}" width="44" height="44" rx="8" fill="${no?'#e9eef1':'#fff'}" stroke="${M.o[i]?INK:OR}" stroke-width="${M.o[i]?3:4}"/>`+tn(120,y,d,no?GY:INK,25);
  if(!M.o[i])o+=op(1-p,tx(158,y+6,'← タップ','#b04f00',17,'start'));else o+=op(clamp(p*3-2,0,1),no?tx(474,y+6,'2けたにならない',RC,16,'start'):tx(474,y+6,`${n-1}通り`,SB,18,'start'))});
 $('kka1').innerHTML=o;setv('kkan',n);$('kkano').textContent=n+'枚';press($('kkaz'),M.z);for(let i=0;i<3;i++)press($('kkaf'+i),i===M.f);$('kkago').textContent=all?'枝を全部もどす':'枝を全部のばす';$('kkago').disabled=M.run>=0;
 const m=M.z?n-1:n,N=m*(n-1);put('kkak',all?(M.f?`<span>${N}通りのうち、</span><span>${NF[M.f]}は <b>${fi}通り</b></span>`:`<span>2けたの整数は</span> <span>${m}×${n-1}＝<b>${N}通り</b></span>`):`<span>いま見つけたのは</span> <span><b>${cnt}通り</b></span>`);
 stk('kkasay',['小さい数から順に枝をのばすと、<b>もれや重なり</b>がなくなります。十の位に使ったカードは、一の位には使えません。',`十の位は${m}通り。そのそれぞれに、一の位が${n-1}通りずつあります。枝の先の数が、<b>場合の数</b>です。`,`十の位に0を置くと「01」などになり、2けたの整数になりません。だから、十の位は<b>${n-1}通り</b>。残った${n-1}枚から一の位を選ぶので、0も入れて${n-1}通りです。`],!all?0:M.z?2:1)};
const clr=()=>{M.o=[];M.run=-1};
tap('kka1',p=>{if(p.x>240||M.run>=0)return;let b=-1,d=99;for(let i=0;i<M.n;i++){const e=Math.abs(g.V['r'+i]-p.y);if(e<d){d=e;b=i}}if(d<45)M.o[b]=M.o[b]?0:1});$('kka1').style.cursor='pointer';
$('kkago').onclick=()=>{if(dg().every((_,i)=>M.o[i]))clr();else{M.run=0;M.tm=1}};inp('kkan',v=>{const a=dg().every((_,i)=>M.o[i]);M.n=v;M.run=-1;M.o=a?Array(v).fill(1):[]});$('kkaz').onclick=()=>M.z=!M.z;for(let i=0;i<3;i++)$('kkaf'+i).onclick=()=>M.f=i;
animate($('kka1'),step);
parts.treediag={get:()=>({n:M.n,z:M.z,f:M.f,o:[...M.o]}),start:d=>{if(d){M.n=d.n;M.z=d.z;M.f=d.f;M.o=[...d.o]}M.run=-1;g.clear();M.key='';setv('kkan',M.n,1);step(0)}};
}

/* ---- 2. 並べる・選ぶ ---- */
{
const NM='ABCDE',CL=[RC,BC,GR,OR,PU],M={n:4,m:0,s:[0,1],q:0,key:''},g=glide(),who=(x,y,i,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${CL[i]}"/>`+tn(x,y,NM[i],'#fff',r*1.35);
const kid=(i,j)=>j<i?j:j-1; // 相手 j が、i の枝の何番目か
const step=dt=>{M.q=calm?M.m:clamp(M.q+(M.m?dt:-dt)/1.3,0,1);const n=M.n,L=rows(n,n-1,72,438,31),T={h:L.h};for(let i=0;i<n;i++){T['r'+i]=L.r(i);for(let j=0;j<n-1;j++)T[`y${i}_${j}`]=L.y(i,j)}
 const k=[g.step(T,dt),n,M.m,M.s,M.q.toFixed(3),M.q%1===0].join();if(k===M.key)return;M.key=k;const V=g.V,q=sm(M.q),r=Math.min(12.5,V.h*.46),Y=(i,j)=>V[`y${i}_${kid(i,j)}`],[a,b]=M.s,W=2*r+24;
 let o=card(),top='';o+=tx(80,38,M.m?'1人目':'委員長',SB,17)+tx(240,38,M.m?'2人目':'副委員長',SB,17)+tx(400,38,'選んだ2人',SB,17);
 for(let i=0;i<n;i++){let rt='';for(let j=0;j<n;j++){if(i===j)continue;const y=Y(i,j),dup=i>j,on=i===a&&j===b||i===b&&j===a,fade=dup?1-q*.8:1;
   rt+=op(fade,ln(99,V['r'+i],240,y,on?OR:'#8fb0c2',on?4.5:2.5,dup&&M.m?'stroke-dasharray="3 7"':'')+who(240,y,j,r)+ln(240+r+6,y,400-W-8,y,LN,2));
   const x=400+(dup?Math.sin(Math.PI*q)*70:0),yy=dup?mix(y,Y(j,i),q):y,c=box(x-W,yy-V.h*.48,2*W,V.h*.96,on?OL:'#fff',on?OR:LN,V.h*.4,on?3:2)+who(x-r-3,yy,dup&&q>.5?j:i,r)+who(x+r+3,yy,dup&&q>.5?i:j,r);
   if(dup){if(q<.995)top+=c}else o+=c;
   if(on&&!M.m&&q<.05)top+=tx(400+W+14,y+6,'ちがう選び方','#b04f00',17,'start');if(on&&M.m&&!dup&&q>.95)top+=tx(400+W+14,y+6,`${NM[i]}・${NM[j]}で1通り`,'#b04f00',17,'start')}
  o+=rt+op(M.m&&i===n-1?1-q*.75:1,who(80,V['r'+i],i,19))}
 $('kkb1').innerHTML=o+top;setv('kkbn',n);$('kkbno').textContent=n+'人';press($('kkbm0'),!M.m);press($('kkbm1'),!!M.m);const N=n*(n-1),P=`${NM[Math.min(a,b)]}`,Q=`${NM[Math.max(a,b)]}`;
 put('kkbk',M.m?`<span>${N}÷2＝<b>${N/2}通り</b></span><small>同じ組が2回ずつ出てくるので、2でわる</small>`:`<span>${n}×${n-1}＝<b>${N}通り</b></span><small>委員長が${n}通り、副委員長は残りの${n-1}通り</small>`);
 stk('kkbsay',[`「委員長${P}・副委員長${Q}」と「委員長${Q}・副委員長${P}」は、役がちがうので<b>別の選び方</b>です。選んだ2人をタップすると、ほかの組も見られます。`,`委員を2人選ぶだけなら、${P}・${Q}と${Q}・${P}は<b>同じ選び方</b>です。樹形図をかくときは、すでに出てきた組をかかないようにします。`],M.m)};
tap('kkb1',p=>{let d=99,s;for(let i=0;i<M.n;i++)for(let j=0;j<M.n;j++)if(i!==j&&(!M.m||i<j)){const e=Math.abs(g.V[`y${i}_${kid(i,j)}`]-p.y);if(e<d){d=e;s=[i,j]}}if(p.x>220&&d<25)M.s=s});$('kkb1').style.cursor='pointer';
for(let i=0;i<2;i++)$('kkbm'+i).onclick=()=>M.m=i;inp('kkbn',v=>{M.n=v;if(Math.max(...M.s)>=v)M.s=[0,1]});animate($('kkb1'),step);
parts.choose2={get:()=>({n:M.n,m:M.m,s:[...M.s]}),start:d=>{if(d){M.n=d.n;M.m=d.m;M.s=[...d.s]}M.q=M.m;g.clear();M.key='';setv('kkbn',M.n,1);step(0)}};
}

// 玉と、口の開いた袋
const ball=(x,y,r,c,s='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c?RC:'#fff'}" stroke="${c?'#8f1424':'#7f8f99'}" stroke-width="2.5"/>`+(s===''?'':tn(x,y,s,c?'#fff':INK,r*1.25));
const sack=(x,y,w,h)=>[`<path d="M${x-w*.36} ${y}C${x-w*.56} ${y+h*.3} ${x-w*.62} ${y+h} ${x-w*.4} ${y+h}H${x+w*.4}C${x+w*.62} ${y+h} ${x+w*.56} ${y+h*.3} ${x+w*.36} ${y}Z" fill="#e8dcc4" stroke="#a68a5b" stroke-width="4" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y}" rx="${w*.36}" ry="9" fill="#cdbb95" stroke="#a68a5b" stroke-width="4"/>`,`<path d="M${x-w*.36} ${y}A${w*.36} 9 0 0 0 ${x+w*.36} ${y}" fill="none" stroke="#a68a5b" stroke-width="4"/>`];

/* ---- 3. 確率とは ---- */
{
const M={r:3,w:5,L:[],n:0,h:0,t:-1,p:0,key:''},g=glide(),X=v=>70+480*v,sx=i=>[92,136,180,224][i%4]+(Math.floor(i/4)%2?10:-6),sy=i=>250-Math.floor(i/4)*39,red=(i,r,t)=>Math.floor((i+1)*r/t)>Math.floor(i*r/t);
const slot=i=>[352+(i%5)*52,92+Math.floor(i/5)*50];
const step=dt=>{if(M.t>=0){M.t+=dt/.9;if(M.t>=1||calm){M.t=-1;const c=red(M.p,M.r,M.r+M.w);M.n++;if(c)M.h++;if(M.L.length>=10)M.L=[];M.L.push(c)}}
 const t=M.r+M.w,T={p:M.r/t};for(let i=0;i<16;i++)T['s'+i]=i<t?1:0;const k=[g.step(T,dt),M.r,M.w,M.n,M.t.toFixed(3),M.t%1===0].join();if(k===M.key)return;M.key=k;
 const V=g.V,[S0,S1]=sack(160,54,230,224);const sh=M.t>=0&&M.t<.4?Math.sin(M.t*60)*3*(1-M.t/.4):0;let o=card()+`<g transform="rotate(${f2(sh)} 160 278)">`+S0,fly='';
 for(let i=0;i<16;i++){const s=V['s'+i];if(s<.05)continue;const c=i<t&&red(i,M.r,t);if(M.t>=0&&i===M.p){const e=slot(M.L.length>=10?0:M.L.length),u=sm(M.t),x0=sx(i),y0=sy(i),a=[160,-30],q=1-u;fly=ball(q*q*x0+2*q*u*a[0]+u*u*e[0],q*q*y0+2*q*u*a[1]+u*u*e[1],19,c);continue}o+=ball(sx(i),sy(i),19*s,c)}
 o+=S1+tx(160,98,'タップで取り出す',HT,16)+'</g>'+hot(40,40,240,242)+box(318,18,288,156,'#e3eff6')+tx(332,44,'取り出した玉の記録',SB,16,'start');for(let i=0;i<10;i++)o+=`<circle cx="${slot(i)[0]}" cy="${slot(i)[1]}" r="17" fill="none" stroke="${LN}" stroke-width="2" stroke-dasharray="3 5"/>`;M.L.forEach((c,i)=>o+=ball(...slot(i),19,c));
 o+=tx(462,212,M.n?`${M.n}回のうち、赤玉は${M.h}回`:'まだ取り出していません',INK,19);
 o+=tx(462,252,'赤玉の数',RC,18)+ln(400,262,524,262,INK,3)+tx(462,286,'全部の玉の数',INK,18);
 // 0 から 1 までの数直線
 const y=378,x=X(V.p);o+=ln(X(0),y,X(1),y,'#d8e4ea',16)+(V.p>.004?ln(X(0),y,x,y,RC,16):'')+[0,.25,.5,.75,1].map(v=>ln(X(v),y-14,X(v),y+14,INK,v*2%1?2:3)).join('')+tx(X(0),y+36,'0',INK,21)+tx(X(.5),y+30,'半々',SB,16)+tx(X(1),y+36,'1',INK,21)+tx(24,y+60,'決して起こらない',SB,16,'start')+tx(596,y+60,'必ず起こる',SB,16,'end');
 o+=`<path d="M${f1(x)} ${y-10}l-13 -22h26Z" fill="${RC}" stroke="#fff" stroke-width="2.5"/>`;const G=gcd(M.r,t);o+=M.r===0||M.r===t?tx(x,y-38,M.r?1:0,RC,26):frS(x,y-60,M.r/G,t/G,RC,22);
 $('kkc1').innerHTML=o+fly;setv('kkcr',M.r);setv('kkcw',M.w);$('kkcro').textContent=M.r+'個';$('kkcwo').textContent=M.w+'個';$('kkcgo').disabled=M.t>=0;
 put('kkck',`<span>赤玉が出る確率</span> <span>＝ ${pH(M.r,t)}</span>`);
 stk('kkcsay',[`どの玉も同じように取り出されやすいとき、確率は<b>（赤玉の数）÷（全部の玉の数）</b>で求められます。確率が1に近いほど、起こりやすいといえます。`,'赤玉が1個もないので、赤玉は<b>決して出ません</b>。このとき、確率は<b>0</b>です。','全部が赤玉なので、<b>必ず赤玉</b>が出ます。このとき、確率は<b>1</b>です。確率が1より大きくなることはありません。','赤玉と白玉が同じ数なので、確率は1/2です。数を変えても、<b>同じ割合なら確率は同じ</b>です。確率1/2でも、2回に1回必ず出るわけではありません。'],M.r===0?1:M.w===0?2:M.r===M.w?3:0)};
const clr=()=>{M.L=[];M.n=0;M.h=0;M.t=-1};
inp('kkcr',v=>{if(v===M.r)return;M.r=v;if(!v&&!M.w){M.w=1;setv('kkcw',1,1)}clr()});inp('kkcw',v=>{if(v===M.w)return;M.w=v;if(!v&&!M.r){M.r=1;setv('kkcr',1,1)}clr()});const draw1=()=>{if(M.t>=0)return;M.p=rnd(M.r+M.w);M.t=0};$('kkcgo').onclick=draw1;tap('kkc1',p=>{if(inb(p,40,40,240,242))draw1()});animate($('kkc1'),step);
parts.probdef={get:()=>({r:M.r,w:M.w}),start:d=>{if(d){M.r=d.r;M.w=d.w}clr();g.clear();M.key='';setv('kkcr',M.r,1);setv('kkcw',M.w,1);step(0)}};
}

// コイン。k が 0 なら100円（銀）、1 なら10円（銅）
const coin=(x,y,r,f,k,sq=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(1 ${sq.toFixed(2)})"><circle r="${f1(r)}" fill="${k?(f?'#e0a070':'#b9774a'):(f?'#e4eaee':'#a9b6be')}" stroke="${k?'#7d4a28':'#6d7f8a'}" stroke-width="${f1(Math.max(2,r*.1))}"/>${tn(0,0,f?'表':'裏',k&&!f?'#fff':INK,r*.95)}</g>`;

/* ---- 4. コイン2枚 ---- */
{
// N[0..3]：100円・10円が 表表、表裏、裏表、裏裏 の回数
const M={N:[0,0,0,0],gs:-1,s:false,a:1,b:1,left:0,rate:0,acc:0,pend:0,land:0,key:'',tn:-1},g=glide(),TR=tray(1,[{x:86,y:94,s:35},{x:188,y:94,s:36}],150),Y=364,H=150,GN=['2枚とも表','1枚ずつ','どれも同じ'];
const cnt=()=>M.N[(1-M.a)*2+1-M.b]++,add=()=>{M.a=rnd(2);M.b=rnd(2);cnt()};twoLayer('kkd1');
const step=dt=>{const fl=drive(M,TR,dt,add,()=>[rnd(2),rnd(2)],cnt);if(TR.n!==M.tn){M.tn=TR.n;$('kkd1').children[1].innerHTML=TR.draw()}
 const n=M.N.reduce((p,q)=>p+q),S=M.N.map(v=>n?v/n:0),T={s:M.s?1:0,mx:Math.max(.55,S[0],S[1]+S[2],S[3])};S.forEach((v,i)=>T['h'+i]=v);
 const k=[g.step(T,dt),n,M.s,M.gs,fl].join();if(k===M.key)return;M.key=k;const V=g.V,s=V.s,hh=i=>V['h'+i]/V.mx*H,W=84;
 let o=card()+box(14,14,592,138,'#e3eff6')+tx(86,145,'100円玉',SB,16)+tx(188,145,'10円玉',SB,16)+tx(430,56,fl?'……':n?(M.a+M.b===2?'2枚とも表':M.a+M.b?'表と裏が1枚ずつ':'2枚とも裏'):'何が出るかな？',n&&!fl?INK:SB,n?25:22)+tx(430,92,`投げた回数 ${n}回`,SB,18)+tx(430,130,fl?'':'タップで投げる',HT,18)+hot(14,14,592,138);
 // 柱。真ん中の柱は、100円が表か10円が表かで2つに分けられる
 const bar=(x,y,h,c)=>h>.5?`<rect x="${f1(x-W/2)}" y="${f1(y-h)}" width="${W}" height="${f1(h)}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`:'',x1=mix(310,250,s),x2=mix(310,370,s),y2=Y-hh(1)*(1-s),c1='#f7b78a',c2=M.s||s>.02?'#f2cf74':'#f7b78a';
 const X0=mix(130,112,s),X3=mix(490,508,s);o+=bar(X0,Y,hh(0),'#a9d5ef')+bar(X3,Y,hh(3),'#a9d5ef');if(s<.02)o+=bar(310,Y,hh(1)+hh(2),c1);else o+=bar(x2,y2,hh(2),c2)+bar(x1,Y,hh(1),c1);o+=ln(40,Y,580,Y,INK,3);
 const lab=(x,h,v,c)=>n?tx(x,Y-h-26,`${v}回`,INK,19)+tx(x,Y-h-7,pc(v/n),c,17):'';o+=lab(X0,hh(0),M.N[0],BC)+lab(X3,hh(3),M.N[3],BC);if(s<.5)o+=op(1-s*2,lab(310,hh(1)+hh(2),M.N[1]+M.N[2],'#b04f00'));else o+=op(s*2-1,lab(x1,hh(1),M.N[1],'#b04f00')+lab(x2,hh(2),M.N[2],'#8a6400'));
 const pr=(x,a,b)=>coin(x-17,Y+24,14.5,a,0)+coin(x+17,Y+24,15,b,1);o+=pr(X0,1,1)+pr(X3,0,0)+(s>.02?op(s,pr(x2,0,1)):'')+pr(x1,1,0);
 o+=tx(X0,Y+66,'2枚とも表',INK,17)+tx(X3,Y+66,'2枚とも裏',INK,17)+tx(310,Y+66,'1枚ずつ',INK,17);if(s>.02)o+=op(s,ln(212,Y+48,408,Y+48,OR,3));
 if(!n)o+=tx(310,264,'投げると、ここに柱がのびます',GY,18);
 $('kkd1').children[0].innerHTML=o;for(let i=0;i<3;i++)press($('kkdg'+i),i===M.gs);press($('kkds'),M.s);$('kkds').textContent=M.s?'区別しないで見る':'100円と10円を区別して見る';lock('kkdn',fl,n);
 put('kkdk',M.s?`<span>1枚ずつは、4通りのうち2通り</span> <span>${pH(2,4)}</span>`:`<span>1枚ずつの割合</span> <span><b>${n?pc((M.N[1]+M.N[2])/n):'？'}</b></span>`);
 const an=M.gs<0?'':M.gs===1?'予想どおりです。':`予想（${GN[M.gs]}）とは、ちがう結果になりました。`;
 stk('kkdsay',['結果は「2枚とも表」「1枚ずつ」「2枚とも裏」の3つ。どれも同じくらい出るのかな？ 100回、1000回と投げてみよう。',`${an}<b>1枚ずつ</b>が、ほかの2倍くらい出ています。どうしてだろう？ 下のボタンで、2枚のコインを区別してみよう。`.replace('下の','「100円と10円を区別して見る」の'),'1枚ずつには「100円が表、10円が裏」と「100円が裏、10円が表」の<b>2通り</b>があります。出方は全部で4通りで、どれも<b>同様に確からしい</b>（同じ程度に期待できる）といえます。'],M.s?2:n>=100&&!fl?1:0)};
for(let i=0;i<3;i++)$('kkdg'+i).onclick=()=>M.gs=i;$('kkds').onclick=()=>M.s=!M.s;const toss1=()=>{if(M.left>0||M.land||TR.busy()||M.N.reduce((p,q)=>p+q)>=MAX)return;M.a=rnd(2);M.b=rnd(2);M.pend=1;TR.go([M.a,M.b],1.15)};$('kkdn0').onclick=toss1;tap('kkd1',p=>{if(p.y<156)toss1()});many(M,'kkdn');animate($('kkd1'),step);
parts.coins2={get:()=>({s:M.s,gs:M.gs}),start:d=>{if(d){M.s=d.s;M.gs=d.gs}M.N=[0,0,0,0];M.a=M.b=1;M.left=M.pend=M.land=0;TR.set([1,1]);g.clear();M.key='';step(0)}};
}

/* ---- 5. さいころ2つ ---- */
{
const PL=[1,2,3,4,5,6,8,9,10,12,15,16,18,20,24,25,30,36],ON=['和','差','積'],RN=['','以上','以下','の倍数'],M={o:0,r:0,v:[7,1,9],N:Array(36).fill(0),a:1,b:1,last:false,left:0,rate:0,acc:0,pend:0,land:0,key:'',tn:-1},g=glide(),TR=tray(0,[{x:450,y:126,s:22},{x:552,y:128,s:15.5}],165),x0=74,y0=84,C=50;
const val=(a,b)=>M.o===0?a+b:M.o===1?Math.abs(a-b):a*b,tv=()=>M.o===2?PL[M.v[2]]:M.v[M.o],ok=(a,b)=>{const v=val(a,b),q=tv();return M.r===0?v===q:M.r===1?v>=q:M.r===2?v<=q:v%q===0};
const cnt=()=>{M.N[M.a*6+M.b-7]++;M.last=true},add=()=>{M.a=d6();M.b=d6();cnt()};twoLayer('kke1');
const step=dt=>{const fl=drive(M,TR,dt,add,()=>[d6(),d6()],cnt);if(TR.n!==M.tn){M.tn=TR.n;$('kke1').children[1].innerHTML=TR.draw()}
 let m=0,h=0,n=0;for(const a of R6)for(const b of R6){const q=M.N[a*6+b-7];n+=q;if(ok(a,b)){m++;h+=q}}const p=m/36,s=n?h/n:0,k=[g.step({p,s,mx:Math.max(.25,p,s)},dt),M.o,M.r,M.v,n,M.a,M.b,fl,M.last].join();if(k===M.key)return;M.key=k;const V=g.V;
 let o=card()+tx(x0+150,26,'小さいさいころの目',BC,17)+`<g transform="translate(18 ${y0+150}) rotate(-90)">${tx(0,6,'大きいさいころの目',RC,17)}</g>`+grid(x0,y0,C,(a,b)=>ok(a,b)?[OL,val(a,b),'#a84500',23]:['#fff',val(a,b),'#7f929d',20]);
 if(M.last&&!fl)o+=ring(x0,y0,C,M.a,M.b);o+=tx(x0+150,y0+326,`マスの数は、2つの目の${ON[M.o]}`,SB,17);
 o+=box(392,14,214,172,'#e3eff6')+tx(499,38,fl?'':'タップで振る',HT,17)+tx(450,176,'大',RC,17)+tx(552,176,'小',BC,17)+hot(392,14,214,172);
 // 表から求めた確率と、実際の割合
 const by=372,H=132,bar=(x,v,c,t,l)=>`<rect x="${x-34}" y="${f1(by-v/V.mx*H)}" width="68" height="${f1(v/V.mx*H)}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`+tx(x,by-v/V.mx*H-10,t,INK,21)+tx(x,by+25,l[0],INK,17)+tx(x,by+47,l[1],INK,17);
 o+=bar(452,V.p,'#f7b78a',pc(p),['表から','求めた確率'])+(n?bar(548,V.s,'#a9d5ef',pc(s),['実際の割合',`${h}／${n}回`]):tx(548,by-10,'？',SB,28)+tx(548,by+25,'実際の割合',INK,17)+tx(548,by+47,'0回',INK,17))+ln(400,by,600,by,INK,3);
 $('kke1').children[0].innerHTML=o;for(let i=0;i<3;i++){press($('kkeo'+i),i===M.o);$('kkew'+i).hidden=i!==M.o;setv('kkev'+i,M.v[i]);$('kkevo'+i).textContent=(i===2?PL[M.v[2]]:M.v[i])+RN[M.r]}for(let i=0;i<4;i++)press($('kker'+i),i===M.r);$('kker3').disabled=M.o===1;lock('kken',fl,n);
 const nm=`${ON[M.o]}が${tv()}${RN[M.r]}`;put('kkek',`<span>目の${nm}になるのは <b>${m}通り</b></span><br><span>確率 ${pH(m,36)}</span>`);
 const eq=M.o===1&&!M.r&&!tv();stk('kkesay',[`目の出方は、6×6＝36通り。どれも同様に確からしいので、<b>色のついたマスの数÷36</b>が確率です。`,'差が0になるのは、<b>同じ目</b>が出たときです。表では、ななめに並びます。','積が偶数になる（2の倍数になる）のは、どちらか一方でも偶数の目が出たときです。奇数になるのは、<b>両方とも奇数</b>のときだけです。',`実際の割合は${pc(s)}、表から求めた確率は${pc(p)}です。振る回数をふやすほど、<b>近い値</b>になっていきます。`],n>=100&&!fl?3:eq?1:M.o===2&&M.r===3&&tv()===2?2:0)};
for(let i=0;i<3;i++){$('kkeo'+i).onclick=()=>{M.o=i;if(i===1&&M.r===3)M.r=0};inp('kkev'+i,v=>M.v[i]=v)}for(let i=0;i<4;i++)$('kker'+i).onclick=()=>M.r=i;const roll1=()=>{if(M.left>0||M.land||TR.busy()||M.N.reduce((p,q)=>p+q)>=MAX)return;M.a=d6();M.b=d6();M.pend=1;TR.go([M.a,M.b],1.1)};$('kken0').onclick=roll1;tap('kke1',p=>{if(inb(p,392,14,214,172))roll1()});many(M,'kken');animate($('kke1'),step);
parts.dice2={get:()=>({o:M.o,r:M.r,v:[...M.v]}),start:d=>{if(d){M.o=d.o;M.r=d.r;M.v=[...d.v]}M.N.fill(0);M.a=M.b=1;M.left=M.pend=M.land=0;TR.set([1,1]);M.last=false;g.clear();M.key='';for(let i=0;i<3;i++)setv('kkev'+i,M.v[i],1);step(0)}};
}

/* ---- 6. 玉を2個取り出す ---- */
{
const EN=['2個とも赤','赤と白が1個ずつ','2個とも白'],M={m:0,r:3,w:2,e:0,p:null,t:-1,key:''},g=glide(),x0=78,y0=92,no=i=>i<M.r?i+1:i-M.r+1;
const use=(i,j)=>M.m===1||(M.m===0?i!==j:i<j),ok=(i,j)=>(i<M.r)+(j<M.r)===2-M.e;
const step=dt=>{if(M.t>=0){M.t+=dt/(M.m===2?.9:1.7);if(M.t>=1||calm)M.t=1}
 const n=M.r+M.w,k=[g.step({c:Math.min(56,304/n)},dt),n,M.m,M.r,M.e,M.p,M.t.toFixed(3)].join();if(k===M.key)return;M.key=k;const C=g.V.c,rr=Math.min(17,C*.36),fin=M.t>=1;let A=0,B=0,o=card();
 o+=tx(x0+C*n/2,28,M.m===2?'もう1個の玉':'2個目の玉',INK,17)+`<g transform="translate(20 ${f1(y0+C*n/2)}) rotate(-90)">${tx(0,6,M.m===2?'1個の玉':'1個目の玉',INK,17)}</g>`;
 for(let i=0;i<n;i++){o+=ball(x0-24,y0+(i+.5)*C,rr,i<M.r,no(i))+ball(x0+(i+.5)*C,y0-26,rr,i<M.r,no(i));
  for(let j=0;j<n;j++){const u=use(i,j),h=u&&ok(i,j),x=x0+j*C,y=y0+i*C;if(u){A++;if(h)B++}
   o+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(C)}" height="${f1(C)}" fill="${h?OL:u?'#fff':'#dde5ea'}" stroke="${LN}" stroke-width="1.5"/>`;if(u)o+=ball(x+C*.3,y+C*.5,C*.17,i<M.r)+ball(x+C*.7,y+C*.5,C*.17,j<M.r);else o+=i===j?ln(x+C*.25,y+C*.25,x+C*.75,y+C*.75,GY,3)+ln(x+C*.75,y+C*.25,x+C*.25,y+C*.75,GY,3):tn(x+C/2,y+C/2,'同じ',GY,Math.min(15,C*.33))}}
 o+=`<rect x="${x0}" y="${y0}" width="${f1(C*n)}" height="${f1(C*n)}" fill="none" stroke="${INK}" stroke-width="3"/>`;if(M.p&&fin){const[i,j]=M.p;o+=`<rect x="${f1(x0+j*C+1)}" y="${f1(y0+i*C+1)}" width="${f1(C-2)}" height="${f1(C-2)}" rx="6" fill="none" stroke="${RC}" stroke-width="5"/>`}
 o+=tx(x0,y0+C*n+30,`あてはまるマス ${B}　全部のマス ${A}`,SB,17,'start');
 // 袋と、取り出した2個
 const[S0,S1]=sack(504,232,176,176),bx=i=>[444,484,524,564][i%4]+(i>3?20:0),by=i=>380-Math.floor(i/4)*37,pl=[462,546],tt=q=>M.m===2?sm(clamp(M.t,0,1)):sm(clamp(M.t*2-q,0,1));
 o+=box(404,38,200,118,'#e3eff6')+tx(504,62,M.m===2?'同時に取り出した玉':'取り出した玉',SB,16);if(M.m<2)o+=tx(pl[0],146,'1個目',SB,16)+tx(pl[1],146,'2個目',SB,16);[0,1].forEach(q=>o+=`<circle cx="${pl[q]}" cy="100" r="19" fill="none" stroke="${GY}" stroke-width="2" stroke-dasharray="3 5"/>`);
 const sh=M.t>=0&&M.t<.3?Math.sin(M.t*80)*3*(1-M.t/.3):0;o+=`<g transform="rotate(${f2(sh)} 504 400)">`+S0;let top='';for(let i=0;i<n;i++){const q=M.p&&M.t>=0?[0,1].filter(z=>M.p[z]===i&&tt(z)>0):[];if(!q.length||M.m===1)o+=ball(bx(i),by(i),17,i<M.r,no(i));for(const z of q){const u=tt(z);top+=ball(mix(bx(i),pl[z],u)+(M.m===2?0:0),mix(by(i),100,u),mix(17,20,u),i<M.r,no(i))}}
 o+=S1+tx(504,284,'タップで取り出す',HT,15)+'</g>'+hot(410,220,190,192)+top;$('kkg1').innerHTML=o;
 for(let i=0;i<3;i++){press($('kkgm'+i),i===M.m);press($('kkge'+i),i===M.e)}setv('kkgr',M.r);setv('kkgw',M.w);$('kkgro').textContent=M.r+'個';$('kkgwo').textContent=M.w+'個';$('kkggo').disabled=M.t>=0&&!fin;
 put('kkgk',`<span>${A}通りのうち、${EN[M.e]}は <b>${B}通り</b></span><br><span>確率 ${pH(B,A)}</span>`);
 stk('kkgsay',['1個目の玉は袋にないので、2個目に<b>同じ玉は出ません</b>。だから、ななめの×のマスはのぞきます。玉の番号は、同じ色の玉を区別するためにつけています。','1個目をもどすので、2個目も<b>同じ玉が出ることがあります</b>。ななめのマスも数えます。','2個同時のときは、<b>順番を区別しません</b>。同じ組が2回ずつあるので、半分だけ数えます。「もどさない」と確率をくらべてみよう。同じになります。'],M.m)};
const clr=()=>{M.p=null;M.t=-1};for(let i=0;i<3;i++){$('kkgm'+i).onclick=()=>{M.m=i;clr()};$('kkge'+i).onclick=()=>M.e=i}inp('kkgr',v=>{M.r=v;clr()});inp('kkgw',v=>{M.w=v;clr()});
const take=()=>{if(M.t>=0&&M.t<1)return;const n=M.r+M.w;let i=rnd(n),j=rnd(n);if(M.m!==1)while(i===j)j=rnd(n);if(M.m===2&&i>j)[i,j]=[j,i];M.p=[i,j];M.t=0};$('kkggo').onclick=take;tap('kkg1',p=>{if(inb(p,410,220,190,192))take()});animate($('kkg1'),step);
parts.drawballs={get:()=>({m:M.m,r:M.r,w:M.w,e:M.e}),start:d=>{if(d){M.m=d.m;M.r=d.r;M.w=d.w;M.e=d.e}clr();g.clear();M.key='';setv('kkgr',M.r,1);setv('kkgw',M.w,1);step(0)}};
}

/* ---- 7. くじを引く順番 ---- */
{
const M={w:2,l:3,v:0,gs:-1,n:0,A:0,B:0,p:null,t:-1,ord:[],left:0,rate:0,acc:0,key:''},g=glide(),GN=['先のA','後のB','同じ'];
const deal=()=>{const n=M.w+M.l;M.ord=[...Array(n).keys()].sort(()=>Math.random()-.5)},pick=()=>{const n=M.w+M.l,i=rnd(n);let j=rnd(n-1);if(j>=i)j++;return[i,j]};
const rec=()=>{M.n++;if(M.ord[M.p[0]]<M.w)M.A++;if(M.ord[M.p[1]]<M.w)M.B++},add=()=>{deal();M.p=pick();rec();M.t=1};
const step=dt=>{if(M.t>=0&&M.t<1){const w=M.p.length<2;M.t=calm?(w?.5:1):Math.min(w?.5:1,M.t+dt/1.8);if(M.t>=1)rec()}burst(M,dt,add);const n=M.w+M.l,N=n*(n-1),a=M.n?M.A/M.n:0,b=M.n?M.B/M.n:0,L=rows(n,n-1,82,438,32),T={a,b,h:L.h};
 for(let i=0;i<n;i++){T['r'+i]=L.r(i);for(let j=0;j<n-1;j++)T[`y${i}_${j}`]=L.y(i,j)}const k=[g.step(T,dt),M.w,M.l,M.v,M.n,M.t.toFixed(3),M.t%1===0,M.gs,M.p,M.left>0].join();if(k===M.key)return;M.key=k;const V=g.V;let o=card();
 if(!M.v){
  // くじ。下の先が赤いものが当たり。箱に入っている間は見えない
  const wt=M.p&&M.p.length<2&&M.t>=0,u=q=>M.p&&M.p.length>q&&M.t>=0?sm(clamp(M.t*2-q,0,1)):0,gx=i=>200+(i-(n-1)/2)*46,pl=[108,292],st=(x,y,w)=>`<rect x="${f1(x-10)}" y="${f1(y)}" width="20" height="122" rx="5" fill="#f1e2bd" stroke="#a68a5b" stroke-width="2.5"/><rect x="${f1(x-10)}" y="${f1(y+90)}" width="20" height="32" rx="5" fill="${w?RC:'#fff'}" stroke="${w?'#8f1424':'#a68a5b'}" stroke-width="2.5"/>`;let out='',inn='';
  for(let i=0;i<n;i++){const q=M.p?M.p.indexOf(i):-1,w=M.ord[i]<M.w,s=q<0?0:u(q);if(s>0){const h=Math.min(1,s*2),m=Math.max(0,s*2-1),y=mix(250,96,h);if(h<1)inn+=st(gx(i),y,w);else out+=st(mix(gx(i),pl[q],sm(m)),y,w)}else inn+=st(gx(i),250,w)}
  o+=box(26,18,164,54,'#e3eff6')+box(210,18,164,54,'#e3eff6')+tx(108,52,'Aさん（先）',RC,20)+tx(292,52,'Bさん（後）',BC,20)+inn+`<path d="M62 300H338L326 432H74Z" fill="#8fb8cf" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`+tn(200,352,'くじ','#fff',30)+tn(200,396,M.left>0||M.p&&M.p.length>1&&M.t<1?'':wt?'次はBさん。タップで引く':'Aさん、タップで引く','#fff',18)+out;
  if(M.p)[0,1].forEach(q=>{if(u(q)<1)return;const w=M.ord[M.p[q]]<M.w;o+=tx(pl[q],240,w?'当たり':'はずれ',w?RC:SB,20)});
  const by=372,H=230,bar=(x,v,c,t,h,s)=>`<rect x="${x-34}" y="${f1(by-v*H)}" width="68" height="${f1(v*H)}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`+tx(x,by-v*H-10,M.n?t:'？',INK,21)+tx(x,by+25,s,INK,18)+tx(x,by+48,`${h}回`,SB,17);o+=tx(500,44,'当たった割合',INK,18)+tx(500,68,`${M.n}回引いた`,SB,17)+bar(452,V.a,'#f3a3ad',pc(a),M.A,'Aさん')+bar(548,V.b,'#a9c9ef',pc(b),M.B,'Bさん')+ln(400,by,600,by,INK,3)+hot(60,240,280,196)}
 else{
  const lot=(x,y,i,r)=>{const w=i<M.w;return`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${w?RC:'#fff'}" stroke="${w?'#8f1424':GY}" stroke-width="2.5"/>`+tn(x,y,w?i+1:i-M.w+1,w?'#fff':SB,r*1.2)},r=Math.min(12.5,V.h*.46);
  o+=tx(70,40,'Aさん',RC,18)+tx(200,40,'Bさん',BC,18)+tx(312,32,'Aが',RC,16)+tx(312,54,'当たり',RC,16)+tx(396,32,'Bが',BC,16)+tx(396,54,'当たり',BC,16);
  for(let i=0;i<n;i++){let j=0;for(let q=0;q<n;q++){if(q===i)continue;const y=V[`y${i}_${j++}`];o+=ln(70,V['r'+i],200,y,'#8fb0c2',2.5)+lot(200,y,q,r)+ln(200+r+8,y,428,y,'#dde7ed',2);if(i<M.w)o+=`<circle cx="312" cy="${f1(y)}" r="${f1(r*.72)}" fill="none" stroke="${RC}" stroke-width="4"/>`;if(q<M.w)o+=`<circle cx="396" cy="${f1(y)}" r="${f1(r*.72)}" fill="none" stroke="${BC}" stroke-width="4"/>`}o+=lot(70,V['r'+i],i,19)}
  const c=M.w*(n-1);o+=box(446,82,160,140,'#fff',RC)+tx(526,110,'Aが当たる確率',RC,17)+tx(526,134,`${c}通り`,INK,17)+frS(526,172,c,N,RC,26)+box(446,240,160,140,'#fff',BC)+tx(526,268,'Bが当たる確率',BC,17)+tx(526,292,`${c}通り`,INK,17)+frS(526,330,c,N,BC,26)+`<circle cx="462" cy="408" r="9" fill="${RC}" stroke="#8f1424" stroke-width="2"/>`+tx(478,414,'当たり',INK,16,'start')+`<circle cx="542" cy="408" r="9" fill="#fff" stroke="${GY}" stroke-width="2.5"/>`+tx(556,414,'はずれ',INK,16,'start')}
 $('kkh1').innerHTML=o;for(let i=0;i<3;i++)press($('kkhg'+i),i===M.gs);setv('kkhw',M.w);setv('kkhl',M.l);$('kkhwo').textContent=M.w+'本';$('kkhlo').textContent=M.l+'本';$('kkhv').textContent=M.v?'くじ引きにもどる':'樹形図で確かめる';press($('kkhv'),!!M.v);lock('kkhn',!!M.p&&M.p.length>1&&M.t<1||M.left>0,M.n);
 const c=M.w*(n-1);put('kkhk',M.v?`<span>AもBも ${pH(c,N)}</span>`:`<span>A <b>${M.n?pc(a):'？'}</b></span>　<span>B <b>${M.n?pc(b):'？'}</b></span>`);
 stk('kkhsay',['くじを1本ずつタップして、AさんとBさんの代わりに引いてみよう。次に100回、1000回と引いて、AとBの割合をくらべよう。',`${M.gs<0?'':M.gs===2?'予想どおりです。':`予想は「${GN[M.gs]}」でした。`}何度も引くと、AとBの割合は<b>ほとんど同じ</b>になります。「樹形図で確かめる」を押して、理由を考えよう。`,`引き方は${n}×${n-1}＝${N}通り。Aが当たるのも、Bが当たるのも<b>${c}通り</b>です。くじの当たりやすさは、<b>引く順番に関係ありません</b>。`],M.v?2:M.n>=1000&&!M.left?1:0)};
const clr=()=>{M.n=M.A=M.B=0;M.p=null;M.t=-1;M.left=0;deal()};
for(let i=0;i<3;i++)$('kkhg'+i).onclick=()=>M.gs=i;// i 番目のくじを引く。先にAさん、次にBさん
const pull=i=>{if(M.left>0||M.n>=MAX)return;if(M.p&&M.p.length<2){if(i!==M.p[0])M.p.push(i)}else if(!M.p||M.t>=1){deal();M.p=[i];M.t=0}};tap('kkh1',p=>{const n=M.w+M.l;if(M.v||!inb(p,60,236,280,204))return;const L=[...Array(n).keys()].filter(i=>!(M.p&&M.p.length<2&&M.p[0]===i));pull(L.sort((a,b)=>Math.abs(200+(a-(n-1)/2)*46-p.x)-Math.abs(200+(b-(n-1)/2)*46-p.x))[0])});
$('kkhn0').onclick=()=>{M.v=0;if(M.p&&M.p.length<2){let j=rnd(M.w+M.l-1);if(j>=M.p[0])j++;M.p.push(j)}else{deal();M.p=pick();M.t=0}};many(M,'kkhn',()=>M.v=0);inp('kkhw',v=>{if(v!==M.w){M.w=v;clr()}});inp('kkhl',v=>{if(v!==M.l){M.l=v;clr()}});$('kkhv').onclick=()=>M.v=1-M.v;animate($('kkh1'),step);
parts.lottery={get:()=>({w:M.w,l:M.l,v:M.v,gs:M.gs}),start:d=>{if(d){M.w=d.w;M.l=d.l;M.v=d.v;M.gs=d.gs}clr();g.clear();M.key='';setv('kkhw',M.w,1);setv('kkhl',M.l,1);step(0)}};
}

/* ---- 8. じゃんけん ---- */
{
// 手の絵。k：0 グー、1 チョキ、2 パー
const sg=(a,w,c)=>`<path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,SK='#ffdcb8',UPF=[[],[[-9,0,-19,-40],[5,-2,14,-42]],[[-15,16,-37,0],[-14,0,-20,-37],[-4,-2,-6,-45],[7,-2,9,-42],[16,2,24,-29]]],FO=[[[-14,-6,-14,7],[-5,-9,-5,6],[5,-9,5,6],[14,-6,14,7],[-17,18,3,16]],[[8,-1,8,9],[16,2,16,10],[-17,16,4,15]],[]];
const hand=(x,y,z,k,cl='#8fb8cf')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f2(z)})" fill="none"><rect x="-16" y="26" width="32" height="24" rx="4" fill="${cl}" stroke="${INK}" stroke-width="3"/><rect x="-20" y="-8" width="40" height="38" rx="13" fill="${SK}" stroke="${INK}" stroke-width="5.5"/>${UPF[k].map(a=>sg(a,17,INK)).join('')}<rect x="-20" y="-8" width="40" height="38" rx="13" fill="${SK}"/>${UPF[k].map(a=>sg(a,11.5,SK)).join('')}${FO[k].map(a=>sg(a,14,INK)+sg(a,9.5,SK)).join('')}</g>`;
const HN=['グー','チョキ','パー'],HC=[RC,GR,BC],WHO=['あなた','Aさん','Bさん','Cさん'],GN=['2人','3人','同じ'],M={n:2,gs:-1,v:0,C:[[0,0],[0,0],[0,0]],h:null,t:-1,left:0,rate:0,acc:0,key:''},g=glide();
// 勝った手。あいこのときは -1（グーはチョキに、チョキはパーに、パーはグーに勝つ）
const judge=H=>{const S=[...new Set(H)];return S.length===2?((S[0]+1)%3===S[1]?S[0]:S[1]):-1},cnt=()=>{const c=M.C[M.n-2];c[0]++;if(judge(M.h)<0)c[1]++},add=()=>{M.h=Array.from({length:M.n},()=>rnd(3));cnt()};
const step=dt=>{if(M.t>=0){M.t+=dt/1.3;if(M.t>=1||calm){M.t=-1;cnt()}}burst(M,dt,add);const n=M.n,T={};M.C.forEach((c,i)=>T['b'+i]=c[0]?c[1]/c[0]:0);const k=[g.step(T,dt),n,M.v,M.C,M.h,M.t.toFixed(3),M.t%1===0,M.left>0,M.gs].join();if(k===M.key)return;M.key=k;const V=g.V,t=M.t,busy=t>=0||M.left>0;let o=card();
 const A=3**n,tie=3+(n===2?0:n===3?6:36);
 if(!M.v){
  const sk=t>=0&&t<.72,w=!busy&&M.h?judge(M.h):-2,x=i=>310+(i-(n-1)/2)*(n>3?142:160);
  o+=box(14,14,592,190,'#e3eff6')+tx(310,44,sk?['じゃん','けん','ぽん'][Math.min(2,Math.floor(t/.24))]+'…':t>=0?'ぽん！':M.left>0?'……':w===-2?'下の手をタップして勝負しよう':w===-1?'あいこ！':M.h[0]===w?'あなたの勝ち！':'あなたの負け…',w===-1?'#a84500':w>=0&&M.h[0]===w?RC:INK,24);
  for(let i=0;i<n;i++){const f=sk||!M.h?0:M.h[i],y=122-(sk?Math.abs(Math.sin(t/.72*Math.PI*3))*24:0),W=w>=0&&M.h[i]===w;if(W||w===-1)o+=box(x(i)-62,56,124,140,W?'#fff':OL,W?RC:OR,14,W?4:3);o+=hand(x(i),y,.98,f,i?'#b9c7cf':'#f2b48a')+tx(x(i),190,WHO[i]+(W?'　勝ち':''),W?RC:INK,16)}
  // 自分の手をえらぶ
  o+=box(14,216,352,220,'#fff',LN,14,2)+tx(190,244,'あなたの手をタップ',HT,17);for(let i=0;i<3;i++)o+=`<circle cx="${76+i*114}" cy="322" r="50" fill="#fdf3e6" stroke="${HC[i]}" stroke-width="4"/>`+hand(76+i*114,322,.86,i,'#f2b48a')+tx(76+i*114,404,HN[i],HC[i],20)+hot(22+i*114,254,108,170);
  // 人数ごとの、あいこの割合
  o+=tx(490,240,'あいこの割合',INK,18)+ln(388,392,598,392,INK,3);M.C.forEach((c,i)=>{const X=425+i*66,hh=V['b'+i]*122,on=i===n-2;o+=(c[0]?`<rect x="${X-24}" y="${f1(392-hh)}" width="48" height="${f1(hh)}" fill="${on?'#f7b78a':'#d5e3eb'}" stroke="${INK}" stroke-width="2.5"/>`:'')+tx(X,392-hh-9,c[0]?pc(c[1]/c[0]):'？',on?INK:SB,18)+tx(X,416,i+2+'人',on?'#a84500':SB,18)+tx(X,436,c[0]+'回',SB,14)})}
 else{
  // すべての場合。n 人の手を、3×3×… の表に並べる
  const x0=16,y0=50,cw=n===4?41.4:124,ch=n===2?126:42,co=n===4?9:3,r=n===2?27:n===3?15:8.8;o+=tx(202,34,`${Array(n).fill(3).join('×')}＝${A}通り`,INK,20);
  for(let q=0;q<A;q++){const H=[];for(let i=n-1,z=q;i>=0;i--){H[i]=z%3;z=Math.floor(z/3)}const c=new Set(H).size,X=x0+q%co*cw,Y=y0+Math.floor(q/co)*ch;o+=`<rect x="${f1(X)}" y="${f1(Y)}" width="${cw}" height="${ch}" fill="${c===1?'#ffe272':c===3?OL:'#fff'}" stroke="${LN}" stroke-width="1.5"/>`;
   let ch1='';H.forEach((k,i)=>{const px=X+cw/2+(n===4?(i%2-.5)*19.5:(i-(n-1)/2)*(r*2+5)),py=Y+ch/2+(n===4?(Math.floor(i/2)-.5)*19.5:0);ch1+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="${r}" fill="${HC[k]}"/>`+tn(px,py,n===2?HN[k]:HN[k][0],'#fff',n===2?17:r*1.25)});o+=op(c===2?.3:1,ch1)}
  o+=`<rect x="${x0}" y="${y0}" width="${f1(cw*co)}" height="${ch*A/co}" fill="none" stroke="${INK}" stroke-width="3"/>`+box(404,50,200,78,'#ffe272',INK,12,2)+tn(504,74,'全員が同じ手',INK,18)+tn(504,104,'3通り',INK,24)+box(404,142,200,78,n===2?'#eef2f5':OL,INK,12,2)+tn(504,166,'3種類がそろう',INK,18)+tn(504,196,n===2?'2人では出ない':`${tie-3}通り`,INK,n===2?18:24)+tx(504,264,'あいこ',INK,20)+tx(504,298,`合わせて${tie}通り`,'#a84500',22)+frS(504,350,tie,A,'#a84500',28)}
 $('kkn1').innerHTML=o;for(let i=0;i<3;i++)press($('kkng'+i),i===M.gs);setv('kknn',n);$('kknno').textContent=n+'人';press($('kknv'),!!M.v);$('kknv').textContent=M.v?'じゃんけんにもどる':'すべての場合を見る';lock('kknr',busy,M.C[n-2][0]);
 const c=M.C[n-2],all=M.C[0][0]>=100&&M.C[1][0]>=100&&!busy;put('kknk',M.v?`<span>${n}人であいこになる確率</span><br><span>${pH(tie,A)}</span>`:`<span>${n}人であいこの割合</span> <span><b>${c[0]?pc(c[1]/c[0]):'？'}</b></span>`);
 stk('kknsay',['まず手をタップして勝負しよう。次に、人数を2人と3人に変えて、それぞれ100回以上ためしてみよう。',`${M.gs<0?'':M.gs===2?'予想どおりです。':`予想は「${GN[M.gs]}」でした。`}2人でも3人でも、あいこの割合は<b>ほとんど同じ</b>です。「すべての場合を見る」で、理由を確かめよう。4人ではどうかな？`,'2人のあいこは、同じ手を出した<b>3通り</b>だけです。9通りのうちの3通りなので、確率は1/3です。','3人では、全員が同じ3通りのほかに、<b>グー・チョキ・パーがそろう6通り</b>もあいこです。27通りのうちの9通りなので、2人のときと同じ1/3になります。','4人では、3種類がそろう場合が36通りにふえます。確率は約0.48で、<b>2回に1回くらい</b>あいこになります。'],M.v?n:all?1:0)};
const play=k=>{if(M.t>=0||M.left>0||M.C[M.n-2][0]>=MAX)return;M.v=0;M.h=[k,...Array.from({length:M.n-1},()=>rnd(3))];M.t=0};
tap('kkn1',p=>{if(!M.v&&inb(p,14,250,352,180))play(clamp(Math.floor((p.x-19)/114),0,2))});for(let i=0;i<3;i++)$('kkng'+i).onclick=()=>M.gs=i;$('kknr0').onclick=()=>play(rnd(3));many(M,'kknr',()=>M.v=0);$('kknv').onclick=()=>M.v=1-M.v;inp('kknn',v=>{if(v===M.n)return;M.n=v;M.h=null;M.t=-1;M.left=0});animate($('kkn1'),step);
parts.janken={get:()=>({n:M.n,v:M.v,gs:M.gs}),start:d=>{if(d){M.n=d.n;M.v=d.v;M.gs=d.gs}M.C=[[0,0],[0,0],[0,0]];M.h=null;M.t=-1;M.left=0;g.clear();M.key='';setv('kknn',M.n,1);step(0)}};
}

/* ---- 9. 少なくとも ---- */
{
// vw：0 投げる、1 図で数える。R は今回の出方、N は投げた回数、K は「少なくとも」が起こった回数
const M={m:0,n:3,v:6,vw:0,x:false,q:0,R:[1,1,1],N:0,K:0,left:0,rate:0,acc:0,pend:0,land:0,key:'',tn:''},g=glide();let TR;
const mk=()=>{M.N=M.K=M.left=M.pend=M.land=0;M.R=M.m?[1,1]:Array(M.n).fill(1);TR=M.m?tray(0,[{x:240,y:122,s:25},{x:380,y:125,s:18}],150):tray(1,M.R.map((_,i)=>({x:310+(i-(M.n-1)/2)*132,y:108,s:38,c:0})),165);TR.id=Math.random()};
const yes=()=>M.m?M.R.includes(M.v):M.R.includes(1),cnt=()=>{M.N++;if(yes())M.K++},toss=()=>M.R.map(()=>M.m?d6():rnd(2)),add=()=>{M.R=toss();cnt()};mk();twoLayer('kki1');
const step=dt=>{const fl=drive(M,TR,dt,add,toss,cnt),tk=M.vw?'':TR.id+'_'+TR.n;if(tk!==M.tn){M.tn=tk;$('kki1').children[1].innerHTML=M.vw?'':TR.draw()}
 M.q=calm?+M.x:clamp(M.q+(M.x?dt:-dt)/.8,0,1);const n=M.n,k=[g.step({p:M.N?M.K/M.N:0},dt),M.m,n,M.v,M.x,M.q.toFixed(3),M.vw,M.N,fl].join();if(k===M.key)return;M.key=k;const q=sm(M.q);let o=card();
 const N0=M.m?36:2**n,z0=M.m?25:1,un=M.m?`${M.v}が1つも出ない`:'全部裏',ev=M.m?`少なくとも1つは${M.v}`:'少なくとも1枚は表';
 if(!M.vw){o+=box(14,14,592,178,'#e3eff6')+tx(310,40,fl?'':'タップで'+(M.m?'振る':'投げる'),HT,18)+hot(14,14,592,178);if(M.m)o+=tx(240,180,'大',RC,17)+tx(380,180,'小',BC,17);else M.R.forEach((_,i)=>o+=tx(310+(i-(n-1)/2)*132,180,`${i+1}枚目`,SB,16));
  const y=yes();o+=tx(310,226,fl?'……':M.N?(y?ev+'　○':un):'どちらが多く出るかな？',!fl&&M.N?(y?'#a84500':BC):SB,22);
  [[ev,M.K,g.V.p,'#f7b78a','#a84500'],[un,M.N-M.K,M.N?1-g.V.p:0,'#a9c9ef',BC]].forEach(([l,c,v,f,k],i)=>{const Y=278+i*84;o+=tx(24,Y,l,k,19,'start')+tx(596,Y,`${c}回`,INK,19,'end')+box(24,Y+12,572,36,'#e2eaef','none',8)+(v>.003?`<rect x="24" y="${Y+12}" width="${f1(572*v)}" height="36" rx="8" fill="${f}" stroke="${INK}" stroke-width="2.5"/>`:'')+(M.N?tx(38,Y+37,pc(c/M.N),INK,19,'start'):'')});o+=tx(310,436,`${M.m?'振った':'投げた'}回数 ${M.N}回`,SB,17)}
 else if(!M.m){const N=2**n,a=66,b=436,h=(b-a)/N,X=i=>56+i*(330/n),dx=330/n,Y=(l,i)=>a+(b-a)*(i+.5)/2**l,r=l=>Math.min(17,(b-a)/2**l*.44);let br='',nd='';
  for(let l=0;l<n;l++){o+=tx(X(l+1),40,`${l+1}枚目`,SB,17);for(let i=0;i<2**(l+1);i++){const f=i%2===0,bad=i===2**(l+1)-1,z=l===n-1&&bad;br+=op(z?1-q*.7:1,ln(X(l),l?Y(l,i>>1):(a+b)/2,X(l+1),Y(l+1,i),bad?BC:'#8fb0c2',bad?4:2.5));nd+=op(z?1-q*.7:1,`<circle cx="${f1(X(l+1))}" cy="${f1(Y(l+1,i))}" r="${f1(r(l+1))}" fill="${f?'#ffd21f':'#c9d3d9'}" stroke="${f?'#b98a00':'#7f8f99'}" stroke-width="2.5"/>`+tn(X(l+1),Y(l+1,i),f?'表':'裏',INK,r(l+1)*1.1))}}
  o+=br+`<circle cx="56" cy="${(a+b)/2}" r="7" fill="${INK}"/>`+nd;
  // 右の結果。全部裏だけが青
  for(let i=0;i<N;i++){const z=i===N-1,y=Y(n,i),t=Math.min(18,h*.8);if(z)o+=op(1-q*.55,box(416+q*8,y-h*.45,188,h*.9,'#dbe8fa',BC,7,2.5)+tn(510+q*8,y,n>3?'全部裏':'全部裏（表が0枚）',BC,t)+(q>.5?ln(424,y,602,y,RC,4):''));else o+=box(416,y-h*.45,188,h*.9,q>.5?OL:'#fff',q>.5?OR:LN,7,2)+tn(510,y,`表が${n-[...i.toString(2)].filter(c=>c==='1').length}枚`,q>.5?'#a84500':INK,t)}
  o+=tx(510,40,`出方は${N}通り`,INK,17)}
 else{const x0=84,y0=90,C=52;o+=tx(x0+156,28,'小さいさいころの目',BC,17)+`<g transform="translate(20 ${y0+156}) rotate(-90)">${tx(0,6,'大きいさいころの目',RC,17)}</g>`+grid(x0,y0,C,(a,b)=>{const h=a===M.v||b===M.v;return h?[q>.5?OL:'#fff',`${a},${b}`,q>.5?'#a84500':INK,18]:[q>.5?'#e6ecf0':'#dbe8fa',q>.5?'':`${a},${b}`,BC,18]},.64);
  o+=q>.5?tx(508,170,`${M.v}が1つも出ない`,SB,18)+tx(508,196,'25マスをのぞくと…',SB,18)+tx(508,262,'残り','#a84500',20)+tx(508,298,'11マス','#a84500',32):tx(508,170,`${M.v}が1つも出ない`,BC,18)+tx(508,196,'マスは青',BC,18)+tx(508,232,'5×5＝25マス',BC,20)}
 $('kki1').children[0].innerHTML=o;press($('kkim0'),!M.m);press($('kkim1'),!!M.m);$('kkiw0').hidden=!!M.m;$('kkiw1').hidden=!M.m;setv('kkin',n);setv('kkiv',M.v);$('kkino').textContent=n+'枚';$('kkivo').textContent=M.v;press($('kkigo'),M.x);
 $('kkigo').hidden=!M.vw;$('kkigo').textContent=M.x?'元にもどす':`「${un}」をのぞく`;press($('kkivw'),!!M.vw);$('kkivw').textContent=M.vw?(M.m?'さいころにもどる':'コイン投げにもどる'):(M.m?'36マスの表で数える':'樹形図で数える');lock('kkir',fl,M.N);
 put('kkik',M.vw?`<span>${ev}が出る確率</span><br><span>1 − ${frH(z0,N0)} ＝ <b>${M.x?frH(N0-z0,N0):'？'}</b></span>`:`<span>${ev}の割合</span> <span><b>${M.N?pc(M.K/M.N):'？'}</b></span>`);
 stk('kkisay',[`「${ev}」とは、${M.m?'1つ以上':'1枚以上'}出ることです。その反対は「<b>${un}</b>」。まず何回か${M.m?'振って':'投げて'}、どちらが多いか見てみよう。`,`「${ev}」か「${un}」の<b>どちらかが必ず起こる</b>ので、2つの割合をたすと1になります。次は、図で数えてみよう。`,`図の青いところが「${un}」です。ここを全体の1からのぞくと、「${ev}」の確率になります。`,`（A の起こる確率）＝ 1 −（A の起こらない確率）。${M.m?`出ない場合は5×5＝25マスと、計算ですぐに分かります。`:`表が1枚、2枚…と数えなくても、<b>1通り</b>をのぞくだけで求められます。`}「少なくとも」を見たら、反対の場合を考えてみよう。`],M.vw?(M.x?3:2):M.N>=100&&!fl?1:0)};
for(let i=0;i<2;i++)$('kkim'+i).onclick=()=>{if(M.m===i)return;M.m=i;M.x=false;M.q=0;mk()};inp('kkin',v=>{if(v!==M.n){M.n=v;mk()}});inp('kkiv',v=>{if(v!==M.v){M.v=v;mk()}});
const one=()=>{if(M.left>0||M.land||TR.busy()||M.N>=MAX)return;M.vw=0;M.R=toss();M.pend=1;TR.go(M.R,1.15)};$('kkir0').onclick=one;tap('kki1',p=>{if(!M.vw&&inb(p,14,14,592,178))one()});many(M,'kkir',()=>M.vw=0);$('kkivw').onclick=()=>{M.vw=1-M.vw;M.x=false;M.q=0};$('kkigo').onclick=()=>M.x=!M.x;animate($('kki1'),step);
parts.atleast={get:()=>({m:M.m,n:M.n,v:M.v,vw:M.vw,x:M.x}),start:d=>{if(d){M.m=d.m;M.n=d.n;M.v=d.v;M.vw=d.vw;M.x=d.x}M.q=+M.x;mk();g.clear();M.key='';setv('kkin',M.n,1);setv('kkiv',M.v,1);step(0)}};
}

/* ---- 10. 図形の上を進む点 ---- */
{
const NM='ABCDEF',CL=[RC,BC,GR,OR,PU,'#0f7f8c'],PA=['#fbdfe2','#dbe8fa','#d5efdf','#ffe3cd','#e9dcfa','#d3eef1'],FN={3:'正三角形',4:'正方形',5:'正五角形',6:'正六角形'},M={n:4,s:0,a:1,b:1,w:0,k:0,go:0,key:'',tn:-1},TR=tray(0,[{x:58,y:78,s:19},{x:122,y:80,s:13.5}],95),x0=350,y0=74,C=42;
const at=(i,n=M.n,R=100)=>{const an=(n===4?135:90)*Math.PI/180+i*2*Math.PI/n;return[160+R*Math.cos(an),276-R*Math.sin(an)]};
twoLayer('kkj1');
// go：さいころが転がっている、w：進んだ数、k：0 振る前、1 進んでいる間、2 止まった
const step=dt=>{TR.step(dt);if(TR.n!==M.tn){M.tn=TR.n;$('kkj1').children[1].innerHTML=TR.draw()}if(M.go){if(!TR.busy()){M.go=0;M.k=1;M.w=calm?M.a+M.b:0}}else if(M.k===1){M.w=Math.min(M.a+M.b,M.w+dt/.34);if(M.w>=M.a+M.b)M.k=2}
 const k=[M.n,M.s,M.a,M.b,M.go,M.w.toFixed(3),M.w%1===0,M.k].join();if(k===M.key)return;M.key=k;const n=M.n,F=Array(n).fill(0);for(const a of R6)for(const b of R6)F[(a+b)%n]++;
 let o=card()+box(14,14,292,92,'#e3eff6')+(M.k?tx(158,68,`${M.a}＋${M.b}＝${M.a+M.b} 進む`,INK,20,'start'):tx(158,68,M.go?'……':'タップで振る',M.go?SB:HT,19,'start'))+hot(14,14,292,92);
 const P=Array.from({length:n},(_,i)=>at(i));o+=`<path d="M${P.map(p=>p.map(f1).join(' ')).join('L')}Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
 P.forEach((p,i)=>{const q=P[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],an=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;o+=`<path d="M-7 -9L9 0L-7 9Z" fill="${GY}" transform="translate(${f1(m[0])} ${f1(m[1])}) rotate(${f1(an)})"/>`});
 P.forEach((p,i)=>{const on=i===M.s,[lx,ly]=at(i,n,142);o+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${on?13:9}" fill="${CL[i]}" stroke="#fff" stroke-width="3"/>`+`<circle cx="${f1(lx)}" cy="${f1(ly)}" r="21" fill="${on?CL[i]:PA[i]}" stroke="${CL[i]}" stroke-width="3"/>`+tn(lx,ly,NM[i],on?'#fff':CL[i],23)});
 // 点P。頂点から頂点へはねて進む
 {const i=Math.floor(M.w),u=M.w-i,p=P[i%n],q=P[(i+1)%n],e=sm(u),x=mix(p[0],q[0],e),y=mix(p[1],q[1],e)-Math.sin(Math.PI*u)*18;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="#ffd21f" stroke="${INK}" stroke-width="3.5"/>`+tn(x,y,'P',INK,18);if(M.k)o+=tx(160,282,M.k===2?`${NM[(M.a+M.b)%n]}に止まった`:`${Math.floor(M.w+.02)}`,M.k===2?CL[(M.a+M.b)%n]:SB,M.k===2?(n===3?17:21):34)}
 o+=tx(x0+126,24,'小さいさいころの目',BC,16)+`<g transform="translate(${x0-44} ${y0+126}) rotate(-90)"></g>`+grid(x0,y0,C,(a,b)=>{const v=(a+b)%n;return v===M.s?[PA[v],NM[v],CL[v],24]:['#fff',NM[v],'#9fb0ba',18]},.5);if(M.k===2)o+=ring(x0,y0,C,M.a,M.b);
 // 頂点ごとのマスの数
 o+=tx(x0+126,y0+280,'止まるマスの数',SB,16);const w=252/n;F.forEach((v,i)=>{const on=i===M.s,x=x0+i*w;o+=box(x+3,y0+290,w-6,62,on?CL[i]:PA[i],CL[i],9,2.5)+tn(x+w/2,y0+307,NM[i],on?'#fff':CL[i],18)+tn(x+w/2,y0+333,v,on?'#fff':INK,24)});
 $('kkj1').children[0].innerHTML=o;setv('kkjn',n);$('kkjno').textContent=FN[n];$('kkjgo').disabled=!!M.go||M.k===1;
 put('kkjk',`<span>頂点${NM[M.s]}に止まるのは <b>${F[M.s]}通り</b></span><br><span>確率 ${pH(F[M.s],36)}</span>`);
 const same=F.every(v=>v===F[0]),mx=Math.max(...F),S=[];for(let v=2;v<=12;v++)if(v%n===M.s)S.push(v);const li=`${NM[M.s]}に止まるのは、目の和が<b>${S.join('、')}</b>のときです。`;
 stk('kkjsay',[`${li}どの頂点も${F[0]}通りずつなので、止まりやすさは<b>同じ</b>です。頂点をタップすると、ほかの頂点も調べられます。`,`${li}いちばん止まりやすいのは<b>${F.flatMap((v,i)=>v===mx?[NM[i]]:[]).join('、')}</b>（${mx}通り）です。頂点をタップすると、ほかの頂点も調べられます。`],same?0:1)};
const clr=()=>{M.go=0;M.w=0;M.k=0;TR.set([M.a,M.b])},roll1=()=>{if(M.go||M.k===1)return;M.w=0;M.k=0;M.a=d6();M.b=d6();M.go=1;TR.go([M.a,M.b],1.05)};tap('kkj1',p=>{if(inb(p,14,14,292,92))return roll1();for(let i=0;i<M.n;i++){const[a,b]=at(i,M.n,130);if(Math.hypot(a-p.x,b-p.y)<42){M.s=i;return}}if(p.x>x0&&p.x<x0+252){if(p.y>y0+286)M.s=clamp(Math.floor((p.x-x0)/(252/M.n)),0,M.n-1);else if(p.y>y0&&p.y<y0+252)M.s=(Math.floor((p.x-x0)/C)+Math.floor((p.y-y0)/C)+2)%M.n}});$('kkj1').style.cursor='pointer';
inp('kkjn',v=>{if(v===M.n)return;M.n=v;if(M.s>=v)M.s=0;clr()});$('kkjgo').onclick=roll1;animate($('kkj1'),step);
parts.dicewalk={get:()=>({n:M.n,s:M.s}),start:d=>{if(d){M.n=d.n;M.s=d.s}M.a=M.b=1;clr();M.key='';setv('kkjn',M.n,1);step(0)}};
}

/* ---- 11. さいころと座標 ---- */
{
const SL=[-2,-1,1,2],K0=[8,7,0,0],M={m:1,k:7,a:1,b:1,go:0,last:false,key:'',tn:-1},g=glide(),TR=tray(0,[{x:488,y:112,s:20},{x:568,y:114,s:14}],135),U=50,OX=52,OY=406,X=v=>OX+v*U,Y=v=>OY-v*U,sg=v=>v<0?'−'+-v:''+v;
const eq=()=>{const m=SL[M.m];return`y＝${m===1?'':m===-1?'−':sg(m)}x${M.k?(M.k>0?'＋':'−')+Math.abs(M.k):''}`};
$('kkl1').innerHTML='<defs><clipPath id="kklcp"><rect x="46" y="48" width="362" height="366"/></clipPath></defs><g></g><path id="kklhit" class="grab" stroke="transparent" stroke-width="54" fill="none" clip-path="url(#kklcp)"/><g style="pointer-events:none"></g>';let off=0;
const step=dt=>{TR.step(dt);if(TR.n!==M.tn){M.tn=TR.n;$('kkl1').children[3].innerHTML=TR.draw()}if(M.go&&!TR.busy()){M.go=0;M.last=true}const m=SL[M.m],k=[g.step({m,k:M.k},dt),M.m,M.k,M.go,M.a,M.b,M.last].join();if(k===M.key)return;M.key=k;const V=g.V,mm=V.m,kk=V.k,on=(a,b)=>b===m*a+M.k,L=[];for(const a of R6)for(const b of R6)if(on(a,b))L.push([a,b]);
 let o=card();for(let i=1;i<=7;i++)o+=ln(X(i),Y(0),X(i),Y(7.1),'#d3dfe6',1.5)+ln(X(0),Y(i),X(7.1),Y(i),'#d3dfe6',1.5);o+=ln(X(-.3),OY,X(7.25),OY,INK,3)+ln(OX,Y(-.3),OX,Y(7.25),INK,3)+`<path d="M${X(7.45)} ${OY}l-13 -7v14ZM${OX} ${Y(7.45)}l-7 13h14Z" fill="${INK}"/>`+tx(X(7.3),OY+26,'x',INK,20)+tx(OX-20,Y(7.2),'y',INK,20)+tx(OX-14,OY+22,'O',INK,17);
 const x1=-1,x2=8;const pa=`M${f1(X(x1))} ${f1(Y(mm*x1+kk))}L${f1(X(x2))} ${f1(Y(mm*x2+kk))}`;o+=`<path d="${pa}" stroke="${BC}" stroke-width="5" clip-path="url(#kklcp)"/>`;$('kklhit').setAttribute('d',pa);
 for(let i=1;i<=6;i++)o+=tx(X(i),OY+25,i,INK,17)+tx(OX-16,Y(i)+6,i,INK,17);
 for(const a of R6)for(const b of R6){const h=on(a,b);o+=`<circle cx="${X(a)}" cy="${Y(b)}" r="${h?11:6.5}" fill="${h?OR:'#8a9aa3'}" stroke="#fff" stroke-width="2.5"/>`}
 if(M.last&&!M.go)o+=ln(X(M.a),OY,X(M.a),Y(M.b),RC,3,'stroke-dasharray="4 7"')+ln(OX,Y(M.b),X(M.a),Y(M.b),RC,3,'stroke-dasharray="4 7"')+`<circle cx="${X(M.a)}" cy="${Y(M.b)}" r="17" fill="none" stroke="${RC}" stroke-width="4.5"/>`;
 // 右：さいころと、点の座標
 o+=box(446,24,160,196,'#e3eff6')+tx(526,46,M.go?'':'タップで振る',HT,16)+tx(486,154,'大　a',RC,17)+tx(566,154,'小　b',BC,17)+(M.last&&!M.go?tx(526,184,`点(${M.a}, ${M.b})`,INK,22)+tx(526,209,on(M.a,M.b)?'直線の上！':'直線の上にない',on(M.a,M.b)?'#a84500':SB,17):tx(526,192,'点(a, b)',SB,20))+hot(446,24,160,196);
 o+=box(446,240,160,80,'#fff',BC)+tx(526,268,'直線の式',BC,16)+tx(526,302,eq(),BC,23)+box(446,340,160,80,'#fff',OR)+tx(526,368,'直線の上の点','#a84500',16)+tx(526,404,`${L.length}個`,'#a84500',27);
 $('kkl1').children[1].innerHTML=o;for(let i=0;i<4;i++)press($('kklm'+i),i===M.m);setv('kklk',M.k);$('kklko').textContent=sg(M.k);$('kklgo').disabled=!!M.go;
 put('kklkk',`<span>直線 ${eq()} の上にある確率</span><br><span>${pH(L.length,36)}</span>`);
 const ls=L.map(p=>`(${p[0]}, ${p[1]})`).join('、');stk('kklsay',[`あてはまるのは ${ls}。x に a、y に b を代入して、<b>b＝${eq().slice(2).replace('x','a')}</b> が成り立つ目の組をさがします。`,`この直線は b＝−a＋${M.k}、つまり <b>a＋b＝${M.k}</b> を表します。「目の和が${M.k}」と同じことです。あてはまるのは ${ls}。`,'この直線の上には、点が1つもありません。だから、確率は<b>0</b>です。'],!L.length?2:M.m===1?1:0)};
dragOn('kkl1','kklhit',p=>{const v=clamp((OY-p.y)/U-SL[M.m]*(p.x-OX)/U+off,-6,14);g.hold('k',v);M.k=Math.round(v)||0;setv('kklk',v,1)},p=>off=M.k-((OY-p.y)/U-SL[M.m]*(p.x-OX)/U),()=>{g.free('k');setv('kklk',M.k,1)});
for(let i=0;i<4;i++)$('kklm'+i).onclick=()=>{if(M.m===i)return;M.m=i;M.k=K0[i];setv('kklk',M.k,1)};inp('kklk',v=>M.k=v||0,g.live('k'));const roll1=()=>{if(M.go)return;M.a=d6();M.b=d6();M.last=false;M.go=1;TR.go([M.a,M.b],1.1)};$('kklgo').onclick=roll1;tap('kkl1',p=>{if(inb(p,446,24,160,196))roll1()});animate($('kkl1'),step);
parts.dicecoord={get:()=>({m:M.m,k:M.k}),start:d=>{if(d){M.m=d.m;M.k=d.k}M.a=M.b=1;M.go=0;TR.set([1,1]);M.last=false;g.clear();M.key='';setv('kklk',M.k,1);step(0)}};
}

/* ---- 12. 3つのドア ---- */
{
// ph：0 選ぶ、1 司会者が開けた（変えるか決める）、2 結果。s は選んだドア、e は残ったもう1つのドア
const M={n:3,z:0,s:-1,e:-1,ph:0,f:-1,S:[0,0],W:[0,0],left:0,rate:0,acc:0,why:false,q:0,key:''},g=glide();
const deal=()=>{M.z=rnd(M.n);M.s=M.e=M.f=-1;M.ph=0},add=()=>{for(const i of[0,1]){M.S[i]++;const hit=rnd(M.n)===rnd(M.n);if(i?!hit:hit)M.W[i]++}};
const gift=(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><rect x="-26" y="-16" width="52" height="40" rx="3" fill="${RC}"/><rect x="-31" y="-28" width="62" height="15" rx="3" fill="#e2495b"/><rect x="-6" y="-28" width="12" height="52" fill="#ffd21f"/><path d="M0 -28C-26 -52 -30 -24 0 -28C26 -52 30 -24 0 -28Z" fill="none" stroke="#e0a800" stroke-width="6" stroke-linejoin="round"/></g>`;
const step=dt=>{burst(M,dt,add);M.q=M.why?(calm?4:Math.min(4,M.q+dt*1.25)):0;const n=M.n,w=Math.min(150,576/n*.84),h=Math.min(196,w*1.75),pt=(620-32)/n,cx=i=>16+pt*(i+.5),T={};for(let i=0;i<n;i++)T['o'+i]=M.ph===2||M.ph===1&&i!==M.s&&i!==M.e?1:0;for(const i of[0,1])T['b'+i]=M.S[i]?M.W[i]/M.S[i]:0;
 const k=[g.step(T,dt),n,M.z,M.s,M.e,M.ph,M.f,M.S,M.W,M.left>0,M.why,M.q.toFixed(2),M.q%1===0].join();if(k===M.key)return;M.key=k;const V=g.V,by=262;let o=card();
 if(M.why)o+=reason(n);else{o+=box(14,14,592,274,'#e3eff6')+ln(22,by,598,by,'#a9bcc7',5);
 o+=tx(310,44,M.ph===0?'ドアを1つタップしてね':M.ph===1?'残りは2枚。どちらを開ける？':M.f===M.z?'当たり！（タップでもう一度）':'はずれ…（タップでもう一度）',M.ph===2&&M.f===M.z?RC:INK,22);
 for(let i=0;i<n;i++){const x=cx(i),y=by-h,p=V['o'+i],me=i===(M.ph===2?M.f:M.s);
  o+=`<rect x="${f1(x-w/2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${p>.02?'#fff':'#56809a'}" stroke="${me?OR:INK}" stroke-width="${me?7:3.5}"/>`;
  if(p>.02)o+=i===M.z?gift(x,by-h*.3,w/86):tn(x,by-h*.45,n>6?'×':'はずれ',GY,n>6?26:Math.min(24,w*.25));
  if(p<.98){const q=w*(1-p);o+=`<rect x="${f1(x-w/2)}" y="${f1(y)}" width="${f1(q)}" height="${f1(h)}" fill="#6fa3bf" stroke="${me&&p<.02?OR:INK}" stroke-width="${me&&p<.02?7:3}"/>`+(p<.5?`<circle cx="${f1(x-w/2+q*.84)}" cy="${f1(by-h*.46)}" r="${f1(Math.min(6,w*.06))}" fill="#ffd21f" stroke="${INK}" stroke-width="2"/>`+tn(x-w/2+q/2,by-h*.72,i+1,'#fff',Math.min(38,w*.42)*(1-p)):'')}
  if(me)o+=tx(x,by+21,n>6?'選択':'あなたのドア','#b04f00',16)}
 // 当たった割合
 o+=tx(24,314,'当たった割合',SB,17,'start');['変えない','変える'].forEach((t,i)=>{const y=346+i*56,N=M.S[i],v=V['b'+i],c=i?'#f7b78a':'#a9d5ef';o+=tx(24,y+7,t,INK,20,'start')+box(122,y-19,330,38,'#e2eaef','none',8)+(v>.005?`<rect x="122" y="${y-19}" width="${f1(330*v)}" height="38" rx="8" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`:'')+tx(604,y+7,N?`${N}回中${M.W[i]}回`:'0回',INK,18,'end')+(N?tx(134,y+7,pc(M.W[i]/N),INK,19,'start'):'')});}
 $('kkm1').innerHTML=o;$('kkms').disabled=$('kkmc').disabled=M.why||M.ph!==1;$('kkmre').disabled=M.why||M.ph!==2;$('kkmau').disabled=M.left>0||M.S[1]>=5000;setv('kkmn',n);$('kkmno').textContent=n+'枚';press($('kkmw'),M.why);$('kkmw').textContent=M.why?'ゲームにもどる':'理由を絵で見る';$('kkm1').style.cursor=M.why?'':'pointer';
 const vl=(i,a)=>M.why?frH(a,n):`<b>${M.S[i]?pc(M.W[i]/M.S[i]):'？'}</b>`;put('kkmk',`<span>変えない ${vl(0,1)}</span>　<span>変える ${vl(1,n-1)}</span>`);
 const tot=M.S[0]+M.S[1],go=n===3?'ドアを10枚にすると、もっと分かりやすくなります。':'';
 stk('kkmsay',['残りが2枚なら、変えても変えなくても当たる確率は同じかな？ 予想してから、何回か試してみよう。',`${n>3?`司会者は、はずれのドアを${n-2}枚開けます。`:'司会者は、はずれのドアを1枚開けます。'}「変えない」と「変える」の割合に、差は出ているかな？ 自動でも試してみよう。`,`変えないで当たるのは、最初に当たりを選んでいた<b>1通り</b>だけです。最初にはずれを選んでいた${n-1}通りでは、司会者がほかのはずれを開けるので、<b>残ったドアが必ず当たり</b>になります。${go}`],M.why?2:tot||M.ph?1:0)};
// 理由の絵。ドア1を選んだとして、当たりがドア1〜n のどこにあるかで場合分けする。q：1 で司会者が開け、2 から結果が出る
const reason=n=>{const q=M.q,y0=78,H=300/n,pt=290/n,w=Math.min(56,pt*.76),h=Math.min(H*.82,w*1.6),op1=sm(clamp(q-1,0,1));let o=tx(20,32,'あなたがドア1を選んだとき',INK,20,'start')+tx(76,64,'当たりの場所',SB,16)+tx(286,64,q<1?'当たりは、どこかに1つ':q<2?'司会者がはずれを開ける':'残りは2枚',HT,16)+tx(468,64,'変えない',BC,18)+tx(560,64,'変える','#a84500',18);
 for(let i=0;i<n;i++){const y=y0+H*i,m=y+H/2,rest=i?i:1,p=clamp((q-2)*2-i/n,0,1);o+=box(14,y+1.5,592,H-3,i?'#fff':'#eef4f8',LN,8,1.5)+tn(76,m,'ドア'+(i+1),INK,Math.min(20,H*.62));
  for(let j=0;j<n;j++){const x=140+pt*(j+.5),yy=m-h/2,io=j&&j!==rest,win=j===i,me=!j;o+=`<rect x="${f1(x-w/2)}" y="${f1(yy)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="${io&&op1>.5?'#fff':'#a9c6d6'}" stroke="${me?OR:INK}" stroke-width="${me?4:2}"/>`+(io&&op1>.02?tn(x,m,'×',GY,Math.min(28,w*.8)*op1):'')+(win?gift(x,m+w*.04,w/78):'')}
  const mark=(x,ok)=>ok?`<circle cx="${x}" cy="${f1(m)}" r="${f1(Math.min(17,H*.34))}" fill="none" stroke="${RC}" stroke-width="${H<40?4:5.5}"/>`:tn(x,m,'×',GY,Math.min(38,H*.8));o+=op(p,mark(468,!i)+mark(560,!!i))}
 return o+op(clamp((q-3)*2,0,1),tx(280,420,'当たる確率',INK,20,'end').replace('text-anchor="end"','text-anchor="middle"')+frS(468,413,1,n,BC,23)+frS(560,413,n-1,n,'#a84500',23))};
const open=i=>{M.s=i;const R=[...Array(M.n).keys()].filter(q=>q!==i);M.e=i===M.z?R[rnd(R.length)]:M.z;M.ph=1},fin=c=>{if(M.ph!==1)return;M.f=c?M.e:M.s;M.S[c]++;if(M.f===M.z)M.W[c]++;M.ph=2},clr=()=>{M.S=[0,0];M.W=[0,0];M.left=0;deal()};
tap('kkm1',p=>{if(M.why||p.y<50||p.y>290)return;const i=clamp(Math.floor((p.x-16)/(588/M.n)),0,M.n-1);if(M.ph===0)open(i);else if(M.ph===1){if(i===M.s)fin(0);else if(i===M.e)fin(1)}else if(M.ph===2)deal()});$('kkms').onclick=()=>fin(0);$('kkmc').onclick=()=>fin(1);$('kkmre').onclick=deal;$('kkmau').onclick=()=>{M.why=false;M.left=100;M.rate=80;M.acc=0};$('kkmw').onclick=()=>M.why=!M.why;inp('kkmn',v=>{if(v!==M.n){M.n=v;g.clear();clr()}});animate($('kkm1'),step);
parts.doors3={get:()=>({n:M.n,why:M.why}),start:d=>{if(d){M.n=d.n;M.why=d.why}clr();g.clear();M.key='';setv('kkmn',M.n,1);step(0)}};
}
}
