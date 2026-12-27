// 理科：磁石・導線・コイルのまわりの磁界と、方位磁石
// 座標は図の中心が(0,0)、右が+x、下が+y
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// 「視差効果を減らす」の設定でも、図の動きは省かない（動きを見て理解する教材なので）。設定に合わせるのは style.css の画面の飾りだけ。
// 各単元の calm は、動きを省く書き方が残してある所。true にすると、動きを止める・短くする
const calm=false;

// 開いているページの図だけを毎フレーム動かす（図が画面の外に出ていても、バーの数値は変わるようにページ単位で見る）。
// ホームや一覧を見ている間は、何も動かさずに止めておく。ページを開いたとき、show() が wake() で動かし始める
const loops={};let going=false;
function animate(svg,step){(loops[svg.closest('[data-tab]')?.dataset.tab]??=[]).push(step)}
function wake(){if(going||!loops[tab])return;going=true;let last=performance.now();
 const f=t=>{const L=loops[tab];if(!L){going=false;return}const dt=Math.max(0,Math.min(.04,(t-last)/1000));last=t;for(const s of L)s(dt);requestAnimationFrame(f)};requestAnimationFrame(f)}
// 目標の値へなめらかに近づける
const ease=(v,to,dt,s=9)=>Math.abs(to-v)<.002?to:v+(to-v)*(1-Math.exp(-dt*s));

/* 方位磁石のセット
   磁界 B の中の針は、ばねのように B の向きへ戻されながら揺れる：
   角加速度 = −(磁界の強さ)×sin(ずれの角) − (まさつ)×(角速度)            */
function compasses(svg,layer,field,o={}){
 const L=[],NS='http://www.w3.org/2000/svg',W=o.w||290,H=o.h||190,tilt=o.tilt||(()=>1),z=o.size||1;
 const put=c=>{c.x=clamp(c.x,-W,W);c.y=clamp(c.y,-H,H);o.avoid?.(c)};
 const add=(x,y,up)=>{if(L.length>=12)return;const c={x,y,up,t:Math.random()*6.28,w:0,e:document.createElementNS(NS,'g')};
  c.e.setAttribute('class','cmp');
  c.e.innerHTML='<circle r="36" fill="transparent"/><circle r="27" fill="var(--bg)" stroke="var(--ink)" stroke-width="3.5"/><g><path d="M22 0L0 7V-7Z" fill="var(--n)"/><path d="M-22 0L0 7V-7Z" fill="var(--field)"/><circle r="3" fill="var(--bg)"/></g>';
  c.k=c.e.lastChild;put(c);layer(c).append(c.e);L.push(c)};
 const pop=()=>L.pop()?.e.remove();
 const set=a=>{while(L.length)pop();a.forEach(p=>add(...p))};
 const step=dt=>{const k=tilt();for(const c of L){
  const[bx,by]=field(c.x,c.y,c),b=Math.hypot(bx,by),to=Math.atan2(by,bx),s=clamp(b*900,16,170),fr=calm?14:1.7;
  for(let n=0;n<4;n++){const h=dt/4;let d=Math.sin(c.t-to);
   if(Math.abs(d)<.02&&Math.cos(c.t-to)<0)d=.02; // 真逆を向いたまま止まらないように
   c.w+=(-s*d-fr*c.w)*h;c.t+=c.w*h}
  c.e.setAttribute('transform',`translate(${c.x.toFixed(1)} ${(c.y*k).toFixed(1)}) scale(${z} ${(k*z).toFixed(3)})`);
  c.k.setAttribute('transform',`rotate(${(c.t*57.2958).toFixed(2)})`)}};
 // 指やマウスで動かす
 let g=null;const pos=v=>{const p=new DOMPoint(v.clientX,v.clientY).matrixTransform(svg.querySelector('[data-o]').getScreenCTM().inverse());return[p.x,p.y/tilt()]};
 svg.addEventListener('pointerdown',v=>{const e=v.target.closest('.cmp');if(!e)return;v.preventDefault();const c=L.find(c=>c.e===e),p=pos(v);g={c,dx:c.x-p[0],dy:c.y-p[1]};svg.setPointerCapture(v.pointerId)});
 svg.addEventListener('pointermove',v=>{if(!g)return;const p=pos(v);g.c.x=p[0]+g.dx;g.c.y=p[1]+g.dy;put(g.c)});
 const up=()=>{if(g){layer(g.c).append(g.c.e);g=null}};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 return{L,add,pop,set,step,get:()=>L.map(c=>c.up?[c.x,c.y,1]:[c.x,c.y])};
}
// 「増やす・減らす・並べる・磁力線」ボタン
function tools(id,C,ring,lines){
 $(id).innerHTML='<button class="main">方位磁石を増やす</button><button>1つ減らす</button><button>まわりに並べる</button><button></button>';
 const b=$(id).children;let on=true,n=0;const free=[[-200,-150],[200,-150],[200,150],[-200,150],[0,-150],[0,150],[-260,0],[260,0]];
 b[0].onclick=()=>{const p=free.find(p=>C.L.every(c=>Math.hypot(c.x-p[0],c.y-p[1])>50))||[(n++%5)*60-120,-170];C.add(...p)};
 b[1].onclick=C.pop;b[2].onclick=()=>C.set(ring);
 const t=()=>{b[3].textContent=on?'磁力線をかくす':'磁力線を見せる';lines.style.opacity=on?1:0};b[3].onclick=()=>{on=!on;t()};t();return()=>{on=true;t()}; // 磁力線を表示に戻す関数
}
const head=(x,y,a)=>`<path d="M8 0L-6 6.5V-6.5Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})"/>`;

/* コイル型の磁界。xs の位置に、上側は手前向き・下側は奥向きの電流が流れていると考える。
   棒磁石も、まわりの磁界は同じ形なので同じ計算を使う。 */
function solenoid(xs,R){
 const B=(x,y)=>{let bx=0,by=0;for(const a of xs){const d=x-a,u=y+R,v=y-R,p=1/(d*d+u*u+30),q=1/(d*d+v*v+30);bx+=u*p-v*q;by+=d*(q-p)}return[bx,by]};
 // 磁力線：中央の断面を同じ磁束ごとに区切り、そこから磁界の向きにたどる。st が小さいほど本数が多い
 const lines=(st,sg)=>{let d='M-900 0H900',a=head(250,0,sg>0?0:180)+head(-250,0,sg>0?0:180),acc=0,next=st;
  for(let y=0;y<R-3;y+=1){acc+=B(0,y+.5)[0];if(acc<next)continue;next+=st;
   let x=0,q=-(y+1);const pt=[[0,q]];
   for(let n=0;n<700;n++){const h=clamp(Math.hypot(x,q)*.03,2.5,14);let b=B(x,q),m=Math.hypot(...b)||1;
    const mx=x+b[0]/m*h/2,my=q+b[1]/m*h/2;b=B(mx,my);m=Math.hypot(...b)||1;x+=b[0]/m*h;q+=b[1]/m*h;
    if(x<=0&&n>3){pt.push([0,q]);break}pt.push([x,q]);if(Math.abs(x)>900||Math.abs(q)>900)break}
   // 矢印を置く場所：外側の、横に開いたところと上のところ
   const ar=[];const i=pt.findIndex((p,n)=>n&&p[1]<-R&&pt[n-1][1]>=-R);
   if(i>1)ar.push(i);if(pt.at(-1)[0]===0)ar.push(pt.length-1);
   for(const sx of[1,-1])for(const sy of[1,-1]){d+='M'+pt.map(p=>(p[0]*sx).toFixed(1)+' '+(p[1]*sy).toFixed(1)).join('L');
    for(const n of ar){if(n===pt.length-1&&sx<0)continue;const p=pt[n],o=pt[n-1];let an=Math.atan2((p[1]-o[1])*sy,(p[0]-o[0])*sx)*57.2958;if(sx<0)an+=180;if(sg<0)an+=180;a+=head(p[0]*sx,p[1]*sy,an)}}}
  return`<path d="${d}" fill="none" stroke="var(--field)" stroke-width="2.2"/><g fill="var(--field)">${a}</g>`};
 return{B,lines};
}
const svgBase=(id,mid)=>{$(id).innerHTML=`<g data-o transform="translate(320 215)">${mid}</g>`};

/* ---- 1. 磁石 ---- */
{
svgBase('gs','<g id="gr"><g id="gl"></g><g><rect x="-115" y="-36" width="115" height="72" fill="var(--s)"/><rect width="115" y="-36" height="72" fill="var(--n)"/></g></g><g id="gt"></g><g id="gc"></g>');
const F=solenoid([...Array(24)].map((_,i)=>-110+i*220/23),34),M={to:0,a:0};
$('gl').innerHTML=F.lines(3.3,1);
const field=(x,y)=>{const c=Math.cos(M.a),s=Math.sin(M.a),b=F.B(x*c+y*s,-x*s+y*c);return[b[0]*c-b[1]*s,b[0]*s+b[1]*c]};
// 磁石の上には置けないようにする
const avoid=c=>{const ex=145-Math.abs(c.x),ey=66-Math.abs(c.y);if(ex>0&&ey>0){if(ex<ey)c.x=(c.x<0?-1:1)*145;else c.y=(c.y<0?-1:1)*66}};
const C=compasses($('gs'),()=>$('gc'),field,{avoid});
const T=tools('gb',C,[[-200,0],[-160,-110],[0,-120],[160,-110],[200,0],[160,110],[0,120],[-160,110]],$('gl'));
$('gflip').onclick=()=>{M.to+=Math.PI};
const step=dt=>{M.a=calm?M.to:ease(M.a,M.to,dt,5);$('gr').setAttribute('transform',`rotate(${(M.a*57.2958).toFixed(2)})`);
 const c=Math.cos(M.a)*57,s=Math.sin(M.a)*57;
 $('gt').innerHTML=`<text x="${c}" y="${s+15}" text-anchor="middle" class="pole">N</text><text x="${-c}" y="${-s+15}" text-anchor="middle" class="pole">S</text>`;C.step(dt)};
animate($('gs'),step);
parts.magnet={get:()=>({to:M.to,c:C.get()}),start:d=>{T();if(d)M.to=M.a=d.to;C.set(d?.c||[[-190,-120],[0,-120],[190,-120]]);step(0)}};
}

/* ---- 2. まっすぐな導線 ---- */
{
svgBase('ws','<clipPath id="wcl"><rect x="-299" y="-204" width="598" height="408" rx="16"/></clipPath><g id="wu"></g><g id="wb"></g><g id="wl"></g><g id="wc1"></g><g id="wo"></g><g id="wc2"></g>');
const M={i:0,k:.46,top:false,ph:0};
const I=()=>+$('wi').value;
const field=(x,y)=>{const r=x*x+y*y+60;return[M.i*6*y/r,-M.i*6*x/r-.0004]}; // 電流が0のときは北（上）を向く
const avoid=c=>{const r=Math.hypot(c.x,c.y);if(r<46){const s=r?46/r:1;c.x=r?c.x*s:46;c.y*=s}};
const C=compasses($('ws'),c=>c.y<0?$('wc1'):$('wc2'),field,{avoid,h:170,w:260,tilt:()=>M.k});
const T=tools('wt',C,[...Array(8)].map((_,n)=>[130*Math.cos(n*Math.PI/4),130*Math.sin(n*Math.PI/4)]),$('wl'));
$('wflip').onclick=()=>{$('wi').value=-I();say()};
const view=v=>{M.top=v;$('wv').textContent=v?'ななめから見る':'真上から見る'};$('wv').onclick=()=>view(!M.top);
let key='';
const step=dt=>{M.i=ease(M.i,I(),dt);M.k=calm?(M.top?1:.46):ease(M.k,M.top?1:.46,dt,6);M.ph=(M.ph+dt*M.i*.6+1)%1;
 const k=M.k,h=Math.sqrt(Math.max(0,1-k*k))*200,i=M.i;
 const nk=i.toFixed(3)+k.toFixed(3);
 if(nk!==key){key=nk;let o='',a='';
  if(Math.abs(i)>.06)for(let n=0,r=44;r<520&&n<14;n++,r=44*Math.exp(n/(1.1*Math.abs(i)))){o+=`<circle r="${r.toFixed(1)}" vector-effect="non-scaling-stroke"/>`;
   for(const t of[0,90,180,270]){const c=t/57.2958;a+=head(r*Math.cos(c),r*Math.sin(c),t+(i>0?-90:90))}}
  $('wl').innerHTML=`<g clip-path="url(#wcl)" transform="scale(1 ${k})"><g fill="none" stroke="var(--field)" stroke-width="2.2">${o}</g><g fill="var(--field)">${a}</g></g>`;
  $('wb').innerHTML=`<rect x="-300" y="${-205*k+14*(1-k)}" width="600" height="${410*k}" rx="16" fill="color-mix(in srgb,var(--c) 70%,var(--ink))"/><rect x="-300" y="${-205*k}" width="600" height="${410*k}" rx="16" fill="color-mix(in srgb,var(--c) 45%,var(--bg))" stroke="var(--line)" stroke-width="2"/><text x="-282" y="${-205*k+26}">↑北</text>`}
 $('wu').innerHTML=`<path d="M0 0V${h*.98}" stroke="var(--a)" stroke-width="13"/>`;
 let c='';if(h>30&&Math.abs(i)>.05)for(let n=0;n<3;n++){const t=((n+M.ph)/3)*(h-16);c+=`<path d="M0 -11L9 7H-9Z" fill="var(--ink)" stroke="var(--bg)" stroke-width="2" transform="translate(0 ${-t-8}) scale(1 ${i>0?1:-1})"/>`}
 const z=clamp((k-.6)/.4,0,1);
 $('wo').innerHTML=`<path d="M0 0V${-h}" stroke="var(--a)" stroke-width="13" stroke-linecap="round"/>${c}<g opacity="${z}"><circle r="19" fill="var(--bg)" stroke="var(--a)" stroke-width="5"/>${i>.05?'<circle r="6" fill="var(--a)"/>':i<-.05?'<path d="M-10 -10L10 10M10 -10L-10 10" stroke="var(--a)" stroke-width="5"/>':''}</g>`;
 C.step(dt)};
const say=()=>{const i=I();$('wio').textContent=i?`${i>0?'上向き':'下向き'} ${Math.abs(i)}`:'0';
 $('wsay').innerHTML=i?`電流は<b>${i>0?'上向き':'下向き'}</b>。真上から見ると、磁界は<b>${i>0?'反時計回り':'時計回り'}</b>です。電流が大きいほど、また導線に近いほど、磁界は強くなります。`:'電流が0なので、方位磁石のN極は北を指します。'};
$('wi').oninput=say;
animate($('ws'),step);
parts.wire={get:()=>({i:I(),top:M.top,c:C.get()}),start:d=>{T();if(d){$('wi').value=d.i;view(!!d.top)}C.set(d?.c||[[150,0],[0,130],[-150,0],[0,-130]]);say();step(0)}};
}

/* ---- 2-2. 南北に寝かせた導線と、平行に置いた方位磁石 ---- */
{
$('ps').innerHTML='<rect x="8" y="8" width="404" height="414" rx="16" fill="color-mix(in srgb,var(--c) 45%,var(--bg))" stroke="var(--line)" stroke-width="2"/><text x="24" y="36">↑北</text><g data-o transform="translate(210 215)"><g id="pc1"></g><g id="pw"></g><g id="pc2"></g><g id="pt"></g></g><g id="pi" transform="translate(530 215)"></g>';
const M={i:0,ph:0},I=()=>+$('pin').value,E=.02; // E は地球の磁界
// 針は「地球の磁界（北向き）」と「電流の磁界（東西向き）」を合わせた向きを指す
const field=(x,y,c)=>[(c.up?1:-1)*M.i*E*.45/(1+(x/75)**2),-E];
const avoid=c=>{c.y=c.up?Math.min(c.y,-62):Math.max(c.y,62)};
const C=compasses($('ps'),c=>c.up?$('pc2'):$('pc1'),field,{w:145,h:140,size:1.7,avoid});
$('pflip').onclick=()=>{$('pin').value=-I();say()};
const step=dt=>{M.i=ease(M.i,I(),dt);M.ph=(M.ph+dt*M.i*.35+1)%1;const i=M.i,A=Math.abs(i),on=A>.05,sg=i>0?1:-1;
 let w='<path d="M0 -205V205" stroke="var(--a)" stroke-width="9" opacity=".85"/>';
 if(on)for(let n=0;n<5;n++)w+=`<path d="M0 -11L9 7H-9Z" fill="var(--ink)" stroke="var(--bg)" stroke-width="2" transform="translate(0 ${190-(n+M.ph)*76}) scale(1 ${sg})"/>`;
 $('pw').innerHTML=w;C.step(dt);
 $('pt').innerHTML=C.L.map(c=>`<text class="halo" x="${c.x+(c.x>30?-56:56)}" y="${c.y+6}" text-anchor="${c.x>30?'end':'start'}">導線の${c.up?'上':'下'}</text>`).join('');
 // 南側から見た断面図
 const R=72,l=A*13,ar=(y,d)=>on?`<path d="M${-d*l} ${y-4}H${d*(l-4)}V${y-13}L${d*(l+14)} ${y}L${d*(l-4)} ${y+13}V${y+4}H${-d*l}Z" fill="#12a594" stroke="#16181d" stroke-width="2"/>`:'';
 $('pi').innerHTML=`<text y="-176" text-anchor="middle">南から見ると</text><text x="-84" y="-134" text-anchor="middle" style="font-size:15px">西</text><text x="84" y="-134" text-anchor="middle" style="font-size:15px">東</text>`
  +(on?`<circle r="${R}" fill="none" stroke="var(--field)" stroke-width="2.5"/><g fill="var(--field)">${head(R,0,90*sg)}${head(-R,0,-90*sg)}</g>`:'')
  +[-R,R].map(y=>`<rect x="-50" y="${y-19}" width="100" height="38" rx="10" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>`).join('')+ar(-R,sg)+ar(R,-sg)
  +`<circle r="17" fill="var(--bg)" stroke="var(--a)" stroke-width="5"/>${!on?'':i>0?'<path d="M-9 -9L9 9M9 -9L-9 9" stroke="var(--a)" stroke-width="5"/>':'<circle r="6" fill="var(--a)"/>'}<text y="-104" text-anchor="middle" style="font-size:15px">導線の上</text><text y="114" text-anchor="middle" style="font-size:15px">導線の下</text><text y="168" text-anchor="middle" style="font-size:14px">緑：電流による磁界</text>`};
const say=()=>{const i=I();$('pflip').disabled=!i;$('pio').textContent=i?`${i>0?'南→北':'北→南'} ${Math.abs(i)}`:'0';
 $('psay').innerHTML=i?`電流は<b>${i>0?'南から北':'北から南'}</b>。N極は、導線の<b>上</b>では<b>${i>0?'東（右）':'西（左）'}</b>へ、<b>下</b>では<b>${i>0?'西（左）':'東（右）'}</b>へふれます。電流を大きくすると、ふれも大きくなります。`:'電流が0なので、針は北を指し、導線と平行になります。電流を流すと、どちらへふれるかな？'};
$('pin').oninput=say;
const mode=p=>{M.on=p;press($('wm1'),!p);press($('wm2'),p);$('wlab1').hidden=p;$('wlab2').hidden=!p};
$('wm1').onclick=()=>mode(false);$('wm2').onclick=()=>mode(true);mode(false);
animate($('ps'),step);
// on（どちらの実験を見ているか）はリセットしても変えない
parts.wire2={home:()=>mode(false),get:()=>({i:I(),on:M.on,c:C.get()}),start:d=>{if(d){$('pin').value=d.i;if(d.c)mode(d.on)}C.set(d?.c||[[0,-95,1],[0,95]]);say();step(0)}};
}

/* ---- 3. コイル ---- */
{
svgBase('cs','<g id="cb"></g><g id="cl"></g><g id="cf"></g><g id="ca"></g><g id="cp"></g><g id="cc"></g>');
const R=64,LEN=250,M={i:0,ph:0,n:0,F:null};
const I=()=>+$('ci').value,N=()=>+$('cn').value;
const field=(x,y)=>{const b=M.F.B(x,y);return[b[0]*M.i/M.k,b[1]*M.i/M.k-.0004]};
const C=compasses($('cs'),()=>$('cc'),field,{h:185});
const T=tools('ct',C,[[-200,0],[-170,-120],[0,-130],[170,-120],[200,0],[170,120],[0,130],[-170,120],[0,0]],$('cl'));
$('cflip').onclick=()=>{$('ci').value=-I();say()};
// 手前側の巻き線の曲線
const bez=(x,p,t)=>{const u=1-t,q=[[x,-R],[x-16,-R*.55],[x+p/2-16,R*.55],[x+p/2,R]],w=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];return[0,1].map(a=>q.reduce((s,v,n)=>s+v[a]*w[n],0))};
let key='';
const build=n=>{M.n=n;const p=LEN/n,x0=-LEN/2;// 巻数が少ないときも磁力線がなめらかになるように、1巻きを k 個に分けて計算する
 const k=M.k=Math.ceil(10/n);M.F=solenoid([...Array(n*k)].map((_,j)=>x0+(j+.5)*p/k),R);M.fx=0;for(let y=0;y<R-3;y++)M.fx+=M.F.B(0,y+.5)[0]; // 少なくとも2本は磁力線をかく
let f='',b='';
 for(let j=0;j<n;j++){const x=x0+j*p;f+=`M${x} ${-R}C${x-16} ${-R*.55} ${x+p/2-16} ${R*.55} ${x+p/2} ${R}`;if(j<n-1)b+=`M${x+p/2} ${R}C${x+p/2+16} ${R*.55} ${x+p+16} ${-R*.55} ${x+p} ${-R}`}
 const e=x0+LEN-p/2;
 $('cb').innerHTML=`<path d="${b}" fill="none" stroke="color-mix(in srgb,var(--a) 55%,var(--bg))" stroke-width="7" stroke-linecap="round"/>`;
 $('cf').innerHTML=`<path d="${f}" fill="none" stroke="var(--a)" stroke-width="8" stroke-linecap="round"/><path d="M${x0} ${-R}C${x0-34} ${-R} ${x0-34} ${-R+10} ${x0-34} 0V196H-45M${e} ${R}V196H45" fill="none" stroke="var(--a)" stroke-width="5" stroke-linejoin="round"/><g id="cbat"></g>`;key=''};
const step=dt=>{if(N()!==M.n)build(N());M.i=ease(M.i,I(),dt);const i=M.i,A=Math.abs(i),n=M.n,p=LEN/n;
 const nk=i.toFixed(3);
 if(nk!==key){key=nk;$('cl').innerHTML=A>.06?M.F.lines(Math.min(5.6/A*M.k,M.fx/2.4),i):'';
  $('cbat').innerHTML=`<rect x="-45" y="181" width="90" height="30" rx="5" fill="#3a3f49"/><rect x="${i>=0?-45:11}" y="181" width="34" height="30" rx="5" fill="#e08a2e"/><text x="-28" y="203" text-anchor="middle" style="fill:#fff;font-size:20px">${i>=0?'＋':'−'}</text><text x="28" y="203" text-anchor="middle" style="fill:#fff;font-size:20px">${i>=0?'−':'＋'}</text>`;
  const b=(x,nn)=>`<g transform="translate(${x} 0)" opacity="${clamp(A*2,0,1)}"><circle r="17" fill="var(--${nn?'n':'s'})"/><text y="8" text-anchor="middle" style="fill:#fff;font-size:22px;font-weight:900">${nn?'N':'S'}</text></g>`;
  $('cp').innerHTML=A>.06?b(152,i>0)+b(-152,i<0):''}
 M.ph=(M.ph+dt*i*.45+1)%1;let a='';
 if(A>.05)for(let j=0;j<n;j++){const t=.12+M.ph*.76,q=bez(-LEN/2+j*p,p,t),r=bez(-LEN/2+j*p,p,t+.02),g=Math.atan2(r[1]-q[1],r[0]-q[0])*57.2958+(i>0?0:180);a+=`<path d="M9 0L-6 7V-7Z" transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${g.toFixed(0)})"/>`}
 $('ca').innerHTML=`<g fill="var(--ink)" stroke="var(--bg)" stroke-width="1.5">${a}</g>`;
 C.step(dt)};
const say=()=>{const i=I();$('cio').textContent=i?`${i>0?'正の向き':'逆向き'} ${Math.abs(i)}`:'0';$('cno').textContent=N()+'回';
 $('csay').innerHTML=i?`手前の巻き線を、電流は<b>${i>0?'下':'上'}向き</b>に流れています。右手の4本の指を電流の向きに合わせてにぎると、親指は<b>${i>0?'右':'左'}</b>。これがコイルの中の磁界の向きで、<b>${i>0?'右':'左'}端がN極</b>になります。`:'電流が0なので、コイルは磁石になりません。方位磁石のN極は北（上）を指します。'};
$('ci').oninput=$('cn').oninput=say;
animate($('cs'),step);
parts.coil={get:()=>({i:I(),n:N(),c:C.get()}),start:d=>{T();if(d){$('ci').value=d.i;$('cn').value=d.n}C.set(d?.c||[[0,0],[215,-60],[0,-130],[-215,-60]]);say();step(0)}};
}
