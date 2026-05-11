// src/components/Header.jsx
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.mainHeader}>
      <div className={styles.headerContainer}>
        <div className={styles.logo}>
          <Link to="/">
            <h2>Tech<span className={styles.span}>Soluções</span></h2>
          </Link>
        </div>
        
        <Navbar />
      </div>
    </header>
  );
};

export default Header;