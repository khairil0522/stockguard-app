import apiClient from "./apiClients";

const login = async (username, password) => {
  const response = await apiClient.post("/auth/login", {
    username,
    password,
  });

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

export default {
  login,
  getMe,
  getRoles,
  getPermissions,
};