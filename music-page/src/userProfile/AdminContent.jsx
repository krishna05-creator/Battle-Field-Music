import React from 'react'
import { Outlet } from 'react-router-dom'
import CreateAlbum from './CreateAlbum'
import Admin from './Admin'
import AdminContainer from './AdminContainer'

const AdminContent = () => {
  return (
   <aside className='flex-1 p-6 h-full basis-[80%]'>
    <Outlet/>
      </aside>
  )
}

export default AdminContent