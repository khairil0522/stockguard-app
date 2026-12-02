import apiClient from "./apiClients";

export async function fetchBookings(page, limit, status, bookingCode, customerName, createdBy, product) {
    const response = await apiClient.get("/bookings", {
        params: {
            page,
            limit,
            ...(status && { status }),
            ...(bookingCode && { booking_code: bookingCode }),
            ...(customerName && { customer_name: customerName }),
            ...(createdBy && { created_by: createdBy }),
            ...(product && { product }),
        },
    });

    return response.data;
}

export async function createBooking(payload) {
    const response = await apiClient.post("/bookings", payload);
    return response.data;
}

export async function confirmBooking(bookingId) {
    const response = await apiClient.post(`/bookings/${bookingId}/confirm`);
    return response.data;
}

export async function cancelBooking(bookingId) {
    const response = await apiClient.post(`/bookings/${bookingId}/cancel`);
    return response.data;
}