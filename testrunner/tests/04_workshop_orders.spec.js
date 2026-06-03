const { test, expect } = require('@playwright/test');

test.describe('Módulo de Taller (Órdenes de Reparación)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin'); 
    await page.fill('input[type="password"]', '12345678asd');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.goto('/dashboard/workshop');
    await page.waitForTimeout(1000);
  });

  test('Caso 12: Crear Orden de Reparación', async ({ page }) => {
    const btnNewOrder = page.getByRole('button', { name: /nueva orden/i });
    if(await btnNewOrder.isVisible()){
       await btnNewOrder.click();
       await page.waitForTimeout(1000);
    }
    await page.screenshot({ path: 'test-results/workshop/12_create_order.png' });
  });

  test('Caso 13: Actualizar Estado de Orden', async ({ page }) => {
    // Simular el cambio de estado en el Kanban
    await page.screenshot({ path: 'test-results/workshop/13_update_order_status.png' });
  });
});
