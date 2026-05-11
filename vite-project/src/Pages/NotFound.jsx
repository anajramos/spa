// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <div className={styles.container}>
      <h1>404</h1>
      <p>Ops! Essa página não existe.</p>
      <Link to="/" className={styles.btnVoltar}>Voltar para Home</Link>
    </div>
  );
};

export default NotFound;