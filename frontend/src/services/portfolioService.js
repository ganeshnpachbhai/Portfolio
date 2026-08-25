import api from "./api";

// --- Profile ---
export const getProfile = async () => {
  const response = await api.get("profile/");
  return response.data;
};

export const updateProfile = async (id, data) => {
  // Use PATCH for profile update. If data is FormData (files), Axios sets appropriate headers.
  const response = await api.patch(`profile/${id}/`, data);
  return response.data;
};

// --- Skills ---
export const getSkills = async () => {
  const response = await api.get("skills/");
  return response.data;
};

export const createSkill = async (data) => {
  const response = await api.post("skills/", data);
  return response.data;
};

export const updateSkill = async (id, data) => {
  const response = await api.patch(`skills/${id}/`, data);
  return response.data;
};

export const deleteSkill = async (id) => {
  const response = await api.delete(`skills/${id}/`);
  return response.data;
};

// --- Projects ---
export const getProjects = async () => {
  const response = await api.get("projects/");
  return response.data;
};

export const getProject = async (slugOrId) => {
  const response = await api.get(`projects/${slugOrId}/`);
  return response.data;
};

export const createProject = async (data) => {
  const response = await api.post("projects/", data);
  return response.data;
};

export const updateProject = async (id, data) => {
  const response = await api.patch(`projects/${id}/`, data);
  return response.data;
};

export const deleteProject = async (id) => {
  const response = await api.delete(`projects/${id}/`);
  return response.data;
};

// --- Experience ---
export const getExperience = async () => {
  const response = await api.get("experience/");
  return response.data;
};

export const createExperience = async (data) => {
  const response = await api.post("experience/", data);
  return response.data;
};

export const updateExperience = async (id, data) => {
  const response = await api.patch(`experience/${id}/`, data);
  return response.data;
};

export const deleteExperience = async (id) => {
  const response = await api.delete(`experience/${id}/`);
  return response.data;
};

// --- Education ---
export const getEducation = async () => {
  const response = await api.get("education/");
  return response.data;
};

export const createEducation = async (data) => {
  const response = await api.post("education/", data);
  return response.data;
};

export const updateEducation = async (id, data) => {
  const response = await api.patch(`education/${id}/`, data);
  return response.data;
};

export const deleteEducation = async (id) => {
  const response = await api.delete(`education/${id}/`);
  return response.data;
};

// --- Achievements ---
export const getAchievements = async () => {
  const response = await api.get("achievements/");
  return response.data;
};

export const createAchievement = async (data) => {
  const response = await api.post("achievements/", data);
  return response.data;
};

export const updateAchievement = async (id, data) => {
  const response = await api.patch(`achievements/${id}/`, data);
  return response.data;
};

export const deleteAchievement = async (id) => {
  const response = await api.delete(`achievements/${id}/`);
  return response.data;
};

// --- Contact Messages ---
export const sendContactMessage = async (data) => {
  const response = await api.post("contact/", data);
  return response.data;
};

export const getContactMessages = async () => {
  const response = await api.get("contact/");
  return response.data;
};

export const updateContactMessage = async (id, data) => {
  const response = await api.patch(`contact/${id}/`, data);
  return response.data;
};

export const deleteContactMessage = async (id) => {
  const response = await api.delete(`contact/${id}/`);
  return response.data;
};