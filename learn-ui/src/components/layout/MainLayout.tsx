import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import NeonButton from '../NeonButton';
import GlitchText from '../GlitchText';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { fontStyle } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Analytics for navigation
  const handleNavClick = (path: string) => {
    console.log(`[Analytics] Navigation click: ${path} | Timestamp: ${new Date().toISOString()}`);
    // In a real app, this would send data to a backend endpoint
  };

  const navItems = [
    { key: 'nav.dashboard', path: '/dashboard' },
    { key: 'nav.courses', path: '/courses' },
    { key: 'nav.users', path: '/users' },
    { key: 'nav.settings', path: '/settings' },
  ];

  return (
    <div className={`min-h-screen bg-cyber-dark text-white flex overflow-hidden grid-bg font-${fontStyle}`}>
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className="w-64 glass-panel border-r border-gray-800 z-20 flex flex-col fixed md:relative h-full"
      >
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold tracking-wider text-neon-cyan">
            <GlitchText text="NEXUS" />
          </h2>
          <p className="text-xs text-gray-500 mt-1">{t('header.operator')}</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => handleNavClick(item.path)}
              className={({ isActive }) => `
                block p-3 rounded cursor-pointer transition-colors font-mono text-sm tracking-widest border-l-2 
                ${isActive 
                  ? 'bg-white/10 border-neon-cyan text-neon-cyan' 
                  : 'border-transparent hover:bg-white/5 hover:border-neon-cyan hover:text-neon-cyan'}
              `}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <NeonButton variant="pink" onClick={handleLogout} className="w-full text-sm">
            {t('nav.terminate')}
          </NeonButton>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-y-auto h-screen">
        {/* Header */}
        <header className="h-16 glass-panel border-b border-gray-800 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center">
             <button 
               onClick={() => setSidebarOpen(!sidebarOpen)}
               className="md:hidden text-neon-cyan mr-4"
             >
               ☰
             </button>
             <div className="h-2 w-2 rounded-full bg-neon-green animate-pulse mr-2"></div>
             <span className="text-xs font-mono text-gray-400">{t('header.status')}</span>
          </div>
          <div className="font-mono text-sm text-neon-pink">
            {new Date().toLocaleDateString()}
          </div>
        </header>

        <div className="px-6 py-2 border-b border-gray-800 bg-black/40 text-[11px] text-gray-300 font-mono tracking-wide">
          {t('notice.personal_use_only')}
        </div>

        {/* Page Content */}
        <div className="p-6 md:p-10">
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
