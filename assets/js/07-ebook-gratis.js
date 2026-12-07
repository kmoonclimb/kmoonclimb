// ── E-BOOK GRÁTIS — URL do PDF. Cole aqui o link do Google Drive / Kiwify / Dropbox ──
var EBOOK_5MOV_LINK = '/ebooks/5-movimentos-kmoon.pdf';
function openFreeEbookModal(){
  var m=document.getElementById('modal-free-ebook');
  var ff=document.getElementById('fe-form-fields');
  var fs=document.getElementById('fe-success');
  if(ff) ff.style.display='flex';
  if(fs) fs.style.display='none';
  document.getElementById('fe-nome').value='';
  document.getElementById('fe-tel').value='';
  var fem=document.getElementById('fe-email'); if(fem) fem.value='';
  m.style.display='flex';
  document.body.style.overflow='hidden';
}
function closeFreeEbookModal(){
  var m=document.getElementById('modal-free-ebook');
  m.style.display='none';
  document.body.style.overflow='';
  var ff=document.getElementById('fe-form-fields');
  var fs=document.getElementById('fe-success');
  if(ff) ff.style.display='flex';
  if(fs) fs.style.display='none';
}
function closeFreeEbookModalOutside(e){
  if(e.target===document.getElementById('modal-free-ebook')) closeFreeEbookModal();
}
function submitFreeEbook(){
  var nome=document.getElementById('fe-nome').value.trim();
  var tel=document.getElementById('fe-tel').value.trim();
  if(!nome){alert('Por favor, informe seu nome.');document.getElementById('fe-nome').focus();return;}
  if(!tel){alert('Por favor, informe seu WhatsApp.');document.getElementById('fe-tel').focus();return;}
  var email=document.getElementById('fe-email').value.trim();
  if(email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){alert('Confira o e-mail ou deixe em branco.');document.getElementById('fe-email').focus();return;}
  // Guarda o contato na lista de e-mails (n\u00e3o depende de o visitante enviar a mensagem no WhatsApp)
  if(email){ try{ if(window.KMOON && KMOON.subscribe) KMOON.subscribe('ebook',{name:nome,email:email,phone:tel}); }catch(e){} }
  // Build WhatsApp message for lead capture
  var msg='Ol\u00e1! Vim pelo site e quero o e-book GR\u00c1TIS "5 Movimentos que V\u00e3o Mudar Minha Escalada".\nNome: '+nome+'\nWhatsApp: '+tel;
  msg += window.KMOON_ORIGEM ? KMOON_ORIGEM() : '';
  // Fire Google Ads conversion + custom event
  try{gtag('event','lead_free_ebook',{event_category:'lead',event_label:'5_movimentos',value:1});}catch(e){}
  kmoonConv('ebook',{value:1,currency:'BRL'});
  // Open WhatsApp silently for lead capture (user goes directly to download)
  setTimeout(function(){ window.open('https://wa.me/5521981003065?text='+encodeURIComponent(msg),'_blank'); }, 800);
  // ── AUTO-DELIVERY: show success state with direct download link ──
  document.getElementById('fe-form-fields').style.display='none';
  var fs=document.getElementById('fe-success');
  fs.style.display='block';
  document.getElementById('fe-download-btn').href=EBOOK_5MOV_LINK;
  // Update modal title to reinforce success
  try{
    var h=document.querySelector('#modal-free-ebook [style*="1.15rem"]');
    if(h) h.innerHTML='5 Movimentos que V&#227;o<br>Mudar Sua Escalada';
  }catch(e){}
}
