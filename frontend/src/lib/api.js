import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authApi = {
  signup: (data) => axiosInstance.post("/auth/signup", data),
  login: (data) => axiosInstance.post("/auth/login", data),
  me: () => axiosInstance.get("/auth/me"),
  logout: () => axiosInstance.post("/auth/logout"), // <- ADD THIS
};

// Itinerary APIs
export const itineraryApi = {
  generate: (data) => axiosInstance.post("/itinerary/generate", data),
  list: () => axiosInstance.get("/itinerary"),
  get: (id) => axiosInstance.get(`/itinerary/${id}`),
  downloadPdf: (id) =>
    axiosInstance.get(`/itinerary/${id}/pdf`, { responseType: "blob" }),
};
export const shareApi = {
  view: (shareId) => axiosInstance.get(`/share/${shareId}`),
  downloadPdf: (shareId) =>
    axiosInstance.get(`/share/${shareId}/pdf`, { responseType: "blob" }),
};

export const favoriteApi = {
  add: (data) => axiosInstance.post("/favorite/add", data),
  list: () => axiosInstance.get("/favorite"),
  delete: (id) => axiosInstance.delete(`/favorite/${id}`),
};
export const activityFavoriteApi = {
  add: (data) => axiosInstance.post("/activity-favorite/add", data),
  list: () => axiosInstance.get("/activity-favorite"),
  delete: (id) => axiosInstance.delete(`/activity-favorite/${id}`),
};
export const chatApi = {
  ask: (message) => axiosInstance.post("/chat/ask", { message }),
};

export const packingApi = {
  generate: (payload) => axiosInstance.post("/packing/generate", payload),
};

export default {
  auth: authApi,
  itinerary: itineraryApi,
  share: shareApi,
  favorite: favoriteApi,
  activityFavorite: activityFavoriteApi,
  chat: chatApi,
  packing: packingApi,
};
