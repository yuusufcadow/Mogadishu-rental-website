import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Rent from './pages/Rent'
import RentalDetails from './components/Rent/RentalDetails'
import Blogs from './pages/Blogs'
import BlogDetails from './components/Blogs/BlogDetails'
import Contact from './pages/Contact'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/rent' element={<Rent/>}/>
         <Route path="/rental/:id" element={<RentalDetails />} />
         <Route path='/blogs' element={<Blogs />} />
         <Route path='/blogs/:id' element={<BlogDetails />} />
         <Route path='/contact' element={<Contact />} />
      </Routes>

    </div>
  )
}

export default App
