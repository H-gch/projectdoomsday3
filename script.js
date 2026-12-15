
// BURGER MENU

const burger = document.getElementById("burger");
const navbar = document.getElementById("navbar");

if (burger && navbar) {

  burger.addEventListener("click", () => {

    burger.classList.toggle("active");
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    burger.setAttribute("aria-expanded", isOpen);

  });

  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      navbar.classList.remove("active");
      burger.classList.remove("active");

      burger.setAttribute("aria-expanded", "false");

    });

  });

}


// SCROLL PHOTO EFFECT

const heroSection = document.querySelector(".hero-section");
const firstPhoto = document.querySelector(".photo-one");
const secondPhoto = document.querySelector(".photo-two");

if (heroSection && firstPhoto) {

  function animateHeroPhotos() {

    const section = heroSection.getBoundingClientRect();

    const sectionHeight = heroSection.offsetHeight;

    let progress = -section.top / sectionHeight;

    progress = Math.max(0, Math.min(1, progress));

    if (window.innerWidth > 768) {

      // DESKTOP

      firstPhoto.style.transform =
        `translate3d(0, ${-15 + progress * 180}px, 0)`;

      if (secondPhoto) {

        secondPhoto.style.transform =
          `translate3d(0, ${progress * 110}px, 0)`;

      }

    } else {

      // MOBILE

      firstPhoto.style.transform =
        `translate3d(0, ${-15 + progress * 280}px, 0)`;

    }

  }

  let animationRunning = false;

  function updatePhotos() {

    if (!animationRunning) {

      window.requestAnimationFrame(() => {

        animateHeroPhotos();

        animationRunning = false;

      });

      animationRunning = true;

    }

  }

  window.addEventListener("scroll", updatePhotos, { passive: true });

  window.addEventListener("resize", updatePhotos);

  animateHeroPhotos();

}


const sectionPhoto = document.querySelector(".section-photo");

if (sectionPhoto) {
  const photoObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  photoObserver.observe(sectionPhoto);
}


function initTestimonialReveal() {
  const testimonialGroups = document.querySelectorAll(
    '.client-testimonials .John-doe, ' +
    '.client-testimonials .emily, ' +
    '.client-testimonials .david'
  );

  const revealItems = [];

  testimonialGroups.forEach((group) => {
    const items = group.querySelectorAll('p, span');

    items.forEach((item, index) => {
      item.classList.add('testimonial-reveal');
      item.style.transitionDelay = `${index * 0.12}s`;
      revealItems.push(item);
    });
  });

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => {
      item.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealItems.forEach((item) => observer.observe(item));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTestimonialReveal);
} else {
  initTestimonialReveal();
}



