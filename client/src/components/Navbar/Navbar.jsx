import './Navbar.scss';

import { useState } from 'react';

import { HiOutlineMenuAlt3 } from 'react-icons/hi';

import { IoClose } from 'react-icons/io5';

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      <div className="container navbar__container">

        <div className="navbar__logo">
          NEXORA
        </div>

        <nav className={`navbar__links ${menuOpen ? 'active' : ''}`}>

          <a href="#">Home</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>

        </nav>

        <button
          className="navbar__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <IoClose /> : <HiOutlineMenuAlt3 />}

        </button>

      </div>

    </header>
  );
};

export default Navbar;