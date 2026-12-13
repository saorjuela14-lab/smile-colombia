# SMILE COLOMBIA+ — especificación de fase 1

SMILE COLOMBIA+ es una plataforma (sitio y app) para que, desde Estados Unidos u otro país, una persona conozca servicios prestados en Barranquilla, Colombia. La plataforma es intermediaria. Quien presta el servicio es un contratista independiente. SMILE COLOMBIA+ no es su empleador y no controla su criterio profesional.

El servicio insignia, y el único completo en esta fase, es ortodoncia y odontología general. Tiene precios de referencia ya publicados, valoración, agenda y viaje/estadía. Las demás categorías están en «Próximamente»: sin nombre comercial inventado, sin precio y sin prestador ficticio.

Esta fase entrega la especificación, el sitio público y una app instalable (PWA). No hay merge a `main`. GitHub Pages de producción no se toca. La fecha objetivo de la fase 1 sigue siendo el 15 de diciembre de 2026. Este ajuste de alcance entra en la misma entrega: el módulo dental ya estaba armado y el catálogo se apoya en él. No mueve esa fecha.

## 1. Objetivo

Que una persona en el exterior entre, vea el catálogo y entienda cuál servicio está abierto. En el dental, que vea cuánto cuesta de referencia, qué no está incluido y cómo pedir una valoración sin entregar datos de salud a un servidor.

La app de esta fase muestra el mismo catálogo. El módulo dental es el único con cotización, valoración, plan, viaje, mensajes, documentos y pago. El pago es solo diseño.

## 2. Usuarios

| Rol | Qué necesita | En esta fase |
| --- | --- | --- |
| Persona en el exterior | Ver el catálogo, entender qué está abierto y pedir el servicio que sí existe | Sitio y app. Sin cuenta. |
| Paciente del servicio dental | Precios claros, valoración, plan, viaje, sus datos bajo su control | Módulo dental completo. Sin cuenta. |
| Representante de un menor | Autorizar él o ella, acreditar la calidad, no publicar al menor | Formulario y onboarding. Sin verificación documental. |
| Coordinador | Recibir la solicitud, no mezclar salud con mercadeo | El correo lo abre la persona (`mailto:`). No hay bandeja interna. |
| Prestador independiente | Perfil propio, su factura, su criterio. En salud: ReTHUS, REPS, consentimiento informado | `prestadores.html` y `especialistas.html` vacíos a propósito. Sin nombres. |
| Admin | Ver casos, borrar datos, no publicar reseñas falsas | No hay panel. Borrar datos locales está en el perfil de la app. |

## 3. Lo que no se inventa

No hay odontólogos, números ReTHUS o REPS, NIT, teléfono, WhatsApp, reseñas, testimonios, cifras de pacientes, certificaciones ni vuelos. Donde falta un dato hay un hueco marcado o una sección sin perfiles.

Tarifas que ya estaban publicadas y se mantienen:

- Ortodoncia desde USD 2,000.
- Chequeo integral desde USD 120.
- Sonrisa express desde USD 450.
- Coordinación USD 150 + IVA 19 % (USD 28.50). La factura SMILE COLOMBIA+.
- El tratamiento lo factura la clínica.
- Depósito publicado: 20 % del tratamiento.
- Pesos aproximados del tratamiento “desde”, tasa de referencia 4.000 COP por USD, vigencia de los precios “desde” hasta el 31 de marzo de 2027.
- Precio de referencia: se confirma por escrito en la valoración.
- Correo: contacto@smilecolombia.co.

Totales de referencia que esta fase muestra, sin cambiar esas cifras:

| Paquete | Tratamiento desde | Coordinación | IVA 19 % | Total de referencia | Depósito 20 % |
| --- | ---: | ---: | ---: | ---: | ---: |
| Chequeo integral + plan | 120.00 | 150.00 | 28.50 | 298.50 | 24.00 |
| Sonrisa express | 450.00 | 150.00 | 28.50 | 628.50 | 90.00 |
| Ortodoncia en tus viajes | 2,000.00 | 150.00 | 28.50 | 2,178.50 | 400.00 |

En chequeo y express el depósito es menor que la coordinación con IVA (USD 178.50). No se inventó otra fórmula. El cotizador lo dice y el plan escrito, antes de cualquier pago real, tendrá que dejarlo explícito. Pregunta abierta para Sergio, más abajo.

No incluye: vuelos, alojamiento, comisiones del medio de pago ni diferencia en cambio. Esos rubros no tienen cifra en la fase 1 porque no hay cobro.

## 4. Mapa del sitio

Inglés es el idioma principal (público de EE. UU.). Español está en la misma página. La elección solo se guarda si la persona pulsa ES o EN.

| Ruta | Para qué |
| --- | --- |
| `index.html` | Inicio de plataforma: catálogo, y debajo el módulo dental (paquetes con total), cómo funciona, confianza, preguntas, aviso de privacidad, entrada a la app |
| `servicios.html` | Catálogo por categoría. Salud dental abierta. Otra categoría en Próximamente |
| `servicio.html` | Ficha reutilizable. `?s=dental` es la publicada. `?s=soon` es el cupo vacío. Un id desconocido no inventa un servicio |
| `prestadores.html` | Perfil genérico de contratista independiente, sin datos publicados. `noindex` |
| `tratamientos.html` | Precios de referencia del módulo dental |
| `como-funciona.html` | Cinco pasos y qué se paga a quién |
| `barranquilla.html` | Vivir el tratamiento en el Caribe, con fotos de Barranquilla y Puerto Colombia |
| `especialistas.html` | Placeholder, `noindex`, sin nombres. No va en el menú principal; sí en el pie y en la sección de confianza |
| `preguntas.html` | Preguntas del inicio más app, cookies y derechos |
| `contacto.html` | Solicitud de valoración y ejercicio de derechos |
| `privacidad.html` | Política de tratamiento (Ley 1581) |
| `terminos.html` | Términos |
| `reembolsos.html` | Retracto, reversión y reembolsos (Ley 1480) |
| `cookies.html` | Cookies y almacenamiento local |
| `404.html` | Página inexistente |
| `app/` | PWA |

## 5. App: pantallas y flujos

Ruta `app/`. Manifiesto, iconos de la marca e service worker del mismo origen. Instalable. Sin red, el cascarón ya visitado puede abrir. No sincroniza.

Banner fijo en la app: **EJEMPLO**. No es un paciente.

| Pantalla | Qué hace en fase 1 |
| --- | --- |
| Servicios | El mismo catálogo. El dental abre cotizar y valoración. El cupo vacío no tiene precio |
| Inicio | Caso EJEMPLO-000 y formulario de consentimientos guardado solo en el dispositivo |
| Cotizar | Tres paquetes, ninguno preseleccionado. Total, IVA, depósito y lo que no incluye. Descarga `.txt` local |
| Valoración | El mismo formulario del sitio. No hay servidor |
| Mi plan | Agenda sin fechas reales, sin odontólogo, sin clínica. El total sigue el paquete elegido en el cotizador, si hay uno |
| Viaje / estadía | Aeropuerto BAQ, clima, estadía de referencia. Sin vuelos ni hoteles. Lista de preparación en el dispositivo |
| Mensajes | Bandeja vacía de verdad y un párrafo marcado EJEMPLO que nadie envió. El chat está apagado |
| Documentos | Registro local de consentimientos, enlaces a las políticas, y el consentimiento clínico como pendiente de firma con el odontólogo |
| Pagos | Diseño del desglose. Botón de cobro desactivado. No se piden tarjetas |
| Perfil | Nombre opcional local. Borrar datos de este dispositivo. Sin contraseña |

### Flujos

1. **Cotizar.** Elige paquete → ve el total de referencia → puede descargar el texto → puede pasar a la solicitud. No paga.
2. **Pedir valoración.** Casillas sueltas. Si escribe qué quiere mejorar, antes tiene que autorizar datos de salud. Ese texto no se guarda en el borrador: solo entra al correo si la persona lo abre. `mailto:contacto@smilecolombia.co`.
3. **Conocer especialistas.** La página explica ReTHUS, REPS y consentimiento informado. No hay ficha.
4. **Agenda.** Muestra el orden (fotos, plan escrito con objetivo de 48 horas hábiles, consulta en Barranquilla, regreso). Sin calendario real.
5. **Viaje.** Citas primero, tiquete después. El alojamiento lo paga la persona al proveedor.
6. **Mensajes.** Correo, no chat.
7. **Documentos.** Prueba local de las autorizaciones y las políticas públicas.
8. **Pagos.** Solo maqueta. Medios nombrados en los términos ya publicados: transferencia internacional, Zelle o Wise.

## 6. Modelo de datos

Nada de esto vive en un servidor de SMILE COLOMBIA+ en la fase 1.

### Lo que el navegador puede guardar (localStorage)

| Clave | Cuándo | Qué no incluye |
| --- | --- | --- |
| `lang` | Solo al pulsar ES o EN | — |
| `sc_cookie_choice` | Al responder el aviso (`essential` o `all`) | No enciende cookies |
| `sc_draft` | Al pulsar “guardar borrador” | El texto de salud |
| `sc_consents` | Al guardar el onboarding | Historia clínica |
| `sc_profile` | Si escribe nombre o país | Contraseña |
| `sc_quote_pkg` | Al elegir paquete en el cotizador | — |
| `sc_checklist` | Al marcar la lista de viaje | — |

### Catálogo (esta fase, en `js/catalog.js`)

| Entidad | Campos | Qué está publicado |
| --- | --- | --- |
| Categoría | id, nombre ES/EN, estado (`active` o `soon`), si es de salud | `dental` activa. `soon` sin nombre comercial |
| Servicio | id, categoría, estado, `health`, insignia, estado del prestador, nombre y resumen | Solo `dental`. Precios en `js/prices.js`, no en el catálogo |
| Prestador | relación = contratista independiente, estado `unpublished`, sin nombre ni NIT | Ninguno. En salud, además, ReTHUS, REPS, habilitación y consentimiento informado del profesional antes de publicar |

La solicitud (`contacto.html` y `app/valoracion.html`) lee `?s=`. Si el servicio no está `active`, no se arma el correo. El consentimiento de datos de salud y el paquete de referencia solo aparecen si `health` es verdadero. Hoy eso es solo el dental.

### Entidades para fases siguientes (no implementadas)

- Persona (contacto) y, si aplica, representante.
- Autorizaciones con fecha, texto mostrado y versión de la política. Cada una por separado.
- Caso: paquete de referencia, estado, sin diagnóstico en el sistema de coordinación.
- Plan escrito: lo produce el odontólogo; la coordinación guarda el archivo que la clínica entregue, no una historia clínica propia.
- Cita: fecha real solo cuando exista agenda de una clínica habilitada.
- Viaje: recomendaciones, no inventario de vuelos ni hoteles propios.
- Pago: tratamiento recaudado como mandataria y tarifa de coordinación + IVA, con comisiones visibles antes de cobrar.
- Mensaje: canal que no mezcle mercadeo con datos de salud.
- Categorías siguientes: solo cuando Sergio indique el servicio real. Hasta entonces el cupo sigue en Próximamente, sin precio.

La historia clínica es de la clínica. SMILE COLOMBIA+ no la conserva, como ya dice la política.

## 7. Stack y por qué es gratuito

| Pieza | Elección | Por qué |
| --- | --- | --- |
| Sitio | HTML, CSS y JavaScript estáticos | GitHub Pages los sirve sin build ni servidor de pago. Ya es el modo de `main`. |
| App | Misma carpeta, ruta `app/`, manifiesto y service worker | PWA sin tienda y sin cuota. |
| Fuentes | Archivo y JetBrains Mono, OFL, en `fonts/` | Cero peticiones a Google antes del consentimiento. |
| Formularios | `mailto:` y borrador local | No hay base de datos. No sale salud a un servidor nuestro. |
| Pagos | Maqueta | Integrar Stripe u otra pasarela tiene costo o un contrato. No se integró. |
| Dependencias | Ninguna en el navegador | No hay SDK que auditar en tiempo de ejecución. |

Opciones gratuitas con límite, para más adelante, no usadas ahora:

- Seguir en GitHub Pages (USD 0 para un sitio público de este tamaño).
- Cloudflare Pages tiene plan sin costo y ya estaba nombrado en la política como encargado futuro. No se migró.
- Un formulario propio (Cloudflare Workers en plan gratuito, u otro) transmite datos fuera de Colombia. Hace falta decisión de encargado y, si hay salud de pacientes de EE. UU., si existe acuerdo tipo BAA y si ese acuerdo es de pago.
- Neon tiene plan gratuito. La política lo nombra como base mínima sin datos de salud. No hay proyecto Neon en esta fase. Guardar ahí salud de pacientes de EE. UU. no es “gratis” en el sentido de cumplimiento: el BAA, si el proveedor lo ofrece, puede ser de pago. No se usa.

Costo de esta fase: USD 0 en herramientas. No hay cuenta nueva de pago.

## 8. Checklist legal mapeado a pantallas

El detalle y el estado están en `docs/LEGAL-CHECKLIST.md`. Resumen:

| Tema | Pantallas |
| --- | --- |
| Ley 1581, aviso y política | Inicio `#privacidad`, `privacidad.html`, pie |
| Ley 1480, retracto, reversión, reembolsos, garantía legal de la coordinación | `reembolsos.html`, `terminos.html`, pagos de la app |
| Cookies | Aviso global, `cookies.html` |
| Datos sensibles aparte | Solo si el servicio es de salud: contacto y valoración con `?s=dental`. El cupo «soon» no muestra ese campo |
| Menores | Esas mismas pantallas y términos §8 |
| ARCO / solicitud de datos | `contacto.html#derechos`, privacidad §§8–9 |
| No es consejo médico | Pie, contacto, banner de la app |
| Sin reseñas falsas | No hay módulo de reseñas |
| Precios totales | Tarjetas del inicio, tabla de tratamientos, cotizador |
| REPS, ReTHUS, consentimiento informado | `especialistas.html`, documentos de la app, términos §4 |
| HIPAA | No hay almacenamiento de salud. Privacidad §§11 y 13 |
| Contraste, teclado, alt | Todo el sitio. Paleta medida en el checklist |

### Enfoque de datos de salud y de pacientes de EE. UU.

Fase 1: el navegador no envía historia clínica, fotos ni radiografías a un servidor de SMILE COLOMBIA+. El texto clínico opcional solo viaja si la persona abre su propio correo después de marcar la autorización de datos sensibles. El borrador local lo excluye.

No se afirma cumplimiento de HIPAA. Si una fase posterior guarda datos de pacientes de Estados Unidos en un servidor, esa fase no empieza hasta decidir encargado, país, cifrado, mínimo necesario, plazos de borrado y si hace falta un business associate agreement. Si ese acuerdo tiene precio, se anota y no se contrata solo.

## 9. Fases y criterios de aceptación

### Fase 1 (esta rama)

Aceptada cuando:

- Existe esta especificación.
- El sitio tiene inicio, tratamientos con los precios publicados y el total de referencia, cómo funciona, Barranquilla, especialistas vacío, preguntas, contacto con consentimientos, políticas y cookies, en inglés y español.
- La app abre las pantallas de la tabla, con el banner EJEMPLO, sin login y sin cobro.
- El checklist legal tiene un estado por punto.
- Hay PR a `main` y no hay merge.
- GitHub Pages no cambió de configuración.

### Fase 2 (no está en esta rama)

- Sociedad constituida: NIT, dirección, representante, publicados en el pie.
- Al menos una clínica con REPS y un odontólogo con ReTHUS, verificables, antes de mostrar un nombre.
- Consentimiento informado clínico redactado por quien atiende, no por esta interfaz.
- Canal de solicitud que no dependa solo de `mailto:`, con encargado definido y sin cookies no esenciales nuevas hasta actualizar la política.
- Resolución escrita del depósito cuando el 20 % del tratamiento sea menor que USD 178.50.

### Fase 3

- Agenda real.
- Mensajes de coordinación separados del mercadeo.
- Pago, solo con el medio que Sergio elija y con comisiones visibles antes de confirmar. Sin tarjetas capturadas por esta app si el medio es transferencia, Zelle o Wise.

## 10. Preguntas abiertas para Sergio

1. Razón social definitiva, NIT, dirección y representante legal. Hoy el sitio dice S.A.S. en constitución, Barranquilla, Atlántico.
2. ¿Habrá teléfono o WhatsApp Business? La política antigua mencionaba WhatsApp pendiente. Esta fase no publica número.
3. Lista real de clínicas (REPS, habilitación) y odontólogos (ReTHUS). Hasta entonces la página de especialistas sigue vacía.
4. Depósito: en chequeo (USD 24) y express (USD 90) el 20 % del tratamiento no alcanza a cubrir la coordinación con IVA (USD 178.50). En ortodoncia (USD 400) sí. ¿Se mantiene la regla literal, se define un depósito mínimo, o el plan escrito fija el número caso a caso antes de cobrar?
5. ¿La coordinación de USD 150 + IVA 19 % sigue igual para los tres paquetes? El sitio publicado dice que sí. Esta fase no la cambió.
6. ¿La tasa de 4.000 COP por USD y la vigencia al 31 de marzo de 2027 siguen?
7. Medio de pago de la fase de cobro. Transferencia, Zelle y Wise están en los términos y no tienen un botón gratuito embebido en la web. Una pasarela (Stripe u otra) suele tener costo por transacción y a veces un mínimo. No se integró. ¿Cuál medio, y se acepta un costo cuando exista?
8. HIPAA / BAA: si más adelante se guardan datos de pacientes de EE. UU., ¿qué encargado y ese acuerdo es de pago? Anotado como costo posible. No se contrató.
9. ¿El dominio smilecolombia.co y el buzón contacto@ ya están a nombre del proyecto? El correo se usa. El sitio de producción sigue en GitHub Pages hasta que apruebes `main`.
10. Fotos propias de la clínica, cuando exista, frente a las de Pexels y Unsplash.
11. ¿Se atenderán menores? El formulario ya contempla al representante. Falta la decisión de si el servicio los acepta.
12. Analítica: no hay. Si se quiere medición, un servicio hospedado puede costar. Hasta una decisión, cero.
13. Horario de respuesta del coordinador. No está publicado para no inventarlo.
14. ¿Inglés por defecto para todo el mundo, o español cuando el navegador está en español? Así quedó lo segundo, sin guardar nada hasta que la persona pulse el idioma.
15. Quién verifica ReTHUS y REPS antes de publicar un perfil (coordinación, la clínica, un tercero).
16. ¿Qué categorías reales siguen al dental? Esta fase no les pone nombre ni precio. El cupo dice Próximamente.

## 11. Identidad

Nombre con el signo más: SMILE COLOMBIA+. Logo Marimonda en `brand/`. Paleta: tinta `#171512`, hueso `#F5EFE3`, naranja `#A94700`, `#E07A2E` sobre oscuro, mar `#0D5C75`, enlace `#8A3B00`. Wordmark Archivo ExtraBold condensado. La interfaz sigue la retícula de filete, números y esquinas “+” del sitio que ya estaba en `main`, para no parecer otro producto.

## 12. Cómo está armada la fase 1 en el repo

- Estilos: `css/site.css` (el del inicio), `css/components.css`, `css/app.css`, `css/fonts.css`.
- Lógica: `js/site.js` (idioma, menú, aviso), `js/catalog.js` (categorías y servicios), `js/prices.js` (tarifas del dental), `js/solicitud.js` (correo y borrador, según el servicio), `js/app.js` (cotizador, consentimientos, perfil).
- App: `app/*.html`, `app/manifest.webmanifest`, `app/sw.js`.
- Créditos: `CREDITS.md` y el pie del inicio.
