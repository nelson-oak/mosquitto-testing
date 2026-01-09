import * as mqtt from "mqtt";
import { env } from "./setupEnv.js";

const multimeterMacAddress = "a3:0b:4b:77:42:a4";
const dpsMacAddress = "59:b2:ea:a9:2c:dd";

const topic = `${env.BASE_TOPIC}/${multimeterMacAddress}/remove`;

const client = mqtt.connect({
  hostname: env.MQTT_HOST,
  port: env.MQTT_PORT,
  username: env.MQTT_USER,
  password: env.MQTT_PASS,
});

client.on("connect", () => {
  console.log("Conectado ao Mosquitto com sucesso!");

  const payload = {
    macaddress: dpsMacAddress,
  };

  client.publish(topic, JSON.stringify(payload), { qos: 1 }, (err) => {
    if (err) {
      console.error("Erro ao publicar:", err);
    } else {
      console.log(`Mensagem enviada para ${topic}:`, payload);
    }
  });

  client.end();
});

client.on("error", (err) => {
  console.error("Erro na conexão MQTT:", err);
});
