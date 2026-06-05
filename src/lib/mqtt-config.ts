export const BROKERS = [
  {
    id: 'mosquitto',
    name: 'test.mosquitto.org',
    url: 'ws://test.mosquitto.org:9001',
    options: {}
  },
  {
    id: 'shiftr',
    name: 'public.cloud.shiftr.io',
    url: 'wss://public.cloud.shiftr.io:443',
    options: {
      username: 'public',
      password: 'public',
      clientId: `iot_web_${Math.random().toString(16).slice(2)}`
    }
  },
  {
    id: 'flespi',
    name: 'mqtt.flespi.io',
    url: 'wss://mqtt.flespi.io:443',
    options: {
      username: 'Sg5wMD6XCo3tb7dGJz9Ss0jZcLX8CqR1f5qiI03K8zPt8tkcdZJXiutyawoclTOo',
      clientId: `iot_web_${Math.random().toString(16).slice(2)}`
    }
  }
];

export const TOPICS = {
  subscribe: 'esp32/sensor/status',
  publish: 'esp32/relay/cmd'
};
