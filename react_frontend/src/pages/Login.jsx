import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X, Activity, Clock, MessageCircle, MapPin, CheckCircle2, Wrench, FileText, Printer, CalendarClock, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Environment, Sparkles } from '@react-three/drei';
import { FullMotorcycle } from './MotoView3D';

const KANBAN_COLUMNS = [
  { id: 'pending', label: 'Pendiente', color: '#eab308' },
  { id: 'diagnosing', label: 'Diagnosticando', color: '#a855f7' },
  { id: 'waiting_parts', label: 'Repuestos', color: '#ef4444' },
  { id: 'in_process', label: 'En Proceso', color: '#3b82f6' },
  { id: 'finished', label: 'Finalizado', color: '#22c55e' },
  { id: 'delivered', label: 'Entregado', color: '#059669' }
];

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorStatus, setErrorStatus] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const companyName = localStorage.getItem('company_name') || 'Chicken Moto ERP';

  // Tracking Portal State
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorStatus('');
    try {
      const response = await axios.post('http://localhost:8000/api/v1/auth/login/', {
        username: username,
        password: password
      });
      const token = response.data.access;
      localStorage.setItem('access_token', token);
      localStorage.setItem('user_role', response.data.role);
      navigate('/dashboard'); // Redirect a Dashboard
    } catch (error) {
      setErrorStatus('Credenciales inválidas. Verifica tu usuario y contraseña.');
    }
  };

  const handleTrackOrder = async (codeToTrack = trackingCode) => {
    // If it's an event (from a button click), codeToTrack will be an object. We fallback to state.
    const finalCode = typeof codeToTrack === 'string' ? codeToTrack : trackingCode;
    if (!finalCode.trim()) { setTrackingError('Ingresa un código válido'); return; }
    setTrackingLoading(true); setTrackingError('');
    try {
      const resp = await axios.get(`http://localhost:8000/api/v1/public/track-order/?code=${encodeURIComponent(finalCode.trim())}`);
      setTrackingResult(resp.data);
    } catch(err) {
      setTrackingError(err.response?.data?.error || 'No se pudo conectar con el satélite de rastreo.');
    } finally {
      setTrackingLoading(false);
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const trackParam = searchParams.get('track');
    if (trackParam) {
      setIsTrackingOpen(true);
      setTrackingCode(trackParam);
      handleTrackOrder(trackParam);
    }
  }, [location.search]);

  return (
    <div className="auth-container" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Animated Neon Background */}
      <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle at center, var(--primary-glow) 0%, transparent 40%)', opacity: 0.3, animation: 'rotate 20s linear infinite', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: '20%', right: '-20%', width: '100%', height: '100%', background: 'radial-gradient(circle at center, var(--secondary-glow) 0%, transparent 40%)', opacity: 0.2, animation: 'rotate 30s linear infinite reverse', zIndex: 0 }} />
      <style>
        {`
          @keyframes rotate { 
            0% { transform: rotate(0deg); } 
            100% { transform: rotate(360deg); } 
          }
        `}
      </style>

      <motion.div 
        className="glass-card" 
        style={{ width: '400px', maxWidth: '90%', zIndex: 1 }}
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Shield size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{companyName}</h2>
          <p style={{ color: 'var(--text-muted)' }}>Ingresa tus credenciales para continuar</p>
        </div>

        <form onSubmit={handleLogin}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>
              Usuario
            </label>
            <input 
              type="text" 
              placeholder="tu@correo.com" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-muted)' }}>
              Contraseña
            </label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
            Ingresar al Sistema
          </button>
          
          {errorStatus && (
            <div style={{ marginTop: '1rem', color: '#ef4444', textAlign: 'center', fontWeight: '600', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
              {errorStatus}
            </div>
          )}
        </form>
        
        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
           <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>¿Eres cliente del taller?</p>
           <button 
             onClick={() => { setIsTrackingOpen(true); setTrackingResult(null); setTrackingError(''); setTrackingCode(''); }}
             style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)', width: '100%', padding: '0.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s' }}
           >
              <Activity size={20} /> Rastrear mi Motocicleta
           </button>
        </div>
      </motion.div>

      {/* Public Tracking Modal */}
      <AnimatePresence>
      {isTrackingOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="modal-overlay" 
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(15px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
        >
           <style>
             {`
               @keyframes satPulse {
                 0% { transform: scale(1.3); box-shadow: 0 0 15px var(--pulse-color); }
                 50% { transform: scale(1.45); box-shadow: 0 0 35px var(--pulse-color), 0 0 10px var(--pulse-color) inset; }
                 100% { transform: scale(1.3); box-shadow: 0 0 15px var(--pulse-color); }
               }
             `}
           </style>
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             exit={{ scale: 0.8, opacity: 0 }}
             transition={{ type: "spring", bounce: 0.5 }}
             style={{ width: '100%', maxWidth: '700px', maxHeight: '90vh', overflowY: 'auto', background: 'var(--surface-color)', backdropFilter: 'blur(25px)', borderRadius: '24px', border: '1px solid var(--border-color)', boxShadow: '0 25px 80px rgba(0,0,0,0.8), 0 0 40px var(--primary-glow)' }}
           >
              
              <div style={{ padding: '1.5rem 2rem', background: 'rgba(15, 23, 42, 0.6)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.3rem', color: '#fff' }}>
                    <Search color="var(--primary-color)" /> Rastreo de Progreso de Órdenes
                 </h2>
                 <button onClick={() => setIsTrackingOpen(false)} style={{ cursor: 'pointer', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', border: 'none', color: '#fff', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <X size={20} />
                 </button>
              </div>

              <div style={{ padding: '2rem' }}>
                 {!trackingResult ? (
                   <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Escribe el código de orden que se te entregó en caja para rastrear el progreso en vivo.</p>
                      <div style={{ display: 'flex', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
                         <input 
                           type="text" 
                           placeholder="Ej. ORD-003" 
                           value={trackingCode}
                           onChange={(e) => setTrackingCode(e.target.value)}
                           style={{ flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid var(--primary-color)', background: 'var(--bg-main)', color: 'var(--text-main)', fontSize: '1.1rem', textAlign: 'center', textTransform: 'uppercase' }}
                           onKeyDown={(e) => { if (e.key === 'Enter') handleTrackOrder(); }}
                         />
                         <button onClick={handleTrackOrder} disabled={trackingLoading} className="btn-primary" style={{ padding: '1rem 2rem', borderRadius: '12px', fontSize: '1rem' }}>
                            {trackingLoading ? '...' : 'Buscar'}
                         </button>
                      </div>
                      {trackingError && <p style={{ color: '#ef4444', marginTop: '1.5rem', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '8px', display: 'inline-block' }}>{trackingError}</p>}
                   </div>
                 ) : (
                   <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      {/* Radar/3D Section */}
                      <div style={{ position: 'relative', height: '350px', background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.1) 0%, transparent 70%)', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.2)', overflow: 'hidden' }}>
                         <style>
                           {`
                             @keyframes radarScan {
                               0% { transform: rotate(0deg); }
                               100% { transform: rotate(360deg); }
                             }
                           `}
                         </style>
                         <div style={{ position: 'absolute', top: '50%', left: '50%', width: '200%', height: '200%', background: 'conic-gradient(from 0deg, transparent 70%, rgba(16, 185, 129, 0.4) 100%)', transformOrigin: '0 0', animation: 'radarScan 4s linear infinite', zIndex: 0, pointerEvents: 'none' }} />
                         
                         {/* 3D Canvas */}
                         <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
                           <Canvas camera={{ position: [4, 2, 4], fov: 45 }}>
                             <ambientLight intensity={0.5} />
                             <pointLight position={[10, 10, 10]} intensity={1.5} color="#10b981" />
                             <Environment preset="night" />
                             <Sparkles count={50} scale={10} size={2} speed={0.4} opacity={0.5} color="#10b981" />
                             <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
                               <FullMotorcycle scale={0.7} position={[0, -0.5, 0]} isStandalone={true} />
                             </Float>
                             <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
                           </Canvas>
                         </div>

                         {/* Overlay Info */}
                         <div style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 2, background: 'rgba(0,0,0,0.6)', padding: '0.5rem 1rem', borderRadius: '12px', backdropFilter: 'blur(5px)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                            <span style={{ color: '#10b981', fontWeight: 'bold', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={16}/> RASTREO EN VIVO</span>
                         </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        {/* Detalle Orden */}
                        <div className="printable-section" style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                             <div>
                               <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Orden #{trackingResult.code}</h3>
                               <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Vehículo: {trackingResult.motorcycle_brand} ({trackingResult.motorcycle_plate})</span>
                             </div>
                             <button onClick={() => window.print()} className="no-print" style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} title="Imprimir Comprobante"><Printer size={16}/></button>
                           </div>
                           
                           <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0 0 0.3rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Wrench size={14} color="var(--primary-color)"/> TÉCNICO A CARGO</p>
                             <p style={{ color: 'var(--text-main)', margin: 0, fontWeight: 'bold' }}>{trackingResult.technician_name} <span style={{fontWeight:'normal', fontSize:'0.85rem', color:'var(--text-muted)'}}>({trackingResult.technician_specialty})</span></p>
                           </div>

                           <div style={{ display: 'flex', gap: '1rem' }}>
                             <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                               <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0 0 0.3rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={14}/> INGRESO</p>
                               <p style={{ color: 'var(--text-main)', margin: 0, fontSize: '0.9rem' }}>{new Date(trackingResult.entry_at).toLocaleDateString()}</p>
                             </div>
                             <div style={{ flex: 1, background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                               <p style={{ color: '#10b981', fontSize: '0.85rem', margin: '0 0 0.3rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><CalendarClock size={14}/> ESTIMADO</p>
                               <p style={{ color: '#fff', margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>{trackingResult.estimated_delivery ? new Date(trackingResult.estimated_delivery).toLocaleDateString() : 'Pendiente'}</p>
                             </div>
                           </div>
                           
                           {trackingResult.quote_total && (
                              <div style={{ background: 'linear-gradient(45deg, rgba(168, 85, 247, 0.1), rgba(99, 102, 241, 0.1))', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                 <span style={{ color: '#a855f7', fontWeight: 'bold', fontSize: '0.85rem' }}>COTIZACIÓN APROBADA</span>
                                 <span style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>${trackingResult.quote_total}</span>
                              </div>
                           )}

                           <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FileText size={14}/> DETALLE / DIAGNÓSTICO</p>
                              <p style={{ color: 'var(--text-main)', margin: 0, fontSize: '0.9rem', lineHeight: '1.4' }}>{trackingResult.technical_report || trackingResult.problem_description}</p>
                           </div>

                           <div style={{ flex: 1 }} />
                           
                           {/* WhatsApp Button */}
                           <button 
                             onClick={() => {
                               const msg = encodeURIComponent(`Hola, quisiera consultar sobre mi motocicleta (Orden ${trackingResult.code}, Placa: ${trackingResult.motorcycle_plate}).`);
                               window.open(`https://wa.me/?text=${msg}`, '_blank');
                             }}
                             style={{ width: '100%', padding: '0.8rem', background: 'rgba(37, 211, 102, 0.1)', color: '#25D366', border: '1px solid #25D366', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s' }}
                           >
                             <MessageCircle size={18} /> Contactar al Taller
                           </button>
                        </div>
                        
                        {/* Timeline */}
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' }}>
                           <h4 style={{ margin: '0 0 1rem 0', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18}/> Historial de Estado</h4>
                           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
                             <div style={{ position: 'absolute', left: '11px', top: '5px', bottom: '5px', width: '2px', background: 'var(--border-color)', zIndex: 0 }}></div>
                             {KANBAN_COLUMNS.map((col, idx) => {
                               const currentIndex = KANBAN_COLUMNS.findIndex(c => c.id === trackingResult.status);
                               const isCompleted = idx <= currentIndex;
                               const isActive = idx === currentIndex;
                               if (!isCompleted) return null; // Solo mostrar hasta el actual
                               return (
                                 <div key={col.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', zIndex: 1, position: 'relative' }}>
                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: isActive ? col.color : 'var(--bg-secondary)', border: `2px solid ${col.color}`, display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0, boxShadow: isActive ? `0 0 10px ${col.color}` : 'none' }}>
                                      {isActive ? <div style={{width:'8px', height:'8px', background:'#fff', borderRadius:'50%'}}></div> : <CheckCircle2 size={14} color={col.color} />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                      <div style={{ color: isActive ? '#fff' : 'var(--text-main)', fontWeight: isActive ? 'bold' : 'normal', fontSize: '0.95rem' }}>{col.label}</div>
                                      {idx === 0 && <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Ingreso: {new Date(trackingResult.entry_at).toLocaleDateString()}</div>}
                                      {isActive && <div style={{ color: col.color, fontSize: '0.8rem', marginTop: '0.2rem' }}>Estado Actual</div>}
                                    </div>
                                 </div>
                               )
                             })}
                           </div>
                        </div>
                      </div>

                      {trackingResult.evidence_video && (
                         <div className="animate-fade-in" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', background: '#000', marginTop: '0.5rem' }}>
                           <h4 style={{ margin: 0, padding: '0.75rem', background: 'rgba(255,255,255,0.05)', color: '#fff', textAlign: 'center', fontSize: '0.9rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                             Evidencia del Taller
                           </h4>
                           {trackingResult.evidence_video.match(/\.(mp4|webm|ogg)$/i) ? (
                              <video controls src={trackingResult.evidence_video} style={{ width: '100%', maxHeight: '400px', display: 'block', margin: '0 auto' }} />
                           ) : (
                              <img src={trackingResult.evidence_video} alt="Evidencia" style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                           )}
                         </div>
                      )}

                      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <button onClick={() => setTrackingResult(null)} style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-muted)', padding: '0.75rem 2rem', borderRadius: '12px', cursor: 'pointer' }}>Realizar otra consulta</button>
                      </div>
                   </div>
                 )}
              </div>

           </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
