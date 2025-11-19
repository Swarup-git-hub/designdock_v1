import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getProjects = async () => {
  try {
    const res = await axios.get(`${API_URL}/projects`);
    return res.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};

export const addProject = async (projectData, token) => {
  try {
    const res = await axios.post(`${API_URL}/projects`, projectData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error adding project:", error);
    throw error;
  }
};
