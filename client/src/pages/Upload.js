import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Upload() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        file: null
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        if (e.target.name === 'file') {
            setFormData({ ...formData, file: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.file) {
            setError('Please select a video file');
            return;
        }

        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('file', formData.file);

        try {
            await api.uploadMovie(data);
            setSuccess('Movie uploaded successfully!');
            setError('');
            // Reset form
            setFormData({ title: '', description: '', file: null });
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Upload failed');
        }
    };

    return (
        <div className="upload-page">
            <h2>Upload Movie</h2>
            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}

            <form onSubmit={handleSubmit} className="upload-form">
                <input
                    type="text"
                    name="title"
                    placeholder="Movie Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />
                <div className="file-input">
                    <label>Select Video File:</label>
                    <input
                        type="file"
                        name="file"
                        accept="video/*"
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit">Upload Movie</button>
            </form>
        </div>
    );
}

export default Upload;