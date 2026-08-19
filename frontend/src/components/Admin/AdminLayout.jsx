import React from 'react'
import { FaBars } from 'react-icons/fa'
import AdminSidebar from './AdminSidebar'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true)

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen)
    }
  return (
    <div className='min-h-screen flex flex-col md:flex-row relative'>
        {/* mobile toggle button */}
        <div className='flex md:hidden p-4 bg-gray-900 text-white z-20'>
            <button onClick={toggleSidebar}>
                <FaBars size={24}/>
            </button> 
              <h1 className='ml-4 text-xl font-medium'> Admin Dashboard</h1>
        </div>
        {/* Overlay for mobile when sidebar is open */}
        {isSidebarOpen && (
            <div className='fixed inset-0 bg-black bg-opacity-50 md:hidden z-10'  onClick={toggleSidebar} >
            </div>
        )}
        {/* Sidebar */}
        <div className={`fixed min-h-screen  w-64 bg-gray-800 text-white z-20
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full '} transition-transform duration-300 md:translate-x-0 md:static md:block z-20`}>
         {/* sidebar */}
         <AdminSidebar/>
        </div>

        {/* Main content */}
        <div className='flex-grow p-6 overflow-auto'>
            <Outlet/>
        </div>
    </div>
  )
}

export default AdminLayout