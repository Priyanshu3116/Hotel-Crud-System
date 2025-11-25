import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from '../pages/Home'
import AddHotel from '../pages/AddHotel'
const AllRoutes = () => {
  return (
<Routes>
    
        <Route path='/' element={<Home/>} />
        <Route path='/add' element={<AddHotel/>} />
        <Route path='/edit/:id' element={<AddHotel/>} />
        
    
</Routes>
)
}

export default AllRoutes