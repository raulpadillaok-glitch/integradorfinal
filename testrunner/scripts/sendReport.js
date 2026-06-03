const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
require('dotenv').config();

async function createPDFFromImages(images, outputPdfPath, moduleName) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ autoFirstPage: false });
    const writeStream = fs.createWriteStream(outputPdfPath);
    
    doc.pipe(writeStream);

    // Página de título
    doc.addPage();
    doc.fontSize(24).text(`Reporte de Evidencias: ${moduleName}`, {
      align: 'center'
    });
    doc.moveDown();
    doc.fontSize(14).text(`Generado automáticamente por TestRunner ERP`, {
      align: 'center'
    });
    doc.moveDown(2);
    doc.fontSize(12).text(`Total de capturas: ${images.length}`, {
      align: 'center'
    });

    // Agregar las imágenes
    for (const imagePath of images) {
      doc.addPage();
      const imageName = path.basename(imagePath);
      doc.fontSize(12).text(`Captura: ${imageName}`, 50, 50);
      
      // Intentar centrar la imagen en la página (A4 estándar: 595.28 x 841.89 pt)
      doc.image(imagePath, 50, 80, {
        fit: [500, 700],
        align: 'center',
        valign: 'center'
      });
    }

    doc.end();

    writeStream.on('finish', () => resolve(outputPdfPath));
    writeStream.on('error', reject);
  });
}

async function sendTestReport() {
  console.log('Preparando el envío del reporte de pruebas...');

  const targetEmail = process.argv[2] || process.env.EMAIL_RECEIVER || process.env.EMAIL_USER;

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('ERROR: No se han configurado EMAIL_USER y EMAIL_PASS en el .env');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const reportPath = path.join(__dirname, '../playwright-report/index.html');
  const hasReport = fs.existsSync(reportPath);
  const resultsDir = path.join(__dirname, '../test-results');
  let attachments = [];

  if (hasReport) {
    attachments.push({
      filename: 'reporte_ejecucion.html',
      path: reportPath
    });
  }

  // Generar PDFs por cada módulo
  if (fs.existsSync(resultsDir)) {
    const folders = fs.readdirSync(resultsDir);
    
    for (const folder of folders) {
      const folderPath = path.join(resultsDir, folder);
      
      // Asegurarnos de que es un directorio y no un archivo suelto (ej. .pdf ya generado)
      if (fs.statSync(folderPath).isDirectory()) {
        const files = fs.readdirSync(folderPath);
        const images = files
          .filter(file => file.endsWith('.png') || file.endsWith('.jpg'))
          .map(file => path.join(folderPath, file));

        if (images.length > 0) {
          const pdfFileName = `Evidencia_${folder}.pdf`;
          const outputPdfPath = path.join(resultsDir, pdfFileName);
          
          console.log(`Generando PDF para módulo: ${folder} con ${images.length} imágenes...`);
          await createPDFFromImages(images, outputPdfPath, folder.toUpperCase());
          
          attachments.push({
            filename: pdfFileName,
            path: outputPdfPath
          });
        }
      }
    }
  }

  if (attachments.length === 0) {
    console.log('No se encontraron evidencias gráficas o reportes HTML para enviar.');
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: targetEmail,
    subject: 'Reporte Oficial de Pruebas Automatizadas - TestRunner ERP',
    text: `Se adjuntan las evidencias en PDF y el reporte HTML.`,
    html: `<h3>Resultados de la Ejecución de Pruebas</h3>
           <p>El framework automatizado ha finalizado sus tareas.</p>
           <p>Encontrarás adjuntos los <strong>documentos PDF agrupados por módulo</strong> con las evidencias visuales.</p>`,
    attachments: attachments
  };

  try {
    console.log(`Enviando correo con ${attachments.length} adjuntos a ${targetEmail}...`);
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Correo enviado exitosamente: ' + info.response);
    
    // Si usamos Ethereal, mostrar el enlace directo al correo
    if (process.env.EMAIL_HOST && process.env.EMAIL_HOST.includes('ethereal')) {
      console.log('🌐 HAZ CLIC EN EL SIGUIENTE ENLACE PARA VER TU CORREO Y LOS PDFs:');
      console.log(nodemailer.getTestMessageUrl(info));
    }
  } catch (error) {
    if (error.responseCode === 535) {
      console.error('⚠️ ALERTA: Gmail bloqueó el envío por contraseña incorrecta o falta de "Contraseña de Aplicación".');
      console.log('🔄 Cambiando automáticamente a un servidor de correos de prueba gratuito (Ethereal) para que puedas ver el PDF...');
      
      const testAccount = await nodemailer.createTestAccount();
      const testTransporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });

      // Sobrescribir remitente temporalmente
      mailOptions.from = testAccount.user;
      
      const info = await testTransporter.sendMail(mailOptions);
      console.log('✅ [CORREO DE PRUEBA ENVIADO]');
      console.log('🌐 HAZ CLIC EN EL SIGUIENTE ENLACE PARA VER TU CORREO Y LOS PDFs:');
      console.log(nodemailer.getTestMessageUrl(info));
      
    } else {
      console.error('Error al enviar el correo:', error);
    }
  }
}

sendTestReport();
