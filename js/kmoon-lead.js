/* KMoon Climb — captura de leads (compartilhado por todas as páginas)
 *
 * O QUE FAZ
 *   Envia nome, e-mail e WhatsApp de quem preenche um formulário para a
 *   lista de e-mails (MailerLite), junto com a origem do visitante
 *   (utm_source / utm_campaign / gclid). Assim o contato fica guardado
 *   mesmo que a pessoa não aperte "enviar" no WhatsApp.
 *
 * O QUE VOCÊ PRECISA PREENCHER (uma vez só)
 *   No MailerLite: Formulários → Formulários incorporados → criar um
 *   formulário → aba "HTML". Copie o endereço que aparece em
 *   <form action="https://assets.mailerlite.com/jsonp/000000/forms/000000/subscribe">
 *   e cole abaixo, entre as aspas.
 *
 *   Enquanto estiver vazio, nada é enviado e as páginas continuam
 *   funcionando como antes (WhatsApp + download).
 */
window.KMOON_CONFIG = {
  // Lista "E-book grátis" (página inicial e /ebook-gratis/)
  mailerliteEbook: 'https://assets.mailerlite.com/jsonp/2534725/forms/203267145390360446/subscribe',
  // Lista "Empresas / Team Building" (/empresas/). Pode ser a mesma de cima.
  mailerliteEmpresas: '',
  // Nome dos campos personalizados criados no MailerLite (Assinantes → Campos).
  // Se não existirem, o MailerLite só ignora esses dados.
  campos: { origem: 'origem', campanha: 'campanha', empresa: 'empresa', pessoas: 'pessoas' }
};

(function () {
  'use strict';
  var KEY = 'kmoon_origem';

  // 1) guarda de onde o visitante veio, para a sessão inteira
  function lerOrigem() {
    var o = {};
    try { o = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) {}
    var q = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid'].forEach(function (k) {
      var v = q.get(k);
      if (v) o[k] = v.slice(0, 120);
    });
    if (!o.pagina) o.pagina = window.location.pathname;
    if (!o.referrer && document.referrer) {
      try { o.referrer = new URL(document.referrer).hostname; } catch (e) {}
    }
    try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
    return o;
  }
  var origem = lerOrigem();

  function rotuloOrigem() {
    if (origem.gclid) return 'google-ads';
    if (origem.utm_source) return origem.utm_source;
    if (origem.referrer && origem.referrer !== window.location.hostname) return origem.referrer;
    return 'direto';
  }

  // 2) envia para o MailerLite. Nunca trava a página: se falhar, segue o fluxo.
  function subscribe(lista, dados) {
    var cfg = window.KMOON_CONFIG || {};
    var action = lista === 'empresas' ? (cfg.mailerliteEmpresas || cfg.mailerliteEbook) : cfg.mailerliteEbook;
    if (!action || !dados || !dados.email) return Promise.resolve(false);

    var c = cfg.campos || {};
    // mesmo formato de um <form method="post"> comum, que é como o MailerLite recebe
    var fd = new URLSearchParams();
    fd.append('fields[email]', dados.email);
    if (dados.name) fd.append('fields[name]', dados.name);
    if (dados.phone) fd.append('fields[phone]', dados.phone);
    if (dados.company) fd.append('fields[company]', dados.company);
    if (c.origem) fd.append('fields[' + c.origem + ']', rotuloOrigem());
    if (c.campanha && origem.utm_campaign) fd.append('fields[' + c.campanha + ']', origem.utm_campaign);
    if (c.empresa && dados.company) fd.append('fields[' + c.empresa + ']', dados.company);
    if (c.pessoas && dados.people) fd.append('fields[' + c.pessoas + ']', dados.people);
    fd.append('ml-submit', '1');
    fd.append('anticsrf', 'true');

    var envio = fetch(action, { method: 'POST', body: fd, mode: 'no-cors', keepalive: true })
      .then(function () { return true; })
      .catch(function () { return false; });
    var limite = new Promise(function (ok) { setTimeout(function () { ok(false); }, 2500); });
    return Promise.race([envio, limite]);
  }

  // 3) conversão do Google Ads (mesmos rótulos que já estão na conta)
  function conversao(rotulo, valor) {
    try {
      if (typeof gtag === 'function') {
        var p = { send_to: 'AW-16775165166/' + rotulo };
        if (valor) { p.value = valor; p.currency = 'BRL'; }
        gtag('event', 'conversion', p);
      }
    } catch (e) {}
  }

  // 4) link de WhatsApp com a origem no fim da mensagem
  function whatsapp(msg) {
    var tag = rotuloOrigem();
    if (tag && tag !== 'direto') msg += '\n\n[origem: ' + tag + (origem.utm_campaign ? ' / ' + origem.utm_campaign : '') + ']';
    return 'https://wa.me/5521981003065?text=' + encodeURIComponent(msg);
  }

  window.KMOON = {
    origem: origem,
    rotuloOrigem: rotuloOrigem,
    subscribe: subscribe,
    conversao: conversao,
    whatsapp: whatsapp,
    listaAtiva: function () { return !!((window.KMOON_CONFIG || {}).mailerliteEbook); }
  };
})();
