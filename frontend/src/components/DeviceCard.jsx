import React from "react";
import axios from "axios";

const DeviceCard = ({ device }) => {
  const toggleDevice = async () => {
    await axios.put(`http://localhost:5000/api/devices/${device._id}/toggle`);
  };

  return (
    <div style={{
      border: "1px solid #ccc", padding: 20, borderRadius: 10, width: 150
    }}>
      <h4>{device.name}</h4>
      <p>Type: {device.type}</p>
      <p>Status: {device.status ? "ON" : "OFF"}</p>
      <button onClick={toggleDevice}>
        {device.status ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
};

export default DeviceCard;
