# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 01_auth.spec.js >> Módulo de Autenticación >> Caso 3: Cerrar sesión (Logout)
- Location: tests\01_auth.spec.js:37:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /cerrar|logout/i })
    - locator resolved to <button tabindex="0" class="logout-btn">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
      - waiting 100ms
    43 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - element is outside of the viewport
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - complementary [ref=e4]:
      - generic [ref=e5]:
        - img "Motorcycle Logo" [ref=e6]
        - heading "Moto ERP" [level=2] [ref=e7]
      - navigation [ref=e8]:
        - link "Inicio" [ref=e9] [cursor=pointer]:
          - /url: /dashboard
          - img [ref=e10]
          - generic [ref=e13]: Inicio
        - link "Inventario" [ref=e14] [cursor=pointer]:
          - /url: /dashboard/inventory
          - img [ref=e15]
          - generic [ref=e19]: Inventario
        - link "Taller" [ref=e20] [cursor=pointer]:
          - /url: /dashboard/workshop
          - img [ref=e21]
          - generic [ref=e23]: Taller
        - link "Visor 3D" [ref=e24] [cursor=pointer]:
          - /url: /dashboard/viewer3d
          - img [ref=e25]
          - generic [ref=e28]: Visor 3D
        - link "Cotizaciones" [ref=e29] [cursor=pointer]:
          - /url: /dashboard/quotes
          - img [ref=e30]
          - generic [ref=e33]: Cotizaciones
        - link "Punto de Venta" [ref=e34] [cursor=pointer]:
          - /url: /dashboard/pos
          - img [ref=e35]
          - generic [ref=e39]: Punto de Venta
        - link "Facturación" [ref=e40] [cursor=pointer]:
          - /url: /dashboard/billing
          - img [ref=e41]
          - generic [ref=e45]: Facturación
        - link "Reportes M." [ref=e46] [cursor=pointer]:
          - /url: /dashboard/reports
          - img [ref=e47]
          - generic [ref=e48]: Reportes M.
        - link "Clientes" [ref=e49] [cursor=pointer]:
          - /url: /dashboard/clients
          - img [ref=e50]
          - generic [ref=e55]: Clientes
        - link "Configuración" [ref=e56] [cursor=pointer]:
          - /url: /dashboard/settings
          - img [ref=e57]
          - generic [ref=e60]: Configuración
      - generic [ref=e61]:
        - button "Modo Claro" [ref=e62] [cursor=pointer]:
          - generic [ref=e63]:
            - img [ref=e64]
            - generic [ref=e70]: Modo Claro
        - button "Cerrar Sesión" [ref=e71] [cursor=pointer]:
          - img [ref=e72]
          - generic [ref=e75]: Cerrar Sesión
    - main [ref=e76]:
      - generic [ref=e78]:
        - generic [ref=e79]:
          - generic [ref=e80]:
            - heading "Moto ERP" [level=1] [ref=e81]
            - paragraph [ref=e82]:
              - text: "Resumen gerencial de operaciones. Nivel de acceso:"
              - strong [ref=e83]: ADMIN
          - generic [ref=e84]:
            - generic [ref=e85]:
              - generic [ref=e86]: Fecha de hoy
              - generic [ref=e87]: miércoles, 3 de junio de 2026
            - button "Exportar Excel" [ref=e88] [cursor=pointer]:
              - img [ref=e89]
              - text: Exportar Excel
        - generic [ref=e92]:
          - generic [ref=e93]:
            - generic [ref=e94]:
              - heading "Caja Menual (Cotizado)" [level=3] [ref=e95]
              - img [ref=e97]
            - paragraph [ref=e100]: Bs. 0
            - generic [ref=e101]:
              - img [ref=e102]
              - text: Crecimiento estable
          - generic [ref=e105]:
            - generic [ref=e106]:
              - heading "Reparaciones Activas" [level=3] [ref=e107]
              - img [ref=e109]
            - paragraph [ref=e111]: "39"
            - generic [ref=e112]: Motos físicas en taller
          - generic [ref=e113]:
            - generic [ref=e114]:
              - heading "Cartera de Clientes" [level=3] [ref=e115]
              - img [ref=e117]
            - paragraph [ref=e122]: "127"
            - generic [ref=e123]: Registros totales
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "Alertas de Stock" [level=3] [ref=e126]
              - img [ref=e128]
            - paragraph [ref=e130]: "1"
            - generic [ref=e131]: Items por debajo del mínimo
        - generic [ref=e132]:
          - generic [ref=e133]:
            - generic [ref=e134]:
              - heading "Evolución de Ingresos (7 Días)" [level=3] [ref=e136]:
                - img [ref=e137]
                - text: Evolución de Ingresos (7 Días)
              - application [ref=e141]:
                - generic [ref=e154]:
                  - generic [ref=e155]:
                    - generic [ref=e157]: 28 May
                    - generic [ref=e159]: 29 May
                    - generic [ref=e161]: 30 May
                    - generic [ref=e163]: 31 May
                    - generic [ref=e165]: 01 Jun
                    - generic [ref=e167]: 02 Jun
                    - generic [ref=e169]: 03 Jun
                  - generic [ref=e170]:
                    - generic [ref=e172]: "0"
                    - generic [ref=e174]: "35"
                    - generic [ref=e176]: "70"
                    - generic [ref=e178]: "105"
                    - generic [ref=e180]: "140"
            - generic [ref=e181]:
              - heading "Últimos Ingresos a Taller" [level=3] [ref=e183]:
                - img [ref=e184]
                - text: Últimos Ingresos a Taller
              - table [ref=e187]:
                - rowgroup [ref=e188]:
                  - row "Código Placa Ingreso Estado" [ref=e189]:
                    - columnheader "Código" [ref=e190]
                    - columnheader "Placa" [ref=e191]
                    - columnheader "Ingreso" [ref=e192]
                    - columnheader "Estado" [ref=e193]
                - rowgroup [ref=e194]:
                  - row "#ORD-1000 2281GBG 2026-04-08 Diagnosticando" [ref=e195]:
                    - cell "#ORD-1000" [ref=e196]
                    - cell "2281GBG" [ref=e197]
                    - cell "2026-04-08" [ref=e198]
                    - cell "Diagnosticando" [ref=e199]:
                      - generic [ref=e200]: Diagnosticando
                  - row "#ORD-1007 7349CFC 2026-04-08 Finalizado" [ref=e201]:
                    - cell "#ORD-1007" [ref=e202]
                    - cell "7349CFC" [ref=e203]
                    - cell "2026-04-08" [ref=e204]
                    - cell "Finalizado" [ref=e205]:
                      - generic [ref=e206]: Finalizado
                  - row "#ORD-10015 6078FBD 2026-04-08 Diagnosticando" [ref=e207]:
                    - cell "#ORD-10015" [ref=e208]
                    - cell "6078FBD" [ref=e209]
                    - cell "2026-04-08" [ref=e210]
                    - cell "Diagnosticando" [ref=e211]:
                      - generic [ref=e212]: Diagnosticando
                  - row "#ORD-019 424-RTY 2026-04-08 Pendiente" [ref=e213]:
                    - cell "#ORD-019" [ref=e214]
                    - cell "424-RTY" [ref=e215]
                    - cell "2026-04-08" [ref=e216]
                    - cell "Pendiente" [ref=e217]:
                      - generic [ref=e218]: Pendiente
                  - row "#ORD-1006 8116EEC 2026-04-07 En Proceso" [ref=e219]:
                    - cell "#ORD-1006" [ref=e220]
                    - cell "8116EEC" [ref=e221]
                    - cell "2026-04-07" [ref=e222]
                    - cell "En Proceso" [ref=e223]:
                      - generic [ref=e224]: En Proceso
          - generic [ref=e225]:
            - heading "Stock Deficiente" [level=3] [ref=e227]:
              - img [ref=e228]
              - text: Stock Deficiente
            - list [ref=e230]:
              - listitem [ref=e231]:
                - generic [ref=e232]:
                  - generic [ref=e233]: Pastillas de freno Brembo
                  - generic [ref=e234]: "Mínimo aceptable: 5"
                - generic [ref=e235]: 5 uni
    - button [ref=e237] [cursor=pointer]:
      - img [ref=e238]
  - generic [ref=e240]: "0"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test.describe('Módulo de Autenticación', () => {
  4  |   test('Caso 1: Login exitoso', async ({ page }) => {
  5  |     // 1. Ir a la página de login
  6  |     await page.goto('/login');
  7  | 
  8  |     // 2. Llenar credenciales (se asumen credenciales de admin del ERP)
  9  |     await page.fill('input[type="text"]', 'admin');
  10 |     await page.fill('input[type="password"]', '12345678asd');
  11 | 
  12 |     // 3. Tomar screenshot antes de enviar
  13 |     await page.screenshot({ path: 'test-results/auth/01_login_before_submit.png' });
  14 | 
  15 |     // 4. Hacer clic en el botón de login
  16 |     await page.click('button[type="submit"]');
  17 | 
  18 |     // 5. Esperar que la navegación sea exitosa (ej. URL cambia a dashboard o redirige)
  19 |     // Opcional: Esperar a que desaparezca el formulario
  20 |     await page.waitForTimeout(2000);
  21 | 
  22 |     // 6. Tomar screenshot después del login
  23 |     await page.screenshot({ path: 'test-results/auth/01_login_after_submit.png' });
  24 |   });
  25 | 
  26 |   test('Caso 2: Login fallido', async ({ page }) => {
  27 |     await page.goto('/login');
  28 |     await page.fill('input[type="text"]', 'usuario_invalido');
  29 |     await page.fill('input[type="password"]', 'mala_clave');
  30 |     await page.click('button[type="submit"]');
  31 | 
  32 |     await page.waitForTimeout(1000);
  33 |     // Verificar si aparece mensaje de error
  34 |     await page.screenshot({ path: 'test-results/auth/02_login_error.png' });
  35 |   });
  36 | 
  37 |   test('Caso 3: Cerrar sesión (Logout)', async ({ page }) => {
  38 |     // Simular flujo completo para poder cerrar sesión
  39 |     await page.goto('/login');
  40 |     await page.fill('input[type="text"]', 'admin');
  41 |     await page.fill('input[type="password"]', '12345678asd');
  42 |     await page.click('button[type="submit"]');
  43 |     await page.waitForTimeout(2000);
  44 | 
  45 |     // Buscar botón de cerrar sesión y hacer clic (ajustar selector a la UI real)
  46 |     // Suponemos que el texto "Cerrar" o "Logout" existe
  47 |     const logoutBtn = page.getByRole('button', { name: /cerrar|logout/i });
  48 |     if (await logoutBtn.isVisible()) {
> 49 |       await logoutBtn.click();
     |                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  50 |       await page.waitForTimeout(1000);
  51 |       await page.screenshot({ path: 'test-results/auth/03_logout_success.png' });
  52 |     }
  53 |   });
  54 | });
  55 | 
```