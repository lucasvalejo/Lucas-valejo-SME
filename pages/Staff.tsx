import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Staff } from '../types';
import { Plus, Trash2, Edit, Search, X, Briefcase, GraduationCap } from 'lucide-react';

export const StaffPage = () => {
  const { staff, addStaff, deleteStaff, updateStaff } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const initialForm: Partial<Staff> = {
      name: '', matricula: '', role: '', education: '', assignment: '', functions: []
  };
  const [formData, setFormData] = useState<Partial<Staff>>(initialForm);

  const filteredStaff = staff.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.matricula.includes(searchTerm)
  );

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(formData.id) {
          updateStaff(formData as Staff);
      } else {
          addStaff({ ...formData, id: Date.now().toString(), functions: ['Docência'] } as Staff); // Default function for demo
      }
      setIsModalOpen(false);
      setFormData(initialForm);
  };

  const handleEdit = (s: Staff) => {
      setFormData(s);
      setIsModalOpen(true);
  }

  return (
    <div>
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Gestão de Servidores</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Administre o quadro de pessoal</p>
            </div>
            <button 
                onClick={() => { setFormData(initialForm); setIsModalOpen(true); }}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white px-5 py-3 rounded-xl shadow-lg shadow-emerald-500/30 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
            >
                <Plus size={20} /> <span className="font-semibold">Novo Servidor</span>
            </button>
        </div>

        <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 mb-8 max-w-2xl">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Buscar por nome ou matrícula..." 
                    className="w-full pl-12 pr-4 py-2.5 bg-transparent outline-none text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStaff.map(person => (
                <div key={person.id} className="group bg-white dark:bg-slate-800 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] dark:shadow-none border border-slate-100 dark:border-slate-700 p-6 flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900 dark:to-blue-900 flex items-center justify-center text-indigo-700 dark:text-indigo-300 text-xl font-bold shadow-inner">
                                {person.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 dark:text-white text-lg leading-tight">{person.name}</h3>
                                <p className="text-xs font-mono text-slate-400 dark:text-slate-500 mt-1">MAT: {person.matricula}</p>
                            </div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(person)} className="p-2 text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors">
                                <Edit size={16} />
                            </button>
                            <button onClick={() => deleteStaff(person.id)} className="p-2 text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400 flex-1">
                        <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700/50">
                            <Briefcase size={16} className="text-indigo-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase text-slate-400 font-bold">Cargo</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-200">{person.role}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700/50">
                            <GraduationCap size={16} className="text-emerald-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase text-slate-400 font-bold">Formação</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[180px]">{person.education}</span>
                            </div>
                        </div>
                        <div className="px-2 pt-1">
                            <span className="text-slate-400 text-xs">Lotação:</span>
                            <p className="text-slate-800 dark:text-white font-medium">{person.assignment}</p>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap gap-2">
                        {person.functions.map((f, i) => (
                            <span key={i} className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-[10px] rounded-md uppercase font-bold tracking-wider border border-indigo-100 dark:border-indigo-800">
                                {f}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>

        {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-700 transform scale-100">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">{formData.id ? 'Editar Servidor' : 'Novo Servidor'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                 <div className="col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Nome Completo</label>
                    <input 
                      type="text" required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Matrícula</label>
                    <input 
                      type="text" required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                      value={formData.matricula} onChange={e => setFormData({...formData, matricula: e.target.value})}
                    />
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Cargo</label>
                    <input 
                      type="text" required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                      value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Lotação (Escola)</label>
                    <input 
                      type="text" required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                      value={formData.assignment} onChange={e => setFormData({...formData, assignment: e.target.value})}
                    />
                 </div>
              </div>

              <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Formação Acadêmica</label>
                  <input 
                    type="text" required
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                    value={formData.education} onChange={e => setFormData({...formData, education: e.target.value})}
                  />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 mt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-500/30">Salvar Servidor</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};