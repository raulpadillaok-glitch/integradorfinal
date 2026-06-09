const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list']
  ],
  use: {
    baseURL: 'http://localhost:5173', // Vite/React frontend
    trace: 'on', // Obliga a guardar TODAS las interacciones, red, y pasos en el visor de trazas
    screenshot: 'on', // Siempre tomar screenshot
    video: 'on', // Grabar video de cada prueba para auditoría visual
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Solo usamos Chromium por ahora para agilizar, pero se puede añadir Firefox/Safari.
  ],
});
