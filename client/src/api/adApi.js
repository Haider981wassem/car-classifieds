import axiosInstance from "./axiosInstance";

export const getAdsApi = (params) => axiosInstance.get("/ads", { params });
export const getLatestAdsApi = () => axiosInstance.get("/ads/latest");
export const getAdByIdApi = (id) => axiosInstance.get(`/ads/${id}`);
export const createAdApi = (formData) =>
  axiosInstance.post("/ads", formData, { headers: { "Content-Type": "multipart/form-data" } });
export const getMyAdsApi = () => axiosInstance.get("/ads/my");
export const updateAdApi = (id, formData) =>
  axiosInstance.put(`/ads/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
export const deleteAdApi = (id) => axiosInstance.delete(`/ads/${id}`);
