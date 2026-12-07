(function(){
function navH(){var h=16;['cd-bar'].forEach(function(i){var e=document.getElementById(i);if(e&&getComputedStyle(e).position==='fixed')h+=e.getBoundingClientRect().height});var n=document.querySelector('nav');if(n){var r=n.getBoundingClientRect();h=Math.max(h,r.bottom+16)}return h}
function goTo(el){var y=el.getBoundingClientRect().top+window.pageYOffset-navH();window.scrollTo({top:y,behavior:'smooth'});el.classList.add('flash');setTimeout(function(){el.classList.remove('flash')},1600)}
function sig(open){var p=document.getElementById('regras-signature'),b=document.querySelector('.sig-btn');if(!p)return;var o=(open===undefined)?p.hidden:open;p.hidden=!o;if(b){b.setAttribute('aria-expanded',o);b.textContent=o?'Regras −':'Regras +'}return p}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.sig-btn');if(b){e.preventDefault();sig();return}
 var a=e.target.closest&&e.target.closest('a[href^="#regras"]');if(!a)return;e.preventDefault();
 if(a.getAttribute('href')==='#regras-signature'){var p=sig(true);if(p)goTo(p);return}
 var d=document.getElementById('regras');if(d){d.open=true;goTo(d)}
},true);
var t=document.getElementById('tcar'),pv=document.getElementById('tprev'),nx=document.getElementById('tnext'),c=document.getElementById('tcount');
if(t){var n=t.children.length;function idx(){return Math.round(t.scrollLeft/t.clientWidth)}
function upd(){var i=idx();c.textContent=(i+1)+' / '+n;pv.disabled=i<=0;nx.disabled=i>=n-1}
function go(d){t.scrollTo({left:(idx()+d)*t.clientWidth,behavior:'smooth'})}
pv.addEventListener('click',function(){go(-1)});nx.addEventListener('click',function(){go(1)});
t.addEventListener('scroll',function(){clearTimeout(t._u);t._u=setTimeout(upd,60)});upd()}
})();
