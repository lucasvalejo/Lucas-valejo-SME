
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { SpeechRecognition, SpeechRecognitionEvent, SpeechRecognitionErrorEvent } from '../types';

interface AccessibilityContextType {
  fontSize: number;
  increaseFont: () => void;
  decreaseFont: () => void;
  resetFont: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  readingGuide: boolean;
  toggleReadingGuide: () => void;
  
  // João Assistant
  isListening: boolean;
  isSpeaking: boolean;
  startListening: () => void;
  stopListening: () => void;
  lastTranscript: string;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [readingGuide, setReadingGuide] = useState(false);
  
  // João State
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synth = window.speechSynthesis;
  const navigate = useNavigate();
  const location = useLocation();
  const { setTheme } = useTheme();

  // --- Accessibility Effects ---
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  // --- Reading Guide Logic ---
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const guide = document.getElementById('reading-guide-line');
      if (guide) {
        guide.style.top = `${e.clientY}px`;
      }
    };

    if (readingGuide) {
      window.addEventListener('mousemove', handleMouseMove);
      // Create element if doesn't exist
      if (!document.getElementById('reading-guide-line')) {
        const div = document.createElement('div');
        div.id = 'reading-guide-line';
        document.body.appendChild(div);
      }
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      const guide = document.getElementById('reading-guide-line');
      if (guide) guide.remove();
    }

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [readingGuide]);

  // --- Helper: Actions ---
  const increaseFont = () => setFontSize(prev => Math.min(prev + 20, 150));
  const decreaseFont = () => setFontSize(prev => Math.max(prev - 20, 80));
  const resetFont = () => setFontSize(100);
  const toggleHighContrast = () => setHighContrast(prev => !prev);
  const toggleReadingGuide = () => setReadingGuide(prev => !prev);

  // --- João Logic (Speech) ---
  const speak = (text: string) => {
    if (synth.speaking) synth.cancel();
    
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.1;
    utterance.onend = () => setIsSpeaking(false);
    synth.speak(utterance);
  };

  const processCommand = (command: string) => {
    const cmd = command.toLowerCase();
    
    // Navigation
    if (cmd.includes('dashboard') || cmd.includes('início') || cmd.includes('painel')) {
      navigate('/');
      speak('Abrindo o painel principal.');
    } else if (cmd.includes('projeto')) {
      navigate('/projects');
      speak('Navegando para projetos.');
    } else if (cmd.includes('vaga')) {
      navigate('/vacancies');
      speak('Abrindo controle de vagas.');
    } else if (cmd.includes('servidor') || cmd.includes('funcionário')) {
      navigate('/staff');
      speak('Mostrando lista de servidores.');
    } else if (cmd.includes('docente') || cmd.includes('professor')) {
      navigate('/teachers');
      speak('Abrindo quadro docente.');
    } else if (cmd.includes('organograma')) {
      navigate('/organogram');
      speak('Visualizando organograma.');
    }
    
    // Actions
    else if (cmd.includes('escuro') || cmd.includes('noite')) {
      setTheme('dark');
      speak('Modo escuro ativado.');
    } else if (cmd.includes('claro') || cmd.includes('dia')) {
      setTheme('light');
      speak('Modo claro ativado.');
    } else if (cmd.includes('aumentar') || cmd.includes('grande')) {
      increaseFont();
      speak('Aumentando o tamanho da letra.');
    } else if (cmd.includes('diminuir') || cmd.includes('pequena')) {
      decreaseFont();
      speak('Diminuindo o tamanho da letra.');
    } else if (cmd.includes('contraste')) {
      toggleHighContrast();
      speak('Alternando alto contraste.');
    } else if (cmd.includes('ler tela') || cmd.includes('leia')) {
      readScreen();
    } 
    // Default
    else {
      speak('Desculpe, não entendi o comando. Tente dizer: ir para projetos ou aumentar letra.');
    }
  };

  const readScreen = () => {
    // Simple screen reader logic
    const title = document.querySelector('h2')?.textContent || document.querySelector('h1')?.textContent;
    const desc = document.querySelector('p')?.textContent;
    if (title) {
        speak(`Você está na tela: ${title}. ${desc ? desc : ''}`);
    } else {
        speak('Não encontrei um título claro nesta tela.');
    }
  };

  useEffect(() => {
    // Initialize Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'pt-BR';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      
      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        setLastTranscript(transcript);
        
        // Check activation word "João" (ignoring case and accents)
        const normalizedTranscript = transcript.toLowerCase();
        
        if (normalizedTranscript.includes('joão') || normalizedTranscript.includes('joao')) {
           // Split by either 'joão' or 'joao'
           const commandParts = normalizedTranscript.split(/joão|joao/);
           const command = commandParts[1] || ''; 
           
           if (command.trim().length > 0) {
              processCommand(command);
           } else {
              speak('Oi! Sou o João. Como posso ajudar?');
           }
        } else {
           // Direct command processing without trigger word if button was manually pressed
           processCommand(transcript);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error("Speech error", event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
            console.warn("Permissão de microfone negada. Verifique as configurações do navegador ou do contêiner.");
        }
      };

      recognitionRef.current = recognition;
    }
  }, [location, fontSize]); // Dependencies for context updates

  const startListening = () => {
    if (recognitionRef.current) {
        try {
            recognitionRef.current.start();
        } catch (e) {
            // Already started
        }
    } else {
        alert("Seu navegador não suporta comandos de voz.");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
  };

  return (
    <AccessibilityContext.Provider value={{
      fontSize, increaseFont, decreaseFont, resetFont,
      highContrast, toggleHighContrast,
      readingGuide, toggleReadingGuide,
      isListening, isSpeaking, startListening, stopListening, lastTranscript
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return context;
};
