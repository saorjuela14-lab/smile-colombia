/* Conexión de la app v0.1 con la base de datos (Supabase).
   La clave publicable es pública por diseño: la seguridad está en RLS y en las funciones del servidor. */
(function (global) {
  var URL = "https://utdtufvvwdcojrostijd.supabase.co";
  var KEY = "sb_publishable_aeUsDHx3lGMEsYoWXOYfXg_u2r1GMTb";
  var client = null;
  function db() {
    if (!client && global.supabase) {
      client = global.supabase.createClient(URL, KEY, { auth: { persistSession: true, storageKey: "sc_coord_session" } });
    }
    return client;
  }
  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  function t(es, en) { return lang() === "es" ? es : en; }
  function read(key) { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; } }
  function write(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  var ESTADOS = {
    recibida: ["Recibida", "Received"],
    en_revision: ["En revisión", "Under review"],
    plan_enviado: ["Plan enviado", "Plan sent"],
    confirmada: ["Confirmada", "Confirmed"],
    cancelada: ["Cancelada", "Cancelled"]
  };
  function estado(e) { var p = ESTADOS[e]; return p ? t(p[0], p[1]) : e; }
  function el(tag, text, cls) { var n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; }
  global.SC_BACKEND = { db: db, t: t, lang: lang, read: read, write: write, estado: estado, ESTADOS: ESTADOS, el: el };
})(window);
