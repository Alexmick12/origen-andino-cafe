# Origen Andino Café

Landing page interactiva para una tienda colombiana de café de especialidad. Construida con Next.js (App Router), TypeScript estricto y Tailwind CSS.

## Comandos

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Arquitectura

- `src/types/coffee.ts` — contratos de dominio (`CoffeeProduct`, `CartItem`, `OrderFormData`, etc.).
- `src/data/coffees.ts` — catálogo mockeado, filtros y presentaciones.
- `src/data/site.ts` — copy de navegación, hero y trazabilidad.
- `src/lib/coffee.ts` — formato COP, altura, precios y claves de carrito.
- `src/context/OrderContext.tsx` — estado global del pedido.
- `src/components/` — vistas desacopladas de los datos.

## Criterios de aceptación verificables

- `npm run typecheck` y `npm run build` sin errores.
- Layout mobile-first probado en 360 px, 768 px y 1440 px.
- Labels y mensajes de error asociados a cada input.
- Ningún nombre, origen, nota o precio de producto hardcodeado en componentes.
