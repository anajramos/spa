// src/pages/Sobre.jsx
import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.container}>
      <h1>Sobre Nós</h1>
      <p className={styles.introText}>
        Somos uma empresa focada em inovação e tecnologia desde 2020, 
        buscando sempre simplificar o complexo.
      </p>
      
      <div className={styles.mvvContainer}>
        <div className={styles.mvvItem}>
          <h3>Missão</h3>
          <p>Levar tecnologia de ponta e soluções acessíveis para todos os nossos clientes.</p>
        </div>
        
        <div className={styles.mvvItem}>
          <h3>Visão</h3>
          <p>Ser a principal referência em desenvolvimento e soluções digitais no Brasil até 2030.</p>
        </div>
        
        <div className={styles.mvvItem}>
          <h3>Valores</h3>
          <p>Atuamos com Ética inabalável, Transparência total e Agilidade na entrega.</p>
        </div>
      </div>
    </section>
  );
};

export default Sobre;