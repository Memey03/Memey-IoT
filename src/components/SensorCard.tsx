import type { SensorData } from '../types';

export function SensorCard({ data }: { data: SensorData }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-[#003366]/5 relative overflow-hidden flex flex-col justify-center min-h-[280px]">
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#F0F4F8] rounded-full opacity-50 pointer-events-none"></div>
      <h2 className="text-[11px] font-black uppercase tracking-[2px] opacity-40 mb-6 relative z-10">Real-time Telemetry</h2>
      
      <div className="mb-8 text-center relative z-10">
        <span className="text-[64px] font-thin leading-none tracking-tight">{data.suhu !== null ? data.suhu.toFixed(1) : '--'}</span><span className="text-2xl align-top">°C</span>
        <p className="text-sm font-semibold opacity-50 mt-1">Temperature Level</p>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#003366]/10 to-transparent mb-8 relative z-10"></div>

      <div className="text-center relative z-10">
        <span className="text-[64px] font-thin leading-none tracking-tight">{data.kelembapan !== null ? data.kelembapan.toFixed(1) : '--'}</span><span className="text-2xl align-top">%</span>
        <p className="text-sm font-semibold opacity-50 mt-1">Humidity Index</p>
      </div>
    </div>
  );
}
