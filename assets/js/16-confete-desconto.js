/* 3s depois de abrir o caso: confete leve e o preço cheio vira o preço da 1ª compra. Quem desativou animações vê o desconto direto. */
(function(){var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,timer=null,cols=['#FF5500','#FF8A3D','#FFC07A','#ffffff'];
function prep(pr){if(pr.querySelector('.ec-n'))return pr.querySelector('.ec-n');var c=pr.querySelector('.c'),t=c&&c.nextSibling;if(!t||t.nodeType!==3)return null;
 var n=document.createElement('span');n.className='ec-n';n.dataset.off=t.textContent.trim();n.dataset.full=pr.querySelector('.ec-old').textContent.replace(/[^0-9.]/g,'');n.textContent=n.dataset.off;pr.replaceChild(n,t);return n;}
function boom(pr){var cv=document.createElement('canvas');cv.className='kc';cv.setAttribute('aria-hidden','true');pr.appendChild(cv);
 var w=cv.width=pr.clientWidth*2,h=cv.height=280,x=cv.getContext('2d'),ox=(pr.querySelector('.ec-n').offsetLeft+pr.querySelector('.ec-n').offsetWidth)*2+30,oy=h-40,ps=[];
 for(var i=0;i<22;i++){var a=-Math.PI*(0.15+Math.random()*0.55);var v=6+Math.random()*7;ps.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.28,s:5+Math.random()*5,c:cols[i%4]});}
 var t0=performance.now();(function f(t){var k=(t-t0)/1100;x.clearRect(0,0,w,h);if(k>=1){cv.remove();return;}
  ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=0.35;p.vx*=0.98;p.r+=0.2;x.save();x.globalAlpha=(1-k)*0.85;x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
  requestAnimationFrame(f);})(t0);}
function reveal(pane){clearTimeout(pane._kt);
 var cards=[].filter.call(pane.querySelectorAll('.ec.has-off'),function(c){return c.querySelector('.ec-old')&&c.offsetParent;});
 cards.forEach(function(c){var pr=c.querySelector('.ec-pr'),n=prep(pr);if(!n)return;
  if(calm){n.textContent=n.dataset.off;pr.classList.remove('pre');c.classList.remove('pre-off');return;}
  n.textContent=n.dataset.full.replace(/\B(?=(\d{3})+(?!\d))/g,'.');n.classList.remove('pop');pr.classList.add('pre');c.classList.add('pre-off');});
 if(calm||!cards.length)return;
 pane._kt=setTimeout(function(){cards.forEach(function(c){var pr=c.querySelector('.ec-pr'),n=pr.querySelector('.ec-n');if(!n)return;
  n.textContent=n.dataset.off;void n.offsetWidth;n.classList.add('pop');pr.classList.remove('pre');c.classList.remove('pre-off');boom(pr);});},1500);}
document.addEventListener('kcaso',function(e){reveal(document.querySelector('.cat-pane[data-t="'+e.detail+'"]'));});
[].forEach.call(document.querySelectorAll('.cat-pane details.tr-more'),function(d){d.addEventListener('toggle',function(){if(d.open)reveal(d);});});
})();
