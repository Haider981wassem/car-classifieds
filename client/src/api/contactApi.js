import axiosInstance from "./axiosInstance";

export const sendContactApi = (data) => axiosInstance.post("/contact", data);
