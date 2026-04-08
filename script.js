const revealItems = document.querySelectorAll('.reveal');
const progressBar = document.getElementById('progress-bar');
const scrollTopBtn = document.getElementById('scrollTopBtn');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.14,
  rootMargin: '0px 0px -40px 0px'
});

revealItems.forEach((item) => revealObserver.observe(item));

const updateProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(progress, 100)}%`;

  if (scrollTop > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
};

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('load', updateProgress);
window.addEventListener('resize', updateProgress);

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const metricCards = document.querySelectorAll('.metric-card, .pain-card, .econ-card, .roadmap-card');
metricCards.forEach((card, index) => {
  card.style.transitionDelay = `${Math.min(index * 60, 300)}ms`;
});