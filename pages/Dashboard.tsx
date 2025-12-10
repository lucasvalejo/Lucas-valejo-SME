import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ProjectStatus } from '../types';
import { Users, School, AlertCircle } from 'lucide-react';
import { EducationalProjectIcon } from '../components/EducationalProjectIcon';

const StatCard = ({ title, value, icon: Icon, gradient, subtext, customIcon }: any) => (
  <div className="group relative bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none dark:border dark:border-slate-700 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
    {/* Background Gradient Blob */}
    <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 blur-xl ${gradient}`}></div>
    
    <div className="relative z-10 flex justify-between items-start">
        <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight">{value}</h3>
            {subtext && <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 font-medium">{subtext}</p>}
        </div>
        <div className={`p-3.5 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform`}>
            {customIcon ? customIcon : <Icon size={24} />}
        </div>
    </div>
  </div>
);

export const Dashboard = () => {
  const { projects, staff, vacancies } = useApp();

  const totalVacancies = vacancies.reduce((acc, v) => acc + v.totalSlots, 0);
  const totalFilled = vacancies.reduce((acc, v) => acc + v.filledSlots, 0);
  const availableSlots = totalVacancies - totalFilled;
  const occupancyRate = totalVacancies > 0 ? Math.round((totalFilled / totalVacancies) * 100) : 0;
  
  // Calculate Active Schools
  const activeSchools = [...new Set(vacancies.map(v => v.schoolName))].length;

  const projectStats = [
    { name: 'Planejado', value: projects.filter(p => p.status === ProjectStatus.PLANNED).length, color: '#94a3b8' },
    { name: 'Em Andamento', value: projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length, color: '#6366f1' },
    { name: 'Concluído', value: projects.filter(p => p.status === ProjectStatus.COMPLETED).length, color: '#10b981' },
  ];

  // Prepare chart data - Aggregate by school and take Top 10 with most available slots
  const allSchoolsData = vacancies.reduce((acc: any, curr) => {
    const existing = acc.find((item: any) => item.name === curr.schoolName);
    const available = curr.totalSlots - curr.filledSlots;
    if (existing) {
      existing.Vagas += available;
    } else {
      acc.push({ name: curr.schoolName, Vagas: available });
    }
    return acc;
  }, []);

  // Sort by vacancies desc and take top 10
  const topSchoolsData = allSchoolsData
    .sort((a: any, b: any) => b.Vagas - a.Vagas)
    .slice(0, 8);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Visão Geral</h2>
          <p className="text-slate-500 dark:text-slate-400">Métricas e acompanhamento em tempo real</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total de Projetos" 
          value={projects.length} 
          customIcon={<EducationalProjectIcon size={28} className="text-white" />}
          gradient="from-indigo-500 to-indigo-600"
          subtext={`${projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length} ativos agora`}
        />
        <StatCard 
          title="Servidores" 
          value={staff.length} 
          icon={Users} 
          gradient="from-emerald-400 to-emerald-600"
          subtext="Profissionais cadastrados"
        />
        <StatCard 
          title="Vagas Disponíveis" 
          value={availableSlots} 
          icon={School} 
          gradient="from-amber-400 to-orange-500"
          subtext={`${occupancyRate}% de ocupação total`}
        />
        <StatCard 
          title="Escolas Ativas" 
          value={activeSchools} 
          icon={AlertCircle} 
          gradient="from-blue-400 to-cyan-500"
          subtext="Unidades monitoradas"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Status Chart */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-8">Status dos Projetos</h3>
          <div className="flex-1 min-h-[300px] w-full relative" style={{ minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={6}
                >
                  {projectStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} className="drop-shadow-lg" />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    itemStyle={{ color: '#475569' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <span className="block text-3xl font-bold text-slate-800 dark:text-white">{projects.length}</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Total</span>
                </div>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-6">
            {projectStats.map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 font-medium">
                <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: s.color }} />
                {s.name} <span className="text-slate-400 ml-1">({s.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vacancies Chart */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Top Escolas com Vagas</h3>
            <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-md">8 de {activeSchools}</span>
          </div>
          <div className="flex-1 min-h-[300px] w-full" style={{ minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topSchoolsData} layout="vertical" margin={{ left: 0, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis type="number" hide />
                <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={140} 
                    tick={{fontSize: 11, fill: '#64748b'}} 
                    axisLine={false}
                    tickLine={false}
                />
                <Tooltip 
                    cursor={{fill: '#f8fafc', opacity: 0.1}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                />
                <Bar 
                    dataKey="Vagas" 
                    fill="#f59e0b" 
                    radius={[0, 6, 6, 0]} 
                    barSize={20}
                    className="drop-shadow-sm"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};