// 理科：モーター
{
const line=(p,c,w,x='')=>`<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
// 力の矢印（縦向き）。len>0 で上向き
const arrow=(x,y,len)=>{if(Math.abs(len)<5)return'';const s=Math.sign(len),e=y-len,h=Math.min(22,Math.abs(len)*.6),w=6;
return`<path d="M${x-w} ${y}V${e+s*h}H${x-16}L${x} ${e}L${x+16} ${e+s*h}H${x+w}V${y}Z" fill="var(--f)" stroke="#16181d" stroke-width="2.5" stroke-linejoin="round"/>`};
// 電流の記号。d>0 手前、d<0 奥
const sym=(x,y,r,d,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--bg)" stroke="${c}" stroke-width="4"/>`+(d>0?`<circle cx="${x}" cy="${y}" r="${r*.32}" fill="${c}"/>`:d<0?`<path d="M${x-r*.6} ${y-r*.6}l${r*1.2} ${r*1.2}m0 ${-r*1.2}l${-r*1.2} ${r*1.2}" stroke="${c}" stroke-width="4"/>`:'');
const dirI=i=>i>0?'手前向き':i<0?'奥向き':'なし';

/* ---- 2. モーター ---- */
const M={th:30*Math.PI/180,w:0,comm:1,pole:1,front:0,play:!matchMedia('(prefers-reduced-motion:reduce)').matches,ph:0};
const raw=()=>({I:+$('i2').value,B:+$('b2').value*M.pole}),val=()=>({I:M.ei??raw().I,B:M.eb??raw().B}); // ei, eb：なめらかに近づく電流と磁石の強さ
// 辺Aの電流（+:手前 / -:奥）。整流子ありなら、右側にある辺がいつも -I になる
const iA=I=>{const c=Math.cos(M.th);return M.comm?(Math.abs(c)<.07?0:-I*Math.sign(c)):-I};
const torque=()=>{const{I,B}=val();return 2*Math.cos(M.th)*iA(I)*B};
function drawMotor(){
 const{I,B}=val(),yaw=M.front?0:.52,pit=M.front?0:.36,S=88,ox=M.front?260:250,oy=200;
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 const P=(x,y,z)=>{const x1=x*cy+z*sy,z1=-x*sy+z*cy;return[ox+S*x1,oy-S*(y*cp-z1*sp)]};
 const poly=(p,c,x='')=>`<polygon points="${p.map(q=>P(...q).map(v=>v.toFixed(1)).join()).join(' ')}" fill="${c}" ${x}/>`;
 const box=(x0,x1,n,op)=>{const c=`var(--${n?'n':'s'})`,h=.95,z=1,[tx,ty]=P((x0+x1)/2,0,z);
  return`<g opacity="${op}">${poly([[x0,h,-z],[x1,h,-z],[x1,h,z],[x0,h,z]],`color-mix(in srgb,${c} 75%,#fff)`)}${poly([[x0,h,-z],[x0,h,z],[x0,-h,z],[x0,-h,-z]],`color-mix(in srgb,${c} 78%,#000)`)}${poly([[x0,h,z],[x1,h,z],[x1,-h,z],[x0,-h,z]],c)}</g><text x="${tx}" y="${ty+13}" text-anchor="middle" style="fill:#fff;font-size:36px;font-weight:900">${n?'N':'S'}</text>`};
 const L=1.1,zc=1.75,r=.3,ca=Math.cos(M.th),sa=Math.sin(M.th),N=M.pole>0,ia=iA(I);
 let o=box(1.4,2.15,!N,1);
 // 磁界
 for(const y of[.6,0,-.6]){const a=P(-1.3,y,-.6),b=P(1.3,y,-.6),e=N?b:a,q=N?a:b,g=Math.atan2(e[1]-q[1],e[0]-q[0])*180/Math.PI;
  o+=line([a,b],'var(--field)',2,'stroke-dasharray="3 7"')+`<path d="M0 0L-13 6V-6Z" fill="var(--field)" transform="translate(${e}) rotate(${g})"/>`}
 let top='';
 const side=(s,i,c,nm)=>{const x=s*ca,y=s*sa,f=i*B;
  const ring=P(s*r*ca,s*r*sa,zc),a=P(x,y,L),b=P(x,y,-L);
  let h=line([ring,P(x*.3,y*.3,L+.12),a,b,P(0,0,-L)],c,7);
  if(!M.front&&i)for(let n=0;n<3;n++){const t=((n+M.ph)%3)/3,u=i<0?t:1-t,m=P(x,y,L-2*L*u),g=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+(i<0?0:180);
   h+=`<path d="M11 0L-8 10L-3 0L-8 -10Z" fill="var(--ink)" stroke="var(--bg)" stroke-width="1.5" transform="translate(${m}) rotate(${g})"/>`}
  const q=M.front?a:P(x,y,0);
  top+=arrow(q[0],q[1]-(M.front?Math.sign(f)*14:0),f?Math.sign(f)*(30+Math.abs(f)*5):0);
  if(M.front)h+=sym(a[0],a[1],16,i,c);
  const l=M.front?a:P(x,y,L),side=M.front?(a[0]>=ox?28:-28):-18;
  h+=`<text class="halo" x="${l[0]+side}" y="${l[1]+(M.front?6:(y>=0?-12:24))}" text-anchor="middle" style="fill:${c};font-size:22px;font-weight:900">${nm}</text>`;
  return h};
 // 奥の辺から描く
 const dep=s=>-s*ca*sy*cp+s*sa*sp,hs=[[1,ia,'var(--a)','A'],[-1,-ia,'var(--b)','B']].sort((p,q)=>dep(p[0])-dep(q[0]));
 const near=box(-2.15,-1.4,N,M.front?1:.55);
 o+=side(...hs[0])+side(...hs[1])+near;
 // 電池と導線
 const by=-1.95,right=P(.8,by,zc),left=P(-.8,by,zc),w='var(--sub)';
 if(M.comm){
  const arc=(s,c)=>{const p=[];for(let d=-80;d<=80;d+=10){const t=M.th+d*Math.PI/180;p.push(P(s*r*Math.cos(t),s*r*Math.sin(t),zc))}return line(p,c,12,'style="stroke-linecap:butt"')};
  o+=arc(1,'var(--a)')+arc(-1,'var(--b)');
  for(const s of[1,-1])o+=line([P(s*.56,0,zc),P(s*.8,0,zc),P(s*.8,by,zc)],w,4)+poly([[s*.39,.12,zc],[s*.58,.12,zc],[s*.58,-.12,zc],[s*.39,-.12,zc]],'var(--ink)');
  const q=P(-.5,-.5,zc);o+=`<text class="halo" x="${P(0,-.62,zc)[0]}" y="${P(0,-.62,zc)[1]}" text-anchor="middle" style="font-size:15px">整流子</text><text class="halo" x="${P(.86,0,zc)[0]}" y="${P(.86,-.3,zc)[1]}" style="font-size:15px">ブラシ</text>`;
 }else for(const[s,c]of[[1,'var(--a)'],[-1,'var(--b)']]){const a=P(s*r*ca,s*r*sa,zc),m=P(s*.8,-.5,zc),e=P(s*.8,by,zc);
  o+=`<path d="M${a}Q${m} ${e}" fill="none" stroke="${c}" stroke-width="4"/>`}
 const p0=P(-.42,by,zc),p1=P(.42,by,zc),wd=p1[0]-p0[0],plusR=I>=0;
 o+=line([left,p0],w,4)+line([p1,right],w,4)+`<g transform="translate(${p0[0]} ${p0[1]}) skewY(${Math.atan2(p1[1]-p0[1],wd)*180/Math.PI})"><rect y="-16" width="${wd}" height="32" rx="4" fill="#3a3f49"/><rect x="${plusR?wd*.62:0}" y="-16" width="${wd*.38}" height="32" rx="4" fill="#e08a2e"/><text x="${wd*.81}" y="7" text-anchor="middle" style="fill:#fff;font-size:20px">${plusR?'＋':'−'}</text><text x="${wd*.19}" y="7" text-anchor="middle" style="fill:#fff;font-size:20px">${plusR?'−':'＋'}</text></g>`;
 $('ms').innerHTML=o+top;
 const deg=((Math.round(M.th*180/Math.PI)%360)+360)%360;
 if(document.activeElement!==$('th')||M.play)$('th').value=deg;
 $('tho').textContent=deg+'°';$('i2o').textContent=raw().I||'0';$('b2o').textContent=Math.abs(raw().B);
 $('play').textContent=M.play?'止める':'動かす';$('view').textContent=M.front?'ななめから見る':'正面から見る';
 all('[data-c]').forEach(e=>press(e,+e.dataset.c===M.comm));
 const T=torque(),fd=ia*B,ud=f=>f>0?'上向き':f<0?'下向き':'なし';
 let s;
 if(!I)s='電流が0なので、コイルは力を受けません。';
 else{s=`<b style="color:var(--a)">辺A</b> 電流：${dirI(ia)}、力：<b>${ud(fd)}</b><br><b style="color:var(--b)">辺B</b> 電流：${dirI(-ia)}、力：<b>${ud(-fd)}</b><br>`;
  if(M.comm&&!ia)s+='整流子の切れ目です。ここは勢いで通りすぎ、<b>コイルの電流の向きが入れかわります</b>。';
  else if(Math.abs(Math.cos(M.th))<.07)s+='力は上下に引っぱるだけで、<b>回すはたらきがありません</b>。整流子がないと、ここで止まります。';
  else s+=`正面から見て<b>${T>0?'反時計回り':'時計回り'}</b>に回そうとします。`}
 if(s!==M.s)$('say2').innerHTML=M.s=s;
}
const stop=()=>{M.play=false;M.w=0};
$('play').onclick=()=>{M.play=!M.play;if(!M.play)M.w=0;drawMotor()};
$('view').onclick=()=>{M.front^=1;drawMotor()};
all('[data-c]').forEach(e=>e.onclick=()=>{M.comm=+e.dataset.c;drawMotor()});
$('th').oninput=()=>{stop();M.th=$('th').value*Math.PI/180;drawMotor()};
$('i2').oninput=$('b2').oninput=drawMotor;$('flip2').onclick=()=>{M.pole*=-1;drawMotor()};
let seen=true,last=0;const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe($('ms').closest('section'));
function tick(t){const dt=Math.min(.04,(t-last)/1000);last=t;{const w=raw(),i=M.ei??w.I,b=M.eb??w.B;M.ei=ease(i,w.I,dt,10);M.eb=ease(b,w.B,dt,10);if(seen&&!M.play&&(i!==M.ei||b!==M.eb))drawMotor()}
 if(M.play&&seen){for(let n=0;n<4;n++){const h=dt/4,{I,B}=val();if(M.comm&&I&&Math.abs(M.w)<.3&&Math.abs(Math.cos(M.th))<.1)M.w=-.5*Math.sign(I*B);M.w+=(torque()*.55-M.w*1.3)*h;M.th+=M.w*h}
  M.ph=(M.ph+dt*Math.abs(val().I)*.5)%3;drawMotor()}
 requestAnimationFrame(tick)}

const ids=['i2','b2'];
parts.motor={get:()=>({v:ids.map(i=>$(i).value),M:{...M,s:''}}),start:d=>{
 if(d){ids.forEach((i,n)=>$(i).value=d.v[n]);Object.assign(M,d.M)}M.ei=raw().I;M.eb=raw().B;
 drawMotor();if(!last)requestAnimationFrame(t=>{last=t;tick(t)})}};
}
