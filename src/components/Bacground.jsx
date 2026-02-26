import React from 'react'
import { assets, cities } from '../assets/assets'

const Bacground = () => {
  return (
    <div className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/bac3.jpg")] bg-no-repeat bg-cover bg-center h-screen'>
      

     <h1 className='font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-[56px] font-bold md:font-extrabold max-w-xl mt-4'>
        Dream big. StayEasy. ✨
     </h1>

     <p className='max-w-130 mt-2 text-sm md:text-base'>
         Experience handpicked hotels and resorts where comfort meets elegance. Your perfect stay begins with us.
     </p>
     

     
     </div>
  )
}

export default Bacground