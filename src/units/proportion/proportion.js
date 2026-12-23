// 数学：比例と反比例（中1）
{
// 色：x はオレンジ、y は紫、比例定数は赤、比例のグラフは青、反比例のグラフは緑で、どのページもそろえる
const XC='#c85a00',YC='#7433c9',AC='#cf2438',PL='#1f6fd0',IL='#1f8a4c',GY='#8a9aa3',SB='#55697a',f1=v=>(+v).toFixed(1);
const tx=(x,y,s,c=INK,z=18,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,ds='stroke-dasharray="3 8"';
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const knob=(x,y,c,r=12)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="5"/>`,dot=(x,y,c,r=7)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"/>`;
const rc=(x,y,w,h,f,e='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" fill="${f}" ${e}/>`;
// 数の書き方。mn：−を全角にする、pn：負の数にかっこをつける、dec：小数の誤差を消す
const dec=v=>+(+v).toFixed(2),mn=v=>(v=dec(v))<0?'−'+-v:''+v,pn=v=>v<0?`(${mn(v)})`:mn(v),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
// 文字は斜体。V は文章用、S は図の中用
const V=(s,c='')=>`<i class="prv ${c}">${s}</i>`,S=s=>`<tspan class="prv">${s}</tspan>`,X=V('x','prx'),Y=V('y','pry'),fr=(p,q)=>`<span class="prf"><span>${p}</span><span>${q}</span></span>`;
// p/q を約分して書く。cf：文字の前につく形（1 と −1 は数字を省く）
const rt=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return(p<0?'−':'')+(q===1?Math.abs(p):fr(Math.abs(p),q))};
const cf=(p,q)=>Math.abs(p)===Math.abs(q)?(p*q<0?'−':''):rt(p,q);
const eqP=(p,q=1)=>`<span>${Y} ＝ <span class="pra">${cf(p,q)}</span>${X}</span>`,eqI=a=>`<span>${Y} ＝ ${a<0?'<span class="pra">−</span>':''}${fr(`<span class="pra">${Math.abs(a)}</span>`,X)}</span>`;
// 文が変わっても枠の高さが変わらないように、出る可能性のある文を全部重ねて、k 番目だけを見せる
const stk=(id,L,k)=>put(id,`<span class="prk">${L.map((t,i)=>`<span${i===k?'':' class="prh" aria-hidden="true"'}>${t}</span>`).join('')}</span>`);
// 手順の一覧。n 番目までを見せる
const steps=(id,L,n)=>put(id,L.map((t,i)=>`<div class="${i<n?'':'off'}"><b>${i+1}</b><span${i<n?'':' aria-hidden="true"'}>${t}</span></div>`).join(''));
const table=(id,xs,ys,on=-1,hx='',hy='')=>put(id,[[X+hx,xs],[Y+hy,ys]].map(([h,L])=>`<tr><th>${h}</th>${L.map((v,i)=>`<td${i===on?' class="on"':''}>${v}</td>`).join('')}</tr>`).join(''));
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i));
// 座標平面。1マス36、原点は (310, 225)、x は −8〜8、y は −6〜6
const gx=x=>310+x*36,gy=y=>225-y*36,ux=p=>(p.x-310)/36,uy=p=>(225-p.y)/36;
const plane=()=>{let d='',t='';for(let i=-8;i<=8;i++)d+=`M${gx(i)} ${gy(6)}V${gy(-6)}`;for(let i=-6;i<=6;i++)d+=`M${gx(-8)} ${gy(i)}H${gx(8)}`;
 for(const i of[-6,-4,-2,2,4,6]){t+=tx(gx(i),gy(0)+21,mn(i),SB,15);if(Math.abs(i)<6)t+=tx(gx(0)-8,gy(i)+5,mn(i),SB,15,'end')}
 return card()+rc(gx(-8),gy(6),576,432,'#fff')+`<path d="${d}" stroke="#d6e2e8" stroke-width="1.3"/>`+ln(gx(-8)-8,gy(0),gx(8)+8,gy(0),INK,2.5)+ln(310,gy(6)-2,310,gy(-6)+2,INK,2.5)+t+tx(gx(0)-9,gy(0)+20,'O',SB,15,'end')+tx(gx(8)+2,gy(0)-10,S('x'),INK,21)+tx(gx(0)+15,gy(6)+16,S('y'),INK,21)};
// 比例の直線と、反比例の曲線（平面からはみ出さない所だけ）
const lineG=(a,c,w=5)=>{const l=Math.min(8.2,6.1/Math.max(Math.abs(a),1e-6));return ln(gx(-l),gy(-a*l),gx(l),gy(a*l),c,w)};
const curve=(a,lo,hi,c,w=5)=>{const m=Math.abs(a)/6.1;if(m<.02)return'';const s=lo<0||hi<0?-1:1;let p=Math.max(m,Math.min(Math.abs(lo),Math.abs(hi))),q=Math.min(8.2,Math.max(Math.abs(lo),Math.abs(hi)));if(q-p<.01)return'';let d='';for(let i=0;i<=70;i++){const x=s*p*(q/p)**(i/70);d+=(i?'L':'M')+f1(gx(x))+' '+f1(gy(a/x))}return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
const both=(a,c,w)=>curve(a,.01,9,c,w)+curve(a,-9,-.01,c,w);
// 点の名前と座標を書く場所。はしに近いときは内側に寄せる
const tag=(x,y,s,c,z=20,low=y>5)=>{const l=x>4.4;return tx(gx(x)+(l?-16:16),gy(y)+(low&&y>-5.4?30:-15),s,c,z,l?'end':'start')};

/* ---- 1. 関数とは ---- */
{
const EX=[
 {n:'正方形の周',q:`1辺の長さが${X}cmの正方形の、周の長さ${Y}cm`,ok:true,w:'周の長さは「1辺×4」なので、<i class="prv">x</i>を決めると<i class="prv">y</i>は<b>ただ1つに決まります</b>。'},
 {n:'残りのテープ',q:`20cmのテープを${X}cm使ったときの、残りの長さ${Y}cm`,ok:true,w:'残りは「20−使った長さ」なので、<i class="prv">x</i>を決めると<i class="prv">y</i>は<b>ただ1つに決まります</b>。ふえると減る関係も関数です。'},
 {n:'絶対値',q:`絶対値が${X}である数${Y}`,ok:false,w:'0からの距離が同じ数は、正と負の<b>2つ</b>あります。<i class="prv">y</i>が1つに決まらないので、関数ではありません。'},
 {n:'長方形の面積',q:`周の長さが${X}cmの長方形の、面積${Y}cm²`,ok:false,w:'周の長さが同じでも、形を変えると<b>面積も変わります</b>。<i class="prv">y</i>が1つに決まらないので、関数ではありません。'}];
const XS=[4,5,6,7,8,9],M={e:0,x:4,r:1,ans:'',seen:{},key:''},g=glide();$('pra1').innerHTML='<g></g>'+hit('prah',36);
$('praex').innerHTML=EX.map((e,i)=>`<button data-e="${i}">${e.n}</button>`).join('');
// 表。seen[x] は、その x で見つかった y の一覧。答えたら、残りも全部うめる
const area=()=>dec(M.r*(M.x/2-M.r)),all_=x=>M.e===0?[4*x]:M.e===1?[20-x]:M.e===2?[x,-x]:[...new Set(rep(x-1,i=>dec((i+1)/2*(x/2-(i+1)/2))))];
const add=(x,L)=>{const s=M.seen[x]=M.seen[x]||[];for(const v of L)if(!s.includes(v))s.push(v);s.sort((a,b)=>b-a)};
const fix=()=>{M.r=clamp(Math.round(M.r*2)/2,.5,M.x/2-.5);add(M.x,M.e===3?[area()]:all_(M.x))},setx=n=>{const d=Math.sign(n-M.x);while(M.x!==n){M.x+=d;fix()}},fill=()=>{for(const x of XS)add(x,all_(x))};
const step=dt=>{const gk=g.step({x:M.x,r:M.r},dt),k=[gk,M.e,M.x,M.r,M.ans,JSON.stringify(M.seen)].join();if(k===M.key)return;M.key=k;const v=g.V.x,r=clamp(g.V.r,.3,Math.max(.3,v/2-.3)),E=EX[M.e];let o=card(),hx,hy;
 const yv=[`${4*M.x}cm`,`${20-M.x}cm`,`−${M.x} と ${M.x}`,`${area()}cm²`][M.e];
 o+=rc(40,20,200,92,'#fff',`rx="14" stroke="${XC}" stroke-width="4"`)+tx(140,46,S('x'),XC,24)+tx(140,96,M.e===2?M.x:M.x+'cm',XC,40)+rc(380,20,200,92,'#fff',`rx="14" stroke="${YC}" stroke-width="4"`)+tx(480,46,S('y'),YC,24)+tx(480,96,yv,YC,M.e>1?34:40)+ln(256,66,346,66,INK,7)+`<path d="M366 66l-24 -14v28Z" fill="${INK}"/>`;
 if(M.e===0){const s=v*28,x0=160,y0=424;o+=rc(x0,y0-s,s,s,'#dbeefb')+`<rect x="${x0}" y="${f1(y0-s)}" width="${f1(s)}" height="${f1(s)}" fill="none" stroke="${YC}" stroke-width="6" stroke-linejoin="round"/>`+tx(x0-14,y0-s/2+7,M.x+'cm',XC,22,'end')+tx(600,300,`${M.x}×4＝${M.x*4}`,YC,24,'end');hx=x0+s;hy=y0-s}
 if(M.e===1){const s=27,x0=40,y=270;o+=rc(x0,y,v*s,54,'#ffd9b0')+rc(x0+v*s,y,(20-v)*s,54,'#cdb5f0');for(let i=0;i<=20;i++)o+=ln(x0+i*s,y,x0+i*s,y+(i%5?9:18),INK,2);o+=tx(x0+v*s/2,y+92,`使う ${M.x}cm`,XC,20)+tx(x0+(20+v)*s/2,y+92,`残り ${20-M.x}cm`,YC,20)+tx(310,y-42,'全部で20cm',INK,20)+ln(x0,y-24,x0+20*s,y-24,INK,3)+ln(x0,y-32,x0,y-16,INK,3)+ln(x0+20*s,y-32,x0+20*s,y-16,INK,3);hx=x0+v*s;hy=y+27;o+=ln(hx,y-8,hx,y+62,INK,4)}
 if(M.e===2){const s=26,y=300;for(const q of[-v,v])o+=rc(Math.min(310,310+q*s),y-50,Math.abs(q)*s,24,XC,'opacity=".3"')+tx(310+q*s/2,y-62,`距離 ${M.x}`,XC,19);o+=ln(30,y,586,y,INK,3)+`<path d="M600 ${y}l-14 -7v14Z" fill="${INK}"/>`;for(let i=-10;i<=10;i++)o+=ln(310+i*s,y-(i?6:13),310+i*s,y+(i?6:13),INK,i?2.5:4)+(i%5?'':tx(310+i*s,y+34,mn(i),i?SB:INK,17));for(const q of[-v,v])o+=tx(310+q*s,y+72,(q<0?'−':'')+M.x,YC,28);o+=dot(310-v*s,y,YC,11);hx=310+v*s;hy=y}
 if(M.e===3){const s=58,w=r*s,h=(v/2-r)*s,x0=150,y0=416;o+=rc(x0,y0-h,w,h,'#e4d8f7')+`<rect x="${x0}" y="${f1(y0-h)}" width="${f1(w)}" height="${f1(h)}" fill="none" stroke="${XC}" stroke-width="6" stroke-linejoin="round"/>`+tx(x0+w/2,y0+25,dec(M.r)+'cm',INK,18)+tx(x0-12,y0-h/2+6,dec(M.x/2-M.r)+'cm',INK,18,'end')+tx(600,300,`周は ${M.x}cm のまま`,XC,20,'end');hx=x0+w;hy=y0-h}
 o+=knob(hx,hy,M.e===3?INK:XC,13);$('pra1').firstChild.innerHTML=o;at('prah',hx,hy);
 all('#praex button').forEach((b,i)=>press(b,i===M.e));put('praq',`<span>${E.q}</span>`);$('praxo').textContent=M.x+(M.e===2?'':'cm');setv('prax',M.x);press($('prayes'),M.ans==='y');press($('prano'),M.ans==='n');
 put('prat',`<tr><th>${X}</th>${XS.map(x=>`<td${x===M.x?' class="on"':''}>${x}</td>`).join('')}</tr><tr><th>${Y}</th>${XS.map(x=>`<td class="${x===M.x?'on':''}${M.e===3?' tall':''}">${(M.seen[x]||['']).map(q=>`<span>${q===''?'':mn(q)}</span>`).join('')}</td>`).join('')}</tr>`);
 const right=(M.ans==='y')===E.ok,head=[`${V('y')}は${V('x')}の関数でしょうか。${M.e===3?'周の長さは変えずに、角の○で形を変えてみよう。':`${V('x')}をいろいろ変えて、考えてみよう。`}`,...EX.map(e=>`<b>正解！</b> ${e.w}`)];stk('prasay',head,M.ans?M.e+1:0);if(M.ans&&!right){const b=$('prasay').querySelector('.prk>span:not(.prh)>b');if(b)b.textContent='おしい！'}};
$('praex').onclick=e=>{const b=e.target.closest('button');if(!b)return;M.e=+b.dataset.e;M.ans='';M.seen={};M.x=4;M.r=1;setv('prax',4,1);fix()};
inp('prax',setx,v=>{if(v===null)g.free('x');else g.hold('x',v)});$('prayes').onclick=()=>{M.ans='y';fill()};$('prano').onclick=()=>{M.ans='n';fill()};
dragOn('pra1','prah',p=>{if(M.e===3){const r=clamp((p.x-150)/58,.5,M.x/2-.5);g.hold('r',r);M.r=r;fix();return}
 const v=clamp(M.e===0?((p.x-160)+(424-p.y))/56:M.e===1?(p.x-40)/27:(p.x-310)/26,4,9);g.hold('x',v);setx(Math.round(v));setv('prax',v,1)},null,()=>{g.free('x','r');setv('prax',M.x,1)});
animate($('pra1'),step);
parts.funcdef={get:()=>({ex:M.e,num:M.x,wid:M.r,ans:M.ans}),start:d=>{if(d){M.e=d.ex;M.x=d.num;M.r=d.wid;M.ans=d.ans}M.seen={};fix();if(M.ans)fill();g.clear();M.key='';setv('prax',M.x,1);step(0)}};
}

/* ---- 2. 座標 ---- */
{
const M={x:4,y:3,game:false,q:[-3,2],ok:0,res:'',key:''},g=glide(),Q=[[-3,2],[5,-4],[2,5],[-6,-3],[0,4],[-5,0],[4,-1],[-2,-5],[7,3],[0,-2],[-7,4],[3,0]];$('prd1').innerHTML='<g></g>'+hit('prdh',36);
const pt=(x,y)=>`(<span class="prx">${mn(x)}</span>, <span class="pry">${mn(y)}</span>)`;
const step=dt=>{const gk=g.step({x:M.x,y:M.y},dt),k=[gk,M.x,M.y,M.game,M.q,M.res,M.ok].join();if(k===M.key)return;M.key=k;const{x,y}=g.V,show=!M.game||M.res;let o=plane();
 if(show)o+=ln(gx(0),gy(0),gx(x),gy(0),XC,7)+ln(gx(0),gy(0),gx(0),gy(y),YC,7)+ln(gx(x),gy(0),gx(x),gy(y),XC,3,ds)+ln(gx(0),gy(y),gx(x),gy(y),YC,3,ds)+(M.x?tx(gx(x),gy(0)+(y>=0?25:-11),mn(M.x),XC,23):'')+(M.y?tx(gx(0)+(x>=0?-9:9),gy(y)+8,mn(M.y),YC,23,x>=0?'end':'start'):'');
 if(M.res&&M.res!=='ok')o+=`<circle cx="${gx(M.q[0])}" cy="${gy(M.q[1])}" r="15" fill="none" stroke="${IL}" stroke-width="5" stroke-dasharray="6 6"/>`+tag(M.q[0],M.q[1],'ここ',IL,20);
 o+=dot(gx(x),gy(y),AC,11)+`<circle cx="${f1(gx(x))}" cy="${f1(gy(y))}" r="17" fill="none" stroke="${AC}" stroke-width="2.5"/>`+tag(x,y,'P',AC,24);$('prd1').firstChild.innerHTML=o;at('prdh',gx(x),gy(y));
 press($('prdf'),!M.game);press($('prdg'),M.game);put('prdeq',M.game?`<span>${pt(...M.q)} に置こう</span>`:`<span>P ${pt(M.x,M.y)}</span>`);$('prdok').style.visibility=M.game?'':'hidden';$('prdok').textContent=M.res?'次の問題':'ここに決める';
 const sw=M.x===M.q[1]&&M.y===M.q[0],mv=(v,a,b)=>v?`${v>0?a:b}へ${Math.abs(v)}`:'動かない';
 stk('prdsay',[`左の数が<b class="prx">${V('x')}座標</b>、右の数が<b class="pry">${V('y')}座標</b>です。原点Oから横へ、次に縦へ進むと考えよう。<br><b class="prx">${mv(M.x,'右','左')}</b> → <b class="pry">${mv(M.y,'上','下')}</b>`,`${M.x||M.y?`${V(M.x?'y':'x')}座標が0の点は、<b>${V(M.x?'x':'y')}軸の上</b>にあります。`:'原点Oの座標は <b>(0, 0)</b> です。'}`,`点Pを動かして、「ここに決める」を押そう。${M.ok?`<br>続けて <b>${M.ok}問</b> 正解中！`:''}`,`<b>正解！</b> ${mv(M.q[0],'右','左')}、${mv(M.q[1],'上','下')}です。<br>続けて <b>${M.ok}問</b> 正解！`,`<b>おしい！</b> ${sw?'横と縦が逆になっています。先に書くのが<b>横（x座標）</b>です。':`${V('x')}座標は横（${mv(M.q[0],'右','左')}）、${V('y')}座標は縦（${mv(M.q[1],'上','下')}）です。`}`],M.game?M.res==='ok'?3:M.res?4:2:M.x&&M.y?0:1)};
const lead=()=>{};$('prdf').onclick=()=>{M.game=false;M.res=''};$('prdg').onclick=()=>{if(M.game)return;M.game=true;M.res='';M.ok=0;M.x=M.y=0;lead()};
$('prdok').onclick=()=>{if(M.res){const L=Q.filter(q=>q.join()!==M.q.join());M.q=L[Math.floor(Math.random()*L.length)];M.res='';M.x=M.y=0}else if(M.x===M.q[0]&&M.y===M.q[1]){M.res='ok';M.ok++}else{M.res='ng';M.ok=0}};
dragOn('prd1','prdh',p=>{if(M.game&&M.res)return;const x=clamp(ux(p),-8,8),y=clamp(uy(p),-6,6);g.hold('x',x);g.hold('y',y);M.x=Math.round(x)||0;M.y=Math.round(y)||0},null,()=>g.free('x','y'));
animate($('prd1'),step);
parts.coords={get:()=>({px:M.x,py:M.y,game:M.game,q:[...M.q]}),start:d=>{if(d){M.x=d.px;M.y=d.py;M.game=d.game;M.q=[...d.q]}M.ok=0;M.res='';g.clear();M.key='';step(0)}};
}

/* ---- 3. 比例のグラフ ---- */
{
const M={a:2,d:0,key:''},g=glide(),of={v:0};$('pre1').innerHTML='<g></g>'+hit('preh',36);
const step=dt=>{const gk=g.step({a:M.a},dt),k=[gk,M.a,M.d].join();if(k===M.key)return;M.key=k;const a=g.V.a,z=!M.a,n=M.a*2;let o=plane();
 // 点の集まり → 直線
 if(M.d===0)o+=lineG(a,PL);const w=M.d===2?.25:1;for(let x=-8;x<=8;x+=w)if(Math.abs(a*x)<=6.02)o+=dot(gx(x),gy(a*x),PL,M.d===2?5:7);
 if(!z&&M.d!==2)o+=ln(gx(0),gy(0),gx(1),gy(0),XC,7)+ln(gx(1),gy(0),gx(1),gy(a),AC,7)+tx(gx(1)+22,gy(a)+(a>0?(M.a>=4?22:8):8),(M.a>0?'＋':'−')+Math.abs(M.a),AC,22,'start')+tx(gx(.5),gy(0)+(a>0?22:-10),'＋1',XC,18);
 const hx=gx(1),hy=gy(a),ar=u=>`<path d="M${hx} ${f1(hy-u*33)}l-9 ${u*13}h18Z" fill="${AC}" stroke="#fff" stroke-width="3" paint-order="stroke"/>`;o+=(M.a<4?ar(1):'')+(M.a>-4?ar(-1):'')+knob(hx,hy,AC,14);$('pre1').firstChild.innerHTML=o;at('preh',hx,hy);
 put('preeq',z?`<span>${Y} ＝ 0</span>`:eqP(n,2));const xs=[-3,-2,-1,0,1,2,3];table('pret',xs.map(mn),xs.map(x=>mn(M.a*x)));put('preao',z?'0':rt(n,2));setv('prea',M.a);$('pred').textContent=['点だけにする','点を細かくとる','直線にもどす'][M.d];
 const up=M.a>0;stk('presay',[`${V('a')}＞0 のとき、グラフは<b>右上がり</b>です。${V('x')}が1ふえると、${V('y')}は<b class="pra">${Math.abs(M.a)}</b>ふえます。`,`${V('a')}＜0 のとき、グラフは<b>右下がり</b>です。${V('x')}が1ふえると、${V('y')}は<b class="pra">${Math.abs(M.a)}</b>減ります。`,`${V('a')}＝0 だと、${V('y')}はいつも0です。これは比例とはいわないので、比例定数は0以外の数にします。`,`表の値を点にしました。点は、<b>まっすぐ並んで</b>います。もっと細かくとると、どうなるでしょう。`,`${V('x')}を0.25ずつにしました。さらに細かくとると、すき間がなくなって<b>1本の直線</b>になります。`],M.d?M.d+2:z?2:up?0:1)};
inp('prea',v=>M.a=v||0,g.live('a'));$('pred').onclick=()=>M.d=(M.d+1)%3;
dragOn('pre1','preh',p=>{const v=clamp(uy(p)-of.v,-4,4);g.hold('a',v);M.a=Math.round(v*2)/2||0;setv('prea',v,1)},p=>of.v=uy(p)-g.V.a,()=>{g.free('a');setv('prea',M.a,1)});
animate($('pre1'),step);
parts.propgraph={get:()=>({k:M.a,mode:M.d}),start:d=>{if(d){M.a=d.k;M.d=d.mode}g.clear();M.key='';setv('prea',M.a,1);step(0)}};
}

/* ---- 4. 反比例とは ---- */
{
const LX={6:[1,2,3,6],12:[1,2,3,4,6,12],24:[2,3,4,6,8,12]},M={k:12,x:2,from:0,key:''},g=glide(),U=28,X0=70,Y0=404;$('prg1').innerHTML='<g></g>'+hit('prgh',38);
$('prgs').innerHTML=[6,12,24].map(n=>`<button data-k="${n}">${n}cm²</button>`).join('');
const near=v=>LX[M.k].reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);
const step=dt=>{const gk=g.step({x:M.x,k:M.k},dt),k=[gk,M.x,M.k,M.from].join();if(k===M.key)return;M.key=k;const v=g.V.x,h=g.V.k/v,L=LX[M.k],y=M.k/M.x;let o=card();
 for(let i=0;i<=12;i++)o+=ln(X0+i*U,Y0,X0+i*U,Y0-12*U,'#dbe6eb',1.3)+ln(X0,Y0-i*U,X0+12*U,Y0-i*U,'#dbe6eb',1.3);
 if(M.from)o+=rc(X0,Y0-M.k/M.from*U,M.from*U,M.k/M.from*U,'none',`stroke="${GY}" stroke-width="3" stroke-dasharray="7 7"`);
 const yb=Math.min(h,12.4);o+=rc(X0,Y0-yb*U,v*U,yb*U,'#bfe3cb','opacity=".8"')+`<rect x="${X0}" y="${f1(Y0-yb*U)}" width="${f1(v*U)}" height="${f1(yb*U)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`+ln(X0,Y0,X0+v*U,Y0,XC,7)+ln(X0,Y0,X0,Y0-yb*U,YC,7);
 o+=tx(X0+v*U/2,Y0+30,`${M.x}cm`,XC,22)+tx(X0-10,Y0-yb*U/2+7,`${y}cm`,YC,20,'end')+knob(X0+v*U,Y0-yb*U,INK,13);
 // 右の表
 const TX=436,W=82,H=44,TY=56;o+=rc(TX,TY,W*2,H,'#c9e9f8')+rc(TX,TY+H,W*2,H*L.length,'#fff');const c=L.indexOf(M.x);o+=rc(TX,TY+H*(c+1),W*2,H,'#ffe9a8');for(let i=0;i<=L.length+1;i++)o+=ln(TX,TY+i*H,TX+2*W,TY+i*H,'#b9cbd5',2);for(let i=0;i<3;i++)o+=ln(TX+i*W,TY,TX+i*W,TY+H*(L.length+1),'#b9cbd5',2);
 const t=(x,y,s,c,z=21)=>tx(x,y,s,c,z).replace(/stroke:#fff;stroke-width:5px/,'stroke:none');o+=t(TX+W/2,TY+30,`横 ${S('x')}`,XC,19)+t(TX+W*1.5,TY+30,`縦 ${S('y')}`,YC,19);L.forEach((q,i)=>{o+=t(TX+W/2,TY+H*(i+1)+30,q,XC)+t(TX+W*1.5,TY+H*(i+1)+30,M.k/q,YC)});
 $('prg1').firstChild.innerHTML=o;at('prgh',X0+v*U,Y0-yb*U);put('prgeq',eqI(M.k));for(const n of[2,3])$('prg'+n).disabled=!L.includes(M.x*n);all('#prgs button').forEach(b=>press(b,+b.dataset.k===M.k));
 const F=M.from||2,m=M.x/F;stk('prgsay',[`横が${M.x}cm、縦が${y}cmのとき、面積は ${M.x}×${y}＝<b>${M.k}</b>cm²。形を変えても、${V('x')}×${V('y')} はいつも <b class="pra">${M.k}</b> です。このような関係を、${V('y')}は${V('x')}に<b>反比例する</b>といい、${M.k}を<b>比例定数</b>といいます。`,`横が${F}cmから${M.x}cmへ<b>${m}倍</b>になると、縦は${dec(M.k/F)}cmから${y}cmへ<b>${fr(1,m)}</b>になりました。${V('x')}×${V('y')} は、<b class="pra">${M.k}</b>のままです。`],M.from?1:0)};
for(const n of[2,3])$('prg'+n).onclick=()=>{if(LX[M.k].includes(M.x*n)){M.from=M.x;M.x*=n}};
$('prgs').onclick=e=>{const b=e.target.closest('button');if(b){M.k=+b.dataset.k;M.from=0;M.x=near(M.x)}};
dragOn('prg1','prgh',p=>{const L=LX[M.k],px=(p.x-X0)/U,py=(Y0-p.y)/U;let q=L[0],D=1e9;for(let x=L[0];x<=L.at(-1);x+=.05){const e=(x-px)**2+(M.k/x-py)**2;if(e<D){D=e;q=x}}g.hold('x',q);M.x=near(q);M.from=0},null,()=>g.free('x'));
animate($('prg1'),step);
parts.invdef={get:()=>({area:M.k,wid:M.x}),start:d=>{if(d){M.k=d.area;M.x=d.wid}M.from=0;g.clear();M.key='';step(0)}};
}

/* ---- 5. 反比例のグラフ ---- */
{
const M={a:6,x:3,full:false,p:null,n:null,key:''},g=glide();$('pri1').innerHTML='<g></g>'+hit('prih',36);
const fix=()=>{const lo=Math.max(1,Math.ceil(Math.abs(M.a)/6-1e-9)),s=M.x<0?-1:1;M.x=s*clamp(Math.abs(Math.round(M.x))||1,lo,8)},wipe=()=>{M.p=M.n=null};
const step=dt=>{if(g.V.x*(g.R.x??M.x)<0)g.V.x=g.R.x??M.x;const gk=g.step({x:M.x,a:M.a},dt),{x,a}=g.V;if(M.a){const s=x<0?'n':'p';M[s]=M[s]?[Math.min(M[s][0],x),Math.max(M[s][1],x)]:[x,x]}
 const k=[gk,M.x,M.a,M.full,M.p,M.n].join();if(k===M.key)return;M.key=k;const z=!M.a,y=clamp(a/x,-6.1,6.1);let o=plane();
 if(!z){o+=rc(Math.min(gx(0),gx(x)),Math.min(gy(0),gy(y)),Math.abs(x)*36,Math.abs(y)*36,'#bfe3cb','opacity=".7"')+ln(gx(0),gy(0),gx(x),gy(0),XC,6)+ln(gx(0),gy(0),gx(0),gy(y),YC,6)+ln(gx(x),gy(0),gx(x),gy(y),GY,2.5)+ln(gx(0),gy(y),gx(x),gy(y),GY,2.5);
  o+=M.full?both(a,IL,5):(M.p?curve(a,...M.p,IL,6):'')+(M.n?curve(a,...M.n,IL,6):'');
  if(M.full)for(let i=-8;i<=8;i++)if(i&&M.a%i===0&&Math.abs(M.a/i)<=6)o+=dot(gx(i),gy(a/i),IL,6);
  o+=knob(gx(x),gy(y),AC,12)+tag(x,y,'P',AC,24,x*y<0?x<4.4:x>4.4)}
 $('pri1').firstChild.innerHTML=o;at('prih',z?-99:gx(x),gy(y));put('prieq',z?`<span>${V('a')} は0にしない</span>`:eqI(M.a));$('prif').textContent=M.full?'通った跡だけにする':'グラフを全部かく';
 const xs=[-6,-3,-2,-1,0,1,2,3,6];table('prit',xs.map(mn),xs.map(v=>v?z?'0':rt(M.a,v):'×'),xs.indexOf(M.x));$('priao').textContent=mn(M.a);setv('pria',M.a);
 const A=Math.abs(M.a);stk('prisay',[`Pの${V('x')}座標と${V('y')}座標をかけると、${pn(M.x)}×${M.a%M.x?`${M.a/M.x<0?'(':''}${rt(M.a,M.x)}${M.a/M.x<0?')':''}`:pn(M.a/M.x)}＝<b class="pra">${mn(M.a)}</b>。だから、長方形の面積はどこでも<b>${A}</b>です。Pを大きく動かして、跡をつなげよう。`,`${V('a')}＞0 のとき、曲線は<b>右上と左下</b>にあります。軸に<b>どんどん近づきます</b>が、交わることはありません。この2つの曲線を<b>双曲線</b>といいます。`,`${V('a')}＜0 のとき、曲線は<b>左上と右下</b>にあります。${V('x')}＝0 のときの${V('y')}の値はないので、${V('y')}軸とは交わりません。この2つの曲線を<b>双曲線</b>といいます。`,`0をかけると、いつも0になってしまいます。反比例の比例定数は、0以外の数です。`],z?3:M.full?M.a>0?1:2:0)};
inp('pria',v=>{M.a=v||0;fix();wipe()},v=>{if(v===null)g.free('a');else g.hold('a',v);wipe()});$('prif').onclick=()=>{M.full=!M.full;if(!M.full)wipe()};
dragOn('pri1','prih',p=>{if(!M.a)return;const px=ux(p),py=uy(p);let q=1,D=1e9;for(let u=Math.max(.2,Math.abs(M.a)/6);u<=8;u+=.04)for(const s of[-1,1]){const e=(s*u-px)**2+(M.a/(s*u)-py)**2;if(e<D){D=e;q=s*u}}g.hold('x',q);M.x=q;fix()},null,()=>g.free('x'));
animate($('pri1'),step);
parts.invgraph={get:()=>({k:M.a,pos:M.x,full:M.full}),start:d=>{if(d){M.a=d.k;M.x=d.pos;M.full=d.full}wipe();g.clear();M.key='';setv('pria',M.a,1);step(0)}};
}

/* ---- 6. 歯車とてんびん ---- */
{
const NB=[8,12,16,24],DX=[4,6,8,10,12],P2=Math.PI*2,M={bal:false,n:12,th:0,run:false,seen:[],d:8,wt:20,tilt:0,bs:[],key:''},g=glide(),MD=4.5,AX=136,AY=236,RA=24*MD,PX=21,CX=310,BY=150,la={v:0};
$('prk1').innerHTML='<g></g>'+hit('prkh',44);$('prkn').innerHTML=NB.map(n=>`<button data-n="${n}">${n}</button>`).join('');
// 歯車の形。a0 の向きに歯の中心がくる
const gear=(cx,cy,n,a0,f,s)=>{const R=n*MD,p=P2/n,q=[];for(let i=0;i<n;i++)for(const[u,h]of[[-.3,-9],[-.15,7.5],[.15,7.5],[.3,-9]]){const a=a0+(i+u)*p,r=R+h;q.push(f1(cx+r*Math.cos(a))+' '+f1(cy+r*Math.sin(a)))}return`<path d="M${q.join('L')}Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round"/>`};
const cir=(x,y,r,f,s='none',w=0)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const step=dt=>{if(M.run){M.th+=dt*(calm?8:3.6);if(M.th>=P2*2)M.run=false}M.th=clamp(M.th,0,P2*2);if(M.th>=P2*2-1e-9&&!M.seen.includes(M.n))M.seen=[...M.seen,M.n];
 const mo=M.d*M.wt,to=clamp((mo-240)/240*16,-15,15);M.tilt=calm?to:ease(M.tilt,to,dt,5);const eq=mo===240;if(eq&&!g.R.d&&!$('prkw').held&&Math.abs(M.tilt)<.4&&!M.bs.includes(M.d))M.bs=[...M.bs,M.d];
 const gk=g.step({n:M.n,d:M.d,wt:M.wt},dt),k=[gk,M.bal,M.n,M.th.toFixed(3),M.run,M.seen,M.d,M.wt,M.tilt.toFixed(2),M.bs].join();if(k===M.key)return;M.key=k;let o=card();
 if(!M.bal){const n=M.n,RB=n*MD,bx=AX+RA+RB,tb=-M.th*24/n,ta=M.th,full=M.th>=P2*2-1e-9;
  o+=gear(AX,AY,24,ta,'#ffd9b0',XC)+gear(bx,AY,n,Math.PI+Math.PI/n+tb,'#dccbf5',YC)+cir(AX,AY,9,INK)+cir(bx,AY,7,INK);
  const hx=AX+72*Math.cos(ta-Math.PI/2),hy=AY+72*Math.sin(ta-Math.PI/2),q=RB-20;o+=ln(AX,AY,hx,hy,XC,5)+knob(hx,hy,XC,15)+ln(bx,AY,bx+q*Math.cos(tb-Math.PI/2),AY+q*Math.sin(tb-Math.PI/2),YC,6)+cir(bx+q*Math.cos(tb-Math.PI/2),AY+q*Math.sin(tb-Math.PI/2),6,YC);
  o+=tx(AX,44,'A 歯の数 24',XC,21)+tx(AX,74,`${f1(ta/P2)}回転`,XC,27)+tx(Math.max(bx,430),44,`B 歯の数 ${n}`,YC,21)+tx(Math.max(bx,430),74,`${f1(ta*24/n/P2)}回転`,YC,27)+tx(310,424,`かみ合った歯の数　${Math.round(ta/P2*24)}`,INK,22);
  $('prk1').firstChild.innerHTML=o;at('prkh',hx,hy);
  $('prkgo').textContent=M.run?'止める':full?'もう一度回す':'Aを2回転させる';table('prkt',NB,NB.map(v=>M.seen.includes(v)?48/v:'？'),NB.indexOf(n),'（歯）','（回転）');
  put('prkeq',`<span>Bの歯の数 ${X} × Bの回転数 ${Y} ＝ ${M.seen.length?'<span class="pra">48</span>':'？'}</span>`);
  stk('prksay',['Aを2回転させると、Bは何回転するでしょう。予想してから回してみよう。',`かみ合った歯の数は、AもBも同じ 24×2＝<b>48</b>。だから、Bは 48÷${n}＝<b>${dec(48/n)}回転</b>です。ほかの歯車でも調べて、表をうめよう。`,`歯の数が2倍になると、回転数は${fr(1,2)}。${V('x')}×${V('y')} がいつも48なので、回転数は歯の数に<b>反比例</b>します。`],M.seen.length>2?2:full?1:0);
 }else{const r=M.tilt*Math.PI/180,pos=u=>[CX+u*PX*Math.cos(r),BY+u*PX*Math.sin(r)],bx=g.V.d,W=(u,w,c,s)=>{const[x,y]=pos(u),z=30+Math.sqrt(w)*4.6;return ln(x,y,x,y+46,INK,3)+rc(x-z/2,y+46,z,z*.92,c,`rx="8" stroke="${INK}" stroke-width="3"`)+tx(x,y+46+z*.46+7,s,INK,19)};
  o+=`<path d="M${CX} ${BY}L${CX-34} 392H${CX+34}Z" fill="#c3d0d7"/>`+rc(CX-90,390,180,14,GY,'rx="6"');const[a1,b1]=pos(-13),[a2,b2]=pos(13);o+=ln(a1,b1,a2,b2,'#b98a4e',14);for(let i=-12;i<=12;i+=2)if(i){const[x,y]=pos(i);o+=cir(x,y,3.5,'#fff')+tx(x,y-15,Math.abs(i),i<0?SB:XC,16)}o+=cir(CX,BY,9,INK);
  o+=W(-8,30,'#d5dde1','30g')+W(bx,g.V.wt,'#dccbf5',M.wt+'g')+tx(150,46,'左 8cm・30g',SB,20)+tx(470,46,`右 ${M.d}cm・${M.wt}g`,YC,22)+tx(310,80,'支点からの距離（cm）',SB,15)+tx(310,434,eq?'つり合った！':mo>240?'右が下がる':'左が下がる',eq?IL:INK,25);
  $('prk1').firstChild.innerHTML=o;const[x,y]=pos(bx);at('prkh',x,y+66);
  $('prkwo').textContent=M.wt+'g';setv('prkw',M.wt);table('prkt',DX,DX.map(v=>M.bs.includes(v)?240/v:'？'),DX.indexOf(M.d),'（cm）','（g）');
  put('prkeq',`<span>距離 ${X} × 重さ ${Y} ＝ ${M.bs.length?'<span class="pra">240</span>':'？'}</span>`);
  stk('prksay',['おもりの場所と重さを変えて、右と左をつり合わせよう。',`左は 8×30＝240、右は ${M.d}×${dec(240/M.d)}＝<b>240</b>。「距離×重さ」が等しいと、つり合います。ほかの場所でも調べて、表をうめよう。`,`距離が2倍になると、重さは${fr(1,2)}でつり合います。${V('x')}×${V('y')} がいつも240なので、重さは距離に<b>反比例</b>します。`],M.bs.length>2?2:eq?1:0)}
 $('prkgc').hidden=M.bal;$('prkbc').hidden=!M.bal;press($('prkg'),!M.bal);press($('prkb'),M.bal);all('#prkn button').forEach(b=>press(b,+b.dataset.n===M.n));put('prklead',M.bal?'右のおもりを指で左右に動かして、つり合わせてみよう。':'歯車Aの○を指で右回りに回すと、かみ合ったBも回ります。')};
$('prkg').onclick=()=>M.bal=false;$('prkb').onclick=()=>{M.bal=true;M.run=false};$('prkn').onclick=e=>{const b=e.target.closest('button');if(b&&+b.dataset.n!==M.n){M.n=+b.dataset.n;M.th=0;M.run=false}};
$('prkgo').onclick=()=>{if(M.run){M.run=false;return}if(M.th>=P2*2-1e-9)M.th=0;M.run=true};inp('prkw',v=>M.wt=v,g.live('wt'));
const ang=p=>Math.atan2(p.y-AY,p.x-AX);
dragOn('prk1','prkh',p=>{if(M.bal){const v=clamp((p.x-CX)/PX,4,12);g.hold('d',v);M.d=clamp(Math.round(v/2)*2,4,12)}else{const a=ang(p);let d=a-la.v;d-=P2*Math.round(d/P2);la.v=a;M.th=clamp(M.th+d,0,P2*2)}},p=>{M.run=false;la.v=ang(p)},()=>g.free('d'));
animate($('prk1'),step);
parts.gears={get:()=>({bal:M.bal,teeth:M.n,dist:M.d,mass:M.wt}),start:d=>{if(d){M.bal=d.bal;M.n=d.teeth;M.d=d.dist;M.wt=d.mass}M.th=0;M.run=false;M.seen=[];M.bs=[];M.tilt=clamp((M.d*M.wt-240)/15,-15,15);g.clear();M.key='';setv('prkw',M.wt,1);step(0)}};
}

/* ---- 7. グラフと図形 ---- */
{
const M={x:4,y:3,s:0,abc:false,keep:false,key:''},g=glide();$('prm1').innerHTML='<g></g>'+hit('prmh',36);
const step=dt=>{const kk=M.x*M.y,gk=g.step({x:M.x,y:M.y},dt),k=[gk,M.x,M.y,M.s,M.abc,M.keep].join();if(k===M.key)return;M.key=k;const x=g.V.x,y=M.keep?kk/x:g.V.y;let o=plane();
 const T=M.abc?[[x,y],[-x,-y],[x,0]]:[[0,0],[x,y],[x,0]];o+=`<path d="M${T.map(p=>f1(gx(p[0]))+' '+f1(gy(p[1]))).join('L')}Z" fill="#ffd21f" opacity="${M.s>=4?.65:.3}"/>`;
 o+=lineG(y/x,PL,4.5)+both(M.keep?kk:x*y,IL,4.5)+ln(gx(x),gy(0),gx(x),gy(y),YC,5)+(M.abc?ln(gx(-x),gy(-y),gx(x),gy(0),INK,3)+ln(gx(-x),gy(-y),gx(x),gy(y),INK,3)+(M.s>=4?ln(gx(-x),gy(-y),gx(x),gy(-y),XC,4,ds)+ln(gx(x),gy(0),gx(x),gy(-y),GY,3,ds)+tx(gx(0),gy(-y)+24,`${M.x*2}`,XC,22):''):ln(gx(0),gy(0),gx(x),gy(0),XC,5)+(M.s>=4?tx(gx(x/2),gy(0)+25,M.x,XC,22):''))+(M.s>=4?tx(gx(x)+9,gy(y/2)+8,M.y,YC,22,'start'):'');
 o+=(M.s>=3||M.abc?dot(gx(-x),gy(-y),INK,8)+tx(gx(-x)-12,gy(-y)-10,M.s>=3?`B(${mn(-M.x)}, ${mn(-M.y)})`:'B',INK,20,x>4.4?'start':'end').replace(/x="[\d.]+"/,m=>x>4.4?`x="${f1(gx(-x)+12)}"`:m):'')+dot(gx(x),gy(0),INK,7)+tx(gx(x)+13,gy(0)+(M.abc?-9:24),'C',INK,20,'start')+knob(gx(x),gy(y),AC,12)+tag(x,y,`A(${M.x}, ${M.y})`,AC,22);
 $('prm1').firstChild.innerHTML=o;at('prmh',gx(x),gy(y));press($('prmo'),!M.abc);press($('prmb'),M.abc);const st=s=>`<strong>${s}</strong>`,sx=`<span class="prx">${M.x}</span>`,sy=`<span class="pry">${M.y}</span>`,ar=M.abc?kk:kk/2;
 steps('prms',[`反比例：${sx}×${sy}＝<span class="pra">${kk}</span>　${st(eqI(kk))}`,`比例：${sy}÷${sx}＝<span class="pra">${rt(M.y,M.x)}</span>　${st(eqP(M.y,M.x))}`,`もう1つの交点Bは、原点についてAと反対側　${st(`B(${mn(-M.x)}, ${mn(-M.y)})`)}`,M.abc?`底辺AC＝${sy}、高さ＝${M.x}−(−${M.x})＝<span class="prx">${M.x*2}</span>　${st(`${M.y}×${M.x*2}÷2＝${ar}`)}`:`底辺OC＝${sx}、高さAC＝${sy}　${st(`${M.x}×${M.y}÷2＝${ar}`)}`],M.s);
 $('prmgo').textContent=['① 反比例の式を求める','② 比例の式を求める','③ 点Bの座標を求める',`④ 三角形${M.abc?'ABC':'OAC'}の面積を求める`,'はじめから'][M.s];$('prmk').textContent='Aを曲線の上だけで動かす';press($('prmk'),M.keep);
 stk('prmsay',[`分かっているのは、点Aの座標 <b>(${M.x}, ${M.y})</b> だけ。Cは、Aから${V('x')}軸にまっすぐ下ろした点です。ボタンで1つずつ求めよう。`,`点Aは<b>両方のグラフの上</b>にあるので、座標をどちらの式にも代入できます。座標の1めもりは1cmとします。`,`面積は<b>${ar}cm²</b>。${M.abc?'比例定数と同じ':'比例定数の半分'}です。「Aを曲線の上だけで動かす」を押してAを動かすと、面積はどうなるでしょう。`,`Aをグラフの上で動かしても、${V('x')}×${V('y')} はいつも${kk}。だから、三角形${M.abc?'ABC':'OAC'}の面積も<b>${ar}cm²のまま</b>変わりません。`],M.s<1?0:M.s<4?1:M.keep?3:2)};
$('prmgo').onclick=()=>M.s=(M.s+1)%5;$('prmo').onclick=()=>M.abc=false;$('prmb').onclick=()=>M.abc=true;$('prmk').onclick=()=>M.keep=!M.keep;
dragOn('prm1','prmh',p=>{const x=ux(p),y=uy(p);if(M.keep){const k=M.x*M.y,L=[1,2,3,4,5,6,7,8].filter(v=>k%v===0&&k/v<=6);let q=L[0],D=1e9;for(let u=L[0];u<=L.at(-1)+1e-9;u+=.03){const e=(u-x)**2+(k/u-y)**2;if(e<D){D=e;q=u}}g.hold('x',q);const n=L.reduce((a,b)=>Math.abs(b-q)<Math.abs(a-q)?b:a);M.x=n;M.y=k/n}else{g.hold('x',clamp(x,1,6));g.hold('y',clamp(y,1,6));M.x=Math.round(clamp(x,1,6));M.y=Math.round(clamp(y,1,6))}},null,()=>g.free('x','y'));
animate($('prm1'),step);
parts.propinv={get:()=>({px:M.x,py:M.y,stage:M.s,abc:M.abc,keep:M.keep}),start:d=>{if(d){M.x=d.px;M.y=d.py;M.s=d.stage;M.abc=d.abc;M.keep=d.keep}g.clear();M.key='';step(0)}};
}
}
