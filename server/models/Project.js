// server/models/Project.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String }, // thumbnail or logo URL
  demoUrl: { type: String }, // live project link
  githubUrl: { type: String }, // source code link
  techStack: [String],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Project", projectSchema);
