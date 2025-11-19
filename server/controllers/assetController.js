import Asset from "../models/Asset.js";

// GET /api/assets/free
export const getFreeAssets = async (req, res) => {
  try {
    const { category } = req.query;
    let query = { isFree: true };

    if (category && category !== 'all') {
      query.category = category;
    }

    const assets = await Asset.find(query).sort({ createdAt: -1 });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/assets/premium
export const getPremiumAssets = async (req, res) => {
  try {
    const { category } = req.query;
    let query = { isFree: false };

    if (category && category !== 'all') {
      query.category = category;
    }

    const assets = await Asset.find(query).sort({ createdAt: -1 });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/assets/:id
export const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }
    res.json(asset);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/assets/upload
export const uploadAsset = async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    res.status(400).json({ message: "Failed to upload asset" });
  }
};

// GET /api/assets/:id/download
export const downloadAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }
    // Increment download count
    asset.downloads += 1;
    await asset.save();
    res.json({ message: "Download initiated" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/assets/:id/like
export const likeAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }
    // In a real app, you'd track user likes
    res.json({ message: "Asset liked" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/assets/search
export const searchAssets = async (req, res) => {
  try {
    const { q, ...filters } = req.query;
    let query = {};

    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ];
    }

    // Apply additional filters
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        query[key] = filters[key];
      }
    });

    const assets = await Asset.find(query).sort({ createdAt: -1 });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
