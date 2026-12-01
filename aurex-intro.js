/* Aurex Labs Intro V2 — uses the real embedded header logo assets */
(() => {
  const startIntro = () => {
    if (document.getElementById('aurex-intro')) return;

    const brand = document.querySelector('.site-header .brand');
    const wordSource = document.querySelector('.site-header .brand .word');
    const markSource = document.querySelector('.site-header .brand .mono');

    // Keep the site usable if the expected logo elements are not present.
    if (!brand || !wordSource || !markSource || !wordSource.src || !markSource.src) return;

    const overlay = document.createElement('div');
    overlay.id = 'aurex-intro';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-label', 'Welcome to Aurex Labs');

    const word = wordSource.cloneNode(true);
    word.className = 'intro-word';
    word.removeAttribute('width');
    word.removeAttribute('height');
    word.alt = '';

    const mark = markSource.cloneNode(true);
    mark.className = 'intro-mark';
    mark.removeAttribute('width');
    mark.removeAttribute('height');
    mark.alt = '';

    const welcome = document.createElement('div');
    welcome.className = 'intro-welcome';
    welcome.textContent = 'Welcome';

    overlay.append(word, mark, welcome);
    document.body.appendChild(overlay);
    brand.classList.add('aurex-intro-hidden');

    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      brand.classList.remove('aurex-intro-hidden');
      overlay.classList.add('is-leaving');
      window.setTimeout(() => overlay.remove(), 850);
    };

    const reducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      window.setTimeout(finish, 350);
      return;
    }

    // 1. Full Aurex Labs wordmark appears.
    // 2. The wordmark dissolves as the AL monogram resolves in its place.
    window.setTimeout(() => {
      word.classList.add('is-transforming');

      word.animate(
        [
          { opacity: 1, filter: 'blur(0px)', transform: 'translate(-50%, -50%) scale(1)' },
          { opacity: 0, filter: 'blur(9px)', transform: 'translate(-50%, -50%) scale(1.08)' }
        ],
        { duration: 760, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
      );

      mark.animate(
        [
          { opacity: 0, filter: 'blur(7px)', transform: 'translate(-50%, -50%) scale(.72)' },
          { opacity: 1, filter: 'blur(0px)', transform: 'translate(-50%, -50%) scale(1.0)' }
        ],
        { duration: 850, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }
      );

      welcome.animate(
        [
          { opacity: 0, filter: 'blur(5px)', transform: 'translate(-50%, 12px)' },
          { opacity: .86, filter: 'blur(0px)', transform: 'translate(-50%, 0px)' }
        ],
        { duration: 850, delay: 300, easing: 'ease-out', fill: 'forwards' }
      );
    }, 1850);

    // 3. Welcome fades, then AL travels into the real top-left logo position.
    window.setTimeout(() => {
      const from = mark.getBoundingClientRect();
      const to = markSource.getBoundingClientRect();

      if (!from.width || !to.width) {
        finish();
        return;
      }

      const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
      const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
      const scale = to.width / from.width;

      welcome.animate(
        [
          { opacity: .86, filter: 'blur(0px)', transform: 'translate(-50%, 0px)' },
          { opacity: 0, filter: 'blur(4px)', transform: 'translate(-50%, -9px)' }
        ],
        { duration: 430, easing: 'ease-in', fill: 'forwards' }
      );

      mark.animate(
        [
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
          {
            opacity: 1,
            transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${scale})`
          }
        ],
        { duration: 1120, easing: 'cubic-bezier(.72,0,.22,1)', fill: 'forwards' }
      ).onfinish = finish;
    }, 3650);

    // Safety fallback in case the browser interrupts an animation.
    window.setTimeout(finish, 5700);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startIntro, { once: true });
  } else {
    startIntro();
  }
})();
