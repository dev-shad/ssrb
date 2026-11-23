(function(){
var T=[
{n:'Fire protection',i:'alarm',d:'Suppression, sprinkler and alarm systems, pumps and hydrants, designed to code and installed to approved plans.',c:['Fire suppression','Sprinkler systems','Fire pumps','Fire hydrants','Extinguishers','Fire safety equipment','Warning devices']},
{n:'Plumbing and water',i:'pipes2',d:'Water supply, sanitary and storm drainage, pumps and fixtures for towers, warehouses, hospitals and hotels.',c:['Plumbing','Water systems','Steel pipes','Valves','Waterproofing']},
{n:'Electrical and data',i:'rack',d:'Power distribution, structured cabling, security and communications, from transformers to panel boards.',c:['Electrical works','Transformers','Panel boards','Cabling systems','CCTV','Solar systems','Generator sets']},
{n:'Mechanical',i:'trench',d:'Air conditioning and ducting works for malls, towers and industrial buildings.',c:['Air conditioning installation','Ducting works']},
{n:'Structures and supply',i:'helmet',d:'Prefabricated containers and houses, plus everything a site needs, from roofing and paint to industrial tools.',c:['Prefabricated containers','Prefabricated houses','Roofing','Paints','Industrial tools','Hardware equipment']}];
var IM={alarm:'assets/img/alarm.jpg',pipes2:'assets/img/pipes2.jpg',rack:'assets/img/rack.jpg',trench:'assets/img/trench.jpg',helmet:'assets/img/helmet.jpg'};
var tabs=document.getElementById('tabs'),tp=document.getElementById('tp');
function show(k){[].forEach.call(tabs.children,function(b,j){b.setAttribute('aria-selected',j===k)});var t=T[k];
tp.innerHTML='<div class="fr fade"><img class="flat" src="'+IM[t.i]+'" alt=""></div><div class="txt fade"><h3>'+t.n+'</h3><p>'+t.d+'</p><div class="chips">'+t.c.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div></div>'}
T.forEach(function(t,k){var b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-controls','tp');b.textContent=t.n;b.onclick=function(){show(k)};tabs.appendChild(b)});show(0);

var nav=document.getElementById('nav'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,tick=0;
var bgs=[].slice.call(document.querySelectorAll('[data-bg]')),ps=[].slice.call(document.querySelectorAll('[data-p]')),cs=[].slice.call(document.querySelectorAll('[data-c]'));
function f(){tick=0;var y=scrollY,vh=innerHeight;nav.classList.toggle('solid',y>40);if(reduce)return;
bgs.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;e.style.transform='translate3d(0,'+(-r.top*parseFloat(e.dataset.bg)).toFixed(1)+'px,0)'});
ps.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;var s=parseFloat(e.dataset.p);e.style.transform=e.tagName==='IMG'?'scale(1.3) translate3d(0,'+((vh/2-(r.top+r.height/2))*s).toFixed(1)+'px,0)':'translate3d(0,'+(y*s).toFixed(1)+'px,0)'});
cs.forEach(function(e){var r=e.parentElement.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)return;e.style.transform='translate3d(0,'+((vh/2-(r.top+r.height/2))*parseFloat(e.dataset.c)).toFixed(1)+'px,0)'})}
addEventListener('scroll',function(){if(!tick){tick=1;requestAnimationFrame(f)}},{passive:true});addEventListener('resize',f);f();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);var el=e.target,t=+el.dataset.n,x=el.dataset.x||'',s=performance.now();if(reduce){el.textContent=t+x;return}(function st(n){var p=Math.min((n-s)/1200,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+(p===1?x:'');if(p<1)requestAnimationFrame(st)})(s)})},{threshold:.5});
document.querySelectorAll('[data-n]').forEach(function(n){io2.observe(n)});
})();
