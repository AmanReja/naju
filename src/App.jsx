import React from 'react'
import Home from './Pages/Home'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbers/Navbar';
import Footer from './Components/Footer';

const App = () => {
  return (
    <>
      <Navbar />
<Outlet/>
<Footer/>
    </>
  )
}

export default App
