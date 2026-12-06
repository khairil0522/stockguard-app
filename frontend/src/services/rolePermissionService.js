import apiClient from "./apiClients";

export async function fetchRolePermission(page, limit, search, type) {
    const response = await apiClient.get("/roles/access-permission", {
        params: {
            page,
            limit,
            ...(search ? { search } : {}),
            ...(type && type !== "all" ? { type } : {}),
        },
    });

    return response.data;
}

export async function fetchRolePermissions(roleId) {
    const response = await apiClient.get(`/roles/${roleId}/permissions`);
    return response.data;
}

export async function assignRolePermission(roleId, permissionIds) {
    const response = await apiClient.post(
        `/roles/${roleId}/permissions`,
        {
            permission_ids: permissionIds,
        }
    );

    return response.data;
}

export async function revokeRolePermission(roleId, permissionIds) {
    const response = await apiClient.delete(
        `/roles/${roleId}/permissions`,
        {
            data: {
                permission_ids: permissionIds,
            },
        }
    );

    return response.data;
}