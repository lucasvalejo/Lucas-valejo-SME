import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Project, ProjectStatus } from '../types';
import { Plus, Sparkles, X, Check, User, ChevronDown } from 'lucide-react';
import { generateProjectDescription } from '../services/geminiService';

// Helper Component for the Interactive Status Badge
const StatusBadge = ({ status, onUpdate }: { status: ProjectStatus, onUpdate: (newStatus: ProjectStatus) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getStatusStyles = (s: ProjectStatus) => {
    switch (s) {
      case ProjectStatus.PLANNED: return 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600';
      case ProjectStatus.IN_PROGRESS: return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800';
      case ProjectStatus.COMPLETED: return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800';
      default: return '';
    }
  };

  return (
    <div className="relative">
      {/* Backdrop to close menu when clicking outside */}
      {isOpen && (
        <div className="fixed inset-0 z-10 cursor-default" onClick={() => setIsOpen(false)}></div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`group relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border transition-all hover:brightness-95 active:scale-95 cursor-pointer ${getStatusStyles(status)}`}
        title="Clique para alterar o status"
      >
        {status}
        <ChevronDown size={12} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-600 py-1 z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
           {Object.values(ProjectStatus).map((s) => (
             <button
                key={s}
                onClick={() => { onUpdate(s); setIsOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2 ${s === status ? 'text-indigo-600 dark:text-indigo-400 bg-slate-50 dark:bg-slate-700/50' : 'text-slate-600 dark:text-slate-300'}`}
             >
                <span className={`w-2 h-2 rounded-full ${s === ProjectStatus.COMPLETED ? 'bg-emerald-500' : s === ProjectStatus.IN_PROGRESS ? 'bg-indigo-500' : 'bg-slate-400'}`} />
                {s}
             </button>
           ))}
        </div>
      )}
    </div>
  );
};

export const Projects = () => {
  const { projects, staff, addProject, updateProject } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);

  const [formData, setFormData] = useState<Partial<Project>>({
    name: '',
    description: '',
    targetAudience: '',
    status: ProjectStatus.PLANNED,
    focalPointId: ''
  });

  const handleAiGenerate = async () => {
    if (!formData.name || !formData.targetAudience) {
      alert("Preencha o Nome e o Público-alvo para usar a IA.");
      return;
    }
    setLoadingAi(true);
    const desc = await generateProjectDescription(formData.name, formData.targetAudience);
    setFormData(prev => ({ ...prev, description: desc }));
    setLoadingAi(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.focalPointId) return;

    if (formData.id) {
       updateProject(formData as Project);
    } else {
       addProject({ ...formData, id: Date.now().toString() } as Project);
    }
    setIsModalOpen(false);
    setFormData({ name: '', description: '', targetAudience: '', status: ProjectStatus.PLANNED, focalPointId: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Projetos Educacionais</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Gerencie iniciativas e acompanhe o progresso</p>
        </div>
        <button 
          onClick={() => { setFormData({ status: ProjectStatus.PLANNED }); setIsModalOpen(true); }}
          className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white px-5 py-3 rounded-xl shadow-lg shadow-indigo-500/30 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
        >
          <Plus size={20} /> <span className="font-semibold">Novo Projeto</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => {
            const focal = staff.find(s => s.id === project.focalPointId);
            return (
                <div key={project.id} className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className="flex justify-between items-start mb-4">
                        <StatusBadge 
                          status={project.status} 
                          onUpdate={(newStatus) => updateProject({...project, status: newStatus})} 
                        />
                        {project.status === ProjectStatus.IN_PROGRESS && <div className="animate-pulse w-2 h-2 bg-indigo-500 rounded-full"></div>}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">{project.description}</p>
                    
                    <div className="pt-5 border-t border-slate-100 dark:border-slate-700 mt-auto">
                        <div className="flex justify-between items-center text-sm mb-4">
                            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                                <User size={14} /> Público: <span className="text-slate-700 dark:text-slate-300">{project.targetAudience}</span>
                            </span>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-5 bg-slate-50 dark:bg-slate-700/50 p-2 rounded-lg">
                             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900 dark:to-violet-900 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-xs font-black shadow-inner">
                                {focal?.name.charAt(0) || '?'}
                             </div>
                             <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold">Ponto Focal</span>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{focal?.name || 'Não definido'}</span>
                             </div>
                        </div>

                        <div className="flex gap-3">
                             {project.status !== ProjectStatus.COMPLETED && (
                                 <button 
                                    onClick={() => updateProject({...project, status: ProjectStatus.COMPLETED})}
                                    className="flex-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 py-2 rounded-lg text-xs font-bold border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors flex justify-center items-center gap-1"
                                 >
                                    <Check size={14} /> Concluir
                                 </button>
                             )}
                             <button 
                                onClick={() => { setFormData(project); setIsModalOpen(true); }}
                                className="flex-1 bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 py-2 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
                             >
                                Editar Detalhes
                             </button>
                        </div>
                    </div>
                </div>
            )
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-700 transform scale-100 transition-transform">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                {formData.id ? 'Editar Projeto' : 'Novo Projeto'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nome do Projeto</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Feira de Ciências 2024"
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-slate-800 dark:text-white transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Público-Alvo</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Fundamental I"
                      className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white transition-all"
                      value={formData.targetAudience}
                      onChange={e => setFormData({...formData, targetAudience: e.target.value})}
                    />
                  </div>
                   <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
                    <select 
                        className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white transition-all"
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value as ProjectStatus})}
                    >
                        {Object.values(ProjectStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Descrição Estratégica</label>
                    <button 
                        type="button" 
                        onClick={handleAiGenerate}
                        disabled={loadingAi}
                        className="text-xs flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-3 py-1 rounded-full hover:shadow-lg hover:shadow-violet-500/20 disabled:opacity-50 transition-all"
                    >
                        <Sparkles size={12} /> {loadingAi ? 'Gerando...' : 'Gerar com IA'}
                    </button>
                </div>
                <textarea 
                  rows={4}
                  placeholder="Descreva os objetivos e detalhes do projeto..."
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Ponto Focal (Responsável)</label>
                <select 
                    required
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white transition-all"
                    value={formData.focalPointId}
                    onChange={(e) => setFormData({...formData, focalPointId: e.target.value})}
                >
                    <option value="">Selecione um servidor...</option>
                    {staff.map(s => <option key={s.id} value={s.id}>{s.name} - {s.role}</option>)}
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl font-medium transition-colors">Cancelar</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/30 font-semibold transition-all hover:scale-105 active:scale-95">Salvar Projeto</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};