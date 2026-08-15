import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext'; 
import styles from './Header.module.scss';

const Header = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>

        <button 
          className={styles.hamburgerButton} 
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>


        <div className={`${styles.navMenu} ${isMenuOpen ? styles.isOpen : ''}`}>
          <Link className={styles.link} to='/' onClick={closeMenu}>
            Inicio
          </Link>
          <Link className={styles.link} to='/nosotros' onClick={closeMenu}>
            Nosotros
          </Link>
          <Link className={styles.link} to='/contacto' onClick={closeMenu}>
            Contacto
          </Link>
          
          {isLoggedIn ? (
            <div className={styles.userSection}>
              {user?.nombre && <span className={styles.userInfo}>¡Hola! {user.nombre}</span>}
              <button className={styles.buttonLogout} onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <Link className={styles.buttonLogin} to='/login' onClick={closeMenu}>
              Iniciar Sesión
            </Link>
          )}
        </div>


        {isMenuOpen && <div className={styles.overlay} onClick={closeMenu} />}
      </nav>
    </header>
  );
};

export default Header;