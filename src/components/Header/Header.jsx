import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

const navItems = [
  { path: '/', label: 'Главная' },
  { path: '/collection', label: 'Коллекция' },
  { path: '/materials', label: 'Материалы' },
  { path: '/journal', label: 'Журнал' },
  { path: '/about', label: 'О нас' },
  { path: '/support', label: 'Поддержка' },
];

const Header = ({ onOpenContact }) => {
  return (
    <header className="site-header">
      <Link to="/" className="header-logo">
        atelier 08
      </Link>

      <nav className="header-nav" aria-label="Основная навигация">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link--active' : 'nav-link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button type="button" className="header-cta" onClick={onOpenContact}>
        Начать
      </button>
    </header>
  );
};

export default Header;