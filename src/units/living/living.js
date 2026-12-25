// 理科：いろいろな生物とその共通点（中1）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#8a9aa3',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round;pointer-events:none">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`;
const arrow=(x,y,a,c,L=17)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path d="M${-L} 0H${L-6}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M${L+6} 0L${L-9} -11V11Z" fill="${c}"/></g>`;
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};

const dust=[[-31,-12,1.3],[24,-20,1],[30,11,1.6],[-19,22,1],[7,29,1.3],[-8,-28,1],[38,-4,1],[-40,8,1.4],[17,17,.8],[-17,-9,.8],[14,-11,.7],[-9,14,.7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#dcecf3" stroke="#7d9aa8" stroke-width=".4"/>`).join('');
const OBJ={a:`<text x="0" y="6.6" text-anchor="middle" style="font-size:18px;font-weight:900;fill:${INK}">あ</text>`,
 m:`<g stroke="#5d7a35" stroke-width=".6" stroke-linejoin="round" stroke-linecap="round"><path d="M-4 -5C-10 -11 -13 -9 -14 -12M-4 -5C-9 -7 -12 -4 -15 -6" fill="none" stroke-width=".9"/><path d="M-1 -9C7 -9 9 -1 7 4C6 7 5 8 7 12C2 10 -4 8 -5 2C-6 -2 -6 -8 -1 -9Z" fill="#cfe3a0"/><path d="M0 -4C4 -4 5 2 3 5" fill="none" stroke="#86a052" stroke-width="1.6"/><circle cx="-2.6" cy="-5.4" r="1.5" fill="#22313a" stroke="none"/><circle cx="4" cy="3" r="1.4" fill="#f0d98a"/><circle cx="2" cy="5.4" r="1.4" fill="#f0d98a"/></g>`};
// 形はすべて、つけ根が (0,0)、先が上
const SH=[
 `<path d="M0 0C-11 -14 -10 -42 0 -56C10 -42 11 -14 0 0Z" fill="#a9c94f" stroke="#5f8128" stroke-width="2.5"/><path d="M0 -8V-44" stroke="#7fa036" stroke-width="2"/>`,
 `<path d="M0 0C-6 -20 -7 -38 -14 -52C-44 -66 -46 -112 -18 -124C-8 -128 -3 -124 0 -119C3 -124 8 -128 18 -124C46 -112 44 -66 14 -52C7 -38 6 -20 0 0Z" fill="#ffe04a" stroke="#c79a10" stroke-width="2.5"/><path d="M0 -30V-104M0 -58L-20 -92M0 -58L20 -92" fill="none" stroke="#e3b71c" stroke-width="2" stroke-linecap="round"/>`,
 `<path d="M0 0C3 -24 -2 -46 0 -66" fill="none" stroke="#8fae4a" stroke-width="4" stroke-linecap="round"/><path d="M-6 -62C-9 -76 -6 -90 0 -92C6 -90 9 -76 6 -62C3 -58 -3 -58 -6 -62Z" fill="#f2b02a" stroke="#a8700c" stroke-width="2"/><path d="M0 -62V-88" stroke="#a8700c" stroke-width="1.5"/>`,
 `<path d="M-8 0C-11 -20 -10 -52 -5 -64L-4 -80H4L5 -64C10 -52 11 -20 8 0Z" fill="#9cc45a" stroke="#4f7a24" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="0" cy="-83" rx="9" ry="6" fill="#d8e8a0" stroke="#4f7a24" stroke-width="2.5"/>`];
const near=(L,p)=>L.reduce((a,b)=>Math.hypot(b.x-p.x,b.y-p.y)<Math.hypot(a.x-p.x,a.y-p.y)?b:a);
const lead=(x1,y1,x2,y2,s,c=INK,a='start',z=16)=>ln(x1,y1,x2,y2,'#5b6f7a',2)+`<circle cx="${f1(x1)}" cy="${f1(y1)}" r="3.5" fill="#5b6f7a"/>`+tx(x2+(a==='start'?6:-6),y2+6,s,c,z,a);
const big=(id,s)=>{const b=$(id);if(b.textContent!==s)b.textContent=s};
/* 生物の絵。中心が (0,0)、だいたい 横72×縦52 */
const E=(x,y,rx,ry,f,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${INK}" stroke-width="${w}"/>`;
const D=(d,f='none',w=2,c=INK)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye=(x,y,r=2.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const ring=(n,fn)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${360/n*i})">${fn}</g>`).join('');
const PG='#8fbf4d',STEM='M0 24V-4M0 18C8 18 14 14 16 8M0 20C-8 20 -13 16 -15 11';
// ヤモリのあし：指先が丸く広がる
const LEG=f=>{const d='M-10 5L-17 16M14 4L20 15M-6 -5L-14 -14M16 -7L12 -17',T=[[-17,16],[20,15],[-14,-14],[12,-17]].flatMap(([x,y])=>[-4,0,4].map(q=>[x+q,y+Math.sign(y)*(q?1:2.6)]));return D(d,undefined,7.5)+T.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${INK}"/>`).join('')+D(d,undefined,4,f)+T.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="${f}"/>`).join('')};
const lizard=(f,belly,toe)=>(toe?LEG(f):D('M-10 5L-17 17M14 4L20 16M-6 -5L-14 -15M16 -7L12 -18',undefined,5,f))+(0?[[-17,17],[20,16],[-14,-15],[12,-18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${f}" stroke="${INK}" stroke-width="1.5"/>`).join(''):'')+D('M-37 11C-24 8 -18 -7 0 -7C10 -7 15 -13 26 -10C36 -7 36 3 27 6C14 10 -8 10 -37 11Z',f)+(belly?D('M-22 8C-6 8 12 8 26 5',undefined,4,belly):[-8,0,8].map(x=>D(`M${x} -3l4 4l-4 4`,undefined,1.4,'#8a7650')).join(''))+`<circle cx="26" cy="-4" r="2.6" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
const IC={
 メダカ:D('M-20 0L-35 -11V11Z','#f0a45c')+D('M-17 -5L-21 -16L-6 -9Z','#f0a45c')+D('M-19 5L-21 16L3 10Z','#f0a45c')+D('M-24 0C-12 -16 14 -14 28 0C14 14 -12 16 -24 0Z','#f7c48d')+D('M7 3L-1 9L8 8Z','#f0a45c',1.6)+eye(17,-3,3),
 カエル:D('M-26 20C-30 0 -8 -14 6 -14C22 -16 30 -6 27 4C24 11 16 13 11 13L15 21H-1L-3 14L-9 21Z','#8cc152')+E(13,-15,6,6,'#8cc152')+eye(14,-16,2.6)+D('M12 3C18 5 23 3 27 1')+D('M-22 18C-20 6 -10 4 -7 14'),
 イモリ:lizard('#4d463f','#e0533a',0),
 ヤモリ:lizard('#ecd9a6',null,1),
 カメ:D('M-17 12L-20 22M10 12L13 22',undefined,7,'#8a9f55')+D('M20 8C28 -8 36 -4 35 3C34 10 26 12 18 12Z','#a9bd6c')+D('M-28 12C-28 -28 22 -28 22 12Z','#7a8f45')+D('M-14 11L-10 -8H4L9 11M-10 -8L-14 -14M4 -8L9 -14',undefined,1.8)+eye(29,0),
 ツバメ:D('M3 12L2 21M10 11L11 21M-2 22L2 20L7 22M7 22L11 20L16 22',undefined,2,'#6b4a3a')+D('M-14 6L-38 2L-26 9L-38 18L-10 12Z','#2f4d78')+D('M-18 6C-8 -12 10 -14 16 -10C22 -20 34 -14 32 -6L39 -3L31 0C24 16 -4 18 -18 6Z','#fff')+D('M31.5 -5L31 0C28 7 22 9 15 7C17 1 23 -4 31.5 -5Z','#c9482f',1.4)+D('M-18 6C-8 -12 10 -14 16 -10C22 -20 34 -14 32 -6C24 -6 17 0 13 6C4 11 -10 11 -18 6Z','#3b5f92')+D('M27 -15C31 -13 33 -10 32 -6.5L28 -9Z','#c9482f',1)+D('M32 -6L39 -3L31 0Z','#4a5560',1.4)+eye(25,-8),
 ペンギン:D('M-8 23H-14M8 23H14',undefined,5,'#f0a030')+D('M-14 0L-24 12M14 0L24 12',undefined,7)+E(0,2,16,22,'#33434d')+E(0,6,10,16,'#fff',0)+E(0,-16,11,9,'#33434d')+D('M8 -17L19 -14L8 -12Z','#f0a030')+`<circle cx="4" cy="-18" r="2.4" fill="#fff"/>`,
 ネコ:D('M-22 14C-40 10 -36 -12 -28 -10',undefined,6,'#d99a55')+D('M-26 22C-28 0 -8 -4 6 0C14 4 13 14 12 20Z','#f0b874')+D('M-4 24C-4 18 -10 16 -16 18C-22 19 -23 24 -20 24Z','#f0b874')+D('M0 8V21C-1 25 7 25 7 22V10M7 10V21C6 25 14 25 14 22V6','#f0b874')+D('M4 -20L8 -12M28 -20L24 -12')+D('M4 -8L4 -23L12 -16H20L28 -23L28 -8C28 8 4 8 4 -8Z','#f0b874')+eye(11,-7)+eye(21,-7)+D('M14 -2L16 0L18 -2')+D('M-16 4L-14 10M-8 1L-6 8',undefined,2.5,'#b87632'),
 クジラ:D('M-27 -8C-36 -6 -42 -11 -44 -18C-37 -20 -30 -17 -27 -12C-24 -17 -17 -20 -10 -18C-12 -11 -18 -6 -27 -8Z','#6d93b8')+D('M-30 -10C-27 -3 -22 -3 -15 -8C-2 -20 27 -19 34 2C30 19 -6 21 -20 11C-28 5 -31 -2 -30 -10Z','#7fa5c9')+D('M34 3C22 9 4 10 -8 15C6 21 29 17 34 3Z','#e8f0f5')+D('M10 9C10 17 4 23 -5 24C-6 18 -3 11 2 8Z','#6d93b8')+eye(22,1)+D('M12 -17C12 -25 6 -25 6 -22M12 -17C12 -25 18 -25 18 -22',undefined,2,'#4a90c2'),
 コウモリ:D('M0 -6C-8 -20 -26 -20 -37 -8C-28 -8 -26 2 -23 6C-17 0 -11 3 -8 11C-4 7 4 7 8 11C11 3 17 0 23 6C26 2 28 -8 37 -8C26 -20 8 -20 0 -6Z','#7c6a78')+E(0,2,8,13,'#94808f')+D('M-7 -8L-8 -20L-1 -12H1L8 -20L7 -8C6 0 -6 0 -7 -8Z','#94808f')+eye(-3,-7,1.7)+eye(3,-7,1.7),
 バッタ:D('M22 -6C28 -16 34 -20 38 -20M22 -6C30 -12 36 -12 39 -11',undefined,1.6)+D('M12 6L16 20M4 7L4 20',undefined,2.5)+D('M-34 4C-20 -8 4 -12 20 -10C30 -8 28 6 20 8C2 10 -16 10 -34 4Z','#93c957')+D('M-30 2C-14 -4 0 -6 12 -4',undefined,1.8)+D('M-2 4L-18 -18L-26 20',undefined,4,'#5f9a2c')+eye(21,-4,3),
 クモ:[-1,1].map(s=>[[3,-3,-13,-8,-20],[7,2,-15,1,-23],[12,14,-15,17,-23],[16,24,-11,30,-18]].map(p=>D(`M${p[0]} ${s*-5}Q${p[1]} ${s*p[2]} ${p[3]} ${s*p[4]}`,undefined,2.5)).join('')).join('')+E(-16,0,17,12.5,'#e0b566')+D('M-23 -11Q-19 0 -23 11M-14 -12Q-10 0 -14 12',undefined,1.8)+E(10,0,12,9,'#b98d5e')+eye(17,-3.2,2)+eye(17,3.2,2),
 ザリガニ:D('M9 -8L14 -20L10 -25M3 -9L4 -22L-1 -27M-3 -9L-6 -21L-12 -25M-8 -8L-14 -18L-20 -21M9 8L14 20L10 25M3 9L4 22L-1 27M-3 9L-6 21L-12 25M-8 8L-14 18L-20 21',undefined,2.4)+D('M24 -3C32 -6 34 -26 10 -34M24 3C32 6 34 26 10 34',undefined,1.8,RC)+D('M15 -7L23 -15M15 7L23 15',undefined,4.5,'#cf5a42')+D('M21 -14C22 -22 32 -25 39 -20L30 -18L39 -13C33 -8 23 -8 21 -14Z','#dd6b50')+D('M21 14C22 22 32 25 39 20L30 18L39 13C33 8 23 8 21 14Z','#dd6b50')+D('M-28 0L-40 -11L-34 -13L-27 -6ZM-28 0L-40 11L-34 13L-27 6Z','#dd6b50')+D('M-26 0L-41 -5V5Z','#dd6b50')+D('M-8 -8C-18 -8 -26 -6 -29 -4V4C-26 6 -18 8 -8 8Z','#e27a5e')+D('M-13 -8V8M-18 -7.5V7.5M-23 -6V6',undefined,1.8)+D('M-9 -8C0 -12 14 -10 20 -4L26 0L20 4C14 10 0 12 -9 8Z','#e27a5e')+D('M4 -10C0 -4 0 4 4 10',undefined,1.8)+eye(18,-6,2.4)+eye(18,6,2.4),
 イカ:D('M12 -5C20 -16 30 -14 38 -21M12 5C20 16 30 14 38 21',undefined,2,'#d98a84')+`<ellipse cx="37" cy="-21" rx="4" ry="2.4" fill="#d98a84" transform="rotate(-35 37 -21)"/><ellipse cx="37" cy="21" rx="4" ry="2.4" fill="#d98a84" transform="rotate(35 37 21)"/>`+[-12.5,-9,-5.4,-1.8,1.8,5.4,9,12.5].map(y=>D(`M12 ${y*.55}C18 ${y*.7} 23 ${y*1.15} ${31-Math.abs(y)*.35} ${y}`,undefined,2.4,'#e39a94')).join('')+D('M-37 0L-20 -17L-16 -8L8 -9V9L-16 8L-20 17Z','#f6d5cf')+E(9,0,6,9,'#f6d5cf')+eye(10,-3,2.8),
 アサリ:D('M0 20C-26 20 -36 2 -28 -8C-18 -20 18 -20 28 -8C36 2 26 20 0 20Z','#e3d3b2')+D('M0 20C-14 8 -20 -4 -20 -13M0 20C-5 8 -7 -6 -7 -16M0 20C5 8 7 -6 7 -16M0 20C14 8 20 -4 20 -13',undefined,1.6,'#8a7650')+D('M-29 0C-14 -8 14 -8 29 0',undefined,2.5,'#a98c5a'),
 ミミズ:D('M-32 10C-20 -18 -8 -14 -2 2C4 18 18 14 30 -8',undefined,12)+D('M-32 10C-20 -18 -8 -14 -2 2C4 18 18 14 30 -8',undefined,8,'#e59a90')+D('M12 13L18 8',undefined,7,'#f6c9c0'),
 クラゲ:D('M-14 4C-20 12 -10 16 -14 24M-5 4C-10 12 0 16 -4 25M5 4C0 12 10 16 6 25M14 4C10 12 20 16 15 24',undefined,2.5,'#8db4cc')+D('M-24 4C-24 -30 24 -30 24 4C16 -1 12 7 6 3C2 -1 -2 -1 -6 3C-12 7 -16 -1 -24 4Z','#d9ecf5'),
 アブラナ:D(STEM,undefined,3,'#5f8f2c')+`<g transform="translate(0 -8)">${ring(4,E(0,-9,7,9,'#ffe04a',1.8))}<circle r="3.5" fill="${PG}"/></g>`,
 サクラ:ring(5,D('M0 0C-14 -8 -12 -22 -4 -24L0 -20L4 -24C12 -22 14 -8 0 0Z','#fbd3df',1.8))+ring(8,ln(0,0,0,-9,'#d56a8b',1.3))+`<circle r="3" fill="#d56a8b"/>`,
 エンドウ:D('M0 26V6M0 20C12 22 18 16 20 10',undefined,3,'#5f8f2c')+D('M0 6C-26 6 -28 -22 -8 -24L0 -20L8 -24C28 -22 26 6 0 6Z','#f3d9f0')+D('M0 8C-13 6 -12 -10 0 -10C12 -10 13 6 0 8Z','#c65fa5')+D('M20 10C28 4 26 -6 33 -8',undefined,1.6,'#5f8f2c'),
 ツツジ:D('M0 26V4',undefined,3,'#5f8f2c')+`<g transform="translate(0 -4)">${ring(5,D('M0 2C-12 -4 -14 -18 0 -23C14 -18 12 -4 0 2Z','#ee6fa3',0))}`+D('M0 0'+'',undefined,0)+`<circle r="10" fill="#ee6fa3"/>${ring(5,D('M-8.5 -11C-10 -18 -5 -21 0 -23C5 -21 10 -18 8.5 -11',undefined,1.8))}${ring(5,ln(0,0,2,-12,'#fff',1.4))}</g>`,
 アサガオ:D('M-4 24C6 14 -6 8 0 0M-2 20C-14 20 -20 14 -20 8',undefined,3,'#5f8f2c')+E(0,-5,23,19,'#5f7fd6')+`<g transform="translate(0 -5) scale(1 .83)">${ring(5,D('M-2 0L0 -21L2 0Z','#fff',0))}</g>`+E(0,-5,4,3.5,'#fff7d0',1),
 タンポポ:D('M0 26V-6M0 25L-22 20L-15 17L-10 20L-8 16L0 25L22 20L15 17L10 20L8 16Z',PG,2,'#4f7a24')+`<g transform="translate(0 -8)">${ring(18,D('M-2 0L-2 -16H2L2 0Z','#ffd21f',.9,'#b98a10'))}<circle r="6" fill="#f2b02a"/></g>`,
 イネ:D('M-14 26C-10 0 -4 -20 14 -22C26 -22 30 -10 32 0M-14 26C-22 10 -24 -4 -30 -14M-14 26C-4 14 6 10 14 12',undefined,2.6,'#6d9a35')+[[14,-20],[20,-18],[25,-13],[28,-7],[30,0],[18,-12],[23,-6],[25,1]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.8" ry="5" fill="#e7c456" stroke="#8f6f1c" stroke-width="1.2" transform="rotate(-20 ${x} ${y})"/>`).join(''),
 ユリ:D('M0 27V2M0 22L16 10M0 24L-15 14',undefined,3,'#5f8f2c')+`<g transform="translate(0 -5)">${ring(6,D('M0 2C-8 -6 -6 -16 0 -22C6 -16 8 -6 0 2Z','#fffdf2',1.8))}${ring(6,ln(0,0,3,-8,'#d98a2b',2))}</g>`,
 トウモロコシ:D('M-11 22C-13 -4 -7 -24 0 -25C7 -24 13 -4 11 22Z','#ffd84a')+D('M-4 -20V18M4 -20V18M-9 -12H9M-10 -4H10M-11 4H11M-11 12H11',undefined,1.3,'#b98a10')+D('M0 26C-22 22 -24 2 -22 -8C-12 0 -8 14 0 26C8 14 12 0 22 -8C24 2 22 22 0 26Z',PG),
 マツ:ring(1,'')+Array.from({length:15},(_,i)=>{const a=(-170+i*11.4)*Math.PI/180;return ln(0,2,34*Math.cos(a),2+26*Math.sin(a),'#4b8a3f',2.2)}).join('')+D('M-13 6C-13 -8 13 -8 13 6C12 16 6 24 0 26C-6 24 -12 16 -13 6Z','#a87848')+D('M-12 6L0 14L12 6M-10 14L0 21L10 14M-8 -1L0 6L8 -1',undefined,1.6),
 イチョウ:D('M0 26V6',undefined,3,'#b99a28')+D('M0 8C-14 6 -30 0 -33 -10C-24 -22 -10 -24 -3 -22L0 -12L3 -22C10 -24 24 -22 33 -10C30 0 14 6 0 8Z','#f5d555')+D('M0 7L-22 -10M0 7L-10 -18M0 7L10 -18M0 7L22 -10',undefined,1.2,'#b99a28'),
 スギ:D('M0 26V14',undefined,6,'#8a5a32')+D('M0 -26L10 -10H5L15 2H8L20 16H-20L-8 2H-15L-5 -10H-10Z','#4d8b46'),
 イヌワラビ:D('M0 26V-22',undefined,2.5,'#4f7a24')+[0,1,2,3,4,5].map(i=>{const y=16-i*7,w=26-i*4;return D(`M0 ${y}C${-w*.5} ${y-6} ${-w} ${y-5} ${-w-2} ${y-9}C${-w} ${y+1} ${-w*.4} ${y+3} 0 ${y}C${w*.4} ${y+3} ${w} ${y+1} ${w+2} ${y-9}C${w} ${y-5} ${w*.5} ${y-6} 0 ${y}Z`,'#7db648',1.3)}).join(''),
 ゼンマイ:D('M-14 26C-12 6 -14 -4 -8 -12C0 -24 18 -14 12 -3C7 5 -5 1 -2 -6C0 -10 6 -8 5 -4',undefined,9)+D('M-14 26C-12 6 -14 -4 -8 -12C0 -24 18 -14 12 -3C7 5 -5 1 -2 -6C0 -10 6 -8 5 -4',undefined,5.5,'#9cc45a')+D('M-13 25C2 24 12 18 15 9C17 2 26 3 25 9C24 13 19 12 20 9',undefined,7)+D('M-13 25C2 24 12 18 15 9C17 2 26 3 25 9C24 13 19 12 20 9',undefined,4,'#9cc45a'),
 ゼニゴケ:D('M-34 20C-38 8 -24 4 -18 10C-16 0 0 0 2 9C8 0 22 2 22 11C32 6 38 14 33 20C20 28 -20 28 -34 20Z','#7db648')+D('M-8 12V-8M12 12V-14',undefined,2.5,'#4f7a24')+D('M-18 -5L-14 -13L-8 -9L-2 -13L2 -5L-8 -7Z','#a9cf6b')+D('M2 -11L6 -19L12 -15L18 -19L22 -11L12 -13Z','#a9cf6b'),
 スギゴケ:[-18,0,18].map((x,i)=>D(`M${x} 26V${2-i%2*4}`,undefined,2.5,'#4f7a24')+[24,18,12,6].map(y=>D(`M${x-8} ${y-6}L${x} ${y}L${x+8} ${y-6}`,undefined,2.6,'#6fa83c')).join('')+D(`M${x} 2V${-14-i%2*4}`,undefined,2,'#b5622f')+E(x+2,-18-i%2*4,4,6,'#d99a45',1.6)).join(''),
 ハス:E(0,18,34,7,'#7db648')+[-34,34,-18,18,0].map(a=>`<g transform="translate(0 14) rotate(${a})">${D('M0 0C-12 -12 -8 -28 0 -36C8 -28 12 -12 0 0Z','#f7bcd0',1.8)}</g>`).join(''),
 オオカナダモ:D('M-32 14C-10 8 8 -4 32 -14',undefined,3,'#4f7a24')+[-26,-16,-6,4,14,24].map(x=>{const y=-.44*x;return D(`M${x} ${y}l-7 -13M${x} ${y}l2 -14M${x} ${y}l7 13M${x} ${y}l-2 14`,undefined,4,'#7db648')}).join('')
};
const icon=(k,x,y,s=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${IC[k]}</g>`;
// 切った子房と、中の胚珠（SH[3] に重ねる）
const OVC='<path d="M-6 -3C-8 -20 -7 -48 -3 -60H3C7 -48 8 -20 6 -3Z" fill="#eef6cf" stroke="#4f7a24" stroke-width="1.5"/><path d="M0 -4V-58" stroke="#b7d07a" stroke-width="1.5"/>'+[-10,-20,-30,-40,-50].map(y=>`<circle cx="-3.1" cy="${y}" r="2.3" fill="#fff" stroke="${RC}" stroke-width="1.2"/><circle cx="3.1" cy="${y-4}" r="2.3" fill="#fff" stroke="${RC}" stroke-width="1.2"/>`).join('');

/* ---- ルーペの使い方 ---- */
{
const EY=302,VX=462,VY=128,R=100,M={m:'mv',e:130,l:260,o:480,g:0,drag:'',key:''};
const FL=ring(26,`<path d="M-7 -20L-8 -78L-4 -74L0 -80L4 -74L8 -78L7 -20Z" fill="#ffd21f" stroke="#c79a10" stroke-width="1.6"/>`)+ring(16,`<path d="M-5 -6L-6 -44L0 -49L6 -44L5 -6Z" fill="#ffc21a" stroke="#c78a10" stroke-width="1.5"/>`)+ring(9,`<path d="M0 -6V-26C-5 -30 -4 -34 0 -32C4 -34 5 -30 0 -26" fill="none" stroke="#a8700c" stroke-width="2.4"/>`)+`<circle r="7" fill="#e79a1c"/>`;
const sm=btns('lvlm',[['mv','動かせる（つんだ花）'],['fx','動かせない（生えている花）']],()=>M.m,k=>{M.m=k;home()});
const home=()=>{M.e=130;M.l=M.m==='mv'?260:160;M.o=M.m==='mv'?480:540;M.key=''};
$('lvl1').innerHTML=`<defs><clipPath id="lvlc"><circle id="lvlcc" cx="${VX}" cy="${VY}" r="${R}"/></clipPath><filter id="lvlf" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur id="lvlb" stdDeviation="0"/></filter></defs><g></g><g clip-path="url(#lvlc)"><circle cx="${VX}" cy="${VY}" r="${R}" fill="#eaf5d8"/><g id="lvlv" filter="url(#lvlf)">${FL}</g></g><g pointer-events="none"></g><circle id="lvlhe" r="48" fill="transparent" class="grab"/><circle id="lvlho" r="42" fill="transparent" class="grab"/><rect id="lvlhl" width="44" height="118" fill="transparent" class="grab"/>`;
const v=$('lvl1');
dragOn('lvl1','lvlhl',p=>{M.l=clamp(p.x-M.g,M.e+16,M.o-14)},p=>{M.g=p.x-M.l;M.drag='l'},()=>{M.drag=''});
dragOn('lvl1','lvlho',p=>{if(M.m==='mv')M.o=clamp(p.x-M.g,M.l+14,585)},p=>{M.g=p.x-M.o;M.drag='o'},()=>{M.drag=''});
dragOn('lvl1','lvlhe',p=>{if(M.m!=='fx')return;M.e=clamp(p.x-M.g,110,M.l-16)},p=>{M.g=p.x-M.e;M.drag='e'},()=>{M.drag=''});
const step=()=>{const k=[M.m,f1(M.e),f1(M.l),f1(M.o)].join();if(k===M.key)return;M.key=k;
 const e=M.l-M.e,d=M.o-M.l,nr=e<48,bl=Math.min(9,Math.max(0,Math.abs(d-62)-13)/7),r=clamp(R*(1-(e-48)/210),30,R),s=.5+Math.min(d,62)/62*.95,fx=M.m==='fx';
 let o=card()+`<path d="M0 424H620V432a18 18 0 0 1 -18 18H18a18 18 0 0 1 -18 -18Z" fill="${fx?'#c9b083':'#e2eaee'}"/>`+tx(24,36,'ルーペでの見え方 →',INK,17,'start');
 o+=tx(24,72,'目とルーペ：'+(nr?'近い ○':'遠い'),nr?GR:RC,17,'start')+tx(24,102,'ピント：'+(bl<.01?'合っている ○':'合っていない'),bl<.01?GR:RC,17,'start')+tx(24,132,'見える広さ：'+(nr?'広い':'せまい'),nr?GR:RC,17,'start');
 // 顔（横向き）
 const X=M.e;o+=`<path d="M${X-66} 424V366H${X-36}V424" fill="#f6d2b0" stroke="${INK}" stroke-width="2.5"/><path d="M${X-94} 300C${X-98} 238 ${X-14} 232 ${X-8} 284L${X+6} 312L${X-8} 318C${X-6} 350 ${X-20} 364 ${X-44} 362C${X-76} 364 ${X-94} 340 ${X-94} 300Z" fill="#f6d2b0" stroke="${INK}" stroke-width="2.5"/><path d="M${X-96} 318C${X-108} 236 ${X-26} 222 ${X-8} 278C${X-34} 270 ${X-52} 276 ${X-58} 300C${X-70} 296 ${X-74} 316 ${X-66} 326L${X-78} 346Z" fill="#4b3a32"/><ellipse cx="${X-16}" cy="${EY-4}" rx="5" ry="7" fill="${INK}"/><path d="M${X-22} 338C${X-18} 342 ${X-12} 342 ${X-8} 338" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 // 光の道すじ、花、ルーペ
 o+=`<path d="M${X-10} ${EY-4}L${M.l} ${EY-24}L${M.o} ${EY-10}M${X-10} ${EY-4}L${M.l} ${EY+20}L${M.o} ${EY+8}" stroke="#e0a81c" stroke-width="2" stroke-dasharray="5 5" fill="none"/>`;
 o+=`<path d="M${M.o} ${EY}C${M.o+14} 330 ${M.o+4} 350 ${M.o+6} ${fx?424:376}" stroke="#6d9a35" stroke-width="6" fill="none" stroke-linecap="round"/>`+(fx?`<path d="M${M.o+6} 424C${M.o-20} 418 ${M.o-34} 404 ${M.o-46} 408C${M.o-34} 420 ${M.o-16} 428 ${M.o+6} 424C${M.o+24} 418 ${M.o+38} 402 ${M.o+50} 408C${M.o+42} 420 ${M.o+22} 428 ${M.o+6} 424Z" fill="${PG}" stroke="#4f7a24" stroke-width="2"/>`:'')+`<g transform="translate(${f1(M.o)} ${EY}) scale(.32)">${FL}</g>`;
 o+=`<path d="M${M.l} ${EY+28}V${EY+74}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><ellipse cx="${f1(M.l)}" cy="${EY-2}" rx="8" ry="31" fill="#cfeaf6" fill-opacity=".8" stroke="${INK}" stroke-width="4"/>`+tx(M.l,EY+98,'ルーペ',INK,14);
 o+=arrow((fx?M.e-46:M.o),(fx?216:EY-52),0,BL,12)+arrow((fx?M.e-46:M.o),(fx?216:EY-52),180,BL,12);
 v.children[1].innerHTML=o;
 $('lvlcc').setAttribute('r',f1(r));$('lvlb').setAttribute('stdDeviation',bl.toFixed(2));$('lvlv').setAttribute('transform',`translate(${VX} ${VY}) scale(${s.toFixed(3)})`);
 v.children[3].innerHTML=`<circle cx="${VX}" cy="${VY}" r="${(R+r)/2+3}" fill="none" stroke="#33434d" stroke-width="${R-r+8}"/>`;
 const he=$('lvlhe'),ho=$('lvlho'),hl=$('lvlhl');he.setAttribute('cx',f1(X-46));he.setAttribute('cy',EY);he.style.display=fx?'':'none';ho.setAttribute('cx',f1(M.o+8));ho.setAttribute('cy',EY);ho.style.display=fx?'none':'';hl.setAttribute('x',f1(M.l-22));hl.setAttribute('y',EY-36);
 sm();put('lvlsay',!nr?'ルーペが目から遠いと、見える範囲がせまくなります。まず、ルーペを<b>目に近づけて</b>持とう。':bl>.01?(fx?'ルーペは目に近づけたまま、<b>自分が花に近づいて</b>ピントを合わせます。顔とルーペを、少しずつ花のほうへ動かそう。':'ルーペは目に近づけたまま、<b>花を前後に</b>動かして、ピントを合わせよう。'):`<b>よく見えました！</b> ルーペは<b>目に近づけて</b>持ち、${fx?'見る物が動かせないときは、<b>自分が前後に動きます</b>。':'見る物が動かせるときは、<b>見る物を前後に動かします</b>。'}`)};
animate(v,step);
parts.loupe={get:()=>({m:M.m}),start:d=>{if(d)M.m=d.m;home();step()}};
}

/* ---- 顕微鏡の使い方：図の部品を直接動かす（右のボタンやバーでも同じ操作ができる） ---- */
{
const VX=475,VY=158,R=112,LEN={4:28,10:42,40:56},OB=['4','10','40'],BEST=60,KX=262,KY=308,TX=62,TY=128,M={ey:'10',ob:'10',mi:12,p:95,on:false,f:[0,0,0,0,0],bad:false,hit:false,rot:120,x:TX,y:TY,d:false,broke:false,cr:0,push:0,key:''};
const mn=()=>Math.max(0,Math.ceil((190+LEN[M.ob]+7-222)/.6)),SY=()=>222+M.p*.6;
const lit=()=>Math.exp(-(((M.mi-62)/17)**2)),tol=()=>({4:5,10:3,40:1.6})[M.ob],foc=()=>Math.abs(M.p-BEST)<=tol();
const setOb=k=>{M.ob=k;if(M.p<mn()){M.p=mn();setv('lvmp',M.p,1)}M.hit=false;M.push=0;M.key=''};
const setMi=v=>{M.mi=clamp(v,0,100);setv('lvmi',M.mi,1);M.key=''};
// 10倍・40倍で、ぶつかったあとも近づけ続けると、プレパラートが割れる
const crack=()=>{M.broke=true;M.cr=0;M.bad=false;M.f[3]=M.f[4]=0};
const setP=v=>{const q=M.p;M.hit=v<mn();M.push=M.hit?M.push+mn()-v:0;if(M.on&&!M.broke&&M.ob!=='4'&&M.push>3)crack();M.p=clamp(v,mn(),100);setv('lvmp',M.p,1);if(M.on&&!M.broke&&M.p<=Math.min(mn()+14,52.5))M.f[3]=1;if(M.on&&!M.broke&&foc()){if(M.p>q&&M.f[3]){M.f[4]=1;M.bad=false}else if(M.p<q&&!M.f[4])M.bad=true}else M.bad=false;M.key=''};
const setOn=v=>{M.on=v;M.bad=false;M.hit=false;M.push=0;if(!v)M.f[3]=M.f[4]=0;M.key=''};
const se=btns('lvme',[['10','10倍'],['15','15倍']],()=>M.ey,k=>{M.ey=k;M.key=''}),sb=btns('lvmo',[['4','4倍'],['10','10倍'],['40','40倍']],()=>M.ob,setOb);
$('lvmi').oninput=e=>setMi(+e.target.value);$('lvmp').oninput=e=>setP(+e.target.value);$('lvmgo').onclick=()=>{setOn(!M.on);M.broke=false};
$('lvm1').innerHTML=`<defs><clipPath id="lvmc"><circle cx="${VX}" cy="${VY}" r="${R}"/></clipPath><filter id="lvmf" filterUnits="userSpaceOnUse" x="${VX-R-20}" y="${VY-R-20}" width="${2*R+40}" height="${2*R+40}"><feGaussianBlur id="lvmb" stdDeviation="0"/></filter></defs><g></g><g fill="transparent"><rect id="lvmhe" x="118" y="24" width="64" height="62" class="grab"/><circle id="lvmhm" cx="150" cy="366" r="38" class="grab"/><circle id="lvmhk" cx="${KX}" cy="${KY}" r="42" class="grab"/><rect id="lvmhr" x="84" y="160" width="132" height="56" class="grab"/><rect id="lvmhs" width="112" class="grab"/></g>`;
// 接眼レンズ：タップで交換
dragOn('lvm1','lvmhe',()=>{},()=>{M.ey=M.ey==='10'?'15':'10';M.key=''});
// 対物レンズ：左右のレンズをタップするか、横に回す
let x0=0,x1=0;const turn=n=>setOb(OB[(OB.indexOf(M.ob)+n+3)%3]);
dragOn('lvm1','lvmhr',p=>{x1=p.x},p=>{x0=x1=p.x},()=>{const d=x1-x0;if(Math.abs(d)>14)turn(d>0?-1:1);else if(Math.abs(x0-150)>18)turn(x0>150?1:-1);else turn(1)});
// 反射鏡と調節ねじ：中心のまわりに回す
const angOf=(p,x,y)=>Math.atan2(p.y-y,p.x-x)*57.2958;let a0=0;
const rot=(h,x,y,per,fn)=>dragOn('lvm1',h,p=>{if(Math.hypot(p.x-x,p.y-y)<7)return;const a=angOf(p,x,y),d=((a-a0+per*1.5)%per+per)%per-per/2;a0=a;fn(d)},p=>{a0=angOf(p,x,y)});
rot('lvmhm',150,368,180,d=>setMi(M.mi+d/.75));rot('lvmhk',KX,KY,360,d=>setP(M.p+d/6));
// プレパラート：ステージへ運ぶ
let gx=0,gy=0;
dragOn('lvm1','lvmhs',p=>{M.x=clamp(p.x-gx,50,300);M.y=clamp(p.y-gy,20,430);M.key=''},p=>{gx=p.x-M.x;gy=p.y-M.y;M.d=true;if(M.on)setOn(false)},()=>{M.d=false;if(M.broke){M.broke=false;M.x=TX;M.y=TY}else if(Math.abs(M.x-150)<85&&Math.abs(M.y-SY())<48)setOn(true);M.key=''});
const T=['対物レンズを最も低い倍率にする','反射鏡で、視野を明るくする','プレパラートをのせる','横から見ながら、できるだけ近づける','のぞきながら遠ざけ、ピントを合わせる'];
const lens=(k,a,sc)=>`<g transform="translate(150 176) rotate(${f1(a)}) scale(${sc})"><path d="M-13 8H13V${5+LEN[k]}L6 ${14+LEN[k]}H-6L-13 ${5+LEN[k]}Z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-13 ${14+LEN[k]*.45}H13" stroke="${{4:'#cf2438',10:'#e0a81c',40:'#1f6fd0'}[k]}" stroke-width="5"/></g>`;
const cue=(x,y,r,t,ty)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RC}" stroke-width="3" stroke-dasharray="7 6"/>`+tx(x,ty,t,RC,14);
const step=dt=>{const e=calm?1:1-Math.exp(-dt*9),want=OB.indexOf(M.ob)*120,rd=((want-M.rot)%360+540)%360-180;if(Math.abs(rd)>.2)M.rot+=rd*e;else M.rot=want;
 const Y=SY();if(!M.d){const q=M.on?[150,Y-3]:[TX,TY];M.x+=(q[0]-M.x)*e;M.y+=(q[1]-M.y)*e;if(Math.abs(q[0]-M.x)+Math.abs(q[1]-M.y)<.2){M.x=q[0];M.y=q[1]}}
 M.cr=M.broke?(calm?1:ease(M.cr,1,dt,16)):0;
 const k=[M.broke,M.cr.toFixed(3),M.cr%1===0,M.ey,M.ob,M.mi,M.p,M.on,M.f.join(''),M.bad,M.hit,M.rot.toFixed(1),f1(M.x),f1(M.y),M.d].join();if(k===M.key)return;M.key=k;
 M.f[0]=M.ob==='4'||M.f[4]?1:0;M.f[1]=lit()>.72?1:0;M.f[2]=M.on&&!M.broke?1:0;
 const L=lit(),mag=M.ey*M.ob,br=clamp(L*({4:1,10:.86,40:.62})[M.ob]*(M.ey==='15'?.9:1),0,1),bl=Math.min(9,Math.max(0,Math.abs(M.p-BEST)-tol())*({4:.28,10:.45,40:.7})[M.ob]),ra=-68+M.mi*.75,nx=M.f.indexOf(0);
 let o=card();
 o+=`<path d="M10 330L150 362L162 372L10 346Z" fill="#ffe27a" opacity=".75"/><path d="M140 366L141 ${f1(Y+10)}H159L160 366Z" fill="#ffe27a" opacity="${(L*.9).toFixed(2)}"/>`+tx(14,366,'光','#b07a00',15,'start');
 o+=`<path d="M160 96H206C262 126 264 330 224 402" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path d="M160 96H206C262 126 264 330 224 402" fill="none" stroke="#dfe7eb" stroke-width="21" stroke-linecap="round"/><path d="M84 426C84 404 120 402 150 402H236C258 402 262 412 262 426Z" fill="#dfe7eb" stroke="${INK}" stroke-width="3"/>`;
 const eh=M.ey==='15'?28:38; // 接眼レンズは、倍率が高いほど短い
 o+=`<rect x="134" y="66" width="32" height="96" rx="4" fill="#eef3f5" stroke="${INK}" stroke-width="3"/><rect x="127" y="${68-eh}" width="46" height="${eh}" rx="5" fill="#4b5c66" stroke="${INK}" stroke-width="3"/><text x="150" y="${68-eh/2+5}" text-anchor="middle" style="font-size:14px;font-weight:900;fill:#fff">${M.ey}×</text>`;
 const Ls=OB.map((k,i)=>{const t=(i*120-M.rot)*Math.PI/180;return{k,a:-62*Math.sin(t)/.866,c:Math.cos(t)}}).sort((a,b)=>a.c-b.c);
 o+=Ls.map(l=>lens(l.k,l.a,(.89+.11*l.c).toFixed(3))).join('')+`<path d="M118 160H182L174 186H126Z" fill="#b9c6cd" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 if(M.rot===want)o+=Ls.slice(0,2).map(l=>tx(150-Math.sign(l.a)*66,192,l.k+'×',INK,14)).join('');
 o+=`<rect x="76" y="${f1(Y)}" width="164" height="13" rx="3" fill="#5b6f7a" stroke="${INK}" stroke-width="2.5"/>`;
 // プレパラート。ステージに近づくと、横から見た形になる
 const off=clamp(Math.hypot(M.x-150,M.y-Y)/110,0,1),h=6+28*off,w=104-12*off;
 if(!M.on&&!M.broke)o+=`<rect x="12" y="104" width="100" height="48" rx="8" fill="#fff" stroke="#a9bac3" stroke-width="2" stroke-dasharray="6 5"/>`+tx(62,96,'プレパラート',INK,14);
 if(M.broke){ // 割れたプレパラート：2つに分かれて、外側がはね上がる
  const half=q=>`<g transform="translate(${f1(q*3*M.cr)} 0) rotate(${f1(-q*9*M.cr)} 0 ${f1(h/2)})"><path d="M${f1(q*w/2)} ${f1(-h/2)}H${q*2}L${q*-1} ${f1(-h/6)}L${q*4} ${f1(h/6)}L0 ${f1(h/2)}H${f1(q*w/2)}Z" fill="#bfe3f0" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></g>`;
  o+=`<g transform="translate(${f1(M.x)} ${f1(M.y)})">${half(-1)}${half(1)}${M.d?'':[[-34,-20],[-22,-30],[26,-28],[38,-18]].map(([x,y],i)=>`<path d="M${f1(x*M.cr)} ${f1(y*M.cr)}l${i%2?7:5} -3l-1 8Z" fill="#e4f5fb" stroke="${INK}" stroke-width="1.5"/>`).join('')}</g>`}
 else o+=`<g transform="translate(${f1(M.x)} ${f1(M.y)})"><rect x="${f1(-w/2)}" y="${f1(-h/2)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="#bfe3f0" stroke="${INK}" stroke-width="2"/>`+(off>.3?`<rect x="-15" y="${f1(-h/2+4)}" width="30" height="${f1(h-8)}" fill="#fff" stroke="#7fa8ba" stroke-width="1.5"/><ellipse rx="4" ry="5" fill="#8cb04c"/>`:'')+'</g>';
 o+=`<path d="M150 370V404" stroke="${INK}" stroke-width="5"/><g transform="translate(150 368) rotate(${f1(ra)})"><ellipse rx="31" ry="8" fill="#d9f0fa" stroke="${INK}" stroke-width="3"/></g>`;
 o+=`<circle cx="${KX}" cy="${KY}" r="29" fill="#b9c6cd" stroke="${INK}" stroke-width="3"/><g transform="translate(${KX} ${KY}) rotate(${f1(M.p*6)})">${ring(12,`<path d="M0 -28V-22" stroke="${INK}" stroke-width="2.5"/>`)}<circle cy="-13" r="5.5" fill="${INK}"/></g>`+tx(KX+2,358,'調節ねじ',INK,14)+tx(KX+2,375,'右回りで遠ざかる',GY,11);
 o+=tx(14,58,'接眼レンズ',INK,15,'start')+tx(8,224,'対物レンズ',INK,14,'start')+tx(8,f1(Y+32)*1,'ステージ',INK,14,'start')+tx(14,392,'反射鏡',INK,15,'start');
 if(M.broke&&!M.d)o+=`<g transform="translate(62 126) scale(${(.5+.5*M.cr).toFixed(3)})"><path d="${'M'+Array.from({length:20},(_,i)=>{const a=i*Math.PI/10,q=i%2?.74:1;return f1(58*q*Math.cos(a))+' '+f1(36*q*Math.sin(a))}).join('L')}Z" fill="#fff3b8" stroke="${RC}" stroke-width="3" stroke-linejoin="round"/>${tx(0,8,'パキッ！',RC,21)}</g>`;
 else if(!M.d)o+=nx===0?`<ellipse cx="150" cy="196" rx="80" ry="46" fill="none" stroke="${RC}" stroke-width="3" stroke-dasharray="7 6"/>`+tx(150,262,'タップして4×にする',RC,14):nx===1?cue(150,368,41,'回す',424):nx===2?`<path d="M62 158C66 ${f1(Y-34)} 84 ${f1(Y-26)} 112 ${f1(Y-10)}" fill="none" stroke="${RC}" stroke-width="3" stroke-dasharray="7 6"/><rect x="6" y="100" width="112" height="56" rx="10" fill="none" stroke="${RC}" stroke-width="3" stroke-dasharray="7 6"/>`+tx(62,174,'ステージへ運ぶ',RC,13):nx===3?cue(KX,KY,38,'左に回す',262):nx===4?cue(KX,KY,38,'右に回す',262):'';
 const s=mag/40*3.1;
 o+=`<circle cx="${VX}" cy="${VY}" r="${R+8}" fill="#22313a"/><g clip-path="url(#lvmc)"><circle cx="${VX}" cy="${VY}" r="${R}" fill="#fffbe6"/>${M.on?`<g${bl>.01?' filter="url(#lvmf)"':''}><g transform="translate(${VX} ${VY}) scale(${(-s).toFixed(3)})">${dust}${OBJ.m}</g></g>`:''}${M.broke&&M.on?`<path d="M${VX-R} ${VY-34}L${VX-52} ${VY-14}L${VX-12} ${VY-26}L${VX+18} ${VY+8}L${VX+60} ${VY-4}L${VX+R} ${VY+30}M${VX-12} ${VY-26}L${VX+6} ${VY-70}L${VX-8} ${VY-R}M${VX+18} ${VY+8}L${VX+4} ${VY+52}L${VX+26} ${VY+R}M${VX-52} ${VY-14}L${VX-66} ${VY+34}L${VX-50} ${VY+R}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" opacity="${M.cr.toFixed(2)}"/>`:''}<circle cx="${VX}" cy="${VY}" r="${R}" fill="#0c1418" opacity="${(1-br).toFixed(3)}"/></g>`+tx(VX,24,`${M.ey}倍×${M.ob}倍＝${mag}倍`,INK,18);
 T.forEach((t,i)=>{const y=308+i*30,a=M.f[i],c=a?GR:i===nx?RC:GY;o+=`<circle cx="330" cy="${y-5}" r="11" fill="${a?GR:'#fff'}" stroke="${c}" stroke-width="2.5"/>`+(a?`<path d="M325 ${y-5}l4 4l7 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`:`<text x="330" y="${y}" text-anchor="middle" style="font-size:13px;font-weight:900;fill:${c}">${i+1}</text>`)+tx(348,y,t,c,14,'start')});
 $('lvm1').children[1].innerHTML=o;$('lvmb').setAttribute('stdDeviation',bl.toFixed(2));
 const H=$('lvmhs'),hh=M.on?24:52;H.setAttribute('x',f1(M.x-56));H.setAttribute('y',f1(M.on?Y-6:M.y-26));H.setAttribute('height',hh);
 se();sb();big('lvmgo',M.broke?'新しいプレパラートにかえる':M.on?'プレパラートをはずす':'プレパラートをのせる');$('lvmio').textContent=L>.72?'明るい':L>.3?'少し暗い':'暗い';$('lvmpo').textContent=M.p<30?'近い':M.p<70?'中くらい':'遠い';
 put('lvmsay',M.broke?'<b>パキッ！ プレパラートが割れました。</b>高い倍率では、対物レンズとプレパラートの間がとてもせまいので、近づける向きに回してはいけません。割れたプレパラートを指で外して、やり直そう。':M.hit?'<b>これ以上近づけると、ぶつかります。</b>対物レンズやプレパラートが割れることがあります。':M.bad?'ピントは合いましたが、<b>近づけながら</b>合わせると、ぶつけることがあります。いちど近づけてから、<b>遠ざけながら</b>合わせよう。':M.f[4]&&foc()&&M.f[1]?(M.ob==='4'?'<b>ピントが合いました！</b> 次は、対物レンズをタップして、倍率を上げてみよう。':`倍率を上げると、見える範囲は<b>せまく</b>、明るさは<b>暗く</b>なります。対物レンズは倍率が高いほど長く、プレパラートとの間が<b>せまく</b>なります。`):!M.f[0]?'はじめは<b>最も低い倍率</b>にします。広い範囲が見えて、見る物をさがしやすいからです。<b>4×</b>のレンズをタップしよう。':!M.f[1]?'<b>反射鏡</b>を指で回して、いちばん明るくしよう。（直射日光は目をいためるので、使いません。）':!M.f[2]?'<b>プレパラート</b>を、ステージの上まで指で運ぼう。':!M.f[3]?'<b>横から見ながら</b>、調節ねじを左に回して、対物レンズとプレパラートをできるだけ近づけよう。':'接眼レンズをのぞきながら、調節ねじを右に<b>ゆっくり回して遠ざけ</b>、ピントを合わせよう。')};
animate($('lvm1'),step);
parts.microscope={get:()=>({ey:M.ey,ob:M.ob,mi:M.mi,p:M.p}),start:d=>{if(d){M.ey=d.ey;M.ob=d.ob;M.mi=d.mi;M.p=d.p}M.on=M.bad=M.hit=M.d=M.broke=false;M.push=M.cr=0;M.f=[0,0,0,0,0];M.rot=OB.indexOf(M.ob)*120;M.x=TX;M.y=TY;setv('lvmi',M.mi,1);setv('lvmp',M.p,1);M.key='';step(0)}};
}

/* ---- プレパラートの動かし方：上下左右が逆に見える ---- */
{
// ox,oy：光の通る穴の中心から見た、見る物の位置（右が+x、下が+y）。視野ではこれを -k 倍（上下左右が逆）にしてかく
const CX=160,CY=215,VX=462,VY=215,VR=134,LIM=52;
const M={o:'a',z:'40',ox:0,oy:0,sx:0,sy:0,tx:null,ty:null,dx:0,dy:0,q:null,ans:null,wait:0,held:false,key:''};
const F=()=>M.z==='40'?30:12;                              // 視野に入る範囲の半径
const DIR=['右','右下','下','左下','左','左上','上','右上'];
const dirOf=(x,y)=>DIR[(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8];
const NAME={a:'文字「あ」',m:'ミジンコ'};
const so=btns('lvso',[['a','文字「あ」'],['m','ミジンコ']],()=>M.o,k=>{M.o=k;M.key=''});
const sz=btns('lvsz',[['40','40倍'],['100','100倍']],()=>M.z,k=>{M.z=k;if(M.q)ask();M.key=''});
const AN=[[-1,-1,'↖ 左上へ'],[1,-1,'↗ 右上へ'],[-1,1,'↙ 左下へ'],[1,1,'↘ 右下へ']];
$('lvsa').innerHTML=AN.map((a,i)=>`<button data-i="${i}">${a[2]}</button>`).join('');
const go=(x,y)=>{M.sx=M.ox;M.sy=M.oy;M.tx=x;M.ty=y};
const ask=()=>{let i;do i=Math.floor(Math.random()*4);while(M.q&&i===M.q.i);const d=F()*.47;M.q={i,d};M.ox=-AN[i][0]*d;M.oy=-AN[i][1]*d;M.tx=null;M.dx=M.dy=0;M.ans=null;M.wait=0;M.key=''};
const end=()=>{M.q=null;M.ans=null;M.wait=0;M.key=''};
$('lvsq').onclick=()=>{if(M.q&&!M.ans?.ok){end();M.ox=M.oy=M.dx=M.dy=0;M.tx=null}else ask()};
$('lvsa').onclick=e=>{const b=e.target.closest('button');if(!b||!M.q||M.ans?.ok||M.tx!==null||M.wait>0)return;const i=+b.dataset.i,[x,y]=AN[i];M.ans={i,ok:i===M.q.i};go(M.ox+x*M.q.d,M.oy+y*M.q.d);M.key=''};
$('lvs1').innerHTML=`<defs><clipPath id="lvsc1"><rect x="18" y="58" width="284" height="314" rx="14"/></clipPath><clipPath id="lvsc2"><circle cx="${VX}" cy="${VY}" r="${VR}"/></clipPath></defs><g></g><rect id="lvsh" width="184" height="84" rx="8" fill="transparent" class="grab" clip-path="none"/>`;
let gx=0,gy=0,first=false;
dragOn('lvs1','lvsh',p=>{if(M.q)return;if(first){gx=p.x-M.ox;gy=p.y-M.oy;first=false}M.ox=clamp(p.x-gx,-LIM,LIM);M.oy=clamp(p.y-gy,-LIM,LIM);M.dx=M.ox-M.sx;M.dy=M.oy-M.sy},
 p=>{gx=p.x-M.ox;gy=p.y-M.oy;M.sx=M.ox;M.sy=M.oy;M.tx=null;M.held=true},()=>{M.held=false});
const step=dt=>{
 if(M.tx!==null){const mv=calm?1:1-Math.exp(-dt*4);M.ox+=(M.tx-M.ox)*mv;M.oy+=(M.ty-M.oy)*mv;M.dx=M.ox-M.sx;M.dy=M.oy-M.sy;
  if(Math.hypot(M.tx-M.ox,M.ty-M.oy)<.15){M.ox=M.tx;M.oy=M.ty;M.tx=null;if(M.q&&M.ans&&!M.ans.ok)M.wait=2.2}}
 if(M.wait>0){M.wait-=dt;if(M.wait<=0&&M.q){const a=AN[M.q.i];M.ox=-a[0]*M.q.d;M.oy=-a[1]*M.q.d;M.dx=M.dy=0;M.ans=null}}
 const k=[M.o,M.z,M.ox.toFixed(2),M.ox%1===0,M.oy.toFixed(2),M.oy%1===0,M.held,!!M.q,M.ans?.i,M.wait>0,M.tx===null].join();if(k===M.key)return;M.key=k;
 const X=CX+M.ox,Y=CY+M.oy,K=VR/F(),cov=M.q&&!M.ans,mv=Math.hypot(M.dx,M.dy)>1.5,an=Math.atan2(M.dy,M.dx)*57.2958;
 let o=card()+tx(CX,38,'プレパラート（真上から）',INK,17)+tx(VX,38,'顕微鏡での見え方',INK,17);
 // ステージとプレパラート
 o+=`<g clip-path="url(#lvsc1)"><rect x="18" y="58" width="284" height="314" fill="#51626c"/><circle cx="${CX}" cy="${CY}" r="40" fill="#fff6cf"/><g transform="translate(${f1(X)} ${f1(Y)})"><rect x="-92" y="-42" width="184" height="84" rx="5" fill="#d9f0f8" fill-opacity=".62" stroke="#fff" stroke-width="2.5"/><rect x="-44" y="-36" width="88" height="72" fill="#fff" fill-opacity=".45" stroke="#8fb4c4" stroke-width="1.5"/>${dust}${OBJ[M.o]}</g><circle cx="${CX}" cy="${CY}" r="${F()}" fill="none" stroke="${RC}" stroke-width="3" stroke-dasharray="6 5"/></g>`;
 if(!cov)o+=tx(CX,86,'赤い輪の中が見える',RC,14);
 if(cov)o+=`<rect x="18" y="58" width="284" height="314" rx="14" fill="#51626c"/><text x="${CX}" y="205" text-anchor="middle" style="fill:#fff;font-size:44px;font-weight:900">？</text><text x="${CX}" y="246" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">予想してから動かそう</text>`;
 // 視野
 o+=`<circle cx="${VX}" cy="${VY}" r="${VR+9}" fill="#22313a"/><g clip-path="url(#lvsc2)"><circle cx="${VX}" cy="${VY}" r="${VR}" fill="${M.z==='40'?'#fffbe6':'#f3eccb'}"/><g transform="translate(${VX} ${VY}) scale(${(-K).toFixed(3)}) translate(${M.ox.toFixed(3)} ${M.oy.toFixed(3)})">${dust}${OBJ[M.o]}</g></g>`;
 if(mv&&!cov)o+=arrow(48,406,an,RC)+tx(82,412,'プレパラートは'+dirOf(M.dx,M.dy)+'へ',RC,17,'start')+arrow(360,406,an+180,BL)+tx(394,412,'見え方は'+dirOf(-M.dx,-M.dy)+'へ',BL,17,'start');
 else if(!M.q)o+=tx(CX,412,'指で動かしてみよう',GY,16);
 $('lvs1').children[1].innerHTML=o;const h=$('lvsh');h.setAttribute('x',f1(X-92));h.setAttribute('y',f1(Y-42));h.style.display=M.q?'none':'';
 so();sz();$('lvsqb').hidden=!M.q;const okd=M.ans?.ok;$('lvsq').textContent=!M.q?'問題に挑戦':okd?'次の問題':'問題をやめる';
 [...$('lvsa').children].forEach((b,i)=>{press(b,M.ans?.i===i);b.disabled=!!M.ans&&M.ans.i!==i});
 const out=Math.hypot(M.ox,M.oy)>F()+8;let s;
 if(M.q){const nm=dirOf(AN[M.q.i][0],AN[M.q.i][1]);
  s=!M.ans?`${NAME[M.o]}が、視野の<b>${nm}</b>に見えています。`:M.ans.ok?`<b>正解！</b> ${nm}に見える物は、本当は<b>${dirOf(-AN[M.q.i][0],-AN[M.q.i][1])}</b>にあります。だから、プレパラートは<b>見えている向き（${nm}）</b>へ動かします。`:'<b>おしい！</b> 見える物が、真ん中に来ませんでした。見え方は、プレパラートと逆に動くことを思い出そう。'}
 else s=out?'見える物が、視野の外に出ました。赤い輪の中にもどそう。':`多くの顕微鏡では、<b>上下左右が逆</b>に見えます。だから、見え方を動かしたい向きと<b>逆の向き</b>に、プレパラートを動かします。${M.z==='100'?'倍率を上げると、見える範囲は<b>せまく</b>、明るさは<b>暗く</b>なります。':''}`;
 put('lvssay',s)};
animate($('lvs1'),step);
parts.slidemove={get:()=>({o:M.o,z:M.z}),start:d=>{if(d){M.o=d.o;M.z=d.z}end();M.ox=16;M.oy=-10;M.sx=16;M.sy=-10;M.dx=M.dy=0;M.tx=null;step(0)}};
}

/* ---- 観点と分類 ---- */
{
// 値は [生活場所, 動き回る, あし, 緑色の部分]
const L=[['タンポポ',1,1,1,0],['メダカ',0,0,1,1],['バッタ',1,0,0,0],['ハス',0,1,1,0],['ネコ',1,0,0,1],['ザリガニ',0,0,0,1],['サクラ',1,1,1,0],['ミミズ',1,0,1,1],['オオカナダモ',0,1,1,0],['ツバメ',1,0,0,1]];
const V={pl:['生活場所',['水中','陸上']],mv:['動き回るか',['動き回る','動き回らない']],lg:['あしがあるか',['あしがある','あしがない']],gr:['緑色の部分',['緑色の部分がある','緑色の部分がない']]},K=Object.keys(V);
const M={p1:'',p2:'',key:''},C=L.map(()=>({x:310,y:225}));
const opt=[['','なし'],...K.map(k=>[k,V[k][0]])];
const s1=btns('lvc1a',opt,()=>M.p1,k=>{M.p1=k;if(!k||k===M.p2)M.p2='';M.key=''}),s2=btns('lvc1b',opt,()=>M.p2,k=>{if(k&&(k===M.p1||!M.p1))return;M.p2=k;M.key=''});
const goal=()=>{const n={};return L.map((a,i)=>{if(!M.p1)return[70+i%5*120,130+(i/5|0)*160];const c=a[1+K.indexOf(M.p1)],r=M.p2?a[1+K.indexOf(M.p2)]:0,id=c+'-'+r,j=n[id]=(n[id]??-1)+1,x0=c?316:10;return[x0+54+j%3*94,M.p2?(r?299:103)+(j/3|0)*80:120+(j/3|0)*104]})};
const step=dt=>{const G=goal(),e=calm?1:1-Math.exp(-dt*7);let mv=false;C.forEach((c,i)=>{const dx=G[i][0]-c.x,dy=G[i][1]-c.y;if(Math.abs(dx)+Math.abs(dy)>.2){mv=true;c.x+=dx*e;c.y+=dy*e}else{c.x=G[i][0];c.y=G[i][1]}});
 const k=[M.p1,M.p2].join();if(k===M.key&&!mv)return;M.key=k;let o=card();
 if(M.p1){const[a,b]=V[M.p1][1];o+=[[10,a,'#e3f1fb'],[316,b,'#fdf0dc']].map(([x,t,f])=>`<rect x="${x}" y="44" width="294" height="396" rx="14" fill="${f}"/>`+tx(x+147,32,t,INK,18)).join('');if(M.p2){const[c,d]=V[M.p2][1];o+=`<path d="M10 242H610" stroke="#fff" stroke-width="7"/>`+[[c,62],[d,259]].map(([t,y])=>[157,463].map(x=>tx(x,y,t,BL,14)).join('')).join('')}}
 else o+=tx(310,48,'いろいろな生物',INK,18);
 L.forEach((a,i)=>{const c=C[i];o+=`<rect x="${f1(c.x-44)}" y="${f1(c.y-33)}" width="88" height="74" rx="10" fill="#fff" stroke="#b9cbd5" stroke-width="2"/>`+icon(a[0],c.x,c.y-6,.82)+tx(c.x,c.y+35,a[0],INK,a[0].length>5?12:13)});
 $('lvc1').innerHTML=o;s1();s2();$('lvc1b').querySelectorAll('button').forEach(b=>b.disabled=!M.p1||!!b.dataset.k&&b.dataset.k===M.p1);
 const N=t=>L.filter(t).length,p=K.indexOf(M.p1)+1;
 put('lvcsay',!M.p1?'どんな特徴に注目して分けるかを<b>観点</b>といいます。①の観点を選んでみよう。':!M.p2?`「${V[M.p1][0]}」で分けると、${V[M.p1][1][0]}が${N(a=>!a[p])}つ、${V[M.p1][1][1]}が${N(a=>a[p])}つです。観点を変えると、<b>グループの中身も変わります</b>。`:`2つの観点を組み合わせると、もっと細かく分けられます。共通点とちがう点をもとに、なかま分けすることを<b>分類</b>といいます。`)};
animate($('lvc1'),step);
parts.classify={get:()=>({p1:M.p1,p2:M.p2}),start:d=>{if(d){M.p1=d.p1;M.p2=d.p2}goal().forEach((g,i)=>{C[i].x=g[0];C[i].y=g[1]});M.key='';step(0)}};
}

/* ---- 花のつくり：アブラナの花を外側からはずす ---- */
{
const BX=310,BY=232,NAMES=['がく','花弁','おしべ','めしべ'],CNT=[4,4,6,1],TY=404,SX=[20,167,314,461];
const HIT=['M-13 2V-58H13V2Z','M-10 0L-46 -70L-40 -126H40L46 -70L10 0Z','M-9 2V-94H9V2Z','M-14 2V-92H14V2Z'];
const ANG=[[-86,86,-40,40],[-66,66,-27,27],[-46,46,-31,31,-17,17],[0]],SC=[.8,.76,.6,.84];
const P=[];ANG.forEach((L,t)=>L.forEach((a,i)=>{const n=CNT[t],gap=[31,33,22,0][t];P.push({t,i,a,s:t===2&&i<2?.8:1,sx:SX[t]+70+(i-(n-1)/2)*gap,sc:t===1?.36:SC[t],off:false,x:BX,y:BY,r:a,k:1})}));
// 重なりの順（後ろ→前）：後ろの花弁、おしべ、めしべ、前の花弁、がく
const ORD=[6,7,8,9,10,11,12,13,14,4,5,0,1,2,3];
const M={key:'',drag:-1,cut:false,c:0,big:0,msg:'',done:0};
const layer=()=>{for(let t=0;t<4;t++)if(P.some(p=>p.t===t&&!p.off))return t;return 4};
const svg=$('lvf1');
svg.innerHTML='<g></g>'+ORD.map(n=>{const p=P[n];return`<g id="lvfg${n}">${SH[p.t].replace(/<path|<ellipse/g,m=>m+' pointer-events="none"')}<path id="lvfh${n}" d="${HIT[p.t]}" fill="transparent" class="grab"/></g>`}).join('')+'<g pointer-events="none"></g>';
const top=svg.lastChild;
ORD.forEach(n=>{const p=P[n];dragOn('lvf1','lvfh'+n,q=>{if(M.drag===n){p.x=q.x;p.y=q.y+p.g}},q=>{const L=layer();
  if(p.off)return;
  if(p.t!==L){M.msg=`${NAMES[p.t]}は、まだはずせません。外側にある<b>${NAMES[L]}</b>から順にはずそう。`;M.key='';return}
  M.drag=n;M.msg='';p.g=[26,40,30,35][p.t];svg.insertBefore($('lvfg'+n),top)},
 ()=>{if(M.drag!==n)return;M.drag=-1;if(Math.hypot(p.x-BX,p.y-BY)>60)p.off=true;M.key=''})});
$('lvfgo').onclick=()=>{const t=layer();if(t<4){P.forEach(p=>{if(p.t===t){p.off=true;svg.insertBefore($('lvfg'+P.indexOf(p)),top)}});M.msg='';M.key=''}};
$('lvfcut').onclick=()=>{M.cut=!M.cut;M.key=''};
const step=dt=>{let mv=false;const e=calm?1:1-Math.exp(-dt*8);
 P.forEach((p,n)=>{const hold=M.drag===n,T=p.off?[p.sx,TY,0,p.sc*p.s]:[BX,BY,p.a,p.s];
  if(!hold){const d=Math.abs(T[0]-p.x)+Math.abs(T[1]-p.y)+Math.abs(T[2]-p.r);if(d>.1){mv=true;p.x+=(T[0]-p.x)*e;p.y+=(T[1]-p.y)*e}else{p.x=T[0];p.y=T[1]}}
  else mv=true;
  const R=hold?0:T[2],S=hold?p.s*.9:T[3];if(Math.abs(R-p.r)+Math.abs(S-p.k)>.005){mv=true;p.r+=(R-p.r)*e;p.k+=(S-p.k)*e}else{p.r=R;p.k=S}});
 const L=layer(),fin=L===4;const goal=fin&&!mv?1:fin?M.big:0;if(M.big!==goal){M.big=calm?goal:ease(M.big,goal,dt,6);mv=true}
 const cg=M.cut&&fin?1:0;if(M.c!==cg){M.c=calm?cg:ease(M.c,cg,dt,6);mv=true}
 const k=[L,M.cut,M.msg,M.big,P.map(p=>+p.off).join('')].join();if(k===M.key&&!mv)return;M.key=k;
 let o=card();
 o+=`<path d="M${BX} ${BY}C${BX+2} 250 ${BX-3} 268 ${BX} 288" stroke="#7fa036" stroke-width="9" fill="none" stroke-linecap="round" opacity="${1-M.big}"/><ellipse cx="${BX}" cy="${BY+2}" rx="13" ry="8" fill="#8fb23f" stroke="#5f8128" stroke-width="2.5" opacity="${1-M.big}"/>`;
 SX.forEach((x,t)=>{const on=t===L;o+=`<rect x="${x}" y="302" width="139" height="136" rx="12" fill="${on?'#f1f8dc':'#fff'}" stroke="${on?GR:'#b9cbd5'}" stroke-width="${on?3.5:2}"/>`+tx(x+69.5,430,`${NAMES[t]} ${P.filter(p=>p.t===t&&p.off).length}/${CNT[t]}`,on?GR:INK,16)});
 $('lvf1').firstChild.innerHTML=o;
 P.forEach((p,n)=>{$('lvfg'+n).setAttribute('transform',`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.r)}) scale(${p.k.toFixed(3)})`);$('lvfh'+n).style.cursor=p.off?'default':''});
 let q='';
 if(L<4&&M.drag<0){q+=tx(20,38,L?`次は「${NAMES[L]}」`:'まず、いちばん外側から',GR,18,'start')}
 if(M.big>0){ // はずし終わったら、おしべとめしべを大きく見せる
  const sc=2.5,A=170,B=430,b=286;
  q+=`<g opacity="${M.big.toFixed(2)}"><g transform="translate(${A} ${b}) scale(${sc})">${SH[2]}</g>`+lead(A+8,b-190,A+48,b-206,'やく',RC)+tx(A+54,b-176,'花粉が入っている',GY,13,'start')+tx(A-34,b-110,'おしべ',INK,18,'end')
  +`<g transform="translate(${B} ${b}) scale(${sc})">${SH[3]}<g opacity="${M.c.toFixed(2)}">${OVC}</g></g>`
  +lead(B+14,b-208,B+52,b-222,'柱頭',RC)+lead(B+22,b-90,B+52,b-112,'子房',RC)+(M.c>.5?lead(B+10,b-60,B+52,b-46,'胚珠',RC):'')+tx(B-36,b-110,'めしべ',INK,18,'end')+'</g>'}
 top.innerHTML=q;
 $('lvfgo').disabled=fin;$('lvfcut').disabled=!fin;press($('lvfcut'),M.cut);$('lvfcut').textContent=M.cut?'子房をもとにもどす':'子房を切って中を見る';
 const T=['<b>がく</b>は、いちばん外側にあります。つぼみのとき、花の内側を守っています。','<b>花弁</b>（花びら）です。アブラナのように、1枚ずつはなれている花を<b>離弁花</b>といいます。','<b>おしべ</b>です。先の<b>やく</b>に、花粉が入っています。アブラナは6本のうち4本が長く、2本が短いです。','最後に残った<b>めしべ</b>です。花の中心に1本あります。'];
 put('lvfsay',M.msg||(fin?(M.cut?'ふくらんだ<b>子房</b>の中に、小さな粒の<b>胚珠</b>が見えます。胚珠が子房に包まれている植物を<b>被子植物</b>といいます。':'外側から <b>がく → 花弁 → おしべ → めしべ</b> の順でした。めしべの先を<b>柱頭</b>、もとのふくらみを<b>子房</b>といいます。子房の中を見てみよう。'):T[L]))};
animate(svg,step);
parts.flower={get:()=>({n:layer()}),start:d=>{const n=d?.n??0;M.drag=-1;M.cut=false;M.c=0;M.big=0;M.msg='';for(const i of ORD)svg.insertBefore($('lvfg'+i),top);P.forEach(p=>{p.off=p.t<n;p.x=p.off?p.sx:BX;p.y=p.off?TY:BY;p.r=p.off?0:p.a;p.k=p.off?p.sc*p.s:p.s});M.key='';step(0)}};
}

/* ---- 受粉と果実 ---- */
{
const X=390,B=392,K={ab:{n:'アブラナ',h:[96,178],w:[11,21],st:46,c:['#8dbb4b','#b9cf62'],pt:'',s:.95},sa:{n:'サクラ',h:[42,118],w:[17,60],st:92,c:['#8dbb4b','#d8364a'],pt:'pink',s:.95}};
const A={x:128,y:196},M={k:'ab',t:0,v:0,ok:false,x:A.x,y:A.y,d:false,key:''},cut=(c)=>`<path d="M0 0C${-c*1.33} 0`;
const sk=btns('lvrk',Object.entries(K).map(([k,v])=>[k,v.n]),()=>M.k,k=>{M.k=k;home()}),home=()=>{M.t=M.v=0;M.ok=false;M.x=A.x;M.y=A.y;M.d=false;M.key='';setv('lvrt',0,1)};
$('lvr1').innerHTML='<g></g><circle id="lvrh" r="32" fill="transparent" class="grab"/>';
const g0=()=>{const k=K[M.k],u=M.v/100,g=M.ok?u:-u*.35,h=k.h[0]+(k.h[1]-k.h[0])*g,w=k.w[0]+(k.w[1]-k.w[0])*g,st=k.st*(1-u*(M.ok?.55:.3));return{k,u,h,w,st,sy:B-h-st}};
dragOn('lvr1','lvrh',p=>{if(M.d){M.x=clamp(p.x,20,600);M.y=clamp(p.y,20,430)}},()=>{if(!M.ok&&M.t===0)M.d=true},()=>{if(!M.d)return;M.d=false;if(Math.hypot(M.x-X,M.y-g0().sy)<44)M.ok=true});
inp('lvrt',v=>{M.t=v;if(M.ok)return;M.key=''});
$('lvrgo').onclick=()=>{if(!M.ok){M.ok=true;M.t=0;setv('lvrt',0,1)}else home()};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const step=dt=>{M.v=calm?M.t:ease(M.v,M.t,dt,10);const g=g0(),{k,u,h,w,st,sy}=g,e=calm?1:1-Math.exp(-dt*9);if(!M.d){const q=M.ok?[X-3,sy-10]:[A.x,A.y];M.x+=(q[0]-M.x)*e;M.y+=(q[1]-M.y)*e}
 const key=[M.k,M.v.toFixed(2),M.ok,f1(M.x),f1(M.y),M.d,M.t].join();if(key===M.key)return;M.key=key;
 const dead=!M.ok?u:0,ps=clamp((u-.05)/.4,0,1),body=(w,h)=>`M0 0C${f1(-w*1.33)} 0 ${f1(-w*1.33)} ${f1(-h)} 0 ${f1(-h)}C${f1(w*1.33)} ${f1(-h)} ${f1(w*1.33)} 0 0 0Z`,pet=[-72,72,-38,38];
 let o=card()+tx(A.x,42,'おしべ',INK,17)+tx(X,42,'めしべ（子房を切ったところ）',INK,17);
 o+=`<g transform="translate(${A.x} 408) scale(2.35)">${SH[2]}</g>`+[[-7,-8],[6,-16],[-4,14],[7,8]].map(([x,y])=>`<circle cx="${A.x+x}" cy="${A.y+y+6}" r="5" fill="#ffd21f" stroke="#a8700c" stroke-width="1.5"/>`).join('')+lead(A.x-14,A.y+24,A.x-42,A.y+50,'やく',INK,'end',15);
 o+=`<path d="M${X} ${B}V436" stroke="#7fa036" stroke-width="10" stroke-linecap="round"/>`;
 o+=pet.map((a,i)=>`<g opacity="${(1-ps).toFixed(2)}" transform="translate(${f1(X+Math.sign(a)*ps*50)} ${f1(B-4+ps*36)}) rotate(${f1(a+Math.sign(a)*ps*40)}) scale(${k.s})">${k.pt?SH[1].replaceAll('#ffe04a','#fbd3df').replaceAll('#c79a10','#d56a8b').replaceAll('#e3b71c','#eda5bb'):SH[1]}</g>`).join('');
 const br='#a08a5a',oc=dead?mix(k.c[0],br,dead):mix(k.c[0],k.c[1],clamp((u-.35)/.6,0,1)),sc=mix('#9cc45a',br,clamp(u*1.6,0,1));
 o+=`<path d="M${X} ${f1(B-h+3)}V${f1(sy)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${X} ${f1(B-h+3)}V${f1(sy)}" stroke="${sc}" stroke-width="8" stroke-linecap="round"/><ellipse cx="${X}" cy="${f1(sy)}" rx="16" ry="9" fill="${mix('#d8e8a0',br,clamp(u*1.6,0,1))}" stroke="${INK}" stroke-width="2.5"/>`;
 o+=`<g transform="translate(${X} ${B})"><path d="${body(w,h)}" fill="${oc}" stroke="${INK}" stroke-width="3"/><g transform="translate(0 ${f1(-h*.07)})"><path d="${body(w*.76,h*.86)}" fill="${M.k==='sa'&&M.ok&&u>.4?'#f7b0a4':'#f1f7d6'}"/></g>`;
 const gr=M.ok?u:-u*.5,sf=mix('#ffffff',M.k==='ab'?'#6b4326':'#d9b27c',clamp(M.ok?(u-.3)/.6:0,0,1));let ovx,ovy;
 if(M.k==='ab')for(let i=0;i<8;i++){const y=-h*(.16+i*.095),x=(i%2?1:-1)*w*.27,r=2.8+4.2*Math.max(gr,-.3);o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${sf}" stroke="${RC}" stroke-width="1.8"/>`;if(i===3){ovx=x;ovy=y}}
 else{const r=7+20*Math.max(gr,-.3);ovx=0;ovy=-h*.48;o+=`<ellipse cy="${f1(ovy)}" rx="${f1(r*.88)}" ry="${f1(r)}" fill="${sf}" stroke="${RC}" stroke-width="2"/>`}
 o+='</g>';const ph=!M.ok?0:u>.72?2:u>.3?1:0,nm=(a,b)=>ph===2?b:ph===1?`${a} → ${b}`:a;
 o+=lead(X+13,sy,X+76,sy-14,'柱頭',INK,'start',16)+lead(X+w-1,B-h*.62,X+92,B-h*.62-18,nm('子房','果実'),RC,'start',17)+lead(X+ovx,B+ovy,X+92,B+ovy+22,nm('胚珠','種子'),BL,'start',17);
 if(!M.ok&&M.t===0&&!M.d)o+=`<path d="M160 180C220 ${f1(sy-70)} 300 ${f1(sy-70)} ${X-34} ${f1(sy-14)}" fill="none" stroke="${RC}" stroke-width="3" stroke-dasharray="7 7"/>`+tx(250,sy-80,'花粉をつけよう',RC,15);
 if(!M.ok||u<.5)o+=`<g opacity="${f1(1-u)}"><circle cx="${f1(M.x)}" cy="${f1(M.y)}" r="${M.d?12:9}" fill="#ffd21f" stroke="#a8700c" stroke-width="2.5"/></g>`;
 $('lvr1').firstChild.innerHTML=o;const H=$('lvrh');H.setAttribute('cx',f1(M.x));H.setAttribute('cy',f1(M.y));H.style.display=M.ok||M.t>0?'none':'';
 sk();big('lvrgo',M.ok?'はじめから':'花粉を柱頭につける');$('lvrto').textContent=['開花のころ','花がちるころ','実がふくらむころ','実が熟すころ'][M.t<15?0:M.t<45?1:M.t<75?2:3];
 put('lvrsay',!M.ok?(M.t>0?'<b>受粉しないと</b>、子房も胚珠も育たず、果実や種子はできません。時間を0にもどして、花粉をつけてみよう。':'黄色い<b>花粉</b>を、めしべの先の<b>柱頭</b>まで指で運ぼう。花粉が柱頭につくことを<b>受粉</b>といいます。'):M.t<20?'<b>受粉しました！</b> 時間を進めて、子房と胚珠がどうなるか見てみよう。':u>.72?`<b>子房 → 果実、胚珠 → 種子</b> になりました。${M.k==='ab'?'胚珠がたくさんあるので、種子もたくさんできます。':'サクラの果実は、サクランボです。中の1つの種子は、かたい部分に包まれています。'}`:'花弁が落ちて、<b>子房</b>がふくらんでいきます。中の<b>胚珠</b>も、いっしょに大きくなります。')};
animate($('lvr1'),step);
parts.fruit={get:()=>({k:M.k}),start:d=>{if(d)M.k=d.k;home();step(0)}};
}

/* ---- マツの花 ---- */
{
const Q={f:{x:166,y:92,n:'雌花'},m:{x:150,y:196,n:'雄花'},c:{x:92,y:330,n:'まつかさ'}},M={s:'f',cmp:false,x:166,y:92,d:false,W:[],w:0,pol:0,key:''};
const ss=btns('lvps',[['f','雌花'],['m','雄花'],['c','まつかさ']],()=>M.s,k=>{M.s=k;M.key=''});
$('lvpc').onclick=()=>{M.cmp=!M.cmp;M.key=''};
$('lvpw').onclick=()=>{if(M.w>0)return;M.w=3.2;M.W=Array.from({length:calm?16:46},(_,i)=>({x:Q.m.x+(Math.random()-.5)*50,y:Q.m.y+(Math.random()-.5)*50,vx:20+Math.random()*70,vy:-20-Math.random()*45,h:i<10,t:-Math.random()*1.2}));M.key=''};
const needles=(x,y,a0,a1,n,L)=>{let s='';for(let i=0;i<n;i++){const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180;s+=`<path d="M${x} ${y}L${f1(x+L*Math.cos(a))} ${f1(y+L*Math.sin(a))}" stroke="${i%2?'#3f7d3a':'#5b9a4a'}" stroke-width="3" stroke-linecap="round"/>`}return s};
const BR=`<path d="M62 440C74 370 120 280 148 210C158 180 164 140 166 104" stroke="#8a5a32" stroke-width="12" fill="none" stroke-linecap="round"/>`+needles(84,372,150,215,7,66)+needles(98,340,-60,20,8,74)+needles(124,268,140,215,8,72)+needles(132,256,-50,30,9,78)+needles(158,146,150,215,8,62)+needles(160,146,-35,30,8,66);
const cone=(x,y,s,f,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${[[0,-26,12],[-11,-15,12],[11,-15,12],[0,-8,13],[-16,-1,13],[16,-1,13],[0,8,14],[-12,16,13],[12,16,13],[0,24,12]].map(([a,b,r])=>`<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r*.72}" fill="${f}" stroke="${c}" stroke-width="2.5"/>`).join('')}</g>`;
const ov=(x,y,s=1)=>`<ellipse cx="${x}" cy="${y}" rx="${17*s}" ry="${23*s}" fill="#fff" stroke="${RC}" stroke-width="3.5"/>`;
const gr=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd21f" stroke="#a8700c" stroke-width="1.5"/>`;
const SC='M0 88C-50 66 -92 -20 -72 -62C-34 -94 34 -94 72 -62C92 -20 50 66 0 88Z';
const Z={f:p=>`<path d="${SC}" fill="#f0b9a6" stroke="${INK}" stroke-width="3"/>${ov(-27,38)}${ov(27,38)}${p?gr(-32,24)+gr(-22,30)+gr(24,24)+gr(33,31)+gr(4,20):''}`,
 m:()=>`<path d="M0 92C-34 70 -58 -20 -44 -66C-22 -92 22 -92 44 -66C58 -20 34 70 0 92Z" fill="#ecdc9a" stroke="${INK}" stroke-width="3"/>${[-20,20].map(x=>`<ellipse cx="${x}" cy="6" rx="18" ry="46" fill="#f9e88c" stroke="${BL}" stroke-width="3.5"/>`+[[-5,-26],[5,-16],[-6,-6],[5,4],[-4,14],[6,24],[-3,34]].map(([a,b])=>gr(x+a,b+4)).join('')).join('')}`,
 c:()=>`<path d="${SC}" fill="#b98757" stroke="${INK}" stroke-width="3"/>${[-1,1].map(s=>`<path d="M${s*26} 34C${s*8} 0 ${s*10} -44 ${s*30} -52C${s*50} -44 ${s*46} 0 ${s*26} 34Z" fill="#ecd2a4" stroke="#7a5228" stroke-width="2"/><ellipse cx="${s*26}" cy="40" rx="13" ry="18" fill="#5b3a20" stroke="${RC}" stroke-width="3"/>`).join('')}`};
$('lvp1').innerHTML='<g></g><circle id="lvph" r="44" fill="transparent" class="grab"/>';
dragOn('lvp1','lvph',p=>{M.x=clamp(p.x,30,270);M.y=clamp(p.y,50,410);const n=near(Object.entries(Q).map(([k,q])=>({k,x:q.x,y:q.y})),M);if(M.s!==n.k){M.s=n.k}},()=>{M.d=true},()=>{M.d=false});
const step=dt=>{const q=Q[M.s],e=calm?1:1-Math.exp(-dt*9);if(!M.d){M.x+=(q.x-M.x)*e;M.y+=(q.y-M.y)*e}
 if(M.w>0){M.w-=dt;for(const p of M.W){p.t+=dt;if(p.t<0)continue;if(p.h){p.x+=(Q.f.x-p.x)*dt*1.8+Math.sin(p.t*7)*.7;p.y+=(Q.f.y-p.y)*dt*1.8}else{p.x+=p.vx*dt;p.y+=p.vy*dt+Math.sin(p.t*5+p.vx)*.6}}if(M.w<1.2)M.pol=1;if(M.w<=0)M.W=[]}
 const k=[M.s,M.cmp,f1(M.x),f1(M.y),M.pol,M.w>0?M.w:0].join();if(k===M.key)return;M.key=k;
 let o=card()+BR+[[-16,14],[14,16],[-20,-4],[18,-4],[-8,-20],[10,-20],[-2,2]].map(([x,y])=>`<ellipse cx="${Q.m.x+x}" cy="${Q.m.y+y}" rx="8" ry="13" fill="#e9cf6a" stroke="#9a7a1c" stroke-width="2"/>`).join('')+cone(Q.f.x-6,Q.f.y-4,.5,'#e58a86','#8f3a3a')+cone(Q.f.x+14,Q.f.y+4,.42,'#e58a86','#8f3a3a')+cone(Q.c.x,Q.c.y,1.05,'#a87848','#5b3a20');
 o+=tx(212,72,'雌花',RC,17,'start')+tx(212,226,'雄花',BL,17,'start')+tx(184,334,'まつかさ',INK,17,'start')+tx(182,354,'（前の年の雌花）',GY,12,'start');
 o+=`<circle cx="${f1(M.x)}" cy="${f1(M.y)}" r="42" fill="#cfeaf6" fill-opacity=".25" stroke="${INK}" stroke-width="5"/><path d="M${f1(M.x-31)} ${f1(M.y+31)}l-20 20" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
 o+=`<rect x="308" y="20" width="298" height="410" rx="16" fill="#fff" stroke="#b9cbd5" stroke-width="2.5"/>`;
 if(M.cmp){o+=tx(457,48,'胚珠のようすをくらべる',INK,17)+tx(384,86,'マツ（雌花）',INK,15)+tx(530,86,'アブラナ',INK,15)+`<path d="M457 70V420" stroke="#d5e0e5" stroke-width="2"/><g transform="translate(384 214) scale(.72)">${Z.f(0)}</g>`+[-1,1].map(s=>ln(384+s*19.4,248,384+s*8,334,'#5b6f7a',2)+`<circle cx="${384+s*19.4}" cy="246" r="3.5" fill="#5b6f7a"/>`).join('')+tx(384,352,'胚珠',RC,16)+tx(384,386,'子房がない',INK,16)+tx(384,410,'＝ むき出し',INK,16);
  o+=`<g transform="translate(530 306) scale(2.2)">${SH[3]}${OVC}</g>`+tx(530,352,'胚珠',RC,16)+tx(530,386,'子房の中に',INK,16)+tx(530,410,'包まれている',INK,16)}
 else{o+=tx(457,52,`${q.n}のりん片（拡大）`,INK,18)+`<g transform="translate(457 212) scale(1.3)">${Z[M.s](M.pol)}</g>`+(M.s==='f'?lead(492,266,520,356,'胚珠',RC,'start',18)+(M.pol?tx(400,366,'花粉がついた',"#a8700c",15):''):M.s==='m'?lead(431,250,400,366,'花粉のう',BL,'start',18).replace(/x="406.0" y="372.0"/,'x="372" y="392"')+tx(520,392,'花粉が入っている',GY,13):lead(491,268,520,356,'種子',RC,'start',18))}
 o+=M.W.filter(p=>p.t>0&&p.x<610&&p.y>8).map(p=>gr(f1(p.x),f1(p.y),4)).join('');if(M.w>0)o+=arrow(60,40,-12,'#7fb6d6',20)+arrow(120,52,-12,'#7fb6d6',20);
 $('lvp1').firstChild.innerHTML=o;const H=$('lvph');H.setAttribute('cx',f1(M.x));H.setAttribute('cy',f1(M.y));ss();press($('lvpc'),M.cmp);$('lvpw').disabled=M.w>0;
 put('lvpsay',M.cmp?'マツの花には<b>子房がなく、胚珠がむき出し</b>です。このような植物を<b>裸子植物</b>といいます。アブラナのように胚珠が子房に包まれているのは<b>被子植物</b>です。':M.s==='f'?`<b>雌花</b>は、枝の先にあります。りん片に<b>胚珠</b>が2つ、むき出しでついています。花弁もがくもありません。${M.pol?'花粉は、<b>胚珠に直接</b>つきます。':'風をふかせると、花粉はどうなるかな？'}`:M.s==='m'?'<b>雄花</b>は、若い枝のもとに集まっています。りん片の<b>花粉のう</b>の中に、花粉が入っています。マツの花粉は風で運ばれます。':'雌花は受粉してから、1年以上かけて<b>まつかさ</b>になります。胚珠は<b>種子</b>になりますが、子房がないので<b>果実はできません</b>。')};
animate($('lvp1'),step);
parts.pine={get:()=>({s:M.s,cmp:M.cmp}),start:d=>{if(d){M.s=d.s;M.cmp=d.cmp}M.x=Q[M.s].x;M.y=Q[M.s].y;M.d=false;M.W=[];M.w=0;M.pol=0;M.key='';step(0)}};
}

/* ---- 単子葉類と双子葉類 ---- */
{
const PX=[14,215,416],W=190,NM=[['アブラナ','アサガオ','ヒマワリ','ホウセンカ'],['トウモロコシ','イネ','ユリ','ツユクサ']],CL=['双子葉類','単子葉類'],TT=['子葉','葉脈','根'],AN=[['2枚','1枚'],['網目状（網状脈）','平行（平行脈）'],['主根と側根','ひげ根']];
const M={k:0,u:0,q:null,op:[1,1,1],key:''};
const GN='#8cc152',DG='#4f7a24';
const netLeaf=()=>{const Yl=u=>262-u*222,Wd=u=>u<=0||u>=1?0:70*Math.sin(Math.PI*u**.72)**.9,pt=(q,x,u)=>`${f1(95+q*x)} ${f1(Yl(u))}`,side=q=>Array.from({length:61},(_,i)=>{const u=(i/60)**1.8;return pt(q,Wd(u),u)});
 // 側脈 i の t（0:中央の脈 〜 1:ふちの近く）での位置 [横, 高さ]
 const SV=[.05,.17,.3,.43,.56,.69,.81],sv=(i,t)=>{const u1=Math.min(.95,SV[i]+.17-.012*i),x1=Wd(u1)*.93;return[x1*t,SV[i]+(u1-SV[i])*(.55*t+.45*t*t)]},line=(q,P)=>'M'+P.map(p=>pt(q,...p)).join('L');
 let big='',net='';for(const q of[-1,1])for(let i=0;i<SV.length;i++){big+=line(q,Array.from({length:9},(_,k)=>sv(i,k/8)));if(i<SV.length-1){const mid=t=>{const a=sv(i,t),b=sv(i+1,t*.96);return[(a[0]+b[0])/2,(a[1]+b[1])/2]};net+=line(q,Array.from({length:8},(_,k)=>mid(k/7)));for(const t of[.3,.56,.8])net+=line(q,[sv(i,t),mid(t-.05)]);for(const t of[.36,.64])net+=line(q,[mid(t+.03),sv(i+1,t)])}}
 return`<path d="M95 258V286" stroke="${DG}" stroke-width="5" stroke-linecap="round"/><path d="M${side(-1).concat(side(1).reverse()).join('L')}Z" fill="#a9d468" stroke="${DG}" stroke-width="3" stroke-linejoin="round"/><path d="${net}" fill="none" stroke="#86b548" stroke-width="1.3" stroke-linejoin="round"/><path d="${big}" fill="none" stroke="#689a35" stroke-width="2.1" stroke-linecap="round"/><path d="M95 262V48" stroke="${DG}" stroke-width="3.4" stroke-linecap="round"/>`};
const mound=`<path d="M62 244C74 232 116 232 128 244Z" fill="#dcc496" stroke="#a98548" stroke-width="2.5" stroke-linejoin="round"/>`;
const DR=[[
 `<path d="M95 240V160" stroke="${GN}" stroke-width="10" stroke-linecap="round"/><path d="M95 162C60 160 24 140 26 104C62 92 92 122 95 162C98 122 128 92 164 104C166 140 130 160 95 162Z" fill="#a9d468" stroke="${DG}" stroke-width="3"/><path d="M95 160L50 122M95 160L140 122" stroke="${DG}" stroke-width="2"/><path d="M95 156C86 136 88 118 95 106C102 118 104 136 95 156Z" fill="${GN}" stroke="${DG}" stroke-width="2"/>${mound}`,
 netLeaf(),
 `<path d="M95 30V74" stroke="${GN}" stroke-width="13" stroke-linecap="round"/><path d="M89 72C90 150 92 220 95 272C98 220 100 150 101 72Z" fill="#e9d3a2" stroke="#a98548" stroke-width="2.5"/>`+[0,1,2,3,4,5].map(i=>{const y=96+i*27,w=62-i*8;return`<path d="M92 ${y}C${92-w*.4} ${y+6} ${92-w*.8} ${y+12} ${92-w} ${y+26}M98 ${y+12}C${98+w*.4} ${y+18} ${98+w*.8} ${y+24} ${98+w} ${y+38}" stroke="#b9975a" stroke-width="3" fill="none" stroke-linecap="round"/>`}).join('')],
 [`<path d="M95 240V190" stroke="${GN}" stroke-width="10" stroke-linecap="round"/><path d="M88 200C80 140 96 90 122 54C126 110 116 160 102 200Z" fill="#a9d468" stroke="${DG}" stroke-width="3"/><path d="M96 196C96 150 106 104 119 68" stroke="${DG}" stroke-width="2" fill="none"/>${mound}`,
 `<path d="M95 36C128 90 128 200 95 280C62 200 62 90 95 36Z" fill="#a9d468" stroke="${DG}" stroke-width="3"/>`+[-3,-2,-1,0,1,2,3].map(i=>`<path d="M95 ${40+Math.abs(i)*7}C${95+i*10} 100 ${95+i*10} 206 95 ${276-Math.abs(i)*7}" stroke="${DG}" stroke-width="${i?2:2.8}" fill="none"/>`).join(''),
 `<path d="M95 30V78" stroke="${GN}" stroke-width="16" stroke-linecap="round"/>`+[-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7].map(i=>`<path d="M${95+i*1.1} 80C${95+i*5} 120 ${95+i*10} 160 ${95+i*(9.5+(i%2)*.8)} ${262-Math.abs(i)*7+(i&1)*10}" stroke="${i&1?'#b9975a':'#cda968'}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('')]];
$('lvdk').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;if(M.q&&!M.q.d){M.q.d=1;M.q.a=k;M.k=M.q.k}else{M.q=null;M.k=k}M.key=''};
$('lvdk').innerHTML=CL.map((c,i)=>`<button data-k="${i}">${c}</button>`).join('');
$('lvdq').onclick=()=>{const l=M.q,r=n=>Math.floor(Math.random()*n);let k,n,c;do{k=r(2);n=NM[k][r(4)];c=r(3)}while(l&&(l.n===n||l.c===c));M.q={k,n,c,d:0};M.k=k;M.u=k;M.op=[0,1,2].map(i=>+(i===c));M.key=''};
const step=dt=>{M.u=calm?M.k:ease(M.u,M.k,dt,7);const op=[0,1,2].map(i=>!M.q||M.q.d||M.q.c===i?1:0);M.op=M.op.map((v,i)=>calm?op[i]:ease(v,op[i],dt,6));
 const k=[M.u.toFixed(3),M.u%1===0,M.op.map(v=>v.toFixed(3)),M.q?.n,M.q?.d,M.q?.a,M.k].join();if(k===M.key)return;M.key=k;const hid=M.q&&!M.q.d;let o=card();
 PX.forEach((x,i)=>{o+=tx(x+W/2,40,TT[i],INK,20)+`<rect x="${x}" y="54" width="${W}" height="318" rx="14" fill="${i===2?'#f5ead6':'#fff'}" stroke="#b9cbd5" stroke-width="2.5"/>`+(i===0?`<path d="M${x+1} 292H${x+W-1}V358a13 13 0 0 1 -13 13H${x+14}a13 13 0 0 1 -13 -13Z" fill="#f5ead6"/><path d="M${x} 292H${x+W}" stroke="#a98548" stroke-width="3"/>`:i===2?`<path d="M${x+1.5} 114V68a12 12 0 0 1 12 -12H${x+W-14}a12 12 0 0 1 12 12V114Z" fill="#fff"/><path d="M${x} 114H${x+W}" stroke="#a98548" stroke-width="3"/>`:'');
  o+=`<g opacity="${M.op[i].toFixed(2)}"><g transform="translate(${x} 48)"><g opacity="${(1-M.u).toFixed(2)}">${DR[0][i]}</g><g opacity="${M.u.toFixed(2)}">${DR[1][i]}</g></g>`+tx(x+W/2,360,AN[i][M.k],RC,i===1?17:19)+'</g>';
  if(M.op[i]<.98)o+=`<g opacity="${(1-M.op[i]).toFixed(2)}"><rect x="${x}" y="54" width="${W}" height="318" rx="14" fill="#dfe8ec"/>`+tx(x+W/2,232,'？',GY,56)+'</g>'});
 o+=hid?tx(310,418,`${M.q.n}は、どちらのなかま？`,INK,22):tx(310,418,(M.q?M.q.n+'は ':'')+CL[M.k],GR,24);
 $('lvd1').innerHTML=o;[...$('lvdk').children].forEach((b,i)=>press(b,M.q?!!M.q.d&&i===M.q.k:i===M.k));big('lvdq',M.q?'別の問題':'問題に挑戦');
 put('lvdsay',hid?`見えているのは<b>${TT[M.q.c]}</b>だけです。上の2つのボタンから、なかまを選ぼう。`:M.q?`${M.q.a===M.q.k?'<b>正解！</b>':'<b>おしい！</b>'} ${TT[M.q.c]}が<b>${AN[M.q.c][M.q.k]}</b>なので、${M.q.n}は<b>${CL[M.q.k]}</b>です。1つの特徴が分かれば、残りの2つも分かります。`:`<b>${CL[M.k]}</b>は、子葉が<b>${AN[0][M.k]}</b>、葉脈が<b>${AN[1][M.k]}</b>、根が<b>${AN[2][M.k]}</b>です。この3つの特徴は、<b>いつもセット</b>です。`)};
animate($('lvd1'),step);
parts.monodicot={get:()=>({k:M.k}),start:d=>{M.k=d?.k??0;M.u=M.k;M.q=null;M.op=[1,1,1];M.key='';step(0)}};
}

/* ---- シダ植物とコケ植物 ---- */
{
const M={t:0,on:0,wa:false,S:[],wt:0,key:''};
const frond=(x,y,a,s)=>{let g=`<path d="M0 0C4 -60 0 -120 0 -172" stroke="#4f7a24" stroke-width="4" fill="none"/>`;for(let i=0;i<11;i++){const b=-42-i*12,w=(i<2?34+i*8:50-(i-2)*5);g+=[-1,1].map(q=>`<path d="M${q} ${b}C${q*w*.5} ${b-14} ${q*w} ${b-12} ${q*(w+3)} ${b-18}C${q*w*.8} ${b+2} ${q*w*.4} ${b+4} ${q} ${b}Z" fill="#7db648" stroke="#4f7a24" stroke-width="1.4"/>`).join('')}return`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${g}</g>`};
const moss=(x,h,cap)=>{let g=`<path d="M${x} 318V${318-h}" stroke="#4f7a24" stroke-width="4"/>`;for(let y=0;y<h;y+=11)g+=`<path d="M${x-17} ${318-y-13}Q${x-6} ${318-y-7} ${x} ${318-y}Q${x+6} ${318-y-7} ${x+17} ${318-y-13}" stroke="#6fa83c" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;if(cap)g+=`<path d="M${x} ${318-h}C${x+3} ${270-h} ${x-2} ${250-h} ${x+2} ${236-h}" stroke="#b5622f" stroke-width="3" fill="none"/><ellipse cx="${x+3}" cy="${228-h}" rx="8" ry="13" fill="#d99a45" stroke="#7a4a1c" stroke-width="2.5"/>`;g+=[-8,-2,5].map(d=>`<path d="M${x+d*.3} 318q${d} 10 ${d*1.3} 20" stroke="#a98548" stroke-width="1.8" fill="none"/>`).join('');return g};
const SP=[[70,170],[110,130],[150,160],[172,190],[95,210]],CP=[[386,152],[446,132]];
$('lvego').onclick=()=>{M.on=1;M.t=0;M.wa=false;M.S=[];for(let i=0;i<(calm?30:80);i++){const L=i%2?SP:CP,p=L[Math.floor(Math.random()*L.length)];M.S.push({x:p[0]+(Math.random()-.5)*(i%2?40:10),y:p[1]+(Math.random()-.5)*20,vx:(Math.random()-.5)*110,vy:-30-Math.random()*70,l:i%2?[16,296]:[324,604],d:Math.random()*.6})}M.key=''};
$('lvew').onclick=()=>{M.wa=!M.wa;M.wt=0;M.S=[];M.on=0;M.key=''};
const path=[[[60,390],[84,352],[118,346],[126,300],[116,240],[104,180]],[[190,392],[170,354],[140,346],[142,300],[160,240],[178,190]]];
const along=(P,t)=>{const n=P.length-1,i=Math.min(n-1,Math.floor(t*n)),f=t*n-i;return[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f]};
const drop=(x,y,o=1)=>`<path d="M${f1(x)} ${f1(y-9)}C${f1(x+8)} ${f1(y+1)} ${f1(x+5)} ${f1(y+7)} ${f1(x)} ${f1(y+7)}C${f1(x-5)} ${f1(y+7)} ${f1(x-8)} ${f1(y+1)} ${f1(x)} ${f1(y-9)}Z" fill="#3d95d6" stroke="#fff" stroke-width="1.5" opacity="${o.toFixed(2)}"/>`;
const STAT=`<rect x="10" y="44" width="292" height="396" rx="14" fill="#fff"/><rect x="318" y="44" width="292" height="396" rx="14" fill="#fff"/><path d="M10 318H302V426a14 14 0 0 1 -14 14H24a14 14 0 0 1 -14 -14ZM318 318H610V426a14 14 0 0 1 -14 14H332a14 14 0 0 1 -14 -14Z" fill="#ecdcbd"/><path d="M10 318H302M318 318H610" stroke="#a98548" stroke-width="3"/>`
 +[[70,350,-14],[96,352,-8],[126,354,0],[160,354,8],[190,350,14]].map(([x,y,d])=>`<path d="M${x} ${y}q${d*.4} 20 ${d*1.6} 44M${x} ${y+4}q${-d*.4-5} 14 ${d-12} 30" stroke="#a98548" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('')+`<path d="M52 350C90 338 160 340 212 350" stroke="#5b3a20" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M52 350C90 338 160 340 212 350" stroke="#a5743f" stroke-width="12" fill="none" stroke-linecap="round"/>`+frond(112,344,-20,1.02)+frond(154,344,9,1.05)+moss(362,62)+moss(384,82,1)+moss(414,56)+moss(444,100,1)+moss(474,64)+moss(504,74);
const inset=(x,y,s,g)=>`<circle cx="${x}" cy="${y}" r="46" fill="#fffbe6" stroke="${INK}" stroke-width="3.5"/>${g}`+tx(x,y+68,s,RC,15);
const step=dt=>{if(M.on){M.t+=dt;for(const p of M.S){if(M.t<p.d)continue;p.vy+=70*dt;p.vx*=1-dt*.9;p.vy=Math.min(p.vy,46);p.x=clamp(p.x+p.vx*dt,...p.l);p.y=Math.min(316,p.y+p.vy*dt)}if(M.t>7)M.on=0}
 if(M.wa)M.wt+=calm?0:dt;const k=[M.on,M.on?M.t:0,M.wa,M.wa?M.wt:0].join();if(k===M.key)return;M.key=k;const op=M.t>.2?1:0;
 let o=card()+tx(156,32,'シダ植物（イヌワラビ）',INK,17)+tx(464,32,'コケ植物（スギゴケ）',INK,17)+STAT;
 if(!M.wa){o+=lead(66,226,40,280,'葉',GR,'end',17).replace('x="34.0"','x="40"')+lead(204,349,232,338,'',INK)+tx(236,348,'茎',GR,17,'start')+tx(236,366,'（地下茎）',GR,13,'start')+lead(176,392,228,406,'根',GR,'start',17)+lead(444,332,470,368,'仮根',GR,'start',17)+tx(464,410,'根・茎・葉の区別がない',INK,16);
  o+=inset(250,102,'胞子のう',`<path d="M224 ${128}Q250 60 276 128" fill="none" stroke="#7db648" stroke-width="7"/>${[[232,108],[250,92],[268,108],[250,118]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="10" ry="9" fill="#c98a4a" stroke="#6b4326" stroke-width="2"/>${op?`<path d="M2 0L11 -7V7Z" fill="#fffbe6"/>`:''}</g>`).join('')}`)+tx(250,188,'葉の裏にある',GY,13);
  o+=inset(556,102,'胞子のう',`<path d="M556 148V122" stroke="#b5622f" stroke-width="5"/><path d="M540 96C540 80 572 80 572 96V112C572 126 540 126 540 112Z" fill="#d99a45" stroke="#7a4a1c" stroke-width="2.5"/>${op?`<path d="M538 88l-8 -14M574 88l8 -14" stroke="#7a4a1c" stroke-width="4" stroke-linecap="round"/>`:`<path d="M538 94C540 72 572 72 574 94Z" fill="#b5622f" stroke="#7a4a1c" stroke-width="2.5"/>`}`)+tx(556,188,'雌株の先にある',GY,13)}
 else{for(let i=0;i<10;i++){const t=((M.wt*.22+i/5)%1),[x,y]=along(path[i%2],calm?i/10:t);o+=drop(x,y)}for(let i=0;i<18;i++){const t=((M.wt*.6+i*.37)%1),x=356+i*9.4,y0=60+i*13%40,y1=250+(i*29)%60;o+=calm?drop(x,y1):drop(x,y0+(y1-y0)*Math.min(1,t*1.4),t>.75?(1-t)*4:1)}o+=tx(156,426,'根から水をとり入れる',BL,17)+tx(464,426,'体の表面からとり入れる',BL,17)}
 if(M.on||M.S.length)o+=M.S.map(p=>`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="2.8" fill="#8a5a1c"/>`).join('');
 $('lve1').innerHTML=o;press($('lvew'),M.wa);
 put('lvesay',M.wa?'シダ植物は、<b>根</b>から水をとり入れ、茎を通して葉まで運びます。コケ植物には根がなく、<b>体の表面全体</b>から水をとり入れます。<b>仮根</b>は、体を地面に固定する役目です。':M.S.length?'<b>胞子のう</b>がはじけて、中の<b>胞子</b>が飛び散りました。胞子は、しめった所に落ちると発芽して育ちます。シダ植物もコケ植物も、<b>種子をつくらず、胞子でふえます</b>。':'どちらも花がさかず、種子をつくりません。ちがいは体のつくりです。シダ植物は<b>根・茎・葉の区別があり</b>、コケ植物は<b>区別がありません</b>。')};
animate($('lve1'),step);
parts.fern={get:()=>({wa:M.wa}),start:d=>{M.wa=d?.wa??false;M.on=0;M.t=0;M.S=[];M.wt=0;M.key='';step(0)}};
}

/* ---- 分かれ道の図で分類する（植物・動物で共通） ----
   N：分かれ道 {名前:[x, y, 幅, 表示, 質問, [[進む先, ボタンの文字],…]]}　L：生物 [名前, 行き先, {質問のある所:しらべた結果}, 終わりの説明] */
const keyTree=(tab,pr,N,L,root,cb,intro)=>{
 const M={n:0,at:root,x:0,y:0,d:false,hint:'',msg:'',got:{},ord:[],sh:0,key:''},up={};for(const k in N)(N[k][5]||[]).forEach(([c])=>up[c]=k);
 const chain=k=>{const a=[k];while(up[k])a.unshift(k=up[k]);return a},it=()=>L[M.ord[M.n]],home=()=>{M.x=N[M.at][0];M.y=N[M.at][1]};
 const mix=()=>{const a=L.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const ans=c=>{if(!N[M.at][5])return;if(chain(it()[1]).includes(c)){M.at=c;M.hint='';M.msg='';if(!N[c][5])(M.got[c]??=[]).push(it()[0])}else{M.sh=.5;M.msg=`「<b>${N[c][3]}</b>」には入りません。`;M.hint=it()[2][M.at]}M.key=''};
 $(pr+'a').onclick=e=>{const b=e.target.closest('button');if(b)ans(b.dataset.k)};
 $(pr+'f').onclick=()=>{M.hint=it()[2][M.at]||'';M.msg='';M.key=''};
 $(pr+'n').onclick=()=>{M.n++;if(M.n>=L.length){M.n=0;M.ord=mix();M.got={}}M.at=root;M.hint=M.msg='';home();M.key=''};
 $(pr+'1').innerHTML=`<g></g><circle id="${pr}h" r="34" fill="transparent" class="grab"/>`;
 dragOn(pr+'1',pr+'h',p=>{if(M.d){M.x=clamp(p.x,20,600);M.y=clamp(p.y,20,430)}},()=>{if(N[M.at][5])M.d=true},()=>{if(!M.d)return;M.d=false;const c=near(N[M.at][5].map(([k])=>({k,x:N[k][0],y:N[k][1]})),M);if(Math.hypot(c.x-M.x,c.y-M.y)<58)ans(c.k);M.key=''});
 const step=dt=>{const e=calm?1:1-Math.exp(-dt*7),T=N[M.at];if(!M.d){M.x+=(T[0]-M.x)*e;M.y+=(T[1]-M.y)*e;if(Math.abs(T[0]-M.x)+Math.abs(T[1]-M.y)<.1){M.x=T[0];M.y=T[1]}}M.sh=Math.max(0,M.sh-dt);
  const k=[M.ord[M.n],M.at,f1(M.x),f1(M.y),M.d,M.sh,M.hint,M.msg].join();if(k===M.key)return;M.key=k;
  const I=it(),way=chain(M.at),kids=(T[5]||[]).map(a=>a[0]),end=!T[5];let o=card();
  for(const c of Object.keys(up).sort((a,b)=>way.includes(a)-way.includes(b))){const a=N[up[c]],b=N[c],on=way.includes(c);o+=`<path d="M${a[0]} ${a[1]+17}V${(a[1]+b[1])/2}H${b[0]}V${b[1]-17}" fill="none" stroke="${on?GR:'#b9cbd5'}" stroke-width="${on?6:3}" stroke-linejoin="round"/>`}
  for(const c in N){const[x,y,w,t]=N[c],on=way.includes(c),kd=kids.includes(c),g=M.got[c];o+=`<rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="10" fill="${on?'#dff0b4':kd?'#fff8d6':'#fff'}" stroke="${on?GR:kd?'#e0a81c':'#b9cbd5'}" stroke-width="${on||kd?3:2}"/><text x="${x}" y="${y+5.5}" text-anchor="middle" style="font-size:${w<66||t.length>6?13:15}px;font-weight:900;fill:${INK}">${t}</text>`;
   if(!N[c][5]&&g)o+=`<circle cx="${x+w/2-3}" cy="${y-16}" r="10" fill="${GR}"/><text x="${x+w/2-3}" y="${y-11.5}" text-anchor="middle" style="font-size:13px;font-weight:900;fill:#fff">${g.length}</text>`}
  const[cx,cy,cw,ch]=cb;o+=`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="#fff" stroke="#b9cbd5" stroke-width="2.5"/>`+icon(I[0],cx+72,cy+ch/2-10,1.45)+tx(cx+72,cy+ch-14,I[0],INK,17)+tx(cx+cw/2+66,cy+36,end?'分類できた！':'このなかまは？',end?GR:INK,17)+tx(cx+cw/2+66,cy+66,end?T[3]:N[M.at][3]+' のうち…',end?RC:GY,end?21:N[M.at][3].length>6?12:15)+tx(cx+cw/2+66,cy+ch-14,`${M.n+1} / ${L.length}`,GY,14);
  const sx=M.x+(M.sh>0?Math.sin(M.sh*50)*6:0);if(!end||!M.d)o+=`<g transform="translate(${f1(sx)} ${f1(M.y+(M.d?0:-42))})"><circle r="${M.d?33:25}" fill="#fff" stroke="${RC}" stroke-width="3.5"/><g transform="scale(${M.d?.74:.54})">${IC[I[0]]}</g></g>`;
  $(pr+'1').firstChild.innerHTML=o;const H=$(pr+'h');H.setAttribute('cx',f1(M.x));H.setAttribute('cy',f1(M.y-42));H.style.display=end?'none':'';
  put(pr+'q',end?'<b>分類できました</b>':`<b>${T[4]}</b>`);put(pr+'a',(T[5]||[]).map(([c,t])=>`<button data-k="${c}">${t}</button>`).join(''));$(pr+'f').disabled=end;big(pr+'n',end?(M.n===L.length-1?'もう一度はじめから':'次の生物'):'別の生物にする');$(pr+'n').classList.toggle('main',end);
  put(pr+'say',end?`${I[0]}は、<b>${T[3]==='その他'?'その他の無脊椎動物':T[3]}</b>です。${I[3]||''}`:(M.msg||M.hint)?`${M.msg} ${M.hint?'しらべた結果：'+M.hint:''}`:intro)};
 animate($(pr+'1'),step);
 parts[tab]={get:()=>({z:0}),start:()=>{M.ord=mix();M.n=0;M.at=root;M.got={};M.hint=M.msg='';M.d=false;M.sh=0;home();M.key='';step(0)}};
};

/* ---- 植物の分類 ---- */
{
const N={r:[340,74,86,'植物','種子をつくる？',[['se','種子をつくる'],['sp','種子をつくらない']]],se:[210,146,104,'種子植物','胚珠は、子房の中にある？',[['an','子房の中にある'],['gy','むき出し']]],sp:[490,146,150,'種子をつくらない','根・茎・葉の区別は？',[['fe','区別がある'],['mo','区別がない']]],an:[140,226,104,'被子植物','子葉は何枚？',[['di','2枚'],['mn','1枚']]],gy:[290,226,104,'裸子植物'],fe:[430,226,104,'シダ植物'],mo:[552,226,104,'コケ植物'],di:[110,316,104,'双子葉類','花弁はどうなっている？',[['ri','1枚ずつはなれている'],['go','1つにくっついている']]],mn:[236,316,104,'単子葉類'],ri:[62,410,104,'離弁花類'],go:[180,410,104,'合弁花類']};
const F=(a,b,c)=>({r:'花がさき、<b>種子をつくります</b>。',se:'胚珠は<b>子房に包まれて</b>います。',an:`子葉は<b>${a}</b>です。`,di:b,...c}),R=n=>F('2枚',`花弁${n}は、<b>1枚ずつはなれて</b>います。`),G=F('2枚','花弁は、もとで<b>1つにくっついて</b>います。'),O=F('1枚'),Y={r:'花がさき、<b>種子をつくります</b>。',se:'子房がなく、胚珠は<b>むき出し</b>です。'},S={r:'花はさかず、<b>胞子</b>でふえます。',sp:'根・茎・葉の<b>区別があります</b>。'},K={r:'花はさかず、<b>胞子</b>でふえます。',sp:'根・茎・葉の<b>区別がありません</b>。'};
keyTree('plantkey','lvk',N,[['アブラナ','ri',R('4枚')],['サクラ','ri',R('5枚')],['エンドウ','ri',R('5枚')],['ツツジ','go',G],['アサガオ','go',G],['タンポポ','go',G,'1つの花に見えるのは、小さな花の集まりです。小さな花の1つ1つが、合弁花です。'],['イネ','mn',O],['ユリ','mn',O],['トウモロコシ','mn',O],['マツ','gy',Y],['イチョウ','gy',Y,'ギンナンは、果実ではなく種子です。'],['スギ','gy',Y],['イヌワラビ','fe',S],['ゼンマイ','fe',S],['ゼニゴケ','mo',K],['スギゴケ','mo',K]],'r',[312,280,296,156],'赤い丸の植物を、黄色いわくのどちらかへ指で動かそう。ボタンでも進めます。迷ったら「しらべる」を押そう。');
}

/* ---- 脊椎動物の5グループ ---- */
{
const G=[['魚類','メダカ'],['両生類','カエル'],['は虫類','カメ'],['鳥類','ツバメ'],['哺乳類','ネコ']],H=['呼吸','体の表面','子のうまれ方'];
const V=[['えら','うろこ','卵生|水中・殻がない'],['子：えらと皮ふ|親：肺と皮ふ','しめった皮ふ','卵生|水中・殻がない'],['肺','うろこ','卵生|陸上・殻がある'],['肺','羽毛','卵生|陸上・殻がある'],['肺','毛','胎生']];
const CX=[222,366,510],CW=138,RY=i=>86+i*62,HX=310,HY=413,M={f:[],q:[],x:HX,y:HY,d:false,bad:'',sh:0,last:null,key:''};
const cardT=(x,y,s,f,c,w=CW-10)=>{const[a,b]=s.split('|');return`<rect x="${f1(x-w/2)}" y="${f1(y-25)}" width="${w}" height="50" rx="10" fill="${f}" stroke="${c}" stroke-width="2.5"/>`+(b?`<text x="${f1(x)}" y="${f1(y-3)}" text-anchor="middle" style="font-size:14px;font-weight:900;fill:${INK}">${a}</text><text x="${f1(x)}" y="${f1(y+16)}" text-anchor="middle" style="font-size:13px;font-weight:900;fill:${INK}">${b}</text>`:`<text x="${f1(x)}" y="${f1(y+6)}" text-anchor="middle" style="font-size:17px;font-weight:900;fill:${INK}">${a}</text>`)};
const cur=()=>M.q[0],val=()=>V[cur()[0]][cur()[1]];
const deal=()=>{M.q=[];for(let j=0;j<3;j++){const a=[0,1,2,3,4];for(let i=4;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}a.forEach(i=>M.q.push([i,j]))}M.f=G.map(()=>[0,0,0]);M.x=HX;M.y=HY;M.d=false;M.bad='';M.sh=0;M.last=null;M.key=''};
const place=r=>{const[i,j]=cur();M.f[r][j]=1;M.last=[r,j];M.bad='';if(r!==i){const o=M.q.findIndex(q=>q[0]===r&&q[1]===j);M.q[o]=[i,j]}M.q.shift();M.x=HX;M.y=HY;M.key=''};
$('lvv1').innerHTML='<g></g><rect id="lvvh" width="138" height="58" fill="transparent" class="grab"/>';
dragOn('lvv1','lvvh',p=>{if(M.d){M.x=clamp(p.x,70,550);M.y=clamp(p.y,30,425)}},()=>{if(M.q.length)M.d=true},()=>{if(!M.d)return;M.d=false;M.key='';if(M.y>RY(4)+34)return;const r=clamp(Math.round((M.y-86)/62),0,4),j=cur()[1];if(M.f[r][j]||Math.abs(M.x-CX[j])>95){M.bad=M.f[r][j]?'そこには、もうカードがあります。':`<b>${H[j]}</b>の列に置こう。`;return}if(V[r][j]===val())place(r);else{M.bad=`<b>${G[r][0]}</b>（${G[r][1]}）には当てはまりません。`;M.sh=.5}});
$('lvvgo').onclick=()=>{if(M.q.length)place(cur()[0])};
$('lvvall').onclick=()=>{if(M.q.length){M.f=G.map(()=>[1,1,1]);M.q=[];M.bad='';M.last=null;M.key=''}else deal()};
const TIP=[['水中で生活する動物は、えらで呼吸します。','カエルは、子（オタマジャクシ）と親で、呼吸のしかたが変わります。','カメは水の中にいても、肺で呼吸します。','鳥類は、肺で呼吸します。','哺乳類は、肺で呼吸します。'],['魚類は、うろこでおおわれています。','両生類は、皮ふがいつもしめっています。','は虫類のうろこやこうらは、体を乾燥から守ります。','鳥類は、羽毛でおおわれています。','哺乳類は、毛でおおわれています。'],['水中にうむので、卵に殻がありません。','水中にうむので、卵に殻がありません。寒天のようなもので包まれています。','陸上にうむので、殻が卵を乾燥から守ります。','陸上にうむので、殻が卵を乾燥から守ります。','母親の体内である程度育ってから、うまれます。これを胎生といいます。']];
const step=dt=>{const e=calm?1:1-Math.exp(-dt*10);if(!M.d){M.x+=(HX-M.x)*e;M.y+=(HY-M.y)*e;if(Math.abs(HX-M.x)+Math.abs(HY-M.y)<.1){M.x=HX;M.y=HY}}M.sh=Math.max(0,M.sh-dt);
 const k=[M.q.length,M.q[0],f1(M.x),f1(M.y),M.d,M.bad,M.sh].join();if(k===M.key)return;M.key=k;const j=M.q.length?cur()[1]:-1;let o=card();
 H.forEach((h,c)=>{o+=(c===j?`<rect x="${CX[c]-CW/2-2}" y="12" width="${CW+4}" height="${RY(4)+24}" rx="12" fill="#fff8d6" stroke="#e0a81c" stroke-width="2.5"/>`:'')+tx(CX[c],38,h,c===j?'#a8700c':INK,16)});
 G.forEach((g,r)=>{const y=RY(r);o+=(r?`<path d="M12 ${y-31}H608" stroke="#c9d6dc" stroke-width="1.5"/>`:'')+icon(g[1],48,y,.86)+tx(114,y+6,g[0],INK,16);CX.forEach((x,c)=>{o+=M.f[r][c]?cardT(x,y,V[r][c],M.last&&M.last[0]===r&&M.last[1]===c?'#dff0b4':'#fff','#8fb04a'):`<rect x="${x-CW/2+5}" y="${y-25}" width="${CW-10}" height="50" rx="10" fill="#fff" fill-opacity=".5" stroke="#a9bac3" stroke-width="2" stroke-dasharray="6 6"/>`})});
 if(M.q.length)o+=(M.d?'':tx(128,419,'カード →',GY,16))+cardT(M.x+(M.sh>0?Math.sin(M.sh*50)*6:0),M.y,val(),'#ffe99a',RC)+tx(560,419,`残り${M.q.length}枚`,GY,15);else o+=tx(310,419,'完成！',GR,22);
 $('lvv1').firstChild.innerHTML=o;const h=$('lvvh');h.setAttribute('x',f1(M.x-69));h.setAttribute('y',f1(M.y-29));h.style.display=M.q.length?'':'none';
 $('lvvgo').disabled=!M.q.length;big('lvvall',M.q.length?'答えを全部見る':'もう一度挑戦');
 put('lvvsay',M.bad||(!M.q.length?'水中に卵をうむ魚類・両生類の卵には<b>殻がなく</b>、陸上にうむは虫類・鳥類の卵には<b>殻があります</b>。<b>胎生</b>は哺乳類だけです。':M.last?`<b>そのとおり！</b> ${TIP[M.last[1]][M.last[0]]}`:'<b>背骨がある動物</b>を<b>脊椎動物</b>といい、5つのグループに分けられます。下のカードを、当てはまる動物の行へ動かそう。'))};
animate($('lvv1'),step);
parts.vertebrate={get:()=>({z:0}),start:()=>{deal();step(0)}};
}

/* ---- 動物の分類 ---- */
{
const N={r:[330,74,86,'動物','背骨がある？',[['v','背骨がある'],['n','背骨がない']]],v:[172,146,104,'脊椎動物','5つのグループのどれ？',[['v1','魚類'],['v2','両生類'],['v3','は虫類'],['v4','鳥類'],['v5','哺乳類']]],n:[490,146,120,'無脊椎動物','外骨格（かたい殻）と、体やあしに節がある？',[['a','外骨格と節がある'],['x','外骨格がない']]],v1:[40,236,60,'魚類'],v2:[106,236,60,'両生類'],v3:[172,236,60,'は虫類'],v4:[238,236,60,'鳥類'],v5:[304,236,60,'哺乳類'],a:[406,236,100,'節足動物'],x:[548,236,116,'外骨格がない','内臓が外とう膜に包まれている？',[['m','外とう膜がある'],['o','外とう膜がない']]],m:[466,326,100,'軟体動物'],o:[580,326,64,'その他']};
const B='体の中に、<b>背骨があります</b>。',Z='体の中に、<b>背骨がありません</b>。',v=s=>({r:B,v:s}),a={r:Z,n:'体の外側が<b>外骨格</b>でおおわれ、体やあしに<b>節</b>があります。'},s=t=>({r:Z,n:'<b>外骨格はありません</b>。'+(t==='c'?'（貝殻は外骨格とはちがい、体に節もありません。）':''),x:t==='o'?'<b>外とう膜はありません</b>。':'内臓が<b>外とう膜</b>に包まれています。'});
keyTree('animalkey','lva',N,[['メダカ','v1',v('えらで呼吸し、うろこがあります。水中に卵をうみます。')],['カエル','v2',v('子はえらと皮ふ、親は肺と皮ふで呼吸します。')],['イモリ','v2',v('皮ふがしめっていて、水中に殻のない卵をうみます。'),'名前が似ているヤモリは、は虫類です。'],['ヤモリ','v3',v('うろこでおおわれ、陸上に殻のある卵をうみます。'),'名前が似ているイモリは、両生類です。'],['カメ','v3',v('肺で呼吸し、うろこやこうらがあります。陸上に殻のある卵をうみます。')],['ツバメ','v4',v('羽毛でおおわれ、殻のある卵をうみます。')],['ペンギン','v4',v('羽毛でおおわれ、殻のある卵をうみます。'),'飛べませんが、つばさと羽毛があります。'],['ネコ','v5',v('毛でおおわれ、胎生です。')],['クジラ','v5',v('肺で呼吸し、胎生です。子は乳で育ちます。'),'海にすんでいますが、魚類ではありません。'],['コウモリ','v5',v('毛でおおわれ、胎生です。子は乳で育ちます。'),'空を飛びますが、鳥類ではありません。'],['バッタ','a',a,'節足動物の中の<b>昆虫類</b>です。体は頭部・胸部・腹部に分かれ、あしは3対（6本）です。'],['ザリガニ','a',a,'節足動物の中の<b>甲殻類</b>です。エビやカニも同じなかまです。'],['クモ','a',a,'体は<b>頭胸部</b>と<b>腹部</b>の2つに分かれ、4対（8本）のあしは頭胸部から出ています。昆虫類ではありません。'],['イカ','m',s('m'),'タコや貝も同じなかまです。'],['アサリ','m',s('c'),'貝殻をもちますが、イカやタコと同じなかまです。'],['ミミズ','o',s('o'),'体に節はありますが、外骨格はありません。'],['クラゲ','o',s('o')]],'r',[12,280,370,156],'赤い丸の動物を、黄色いわくのどれかへ指で動かそう。ボタンでも進めます。迷ったら「しらべる」を押そう。');
}
}
