import React from 'react'

const Foot = () => {
  return (
    <div className='h-[70px] bg-stone-200 border-t-2 border-stone-600 flex items-center justify-center'>
      <a href='https://portfolio-fawn-eight-16.vercel.app/home'>
      <div className='flex items-center justify-center gap-2 cursor-pointer'>
        <img src='p-logo.png' alt='p-image' className='h-10  rounded-3xl'/>
        <h1 className='text-lg font-semibold text-stone-800'> Prabhas's Portifolio</h1>
      </div></a>
    </div>
  )
}

export default Foot
