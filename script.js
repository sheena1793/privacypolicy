// Filter lessons by difficulty
document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.lesson-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.level === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
});

// Step-by-step navigator (used on lesson pages)
function initStepNav() {
  const steps = document.querySelectorAll('.step-card');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const progressFill = document.getElementById('progressFill');
  const stepCounter = document.getElementById('stepCounter');

  if (!steps.length || !prevBtn) return;

  let current = 0;

  function update() {
    steps.forEach((s, i) => s.classList.toggle('active-step', i === current));
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === steps.length - 1;
    if (nextBtn.disabled) {
      nextBtn.textContent = 'Done!';
    } else {
      nextBtn.innerHTML = 'Next Step <span>→</span>';
    }
    const pct = ((current + 1) / steps.length) * 100;
    if (progressFill) progressFill.style.width = pct + '%';
    if (stepCounter) stepCounter.textContent = `Step ${current + 1} of ${steps.length}`;
    steps[current].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  prevBtn.addEventListener('click', () => { if (current > 0) { current--; update(); } });
  nextBtn.addEventListener('click', () => { if (current < steps.length - 1) { current++; update(); } });

  // Allow clicking directly on a step card to jump to it
  steps.forEach((s, i) => {
    s.addEventListener('click', () => { current = i; update(); });
  });

  update();
}

document.addEventListener('DOMContentLoaded', initStepNav);
