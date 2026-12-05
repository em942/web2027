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

const revealTargets = document.querySelectorAll(
  '.hero h1, .section .eyebrow, .section h2, .copy-block, .section-heading > p, .service-grid article, .project-card'
);

revealTargets.forEach((el,index)=>{
  el.classList.add('reveal-on-scroll');
  if(el.matches('.service-grid article, .project-card')){
    el.classList.add('reveal-delay-' + ((index % 3) + 1));
  }
});

if('IntersectionObserver' in window){
  const revealObserver = new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{
    threshold:.12,
    rootMargin:'0px 0px -8% 0px'
  });

  revealTargets.forEach(el=>revealObserver.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('is-visible'));
}
