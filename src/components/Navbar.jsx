import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="font-bold text-xl text-indigo-600">工具站</Link>
        <nav className="space-x-4">
          <Link to="/" className="text-gray-600 hover:text-indigo-600">首页</Link>
          <Link to="/tool" className="text-gray-600 hover:text-indigo-600">示例工具</Link>
        </nav>
      </div>
    </header>
  )
}
