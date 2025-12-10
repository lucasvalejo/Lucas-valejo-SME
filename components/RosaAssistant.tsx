
import React from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export const JoaoAssistant = () => {
  const { isListening, isSpeaking, startListening, stopListening, lastTranscript } = useAccessibility();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      
      {/* Transcript Bubble */}
      {(isListening || isSpeaking || lastTranscript) && (
        <div className={`bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl rounded-2xl p-4 mb-2 max-w-xs transition-all duration-300 transform origin-bottom-right ${isListening || isSpeaking ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
           <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-fuchsia-500">João AI</span>
              {isListening && <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span></span>}
           </div>
           <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
             {isSpeaking ? "Falando..." : isListening ? "Ouvindo..." : lastTranscript}
           </p>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={isListening ? stopListening : startListening}
        className={`group relative flex items-center justify-center w-16 h-16 rounded-full shadow-[0_0_40px_-10px_rgba(217,70,239,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 ${
            isListening 
            ? 'bg-fuchsia-600 animate-pulse' 
            : isSpeaking 
                ? 'bg-indigo-500' 
                : 'bg-white dark:bg-slate-800'
        }`}
        title={isListening ? "Parar de ouvir" : "Falar com João"}
      >
        {/* Glow Effects */}
        <div className={`absolute inset-0 rounded-full blur-lg opacity-40 transition-colors ${isListening ? 'bg-fuchsia-400' : 'bg-indigo-400'}`}></div>
        
        <div className="relative z-10 text-white">
           {isSpeaking ? (
             <Volume2 className="animate-bounce" size={28} />
           ) : isListening ? (
             <Mic className="animate-pulse" size={28} />
           ) : (
             <Mic className="text-fuchsia-600 dark:text-fuchsia-400 group-hover:text-fuchsia-700 dark:group-hover:text-fuchsia-300 transition-colors" size={28} />
           )}
        </div>
        
        {/* Ring Animation when idle */}
        {!isListening && !isSpeaking && (
            <div className="absolute inset-0 border-2 border-fuchsia-500/20 rounded-full animate-[ping_3s_ease-in-out_infinite]"></div>
        )}
      </button>
    </div>
  );
};
