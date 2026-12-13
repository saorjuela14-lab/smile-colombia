# Lista de cumplimiento — fase 1

Estado revisado sobre el código de esta rama. No es un dictamen de abogado. La versión en español de las políticas prevalece, como ya dicen los textos.

Leyenda: **Cumple** · **Parcial** · **Pendiente de Sergio** · **No aplica en fase 1**

| # | Punto | Dónde vive | Estado | Nota |
| --- | --- | --- | --- | --- |
| 1 | Política de privacidad (Ley 1581 de 2012, Decreto 1377 de 2013) | `privacidad.html`, aviso en `index.html#privacidad` | Cumple | Se añadió la sección 13: los encargados de la tabla no se cargan en esta versión. |
| 2 | Términos y condiciones | `terminos.html` | Cumple | La plataforma es intermediaria y el prestador es contratista independiente (§§1–2). El mandato, la autonomía clínica y los precios (§§3–5) quedan acotados al servicio dental abierto. No se inventó otra tarifa. |
| 3 | Política de reembolsos, retracto y reversión (Ley 1480 de 2011, arts. 47 y 51) | `reembolsos.html` | Cumple | El cuadro y las cifras son del servicio dental. Las categorías sin precio no tienen política de reembolso. El retracto y la reversión se explican para el contrato de coordinación dental. |
| 4 | Política de cookies y aviso antes de cookies no esenciales | `cookies.html`, aviso en todas las páginas | Cumple | Fase 1 no instala cookies. “Solo lo esencial” y “Aceptar” tienen el mismo tamaño. Aceptar no enciende analítica. |
| 5 | Consentimientos explícitos, datos de salud aparte, sin casillas premarcadas | `contacto.html`, `app/valoracion.html`, `app/index.html` | Cumple | Cinco autorizaciones separadas. La de salud y el texto clínico solo se muestran si el servicio es de salud (hoy, `?s=dental`). Ese texto no entra al borrador local. Un cupo «Próximamente» no deja enviar la solicitud. |
| 6 | Minimización de datos | Formularios | Cumple | No hay teléfono obligatorio, ni fotos, ni historia clínica, ni carga de archivos. |
| 7 | Auditoría de SDK de terceros | Esta tabla y `cookies.html` | Cumple | Cero SDK en el navegador. Fuentes OFL en el repo. Ver inventario abajo. |
| 8 | Sin patrones oscuros | Aviso, casillas, cotizador | Cumple | Nada preseleccionado en el cotizador. Rechazar el aviso es tan visible como aceptarlo. Las opcionales no condicionan la solicitud. |
| 9 | Precios totales claros, sin cobros ocultos | Inicio, `tratamientos.html`, `app/cotizar.html`, `app/pagos.html` | Parcial | El total de referencia (tratamiento desde + USD 150 + IVA USD 28.50) está visible. Vuelos, hotel, comisiones y diferencia en cambio se dicen como no incluidos y sin cifra, porque no hay cobro. El depósito del 20 % no cubre la coordinación con IVA en chequeo y express: se muestra y queda como pregunta abierta, sin inventar otra regla. |
| 10 | Sin reseñas falsas | Todo el sitio | Cumple | No hay testimonios, estrellas ni antes/después. La pregunta frecuente explica por qué. |
| 11 | Sin afirmaciones sin soporte | Copy | Cumple | No hay cifras de pacientes, tasas de éxito, NIT, teléfonos ni certificaciones inventadas. ReTHUS/REPS se nombran como requisito, no como un registro ya verificado de un aliado. |
| 12 | Texto alternativo | Fotos | Cumple | Cada foto tiene `alt` en español e inglés y pie con crédito. |
| 13 | Contraste AA | Paleta | Cumple | Medido en esta fase (texto normal ≥ 4.5:1): tinta `#171512` sobre hueso `#F5EFE3` 15.9; apagado `#57514A` sobre hueso 6.8; enlace `#8A3B00` sobre hueso 6.8; blanco sobre naranja `#A94700` 5.9; `#E07A2E` sobre tinta 6.1; hueso sobre mar `#0D5C75` 6.5; gris de pie `#A8A49C` sobre tinta 7.3. |
| 14 | Teclado | Menú, detalles, formularios, app | Cumple | Enlace “saltar al contenido”, foco visible, menú con Escape, botones nativos, tablas con `th`. Verificación manual en Chrome (escritorio y 390 px) en esta fase. |
| 15 | Datos del negocio visibles | Pie de todas las páginas | Parcial | Visibles: nombre SMILE COLOMBIA+, S.A.S. en constitución, Barranquilla, Atlántico, Colombia, contacto@smilecolombia.co, y que no presta servicios de salud. Faltan NIT, dirección y teléfono: no se inventan. |
| 16 | Consentimiento de representante para menores | Contacto, onboarding, términos, privacidad | Parcial | El formulario pide declaración del representante y no recoge historia clínica del menor. No hay verificación documental del parentesco (fase posterior). |
| 17 | Aviso de que no es consejo médico | Pie, contacto, app, cotizador | Cumple | También se dice que no es una urgencia. |
| 18 | Derechos de acceso, rectificación, cancelación/supresión y oposición, y solicitud de datos | `privacidad.html` §§8–9, `contacto.html#derechos` | Cumple | Canal: correo. Plazos de Ley 1581 (10 y 15 días hábiles). No hay backoffice: no hay base que consultar en esta fase. |
| 19 | HIPAA si hay datos de pacientes de EE. UU. | `privacidad.html` §§11 y 13, `docs/SPEC.md` | No aplica en fase 1 | No se guardan datos de salud en servidor. No se afirma cumplimiento HIPAA. La fase que los guarde no arranca sola. |
| 20 | Consentimiento informado clínico y habilitación REPS / Supersalud | `especialistas.html` (noindex), términos §4, `app/documentos.html` | Pendiente de Sergio | Requisito escrito. No hay clínicas publicadas ni PDF simulado de consentimiento. El odontólogo lo firma; esta sociedad no presta el servicio. |
| 21 | Idioma: inglés principal, español disponible | Todo el sitio y la app | Cumple | Inglés si no hay elección guardada y el navegador no está en español. La elección solo se guarda al pulsar ES o EN. |
| 22 | Accesibilidad de medios | Fotos con ancho y alto, `prefers-reduced-motion` | Cumple | La animación del titular se apaga si el sistema pide menos movimiento. |
| 23 | Plataforma frente a prestador independiente | Términos §§1–4, privacidad, pie, `prestadores.html`, catálogo | Cumple | El sitio dice que SMILE COLOMBIA+ intermedia y no presta el servicio. No hay prestadores ficticios. El consentimiento de salud no se pide en categorías que no son de salud. |

## Inventario de terceros (fase 1)

| Recurso | ¿Se carga en el navegador? | Dato que sale del dispositivo |
| --- | --- | --- |
| Google Fonts | No. Fuentes en `fonts/` | Ninguno |
| Analítica, publicidad, píxeles | No | Ninguno |
| Calendly, Tally, Neon, Google Workspace, pasarelas | No. Siguen nombrados en la política como encargados previstos | Ninguno desde esta versión |
| Service worker de la app | Sí, mismo origen, solo `/app/` | No envía formularios. Cachea el cascarón. |
| `mailto:` | Abre el correo de la persona | El mensaje lo envía ella, desde su proveedor de correo, no desde un servidor de SMILE COLOMBIA+ |
| GitHub Pages | Solo cuando `main` se publique, con aprobación de Sergio. Esta rama no cambia esa configuración | Registros técnicos del alojamiento, ajenos al JavaScript |

## Revisión hecha en esta fase

- Contraste de los pares de la paleta, con la fórmula WCAG 2.x.
- Recorrido en Chrome: solicitud dental arma el `mailto:` y deja la nota de salud fuera del borrador; el cupo `?s=soon` cierra el envío y oculta el consentimiento de salud; el idioma cambia al pulsar ES; el botón de menú recibe foco.
- Vista 1440 px y 390 px del inicio, del catálogo, de la ficha y de la app (servicios, cotizar, plan, viaje).
- Lighthouse 12 sobre `index.html` (Chrome headless): accesibilidad 100, buenas prácticas 100, SEO 100.

## Lo que esta lista no cierra

Un abogado en Colombia debe revisar las políticas antes de tratar datos reales. La sociedad está en constitución. No hay NIT publicado. No hay aliado con REPS publicado. No hay cobro.
