/**
 * API Service Layer for Ealop Real Estate
 * Handles all communication with the backend API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Helper function for API calls
 */
async function fetchAPI(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    };

    // Add auth token if available
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
    }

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
}

// ==================== PROPERTIES API ====================

/**
 * Get all properties with filters
 */
export async function getProperties(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/properties?${queryString}` : '/properties';
    return fetchAPI(endpoint);
}

/**
 * Get single property by ID
 */
export async function getProperty(id) {
    return fetchAPI(`/properties/${id}`);
}

/**
 * Get property statistics
 */
export async function getPropertyStats() {
    return fetchAPI('/properties/stats');
}

/**
 * Calculate ROI for a property
 */
export async function calculateROI(propertyId, data) {
    return fetchAPI(`/properties/${propertyId}/roi`, {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

/**
 * Create new property (Admin only)
 */
export async function createProperty(propertyData) {
    return fetchAPI('/properties', {
        method: 'POST',
        body: JSON.stringify(propertyData),
    });
}

/**
 * Update property (Admin only)
 */
export async function updateProperty(id, propertyData) {
    return fetchAPI(`/properties/${id}`, {
        method: 'PUT',
        body: JSON.stringify(propertyData),
    });
}

/**
 * Delete property (Admin only)
 */
export async function deleteProperty(id) {
    return fetchAPI(`/properties/${id}`, {
        method: 'DELETE',
    });
}

// ==================== AUTH API ====================

/**
 * Login user
 */
export async function login(email, password) {
    const data = await fetchAPI('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });

    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }

    return data;
}

/**
 * Register new user
 */
export async function register(userData) {
    const data = await fetchAPI('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    });

    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }

    return data;
}

/**
 * Get current user
 */
export async function getCurrentUser() {
    return fetchAPI('/auth/me');
}

/**
 * Update user profile
 */
export async function updateProfile(profileData) {
    return fetchAPI('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData),
    });
}

/**
 * Logout user
 */
export function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}

/**
 * Check if user is logged in
 */
export function isLoggedIn() {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('token');
}

/**
 * Get stored user
 */
export function getStoredUser() {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

// ==================== CONTACT API ====================

/**
 * Submit contact form
 */
export async function submitContactForm(formData) {
    return fetchAPI('/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
    });
}

/**
 * Get all inquiries (Admin only)
 */
export async function getInquiries(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/contact?${queryString}` : '/contact';
    return fetchAPI(endpoint);
}

/**
 * Update inquiry status (Admin only)
 */
export async function updateInquiry(id, data) {
    return fetchAPI(`/contact/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

// ==================== HEALTH CHECK ====================

/**
 * Check API health
 */
export async function checkHealth() {
    return fetchAPI('/health');
}
