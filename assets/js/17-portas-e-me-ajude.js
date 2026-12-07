/* Estrutura S4: portas, chips fixos, me ajude, revelar desconto ao aparecer */
(function(){
var nav=document.querySelector('body>nav')||document.querySelector('nav');function navh(){return nav?Math.max(0,nav.getBoundingClientRect().bottom):64;}
document.documentElement.style.setProperty('--navh',navh()+'px');
function go(t,pick){var el=document.getElementById('p-'+t);if(!el)return;scrollTo({top:scrollY+el.getBoundingClientRect().top-navh()-12,behavior:'smooth'});
 if(pick){var c=[].filter.call(el.querySelectorAll('.ec'),function(x){return x.querySelector('.ec-nm').textContent.indexOf(pick)>=0;})[0];if(c){c.classList.add('pick');setTimeout(function(){c.classList.remove('pick');},3500);}}
 try{gtag('event','caso_escolhido',{caso:t});}catch(e){}}
[].forEach.call(document.querySelectorAll('.door,.p-swap a'),function(a){a.addEventListener('click',function(e){e.preventDefault();go(a.getAttribute('data-go'));});});

if('IntersectionObserver' in window){
  var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io2.unobserve(en.target);document.dispatchEvent(new CustomEvent('kcaso',{detail:en.target.getAttribute('data-t')}));}});},{threshold:0.25});
 [].forEach.call(document.querySelectorAll('.p-secs .cat-pane,#p-avulsa'),function(p){io2.observe(p);});
}
var kh=document.getElementById('kh'),body=document.getElementById('kh-body');
function step1(){body.innerHTML='<h3 id="kh-t">Para quem é a aula?</h3><button class="kh-op" data-a="eu">🙋 Para mim</button><button class="kh-op" data-a="kids">🧒 Para meu filho ou filha</button><button class="kh-op" data-a="amigos">🧑‍🤝‍🧑 Para mim e amigos ou família (2 a 6)</button>';}
function step2(){body.innerHTML='<h3 id="kh-t">Você já escala?</h3><button class="kh-op" data-a="nunca">🌱 Nunca escalei ou fui poucas vezes</button><button class="kh-op" data-a="evoluir">🧗 Já escalo e quero subir de grau</button>';}
function close(){kh.classList.remove('open');kh.setAttribute('aria-hidden','true');}
document.getElementById('door-help').addEventListener('click',function(){step1();kh.classList.add('open');kh.setAttribute('aria-hidden','false');try{gtag('event','me_ajude_aberto');}catch(e){}});
kh.addEventListener('click',function(e){if(e.target===kh||e.target.classList.contains('kh-x'))return close();var b=e.target.closest('.kh-op');if(!b)return;var a=b.getAttribute('data-a');
 if(a==='eu')return step2();close();
 if(a==='kids')go('kids','Turma');else if(a==='amigos')go('amigos','Squad');else if(a==='nunca')go('avulsa','Aula avulsa');else go('evoluir','Pro');});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
