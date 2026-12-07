/* ── CONVERSÕES DO GOOGLE ADS (ver LEIA-google-ads.md) ──
   whatsapp: conversão PRINCIPAL (contato iniciado). Já existe na conta.
   ebook:    conversão SECUNDÁRIA (lead do e-book grátis). Crie no Google Ads e cole aqui o rótulo "AW-.../xxxx".
             Enquanto estiver vazio, nada é enviado como conversão (só o evento lead_free_ebook).
   Aula marcada e venda NÃO ficam aqui: entram por importação offline usando o gclid que chega no WhatsApp. */
window.KMOON_CONV={whatsapp:'AW-16775165166/RpJdCKDT_84cEO7pgr8-',ebook:''};
window.kmoonConv=function(tipo,extra){try{var l=KMOON_CONV[tipo];if(!l)return;var o={send_to:l};
 var g=window.KMOON_ORIG||{};for(var k in (extra||{}))o[k]=extra[k];gtag('event','conversion',o);}catch(e){}};
