// 理科：太陽・月・惑星
// 夜空色の図の下地
function night(id,title,note='',n=60,extra=''){let s=id.length*977+5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 $(id).innerHTML=`<defs><radialGradient id="${id}G"><stop offset=".3" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb21f" stop-opacity="0"/></radialGradient><clipPath id="${id}C"><rect width="520" height="430" rx="18"/></clipPath><linearGradient id="${id}K" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#37477f"/><stop offset=".8" stop-color="#f2a36b"/></linearGradient>${extra}</defs><g clip-path="url(#${id}C)"><rect width="520" height="430" fill="#14203a"/><g fill="#fff" opacity=".45">${[...Array(n)].map(()=>`<circle cx="${(r()*520).toFixed(0)}" cy="${(r()*430).toFixed(0)}" r="${(r()*1.1+.4).toFixed(1)}"/>`).join('')}</g><g id="${id}D"></g></g><text x="16" y="28" class="w">${title}</text><text x="504" y="418" text-anchor="end" class="w" style="font-size:13px">${note}</text>`}
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="w" ${o}>${s}</text>`;
const sunDisc=(id,x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*2.3}" fill="url(#${id}G)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd84a"/>`;
/* 光っている部分の形。e：0＝新月、90＝右半分、180＝満月、270＝左半分 */
function phase(r,e,lit='#fff3c4',dark='#2b3552'){e=((e%360)+360)%360;const f=e>180?-1:1,a=e>180?360-e:e,c=r*Math.cos(a*RAD);
 return`<circle r="${r}" fill="${dark}"/><path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${Math.abs(c).toFixed(2)} ${r} 0 0 ${c>0?0:1} 0 ${-r}Z" fill="${lit}" transform="scale(${f} 1)"/>`}
// 太陽のある向き（画面の角度）だけが明るい球
const half=(x,y,r,ang,lit,dark='#0a1120')=>`<g transform="translate(${x} ${y}) rotate(${ang})"><circle r="${r}" fill="${lit}"/><path d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z" fill="${dark}" opacity=".85"/><circle r="${r}" fill="none" stroke="#fff" stroke-width="1.5"/></g>`;
// 丸を指で回す
function spin(id,hit,x,y,fn){const v=$(id);let on=false;const a=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());return fn(p.x-x,y-p.y)};
 v.addEventListener('pointerdown',e=>{if(e.target.id!==hit)return;e.preventDefault();on=true;v.setPointerCapture(e.pointerId)});v.addEventListener('pointermove',e=>{if(on)a(e)});const u=()=>on=false;v.addEventListener('pointerup',u);v.addEventListener('pointercancel',u)}
// 図の中の部品（hit）をつかんで動かす
function dragOn(id,hit,fn,down,up){const v=$(id),pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(v.getScreenCTM().inverse());let on=false;
 v.addEventListener('pointerdown',e=>{if(e.target.id!==hit)return;e.preventDefault();on=true;v.setPointerCapture(e.pointerId);down?.(pt(e))});v.addEventListener('pointermove',e=>{if(on)fn(pt(e))});const u=()=>{if(on){on=false;up?.()}};v.addEventListener('pointerup',u);v.addEventListener('pointercancel',u)}
const wrap=(now,v,per)=>now+((v-now)%per+per*1.5)%per-per/2; // 近いほうへ回る値
// バー。段が粗いものは、つまみが指になめらかについてきて、放すと近い目盛りに収まる
// fn：目盛りに合わせた値　live：指の位置そのままの値（放したら null）
const inp=(id,fn,live)=>{const e=$(id),st=+e.step||1,mn=+e.min,mx=+e.max,hold=()=>e.held=true,off=n=>e.addEventListener(n,()=>end(),{passive:true});
 e.addEventListener('pointerdown',hold);e.addEventListener('touchstart',hold,{passive:true});let end=()=>e.held=false;off('touchend');off('touchcancel');off('change');e.addEventListener('pointerup',v=>{if(v.pointerType==='mouse')end()});
 if((mx-mn)/st>60){e.oninput=()=>fn(+e.value);return}
 const sn=v=>+clamp(mn+Math.round((v-mn)/st)*st,+e.min,+e.max).toFixed(6);let last=null,raf=0;e.step=st/100;e.dataset.st=st;
 e.oninput=()=>{cancelAnimationFrame(raf);const v=sn(+e.value),a=e.held;if(a)live?.(+e.value);if(a&&v===last)return;last=v;fn(v)};
 end=()=>{if(!e.held)return;live?.(null);last=null;cancelAnimationFrame(raf);const to=sn(+e.value),go=()=>{const v=+e.value,d=to-v;if(Math.abs(d)<st*.03||calm){e.value=to;e.held=false}else{e.value=v+d*.3;raf=requestAnimationFrame(go)}};go()};
 e.addEventListener('pointerdown',()=>cancelAnimationFrame(raf));
 e.addEventListener('keydown',k=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[k.key];if(!d)return;k.preventDefault();e.value=sn(sn(+e.value)+d*st);last=null;fn(+e.value)})};
// 図の動き。T は目盛りに合わせた値、R は指で動かしている間の値、V は画面に出す値（なめらかに近づく）
const glide=()=>{const g={V:{},R:{},hold(k,v){g.R[k]=v},free(...k){for(const i of k)delete g.R[i]},clear(){g.V={};g.R={}},
 step(T,dt){for(const k in T){const r=g.R[k],to=r??T[k];g.V[k]=k in g.V&&!calm?ease(g.V[k],to,dt,r===undefined?12:32):to}return Object.values(g.V).map(v=>v.toFixed(3)).join()},
 live:k=>v=>v===null?g.free(k):g.hold(k,v)};return g};
const setv=(id,v,force)=>{const e=$(id);if(force||document.activeElement!==e&&!e.held)e.value=v};
const hm=t=>{const m=Math.round(t*60);return`${Math.floor(m/60)}時${String(m%60).padStart(2,'0')}分`};
const cells=(id,a)=>{const h=a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('');if($(id).dataset.h!==h){$(id).innerHTML=h;$(id).dataset.h=h}};
const put=(id,h)=>{if($(id).dataset.h!==h){$(id).innerHTML=h;$(id).dataset.h=h}};
// 時角H・赤緯de・緯度f の天体の向き [東, 北, 上]
const dirv=(H,de,f)=>[-cosD(de)*sinD(H),sinD(de)*cosD(f)-cosD(de)*cosD(H)*sinD(f),sinD(de)*sinD(f)+cosD(de)*cosD(H)*cosD(f)];
// 昼の長さ（時間）
const dayLen=(de,f)=>{const c=-Math.tan(de*RAD)*Math.tan(f*RAD);return c<=-1?24:c>=1?0:Math.acos(c)/RAD/7.5};

/* ---- 3. 太陽の1日の動き（透明半球） ---- */
{
night('hs','透明半球','観測者は円の中心',0);night('hn','南中高度と昼の長さ','',0);
const M={l:90,sl:90,t:9,f:35,play:false,key:''},RS=190,CX=260,CY=300,va=118,ve=20;
const VR=[-cosD(va),sinD(va),0],VU=[-sinD(va)*sinD(ve),-cosD(va)*sinD(ve),cosD(ve)];
const sp=(v,k=1)=>[CX+RS*k*(v[0]*VR[0]+v[1]*VR[1]),CY-RS*k*(v[0]*VU[0]+v[1]*VU[1]+v[2]*VU[2])],s2=q=>q.map(v=>v.toFixed(1)).join(' ');
const SE=[['春分・秋分',0,'#7be0c3'],['夏至',23.4,'#ffb35c'],['冬至',-23.4,'#9fc4ff']];
const path=(de,f)=>{let d='',on=false;for(let H=-180;H<=180;H+=3){const v=dirv(H,de,f);if(v[2]<-.02){on=false;continue}d+=(on?'L':'M')+s2(sp(v));on=true}return d};
const step=dt=>{if(M.play){M.t+=dt*1.6;if(M.t>20)M.t=4}M.sl=ease(M.sl,M.l,dt,5);
 const k=[M.sl.toFixed(2),M.sl%1===0,M.t.toFixed(3),M.t%1===0,M.f].join();if(k===M.key)return;M.key=k;
 const de=23.4*sinD(M.sl),f=M.f,L=dayLen(de,f),up=12-L/2,dn=12+L/2,ring=[];for(let d=0;d<360;d+=6)ring.push(s2(sp([sinD(d),cosD(d),0])));
 let o=`<path d="M${ring.join('L')}Z" fill="#2f5230"/><path d="M${s2(sp([sinD(90+va)*1,cosD(90+va),0]))}A${RS} ${RS} 0 0 1 ${s2(sp([-sinD(90+va),-cosD(90+va),0]))}" fill="#5c78b8" opacity=".28"/><path d="M${s2(sp([0,1,0]))}L${s2(sp([0,-1,0]))}M${s2(sp([1,0,0]))}L${s2(sp([-1,0,0]))}" stroke="#fff" stroke-width="1.5" opacity=".5"/>`;
 for(const[,d,c]of SE)o+=`<path d="${path(d,f)}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 6" opacity=".75"/>`;
 o+=`<path d="${path(de,f)}" fill="none" stroke="#ffd84a" stroke-width="5"/>`;
 for(let h=Math.ceil(up);h<=Math.min(M.t,dn);h++){const q=sp(dirv(15*(h-12),de,f));o+=`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#fff" stroke="#14203a" stroke-width="1.5"/>`}
 const S=dirv(0,de,f),sq=sp(S);o+=`<path d="M${CX} ${CY}L${s2(sq)}" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`;
 const v=dirv(15*(M.t-12),de,f),q=sp(v);if(v[2]>=-.01)o+=sunDisc('hs',q[0],q[1],13);
 o+=`<circle cx="${CX}" cy="${CY}" r="5" fill="#fff"/>`;for(const[n,z]of[['北',0],['東',90],['南',180],['西',270]]){const e=sp([sinD(z),cosD(z),0],1.13);o+=T(e[0],e[1]+7,n,'style="font-size:22px"')}
 $('hsD').innerHTML=o;
 // 横から見た図：左が南
 const h=90-f+de,R=165,x=270,y=265,at=(a,r=R)=>[x-r*cosD(a),y-r*sinD(a)];
 let g=`<path d="M70 ${y}H470" stroke="#7bd46a" stroke-width="6"/><path d="M${x-R} ${y}A${R} ${R} 0 0 1 ${x+R} ${y}" fill="none" stroke="#5c78b8" stroke-width="3"/>`+T(66,y+30,'南','style="font-size:22px"')+T(474,y+30,'北','style="font-size:22px"');
 for(const[n,d,c]of SE){const a=90-f+d,e=at(a),u=at(a,R+26);g+=`<path d="M${x} ${y}L${e}" stroke="${c}" stroke-width="2" stroke-dasharray="4 6"/><circle cx="${e[0]}" cy="${e[1]}" r="5" fill="${c}"/><text x="${u[0]}" y="${u[1]+5}" text-anchor="${a>75?'middle':'end'}" style="fill:${c};font-size:14px">${n}</text>`}
 const e=at(h),a2=at(h,52);g+=`<path d="M${x-52} ${y}A52 52 0 ${h>180?1:0} 1 ${a2}" fill="none" stroke="#ffd84a" stroke-width="4"/><path d="M${x} ${y}L${e}" stroke="#ffd84a" stroke-width="4"/>`+sunDisc('hn',e[0],e[1],11)+T(x+70,y-18,`${h.toFixed(1)}°`,'style="font-size:24px;fill:#ffd84a!important"')+`<path d="M${x} ${y-3}V${y-24}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="${y-32}" r="6" fill="#fff"/>`;
 const X=t=>50+t/24*420;g+=`<rect x="50" y="338" width="420" height="30" rx="5" fill="#0a1120"/><rect x="${X(up)}" y="338" width="${Math.max(0,X(dn)-X(up))}" height="30" fill="#ffd84a"/>${L>2?`<text x="260" y="359" text-anchor="middle" style="fill:#5a3d00;font-size:16px">昼 約${L.toFixed(1)}時間</text>`:''}<path d="M${X(M.t)} 332V374" stroke="#ff6b7a" stroke-width="4"/>`+[0,6,12,18,24].map(t=>T(X(t),392,t+'時','style="font-size:13px"')).join('');
 $('hnD').innerHTML=g;
 const dr=Math.abs(de)<1.5?'真東・真西':de>0?'真東・真西より<b>北</b>より':'真東・真西より<b>南</b>より';
 cells('hcell',[['南中高度',h.toFixed(1)+'°'],['昼の長さ',`約${L.toFixed(1)}時間`],['日の出',L<=0||L>=24?'—':hm(up)],['日の入り',L<=0||L>=24?'—':hm(dn)]]);
 put('hsay',`日の出・日の入りの位置は、${dr}。南中高度 ＝ 90° − 緯度${Math.abs(de)<.3?'':de>0?' ＋ ':' − '}${Math.abs(de)<.3?'':Math.abs(de).toFixed(1)+'°'} ＝ <b>${h.toFixed(1)}°</b>（北緯${f}°）`);
 setv('ht',M.t,M.play);$('hto').textContent=hm(M.t);$('hfo').textContent=`北緯${f}°`;$('hplay').textContent=M.play?'止める':'1日を動かす';
 const z=near180(M.l);press($('h0'),Math.abs(de)<.3);press($('h1'),Math.abs(z-90)<1);press($('h2'),Math.abs(z+90)<1)};
for(const[i,v]of[['h0',0],['h1',90],['h2',270]])$(i).onclick=()=>M.l=wrap(M.sl,v,360);
inp('ht',v=>{M.play=false;M.t=v;M.key=''});inp('hf',v=>M.f=v);$('hplay').onclick=()=>{M.play=!M.play;M.key=''};
animate($('hs'),step);
parts.sun={get:()=>({l:M.l,t:M.t,f:M.f}),start:d=>{if(d)Object.assign(M,d,{sl:d.l});M.play=false;M.key='';setv('ht',M.t,1);setv('hf',M.f,1);step(0)}};
}

/* ---- 4. 季節と地軸の傾き ---- */
{
night('ts','地球の公転','');night('te','太陽の光のあたり方','',0);
// l：太陽の方向（春分0・夏至90・秋分180・冬至270）
const M={l:90,sl:90,e:23.4,play:false,key:''},CX=260,CY=225,RX=185,RY=92,F=35;
const LB=[['春分',0],['夏至',90],['秋分',180],['冬至',270]],pos=l=>[CX+RX*cosD(l+90),CY-RY*sinD(l+90)];
const ball=(l,r,e,op=1)=>{const[x,y]=pos(l),th=l+90,c=sinD(th); // 手前・奥の位置で、明るい部分の見え方が変わる
 return`<g transform="translate(${x} ${y})" opacity="${op}"><path d="M${-sinD(e)*r*1.65} ${cosD(e)*r*1.65}L${sinD(e)*r*1.65} ${-cosD(e)*r*1.65}" stroke="#fff" stroke-width="3"/>${phase(r,-cosD(th)>=0?Math.acos(-c)/RAD:360-Math.acos(-c)/RAD,'#5fb6f2','#16233f')}<circle r="${r}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/><ellipse rx="${r}" ry="${r*.28}" transform="rotate(${e})" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>`};
const step=dt=>{if(M.play)M.l+=dt*28;M.sl=M.play?M.l:ease(M.sl,M.l,dt,5);const k=[M.sl.toFixed(2),M.sl%1===0,M.e].join();if(k===M.key)return;M.key=k;
 const de=Math.asin(sinD(M.e)*sinD(M.sl))/RAD,[ex,ey]=pos(M.sl),h=90-F+de,Ln=dayLen(de,F);
 let o=`<ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/>`;
 const gh=LB.map(([n,l])=>ball(l,17,M.e,Math.abs(near180(l-M.sl))<22?0:.45)+T(pos(l)[0]+(l===90?-4:l===270?4:0),pos(l)[1]+(l===0?-38:54),n)),eg=ball(M.sl,27,M.e);
 o+=gh[0]+(sinD(M.sl+90)>0?eg:'')+sunDisc('ts',CX,CY,27)+gh[1]+gh[3]+gh[2]+(sinD(M.sl+90)>0?'':eg);
 $('tsD').innerHTML=o;$('tsh').setAttribute('cx',ex);$('tsh').setAttribute('cy',ey);
 // 横から見た地球。光は左から
 const R=98,x=300,y=152,ax=[-sinD(de),Math.sqrt(Math.max(0,1-sinD(de)**2-cosD(M.e)**2))*(cosD(M.sl)>=0?1:-1),cosD(M.e)]; // [右, 手前, 上]
 const nx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const m=Math.hypot(...a);return a.map(v=>v/m)};
 const sunV=[-1,0,0],ds=sunV[0]*ax[0],u=un(sunV.map((v,i)=>v-ds*ax[i])),w=nx(ax,u);
 const cir=f=>{let D='',Nn='',pv=null;for(let a=0;a<=360;a+=4){const p=[0,1,2].map(i=>ax[i]*sinD(f)+cosD(f)*(u[i]*cosD(a)+w[i]*sinD(a))),q=`${(x+R*p[0]).toFixed(1)} ${(y-R*p[2]).toFixed(1)}`;if(pv&&p[1]>-.02&&pv.p[1]>-.02){if(p[0]<0)D+=`M${pv.q}L${q}`;else Nn+=`M${pv.q}L${q}`}pv={p,q}}return[D,Nn]};
 let g='';for(let i=-3;i<=3;i++)g+=`<path d="M20 ${y+i*28}H${x-R-34}m-10 -6l10 6l-10 6" fill="none" stroke="#ffd84a" stroke-width="3"/>`;
 g+=`<circle cx="${x}" cy="${y}" r="${R}" fill="#4aa8e8"/><path d="M${x} ${y-R}A${R} ${R} 0 0 1 ${x} ${y+R}Z" fill="#0a1120" opacity=".8"/><path d="M${x-ax[0]*R*1.28} ${y+ax[2]*R*1.28}L${x-ax[0]*R} ${y+ax[2]*R}M${x+ax[0]*R} ${y-ax[2]*R}L${x+ax[0]*R*1.28} ${y-ax[2]*R*1.28}" stroke="#fff" stroke-width="4"/>`;
 const eq=cir(0),jp=cir(F);g+=`<path d="${eq.join('')}" stroke="#fff" stroke-width="1.5" opacity=".6"/><path d="${jp[0]}" stroke="#ffd84a" stroke-width="6" stroke-linecap="round"/><path d="${jp[1]}" stroke="#a9b6d6" stroke-width="5" stroke-linecap="round"/>`;
 const p=[0,1,2].map(i=>ax[i]*sinD(F)+cosD(F)*u[i]),jx=x+R*p[0],jy=y-R*p[2];g+=`<circle cx="${jx}" cy="${jy}" r="8" fill="#ff6b7a" stroke="#fff" stroke-width="2"/>`+T(x+ax[0]*R*1.28+(ax[0]<0?-18:18),y-ax[2]*R*1.28+8,'北極','style="font-size:14px"')+`<text x="${x+R+12}" y="${y-30}" class="w" style="font-size:14px">北緯35°の</text><text x="${x+R+12}" y="${y-10}" class="w" style="font-size:14px">昼（黄）</text><text x="${x+R+12}" y="${y+10}" class="w" style="font-size:14px">夜（灰）</text>`;
 // 1年のグラフ
 const gx=m=>62+m/12*420,gy=v=>396-(v-6)/12*92,at=m=>Math.asin(sinD(M.e)*sinD((m-2.65)*30))/RAD,cur=((M.sl/30+2.65)%12+12)%12;
 let pa='';for(let m=0;m<=12;m+=.1)pa+=(m?'L':'M')+gx(m).toFixed(1)+' '+gy(clamp(dayLen(at(m),F),6,18)).toFixed(1);
 g+=`<rect x="62" y="304" width="420" height="92" fill="#0c1529" stroke="#7f93bd"/><path d="M62 ${gy(12)}H482" stroke="#7f93bd" stroke-dasharray="4 5"/><path d="${pa}" fill="none" stroke="#ffd84a" stroke-width="4"/><circle cx="${gx(cur)}" cy="${gy(clamp(Ln,6,18))}" r="8" fill="#ff6b7a" stroke="#fff" stroke-width="2"/>`+[1,4,7,10].map(m=>T(gx(m-1)+18,414,m+'月','style="font-size:13px"')).join('')+T(44,gy(12)+5,'12','style="font-size:13px"')+T(150,296,'昼の長さ（時間）','style="font-size:14px"');
 $('teD').innerHTML=g;
 cells('tcell',[['南中高度',(h>90?180-h:h).toFixed(1)+'°'+(h>90.05?'<small>（北の空）</small>':'')],['昼の長さ',`約${Ln.toFixed(1)}時間`]]);
 put('tsay',M.e<.5?'地軸の傾きが0°だと、南中高度も昼の長さも1年中同じで、<b>季節の変化はなくなります</b>。':de>3?'<b>北半球が太陽のほうへ傾いています</b>。南中高度が高く、昼が長いので、地面があたたまりやすくなります。':de<-3?'<b>北半球が太陽と反対のほうへ傾いています</b>。南中高度が低く、昼が短いので、気温が下がります。':'傾きの向きが太陽に対して横向きなので、<b>昼と夜の長さがほぼ同じ</b>です。');
 $('teo').textContent=M.e.toFixed(1)+'°';$('tplay').textContent=M.play?'止める':'1年を動かす';LB.forEach(([,l],i)=>press($('tb'+i),Math.abs(near180(l-M.sl))<4))};
$('ts').insertAdjacentHTML('beforeend','<circle id="tsh" r="46" fill="transparent" class="grab"/>');
spin('ts','tsh',CX,CY,(x,y)=>{M.play=false;M.key='';M.l=wrap(M.sl,Math.atan2(y/RY,x/RX)/RAD-90,360)});
LB.forEach(([,l],i)=>$('tb'+i).onclick=()=>{M.play=false;M.l=wrap(M.sl,l,360);M.key=''});
inp('tt',v=>M.e=v);$('treal').onclick=()=>{M.e=23.4;setv('tt',23.4,1)};$('tplay').onclick=()=>{M.play=!M.play;M.l=M.sl;M.key=''};
animate($('ts'),step);
parts.tilt={get:()=>({l:M.l,e:M.e}),start:d=>{if(d)Object.assign(M,d,{sl:d.l});M.play=false;M.key='';setv('tt',M.e,1);step(0)}};
}

/* ---- 5. 太陽の黒点 ---- */
{
night('ks','望遠鏡で見た太陽','',0);night('kr','記録用紙（1日ごと）','',0);
const M={d:3,play:false,key:''},R=165,CX=260,CY=225,SP=[[18,0,13],[14,-13,7],[-22,-52,10],[-16,70,8]],PER=27;
const at=(b,l)=>[CX+R*cosD(b)*sinD(l),CY-R*sinD(b),cosD(l)*cosD(b)];
const spot=(b,l,r,op=1)=>{const p=at(b,l);if(p[2]<.04)return'';const a=Math.atan2(p[1]-CY,p[0]-CX)/RAD;return`<g transform="translate(${p[0]} ${p[1]}) rotate(${a})" opacity="${op}"><ellipse rx="${r*1.5*p[2]}" ry="${r*1.5}" fill="#b5651d" opacity=".75"/><ellipse rx="${r*p[2]}" ry="${r}" fill="#2a1608"/></g>`};
const lon=(l0,d)=>l0-72+d*360/PER;
const ax=T(40,232,'東','style="font-size:20px"')+T(480,232,'西','style="font-size:20px"')+T(260,50,'北','style="font-size:20px"')+T(260,416,'南','style="font-size:20px"');
const step=dt=>{if(M.play){M.d+=dt*2.6;if(M.d>PER)M.d-=PER}const k=M.d.toFixed(3);if(k===M.key)return;M.key=k;
 $('ksD').innerHTML=`<defs><radialGradient id="kg"><stop offset=".55" stop-color="#ffe27a"/><stop offset="1" stop-color="#f7a531"/></radialGradient></defs><circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#kg)"/>${SP.map(([b,l,r])=>spot(b,near180(lon(l,M.d)),r)).join('')}${ax}`;
 let o=`<circle cx="${CX}" cy="${CY}" r="${R}" fill="#fffdf2" stroke="#b9cbd5" stroke-width="2"/><path d="M${CX-R} ${CY}H${CX+R}M${CX} ${CY-R}V${CY+R}" stroke="#b9cbd5" stroke-width="1.5"/>`;
 for(let d=0;d<=M.d;d++){const l=near180(lon(0,d)),p=at(18,l);o+=spot(18,l,13,d+1>M.d?1:.5);if(p[2]>.12&&d%2===0)o+=`<text x="${p[0]}" y="${p[1]-26}" text-anchor="middle" style="fill:#233b47;font-size:14px">${d}</text>`}
 $('krD').innerHTML=o+ax+T(440,66,'数字は日数','style="font-size:13px"');
 setv('kd',M.d,M.play);$('kdo').textContent=`${Math.floor(M.d)}日目`;$('kplay').textContent=M.play?'止める':'日を進める'};
inp('kd',v=>{M.play=false;M.d=v;M.key=''});$('kplay').onclick=()=>{M.play=!M.play;M.key=''};
animate($('ks'),step);
parts.sunspot={get:()=>({d:M.d}),start:d=>{if(d)M.d=d.d;M.play=false;M.key='';setv('kd',M.d,1);step(0)}};
}

/* ---- 6. 月の満ち欠け ---- */
{
night('ms2','宇宙から見た図','明るい扇形 ＝ この人に見える空');night('mg','地上から見た南の空','',70);
// e：太陽から反時計回りにはかった月の位置（新月0・上弦90・満月180・下弦270）
const M={e:90,se:90,t:18,st:18,play:0,key:''},CX=240,CY=215,RO=135,NM=[['新月',0],['三日月',38],['上弦の月',90],['満月',180],['下弦の月',270]];
const pt=(a,r)=>[CX+r*cosD(a),CY-r*sinD(a)];
const name=e=>{e=((e%360)+360)%360;return e<12||e>348?'新月':e<55?'三日月':e<80?'':e<=100?'上弦の月':e<168?'':e<=192?'満月':e<260?'':e<=280?'下弦の月':''};
const step=dt=>{if(M.play===1)M.e+=dt*26;if(M.play===2)M.t+=dt*1.8;M.se=M.play===1?M.e:ease(M.se,M.e,dt,5);M.st=M.play===2?M.t:ease(M.st,M.t,dt,5);
 const k=M.se.toFixed(2)+','+M.st.toFixed(3);if(k===M.key)return;M.key=k;const e=((M.se%360)+360)%360,L=15*(M.st-12),alt=cosD(L),H=near180(L-e);
 let o='';for(let i=0;i<7;i++)o+=`<path d="M508 ${62+i*51}H${462}m10 -6l-10 6l10 6" fill="none" stroke="#ffd84a" stroke-width="3"/>`;o+=T(470,38,'太陽の光','style="font-size:14px"')+`<circle cx="${CX}" cy="${CY}" r="${RO}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/>`;
 {const F=[];for(let d=-90;d<=90;d+=6)F.push(pt(L+d,205).map(v=>v.toFixed(1)));o+=`<path d="M${CX} ${CY}L${F.join('L')}Z" fill="#fff" opacity=".15"/>`}
 for(let a=0;a<360;a+=45){const p=pt(a,RO),q=pt(a,RO+45);if(Math.abs(near180(a-e))>14)o+=`<g opacity=".45">${half(p[0],p[1],13,0,'#fff3c4')}</g>`;o+=`<g transform="translate(${q[0]} ${q[1]})">${phase(13,a)}</g>`}
 const m=pt(e,RO),E=[CX,CY],sees=Math.abs(H)<90;o+=`<path d="M${E}L${m}" stroke="${sees?'#ffe27a':'#7f93bd'}" stroke-width="3" stroke-dasharray="${sees?'none':'4 6'}"/>`+half(m[0],m[1],20,0,'#fff3c4');
 for(const[d,n]of[[90,'東'],[0,'南'],[-90,'西']]){const p=pt(L+d,d?72:80);o+=`<path d="M${E}L${p}" stroke="#ffe27a" stroke-width="2" stroke-dasharray="4 5"/><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#ffe27a"/><text x="${p[0]}" y="${p[1]+5.5}" text-anchor="middle" style="font-size:15px;fill:#14203a">${n}</text>`}
 o+=half(CX,CY,30,0,'#4aa8e8')+`<g transform="translate(${CX} ${CY}) rotate(${-L})"><path d="M30 -17V17" stroke="#7bd46a" stroke-width="3"/><path d="M31 0H43" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="48" r="5.5" fill="#fff"/></g>`;
 $('ms2D').innerHTML=o;$('mh').setAttribute('cx',m[0]);$('mh').setAttribute('cy',m[1]);
 // 地上から見た空
 const day=clamp(alt/.25,0,1),dusk=clamp(1-Math.abs(alt)/.28,0,1),P=(h,A=58)=>[260+h/90*215,335-A*cosD(h)*3.5];let g=`<rect width="520" height="430" fill="#6fbdf0" opacity="${day.toFixed(2)}"/><rect width="520" height="430" fill="url(#mgK)" opacity="${(dusk*.75).toFixed(2)}"/><path d="M${[...Array(19)].map((_,i)=>P(-90+i*10).map(v=>v.toFixed(1))).join('L')}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 7" opacity=".5"/>`;
 if(alt>-.1)g+=sunDisc('mg',...P(L),16);
 if(Math.abs(H)<104&&name(e)!=='新月'){const p=P(H);g+=`<g transform="translate(${p}) rotate(${H*.55})" opacity="${(1-.45*day).toFixed(2)}">${phase(24,e,'#fff3c4',day>.5?'#8fc6ea':'#2b3552')}</g>`}
 g+='<path d="M0 352C70 336 110 350 170 346S300 354 360 345S470 338 520 350V430H0Z" fill="#20351f"/>'+T(36,398,'東','style="font-size:22px"')+T(260,398,'南','style="font-size:22px"')+T(484,398,'西','style="font-size:22px"')+`<g transform="translate(452 66)"><circle r="52" fill="#0c1529" stroke="#7f93bd" stroke-width="2"/>${phase(38,e)}</g>`+T(452,138,name(e)||'月の形','style="font-size:15px"');
 $('mgD').innerHTML=g;
 const s=((12+e/15)%24),c=t=>clockText(Math.round(((t+24)%24)*6)/6),age=e/360*29.5,w=Math.abs(H)<=8?'南の空':Math.abs(H)<82?(H<0?'南東の空':'南西の空'):Math.abs(H)<98?(H<0?'東の空（出るころ）':'西の空（しずむころ）'):'地平線の下';
 cells('mcell',[['今の月',name(e)==='新月'?'見えない':w],['月の出',c(s-6)],['南中',c(s)],['月の入り',c(s+6)]]);
 const n=name(e);put('msay',n==='新月'?'<b>新月</b>：月が太陽と同じ方向にあるので、見えません。':n==='三日月'?'<b>三日月</b>：夕方、西の空の低い所に見え、すぐにしずみます。':n==='上弦の月'?'<b>上弦の月</b>：夕方に南中し、真夜中に西へしずみます。右半分が光ります。':n==='満月'?'<b>満月</b>：夕方に東からのぼり、真夜中に南中し、明け方に西へしずみます。':n==='下弦の月'?'<b>下弦の月</b>：真夜中に東からのぼり、明け方に南中します。左半分が光ります。':`新月から約<b>${Math.round(age)}日目</b>。${e<180?'右側から満ちていく途中です。':'右側から欠けていく途中です。'}`);
 setv('me',age,M.play===1);$('meo').textContent=`約${Math.round(age)}日`;const tt=((M.st%24)+24)%24;setv('mt',tt<12?tt+24:tt,M.play===2);$('mto').textContent=clockText(tt);
 $('mp1').textContent=M.play===1?'止める':'1か月を動かす';$('mp2').textContent=M.play===2?'止める':'1日を動かす';
 NM.forEach(([,a],i)=>press($('mn'+i),Math.abs(near180(a-e))<6));[18,0,6].forEach((v,i)=>press($('mc'+i),Math.abs(((tt-v+36)%24)-12)<.1))};
$('ms2').insertAdjacentHTML('beforeend','<circle id="mh" r="38" fill="transparent" class="grab"/>');
const stop=()=>{M.play=0;M.key=''};
spin('ms2','mh',CX,CY,(x,y)=>{stop();M.e=wrap(M.se,Math.atan2(y,x)/RAD,360)});
NM.forEach(([,a],i)=>$('mn'+i).onclick=()=>{stop();M.e=wrap(M.se,a,360)});[18,0,6].forEach((v,i)=>$('mc'+i).onclick=()=>{stop();M.t=wrap(M.st,v,24)});
inp('me',v=>{stop();M.se=M.e=wrap(M.se,v/29.5*360,360)});inp('mt',v=>{stop();M.st=M.t=wrap(M.st,v,24)});
$('m1d').onclick=()=>{stop();M.e+=360/29.5};$('mp1').onclick=()=>{M.play=M.play===1?0:1;M.e=M.se;M.key=''};$('mp2').onclick=()=>{M.play=M.play===2?0:2;M.t=M.st;M.key=''};
animate($('ms2'),step);
parts.moon={get:()=>({e:M.e,t:M.t}),start:d=>{if(d)Object.assign(M,d,{se:d.e,st:d.t});stop();step(0)}};
}

/* ---- 7. 日食と月食 ---- */
{
night('es','宇宙から見た図','大きさと距離は実際とちがいます',50);night('ev','地上から見たようす','',50,'<radialGradient id="cor"><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#9fc4ff" stop-opacity="0"/></radialGradient>');
const M={lun:false,s:-.2,ss:-.2,k:1.06,play:false,key:''};
$('es').insertAdjacentHTML('beforeend','<circle id="emh" r="42" fill="transparent" class="grab"/>');$('ev').insertAdjacentHTML('beforeend','<circle id="evh" r="92" fill="transparent" class="grab"/>');
const mvE=v=>{M.play=false;M.s=M.ss=clamp(v,-1,1);M.key=''};let g0=0;
dragOn('es','emh',p=>mvE(M.lun?(215-p.y)/60:(p.y-215)/45));dragOn('ev','evh',p=>mvE((260-(p.x-g0))/(M.lun?430:440)),p=>g0=p.x-(260-M.ss*(M.lun?430:440)));
const step=dt=>{if(M.play){M.s+=dt*.28;if(M.s>1)M.s=-1}M.ss=M.play?M.s:ease(M.ss,M.s,dt,8);M.sk=ease(M.sk??M.k,M.k,dt,12);const k=[M.lun,M.ss.toFixed(4),M.ss%1===0,M.k,M.sk.toFixed(4),M.sk%1===0].join();if(k===M.key)return;M.key=k;const s=M.ss,Y=215;let o='',g='',msg,now;
 if(!M.lun){ // 日食：太陽・月・地球
  const ex=440,mx=ex-78-(1.1-M.sk)*260,my=Y+s*45,r=13,SR=44,sx=66,tip=mx+(mx-sx)*r/(SR-r),er=34;
  const ln=(y0,y1,x)=>y0+(y1-y0)*(x-sx)/(mx-sx),X=520; // 太陽のふちと月のふちを結ぶ線
  const q=Math.min(tip,ex); // 影の先（地球まで）
  o+=`<path d="M${mx} ${my-r}L${X} ${ln(Y+SR,my-r,X)}V${ln(Y-SR,my+r,X)}L${mx} ${my+r}Z" fill="#000" opacity=".35"/><path d="M${mx} ${my-r}L${q} ${ln(Y-SR,my-r,q)}V${ln(Y+SR,my+r,q)}L${mx} ${my+r}Z" fill="#000" opacity=".85"/>`;
  o+=sunDisc('es',sx,Y,SR)+`<path d="M${ex-78} ${Y-110}A135 135 0 0 0 ${ex-78} ${Y+110}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/>`+half(ex,Y,er,180,'#4aa8e8')+`<circle cx="${ex-er}" cy="${Y}" r="6" fill="#ff6b7a" stroke="#fff" stroke-width="2"/>`+half(mx,my,r,180,'#fff3c4')+T(sx,Y+80,'太陽')+T(mx,my+(s>0?36:-24),'月')+T(ex,Y+62,'地球');
  const R=86,mr=R*M.sk,d=-s*440,cov=Math.abs(d)<Math.abs(mr-R),full=cov&&M.k>=1,ring=cov&&M.k<1,part=!cov&&Math.abs(d)<R+mr;
  const dark=full?1:clamp(1-Math.abs(d)/(R+mr),0,1)*.55;g+=`<rect width="520" height="430" fill="#6fbdf0" opacity="${(1-dark).toFixed(2)}"/>`;
  if(full)g+=`<circle cx="260" cy="205" r="165" fill="url(#cor)"/>`;g+=`<circle cx="260" cy="205" r="${R}" fill="#ffd84a"/><circle cx="${260+d}" cy="205" r="${mr}" fill="${full?'#05080f':'#22304f'}"/>`;
  now=full?'皆既日食':ring?'金環日食':part?'部分日食':'欠けていない';msg=`<b>日食</b>は、<b>太陽 → 月 → 地球</b>の順に並んだ<b>新月</b>のときに起こります。月が太陽をかくし、太陽の<b>西側（右側）から</b>欠けていきます。${M.k<1?'月が遠いと太陽をかくしきれず、金環日食になります。':''}`;
 }else{ // 月食：太陽・地球・月
  const ex=285,mx=430,my=Y-s*60,er=34,SR=44,sx=62,r=13,X=520,U=(x)=>er-(SR-er)*(x-ex)/(ex-sx),Pn=x=>er+(SR+er)*(x-ex)/(ex-sx);
  o+=`<path d="M${ex} ${Y-er}L${X} ${Y-Pn(X)}V${Y+Pn(X)}L${ex} ${Y+er}Z" fill="#000" opacity=".3"/><path d="M${ex} ${Y-er}L${X} ${Y-U(X)}V${Y+U(X)}L${ex} ${Y+er}Z" fill="#000" opacity=".8"/><path d="M${mx-12} ${Y-125}A190 190 0 0 1 ${mx-12} ${Y+125}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/>`+sunDisc('es',sx,Y,SR)+half(ex,Y,er,180,'#4aa8e8')+`<circle cx="${ex+er}" cy="${Y}" r="6" fill="#ff6b7a" stroke="#fff" stroke-width="2"/>`;
  const R=72,SH=R*2.6,d=-s*430,full=Math.abs(d)<SH-R,part=!full&&Math.abs(d)<SH+R;
  o+=half(mx,my,r,180,full?'#a8452c':'#fff3c4')+T(sx,Y+80,'太陽')+T(ex,Y+62,'地球')+T(mx+34,my+6,'月');
  g+=`<clipPath id="lm"><circle cx="${260+d}" cy="205" r="${R}"/></clipPath><circle cx="260" cy="205" r="${SH}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/><circle cx="${260+d}" cy="205" r="${R}" fill="#fff3c4"/><g clip-path="url(#lm)"><circle cx="260" cy="205" r="${SH}" fill="${full?'#a8452c':'#4a2018'}" opacity="${full?1:.93}"/></g>`+T(260,52,'点線：地球の影','style="font-size:14px"');
  now=full?'皆既月食':part?'部分月食':'欠けていない';msg='<b>月食</b>は、<b>太陽 → 地球 → 月</b>の順に並んだ<b>満月</b>のときに起こります。月が地球の影に入り、<b>東側（左側）から</b>欠けていきます。皆既月食の月は、赤黒く見えます。'}
 g+=T(50,404,'東','style="font-size:20px"')+T(470,404,'西','style="font-size:20px"')+T(260,404,now,'style="font-size:22px"');
 $('esD').innerHTML=o;$('evD').innerHTML=g;{const a=$('emh'),c=$('evh');a.setAttribute('cx',M.lun?430:440-78-(1.1-M.sk)*260);a.setAttribute('cy',Y-s*(M.lun?60:-45));c.setAttribute('cx',260-s*(M.lun?430:440));c.setAttribute('cy',205)}put('esay',msg);press($('eb0'),!M.lun);press($('eb1'),M.lun);$('ekw').style.opacity=M.lun?.4:1;$('ek').disabled=M.lun;setv('ep',M.ss,M.play);$('epo').textContent=now;$('eko').textContent=M.k>=1?'近い':'遠い';$('eplay').textContent=M.play?'止める':'月を動かす'};
$('eb0').onclick=()=>{M.lun=false};$('eb1').onclick=()=>{M.lun=true};inp('ep',v=>{M.play=false;M.s=M.ss=v;M.key=''});inp('ek',v=>M.k=v);$('ecen').onclick=()=>{M.play=false;M.s=0;M.key=''};$('eplay').onclick=()=>{M.play=!M.play;M.s=M.ss;M.key=''};
animate($('es'),step);
parts.eclipse={get:()=>({lun:M.lun,s:M.s,k:M.k}),start:d=>{if(d)Object.assign(M,d,{ss:d.s,sk:d.k});M.play=false;M.key='';setv('ep',M.s,1);setv('ek',M.k,1);step(0)}};
}

/* ---- 8. 金星の見え方 ---- */
{
night('vs','宇宙から見た図','北極の真上から・地球を止めて表示');night('vg','地上から見たようす','',70);
// a：太陽から見た金星の位置。地球は下(270°)に固定
const M={a:215,sa:215,play:false,key:''},CX=260,CY=205,RE=172,RV=RE*.723,PR=[['よいの明星',222],['いちばん大きく欠ける',246],['明けの明星',318],['太陽の向こう側',90]];
const step=dt=>{if(M.play)M.a+=dt*24;M.sa=M.play?M.a:ease(M.sa,M.a,dt,5);const k=M.sa.toFixed(2);if(k===M.key)return;M.key=k;
 const v=[CX+RV*cosD(M.sa),CY-RV*sinD(M.sa)],E=[CX,CY+RE],dx=v[0]-E[0],dy=E[1]-v[1],d=Math.hypot(dx,dy)/RE,el=Math.atan2(dx,dy)/RAD,eve=el<0,ab=Math.abs(el); // el：太陽からの離れ角
 const sv=[CX-v[0],CY-v[1]],ev=[E[0]-v[0],E[1]-v[1]],pa=Math.acos(clamp((sv[0]*ev[0]+sv[1]*ev[1])/Math.hypot(...sv)/Math.hypot(...ev),-1,1))/RAD,e=eve?180-pa:180+pa;
 let o=`<circle cx="${CX}" cy="${CY}" r="${RE}" fill="none" stroke="#7f93bd" stroke-width="2" stroke-dasharray="5 6"/><circle cx="${CX}" cy="${CY}" r="${RV}" fill="none" stroke="#e8c98a" stroke-width="2" stroke-dasharray="5 6"/>`+sunDisc('vs',CX,CY,20);
 const sa=Math.asin(.723)/RAD;for(const s of[-1,1])o+=`<path d="M${E}L${E[0]+s*sinD(sa)*300} ${E[1]-cosD(sa)*300}" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 7" opacity=".5"/>`;
 o+=`<path d="M${E}L${v}" stroke="#ffe27a" stroke-width="3"/>`+half(v[0],v[1],15,Math.atan2(sv[1],sv[0])/RAD,'#fff0c9')+half(E[0],E[1],22,-90,'#4aa8e8')+T(v[0]+(v[0]<CX?-34:34),v[1]-16,'金星')+T(E[0]+52,E[1]+8,'地球')+T(E[0]-70,E[1]+2,'夕方の側','style="font-size:13px"')+T(E[0]+60,E[1]-26,'明け方の側','style="font-size:13px"');
 $('vsD').innerHTML=o;$('vh').setAttribute('cx',v[0]);$('vh').setAttribute('cy',v[1]);
 const vis=ab>10,r=14.5/d,s=eve?-1:1; // 夕方は太陽の左上、明け方は右上
 const px=260+s*ab*2.6+(eve?60:-60),py=330-ab*4.3;let g=`<rect width="520" height="430" fill="url(#vgK)" opacity=".75"/>`;
 if(vis)g+=`<circle cx="${px}" cy="${py}" r="14" fill="#fff" opacity=".25"/><circle cx="${px}" cy="${py}" r="6" fill="#fff"/>`+T(px,py-20,'金星','style="font-size:15px"');
 g+='<path d="M0 340C70 328 110 340 170 336S300 344 360 335S470 330 520 340V430H0Z" fill="#20351f"/>'+(eve?T(60,388,'南','style="font-size:20px"')+T(280,388,'西','style="font-size:22px"')+T(480,388,'北','style="font-size:20px"'):T(40,388,'北','style="font-size:20px"')+T(240,388,'東','style="font-size:22px"')+T(460,388,'南','style="font-size:20px"'));
 const ix=eve?416:104;g+=`<circle cx="${ix}" cy="132" r="76" fill="#0c1529" stroke="#e8c98a" stroke-width="3"/><g transform="translate(${ix} 132)">${phase(r,e,'#fff0c9')}</g>`+T(ix,230,'望遠鏡（上下左右はそのまま）','style="font-size:12px"');
 $('vgD').innerHTML=g;
 cells('vcell',[['見える時間',vis?(eve?'夕方':'明け方'):'見えない'],['方角',vis?(eve?'西の空':'東の空'):'—'],['光る側',vis?(eve?'右側':'左側'):'—'],['見かけの大きさ',d<.5?'大きい':d<1.1?'中くらい':'小さい']]);
 put('vsay',!vis?'金星が太陽とほぼ同じ方向にあるので、まぶしくて見えません。':`${eve?'<b>よいの明星</b>：夕方、西の空に見えます。':'<b>明けの明星</b>：明け方、東の空に見えます。'}地球に${d<.6?'近いので、<b>大きく、細く欠けて</b>見えます。':d>1.2?'遠いので、<b>小さく、丸に近く</b>見えます。':'対して横の位置なので、<b>半月のような形</b>に見えます。'}`);
 $('vplay').textContent=M.play?'止める':'金星を動かす';PR.forEach(([,a],i)=>press($('vb'+i),Math.abs(near180(a-M.sa))<4))};
$('vs').insertAdjacentHTML('beforeend','<circle id="vh" r="38" fill="transparent" class="grab"/>');
spin('vs','vh',CX,CY,(x,y)=>{M.play=false;M.key='';M.a=wrap(M.sa,Math.atan2(y,x)/RAD,360)});
PR.forEach(([,a],i)=>$('vb'+i).onclick=()=>{M.play=false;M.key='';M.a=wrap(M.sa,a,360)});$('vplay').onclick=()=>{M.play=!M.play;M.a=M.sa;M.key=''};
animate($('vs'),step);
parts.venus={get:()=>({a:M.a}),start:d=>{if(d)M.a=M.sa=d.a;M.play=false;M.key='';step(0)}};
}

/* ---- 9. 太陽系の惑星 ---- */
{
night('ps2','公転のようす','',60);night('pv','大きさを地球と比べる','',40);
// 名前, 直径(地球=1), 太陽からの距離(地球=1), 公転周期(年), 平均密度, 色, 特徴
const PL=[['水星',.38,.39,.24,5.43,'#b9b2a6','大気がほとんどなく、昼と夜の温度差がとても大きい惑星です。'],['金星',.95,.72,.62,5.24,'#f0cf8e','二酸化炭素の厚い大気におおわれ、表面は約460℃の高温です。'],['地球',1,1,1,5.51,'#4aa8e8','表面に液体の水があり、生命が存在する惑星です。'],['火星',.53,1.52,1.88,3.93,'#e0744a','赤い土と岩石におおわれ、水が流れたような跡があります。'],['木星',11.2,5.2,11.9,1.33,'#d9a77a','太陽系で最大の惑星です。大赤斑とよばれる巨大なうずがあります。'],['土星',9.4,9.55,29.5,.69,'#e6cf9a','氷や岩石の粒でできた大きな環があります。平均密度は水より小さいです。'],['天王星',4,19.2,84,1.27,'#9fdfe6','自転の軸が大きく傾き、横だおしのまま公転しています。'],['海王星',3.9,30.1,165,1.64,'#4f7df0','太陽系でいちばん外側を公転する、青く見える惑星です。']];
const M={n:4,out:true,y:0,play:true,v:1},CX=260,CY=215;
$('pbtn').innerHTML=PL.map((p,i)=>`<button id="pl${i}">${p[0]}</button>`).join('');
const step=dt=>{if(M.play)M.y+=dt*M.v*(M.out?4:.35);const A=M.out?PL.slice(2):PL.slice(0,4),mx=A.at(-1)[2];let o=sunDisc('ps2',CX,CY,M.out?9:15);
 for(const p of A){const r=M.out?185*Math.sqrt(p[2]/mx):185*p[2]/mx,a=(p[2]*137+M.y*360/p[3])%360,x=CX+r*cosD(a),y=CY-r*sinD(a),s=p===PL[M.n];o+=`<circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="${s?'#ffe27a':'#7f93bd'}" stroke-width="${s?2.5:1.3}"/><circle cx="${x}" cy="${y}" r="${s?11:8}" fill="${p[5]}" stroke="#fff" stroke-width="1.5"/>`+T(x,y-15,p[0],'style="font-size:13px"')}
 $('ps2D').innerHTML=o+T(90,410,`${M.y.toFixed(1)}年`,'style="font-size:18px"')};
const side=()=>{const p=PL[M.n],big=Math.max(p[1],1),k=(p[0]==='土星'?88:112)/big,R=p[1]*k,r=k,gx=R+r+46>250?1:1,x1=190,x2=x1+R+46+r;let g='';
 if(p[0]==='土星')g+=`<ellipse cx="${x1}" cy="205" rx="${R*1.65}" ry="${R*.42}" fill="none" stroke="#cdb787" stroke-width="13" opacity=".8"/>`;g+=`<circle cx="${x1}" cy="205" r="${R}" fill="${p[5]}"/>`;
 if(p[0]==='木星')g+=[-60,-25,15,50].map(y=>`<path d="M${x1-Math.sqrt(R*R-y*y)} ${205+y}H${x1+Math.sqrt(R*R-y*y)}" stroke="#a9744a" stroke-width="9" opacity=".6"/>`).join('')+`<ellipse cx="${x1+38}" cy="234" rx="18" ry="10" fill="#c2502f"/>`;
 if(p[0]==='土星')g+=`<path d="M${x1-R*1.65} 205A${R*1.65} ${R*.42} 0 0 0 ${x1+R*1.65} 205" fill="none" stroke="#e6d6ab" stroke-width="13"/>`;
 g+=T(x1,205+Math.max(R,p[0]==='土星'?R:R)+32,p[0]);if(M.n!==2)g+=`<circle cx="${Math.max(x2,p[0]==='土星'?x1+R*1.65+30:0)}" cy="205" r="${r}" fill="#4aa8e8" stroke="#fff"/>`+T(Math.max(x2,p[0]==='土星'?x1+R*1.65+30:0),205+r+28,'地球','style="font-size:14px"');
 $('pvD').innerHTML=g;cells('pcell',[['直径（地球＝1）',p[1]],['太陽からの距離（地球＝1）',p[2]],['公転周期',p[3]+'年'],['平均密度',p[4]+' g/cm³']]);
 $('plsay').innerHTML=`<b>${p[0]}</b>（${M.n<4?'地球型惑星':'木星型惑星'}）：${p[6]}`;PL.forEach((_,i)=>press($('pl'+i),i===M.n));press($('pin2'),!M.out);press($('pout'),M.out);$('pplay').textContent=M.play?'止める':'動かす'};
PL.forEach((_,i)=>$('pl'+i).onclick=()=>{M.n=i;if(i<2)M.out=false;if(i>3)M.out=true;side();step(0)});$('pin2').onclick=()=>{M.out=false;side();step(0)};$('pout').onclick=()=>{M.out=true;side();step(0)};$('pplay').onclick=()=>{M.play=!M.play;side()};
inp('psp',v=>M.v=v);
animate($('ps2'),step);
parts.planets={get:()=>({n:M.n,out:M.out,v:M.v,play:M.play}),start:d=>{if(d)Object.assign(M,d);M.y=0;setv('psp',M.v,1);side();step(0)}};
}
