import axios from 'axios';

// Tạo instance mặc định
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Interceptor để tự động thêm token vào header
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// Export cả instance và các phương thức
export const apiInstance = api;

export default {
    register: (data) => api.post('/register', data),
    login: (data) => api.post('/login', data),
    getMovies: () => api.get('/movies'),
    uploadMovie: (formData) => api.post('/movies/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }),
    // Trả về URL streaming cơ bản
    streamMovie: (filename) => `${api.defaults.baseURL}/movies/stream/${filename}`
};