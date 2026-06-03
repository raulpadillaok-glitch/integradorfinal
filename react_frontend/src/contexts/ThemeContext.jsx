import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [colorScheme, setColorScheme] = useState(() => {
    return localStorage.getItem('colorScheme') || 'emerald';
  });

  const palettes = {
    emerald: { id: 'emerald', name: 'Original (Esmeralda / Púrpura)', theory: 'Complementario Suave', primary: '#10b981', secondary: '#a855f7', glowP: 'rgba(16, 185, 129, 0.4)', glowS: 'rgba(168, 85, 247, 0.4)' },
    complementary: { id: 'complementary', name: 'Fuego y Hielo (Naranja / Azul)', theory: 'Complementario Directo', primary: '#ea580c', secondary: '#0284c7', glowP: 'rgba(234, 88, 12, 0.4)', glowS: 'rgba(2, 132, 199, 0.4)' },
    analogous: { id: 'analogous', name: 'Atardecer (Rojo / Naranja)', theory: 'Análogo Cálido', primary: '#ef4444', secondary: '#f59e0b', glowP: 'rgba(239, 68, 68, 0.4)', glowS: 'rgba(245, 158, 11, 0.4)' },
    triadic: { id: 'triadic', name: 'Cyberpunk (Rosa / Cian)', theory: 'Triádico Vibrante', primary: '#ec4899', secondary: '#06b6d4', glowP: 'rgba(236, 72, 153, 0.4)', glowS: 'rgba(6, 182, 212, 0.4)' },
    monochromatic: { id: 'monochromatic', name: 'Océano (Azul Eléctrico / Zafiro)', theory: 'Monocromático', primary: '#3b82f6', secondary: '#1e3a8a', glowP: 'rgba(59, 130, 246, 0.4)', glowS: 'rgba(30, 58, 138, 0.4)' }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const palette = palettes[colorScheme] || palettes.emerald;
    document.documentElement.style.setProperty('--primary-color', palette.primary);
    document.documentElement.style.setProperty('--secondary-color', palette.secondary);
    document.documentElement.style.setProperty('--primary-glow', palette.glowP);
    document.documentElement.style.setProperty('--secondary-glow', palette.glowS);
    localStorage.setItem('colorScheme', colorScheme);
  }, [colorScheme, theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colorScheme, setColorScheme, palettes }}>
      {children}
    </ThemeContext.Provider>
  );
};
