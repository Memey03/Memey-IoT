import React from 'react';

interface ControlPanelProps {
  onPublish: (cmd: string) => void;
}

export function RelayControl({ onPublish }: ControlPanelProps) {
  return (
    <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-xl border border-[#003366]/5 flex-1">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-[11px] font-black uppercase tracking-[2px] opacity-40">Relay Control Bank</h2>
        <div className="flex gap-2">
          <button
            onClick={() => onPublish('ON')}
            className="px-6 py-2 bg-[#003366] text-white rounded-xl text-xs font-bold uppercase hover:bg-[#0066CC] transition-colors active:scale-95"
          >
            All ON
          </button>
          <button
            onClick={() => onPublish('OFF')}
            className="px-6 py-2 border border-[#003366] text-[#003366] rounded-xl text-xs font-bold uppercase hover:bg-[#F0F4F8] transition-colors active:scale-95"
          >
            All OFF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:gap-8">
        {[1, 2, 3, 4].map((num) => (
          <div key={num} className="bg-[#F0F4F8] p-4 lg:p-6 rounded-[32px] border-2 border-white flex flex-col items-center gap-4 shadow-inner group">
             {/* Note: Colors could be driven dynamically if state was managed */}
             <div className="w-12 h-12 bg-gray-300 group-hover:bg-gray-400 rounded-full border-4 border-white transition-colors"></div>
             <span className="text-sm font-bold opacity-40">RELAY 0{num}</span>
             <button
               onClick={() => onPublish(num.toString())}
               className="w-full py-3 bg-white hover:bg-gray-50 rounded-2xl shadow-sm text-[#003366] font-black text-xs uppercase border border-[#003366]/10 transition-colors active:scale-95"
             >
               TOGGLE ON
             </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PatternControl({ onPublish }: ControlPanelProps) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-[#003366]/5 flex-1">
      <h2 className="text-[11px] font-black uppercase tracking-[2px] opacity-40 mb-6">Program Patterns</h2>
      <div className="flex flex-col gap-4">
        <button
          onClick={() => onPublish('POLA1')}
          className="w-full h-24 rounded-2xl border-2 border-dashed border-[#0066CC]/30 flex flex-col items-center justify-center group hover:bg-[#0066CC]/5 transition-colors active:scale-95"
        >
          <span className="text-xl font-bold text-[#0066CC]">POLA 1</span>
          <span className="text-[10px] opacity-50 uppercase mt-1">Linear Scan L-R</span>
        </button>
        <button
          onClick={() => onPublish('POLA2')}
          className="w-full h-24 rounded-2xl border-2 border-dashed border-[#0066CC]/30 flex flex-col items-center justify-center hover:bg-[#0066CC]/5 transition-colors active:scale-95"
        >
          <span className="text-xl font-bold text-[#0066CC]">POLA 2</span>
          <span className="text-[10px] opacity-50 uppercase mt-1">Strobe Pulse</span>
        </button>
        <button
          onClick={() => onPublish('STOP')}
          className="w-full h-32 mt-2 rounded-2xl bg-red-500 hover:bg-red-600 text-white flex flex-col items-center justify-center shadow-lg shadow-red-500/20 active:scale-95 transition-all"
        >
          <span className="text-3xl font-black italic">STOP</span>
          <span className="text-[11px] font-bold opacity-80 uppercase tracking-widest mt-1">Emergency Halt</span>
        </button>
      </div>
    </div>
  );
}
