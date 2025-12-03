import React from 'react'
import Banner from './Banner'
import ProductsShowcase from './ProductsShowcase'
import Contact from './Contact'

export default function Home() {
  return (
    <div className=''>
        <Banner>
        </Banner>
        <ProductsShowcase></ProductsShowcase>
        <Contact></Contact>
    </div>
  )
}
