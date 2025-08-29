import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiInstance } from '../services/api'; // Sửa import này

function Watch() {
    const { filename } = useParams();
    const videoRef = useRef(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initVideoPlayer = () => {
            const token = localStorage.getItem('token');

            // Sử dụng apiInstance thay vì api
            const baseURL = apiInstance.defaults.baseURL;
            const videoUrl = `${baseURL}/movies/stream/${filename}?token=${token}`;

            if (videoRef.current) {
                videoRef.current.src = videoUrl;

                videoRef.current.onloadeddata = () => {
                    setLoading(false);
                };

                videoRef.current.onerror = () => {
                    setError('Failed to load video');
                    setLoading(false);
                };
            }
        };

        initVideoPlayer();
    }, [filename]);

    return (
        <div className="watch-page">
            {loading && <div className="loading">Loading video...</div>}
            {error && <div className="error">{error}</div>}

            <div className="video-container">
                <video
                    ref={videoRef}
                    controls
                    autoPlay
                    className="video-player"
                >
                    <source src={videoRef.current?.src} type="video/mp4" />
                    <source src={videoRef.current?.src} type="video/webm" />
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    );
}

export default Watch;