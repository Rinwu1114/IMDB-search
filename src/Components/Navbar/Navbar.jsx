import React, { useState, useRef, useContext, use } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import axios from "axios";
import SearchIcon from "./SearchIcon";
import { SearchContext } from "./SearchContext";
import logo from "../../assets/nicubunu-Film.svg"
import Home from "../../Pages/Home/Home";

const Navbar = () => {
  const [showSearchInput, setShowSearchInput] = useState(false);
  const searchInputRef = useRef();

  const { setSearchQuery } = useContext(SearchContext);
  const navi = useNavigate();

  const handleSearch = async (event) => {
    const results = event.target.value;
    const response = await axios.get(
      `http://www.omdbapi.com/?apikey=eae28b65&t=${results}`
    );
    setSearchQuery(response.data);
    console.log(response.data);

    navi("/movies");
  };

  const handleSearchIconClick = () => {
    setShowSearchInput(true);
    setTimeout(() => {
      if (searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, 1);
  };

  const handleSearchBlur = () => {
    setShowSearchInput(false);
  };

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      const query = event.target.value.trim();
      if (query) {
        setSearchQuery(query);
        navi("/movies");
      }
    }
  }

  return (
    <nav>
      <div className="nav__container">
        <div className="nav__container--left">
          <div className="logo">
            <Link to={"/"} className="logo__link">
            <img src={logo}/>
            </Link>
          </div>
          <div
            className={`search__icon ${
              showSearchInput
                ? " search__icon--hidden"
                : "search__icon--visible"
            }`}
            onClick={handleSearchIconClick}
          >
            <SearchIcon className="search__icon--img" />
          </div>
          <div className="searchbar">
            <input
              type="text"
              className={`searchbar__input ${
                showSearchInput ? " searchbar__input--active" : ""
              }`}
              ref={searchInputRef}
              onBlur={handleSearchBlur}
              placeholder="Search for a movie"
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>

        <div className="nav__container--right">
          <ul className="nav__links--right">
            <li className="link__list--right">
              <Link to="/" className="link">
                Home
              </Link>
            </li>
            <li className="link__list--right">
              <Link to="/movies" className="link">
                Movies
              </Link>
            </li>
            <li className="link__list--right">
              <Link to="/advanced_search" className="link">
                Advanced Search
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
