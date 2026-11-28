(function(){
var NM=['Fire sprinkler system', 'Fire pumps', 'Valves', 'Steel pipes', 'Transformers', 'Panel boards', 'Generator sets', 'CCTV', 'Prefabricated containers', 'Prefabricated houses'],CT=['Fire protection', 'Fire protection', 'Plumbing and water', 'Plumbing and water', 'Electrical and power', 'Electrical and power', 'Electrical and power', 'Electrical and power', 'Structures', 'Structures'],N=NM.length,step=360/N;
var sec=document.getElementById('products'),ring=document.getElementById('rg');if(!sec||!ring)return;
var cards=[].slice.call(ring.children),nm=document.getElementById('pn2'),ct=document.getElementById('pc2'),no=document.getElementById('pno'),bar=document.getElementById('pbar');
var cur=0,act=-1,vis=false,run=false,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function prog(){var r=sec.getBoundingClientRect(),h=sec.offsetHeight-innerHeight;return Math.min(1,Math.max(0,-r.top/h))}
function set(i){if(i===act)return;act=i;cards.forEach(function(c,k){c.classList.toggle('on',k===i)});nm.textContent=NM[i];ct.textContent=CT[i];no.textContent=(i+1<10?'0':'')+(i+1)+' / '+N;[nm,ct].forEach(function(e){e.classList.remove('sw');void e.offsetWidth;e.classList.add('sw')})}
function loop(){if(run||!vis)return;run=true;(function t(){if(!vis){run=false;return}var p=prog(),tg=p*(N-1)*step;cur+=(tg-cur)*.09;ring.style.transform='rotateX(-6deg) rotateY('+(-cur).toFixed(2)+'deg)';bar.style.transform='scaleX('+p.toFixed(3)+')';set(Math.min(N-1,Math.max(0,Math.round(cur/step))));requestAnimationFrame(t)})()}
if(!reduce)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)loop()},{rootMargin:'100px'}).observe(sec);
var st=[].slice.call(document.querySelectorAll('#bld .stack i')),bp=document.getElementById('bpc'),tk=0;
function bf(){tk=0;var m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0,n=Math.round(p*st.length);st.forEach(function(e,i){e.classList.toggle('on',i<n)});bp.textContent=Math.round(p*100)+'%'}
addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(bf)}},{passive:true});bf();
})();
