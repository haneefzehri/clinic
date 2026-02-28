document.addEventListener('DOMContentLoaded', () => {

  const mobileNav = document.getElementById('mobileNav');
  
  window.openMenu = () => {
    if(mobileNav) {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeMenu = () => {
    if(mobileNav) {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  
  const header = document.getElementById('header');
  if(header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const totalSlides = slides.length;
  let slideInterval;

  if (totalSlides > 0) {
    window.goToSlide = (index) => {
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');

      currentSlide = index;
      if (currentSlide >= totalSlides) currentSlide = 0;

      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');

      resetTimer();
    };

    const nextSlide = () => {
      window.goToSlide(currentSlide + 1);
    };

    const startSlider = () => {
      slideInterval = setInterval(nextSlide, 6000);
    };

    const resetTimer = () => {
      clearInterval(slideInterval);
      startSlider();
    };

    startSlider();
  }

  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    '.stat-item, .feature-item, .location-card, .service-card, .gallery-item, .fade-up, .overview-image'
  );

  animatedElements.forEach(el => {
    observer.observe(el);
  });

});