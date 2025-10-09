import React, { use, useEffect, useRef, useState } from "react";
import "./MovieRows.css";
import tmdb from "../tmdb";
import { Link } from "react-router-dom";

const MovieRows = ({ title, category }) => {
  const [movies, setMovies] = useState([]);

  const movieRef = useRef();

  useEffect(() => {
    const scrollX = movieRef.current;
    const handlewheel = (event) => {
      event.preventDefault();
      scrollX.scrollBy({
        left: event.deltaY * 4,
        behavior: "smooth",
      });
    };

    scrollX.addEventListener("wheel", handlewheel, { passive: false });

    return () => {
      scrollX.removeEventListener("wheel", handlewheel);
    };
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await tmdb.get(`/movie/${category}`);
        setMovies(response.data.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, []);

  return (
    <>
      <div className="movies">
        <h2 className="title--row">{title ? title : "Popular"}</h2>
        <div className="row__list" ref={movieRef}>
          {movies.map((movie, id) => {
            return (
              <Link
                to={`/moviedetails/${movie.id}`}
                key={id}
                className="movie__card"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500` + movie.poster_path}
                  alt=""
                  className="movie__poster--row"
                />
                <p className="movie__title--row">{movie.title}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MovieRows;
