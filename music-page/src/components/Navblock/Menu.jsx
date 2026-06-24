import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import "@fontsource/exo";
import { FaPowerOff } from 'react-icons/fa';
import { AuthUserContext } from '../../Context/AuthContextapi';
import { BackendUserContext } from '../../userProfile/Fetchusercontext';

const Menu = () => {
  let { authUser, logout } = useContext(AuthUserContext);
  let {userData}=useContext(BackendUserContext)
  let role=userData?.role;
  console.log(role)
  const AnonymousUser = () => (
    <>
      <li> 
        <NavLink 
          className={({ isActive }) => `${isActive ? "bg-blue-800" : ""} border border-transparent px-4 py-2 font-semibold rounded-md hover:bg-blue-800 cursor-pointer`} 
          to={"/auth/login"}>
          Login
        </NavLink>
      </li>
      <li> 
        <NavLink 
          className={({ isActive }) => `${isActive ? "bg-blue-800" : ""} border border-transparent px-4 py-2 font-semibold rounded-md hover:bg-blue-800 cursor-pointer`} 
          to={"/auth/register"}>
          Register
        </NavLink>
      </li>
    </>
  );

  const AuthenticatedUser = () => (
    <>
    {role==='admin'&& (<li><NavLink to={"/admin/profile"}  className={({ isActive }) => `${isActive ? "bg-blue-800" : ""} flex border border-transparent px-4 py-2 font-semibold rounded-md hover:bg-blue-800 cursor-pointer`}>Admin</NavLink></li>)}
      <li>
        <NavLink 
          className={({ isActive }) => `${isActive ? "bg-blue-800" : ""} flex border border-transparent px-4 py-2 font-semibold rounded-md hover:bg-blue-800 cursor-pointer`} 
          to={"/user/profile"}>
          {authUser?.displayName}
          <img src={authUser?.photoURL} alt="" className='w-[25px] h-[25px] rounded-full' />
        </NavLink>
      </li>
      <li>
        <button 
          className='border border-transparent px-4 py-2 font-semibold rounded-md hover:bg-blue-800 cursor-pointer flex justify-evenly' 
          onClick={logout}>
          Logout
          <span className='justify-evenly px-2 py-1'>
            <FaPowerOff />
          </span>
        </button>
      </li>
    </>
  );

  return (
    <aside className='basis-[30%] h-[70px]'>
      <ul className='w-full h-[70px] flex justify-evenly items-center ml-10 text-white'>
        <li>
          <NavLink 
            className={({ isActive }) => `${isActive ? "bg-blue-800" : ""} border border-transparent px-4 py-2 font-semibold rounded-md hover:bg-blue-800 cursor-pointer`} 
            to={"/"}>
            Home
          </NavLink>
        </li>
        {authUser === null ? <AnonymousUser /> : <AuthenticatedUser />}
      </ul>
    </aside>
  );
}

export default Menu;
