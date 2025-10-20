import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Tool from './pages/Tool'
import Navbar from './components/Navbar'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tool" element={<Tool />} />
        </Routes>
      </main>
    </div>
  )
}
