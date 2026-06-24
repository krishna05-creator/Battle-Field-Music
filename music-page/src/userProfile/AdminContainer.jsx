import React from 'react'
import AdminContent from './AdminContent'
import Admin from './Admin'
import { Outlet } from 'react-router-dom'

const AdminContainer = () => {
  return (
    <div className='w-[100vw] flex h-screen'>
      <Admin/>
      <div className="flex-1 overflow-auto">
      <AdminContent/>
      </div>
    
    </div>
  )
}

export default AdminContainer