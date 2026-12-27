// どの単元でも使う部品
// 単元ごとのページ（/pythagorean-theorem/ など）では SOLO に単元の id が入る。そのページにない単元の部品には、画面に出ない仮の要素を返す
const SOLO=document.documentElement.dataset.solo,ghost={},limbo=document.createElement('section');
const mkGhost=()=>{const g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.getContext=t=>document.createElement('canvas').getContext(t);limbo.append(g);return g};
const $=i=>document.getElementById(i)||(SOLO&&i!=='tally'?ghost[i]??=mkGhost():null),all=s=>[...document.querySelectorAll(s)];
// 動いている間、同じ文字を毎コマ書き直すページが多いので、前と同じ文字なら何もしない（画面が軽くなる。ふりがなも付け直さずにすむ）
{const P=Node.prototype,d=Object.getOwnPropertyDescriptor(P,'textContent');Object.defineProperty(Element.prototype,'textContent',{configurable:true,enumerable:true,get(){return d.get.call(this)},
 set(v){v=v==null?'':String(v);const c=this.firstChild;if(c&&this.lastT===v&&this.lastC===c&&!c.nextSibling)return;d.set.call(this,v);this.lastT=v;this.lastC=this.firstChild}})}
const press=(e,v)=>e.setAttribute('aria-pressed',v);

// ページの切りかえ（#magnet などで画面を選ぶ。#list-em なら、その単元のシミュレーターの一覧）
let now,key,tab='';const pos={}; // tab：いま開いているシミュレーターの id
if('scrollRestoration'in history)history.scrollRestoration='manual';
function show(){
 if(key!==undefined)pos[key]=scrollY; // 一覧に戻ったとき、前に見ていた高さにする
 const h=location.hash.slice(1)||(SOLO?'list-'+SOLO:''),li=h.startsWith('list-')&&document.querySelector(`[data-view="${CSS.escape(h.slice(5))}"]`),t=document.querySelector(`[data-tab="${CSS.escape(h)}"]`);
 const v=li?li.dataset.view:t?t.closest('[data-view]').dataset.view:document.querySelector(`[data-view="${CSS.escape(h)}"]`)?h:'home';
 if(SOLO&&!t&&!li){location.replace('../#'+h);return} // ほかの単元やトップ画面へ
 if(v!=='home')redo(v);if(t)used.add(v);
 if(t){all('[data-tab]').forEach(e=>e.hidden=e!==t);all('.tabs a').forEach(a=>{if(a.hash==='#'+h){a.setAttribute('aria-current','page');setTimeout(()=>{const b=a.closest('.tabs');b.scrollLeft+=a.getBoundingClientRect().left-b.getBoundingClientRect().left-60})}else a.removeAttribute('aria-current')})}
 if(li)all('[data-tab]').forEach(e=>e.hidden=true);
 all('.ov').forEach(e=>e.hidden=!li||e.closest('[data-view]')!==li);all('.tabs').forEach(e=>e.hidden=!!li);all('.tolist').forEach(e=>e.hidden=!!li);all('.top small').forEach(e=>e.hidden=!li);
 all('[data-view]').forEach(e=>e.hidden=e.dataset.view!==v);
 // 単元をえらぶ画面に戻ったら、開いた単元の設定を最初に戻す
 if(v==='home'&&now&&now!=='home'){used.forEach(u=>todo.add(u));used.clear();clearTimeout(rt);rt=setTimeout(rest,500)}
 now=v;tab=t?h:'';wake();
 $('back').hidden=v==='home';key=v==='home'?v:li?h:undefined;scrollTo(0,key===undefined?0:pos[key]||0);tally(v,t&&h);
}
addEventListener('hashchange',show);
// 開いた単元（used）だけを最初に戻す。全部をいちどに戻すと、ホームに戻るたびに画面が固まるので、ホームを見ている間に少しずつ戻す（todo）。
// 戻し終わる前にその単元を開いたときは、開く直前に戻す（redo）
const used=new Set(),todo=new Set();let rt=0,own,left=[];
const again=k=>{parts[k].home?.();reset(k)};
const mine=v=>{if(!own){own={};for(const k in parts){const e=document.querySelector(`[data-tab="${k==='wire2'?'wire':k}"]`);(own[e?.closest('[data-view]').dataset.view]??=[]).push(k)}}return own[v]||[]};
const redo=v=>{if(left.v===v){const L=left;left=[];L.forEach(again)}if(todo.delete(v))mine(v).forEach(again)};
const rest=()=>{if(now!=='home')return;const s=performance.now();
 while(performance.now()-s<6){if(!left.length){const v=todo.values().next().value;if(v===undefined)return;todo.delete(v);left=[...mine(v)];left.v=v}if(left.length)again(left.shift())}
 rt=setTimeout(rest,30)};
// 右上のメニュー
{const b=$('Mb'),p=$('Mp'),set=v=>{p.classList.toggle('open',v);b.setAttribute('aria-expanded',v)};
 b.onclick=()=>set(!p.classList.contains('open'));addEventListener('click',e=>{if(!b.contains(e.target))set(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&p.classList.contains('open')){set(false);b.focus()}})}
// トップ画面の単元のボタンは、単元ごとのページへのリンク。ふつうに押したときは、単元の一覧（#list-〇〇）へ、ページを読みこみ直さずに切りかえる
addEventListener('click',e=>{const a=e.target.closest?.('a[data-go]');if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();location.hash=a.dataset.go});

// ふりがな。押したときだけ yomi.js を読みこむ。選んだことは、その端末にだけ覚えておく
const yomi0=(()=>{const b=$('Myo');let on=false,ld=null;const save=v=>{try{localStorage.setItem('yomi',v?'1':'0')}catch{}},get=()=>{try{return localStorage.getItem('yomi')==='1'}catch{return false}};
 const set=v=>{on=v;press(b,v);b.textContent=v?'ふりがなを消す':'ふりがなをつける';if(!v)return globalThis.yomiOn?.(false);
  ld??=new Promise((ok,ng)=>{const s=document.createElement('script');s.src=b.dataset.src;s.onload=ok;s.onerror=ng;document.head.append(s)});ld.then(()=>{if(on)yomiOn(true)},()=>{ld=null;set(false)})};
 b.onclick=()=>{set(!on);save(on)};return()=>{if(get())set(true)}})();
// 画面の色。選んだことは、その端末にだけ覚えておく（開いたときに色を決めるのは index.src の head の中）
{const b=$('Mco'),r=document.documentElement.dataset;b.onclick=()=>{const d=r.color!=='dark';if(d)r.color='dark';else delete r.color;try{localStorage.setItem('color',d?'dark':'light')}catch{}}}
// ふりがなをのぞいた文字
const plain=e=>{const c=e.cloneNode(true);c.querySelectorAll('rt').forEach(r=>r.remove());return c.textContent};

// アクセス数の記録（GoatCounter）。どのページが開かれたかだけを送り、Cookie は使わない。
// 公開サイト以外（確認用ページや点検中）と、「数えない」にした端末では送らない。送れなくても教材の動きには影響しない
const off=()=>{try{return localStorage.getItem('nocount')==='1'}catch{return false}};
let sent;
function tally(v,h){
 const p='/'+(h||(v==='home'?'':v));if(p===sent)return;const r=sent===undefined?document.referrer:'';sent=p;const o=!h&&v!=='home'&&document.querySelector(`[data-view="${v}"] h1`);
 if(location.hostname!=='chugaku-sim.com'||navigator.webdriver||off())return;
 try{const a=h&&document.querySelector(`.tabs a[href="#${h}"]`),n=h&&a?.closest('main')?.querySelector('h1');
  navigator.sendBeacon('https://chugaku-sim.goatcounter.com/count?'+new URLSearchParams({p,t:n?`${plain(n)}：${plain(a)}`:o?o.closest('.info')?plain(o):`${plain(o)}：一覧`:'トップ画面',r,s:screen.width,rnd:Math.random().toString(36).slice(2,8)}))}catch{}
}
// 「アクセス数の記録」のページのいちばん下の文を続けて25回タップすると、その端末を数えない（もう一度25回で、数える）。生徒がうっかり切りかえないよう、多めにしてある
{const e=$('tally');let n=0,z=0;const say=()=>e.textContent=off()?'この端末は、アクセス数に入れていません':'アクセス数を、個人を特定しない形で記録しています';
 if(e){say();e.onclick=()=>{const t=Date.now();n=t-z<900?n+1:1;z=t;if(n<25)return;n=0;try{off()?localStorage.removeItem('nocount'):localStorage.setItem('nocount','1')}catch{}say()}}}

// クイズ。Q は [問題文, 選択肢, 正解の番号(0から), 解説, 図で確かめるときの動作] の一覧
const quizReset={};
function quiz(id,Q){
 const box=$(id),res=[];if(!box)return; // 置き場所がないページでは何もしない
 const draw=()=>box.innerHTML=Q.map((q,n)=>`<div><h3>問${n+1}　${q[0]}</h3><div class="row">${q[1].map((c,j)=>`<button data-q="${n}" data-j="${j}">${c}</button>`).join('')}</div><div class="ans" aria-live="polite"></div></div>`).join('');draw();
 const sc=document.createElement('p');sc.className='score';sc.setAttribute('aria-live','polite');box.after(sc);
 quizReset[id]=()=>{res.length=0;sc.textContent='';draw()};
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.go)return Q[b.dataset.go][4]();
  const n=+b.dataset.q,j=+b.dataset.j,q=Q[n];if(res[n]!==undefined)return;res[n]=j===q[2];
  const d=box.children[n];
  d.querySelectorAll('[data-q]').forEach((x,m)=>{if(m===q[2])x.classList.add('ok');else if(m===j)x.classList.add('ng')});
  d.querySelector('.ans').innerHTML=`<b>${res[n]?'正解！':'おしい！'}</b> ${q[3]}<br><button data-go="${n}">図で確かめる</button>`;
  if(res.filter(x=>x!==undefined).length===Q.length)sc.textContent=`${Q.length}問中${res.filter(Boolean).length}問正解`};
}
const goto=id=>scrollTo(0,$(id).getBoundingClientRect().top+scrollY-64);

// 各単元の状態を保存・復元して開始する
const parts={};
// リセット：開いたときの状態（init）に戻す
function reset(k){const p=parts[k];p.start(structuredClone(p.init));if(k==='wire')reset('wire2')}
// 部品の置き場所をそろえる。図が変わる切りかえ（class="modes"）は図の上へ、始めるボタン（class="go"）はパネルの一番上へ動かし、線で区切る
function arrange(){
 const box=(e,c)=>{const p=e.parentElement;if(p===c||!p.matches('.wide,.row,div'))return;const t=e.previousElementSibling;if(t?.matches('p')&&p.children.length===2)t.remove();e.remove();if(!p.children.length)p.remove()};
 all('[data-tab]').forEach(S=>{const fig=S.querySelector('.lab,.duo'),c=S.querySelector('.ctl,.pan');if(!fig||!c)return;const row=document.createElement('div');row.className='gorow';
  S.querySelectorAll('.modes').forEach(m=>{m.querySelectorAll('.go').forEach(b=>row.append(b));if(m.closest('.lab,.pan')){box(m,c);fig.before(m)}});
  c.querySelectorAll('.go:not(.stay)').forEach(b=>{const p=b.parentElement;if(p===row||p.parentElement===row||/[①-⑤]/.test(b.closest('.wide')?.querySelector('p')?.textContent||''))return; // ①②③と順に進むページは動かさない
   if(p===c||!p.id&&!p.hidden&&[...p.children].some(x=>!x.matches('button')||x.matches('[aria-pressed]:not(.go)')))row.append(b);else row.append(p)});
  if(!row.children.length)return;[...c.children].forEach(b=>{if(b.matches('button')&&/はじめから|最初から/.test(b.textContent))row.append(b)});c.prepend(row)})}
function boot(){
 if(SOLO)for(const k in parts)if(!document.querySelector(`[data-tab="${k}"]`)&&!(k==='wire2'&&document.querySelector('[data-tab="wire"]')))delete parts[k];
 const hot=window.claude?.hot;
 hot?.snapshot?.(()=>Object.fromEntries(Object.entries(parts).map(([k,p])=>[k,p.get()])));
 for(const p of Object.values(parts)){p.init=structuredClone(p.get());delete p.init.c} // c（方位磁石）は各単元の最初の配置を使う
 all('[data-reset]').forEach(h=>{const b=document.createElement('button');b.textContent='リセット';b.className='reset';b.onclick=()=>reset(h.dataset.reset);h.after(b);const w=document.createElement('div');w.className='ttl';h.before(w);w.append(h,b)});
 const go=d=>{for(const[k,p]of Object.entries(parts))p.start(d?.[k]);arrange();show();yomi0()};
 hot?.ready?hot.ready(go):go(hot?.data);
}
