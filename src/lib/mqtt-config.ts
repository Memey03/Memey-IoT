export const BROKERS = [
  {
    id: 'mosquitto',
    name: 'test.mosquitto.org',
    url: 'wss://test.mosquitto.org:8081',
    options: {
      clientId: `iot_web_1_${Math.random().toString(16).slice(2)}`
    }
  },
  {
    id: 'mqttcool',
    name: 'broker.mqtt.cool',
    url: 'wss://broker.mqtt.cool:443/mqtt',
    options: {
      clientId: `iot_web_2_${Math.random().toString(16).slice(2)}`
    }
  },
  {
    id: 'flespi',
    name: 'mqtt.flespi.io',
    url: 'wss://mqtt.flespi.io:443',
    options: {
      username: 'Sg5wMD6XCo3tb7dGJz9Ss0jZcLX8CqR1f5qiI03K8zPt8tkcdZJXiutyawoclTOo',
      clientId: `iot_web_3_${Math.random().toString(16).slice(2)}`
    }
  }
];

export const TOPICS = {
  subscribe: 'esp32/sensor/status',
  publish: 'esp32/relay/cmd'
};
