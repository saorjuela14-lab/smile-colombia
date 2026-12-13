(function () {
  var CONTACT_EMAIL = "contacto@smilecolombia.co";
  var MSG = {
    es: {
      base: "Hola SMILE COLOMBIA+, vivo en el exterior y quiero mi valoración por fotos.",
      chequeo: "Hola SMILE COLOMBIA+, me interesa el paquete Chequeo integral + plan.",
      ortodoncia: "Hola SMILE COLOMBIA+, me interesa el paquete Ortodoncia en tus viajes.",
      express: "Hola SMILE COLOMBIA+, me interesa el paquete Sonrisa express."
    },
    en: {
      base: "Hi SMILE COLOMBIA+, I live abroad and I'd like a photo assessment.",
      chequeo: "Hi SMILE COLOMBIA+, I'm interested in the Full check-up + plan package.",
      ortodoncia: "Hi SMILE COLOMBIA+, I'm interested in the Orthodontics on your trips package.",
      express: "Hi SMILE COLOMBIA+, I'm interested in the Express smile package."
    }
  };

  function lang() {
    return document.documentElement.lang === "es" ? "es" : "en";
  }

  function mailHref(code, pkg) {
    var text = (MSG[code] && (MSG[code][pkg] || MSG[code].base)) || MSG.en.base;
    var subj = code === "es" ? "SMILE COLOMBIA+ — valoración por fotos" : "SMILE COLOMBIA+ — photo assessment";
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(text);
  }

  function applyLang(code, persist) {
    if (code !== "es" && code !== "en") code = "en";
    document.documentElement.lang = code;
    var body = document.body;
    if (body) {
      var title = body.getAttribute("data-title-" + code);
      var desc = body.getAttribute("data-desc-" + code);
      if (title) document.title = title;
      var d = document.querySelector('meta[name="description"]');
      if (d && desc) d.setAttribute("content", desc);
    }
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === code ? "true" : "false");
    });
    document.querySelectorAll(".mail-link, .wa-link").forEach(function (a) {
      a.href = mailHref(code, a.getAttribute("data-pkg"));
    });
    document.querySelectorAll("[data-aria-es]").forEach(function (el) {
      var v = el.getAttribute("data-aria-" + code);
      if (v) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll(".hero h1").forEach(function (h1) {
      var visible = null;
      h1.querySelectorAll("[data-l]").forEach(function (el) {
        if (window.getComputedStyle(el).display !== "none") visible = el;
      });
      if (visible) h1.setAttribute("aria-label", visible.textContent.replace(/\s+/g, " ").trim());
    });
    document.querySelectorAll("img[data-alt-es]").forEach(function (im) {
      var alt = im.getAttribute("data-alt-" + code);
      if (alt) im.alt = alt;
    });
    if (persist) {
      try { localStorage.setItem("lang", code); } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent("sc:lang", { detail: code }));
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.getAttribute("data-set-lang"), true);
    });
  });

  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu-principal");
  if (toggle && menu) {
    var closeMenu = function (focusBtn) {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      if (focusBtn) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var f = menu.querySelector("a");
        if (f) f.focus();
      }
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
    });
  }

  if (!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    document.querySelectorAll(".hero h1 [data-l]").forEach(function (el) {
      if (el.querySelector(".w")) return;
      var words = el.textContent.trim().split(/\s+/);
      el.textContent = "";
      words.forEach(function (w, i) {
        var sp = document.createElement("span");
        sp.className = "w";
        sp.setAttribute("aria-hidden", "true");
        sp.style.animationDelay = (i * 60) + "ms";
        sp.textContent = w;
        el.appendChild(sp);
        if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
      });
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var banner = document.getElementById("cookie-banner");
  var choice = "";
  try { choice = localStorage.getItem("sc_cookie_choice") || ""; } catch (e) {}
  function setChoice(value) {
    try { localStorage.setItem("sc_cookie_choice", value); } catch (e) {}
    if (banner) banner.hidden = true;
    document.body.classList.remove("cookies-open");
  }
  if (banner) {
    if (choice === "essential" || choice === "all") {
      banner.hidden = true;
    } else {
      banner.hidden = false;
      document.body.classList.add("cookies-open");
    }
    var essential = document.getElementById("cookie-essential");
    var accept = document.getElementById("cookie-accept");
    if (essential) essential.addEventListener("click", function () { setChoice("essential"); });
    if (accept) accept.addEventListener("click", function () { setChoice("all"); });
  }

  applyLang(lang(), false);

  window.SC = {
    email: CONTACT_EMAIL,
    lang: lang,
    setLang: function (code) { applyLang(code, true); },
    mailHref: mailHref
  };
})();
