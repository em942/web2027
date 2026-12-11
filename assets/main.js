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


document.querySelectorAll('.project-animation-button').forEach(button => {
  const image = button.closest('.project-card').querySelector('[data-project-animation]');
  let playCount = 0;

  button.addEventListener('click', () => {
    const animation = new URL(image.dataset.projectAnimation, document.baseURI);
    animation.searchParams.set('play', String(++playCount));
    image.src = animation.href;
  });
});


/* Publicaciones: control accesible de la secuencia animada */
const publicationsProcessesMedia=document.querySelector('.publications-processes-media');
const publicationsProcessesToggle=document.querySelector('.publications-processes-toggle');
if(publicationsProcessesMedia&&publicationsProcessesToggle){
  const animatedSrc=publicationsProcessesMedia.dataset.animatedSrc;
  const staticSrc=publicationsProcessesMedia.dataset.staticSrc;
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused=Boolean(reduceMotion);

  const updatePublicationsProcesses=()=>{
    publicationsProcessesMedia.src=paused?staticSrc:animatedSrc;
    publicationsProcessesToggle.textContent=paused?'Reproducir animación':'Pausar animación';
    publicationsProcessesToggle.setAttribute('aria-label',publicationsProcessesToggle.textContent);
  };

  updatePublicationsProcesses();
  publicationsProcessesToggle.addEventListener('click',()=>{
    paused=!paused;
    updatePublicationsProcesses();
  });
}
