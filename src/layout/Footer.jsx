import React from 'react'
import { FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className='bg-[#2d2d30] w-full py-20 flex md:flex-row flex-col px-16 items-start md:items-center justify-center md:justify-around'>
      <aside className='text-left'>
        <h1 className='text-white font-bold text-2xl'><a href="/">Trendo</a></h1>
        <p className='text-neutral-200'>Shop Today, Lead Tomorrow</p>
      </aside>
      <div className='text-white flex flex-col'>
        <a href="/">Home</a>
        <a href="/all-products">All Products</a>
      </div>
      <nav className='text-white'>
        <h6 className="font-medium mb-4 text-left md:text-center">Social</h6>
        <div className="grid grid-flow-col gap-4 font-semibold text-2xl">
          <a href="https://twitter.com"><FaTwitter /></a>
          <a href="https://youtube.com"><FaYoutube /></a>
          <a href="https://facebook.com"><FaFacebook /></a>
        </div>
      </nav>
    </footer>
  )
}
