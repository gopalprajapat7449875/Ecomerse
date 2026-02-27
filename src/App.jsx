import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from '../public/common/Home'
import { Route, Routes } from 'react-router-dom'
import About from '../public/common/About'
import Product from '../public/common/Product'
import Contact from '../public/common/Contact'
import ProductDetial from '../public/common/Product-Detial'
import Mycart from '../public/common/My-cart'
import CheckoutPage from '../public/common/CheckoutPage'


function App() {


  return (
    <>

      <Routes>
        <Route path='/' element={<Home />} ></Route>
        <Route path='/about-us' element={<About />} ></Route>
        <Route path='/product' element={<Product />} ></Route>
        <Route path='/contact-us' element={<Contact />} ></Route>
        <Route path='/product/:slug' element={<ProductDetial />} ></Route>
        <Route path='/my-cart-page' element={<Mycart />} ></Route>
        <Route path='/checkout' element={<CheckoutPage />} ></Route>




      </Routes>


    </>
  )
}

export default App
