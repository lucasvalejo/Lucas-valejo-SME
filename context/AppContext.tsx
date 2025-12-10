
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project, Staff, Vacancy, ProjectStatus, Teacher } from '../types';

interface AppContextType {
  projects: Project[];
  staff: Staff[];
  teachers: Teacher[];
  vacancies: Vacancy[];
  addProject: (p: Project) => void;
  updateProject: (p: Project) => void;
  addStaff: (s: Staff) => void;
  deleteStaff: (id: string) => void;
  updateStaff: (s: Staff) => void;
  updateVacancy: (v: Vacancy) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// --- DATA GENERATION HELPERS ---

const SCHOOL_NAMES = [
  "Escola Municipal Aprender", "CMEI Girassol", "Escola do Futuro", "Colégio Inovar", "Escola Técnica do Saber",
  "CMEI Pequenos Passos", "Escola Estadual Horizonte", "Centro de Excelência", "Escola Viver", "CMEI Alegria",
  "Escola Municipal Central", "Escola Bairro Norte", "Escola Bairro Sul", "Escola Jardim das Flores", "CMEI Estrelinha",
  "Escola Dom Pedro", "Escola Santos Dumont", "Escola Cora Coralina", "CMEI Sementinha", "Escola Monteiro Lobato",
  "Escola Cecília Meireles", "Escola Vinícius de Moraes", "Escola Paulo Freire", "CMEI Aquarela", "Escola Rui Barbosa",
  "Escola Tiradentes", "Escola Duque de Caxias", "CMEI Arco-Íris", "Escola Olavo Bilac", "Escola Machado de Assis",
  "Escola Castro Alves", "Escola Jorge Amado", "Escola Graciliano Ramos", "CMEI Carrossel", "Escola Clarice Lispector",
  "Escola Érico Veríssimo", "Escola Guimarães Rosa", "Escola Carlos Drummond", "CMEI Pingo de Gente", "Escola Manuel Bandeira",
  "Escola João Cabral", "Escola Rachel de Queiroz", "Escola Ariano Suassuna", "Escola Lygia Fagundes", "CMEI Sol Nascente",
  "Escola Rubem Braga", "Escola Ferreira Gullar", "Escola Adélia Prado", "Escola Mario Quintana", "CMEI Lua de Cristal",
  "Escola Ziraldo", "Escola Ruth Rocha", "Escola Pedro Bandeira", "Escola Ana Maria Machado", "CMEI Cantinho do Saber",
  "Escola Darcy Ribeiro", "Escola Anísio Teixeira", "Escola Florestan Fernandes", "Escola Milton Santos", "CMEI Viva a Vida",
  "Escola Ayrton Senna", "Escola Pelé", "Escola Oscar Niemeyer", "Escola Tarsila do Amaral", "Escola Villa-Lobos"
];

const ROLES = ["Professor", "Diretor", "Coordenador Pedagógico", "Secretário Escolar", "Merendeira", "Auxiliar Administrativo"];
const NAMES_FIRST = ["Ana", "Carlos", "Maria", "João", "Pedro", "Lucas", "Mariana", "Julia", "Fernanda", "Roberto", "Paulo", "Larissa", "Rafael", "Beatriz", "Gustavo", "Felipe", "Amanda", "Bruna", "Thiago", "Camila"];
const NAMES_LAST = ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Barbosa", "Melo", "Nascimento", "Almeida"];
const SUBJECTS = ["Matemática", "Português", "História", "Geografia", "Ciências", "Educação Física", "Artes", "Inglês", "Ensino Religioso", "Biologia", "Física", "Química"];

const generateRandomStaff = (count: number, schools: string[]): Staff[] => {
  return Array.from({ length: count }, (_, i) => {
    const firstName = NAMES_FIRST[Math.floor(Math.random() * NAMES_FIRST.length)];
    const lastName = NAMES_LAST[Math.floor(Math.random() * NAMES_LAST.length)];
    return {
      id: `staff-${i + 1}`,
      name: `${firstName} ${lastName}`,
      matricula: `2024${(1000 + i).toString()}`,
      role: ROLES[Math.floor(Math.random() * ROLES.length)],
      education: i % 3 === 0 ? "Pós-Graduação" : i % 2 === 0 ? "Licenciatura Plena" : "Ensino Médio",
      assignment: schools[Math.floor(Math.random() * schools.length)],
      functions: [i % 5 === 0 ? "Gestão" : "Docência"]
    };
  });
};

const generateRandomTeachers = (count: number): Teacher[] => {
  return Array.from({ length: count }, (_, i) => {
    const firstName = NAMES_FIRST[Math.floor(Math.random() * NAMES_FIRST.length)];
    const lastName = NAMES_LAST[Math.floor(Math.random() * NAMES_LAST.length)];
    return {
      id: `teacher-${i + 1}`,
      name: `${firstName} ${lastName}`,
      age: Math.floor(Math.random() * (65 - 23 + 1)) + 23, // Random age between 23 and 65
      subject: SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)]
    };
  });
};

const generateRandomProjects = (count: number, staff: Staff[]): Project[] => {
  return Array.from({ length: count }, (_, i) => {
    const topic = PROJECT_TOPICS[Math.floor(Math.random() * PROJECT_TOPICS.length)];
    const action = PROJECT_ACTIONS[Math.floor(Math.random() * PROJECT_ACTIONS.length)];
    const statusKeys = Object.values(ProjectStatus);
    const randomStaff = staff[Math.floor(Math.random() * staff.length)];

    return {
      id: `proj-${i + 1}`,
      name: `${topic} ${action}`,
      description: `Projeto focado no desenvolvimento de ${topic.toLowerCase()} visando a melhoria do aprendizado e engajamento dos alunos ${action.toLowerCase()}.`,
      targetAudience: i % 2 === 0 ? "Fundamental I" : "Fundamental II",
      status: statusKeys[Math.floor(Math.random() * statusKeys.length)],
      focalPointId: randomStaff.id
    };
  });
};

const generateRandomVacancies = (schools: string[]): Vacancy[] => {
  let vacancies: Vacancy[] = [];
  
  schools.forEach((school, i) => {
    const grades = ["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"];
    const shifts = ['Matutino', 'Vespertino', 'Integral'] as const;
    const numClasses = Math.floor(Math.random() * 3) + 1;

    for(let j=0; j<numClasses; j++) {
       const totalSlots = 30;
       let filledSlots = Math.floor(Math.random() * 15) + 15;
       if (Math.random() > 0.7) filledSlots = 30;

       vacancies.push({
         id: `vac-${i}-${j}`,
         schoolName: school,
         grade: grades[Math.floor(Math.random() * grades.length)],
         shift: shifts[Math.floor(Math.random() * shifts.length)],
         totalSlots,
         filledSlots
       });
    }
  });

  return vacancies;
};

const PROJECT_TOPICS = ["Robótica", "Leitura", "Matemática", "Sustentabilidade", "Artes", "Esportes", "Música", "Inclusão", "Tecnologia", "Línguas"];
const PROJECT_ACTIONS = ["na Escola", "para Todos", "Digital", "Criativa", "no Parque", "Comunitária", "Solidária", "do Futuro", "Avançada", "Integrada"];

// --- PROVIDER ---

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initializeData = <T,>(key: string, generator: () => T[], threshold: number): T[] => {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length >= threshold) {
        return parsed;
      }
    }
    return generator();
  };

  const [staff, setStaff] = useState<Staff[]>(() => 
    initializeData('staff', () => generateRandomStaff(100, SCHOOL_NAMES), 50)
  );

  const [teachers, setTeachers] = useState<Teacher[]>(() => 
    initializeData('teachers', () => generateRandomTeachers(200), 150)
  );

  const [projects, setProjects] = useState<Project[]>(() => 
    initializeData('projects', () => generateRandomProjects(50, staff), 20)
  );

  const [vacancies, setVacancies] = useState<Vacancy[]>(() => 
    initializeData('vacancies', () => generateRandomVacancies(SCHOOL_NAMES), 50)
  );

  useEffect(() => { localStorage.setItem('projects', JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem('staff', JSON.stringify(staff)); }, [staff]);
  useEffect(() => { localStorage.setItem('teachers', JSON.stringify(teachers)); }, [teachers]);
  useEffect(() => { localStorage.setItem('vacancies', JSON.stringify(vacancies)); }, [vacancies]);

  const addProject = (p: Project) => setProjects(prev => [...prev, p]);
  const updateProject = (p: Project) => setProjects(prev => prev.map(prj => prj.id === p.id ? p : prj));
  
  const addStaff = (s: Staff) => setStaff(prev => [...prev, s]);
  const deleteStaff = (id: string) => setStaff(prev => prev.filter(s => s.id !== id));
  const updateStaff = (s: Staff) => setStaff(prev => prev.map(st => st.id === s.id ? s : st));

  const updateVacancy = (v: Vacancy) => setVacancies(prev => prev.map(vac => vac.id === v.id ? v : vac));

  return (
    <AppContext.Provider value={{ projects, staff, teachers, vacancies, addProject, updateProject, addStaff, deleteStaff, updateStaff, updateVacancy }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
