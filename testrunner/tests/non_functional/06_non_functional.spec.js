const { test, expect } = require('@playwright/test');

test.describe('Pruebas No Funcionales (Rendimiento y Carga)', () => {

  test('Tiempo de carga del Login', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/login');
    // Esperar a que el formulario esté listo
    await page.waitForSelector('input[type="text"]');
    const loadTime = Date.now() - startTime;
    
    console.log(`Tiempo de carga del login: ${loadTime} ms`);
    
    // Verificar que cargue en menos de 3 segundos (3000 ms)
    expect(loadTime).toBeLessThan(3000);
    
    await page.screenshot({ path: 'test-results/non_functional/login_performance.png' });
  });

  test('Carga del Visualizador 3D', async ({ page }) => {
    // Si la ruta del visualizador 3D es /moto3d o similar
    const startTime = Date.now();
    await page.goto('/dashboard/viewer3d'); 
    // Esperar a que el canvas de Three.js exista
    await page.waitForTimeout(2000); 
    const loadTime = Date.now() - startTime;

    console.log(`Tiempo de carga de Moto 3D: ${loadTime} ms`);
    await page.screenshot({ path: 'test-results/non_functional/moto3d_performance.png' });
  });
});
