import express from "express";
import {
  getFreeAssets,
  getPremiumAssets,
  getAssetById,
  uploadAsset,
  downloadAsset,
  likeAsset,
  searchAssets
} from "../controllers/assetController.js";

const router = express.Router();

// Public routes
router.get("/free", getFreeAssets);
router.get("/premium", getPremiumAssets);
router.get("/search", searchAssets);
router.get("/:id", getAssetById);

// Protected routes (require auth for uploads, downloads, likes)
router.post("/upload", uploadAsset);
router.get("/:id/download", downloadAsset);
router.post("/:id/like", likeAsset);

export default router;
