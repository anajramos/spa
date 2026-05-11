// src/pages/Servicos.jsx
import Card from '../components/Card';
import styles from './Servicos.module.css';

function Servicos() {
  const listaServicos = [
    { id: 1, t: "Desenvolvimento Web", d: "Sites modernos, velozes e totalmente responsivos." },
    { id: 2, t: "UI/UX Design", d: "Interfaces focadas na melhor experiência para o usuário." },
    { id: 3, t: "Consultoria", d: "Estratégias digitais assertivas para o seu negócio crescer." },
    { id: 4, t: "SEO", d: "Otimização completa para motores de busca como o Google." }
  ];

  return (
    <section className={styles.container}>
      <h1>Nossos Serviços</h1>
      <div className={styles.gridCards}>
        {listaServicos.map(s => (
          <Card 
            key={s.id} 
            titulo={s.t} 
            descricao={s.d} 
          />
        ))}
      </div>
    </section>
  );
};

export default Servicos;