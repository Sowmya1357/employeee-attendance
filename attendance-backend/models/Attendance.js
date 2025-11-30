import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // [cite: 45]
    date: { type: String, required: true }, // [cite: 46]
    checkInTime: String, // [cite: 47]
    checkOutTime: String, // [cite: 48]
    status: {
      type: String,
      enum: ["present", "absent", "late", "half-day"], // [cite: 49]
      default: "absent"
    },
    totalHours: Number // [cite: 50]
  },
  { timestamps: true }
);

export default mongoose.model("Attendance", attendanceSchema);