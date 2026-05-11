// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        <li className={styles.item}>
          <Link to="/" className={styles.link}>Home</Link>
        </li>
        <li className={styles.item}>
          <Link to="/sobre" className={styles.link}>Sobre</Link>
        </li>
        <li className={styles.item}>
          <Link to="/servicos" className={styles.link}>Serviços</Link>
        </li>
        <li className={styles.item}>
          <Link to="/equipe" className={styles.link}>Equipe</Link>
        </li>
        <li className={styles.item}>
          <Link to="/contato" className={styles.link}>Contato</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;