/* Endereço do Google Apps Script que grava na planilha. Vazio = só abre o WhatsApp com as respostas. */
window.KMOON_QUIZ_URL='';
(function(){
var ov=document.getElementById('kq'),form=document.getElementById('kq-f'),err=document.getElementById('kq-err'),cur=null;
function open(a){cur=a;document.getElementById('kq-plano').textContent=a.getAttribute('data-plano');ov.classList.add('open');ov.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(function(){document.getElementById('kq-nome').focus()},250);try{gtag('event','questionario_aberto',{plano:a.getAttribute('data-plano')});}catch(e){}}
function close(){ov.classList.remove('open');ov.setAttribute('aria-hidden','true');document.body.style.overflow='';}
window.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-quiz]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();open(a);},true);
ov.addEventListener('click',function(e){if(e.target===ov)close();});
ov.querySelector('.kq-x').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close();});
form.addEventListener('submit',function(e){e.preventDefault();err.textContent='';
 var d={};[].forEach.call(form.elements,function(x){if(!x.name)return;d[x.name]=x.type==='checkbox'?x.checked:x.value.trim();});
 var falta=[].filter.call(form.querySelectorAll('[required]'),function(x){return x.type==='checkbox'?!x.checked:!x.value.trim();});
 if(falta.length){err.textContent='Preencha os campos e marque a autorização para continuar.';falta[0].focus();return;}
 var saude=d.peso||d.altura||d.lesoes;
 if(saude&&!d.consentimento_saude){err.textContent='Para enviar peso, altura ou lesões, marque a autorização de dados de saúde, ou apague esses campos.';document.getElementById('kq-c2').focus();return;}
 if(!saude){d.consentimento_saude=false;}
 d.plano=cur.getAttribute('data-plano');d.data=new Date().toISOString();d.pagina=location.href.split('#')[0];
 try{var o=window.KMOON_ORIGEM?KMOON_ORIGEM():'';if(o)d.origem=o;}catch(x){}
 if(window.KMOON_QUIZ_URL){try{fetch(KMOON_QUIZ_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)});}catch(x){}}
 try{gtag('event','questionario_enviado',{plano:d.plano});}catch(x){}
 var msg='Olá! Vim pelo site e quero o '+d.plano+'.\nNome: '+d.nome+'\nIdade: '+d.idade+((d.altura||d.peso)?'\nAltura e peso: '+(d.altura?d.altura+' cm':'-')+' / '+(d.peso?d.peso+' kg':'-'):'')+'\nEscalo: '+d.tempo+(d.grau?' ('+d.grau+')':'')+'\nObjetivo: '+d.objetivo+'\nLocal: '+d.local+'\nHorários: '+d.dias+(d.lesoes?'\nLesão ou restrição: '+d.lesoes:'');
 var link=document.createElement('a');link.href='https://wa.me/5521981003065?text='+encodeURIComponent(msg);link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('data-plano',d.plano);link.style.display='none';document.body.appendChild(link);
 close();link.click();setTimeout(function(){link.remove();},1000);form.reset();
});
})();
