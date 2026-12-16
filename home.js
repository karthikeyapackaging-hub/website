/**
 * KPT Home Page Interactions
 * Animated intro (audience rotator), process flow steps, count-up stats,
 * customer marquee, scroll reveals and the "Find my system" recommender.
 * All motion respects prefers-reduced-motion.
 */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  // 1. Rotating audience line in the hero
  function setupRotator() {
    var el = document.getElementById("kpt-rotator");
    if (!el || reduce) return;

    var words = [
      "seafood processors",
      "pharma plants",
      "boilers and power plants",
      "food and beverage lines",
      "hotels and hospitals",
      "growing towns"
    ];
    var i = 0;
    var pos = words[0].length;
    var phase = "hold";

    function step() {
      var word = words[i];

      if (phase === "hold") {
        phase = "erase";
        setTimeout(step, 1900);
        return;
      }

      if (phase === "erase") {
        pos--;
        el.textContent = word.slice(0, Math.max(pos, 0));
        if (pos <= 0) {
          i = (i + 1) % words.length;
          pos = 0;
          phase = "type";
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 36);
        return;
      }

      pos++;
      el.textContent = words[i].slice(0, pos);
      if (pos >= words[i].length) {
        phase = "hold";
        setTimeout(step, 1700);
        return;
      }
      setTimeout(step, 62);
    }

    setTimeout(step, 1400);
  }

  // 2. Interactive process flow under the hero image
  function setupFlow() {
    var steps = Array.prototype.slice.call(document.querySelectorAll(".kpt-flow-step"));
    var status = document.getElementById("kpt-flow-status");
    if (!steps.length) return;

    var idx = 0;

    function activate(n) {
      steps.forEach(function (s, k) {
        s.classList.toggle("is-active", k === n);
      });
      if (status) {
        status.textContent = steps[n].getAttribute("data-label") || "";
      }
    }

    steps.forEach(function (btn, k) {
      btn.addEventListener("click", function () {
        idx = k;
        activate(idx);
      });
    });

    if (reduce) return;

    setInterval(function () {
      if (document.hidden) return;
      idx = (idx + 1) % steps.length;
      activate(idx);
    }, 2600);
  }

  // 3. Count-up numbers (only when scrolled into view)
  function setupCounters() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    if (reduce || !("IntersectionObserver" in window)) return;

    function run(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1500;
      var start = null;

      function frame(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          io.unobserve(entry.target);
          run(entry.target);
        }
      });
    }, { threshold: 0.4 });

    nums.forEach(function (n) { io.observe(n); });
  }

  // 4. Loop the customer marquee without a visible jump
  function setupMarquee() {
    var track = document.getElementById("kpt-marquee-track");
    if (!track) return;
    track.innerHTML = track.innerHTML + track.innerHTML;
  }

  // 5. Reveal sections as they enter the viewport
  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });

    els.forEach(function (el) { io.observe(el); });
  }

  // 6. "Find my system" recommender
  function setupFinder() {
    var goals = Array.prototype.slice.call(document.querySelectorAll(".kpt-goal"));
    var reco = document.getElementById("kpt-reco");
    if (!goals.length || !reco) return;

    var map = {
      pure: "reverse-osmosis-ro-plants",
      hard: "water-softeners",
      iron: "iron-removal-plants",
      purity: "demineralization-dm-plants"
    };

    var nameEl = document.getElementById("reco-name");
    var overviewEl = document.getElementById("reco-overview");
    var capEl = document.getElementById("reco-capacity");
    var imgEl = document.getElementById("reco-image");
    var featureEls = [
      document.getElementById("reco-f1"),
      document.getElementById("reco-f2"),
      document.getElementById("reco-f3")
    ];
    var specsBtn = document.getElementById("reco-specs-btn");
    var quoteBtn = document.getElementById("reco-quote-btn");
    var currentId = null;

    function show(goalKey) {
      var id = map[goalKey];
      if (!id || typeof window.getAllProducts !== "function") return;
      var product = window.getAllProducts().find(function (p) { return p.id === id; });
      if (!product) return;

      currentId = product.id;
      reco.classList.add("is-swapping");

      setTimeout(function () {
        if (nameEl) nameEl.textContent = product.name;
        if (overviewEl) overviewEl.textContent = product.overview;
        if (capEl) capEl.textContent = product.capacity;
        if (imgEl) {
          imgEl.src = product.image;
          imgEl.alt = product.name;
        }
        (product.features || []).slice(0, 3).forEach(function (f, k) {
          if (featureEls[k]) featureEls[k].textContent = f;
        });
        reco.classList.remove("is-swapping");
      }, reduce ? 0 : 170);
    }

    goals.forEach(function (btn) {
      btn.addEventListener("click", function () {
        goals.forEach(function (g) {
          g.classList.remove("is-active");
          g.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        show(btn.getAttribute("data-goal"));
      });
    });

    if (specsBtn) {
      specsBtn.addEventListener("click", function () {
        if (currentId) window.openProductModal(currentId);
      });
    }
    if (quoteBtn) {
      quoteBtn.addEventListener("click", function () {
        if (currentId) window.redirectToQuote(currentId);
      });
    }

    show("pure");
  }

  setupRotator();
  setupFlow();
  setupCounters();
  setupMarquee();
  setupReveal();
  setupFinder();
})();
