
(function(){
 var app=document.getElementById('app');if(!app)return;
 var EN={g:['#0e7490','#22d3ee']};
 function cur(){
  var h=location.hash,s='';
  try{if(h=='#/english2')return EN.g;
   s=(h=='#/exam'&&BX.sub)||(h=='#/mock'&&MK.s)||(h=='#/quick'&&QK.sub)||LN.sub||BX.sub||MK.s||QK.sub||''}catch(e){}
  try{var a=SA[s];if(a)return a.g}catch(e){}
  return null}
 function sync(){
  document.body.setAttribute('data-route',(location.hash.replace('#/','').split('?')[0])||'home');
  var g=cur(),r=document.documentElement.style;
  if(g){r.setProperty('--sg1',g[0]);r.setProperty('--sg2',g[1])}else{r.removeProperty('--sg1');r.removeProperty('--sg2')}
  var run=document.body.classList.contains('xrun'),m=app.querySelector('.mbar .row');
  if(run&&m&&!m.querySelector('.xexit')){
   var b=document.createElement('button');b.type='button';b.className='xexit';b.textContent='← ফিরে যাও';
   b.setAttribute('data-a',location.hash=='#/mock'?'mkback':'xback');m.appendChild(b)}
 }
 document.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('.xexit');
  if(x&&!confirm('পরীক্ষা বন্ধ করবে? এখনকার উত্তর হারিয়ে যাবে।')){e.stopPropagation();e.preventDefault()}},true);
 new MutationObserver(sync).observe(app,{childList:true});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 addEventListener('hashchange',function(){setTimeout(sync,0)});
 sync();
})();
