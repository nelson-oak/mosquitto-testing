import * as mqtt from "mqtt";
import { env } from "./setupEnv.js";

const multimeterMacAddress = "a3:0b:4b:77:42:a4";
const dpsMacAddress = "59:b2:ea:a9:2c:dd";
const dpsMacAddress2 = "a9:64:ec:c3:7d:08";

const topic = `${env.BASE_TOPIC}/${multimeterMacAddress}/pub`;

// Conectando ao Mosquitto
const client = mqtt.connect({
  hostname: env.MQTT_HOST,
  port: env.MQTT_PORT,
  username: env.MQTT_USER,
  password: env.MQTT_PASS,
});

let minute = 0;

client.on("connect", () => {
  console.log("Conectado ao Mosquitto com sucesso!");

  setInterval(() => {
    const payload = {
      deviceId: multimeterMacAddress,
      minuteId: minute++,
      nominalVoltage: 220,
      temperature: 36.5,
      dps: [
        {
          id: dpsMacAddress,
          status: true,
        },
        {
          id: dpsMacAddress2,
          status: false,
        },
      ],
      phases: [
        {
          phaseId: "L1",
          phaseVoltage: 127.4,
          phaseCurrent: 12.8,
          frequency: 60.0,
          accumulatedPower: 1500.7,
        },
        {
          phaseId: "L2",
          phaseVoltage: 124.9,
          phaseCurrent: 10.2,
          frequency: 60.0,
          accumulatedPower: 1280.5,
        },
        {
          phaseId: "L3",
          phaseVoltage: 126.3,
          phaseCurrent: 11.0,
          frequency: 60.1,
          accumulatedPower: 1390.2,
        },
      ],
    };

    // Publicando a mensagem
    client.publish(topic, JSON.stringify(payload), { qos: 1 }, (err) => {
      if (err) {
        console.error("Erro ao publicar:", err);
      } else {
        console.log(`Mensagem enviada para ${topic}:`, payload);
      }
    });
  }, env.DPS_DEFAULT_INTERVAL);
});

client.on("error", (err) => {
  console.error("Erro na conexão MQTT:", err);
});
