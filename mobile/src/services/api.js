// For APK on physical device (testing locally)
const API_BASE_URL = 'http://10.148.0.10:5000/api';

// For production (after deploying backend to Railway/Render)
// const API_BASE_URL = 'https://your-backend.railway.app/api';


// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`;

    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'API request failed');
        }

        return data;
    } catch (error) {
        console.error(`API Error [${endpoint}]:`, error.message);
        throw error;
    }
};

// Properties API
export const getProperties = async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/properties${queryString ? `?${queryString}` : ''}`);
};

export const getPropertyById = async (id) => {
    return apiCall(`/properties/${id}`);
};

export const getPropertyStats = async () => {
    return apiCall('/properties/stats/summary');
};

// Auth API
export const login = async (email, password) => {
    return apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
};

// Contact API
export const submitInquiry = async (data) => {
    return apiCall('/contact', {
        method: 'POST',
        body: JSON.stringify(data),
    });
};

export default {
    getProperties,
    getPropertyById,
    getPropertyStats,
    login,
    submitInquiry,
};
