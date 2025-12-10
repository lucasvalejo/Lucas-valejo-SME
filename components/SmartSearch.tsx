
import React, { useState, useEffect } from 'react';
import { X, Search, Sparkles, ArrowRight, Loader } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { querySystemData } from '../services/geminiService';

interface SmartSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SmartSearch: React.FC<SmartSearchProps> = ({ isOpen, onClose }) => {
  const { projects, staff, vacancies, teachers } = useApp();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'find' | 'ask'>('find');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
        setQuery('');
        setAiResponse('');
        setMode('find');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Local Search Logic
  const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  const filteredStaff = staff.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
  const filteredTeachers = teachers.filter(t => t.name.toLowerCase().includes(query.toLowerCase()));
  const filteredVacancies = vacancies.filter(v => v.schoolName.toLowerCase().includes(query.toLowerCase()));

  const handleAskAi = async () => {
    if (!query) return;
    setLoading(true);
    
    // Serialize context
    const contextData = JSON.stringify({
        projects: projects.map(p => ({ nome: p.name, status: p.status, publico: p.targetAudience })),
        staff: staff.map(s => ({ nome: s.name, cargo: s.role, escola: s.assignment })),
        teachers: teachers.map(t => ({ nome: t.name, idade: t.age, materia: t.subject })),
        vacancies: vacancies.map(v => ({ escola: v.schoolName, serie: v.grade, vagasTotais: v.totalSlots, vagasOcupadas: v.filledSlots }))
    });

    const answer = await querySystemData(query, contextData);
    setAiResponse(answer);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden transform transition-all scale-100 flex flex-col max-h-[70vh]">
        
        {/* Header / Input */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-3">
            {mode === 'find' ? <Search className="text-slate-400" /> : <Sparkles className="text-indigo-500" />}
            <input 
                autoFocus
                type="text" 
                placeholder={mode === 'find' ? "Busca rápida (ex: Maria, Matemática)..." : "Pergunte à IA (ex: Média de idade dos professores?)..."}
                className="flex-1 bg-transparent outline-none text-lg text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && mode === 'ask') handleAskAi();
                }}
            />
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X size={20} />
            </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-700">
            <button 
                onClick={() => setMode('find')}
                className={`flex-1 py-2 text-sm font-medium transition-colors ${mode === 'find' ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
                Busca Rápida
            </button>
            <button 
                onClick={() => setMode('ask')}
                className={`flex-1 py-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${mode === 'ask' ? 'text-fuchsia-600 bg-fuchsia-50 dark:bg-fuchsia-900/20 dark:text-fuchsia-400' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
                <Sparkles size={14} /> Perguntar à IA
            </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 custom-scrollbar min-h-[300px]">
            {mode === 'find' && (
                <div className="space-y-6">
                    {filteredProjects.length === 0 && filteredStaff.length === 0 && filteredVacancies.length === 0 && filteredTeachers.length === 0 && (
                        <div className="text-center text-slate-400 py-10">
                            Comece a digitar para encontrar registros...
                        </div>
                    )}

                    {filteredTeachers.length > 0 && (
                         <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Quadro Docente</h4>
                            <div className="space-y-2">
                                {filteredTeachers.map(t => (
                                    <div key={t.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors cursor-pointer border border-slate-100 dark:border-slate-700">
                                        <div className="font-medium text-slate-800 dark:text-slate-200">{t.name}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{t.subject} • {t.age} anos</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {filteredProjects.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Projetos</h4>
                            <div className="space-y-2">
                                {filteredProjects.map(p => (
                                    <div key={p.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors cursor-pointer border border-slate-100 dark:border-slate-700">
                                        <div className="font-medium text-slate-800 dark:text-slate-200">{p.name}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{p.status}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {filteredStaff.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Administrativo</h4>
                            <div className="space-y-2">
                                {filteredStaff.map(s => (
                                    <div key={s.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors cursor-pointer border border-slate-100 dark:border-slate-700">
                                        <div className="font-medium text-slate-800 dark:text-slate-200">{s.name}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{s.role} • {s.assignment}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {filteredVacancies.length > 0 && (
                        <div>
                             <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Escolas / Vagas</h4>
                             <div className="space-y-2">
                                {filteredVacancies.map(v => (
                                    <div key={v.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-amber-50 dark:hover:bg-amber-900/30 transition-colors cursor-pointer border border-slate-100 dark:border-slate-700">
                                        <div className="font-medium text-slate-800 dark:text-slate-200">{v.schoolName}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{v.grade} • {v.totalSlots - v.filledSlots} vagas disponíveis</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {mode === 'ask' && (
                <div className="h-full flex flex-col">
                    {!aiResponse && !loading && (
                        <div className="flex flex-col items-center justify-center h-full text-center py-10 opacity-60">
                            <Sparkles size={48} className="text-fuchsia-300 mb-4" />
                            <p className="text-slate-500 dark:text-slate-400 max-w-xs">
                                Faça perguntas sobre o sistema, como "Qual professor está no CMEI Girassol?" ou "Quantos projetos estão planejados?"
                            </p>
                            <button 
                                onClick={handleAskAi}
                                disabled={!query}
                                className="mt-6 px-6 py-2 bg-fuchsia-600 text-white rounded-full shadow-lg shadow-fuchsia-500/30 hover:shadow-fuchsia-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                Perguntar <ArrowRight size={16} />
                            </button>
                        </div>
                    )}

                    {loading && (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader className="animate-spin text-fuchsia-600 mb-2" size={32} />
                            <p className="text-sm text-slate-500 dark:text-slate-400">Analisando dados do sistema...</p>
                        </div>
                    )}

                    {aiResponse && (
                        <div className="bg-fuchsia-50 dark:bg-fuchsia-900/20 p-6 rounded-xl border border-fuchsia-100 dark:border-fuchsia-800 text-slate-800 dark:text-slate-200 leading-relaxed shadow-sm">
                            <h4 className="font-bold text-fuchsia-700 dark:text-fuchsia-400 mb-2 flex items-center gap-2">
                                <Sparkles size={16}/> Resposta IA
                            </h4>
                            {aiResponse}
                            
                            <div className="mt-6 text-right">
                                <button onClick={() => { setAiResponse(''); setQuery(''); }} className="text-xs text-slate-400 hover:text-slate-600 underline">
                                    Nova Pergunta
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
