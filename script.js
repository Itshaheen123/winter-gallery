/* =====================================================
   SNOW ANIMATION
===================================================== */
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let w, h, flakes;

function resizeCanvas(){
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
function makeFlakes(count){
  flakes = [];
  for(let i=0;i<count;i++){
    flakes.push({
      x: Math.random()*w,
      y: Math.random()*h,
      r: Math.random()*2.2 + 0.8,
      speed: Math.random()*0.6 + 0.3,
      drift: Math.random()*0.6 - 0.3,
      alpha: Math.random()*0.5 + 0.4
    });
  }
}
function drawFlakes(){
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle = '#ffffff';
  flakes.forEach(f=>{
    ctx.globalAlpha = f.alpha;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
    ctx.fill();
    f.y += f.speed;
    f.x += f.drift;
    if(f.y > h){ f.y = -5; f.x = Math.random()*w; }
    if(f.x > w){ f.x = 0; }
    if(f.x < 0){ f.x = w; }
  });
  requestAnimationFrame(drawFlakes);
}
function initSnow(){
  resizeCanvas();
  const count = window.innerWidth < 768 ? 45 : 90;
  makeFlakes(count);
  drawFlakes();
}
window.addEventListener('resize', ()=>{
  resizeCanvas();
});
initSnow();

/* =====================================================
   HERO AUTOMATIC BACKGROUND SLIDER
===================================================== */
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".hero-slide");
  let currentSlideIndex = 0;
  const slideIntervalTime = 4000; // Har 4 second baad image automatic badlegi

  function nextSlide() {
    if (slides.length === 0) return;
    
    // Purani active slide se class hatao
    slides[currentSlideIndex].classList.remove("active");

    // Agli slide ka index calculate karo (loop back to 0 at the end)
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;

    // Nayi slide par active class lagao
    slides[currentSlideIndex].classList.add("active");
  }

  // Agar HTML me slides maujood hain, tabhi automatic loop start karein
  if (slides.length > 0) {
    setInterval(nextSlide, slideIntervalTime);
  }
});

/* =====================================================
   HEADER SCROLL STATE
===================================================== */
const header = document.getElementById('site-header');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 40);
});

/* =====================================================
   MOBILE NAV TOGGLE
===================================================== */
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', ()=>{
  navToggle.classList.toggle('open');
  mainNav.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', ()=>{
    navToggle.classList.remove('open');
    mainNav.classList.remove('open');
  });
});

/* =====================================================
   SCROLL-SPY NAVIGATION
===================================================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(l=>{
        l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(sec => spyObserver.observe(sec));

/* =====================================================
   LIGHTBOX GALLERY
===================================================== */
const galleryItems = Array.from(document.querySelectorAll('.masonry-item'));
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const btnClose = document.getElementById('lightbox-close');
const btnPrev = document.getElementById('lightbox-prev');
const btnNext = document.getElementById('lightbox-next');

let currentIndex = 0;

function openLightbox(index){
  currentIndex = index;
  const img = galleryItems[index].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCounter.textContent = `${index + 1} / ${galleryItems.length}`;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
function showNext(){ openLightbox((currentIndex + 1) % galleryItems.length); }
function showPrev(){ openLightbox((currentIndex - 1 + galleryItems.length) % galleryItems.length); }

galleryItems.forEach((item, i)=>{
  item.addEventListener('click', ()=> openLightbox(i));
});

btnClose.addEventListener('click', closeLightbox);
btnNext.addEventListener('click', showNext);
btnPrev.addEventListener('click', showPrev);
lightbox.addEventListener('click', (e)=>{
  if(e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e)=>{
  if(!lightbox.classList.contains('active')) return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowRight') showNext();
  if(e.key === 'ArrowLeft') showPrev();
});

/* =====================================================
   CONTACT FORM (front-end only demo)
===================================================== */
const form = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  formNote.textContent = 'Thank you — your message has been noted.';
  form.reset();
});