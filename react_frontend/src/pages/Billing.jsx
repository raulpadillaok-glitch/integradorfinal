import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Printer, CheckCircle, X, Download, Coins, CreditCard as CreditCardIcon, Landmark, Smartphone, BadgeDollarSign } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { motion, AnimatePresence } from 'framer-motion';
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';

export default function Billing() {
  const [invoices, setInvoices] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const companyName = localStorage.getItem('company_name') || 'Chicken Moto';

  // Estados del Modal de Pago
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentRef, setPaymentRef] = useState('');
  const [bankName, setBankName] = useState('');
  const [processingPayment, setProcessingPayment] = useState(false);

  // Estados de Tarjeta de Crédito Interactiva
  const [cardState, setCardState] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: '',
    focus: '',
  });

  const handleCardInputChange = (evt) => {
    const { name, value } = evt.target;
    setCardState((prev) => ({ ...prev, [name]: value }));
  };

  const handleCardInputFocus = (evt) => {
    setCardState((prev) => ({ ...prev, focus: evt.target.name }));
  };

  const canSubmit = () => {
    if (!paymentMethod) return false;
    if (processingPayment) return false;

    if (paymentMethod === 'tarjeta') {
      return cardState.number.length >= 15 && cardState.name.length > 3 && cardState.expiry.length >= 4 && cardState.cvc.length >= 3;
    }
    if (paymentMethod === 'pago_movil') {
      return paymentRef.length > 3;
    }
    if (paymentMethod === 'transferencia') {
      return paymentRef.length > 3 && bankName.length > 2;
    }
    return true; // Efectivo
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('access_token');
      const headers = { Authorization: `Bearer ${token}` };

      const [invRes, quoteRes] = await Promise.all([
        axios.get('http://localhost:8000/api/v1/workshop/invoices/', { headers }),
        axios.get('http://localhost:8000/api/v1/workshop/quotes/', { headers })
      ]);

      setInvoices(invRes.data);
      setQuotes(quoteRes.data.filter(q => q.status === 'approved'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const generateInvoice = async (quote) => {
    if (!window.confirm(`¿Generar factura legal para Cotización #${quote.id}?`)) return;
    try {
      const token = localStorage.getItem('access_token');
      const payload = {
        code: `FACT-${Math.floor(Math.random() * 100000)}`,
        quote: quote.id,
        client: quote.client,
        subtotal: quote.total,
        tax_rate: 16.00,
      };
      await axios.post('http://localhost:8000/api/v1/workshop/invoices/', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) {
      alert("Error al generar la factura. Puede que ya exista una factura para esta cotización.");
    }
  };

  const handlePrint = () => {
    if (!selectedInvoice) return;

    const element = document.getElementById('printable-invoice');

    // Aplicamos una clase temporal para forzar los colores de impresión sin clonar el nodo
    // (clonar nodos fuera de pantalla causa PDFs corruptos en algunos navegadores)
    element.classList.add('pdf-export-mode');

    const opt = {
      margin: 10,
      filename: `Factura_${selectedInvoice.code}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      element.classList.remove('pdf-export-mode');
    }).catch(err => {
      console.error("Error generating PDF:", err);
      element.classList.remove('pdf-export-mode');
    });
  };

  const handlePaymentSubmit = async () => {
    if (!paymentMethod) return;
    setProcessingPayment(true);

    // Generar referencia simulada si es tarjeta
    const finalRef = paymentMethod === 'tarjeta' ? `****${cardState.number.slice(-4)}` : paymentRef;

    try {
      const token = localStorage.getItem('access_token');
      await axios.patch(`http://localhost:8000/api/v1/workshop/invoices/${selectedInvoice.id}/`, {
        is_paid: true,
        payment_method: paymentMethod,
        payment_reference: finalRef
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setIsPaymentModalOpen(false);
      setPaymentMethod('');
      setPaymentRef('');
      setBankName('');
      setCardState({ number: '', expiry: '', cvc: '', name: '', focus: '' });
      fetchData(); // Recargar facturas
      setSelectedInvoice({ ...selectedInvoice, is_paid: true, payment_method: paymentMethod, payment_reference: finalRef });
    } catch (err) {
      console.error(err);
      alert('Error procesando pago');
    } finally {
      setProcessingPayment(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      <header className="page-header no-print">
        <div>
          <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText /> Módulo de Facturación
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Convierte cotizaciones aprobadas en facturas legales imprimibles</p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 2fr', gap: '2rem' }}>

        {/* Left Column: Generador de Facturas */}
        <div className="dashboard-card no-print" style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px rgba(0,0,0,0.2)' }}>
          <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem' }}>Generar Nueva Factura</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Selecciona una cotización previamente aprobada por el cliente.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
            {quotes.length === 0 && <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No hay cotizaciones aprobadas pendientes.</span>}
            {quotes.map(q => (
              <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-main)', padding: '1rem', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Cotización #{q.id}</div>
                  <div style={{ fontSize: '0.85rem', color: '#10b981' }}>Total: Bs. {q.total}</div>
                </div>
                <button onClick={() => generateInvoice(q)} className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>Facturar</button>
              </div>
            ))}
          </div>

          <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem', marginTop: '3rem' }}>Historial de Facturas</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {invoices.length === 0 && <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>El historial está vacío.</span>}
            {invoices.map(inv => (
              <div key={inv.id} onClick={() => setSelectedInvoice(inv)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-main)', padding: '1rem', borderRadius: '8px', cursor: 'pointer', borderLeft: selectedInvoice?.id === inv.id ? '4px solid #a855f7' : '4px solid transparent', transition: 'all 0.2s' }}>
                <div>
                  <div style={{ fontWeight: 'bold', color: 'var(--text-main)' }}>{inv.code}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{inv.issue_date}</div>
                </div>
                <div style={{ fontWeight: 'bold' }}>Bs. {inv.total}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Previsualización de Factura (Aesthetic Glassmorphism) */}
        <div style={{ position: 'relative' }}>
          {selectedInvoice ? (
            <div className="invoice-container" style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '3rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>

              {/* Controls */}
              <div className="no-print" style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', display: 'flex', gap: '1rem' }}>
                {!selectedInvoice.is_paid && (
                  <button onClick={() => setIsPaymentModalOpen(true)} className="btn-primary hover-lift" style={{ background: 'linear-gradient(45deg, #10b981, #059669)', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer', color: 'white', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
                    <BadgeDollarSign size={18} /> Procesar Pago
                  </button>
                )}
                <button onClick={handlePrint} className="btn-primary hover-lift" style={{ background: 'linear-gradient(45deg, #a855f7, #6366f1)', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer', color: 'white' }}>
                  <Download size={18} /> Descargar PDF
                </button>
              </div>

              {/* Factura Render */}
              <div id="printable-invoice" style={{ color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid rgba(255,255,255,0.2)', paddingBottom: '2rem', marginBottom: '2rem' }}>
                  <div>
                    <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>FACTURA COMERCIAL</h3>
                    <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>{companyName}</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>NIT: 1029384756012</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <h2 style={{ fontSize: '1.5rem', margin: 0, color: '#a855f7' }}>#{selectedInvoice.code}</h2>
                    <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>Fecha: {selectedInvoice.issue_date}</p>
                    {selectedInvoice.is_paid ? (
                      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end', marginTop: '0.5rem' }}>
                        <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '0.3rem 0.8rem', borderRadius: '4px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <CheckCircle size={16} /> PAGADO
                        </span>
                        {selectedInvoice.payment_method && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem', textTransform: 'uppercase' }}>
                            Vía {selectedInvoice.payment_method} {selectedInvoice.payment_reference ? `(Ref: ${selectedInvoice.payment_reference})` : ''}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span style={{ display: 'inline-block', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', padding: '0.3rem 0.8rem', borderRadius: '4px', marginTop: '0.5rem', fontWeight: 'bold' }}>PENDIENTE</span>
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: '3rem' }}>
                  <h4 style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Facturar a:</h4>
                  <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedInvoice.client_name} {selectedInvoice.client_last_name}</p>
                  {selectedInvoice.repair_order_code && (
                    <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)' }}>Ref. Reparación: {selectedInvoice.repair_order_code}</p>
                  )}
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Descripción de la Cotización asociada</th>
                      <th style={{ padding: '1rem', textAlign: 'right', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Total (Monto)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '1.5rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Servicios y repuestos facturados amparados bajo la cotización {selectedInvoice.quote}</td>
                      <td style={{ padding: '1.5rem 1rem', textAlign: 'right', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Bs. {selectedInvoice.subtotal}</td>
                    </tr>
                  </tbody>
                </table>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{ width: '300px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                      <span>Subtotal:</span>
                      <span>Bs. {selectedInvoice.subtotal}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-muted)' }}>
                      <span>IVA ({selectedInvoice.tax_rate}%):</span>
                      <span>Bs. {selectedInvoice.tax_amount}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid rgba(255,255,255,0.2)', paddingTop: '1rem', fontWeight: 'bold', fontSize: '1.5rem', color: 'white' }}>
                      <span>TOTAL:</span>
                      <span>Bs. {selectedInvoice.total}</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <p>Gracias por confiar en {companyName}.</p>
                  <p>Este documento es una representación impresa de un CFDI válido y auditable.</p>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '16px', padding: '3rem' }}>
              <FileText size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>Selecciona o Genera una factura para previsualizarla aquí.</p>
            </div>
          )}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media print {
          /* General resets classes to be hidden on print */
          .sidebar, aside, .chatbot-container, .no-print {
             display: none !important;
          }
          
          /* Un-restrict layout grids that might force the print view to be slim */
          .dashboard-layout {
             display: block !important;
             grid-template-columns: 1fr !important;
          }
          .dashboard-content {
             margin: 0 !important;
             padding: 0 !important;
             width: 100% !important;
          }
          div[style*="grid-template-columns"] {
             display: block !important;
          }

          /* Force white background, black text */
          body, html, #root {
             background: white !important;
             color: black !important;
          }
          
          * {
             color: black !important;
             background: transparent !important;
             box-shadow: none !important;
             text-shadow: none !important;
             border-color: #000 !important;
          }

          /* Optimize the invoice itself */
          .invoice-container {
             width: 100% !important;
             max-width: 100% !important;
             margin: 0 !important;
             padding: 0 !important;
             border: none !important;
          }
          .invoice-container table th, 
          .invoice-container table td {
            border-bottom: 1px solid #000 !important;
          }
          /* Animacion del laser del scanner QR */
          @keyframes scanLaser {
             0% { top: 0; }
             50% { top: 160px; }
             100% { top: 0; }
          }
          .qr-laser {
             position: absolute;
             left: 0;
             right: 0;
             height: 3px;
             background: rgba(16, 185, 129, 0.8);
             box-shadow: 0 0 15px #10b981;
             animation: scanLaser 2s infinite linear;
             z-index: 10;
          }
        }
      `}} />

      {/* PAYMENT MODAL (Framer Motion) */}
      <AnimatePresence>
        {isPaymentModalOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card"
              style={{ width: '500px', maxWidth: '90%', position: 'relative' }}
            >
              <button onClick={() => setIsPaymentModalOpen(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', boxShadow: 'none' }}>
                <X size={24} />
              </button>

              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <BadgeDollarSign color="var(--primary-color)" /> Procesar Pago
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Selecciona el método de pago para la Factura {selectedInvoice?.code}</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { id: 'efectivo', icon: <Coins size={28} />, label: 'Efectivo' },
                  { id: 'tarjeta', icon: <CreditCardIcon size={28} />, label: 'Punto de Venta' },
                  { id: 'transferencia', icon: <Landmark size={28} />, label: 'Transferencia' },
                  { id: 'pago_movil', icon: <Smartphone size={28} />, label: 'Pago Móvil' }
                ].map(method => (
                  <div
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    style={{
                      padding: '1.5rem',
                      borderRadius: '12px',
                      border: `2px solid ${paymentMethod === method.id ? 'var(--primary-color)' : 'var(--border-color)'}`,
                      background: paymentMethod === method.id ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-main)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.75rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ color: paymentMethod === method.id ? 'var(--primary-color)' : 'var(--text-muted)' }}>
                      {method.icon}
                    </div>
                    <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{method.label}</span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {paymentMethod === 'efectivo' && (
                  <motion.div
                    key="efectivo"
                    initial={{ opacity: 0, height: 0, scale: 0.8 }}
                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.8 }}
                    style={{ overflow: 'hidden', marginBottom: '1.5rem', textAlign: 'center', position: 'relative' }}
                  >
                    <div style={{ padding: '2rem', background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.2) 0%, transparent 70%)', borderRadius: '16px' }}>
                      <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        style={{ display: 'inline-block', color: '#10b981', marginBottom: '1rem' }}
                      >
                        <Coins size={64} />
                      </motion.div>
                      <h3 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Monto a Recibir</h3>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', bounce: 0.6 }}
                        style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', textShadow: '0 0 20px rgba(16, 185, 129, 0.6)' }}
                      >
                        Bs. {selectedInvoice?.total}
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {paymentMethod === 'tarjeta' && (
                  <motion.div
                    key="tarjeta"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
                  >
                    <div style={{ marginBottom: '1rem', transform: 'scale(0.9)' }}>
                      <Cards
                        number={cardState.number}
                        expiry={cardState.expiry}
                        cvc={cardState.cvc}
                        name={cardState.name}
                        focused={cardState.focus}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                      <input type="tel" name="number" placeholder="Número de Tarjeta" value={cardState.number} onChange={handleCardInputChange} onFocus={handleCardInputFocus} maxLength="16" style={{ margin: 0 }} />
                      <input type="text" name="name" placeholder="Nombre en Tarjeta" value={cardState.name} onChange={handleCardInputChange} onFocus={handleCardInputFocus} style={{ margin: 0 }} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <input type="tel" name="expiry" placeholder="MM/YY" value={cardState.expiry} onChange={handleCardInputChange} onFocus={handleCardInputFocus} maxLength="4" style={{ margin: 0 }} />
                        <input type="tel" name="cvc" placeholder="CVC" value={cardState.cvc} onChange={handleCardInputChange} onFocus={handleCardInputFocus} maxLength="4" style={{ margin: 0 }} />
                      </div>
                    </div>
                  </motion.div>
                )}

                {paymentMethod === 'pago_movil' && (
                  <motion.div
                    key="pago_movil"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ overflow: 'hidden', marginBottom: '1.5rem', textAlign: 'center' }}
                  >
                    <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1rem', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=Monto+Exacto:+Bs.+${selectedInvoice?.total || 0}`}
                        alt="QR Code Pago Movil"
                        width={160}
                        height={160}
                        style={{ display: 'block' }}
                      />
                      {/* Animación Láser CSS */}
                      <div className="qr-laser" />
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Escanea el código QR para enviar exactamente <strong>Bs. {selectedInvoice?.total}</strong></p>
                    <input type="text" value={paymentRef} onChange={(e) => setPaymentRef(e.target.value)} placeholder="Nro. de Referencia (Ej. 9821)" style={{ margin: 0 }} />
                  </motion.div>
                )}

                {paymentMethod === 'transferencia' && (
                  <motion.div
                    key="transferencia"
                    initial={{ opacity: 0, height: 0, x: -20 }}
                    animate={{ opacity: 1, height: 'auto', x: 0 }}
                    exit={{ opacity: 0, height: 0, x: 20 }}
                    style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
                  >
                    {/* Componente Voucher Digital */}
                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '1rem', position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)', color: '#0f172a' }}>
                      {/* Borde dentado de recibo */}
                      <div style={{ position: 'absolute', top: -5, left: 0, right: 0, height: '10px', backgroundImage: 'radial-gradient(circle at 10px 0, transparent 10px, #f8fafc 11px)', backgroundSize: '20px 20px', backgroundRepeat: 'repeat-x' }} />

                      <div style={{ textAlign: 'center', borderBottom: '2px dashed #cbd5e1', paddingBottom: '1rem', marginBottom: '1rem' }}>
                        <div>
                          <img src="https://media3.giphy.com/media/l41lN3OziHn3gWfkk/giphy.gif" alt="Logo" style={{ width: '60px', borderRadius: '50%' }} />
                          <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.2rem', fontWeight: 'bold' }}>{companyName}</p>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>Cuenta Provincial: 0108-0000-00-0000000000</p>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem', fontSize: '0.9rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#64748b' }}>Monto Facturado:</span>
                          <strong>Bs. {selectedInvoice?.total}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b' }}>Banco Origen:</span>
                          <span style={{ fontWeight: 'bold', borderBottom: '1px solid #cbd5e1', paddingBottom: '2px', minWidth: '100px', textAlign: 'right' }}>{bankName || '...'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b' }}>Nro. Referencia:</span>
                          <span style={{ fontWeight: 'bold', borderBottom: '1px solid #cbd5e1', paddingBottom: '2px', minWidth: '100px', textAlign: 'right' }}>{paymentRef || '...'}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input type="text" value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="Ej. Banesco, Mercantil" style={{ margin: 0, flex: 1 }} />
                      <input type="text" value={paymentRef} onChange={(e) => setPaymentRef(e.target.value)} placeholder="Referencia" style={{ margin: 0, flex: 1 }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={handlePaymentSubmit}
                disabled={!canSubmit()}
                className="btn-primary"
                style={{ width: '100%', padding: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', opacity: (!canSubmit()) ? 0.5 : 1, transition: 'all 0.3s' }}
              >
                {processingPayment ? 'Procesando...' : (
                  <><CheckCircle size={20} /> Confirmar Pago por Bs. {selectedInvoice?.total}</>
                )}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
