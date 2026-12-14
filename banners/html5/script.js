/* UMYTEAUTO – animovaný banner 300×250
 * 1) clickTag: jedna proměnná s cílovou URL (běžná konvence u HTML5 reklam)
 * 2) generuje padající „sníh“
 * 3) po najetí myší přehraje úvodní animaci znovu
 */
(function () {
  "use strict";

  var clickTag =
    "https://umyteauto.cz/" +
    "?utm_source=autoblog-demo" +
    "&utm_medium=display" +
    "&utm_campaign=vanocni-poukazy-2026" +
    "&utm_content=html5-300x250";

  var banner = document.getElementById("banner");
  banner.href = clickTag;

  // --- sníh ---------------------------------------------------------------
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    var snow = banner.querySelector(".snow");
    for (var i = 0; i < 18; i++) {
      var flake = document.createElement("span");
      var size = 1.5 + Math.random() * 2;
      flake.className = "flake";
      flake.style.left = Math.random() * 300 + "px";
      flake.style.width = flake.style.height = size + "px";
      flake.style.opacity = (0.2 + Math.random() * 0.4).toFixed(2);
      flake.style.animationDuration = 6 + Math.random() * 6 + "s";
      flake.style.animationDelay = -Math.random() * 12 + "s";
      flake.style.setProperty("--drift", Math.random() * 30 - 15 + "px");
      snow.appendChild(flake);
    }
  }

  // --- přehrání úvodní animace znovu po najetí myší ------------------------
  var INTRO_LENGTH = 3600; // ms – do té doby běží úvod, nepřerušujeme ho
  var introDone = false;
  setTimeout(function () { introDone = true; }, INTRO_LENGTH);

  var animated = banner.querySelectorAll(
    ".logo-img, .glow, .shine, .sparkle, .headline, .sub, .tags, .cta"
  );

  banner.addEventListener("mouseenter", function () {
    if (!introDone || reduceMotion) return;
    introDone = false;
    for (var i = 0; i < animated.length; i++) {
      var el = animated[i];
      el.style.animation = "none";
      void el.getBoundingClientRect(); // vynutí reflow → animace začne od nuly
      el.style.animation = "";
    }
    setTimeout(function () { introDone = true; }, INTRO_LENGTH);
  });
})();
