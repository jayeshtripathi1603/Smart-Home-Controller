import express from "express";
import Device from "../models/Device.js";
import { publishCommand } from "../mqttClient.js";

const router = express.Router();

// Get all devices
router.get("/", async (req, res) => {
  const devices = await Device.find();
  res.json(devices);
});

// Add device
router.post("/", async (req, res) => {
  const device = new Device(req.body);
  await device.save();
  res.json(device);
});

// Toggle device via MQTT
router.put("/:id/toggle", async (req, res) => {
  const device = await Device.findById(req.params.id);
  if (!device) return res.status(404).json({ error: "Device not found" });

  const newStatus = !device.status;
  publishCommand(`home/${device.name}/command`, {
    device: device.name,
    command: newStatus ? "ON" : "OFF"
  });

  res.json({ message: "Command sent", status: newStatus });
});

export default router;