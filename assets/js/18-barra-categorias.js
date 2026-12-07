/* v20: aba fixa de categorias, só dentro dos planos, acende a categoria logo abaixo dela */
(function(){
var nav=document.querySelector('body>nav')||document.querySelector('nav');
function navb(){return nav?Math.max(0,Math.round(nav.getBoundingClientRect().bottom)):0;}
var b0=document.getElementById('kbar0'),secs=document.getElementById('caso-panes'),panes=[].slice.call(secs.querySelectorAll('.cat-pane'));
var bf=b0.cloneNode(true);bf.id='kbarF';bf.setAttribute('aria-hidden','true');document.body.appendChild(bf);
var links=[].slice.call(document.querySelectorAll('.kbar a'));
function bh(){return b0.offsetHeight;}
function goTo(t){var el=document.querySelector('#p-'+t+' .ph');if(!el)return;var y=scrollY+el.getBoundingClientRect().top-navb()-bh()-10;scrollTo({top:Math.max(0,y),behavior:'smooth'});try{gtag('event','caso_escolhido',{caso:t});}catch(e){}}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();goTo(a.getAttribute('data-go'));});});
[].forEach.call(document.querySelectorAll('.door'),function(a){a.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();goTo(a.getAttribute('data-go'));},true);});
var last='';
function upd(){var n=navb(),h=bh(),r0=b0.getBoundingClientRect(),r=secs.getBoundingClientRect();
 var on=r0.top<n&&r.bottom>n+h+40;bf.style.top=n+'px';bf.classList.toggle('show',on);
 var line=n+h+12,cur=panes[0];panes.forEach(function(p){if(p.getBoundingClientRect().top<=line)cur=p;});
 var t=cur.getAttribute('data-t');if(t!==last){last=t;links.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-go')===t);});
}}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();
