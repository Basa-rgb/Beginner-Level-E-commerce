import React from 'react'
import BannerImg from "../assets/img/banner/b2.jpg"

const Banner = () => {
  return (
    <section className='pb-20 w-full '>
      <div className='relative'>
        <img src={BannerImg} alt=""
        className='w-full object-cover' />
        <div className='absolute inset-0 flex flex-col justify-center items-center text-center'>
        <p className=' text-sm md:text-lg font-semibold text-white  '>Repair Service</p>
        <h1 className='text-sm md:text-3xl text-white font-bold'>Up to <span className='text-red-600'>70% Off</span> - All T-shirts & Accessories</h1>
    
        <a href='#' className=' px-1 py-1 md:px-5 md:py-3 md:mt-3 font-semibold bg-white rounded-md hover:bg-blue-500 hover:text-white transition-transform duration-300'>Explore More</a>
        </div>
      </div>
    </section>
  )
}

export default Banner
