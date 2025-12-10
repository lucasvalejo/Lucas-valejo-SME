
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, GraduationCap, School, Moon, Sun, Monitor, Search, BookOpen, GitGraph, LogOut, Minus, Plus, Type, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { SmartSearch } from './SmartSearch';
import { JoaoAssistant } from './RosaAssistant';

const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
        isActive 
          ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/30 scale-105' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 hover:shadow-md'
      }`
    }
  >
    <Icon size={20} className="relative z-10" />
    <span className="font-medium relative z-10">{label}</span>
    {/* Hover Glow Effect */}
    <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
  </NavLink>
);

export const Layout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { theme, setTheme } = useTheme();
  const { logout, user } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Accessibility Hooks
  const { 
    increaseFont, decreaseFont, 
    toggleHighContrast, highContrast,
    toggleReadingGuide, readingGuide 
  } = useAccessibility();

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden font-sans transition-colors duration-500 relative">
      
      {/* Background Ambient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30 dark:opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/30 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-400/30 blur-[100px] rounded-full" />
      </div>

      <SmartSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      {/* João Assistant (Voice) */}
      <JoaoAssistant />

      {/* Sidebar - Glassmorphism */}
      <aside className="w-72 relative z-20 flex flex-col border-r border-white/20 dark:border-slate-800/50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-2xl">
        <div className="p-8">
          <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400 mb-2">
            <div className="bg-gradient-to-br from-indigo-500 to-violet-600 text-white p-2.5 rounded-xl shadow-lg shadow-indigo-500/30">
                <School size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">EduGestão</h1>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium ml-1">Sistema Integrado 4.0</p>
        </div>
        
        <nav className="flex-1 px-6 space-y-1.5 overflow-y-auto custom-scrollbar">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
          
          {/* Embedded Accessibility Controls (Placed right after Dashboard) */}
          <div className="mx-2 mb-4 mt-2 p-3 bg-indigo-50/50 dark:bg-slate-800/40 rounded-xl border border-indigo-100/50 dark:border-slate-700/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-2">
                 <span className="text-[10px] uppercase font-bold text-indigo-500 tracking-wider flex items-center gap-1">Acessibilidade</span>
              </div>
              <div className="flex gap-2">
                 {/* Font Control */}
                 <div className="flex items-center bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 p-1 flex-1 justify-between shadow-sm">
                    <button onClick={decreaseFont} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors" title="Diminuir Fonte"><Minus size={14}/></button>
                    <Type size={12} className="text-slate-400"/>
                    <button onClick={increaseFont} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors" title="Aumentar Fonte"><Plus size={14}/></button>
                 </div>
                 {/* Contrast Toggle */}
                 <button 
                    onClick={toggleHighContrast} 
                    className={`p-2 rounded-lg border shadow-sm transition-all ${highContrast ? 'bg-amber-400 border-amber-500 text-amber-900 scale-105' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'}`} 
                    title="Alto Contraste"
                 >
                    <Sun size={16}/>
                 </button>
                 {/* Reading Guide Toggle */}
                 <button 
                    onClick={toggleReadingGuide} 
                    className={`p-2 rounded-lg border shadow-sm transition-all ${readingGuide ? 'bg-indigo-500 border-indigo-600 text-white scale-105' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-indigo-500'}`} 
                    title="Guia de Leitura"
                 >
                    <Eye size={16}/>
                 </button>
              </div>
          </div>

          <NavItem to="/organogram" icon={GitGraph} label="Organograma" />
          <div className="pt-2 pb-1">
             <p className="px-4 text-[10px] font-bold uppercase text-slate-400 tracking-wider">Gestão</p>
          </div>
          <NavItem to="/projects" icon={GraduationCap} label="Projetos" />
          <NavItem to="/vacancies" icon={School} label="Vagas" />
          <div className="pt-2 pb-1">
             <p className="px-4 text-[10px] font-bold uppercase text-slate-400 tracking-wider">Pessoas</p>
          </div>
          <NavItem to="/staff" icon={Users} label="Servidores" />
          <NavItem to="/teachers" icon={BookOpen} label="Quadro Docente" />
        </nav>

        <div className="p-6 mt-auto space-y-4">
           {/* Theme Toggle */}
           <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl">
             <button 
                onClick={() => setTheme('light')}
                title="Modo Claro"
                className={`flex-1 flex justify-center p-2 rounded-lg transition-all ${theme === 'light' ? 'bg-white dark:bg-slate-700 shadow-sm text-amber-500' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
             >
               <Sun size={18} />
             </button>
             <button 
                onClick={() => setTheme('system')}
                title="Automático (Sistema)"
                className={`flex-1 flex justify-center p-2 rounded-lg transition-all ${theme === 'system' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-500' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
             >
               <Monitor size={18} />
             </button>
             <button 
                onClick={() => setTheme('dark')}
                title="Modo Escuro"
                className={`flex-1 flex justify-center p-2 rounded-lg transition-all ${theme === 'dark' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-300' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
             >
               <Moon size={18} />
             </button>
           </div>

           {/* Logout Button */}
           <button 
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-red-200 dark:border-red-900/30 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors font-medium text-sm"
           >
              <LogOut size={16} />
              <span>Sair do Sistema</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative z-10 custom-scrollbar">
        <header className="sticky top-0 z-30 px-8 py-5 flex items-center justify-between bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-white/20 dark:border-slate-800/50">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white drop-shadow-sm">Painel Administrativo</h2>
          
          <div className="flex items-center gap-5">
             {/* Search Trigger */}
             <button 
               onClick={() => setIsSearchOpen(true)}
               className="hidden md:flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-xl text-slate-400 text-sm hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors shadow-sm group"
             >
                <Search size={16} className="group-hover:text-indigo-500 transition-colors" />
                <span>Buscar informações...</span>
                <span className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-xs text-slate-500 font-mono">⌘K</span>
             </button>

             <button onClick={() => setIsSearchOpen(true)} className="md:hidden text-slate-600 dark:text-slate-300">
                <Search size={24} />
             </button>

             <div className="flex items-center gap-3">
                 <div className="text-right hidden sm:block">
                     <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{user?.login || 'Admin'}</p>
                     <p className="text-[10px] text-slate-400 uppercase tracking-wide">Gestor</p>
                 </div>
                 <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 p-[2px] shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-105 transition-transform">
                    <div className="h-full w-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-indigo-300 font-bold text-sm">
                        {user?.login?.substring(0,2).toUpperCase() || 'AD'}
                    </div>
                 </div>
             </div>
          </div>
        </header>
        
        <div className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
          {children}
        </div>
      </main>
    </div>
  );
};
