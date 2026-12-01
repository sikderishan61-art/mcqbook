(function(){var b=document.getElementById('boot'),H=document.documentElement;if(!b)return;
function end(){H.classList.remove('cl-boot')}
if(/Googlebot|Mediapartners|AdsBot|Lighthouse|bingbot|HeadlessChrome/i.test(navigator.userAgent)){b.remove();end();return}
var fill=document.getElementById('bt-fill'),pc=document.getElementById('bt-pc'),st=document.getElementById('bt-st');
var first=1;try{first=!localStorage.getItem('mcqb_entry')}catch(e){}
var t0=Date.now(),p=0,tg=10,done=0,fontOk=!first,iv;
var MSG=[[28,'অ্যাপ প্রস্তুত হচ্ছে'],[60,'প্রশ্নভান্ডার সাজানো হচ্ছে'],[88,'ডিজাইন ও ফন্ট লোড হচ্ছে'],[101,'প্রায় শেষ']];
function paint(){var v=Math.min(100,Math.round(p));if(fill)fill.style.transform='scaleX('+(Math.min(p,100)/100)+')';if(pc)pc.textContent=v+'%';if(st)for(var i=0;i<MSG.length;i++)if(v<MSG[i][0]){if(st.textContent!==MSG[i][1])st.textContent=MSG[i][1];break}}
function ready(){var a=document.getElementById('app');return !!(a&&!document.getElementById('seo-static')&&a.children.length&&document.readyState!=='loading')}
function fin(){if(done)return;done=1;clearInterval(iv);tg=100;p=100;paint();setTimeout(function(){requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add('off');end();try{document.dispatchEvent(new Event('mcqb:boot-done'))}catch(e){}setTimeout(function(){b.remove()},650)})})},280)}
document.addEventListener('DOMContentLoaded',function(){tg=Math.max(tg,40)});
window.addEventListener('load',function(){tg=Math.max(tg,90)});
if(first){var fl=document.getElementById('cl-fontlink');
 var okf=function(){if(!fontOk){fontOk=1;tg=Math.max(tg,70)}},go=function(){try{Promise.all([document.fonts.load('800 24px "Anek Bangla"','বাংলা'),document.fonts.load('700 24px "Playfair Display"','MCQBook')]).then(okf,okf)}catch(e){okf()}};
 setTimeout(okf,3000);
 if(fl&&fl.sheet)go();else if(fl){fl.addEventListener('load',go);fl.addEventListener('error',okf)}else okf()}
iv=setInterval(function(){
 if(ready()&&fontOk)return fin();
 if(Date.now()-t0>9000)return fin();
 if(p<tg){p+=(tg-p)*.22+.3;if(p>tg)p=tg}else if(tg<92){tg+=.35}
 paint()},60);
tg=12;paint()})();