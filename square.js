// 数学：関数 y = ax²
{
let UX=30,UY=30;const scale=(x,y)=>{UX=x;UY=y}; // 1目盛りの大きさ
const{L1C,L2C,SLC,ITC,PTC,Q,qa,qs,qm,qd,qv,qh,nh,eqL,XV,YV,hits,paint,frame,now,txt}=LNF,px=x=>310+x*UX,f1=v=>v.toFixed(1);
const q4=v=>Q(Math.round(v*4),4),co=a=>Math.abs(a[0])===a[1]?(a[0]<0?'−':''):qh(a),eqS=a=>`${YV} ＝ ${a[0]?co(a)+XV+'²':'0'}`,sq=(a,x)=>qm(a,Q(x*x)),fs=r=>(r[0]<0?'−':'')+Math.abs(r[0])+(r[1]>1?'/'+r[1]:'');
// 方眼。1マス30、原点は (310, o)
const plane=(o,hx=[],hy=[])=>{const ok=(L,i)=>L.every(v=>Math.abs(v-i)>.7);let d='',t='';const nx=UX>35?7:9,sx=UX>35?1:2,sy=UY<25?2:1;for(let i=-nx;i<=nx;i++){d+=`M${px(i)} 12V438`;if(i&&i%sx===0&&ok(hx,i))t+=oT(px(i),o+20,nh(i),'#55697a',13)}for(let i=-20;i<=20;i+=sy){const y=o-i*UY;if(y<14||y>436)continue;d+=`M22 ${f1(y)}H598`;if(i&&i%2===0&&ok(hy,i)&&y>24&&y<430)t+=oT(px(0)-7,y+5,nh(i),'#55697a',13,'end')}
 return cardW()+`<path d="${d}" stroke="#d6e2e8" stroke-width="1.3"/><path d="M14 ${f1(o)}H606M310 8V442" stroke="${INK}" stroke-width="2.5"/>`+t+oT(px(0)-8,o+18,'O','#55697a',13,'end')+`<text x="602" y="${f1(o-9)}" text-anchor="end" class="dk v" style="font-size:20px">x</text><text x="320" y="26" class="dk v" style="font-size:20px">y</text>`};
// 放物線の p から q まで（2次ベジェ曲線で正確にかける）
const arc=(a,p,q,o,c,w,e='')=>`<path d="M${f1(px(p))} ${f1(o-a*p*p*UY)}Q${f1(px((p+q)/2))} ${f1(o-a*p*q*UY)} ${f1(px(q))} ${f1(o-a*q*q*UY)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`,para=(a,o,c,w,Y=18.7,e='')=>{const X=Math.min(9.6,Math.sqrt(Y/Math.max(Math.abs(a),.001)));return arc(a,-X,X,o,c,w,e)};
const dot=(x,y,o,c,r=13)=>`<circle cx="${f1(px(x))}" cy="${f1(o-y*UY)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="5"/>`,bar=(x1,y1,x2,y2,o,c,w)=>`<path d="M${f1(px(x1))} ${f1(o-y1*UY)}L${f1(px(x2))} ${f1(o-y2*UY)}" stroke="${c}" stroke-width="${w}"/>`,da=(x1,y1,x2,y2,o,c,w=3)=>dsh(px(x1),o-y1*UY,px(x2),o-y2*UY,c,w),T=(x,y,o,s,c,z=19,an='middle',dx=0,dy=0)=>oT(px(x)+dx,o-y*UY+dy,s,c,z,an);
const org=a=>a>0?405:45,lim=a=>Math.floor(Math.sqrt(18.01/Math.abs(a))),AS=[.5,1,2,-.5,-1],aBtn=(id,M,g)=>AS.forEach((v,i)=>$(id+i).onclick=()=>{M.a=v;g()});
const lineG=(m,b,o,c,w)=>{const P=[];for(const x of[-9.8,9.8])P.push([px(x),o-(m*x+b)*UY]);return`<path d="M${f1(P[0][0])} ${f1(P[0][1])}L${f1(P[1][0])} ${f1(P[1][1])}" stroke="${c}" stroke-width="${w}"/>`};

/* ---- 1. 2乗に比例とは（斜面を転がる球） ---- */
{
const M={a:1,m:0,play:false,key:''},g=glide(),CO=['ゆるい','ふつう','急'],AV=[.25,.5,1];
const step=dt=>{if(M.play){M.m+=dt*.9;if(M.m>=4){M.m=4;M.play=false}}const gk=g.step({a:M.a},dt),k=[gk,M.a,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;const a=g.V.a,t=M.m,y=a*t*t,
 // 転がる球の加速度は 5/7・g・sinθ なので、sinθ ＝ 2a ÷ 7
 s=2*a/7,c=Math.sqrt(1-s*s),K=24.5,x0=44,y0=300-17*K*s*.75,at=d=>[x0+d*K*c,y0+d*K*s],R=12;
 let o=card('斜面で球をはなす')+`<path d="M${x0-14*c} ${y0-14*s}L${at(17.6).join(' ')}V350H${x0-14*c}Z" fill="#dfe9c4" stroke="#7c9a45" stroke-width="4" stroke-linejoin="round"/>`;
 for(let i=0;i<=16;i++){const[p,q]=at(i),l=i%4?7:13;o+=`<path d="M${f1(p)} ${f1(q)}l${f1(-s*l)} ${f1(c*l)}" stroke="#5f7a30" stroke-width="2.5"/>`+(i%4?'':dkT(p-s*28,q+c*30,i+(i?'':'m'),13))}
 const ball=(d,f,e='')=>{const[p,q]=at(d),u=p+s*R,v=q-c*R,h=d/ (R/K);return`<g ${e}><circle cx="${f1(u)}" cy="${f1(v)}" r="${R}" fill="${f}" stroke="${INK}" stroke-width="2.5"/><path d="M${f1(u)} ${f1(v)}l${f1(R*.8*Math.cos(h))} ${f1(R*.8*Math.sin(h))}" stroke="${INK}" stroke-width="2.5"/></g>`};
 for(let i=0;i<=Math.floor(t+1e-6);i++){const d=a*i*i,[p,q]=at(d);o+=ball(d,'#ffe3b8','opacity=".75"')+(i?oT(p+s*R,q-36,`${i}秒`,SLC,15):'')}o+=ball(y,'#ff9a3d')+dkT(504,40,`${n1(t)}秒後`,26,'end','font-weight:900')+dkT(260,394,`転がった距離 ${n1(y)}m`,21,'middle','font-weight:900');$('ka1').innerHTML=o;
 const F=frame('時間と、転がった距離',4,1,16,2,'x（秒）','y（m）'),X=F.X,Y=F.Y;let q=F.g;if(t>0)q+=`<path d="M${X(0)} ${Y(0)}Q${f1(X(t/2))} ${Y(0)} ${f1(X(t))} ${f1(Y(y))}" fill="none" stroke="${L1C}" stroke-width="6"/>`;for(let i=1;i<=Math.floor(t+1e-6);i++)q+=dsh(X(i),Y(a*i*i),X(i),372,'#a9b8c0',2)+`<circle cx="${X(i)}" cy="${f1(Y(a*i*i))}" r="6" fill="${SLC}"/>`;q+=now(X(t),Y(y));$('ka2').innerHTML=q;
 const A=q4(M.a);$('kaeq').innerHTML=eqS(A);$('kat').innerHTML=`<tr><th>${XV}（秒）</th>${[0,1,2,3,4].map(i=>`<td>${i}</td>`).join('')}</tr><tr><th>${YV}（m）</th>${[0,1,2,3,4].map(i=>`<td>${i<=t+1e-6?qh(sq(A,i)):''}</td>`).join('')}</tr>`;AV.forEach((v,i)=>press($('kas'+i),v===M.a));
 txt('kago',t>=4?'もう一度はじめから':M.play?'止める':t>0?'続きを動かす':'球をはなす');setv('kam',t/4*100,M.play);$('kamo').textContent=n1(t)+'秒';
 put('kasay',t<2?'1秒ごとに進む距離は、だんだん<b>長く</b>なります。時間と距離には、どんな関係があるかな？':`時間が<b>2倍</b>になると距離は<b>4倍</b>${t>=3?'、<b>3倍</b>になると<b>9倍</b>':''}。このとき「${YV}は<b>${XV}の2乗に比例</b>する」といい、${YV} ＝ <i class="v">ax</i>² と表します。`)};
AV.forEach((v,i)=>$('kas'+i).onclick=()=>{if(M.a!==v){M.a=v;M.m=0;M.play=false}});$('kago').onclick=()=>{if(M.m>=4)M.m=0;M.play=!M.play;M.key=''};inp('kam',v=>{M.play=false;M.m=v/100*4;M.key=''});
animate($('ka1'),step);
parts.roll={get:()=>({k:M.a,m:M.play?0:M.m}),start:d=>{if(d){M.a=d.k;M.m=d.m}M.play=false;g.clear();M.key='';setv('kam',M.m/4*100,1);step(0)}};
}

/* ---- 2. グラフの形 ---- */
{
const M={a:1,old:null,key:''},g=glide(),O=225,HX=a=>Math.min(3,Math.sqrt(6/Math.max(Math.abs(a),.01)));hits('kb1',['kbh1']);
const step=dt=>{const gk=g.step({a:M.a},dt),k=[gk,M.a,M.old].join();if(k===M.key)return;M.key=k;scale(30,30);const a=g.V.a,x=HX(a),y=a*x*x,A=q4(M.a);
 let o=plane(O)+(M.old===null?'':para(M.old,O,'#8a9aa3',4,7,'stroke-dasharray="10 8"')+T(-Math.sqrt(6.3/Math.abs(M.old)),Math.sign(M.old)*6.3,O,fs(q4(M.old)).replace(/^(−?)1$/,'$1')+'x²','#6b7f8a',17,'end',-10,6))+para(a,O,L1C,7,7);
 // 左右の同じ高さの点（y軸について対称）
 o+=da(-x,y,x,y,O,'#8a9aa3',2.5)+`<circle cx="${f1(px(-x))}" cy="${f1(O-y*UY)}" r="7" fill="${L1C}"/>`;
 // x＝1 のときの高さが a
 o+=bar(1,0,1,a,O,SLC,7)+(Math.abs(a)>.2?T(1,a/2,O,`a ＝ ${fs(A)}`,SLC,18,'start',12,6):'')+dot(x,y,O,SLC,14);paint('kb1',o);setC('kbh1',px(x),O-y*UY);
 $('kbeq').innerHTML=eqS(A);$('kbao').innerHTML=qh(A);txt('kbk',M.old===null?'今のグラフを残してくらべる':'残したグラフを消す');
 const d=M.old===null?0:Math.abs(M.a)-Math.abs(M.old);put('kbsay',!M.a?`<i class="v">a</i> ＝ 0 のときは、放物線になりません。`:M.old!==null&&M.old===-M.a?`<i class="v">a</i> の絶対値が同じで符号が反対なら、2つのグラフは<b>${XV}軸について対称</b>です。`:M.old!==null&&d?`<i class="v">a</i> の絶対値が${d>0?'<b>大きい</b>ほど、開き方は<b>せまく</b>':'<b>小さい</b>ほど、開き方は<b>広く</b>'}なります。`:`原点を通り、${YV}軸について対称な<b>放物線</b>です。<i class="v">a</i> が${M.a>0?'<b>正</b>なので、<b>上に開き</b>':'<b>負</b>なので、<b>下に開き</b>'}ます。`)};
inp('kba',v=>M.a=v,g.live('a'));$('kbk').onclick=()=>M.old=M.old===null&&M.a?M.a:null;$('kbf').onclick=()=>{M.a=-M.a||0;setv('kba',M.a,1)};
dragOn('kb1','kbh1',p=>{const x=Math.max(.9,Math.abs(p.x-310)/30),v=clamp((O-p.y)/30/x/x,-3,3);g.hold('a',v);M.a=Math.round(v*4)/4||0;setv('kba',v,1)},null,()=>{g.free('a');setv('kba',M.a,1)});
animate($('kb1'),step);
parts.para={get:()=>({k:M.a,old:M.old}),start:d=>{if(d){M.a=d.k;M.old=d.old}g.clear();M.key='';setv('kba',M.a,1);step(0)}};
}

/* ---- 3. 変化の割合 ---- */
{
const M={a:1,p:1,q:3,key:''},g=glide();hits('kc1',['kch1','kch2']);
const step=dt=>{const gk=g.step({a:M.a,p:M.p,q:M.q,o:org(M.a)},dt),k=[gk,M.a,M.p,M.q].join();if(k===M.key)return;M.key=k;scale(40,21.5);const{a,p,q,o}=g.V,l=Math.min(p,q),r=Math.max(p,q),f=x=>a*x*x,m=a*(l+r),L=Math.min(M.p,M.q),R=Math.max(M.p,M.q),A=q4(M.a),dx=R-L,dy=qs(sq(A,R),sq(A,L)),k1=qm(A,Q(L+R));
 let s=plane(o)+para(a,o,L1C,6)+lineG(m,f(l)-m*l,o,'#f0b27a',4)+bar(l,f(l),r,f(l),o,'#2c7fb8',7)+bar(r,f(l),r,f(r),o,SLC,7);const up=dy[0]>=0;
 s+=T((l+r)/2,f(l),o,`${dx}ふえる`,'#1a5f8c',18,'middle',0,up?28:-14)+(dy[0]?T(r,(f(l)+f(r))/2,o,`${fs([Math.abs(dy[0]),dy[1]])}${up?'ふえる':'へる'}`,SLC,18,r>4.4?'end':'start',r>4.4?-12:12,6):'')+dot(p,f(p),o,PTC)+dot(q,f(q),o,PTC);paint('kc1',s);setC('kch1',px(p),o-f(p)*UY);setC('kch2',px(q),o-f(q)*UY);
 $('kceq').innerHTML=eqS(A);AS.forEach((v,i)=>press($('kcb'+i),v===M.a));const qp=r=>r[0]<0?`(${qh(r)})`:qh(r);
 cells('kccell',[[XV+'の増加量',dx],[YV+'の増加量',qh(dy)],['変化の割合',`${qp(dy)} ÷ ${dx} ＝ <span style="color:light-dark(${SLC},#ff9a3d)">${qh(k1)}</span>`]]);
 put('kcsay',`変化の割合は、2点を結ぶ直線の<b>傾き</b>です。一次関数とちがって、点の場所によって<b>変わります</b>。<br>近道：<i class="v">a</i> ×（${XV}座標の和）＝ ${qp(A)} × ${L+R<0?`(${nh(L+R)})`:L+R} ＝ <b>${qh(k1)}</b>`)};
const near=(v,no)=>{const n=lim(M.a);let b=null;for(let x=-n;x<=n;x++)if(x!==no&&(b===null||Math.abs(x-v)<Math.abs(b-v)))b=x;return b};
aBtn('kcb',M,()=>{M.p=near(M.p,null);M.q=near(M.q,M.p)});const dr=(h,k,o)=>dragOn('kc1',h,p=>{const n=lim(M.a),v=clamp((p.x-310)/40,-n,n);g.hold(k,v);M[k]=near(v,M[o])},null,()=>g.free(k));dr('kch1','p','q');dr('kch2','q','p');
animate($('kc1'),step);
parts.sqrate={get:()=>({k:M.a,p:M.p,q:M.q}),start:d=>{if(d){M.a=d.k;M.p=d.p;M.q=d.q}g.clear();M.key='';step(0)}};
}

/* ---- 4. 変域 ---- */
{
const M={a:1,p:-2,q:3,key:''},g=glide();hits('kd1',['kdh1','kdh2']);const le=' ≦ ';
const step=dt=>{const gk=g.step({a:M.a,p:M.p,q:M.q,o:org(M.a)},dt),k=[gk,M.a,M.p,M.q].join();if(k===M.key)return;M.key=k;scale(40,21.5);const{a,p,q,o}=g.V,f=x=>a*x*x,z=p<=0&&q>=0,up=a>=0,v=[f(p),f(q),...(z?[0]:[])],lo=Math.min(...v),hi=Math.max(...v),A=q4(M.a),zero=M.p<=0&&M.q>=0,yp=sq(A,M.p),yq=sq(A,M.q),all=[yp,yq,...(zero?[Q(0)]:[])].sort((a,b)=>qv(a)-qv(b)),LO=all[0],HI=all.at(-1),far=Math.abs(p)>Math.abs(q)?p:q,nr=far===p?q:p;
 let s=plane(o,[p,q],z?[f(far)]:[f(p),f(q)])+para(a,o,'#a9c9da',4)+arc(a,p,q,o,L1C,8);
 for(const x of[p,q]){const used=x===far||!z;s+=da(x,0,x,f(x),o,SLC,3)+(used?da(x,f(x),0,f(x),o,ITC,3):'')+`<circle cx="${f1(px(x))}" cy="${f1(o-f(x)*UY)}" r="7" fill="${L1C}"/>`}
 s+=bar(p,0,q,0,o,SLC,10)+bar(0,lo,0,hi,o,ITC,10);if(z)s+=`<circle cx="310" cy="${f1(o)}" r="9" fill="${ITC}" stroke="#fff" stroke-width="2.5"/>`;
 const sd=far>0?-1:1,yt=(y,t)=>T(0,y,o,fs(t),ITC,20,sd<0?'end':'start',sd*14,7);s+=`<circle cx="310" cy="${f1(o-f(far)*UY)}" r="9" fill="${ITC}" stroke="#fff" stroke-width="2.5"/>`+yt(f(far),sq(A,far===p?M.p:M.q));if(!z)s+=`<circle cx="310" cy="${f1(o-f(nr)*UY)}" r="9" fill="${ITC}" stroke="#fff" stroke-width="2.5"/>`+yt(f(nr),sq(A,nr===p?M.p:M.q));
 for(const[x,X]of[[p,M.p],[q,M.q]])s+=dot(x,0,o,SLC)+T(x,0,o,nh(X),SLC,20,'middle',0,up?38:-22);paint('kd1',s);setC('kdh1',px(p),o);setC('kdh2',px(q),o);
 $('kdeq').innerHTML=eqS(A);AS.forEach((v,i)=>press($('kdb'+i),v===M.a));$('kdx').innerHTML=`${nh(M.p)}${le}${XV}${le}${nh(M.q)}`;$('kdy').innerHTML=`${qh(LO)}${le}${YV}${le}${qh(HI)}`;
 const P=M.a>0;put('kdsay',zero&&M.p<0&&M.q>0?`${XV}の変域に<b>0がふくまれる</b>ので、${YV}の<b>${P?'最小':'最大'}は0</b>です。両はしの値（${qh(yp)} と ${qh(yq)}）だけで決めないように注意。`:zero?`${XV} ＝ 0 のとき、${YV}の<b>${P?'最小':'最大'}は0</b>です。`:`${XV}の変域に<b>0がふくまれない</b>ので、両はしの値が、そのまま最小と最大になります。`)};
aBtn('kdb',M,()=>{const n=lim(M.a);M.p=clamp(M.p,-n,n-1);M.q=clamp(M.q,M.p+1,n)});
const dr=(h,k)=>dragOn('kd1',h,p=>{const n=lim(M.a),x=(p.x-310)/40,v=k==='p'?clamp(x,-n,M.q-1):clamp(x,M.p+1,n);g.hold(k,v);M[k]=Math.round(v)||0},null,()=>g.free(k));dr('kdh1','p');dr('kdh2','q');
animate($('kd1'),step);
parts.sqdomain={get:()=>({k:M.a,p:M.p,q:M.q}),start:d=>{if(d){M.a=d.k;M.p=d.p;M.q=d.q}g.clear();M.key='';step(0)}};
}

/* ---- 5. 放物線と直線 ---- */
{
const M={a:.5,p:-2,q:4,tri:false,key:''},g=glide();hits('ke1',['keh1','keh2']);
const step=dt=>{const gk=g.step({a:M.a,p:M.p,q:M.q,o:org(M.a),t:M.tri?1:0},dt),k=[gk,M.a,M.p,M.q,M.tri].join();if(k===M.key)return;M.key=k;scale(40,21.5);const{a,p,q,o,t}=g.V,f=x=>a*x*x,m=a*(p+q),b=-a*p*q,A=q4(M.a),KM=qm(A,Q(M.p+M.q)),KB=qm(A,Q(-M.p*M.q)),ya=sq(A,M.p),yb=sq(A,M.q),bb=[Math.abs(KB[0]),KB[1]],ar=qm(bb,Q(M.q-M.p,2)),y=v=>f1(o-v*UY);
 let s=plane(o,[],[b]);if(t>0)s+=`<path d="M310 ${y(0)}L${f1(px(p))} ${y(f(p))}L310 ${y(b)}Z" fill="#9fd0ee" opacity="${.75*t}"/><path d="M310 ${y(0)}L${f1(px(q))} ${y(f(q))}L310 ${y(b)}Z" fill="#a9dcbf" opacity="${.75*t}"/>`;
 s+=para(a,o,L1C,6)+lineG(m,b,o,L2C,5);if(t>0)s+=`<g opacity="${t}">`+bar(0,0,p,f(p),o,INK,2.5)+bar(0,0,q,f(q),o,INK,2.5)+bar(0,0,0,b,o,SLC,8)+da(p,f(p),0,f(p),o,ITC,3)+da(q,f(q),0,f(q),o,ITC,3)+(Math.abs(p)>.8?T(p/2,f(p),o,Math.abs(M.p),ITC,18,'middle',0,(a>0)===(Math.abs(f(p))>16.5)?22:-8):'')+(q>.8?T(q/2,f(q),o,M.q,ITC,18,'middle',0,(a>0)===(Math.abs(f(q))>16.5)?22:-8):'')+'</g>';
 s+=`<circle cx="310" cy="${y(b)}" r="8" fill="${SLC}" stroke="#fff" stroke-width="2.5"/>`+T(0,b,o,'C',SLC,20,'start',12,a>0?20:-8)+dot(p,f(p),o,PTC)+dot(q,f(q),o,PTC)+T(p,f(p),o,`A(${nh(M.p)}, ${fs(ya)})`,PTC,18,p<-4.4?'start':'end',p<-4.4?18:-18,p<-4.4?(a>0?28:-16):a>0?14:0)+T(q,f(q),o,`B(${M.q}, ${fs(yb)})`,PTC,18,q>4.4?'end':'start',q>4.4?-18:18,q>4.4?(a>0?28:-16):a>0?14:0);paint('ke1',s);setC('keh1',px(p),o-f(p)*UY);setC('keh2',px(q),o-f(q)*UY);
 $('keeq').innerHTML=`<span style="color:${L1C}">放物線　${eqS(A)}</span><br><span style="color:${L2C}">直線AB　${eqL(KM,KB)}</span>`;AS.forEach((v,i)=>press($('keb'+i),v===M.a));press($('ket'),M.tri);txt('ket',M.tri?'三角形をかくす':'三角形OABの面積を見る');
 put('kesay',M.tri?`${YV}軸で2つに分けて、<b>OCを共通の底辺</b>と見ます。<span style="white-space:nowrap">OC ＝ ${qh(bb)}</span>、高さは A と B の ${XV}座標から ${-M.p} と ${M.q}。<br>面積 ＝ ${qh(bb)} ×（${-M.p} ＋ ${M.q}）÷ 2 ＝ <b>${qh(ar)}</b>`:`A と B の${XV}座標を放物線の式に代入すると、座標が分かります。2点が分かれば、<b>直線の式</b>が求められます。`)};
aBtn('keb',M,()=>{const n=lim(M.a);M.p=clamp(M.p,-n,-1);M.q=clamp(M.q,1,n)});$('ket').onclick=()=>M.tri=!M.tri;
const dr=(h,k)=>dragOn('ke1',h,p=>{const n=lim(M.a),x=(p.x-310)/40,v=k==='p'?clamp(x,-n,-1):clamp(x,1,n);g.hold(k,v);M[k]=Math.round(v)},null,()=>g.free(k));dr('keh1','p');dr('keh2','q');
animate($('ke1'),step);
parts.sqline={get:()=>({k:M.a,p:M.p,q:M.q,tr:M.tri}),start:d=>{if(d){M.a=d.k;M.p=d.p;M.q=d.q;M.tri=d.tr}g.clear();M.key='';step(0)}};
}
Object.assign(LNF,{splane:plane,arc,para,dot,bar,da,eqS,q4,scale});
}
