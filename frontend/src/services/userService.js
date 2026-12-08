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


export async function createUser(payload) {
    const response = await apiClient.post("/users/", payload);
    return response.data;
}


export async function updateUser(userId, payload) {
    const response = await apiClient.patch(`/users/${userId}`, payload);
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


export async function removeUser(userId) {
    const response = await apiClient.delete(
        `/users/${userId}/remove`
    );

    return response.data;
}


export async function restoreUser(userId) {
    const response = await apiClient.put(
        `/users/${userId}/restore`
    );

    return response.data;
}


export async function blockUser(userId) {
    const response = await apiClient.put(
        `/users/${userId}/block`
    );

    return response.data;
}


export async function unblockUser(userId) {
    const response = await apiClient.put(
        `/users/${userId}/unblock`
    );

    return response.data;
}