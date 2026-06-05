import type { ClientConnection } from '../types';

export function BrokerStatus({ connections }: { connections: ClientConnection[] }) {
  return (
    <div className="h-14 bg-white border-b border-[#003366]/10 flex items-center px-4 md:px-8 gap-4 md:gap-10 shadow-sm overflow-x-auto shrink-0 relative z-10 w-full">
      {connections.map((conn) => (
        <div key={conn.id} className="flex items-center gap-2 whitespace-nowrap">
          <div className={`w-2.5 h-2.5 rounded-full ${conn.status === 'connected' ? 'bg-green-500' : conn.status === 'connecting' ? 'bg-yellow-400 animate-pulse' : 'bg-red-500'}`}></div>
          <span className={`text-[11px] font-bold uppercase tracking-widest ${conn.status !== 'connected' ? 'opacity-60' : ''}`}>
            {conn.name}
          </span>
        </div>
      ))}
      <div className="ml-auto text-[10px] bg-[#F0F4F8] px-3 py-1 rounded font-mono border border-[#003366]/10 hidden sm:block shrink-0">
        TOPIC: esp32/sensor/status
      </div>
    </div>
  );
}
