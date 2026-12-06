import apiClient from "./apiClients"

export async function fetchCustomerLov() {
    const response = await apiClient.get("/users/lov/customer");
    return response.data;
}


export async function fetchUsers(page, limit, search, activeStatus) {
    const response = await apiClient.get("/users/", {
        params: {
            page,
            limit,
            ...(search ? { search } : {}),
            ...(activeStatus && activeStatus !== "all"
                ? {
                    activeStatus:
                        activeStatus === "active" ? "Active" : "Inactive",
                }
                : {}),
        },
    });

    return response.data;
}


export async function fetchRolesLov() {
    const response = await apiClient.get("/roles/lov");
    return response.data;
}


export async function updateUserRole(userId, payload) {
    const response = await apiClient.patch(
        `/users/${userId}/role`,
        payload
    );

    return response.data;
}

    
export async function removeUserRole(userId, roleId) {
    const response = await apiClient.delete(
        `/users/${userId}/role/${roleId}`
    );

    return response.data;
}