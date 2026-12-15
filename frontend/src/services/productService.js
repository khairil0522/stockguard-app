import apiClient from "./apiClients";

// Fetch product data from backend
export async function fetchProducts(page, limit, search, activeStatus) {
    const response = await apiClient.get("/products", {
        params: {
            page,
            limit,
            ...(search ? { search } : {}),
            ...(activeStatus !== "all" ? { activeStatus } : {}),
        }
    });
    return response.data;
}

export async function getProductCatalog(page, limit, search) {
    const response = await apiClient.get("/products/catalog", {
        params: { page, limit, search }
    });

    return response.data;
}

// Fetch a specific product
export async function fetchProductDetail(productId) {
    const response = await apiClient.get(`/products/${productId}`);
    return response.data;
}

// Fetch stock movements for a specific product
export async function createProduct(productData) {
    const response = await apiClient.post(
        "/products", productData
    );
    return response.data;
}

// Update product data for a specific product
export async function updateProduct(productId, productData) {
    const response = await apiClient.put(
        `/products/${productId}`, productData
    );
    return response.data;
}

// Update product status (active/inactive)
export async function updateProductStatus(productId, isActive) {
    const response = await apiClient.patch(
        `/products/${productId}/status`, { is_active: isActive }
    );
    return response.data;
}

export async function fetchProductLov() {
    const response = await apiClient.get("/products/lov");
    return response.data;
}