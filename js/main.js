// Page fade-in on load
document.body.classList.add('page-loaded');

// Reveal headings on scroll into view
const revealEls = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach((entry, i)=>{
    if(entry.isIntersecting){
      setTimeout(()=>entry.target.classList.add('in'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.2});
revealEls.forEach(el=>revealObserver.observe(el));

// Hero/top-of-page reveals fire immediately on load
window.addEventListener('load', ()=>{
  const heroScope = document.querySelector('.hero, .category-hero');
  if(heroScope){
    heroScope.querySelectorAll('[data-reveal]').forEach((el,i)=>{
      setTimeout(()=>el.classList.add('in'), 150 + i*90);
    });
  }
});

// Work card / gallery item reveal on scroll
const cardObserver = new IntersectionObserver((entries)=>{
  entries.forEach((entry,i)=>{
    if(entry.isIntersecting){
      setTimeout(()=>entry.target.classList.add('in'), i*120);
      cardObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.15});
document.querySelectorAll('[data-reveal-card]').forEach(el=>cardObserver.observe(el));

// Re-scan for reveal cards added after initial load (used by JSON-driven pages)
window.initRevealCards = function(){
  document.querySelectorAll('[data-reveal-card]:not([data-observed])').forEach(el=>{
    el.setAttribute('data-observed', 'true');
    cardObserver.observe(el);
  });
};

// Magnetic buttons
document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('mousemove', (e)=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*0.15}px, ${y*0.3}px)`;
  });
  btn.addEventListener('mouseleave', ()=>{ btn.style.transform = 'translate(0,0)'; });
});

// Nav pill shrink on scroll
const navPill = document.querySelector('.nav-pill');
if(navPill){
  window.addEventListener('scroll', ()=>{
    navPill.style.padding = window.scrollY > 40 ? '8px 16px' : '10px 20px';
  });
}

// Custom cursor: dot tracks instantly, ring trails with easing
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

if(!isCoarsePointer && cursorDot && cursorRing){
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  window.addEventListener('mousemove', (e)=>{
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateRing(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, input, textarea, [data-reveal-card]';
  document.addEventListener('mouseover', (e)=>{
    if(e.target.closest(hoverTargets)){
      cursorRing.classList.add('hover');
      cursorDot.classList.add('hover');
    }
  });
  document.addEventListener('mouseout', (e)=>{
    if(e.target.closest(hoverTargets)){
      cursorRing.classList.remove('hover');
      cursorDot.classList.remove('hover');
    }
  });

  document.addEventListener('mouseleave', ()=>{
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', ()=>{
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });
}
