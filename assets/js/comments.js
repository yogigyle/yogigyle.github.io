// Static Comments:
// [AVIRAM] This whole file (assets\js\comments.js) was added for the sole purpose of Static comments from: https://github.com/eduardoboucas/popcorn/blob/gh-pages/js/main.js
// [AVIRAM] You may see there's an additional file named main.js (in assets\js\main.js), that one is the original Forty main.js file

(function ($) {
  $('.js-form[action], .js-form[data-comment-preview]').submit(function () {
    var form = this;
    var $form = $(form);
    var submitButton = document.getElementById('comment-form-submit');
    var response = form.elements['g-recaptcha-response'];
    if (submitButton.disabled || $form.hasClass('disabled') || !response || !response.value) {
      return false;
    }

    submitButton.disabled = true;
    $form.addClass('disabled');

    function resetForm() {
      form.reset();
      var cancelReply = document.getElementById('cancel-comment-reply-link');
      if (cancelReply.onclick) {
        cancelReply.click();
      }
    }

    function finishSubmission() {
      submitButton.disabled = true;
      $form.removeClass('disabled');
      grecaptcha.reset();
    }

    if (form.hasAttribute('data-comment-preview')) {
      setTimeout(function () {
        resetForm();
        finishSubmission();
        showModal('Preview complete', 'Your comment stayed in this browser.');
      }, 1000);
      return false;
    }

    $.ajax({
      type: $form.attr('method'),
      url: $form.attr('action'),
      data: $form.serialize(),
      contentType: 'application/x-www-form-urlencoded',
      success: function () {
        resetForm();
        showModal('Comment Submitted', 'Thank you for your comment.');
      },
      error: function (err) {
        var code = (err.responseJSON || {}).errorCode;
        var message = 'Your comment could not be submitted. Please try again.';
        if (typeof code === 'string' && code) {
          message += ' [' + code + ']';
        }
        showModal('Comment Submission Failed', message);
      },
      complete: finishSubmission
    });
    return false;
  });

  $('.js-close-modal').click(function () {
    $('body').removeClass('show-modal');
  });

  function showModal(title, message) {
    $('.js-modal-title').text(title);
    $('.js-modal-text').text(message);
    $('body').addClass('show-modal');
  }
})(jQuery);

  // Staticman comment replies, from https://github.com/mmistakes/made-mistakes-jekyll
  // modified from Wordpress https://core.svn.wordpress.org/trunk/wp-includes/js/comment-reply.js
  // Released under the GNU General Public License - https://wordpress.org/about/gpl/
  // addComment.moveForm is called from comment.html when the reply link is clicked.
  var addComment = {
	// commId - the id attribute of the comment replied to (e.g., "comment-10")
	// respondId - the string 'respond', I guess
	// postId - the page slug
	moveForm: function( commId, respondId, postId, parentUid ) {
	  var div, element, style, cssHidden,
	  t           = this,                    //t is the addComment object, with functions moveForm and I, and variable respondId
	  comm        = t.I( commId ),                                // whole comment
	  respond     = t.I( respondId ),                             // whole new comment form
	  cancel      = t.I( 'cancel-comment-reply-link' ),           // whole reply cancel link
	  parentuidF  = t.I( 'comment-replying-to-uid' ),             // a hidden element in the comment
	  post        = t.I( 'comment-post-slug' ),                   // null
	  commentForm = respond.getElementsByTagName( 'form' )[0];    // the <form> part of the comment_form div
  
	  if ( ! comm || ! respond || ! cancel || ! parentuidF || ! commentForm ) {
		return;
	  }
  
	  t.respondId = respondId;
	  postId = postId || false;
  
	  if ( ! t.I( 'sm-temp-form-div' ) ) {
		div = document.createElement( 'div' );
		div.id = 'sm-temp-form-div';
		div.style.display = 'none';
		respond.parentNode.insertBefore( div, respond ); //create and insert a bookmark div right before comment form
	  }
  
	  comm.parentNode.insertBefore( respond, comm.nextSibling );  //move the form from the bottom to above the next sibling
	  if ( post && postId ) {
		post.value = postId;
	  }
	  parentuidF.value = parentUid;
	  cancel.style.display = '';                        //make the cancel link visible
  
	  cancel.onclick = function() {
		var t       = addComment,
		temp    = t.I( 'sm-temp-form-div' ),            //temp is the original bookmark
		respond = t.I( t.respondId );                   //respond is the comment form
  
		if ( ! temp || ! respond ) {
		  return;
		}
  
		t.I( 'comment-replying-to-uid' ).value = null;
		temp.parentNode.insertBefore( respond, temp );  //move the comment form to its original location
		temp.parentNode.removeChild( temp );            //remove the bookmark div
		this.style.display = 'none';                    //make the cancel link invisible
		this.onclick = null;                            //retire the onclick handler
		return false;
	  };
  
	  /*
	   * Set initial focus to the first form focusable element.
	   * Try/catch used just to avoid errors in IE 7- which return visibility
	   * 'inherit' when the visibility value is inherited from an ancestor.
	   */
	  try {
		for ( var i = 0; i < commentForm.elements.length; i++ ) {
		  element = commentForm.elements[i];
		  cssHidden = false;
  
		  // Modern browsers.
		  if ( 'getComputedStyle' in window ) {
			style = window.getComputedStyle( element );
		  // IE 8.
		  } else if ( document.documentElement.currentStyle ) {
		  style = element.currentStyle;
		  }
  
		/*
		 * For display none, do the same thing jQuery does. For visibility,
		 * check the element computed style since browsers are already doing
		 * the job for us. In fact, the visibility computed style is the actual
		 * computed value and already takes into account the element ancestors.
		 */
		  if ( ( element.offsetWidth <= 0 && element.offsetHeight <= 0 ) || style.visibility === 'hidden' ) {
			cssHidden = true;
		  }
  
		  // Skip form elements that are hidden or disabled.
		  if ( 'hidden' === element.type || element.disabled || cssHidden ) {
			continue;
		  }
  
		  element.focus();
		  // Stop after the first focusable element.
		  break;
		}
  
	  } catch( er ) {}
  
	  return false;
	},
  
	I: function( id ) {
	  return document.getElementById( id );
	}
  };


// [Aviram 2024-04-23] Adding a script to disable the submit button until reCaptcha is done:
function enableBtn(){
	var button = document.getElementById("comment-form-submit");
	if ((button.form.hasAttribute('action') || button.form.hasAttribute('data-comment-preview')) && !button.form.classList.contains('disabled')) {
	  button.disabled = false;
	}
  }

function disableBtn(){
	document.getElementById("comment-form-submit").disabled = true;
  }
