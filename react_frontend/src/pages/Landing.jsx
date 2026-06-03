import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, Wrench, BarChart, ChevronRight, Smartphone, Package, Search } from 'lucide-react';
import '../index.css';

export default function Landing() {
  const navigate = useNavigate();
  const companyName = localStorage.getItem('company_name') || 'Chicken Moto ERP';

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const features = [
    {
      icon: <Search size={32} />,
      title: "Rastreo de Clientes",
      description: "Tus clientes pueden consultar el estado de sus motos y cotizaciones en tiempo real mediante un ticket con código QR.",
      color: "#3b82f6" // Blue
    },
    {
      icon: <Wrench size={32} />,
      title: "Taller Mecánico Kanban",
      description: "Gestiona las reparaciones como un profesional con un tablero Kanban visual, drag-and-drop y control de técnicos.",
      color: "#a855f7" // Purple
    },
    {
      icon: <Package size={32} />,
      title: "Punto de Venta Integrado",
      description: "Vende repuestos e insumos directamente por mostrador con descuento automático de inventario.",
      color: "#10b981" // Green
    },
    {
      icon: <BarChart size={32} />,
      title: "Analítica y Reportes",
      description: "Mide el rendimiento de tu negocio, alerta de stock crítico y visualiza ingresos con gráficos dinámicos.",
      color: "#f59e0b" // Orange
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', overflowX: 'hidden', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 5%', backgroundColor: 'var(--surface-color)', backdropFilter: 'blur(10px)', position: 'fixed', width: '100%', top: 0, zIndex: 100, borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img src="https://media3.giphy.com/media/l41lN3OziHn3gWfkk/giphy.gif" alt="Logo" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--primary-color)' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>{companyName}</span>
        </div>
        <div>
          <button 
            onClick={() => navigate('/login')}
            style={{ padding: '0.6rem 1.5rem', background: 'linear-gradient(135deg, var(--primary-color), #059669)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 15px var(--primary-glow)' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Acceder al Sistema
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ position: 'relative', paddingTop: '180px', paddingBottom: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', px: '5%', zIndex: 10 }}>
        
        {/* Background glow effects */}
        <div style={{ position: 'absolute', top: '10%', left: '20%', width: '300px', height: '300px', background: 'var(--primary-glow)', filter: 'blur(100px)', borderRadius: '50%', zIndex: -1 }} />
        <div style={{ position: 'absolute', top: '30%', right: '20%', width: '400px', height: '400px', background: 'var(--secondary-glow)', filter: 'blur(120px)', borderRadius: '50%', zIndex: -1 }} />

        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '2rem', color: '#94a3b8', fontSize: '0.9rem' }}>
            <Zap size={16} color="var(--primary-color)" />
            <span>La nueva generación en gestión de talleres</span>
          </div>
          
          <h1 style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem', maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
            El Sistema Definitivo para tu <span style={{ background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Taller de Motos</span>
          </h1>
          
          <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
            Controla tu inventario, organiza las reparaciones con tableros Kanban, emite facturas y permite a tus clientes rastrear su moto desde su celular.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              onClick={() => navigate('/login')}
              style={{ padding: '1rem 2rem', background: 'white', color: '#0f172a', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s', boxShadow: '0 10px 25px rgba(255,255,255,0.1)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 15px 30px rgba(255,255,255,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(255,255,255,0.1)'; }}
            >
              Comenzar Ahora <ChevronRight size={20} />
            </button>
            <button 
              style={{ padding: '1rem 2rem', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              Ver Demo <Smartphone size={20} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 5%', backgroundColor: 'var(--bg-main)', position: 'relative' }}>
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          style={{ maxWidth: '1200px', margin: '0 auto' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Todo lo que necesitas, en un solo lugar</h2>
            <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Olvídate de las hojas de cálculo y los papeles perdidos.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {features.map((feat, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeIn}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '16px', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
              >
                <div style={{ background: `${feat.color}20`, color: feat.color, width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{feat.title}</h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.5 }}>{feat.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 5%', borderTop: '1px solid var(--glass-border)', backgroundColor: 'var(--surface-color)', textAlign: 'center', backdropFilter: 'blur(10px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Shield size={24} color="var(--primary-color)" />
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{companyName}</span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>© 2026 Proyecto Universitario. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
