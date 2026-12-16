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

    // Mode tabs: Quick Goal Finder vs Live Plant Sizing Calculator
    var tabGoal = document.getElementById("finder-tab-goal");
    var tabCalc = document.getElementById("finder-tab-calc");
    var panelGoal = document.getElementById("finder-panel-goal");
    var panelCalc = document.getElementById("finder-panel-calc");

    function setFinderMode(mode) {
      if (!tabGoal || !tabCalc || !panelGoal || !panelCalc) return;
      var isCalc = mode === "calc";
      tabGoal.classList.toggle("is-active", !isCalc);
      tabCalc.classList.toggle("is-active", isCalc);
      panelGoal.classList.toggle("hidden", isCalc);
      panelCalc.classList.toggle("hidden", !isCalc);
    }

    if (tabGoal) tabGoal.addEventListener("click", function () { setFinderMode("goal"); });
    if (tabCalc) tabCalc.addEventListener("click", function () { setFinderMode("calc"); });

    // Live Sizing Calculator
    var flowInput = document.getElementById("calc-flow");
    var tdsInput = document.getElementById("calc-tds");
    var hardInput = document.getElementById("calc-hardness");
    var useInput = document.getElementById("calc-use");
    var ironInput = document.getElementById("calc-iron");

    if (flowInput && tdsInput && hardInput && useInput && ironInput) {
      var calcState = { id: "reverse-osmosis-ro-plants", capacity: "5,000 LPH", notes: "" };

      function syncSliderFill(el) {
        var min = parseFloat(el.min) || 0;
        var max = parseFloat(el.max) || 100;
        var val = parseFloat(el.value) || 0;
        var pct = ((val - min) / Math.max(max - min, 1)) * 100;
        el.style.setProperty("--range-pct", pct.toFixed(1) + "%");
      }

      function formatFlow(lph) {
        if (lph >= 1000) {
          var m3 = (lph / 1000).toFixed(lph % 1000 === 0 ? 0 : 1);
          return lph.toLocaleString("en-IN") + " LPH (" + m3 + " m³/hr)";
        }
        return lph.toLocaleString("en-IN") + " LPH";
      }

      function computeSizing() {
        syncSliderFill(flowInput);
        syncSliderFill(tdsInput);
        syncSliderFill(hardInput);

        var lph = parseInt(flowInput.value, 10) || 5000;
        var tds = parseInt(tdsInput.value, 10) || 1500;
        var hard = parseInt(hardInput.value, 10) || 350;
        var appUse = useInput.value;
        var hasIron = ironInput.checked;

        document.getElementById("calc-flow-val").textContent = formatFlow(lph);
        document.getElementById("calc-tds-val").textContent = tds.toLocaleString("en-IN") + " ppm";
        document.getElementById("calc-hardness-val").textContent = hard.toLocaleString("en-IN") + " ppm";

        var train = ["PSF", "ACF"];
        if (hasIron) train.unshift("Aeration + IRP");
        if (hard > 250 || appUse === "cooling") train.push("Softener");

        var systemId = "reverse-osmosis-ro-plants";
        var systemTitle = formatFlow(lph).split(" (")[0] + " Reverse Osmosis (RO) Plant";
        var recovery = tds > 3500 ? "50% – 60%" : tds > 2000 ? "60% – 68%" : "68% – 75%";
        var outlet = "< 100 ppm TDS";
        var moc = appUse === "drinking" || appUse === "boiler" ? "SS 304 / SS 316 Skid" : "SS 304 / FRP Vessels";

        if (appUse === "boiler" && tds <= 600) {
          systemId = "demineralization-dm-plants";
          systemTitle = formatFlow(lph).split(" (")[0] + " DM + Mixed Bed Plant";
          train.push("SAC", "SBA", "Mixed Bed Polisher");
          recovery = "90% – 95%";
          outlet = "< 0.1 µS/cm";
        } else if (appUse === "boiler") {
          systemId = "demineralization-dm-plants";
          systemTitle = formatFlow(lph).split(" (")[0] + " RO + DM Polisher Skid";
          train.push("RO System", "Mixed Bed Polisher");
          recovery = "65% – 72%";
          outlet = "< 0.1 µS/cm";
        } else if (appUse === "cooling" && tds <= 700) {
          systemId = "water-softeners";
          systemTitle = formatFlow(lph).split(" (")[0] + " Industrial Water Softener";
          recovery = "95%+";
          outlet = "< 10 ppm Hardness";
        } else if (tds <= 400 && hasIron) {
          systemId = "iron-removal-plants";
          systemTitle = formatFlow(lph).split(" (")[0] + " Iron Removal Plant (IRP)";
          recovery = "92% – 96%";
          outlet = "> 95% Iron Removed";
        } else if (appUse === "drinking") {
          systemId = "mineral-water-plants";
          systemTitle = formatFlow(lph).split(" (")[0] + " Mineral Water RO + UV + Ozone";
          train.push("Micron Filter", "RO", "UV + Ozone");
          outlet = "BIS IS:14543";
        } else {
          train.push("Antiscalant Dosing", "Micron", "RO System");
        }

        document.getElementById("calc-title").textContent = systemTitle;
        document.getElementById("calc-train").textContent = train.join(" → ");
        document.getElementById("calc-daily").textContent = (lph * 12).toLocaleString("en-IN") + " L/day";
        document.getElementById("calc-recovery").textContent = recovery;
        document.getElementById("calc-outlet").textContent = outlet;
        document.getElementById("calc-moc").textContent = moc;

        calcState.id = systemId;
        calcState.capacity = formatFlow(lph);
        calcState.notes = "Sizing Estimate: Flow " + formatFlow(lph) + ", Feed TDS " + tds + " ppm, Hardness " + hard + " ppm, Iron/Odour: " + (hasIron ? "Yes" : "Normal") + ", Application: " + appUse + ". Recommended train: " + train.join(" -> ");
      }

      [flowInput, tdsInput, hardInput, useInput, ironInput].forEach(function (el) {
        el.addEventListener("input", computeSizing);
        el.addEventListener("change", computeSizing);
      });

      document.getElementById("calc-quote-btn")?.addEventListener("click", function () {
        window.redirectToQuote(calcState.id, { capacity: calcState.capacity, notes: calcState.notes });
      });
      document.getElementById("calc-specs-btn")?.addEventListener("click", function () {
        window.openProductModal(calcState.id);
      });

      computeSizing();
    }
  }

  // 7. Interactive customer sector filter on Home page
  function setupHomeCustomerFilters() {
    var filterBar = document.getElementById("home-customer-filters");
    var grid = document.getElementById("home-customer-grid");
    var countEl = document.getElementById("home-customer-count");
    if (!filterBar || !grid) return;

    var pills = Array.prototype.slice.call(filterBar.querySelectorAll(".filter-pill"));
    var items = Array.prototype.slice.call(grid.children);

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var sector = pill.getAttribute("data-sector") || "all";
        pills.forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");

        var visible = 0;
        items.forEach(function (card) {
          var match = sector === "all" || card.getAttribute("data-sector") === sector;
          card.classList.toggle("hidden", !match);
          if (match) visible++;
        });
        if (countEl) {
          countEl.textContent = "Showing " + visible + " of " + items.length + " clients";
        }
      });
    });
  }

  setupRotator();
  setupFlow();
  setupCounters();
  setupMarquee();
  setupReveal();
  setupFinder();
  setupHomeCustomerFilters();
})();
