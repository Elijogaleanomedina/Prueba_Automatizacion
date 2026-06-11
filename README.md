# Proyecto de Testing Automatizado con Playwright

Este es un proyecto de pruebas automatizadas construido con **Playwright**, un framework de testing moderno que permite automatizar pruebas en aplicaciones web.

## 📋 Descripción

Este proyecto incluye pruebas automatizadas para validar la funcionalidad de aplicaciones web. Utiliza Playwright Test como framework de testing y ejecuta las pruebas en múltiples navegadores (Chromium, Firefox y WebKit).

## 🔧 Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn

## 📦 Instalación

1. **Clonar o descargar el proyecto:**
   ```bash
   git clone <url-del-repositorio>
   cd Playwright
   ```

2. **Instalar las dependencias:**
   ```bash
   npm install
   ```

3. **Descargar los navegadores de Playwright:**
   ```bash
   npx playwright install
   ```

## 📁 Estructura del Proyecto

```
Playwright/
├── tests/
│   ├── example.spec.ts                           # Ejemplo de tests básicos
│   └── Login_Verificacion_Nombre.spec.ts        # Tests de verificación de login
├── playwright-report/                            # Reportes HTML generados
├── test-results/                                 # Resultados de las pruebas
├── playwright.config.ts                          # Configuración de Playwright
├── package.json                                  # Dependencias del proyecto
└── README.md                                     # Este archivo
```

## ⚙️ Configuración

El archivo `playwright.config.ts` contiene la configuración principal del proyecto:

- **Directorio de tests:** `./tests`
- **Ejecución en paralelo:** Habilitada por defecto
- **Navegadores configurados:** Chromium, Firefox, WebKit
- **Reportes:** HTML
- **Rastreo:** Habilitado en reintentos de tests fallidos

### Variables de Entorno

Para configurar variables específicas de tu entorno, crea un archivo `.env` en la raíz del proyecto:

```env
BASE_URL=https://tu-aplicacion.com
USERNAME=tu-usuario
PASSWORD=tu-contraseña
```

## 🚀 Ejecución de Tests

### Ejecutar todos los tests:
```bash
npx playwright test
```

### Ejecutar tests en un navegador específico:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Ejecutar un archivo de test específico:
```bash
npx playwright test tests/example.spec.ts
```

### Ejecutar tests en modo UI (interfaz visual):
```bash
npx playwright test --ui
```

### Ejecutar tests en modo debug:
```bash
npx playwright test --debug
```

## 📊 Reportes

Después de ejecutar los tests, se genera un reporte HTML automáticamente:

```bash
npx playwright show-report
```

Este abrirá el reporte en tu navegador predeterminado, mostrando:
- Resultados de cada test
- Capturas de pantalla
- Videos de la ejecución (si está habilitado)
- Trazas de los tests

## 📝 Tests Disponibles

### example.spec.ts
- Tests básicos de ejemplo del framework Playwright

### Login_Verificacion_Nombre.spec.ts
- Tests de verificación de funcionalidad de login
- Validación de nombre de usuario

## 🛠️ Dependencias

- **@playwright/test:** ^1.60.0 - Framework principal de testing
- **@types/node:** ^25.9.2 - Tipos de TypeScript para Node.js
- **dotenv:** ^16.3.1 - Gestión de variables de entorno

## 💡 Consejos Útiles

- Utiliza `test.only()` para ejecutar solo un test específico
- Usa `test.skip()` para saltar un test
- Revisa la [documentación oficial de Playwright](https://playwright.dev) para más información
- Usa `page.screenshot()` para capturar pantallas durante los tests
- Implementa esperas explícitas con `page.waitForSelector()` para mayor estabilidad

## 📞 Soporte

Para más información sobre Playwright, consulta:
- [Documentación oficial](https://playwright.dev)
- [GitHub de Playwright](https://github.com/microsoft/playwright)
- [Comunidad de Discord](https://discord.com/invite/playwright)

---

**Última actualización:** 2026-06-10
