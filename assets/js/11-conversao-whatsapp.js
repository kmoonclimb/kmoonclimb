/* Kmoon: UMA conversão do Google Ads por clique em qualquer link de WhatsApp (contato iniciado).
   O formulário (modal) dispara a sua própria em submitForm. E-book grátis = evento lead_free_ebook.
   Aula agendada e venda: importar no Google Ads como conversão offline, usando o gclid que chega na mensagem. */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(!a)return;
  var onde=a.getAttribute('data-plano')||(a.closest('[id]')||{}).id||'link';
  kmoonConv('whatsapp');try{gtag('event','whatsapp_click',{origem:onde});}catch(err){}
},true);
