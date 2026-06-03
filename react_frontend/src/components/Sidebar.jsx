import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Home, Package, Wrench, Users, Settings, LogOut, FileText, Printer, BarChart2, Box, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const MotionNavLink = motion(NavLink);

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [logo, setLogo] = useState(localStorage.getItem('company_logo') || 'https://media3.giphy.com/media/l41lN3OziHn3gWfkk/giphy.gif');
  const companyName = localStorage.getItem('company_name') || 'Chicken Moto ERP';

  useEffect(() => {
    const handleLogoChange = () => setLogo(localStorage.getItem('company_logo') || 'https://media3.giphy.com/media/l41lN3OziHn3gWfkk/giphy.gif');
    window.addEventListener('logoChanged', handleLogoChange);
    return () => window.removeEventListener('logoChanged', handleLogoChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    navigate('/login');
  };

  const role = localStorage.getItem('user_role') || 'client';

  const navItems = [
    { to: '/dashboard', icon: <Home size={20} />, label: 'Inicio', roles: ['admin', 'technician', 'client'] },
    { to: '/dashboard/inventory', icon: <Package size={20} />, label: 'Inventario', roles: ['admin', 'technician'] },
    { to: '/dashboard/workshop', icon: <Wrench size={20} />, label: 'Taller', roles: ['admin', 'technician'] },
    { to: '/dashboard/viewer3d', icon: <Box size={20} />, label: 'Visor 3D', roles: ['admin', 'technician'] },
    { to: '/dashboard/quotes', icon: <FileText size={20} />, label: 'Cotizaciones', roles: ['admin'] },
    { to: '/dashboard/pos', icon: <Package size={20} />, label: 'Punto de Venta', roles: ['admin', 'technician'] },
    { to: '/dashboard/billing', icon: <Printer size={20} />, label: 'Facturación', roles: ['admin'] },
    { to: '/dashboard/reports', icon: <BarChart2 size={20} />, label: 'Reportes M.', roles: ['admin'] },
    { to: '/dashboard/clients', icon: <Users size={20} />, label: 'Clientes', roles: ['admin'] },
    { to: '/dashboard/settings', icon: <Settings size={20} />, label: 'Configuración', roles: ['admin'] },
  ];

  const visibleItems = navItems.filter(item => item.roles.includes(role));

  return (
    <aside className="sidebar">
      <div className="sidebar-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        {(logo.startsWith('data:video') || logo.endsWith('.mp4') || logo.endsWith('.webm')) ? (
           <video src={logo} autoPlay loop muted style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '0.5rem', border: '2px solid var(--primary-color)', boxShadow: '0 0 15px var(--primary-color)' }} />
        ) : (
           <img src={logo} alt="Logo" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '0.5rem', border: '2px solid var(--primary-color)', boxShadow: '0 0 15px var(--primary-color)' }} />
        )}
        <h2 style={{ fontSize: '1.25rem', margin: 0, textShadow: '0 0 5px var(--primary-glow)' }}>{companyName}</h2>
      </div>
      
      <nav className="sidebar-nav">
        {visibleItems.map((item) => (
          <MotionNavLink 
            key={item.to} 
            to={item.to} 
            end={item.to === '/dashboard'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            whileHover={{ x: 5, backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            style={{ position: 'relative', overflow: 'hidden' }}
          >
            {item.icon}
            <span style={{ zIndex: 1 }}>{item.label}</span>
          </MotionNavLink>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <motion.button 
          className="logout-btn" 
          onClick={toggleTheme}
          whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-main)' }}
          whileTap={{ scale: 0.95 }}
          style={{ justifyContent: 'flex-start', color: 'var(--text-muted)' }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={theme}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}</span>
            </motion.div>
          </AnimatePresence>
        </motion.button>
        
        <motion.button 
          className="logout-btn" 
          onClick={handleLogout}
          whileHover={{ x: 5, backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
          whileTap={{ scale: 0.95 }}
        >
          <LogOut size={20} />
          <span>Cerrar Sesión</span>
        </motion.button>
      </div>
    </aside>
  );
}
