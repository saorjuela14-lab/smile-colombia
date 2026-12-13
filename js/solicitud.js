/* Solicitud de valoración: no hay envío a un servidor.
   El botón abre el correo del visitante. El borrador local excluye el texto de salud. */
(function () {
  var form = document.getElementById("solicitud");
  if (!form || !window.SC_PRICES) return;

  var DRAFT_KEY = "sc_draft";
  var service = resolveService();
  var note = document.getElementById("salud-nota");
  var sensitive = document.getElementById("consent-sensitive");
  var roleInputs = form.querySelectorAll('input[name="role"]');
  var guardianBox = document.getElementById("guardian-fields");
  var errors = document.getElementById("solicitud-errors");
  var result = document.getElementById("solicitud-result");

  function resolveService() {
    var id = form.getAttribute("data-service") || "dental";
    try {
      var q = new URLSearchParams(location.search).get("s");
      if (q) id = q;
    } catch (e) {}
    var found = window.SC_CATALOG && window.SC_CATALOG.get(id);
    return found || {
      id: "dental",
      status: "active",
      health: true,
      nameEs: "Ortodoncia y odontología general",
      nameEn: "Orthodontics and general dentistry"
    };
  }

  function lang() {
    return document.documentElement.lang === "es" ? "es" : "en";
  }

  function rowFor(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    return el.closest(".checkline") || el.closest(".field");
  }

  function applyService() {
    form.setAttribute("data-service", service.id);
    var open = service.status === "active";
    var health = open && !!service.health;
    ["consent-sensitive", "want-review", "salud-nota"].forEach(function (id) {
      var row = rowFor(id);
      if (row) row.hidden = !health;
    });
    var pkg = rowFor("package");
    if (pkg) pkg.hidden = !health;
    if (!health && note) {
      note.disabled = true;
      note.value = "";
    }
    var gate = document.getElementById("service-gate");
    if (!gate) {
      gate = document.createElement("div");
      gate.id = "service-gate";
      gate.className = "notice";
      form.parentNode.insertBefore(gate, form);
    }
    var label = document.getElementById("service-label");
    if (label) label.textContent = (lang() === "es" ? service.nameEs : service.nameEn);
    if (!open) {
      gate.hidden = false;
      gate.textContent = t(
        "Próximamente. Esta categoría no está publicada: no hay precio, no hay prestador y no se arma una solicitud.",
        "Coming soon. This category is not published: there is no price, no provider and no request is built."
      );
      form.querySelectorAll("button, input, select, textarea").forEach(function (el) {
        el.disabled = true;
      });
    } else {
      gate.hidden = true;
    }
  }

  function t(es, en) {
    return lang() === "es" ? es : en;
  }

  function syncSensitive() {
    if (!note || !sensitive) return;
    if (!service.health || service.status !== "active") {
      note.disabled = true;
      note.value = "";
      return;
    }
    var on = sensitive.checked;
    note.disabled = !on;
    if (!on) note.value = "";
    note.setAttribute("aria-disabled", on ? "false" : "true");
  }

  function syncRole() {
    var role = selectedRole();
    if (guardianBox) guardianBox.hidden = role !== "guardian";
  }

  function labelOptions() {
    form.querySelectorAll("option[data-es]").forEach(function (op) {
      var label = op.getAttribute("data-" + lang());
      if (label) op.textContent = label;
    });
  }

  function selectedRole() {
    var v = "";
    roleInputs.forEach(function (r) { if (r.checked) v = r.value; });
    return v;
  }

  function field(name) {
    var el = form.elements[name];
    if (!el) return "";
    return (el.value || "").trim();
  }

  function checked(id) {
    var el = document.getElementById(id);
    return !!(el && el.checked);
  }

  if (sensitive) sensitive.addEventListener("change", syncSensitive);
  roleInputs.forEach(function (r) { r.addEventListener("change", syncRole); });
  applyService();
  syncSensitive();
  syncRole();
  labelOptions();

  function showErrors(list) {
    if (!errors) return;
    if (!list.length) {
      errors.hidden = true;
      errors.innerHTML = "";
      return;
    }
    errors.hidden = false;
    var h = t("Revisa esto antes de continuar", "Check this before continuing");
    var html = "<p><strong>" + h + "</strong></p><ul>";
    list.forEach(function (item) {
      html += "<li>" + item + "</li>";
    });
    html += "</ul>";
    errors.innerHTML = html;
    errors.focus();
  }

  function validate(includeNote) {
    var list = [];
    if (service.status !== "active") {
      list.push(t(
        "Esta categoría no está abierta. No enviamos solicitudes de servicios sin publicar.",
        "This category is not open. We do not send requests for unpublished services."
      ));
      return list;
    }
    if (!field("name")) list.push(t("Escribe tu nombre.", "Enter your name."));
    var email = field("email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) list.push(t("Escribe un correo válido.", "Enter a valid email."));
    if (!field("country")) list.push(t("Indica tu país de residencia.", "Enter your country of residence."));
    if (service.health && !field("package")) list.push(t("Elige un paquete de referencia.", "Choose a reference package."));
    var role = selectedRole();
    if (role !== "adult" && role !== "guardian") {
      list.push(t("Indica si eres mayor de edad o el representante de un menor.", "Say whether you are an adult or the guardian of a minor."));
    }
    if (role === "adult" && !checked("adult-declare")) {
      list.push(t("Confirma que tienes 18 años o más.", "Confirm that you are 18 or older."));
    }
    if (role === "guardian") {
      if (!field("guardian-name")) list.push(t("Escribe el nombre del representante legal.", "Enter the guardian's name."));
      if (!field("relationship")) list.push(t("Indica el parentesco o la representación.", "Enter the relationship or type of guardianship."));
      if (!checked("guardian-declare")) {
        list.push(t("El representante debe declarar que puede acreditar esa calidad.", "The guardian must declare that they can prove that status."));
      }
    }
    if (!checked("consent-personal")) {
      list.push(t("La autorización de datos personales es necesaria para armar el correo. No está premarcada.", "Personal-data consent is required to build the email. It is not pre-checked."));
    }
    if (!checked("not-medical")) {
      list.push(t("Confirma que esta solicitud no es una urgencia ni un consejo médico.", "Confirm this request is not an emergency or medical advice."));
    }
    if (includeNote && note && note.value.trim() && !checked("consent-sensitive")) {
      list.push(t("Para incluir qué quieres mejorar necesitas la autorización aparte de datos de salud.", "To include what you want to improve, you need the separate health-data consent."));
    }
    if (checked("consent-transfer") === false && checked("want-review")) {
      list.push(t("Pedir que un odontólogo revise el caso requiere la autorización de transferencia a la clínica.", "Asking a dentist to review the case requires consent to share data with the clinic."));
    }
    return list;
  }

  function packageName(id) {
    var q = window.SC_PRICES.quote(id);
    if (!q) return id || "";
    return lang() === "es" ? q.pkg.nameEs : q.pkg.nameEn;
  }

  function buildBody() {
    var role = selectedRole();
    var lines = [];
    lines.push(t(
      "Solicitud de valoración por fotos — SMILE COLOMBIA+",
      "Photo assessment request — SMILE COLOMBIA+"
    ));
    lines.push(t(
      "Este mensaje lo envío desde mi propio correo. El sitio no lo guardó en un servidor.",
      "I am sending this from my own email. The site did not store it on a server."
    ));
    lines.push("");
    lines.push((t("Servicio: ", "Service: ")) + (lang() === "es" ? service.nameEs : service.nameEn));
    lines.push((t("¿Es servicio de salud?: ", "Health service?: ")) + (service.health ? t("sí", "yes") : t("no", "no")));
    lines.push((t("Nombre: ", "Name: ")) + field("name"));
    lines.push((t("Correo: ", "Email: ")) + field("email"));
    lines.push((t("País de residencia: ", "Country of residence: ")) + field("country"));
    lines.push((t("Paquete de referencia: ", "Reference package: ")) + packageName(field("package")));
    if (field("travel")) lines.push((t("Mes aproximado de viaje: ", "Approximate travel month: ")) + field("travel"));
    lines.push((t("Quién solicita: ", "Who is requesting: ")) + (role === "guardian"
      ? t("Representante legal de un menor", "Legal guardian of a minor")
      : t("Persona de 18 años o más", "Person aged 18 or over")));
    if (role === "guardian") {
      lines.push((t("Representante: ", "Guardian: ")) + field("guardian-name"));
      lines.push((t("Calidad: ", "Status: ")) + field("relationship"));
      lines.push(t(
        "Declaro ser el padre, la madre o el representante legal y poder acreditarlo. No incluyo datos clínicos del menor en este mensaje salvo la nota de abajo, si autoricé datos de salud.",
        "I declare that I am the parent or legal guardian and can prove it. I am not including the minor's clinical data in this message except the note below, if I consented to health data."
      ));
    }
    lines.push("");
    lines.push(t("Autorizaciones (cada una por separado):", "Consents (each one separate):"));
    lines.push(t("- Datos personales: SÍ", "- Personal data: YES"));
    lines.push((checked("consent-sensitive") ? t("- Datos sensibles de salud: SÍ", "- Sensitive health data: YES") : t("- Datos sensibles de salud: NO", "- Sensitive health data: NO")));
    lines.push((checked("consent-transfer") ? t("- Transferencia a clínica y odontólogo: SÍ", "- Sharing with clinic and dentist: YES") : t("- Transferencia a clínica y odontólogo: NO", "- Sharing with clinic and dentist: NO")));
    lines.push((checked("consent-marketing") ? t("- Mensajes de temporada: SÍ (opcional)", "- Seasonal messages: YES (optional)") : t("- Mensajes de temporada: NO", "- Seasonal messages: NO")));
    lines.push((checked("consent-publication") ? t("- Publicación de mi caso: SÍ (opcional; nunca de menores)", "- Publishing my case: YES (optional; never minors)") : t("- Publicación de mi caso: NO", "- Publishing my case: NO")));
    if (checked("want-review")) {
      lines.push(t(
        "Quiero que un odontólogo aliado revise el caso cuando exista clínica habilitada. Entiendo que hoy no hay un perfil publicado.",
        "I want a partner dentist to review the case once a licensed clinic is on file. I understand no profile is published today."
      ));
    }
    if (note && note.value.trim() && checked("consent-sensitive")) {
      lines.push("");
      lines.push(t("Qué quiero mejorar (dato de salud, con autorización):", "What I want to improve (health data, with consent):"));
      lines.push(note.value.trim());
    } else {
      lines.push("");
      lines.push(t(
        "No incluyo descripción clínica en este mensaje.",
        "I am not including a clinical description in this message."
      ));
    }
    lines.push("");
    lines.push(t(
      "Entiendo que esto no es una urgencia ni un consejo médico, que el precio publicado es de referencia y que se confirma por escrito en la valoración.",
      "I understand this is not an emergency or medical advice, and that the published price is a reference price confirmed in writing at the assessment."
    ));
    return lines.join("\n");
  }

  function nonSensitiveDraft() {
    return {
      v: 1,
      at: new Date().toISOString(),
      name: field("name"),
      email: field("email"),
      country: field("country"),
      package: field("package"),
      travel: field("travel"),
      role: selectedRole(),
      guardianName: field("guardian-name"),
      relationship: field("relationship"),
      personal: checked("consent-personal"),
      sensitive: checked("consent-sensitive"),
      transfer: checked("consent-transfer"),
      marketing: checked("consent-marketing"),
      publication: checked("consent-publication"),
      wantReview: checked("want-review"),
      adultDeclare: checked("adult-declare"),
      guardianDeclare: checked("guardian-declare"),
      notMedical: checked("not-medical")
    };
  }

  function applyDraft(d) {
    if (!d) return;
    ["name", "email", "country", "package", "travel"].forEach(function (key) {
      if (form.elements[key] && d[key]) form.elements[key].value = d[key];
    });
    if (d.guardianName && form.elements["guardian-name"]) form.elements["guardian-name"].value = d.guardianName;
    if (d.relationship && form.elements["relationship"]) form.elements["relationship"].value = d.relationship;
    roleInputs.forEach(function (r) { r.checked = r.value === d.role; });
    var map = {
      "consent-personal": "personal",
      "consent-sensitive": "sensitive",
      "consent-transfer": "transfer",
      "consent-marketing": "marketing",
      "consent-publication": "publication",
      "want-review": "wantReview",
      "adult-declare": "adultDeclare",
      "guardian-declare": "guardianDeclare",
      "not-medical": "notMedical"
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.checked = !!d[map[id]];
    });
    syncSensitive();
    syncRole();
  }

  try {
    var saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (saved && saved.v === 1) applyDraft(saved);
  } catch (e) {}

  var saveBtn = document.getElementById("solicitud-save");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(nonSensitiveDraft()));
      } catch (e) {
        showErrors([t("Este navegador no permitió guardar el borrador.", "This browser did not allow saving the draft.")]);
        return;
      }
      showErrors([]);
      if (result) {
        result.hidden = false;
        result.textContent = t(
          "Borrador guardado solo en este dispositivo. No incluye el texto de salud. No se envió a ningún servidor.",
          "Draft saved only on this device. It does not include the health note. Nothing was sent to a server."
        );
      }
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var list = validate(true);
    showErrors(list);
    if (list.length) return;
    var body = buildBody();
    var subj = lang() === "es" ? "SMILE COLOMBIA+ — solicitud de valoración" : "SMILE COLOMBIA+ — assessment request";
    var href = "mailto:" + window.SC.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    if (result) {
      result.hidden = false;
      result.textContent = body;
    }
    var open = document.getElementById("solicitud-open");
    if (open) {
      open.hidden = false;
      open.href = href;
      open.focus();
    }
  });

  document.addEventListener("sc:lang", function () {
    applyService();
    syncSensitive();
    labelOptions();
  });
})();
