import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'

import Home from './components/Home'
import AddProduct from './components/AddProduct'

const App = () => {
  return (
    <Router>
      <nav className='bg-gray-800 shadow-lg p-4'>
        <ul className='flex gap-6 text-white'>
          <li>
            <Link to='/' className='hover:text-gray-300'>Home</Link>
          </li>
          <li>
            <Link to='/addproduct' className='hover:text-gray-300'>Add Product</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/addproduct' element={<AddProduct />} />
      </Routes>
    </Router>
  )
}

export default App
