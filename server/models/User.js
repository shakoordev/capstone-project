import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    fieldOfStudy: { type: String, default: "", trim: true, maxlength: 120 },
    preferredCities: [{ type: String, trim: true, maxlength: 80 }],
    germanLevel: {
      type: String,
      enum: ["A1", "A2", "B1", "B2", "C1", "C2"],
      default: "A1",
    },
    intakeSemester: { type: String, default: "", trim: true, maxlength: 40 },
    emailNotifications: { type: Boolean, default: true },
    deadlineReminders: { type: Boolean, default: true },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    settings: { type: settingsSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
