
import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { Type, Sun, Minus, Plus, Eye, Accessibility } from 'lucide-react';

export const AccessibilityMenu = () => {
  const { 
    fontSize, increaseFont, decreaseFont, resetFont, 
    toggleHighContrast, highContrast,
    toggleReadingGuide, readingGuide 
  } = useAccessibility();
  
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-1/2 right-0 -translate-y-1/2 z-40 flex items-start">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-indigo-600 text-white p-3 rounded-l-xl shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center"
        title="Menu de Acessibilidade"
      >
        <Accessibility size={24} />
      </button>

      {/* Panel */}
      <div className={`bg-white dark:bg-slate-800 shadow-2xl border-l border-y border-slate-200 dark:border-slate-700 rounded-l-2xl p-4 w-48 transition-all duration-300 transform origin-right ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 w-0 p-0 overflow-hidden'}`}>
        <h4 className="font-bold text-slate-800 dark:text-white mb-4 text-sm uppercase tracking-wide">Acessibilidade</h4>
        
        <div className="space-y-4">
            {/* Font Size */}
            <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-semibold">Tamanho da Fonte ({fontSize}%)</p>
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                    <button onClick={decreaseFont} className="flex-1 p-2 hover:bg-white dark:hover:bg-slate-600 rounded shadow-sm transition-colors text-slate-700 dark:text-slate-200">
                        <Minus size={16} />
                    </button>
                    <button onClick={resetFont} className="px-2 text-xs font-bold text-slate-500" title="Resetar">
                        <Type size={14} />
                    </button>
                    <button onClick={increaseFont} className="flex-1 p-2 hover:bg-white dark:hover:bg-slate-600 rounded shadow-sm transition-colors text-slate-700 dark:text-slate-200">
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            <hr className="border-slate-100 dark:border-slate-700"/>

            {/* High Contrast */}
            <button 
                onClick={toggleHighContrast}
                className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors text-sm font-medium ${highContrast ? 'bg-yellow-400 text-black' : 'hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'}`}
            >
                <Sun size={18} />
                Alto Contraste
            </button>

            {/* Reading Guide */}
            <button 
                onClick={toggleReadingGuide}
                className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors text-sm font-medium ${readingGuide ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300' : 'hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'}`}
            >
                <Eye size={18} />
                Guia de Leitura
            </button>
        </div>
      </div>
    </div>
  );
};
