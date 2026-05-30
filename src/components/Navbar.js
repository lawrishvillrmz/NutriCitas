import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.scss';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar__brand">
       <img src="/icono.png" alt="NutriCitas logo" className="navbar__logo-img"/>
        <span className="navbar__title">NutriCitas</span>
      </div>
      <ul className="navbar__links">
        <li>
          <Link
            to="/"
            className={location.pathname === '/' ? 'active' : ''}
          >
            Inicio
          </Link>
        </li>
        <li>
          <Link
            to="/agenda"
            className={location.pathname === '/agenda' ? 'active' : ''}
          >
            Agenda
          </Link>
        </li>
        <li>
          <Link
            to="/alimentos"
            className={location.pathname === '/alimentos' ? 'active' : ''}
          >
            Alimentos
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;