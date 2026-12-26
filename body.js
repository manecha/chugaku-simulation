// 理科：生物の体のつくりとはたらき（中2）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#6f808a',OR='#e0782a',f1=v=>v.toFixed(1),f2=v=>v.toFixed(2),rnd=(a,b)=>a+Math.random()*(b-a);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};
const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('')};
// 太さの変わる矢印（(x1,y1)から(x2,y2)へ）
const arrow=(x1,y1,x2,y2,w,c)=>{if(w<.6)return'';const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.6,8+w*.9),b=6+w*.85,mx=x2-ux*h,my=y2-uy*h,q=(x,y,s)=>`${f1(x-uy*s)} ${f1(y+ux*s)}`;
 return`<path d="M${q(x1,y1,w/2)}L${q(mx,my,w/2)}L${q(mx,my,b)}L${f1(x2)} ${f1(y2)}L${q(mx,my,-b)}L${q(mx,my,-w/2)}L${q(x1,y1,-w/2)}Z" fill="${c}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`};
const mark=(x,y,s,c='#fff',r=14)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="2.5"/><text x="${f1(x)}" y="${f1(y+5.5)}" text-anchor="middle" style="fill:${INK};font-size:16px;font-weight:900">${s}</text>`;

/* ---- 光合成の実験：ふ入りの葉 ---- */
{
// s：0 準備 → 1 光を当てた → 2 脱色した → 3 ヨウ素液につけた　p：いまの段階の進みぐあい　g：予想　cmp：比べるもの
const M={s:0,p:1,g:'',cmp:'',key:''},Q={A:[228,142],B:[228,78],C:[372,142]},F0=318,F1=426;
const LEAF='M96 142C170 26 400 14 524 142C400 268 170 258 96 142Z',IN='M160 142C220 72 388 60 462 142C388 222 220 214 160 142Z';
const NEXT=['光を当てる','脱色する','ヨウ素液につける','実験おわり'],WHY=['葉の一部を、アルミはくでおおった','光を当てて、デンプンをつくらせる','緑色をぬいて、色の変化を見やすくする','ヨウ素液で、デンプンのある所を青紫色にする'];
const again=()=>{M.s=0;M.p=1;M.cmp='';M.key=''};$('bdare').onclick=again;
$('bdago').onclick=()=>{if(M.p>=1&&M.s<3){M.s++;M.p=calm?1:0}};
$('bdag').innerHTML=['A','B','C'].map(n=>`<button data-k="${n}">${n}</button>`).join('');
$('bdag').onclick=e=>{const b=e.target.closest('button');if(b)M.g=M.g.includes(b.dataset.k)?M.g.replace(b.dataset.k,''):M.g+b.dataset.k};
const sc=btns('bdac',[['AB','葉緑体は必要？'],['AC','光は必要？']],()=>M.cmp,k=>{M.cmp=k});
const step=dt=>{if(M.p<1)M.p=Math.min(1,M.p+dt/(M.s===1?2.4:2));
 const k=[M.s,M.p,M.g,M.cmp].join();if(k===M.key)return;M.key=k;
 const{s,p}=M,pale='#f3efd4',done=s===3&&p>=1,lit=s===1?Math.min(1,p*4):0,foil=s<2?1:s===2?clamp(1-p*3,0,1):0;
 let g='#5fae4a',w='#f8f7ec',liq='';
 if(s===2){const q=clamp((p-.3)/.7,0,1);g=mix(g,pale,q);w=mix(w,pale,q);liq=mix('#eef4f0','#b9dba0',q)}
 if(s===3){g=mix(pale,'#e6cf8c',p);w=g;liq='#d9a65a'}
 let o=card()+`<rect x="10" y="10" width="600" height="252" rx="14" fill="${liq||mix('#ffffff','#fff3bf',lit)}" opacity="${liq?.6:1}"/>`;
 if(lit>0){for(let i=0;i<9;i++)o+=ln(110+i*50,18,98+i*50,46,'#ffc21a',5,`opacity="${f2(lit)}"`);o+=`<circle cx="572" cy="48" r="22" fill="#ffd21f" stroke="${OR}" stroke-width="3" opacity="${f2(lit)}"/>`}
 o+=`<path d="M96 142C74 145 56 152 40 168" fill="none" stroke="#8aa65c" stroke-width="8" stroke-linecap="round"/><path d="${LEAF}" fill="${w}" stroke="${INK}" stroke-width="3"/><path d="${IN}" fill="${g}"/>`;
 // 青紫色になるのは「葉緑体があって、光が当たった所」だけ
 if(s===3)o+=`<clipPath id="bdaq"><path d="M0 0H${F0}V450H0ZM${F1} 0H620V450H${F1}Z"/></clipPath><path d="${IN}" fill="${mix(pale,'#3a2a7a',p)}" clip-path="url(#bdaq)"/>`;
 if(foil>0)o+=`<g transform="translate(0 ${f1(-(1-foil)*70)})" opacity="${f2(foil)}"><rect x="${F0}" y="34" width="${F1-F0}" height="204" rx="8" fill="#c3ccd2" stroke="#7d8b94" stroke-width="3"/><path d="M${F0+14} 48l20 20l-12 22M${F1-14} 226l-20 -18l10 -20" fill="none" stroke="#eef3f5" stroke-width="4"/>${tx((F0+F1)/2,104,'アルミはく',INK,15)}</g>`;
 const nx={A:'緑色の所',B:'白い所（ふ）',C:s<2?'おおった所':'おおっていた所'};
 for(const n in Q){const[x,y]=Q[n];if(M.g.includes(n))o+=`<circle cx="${x}" cy="${y}" r="21" fill="none" stroke="${RC}" stroke-width="3.5" stroke-dasharray="7 5"/>`;o+=mark(x,y,n,M.cmp.includes(n)&&done?'#ffd21f':'#fff')}
 o+=tx(310,257,(s?`手順${s}　`:'準備　')+WHY[s],s?GR:INK,16);
 // 条件と結果の表。くらべている2つの列と、ちがっている行に色をつける
 const X={A:220,B:365,C:510},Y=[292,328,364,406],cp=done?M.cmp:'',row=cp==='AB'?1:cp==='AC'?2:0;
 for(const n in X)if(cp.includes(n))o+=`<rect x="${X[n]-68}" y="272" width="136" height="166" rx="12" fill="#fff0a8"/>`;
 if(row)o+=`<rect x="14" y="${Y[row]-20}" width="592" height="32" rx="8" fill="none" stroke="${RC}" stroke-width="3"/>`;
 for(const y of[308,344,380])o+=ln(20,y,600,y,'#d3e0e7',1.5);
 const yes='○ ある',no='× ない';
 for(const[i,t]of[[1,'葉緑体'],[2,'光'],[3,'デンプン']])o+=tx(24,Y[i]+4,t,INK,17,'start');
 for(const n in X)o+=tx(X[n],Y[0],`${n}　${nx[n]}`,INK,14)+tx(X[n],Y[1]+4,n==='B'?no:yes,n==='B'?RC:GR,17)+tx(X[n],Y[2]+4,n==='C'?'× 当たらない':'○ 当たる',n==='C'?RC:GR,17)+(done?tx(X[n],Y[3],n==='A'?'できた':'できない',n==='A'?'#3a2a7a':GY,19)+tx(X[n],Y[3]+20,n==='A'?'（青紫色）':'（変化なし）',GY,13):tx(X[n],Y[3]+6,'？',GY,22));
 $('bda1').innerHTML=o;
 $('bdago').textContent=NEXT[s];$('bdago').disabled=p<1||s===3;sc();$('bdac').querySelectorAll('button').forEach(b=>b.disabled=!done);$('bdag').querySelectorAll('button').forEach(b=>{press(b,M.g.includes(b.dataset.k));b.disabled=s>0});
 put('bdasay',s===0?'A・B・Cは、葉緑体と光の条件が少しずつちがいます（図の下の表）。葉は<b>前の晩から暗い所</b>に置き、はじめにあったデンプンをなくしてあります。':
  s===1?'葉緑体があって光が当たった所では、光合成が進みます。でも、見た目ではまだわかりません。':
  s===2?'<b>あたためたエタノール</b>につけると、葉の緑色がぬけます。エタノールは火がつきやすいので、直接火にかけず、湯であたためます。':
  !done?'青紫色になった所に、デンプンがあります。':
  M.cmp==='AB'?'<b>AとB</b>は、光はどちらも当たり、ちがうのは<b>葉緑体だけ</b>。デンプンができたのはAなので、光合成には<b>葉緑体が必要</b>だとわかります。':
  M.cmp==='AC'?'<b>AとC</b>は、葉緑体はどちらにもあり、ちがうのは<b>光だけ</b>。デンプンができたのはAなので、光合成には<b>光が必要</b>だとわかります。':
  `${M.g?(M.g==='A'?'<b>予想どおり！</b> ':'<b>予想とちがったね。</b> '):''}デンプンができたのは<b>Aだけ</b>でした。③のボタンで、ちがう条件が1つだけの2か所を比べよう。`)};
animate($('bda1'),step);
parts.leafexp={get:()=>({g:M.g}),start:d=>{if(d)M.g=d.g;again();step(0)}};
}

/* ---- 光合成と呼吸 ---- */
{
const M={l:80,L:80,m:'two',B:0,t:0,key:''},O2=BL,CO=OR;
inp('bdbl',v=>{M.l=v});
const sm=btns('bdbm',[['two','別々に見る'],['net','合わせて見る']],()=>M.m,k=>{M.m=k});
const step=dt=>{M.L=ease(M.L,M.l,dt,10);M.B=ease(M.B,M.m==='net'?1:0,dt,8);
 const k=[M.L.toFixed(2),M.L%1===0,M.B.toFixed(3),M.B%1===0].join();if(k===M.key)return;M.key=k;
 const L=M.L,ph=L/20,re=1,net=ph-re,sky=mix('#26364f','#e2f3fb',L/55),W=7;   // 光の強さ20で、光合成と呼吸の量が同じになる
 let o=card(sky);
 if(L<30)for(const[x,y]of[[60,60],[150,34],[470,36],[590,90],[240,70]])o+=`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity="${f2(1-L/30)}"/>`;
 o+=`<g opacity="${f2(clamp(L/25,0,1))}"><circle cx="310" cy="48" r="${f1(16+L*.12)}" fill="#ffd21f"/>`;for(let i=0;i<10;i++){const a=i*Math.PI/5,r=24+L*.12;o+=ln(310+Math.cos(a)*r,48+Math.sin(a)*r,310+Math.cos(a)*(r+L*.12),48+Math.sin(a)*(r+L*.12),'#ffc21a',4)}o+='</g>';
 o+=`<path d="M0 392H620V432a18 18 0 0 1 -18 18H18a18 18 0 0 1 -18 -18Z" fill="${mix('#4b4a3c','#cdb78f',L/55)}"/>`;
 // 植物（はち植え）
 o+=`<path d="M310 360C308 300 312 230 310 150" fill="none" stroke="#4f9a40" stroke-width="9" stroke-linecap="round"/>`;
 const lf=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C20 -34 74 -34 100 0C74 30 20 30 0 0Z" fill="#6cbb52" stroke="#3f8a35" stroke-width="3"/><path d="M4 0H88" stroke="#3f8a35" stroke-width="2.5"/></g>`;
 o+=lf(310,300,-18,.8)+lf(310,300,198,.8)+lf(310,240,-28,.85)+lf(310,240,208,.85)+lf(310,185,-42,.7)+lf(310,185,222,.7)+lf(310,158,-90,.6);
 o+=`<path d="M262 352H358L346 416H274Z" fill="#c9764a" stroke="${INK}" stroke-width="3"/><rect x="256" y="344" width="108" height="16" rx="5" fill="#d98a5c" stroke="${INK}" stroke-width="3"/>`;
 const a=1-M.B,g=(x,y,s)=>tx(x,y,s,INK,17);
 if(a>.02){o+=`<g opacity="${f2(a)}"><rect x="22" y="112" width="180" height="216" rx="16" fill="#fff" opacity=".88"/><rect x="418" y="112" width="180" height="216" rx="16" fill="#fff" opacity=".88"/>`+tx(112,140,'光合成',GR,20)+tx(508,140,'呼吸',RC,20);
  const w=ph*W;
  o+=L<1?tx(112,232,'していない',GY,17):tx(112,176,'二酸化炭素をとり入れる',CO,14)+arrow(40,206,216,206,Math.max(3,w*.8),CO)+tx(112,262,'酸素を出す',O2,14)+arrow(216,292,40,292,Math.max(3,w*.8),O2);
  o+=tx(508,176,'酸素をとり入れる',O2,14)+arrow(580,206,404,206,W*.8,O2)+tx(508,262,'二酸化炭素を出す',CO,14)+arrow(404,292,580,292,W*.8,CO)+'</g>'}
 if(M.B>.02){const w=Math.abs(net)*W*.8,day=net>0,z=Math.abs(net)<.12;
  o+=`<g opacity="${f2(M.B)}"><rect x="22" y="112" width="180" height="216" rx="16" fill="#fff" opacity=".88"/><rect x="418" y="112" width="180" height="216" rx="16" fill="#fff" opacity=".88"/>`+tx(112,150,'二酸化炭素',CO,18)+tx(508,150,'酸素',O2,18);
  if(z)o+=tx(112,226,'出入りがない',GY,16)+tx(112,250,'ように見える',GY,16)+tx(508,226,'出入りがない',GY,16)+tx(508,250,'ように見える',GY,16);
  else o+=(day?arrow(40,226,216,226,Math.max(3,w),CO):arrow(216,226,40,226,Math.max(3,w),CO))+tx(112,296,day?'全体ではとり入れる':'全体では出す',CO,15)+(day?arrow(404,226,580,226,Math.max(3,w),O2):arrow(580,226,404,226,Math.max(3,w),O2))+tx(508,296,day?'全体では出す':'全体ではとり入れる',O2,15);
  o+='</g>'}
 $('bdb1').innerHTML=o;sm();
 const v=Math.round(L);$('bdblo').textContent=v<1?'0（真っ暗）':v<45?v+'（弱い）':v+'（強い）';
 cellsV('bdbcell',[['光合成',v<1?'していない':ph<1.12?'弱い':'さかん'],['呼吸','いつもしている']]);
 const z=Math.abs(net)<.12;
 put('bdbsay',v<1?'光がないと<b>光合成はできません</b>。<b>呼吸だけ</b>をしているので、酸素をとり入れて二酸化炭素を出します。夜はこの状態です。':
  z?'光が弱いとき、光合成と呼吸の量が<b>ちょうど同じ</b>になることがあります。とり入れる量と出す量が等しいので、気体の<b>出入りがないように見えます</b>。どちらも止まってはいません。':
  net<0?'光がとても弱いと、光合成より<b>呼吸のほうが多く</b>なります。全体では、酸素をとり入れて二酸化炭素を出しています。':
  '昼も<b>呼吸はしています</b>。でも、<b>光合成で出入りする量のほうが多い</b>ので、全体では二酸化炭素をとり入れて酸素を出しているように見えます。「合わせて見る」でも確かめよう。')};
animate($('bdb1'),step);
parts.photoresp={get:()=>({l:M.l,m:M.m}),start:d=>{if(d){M.l=d.l;M.m=d.m}M.L=M.l;M.B=M.m==='net'?1:0;M.key='';setv('bdbl',M.l,1);step(0)}};
}

/* ---- 蒸散：ワセリンと引き算 ---- */
{
// q：葉の表・葉の裏・茎から出る水の量（0.1cm³単位）
const N=['A','B','C','D'],HAS=[[1,1,1],[0,1,1],[1,0,1],[0,0,1]],T1=['何もぬらない','葉の表にぬる','葉の裏にぬる','葉の両面にぬる'],PN=['葉の表','葉の裏','茎'];
const M={q:[12,40,3],p:0,run:false,x:'A',y:'C',key:''},tot=i=>HAS[i].reduce((s,h,j)=>s+h*M.q[j],0),d1=v=>(v/10).toFixed(1);
$('bdtgo').onclick=()=>{if(M.p>=1)M.p=0;M.run=true;if(calm){M.p=1;M.run=false}};
$('bdtnew').onclick=()=>{let q;do{q=[Math.round(rnd(8,20)),Math.round(rnd(30,48)),Math.round(rnd(2,6))]}while(q.join()===M.q.join());M.q=q;M.p=0;M.run=false;M.key=''};
const B=N.map(n=>[n,n]),sx=btns('bdtx',B,()=>M.x,k=>{M.x=k}),sy=btns('bdty',B,()=>M.y,k=>{M.y=k});
const step=dt=>{if(M.run){M.p=Math.min(1,M.p+dt/3);if(M.p>=1)M.run=false}
 const k=[M.q,M.p,M.run,M.x,M.y].join();if(k===M.key)return;M.key=k;
 const done=M.p>=1;let o=card();
 for(let i=0;i<4;i++){const x=85+i*150,h=HAS[i],top=212,bot=372,w0=228,dy=tot(i)/10*M.p*17,wl=w0+dy,sel=done&&(M.x===N[i]||M.y===N[i]);
  if(sel)o+=`<rect x="${x-70}" y="8" width="140" height="434" rx="14" fill="${M.x===N[i]?'#ffe98a':'#dbe6ec'}" opacity=".6"/>`;
  // 試験管
  o+=`<path d="M${x-22} ${f1(wl)}V${bot-22}a22 22 0 0 0 44 0V${f1(wl)}Z" fill="#bfe3f5"/><rect x="${x-22}" y="${f1(wl-7)}" width="44" height="7" fill="#f2cf5b"/>`;
  // 枝と葉
  o+=`<path d="M${x} 350V74" stroke="#7a9a4a" stroke-width="7" stroke-linecap="round"/>`;
  const lf=(y,s)=>{const up=h[0]?'#5fae4a':'#dfe6b8',un=h[1]?'#a5d08a':'#dfe6b8';return`<g transform="translate(${x} ${y}) scale(${s} 1)"><path d="M0 0C14 -26 44 -30 60 -14C48 -8 24 -4 0 0Z" fill="${up}" stroke="${h[0]?'#3f8a35':'#b59b2c'}" stroke-width="${h[0]?2.5:4}"/><path d="M0 0C24 -4 48 -8 60 -14C54 8 22 16 0 0Z" fill="${un}" stroke="${h[1]?'#3f8a35':'#b59b2c'}" stroke-width="${h[1]?2.5:4}"/></g>`};
  o+=lf(180,1)+lf(166,-1)+lf(134,.9)+lf(120,-.9)+lf(88,.7)+lf(82,-.7);
  o+=`<path d="M${x-22} ${top-8}V${bot-22}a22 22 0 0 0 44 0V${top-8}" fill="none" stroke="#7d93a0" stroke-width="4"/><path d="M${x-22} ${w0-7}h-9" stroke="${RC}" stroke-width="3"/>`;
  // 出ていく水蒸気
  if(M.run)for(let j=0;j<7;j++){const src=j<4?1:j<6?0:2;if(!h[src])continue;const ph=(M.p*4+j*.31)%1,sx=src===2?8:(j%2?1:-1)*(38+j*2),y0=src===1?112+j*20:src===0?92+(j-4)*46:200;o+=`<circle cx="${f1(x+sx+Math.sin(ph*6)*4)}" cy="${f1(y0+(src===1?1:-1)*ph*24)}" r="4" fill="#4aa3df" opacity="${f2((1-ph)*.9)}"/>`}
  o+=mark(x,30,N[i],'#fff',16)+tx(x,398,T1[i],INK,14)+tx(x,428,done?d1(tot(i))+' cm³':M.p>0?'…':'？',done?BL:GY,19);
 }
 o+=tx(120,300,'水',BL,14,'start')+tx(120,226,'油',`#9a7a10`,14,'start');
 $('bdt1').innerHTML=o;sx();sy();all('#bdtx button,#bdty button').forEach(b=>b.disabled=!done);
 $('bdtgo').textContent=done?'もう一度見る':'5時間おく';$('bdtgo').disabled=M.run;
 if(!done){put('bdtsay','葉の大きさと枚数がほぼ同じ枝を使います。水面に<b>油</b>をうかべるのは、水面から水が<b>直接蒸発するのを防ぐ</b>ためです。');return}
 const i=N.indexOf(M.x),j=N.indexOf(M.y),df=HAS[i].map((v,n)=>v-HAS[j][n]),L=n=>HAS[n].map((v,q)=>v?`<b>${PN[q]}</b>`:`<s style="opacity:.55">${PN[q]}</s>`).join('・'),head=`${M.x}：${L(i)}<br>${M.y}：${L(j)}<br>`;
 const res=tot(i)-tot(j),pos=df.map((v,n)=>v>0?PN[n]:'').filter(Boolean),neg=df.some(v=>v<0),eq=`${d1(tot(i))} − ${d1(tot(j))}`;
 put('bdtsay',i===j?head+'同じ枝どうしでは、引いても0になります。ちがう枝を選ぼう。':
  neg&&pos.length?head+'ちがう場所が2つあるので、引き算しても<b>1つの場所の量は出せません</b>。':
  neg?head+`${M.x}のほうが少ないので引けません。上と下を<b>入れかえよう</b>。`:
  head+`残るのは<b>${pos.join('と')}</b>。<br>${eq} ＝ <b>${d1(res)} cm³</b> が、${pos.join('と')}から出た量です。${pos.length===1?(pos[0]==='葉の裏'?'葉の裏は、水蒸気の出口の<b>気孔</b>が多いので、蒸散がさかんです。':'葉の裏の量とも比べてみよう。'):'もっと細かく分けるには、どの枝を選べばいいかな？'}`)};
animate($('bdt1'),step);
parts.transpire={get:()=>({q:[...M.q],x:M.x,y:M.y}),start:d=>{if(d){M.q=[...d.q];M.x=d.x;M.y=d.y}M.p=0;M.run=false;M.key='';step(0)}};
}

/* ---- 水と養分の通り道 ---- */
{
const M={p:'di',c:'stem',w:0,go:false,nu:false,t:0,key:''},XY=RC,PH='#e8a21a',XN='#8fc3e8',X=150;
$('bdvgo').onclick=()=>{if(M.w>=1){M.w=0;M.go=false}else{M.go=true;if(calm)M.w=1}};
$('bdvnu').onclick=()=>{M.nu=!M.nu;M.key=''};
const sp=btns('bdvp',[['di','双子葉類<span style="display:inline-block">（ホウセンカ）</span>'],['mo','単子葉類<span style="display:inline-block">（トウモロコシ）</span>']],()=>M.p,k=>{M.p=k}),scu=btns('bdvc',[['leaf','葉'],['stem','茎'],['root','根']],()=>M.c,k=>{M.c=k});
// 植物の体（y=80〜420）。水は根から葉へ上がる
const plant=(di,w)=>{const wy=Math.max(80,425-w*370),G='#5fae4a',D='#3f8a35';let o=`<rect x="24" y="338" width="252" height="92" rx="12" fill="${mix('#d8eefa','#f3a6ae',M.go||w>0?.9:0)}" stroke="#7d93a0" stroke-width="3"/>`,red='';
 if(di){o+=`<path d="M${X} 345V70" stroke="${G}" stroke-width="16" stroke-linecap="round"/><path d="M${X} 340V424" stroke="#c9a877" stroke-width="10" stroke-linecap="round"/><path d="M${X} 356l-46 26M${X} 366l48 24M${X} 384l-38 26M${X} 392l38 24" stroke="#c9a877" stroke-width="5" stroke-linecap="round"/>`;
  for(const[y,s,z]of[[260,1,1],[240,-1,1],[180,1,.95],[160,-1,.95],[105,1,.75],[95,-1,.75]]){o+=`<g transform="translate(${X} ${y}) scale(${s*z} ${z}) rotate(-22)"><path d="M0 0H22" stroke="${G}" stroke-width="7"/><path d="M18 0C36 -36 84 -34 112 0C84 32 36 32 18 0Z" fill="#7cc563" stroke="${D}" stroke-width="3"/></g>`;
   if(y>wy)red+=`<g transform="translate(${X} ${y}) scale(${s*z} ${z}) rotate(-22)"><path d="M0 0H104M42 0l14 -17M42 0l14 16M66 0l13 -15M66 0l13 14M54 -14l10 2M54 13l10 -2" stroke="${XY}" stroke-width="3" fill="none" opacity="${f2(clamp((y-wy)/50,0,1))}"/></g>`}
  red+=`<path d="M${X-4} 420V${f1(Math.min(420,wy))}M${X+4} 420V${f1(Math.min(420,wy))}" stroke="${XY}" stroke-width="2.6"/>`}
 else{o+=`<path d="M${X} 345V70" stroke="${G}" stroke-width="18" stroke-linecap="round"/>`;for(const a of[-60,-42,-24,-8,8,24,42,60])o+=`<path d="M${X} 342Q${X+a*.5} 380 ${X+a*1.25} ${422-Math.abs(a)*.35}" fill="none" stroke="#c9a877" stroke-width="4" stroke-linecap="round"/>`;
  for(const[y,s,z]of[[270,1,1],[225,-1,1],[180,1,.95],[135,-1,.9],[95,1,.75]]){const L=`M0 0C30 -60 80 -72 118 -10C82 -44 40 -34 0 18Z`;o+=`<path transform="translate(${X} ${y}) scale(${s*z} ${z})" d="${L}" fill="#7cc563" stroke="${D}" stroke-width="3"/>`;
   if(y>wy)red+=`<path transform="translate(${X} ${y}) scale(${s*z} ${z})" d="M4 -2C34 -52 78 -62 110 -18M4 6C36 -42 78 -54 108 -20" fill="none" stroke="${XY}" stroke-width="2.6" opacity="${f2(clamp((y-wy)/50,0,1))}"/>`}
  red+=`<path d="M${X-5} 400V${f1(Math.min(400,wy))}M${X} 400V${f1(Math.min(400,wy))}M${X+5} 400V${f1(Math.min(400,wy))}" stroke="${XY}" stroke-width="2.4"/>`}
 return o+(w>0?red:'')};
const dye=()=>{const y={leaf:.6,stem:.45,root:.05}[M.c];return clamp((M.w-y)*6,0,1)};
const bundle=(x,y,a,xc,s=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})"><ellipse rx="15" ry="25" fill="#e9f3c9" stroke="#7fa84d" stroke-width="2"/><path d="M-13 -3A15 25 0 0 1 13 -3Z" fill="${M.nu?PH:'#f3d694'}" stroke="#b98a1c" stroke-width="1.5"/>${[[-5,5],[5,5],[0,14]].map(([u,v])=>`<circle cx="${u}" cy="${v}" r="4.6" fill="${xc}" stroke="${INK}" stroke-width="1.4"/>`).join('')}</g>`;
const CX=452,CY=222;
const zoom=di=>{const xc=mix(XN,XY,dye());let o='';
 if(M.c==='stem'){o+=`<circle cx="${CX}" cy="${CY}" r="122" fill="#d5ecb8" stroke="#3f8a35" stroke-width="6"/>`;
  const P=[];if(di)for(let i=0;i<8;i++){const a=i*45-90;P.push([CX+Math.cos(a*Math.PI/180)*82,CY+Math.sin(a*Math.PI/180)*82,a+90,1])}
  else for(const[r,n,q]of[[98,11,0],[64,7,20],[30,3,50]])for(let i=0;i<n;i++){const a=i*360/n+q;P.push([CX+Math.cos(a*Math.PI/180)*r,CY+Math.sin(a*Math.PI/180)*r,a+90,.56])}
  for(const[x,y,a,s]of P)o+=bundle(x,y,a,xc,s);
  if(di)o+=`<circle cx="${CX}" cy="${CY}" r="82" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 6" opacity=".9"/>`;
  o+=tx(CX,82,'茎の横断面',INK,18)+tx(CX,372,di?'維管束が輪のように並ぶ':'維管束がばらばらに散らばる',GR,16)}
 else if(M.c==='leaf'){const x0=312,x1=600;
  o+=`<rect x="${x0}" y="112" width="${x1-x0}" height="212" fill="#eef7dc"/><path d="M${x0} 112H${x1}" stroke="#3f8a35" stroke-width="3"/>`;
  for(let i=0;i<9;i++)o+=`<rect x="${x0+i*32}" y="112" width="32" height="18" fill="#f7fbe9" stroke="#8fae6a" stroke-width="2"/>`;
  const dots=(x,y,w,h)=>{let s='';for(let j=0;j<5;j++)s+=`<circle cx="${f1(x+w*(.28+.44*(j%2)))}" cy="${f1(y+h*(.14+.18*j))}" r="4" fill="#3f9a3f"/>`;return s};
  for(let i=0;i<12;i++){const x=x0+2+i*24;if(x>418&&x<486)continue;o+=`<rect x="${x}" y="133" width="20" height="62" rx="8" fill="#cfe9a8" stroke="#7fa84d" stroke-width="2"/>`+dots(x,133,20,62)}
  for(const[x,y]of[[334,222],[372,212],[408,232],[352,262],[392,272],[508,214],[546,226],[584,214],[524,258],[566,268],[326,286],[580,288]])o+=`<ellipse cx="${x}" cy="${y}" rx="17" ry="14" fill="#cfe9a8" stroke="#7fa84d" stroke-width="2"/><circle cx="${x-6}" cy="${y-3}" r="4" fill="#3f9a3f"/><circle cx="${x+6}" cy="${y+4}" r="4" fill="#3f9a3f"/>`;
  // 葉脈（道管が表側、師管が裏側）
  o+=`<g transform="translate(454 196)"><ellipse rx="31" ry="50" fill="#e9f3c9" stroke="#7fa84d" stroke-width="2.5"/>${[[-12,-24],[4,-32],[14,-16],[-2,-12]].map(([u,v])=>`<circle cx="${u}" cy="${v}" r="7.5" fill="${xc}" stroke="${INK}" stroke-width="1.6"/>`).join('')}<path d="M-28 10H28A31 50 0 0 1 -28 10Z" fill="${M.nu?PH:'#f3d694'}" stroke="#b98a1c" stroke-width="2"/></g>`;
  for(let i=0;i<9;i++){const x=x0+i*32;if(i===2||i===6)o+=`<rect x="${x}" y="306" width="32" height="18" fill="#dff0fa"/><path d="M${x} 306h9q5 9 0 18h-9ZM${x+32} 306h-9q-5 9 0 18h9Z" fill="#8ccf6a" stroke="#3f8a35" stroke-width="2"/>`;else o+=`<rect x="${x}" y="306" width="32" height="18" fill="#f7fbe9" stroke="#8fae6a" stroke-width="2"/>`}
  o+=ln(392,326,392,346,INK,2)+tx(392,362,'気孔',INK,16)+ln(536,326,536,346,INK,2)+tx(536,362,'孔辺細胞',INK,16)+tx(456,84,di?'葉の断面（葉脈は網状脈）':'葉の断面（葉脈は平行脈）',INK,17)+tx(306,126,'表',GR,16,'end')+tx(306,322,'裏',GR,16,'end')}
 else{o+=`<clipPath id="bdvq"><circle cx="${CX}" cy="${CY}" r="122"/></clipPath><circle cx="${CX}" cy="${CY}" r="122" fill="#efe3cc" stroke="#a98a5a" stroke-width="5"/><g clip-path="url(#bdvq)"><path d="M${CX} 60V250Q${CX} 300 ${CX} 312" stroke="#e2c592" stroke-width="74" stroke-linecap="round" fill="none"/>`;
  for(let i=0;i<13;i++)for(const s of[1,-1])o+=`<path d="M${CX+s*37} ${124+i*13}q${s*24} ${i%2?6:-6} ${s*(44+i%3*7)} ${i%2?1:4}" stroke="#d5b57c" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="M${CX-13} 60V312" stroke="${M.nu?PH:'#f3d694'}" stroke-width="10"/><path d="M${CX+9} 60V312" stroke="${xc}" stroke-width="13"/><path d="M${CX+9} 60V312" stroke="${INK}" stroke-width="13" stroke-dasharray="1.5 16" opacity=".35"/></g>`;
  o+=tx(CX,82,di?'根の先（主根と側根をもつ）':'根の先（ひげ根をもつ）',INK,17)+tx(CX+84,262,'根毛',INK,16)+tx(CX,372,'根毛で、土とふれる面積が広くなる',GR,16)}
 return o};
const step=dt=>{if(M.go&&M.w<1)M.w=Math.min(1,M.w+dt/3.5);const fl=!calm&&(M.nu||M.go&&M.w<1);if(fl)M.t+=dt;
 const k=[M.p,M.c,M.w,M.go,M.nu,M.t.toFixed(3),M.t%1===0].join();if(k===M.key)return;M.key=k;const di=M.p==='di';
 let o=card()+plant(di,M.w);
 // 養分：葉でできて、師管を通って茎や根へ
 if(M.nu){const LV=di?[[260,1,1],[240,-1,1],[180,1,.95],[160,-1,.95],[105,1,.75]]:[[270,1,1],[225,-1,1],[180,1,.95],[135,-1,.9],[95,1,.75]];
  for(let i=0;i<15;i++){const q=(M.t*.16+i/15)%1,[y0,s,z]=LV[i%5];let x,y;
   if(q<.3){const u=1-q/.3,v=1-u,r=u*96;x=di?r*.927+3:3*u*v*v*34+3*u*u*v*80+u**3*106;y=di?-r*.375:4*v**3-3*u*v*v*48-3*u*u*v*60-u**3*19;x=X+s*(x*z+(1-u)*9);y=y0+y*z}else{x=X+s*9;y=y0+(q-.3)/.7*(410-y0)}
   o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="5.5" fill="${PH}" stroke="#fff" stroke-width="1.5"/>`}}
 const cy={leaf:di?150:140,stem:300,root:392}[M.c];
 o+=`<circle cx="${M.c==='leaf'?X+66:X}" cy="${cy}" r="24" fill="none" stroke="${INK}" stroke-width="3.5"/>`+ln(M.c==='leaf'?X+90:X+24,cy,M.c==='leaf'?296:324,CY,INK,2.5,'stroke-dasharray="6 6"')+zoom(di);
 o+=`<g transform="translate(330 408)"><circle cx="8" cy="0" r="7" fill="${mix(XN,XY,dye())}" stroke="${INK}" stroke-width="1.6"/>${tx(22,6,'道管（水・無機養分）',INK,14,'start')}<circle cx="184" cy="0" r="7" fill="${M.nu?PH:'#f3d694'}" stroke="#b98a1c" stroke-width="1.6"/>${tx(198,6,'師管（養分）',INK,14,'start')}</g>`;
 $('bdv1').innerHTML=o;sp();scu();press($('bdvnu'),M.nu);$('bdvgo').textContent=M.w>=1?'吸わせる前にもどす':'赤い水を吸わせる';$('bdvgo').disabled=M.go&&M.w<1;
 const red=dye()>.9;
 put('bdvsay',M.c==='stem'?`${red?'赤く染まったのは<b>道管</b>で、茎の<b>内側</b>寄りにあります。':'道管と師管の集まりが<b>維管束</b>です。'}師管は外側寄りです。${di?'双子葉類では、維管束が<b>輪のように</b>並びます。':'単子葉類では、維管束が<b>全体に散らばって</b>います。'}`:
  M.c==='leaf'?`${red?'赤く染まったのは<b>道管</b>で、葉の<b>表側</b>にあります。':'葉脈にも、道管と師管が通っています。'}師管は裏側です。水は最後に<b>気孔</b>から水蒸気になって出ていきます（<b>蒸散</b>）。`:
  `根の先の細い毛のような部分が<b>根毛</b>です。土とふれる面積が広くなり、水と、水にとけた<b>無機養分</b>を効率よく吸収します。${di?'双子葉類は<b>主根と側根</b>、':'単子葉類は<b>ひげ根</b>、'}をもちます。`.replace('、をもち','をもち'))};
animate($('bdv1'),step);
parts.vessels={get:()=>({p:M.p,k:M.c}),start:d=>{if(d){M.p=d.p;M.c=d.k}M.w=0;M.go=false;M.nu=false;M.t=0;M.key='';step(0)}};
}

// 折れ線の上の、割合 q（0〜1）の位置
const along=(P,q)=>{const L=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),T=L.reduce((a,b)=>a+b,0);let d=clamp(q,0,1)*T;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const u=L[i]?Math.min(1,d/L[i]):0;return[P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u]}d-=L[i]}};
const plen=P=>P.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0),pth=P=>'M'+P.map(p=>p.map(f1).join(' ')).join('L');
const dot=(x,y,r,c,s='#fff',w=1.5)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const ART='#d8283c',VEN='#6a4a9c',O2C=BL,CO2C=OR;   // 動脈血・静脈血・酸素・二酸化炭素の色

/* ---- 細胞のつくり ---- */
{
const P={nuc:['核',1,1,'ふつう1つの細胞に<b>1つ</b>あります。<b>染色液</b>（酢酸オルセイン液・酢酸カーミン液など）でよく染まります。'],mem:['細胞膜',1,1,'細胞質のいちばん外側にある、<b>うすい膜</b>です。植物の細胞では、細胞壁のすぐ内側にあります。'],
 cyt:['細胞質',1,1,'核のまわりの部分です。核以外の部分（細胞壁はのぞく）を、まとめて<b>細胞質</b>といいます。葉緑体や液胞、細胞膜もふくみます。'],
 wall:['細胞壁',1,0,'細胞膜の外側にある<b>じょうぶなつくり</b>です。体を支え、細胞の形を保ちます。'],chl:['葉緑体',1,0,'緑色の粒で、<b>光合成</b>をする所です。葉など、緑色の部分の細胞にあります。'],vac:['液胞',1,0,'<b>細胞の活動でできた物質や水</b>が入った袋です。成長した植物の細胞で大きくなります。']};
const M={p:'',d:0,go:false,key:''},sb=btns('bdep',Object.entries(P).map(([k,v])=>[k,v[0]]),()=>M.p,k=>{M.p=M.p===k?'':k});
$('bdego').onclick=()=>{if(M.go){M.go=false;M.d=0}else{M.go=true;if(calm)M.d=1}};
$('bde1').onclick=e=>{const b=e.target.closest('[data-p]');M.p=b?b.dataset.p:''};
const step=dt=>{if(M.go&&M.d<1)M.d=Math.min(1,M.d+dt/1.8);const k=[M.p,M.d,M.go].join();if(k===M.key)return;M.key=k;
 const on=(...n)=>!M.p||n.includes(M.p)?1:.22,hi=(n,c,w)=>M.p===n?`stroke="${RC}" stroke-width="${w+3}"`:`stroke="${c}" stroke-width="${w}"`,nc=mix('#d9c9a8','#c2185b',clamp((M.d-.4)/.6,0,1)),cy=M.p==='cyt'?'#ffe58a':null;
 let o=card()+tx(155,40,'植物の細胞',GR,20)+tx(465,40,'動物の細胞',OR,20);
 // 植物の細胞（外から 細胞壁・細胞膜・細胞質）
 o+=`<g><rect data-p="wall" x="42" y="62" width="226" height="306" rx="18" fill="#a9cf7f" ${hi('wall','#5b8f3a',3)} opacity="${on('wall')}"/><rect data-p="mem" x="56" y="76" width="198" height="278" rx="12" fill="${cy||'#eef7d8'}" ${hi('mem','#c98a2b',4)}/><rect data-p="cyt" x="61" y="81" width="188" height="268" rx="9" fill="${cy||'#eef7d8'}"/>`;
 o+=`<path data-p="vac" d="M96 190C90 150 130 146 168 158C214 160 224 196 218 246C216 300 190 322 150 318C104 318 92 286 96 190Z" fill="#cfe9f7" ${hi('vac','#6ba7c9',3)} opacity="${M.p==='cyt'?1:on('vac')}"/>`;
 for(const[x,y,a]of[[80,122,70],[76,176,95],[80,234,85],[78,292,80],[104,334,10],[160,338,-5],[214,328,-25],[236,276,85],[238,216,95],[234,160,80],[206,134,20]])o+=`<g data-p="chl" transform="translate(${x} ${y}) rotate(${a})" opacity="${M.p==='cyt'?1:on('chl')}"><ellipse rx="16" ry="9" fill="#4fa83d" ${hi('chl','#2f7a28',2)}/></g>`;
 const nu=(x,y)=>`<circle data-p="nuc" cx="${x}" cy="${y}" r="25" fill="${nc}" ${hi('nuc','#8a6a3a',3)} opacity="${on('nuc')}"/>`;
 o+=nu(140,118)+'</g>';
 // 動物の細胞
 o+=`<path data-p="mem" d="M372 150C392 78 520 66 560 140C592 210 574 320 496 348C420 368 352 320 356 240C356 200 364 176 372 150Z" fill="${cy||'#fdeadb'}" ${hi('mem','#c98a2b',4)}/><path data-p="cyt" d="M380 152C400 90 514 78 552 144C582 210 564 312 494 340C424 358 362 314 364 240Z" fill="${cy||'#fdeadb'}"/>`+nu(462,214);
 // 名前（選んだ部分だけ、または全部）
 const lab=(n,x,y,x2,y2,a='middle')=>!M.p||M.p===n?ln(x,y,x2,y2,INK,2)+tx(x,y+(y>300?18:5),P[n][0],INK,15,a):'';
 o+=lab('nuc',310,118,166,118).replace('x="310.0"','x="310.0"')+(!M.p||M.p==='nuc'?ln(330,122,440,204,INK,2):'');
 o+=lab('wall',70,392,60,366)+lab('mem',150,392,136,354)+lab('vac',310,232,214,232)+lab('chl',310,284,246,280)+lab('mem',420,392,430,340)+lab('cyt',520,392,512,306);
 if(!M.p||M.p==='cyt')o+=ln(230,392,226,340,INK,2)+tx(230,410,'細胞質',INK,15);
 if(M.go&&M.d<.4){const y=-10+M.d/.4*110;for(const x of[140,462])o+=`<path d="M${x} ${f1(y-14)}c9 14 11 20 0 24c-11 -4 -9 -10 0 -24Z" fill="#c2185b"/>`}
 $('bde1').innerHTML=o;sb();$('bdego').textContent=M.go?'染色液をもどす':'染色液をたらす';
 const q=P[M.p];cellsV('bdecell',q?[['植物の細胞',q[1]?'ある':'ない'],['動物の細胞',q[2]?'ある':'ない']]:[['共通','核・細胞膜・細胞質'],['植物だけ','細胞壁・葉緑体・液胞']]);
 put('bdesay',q?`<b>${q[0]}</b>：${q[3]}${q[2]?'':' <b>植物の細胞だけ</b>の特徴です。'}`:(M.d>=1?'染色液で、どちらの細胞も<b>核</b>が赤く染まりました。核の位置がわかりやすくなります。':'部分を選ぶと、そこだけがはっきり見えます。<br>同じはたらきの細胞が集まって<b>組織</b>、組織が集まって<b>器官</b>、器官が集まって<b>個体</b>（1つの生物の体）になります。'))};
animate($('bde1'),step);
parts.cell={get:()=>({p:M.p}),start:d=>{if(d)M.p=d.p;M.go=false;M.d=0;M.key='';step(0)}};
}

/* 人の体の中（消化と排出で使う）。on に入れた器官だけ色をつける */
const ORG={mouth:'#f08a8a',eso:'#f0a59a',sto:'#f2a07f',liv:'#a85a45',gal:'#6fae4a',pan:'#f0c24b',sin:'#f3a9a0',lin:'#d9907c',kid:'#b5505a',ure:'#e8c35a',bla:'#f0d27a'};
const bodyFig=(on,list)=>{const c=k=>on.includes(k)?ORG[k]:'#dfe6ea',s=k=>on.includes(k)?`stroke="${INK}" stroke-width="3"`:`stroke="#9fb0ba" stroke-width="2"`,has=k=>list.includes(k);
 let o=`<path d="M150 14c34 0 44 28 40 54c-3 18 -12 26 -18 32c0 10 4 14 22 18c40 8 60 22 60 60V436H46V178c0 -38 20 -52 60 -60c18 -4 22 -8 22 -18c-6 -6 -15 -14 -18 -32c-4 -26 6 -54 40 -54Z" fill="#fff" stroke="#b9cbd5" stroke-width="3"/>`;
 if(has('lin'))o+=`<path d="M100 384V304Q100 292 112 292H190Q204 292 204 304V376Q204 396 186 396H154V424" fill="none" stroke="${on.includes('lin')?INK:'#9fb0ba'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 384V304Q100 292 112 292H190Q204 292 204 304V376Q204 396 186 396H154V424" fill="none" stroke="${c('lin')}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(has('sin')){const d='M132 262C104 262 104 286 128 294C190 300 190 314 152 314C108 314 108 330 152 330C192 330 192 346 152 346C114 346 114 362 152 364C186 366 180 378 150 378';o+=`<path d="${d}" fill="none" stroke="${on.includes('sin')?INK:'#9fb0ba'}" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c('sin')}" stroke-width="11" stroke-linecap="round"/>`}
 if(has('eso'))o+=`<path d="M150 84V200" stroke="${on.includes('eso')?INK:'#9fb0ba'}" stroke-width="15" stroke-linecap="round"/><path d="M150 84V200" stroke="${c('eso')}" stroke-width="10" stroke-linecap="round"/>`;
 if(has('mouth'))o+=`<ellipse cx="150" cy="76" rx="20" ry="9" fill="${c('mouth')}" ${s('mouth')}/>`;
 if(has('sto'))o+=`<path d="M146 192C154 196 158 204 164 200C186 184 218 196 214 226C210 256 172 272 134 268C126 264 130 256 140 254C152 250 148 218 143 198Z" fill="${c('sto')}" ${s('sto')}/>`;
 if(has('pan'))o+=`<path d="M136 276C150 268 186 270 206 262C212 268 206 280 190 282C168 286 146 288 136 284Z" fill="${c('pan')}" ${s('pan')}/>`;
 if(has('gal'))o+=`<ellipse cx="112" cy="250" rx="9" ry="13" fill="${c('gal')}" ${s('gal')}/>`;
 if(has('liv'))o+=`<path d="M78 198C96 180 140 186 162 200C150 214 132 218 122 234C108 246 84 246 78 230Z" fill="${c('liv')}" ${s('liv')}/>`;
 if(has('ure'))o+=`<path d="M112 302C116 340 132 360 140 384M188 302C184 340 168 360 160 384" fill="none" stroke="${on.includes('ure')?ORG.ure:'#9fb0ba'}" stroke-width="6"/>`;
 if(has('kid'))for(const[x,q]of[[104,1],[196,-1]])o+=`<path transform="translate(${x} 288) scale(${q} 1)" d="M-4 -30C-26 -30 -28 28 -4 30C12 30 12 14 6 6C2 0 12 -10 10 -20C8 -28 2 -30 -4 -30Z" fill="${c('kid')}" ${s('kid')}/>`;
 if(has('bla'))o+=`<path d="M126 388C130 378 170 378 174 388C182 412 168 426 150 426C132 426 118 412 126 388Z" fill="${c('bla')}" ${s('bla')}/>`;
 return o};

/* ---- 消化の道すじ ---- */
{
const ST=['食べる前','口','胃','小腸のはじめ（十二指腸）','小腸の壁'],ONN=[[],['mouth'],['sto'],['liv','gal','pan'],['sin']],PT=[[262,60],[150,76],[180,232],[116,278],[150,340]],WAY=[[262,60],[196,70],[150,76],[150,196],[180,232],[146,260],[116,278],[150,297],[150,340]],WQ=[0,2,4,6,8];
const NU={st:['デンプン','#4a90d9',[[12],[4,2,4,2],[4,2,4,2],[2,2,2,2,2,2],Array(12).fill(1)],['','だ液（アミラーゼ）','','すい液（アミラーゼ）','小腸の壁の消化酵素'],'ブドウ糖'],
 pr:['タンパク質','#e0782a',[[12],[12],[4,4,4],[2,2,2,2,2,2],Array(12).fill(1)],['','','胃液（ペプシン）','すい液（トリプシン）','小腸の壁の消化酵素'],'アミノ酸'],
 fa:['脂肪','#d9a51c',null,['','','','胆汁 と すい液（リパーゼ）',''],'脂肪酸とモノグリセリド']};
const SAY={st:['デンプンは、ブドウ糖がたくさんつながった大きな物質です。このままでは大きすぎて、<b>吸収できません</b>。','<b>だ液</b>にふくまれる消化酵素<b>アミラーゼ</b>が、デンプンを<b>麦芽糖</b>などに分解します。','胃液は、デンプンにははたらきません。','<b>すい液</b>のアミラーゼが、残りのデンプンも分解します。','<b>小腸の壁の消化酵素</b>が、最後に<b>ブドウ糖</b>まで分解します。これで吸収できます。'],
 pr:['タンパク質は、アミノ酸がたくさんつながった大きな物質です。このままでは大きすぎて、<b>吸収できません</b>。','だ液は、タンパク質にははたらきません。','<b>胃液</b>にふくまれる消化酵素<b>ペプシン</b>が、タンパク質を分解します。','<b>すい液</b>の<b>トリプシン</b>が、さらに小さく分解します。','<b>小腸の壁の消化酵素</b>が、最後に<b>アミノ酸</b>まで分解します。これで吸収できます。'],
 fa:['脂肪は、このままでは<b>吸収できません</b>。','だ液は、脂肪にははたらきません。','胃液のペプシンは、脂肪にははたらきません。','<b>胆汁</b>が脂肪を小さな粒にして、消化を助けます。胆汁は<b>肝臓</b>でつくられ、<b>消化酵素はふくみません</b>。<b>すい液</b>の<b>リパーゼ</b>が、<b>脂肪酸</b>と<b>モノグリセリド</b>に分解します。','もう<b>脂肪酸</b>と<b>モノグリセリド</b>になっているので、小腸で吸収できます。']};
const M={n:'st',s:0,S:0,U:null,q:0,run:false,w:0,key:''},sb=btns('bddn',Object.entries(NU).map(([k,v])=>[k,v[0]]),()=>M.n,k=>{M.n=k;M.U=null});
inp('bddp',v=>{M.s=v},v=>{M.L=v;if(v!=null)M.run=false});
$('bddgo').onclick=()=>{if(M.run)M.run=false;else{if(M.s>=4){M.s=0;M.S=0;M.U=null}M.run=true;M.w=.5}M.key=''};
const tgt=G=>{const T=[];let x=322,y=158,g=0;const W=G.length>1?20:0;for(const n of G){if(x+n*22>604){x=322;y+=56}for(let i=0;i<n;i++)T.push([x+11+i*22,y,g]);x+=n*22+W;g++}return T};
// 自動で進めるときは、1か所ごとに少し止まる
const step=dt=>{if(M.run){M.w-=dt;if(M.w<=0){if(M.s<4){M.s++;M.w=M.s<4?3:2}else{M.run=false;M.key=''}setv('bddp',M.s,1)}}
 M.S=M.run&&!calm?Math.min(M.s,M.S+dt*.9):ease(M.S,M.L??M.s,dt,M.L!=null?20:7);const s=M.s,N=NU[M.n];let mv='';{const t=M.run?'止める':M.s>=4?'もう一度、はじめから進める':'食べ物を進める';if($('bddgo').textContent!==t)$('bddgo').textContent=t}
 if(N[2]){const T=tgt(N[2][s]);if(!M.U)M.U=T.map(t=>[t[0],t[1]]);M.U.forEach((u,i)=>{u[0]=ease(u[0],T[i][0],dt,6);u[1]=ease(u[1],T[i][1],dt,6)});mv=M.U.map(u=>u.map(f1)).join()}
 M.q=ease(M.q,M.n==='fa'&&s>=3?1:0,dt,5);
 const k=[M.n,s,M.S.toFixed(3),M.S%1===0,mv,M.q.toFixed(3),M.q%1===0].join();if(k===M.key)return;M.key=k;
 const on=[...ONN[s]];if(s===3){if(M.n!=='fa')on.splice(0,2);on.push('pan')}if(s===4)on.push('sin');
 let o=card()+bodyFig(on,['mouth','eso','sto','liv','gal','pan','sin','lin']);
 const lb=(x,y,t,a,x2,y2,k)=>ln(x+(a==='end'?3:-3),y-5,x2,y2,on.includes(k)?INK:'#9fb0ba',1.6)+tx(x,y,t,on.includes(k)?INK:GY,14,a);
 o+=lb(44,150,'食道','end',145,150,'eso')+lb(44,214,'肝臓','end',80,214,'liv')+lb(44,254,'胆のう','end',104,252,'gal').replace(/x="44\.0" y="254\.0"/,'x="50.0" y="254.0"')+lb(44,344,'大腸','end',92,344,'lin')+lb(262,222,'胃','start',214,222,'sto')+lb(262,268,'すい臓','start',206,268,'pan')+lb(262,330,'小腸','start',184,330,'sin')+lb(262,104,'口','start',172,80,'mouth');
 // 食べ物の位置
 const a=Math.min(3,Math.floor(M.S)),fr=M.S-a,i0=a*2,sg=[WAY[i0],WAY[i0+1],WAY[i0+2]],[x,y]=along(sg,fr);
 o+=dot(x,y,11,N[1],INK,3);
 o+=`<rect x="312" y="14" width="296" height="422" rx="16" fill="#fff"/>`+tx(460,44,ST[s],INK,19);
 const jc=N[3][s];o+=jc?`<rect x="326" y="60" width="268" height="44" rx="12" fill="#dff0b4"/>`+tx(460,88,jc,INK,16):tx(460,88,s===0?'':s===4?'吸収される':'はたらく消化液はない',GY,16);
 if(N[2]){const T=tgt(N[2][s]);for(let i=1;i<12;i++)if(T[i][2]===T[i-1][2])o+=ln(...M.U[i-1],...M.U[i],INK,4);M.U.forEach((u,i)=>{o+=M.n==='st'?`<path d="M${f1(u[0]-9)} ${f1(u[1])}l4.5 -8h9l4.5 8l-4.5 8h-9Z" fill="${N[1]}" stroke="${INK}" stroke-width="2"/>`:`<rect x="${f1(u[0]-8)}" y="${f1(u[1]-8)}" width="16" height="16" rx="4" fill="${[N[1],'#f0b04a','#c95a8a'][i*7%3]}" stroke="${INK}" stroke-width="2"/>`})}
 else for(let j=0;j<4;j++){const X=352+(j%2)*140,Y=166+Math.floor(j/2)*112,q=M.q,tail=(y,dx,dy)=>`<path d="M${f1(X+dx)} ${f1(Y+y+dy)}q8 -7 16 0t16 0t16 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${f1(X+dx)} ${f1(Y+y+dy)}q8 -7 16 0t16 0t16 0" fill="none" stroke="${N[1]}" stroke-width="4" stroke-linecap="round"/>`;
  o+=tail(-20,12+q*20,-q*8)+tail(0,12,0)+tail(20,12+q*20,q*8)+`<rect x="${X-8}" y="${Y-28}" width="18" height="56" rx="6" fill="#b9793a" stroke="${INK}" stroke-width="2"/>`}
 const big=M.n==='fa'?s<3:s<4;o+=tx(460,376,big?(s===0||M.n==='pr'&&s<2||M.n==='fa'?N[0]:M.n==='st'?'麦芽糖など':'小さくなったタンパク質'):N[4],big?INK:GR,19)+tx(460,406,big?'まだ吸収できない':'吸収できる大きさ',big?RC:GR,16);
 $('bdd1').innerHTML=o;sb();$('bddpo').textContent=ST[s];
 cellsV('bddcell',[['はたらく消化液',jc?jc.replace(/（.*/,''):'なし'],['最後にできる物質',M.n==='fa'?'脂肪酸・モノグリセリド':N[4]]]);put('bddsay',SAY[M.n][s])};
animate($('bdd1'),step);
parts.digest={get:()=>({n:M.n,s:M.s}),start:d=>{if(d){M.n=d.n;M.s=d.s}M.S=M.s;M.L=null;M.run=false;M.U=null;M.q=M.n==='fa'&&M.s>=3?1:0;M.key='';setv('bddp',M.s,1);step(0)}};
}

/* ---- だ液のはたらき ---- */
{
// 4本とも同じ量のデンプンのり。A・B＝だ液、C・D＝水。A・C にヨウ素液、B・D にベネジクト液
const M={t:'40',s:0,p:1,cmp:'',key:''},again=()=>{M.s=0;M.p=1;M.cmp='';M.key=''},TN={5:'5℃（氷水）',40:'40℃（湯）',80:'80℃（熱い湯）'};
const NEXT=['10分間おく','薬品を入れる','ベネジクト液を加熱する','実験おわり'];
$('bdsgo').onclick=()=>{if(M.p>=1&&M.s<3){M.s++;M.p=calm?1:0}};$('bdsre').onclick=again;
const st=btns('bdst',[['5','5℃'],['40','40℃'],['80','80℃']],()=>M.t,k=>{M.t=k}),sc=btns('bdsc',[['AC','デンプンは残った？'],['BD','糖はできた？']],()=>M.cmp,k=>{M.cmp=k});
const step=dt=>{if(M.p<1)M.p=Math.min(1,M.p+dt/2.2);const k=[M.t,M.s,M.p,M.cmp].join();if(k===M.key)return;M.key=k;
 const{s,p}=M,works=M.t==='40',done=s===3&&p>=1,X=[92,212,392,512],N='ABCD',bc={5:'#cfe8f7',40:'#d8eefa',80:'#fbe0cf'}[M.t],r2=s>2?1:s===2?p:0,r3=s===3?p:0;
 let o=card();
 o+=`<rect x="30" y="46" width="244" height="30" rx="10" fill="#fbd9dd"/>${tx(152,67,'デンプン ＋ だ液',RC,17)}<rect x="330" y="46" width="244" height="30" rx="10" fill="#d6e6fa"/>${tx(452,67,'デンプン ＋ 水',BL,17)}`;
 for(const x of[26,326])o+=`<path d="M${x} 176V340Q${x} 352 ${x+12} 352H${x+240}Q${x+252} 352 ${x+252} 340V176" fill="${bc}" stroke="#7d93a0" stroke-width="4"/>`;
 o+=tx(302,30,TN[M.t]+(s===1&&p<1?`　${Math.floor(p*10)}分`:s>0?'　10分後':''),INK,16);
 for(let i=0;i<4;i++){const x=X[i],io=i%2===0,sal=i<2,dig=sal&&works,b='#f4f4ec',c=io?mix(b,dig?'#d9a45c':'#3d2c80',dig?r2*.75:r2):mix(b,'#7fb6ea',r2*.85),ppt=!io&&dig?r3:0;
  if(done&&M.cmp.includes(N[i]))o+=`<rect x="${x-54}" y="84" width="108" height="358" rx="14" fill="#ffe98a" opacity=".55"/>`;
  o+=`<path d="M${x-20} 176V306a20 20 0 0 0 40 0V176Z" fill="${mix(c,'#c4502c',ppt*.92)}"/><path d="M${x-20} 112V306a20 20 0 0 0 40 0V112" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M${x-26} 112H${x+26}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  if(ppt>0)for(let j=0;j<14;j++)o+=`<circle cx="${f1(x-14+(j*37%29))}" cy="${f1(318-(j*13%26)*ppt)}" r="2.6" fill="#8f2f16" opacity="${f2(ppt)}"/>`;
  if(s===3&&!io&&p<1)for(let j=0;j<4;j++){const q=(p*5+j*.27)%1;o+=`<circle cx="${x-9+j*6}" cy="${f1(308-q*120)}" r="3.5" fill="#fff" opacity=".9"/>`}
  if(s===2&&p<.5)o+=`<path d="M${x} ${f1(84+p*150)}c6 10 8 15 0 18c-8 -3 -6 -8 0 -18Z" fill="${io?'#a9651c':'#3a86d6'}"/>`;
  o+=mark(x,98,N[i],'#fff',13)+(s>=2?tx(x,374,io?'ヨウ素液':'ベネジクト液',INK,14):'');
  if(done||s>=2&&io&&p>=1)o+=tx(x,402,io?(dig?'変化なし':'青紫色'):dig?'赤かっ色':'変化なし',io?(dig?GY:'#3d2c80'):dig?'#b23c1a':GY,17)+tx(x,424,io?(dig?'デンプンなし':'デンプンあり'):dig?'糖ができた':'糖はない',INK,13)}
 $('bds1').innerHTML=o;st();sc();$('bdsgo').textContent=NEXT[s];$('bdsgo').disabled=p<1||s===3;$('bdsc').querySelectorAll('button').forEach(b=>b.disabled=!done);
 put('bdssay',s===0?'AとBには<b>だ液</b>、CとDには同じ量の<b>水</b>を入れました。それ以外の条件は同じです。このような実験を<b>対照実験</b>といいます。':
  s===1?`${TN[M.t]}に10分間つけておきます。見た目では、まだちがいがわかりません。`:
  s===2?'<b>ヨウ素液</b>は、デンプンがあると<b>青紫色</b>になります。<b>ベネジクト液</b>は、麦芽糖などがあると、加熱したとき<b>赤かっ色の沈殿</b>ができます。':
  !done?'ベネジクト液は、入れただけでは変化しません。<b>加熱が必要</b>です（沸とう石を入れて、軽くふりながら加熱します）。':
  M.cmp==='AC'?(works?'<b>AとC</b>：水のCはデンプンが残り、だ液のAは残っていません。だ液のはたらきで、<b>デンプンがなくなった</b>とわかります。':'<b>AとC</b>：どちらも青紫色です。だ液を入れたAにも、<b>デンプンが残っています</b>。'):
  M.cmp==='BD'?(works?'<b>BとD</b>：赤かっ色の沈殿ができたのは、だ液のBだけです。だ液のはたらきで、<b>麦芽糖などの糖ができた</b>とわかります。':'<b>BとD</b>：どちらも変化しません。だ液を入れたBにも、<b>糖はほとんどできていません</b>。'):
  works?'③のボタンで、だ液と水だけがちがう2本を比べよう。':`${M.t}℃では、だ液を入れても変化が見られません。だ液の消化酵素は、<b>体温に近い温度</b>でよくはたらきます。40℃とも比べよう。`)};
animate($('bds1'),step);
parts.saliva={get:()=>({t:M.t}),start:d=>{if(d)M.t=d.t;again();step(0)}};
}

/* ---- 柔毛と吸収（平らな壁と、同じ数の養分を流してくらべる） ---- */
{
const NP=40,H=80,X0=16,W0=276,BA=[196,392],M={n:5,V:5,go:false,t:0,r:0,k:0,A:[[],[]],c:[0,0],out:[0,0],key:''};
const clr=()=>{M.go=false;M.t=0;M.r=0;M.k=0;M.A=[[],[]];M.c=[0,0];M.out=[0,0];M.key=''};
inp('bdjn',v=>{if(v!==M.n)clr();M.n=v});$('bdjgo').onclick=()=>{if(M.go){M.go=false;M.key='';return}if(M.k>=NP&&!M.A[0].length&&!M.A[1].length)clr();M.go=true;M.key=''};
const ratio=n=>(W0+2*H*n)/W0;
const vil=(n,V)=>{const w=W0/Math.max(1,n),bw=w*.56;return Array.from({length:n},(_,i)=>[X0+w*i+(w-bw)/2,bw])};
const adv=(p,q,dt)=>{const base=BA[q],n=q?M.n:0,h=base-p.y,deep=n&&h<H;
 if(p.in!=null){p.in+=dt;p.y+=p.iy*dt;p.x+=p.ix*dt;return p.in<.9}
 // 位置を直接ゆらすとブルブルふるえるので、速さのほうを少しずつ変える（1.2秒くらいかけて向きが変わる）。柔毛の間では流れがおそい
 const sp=deep?7:60,g=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;p.vx??=sp;p.vy??=11+9*g();p.vx+=(sp-p.vx)*Math.min(1,dt*4);p.vy+=(11-p.vy)*dt/1.2+9*Math.sqrt(dt/.6)*g();p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y<base-H-26){p.y=base-H-26;p.vy=Math.abs(p.vy)}
 const eat=(ix,iy)=>{p.in=0;p.ix=ix;p.iy=iy;M.c[q]++};
 if(p.y>=base-5){p.y=base-5;eat(0,20)}else if(n)for(const[x,bw]of vil(n)){if(p.y>base-H-4&&p.x>x-4&&p.x<x+bw+4){const top=p.y<base-H+5;eat(top?0:p.x<x+bw/2?bw*.5:-bw*.5,top?20:12);break}}
 if(p.x>X0+W0){M.out[q]++;return false}return true};
const step=dt=>{M.V=ease(M.V,M.n,dt,9);if(M.go){M.t+=dt;const d=Math.min(dt,.04);while(M.k<NP&&M.t>M.k*.2){const y=Math.random()*94,x=X0+6+Math.random()*30,c=M.k%3;for(const q of[0,1])M.A[q].push({x,y:BA[q]-8-y*.98,c});M.k++}
  for(const q of[0,1])M.A[q]=M.A[q].filter(p=>adv(p,q,d));if(M.k>=NP&&!M.A[0].length&&!M.A[1].length){M.go=false;M.key=''}}
 if(M.go||M.k>=NP&&!M.A[0].length&&!M.A[1].length)M.r+=dt;const k=[M.V.toFixed(3),M.V%1===0,M.n,M.go,M.t,M.r].join();if(k===M.key)return;M.key=k;const n=M.n,end=M.k>=NP&&!M.go&&!M.A[0].length&&!M.A[1].length,CL=[BL,OR,'#d9a51c'];
 let o=card();
 [0,1].forEach(q=>{const b=BA[q],hh=H*clamp(M.V/Math.max(.001,n),0,1);let d=`M${X0} ${b}`;if(q)for(const[x,bw]of vil(n)){const r=Math.min(bw/2,12);d+=`H${f1(x)}V${f1(b-H+r)}Q${f1(x)} ${b-H} ${f1(x+r)} ${b-H}H${f1(x+bw-r)}Q${f1(x+bw)} ${b-H} ${f1(x+bw)} ${f1(b-H+r)}V${b}`}d+=`H${X0+W0}`;
  o+=`<rect x="${X0}" y="${b-H-34}" width="${W0}" height="${H+34}" fill="#fff" opacity=".8"/><path d="${d}V${b+22}H${X0}Z" fill="#f7b9ae"/><path d="${d}" fill="none" stroke="${RC}" stroke-width="4" stroke-linejoin="round"/>`+tx(X0+4,b-H-42,q?'柔毛のある壁':'平らな壁',INK,16,'start');
  for(const p of M.A[q])o+=`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="5" fill="${CL[p.c]}" stroke="#fff" stroke-width="1.2" opacity="${p.in!=null?f1(1-p.in/.9):1}"/>`;
  // 吸収した割合の棒
  const c=M.c[q],w=112,bx=X0+W0-w-46;o+=`<rect x="${bx}" y="${b-H-56}" width="${w}" height="16" rx="8" fill="#dfe7eb"/><rect x="${bx}" y="${b-H-56}" width="${f1(c/NP*w)}" height="16" rx="8" fill="${GR}"/>`+tx(X0+W0,b-H-42,c+'個','#1f6b3c',16,'end')});
 // 右：柔毛の拡大
 const vx=462;o+=tx(vx,40,'1本の柔毛を拡大',INK,17)+`<path d="M330 400H396V150C396 72 528 72 528 150V400H594V436H330Z" fill="#f7b9ae" stroke="${RC}" stroke-width="4" stroke-linejoin="round"/>`;
 o+=`<path d="M446 420V176Q446 156 462 156Q478 156 478 176V420" fill="#fdf0b8" stroke="#c9a227" stroke-width="3"/>`;
 o+=`<path d="M424 424V170Q424 122 462 122Q500 122 500 170V424" fill="none" stroke="${ART}" stroke-width="7"/><path d="M424 190H446M424 240H446M424 290H446M424 340H446M478 190H500M478 240H500M478 290H500M478 340H500" stroke="${ART}" stroke-width="4"/>`;
 o+=ln(560,210,504,226,INK,2)+tx(604,204,'毛細血管',ART,15,'end')+ln(560,300,474,300,INK,2)+tx(604,290,'リンパ管','#9a7a10',15,'end');
 // 養分の道すじ：左はブドウ糖とアミノ酸（毛細血管へ）、右は脂肪酸とモノグリセリド（1つの脂肪になってリンパ管へ）。1つずつ順番に入る
 // 拡大図の時計 M.r は、左の流れが終わったあとも進める（ずっと見くらべられるように）。動きが説明そのものなので calm でも動かす
 // [y,種類,出発の時こく]　TC：1周の時間　VS：管の中を流れる速さ
 const TC=5.4,VS=85,seg=(P,t)=>{for(let i=1;i<P.length;i++)if(t<=P[i][0]){const u=(t-P[i-1][0])/(P[i][0]-P[i-1][0]);return[P[i-1][1]+(P[i][1]-P[i-1][1])*u,P[i-1][2]+(P[i][2]-P[i-1][2])*u]}return P[P.length-1].slice(1)};
 const run=(P,p,draw,cl,w)=>{const end=P[P.length-1][0];let t=M.r-p,o1=1;if(t>0){t%=TC;if(t>end){o1=clamp((t-end)/.3,0,1);t=0}}else t=0;const[x,y]=seg(P,t),q=t>0?clamp((end-t)/.35,0,1):o1;
  if(t>.05){const T=[];for(let i=0;i<=6;i++)T.push(seg(P,Math.max(P[0][0],t-i*.09)).map(f1).join(' '));o+=`<path d="M${T.join('L')}" fill="none" stroke="${cl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${(.38*q).toFixed(2)}"/>`}
  o+=`<g opacity="${q.toFixed(2)}">${draw(x,y,t)}</g>`};
 o+=tx(374,430,'肝臓へ',ART,15);
 [[165,'g',0],[225,'a',1.35],[285,'g',2.7],[345,'a',4.05]].forEach(([y,k,p])=>run([[0,350,y],[1.3,424,y],[1.3+(424-y)/VS,424,424]],p,(x,y)=>k==='g'?`<path d="M${f1(x-10)} ${f1(y)}l5 -9h10l5 9l-5 9h-10Z" fill="${BL}" stroke="#fff" stroke-width="2"/>`:`<rect x="${f1(x-9)}" y="${f1(y-9)}" width="18" height="18" rx="4" fill="${OR}" stroke="#fff" stroke-width="2"/>`,k==='g'?BL:OR,9));
 [[150,185,0],[247,247,1.8],[345,345,3.6]].forEach(([y,y2,p])=>{const m=1.2;run([[0,582,y],[m,514,y],[m+.8,462,y2],[m+.8+(424-y2)/VS,462,424]],p,(x,yy,t)=>{const e=clamp((t-.5)/(m-.5),0,1),g=13*(1-e*e*(3-2*e));return g>1?dot(x,yy-g,7,'#d9a51c','#fff',2)+dot(x,yy+g,7,'#d9a51c','#fff',2):dot(x,yy,11,'#d9a51c','#fff',2.5)},'#d9a51c',9)});
 $('bdj1').innerHTML=o;$('bdjno').textContent=n+' 本';$('bdjgo').textContent=M.go?'止める':end?'もう一度流す':M.k?'続ける':`養分を${NP}個ずつ流す`;
 const pc=q=>M.k?`${M.c[q]}個 / ${NP}個`:'？';cellsV('bdjcell',[['平らな壁が吸収',pc(0)],['柔毛の壁が吸収',pc(1)],['表面の長さ（平らな壁の）',`約${ratio(n).toFixed(1)}倍`]]);
 put('bdjsay',(end?`同じ数の養分を流したのに、柔毛のある壁は<b>${M.c[1]}個</b>、平らな壁は<b>${M.c[0]}個</b>を吸収しました。`:'2つの壁に、同じ数の養分を流します。どちらがたくさん吸収できるかな？<br>')+`柔毛があると<b>表面積がとても大きく</b>なり、養分が壁にふれやすいので、効率よく吸収できます。<br><b style="color:${BL}">⬢ ブドウ糖</b>・<b style="color:${OR}">■ アミノ酸</b> → <b>毛細血管</b>へ（肝臓に運ばれる）<br><b style="color:#9a7a10">● 脂肪酸・モノグリセリド</b> → 柔毛の中で再び<b>脂肪</b>になり、<b>リンパ管</b>へ`)};
animate($('bdj1'),step);
parts.villi={get:()=>({n:M.n}),start:d=>{if(d)M.n=d.n;M.V=M.n;clr();setv('bdjn',M.n,1);step(0)}};
}

/* ---- 肺のしくみ ---- */
{
const M={v:0,V:0,go:false,t:0,d:0,key:''};
inp('bdlp',v=>{M.v=v;M.go=false});$('bdlgo').onclick=()=>{M.go=!M.go;M.t=Math.acos(1-2*M.V/100)/1.7};
$('bdl1').innerHTML='<g></g>'+hit('bdlh',38);dragOn('bdl1','bdlh',p=>{M.v=clamp((p.y-352)/60*100,0,100);M.V=M.v;setv('bdlp',M.v,1)},()=>{M.go=false});
const step=dt=>{if(M.go){M.t+=dt;M.v=50-50*Math.cos(M.t*1.7);setv('bdlp',M.v,1)}const b=M.V;M.V=M.go?M.v:ease(M.V,M.v,dt,14);
 const r=dt>0?(M.V-b)/dt:0,d=r>6?1:r<-6?-1:0;if(d)M.h=.25;else M.h=(M.h||0)-dt;if(d)M.d=d;else if(M.h<=0)M.d=0;
 const k=[M.V.toFixed(2),M.V%1===0,M.d,M.go].join();if(k===M.key)return;M.key=k;const q=M.V/100,my=352+q*60;
 let o=card()+tx(20,36,'模型',INK,18,'start')+tx(330,36,'人の体',INK,18,'start');
 const air=(x,y)=>M.d>0?arrow(x,y-26,x,y+18,8,BL)+tx(x+20,y,'吸う',BL,17,'start'):M.d<0?arrow(x,y+18,x,y-26,8,OR)+tx(x+20,y,'はく',OR,17,'start'):'';
 // 模型：ペットボトル、ストロー、風船、ゴム膜
 o+=`<path d="M132 104V122C132 142 52 140 52 180V352H258V180C258 140 178 142 178 122V104" fill="#e6f4fb"/><path d="M132 104V122C132 142 52 140 52 180V352M258 352V180C258 140 178 142 178 122V104" fill="none" stroke="#7d93a0" stroke-width="4"/><path d="M52 352Q155 ${f1(352+q*120)} 258 352" fill="#e6f4fb"/>`;
 const bal=(x,s)=>`<path transform="translate(${x} 214) scale(${f2(s)})" d="M0 0C44 14 42 104 0 108C-42 104 -44 14 0 0Z" fill="#f48a8a" stroke="${RC}" stroke-width="3"/>`,bs=.5+.5*q;
 o+=bal(108,bs)+bal(202,bs)+`<path d="M155 76V166M155 166L108 214M155 166L202 214" fill="none" stroke="#7d93a0" stroke-width="13" stroke-linecap="round"/><path d="M155 76V166M155 166L108 214M155 166L202 214" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="128" y="100" width="54" height="18" rx="5" fill="#c9a06a" stroke="${INK}" stroke-width="2.5"/>`;
 o+=`<path d="M52 352Q155 ${f1(352+q*120)} 258 352" fill="none" stroke="${GR}" stroke-width="7" stroke-linecap="round"/>`+tx(36,432,'ゴム膜',GR,15,'start')+ln(60,416,72,364+q*12,GR,2)+tx(62,206,'風船',RC,15,'start')+air(155,58);
 // 体：ろっ骨・肺・横隔膜
 const w=108+q*16,top=112-q*8;
 o+=`<path d="M${465-w-14} 424V170C${465-w-14} 128 420 120 440 104V72H490V104C510 120 ${465+w+14} 128 ${465+w+14} 170V424" fill="#fff" stroke="#b9cbd5" stroke-width="3"/>`;
 for(let i=0;i<5;i++){const y=top+44+i*42-q*6;o+=`<path d="M465 ${f1(y-18)}Q${f1(465-w*.8)} ${f1(y-26)} ${f1(465-w)} ${f1(y+14)}M465 ${f1(y-18)}Q${f1(465+w*.8)} ${f1(y-26)} ${f1(465+w)} ${f1(y+14)}" fill="none" stroke="#d8cba8" stroke-width="9" stroke-linecap="round"/>`}
 const lu=(s)=>{const a=62+q*22,h=170+q*42;return`<path d="M${465+s*18} 156C${465+s*30} 128 ${f1(465+s*(20+a))} 150 ${f1(465+s*(22+a))} ${f1(156+h*.7)}C${f1(465+s*(22+a))} ${f1(156+h)} ${465+s*40} ${f1(156+h*.86)} ${465+s*18} ${f1(156+h*.8)}Z" fill="#f48a8a" stroke="${RC}" stroke-width="3" opacity=".93"/>`};
 o+=lu(1)+lu(-1)+`<path d="M465 70V160M465 160L436 186M465 160L494 186" fill="none" stroke="#7d93a0" stroke-width="13" stroke-linecap="round"/><path d="M465 70V160M465 160L436 186M465 160L494 186" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
 const dy=300+q*66;o+=`<path d="M${f1(465-w-4)} 384Q465 ${f1(dy-32)} ${f1(465+w+4)} 384" fill="none" stroke="${GR}" stroke-width="8" stroke-linecap="round"/>`+tx(465,418,'横隔膜',GR,16)+tx(516,250,'肺',INK,17)+tx(465,96+26,'','#000',1)+ln(588,130,f1(465+w-6)*1,150,INK,2)+tx(608,124,'ろっ骨',INK,14,'end')+air(465,58);
 $('bdl1').firstChild.innerHTML=o;at('bdlh',155,my);$('bdlpo').textContent=q<.03?'もとの位置':q>.97?'いっぱいまで':'';press($('bdlgo'),M.go);$('bdlgo').textContent=M.go?'止める':'呼吸をくり返す';
 cellsV('bdlcell',[['横隔膜',M.d>0?'下がっている':M.d<0?'上がっている':q>.5?'下がった':'上がった'],['胸の中の空間',M.d>0?'広がっている':M.d<0?'せまくなっている':q>.5?'広い':'せまい']]);
 put('bdlsay',(q>.5&&M.d>=0||M.d>0?'<b>吸うとき</b>：<b>横隔膜が下がり</b>、<b>ろっ骨が上がる</b>と、胸の空間が<b>広がり</b>、肺に空気が入ります。':'<b>はくとき</b>：<b>横隔膜が上がり</b>、<b>ろっ骨が下がる</b>と、胸の空間が<b>せまくなり</b>、肺から空気が出ます。')+'<br>肺には筋肉がないので、自分ではふくらめません。<br>模型では、<b>ゴム膜＝横隔膜</b>、<b>風船＝肺</b>、<b>ストロー＝気管</b>です。')};
animate($('bdl1'),step);
parts.lungs={get:()=>({v:M.v}),start:d=>{if(d)M.v=d.v;M.V=M.v;M.go=false;M.d=0;M.h=0;M.key='';setv('bdlp',M.v,1);step(0)}};
}

/* ---- 肺胞・細胞での気体の交換 ---- */
{
const M={w:'lung',go:false,t:0,key:''},sb=btns('bdow',[['lung','肺（肺胞）'],['cell','全身の細胞']],()=>M.w,k=>{M.w=k;M.t=0});
$('bdogo').onclick=()=>{M.go=!M.go};
const PX=u=>30+u*560,PY=u=>330-Math.sin(u*Math.PI)*-26;
const step=dt=>{if(M.go)M.t+=dt*(calm?.4:1);const k=[M.w,M.go,M.t].join();if(k===M.key)return;M.key=k;const lung=M.w==='lung';
 let o=card();
 if(lung)o+=`<path d="M270 16V70C190 74 150 130 150 190C150 262 220 300 310 300C400 300 470 262 470 190C470 130 430 74 350 70V16Z" fill="#fff" stroke="#e59a90" stroke-width="7"/>`+tx(310,132,'肺胞',INK,22)+tx(310,158,'（中は空気）',GY,15);
 else for(const[x,y]of[[120,170],[310,150],[500,170]])o+=`<rect x="${x-84}" y="${y-88}" width="168" height="${lung?0:196}" rx="40" fill="#fdeadb" stroke="#c98a2b" stroke-width="4"/><circle cx="${x}" cy="${y-22}" r="22" fill="#d9c9a8" stroke="#8a6a3a" stroke-width="3"/>`+(x===310?tx(x,96,'細胞',INK,20):'');
 // 毛細血管（左から右へ、血液の色が変わる）
 const c0=lung?VEN:ART,c1=lung?ART:VEN;
 o+=`<defs><linearGradient id="bdog"><stop offset=".3" stop-color="${mix(c0,'#ffffff',.55)}"/><stop offset=".7" stop-color="${mix(c1,'#ffffff',.55)}"/></linearGradient></defs><path d="M0 340Q310 392 620 340" fill="none" stroke="${mix(c0,'#ffffff',.1)}" stroke-width="74"/><path d="M0 340Q310 392 620 340" fill="none" stroke="url(#bdog)" stroke-width="66"/>`;
 const yb=u=>340+u*(1-u)*104;
 for(let i=0;i<7;i++){const u=(M.t*.09+i/7)%1,x=u*620,c=mix(c0,c1,(u-.3)/.4);o+=`<ellipse cx="${f1(x)}" cy="${f1(yb(u)+(i%2?9:-9))}" rx="21" ry="14" fill="${c}" stroke="#fff" stroke-width="2"/><ellipse cx="${f1(x)}" cy="${f1(yb(u)+(i%2?9:-9))}" rx="9" ry="5" fill="#fff" opacity=".28"/>`}
 // 気体の粒：肺胞では酸素が血液へ、細胞では血液から細胞へ。二酸化炭素は逆
 for(let i=0;i<8;i++){const u=((M.t*.24)+i/8)%1,x=lung?220+i*26:[80,160,270,350,460,540,300,322][i],o2=i%2===0,down=o2===lung,yT=lung?225:(i<6?205:236),yB=yb(x/620)-4,y=down?yT+(yB-yT)*u:yB+(yT-yB)*u,a=Math.min(1,u*6,(1-u)*6);o+=`<g opacity="${f2(M.go||M.t?a:1)}">${dot(x,y,8,o2?O2C:CO2C,'#fff',2)}</g>`}
 o+=lung?arrow(196,214,196,292,9,O2C)+tx(184,206,'酸素',O2C,16)+arrow(424,292,424,214,9,CO2C)+tx(398,206,'二酸化炭素',CO2C,16):arrow(120,304,120,232,9,O2C)+tx(120,222,'酸素',O2C,16)+arrow(500,232,500,304,9,CO2C)+tx(500,222,'二酸化炭素',CO2C,16);
 o+=tx(24,414,lung?'静脈血':'動脈血',c0,18,'start')+tx(596,414,lung?'動脈血':'静脈血',c1,18,'end')+tx(310,424,'毛細血管（血液の流れ →）',INK,16);
 $('bdo1').innerHTML=o;sb();press($('bdogo'),M.go);$('bdogo').textContent=M.go?'止める':'血液を流す';
 cellsV('bdocell',lung?[['吸う息','酸素 約21%<br>二酸化炭素 約0.04%'],['はく息','酸素 約16%<br>二酸化炭素 約4%']]:[['細胞が受けとる','酸素・養分'],['細胞が出す','二酸化炭素など']]);
 put('bdosay',lung?'肺胞のまわりの<b>毛細血管</b>で、<b>酸素が血液に入り</b>、<b>二酸化炭素が出ていきます</b>。酸素を多くふくむ、あざやかな赤色の血液を<b>動脈血</b>といいます。<br>小さな<b>肺胞</b>がたくさんあるので、空気とふれる<b>表面積が大きく</b>、効率よく交換できます。':
  '赤血球の<b>ヘモグロビン</b>は、酸素が多い所で酸素と結びつき、少ない所で酸素をはなします。細胞は酸素を使って<b>養分からエネルギーをとり出し</b>、二酸化炭素と水ができます（<b>細胞の呼吸</b>）。酸素が少なく、暗い赤色の血液を<b>静脈血</b>といいます。<br>図では、見分けやすいように静脈血をむらさき色で表しています。')};
animate($('bdo1'),step);
parts.alveoli={get:()=>({w:M.w}),start:d=>{if(d)M.w=d.w;M.go=false;M.t=0;M.key='';step(0)}};
}

/* ---- 心臓のつくり ---- */
{
// s：1回の拍動（0〜1）。〜0.3 心房が縮む、〜0.7 心室が縮む、〜1 全体がゆるんで血液が入る
const M={s:0,go:false,nm:true,key:''},bump=(s,a,b)=>s<=a||s>=b?0:Math.sin(Math.PI*(s-a)/(b-a));
inp('bdhs',v=>{M.s=v/100*.999;M.go=false});$('bdhgo').onclick=()=>{M.go=!M.go};$('bdhnm').onclick=()=>{M.nm=!M.nm};
const step=dt=>{if(M.go){M.s=(M.s+dt*(calm?.12:.32))%1;setv('bdhs',M.s*100,1)}const k=[M.s,M.go,M.nm].join();if(k===M.key)return;M.key=k;const s=M.s,a=bump(s,0,.3),v=bump(s,.3,.7),vo=s>.3&&s<.7;
 let o=card();const lt=c=>mix(c,'#ffffff',.45);
 // 血管
 const ves=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="40"/><path d="${d}" fill="none" stroke="${lt(c)}" stroke-width="31"/>`;
 o+=`<path d="M176 118C140 190 160 372 310 424C460 372 480 190 444 118C410 90 210 90 176 118Z" fill="#eeb0a6" stroke="${INK}" stroke-width="3.5"/>`;
 o+=ves('M20 168H210',VEN)+ves('M600 168H410',ART)+ves('M270 262V120Q270 70 220 70H140',VEN)+ves('M350 262V20',ART);
 const ch=(x,y,rx,ry,z,c,w)=>`<ellipse cx="${x}" cy="${y}" rx="${f1(rx*(1-.24*z))}" ry="${f1(ry*(1-.24*z))}" fill="${lt(c)}" stroke="${z>.08?RC:'#a8554a'}" stroke-width="${f1(w+z*5)}"/>`;
 o+=ch(208,176,46,42,a,VEN,6)+ch(412,176,46,42,a,ART,6)+ch(240,302,48,66,v,VEN,9)+ch(380,302,46,66,v,ART,20);
 // 弁：心房と心室の間は、心室が縮むと閉じる。心室と動脈の間は、心室が縮むと開く
 const valve=(x,y,op,dn)=>{const w=16,h=op?17*dn:3*dn,e=op?13:1;return`<path d="M${x-w} ${y}L${x-e} ${y+h}M${x+w} ${y}L${x+e} ${y+h}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`};
 const gate=(x,y)=>`<rect x="${x-17}" y="${y-14}" width="34" height="${f1(38+v*18)}" fill="${lt(x<310?VEN:ART)}"/>`;
 o+=gate(216,222)+gate(404,222)+valve(216,222,!vo,1)+valve(404,222,!vo,1)+valve(270,246,vo,-1)+valve(350,246,vo,-1);
 // 血液の粒
 const R1=[[60,168],[208,176]],R2=[[208,176],[216,224],[240,310]],R3=[[240,310],[270,250],[270,120],[256,84],[220,70],[120,70]],mir=P=>P.map(([x,y])=>[620-x,y]),L3=[[380,310],[350,250],[350,10]];
 for(let i=0;i<6;i++){const dx=(i%3-1)*13,dy=(Math.floor(i/3)-.5)*18,lag=i*.02;for(const[P1,P2,P3,c]of[[R1,R2,R3,VEN],[mir(R1),mir(R2),L3,ART]]){let p,z=1;if(s<.3)p=along(P2,(s-lag)/.2);else if(s<.7){const q=(s-.3-lag)/.27;p=along(P3,q);z=clamp((1-q)*5+.1,0,1)}else p=along(P1,(s-.7-lag)/.18);o+=`<g opacity="${f2(z)}">${dot(p[0]+dx*(s>=.3&&s<.7?.6:1),p[1]+dy*(s>=.3&&s<.7?.6:1),6,c)}</g>`}}
 const n=(x,y,t,c=INK,z=16,an='middle')=>tx(x,y,M.nm?t:'？',c,z,an);
 o+=n(170,142,'右心房')+n(456,142,'左心房')+n(222,372,'右心室')+n(398,376,'左心室')+n(20,136,'大静脈',VEN,16,'start')+n(600,136,'肺静脈',ART,16,'end')+n(110,38,'肺動脈',VEN)+n(420,38,'大動脈',ART);
 o+=tx(20,206,'全身から',GY,13,'start')+tx(600,206,'肺から',GY,13,'end')+tx(66,75,'← 肺へ',GY,13)+tx(420,58,'↑ 全身へ',GY,13)+tx(16,436,'向かい合って見た図（左右が逆）',GY,13,'start');
 $('bdh1').innerHTML=o;press($('bdhgo'),M.go);$('bdhgo').textContent=M.go?'止める':'拍動させる';$('bdhnm').textContent=M.nm?'名前をかくす':'名前を見せる';
 const ph=s<.3?0:s<.7?1:2;$('bdhso').textContent=['心房が縮む','心室が縮む','全体がゆるむ'][ph];
 cellsV('bdhcell',[['心房と心室の間の弁',vo?'閉じる':'開く'],['心室と動脈の間の弁',vo?'開く':'閉じる']]);
 put('bdhsay',['<b>心房が縮む</b>と、血液が<b>心室</b>へ流れこみます。','<b>心室が縮む</b>と、血液が<b>動脈</b>へおし出されます。右心室からは<b>肺</b>へ、左心室からは<b>全身</b>へ向かいます。','全体が<b>ゆるむ</b>と、<b>静脈</b>から心房へ血液が流れこみます。'][ph]+'<br><b>弁</b>は、血液の<b>逆流を防ぎます</b>。全身へ送り出す<b>左心室</b>のかべは、いちばん厚い筋肉でできています。')};
animate($('bdh1'),step);
parts.heart={get:()=>({nm:M.nm}),start:d=>{if(d)M.nm=d.nm;M.s=0;M.go=false;M.key='';setv('bdhs',0,1);step(0)}};
}

/* ---- 血液の循環 ---- */
{
const V={pa:['肺動脈',VEN,[[300,214],[300,112],[130,112],[130,52],[222,52]]],pv:['肺静脈',ART,[[398,52],[490,52],[490,112],[338,112],[338,152]]],ao:['大動脈',ART,[[366,216],[548,216],[548,412]]],vc:['大静脈',VEN,[[72,412],[72,172],[254,172]]],
 pt:['小腸から肝臓への血管（肝門脈）',VEN,[[252,328],[196,328],[196,284],[252,284]]],rv:['じん臓から出る血管',VEN,[[252,372],[72,372]]]};
const Q=[['酸素を<b>最も多く</b>ふくむ血液が流れる血管は？','pv','<b>肺静脈</b>です。肺で酸素を受けとった<b>直後</b>の血液が流れます。'],['二酸化炭素を<b>最も多く</b>ふくむ血液が流れる血管は？','pa','<b>肺動脈</b>です。全身から集まった血液が、<b>肺に入る直前</b>に通ります。'],['食後に、ブドウ糖やアミノ酸を<b>最も多く</b>ふくむ血液が流れる血管は？','pt','<b>小腸から肝臓への血管</b>です。小腸で吸収した養分を、まず<b>肝臓</b>へ運びます。'],['尿素が<b>最も少ない</b>血液が流れる血管は？','rv','<b>じん臓から出る血管</b>です。じん臓で<b>尿素がこし出された</b>直後の血液です。'],['<b>動脈</b>なのに、<b>静脈血</b>が流れる血管は？','pa','<b>肺動脈</b>です。心臓から<b>出る</b>血管なので動脈ですが、流れるのは酸素の少ない静脈血です。'],['<b>静脈</b>なのに、<b>動脈血</b>が流れる血管は？','pv','<b>肺静脈</b>です。心臓に<b>もどる</b>血管なので静脈ですが、流れるのは酸素の多い動脈血です。']];
const M={go:false,t:0,q:-1,a:'',ng:'',key:''},RT=[[271,172],[282,216],...V.pa[2],[310,52],...V.pv[2],[338,170],[345,214],...V.ao[2],[310,412],...V.vc[2],[271,172]],TL=plen(RT);
const LU=(plen(RT.slice(0,8)))/TL,BO=plen(RT.slice(0,19))/TL;
$('bdkgo').onclick=()=>{M.go=true;M.t=0;M.q=-1;M.a='';M.ng=''};$('bdkq').onclick=()=>{M.q=(M.q+1)%Q.length;M.a='';M.ng='';M.go=false;M.t=0};
const pick=k=>{if(M.q<0){M.a=M.a===k?'':k;return}if(M.a===Q[M.q][1])return;if(k===Q[M.q][1]){M.a=k;M.ng=''}else M.ng=k};
const sb=btns('bdkv',Object.entries(V).map(([k,v])=>[k,v[0].replace('（','<span style="display:inline-block">（')+(v[0].includes('（')?'</span>':'')]),()=>M.a,pick);
$('bdk1').onclick=e=>{const b=e.target.closest('[data-v]');if(b)pick(b.dataset.v)};
const step=dt=>{if(M.go){M.t+=dt/(calm?20:11);if(M.t>=1){M.t=0;M.go=false}}const k=[M.go,M.t,M.q,M.a,M.ng].join();if(k===M.key)return;M.key=k;
 let o=card();const pipe=(P,c,w=17)=>`<path d="${pth(P)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 for(const y of[270,328,372,412])o+=pipe([[548,y],[368,y]],ART,y===412?17:11);
 for(const y of[270,412])o+=pipe([[252,y],[72,y]],VEN,y===412?17:11);
 for(const n of['pa','pv','ao','vc','pt','rv']){const w=n==='pt'||n==='rv'?11:17;if(M.a===n||M.ng===n)o+=pipe(V[n][2],M.a===n?'#ffd21f':'#9fb0ba',w+14);o+=pipe(V[n][2],V[n][1],w)}
 // 流れの向き
 const ar=(x,y,r)=>`<path d="M-6 -7L6 0L-6 7" transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 o+=ar(200,112,180)+ar(130,80,-90)+ar(490,84,90)+ar(420,112,180)+ar(470,216,0)+ar(548,246,90)+ar(548,350,90)+ar(460,412,180)+ar(160,412,180)+ar(72,316,-90)+ar(72,232,-90)+ar(150,172,0)+ar(460,270,180)+ar(460,328,180)+ar(460,372,180)+ar(196,306,-90)+ar(130,372,180)+ar(130,270,180);
 const box=(x,y,w,h,t,c)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="12" fill="${c}" stroke="${INK}" stroke-width="3"/>`+tx(x,y+6,t,INK,17);
 o+=box(310,52,176,50,'肺','#fbd0cc')+box(310,276,118,42,'肝臓','#e3b5a4')+box(310,328,118,36,'小腸','#f7cfc4')+box(310,372,118,34,'じん臓','#e7b8bd')+box(310,412,118,34,'全身の細胞','#fdeadb');
 o+=`<rect x="248" y="148" width="124" height="92" rx="22" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M308 150H270Q250 150 250 170V218Q250 238 270 238H308Z" fill="${mix(VEN,'#ffffff',.6)}"/><path d="M312 150H350Q370 150 370 170V218Q370 238 350 238H312Z" fill="${mix(ART,'#ffffff',.6)}"/><path d="M310 150V238M250 194H370" stroke="${INK}" stroke-width="3"/>`+(M.a==='pa'||M.ng==='pa'?`<path d="M300 214V146" stroke="${M.a==='pa'?'#ffd21f':'#9fb0ba'}" stroke-width="21"/>`:'')+`<path d="M300 216V140" stroke="${INK}" stroke-width="16"/><path d="M300 213V139" stroke="${VEN}" stroke-width="11"/>`+tx(270,176,'右心房',INK,12)+tx(271,230,'右心室',INK,12)+tx(341,176,'左心房',INK,13)+tx(341,222,'左心室',INK,13);
 o+=tx(130,140,'肺動脈',VEN,16)+tx(490,140,'肺静脈',ART,16)+tx(560,196,'大動脈',ART,16)+tx(46,156,'大静脈',VEN,16)+tx(186,310,'肝門脈',VEN,13,'end');
 if(M.go){const[x,y]=along(RT,M.t),r=M.t>LU&&M.t<BO,c=r?ART:VEN;o+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="17" ry="13" fill="${c}" stroke="#ffd21f" stroke-width="5"/>`;const bx=clamp(x,78,542),by=y<60?y+44:y-26;o+=`<rect x="${f1(bx-70)}" y="${f1(by-17)}" width="140" height="25" rx="9" fill="#fff" stroke="${c}" stroke-width="2.5"/>`+tx(bx,by+1,r?'酸素が多い':'酸素が少ない',c,15)}
 for(const n in V)o+=`<path data-v="${n}" d="${pth(V[n][2])}" fill="none" stroke="transparent" stroke-width="34" pointer-events="stroke" style="cursor:pointer"/>`;
 $('bdk1').innerHTML=o;sb();$('bdkgo').disabled=M.go;$('bdkq').textContent=M.q<0?'問題を出す':'次の問題';$('bdkv').querySelectorAll('button').forEach(b=>b.style.textDecoration=b.dataset.k===M.ng?'line-through':'');
 const D={pa:'心臓から<b>肺へ</b>向かう血管。酸素の少ない<b>静脈血</b>が流れます。',pv:'<b>肺から</b>心臓へもどる血管。酸素の多い<b>動脈血</b>が流れます。',ao:'心臓から<b>全身へ</b>向かう血管。<b>動脈血</b>が流れます。',vc:'<b>全身から</b>心臓へもどる血管。<b>静脈血</b>が流れます。',pt:'小腸で吸収した養分を、<b>肝臓</b>へ運びます。',rv:'尿素などをこし出したあとの血液が流れます。'};
 put('bdksay',M.q>=0?`<b>問${M.q+1}</b>　${Q[M.q][0]}<br>`+(M.a?'<b>正解！</b> '+Q[M.q][2]:M.ng?`「${V[M.ng][0]}」ではありません。その血液が、<b>どこを通った直後か</b>を考えよう。`:'図の血管か、上のボタンで答えよう。'):
  M.go?'心臓 → 肺 → 心臓が<b>肺循環</b>、心臓 → 全身 → 心臓が<b>体循環</b>です。色が変わるのは、どことどこかな？':
  M.a?`<b>${V[M.a][0]}</b>：${D[M.a]}`:'<b>動脈</b>は心臓から出る血管、<b>静脈</b>は心臓にもどる血管です。<b>動脈血・静脈血</b>は、酸素が多いか少ないかで決まります。<br>血液の成分：<b>赤血球</b>＝酸素を運ぶ、<b>白血球</b>＝細菌などを分解する、<b>血小板</b>＝出血したとき血液を固める、<b>血しょう</b>＝養分や不要な物質を運ぶ。')};
animate($('bdk1'),step);
parts.circulate={get:()=>({q:M.q}),start:d=>{M.q=d?d.q:-1;M.a='';M.ng='';M.go=false;M.t=0;M.key='';step(0)}};
}

/* ---- 肝臓とじん臓 ---- */
{
const ST=['全身の細胞','肝臓','じん臓','ぼうこう'],NHC='#8a3fb0',UR='#d9a51c',M={s:0,L:null,S:0,p:0,key:''};
inp('bdup',v=>{if(v!==M.s)M.p=0;M.s=v},v=>{M.L=v});
const step=dt=>{M.S=ease(M.S,M.L??M.s,dt,M.L!=null?20:7);M.p=calm?1:Math.min(1,M.p+dt/2.6);const k=[M.s,M.S.toFixed(3),M.S%1===0,M.p].join();if(k===M.key)return;M.key=k;
 const s=M.s,p=M.p,on=[[],['liv'],['kid'],['ure','bla']][s];let o=card()+bodyFig(on,['liv','ure','kid','bla']);
 const lb=(x,y,t,a,x2,y2,k)=>ln(x+(a==='end'?3:-3),y-5,x2,y2,on.includes(k)?INK:'#9fb0ba',1.6)+tx(x,y,t,on.includes(k)?INK:GY,14,a);
 o+=lb(257,216,'肝臓','start',160,204,'liv')+lb(257,290,'じん臓','start',214,288,'kid')+lb(257,350,'輸尿管','start',178,346,'ure')+lb(257,410,'ぼうこう','start',176,406,'bla');
 const WAY=[[[230,190],[160,170],[120,214]],[[120,214],[150,250],[196,284]],[[196,284],[186,330],[158,404]]],a=Math.min(2,Math.floor(M.S)),[x,y]=along(WAY[a],M.S-a);
 o+=dot(x,y,11,M.S<.95?NHC:UR,INK,3);
 o+=`<rect x="316" y="14" width="292" height="422" rx="16" fill="#fff"/>`+tx(462,46,ST[s],INK,20);
 const am=(x,y)=>dot(x,y,12,NHC,INK,2.5)+`<text x="${f1(x)}" y="${f1(y+5)}" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:900">ア</text>`,ur=(x,y)=>`<rect x="${f1(x-12)}" y="${f1(y-12)}" width="24" height="24" rx="6" fill="${UR}" stroke="${INK}" stroke-width="2.5"/><text x="${f1(x)}" y="${f1(y+5)}" text-anchor="middle" style="fill:${INK};font-size:13px;font-weight:900">尿</text>`,cell=(x,y)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="15" ry="10" fill="${ART}" stroke="#fff" stroke-width="2"/>`;
 if(s===0){o+=`<rect x="352" y="76" width="220" height="180" rx="50" fill="#fdeadb" stroke="#c98a2b" stroke-width="4"/>`+tx(462,106,'細胞',GY,15);
  for(let i=0;i<4;i++)o+=`<rect x="${394+i*34}" y="${f1(124)}" width="26" height="20" rx="5" fill="${OR}" stroke="${INK}" stroke-width="2" opacity="${f2(clamp(1.3-p*1.6,.2,1))}"/>`;
  o+=tx(462,168,'アミノ酸（タンパク質）',INK,14)+`<rect x="330" y="304" width="264" height="58" fill="#f7cfc4" stroke="${ART}" stroke-width="4"/>`;
  for(let i=0;i<4;i++){const q=clamp(p*2-.5-i*.12,0,1);if(q>0)o+=am(400+i*42,200+q*132)}o+=tx(462,392,'アンモニアが血液に入る',NHC,17)+tx(462,416,'体に有害',RC,16)}
 if(s===1){o+=`<path d="M340 110C390 66 540 74 588 118C560 170 500 176 470 230C420 278 348 262 340 210Z" fill="#d99c89" stroke="${INK}" stroke-width="3.5"/>`;
  for(let i=0;i<4;i++){const x=374+i*42,y=140+(i%2)*40,q=clamp(p*2.2-.3-i*.25,0,1);o+=q<.5?am(x,y):ur(x,y)}
  o+=am(380,316)+arrow(408,316,500,316,10,INK)+ur(530,316)+tx(380,350,'アンモニア',NHC,15)+tx(380,370,'有害',RC,14)+tx(530,350,'尿素','#9a7410',15)+tx(530,370,'害が少ない',GR,14)+tx(462,412,'アンモニア → 尿素',INK,18)}
 if(s===2){o+=`<rect x="340" y="76" width="86" height="270" rx="12" fill="#f7cfc4" stroke="${ART}" stroke-width="4"/><rect x="498" y="76" width="86" height="270" rx="12" fill="#fdf5cf" stroke="#c9a227" stroke-width="4"/><path d="M426 90H498V332H426Z" fill="#eef3f5"/><path d="M462 90V332" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10"/>`+tx(462,366,'こしとる',INK,14)+tx(383,368,'血液',ART,16)+tx(541,368,'尿','#9a7410',16);
  for(let i=0;i<5;i++)o+=cell(362+(i%2)*42,104+i*50);for(let i=0;i<4;i++){const q=clamp(p*1.8-i*.2,0,1);o+=ur(404-(i%2)*40+(i%2?192:122)*q,130+i*54)}for(let i=0;i<5;i++){const q=clamp(p*1.8-.1-i*.18,0,1);o+=i<3?dot(376+q*(150+i*12),118+i*78,6,'#5aa9dc'):''}
  o+=tx(462,412,'尿素・余分な水や塩分をのぞく',INK,17)}
 if(s===3){const h=130*p;o+=`<clipPath id="bduq"><path d="M372 130C392 100 532 100 552 130C590 250 530 310 462 310C394 310 334 250 372 130Z"/></clipPath><path d="M372 130C392 100 532 100 552 130C590 250 530 310 462 310C394 310 334 250 372 130Z" fill="#fff6dc"/><rect x="330" y="${f1(310-h)}" width="270" height="${f1(h)}" fill="#f5d95c" clip-path="url(#bduq)"/><path d="M372 130C392 100 532 100 552 130C590 250 530 310 462 310C394 310 334 250 372 130Z" fill="none" stroke="${INK}" stroke-width="4"/><path d="M390 70V112M534 70V112M462 310V340" stroke="#c9a227" stroke-width="12" stroke-linecap="round"/>`;
  for(let i=0;i<4;i++)if(p>.3+i*.15)o+=ur(400+i*42,280-(i%2)*24);o+=tx(462,376,'尿を一時的にためる',INK,17)+tx(462,404,'→ 体の外へ',GR,17)}
 $('bdu1').innerHTML=o;$('bdupo').textContent=ST[s];
 cellsV('bducell',[['不要な物質のすがた',s===0?'アンモニア':s===1?'アンモニア→尿素':'尿素'],['ここでのはたらき',['養分を使う','害の少ない物質に変える','血液からこし出す','尿をためる'][s]]]);
 put('bdusay',['細胞が<b>タンパク質（アミノ酸）</b>を分解すると、二酸化炭素と水のほかに、有害な<b>アンモニア</b>ができます。血液が運び出します。','<b>肝臓</b>が、アンモニアを害の少ない<b>尿素</b>に変えます。肝臓にはほかに、養分を<b>たくわえる</b>、<b>胆汁をつくる</b>などのはたらきもあります。','<b>じん臓</b>が、尿素などの不要な物質を、余分な水や塩分といっしょに<b>血液からこし出し</b>ます。これが<b>尿</b>です。尿素を<b>つくるのは肝臓</b>なので、まちがえないようにしよう。','尿は<b>輸尿管</b>を通って<b>ぼうこう</b>にたまり、体の外へ出されます。'][s])};
animate($('bdu1'),step);
parts.excrete={get:()=>({s:M.s}),start:d=>{if(d)M.s=d.s;M.S=M.s;M.L=null;M.p=0;M.key='';setv('bdup',M.s,1);step(0)}};
}

/* ---- 目と耳のつくり ---- */
{
const M={m:'eye',l:50,L:50,go:false,t:0,key:''},sb=btns('bdym',[['eye','目'],['ear','耳']],()=>M.m,k=>{M.m=k;M.go=false;M.t=0});
inp('bdyl',v=>{M.l=v});$('bdygo').onclick=()=>{M.go=!M.go;if(M.go)M.t=0};
const step=dt=>{M.L=ease(M.L,M.l,dt,5);if(M.go)M.t+=dt;const k=[M.m,M.L.toFixed(2),M.L%1===0,M.go,M.t].join();if(k===M.key)return;M.key=k;let o='';
 if(M.m==='eye'){const L=M.L/100,pr=34-L*23,op=26-L*17,cx=450,cy=190,r=122;o=card(mix('#5b6b82','#fffbe6',Math.sqrt(L)))+`<rect x="14" y="14" width="592" height="422" rx="16" fill="#fff" opacity=".82"/>`;
  // 目を正面から見た図
  o+=tx(140,268,'正面から見た目',INK,16)+`<clipPath id="bdye"><path d="M40 345Q140 262 240 345Q140 428 40 345Z"/></clipPath><path d="M40 345Q140 262 240 345Q140 428 40 345Z" fill="#fff"/><g clip-path="url(#bdye)"><circle cx="140" cy="345" r="45" fill="#8a5a32"/><circle cx="140" cy="345" r="${f1(pr)}" fill="#1a1a1a"/><circle cx="${f1(140-pr*.35)}" cy="${f1(345-pr*.35)}" r="5" fill="#fff"/></g><path d="M40 345Q140 262 240 345Q140 428 40 345Z" fill="none" stroke="${INK}" stroke-width="4"/>`+ln(196,410,166,366,INK,2)+tx(204,426,'虹彩',INK,15)+ln(96,410,136,350,INK,2)+tx(88,426,'ひとみ',INK,15);
  // 目の断面
  o+=tx(cx,42,'目の断面',INK,16)+`<path d="M${cx+92} ${cy+80}Q${cx+130} ${cy+104} 598 ${cy+120}" stroke="#e8c35a" stroke-width="22" fill="none"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f7fbff" stroke="${INK}" stroke-width="4"/><path d="M${cx-20} ${cy-114}A116 116 0 1 1 ${cx-20} ${cy+114}" fill="none" stroke="${OR}" stroke-width="7"/>`;
  const lx=cx-86;
  // 物体（上向きの矢印）と、網膜にできる上下が逆の像
  const oy1=112,oy2=246,ox=64,ix=cx+110,iy1=cy+30,iy2=cy-26;
  o+=`<path d="M${ox} ${oy2}V${oy1}" stroke="${GR}" stroke-width="9"/><path d="M${ox-16} ${oy1+16}L${ox} ${oy1-12}L${ox+16} ${oy1+16}Z" fill="${GR}"/>`+tx(ox,90,'見る物',GR,15);
  for(const d of[-1,0,1]){const q=d*op*.8;o+=ln(ox,oy1,lx,cy+q,'#ffb400',2.5)+ln(lx,cy+q,ix,iy1,'#ffb400',2.5)+ln(ox,oy2,lx,cy+q,'#e0782a',2)+ln(lx,cy+q,ix,iy2,'#e0782a',2)}
  o+=`<ellipse cx="${lx+8}" cy="${cy}" rx="17" ry="44" fill="#bfe3f5" stroke="${BL}" stroke-width="3" opacity=".85"/>`;
  for(const s of[1,-1])o+=ln(lx-16,cy+s*(op+4),lx-16,cy+s*62,'#8a5a32',11);
  o+=ln(ix,iy2,ix,iy1-4,GR,6)+`<path d="M${ix-9} ${iy1-8}L${ix} ${iy1+8}L${ix+9} ${iy1-8}Z" fill="${GR}"/>`;
  o+=ln(330,342,362,232,INK,2)+tx(318,360,'レンズ（水晶体）',INK,15)+ln(296,76,345,134,INK,2)+tx(290,70,'虹彩',INK,15)+ln(470,342,494,302,INK,2)+tx(462,360,'網膜',INK,15)+tx(560,352,'視神経 → 脳',`#9a7410`,15)}
 else{o=card();const vib=M.go?1:0,w=(x,f=1)=>vib*Math.sin(M.t*26-x*.03)*5*f,on=t=>M.go&&M.t>t,S=calm?0:1;
  o+=`<path d="M150 90C70 60 40 130 60 190C72 230 90 250 88 290C96 340 150 330 158 280L170 262V226Z" fill="#fbd3bd" stroke="${INK}" stroke-width="3.5"/><path d="M118 120C84 122 84 172 104 200C116 220 110 246 116 262" fill="none" stroke="#c98a6a" stroke-width="6" stroke-linecap="round"/>`;
  o+=`<path d="M150 214C200 206 230 218 280 214V262C230 262 200 256 150 268Z" fill="#fff" stroke="#c98a6a" stroke-width="4"/>`;
  for(let i=0;i<4;i++){const q=((M.t*.8+i/4)%1);if(M.go)o+=`<path d="M${f1(20+q*240)} 214q12 26 0 50" fill="none" stroke="${BL}" stroke-width="4" opacity="${f2(Math.sin(q*Math.PI))}" stroke-linecap="round"/>`}
  const e=w(280)*S*(on(.4)?1:0),b=w(340)*S*(on(.7)?1:0),hi=c=>M.go?c:'#9fb0ba';
  // 鼓膜・耳小骨・うずまき管・聴神経
  o+=`<path d="M284 200Q${f1(296+e*2)} 238 284 276" fill="none" stroke="${on(.4)?RC:INK}" stroke-width="7" stroke-linecap="round"/><g transform="translate(${f1(b)} 0)" stroke="${on(.7)?RC:INK}" stroke-width="3" fill="#f3e3b8"><path d="M294 236L318 186Q330 176 334 190Q330 206 306 240Z"/><path d="M328 184Q350 172 358 188Q360 204 350 226Q338 214 340 200Z"/><path d="M350 222L378 218V246L352 234Z"/></g>`;
  let sp='';for(let i=0;i<=110;i++){const a=i/110*Math.PI*5+Math.PI,rr=62-i*.5;sp+=(i?'L':'M')+f1(452+Math.cos(a)*rr)+' '+f1(240+Math.sin(a)*rr)}
  o+=`<path d="M386 214H420V262H386Z" fill="#f6cfe0" stroke="${INK}" stroke-width="3"/><path d="${sp}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="${sp}" fill="none" stroke="${on(1)?'#f39ac0':'#f6cfe0'}" stroke-width="16" stroke-linecap="round"/><path d="M508 262Q548 300 606 306" fill="none" stroke="#e8c35a" stroke-width="16"/>`;
  if(on(1.3))for(let i=0;i<4;i++){const q=(M.t*.9+i/4)%1,[x,y]=along([[508,262],[540,290],[570,302],[606,306]],q);o+=dot(x,y,6,RC)}
  o+=ln(284,284,262,330,INK,2)+tx(258,348,'鼓膜',INK,17)+ln(338,180,338,140,INK,2)+tx(338,132,'耳小骨',INK,17)+ln(452,174,470,132,INK,2)+tx(474,124,'うずまき管',INK,17)+tx(546,344,'聴神経 → 脳','#9a7410',16)+tx(310,410,'音 → 鼓膜 → 耳小骨 → うずまき管 → 聴神経 → 脳',INK,17)+(M.go?tx(30,196,'音',BL,18):'')}
 $('bdy1').innerHTML=o;sb();$('bdyA').hidden=M.m!=='eye';$('bdyB').hidden=M.m!=='ear';press($('bdygo'),M.go);$('bdygo').textContent=M.go?'止める':'音を鳴らす';$('bdylo').textContent=M.L<30?'暗い':M.L>70?'明るい':'ふつう';
 cellsV('bdycell',M.m==='eye'?[['ひとみの大きさ',M.L<30?'大きい':M.L>70?'小さい':'中くらい'],['刺激を受けとる所','網膜']]:[['受けとる刺激','音（空気の振動）'],['刺激を受けとる所','うずまき管']]);
 put('bdysay',M.m==='eye'?'<b>レンズ</b>で曲がった光が、<b>網膜</b>の上に像を結びます。像は上下左右が逆で、信号は<b>視神経</b>を通って<b>脳</b>へ伝わります。<br><b>虹彩</b>は、目に入る光の量を調節します。暗いと<b>ひとみが大きく</b>、明るいと<b>小さく</b>なります。':
  '空気の振動が<b>鼓膜</b>をふるわせ、<b>耳小骨</b>を通って<b>うずまき管</b>に伝わります。うずまき管で信号に変わり、<b>聴神経</b>を通って<b>脳</b>へ伝わります。<br>ほかの感覚器官：<b>鼻</b>（におい）、<b>舌</b>（味）、<b>皮膚</b>（温度・痛み・圧力など）')};
animate($('bdy1'),step);
parts.senses={get:()=>({m:M.m,l:M.l}),start:d=>{if(d){M.m=d.m;M.l=d.l}M.L=M.l;M.go=false;M.t=0;M.key='';setv('bdyl',M.l,1);step(0)}};
}

/* ---- 反応時間 ---- */
{
// st：wait 待っている／ready いつ落ちるかわからない／fall 落ちている／done つかんだ　d：落ちた距離(cm)
const M={st:'wait',t0:0,at:0,d:0,R:[],msg:'',key:''},CMX=80,PXC=3.9,dist=t=>490*t*t,HY=356;
const clr=()=>{M.st='wait';M.d=0;M.R=[];M.msg=''};$('bdrre').onclick=clr;
const act=()=>{const now=performance.now();
 if(M.st==='wait'||M.st==='done'){if(M.R.length>=5)M.R=[];M.st='ready';M.d=0;M.msg='';M.at=now+1500+Math.random()*2500}
 else if(M.st==='ready'){M.st='wait';M.msg='早すぎ！　落ちる前に押しました。もう一度。'}
 else if(M.st==='fall'){const t=(now-M.t0)/1000,d=dist(t);M.d=d;M.st='done';if(d>CMX){M.d=CMX+6;M.msg='つかめませんでした。もう一度。'}else{M.R.push([d,t]);M.msg=''}}};
// 押した瞬間を使う（指を放すまでの時間を入れない）。キーボードでは click で動かす
let pd=0;$('bdrgo').addEventListener('pointerdown',()=>{pd=performance.now();act()});$('bdrgo').onclick=e=>{if(e.detail===0||performance.now()-pd>1500)act()};
const step=()=>{const now=performance.now();if(M.st==='ready'&&now>=M.at){M.st='fall';M.t0=now}if(M.st==='fall'){M.d=dist((now-M.t0)/1000);if(M.d>CMX+30){M.st='done';M.d=CMX+6;M.msg='つかめませんでした。もう一度。'}}
 const k=[M.st,M.d,M.R.length,M.msg].join();if(k===M.key)return;M.key=k;
 const y0=HY+Math.min(M.d,CMX+30)*PXC,x=150,got=M.st==='done'&&M.d<=CMX;   // y0：0cmの目もりの高さ
 let o=card()+`<clipPath id="bdrq"><rect width="620" height="450" rx="18"/></clipPath><g clip-path="url(#bdrq)">`;
 // 手（親指と人さし指）
 const sh=got?0:-46,SK=`fill="#f6cfb0" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;o+=`<g transform="translate(${sh} 0)">`+[[4,86],[24,82],[44,74]].map(([y,r])=>`<rect x="76" y="${HY+y}" width="${x+r-76}" height="21" rx="10.5" ${SK}/>`).join('')+`<path d="M-70 ${HY+2}L30 ${HY-4}C60 ${HY-8} 88 ${HY-6} 104 ${HY+4}V${HY+64}C84 ${HY+76} 50 ${HY+70} -70 ${HY+76}Z" ${SK}/></g>`;
 o+=`<rect x="${x-30}" y="${f1(y0-CMX*PXC-8)}" width="96" height="${CMX*PXC+14}" rx="5" fill="#fbe7a8" stroke="${INK}" stroke-width="3"/>`;
 for(let c=0;c<=CMX;c+=5){const y=y0-c*PXC;o+=ln(x-30,y,x-(c%10?18:10),y,INK,2);if(c%10===0)o+=`<text x="${x-5}" y="${f1(y+5)}" style="fill:${INK};font-size:14px;font-weight:900">${c}</text>`}
 for(const t of[.1,.2,.25,.3,.35,.4]){const y=y0-dist(t)*PXC;o+=ln(x+66,y,x+54,y,RC,2.5)+`<text x="${x+51}" y="${f1(y+5)}" text-anchor="end" style="fill:${RC};font-size:13px;font-weight:900">${t}</text>`}
 o+=`<g transform="translate(${sh} 0)"><path d="M44 ${HY+50}C58 ${HY+24} 92 ${HY+13} ${x} ${HY+12}H${x+22}C${x+38} ${HY+13} ${x+38} ${HY+35} ${x+22} ${HY+36}H${x}C116 ${HY+38} 104 ${HY+46} 92 ${HY+58}" ${SK}/><path d="M${x+17} ${HY+17}H${x+24}C${x+32} ${HY+18} ${x+32} ${HY+30} ${x+24} ${HY+31}H${x+17}Z" fill="#fde9dc" stroke="#c99a7a" stroke-width="1.5"/></g>`;
 o+='</g>'+ln(x-52,HY,x+82,HY,RC,3,'stroke-dasharray="7 5"')+(M.st==='done'&&got?tx(x+98,HY-8,`${M.d.toFixed(1)} cm`,RC,20,'start'):tx(x+92,HY-2,'ここを読む',RC,14,'start'))+tx(x-8,26,'cm',INK,14)+tx(x+44,26,'秒',RC,14);
 // 記録
 o+=`<rect x="330" y="20" width="272" height="300" rx="16" fill="#fff"/>`+tx(466,50,'記録',INK,18);
 for(let i=0;i<5;i++){const y=88+i*44,r=M.R[i];o+=tx(346,y+6,`${i+1}回目`,INK,15,'start');if(r)o+=ln(410,y,410+r[1]*250,y,'#8cc63f',14)+tx(590,y+6,r[1].toFixed(2)+'秒',INK,15,'end')}
 if(M.R.length){const a=M.R.reduce((s,r)=>s+r[1],0)/M.R.length,ax=410+a*250;o+=ln(ax,72,ax,284,RC,3,'stroke-dasharray="6 5"')+tx(ax,308,'平均',RC,14)}
 o+=M.st==='ready'?tx(466,378,'落ちるのを待って…',OR,22):M.st==='fall'?tx(466,378,'つかむ！',RC,34):'';
 $('bdr1').innerHTML=o;$('bdrgo').textContent=M.st==='ready'||M.st==='fall'?'つかむ！':M.R.length>=5?'もう一度5回はかる':M.R.length?'次をはかる':'はじめる';
 const L=M.R.at(-1),a=M.R.length?M.R.reduce((s,r)=>s+r[1],0)/M.R.length:0;cellsV('bdrcell',[['今回',M.st==='done'&&L&&got?`${L[0].toFixed(1)} cm → ${L[1].toFixed(2)}秒`:'—'],[`平均（${M.R.length}回）`,a?a.toFixed(2)+' 秒':'—']]);
 put('bdrsay',M.msg?`<b>${M.msg}</b>`:M.st==='ready'||M.st==='fall'?'ものさしをよく見て、落ちたらすぐに押そう。':M.R.length>=5?`5回の平均は<b>${a.toFixed(2)}秒</b>でした。信号が <b>目 → 脳 → せきずい → 筋肉</b> と伝わるのに、これだけの時間がかかっています。`:'ものさしの赤い目もりを使うと、落ちた距離から<b>反応時間</b>がわかります。何回もはかって<b>平均</b>を出すのは、1回ごとのばらつきの影響を小さくするためです。<br>画面を使うので、本物のものさしより少し長めに出ることがあります。')};
animate($('bdr1'),step);
parts.reaction={get:()=>({}),start:()=>{clr();M.key='';step(0)}};
}

/* ---- 反射と意識して起こす反応 ---- */
{
const M={m:'eye',go:false,t:0,key:''},V=95,BR=1;   // V：信号の速さ（図の中の速さ）、BR：脳で判断する時間（秒）
const sb=btns('bdxm',[['eye','ボールを見て、つかむ'],['skin','手にふれた物を、にぎる']],()=>M.m,k=>{M.m=k;M.go=false;M.t=0});
$('bdxgo').onclick=()=>{M.go=true;M.t=calm?99:0};$('bdxre').onclick=()=>{M.go=false;M.t=0};
// 道すじ（体の中心を0とした座標）。s＝感覚神経、c＝せきずいと脳、m＝運動神経
const PT={eye:{s:[[-26,92],[-8,72]],c:[[-8,72],[8,84],[8,248]],m:[[8,248],[70,248],[104,300]],br:1},skin:{s:[[-118,330],[-84,262],[-8,240]],c:[[-8,240],[-8,76],[8,76],[8,262]],m:[[8,262],[70,248],[104,300]],br:1},ref:{s:[[-118,330],[-90,250],[-8,236]],c:[[-8,236],[-8,262]],m:[[-8,262],[-76,286],[-96,318]],br:0}};
const time=P=>(plen(P.s)+plen(P.c)+plen(P.m))/V+P.br*BR,TB=P=>(plen(P.s)+(P===PT.eye?0:plen(P.c.slice(0,2))))/V;
const REFUP={s:[[-102,286],[-94,250],[-8,236]],m:[[-8,262],[-78,264],[-100,284]]};
const fig=(cx,P,t,ref)=>{const lf=ref?clamp((t-time(P))/.45,0,1):0,T=k=>P[k].map(([x,y],i)=>{const u=REFUP[k]?.[i];return u&&lf?[cx+x+(u[0]-x)*lf,y+(u[1]-y)*lf]:[x+cx,y]}),d=t>=time(P),brOn=!ref&&t>TB(P)&&t<TB(P)+BR;
 let o=`<path d="M${cx} 34c36 0 46 26 42 50c-4 20 -14 28 -20 34c2 10 6 14 22 18c24 6 34 18 36 40V410H${cx-80}V176c2 -22 12 -34 36 -40c16 -4 20 -8 22 -18c-6 -6 -16 -14 -20 -34c-4 -24 6 -50 42 -50Z" fill="#fff" stroke="#b9cbd5" stroke-width="3"/>`;
 // うで（左＝刺激を受ける手、右＝もう一方の手）
 const arm=(s,lift)=>`<path d="M${cx+s*74} 190L${cx+s*102} 262L${cx+s*(118-lift*16)} ${330-lift*44}" fill="none" stroke="#b9cbd5" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="M${cx+s*74} 190L${cx+s*102} 262L${cx+s*(118-lift*16)} ${330-lift*44}" fill="none" stroke="#fbe3d3" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${cx+s*(118-lift*16)}" cy="${330-lift*44}" r="17" fill="#fbe3d3" stroke="#b9cbd5" stroke-width="3"/>`;
 o+=arm(-1,lf)+arm(1,!ref&&d?.7:0);
 // 脳とせきずい
 o+=`<path d="M${cx-30} 76c-4 -30 22 -34 30 -30c10 -6 34 0 30 30c-2 16 -16 18 -30 16c-14 2 -28 0 -30 -16Z" fill="${brOn?'#ffd21f':'#f6cfe0'}" stroke="${INK}" stroke-width="3"/><rect x="${cx-15}" y="92" width="30" height="210" rx="13" fill="${ref&&t>plen(P.s)/V&&t<(plen(P.s)+plen(P.c)+40)/V?'#ffd21f':'#fdeec0'}" stroke="${INK}" stroke-width="3"/>`;
 for(const s of[-1,1])o+=`<circle cx="${cx+s*24}" cy="97" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${cx+s*24-(P===PT.eye?2:0)}" cy="${P===PT.eye?95.5:97}" r="3" fill="${INK}"/>`;
 const seg=(k,c)=>`<path d="${pth(T(k))}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
 o+=seg('s',BL)+seg('c','#8a5cc0')+seg('m',RC);
 if(ref)o+=`<path d="M${cx-8} 236V84" fill="none" stroke="#8a5cc0" stroke-width="3" stroke-dasharray="5 6"/>`;
 // 信号
 const D=t*V,a=plen(P.s),b=plen(P.c),m=plen(P.m);
 if(t>0&&!d){const h=plen(P.c.slice(0,2));let p;if(D<a)p=along(T('s'),D/a);else if(P.br){const f=P===PT.eye?0:h;if(D<a+f)p=along(T('c'),(D-a)/b);else if(D<a+f+BR*V)p=along(T('c'),f/b);else{const D2=D-BR*V-a;p=D2<b?along(T('c'),D2/b):along(T('m'),(D2-b)/m)}}else p=D<a+b?along(T('c'),(D-a)/b):along(T('m'),(D-a-b)/m);
  o+=dot(p[0],p[1],10,'#ffd21f',INK,3)}
 if(ref&&D>a){const q=(D-a)/170;if(q<1)o+=dot(cx-8,236-q*152,8,'#ffd21f',INK,2.5);else o+=`<rect x="${cx+48}" y="44" width="92" height="32" rx="12" fill="#fff" stroke="${RC}" stroke-width="3"/>`+tx(cx+94,66,'熱い！',RC,18)}
 return o};
const step=dt=>{const TE=Math.max(time(PT[M.m]),time(PT.ref)+3);if(M.go&&M.t<TE)M.t=Math.min(TE,M.t+dt);const k=[M.m,M.go,M.t].join();if(k===M.key)return;M.key=k;const t=M.t,A=PT[M.m],B=PT.ref,L=156,R=470;
 let o=card()+ln(303,14,303,436,'#c8d6de',2)+tx(L,26,'意識して起こす反応',BL,18)+tx(R,26,'反射',RC,18);
 o+=fig(L,A,t,0)+fig(R,B,t,1);
 const dA=t>=time(A),dB=t>=time(B);
 if(M.m==='eye'){o+=dA?dot(L+107,300-14,15,OR,INK,3):dot(L-124,82,15,OR,INK,3)}
 else o+=`<rect x="${L-150}" y="334" width="44" height="20" rx="6" fill="${GR}" stroke="${INK}" stroke-width="2.5"/>`;
 // 熱いやかん（火にかかっていて、赤く熱されている。湯気は刺激を与えると動く）
 {const kx=R-120,wv=calm?0:Math.sin(t*5)*3,fl=(x,y,w,h,c)=>`<path d="M${x-w} ${y}C${x-w-3} ${y-h*.5} ${x-w*.2} ${y-h*.55} ${f1(x+wv*.6)} ${y-h}C${x+w*.4} ${y-h*.6} ${x+w+3} ${y-h*.45} ${x+w} ${y}Z" fill="${c}"/>`;
  o+=`<defs><radialGradient id="bdxh"><stop offset=".35" stop-color="#ff7a3c" stop-opacity=".75"/><stop offset="1" stop-color="#ffb03c" stop-opacity="0"/></radialGradient><linearGradient id="bdxk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5c"/><stop offset="1" stop-color="#e2301c"/></linearGradient></defs><ellipse cx="${kx}" cy="374" rx="46" ry="50" fill="url(#bdxh)"/>`;
  for(const d of[-17,0,17])o+=fl(kx+d,420,9,26,'#ff8a1c')+fl(kx+d,420,4.5,14,'#ffe14a');
  o+=`<path d="M${kx-22} 372L${kx-40} 356L${kx-34} 351L${kx-14} 360Z" fill="#f0603a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${kx-20} 350H${kx+20}C${kx+32} 362 ${kx+34} 384 ${kx+28} 396H${kx-28}C${kx-34} 384 ${kx-32} 362 ${kx-20} 350Z" fill="url(#bdxk)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${kx-17} 362q-7 10 -5 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
  for(const[x,y]of[[kx-40,340],[kx-31,334]])o+=`<path d="M${x} ${y}q${f1(-7+wv)} -9 0 -17t0 -17" fill="none" stroke="#8fa3ae" stroke-width="3.5" stroke-linecap="round"/>`;
  o+=tx(kx-14,441,'熱いやかん',RC,13)}
 o+=tx(L+66,72,'脳',INK,15)+tx(L+22,322,'せきずい',INK,14)+tx(R+22,322,'せきずい',INK,14)+tx(R-52,72,'脳',INK,15);
 o+=(M.m==='eye'?tx(L-42,136,'感覚神経',BL,13,'end').replace(/x="114\.0"/,'x="84.0"'):tx(L-34,222,'感覚神経',BL,13,'end'))+tx(L+34,226,'運動神経',RC,13,'start')+tx(R-26,222,'感覚神経',BL,13,'end')+tx(R-24,312,'運動神経',RC,13,'end');
 o+=tx(L,432,dA?'動いた！':t>0?(t>TB(A)&&t<TB(A)+BR?'脳が判断して命令を出す':'信号が伝わっている'):'',dA?GR:INK,17)+tx(R+30,432,dB?'もう手を引っこめた！':t>0?'せきずいから命令が出る':'',dB?GR:INK,17);
 $('bdxf').innerHTML=o;sb();$('bdxgo').disabled=M.go&&t<TE;
 const way=M.m==='eye'?'目 → 感覚神経（視神経）→ <b>脳</b> → せきずい → 運動神経 → 筋肉':'皮膚 → 感覚神経 → せきずい → <b>脳</b> → せきずい → 運動神経 → 筋肉';
 put('bdxsay',`<b>意識して起こす反応</b>：${way}<br><b>反射</b>：皮膚 → 感覚神経 → <b>せきずい</b> → 運動神経 → 筋肉<br>`+(t>=TE&&M.go?'反射は、信号が<b>脳を通る前</b>に命令が出るので、反応が<b>早く</b>、体を<b>危険から守る</b>のに役立ちます。「熱い」と感じるのは、手を引っこめた<b>あと</b>です。':'どちらが先に動くかな？「刺激を与える」を押そう（動きは、実際よりずっとゆっくりです）。'))};
animate($('bdxf'),step);
parts.reflex={get:()=>({m:M.m}),start:d=>{if(d)M.m=d.m;M.go=false;M.t=0;M.key='';step(0)}};
}

/* ---- 骨と筋肉 ---- */
{
const M={a:20,A:20,from:20,up:false,key:''},EX=350,EY=286;
inp('bdma',v=>{M.a=v});$('bdm1').innerHTML='<g></g>'+hit('bdmh',44);
dragOn('bdm1','bdmh',p=>{let a=Math.atan2(EY-p.y,p.x-EX)*180/Math.PI;if(a<-90)a=180;M.a=clamp(a,0,130);M.A=M.a;setv('bdma',M.a,1)});
const step=dt=>{if(Math.abs(M.a-M.from)>1.5){M.up=M.a>M.from;M.from=M.a}M.A=ease(M.A,M.a,dt,14);const k=M.A.toFixed(2)+M.up;if(k===M.key)return;M.key=k;
 const a=M.A*Math.PI/180,q=M.A/130,at2=(r,n)=>[EX+Math.cos(a)*r+Math.sin(a)*n,EY-Math.sin(a)*r+Math.cos(a)*n],H=at2(200,0);   // n：骨の下側が正
 const bone=(x1,y1,x2,y2,w)=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${INK}" stroke-width="${w+5}" stroke-linecap="round"/><path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="#fbf3dc" stroke-width="${w}" stroke-linecap="round"/>`;
 let o=card();
 // うでの輪かく
 o+=`<path d="M60 ${EY}H${EX}L${f1(H[0])} ${f1(H[1])}" fill="none" stroke="#e8b594" stroke-width="112" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 ${EY}H${EX}L${f1(H[0])} ${f1(H[1])}" fill="none" stroke="#fde6d6" stroke-width="106" stroke-linecap="round" stroke-linejoin="round"/>`;
 o+=`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="46" fill="#fde6d6" stroke="#e8b594" stroke-width="3"/>`;
 // 骨
 const e1=at2(-14,0),r1=at2(8,-8),r2=at2(162,-10),u2=at2(164,10);
 o+=bone(...at2(-10,8),...u2,11)+bone(...r1,...r2,11)+bone(80,EY,EX-10,EY,19)+`<circle cx="78" cy="${EY}" r="21" fill="#fbf3dc" stroke="${INK}" stroke-width="3"/><circle cx="${EX-4}" cy="${EY}" r="17" fill="#fbf3dc" stroke="${INK}" stroke-width="3"/>`;
 // 筋肉（両はしは、けんで骨につく）
 const mus=(P,Q,t,n,c)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,px=-uy*n,py=ux*n,X=(s,w)=>`${f1(P[0]+ux*s*L+px*w)} ${f1(P[1]+uy*s*L+py*w)}`;
  return`<path d="M${X(0,0)}L${X(.2,3)}M${X(.8,3)}L${X(1,0)}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${X(0,0)}L${X(.2,3)}M${X(.8,3)}L${X(1,0)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M${X(.14,0)}C${X(.3,t)} ${X(.7,t)} ${X(.86,0)}C${X(.7,-t*.35)} ${X(.3,-t*.35)} ${X(.14,0)}Z" fill="${c}" stroke="${INK}" stroke-width="3"/>`};
 const flex=mix('#f0b0a8','#d8283c',q),ext=mix('#d8283c','#f0b0a8',q),F=at2(46,-14),G=at2(-22,12);
 o+=mus([100,EY-20],F,34+q*34,-1,flex)+mus([100,EY+20],G,52-q*24,1,ext);
 const up=M.up;   // うでを曲げている（曲げた）なら true
 o+=ln(108,112,176,242-q*22,INK,2)+tx(98,78,'曲げる筋肉',INK,17)+tx(98,102,up?'縮む':'ゆるむ',up?RC:GY,18)+tx(200,384,'のばす筋肉',INK,17)+tx(200,406,up?'ゆるむ':'縮む',up?GY:RC,18);
 o+=ln(EX+24,EY+76,EX-2,EY+20,INK,2)+tx(EX+34,EY+96,'関節',INK,16)+ln(44,206,100,EY-24,INK,2)+tx(46,198,'けん',INK,16)+ln(108,EY+92,92,EY+14,INK,2)+tx(104,EY+112,'骨',INK,16);
 $('bdm1').firstChild.innerHTML=o;at('bdmh',...H);$('bdmao').textContent=q<.15?'のばした':q>.8?'曲げた':'';
 cellsV('bdmcell',[['曲げる筋肉（内側）',up?'縮む':'ゆるむ'],['のばす筋肉（外側）',up?'ゆるむ':'縮む']]);
 put('bdmsay',`${up?'うでを<b>曲げる</b>とき：<b>内側の筋肉が縮み</b>、外側の筋肉はゆるみます。':'うでを<b>のばす</b>とき：<b>外側の筋肉が縮み</b>、内側の筋肉はゆるみます。'}<br>筋肉は、<b>縮む</b>ことはできても、自分でのびることはできません。だから、2つの筋肉が<b>組になって</b>はたらきます。筋肉の両はしの<b>けん</b>は、<b>関節</b>をまたいで別々の骨についています。`)};
animate($('bdm1'),step);
parts.muscle={get:()=>({a:M.a}),start:d=>{if(d)M.a=d.a;M.A=M.from=M.a;M.up=M.a>65;M.key='';setv('bdma',M.a,1);step(0)}};
}
}
