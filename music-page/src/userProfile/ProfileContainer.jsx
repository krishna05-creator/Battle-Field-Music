import React from 'react'
import ProfileSidebar from './ProfileSidebar'
import ProfileContent from './ProfileContent'
import { NavLink, Outlet } from 'react-router-dom'

const ProfileContainer = () => {
  return (
    <div className='flex w-[100vw]'><ProfileSidebar/>
        <ProfileContent/>
        <Outlet/>
    </div>
  )
}

export default ProfileContainer