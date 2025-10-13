import React, { useEffect, useState } from "react";
import "./AdvancedSearch.css";
import { Link } from "react-router-dom";
import tmdb from "../../Components/tmdb";

const AdvancedSearch = () => {
  const [filters, setFilters] = useState({
    query: "",
    genre: "",
    minRuntime: "",
    maxRuntime: "",
    minYear: "",
    maxYear: "",
    minRating: "",
  });

  const [genres, setGenres] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await tmdb.get("/genre/movie/list");
        setGenres(response.data.genres || []);
      } catch (err) {
        console.error("Failed to fetch genres", err);
      }
    };

    fetchGenres();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const {
        query,
        genre,
        minRuntime,
        maxRuntime,
        minYear,
        maxYear,
        minRating,
      } = filters;

      const params = {
        sort_by: "popularity.desc",
        with_genres: genre || undefined,
        "primary_release_date.gte": minYear ? `${minYear}-01-01` : undefined,
        "primary_release_date.lte": maxYear ? `${maxYear}-12-31` : undefined,
        "with_runtime.gte": minRuntime || undefined,
        "with_runtime.lte": maxRuntime || undefined,
        "vote_average.gte": minRating || undefined,
      };

      let response;
      if (query) {
        response = await tmdb.get(`/search/movie`, { params: { query } });
      } else {
        response = await tmdb.get("/discover/movie", { params });
      }

      setFilteredResults(response.data.results || []);
    } catch (error) {
      console.error("Error fetching filtered results:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advancedsearch">
      <h1 className="advanced__search--title">Advanced Search</h1>

      <div className="advanced__search--form">
        <form onSubmit={handleSubmit} className="search__form">
          <div className="filters">
            <div className="title__filters">
              <label className="main__title">Movie Title</label>
              <input
                type="text"
                name="query"
                value={filters.query}
                onChange={handleInputChange}
                className="search__input"
              />
            </div>
            <div className="genre__filters">
              <label className="genre__title">Genre</label>
              <select
                name="genre"
                value={filters.genre}
                onChange={handleInputChange}
              >
                <option value="" className="genre__options">
                  Any
                </option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="search__filters">
              <label>Min Year</label>
              <input
                type="number"
                name="minYear"
                value={filters.minYear}
                onChange={handleInputChange}
              />

              <label>Max Year</label>
              <input
                type="number"
                name="maxYear"
                value={filters.maxYear}
                onChange={handleInputChange}
              />

              <label>Min Runtime (min)</label>
              <input
                type="number"
                name="minRuntime"
                value={filters.minRuntime}
                onChange={handleInputChange}
              />

              <label>Max Runtime (min)</label>
              <input
                type="number"
                name="maxRuntime"
                value={filters.maxRuntime}
                onChange={handleInputChange}
              />

              <label>Min Rating</label>
              <input
                type="number"
                step="0.1"
                name="minRating"
                value={filters.minRating}
                onChange={handleInputChange}
              />
            </div>
            <button type="submit" disabled={loading} className="submit">
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>
      </div>

      <div className="search__results">
        {filteredResults.length === 0 && <p>No results</p>}
        {filteredResults.map((movie) => (
          <div className="result" key={movie.id}>
            <Link to={`/moviedetails/${movie.id}`} className="results__link">
              <img
                src={`https://image.tmdb.org/t/p/w500` + movie.poster_path}
                alt=""
                className="movie__poster--result"
              />
              {movie.title || movie.name}
            </Link>
            <div className="result__details">
              Release Date: {movie.release_date}{" "}
              <div className="rating">Rating: {movie.vote_average}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvancedSearch;
