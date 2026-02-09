// Preloader
window.addEventListener("load", () => {
    document.getElementById("preloader").style.display = "none";
  });
  
  // Mobile menu
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  
  hamburger?.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  
  // Scroll progress
  window.addEventListener("scroll", () => {
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    document.getElementById("scroll-progress").style.width = scrolled + "%";
  });
  
  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.2 });
  
  reveals.forEach(r => observer.observe(r));
  
  // Counters
  const counters = document.querySelectorAll(".counter");
  
  counters.forEach(counter => {
    const update = () => {
      const target = +counter.dataset.target;
      const current = +counter.innerText;
      const increment = target / 200;
  
      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    };
  
    update();
  });
  


  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
  
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // optional: animate once
          }
        });
      },
      { threshold: 0.2 }
    );
  
    cards.forEach(card => observer.observe(card));
  });
  


  // Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Observe all steps
document.querySelectorAll('.step').forEach(step => {
  observer.observe(step);
});

// You can also add animations for cards if needed
document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});