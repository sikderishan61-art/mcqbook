
(function(){
 var app=document.getElementById('app');if(!app)return;
 var UNITS={m:1,s:1,h:1,g:1,kg:1,N:1,J:1,W:1,V:1,A:1,C:1,K:1,L:1,l:1,cm:1,km:1,mm:1,mol:1,Hz:1,Pa:1,hr:1,min:1,sec:1,mL:1,ml:1,dm:1,mg:1,cc:1,kJ:1,kW:1};
 var SYM={'\\times':'×','\\div':'÷','\\pi':'π','\\theta':'θ','\\alpha':'α','\\beta':'β','\\gamma':'γ','\\circ':'°','\\pm':'±','\\le':'≤','\\ge':'≥','\\leq':'≤','\\geq':'≥','\\ne':'≠','\\neq':'≠','\\approx':'≈','\\infty':'∞','\\cdot':'·','\\Delta':'Δ','\\angle':'∠','\\triangle':'△','\\sin':'sin','\\cos':'cos','\\tan':'tan','\\cot':'cot','\\sec':'sec','\\csc':'cosec','\\log':'log','\\sqrt':'√'};
 function E(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
 function grp(s,i){ // s[i]=='{' -> [inner,endIndex]
  var d=0,j=i;for(;j<s.length;j++){if(s[j]=='{')d++;else if(s[j]=='}'){d--;if(!d)break}}
  return [s.slice(i+1,j),j]}
 function tex(s){ // mini LaTeX -> html
  var o='',i=0;
  while(i<s.length){
   var c=s[i];
   if(c=='\\'){
    var m=/^\\[A-Za-z]+/.exec(s.slice(i));
    if(m){var k=m[0];
     if(k=='\\frac'||k=='\\dfrac'||k=='\\tfrac'){var j=i+k.length;while(s[j]==' ')j++;
      if(s[j]=='{'){var a=grp(s,j),b0=a[1]+1;while(s[b0]==' ')b0++;
       if(s[b0]=='{'){var b=grp(s,b0);o+='<span class="fx"><span class="fn">'+tex(a[0])+'</span><span class="fd">'+tex(b[0])+'</span></span>';i=b[1]+1;continue}}}
     if(k=='\\sqrt'){var j2=i+k.length;if(s[j2]=='{'){var g=grp(s,j2);o+='√<span class="fxr"><span class="fb">'+tex(g[0])+'</span></span>';i=g[1]+1;continue}}
     if(k=='\\text'||k=='\\mathrm'){var j3=i+k.length;if(s[j3]=='{'){var g3=grp(s,j3);o+=E(g3[0]);i=g3[1]+1;continue}}
     o+=(SYM[k]!==undefined?SYM[k]:E(k.slice(1)));i+=k.length;continue}
    o+=E(c);i++;continue}
   if((c=='^'||c=='_')&&i+1<s.length){var cl=c=='^'?'fxs':'fxu',t;
    if(s[i+1]=='{'){var g2=grp(s,i+1);t=g2[0];i=g2[1]+1}else{t=s[i+1];i+=2}
    o+='<span class="'+cl+'">'+tex(t)+'</span>';continue}
   if(c=='{'||c=='}'){i++;continue}
   o+=E(c);i++}
  return o}
 // plain fraction detection ---------------------------------------
 var N='[0-9০-৯]+(?:\\.[0-9০-৯]+)?', T='(?:sin|cos|tan|cot|sec|cosec|log)\\s?[A-Za-zθαβ]';
 var TOK='(?:\\([^()\\/]{1,40}\\)|'+T+'|'+N+'[²³]?|[A-Za-zθαβ][²³₀-₉]?)';
 var RE=new RegExp('(?<![A-Za-z0-9০-৯.\\/_)\\u0980-\\u09FF])('+TOK+')\\s?\\/\\s?('+TOK+')(?![A-Za-z0-9০-৯\\/_(\\u0980-\\u09FF]|\\.[0-9])','g');
 function strip(t){return /^\(.*\)$/.test(t)?t.slice(1,-1):t}
 function isNum(t){return new RegExp('^'+N+'$').test(t)}
 function repl(m,a,b){
   var na=strip(a),nb=strip(b),pa=na!==a||nb!==b;
   var la=/^[A-Za-z]$/.test(a),lb=/^[A-Za-z]$/.test(b);
   if(la&&lb&&(UNITS[a]||UNITS[b]))return null;
   if(!pa&&!isNum(a)&&!isNum(b)&&!la&&!lb&&!/^(sin|cos|tan|cot|sec|cosec|log)/.test(a+b))return null;
   if(isNum(a)&&isNum(b)){var x=parseFloat(a);if(x>=1900&&x<=2100&&/^[0-9\u09E6-\u09EF]{2}$/.test(b))return null;}
   if(pa&&/^[A-Za-z]{2,}$/.test(na)&&!/^(sin|cos|tan|cot|sec|cosec|log)/.test(na))return null;
   return '<span class="fx"><span class="fn">'+E(na)+'</span><span class="fd">'+E(nb)+'</span></span>'}
 function conv(raw){
  var s=raw.replace(/\x0crac/g,'\\frac').replace(/\x09imes/g,'\\times');
  var h='',idx=0,re=/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\\frac\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g,m;
  while((m=re.exec(s))){
   h+=plain2(s.slice(idx,m.index));
   h+=m[1]!==undefined?tex(m[1]):m[2]!==undefined?tex(m[2]):tex(m[0]);
   idx=m.index+m[0].length}
  h+=plain2(s.slice(idx));return h}
 function plain2(t){ // escape then fractionise
  if(!t)return '';
  var e=E(t);return /\//.test(e)?plainHtml(t):e}
 function plainHtml(t){
  var out='',last=0,m,r2=new RegExp(RE.source,'g');
  while((m=r2.exec(t))){var r=repl(m[0],m[1],m[2]);out+=E(t.slice(last,m.index))+(r===null?E(m[0]):r);last=m.index+m[0].length}
  return out+E(t.slice(last))}
 var CAND=/\\frac|\\\(|\x0crac|[0-9০-৯A-Za-z)θαβ]\s?\/\s?[0-9০-৯A-Za-z(θαβ]/;
 var SEL='.mqt,.mopt .tx,.qo-q,.qo-b span,.mq p,.mq .fb,.card>p,.card>b,.card .mopts p,.card .mu,.qa';
 function walk(root){
  var els=root.querySelectorAll?root.querySelectorAll(SEL):[];
  for(var i=0;i<els.length;i++){var el=els[i];if(el.closest('.fx,.fxr'))continue;
   var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,list=[];
   while((n=w.nextNode())){if(n.parentNode.closest&&n.parentNode.closest('.fx,.fxr,script,style'))continue;if(CAND.test(n.nodeValue))list.push(n)}
   list.forEach(function(n){var h=conv(n.nodeValue);if(h.indexOf('class="fx')<0&&h.indexOf('class="fxr')<0&&h.indexOf('fxs')<0&&h.indexOf('fxu')<0)return;
    var sp=document.createElement('span');sp.innerHTML=h;
    while(sp.firstChild)n.parentNode.insertBefore(sp.firstChild,n);n.parentNode.removeChild(n)})}}
 // passage split: first line "উদ্দীপক:/তথ্য:/চিত্র:" -> its own box
 var PK=/^\s*(উদ্দীপক|তথ্য|চিত্র|অনুচ্ছেদ|Passage|Stimulus)\s*[:：]/;
 function pass(root){
  var bs=root.querySelectorAll?root.querySelectorAll('.mqt:not([data-ps])>b, .qo-q:not([data-ps])'):[];
  for(var i=0;i<bs.length;i++){var el=bs[i],host=el.classList.contains('qo-q')?el:el.parentNode;
   if(host.getAttribute('data-ps'))continue;host.setAttribute('data-ps','1');
   var txt=el.textContent,k=txt.indexOf('\n');if(k<0||!PK.test(txt))continue;
   var m=PK.exec(txt),p=txt.slice(m[0].length,k).trim(),q=txt.slice(k+1).replace(/^\s+/,'');
   var tgt=el;tgt.textContent='';
   var a=document.createElement('span');a.className='qpass';var lb=document.createElement('b');lb.textContent=m[1]+':';a.appendChild(lb);a.appendChild(document.createTextNode(p));
   var c=document.createElement('span');c.className='qmain';c.textContent=q;
   tgt.appendChild(a);tgt.appendChild(c)}}
 var busy=0,pend=0;
 function run(){pend=0;busy=1;try{pass(app);walk(app)}catch(e){}busy=0}
 function sched(){if(pend)return;pend=1;(window.requestAnimationFrame||setTimeout)(run)}
 new MutationObserver(function(){if(busy)return;sched()}).observe(app,{childList:true,subtree:true});
 window.mcqFx=function(s){return conv(String(s))};
 sched();
})();
