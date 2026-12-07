/* Kmoon: marca a origem (Google Ads / UTM) na mensagem de WhatsApp dos planos */
(function(){function tag(){try{return window.KMOON_ORIGEM?KMOON_ORIGEM():'';}catch(e){return '';}}
document.querySelectorAll('#plans a.ec-cta[href*="wa.me"]').forEach(function(a){a.addEventListener('click',function(){var x=tag();if(!x||a.dataset.tag)return;a.dataset.tag=1;var h=a.getAttribute('href');var i=h.indexOf('text=');if(i<0)return;var msg=decodeURIComponent(h.slice(i+5).replace(/\+/g,' '))+x;a.setAttribute('href',h.slice(0,i+5)+encodeURIComponent(msg));},true);});})();
