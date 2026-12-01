(function(){
if(typeof NAV==='undefined'||typeof views==='undefined'||typeof IC==='undefined')return;
if(!IC.qbank)IC.qbank=IC.books||IC.cal;
if(!NAV.some(function(n){return n[0]==='qbank'}))NAV.splice(2,0,['qbank','প্রশ্নব্যাংক','প্রশ্নব্যাংক']);
views.qbank=function(){return '<div class="qb-c"><h1>প্রশ্নব্যাংক</h1><p>প্রশ্নব্যাংকে এখনো কোনো প্রশ্ন যোগ করা হয়নি। প্রশ্ন যোগ হলে এখানেই পাবে।</p><a href="#/learn">বিষয় বেছে নাও</a></div>'};
var ICN=function(k){return IC[k]?ic(k):''};
var items=[['home','হোম'],['learn','পরীক্ষা'],['qbank','প্রশ্নব্যাংক'],['formula','সূত্র (Formula)'],['report','প্রোগ্রেস'],['founder','পরিচিতি · প্রিমিয়াম · সেটিংস']];
var b=document.createElement('button');b.id='hmb';b.type='button';b.setAttribute('aria-label','মেনু');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
var d=document.createElement('div');d.id='hmd';
d.innerHTML='<div class="hm-bg"></div><nav class="hm-p" aria-label="সব মেনু"><div class="hm-h"><b>MCQBook</b><button type="button" id="hmx" aria-label="বন্ধ করো">✕</button></div>'+
items.map(function(x){return '<a href="#/'+x[0]+'">'+ICN(x[0])+'<span>'+x[1]+'</span></a>'}).join('')+
'<small>দ্রুত লিংক</small><a href="#/learn">'+ICN('target')+'<span>বোর্ড প্রশ্ন</span></a><a href="#/learn">'+ICN('rocket')+'<span>মডেল টেস্ট</span></a>'+
'<button type="button" class="hm-i" id="hmi">'+ICN('bolt')+'<span>অ্যাপ ইনস্টল</span></button></nav>';
document.body.appendChild(b);document.body.appendChild(d);
function open(){d.classList.add('open');mark()}function close(){d.classList.remove('open')}
function mark(){var h=location.hash||'#/home';d.querySelectorAll('.hm-p a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===h)})}
b.onclick=open;d.querySelector('.hm-bg').onclick=close;d.querySelector('#hmx').onclick=close;
d.addEventListener('click',function(e){if(e.target.closest('a'))close()});
d.querySelector('#hmi').onclick=function(){close();var i=document.querySelector('#topline .ins');if(i)i.click()};
addEventListener('hashchange',function(){close();mark()});
render();
})();