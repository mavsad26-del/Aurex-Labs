/* Aurex Labs cinematic intro — uses the existing embedded brand images */
(() => {
  const start = () => {
    const brand = document.querySelector('.site-header .brand');
    const wordSource = document.querySelector('.site-header .brand .word');
    const markSource = document.querySelector('.site-header .brand .mono');

    if (!brand || !markSource || !wordSource) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const overlay = document.createElement('div');
    overlay.id = 'aurex-intro';
    overlay.setAttribute('aria-label', 'Welcome to Aurex Labs');
    overlay.setAttribute('role', 'status');

    const word = wordSource.cloneNode(true);
    word.className = 'intro-word';
    word.removeAttribute('width');
    word.removeAttribute('height');

    const mark = markSource.cloneNode(true);
    mark.className = 'intro-mark';
    mark.removeAttribute('width');
    mark.removeAttribute('height');

    const welcome = document.createElement('div');
    welcome.className = 'intro-welcome';
    welcome.textContent = 'Welcome';

    overlay.append(word, mark, welcome);
    document.body.appendChild(overlay);
    brand.classList.add('intro-logo-hidden');

    const finish = () => {
      brand.classList.remove('intro-logo-hidden');
      overlay.classList.add('is-leaving');
      window.setTimeout(() => overlay.remove(), 800);
    };

    if (reducedMotion) {
      window.setTimeout(finish, 500);
      return;
    }

    window.setTimeout(() => {
      word.animate(
        [{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%, -50%) scale(.94)' }],
        { duration: 650, easing: 'ease-in-out', fill: 'forwards' }
      );
      mark.animate(
        [
          { opacity: 0, transform: 'translate(-50%, -50%) scale(.82)' },
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }
        ],
        { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' }
      );
      welcome.classList.add('is-visible');
    }, 1650);

    window.setTimeout(() => {
      const from = mark.getBoundingClientRect();
      const to = markSource.getBoundingClientRect();
      const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
      const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
      const scale = to.width / from.width;

      welcome.animate(
        [{ opacity: .82, transform: 'translate(-50%, 0)' },
         { opacity: 0, transform: 'translate(-50%, -8px)' }],
        { duration: 420, easing: 'ease', fill: 'forwards' }
      );

      mark.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${scale})`, opacity: 1 }
        ],
        { duration: 1050, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' }
      ).onfinish = finish;
    }, 3200);

    window.setTimeout(finish, 5200);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
