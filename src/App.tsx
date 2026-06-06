import { useEffect, useState, useCallback, useRef } from 'react';
import { BROKERS, TOPICS } from './lib/mqtt-config';
import type { ClientConnection, SensorData } from './types';
import { BrokerStatus } from './components/BrokerStatus';
import { SensorCard } from './components/SensorCard';
import { RelayControl, PatternControl } from './components/ControlPanel';
import { VoiceControl } from './components/VoiceControl';

export default function App() {
  const [connections, setConnections] = useState<ClientConnection[]>(
    BROKERS.map((b) => ({ id: b.id, name: b.name, client: null, status: 'connecting' }))
  );
  
  const [sensorData, setSensorData] = useState<SensorData>({ suhu: null, kelembapan: null });
  const [logs, setLogs] = useState<{time: string, msg: string, type: 'pub'|'sub'|'sys'}[]>([]);
  const clientsRef = useRef<any[]>([]);

  const addLog = useCallback((msg: string, type: 'pub'|'sub'|'sys') => {
      const time = new Date().toLocaleTimeString('id-ID', { hour12: false });
      setLogs(prev => [{ time, msg, type }, ...prev].slice(0, 5));
  }, []);

  useEffect(() => {
    const mqtt = (window as any).mqtt;
    if (!mqtt) return;
    
    let isMounted = true;
    // Initialize all 3 clients
    const clients = BROKERS.map((broker) => {
      try {
        const client = mqtt.connect(broker.url, broker.options);
        
        client.on('connect', () => {
          if (!isMounted) return;
          setConnections((prev) =>
            prev.map((conn) => (conn.id === broker.id ? { ...conn, status: 'connected' } : conn))
          );
          addLog(`CONNECTED -> ${broker.id.toUpperCase()}`, 'sys');
          client.subscribe(TOPICS.subscribe);
        });

        client.on('close', () => {
          if (!isMounted) return;
          setConnections((prev) =>
            prev.map((conn) => (conn.id === broker.id ? { ...conn, status: 'disconnected' } : conn))
          );
        });

        client.on('error', (err: any) => {
          if (err && err.message && err.message.includes('client disconnecting')) return;
          if (!isMounted) return;
          console.error(`MQTT Error (${broker.id}):`, err);
          setConnections((prev) =>
            prev.map((conn) => (conn.id === broker.id ? { ...conn, status: 'error' } : conn))
          );
        });

        client.on('message', (topic: string, message: any) => {
          if (!isMounted) return;
          if (topic === TOPICS.subscribe) {
            try {
              const data = JSON.parse(message.toString());
              setSensorData({ 
                  suhu: data.suhu != null ? Number(data.suhu) : null, 
                  kelembapan: data.kelembapan != null ? Number(data.kelembapan) : null 
              });
              addLog(`SUB <- {"suhu":${data.suhu}...}`, 'sub');
            } catch (e) {
              console.error('Failed to parse sensor data', e);
            }
          }
        });

        return client;
      } catch (e) {
        console.error(`Failed to initialize MQTT client ${broker.id}`, e);
        return null;
      }
    }).filter(Boolean);

    clientsRef.current = clients;

    return () => {
      isMounted = false;
      clients.forEach((c: any) => {
        c.removeAllListeners('connect');
        c.removeAllListeners('message');
        c.removeAllListeners('close');
        // Keep error listener or add a dummy one to prevent unhandled 'error' events during end()
        c.on('error', () => {});
        c.end(true);
      });
      clientsRef.current = [];
    };
  }, [addLog]);

  const handlePublish = useCallback((cmd: string) => {
    clientsRef.current.forEach((client) => {
      if (client.connected) {
        client.publish(TOPICS.publish, cmd);
      }
    });
    addLog(`PUBLISH -> ${cmd}`, 'pub');
    console.log(`Published command to all brokers: ${cmd}`);
  }, [addLog]);

  const handleSensorInfoRequest = useCallback(() => {
    let text = "";
    if (sensorData.suhu === null && sensorData.kelembapan === null) {
      text = "Sistem belum menerima data dari sensor D H T.";
    } else {
      text = `Status sensor D H T: Suhu saat ini ${sensorData.suhu} derajat celcius. Kelembapan udara ${sensorData.kelembapan} persen.`;
    }
    
    const synth = window.speechSynthesis;
    synth.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.pitch = 0.5; // Lower pitch to sound more synthetic/robotic
    utterance.rate = 0.9;  // Slightly slower 

    // Optional: try to find a specific Google Indonesian voice if available
    const voices = synth.getVoices();
    const idVoice = voices.find(v => v.lang === 'id-ID' && v.name.includes('Google'));
    if(idVoice) {
      utterance.voice = idVoice;
    }

    synth.speak(utterance);
  }, [sensorData]);

  const now = new Date();

  return (
    <div className="h-screen bg-[#F0F4F8] flex flex-col font-sans text-[#003366] overflow-hidden">
      
      {/* Header Navigation */}
      <header className="h-16 shrink-0 bg-[#003366] flex items-center justify-between px-4 md:px-8 text-white shadow-2xl z-20 relative">
        <div className="flex items-center gap-3 w-1/2">
          <div className="w-8 h-8 shrink-0 bg-[#4DA6FF] rounded-lg flex items-center justify-center font-bold text-lg leading-none">I</div>
          <h1 className="text-[10px] sm:text-sm md:text-xl font-bold tracking-tight uppercase truncate">
            IoT Command Central <span className="text-[#4DA6FF] font-light hidden sm:inline">v4.0</span>
          </h1>
        </div>
        <div className="flex items-center gap-4 md:gap-6 justify-end w-1/2">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20 shrink-0">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-[10px] md:text-xs font-semibold tracking-wider hidden sm:block">VOICE READY</span>
            <span className="text-[10px] md:text-xs font-semibold tracking-wider sm:hidden">VOICE</span>
          </div>
          <div className="text-xs md:text-sm opacity-70 hidden md:block whitespace-nowrap">
             {now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })} | {now.toLocaleTimeString('en-GB', { hour12: false })}
          </div>
        </div>
      </header>

      {/* Broker Status Strip */}
      <BrokerStatus connections={connections} />

      {/* Main Control Dashboard */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 pb-20 md:pb-6">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Panel: Sensors & Voice */}
          <section className="md:col-span-12 lg:col-span-3 flex flex-col gap-6">
            <SensorCard data={sensorData} />
            <VoiceControl 
              onCommand={handlePublish} 
              onRequestSensorInfo={handleSensorInfoRequest} 
            />
          </section>

          {/* Center Panel: Relay Grid */}
          <section className="md:col-span-12 lg:col-span-6 flex flex-col gap-6">
             <RelayControl onPublish={handlePublish} />
          </section>

          {/* Right Panel: Patterns & Diagnostics */}
          <section className="md:col-span-12 lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-6">
             <div className="flex-1 lg:flex-none">
                 <PatternControl onPublish={handlePublish} />
             </div>

             {/* Diagnostic Card */}
             <div className="bg-[#0066CC] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex-1 lg:flex-none min-h-[160px]">
                <div className="relative z-10 h-full flex flex-col">
                  <h2 className="text-[11px] font-black uppercase tracking-[2px] opacity-60 mb-3">MQTT Debugger</h2>
                  <div className="font-mono text-[10px] space-y-1 py-1 opacity-80 flex-1 flex flex-col justify-start">
                    {logs.map((log, i) => (
                      <p key={i} className={`truncate ${log.type === 'pub' ? 'text-green-300' : log.type === 'sys' ? 'text-blue-200' : 'text-white'}`}>
                        [{log.time}] {log.msg}
                      </p>
                    ))}
                    {logs.length === 0 && <p className="opacity-50">Waiting for activity...</p>}
                  </div>
                </div>
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full pointer-events-none"></div>
             </div>
          </section>

        </div>
      </main>

      {/* Bottom Label Strip */}
      <footer className="h-10 shrink-0 bg-[#003366] text-white/50 text-[8px] sm:text-[10px] flex items-center justify-center gap-4 sm:gap-8 px-4 sm:px-8 uppercase tracking-[3px] font-bold z-10">
        <span className="truncate">Multi-Broker Persistence</span>
        <span className="shrink-0 w-1 h-1 bg-white/30 rounded-full"></span>
        <span className="truncate">Low Latency WS Control</span>
        <span className="shrink-0 w-1 h-1 bg-white/30 rounded-full hidden sm:block"></span>
        <span className="truncate hidden sm:block">Encrypted Payload Processing</span>
      </footer>

    </div>
  );
}
