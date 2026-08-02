import axiosInstance from "./axiosInstance";

export const signupApi = (data) => axiosInstance.post("/auth/signup", data);
export const verifyOtpApi = (data) => axiosInstance.post("/auth/verify-otp", data);
export const resendOtpApi = (data) => axiosInstance.post("/auth/resend-otp", data);
export const loginApi = (data) => axiosInstance.post("/auth/login", data);
export const getMeApi = () => axiosInstance.get("/users/me");
export const updateMeApi = (formData) =>
  axiosInstance.put("/users/me", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
