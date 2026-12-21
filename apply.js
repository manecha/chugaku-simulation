// 数学：一次関数の利用（「追いつく問題」は linear.js にある）
{
const{L1C,L2C,SLC,ITC,PTC,Q,qs,qm,qd,qv,qh,nh,eqL,XV,YV,gx,gy,plane,lnG,bar5,dotG,hits,paint,man}=LNF,C3='#8a6a00';
// グラフの枠。0〜xm、0〜ym。戻り値の X, Y で値を図の場所に直す
const frame=(t,xm,xs,ym,ys,xl,yl)=>{const X=v=>70+v/xm*424,Y=v=>372-v/ym*300;let d='',n='';for(let i=xs;i<=xm;i+=xs){d+=`M${X(i)} 72V372`;n+=dkT(X(i),393,i,15)}for(let i=ys;i<=ym;i+=ys){d+=`M70 ${Y(i)}H494`;n+=dkT(62,Y(i)+5,i,14,'end')}
 return{X,Y,g:card(t,'#fff')+`<rect x="1" y="1" width="518" height="428" rx="18" fill="none" stroke="#b9cbd5" stroke-width="2"/><path d="${d}" stroke="#dbe5ea" stroke-width="1.4"/>${n}<path d="M70 62V372H500" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(20,54,yl,14,'start')+dkT(500,416,xl,14,'end')}};
const pl=(F,a,b,c,w=6,x='')=>`<path d="M${F.X(a[0]).toFixed(1)} ${F.Y(a[1]).toFixed(1)}L${F.X(b[0]).toFixed(1)} ${F.Y(b[1]).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const spot=(x,y,c,r=12)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#fff" stroke="${c}" stroke-width="5"/>`,now=(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`;
// 変域ごとの式。いまの場所を目立たせる
const segs=(id,L,k)=>{const h=L.map(([r,e,c],i)=>`<div class="sg${i===k?' on':''}" style="--r:${c}"><span>${r}</span><b>${e}</b></div>`).join('');if($(id).dataset.h!==h){$(id).innerHTML=h;$(id).dataset.h=h}};
const le=(a,b)=>`${n1(a)} ≦ ${XV} ≦ ${n1(b)}`,txt=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};

/* ---- 1. 往復と休けい（グラフを動かすと、歩き方が変わる） ---- */
{
const M={a:10,d:1200,b:15,c:30,m:0,play:false,key:''},g=glide(),CB='#6b7f8a';hits('ua2',['uah1','uah2','uah3']);
const step=dt=>{if(M.play){M.m+=dt*4;if(M.m>=M.c){M.m=M.c;M.play=false}}M.m=Math.min(M.m,M.c);const gk=g.step({a:M.a,d:M.d,b:M.b,c:M.c},dt),k=[gk,M.a,M.d,M.b,M.c,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;
 const{a,d,b,c}=g.V,t=M.m,y=t<=a?d*t/a:t<=b?d:Math.max(0,d*(c-t)/(c-b)),s=t<a?0:t<b?1:2,home=t>=c-1e-6,RX=v=>70+v/1200*370,v1=M.d/M.a,v2=M.d/(M.c-M.b),R0=270;
 let o=card('家と公園を往復する')+`<path d="M44 ${R0}H476" stroke="#c9d5db" stroke-width="14" stroke-linecap="round"/><path d="M${RX(0)} ${R0}H${RX(d)}" stroke="#e8c98f" stroke-width="14" stroke-linecap="round"/>`;
 o+=`<path d="M48 ${R0+62}V${R0+40}L70 ${R0+22}L92 ${R0+40}V${R0+62}Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${RX(d)}" cy="${R0+34}" r="16" fill="#7cb86a" stroke="${INK}" stroke-width="3"/><path d="M${RX(d)} ${R0+46}V${R0+64}" stroke="${INK}" stroke-width="6"/>`+dkT(70,R0+84,'家',17)+dkT(RX(d),R0+84,`公園 ${M.d}m`,17);
 o+=man(RX(y),R0-4,[L1C,CB,L2C][s],'',M.play&&s!==1,t*2)+dkT(504,40,`${n1(t)}分後`,26,'end','font-weight:900')+dkT(260,112,t<.01?'出発する前':home?'家に着いた':['公園へ向かっている','公園で休んでいる','家へもどっている'][s],24,'middle','font-weight:900')+dkT(260,144,`家から ${Math.round(y)}m`,18);$('ua1').innerHTML=o;
 const F=frame('時間と、家からの道のり',30,5,1200,300,'x（分）','y（m）'),{X,Y}=F;let q=F.g+pl(F,[0,0],[a,d],L1C)+pl(F,[a,d],[b,d],CB)+pl(F,[b,d],[c,0],L2C)+(t>0?dsh(X(t),Y(y),X(t),372,'#8a9aa3',2):'');
 q+=spot(X(a),Y(d),L1C)+spot(X(b),Y(d),CB)+spot(X(c),Y(0),L2C)+now(X(t),Y(y));paint('ua2',q);setC('uah1',X(a),Y(d));setC('uah2',X(b),Y(d));setC('uah3',X(c),Y(0));
 segs('uaeq',[[le(0,M.a),`${YV} ＝ ${v1}${XV}`,L1C],[le(M.a,M.b),`${YV} ＝ ${M.d}`,CB],[le(M.b,M.c),`${YV} ＝ −${v2}${XV} ＋ ${v2*M.c}`,L2C]],t>.01&&!home?s:-1);
 txt('uago',home?'もう一度はじめから':M.play?'止める':M.m>0?'続きを動かす':'出発する');setv('uam',t/30*100,M.play);$('uamo').textContent=n1(t)+'分';
 put('uasay',home||t<.01?'グラフの<b>傾き</b>が速さです。右上がりは進む、水平は止まる、右下がりはもどる所です。':[`${M.d} ÷ ${M.a} ＝ ${v1} なので、<b>分速${v1}m</b>で進んでいます。グラフの傾きも <b>${v1}</b> です。`,`道のりが変わらないので、グラフは<b>水平</b>です。${M.b-M.a}分間、止まっています。`,`${M.d}m を ${M.c-M.b}分でもどるので、<b>分速${v2}m</b>です。もどるときの傾きは<b>負の数</b>になります。`][s])};
const r5=v=>Math.round(v/5)*5,r3=v=>Math.round(v/300)*300,px=p=>(p.x-70)/424*30,py=p=>(372-p.y)/300*1200,put2=(k,v)=>{g.hold(k,v);M[k]=k==='d'?r3(v):r5(v)};
dragOn('ua2','uah1',p=>{put2('a',clamp(px(p),5,M.b-5));put2('d',clamp(py(p),300,1200))},null,()=>g.free('a','d'));dragOn('ua2','uah2',p=>{put2('b',clamp(px(p),M.a+5,M.c-5));put2('d',clamp(py(p),300,1200))},null,()=>g.free('b','d'));dragOn('ua2','uah3',p=>put2('c',clamp(px(p),M.b+5,30)),null,()=>g.free('c'));
$('uago').onclick=()=>{if(M.m>=M.c)M.m=0;M.play=!M.play;M.key=''};inp('uam',v=>{M.play=false;M.m=Math.min(M.c,v/100*30);M.key=''});
animate($('ua1'),step);
parts.trip={get:()=>({go:M.a,far:M.d,rest:M.b,back:M.c,m:M.play?0:M.m}),start:d=>{if(d){M.a=d.go;M.d=d.far;M.b=d.rest;M.c=d.back;M.m=d.m}M.play=false;g.clear();M.key='';setv('uam',M.m/30*100,1);step(0)}};
}

/* ---- 2. 動く点と面積 ---- */
{
const M={h:4,w:6,v:1,m:0,mx:0,play:false,key:''},g=glide(),S=40,CC=[L1C,'#6b7f8a',L2C];hits('ub1',['ubh1']);
const end=()=>(2*M.w+M.h)/M.v,area=(s,h,w)=>s<=w?h*s/2:s<=w+h?h*w/2:h*(2*w+h-s)/2,where=(s,h,w)=>s<=w?[s,0]:s<=w+h?[w,s-w]:[2*w+h-s,h];
const step=dt=>{if(M.play){M.m+=dt*1.6*(M.v>1?.7:1);if(M.m>=end()){M.m=end();M.play=false}}M.mx=Math.max(M.mx,M.m);const gk=g.step({h:M.h,w:M.w},dt),k=[gk,M.h,M.w,M.v,M.m.toFixed(3),M.mx.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;
 const{h,w}=g.V,t=M.m,s=Math.min(t*M.v,2*w+h),ar=area(s,h,w),x0=260-w*S/2,y1=222+h*S/2,X=v=>x0+v*S,Y=v=>y1-v*S,[px,py]=where(s,h,w),sg=s<w?0:s<=w+h?1:2,T=[M.w/M.v,(M.w+M.h)/M.v,end()];
 let o=card(`長方形の辺の上を、点Pが動く（秒速${M.v}cm）`)+`<rect x="${X(0)}" y="${Y(h)}" width="${w*S}" height="${h*S}" fill="#fff"/><path d="M${X(0)} ${Y(h)}V${Y(0)}L${X(px)} ${Y(py)}Z" fill="#ffe08a"/><rect x="${X(0)}" y="${Y(h)}" width="${w*S}" height="${h*S}" fill="none" stroke="${INK}" stroke-width="4"/>`;
 o+=`<path d="M${X(0)} ${Y(0)}H${X(w)}" stroke="${CC[0]}" stroke-width="6"/><path d="M${X(w)} ${Y(0)}V${Y(h)}" stroke="${CC[1]}" stroke-width="6"/><path d="M${X(w)} ${Y(h)}H${X(0)}" stroke="${CC[2]}" stroke-width="6"/><path d="M${X(0)} ${Y(h)}V${Y(0)}" stroke="${SLC}" stroke-width="8"/>`;
 if(px>.15)o+=dsh(X(0),Y(py),X(px),Y(py),ITC,4)+(px>1?oT(X(px/2),Y(py)+(sg===2||py>h*.7?26:-12),`高さ ${n1(px)}cm`,ITC,17):'');
 o+=dkT(X(0)-18,Y(h)-6,'A',22)+dkT(X(0)-18,Y(0)+20,'B',22)+dkT(X(w)+20,Y(0)+20,'C',22)+dkT(X(w)+20,Y(h)-6,'D',22)+oT(X(0)-14,Y(h/2)+6,`${M.h}cm`,SLC,17,'end')+dkT(X(w/2),Y(0)+30,`${M.w}cm`,17);
 o+=`<circle cx="${X(px)}" cy="${Y(py)}" r="14" fill="${PTC}" stroke="#fff" stroke-width="3"/><text x="${X(px)}" y="${Y(py)+6}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:900">P</text>`+dkT(260,404,`三角形ABPの面積 ${n1(ar)}cm²`,21,'middle','font-weight:900');paint('ub1',o);setC('ubh1',X(px),Y(py));
 const F=frame('時間と面積',24,4,24,4,'x（秒）','y（cm²）');let q=F.g;const pts=[[0,0],[w/M.v,h*w/2],[(w+h)/M.v,h*w/2],[(2*w+h)/M.v,0]];for(let i=0;i<3;i++){const a=pts[i],b=pts[i+1];if(M.mx<=a[0])break;const u=Math.min(1,(M.mx-a[0])/(b[0]-a[0]));q+=pl(F,a,[lerp(a[0],b[0],u),lerp(a[1],b[1],u)],CC[i])}
 q+=dsh(F.X(t),F.Y(ar),F.X(t),372,'#8a9aa3',2)+dsh(F.X(t),F.Y(ar),70,F.Y(ar),'#8a9aa3',2)+now(F.X(t),F.Y(ar));$('ub2').innerHTML=q;
 const c=M.h*M.v/2;segs('ubeq',[[`BC上　${le(0,T[0])}`,`${YV} ＝ ${c===1?'':c}${XV}`,CC[0]],[`CD上　${le(T[0],T[1])}`,`${YV} ＝ ${M.h*M.w/2}`,CC[1]],[`DA上　${le(T[1],T[2])}`,`${YV} ＝ −${c===1?'':c}${XV} ＋ ${M.h*(2*M.w+M.h)/2}`,CC[2]]],t>.01&&t<end()-.01?sg:-1);
 txt('ubgo',M.m>=end()?'もう一度はじめから':M.play?'止める':M.m>0?'続きを動かす':'点Pを動かす');setv('ubt',t/end()*100,M.play);$('ubto').textContent=n1(t)+'秒';$('ubwo').textContent=M.w+'cm';$('ubho').textContent=M.h+'cm';press($('ubv1'),M.v===1);press($('ubv2'),M.v===2);
 put('ubsay',t<.01||t>=end()-.01?`底辺を<b style="color:light-dark(${SLC},#ff9a3d)">AB</b>と見ると、変わるのは<b>高さ</b>だけです。点Pが<b>角を曲がるたびに</b>、式が変わります。`:[`PがBC上にあるとき、高さはBPで <b>${M.v===1?'':M.v}${XV} cm</b>。面積は<b>ふえて</b>いきます。`,'PがCD上にあるとき、高さはBCのまま<b>変わりません</b>。だから、面積も変わりません。',`PがDA上にあるとき、高さはAPで <b>（${2*M.w+M.h} − ${M.v===1?'':M.v}${XV}）cm</b>。面積は<b>へって</b>いきます。`][sg])};
const z=()=>{M.m=M.mx=0;M.play=false;M.key=''};
// 指の場所にいちばん近い辺の上へ
dragOn('ub1','ubh1',p=>{const{h,w}=M,x=(p.x-(260-w*S/2))/S,y=(222+h*S/2-p.y)/S,c=[clamp(x,0,w),w+clamp(y,0,h),w+h+clamp(w-x,0,w)].map(s=>{const[a,b]=where(s,h,w);return[s,Math.hypot(a-x,b-y)+Math.abs(s-M.m*M.v)*.02]}).sort((a,b)=>a[1]-b[1])[0][0];M.play=false;M.m=c/M.v},()=>M.play=false);
$('ubgo').onclick=()=>{if(M.m>=end())z();M.play=!M.play;M.key=''};inp('ubt',v=>{M.play=false;M.m=v/100*end();M.key=''});inp('ubw',v=>{if(v!==M.w){M.w=v;z()}},g.live('w'));inp('ubh',v=>{if(v!==M.h){M.h=v;z()}},g.live('h'));[1,2].forEach(v=>$('ubv'+v).onclick=()=>{if(M.v!==v){M.v=v;z()}});
animate($('ub1'),step);
parts.mover={get:()=>({hei:M.h,wid:M.w,v:M.v,m:M.play?0:M.m}),start:d=>{if(d){M.h=d.hei;M.w=d.wid;M.v=d.v;M.m=d.m}M.mx=M.m;M.play=false;g.clear();M.key='';setv('ubw',M.w,1);setv('ubh',M.h,1);setv('ubt',M.m/end()*100,1);step(0)}};
}

/* ---- 3. 直線と三角形 ---- */
{
const M={a:-1,b:5,p:[3,4],half:false,key:''},g=glide();hits('uc1',['uch1','uch2','uch3']);
const line=(x,p)=>p[0]===x?null:[Q(p[1],p[0]-x),Q(-p[1]*x,p[0]-x)],eq=l=>(r=>r?eqL(...r):`${XV} ＝ ${nh(l)}`);
const ray=(x,px,py,c,w,e='')=>Math.abs(px-x)<.03?`<path d="M${gx(x)} ${gy(6.1)}V${gy(-6.1)}" stroke="${c}" stroke-width="${w}" ${e}/>`:lnG(py/(px-x),-py*x/(px-x),c,w,e);
const step=dt=>{const gk=g.step({a:M.a,b:M.b,x:M.p[0],y:M.p[1],k:M.half?1:0},dt),k=[gk,M.a,M.b,M.p,M.half].join();if(k===M.key)return;M.key=k;const{a,b,x,y}=g.V,kk=g.V.k,mid=(a+b)/2,bs=M.b-M.a,ht=Math.abs(M.p[1]),ar=bs*ht/2,m=Q(M.a+M.b,2);
 const T=(u,v,c,o)=>`<path d="M${gx(u)} ${gy(0)}L${gx(v)} ${gy(0)}L${gx(x)} ${gy(y)}Z" fill="${c}" opacity="${o}"/>`;
 let o=plane()+(kk<1?T(a,b,'#ffe08a',.6*(1-kk)):'')+(kk>0?T(a,mid,'#9fd0ee',.7*kk)+T(mid,b,'#a9dcbf',.7*kk):'')+ray(a,x,y,L1C,5)+ray(b,x,y,L2C,5)+bar5(a,0,b,0,SLC,9);
 if(kk>.02)o+=ray(mid,x,y,PTC,5,`opacity="${kk}"`);else o+=dsh(gx(x),gy(y),gx(x),gy(0),ITC,5);
 const dn=y>0?1:-1,far=Math.abs(x-mid)<1.4?-1.7:0;o+=oT(gx(mid+far),gy(0)+(dn>0?42:-28),`底辺 ${bs}`,SLC,19)+(kk<.02?oT(gx(x)+(x>5?-12:12),gy(y/2)+6,`高さ ${ht}`,ITC,19,x>5?'end':'start'):'');
 if(kk>.5)o+=`<circle cx="${gx(mid)}" cy="${gy(0)}" r="9" fill="${PTC}" stroke="#fff" stroke-width="2.5"/>`+oT(gx(mid)+(far?16:0),gy(0)+(dn>0?-16:28),'M',PTC,20);
 o+=dotG(a,0,L1C,13)+dotG(b,0,L2C,13)+dotG(x,y,PTC,13)+oT(gx(a)-22,gy(0)-14*dn+(dn>0?0:10),'A',L1C,22)+oT(gx(b)+24,gy(0)-14*dn+(dn>0?0:10),'B',L2C,22)+oT(gx(x)+(x>6?-24:24),gy(y)+(y>0?-8:22),`P`,PTC,22);paint('uc1',o);setC('uch1',gx(a),gy(0));setC('uch2',gx(b),gy(0));setC('uch3',gx(x),gy(y));
 const la=line(M.a,M.p),lb=line(M.b,M.p);$('uceq').innerHTML=`<span style="color:${L1C}">${eq(M.a)(la)}</span><br><span style="color:${L2C}">${eq(M.b)(lb)}</span>`;
 cells('uccell',[['底辺 AB',`${nh(M.b)} − ${M.a<0?`(${nh(M.a)})`:M.a} ＝ ${bs}`],['高さ',ht],['面積',`<span style="color:light-dark(#b81a30,#ff8a97)">${qh(Q(bs*ht,2))}</span>`]]);
 press($('uck'),M.half);txt('uck',M.half?'もとの三角形にもどす':'面積を2等分する直線を見る');
 if(M.half){const lm=Q(M.p[0])[0]*m[1]===m[0]?null:(()=>{const s=qd(Q(M.p[1]),qs(Q(M.p[0]),m));return[s,qm([-s[0],s[1]],m)]})();put('ucsay',`ABの真ん中 M(${qh(m)}, 0) とPを結びます。<b>底辺が半分ずつで、高さが同じ</b>なので、面積は ${qh(Q(bs*ht,4))} ずつになります。直線PMの式は <b>${lm?eqL(...lm):`${XV} ＝ ${qh(m)}`}</b> です。`)}
 else put('ucsay',`三角形PABの面積は、<b>底辺 × 高さ ÷ 2</b>。底辺は${XV}軸の上の長さ、高さは<b>Pの${YV}座標</b>${M.p[1]<0?'（の絶対値）':''}です。`)};
const X=p=>(p.x-310)/36,Y=p=>(225-p.y)/36,hx=(h,k,f)=>dragOn('uc1',h,p=>{const v=f(X(p));g.hold(k,v);M[k]=Math.round(v)||0},null,()=>g.free(k));hx('uch1','a',v=>clamp(v,-7,M.b-2));hx('uch2','b',v=>clamp(v,M.a+2,7));
dragOn('uc1','uch3',p=>{const s=M.p[1]>0?1:-1,x=clamp(X(p),-7,7),v=Y(p),y=Math.abs(v)<1?(v*s>-.6?s:-s):clamp(v,-5,5);g.hold('x',x);g.hold('y',y);M.p=[Math.round(x)||0,Math.round(y)]},null,()=>g.free('x','y'));
$('uck').onclick=()=>M.half=!M.half;
animate($('uc1'),step);
parts.tri={get:()=>({l:M.a,r:M.b,P:[...M.p],half:M.half}),start:d=>{if(d){M.a=d.l;M.b=d.r;M.p=d.P;M.half=d.half}g.clear();M.key='';step(0)}};
}

/* ---- 4. 料金くらべ ---- */
{
const M={b:2000,x:50,c:false,key:''},g=glide(),XM=250,X=x=>84+x/XM*500,Y=y=>392-y/6000*350;hits('ud1',['udh1']);
const P=b=>[['A',20,1000,L1C],['B',10,b,L2C],...(M.c?[['C',0,4000,C3]]:[])],val=(p,x)=>p[1]*x+p[2];
// いちばん安いプランと、入れかわる所
const best=L=>{const cut=[0,XM];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const x=(L[j][2]-L[i][2])/(L[i][1]-L[j][1]);if(x>0&&x<XM)cut.push(x)}cut.sort((a,b)=>a-b);const o=[];for(let i=1;i<cut.length;i++){if(cut[i]-cut[i-1]<1e-6)continue;const m=(cut[i]+cut[i-1])/2,p=L.reduce((a,c)=>val(c,m)<val(a,m)-1e-9?c:a);if(o.length&&o.at(-1)[2][0]===p[0])o.at(-1)[1]=cut[i];else o.push([cut[i-1],cut[i],p])}return o};
const step=dt=>{const gk=g.step({b:M.b,x:M.x,k:M.c?1:0},dt),k=[gk,M.b,M.x,M.c].join();if(k===M.key)return;M.key=k;const V=g.V,L=P(V.b),LS=P(M.b),S=best(L),SS=best(LS),x=V.x;
 let o=cardW(),d='';for(let i=50;i<=XM;i+=50){d+=`M${X(i)} ${Y(6000)}V${Y(0)}`;o+=dkT(X(i),Y(0)+40,i,15)}for(let i=1000;i<=6000;i+=1000){d+=`M${X(0)} ${Y(i)}H${X(XM)}`;o+=dkT(X(0)-8,Y(i)+5,i,15,'end')}o+=`<path d="${d}" stroke="#dbe5ea" stroke-width="1.4"/>`;
 for(const[l,r,p]of S)o+=`<rect x="${X(l)}" y="${Y(0)+3}" width="${X(r)-X(l)}" height="20" fill="${p[3]}" opacity=".85"/>`+(X(r)-X(l)>70?`<text x="${(X(l)+X(r))/2}" y="${Y(0)+18}" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:900">${p[0]}が安い</text>`:'');
 for(const p of L){const y1=Math.min(6000,val(p,XM)),x1=p[1]?(y1-p[2])/p[1]:XM;o+=`<path d="M${X(0)} ${Y(p[2])}L${X(x1)} ${Y(y1)}" stroke="${p[3]}" stroke-width="4" opacity=".4"/>`+oT(X(XM)+8,Y(val(p,XM))+(p[0]==='C'?(Math.abs(V.b+2500-4000)<600?(V.b+2500>4000?18:-4):6):p[0]==='B'&&M.c&&Math.abs(V.b+2500-4000)<600?(V.b+2500>4000?-4:20):6),p[0],p[3],22,'start')}
 for(const[l,r,p]of S)o+=`<path d="M${X(l)} ${Y(val(p,l))}L${X(r)} ${Y(val(p,r))}" stroke="${p[3]}" stroke-width="8"/>`;
 for(let i=1;i<S.length;i++){const u=S[i][0],v=val(S[i][2],u);o+=dsh(X(u),Y(v),X(u),Y(0),PTC,2.5)+`<circle cx="${X(u)}" cy="${Y(v)}" r="9" fill="#ffd21f" stroke="${PTC}" stroke-width="4"/>`}
 o+=`<path d="M${X(0)} ${Y(6000)-6}V${Y(0)}H${X(XM)+10}" fill="none" stroke="${INK}" stroke-width="3"/>`+dkT(20,24,'料金（円）',15,'start')+dkT(X(XM)+16,Y(0)+40,'分',15,'start')+dkT(X(0)-8,Y(0)+40,'時間',14,'end');
 o+=`<path d="M${X(x)} ${Y(0)}V${Y(6000)}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 5"/>`;for(const p of L)o+=`<circle cx="${X(x)}" cy="${Y(val(p,x))}" r="8" fill="#fff" stroke="${p[3]}" stroke-width="5"/>`;
 o+=`<g transform="translate(${X(x).toFixed(1)} ${Y(0)+12})"><circle r="17" fill="${INK}" stroke="#fff" stroke-width="3"/><path d="M-10 0l6 -6v12ZM10 0l-6 -6v12Z" fill="#fff"/></g>`;paint('ud1',o);setC('udh1',X(x),Y(0)+12);
 const pr=LS.map(p=>val(p,M.x)),mn=Math.min(...pr),NM={A:'プランA',B:'プランB',C:'使い放題 C'},h=LS.map((p,i)=>`<div class="rng" style="--r:${p[3]}"><span>${NM[p[0]]}<br><small>${p[1]?`${YV} ＝ ${p[1]}${XV} ＋ ${p[2]}`:`${YV} ＝ ${p[2]}`}</small></span><b>${pr[i]}円${pr[i]===mn?'<em>安い</em>':''}</b></div>`).join('');if($('udl').dataset.h!==h){$('udl').innerHTML=h;$('udl').dataset.h=h}
 $('udx').innerHTML=`${M.x}分使うとき`;$('udbo').textContent=M.b+'円';press($('udc'),M.c);txt('udc',M.c?'使い放題プランを消す':'使い放題プランともくらべる');
 put('udsay',`<b>交点</b>で料金が等しくなり、安いプランが入れかわります。いちばん安いのは、${SS.map(([l,r,p])=>`${!l?`${n1(r)}分まで`:r<XM?`${n1(l)}分から${n1(r)}分まで`:`${n1(l)}分から`}は<b>${p[0]}</b>`).join('、')}です。`)};
inp('udb',v=>M.b=v,g.live('b'));$('udc').onclick=()=>M.c=!M.c;dragOn('ud1','udh1',p=>{const v=clamp((p.x-84)/500*XM,0,XM);g.hold('x',v);M.x=Math.round(v/10)*10},null,()=>g.free('x'));
animate($('ud1'),step);
parts.fee={get:()=>({base:M.b,x:M.x,c3:M.c}),start:d=>{if(d){M.b=d.base;M.x=d.x;M.c=d.c3}g.clear();M.key='';setv('udb',M.b,1);step(0)}};
}

/* ---- 5. 段のある水そう ---- */
{
// 水そうは幅2・高さ32。下の部分の幅は f 倍（水面は、広い所で毎分2cm、せまい所で毎分 2/f cm 上がる）
const M={h:16,f:.5,m:0,play:false,key:''},g=glide(),H0=32,X0=110,W=300,Y0=376,K=8.6;hits('ue1',['ueh1']);
const t1=(h,f)=>h*f/2,end=(h,f)=>t1(h,f)+(H0-h)/2,dep=(t,h,f)=>t<=t1(h,f)?t*2/f:Math.min(H0,h+(t-t1(h,f))*2);
const step=dt=>{const E=end(M.h,M.f);if(M.play){M.m+=dt*1.8;if(M.m>=E){M.m=E;M.play=false}}M.m=Math.min(M.m,E);const gk=g.step({h:M.h,f:M.f},dt),k=[gk,M.h,M.f,M.m.toFixed(3),M.play].join();if(k===M.key)return;M.key=k;const{h,f}=g.V,t=M.m,y=dep(t,h,f),a=t1(h,f),s=t<a?0:1,e=end(h,f),Y=v=>Y0-v*K,xs=X0+W*f,r=2/M.f,T=t1(M.h,M.f);
 let o=card('同じ勢いで、水を入れ続ける')+`<path d="M40 58H${X0+50}V80" fill="none" stroke="#7d8f9a" stroke-width="20" stroke-linejoin="round"/>`+(M.play?`<rect x="${X0+43}" y="80" width="14" height="${Math.max(0,Y(y)-80)}" fill="#7fc4ea"/>`:'');
 o+=`<rect x="${X0}" y="${Y(Math.min(y,h))}" width="${xs-X0}" height="${Math.min(y,h)*K}" fill="#ffc587"/>`+(y>h?`<rect x="${X0}" y="${Y(y)}" width="${W}" height="${(y-h)*K}" fill="#9fd0ee"/>`:'')+`<path d="M${xs} ${Y0}V${Y(h)}H${X0+W}V${Y0}Z" fill="#c3ccd1"/><path d="M${X0} 96V${Y0}H${X0+W}V96" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${xs} ${Y0}V${Y(h)}H${X0+W}" fill="none" stroke="${INK}" stroke-width="4"/>`;
 o+=dkT((xs+X0+W)/2,Y(h/2)+6,h>5?`段 ${M.h}cm`:'',17)+`<path d="M${X0-18} ${Y0}V${Y(y).toFixed(1)}M${X0-25} ${Y0}h14M${X0-25} ${Y(y).toFixed(1)}h14" stroke="${INK}" stroke-width="2.5"/>`+oT(X0-30,(Y0+Y(y))/2+6,`${n1(y)}cm`,INK,19,'end')+dkT(504,40,`${n1(t)}分後`,26,'end','font-weight:900')+spot(xs,Y(h),PTC,13)+dkT(260,410,t<.01?'赤い○で、段の大きさを変えられる':s?'広い所：水面はゆっくり上がる':'せまい所：水面は速く上がる',18,'middle','font-weight:900');paint('ue1',o);setC('ueh1',xs,Y(h));
 const F=frame('時間と水の深さ',16,2,32,4,'x（分）','y（cm）');let q=F.g+pl(F,[0,0],[a,h],SLC,3,'opacity=".3"')+pl(F,[a,h],[e,H0],L1C,3,'opacity=".3"');if(t>0)q+=pl(F,[0,0],[Math.min(t,a),Math.min(y,h)],SLC,7);if(t>a)q+=pl(F,[a,h],[t,y],L1C,7);
 if(t>=a-1e-6)q+=dsh(F.X(a),F.Y(h),F.X(a),372,PTC,2.5)+dsh(F.X(a),F.Y(h),70,F.Y(h),PTC,2.5)+`<circle cx="${F.X(a)}" cy="${F.Y(h)}" r="8" fill="${PTC}"/>`+oT(F.X(a)+14,F.Y(h)+22,'段の高さ',PTC,15,'start');q+=now(F.X(t),F.Y(y));$('ue2').innerHTML=q;
 segs('ueeq',[[le(0,T),`${YV} ＝ ${r}${XV}`,SLC],[le(T,E),`${YV} ＝ 2${XV}${M.h-2*T?` ＋ ${M.h-2*T}`:''}`,L1C]],t>.01&&t<E-.01?s:-1);
 txt('uego',t>=E?'もう一度はじめから':M.play?'止める':t>0?'続きを入れる':'水を入れる');setv('uet',t/E*100,M.play);$('ueto').textContent=n1(t)+'分';
 put('uesay',`段の下は、底面積が広い所の<b>${r===4?'半分':'4分の1'}</b>なので、水面の上がる速さは<b>${r/2}倍</b>（毎分${r}cm）です。グラフが<b>折れ曲がる所</b>が、段の高さになります。`)};
dragOn('ue1','ueh1',p=>{const h=clamp((Y0-p.y)/K,8,24),f=clamp((p.x-X0)/W,.25,.5);g.hold('h',h);g.hold('f',f);const a=Math.round(h/8)*8,b=f<.375?.25:.5;if(a!==M.h||b!==M.f){M.h=a;M.f=b;M.m=0;M.play=false}},null,()=>g.free('h','f'));
$('uego').onclick=()=>{if(M.m>=end(M.h,M.f))M.m=0;M.play=!M.play;M.key=''};inp('uet',v=>{M.play=false;M.m=v/100*end(M.h,M.f);M.key=''});
animate($('ue1'),step);
parts.steptank={get:()=>({hei:M.h,f:M.f,m:M.play?0:M.m}),start:d=>{if(d){M.h=d.hei;M.f=d.f;M.m=d.m}M.play=false;g.clear();M.key='';setv('uet',M.m/end(M.h,M.f)*100,1);step(0)}};
}
Object.assign(LNF,{frame,now,txt,segs,spot});
}
