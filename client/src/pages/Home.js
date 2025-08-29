import React, { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import api from '../services/api';
import homeBanner from '../assets/home-banner.jpg'; // Import ảnh

function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await api.getMovies();
                setMovies(response.data);
            } catch (err) {
                setError('Failed to load movies');
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div className="home-page">
            <div className="banner-container">
                <img src={homeBanner} alt="Movie Stream Banner" className="home-banner" />
                <div className="banner-overlay">
                    <h1>Welcome to MovieStream</h1>
                    <p>Thousands of movies at your fingertips</p>
                </div>
            </div>

            <h2>Available Movies</h2>

            {loading ? (
                <div className="loading">Loading movies...</div>
            ) : error ? (
                <div className="error">{error}</div>
            ) : movies.length === 0 ? (
                <div className="empty">No movies available</div>
            ) : (
                <div className="movie-grid">
                    {movies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;