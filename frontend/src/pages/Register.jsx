import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import registerImg from '../assets/login.webp'
import { FiArrowRight } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { registerUser } from '../redux/slices/authSlice'

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
    dispatch(registerUser(formData))
    navigate('/')
  }

  return (
    <section className='w-full h-screen overflow-hidden bg-white'>

      <div className='grid lg:grid-cols-2 h-full'>

        {/* LEFT SIDE */}
        <div className='flex items-center justify-center px-6 sm:px-10 lg:px-16 h-full'>

          <div className='w-full max-w-[400px]'>

            {/* LOGO */}

            {/* TEXT */}
            <div className='mb-6'>

              <p className='uppercase tracking-[4px] text-[10px] text-gray-500 mb-3'>
                Join Us
              </p>

              <h1 className='text-3xl sm:text-4xl font-bold leading-tight text-black'>
                Create Account
              </h1>

              <p className='text-gray-500 mt-3 leading-6 text-sm'>
                Create your account and explore premium
                fashion collections crafted for modern style.
              </p>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className='space-y-3'
            >

              {/* NAME */}
              <div>
                <label className='block text-[10px] uppercase tracking-[3px] text-gray-500 mb-2'>
                  Full Name
                </label>

                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder='Enter your full name'
                  className='w-full h-11 px-5 rounded-full border border-gray-300
                  bg-transparent outline-none
                  focus:border-black transition-all text-sm'
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className='block text-[10px] uppercase tracking-[3px] text-gray-500 mb-2'>
                  Email Address
                </label>

                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='Enter your email'
                  className='w-full h-11 px-5 rounded-full border border-gray-300
                  bg-transparent outline-none
                  focus:border-black transition-all text-sm'
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className='block text-[10px] uppercase tracking-[3px] text-gray-500 mb-2'>
                  Password
                </label>

                <input
                  type='password'
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  placeholder='Enter your password'
                  className='w-full h-11 px-5 rounded-full border border-gray-300
                  bg-transparent outline-none
                  focus:border-black transition-all text-sm'
                />
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className='block text-[10px] uppercase tracking-[3px] text-gray-500 mb-2'>
                  Confirm Password
                </label>

                <input
                  type='password'
                  name='confirmPassword'
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder='Confirm password'
                  className='w-full h-11 px-5 rounded-full border border-gray-300
                  bg-transparent outline-none
                  focus:border-black transition-all text-sm'
                />
              </div>

              {/* TERMS */}
              <label className='flex items-start gap-2 text-xs text-gray-600 cursor-pointer pt-1'>
                <input
                  type='checkbox'
                  className='w-4 h-4 mt-0.5 accent-black'
                />

                <span>
                  I agree to the Terms & Conditions
                </span>
              </label>

              {/* BUTTON */}
              <button
                type='submit'
                className='w-full h-11 rounded-full bg-black text-white
                text-sm font-semibold
                hover:bg-gray-900
                transition-all duration-300
                flex items-center justify-center gap-2 group mt-2'
              >
                Create Account

                <FiArrowRight
                  className='group-hover:translate-x-1 transition-transform'
                />
              </button>

            </form>

            {/* LOGIN */}
            <p className='mt-5 text-center text-sm text-gray-500'>
              Already have an account?{' '}

              <Link
                to='/login'
                className='text-black font-semibold hover:underline'
              >
                Sign In
              </Link>
            </p>

          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className='hidden lg:block relative h-full overflow-hidden'>

          <img
            src={registerImg}
            alt='Register'
            className='w-full h-full object-cover'
          />

          {/* OVERLAY */}
          <div className='absolute inset-0 bg-black/20'></div>

          {/* TEXT */}
          <div className='absolute bottom-10 left-10 text-white max-w-sm'>

            <p className='uppercase tracking-[4px] text-[10px] mb-3 text-gray-200'>
              Premium Collection 2026
            </p>

            <h2 className='text-5xl font-bold leading-[0.9]'>
              Modern
              <br />
              Fashion
            </h2>

            <p className='mt-4 text-sm leading-6 text-gray-200'>
              Discover timeless essentials designed
              for premium everyday fashion.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
