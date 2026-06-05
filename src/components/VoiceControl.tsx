import { useEffect, useRef, useState, useCallback } from 'react';

interface VoiceControlProps {
  onCommand: (cmd: string) => void;
  onRequestSensorInfo: () => void;
}

export function VoiceControl({ onCommand, onRequestSensorInfo }: VoiceControlProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);
  const isLockedRef = useRef(false);

  const matchedCommand = useCallback((t: string) => {
    if (isLockedRef.current) return;
    let matched = false;

    if (t.includes('hidupkan relay satu') || t.includes('nyalakan relay satu') || t.includes('matikan relay satu')) {
      onCommand('1'); matched = true;
    } else if (t.includes('hidupkan relay dua') || t.includes('nyalakan relay dua') || t.includes('matikan relay dua')) {
      onCommand('2'); matched = true;
    } else if (t.includes('hidupkan relay tiga') || t.includes('nyalakan relay tiga') || t.includes('matikan relay tiga')) {
      onCommand('3'); matched = true;
    } else if (t.includes('hidupkan relay empat') || t.includes('nyalakan relay empat') || t.includes('matikan relay empat')) {
      onCommand('4'); matched = true;
    } else if (t.includes('hidupkan semua') || t.includes('semua nyala')) {
      onCommand('ON'); matched = true;
    } else if (t.includes('matikan semua') || t.includes('semua mati')) {
      onCommand('OFF'); matched = true;
    } else if (t.includes('pola satu')) {
      onCommand('POLA1'); matched = true;
    } else if (t.includes('pola dua')) {
      onCommand('POLA2'); matched = true;
    } else if (t.includes('stop') || t.includes('berhenti')) {
      onCommand('STOP'); matched = true;
    } else if (t.includes('baca sensor') || t.includes('info sensor') || t.includes('cek suhu')) {
      onRequestSensorInfo(); matched = true;
    }

    if (matched) {
      isLockedRef.current = true;
      setTimeout(() => {
        isLockedRef.current = false;
      }, 1500);
    }
  }, [onCommand, onRequestSensorInfo]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'id-ID';
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const current = event.resultIndex;
      const t = event.results[current][0].transcript.toLowerCase().trim();
      setTranscript(t);
      matchedCommand(t);
    };

    recognition.onend = () => {
      if (isListening && recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
            console.error('Failed to restart recognition:', e);
        }
      }
    };

    recognition.onerror = (e: any) => {
      console.log('Voice error: ', e.error);
      if (e.error === 'not-allowed') {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [matchedCommand, isListening]);

  useEffect(() => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {}
    } else if (!isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
  }, [isListening]);

  const toggleListening = () => setIsListening(!isListening);

  const supported = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

  return (
    <div className="bg-[#003366] rounded-3xl p-6 text-white shadow-xl flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-black uppercase tracking-[2px] opacity-60">Voice Monitor</h2>
        {supported && isListening ? (
             <div className="w-2 h-2 rounded-full bg-[#4DA6FF] shadow-[0_0_10px_#4DA6FF] animate-pulse"></div>
        ) : (
             <div className="w-2 h-2 rounded-full bg-slate-500"></div>
        )}
      </div>
      
      {!supported ? (
        <div className="p-4 bg-red-500/20 text-red-200 rounded-lg border border-red-500/30 text-sm">
          Browser tidak mendukung Web Speech API (Gunakan Chrome).
        </div>
      ) : (
        <div className="flex items-center gap-4 py-2">
          <button 
             onClick={toggleListening}
             className={`shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                 isListening ? 'border-[#4DA6FF]/30 hover:border-[#4DA6FF]/50 bg-[#4DA6FF]/10' : 'border-white/20 hover:border-white/40 bg-white/5'
             }`}
             title={isListening ? "Matikan Mikrofon" : "Nyalakan Mikrofon"}
          >
             <div className={`w-4 h-4 rounded-full transition-colors ${isListening ? 'bg-[#4DA6FF]' : 'bg-white/40'}`}></div>
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-xs opacity-60 truncate">{isListening ? 'Menunggu Perintah...' : 'Mikrofon Mati'}</p>
            <p className="text-sm italic font-serif truncate">"{transcript || '...'}"</p>
          </div>
        </div>
      )}
    </div>
  );
}
