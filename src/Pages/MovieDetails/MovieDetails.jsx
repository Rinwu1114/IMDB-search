import React, { useEffect, useState } from "react";
import "./MovieDetails.css";
import { useParams } from "react-router-dom";
import tmdb from "../../Components/tmdb";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await tmdb.get(`/movie/${id}`, {
          params: {
            append_to_response: "videos,images",
          },
        });
        console.log("Fetched data:", response.data);
        setMovie(response.data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  console.log(movie);

  if (loading) {
    return <div className="movie__details--loading">Loading...</div>;
  }
  if (!movie) {
    return <div className="movie__details--none">Movie Not Found</div>;
  }
  return (
    <div className="movie__details">
      <img src={`https://image.tmdb.org/t/p/w500` + movie.poster_path} alt="" className="movie__poster--details"/>
      <ul className="movie__details--list">
      <h1 className="movie__title--details orange">{movie.title}</h1>
        <li className="details__list"><span className="bold orange">Overview:</span> {movie.overview}</li>
        <li className="details__list"><span className="bold orange">Release Date:</span> {movie.release_date}</li>
        <li className="details__list"><span className="bold orange">Runtime:</span> {movie.runtime} minutes</li>
        <li className="details__list">
          <span className="bold orange">Genres:</span>{" "}
          {movie.genres && movie.genres.map((genre) => genre.name).join(", ")}
        </li>
        <li className="details__list">
          <span className="bold orange">Languages:</span>{" "}
          {movie.spoken_languages &&
            movie.spoken_languages
              .map((spoken_languages) => spoken_languages.english_name)
              .join(", ")}
        </li>
        <li className="details__list"><span className="bold orange">Budget</span> ${movie.budget}</li>
        <li className="details__list">{}</li>
      </ul>
    </div>
  );
};

export default MovieDetails;
