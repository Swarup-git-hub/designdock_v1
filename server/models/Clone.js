import mongoose from "mongoose";

const cloneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  thumbnail: { type: String },
  techStack: [String],
  rating: { type: Number, default: 0 },
  students: { type: Number, default: 0 },
  difficulty: { type: String },
  category: { type: String },
  setupGuide: { type: String },
  features: [String],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Clone", cloneSchema);
