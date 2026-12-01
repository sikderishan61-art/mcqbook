/* ===== Pronto-style layer: exam list, topic bank, question look, menu only on home, auto fullscreen ===== */
(function(){
if(typeof views==='undefined'||typeof BQ==='undefined'||typeof A==='undefined'||typeof BX==='undefined')return;
var BN=function(s){return String(s).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'[d]})};
var K=['ক','খ','গ','ঘ'];
var I={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
 timer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5M12 2.5v3"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9.5 13h6M9.5 17h4"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="16" height="16" rx="3"/><path d="M9 15l.6-2.8 6.4-6.4 2.2 2.2-6.4 6.4z"/></svg>',
 go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'
};
/* ---------- helpers ---------- */
var PX={sub:null,tab:'exam',tp:null};
function attGet(){try{return JSON.parse(localStorage.getItem('zq_att')||'{}')||{}}catch(e){return {}}}
function attInc(k){try{var a=attGet();a[k]=(a[k]||0)+1;localStorage.setItem('zq_att',JSON.stringify(a))}catch(e){}}
function sets(s,p){var m={},o=[];BQ.forEach(function(q){if(q.s!==s||!!isP(q)!==!!p)return;var k=q.b+'||'+q.y;if(!m[k]){m[k]={b:q.b,y:q.y,n:0};o.push(m[k])}m[k].n++});
 return o.map(function(x,i){x.i=i;return x}).sort(function(a,b){return (b.y-a.y)||(a.i-b.i)})}
function allQs(s){var seen={},o=[];BQ.forEach(function(q){if(q.s!==s)return;var k=q.q+'|'+q.o.join('|');if(seen[k])return;seen[k]=1;o.push(q)});return o}
function topics(s){var m={},o=[];allQs(s).forEach(function(q){var t=q.tp||'অন্যান্য';if(!m[t]){m[t]=[];o.push(t)}m[t].push(q)});
 function ord(t){if(t==='অন্যান্য')return 9999;var x=/(\d+)/.exec(t);return x?+x[1]:5000}
 o.sort(function(a,b){return ord(a)-ord(b)||a.localeCompare(b,'bn')});return o.map(function(t){return [t,m[t]]})}
function nparts(n){return (n>30&&n%30<10)?Math.floor(n/30):Math.ceil(n/30)}
function prng(n,i){var k=nparts(n);return [i*30,i===k-1?n:i*30+30]}
function runSet(qs,nm,pr,key){clearInterval(BX.id);var sub=BX.sub,from=BX.from;
 var f=qs.map(function(q){return {q:q.q,o:q.o,ai:q.a,e:q.e||'',h:q.h,src:q.b+' '+q.y}});var t=Math.max(1,f.length);
 BX={ph:'run',sub:sub,from:from,pr:pr?1:0,sb:'*',sy:'*',sn:'all',st:0,qs:f,ans:{},fl:{},i:0,nm:nm,tot:t*60,left:t*60,end:Date.now()+t*60000,
  id:setInterval(function(){BX.left=BX.end?Math.max(0,Math.round((BX.end-Date.now())/1000)):BX.left-1;var e=$('#xt');if(e)e.textContent=fmt(BX.left);if(BX.left<=0){A.xsubmit();render()}},1000)};
 if(key)attInc(key);scrollTo(0,0)}
function head(title){return '<header class="zqh"><button type="button" class="zqb" data-a="zqback" aria-label="পেছনে">'+I.back+'</button><h1>'+title+'</h1><span class="zqsp"></span></header>'}
function card(title,n,badge,attrs){return '<button type="button" class="zqc" '+attrs+'><span class="zqc-t"><b>'+title+'</b>'+(badge||'')+'</span><span class="zqc-m"><span class="zqm">'+I.timer+BN(n)+' মিনিট</span><i class="zqd"></i><span class="zqm g">'+I.doc+BN(n)+' টি প্রশ্ন</span></span></button>'}
/* ---------- exam list (subject page) ---------- */
function zqView(){var s=BX.sub;if(PX.sub!==s){PX={sub:s,tab:'exam',tp:null}}
 var title=ed(s)+' (MCQ)',body='',att=attGet();
 if(PX.tab==='exam'||PX.tab==='prac'){var p=PX.tab==='prac',L=sets(s,p),my=L.reduce(function(m,x){return Math.max(m,+x.y||0)},0);
  if(!L.length)body='<p class="zqe">'+(p?'এই বিষয়ের প্র্যাকটিস সেট শীঘ্রই আসছে।':'এই বিষয়ের বোর্ড প্রশ্ন শীঘ্রই আসছে।')+'</p>';
  else body=L.map(function(x){var key=s+'|'+x.b+'|'+x.y+'|'+(p?1:0),c=att[key]||0,
    bd=c?'<span class="zqg at">'+I.pen+BN(c)+' এটেম্পট</span>':(!p&&+x.y===my?'<span class="zqg nw">New</span>':'');
    var nm=p?ed(x.b):ed(x.b)+' - '+BN(x.y);
    return card(nm,x.n,bd,'data-a="zqgo" data-zb="'+esc(x.b)+'" data-zy="'+esc(String(x.y))+'" data-zp="'+(p?1:0)+'"')}).join('')}
 else if(PX.tab==='topic'&&PX.tp===null){var T=topics(s);
  body=T.length?'<p class="zqh2">অধ্যায় / টপিক অনুযায়ী সব প্রশ্ন · মোট '+BN(allQs(s).length)+'টি</p>'+T.map(function(t,i){var n=t[1].length;
   return '<button type="button" class="zqc tp" data-a="zqtp" data-i="'+i+'"><span class="zqc-t"><b>'+esc(t[0])+'</b><span class="zqg at">'+BN(n)+' টি</span></span><span class="zqc-m"><span class="zqm g">'+I.doc+BN(n)+' টি প্রশ্ন</span><i class="zqd"></i><span class="zqm">'+(BN(nparts(n))+' টি পার্ট')+'</span></span></button>'}).join(''):'<p class="zqe">কোনো প্রশ্ন নেই।</p>'}
 else{var T2=topics(s),tt=T2[PX.tp];if(!tt){PX.tp=null;return zqView()}
  title=esc(tt[0]);var n2=tt[1].length,parts=nparts(n2),h2='';
  for(var i=0;i<parts;i++){var rg=prng(n2,i),a=rg[0],b=rg[1];h2+=card('পার্ট '+BN(i+1)+' · প্রশ্ন '+BN(a+1)+'–'+BN(b),b-a,'','data-a="zqpart" data-i="'+i+'"')}
  body=h2}
 var tabs=[['exam','পরীক্ষা'],['topic','টপিক ভিত্তিক প্রশ্ন'],['prac','প্র্যাকটিস']].map(function(t){return '<button type="button" class="'+(PX.tab===t[0]?'on':'')+'" data-a="zqtab" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('');
 return '<div class="zqs">'+head(title)+'<div class="zql">'+body+'</div><nav class="zqt" aria-label="ট্যাব">'+tabs+'</nav></div>'}
var E0=views.exam;
function runView(){var n=BX.qs.length,i=Math.min(BX.i||0,n-1),q=BX.qs[i],sel=BX.ans[i],fl=!!BX.fl[i],last=i===n-1;
 var nav='';if(BX.nav){nav='<div class="zr-nv"><div class="zr-bd" data-a="zqnv"></div><div class="zr-sh"><b>প্রশ্নসমূহ</b><div class="zr-g">'+BX.qs.map(function(x,k){return '<button type="button" class="'+(BX.ans[k]!==undefined?'a ':'')+(BX.fl[k]?'f ':'')+(k===i?'c':'')+'" data-a="zqj" data-i="'+k+'">'+(k+1)+'</button>'}).join('')+'</div><small>গোলাপি = উত্তর দেওয়া · কমলা = চিহ্নিত</small></div></div>'}
 return '<div class="zr"><div class="zr-top"><button type="button" class="zr-back" data-a="zqexit" aria-label="ফিরে যাও">'+I.back+'</button><div class="zr-pill"><span class="zr-t">'+I.timer+'<b id="xt">'+fmt(BX.left)+'</b></span><i></i><span class="zr-c"><b>'+(i+1)+'</b> / '+n+'</span></div><button type="button" class="zr-sub" data-a="xsubmit">'+(BX.cf?'হ্যাঁ, জমা দাও':'জমা দাও')+'</button></div>'+
 '<div class="zr-chips"><span class="zr-ch">'+I.pin+esc(q.src||BX.nm)+'</span><button type="button" class="zr-ch fl'+(fl?' on':'')+'" data-a="xfl" data-i="'+i+'">'+I.mark+(fl?'চিহ্নিত':'চিহ্নিত করুন')+'</button></div>'+
 '<div class="zr-bar"><i style="width:'+(100*(i+1)/n)+'%"></i></div>'+
 '<p class="zr-q">'+esc(q.q).replace(/\n/g,'<br>')+'</p><div class="zr-o">'+q.o.map(function(o,j){return '<button type="button" class="zr-opt'+(sel===j?' on':'')+'" data-a="xans" data-i="'+i+'" data-j="'+j+'"><span class="zr-l">'+K[j]+'</span><span class="zr-x">'+esc(o)+'</span>'+(sel===j?'<svg class="zr-k" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>':'')+'</button>'}).join('')+'</div>'+
 '<p class="zr-w" role="alert">'+(BX.warn||'')+'</p>'+
 '<div class="zr-bt"><button type="button" class="zr-pv" data-a="zqpv"'+(i?'':' disabled')+'>'+I.back+' পূর্ববর্তী</button><button type="button" class="zr-gr" data-a="zqnv" aria-label="প্রশ্নসমূহ">'+I.grid+'</button><button type="button" class="zr-nx" data-a="'+(last?'xsubmit':'zqnx')+'">'+(last?'জমা দাও':'পরবর্তী '+I.go)+'</button></div>'+nav+'</div>'}
I.pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/></svg>';
I.mark='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';
I.grid='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>';
A.zqnv=function(){BX.nav=!BX.nav};
A.zqj=function(e){BX.i=+e.dataset.i;BX.nav=0;scrollTo(0,0)};
A.zqexit=function(){if(Object.keys(BX.ans||{}).length&&!confirm('পরীক্ষা ছেড়ে ফিরে যাবে? এখনকার উত্তর হারিয়ে যাবে।'))return true;clearInterval(BX.id);BX={ph:'setup',sub:BX.sub,pr:BX.pr,from:BX.from};scrollTo(0,0)};
A.zqpv=function(){if(BX.i>0)BX.i--;scrollTo(0,0)};
A.zqnx=function(){if(BX.i<BX.qs.length-1)BX.i++;scrollTo(0,0)};
views.exam=function(){if(BX.ph==='setup'&&BX.sub)return zqView();if(BX.ph==='run')return runView();return E0.apply(this,arguments)};
A.zqtab=function(e){PX.tab=e.dataset.v;PX.tp=null;scrollTo(0,0)};
A.zqtp=function(e){PX.tp=+e.dataset.i;scrollTo(0,0)};
A.zqgo=function(e){var s=BX.sub,b=e.dataset.zb,y=e.dataset.zy,p=e.dataset.zp==='1';
 var qs=BQ.filter(function(q){return q.s===s&&q.b===b&&String(q.y)===y&&!!isP(q)===p});
 runSet(qs,p?ed(b):ed(b)+' · '+y,p,s+'|'+b+'|'+y+'|'+(p?1:0))};
A.zqpart=function(e){var s=BX.sub,tt=topics(s)[PX.tp];if(!tt)return;var i=+e.dataset.i,rg=prng(tt[1].length,i),qs=tt[1].slice(rg[0],rg[1]);
 runSet(qs,tt[0].replace(/^অধ্যায়\s*\d+\s*[:：]\s*/,'')+' · পার্ট '+BN(i+1),false,null)};
var XB=A.xback;
A.xback=function(){if(BX&&BX.from==='qb'){clearInterval(BX.id);var s=BX.sub;BX={ph:'setup',sub:s,from:'qb'};scrollTo(0,0);return}return XB.apply(this,arguments)};
A.zqback=function(){if(PX.tab==='topic'&&PX.tp!==null){PX.tp=null;scrollTo(0,0);return}
 if(BX.from==='qb'){var s=BX.sub;BX={ph:'setup'};goto('#/qbank');return true}return A.xback()};
/* ---------- question bank (all subjects) ---------- */
function subjects(){var l=SSC.filter(function(s){return BQ.some(function(q){return q.s===s})});BQ.forEach(function(q){if(l.indexOf(q.s)<0)l.push(q.s)});return l}
var QB={q:''};
function qbHtml(){var q=QB.q.trim(),h='<div class="zqq"><div class="zqsr">'+I.search+'<input id="zqqi" type="search" placeholder="প্রশ্নব্যাংকে খুঁজো" value="'+esc(QB.q)+'" autocomplete="off"></div><div id="zqqr">'+qbBody(q)+'</div></div>';return h}
function qbBody(q){var h='';
 if(q){var nz=function(t){return String(t).normalize('NFC').toLowerCase()},k=nz(q),hits=[];for(var i=0;i<BQ.length&&hits.length<40;i++){var x=BQ[i];if(nz(x.q).indexOf(k)>-1||nz(x.o.join(' ')).indexOf(k)>-1)hits.push(x)}
  if(!hits.length)return '<p class="zqe">কিছু পাওয়া যায়নি।</p>';
  return '<p class="zqh2">'+BN(hits.length)+(hits.length>=40?'+':'')+' টি প্রশ্ন পাওয়া গেছে</p>'+hits.map(function(x){return '<div class="zqr"><small>'+esc(ed(x.s))+' · '+esc(ed(x.b))+' '+BN(x.y)+'</small><b>'+esc(x.q.split('\n')[0])+'</b><span>উত্তর: '+K[x.a]+') '+esc(x.o[x.a])+'</span></div>'}).join('')}
 h='<div class="zqgr">'+subjects().map(function(s){var a=(typeof SA!=='undefined'&&SA[s])||SAD,n=allQs(s).length,nb=BQ.filter(function(q){return q.s===s&&!isP(q)}).length;
  return '<button type="button" class="zqsc" data-a="zqsub" data-s="'+esc(s)+'" style="--g1:'+a.g[0]+';--g2:'+a.g[1]+'"><b>'+esc(ed(s))+'</b><small>'+BN(nb)+' বোর্ড প্রশ্ন</small><span class="zqn">'+I.pen+BN(n)+'</span></button>'}).join('')+'<button type="button" class="zqsc" data-en2="open" style="--g1:#0e7490;--g2:#22d3ee"><b>English 2nd Paper</b><small>Grammar · ৬টি Unit</small><span class="zqn">'+I.pen+'৬</span></button></div>';return h}
views.qbank=function(){QB.q='';setTimeout(function(){var i=document.getElementById('zqqi');if(!i)return;var t;i.oninput=function(){QB.q=i.value;clearTimeout(t);t=setTimeout(function(){var r=document.getElementById('zqqr');if(r)r.innerHTML=qbBody(QB.q.trim())},180)}},0);return qbHtml()};
A.zqsub=function(e){BX={ph:'setup',sub:e.dataset.s,from:'qb'};PX={sub:e.dataset.s,tab:'exam',tp:null};goto('#/exam');return true};
/* ---------- inner pages: back bar instead of menu ---------- */
var bar=document.createElement('div');bar.id='zqbar';bar.hidden=true;
bar.innerHTML='<button type="button" id="zqbk" aria-label="পেছনে">'+I.back+'</button><b id="zqtt"></b><span></span>';
var app=document.querySelector('.app');document.body.insertBefore(bar,app||document.body.firstChild);
var TT={learn:'অনুশীলন',qbank:'প্রশ্নব্যাংক',report:'প্রোগ্রেস',founder:'আমাদের সম্পর্কে',setup:'সেটিংস',mock:'মক টেস্ট',quick:'কুইক প্র্যাকটিস',formula:'সূত্র (Formula)',exam:'ফলাফল',planner:'প্ল্যানার',premium:'প্রিমিয়াম'};
function route(){return location.hash.replace('#/','').split('?')[0]||'home'}
var tried=false,lastIn=false;
function sync(){var r=route(),inner=r!=='home'&&r!=='login';document.body.classList.toggle('zq-in',inner);
 var own=false;if(r==='exam')own=BX.ph!=='done';
 if(r==='mock'&&typeof MK!=='undefined'&&MK.ph&&MK.ph!=='setup'&&MK.ph!=='done')own=true;
 if(r==='quick'&&typeof QK!=='undefined'&&QK.ph&&QK.ph!=='setup'&&QK.ph!=='done')own=true;
 bar.hidden=!inner||own;document.body.classList.toggle('zq-own',inner&&own);
 var t=TT[r]||'MCQBook';if(r==='learn'&&typeof LN!=='undefined'&&LN.sub)t=ed(LN.sub);document.getElementById('zqtt').textContent=t;
 if(inner&&!lastIn)tried=false;lastIn=inner}
bar.querySelector('#zqbk').onclick=function(){var r=route(),res;
 if(r==='learn'&&LN.sub){A.lback();render();return}
 if(r==='exam'&&BX.ph==='done'){res=A.xback();if(!res)render();return}
 if(r==='mock'&&typeof MK!=='undefined'&&MK.ph==='done'){A.mkback();return}
 if(r==='quick'&&typeof QK!=='undefined'&&QK.ph==='done'){A.qkback();return}
 var sb=[].filter.call(document.querySelectorAll('#app .back,#app .en2-back'),function(x){return x.getClientRects().length})[0];if(sb){sb.click();return}
 goto('#/home')};
new MutationObserver(sync).observe(document.getElementById('app'),{childList:true});
addEventListener('hashchange',sync);sync();
/* ---------- auto fullscreen on tap (inner pages) ---------- */
document.addEventListener('click',function(e){if(tried||(e.target.closest&&e.target.closest('#cl-root,.apq-o,.apq-hm,.apq-ctl,.hx-app')))return;var d=document,h=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement){tried=true;return}
 var f=h.requestFullscreen||h.webkitRequestFullscreen;if(!f)return;tried=true;try{var r=f.call(h);if(r&&r.catch)r.catch(function(){})}catch(e){}},true);
/* ---------- css ---------- */
var P='html'+new Array(21).join('[lang]')+' body',PD='html'+new Array(21).join('[lang]')+'[data-theme=dark] body';
var css=[
'@ .zqs{--pb:#f3f4f5;--pc:#fff;--pt:#111827;--pm:#4b5563;--pg:#14783d;--pl:#e5e7eb;margin:-.9rem calc(50% - 50vw) 0!important;min-height:100vh;background:var(--pb);color:var(--pt);font-family:"Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif;padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}',
'@D .zqs{--pb:#0b1020;--pc:#141b33;--pt:#eef2ff;--pm:#a9b4d6;--pg:#34c76f;--pl:#26315a}',
'@ .zqh{position:sticky;top:0;z-index:30;display:grid;grid-template-columns:48px 1fr 48px;align-items:center;padding:calc(.5rem + env(safe-area-inset-top,0px)) .4rem .5rem;background:var(--pc);border-bottom:1px solid var(--pl)}',
'@ .zqh h1{margin:0;text-align:center;font:700 1.12rem/1.3 "Hind Siliguri","Noto Sans Bengali",sans-serif;color:var(--pt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'@ .zqb,@ #zqbk{width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--pt,#111827);display:grid;place-items:center;cursor:pointer}',
'@ .zqb svg,@ #zqbk svg{width:24px;height:24px}',
'@ .zql{padding:.85rem .85rem 1rem;display:grid;gap:.75rem;max-width:720px;margin:0 auto}',
'@ .zqc{all:unset;box-sizing:border-box;display:block;width:100%;padding:1rem 1.05rem;border-radius:16px;background:var(--pc);box-shadow:0 1px 3px rgba(15,23,42,.06);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}',
'@ .zqc:active{transform:scale(.985)}',
'@ .zqc-t{display:flex;align-items:center;justify-content:space-between;gap:.6rem}',
'@ .zqc-t b{font:700 1.08rem/1.4 "Hind Siliguri","Noto Sans Bengali",sans-serif;color:var(--pt)}',
'@ .zqc-m{display:flex;align-items:center;gap:.7rem;margin-top:.5rem;color:var(--pm);font:500 .9rem/1 "Hind Siliguri","Noto Sans Bengali",sans-serif}',
'@ .zqm{display:inline-flex;align-items:center;gap:.4rem}',
'@ .zqm svg{width:18px;height:18px;color:#a3243b}@ .zqm.g svg{color:var(--pg)}',
'@ .zqd{width:1px;height:18px;background:var(--pl)}',
'@ .zqg{flex:none;display:inline-flex;align-items:center;gap:.35rem;padding:.28rem .75rem;border-radius:99px;font:600 .8rem/1 "Hind Siliguri",sans-serif}',
'@ .zqg.nw{background:#e8f4ec;color:#14783d;border:1px solid #bfe0c9}',
'@ .zqg.at{background:#d9eaf0;color:#1f4f63}@ .zqg svg{width:17px;height:17px}',
'@D .zqg.at{background:#1d3a4a;color:#bfe6f5}@D .zqg.nw{background:#123a24;color:#7ee2a2;border-color:#1f6b43}',
'@ .zqt{position:fixed;left:0;right:0;bottom:0;z-index:40;display:grid;grid-template-columns:repeat(3,1fr);background:var(--pc);border-top:1px solid var(--pl);padding-bottom:env(safe-area-inset-bottom,0px)}',
'@ .zqt button{all:unset;box-sizing:border-box;text-align:center;padding:.95rem .3rem;font:600 .9rem/1.2 "Hind Siliguri","Noto Sans Bengali",sans-serif;color:var(--pt);border-top:3px solid transparent;cursor:pointer}',
'@ .zqt button.on{color:var(--pg);border-top-color:var(--pg)}',
'@ .zqe,@ .zqh2{margin:.5rem .2rem;color:var(--pm);font:500 .95rem/1.5 "Hind Siliguri",sans-serif}',
/* question bank */
'@ .zqq{max-width:760px;margin:0 auto;font-family:"Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif}',
'@ .zqsr{display:flex;align-items:center;gap:.6rem;padding:.7rem 1rem;border-radius:999px;background:#ececec;color:#555;margin:.2rem 0 1rem}',
'@D .zqsr{background:#1a2342;color:#c7d0f0}',
'@ .zqsr svg{width:20px;height:20px;flex:none}@ .zqsr input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:1rem;outline:0;color:inherit}',
'@ .zqgr{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}',
'@ .zqsc{all:unset;box-sizing:border-box;position:relative;min-height:128px;padding:1rem;border-radius:20px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;background:linear-gradient(145deg,var(--g1),var(--g2));overflow:hidden}',
'@ .zqsc b{font:700 1.22rem/1.3 "Hind Siliguri","Noto Sans Bengali",sans-serif;color:#fff}@ .zqsc small{font:500 .85rem/1.2 "Hind Siliguri",sans-serif;color:rgba(255,255,255,.85);margin-top:.15rem}',
'@ .zqn{align-self:flex-start;display:inline-flex;align-items:center;gap:.35rem;margin-top:.6rem;padding:.28rem .7rem;border-radius:12px;background:#fff;color:#14213d;font:700 .9rem/1 "Hind Siliguri",sans-serif}@ .zqn svg{width:16px;height:16px}',
'@ .zqr{padding:.8rem 1rem;margin:.5rem 0;border-radius:14px;background:var(--pc,#fff);border:1px solid #e3e5e8;font-family:"Hind Siliguri",sans-serif}@ .zqr small{display:block;color:#6b7280}@ .zqr b{display:block;font-weight:600;margin:.15rem 0}@ .zqr span{color:#14783d;font-weight:600}',
/* inner pages: no menu, back bar, full screen */
'@.zq-in #hmb,@.zq-in #hmd,@.zq-in #topline,@.zq-in #site-footer,@.zq-in .sf,@.zq-in #seo-static{display:none!important}',
'@ #zqbar{position:sticky;top:0;z-index:70;display:grid;grid-template-columns:48px 1fr 48px;align-items:center;padding:calc(.3rem + env(safe-area-inset-top,0px)) .4rem .3rem;background:#fff;border-bottom:1px solid #e5e7eb;color:#111827}',
'@D #zqbar{background:#0b1020;border-color:#26315a;color:#eef2ff}@D #zqbk{color:#eef2ff}',
'@ #zqbar[hidden]{display:none!important}@ #zqbar b{text-align:center;font:700 1.08rem/1.3 "Hind Siliguri","Noto Sans Bengali",sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'@ #zqbk{color:inherit}',
'@.zq-in .ctl,@.zq-own #ia{display:none!important}','@ .mbar,@ .mbar *{color:#fff!important}','@.zq-in #app{padding-top:.9rem!important}','@.zq-in #app:has(.zqs){padding-top:0!important}',
'@media(min-width:860px){@ .zqs{margin:0 auto!important;max-width:760px;min-height:calc(100vh - 56px)}@ .zqt{left:50%!important;right:auto!important;width:760px;transform:translateX(-50%)}}','@.zq-in #side{display:none!important}@.zq-in .app{display:block!important;padding-top:0!important}@.zq-in #app{padding-bottom:1.2rem!important}',
'@media(min-width:860px){@.zq-in #app{margin-left:auto!important;margin-right:auto!important}}',
/* same home order on phone and PC */
'@ #app:has(>.hx){display:flex!important;flex-direction:column}@ #app:has(>.hx)>*{order:5;min-width:0}@ #app:has(>.hx)>.ed{order:-5}@ #app:has(>.hx)>.hx{order:-4;margin-top:.2rem!important}@ #app:has(>.hx)>.apq-hm{order:-3}@ #app:has(>.hx)>.sw{order:-2}@ #app:has(>.hx)>.pw{order:-1}@ #app:has(>.hx)>.mq{order:-1}',
'@media(max-width:859px){@ #app:has(>.hx){padding-bottom:120px!important}@ #app:has(>.hx)>.hx .hx-cta a,@ #app:has(>.hx)>.hx a.btn{min-height:48px}}',
'@media(min-width:860px){@ #app:has(>.hx)>:not(.seo-h1){align-self:stretch;box-sizing:border-box;width:100%}}',
/* PC: keep exam, report, settings, login in the same shape as on the phone */
'@.auth #app{margin-left:auto!important;margin-right:auto!important}@.zq-in{min-height:100vh}',
'@media(min-width:860px){@ .zr>:not(.zr-bt):not(.zr-nv){max-width:760px;margin-left:auto!important;margin-right:auto!important}@ .zr>.zr-bt{padding-left:calc(50% - 380px);padding-right:calc(50% - 380px)}@ .zr .zr-nv .zr-sh{max-width:760px;margin:0 auto}}',
'@media(min-width:860px){@ #app .dock{left:calc(50% - 410px)!important;right:calc(50% - 410px)!important;width:auto!important;margin-left:0!important;margin-right:0!important}@ #app .pgc svg{display:block;max-width:560px;margin:0 auto}@ #app #sec-set>.card{max-width:none!important}}',
/* app card text was dark on a dark card */
'@ #app .apq-hm .t b,@ #app .apq-hm .t .s{color:#fff!important}@ #app .apq-hm .i{background:#fde68a!important;color:#1a1203!important;width:52px!important;height:52px!important;border-radius:16px!important;display:grid!important;place-items:center!important}@ #app .apq-hm a.apq-ig{background:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.45)!important}',

'@ .zr{--r1:#e91e8c;--r2:#f43f8e;margin:-.9rem calc(50% - 50vw) 0!important;min-height:100vh;padding:calc(.9rem + env(safe-area-inset-top,0px)) 1rem calc(100px + env(safe-area-inset-bottom,0px));background:radial-gradient(420px 260px at 100% 100%,rgba(244,114,182,.28),transparent 70%),linear-gradient(180deg,#fdf2f8,#fff 45%,#fdf2f8);color:#1f2937;font-family:"Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif}',
'@ .zr-top{display:flex;align-items:center;justify-content:space-between;gap:.6rem}',
'@ .zr-back{all:unset;box-sizing:border-box;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#fff;color:#be185d;box-shadow:0 6px 18px -8px rgba(190,24,93,.35);cursor:pointer}@ .zr-back svg{width:22px;height:22px}@ .zr-back:focus-visible{outline:3px solid #be185d;outline-offset:2px}@D .zr-back{background:#1a2342;color:#f9a8d4}',
'@ .zr-pill{display:flex;align-items:center;gap:.7rem;padding:.55rem 1rem;border-radius:999px;background:#fff;box-shadow:0 6px 18px -8px rgba(190,24,93,.35)}',
'@ .zr-pill i{width:1px;height:22px;background:#f9c6df}@ .zr-t{display:inline-flex;align-items:center;gap:.4rem;color:#be185d;font-weight:700}@ .zr-t svg{width:22px;height:22px}@ .zr-t b{font-size:1.05rem}@ .zr-c{color:#6b7280;font-weight:600}@ .zr-c b{color:#be185d}',
'@ .zr-sub{all:unset;box-sizing:border-box;padding:.7rem 1.1rem;border-radius:999px;background:linear-gradient(135deg,var(--r1),var(--r2));color:#fff;font:700 .98rem/1 "Hind Siliguri",sans-serif;box-shadow:0 8px 18px -8px rgba(190,24,93,.7);cursor:pointer}',
'@ .zr-chips{display:flex;gap:.6rem;margin:.9rem 0 .6rem}@ .zr-ch{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:.4rem;padding:.45rem .8rem;border-radius:12px;background:#fff;box-shadow:0 3px 10px -6px rgba(190,24,93,.4);color:#4b5563;font:500 .85rem/1.2 "Hind Siliguri",sans-serif;max-width:60%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}@ .zr-ch svg{width:16px;height:16px;flex:none}@ .zr-ch.fl{margin-left:auto;cursor:pointer}@ .zr-ch.fl.on{background:#fff1e0;color:#c2410c}',
'@ .zr-bar{height:5px;border-radius:9px;background:#fbd3e6;overflow:hidden}@ .zr-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--r1),var(--r2));transition:width .3s}',
'@ .zr-q{margin:1.3rem 0 1.2rem;font:600 1.35rem/1.6 "Hind Siliguri","Noto Sans Bengali",sans-serif;color:#1f2937}',
'@ .zr-o{display:grid;gap:.8rem}@ .zr-opt{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:.9rem;width:100%;min-height:58px;padding:.7rem .9rem;border-radius:18px;background:#fff;border:1.5px solid transparent;box-shadow:0 6px 16px -10px rgba(15,23,42,.35);cursor:pointer;-webkit-tap-highlight-color:transparent}',
'@ .zr-l{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#fff;border:1.5px solid #e5e7eb;color:#374151;font:600 1rem/1 "Hind Siliguri",sans-serif}@ .zr-x{flex:1;font:500 1.08rem/1.45 "Hind Siliguri","Noto Sans Bengali",sans-serif;color:#1f2937}',
'@ .zr-opt.on{background:#fde7f3;border-color:#f472b6}@ .zr-opt.on .zr-l{border-color:var(--r1);color:var(--r1)}@ .zr-opt.on .zr-x{color:#9d174d;font-weight:600}@ .zr-k{flex:none;width:26px;height:26px;color:var(--r1)}',
'@ .zr-w{min-height:1.2rem;margin:.6rem 0 0;text-align:center;color:#be185d;font-weight:600;font-size:.9rem}',
'@ .zr-bt{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:.6rem;padding:.8rem 1rem calc(.8rem + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,transparent,#fdf2f8 35%)}',
'@ .zr-bt button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:.4rem;min-height:48px;padding:0 1.1rem;border-radius:999px;background:#fff;box-shadow:0 6px 16px -8px rgba(190,24,93,.45);color:#be185d;font:700 .98rem/1 "Hind Siliguri",sans-serif;cursor:pointer}@ .zr-bt svg{width:20px;height:20px}@ .zr-bt button[disabled]{opacity:.45}@ .zr-bt button.zr-gr{width:54px;min-width:54px;padding:0;border-radius:16px}@ .zr-nx{background:linear-gradient(135deg,var(--r1),var(--r2))!important;color:#fff!important}',
'@ .zr-bd{position:absolute;inset:0}@ .zr-sh{position:relative}@ .zr-nv{position:fixed;inset:0;z-index:90;display:flex;align-items:flex-end;background:rgba(15,23,42,.45)}@ .zr-sh{width:100%;max-height:70vh;overflow:auto;padding:1.1rem 1rem calc(1.2rem + env(safe-area-inset-bottom,0px));border-radius:24px 24px 0 0;background:#fff}',
'@ .zr-g{display:grid;grid-template-columns:repeat(5,1fr);gap:.6rem;margin:.8rem 0}@ .zr-g button{all:unset;box-sizing:border-box;text-align:center;padding:.7rem 0;border-radius:12px;background:#f3f4f6;color:#374151;font-weight:700;cursor:pointer}@ .zr-g .a{background:#fbcfe8;color:#9d174d}@ .zr-g .f{box-shadow:inset 0 0 0 2px #fb923c}@ .zr-g .c{outline:2px solid var(--r1)}@ .zr-sh small{color:#6b7280}',
/* question look like the reference (card + round ক খ গ ঘ options, green selected) */
'@ .mq{background:var(--card,#fff)!important;border:0!important;border-radius:20px!important;box-shadow:0 2px 14px rgba(15,23,42,.08)!important;padding:1.05rem 1rem 1.1rem!important}',
'@ .mq .mqt,@ .mqt{font-family:"Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif!important;font-size:1.14rem!important;line-height:1.65!important;margin:.55rem 0 .85rem!important;color:#111827}',
'@ .mq .mqt b,@ .mqt b{font-weight:600!important}',
'@D .mqt{color:#eef2ff}',
'@ .mopts{display:grid!important;gap:.62rem!important}',
'@ .mopt{display:flex!important;align-items:center!important;gap:.8rem!important;width:100%!important;min-height:54px!important;padding:.62rem .95rem!important;border:0!important;border-radius:16px!important;background:#f1f3f2!important;box-shadow:none!important;text-align:left!important;color:#111827!important;font-family:"Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif!important}',
'@D .mopt{background:#1a2342!important;color:#eef2ff!important}',
'@ .mopt .lt{flex:none!important;width:36px!important;height:36px!important;border-radius:50%!important;border:1.6px solid #9ca3af!important;background:#fff!important;color:#374151!important;display:grid!important;place-items:center!important;font:600 1rem/1 "Hind Siliguri",sans-serif!important}',
'@ .mopt .tx{flex:1!important;font-size:1.05rem!important;font-weight:500!important;line-height:1.5!important;color:inherit!important}',
'@ .mopt .ck{display:none!important}',
'@ .mopt.sel,@ .mopt.ok{background:#14783d!important;color:#fff!important}',
'@ .mopt.sel .tx,@ .mopt.ok .tx{color:#fff!important}',
'@ .mopt.sel .lt,@ .mopt.ok .lt{background:transparent!important;border-color:#fff!important;color:#fff!important}',
'@ .mopt.err{background:#c62828!important;color:#fff!important}@ .mopt.err .tx{color:#fff!important}@ .mopt.err .lt{background:transparent!important;border-color:#fff!important;color:#fff!important}'
].join('\n').replace(/@D/g,PD).replace(/@(?=[ .])/g,P);
var st=document.createElement('style');st.id='zq-css';st.textContent=css;document.head.appendChild(st);
render();
})();