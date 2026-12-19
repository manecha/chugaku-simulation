// 理科：化学変化とイオン
// イオンの見た目　[元素記号, 電気, 色]
const ION={H:['H','+','#cf2438'],OH:['OH','−','#1f6fd0'],Na:['Na','+','#7a48c9'],Cl:['Cl','−','#23824a'],Cu:['Cu','2+','#0f7f9c'],Zn:['Zn','2+','#5d6b76'],Mg:['Mg','2+','#a85f00'],SO:['SO4','2−','#7d6500'],Ba:['Ba','2+','#a03d92']};
const ATOM={Cu:'#b5562b',Zn:'#8794a0',Mg:'#b9bec4',Cl:'#8fcf9f',H:'#f3b3ba'},INK='#233b47',EC='#ffd21f';
const cMix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
// 化学式の文字。^2+^ は右上、数字だけの _4_ は右下に小さく書く
function fm(s){let y=0,o='';for(const p of s.split(/(\^[^^]+\^|_[^_]+_)/)){if(!p)continue;const c=p[0],to=c==='^'?-.42:c==='_'?.22:0;o+=`<tspan dy="${(to-y).toFixed(2)}em"${to?' style="font-size:1em"':''}>${to?`<tspan style="font-size:.68em">${p.slice(1,-1)}</tspan>`:p}</tspan>`;y=to}return o}
const hm2=s=>s.replace(/\^([^^]+)\^/g,'<sup>$1</sup>').replace(/_([^_]+)_/g,'<sub>$1</sub>'); // ページの文章用
const dkT=(x,y,s,z=16,a='middle',o='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="dk" style="font-size:${z}px;${o}">${s}</text>`;
const ionG=(k,x,y,r=17,op=1)=>{const[n,q,c]=ION[k],z=r*(k==='SO'?.66:n.length>1?.8:.95);return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${op}"><circle r="${r}" fill="${c}" stroke="#fff" stroke-width="1.5"/><text y="${z*.36}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:${z}px">${fm(n.replace('4','_4_')+`^${q}^`)}</text></g>`};
const atomG=(n,x,y,r=12,op=1)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${op}"><circle r="${r}" fill="${ATOM[n]}" stroke="#fff" stroke-width="1.2"/><text y="${r*.33}" text-anchor="middle" style="fill:${n==='Cu'?'#fff':INK};font-weight:900;font-size:${r*.95}px">${n}</text></g>`;
const molG=(n,x,y,r=12)=>atomG(n,x-r*.8,y,r)+atomG(n,x+r*.8,y,r);
const eG=(x,y,r=8)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${EC}" stroke="${INK}" stroke-width="${r>10?2.5:1.8}"/><path d="M${(x-r*.5).toFixed(1)} ${y.toFixed(1)}h${r}" stroke="${INK}" stroke-width="${r>10?3.5:2.4}"/>`;
const card=(title,fill='#f3f8fa')=>`<rect width="520" height="430" rx="18" fill="${fill}"/>${dkT(16,28,title,17,'start')}`;
// 折れ線の上を、電子の列が動く
const flowE=(P,ph,gap=34)=>{let L=0,o='';const S=P.slice(1).map((p,i)=>{const d=Math.hypot(p[0]-P[i][0],p[1]-P[i][1]);L+=d;return d});for(let s=((ph%gap)+gap)%gap;s<L;s+=gap){let u=s,i=0;while(u>S[i])u-=S[i++];const k=u/S[i];o+=eG(P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k)}return o};
const wireP=P=>`<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#5c6f7a" stroke-width="6" stroke-linejoin="round"/>`;
// 式を絵で表す。'i:Cu' イオン、'a:Cu' 原子、'm:Cl' 分子、'e' 電子、ほかは記号
const picEq=(cx,y,T)=>{const w=t=>t==='e'?32:t[1]===':'?(t[0]==='m'?76:54):34;let x=cx-T.reduce((s,t)=>s+w(t),0)/2,o='';for(const t of T){const c=x+w(t)/2;o+=t==='e'?eG(c,y,13):t[1]===':'?(t[0]==='i'?ionG(t.slice(2),c,y,24):t[0]==='a'?atomG(t.slice(2),c,y,22):molG(t.slice(2),c,y,19)):dkT(c,y+9,t,26);x+=w(t)}return o};
// 水の中を動く粒
const ga=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
function swim(L,dt,box,force){const s=(calm?10:44)*Math.sqrt(dt);
 for(const p of L){const b=box(p),f=force?.(p)||[0,0];p.vx+=(f[0]-p.vx)*2*dt+ga()*s;p.vy+=(f[1]-p.vy)*2*dt+ga()*s;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!b)continue;
  if(p.x<b[0]+p.r){p.x+=(b[0]+p.r-p.x)*Math.min(1,dt*14);p.vx=Math.abs(p.vx)}if(p.x>b[2]-p.r){p.x+=(b[2]-p.r-p.x)*Math.min(1,dt*14);p.vx=-Math.abs(p.vx)}
  if(p.y<b[1]+p.r){p.y+=(b[1]+p.r-p.y)*Math.min(1,dt*14);p.vy=Math.abs(p.vy)}if(p.y>b[3]-p.r){p.y+=(b[3]-p.r-p.y)*Math.min(1,dt*14);p.vy=-Math.abs(p.vy)}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const p=L[i],q=L[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,m=p.r+q.r+1-d;if(m>0){const u=m/d*Math.min(.5,dt*7);p.x-=dx*u;p.y-=dy*u;q.x+=dx*u;q.y+=dy*u}}}
const mk=(k,x,y,o)=>({k,x,y,vx:ga()*12,vy:ga()*12,r:k==='SO'?18:16,...o});
// 重ならないように、四角の中へ散らす
const scatter=(ks,[a,b,c,d])=>{const L=[];for(const k of ks){let best,bd=-1;for(let n=0;n<14;n++){const x=a+20+Math.random()*(c-a-40),y=b+20+Math.random()*(d-b-40),m=Math.min(999,...L.map(p=>Math.hypot(p.x-x,p.y-y)));if(m>bd){bd=m;best=[x,y]}}L.push(mk(k,...best))}return L};
const rep=(k,n)=>Array(n).fill(k),cnt=(L,k)=>L.filter(p=>p.k===k).length;
const near=(L,f)=>L.reduce((m,p)=>{const d=f(p);return d<m[1]?[p,d]:m},[null,1e9]);

// 電極 X へ引き寄せる。電極の下に入りこんだ粒は、横へ出してから上げる
const pull=(p,X,v)=>{const d=X-p.x,a=Math.abs(d),s=Math.sign(d)||1;return p.y>345?[a<34?-s*40:s*v*.5,-45]:[a>30?s*v:s*12,0]};

/* ---- 1. 原子のつくりとイオン ---- */
{
// [記号, 名前, 中性子の数, イオンの電気, イオンの名前]
const EL=[,['H','水素',0,1,'水素イオン'],['He','ヘリウム',2],['Li','リチウム',4,1,'リチウムイオン'],['Be','ベリリウム',5,2,'ベリリウムイオン'],['B','ホウ素',6],['C','炭素',6],['N','窒素',7],['O','酸素',8,-2,'酸化物イオン'],['F','フッ素',10,-1,'フッ化物イオン'],['Ne','ネオン',10],['Na','ナトリウム',12,1,'ナトリウムイオン'],['Mg','マグネシウム',12,2,'マグネシウムイオン'],['Al','アルミニウム',14,3,'アルミニウムイオン'],['Si','ケイ素',14],['P','リン',16],['S','硫黄',16,-2,'硫化物イオン'],['Cl','塩素',18,-1,'塩化物イオン'],['Ar','アルゴン',22],['K','カリウム',20,1,'カリウムイオン'],['Ca','カルシウム',20,2,'カルシウムイオン']];
const M={p:11,n:12,e:11,rot:0,E:[],fly:[]},X=260,Y=226,CAP=[2,8,8,2],RS=[84,122,160,194],PR=[1,2,6,8,11,12,17,20];
const sup=q=>q?`^${Math.abs(q)>1?Math.abs(q):''}${q>0?'+':'−'}^`:'';
$('xa1').innerHTML='<g id="xag"></g><rect width="520" height="430" fill="transparent"/>';
$('xapre').innerHTML=PR.map(z=>`<button data-z="${z}">${EL[z][0]}<br><small>${EL[z][1]}</small></button>`).join('');
const seat=i=>{let s=0;while(i>=CAP[s])i-=CAP[s++];const left=M.e-CAP.slice(0,s).reduce((a,b)=>a+b,0);return[RS[s],360*i/Math.min(CAP[s],left)+s*40-90]};
const set=(p,n,e)=>{M.p=p;M.n=n;while(M.E.length>e)drop(M.E.length-1);while(M.E.length<e)M.E.push({r:330,d:Math.random()*360});M.e=e;lab()};
const drop=i=>{const q=M.E.splice(i,1)[0];M.fly.push({...q,life:1})};
const ion=()=>{const el=EL[M.p];return el[3]?M.p-el[3]:null};
const lab=()=>{const el=EL[M.p],q=M.p-M.e,o=q===0?el[1]+'原子':q===el[3]?el[4]:'';
 setv('xap',M.p,1);setv('xan',M.n,1);setv('xae',M.e,1);$('xapo').textContent=M.p+'個';$('xano').textContent=M.n+'個';$('xaeo').textContent=M.e+'個';
 all('#xapre button').forEach(b=>press(b,+b.dataset.z===M.p));$('xaion').disabled=ion()===null;$('xaion').textContent=q===0||ion()===null?'イオンにする':'原子に戻す';
 let g=card('＋と−の電気をくらべる'),mx=Math.max(M.p,M.e);
 for(let i=0;i<mx;i++){const x=42+(i%10)*48.5,y=62+(i>9?112:0),a=i<M.p,b=i<M.e;g+=`<rect x="${x-21}" y="${y-20}" width="42" height="84" rx="12" fill="${a&&b?'#e6ecef':'#fff0b8'}" stroke="${a&&b?'none':'#f0a400'}" stroke-width="3"/>`+(a?`<circle cx="${x}" cy="${y}" r="13" fill="#cf2438"/><path d="M${x-7} ${y}h14M${x} ${y-7}v14" stroke="#fff" stroke-width="3.5"/>`:'')+(b?eG(x,y+42,13):'')}
 g+=dkT(260,290,q===0?'＋と−が同じ数なので、全体では電気を帯びない':`${q>0?'＋':'−'}が${Math.abs(q)}個多いので、全体では${q>0?'＋':'−'}の電気を帯びる`,18);
 g+=dkT(150,362,fm(el[0]+sup(q)),58)+dkT(350,352,o||'中学では出てこない形',o.length>8?19:22)+dkT(150,398,q>0?'陽イオン':q<0?'陰イオン':'原子',17);
 if(o&&q)g+=dkT(350,390,fm(q>0?`${el[0]} → ${el[0]}${sup(q)} ＋ ${q>1?q:''}e^−^`:`${el[0]} ＋ ${q<-1?-q:''}e^−^ → ${el[0]}${sup(q)}`),21);$('xa2').innerHTML=g;
 cells('xacell',[['陽子（＋）',M.p+'個'],['中性子',M.n+'個'],['電子（−）',M.e+'個'],['全体の電気',q?`${q>0?'＋':'−'}${Math.abs(q)}`:'0']]);
 put('xasay',q===0?`原子では、<b>陽子の数と電子の数が同じ</b>です。陽子の＋と電子の−が打ち消し合い、全体では電気を帯びません。${el[3]?`${el[1]}原子は、電子を${Math.abs(el[3])}個${el[3]>0?'失う':'受け取る'}とイオンになります。`:''}`:q>0?`電子を<b>失う</b>と、＋の電気が多くなり<b>陽イオン</b>になります。陽子の数は変わりません。`:`電子を<b>受け取る</b>と、−の電気が多くなり<b>陰イオン</b>になります。陽子の数は変わりません。`)};
const step=dt=>{M.rot+=calm?0:dt*9;let o=card('原子のつくり（模型）');const shells=M.e>18?4:M.e>10?3:M.e>2?2:1,base=M.p>18?4:M.p>10?3:M.p>2?2:1;
 for(let i=0;i<Math.max(shells,base);i++)o+=`<circle cx="${X}" cy="${Y}" r="${RS[i]}" fill="none" stroke="#b9cbd5" stroke-width="2" stroke-dasharray="${i<shells?'':'3 7'}"/>`;
 const N=M.p+M.n;let np=0;for(let i=0;i<N;i++){const isP=Math.floor((i+1)*M.p/N)>np;if(isP)np++;const r=N===1?0:8.6*Math.sqrt(i+.5),a=i*137.5,x=X+r*cosD(a),y=Y+r*sinD(a);o+=`<circle cx="${x}" cy="${y}" r="9" fill="${isP?'#cf2438':'#a9b4bb'}" stroke="#fff" stroke-width="1.2"/>`+(isP?`<path d="M${x-4.5} ${y}h9M${x} ${y-4.5}v9" stroke="#fff" stroke-width="2.2"/>`:'')}
 M.E.forEach((q,i)=>{const[r,d]=seat(i);q.r=ease(q.r,r,dt,5);q.d+=near180(d-q.d)*(1-Math.exp(-dt*5));q.x=X+q.r*cosD(q.d+M.rot);q.y=Y+q.r*sinD(q.d+M.rot);o+=eG(q.x,q.y,11)});
 M.fly=M.fly.filter(q=>q.life>0);for(const q of M.fly){q.life-=dt;q.r+=dt*260;o+=`<g opacity="${clamp(q.life*1.6,0,1)}">${eG(X+q.r*cosD(q.d+M.rot),Y+q.r*sinD(q.d+M.rot),11)}</g>`}
 o+=`<circle cx="26" cy="366" r="9" fill="#cf2438"/>`+dkT(42,372,'陽子',15,'start')+`<circle cx="26" cy="390" r="9" fill="#a9b4bb"/>`+dkT(42,396,'中性子',15,'start')+eG(26,414,9)+dkT(42,420,'電子',15,'start')+dkT(504,418,EL[M.p][0],44,'end');$('xag').innerHTML=o};
$('xapre').onclick=e=>{const b=e.target.closest('button');if(b){const z=+b.dataset.z;set(z,EL[z][2],z)}};
$('xaion').onclick=()=>set(M.p,M.n,M.p===M.e?ion():M.p);$('xam').onclick=()=>{if(M.e>0)set(M.p,M.n,M.e-1)};$('xapl').onclick=()=>{if(M.e<20)set(M.p,M.n,M.e+1)};
inp('xap',v=>set(v,EL[v][2],v));inp('xan',v=>set(M.p,v,M.e));inp('xae',v=>set(M.p,M.n,v));
$('xa1').addEventListener('click',e=>{const p=svgPt($('xa1'),e),[q,d]=near(M.E,c=>Math.hypot(c.x-p.x,c.y-p.y));if(q&&d<28){drop(M.E.indexOf(q));set(M.p,M.n,M.E.length)}});
animate($('xa1'),step);
parts.atom={get:()=>({P:M.p,N:M.n,E:M.e}),start:d=>{if(d){M.E=[];M.fly=[];set(d.P,d.N,d.E)}else set(M.p,M.n,M.e);M.fly=[];M.E.forEach((q,i)=>[q.r,q.d]=seat(i));step(0)}};
}

/* ---- 2. 電解質と電気分解 ---- */
{
const SOL={cucl:['塩化銅水溶液','Cu',2],hcl:['塩酸','H',1],sugar:['砂糖水'],water:['精製水']};
const M={sol:'cucl',on:false,v:2,n:8,L:[],dep:[],bub:[],wait:[null,null],q:[0,0],cd:[0,0],i:0,ph:0,out:[0,0],key:''};
const XC=129,XA=391,TOP=196,BOT=396,B=[64,TOP,456,BOT];
const build=()=>{const s=SOL[M.sol],n=M.n;M.L=s[1]?scatter([...rep(s[1],s[2]===2?n:2*n),...rep('Cl',2*n)],B):M.sol==='sugar'?scatter(rep('sugar',n),B):[];M.dep=[];M.bub=[];M.wait=[null,null];M.q=[0,0];M.cd=[0,0];M.out=[0,0];M.i=0;M.key=''};
const push=p=>{for(const x of[XC,XA])if(p.y<372+p.r&&!(M.i>.05&&(p.k==='Cl')===(x===XC))){const d=p.x-x,m=11+p.r-Math.abs(d);if(m>0)p.x+=(d<0?-1:1)*m}};
const gas=(s,n,p)=>{const w=M.wait[s];if(!w){M.wait[s]={n,x:p.x,y:p.y};return}M.wait[s]=null;M.out[s]++;M.bub.push({n,x:(w.x+p.x)/2<(s?XA:XC)?(s?XA:XC)-30:(s?XA:XC)+30,y:Math.max((w.y+p.y)/2,TOP+30),s:Math.random()*6})};
const step=dt=>{const s=SOL[M.sol],ok=!!s[1],left=ok?cnt(M.L,'Cl'):0,run=M.on&&ok&&left>0,V=[.6,1,1.7][M.v-1];
 M.i=ease(M.i,run?V*(.45+.55*left/(2*M.n)):0,dt,5);M.ph+=M.i*dt*70;
 swim(M.L,dt,()=>B,p=>{if(!run||p.k==='sugar')return[0,0];return pull(p,p.k==='Cl'?XA:XC,34*V)});M.L.forEach(push);
 if(run)for(const c of[0,1]){M.cd[c]-=dt;if(M.cd[c]>0||(c?M.q[1]>=M.q[0]+2:M.q[0]>M.q[1]))continue;const x=c?XA:XC,[p,d]=near(M.L.filter(p=>(p.k==='Cl')===!!c&&p.y<368),p=>Math.abs(p.x-x)-11-p.r);if(!p||d>4)continue;
  M.L.splice(M.L.indexOf(p),1);M.cd[c]=.34/V;if(c){M.q[1]++;gas(1,'Cl',p)}else if(s[1]==='Cu'){M.q[0]+=2;M.out[0]++;const sd=p.x<XC?-1:1,n=M.dep.filter(a=>a.s===sd).length;M.dep.push({s:sd,x:XC+sd*18,y:356-(n%7)*22+(n>6?11:0)})}else{M.q[0]++;gas(0,'H',p)}}
 for(const b of M.bub){b.y-=dt*62;b.s+=dt*5}M.bub=M.bub.filter(b=>b.y>TOP+6);
 const fade=s[1]==='Cu'?cnt(M.L,'Cu')/10:0;let o=card(s[0])+`<rect x="60" y="${TOP}" width="400" height="${BOT-TOP+4}" fill="${cMix('#eaf6fb','#7fcfe6',clamp(fade,0,1))}"/><path d="M56 150V384Q56 404 76 404H444Q464 404 464 384V150" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
 const W1=[[214,62],[XC,62],[XC,118]],W2=[[XA,118],[XA,62],[306,62]];o+=wireP(W1)+wireP(W2);
 o+=`<g><circle cx="350" cy="62" r="${17+M.i*9}" fill="#ffd21f" opacity="${clamp(M.i*.5,0,.6)}"/><circle cx="350" cy="62" r="15" fill="${cMix('#ffffff','#ffd21f',clamp(M.i,0,1))}" stroke="${INK}" stroke-width="3"/><path d="M340 52l20 20m0 -20l-20 20" stroke="${INK}" stroke-width="2.5"/></g>`;
 o+=`<rect x="206" y="38" width="108" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(222,69,'−',22)+dkT(298,69,'＋',20)+dkT(260,58,'電源',15)+dkT(260,77,M.on?'入':'切',15);
 for(const[x,n,c]of[[XC,'陰極','#1f5fc4'],[XA,'陽極','#cf2438']])o+=`<rect x="${x-11}" y="112" width="22" height="260" rx="4" fill="#55636d"/><rect x="${x<260?x+18:x-72}" y="118" width="54" height="28" rx="14" fill="${c}"/><text x="${x<260?x+45:x-45}" y="138" text-anchor="middle" style="fill:#fff;font-size:16px">${n}</text>`;
 if(M.i>.03)o+=flowE(W1,M.ph)+flowE(W2,M.ph);
  for(const p of M.L)o+=p.k==='sugar'?`<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><path d="M-17 0L-9 -15H9L17 0L9 15H-9Z" fill="#fff" stroke="#9a7b4f" stroke-width="2.5"/>${dkT(0,5,'砂糖',12)}</g>`:ionG(p.k,p.x,p.y,p.r);
 for(const a of M.dep)o+=atomG('Cu',a.x,a.y,11);for(const w of M.wait)if(w)o+=atomG(w.n,w.x,w.y,12);
 for(const b of M.bub)o+=`<g><circle cx="${b.x+Math.sin(b.s)*4}" cy="${b.y}" r="22" fill="#fff" opacity=".75" stroke="#8aa0ac"/>${molG(b.n,b.x+Math.sin(b.s)*4,b.y,10)}</g>`;
 $('xe1').innerHTML=o;$('xepw').textContent=M.on?'電源を切る':'電源を入れる';press($('xepw'),M.on);
 const end=ok&&left===0&&M.q[0]===M.q[1],k=[M.sol,M.on,M.v,M.n,M.out,end,cnt(M.L,s[1]||''),left].join();if(k===M.key)return;M.key=k;
 for(const z in SOL)press($('xe_'+z),z===M.sol);$('xevo').textContent=['小さい','ふつう','大きい'][M.v-1];$('xeno').textContent=M.sol==='water'?'—':M.n<7?'うすい':M.n<9?'ふつう':'こい';setv('xev',M.v);setv('xen',M.n);$('xen').disabled=M.sol==='water';
 const cu=s[1]==='Cu';let g=card(ok?'電極で起こること':'電流が流れない理由');
 if(ok){g+=dkT(260,66,'陰極（電源の−につなぐ）',18,'middle','fill:#1f5fc4!important')+picEq(260,108,cu?['i:Cu','＋','e','e','→','a:Cu']:['i:H','i:H','＋','e','e','→','m:H'])+dkT(260,156,fm(cu?'Cu^2+^ ＋ 2e^−^ → Cu':'2H^+^ ＋ 2e^−^ → H_2_'),20);
  g+=`<path d="M40 176H480" stroke="#b9cbd5" stroke-width="2"/>`+dkT(260,206,'陽極（電源の＋につなぐ）',18,'middle','fill:#cf2438!important')+picEq(260,248,['i:Cl','i:Cl','→','m:Cl','＋','e','e'])+dkT(260,296,fm('2Cl^−^ → Cl_2_ ＋ 2e^−^'),20);
  g+=`<rect x="36" y="320" width="448" height="88" rx="14" fill="#fff6dc" stroke="#f0a400" stroke-width="2.5"/>`+dkT(260,349,'全体の化学反応式',16)+dkT(260,386,fm(cu?'CuCl_2_ → Cu ＋ Cl_2_':'2HCl → H_2_ ＋ Cl_2_'),27)}
 else g+=dkT(260,110,M.sol==='sugar'?'砂糖は、分子のまま水に散らばる':'精製水には、イオンがほとんどない',21)+dkT(260,150,'電気を帯びた粒（イオン）がないので、',18)+dkT(260,178,'電流を運ぶものがありません。',18)+dkT(260,252,'電解質',22,'middle','fill:#cf2438!important')+dkT(260,282,'とかすと電流が流れる：塩化銅、塩化水素、食塩',17)+dkT(260,334,'非電解質',22,'middle','fill:#1f5fc4!important')+dkT(260,364,'とかしても流れない：砂糖、エタノール',17);
 $('xe2').innerHTML=g;
 if(ok)cells('xecell',[[hm2(cu?'残りの Cu^2+^':'残りの H^+^'),cnt(M.L,s[1])+'個'],[hm2('残りの Cl^−^'),left+'個'],cu?['陰極に付いた銅',M.out[0]+'個']:['陰極の水素分子',M.out[0]+'個'],['陽極の塩素分子',M.out[1]+'個']]);else cells('xecell',[['イオン','0個'],['電流','流れない'],['陰極','変化なし'],['陽極','変化なし']]);
 put('xesay',!ok?(M.sol==='sugar'?'砂糖のように、水にとかしても電流が流れない物質を<b>非電解質</b>といいます。':'精製水は、電流がほとんど流れません。'):end?`とけていたイオンがなくなり、電流が流れなくなりました。${cu?'銅イオンが減ったので、<b>青色も消えて</b>います。':''}`:!M.on?`${cu?'塩化銅は、水にとけると銅イオンと塩化物イオンに':'塩化水素は、水にとけると水素イオンと塩化物イオンに'}<b>電離</b>します。電源を入れて、イオンの動く向きを見よう。`:`＋の${cu?'銅':'水素'}イオンは<b>陰極</b>へ、−の塩化物イオンは<b>陽極</b>へ動きます。${cu?'陰極には<b>赤かっ色の銅</b>が付き、陽極からは':'陰極からは<b>水素</b>、陽極からは'}<b>塩素</b>が発生します。`)};
for(const z in SOL)$('xe_'+z).onclick=()=>{M.sol=z;M.on=false;build()};
$('xepw').onclick=()=>{M.on=!M.on};$('xere').onclick=()=>{M.on=false;build()};inp('xev',v=>M.v=v);inp('xen',v=>{M.n=v;M.on=false;build()});
animate($('xe1'),step);
parts.elysis={get:()=>({sol:M.sol,on:M.on,v:M.v,num:M.n}),start:d=>{if(d){M.sol=d.sol;M.on=d.on;M.v=d.v;M.n=d.num}build();setv('xev',M.v,1);setv('xen',M.n,1);step(0)}};
}

/* ---- 3. 酸・アルカリとpH ---- */
{
const PH=['#d9203a','#e23a2e','#ea5a2a','#f07f28','#f5a52a','#f7cb3c','#cfd450','#7dbb57','#4ea878','#3590a0','#2f74b5','#3559ae','#42449f','#503892','#5c2f85'];
const phc=v=>{const i=Math.min(13,Math.floor(v));return cMix(PH[i],PH[i+1],v-i)};
const PAPER={ph:['pH試験紙','#9fcf7c','#e0402f','#3559ae'],blue:['青色リトマス紙','#8fa9dc','#e58a9b',null],red:['赤色リトマス紙','#eba3af',null,'#7f9bdc']};
const M={liq:'hcl',pap:'ph',on:false,dir:1,v:2,p:3,sp:3,L:[],key:'',k2:''},CX=260,YA=184,YB=308;
const build=()=>{M.L=[];const a=M.liq==='hcl'?['H','Cl']:['Na','OH'];for(let i=0;i<5;i++)for(const j of[0,1])M.L.push(mk(a[j],CX+(Math.random()-.5)*8,YA+14+i*23.5+j*9));M.ps=0;M.key=''};
const step=dt=>{const V=[.6,1,1.6][M.v-1],ac=M.liq==='hcl',key=ac?'H':'OH';
 for(const p of M.L){const c=p.k==='H'||p.k==='Na'?-1:1,tv=M.on?c*M.dir*26*V:(calm?0:ga()*14);p.vx+=(tv-p.vx)*Math.min(1,dt*3);p.x=clamp(p.x+p.vx*dt,M.on?104:CX-16,M.on?416:CX+16)}
 if(!M.on&&M.L.some(p=>Math.abs(p.x-CX)>17))for(const p of M.L)p.x=p.x0??p.x;else for(const p of M.L)p.x0=p.x;
 const xs=M.L.filter(p=>p.k===key).map(p=>p.x),xa=Math.min(CX-9,...xs.map(x=>x-14)),xb=Math.max(CX+9,...xs.map(x=>x+14)),[pn,base,acC,alC]=PAPER[M.pap],col=ac?acC:alC,L0=M.dir>0;
 let o=card(`${pn}に、${ac?'塩酸':'水酸化ナトリウム水溶液'}をしみこませた糸`)+`<rect x="34" y="154" width="452" height="190" rx="10" fill="#dcebf2" stroke="#9db3bf" stroke-width="2.5"/>`+dkT(260,338,'ガラス板（ろ紙と試験紙を、硝酸カリウム水溶液でしめらせておく）',13)+`<rect x="64" y="${YA-14}" width="392" height="${YB-YA+26}" fill="#fff" stroke="#cbd6dc"/><rect x="90" y="${YA}" width="340" height="${YB-YA}" fill="${base}"/>`;
 if(col)o+=`<rect x="${xa}" y="${YA}" width="${xb-xa}" height="${YB-YA}" rx="8" fill="${col}"/>`;
 o+=`<path d="M${CX} ${YA-14}V${YB+8}" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".85"/><path d="M${CX} ${YA-14}V${YB+8}" stroke="#9aa9b2" stroke-width="2" stroke-dasharray="5 4"/>`;
 const wl=[[226,84],[72,84],[72,YA+6]],wr=[[294,84],[448,84],[448,YA+6]];o+=wireP(wl)+wireP(wr)+`<rect x="206" y="60" width="108" height="48" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`+dkT(222,91,L0?'−':'＋',21)+dkT(298,91,L0?'＋':'−',21)+dkT(260,80,'電源',15)+dkT(260,99,M.on?'入':'切',15);
 for(const[x,q]of[[72,L0],[448,!L0]])o+=`<rect x="${x-13}" y="${YA-10}" width="26" height="${YB-YA+18}" rx="5" fill="#55636d"/><rect x="${x-27+(x<260?10:-10)}" y="118" width="54" height="28" rx="14" fill="${q?'#1f5fc4':'#cf2438'}"/><text x="${x+(x<260?10:-10)}" y="138" text-anchor="middle" style="fill:#fff;font-size:16px">${q?'陰極':'陽極'}</text>`;
 if(M.on)M.ps+=dt*30*V;
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,12,p.k===key?1:.8);
 const toC=(L0?1:-1),aw=(x,d,c,s)=>`<path d="M${x} 366h${d*70}m${-d*13} -10l${d*13} 10l${-d*13} 10" fill="none" stroke="${c}" stroke-width="5"/>`+dkT(x+d*35,398,s,16);
 const kc=ION[ac?'H':'Na'][2],ka=ION[ac?'Cl':'OH'][2];o+=aw(CX-28*toC,-toC,kc,fm(`${ac?'H':'Na'}^+^は陰極へ`))+aw(CX+28*toC,toC,ka,fm(`${ac?'Cl':'OH'}^−^は陽極へ`));$('xh1').innerHTML=o;
 const far=Math.max(CX-xa,xb-CX)>60,k=[M.liq,M.pap,M.on,M.dir,M.v,far].join();if(k!==M.key){M.key=k;
  press($('xhh'),ac);press($('xho'),!ac);for(const z in PAPER)press($('xh_'+z),z===M.pap);press($('xhpw'),M.on);$('xhpw').textContent=M.on?'電圧を加えるのをやめる':'電圧を加える';$('xhvo').textContent=['小さい','ふつう','大きい'][M.v-1];setv('xhv',M.v);
  const who=ac?hm2('水素イオン H^+^'):hm2('水酸化物イオン OH^−^');
  put('xhsay',!col?`${pn}は、${ac?'酸性':'アルカリ性'}では色が変わりません。${ac?'青色リトマス紙':'赤色リトマス紙'}かpH試験紙に変えて、もう一度調べよう。`:!M.on?`糸のところだけ、${ac?'赤色':'青色'}に変わっています。電圧を加えて、色がどちらへ広がるかを見よう。`:far?`色は<b>${ac?'陰極（−）':'陽極（＋）'}</b>のほうへ広がりました。だから、${ac?'酸性':'アルカリ性'}のもとは<b>${ac?'＋':'−'}の電気を帯びた</b>${who} です。`:`${who} が、${ac?'陰極（−）':'陽極（＋）'}のほうへ動いています。`)}
 M.sp=ease(M.sp,M.p,dt,9);const q=M.sp.toFixed(2);if(q===M.k2)return;M.k2=q;const v=M.sp,x=t=>40+t*440/14;let g=card('');
 for(let i=0;i<14;i++)for(let j=0;j<4;j++)g+=`<rect x="${x(i+j/4)}" y="62" width="${440/56+.6}" height="30" fill="${phc(i+j/4)}"/>`;
 for(let i=0;i<15;i++)g+=dkT(x(i),112,i,14);g+=`<path d="M${x(v)} 92l-10 -50h20Z" fill="${INK}"/>`+dkT(x(2.6),30,'← 酸性',17)+dkT(x(7),30,'中性',17)+dkT(x(11.4),30,'アルカリ性 →',17);
 for(const[p,n]of[[1.5,'胃液'],[3,'食酢'],[7,'水'],[10,'石けん水'],[12.4,'石灰水']])g+=`<path d="M${x(p)} 120v10" stroke="${INK}" stroke-width="2"/>`+dkT(x(p),147,n,14);
 const btb=v<5.8?'#f6d93b':v<6.6?cMix('#f6d93b','#54b558',(v-5.8)/.8):v<7.4?'#54b558':v<8?cMix('#54b558','#2f6fd0',(v-7.4)/.6):'#2f6fd0',pp=v<8?'#eef6fa':v<10?cMix('#eef6fa','#e0297b',(v-8)/2):'#e0297b',lit=v<4.5?'#e58a9b':v>8.3?'#7f9bdc':null,mg=v<3.5?1:v<5?.4:0;
 const tube=(i,n,c,t)=>{const X=66+i*98;return`<path d="M${X-25} 190V290a25 25 0 0 0 50 0V190" fill="${c}"/><path d="M${X-25} 172V290a25 25 0 0 0 50 0V172" fill="none" stroke="#8aa0ac" stroke-width="4" stroke-linecap="round"/>`+(n==='フェノール'?dkT(X,334,n,14)+dkT(X,350,'フタレイン',14):dkT(X,342,n,i===4?14:15))+dkT(X,370,t,15,'middle','font-weight:900')};
 g+=tube(0,'BTB溶液',btb,v<6?'黄色':v<=7.5?'緑色':'青色')+tube(1,'フェノール',pp,v<8.2?'無色':v<9.5?'うすい赤':'赤色')+tube(4,'マグネシウム','#eef6fa',mg?'水素が発生':'変化なし')+`<rect x="453" y="236" width="10" height="66" rx="2" fill="#9aa6af"/>`;
 if(mg)for(let i=0;i<9*mg;i++)g+=`<circle cx="${440+(i*17)%36}" cy="${204+(i*29)%84}" r="${3+i%3}" fill="#fff" stroke="#8aa0ac" stroke-width="1.5"/>`;
 for(const[i,n,b]of[[2,'青色リトマス','#7f9bdc'],[3,'赤色リトマス','#e58a9b']]){const X=66+i*98,c=lit||b;g+=`<rect x="${X-15}" y="180" width="30" height="134" rx="3" fill="${b}"/><rect x="${X-15}" y="246" width="30" height="68" rx="3" fill="${c}"/><path d="M${X-22} 246h44" stroke="#8aa0ac" stroke-width="2" stroke-dasharray="3 4"/>`+dkT(X,342,n,14)+dkT(X,370,c===b?'変化なし':i===2?'赤色に':'青色に',15,'middle','font-weight:900')}
 const st=v<6.8?'酸性':v>7.2?'アルカリ性':'中性';g+=`<rect x="90" y="382" width="340" height="36" rx="18" fill="${phc(v)}"/><text x="260" y="406" text-anchor="middle" style="fill:${v>3.5&&v<8?INK:'#fff'};font-size:18px;font-weight:900">pH ${v.toFixed(1).replace('.0','')}　${st}${v<3?'（強い）':v>11?'（強い）':''}</text>`;$('xh2').innerHTML=g;$('xhpo').textContent=`pH ${f1(M.p)}`};
$('xhh').onclick=()=>{M.liq='hcl';M.on=false;build()};$('xho').onclick=()=>{M.liq='naoh';M.on=false;build()};for(const z in PAPER)$('xh_'+z).onclick=()=>{M.pap=z;M.on=false;build()};
$('xhpw').onclick=()=>{M.on=!M.on;if(!M.on)build()};$('xhfl').onclick=()=>{M.dir*=-1;M.key=''};inp('xhv',v=>M.v=v);inp('xhp',v=>M.p=v);[1,7,13].forEach((v,i)=>$('xhp'+i).onclick=()=>{M.p=v;setv('xhp',v,1)});
animate($('xh1'),step);
parts.acid={get:()=>({liq:M.liq,pap:M.pap,on:M.on,dir:M.dir,v:M.v,ph7:M.p}),start:d=>{if(d){M.liq=d.liq;M.pap=d.pap;M.on=d.on;M.dir=d.dir;M.v=d.v;M.p=M.sp=d.ph7}build();M.k2='';setv('xhv',M.v,1);setv('xhp',M.p,1);step(0)}};
}

/* ---- 4. 中和 ---- */
{
const MD={na:{ac:'塩酸',al:'水酸化ナトリウム水溶液',c:'Na',a:'Cl',salt:'塩化ナトリウム',f:'HCl ＋ NaOH → NaCl ＋ H_2_O'},ba:{ac:'硫酸',al:'水酸化バリウム水溶液',c:'Ba',a:'SO',salt:'硫酸バリウム',f:'H_2_SO_4_ ＋ Ba(OH)_2_ → BaSO_4_ ＋ 2H_2_O'}};
const M={md:'na',ac:6,k:1,add:0,tot:false,L:[],wat:[],sed:[],drops:[],todo:0,cd:0,col:'#f6d93b',key:''},MAX=()=>M.k>1?8:12;
// 加えた回数 n のときの、イオンの数
const num=n=>{const b=M.md==='ba',z=b?2:1,u=n*M.k,H=Math.max(0,z*(M.ac-u)),OH=Math.max(0,z*(u-M.ac));return b?{H,OH,c:Math.max(0,u-M.ac),a:Math.max(0,M.ac-u),w:z*Math.min(u,M.ac),s:Math.min(u,M.ac)}:{H,OH,c:u,a:M.ac,w:Math.min(u,M.ac),s:0}};
const top=()=>258-M.vol*9,box=()=>[76,top(),444,396];
const build=()=>{const d=MD[M.md],q=num(M.add);M.vol=M.add;M.L=scatter([...rep('H',q.H),...rep('OH',q.OH),...rep(d.c,q.c),...rep(d.a,q.a)],box());M.wat=[];M.drops=[];M.todo=0;M.sed=[...Array(q.s)].map((_,i)=>sedAt(i));M.key=''};
const sedAt=i=>{const r=i<8?0:1;return{x:118+(i%8)*41+(r?20:0),y:384-r*17}};
const set=n=>{n=clamp(n,0,MAX());if(n<M.add){M.add=n;build()}else{M.todo+=n-M.add;M.add=n}M.key=''};
const step=dt=>{const d=MD[M.md];M.vol=ease(M.vol,M.add-M.todo,dt,5);M.cd-=dt;if(M.todo>0&&M.cd<=0){M.todo--;M.cd=.28;M.drops.push({y:112,v:60})}
 const ty=top();for(const p of M.drops){p.v+=520*dt;p.y+=p.v*dt;if(p.y>ty){p.done=1;for(let i=0;i<M.k;i++){M.L.push(mk(d.c,250+i*26,ty+26));for(let j=0;j<(M.md==='ba'?2:1);j++)M.L.push(mk('OH',276+i*26-j*50,ty+44))}}}M.drops=M.drops.filter(p=>!p.done);
 // 水素イオンと水酸化物イオンは、引き合って水になる（バリウムイオンと硫酸イオンも同じように結びつく）
 const pair=(a,b,fn)=>{for(const p of M.L.filter(p=>p.k===b)){if(p.gone)continue;const[q,r]=near(M.L.filter(q=>q.k===a&&!q.gone),q=>Math.hypot(q.x-p.x,q.y-p.y));if(!q)break;if(r<38){p.gone=q.gone=1;fn((p.x+q.x)/2,(p.y+q.y)/2)}else{p.f=[(q.x-p.x)/r*120,(q.y-p.y)/r*120];q.f=[(p.x-q.x)/r*60,(p.y-q.y)/r*60]}}};
 for(const p of M.L)p.f=null;pair('H','OH',(x,y)=>M.wat.push({x,y,life:2.4}));if(M.md==='ba')pair('SO','Ba',(x,y)=>M.sed.push({...sedAt(M.sed.length),px:x,py:y}));M.L=M.L.filter(p=>!p.gone);
 swim(M.L,dt,box,p=>p.f);for(const w of M.wat)w.life-=dt;M.wat=M.wat.filter(w=>w.life>0);
 const h=cnt(M.L,'H'),oh=cnt(M.L,'OH'),to=h?'#f6d93b':oh?'#4f8be0':'#63bf66';M.mixk=Math.min(1,dt*4);M.col=cMix(M.col,to,M.mixk);if(Math.random()<.05&&!h===!oh)M.col=to;
 let o=card('')+`<rect x="72" y="${ty}" width="376" height="${400-ty}" fill="${M.col}" opacity=".42"/><path d="M68 148V384Q68 404 88 404H432Q452 404 452 384V148" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`;
 o+=`<path d="M246 14h28v12h-28Z" fill="#e58a9b"/><path d="M250 26h20V88L264 108H256L250 88Z" fill="#cfe3fb" stroke="#5c6f7a" stroke-width="2.5"/>`+dkT(284,44,d.al,16,'start')+dkT(284,68,`1回に2cm³ずつ（${M.k>1?'こい':'うすい'}）`,14,'start')+dkT(16,44,`ビーカー：${d.ac}`,16,'start')+dkT(16,68,'＋BTB溶液',14,'start');
 for(const p of M.drops)o+=`<path d="M260 ${p.y-12}q9 12 0 18q-9 -6 0 -18" fill="#6fa4ea" stroke="#fff"/>`;
 for(const p of M.sed){p.px=ease(p.px??p.x,p.x,dt,3);p.py=ease(p.py??p.y,p.y,dt,2);o+=`<rect x="${p.px-19}" y="${p.py-9}" width="38" height="18" rx="5" fill="#fff" stroke="#8aa0ac" stroke-width="1.8"/><text x="${p.px}" y="${p.py+4}" text-anchor="middle" class="dk" style="font-size:10px">${fm('BaSO_4_')}</text>`}
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,p.r);for(const w of M.wat)o+=`<g opacity="${clamp(w.life,0,1)}"><ellipse cx="${w.x}" cy="${w.y}" rx="28" ry="17" fill="#fff" stroke="#1f6fd0" stroke-width="2"/><text x="${w.x}" y="${w.y+6}" text-anchor="middle" class="dk" style="font-size:16px;font-weight:900">${fm('H_2_O')}</text></g>`;
 $('xn1').innerHTML=o;
 const n=M.add-M.todo-M.drops.length,k=[M.md,M.ac,M.k,M.add,n,M.tot].join();if(k===M.key)return;M.key=k;
 press($('xnna'),M.md==='na');press($('xnba'),M.md==='ba');$('xnv').max=MAX()*2;setv('xnv',M.add*2);$('xnvo').textContent=M.add*2+' cm³';setv('xna',M.ac);$('xnao').textContent={4:'うすい',6:'ふつう',8:'こい'}[M.ac];press($('xnk1'),M.k===1);press($('xnk2'),M.k===2);press($('xntot'),M.tot);$('xnadd').disabled=M.add>=MAX();
 const q=num(n),cI=ION[d.c],aI=ION[d.a],lab=I=>I[0].replace('4','_4_')+`^${I[1]}^`,LN=[['H',ION.H],['OH',ION.OH],['c',cI],['a',aI]],nx=MAX(),sum=r=>r.H+r.OH+r.c+r.a;
 let ym=0;for(let i=0;i<=nx;i++){const r=num(i);ym=Math.max(ym,M.tot?sum(r):Math.max(r.H,r.OH,r.c,r.a))}ym=Math.ceil(ym/4)*4;const gx=i=>64+i/nx*420,gy=v=>356-v/ym*270,sy=ym>24?8:ym>12?4:2;
 let g=card('イオンの数の変わり方','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let v=0;v<=ym;v+=sy)g+=`<path d="M64 ${gy(v)}H484" stroke="#dbe5ea" stroke-width="1.5"/>`+dkT(54,gy(v)+5,v,14,'end');for(let i=0;i<=nx;i+=2)g+=dkT(gx(i),378,i*2,14);
 const nn=M.ac/M.k;if(n>=nn)g+=`<path d="M${gx(nn)} 356V72" stroke="#3f9a46" stroke-width="2.5" stroke-dasharray="6 5"/>`+dkT(gx(nn),64,'ちょうど中性',15,'middle','fill:#2c7a33!important');
 g+=`<path d="M64 70V356H484" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(484,404,`加えた${d.al}の体積（cm³）`,15,'end');
 const ends=[];const line=(f,c,t,dash='')=>{const P=[];for(let i=0;i<=n;i+=.5)P.push(`${gx(i).toFixed(1)} ${gy(f(num(i))).toFixed(1)}`);const y=gy(f(q));g+=`<path d="M${P.join('L')}" fill="none" stroke="${c}" stroke-width="${dash?3:5}" stroke-dasharray="${dash}" stroke-linejoin="round" opacity=".9"/><circle cx="${gx(n)}" cy="${y}" r="6" fill="${c}"/>`;ends.push([y,c,t])};
 if(M.tot)line(sum,'#55697a','合計','8 5');for(const[key,I]of[LN[3],LN[2],LN[0],LN[1]])line(r=>r[key],I[2],lab(I));
 ends.sort((a,b)=>a[0]-b[0]);ends.forEach((e,i)=>e[3]=i?Math.max(e[0],ends[i-1][3]+20):e[0]);const ov=Math.max(0,ends.at(-1)[3]-352);if(ov)for(let i=ends.length-1,l=352;i>=0;i--){ends[i][3]=Math.min(ends[i][3],l);l=ends[i][3]-20}
 const rt=gx(n)<430;for(const[,c,t,y]of ends)g+=`<text x="${gx(n)+(rt?12:-12)}" y="${y+6}" text-anchor="${rt?'start':'end'}" style="fill:${c};font-size:18px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px">${fm(t)}</text>`;$('xn2').innerHTML=g;
 const st=q.H?'酸性（黄色）':q.OH?'アルカリ性（青色）':'中性（緑色）';cells('xncell',[[hm2('H^+^ の数'),q.H+'個'],[hm2('OH^−^ の数'),q.OH+'個'],['できた水',q.w+'個'],['液の性質',st]]);put('xneq',`<b>${hm2(d.f)}</b>`);
 const ba=M.md==='ba';put('xnsay',n===0?`${d.ac}には水素イオンがあるので酸性です。${d.al}を加えていこう。`:q.H?`${hm2('H^+^ と OH^−^')} が結びついて<b>水</b>になり（<b>中和</b>）、${hm2('H^+^')} が減っていきます。まだ ${hm2('H^+^')} が残っているので<b>酸性</b>ですが、中和はもう起きています。`:q.OH?`${hm2('H^+^')} がなくなったので、加えた ${hm2('OH^−^')} は<b>そのまま残り</b>、アルカリ性になります。新しい中和は起きません。`:ba?`ちょうど中性です。硫酸バリウムは水にとけない<b>白い沈殿</b>なので、イオンがほとんどなくなり、<b>電流もほとんど流れません</b>。`:`ちょうど中性です。塩化ナトリウムは水の中で<b>電離したまま</b>なので、イオンは残っています。水を蒸発させると、食塩の結晶が出てきます。`)};
$('xnna').onclick=()=>{M.md='na';M.add=0;build()};$('xnba').onclick=()=>{M.md='ba';M.add=0;build()};$('xnk1').onclick=()=>{M.k=1;M.add=0;build()};$('xnk2').onclick=()=>{M.k=2;M.add=0;build()};
$('xnadd').onclick=()=>set(M.add+1);$('xnre').onclick=()=>set(0);$('xntot').onclick=()=>{M.tot=!M.tot};inp('xnv',v=>set(Math.round(v/2)));inp('xna',v=>{M.ac=v;M.add=0;build()});
animate($('xn1'),step);
parts.neutral={get:()=>({md:M.md,acid:M.ac,k:M.k,add:M.add,tot:M.tot}),start:d=>{if(d){M.md=d.md;M.ac=d.acid;M.k=d.k;M.add=d.add;M.tot=d.tot}build();M.col=num(M.add).H?'#f6d93b':'#63bf66';setv('xnv',M.add*2,1);setv('xna',M.ac,1);step(0)}};
}

/* ---- 5. 金属のイオンへのなりやすさ ---- */
const MT={Mg:['マグネシウム',3,'#c3c8cc'],Zn:['亜鉛',2,'#97a3ad'],Cu:['銅',1,'#c8693a']},MK=['Mg','Zn','Cu'];
{
const SN={Mg:'硫酸マグネシウム水溶液',Zn:'硫酸亜鉛水溶液',Cu:'硫酸銅水溶液'},DC={Cu:'#a9492a',Zn:'#4d5963'};
const M={m:'Zn',s:'Cu',seen:{},L:[],at:[],dep:[],fx:[],cd:0,go:false,key:''},N=8,PX=118,B=[PX+8,56,502,322],gX=i=>118+i*134,gY=j=>84+j*112;
const rx=(m,s)=>MT[m][1]>MT[s][1];
const build=()=>{M.L=scatter([...rep(M.s,N),...rep('SO',N)],B);M.at=[...Array(N)].map((_,i)=>({y:76+i*32.5}));M.dep=[];M.fx=[];M.cd=.8;M.key=''};
$('xm1').innerHTML='<g id="xmg"></g><rect width="520" height="430" fill="transparent" style="cursor:pointer"/>';
const step=dt=>{const r=rx(M.m,M.s);if(M.go){M.cd-=dt;if(r&&M.cd<=0&&M.dep.length<N){const i=M.at.map((a,i)=>a.out?-1:i).filter(i=>i>=0),c=M.L.filter(p=>p.k===M.s&&!p.tk);if(i.length&&c.length){const[p]=near(c,p=>p.x);const j=i.reduce((a,b)=>Math.abs(M.at[b].y-p.y)<Math.abs(M.at[a].y-p.y)?b:a);M.at[j].out=1;p.tk=1;p.ty=M.at[j].y;p.j=j;M.cd=.75;const q=mk(M.m,PX+4,M.at[j].y-2,{vx:130,nw:1});M.L.push(q);M.fx.push({y:M.at[j].y,p,t:0})}}}
 swim(M.L.filter(p=>!p.tk),dt,()=>B,()=>null);for(const p of M.L)if(p.tk){const tx=PX+24,d=Math.hypot(tx-p.x,p.ty-p.y);if(d<8){p.end=1;M.dep.push({y:p.ty})}else{const v=Math.min(d,190*dt);p.x+=(tx-p.x)/d*v;p.y+=(p.ty-p.y)/d*v}}M.L=M.L.filter(p=>!p.end);
 const blue=cnt(M.L,'Cu')/N;let o=card(`${MT[M.m][0]}の板を、${SN[M.s]}に入れる`)+`<rect x="14" y="46" width="492" height="286" rx="12" fill="${cMix('#eef6fa','#9bd8ea',clamp(blue,0,1))}" stroke="#8aa0ac" stroke-width="2.5"/><rect x="26" y="52" width="${PX-38}" height="274" rx="6" fill="${MT[M.m][2]}"/>`;
 for(let j=0;j<9;j++)for(let i=0;i<2;i++)if(i<2&&76+j*32.5<320)o+=atomG(M.m,42+i*28,72+j*31,13,.9);
 M.at.forEach(a=>{if(!a.out)o+=atomG(M.m,PX-12+0,a.y,14)});for(const d of M.dep)o+=`<circle cx="${PX+10}" cy="${d.y}" r="15" fill="${DC[M.s]}" stroke="#fff" stroke-width="1.5"/><text x="${PX+10}" y="${d.y+5}" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:900">${M.s}</text>`;
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,p.r);M.fx=M.fx.filter(f=>!f.p.end);for(const f of M.fx){f.t=Math.min(1,f.t+dt*1.6);for(const s of[-9,9])o+=eG(PX-8+(f.p.x-PX-8)*f.t*.75,f.y+(f.p.y-f.y)*f.t*.75+s,7)}
 o+=r?dkT(260,362,fm(`板：${M.m} → ${M.m}^2+^ ＋ 2e^−^　　水溶液：${M.s}^2+^ ＋ 2e^−^ → ${M.s}`),17)+dkT(260,396,`${MT[M.m][0]}がイオンになり、${MT[M.s][0]}が原子になって付く`,19):dkT(260,372,M.m===M.s?'同じ金属どうしなので、見た目の変化はない':`${MT[M.m][0]}は、${MT[M.s][0]}よりイオンになりにくい`,19)+(M.m===M.s?'':dkT(260,402,'電子の受け渡しは起こらない',17));$('xm2').innerHTML=o;
 if(M.go&&(!r&&M.cd<-1||M.dep.length>1))M.seen[M.m+M.s]=1;
 const k=[M.m,M.s,M.go,Object.keys(M.seen),M.dep.length].join();if(k===M.key)return;M.key=k;
 let g=card('');MK.forEach((s,i)=>g+=dkT(gX(i)+62,38,fm(`${s}^2+^の水溶液`),16)+dkT(gX(i)+62,60,`（${SN[s].replace('水溶液','')}）`,12));
 MK.forEach((m,j)=>{g+=dkT(60,gY(j)+46,m,26)+dkT(60,gY(j)+70,MT[m][0],14);MK.forEach((s,i)=>{const x=gX(i),y=gY(j),se=M.seen[m+s],r=rx(m,s),on=m===M.m&&s===M.s;g+=`<rect x="${x}" y="${y}" width="124" height="104" rx="14" fill="#fff" stroke="${on?INK:'#b9cbd5'}" stroke-width="${on?5:2}"/><circle cx="${x+62}" cy="${y+40}" r="31" fill="${s==='Cu'?(se&&r?'#d3eef6':'#9bd8ea'):'#eaf4f8'}" stroke="#8aa0ac" stroke-width="2"/><rect x="${x+52}" y="${y+16}" width="20" height="48" rx="3" fill="${MT[m][2]}"/>`+(se&&r?`<path d="M${x+50} ${y+36}h24v26q-12 7 -24 0Z" fill="${DC[s]}"/>`:'')+dkT(x+62,y+93,se?r?`${MT[s][0]}が付いた`:'変化なし':'？',14,'middle',se&&r?'font-weight:900;fill:#a3361a!important':'')})});$('xmg').innerHTML=g;
 for(const z of MK){press($('xmm'+z),z===M.m);press($('xms'+z),z===M.s)}$('xmgo').textContent=M.go?'もう一度入れる':'金属の板を入れる';const all9=Object.keys(M.seen).length===9;press($('xmall'),all9);$('xmall').textContent=all9?'結果をかくす':'全部の結果を見る';
 put('xmsay',!M.go?`「金属の板を入れる」をおして、変化を見よう。図のマスをおしても、組み合わせを選べます。`:r?`${MT[M.m][0]}が<b>電子を失って</b>イオンになり、その電子を${MT[M.s][0]}イオンが<b>受け取って</b>${MT[M.s][0]}になります。だから、${MT[M.m][0]}は${MT[M.s][0]}より<b>イオンになりやすい</b>といえます。${M.s==='Cu'?'銅イオンが減るので、水溶液の青色がうすくなります。':''}`:M.m===M.s?'同じ金属の組み合わせでは、なりやすさをくらべられません。':`変化しません。${MT[M.m][0]}は${MT[M.s][0]}よりイオンになりにくく、電子をわたせないからです。`);
 const kn=[['Mg','Cu'],['Mg','Zn'],['Zn','Cu']].filter(([a,b])=>M.seen[a+b]||M.seen[b+a]).length;put('xmrank',kn===3?'イオンになりやすい順：<b>Mg ＞ Zn ＞ Cu</b>':`イオンになりやすい順：<b>？ ＞ ？ ＞ ？</b>　（ちがう金属の組み合わせを調べると分かります）`)};
const pick=(m,s)=>{M.m=m;M.s=s;M.go=false;build()};for(const z of MK){$('xmm'+z).onclick=()=>pick(z,M.s);$('xms'+z).onclick=()=>pick(M.m,z)}
$('xmgo').onclick=()=>{build();M.go=true};$('xmall').onclick=()=>{if(Object.keys(M.seen).length===9)M.seen={};else for(const a of MK)for(const b of MK)M.seen[a+b]=1;M.key=''};
$('xm1').addEventListener('click',e=>{const p=svgPt($('xm1'),e),i=Math.floor((p.x-114)/134),j=Math.floor((p.y-80)/112);if(i>=0&&i<3&&j>=0&&j<3){pick(MK[j],MK[i]);M.go=true}});
animate($('xm1'),step);
parts.ionrank={get:()=>({m:M.m,s:M.s,go:M.go,seen:{...M.seen}}),start:d=>{if(d){M.m=d.m;M.s=d.s;M.go=d.go;M.seen=d.seen}build();step(0)}};
}

/* ---- 6. ダニエル電池 ---- */
{
const CB={zc:['Zn','Cu',1],mc:['Mg','Cu',1.6],mz:['Mg','Zn',.6]},SF={Mg:'硫酸マグネシウム',Zn:'硫酸亜鉛',Cu:'硫酸銅'};
const M={cb:'zc',on:false,sep:true,L:[],dep:[],bad:[],eat:0,i:0,ph:0,rot:0,cd:0,cb2:0,alt:0,n:0,key:''},NP=12,XN=104,XP=416,TOP=196,BOT=396,MID=260;
const build=()=>{const[a,b]=CB[M.cb];M.L=[...scatter([...rep(a,4),...rep('SO',4)],[130,TOP,MID-6,BOT]).map(p=>({...p,s:0})),...scatter([...rep(b,NP),...rep('SO',NP)],[MID+6,TOP,478,BOT]).map((p,i)=>({...p,s:1,z:i%3>0}))];M.dep=[];M.bad=[];M.eat=M.n=M.i=M.cd=0;M.cb2=1;M.alt=0;M.key=''};
const bx=p=>p.cr?null:M.sep?(p.s?[MID+4,TOP,478,BOT]:[42,TOP,MID-4,BOT]):[42,TOP,478,BOT];
const wall=p=>{const to=p.k!==CB[M.cb][1]?0:!M.sep&&(p.z||!M.on)?XN:XP;for(const x of[XN,XP])if(p.y<372+p.r&&(!to||x===to)){const d=p.x-x,m=13+p.r-Math.abs(d);if(m>0)p.x+=(d<0?-1:1)*m}};
const step=dt=>{const[a,b,pw]=CB[M.cb],left=cnt(M.L,b),cov=M.sep?0:M.bad.length/4,P=left>0?pw*Math.max(0,1-cov):0;M.i=ease(M.i,M.on?P:0,dt,4);M.ph+=M.i*dt*60;M.rot+=M.i*dt*420;
 swim(M.L,dt,bx,p=>{if(p.cr)return[p.cr*75,0];if(p.k!==b)return[0,0];if(!M.sep&&(p.z||P<.05))return pull(p,XN,55);return M.on&&P>.05?pull(p,XP,20*Math.sqrt(pw)):[0,0]});
 for(const p of M.L)if(p.cr&&(p.cr<0?p.x<MID-26:p.x>MID+26)){p.s=p.cr<0?0:1;p.cr=0}M.L.forEach(wall);
 const born=()=>{M.eat++;const y=215+(M.eat*67)%140;M.L.push(mk(a,XN+32,y,{s:0,vx:60}));M.fl=.6};
 M.cd-=dt;if(M.on&&P>.05&&M.cd<=0){const[p,d]=near(M.L.filter(p=>p.k===b&&p.y<368&&!p.cr&&(M.sep||!p.z)),p=>Math.abs(p.x-XP)-13-p.r);if(p&&d<4){M.L.splice(M.L.indexOf(p),1);const sd=p.x<XP?-1:1,n=M.dep.filter(q=>q.s===sd).length;M.dep.push({s:sd,x:XP+sd*20,y:356-(n%7)*22});M.n++;M.cd=1.15/P;born();
  // 電気のかたよりをなくすように、セロハンを通ってイオンが動く
  if(M.sep){M.alt^=1;const[q]=near(M.L.filter(q=>!q.cr&&(M.alt?q.k==='SO'&&q.s===1:q.k===a&&q.s===0)),q=>Math.abs(q.x-MID));if(q)q.cr=M.alt?-1:1}}}
 if(!M.sep){M.cb2-=dt;if(M.cb2<=0&&M.bad.length<12){const[p,d]=near(M.L.filter(p=>p.k===b&&p.y<368),p=>Math.abs(p.x-XN)-13-p.r);if(p&&d<24){M.L.splice(M.L.indexOf(p),1);const sd=p.x<XN?-1:1,n=M.bad.filter(q=>q.s===sd).length;M.bad.push({s:sd,x:XN+sd*20,y:356-(n%7)*22+(n>6?11:0)});M.cb2=.6;born()}}}
 const cl=k=>k==='Cu'?'#a6dcec':'#eaf4f8';let o=card('')+(M.sep?`<rect x="40" y="${TOP}" width="220" height="${BOT+4-TOP}" fill="${cl(a)}"/><rect x="260" y="${TOP}" width="220" height="${BOT+4-TOP}" fill="${cMix('#eaf4f8',cl(b),clamp(left/NP,0,1))}"/>`:`<rect x="40" y="${TOP}" width="440" height="${BOT+4-TOP}" fill="${cMix('#eaf4f8',cl(b),clamp(left/NP,0,1)*.7)}"/>`)+`<path d="M36 170V384Q36 404 56 404H464Q484 404 484 384V170" fill="none" stroke="#8aa0ac" stroke-width="5" stroke-linecap="round"/>`+(M.sep?`<path d="M260 172V402" stroke="#b36b00" stroke-width="5" stroke-dasharray="9 6"/>`+dkT(260,166,'セロハン',15):'');
 const W1=[[XN,112],[XN,60],[226,60]],W2=M.on?[[294,60],[XP,60],[XP,112]]:[[350,60],[XP,60],[XP,112]];o+=wireP(W1)+wireP(W2)+(M.on?'':`<path d="M294 60L340 34" stroke="#5c6f7a" stroke-width="6" stroke-linecap="round"/><circle cx="350" cy="60" r="6" fill="#5c6f7a"/>`);
 o+=`<circle cx="260" cy="60" r="35" fill="#fff" stroke="${INK}" stroke-width="3"/><g transform="translate(260 60) rotate(${M.rot})"><path d="M0 0C-12 -10 -10 -28 0 -28S12 -10 0 0C12 10 10 28 0 28S-12 10 0 0" fill="#ff9a3d" stroke="${INK}" stroke-width="2"/><circle r="5" fill="${INK}"/></g>`+dkT(260,112,'モーター',14);
 const th=Math.max(12,26-M.eat*.9);o+=`<rect x="${XN-13}" y="108" width="26" height="92" rx="4" fill="${MT[a][2]}"/><rect x="${XN-th/2}" y="196" width="${th}" height="176" rx="4" fill="${MT[a][2]}" stroke="#fff"/><rect x="${XP-13}" y="108" width="26" height="264" rx="4" fill="${MT[b][2]}" stroke="#fff"/>`;
 o+=`<rect x="14" y="76" width="66" height="30" rx="15" fill="#1f5fc4"/><text x="47" y="97" text-anchor="middle" style="fill:#fff;font-size:17px">−極</text><rect x="440" y="76" width="66" height="30" rx="15" fill="#cf2438"/><text x="473" y="97" text-anchor="middle" style="fill:#fff;font-size:17px">＋極</text>`+dkT(47,128,MT[a][0],MT[a][0].length>3?12:16)+dkT(473,128,MT[b][0],16);
 for(const p of M.L)o+=ionG(p.k,p.x,p.y,p.r);for(const d of M.dep)o+=atomG(b,d.x,d.y,11);for(const d of M.bad)o+=atomG(b,d.x,d.y,11);
 if(M.i>.04)o+=flowE(W1,M.ph)+flowE(W2,M.ph)+`<path d="M134 34h64m-12 -8l12 8l-12 8" fill="none" stroke="#b38600" stroke-width="4"/>`+dkT(166,20,'電子の向き',14)+`<path d="M386 34h-64m12 -8l-12 8l12 8" fill="none" stroke="#cf2438" stroke-width="4"/>`+dkT(354,20,'電流の向き',14);$('xd1').innerHTML=o;
 $('xdn').textContent=M.on?'スイッチを切る':'スイッチを入れる';press($('xdn'),M.on);
 const dead=M.on&&P<=.05,k=[M.cb,M.on,M.sep,M.n,M.bad.length,left,dead].join();if(k===M.key)return;M.key=k;for(const z in CB)press($('xd_'+z),z===M.cb);$('xds').textContent=M.sep?'セロハンをはずす':'セロハンを入れる';
 let g=card('電極で起こること')+dkT(260,66,`−極：${MT[a][0]}がとける`,18,'middle','fill:#1f5fc4!important')+picEq(260,108,['a:'+a,'→','i:'+a,'＋','e','e'])+dkT(260,156,fm(`${a} → ${a}^2+^ ＋ 2e^−^`),20)+`<path d="M40 176H480" stroke="#b9cbd5" stroke-width="2"/>`+dkT(260,206,`＋極：${MT[b][0]}が付く`,18,'middle','fill:#cf2438!important')+picEq(260,248,['i:'+b,'＋','e','e','→','a:'+b])+dkT(260,296,fm(`${b}^2+^ ＋ 2e^−^ → ${b}`),20)+`<rect x="36" y="320" width="448" height="88" rx="14" fill="#fff6dc" stroke="#f0a400" stroke-width="2.5"/>`+dkT(260,349,'全体で起こる変化',16)+dkT(260,386,fm(`${a} ＋ ${b}^2+^ → ${a}^2+^ ＋ ${b}`),26);$('xd2').innerHTML=g;
 cells('xdcell',[[hm2(`${a}^2+^ の数`),cnt(M.L,a)+'個'],[hm2(`${b}^2+^ の数`),left+'個'],['−極の板','軽くなる'],['＋極の板','重くなる']]);
 put('xdsay',!M.sep&&M.bad.length?`${MT[b][0]}イオンが−極の${MT[a][0]}に<b>直接ふれて</b>、その場で${MT[b][0]}になって付いています。電子が導線を通らないので、<b>電流が弱くなり、すぐに止まって</b>しまいます。`:dead?`${MT[b][0]}イオンがなくなり、電流が流れなくなりました。「はじめから」で、もう一度動かせます。`:!M.on?`イオンになりやすい<b>${MT[a][0]}</b>が−極、なりにくい<b>${MT[b][0]}</b>が＋極になります。スイッチを入れて、電子の動きを見よう。`:`${MT[a][0]}がイオンになって残した電子が、<b>導線を通って${MT[b][0]}板へ</b>動きます。その電子を${MT[b][0]}イオンが受け取ります。電流の向きは、電子の動く向きと<b>逆</b>です。`)};
for(const z in CB)$('xd_'+z).onclick=()=>{M.cb=z;M.on=false;build()};$('xdn').onclick=()=>{M.on=!M.on};$('xds').onclick=()=>{M.sep=!M.sep;build()};$('xdre').onclick=()=>{M.on=false;build()};
animate($('xd1'),step);
parts.daniell={get:()=>({cb:M.cb,on:M.on,sep:M.sep}),start:d=>{if(d){M.cb=d.cb;M.on=d.on;M.sep=d.sep}build();step(0)}};
}
