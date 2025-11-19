import express from "express";
import {
  getClones,
  getCloneById,
  tryClone,
  getCloneProgress,
  rateClone,
  getPopularClones
} from "../controllers/cloneController.js";

const router = express.Router();

// Public routes
router.get("/", getClones);
router.get("/popular", getPopularClones);
router.get("/:id", getCloneById);

// Protected routes (require auth for trying clones, rating, progress)
router.post("/:id/try", tryClone);
router.get("/:id/progress", getCloneProgress);
router.post("/:id/rate", rateClone);

export default router;
