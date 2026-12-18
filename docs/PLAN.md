# Web de CnD Connections: plan y decisiones (2026-12-11)

## Objetivo
Una sola web para enviar a cualquier prospecto: qué es CnD, qué vende (clínicas, software, marca) y cuánto cuesta. Conversión = mensaje de WhatsApp con texto ya escrito según lo que le interesa.

## Estructura
- `/` inicio: selector "¿Qué necesitas?" (pieza principal), líneas de negocio, AtendiIA con chat de ejemplo y demo real, proceso, marca y redes, quiénes somos, preguntas, cierre.
- `/clinicas`: problema, paquetes Consultorio Digital y Clínica Digital con precio, piezas sueltas, implementación, preguntas (Meta, Ley 1581, permanencia).
- `/software-a-medida`: qué construimos con precios "desde", AtendiIA como prueba, proceso, pagos 50/30/20.
- `/marca-y-redes` (2026-12-15): identidad de marca (proyecto único), manejo de redes (mensual), piezas gráficas (por pedido), redes conectadas con web y WhatsApp, proceso y preguntas. Sin precios publicados. Feed de Instagram ilustrativo (clínica ficticia, rotulado).
- `/privacidad` (Ley 1581), `/404`.

## Logo (recibido 2026-12-15)
- Originales en `brand-src/` (símbolo solo y logo completo "Code and Design Connections"). `npm run brand` genera `public/brand/*` (recortados, sin el punto suelto del original, versión blanca a una tinta) y los favicons.
- Dónde va: símbolo + nombre en el encabezado; logo completo a color en "Quiénes somos"; logo completo en blanco en el pie; favicon e íconos (2026-12-17): símbolo blanco sobre azul marino tipo app (favicon.ico 16/32/48, PNG 16/32, apple-touch-icon, icon-192/512 y maskable para Android vía site.webmanifest), porque el símbolo a color se perdía en pestañas oscuras; logo completo en la imagen para compartir (`npm run og`).
- Colores del logo: azul acero #405b88, azul marino #263a53, gris #8b8b89. La web usa los dos azules como color principal y de texto.

## Diseño
- Colores: papel #f3f5f8, tinta #263a53 (logo), azul #405b88 (logo), amarillo #ffc52e (acento de la web; no está en el logo, aprobado por Nicolás 2026-12-15); verde AtendiIA #127a32/#173b22 solo en su bloque.
- Tipografía: Bricolage Grotesque (títulos, ancho 82 %) + Onest (texto).

## Supuestos (confirmar con Nicolás)
- Dominio `cndconnections.com`: es de Nicolás, en Hostinger (hoy en página de parqueo). Sin buzón de correo todavía: `SITE.email` vacío oculta el correo y la privacidad usa WhatsApp.
- Se publican precios de paquetes y "desde"; no se publica la garantía. Desde 2026-12-18 se publica la nota de clientes fundadores ("hasta el 50 % en el pago único" hasta el 31-dic-2026, `FOUNDERS` en site.ts; se oculta sola en el primer build después de esa fecha). Paquetes: Consultorio Digital $1.250.000 + $199.000/mes, Clínica Digital $2.450.000 + $319.000/mes. AtendiIA sola: solo enlace a atendiia.com/#precios (implementación opcional en todos los planes).
- "Te respondemos el mismo día hábil".
- Sin foto de Nicolás (falta).

- Marca y redes: "los archivos de tu marca son tuyos", rondas de ajuste definidas en la propuesta y que se puede sumar redes a la mensualidad de los paquetes de clínicas.

## Publicación
- `vercel.json` con `cleanUrls` (sirve /clinicas sin .html y redirige las .html) y sin barra final, igual que la URL canónica y el sitemap.

## Pendiente
- Marca y redes: decidido (2026-12-15) que NO se publican precios; siempre cotización por negocio.
- Logo en SVG (pedido al área de diseño).
- Crear buzón en cndconnections.com y ponerlo en `SITE.email`.
- Deploy en Vercel y conectar dominio (cuando Nicolás lo pida).
- Foto de Nicolás en "Quiénes somos".
- Resto del kit de marca (tipografía oficial, si hay colores secundarios). Ideal: el logo en SVG para máxima nitidez.
- Cuando haya clientes: sección de proyectos y reseñas reales.
