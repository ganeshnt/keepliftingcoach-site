/* Keep Lifting: pinned feature sections.
   Progressive enhancement only. It turns the swipe carousels into pinned sections by
   adding class "pin" to <html> (not when the visitor prefers reduced motion). Where the
   browser has CSS scroll-driven animations, CSS moves the cards and dots; elsewhere this
   script moves them from the scroll position. No network requests, cookies or storage. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var cssDriven = !!(window.CSS && CSS.supports && CSS.supports("animation-timeline: view()"));
  var sections = [];
  var queued = false;

  function setMode() {
    root.classList.toggle("pin", !reduce.matches);
    queue();
  }

  // Same rhythm as the CSS keyframes: each card rests, then glides to the next.
  function position(p, n) {
    if (n < 2) return 0;
    var hold = n <= 3 ? 0.2 : 0.16;
    var move = (1 - n * hold) / (n - 1);
    var i = Math.min(Math.floor(p / (hold + move)), n - 1);
    var t = (p - i * (hold + move) - hold) / move;
    if (t <= 0 || i === n - 1) return i;
    t = Math.min(t, 1);
    return i + t * t * (3 - 2 * t);
  }

  function update() {
    queued = false;
    var on = root.classList.contains("pin");
    sections.forEach(function (s) {
      var pin = s.querySelector(".pin");
      var track = s.querySelector(".track");
      var dots = s.querySelectorAll(".pin-dots span");
      if (!pin || !track) return;
      var pinStyle = getComputedStyle(pin);
      if (!on || pinStyle.position !== "sticky") {
        track.style.transform = "";
        return;
      }
      var items = track.children;
      var n = items.length;
      var r = s.getBoundingClientRect();
      var top = parseFloat(pinStyle.top) || 0;
      var total = r.height - pin.offsetHeight;
      var p = total > 0 ? Math.min(Math.max((top - r.top) / total, 0), 1) : 0;
      var x = position(p, n);
      var step = n > 1 ? items[1].offsetLeft - items[0].offsetLeft : 0;
      track.style.transform = "translateX(" + (-x * step).toFixed(1) + "px)";
      var current = Math.round(x);
      for (var k = 0; k < dots.length; k++) dots[k].classList.toggle("on", k === current);
    });
  }

  function queue() {
    if (cssDriven || queued || !sections.length) return;
    queued = true;
    requestAnimationFrame(update);
  }

  setMode();
  if (reduce.addEventListener) reduce.addEventListener("change", setMode);
  if (cssDriven) return;

  document.addEventListener("DOMContentLoaded", function () {
    sections = Array.prototype.slice.call(document.querySelectorAll(".pinned"));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
  });
})();
