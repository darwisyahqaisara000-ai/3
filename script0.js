// 1. Toggle Top Dropdown Menu
const menuToggle = document.getElementById('menuToggle');
const topDropdown = document.getElementById('topDropdown');
const menuLinks = topDropdown ? topDropdown.querySelectorAll('a') : [];

if (menuToggle && topDropdown) {
  menuToggle.addEventListener('click', () => {
    topDropdown.classList.toggle('open');
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      topDropdown.classList.remove('open');
    });
  });
}

// 2. Two-Way Scroll-Triggered Pop-Up Cards (IntersectionObserver)
const popupCards = document.querySelectorAll('.popup-card');

if (popupCards.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        } else {
          entry.target.classList.remove('show');
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  popupCards.forEach((card) => observer.observe(card));
}

// 3. Copy Email Button
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailTextEl = document.getElementById('emailText');

if (copyEmailBtn && emailTextEl) {
  const emailText = emailTextEl.textContent.trim();
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailText).then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copied! ✨';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 1800);
    });
  });
}

// 4. Interactive Fanned Cat Cards (Choose card to bring to front)
const fanCards = document.querySelectorAll('#catFanDeck .fan-card');
const fanSelectBtns = document.querySelectorAll('#fanControls .fan-select-btn');

if (fanCards.length > 0) {
  let activeIndex = fanCards.length - 1;

  function renderFanPositions(frontIndex) {
    activeIndex = frontIndex;

    fanCards.forEach((card, idx) => {
      const relativePos = idx - activeIndex;
      card.setAttribute('data-fan-pos', relativePos);
      card.classList.toggle('active-front', idx === activeIndex);
    });

    fanSelectBtns.forEach((btn) => {
      const btnTarget = Number(btn.getAttribute('data-target'));
      btn.classList.toggle('is-selected', btnTarget === activeIndex);
    });
  }

  renderFanPositions(activeIndex);

  fanCards.forEach((card) => {
    card.addEventListener('click', () => {
      const clickedIdx = Number(card.getAttribute('data-card-index'));
      renderFanPositions(clickedIdx);
    });
  });

  fanSelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetIdx = Number(btn.getAttribute('data-target'));
      renderFanPositions(targetIdx);
    });
  });
}