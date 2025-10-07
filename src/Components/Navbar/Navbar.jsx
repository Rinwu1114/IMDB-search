import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'
import axios from 'axios'

const Navbar = () => {
  return (
    <nav>
        <div className="nav__container">
            <div className="nav__container--left">
                <div className="logo">
                    enter logo here is  img tag
                </div>
                <div className="search__icon">
                    enter search icon here
                </div>
                <div className="searchbar">
                    enter search bar here
                </div>
            </div>

            <div className="nav__container--right">
                <ul className="nav__links--right">
                    <li className="link__list--right">
                        Home
                    </li>
                    <li className="link__list--right">
                        Movies
                    </li>
                    <li className="link__list--right">
                        Detailed Search
                    </li>
                </ul>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
