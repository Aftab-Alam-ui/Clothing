import React from 'react'
import { HiShoppingBag } from 'react-icons/hi'
import { HiArrowPathRoundedSquare } from 'react-icons/hi2'
import { HiOutlineCreditCard } from 'react-icons/hi2'
const FeaturesSection = () => {
  return (
   <section className='py-16 px-4 bg-white'>
     <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 text-center gap-8'>
        {/* fetures 1 */}
       <div className='flex flex-col items-center'>
        <div className=' p-4 rounded-full mb-4'>
            <HiShoppingBag className='text-xl'/>
        </div>
        <h4 className='tracking-tighter mb-2'>FREE INTERNATIONAL SHIPPING</h4>
        <p className='text-gray-600 text-sm tracking-tighter'>
            On all overs over $100. Fast and reliable shipping worldwide.
        </p>
       </div>
        {/* fetures 2 */}
       <div className='flex flex-col items-center'>
        <div className=' p-4 rounded-full mb-4'>
            <HiArrowPathRoundedSquare className='text-xl'/>
        </div>
        <h4 className='tracking-tighter mb-2'>45 DAYS RETURN POLICY</h4>
        <p className='text-gray-600 text-sm tracking-tighter'>
            Money back guarantee if you are not satisfied with your purchase. Easy and hassle-free returns within 45 days.
        </p>
       </div>
        {/* fetures 3 */}
       <div className='flex flex-col items-center'>
        <div className=' p-4 rounded-full mb-4'>
            <HiOutlineCreditCard className='text-xl'/>
        </div>
        <h4 className='tracking-tighter mb-2'>SECURE PAYMENTS</h4>
        <p className='text-gray-600 text-sm tracking-tighter'>
            Your payment information is encrypted and secure. We use industry-standard security measures to protect your data.
        </p>
       </div>
     </div>
   </section>
  )
}

export default FeaturesSection