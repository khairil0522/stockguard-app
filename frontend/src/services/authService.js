import apiClient from "./apiClients";

const login = async (username, password) => {
  const response = await apiClient.post("/auth/login", {
    username,
    password,
  });

  return response.data;
};

const register = async (payload) => {
  const response = await apiClient.post("/auth/register", payload);
  return response.data;
};

const changePassword = async (payload) => {
    const response = await apiClient.patch(
        "/auth/change-password",
        payload
    );

    return response.data;
};

const forgotPassword = async (email) => {
  const response = await apiClient.post("/auth/forgot-password", {
    email,
  });

  return response.data;
};

const validateResetToken = async (token) => {
  const response = await apiClient.post(
    "/auth/validate-reset-token",
    { token }
  );

  return response.data;
};

const resetPassword = async (payload) => {
  const response = await apiClient.post(
    "/auth/reset-password",
    payload
  );

  return response.data;
};

const getMe = async () => {
  const response = await apiClient.get("/auth/me");

  return response.data;
};

const getRoles = async () => {
  const response = await apiClient.get("/auth/roles");

  return response.data;
};

const getPermissions = async () => {
  const response = await apiClient.get("/auth/permissions");

  return response.data;
};

const updateMe = async (payload) => {
  const response = await apiClient.patch("/auth/me", payload);
  return response.data;
};

export default {
  login,
  getMe,
  getRoles,
  getPermissions,
  updateMe,
  register,
  changePassword,
  forgotPassword,
  validateResetToken,
  resetPassword,
};