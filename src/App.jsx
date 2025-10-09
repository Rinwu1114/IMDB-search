import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import { SearchProvider} from './Components/Navbar/SearchContext'
import Movies from './Pages/Movies/Movies'
import MovieDetails from './Pages/MovieDetails/MovieDetails'


function App() {

  return (
    <>
    <SearchProvider>
      <Navbar />
      <Routes>
        <Route path='/' element= { <Home />} />
        <Route path='/movies' element= { <Movies/>} />
        <Route path= '/moviedetails/:id' element= {<MovieDetails/>} />
      </Routes>
    </SearchProvider>
    </>
  )
}

export default App
