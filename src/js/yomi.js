// ふりがな。メニューの「ふりがな」を押したときだけ読みこむ。読みの一覧は src/yomi.txt（組み立てのとき、下の一覧の所に入る）
// 長いことばから順に当てはめる。前後で読みが変わる1字の漢字は、R の決まりで読み分ける
(()=>{
const HIT={},KJ=/[一-龥々]/,add=(w,r)=>(HIT[w[0]]??=[]).push([w,r]);
`@@YOMI@@`.trim().split(/\s+/).forEach(x=>{const[w,r]=x.split('=');if(w&&r)add(w,r)});
for(const k in HIT)HIT[k].sort((a,b)=>b[0].length-a[0].length);
// p：前の文字、n：後ろの文字。dg：前の数の最後の1けた（数でなければ -1）
const dg=p=>{const m=p.match(/([0-9]+)$/);return m?+m[1].slice(-1):-1},only0=p=>/(^|[^0-9.])0$/.test(p),kan=p=>/[一-龥々]$/.test(p),
 pon=(a,b,c)=>p=>{const d=dg(p);return d<0||only0(p)?a:[1,6,8,0].includes(d)?c:d===3?b:a};
const R={
 本:pon('ほん','ぼん','ぽん'),杯:pon('はい','ばい','ぱい'),匹:pon('ひき','びき','ぴき'),
 分:(p,n)=>dg(p)<0||n[0]==='の'?'ぶん':[1,3,4,6,8,0].includes(dg(p))&&!only0(p)?'ぷん':'ふん',
 方:p=>/(の|た|きい|さい|ない|高い|低い|長い|短い|多い|近い|遠い|速い|する|どちら)$/.test(p)?'ほう':'かた',
 後:p=>/[間秒分年月日過食回後0-9]$/.test(p)?'ご':'あと',間:p=>/[年日月分秒週]$/.test(p)?'かん':'あいだ',
 中:(p,n)=>/(1日|1年)$/.test(p)?'じゅう':kan(p)||/^[1-3]/.test(n)?'ちゅう':'なか',
 月:p=>dg(p)<0?'つき':'がつ',日:p=>dg(p)<0?'ひ':'にち',時:p=>dg(p)<0?'とき':'じ',人:p=>dg(p)<0?'ひと':'にん',位:p=>dg(p)<0?'くらい':'い',
 上:p=>kan(p)?'じょう':'うえ',下:p=>kan(p)?'か':'した',色:()=>'いろ',数:(p,n)=>/^の項/.test(n)||kan(p)?'すう':'かず',角:()=>'かく',
 板:p=>kan(p)?'ばん':'いた',管:p=>/(まき|[ァ-ヶー])$/.test(p)||kan(p)?'かん':'くだ',紙:p=>/リトマス$/.test(p)||kan(p)?'し':'かみ',石:p=>kan(p)?'せき':'いし',
 球:(p,n)=>/^(を(はな|止|投|手|落|打|転)|が(落|転|飛))/.test(n)?'たま':'きゅう',実:(p,n)=>/^は、/.test(n)?'じつ':'み',
 表:(p,n)=>/(葉の|枚とも|枚は)$/.test(p)||/^(と裏|が[0-9]+枚|が出|で色)/.test(n)?'おもて':'ひょう',
 塩:(p,n)=>/^（えん）/.test(n)?'':'しお',岩:p=>/[ぁ-ん]$/.test(p)||kan(p)?'がん':'いわ',他:p=>/その$/.test(p)?'た':'ほか',体:p=>kan(p)?'たい':'からだ',
 波:p=>/[PSＰＳ]$/.test(p)?'は':'なみ',何:(p,n)=>/^[がをもかにはへ]/.test(n)&&!/^(もの|かい|かしょ)/.test(n)?'なに':'なん',物:p=>kan(p)?'ぶつ':'もの',生:()=>'なま',行:()=>'ぎょう',問:()=>'もん',
 羽:p=>dg(p)<0?'はね':'わ',卵:(p,n)=>/^(や精子|の核)/.test(n)?'らん':'たまご',底:()=>'そこ',星:p=>kan(p)?'せい':'ほし',鏡:p=>kan(p)?'きょう':'かがみ',葉:()=>'は',花:p=>kan(p)?'か':'はな',手:()=>'て',力:p=>kan(p)?'りょく':'ちから',風:p=>kan(p)?'ふう':'かぜ',値:p=>kan(p)?'ち':'あたい',
 光:p=>kan(p)?'こう':'ひかり',水:p=>kan(p)?'すい':'みず',極:()=>'きょく',湖:p=>kan(p)?'こ':'みずうみ',山:p=>kan(p)?'さん':'やま',海:p=>kan(p)?'かい':'うみ',南:()=>'みなみ',高:()=>'こう',低:()=>'てい',音:()=>'おと',道:()=>'みち',形:p=>kan(p)?'けい':'かたち',枚:()=>'まい',入:()=>'い',側:p=>/[ぁ-ん極]$/.test(p)?'がわ':'がわ',家:()=>'いえ',種:()=>'しゅ',石灰:()=>'せっかい'};
// 送りがなを分けて、漢字の上だけに読みを付ける
const H=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),memo={};
const split=(w,r)=>memo[w+r]??=(()=>{const P=w.match(/[一-龥々]+|[^一-龥々]+/g),m=H(r).match(new RegExp('^'+P.map(x=>KJ.test(x)?'(.+?)':'('+H(x).replace(/[（）.]/g,'\\$&')+')').join('')+'$'));return m?P.map((x,i)=>KJ.test(x)?[x,m[i+1]]:[x]):[[w,r]]})();
// 日にちの読み。1日は「いちにち」で、「1日の曜日」と「○月1日」だけ「ついたち」
const DAY={2:'ふつか',3:'みっか',4:'よっか',5:'いつか',6:'むいか',7:'なのか',8:'ようか',9:'ここのか',10:'とおか',14:'じゅうよっか',20:'はつか',24:'にじゅうよっか'};
// 文を [文字, 読み] の一覧に分ける
const parse=t=>{const o=[];let i=0,b='';const put=L=>{if(b)o.push([b]);b='';o.push(...L)};
 while(i<t.length){const dm=/^([0-9]+)日(の曜日)?/.exec(t.slice(i,i+8));if(dm&&!/[0-9.]$/.test(t.slice(0,i))){if(t.startsWith('1日中',i)){put([['1日中','いちにちじゅう']]);i+=3;continue}
   const r=dm[1]==='1'&&(dm[2]||t[i-1]==='月')?'ついたち':DAY[dm[1]];if(r){put([[dm[1]+'日',r]]);i+=dm[1].length+1;continue}}
  const m=/^(1人|2人)/.exec(t.slice(i,i+2));if(m&&!/[0-9.]$/.test(t.slice(0,i))){put([[m[0],m[0]==='1人'?'ひとり':'ふたり']]);i+=2;continue}
  if(t.startsWith('何分',i)){put([['何分',t[i+2]==='の'?'なんぶん':'なんぷん']]);i+=2;continue}
  const h=HIT[t[i]]?.find(([w])=>t.startsWith(w,i)),f=R[t[i]];
  if(h&&(h[0].length>1||!f)){put(split(...h));i+=h[0].length;continue}
  if(f){const r=f(t.slice(0,i),t.slice(i+1));if(r){put([[t[i],r]]);i++;continue}}
  b+=t[i++]}
 if(b)o.push([b]);return o};
globalThis.YOMI=parse;if(!globalThis.document)return;

const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),cache=new Map(),html=t=>{let h=cache.get(t);if(h===undefined){h=parse(t).map(([a,r])=>r?`<ruby>${esc(a)}<rt>${r}</rt></ruby>`:esc(a)).join('');if(cache.size>4000)cache.clear();cache.set(t,h)}return h};
const SKIP='nav>a,svg,script,style,y-o,ruby,select,textarea,.yz',OFF='[data-view][hidden],[data-tab][hidden],.ov[hidden],.tabs[hidden]',NO=SKIP+','+OFF;
// 重くならないよう、いま見えているページの文字にだけ付ける。ほかのページは、開いたときに付ける
const put=n=>{const e=document.createElement('y-o');e.innerHTML=html(n.data);e.t=n.data;const p=n.parentNode;n.replaceWith(e);if(p.lastC===n)p.lastC=e};
const mark=n=>{if(n.nodeType===3){if(KJ.test(n.data)&&n.parentElement&&!n.parentElement.closest(NO))put(n)}
 else if(n.nodeType===1&&!n.closest(NO)){const w=document.createTreeWalker(n,5,e=>e.nodeType===1?e.matches(NO)?2:3:KJ.test(e.data)?1:3),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(put)}};
const ob=new MutationObserver(R=>{for(const r of R)if(!(r.target instanceof SVGElement))for(const n of r.addedNodes)if(n.isConnected)mark(n)});
// 図の中の文字には直接付けられないので、図の下に読み方をならべる。図の文字が前と同じなら何もしない
const WK={日:'にち',月:'げつ',火:'か',水:'すい',木:'もく',金:'きん',土:'ど'};let tm=0,S,f,was;const under=()=>{if(!f||document.hidden)return;const T=[];for(const t of f.querySelectorAll('svg text')){const s=t.textContent;if(KJ.test(s))T.push(s)}
 const k=T.join('\n');if(k===was)return;was=k;
 const W=new Map(),wk=T.includes('木')&&T.includes('土'),one=s=>wk&&WK[s]||(s==='時'?'じ':s==='卵'&&T.includes('精子')?'らん':'');
  for(const s0 of new Set(T)){if(one(s0)){W.set(s0,one(s0));continue}const s=s0.replace(/([0-9][個回枚本匹人])(?=[余残引足受])|(1日中)/g,'$1$2 ');let a='',y='',g=false;const end=()=>{if(g&&!W.has(a))W.set(a,y);a=y='';g=false};
  parse(s).forEach(([x,r])=>{if(r){a+=x;y+=r;g=true}else for(const c of x)if(g&&/[ぁ-ん]/.test(c)&&a.length<8){end()}else end()});end()}
 let e=S.querySelector(':scope>.yz');const h=[...W].slice(0,28).map(([a,y])=>`<ruby>${esc(a)}<rt>${y}</rt></ruby>`).join('');
 if(!h){e?.remove();return}if(!e){e=document.createElement('p');e.className='yz';f.after(e)}if(e.dataset.h!==h){e.innerHTML='<b>'+html('図のことば')+'</b>'+h;e.dataset.h=h}};
// ページを開くたびに、そのページに付けて、そのページの変化だけを見はる
// 見終わったページからは外しておく（付けたままだと、見たページの数だけ画面の部品がふえて、重くなる）
const strip=B=>{B.querySelectorAll('.yz').forEach(e=>e.remove());B.querySelectorAll('y-o').forEach(e=>{const p=e.parentNode,n=document.createTextNode(e.t);e.replaceWith(n);if(p.lastC===e)p.lastC=n})};
const page=()=>{ob.disconnect();const V=document.querySelector('[data-view]:not([hidden])'),S0=S;S=V?.querySelector('[data-tab]:not([hidden])');if(S0&&S0!==S)strip(S0);f=S?.querySelector('.lab,.duo');was=undefined;mark(document.body);if(V)ob.observe(S||V,{childList:true,subtree:true});under()};
globalThis.yomiOn=v=>{clearInterval(tm);removeEventListener('hashchange',page);if(v){page();addEventListener('hashchange',page);tm=setInterval(under,500)}
 else{ob.disconnect();f=S=null;strip(document)}};
})();
