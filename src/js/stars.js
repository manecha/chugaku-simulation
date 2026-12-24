// 理科：星と星座の動き
// 星の位置は [赤経(時), 赤緯(度), 明るさ(大きいほど明るい)]。線は星の番号の組
// ra は「星座と公転」の図での方向。春分・夏至・秋分・冬至の真夜中に真南へ来るよう、90°ずつに丸めている
const CON={
 'オリオン座':{season:'冬',ra:90,alt:56,s:[[5.92,7.4,3],[5.42,6.4,2.4],[5.533,-.3,2.2],[5.604,-1.2,2.3],[5.679,-1.9,2.2],[5.242,-8.2,3],[5.796,-9.7,2.2]],l:[[0,1],[1,2],[2,3],[3,4],[0,4],[2,5],[4,6],[5,6]]},
 'しし座':{season:'春',ra:180,alt:70,s:[[10.14,12,2.8],[10.12,16.8,1.7],[10.33,19.8,2.2],[10.278,23.4,1.6],[9.879,26,1.6],[9.764,23.8,1.8],[11.235,20.5,2],[11.237,15.4,1.7],[11.818,14.6,2.3]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,8],[8,7],[7,0],[6,7]]},
 'さそり座':{season:'夏',ra:270,alt:30,s:[[16.09,-19.8,2],[16.005,-22.6,2.1],[15.98,-26.1,1.9],[16.353,-25.6,1.8],[16.49,-26.4,3],[16.598,-28.2,1.8],[16.836,-34.3,2.1],[16.864,-38,1.7],[16.91,-42.4,1.7],[17.2,-43.2,1.7],[17.622,-43,2.2],[17.793,-40.1,1.7],[17.708,-39,2],[17.56,-37.1,2.4]],l:[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13]]},
 'みずがめ座':{season:'秋',ra:0,alt:46,s:[[22.096,-.3,1.9],[21.526,-5.6,1.9],[22.361,-1.4,1.6],[22.48,0,1.7],[22.589,-.1,1.6],[22.421,1.4,1.5],[22.877,-7.6,1.7],[22.911,-15.8,1.9],[20.795,-9.5,1.6]],l:[[8,1],[1,0],[0,2],[2,3],[3,4],[3,5],[4,6],[6,7]]},
 '北斗七星':{s:[[11.06,61.8,2.6],[11.03,56.4,2.4],[11.9,53.7,2.3],[12.26,57,1.9],[12.9,56,2.6],[13.4,54.9,2.4],[13.79,49.3,2.5]],l:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]},
 'カシオペヤ座':{s:[[.15,59.2,2.3],[.675,56.5,2.4],[.945,60.7,2.3],[1.43,60.2,2.2],[1.907,63.7,1.9]],l:[[0,1],[1,2],[2,3],[3,4]]}};
const RAD=Math.PI/180,sinD=d=>Math.sin(d*RAD),cosD=d=>Math.cos(d*RAD);
const near180=d=>((d%360)+540)%360-180;
// 星座の絵。南の空と同じく、上が北・左が東
for(const c of Object.values(CON)){const n=c.s.length,r0=c.s.reduce((a,s)=>a+s[0],0)/n,d0=c.s.reduce((a,s)=>a+s[1],0)/n;c.p=c.s.map(([r,d])=>[-(r-r0)*15*cosD(d0),-(d-d0)])}
const conSVG=(c,k,op=1)=>`<g opacity="${op}"><path d="${c.l.map(([a,b])=>`M${c.p[a].map(v=>(v*k).toFixed(1))}L${c.p[b].map(v=>(v*k).toFixed(1))}`).join('')}" stroke="#9fc4ff" stroke-width="1.6" opacity=".75"/>${c.s.map((s,i)=>`<circle cx="${(c.p[i][0]*k).toFixed(1)}" cy="${(c.p[i][1]*k).toFixed(1)}" r="${(s[2]*(k>2?1.5:.95)).toFixed(1)}" fill="#fff"/>`).join('')}</g>`;
const clockText=t=>{const m=Math.round(((t%24)+24)%24*60)%1440,h=Math.floor(m/60);return`${h}時${String(m%60).padStart(2,'0')}分`};

/* ---- 1. 星座と公転 ---- */
{
// m：1年の中の位置（0＝1月はじめ、1か月で1ふえる）  t：時刻（24＝真夜中）
const M={m:11.65,t:24,sm:11.65,st:24,play:0},C=['しし座','さそり座','みずがめ座','オリオン座'],RO=90,RC=174,X=260,Y=215;
const sun=m=>(m-2.65)*30;          // 太陽の見える方向（3月下旬が0°）
const mid=()=>sun(M.sm)+15*(M.st-12); // 真南の方向
const pt=(a,r,x=X,y=Y)=>[x+r*cosD(a),y-r*sinD(a)]; // 北極側から見て反時計回り
const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
const dots=n=>[...Array(n)].map(()=>`<circle cx="${(rnd()*520).toFixed(0)}" cy="${(rnd()*430).toFixed(0)}" r="${(rnd()*1.1+.4).toFixed(1)}"/>`).join('');
$('os').innerHTML=`<defs><radialGradient id="sg"><stop offset=".25" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb21f" stop-opacity="0"/></radialGradient></defs><rect width="520" height="430" rx="18" fill="#14203a"/><g fill="#fff" opacity=".45">${dots(70)}</g><g id="oa"></g><circle cx="${X}" cy="${Y}" r="${RO}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/>${[['春',180],['夏',270],['秋',0],['冬',90]].map(([s,a])=>{const d=pt(a,RO),q=pt(a,RO-35);return`<circle cx="${d[0]}" cy="${d[1]}" r="5" fill="#7f93bd"/><text x="${q[0]}" y="${q[1]+6}" text-anchor="middle" class="w" style="font-size:16px">${s}</text>`}).join('')}${C.map(n=>{const p=pt(CON[n].ra,RC);return`<g transform="translate(${p})"><circle r="39" fill="#0c1529" stroke="#7f93bd" stroke-width="2" id="oc${C.indexOf(n)}"/><g transform="translate(0 -6)">${conSVG(CON[n],n==='しし座'?1.75:n==='オリオン座'?2.2:n==='さそり座'?1.6:1.45)}</g><text y="32" text-anchor="middle" class="w" style="font-size:13px">${n}</text></g>`}).join('')}<circle cx="${X}" cy="${Y}" r="46" fill="url(#sg)"/><circle cx="${X}" cy="${Y}" r="19" fill="#ffd84a"/><text x="${X}" y="${Y+6}" text-anchor="middle" style="font-size:14px;fill:#5a3d00">太陽</text><g id="oe"></g><circle id="oh" r="44" fill="transparent" class="grab"/><text x="16" y="28" class="w">宇宙から見た図</text><text x="504" y="418" text-anchor="end" class="w" style="font-size:13px">北極の真上から</text>`;
$('ok').innerHTML=`<defs><linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop id="og1"/><stop id="og2" offset="1"/></linearGradient><clipPath id="okc"><rect width="520" height="430" rx="18"/></clipPath></defs><g clip-path="url(#okc)"><rect width="520" height="430" fill="url(#og)"/><g id="od" fill="#fff">${dots(90)}</g><g id="ost"></g><path d="M0 352C70 336 110 350 170 346S300 354 360 345S470 338 520 350V430H0Z" fill="#20351f"/></g><g class="w" style="font-size:22px" text-anchor="middle"><text x="36" y="398" class="w">東</text><text x="260" y="398" class="w">南</text><text x="484" y="398" class="w">西</text></g><text x="16" y="28" class="w">地上から見た南の空</text><text id="okd" x="260" y="64" text-anchor="middle" class="w"></text>`;
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
let key='';
const step=dt=>{
 if(M.play===1)M.t+=dt*1.6;if(M.play===2)M.m+=dt*.7;
 M.sm=M.play===2?M.m:ease(M.sm,M.m,dt,5);M.st=M.play===1?M.t:ease(M.st,M.t,dt,5);
 const k2=M.sm.toFixed(4)+M.st.toFixed(4);if(k2===key)return;key=k2;
 const ls=sun(M.sm),L=mid(),eA=ls+180,E=pt(eA,RO),alt=cosD(15*(M.st-12)),night=clamp((.2-alt)/.2,0,1);
 // 宇宙から見た図
 const col=night>.4?'#ffe27a':'#8fa0c4';let a='',arc=[];for(let d=-90;d<=90;d+=6)arc.push(pt(L+d,RC+39).map(v=>v.toFixed(1)));
 a+=`<path d="M${E}L${arc.join('L')}Z" fill="#fff" opacity="${(.05+.1*night).toFixed(2)}"/>`;
 for(const[d,n]of[[90,'東'],[0,'南'],[-90,'西']]){const q=pt(L+d,RC-40),g=Math.hypot(q[0]-E[0],q[1]-E[1]);if(g<45)continue;const u=[E[0]+(q[0]-E[0])*.6,E[1]+(q[1]-E[1])*.6];
  a+=`<path d="M${E}L${q}" stroke="${col}" stroke-width="${d?2:4}" stroke-dasharray="${d?'4 5':'none'}"/><circle cx="${u[0]}" cy="${u[1]}" r="13" fill="${col}"/><text x="${u[0]}" y="${u[1]+5.5}" text-anchor="middle" style="font-size:15px;fill:#14203a">${n}</text>`}
 $('oa').innerHTML=a;
 const rot=-eA; // 夜の側は太陽の反対
 $('oe').innerHTML=`<g transform="translate(${E})"><circle r="21" fill="#4aa8e8"/><path d="M0 -21A21 21 0 0 1 0 21Z" fill="#0a1120" opacity=".78" transform="rotate(${rot})"/><circle r="21" fill="none" stroke="#fff" stroke-width="2"/><circle r="3" fill="#fff"/><g transform="rotate(${-L})"><path d="M21 -15V15" stroke="#7bd46a" stroke-width="3"/><path d="M22 0H36" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="41" r="5.5" fill="#fff"/></g></g>`;
 $('oh').setAttribute('cx',E[0]);$('oh').setAttribute('cy',E[1]);
 C.forEach((n,i)=>{const s=Math.abs(near180(CON[n].ra-L))<24&&night>.4;$('oc'+i).setAttribute('stroke',s?'#ffe27a':'#7f93bd');$('oc'+i).setAttribute('stroke-width',s?5:2)});
 // 地上から見た空
 const dusk=clamp(1-Math.abs(alt)/.28,0,1),day=clamp(alt/.25,0,1);
 $('og1').setAttribute('stop-color',mix(mix('#0b1428','#6fbdf0',day),'#37477f',dusk*.6));$('og2').setAttribute('stop-color',mix(mix('#223262','#c9ebfb',day),'#f2a36b',dusk*.8));
 $('od').style.opacity=(night*.6).toFixed(2);
 let o='';const pos=(H,A)=>[X+H/90*222,326-A*cosD(H)*3.4];
 for(const n of C){const c=CON[n],H=near180(L-c.ra);if(Math.abs(H)>112)continue;const p=pos(H,c.alt);const arcp=[];for(let h=-90;h<=90;h+=10)arcp.push(pos(h,c.alt).map(v=>v.toFixed(1)));
  o+=`<path d="M${arcp.join('L')}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 7" opacity="${(.12+.3*night).toFixed(2)}"/><g opacity="${(.14+.86*night).toFixed(2)}"><g transform="translate(${p}) rotate(${(H*.5).toFixed(1)})">${conSVG(c,n==='オリオン座'?4.6:3.1)}</g><text x="${p[0]}" y="${p[1]+(n==='オリオン座'?62:52)}" text-anchor="middle" class="w">${n}</text></g>`}
 if(alt>-.12){const p=pos(15*(M.st-12),55+23*sinD(ls));o+=`<circle cx="${p[0]}" cy="${p[1]}" r="40" fill="url(#sg)"/><circle cx="${p[0]}" cy="${p[1]}" r="17" fill="#ffd84a"/>`}
 $('ost').innerHTML=o;$('okd').textContent=night<.15?'昼は空が明るくて、星は見えません':'';
 // 数値と説明
 const mm=((M.sm%12)+12)%12,tt=((M.st%24)+24)%24;
 if(document.activeElement!==$('om')||M.play===2)$('om').value=mm;if(document.activeElement!==$('ot')||M.play===1)$('ot').value=tt<12?tt+24:tt;
 $('omo').textContent=`${Math.floor(mm)+1}月${['上旬','中旬','下旬'][Math.min(2,Math.floor(mm%1*3+.06))]}`;$('oto').textContent=clockText(tt);
 const h=C.map(n=>{const H=near180(L-CON[n].ra),A=Math.abs(H),s=Math.abs(near180(CON[n].ra-ls))<20?'太陽の方向':A>97?'地平線の下':night<.15?'昼で見えない':A<=15?'南':(A<75?'南':'')+(H<0?'東':'西');return`<div>${n}<b>${s}</b></div>`}).join('');
 if(h!==M.h)$('otri').innerHTML=M.h=h;
 SE.forEach((v,i)=>press($('ose'+i),Math.abs(((mm-v+18)%12)-6)<.5));
 for(const[i,v]of[['o18',18],['o0',0],['o6',6]])press($(i),Math.abs(((tt-v+36)%24)-12)<.1)};
const stop=()=>{M.play=0;lab()},lab=()=>{$('oday').textContent=M.play===1?'止める':'1日を動かす';$('oyear').textContent=M.play===2?'止める':'1年を動かす'};
const go=(k,v,per)=>{M[k]+=((v-M[k])%per+per*1.5)%per-per/2}; // 近いほうへ回る
$('om').oninput=()=>{stop();go('m',+$('om').value,12);M.sm=M.m};$('ot').oninput=()=>{stop();go('t',+$('ot').value,24);M.st=M.t};
$('omp').onclick=()=>{document.activeElement.blur();stop();M.m+=1};$('otm').onclick=()=>{document.activeElement.blur();stop();M.t-=2};$('otp').onclick=()=>{document.activeElement.blur();stop();M.t+=2};
const SE=[2.65,5.65,8.65,11.65];SE.forEach((v,i)=>$('ose'+i).onclick=()=>{stop();go('m',v,12)});
for(const[i,v]of[['o18',18],['o0',24],['o6',30]])$(i).onclick=()=>{stop();go('t',v,24)};
$('oday').onclick=()=>{M.play=M.play===1?0:1;M.t=M.st;lab()};$('oyear').onclick=()=>{M.play=M.play===2?0:2;M.m=M.sm;lab()};
let dr=false;const sv=$('os'),an=v=>{const p=new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2(Y-p.y,p.x-X)/RAD};
const mv=v=>go('m',((an(v)-180)/30+2.65),12);
sv.addEventListener('pointerdown',v=>{if(v.target.id!=='oh')return;v.preventDefault();stop();dr=true;sv.setPointerCapture(v.pointerId)});
sv.addEventListener('pointermove',v=>{if(dr)mv(v)});const up=()=>dr=false;sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
animate(sv,step);
parts.season={get:()=>({m:M.m,t:M.t}),start:d=>{if(d){M.m=M.sm=d.m;M.t=M.st=d.t}M.play=0;key='';lab();step(0)}};
}

/* ---- 2. 星の1日の動き ---- */
{
const M={t:20,az:180,saz:180,phi:35,len:3,sea:'冬',play:false,key:''},SUN={春:30,夏:120,秋:210,冬:300},W=520,HH=430;
let seed=11;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
const bg=[...Array(190)].map(()=>[r()*24,Math.asin(r()*2-1)/RAD,.5+r()*r()*1.5]);
const POL=[2.53,89.3,2.3];
// 星の方向を、地平線を基準にした [東, 北, 上] で表す
const vec=(ra,de,lst)=>{const H=lst-ra*15,f=M.phi;return[-cosD(de)*sinD(H),sinD(de)*cosD(f)-cosD(de)*cosD(H)*sinD(f),sinD(de)*sinD(f)+cosD(de)*cosD(H)*cosD(f)]};
const lst=t=>SUN[M.sea]+15*(t-12);
const cv=$('sk'),cx=cv.getContext('2d');
const draw=()=>{const w=cv.clientWidth;if(!w)return;const dpr=Math.min(2,devicePixelRatio||1),k=w*dpr/W;if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(w*dpr*HH/W)}
 cx.setTransform(k,0,0,k,0,0);
 const g=cx.createLinearGradient(0,0,0,HH);g.addColorStop(0,'#0b1428');g.addColorStop(1,'#223262');cx.fillStyle=g;cx.fillRect(0,0,W,HH);
 const a=M.saz,p=33,S=196,F=[sinD(a)*cosD(p),cosD(a)*cosD(p),sinD(p)],Rr=[cosD(a),-sinD(a),0],U=[-sinD(a)*sinD(p),-cosD(a)*sinD(p),cosD(p)],dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
 const pj=v=>{const d=dot(v,F);if(d<-.35)return null;const q=2/(1+d)*S;return[W/2+dot(v,Rr)*q,HH/2+10-dot(v,U)*q]};
 const now=lst(M.t),n=Math.ceil(M.sl*4);
 const trail=(ra,de,c,lw)=>{if(!n)return;cx.beginPath();let on=false;for(let i=0;i<=n;i++){const q=pj(vec(ra,de,now-15*M.sl*i/n));if(!q){on=false;continue}on?cx.lineTo(...q):cx.moveTo(...q);on=true}cx.strokeStyle=c;cx.lineWidth=lw;cx.stroke()};
 const star=(ra,de,m,c='#fff')=>{const q=pj(vec(ra,de,now));if(!q)return;cx.beginPath();cx.arc(q[0],q[1],m*1.25,0,7);cx.fillStyle=c;cx.fill();return q};
 for(const s of bg)trail(s[0],s[1],'rgba(190,210,255,.28)',1);for(const s of bg)star(s[0],s[1],s[2],'rgba(255,255,255,.8)');
 cx.font='700 16px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif';cx.textAlign='center';
 for(const[nm,c]of Object.entries(CON)){const q=c.s.map(s=>pj(vec(s[0],s[1],now)));c.s.forEach(s=>trail(s[0],s[1],'rgba(255,226,122,.55)',1.8));
  cx.strokeStyle='#9fc4ff';cx.lineWidth=1.6;for(const[i,j]of c.l)if(q[i]&&q[j]){cx.beginPath();cx.moveTo(...q[i]);cx.lineTo(...q[j]);cx.stroke()}
  c.s.forEach(s=>star(s[0],s[1],s[2]));
  if(q.every(Boolean)){const x=q.reduce((s,v)=>s+v[0],0)/q.length,y=Math.max(...q.map(v=>v[1]))+24;cx.fillStyle='#fff';cx.fillText(nm,x,y)}}
 const pq=star(...POL,'#ffe27a');if(pq){cx.fillStyle='#ffe27a';cx.fillText('北極星',pq[0],pq[1]-12)}
 // 地面と方角
 cx.beginPath();cx.moveTo(-60,HH+60);let hz=[];for(let d=-100;d<=100;d+=5){const q=pj([sinD(a+d),cosD(a+d),0]);if(q)hz.push(q)}
 cx.moveTo(hz[0][0],Math.max(hz[0][1],HH+60));for(const q of hz)cx.lineTo(...q);cx.lineTo(hz.at(-1)[0],Math.max(hz.at(-1)[1],HH+60));cx.lineTo(W+400,HH+200);cx.lineTo(-400,HH+200);cx.closePath();cx.fillStyle='#20351f';cx.fill();
 cx.fillStyle='#fff';cx.font='900 22px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif';
 for(const[nm,z]of[['北',0],['北東',45],['東',90],['南東',135],['南',180],['南西',225],['西',270],['北西',315]]){const q=pj([sinD(z),cosD(z),0]);if(q&&Math.abs(near180(z-a))<75){cx.globalAlpha=nm.length>1?.65:1;cx.fillText(nm,q[0],q[1]+30);cx.globalAlpha=1}}
 cx.textAlign='left';cx.font='700 17px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif';cx.fillText('地上から見た空',16,28);
};
// 天球（外から見た図）
const va=118,ve=20,V=[sinD(va)*cosD(ve),cosD(va)*cosD(ve),sinD(ve)],VR=[-cosD(va),sinD(va),0],VU=[-sinD(va)*sinD(ve),-cosD(va)*sinD(ve),cosD(ve)],RS=168;
const sp=v=>[260+RS*(v[0]*VR[0]+v[1]*VR[1]),235-RS*(v[0]*VU[0]+v[1]*VU[1]+v[2]*VU[2])],f2=q=>q.map(v=>v.toFixed(1)).join(' ');
const SHOW=[['北の星',60,0,'#ffb35c'],['東からのぼる星',0,90,'#7be0c3'],['南の低い星',-35,60,'#ff9fb8']];
const sphere=()=>{const now=lst(M.t),ring=[];for(let d=0;d<=360;d+=8)ring.push(f2(sp([sinD(d),cosD(d),0])));
 let o='<rect width="520" height="430" rx="18" fill="#14203a"/>';
 o+=`<circle cx="260" cy="235" r="${RS}" fill="#24345c" opacity=".65"/><path d="M${ring.join('L')}Z" fill="#2f5230" opacity=".95"/>`;
 const pN=[0,cosD(M.phi),sinD(M.phi)],a1=sp(pN.map(v=>v*1.16)),a0=sp(pN.map(v=>-v*1.16));
 // 見ている方向
 const w=[];for(let d=-38;d<=38;d+=4)w.push(f2(sp([sinD(M.saz+d)*.97,cosD(M.saz+d)*.97,0])));const top=[];for(let d=38;d>=-38;d-=4)top.push(f2(sp([sinD(M.saz+d)*cosD(58),cosD(M.saz+d)*cosD(58),sinD(58)])));
 o+=`<path d="M260 235L${w.join('L')}Z" fill="#ffe27a" opacity=".35"/><path d="M${w.join('L')}L${top.join('L')}Z" fill="#ffe27a" opacity=".16"/>`;
 o+=`<path d="M${f2(a0)}L${f2(a1)}" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>`;
 for(const[,de,ra0,c]of SHOW){let up='',dn='',pv=null;for(let h=0;h<=360;h+=5){const v=vec(0,de,h),q=f2(sp(v)),u=v[2]>=0;if(pv!==null){if(u||pv.u)up+=`M${pv.q}L${q}`;else dn+=`M${pv.q}L${q}`}pv={q,u}}
  o+=`<path d="${dn}" stroke="${c}" stroke-width="2" opacity=".28" stroke-dasharray="3 5"/><path d="${up}" stroke="${c}" stroke-width="3.5"/>`;
  for(const j of[0,120,240]){const v=vec((ra0+j)/15,de,now),q=sp(v);o+=`<circle cx="${q[0]}" cy="${q[1]}" r="${v[2]>=0?8:5}" fill="${c}" stroke="#14203a" stroke-width="2" opacity="${v[2]>=0?1:.35}"/>`}}
 o+=`<path d="M260 233V213" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="260" cy="205" r="6.5" fill="#fff"/><circle cx="${a1[0]}" cy="${a1[1]}" r="7" fill="#ffe27a"/><text x="${a1[0]}" y="${a1[1]-14}" text-anchor="middle" style="fill:#ffe27a">北極星の方向</text>`;
 for(const[n,z]of[['北',0],['東',90],['南',180],['西',270]]){const q=sp([sinD(z)*1.13,cosD(z)*1.13,0]);o+=`<text x="${q[0]}" y="${q[1]+7}" text-anchor="middle" class="w" style="font-size:21px">${n}</text>`}
 $('ss2').innerHTML=o+`<text x="16" y="28" class="w">外から見た天球</text><text x="504" y="418" text-anchor="end" class="w" style="font-size:13px">黄色：見ている向き</text>`};
const TX={北:'<b>北の空</b>：北極星をほぼ中心に、<b>反時計回り</b>に回ります。',東:'<b>東の空</b>：<b>右ななめ上</b>へのぼっていきます。',南:'<b>南の空</b>：東から西へ（<b>左から右へ</b>）、弧をえがいて動きます。',西:'<b>西の空</b>：<b>右ななめ下</b>へしずんでいきます。'};
const step=dt=>{if(M.play){M.t+=dt*1.1;if(M.t>30)M.t=18}
 let z=M.saz+near180(M.az-M.saz);M.saz=calm?M.az:((ease(M.saz,z,dt,5)%360)+360)%360;
 const k=[M.t.toFixed(3),M.t%1===0,M.saz.toFixed(2),M.saz%1===0,M.phi,M.len,M.sea,(M.sl=ease(M.sl??M.len,M.len,dt,12)).toFixed(2),cv.clientWidth].join();if(k===M.key)return;M.key=k;draw();sphere();
 if(M.play||document.activeElement!==$('st'))$('st').value=M.t;$('sto').textContent=clockText(M.t);
 const d=['北','東','南','西'][Math.round(M.saz/90)%4],s=TX[d]+' 地球の自転のため、どの星も<b>1時間に約15°</b>動いて見えます。';if(s!==M.msg){$('stx').innerHTML=M.msg=s;for(const[i,n]of[['sE','東'],['sS','南'],['sW','西'],['sN','北']])press($(i),n===d)}};
const lab=()=>{$('spl').textContent=M.play?'止める':'時間を動かす';$('sfo').textContent=`北緯${M.phi}°`;$('slo').textContent=M.len?`${M.len}時間分`:'なし';for(const s of'春夏秋冬')press($('sea'+'春夏秋冬'.indexOf(s)),s===M.sea)};
for(const[i,v]of[['sE',90],['sS',180],['sW',270],['sN',0]])$(i).onclick=()=>M.az=v;
[...'春夏秋冬'].forEach((s,i)=>$('sea'+i).onclick=()=>{M.sea=s;lab()});
$('spl').onclick=()=>{M.play=!M.play;lab()};$('st').oninput=()=>{M.play=false;M.t=+$('st').value;lab()};$('sf').oninput=()=>{M.phi=+$('sf').value;lab()};$('sl').oninput=()=>{M.len=+$('sl').value;lab()};
let dg=null;cv.addEventListener('pointerdown',v=>{dg=[v.clientX,M.saz];cv.setPointerCapture(v.pointerId)});
cv.addEventListener('pointermove',v=>{if(dg)M.az=M.saz=((dg[1]-(v.clientX-dg[0])*.2)%360+360)%360});const up=()=>dg=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
animate(cv,step);
parts.daily={get:()=>({t:M.t,az:M.az,phi:M.phi,len:M.len,sea:M.sea}),start:d=>{if(d)Object.assign(M,d,{saz:d.az});M.play=false;M.sl=M.len;M.key='';$('st').value=M.t;$('sf').value=M.phi;$('sl').value=M.len;lab();step(0)}};
}
