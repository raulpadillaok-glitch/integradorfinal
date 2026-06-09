const { test, expect } = require('@playwright/test');

test.describe('Módulo de Autenticación', () => {

  // Interceptar TODAS las respuestas HTTP y adjuntarlas al reporte HTML
  test.beforeEach(async ({ page }, testInfo) => {
    page.on('response', async (response) => {
      const status = response.status();
      const url = response.url();
      // Solo registramos llamadas a la API o recursos importantes para no saturar
      if (url.includes('/api/') || status >= 400) {
        testInfo.annotations.push({
          type: 'HTTP Response',
          description: `[${status}] ${response.request().method()} ${url}`
        });
      }
    });
  });

  test('Caso 1: Login exitoso', async ({ page }, testInfo) => {
    await test.step('Concepto: Ingresar al portal de Login', async () => {
      await page.goto('/login');
      // Capturar screenshot del paso y adjuntarlo al reporte
      const screenshot = await page.screenshot();
      await testInfo.attach('Screenshot - Pantalla de Login', { body: screenshot, contentType: 'image/png' });
    });

    await test.step('Concepto: Llenar credenciales de administrador', async () => {
      await page.fill('input[type="text"]', 'admin');
      await page.fill('input[type="password"]', '12345678asd');
      const screenshot = await page.screenshot();
      await testInfo.attach('Screenshot - Credenciales Llenas', { body: screenshot, contentType: 'image/png' });
    });

    await test.step('Concepto: Enviar formulario de inicio de sesión', async () => {
      await page.click('button[type="submit"]');
      await page.waitForTimeout(2000);
      const screenshot = await page.screenshot();
      await testInfo.attach('Screenshot - Resultado del Login', { body: screenshot, contentType: 'image/png' });
    });
  });

  test('Caso 2: Login fallido', async ({ page }, testInfo) => {
    await test.step('Concepto: Ingreso con credenciales incorrectas', async () => {
      await page.goto('/login');
      await page.fill('input[type="text"]', 'usuario_invalido');
      await page.fill('input[type="password"]', 'mala_clave');
      await page.click('button[type="submit"]');
      await page.waitForTimeout(1000);
      
      const screenshot = await page.screenshot();
      await testInfo.attach('Screenshot - Error de Credenciales', { body: screenshot, contentType: 'image/png' });
    });
  });

  test('Caso 3: Cerrar sesión (Logout)', async ({ page }, testInfo) => {
    await test.step('Concepto: Autenticarse previamente', async () => {
      await page.goto('/login');
      await page.fill('input[type="text"]', 'admin');
      await page.fill('input[type="password"]', '12345678asd');
      await page.click('button[type="submit"]');
      await page.waitForTimeout(2000);
    });

    await test.step('Concepto: Ejecutar cierre de sesión', async () => {
      const logoutBtn = page.getByRole('button', { name: /cerrar|logout/i });
      if (await logoutBtn.isVisible()) {
        await logoutBtn.click();
        await page.waitForTimeout(1000);
        const screenshot = await page.screenshot();
        await testInfo.attach('Screenshot - Sesión Cerrada', { body: screenshot, contentType: 'image/png' });
      }
    });
  });
});
