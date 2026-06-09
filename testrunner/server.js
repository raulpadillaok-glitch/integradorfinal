const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const osUtils = require('os-utils');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// Servir el reporte HTML de Playwright directamente
app.use('/report', express.static(path.join(__dirname, 'playwright-report')));

// Almacén de clientes SSE para logs
let logClients = [];

function broadcastLog(msg, type = 'info') {
  logClients.forEach(client => {
    client.res.write(`data: ${JSON.stringify({ msg, type })}\n\n`);
  });
}

// Ruta para telemetría (CPU/RAM)
app.get('/api/telemetry', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  const intervalId = setInterval(() => {
    osUtils.cpuUsage((v) => {
      const cpu = (v * 100).toFixed(1);
      const ramFree = osUtils.freememPercentage() * 100;
      const ramUsed = (100 - ramFree).toFixed(1);
      
      res.write(`data: ${JSON.stringify({ cpu, ram: ramUsed })}\n\n`);
    });
  }, 1000);

  req.on('close', () => {
    clearInterval(intervalId);
  });
});

// Ruta para enviar logs a la consola web
app.get('/api/logs', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  logClients.push({ res });
  
  req.on('close', () => {
    logClients = logClients.filter(client => client.res !== res);
  });
});

// Función para ejecutar comandos y redirigir salida a logs
function runCommand(command, args, cwdStr) {
  return new Promise((resolve, reject) => {
    broadcastLog(`Ejecutando: ${command} ${args.join(' ')}`, 'info');
    
    // Usamos shell:true en windows
    const proc = spawn(command, args, { shell: true, cwd: cwdStr || __dirname });
    
    proc.stdout.on('data', (data) => {
      const lines = data.toString().split('\n').filter(l => l.trim() !== '');
      lines.forEach(line => broadcastLog(line));
    });

    proc.stderr.on('data', (data) => {
      const lines = data.toString().split('\n').filter(l => l.trim() !== '');
      // En algunas herramientas los logs normales salen por stderr (ej. Artillery), así que los enviamos como info/warn
      lines.forEach(line => broadcastLog(line, 'warn'));
    });

    proc.on('close', (code) => {
      broadcastLog(`Proceso finalizado con código ${code}`, code === 0 ? 'info' : 'error');
      resolve(code);
    });
    proc.on('error', (err) => {
      broadcastLog(`Error al iniciar proceso: ${err.message}`, 'error');
      reject(err);
    });
  });
}

// Ruta para ejecutar las pruebas
app.post('/api/run-tests', async (req, res) => {
  const { email, runHeaded, runSequential, runE2e, runNonFunc, runStress, stressUsers, runUnitBackend, specificTests } = req.body;
  
  if (!email) {
    return res.status(400).json({ error: 'El correo electrónico es requerido.' });
  }

  res.json({ message: 'Orquestación de pruebas iniciada en el servidor.' });
  broadcastLog(`--- INICIO DE SUITE DE PRUEBAS ---`, 'info');

  try {
    // 0. Pruebas Unitarias Backend
    if (runUnitBackend) {
      broadcastLog('Iniciando Pruebas Unitarias (Django Backend)...', 'info');
      // La ruta al backend depende de tu estructura, asumimos que está al mismo nivel que testrunner
      const backendPath = path.join(__dirname, '../django_backend');
      
      // En Windows con venv, lo ideal es usar el python del venv
      const pythonCmd = fs.existsSync(path.join(backendPath, 'venv', 'Scripts', 'python.exe')) 
                        ? path.join(backendPath, 'venv', 'Scripts', 'python.exe') 
                        : 'python';
      
      await runCommand(pythonCmd, ['manage.py', 'test'], backendPath);
    }

    // 1. Ejecutar Playwright (E2E o Específicos)
    let playwrightArgs = ['playwright', 'test'];
    
    if (runHeaded) {
      playwrightArgs.push('--headed');
    }

    if (runSequential) {
      broadcastLog('Modo Secuencial Activado (1 worker)', 'info');
      playwrightArgs.push('--workers=1');
    }

    if (specificTests && specificTests.length > 0) {
      broadcastLog(`Corriendo pruebas específicas: ${specificTests.join(', ')}`, 'info');
      // Agrega cada test path (ej: tests/01_auth.spec.js)
      specificTests.forEach(testFile => {
        playwrightArgs.push(`tests/${testFile}`);
      });
      await runCommand('npx', playwrightArgs, __dirname);

    } else if (runE2e || runNonFunc) {
      broadcastLog('Iniciando Pruebas Playwright (Globales)...', 'info');
      await runCommand('npx', playwrightArgs, __dirname);
    }

    // 2. Ejecutar Pruebas de Estrés con Artillery
    if (runStress && stressUsers > 0) {
      broadcastLog(`Iniciando Artillery (Stress Test) con ${stressUsers} usuarios...`, 'info');
      process.env.STRESS_USERS = stressUsers;
      await runCommand('npx', ['artillery', 'run', 'load_tests/load-test.yml'], __dirname);
    }

    // 3. Enviar correo con reporte
    broadcastLog(`Preparando paquete de evidencias para ${email}...`, 'info');
    await runCommand('node', ['scripts/sendReport.js', email], __dirname);

    broadcastLog(`--- FLUJO COMPLETADO ---`, 'info');
  } catch (error) {
    broadcastLog(`Error general en la ejecución: ${error.message}`, 'error');
  }
});

app.listen(PORT, () => {
  console.log(`Panel de Control TestRunner escuchando en http://localhost:${PORT}`);
});
