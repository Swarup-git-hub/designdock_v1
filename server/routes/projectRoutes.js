import express from "express";
import { getProjects, addProject, deleteProject } from "../controllers/projectController.js";
import auth from "../middleware/auth.js"; // optional for admin actions

const router = express.Router();

// Public route: anyone can view projects
router.get("/", getProjects);

// Protected (admin only): add/delete projects
router.post("/", auth, addProject);
router.delete("/:id", auth, deleteProject);

export default router;
