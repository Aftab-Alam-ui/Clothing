import React from 'react'
import heroImg from '../../assets/rabbit-hero2.webp'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='relative overflow-hidden'>

      {/* IMAGE */}
      <img
        src={heroImg}
        alt='Clothing Store'
        className='w-full h-[85vh] sm:h-[90vh] lg:h-screen object-cover'
      />

      {/* DARK OVERLAY */}
      <div className='absolute inset-0 bg-black/35'></div>

      {/* CONTENT */}
      <div className='absolute inset-0 flex items-center'>

        <div className='max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-16'>

          <div className='max-w-xl text-white'>

            {/* SMALL LABEL */}
            <p className='text-[11px] sm:text-xs uppercase tracking-[5px] mb-5 text-gray-200'>
              Summer 2026 Collection
            </p>

            {/* TITLE */}
            <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight'>
              Vacation
              <br />
              Ready
            </h1>

            {/* DESCRIPTION */}
            <p className='mt-6 text-sm sm:text-base md:text-lg text-gray-200 leading-7 max-w-md'>
              Discover premium vacation outfits designed for
              comfort, elegance, and effortless summer style.
            </p>

            {/* BUTTONS */}
            <div className='flex flex-col sm:flex-row gap-4 mt-8'>

              <Link
                to='/collection/all'
                className='h-12 px-8 rounded-full bg-white text-black
                text-sm sm:text-base font-semibold
                flex items-center justify-center
                hover:bg-gray-200 transition-all duration-300'
              >
                Shop Now
              </Link>

              <Link
                to='/collections/new-arrivals'
                className='h-12 px-8 rounded-full border border-white/70
                text-sm sm:text-base font-semibold
                flex items-center justify-center
                hover:bg-white hover:text-black transition-all duration-300'
              >
                Explore Collection
              </Link>

            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM GRADIENT */}
      <div className='absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/30 to-transparent'></div>
    </section>
  )
}

export default Hero