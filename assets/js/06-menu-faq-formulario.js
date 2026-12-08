const WA = '5521981003065';

// ── NAV TOGGLE ──
function toggleNav(){
  const links = document.getElementById('nav-links');
  const btn = document.getElementById('nav-toggle');
  const isOpen = links.classList.toggle('open');
  if(btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  btn.textContent = isOpen ? '✕' : '☰';
  // Outside-click to close
  if(isOpen){
    setTimeout(()=>{
      document.addEventListener('click', _navOutside, {once:true, capture:true});
    }, 10);
  }
}
function closeNav(){
  document.getElementById('nav-links').classList.remove('open');
  const btn = document.getElementById('nav-toggle');
  if(btn){btn.textContent='☰';btn.setAttribute('aria-expanded','false');}
}
function _navOutside(e){
  const nav = document.querySelector('nav');
  if(nav && !nav.contains(e.target)) closeNav();
}

// ── FAQ ──
function toggleFaq(button) {
    const item = button.closest(".faq-item");
    const answer = item.querySelector(".faq-a");

    if (item.classList.contains("open")) {
        // Close
        answer.style.height = answer.scrollHeight + "px";

        requestAnimationFrame(() => {
            item.classList.remove("open");
            answer.style.height = "0px";
        });

    } else {
        // Open
        item.classList.add("open");

        answer.style.height = "0px";

        requestAnimationFrame(() => {
            answer.style.height = answer.scrollHeight + "px";
        });
    }
}

// ── MODAL ──
const modalConfigs = {
  avulsa:{title:'Agendar Aula',offer:'1ª aula · R$120 (40% OFF)',sub:'1h individual de introdução',msg:'Olá! Vim pelo site e quero marcar minha 1ª aula avulsa (R$120). Meus dias e horários livres: '},
  start:{title:'Mensal Start',offer:'Mensal Start',sub:'R$690/mês',msg:'Olá! Vim pelo site e quero começar o Mensal Start (5 aulas por mês). Meus dias e horários livres: '},
  pro:{title:'Mensal Pro',offer:'Mensal Pro · Para evoluir',sub:'R$1.350/mês',msg:'Olá! Vim pelo site e quero o Mensal Pro (10 aulas por mês). Meus dias e horários livres: '},
  elite:{title:'Signature',offer:'Signature · 3 vagas',sub:'R$3.000/mês',msg:'Olá! Vim pelo site e quero entrar na lista do Signature (20 aulas). Meus dias e horários livres: '},
  kids:{title:'Aulas Kids',offer:'Moon Kids · Turma',sub:'Turma a partir de R$270/mês',msg:'Olá! Vim pelo site e quero saber da turma Moon Kids. Idade da criança: '},
  grupo:{title:'Aulas em Grupo',offer:'Duo · Trio · Squad',sub:'A partir de R$70/pessoa',msg:'Olá! Vim pelo site e quero marcar uma aula em grupo. Quantas pessoas: '},
  'ebook-primeiros-metros':{title:'Primeiros Metros',offer:'E-book Primeiros Metros',sub:'R$29,97',msg:'Olá! Vim pelo site e quero comprar o e-book Primeiros Metros (R$29,97).'},
  'ebook-mentoria':{title:'O Cérebro que Não Sente Medo',offer:'E-book O Cérebro que Não Sente Medo',sub:'R$29,97',msg:'Olá! Vim pelo site e quero comprar o e-book O Cérebro que Não Sente Medo (R$29,97).'},
};
let currentModalType = 'avulsa';

function openModal(type){
  currentModalType = type || 'avulsa';
  const cfg = modalConfigs[currentModalType] || modalConfigs.avulsa;
  document.getElementById('modal-title').textContent = cfg.title;
  document.getElementById('modal-offer').textContent = cfg.offer;
  // sub hidden
  const isEbook = type && type.startsWith('ebook');
  document.getElementById('form-nivel-group').style.display = isEbook ? 'none' : 'block';
  document.getElementById('form-objetivo-group').style.display = isEbook ? 'none' : 'block';
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  // GA
  if(typeof gtag!=='undefined') gtag('event','modal_open',{event_category:'conversion',event_label:type});
}
function closeModal(){
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}
function closeModalOutside(e){
  if(e.target===document.getElementById('modal')) closeModal();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeModal()});

function submitForm(){
  const nome = document.getElementById('form-nome').value.trim();
  const tel = document.getElementById('form-tel').value.trim();
  if(!nome){alert('Por favor, informe seu nome.');return;}
  if(!tel){alert('Por favor, informe seu WhatsApp.');return;}
  const emailEl = document.getElementById('form-email');
  const email = emailEl ? emailEl.value.trim() : '';
  if(email){ try{ if(window.KMOON && KMOON.subscribe) KMOON.subscribe('ebook',{name:nome,email:email,phone:tel}); }catch(e){} }
  const cfg = modalConfigs[currentModalType] || modalConfigs.avulsa;
  const nivel = document.getElementById('form-nivel').value;
  const objetivo = document.getElementById('form-objetivo').value;
  let msg = cfg.msg;
  if(nome) msg += `\n\nNome: ${nome}`;
  if(tel) msg += `\nTelefone: ${tel}`;
  if(nivel) msg += `\nNível: ${nivel}`;
  if(objetivo) msg += `\nObjetivo: ${objetivo}`;
  // Append gclid/UTM for Google Ads attribution
  msg += window.KMOON_ORIGEM ? KMOON_ORIGEM() : '';
  if(typeof gtag!=='undefined'){
    kmoonConv('whatsapp');
    gtag('event','whatsapp_click',{event_category:'conversion',event_label:currentModalType});
  }
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');
  closeModal();
}



// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');revealObserver.unobserve(e.target);}});
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(el=>revealObserver.observe(el));

// ── STICKY CTA: show/hide with hero scroll; lift wa-float above bar on desktop ──
const heroSection = document.getElementById('hero');
const stickyCta = document.getElementById('sticky-cta');
const waFloat = document.querySelector('.wa-float');
const stickyObserver = new IntersectionObserver(entries=>{
  const stickyVisible = !entries[0].isIntersecting;
  
  // On desktop (wa-float visible), move it above sticky bar to avoid overlap
  if(waFloat){
    waFloat.style.bottom = '1.5rem';
  }
},{threshold:0.1});
stickyObserver.observe(heroSection);


const faqGrid = document.querySelector(".faq-grid");
const faqItems = [...faqGrid.querySelectorAll(".faq-item")];

const leftColumn = document.createElement("div");
const rightColumn = document.createElement("div");

leftColumn.classList.add("faq-column");
rightColumn.classList.add("faq-column");

faqItems.forEach((item, index) => {
    if (index % 2 === 0) {
        leftColumn.appendChild(item);
    } else {
        rightColumn.appendChild(item);
    }
});

faqGrid.append(leftColumn, rightColumn);