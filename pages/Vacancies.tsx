import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Filter, Edit2, CheckCircle, BrainCircuit, X } from 'lucide-react';
import { analyzeVacancyData } from '../services/geminiService';

export const Vacancies = () => {
  const { vacancies, updateVacancy } = useApp();
  const [filterText, setFilterText] = useState('');
  const [editModeId, setEditModeId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const filtered = vacancies.filter(v => 
    v.schoolName.toLowerCase().includes(filterText.toLowerCase()) ||
    v.grade.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleEditClick = (id: string, currentTotal: number) => {
    setEditModeId(id);
    setEditValue(currentTotal);
  };

  const handleSaveClick = (id: string) => {
    const vacancy = vacancies.find(v => v.id === id);
    if (vacancy) {
        updateVacancy({ ...vacancy, totalSlots: editValue });
    }
    setEditModeId(null);
  };

  const handleAnalyze = async () => {
      setAnalyzing(true);
      const summary = filtered.slice(0, 10).map(v => 
        `${v.schoolName} (${v.grade}): ${v.filledSlots} ocupadas de ${v.totalSlots} vagas.`
      ).join('\n');
      
      const result = await analyzeVacancyData(summary);
      setAiAnalysis(result);
      setAnalyzing(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Controle de Vagas</h2>
           <p className="text-slate-500 dark:text-slate-400 mt-1">Gestão inteligente de oferta e demanda</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={handleAnalyze}
             disabled={analyzing}
             className="group relative px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl shadow-lg shadow-amber-500/30 flex items-center gap-2 hover:from-amber-400 hover:to-orange-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-95"
           >
             <BrainCircuit size={18} className={analyzing ? 'animate-pulse' : ''} />
             <span className="font-semibold">{analyzing ? 'Analisando dados...' : 'Análise Inteligente'}</span>
             <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
           </button>
        </div>
      </div>

      {aiAnalysis && (
        <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800 p-6 rounded-2xl shadow-sm text-amber-900 dark:text-amber-100 animate-in fade-in slide-in-from-top-4 duration-500">
            <button onClick={() => setAiAnalysis('')} className="absolute top-4 right-4 text-amber-400 hover:text-amber-600"><X size={18}/></button>
            <h4 className="font-bold text-lg flex items-center gap-2 mb-3"><BrainCircuit size={20}/> Sugestão do Assistente</h4>
            <div className="whitespace-pre-wrap leading-relaxed opacity-90">{aiAnalysis}</div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-2">
        <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
                type="text" 
                placeholder="Filtrar por nome da escola ou série..." 
                className="w-full pl-12 pr-4 py-3 bg-transparent outline-none text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
            />
        </div>
        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700"></div>
        <button className="p-3 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl transition-colors">
            <Filter size={20} />
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Escola</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Série/Turma</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Turno</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Capacidade</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Ações</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filtered.map(vacancy => {
                    const percent = Math.round((vacancy.filledSlots / vacancy.totalSlots) * 100);
                    const isEditing = editModeId === vacancy.id;
                    const isFull = percent >= 100;

                    return (
                        <tr key={vacancy.id} className="group hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors">
                            <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">{vacancy.schoolName}</td>
                            <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{vacancy.grade}</td>
                            <td className="px-6 py-4 text-sm">
                                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                                    {vacancy.shift}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex-1 h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full w-32 overflow-hidden shadow-inner">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-500 ${isFull ? 'bg-red-500' : 'bg-gradient-to-r from-emerald-400 to-emerald-500'}`} 
                                            style={{ width: `${Math.min(percent, 100)}%` }}
                                        />
                                    </div>
                                    <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 min-w-[60px]">
                                        {isEditing ? (
                                            <input 
                                                autoFocus
                                                type="number" 
                                                className="w-16 border border-indigo-300 rounded px-1 text-center outline-none focus:ring-2 focus:ring-indigo-500"
                                                value={editValue}
                                                onChange={(e) => setEditValue(Number(e.target.value))}
                                            />
                                        ) : (
                                            `${vacancy.filledSlots} / ${vacancy.totalSlots}`
                                        )}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                {isEditing ? (
                                    <button onClick={() => handleSaveClick(vacancy.id)} className="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 p-2 rounded-lg hover:scale-110 transition-transform">
                                        <CheckCircle size={18} />
                                    </button>
                                ) : (
                                    <button onClick={() => handleEditClick(vacancy.id, vacancy.totalSlots)} className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors opacity-0 group-hover:opacity-100">
                                        <Edit2 size={16} />
                                    </button>
                                )}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
        {filtered.length === 0 && (
            <div className="p-12 text-center text-slate-500 dark:text-slate-400 flex flex-col items-center">
                <Search size={48} className="text-slate-200 dark:text-slate-700 mb-4" />
                <p>Nenhuma vaga encontrada.</p>
            </div>
        )}
      </div>
    </div>
  );
};