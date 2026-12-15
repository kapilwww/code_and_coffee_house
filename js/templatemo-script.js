/**
 *	www.templatemo.com
 */

/* HTML document is loaded. DOM is ready.
-----------------------------------------*/
$(document).ready(function(){

  // Show a greeting that matches the visitor's local time.
  var greetingElement = document.getElementById('greeting');
  if (greetingElement) {
    var now = new Date();
    var minutes = now.getHours() * 60 + now.getMinutes();
    var greeting;

    if (minutes >= 6 * 60 && minutes < 12 * 60) {
      greeting = 'Good Morning';
    } else if (minutes >= 12 * 60 && minutes <= 18 * 60) {
      greeting = 'Good Afternoon';
    } else if (minutes > 18 * 60 && minutes < 20 * 60) {
      greeting = 'Good Evening';
    } else {
      greeting = 'Good Night';
    }

    greetingElement.textContent = greeting + ', My love—may your coffee be as sweet as your smile.';
  }

	// Mobile menu
	$('.mobile-menu-icon').click(function(){
		$('.tm-nav').slideToggle();
	});

	$( window ).resize(function() {
		if($( window ).width() > 767) {
			$('.tm-nav').show();
		} else {
			$('.tm-nav').hide();
		}
	});

  // http://stackoverflow.com/questions/2851663/how-do-i-simulate-a-hover-with-a-touch-in-touch-enabled-browsers
  $('body').bind('touchstart', function() {});

  // Smooth scroll
  // https://css-tricks.com/snippets/jquery/smooth-scrolling/
  $('a[href*=#]:not([href=#])').click(function() {
    if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) +']');
      if (target.length) {
        $('html,body').animate({
          scrollTop: target.offset().top
        }, 1000);
        return false;
      }
    }
  });

});

$(window).load(function() {
	// Remove preloader
	// https://ihatetomatoes.net/create-custom-preloading-screen/
	$('body').addClass('loaded');
});