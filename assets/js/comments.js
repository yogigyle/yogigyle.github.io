(function ($) {
  var form = document.querySelector('.js-form');
  if (!form) return;

  var $form = $(form);
  var submit = document.getElementById('comment-form-submit');
  var message = document.getElementById('message');
  var parent = document.getElementById('comment-replying-to-uid');
  var heading = document.getElementById('comment-form-heading');
  var defaultHeading = heading.textContent;
  var cancel = document.getElementById('cancel-comment-reply-link');
  var replies = $('.comment__reply-link');
  var modal = document.querySelector('.modal');
  var replyButton;
  var previousFocus;

  function clearReply() {
    parent.value = '';
    heading.textContent = defaultHeading;
    cancel.hidden = true;
    replyButton = null;
  }

  replies.on('click', function () {
    replyButton = this;
    parent.value = this.dataset.replyId;
    heading.textContent = 'Replying to ' + this.dataset.replyName;
    cancel.hidden = false;
    form.scrollIntoView({ block: 'start' });
    message.focus({ preventScroll: true });
  });

  cancel.addEventListener('click', function () {
    var target = replyButton;
    clearReply();
    if (target) target.focus();
  });

  modal.querySelector('.js-close-modal').addEventListener('click', function () {
    modal.close();
  });

  modal.addEventListener('close', function () {
    var target = previousFocus;
    if (!target || target === document.body || target.disabled || !target.getClientRects().length) {
      target = message;
    }
    target.focus();
  });

  function setPending(pending) {
    $form.toggleClass('disabled', pending);
    $form.find('textarea, input[type="text"], input[type="email"]').not('[name="g-recaptcha-response"]').prop('readOnly', pending);
    replies.add(cancel).prop('disabled', pending);
    submit.disabled = true;
  }

  function finish(title, text, successful) {
    if (successful) {
      form.reset();
      clearReply();
    }
    setPending(false);
    grecaptcha.reset();
    modal.querySelector('.js-modal-title').textContent = title;
    modal.querySelector('.js-modal-text').textContent = text;
    modal.showModal();
  }

  $form.on('submit', function (event) {
    event.preventDefault();
    var preview = form.hasAttribute('data-comment-preview');
    var action = form.getAttribute('action');
    var token = form.elements['g-recaptcha-response'];
    if ((!preview && !action) || submit.disabled || $form.hasClass('disabled') || !token || !token.value) return;

    previousFocus = document.activeElement;
    var data = preview ? null : $form.serialize();
    setPending(true);

    if (preview) {
      setTimeout(function () {
        finish('Preview complete', 'Your comment stayed in this browser.', true);
      }, 1000);
      return;
    }

    $.ajax({
      type: form.method,
      url: action,
      data: data,
      timeout: 30000,
      dataType: 'json',
      contentType: 'application/x-www-form-urlencoded',
      success: function (response) {
        if (response && response.success === true) {
          finish('Comment Submitted', 'Thank you for your comment.', true);
        } else {
          finish('Submission Unconfirmed', 'Check the post before submitting your comment again.', false);
        }
      },
      error: function (xhr, status) {
        var response = xhr.responseJSON || {};
        if (status !== 'timeout' && response.success === false) {
          var code = typeof response.errorCode === 'string' ? ' [' + response.errorCode + ']' : '';
          finish('Comment Submission Failed', 'Your comment could not be submitted. Please try again.' + code, false);
        } else {
          finish('Submission Unconfirmed', 'Check the post before submitting your comment again.', false);
        }
      }
    });
  });
})(jQuery);

function enableBtn() {
  var button = document.getElementById('comment-form-submit');
  if ((button.form.hasAttribute('action') || button.form.hasAttribute('data-comment-preview')) &&
      !button.form.classList.contains('disabled')) {
    button.disabled = false;
  }
}

function disableBtn() {
  document.getElementById('comment-form-submit').disabled = true;
}
