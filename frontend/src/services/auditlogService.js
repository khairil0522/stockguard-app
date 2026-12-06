import apiClient from "./apiClients";

export const fetchAudit = async (page, limit, search, event_type) => {
    const response = await apiClient.get("/log/show", {
        params: { page, limit, search, event_type }
    });
    return response.data;
}

export async function fetchAuditDetail(logId) {
    const response = await apiClient.get(`/log/${logId}`);
    return response.data;
}