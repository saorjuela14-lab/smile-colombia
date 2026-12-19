(function () {
  var B = window.SC_BACKEND, box = document.getElementById("mis-lista");
  if (!box || !B) return;
  var CODE = /^SC-[A-F0-9]{6}$/, UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var lista = B.read("sc_solicitudes") || [];
  var h = decodeURIComponent((location.hash || "").slice(1)), i = h.indexOf(".");
  if (i > 0) {
    var c = h.slice(0, i).toUpperCase(), tk = h.slice(i + 1);
    if (CODE.test(c) && UUID.test(tk) && !lista.some(function (x) { return x.codigo === c; })) {
      lista.unshift({ codigo: c, token: tk }); B.write("sc_solicitudes", lista.slice(0, 10));
    }
    history.replaceState(null, "", location.pathname);
  }
  var NOMBRES = { chequeo: ["Chequeo integral + plan", "Full check-up + plan"], express: ["Sonrisa express", "Express smile"], ortodoncia: ["Ortodoncia en tus viajes", "Orthodontics on your trips"] };
  function pintar() {
    box.textContent = "";
    if (!lista.length) { box.appendChild(B.el("p", B.t("Todavía no hay solicitudes en este dispositivo.", "There are no requests on this device yet."), "hint")); return; }
    var client = B.db();
    lista.forEach(function (item) {
      var card = B.el("article", null, "card frame"); card.appendChild(B.el("h2", item.codigo));
      var st = B.el("p", B.t("Consultando…", "Checking…"), "hint"); card.appendChild(st); box.appendChild(card);
      if (!client || !CODE.test(item.codigo) || !UUID.test(item.token)) { st.textContent = B.t("No se pudo consultar.", "Could not check."); return; }
      client.rpc("consultar_solicitud", { p_codigo: item.codigo, p_token: item.token }).then(function (res) {
        var s = res.data && res.data[0];
        if (res.error || !s) { st.textContent = B.t("No encontramos esta solicitud.", "We could not find this request."); return; }
        st.remove();
        var ul = B.el("ul", null, "row-list");
        function row(k, v) { var li = B.el("li"); li.appendChild(B.el("span", k, "k")); li.appendChild(B.el("span", v)); ul.appendChild(li); }
        row(B.t("Estado", "Status"), B.estado(s.estado));
        var n = NOMBRES[s.paquete]; row(B.t("Paquete", "Package"), n ? B.t(n[0], n[1]) : s.paquete);
        row(B.t("Llegada", "Arrival"), s.fecha_llegada + (s.vuelo ? " · " + s.vuelo : ""));
        row(B.t("Noches de hotel", "Hotel nights"), String(s.noches));
        if (s.nota_paciente) row(B.t("Mensaje de tu coordinador", "Message from your coordinator"), s.nota_paciente);
        card.appendChild(ul);
      }, function () { st.textContent = B.t("No se pudo conectar.", "Could not connect."); });
    });
  }
  pintar();
  document.addEventListener("sc:lang", pintar);
})();
