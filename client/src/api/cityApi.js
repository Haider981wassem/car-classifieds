import axiosInstance from "./axiosInstance";

export const getCitiesApi = () => axiosInstance.get("/cities");
