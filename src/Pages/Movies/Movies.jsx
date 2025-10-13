import React, { use, useContext, useEffect, useState } from "react";
import { SearchContext } from "../../Components/Navbar/SearchContext";
import axios from "axios";
import "./Movies.css";
import RippedFilm from "../../assets/nicubunu-Film.svg";
import StartSearch from "../../assets/film-start-circle.png";
import { Link } from "react-router-dom";

const Movies = () => {
  const API_KEY = "5239bb21e1648f171bc7f2c321418da5";
  const { searchQuery } = useContext(SearchContext);

  const [moviesResults, setMoviesResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchQuery) {
      setMoviesResults([]);
      setLoading(false);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchQuery}`
        );
        console.log(response.data.results);

        if (response.data.results && response.data.results.length > 0) {
          setMoviesResults(response.data.results);
        } else {
          setMoviesResults([]);
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [searchQuery]);

  if (!searchQuery) {
    console.log(searchQuery);
    return (
      <div className="movie__start">
        <h1 className="start__heading">Search a movie to get started</h1>
        <img src={StartSearch} alt="" className="start__img" />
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
  if (!moviesResults || moviesResults.length === 0) {
    return (
      <div className="movie__none">
        <div className="movie__none--loaded">
          <h1 className="none__heading">
            No results found for "{searchQuery}"
          </h1>
          <img src={RippedFilm} alt="" className="none__img" />
        </div>
      </div>
    );
  }

  return (
    <>
      <h1 className="title"> Search Results For: {searchQuery} </h1>
      <div className="movie__container">
        {moviesResults.slice(0, 6).map((movie, id) => (
            <Link
                to={`/moviedetails/${movie.id}`}
                    key={id}
                    className="movie__card">
                <div className="movie__card" key={id}>
            <img
              src={
                  movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "https://via.placeholder.com/500x750?text=No+Image"
                }
                alt={movie.title}
                className="movie__poster"
                loading="lazy" />
            <div className="movie__info">
              <h3>{movie.title}</h3>
              <p>{movie.release_date}</p>
            </div>
          </div>
                </Link>
        ))}
      </div>
    </>
  );
};

export default Movies;
