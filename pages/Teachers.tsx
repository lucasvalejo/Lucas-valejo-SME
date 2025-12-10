
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, BookOpen, User } from 'lucide-react';

export const Teachers = () => {
  const { teachers } = useApp();
  const [filterText, setFilterText] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');

  const subjects = [...new Set(teachers.map(t => t.subject))].sort();

  const filtered = teachers.filter(t => {
      const matchesText = t.name.toLowerCase().includes(filterText.toLowerCase());
      const matchesSubject = subjectFilter ? t.subject === subjectFilter : true;
      return matchesText && matchesSubject;
  });

  const getSubjectColor = (subject: string) => {
      const colors: any = {
          'Matemática': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
          'Português': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
          'História': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
          'Geografia': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
          'Ciências': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
          'Artes': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
          'Educação Física': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
      };
      return colors[subject] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Quadro Docente</h2>
          <p className="text-slate-500 dark:text-slate-400">Total de {teachers.length} professores registrados</p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center gap-2">
        <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
                type="text" 
                placeholder="Buscar professor por nome..." 
                className="w-full pl-12 pr-4 py-3 bg-transparent outline-none text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
            />
        </div>
        <div className="w-full md:w-64 px-2">
            <select 
                className="w-full p-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl outline-none text-slate-700 dark:text-slate-200"
                value={subjectFilter}
                onChange={e => setSubjectFilter(e.target.value)}
            >
                <option value="">Todas as Matérias</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filtered.map(teacher => (
              <div key={teacher.id} className="group relative bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-3xl font-bold text-slate-400 dark:text-slate-500 shadow-inner group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 group-hover:text-indigo-500 transition-colors">
                          {teacher.name.charAt(0)}
                      </div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-lg leading-tight mb-1">{teacher.name}</h3>
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm mb-3">
                          <User size={14} />
                          <span>{teacher.age} anos</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getSubjectColor(teacher.subject)}`}>
                          {teacher.subject}
                      </span>
                  </div>
              </div>
          ))}
      </div>
      
      {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <BookOpen size={48} className="mb-4 opacity-50" />
              <p>Nenhum professor encontrado com os filtros atuais.</p>
          </div>
      )}
    </div>
  );
};
