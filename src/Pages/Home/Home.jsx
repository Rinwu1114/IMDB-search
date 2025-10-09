import React from 'react'
import MovieRows from '../../Components/MovieRows/MovieRows'
import './Home.css'

const Home = () => {
  return (
    <div className='home'>
        <div className="welcome">
        <h1>Welcome to <span className="orange">Movies!</span></h1>
        <h2>Millions of <span className="orange">movies</span> and <span className="orange">TV shows</span> to discover, all in one convenient spot.</h2>
        </div>
      <div className="movie__rows">
        <MovieRows title={"Popular Movies"} category={"popular"}/>
        <MovieRows title={"Top Rated"} category={"top_rated"}/>
        <MovieRows title={"Now Playing"} category={"now_playing"}/>
        <MovieRows title={"Upcoming"} category={"upcoming"}/>
      </div>
    </div>
  )
}

export default Home
