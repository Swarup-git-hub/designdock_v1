import Clone from "../models/Clone.js";

// GET /api/clones
export const getClones = async (req, res) => {
  try {
    const { techStack } = req.query;
    let query = {};

    if (techStack && techStack !== 'all') {
      query.techStack = { $regex: techStack, $options: 'i' };
    }

    const clones = await Clone.find(query).sort({ createdAt: -1 });
    res.json(clones);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/clones/:id
export const getCloneById = async (req, res) => {
  try {
    const clone = await Clone.findById(req.params.id);
    if (!clone) {
      return res.status(404).json({ message: "Clone not found" });
    }
    res.json(clone);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/clones/:id/try
export const tryClone = async (req, res) => {
  try {
    const clone = await Clone.findById(req.params.id);
    if (!clone) {
      return res.status(404).json({ message: "Clone not found" });
    }
    res.json({ message: "Clone started in learning mode" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/clones/:id/progress
export const getCloneProgress = async (req, res) => {
  try {
    const clone = await Clone.findById(req.params.id);
    if (!clone) {
      return res.status(404).json({ message: "Clone not found" });
    }
    // In a real app, you'd track user progress
    res.json({ progress: 0, totalSteps: 10 });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/clones/:id/rate
export const rateClone = async (req, res) => {
  try {
    const { rating } = req.body;
    const clone = await Clone.findById(req.params.id);
    if (!clone) {
      return res.status(404).json({ message: "Clone not found" });
    }
    // In a real app, you'd update rating
    res.json({ message: "Rating submitted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/clones/popular
export const getPopularClones = async (req, res) => {
  try {
    const clones = await Clone.find().sort({ students: -1 }).limit(10);
    res.json(clones);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
