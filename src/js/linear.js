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
const dotG=(x,y,c,r=11)=>`<circle cx="${gx(x).toFixed(1)}" cy="${gy(y).toFixed(1)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const bar5=(x1,y1,x2,y2,c,w=6)=>`<path d="M${gx(x1).toFixed(1)} ${gy(y1).toFixed(1)}L${gx(x2).toFixed(1)} ${gy(y2).toFixed(1)}" stroke="${c}" stroke-width="${w}"/>`;
const hits=(id,a)=>$(id).innerHTML='<g></g>'+a.map(h=>hitC(h,30)).join(''),paint=(id,s)=>$(id).firstChild.innerHTML=s;

// 歩く人
const man=(x,y,c,s,on,m)=>{const k=on?Math.sin(m*9)*9:0;return`<g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y-24}L${x-k} ${y}M${x} ${y-24}L${x+k} ${y}"/></g><rect x="${x-11}" y="${y-54}" width="22" height="32" rx="9" fill="${c}"/><circle cx="${x}" cy="${y-66}" r="12" fill="#ffe0c2" stroke="${INK}" stroke-width="2.5"/>`+oT(x,y-86,s,c,17)};

/* ---- 1. 一次関数とは（水そう） ---- */
{
const M={a:3,c:6,m:0,play:false,key:''},g0=glide(),TX=6,H=h=>372-h*8,X=t=>64+t*70,Y=h=>372-h*8.4;
const step=dt=>{if(M.play){M.m+=dt*.9;if(M.m>=TX){M.m=TX;M.play=false}}const gk=g0.step({a:M.a,c:M.c},dt),k=[gk,M.a,M.c,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;const va=g0.V.a,vc=g0.V.c,h=vc+va*M.m,n=Math.floor(M.m+1e-6);
 let o=card('水そうに水を入れる');o+=`<path d="M60 64H262V84" fill="none" stroke="#7d8f9a" stroke-width="20" stroke-linejoin="round"/>`+(M.play?`<rect x="255" y="84" width="14" height="${H(h)-84}" fill="#7fc4ea"/>`:'');
 o+=`<rect x="130" y="${H(vc)}" width="260" height="${372-H(vc)}" fill="#cdb5f0"/>`;for(let i=0;i<M.m-1e-6;i++){const e=Math.min(i+1,M.m);o+=`<rect x="130" y="${H(vc+va*e)}" width="260" height="${va*(e-i)*8}" fill="${i%2?'#ffd9b0':'#ffc587'}"/>`}
 for(let i=1;i<=n;i++)if(va>1)o+=dkT(260,H(vc+va*(i-.5))+5,`＋${M.a}`,Math.min(15,va*7),'middle','font-weight:900');if(vc>.3)o+=dkT(260,H(vc/2)+5,`最初の ${M.c}cm`,Math.min(17,vc*7.5),'middle','font-weight:900');
 o+=`<path d="M130 100V372H390V100" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M108 372V${H(h).toFixed(1)}M100 372h16M100 ${H(h).toFixed(1)}h16" stroke="${INK}" stroke-width="2.5"/>`+oT(96,(372+H(h))/2+6,`${n1(h)}cm`,INK,19,'end')+dkT(504,66,`${n1(M.m)}分後`,26,'end','font-weight:900')+dkT(260,408,`1分に ${M.a}cm ずつふえる`,17);$('la1').innerHTML=o;
 let g=card('グラフにすると','#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/>`;for(let i=1;i<=7;i++)g+=`<path d="${i<7?`M${X(i)} 62V372`:''}M64 ${Y(i*5)}H492" stroke="#dbe5ea" stroke-width="1.4"/>`+(i<7?dkT(X(i),393,i,15):'')+dkT(54,Y(i*5)+5,i*5,15,'end');
 for(let i=0;i<n;i++){const y0=vc+va*i;g+=`<path d="M${X(i)} ${Y(y0)}H${X(i+1)}" stroke="#8a9aa3" stroke-width="2" stroke-dasharray="5 5"/><path d="M${X(i+1)} ${Y(y0)}V${Y(y0+va)}" stroke="${SLC}" stroke-width="6"/>`}
 g+=`<path d="M64 56V372H498" fill="none" stroke="${INK}" stroke-width="3"/>`+(vc?`<path d="M64 372V${Y(vc)}" stroke="${ITC}" stroke-width="9"/>`:'')+`<path d="M64 ${Y(vc)}L${X(M.m).toFixed(1)} ${Y(h).toFixed(1)}" stroke="${L1C}" stroke-width="5"/><circle cx="${X(M.m).toFixed(1)}" cy="${Y(h).toFixed(1)}" r="9" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`+dkT(60,50,'水の深さ y（cm）',14,'start')+dkT(498,414,'時間 x（分）',14,'end');$('la2').innerHTML=g;
 $('laeq').innerHTML=`${YV} ＝ <span style="color:${SLC}">${M.a===1?'':M.a}${XV}</span>${M.c?` ＋ <span style="color:${ITC}">${M.c}</span>`:''}`;$('lago').textContent=M.m>=TX?'もう一度はじめから':M.play?'止める':M.m>0?'続きを入れる':'水を入れる';
 $('lat').innerHTML=`<tr><th>${XV}（分）</th>${[0,1,2,3,4,5,6].map(i=>`<td>${i}</td>`).join('')}</tr><tr><th>${YV}（cm）</th>${[0,1,2,3,4,5,6].map(i=>`<td>${i<=M.m+1e-6?M.c+M.a*i:''}</td>`).join('')}</tr>`;
 $('laao').textContent=M.a+'cm';$('laco').textContent=M.c+'cm';setv('laa',M.a);setv('lac',M.c);setv('lam',M.m/TX*100,M.play);$('lamo').textContent=n1(M.m)+'分';
 put('lasay',M.c?`深さは「<b style="color:light-dark(${SLC},#ff9a3d)">1分にふえる量 × 時間</b>」と「<b style="color:light-dark(${ITC},#b98aff)">最初の深さ</b>」の合計です。このように ${YV} ＝ <i class="v">ax</i> ＋ <i class="v">b</i> と表せるとき、${YV}は${XV}の<b>一次関数</b>です。`:`最初の水が0なら、${YV}は${XV}に<b>比例</b>します。比例は、一次関数の特別な場合です。`)};
$('lago').onclick=()=>{if(M.m>=TX)M.m=0;M.play=!M.play;M.key=''};inp('laa',v=>M.a=v,g0.live('a'));inp('lac',v=>M.c=v,g0.live('c'));inp('lam',v=>{M.play=false;M.m=Math.round(v/100*TX*10)/10;M.key=''});
animate($('la1'),step);
parts.tank={get:()=>({rate:M.a,first:M.c,m:M.play?0:M.m}),start:d=>{if(d){M.a=d.rate;M.c=d.first;M.m=d.m}M.play=false;g0.clear();M.key='';setv('laa',M.a,1);setv('lac',M.c,1);setv('lam',M.m/TX*100,1);step(0)}};
}

/* ---- 2. 傾きと切片 ---- */
{
const M={a:1,c:1,old:null,s:2,key:''},g=glide();hits('lb1',['lbh1','lbh2']);
const step=dt=>{const gk=g.step({a:M.a,c:M.c,r:Number.isInteger(M.a)?1:2},dt),k=[gk,M.a,M.c,M.old].join();if(k===M.key)return;M.key=k;const{a,c,r}=g.V;if(!('a'in g.R)&&Math.abs(M.a*M.s+M.c)>6)M.s=-M.s;const rr=Number.isInteger(M.a)?1:2;
 let o=plane()+(M.old?lnG(...M.old,'#8a9aa3',4,'stroke-dasharray="9 8"'):'');const up=M.a*rr;o+=lnG(a,c,L1C,6)+(c?bar5(0,0,0,c,ITC,8):'');if(Math.abs(c+a*r)<=6.1){o+=bar5(0,c,r,c,'#7d8f9a',5)+bar5(r,c,r,c+a*r,SLC,7)+oT(gx(0)+(r>1?14:8),gy(c)+(M.a>=0?(Math.abs(c)<.5?40:24):-12),`右へ${rr}`,'#55697a',16,'start')+(M.a?oT(gx(r)+10,gy(c+a*r/2)+6,`${up>0?'上':'下'}へ${Math.abs(up)}`,SLC,18,'start'):'')}
 o+=dotG(M.s,a*M.s+c,SLC,12)+dotG(0,c,ITC,12)+oT(gx(0)-20,gy(c)+6,`切片 ${nh(M.c)}`,ITC,18,'end');paint('lb1',o);setC('lbh1',gx(M.s),gy(a*M.s+c));setC('lbh2',gx(0),gy(c));
 $('lbeq').innerHTML=`${YV} ＝ ${M.a?`<span style="color:${SLC}">${tx(hf(M.a)).replace(XV,'')}</span>${XV}`:''}${M.c||!M.a?`${M.a?(M.c<0?' − ':' ＋ '):''}<span style="color:${ITC}">${M.a?Math.abs(M.c):nh(M.c)}</span>`:''}`;
 $('lbao').innerHTML=qh(hf(M.a));$('lbco').textContent=nh(M.c);setv('lba',M.a);setv('lbc',M.c);$('lbk').textContent=M.old?'残した直線を消す':'今の直線を残してくらべる';
 put('lbsay',M.old&&M.old[0]===M.a&&M.old[1]!==M.c?'傾きが同じ2本の直線は、<b>平行</b>です。':M.old&&M.old[1]===M.c&&M.old[0]!==M.a?'切片が同じなので、どちらの直線も<b>同じ点</b>を通ります。':M.a===0?`傾きが0なので、${XV}軸に<b>平行</b>な直線です。`:`<b>傾き</b>は、右へ1進むとどれだけ上下するか。${M.a>0?'正の数なので<b>右上がり</b>':'負の数なので<b>右下がり</b>'}です。<b>切片</b>は、${YV}軸と交わる所です。`)};
inp('lba',v=>M.a=v,g.live('a'));inp('lbc',v=>M.c=v,g.live('c'));$('lbk').onclick=()=>M.old=M.old?null:[M.a,M.c];
dragOn('lb1','lbh1',p=>{const y=clamp((225-p.y)/36,-6,6);const v=clamp((y-M.c)/M.s,-3,3);g.hold('a',v);M.a=Math.round(v*2)/2||0;setv('lba',v,1)},null,()=>{g.free('a');setv('lba',M.a,1)});dragOn('lb1','lbh2',p=>{const v=clamp((225-p.y)/36,-5,5);g.hold('c',v);M.c=Math.round(v)||0;setv('lbc',v,1)},null,()=>{g.free('c');setv('lbc',M.c,1)});
animate($('lb1'),step);
parts.linear={get:()=>({slope:M.a,cut:M.c,old:M.old}),start:d=>{if(d){M.a=d.slope;M.c=d.cut;M.old=d.old}g.clear();M.s=2;M.key='';setv('lba',M.a,1);setv('lbc',M.c,1);step(0)}};
}

/* ---- 3. 変化の割合 ---- */
{
const M={a:2,c:1,p:-1,q:2,key:''},g=glide();hits('lc1',['lch1','lch2']);
const okx=x=>Number.isInteger(x)&&Math.abs(x)<=7&&Math.abs(M.a*x+M.c)<=6&&Number.isInteger(M.a*x),xs=()=>{const o=[];for(let i=-7;i<=7;i++)if(okx(i))o.push(i);return o},nearX=(v,no)=>xs().filter(x=>x!==no).reduce((m,x)=>Math.abs(x-v)<Math.abs(m-v)?x:m,99);
const fix=()=>{M.p=nearX(M.p,null);M.q=nearX(M.q,M.p)};
const step=dt=>{const gk=g.step({a:M.a,p:M.p,q:M.q},dt),k=[gk,M.a,M.p,M.q].join();if(k===M.key)return;M.key=k;const va=g.V.a,l=Math.min(g.V.p,g.V.q),r=Math.max(g.V.p,g.V.q),f=x=>va*x+M.c,dx=Math.abs(M.p-M.q),dy=M.a*dx;
 let o=plane()+lnG(va,M.c,L1C,6)+bar5(l,f(l),r,f(l),'#2c7fb8',7)+bar5(r,f(l),r,f(r),SLC,7)+dotG(l,f(l),PTC)+dotG(r,f(r),PTC);const tl=`${dx}ふえる`;o+=oT((gx(l)+gx(r))/2,gy(f(l))+(dy>=0?27:-14),tl,'#1a5f8c',18)+(dy?oT(gx(r)+12,gy((f(l)+f(r))/2)+6,`${Math.abs(dy)}${dy>0?'ふえる':'へる'}`,SLC,18,'start'):'');paint('lc1',o);setC('lch1',gx(g.V.p),gy(f(g.V.p)));setC('lch2',gx(g.V.q),gy(f(g.V.q)));
 $('lceq').innerHTML=eqL(hf(M.a),Q(M.c));$('lcao').innerHTML=qh(hf(M.a));setv('lca',M.a);
 cells('lccell',[[XV+'の増加量',dx],[YV+'の増加量',qh(hf(dy))],['変化の割合',`${qp(hf(dy))} ÷ ${dx} ＝ <span style="color:light-dark(${SLC},#ff9a3d)">${qh(hf(M.a))}</span>`]]);
 put('lcsay',`2つの点をどこに動かしても、変化の割合は<b>いつも ${qh(hf(M.a))}</b>。一次関数では、変化の割合は<b>傾き <i class="v">a</i> と同じ</b>です。`)};
inp('lca',v=>{M.a=v;fix()},g.live('a'));const dr=(h,k,o)=>dragOn('lc1',h,p=>{const L=xs(),v=clamp((p.x-310)/36,L[0],L.at(-1));g.hold(k,v);M[k]=nearX(v,M[o])},null,()=>g.free(k));dr('lch1','p','q');dr('lch2','q','p');
animate($('lc1'),step);
parts.rate={get:()=>({slope:M.a,p:M.p,q:M.q}),start:d=>{if(d){M.a=d.slope;M.p=d.p;M.q=d.q}g.clear();M.key='';setv('lca',M.a,1);step(0)}};
}

/* ---- 4. 変域 ---- */
{
const M={a:1,c:1,p:-2,q:3,key:''},g=glide();hits('ld1',['ldh3','ldh4','ldh1','ldh2']);const f=x=>M.a*x+M.c,ok=x=>Math.abs(x)<=7&&Math.abs(f(x))<=6;
const lim=(v,a,b)=>{let m=null;for(let x=Math.max(-7,a);x<=Math.min(7,b);x++)if(ok(x)&&(m===null||Math.abs(x-v)<Math.abs(m-v)))m=x;return m};
const fix=()=>{M.p=lim(M.p,-7,M.q-1)??lim(M.p,-7,6);M.q=lim(M.q,M.p+1,7)??M.q;if(M.q<=M.p||!ok(M.q)){M.p=lim(0,-7,6);M.q=lim(M.p+1,M.p+1,7);if(M.q===null){M.q=M.p;M.p=lim(M.q-1,-7,M.q-1)}}};
const fs=r=>(r[0]<0?'−':'')+Math.abs(r[0])+(r[1]>1?'/'+r[1]:''),tri=(x,y,a,c)=>`<path d="M-8 -6L6 0L-8 6Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"/>`;
const le=' ≦ ',step=dt=>{const gk=g.step({a:M.a,c:M.c,p:M.p,q:M.q},dt),k=[gk,M.a,M.c,M.p,M.q].join();if(k===M.key)return;M.key=k;const{a,c,p,q}=g.V,h=x=>a*x+c,lo=Math.min(f(M.p),f(M.q)),hi=Math.max(f(M.p),f(M.q));
 let o=plane()+lnG(a,c,'#a9c9da',4)+bar5(p,h(p),q,h(q),L1C,8);
 // x軸 → 直線 → y軸 とたどる線
 for(const x of[p,q]){const y=h(x);o+=dsh(gx(x),gy(0),gx(x),gy(y),SLC,3)+dsh(gx(x),gy(y),gx(0),gy(y),ITC,3);if(Math.abs(y)>.9)o+=tri(gx(x),gy(y/2),y>0?-90:90,SLC);if(Math.abs(x)>.9)o+=tri(gx(x/2),gy(y),x>0?180:0,ITC);o+=`<circle cx="${gx(x)}" cy="${gy(y)}" r="7" fill="${L1C}"/>`}
 o+=bar5(p,0,q,0,SLC,10)+bar5(0,h(p),0,h(q),ITC,10);
 for(const[x,X]of[[p,M.p],[q,M.q]]){const y=h(x),s=Math.abs(x)<.6?0:x>0?1:-1;o+=dotG(0,y,ITC,13)+oT(gx(0)+(s>0?-22:22),gy(y)+7,fs(hf(f(X))),ITC,21,s>0?'end':'start')}
 for(const[x,X]of[[p,M.p],[q,M.q]])o+=dotG(x,0,SLC,13)+oT(gx(x),gy(0)+(h(x)>=0?38:-22),nh(X),SLC,21);
 paint('ld1',o);setC('ldh1',gx(p),gy(0));setC('ldh2',gx(q),gy(0));setC('ldh3',gx(0),gy(h(p)));setC('ldh4',gx(0),gy(h(q)));
 const A=hf(M.a);$('ldeq').innerHTML=eqL(A,Q(M.c));$('ldx').innerHTML=`${nh(M.p)}${le}${XV}${le}${nh(M.q)}`;$('ldy').innerHTML=lo===hi?`${YV} ＝ ${qh(hf(lo))}`:`${qh(hf(lo))}${le}${YV}${le}${qh(hf(hi))}`;$('ldao').innerHTML=qh(A);$('ldco').textContent=nh(M.c);
 put('ldsay',M.a>0?`両はしの ${XV} から、直線を通って ${YV} を読みます。右上がりなので、${XV}が大きいほど${YV}も大きくなります。`:M.a<0?`右下がりなので、${XV}の<b>左はしが${YV}の最大</b>、<b>右はしが最小</b>です。大小が入れかわります。`:`傾きが0なので、${YV}はいつも同じ値です。`)};
inp('lda',v=>{M.a=v;fix()},g.live('a'));inp('ldc',v=>{M.c=v;fix()},g.live('c'));
// 動かせる範囲は、直線が図からはみ出さない所まで
const rng=()=>{const L=[];for(let x=-7;x<=7;x++)if(ok(x))L.push(x);return[L[0],L.at(-1)]},put1=(k,v)=>{const[l,r]=rng(),w=k==='p'?clamp(v,l,M.q-1):clamp(v,M.p+1,r);g.hold(k,w);M[k]=k==='p'?lim(w,-7,M.q-1)??M.p:lim(w,M.p+1,7)??M.q};
for(const[hx,hy,k]of[['ldh1','ldh3','p'],['ldh2','ldh4','q']]){dragOn('ld1',hx,p=>put1(k,(p.x-310)/36),null,()=>g.free(k));dragOn('ld1',hy,p=>{if(M.a)put1(k,((225-p.y)/36-M.c)/M.a)},null,()=>g.free(k))}
animate($('ld1'),step);
parts.domain={get:()=>({slope:M.a,cut:M.c,p:M.p,q:M.q}),start:d=>{if(d){M.a=d.slope;M.c=d.cut;M.p=d.p;M.q=d.q}g.clear();M.key='';setv('lda',M.a,1);setv('ldc',M.c,1);step(0)}};
}

/* ---- 5. 2点から直線の式を求める ---- */
{
const M={P:[1,1],R:[3,5],n:0,key:''},g=glide();hits('le1',['leh1','leh2']);
const step=dt=>{const gk=g.step({px:M.P[0],py:M.P[1],rx:M.R[0],ry:M.R[1],n:M.n},dt),k=[gk,M.P,M.R,M.n].join();if(k===M.key)return;M.key=k;const V=g.V,vP=[V.px,V.py],vR=[V.rx,V.ry],[u,w]=V.px>V.rx?[vR,vP]:[vP,vR];let[p,r]=[M.P,M.R];if(p[0]>r[0])[p,r]=[r,p];const dx=r[0]-p[0],dy=r[1]-p[1],n=M.n;let o=plane();
 const ex=w[0]-u[0],ey=w[1]-u[1];o+=Math.abs(ex)<.02?`<path d="M${gx(u[0])} ${gy(6.1)}V${gy(-6.1)}" stroke="${L1C}" stroke-width="6"/>`:lnG(ey/ex,u[1]-ey/ex*u[0],L1C,6);
 if(dx){const a=Q(dy,dx),c=qs(Q(p[1]),qm(a,Q(p[0]))),av=qv(a),cv=qv(c);const t1=clamp(V.n*2,0,1),t2=clamp(V.n*2-1,0,1),vc=u[1]-ey/ex*u[0];if(t1>0)o+=bar5(u[0],u[1],u[0]+ex*t1,u[1],'#2c7fb8',6)+(t2>0?bar5(w[0],u[1],w[0],u[1]+ey*t2,SLC,6):'')+(t1>.9?oT((gx(u[0])+gx(w[0]))/2,gy(u[1])+(dy>=0?26:-13),dx,'#1a5f8c',19):'')+(dy&&t2>.9?oT(gx(w[0])+12,gy((u[1]+w[1])/2)+7,nh(dy),SLC,19,'start'):'');if(n>1&&Math.abs(vc)<=6)o+=dotG(0,vc,ITC,9);
  const s=['',`<b>① 傾き</b>　<i class="v">a</i> ＝ ${dy<0?`(${nh(dy)})`:dy} ÷ ${dx} ＝ <b>${qh(a)}</b>`,`<b>② 切片</b>　${eqL(a,[0,1]).replace(/0$/,'')}${dy?' ＋ ':''}<i class="v">b</i> に (${nh(p[0])}, ${nh(p[1])}) を代入<br>${dy?`${nh(p[1])} ＝ ${qh(a)} × ${qp(Q(p[0]))} ＋ <i class="v">b</i>　→　`:''}<i class="v">b</i> ＝ <b>${qh(c)}</b>`,`<b>③ 式</b>　<b style="font-size:24px">${eqL(a,c)}</b>`];$('lest').innerHTML=n?s.slice(1,n+1).map(t=>`<p>${t}</p>`).join(''):'<p>この直線の式は、どう求める？</p>'}
 if(!dx)$('lest').innerHTML=`<p>${YV}軸に平行な直線です。式は <b style="font-size:24px">${XV} ＝ ${nh(p[0])}</b></p>`;
 const pT=(v,m)=>{const l=v[0]>4;return oT(gx(v[0])+(l?-18:18),gy(v[1])-14,`(${nh(m[0])}, ${nh(m[1])})`,PTC,18,l?'end':'start')};o+=dotG(...vP,PTC)+dotG(...vR,PTC)+pT(vP,M.P)+pT(vR,M.R);paint('le1',o);setC('leh1',gx(vP[0]),gy(vP[1]));setC('leh2',gx(vR[0]),gy(vR[1]));$('len').disabled=!dx;$('len').textContent=['① 傾きを求める','② 切片を求める','③ 式にまとめる','もう一度、最初から'][n]};
const mv=(h,k,o,a,b)=>dragOn('le1',h,p=>{const x=clamp((p.x-310)/36,-7,7),y=clamp((225-p.y)/36,-5,5),v=[Math.round(x)||0,Math.round(y)||0];g.hold(a,x);g.hold(b,y);if(v.join()!==M[o].join())M[k]=v},null,()=>g.free(a,b));mv('leh1','P','R','px','py');mv('leh2','R','P','rx','ry');
$('len').onclick=()=>{M.n=(M.n+1)%4;if(!M.n)g.V.n=0};$('lerd').onclick=()=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));let a,c,X;do{a=Q(r(-6,6),[1,1,2,3][r(0,3)]);c=r(-4,4);X=[];for(let x=-6;x<=6;x++){const y=a[0]*x/a[1]+c;if(Number.isInteger(y)&&Math.abs(y)<=5)X.push([x,y||0])}}while(!a[0]||X.length<2);const i=r(0,X.length-2);M.P=X[i];M.R=X[Math.min(X.length-1,i+r(1,3))];M.n=g.V.n=0};
animate($('le1'),step);
parts.twopt={get:()=>({P:[...M.P],R:[...M.R],num:M.n}),start:d=>{if(d){M.P=d.P;M.R=d.R;M.n=d.num}g.clear();M.key='';step(0)}};
}

/* ---- 6. 交点と連立方程式 ---- */
{
// 直線は ① y = ax + c、② y = dx + e。それぞれ「上下に動かす○」と「かたむける○」を持つ
const M={a:1,c:-1,d:-1,e:3,cal:false,hint:true,key:''},g=glide(),DG=a=>Math.atan(a)/RAD;hits('lf1',['lfh3','lfh4','lfh2','lfh1']);
// かたむける○の場所：切片から、直線にそって4マス（図の外に出るときは手前）
const arm=(t,c,s)=>{const x=s*cosD(t),y=s*sinD(t),l=Math.min(4.2,Math.abs(y)>.01?((y>0?5.3:-5.3)-c)/y:9);return[x*l,c+y*l]};
const knob=(x,y,c,rot,v)=>{const r=v?16:15;return`<g transform="translate(${gx(x).toFixed(1)} ${gy(y).toFixed(1)})"><circle r="${r}" fill="${v?c:'#fff'}" stroke="${v?'#fff':c}" stroke-width="${v?3:5}"/><path d="M0 -10L6 -2H-6ZM0 10L6 2H-6Z" fill="${v?'#fff':c}" transform="rotate(${rot.toFixed(1)})"/></g>`};
const tag=(x,y,s,c,a)=>{const w=s.length*15+16,l=a==='end'?x-w:x;return`<rect x="${l.toFixed(1)}" y="${(y-14).toFixed(1)}" width="${w}" height="28" rx="14" fill="${c}"/><text x="${(l+w/2).toFixed(1)}" y="${(y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-size:15px;font-weight:900">${s}</text>`},fs=r=>(r[0]<0?'−':'')+Math.abs(r[0])+(r[1]>1?'/'+r[1]:'');
const step=dt=>{const gk=g.step({a:DG(M.a),c:M.c,d:DG(M.d),e:M.e},dt),k=[gk,M.a,M.c,M.d,M.e,M.cal,M.hint].join();if(k===M.key)return;M.key=k;const V=g.V,A=hf(M.a),C=Q(M.c),D=hf(M.d),E=Q(M.e),par=M.a===M.d,same=par&&M.c===M.e,l=qs(A,D),r=qs(E,C),x=par?null:qd(r,l),y=par?null:qa(qm(A,x),C),a1=Math.tan(V.a*RAD),a2=Math.tan(V.d*RAD),vx=(V.e-V.c)/(a1-a2),vy=a1*vx+V.c,vis=Math.abs(a1-a2)>.02&&Math.abs(vx)<=8&&Math.abs(vy)<=6;
 const p1=arm(V.a,V.c,1),p2=arm(V.d,V.e,-1);let o=plane()+lnG(a1,V.c,L1C,7)+lnG(a2,V.e,L2C,7,same&&Math.abs(V.a-V.d)+Math.abs(V.c-V.e)<.1?'stroke-dasharray="16 16"':'');
 if(vis)o+=dsh(gx(vx),gy(vy),gx(vx),gy(0),PTC,3)+dsh(gx(vx),gy(vy),gx(0),gy(vy),PTC,3);
 for(const[a,c,t,cl]of[[a1,V.c,'①',L1C],[a2,V.e,'②',L2C]]){const s=span(a,c,7.2,5.3);if(s){const q=t==='①'?s[0]:s[1];o+=oT(gx(q)+(t==='①'?-20:20),gy(a*q+c)+(Math.abs(a)<1?-16:8),t,cl,26)}}
 o+=knob(0,V.e,L2C,0,1)+knob(...p2,L2C,-V.d,0)+knob(0,V.c,L1C,0,1)+knob(...p1,L1C,-V.a,0);
 if(M.hint)o+=tag(gx(0)+24,gy(V.e)-2,'上下に動かす',L2C)+tag(gx(p2[0])-24,gy(p2[1])+4,'かたむける',L2C,'end')+tag(gx(0)+24,gy(V.c)+12,'上下に動かす',L1C)+tag(gx(p1[0])+24,gy(p1[1]),'かたむける',L1C);
 if(vis)o+=`<circle cx="${gx(vx).toFixed(1)}" cy="${gy(vy).toFixed(1)}" r="11" fill="#ffd21f" stroke="${PTC}" stroke-width="5"/>`+(par?'':oT(gx(vx)+(vx>5?-20:20),gy(vy)+7,`(${fs(x)}, ${fs(y)})`,PTC,21,vx>5?'end':'start'));
 paint('lf1',o);setC('lfh1',gx(0),gy(V.c));setC('lfh2',gx(0),gy(V.e));setC('lfh3',gx(p1[0]),gy(p1[1]));setC('lfh4',gx(p2[0]),gy(p2[1]));
 $('lfeq').innerHTML=`<span style="color:${L1C}">① ${eqL(A,C)}</span><br><span style="color:${L2C}">② ${eqL(D,E)}</span>`;$('lfr').innerHTML=par?(same?'解は無数にある':'解はない'):`${XV} ＝ <b>${qh(x)}</b>　${YV} ＝ <b>${qh(y)}</b>`;
 press($('lfk'),M.cal);$('lfk').textContent=M.cal?'計算をかくす':'計算でも確かめる';$('lfw').hidden=!M.cal||par;if(!par)$('lfw').innerHTML=`①＝② として　${rhs(A,C)} ＝ ${rhs(D,E)}<br>${tx(l)} ＝ ${qh(r)}　→　${XV} ＝ <b>${qh(x)}</b><br>①に代入して　${YV} ＝ <b>${qh(y)}</b>`;
 put('lfsay',same?'2本の直線が<b>重なって</b>いるので、どの点も両方の式に合います。':par?'傾きが同じで<b>平行</b>なので、交わる点がありません。':`<b>交点</b>は①と②の両方の上にあるので、その座標は<b>両方の式に合う</b> ${XV} と ${YV}、つまり<b>連立方程式の解</b>です。${Math.abs(qv(x))<=8&&Math.abs(qv(y))<=6?'':'（いまの交点は、図の外にあります）'}`)};
$('lfk').onclick=()=>M.cal=!M.cal;
const up=(h,k)=>dragOn('lf1',h,p=>{const v=clamp((225-p.y)/36,-4,4);g.hold(k,v);M[k]=Math.round(v)||0},()=>M.hint=false,()=>g.free(k)),lean=(h,k,c,s)=>dragOn('lf1',h,p=>{const x=Math.max(.2,(p.x-310)/36*s),v=clamp(((225-p.y)/36-M[c])*s/x,-3,3);g.hold(k,DG(v));M[k]=Math.round(v*2)/2||0},()=>M.hint=false,()=>g.free(k));
up('lfh1','c');up('lfh2','e');lean('lfh3','a','c',1);lean('lfh4','d','e',-1);
animate($('lf1'),step);
parts.cross={get:()=>({s1:M.a,c1:M.c,s2:M.d,c2:M.e,cal:M.cal}),start:d=>{if(d){M.a=d.s1;M.c=d.c1;M.d=d.s2;M.e=d.c2;M.cal=d.cal}M.hint=true;g.clear();M.key='';step(0)}};
}

/* ---- 二元一次方程式 ax + by = c の式と直線 ---- */
const abT=(a,b,z)=>{const t=(k,v)=>(Math.abs(k)===1?'':Math.abs(k))+v;return (a||z?(a<0?'−':'')+t(a,XV):'')+(b||z?(a||z?(b<0?' − ':' ＋ '):(b<0?'−':''))+t(b,YV):'')||'0'};
// 直線 ax + by = c を、図の範囲で切り取る
const abG=(a,b,c,col,w=6,X=8.2,Y=6.1)=>{const n=a*a+b*b;if(n<.03)return'';const x0=a*c/n,y0=b*c/n;let l=-99,r=99;for(const[p,d,m]of[[x0,-b,X],[y0,a,Y]]){if(Math.abs(d)<1e-6){if(Math.abs(p)>m)return'';continue}const u=(-m-p)/d,v=(m-p)/d;l=Math.max(l,Math.min(u,v));r=Math.min(r,Math.max(u,v))}return l<r?bar5(x0-b*l,y0+a*l,x0-b*r,y0+a*r,col,w):''};
const ptS=(x,y)=>`(${x}, ${y})`,qt=r=>(r[0]<0?'−':'')+Math.abs(r[0])+(r[1]>1?'/'+r[1]:'');

/* ---- 方程式の解とグラフ ---- */
{
const EQ=[[1,1,4],[2,1,5],[1,-2,2],[2,3,6]],NX=['xが整数の解を、すべて打つ','間の解も打つ（0.5きざみ）','もっと細かく打つ（0.1きざみ）','解をすべて打つ','点を消して、はじめから'],SP=[0,1,.5,.1];
const M={i:0,P:[1,1],n:0,q:1,F:[[],[],[],[]],key:''},g=glide();$('lh1').innerHTML='<g></g>'+hitC('lhh',34);
$('lheq').innerHTML=EQ.map((e,i)=>`<button data-i="${i}">${abT(e[0],e[1])} ＝ ${e[2]}</button>`).join('');
const okP=()=>{const[a,b,c]=EQ[M.i];return a*M.P[0]+b*M.P[1]===c},mark=()=>{const k=M.P.join(),L=M.F[M.i];if(okP()&&!L.includes(k))L.push(k)};
const step=dt=>{if(M.q<1)M.q=calm?1:Math.min(1,M.q+dt/1.6);const gk=g.step({x:M.P[0],y:M.P[1]},dt),k=[gk,M.i,M.P,M.n,M.q.toFixed(3),M.q<1,M.F[M.i].length].join();if(k===M.key)return;M.key=k;
 const[a,b,c]=EQ[M.i],[x,y]=M.P,v=a*x+b*y,ok=v===c,Y=x=>(c-a*x)/b,edge=-8.2+16.4*M.q,done=M.n===4&&M.q>=1;let o=plane();
 // 解の点。前の段階はすべて、今の段階は左から順に
 if(M.n===4)o+=`<clipPath id="lhcp"><rect x="0" y="0" width="${gx(edge).toFixed(1)}" height="450"/></clipPath><g clip-path="url(#lhcp)">${abG(a,b,c,L1C,7)}</g>`;
 for(let s=1;s<=Math.min(3,M.n);s++){const st=SP[s],N=Math.round(8/st),R=[0,8,6,3.6][s];for(let j=-N;j<=N;j++){const X=j*st;if(s===M.n&&X>edge||M.n===4&&X<edge||Math.abs(Y(X))>6.05)continue;o+=`<circle cx="${gx(X).toFixed(1)}" cy="${gy(Y(X)).toFixed(1)}" r="${R}" fill="${L1C}"/>`}}
 for(const p of M.F[M.i]){const[X,W]=p.split(',').map(Number);o+=`<circle cx="${gx(X)}" cy="${gy(W)}" r="9" fill="${PTC}"/>`}
 const px=g.V.x,py=g.V.y,l=px>4.5;o+=`<circle cx="${gx(px).toFixed(1)}" cy="${gy(py).toFixed(1)}" r="13" fill="${ok?'#ffd21f':'#fff'}" stroke="${ok?PTC:'#6b7f8a'}" stroke-width="5"/>`+oT(gx(px)+(l?-20:20),gy(py)-14,ptS(nh(x),nh(y)),ok?PTC:'#55697a',20,l?'end':'start');
 paint('lh1',o);setC('lhh',gx(px),gy(py));all('#lheq button').forEach((e,i)=>press(e,i===M.i));$('lhgo').textContent=NX[M.n];$('lhgo').disabled=M.q<1;
 const pr=n=>n<0?`(${nh(n)})`:n,t1=a===1?nh(x):`${a}×${pr(x)}`,t2=(b<0?' − ':' ＋ ')+(Math.abs(b)===1?pr(y):`${Math.abs(b)}×${pr(y)}`);
 put('lhck',`<p>${XV} ＝ ${nh(x)}、${YV} ＝ ${nh(y)} を代入すると</p><p style="font-size:21px;font-weight:900">${t1}${t2} ＝ ${nh(v)}</p><p style="color:${ok?'#1b7a4b':PTC};font-weight:900">${ok?`○ ${c} になるので、解です`:`× ${c} にならないので、解ではありません`}</p>`);
 const L=M.F[M.i].length;
 put('lhsay',M.n===0?(L?`見つけた解は <b>${L}個</b>。解は1つだけではありません。${L>1?'点は、どんな並び方をしているかな？':'ほかの解もさがそう。'}`:'式に合う組を見つけると、赤い点が残ります。'):M.n<3?`${XV}が整数でなくても、解はあります。${M.n===1?'点と点の間は、どうなるかな？':'もっと細かくすると、どうなるかな？'}`:M.n===3?'点のすきまが、ほとんどなくなりました。':done?`解は<b>無数</b>にあり、集まると<b>直線</b>になります。これを<b>方程式のグラフ</b>といいます。<br>${abT(a,b)} ＝ ${c} を${YV}について解くと <b>${eqL(Q(-a,b),Q(c,b))}</b>。一次関数のグラフと同じ直線です。`:'解をすべて打つと…')};
$('lheq').onclick=e=>{const b=e.target.closest('button');if(b)M.i=+b.dataset.i};
$('lhgo').onclick=()=>{if(M.n===4){M.n=0;M.q=1;M.F[M.i]=[]}else{M.n++;M.q=0}};
const set=p=>{const x=clamp((p.x-310)/36,-8,8),y=clamp((225-p.y)/36,-6,6);M.P=[Math.round(x)||0,Math.round(y)||0];return[x,y]};
dragOn('lh1','lhh',p=>{const[x,y]=set(p);g.hold('x',x);g.hold('y',y)},null,()=>{g.free('x','y');mark()});
$('lh1').addEventListener('click',e=>{if(e.target.id==='lhh')return;const v=$('lh1');set(new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse()));mark()});
animate($('lh1'),step);
parts.eqdots={get:()=>({eq:M.i,P:[...M.P],num:M.n,F:M.F.map(l=>[...l])}),start:d=>{if(d){M.i=d.eq;M.P=d.P;M.n=d.num;M.F=d.F}M.q=1;g.clear();M.key='';step(0)}};
}

/* ---- ax + by = c のグラフ ---- */
{
const M={a:2,b:3,c:6,a1:2,b1:3,key:''},g=glide();
const step=dt=>{const gk=g.step({a:M.a,b:M.b,c:M.c},dt),k=[gk,M.a,M.b,M.c].join();if(k===M.key)return;M.key=k;const{a,b,c}=M,V=g.V,no=!a&&!b,up=-a*b>0;let o=plane()+abG(V.a,V.b,V.c,L1C,7);
 const yi=V.c/V.b,xi=V.c/V.a,YI=b&&Q(c,b),XI=a&&Q(c,a);
 if(b&&a&&!c){const x=Math.abs(b),y=-a*x/b;o+=dotG(0,0,ITC,12)+oT(gx(0)+18,gy(0)+(up?42:-14),'(0, 0)',ITC,20,'start')+dotG(x,-V.a*x/V.b,SLC,12)+oT(gx(x)+18,gy(-V.a*x/V.b)+(up?26:-12),ptS(x,nh(y)),SLC,20,'start')}
 else{if(b&&Math.abs(yi)<=6.2)o+=dotG(0,yi,ITC,12)+oT(gx(0)+18,gy(yi)+(up?28:-14),ptS(0,qt(YI)),ITC,20,'start');if(a&&Math.abs(xi)<=8.2){const l=up||xi>5.5&&b;o+=dotG(xi,0,SLC,12)+(up&&xi>-6?oT(gx(xi)-16,gy(0)-16,ptS(qt(XI),0),SLC,20,'end'):up?oT(gx(xi)+16,gy(0)+42,ptS(qt(XI),0),SLC,20,'start'):oT(gx(xi)+16,gy(0)-16,ptS(qt(XI),0),SLC,20,'start'))}}
 $('li1').innerHTML=o;
 $('lieq').innerHTML=`${abT(a,b,1)} ＝ ${nh(c)}<br><span style="color:light-dark(${L1C},#7cc4ea)">${no?'―':b?eqL(Q(-a,b),Q(c,b)):`${XV} ＝ ${qh(XI)}`}</span>`;
 for(const[i,v]of[['a',a],['b',b],['c',c]]){$('li'+i+'o').textContent=nh(v);setv('li'+i,v)}
 for(const[i,v]of[['a',a],['b',b]]){press($(`li${i}0`),!v);$(`li${i}0`).innerHTML=v?`<i class="v">${i}</i> を 0 にする`:`<i class="v">${i}</i> をもとにもどす`}
 const cy=`color:${ITC}`,cx=`color:${SLC}`,W=(k,v)=>(k<0?'−':'')+(Math.abs(k)===1?'':Math.abs(k))+v;
 put('list',no?'<p>直線になりません</p>':!a?`<p>${b===1?'':`${W(b,YV)} ＝ ${nh(c)}　→　`}<b style="${cy}">${YV} ＝ ${qh(YI)}</b></p><p>${XV}がどんな値でも、${YV}はいつも ${qh(YI)}</p>`:!b?`<p>${a===1?'':`${W(a,XV)} ＝ ${nh(c)}　→　`}<b style="${cx}">${XV} ＝ ${qh(XI)}</b></p><p>${YV}がどんな値でも、${XV}はいつも ${qh(XI)}</p>`:
  `<p>${XV} ＝ 0 のとき　${YV} ＝ ${qh(YI)}　→　<b style="${cy}">(0, ${qh(YI)})</b></p>`+(c?`<p>${YV} ＝ 0 のとき　${XV} ＝ ${qh(XI)}　→　<b style="${cx}">(${qh(XI)}, 0)</b></p>`:`<p>${XV} ＝ ${Math.abs(b)} のとき　${YV} ＝ ${nh(-a*Math.abs(b)/b)}　→　<b style="${cx}">(${Math.abs(b)}, ${nh(-a*Math.abs(b)/b)})</b></p>`));
 put('lisay',no?`<i class="v">a</i>と<i class="v">b</i>が両方0だと、${XV}も${YV}もなくなってしまいます。`:!a?`${YV} ＝ <i class="v">k</i> のグラフは、<b>${XV}軸に平行</b>な直線です。${c?'':`${YV} ＝ 0 は、${XV}軸そのものです。`}`:!b?`${XV} ＝ <i class="v">h</i> のグラフは、<b>${YV}軸に平行</b>な直線です。${c?'':`${XV} ＝ 0 は、${YV}軸そのものです。`}`:c?`${XV} ＝ 0 と ${YV} ＝ 0 を代入すると、<b>軸と交わる2点</b>がわかります。その2点を結べば、グラフがかけます。`:`<i class="v">c</i>が0のときは<b>原点</b>を通ります。もう1つ、別の点を求めて結びます。`)};
for(const k of['a','b','c'])inp('li'+k,v=>{M[k]=v;if(v&&k!=='c')M[k+'1']=v},g.live(k));
for(const k of['a','b'])$(`li${k}0`).onclick=()=>{const o=k==='a'?'b':'a';if(M[k]){M[k]=0;if(!M[o])M[o]=M[o+'1']}else M[k]=M[k+'1'];setv('li'+k,M[k],1);setv('li'+o,M[o],1)};
animate($('li1'),step);
parts.eqline={get:()=>({p:M.a,q:M.b,r:M.c}),start:d=>{if(d){M.a=d.p;M.b=d.q;M.c=d.r;M.a1=d.p||2;M.b1=d.q||3}g.clear();M.key='';for(const k of['a','b','c'])setv('li'+k,M[k],1);step(0)}};
}

/* ---- 7. 追いつく問題 ---- */
{
const VB=60,D=1200,TM=20,M={v:180,t0:6,m:0,play:false,key:''},yb=t=>Math.min(D,VB*t),ya=t=>clamp(M.v*(t-M.t0),0,D),X=t=>70+t*21,Y=d=>372-d/D*300,RX=d=>62+d/D*396;
const step=dt=>{if(M.play){M.m+=dt*1.6;if(M.m>=TM){M.m=TM;M.play=false}}const k=[M.v,M.t0,M.m.toFixed(3),M.m%1===0,M.play].join();if(k===M.key)return;M.key=k;const t=M.m,tc=M.v*M.t0/(M.v-VB),dc=VB*tc,b=yb(t),a=ya(t),met=t>=tc-1e-6;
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
// 「一次関数の利用」でも使う部品
window.LNF={L1C,L2C,SLC,ITC,PTC,Q,qa,qs,qm,qd,qv,qh,nh,eqL,XV,YV,gx,gy,plane,lnG,bar5,dotG,hits,paint,man};
}
