# QuinuaQ Restaurante — Sitio Web Oficial

Sitio web del restaurante campestre **QuinuaQ** (Lorenzayocc, Quinua, Ayacucho), centro de formación gastronómica y de hospitalidad (*Hospitality Training Center*) vinculado a la **ONG Mama Alice** y conectado con **Casitas QuinuaQ**.

Desarrollado como parte de las prácticas preprofesionales para la **Universidad Nacional de San Cristóbal de Huamanga (UNSCH)**.

## Requisitos

- Node.js `>=22.13.0`

## Comandos principales

```bash
npm install
npm run dev        # Servidor de desarrollo en http://localhost:3000
npm run build      # Compilación estática de producción (Next.js 16 + Turbopack)
npm run lint       # Verificación estática con ESLint y jsx-a11y
npm run test:e2e   # Pruebas de humo en escritorio y móvil con Playwright
```

## Arquitectura

| Ruta / Módulo | Responsabilidad |
|---|---|
| `app/layout.tsx` | Estructura raíz, metadatos Open Graph/Twitter, fuentes locales (`Cormorant Garamond` y `Manrope`) y datos estructurados JSON-LD (`Restaurant`). |
| `app/page.tsx` | Portada principal: video hero adaptable, horarios, muestra gastronómica, carta PDF, rutas en Google Maps/Waze, reconocimientos verificables, planificador de reserva por WhatsApp y conexión con el ecosistema social. |
| `app/cocina/page.tsx` | Carta editorial, platos representativos, descarga de `menu-quinuaq.pdf` y atención de alergias. |
| `app/experiencia/page.tsx` | Espacios del restaurante en Quinua: mirador, eventos privados, visitas familiares y enlace a Casitas QuinuaQ. |
| `app/historia/page.tsx` | Propósito social junto a la ONG Mama Alice y reconocimiento de PROMPERÚ (*Perú, Mucho Gusto Tacna 2026*). |
| `app/visitanos/page.tsx` | Ruta a Lorenzayocc, horarios, planificador interactivo de mesa y preguntas frecuentes. |
| `lib/site.ts` | Fuente centralizada de enlaces oficiales (WhatsApp, Google Maps, Casitas QuinuaQ y fuentes públicas de reconocimientos). |
| `tests/smoke.spec.ts` | 16 pruebas E2E (escritorio y móvil): estado HTTP 200, unicidad de `h1`, etiqueta `canonical`, ausencia de desborde horizontal, control de pausa de video, JSON-LD y enlace oficial de reservas. |

## Decisiones técnicas

- **Generación estática (SSG) con Next.js 16:** Todas las rutas se prerenderizan en compilación, logrando máxima velocidad de respuesta y cero dependencia de bases de datos para contenido editorial.
- **Cero dependencias externas en tiempo de ejecución:** Tipografías servidas desde el propio dominio mediante `@fontsource-variable`, sin peticiones a CDNs de terceros.
- **Accesibilidad y rendimiento móvil:** Video de portada diferenciado por pantalla (`1,9 MB` vertical en móvil y `3,7 MB` en escritorio, frente a `12,9 MB` originales), respeto por `prefers-reduced-motion` y botón explícito de pausa conforme a **WCAG 2.2.2**.
- **Veracidad documental:** Solo se publican reconocimientos con fuente oficial verificable (*Fodor's Choice* y *PROMPERÚ*) y enlace directo a las reseñas reales en Google Maps.

## Variables de entorno opcionales (`.env.example`)

- `NEXT_PUBLIC_SITE_URL`: URL canónica del restaurante (por defecto `https://www.quinuaq.com`).
- `NEXT_PUBLIC_LODGING_URL`: URL del portal de alojamiento (por defecto `https://casitas.quinuaq.com` en producción).
