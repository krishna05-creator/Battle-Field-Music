import React from 'react'
import { NavLink } from 'react-router-dom'
import {GiHamburgerMenu} from 'react-icons/gi'
import { BiSolidAlbum } from 'react-icons/bi'
const AlbumLandingSidebar = () => {
  return (
    <aside className='basis-[18%] bg-gray-700 h-[100vh] '>
        <nav className='w-full px-5 py-3'>
            <ul className='w-full flex flex-col'>
                <li className='py-2 px-5 bg-blue-800 rounded flex items-center '>
                    <span className='text-xl'>
                    <GiHamburgerMenu/>
                    </span>
                    <span className='text-lg tracking-wider'>
                     Explore
                    </span>
                </li> <br />
                <li>
                <NavLink to={"/"} className={({isActive})=>`${isActive? "bg-blue-700 hover:bg-blue-800":""} py-2 px-5 hover:bg-blue-700 cursor-pointer flex items-center gap-2 rounded`}>
                        <span><BiSolidAlbum/></span>
                        <span>Popular Albums</span>
                   
                </NavLink>
                </li>
            </ul>
        </nav>
    </aside>
  )
}

export default AlbumLandingSidebar