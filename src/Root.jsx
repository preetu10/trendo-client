import React from 'react'
import Navbar from './layout/Navbar'
import Footer from './layout/Footer'
import { ToastContainer } from 'react-toastify'
import { Outlet } from 'react-router-dom'

export default function Root() {
  return (
    <>
    <div className='bg-[#F8FAFC]'>
      <div className="max-w-7xl mx-auto min-h-screen">
        <Navbar />
        <Outlet />
      </div>
      <Footer />
      <ToastContainer />
      </div>
    </>
  )
}

