import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  status: { type: Boolean, default: false }
});

export default mongoose.model("Device", deviceSchema);