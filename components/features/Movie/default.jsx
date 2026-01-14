import React, { useEffect, useState } from 'react';
import PropTypes from '@arc-fusion/prop-types';

const MovieList = ({ customFields }) => {
    const [movieData, setMovieData] = useState([]);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await fetch(
                    `https://www.omdbapi.com/?i=tt3896198&apikey=c4a9959b&t=${customFields.Title}`
                );
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setMovieData(data || []);
                
            } catch (error) {
                console.error("Error fetching movie data:", error);
            }
        }

        fetchMovies();
    }, [customFields.Title]);
    
    return (
        <div>
            <h1>Movie Data</h1>
            <b>Title:</b><p>{movieData.Title}</p>
            <b>Year:</b><p>{movieData.Year}</p>
            <b>Genre:</b><p>{movieData.Genre}</p>
        </div>
    );
}

MovieList.propTypes = {
    customFields: PropTypes.shape({
        Title: PropTypes.string.tag({
            label: 'movieTitle',
            description: 'Search the movie for title',
        }),
    }),
}

export default MovieList;