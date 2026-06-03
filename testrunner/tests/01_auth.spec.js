const { test, expect } = require('@playwright/test');

test.describe('Módulo de Autenticación', () => {
  test('Caso 1: Login exitoso', async ({ page }) => {
    // 1. Ir a la página de login
    await page.goto('/login');

    // 2. Llenar credenciales (se asumen credenciales de admin del ERP)
    await page.fill('input[type="text"]', 'admin');
    await page.fill('input[type="password"]', '12345678asd');

    // 3. Tomar screenshot antes de enviar
    await page.screenshot({ path: 'test-results/auth/01_login_before_submit.png' });

    // 4. Hacer clic en el botón de login
    await page.click('button[type="submit"]');

    // 5. Esperar que la navegación sea exitosa (ej. URL cambia a dashboard o redirige)
    // Opcional: Esperar a que desaparezca el formulario
    await page.waitForTimeout(2000);

    // 6. Tomar screenshot después del login
    await page.screenshot({ path: 'test-results/auth/01_login_after_submit.png' });
  });

  test('Caso 2: Login fallido', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="text"]', 'usuario_invalido');
    await page.fill('input[type="password"]', 'mala_clave');
    await page.click('button[type="submit"]');

    await page.waitForTimeout(1000);
    // Verificar si aparece mensaje de error
    await page.screenshot({ path: 'test-results/auth/02_login_error.png' });
  });

  test('Caso 3: Cerrar sesión (Logout)', async ({ page }) => {
    // Simular flujo completo para poder cerrar sesión
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin');
    await page.fill('input[type="password"]', '12345678asd');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);

    // Buscar botón de cerrar sesión y hacer clic (ajustar selector a la UI real)
    // Suponemos que el texto "Cerrar" o "Logout" existe
    const logoutBtn = page.getByRole('button', { name: /cerrar|logout/i });
    if (await logoutBtn.isVisible()) {
      await logoutBtn.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'test-results/auth/03_logout_success.png' });
    }
  });
});
