// src/components/Card.jsx
import styles from './Card.module.css';

function Card({ titulo, descricao, icone }) {
  return (
    <div className={styles.card}>
      {icone && <div className={styles.cardIcon}>{icone}</div>}
      <h3>{titulo}</h3>
      <p>{descricao}</p>
    </div>
  );
};

export default Card;