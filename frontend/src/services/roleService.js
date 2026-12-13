import apiClient from "./apiClients";


// Get Role List
export async function fetchRoles(
    page = 1,
    limit = 10,
    search = "",
    type = "all"
) {
    const response = await apiClient.get("/roles", {
        params: {
            page,
            limit,
            ...(search ? { search } : {}),
            ...(type !== "all"
                ? {
                    type:
                        type.toLowerCase() === "system"
                            ? "System"
                            : "Custom",
                }
                : {}),
        },
    });

    return response.data;
}

// Get Role Detail
export async function fetchRoleDetail(roleId) {
    const response = await apiClient.get(`/roles/${roleId}`);

    return response.data;
}

// Create Role
export async function createRole(payload) {
    const response = await apiClient.post("/roles/", payload);

    return response.data;
}

// Update Role
export async function updateRole(roleId, payload) {
    const response = await apiClient.patch(
        `/roles/${roleId}`,
        payload
    );

    return response.data;
}

// Delete Role
export async function deleteRole(roleId) {
    const response = await apiClient.delete(`/roles/${roleId}`);

    return response.data;
}

// Update Role Status (disiapkan untuk kebutuhan mendatang)
export async function updateRoleStatus(roleId, isActive) {
    const response = await apiClient.patch(
        `/roles/${roleId}/status`,
        null,
        {
            params: {
                is_active: isActive,
            },
        }
    );

    return response.data;
}

//LOV
export async function fetchLOVRoles() {
    const response = await apiClient.get("/roles/lov");
    return response.data;
}
