import axios from "axios";

// Base URL for API — uses env variable on Vercel, falls back to localhost for dev
export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create an Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


// Example helper functions (optional, you can call api directly in components)

// Categories
export const getCategories = () => api.get("/categories");
export const addCategory = (data) => api.post("/categories", data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

// Cars
export const getCars = () => api.get("/cars");
export const addCar = (data) => api.post("/cars", data);
export const updateCar = (id, data) => api.put(`/cars/${id}`, data);
export const deleteCar = (id) => api.delete(`/cars/${id}`);
export const getFeaturedCars = () => api.get("/cars/featured");

// Banners
export const getBanners = () => api.get("/banners");
export const addBanner = (data) => api.post("/banners", data);
export const updateBanner = (id, data) => api.put(`/banners/${id}`, data);
export const deleteBanner = (id) => api.delete(`/banners/${id}`);

// Information (independent table)
export const getInfo = () => api.get("/info");
export const addInfo = (data) => api.post("/info", data);
export const updateInfo = (id, data) => api.put(`/info/${id}`, data);
export const deleteInfo = (id) => api.delete(`/info/${id}`);

// Contact Forms
export const getContacts = () => api.get("/contact");
export const addContact = (data) => api.post("/contact", data);
export const deleteContact = (id) => api.delete(`/contact/${id}`);

export default api;
