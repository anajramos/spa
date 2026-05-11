// src/pages/Equipe.jsx
import Card from '../components/Card';
import styles from './Equipe.module.css';

function Equipe() {
  const membros = [
    { id: 1, nome: "Ana Silva", cargo: "CEO & Fundadora" },
    { id: 2, nome: "Pedro Santos", cargo: "Diretor de Tecnologia (CTO)" },
    { id: 3, nome: "Carla Souza", cargo: "Gerente de Projetos" },
    { id: 4, nome: "Lucas Lima", cargo: "Desenvolvedor Full Stack" }
  ];

  return (
    <section className={styles.container}>
      <h1>Nossa Equipe</h1>
      <p className={styles.subtitle}>Conheça os talentos por trás da TechSoluções.</p>
      
      <div className={styles.gridCards}>
        {membros.map(m => (
          <Card 
            key={m.id} 
            titulo={m.nome} 
            descricao={m.cargo} 
          />
        ))}
      </div>
    </section>
  );
};

export default Equipe;