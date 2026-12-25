// 理科：地震（P波・S波）
const CP='#1f6fd0',CS='#d7263d',DK='#233b47';
const tx=(x,y,s,o='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="dk" ${o}>${s}</text>`;
const svgPt=(v,e)=>new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());
const f1=v=>v.toFixed(1).replace('.0','');
// 波の速さは「ゆれの伝わり方」と「グラフ」で共通
const EQ={p:6,s:3};
let W={p:6,s:3}; // 図に使う速さ（EQ へなめらかに近づく）

/* ---- 1. ゆれの伝わり方 ---- */
{
const X0=120,Y0=318,K=2.35,TM=60,C0=['#c85a00','#12806f','#7433c9'],N='ABC';
const M={t:0,play:false,v:4,P:[[36,62],[72,20],[120,42]].map(([d,a])=>[d*cosD(a),d*sinD(a)]),drag:-1,key:''},g0=glide();
$('q1').innerHTML=`<defs><clipPath id="qc"><rect width="520" height="430" rx="18"/></clipPath></defs><g clip-path="url(#qc)"><rect width="520" height="430" fill="#cfe8f5"/><path d="M-10 250C60 190 60 120 150 96S260 20 360 -10H530V300C470 330 440 390 380 440H-10Z" fill="#e6f2cb" stroke="#a9c27c" stroke-width="3"/><g id="qw"></g><g id="qs"></g></g>${[0,1,2].map(i=>`<circle r="36" fill="transparent" class="grab" data-i="${i}" id="qh${i}"/>`).join('')}${tx(16,28,'真上から見た地図','','start')}`;
const dist=p=>Math.hypot(...p);
// 地震計の記録。小さなゆれ（初期微動）のあとに大きなゆれ（主要動）が来る
const wig=(t,d)=>{const a=t-d/W.p,b=t-d/W.s,g=1.25-d/230;let y=0;if(a>0)y+=.2*(1-Math.exp(-a*4))*(Math.sin(a*9.1)+.6*Math.sin(a*14.7+1))*Math.exp(-a/40);if(b>0)y+=.85*(1-Math.exp(-b*3))*(Math.sin(b*4.3)+.45*Math.sin(b*7.9+.6))*Math.exp(-b/13);return y*g*.72};
const step=dt=>{if(M.play){M.t+=dt*M.v;if(M.t>=TM){M.t=TM;M.play=false}}
 const gk=g0.step({p:EQ.p,s:EQ.s},dt);W=g0.V;const k=[M.t.toFixed(3),M.t%1===0,M.play,gk,M.P.flat().map(v=>v.toFixed(1))].join();if(k===M.key)return;M.key=k;
 const rp=M.t*W.p*K,rs=M.t*W.s*K;let o=`<circle cx="${X0}" cy="${Y0}" r="${rp}" fill="${CP}" opacity=".1"/><circle cx="${X0}" cy="${Y0}" r="${rs}" fill="${CS}" opacity=".14"/><circle cx="${X0}" cy="${Y0}" r="${rp}" fill="none" stroke="${CP}" stroke-width="4"/><circle cx="${X0}" cy="${Y0}" r="${rs}" fill="none" stroke="${CS}" stroke-width="5"/>`;
 const lb=(r,c,n)=>{const x=X0+r*cosD(-12),y=Y0-r*sinD(-12);return r>34&&x<480?`<rect x="${x-25}" y="${y-13}" width="50" height="26" rx="13" fill="${c}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="fill:#fff;font-size:16px">${n}</text>`:''};
 o+=lb(rp,CP,'P波')+lb(rs,CS,'S波');
 const st=[...Array(12)].map((_,i)=>{const r=i%2?9:20,a=i*30;return`${X0+r*sinD(a)} ${Y0-r*cosD(a)}`}).join('L');o+=`<path d="M${st}Z" fill="#ffd21f" stroke="${DK}" stroke-width="2.5"/>`+tx(X0,Y0+42,'震源');$('qw').innerHTML=o;
 let s='',g='';const gx=t=>60+t/TM*436;
 M.P.forEach((p,i)=>{const d=dist(p),x=X0+p[0]*K,y=Y0-p[1]*K,q=wig(M.t,d)*9,a=d/W.p,b=d/W.s;
  s+=`<path d="M${X0} ${Y0}L${x} ${y}" stroke="${C0[i]}" stroke-width="2" stroke-dasharray="4 6"/><g pointer-events="none" transform="translate(${x} ${y})"><g transform="translate(${q} ${-q*.4})"><path d="M-16 -2L0 -18L16 -2V16H-16Z" fill="#fff" stroke="${C0[i]}" stroke-width="4" stroke-linejoin="round"/><text y="12" text-anchor="middle" style="fill:${C0[i]};font-size:17px;font-weight:900">${N[i]}</text></g></g>`+tx(x,y+36,`${Math.round(d)}km`,'style="font-size:14px"');
  $('qh'+i).setAttribute('cx',x);$('qh'+i).setAttribute('cy',y);
  const cy=92+i*112,H=40;g+=`<rect x="60" y="${cy-H}" width="436" height="${H*2}" fill="#fff" stroke="#b9cbd5"/>`;
  const A=Math.min(a,M.t),B=Math.min(b,M.t);if(M.t>a)g+=`<rect x="${gx(A)}" y="${cy-H}" width="${gx(B)-gx(A)}" height="${H*2}" fill="${CP}" opacity=".13"/>`;if(M.t>b)g+=`<rect x="${gx(b)}" y="${cy-H}" width="${gx(M.t)-gx(b)}" height="${H*2}" fill="${CS}" opacity=".09"/>`;
  let w='';for(let t=0;t<=M.t;t+=.12)w+=(t?'L':'M')+gx(t).toFixed(1)+' '+(cy-wig(t,d)*34).toFixed(1);g+=`<path d="${w||'M60 '+cy}" fill="none" stroke="${C0[i]}" stroke-width="1.8" stroke-linejoin="round"/>`;
  if(M.t>a)g+=`<path d="M${gx(a)} ${cy-H}V${cy+H}" stroke="${CP}" stroke-width="3"/>`;if(M.t>b)g+=`<path d="M${gx(b)} ${cy-H}V${cy+H}" stroke="${CS}" stroke-width="3"/>`+(gx(b)-gx(a)>70?tx((gx(a)+gx(b))/2,cy-H+15,'初期微動','style="font-size:13px"'):'')+(496-gx(b)>70&&M.t>b+9?tx(gx(b)+32,cy-H+15,'主要動','style="font-size:13px"'):'');
  g+=`<text x="30" y="${cy+3}" text-anchor="middle" style="fill:${C0[i]};font-size:24px;font-weight:900">${N[i]}</text>`+tx(30,cy+22,`${Math.round(d)}km`,'style="font-size:12px"')});
 $('qs').innerHTML=s;
 $('q2').innerHTML=`<rect width="520" height="430" rx="18" fill="#f3f8fa"/>${tx(16,28,'地震計の記録','','start')}${g}<path d="M${gx(M.t)} 46V356" stroke="${DK}" stroke-width="2" stroke-dasharray="3 4"/>`+[0,10,20,30,40,50,60].map(t=>`<path d="M${gx(t)} 356v7" stroke="${DK}" stroke-width="2"/>`+tx(gx(t),380,t,'style="font-size:14px"')).join('')+tx(278,408,'地震が発生してからの時間（秒）','style="font-size:15px"');
 put('qtb','<tr><th>地点</th><th>震源からの距離</th><th>P波が着く</th><th>S波が着く</th><th>初期微動継続時間</th></tr>'+M.P.map((p,i)=>{const d=dist(p);return`<tr><th style="color:${C0[i]}">${N[i]}</th><td>${Math.round(d)}km</td><td>${f1(d/EQ.p)}秒後</td><td>${f1(d/EQ.s)}秒後</td><td><b>${f1(d/EQ.s-d/EQ.p)}秒</b></td></tr>`}).join(''));
 setv('qt',M.t,M.play);$('qto').textContent=`${f1(M.t)}秒`;$('qplay').textContent=M.play?'止める':M.t>=TM?'もう一度起こす':'動かす';
 $('qpo').textContent=EQ.p+' km/秒';$('qso').textContent=EQ.s+' km/秒'};
$('qplay').onclick=()=>{if(M.t>=TM)M.t=0;M.play=!M.play;M.key=''};$('qre').onclick=()=>{M.t=0;setv('qt',0,1);M.play=true;M.key=''};
inp('qt',v=>{M.play=false;M.t=v;M.key=''});inp('qp',v=>EQ.p=v,g0.live('p'));inp('qsp',v=>EQ.s=v,g0.live('s'));
const v=$('q1');v.addEventListener('pointerdown',e=>{const g=e.target.closest('[data-i]');if(!g)return;e.preventDefault();M.drag=+g.dataset.i;v.setPointerCapture(e.pointerId)});
v.addEventListener('pointermove',e=>{if(M.drag<0)return;const p=svgPt(v,e);let a=[(clamp(p.x,26,494)-X0)/K,(Y0-clamp(p.y,46,388))/K];const d=dist(a);if(d<18)a=a.map(c=>c*18/(d||1));M.P[M.drag]=a;M.key=''});
const up=()=>M.drag=-1;v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
animate(v,step);
addEventListener('hashchange',()=>{if(location.hash==='#quake'){M.t=0;M.play=false;M.key='';setv('qt',0,1);step(0)}});
parts.quake={get:()=>({P:M.P.map(p=>[...p]),vp:EQ.p,vs:EQ.s}),start:d=>{if(d){M.P=d.P;EQ.p=d.vp;EQ.s=d.vs}M.t=0;M.play=false;M.key='';g0.clear();setv('qt',0,1);setv('qp',EQ.p,1);setv('qsp',EQ.s,1);step(0)}};
}

/* ---- 2. 距離と時間のグラフ・緊急地震速報 ---- */
{
$('g1').innerHTML='<g id="g1g"></g><rect width="520" height="430" fill="transparent"/>'; // 指の下の部品を作り直さないよう、操作用の面を分ける
const M={d:120,sd:120,key:''},g1=glide(),gx=d=>66+d/200*430,gy=t=>372-t/70*322,SE=24,PR=4; // SE：震源に近い地震計までの距離、PR：速報を出すまでの時間
const step=dt=>{M.sd=ease(M.sd,M.d,dt,14);const gk=g1.step({p:EQ.p,s:EQ.s},dt);W=g1.V;const k=[M.sd.toFixed(2),M.sd%1===0,gk].join();if(k===M.key)return;M.key=k;const d=M.sd,a=d/W.p,b=d/W.s;
 let o=`<rect width="520" height="430" rx="18" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>${tx(66,28,'地震が発生してからの時間（秒）','style="font-size:15px"','start')}`;
 for(let t=0;t<=70;t+=10)o+=`<path d="M66 ${gy(t)}H496" stroke="#dbe5ea" stroke-width="1.5"/>`+tx(54,gy(t)+5,t,'style="font-size:14px"','end');for(let x=0;x<=200;x+=20)o+=`<path d="M${gx(x)} 372V50" stroke="#dbe5ea" stroke-width="1.5"/>`+(x%40?'':tx(gx(x),393,x,'style="font-size:14px"'));
 o+=`<path d="M66 50V372H496" fill="none" stroke="${DK}" stroke-width="3"/>${tx(496,418,'震源からの距離（km）','style="font-size:15px"','end')}`;
 for(const[v,c,n]of[[W.p,CP,'P波'],[W.s,CS,'S波']])o+=`<path d="M66 372L${gx(200)} ${gy(200/v)}" stroke="${c}" stroke-width="5"/><text x="${gx(176)}" y="${gy(176/v)+(n==='P波'?30:-14)}" text-anchor="middle" style="fill:${c};font-size:20px;font-weight:900">${n}</text>`;
 const x=gx(d);o+=`<path d="M${x} 372V50" stroke="${DK}" stroke-width="2" stroke-dasharray="5 5"/><path d="M${x} ${gy(a)}V${gy(b)}" stroke="#f0a400" stroke-width="10"/>`;
 for(const[t,c]of[[a,CP],[b,CS]])o+=`<circle cx="${x}" cy="${gy(t)}" r="8" fill="#fff" stroke="${c}" stroke-width="5"/>`;
 o+=`<rect x="80" y="62" width="184" height="60" rx="12" fill="#fff6dc" stroke="#f0a400" stroke-width="3"/>`+tx(172,84,'初期微動継続時間','style="font-size:15px"')+tx(172,110,f1(b-a)+'秒','style="font-size:23px;font-weight:900"')+`<circle cx="${x}" cy="372" r="13" fill="${DK}"/><path d="M${x-5} 367l-4 5l4 5M${x+5} 367l4 5l-4 5" fill="none" stroke="#fff" stroke-width="2.5"/>`;
 $('g1g').innerHTML=o;
 // 緊急地震速報
 const al=SE/W.p+PR,m=b-al,TX=t=>70+t/70*420,ok=m>.5;let g=`<rect width="520" height="430" rx="18" fill="#f3f8fa"/>${tx(16,28,'緊急地震速報のしくみ','','start')}`;
 const row=(y,n,s)=>tx(18,y-44,n,'style="font-size:15px"','start')+`<path d="M70 ${y}H490" stroke="#b9cbd5" stroke-width="10" stroke-linecap="round"/>`+s,pin=(t,y,c,n,l,u=1)=>`<circle cx="${TX(t)}" cy="${y}" r="10" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${TX(t)}" y="${y+(u?30:-17)}" text-anchor="middle" style="fill:${c};font-size:14px;font-weight:900">${n} ${f1(l)}秒</text>`;
 g+=row(106,`震源から${SE}kmの地震計`,pin(SE/W.p,106,CP,'P波',SE/W.p));
 g+=`<path d="M${TX(al)} 150V318" stroke="#b36b00" stroke-width="3" stroke-dasharray="6 5"/><rect x="${TX(al)-20}" y="156" width="150" height="34" rx="17" fill="#f0a400"/><text x="${TX(al)+55}" y="179" text-anchor="middle" style="fill:#3a2500;font-size:16px;font-weight:900">速報 ${f1(al)}秒</text>`;
 g+=row(262,`あなたの場所（${Math.round(d)}km）`,(ok?`<path d="M${TX(al)} 262H${TX(Math.min(b,70))}" stroke="#12a594" stroke-width="14"/>`:'')+pin(a,262,CP,'P波',a,0)+pin(Math.min(b,69),262,CS,'S波',b));
 g+=`<rect x="60" y="326" width="400" height="52" rx="14" fill="${ok?'#d9f3ee':'#fde3e6'}"/>`+tx(260,359,ok?`速報から大きなゆれまで 約${f1(m)}秒`:'速報が、大きなゆれに間に合いません','style="font-size:20px;font-weight:900"')+[0,10,20,30,40,50,60,70].map(t=>tx(TX(t),406,t,'style="font-size:13px"')).join('')+tx(508,423,'秒','style="font-size:13px"','end');
 $('g2').innerHTML=g;
 cells('gcell',[['P波が着く',f1(a)+'秒後'],['S波が着く',f1(b)+'秒後'],['初期微動継続時間',f1(b-a)+'秒']]);
 put('eqsay',`${Math.round(d)} ÷ ${EQ.p} ＝ ${f1(a)}秒、${Math.round(d)} ÷ ${EQ.s} ＝ ${f1(b)}秒。その差が初期微動継続時間で、<b>震源からの距離に比例</b>します。`);
 setv('gd',d);$('gdo').textContent=Math.round(d)+' km';$('gpo').textContent=EQ.p+' km/秒';$('gso').textContent=EQ.s+' km/秒';press($('gb1'),Math.abs(d-60)<1);press($('gb2'),Math.abs(d-120)<1);press($('gb3'),Math.abs(d-180)<1)};
inp('gd',v=>{M.d=M.sd=v});inp('gp',v=>EQ.p=v,g1.live('p'));inp('gs1',v=>EQ.s=v,g1.live('s'));[60,120,180].forEach((v,i)=>$('gb'+(i+1)).onclick=()=>M.d=v);
let on=false;const v=$('g1'),mv=e=>M.d=M.sd=Math.round(clamp((svgPt(v,e).x-66)/430*200,10,200));v.addEventListener('pointerdown',e=>{on=true;v.setPointerCapture(e.pointerId);mv(e)});v.addEventListener('pointermove',e=>{if(on)mv(e)});const up=()=>on=false;v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
animate(v,dt=>{if(+$('gp').value!==EQ.p)setv('gp',EQ.p);if(+$('gs1').value!==EQ.s)setv('gs1',EQ.s);step(dt)});
parts.eqgraph={get:()=>({d:M.d,vp:EQ.p,vs:EQ.s}),start:d=>{if(d){M.d=M.sd=d.d;EQ.p=d.vp;EQ.s=d.vs}g1.clear();M.key='';setv('gd',M.d,1);setv('gp',EQ.p,1);setv('gs1',EQ.s,1);step(0)}};
}

/* ---- 3. 波のちがい ---- */
{
const M={t:0,play:false,a:13,key:''},CO=23,RO=7,X0=34,G=20,Y0=150,GY=27,HX=470,T=8.4,V={p:150,s:75};
const u=(x,t,v)=>{const z=x-(v*t-60);return Math.exp(-(((z+10)/62)**2))*Math.sin(z/17)};
const draw=(id,ty)=>{const v=V[ty],c=ty==='p'?CP:CS,at=(i,j)=>{const x=X0+i*G,d=u(x,M.t,v)*M.sa;return ty==='p'?[x+d*.85,Y0+j*GY]:[x,Y0+j*GY+d]};
 let o=`<rect width="520" height="430" rx="18" fill="#f3f8fa"/>${tx(16,28,ty==='p'?'P波（はやい）':'S波（おそい）','style="font-size:20px;font-weight:900;fill:'+c+'"','start')}`;
 for(let i=0;i<CO;i++){let p='';for(let j=0;j<RO;j++)p+=(j?'L':'M')+at(i,j).map(n=>n.toFixed(1)).join(' ');o+=`<path d="${p}" stroke="#b98a55" stroke-width="2.5" fill="none" opacity=".7"/>`}
 for(let j=0;j<RO;j++){let p='';for(let i=0;i<CO;i++)p+=(i?'L':'M')+at(i,j).map(n=>n.toFixed(1)).join(' ');o+=`<path d="${p}" stroke="#b98a55" stroke-width="1.5" fill="none" opacity=".45"/>`}
 for(let i=0;i<CO;i++)for(let j=0;j<RO;j++){const q=at(i,j);o+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4" fill="#8a5f2e"/>`}
 const m=at(12,3),mx=X0+12*G,my=Y0+3*GY,L=M.sa+12;o+=`<path d="${ty==='p'?`M${mx-L} ${my}H${mx+L}m-7 -6l7 6l-7 6M${mx-L+7} ${my-6}l-7 6l7 6`:`M${mx} ${my-L}V${my+L}m-6 -7l6 7l6 -7M${mx-6} ${my-L+7}l6 -7l6 7`}" fill="none" stroke="${DK}" stroke-width="3" opacity=".75"/><circle cx="${m[0]}" cy="${m[1]}" r="9" fill="#ffd21f" stroke="${DK}" stroke-width="3"/>`;
 const h=at(21,0),ar=v*M.t-60>X0+21*G-30,k=h[0]-(X0+21*G),ky=h[1]-Y0;o+=`<g transform="translate(${HX-16+k} ${Y0-10+ky})"><path d="M-22 0V-30L0 -50L22 -30V0Z" fill="#fff" stroke="${DK}" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-18" width="14" height="18" fill="${DK}"/></g>`;
 o+=`<path d="M90 366H410m-14 -10l14 10l-14 10" fill="none" stroke="${c}" stroke-width="5"/>`+tx(250,396,'波の進む向き')+(ar?`<rect x="300" y="56" width="104" height="32" rx="16" fill="${c}"/><text x="352" y="78" text-anchor="middle" style="fill:#fff">到達！</text>`:'');
 $(id).innerHTML=o};
const step=dt=>{if(M.play){M.t+=dt;if(M.t>T)M.t=0}M.sa=ease(M.sa??M.a,M.ra??M.a,dt,14);const k=[M.t.toFixed(3),M.t%1===0,M.sa.toFixed(3),M.sa%1===0,M.a,M.play].join();if(k===M.key)return;M.key=k;draw('w1','p');draw('w2','s');$('wplay').textContent=M.play?'止める':'動かす';$('wre').textContent=M.t>0?'もう一度ゆらす':'ゆらす';setv('wvt',M.t,M.play);$('wvto').textContent=`${M.t.toFixed(1)}秒`;$('wao').textContent=M.a<10?'小さい':M.a<15?'ふつう':'大きい'};
$('wplay').onclick=()=>{M.play=!M.play;M.key=''};$('wre').onclick=()=>{M.t=0;setv('wvt',0,1);M.play=true;M.key=''};inp('wvt',v=>{M.play=false;M.t=v;M.key=''});inp('wa',v=>{M.a=v},v=>M.ra=v);
animate($('w1'),step);
// ほかのページから来たときも、0秒から始める
addEventListener('hashchange',()=>{if(location.hash==='#pswave'){M.t=0;M.play=false;M.key='';setv('wvt',0,1);step(0)}});
parts.pswave={get:()=>({a:M.a}),start:d=>{if(d)M.a=d.a;M.t=0;M.play=false;M.key='';setv('wa',M.a,1);setv('wvt',0,1);step(0)}};
}
