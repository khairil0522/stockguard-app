import apiClient from "./apiClients";


// Non-Customer Users
export const getDashboardStats = async () => {
    const response = await apiClient.get("/dashboard/stats");
    return response.data
}

export const getStockMovement = async (days = 30) => {
  const response = await apiClient.get("/dashboard/stock-movement", {
    params: { days },
  });
  return response.data;
};

export const getLowStock = async () => {
  const response = await apiClient.get("/dashboard/low-stock");
  return response.data;
};

export const getRecentActivities = async () => {
  const response = await apiClient.get("/dashboard/recent-activities");
  return response.data;
};

export const getHealth = async () => {
  const response = await apiClient.get("/dashboard/health");
  return response.data;
};

export const getProductPerformance = async (period = "daily") => {
  const response = await apiClient.get("/dashboard/product-performance", {
    params: { period },
  });

  return response.data;
};

// Audit Logs
export const getAuditLogs = async (page = 1, limit = 10) => {
    const response = await apiClient.get("/log/show", {
        params: { page, limit },
    });

    return response.data;
};

//Low Stock Items
export async function getLowStockView(page, limit, search, availability, low_stock_only = true) {
    const response = await apiClient.get("/inventory/", {
        params: { page, limit, search, availability, low_stock_only }
    });
    return response.data;
}


//Customer Users
export const getDashboardCustomers = async () => {
    const response = await apiClient.get("/dashboard/customer");
    return response.data
}