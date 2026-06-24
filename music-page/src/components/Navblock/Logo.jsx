import React from 'react';
import Logo1 from './assets/Logo-3-removebg-preview.png';
import { NavLink } from 'react-router-dom';

const Logo = () => {
  return (
    <div>
        <aside>
            <figure>
                <NavLink to={"/"} className="cursor-pointer"><img src={Logo1} alt="Logo" className='w-[180px] h-[60px]' /></NavLink>
            </figure>
        </aside>
    </div>
  );
}

export default Logo;
