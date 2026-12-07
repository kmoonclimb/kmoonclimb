(function(){var fr=document.getElementById('loc-iframe'),op=document.getElementById('loc-open');if(!op)return;
[].forEach.call(document.querySelectorAll('.loc-tab[data-q]'),function(b){b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click();}});b.addEventListener('click',function(){
 [].forEach.call(document.querySelectorAll('.loc-tab[data-q]'),function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});
 var q=b.getAttribute('data-q');if(fr)fr.src='https://www.google.com/maps?q='+q+'&output=embed';op.href='https://www.google.com/maps/search/?api=1&query='+q;document.getElementById('loc-ph').href=op.href;});});})();
