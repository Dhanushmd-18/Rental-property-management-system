import api from '../api/axios';

export const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
};

export const register = (userData) => api.post('/auth/register', userData);

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};