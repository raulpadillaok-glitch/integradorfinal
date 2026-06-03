import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ChatBot from '../components/ChatBot';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout() {
  const location = useLocation();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        <AnimatePresence mode="wait">
          <motion.div 
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="dashboard-container"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <ChatBot />
    </div>
  );
}
