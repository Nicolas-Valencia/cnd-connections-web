# Web de CnD Connections

Sitio de la empresa (todas las líneas). Astro 7 estático, sin backend ni formularios: todo contacto va a WhatsApp.
Decisiones, supuestos y pendientes: `docs/PLAN.md`. Contexto de negocio y precios: `~/.claude/CLAUDE.md`.

## Reglas
- Voz de empresa: siempre "nosotros" (estamos, te enviamos, escríbenos). Nunca primera persona del singular; el sitio no debe verse como proyecto personal.
- Precios, contacto y paquetes viven SOLO en `src/data/site.ts`. No escribir cifras a mano en las páginas.
- No publicar: la garantía de 10 citas, la tarifa por hora, testimonios o cifras que no podamos demostrar. El descuento de fundadores sí se publica ("hasta el 50 % en el pago único", hasta el 31-dic-2026; `FOUNDERS` en site.ts). Los precios de AtendiIA sola no se publican aquí: se enlaza a atendiia.com/#precios.
- Logo oficial en `brand-src/`; no editar `public/brand/` a mano, se regenera con `npm run brand`. Colores en `src/styles/global.css` (azules del logo).
- Nada de push ni deploy sin que Nicolás lo pida.

## Comandos
`npm run dev` · `npm run build` · `npm run check` · `npm run og` (regenera public/og.png) · `npm run brand` (regenera logos y favicons). Node 24.
