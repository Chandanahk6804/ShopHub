import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Checkout from './pages/Checkout'
import Auth from './pages/Auth'
import Navbar from './components/Navbar'
import AuthProvider from './context/AuthContext'
import CartProvider from './context/CartContext'
import ProductDetail from './pages/ProductDetail'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/auth' element={<Auth/>}/>
        <Route path='/products/:id' element={<ProductDetail/>}/>
      </Routes>
    </div>
    </CartProvider>
    </AuthProvider>
  )
}

export default App
