const API_URL = 'http://localhost:5000/api';

const fetchAPI = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            ...options,
            body: options.body ? JSON.stringify(options.body) : undefined
        });

        const data = await response.json();

        if (!response.ok) {
            const error = new Error(data.errors?.[0] || data.message || 'Server error');
            error.response = { data, status: response.status };
            error.errors = data.errors || ['Server error'];
            throw error;
        }

        return data;
    } catch (error) {
        if (error instanceof Error) throw error;

        const wrappedError = new Error(error?.errors?.[0] || 'Network error');
        wrappedError.response = { data: error };
        wrappedError.errors = error?.errors || ['Network error'];
        throw wrappedError;
    }
};

export const api = {
    register: (data) => fetchAPI('/admin/register', { method: 'POST', body: data }),
    login: (data) => fetchAPI('/admin/login', { method: 'POST', body: data }),
    logout: () => fetchAPI('/admin/logout', { method: 'POST' }),
    checkSession: () => fetchAPI('/admin/session'),

    getCandidates: () => fetchAPI('/candidates').then(r => {
        if (r.success && r.data) return r.data;
        if (Array.isArray(r)) return r;
        return [];
    }),
    getCandidate: (id) => fetchAPI(`/candidates/${id}`),
    createCandidate: (data) => fetchAPI('/candidates', { method: 'POST', body: data }),
    updateCandidate: (id, data) => fetchAPI(`/candidates/${id}`, { method: 'PUT', body: data }),
    deleteCandidate: (id) => fetchAPI(`/candidates/${id}`, { method: 'DELETE' }),

    getGrades: () => fetchAPI('/grades'),
    getGrade: (candidateId) => fetchAPI(`/grades/${candidateId}`),
    saveGrade: (data) => fetchAPI('/grades', { method: 'POST', body: data }),

    getPassReport: () => fetchAPI('/reports/pass'),
    getFailReport: () => fetchAPI('/reports/fail'),
    getAllReports: () => fetchAPI('/reports/all'),
    getStats: () => fetchAPI('/reports/stats'),
};