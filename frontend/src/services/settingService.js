import apiClient from "./apiClients";

export async function fetchSettings() {
    const response = await apiClient.get("/settings");
    return response.data;
}

export async function updateSettings(payload) {
    const response = await apiClient.patch("/settings", payload);
    return response.data;
}