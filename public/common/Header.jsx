import React, { useContext, useState } from 'react'
import { HiAdjustmentsHorizontal } from 'react-icons/hi2'
import { Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { CartApi } from './comoncontext/ContextFile'

export default function Header() {


  const { Itemscart,Login, setlogin } = useContext(CartApi);
 


  const [open, setopen] = useState(false)
  return (
    <>
      <ToastContainer />
      <nav className="bg-white sticky w-full z-20 top-0 start-0 border-b border-default">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-6">
          <a

            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="/src/assets/logo.jpg"
              className="w-26"
              alt="Flowbite Logo"
            />

          </a>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">

            <Link to={'/my-cart-page'}>


              <button
                type="button"
                className="text-white mr-3 relative bg-green-600 hover:bg-green-900 rounded-xl box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
              >
                My Cart <span className="absolute -top-2 -left-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {Itemscart.length}
                </span>
              </button>
            </Link>



            <button

              onClick={() => setlogin(!Login)}
              type="button"
              className="text-white bg-green-600 hover:bg-green-900 rounded-xl box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
            >
              {Login ? 'logout' : 'login'}
            </button>

            <button className='text-[20px ] font-bold sm:block md:hidden '>

              <HiAdjustmentsHorizontal onClick={() => setopen(!open)} />
            </button>
            {open && <div className='w-50 h-[100%] top-0 translate-x-[12%] duration-300 ease-in-out fixed z-99 bg-neutral-300  py-15 '> <span className='py-6 ' > <HiAdjustmentsHorizontal onClick={() => setopen(!open)} /></span>
              <ul>
                <Link to={'/'}>
                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> Home </li>

                </Link>

                <Link
                  to={'/about-us'}>
                  <li className='text-[18px] font-medium py-3 text-center  hover:cursor-pointer'> About </li>
                </Link>

                <Link
                  to={'/product'}>
                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> Product </li>
                </Link>
                <Link
                  to={'/contact-us'}>

                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> Contact </li>
                </Link>

                <Link to={'/my-cart-page'}>
                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> My Cart </li>
                </Link>
              </ul>
            </div>}

            <div className='w-50 h-screen  -translate-x-[690%]  fixed z-99 bg-neutral-300  py-3 '>
              <ul>
                <Link to={'/'}>
                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> Home </li>

                </Link>

                <Link
                  to={'/about-us'}>
                  <li className='text-[18px] font-medium py-3 text-center  hover:cursor-pointer'> About </li>
                </Link>

                <Link
                  to={'/product'}>
                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> Product </li>
                </Link>
                <Link
                  to={'/contact-us'}>

                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> Contact </li>
                </Link>

                <Link to={'/my-cart-page'}>
                  <li className='text-[18px] font-medium py-3 text-center hover:cursor-pointer '> My Cart  </li>
                </Link>
              </ul>
            </div>
          </div>
          <div
            className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
            id="navbar-sticky"
          >
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
              <li>
                <Link to={'/'}
                  className="block py-2 px-3  hover:text-green-900  text-black bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0"
                  aria-current="page" >
                  Home
                </Link>


              </li>
              <li>
                <Link
                  to={'/about-us'}
                  className="block py-2 px-3  hover:text-green-900  text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to={'/product'}
                  className="block py-2 px-3  hover:text-green-900  text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                >
                  Product
                </Link>
              </li>
              <li>
                <Link
                  to={'/contact-us'}
                  className="block py-2 px-3  hover:text-green-900  text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav >




    </>
  )
}
