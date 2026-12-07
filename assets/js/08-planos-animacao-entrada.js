(function(){var p=document.getElementById('plans');if(!p)return;
if('IntersectionObserver'in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){p.classList.add('go');o.disconnect()}},{threshold:.08}).observe(p)}else p.classList.add('go');
p.querySelectorAll('.esc-chips button').forEach(function(b){b.addEventListener('click',function(){p.querySelectorAll('.esc-chips button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f;
p.querySelectorAll('.ec').forEach(function(c){c.classList.toggle('dim',f!=='all'&&c.dataset.f!==f)})})})})();
