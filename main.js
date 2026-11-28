(function(){
var b=document.querySelector('.burger'),n=document.querySelector('nav');
if(b)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
function validate(f){var en=document.documentElement.lang==='en',M=en?{r:'Please fill in this field.',e:'Please enter a valid email address.',t:'Please enter a valid phone number.',c:'You must tick this box to send your request.',s:'Please choose an option.'}:{r:'Merci de compléter ce champ.',e:'Merci de saisir une adresse e-mail valide.',t:'Merci de saisir un numéro de téléphone valide.',c:'Vous devez cocher cette case pour envoyer votre demande.',s:'Merci de faire un choix.'};
var first=null;
[].forEach.call(f.querySelectorAll('input[required],select[required],textarea[required]'),function(el){
 var lab=el.closest('label'),old=lab.querySelector('.err');if(old)old.remove();
 var m='';
 if(el.type==='checkbox'){if(!el.checked)m=M.c}
 else if(!el.value.trim())m=el.tagName==='SELECT'?M.s:M.r;
 else if(el.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value))m=M.e;
 else if(el.type==='tel'&&el.value.replace(/\D/g,'').length<8)m=M.t;
 el.setAttribute('aria-invalid',m?'true':'false');
 if(m){var s=document.createElement('span');s.className='err';s.setAttribute('role','alert');s.textContent=m;lab.appendChild(s);if(!first)first=el}
});
if(first){first.focus();return false}return true}
function clr(e){var l=e.target.closest&&e.target.closest('label'),x=l&&l.querySelector('.err');if(x)x.remove();if(e.target.removeAttribute)e.target.removeAttribute('aria-invalid')}
var f=document.getElementById('lead');if(!f)return;f.addEventListener('input',clr);f.addEventListener('change',clr);
f.addEventListener('submit',function(e){e.preventDefault();if(!validate(f))return;var s=f.querySelector('.status'),btn=f.querySelector('button');btn.disabled=true;
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
if(r.ok){f.reset();s.textContent=f.dataset.ok}else{s.textContent=f.dataset.err}}).catch(function(){s.textContent=f.dataset.err}).then(function(){btn.disabled=false})});
})();(function(){
var sel='h2,.h2,.sub,.two>div,figure,.pts li,.towns li,.card,.steps li,.band .wrap>*,.art>*,.fgrid>div,form,.all';
var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('.hero')});
var t=[];els.forEach(function(e){if(e.parentElement.closest('.rv'))return;e.classList.add('rv');
 e.style.transitionDelay=Math.min([].indexOf.call(e.parentNode.children,e),4)*90+'ms';t.push(e)});
if(!('IntersectionObserver' in window)){t.forEach(function(e){e.classList.add('in')})}
else{var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 t.forEach(function(e){o.observe(e)})}
var h=document.querySelector('.top');
function s(){if(h)h.classList.toggle('sc',window.scrollY>40)}
window.addEventListener('scroll',s,{passive:true});s();
})();
