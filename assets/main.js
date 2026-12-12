/* Vídeo de portada y preferencia de movimiento */
const heroVideo=document.querySelector('.hero-media');
if(heroVideo){
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncHeroVideo=()=>{
    if(reducedMotion.matches){
      heroVideo.pause();
    }else{
      const playPromise=heroVideo.play();
      if(playPromise&&typeof playPromise.catch==='function'){
        playPromise.catch(()=>{});
      }
    }
  };
  syncHeroVideo();
  if(typeof reducedMotion.addEventListener==='function'){
    reducedMotion.addEventListener('change',syncHeroVideo);
  }else if(typeof reducedMotion.addListener==='function'){
    reducedMotion.addListener(syncHeroVideo);
  }
}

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

/* Publicaciones: carrusel SVG automático con puntos y control pausa/play */
document.querySelectorAll('[data-vector-carousel]').forEach(carousel=>{
  const slides=[...carousel.querySelectorAll('.publications-vector-slide')];
  const dotsHost=carousel.querySelector('.publications-vector-dots');
  const toggle=carousel.querySelector('.publications-vector-toggle');
  const banner=carousel.querySelector('.publications-vector-banner');
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current=0;
  let timer=null;
  let userPaused=Boolean(reduceMotion);

  const updateToggle=()=>{
    if(!toggle) return;
    toggle.textContent=userPaused?'▶':'Ⅱ';
    toggle.setAttribute('aria-label',userPaused?'Reproducir carrusel':'Pausar carrusel');
    toggle.setAttribute('title',userPaused?'Reproducir':'Pausar');
  };

  const dots=slides.map((slide,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='publications-vector-dot';
    button.setAttribute('aria-label',`Mostrar imagen ${index+1} de ${slides.length}`);
    button.addEventListener('click',()=>{
      show(index);
      if(!userPaused) start();
    });
    dotsHost?.appendChild(button);
    return button;
  });

  const show=index=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===current));
    dots.forEach((dot,i)=>{
      dot.classList.toggle('is-active',i===current);
      if(i===current) dot.setAttribute('aria-current','true');
      else dot.removeAttribute('aria-current');
    });
  };

  const stop=()=>{
    if(timer){
      window.clearInterval(timer);
      timer=null;
    }
  };

  const start=()=>{
    stop();
    if(!userPaused&&slides.length>1){
      timer=window.setInterval(()=>show(current+1),4000);
    }
  };

  const openCurrent=()=>{
    const activeSlide=slides[current];
    if(!activeSlide) return;
    window.open(activeSlide.currentSrc||activeSlide.src,'_blank','noopener');
  };

  if(banner){
    banner.setAttribute('role','link');
    banner.setAttribute('tabindex','0');
    banner.setAttribute('aria-label','Abrir gráfico ampliado en una nueva pestaña');
    banner.setAttribute('title','Abrir gráfico ampliado');
    banner.addEventListener('click',openCurrent);
    banner.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){
        event.preventDefault();
        openCurrent();
      }
    });
  }

  toggle?.addEventListener('click',()=>{
    userPaused=!userPaused;
    updateToggle();
    if(userPaused) stop();
    else start();
  });

  carousel.addEventListener('mouseenter',stop);
  carousel.addEventListener('mouseleave',()=>{
    if(!userPaused) start();
  });
  carousel.addEventListener('focusin',stop);
  carousel.addEventListener('focusout',event=>{
    if(!carousel.contains(event.relatedTarget)&&!userPaused) start();
  });

  show(0);
  updateToggle();
  start();
});
