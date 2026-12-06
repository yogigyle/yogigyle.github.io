document.querySelectorAll('dialog.slide-modal').forEach(function (dialog) {
  const slides = dialog.querySelectorAll('.mySlides');
  const close = dialog.querySelector('.close');
  const previous = dialog.querySelector('.prevslide');
  const next = dialog.querySelector('.nextslide');
  const position = dialog.querySelector('.gallery-position');
  let current = 0;
  let opener;

  function showSlide(index) {
    slides[current].hidden = true;
    current = (index + slides.length) % slides.length;
    slides[current].hidden = false;
  }

  function announcePosition() {
    position.textContent = 'Image ' + (current + 1) + ' of ' + slides.length;
  }

  document.querySelectorAll('.gallery-thumbnail[aria-controls="' + dialog.id + '"]').forEach(function (thumbnail) {
    thumbnail.addEventListener('click', function () {
      opener = thumbnail;
      showSlide(Number(thumbnail.dataset.slide) - 1);
      if (position) {
        announcePosition();
      }
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener('click', function () {
    dialog.close();
  });

  dialog.addEventListener('click', function (event) {
    if (!event.target.closest('.popImage, button')) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', function () {
    if (opener && !dialog.open) {
      opener.focus();
      opener = null;
    }
  });

  if (previous && next) {
    previous.addEventListener('click', function () {
      showSlide(current - 1);
      announcePosition();
    });

    next.addEventListener('click', function () {
      showSlide(current + 1);
      announcePosition();
    });

    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
        announcePosition();
      }
    });
  }
});
