(function(){
'use strict';
if(typeof views==='undefined'||!views.home)return;
var HW={off:0},BN='০১২৩৪৫৬৭৮৯',WD=['রবি','সোম','মঙ্গল','বুধ','বৃহ','শুক্র','শনি'],MO=['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];
function nb(x){return String(x).replace(/\d/g,function(c){return BN[c]})}
function dk(t){var d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()}
function addD(t,n){var d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n).getTime()}
function card(){
  var A=(S&&S.attempts)||[],pts={},tot=0,q=0,ok=0,now=Date.now(),td=dk(now);
  A.forEach(function(a){var k=dk(a.date),s=+a.score||0;pts[k]=(pts[k]||0)+s;tot+=s;q+=+a.total||0;ok+=s});
  var d0=addD(td,-new Date(td).getDay()+7*HW.off),days=[],i;
  for(i=0;i<7;i++)days.push(addD(d0,i));
  var v=days.map(function(t){return t<=td?(pts[t]||0):null}),mx=1;
  v.forEach(function(x){if(x!==null&&x>mx)mx=x});
  var W=340,HT=178,X=function(k){return 26+k*(W-52)/6},Y=function(x){return 128-(x/mx)*92};
  var pr=[];v.forEach(function(x,k){if(x!==null)pr.push([X(k),Y(x),x])});
  var path=pr.map(function(p,k){return(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' ');
  var area=pr.length>1?path+' L'+pr[pr.length-1][0].toFixed(1)+' 130 L'+pr[0][0].toFixed(1)+' 130 Z':'';
  var st=0,t=pts[td]?td:addD(td,-1);while(pts[t]){st++;t=addD(t,-1)}
  var pr0=S&&S.profile||{},nm=String(pr0.name||'').trim()||'বন্ধু',acc=q?Math.round(100*ok/q):0;
  var f=function(x){var s=new Date(x);return nb(s.getDate())+' '+MO[s.getMonth()]};
  var svg='<svg viewBox="0 0 '+W+' '+HT+'" role="img" aria-label="দৈনিক পয়েন্টের গ্রাফ"><defs><linearGradient id="hwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4a33a" stop-opacity=".38"/><stop offset="1" stop-color="#f4a33a" stop-opacity="0"/></linearGradient></defs>'
   +'<line class="hw-gl" x1="14" x2="'+(W-14)+'" y1="130" y2="130" stroke-width="1"/>'
   +(area?'<path d="'+area+'" fill="url(#hwg)"/>':'')
   +(pr.length>1?'<path class="hw-ln" pathLength="1" d="'+path+'"/>':'')
   +pr.map(function(p){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="5" fill="#a8641e" stroke="#fff" stroke-width="1.5"/><text class="hw-v" x="'+p[0].toFixed(1)+'" y="'+Math.max(12,p[1]-10).toFixed(1)+'" text-anchor="middle">'+nb(p[2].toFixed(2))+'</text>'}).join('')
   +days.map(function(t,k){var on=t===td,x=X(k).toFixed(1);return (on?'<rect x="'+(X(k)-19).toFixed(1)+'" y="140" width="38" height="34" rx="9" fill="#166534"/>':'')+'<text class="hw-dn'+(on?' hw-tn':'')+'" x="'+x+'" y="156" text-anchor="middle">'+nb(new Date(t).getDate())+'</text><text class="hw-wd'+(on?' hw-tn':'')+'" x="'+x+'" y="169" text-anchor="middle">'+WD[k]+'</text>'}).join('')+'</svg>';
  return '<section class="hw" id="hw" aria-label="সাপ্তাহিক রিপোর্ট"><div class="hw-h"><span class="hw-av">'+esc(nm.charAt(0).toUpperCase())+'</span><div class="hw-nm"><b>'+esc(nm)+'</b><small>SSC</small></div><a class="hw-go" href="#/report">পুরো রিপোর্ট</a></div>'
   +'<div class="hw-st"><div>'+et('star')+'<span><b>'+nb(+tot.toFixed(1))+'</b>পয়েন্ট</span></div><div>'+et('pencil')+'<span><b>'+nb(A.length)+'</b>পরীক্ষা</span></div><div>'+et('target')+'<span><b>'+nb(acc)+'%</b>সঠিক</span></div><div>'+et('flame')+'<span><b>'+nb(st)+'</b>স্ট্রিক</span></div></div>'
   +'<div class="hw-c"><div class="hw-t"><button type="button" class="hw-n" data-hw="prev" aria-label="আগের সপ্তাহ">‹</button><h3>দৈনিক পয়েন্ট</h3><button type="button" class="hw-n" data-hw="next" aria-label="পরের সপ্তাহ"'+(HW.off>=0?' disabled':'')+'>›</button></div>'
   +'<p class="hw-r">'+f(days[0])+' - '+f(days[6])+'</p>'+svg+(A.length?'':'<p class="hw-ms">প্রথম পরীক্ষা দিলেই আজকের পয়েন্ট এখানে আঁকা হবে</p>')+'</div></section>';
}
var prev=views.home;
views.home=function(){var h=prev.apply(this,arguments),c;try{c=card()}catch(e){return h}
  var i=h.indexOf('<section class="ed" id="ed"');
  if(i>=0){var j=h.indexOf('</section>',i);if(j>=0){j+=10;return h.slice(0,j)+c+h.slice(j)}}
  return c+h};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-hw]');if(!b||b.disabled)return;
  HW.off+=b.getAttribute('data-hw')==='prev'?-1:1;if(HW.off>0)HW.off=0;
  var el=document.getElementById('hw');if(el){var t=document.createElement('div');t.innerHTML=card();el.replaceWith(t.firstChild)}});
try{render()}catch(e){}
})();
