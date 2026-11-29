(function(){
var stage=document.getElementById('stage'),slides=[].slice.call(stage.querySelectorAll('section.slide')),
count=document.getElementById('count'),notes=document.getElementById('notes'),i=0;
function frags(s){return [].slice.call(s.querySelectorAll('.fragment'))}
function scale(){if(document.body.classList.contains('overview'))return;
var k=Math.min(innerWidth/1920,innerHeight/1080);
stage.style.transform='translate('+((innerWidth-1920*k)/2)+'px,'+((innerHeight-1080*k)/2)+'px) scale('+k+')'}
function show(n,end){i=Math.max(0,Math.min(slides.length-1,n));
slides.forEach(function(s,j){s.classList.toggle('active',j===i)});
frags(slides[i]).forEach(function(f){f.classList.toggle('visible',!!end)});
count.textContent=(i+1)+' / '+slides.length;
var a=slides[i].querySelector('aside');notes.textContent=a?a.textContent:'';
try{history.replaceState(null,'','#'+(i+1))}catch(e){}}
function next(){var f=frags(slides[i]).filter(function(x){return!x.classList.contains('visible')});
if(f.length){var cur=slides[i].querySelector('.current-fragment');if(cur)cur.classList.remove('current-fragment');f[0].classList.add('visible','current-fragment')}
else if(i<slides.length-1)show(i+1)}
function prev(){var v=frags(slides[i]).filter(function(x){return x.classList.contains('visible')});
if(v.length){v[v.length-1].classList.remove('visible','current-fragment')}
else if(i>0)show(i-1,true)}
document.addEventListener('keydown',function(e){
if(e.metaKey||e.ctrlKey||e.altKey)return;var k=e.key;
if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'||k===' '||k==='Enter'){e.preventDefault();next()}
else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'||k==='Backspace'){e.preventDefault();prev()}
else if(k==='Home')show(0);else if(k==='End')show(slides.length-1,true);
else if(k==='n'||k==='N')notes.hidden=!notes.hidden;
else if(k==='f'||k==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
else if(k==='o'||k==='O'||k==='Escape'){document.body.classList.toggle('overview');stage.style.transform='';scale()}});
slides.forEach(function(s,j){s.addEventListener('click',function(e){
if(document.body.classList.contains('overview')){document.body.classList.remove('overview');show(j);scale();e.stopPropagation()}})});
document.addEventListener('click',function(e){if(e.target.closest('a')||document.body.classList.contains('overview'))return;
if(e.clientX<innerWidth*.25)prev();else next()});
var tx=0;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX});
document.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50){d<0?next():prev()}});
addEventListener('resize',scale);
var h=parseInt(location.hash.slice(1),10);show(isNaN(h)?0:h-1);scale();
})();
