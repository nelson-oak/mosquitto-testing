import "dotenv/config";

export const env = {
  BASE_TOPIC: process.env.BASE_TOPIC,
  MQTT_HOST: process.env.MQTT_HOST,
  MQTT_PORT: process.env.MQTT_PORT,
  MQTT_USER: process.env.MQTT_USER,
  MQTT_PASS: process.env.MQTT_PASS,
  DPS_DEFAULT_INTERVAL: process.env.DPS_DEFAULT_INTERVAL,
};
