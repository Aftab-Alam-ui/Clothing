import React from 'react'
import { FaSignInAlt, FaUser } from 'react-icons/fa'
import { NavLink, useNavigate } from 'react-router-dom'
import { FaBoxOpen, FaClipboardList, FaStore  } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const AdminSidebar = () => {
    const navigate = useNavigate()
    const handleLogout = () => {
        navigate('/')
    }
  return (
    <div className='p-6'>
        <div className='mb-6'>
        <Link to='/admin' className='text-2xl font-medium'>Clothing.</Link>
        </div>
        <h2 className='text-lg font-medium mb-4 text-center'>Admin Dashboard</h2>
        <nav className='flex flex-col space-y-2'>
            <NavLink 
            to='/admin/users'
            className={({isActive})=>
            isActive 
            ? 'bg-gray-700 text-white py-3 px-4 rounded flex items-center   space-x-2'
            : 'text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2'
            }>
                <FaUser/>
                <span>Users</span>
            </NavLink>
            <NavLink 
            to='/admin/products'
            className={({isActive})=>
            isActive 
            ? 'bg-gray-700 text-white py-3 px-4 rounded flex items-center   space-x-2'
            : 'text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center   space-x-2'
            }>
                <FaBoxOpen/>
                <span>Products</span>
            </NavLink>
            <NavLink 
            to='/admin/orders'
            className={({isActive})=>
            isActive 
            ? 'bg-gray-700 text-white py-3 px-4 rounded flex items-center   space-x-2'
            : 'text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center   space-x-2'
            }>
                <FaClipboardList/>
                <span>Orders</span>
            </NavLink>
            <NavLink 
            to='/'
            className={({isActive})=>
            isActive 
            ? 'bg-gray-700 text-white py-3 px-4 rounded flex items-center   space-x-2'
            : 'text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center   space-x-2'
            }>
                <FaStore/>
                <span>Shop</span>
            </NavLink>
        </nav>
        <div className='mt-6'>
            <button onClick={handleLogout} className=' w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded flex items-center justify-center space-x-2'>
                <FaSignInAlt/>
                <span>Logout</span>
            </button>
        </div>
    </div>
  )
}

export default AdminSidebar