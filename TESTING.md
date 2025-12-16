# Testing Guide

## Ejecutar Pruebas Unitarias

Este proyecto utiliza **Karma** y **Jasmine** para pruebas unitarias.

### Ejecutar todas las pruebas

```bash
npm test
```

### Estructura de Pruebas

Las pruebas se encuentran en archivos con extensión `.spec.ts` o `.spec.tsx` dentro de la carpeta `src/`.

Ejemplo:
- `src/pages/profile/ProfilePage.spec.tsx`

### Crear nuevas pruebas

1. Crea un archivo con extensión `.spec.tsx` junto a tu componente
2. Importa Jasmine y tu componente:

```typescript
/// <reference types="jasmine" />
/* eslint-env jasmine */
import { TuComponente } from './TuComponente';

describe('TuComponente', () => {
  it('debe hacer algo', () => {
    expect(true).toBe(true);
  });
});
```

### Configuración

- **karma.conf.cjs**: Configuración de Karma
- **package.json**: Scripts y dependencias de pruebas

### Dependencias instaladas

- `karma`: Test runner
- `jasmine-core`: Framework de pruebas
- `karma-jasmine`: Adaptador de Jasmine para Karma
- `karma-chrome-launcher`: Lanzador de Chrome headless
- `karma-webpack`: Integración con Webpack
- `@babel/core`, `babel-loader`: Transpilación de TypeScript/JSX
- `@types/jasmine`: Tipos TypeScript para Jasmine

### Navegadores

Por defecto, las pruebas se ejecutan en **ChromeHeadless** (Chrome sin interfaz gráfica).

Para cambiar el navegador, edita `karma.conf.cjs`:

```javascript
browsers: ['ChromeHeadless'], // o 'Chrome', 'Firefox', etc.
```
