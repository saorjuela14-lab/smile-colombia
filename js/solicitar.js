(function () {
  var B = window.SC_BACKEND, form = document.getElementById("solicitud-form");
  if (!form || !B) return;
  var out = document.getElementById("solicitud-status"), done = document.getElementById("solicitud-ok");
  var FLIGHT = /^[A-Z0-9]{2} ?\d{1,4}$/, EMAIL = /^[^@\s<>]+@[^@\s<>]+\.[a-z]{2,}$/i;
  var trip = B.read("sc_trip") || {}, pkg = (function () { try { return localStorage.getItem("sc_quote_pkg"); } catch (e) { return ""; } })();
  if (pkg) { var r = form.querySelector('input[name="paquete"][value="' + pkg + '"]'); if (r) r.checked = true; }
  if (trip.flight) form.elements.vuelo.value = trip.flight;
  if (trip.arrival) form.elements.llegada.value = String(trip.arrival).slice(0, 10);
  if (trip.nights) form.elements.noches.value = trip.nights;
  var hoy = new Date(); form.elements.llegada.min = hoy.toISOString().slice(0, 10);
  var max = new Date(hoy.getTime() + 365 * 864e5); form.elements.llegada.max = max.toISOString().slice(0, 10);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, paquete = "";
    form.querySelectorAll('input[name="paquete"]').forEach(function (x) { if (x.checked) paquete = x.value; });
    var datos = {
      p_paquete: paquete,
      p_nombre: (f.nombre.value || "").trim(),
      p_correo: (f.correo.value || "").trim().toLowerCase(),
      p_pais: (f.pais.value || "").trim(),
      p_fecha_llegada: f.llegada.value,
      p_vuelo: (f.vuelo.value || "").trim().toUpperCase().replace(/\s+/g, " ") || null,
      p_noches: parseInt(f.noches.value, 10),
      p_idioma: B.lang(),
      p_acepta_datos: f.acepta_datos.checked,
      p_acepta_transferencia: f.acepta_transferencia.checked,
      p_acepta_mercadeo: f.acepta_mercadeo.checked
    };
    var err = [];
    if (!paquete) err.push(B.t("elige un paquete", "choose a package"));
    if (datos.p_nombre.length < 2 || datos.p_nombre.length > 80) err.push(B.t("nombre", "name"));
    if (!EMAIL.test(datos.p_correo) || datos.p_correo.length > 120) err.push(B.t("correo", "email"));
    if (datos.p_pais.length < 2 || datos.p_pais.length > 60) err.push(B.t("país", "country"));
    if (!datos.p_fecha_llegada || datos.p_fecha_llegada < f.llegada.min || datos.p_fecha_llegada > f.llegada.max) err.push(B.t("fecha de llegada (desde hoy y hasta un año)", "arrival date (today to one year out)"));
    if (datos.p_vuelo && !FLIGHT.test(datos.p_vuelo)) err.push(B.t("número de vuelo (ej. AA 1234) o déjalo vacío", "flight number (e.g. AA 1234) or leave it empty"));
    if (!(datos.p_noches >= 1 && datos.p_noches <= 30)) err.push(B.t("noches entre 1 y 30", "nights between 1 and 30"));
    if (!datos.p_acepta_datos || !datos.p_acepta_transferencia) err.push(B.t("las dos autorizaciones obligatorias", "the two required authorizations"));
    out.hidden = false;
    if (err.length) { out.textContent = B.t("Revisa: ", "Please check: ") + err.join(", ") + "."; return; }
    var client = B.db();
    if (!client) { out.textContent = B.t("No se pudo conectar. Intenta de nuevo.", "Could not connect. Please try again."); return; }
    var btn = form.querySelector('button[type="submit"]'); btn.disabled = true;
    out.textContent = B.t("Enviando…", "Sending…");
    client.rpc("crear_solicitud", datos).then(function (res) {
      btn.disabled = false;
      if (res.error || !res.data || !res.data[0]) {
        var lim = res.error && /demasiadas/.test(res.error.message || "");
        out.textContent = lim
          ? B.t("Ya recibimos varias solicitudes con este correo hoy. Intenta mañana o escríbenos.", "We already got several requests from this email today. Try tomorrow or email us.")
          : B.t("No pudimos guardar la solicitud. Revisa los datos e intenta de nuevo.", "We could not save your request. Check the details and try again.");
        return;
      }
      var s = res.data[0], lista = B.read("sc_solicitudes") || [];
      lista.unshift({ codigo: s.codigo, token: s.token });
      B.write("sc_solicitudes", lista.slice(0, 10));
      out.hidden = true; form.hidden = true; done.hidden = false;
      document.getElementById("ok-codigo").textContent = s.codigo;
      var link = location.href.replace(/solicitar\.html.*$/, "mis-solicitudes.html") + "#" + s.codigo + "." + s.token;
      var a = document.getElementById("ok-link"); a.href = link; a.textContent = link;
    }, function () {
      btn.disabled = false;
      out.textContent = B.t("No se pudo conectar. Intenta de nuevo.", "Could not connect. Please try again.");
    });
  });
})();
