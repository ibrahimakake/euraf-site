/* ===== Animations Euraf - apparition au defilement ===== */
(function () {
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit || !("IntersectionObserver" in window)) return;

  // Marque le document : sans JS, aucun element n'est masque.
  document.documentElement.classList.add("anim");

  // Ce qui apparait : cadres photo, vignettes, cartes, etapes, membres, documents.
  var SEL = ".ph, .tf, .c, .pcard, .card, .step, .pil, .member, .doc-card, .sec-row, .aud, .fam, .quote";

  function grouper() {
    var vus = [];
    document.querySelectorAll(SEL).forEach(function (el) {
      // Un element deja contenu dans un autre element anime ne s'anime pas deux fois.
      if (el.closest(".rv")) return;
      el.classList.add("rv");
      vus.push(el);
    });
    // Decalage : les voisins immediats arrivent l'un apres l'autre, 70 ms d'ecart, 4 maximum.
    var parents = new Map();
    vus.forEach(function (el) {
      var p = el.parentElement;
      if (!parents.has(p)) parents.set(p, 0);
      var i = parents.get(p);
      el.style.setProperty("--d", Math.min(i, 4) * 70 + "ms");
      parents.set(p, i + 1);
    });
    return vus;
  }

  var cibles = grouper();

  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        obs.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });

  cibles.forEach(function (el) { obs.observe(el); });

  // Ce qui est deja a l'ecran au chargement apparait tout de suite.
  requestAnimationFrame(function () {
    cibles.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) { el.classList.add("in"); obs.unobserve(el); }
    });
  });

  // Travelling lent sur la photo d'accueil, si elle est chargee.
  var hero = document.querySelector(".hero .bg, .hero .ph, .hero figure");
  if (hero && hero.querySelector("img")) hero.classList.add("hero-kb");

  // Ombre de l'en-tete au defilement.
  var head = document.querySelector("header.top, .site-head, body > header");
  if (head) {
    var maj = function () { head.classList.toggle("scrolled", window.scrollY > 40); };
    maj();
    window.addEventListener("scroll", maj, { passive: true });
  }
  // Le bloc "Avant l'expedition" : les traits se tracent et les coches tombent, une seule fois.
  var cw = document.querySelector(".cw");
  if (cw) {
    var lancer = function () { cw.classList.add("go"); };
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { lancer(); o.disconnect(); } });
    }, { threshold: .35 }).observe(cw);
  }
})();
