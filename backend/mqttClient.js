import mqtt from "mqtt";
import Device from "./models/Device.js";

const brokerUrl = "mqtt://broker.hivemq.com"; // free public broker
const client = mqtt.connect(brokerUrl);

client.on("connect", () => {
  console.log("✅ MQTT Connected");
  client.subscribe("home/+/status"); // listen for device status
});

client.on("message", async (topic, message) => {
  try {
    const payload = JSON.parse(message.toString());

    const device = await Device.findOne({ name: payload.device });
    if (device) {
      device.status = payload.status === "ON";
      await device.save();

      // notify frontend
      global.io.emit("deviceUpdated", device);
    }
  } catch (err) {
    console.error("MQTT Message Error:", err);
  }
});

export const publishCommand = (topic, payload) => {
  client.publish(topic, JSON.stringify(payload));
};