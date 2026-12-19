(function () {
  var B = window.SC_BACKEND, login = document.getElementById("coord-login");
  if (!login || !B) return;
  var panel = document.getElementById("coord-panel"), msg = document.getElementById("coord-status"), tbody = document.getElementById("coord-filas");
  var client = B.db();
  function aviso(text) { msg.hidden = false; msg.textContent = text; }
  function cargar() {
    client.rpc("es_coordinador").then(function (r) {
      if (r.error || r.data !== true) { aviso(B.t("Esta cuenta no tiene acceso de coordinador, o su correo aún no está confirmado.", "This account has no coordinator access, or its email is not confirmed yet.")); return; }
      login.hidden = true; panel.hidden = false; msg.hidden = true;
      client.from("solicitudes").select("id,codigo,paquete,nombre,correo,pais,fecha_llegada,vuelo,noches,estado,nota_paciente,acepta_mercadeo,creado").order("creado", { ascending: false }).limit(200).then(function (res) {
        tbody.textContent = "";
        if (res.error) { aviso(B.t("No se pudieron cargar las solicitudes.", "Could not load requests.")); return; }
        if (!res.data.length) { var tr0 = B.el("tr"); var td0 = B.el("td", B.t("Aún no hay solicitudes.", "No requests yet.")); td0.colSpan = 6; tr0.appendChild(td0); tbody.appendChild(tr0); return; }
        res.data.forEach(function (s) {
          var tr = B.el("tr");
          tr.appendChild(B.el("td", s.codigo + "\n" + new Date(s.creado).toLocaleDateString()));
          tr.appendChild(B.el("td", s.nombre + "\n" + s.correo + "\n" + s.pais + (s.acepta_mercadeo ? "\n" + B.t("Acepta mercadeo", "Marketing OK") : "")));
          tr.appendChild(B.el("td", s.paquete));
          tr.appendChild(B.el("td", s.fecha_llegada + (s.vuelo ? "\n" + s.vuelo : "") + "\n" + s.noches + B.t(" noches", " nights")));
          var tdE = B.el("td"), sel = document.createElement("select"); sel.setAttribute("aria-label", B.t("Estado de ", "Status of ") + s.codigo);
          Object.keys(B.ESTADOS).forEach(function (k) { var o = B.el("option", B.estado(k)); o.value = k; if (k === s.estado) o.selected = true; sel.appendChild(o); });
          tdE.appendChild(sel); tr.appendChild(tdE);
          var tdN = B.el("td"), ta = document.createElement("textarea"); ta.maxLength = 1000; ta.rows = 3; ta.value = s.nota_paciente || ""; ta.setAttribute("aria-label", B.t("Mensaje para el paciente ", "Message to patient ") + s.codigo);
          var save = B.el("button", B.t("Guardar", "Save"), "btn btn-ghost btn-text"); save.type = "button";
          var ok = B.el("span", "", "hint");
          save.addEventListener("click", function () {
            save.disabled = true;
            client.from("solicitudes").update({ estado: sel.value, nota_paciente: ta.value.trim() || null }).eq("id", s.id).select("id").then(function (u) {
              save.disabled = false; ok.textContent = (u.error || !u.data || !u.data.length) ? B.t(" No se guardó.", " Not saved.") : B.t(" Guardado.", " Saved.");
            });
          });
          tdN.appendChild(ta); tdN.appendChild(save); tdN.appendChild(ok); tr.appendChild(tdN);
          tbody.appendChild(tr);
        });
      });
    });
  }
  client.auth.getSession().then(function (r) { if (r.data && r.data.session) cargar(); });
  login.addEventListener("submit", function (e) {
    e.preventDefault();
    var correo = (login.elements.correo.value || "").trim().toLowerCase(), clave = login.elements.clave.value || "";
    if (!correo || clave.length < 10) { aviso(B.t("Escribe tu correo y una contraseña de al menos 10 caracteres.", "Enter your email and a password of at least 10 characters.")); return; }
    var nueva = e.submitter && e.submitter.value === "crear";
    var p = nueva ? client.auth.signUp({ email: correo, password: clave }) : client.auth.signInWithPassword({ email: correo, password: clave });
    p.then(function (r) {
      login.elements.clave.value = "";
      if (r.error) { aviso(B.t("No se pudo entrar. Revisa el correo y la contraseña.", "Could not sign in. Check your email and password.")); return; }
      if (nueva && !r.data.session) { aviso(B.t("Cuenta creada. Abre el correo de confirmación que te llegó y luego vuelve a entrar aquí.", "Account created. Open the confirmation email you received, then sign in here.")); return; }
      cargar();
    });
  });
  document.getElementById("coord-salir").addEventListener("click", function () {
    client.auth.signOut().then(function () { panel.hidden = true; login.hidden = false; tbody.textContent = ""; });
  });
})();
