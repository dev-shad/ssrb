(function(){var p=document.getElementById('pre'),n=document.getElementById('pn'),b=document.body;
function go(){b.classList.add('ready');if(p){p.classList.add('done');setTimeout(function(){p.remove()},1300)}}
if(!p||matchMedia('(prefers-reduced-motion:reduce)').matches){b.classList.add('ready');if(p)p.remove();return}
var s=performance.now(),done=false;
(function t(now){var k=Math.min((now-s)/1500,1);n.textContent=Math.round(k*100);if(k<1)requestAnimationFrame(t);else if(!done){done=true;if(document.readyState==='complete')go();else addEventListener('load',go,{once:true})}})(s);
})();
