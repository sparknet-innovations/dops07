import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Book Appointment', path: '/book' }
  ];

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.title}>GlamorGlow</h1>
      <ul className={styles.navLinks}>
        {navItems.map((item) => (
          <li key={item.name}>
            <Link
              to={item.path}
              className={`${styles.link} ${location.pathname === item.path ? styles.active : ''}`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
