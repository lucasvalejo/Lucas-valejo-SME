
import React from 'react';
import { User, ChevronDown } from 'lucide-react';

// Simplified Tree Structure Component
const TreeLevel = ({ items }: { items: any[] }) => (
    <div className="flex flex-wrap justify-center gap-12 relative">
        {/* Connector Line Top */}
        <div className="absolute -top-8 left-0 right-0 h-px bg-slate-300 dark:bg-slate-600 mx-auto w-[calc(100%-200px)] hidden md:block"></div>
        
        {items.map((item, idx) => (
             <div key={idx} className="flex flex-col items-center relative">
                 <div className="h-8 w-px bg-slate-300 dark:bg-slate-600 absolute -top-8 hidden md:block"></div>
                 <div className={`p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm w-48 text-center hover:shadow-md transition-all`}>
                     <p className="text-[10px] uppercase font-bold text-indigo-500 mb-1">{item.role}</p>
                     <p className="text-sm font-semibold text-slate-800 dark:text-white">{item.name}</p>
                 </div>
                 {item.subs && (
                     <div className="flex flex-col items-center">
                         <ChevronDown className="text-slate-300" />
                         <div className="flex gap-4 mt-2">
                             {item.subs.map((sub: any, sIdx: number) => (
                                 <div key={sIdx} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-xs text-slate-500">
                                     {sub}
                                 </div>
                             ))}
                         </div>
                     </div>
                 )}
             </div>
        ))}
    </div>
);

export const Organogram = () => {
  return (
    <div className="space-y-12">
        <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Organograma Geral</h2>
            <p className="text-slate-500 dark:text-slate-400">Estrutura administrativa da Secretaria de Educação</p>
        </div>

        <div className="overflow-x-auto pb-20 custom-scrollbar flex justify-center">
            <div className="min-w-[800px] flex flex-col items-center space-y-8">
                
                {/* Level 1: Secretary */}
                <div className="relative z-20">
                    <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-xl shadow-indigo-500/30 text-center w-64 border-4 border-white/20">
                        <p className="text-xs font-bold uppercase tracking-widest text-indigo-100 mb-2">Secretário de Educação</p>
                        <h3 className="text-xl font-bold">Dr. Carlos Mendes</h3>
                    </div>
                </div>

                {/* Connector */}
                <div className="h-12 w-px bg-slate-300 dark:bg-slate-600"></div>

                {/* Level 2: Directors */}
                <TreeLevel items={[
                    { role: "Dir. Pedagógica", name: "Ana Paula Souza", subs: ["Coord. Fund I", "Coord. Fund II"] },
                    { role: "Dir. Administrativa", name: "Roberto Alves", subs: ["RH", "Financeiro"] },
                    { role: "Dir. de Projetos", name: "Mariana Lima", subs: ["Inovação", "Eventos"] },
                    { role: "Dir. de Infraestrutura", name: "Paulo Cesar", subs: ["Obras", "Manutenção"] }
                ]} />

            </div>
        </div>
    </div>
  );
};
