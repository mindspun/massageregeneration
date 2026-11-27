/* Site-wide script for the static Massage Regeneration site.
 *
 * Mobile menu: Divi's own hamburger handlers misbehave on this static copy
 * (its smooth-scroll handler throws on taps and iOS Safari may not fire the
 * click at all), so we handle the toggle ourselves in the capture phase and
 * stop the event before Divi's handlers run.
 */
(function () {
  function toggle(nav) {
    var menu = nav.querySelector('#mobile_menu');
    if (!menu) return;
    var opening = nav.classList.contains('closed');
    nav.classList.toggle('closed', !opening);
    nav.classList.toggle('opened', opening);
    var visible = nav.offsetParent !== null; // false on desktop, where the hamburger is hidden
    if (window.jQuery && visible) {
      var $menu = window.jQuery(menu).stop(true, true);
      if (opening) $menu.slideDown(300);
      else $menu.slideUp(300, function () { menu.style.display = 'none'; });
    } else {
      menu.style.display = opening ? 'block' : 'none';
    }
  }

  document.addEventListener('click', function (e) {
    var nav = e.target.closest && e.target.closest('#et_mobile_nav_menu .mobile_nav');
    if (!nav) return;
    // Taps on links inside the open menu should just navigate.
    if (e.target.closest('#mobile_menu')) {
      e.stopPropagation();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    toggle(nav);
  }, true);
})();
