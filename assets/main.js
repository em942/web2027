const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
}
document.querySelectorAll('[data-image]').forEach(el=>{
  const src=el.getAttribute('data-image');
  const img=new Image();
  img.onload=()=>{
    el.style.backgroundImage=`url("${src}")`;
    el.classList.remove('placeholder');
  };
  img.src=src;
});