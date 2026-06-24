import React from 'react'
import { RiFolderMusicFill } from 'react-icons/ri'
import { NavLink } from 'react-router-dom'

const Admin = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
   <nav className=''>
   <ul className='w-full p-3 pb-3  '>
    <li>
        <NavLink className={({isActive})=>`px-4 py-2 flex items-center gap-2" hover:bg-blue-600 rounded-md cursor-pointer`}>
            <span><RiFolderMusicFill/></span>
            <span><NavLink to={"/admin/profile/album"}>Create Album</NavLink></span>
        </NavLink>
    </li>
    </ul>
    </nav>
    </aside>
  )
}

export default Admin