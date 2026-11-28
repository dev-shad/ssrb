(function(){
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;if(!fine)return;
var cur=document.getElementById('cur'),lab=document.getElementById('curl'),b=document.body;b.classList.add('hov');
var x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY},{passive:true});
(function t(){cx+=(x-cx)*.22;cy+=(y-cy)*.22;cur.style.translate=cx.toFixed(1)+'px '+cy.toFixed(1)+'px';requestAnimationFrame(t)})();
document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('a,button,input,.row,.pc,#gl');cur.classList.toggle('big',!!t);lab.textContent=!t?'':t.id==='gl'?'Drag':(t.classList.contains('row')||t.classList.contains('pc'))?'View':''});
var rows=document.querySelectorAll('.idx .row'),pv=document.getElementById('prev'),rw=document.querySelector('.idx .rows');
if(pv&&rows.length){var pi=pv.firstElementChild,px=0,py=0,tx=0,ty=0;
rows.forEach(function(r){r.addEventListener('pointerenter',function(){pi.src=r.dataset.img;pv.classList.add('on')});r.addEventListener('pointerleave',function(){pv.classList.remove('on')})});
rw.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY});
(function t(){px+=(tx-px)*.14;py+=(ty-py)*.14;pv.style.translate=(px+28).toFixed(1)+'px '+(py-130).toFixed(1)+'px';requestAnimationFrame(t)})()}
})();
