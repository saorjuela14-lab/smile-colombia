(function () {
  var id = "dental";
  try { id = new URLSearchParams(location.search).get("s") || "dental"; } catch (e) {}
  var svc = window.SC_CATALOG && window.SC_CATALOG.get(id);
  var dental = document.getElementById("sheet-dental");
  var soon = document.getElementById("sheet-soon");
  var miss = document.getElementById("sheet-missing");
  function show(which) {
    dental.hidden = which !== "dental";
    soon.hidden = which !== "soon";
    miss.hidden = which !== "miss";
  }
  if (!svc) show("miss");
  else if (svc.status === "active" && svc.id === "dental") show("dental");
  else show("soon");
})();
