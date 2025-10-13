import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import { SearchProvider} from './Components/Navbar/SearchContext'
import Movies from './Pages/Movies/Movies'
import MovieDetails from './Pages/MovieDetails/MovieDetails'
import AdvancedSearch from './Pages/AdvancedSearch/AdvancedSearch'
import Footer from './Components/Footer/Footer'


function App() {

  return (
    <>
    <SearchProvider>
      <Navbar />
      <Routes>
        <Route path='/' element= { <Home />} />
        <Route path='/movies' element= { <Movies/>} />
        <Route path= '/moviedetails/:id' element= {<MovieDetails/>} />
        <Route path= '/advanced_search' element= {<AdvancedSearch/>} />
      </Routes>
      <Footer />
    </SearchProvider>
    </>
  )
}

export default App
