/* App fase 1. Todo el estado vive en este navegador. No hay cuenta ni envío de salud a un servidor. */
(function () {
  var KEYS = {
    consents: "sc_consents",
    profile: "sc_profile",
    quote: "sc_quote_pkg",
    checklist: "sc_checklist"
  };

  function lang() {
    return document.documentElement.lang === "es" ? "es" : "en";
  }
  function t(es, en) { return lang() === "es" ? es : en; }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }

  function selectedPackage() {
    try { return localStorage.getItem(KEYS.quote) || ""; } catch (e) { return ""; }
  }

  var quoteForm = document.getElementById("quote-form");
  if (quoteForm && window.SC_PRICES) {
    var savedPkg = selectedPackage();
    if (savedPkg) {
      var radio = quoteForm.querySelector('input[value="' + savedPkg + '"]');
      if (radio) radio.checked = true;
    }
    function renderQuote() {
      var out = document.getElementById("quote-out");
      if (!out) return;
      var picked = "";
      quoteForm.querySelectorAll('input[name="pkg"]').forEach(function (r) { if (r.checked) picked = r.value; });
      if (!picked) {
        out.hidden = true;
        return;
      }
      try { localStorage.setItem(KEYS.quote, picked); } catch (e) {}
      var tripSaved = read("sc_trip") || {};
      var q = window.SC_PRICES.quote(picked, tripSaved.nights);
      var name = lang() === "es" ? q.pkg.nameEs : q.pkg.nameEn;
      var stay = lang() === "es" ? q.pkg.stayEs : q.pkg.stayEn;
      var gap = "";
      if (!q.depositCoversCoordination) {
        gap = t(
          "En este paquete el depósito publicado (20 % del tratamiento, " + window.SC_PRICES.usd(q.depositUsd) + ") es menor que la coordinación con IVA (" + window.SC_PRICES.usd(q.coordWithVat) + "). El plan escrito, antes de cualquier pago, debe decir cuánto se cobra. Esta pantalla no cobra.",
          "For this package the published deposit (20% of treatment, " + window.SC_PRICES.usd(q.depositUsd) + ") is less than coordination plus VAT (" + window.SC_PRICES.usd(q.coordWithVat) + "). The written plan must state what is charged before any payment. This screen does not charge you."
        );
      } else {
        gap = t(
          "El depósito de " + window.SC_PRICES.usd(q.depositUsd) + " alcanza a cubrir la coordinación con IVA (" + window.SC_PRICES.usd(q.coordWithVat) + ") y el resto queda a cuenta del tratamiento, según los términos publicados.",
          "The " + window.SC_PRICES.usd(q.depositUsd) + " deposit covers coordination plus VAT (" + window.SC_PRICES.usd(q.coordWithVat) + ") and the rest is credited to treatment, under the published terms."
        );
      }
      out.hidden = false;
      out.innerHTML =
        "<p class='stamp'>" + t("Cotización de referencia · no es una factura", "Reference quote · not an invoice") + "</p>" +
        "<h2>" + name + "</h2>" +
        "<table class='price-table'><tbody>" +
        row(t("Tratamiento desde", "Treatment from"), window.SC_PRICES.usd(q.pkg.treatmentUsd)) +
        row(t("Coordinación", "Coordination"), window.SC_PRICES.usd(q.coordinationUsd)) +
        row(t("IVA 19 % solo sobre la coordinación", "19% VAT on coordination only"), window.SC_PRICES.usd(q.vatUsd)) +
        row(t("Traslado aeropuerto BAQ, ida y vuelta (incluido)", "BAQ airport transfer, round trip (included)"), q.transferUsd !== null ? window.SC_PRICES.usd(q.transferUsd) : t("Por confirmar", "To be confirmed")) +
        row(q.nights ? t("Hotel, " + q.nights + " noches (incluido)", "Hotel, " + q.nights + " nights (included)") : t("Hotel (incluido)", "Hotel (included)"), q.hotelUsd !== null ? window.SC_PRICES.usd(q.hotelUsd) : t("Por confirmar", "To be confirmed")) +
        row(q.totalComplete ? t("Total de referencia", "Reference total") : t("Total de referencia sin traslado ni hotel", "Reference total before transfer and hotel"), window.SC_PRICES.usd(q.totalUsd)) +
        row(t("Depósito publicado (20 % del tratamiento)", "Published deposit (20% of treatment)"), window.SC_PRICES.usd(q.depositUsd)) +
        row(t("Pesos aproximados del total (tasa 4.000)", "Approximate pesos for the total (rate 4,000)"), window.SC_PRICES.cop(q.copTotalApprox)) +
        "</tbody></table>" +
        "<p>" + stay + "</p>" +
        "<p>" + gap + "</p>" +
        "<p>" + t(
          "Incluye traslado y hotel; sus tarifas se confirman en tu plan escrito. No incluye vuelos, comisiones del medio de pago ni diferencia en cambio. Esos valores se informan antes de pagar; aquí no hay cifra porque no hay cobro. Vigente como precio de referencia hasta el 31 de marzo de 2027. Se confirma por escrito en la valoración.",
          "Transfer and hotel are included; their rates are confirmed in your written plan. Flights, payment fees and exchange differences are not included. Those amounts are shown before you pay; there is no figure here because nothing is charged. Reference price valid until March 31, 2027. Confirmed in writing at the assessment."
        ) + "</p>";
    }
    function row(k, v) {
      return "<tr><th scope='row'>" + k + "</th><td class='num'>" + v + "</td></tr>";
    }
    quoteForm.addEventListener("change", renderQuote);
    document.addEventListener("sc:lang", renderQuote);
    renderQuote();
    var download = document.getElementById("quote-download");
    if (download) {
      download.addEventListener("click", function () {
        var out = document.getElementById("quote-out");
        if (!out || out.hidden) return;
        var text = out.innerText + "\n\n" + t(
          "SMILE COLOMBIA+ · precio de referencia · contacto@smilecolombia.co · no es consejo médico.",
          "SMILE COLOMBIA+ · reference price · contacto@smilecolombia.co · not medical advice."
        );
        var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "smile-colombia-referencia.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  function fillMoneySlots() {
    if (!window.SC_PRICES) return;
    var id = selectedPackage() || "ortodoncia";
    var q = window.SC_PRICES.quote(id);
    document.querySelectorAll("[data-quote-slot]").forEach(function (el) {
      var slot = el.getAttribute("data-quote-slot");
      if (slot === "name") el.textContent = lang() === "es" ? q.pkg.nameEs : q.pkg.nameEn;
      if (slot === "total") el.textContent = window.SC_PRICES.usd(q.totalUsd);
      if (slot === "treatment") el.textContent = window.SC_PRICES.usd(q.pkg.treatmentUsd);
      if (slot === "deposit") el.textContent = window.SC_PRICES.usd(q.depositUsd);
      if (slot === "coord") el.textContent = window.SC_PRICES.usd(q.coordWithVat);
    });
  }
  fillMoneySlots();
  document.addEventListener("sc:lang", fillMoneySlots);

  var onboard = document.getElementById("onboarding");
  if (onboard) {
    var existing = read(KEYS.consents);
    if (existing && existing.v === 1) {
      ["personal", "sensitive", "transfer", "marketing", "publication", "notMedical", "exampleData"].forEach(function (key) {
        var el = onboard.querySelector('[name="' + key + '"]');
        if (el) el.checked = !!existing[key];
      });
      var role = onboard.querySelector('input[name="ob-role"][value="' + existing.role + '"]');
      if (role) role.checked = true;
      if (onboard.elements["guardian-name"] && existing.guardianName) onboard.elements["guardian-name"].value = existing.guardianName;
      if (onboard.elements.relationship && existing.relationship) onboard.elements.relationship.value = existing.relationship;
    }
    var gbox = document.getElementById("ob-guardian");
    function syncOb() {
      var role = "";
      onboard.querySelectorAll('input[name="ob-role"]').forEach(function (r) { if (r.checked) role = r.value; });
      if (gbox) gbox.hidden = role !== "guardian";
    }
    onboard.querySelectorAll('input[name="ob-role"]').forEach(function (r) { r.addEventListener("change", syncOb); });
    syncOb();
    var status = document.getElementById("onboarding-status");
    function paintStatus() {
      var data = read(KEYS.consents);
      if (!status) return;
      if (!data) {
        status.textContent = t(
          "Aún no hay consentimientos guardados en este dispositivo.",
          "No consents are saved on this device yet."
        );
        return;
      }
      status.textContent = t(
        "Guardado en este dispositivo el " + data.at + ". No se envió a un servidor.",
        "Saved on this device at " + data.at + ". Nothing was sent to a server."
      );
    }
    paintStatus();
    onboard.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById("onboarding-errors");
      var list = [];
      var role = "";
      onboard.querySelectorAll('input[name="ob-role"]').forEach(function (r) { if (r.checked) role = r.value; });
      if (!role) list.push(t("Indica si eres mayor de edad o representante de un menor.", "Say whether you are an adult or a guardian."));
      if (role === "guardian") {
        if (!(onboard.elements["guardian-name"].value || "").trim()) list.push(t("Escribe el nombre del representante.", "Enter the guardian's name."));
        if (!onboard.querySelector('[name="guardian-declare"]').checked) list.push(t("El representante debe declarar su calidad.", "The guardian must declare their status."));
      }
      if (!onboard.querySelector('[name="personal"]').checked) list.push(t("La autorización de datos personales no puede ir premarcada y hace falta para guardar.", "Personal-data consent cannot be pre-checked and is required to save."));
      if (!onboard.querySelector('[name="notMedical"]').checked) list.push(t("Confirma que esto no es consejo médico.", "Confirm this is not medical advice."));
      if (!onboard.querySelector('[name="exampleData"]').checked) list.push(t("Confirma que los casos de la app son de ejemplo.", "Confirm that cases in the app are examples."));
      if (list.length) {
        box.hidden = false;
        box.innerHTML = "<ul><li>" + list.join("</li><li>") + "</li></ul>";
        box.focus();
        return;
      }
      box.hidden = true;
      var record = {
        v: 1,
        at: new Date().toISOString(),
        role: role,
        guardianName: role === "guardian" ? onboard.elements["guardian-name"].value.trim() : "",
        relationship: role === "guardian" ? (onboard.elements.relationship.value || "").trim() : "",
        personal: true,
        sensitive: onboard.querySelector('[name="sensitive"]').checked,
        transfer: onboard.querySelector('[name="transfer"]').checked,
        marketing: onboard.querySelector('[name="marketing"]').checked,
        publication: onboard.querySelector('[name="publication"]').checked,
        notMedical: true,
        exampleData: true
      };
      write(KEYS.consents, record);
      paintStatus();
      var docs = document.getElementById("consent-log");
      if (docs) renderConsents(docs);
    });
  }

  function renderConsents(el) {
    var data = read(KEYS.consents);
    if (!data) {
      el.textContent = t(
        "No hay un registro de consentimientos en este dispositivo.",
        "There is no consent record on this device."
      );
      return;
    }
    var lines = [
      t("Registro local de consentimientos (no es la historia clínica).", "Local consent record (this is not a clinical record)."),
      "ISO: " + data.at,
      t("Rol: ", "Role: ") + data.role,
      t("Datos personales: ", "Personal data: ") + (data.personal ? "sí" : "no"),
      t("Datos de salud: ", "Health data: ") + (data.sensitive ? "sí" : "no"),
      t("Transferencia a clínica: ", "Sharing with clinic: ") + (data.transfer ? "sí" : "no"),
      t("Mercadeo: ", "Marketing: ") + (data.marketing ? "sí" : "no"),
      t("Publicación: ", "Publication: ") + (data.publication ? "sí" : "no")
    ];
    el.textContent = lines.join("\n");
  }
  var consentLog = document.getElementById("consent-log");
  if (consentLog) {
    renderConsents(consentLog);
    document.addEventListener("sc:lang", function () { renderConsents(consentLog); });
    var dl = document.getElementById("consent-download");
    if (dl) {
      dl.addEventListener("click", function () {
        var blob = new Blob([consentLog.textContent + "\n"], { type: "text/plain;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "smile-colombia-consentimientos.txt";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  var checks = document.querySelectorAll("[data-check]");
  if (checks.length) {
    var state = read(KEYS.checklist) || {};
    checks.forEach(function (input) {
      var id = input.getAttribute("data-check");
      input.checked = !!state[id];
      input.addEventListener("change", function () {
        state[id] = input.checked;
        write(KEYS.checklist, state);
      });
    });
  }

  var trip = document.getElementById("trip-form");
  if (trip) {
    var FLIGHT = /^[A-Z0-9]{2}\s?\d{1,4}$/;
    var saved = read("sc_trip") || {};
    if (saved.flight) trip.elements.flight.value = saved.flight;
    if (saved.arrival) trip.elements.arrival.value = saved.arrival;
    if (saved.nights) trip.elements.nights.value = saved.nights;
    trip.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("trip-status");
      var flight = (trip.elements.flight.value || "").trim().toUpperCase().replace(/\s+/g, " ");
      var arrival = trip.elements.arrival.value || "";
      var nights = parseInt(trip.elements.nights.value, 10);
      var errors = [];
      if (!FLIGHT.test(flight)) errors.push(t("número de vuelo (ej. AA 1234)", "flight number (e.g. AA 1234)"));
      if (!arrival || isNaN(Date.parse(arrival))) errors.push(t("fecha y hora de llegada", "arrival date and time"));
      if (!(nights >= 1 && nights <= 30)) errors.push(t("noches entre 1 y 30", "nights between 1 and 30"));
      note.hidden = false;
      if (errors.length) {
        note.textContent = t("Revisa: ", "Please check: ") + errors.join(", ") + ".";
        return;
      }
      write("sc_trip", { flight: flight, arrival: arrival, nights: nights });
      trip.elements.flight.value = flight;
      note.textContent = t(
        "Vuelo guardado solo en este dispositivo. En esta versión no se envía a nadie.",
        "Flight saved only on this device. In this version it is not sent to anyone."
      );
    });
  }

  var profile = document.getElementById("profile-form");
  if (profile) {
    var prof = read(KEYS.profile) || {};
    if (profile.elements.display && prof.display) profile.elements.display.value = prof.display;
    if (profile.elements.country && prof.country) profile.elements.country.value = prof.country;
    profile.addEventListener("submit", function (e) {
      e.preventDefault();
      write(KEYS.profile, {
        display: (profile.elements.display.value || "").trim(),
        country: (profile.elements.country.value || "").trim()
      });
      var note = document.getElementById("profile-status");
      if (note) {
        note.hidden = false;
        note.textContent = t(
          "Perfil guardado solo en este dispositivo. No creamos una cuenta.",
          "Profile saved only on this device. We did not create an account."
        );
      }
    });
    var wipe = document.getElementById("wipe-local");
    if (wipe) {
      wipe.addEventListener("click", function () {
        ["sc_consents", "sc_draft", "sc_profile", "sc_checklist", "sc_quote_pkg", "sc_trip", "sc_solicitudes"].forEach(function (k) {
          try { localStorage.removeItem(k); } catch (e) {}
        });
        var note = document.getElementById("profile-status");
        if (note) {
          note.hidden = false;
          note.textContent = t(
            "Se borraron borrador, consentimientos, perfil, cotización elegida y lista de viaje de este dispositivo. El idioma y el aviso de cookies siguen hasta que los cambies.",
            "Draft, consents, profile, chosen quote and travel checklist were removed from this device. Language and the cookie choice stay until you change them."
          );
        }
      });
    }
  }

  var payBtn = document.getElementById("pay-disabled");
  if (payBtn) {
    payBtn.addEventListener("click", function (e) {
      e.preventDefault();
    });
  }
})();
