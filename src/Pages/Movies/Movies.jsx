import React, { use, useContext, useEffect, useState } from "react";
import { SearchContext } from "../../Components/Navbar/SearchContext";
import axios from "axios";
import "./Movies.css";

const Movies = () => {
  const { searchQuery } = useContext(SearchContext);

  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchQuery) {
      setFilteredMovies([]);
      setLoading(false);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://www.omdbapi.com/?apikey=eae28b65&s=${searchQuery}`
        );
        console.log(response.data);
    setTimeout(() => {
if (response.data.Response === "True") {
          setFilteredMovies(response.data.Search);
        } else {
          setFilteredMovies([]);
        }
        setLoading(false);
    }, 115000);
        
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        
      }
    };
    fetchMovies();
  }, [searchQuery]);

  if (!searchQuery) {
    return (
      <div className="movie__start">
        <h1 className="start__heading">Search a movie to get started</h1>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="movie__container--loading">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="movie__loading" key={index}>
            <div className="movie__poster--loading"></div>
            <div className="movie__info--loading">
              <ul className="info__list--loading">
                <li className="info__list--details--loading"></li>
                <li className="info__list--details--loading"></li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if(!filteredMovies || filteredMovies.length === 0) {
    return(
        <div className="movie__none">
            <div className="movie__none--loaded">
                <h1 className="none__heading">
                    No results found for "{searchQuery}"
                </h1>

            </div>
        </div>
    );
}

  return (
    <>
      <h1 className="title"> Search Results For: {searchQuery} </h1>
      <div className="movie__container">
        {filteredMovies.slice(0, 6).map((movie, imdbID) => (
          <div className="movie__card" key={imdbID}>
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="movie__poster"
            />
            <div className="movie__info">
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;
