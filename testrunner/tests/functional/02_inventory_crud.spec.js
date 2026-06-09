const { test, expect } = require('@playwright/test');

test.describe('Módulo de Inventario (CRUD)', () => {

  test.beforeEach(async ({ page }) => {
    // Login antes de cada test de inventario
    await page.goto('/login');
    await page.fill('input[type="text"]', 'admin'); 
    await page.fill('input[type="password"]', '12345678asd');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    // Ir a módulo de inventario
    await page.goto('/dashboard/inventory');
    await page.waitForTimeout(1000);
  });

  test('Caso 4: Crear un Producto', async ({ page }) => {
    // Simular clic en "Añadir Producto" (ajustar selector)
    const btnAdd = page.getByRole('button', { name: /añadir|nuevo/i });
    if(await btnAdd.isVisible()) {
      await btnAdd.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'test-results/inventory/04_create_modal.png' });
      // Aquí se llenaría el formulario
    }
  });

  test('Caso 5: Leer/Buscar un Producto', async ({ page }) => {
    // Tipear en un buscador si existe
    const searchInput = page.getByPlaceholder(/buscar/i);
    if(await searchInput.isVisible()) {
      await searchInput.fill('llanta');
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'test-results/inventory/05_search_results.png' });
    }
  });

  test('Caso 6: Actualizar un Producto', async ({ page }) => {
    // Simular clic en un botón "Editar" de alguna fila
    const btnEdit = page.getByRole('button', { name: /editar/i }).first();
    if(await btnEdit.isVisible()) {
      await btnEdit.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'test-results/inventory/06_edit_modal.png' });
    }
  });

  test('Caso 7: Desactivar/Eliminar Producto', async ({ page }) => {
    // Simular clic en "Eliminar" de alguna fila
    const btnDelete = page.getByRole('button', { name: /eliminar|borrar/i }).first();
    if(await btnDelete.isVisible()) {
      await btnDelete.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'test-results/inventory/07_delete_confirm.png' });
    }
  });

});
