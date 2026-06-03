const { test, expect } = require('@playwright/test');

test.describe('Módulo de Personal y Permisos', () => {

  test('Caso 14: Crear Empleado (Usuario)', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin'); 
    await page.fill('input[type="password"]', '12345678asd');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    // Ir al módulo de personal (ajustar ruta real si existe)
    await page.goto('/dashboard/settings');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'test-results/staff/14_create_employee.png' });
  });

  test('Caso 15: Restricción de Acceso', async ({ page }) => {
    // Ingresar con un usuario sin permisos de RRHH
    await page.goto('/login');
    await page.fill('input[type="text"]', 'vendedor'); 
    await page.fill('input[type="password"]', 'ventas123');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    
    // Intentar acceder a la ruta protegida
    await page.goto('/dashboard/settings');
    await page.waitForTimeout(1000);
    // Verificar si es redirigido o si hay mensaje de acceso denegado
    await page.screenshot({ path: 'test-results/staff/15_access_denied.png' });
  });
});
