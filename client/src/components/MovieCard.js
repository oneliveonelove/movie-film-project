import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
    return (
        <div className="movie-card">
            <div className="movie-content">
                <h3>{movie.title}</h3>
                <p className="description">{movie.description}</p>
                <Link to={`/watch/${movie.file_path}`} className="watch-btn">
                    Watch Now
                </Link>
            </div>
        </div>
    );
}

export default MovieCard;