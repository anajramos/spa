import Card from '../components/Card';

function Home() {
  const destaques = [
    { id: 1, titulo: "Inovação", desc: "Soluções modernas para você." },
    { id: 2, titulo: "Qualidade", desc: "Excelência em cada detalhe." },
    { id: 3, titulo: "Suporte", desc: "Atendimento 24/7 dedicado." }
  ];

  return (
    <section>
      <h1>Bem-vindo à TechSoluções</h1>
      <p>Transformando ideias em realidade digital.</p>
      
      <div className="grid-cards">
        {destaques.map(item => (
          <Card key={item.id} titulo={item.titulo} descricao={item.desc} />
        ))}
      </div>
    </section>
  );
};

export default Home;