import React from 'react'
import { ArrowRight } from 'lucide-react'
const OneTwoButton = () => {
  return (
    <section className='p-10 w-full'>
    <div className='flex justify-center items-center gap-3'>
      <button className='bg-green-700 py-3 px-6 rounded-md cursor-pointer hover:scale-105 transition-transform duration-300'>1</button>
      <button className='bg-green-700 py-3 px-6 rounded-sm cursor-pointer hover:scale-105 transition-transform duration-300'>2</button>
      <button className='bg-green-700 py-3 px-6 rounded-md cursor-pointer hover:scale-105 transition-transform duration-300'>
        <ArrowRight />
      </button>

    </div>
    </section>
  )
}

export default OneTwoButton
