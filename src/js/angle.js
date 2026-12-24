// 理科：地球上の時刻と方位／日周運動と年周運動の角度
/* ---- 時刻と方位 ---- */
{
night('pl','北極の真上から見た地球','',50);night('pk','その場所から見た南の空','',70);
// t：時刻  s：太陽のある向き（画面の角度。0＝右、90＝上）
const M={t:18,st:18,s:0,ss:0,hd:false,ht:false,play:false,key:''},X=260,Y=222,R=104,D4=[['正午',12],['夕方',18],['真夜中',0],['明け方',6]];
const pt=(a,r)=>[X+r*cosD(a),Y-r*sinD(a)];
const step=dt=>{if(M.play)M.t+=dt*2;M.st=M.play?M.t:ease(M.st,M.t,dt,6);M.ss=ease(M.ss,M.s,dt,5);const k=[M.st.toFixed(3),M.st%1===0,M.ss.toFixed(2),M.ss%1===0,M.hd,M.ht].join();if(k===M.key)return;M.key=k;
 const L=15*(M.st-12),a=M.ss+L,alt=cosD(L),t=((M.st%24)+24)%24;let o='';
 for(let i=-2;i<=2;i++)o+=`<g transform="translate(${X} ${Y}) rotate(${-M.ss})"><path d="M${i?214:240} ${i*27}H${i?176:194}m11 -6l-11 6l11 6" fill="none" stroke="#ffd84a" stroke-width="3"/></g>`;
 o+=half(X,Y,R,-M.ss,'#4aa8e8');for(let g=0;g<360;g+=30)o+=`<path d="M${pt(a+g,16)}L${pt(a+g,R)}" stroke="#fff" opacity=".22"/>`;o+=`<circle cx="${X}" cy="${Y}" r="${R*.6}" fill="none" stroke="#fff" opacity=".22"/><circle cx="${X}" cy="${Y}" r="5" fill="#fff"/>`+T(X,Y+23,'北極','style="font-size:14px"');
 if(!M.ht)for(const[n,h]of D4){const b=M.ss+15*(h-12),q=pt(b,R-27);if(Math.abs(near180(b-a))>26)o+=T(q[0],q[1]+6,n,'style="font-size:16px"')}
 // 自転の向き
 const r0=pt(a+128,R+20),r1=pt(a+172,R+20);o+=`<path d="M${r0}A${R+20} ${R+20} 0 0 0 ${r1}" fill="none" stroke="#7be0c3" stroke-width="4"/><path d="M0 0L-9 15H9Z" fill="#7be0c3" transform="translate(${r1}) rotate(${-(a+172)})"/>`;const rq=pt(a+150,R+42);o+=`<text x="${rq[0]}" y="${rq[1]+5}" text-anchor="middle" class="w" style="font-size:14px;fill:#7be0c3!important">自転</text>`;
 const C=pt(a,R+8);for(const[n,d]of[['北',180],['東',90],['南',0],['西',-90]]){const len=n==='北'?52:60,e=[C[0]+len*cosD(a+d),C[1]-len*sinD(a+d)];o+=`<path d="M${C}L${e}" stroke="#ffe27a" stroke-width="3"/><circle cx="${e[0]}" cy="${e[1]}" r="15" fill="#ffe27a" stroke="#14203a" stroke-width="2"/><text x="${e[0]}" y="${e[1]+6}" text-anchor="middle" style="font-size:17px;fill:#14203a">${M.hd?'？':n}</text>`}
 o+=`<g transform="translate(${pt(a,R)}) rotate(${90-a})"><path d="M-26 0H26" stroke="#7bd46a" stroke-width="5"/><path d="M0 -2V-17" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cy="-25" r="8" fill="#fff" stroke="#14203a" stroke-width="1.5"/></g>`;
 $('plD').innerHTML=o;$('plh').setAttribute('cx',pt(a,R+8)[0]);$('plh').setAttribute('cy',pt(a,R+8)[1]);
 const day=clamp(alt/.25,0,1),dusk=clamp(1-Math.abs(alt)/.28,0,1),q=[X+L2(L)/90*215,335-190*alt];
 let g=`<rect width="520" height="430" fill="#6fbdf0" opacity="${day.toFixed(2)}"/><rect width="520" height="430" fill="url(#pkK)" opacity="${(dusk*.8).toFixed(2)}"/>`;if(alt>-.12)g+=sunDisc('pk',q[0],q[1],20);
 g+='<path d="M0 352C70 336 110 350 170 346S300 354 360 345S470 338 520 350V430H0Z" fill="#20351f"/>'+[[36,'東'],[260,'南'],[484,'西']].map(([x,n])=>T(x,398,M.hd?'？':n,'style="font-size:24px"')).join('');
 const nm=alt>.28?(t<11?'午前':t<=13?'昼（正午ごろ）':'午後'):alt<-.28?(Math.abs(near180(L-180))<20?'真夜中':t>12?'夜':'夜明け前'):t<12?'明け方':'夕方';
 g+=T(260,78,M.ht?'？時':clockText(t),'style="font-size:34px"')+T(260,112,M.ht?'':nm,'style="font-size:20px"');$('pkD').innerHTML=g;
 put('plsy',M.ht||M.hd?'かくした所を予想してから、もう一度ボタンを押して確かめよう。':`今いるのは<b>${nm}</b>の場所です。${alt>.12?'太陽の光があたる側なので昼':alt<-.12?'太陽の光があたらない側なので夜':t<12?'夜の側から昼の側へ入るところなので、日の出のころ':'昼の側から夜の側へ入るところなので、日の入りのころ'}です。`);
 setv('plt',t,M.play);$('plto').textContent=M.ht?'？':clockText(t);$('plp').textContent=M.play?'止める':'自転させる';$('plhd').textContent=M.hd?'方位を見せる':'方位をかくす';$('plht').textContent=M.ht?'時刻を見せる':'時刻をかくす';
 D4.forEach(([,h],i)=>press($('pl'+'abcd'[i]),!M.ht&&Math.abs(((t-h+36)%24)-12)<.1))};
const L2=L=>near180(L);
$('pl').insertAdjacentHTML('beforeend','<circle id="plh" r="50" fill="transparent" class="grab"/>');
spin('pl','plh',X,Y,(x,y)=>{M.play=false;M.key='';M.t=wrap(M.st,12+(Math.atan2(y,x)/RAD-M.ss)/15,24)});
D4.forEach(([,h],i)=>$('pl'+'abcd'[i]).onclick=()=>{M.play=false;M.key='';M.t=wrap(M.st,h,24)});
inp('plt',v=>{M.play=false;M.st=M.t=v;M.key=''});$('plp').onclick=()=>{M.play=!M.play;M.t=M.st;M.key=''};$('pls').onclick=()=>M.s+=90;
$('plhd').onclick=()=>M.hd=!M.hd;$('plht').onclick=()=>M.ht=!M.ht;
animate($('pl'),step);
parts.place={get:()=>({t:M.t,s:M.s,hd:M.hd,ht:M.ht}),start:d=>{if(d)Object.assign(M,d,{st:d.t,ss:d.s});M.play=false;M.key='';setv('plt',M.t,1);step(0)}};
}

/* ---- 動く角度（日周運動と年周運動） ---- */
{
night('an','空の図','',80);night('ad','動いた角度','',0);
// h：時間の差  d：日数の差  b：はじめの位置（空の図での角度）
const M={h:3,d:0,sh:3,sd:0,b:0,sb:0,north:false,key:''},DY=365,CO='#ffb35c',CB='#7fc4ff';
const BN=[['東の地平線',0],['南東',45],['真南（南中）',90]],BB=[['右（東側）',0],['真上',90],['左（西側）',180]];
const nm=v=>{const m=v/DY*12;return Math.abs(m-Math.round(m))<.02&&m>.5?`${Math.round(v)}日（${Math.round(m)}か月）`:`${Math.round(v)}日`};
const hh=v=>{const a=Math.abs(v),h=Math.floor(a+1e-6),m=Math.round((a-h)*60);return(h?h+'時間':'')+(m?m+'分':'')||'0時間'};
const deg=v=>`${Math.abs(v)<.05?0:+Math.abs(v).toFixed(1)}°`;
$('an').insertAdjacentHTML('beforeend','<circle id="anh" r="52" fill="transparent" class="grab"/>');
// 星座を指で動かすと、時刻のちがいが変わる（30分きざみ）
dragOn('an','anh',p=>{const N=M.north,a=Math.atan2((N?212:352)-p.y,N?p.x-260:260-p.x)/RAD,now=M.sb+M.d/DY*360+M.h*15;M.h=clamp(Math.round((M.h+near180(a-now)/15)*2)/2,-12,12);setv('ahr',M.h,1)});
const step=dt=>{M.sh=ease(M.sh,M.h,dt,9);M.sd=ease(M.sd,M.d,dt,7);M.sb=ease(M.sb,M.b,dt,7);const k=[M.sh.toFixed(3),M.sh%1===0,M.sd.toFixed(2),M.sd%1===0,M.sb.toFixed(2),M.sb%1===0,M.north,M.h,M.d].join();if(k===M.key)return;M.key=k;
 const A=M.sd/DY*360,H=M.sh*15,N=M.north,cx=260,cy=N?212:352,R=N?128:226,c=CON[N?'北斗七星':'オリオン座'],kS=N?3.1:3.2;
 // p：もとの位置から動いた角度。北の空は反時計回り、南の空は東（左）から西（右）
 const P=(p,r=R)=>N?[cx+r*cosD(M.sb+p),cy-r*sinD(M.sb+p)]:[cx-r*cosD(M.sb+p),cy-r*sinD(M.sb+p)];
 const arc=(a,b,r,col)=>{if(Math.abs(b-a)<.4)return'';const n=Math.ceil(Math.abs(b-a)/3),q=[];for(let i=0;i<=n;i++)q.push(P(a+(b-a)*i/n,r).map(v=>v.toFixed(1)));const e=P(b,r),f=P(b-Math.sign(b-a)*3,r),g=Math.atan2(e[1]-f[1],e[0]-f[0])/RAD;return`<path d="M${cx} ${cy}L${q.join('L')}Z" fill="${col}" opacity=".2"/><path d="M${q.join('L')}" fill="none" stroke="${col}" stroke-width="6"/><path d="M9 0L-9 10V-10Z" fill="${col}" transform="translate(${e}) rotate(${g})"/>`};
 const con=(p,op)=>{const q=P(p),g=N?-(M.sb+p+90):(M.sb+p-90)*.6;return`<g transform="translate(${q}) rotate(${g.toFixed(1)})">${conSVG(c,kS,op)}</g>`};
 let o='';const gr=[];for(let a=0;a<=(N?345:180);a+=15)gr.push(a);o+=gr.map(a=>{const e=N?[cx+(R+16)*cosD(a),cy-(R+16)*sinD(a)]:[cx-(R+16)*cosD(a),cy-(R+16)*sinD(a)];return`<path d="M${cx} ${cy}L${e}" stroke="#fff" stroke-width="${a%30?.8:1.6}" opacity="${a%30?.14:.26}"/>`}).join('')+`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff" stroke-dasharray="3 7" opacity=".4"/>`;
 o+=con(0,.38)+arc(0,A,R*.62,CB)+arc(A,A+H,R*.8,CO)+con(A+H,1);
 const lab=(p,r,s,col)=>{const q=P(p,r);return N||q[1]<325?`<text x="${q[0]}" y="${q[1]+6}" text-anchor="middle" class="w" style="font-size:18px;fill:${col}!important">${s}</text>`:''};
 if(Math.abs(A)>7)o+=lab(A/2,R*.46,'約'+Math.round(A)+'°',CB);if(Math.abs(H)>6)o+=lab(A+H/2,R*(Math.abs(A)>7?.95:.6),deg(H),CO);
 const b0=P(0,R+(N?42:0));if(N||M.sb<80)o+='';
 if(N)o+=`<circle cx="${cx}" cy="${cy}" r="6" fill="#ffe27a"/>`+T(cx,cy+26,'北極星','style="font-size:14px"')+'<path d="M0 408C90 396 160 406 260 402S440 396 520 406V430H0Z" fill="#20351f"/>'+T(110,426,'西','style="font-size:17px"')+T(260,426,'北','style="font-size:17px"')+T(410,426,'東','style="font-size:17px"');
 else o+='<path d="M0 354C90 346 160 356 260 352S440 346 520 354V430H0Z" fill="#20351f"/>'+T(30,398,'東','style="font-size:22px"')+T(260,398,'南','style="font-size:22px"')+T(490,398,'西','style="font-size:22px"');
 const tot=A+H,fin=M.sb+tot,und=!N&&(((fin%360)+360)%360>182&&((fin%360)+360)%360<358);
 if(und)o+=T(260,200,'星座は地平線の下です','style="font-size:20px"');$('anD').innerHTML=o;{const q=P(A+H);$('anh').setAttribute('cx',q[0]);$('anh').setAttribute('cy',q[1])}
 // 目もりの円
 const dial=(x,y,r,n,v,col,a,b)=>{let g=`<circle cx="${x}" cy="${y}" r="${r}" fill="#0c1529" stroke="#7f93bd" stroke-width="2"/>`;const V=clamp(v,-359.9,359.9),e=[x+r*sinD(V),y-r*cosD(V)];if(Math.abs(V)>.3)g+=`<path d="M${x} ${y}V${y-r}A${r} ${r} 0 ${Math.abs(V)>180?1:0} ${V>0?1:0} ${e}Z" fill="${col}" opacity=".75"/>`;for(let i=0;i<n;i++){const q=i*360/n;g+=`<path d="M${x+r*sinD(q)} ${y-r*cosD(q)}L${x+(r-9)*sinD(q)} ${y-(r-9)*cosD(q)}" stroke="#fff" stroke-width="1.6"/>`}return g+T(x,y+r+26,a,'style="font-size:16px"')+T(x,y+r+48,b,`style="font-size:15px;fill:${col}!important"`)};
 let g=dial(138,140,82,24,H,CO,'1周 24時間','1時間に15°')+dial(382,140,82,12,A,CB,'1周 1年','1か月に約30°・1日に約1°');
 const ln=(y,s,col,z=19)=>`<text x="260" y="${y}" text-anchor="middle" class="w" style="font-size:${z}px;fill:${col}!important">${s}</text>`,d=M.d,h=M.h,AT=d/DY*360,mo=d/DY*12,ok=Math.abs(mo-Math.round(mo))<.02&&mo>.5;
 g+=ln(318,`日周：15° × ${hh(h)}${h<0?'前':''} ＝ ${h<0?'−':''}${deg(h*15)}`,CO)+ln(350,ok?`年周：約30° × ${Math.round(mo)}か月 ＝ 約${Math.round(AT)}°`:`年周：約1° × ${Math.round(d)}日 ＝ 約${Math.round(AT)}°`,CB);
 const TT=AT+h*15,z=Math.abs(TT)<1.2;g+=ln(394,z?'合わせて 0°：もとの位置':`合わせて ${d?'約':''}${d?Math.round(Math.abs(TT)):+Math.abs(TT).toFixed(1)}° ${N?(TT>0?'反時計回り':'時計回り'):(TT>0?'西へ':'東へ')}`,'#fff',25);$('adD').innerHTML=g;
 put('asx',z&&d>1?`${nm(d)}後の同じ位置に見えるのは、<b>${hh(h)}早い時刻</b>です。年周運動で進んだ分を、日周運動でもどしています。`:N?'<b>北の空</b>：北極星を中心に、日周運動も年周運動も<b>反時計回り</b>に動きます。':'<b>南の空</b>：日周運動も年周運動も、<b>東から西へ</b>（左から右へ）動きます。');
 $('aho').textContent=h?`${hh(h)}${h<0?'前':'後'}`:'同じ時刻';$('ado').textContent=d?nm(d)+'後':'同じ日';press($('as0'),!N);press($('as1'),N);
 (N?BB:BN).forEach(([n,v],i)=>{const b=$('ab'+i);if(b.textContent!==n)b.textContent=n;press(b,M.b===v)});[1,2,6].forEach((v,i)=>press($('ah'+i),h===v));[1,30.4,91.2].forEach((v,i)=>press($('am'+i),Math.abs(d-[1,DY/12,DY/4][i])<.3))};
inp('ahr',v=>{M.h=v});inp('adr',v=>{M.d=M.sd=v});
[1,2,6].forEach((v,i)=>$('ah'+i).onclick=()=>{M.h=v;setv('ahr',v,1)});[1,DY/12,DY/4].forEach((v,i)=>$('am'+i).onclick=()=>{M.d=v;setv('adr',v,1)});
$('as0').onclick=()=>{M.north=false;M.b=M.sb=0;M.key=''};$('as1').onclick=()=>{M.north=true;M.b=M.sb=0;M.key=''};[0,1,2].forEach(i=>$('ab'+i).onclick=()=>M.b=(M.north?BB:BN)[i][1]);
$('aback').onclick=()=>{if(M.d<1){M.d=DY/12;setv('adr',M.d,1)}M.h=-(M.d*24/DY);setv('ahr',M.h,1)};$('azero').onclick=()=>{M.h=M.d=0;setv('ahr',0,1);setv('adr',0,1)};
animate($('an'),step);
parts.angle={get:()=>({h:M.h,d:M.d,b:M.b,north:M.north}),start:d=>{if(d)Object.assign(M,d,{sh:d.h,sd:d.d,sb:d.b});M.key='';setv('ahr',M.h,1);setv('adr',M.d,1);step(0)}};
}
