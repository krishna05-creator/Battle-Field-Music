import React from 'react'
import { FaUser } from 'react-icons/fa'
import { IoPersonAdd } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'
import { TiUserDelete } from "react-icons/ti";
import { BiImageAdd } from "react-icons/bi";
import { RiLockPasswordLine } from "react-icons/ri";

const ProfileSidebar = () => {
  return (
    <aside className='basis-[25%] bg-gray-700 h-[100vh]' >
       <nav>
       <ul className='w-full p-3 pb-3'>
        <br />
            <li className='p-3'>
                <div>
                <NavLink className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive ? "bg-gray-600 hover:bg-gray-100 hover:text-black font-bold" :"bg-black"
                }`
              } to={'/user/profile/'}>
                    <span className='text-xl'><FaUser/></span>
                    <span className='text-xl font-semibold hover:text-blue-900 cursor-pointer'>My Account</span>

                </NavLink>
                </div>
            </li><br />
            <li className='p-3'>
                <div>
                <NavLink className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive ? "bg-gray-600 hover:bg-gray-100 hover:text-black font-bold" :"bg-black"
                }`
              }to={'/user/profile/add-profile'}>  
                    <span className='text-xl'><IoPersonAdd /></span>
                    <span className='text-xl font-semibold hover:text-blue-900 cursor-pointer'>Add Profile</span>
                </NavLink>
                </div>
            </li><br />
        
            <li className='p-3'><div>
                <NavLink className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive ? "bg-gray-600 hover:bg-gray-100 hover:text-black font-bold" :"bg-black"
                }`
              } to={"/user/profile/upload-profile-picture"}> 
                    <span className='text-xl'><BiImageAdd/></span>
                    <span className='text-xl font-semibold hover:text-blue-900 cursor-pointer'> Upload Profile Picture</span>

                </NavLink>
                </div>
                
            </li><br />
            <li className='p-3'><div>
                <NavLink className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive ? "bg-gray-600 hover:bg-gray-100 hover:text-black font-bold" :"bg-black"
                }`
              } to={"/user/profile/change-password"}>
                    <span className='text-xl'>< RiLockPasswordLine/></span>
                    <span className='text-xl font-semibold hover:text-blue-900 cursor-pointer'>Change Password</span>
                </NavLink>
                </div>
            </li><br />
            <li className='p-3'><div>
                <NavLink className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive ? "bg-gray-600 hover:bg-gray-100 hover:text-black font-bold" :"bg-black"
                }`
              } to={"/user/profile/delete-account"}>
                    <span className='text-xl'><TiUserDelete /></span>
                    <span className='text-xl font-semibold hover:text-blue-900 cursor-pointer'>Delete Account</span>
                </NavLink>
                </div>
            </li>
        </ul>
       </nav>
        
    </aside>
  )
}

export default ProfileSidebar