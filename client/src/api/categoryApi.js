import axiosInstance from "./axiosInstance";

export const getCategoriesApi = () => axiosInstance.get("/categories");
