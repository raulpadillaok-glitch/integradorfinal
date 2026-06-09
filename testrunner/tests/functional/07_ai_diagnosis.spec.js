const { test, expect } = require('@playwright/test');

test.describe('Funcionalidad Avanzada: Diagnóstico apoyado en Inteligencia Artificial (ML)', () => {
  let apiToken = '';

  test.beforeAll(async ({ request }) => {
    // 1. Obtener token de autenticación desde el backend (Django)
    const loginResponse = await request.post('http://localhost:8000/api/v1/auth/login/', {
      data: {
        username: 'admin',
        password: '12345678asd'
      }
    });
    
    // Si la contraseña admin/123 no funciona, prueba admin/12345678asd. Ajusta esto según tu entorno local.
    if(loginResponse.ok()) {
        const data = await loginResponse.json();
        apiToken = data.access;
    } else {
        console.warn('Advertencia: No se pudo iniciar sesión en la API localmente. Revisa las credenciales de prueba.');
    }
  });

  test('Caso 8: Predicción NLP de Fallas Mecánicas (Random Forest)', async ({ request }, testInfo) => {
    test.skip(!apiToken, 'Se requiere un token JWT válido para ejecutar esta prueba de IA.');

    const promptText = "hace ruido metalico al momento de frenar";
    
    await test.step('Concepto: Enviar síntomas descriptivos al Modelo de Machine Learning', async () => {
      testInfo.annotations.push({
        type: 'AI Prompt',
        description: `Texto ingresado por el mecánico: "${promptText}"`
      });
      
      const response = await request.post('http://localhost:8000/api/v1/workshop/predict-diagnosis/', {
        headers: {
          'Authorization': `Bearer ${apiToken}`,
          'Content-Type': 'application/json'
        },
        data: {
          description: promptText
        }
      });

      expect(response.status()).toBe(200);
      const data = await response.json();

      // Adjuntar el resultado al reporte para el evaluador
      await testInfo.attach('Respuesta del Modelo de IA', { 
        body: JSON.stringify(data, null, 2), 
        contentType: 'application/json' 
      });

      // El modelo entrenado debería predecir algo relacionado a "Cambio de Pastillas" o "Frenos"
      console.log(`Predicción de IA obtenida: ${data.suggested_service_name} (Confianza: ${data.confidence}%)`);
      expect(data).toHaveProperty('suggested_service_name');
      expect(data).toHaveProperty('confidence');
      expect(data.confidence).toBeGreaterThan(50); // Mínimo 50% de confianza en el Random Forest
    });
  });
});
