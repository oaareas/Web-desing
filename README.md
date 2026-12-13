# Vértice Studio — Web Design & Digital Architecture

Sitio web corporativo bilingüe (Español / Inglés) para un estudio especializado en diseño web, sistemas UI/UX e ingeniería frontend.

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router) + React 19
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4 + sistema tipográfico (`Plus Jakarta Sans`, `Newsreader`, `JetBrains Mono`)
- **Iconografía:** `lucide-react`

## Funcionalidades Principales

- **Arquitectura Bilingüe (`ES | EN`):** Selector instantáneo en navegación con persistencia local (`src/context/LanguageContext.tsx` y `src/lib/i18n.ts`).
- **Portafolio Filtrable (`/portafolio`):** Filtros interactivos por categoría (`Corporativo & Servicios`, `Portales & Finanzas`, `Turismo & Marca Personal`) y búsqueda en tiempo real sobre casos reales en producción.
- **Casos de Estudio (`/portafolio/[slug]`):** Páginas individuales generadas estáticamente con reto, solución, arquitectura técnica, entregables, métricas y navegación secuencial.
- **Servicios y Modalidades (`/servicios`):** Matriz de capacidades, esquemas de colaboración y acordeón de preguntas frecuentes.
- **Estudio (`/estudio`):** Principios de diseño y ecosistema técnico.
- **Brief de Contacto (`/contacto`):** Formulario estructurado de solicitud de propuesta con selección de alcance, presupuesto y plazo.

## Comandos Locales

```bash
npm install
npm run dev
```

Para validar compilación y tipado en producción:

```bash
npm run lint
npm run build
```
