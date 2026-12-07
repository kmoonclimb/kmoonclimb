(function(){
  var EBOOKS = [
        {
      title:'Primeiros Metros',
      icon:'&#128218;', tag:'PDF DIGITAL &middot; ACESSO IMEDIATO',
      desc:'O guia completo para quem vai colocar os p&#233;s na parede pela primeira vez. T&#233;cnica real, escrita por quem escalou em competi&#231;&#227;o. Do zero &#224; primeira via.',
      features:[
        'T&#233;cnica de p&#233;s e m&#227;os: a base que ningu&#233;m ensina direito',
        'Os 4 erros que todo iniciante comete e como corrigir j&#225; na pr&#243;xima sess&#227;o',
        'Protocolo completo das 4 primeiras semanas de treino'
      ],
      priceOld:null, priceNew:'R$ 29,97', badge:'BEST SELLER',
      link:'https://pay.kiwify.com.br/AGB1Ev1',
      cta:'Quero por R$ 29,97 &#8599;'
    },
      {
      title:'O C&#233;rebro que N&#227;o Sente Medo',
      icon:'&#129504;', tag:'PDF DIGITAL &middot; ACESSO IMEDIATO',
      desc:'Alex Honnold escalou 900m do El Capitan sem corda. O medo de altura tamb&#233;m se treina: este e-book explica, em linguagem simples, como o c&#233;rebro reage ao medo e traz exerc&#237;cios pr&#225;ticos para voc&#234; usar na parede.',
      features:[
        'Como o c&#233;rebro reage ao medo de altura, explicado de forma simples',
        'Exerc&#237;cios de exposi&#231;&#227;o progressiva para fazer no gin&#225;sio',
        'Como treinar presen&#231;a total e tomar decis&#245;es sob press&#227;o'
      ],
      priceOld:null, priceNew:'R$ 29,97', badge:'PDF DIGITAL',
      link:'https://pay.kiwify.com.br/yTLx3YU',
      cta:'Quero por R$ 29,97 &#8599;'
    },
    {
      title:'5 Movimentos que V&#227;o Mudar Sua Escalada',
      icon:'', tag:'PDF DIGITAL &middot; 100% GRATUITO',
      desc:'Voc&#234; treina, se esfor&#231;a e continua travado nos mesmos movimentos. Este guia mostra os 5 ajustes t&#233;cnicos usados com os alunos para destravar a evolu&#231;&#227;o de vez.',
      features:[
        'A base dos p&#233;s: por que 80% dos problemas come&#231;am onde voc&#234; menos olha',
        'Posi&#231;&#227;o do quadril: o que atletas profissionais fazem e quase ningu&#233;m ensina',
        'Leitura de via: como planejar antes de subir e parar de improvisar'
      ],
      priceOld:null, priceNew:'GRATUITO', badge:'100% GR&#193;TIS',
      free:true,
      cta:'Quero Receber Gr&#225;tis &#8599;'
    }
  ];

  var tiles  = document.querySelectorAll('#ebookSliderTrack .ebook-tile');
  var dots   = document.querySelectorAll('#ebookDots .ebook-dot');
  var inner  = document.getElementById('ebookDetailInner');
  var dotEl  = document.getElementById('ebkDot');
  var txtEl  = document.getElementById('ebkStatusTxt');
  var current = 0, paused = false;
  var autoTimer = null, resumeTimer = null;

  function buildHTML(eb) {
    var feats = eb.features.map(function(f){ return '<li>'+f+'</li>'; }).join('');
    var savings = '';
    if (!eb.free && eb.priceOld) {
      var oldVal = parseFloat(eb.priceOld.replace('R$ ','').replace(',','.'));
      var newVal = parseFloat(eb.priceNew.replace('R$ ','').replace(',','.'));
      var pct = Math.round((1 - newVal/oldVal)*100);
      savings = '<div class="ed-savings">&#128994; Voc\u00ea economiza '+pct+'%<\/div>';
    }
    var priceSection = eb.free
      ? '<div class="ed-badge" style="background:#4caf50">100% GR&#193;TIS</div>'+
        '<div class="ed-price-new" style="color:#4caf50;font-size:1.7rem;margin-bottom:.4rem">GRATUITO</div>'+
        '<div style="font-size:.72rem;color:var(--muted);margin-bottom:1rem;line-height:1.4">Preencha nome e WhatsApp<br>e receba o PDF na hora</div>'
      : '<div class="ed-badge">'+eb.badge+'</div>'+
        (eb.priceOld?'<div class="ed-price-old">'+eb.priceOld+'</div>':'')+
        '<div class="ed-price-new">'+eb.priceNew+'</div>'+
        savings;
    var ctaEl = eb.free
      ? '<button onclick="openFreeEbookModal()" class="ed-cta" style="background:#4caf50;border:none;cursor:pointer;width:100%;box-sizing:border-box;font-size:.85rem;padding:1rem 1rem">'+eb.cta+'</button>'+
        '<div class="ed-trust-items">'+
          '<div class="ed-trust-item"><span class="eti">&#9989;</span> 100% gratuito &mdash; sem cart&atilde;o</div>'+
          '<div class="ed-trust-item"><span class="eti">&#9889;</span> Download na hora</div>'+
        '</div>'
      : '<a href="'+eb.link+'" target="_blank" rel="noopener noreferrer" class="ed-cta" style="font-size:.85rem;padding:1rem 1rem" '+
          'onclick="try{gtag(\'event\',\'ebook_compra_click\',{ebook:this.textContent});}catch(e){}">'+
          eb.cta+'</a>'+
        '<div class="ed-trust-items">'+
          '<div class="ed-trust-item"><span class="eti">&#128737;</span> Garantia de 7 dias</div>'+
          '<div class="ed-trust-item"><span class="eti">&#128274;</span> Pagamento seguro &bull; Kiwify</div>'+
          '<div class="ed-trust-item"><span class="eti">&#9889;</span> Acesso imediato ap&oacute;s a compra</div>'+
        '</div>';
    return '<div class="ed-left">'+
      '<div class="ed-tag">'+eb.icon+' '+eb.tag+'</div>'+
      '<div class="ed-title">'+eb.title+'</div>'+
      '<div class="ed-desc">'+eb.desc+'</div>'+
      '<ul class="ed-features">'+feats+'</ul>'+
    '</div>'+
    '<div class="ed-right">'+
      priceSection+
      ctaEl+
    '</div>';
  }

  function renderDetail(idx) {
    inner.classList.add('ebk-fading');
    setTimeout(function(){
      inner.innerHTML = buildHTML(EBOOKS[idx]);
      inner.classList.remove('ebk-fading');
    }, 220);
  }

  function goTo(idx) {
    current = ((idx % EBOOKS.length) + EBOOKS.length) % EBOOKS.length;
    tiles.forEach(function(t,i){ t.classList.toggle('active', i===current); });
    dots.forEach(function(d,i){ d.classList.toggle('active', i===current); });
    renderDetail(current);
    var track=document.getElementById("ebookSliderTrack");
    var at=tiles[current];
    if(track&&at) track.scrollTo({left:at.offsetLeft-(track.offsetWidth-at.offsetWidth)/2,behavior:"smooth"});
  }

  function setPaused(val) {
    paused = val;
    if(dotEl) dotEl.style.background = val ? 'var(--orange)' : '#4caf50';
    if(txtEl) txtEl.textContent = val ? 'Pausado' : 'Passando automaticamente';
  }

  function scheduleResume() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(function(){ setPaused(false); }, 8000);
  }

  document.getElementById('ebookPrev').addEventListener('click', function(){
    setPaused(true); goTo(current - 1); scheduleResume();
  });
  document.getElementById('ebookNext').addEventListener('click', function(){
    setPaused(true); goTo(current + 1); scheduleResume();
  });
  dots.forEach(function(d){
    d.addEventListener('click', function(){
      setPaused(true); goTo(parseInt(d.dataset.idx, 10)); scheduleResume();
    });
  });
  tiles.forEach(function(t){
    t.addEventListener('click', function(){
      if(!t.classList.contains('active')){
        setPaused(true); goTo(parseInt(t.dataset.idx, 10)); scheduleResume();
      }
    });
  });

  /* Initial render — synchronous first call to populate the detail panel */
  goTo(0);

  /* Auto-rotate every 3 seconds */
  autoTimer = setInterval(function(){
    if (!paused) goTo(current + 1);
  }, 3000);
}());
