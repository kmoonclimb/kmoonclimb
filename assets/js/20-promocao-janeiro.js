/* Promoção de Janeiro: mostra quantos dias faltam (prazo real, 31/01/2027 23h59 no Rio).
   Depois do prazo, avisa que acabou. O certo é subir a versão normal em 01/02. */
(function(){var fim=new Date('2027-02-01T00:00:00-03:00').getTime(),agora=Date.now(),cd=document.getElementById('pj-cd');
if(/[?&]promo=fim/.test(location.search))agora=fim+1;
if(agora<fim){if(!cd)return;var d=Math.ceil((fim-agora)/864e5);cd.textContent=d<=1?'Último dia: termina hoje às 23h59':'Termina em '+d+' dias · 31/01';cd.hidden=false;return;}
var bar=document.querySelector('#cd-bar p');if(bar)bar.textContent='A Promoção de Janeiro terminou em 31/01 · preços atuais no WhatsApp';
var box=document.getElementById('promo-janeiro');if(box){box.classList.add('pj-fim');box.innerHTML='<div class="pj-tag">Promoção encerrada</div><p class="pj-big"><b>A Promoção de Janeiro terminou em 31/01.</b></p><p class="pj-txt">Os valores com desconto desta página não valem mais. Chame no WhatsApp para os preços atuais.</p>';}
var h=document.querySelector('.pj-hero');if(h)h.remove();})();
