// 数学：一次関数
{ // ほかの単元と名前が重ならないように、全体を囲む
const L1C='#1373a8',L2C='#1b7a4b',SLC='#c85a00',ITC='#7433c9',PTC='#cf2438';
// 分数は [分子, 分母] で正確に計算する
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),Q=(p,q=1)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;return[p/g,q/g]},hf=v=>Q(Math.round(v*2),2);
const qa=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),qs=(x,y)=>qa(x,[-y[0],y[1]]),qm=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),qd=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),qv=x=>x[0]/x[1];
const XV='<i class="v">x</i>',YV='<i class="v">y</i>';
// ページの文章に出す数と式
const qh=r=>{const s=r[0]<0?'−':'',m=Math.abs(r[0]);return s+(r[1]===1?m:`<span class="fr"><i>${m}</i><i>${r[1]}</i></span>`)},qp=r=>r[0]<0?`(${qh(r)})`:qh(r),nh=v=>v<0?'−'+-v:''+v;
const tx=a=>a[0]===0?'':(a[1]===1&&Math.abs(a[0])===1?(a[0]<0?'−':''):qh(a))+XV,tb=(b,first)=>b[0]===0?(first?'0':''):first?qh(b):(b[0]<0?' − ':' ＋ ')+qh([Math.abs(b[0]),b[1]]),rhs=(a,b)=>tx(a)+tb(b,!a[0]),eqL=(a,b)=>`${YV} ＝ ${rhs(a,b)}`;
// 方眼。1マス36、原点は (310, 225)、x は −8〜8、y は −6〜6
const gx=x=>310+x*36,gy=y=>225-y*36;
const plane=()=>{let d='',t='';for(let i=-8;i<=8;i++)d+=`M${gx(i)} ${gy(6)}V${gy(-6)}`;for(let i=-6;i<=6;i++)d+=`M${gx(-8)} ${gy(i)}H${gx(8)}`;for(const i of[-6,-4,-2,2,4,6]){t+=oT(gx(i),gy(0)+20,nh(i),'#55697a',14);if(Math.abs(i)<6)t+=oT(gx(0)-8,gy(i)+5,nh(i),'#55697a',14,'end')}
 return cardW()+`<path d="${d}" stroke="#d6e2e8" stroke-width="1.3"/><path d="M${gx(-8)-8} ${gy(0)}H${gx(8)+8}M${gx(0)} ${gy(-6)+6}V${gy(6)-6}" stroke="${INK}" stroke-width="2.5"/>`+t+oT(gx(0)-9,gy(0)+19,'O','#55697a',14,'end')+`<text x="${gx(8)+4}" y="${gy(0)-9}" text-anchor="end" class="dk v" style="font-size:20px">x</text><text x="${gx(0)+10}" y="${gy(6)+14}" class="dk v" style="font-size:20px">y</text>`};
const span=(a,b,X=8.2,Y=6.1)=>{if(Math.abs(a)<1e-9)return Math.abs(b)<=Y?[-X,X]:null;const p=(-Y-b)/a,q=(Y-b)/a,l=Math.max(-X,Math.min(p,q)),r=Math.min(X,Math.max(p,q));return l<r?[l,r]:null};
const lnG=(a,b,c,w=5,x='')=>{const s=span(a,b);return s?`<path d="M${gx(s[0]).toFixed(1)} ${gy(a*s[0]+b).toFixed(1)}L${gx(s[1]).toFixed(1)} ${gy(a*s[1]+b).toFixed(1)}" stroke="${c}" stroke-width="${w}" ${x}/>`:''};
const dotG=(x,y,c,r=11)=>`<circle cx="${gx(x).toFixed(1)}" cy="${gy(y).toFixed(1)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="5"/>`,ptT=(x,y,c)=>{const l=x>4;return oT(gx(x)+(l?-18:18),gy(y)-14,`(${nh(x)}, ${nh(y)})`,c,18,l?'end':'start')};
const bar5=(x1,y1,x2,y2,c,w=6)=>`<path d="M${gx(x1).toFixed(1)} ${gy(y1).toFixed(1)}L${gx(x2).toFixed(1)} ${gy(y2).toFixed(1)}" stroke="${c}" stroke-width="${w}"/>`;
const hits=(id,a)=>$(id).innerHTML='<g></g>'+a.map(h=>hitC(h,30)).join(''),paint=(id,s)=>$(id).firstChild.innerHTML=s;

/* ---- 1. 一次関数とは（水そう） ---- */
{
const M={a:3,c:6,m:0,play:false,key:''},TX=6,H=h=>372-h*9.6,X=t=>64+t*70,Y=h=>372-h*9.6;
const step=dt=>{if(M.play){M.m+=dt*.9;if(M.m>=TX){M.m=TX;M.play=false}}const k=[M.a,M.c,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;const h=M.c+M.a*M.m,n=Math.floor(M.m+1e-6);
 let o=card('水そうに水を入れる');o+=`<path d="M60 64H262V84" fill="none" stroke="#7d8f9a" stroke-width="20" stroke-linejoin="round"/>`+(M.play?`<rect x="255" y="84" width="14" height="${H(h)-84}" fill="#7fc4ea"/>`:'');
 o+=`<rect x="130" y="${H(M.c)}" width="260" height="${372-H(M.c)}" fill="#cdb5f0"/>`;for(let i=0;i<M.m-1e-6;i++){const e=Math.min(i+1,M.m);o+=`<rect x="130" y="${H(M.c+M.a*e)}" width="260" height="${M.a*(e-i)*9.6}" fill="${i%2?'#ffd9b0':'#ffc587'}"/>`}
 for(let i=1;i<=n;i++)if(M.a>1)o+=dkT(260,H(M.c+M.a*(i-.5))+5,`＋${M.a}`,Math.min(16,M.a*8),'middle','font-weight:900');if(M.c)o+=dkT(260,H(M.c/2)+5,`最初の ${M.c}cm`,Math.min(17,M.c*9),'middle','font-weight:900');
 o+=`<path d="M130 100V372H390V100" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M108 372V${H(h).toFixed(1)}M100 372h16M100 ${H(h).toFixed(1)}h16" stroke="${INK}" stroke-width="2.5"/>`+oT(96,(372+H(h))/2+6,`${n1(h)}cm`,INK,19,'end')+dkT(504,66,`${n1(M.m)}分後`,26,'end','font-weight:900')+dkT(260,408,`1分に ${M.a}cm ずつふえる`,17);$('la1').innerHTML=o;
 let g=card('グラフにすると','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let i=1;i<=6;i++)g+=`<path d="M${X(i)} 62V372M64 ${Y(i*5)}H492" stroke="#dbe5ea" stroke-width="1.4"/>`+dkT(X(i),393,i,15)+dkT(54,Y(i*5)+5,i*5,15,'end');
 for(let i=0;i<n;i++){const y0=M.c+M.a*i;g+=`<path d="M${X(i)} ${Y(y0)}H${X(i+1)}" stroke="#8a9aa3" stroke-width="2" stroke-dasharray="5 5"/><path d="M${X(i+1)} ${Y(y0)}V${Y(y0+M.a)}" stroke="${SLC}" stroke-width="6"/>`}
 g+=`<path d="M64 56V372H498" fill="none" stroke="${INK}" stroke-width="3"/>`+(M.c?`<path d="M64 372V${Y(M.c)}" stroke="${ITC}" stroke-width="9"/>`:'')+`<path d="M64 ${Y(M.c)}L${X(M.m).toFixed(1)} ${Y(h).toFixed(1)}" stroke="${L1C}" stroke-width="5"/><circle cx="${X(M.m).toFixed(1)}" cy="${Y(h).toFixed(1)}" r="9" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`+dkT(60,50,'水の深さ y（cm）',14,'start')+dkT(498,414,'時間 x（分）',14,'end');$('la2').innerHTML=g;
 $('laeq').innerHTML=`${YV} ＝ <span style="color:${SLC}">${M.a===1?'':M.a}${XV}</span>${M.c?` ＋ <span style="color:${ITC}">${M.c}</span>`:''}`;$('lago').textContent=M.m>=TX?'もう一度はじめから':M.play?'止める':M.m>0?'続きを入れる':'水を入れる';
 $('lat').innerHTML=`<tr><th>${XV}（分）</th>${[0,1,2,3,4,5,6].map(i=>`<td>${i}</td>`).join('')}</tr><tr><th>${YV}（cm）</th>${[0,1,2,3,4,5,6].map(i=>`<td>${i<=M.m+1e-6?M.c+M.a*i:''}</td>`).join('')}</tr>`;
 $('laao').textContent=M.a+'cm';$('laco').textContent=M.c+'cm';setv('laa',M.a);setv('lac',M.c);setv('lam',M.m/TX*100,M.play);$('lamo').textContent=n1(M.m)+'分';
 put('lasay',M.c?`深さは「<b style="color:light-dark(${SLC},#ff9a3d)">1分にふえる量 × 時間</b>」と「<b style="color:light-dark(${ITC},#b98aff)">最初の深さ</b>」の合計です。このように ${YV} ＝ <i class="v">ax</i> ＋ <i class="v">b</i> と表せるとき、${YV}は${XV}の<b>一次関数</b>です。`:`最初の水が0なら、${YV}は${XV}に<b>比例</b>します。比例は、一次関数の特別な場合です。`)};
$('lago').onclick=()=>{if(M.m>=TX)M.m=0;M.play=!M.play;M.key=''};inp('laa',v=>M.a=v);inp('lac',v=>M.c=v);inp('lam',v=>{M.play=false;M.m=Math.round(v/100*TX*10)/10;M.key=''});
animate($('la1'),step);
parts.tank={get:()=>({rate:M.a,first:M.c,m:M.play?0:M.m}),start:d=>{if(d){M.a=d.rate;M.c=d.first;M.m=d.m}M.play=false;M.key='';setv('laa',M.a,1);setv('lac',M.c,1);setv('lam',M.m/TX*100,1);step(0)}};
}

/* ---- 2. 傾きと切片 ---- */
{
const M={a:1,c:1,sa:1,sc:1,old:null,s:2,key:''};hits('lb1',['lbh1','lbh2']);
const step=dt=>{M.sa=ease(M.sa,M.a,dt,16);M.sc=ease(M.sc,M.c,dt,16);const k=[M.sa.toFixed(3),M.sc.toFixed(3),M.a,M.c,M.old].join();if(k===M.key)return;M.key=k;const a=M.sa,c=M.sc;if(Math.abs(M.a*M.s+M.c)>6)M.s=-M.s;
 let o=plane()+(M.old?lnG(...M.old,'#8a9aa3',4,'stroke-dasharray="9 8"'):'');const r=Number.isInteger(M.a)?1:2,up=M.a*r;o+=lnG(a,c,L1C,6)+(c?bar5(0,0,0,c,ITC,8):'');if(Math.abs(c+a*r)<=6.1){o+=bar5(0,c,r,c,'#7d8f9a',5)+bar5(r,c,r,c+a*r,SLC,7)+oT(gx(0)+(r>1?14:8),gy(c)+(M.a>=0?(Math.abs(c)<.5?40:24):-12),`右へ${r}`,'#55697a',16,'start')+(M.a?oT(gx(r)+10,gy(c+a*r/2)+6,`${up>0?'上':'下'}へ${Math.abs(up)}`,SLC,18,'start'):'')}
 o+=dotG(M.s,a*M.s+c,SLC,12)+dotG(0,c,ITC,12)+oT(gx(0)-20,gy(c)+(Math.abs(c%2)<.01?-12:6),`切片 ${nh(M.c)}`,ITC,18,'end');paint('lb1',o);setC('lbh1',gx(M.s),gy(M.a*M.s+M.c));setC('lbh2',gx(0),gy(M.c));
 $('lbeq').innerHTML=`${YV} ＝ ${M.a?`<span style="color:${SLC}">${tx(hf(M.a)).replace(XV,'')}</span>${XV}`:''}${M.c||!M.a?`${M.a?(M.c<0?' − ':' ＋ '):''}<span style="color:${ITC}">${M.a?Math.abs(M.c):nh(M.c)}</span>`:''}`;
 $('lbao').innerHTML=qh(hf(M.a));$('lbco').textContent=nh(M.c);setv('lba',M.a);setv('lbc',M.c);$('lbk').textContent=M.old?'残した直線を消す':'今の直線を残してくらべる';
 put('lbsay',M.old&&M.old[0]===M.a&&M.old[1]!==M.c?'傾きが同じ2本の直線は、<b>平行</b>です。':M.old&&M.old[1]===M.c&&M.old[0]!==M.a?'切片が同じなので、どちらの直線も<b>同じ点</b>を通ります。':M.a===0?`傾きが0なので、${XV}軸に<b>平行</b>な直線です。`:`<b>傾き</b>は、右へ1進むとどれだけ上下するか。${M.a>0?'正の数なので<b>右上がり</b>':'負の数なので<b>右下がり</b>'}です。<b>切片</b>は、${YV}軸と交わる所です。`)};
inp('lba',v=>M.a=v);inp('lbc',v=>M.c=v);$('lbk').onclick=()=>M.old=M.old?null:[M.a,M.c];
dragOn('lb1','lbh1',p=>{const y=clamp((225-p.y)/36,-6,6);M.a=clamp(Math.round((y-M.c)/M.s*2)/2,-3,3)||0;setv('lba',M.a,1)});dragOn('lb1','lbh2',p=>{M.c=clamp(Math.round((225-p.y)/36),-5,5)||0;setv('lbc',M.c,1)});
animate($('lb1'),step);
parts.linear={get:()=>({slope:M.a,cut:M.c,old:M.old}),start:d=>{if(d){M.a=d.slope;M.c=d.cut;M.old=d.old}M.sa=M.a;M.sc=M.c;M.s=2;M.key='';setv('lba',M.a,1);setv('lbc',M.c,1);step(0)}};
}

/* ---- 3. 変化の割合 ---- */
{
const M={a:2,c:1,p:-1,q:2,key:''};hits('lc1',['lch1','lch2']);
const okx=x=>Number.isInteger(x)&&Math.abs(x)<=7&&Math.abs(M.a*x+M.c)<=6&&Number.isInteger(M.a*x),xs=()=>{const o=[];for(let i=-7;i<=7;i++)if(okx(i))o.push(i);return o},nearX=(v,no)=>xs().filter(x=>x!==no).reduce((m,x)=>Math.abs(x-v)<Math.abs(m-v)?x:m,99);
const fix=()=>{M.p=nearX(M.p,null);M.q=nearX(M.q,M.p)};
const step=()=>{const k=[M.a,M.p,M.q].join();if(k===M.key)return;M.key=k;const l=Math.min(M.p,M.q),r=Math.max(M.p,M.q),f=x=>M.a*x+M.c,dx=r-l,dy=f(r)-f(l);
 let o=plane()+lnG(M.a,M.c,L1C,6)+bar5(l,f(l),r,f(l),'#2c7fb8',7)+(dy?bar5(r,f(l),r,f(r),SLC,7):'')+dotG(l,f(l),PTC)+dotG(r,f(r),PTC);const tl=`${dx}ふえる`;o+=oT((gx(l)+gx(r))/2,gy(f(l))+(dy>=0?27:-14),tl,'#1a5f8c',18)+(dy?oT(gx(r)+12,gy((f(l)+f(r))/2)+6,`${Math.abs(dy)}${dy>0?'ふえる':'へる'}`,SLC,18,'start'):'');paint('lc1',o);setC('lch1',gx(M.p),gy(f(M.p)));setC('lch2',gx(M.q),gy(f(M.q)));
 $('lceq').innerHTML=eqL(hf(M.a),Q(M.c));$('lcao').innerHTML=qh(hf(M.a));setv('lca',M.a);
 cells('lccell',[[XV+'の増加量',dx],[YV+'の増加量',qh(hf(dy))],['変化の割合',`${qp(hf(dy))} ÷ ${dx} ＝ <span style="color:light-dark(${SLC},#ff9a3d)">${qh(hf(M.a))}</span>`]]);
 put('lcsay',`2つの点をどこに動かしても、変化の割合は<b>いつも ${qh(hf(M.a))}</b>。一次関数では、変化の割合は<b>傾き <i class="v">a</i> と同じ</b>です。`)};
inp('lca',v=>{M.a=v;fix()});dragOn('lc1','lch1',p=>M.p=nearX((p.x-310)/36,M.q));dragOn('lc1','lch2',p=>M.q=nearX((p.x-310)/36,M.p));
animate($('lc1'),step);
parts.rate={get:()=>({slope:M.a,p:M.p,q:M.q}),start:d=>{if(d){M.a=d.slope;M.p=d.p;M.q=d.q}M.key='';setv('lca',M.a,1);step(0)}};
}

/* ---- 4. 変域 ---- */
{
const M={a:1,c:1,p:-2,q:3,key:''};hits('ld1',['ldh1','ldh2']);const f=x=>M.a*x+M.c,ok=x=>Math.abs(x)<=7&&Math.abs(f(x))<=6;
const lim=(v,a,b)=>{let m=null;for(let x=Math.max(-7,a);x<=Math.min(7,b);x++)if(ok(x)&&(m===null||Math.abs(x-v)<Math.abs(m-v)))m=x;return m};
const fix=()=>{M.p=lim(M.p,-7,M.q-1)??lim(M.p,-7,6);M.q=lim(M.q,M.p+1,7)??M.q;if(M.q<=M.p||!ok(M.q)){M.p=lim(0,-7,6);M.q=lim(M.p+1,M.p+1,7);if(M.q===null){M.q=M.p;M.p=lim(M.q-1,-7,M.q-1)}}};
const le=' ≦ ',step=()=>{const k=[M.a,M.c,M.p,M.q].join();if(k===M.key)return;M.key=k;const lo=Math.min(f(M.p),f(M.q)),hi=Math.max(f(M.p),f(M.q)),R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity=".16"/>`;
 let o=plane()+R(gx(M.p),gy(6),gx(M.q)-gx(M.p),432,SLC)+R(gx(-8),gy(hi),576,gy(lo)-gy(hi),ITC)+lnG(M.a,M.c,'#8fb9d0',4)+bar5(M.p,f(M.p),M.q,f(M.q),L1C,8)+bar5(M.p,0,M.q,0,SLC,9)+bar5(0,lo,0,hi,ITC,9);
 for(const x of[M.p,M.q])o+=dsh(gx(x),gy(0),gx(x),gy(f(x)),SLC,2)+dsh(gx(0),gy(f(x)),gx(x),gy(f(x)),ITC,2);o+=dotG(M.p,f(M.p),PTC)+dotG(M.q,f(M.q),PTC);paint('ld1',o);setC('ldh1',gx(M.p),gy(f(M.p)));setC('ldh2',gx(M.q),gy(f(M.q)));
 const A=hf(M.a),C=Q(M.c);$('ldeq').innerHTML=eqL(A,C);$('ldr').innerHTML=`<span style="color:${SLC}">${nh(M.p)}${le}${XV}${le}${nh(M.q)}</span> のとき<br><span style="color:${ITC}">${qh(hf(lo))}${le}${YV}${le}${qh(hf(hi))}</span>`;$('ldao').innerHTML=qh(A);$('ldco').textContent=nh(M.c);setv('lda',M.a);setv('ldc',M.c);
 put('ldsay',M.a>0?`両はしの点の ${YV} の値を調べます。右上がりなら、<b>左はしが最小、右はしが最大</b>です。`:M.a<0?`右下がりなら、<b>左はしが最大、右はしが最小</b>です。大小が入れかわるので、小さいほうを左に書きます。`:`傾きが0なら、${YV}はいつも同じ値です。`)};
inp('lda',v=>{M.a=v;fix()});inp('ldc',v=>{M.c=v;fix()});dragOn('ld1','ldh1',p=>M.p=lim((p.x-310)/36,-7,M.q-1)??M.p);dragOn('ld1','ldh2',p=>M.q=lim((p.x-310)/36,M.p+1,7)??M.q);
animate($('ld1'),step);
parts.domain={get:()=>({slope:M.a,cut:M.c,p:M.p,q:M.q}),start:d=>{if(d){M.a=d.slope;M.c=d.cut;M.p=d.p;M.q=d.q}M.key='';setv('lda',M.a,1);setv('ldc',M.c,1);step(0)}};
}

/* ---- 5. 2点から直線の式を求める ---- */
{
const M={P:[1,1],R:[3,5],n:0,key:''};hits('le1',['leh1','leh2']);
const step=()=>{const k=[M.P,M.R,M.n].join();if(k===M.key)return;M.key=k;let[p,r]=[M.P,M.R];if(p[0]>r[0])[p,r]=[r,p];const dx=r[0]-p[0],dy=r[1]-p[1],n=M.n;let o=plane();
 if(!dx)o+=`<path d="M${gx(p[0])} ${gy(6.1)}V${gy(-6.1)}" stroke="${L1C}" stroke-width="6"/>`;
 else{const a=Q(dy,dx),c=qs(Q(p[1]),qm(a,Q(p[0]))),av=qv(a),cv=qv(c);o+=lnG(av,cv,L1C,6);if(n>0)o+=bar5(p[0],p[1],r[0],p[1],'#2c7fb8',6)+(dy?bar5(r[0],p[1],r[0],r[1],SLC,6):'')+oT((gx(p[0])+gx(r[0]))/2,gy(p[1])+(dy>=0?26:-13),dx,'#1a5f8c',19)+(dy?oT(gx(r[0])+12,gy((p[1]+r[1])/2)+7,nh(dy),SLC,19,'start'):'');if(n>1&&Math.abs(cv)<=6)o+=dotG(0,cv,ITC,9);
  const s=['',`<b>① 傾き</b>　<i class="v">a</i> ＝ ${dy<0?`(${nh(dy)})`:dy} ÷ ${dx} ＝ <b>${qh(a)}</b>`,`<b>② 切片</b>　${eqL(a,[0,1]).replace(/0$/,'')}${dy?' ＋ ':''}<i class="v">b</i> に (${nh(p[0])}, ${nh(p[1])}) を代入<br>${dy?`${nh(p[1])} ＝ ${qh(a)} × ${qp(Q(p[0]))} ＋ <i class="v">b</i>　→　`:''}<i class="v">b</i> ＝ <b>${qh(c)}</b>`,`<b>③ 式</b>　<b style="font-size:24px">${eqL(a,c)}</b>`];$('lest').innerHTML=n?s.slice(1,n+1).map(t=>`<p>${t}</p>`).join(''):'<p>この直線の式は、どう求める？</p>'}
 if(!dx)$('lest').innerHTML=`<p>${YV}軸に平行な直線です。式は <b style="font-size:24px">${XV} ＝ ${nh(p[0])}</b></p>`;
 o+=dotG(...M.P,PTC)+dotG(...M.R,PTC)+ptT(...M.P,PTC)+ptT(...M.R,PTC);paint('le1',o);setC('leh1',gx(M.P[0]),gy(M.P[1]));setC('leh2',gx(M.R[0]),gy(M.R[1]));$('len').disabled=!dx;$('len').textContent=['① 傾きを求める','② 切片を求める','③ 式にまとめる','もう一度、最初から'][n]};
const mv=(k,o)=>p=>{const v=[clamp(Math.round((p.x-310)/36),-7,7),clamp(Math.round((225-p.y)/36),-5,5)].map(x=>x||0);if(v.join()!==M[o].join())M[k]=v};dragOn('le1','leh1',mv('P','R'));dragOn('le1','leh2',mv('R','P'));
$('len').onclick=()=>M.n=(M.n+1)%4;$('lerd').onclick=()=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));let a,c,X;do{a=Q(r(-6,6),[1,1,2,3][r(0,3)]);c=r(-4,4);X=[];for(let x=-6;x<=6;x++){const y=a[0]*x/a[1]+c;if(Number.isInteger(y)&&Math.abs(y)<=5)X.push([x,y||0])}}while(!a[0]||X.length<2);const i=r(0,X.length-2);M.P=X[i];M.R=X[Math.min(X.length-1,i+r(1,3))];M.n=0};
animate($('le1'),step);
parts.twopt={get:()=>({P:[...M.P],R:[...M.R],num:M.n}),start:d=>{if(d){M.P=d.P;M.R=d.R;M.n=d.num}M.key='';step(0)}};
}

/* ---- 6. 交点と連立方程式 ---- */
{
const M={a:1,c:1,d:-1,e:5,cal:false,key:''};hits('lf1',['lfh1','lfh2']);
const step=()=>{const k=[M.a,M.c,M.d,M.e,M.cal].join();if(k===M.key)return;M.key=k;const A=hf(M.a),C=Q(M.c),D=hf(M.d),E=Q(M.e),par=M.a===M.d,same=par&&M.c===M.e,l=qs(A,D),r=qs(E,C),x=par?null:qd(r,l),y=par?null:qa(qm(A,x),C),vis=x&&Math.abs(qv(x))<=8&&Math.abs(qv(y))<=6;
 let o=plane()+lnG(M.a,M.c,L1C,6)+lnG(M.d,M.e,L2C,6,same?'stroke-dasharray="16 16"':'');if(vis)o+=dsh(gx(qv(x)),gy(qv(y)),gx(qv(x)),gy(0),PTC,3)+dsh(gx(qv(x)),gy(qv(y)),gx(0),gy(qv(y)),PTC,3)+`<circle cx="${gx(qv(x))}" cy="${gy(qv(y))}" r="12" fill="#ffd21f" stroke="${PTC}" stroke-width="5"/>`;
 o+=dotG(0,M.e,L2C,9)+dotG(0,M.c,L1C,9);for(const[a,c,t,cl]of[[M.a,M.c,'①',L1C],[M.d,M.e,'②',L2C]]){const s=span(a,c,7,5.2);if(s){const q=t==='①'?s[1]:s[0];o+=oT(gx(q)+(t==='①'?24:-24),gy(a*q+c)+(Math.abs(a)<1?-16:8),t,cl,24)}}paint('lf1',o);setC('lfh1',gx(0),gy(M.c));setC('lfh2',gx(0),gy(M.e));
 $('lfeq').innerHTML=`<span style="color:${L1C}">① ${eqL(A,C)}</span><br><span style="color:${L2C}">② ${eqL(D,E)}</span>`;$('lfr').innerHTML=par?(same?'解は無数にある':'解はない'):`${XV} ＝ <b>${qh(x)}</b>　${YV} ＝ <b>${qh(y)}</b>`;
 for(const[i,v]of[['lfa',A],['lfc',C],['lfd',D],['lfe',E]])$(i+'o').innerHTML=qh(v);setv('lfa',M.a);setv('lfc',M.c);setv('lfd',M.d);setv('lfe',M.e);press($('lfk'),M.cal);$('lfk').textContent=M.cal?'計算をかくす':'計算でも確かめる';$('lfw').hidden=!M.cal||par;if(!par)$('lfw').innerHTML=`①＝② として　${rhs(A,C)} ＝ ${rhs(D,E)}<br>${tx(l)} ＝ ${qh(r)}　→　${XV} ＝ <b>${qh(x)}</b><br>①に代入して　${YV} ＝ <b>${qh(y)}</b>`;
 put('lfsay',same?'2本の直線が<b>重なって</b>いるので、どの点も両方の式に合います。':par?'傾きが同じで<b>平行</b>なので、交わる点がありません。':`<b>交点の座標</b>は、①と②の両方の式に合います。だから、<b>連立方程式の解</b>と同じです。${vis?'':'（いまの交点は、図の外にあります）'}`)};
inp('lfa',v=>M.a=v);inp('lfc',v=>M.c=v);inp('lfd',v=>M.d=v);inp('lfe',v=>M.e=v);$('lfk').onclick=()=>M.cal=!M.cal;
dragOn('lf1','lfh1',p=>{M.c=clamp(Math.round((225-p.y)/36),-5,5)||0;setv('lfc',M.c,1)});dragOn('lf1','lfh2',p=>{M.e=clamp(Math.round((225-p.y)/36),-5,5)||0;setv('lfe',M.e,1)});
animate($('lf1'),step);
parts.cross={get:()=>({s1:M.a,c1:M.c,s2:M.d,c2:M.e,cal:M.cal}),start:d=>{if(d){M.a=d.s1;M.c=d.c1;M.d=d.s2;M.e=d.c2;M.cal=d.cal}M.key='';setv('lfa',M.a,1);setv('lfc',M.c,1);setv('lfd',M.d,1);setv('lfe',M.e,1);step(0)}};
}

/* ---- 7. 追いつく問題 ---- */
{
const VB=60,D=1200,TM=20,M={v:180,t0:6,m:0,play:false,key:''},yb=t=>Math.min(D,VB*t),ya=t=>clamp(M.v*(t-M.t0),0,D),X=t=>70+t*21,Y=d=>372-d/D*300,RX=d=>62+d/D*396;
const man=(x,y,c,s,on,m)=>{const k=on?Math.sin(m*9)*9:0;return`<g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y-24}L${x-k} ${y}M${x} ${y-24}L${x+k} ${y}"/></g><rect x="${x-11}" y="${y-54}" width="22" height="32" rx="9" fill="${c}"/><circle cx="${x}" cy="${y-66}" r="12" fill="#ffe0c2" stroke="${INK}" stroke-width="2.5"/>`+oT(x,y-86,s,c,17)};
const step=dt=>{if(M.play){M.m+=dt*1.6;if(M.m>=TM){M.m=TM;M.play=false}}const k=[M.v,M.t0,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;const t=M.m,tc=M.v*M.t0/(M.v-VB),dc=VB*tc,b=yb(t),a=ya(t),met=t>=tc-1e-6;
 let o=card('弟を、兄が追いかける');for(const[y,c]of[[210,L1C],[330,L2C]])o+=`<path d="M40 ${y}H480" stroke="#c9d5db" stroke-width="12" stroke-linecap="round"/><path d="M62 ${y-8}v16M458 ${y-8}v16" stroke="${INK}" stroke-width="3"/>`;
 if(met)o+=`<path d="M${RX(dc)} 96V350" stroke="${PTC}" stroke-width="3" stroke-dasharray="7 6"/>`+oT(RX(dc),88,'追いついた所',PTC,16);o+=man(RX(b),206,L1C,'弟',M.play&&b<D,t)+man(RX(a),326,L2C,'兄',M.play&&a>0&&a<D,t)+dkT(62,366,'家',17)+dkT(458,366,'駅',17)+dkT(260,366,'1200m',15)+dkT(504,36,`${n1(t)}分後`,24,'end','font-weight:900');
 o+=dkT(260,404,`弟 ${Math.round(b)}m　　兄 ${Math.round(a)}m`,18,'middle','font-weight:900');$('lg1').innerHTML=o;
 let g=card('時間と、家からの道のり','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let i=3;i<=18;i+=3)g+=`<path d="M${X(i)} 72V372" stroke="#dbe5ea" stroke-width="1.4"/>`+dkT(X(i),393,i,15);for(let i=300;i<=1200;i+=300)g+=`<path d="M70 ${Y(i)}H492" stroke="#dbe5ea" stroke-width="1.4"/>`+dkT(62,Y(i)+5,i,14,'end');
 const te=M.t0+D/M.v,P=(L,c,w,op)=>`<path d="M${L.map(q=>`${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" opacity="${op}"/>`,cut=(L)=>{const r=[];for(let i=0;i<L.length;i++){if(L[i][0]<=t)r.push(L[i]);else{const p=L[i-1],k=(t-p[0])/(L[i][0]-p[0]);r.push([t,p[1]+(L[i][1]-p[1])*k]);break}}return r},LB=[[0,0],[TM,D]],LA=[[0,0],[M.t0,0],[te,D],[TM+.01,D]];
 if(t>0)g+=P(cut(LB),L1C,6,1)+P(cut(LA),L2C,6,1);g+=`<path d="M70 60V372H500" fill="none" stroke="${INK}" stroke-width="3"/>`;if(met)g+=dsh(X(tc),Y(dc),X(tc),372,PTC,2.5)+dsh(X(tc),Y(dc),70,Y(dc),PTC,2.5)+`<circle cx="${X(tc)}" cy="${Y(dc)}" r="11" fill="#ffd21f" stroke="${PTC}" stroke-width="5"/>`;
 g+=`<circle cx="${X(t)}" cy="${Y(b)}" r="7" fill="${L1C}" stroke="#fff" stroke-width="2"/><circle cx="${X(t)}" cy="${Y(a)}" r="7" fill="${L2C}" stroke="#fff" stroke-width="2"/>`+dkT(20,52,'y（m）',14,'start')+dkT(500,414,'x（分）',14,'end')+(t>.5?oT(Math.min(490,X(t)+16),Y(b)+(a>b?22:-4),'弟',L1C,18)+oT(a>b?X(t)-18:Math.min(490,X(t)+16),Y(a)-6,'兄',L2C,18):'');$('lg2').innerHTML=g;
 $('lgeq').innerHTML=`<span style="color:${L1C}">弟　${YV} ＝ 60${XV}</span><br><span style="color:${L2C}">兄　${YV} ＝ ${M.v}${XV} − ${M.v*M.t0}</span>`;$('lggo').textContent=M.m>=TM?'もう一度はじめから':M.play?'止める':M.m>0?'続きを動かす':'出発する';
 $('lgvo').textContent=`分速${M.v}m`;$('lgto').textContent=`弟の${M.t0}分後`;setv('lgv',M.v);setv('lgt',M.t0);setv('lgm',t/TM*100,M.play);$('lgmo').textContent=n1(t)+'分';
 put('lgsay',met?`グラフの<b>交点</b>が、追いついた時間と場所です。60${XV} ＝ ${M.v}${XV} − ${M.v*M.t0} を解くと、${XV} ＝ <b>${n1(tc)}分</b>、${YV} ＝ <b>${Math.round(dc)}m</b>。`:`グラフの<b>傾き</b>は、<b>速さ</b>を表します。速い兄のほうが、傾きが急です。兄は${M.t0}分後に出発するので、グラフも (${M.t0}, 0) から始まります。`)};
$('lggo').onclick=()=>{if(M.m>=TM)M.m=0;M.play=!M.play;M.key=''};const z=()=>{M.m=0;M.play=false;M.key=''};inp('lgv',v=>{if(v!==M.v){M.v=v;z()}});inp('lgt',v=>{if(v!==M.t0){M.t0=v;z()}});inp('lgm',v=>{M.play=false;M.m=v/100*TM;M.key=''});
animate($('lg1'),step);
parts.chase={get:()=>({v:M.v,from:M.t0,m:M.play?0:M.m}),start:d=>{if(d){M.v=d.v;M.t0=d.from;M.m=d.m}M.play=false;M.key='';setv('lgv',M.v,1);setv('lgt',M.t0,1);setv('lgm',M.m/TM*100,1);step(0)}};
}
}
