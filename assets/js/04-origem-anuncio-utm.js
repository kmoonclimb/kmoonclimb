(function(){
  var K=['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_term','utm_content'];
  var q=new URLSearchParams(location.search),o={},tem=false,salvo=null;
  K.forEach(function(k){var v=q.get(k);if(v){o[k]=v;tem=true;}});
  try{salvo=JSON.parse(localStorage.getItem('kmoon_origem')||'null');}catch(e){}
  if(tem){o.ts=Date.now();try{localStorage.setItem('kmoon_origem',JSON.stringify(o));}catch(e){}}
  else if(salvo&&Date.now()-(salvo.ts||0)<90*864e5){o=salvo;}
  window.KMOON_ORIG=o;
  window.KMOON_GCLID=o.gclid||null;window.KMOON_UTM_SOURCE=o.utm_source||null;window.KMOON_UTM_CAMPAIGN=o.utm_campaign||null;
  /* texto que vai no fim da mensagem de WhatsApp, com o identificador completo */
  window.KMOON_ORIGEM=function(){
    var p=[];K.forEach(function(k){if(o[k])p.push(k+'='+o[k]);});
    return p.length?'\n\n[Origem: '+p.join(' | ')+']':'';
  };
})();
