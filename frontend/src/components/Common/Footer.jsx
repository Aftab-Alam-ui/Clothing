import React from 'react'
import {
  FiPhoneCall,
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiSend
} from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className='bg-[#fafafa] border-t border-gray-200 mt-20 overflow-hidden'>

      {/* TOP SECTION */}
      <div className='max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 py-14'>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10'>

          {/* BRAND + NEWSLETTER */}
          <div className='lg:col-span-2'>

            <h2 className='text-2xl font-bold tracking-tight text-gray-900 mb-3'>
              CLOTHING.
            </h2>

            <p className='text-sm text-gray-500 leading-6 mb-5 max-w-md'>
              Discover premium fashion crafted for modern lifestyles.
              Get exclusive offers and early access to new collections.
            </p>

            {/* INPUT */}
            <div className='flex items-center border border-gray-300 rounded-full overflow-hidden bg-white max-w-md shadow-sm h-12'>

              <input
                type='email'
                placeholder='Enter your email'
                className='flex-1 px-5 text-sm bg-transparent outline-none'
              />

              <button
                type='submit'
                className='bg-black hover:bg-gray-900 text-white px-5 h-full transition-all duration-300 flex items-center gap-2 text-sm'
              >
                Subscribe
                <FiSend size={14} />
              </button>
            </div>

            <p className='text-xs text-gray-400 mt-3'>
              Sign up and get 10% off your first order.
            </p>
          </div>

          {/* SHOP */}
          <div>

            <h3 className='text-xs font-semibold uppercase tracking-[3px] text-gray-900 mb-5'>
              Shop
            </h3>

            <ul className='space-y-3'>
              {['Women', 'Men', 'Kids', 'Accessories'].map((item) => (
                <li key={item}>
                  <a
                    href='#'
                    className='text-sm text-gray-500 hover:text-black transition duration-300'
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div>

            <h3 className='text-xs font-semibold uppercase tracking-[3px] text-gray-900 mb-5'>
              Customer Care
            </h3>

            <ul className='space-y-3'>
              {[
                'Contact Us',
                'Track Order',
                'Returns & Exchanges',
                'FAQs'
              ].map((item) => (
                <li key={item}>
                  <a
                    href='#'
                    className='text-sm text-gray-500 hover:text-black transition duration-300'
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>

            <h3 className='text-xs font-semibold uppercase tracking-[3px] text-gray-900 mb-5'>
              Contact
            </h3>

            <div className='flex items-start gap-3 mb-6'>

              <FiPhoneCall className='text-gray-500 mt-1 text-sm' />

              <div>
                <p className='text-sm text-gray-900 font-medium'>
                  +91 12345 67890
                </p>

                <p className='text-xs text-gray-500 mt-1'>
                  Mon - Sat, 10AM - 7PM
                </p>
              </div>
            </div>

            {/* SOCIAL ICONS */}
            <div className='flex items-center gap-3'>

              {[
                {
                  icon: <FiInstagram size={16} />,
                  name: 'Instagram'
                },
                {
                  icon: <FiFacebook size={16} />,
                  name: 'Facebook'
                },
                {
                  icon: <FiTwitter size={16} />,
                  name: 'Twitter'
                },
                {
                  icon: <FiLinkedin size={16} />,
                  name: 'LinkedIn'
                }
              ].map((social, index) => (
                <a
                  key={index}
                  href='#'
                  aria-label={social.name}
                  className='w-9 h-9 rounded-full border border-gray-300
                  flex items-center justify-center text-gray-600
                  hover:bg-black hover:text-white hover:border-black
                  transition-all duration-300'
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className='border-t border-gray-200'>

        <div className='max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 py-5 flex flex-col md:flex-row items-center justify-between gap-3'>

          <p className='text-xs text-gray-500'>
            © 2026 Clothing. All rights reserved.
          </p>

          <div className='flex items-center gap-5 text-xs text-gray-500 flex-wrap justify-center'>

            <a href='#' className='hover:text-black transition'>
              Privacy Policy
            </a>

            <a href='#' className='hover:text-black transition'>
              Terms of Service
            </a>

            <a href='#' className='hover:text-black transition'>
              Shipping Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer