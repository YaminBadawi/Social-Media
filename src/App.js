import React from 'react'
import Login from './Login'
import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Sign from './Sign';
import Feed from './Feed';
import Profile from './Profile';



function App() {
  return (
  <BrowserRouter>
  <Routes>
    
    <Route path='/' element={<Login/>}></Route>
    <Route path='/Sign' element={<Sign/>}></Route>
    <Route path='/Login' element={<Login/>}></Route>
    <Route path='/Feed' element={<Feed/>}></Route>
    <Route path='/Profile' element={<Profile/>}></Route>
   
      </Routes>
  </BrowserRouter>
  
  )
}

export default App