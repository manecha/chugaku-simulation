// 数学：一次関数  y = ax + b
{
const U=36,C=270,px=x=>C+x*U,py=y=>C-y*U,R=7;
const S={b0:null,T:[[-1,-3],[2,3]],ok:false,side:2};
// 分数の表示（0.5 きざみ用）
const num=v=>{const s=v<0?'−':'',m=Math.abs(v);return Number.isInteger(m)?s+m:`${s}<span class="fr"><i>${m*2}</i><i>2</i></span>`};
const eq=(a,b)=>{const t=a===0?'':`<span class="co">${a===1?'':a===-1?'−':num(a)}</span><i class="v">x</i>`;
 return`<i class="v">y</i> = ${t}${b===0&&t?'':t?(b>0?' + ':' − ')+Math.abs(b):num(b)}`};
const A=()=>+$('la').value,B=()=>+$('lb').value;
const seg=(a,b,c,w,x='')=>`<line x1="${px(-R)}" y1="${py(-a*R+b)}" x2="${px(R)}" y2="${py(a*R+b)}" stroke="${c}" stroke-width="${w}" ${x}/>`;
// グラフ。a,b は表示中の値（目標の値へなめらかに近づく）
function graph(a,b){let g='';const ta=A();
 for(let n=-7;n<=7;n++)g+=`<path d="M${px(n)} ${py(R)}V${py(-R)}M${px(-R)} ${py(n)}H${px(R)}" stroke="var(--line)" stroke-width="${n?1:0}" opacity=".7"/>`;
 g+=`<path d="M${px(-R)} ${py(0)}H${px(R)}M${px(0)} ${py(R)}V${py(-R)}" stroke="var(--ink)" stroke-width="2.5"/>`;
 for(const n of[-6,-4,-2,2,4,6])g+=`<text class="halo" x="${px(n)}" y="${py(0)+21}" text-anchor="middle" style="font-size:14px">${n<0?'−'+-n:n}</text><text class="halo" x="${px(0)-9}" y="${py(n)+5}" text-anchor="end" style="font-size:14px">${n<0?'−'+-n:n}</text>`;
 g+=`<text class="halo" x="${px(0)-9}" y="${py(0)+20}" text-anchor="end" style="font-size:14px">O</text><text x="${px(R)-6}" y="${py(0)-10}" text-anchor="end" font-style="italic">x</text><text x="${px(0)+10}" y="${py(R)+16}" font-style="italic">y</text>`;
 if(S.b0)g+=seg(...S.b0,'var(--sub)',3,'stroke-dasharray="4 8"');
 // 傾きの三角形：x が 2 増えたときの y の増加量
 if(!S.drag)S.side=Math.abs(2*ta+B())<=6.5?2:-2;
 const s=S.side,x0=Math.min(0,s),x1=x0+2,y0=a*x0+b,y1=a*x1+b;
 g+=`<path d="M${px(x0)} ${py(y0)}H${px(x1)}" stroke="var(--a)" stroke-width="5"/><path d="M${px(x1)} ${py(y0)}V${py(y1)}" stroke="var(--b)" stroke-width="5"/>`;
 g+=seg(a,b,'var(--s2)',5);
 g+=`<text class="halo" x="${px(x0+1)}" y="${py(y0)+(a>=0?25:-12)}" text-anchor="middle" style="fill:var(--a)">+2</text>`;
 if(ta)g+=`<text class="halo" x="${px(x1)+10}" y="${py((y0+y1)/2)+6}" style="fill:var(--b)">${ta>0?'+':'−'}${Math.abs(2*ta)}</text>`;
 const P=hit();
 S.T.forEach((p,n)=>{const l=p[0]>=4||(p[0]<0&&p[0]>-4);g+=`<circle cx="${px(p[0])}" cy="${py(p[1])}" r="10" fill="${P[n]?'var(--f)':'var(--bg)'}" stroke="var(--n)" stroke-width="4"/><text class="halo" x="${px(p[0])+(l?-16:16)}" y="${py(p[1])+6}" text-anchor="${l?'end':'start'}" style="fill:light-dark(#b81a30,#ff8a97)">(${p.map(v=>v<0?'−'+-v:v).join(', ')})</text>`});
 $('lg').innerHTML=g;
 const set=(e,x,y)=>{e.setAttribute('cx',px(x));e.setAttribute('cy',py(y))};
 set($('hb'),0,b);set($('hbv'),0,b);set($('ha'),s,a*s+b);set($('hav'),s,a*s+b);
}
const hit=()=>S.T.map(p=>A()*p[0]+B()===p[1]);
function draw(){
 const a=A(),b=B(),P=hit();S.dirty=true;
 $('lao').innerHTML=num(a);$('lbo').innerHTML=num(b);$('leq').innerHTML=eq(a,b);
 const xs=[-2,-1,0,1,2,3];
 $('ltb').innerHTML=[['x',xs.map(num)],['y',xs.map(x=>num(a*x+b))]].map(([h,r])=>`<tr><th><i class="v">${h}</i></th>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
 $('lsay').innerHTML=`<span><i class="v">x</i>が2増えると、<i class="v">y</i>は<b>${num(2*a)}</b>増えます。</span><span>変化の割合：${num(2*a)} ÷ 2 ＝ <b>${num(a)}</b></span><span>これが<b>傾き</b>。${a===0?'0なので水平です。':a>0?'正なので右上がり。':'負なので右下がり。'}</span>`;
 $('lms').innerHTML=P[0]&&P[1]?`<b>ぴったり！</b> 式は ${eq(a,b)}`:P[0]||P[1]?'1つの点を通りました。あと1つ！':'赤い2点を通るように、直線を動かそう。';
}
for(const i of['la','lb'])$(i).oninput=draw;
$('lkeep').onclick=()=>{S.b0=S.b0?null:[A(),B()];$('lkeep').textContent=S.b0?'残した直線を消す':'今の直線を残して比べる';draw()};
$('lnew').onclick=()=>{let a,b,T;const r=(m,n)=>m+Math.floor(Math.random()*(n-m+1));
 do{a=r(-6,6)/2;b=r(-4,4);const xs=[-5,-4,-3,-2,-1,1,2,3,4,5].filter(x=>Number.isInteger(a*x+b)&&Math.abs(a*x+b)<=6);
  T=xs.length>1?[xs[0],xs.at(-1)].map(x=>[x,a*x+b]):null}while(!a||!T||T[1][0]-T[0][0]<2||(a===A()&&b===B()));
 S.T=T;draw()};
// 指やマウスで丸を動かす
for(const k of['ha','hb']){const e=$(k);
 e.onpointerdown=v=>{e.setPointerCapture(v.pointerId);S.drag=k;v.preventDefault()};
 e.onpointermove=v=>{if(S.drag!==k)return;const r=$('ls').getBoundingClientRect(),y=(C-(v.clientY-r.top)*540/r.height)/U;
  if(k==='hb')$('lb').value=Math.round(y);else $('la').value=Math.round((y-B())/S.side*2)/2;draw()};
 e.onpointerup=e.onpointercancel=()=>{S.drag=null;draw()}}
const to=(a,b,T)=>()=>{$('la').value=a;$('lb').value=b;if(T)S.T=T;draw();goto('s-line')};
quiz('lq',[
['一次関数 <i class="v">y</i> = 3<i class="v">x</i> − 2 の変化の割合は？',['−2','3','1'],1,'一次関数の変化の割合は一定で、<i class="v">x</i>の係数と同じです。',to(3,-2)],
[`一次関数 ${eq(-.5,3)} で、<i class="v">x</i>の増加量が4のとき、<i class="v">y</i>の増加量は？`,['−2','2','1'],0,`<i class="v">y</i>の増加量 = 変化の割合 × <i class="v">x</i>の増加量 = ${num(-.5)} × 4 = −2`,to(-.5,3)],
['直線 <i class="v">y</i> = 2<i class="v">x</i> + 1 に平行で、点(0, −3)を通る直線の式は？',['<i class="v">y</i> = −3<i class="v">x</i> + 1','<i class="v">y</i> = −2<i class="v">x</i> − 3','<i class="v">y</i> = 2<i class="v">x</i> − 3'],2,'平行な直線は傾きが等しいので、傾きは2です。切片は−3です。',()=>{S.b0=[2,1];$('lkeep').textContent='残した直線を消す';to(2,-3)()}],
['2点(1, 1)、(3, 5)を通る直線の式は？',['<i class="v">y</i> = 2<i class="v">x</i> − 1','<i class="v">y</i> = 2<i class="v">x</i> + 1','<i class="v">y</i> = 4<i class="v">x</i> − 3'],0,'傾きは (5 − 1) ÷ (3 − 1) = 2。<i class="v">y</i> = 2<i class="v">x</i> + <i class="v">b</i> に(1, 1)を代入すると、<i class="v">b</i> = −1 です。',to(2,-1,[[1,1],[3,5]])],
['<i class="v">y</i> = −<i class="v">x</i> + 4 で、<i class="v">x</i>の変域が 1 ≦ <i class="v">x</i> ≦ 3 のとき、<i class="v">y</i>の変域は？',['−1 ≦ <i class="v">y</i> ≦ 3','1 ≦ <i class="v">y</i> ≦ 3','5 ≦ <i class="v">y</i> ≦ 7'],1,'<i class="v">x</i> = 1 のとき <i class="v">y</i> = 3、<i class="v">x</i> = 3 のとき <i class="v">y</i> = 1。右下がりなので、大小が入れかわります。',to(-1,4,[[1,3],[3,1]])]]);
let sa=null,sb;
animate($('ls'),dt=>{if(sa===A()&&sb===B()&&!S.dirty)return;S.dirty=false;sa=calm?A():ease(sa,A(),dt,20);sb=calm?B():ease(sb,B(),dt,20);graph(sa,sb)});
parts.linear={get:()=>({a:A(),b:B(),T:S.T,b0:S.b0}),start:d=>{if(d){$('la').value=d.a;$('lb').value=d.b;S.T=d.T;S.b0=d.b0;$('lkeep').textContent=d.b0?'残した直線を消す':'今の直線を残して比べる'}sa=A();sb=B();draw();graph(sa,sb)}};
}
