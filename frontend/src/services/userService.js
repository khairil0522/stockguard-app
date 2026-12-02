import apiClient from "./apiClients"

export async function fetchCustomerLov() {
    const response = await apiClient.get("/users/lov/customer");
    return response.data;
}