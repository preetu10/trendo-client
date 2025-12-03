import React from 'react'

export default function SectionHeader({title,subtitle}) {
  return (
    <div className='text-center'>
        <hr className='text-amber-600 font-bold text-2xl mt-5'/>
        <h1 className='md:text-3xl text-2xl font-semibold text-[#0F172A] pt-6 '>{title}</h1>
        <p className='text-neutral-700 pb-6 px-4'>{subtitle}</p>
        <hr className='text-amber-600 font-bold text-2xl mb-5'/>
    </div>
  )
}
