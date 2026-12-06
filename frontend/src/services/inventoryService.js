import apiClient from "./apiClients";

// Fetch all inventory data
export async function fetchInventory(page, limit, search, availability) {
    const response = await apiClient.get("/inventory/", {
        params: { page, limit, search, availability }
    });
    return response.data;
}

// Fetch inventory detail by product ID
export async function fetchInventoryDetail(productId) {
    const response = await apiClient.get(`/inventory/${productId}`);
    return response.data;
}

export async function fetchInventoryLov() {
    const response = await apiClient.get("inventory/lov/");
    return response.data;
}