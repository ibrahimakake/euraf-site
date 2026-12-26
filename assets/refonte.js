/* Animations du nouveau style. Sans JavaScript ou avec « animations réduites », tout reste visible et fixe. */
(function () {
  var reduit = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var borne = function (v) { return Math.max(0, Math.min(1, v)); };

  if (!reduit && "IntersectionObserver" in window) {
    var voir = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("vu"); voir.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });

    document.querySelectorAll("section h2").forEach(function (h) {
      if (h.closest(".rv, .hero, .phero")) return;
      h.classList.add("monte"); voir.observe(h);
    });

    document.querySelectorAll(".tile, .fam-card, .act, .pil > div").forEach(function (el, i) {
      var traits = el.querySelectorAll("svg *");
      if (!traits.length) return;
      traits.forEach(function (t) { t.setAttribute("pathLength", "1"); });
      el.style.setProperty("--d", (i % 3) * 140 + "ms");
      el.classList.add("trace"); voir.observe(el);
    });

    var route = document.getElementById("rnow");
    if (route) {
      var sillage = route.cloneNode();
      sillage.removeAttribute("id");
      sillage.setAttribute("class", "sillage");
      sillage.setAttribute("pathLength", "1");
      route.parentNode.insertBefore(sillage, route.nextSibling);
    }
  }

  var frises = [].slice.call(document.querySelectorAll(".steps, .frise"));
  if (!frises.length) return;
  frises.forEach(function (f) { f.classList.add("defile"); });

  function avancer() {
    var h = innerHeight;
    frises.forEach(function (f) {
      var r = f.getBoundingClientRect();
      var debout = f.classList.contains("frise") || matchMedia("(max-width:900px)").matches;
      var p = reduit ? 1 : borne(debout ? (h * 0.72 - r.top) / r.height : (h * 0.88 - r.top) / (h * 0.5));
      var pas = f.querySelectorAll(":scope > li, :scope > .step");
      var n = pas.length - 1;
      pas.forEach(function (el, i) {
        el.style.setProperty("--f", borne(p * n - i));
        el.classList.toggle("on", p > 0 && p * n >= i - 0.02);
      });
      f.style.setProperty("--p", p);
      f.style.setProperty("--x", p * 0.8 * f.clientWidth + "px");
    });
  }
  var attente = false;
  function demander() {
    if (attente) return;
    attente = true;
    requestAnimationFrame(function () { attente = false; avancer(); });
  }
  addEventListener("scroll", demander, { passive: true });
  addEventListener("resize", demander);
  avancer();
})();
