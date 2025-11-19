import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  thumbnail: { type: String },
  category: { type: String, required: true },
  tags: [String],
  views: { type: Number, default: 0 },
  downloads: { type: Number, default: 0 },
  isFree: { type: Boolean, default: true },
  price: { type: Number, default: 0 },
  type: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Asset", assetSchema);
