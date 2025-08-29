const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middlewares/auth');
const { upload, uploadMovie, getMovies, streamMovie } = require('../controllers/movieController');

router.get('/', verifyToken, getMovies);
router.post('/upload', verifyToken, isAdmin, upload.single('file'), uploadMovie);
router.get('/stream/:filename', verifyToken, streamMovie);

module.exports = router;