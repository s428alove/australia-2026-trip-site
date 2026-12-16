const tabs = [...document.querySelectorAll('.trip-tab')];
const panels = [...document.querySelectorAll('.trip-days')];

const currentDay = document.querySelector('.trip-day.current');
const currentDays = currentDay?.closest('.trip-days');

if (currentDay && currentDays) {
  requestAnimationFrame(() => {
    const centered = currentDay.offsetLeft - ((currentDays.clientWidth - currentDay.offsetWidth) / 2);
    currentDays.scrollLeft = Math.max(0, centered);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute('aria-controls');
    });
  });
});

const backToTop = document.querySelector('.back-to-top');
const intro = document.querySelector('.intro');

if (backToTop && intro) {
  const observer = new IntersectionObserver(([entry]) => {
    backToTop.hidden = false;
    backToTop.classList.toggle('visible', !entry.isIntersecting);
  }, { threshold: 0.05 });

  observer.observe(intro);
  backToTop.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
}

const stopObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.2 });

document.querySelectorAll('.stop').forEach((stop) => stopObserver.observe(stop));
