const API_BASE_URL = "http://localhost:8080/api/v1/admin";

export const getAdminDashboard = async () => {
    const response = await fetch(`${API_BASE_URL}/dashboard`);

    if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
    }

    return response.json();
};

export const getUsers = async () => {
    const response = await fetch(`${API_BASE_URL}/users`);

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    return response.json();
};

export const getActivityLogs = async () => {
    const response = await fetch(`${API_BASE_URL}/logs`);

    if (!response.ok) {
        throw new Error("Failed to fetch activity logs");
    }

    return response.json();
};

export const getSystemInfo = async () => {
    const response = await fetch(`${API_BASE_URL}/config`);

    if (!response.ok) {
        throw new Error("Failed to fetch system information");
    }

    return response.json();
};