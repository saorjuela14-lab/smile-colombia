/* Tarifas publicadas de SMILE COLOMBIA+. Mantener iguales a tratamientos.html e index.html.
   Precio de referencia: se confirma por escrito en la valoración. No incluye vuelos.
   Traslado y hotel van incluidos en el paquete (decisión de Sergio, 17 dic 2026).
   Sus tarifas están en null hasta que Sergio las fije: la app muestra "por confirmar" y no las suma.
   Cuando existan, escribir el valor final en USD con impuestos incluidos. */
(function (global) {
  var COORD_USD = 150;
  var VAT_RATE = 0.19;
  var COP_PER_USD = 4000;
  var DEPOSIT_RATE = 0.2;
  var VALID_UNTIL = "2027-03-31";
  var TRANSFER_USD = null;     // traslado aeropuerto BAQ ida y vuelta, por confirmar
  var HOTEL_NIGHT_USD = null;  // hotel aliado por noche, por confirmar

  var packages = [
    {
      id: "chequeo",
      treatmentUsd: 120,
      copTreatment: 480000,
      stayEs: "1–2 días, según valoración",
      stayEn: "1–2 days, subject to assessment",
      nameEs: "Chequeo integral + plan",
      nameEn: "Full check-up + plan"
    },
    {
      id: "ortodoncia",
      treatmentUsd: 2000,
      copTreatment: 8000000,
      stayEs: "Instalación: 2–4 días, según valoración",
      stayEn: "Placement: 2–4 days, subject to assessment",
      nameEs: "Ortodoncia en tus viajes",
      nameEn: "Orthodontics on your trips"
    },
    {
      id: "express",
      treatmentUsd: 450,
      copTreatment: 1800000,
      stayEs: "2–4 días, según valoración",
      stayEn: "2–4 days, subject to assessment",
      nameEs: "Sonrisa express",
      nameEn: "Express smile"
    }
  ];

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function usd(n) {
    return "USD " + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function cop(n) {
    return "COP " + Math.round(n).toLocaleString("es-CO");
  }

  function quote(id, nights) {
    var pkg = null;
    for (var i = 0; i < packages.length; i++) {
      if (packages[i].id === id) pkg = packages[i];
    }
    if (!pkg) return null;
    var vatUsd = round2(COORD_USD * VAT_RATE);
    var coordWithVat = round2(COORD_USD + vatUsd);
    var n = parseInt(nights, 10);
    var hasNights = n >= 1 && n <= 30;
    var transferUsd = typeof TRANSFER_USD === "number" ? TRANSFER_USD : null;
    var hotelUsd = typeof HOTEL_NIGHT_USD === "number" && hasNights ? round2(HOTEL_NIGHT_USD * n) : null;
    var totalUsd = round2(pkg.treatmentUsd + coordWithVat + (transferUsd || 0) + (hotelUsd || 0));
    var depositUsd = round2(pkg.treatmentUsd * DEPOSIT_RATE);
    return {
      pkg: pkg,
      coordinationUsd: COORD_USD,
      vatRate: VAT_RATE,
      vatUsd: vatUsd,
      coordWithVat: coordWithVat,
      transferUsd: transferUsd,
      hotelUsd: hotelUsd,
      nights: hasNights ? n : null,
      totalComplete: transferUsd !== null && hotelUsd !== null,
      totalUsd: totalUsd,
      depositUsd: depositUsd,
      depositCoversCoordination: depositUsd + 0.001 >= coordWithVat,
      copPerUsd: COP_PER_USD,
      copTreatment: pkg.copTreatment,
      copTotalApprox: Math.round(totalUsd * COP_PER_USD),
      validUntil: VALID_UNTIL
    };
  }

  global.SC_PRICES = {
    packages: packages,
    quote: quote,
    usd: usd,
    cop: cop,
    COORD_USD: COORD_USD,
    VAT_RATE: VAT_RATE,
    COP_PER_USD: COP_PER_USD,
    DEPOSIT_RATE: DEPOSIT_RATE,
    VALID_UNTIL: VALID_UNTIL
  };
})(typeof window !== "undefined" ? window : globalThis);
