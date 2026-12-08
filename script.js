document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSpecsGrid();
  initGallery07();
  initNewsletterForm();
  initTrainingVideoRotation();
  initBatteryShowcase();
  initReviewsCarousel();
});

// 1. MOBILMENU (BURGER-TOGGLE PÅ MINDRE SKÆRME)
function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle-btn');
  const navList = document.getElementById('primary-nav');
  if (!toggleBtn || !navList) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. KLIKBARE SPECIFIKATIONER (2x2 GRID)
function initSpecsGrid() {
  const specTriggers = document.querySelectorAll('.spec-trigger');
  if (!specTriggers.length) return;

  specTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const body = trigger.nextElementSibling;
      const plusIcon = trigger.querySelector('.spec-plus');

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (body) {
        body.hidden = isExpanded;
      }
      if (plusIcon) {
        plusIcon.textContent = isExpanded ? '+' : '−';
      }
    });
  });
}

// 3. INTERAKTIVT GALLERI (03/PÅ EGNE PRÆMISSER)
function initGallery07() {
  const mainGalleryImg = document.getElementById('active-gallery-img');
  const thumbButtons = document.querySelectorAll('.thumb-btn');
  if (!mainGalleryImg || !thumbButtons.length) return;

  thumbButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.img) mainGalleryImg.src = btn.dataset.img;
      if (btn.dataset.alt) mainGalleryImg.alt = btn.dataset.alt;

      thumbButtons.forEach((otherBtn) => otherBtn.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// 4. NYHEDSBREV-FORMULAR I FOOTER (NAVN + E-MAIL)
function initNewsletterForm() {
  const newsletterForm = document.getElementById('newsletter-form');
  const feedbackMsg = document.getElementById('newsletter-feedback');
  const nameInput = document.getElementById('name-input');
  const emailInput = document.getElementById('email-input');
  if (!newsletterForm || !feedbackMsg || !emailInput) return;

  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameValue = nameInput ? nameInput.value.trim() : '';
    const emailValue = emailInput.value.trim();
    if (!emailValue) return;

    const greeting = nameValue ? `Tak, ${nameValue}! ` : 'Tak! ';
    feedbackMsg.textContent = `${greeting}Vi har sendt en bekræftelse til ${emailValue}.`;
    if (nameInput) nameInput.value = '';
    emailInput.value = '';
  });
}

// 5. AUTOMATISK ROTATION AF 3 TRÆNINGSVIDEOER (01/TRÆNING)
function initTrainingVideoRotation() {
  const trainingVideo = document.getElementById('training-video');
  if (!trainingVideo) return;

  const trainingVideos = [
    'Images/01-traening-1.mp4',
    'Images/01-traening-2.mp4',
    'Images/01-traening-3.mp4'
  ];

  let currentVideoIndex = 0;

  trainingVideo.addEventListener('ended', () => {
    currentVideoIndex = (currentVideoIndex + 1) % trainingVideos.length;
    trainingVideo.src = trainingVideos[currentVideoIndex];
    trainingVideo.load();
    trainingVideo.play().catch(() => {});
  });
}

// 6. KONTINUERLIG ROTATION + NÆSTE-KNAP (03/BATTERI & DESIGN I FOKUS)
function initBatteryShowcase() {
  const batteryMainImg = document.getElementById('battery-main-img');
  const batteryThumbs = document.querySelectorAll('.battery-thumb');
  const nextBatteryBtn = document.getElementById('next-battery-btn');
  const batteryTitle = document.querySelector('.battery-overlay-content h3');
  const batteryDesc = document.querySelector('.battery-overlay-content p');
  const batteryShowcase = document.querySelector('.battery-showcase');
  if (!batteryMainImg || !batteryThumbs.length) return;

  let currentBatteryIndex = 0;
  let batteryInterval = null;

  function setBatterySlide(index) {
    currentBatteryIndex = (index + batteryThumbs.length) % batteryThumbs.length;
    const activeThumb = batteryThumbs[currentBatteryIndex];

    if (activeThumb.dataset.img) batteryMainImg.src = activeThumb.dataset.img;
    if (activeThumb.dataset.alt) batteryMainImg.alt = activeThumb.dataset.alt;
    if (batteryTitle && activeThumb.dataset.title) {
      batteryTitle.textContent = activeThumb.dataset.title;
    }
    if (batteryDesc && activeThumb.dataset.desc) {
      batteryDesc.textContent = activeThumb.dataset.desc;
    }

    batteryThumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentBatteryIndex);
    });
  }

  function startBatteryRotation() {
    stopBatteryRotation();
    batteryInterval = setInterval(() => {
      setBatterySlide(currentBatteryIndex + 1);
    }, 4500);
  }

  function stopBatteryRotation() {
    if (batteryInterval !== null) {
      clearInterval(batteryInterval);
      batteryInterval = null;
    }
  }

  batteryThumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      setBatterySlide(index);
      startBatteryRotation();
    });
  });

  if (nextBatteryBtn) {
    nextBatteryBtn.addEventListener('click', () => {
      setBatterySlide(currentBatteryIndex + 1);
      startBatteryRotation();
    });
  }

  if (batteryShowcase) {
    batteryShowcase.addEventListener('mouseenter', stopBatteryRotation);
    batteryShowcase.addEventListener('mouseleave', startBatteryRotation);
  }

  startBatteryRotation();
}

// 7. ANMELDELSER PÅ ROTATION (ÉN AD GANGEN + PRIKKER & PILE)
function initReviewsCarousel() {
  const reviewCards = document.querySelectorAll('.reviews-carousel .review-card');
  const reviewDots = document.querySelectorAll('.review-dot');
  const prevBtn = document.getElementById('prev-review-btn');
  const nextBtn = document.getElementById('next-review-btn');
  const carousel = document.querySelector('.reviews-carousel');
  if (!reviewCards.length) return;

  let currentReviewIndex = 0;
  let reviewInterval = null;

  function showReview(index) {
    currentReviewIndex = (index + reviewCards.length) % reviewCards.length;

    reviewCards.forEach((card, i) => {
      const isVisible = i === currentReviewIndex;
      card.hidden = !isVisible;
      card.classList.toggle('is-active', isVisible);
    });

    reviewDots.forEach((dot, i) => {
      const isSelected = i === currentReviewIndex;
      dot.classList.toggle('active', isSelected);
      dot.setAttribute('aria-selected', String(isSelected));
    });
  }

  function startReviewRotation() {
    stopReviewRotation();
    reviewInterval = setInterval(() => {
      showReview(currentReviewIndex + 1);
    }, 5000);
  }

  function stopReviewRotation() {
    if (reviewInterval !== null) {
      clearInterval(reviewInterval);
      reviewInterval = null;
    }
  }

  reviewDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.index);
      if (!Number.isNaN(index)) {
        showReview(index);
        startReviewRotation();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showReview(currentReviewIndex - 1);
      startReviewRotation();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showReview(currentReviewIndex + 1);
      startReviewRotation();
    });
  }

  if (carousel) {
    carousel.addEventListener('mouseenter', stopReviewRotation);
    carousel.addEventListener('mouseleave', startReviewRotation);
  }

  showReview(0);
  startReviewRotation();
}