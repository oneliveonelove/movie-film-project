const fs = require('fs');
const path = require('path');
const multer = require('multer');
const pool = require('../db');

// Cấu hình Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        cb(null, uniqueSuffix + ext);
    }
});

exports.upload = multer({ storage });

exports.uploadMovie = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
        const { title, description } = req.body;
        const filePath = req.file.filename;
        const uploaderId = req.user.id; // Lấy từ middleware xác thực

        // Lưu thông tin phim vào database
        await pool.execute(
            'INSERT INTO movies (title, description, file_path, uploader_id) VALUES (?, ?, ?, ?)',
            [title, description, filePath, uploaderId]
        );

        res.status(201).json({ message: 'Movie uploaded successfully' });
    } catch (err) {
        console.error('Upload error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.getMovies = async (req, res) => {
    try {
        // Lấy danh sách phim, không cần thông tin người upload
        const [movies] = await pool.execute(`
      SELECT id, title, description, file_path 
      FROM movies
    `);
        res.json(movies);
    } catch (err) {
        console.error('Error fetching movies:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.streamMovie = (req, res) => {
    const { filename } = req.params;
    const filePath = path.join(__dirname, '../uploads', filename);

    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        return res.status(404).json({ error: 'File not found' });
    }

    // Kiểm tra quyền truy cập
    if (!req.user) {
        return res.status(403).json({ error: 'Access denied' });
    }

    try {
        const stat = fs.statSync(filePath);
        const fileSize = stat.size;
        const range = req.headers.range;

        if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

            const chunkSize = end - start + 1;
            const file = fs.createReadStream(filePath, { start, end });
            const head = {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunkSize,
                'Content-Type': 'video/mp4',
            };

            res.writeHead(206, head);
            file.pipe(res);
        } else {
            const head = {
                'Content-Length': fileSize,
                'Content-Type': 'video/mp4',
            };
            res.writeHead(200, head);
            fs.createReadStream(filePath).pipe(res);
        }
    } catch (err) {
        console.error('Streaming error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};