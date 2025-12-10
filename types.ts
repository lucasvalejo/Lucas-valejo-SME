
export enum ProjectStatus {
  PLANNED = 'Planejado',
  IN_PROGRESS = 'Em Andamento',
  COMPLETED = 'Concluído'
}

export interface Staff {
  id: string;
  name: string;
  matricula: string;
  role: string; // Cargo
  education: string; // Formação
  assignment: string; // Lotação (Escola)
  functions: string[];
}

export interface Teacher {
  id: string;
  name: string;
  age: number;
  subject: string; // Matéria
}

export interface Project {
  id: string;
  name: string;
  description: string;
  targetAudience: string;
  status: ProjectStatus;
  focalPointId: string; // Link to Staff ID
}

export interface Vacancy {
  id: string;
  schoolName: string;
  grade: string; // Série/Turma
  shift: 'Matutino' | 'Vespertino' | 'Noturno' | 'Integral';
  totalSlots: number;
  filledSlots: number;
}

export interface School {
  id: string;
  name: string;
}

// --- WEB SPEECH API TYPES (Manual Definition for TS) ---

export interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
  interpretation: any;
}

export interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

export interface SpeechRecognitionResult {
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}

export interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

export interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  onstart: () => void;
}

// Augment the window interface
declare global {
  interface Window {
    SpeechRecognition: {
      new (): SpeechRecognition;
    };
    webkitSpeechRecognition: {
      new (): SpeechRecognition;
    };
  }
}
