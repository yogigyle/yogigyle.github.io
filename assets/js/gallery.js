document.querySelectorAll('dialog.slide-modal').forEach(function (dialog) {
  const slides = dialog.querySelectorAll('.mySlides');
  const close = dialog.querySelector('.close');
  const previous = dialog.querySelector('.prevslide');
  const next = dialog.querySelector('.nextslide');
  const position = dialog.querySelector('.gallery-position');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let opener;
  let fade;

  function stopFade() {
    if (fade) {
      fade.cancel();
      fade = null;
    }
  }

  function fadeIn() {
    stopFade();
    const image = slides[current].querySelector('.popImage');
    if (!reducedMotion.matches && image.animate) {
      fade = image.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 180,
        easing: 'ease-out'
      });
    }
  }

  function showSlide(index) {
    slides[current].hidden = true;
    current = (index + slides.length) % slides.length;
    slides[current].hidden = false;
  }

  function announcePosition() {
    position.textContent = 'Image ' + (current + 1) + ' of ' + slides.length;
  }

  function navigate(step) {
    showSlide(current + step);
    announcePosition();
    fadeIn();
  }

  reducedMotion.addEventListener('change', stopFade);

  document.querySelectorAll('.gallery-thumbnail[aria-controls="' + dialog.id + '"]').forEach(function (thumbnail) {
    thumbnail.addEventListener('click', function () {
      opener = thumbnail;
      showSlide(Number(thumbnail.dataset.slide) - 1);
      if (position) {
        announcePosition();
      }
      dialog.showModal();
      fadeIn();
    });
  });

  function closeGallery() {
    stopFade();
    dialog.close();
    if (opener) {
      opener.focus();
      opener = null;
    }
  }

  close.addEventListener('click', closeGallery);
  dialog.addEventListener('cancel', function (event) {
    event.preventDefault();
    closeGallery();
  });

  dialog.addEventListener('click', function (event) {
    if (!event.target.closest('.popImage, button')) {
      closeGallery();
    }
  });

  if (previous && next) {
    previous.addEventListener('click', function () {
      navigate(-1);
    });

    next.addEventListener('click', function () {
      navigate(1);
    });

    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        navigate(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
  }
});
