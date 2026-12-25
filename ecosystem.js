// 理科：自然と人間（中3）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',OR='#e0782a',GY='#8a9aa3',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round;pointer-events:none">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`;
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};
const cel=(id,L)=>put(id,L.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const sm=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const rnd=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
// 折れ線の上の、割合 q の場所
const along=(P,q)=>{const L=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1]));let d=clamp(q,0,1)*L.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const u=L[i]?Math.min(1,d/L[i]):0;return[P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u]}d-=L[i]}};
// 折れ線の矢印
const way=(P,c,w=5,e='')=>{const n=P.length,[x,y]=P[n-1],[u,v]=P[n-2],a=Math.atan2(y-v,x-u),h=w*2.1+5,bx=x-Math.cos(a)*h*.8,by=y-Math.sin(a)*h*.8,k=h*.62;return`<g ${e}><path d="M${P.slice(0,-1).map(p=>p.map(f1).join(' ')).join('L')}L${f1(bx)} ${f1(by)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/><path d="M${f1(x)} ${f1(y)}L${f1(x-Math.cos(a)*h-Math.sin(a)*k)} ${f1(y-Math.sin(a)*h+Math.cos(a)*k)}L${f1(x-Math.cos(a)*h+Math.sin(a)*k)} ${f1(y-Math.sin(a)*h-Math.cos(a)*k)}Z" fill="${c}"/></g>`};
/* 生物の絵。中心が (0,0)、だいたい 横72×縦52 */
const E=(x,y,rx,ry,f,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${INK}" stroke-width="${w}"/>`;
const D=(d,f='none',w=2,c=INK)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye=(x,y,r=2.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const legs=(L,w=2.2)=>D(L.map(p=>`M${p[0]} ${p[1]}L${p[2]} ${p[3]}`+(p.length>4?`L${p[4]} ${p[5]}`:'')).join(''),undefined,w);
const IC={
 カエル:D('M-26 20C-30 0 -8 -14 6 -14C22 -16 30 -6 27 4C24 11 16 13 11 13L15 21H-1L-3 14L-9 21Z','#8cc152')+E(13,-15,6,6,'#8cc152')+eye(14,-16,2.6)+D('M12 3C18 5 23 3 27 1')+D('M-22 18C-20 6 -10 4 -7 14'),
 バッタ:D('M22 -6C28 -16 34 -20 38 -20M22 -6C30 -12 36 -12 39 -11',undefined,1.6)+D('M12 6L16 20M4 7L4 20',undefined,2.5)+D('M-34 4C-20 -8 4 -12 20 -10C30 -8 28 6 20 8C2 10 -16 10 -34 4Z','#93c957')+D('M-30 2C-14 -4 0 -6 12 -4',undefined,1.8)+D('M-2 4L-18 -18L-26 20',undefined,4,'#5f9a2c')+eye(21,-4,3),
 草:D('M-2 24C-6 6 -16 -8 -28 -14C-20 0 -14 12 -8 24ZM2 24C6 6 16 -8 28 -14C20 0 14 12 8 24Z','#8fbf4d',1.8)+D('M-6 24C-10 4 -10 -12 -14 -24C-3 -10 0 8 1 24ZM6 24C8 6 6 -8 12 -22C17 -6 14 10 11 24Z','#7db648',1.8)+D('M0 24C0 6 -1 -8 0 -22',undefined,2,'#5f8f2c')+[[-4,-20],[4,-17],[-4,-13],[4,-10]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4.6" fill="#e7c456" stroke="#8f6f1c" stroke-width="1.1" transform="rotate(${x*7} ${x} ${y})"/>`).join(''),
 ウサギ:`<circle cx="-27" cy="9" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2"/>`+D('M12 -14C4 -32 8 -40 13 -36C18 -32 18 -22 18 -14ZM18 -14C16 -32 22 -40 26 -35C30 -30 26 -20 23 -13Z','#d3b08c')+D('M-26 20C-34 -4 -10 -14 4 -4C10 -4 14 8 13 20Z','#d3b08c')+D('M8 -4C8 -18 30 -20 33 -5C34 3 26 8 16 7C11 6 8 2 8 -4Z','#d3b08c')+D('M-24 21C-24 8 -6 6 -4 21Z','#c49c74')+D('M-24 21H-2M4 21H16M8 10L10 20',undefined,2.4)+eye(23,-7,2.4)+D('M32 -4L30 -1'),
 ネズミ:D('M-24 12C-38 14 -40 2 -34 -4',undefined,2.6,'#c08f86')+D('M-26 14C-28 -10 -4 -16 10 -8C22 -8 32 2 36 9C34 15 24 16 12 16H-20C-24 16 -26 16 -26 14Z','#a99c93')+E(9,-10,7,7.5,'#d9b9ae')+eye(23,1,2.4)+D('M-16 16V20H-10M10 16V20H16',undefined,2.2)+`<circle cx="36" cy="9" r="2.4" fill="#d56a8b"/>`+D('M30 11L38 15M30 10L39 11',undefined,1),
 スズメ:D('M-3 15V23M6 15V23M-7 23H1M2 23H10',undefined,2,'#8a6a4a')+D('M-16 4L-38 6L-36 14L-10 13Z','#8a5a36')+D('M-20 6C-14 -10 4 -12 10 -10C14 -24 34 -20 32 -5C31 8 18 17 2 17C-10 17 -18 14 -20 6Z','#f2e6d6')+D('M9 -10C13 -24 34 -20 32 -8C24 -10 16 -8 9 -10Z','#9c5a34')+D('M-20 6C-14 -10 2 -12 8 -8C10 2 0 10 -12 10Z','#a96f43')+D('M-13 2C-8 -4 -2 -5 4 -4M-13 6C-8 2 -2 1 3 1',undefined,1.4,'#5f3a20')+D('M31 -8L40 -4L31 -1Z','#4d463f',1.6)+`<circle cx="21" cy="-1" r="3" fill="#33302c"/>`+eye(25,-7,2.2),
 ヘビ:D('M-36 16C-22 24 -14 14 -10 6C-4 -6 8 -4 6 8C4 20 22 22 22 6C22 -4 16 -12 24 -16',undefined,12)+D('M-36 16C-22 24 -14 14 -10 6C-4 -6 8 -4 6 8C4 20 22 22 22 6C22 -4 16 -12 24 -16',undefined,8,'#8fa05a')+D('M18 -12C16 -22 26 -26 34 -21C39 -17 36 -11 30 -10C25 -9 20 -8 18 -12Z','#8fa05a')+eye(29,-18,2)+D('M37 -16L43 -15M43 -15L46 -17M43 -15L46 -12',undefined,1.4,'#cf2438'),
 タカ:D('M-6 16V24M5 16V24M-11 24H0M1 24H11',undefined,2.6,'#e0a81c')+D('M-10 6L-34 24L-20 24L2 14Z','#5a4636')+D('M-18 10C-16 -12 0 -16 8 -14C12 -28 32 -26 32 -12C31 6 18 18 4 18C-8 18 -16 16 -18 10Z','#f4ead9')+D('M10 -2L13 2L16 -2M6 5L9 9L12 5M14 7L17 11L20 6',undefined,1.5,'#8a6a4a')+D('M-24 16C-20 -8 -2 -16 8 -14C10 0 -2 12 -24 16Z','#7d6048')+D('M-16 8C-10 0 -4 -4 4 -6M-12 11C-6 5 -2 2 4 -1',undefined,1.5,'#4a3626')+D('M7 -14C11 -28 32 -26 32 -13C24 -16 16 -12 7 -14Z','#7d6048')+D('M31 -15C38 -15 41 -10 38 -4C36 -8 34 -9 31 -9Z','#4d463f',1.6)+`<circle cx="25" cy="-13" r="3.4" fill="#ffd21f" stroke="${INK}" stroke-width="1.5"/>`+eye(25.6,-13,1.6),
 キツネ:D('M-18 8C-38 14 -44 -6 -36 -14C-30 -4 -22 -6 -16 -2Z','#e08a3c')+D('M-36 -14C-41 -8 -41 0 -38 5C-34 0 -33 -6 -36 -14Z','#fff',1.6)+D('M-16 6V22M-10 8V22M8 8V22M14 6V22',undefined,5,'#4d3a2e')+D('M-20 2C-18 -8 4 -8 14 -8C22 -4 18 10 12 12H-12C-18 12 -21 8 -20 2Z','#e08a3c')+D('M10 -10L11 -26L19 -18L27 -25L27 -12C32 -8 38 -4 40 -2C36 4 26 6 18 4C12 2 9 -4 10 -10Z','#e08a3c')+D('M24 4C30 -2 36 -3 40 -2C36 4 30 5 24 4Z','#fff',1.4)+eye(27,-9,2.2)+eye(39.5,-2,2.4),
 トビムシ:legs([[0,8,-3,18],[8,8,8,18],[15,7,19,17]])+D('M-20 8L-30 16L-18 18',undefined,2.2)+D('M-26 6C-26 -8 -6 -12 10 -8C16 -7 18 6 12 9C-4 13 -22 13 -26 6Z','#b9a6cf')+D('M-16 -7V10M-6 -9V11M4 -9V11',undefined,1.4)+E(20,-2,8,7.5,'#b9a6cf')+D('M24 -8L34 -18M20 -9L26 -22',undefined,2)+eye(22,-3,1.8),
 ササラダニ:legs([[-8,8,-16,16,-18,22],[0,10,-4,18,-5,24],[8,10,10,18,11,24],[14,6,22,14,25,21],[-8,-8,-16,-15,-19,-21],[0,-10,-4,-18,-5,-24],[8,-10,10,-18,11,-24],[14,-6,22,-14,25,-21]],2.4)+E(-3,0,21,15,'#8a4f2c')+E(20,0,7,7,'#a8683c')+`<ellipse cx="-8" cy="-5" rx="8" ry="4" fill="#fff" opacity=".35"/>`,
 ダンゴムシ:legs([[-20,10,-22,19],[-13,11,-15,20],[-6,12,-7,21],[1,12,1,21],[8,12,9,21],[15,11,17,20],[21,9,24,18]])+D('M26 2C32 -4 34 -10 40 -10M25 6C31 4 34 4 38 6',undefined,2)+D('M-32 11C-32 -22 28 -24 30 9C20 15 -22 15 -32 11Z','#76838c')+D('M-24 12C-24 0 -23 -6 -20 -9M-15 13C-15 -2 -14 -9 -12 -13M-6 13C-6 -4 -5 -11 -4 -15M3 13C3 -4 4 -11 4 -15M12 13C12 -2 12 -8 11 -13M20 12C20 2 20 -4 18 -9',undefined,1.6)+eye(26,2,1.8),
 カニムシ:legs([[-10,6,-18,18],[-4,8,-7,20],[2,8,4,20],[8,6,14,17],[-10,-6,-18,-18],[-4,-8,-7,-20],[2,-8,4,-20],[8,-6,14,-17]])+D('M14 5L24 14L32 9M14 -5L24 -14L32 -9',undefined,4.5,'#a5562e')+E(35,9,7,4.6,'#c06a3a')+E(35,-9,7,4.6,'#c06a3a')+D('M41 7L36 9L41 11M41 -11L36 -9L41 -7',undefined,1.4)+E(-10,0,20,11,'#c98a55')+D('M-20 -9V9M-13 -10V10M-6 -10V10M1 -9V9',undefined,1.3)+E(12,0,8,7.5,'#a5562e')+eye(15,-3,1.4)+eye(15,3,1.4),
 ムカデ:Array.from({length:16},(_,i)=>{const x=-36+i*4.3,y=6*Math.sin(i*.55);return D(`M${f1(x)} ${f1(y)}L${f1(x-4)} ${f1(y-13)}M${f1(x)} ${f1(y)}L${f1(x-4)} ${f1(y+13)}`,undefined,1.6,'#d98a2b')}).join('')+Array.from({length:16},(_,i)=>E(f1(-36+i*4.3),f1(6*Math.sin(i*.55)),4,5,'#8f3a22',1.2)).join('')+E(34,6,6.5,6,'#cf5a42')+D('M38 2L46 -8M39 6L49 4',undefined,1.8)+eye(36,4,1.4),
 小魚:D('M-20 0L-36 -10L-31 0L-36 10Z','#8fb0cc')+D('M-24 0C-12 -13 14 -13 32 0C14 13 -12 13 -24 0Z','#a9c8e0')+D('M-20 3C-6 10 14 10 28 3C14 13 -12 13 -20 3Z','#eef5fa',0)+D('M-24 0C-12 -13 14 -13 32 0C14 13 -12 13 -24 0Z')+D('M16 -7C13 -3 13 3 16 7',undefined,1.4)+eye(23,-2,2.2),
 ミジンコ:D('M4 -10L16 -24M4 -10L20 -18M4 -10L-4 -24',undefined,1.8)+D('M0 -14C14 -14 17 4 9 13C5 18 0 21 -5 27C-5 20 -12 12 -13 3C-14 -8 -8 -14 0 -14Z','#dcebc0')+D('M-2 -6C4 0 4 8 -2 14',undefined,3,'#9cc45a')+eye(6,-9,2.6),
 カワゲラ:legs([[4,-6,-2,-17,-8,-22],[12,-7,14,-18,10,-24],[19,-7,26,-17,31,-21],[4,6,-2,17,-8,22],[12,7,14,18,10,24],[19,7,26,17,31,21]],2.6)+D('M-26 -2L-42 -9M-26 2L-42 9M30 -3L42 -10M30 3L42 10',undefined,1.8)+D('M-28 0C-24 -7 -8 -7 0 -6V6C-8 7 -24 7 -28 0Z','#d9a441')+D('M-22 -4V4M-16 -5V5M-10 -6V6M-4 -6V6',undefined,1.5)+E(6,0,7,9,'#b57a26')+E(16,0,7,9,'#c98f34')+E(26,0,7,8,'#d9a441')+eye(28,-5,1.9)+eye(28,5,1.9),
 ヒラタカゲロウ:legs([[4,-7,-4,-17,-12,-19],[10,-8,8,-20,0,-25],[16,-8,22,-19,16,-26],[4,7,-4,17,-12,19],[10,8,8,20,0,25],[16,8,22,19,16,26]],3)+D('M-24 -2L-44 -13M-24 2L-44 13',undefined,1.8)+[-20,-15,-10,-5].map(x=>E(x,-7,4,3,'#dfe8c0',1.1)+E(x,7,4,3,'#dfe8c0',1.1)).join('')+D('M-26 0C-22 -6 -8 -6 0 -7V7C-8 6 -22 6 -26 0Z','#a99b5c')+E(8,0,10,10,'#8f8248')+D('M16 -14C28 -14 34 -7 34 0C34 7 28 14 16 14C13 6 13 -6 16 -14Z','#a99b5c')+eye(21,-7,2.8)+eye(21,7,2.8),
 サワガニ:legs([[-10,-6,-24,-14,-30,-8],[-11,-1,-27,-4,-34,3],[-10,4,-25,8,-30,16],[-8,8,-18,17,-20,25],[10,-6,24,-14,30,-8],[11,-1,27,-4,34,3],[10,4,25,8,30,16],[8,8,18,17,20,25]],2.8)+D('M-10 -9L-20 -20M10 -9L20 -20',undefined,5,'#c4552e')+D('M-20 -18C-30 -20 -30 -32 -20 -33L-22 -26L-15 -31C-12 -25 -14 -19 -20 -18Z','#d9693c')+D('M20 -18C28 -19 28 -29 20 -30L21 -25L15 -28C13 -23 15 -19 20 -18Z','#d9693c')+D('M-16 -6C-14 -14 14 -14 16 -6C18 4 10 14 0 14C-10 14 -18 4 -16 -6Z','#8a4a34')+D('M-6 -12V-16M6 -12V-16',undefined,2)+eye(-6,-17,2.4)+eye(6,-17,2.4),
 カワニナ:D('M0 -28C5 -20 10 -8 12 6C14 16 8 24 0 24C-8 24 -13 16 -11 6C-9 -8 -5 -20 0 -28Z','#5f5138')+D('M-4 -17C0 -14 4 -15 5 -18M-7 -8C-2 -4 6 -5 8 -9M-10 2C-3 7 8 5 11 0',undefined,1.8)+`<ellipse cx="5" cy="15" rx="6" ry="8" fill="#d8c8a0" stroke="${INK}" stroke-width="1.8" transform="rotate(12 5 15)"/>`,
 ゲンジボタル:D([-20,-14,-8,-2,4].map(x=>`M${x} -5L${x-4} -13M${x} 5L${x-4} 13`).join(''),undefined,2.2,'#8a8f7a')+legs([[14,-5,18,-13],[19,-5,24,-13],[24,-4,30,-11],[14,5,18,13],[19,5,24,13],[24,4,30,11]],2.2)+D('M-32 0C-30 -7 -20 -8 0 -8H24C30 -7 32 -3 32 0C32 3 30 7 24 8H0C-20 8 -30 7 -32 0Z','#4a463c')+D('M-24 -7V7M-17 -8V8M-10 -8V8M-3 -8V8M4 -8V8M11 -8V8M19 -8V8',undefined,1.5,'#a89f82')+E(34,0,5,4,'#7a6a4a',1.6),
 コオニヤンマ:legs([[8,-10,2,-24,-10,-28],[14,-9,18,-24,10,-31],[20,-6,32,-17,34,-26],[8,10,2,24,-10,28],[14,9,18,24,10,31],[20,6,32,17,34,26]],2.6)+D('M-34 0C-32 -12 -20 -19 -6 -18C4 -17 10 -11 12 -7V7C10 11 4 17 -6 18C-20 19 -32 12 -34 0Z','#8a6a3c')+D('M-26 -11V11M-18 -15V15M-10 -17V17M-2 -17V17',undefined,1.5)+D('M-30 0H8',undefined,1.5)+E(15,0,8,9,'#75572e')+E(27,0,7,9,'#8a6a3c')+eye(29,-6,2.2)+eye(29,6,2.2)+D('M33 -3L40 -8M33 3L40 8',undefined,4),
 ミズムシ:legs([-18,-12,-6,0,6,12,18].flatMap(x=>[[x,-9,x+(x<0?-5:3),-18,x+(x<0?-11:7),-22],[x,9,x+(x<0?-5:3),18,x+(x<0?-11:7),22]]),1.9)+D('M26 -4L48 -14M26 4L48 14M-30 -3L-41 -7M-30 3L-41 7',undefined,2)+D('M-31 0C-31 -9 -24 -12 0 -12C18 -12 27 -9 29 0C27 9 18 12 0 12C-24 12 -31 9 -31 0Z','#9a8f86')+D('M-20 -11V11M-13 -12V12M-6 -12V12M1 -12V12M8 -12V12M15 -11V11M21 -9V9',undefined,1.4)+eye(25,-4,1.6)+eye(25,4,1.6),
 シマイシビル:D('M-34 6C-22 -14 -10 -10 -2 0C8 12 20 10 32 -8',undefined,14)+D('M-34 6C-22 -14 -10 -10 -2 0C8 12 20 10 32 -8',undefined,10,'#a8794f')+D('M-33 7C-21 -13 -10 -9 -2 1C8 13 20 11 32 -7',undefined,2,'#5f3d22')+E(-34,7,6,5.5,'#c79a6e',1.8),
 タニシ:D('M0 -24C6 -22 9 -16 10 -11C18 -8 22 2 20 11C18 21 8 25 -2 24C-14 23 -20 15 -19 5C-18 -3 -14 -8 -10 -11C-9 -17 -5 -23 0 -24Z','#6b6a3c')+D('M-9 -11C-4 -6 6 -6 10 -11M-6 -18C-2 -15 4 -15 7 -18',undefined,1.8)+E(8,10,10,12,'#c9b98c',2)+E(8,11,6,8,'#8f7a4a',1.4),
 サカマキガイ:D('M0 -26C-5 -22 -7 -16 -8 -11C-16 -6 -18 6 -14 16C-10 25 2 26 8 20C16 12 14 -4 8 -11C7 -17 4 -23 0 -26Z','#d9b46a')+D('M8 -11C4 -7 -4 -7 -8 -11M6 -18C3 -15 -3 -15 -6 -18',undefined,1.6)+`<ellipse cx="-6" cy="10" rx="7" ry="13" fill="#f3e2b8" stroke="${INK}" stroke-width="1.8" transform="rotate(8 -6 10)"/>`,
 ユスリカ:D('M-32 8C-26 -14 -10 -14 -2 0C6 14 22 14 30 -6',undefined,11)+D('M-32 8C-26 -14 -10 -14 -2 0C6 14 22 14 30 -6',undefined,7.5,'#d8433c')+D('M-29 -4L-23 0M-20 -13L-18 -6M-10 -11L-13 -5M-3 -4L1 -6M6 4L3 9M14 9L13 14M22 4L27 8',undefined,1.4,'#7d1f1c')+E(31,-9,5,5,'#7a4a30',1.6),
 アメリカザリガニ:D('M9 -8L14 -20L10 -25M3 -9L4 -22L-1 -27M-3 -9L-6 -21L-12 -25M-8 -8L-14 -18L-20 -21M9 8L14 20L10 25M3 9L4 22L-1 27M-3 9L-6 21L-12 25M-8 8L-14 18L-20 21',undefined,2.4)+D('M24 -3C32 -6 34 -26 10 -34M24 3C32 6 34 26 10 34',undefined,1.8,RC)+D('M15 -7L23 -15M15 7L23 15',undefined,4.5,'#cf5a42')+D('M21 -14C22 -22 32 -25 39 -20L30 -18L39 -13C33 -8 23 -8 21 -14Z','#dd6b50')+D('M21 14C22 22 32 25 39 20L30 18L39 13C33 8 23 8 21 14Z','#dd6b50')+D('M-28 0L-40 -11L-34 -13L-27 -6ZM-28 0L-40 11L-34 13L-27 6Z','#dd6b50')+D('M-26 0L-41 -5V5Z','#dd6b50')+D('M-8 -8C-18 -8 -26 -6 -29 -4V4C-26 6 -18 8 -8 8Z','#e27a5e')+D('M-13 -8V8M-18 -7.5V7.5M-23 -6V6',undefined,1.8)+D('M-9 -8C0 -12 14 -10 20 -4L26 0L20 4C14 10 0 12 -9 8Z','#e27a5e')+D('M4 -10C0 -4 0 4 4 10',undefined,1.8)+eye(18,-6,2.4)+eye(18,6,2.4),
 ケイソウ:D('M-17 0C-10 -8 10 -8 17 0C10 8 -10 8 -17 0Z','#c9b24a')+D('M-12 0H12M-7 -4V4M0 -5V5M7 -4V4',undefined,1.2,'#7a6a1c')
};
const icon=(k,x,y,s=1,e='')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" style="pointer-events:none" ${e}>${IC[k]}</g>`;

/* ---- 1. 食物連鎖と食物網 ---- */
{
const N={草:[310,402],バッタ:[80,316],ネズミ:[370,308],ウサギ:[545,308],カエル:[72,160],スズメ:[215,250],ヘビ:[385,194],タカ:[540,70]},K=Object.keys(N),R=36;
const EAT=['草>バッタ','草>ウサギ','草>ネズミ','草>スズメ','バッタ>カエル','バッタ>スズメ','バッタ>ネズミ','カエル>ヘビ','カエル>タカ','スズメ>ヘビ','スズメ>タカ','ネズミ>ヘビ','ネズミ>タカ','ウサギ>タカ','ヘビ>タカ'];
const CH=['草>バッタ','バッタ>カエル','カエル>ヘビ','ヘビ>タカ'];
const M={v:'me',L:[],col:false,from:null,to:null,over:null,bad:null,bt:0,msg:'',q:9,key:''};
const sv=btns('szfv',[['me','つなぐ'],['one','食物連鎖'],['all','食物網']],()=>M.v,k=>{M.v=k;M.q=calm?9:0;M.bad=null;M.msg=''});
$('szfcol').onclick=()=>{M.col=!M.col};$('szfre').onclick=()=>{M.L=[];M.v='me';M.msg='';M.bad=null};
const at=p=>K.find(k=>Math.hypot(N[k][0]-p.x,N[k][1]-p.y)<R+8);
$('szf1').innerHTML='<g></g>'+K.map((k,i)=>`<circle id="szfh${i}" class="grab" cx="${N[k][0]}" cy="${N[k][1]}" r="${R+6}" fill="transparent"/>`).join('');
K.forEach((k,i)=>dragOn('szf1','szfh'+i,p=>{if(M.from){M.to=p;const o=at(p);M.over=o===M.from?null:o}},p=>{M.v='me';M.from=k;M.to=p;M.over=null;M.bad=null;M.msg=''},()=>{const a=M.from,b=M.over;M.from=M.over=null;if(!b)return;const e=a+'>'+b,r=b+'>'+a;
 if(EAT.includes(e)){const had=M.L.includes(e);if(!had)M.L.push(e);M.msg=`<b>${b}は、${a}を食べます。</b>${had?'この線は、もう引いてあります。':'矢印は「食べられるもの → 食べるもの」の向きです。'}`}
 else{M.bad=e;M.bt=1.6;M.msg=EAT.includes(r)?`<b>矢印の向きが逆です。</b>${a}が${b}を食べるので、${b} → ${a} と引きます。`:a==='草'?`${b}は、おもに動物を食べる<b>肉食動物</b>です。`:b==='草'?`草は植物なので、ほかの生物を食べません。光合成で<b>自分で養分をつくります</b>。`:`この中では、${a}は${b}のおもな食べ物ではありません。`}}));
const seg=(a,b)=>{const[x,y]=N[a],[u,v]=N[b],d=Math.hypot(u-x,v-y),i=(u-x)/d,j=(v-y)/d;return[[x+i*(R+3),y+j*(R+3)],[u-i*(R+6),v-j*(R+6)]]};
const role=k=>k==='草'?['生産者',GR,'#e3f3d0']:['バッタ','ウサギ','ネズミ','スズメ'].includes(k)?['消費者',OR,'#fdebd9']:['消費者',RC,'#fbdfe2'];
const step=dt=>{if(M.q<9)M.q=Math.min(9,M.q+dt*1.4);if(M.bad&&(M.bt-=dt)<=0)M.bad=null;
 const k=[M.v,M.L.length,M.col,M.from,M.over,M.to&&M.from?f1(M.to.x)+f1(M.to.y):'',M.bad,M.bad?Math.min(1,M.bt).toFixed(2):'',M.q.toFixed(2),M.q%1===0,M.msg].join();if(k===M.key)return;M.key=k;
 const S=M.v==='me'?M.L:M.v==='one'?CH:EAT,on=k=>M.v!=='one'||k==='草'||CH.some((e,i)=>e.endsWith('>'+k)&&M.q>i+.7);
 let o=card('#eef6e4');
 S.forEach((e,i)=>{const[a,b]=e.split('>'),P=seg(a,b),u=M.v==='one'?clamp(M.q-i,0,1):M.v==='all'?clamp(M.q*4-i*.5,0,1):1;if(u<=.05)return;const en=along(P,u);o+=way([P[0],en],M.v==='one'?RC:'#5f7f3a',M.v==='one'?7:4)});
 if(M.bad){const[a,b]=M.bad.split('>');o+=way(seg(a,b),RC,4,`opacity="${Math.min(1,M.bt).toFixed(2)}" stroke-dasharray="2 9"`)}
 if(M.from){const[x,y]=N[M.from],d=Math.hypot(M.to.x-x,M.to.y-y);if(d>R+18)o+=way([[x+(M.to.x-x)/d*(R+3),y+(M.to.y-y)/d*(R+3)],[M.to.x,M.to.y]],BL,6)}
 for(const k of K){const[x,y]=N[k],[,c,f]=role(k),hl=k===M.from||k===M.over;o+=`<g opacity="${on(k)?1:.35}"><circle cx="${x}" cy="${y}" r="${R}" fill="${M.col?f:'#fff'}" stroke="${hl?BL:M.col?c:'#9fb58a'}" stroke-width="${hl?5:M.col?4:2.5}"/>${icon(k,x,y,.78)}${k==='ネズミ'?tx(x+R+6,y+6,k,INK,15,'start'):tx(x,k==='バッタ'||k==='ウサギ'?y+R+20:y-R-8,k,INK,15)}</g>`}
 if(M.col)o+=[['生産者',GR,'#e3f3d0'],['消費者（植物を食べる）',OR,'#fdebd9'],['消費者（動物だけを食べる）',RC,'#fbdfe2']].map(([n,c,f],i)=>`<circle cx="26" cy="${26+i*24}" r="8" fill="${f}" stroke="${c}" stroke-width="3"/>`+tx(42,31+i*24,n,c,14,'start')).join('');
 $('szf1').children[0].innerHTML=o;sv();press($('szfcol'),M.col);$('szfre').disabled=!M.L.length;
 const n=M.L.length;
 put('szfsay',M.v==='one'?'草から順に1本でつながった、食べる・食べられるの関係を<b>食物連鎖</b>といいます。はじまりは、いつも<b>植物</b>です。':
  M.v==='all'?'実際には、1種類の動物が何種類もの生物を食べます。食物連鎖が<b>網の目</b>のようにからみ合ったつながりを<b>食物網</b>といいます。':
  (M.msg||(n?'':'生物をさわって、それを食べる生物まで線をのばそう。'))+(n===EAT.length?'<br><b>全部つながりました！</b> 網の目のようなつながりを<b>食物網</b>といいます。':n?`${M.msg?'<br>':''}見つけた線：<b>${n}</b> / ${EAT.length}本`:'')+(M.col?'<br>無機物から有機物をつくる植物が<b>生産者</b>、ほかの生物を食べる動物が<b>消費者</b>です。':''))};
animate($('szf1'),step);
parts.foodweb={get:()=>({v:M.v,L:M.L,col:M.col}),start:d=>{if(d){M.v=d.v;M.L=[...d.L];M.col=d.col}M.from=M.over=M.bad=null;M.msg='';M.q=9;M.key='';step(0)}};
}

/* ---- 2. 生物の数のつり合い ---- */
{
// n：もとの数を1としたときの、植物・草食動物・肉食動物の数。もとからのずれの増減で計算する
const CX=262,LV=[['植物',GR,'#cfe8a8',165,'草',166],['草食動物',OR,'#fbd7b4',98,'ウサギ',102],['肉食動物',RC,'#f7c0c6',46,'キツネ',38]],HH=56,GX=70,GW=520,GT=268,GB=426,TE=8;
const M={n:[1,1,1],e:'h+',run:false,t:0,his:[],gone:false,edit:false,q:0,ng:[],stop:0,key:''};
const EV={'h+':[1,1.45,1],'h-':[1,.55,1],'p-':[.5,1,1],'c0':[1,1,0]};
const begin=()=>{M.t=0;M.his=[[...M.n]];M.stop=0};
const setE=k=>{M.e=k;M.n=[...EV[k]];M.gone=k==='c0';M.run=false;M.q=0;begin()};
const sb=btns('szbe',[['h+','草食動物が増えた'],['h-','草食動物が減った'],['p-','植物が減った'],['c0','肉食動物がいない']],()=>M.e,setE);
$('szbgo').onclick=()=>{if(M.t>=TE)setE(M.e||'h+');M.run=!M.run};
const rate=n=>{const[p,h,c]=n.map(v=>v-1);return[-.9*h-.7*p,.6*p-(M.gone?.6:.9)*c-3*Math.max(0,-p-.45),M.gone?0:.8*h-.7*c]};
$('szb1').innerHTML='<g></g>'+LV.map((l,i)=>`<rect id="szbh${i}" class="grab" x="10" y="${l[5]}" width="504" height="${HH}" fill="transparent"/>`).join('');
let g0=0,n0=1;
LV.forEach((l,i)=>dragOn('szb1','szbh'+i,p=>{if(M.q)return;const v=clamp(n0+(Math.abs(p.x-CX)-g0)/l[3],.4,1.5);if(Math.abs(v-n0)<.01&&!M.edit)return;if(!M.edit){M.edit=true;if(M.e&&M.t===0)M.n=M.n.map((v,j)=>j===i?v:1);M.e='';M.run=false;if(i===2)M.gone=false}M.n[i]=v;begin()},p=>{g0=Math.abs(p.x-CX);n0=M.n[i]},()=>{M.edit=false}));
// 予想問題：草食動物が増えたあとの3つの場面
const QZ=[['草食動物が増えると、植物と肉食動物は？',['植物は減り、肉食動物は増える','植物は増え、肉食動物は減る','どちらも増える','どちらも減る'],0,.75,'食べられる量が増えるので<b>植物は減り</b>、食べ物が増えるので<b>肉食動物は増えます</b>。'],
 ['すると、増えていた草食動物は？',['さらに増える','減っていく'],1,1.6,'食べ物の植物が減り、食べられる数も増えたので、<b>草食動物は減ります</b>。'],
 ['草食動物が減ると、植物と肉食動物は？',['植物は減り、肉食動物は増える','植物は増え、肉食動物は減る','どちらも増える','どちらも減る'],1,TE,'<b>植物は増え、肉食動物は減って</b>、やがてもとのつり合いにもどります。']];
$('szbq').onclick=()=>{if(M.q){setE('h+');return}setE('h+');M.q=1;M.ng=[];M.ok=false};
$('szbqo').onclick=e=>{const b=e.target.closest('button');if(!b||!M.q||M.ok)return;const j=+b.dataset.j,Q=QZ[M.q-1];if(j===Q[2]){M.ok=true;M.stop=Q[3];M.run=true}else if(!M.ng.includes(j))M.ng.push(j)};
const step=dt=>{
 if(M.run){const s=dt*(M.t<3?.3:.6);for(let k=0;k<4;k++){const r=rate(M.n);M.n=M.n.map((v,i)=>M.gone&&i===2?0:clamp(v+r[i]*s/4,.12,1.9))}M.t+=s;M.his.push([...M.n,M.t]);
  if(M.stop&&M.t>=M.stop){M.stop=0;M.run=false;if(M.q<3){M.q++;M.ok=false;M.ng=[]}}if(M.t>=TE){M.t=TE;M.run=false}}
 const k=[M.n.map(v=>v.toFixed(3)),M.e,M.run,M.t.toFixed(3),M.t%1===0,M.q,M.ok,M.ng.length,M.edit].join();if(k===M.key)return;M.key=k;
 const r=rate(M.n),mv=M.run||M.t>0&&M.t<TE;let o=card()+tx(CX,26,'段の幅が、生物の数を表す',GY,14);
 LV.forEach(([nm,c,f,w,ic,y],i)=>{const v=M.n[i],W=w*v;o+=`<clipPath id="szbk${i}"><rect x="${f1(CX-W)}" y="${y}" width="${f1(W*2)}" height="${HH}" rx="8"/></clipPath>`;
  if(W>1){o+=`<rect x="${f1(CX-W)}" y="${y}" width="${f1(W*2)}" height="${HH}" rx="8" fill="${f}" stroke="${c}" stroke-width="3"/><g clip-path="url(#szbk${i})">`;const st=i?52:42,m=Math.ceil(W/st)+1;for(let j=-m;j<=m;j++){const x=CX+j*st;if(Math.abs(x-CX)+st*.42<W)o+=icon(ic,x,y+HH/2+(i?2:3),i?.62:.66)}o+='</g>'}
  o+=`<rect x="${CX-w}" y="${y}" width="${w*2}" height="${HH}" rx="8" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 6" opacity=".55"/>`;
  const s=!mv?0:r[i]>.03?1:r[i]<-.03?-1:0;o+=tx(612,y+24,nm,c,16,'end')+(M.gone&&i===2?tx(612,y+48,'いない',GY,15,'end'):s?tx(612,y+48,s>0?'▲ 増える':'▼ 減る',s>0?RC:BL,16,'end'):'')});
 // グラフ
 const X=t=>GX+t/TE*GW,Y=v=>GB-v/2*(GB-GT);
 o+=`<rect x="${GX}" y="${GT}" width="${GW}" height="${GB-GT}" fill="#fff"/>`+ln(GX,Y(1),GX+GW,Y(1),INK,1.8,'stroke-dasharray="5 6" opacity=".55"')+ln(GX,GT,GX,GB,INK,2.5)+ln(GX,GB,GX+GW,GB,INK,2.5)+tx(GX-8,Y(1)+5,'もと',INK,14,'end')+tx(GX-8,GT+14,'多い',GY,14,'end')+tx(GX-8,GB,'0',GY,14,'end')+tx(GX+GW,GB+18,'時間 →',GY,14,'end');
 const H=M.his;LV.forEach(([,c],i)=>{const q=H.filter((_,j)=>j%4===0||j===H.length-1);if(H.length>1)o+=`<path d="M${q.map(h=>f1(X(h[3]||0))+' '+f1(Y(h[i]))).join('L')}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`;o+=`<circle cx="${f1(X(M.t))}" cy="${f1(Y(M.n[i]))}" r="6" fill="${c}" stroke="#fff" stroke-width="2"/>`});
 $('szb1').children[0].innerHTML=o;sb();
 $('szbgo').textContent=M.run?'止める':M.t>=TE?'もう一度':'時間を進める';$('szbgo').disabled=!!M.q;$('szbq').textContent=M.q?'問題をやめる':'予想問題';press($('szbq'),!!M.q);$('szbe').querySelectorAll('button').forEach(b=>b.disabled=!!M.q);
 const fin=M.q===3&&M.ok&&M.t>=TE;$('szbqb').hidden=!M.q||fin;
 if(M.q){const Q=QZ[M.q-1];put('szbqt',`問${M.q}　${Q[0]}`);put('szbqo',Q[1].map((s,j)=>`<button data-j="${j}">${s}</button>`).join(''));$('szbqo').className=Q[1].some(s=>s.length>9)?'':'sz2';if($('szbqo').className==='')$('szbqo').style.cssText='display:grid;gap:8px';else $('szbqo').style.cssText='';[...$('szbqo').children].forEach((b,j)=>{b.className=M.ok&&j===Q[2]?'ok':M.ng.includes(j)?'ng':''})}
 const D0=['h+','h-','p-','c0'].indexOf(M.e),en=M.t>=TE;
 put('szbsay',M.q?(fin?'<b>全部できました！</b> 草食動物が増えても、植物と肉食動物の数が変わることで、もとのつり合いにもどります。':M.ok?'<b>正解！</b> '+QZ[M.q-1][4]:M.ng.length?'おしい！「食べ物が増えるか」「食べられる数が増えるか」で考えよう。':(M.q>1?QZ[M.q-2][4]+'<br>':'')+'図を見て、次に起こることを選ぼう。'):
  M.gone?(en?'もとのつり合いには<b>もどりません</b>。植物は大きく減ったままで、草食動物も、食べ物が足りずに増え続けることはできません。':'肉食動物がいないと、草食動物は<b>食べられずに増え続け</b>、植物が大きく減ります。'):
  en?'増えたり減ったりしながら、<b>もとのつり合い</b>にもどりました。このように、生物の数はほぼ一定に保たれています。':
  M.t===0?(D0<0?'点線が、もとの数です。「時間を進める」を押そう。':['草食動物が増えました。','草食動物が減りました。','植物が減りました。'][D0]+'このあと、ほかの生物の数はどうなるかな？ 点線が、もとの数です。'):
  D0===0?(M.t<.75?'①草食動物が増えたので、<b>植物は減り、肉食動物は増える</b>。':M.t<1.5?'②食べ物が減り、食べられる数も増えたので、<b>草食動物は減る</b>。':'③草食動物が減ったので、<b>植物は増え、肉食動物は減る</b>。'):
  D0===1?(M.t<.75?'①草食動物が減ったので、<b>植物は増え、肉食動物は減る</b>。':M.t<1.5?'②食べ物が増え、食べられる数も減ったので、<b>草食動物は増える</b>。':'③草食動物が増えたので、<b>植物は減り、肉食動物は増える</b>。'):
  D0===2?(M.t<1?'①食べ物が減ったので、<b>草食動物が減る</b>。':M.t<2.5?'②草食動物が減ると、<b>植物は増え、肉食動物は減る</b>。':'③食べ物がもどり、<b>草食動物も増えていく</b>。'):
  '「食べ物が増えるか、減るか」「食べられる数が増えるか、減るか」に注目しよう。')};
animate($('szb1'),step);
parts.ecobal={get:()=>({e:M.e||'h+'}),start:d=>{setE(d?d.e:'h+');M.edit=false;M.key='';step(0)}};
}

/* ---- 3. 生物濃縮 ---- */
{
// 植物プランクトン27 → 動物プランクトン9 → 小さい魚3 → 大きい魚1。粒は食べた動物の体に移る
const RW=[['植物プランクトン',27,398],['動物プランクトン',9,300],['小さい魚',3,196],['大きい魚',1,80]],M={k:'keep',n:1,s:0,q:1,key:''};
const px=(s,j)=>s===3?345:s===2?190+j*165:s===1?147+j*54:134+j*18;
const sk=btns('szmk',[['keep','分解されにくい'],['out','体の外に出やすい']],()=>M.k,k=>{M.k=k});
inp('szmn',v=>{M.n=v});$('szmgo').onclick=()=>{if(M.s<3&&M.q>=1){M.s++;M.q=calm?1:0}};$('szmre').onclick=()=>{M.s=0;M.q=1};
const spot=(s,j,i,t)=>{if(s===0)return[px(0,j),398+(i-(t-1)/2)*8];const a=i*2.4,r=Math.sqrt((i+.5)/Math.max(t,3)),e=[0,[11,14],[34,11],[74,26]][s];return[px(s,j)+(s===1?-1:0)+e[0]*r*Math.cos(a),RW[s][2]+(s===1?1:0)+e[1]*r*Math.sin(a)]};
const step=dt=>{if(M.q<1)M.q=Math.min(1,M.q+dt/1.7);const k=[M.k,M.n,M.s,M.q].join();if(k===M.key)return;M.key=k;
 const{s,n,q}=M,u=sm(0,1,q),keep=M.k==='keep';let o=card('#d9eef8');
 for(let i=0;i<n*14;i++)o+=`<circle cx="${f1(18+rnd(i)*584)}" cy="${f1(20+rnd(i+90)*410)}" r="2.4" fill="${RC}" opacity=".35"/>`;
 RW.forEach(([nm,c,y],r)=>{const op=r<s-1?.18:r===s-1?1-.82*u:1;for(let j=0;j<c;j++){const x=px(r,j);o+=r===0?`<g opacity="${op.toFixed(2)}"><ellipse cx="${x}" cy="${y}" rx="7.5" ry="15" fill="#cfe08a" stroke="#6d7f24" stroke-width="1.6"/><path d="M${x} ${y-11}V${y+11}" stroke="#6d7f24" stroke-width="1"/></g>`:`<g opacity="${op.toFixed(2)}">`+(r===1?icon('ミジンコ',x,y,1.05):r===2?icon('小魚',x,y,1.75):`<g transform="translate(${x} ${y})">${BIG}</g>`)+'</g>'}
  o+=r<2?tx(12,y-6,nm.slice(0,2),INK,14,'start')+tx(12,y+12,'プランクトン',INK,14,'start'):tx(12,y+5,nm,INK,15,'start')});
 // 粒
 for(let j=0;j<27;j++)for(let m=0;m<n;m++){const own=z=>Math.floor(j/3**z),idx=z=>keep||z===0?(j%3**z)*n+m:m,al=z=>keep||j%3**z===0,tot=z=>keep?3**z*n:n;
  let x,y,op=1;if(s===0||q>=1){if(!al(s))continue;[x,y]=spot(s,own(s),idx(s),tot(s))}
  else{if(!al(s-1))continue;const A=spot(s-1,own(s-1),idx(s-1),tot(s-1)),st=al(s),B=st?spot(s,own(s),idx(s),tot(s)):[px(s,own(s))+(rnd(j)-.5)*90,RW[s][2]+46];x=A[0]+(B[0]-A[0])*u;y=A[1]+(B[1]-A[1])*u;if(!st)op=1-sm(.6,1,q)}
  o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${s===0?3.4:4}" fill="${RC}" stroke="#fff" stroke-width="1" opacity="${op.toFixed(2)}"/>`}
 const each=z=>keep?3**z*n:n,dn=q>=1;
 $('szm1').innerHTML=o;sk();$('szmno').textContent=['','少ない','ふつう','多い'][n];
 $('szmgo').innerHTML=['動物プランクトンが<br>食べる','小さい魚が食べる','大きい魚が食べる','食べ終わり'][s];$('szmgo').disabled=s===3||!dn;$('szmre').disabled=s===0;
 cel('szmcell',RW.map(([nm],z)=>[nm+'1匹',z<s||z===s&&dn?each(z)+' 個':'？']).map(([a,b],z)=>[z===0?'植物プランクトン1つ':a,b]));
 put('szmsay',s===0?'水中の物質が、植物プランクトンに少しだけ入っています。順番に食べさせてみよう。':!dn?'3つ食べると、3つ分の粒が体に入ります。':
  keep?(s<3?`粒は<b>体の中に残り</b>ます。${RW[s][0]}1匹の粒は、植物プランクトンの<b>${3**s}倍</b>です。`:'食べた有機物の多くは、呼吸などで使われます。でも、この物質は分解されにくく、体に残ります。食物連鎖の上の生物ほど濃くたまることを<b>生物濃縮</b>といいます。'):
  s<3?'粒の多くは、体の外に出されました。':'体の外に出やすい物質なら、上の生物でも<b>濃くなりません</b>。「分解されにくい」とくらべよう。')};
const BIG=D('M-92 0L-128 -34L-116 0L-128 34Z','#6f93b3',2.5)+D('M-14 -36L10 -60L34 -36Z','#6f93b3',2.5)+D('M-100 0C-66 -46 44 -52 104 2C44 48 -66 44 -100 0Z','#8fb0cc',2.5)+D('M-86 10C-40 32 44 34 94 8C44 48 -58 42 -86 10Z','#e8f1f7',0)+D('M-100 0C-66 -46 44 -52 104 2C44 48 -66 44 -100 0Z',undefined,2.5)+D('M66 -26C58 -10 58 12 66 28M104 2L90 6',undefined,2)+eye(84,-8,4);
animate($('szm1'),step);
parts.biomag={get:()=>({k:M.k,n:M.n}),start:d=>{if(d){M.k=d.k;M.n=d.n}M.s=0;M.q=1;M.key='';setv('szmn',M.n,1);step(0)}};
}

/* ---- 4. 土の中の生物（ツルグレン装置） ---- */
{
const AN=[['トビムシ','落ち葉やカビ',1],['ササラダニ','落ち葉やカビ',1],['ダンゴムシ','落ち葉',1],['カニムシ','小さな動物',0],['ムカデ','小さな動物',0]],PL={wood:['林の落ち葉の下',[10,8,3,2,1]],grass:['草地',[5,4,1,1,0]],yard:['校庭',[1,1,0,0,0]]},CX=165;
const M={p:'wood',on:false,t:0,li:0,cnt:[0,0,0,0,0],res:{},key:''},END=11;
const again=()=>{M.t=0;M.on=false;M.cnt=[0,0,0,0,0]};
const sp=btns('szsp',[['wood','林の落ち葉'],['grass','草地'],['yard','校庭']],()=>M.p,k=>{if(k!==M.p){M.p=k;again()}});
$('szsgo').onclick=()=>{if(M.t>=END)again();else M.on=!M.on};
const list=p=>{const L=[];PL[p][1].forEach((n,a)=>{for(let i=0;i<n;i++)L.push(a)});return L.map((a,i)=>({a,sx:CX+(rnd(i*3+a)-.5)*140,sy:150+rnd(i*7+2)*44,d:.4+rnd(i*5+1)*4.2,w:rnd(i+11)*6,rx:CX+(rnd(i*11+4)-.5)*66,ry:412-rnd(i*13+5)*16}))},LS=Object.fromEntries(Object.keys(PL).map(k=>[k,list(k)]));
const SC=[.26,.24,.42,.34,.5];
// 光からにげて下へ → 金あみを通る → ろうとをすべる → ビーカーへ
const pos=(b,t)=>{const v=16,T1=b.d+(212-b.sy)/v;if(t<b.d)return[b.sx,b.sy,0];if(t<T1)return[b.sx+Math.sin((t-b.d)*3+b.w)*3,b.sy+(t-b.d)*v,0];const h=t-T1,y=212+.5*260*h*h;if(y>=b.ry)return[b.rx,b.ry,1];const w=y<222?84:y<296?84-(y-222)/74*74:y<330?10:10+(y-330)*.5,x=clamp(b.sx,CX-w,CX+w);return[y>330?x+(b.rx-x)*(y-330)/(b.ry-330):x,y,0]};
const step=dt=>{M.li=calm?+M.on:ease(M.li,+M.on,dt,8);if(M.on){M.t=calm?END:Math.min(END,M.t+dt);if(M.t>=END){M.res[M.p]=PL[M.p][1].reduce((a,b)=>a+b)}}
 const k=[M.p,M.on,M.t,M.li.toFixed(2),M.li%1===0,Object.keys(M.res).length].join();if(k===M.key)return;M.key=k;
 const wood=M.p==='wood',yard=M.p==='yard',c=[0,0,0,0,0];let o=card();
 // 電球とスタンド
 o+=ln(CX,0,CX,30,'#5b6f7a',4)+`<path d="M${CX-46} 74C${CX-42} 40 ${CX-20} 28 ${CX} 28C${CX+20} 28 ${CX+42} 40 ${CX+46} 74Z" fill="#7d93a0" stroke="${INK}" stroke-width="2.5"/>`;
 if(M.li>.02)o+=`<path d="M${CX-44} 76H${CX+44}L${CX+88} 214H${CX-88}Z" fill="#ffe04a" opacity="${(.38*M.li).toFixed(2)}"/>`;
 o+=`<circle cx="${CX}" cy="78" r="15" fill="${mix('#e8edf0','#ffe04a',M.li)}" stroke="${INK}" stroke-width="2.5"/>`;
 // 土
 const dry=sm(0,9,M.t);o+=`<path d="M${CX-86} 140H${CX+86}V214H${CX-86}Z" fill="${mix(yard?'#c9b08a':'#8a6544',yard?'#d9c6a4':'#ab8763',dry)}"/>`;
 o+=`<clipPath id="szsk"><path d="M${CX-88} 100H${CX+88}V220H${CX-88}Z"/></clipPath><g clip-path="url(#szsk)">`;if(!yard)for(let i=0;i<(wood?16:5);i++){const x=CX-76+i*(wood?9.6:34),y=140+(i*7%9);o+=`<path d="M0 0C8 -9 20 -9 27 0C20 7 8 7 0 0ZM0 0H22" fill="${['#b9803f','#a5622e','#cda052'][i%3]}" stroke="#6b4420" stroke-width="1.2" transform="translate(${f1(x-8)} ${y}) rotate(${(i*47)%50-25})"/>`}
 if(M.p==='grass')for(let i=0;i<13;i++)o+=D(`M${CX-78+i*13} 142l${i%2?-5:5} -17`,undefined,3,'#7db648');o+='</g>';
 // ビーカーとエタノール
 o+=`<path d="M${CX-54} 372H${CX+54}V414a10 10 0 0 1 -10 10H${CX-44}a10 10 0 0 1 -10 -10Z" fill="#dbeef9"/>`;
 // 動物
 for(const b of LS[M.p]){const[x,y,z]=pos(b,M.t);if(z)c[b.a]++;o+=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${z?(b.w*60)%50-25:M.t>b.d?90:b.w*60}) scale(${SC[b.a]})">${IC[AN[b.a][0]]}</g>`}
 // ろうとと金あみ、ビーカーの線
 o+=`<path d="M${CX-90} 112V220L${CX-13} 298V330L${CX+13} 322V298L${CX+90} 220V112" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`+ln(CX-86,216,CX+86,216,'#5b6f7a',3.5,'stroke-dasharray="7 6"')+`<path d="M${CX-54} 336V414a10 10 0 0 0 10 10H${CX+44}a10 10 0 0 0 10 -10V336" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
 o+=tx(CX+54,62,'電球',INK,15,'start')+tx(18,184,wood?'落ち葉':yard?'校庭':'草地',INK,15,'start')+tx(18,202,yard?'の土':'と土',INK,15,'start')+tx(CX+98,221,'金あみ',INK,14,'start')+tx(CX+62,402,'エタノール',INK,14,'start');
 // 見つかった動物の一覧
 o+=`<rect x="340" y="16" width="266" height="418" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+tx(473,44,'ビーカーに落ちた動物',INK,16);
 AN.forEach(([nm,eat,lf],i)=>{const y=92+i*75;o+=(i?ln(354,y-37,592,y-37,'#dfe8ed',2):'')+`<g opacity="${c[i]?1:.22}">${icon(nm,384,y,.82)}</g>`+tx(436,y-6,nm,INK,16,'start')+tx(436,y+16,c[i]?eat+'を食べる':'まだいない',c[i]?(lf?GR:RC):GY,13,'start')+(c[i]?tx(596,y-6,c[i]+'匹',INK,17,'end'):'')});
 $('szs1').innerHTML=o;sp();$('szsgo').textContent=M.t>=END?'もう一度':M.on?'電球を消す':'電球をつける';
 cel('szscell',Object.entries(PL).map(([k,v])=>[k==='wood'?'林の落ち葉':v[0],M.res[k]===undefined?'？':M.res[k]+'匹']));
 const al=Object.keys(M.res).length===3;
 put('szssay',M.t===0&&!M.on?`${wood?'林の落ち葉と土':yard?'校庭の土':'草地の土'}を入れました。電球の<b>光と熱</b>で、土は上からかわいていきます。`:M.t<END?'土の中の動物は、<b>光・熱・乾燥</b>をきらって、下へにげます。金あみを通りぬけた動物が、ビーカーに落ちます。':
  al?'落ち葉の多い所ほど、小動物がたくさんいます。<b>落ち葉</b>から始まる食物連鎖が、土の中にもあるからです。<br>（数は、およそのようすを表す例です）':
  `落ち葉を食べる動物と、その動物を食べる動物がいます。土の中にも<b>食物連鎖</b>があります。ほかの場所の土ともくらべよう。`)};
animate($('szs1'),step);
parts.soil={get:()=>({p:M.p}),start:d=>{if(d)M.p=d.p;again();M.res={};M.li=0;M.key='';step(0)}};
}

/* ---- 5. 分解者のはたらき ---- */
{
const M={d:0,V:0,li:false,io:false,z:false,L:0,I:0,Z:0,T:0,key:''},LEFT=[1,.86,.5,.16,.03,0];
const G=glide();inp('szdn',v=>{M.d=v},G.live('d'));
$('szdl').onclick=()=>{M.li=!M.li};$('szdi').onclick=()=>{M.io=!M.io};$('szdz').onclick=()=>{M.z=!M.z};
const left=v=>{const i=clamp(Math.floor(v),0,4),u=v-i;return LEFT[i]+(LEFT[i+1]-LEFT[i])*u};
const tube=(x,f)=>`<path d="M${x-19} 326V388a19 19 0 0 0 38 0V326Z" fill="${f}"/><path d="M${x-19} 300V388a19 19 0 0 0 38 0V300" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${x-24} 300H${x+24}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
const step=dt=>{G.step({d:M.d},dt);M.V=G.V.d;for(const[a,b]of[['L','li'],['I','io'],['Z','z']])M[a]=calm?+M[b]:ease(M[a],+M[b],dt,b==='z'?9:3.2);if(M.z&&!calm)M.T+=dt;
 const k=[M.V.toFixed(3),M.V%1===0,M.d,M.L.toFixed(3),M.L%1===0,M.I.toFixed(3),M.I%1===0,M.Z.toFixed(3),M.Z%1===0,M.li,M.io,M.z,M.T].join();if(k===M.key)return;M.key=k;
 const s=left(M.V),se=LEFT[M.d];let o=card()+ln(310,24,310,430,'#cfdde4',2);
 [[155,0],[465,1]].forEach(([x,b])=>{const st=b?1:s,co=1-st;
  o+=`<rect x="${x-128}" y="14" width="256" height="32" rx="10" fill="${b?'#d6e6fa':'#fbe6d3'}"/>`+tx(x,36,b?'B　沸騰させて、さました液':'A　そのままの液',b?BL:'#b4560f',16);
  // フラスコ
  o+=`<path d="M${x-37} 160L${x-66} 226a14 14 0 0 0 13 20H${x+53}a14 14 0 0 0 13 -20L${x+37} 160Z" fill="${b?'#efe7d2':'#e9dcbd'}"/><path d="M${x-17} 78V112L${x-66} 226a14 14 0 0 0 13 20H${x+53}a14 14 0 0 0 13 -20L${x+17} 112V78" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x-21} 62H${x+21}L${x+16} 88H${x-16}Z" fill="#8a6a56" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if(M.Z>.01){const R=84*M.Z;o+=`<clipPath id="szdk${b}"><circle cx="${x}" cy="158" r="${f1(R)}"/></clipPath><circle cx="${x}" cy="158" r="${f1(R)}" fill="#fbf6e6"/><g clip-path="url(#szdk${b})">`;
   for(let i=0;i<22;i++){const v=i/22,a=clamp((st-v)*22,0,1);if(a>0)o+=`<circle cx="${f1(x-70+rnd(i+3)*140)}" cy="${f1(88+rnd(i+40)*140)}" r="${f1(7*a)}" fill="#fff" stroke="#8d86b8" stroke-width="2.5"/>`}
   if(!b){const n=6+Math.round(co*16);for(let i=0;i<n;i++){const X=x-66+rnd(i+70)*132+Math.sin(M.T*(.8+rnd(i))+i)*5,Y=92+rnd(i+120)*132+Math.cos(M.T*(.7+rnd(i+9))+i*2)*5;o+=`<rect x="-8" y="-3.6" width="16" height="7.2" rx="3.6" fill="#f0a63c" stroke="#8a5510" stroke-width="1.6" transform="translate(${f1(X)} ${f1(Y)}) rotate(${f1(rnd(i+5)*180+Math.sin(M.T+i)*20)})"/>`}
    o+=D(`M${x-84} 206C${x-50} 196 ${x-40} 214 ${x-14} 204M${x-52} 201C${x-46} 186 ${x-36} 184 ${x-28} 172`,undefined,4,'#b58fc4');
    if(co>.02&&M.V<4.9)for(let i=0;i<7;i++){const v=(M.T*.28+i/7)%1;o+=`<circle cx="${f1(x-54+i*18)}" cy="${f1(226-v*130)}" r="4.5" fill="#fff" stroke="${GY}" stroke-width="2"/>`}}
   o+=`</g><circle cx="${x}" cy="158" r="${f1(R)}" fill="none" stroke="${INK}" stroke-width="4"/>`;if(M.Z>.9)o+=tx(x,262,b?'微生物は死んでいる':(st<.02?'デンプンがなくなった':M.V<.05?'微生物がいる':'微生物がデンプンを分解'),b?GY:GR,14)}
  else o+=tx(x,206,'デンプン入り',INK,14)+tx(x,270,Math.round(M.V)?Math.round(M.V)+'日後':'はじめ',INK,16);
  // 石灰水とヨウ素液
  const tl=x-62,ti=x+62,tb=co*M.L;
  o+=tube(tl,mix('#e4f2f8','#ffffff',tb));if(tb>.05)for(let i=0;i<26;i++)o+=`<circle cx="${f1(tl-14+rnd(i+200)*28)}" cy="${f1(330+rnd(i+260)*66)}" r="3.6" fill="#b9c4ca" opacity="${(tb*.85).toFixed(2)}"/>`;
  if(M.li&&M.L<.97)for(let i=0;i<4;i++)o+=`<circle cx="${tl-6+i*4}" cy="${f1(392-((M.L*3+i*.25)%1)*60)}" r="3.5" fill="#fff" stroke="${GY}" stroke-width="1.5"/>`;
  o+=tube(ti,mix('#efe7d2',mix('#d9a45c','#3d2c80',Math.pow(st,.55)),M.I));if(M.io&&M.I<.5)o+=`<path d="M${ti} ${f1(292+M.I*60)}c6 10 8 15 0 18c-8 -3 -6 -8 0 -18Z" fill="#a9651c"/>`;
  o+=tx(tl,426,'石灰水',INK,14)+tx(ti,426,M.io?'液＋ヨウ素液':'液',INK,14);
  if(M.L>.85&&M.li)o+=tx(tl,292,co>.75?'白くにごる':co>.08?'少しにごる':'変化なし',co>.08?RC:GY,15);
  if(M.I>.85&&M.io)o+=tx(ti,292,st>.75?'青紫色':st>.08?'うすい青紫':'変化なし',st>.08?'#3d2c80':GY,15)});
 $('szd1').innerHTML=o;$('szdno').textContent=M.d?M.d+'日':'0日（はじめ）';press($('szdl'),M.li);press($('szdi'),M.io);press($('szdz'),M.z);$('szdz').textContent=M.z?'フラスコにもどす':'液の中を拡大する';
 put('szdsay',!M.li&&!M.io&&!M.z?'AとBのちがいは、<b>沸騰させたかどうか</b>だけです（対照実験）。空気中の微生物が入らないように、ふたをします。':
  M.z&&!M.d?'Aの液には、<b>菌類・細菌類</b>などの微生物（オレンジ色）がいます。白い粒はデンプンです。日数を進めてみよう。':
  M.z?'Aでは、<b>菌類・細菌類</b>がデンプンを分解し、二酸化炭素を出しています（呼吸）。Bでは、<b>沸騰させたときに微生物が死んだ</b>ので、分解が起こりません。':
  M.d===0?'まだ分解されていないので、AとBに差はありません。日数を増やしてみよう。':
  (M.li?`<b>石灰水</b>：Aだけ${se<.25?'白くにごりました':'少しにごりました'}。Aで<b>二酸化炭素</b>が発生したからです。`:'')+(M.li&&M.io?'<br>':'')+(M.io?`<b>ヨウ素液</b>：Bは青紫色。Aは${se<.08?'変化しないので、<b>デンプンがなくなりました</b>。':se<.75?'色がうすく、デンプンが減っています。':'まだデンプンが残っています。'}`:'')+(M.li&&M.io&&se<.25?'<br>微生物が、デンプンを二酸化炭素などに分解しました。このような生物を<b>分解者</b>といいます。':''))};
animate($('szd1'),step);
parts.decomp={get:()=>({d:M.d}),start:d=>{if(d)M.d=d.d;M.li=M.io=M.z=false;M.L=M.I=M.Z=0;M.T=0;G.clear();M.key='';setv('szdn',M.d,1);step(0)}};
}

/* ---- 6. 炭素の循環 ---- */
{
const PT={air:[310,50],pl:[84,226],he:[232,252],ca:[376,252],de:[216,417],fo:[548,404]};
const AR=[
 ['ph','air','pl','光合成',[[62,82],[62,196]],54,146,'end',GR],
 ['rp','pl','air','呼吸',[[106,196],[106,82]],114,146,'start',BL],
 ['rh','he','air','呼吸',[[232,214],[232,82]],240,146,'start',BL],
 ['rc','ca','air','呼吸',[[376,214],[376,82]],384,146,'start',BL],
 ['rd','de','air','呼吸',[[398,388],[452,388],[452,82]],460,146,'start',BL],
 ['e1','pl','he','食べる',[[134,252],[192,252]],162,238,'middle',OR],
 ['e2','he','ca','食べる',[[274,252],[334,252]],303,238,'middle',OR],
 ['dp','pl','de','落ち葉など',[[84,306],[84,366]],92,342,'start','#8a5a32'],
 ['dh','he','de','死がい・ふん',[[232,300],[232,366]],240,342,'start','#8a5a32'],
 ['dc','ca','de','',[[376,300],[376,366]],384,342,'start','#8a5a32'],
 ['bu','fo','air','燃焼',[[548,372],[548,82]],556,146,'start',RC]],A=Object.fromEntries(AR.map(a=>[a[0],a]));
const NM={air:['大気','二酸化炭素'],pl:['植物（生産者）','有機物（デンプンなど）'],he:['草食動物（消費者）','有機物（体の成分）'],ca:['肉食動物（消費者）','有機物（体の成分）'],de:['土の中（分解者）','有機物（落ち葉や死がい）'],fo:['化石燃料','有機物（大昔の生物）']};
const GOES={ph:'光合成で吸収される',rp:'植物の呼吸で出る',rh:'呼吸で出る',rc:'呼吸で出る',rd:'分解者の呼吸で出る',e1:'草食動物に食べられる',e2:'肉食動物に食べられる',dp:'かれて落ち葉になる',dh:'死がいやふんになる',dc:'死がいやふんになる',bu:'燃やされる'};
const WHY={ph:'光のエネルギーを使い、二酸化炭素と水から<b>有機物（デンプンなど）</b>をつくりました。',rp:'<b>植物も呼吸</b>をして、二酸化炭素を出します。',rh:'有機物を分解してエネルギーをとり出し、二酸化炭素を出しました。',rc:'有機物を分解してエネルギーをとり出し、二酸化炭素を出しました。',rd:'<b>菌類・細菌類</b>などが有機物を分解し、二酸化炭素を出しました。',e1:'炭素は、<b>有機物</b>のまま食べた動物の体に移りました。',e2:'炭素は、<b>有機物</b>のまま食べた動物の体に移りました。',dp:'落ち葉やかれ枝の有機物になりました。',dh:'死がいやふんの有機物になりました。',dc:'死がいやふんの有機物になりました。',bu:'大昔の生物の炭素が、二酸化炭素になって大気に出ました。'};
const QA={ph:'光合成',rp:'呼吸',rh:'呼吸',rc:'呼吸',rd:'呼吸',e1:'食べる（食物連鎖）',e2:'食べる（食物連鎖）',dp:'落ち葉・死がいなど',dh:'落ち葉・死がいなど',dc:'落ち葉・死がいなど',bu:'燃焼'},QO=['ph','rp','rd','e1','dh','bu','rh','dp','e2','rc','dc'],OP=['光合成','呼吸','食べる（食物連鎖）','落ち葉・死がいなど','燃焼'];
const M={m:'trip',at:'air',mv:null,q:0,last:null,steps:0,dec:true,burn:false,S:100,B:20,T:0,V:20,qi:0,ng:[],ok:false,key:''};
const smd=btns('szcm',[['trip','旅をする'],['flow','全体の流れ'],['quiz','矢印の問題']],()=>M.m,k=>{M.m=k;M.key=''});
const go=id=>{if(M.mv||M.m!=='trip'||A[id][1]!==M.at)return;M.mv=id;M.q=calm?1:0};
$('szcgo').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.g)};
$('szcd').onclick=()=>{M.dec=!M.dec};$('szcf').onclick=()=>{M.burn=!M.burn};
$('szcqo').onclick=e=>{const b=e.target.closest('button');if(!b||M.ok)return;const s=b.dataset.s;if(s===QA[QO[M.qi]])M.ok=true;else if(!M.ng.includes(s))M.ng.push(s)};
$('szcqn').onclick=()=>{M.qi=(M.qi+1)%QO.length;M.ok=false;M.ng=[]};
$('szc1').innerHTML='<g></g>'+AR.map(a=>`<path id="szca${a[0]}" d="M${a[4].map(p=>p.join(' ')).join('L')}" fill="none" stroke="transparent" stroke-width="40" pointer-events="stroke"/>`).join('');
AR.forEach(a=>{$('szca'+a[0]).onclick=()=>go(a[0])});
const cb=(x,y,r=13)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#33302c" stroke="#fff" stroke-width="${r>9?3:1.5}"/>`+(r>9?`<text x="${f1(x)}" y="${f1(y+5.5)}" text-anchor="middle" style="font-size:15px;font-weight:900;fill:#fff;pointer-events:none">C</text>`:'');
// 流れの量（大気の二酸化炭素が多いと光合成も少し増える、という簡単なモデル）
const flows=()=>{const p=10*M.S/100;return{ph:p,rp:p*.25,rh:p*.15,rc:p*.1,e1:p*.35,e2:p*.12,dp:p*.4,dh:p*.08,dc:p*.02,rd:M.dec?M.B*.25:0,bu:M.burn?4:0}};
const step=dt=>{
 if(M.mv){M.q=Math.min(1,M.q+dt/1.3);if(M.q>=1){M.at=A[M.mv][2];M.last=M.mv;M.mv=null;M.steps++}}
 if(M.m==='flow'){M.T+=calm?0:dt;const f=flows(),h=dt*.55;M.S=clamp(M.S+(f.rp+f.rh+f.rc+f.rd+f.bu-f.ph)*h,25,200);M.B=clamp(M.B+(f.dp+f.dh+f.dc-f.rd)*h,0,95)}
 const k=[M.m,M.at,M.mv,M.q,M.dec,M.burn,M.S.toFixed(2),M.S%1===0,M.B.toFixed(2),M.B%1===0,M.T,M.qi,M.ok,M.ng.length].join();if(k===M.key)return;M.key=k;
 const F=M.m==='flow',Q=M.m==='quiz',fl=flows(),qa=QO[M.qi];
 let o='<clipPath id="szcka"><rect width="620" height="450" rx="18"/></clipPath><g clip-path="url(#szcka)"><rect width="620" height="450" fill="#eaf5fb"/><rect y="312" width="620" height="138" fill="#cdb88f"/><rect y="306" width="620" height="10" fill="#a9c97a"/></g>';
 o+=`<rect x="22" y="20" width="576" height="60" rx="14" fill="#fff" stroke="#7fa9c4" stroke-width="2.5"/>`;
 if(F)for(let i=0;i<Math.round(M.S/2.5);i++)o+=`<circle cx="${f1(36+((rnd(i+7)*548+M.T*(6+rnd(i)*8))%548))}" cy="${f1(29+rnd(i+31)*42)}" r="4" fill="#5b6f7a" opacity=".55"/>`;
 o+=tx(310,56,'大気中の二酸化炭素',INK,18);
 // 分解者の場所と化石燃料
 o+=`<rect x="34" y="368" width="362" height="68" rx="14" fill="${F&&!M.dec?'#e4dccb':'#f6ecd6'}" stroke="#8a6a46" stroke-width="2.5"/>`;
 const pile=F?M.B:20;for(let i=0;i<Math.round(pile*.8);i++){const x=48+rnd(i+300)*334,y=427-rnd(i+350)*Math.min(46,6+pile*.45);o+=`<path d="M-9 0C-4 -6 4 -6 9 0C4 5 -4 5 -9 0Z" fill="${['#b9803f','#a5622e','#cda052'][i%3]}" stroke="#6b4420" stroke-width="1" transform="translate(${f1(x)} ${f1(y)}) rotate(${(i*47)%70-35})"/>`}
 if(!F||M.dec){o+=[[330,424],[352,427]].map(([x,y],i)=>D(`M${x-3} ${y}V${y-14}H${x+3}V${y}Z`,'#fff3df',1.6)+D(`M${x-13} ${y-13}C${x-11} ${y-29+i*4} ${x+11} ${y-29+i*4} ${x+13} ${y-13}Z`,'#c9683c',1.8)).join('');for(let i=0;i<5;i++)o+=`<rect x="${66+i*13}" y="${412+(i%2)*8}" width="11" height="5" rx="2.5" fill="#f0a63c" stroke="#8a5510" stroke-width="1.2" transform="rotate(${i*31} ${72+i*13} ${415+(i%2)*8})"/>`}
 o+=tx(200,393,F&&!M.dec?'分解者がいない':'分解者（菌類・細菌類など）',F&&!M.dec?RC:INK,15);
 o+=`<path d="M502 378H594V432H502Z" fill="#4d463f" stroke="${INK}" stroke-width="2"/><path d="M502 396C530 388 560 404 594 394M502 414C530 406 560 422 594 412" fill="none" stroke="#7a7067" stroke-width="3"/>`+tx(548,410,'化石燃料',INK,15);
 // 生物と工場
 o+=`<g transform="translate(84 256)"><path d="M-7 50V6H7V50Z" fill="#9a6a3c" stroke="${INK}" stroke-width="2.2"/><path d="M0 -58C24 -58 28 -42 26 -38C44 -36 46 -10 28 -6C26 12 -26 12 -28 -6C-46 -10 -44 -36 -26 -38C-28 -42 -24 -58 0 -58Z" fill="#7db648" stroke="${INK}" stroke-width="2.2"/></g>`;
 o+=icon('ウサギ',232,274,1.1)+icon('キツネ',376,274,1.12);
 const fac=`<path d="M556 306V264L574 276V264L592 276V264L610 276V306Z" fill="#c3ccd2" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M537 306L541 236H555L559 306Z" fill="#e8b9a0" stroke="${INK}" stroke-width="2.2"/>`;
 // 矢印
 for(const[id,a,b,nm,P,lx,ly,an,cl]of AR){let c=cl,w=6,op=1,l=nm;
  if(M.m==='trip'){const can=M.mv?M.mv===id:a===M.at;if(!can){c='#a8b6be';w=4}else w=9}
  if(F){const v=fl[id];w=clamp(2.5+v*1.1,3,14);if(v<.05){op=.18}}
  if(Q){if(id===qa){c=RC;w=10;l=M.ok?nm||'死がい・ふん':'？'}else{c='#a8b6be';w=4;l=''}}
  o+=way(P,c,w,`opacity="${op}"`);
  if(l&&op>.5)o+=tx(lx+(w>8?(an==='start'?3:an==='end'?-3:0):0),ly-(an==='middle'&&w>8?3:0),l,c==='#a8b6be'?'#6d7f89':c,l==='？'?26:15,an);
  if(F&&fl[id]>.05){const v=fl[id],L=P.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0),n=Math.max(1,Math.round(L*Math.min(1.4,.35+v*.11)/38));for(let i=0;i<n;i++){const[x,y]=along(P,(M.T*46/L+i/n)%1);o+=cb(x,y,5.5)}}}
 o+=fac;
 if(M.m==='trip'){let[x,y]=PT[M.at];if(M.at==='air'){x=62;y=50}if(M.mv){const P=A[M.mv][4],B=PT[A[M.mv][2]],E0=A[M.mv][2]==='air'?[P[P.length-1][0],50]:[B[0],B[1]],S0=A[M.mv][1]==='air'?[62,50]:PT[A[M.mv][1]];[x,y]=along([S0,...P,E0],sm(0,1,M.q))}
  else if(M.last&&M.at==='air')x=A[M.last][4].at(-1)[0];o+=cb(x,y,15)}
 $('szc1').children[0].innerHTML=o;smd();
 AR.forEach(a=>{$('szca'+a[0]).style.cursor=M.m==='trip'&&!M.mv&&a[1]===M.at?'pointer':'';$('szca'+a[0]).style.pointerEvents=M.m==='trip'?'stroke':'none'});
 $('szcA').hidden=M.m!=='trip';$('szcB').hidden=!F;$('szcC').hidden=!Q;$('szccell').hidden=Q;
 put('szcp',M.m==='trip'?'炭素の粒 <b>C</b> の行き先を選んで、旅をさせよう。':F?'矢印が太いほど、流れる炭素が多いことを表します。':'赤い矢印が、何のはたらきを表すか答えよう。');
 if(M.m==='trip'){put('szcat',M.mv?'移動中…':'次は、どこへ行く？');put('szcgo',AR.filter(a=>a[1]===(M.mv?A[M.mv][1]:M.at)).map(a=>`<button class="main" data-g="${a[0]}">${GOES[a[0]]}</button>`).join(''));$('szcgo').querySelectorAll('button').forEach(b=>b.disabled=!!M.mv);
  cel('szccell',[['いまの場所',M.mv?'…':NM[M.at][0]],['炭素のすがた',M.mv?'…':NM[M.at][1]]]);
  put('szcsay',M.last?WHY[M.last]+(M.at==='air'?'<br>大気にもどりました。別の道も通ってみよう。':''):'炭素は、大気の中では<b>二酸化炭素</b>、生物の体の中では<b>有機物</b>としてふくまれています。')}
 if(F){press($('szcd'),!M.dec);press($('szcf'),M.burn);const lv=(v,a,b)=>v>a?'増えた':v<b?'減った':'ほぼ一定';
  cel('szccell',[['大気中の二酸化炭素',lv(M.S,108,92)],['落ち葉・死がい',lv(M.B,27,15)]]);
  put('szcsay',!M.dec?(M.burn?'分解者がいないと、落ち葉や死がいの炭素が<b>大気にもどりません</b>。化石燃料からは、二酸化炭素が出続けます。':'落ち葉や死がいが<b>たまり続け</b>、炭素が大気にもどりません。大気中の二酸化炭素が減り、光合成も少なくなります。'):
   M.burn?'地下にあった炭素が、二酸化炭素になって大気に<b>加わります</b>。大気中の二酸化炭素の増加は、<b>地球温暖化</b>の原因の1つと考えられています。':
   '光合成で吸収される量と、呼吸で出される量がほぼ<b>つり合っている</b>ので、大気中の二酸化炭素はほぼ一定です。')}
 if(Q){put('szcqo',OP.map(s=>`<button data-s="${s}">${s}</button>`).join(''));[...$('szcqo').children].forEach(b=>{b.className=M.ok&&b.dataset.s===QA[qa]?'ok':M.ng.includes(b.dataset.s)?'ng':''});$('szcqn').disabled=!M.ok;
  put('szcsay',M.ok?'<b>正解！</b> '+({ph:'大気から植物だけに向かう矢印は<b>光合成</b>です。',bu:'化石燃料から大気へは<b>燃焼</b>です。'}[qa]||(QA[qa]==='呼吸'?'生物から大気へ向かう矢印は、どれも<b>呼吸</b>です。'+(qa==='rp'?'植物も呼吸をします。':qa==='rd'?'分解者も呼吸をします。':''):QA[qa][0]==='食'?'食べることで、<b>有機物</b>にふくまれる炭素が移ります。':'落ち葉・死がい・ふんの<b>有機物</b>が、分解者に使われます。')):M.ng.length?'おしい！ 矢印が<b>どこから、どこへ</b>向かっているかを見よう。':`問${M.qi+1} / ${QO.length}　矢印の<b>向き</b>に注目しよう。`)}};
animate($('szc1'),step);
parts.carbon={get:()=>({m:M.m}),start:d=>{if(d)M.m=d.m;M.at='air';M.mv=M.last=null;M.q=0;M.steps=0;M.dec=true;M.burn=false;M.S=100;M.B=20;M.T=0;M.qi=0;M.ng=[];M.ok=false;M.key='';step(0)}};
}

/* ---- 7. 川の水質調査 ---- */
{
// 指標生物と水質階級は、環境省・国土交通省の「全国水生生物調査」に合わせる。見つけた種類は1点、数の多い上位2種類は2点
const CL=[['Ⅰ','きれいな水','#1f6fd0','#dcebfb'],['Ⅱ','ややきれいな水','#1f8a4c','#dff2e3'],['Ⅲ','きたない水','#b8741a','#fbecd2'],['Ⅳ','とてもきたない水','#a03a3a','#f8dedd']];
const SP={カワゲラ:[0,.62],ヒラタカゲロウ:[0,.62],サワガニ:[0,.72],カワニナ:[1,.62],ゲンジボタル:[1,.62],コオニヤンマ:[1,.66],ミズムシ:[2,.52],シマイシビル:[2,.6],タニシ:[2,.62],ユスリカ:[3,.56],サカマキガイ:[3,.56],アメリカザリガニ:[3,.85]};
const RV={A:{カワゲラ:5,ヒラタカゲロウ:4,サワガニ:2,カワニナ:1},B:{カワニナ:5,カワゲラ:4,ゲンジボタル:2,ヒラタカゲロウ:1,コオニヤンマ:1},C:{ミズムシ:5,サカマキガイ:4,シマイシビル:2,タニシ:1},D:{ユスリカ:6,サカマキガイ:4,シマイシビル:2,アメリカザリガニ:1}},RK=Object.keys(RV);
const ST=[[78,78,64,50],[196,162,62,48],[312,76,66,50],[430,162,64,49],[544,78,62,50]],WH=238;
const AN=Object.fromEntries(RK.map((r,ri)=>{const L=Object.entries(RV[r]).flatMap(([n,c])=>Array(c).fill(n)),cnt=[0,0,0,0,0],tot=[0,0,0,0,0];L.forEach((_,i)=>tot[(i*2+ri)%5]++);return[r,L.map((n,i)=>{const s=(i*2+ri)%5,j=cnt[s]++,[u,w]=tot[s]>2?[[-36,-10],[36,-9],[1,19]][j]:[[-28,-8],[27,10]][j],[x,y]=ST[s];return{n,s,x:x+u,y:y+w,g:rnd(i*3+ri*17)*360}})]}));
const pts=r=>{const top=Object.entries(RV[r]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>e[0]),T=[0,0,0,0];for(const n in RV[r])T[SP[n][0]]+=top.includes(n)?2:1;return{top,T,win:T.indexOf(Math.max(...T))}};
const fresh=()=>({o:ST.map(()=>[0,0]),v:ST.map(()=>[0,0]),open:ST.map(()=>false),pt:false,ans:null,ng:[]});
const M={r:'A',R:{},drag:-1,key:''};
const sr=btns('szrv',RK.map(k=>[k,k+'川']),()=>M.r,k=>{M.r=k;M.drag=-1});
const all5=s=>s.open.every(Boolean),SIDE=ST.map((q,i)=>[[-14,10,0,-10,14][i],(i%2?WH+12:-12)-q[1]]);
const push=(s,i)=>{s.o[i]=[...SIDE[i]];s.open[i]=true};
$('szrall').onclick=()=>{const s=M.R[M.r];ST.forEach((_,i)=>{if(!s.open[i])push(s,i)})};
$('szrpt').onclick=()=>{M.R[M.r].pt=true};
$('szrq').onclick=e=>{const b=e.target.closest('button'),s=M.R[M.r];if(!b||s.ans!==null)return;const j=+b.dataset.j;if(j===pts(M.r).win)s.ans=j;else if(!s.ng.includes(j))s.ng.push(j)};
$('szr1').innerHTML='<g></g>'+ST.map((s,i)=>`<ellipse id="szrh${i}" class="grab" rx="${s[2]+4}" ry="${s[3]+4}" fill="transparent"/>`).join('');
let g0=[0,0],mv=0;
ST.forEach((q,i)=>dragOn('szr1','szrh'+i,p=>{const s=M.R[M.r];mv=Math.max(mv,Math.hypot(p.x-g0[2],p.y-g0[3]));s.o[i]=[clamp(p.x-g0[0],30,590)-q[0],clamp(p.y-g0[1],-12,WH+12)-q[1]];if(Math.hypot(...s.o[i])>46)s.open[i]=true},
 p=>{const s=M.R[M.r];M.drag=i;mv=0;g0=[p.x-q[0]-s.v[i][0],p.y-q[1]-s.v[i][1],p.x,p.y]},()=>{const s=M.R[M.r];M.drag=-1;if(mv<6&&!s.open[i])push(s,i)}));
const rock=(i,x,y)=>{const[,,a,b]=ST[i],t=['#9aa5a8','#8d999d','#a59f94','#929da3','#9d978c'][i];return`<g transform="translate(${f1(x)} ${f1(y)})" style="pointer-events:none"><ellipse cx="4" cy="8" rx="${a}" ry="${b}" fill="#3f5a63" opacity=".28"/><path d="M${-a} 4C${-a} ${-b*.8} ${-a*.45} ${-b} ${a*.05} ${-b}C${a*.6} ${-b} ${a} ${-b*.5} ${a} ${b*.08}C${a} ${b*.75} ${a*.5} ${b} 0 ${b}C${-a*.6} ${b} ${-a} ${b*.7} ${-a} 4Z" fill="${t}" stroke="${INK}" stroke-width="2.5"/><path d="M${-a*.62} ${-b*.3}C${-a*.4} ${-b*.7} ${a*.05} ${-b*.75} ${a*.35} ${-b*.62}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/><path d="M${-a*.3} ${b*.45}l10 5M${a*.35} ${b*.2}l12 -3M${a*.05} ${b*.02}l8 6" stroke="#5f6b70" stroke-width="2.5" stroke-linecap="round"/></g>`};
const BED=Array.from({length:70},(_,i)=>`<ellipse cx="${f1(rnd(i+500)*620)}" cy="${f1(8+rnd(i+600)*222)}" rx="${f1(5+rnd(i+700)*9)}" ry="${f1(4+rnd(i+800)*5)}" fill="${['#cbb994','#bfae8c','#d8c9a6','#b5ab95'][i%4]}" opacity=".75"/>`).join('');
const step=dt=>{const s=M.R[M.r];let mvg=false;s.o.forEach((o,i)=>{for(const z of[0,1]){s.v[i][z]=calm?o[z]:ease(s.v[i][z],o[z],dt,M.drag===i?34:9);if(s.v[i][z]!==o[z])mvg=true}});
 const k=[M.r,s.v.map(v=>v.map(f1)),mvg,s.open,s.pt,s.ans,s.ng.length].join();if(k===M.key)return;M.key=k;
 const P=pts(M.r),done=all5(s),F={};AN[M.r].forEach(a=>{if(s.open[a.s])F[a.n]=(F[a.n]||0)+1});
 let o='<clipPath id="szrk"><path d="M0 238V18A18 18 0 0 1 18 0H602A18 18 0 0 1 620 18V238Z"/></clipPath>'+card()+`<g clip-path="url(#szrk)"><rect width="620" height="${WH}" fill="#e4d9bb"/>${BED}<rect width="620" height="${WH}" fill="#6fc3ea" opacity=".48"/>`;
 for(let i=0;i<7;i++)o+=`<path d="M${i*97-30} ${22+(i*61)%200}q22 -9 44 0t44 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
 for(const a of AN[M.r])o+=`<g transform="translate(${f1(a.x)} ${f1(a.y)}) rotate(${f1(a.g)}) scale(${SP[a.n][1]})" style="pointer-events:none">${IC[a.n]}</g>`;
 ST.forEach((q,i)=>{if(i!==M.drag)o+=rock(i,q[0]+s.v[i][0],q[1]+s.v[i][1])});if(M.drag>=0)o+=rock(M.drag,ST[M.drag][0]+s.v[M.drag][0],ST[M.drag][1]+s.v[M.drag][1]);
 o+='</g>';
 // 見つけた生物の表
 CL.forEach(([n,nm,c,f],j)=>{const x=6+j*153,win=s.ans===j;o+=`<rect x="${x}" y="246" width="149" height="198" rx="12" fill="${win?f:'#fff'}" stroke="${c}" stroke-width="${win?5:2}"/><rect x="${x+5}" y="251" width="139" height="28" rx="8" fill="${f}"/>`+tx(x+74.5,271,n+' '+nm,c,14);
  Object.keys(SP).filter(k=>SP[k][0]===j&&F[k]).forEach((k,i)=>{const y=302+i*39,t=P.top.includes(k),z=s.pt&&done;o+=`<g transform="translate(${x+23} ${y}) scale(.38)" style="pointer-events:none">${IC[k]}</g>`+tx(x+43,y-1,k,INK,k.length>7?12:13,'start')+tx(x+43,y+15,F[k]+'匹',GY,13,'start')+(z?`<circle cx="${x+90}" cy="${y+10}" r="6" fill="${t?INK:'#fff'}" stroke="${INK}" stroke-width="2.5"/>`+tx(x+142,y+15,t?'2点':'1点',t?RC:INK,14,'end'):'')});
  if(s.pt&&done)o+=ln(x+10,412,x+139,412,'#cfdde4',2)+tx(x+74.5,434,'合計 '+P.T[j]+'点',j===P.win&&s.ans!==null?RC:INK,16)});
 $('szr1').children[0].innerHTML=o;ST.forEach((q,i)=>{const h=$('szrh'+i);h.setAttribute('cx',f1(q[0]+s.v[i][0]));h.setAttribute('cy',f1(q[1]+s.v[i][1]))});
 sr();$('szrall').disabled=done;$('szrpt').disabled=!done||s.pt;$('szrqb').style.opacity=s.pt?1:.45;
 put('szrq',CL.map(([n,nm],j)=>`<button data-j="${j}">${n} ${nm.replace(/な?水/,'')}</button>`).join(''));[...$('szrq').children].forEach((b,j)=>{b.className=s.ans===j?'ok':s.ng.includes(j)?'ng':'';b.disabled=!s.pt});
 const n=s.open.filter(Boolean).length,fin=RK.every(k=>M.R[k].ans!==null);
 put('szrsay',s.ans!==null?`<b>正解！</b> 合計点がいちばん高い、<b>階級${CL[P.win][0]}（${CL[P.win][1]}）</b>と判定します。`+(fin?'<br><b>4つの川の判定ができました。</b> 川底の生物を調べると、その日だけでなく、<b>長い間の水質</b>がわかります。':'<br>ほかの川も調べてみよう。'):
  s.pt?(s.ng.length?'おしい！ ':'')+'見つけた種類は<b>○1点</b>、数の多かった2種類は<b>●2点</b>です。合計点がいちばん高い階級を選ぼう。':
  done?'全部の石を調べました。次は、点数をつけよう。':n?`石を${n}個どけました。見つけた生物は、水質の階級ごとに下の表に入ります。`:'水のよごれぐあいによって、すめる生物がちがいます。目安になる生物を<b>指標生物</b>といいます。')};
animate($('szr1'),step);
parts.streamcheck={get:()=>({r:M.r}),start:d=>{M.r=d?d.r:'A';M.R=Object.fromEntries(RK.map(k=>[k,fresh()]));M.drag=-1;M.key='';step(0)}};
}
}
