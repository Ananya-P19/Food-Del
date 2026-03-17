import { useState } from 'react'
import React from 'react'
import Navbar from './components/Navbar/Navbar'
import './App.css'

const App = () => {
  return (
    <div className='app'>
      <Navbar/>
    </div>
  )
}
export default App
// A simple component to show how they work
const MenuIndicators = () => {
  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      {/* Veg Indicator */}
      <div className="veg-non-veg-icon veg">
        <div className="dot"></div>
      </div>

      {/* Non-Veg Indicator */}
      <div className="veg-non-veg-icon non-veg">
        <div className="dot"></div>
      </div>
    </div>
  );
};