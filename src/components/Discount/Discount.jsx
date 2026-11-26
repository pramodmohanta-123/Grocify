import React from 'react'
import Button from '../Button/Button'
import FreshFruit from '../../assets/fresh-fruits.png'

const Discount = () => {
  return (
    <section className='bg-zinc-100 bg-contain bg-no-repeat bg-right' style={{backgroundImage:`url(${FreshFruit})`}}>
      <div className='md:bg-transparent bg-zinc-100 flex md:flex-row flex-col max-w-[1400px] mx-auto px-10 py-10'>
        <span className='md:text-9xl text-6xl font-bold text-orange-500 transform md:-rotate-90 h-fit md:self-center'>
          20%
        </span>
        <div>
          <h3 className='md:text-7xl text-4xl font-bold text-zinc-800'>First Order Discount!</h3>
          <p className='text-zinc-600 py-6'>Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.</p>
          <Button content="Get a Discount"/>
        </div>
      </div>
    </section>
  )
}

export default Discount
