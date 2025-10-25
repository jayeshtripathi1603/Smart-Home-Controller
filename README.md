# Smart Home Controller (MQTT + MERN + ESP32)

This project is a full-stack IoT smart home controller, similar to Home Assistant, built with:

- **Backend:** Node.js, Express, MongoDB, MQTT, Socket.IO
- **Frontend:** React (MERN)
- **IoT:** ESP32 with MQTT (HiveMQ broker)

## Features
- Device management (add, toggle)
- Real-time updates via MQTT + Socket.IO
- ESP32 relay control
- User authentication (basic)

## Setup
### Backend
```bash
cd backend
npm install
echo "MONGO_URI=mongodb://127.0.0.1:27017/smart_home" > .env
node server.js
```
### Frontend
```bash
cd frontend
npm install
npm start
```
### ESP32
- Open `esp32/esp32_mqtt.ino` in Arduino IDE
- Update WiFi credentials
- Upload to ESP32

Enjoy 🚀
