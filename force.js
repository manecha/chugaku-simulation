// 理科：電流が磁界から受ける力（電気ブランコと、向きのきまり）
// 立体を平面に写す。x 右、y 上、z 手前
function scene(yaw,pit,S,ox,oy){
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 const P=(x,y,z)=>{const u=x*cy+z*sy,w=-x*sy+z*cy;return[ox+S*u,oy-S*(y*cp-w*sp)]};
 const poly=(p,c)=>`<polygon points="${p.map(q=>P(...q).map(v=>v.toFixed(1)).join()).join(' ')}" fill="${c}"/>`;
 const box=(x0,x1,y0,y1,z0,z1,c,t='',op=1)=>{const l=P((x0+x1)/2,(y0+y1)/2,z1);
  return`<g opacity="${op}">${poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],`color-mix(in srgb,${c} 72%,#fff)`)}${poly([[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0]],`color-mix(in srgb,${c} 78%,#000)`)}${poly([[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1]],c)}</g>${t?`<text x="${l[0]}" y="${l[1]+12}" text-anchor="middle" class="pole">${t}</text>`:''}`};
 const line=(p,c,w,x='')=>`<path d="M${p.map(q=>P(...q).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
 // 太い矢印 a→b
 const arrow=(a,b,c,w=7)=>{const p=P(...a),q=P(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<8)return'';const h=Math.min(24,l*.6),g=Math.atan2(q[1]-p[1],q[0]-p[0])*57.2958;
  return`<path d="M0 ${-w}H${l-h}V${-w*2.3}L${l} 0L${l-h} ${w*2.3}V${w}H0Z" transform="translate(${p}) rotate(${g})" fill="${c}" stroke="#16181d" stroke-width="2.5" stroke-linejoin="round"/>`};
 const text=(a,s,c,dx=0,dy=0,an='middle')=>{const p=P(...a);return`<text class="halo" x="${p[0]+dx}" y="${p[1]+dy}" text-anchor="${an}" style="fill:${c}">${s}</text>`};
 // 電流の向きを示す、流れる矢じり
 const flow=(a,b,n,ph)=>{const p=P(...a),q=P(...b),g=Math.atan2(q[1]-p[1],q[0]-p[0])*57.2958;let o='';for(let i=0;i<n;i++){const t=(i+ph)/n;o+=`<path d="M10 0L-7 8V-8Z" transform="translate(${p[0]+(q[0]-p[0])*t} ${p[1]+(q[1]-p[1])*t}) rotate(${g})" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`}return o};
 return{P,box,line,arrow,text,flow};
}
const GREEN='#12a594';

/* ---- 4. 電気ブランコ ---- */
{
const M={on:true,dir:1,pole:1,i:0,b:2,t:0,w:0,ph:0},H=2.3,ZW=1.35;
const s=scene(.5,.3,100,255,300),{P,box,line,arrow,text,flow}=s;
const draw=()=>{const x=H*Math.sin(M.t),y=H-H*Math.cos(M.t),i=M.i,up=M.pole>0,f=force();
 const c=v=>`var(--${v?'n':'s'})`,D=.7;
 const A=[0,H,-ZW],a=[x,y,-ZW],e=[x,y,ZW],E=[0,H,ZW],on=Math.abs(i)>.05;
 const q=(u,v,n)=>!on?'':i>0?flow(u,v,n,M.ph):flow(v,u,n,M.ph);
 // 奥にあるものから順に重ねる：奥の導線 → 磁石の背 → 下の極 → 磁界 → 棒 → 上の極 → 力 → 手前の導線 → 支え
 let o=line([A,a],'var(--a)',5)+q(A,a,2);
 o+=box(1.25,1.75,-1.05,1.05,-D,D,'#7c8894')+box(-.75,1.25,-1.05,-.5,-D,D,c(!up),up?'S':'N');
 for(const xx of[-.45,.35,1])o+=arrow(up?[xx,.42,0]:[xx,-.42,0],up?[xx,-.42,0]:[xx,.42,0],GREEN,3);
 // 棒は1本の線で描く（ふち・本体・つや）
 o+=line([a,e],'#5d6a74',17)+line([a,e],'#b9c4cc',12)+line([a,e],'#eef3f6',3)+q(a,e,3);
 o+=box(-.75,1.25,.5,1.05,-D,D,c(up),up?'N':'S');
 if(f){const z=1,l=Math.sign(f)*(.4+Math.abs(f)*.09);o+=arrow([x,y,z],[x+l,y,z],'var(--f)',8)+text([x+l,y,z],'力','var(--ink)',Math.sign(f)*18,6)}
 o+=line([E,e],'var(--a)',5)+q(e,E,2)+line([[0,H,-1.7],[0,H,1.7]],'var(--ink)',9);
 for(const p of[e]){const k=P(...p);o+=`<circle cx="${k[0]}" cy="${k[1]}" r="6" fill="var(--a)" stroke="var(--bg)" stroke-width="2"/>`}
 o+=text(A,i>=0?'＋':'−','var(--ink)',0,-12)+text(E,i>=0?'−':'＋','var(--ink)',0,-12);
 o+=text([-.45,0,0],'磁界',`light-dark(#0b7468,#4fd6c6)`,-14,6,'end');
 $('ss').innerHTML=o};
// 力の大きさ。磁石からはなれると弱くなる
const force=()=>{const x=H*Math.sin(M.t);const v=M.i*M.b*M.pole/(1+Math.pow((x-.25)/1.05,6));return Math.abs(v)<.05?0:v};
const step=dt=>{const to=M.on?M.dir*+$('si').value:0;M.i=ease(M.i,to,dt,25);M.b=+$('sb').value;M.ph=(M.ph+dt*Math.abs(M.i)*.5)%1;
 for(let n=0;n<4;n++){const h=dt/4,g=10.5; // ふりこの運動 + 電流が受ける力 − 空気などの抵抗
  M.w+=(-g*Math.sin(M.t)+force()*.5*Math.cos(M.t)-(calm?6:.55)*M.w)*h;M.t+=M.w*h;
  if(Math.abs(M.t)>.46){M.t=Math.sign(M.t)*.46;M.w*=-.25}}
 draw()};
const say=()=>{$('sio').textContent=$('si').value;$('sbo').textContent=$('sb').value;$('son').textContent=M.on?'スイッチを切る':'スイッチを入れる';
 const f=M.dir*M.pole>0;
 $('ssay').innerHTML=M.on?`電流は<b>${M.dir>0?'奥から手前':'手前から奥'}</b>、磁界はN極からS極で<b>${M.pole>0?'下':'上'}向き</b>。棒は<b>${f?'磁石の内側（右）':'磁石の外側（左）'}</b>へ動きます。`:'電流が流れていないので、力ははたらきません。ゆれながら元の位置に戻ります。'};
$('son').onclick=()=>{M.on=!M.on;say()};$('sdir').onclick=()=>{M.dir*=-1;say()};$('spole').onclick=()=>{M.pole*=-1;say()};
$('si').oninput=$('sb').oninput=say;
animate($('ss'),step);
parts.swing={get:()=>({...M,v:$('si').value}),start:d=>{if(d){Object.assign(M,d);$('si').value=d.v;$('sb').value=d.b}say();step(0)}};
}

/* ---- 5. 力の向きのきまり ---- */
{
const M={dir:1,pole:1,i:0,b:0,y:0,w:0,ph:0};
const{P,box,line,arrow,text,flow}=scene(.5,.34,86,280,205);
const step=dt=>{M.i=ease(M.i,M.dir*+$('ri').value,dt,10);M.b=ease(M.b,M.pole,dt,8);M.ph=(M.ph+dt*Math.abs(M.i)*.5)%1;
 const F=M.i*M.b;for(let n=0;n<4;n++){const h=dt/4;M.w+=(60*(F*.1-M.y)-(calm?16:4)*M.w)*h;M.y+=M.w*h} // 導線はばねのように少し動く
 const y=M.y,N=M.pole>0,c=v=>`var(--${v?'n':'s'})`,Z=1.9,g=Math.sign(M.b)*Math.abs(M.b)*1.3;
 let o=box(1.65,2.3,-.85,.85,-.8,.8,c(!N),N?'S':'N')+arrow([-g,0,0],[g,0,0],GREEN,7);
 o+=line([[0,y,-Z],[0,y,Z]],'var(--a)',12);
 if(Math.abs(M.i)>.05)o+=M.i>0?flow([0,y,-Z],[0,y,Z],4,M.ph):flow([0,y,Z],[0,y,-Z],4,M.ph);
 o+=box(-2.3,-1.65,-.85,.85,-.8,.8,c(N),N?'N':'S',.8);
 if(Math.abs(F)>.05){const l=Math.sign(F)*(.55+Math.abs(F)*.27);o+=arrow([0,y,0],[0,y+l,0],'var(--f)',10)+text([0,y+l,0],'力（親指）','var(--ink)',0,F>0?-10:26)}
 o+=text([g*.75,0,0],'磁界（人差し指）','light-dark(#0b7468,#4fd6c6)',0,g>0?32:-20);
 o+=text([0,y,Z],'電流（中指）','var(--a)',0,32);
 $('rs').innerHTML=o};
const say=()=>{const i=+$('ri').value,a=M.dir<0,b=M.pole<0,f=M.dir*M.pole;$('rio').textContent=i;
 $('rlh').innerHTML=[['電流',M.dir>0?'手前':'奥',a],['磁界',M.pole>0?'右':'左',b],['力',i?(f>0?'上':'下'):'なし',a!==b]].map(r=>`<div>${r[0]}の向き<b>${r[1]}</b>${i?(r[2]?'はじめと逆':'はじめと同じ'):''}</div>`).join('');
 $('rsay').innerHTML=!i?'電流が0なので、力ははたらきません。':a&&b?'電流と磁界を<b>両方</b>逆にすると、力の向きは<b>変わりません</b>。':a?'<b>電流</b>だけを逆にすると、力の向きも<b>逆</b>になります。':b?'<b>磁界</b>だけを逆にすると、力の向きも<b>逆</b>になります。':'どちらか一方の向きを逆にすると、力の向きはどうなるかな？'};
$('rdir').onclick=()=>{M.dir*=-1;say()};$('rpole').onclick=()=>{M.pole*=-1;say()};$('ri').oninput=say;
animate($('rs'),step);
parts.rule={get:()=>({...M,v:$('ri').value}),start:d=>{if(d){Object.assign(M,d);$('ri').value=d.v}say();step(0)}};
}
