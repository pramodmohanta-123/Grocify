import React from 'react'

const Banner = ({title,BgImage}) => {
  return (
    <div className='h-[50vh] flex justify-center items-center mt-25 bg-center bg-cover relative'
    style={{backgroundImage:`url(${BgImage})`}}>
      <h2 className='text-zinc-800 text-5xl bg-white rounded-xl p-5 font-bold z-10'>{title}</h2>
      <div className='bg-black/50 absolute inset-0'></div>
    </div>
  )
}

export default Banner
