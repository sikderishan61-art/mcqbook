
(function(){
 if(typeof NAV==='undefined'||typeof views==='undefined')return;
 for(var i=NAV.length-1;i>=0;i--){if(NAV[i][0]==='premium'||NAV[i][0]==='setup')NAV.splice(i,1);else if(NAV[i][0]==='founder'){NAV[i][1]='পরিচিতি · প্রিমিয়াম · সেটিংস';NAV[i][2]='পরিচিতি'}}
 var F0=views.founder,P0=views.premium,S0=views.setup,want='';
 views.founder=function(){
  var h='<div class="abm-tabs"><a href="#/founder" data-abm="sec-about">পরিচিতি</a><a href="#/founder" data-abm="sec-prem">প্রিমিয়াম</a><a href="#/founder" data-abm="sec-set">সেটিংস</a></div>';
  h+='<div id="sec-about"><div class="abm-h a">👤 পরিচিতি · প্রতিষ্ঠাতা</div>'+F0()+'</div>';
  try{h+='<div id="sec-prem"><div class="abm-h">👑 প্রিমিয়াম</div>'+P0()+'</div>'}catch(e){}
  try{h+='<div id="sec-set"><div class="abm-h s">⚙️ সেটিংস</div>'+S0()+'</div>'}catch(e){}
  return h};
 function jump(id){if(!id)return;setTimeout(function(){var e=document.getElementById(id);if(e)e.scrollIntoView()},120)}
 function to(id){want=id;if(location.hash==='#/founder'){render();jump(id);want=''}else location.hash='#/founder'}
 views.premium=function(){setTimeout(function(){to('sec-prem')},0);return ''};
 views.setup=function(){setTimeout(function(){to('sec-set')},0);return ''};
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-abm]');if(!a)return;e.preventDefault();jump(a.getAttribute('data-abm'))});
 addEventListener('hashchange',function(){if(want&&location.hash==='#/founder'){jump(want);want=''}});
 var t=document.querySelector('#topline a[href="#/founder"] span');if(t)t.textContent='পরিচিতি';
 if(location.hash==='#/premium'||location.hash==='#/setup')location.hash='#/founder';
 render();
})();
