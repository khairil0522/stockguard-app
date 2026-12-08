import apiClients from "./apiClients";


// Non-Customer Users
export const getDashboardStats = async () => {
    const response = await apiClients.get("/dashboard/stats");
    return response.data
}

export const getStockMovement = async () => {
  const response = await apiClients.get("/dashboard/stock-movement");
  return response.data;
};

export const getLowStock = async () => {
  const response = await apiClients.get("/dashboard/low-stock");
  return response.data;
};

export const getRecentActivities = async () => {
  const response = await apiClients.get("/dashboard/recent-activities");
  return response.data;
};

export const getHealth = async () => {
  const response = await apiClients.get("/dashboard/health");
  return response.data;
};

export const getProductPerformance = async (period = "daily") => {
  const response = await apiClients.get("/dashboard/product-performance", {
    params: { period },
  });

  return response.data;
};


//Customer Users
export const getDashboardCustomers = async () => {
    const response = await apiClients.get("/dashboard/customer");
    return response.data
}