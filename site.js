(function () {
  document.documentElement.classList.add("js");

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  // Header border once scrolled
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Number each step of the mini flow diagrams so CSS can play them in sequence
  document.querySelectorAll(".mini-flow").forEach(function (flow) {
    var steps = flow.children;
    for (var i = 0; i < steps.length; i++) {
      steps[i].style.setProperty("--step", i);
    }
    flow.style.setProperty("--total", steps.length);
  });

  // Reveal on scroll (each element animates once, on first view)
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Client reviews: move along one card every few seconds, then start again from the first.
  // Waits while the visitor is hovering, focused inside, scrolling by hand or looking elsewhere.
  document.querySelectorAll("[data-reviews]").forEach(function (root) {
    var track = root.querySelector(".reviews-track");
    var pause = root.querySelector("[data-reviews-pause]");
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paused = still;
    var hovered = false;
    var inView = !("IntersectionObserver" in window);
    var timer;

    var go = function (direction) {
      var step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      var last = Math.round((track.scrollWidth - track.clientWidth) / step);
      var next = Math.round(track.scrollLeft / step) + direction;
      if (next > last) next = 0;
      if (next < 0) next = last;
      track.scrollTo({ left: next * step, behavior: still ? "auto" : "smooth" });
    };
    var restart = function () {
      clearInterval(timer);
      timer = setInterval(function () {
        var focused = root.querySelector(":focus-visible");
        if (!paused && !hovered && !focused && inView && !document.hidden) go(1);
      }, 6000);
    };
    var showPaused = function () {
      pause.classList.toggle("is-paused", paused);
      pause.setAttribute("aria-label", paused ? "Play reviews" : "Pause reviews");
    };

    root.querySelector("[data-reviews-prev]").addEventListener("click", function () {
      go(-1);
      restart();
    });
    root.querySelector("[data-reviews-next]").addEventListener("click", function () {
      go(1);
      restart();
    });
    pause.addEventListener("click", function () {
      paused = !paused;
      showPaused();
      restart();
    });
    // Touch has no real hover, so only a mouse holds the cards still
    track.addEventListener("pointerenter", function (event) {
      hovered = event.pointerType === "mouse";
    });
    track.addEventListener("pointerleave", function () {
      hovered = false;
    });
    track.addEventListener("scroll", restart, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[entries.length - 1].isIntersecting;
      }, { threshold: 0.4 }).observe(track);
    }

    root.querySelector(".reviews-controls").hidden = false;
    showPaused();
    restart();
  });

  // Cursor glow on service tiles
  document.querySelectorAll(".tile").forEach(function (tile) {
    tile.addEventListener("pointermove", function (event) {
      var rect = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", event.clientX - rect.left + "px");
      tile.style.setProperty("--my", event.clientY - rect.top + "px");
    });
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
