import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './page/Home'
import Footer from './components/Footer'
import Rooms from './page/Rooms'
import Exprience from './page/Exprience'
import About from './page/About'
import Roomdetail from './page/Roomdetail'
import MyBookings from './page/MyBookings'
import ProtectedRoute from './components/ProtectedRoute'   

const App = () => {
  return (
    <div>
      <Navbar />

      <div className='min-h-[70vh]'>
        <Routes>
          <Route path="/" element={<Home/> }/>
          <Route path="/rooms" element={<Rooms/> }/>
          <Route path="/experience" element={<Exprience/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/rooms/:id" element={<Roomdetail/>} />
          
           {/* Protected Route  */}
          <Route 
            path="/my-bookings" 
            element={
              <ProtectedRoute>
                <MyBookings/>
              </ProtectedRoute>
            } 
          />

        </Routes>
      </div>

      <Footer/>
    </div>
  )
}

export default App;
