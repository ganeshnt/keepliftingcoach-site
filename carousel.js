/* Keep Lifting: swipe carousels ("How it works" and "Also in 1.0").
   Progressive enhancement only. Without this script the tracks still swipe (CSS
   scroll-snap) and a "Swipe" hint shows instead of the controls. With it, each carousel
   gets dots (one button per card) and previous/next arrows, mouse drag on desktop,
   left/right arrow keys on the focused track, and one small sideways nudge the first
   time a carousel comes into view (not when the visitor prefers reduced motion).
   No libraries, no network requests, no cookies, no storage. */
(function () {
  var root = document.documentElement;
  root.className += " js";
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function reduced() { return !!(mq && mq.matches); }

  var CHEVRON = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>'
  };

  function button(cls, label, html) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.setAttribute("aria-label", label);
    b.innerHTML = html;
    return b;
  }

  function setup(carousel) {
    var track = carousel.querySelector(".track");
    if (!track) return;
    var cards = Array.prototype.slice.call(track.children);
    var n = cards.length;
    if (n < 2) return;

    // Controls under the track: ‹ ● ● ● ›
    var bar = document.createElement("div");
    bar.className = "carousel-controls";
    var prev = button("arrow prev", "Previous card", CHEVRON.prev);
    var next = button("arrow next", "Next card", CHEVRON.next);
    var dotsBox = document.createElement("div");
    dotsBox.className = "dots";
    var dots = cards.map(function (card, i) {
      var d = button("dot", "Card " + (i + 1) + " of " + n, "");
      d.addEventListener("click", function () { go(i); });
      dotsBox.appendChild(d);
      return d;
    });
    bar.appendChild(prev);
    bar.appendChild(dotsBox);
    bar.appendChild(next);
    track.parentNode.insertBefore(bar, track.nextSibling);

    var index = 0, pending = -1, pendingTimer = 0, queued = false;

    function maxLeft() { return track.scrollWidth - track.clientWidth; }
    function scrollable() { return maxLeft() > 2; }
    function startPad() {
      var cs = getComputedStyle(track);
      var p = parseFloat(cs.scrollPaddingLeft);
      return isNaN(p) ? parseFloat(cs.paddingLeft) || 0 : p;
    }
    function leftOf(i) {
      var t = track.getBoundingClientRect().left;
      var x = track.scrollLeft + cards[i].getBoundingClientRect().left - t - startPad();
      return Math.max(0, Math.min(Math.round(x), maxLeft()));
    }
    function nearest() {
      var sl = track.scrollLeft;
      if (sl >= maxLeft() - 2) return n - 1;
      var best = 0, dist = Infinity;
      for (var i = 0; i < n; i++) {
        var d = Math.abs(leftOf(i) - sl);
        if (d < dist) { dist = d; best = i; }
      }
      return best;
    }
    function setDisabled(b, off, other) {
      if (b.disabled === off) return;
      if (off && document.activeElement === b) (other.disabled ? track : other).focus();
      b.disabled = off;
    }
    function render() {
      carousel.classList.toggle("is-static", !scrollable());
      for (var i = 0; i < n; i++) {
        if (i === index) dots[i].setAttribute("aria-current", "true");
        else dots[i].removeAttribute("aria-current");
      }
      setDisabled(prev, index === 0, next);
      setDisabled(next, index === n - 1, prev);
    }
    function update() {
      queued = false;
      index = pending >= 0 ? pending : nearest();
      render();
    }
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }
    function settle() {
      clearTimeout(pendingTimer);
      pending = -1;
      track.classList.remove("dragging");
      queue();
    }
    function go(i) {
      i = Math.max(0, Math.min(i, n - 1));
      stopNudge();
      pending = i;
      index = i;
      render();
      var left = leftOf(i);
      try { track.scrollTo({ left: left, behavior: reduced() ? "auto" : "smooth" }); }
      catch (e) { track.scrollLeft = left; }
      clearTimeout(pendingTimer);
      pendingTimer = setTimeout(settle, reduced() ? 50 : 700);
    }

    prev.addEventListener("click", function () { go(index - 1); });
    next.addEventListener("click", function () { go(index + 1); });
    track.addEventListener("scroll", queue, { passive: true });
    track.addEventListener("scrollend", function () { if (pending >= 0) settle(); });
    window.addEventListener("resize", queue);
    track.addEventListener("keydown", function (e) {
      if (e.target !== track) return;
      var k = e.key;
      if (k === "ArrowRight" || k === "Right") go(index + 1);
      else if (k === "ArrowLeft" || k === "Left") go(index - 1);
      else if (k === "Home") go(0);
      else if (k === "End") go(n - 1);
      else return;
      e.preventDefault();
    });

    // Mouse drag on desktop (touch and trackpads already swipe natively).
    var drag = null, justDragged = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0 || !scrollable()) return;
      drag = { x: e.clientX, left: track.scrollLeft, from: index, moved: false, id: e.pointerId };
    });
    track.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return;
        drag.moved = true;
        stopNudge();
        track.classList.add("dragging");
        try { track.setPointerCapture(e.pointerId); } catch (err) {}
      }
      track.scrollLeft = drag.left - dx;
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag;
      drag = null;
      if (!d.moved) return;
      justDragged = true;
      setTimeout(function () { justDragged = false; }, 0);
      var dx = e.clientX - d.x;
      go(dx < -40 ? d.from + 1 : dx > 40 ? d.from - 1 : d.from);
    }
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("click", function (e) {
      if (justDragged) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });

    // One gentle nudge the first time the carousel is on screen, to show it moves sideways.
    var nudges = [];
    function stopNudge() {
      nudges.forEach(function (a) { a.cancel(); });
      nudges = [];
    }
    if ("IntersectionObserver" in window && cards[0].animate) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        setTimeout(function () {
          if (reduced() || !scrollable() || track.scrollLeft > 2 || drag) return;
          nudges = cards.map(function (card) {
            return card.animate(
              [{ transform: "translateX(0)" }, { transform: "translateX(-44px)" }, { transform: "translateX(0)" }],
              { duration: 1100, easing: "cubic-bezier(.45,0,.25,1)" }
            );
          });
        }, 400);
      }, { threshold: 0.6 });
      io.observe(track);
      track.addEventListener("pointerdown", stopNudge);
      track.addEventListener("touchstart", stopNudge, { passive: true });
    }

    render();
    queue();
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".carousel"), setup);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
