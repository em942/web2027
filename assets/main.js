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


/* Consentimiento de cookies y carga condicional de Google Analytics */
const COOKIE_CONSENT_KEY='baetica_cookie_consent';
const COOKIE_CONSENT_MAX_AGE=1000*60*60*24*183; // aprox. 6 meses
const cookieBanner=document.getElementById('cookie-banner');
const cookieAccept=document.querySelector('[data-cookie-accept]');
const cookieReject=document.querySelector('[data-cookie-reject]');
const cookieSettings=document.querySelectorAll('[data-cookie-settings]');

function getCookieConsent(){
  try{
    const raw=localStorage.getItem(COOKIE_CONSENT_KEY);
    if(!raw) return null;
    const saved=JSON.parse(raw);
    if(!saved || !saved.choice || !saved.date) return null;
    if(Date.now()-saved.date>COOKIE_CONSENT_MAX_AGE){
      localStorage.removeItem(COOKIE_CONSENT_KEY);
      return null;
    }
    return saved.choice;
  }catch(e){ return null; }
}

function saveCookieConsent(choice){
  try{
    localStorage.setItem(COOKIE_CONSENT_KEY,JSON.stringify({choice,date:Date.now()}));
  }catch(e){}
}

function loadAnalytics(){
  const gaId=document.documentElement.dataset.gaId;
  if(!gaId || window.__baeticaAnalyticsLoaded) return;
  window.__baeticaAnalyticsLoaded=true;
  const s=document.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(gaId);
  document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('js',new Date());
  gtag('config',gaId);
}

function showCookieBanner(){ if(cookieBanner) cookieBanner.hidden=false; }
function hideCookieBanner(){ if(cookieBanner) cookieBanner.hidden=true; }

function applyCookieChoice(choice){
  if(choice==='accepted') loadAnalytics();
  hideCookieBanner();
}

if(cookieAccept){
  cookieAccept.addEventListener('click',()=>{
    saveCookieConsent('accepted');
    applyCookieChoice('accepted');
  });
}
if(cookieReject){
  cookieReject.addEventListener('click',()=>{
    saveCookieConsent('rejected');
    applyCookieChoice('rejected');
  });
}
cookieSettings.forEach(btn=>btn.addEventListener('click',showCookieBanner));

const existingCookieConsent=getCookieConsent();
if(existingCookieConsent){
  applyCookieChoice(existingCookieConsent);
}else{
  showCookieBanner();
}
