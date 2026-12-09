const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-nav');
if(toggle&&nav){
  const setMenuState=(open)=>{
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  };

  toggle.addEventListener('click',()=>{
    setMenuState(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenuState(false)));

  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open')){
      setMenuState(false);
      toggle.focus();
    }
  });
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
  '.hero h1, .section .eyebrow, .section h2, .copy-block, .section-heading > p, .service-grid article, .project-card, .text-link, .contact-form'
);

revealTargets.forEach(el=>{
  el.classList.add('reveal-on-scroll');

  if(el.matches('.hero h1, .section h2')){
    el.classList.add('reveal-primary');
  }else if(el.matches('.section .eyebrow, .copy-block, .section-heading > p, .text-link')){
    el.classList.add('reveal-secondary');
  }else{
    el.classList.add('reveal-tertiary');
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


const informe360Graphic=document.querySelector('.informe360-graphic');
if(informe360Graphic){
  if('IntersectionObserver' in window){
    const graphicObserver=new IntersectionObserver((entries,observer)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.18,rootMargin:'0px 0px -8% 0px'});
    graphicObserver.observe(informe360Graphic);
  }else{
    informe360Graphic.classList.add('is-visible');
  }
}



/* Umami: se activa cuando se incorpora el Website ID de Umami Cloud */
const umamiId=document.documentElement.dataset.umamiId;
if(umamiId){
  const umamiScript=document.createElement('script');
  umamiScript.defer=true;
  umamiScript.src='https://cloud.umami.is/script.js';
  umamiScript.dataset.websiteId=umamiId;
  umamiScript.dataset.domains=window.location.hostname;
  umamiScript.dataset.excludeSearch='true';
  document.head.appendChild(umamiScript);
}


/* Ayuda visual de scroll */
const canShowScrollHint=window.matchMedia('(pointer:fine)').matches && document.documentElement.scrollHeight>window.innerHeight+80;
if(canShowScrollHint){
  const scrollHint=document.createElement('div');
  scrollHint.className='scroll-hint';
  scrollHint.setAttribute('aria-hidden','true');
  scrollHint.innerHTML='<span class="scroll-hint-label">SCROLL</span><span class="scroll-hint-line"><span class="scroll-hint-runner"></span></span>';
  document.body.appendChild(scrollHint);

  const updateScrollHint=()=>{
    scrollHint.classList.toggle('is-hidden',window.scrollY>40);
  };
  updateScrollHint();
  window.addEventListener('scroll',updateScrollHint,{passive:true});
}

const animatedProjects = document.querySelectorAll('img[data-viewport-animation]');
if (animatedProjects.length && 'IntersectionObserver' in window) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const posters = new Map(Array.from(animatedProjects, image => [image, image.src]));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
      const visible = isIntersecting && intersectionRatio >= .4;
      target.src = visible && !reducedMotion.matches
        ? target.dataset.viewportAnimation
        : posters.get(target);
    });
  }, { threshold: .4 });

  const updateAnimations = () => {
    observer.disconnect();
    posters.forEach((poster, image) => {
      image.src = poster;
      if (!reducedMotion.matches) observer.observe(image);
    });
  };

  reducedMotion.addEventListener('change', updateAnimations);
  updateAnimations();
}
