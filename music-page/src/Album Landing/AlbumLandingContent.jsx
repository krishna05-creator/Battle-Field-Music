import React from 'react'
import { Outlet } from 'react-router-dom'

const AlbumLandingContent = () => {
  return (
    <div className='flex-1 p-6 h-full basis-[85%]'><Outlet/></div>
  )
}

export default AlbumLandingContent