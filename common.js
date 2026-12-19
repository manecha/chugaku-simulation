// どの単元でも使う部品
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
const press=(e,v)=>e.setAttribute('aria-pressed',v);

// ページの切りかえ（#magnet などで画面を選ぶ）
let now;
function show(){
 const h=location.hash.slice(1),t=document.querySelector(`[data-tab="${CSS.escape(h)}"]`);
 const v=t?t.closest('[data-view]').dataset.view:document.querySelector(`[data-view="${CSS.escape(h)}"]`)?h:'home';
 if(t){all('[data-tab]').forEach(e=>e.hidden=e!==t);all('.tabs a').forEach(a=>{if(a.hash==='#'+h){a.setAttribute('aria-current','page');setTimeout(()=>{const b=a.closest('.tabs');b.scrollLeft+=a.getBoundingClientRect().left-b.getBoundingClientRect().left-60})}else a.removeAttribute('aria-current')})}
 all('[data-view]').forEach(e=>e.hidden=e.dataset.view!==v);
 // 単元をえらぶ画面に戻ったら、すべての設定を最初に戻す
 if(v==='home'&&now&&now!=='home')for(const k in parts){parts[k].home?.();reset(k)}
 now=v;
 $('back').hidden=v==='home';scrollTo(0,0);
}
addEventListener('hashchange',show);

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
function reset(k){const p=parts[k];p.start(structuredClone(p.init));if(k==='linear')quizReset.lq?.();if(k==='wire')reset('wire2')}
function boot(){
 const hot=window.claude?.hot;
 hot?.snapshot?.(()=>Object.fromEntries(Object.entries(parts).map(([k,p])=>[k,p.get()])));
 for(const p of Object.values(parts)){p.init=structuredClone(p.get());delete p.init.c} // c（方位磁石）は各単元の最初の配置を使う
 all('[data-reset]').forEach(h=>{const b=document.createElement('button');b.textContent='リセット';b.className='reset';b.onclick=()=>reset(h.dataset.reset);h.after(b);const w=document.createElement('div');w.className='ttl';h.before(w);w.append(h,b)});
 const go=d=>{for(const[k,p]of Object.entries(parts))p.start(d?.[k]);show()};
 hot?.ready?hot.ready(go):go(hot?.data);
}
