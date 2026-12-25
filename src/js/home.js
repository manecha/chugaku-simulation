// トップ画面：遊べる図2つと、単元の並べかえ・しぼりこみ・検索
if(!SOLO){
// 図を動かすのは、トップ画面が出ていて、何かが動いている間だけ
const toy=(svg,step)=>{let on=0,z=0;const f=t=>{const d=Math.min(.033,(t-z)/1000||.016);z=t;on=!svg.closest('main').hidden&&step(d);if(on)requestAnimationFrame(f)};return()=>{if(!on){on=1;z=performance.now();requestAnimationFrame(f)}}};
const at=(svg,e)=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
const F=v=>v.toFixed(1);

// 数学：三角形の頂点を動かすと、3つの角がいつも一直線（180°）にならぶ
{const svg=$('Hmt'),C=['var(--h1)','var(--h2)','var(--h3)'],goal=[[92,142],[312,142],[164,34]],P=goal.map(p=>[...p,0,0]),O=[200,226],R=46;let k=-1;
const fan=(x,y,r,a,b)=>b-a<.01?'':`M${F(x)} ${F(y)}L${F(x+r*Math.cos(a))} ${F(y+r*Math.sin(a))}A${r} ${r} 0 0 1 ${F(x+r*Math.cos(b))} ${F(y+r*Math.sin(b))}Z`;
const g=svg.querySelector('g');
const draw=()=>{let h='',low='',a0=Math.PI;const A=[];
 for(let i=0;i<3;i++){const p=P[i],q=P[(i+1)%3],r=P[(i+2)%3];let a=Math.atan2(q[1]-p[1],q[0]-p[0]),b=Math.atan2(r[1]-p[1],r[0]-p[0]),d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;A.push(Math.abs(d));h+=`<path d="${fan(p[0],p[1],30,d<0?b:a,(d<0?b:a)+Math.abs(d))}" fill="${C[i]}"/>`}
 for(const i of[0,2,1]){low+=`<path d="${fan(O[0],O[1],R,a0,a0+A[i])}" fill="${C[i]}" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`;a0+=A[i]}
 g.innerHTML=`<path d="M${P.map(p=>F(p[0])+' '+F(p[1])).join('L')}Z" fill="var(--bg)"/>${h}<path d="M${P.map(p=>F(p[0])+' '+F(p[1])).join('L')}Z" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>${P.map((p,i)=>`<circle cx="${F(p[0])}" cy="${F(p[1])}" r="9" fill="${C[i]}" stroke="var(--ink)" stroke-width="4"/><circle class="hit" data-i="${i}" cx="${F(p[0])}" cy="${F(p[1])}" r="32"/>`).join('')}<path d="M130 226H270" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>${low}`};
const run=toy(svg,d=>{let e=0;P.forEach((p,i)=>{for(let n=0;n<2;n++){const h=d/2;for(const c of[0,1]){p[c+2]+=((goal[i][c]-p[c])*420-p[c+2]*15)*h;p[c]+=p[c+2]*h;e+=Math.abs(p[c+2])+Math.abs(goal[i][c]-p[c])*9}}});if(e<1)P.forEach((p,i)=>{p[0]=goal[i][0];p[1]=goal[i][1];p[2]=p[3]=0});draw();return e>=1});
svg.onpointerdown=e=>{const i=e.target.dataset?.i;if(i==null)return;k=+i;svg.setPointerCapture(e.pointerId);e.preventDefault()};
svg.onpointermove=e=>{if(k<0)return;const[x,y]=at(svg,e);goal[k]=[Math.max(24,Math.min(376,x)),Math.max(18,Math.min(150,y))];run()};
svg.onpointerup=svg.onpointercancel=()=>k=-1;draw()}

// 理科：坂を下った球が羽根車を回し、発電して電球がつく。羽根車は指でも回せる
{const svg=$('Hsc'),r=13,G=520,W=[262,178],R=42,FL=226,B={x:44,y:39,vx:0,vy:0,a:0};let w=0,th=.4,flow=0,glow=0,hold=0,last=null;
const bz=(t,a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d,T=[[12,52],[60,52]];for(let i=1;i<=22;i++)T.push([bz(i/22,60,108,112,172),bz(i/22,52,52,132,132)]);T.push([204,132]);
$('Hstrk').setAttribute('d','M'+T.map(p=>F(p[0])+' '+F(p[1])).join('L'));
let fins='';for(let i=0;i<8;i++)fins+=`<path d="M0 0V-${R}" transform="rotate(${i*45})"/>`;$('Hsfin').innerHTML=fins;
const ball=$('Hsb'),wheel=$('Hsw');
const draw=()=>{ball.setAttribute('transform',`translate(${F(B.x)} ${F(B.y)}) rotate(${F(B.a*57.3)})`);$('Hsbh').setAttribute('cx',F(B.x));$('Hsbh').setAttribute('cy',F(B.y));wheel.setAttribute('transform',`translate(${W}) rotate(${F(th*57.3)})`);
 $('Hsg').style.opacity=glow;$('Hsl').style.opacity=$('Hsi').style.opacity=glow;$('Hsf').style.opacity=Math.min(1,glow*1.6);$('Hsf').style.strokeDashoffset=F(-flow)};
const push=(nx,ny,dp,e)=>{B.x+=nx*dp;B.y+=ny*dp;const v=B.vx*nx+B.vy*ny;if(v<0){const k=v<-45?1+e:1;B.vx-=k*v*nx;B.vy-=k*v*ny}};
const sub=h=>{B.vy+=G*h;B.x+=B.vx*h;B.y+=B.vy*h;let on=0;
 for(let i=1;i<T.length;i++){const[a,b]=T[i-1],[c,d]=T[i],ux=c-a,uy=d-b,q=Math.max(0,Math.min(1,((B.x-a)*ux+(B.y-b)*uy)/(ux*ux+uy*uy))),dx=B.x-a-q*ux,dy=B.y-b-q*uy,l=Math.hypot(dx,dy)||1;if(l<r+2.5){push(dx/l,dy/l,r+2.5-l,.3);on=1}}
 {const dx=B.x-W[0],dy=B.y-W[1],l=Math.hypot(dx,dy)||1;if(l<r+R){const nx=dx/l,ny=dy/l;push(nx,ny,r+R-l,.25);if(hold!==2){const v=(-B.vx*ny+B.vy*nx)/R*1.5,s=v-w;if(Math.abs(v)>1&&(v*w<=0||Math.abs(v)>Math.abs(w)))w+=s*.7;else{B.vx-=ny*w*R*h*3;B.vy+=nx*w*R*h*3}}else{const s=(w*R+B.vx*ny-B.vy*nx)*Math.min(1,h*30);B.vx-=ny*s;B.vy+=nx*s}}}
 if(B.y>FL-r){push(0,-1,B.y-FL+r,.45);on=1}if(B.y<r)push(0,1,r-B.y,.3);if(B.x<r+2)push(1,0,r+2-B.x,.5);if(B.x>398-r)push(-1,0,B.x-398+r,.5);
 if(on){B.vx*=Math.exp(-h*(B.y>FL-r-1?.9:.06));if(Math.abs(B.vx)<4&&Math.abs(B.vy)<12)B.vx*=.9}B.a+=B.vx/r*h;return on};
const run=toy(svg,d=>{if(hold!==1){const x=B.x,y=B.y;let on=0;for(let i=0;i<6;i++)on=sub(d/6);if(!hold&&on&&Math.hypot(B.x-x,B.y-y)<.03&&Math.hypot(B.vx,B.vy)<14)B.vx=B.vy=0}
 if(hold!==2)w*=Math.exp(-d*.4);else if(performance.now()-last.t>60)w*=.8;if(hold!==2)th+=w*d;if(Math.abs(w)<.12)w=0;flow+=w*d*16;glow+=(Math.min(1,Math.abs(w)/5)-glow)*Math.min(1,d*9);draw();
 return hold||w||glow>.01||B.vx||B.vy});
let off=[0,0],mv=0;const ang=p=>Math.atan2(p[1]-W[1],p[0]-W[0]);
svg.onpointerdown=e=>{const h=e.target.dataset?.h;if(!h)return;hold=+h;mv=0;const p=at(svg,e);last={p,t:performance.now()};off=[B.x-p[0],B.y-p[1]];if(hold===1)B.vx=B.vy=0;svg.setPointerCapture(e.pointerId);e.preventDefault();run()};
svg.onpointermove=e=>{if(!hold)return;const p=at(svg,e),t=performance.now(),d=Math.max(.008,(t-last.t)/1000);mv+=Math.hypot(p[0]-last.p[0],p[1]-last.p[1]);
 if(hold===1){B.x=Math.max(r+2,Math.min(398-r,p[0]+off[0]));B.y=Math.max(r,Math.min(FL-r,p[1]+off[1]));const c=v=>Math.max(-520,Math.min(520,v));B.vx+=(c((p[0]-last.p[0])/d)-B.vx)*.5;B.vy+=(c((p[1]-last.p[1])/d)-B.vy)*.5}
 else{let a=ang(p)-ang(last.p);if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;th+=a;w+=(Math.max(-16,Math.min(16,a/d))-w)*.4}last={p,t}};
svg.onpointerup=svg.onpointercancel=()=>{if(hold===1){if(performance.now()-last.t>90)B.vx=B.vy=0;if(mv<5){if(B.y<52&&B.x<66)B.vx=70;else{B.vy=-230;B.vx=(200-B.x)*.25}}}else if(hold===2&&mv<5)w+=5;hold=0;run()};draw()}

// 並べかえ・しぼりこみ・検索
{const U=JSON.parse($('units').textContent).filter(u=>u.status==='公開'),M={sub:'',g:'',by:'field'},li={};
const FO=['数と式','関数','図形','データの活用','物理','化学','生物','地学'],cols=all('.home>div');
all('.home li[data-u]').forEach((e,i)=>{li[e.dataset.u]=e;e.ix=i});
const nz=t=>t.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s・、。？！（）()「」ー-]/g,'');
const box=$('Hq'),hits=$('Hhits');
const draw=()=>{
 all('.hbar [data-k]').forEach(b=>press(b,M[b.dataset.k]===b.dataset.v));
 const q=nz(box.value);hits.hidden=!q;$('Hhome').hidden=!!q;
 if(q){const L=[];for(const u of U){if(M.sub&&u.subject!==M.sub||M.g&&u.grade!==M.g)continue;const un=nz(u.name).includes(q);for(const p of u.pages){const s=nz(p.name).includes(q)?0:nz(p.group+'').includes(q)||un?1:nz(p.say||'').includes(q)?2:-1;if(s>=0)L.push([s,u,p])}}
  L.sort((a,b)=>a[0]-b[0]);$('Hn').textContent=L.length?`${L.length}このシミュレーターが見つかりました`:'見つかりませんでした。ほかの言葉でためしてみよう。';
  $('Hl').innerHTML=L.slice(0,60).map(([,u,p])=>`<a class="${u.subject==='数学'?'math':'sci'}" href="#${p.tab}"><img src="thumbs/${p.tab}.webp" alt="" loading="lazy" width="400" height="260"><b>${p.name}</b><span>${u.grade}・${u.name}</span></a>`).join('');return}
 cols.forEach((c,j)=>{const sub=['数学','理科'][j];c.hidden=!!M.sub&&M.sub!==sub;const ul=c.querySelector('ul');
  const G=(M.by==='field'?FO:['中1','中2','中3']).map(k=>[k,U.filter(u=>u.subject===sub&&(M.by==='field'?u.field:u.grade)===k&&(!M.g||u.grade===M.g))]).filter(x=>x[1].length);
  ul.replaceChildren(...G.flatMap(([k,L])=>{const h=document.createElement('li');h.className='fld';h.textContent=k;return[h,...L.map(u=>li[u.id]).sort((a,b)=>a.ix-b.ix)]}));
  ul.querySelectorAll('small').forEach(s=>{const u=U.find(u=>u.id===s.closest('li').dataset.u);s.textContent=M.by==='field'?u.grade:u.field})});
 $('Hhome').classList.toggle('one',!!M.sub)};
all('.hbar [data-k]').forEach(b=>b.onclick=()=>{M[b.dataset.k]=b.dataset.v;draw()});
box.oninput=draw;$('Hrnd').onclick=()=>{const L=U.filter(u=>(!M.sub||u.subject===M.sub)&&(!M.g||u.grade===M.g)).flatMap(u=>u.pages);location.hash=L[Math.floor(Math.random()*L.length)].tab};draw()}
}
