export type BrokerStatus = 'connected' | 'disconnected' | 'connecting' | 'error';

export interface SensorData {
  suhu: number | null;
  kelembapan: number | null;
}

export interface ClientConnection {
  id: string;
  name: string;
  client: any; // mqtt client
  status: BrokerStatus;
}
