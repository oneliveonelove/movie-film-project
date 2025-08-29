require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Kết nối database
require('./db');

// Cấu hình CORS chi tiết
const corsOptions = {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Phục vụ file tĩnh từ thư mục uploads
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api', require('./routes/auth'));
app.use('/api/movies', require('./routes/movies'));

// Xử lý lỗi
app.use((err, req, res, next) => {
    console.error('Error:', {
        path: req.path,
        method: req.method,
        body: req.body,
        error: err.stack
    });

    // Multer errors
    if (err.name === 'MulterError') {
        return res.status(400).json({ error: err.message });
    }

    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));