import React from 'react';
import Logo from './Logo';
import Menu from './Menu';

const NavbarContainer = () => {
  return (
    <div>
        <header className='w-[100%] h-[70px] bg-blue-950 flex justify-between items-center px-5'>
            <Logo/>
            <Menu/>
        </header>
    </div>
  );
}

export default NavbarContainer;
