import React, { useEffect, useState } from "react";
import axios from "axios";
import io from "socket.io-client";
import DeviceCard from "../components/DeviceCard";

const socket = io("http://localhost:5000");

const Dashboard = () => {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    const fetchDevices = async () => {
      const res = await axios.get("http://localhost:5000/api/devices");
      setDevices(res.data);
    };
    fetchDevices();

    socket.on("deviceUpdated", (device) => {
      setDevices((prev) =>
        prev.map((d) => (d._id === device._id ? device : d))
      );
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Smart Home Dashboard</h2>
      <div style={{ display: "flex", gap: 10 }}>
        {devices.map((device) => (
          <DeviceCard key={device._id} device={device} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
