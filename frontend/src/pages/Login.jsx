import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import login from '../assets/login.webp'
import { FiArrowRight } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { loginUser } from '../redux/slices/authSlice'
import { useNavigate } from "react-router-dom";
import { mergeCart, fetchCart } from "../redux/slices/cartSlice";

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
  e.preventDefault();

  const result = await dispatch(
    loginUser({ email, password })
  );

  if (loginUser.fulfilled.match(result)) {
    const user = result.payload;

    await dispatch(mergeCart());

    await dispatch(
      fetchCart({
        userId: user._id,
        guestId: null,
      })
    );

    navigate("/");
  }
};


  return (
    <section className='h-screen bg-[#f8f8f8] overflow-hidden'>

      <div className='grid lg:grid-cols-2 h-full'>

        {/* LEFT SIDE */}
        <div className='flex items-center justify-center px-6 sm:px-10 lg:px-16 py-5 bg-white'>

          <div className='w-full max-w-[430px]'>

            {/* LOGO */}

            {/* TEXT */}
            <div className='mb-7'>

              <p className='uppercase tracking-[5px] text-[11px] text-gray-500 mb-4'>
                Welcome Back
              </p>

              <h1 className='text-4xl sm:text-5xl font-bold leading-tight text-black'>
                Login
              </h1>

              <p className='text-gray-500 mt-4 leading-7 text-sm sm:text-base'>
                Access your account and explore premium
                fashion collections crafted for modern style.
              </p>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className='space-y-6'
            >

              {/* EMAIL */}
              <div>
                <label className='block text-[11px] uppercase tracking-[3px] text-gray-500 mb-3'>
                  Email Address
                </label>

                <input
                  type='email'
                  id='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Enter your email'
                  className='w-full h-14 px-5 rounded-full border border-gray-300
                  bg-transparent outline-none
                  focus:border-black transition-all duration-300
                  text-sm'
                />
              </div>

              {/* PASSWORD */}
              <div>

                <div className='flex items-center justify-between mb-3'>

                  <label className='block text-[11px] uppercase tracking-[3px] text-gray-500'>
                    Password
                  </label>

                  <button
                    type='button'
                    className='text-[11px] uppercase tracking-[2px]
                    text-black hover:opacity-60 transition'
                  >
                    Forgot?
                  </button>
                </div>

                <input
                  type='password'
                  id='password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder='Enter your password'
                  className='w-full h-14 px-5 rounded-full border border-gray-300
                  bg-transparent outline-none
                  focus:border-black transition-all duration-300
                  text-sm'
                />
              </div>

              {/* REMEMBER */}
              <div className='flex items-center justify-between pt-1'>

                <label className='flex items-center gap-3 text-sm text-gray-600 cursor-pointer'>
                  <input
                    type='checkbox'
                    className='w-3 h-3 accent-black'
                  />

                  Remember me
                </label>
              </div>

              {/* LOGIN BUTTON */}
              <button
                type='submit'
                className='w-full h-14 rounded-full bg-black text-white
                text-sm font-semibold
                hover:bg-gray-900
                transition-all duration-300
                flex items-center justify-center gap-2 group'
              >
                Login

                <FiArrowRight
                  className='group-hover:translate-x-1 transition-transform'
                />
              </button>

            </form>

            {/* REGISTER */}
            <p className='mt-10 text-center text-sm text-gray-500'>
              Don&apos;t have an account?{' '}

              <Link
                to='/register'
                className='text-black font-semibold hover:underline'
              >
                Create Account
              </Link>
            </p>

          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className='hidden lg:block relative overflow-hidden'>

          <img
            src={login}
            alt='Login'
            className='w-full h-full object-cover'
          />

          {/* OVERLAY */}
          <div className='absolute inset-0 bg-black/20'></div>

          {/* TEXT */}
          <div className='absolute bottom-14 left-14 text-white max-w-md'>

            <p className='uppercase tracking-[5px] text-xs mb-5 text-gray-200'>
              New Collection 2026
            </p>

            <h2 className='text-6xl font-bold leading-[0.9]'>
              Modern
              <br />
              Luxury
            </h2>

            <p className='mt-6 text-lg leading-7 text-gray-200'>
              Discover timeless essentials designed
              for premium everyday fashion.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}