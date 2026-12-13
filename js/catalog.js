/* Catálogo de la plataforma. Solo el servicio dental tiene ficha y precios publicados.
   Las otras categorías no tienen nombre comercial, precio ni prestador. */
(function (global) {
  var services = {
    dental: {
      id: "dental",
      categoryId: "dental",
      status: "active",
      health: true,
      flagship: true,
      providerStatus: "unpublished",
      nameEs: "Ortodoncia y odontología general",
      nameEn: "Orthodontics and general dentistry",
      summaryEs: "Servicio insignia, abierto. Precios de referencia ya publicados. Lo presta un contratista independiente (clínica y odontólogo); SMILE COLOMBIA+ coordina.",
      summaryEn: "Flagship service, open. Reference prices already published. An independent contractor (clinic and dentist) provides it; SMILE COLOMBIA+ coordinates."
    },
    soon: {
      id: "soon",
      categoryId: "soon",
      status: "soon",
      health: false,
      flagship: false,
      providerStatus: "unpublished",
      nameEs: "Próximamente",
      nameEn: "Coming soon",
      summaryEs: "Cupo de categoría sin publicar. No es un servicio real: no hay precio, prestador ni solicitud.",
      summaryEn: "Unpublished category slot. Not a real service: no price, no provider and no request."
    }
  };

  var categories = [
    {
      id: "dental",
      status: "active",
      health: true,
      nameEs: "Salud dental",
      nameEn: "Dental care",
      serviceIds: ["dental"]
    },
    {
      id: "soon",
      status: "soon",
      health: false,
      nameEs: "Otras categorías",
      nameEn: "Other categories",
      serviceIds: ["soon"]
    }
  ];

  function get(id) {
    return services[id] || null;
  }

  global.SC_CATALOG = {
    services: services,
    categories: categories,
    get: get
  };
})(typeof window !== "undefined" ? window : globalThis);
