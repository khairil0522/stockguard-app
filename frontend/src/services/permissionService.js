
import apiClient from "./apiClients";

export async function fetchPermissions(
    page = 1,
    limit = 10,
    search = "",
    module = ""
) {
    const response = await apiClient.get("/permissions", {
        params: {
            page,
            limit,
            ...(search ? { search } : {}),
            ...(module && module !== "all" ? { module } : {}),
        },
    });

    return response.data;
}

export async function fetchPermissionDetail(permissionId) {
    const response = await apiClient.get(
        `/permissions/${permissionId}`
    );

    return response.data;
}

export async function createPermission(payload) {
    const response = await apiClient.post(
        "/permissions/",
        payload
    );

    return response.data;
}

export async function updatePermission(permissionId, payload) {
    const response = await apiClient.patch(
        `/permissions/${permissionId}`,
        payload
    );

    return response.data;
}

export async function deletePermission(permissionId) {
    const response = await apiClient.delete(
        `/permissions/${permissionId}`
    );

    return response.data;
}

export async function fetchPermissionModules() {
    const response = await apiClient.get("/permissions/modules");

    return response.data;
}