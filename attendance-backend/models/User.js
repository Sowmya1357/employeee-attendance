import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    employeeId: { type: String, unique: true }, // [cite: 40]
    email: { type: String, unique: true, required: true }, // [cite: 37]
    password: { type: String, required: true }, // [cite: 38]
    role: { type: String, enum: ["employee", "manager"], default: "employee" }, // [cite: 39]
    department: { type: String } // [cite: 41]
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);