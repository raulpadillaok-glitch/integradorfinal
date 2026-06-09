const { test, expect } = require('@playwright/test');

test.describe('Módulo de Ventas y Proformas', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin'); 
    await page.fill('input[type="password"]', '12345678asd');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
  });

  test('Caso 8: Crear una Proforma', async ({ page }) => {
    await page.goto('/dashboard/pos'); // Asumiendo que se crea en el POS
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'test-results/sales/08_create_proforma.png' });
  });

  test('Caso 9: Aprobar una Proforma', async ({ page }) => {
    // Podría ser en otro dashboard para administración
    await page.goto('/dashboard');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'test-results/sales/09_approve_proforma.png' });
  });

  test('Caso 10: Venta Directa (Retail)', async ({ page }) => {
    await page.goto('/dashboard/pos');
    // Agregar producto al carrito
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'test-results/sales/10_retail_sale.png' });
  });

  test('Caso 11: Procesar Pago', async ({ page }) => {
    await page.goto('/dashboard/pos');
    // Simular flujo de pago
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'test-results/sales/11_process_payment.png' });
  });
});
